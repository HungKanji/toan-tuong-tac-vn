#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Bộ kiểm định toàn diện kiến trúc dữ liệu & cú pháp LaTeX/JS cho dự án Toán Đại Học Tương Tác.
Chạy kiểm tra độc lập 1 file:
    python scripts/validate_curriculum.py --file src/data/prerequisites/ch01-arithmetic.js
Hoặc kiểm định toàn bộ kho dữ liệu + liên kết chéo 2 chiều:
    python scripts/validate_curriculum.py
"""

import argparse
import glob
import os
import re
import sys

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

VALID_COURSES = {'prereq', 'tcc1', 'tcc2', 'calc1'}
VALID_LEVELS = {'co-ban', 'trung-binh', 'nang-cao', 'meo-thi'}
VALID_EX_DIFF = {'de', 'trung-binh', 'kho'}
VALID_ROLES = {'primary', 'related', 'prerequisite'}

VALID_CHAPTERS = {
    'prereq-ch1-arithmetic', 'prereq-ch2-identities', 'prereq-ch3-powers-logs',
    'prereq-ch4-trigonometry', 'prereq-ch5-equations-poly', 'prereq-ch6-basic-calc',
    'prereq-ch7-sequences-limits',
    'tcc1-ch1-sets-complex-maps', 'tcc1-ch2-matrices-determinants', 'tcc1-ch3-linear-systems',
    'tcc1-ch4-vector-spaces', 'tcc1-ch5-euclidean-spaces', 'tcc1-ch6-linear-maps',
    'tcc1-ch7-eigen-diagonalization', 'tcc1-ch8-quadratic-forms',
    'tcc2-ch1-multivariable-limits', 'tcc2-ch2-partial-derivatives', 'tcc2-ch3-multivariable-extrema',
    'tcc2-ch4-multiple-integrals', 'tcc2-ch5-line-surface-integrals', 'tcc2-ch6-series',
    'tcc2-ch7-ode-laplace',
    'calc1-ch1-functions-limits', 'calc1-ch2-continuity', 'calc1-ch3-derivatives-differentials',
    'calc1-ch4-derivative-applications', 'calc1-ch5-indefinite-integrals',
    'calc1-ch6-definite-improper-integrals', 'calc1-ch7-integral-applications',
}

FORBIDDEN_PATTERNS = [
    (re.compile(r'//\s*TODO', re.IGNORECASE), 'Chứa comment // TODO bị cấm'),
    (re.compile(r'/\*.*TODO.*\*/', re.IGNORECASE), 'Chứa block TODO bị cấm'),
    (re.compile(r'tương tự ta có', re.IGNORECASE), 'Chứa lời giải tắt "tương tự ta có"'),
    (re.compile(r'thêm các công thức khác tại đây', re.IGNORECASE), 'Chứa placeholder'),
]


class JSParseError(Exception):
    pass


class JSDataParser:
    """Bộ phân tích cú pháp AST cho mảng FORMULAS trong file dữ liệu JS (hỗ trợ tex`...`, '...', "...", số, bool, null)."""

    def __init__(self, src: str, filename: str):
        self.src = src
        self.filename = filename
        self.n = len(src)
        self.pos = 0

    def line_col(self, idx=None):
        if idx is None:
            idx = self.pos
        line = self.src.count('\n', 0, idx) + 1
        last_nl = self.src.rfind('\n', 0, idx)
        col = idx - last_nl
        return line, col

    def err(self, msg):
        ln, col = self.line_col()
        raise JSParseError(f"{self.filename}:{ln}:{col}: {msg}")

    def skip_ws_and_comments(self):
        while self.pos < self.n:
            ch = self.src[self.pos]
            if ch in ' \t\r\n':
                self.pos += 1
            elif self.src.startswith('//', self.pos):
                nl = self.src.find('\n', self.pos)
                self.pos = self.n if nl == -1 else nl + 1
            elif self.src.startswith('/*', self.pos):
                end = self.src.find('*/', self.pos + 2)
                if end == -1:
                    self.err('Chưa đóng comment /* ... */')
                self.pos = end + 2
            else:
                break

    def parse_formulas_array(self):
        m = re.search(r'\b(?:const|let|var)\s+FORMULAS\s*=\s*\[', self.src)
        if not m:
            self.err('Không tìm thấy khai báo `const FORMULAS = [`')
        self.pos = m.end() - 1
        return self.parse_value()

    def parse_value(self):
        self.skip_ws_and_comments()
        if self.pos >= self.n:
            self.err('Kết thúc file bất ngờ khi đang đọc giá trị')
        ch = self.src[self.pos]
        if ch == '{':
            return self.parse_object()
        if ch == '[':
            return self.parse_array()
        if ch in ("'", '"'):
            return self.parse_quoted_string(ch)
        if ch == '`':
            return self.parse_template_string(raw=False)
        if self.src.startswith('tex`', self.pos):
            self.pos += 3
            return self.parse_template_string(raw=True)
        if self.src.startswith('String.raw`', self.pos):
            self.pos += 10
            return self.parse_template_string(raw=True)
        if ch == '-' or ch.isdigit():
            return self.parse_number()
        for kw, val in (('true', True), ('false', False), ('null', None)):
            if self.src.startswith(kw, self.pos):
                end = self.pos + len(kw)
                if end == self.n or not (self.src[end].isalnum() or self.src[end] == '_'):
                    self.pos = end
                    return val
        snippet = self.src[self.pos:self.pos + 30].replace('\n', ' ')
        self.err(f'Cú pháp giá trị không hợp lệ gần: {snippet!r}')

    def parse_object(self):
        assert self.src[self.pos] == '{'
        self.pos += 1
        obj = {}
        while True:
            self.skip_ws_and_comments()
            if self.pos >= self.n:
                self.err('Chưa đóng ngoặc nhọn object `}`')
            if self.src[self.pos] == '}':
                self.pos += 1
                return obj
            key = self.parse_key()
            self.skip_ws_and_comments()
            if self.pos >= self.n or self.src[self.pos] != ':':
                self.err(f'Thiếu dấu `:` sau khóa {key!r}')
            self.pos += 1
            val = self.parse_value()
            obj[key] = val
            self.skip_ws_and_comments()
            if self.pos < self.n and self.src[self.pos] == ',':
                self.pos += 1
            elif self.pos < self.n and self.src[self.pos] == '}':
                continue
            else:
                self.err(f'Thiếu dấu `,` hoặc `}}` sau trường {key!r}')

    def parse_key(self):
        self.skip_ws_and_comments()
        ch = self.src[self.pos]
        if ch in ("'", '"'):
            return self.parse_quoted_string(ch)
        m = re.match(r'[A-Za-z_$][A-Za-z0-9_$]*', self.src[self.pos:])
        if not m:
            self.err('Tên thuộc tính object không hợp lệ')
        self.pos += len(m.group(0))
        return m.group(0)

    def parse_array(self):
        assert self.src[self.pos] == '['
        self.pos += 1
        arr = []
        while True:
            self.skip_ws_and_comments()
            if self.pos >= self.n:
                self.err('Chưa đóng ngoặc vuông mảng `]`')
            if self.src[self.pos] == ']':
                self.pos += 1
                return arr
            arr.append(self.parse_value())
            self.skip_ws_and_comments()
            if self.pos < self.n and self.src[self.pos] == ',':
                self.pos += 1
            elif self.pos < self.n and self.src[self.pos] == ']':
                continue
            else:
                self.err('Thiếu dấu `,` hoặc `]` trong mảng')

    def parse_quoted_string(self, quote):
        assert self.src[self.pos] == quote
        self.pos += 1
        out = []
        esc_map = {'n': '\n', 'r': '\r', 't': '\t', 'b': '\b', 'f': '\f', '\\': '\\', "'": "'", '"': '"'}
        while self.pos < self.n:
            ch = self.src[self.pos]
            if ch == quote:
                self.pos += 1
                s = ''.join(out)
                if any(c in s for c in ('\b', '\f')):
                    self.err('Phát hiện ký tự điều khiển \\b hoặc \\f do quên dùng tex`...` cho chuỗi có dấu \\ (như \\frac, \\beta)!')
                return s
            if ch == '\n':
                self.err('Chuỗi nháy đơn/kép bị xuống dòng chưa đóng')
            if ch == '\\':
                self.pos += 1
                if self.pos >= self.n:
                    self.err('Dấu \\ cuối file')
                nxt = self.src[self.pos]
                out.append(esc_map.get(nxt, nxt))
                self.pos += 1
            else:
                out.append(ch)
                self.pos += 1
        self.err(f'Chưa đóng chuỗi {quote}')

    def parse_template_string(self, raw=True):
        assert self.src[self.pos] == '`'
        self.pos += 1
        start = self.pos
        out = []
        while self.pos < self.n:
            ch = self.src[self.pos]
            if ch == '`':
                self.pos += 1
                return ''.join(out)
            if self.src.startswith('${', self.pos):
                self.err('Không dùng `${...}` bên trong chuỗi template dữ liệu (dễ xung đột LaTeX)')
            if ch == '\\':
                if self.pos + 1 < self.n and self.src[self.pos + 1] in ('`', '$', '\\') and not raw:
                    out.append(self.src[self.pos + 1])
                    self.pos += 2
                elif raw and self.pos + 1 < self.n and self.src[self.pos + 1] == '`':
                    self.err('Không dùng backtick trong tex`...`')
                else:
                    out.append('\\')
                    self.pos += 1
            else:
                out.append(ch)
                self.pos += 1
        ln, col = self.line_col(start)
        raise JSParseError(f"{self.filename}:{ln}:{col}: Chưa đóng chuỗi tex`...`")

    def parse_number(self):
        m = re.match(r'-?\d+(?:\.\d+)?', self.src[self.pos:])
        if not m:
            self.err('Số không hợp lệ')
        s = m.group(0)
        self.pos += len(s)
        return float(s) if '.' in s else int(s)


def check_balanced_latex_braces(latex: str, context: str, errors: list):
    depth = 0
    i = 0
    n = len(latex)
    while i < n:
        ch = latex[i]
        if ch == '\\':
            i += 2
            continue
        if ch == '{':
            depth += 1
        elif ch == '}':
            depth -= 1
            if depth < 0:
                errors.append(f"{context}: Dư dấu ngoặc đóng `}}` trong LaTeX: {latex[:80]!r}")
                return
        i += 1
    if depth != 0:
        errors.append(f"{context}: Lệch {depth} dấu ngoặc nhọn `{{}}` chưa đóng trong LaTeX: {latex[:80]!r}")


def validate_formula_item(f: dict, filename: str, errors: list):
    fid = f.get('id', '<missing-id>')
    ctx = f"{filename} [{fid}]"

    req_fields = [
        'id', 'kind', 'courseId', 'chapterId', 'order', 'title', 'shortTitle',
        'level', 'formulaLatex', 'plainLanguage', 'miniExampleLatex',
        'variants', 'patternRecognition', 'patternKeywords', 'examTips',
        'classicMistakes', 'prerequisiteIds', 'workedExamples', 'quiz'
    ]
    for rf in req_fields:
        if rf not in f:
            errors.append(f"{ctx}: Thiếu trường bắt buộc `{rf}`")

    if f.get('courseId') not in VALID_COURSES:
        errors.append(f"{ctx}: courseId không hợp lệ: {f.get('courseId')}")
    if f.get('chapterId') not in VALID_CHAPTERS:
        errors.append(f"{ctx}: chapterId không khớp danh mục chuẩn: {f.get('chapterId')}")
    if f.get('level') not in VALID_LEVELS:
        errors.append(f"{ctx}: level không hợp lệ: {f.get('level')}")

    if f.get('courseId') == 'prereq':
        if f.get('kind') != 'prerequisite':
            errors.append(f"{ctx}: Công thức prereq phải có kind='prerequisite'")
        if not f.get('gradeOrigin'):
            errors.append(f"{ctx}: Thiếu `gradeOrigin` cho công thức nền tảng")
    else:
        if f.get('kind') != 'main':
            errors.append(f"{ctx}: Công thức đại học phải có kind='main'")
        if not f.get('universityTopic'):
            errors.append(f"{ctx}: Thiếu `universityTopic` cho công thức đại học")

    for lx_field in ('formulaLatex', 'conditionsLatex', 'miniExampleLatex'):
        if f.get(lx_field):
            check_balanced_latex_braces(f[lx_field], f"{ctx}.{lx_field}", errors)

    exs = f.get('workedExamples', [])
    if not isinstance(exs, list) or len(exs) < 1:
        errors.append(f"{ctx}: Phải có ít nhất 1 WorkedExample")
    else:
        for ex in exs:
            ex_ctx = f"{ctx} -> Ex[{ex.get('id', '?')}]"
            if ex.get('difficulty') not in VALID_EX_DIFF:
                errors.append(f"{ex_ctx}: difficulty phải thuộc {VALID_EX_DIFF}")
            for ef in ('problemStatement', 'problemLatex', 'goalSummary', 'finalAnswerLatex', 'steps'):
                if ef not in ex:
                    errors.append(f"{ex_ctx}: Thiếu `{ef}`")
            if ex.get('problemLatex'):
                check_balanced_latex_braces(ex['problemLatex'], f"{ex_ctx}.problemLatex", errors)
            if ex.get('finalAnswerLatex'):
                check_balanced_latex_braces(ex['finalAnswerLatex'], f"{ex_ctx}.finalAnswerLatex", errors)

            steps = ex.get('steps', [])
            if not isinstance(steps, list) or len(steps) < 5:
                errors.append(f"{ex_ctx}: Số bước quá ít ({len(steps)} < 5); cấm nhảy bước!")
            for idx, st in enumerate(steps, start=1):
                st_ctx = f"{ex_ctx} -> Step {idx}"
                for sf in ('stepIndex', 'title', 'actionTag', 'latex', 'explanation', 'narrationText', 'formulaRefs', 'intuition'):
                    if sf not in st:
                        errors.append(f"{st_ctx}: Thiếu `{sf}`")
                if st.get('latex'):
                    check_balanced_latex_braces(st['latex'], f"{st_ctx}.latex", errors)
                if '\\' in st.get('narrationText', ''):
                    errors.append(f"{st_ctx}: `narrationText` chứa dấu `\\` LaTeX thô (phải viết chữ đọc tiếng Việt tự nhiên)")
                refs = st.get('formulaRefs', [])
                if not isinstance(refs, list) or len(refs) < 1:
                    errors.append(f"{st_ctx}: Phải gắn ít nhất 1 thẻ truy vết trong `formulaRefs`")
                for ref in refs:
                    if ref.get('role') not in VALID_ROLES:
                        errors.append(f"{st_ctx}: role không hợp lệ {ref.get('role')}")
                    if not ref.get('formulaId') or not ref.get('whyUsed'):
                        errors.append(f"{st_ctx}: formulaRefs thiếu formulaId hoặc whyUsed")
                    if 'mappings' not in ref or not isinstance(ref['mappings'], list):
                        errors.append(f"{st_ctx}: formulaRefs thiếu mảng `mappings`")
                intu = st.get('intuition', {})
                for inf in ('signToLookFor', 'whyThisStep', 'pitfallToAvoid'):
                    if not intu.get(inf):
                        errors.append(f"{st_ctx}: intuition thiếu `{inf}`")

    quizzes = f.get('quiz', [])
    if not isinstance(quizzes, list) or len(quizzes) < 1:
        errors.append(f"{ctx}: Phải có ít nhất 1 câu hỏi quiz")
    else:
        for q in quizzes:
            if not isinstance(q.get('options'), list) or len(q['options']) != 4:
                errors.append(f"{ctx}: Quiz `{q.get('id')}` phải có đúng 4 options")
            if q.get('correctIndex') not in (0, 1, 2, 3):
                errors.append(f"{ctx}: Quiz `{q.get('id')}` có correctIndex ngoài 0..3")


def load_canonical_prereq_ids():
    spec_path = os.path.join(ROOT_DIR, 'src', 'schema', 'prereq-id-spec.md')
    if not os.path.exists(spec_path):
        return set()
    content = open(spec_path, 'r', encoding='utf-8').read()
    return set(re.findall(r'-\s+`(pre-[a-z0-9-]+)`:', content))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--file', nargs='*', help='Chỉ kiểm tra một hoặc vài file cụ thể (không kiểm tra cross-link toàn cục)')
    args = ap.parse_args()

    single_mode = bool(args.file)
    if single_mode:
        target_files = [os.path.abspath(p) for p in args.file]
    else:
        pattern = os.path.join(ROOT_DIR, 'src', 'data', '*', '*.js')
        target_files = sorted(glob.glob(pattern))

    if not target_files:
        print('Chưa có file dữ liệu nào để kiểm tra.')
        sys.exit(1)

    errors = []
    all_formulas = {}
    total_examples = 0
    total_steps = 0
    total_quizzes = 0

    for fpath in target_files:
        rel = os.path.relpath(fpath, ROOT_DIR)
        if not os.path.exists(fpath):
            errors.append(f"Không tìm thấy file: {rel}")
            continue
        src = open(fpath, 'r', encoding='utf-8').read()

        for rx, msg in FORBIDDEN_PATTERNS:
            if rx.search(src):
                errors.append(f"{rel}: {msg}")

        try:
            formulas = JSDataParser(src, rel).parse_formulas_array()
        except JSParseError as e:
            errors.append(str(e))
            continue

        if not isinstance(formulas, list) or len(formulas) == 0:
            errors.append(f"{rel}: Mảng FORMULAS rỗng")
            continue

        for f in formulas:
            validate_formula_item(f, rel, errors)
            fid = f.get('id')
            if fid:
                if fid in all_formulas:
                    errors.append(f"{rel}: Trùng lặp ID công thức `{fid}` (đã có ở {all_formulas[fid]['_file']})")
                else:
                    f['_file'] = rel
                    all_formulas[fid] = f
            for ex in f.get('workedExamples', []):
                total_examples += 1
                total_steps += len(ex.get('steps', []))
            total_quizzes += len(f.get('quiz', []))

    # Toàn cục: kiểm tra độ phủ ID nền tảng & 100% liên kết chéo
    if not single_mode:
        canonical_prereqs = load_canonical_prereq_ids()
        missing_prereqs = sorted(canonical_prereqs - set(all_formulas.keys()))
        if missing_prereqs:
            errors.append(f"Thiếu {len(missing_prereqs)} ID nền tảng chuẩn trong prereq-id-spec.md: {missing_prereqs}")

        for fid, f in all_formulas.items():
            rel = f['_file']
            for pid in f.get('prerequisiteIds', []):
                if pid not in all_formulas:
                    errors.append(f"{rel} [{fid}]: prerequisiteIds tham chiếu tới ID không tồn tại `{pid}`")
            for rid in f.get('relatedFormulaIds', []):
                if rid not in all_formulas:
                    errors.append(f"{rel} [{fid}]: relatedFormulaIds tham chiếu tới ID không tồn tại `{rid}`")
            for ex in f.get('workedExamples', []):
                for st in ex.get('steps', []):
                    for ref in st.get('formulaRefs', []):
                        rfid = ref.get('formulaId')
                        if rfid not in all_formulas:
                            errors.append(
                                f"{rel} [{fid}] Ex[{ex.get('id')}] Step {st.get('stepIndex')}: "
                                f"formulaRefs trỏ tới ID không tồn tại `{rfid}`"
                            )

    if errors:
        print(f"PHÁT HIỆN {len(errors)} LỖI KIỂM ĐỊNH:")
        for e in errors[:80]:
            print("  [X]", e)
        if len(errors) > 80:
            print(f"  ... và {len(errors) - 80} lỗi khác.")
        sys.exit(1)

    print(
        f"OK! Kiểm định thành công {len(target_files)} file | "
        f"{len(all_formulas)} công thức | {total_examples} ví dụ | "
        f"{total_steps} vi bước | {total_quizzes} câu quiz."
    )


if __name__ == '__main__':
    main()
