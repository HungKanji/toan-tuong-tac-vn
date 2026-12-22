# Toán Đại Học Tương Tác Tiếng Việt (Từ Mất Gốc → Toán Cao Cấp 1, 2 & Giải Tích)

Nền tảng web học Toán đại học tương tác toàn diện bằng tiếng Việt, thiết kế chuyên biệt cho sinh viên từ mất gốc hoàn toàn đến chinh phục điểm A các môn **Toán cao cấp 1**, **Toán cao cấp 2** và **Giải tích**.

## Cách chạy ngay lập tức (Offline 100%, không cần cài đặt)

Toàn bộ thư viện **React 18** và **KaTeX 0.16.11** (kèm 20 bộ font Toán `.woff2`) đã được đóng gói cục bộ trong `vendor/`.

- **Cách 1 (Mở trực tiếp):** Nháy đúp mở thẳng file `index.html` trên trình duyệt Chrome / Edge.
- **Cách 2 (Chạy qua Local HTTP Server):**
  ```powershell
  cd C:\Users\Administrator\.gemini\antigravity\scratch\toan-tuong-tac-vn
  python -m http.server 8080
  ```
  Sau đó truy cập `http://localhost:8080`.

## Kiến trúc thư mục chuẩn hóa

- `src/schema/types.ts`: Định nghĩa đầy đủ TypeScript Schema (`PrerequisiteFormula`, `MainFormula`, `WorkedExample`, `AnimationStep`, `FormulaReferenceMapping`, `BeginnerIntuitionBox`, `QuizQuestion`).
- `src/schema/registry.js`: Kho dữ liệu chuẩn hóa & bộ lập chỉ mục liên kết chéo hai chiều đệ quy `O(1)`.
- `src/data/courses-chapters.js`: Cấu trúc 4 học phần & 29 chương.
- `src/data/prerequisites/ch01..ch07.js`: 46 chuyên đề công thức gốc rễ cấp 2 – cấp 3.
- `src/data/tcc1/ch01..ch08.js`: Toàn bộ 8 chương Toán cao cấp 1 (Đại số tuyến tính & Cơ sở).
- `src/data/tcc2/ch01..ch07.js`: Toàn bộ 7 chương Toán cao cấp 2 (Hàm nhiều biến, Tích phân bội/đường/mặt, Chuỗi & PTVP/Laplace).
- `src/data/calc1/ch01..ch07.js`: Toàn bộ 7 chương Giải tích 1 (Giới hạn, Liên tục, Đạo hàm cấp cao, Khảo sát hàm, Nguyên hàm chuyên sâu, Tích phân suy rộng & Ứng dụng).
- `src/engine/`:
  - `math-renderer.js`: Bộ kết xuất KaTeX hỗ trợ 5 macro mã màu đồng bộ (`\hlT`, `\hlR`, `\hlA`, `\hlC`, `\hlM`).
  - `ChalkboardPlayer.js`: Trình phát Video Bảng phấn tương tác (viết từng nhịp, mũi tên SVG Bézier nối cụm biến đổi, Scrubber Timeline, tốc độ `0.25x`–`2x`, Lặp bước, Tập trung toàn màn hình, Chế độ Mất gốc 3 ô, Chế độ Tự nhẩm lật bước).
  - `speech-narrator.js`: Thuyết minh giọng đọc tiếng Việt đồng bộ qua Web Speech API + Phụ đề.
  - `video-exporter.js`: Quay & tải xuống file video `.webm` thật ngay trên trình duyệt bằng HTML5 Canvas + `MediaRecorder`.
- `src/components/`: `App.js`, `SidebarTree.js`, `FormulaTraceDrawer.js`, `KnowledgeGraphView.js`, `UniversalSearchModal.js`, `PracticeQuizPanel.js`, `CheatSheetView.js`.
- `scripts/validate_curriculum.py`: Công cụ kiểm định AST, chống placeholder, kiểm tra cân bằng ngoặc LaTeX và kiểm tra 100% liên kết chéo hai chiều.
