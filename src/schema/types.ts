/**
 * Hệ thống Kiến trúc Dữ liệu Chuẩn hóa (Normalized Curriculum Schema)
 * Nền tảng Học Toán Đại Học Tương Tác Bằng Tiếng Việt (Từ Mất Gốc Đến Nâng Cao)
 */

export type CourseId = 'prereq' | 'tcc1' | 'tcc2' | 'calc1';

export type DifficultyLevel = 'co-ban' | 'trung-binh' | 'nang-cao' | 'meo-thi';

export type ExampleDifficulty = 'de' | 'trung-binh' | 'kho';

/**
 * Vai trò của công thức được gắn thẻ ở từng vi bước giải:
 * - 'primary': Công thức chính đang học (nhãn xanh đậm)
 * - 'related': Công thức phụ / liên quan cùng bậc đại học hoặc chương liên đới (nhãn tím)
 * - 'prerequisite': Công thức nền tảng gốc rễ cấp 2 - cấp 3 (nhãn cam)
 */
export type FormulaRole = 'primary' | 'related' | 'prerequisite';

/**
 * Mã màu đồng bộ trên Bảng Phấn (nhúng trực tiếp trong LaTeX qua macro KaTeX):
 * - \hlT{...} (Transform - Cam/Vàng): Cụm biểu thức sắp được biến đổi hoặc thay thế
 * - \hlR{...} (Result    - Xanh lá): Kết quả mới sinh ra sau khi áp dụng công thức
 * - \hlA{...} (Applied   - Xanh dương): Thành phần công thức được áp dụng trực tiếp
 * - \hlC{...} (Cancel    - Đỏ + gạch chéo): Phần tử bị triệt tiêu / rút gọn / loại bỏ
 * - \hlM{...} (Move      - Tím): Hằng số / ẩn phụ / dấu âm được chuyển vế đổi dấu
 */
export type HighlightColorMacro = '\\hlT' | '\\hlR' | '\\hlA' | '\\hlC' | '\\hlM';

/**
 * Ánh xạ trực quan từng ký hiệu tổng quát (a, b, u, v, x...) sang cụm biểu thức thực tế trong bài
 */
export interface VariableMapping {
  symbolLatex: string;
  expressionLatex: string;
  note?: string;
}

/**
 * Thẻ truy vết công thức gắn tại mỗi vi bước giải (FormulaReferenceMapping)
 */
export interface FormulaReferenceMapping {
  formulaId: string;
  role: FormulaRole;
  whyUsed: string;
  mappings: VariableMapping[];
}

/**
 * Ba ô tư duy cho "Chế độ Mất gốc" (Beginner Intuition Mode) tại mỗi bước
 */
export interface BeginnerIntuitionBox {
  signToLookFor: string;   // "Nhìn thấy dấu hiệu gì?"
  whyThisStep: string;     // "Tại sao lại nghĩ ra bước này?"
  pitfallToAvoid: string;  // "Chỗ dễ sai cần né"
}

/**
 * Một vi bước trên Trình phát Video Mô phỏng Bảng Phấn (AnimationStep)
 * Cấm tuyệt đối nhảy bước: mỗi phép biến đổi sơ cấp tách thành 1 AnimationStep độc lập.
 */
export interface AnimationStep {
  stepIndex: number;
  title: string;
  actionTag: string;
  latex: string;
  plainLatex?: string;
  transitionLabel?: string;
  explanation: string;
  narrationText: string;
  durationMs?: number;
  formulaRefs: FormulaReferenceMapping[];
  intuition: BeginnerIntuitionBox;
}

/**
 * Ví dụ giải chi tiết từng vi bước (WorkedExample)
 */
export interface WorkedExample {
  id: string;
  difficulty: ExampleDifficulty;
  title: string;
  problemStatement: string;
  problemLatex: string;
  goalSummary: string;
  finalAnswerLatex: string;
  steps: AnimationStep[];
}

/**
 * Biến thể công thức hoặc trường hợp đặc biệt
 */
export interface FormulaVariant {
  title: string;
  latex: string;
  note: string;
}

/**
 * Câu hỏi trắc nghiệm kiểm tra nhanh trong Chế độ Tự luyện
 */
export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

/**
 * Cấu trúc chung cho mọi Công thức trong hệ thống
 */
export interface BaseFormula {
  id: string;
  kind: 'prerequisite' | 'main';
  courseId: CourseId;
  chapterId: string;
  order: number;
  title: string;
  shortTitle: string;
  level: DifficultyLevel;
  formulaLatex: string;
  conditionsLatex?: string;
  plainLanguage: string;
  miniExampleLatex: string;
  miniExampleNote?: string;
  variants: FormulaVariant[];
  patternRecognition: string[];
  patternKeywords: string[];
  examTips: string[];
  classicMistakes: string[];
  prerequisiteIds: string[];
  relatedFormulaIds?: string[];
  workedExamples: WorkedExample[];
  quiz: QuizQuestion[];
}

/**
 * Công thức Nền tảng / Gốc rễ (Cấp 2 - Cấp 3)
 */
export interface PrerequisiteFormula extends BaseFormula {
  kind: 'prerequisite';
  courseId: 'prereq';
  gradeOrigin: string;
}

/**
 * Công thức Toán Đại học (Toán cao cấp 1, Toán cao cấp 2, Giải tích)
 */
export interface MainFormula extends BaseFormula {
  kind: 'main';
  courseId: 'tcc1' | 'tcc2' | 'calc1';
  universityTopic: string;
}

export type AnyFormula = PrerequisiteFormula | MainFormula;

export interface Chapter {
  id: string;
  courseId: CourseId;
  order: number;
  code: string;
  title: string;
  subtitle: string;
  overview: string;
  icon: string;
}

export interface Course {
  id: CourseId;
  order: number;
  code: string;
  title: string;
  shortTitle: string;
  description: string;
  accentColor: string;
  icon: string;
}

export interface UserLearningState {
  theme: 'chalkboard' | 'studio-dark' | 'whiteboard';
  beginnerMode: boolean;
  masteredIds: Record<string, boolean>;
  bookmarkedIds: Record<string, boolean>;
  notesById: Record<string, string>;
  recentIds: string[];
  quizScores: Record<string, { score: number; total: number; updatedAt: string }>;
}
