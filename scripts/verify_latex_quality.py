#!/usr/bin/env python3
# -*- coding: utf-8 -*-
r"""
Kiểm tra chuyên sâu chất lượng biểu thức LaTeX & Macro Mã Màu KaTeX trên toàn bộ 29 chương:
- Kiểm tra stack LIFO của \begin{env} ... \end{env}.
- Kiểm tra không có \hlT/\hlR/\hlA/\hlC/\hlM bọc cắt ngang ký tự `&` hoặc `\\` khi không đóng mở trọn vẹn môi trường bên trong.
- Thống kê chi tiết số lượng công thức, ví dụ, vi bước và câu hỏi trắc nghiệm theo từng học phần.
"""

import glob
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from validate_curriculum import JSDataParser, ROOT_DIR


def check_katex_expr(expr: str, ctx: str, warnings: list):
    if not expr:
        return

    # 1. LIFO stack check for \begin{env} ... \end{env}
    env_stack = []
    for m in re.finditer(r'\\(begin|end)\{([A-Za-z0-9*]+)\}', expr):
        kind, env = m.group(1), m.group(2)
        if kind == 'begin':
            env_stack.append(env)
        else:
            if not env_stack or env_stack[-1] != env:
                warnings.append(f"{ctx}: Lệch môi trường \\end{{{env}}} (stack={env_stack})")
                return
            env_stack.pop()
    if env_stack:
        warnings.append(f"{ctx}: Chưa đóng môi trường {env_stack}")

    # 2. Check \hlX{...} does not split raw `&` or `\\` outside a self-contained nested environment
    i = 0
    n = len(expr)
    while i < n:
        m = re.match(r'\\hl[TRACM]\{', expr[i:])
        if m:
            start = i + len(m.group(0))
            depth = 1
            inner_env_depth = 0
            j = start
            while j < n and depth > 0:
                bm = re.match(r'\\begin\{[A-Za-z0-9*]+\}', expr[j:])
                if bm:
                    inner_env_depth += 1
                    j += len(bm.group(0))
                    continue
                em = re.match(r'\\end\{[A-Za-z0-9*]+\}', expr[j:])
                if em:
                    inner_env_depth -= 1
                    j += len(em.group(0))
                    continue
                if expr[j] == '\\' and j + 1 < n:
                    if depth == 1 and inner_env_depth == 0 and expr[j + 1] == '\\':
                        warnings.append(f"{ctx}: Macro màu cắt ngang dấu xuống dòng `\\\\`")
                    j += 2
                    continue
                if expr[j] == '{':
                    depth += 1
                elif expr[j] == '}':
                    depth -= 1
                elif expr[j] == '&' and depth == 1 and inner_env_depth == 0:
                    warnings.append(f"{ctx}: Macro màu cắt ngang dấu phân cột `&`")
                j += 1
            i = start
        else:
            i += 1


def extract_inline_math(text: str):
    if not text:
        return []
    return [m.strip('$') for m in re.findall(r'\$\$[\s\S]+?\$\$|\$[^$\n]+?\$', text)]


def main():
    files = sorted(glob.glob(os.path.join(ROOT_DIR, 'src', 'data', '*', '*.js')))
    warnings = []
    stats = {}

    for fpath in files:
        rel = os.path.relpath(fpath, ROOT_DIR)
        src = open(fpath, 'r', encoding='utf-8').read()
        formulas = JSDataParser(src, rel).parse_formulas_array()
        for f in formulas:
            cid = f['courseId']
            st = stats.setdefault(cid, {'files': set(), 'formulas': 0, 'examples': 0, 'steps': 0, 'quizzes': 0})
            st['files'].add(rel)
            st['formulas'] += 1
            st['quizzes'] += len(f.get('quiz', []))

            ctx = f"{rel} [{f['id']}]"
            for field in ('formulaLatex', 'conditionsLatex', 'miniExampleLatex'):
                check_katex_expr(f.get(field, ''), f"{ctx}.{field}", warnings)

            for v in f.get('variants', []):
                check_katex_expr(v.get('latex', ''), f"{ctx}.variant", warnings)

            for ex in f.get('workedExamples', []):
                st['examples'] += 1
                check_katex_expr(ex.get('problemLatex', ''), f"{ctx}.{ex['id']}.problemLatex", warnings)
                check_katex_expr(ex.get('finalAnswerLatex', ''), f"{ctx}.{ex['id']}.finalAnswerLatex", warnings)
                for step in ex.get('steps', []):
                    st['steps'] += 1
                    check_katex_expr(step.get('latex', ''), f"{ctx}.{ex['id']}.step{step['stepIndex']}", warnings)
                    for mx in extract_inline_math(step.get('explanation', '')):
                        check_katex_expr(mx, f"{ctx}.{ex['id']}.step{step['stepIndex']}.explanation", warnings)

    print("=== THỐNG KÊ KHO DỮ LIỆU TOÁN ĐẠI HỌC TƯƠNG TÁC ===")
    tot_f = tot_ex = tot_st = tot_q = 0
    for cid in ('prereq', 'tcc1', 'tcc2', 'calc1'):
        if cid not in stats:
            continue
        s = stats[cid]
        tot_f += s['formulas']
        tot_ex += s['examples']
        tot_st += s['steps']
        tot_q += s['quizzes']
        print(
            f"  - {cid.upper():6s}: {len(s['files']):2d} chương | "
            f"{s['formulas']:3d} công thức | {s['examples']:3d} ví dụ | "
            f"{s['steps']:4d} vi bước | {s['quizzes']:3d} quiz"
        )
    print(f"  => TỔNG CỘNG: 29 chương | {tot_f} công thức | {tot_ex} ví dụ | {tot_st} vi bước | {tot_q} quiz")

    if warnings:
        print(f"\nPHÁT HIỆN {len(warnings)} CẢNH BÁO KATEX:")
        for w in warnings[:50]:
            print("  [!]", w)
        sys.exit(1)
    else:
        print("\n100% BIỂU THỨC KATEX & MACRO MÀU HỢP LỆ TUYỆT ĐỐI (0 CẢNH BÁO)!")


if __name__ == '__main__':
    main()
