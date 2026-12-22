# Hướng dẫn Chuẩn Biên soạn Dữ liệu Công thức & Bài giải Vi bước

Tất cả các file dữ liệu trong `src/data/**` PHẢI tuân thủ nghiêm ngặt cấu trúc dưới đây để bộ kiểm định `scripts/validate_curriculum.py` và engine `ChalkboardPlayer` vận hành 100% không lỗi.

## 1. Cấu trúc khung bắt buộc của mỗi file `.js`

```js
(function () {
  'use strict';
  const tex = String.raw;

  const FORMULAS = [
    // Danh sách các object PrerequisiteFormula hoặc MainFormula
  ];

  if (typeof window !== 'undefined' && window.MathRegistry) {
    window.MathRegistry.registerFormulas(FORMULAS);
  }
})();
```

### Quy tắc chuỗi & LaTeX SỐNG CÒN:
1. **LUÔN dùng ``tex`...` ``** cho mọi chuỗi có chứa ký hiệu LaTeX (`formulaLatex`, `conditionsLatex`, `miniExampleLatex`, `problemLatex`, `finalAnswerLatex`, `latex`, `symbolLatex`, `expressionLatex`) VÀ cho cả các chuỗi tiếng Việt có nhúng `$...$` (`plainLanguage`, `explanation`, `question`, `options`, `variants.note`, `classicMistakes`, `examTips`, `patternRecognition`, `intuition.*`).
   - Lý do: Trong JS thường, `"\tan"`, `"\frac"`, `"\beta"`, `"\rho"` sẽ bị biến thành ký tự TAB, FormFeed, Backspace, Carriage Return! Dùng ``tex`\tan x + \frac{1}{2}` `` giữ nguyên 100% dấu `\`.
2. **KHÔNG dùng `` ${ `` hay dấu backtick `` ` ``** bên trong ``tex`...` ``.
3. **5 Macro Mã Màu Đồng Bộ trong `step.latex`** (được định nghĩa sẵn trong KaTeX engine):
   - `\hlT{...}` (**Cam/Vàng**): Cụm biểu thức sắp được biến đổi hoặc thay thế.
   - `\hlR{...}` (**Xanh lá**): Kết quả mới sinh ra sau khi áp dụng công thức.
   - `\hlA{...}` (**Xanh dương**): Thành phần công thức được áp dụng trực tiếp.
   - `\hlC{...}` (**Đỏ + gạch chéo mượt**): Phần tử bị triệt tiêu / rút gọn / loại bỏ.
   - `\hlM{...}` (**Tím**): Hằng số / ẩn phụ / dấu âm được chuyển vế đổi dấu.
   - *Lưu ý KaTeX:* Không đặt `\hlX{...}` bọc ngang qua ký tự `&` hoặc `\\` của môi trường `matrix`/`cases`/`aligned` (hãy đặt `\hlX{...}` bên trong từng ô của ma trận hoặc từng vế). Đảm bảo ngoặc nhọn `{` và `}` cân bằng tuyệt đối.
4. **CẤM TUYỆT ĐỐI PLACEHOLDER:**
   - Cấm viết `TODO`, `...` để cắt bớt bước, `"tương tự ta có"`, `"rút gọn nhanh ta được"`.
   - Mỗi `WorkedExample` phải tách nhỏ từng phép biến đổi sơ cấp thành **6 đến 14+ bước (`AnimationStep`)** liên tiếp rõ ràng cho người mất gốc hoàn toàn cũng theo kịp.
   - `narrationText` là câu thuyết minh tiếng Việt tự nhiên cho giọng đọc AI (KHÔNG chứa mã LaTeX thô kiểu `\frac`, `\sqrt`; hãy viết chữ đọc tự nhiên như `" căn bậc hai của x cộng 1 "`, `" x bình phương trừ 4 chia cho x trừ 2 "`).

## 2. Mẫu chuẩn 1 object Formula hoàn chỉnh

- Nếu thuộc `courseId: 'prereq'`:
  - `kind: 'prerequisite'`
  - `gradeOrigin: 'Toán Lớp 8 — Hằng đẳng thức'` (bắt buộc có `gradeOrigin`)
- Nếu thuộc `courseId: 'tcc1' | 'tcc2' | 'calc1'`:
  - `kind: 'main'`
  - `universityTopic: 'Đại số tuyến tính — Ma trận & Định thức'` (bắt buộc có `universityTopic`)

Mọi trường bắt buộc của mỗi Formula:
- `id`: string (duy nhất; với `prereq` PHẢI khớp chính xác 100% danh sách trong `src/schema/prereq-id-spec.md`)
- `kind`: `'prerequisite'` hoặc `'main'`
- `courseId`: `'prereq' | 'tcc1' | 'tcc2' | 'calc1'`
- `chapterId`: khớp chính xác ID chương trong `src/data/courses-chapters.js`
- `order`: số thứ tự nguyên dương trong chương (1, 2, 3...)
- `title`: tên công thức đầy đủ rõ ràng
- `shortTitle`: tên ngắn gọn (2-6 từ) hiển thị trên Badge & Đồ thị tri thức
- `level`: `'co-ban' | 'trung-binh' | 'nang-cao' | 'meo-thi'`
- `formulaLatex`: công thức tổng quát chuẩn KaTeX
- `conditionsLatex`: điều kiện áp dụng (chuỗi rỗng `''` nếu áp dụng với mọi số thực)
- `plainLanguage`: giải thích bằng ngôn ngữ đời thường siêu dễ hiểu
- `miniExampleLatex`: ví dụ 1 dòng siêu dễ cho Popup truy vết
- `miniExampleNote`: giải thích ngắn cho ví dụ mini
- `variants`: mảng ít nhất 2 phần tử `{ title, latex, note }` (biến thể & trường hợp đặc biệt)
- `patternRecognition`: mảng ít nhất 2-3 dấu hiệu nhận diện dạng bài bằng lời
- `patternKeywords`: mảng ít nhất 4-6 từ khóa tìm kiếm dạng bài (vd: `['0/0', 'hieu hai binh phuong', 'a^2 - b^2', 'rut gon phan thuc']`)
- `examTips`: mảng ít nhất 2 mẹo làm bài phòng thi
- `classicMistakes`: mảng ít nhất 2 lỗi sai kinh điển cần tránh
- `prerequisiteIds`: mảng các ID công thức gốc rễ (lấy từ `src/schema/prereq-id-spec.md` hoặc ID công thức trước đó trong cùng môn; các công thức sơ cấp nhất ở `ch01-arithmetic.js` có thể để `[]` hoặc trỏ về quy tắc dấu đầu tiên)
- `relatedFormulaIds`: mảng ID công thức liên quan (có thể `[]` hoặc trỏ tới công thức cùng chương)
- `workedExamples`: mảng **ít nhất 1-2 ví dụ hoàn chỉnh** (`difficulty: 'de' | 'trung-binh' | 'kho'`), mỗi ví dụ có:
  - `id`, `difficulty`, `title`, `problemStatement`, `problemLatex`, `goalSummary`, `finalAnswerLatex`
  - `steps`: mảng **từ 6 bước trở lên**, mỗi bước có đủ:
    - `stepIndex` (1, 2, 3...)
    - `title`
    - `actionTag`
    - `latex` (có dùng ít nhất 1 macro màu `\hlT`, `\hlR`, `\hlA`, `\hlC`, `\hlM`)
    - `transitionLabel` (chuỗi ngắn mô tả mũi tên từ dòng trên xuống dòng này; bước 1 để `'Đề bài xuất phát'`)
    - `explanation` (lời giảng chi tiết tiếng Việt, hỗ trợ `$...$`)
    - `narrationText` (lời đọc tiếng Việt tự nhiên không chứa ký hiệu `\` LaTeX)
    - `durationMs` (số ms từ `3500` đến `6000`)
    - `formulaRefs`: mảng `FormulaReferenceMapping[]` liệt kê ĐẦY ĐỦ công thức chính (`role: 'primary'`), phụ (`role: 'related'`), nền tảng (`role: 'prerequisite'`), mỗi phần tử gồm `{ formulaId, role, whyUsed, mappings: [{ symbolLatex, expressionLatex, note }] }`
    - `intuition`: `{ signToLookFor, whyThisStep, pitfallToAvoid }`
- `quiz`: mảng **ít nhất 2 câu hỏi trắc nghiệm** `{ id, question, options: [4 đáp án], correctIndex: 0..3, explanation }`.
