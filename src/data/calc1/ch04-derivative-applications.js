(function () {
  'use strict';
  const tex = String.raw;

  const FORMULAS = [
    // =========================================================================
    // 1. XÉT TÍNH ĐƠN ĐIỆU & ĐIỀU KIỆN ĐỦ TÌM CỰC TRỊ (ĐỔI DẤU f' & ĐẠO HÀM CẤP k)
    // =========================================================================
    {
      id: 'calc1-ch4-monotonicity-extrema',
      kind: 'main',
      courseId: 'calc1',
      chapterId: 'calc1-ch4-derivative-applications',
      order: 1,
      title: 'Xét Tính Đơn điệu & Điều kiện Đủ Tìm Cực trị Hàm Một Biến (Đổi dấu f\' & Đạo hàm Cấp k)',
      shortTitle: 'Đơn điệu & Cực trị (cấp 1, 2, k)',
      level: 'co-ban',
      universityTopic: 'Giải tích 1 — Chiều biến thiên và lý thuyết cực trị địa phương hàm một biến',
      formulaLatex: tex`\begin{cases} f'(x) > 0, \;\forall x \in I \implies f \text{ đồng biến ngặt}; \quad f'(x) < 0, \;\forall x \in I \implies f \text{ nghịch biến ngặt} \\ \text{QT1 (Đổi dấu } f'\text{ qua } x_0\text{): } (+\to-) \implies \text{Cực đại}; \quad (-\to+) \implies \text{Cực tiểu} \\ \text{QT2 (} f'(x_0) = 0\text{): } f''(x_0) < 0 \implies \text{Cực đại}; \quad f''(x_0) > 0 \implies \text{Cực tiểu} \\ \text{QT Tổng quát: } f'(x_0) = \dots = f^{(k-1)}(x_0) = 0 \neq f^{(k)}(x_0) \implies \begin{cases} k \text{ chẵn: Cực trị } (f^{(k)} < 0 \text{ CĐ}; \; > 0 \text{ CT}) \\ k \text{ lẻ: KHÔNG là cực trị!} \end{cases} \end{cases}`,
      conditionsLatex: tex`I \text{ là một khoảng liên thông! Điểm tới hạn } x_0 \in D_f \text{ gồm CẢ điểm dừng } f'(x_0) = 0 \text{ LẪN điểm tại đó } \nexists f'(x_0).`,
      plainLanguage: tex`Dấu của đạo hàm $f'(x)$ chính là la bàn chỉ hướng đi của đường cong: **$f'(x) > 0$ là leo dốc** (đồng biến), **$f'(x) < 0$ là xuống dốc** (nghịch biến). Khi leo lên rồi tụt xuống ($+ \to -$) bạn đứng ở **đỉnh đồi (Cực đại)**; khi tụt xuống rồi leo lên ($- \to +$) bạn đứng ở **đáy thung lũng (Cực tiểu)**. Nếu tại điểm dừng $f'(x_0) = 0$ mà $f''(x_0)$ cũng bằng $0$ (Quy tắc 2 thông thường bó tay!), Giải tích đại học trang bị cho bạn **Quy tắc đạo hàm cấp $k$ đầu tiên khác $0$**: cứ đạo hàm tiếp cho đến cấp $k$ đầu tiên làm $f^{(k)}(x_0) \neq 0$ — nếu cấp **$k$ CHẴN** (giống hình chữ U của $x^4$) thì chắc chắn là cực trị; nếu cấp **$k$ LẺ** (giống yên ngựa trượt dốc của $x^3$) thì chắc chắn **KHÔNG PHẢI cực trị**!`,
      miniExampleLatex: tex`f(x) = x^4 \text{ tại } x_0 = 0: \quad f'(0) = f''(0) = f^{(3)}(0) = 0, \;\; f^{(4)}(0) = 24 > 0 \; (k = 4 \text{ chẵn}) \implies x_0 = 0 \text{ là điểm cực tiểu!}`,
      miniExampleNote: tex`Tại $x_0 = 0$, $f''(0) = 0$ chưa kết luận được, nhưng đạo hàm đầu tiên khác $0$ là cấp $k = 4$ (chẵn) và dương $> 0$ nên đạt cực tiểu!`,
      variants: [
        {
          title: 'Định lý mở rộng tính đơn điệu ngặt khi f\'(x) = 0 tại hữu hạn điểm rời rạc',
          latex: tex`f \in C(I), \;\; f'(x) \ge 0 \; (\forall x \in I) \text{ và } f'(x) = 0 \text{ chỉ tại hữu hạn điểm} \implies f \text{ đồng biến ngặt trên } I`,
          note: tex`Ví dụ $f(x) = x^3$ có $f'(x) = 3x^2 \ge 0$ và $f'(x) = 0$ chỉ tại duy nhất 1 điểm $x = 0$, nên $f(x) = x^3$ vẫn đồng biến ngặt trên toàn bộ $\mathbb{R}$!`
        },
        {
          title: 'Cực trị tại điểm gãy nhọn (nơi f liên tục nhưng KHÔNG tồn tại f\'(x₀))',
          latex: tex`f(x) = \sqrt[3]{x^2} = x^{2/3} \implies f'(x) = \frac{2}{3\sqrt[3]{x}} \; (\nexists f'(0)), \text{ đổi dấu } (- \to +) \text{ qua } 0 \implies x_0 = 0 \text{ vẫn là điểm cực tiểu!}`,
          note: tex`Quy tắc 1 (đổi dấu $f'$) mạnh hơn Quy tắc 2 vì dùng được cho CẢ những điểm gãy nhọn không có đạo hàm như $|x|$ hay $\sqrt[3]{x^2}$, miễn là hàm liên tục tại $x_0$!`
        }
      ],
      patternRecognition: [
        tex`Đề bài yêu cầu tìm các khoảng đơn điệu và cực trị của hàm phân thức, căn thức, mũ – logarit như $y = x e^{-x}$, $y = x^2 \ln x$, $y = \frac{x^2 - 3x + 3}{x - 1}$: lập bảng biến thiên dùng Quy tắc 1 (xét dấu $f'$).`,
        tex`Đề cho hàm lượng giác hoặc hàm ẩn khó xét dấu $f'(x)$ trên lân cận, hoặc cho trực tiếp biểu thức Taylor $f(x) = 2 - 5(x - 1)^6 + o((x - 1)^6)$ rồi hỏi cực trị tại $x_0 = 1$: dùng ngay Quy tắc đạo hàm cấp $k$ ($k = 6$ chẵn, $f^{(6)}(1) = -5 \cdot 6! < 0 \implies$ cực đại)!`,
        tex`Lưu ý trình bày kết luận khoảng đơn điệu trên tập xác định bị đứt như $\mathbb{R} \setminus \{1\}$: PHẢI ghi tách bằng chữ **"và"** (đồng biến trên $(-\infty, 0)$ **và** $(2, +\infty)$), TUYỆT ĐỐI KHÔNG dùng dấu hợp $\cup$!`
      ],
      patternKeywords: [
        'tinh don dieu', 'dong bien', 'nghich bien', 'cuc dai', 'cuc tieu', 'diem toi han', 'diem dung', 'quy tac dao ham cap k'
      ],
      examTips: [
        tex`Mẹo nhìn khai triển Taylor đọc cực trị trong 2 giây: Nếu $f(x) = f(x_0) + a_k (x - x_0)^k + o((x - x_0)^k)$ với $k \ge 2$ và $a_k \neq 0$, chỉ cần nhìn mũ $k$: **$k$ lẻ $\implies$ không cực trị**; **$k$ chẵn và $a_k > 0 \implies$ cực tiểu**; **$k$ chẵn và $a_k < 0 \implies$ cực đại**!`,
        tex`Bất cứ khi nào xét dấu $f'(x)$, hãy nhìn tập xác định $D_f$ TRƯỚC: nghiệm của $f'(x) = 0$ mà rơi ra ngoài $D_f$ thì gạch bỏ ngay, còn điểm làm mẫu số bằng $0$ (không thuộc $D_f$) vẫn phải đưa lên bảng xét dấu bằng gạch sọc kép $\Vert$ vì $f'(x)$ có thể đổi dấu qua tiệm cận đứng!`
      ],
      classicMistakes: [
        tex`Gộp hai khoảng đơn điệu rời nhau bằng ký hiệu hợp tập hợp $\cup$: ví dụ hàm $y = -\frac{1}{x}$ có $y' = \frac{1}{x^2} > 0$ với mọi $x \neq 0$, viết "hàm đồng biến trên $(-\infty, 0) \cup (0, +\infty)$" là **SAI NẶNG** (vì $-1 < 1$ nhưng $f(-1) = 1 > -1 = f(1)$!). Phải viết: đồng biến trên từng khoảng $(-\infty, 0)$ và $(0, +\infty)$.`,
        tex`Thấy $f'(x_0) = 0$ và $f''(x_0) = 0$ đã vội kết luận "$x_0$ không phải là cực trị"! Sai! Khi $f''(x_0) = 0$ là chưa kết luận được ở cấp 2, phải xét tiếp cấp $3, 4 \dots$ hoặc bảng đổi dấu của $f'(x)$ (như $x^4$ có $f''(0) = 0$ nhưng vẫn là cực tiểu!).`
      ],
      prerequisiteIds: [
        'pre-deriv-rules',
        'pre-deriv-exp-log',
        'pre-deriv-power-rad',
        'pre-eq-quadratic-viet'
      ],
      relatedFormulaIds: [
        'calc1-ch3-mean-value-theorems',
        'calc1-ch3-taylor-maclaurin-expansion',
        'calc1-ch4-convexity-inflection-points',
        'calc1-ch4-curve-sketching-optimization'
      ],
      workedExamples: [
        {
          id: 'calc1-ch4-ex-ext-1',
          difficulty: 'trung-binh',
          title: 'Xét các khoảng đơn điệu và tìm cực trị của hàm số tích mũ y = (x² − 3) · e^x',
          problemStatement: tex`Tìm các khoảng đồng biến, nghịch biến và các điểm cực trị (cùng giá trị cực trị) của hàm số $f(x) = (x^2 - 3)e^x$.`,
          problemLatex: tex`f(x) = (x^2 - 3)e^x \quad \longrightarrow \quad \text{Khoảng đơn điệu & Cực trị}`,
          goalSummary: tex`Tìm tập xác định, tính đạo hàm $f'(x)$ theo quy tắc tích và đặt nhân tử chung $e^x > 0$, giải $f'(x) = 0$, xét dấu tam thức bậc hai để kết luận các khoảng đơn điệu và dùng cả quy tắc đổi dấu lẫn $f''(x_0)$ kiểm chứng cực đại – cực tiểu.`,
          finalAnswerLatex: tex`\begin{cases} \text{Đồng biến trên } (-\infty, -3) \text{ và } (1, +\infty); \quad \text{Nghịch biến trên } (-3, 1) \\ x_{\text{CĐ}} = -3, \; y_{\text{CĐ}} = 6e^{-3}; \qquad x_{\text{CT}} = 1, \; y_{\text{CT}} = -2e \end{cases}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Tìm tập xác định và tính đạo hàm f\'(x) bằng quy tắc đạo hàm tích',
              actionTag: 'Tính đạo hàm tích f\'(x)',
              latex: tex`D = \mathbb{R}; \qquad f'(x) = \hlT{(x^2 - 3)'} e^x + (x^2 - 3)\hlT{(e^x)'} = \hlR{2x \cdot e^x + (x^2 - 3)e^x}`,
              transitionLabel: 'Đề bài xuất phát & Áp dụng (u·v)\' = u\'v + uv\'',
              explanation: tex`Hàm số xác định và khả vi trên toàn trục thực $D = \mathbb{R}$. Áp dụng công thức đạo hàm của một tích $(uv)' = u'v + uv'$ với $u = x^2 - 3 \implies u' = 2x$ và $v = e^x \implies v' = e^x$.`,
              narrationText: 'Bước một, hàm số xác định trên toàn tập số thực R. Áp dụng quy tắc đạo hàm của một tích, ta có đạo hàm của x bình trừ 3 là 2 x nhân với e mũ x, cộng với x bình trừ 3 nhân đạo hàm của e mũ x vẫn là e mũ x.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-rules',
                  role: 'prerequisite',
                  whyUsed: 'Quy tắc đạo hàm của tích (u*v)\' = u\'v + uv\'.',
                  mappings: [
                    { symbolLatex: tex`u(x)`, expressionLatex: tex`x^2 - 3`, note: 'u\'(x) = 2x' },
                    { symbolLatex: tex`v(x)`, expressionLatex: tex`e^x`, note: 'v\'(x) = e^x' }
                  ]
                },
                {
                  formulaId: 'pre-deriv-exp-log',
                  role: 'prerequisite',
                  whyUsed: 'Đạo hàm của hàm mũ cơ số e: (e^x)\' = e^x.',
                  mappings: [
                    { symbolLatex: tex`(e^x)'`, expressionLatex: tex`e^x`, note: 'Xuất hiện nhân tử chung e^x ở cả hai cụm' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mọi bài đạo hàm tích có chứa $e^{ax}$ luôn sinh ra nhân tử chung $e^{ax} > 0$ ở tất cả các hạng tử!`,
                whyThisStep: tex`Chuẩn bị đặt $e^x$ ra ngoài để gom phần còn lại thành một đa thức bậc hai xét dấu cực dễ.`,
                pitfallToAvoid: tex`Quên quy tắc tích mà viết bừa $f'(x) = (x^2 - 3)'(e^x)' = 2x e^x$!`
              }
            },
            {
              stepIndex: 2,
              title: 'Đặt nhân tử chung e^x > 0 và phân tích tam thức bậc hai thành nhân tử',
              actionTag: 'Đặt e^x & Tách nhân tử',
              latex: tex`f'(x) = e^x\hlT{(x^2 + 2x - 3)} = \hlR{e^x (x - 1)(x + 3)}`,
              transitionLabel: 'Đặt e^x ra ngoài và tách x² + 2x - 3 = (x - 1)(x + 3)',
              explanation: tex`Đặt $e^x$ làm nhân tử chung, bên trong ngoặc là tam thức bậc hai $x^2 + 2x - 3$. Nhẩm thấy tổng hệ số $a + b + c = 1 + 2 - 3 = 0$ nên tam thức có hai nghiệm $x = 1$ và $x = \frac{c}{a} = -3$, phân tích được thành $(x - 1)(x + 3)$.`,
              narrationText: 'Bước hai, đặt e mũ x làm nhân tử chung, bên trong ngoặc thu gọn thành tam thức bậc hai x bình cộng 2 x trừ 3. Nhẩm nghiệm theo tổng các hệ số bằng 0, ta tách tiếp thành e mũ x nhân với x trừ 1 nhân với x cộng 3.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Đặt nhân tử chung e^x ra khỏi tổng 2x e^x + (x^2 - 3)e^x.',
                  mappings: [
                    { symbolLatex: tex`e^x`, expressionLatex: tex`e^x > 0, \;\forall x \in \mathbb{R}`, note: 'Luôn dương nên không ảnh hưởng tới dấu của f\'(x)' }
                  ]
                },
                {
                  formulaId: 'pre-eq-quadratic-viet',
                  role: 'prerequisite',
                  whyUsed: 'Nhẩm nghiệm a + b + c = 0 của tam thức bậc hai x^2 + 2x - 3.',
                  mappings: [
                    { symbolLatex: tex`x_1, \; x_2`, expressionLatex: tex`-3, \;\; 1`, note: 'Hai nghiệm đơn phân biệt' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$e^x > 0$ với mọi $x \in \mathbb{R}$, nên dấu của $f'(x)$ trùng 100% với dấu của tam thức $(x - 1)(x + 3)$!`,
                whyThisStep: tex`Phân tích thành nhân tử giúp nhìn thấu cả nghiệm lẫn quy tắc xét dấu "trong trái ngoài cùng" ngay lập tức.`,
                pitfallToAvoid: tex`Sắp xếp thứ tự hai nghiệm trên trục số bị ngược ($1$ đứng trước $-3$)! Luôn xếp từ nhỏ đến lớn: $-3$ rồi mới tới $1$!`
              }
            },
            {
              stepIndex: 3,
              title: 'Tìm các điểm dừng f\'(x) = 0 và xét dấu f\'(x) trên từng khoảng',
              actionTag: 'Giải f\'(x) = 0 & Xét dấu',
              latex: tex`f'(x) = 0 \iff \begin{bmatrix} x = -3 \\ x = 1 \end{bmatrix}; \qquad \begin{cases} x \in (-\infty, -3) \cup (1, +\infty) \implies \hlR{f'(x) > 0} \\ x \in (-3, 1) \implies \hlR{f'(x) < 0} \end{cases}`,
              transitionLabel: 'Áp dụng quy tắc "Trong trái, ngoài cùng" với hệ số bậc hai a = 1 > 0',
              explanation: tex`Do $e^x > 0$, phương trình $f'(x) = 0$ có đúng hai nghiệm đơn $x = -3$ và $x = 1$. Tam thức $x^2 + 2x - 3$ có hệ số bậc hai $a = 1 > 0$, nên theo quy tắc "trong trái ngoài cùng": trong khoảng hai nghiệm $(-3, 1)$ thì $f'(x) < 0$; ngoài hai khoảng $(-\infty, -3)$ và $(1, +\infty)$ thì $f'(x) > 0$.`,
              narrationText: 'Bước ba, giải f phẩy x bằng 0 được hai điểm dừng x bằng trừ 3 và x bằng 1. Theo quy tắc xét dấu tam thức bậc hai trong trái ngoài cùng với hệ số a bằng 1 dương: bên trong khoảng từ trừ 3 đến 1 thì f phẩy mang dấu âm, còn bên ngoài hai khoảng âm vô cực đến trừ 3 và từ 1 đến dương vô cực thì f phẩy mang dấu dương.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'pre-eq-quadratic-viet',
                  role: 'prerequisite',
                  whyUsed: 'Quy tắc xét dấu tam thức bậc hai ax^2 + bx + c: trong khoảng hai nghiệm trái dấu a, ngoài khoảng cùng dấu a.',
                  mappings: [
                    { symbolLatex: tex`(-3, 1)`, expressionLatex: tex`f'(x) < 0`, note: 'Trái dấu với a = 1 > 0' },
                    { symbolLatex: tex`(-\infty, -3), \; (1, +\infty)`, expressionLatex: tex`f'(x) > 0`, note: 'Cùng dấu với a = 1 > 0' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dấu của $f'(x)$ lần lượt từ trái sang phải là: $(+) \; 0 \; (-) \; 0 \; (+)$.`,
                whyThisStep: tex`Chuỗi dấu $(+ \to - \to +)$ phác họa ngay hình chữ $N$ đi lên – đi xuống – đi lên của đồ thị!`,
                pitfallToAvoid: tex`Quên rằng $e^x > 0$ rồi cho nhầm $e^x = 0 \implies x = 0$ làm điểm dừng thứ ba!`
              }
            },
            {
              stepIndex: 4,
              title: 'Kết luận chính xác các khoảng đồng biến và nghịch biến của hàm số',
              actionTag: 'Kết luận khoảng đơn điệu',
              latex: tex`\begin{cases} f \text{ đồng biến ngặt trên mỗi khoảng } \hlR{(-\infty, -3)} \text{ và } \hlR{(1, +\infty)} \\ f \text{ nghịch biến ngặt trên khoảng } \hlR{(-3, 1)} \end{cases}`,
              transitionLabel: 'Từ dấu của f\'(x) suy ra chiều biến thiên trên từng khoảng',
              explanation: tex`Dựa vào dấu đạo hàm ở bước 3: hàm số đồng biến trên khoảng $(-\infty, -3)$ **và** khoảng $(1, +\infty)$ (viết tách riêng bằng chữ "và", không dùng dấu $\cup$!); hàm số nghịch biến trên khoảng $(-3, 1)$.`,
              narrationText: 'Bước bốn, kết luận tính đơn điệu: hàm số đồng biến ngặt trên từng khoảng từ âm vô cực đến trừ 3 và từ 1 đến dương vô cực; hàm số nghịch biến ngặt trên khoảng từ trừ 3 đến 1.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch4-monotonicity-extrema',
                  role: 'primary',
                  whyUsed: 'Định lý dấu đạo hàm cấp 1 quyết định tính đồng biến, nghịch biến trên từng khoảng liên thông.',
                  mappings: [
                    { symbolLatex: tex`f'(x) > 0`, expressionLatex: tex`(-\infty, -3) \text{ và } (1, +\infty)`, note: 'Hai khoảng đồng biến rời nhau' },
                    { symbolLatex: tex`f'(x) < 0`, expressionLatex: tex`(-3, 1)`, note: 'Khoảng nghịch biến ở giữa' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dùng từ nối **"và"** thay vì ký hiệu $\cup$ giữa hai khoảng đồng biến!`,
                whyThisStep: tex`Thói quen trình bày chuẩn mực giúp bạn không mất $0{,}25$ điểm bắt lỗi khái niệm của giám khảo khó tính.`,
                pitfallToAvoid: tex`Viết "đồng biến trên $(-\infty, -3) \cup (1, +\infty)$".`
              }
            },
            {
              stepIndex: 5,
              title: 'Áp dụng Quy tắc đổi dấu của f\'(x) để xác định điểm cực đại và cực tiểu',
              actionTag: 'Xác định điểm cực trị',
              latex: tex`\begin{cases} \text{Qua } x = -3: \; f'(x) \text{ đổi dấu từ } \hlA{(+) \to (-)} \implies \hlR{x_{\text{CĐ}} = -3} \\ \text{Qua } x = 1: \; f'(x) \text{ đổi dấu từ } \hlA{(-) \to (+)} \implies \hlR{x_{\text{CT}} = 1} \end{cases}`,
              transitionLabel: 'Áp dụng Quy tắc 1 (đổi dấu đạo hàm qua điểm dừng)',
              explanation: tex`Khi đi qua $x = -3$ từ trái sang phải, $f'(x)$ đổi dấu từ dương $(+)$ sang âm $(-)$ nên hàm số đạt **cực đại** tại $x_{\text{CĐ}} = -3$. Khi đi qua $x = 1$, $f'(x)$ đổi dấu từ âm $(-)$ sang dương $(+)$ nên hàm số đạt **cực tiểu** tại $x_{\text{CT}} = 1$.`,
              narrationText: 'Bước năm, áp dụng quy tắc đổi dấu của đạo hàm: khi đi qua x bằng trừ 3, đạo hàm đổi dấu từ dương sang âm nên hàm đạt cực đại tại x bằng trừ 3. Khi đi qua x bằng 1, đạo hàm đổi dấu từ âm sang dương nên hàm đạt cực tiểu tại x bằng 1.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch4-monotonicity-extrema',
                  role: 'primary',
                  whyUsed: 'Điều kiện đủ thứ nhất tìm cực trị dựa trên sự đổi dấu của f\'(x).',
                  mappings: [
                    { symbolLatex: tex`(+) \to (-)`, expressionLatex: tex`x_{\text{CĐ}} = -3`, note: 'Đi lên rồi đi xuống -> Đỉnh cực đại' },
                    { symbolLatex: tex`(-) \to (+)`, expressionLatex: tex`x_{\text{CT}} = 1`, note: 'Đi xuống rồi đi lên -> Đáy cực tiểu' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Phân biệt rõ ngôn từ Toán học: **"Điểm cực trị của hàm số"** là $x_0$, **"Giá trị cực trị của hàm số"** là $y_0 = f(x_0)$, còn **"Điểm cực trị của ĐỒ THỊ hàm số"** là cặp tọa độ $(x_0; y_0)$!`,
                whyThisStep: tex`Không bao giờ bị lừa bởi các câu hỏi chữ nghĩa trong đề thi trắc nghiệm.`,
                pitfallToAvoid: tex`Nhầm ngược $(+ \to -)$ là cực tiểu!`
              }
            },
            {
              stepIndex: 6,
              title: 'Thay x = −3 và x = 1 vào hàm gốc f(x) để tính các giá trị cực đại, cực tiểu',
              actionTag: 'Tính giá trị cực trị',
              latex: tex`\begin{cases} y_{\text{CĐ}} = f(-3) = \left[(-3)^2 - 3\right]e^{-3} = (9 - 3)e^{-3} = \hlR{6e^{-3} = \dfrac{6}{e^3}} \\ y_{\text{CT}} = f(1) = (1^2 - 3)e^1 = \hlR{-2e} \end{cases}`,
              transitionLabel: 'Thế x = -3 và x = 1 vào công thức gốc f(x) = (x² - 3)e^x',
              explanation: tex`Thay $x = -3$ và $x = 1$ vào biểu thức **hàm số gốc** $f(x) = (x^2 - 3)e^x$: ta được giá trị cực đại $y_{\text{CĐ}} = f(-3) = 6e^{-3}$ và giá trị cực tiểu $y_{\text{CT}} = f(1) = -2e$.`,
              narrationText: 'Bước sáu, thay x bằng trừ 3 và x bằng 1 vào biểu thức hàm số gốc ban đầu. Tại x bằng trừ 3, 9 trừ 3 bằng 6 nhân e mũ trừ 3, cho giá trị cực đại bằng 6 phần e mũ 3. Tại x bằng 1, 1 trừ 3 bằng trừ 2 nhân e, cho giá trị cực tiểu bằng trừ 2 e.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch4-monotonicity-extrema',
                  role: 'primary',
                  whyUsed: 'Tính tung độ cực đại y_CĐ = f(x_CĐ) và tung độ cực tiểu y_CT = f(x_CT).',
                  mappings: [
                    { symbolLatex: tex`f(-3)`, expressionLatex: tex`6e^{-3}`, note: 'Giá trị cực đại' },
                    { symbolLatex: tex`f(1)`, expressionLatex: tex`-2e`, note: 'Giá trị cực tiểu' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tính giá trị cực trị $y_0$ phải thay vào **$f(x)$**, KHÔNG PHẢI thay vào $f'(x)$!`,
                whyThisStep: tex`(Nếu lỡ thay vào $f'(x)$ thì nó ra $0$ ngay, phát hiện kịp thời!).`,
                pitfallToAvoid: tex`Tính $(-3)^2 = -9$ làm $y_{\text{CĐ}}$ bị sai thành $-12e^{-3}$!`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'calc1-ch4-q1-1',
          question: tex`Giả sử hàm số $f(x)$ khả vi đến cấp $5$ quanh điểm $x_0 = 2$ và thỏa mãn $f'(2) = f''(2) = f^{(3)}(2) = f^{(4)}(2) = 0$, trong khi $f^{(5)}(2) = -120 < 0$. Khẳng định nào sau đây là **ĐÚNG**?`,
          options: [
            tex`$x_0 = 2$ là điểm cực đại của hàm số vì $f^{(5)}(2) < 0$`,
            tex`$x_0 = 2$ là điểm cực tiểu của hàm số`,
            tex`$x_0 = 2$ KHÔNG PHẢI là điểm cực trị của hàm số vì cấp đạo hàm đầu tiên khác $0$ là $k = 5$ (số lẻ!)`,
            tex`Chưa đủ dữ kiện để kết luận về cực trị tại $x_0 = 2$`
          ],
          correctIndex: 2,
          explanation: tex`Theo Quy tắc đạo hàm cấp cao tổng quát: đạo hàm đầu tiên khác $0$ tại $x_0 = 2$ có cấp **$k = 5$ là số lẻ**, khi đó $f(x) - f(2) \sim \frac{-120}{5!}(x - 2)^5 = -(x - 2)^5$ đổi dấu khi đi qua $2$ (tức $f'(x) \sim -5(x-2)^4 \le 0$ KHÔNG đổi dấu!), nên $x_0 = 2$ **không phải là điểm cực trị**!`
        },
        {
          id: 'calc1-ch4-q1-2',
          question: tex`Hàm số $f(x) = |x - 2| + 1$ tại điểm $x_0 = 2$ có tính chất nào sau đây?`,
          options: [
            tex`Không đạt cực trị tại $x_0 = 2$ vì không tồn tại đạo hàm $f'(2)$`,
            tex`Đạt cực tiểu tại $x_0 = 2$ (với $y_{\text{CT}} = 1$) dù không tồn tại $f'(2)$`,
            tex`Đạt cực đại tại $x_0 = 2$`,
            tex`Khả vi tại $x_0 = 2$ với $f'(2) = 0$`
          ],
          correctIndex: 1,
          explanation: tex`Tại $x_0 = 2$, hàm liên tục nhưng bị gãy nhọn ($f'_-(2) = -1, f'_+(2) = +1 \implies \nexists f'(2)$). Tuy nhiên $f'(x)$ đổi dấu từ $(-) \to (+)$ khi qua $x_0 = 2$ (và $f(x) \ge 1 = f(2), \forall x$), nên $x_0 = 2$ chính là **điểm cực tiểu** của hàm số!`
        }
      ]
    },

    // =========================================================================
    // 2. TÍNH LỒI - LÕM CỦA ĐỒ THỊ & TÌM ĐIỂM UỐN QUA DẤU CỦA f''(x)
    // =========================================================================
    {
      id: 'calc1-ch4-convexity-inflection-points',
      kind: 'main',
      courseId: 'calc1',
      chapterId: 'calc1-ch4-derivative-applications',
      order: 2,
      title: 'Tính Lồi – Lõm của Đồ thị Hàm số & Cách Tìm Điểm Uốn qua Dấu của f\'\'(x)',
      shortTitle: 'Tính lồi lõm & Điểm uốn f\'\'(x)',
      level: 'trung-binh',
      universityTopic: 'Giải tích 1 — Độ cong hướng bề lõm của đồ thị và điểm uốn',
      formulaLatex: tex`\begin{cases} f''(x) > 0, \;\forall x \in I \implies \text{Bề lõm quay lên trên (dáng } \cup \text{ — lồi dưới / convex)} \\ f''(x) < 0, \;\forall x \in I \implies \text{Bề lõm quay xuống dưới (dáng } \cap \text{ — lồi trên / concave)} \\ f''(x) \text{ ĐỔI DẤU khi đi qua } x_0 \text{ (và } f \text{ liên tục, có tiếp tuyến tại } x_0\text{)} \implies I(x_0, f(x_0)) \text{ là ĐIỂM UỐN} \end{cases}`,
      conditionsLatex: tex`\text{Chú ý thuật ngữ giáo trình VN: Hãy luôn ghi kèm mô tả hình học “quay bề lõm lên trên / xuống dưới” để không bao giờ bị nhầm quy ước tên gọi “lồi / lõm” giữa sách phổ thông cũ và sách đại học quốc tế!}`,
      plainLanguage: tex`Nếu $f'(x)$ cho biết đồ thị đi lên hay đi xuống, thì **đạo hàm cấp hai $f''(x)$** cho biết đường cong **uốn cong kiểu cái bát ngửa hay cái bát úp**! Cách nhớ hình ảnh không bao giờ sai suốt đời: **$f''(x) > 0$ (dương = mặt cười $\cup$)** thì **bề lõm hướng lên trên** (đựng được nước mưa, tiếp tuyến luôn nằm dưới đồ thị); **$f''(x) < 0$ (âm = mặt mếu $\cap$)** thì **bề lõm hướng xuống dưới** (úp bát đổ nước, tiếp tuyến luôn nằm trên đồ thị). Còn **Điểm uốn $I(x_0, f(x_0))$** chính là khớp nối nơi đường cong vặn mình chuyển từ bát úp sang bát ngửa (hoặc ngược lại) — tức là **$f''(x)$ BẮT BUỘC PHẢI ĐỔI DẤU** khi đi qua $x_0$!`,
      miniExampleLatex: tex`y = x^3 \implies y' = 3x^2, \;\; y'' = 6x \text{ đổi dấu } (- \to +) \text{ qua } x_0 = 0 \implies O(0; 0) \text{ là điểm uốn của đồ thị!}`,
      miniExampleNote: tex`Tại $O(0; 0)$, đường tiếp tuyến $y = 0$ xuyên cắt ngang qua đồ thị từ phía trên sang phía dưới — đặc trưng hình học của điểm uốn!`,
      variants: [
        {
          title: 'Bảng đối chiếu 2 hệ quy ước thuật ngữ "Lồi – Lõm" tại Việt Nam (RẤT QUAN TRỌNG!)',
          latex: tex`\begin{aligned} &f''(x) > 0 \; (\text{hình } \cup): \text{ Giáo trình Giải tích ĐH hiện đại & Quốc tế gọi là HÀM LỒI (convex); SGK cũ gọi là đồ thị lõm.} \\ &f''(x) < 0 \; (\text{hình } \cap): \text{ Giáo trình Giải tích ĐH hiện đại & Quốc tế gọi là HÀM LÕM (concave); SGK cũ gọi là đồ thị lồi.} \end{aligned}`,
          note: tex`**Mẹo an toàn tuyệt đối 100% trong mọi kỳ thi tự luận**: Khi kết luận, hãy viết rõ cả hai: *"Trên khoảng $(a, b)$, $f''(x) > 0$ nên đồ thị hàm số **lồi (quay bề lõm lên trên)**"* — dù giảng viên chấm theo trường phái nào cũng cho điểm tối đa!`
        },
        {
          title: 'Điều kiện đủ tìm điểm uốn bằng đạo hàm cấp 3 (hoặc cấp lẻ k)',
          latex: tex`f''(x_0) = 0 \;\text{ và }\; f^{(3)}(x_0) \neq 0 \implies I\left(x_0, f(x_0)\right) \text{ chắc chắn là điểm uốn của đồ thị!}`,
          note: tex`Tổng quát: nếu $f''(x_0) = \dots = f^{(k-1)}(x_0) = 0 \neq f^{(k)}(x_0)$ ($k \ge 3$), thì $I(x_0, f(x_0))$ là điểm uốn khi và chỉ khi **$k$ là SỐ LẺ** (ví dụ $y = x^4$ có $y''(0) = 0$ nhưng $k = 4$ chẵn nên $(0; 0)$ là điểm cực tiểu chứ KHÔNG phải điểm uốn!).`
        }
      ],
      patternRecognition: [
        tex`Đề bài yêu cầu: "Xét tính lồi – lõm và tìm các điểm uốn của đồ thị hàm số $y = f(x)$" (ví dụ $y = e^{-x^2}$, $y = \ln(x^2 + 1)$, $y = x^4 - 6x^2 + 5$, $y = \frac{x}{x^2 + 1}$).`,
        tex`Các ứng viên hoành độ điểm uốn bao gồm: các điểm $x_0 \in D_f$ mà **$f''(x_0) = 0$** HOẶC **$\nexists f''(x_0)$** (ví dụ $y = \sqrt[3]{x}$ không có $y''(0)$ nhưng $y''$ đổi dấu từ $+ \to -$ qua $0$ nên $O(0; 0)$ vẫn là điểm uốn có tiếp tuyến thẳng đứng $x = 0$!).`,
        tex`Điểm uốn là khái niệm của **ĐỒ THỊ**, nên đáp án cuối cùng luôn phải ghi đầy đủ cặp tọa độ **$I(x_0; y_0)$** (cả hoành độ $x_0$ lẫn tung độ $y_0 = f(x_0)$)!`
      ],
      patternKeywords: [
        'loi lom', 'diem uon', 'dao ham cap hai', 'f\'\'(x) doi dau', 'be lom quay len tren', 'be lom quay xuong duoi', 'ham loi convex'
      ],
      examTips: [
        tex`Khác với cực trị, **mọi hàm đa thức bậc ba $y = ax^3 + bx^2 + cx + d$ ($a \neq 0$) LUÔN CÓ DUY NHẤT 1 ĐIỂM UỐN** tại $x_0 = -\frac{b}{3a}$, và điểm uốn đó chính là tâm đối xứng của đồ thị bậc ba!`,
        tex`Cẩn thận với điểm làm mẫu số bằng $0$ ($x_0 \notin D_f$): dù $f''(x)$ có đổi dấu khi đi qua tiệm cận đứng $x = x_0$ (như hàm $y = \frac{1}{x}$ có $y'' = \frac{2}{x^3}$ đổi dấu qua $0$), nhưng vì $0 \notin D_f$ (đồ thị không có điểm nào tại $x = 0$!) nên $x = 0$ **TUYỆT ĐỐI KHÔNG PHẢI điểm uốn**!`
      ],
      classicMistakes: [
        tex`Giải $f''(x_0) = 0$ ra nghiệm $x_0$ rồi kết luận luôn $(x_0, f(x_0))$ là điểm uốn mà quên kiểm tra $f''(x)$ có **ĐỔI DẤU** qua $x_0$ hay không! (Ví dụ bẫy kinh điển: $y = x^4$ có $y'' = 12x^2 = 0 \iff x = 0$, nhưng $12x^2 \ge 0$ không đổi dấu qua $0$, nên đồ thị $y = x^4$ KHÔNG CÓ điểm uốn!).`,
        tex`Kết luận điểm uốn chỉ ghi mỗi $x_0 = 1$ mà quên tính tung độ $y_0 = f(1)$ để viết tọa độ điểm $I(1; f(1))$.`
      ],
      prerequisiteIds: [
        'pre-deriv-rules',
        'pre-deriv-chain-basic',
        'pre-deriv-exp-log',
        'pre-eq-quadratic-viet'
      ],
      relatedFormulaIds: [
        'calc1-ch4-monotonicity-extrema',
        'calc1-ch4-curve-sketching-optimization'
      ],
      workedExamples: [
        {
          id: 'calc1-ch4-ex-inflect-1',
          difficulty: 'trung-binh',
          title: 'Xét tính lồi – lõm và tìm các điểm uốn của đường cong hình chuông Gauss y = e^{-x²}',
          problemStatement: tex`Khảo sát các khoảng lồi – lõm (hướng bề lõm) và tìm tọa độ tất cả các điểm uốn của đồ thị hàm số phân phối chuẩn Gauss $f(x) = e^{-x^2}$.`,
          problemLatex: tex`f(x) = e^{-x^2}, \quad x \in \mathbb{R} \quad \longrightarrow \quad \text{Khoảng lồi – lõm & Điểm uốn}`,
          goalSummary: tex`Tính đạo hàm cấp một $f'(x)$ theo quy tắc hàm hợp, tính tiếp đạo hàm cấp hai $f''(x)$ theo quy tắc đạo hàm tích, đặt $e^{-x^2} > 0$ làm nhân tử chung, giải $f''(x) = 0$, lập bảng xét dấu $f''(x)$ và tính tung độ các điểm uốn.`,
          finalAnswerLatex: tex`\begin{cases} \text{Bề lõm quay lên trên (lồi) trên } \left(-\infty, -\frac{1}{\sqrt{2}}\right) \text{ và } \left(\frac{1}{\sqrt{2}}, +\infty\right); \;\text{quay xuống dưới (lõm) trên } \left(-\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right) \\ \text{Hai điểm uốn đối xứng: } I_1\left(-\frac{1}{\sqrt{2}}; \;\frac{1}{\sqrt{e}}\right) \text{ và } I_2\left(\frac{1}{\sqrt{2}}; \;\frac{1}{\sqrt{e}}\right) \end{cases}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Tìm tập xác định và tính đạo hàm cấp một f\'(x) bằng quy tắc hàm hợp',
              actionTag: 'Tính đạo hàm cấp 1',
              latex: tex`D = \mathbb{R}; \qquad f'(x) = \left(e^{-x^2}\right)' = \hlT{(-x^2)'} \cdot e^{-x^2} = \hlR{-2x \cdot e^{-x^2}}`,
              transitionLabel: 'Đề bài xuất phát & Áp dụng (e^u)\' = u\' · e^u với u = -x²',
              explanation: tex`Hàm số $f(x) = e^{-x^2}$ xác định và khả vi mọi cấp trên toàn bộ $D = \mathbb{R}$ (đồng thời là hàm số chẵn!). Áp dụng quy tắc đạo hàm hàm hợp $(e^u)' = u' e^u$ với $u = -x^2 \implies u' = -2x$, ta có $f'(x) = -2x e^{-x^2}$.`,
              narrationText: 'Bước một, hàm số xác định trên toàn tập R. Áp dụng quy tắc đạo hàm hàm hợp cho e mũ trừ x bình phương: nhân đạo hàm của số mũ là trừ 2 x với e mũ trừ x bình phương.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-chain-basic',
                  role: 'prerequisite',
                  whyUsed: 'Quy tắc đạo hàm hàm hợp (e^{u(x)})\' = u\'(x) * e^{u(x)}.',
                  mappings: [
                    { symbolLatex: tex`u(x)`, expressionLatex: tex`-x^2`, note: 'u\'(x) = -2x' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$f'(x) = -2x e^{-x^2}$ là một **TÍCH** của $(-2x)$ với $e^{-x^2}$!`,
                whyThisStep: tex`Nhìn rõ cấu trúc tích để ở bước 2 khi tính $f''(x) = [f'(x)]'$ không bị quên quy tắc đạo hàm tích!`,
                pitfallToAvoid: tex`Quên dấu trừ của $(-x^2)' = -2x$.`
              }
            },
            {
              stepIndex: 2,
              title: 'Tính đạo hàm cấp hai f\'\'(x) bằng quy tắc đạo hàm của một tích',
              actionTag: 'Tính đạo hàm cấp 2',
              latex: tex`f''(x) = \left(-2x \cdot e^{-x^2}\right)' = \hlT{(-2x)'} e^{-x^2} + (-2x)\hlT{\left(e^{-x^2}\right)'} = \hlR{-2 e^{-x^2} + (-2x)\left(-2x e^{-x^2}\right)}`,
              transitionLabel: 'Áp dụng (U·V)\' = U\'V + UV\' với U = -2x và V = e^{-x²}',
              explanation: tex`Lấy đạo hàm của tích $f'(x) = (-2x) \cdot e^{-x^2}$: đạo hàm thừa số đầu $(-2x)' = -2$ nhân $e^{-x^2}$, cộng với $(-2x)$ nhân đạo hàm thừa số sau $(e^{-x^2})' = -2x e^{-x^2}$ (tận dụng luôn kết quả bước 1!).`,
              narrationText: 'Bước hai, tính đạo hàm cấp hai bằng quy tắc đạo hàm tích cho trừ 2 x nhân e mũ trừ x bình. Ta được trừ 2 nhân e mũ trừ x bình, cộng với trừ 2 x nhân đạo hàm của e mũ trừ x bình là trừ 2 x nhân e mũ trừ x bình.',
              durationMs: 4700,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-rules',
                  role: 'prerequisite',
                  whyUsed: 'Quy tắc đạo hàm tích (U*V)\' = U\'V + UV\'.',
                  mappings: [
                    { symbolLatex: tex`U`, expressionLatex: tex`-2x`, note: 'U\' = -2' },
                    { symbolLatex: tex`V`, expressionLatex: tex`e^{-x^2}`, note: 'V\' = -2x e^{-x^2}' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tích $(-2x)(-2x)$ đổi dấu âm nhân âm thành dương $+4x^2$!`,
                whyThisStep: tex`Tái sử dụng kết quả $(e^{-x^2})' = -2x e^{-x^2}$ từ bước 1 giúp tính nhanh và chuẩn xác.`,
                pitfallToAvoid: tex`Tính $(-2x)(-2x) = -4x^2$ (quên quy tắc âm nhân âm ra dương!).`
              }
            },
            {
              stepIndex: 3,
              title: 'Đặt nhân tử chung 2·e^{-x²} > 0 và giải phương trình f\'\'(x) = 0',
              actionTag: 'Thu gọn & Giải f\'\'(x) = 0',
              latex: tex`f''(x) = e^{-x^2}(4x^2 - 2) = \hlR{2 e^{-x^2}\left(2x^2 - 1\right)} = 0 \iff 2x^2 - 1 = 0 \iff \hlA{x = \pm\frac{1}{\sqrt{2}}}`,
              transitionLabel: 'Đặt 2·e^{-x²} > 0 ra ngoài và giải 2x² - 1 = 0',
              explanation: tex`Nhân $(-2x)(-2x) = 4x^2$ rồi đặt $2e^{-x^2}$ ra ngoài được $f''(x) = 2e^{-x^2}(2x^2 - 1)$. Vì $2e^{-x^2} > 0$ với mọi $x \in \mathbb{R}$, phương trình $f''(x) = 0 \iff 2x^2 - 1 = 0 \iff x^2 = \frac{1}{2} \iff x = -\frac{1}{\sqrt{2}}$ hoặc $x = \frac{1}{\sqrt{2}}$.`,
              narrationText: 'Bước ba, nhân trừ 2 x với trừ 2 x thành cộng 4 x bình phương, đặt 2 nhân e mũ trừ x bình ra ngoài ngoặc còn 2 x bình trừ 1. Vì 2 nhân e mũ trừ x bình luôn dương, phương trình f hai phẩy bằng 0 tương đương 2 x bình trừ 1 bằng 0, cho hai nghiệm đối xứng x bằng cộng trừ 1 chia căn 2.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Đặt nhân tử chung dương 2 e^{-x^2} ra khỏi tổng 4x^2 e^{-x^2} - 2 e^{-x^2}.',
                  mappings: [
                    { symbolLatex: tex`2e^{-x^2}`, expressionLatex: tex`> 0, \;\forall x \in \mathbb{R}`, note: 'Dấu của f\'\'(x) chính là dấu của (2x^2 - 1)' }
                  ]
                },
                {
                  formulaId: 'pre-eq-quadratic-viet',
                  role: 'prerequisite',
                  whyUsed: 'Giải phương trình bậc hai khuyết b: 2x^2 - 1 = 0 <=> x = +-1/căn(2).',
                  mappings: [
                    { symbolLatex: tex`x_{1,2}`, expressionLatex: tex`\pm\frac{1}{\sqrt{2}} = \pm\frac{\sqrt{2}}{2}`, note: 'Hai ứng viên hoành độ điểm uốn' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hai nghiệm đơn đối xứng $\pm\frac{1}{\sqrt{2}}$ hoàn toàn hợp lý vì đồ thị hình chuông Gauss $e^{-x^2}$ đối xứng chẵn qua trục tung $Oy$!`,
                whyThisStep: tex`Trong thống kê xác suất, khoảng cách $\frac{1}{\sqrt{2}}$ này (hoặc $\sigma$ với phân phối chuẩn tổng quát) chính là vị trí độ lệch chuẩn nơi sườn chuông dốc nhất!`,
                pitfallToAvoid: tex`Giải $x^2 = \frac{1}{2}$ mà quên nghiệm âm $-\frac{1}{\sqrt{2}}$.`
              }
            },
            {
              stepIndex: 4,
              title: 'Xét dấu f\'\'(x) trên toàn trục thực và kết luận các khoảng lồi – lõm',
              actionTag: 'Xét dấu f\'\' & Kết luận lồi lõm',
              latex: tex`\begin{cases} x \in \left(-\infty, -\frac{1}{\sqrt{2}}\right) \text{ và } \left(\frac{1}{\sqrt{2}}, +\infty\right) \implies \hlR{f''(x) > 0} \; (\text{Bề lõm quay lên } \cup \text{ — lồi}) \\ x \in \left(-\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right) \implies \hlR{f''(x) < 0} \; (\text{Bề lõm quay xuống } \cap \text{ — lõm}) \end{cases}`,
              transitionLabel: 'Xét dấu tam thức 2x² - 1 (a = 2 > 0: trong trái, ngoài cùng)',
              explanation: tex`Dấu của $f''(x)$ cùng dấu với tam thức $2x^2 - 1$ (hệ số $a = 2 > 0$). Theo quy tắc "trong trái ngoài cùng": trên khoảng giữa $\left(-\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right)$ thì $f''(x) < 0$ nên đồ thị quay bề lõm xuống dưới (vòm đỉnh chuông $\cap$); trên hai khoảng đuôi $\left(-\infty, -\frac{1}{\sqrt{2}}\right)$ và $\left(\frac{1}{\sqrt{2}}, +\infty\right)$ thì $f''(x) > 0$ nên đồ thị quay bề lõm lên trên (hai chân chuông lài ra trục hoành $\cup$).`,
              narrationText: 'Bước bốn, xét dấu f hai phẩy theo tam thức 2 x bình trừ 1: ở khoảng giữa từ trừ 1 phần căn 2 đến 1 phần căn 2 thì f hai phẩy âm nên đồ thị quay bề lõm xuống dưới tạo thành vòm đỉnh chuông. Ở hai khoảng bên ngoài thì f hai phẩy dương nên đồ thị quay bề lõm lên trên.',
              durationMs: 5000,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch4-convexity-inflection-points',
                  role: 'primary',
                  whyUsed: 'Liên hệ dấu của đạo hàm cấp hai f\'\'(x) với hướng quay bề lõm của đồ thị.',
                  mappings: [
                    { symbolLatex: tex`f''(x) > 0`, expressionLatex: tex`\left(-\infty, -\frac{1}{\sqrt{2}}\right), \;\left(\frac{1}{\sqrt{2}}, +\infty\right)`, note: 'Bề lõm quay lên trên (lồi / convex)' },
                    { symbolLatex: tex`f''(x) < 0`, expressionLatex: tex`\left(-\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right)`, note: 'Bề lõm quay xuống dưới (lõm / concave)' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Ghi kèm mô tả hình học "quay bề lõm lên trên / xuống dưới" cạnh chữ "lồi / lõm".`,
                whyThisStep: tex`Cách trình bày thông minh tuyệt đối không bao giờ mất điểm do khác biệt thuật ngữ giáo trình!`,
                pitfallToAvoid: tex`Quên kiểm tra sự đổi dấu của $f''(x)$ qua hai mốc $\pm\frac{1}{\sqrt{2}}$.`
              }
            },
            {
              stepIndex: 5,
              title: 'Khẳng định sự đổi dấu của f\'\'(x) qua ±1/√2 xác nhận hai hoành độ điểm uốn',
              actionTag: 'Xác nhận đổi dấu f\'\'(x)',
              latex: tex`\begin{cases} \text{Qua } x_1 = -\dfrac{1}{\sqrt{2}}: \; f''(x) \text{ đổi dấu } \hlA{(+) \to (-)} \\ \text{Qua } x_2 = +\dfrac{1}{\sqrt{2}}: \; f''(x) \text{ đổi dấu } \hlA{(-) \to (+)} \end{cases} \implies \hlR{x_1, x_2 \text{ đều là hoành độ điểm uốn}}`,
              transitionLabel: 'Kiểm tra f\'\'(x) đổi dấu qua từng nghiệm đơn',
              explanation: tex`Vì $f''(x)$ thực sự đổi dấu từ $(+) \to (-)$ khi đi qua $x_1 = -\frac{1}{\sqrt{2}}$ và đổi dấu từ $(-) \to (+)$ khi đi qua $x_2 = \frac{1}{\sqrt{2}}$ (hàm khả vi liên tục tại cả hai điểm này), nên đồ thị có đúng hai điểm uốn tại $x_1$ và $x_2$.`,
              narrationText: 'Bước năm, vì f hai phẩy x thực sự đổi dấu khi đi qua cả hai điểm trừ 1 phần căn 2 và cộng 1 phần căn 2, đồng thời hàm số khả vi tại hai điểm này, nên cả hai đều là hoành độ điểm uốn của đồ thị.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch4-convexity-inflection-points',
                  role: 'primary',
                  whyUsed: 'Điều kiện đủ của điểm uốn: đạo hàm cấp hai đổi dấu khi đi qua điểm khả vi x_0.',
                  mappings: [
                    { symbolLatex: tex`x_0`, expressionLatex: tex`\pm\frac{1}{\sqrt{2}}`, note: 'Nghiệm đơn của f\'\'(x) = 0 chắc chắn làm f\'\' đổi dấu' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mọi nghiệm bội LẺ của $f''(x) = 0$ đều làm $f''(x)$ đổi dấu (là điểm uốn), còn nghiệm bội CHẴN thì không đổi dấu (không phải điểm uốn)!`,
                whyThisStep: tex`Chỉ còn bước tính tung độ $y_0 = f(x_0)$ nữa là hoàn tất.`,
                pitfallToAvoid: tex`Dừng bài làm tại hoành độ $x = \pm\frac{1}{\sqrt{2}}$ mà quên tính tung độ $y$.`
              }
            },
            {
              stepIndex: 6,
              title: 'Tính tung độ f(±1/√2) và kết luận tọa độ hoàn chỉnh của hai điểm uốn',
              actionTag: 'Tính tung độ & Chốt điểm uốn',
              latex: tex`f\left(\pm\frac{1}{\sqrt{2}}\right) = e^{-\left(\pm\frac{1}{\sqrt{2}}\right)^2} = e^{-\frac{1}{2}} = \hlA{\frac{1}{\sqrt{e}}} \implies \hlR{I_1\left(-\frac{1}{\sqrt{2}}; \;\frac{1}{\sqrt{e}}\right)} \;\text{ và }\; \hlR{I_2\left(\frac{1}{\sqrt{2}}; \;\frac{1}{\sqrt{e}}\right)}`,
              transitionLabel: 'Thay x = ±1/√2 vào hàm gốc f(x) = e^{-x²}',
              explanation: tex`Thay $x = \pm\frac{1}{\sqrt{2}}$ vào biểu thức **hàm gốc** $f(x) = e^{-x^2}$: do $\left(\pm\frac{1}{\sqrt{2}}\right)^2 = \frac{1}{2}$ nên $y_1 = y_2 = e^{-1/2} = \frac{1}{\sqrt{e}}$. Vậy đồ thị có hai điểm uốn đối xứng qua trục tung là $I_1\left(-\frac{1}{\sqrt{2}}; \frac{1}{\sqrt{e}}\right)$ và $I_2\left(\frac{1}{\sqrt{2}}; \frac{1}{\sqrt{e}}\right)$.`,
              narrationText: 'Bước sáu, thay x bằng cộng trừ 1 phần căn 2 vào hàm số gốc e mũ trừ x bình phương, ta được e mũ trừ 1 phần 2, tức là 1 chia căn e. Kết luận đồ thị hàm số có hai điểm uốn đối xứng là I 1 tọa độ trừ 1 phần căn 2, 1 phần căn e và I 2 tọa độ 1 phần căn 2, 1 phần căn e.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch4-convexity-inflection-points',
                  role: 'primary',
                  whyUsed: 'Biểu diễn điểm uốn dưới dạng tọa độ điểm I(x_0; f(x_0)) trên đồ thị.',
                  mappings: [
                    { symbolLatex: tex`I(x_0, f(x_0))`, expressionLatex: tex`\left(\pm\frac{1}{\sqrt{2}}; \;\frac{1}{\sqrt{e}}\right)`, note: 'Hai điểm uốn trên hai sườn chuông Gauss' }
                  ]
                },
                {
                  formulaId: 'pre-pow-zero-neg-frac',
                  role: 'prerequisite',
                  whyUsed: 'Đổi lũy thừa mũ âm phân số e^{-1/2} = 1 / căn(e).',
                  mappings: [
                    { symbolLatex: tex`e^{-1/2}`, expressionLatex: tex`\frac{1}{\sqrt{e}}`, note: 'Tung độ dương' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tính tung độ điểm uốn phải thay vào hàm gốc **$f(x)$** (chứ không phải $f'(x)$ hay $f''(x)$!).`,
                whyThisStep: tex`Hai điểm uốn có cùng tung độ $\frac{1}{\sqrt{e}}$ xác nhận lại tính chẵn đối xứng qua trục $Oy$ của hàm $e^{-x^2}$.`,
                pitfallToAvoid: tex`Bình phương $-\left(\pm\frac{1}{\sqrt{2}}\right)^2$ bị mất dấu trừ bên ngoài ngoặc thành $e^{+1/2} = \sqrt{e}$!`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'calc1-ch4-q2-1',
          question: tex`Đồ thị của hàm số $y = x^4 - 4x^3 + 5$ có tất cả bao nhiêu **điểm uốn**?`,
          options: [
            tex`$0$ (Không có điểm uốn nào)`,
            tex`$1$ điểm uốn`,
            tex`$2$ điểm uốn (tại hoành độ $x = 0$ và $x = 2$)`,
            tex`$3$ điểm uốn`
          ],
          correctIndex: 2,
          explanation: tex`Ta có $y' = 4x^3 - 12x^2 \implies y'' = 12x^2 - 24x = 12x(x - 2)$. Phương trình $y'' = 0$ có hai nghiệm **đơn** $x = 0$ và $x = 2$, nên $y''$ đổi dấu qua cả hai điểm này ($(+) \to (-) \to (+)$). Vậy đồ thị có đúng **$2$ điểm uốn** là $(0; 5)$ và $(2; -11)$!`
        },
        {
          id: 'calc1-ch4-q2-2',
          question: tex`Cho hàm số $f(x) = (x - 1)^4 + 3x$. Hỏi điểm $M(1; 4)$ có phải là điểm uốn của đồ thị hàm số hay không?`,
          options: [
            tex`Có, vì $f''(x) = 12(x - 1)^2$ triệt tiêu tại $x = 1$ ($f''(1) = 0$)`,
            tex`Không, vì $f''(x) = 12(x - 1)^2 \ge 0$ với mọi $x \in \mathbb{R}$ nên $f''(x)$ KHÔNG đổi dấu khi đi qua $x = 1$`,
            tex`Có, vì tại $x = 1$ hàm số không đạt cực trị`,
            tex`Không, vì hàm số không xác định tại $x = 1$`
          ],
          correctIndex: 1,
          explanation: tex`$f'(x) = 4(x - 1)^3 + 3 \implies f''(x) = 12(x - 1)^2$. Dù $f''(1) = 0$, nhưng vì $12(x - 1)^2 > 0$ ở cả bên trái lẫn bên phải điểm $1$ ($f''$ **không đổi dấu** qua $1$, bề lõm luôn quay lên trên trên toàn $\mathbb{R}$!), nên $M(1; 4)$ **không phải là điểm uốn**!`
        }
      ]
    },

    // =========================================================================
    // 3. TÌM 3 LOẠI TIỆM CẬN: TIỆM CẬN ĐỨNG, TIỆM CẬN NGANG & TIỆM CẬN XIÊN y = kx + b
    // =========================================================================
    {
      id: 'calc1-ch4-asymptotes-vertical-horizontal-oblique',
      kind: 'main',
      courseId: 'calc1',
      chapterId: 'calc1-ch4-derivative-applications',
      order: 3,
      title: 'Tìm Đủ 3 Loại Tiệm cận: Tiệm cận Đứng, Tiệm cận Ngang & Tiệm cận Xiên y = kx + b',
      shortTitle: 'Tiệm cận đứng, ngang & xiên',
      level: 'trung-binh',
      universityTopic: 'Giải tích 1 — Đường tiệm cận của đồ thị hàm số thực',
      formulaLatex: tex`\begin{cases} \text{TC Đứng } x = x_0: \quad \lim_{x \to x_0^-} f(x) = \pm\infty \;\text{ hoặc }\; \lim_{x \to x_0^+} f(x) = \pm\infty \\ \text{TC Ngang } y = b: \quad \lim_{x \to +\infty} f(x) = b \;\text{ hoặc }\; \lim_{x \to -\infty} f(x) = b \quad (b \in \mathbb{R}, \text{ chính là } k = 0) \\ \text{TC Xiên } y = kx + b \; (k \neq 0): \quad k = \lim_{x \to \pm\infty} \dfrac{f(x)}{x} \in \mathbb{R} \setminus \{0\}, \quad b = \lim_{x \to \pm\infty} \left[f(x) - kx\right] \in \mathbb{R} \end{cases}`,
      conditionsLatex: tex`\text{BẮT BUỘC xét riêng hai nhánh } x \to +\infty \text{ và } x \to -\infty! \text{ Cùng một nhánh vô cực, nếu đã có Tiệm cận ngang } (k = 0) \text{ thì KHÔNG có Tiệm cận xiên } (k \neq 0) \text{ và ngược lại!}`,
      plainLanguage: tex`**Đường tiệm cận** là đường thẳng mà đồ thị hàm số càng đi ra xa vô tận càng ép sát vào nó như hai đường ray tàu hỏa hội tụ ở chân trời. Có 3 loại: **(1) Tiệm cận đứng $x = x_0$**: tại điểm biên/điểm mẫu bằng $0$ hữu hạn $x_0$, chỉ cần **MỘT trong hai phía** trái hoặc phải đồ thị vọt lên $+\infty$ hoặc lao xuống $-\infty$ là ăn ngay 1 tiệm cận đứng! **(2) Tiệm cận ngang $y = b$** và **(3) Tiệm cận xiên $y = kx + b$**: thực chất gộp chung trong **1 thuật toán duy nhất** tại $x \to +\infty$ và $x \to -\infty$: tính hệ số góc **$k = \lim \frac{f(x)}{x}$** trước, sau đó tính tung độ gốc **$b = \lim [f(x) - kx]$** (nếu $k, b$ hữu hạn và $k = 0$ thì ra tiệm cận ngang $y = b$; nếu $k \neq 0$ thì ra tiệm cận xiên $y = kx + b$; nếu $k = \pm\infty$ hoặc $b = \pm\infty$ thì nhánh đó không có tiệm cận!).`,
      miniExampleLatex: tex`f(x) = \frac{2x^2 + 3x + 5}{x + 1} = 2x + 1 + \frac{4}{x + 1} \implies \text{TCĐ: } x = -1; \quad \text{TCX: } y = 2x + 1 \text{ (khi } x \to \pm\infty\text{)}`,
      miniExampleNote: tex`Với phân thức hữu tỉ có $\deg(\text{Tử}) = \deg(\text{Mẫu}) + 1$, chỉ cần chia đa thức ra phần nguyên $2x + 1$ là thấy ngay tiệm cận xiên $y = 2x + 1$!`,
      variants: [
        {
          title: 'Trường hợp đồ thị chứa căn thức / hàm mũ có 2 tiệm cận xiên (hoặc ngang) KHÁC NHAU ở +∞ và -∞!',
          latex: tex`f(x) = \sqrt{x^2 + 2x} \implies \begin{cases} x \to +\infty: \; k_+ = 1, \; b_+ = 1 \implies \text{TCX phải: } y = x + 1 \\ x \to -\infty: \; k_- = -1, \; b_- = -1 \implies \text{TCX trái: } y = -x - 1 \end{cases}`,
          note: tex`Đây là câu hỏi "sát thủ" trong mọi đề thi Giải tích 1! Với phân thức đa thức thuần túy $\frac{P(x)}{Q(x)}$ thì $+\infty$ và $-\infty$ luôn cho cùng 1 tiệm cận, NHƯNG hễ có **$\sqrt{A x^2 + \dots}$, $|x|$, $e^x$, $\arctan x$** thì nhánh $+\infty$ và nhánh $-\infty$ thường cho **2 đường tiệm cận hoàn toàn khác nhau** (vì $\sqrt{x^2} = |x| = \pm x$)!`
        },
        {
          title: 'Quy tắc đọc nhanh tiệm cận của hàm phân thức hữu tỉ P(x) / Q(x)',
          latex: tex`\deg P < \deg Q \implies \text{TCN } y = 0; \quad \deg P = \deg Q \implies \text{TCN } y = \frac{a_m}{b_m}; \quad \deg P = \deg Q + 1 \implies \text{TCX } y = kx + b`,
          note: tex`Nếu $\deg P \ge \deg Q + 2$ (bậc tử lớn hơn bậc mẫu từ $2$ bậc trở lên, ví dụ $\frac{x^3 + 1}{x - 1}$), thì $k = \lim \frac{f(x)}{x} = \pm\infty$ nên đồ thị **KHÔNG CÓ** cả tiệm cận ngang lẫn tiệm cận xiên!`
        }
      ],
      patternRecognition: [
        tex`Đề bài yêu cầu: "Tìm tất cả các đường tiệm cận (đứng, ngang, xiên) của đồ thị hàm số $y = f(x)$".`,
        tex`Luôn đi theo quy trình 3 bước cố định không bao giờ sót: **(Bước 1)** Tìm tập xác định $D_f$ (rất quan trọng: nếu $D_f = [2, +\infty)$ thì CẤM tìm tiệm cận khi $x \to -\infty$ vì hàm không tồn tại ở $-\infty$!). **(Bước 2)** Xét giới hạn một bên tại các điểm biên hữu hạn không thuộc $D_f$ (hoặc mút mở) để tìm TCĐ. **(Bước 3)** Xét riêng $x \to +\infty$ rồi xét riêng $x \to -\infty$ theo cặp công thức $(k, b)$ để tìm TCN / TCX!`,
        tex`Khi tính $b = \lim_{x \to \pm\infty} [f(x) - kx]$ cho hàm chứa căn $\sqrt{a x^2 + bx + c} - \sqrt{a}x$: đây luôn là dạng vô định $\infty - \infty$, phải dùng nhân lượng liên hợp (nhớ $\sqrt{x^2} = -x$ ở nhánh $-\infty$!).`
      ],
      patternKeywords: [
        'tiem can dung', 'tiem can ngang', 'tiem can xien', 'y = kx + b', 'k = lim f(x)/x', 'b = lim (f(x) - kx)', 'hai tiem can xien khac nhau'
      ],
      examTips: [
        tex`Nhớ kỹ định nghĩa Tiệm cận đứng: **CHỈ CẦN 1 BÊN** ra $\pm\infty$ là đủ kết luận $x = x_0$ là tiệm cận đứng! Ví dụ $y = \ln x$ có $D = (0, +\infty)$ (chỉ tồn tại bên phải điểm $0$), vì $\lim_{x \to 0^+} \ln x = -\infty$ nên trục tung $x = 0$ VẪN LÀ tiệm cận đứng của đồ thị $y = \ln x$; hay $y = e^{1/x}$ có $\lim_{x \to 0^-} e^{1/x} = 0$ nhưng $\lim_{x \to 0^+} e^{1/x} = +\infty$ nên $x = 0$ VẪN LÀ tiệm cận đứng!`,
        tex`Cẩn thận có $k$ hữu hạn khác $0$ nhưng **$b = \pm\infty$** thì VẪN KHÔNG CÓ tiệm cận xiên! Ví dụ kinh điển $f(x) = x + \ln x$ khi $x \to +\infty$: $k = \lim \frac{x + \ln x}{x} = 1$, nhưng $b = \lim (x + \ln x - x) = \lim \ln x = +\infty \notin \mathbb{R} \implies$ KHÔNG CÓ tiệm cận xiên!`
      ],
      classicMistakes: [
        tex`Thấy mẫu số bằng $0$ tại $x = x_0$ là khoanh ngay $x = x_0$ là tiệm cận đứng mà không tính giới hạn! Nếu tử cũng bằng $0$ và rút gọn hết mẫu (điểm gián đoạn bỏ được, ví dụ $y = \frac{x^2 - 1}{x - 1}$ tại $x = 1$ có $\lim_{x \to 1} y = 2$ hữu hạn) thì $x = 1$ **KHÔNG PHẢI** là tiệm cận đứng!`,
        tex`Với hàm chứa căn như $f(x) = \sqrt{4x^2 + 4x + 5}$, chỉ tính giới hạn gộp $x \to \infty$ ra 1 tiệm cận xiên $y = 2x + 1$ mà bỏ sót hẳn tiệm cận xiên thứ hai $y = -2x - 1$ ở nhánh $x \to -\infty$!`,
        tex`Hàm số có tập xác định $D = [-1, 1]$ (ví dụ $y = \frac{\sqrt{1 - x^2}}{x}$) không tiến ra $\pm\infty$ được mà vẫn cố viết $\lim_{x \to +\infty} f(x)$ để tìm tiệm cận ngang!`
      ],
      prerequisiteIds: [
        'pre-alg-abs-value',
        'pre-rad-nth-rules',
        'pre-rad-conjugate',
        'pre-poly-horner-division',
        'pre-lim-infinity-rules'
      ],
      relatedFormulaIds: [
        'calc1-ch1-algebraic-indeterminate-forms',
        'calc1-ch2-discontinuity-classification',
        'calc1-ch4-curve-sketching-optimization'
      ],
      workedExamples: [
        {
          id: 'calc1-ch4-ex-asym-1',
          difficulty: 'kho',
          title: 'Tìm trọn bộ Tiệm cận đứng và 2 Tiệm cận xiên khác nhau tại +∞ và −∞ của hàm chứa căn',
          problemStatement: tex`Tìm tất cả các đường tiệm cận (đứng, ngang, xiên) của đồ thị hàm số $f(x) = \frac{x\sqrt{x^2 + 1}}{x - 1}$ (hoặc dạng chuẩn bậc 1 trên bậc 0: xét hàm số $f(x) = \frac{x}{x - 1} + \sqrt{x^2 + 4x}$). Hãy giải chi tiết cho hàm số $f(x) = \sqrt{x^2 + 4x} + \frac{1}{x - 1}$.`,
          problemLatex: tex`f(x) = \sqrt{x^2 + 4x} + \frac{1}{x - 1} \quad \longrightarrow \quad \text{Tìm tất cả TCĐ, TCN, TCX}`,
          goalSummary: tex`Bước 1 tìm chính xác tập xác định $D = (-\infty, -4] \cup (0, 1) \cup (1, +\infty)$; Bước 2 kiểm tra giới hạn tại các điểm biên hữu hạn $-4, 0, 1$ để lọc đúng tiệm cận đứng $x = 1$; Bước 3 tính riêng $(k_+, b_+)$ khi $x \to +\infty$ và $(k_-, b_-)$ khi $x \to -\infty$ bằng nhân liên hợp để tìm hai tiệm cận xiên khác nhau.`,
          finalAnswerLatex: tex`\text{TCĐ: } x = 1; \quad \text{TCX khi } x \to +\infty: \; y = x + 2; \quad \text{TCX khi } x \to -\infty: \; y = -x - 2 \quad (\text{Không có TCN})`,
          steps: [
            {
              stepIndex: 1,
              title: 'Tìm tập xác định D_f để khoanh vùng điểm biên hữu hạn và các nhánh vô cực',
              actionTag: 'Tìm tập xác định D_f',
              latex: tex`\begin{cases} x^2 + 4x = x(x + 4) \ge 0 \iff x \le -4 \lor x \ge 0 \\ x - 1 \neq 0 \iff x \neq 1 \end{cases} \implies \hlR{D_f = (-\infty, -4] \cup [0, 1) \cup (1, +\infty)}`,
              transitionLabel: 'Đề bài xuất phát & Giải điều kiện căn thức + mẫu thức',
              explanation: tex`Điều kiện xác định gồm $x^2 + 4x \ge 0 \iff x \in (-\infty, -4] \cup [0, +\infty)$ và mẫu $x - 1 \neq 0 \iff x \neq 1$. Vậy $D_f = (-\infty, -4] \cup [0, 1) \cup (1, +\infty)$. Quan sát $D_f$: hàm số có mặt ở CẢ hai nhánh $-\infty$ lẫn $+\infty$, nên phải xét tiệm cận ngang/xiên ở cả hai đầu vô cực!`,
              narrationText: 'Bước một, giải điều kiện dưới dấu căn x bình cộng 4 x lớn hơn hoặc bằng 0 và mẫu số x trừ 1 khác 0, ta tìm được tập xác định gồm đoạn từ âm vô cực đến trừ 4, nửa khoảng từ 0 đến 1, và khoảng mở từ 1 đến dương vô cực. Tập xác định trải ra cả hai đầu âm vô cực và dương vô cực.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'pre-eq-quadratic-viet',
                  role: 'prerequisite',
                  whyUsed: 'Xét dấu tam thức x^2 + 4x = x(x + 4) >= 0 (ngoài khoảng hai nghiệm -4 và 0).',
                  mappings: [
                    { symbolLatex: tex`x(x + 4) \ge 0`, expressionLatex: tex`(-\infty, -4] \cup [0, +\infty)`, note: 'Hàm liên tục tại -4 và 0' }
                  ]
                },
                {
                  formulaId: 'calc1-ch4-asymptotes-vertical-horizontal-oblique',
                  role: 'primary',
                  whyUsed: 'Dựa vào tập xác định để liệt kê đúng các ứng viên tiệm cận đứng và các hướng vô cực hợp lệ.',
                  mappings: [
                    { symbolLatex: tex`D_f`, expressionLatex: tex`(-\infty, -4] \cup [0, 1) \cup (1, +\infty)`, note: 'Điểm kỳ dị mẫu bằng 0 là x_0 = 1' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tại các biên $x = -4$ và $x = 0$, hàm xác định hữu hạn ($f(-4) = -\frac{1}{5}, f(0) = -1$) nên không sinh ra vô cực; chỉ có điểm thủng $x_0 = 1$ làm mẫu bằng $0$!`,
                whyThisStep: tex`Luôn bắt đầu bằng $D_f$ giúp không sót điểm cũng không xét thừa điểm vô nghĩa.`,
                pitfallToAvoid: tex`Quên loại điểm $x = 1$ khỏi nhánh $[0, +\infty)$.`
              }
            },
            {
              stepIndex: 2,
              title: 'Tính giới hạn một bên tại x₀ = 1 để tìm Tiệm cận đứng',
              actionTag: 'Tìm Tiệm cận đứng x = 1',
              latex: tex`\begin{cases} \lim_{x \to 1^-} \left(\sqrt{x^2 + 4x} + \frac{1}{x - 1}\right) = \sqrt{5} + (-\infty) = \hlR{-\infty} \\ \lim_{x \to 1^+} \left(\sqrt{x^2 + 4x} + \frac{1}{x - 1}\right) = \sqrt{5} + (+\infty) = \hlR{+\infty} \end{cases} \implies \hlA{x = 1 \text{ là Tiệm cận đứng}}`,
              transitionLabel: 'Tính giới hạn khi x → 1⁻ và x → 1⁺',
              explanation: tex`Khi $x \to 1^\mp$, hạng tử đầu $\sqrt{x^2 + 4x} \to \sqrt{5}$ hữu hạn, còn hạng tử thứ hai $\frac{1}{x - 1} \to \mp\infty$, nên tổng tiến ra $\mp\infty$. Vậy đường thẳng $x = 1$ là tiệm cận đứng duy nhất của đồ thị.`,
              narrationText: 'Bước hai, xét giới hạn tại điểm thủng x bằng 1. Khi x tiến về 1 trừ và 1 cộng, phần căn tiến về căn 5 hữu hạn, còn 1 chia x trừ 1 tiến ra âm vô cực và dương vô cực. Do đó đường thẳng x bằng 1 là tiệm cận đứng duy nhất của đồ thị.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch4-asymptotes-vertical-horizontal-oblique',
                  role: 'primary',
                  whyUsed: 'Định nghĩa tiệm cận đứng: lim_{x -> x_0^+-} f(x) = +-infinity suy ra x = x_0 là TCĐ.',
                  mappings: [
                    { symbolLatex: tex`x = x_0`, expressionLatex: tex`x = 1`, note: 'Tiệm cận đứng duy nhất' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Ghi phương trình tiệm cận đứng phải ghi đầy đủ phương trình đường thẳng **$x = 1$** (chứ không ghi mỗi con số $1$!).`,
                whyThisStep: tex`Hoàn thành xong mảng Tiệm cận đứng, bây giờ dồn toàn lực vào hai nhánh vô cực $+\infty$ và $-\infty$.`,
                pitfallToAvoid: tex`Viết nhầm phương trình tiệm cận đứng là $y = 1$ (đường thẳng đứng phải là $x = x_0$!).`
              }
            },
            {
              stepIndex: 3,
              title: 'Xét nhánh x → +∞: Tính hệ số góc k₊ = lim_{x → +∞} [f(x) / x]',
              actionTag: 'Tính hệ số góc k₊ (x → +∞)',
              latex: tex`k_+ = \lim_{x \to +\infty} \frac{f(x)}{x} = \lim_{x \to +\infty} \left(\frac{\hlT{\sqrt{x^2 + 4x}}}{x} + \frac{1}{x(x - 1)}\right) = \lim_{x \to +\infty} \left(\frac{\hlC{x}\sqrt{1 + 4/x}}{\hlC{x}} + \hlC{\frac{1}{x(x - 1)}}\right) = \hlR{1}`,
              transitionLabel: 'Chia f(x) cho x với x > 0 (nên √(x²) = |x| = +x)',
              explanation: tex`Xét nhánh thứ nhất khi $x \to +\infty$ ($x > 0$): đưa $x^2$ ra khỏi căn được $\sqrt{x^2(1 + 4/x)} = |x|\sqrt{1 + 4/x} = +x\sqrt{1 + 4/x}$. Giản ước $x > 0$, khi $x \to +\infty$ thì $\frac{4}{x} \to 0$ và $\frac{1}{x(x-1)} \to 0$, ta tìm được hệ số góc $k_+ = 1 \neq 0$ (nhánh $+\infty$ không có tiệm cận ngang, có ứng viên tiệm cận xiên!).`,
              narrationText: 'Bước ba, xét nhánh dương vô cực khi x lớn hơn 0. Tính hệ số góc k cộng bằng giới hạn của f x chia x. Đưa x bình phương ra khỏi căn với x dương được cộng x nhân căn của 1 cộng 4 phần x. Giản ước x và cho các phân số có x dưới mẫu tiến về 0, ta tìm được hệ số góc k cộng bằng 1.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch4-asymptotes-vertical-horizontal-oblique',
                  role: 'primary',
                  whyUsed: 'Công thức tính hệ số góc tiệm cận xiên tại dương vô cực: k_+ = lim_{x -> +infinity} f(x)/x.',
                  mappings: [
                    { symbolLatex: tex`k`, expressionLatex: tex`k_+ = 1`, note: 'Hệ số góc hữu hạn khác 0 tại +infinity' }
                  ]
                },
                {
                  formulaId: 'pre-rad-nth-rules',
                  role: 'prerequisite',
                  whyUsed: 'Với x > 0 thì căn(x^2) = |x| = +x.',
                  mappings: [
                    { symbolLatex: tex`\sqrt{x^2}`, expressionLatex: tex`x \; (x > 0)`, note: 'Mang dấu dương ở nhánh +infinity' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$k_+ = 1 \neq 0$ khẳng định nhánh $+\infty$ **KHÔNG CÓ tiệm cận ngang**!`,
                whyThisStep: tex`Tiếp tục tính tung độ gốc $b_+ = \lim_{x \to +\infty} [f(x) - 1 \cdot x]$ để chốt phương trình tiệm cận xiên bên phải.`,
                pitfallToAvoid: tex`Quên chia hạng tử thứ hai $\frac{1}{x - 1}$ cho $x$.`
              }
            },
            {
              stepIndex: 4,
              title: 'Xét nhánh x → +∞: Tính tung độ gốc b₊ = lim_{x → +∞} [f(x) − x] bằng nhân liên hợp',
              actionTag: 'Tính b₊ & Chốt TCX phải',
              latex: tex`b_+ = \lim_{x \to +\infty} \left[\hlT{\left(\sqrt{x^2 + 4x} - x\right)} + \hlC{\frac{1}{x - 1}}\right] = \lim_{x \to +\infty} \frac{\hlC{x^2} + 4x - \hlC{x^2}}{\sqrt{x^2 + 4x} + x} = \lim_{x \to +\infty} \frac{4}{\sqrt{1 + 4/x} + 1} = \frac{4}{2} = \hlR{2}`,
              transitionLabel: 'Nhân liên hợp (√(x² + 4x) - x) và chia tử mẫu cho x > 0',
              explanation: tex`Khi $x \to +\infty$, $\frac{1}{x - 1} \to 0$, còn $\sqrt{x^2 + 4x} - x$ là dạng $\infty - \infty$. Nhân và chia với lượng liên hợp $(\sqrt{x^2 + 4x} + x)$ được $\frac{4x}{\sqrt{x^2 + 4x} + x}$. Chia cả tử và mẫu cho $x > 0$ ($\sqrt{x^2} = x$), ta có $b_+ = \frac{4}{\sqrt{1 + 0} + 1} = 2$. Vậy nhánh $x \to +\infty$ có **tiệm cận xiên $y = x + 2$**!`,
              narrationText: 'Bước bốn, tính tung độ gốc b cộng bằng giới hạn của f x trừ đi k cộng nhân x, tức là trừ đi x. Khi x tiến ra dương vô cực thì 1 chia x trừ 1 tiến về 0. Nhân lượng liên hợp cho hiệu căn x bình cộng 4 x trừ x, trên tử còn 4 x. Chia cả tử và mẫu cho x dương, ta được 4 chia cho 1 cộng 1 bằng 2. Vậy tại dương vô cực đồ thị có tiệm cận xiên y bằng x cộng 2.',
              durationMs: 5000,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch4-asymptotes-vertical-horizontal-oblique',
                  role: 'primary',
                  whyUsed: 'Công thức tung độ gốc tiệm cận xiên: b_+ = lim_{x -> +infinity} [f(x) - k_+ x].',
                  mappings: [
                    { symbolLatex: tex`b_+`, expressionLatex: tex`2`, note: 'Suy ra TCX bên phải: y = x + 2' }
                  ]
                },
                {
                  formulaId: 'calc1-ch1-algebraic-indeterminate-forms',
                  role: 'related',
                  whyUsed: 'Khử dạng vô định vô cực trừ vô cực bằng nhân lượng liên hợp.',
                  mappings: [
                    { symbolLatex: tex`\sqrt{x^2 + 4x} - x`, expressionLatex: tex`\frac{4x}{\sqrt{x^2 + 4x} + x}`, note: 'Với x > 0 mẫu tiến về 2x' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mẹo nhẩm siêu tốc kiểm tra kết quả: $\sqrt{x^2 + 4x} = \sqrt{(x + 2)^2 - 4} \approx |x + 2|$ khi $|x|$ rất lớn! Khi $x \to +\infty$ thì $|x + 2| = x + 2$!`,
                whyThisStep: tex`Và từ $|x + 2|$, bạn đoán trước được ngay ở nhánh $x \to -\infty$ thì $|x + 2| = -(x + 2) = -x - 2$! Hãy xem bước 5 – 6 chứng minh điều đó chuẩn 100%!`,
                pitfallToAvoid: tex`Dừng lại ở đây và quên hẳn nhánh $x \to -\infty$ (mất đứt một nửa số điểm bài tiệm cận!).`
              }
            },
            {
              stepIndex: 5,
              title: 'Xét nhánh x → −∞: Tính hệ số góc k₋ (chú ý √x² = |x| = −x khi x < 0!)',
              actionTag: 'Tính hệ số góc k₋ (x → −∞)',
              latex: tex`k_- = \lim_{x \to -\infty} \frac{f(x)}{x} = \lim_{x \to -\infty} \left(\frac{\hlM{-x}\sqrt{1 + 4/x}}{x} + \frac{1}{x(x - 1)}\right) = \lim_{x \to -\infty} \left(-\sqrt{1 + \frac{4}{x}} + 0\right) = \hlR{-1}`,
              transitionLabel: 'Đưa x² ra khỏi căn khi x < 0: √(x²) = |x| = -x',
              explanation: tex`Xét nhánh thứ hai khi $x \to -\infty$ ($x < -4 < 0$): khi đưa $x^2$ ra ngoài căn bậc hai, BẮT BUỘC có dấu trừ $\sqrt{x^2(1 + 4/x)} = |x|\sqrt{1 + 4/x} = -x\sqrt{1 + 4/x}$! Chia cho $x$ ở mẫu còn $-\sqrt{1 + 4/x} \to -1$. Vậy $k_- = -1 \neq k_+$!`,
              narrationText: 'Bước năm, chuyển sang nhánh âm vô cực khi x nhỏ hơn 0. Khi đưa x bình phương ra khỏi căn bậc hai, giá trị tuyệt đối của x bằng trừ x. Giản ước x với mẫu số còn lại dấu trừ trước căn, cho x tiến ra âm vô cực ta thu được hệ số góc k trừ bằng trừ 1, trái dấu với k cộng!',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-abs-value',
                  role: 'prerequisite',
                  whyUsed: 'Phá trị tuyệt đối khi x < 0: căn(x^2) = |x| = -x.',
                  mappings: [
                    { symbolLatex: tex`|x| \; (x < 0)`, expressionLatex: tex`-x`, note: 'Sinh ra hệ số góc âm k_- = -1' }
                  ]
                },
                {
                  formulaId: 'calc1-ch4-asymptotes-vertical-horizontal-oblique',
                  role: 'primary',
                  whyUsed: 'Tính hệ số góc k_- riêng biệt tại âm vô cực.',
                  mappings: [
                    { symbolLatex: tex`k_-`, expressionLatex: tex`-1`, note: 'Khác 0 nên không có TCN ở nhánh -infinity' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$k_- = -1$ trong khi $k_+ = +1$.`,
                whyThisStep: tex`Chứng tỏ ở bước 6 khi tính $b_- = \lim_{x \to -\infty} [f(x) - k_- x]$, ta phải tính $\lim [f(x) - (-1)x] = \lim [f(x) + x]$ (là DẤU CỘNG $+x$ chứ không phải $-x$)!`,
                pitfallToAvoid: tex`Thay nhầm dấu trong công thức $f(x) - k_- x$ thành $f(x) - x$!`
              }
            },
            {
              stepIndex: 6,
              title: 'Xét nhánh x → −∞: Tính tung độ gốc b₋ = lim_{x → −∞} [f(x) + x] và tổng kết 3 tiệm cận',
              actionTag: 'Tính b₋ & Tổng kết 3 tiệm cận',
              latex: tex`b_- = \lim_{x \to -\infty} \left[\left(\sqrt{x^2 + 4x} \hlM{+ x}\right) + \hlC{\frac{1}{x - 1}}\right] = \lim_{x \to -\infty} \frac{4\hlC{x}}{\hlM{-}\hlC{x}\sqrt{1 + 4/x} - \hlC{x}} = \frac{4}{-1 - 1} = \hlR{-2} \implies \hlA{y = -x - 2}`,
              transitionLabel: 'Nhân liên hợp (√(x² + 4x) - x) và rút √(x²) = -x ở mẫu',
              explanation: tex`Ta có $f(x) - k_- x = f(x) - (-1)x = \sqrt{x^2 + 4x} + x + \frac{1}{x - 1}$. Nhân liên hợp $(\sqrt{x^2 + 4x} - x)$ cho cụm $(+\infty) + (-\infty)$ được $\frac{4x}{\sqrt{x^2 + 4x} - x}$. Với $x < 0$, mẫu là $-x\sqrt{1 + 4/x} - x = x(-\sqrt{1 + 4/x} - 1)$, giản ước $x$ được $b_- = \frac{4}{-1 - 1} = -2$. Tổng kết đồ thị có **3 đường tiệm cận**: 1 TCĐ $x = 1$ và 2 TCX là $y = x + 2$ (khi $x \to +\infty$) cùng $y = -x - 2$ (khi $x \to -\infty$).`,
              narrationText: 'Bước sáu, tính tung độ gốc b trừ bằng giới hạn của f x trừ đi trừ 1 nhân x, tức là f x cộng x. Nhân lượng liên hợp là căn x bình cộng 4 x trừ đi x, tử số ra 4 x. Dưới mẫu đưa x bình ra khỏi căn thành trừ x, đặt x chung còn trừ căn trừ 1. Giản ước x và lấy giới hạn được 4 chia trừ 2 bằng trừ 2, cho tiệm cận xiên thứ hai y bằng trừ x trừ 2. Tổng kết đồ thị có đúng 3 đường tiệm cận.',
              durationMs: 5200,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch4-asymptotes-vertical-horizontal-oblique',
                  role: 'primary',
                  whyUsed: 'Hoàn tất phương trình tiệm cận xiên y = k_- x + b_- tại âm vô cực và tổng kết toàn bộ các tiệm cận.',
                  mappings: [
                    { symbolLatex: tex`y = k_- x + b_-`, expressionLatex: tex`y = -x - 2`, note: 'Tiệm cận xiên nhánh trái (x -> -infinity)' },
                    { symbolLatex: tex`y = k_+ x + b_+`, expressionLatex: tex`y = x + 2`, note: 'Tiệm cận xiên nhánh phải (x -> +infinity)' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Khớp 100% với phép nhẩm nhanh $|x + 2| = -x - 2$ khi $x \to -\infty$ ở bước 4!`,
                whyThisStep: tex`Bài mẫu 6 bước này bao quát trọn vẹn mọi cạm bẫy khó nhất của chuyên đề Tiệm cận trong Giải tích 1.`,
                pitfallToAvoid: tex`Ở mẫu số bước 6 quên đổi $\sqrt{x^2} = -x$ làm mẫu thành $+1 - 1 = 0$!`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'calc1-ch4-q3-1',
          question: tex`Đồ thị của hàm số $f(x) = \frac{x - 2}{x^2 - 4}$ có tất cả bao nhiêu đường tiệm cận (tính cả tiệm cận đứng và tiệm cận ngang)?`,
          options: [
            tex`$3$ đường tiệm cận ($x = 2$, $x = -2$ và $y = 0$)`,
            tex`$2$ đường tiệm cận ($x = -2$ và $y = 0$)`,
            tex`$2$ đường tiệm cận ($x = 2$ và $y = 0$)`,
            tex`$1$ đường tiệm cận ($y = 0$)`
          ],
          correctIndex: 1,
          explanation: tex`**Cẩn thận bẫy rút gọn!** Tập xác định $D = \mathbb{R} \setminus \{-2, 2\}$. Với $x \notin \{-2, 2\}$, $f(x) = \frac{x - 2}{(x - 2)(x + 2)} = \frac{1}{x + 2}$. Tại $x = 2$: $\lim_{x \to 2} f(x) = \frac{1}{4}$ hữu hạn nên $x = 2$ **KHÔNG PHẢI** tiệm cận đứng! Tại $x = -2$: $\lim_{x \to -2^\pm} f(x) = \pm\infty \implies$ $x = -2$ là **1 TCĐ**. Khi $x \to \pm\infty$: $\lim_{x \to \pm\infty} f(x) = 0 \implies$ $y = 0$ là **1 TCN**. Tổng cộng có **$2$ đường tiệm cận**!`
        },
        {
          id: 'calc1-ch4-q3-2',
          question: tex`Đồ thị của hàm số $f(x) = \frac{2x + \sqrt{x^2 + 1}}{x}$ có bao nhiêu đường **tiệm cận ngang**?`,
          options: [
            tex`$1$ đường tiệm cận ngang là $y = 3$`,
            tex`$2$ đường tiệm cận ngang là $y = 3$ (khi $x \to +\infty$) và $y = 1$ (khi $x \to -\infty$)`,
            tex`$2$ đường tiệm cận ngang là $y = 3$ và $y = -3$`,
            tex`Không có tiệm cận ngang, chỉ có tiệm cận xiên`
          ],
          correctIndex: 1,
          explanation: tex`Khi $x \to +\infty$ ($x > 0$): $\frac{2x + x\sqrt{1 + 1/x^2}}{x} = 2 + \sqrt{1 + 1/x^2} \to 2 + 1 = 3 \implies$ TCN phải $y = 3$. Khi $x \to -\infty$ ($x < 0$): $\sqrt{x^2 + 1} = |x|\sqrt{1 + 1/x^2} = -x\sqrt{1 + 1/x^2} \implies f(x) = 2 - \sqrt{1 + 1/x^2} \to 2 - 1 = 1 \implies$ TCN trái $y = 1$. Đồ thị có **$2$ đường tiệm cận ngang khác nhau**!`
        }
      ]
    },

    // =========================================================================
    // 4. KHẢO SÁT TOÀN DIỆN ĐỒ THỊ HÀM SỐ & GIẢI BÀI TOÁN TỐI ƯU THỰC TẾ
    // =========================================================================
    {
      id: 'calc1-ch4-curve-sketching-optimization',
      kind: 'main',
      courseId: 'calc1',
      chapterId: 'calc1-ch4-derivative-applications',
      order: 4,
      title: 'Quy trình Khảo sát Toàn diện Đồ thị Hàm số & Giải Bài toán Tối ưu Thực tế bằng Đạo hàm',
      shortTitle: 'Khảo sát hàm & Bài toán tối ưu',
      level: 'trung-binh',
      universityTopic: 'Giải tích 1 — Sơ đồ khảo sát tổng quát và bài toán tìm GTLN - GTNN thực tiễn',
      formulaLatex: tex`\begin{cases} \text{GTLN – GTNN trên } [a, b]: \quad \max_{[a, b]} f = \max\left\{f(a), \; f(b), \; f(x_i)\right\}, \quad \min_{[a, b]} f = \min\left\{f(a), \; f(b), \; f(x_i)\right\} \\ \text{Định lý cực trị duy nhất trên khoảng mở } I: \quad \exists! \, x_0 \in I \text{ là cực đại (hoặc cực tiểu)} \implies x_0 \text{ chính là } \max_I f \text{ (hoặc } \min_I f\text{)!} \end{cases}`,
      conditionsLatex: tex`x_i \in (a, b) \text{ là tất cả các điểm tới hạn (} f'(x_i) = 0 \text{ hoặc } \nexists f'(x_i) \text{). Trên khoảng mở } (a, b) \text{ hoặc } (0, +\infty), \text{ phải lập Bảng biến thiên hoặc dùng định lý cực trị duy nhất!}`,
      plainLanguage: tex`**Khảo sát toàn diện hàm số** là việc ghép nối toàn bộ các mảnh ghép từ Chương 1 đến Chương 4 (Tập xác định + Chẵn lẻ/Tuần hoàn $\to$ Giới hạn biên & 3 loại Tiệm cận $\to$ Đạo hàm cấp 1 đơn điệu & cực trị $\to$ Đạo hàm cấp 2 lồi lõm & điểm uốn $\to$ Bảng biến thiên tổng hợp & Vẽ đồ thị). Còn **Bài toán tối ưu thực tế** (thiết kế vỏ lon tốn ít kim loại nhất, xẻ gỗ chịu lực tốt nhất, tối đa hóa lợi nhuận kinh tế, đường đi tốn ít thời gian nhất theo định luật khúc xạ ánh sáng) luôn giải theo 4 bước vàng: **(1) Chọn ẩn $x$ kèm miền điều kiện thực tế $x \in I$**; **(2) Dùng ràng buộc đề bài rút các biến phụ theo $x$ để lập hàm mục tiêu 1 biến $S(x)$**; **(3) Giải $S'(x) = 0$ tìm điểm dừng**; **(4) Lập bảng biến thiên khẳng định GTLN / GTNN tuyệt đối trên $I$**!`,
      miniExampleLatex: tex`\text{Tìm } \min_{(0, +\infty)} \left(x + \frac{9}{x}\right): \quad f'(x) = 1 - \frac{9}{x^2} = 0 \iff x = 3 \in (0, +\infty) \text{ (cực tiểu duy nhất)} \implies \min_{(0, +\infty)} f = f(3) = 6`,
      miniExampleNote: tex`Trên khoảng mở $(0, +\infty)$, vì $f(x)$ liên tục và chỉ có duy nhất một điểm cực trị là cực tiểu tại $x = 3$, nên $f(3) = 6$ chính là GTNN toàn cục trên $(0, +\infty)$!`,
      variants: [
        {
          title: 'Sơ đồ 6 bước chuẩn khảo sát sự biến thiên và vẽ đồ thị hàm số y = f(x) bậc Đại học',
          latex: tex`1.\, D_f \text{ & Đối xứng} \;\to\; 2.\, \text{Giới hạn biên & 3 Tiệm cận} \;\to\; 3.\, f'(x) \text{ (Đơn điệu, Cực trị)} \;\to\; 4.\, f''(x) \text{ (Lồi lõm, Điểm uốn)} \;\to\; 5.\, \text{BBT} \;\to\; 6.\, \text{Đồ thị}`,
          note: tex`So với khảo sát hàm số cấp 3, bài khảo sát hàm số Giải tích đại học bắt buộc có thêm **Tiệm cận xiên** (cho phân thức bậc 2/bậc 1 hoặc hàm căn) và bước xét **$f''(x)$ tìm khoảng lồi lõm – điểm uốn**!`
        },
        {
          title: 'Mẹo tối ưu hóa biểu thức dưới dấu căn: Tối ưu bình phương g(x) = [f(x)]²!',
          latex: tex`f(x) = \sqrt{g(x)} \ge 0 \implies f(x) \text{ đạt } \min / \max \text{ tại } x_0 \iff g(x) = \left[f(x)\right]^2 \text{ đạt } \min / \max \text{ tại cùng } x_0!`,
          note: tex`Khi tìm khoảng cách ngắn nhất $d(x) = \sqrt{(x - x_A)^2 + (y(x) - y_A)^2}$, đừng đạo hàm cả cái căn cồng kềnh! Hãy xét hàm bình phương khoảng cách $g(x) = d^2(x)$ không còn dấu căn, tìm $x_0$ cực nhanh rồi cuối cùng mới lấy căn $\sqrt{g(x_0)}$!`
        }
      ],
      patternRecognition: [
        tex`Bài toán hình học không gian tối ưu: "Cho hình trụ có thể tích $V$ cố định, tìm bán kính đáy $R$ và chiều cao $h$ để diện tích toàn phần $S_{\text{tp}}$ nhỏ nhất" (hoặc hình nón nội tiếp mặt cầu có thể tích lớn nhất).`,
        tex`Bài toán kinh tế vi mô: Lợi nhuận $\Pi(Q) = R(Q) - C(Q)$ đạt tối đa khi doanh thu biên bằng chi phí biên $R'(Q) = C'(Q)$ (tức $\Pi'(Q) = 0$) và $\Pi''(Q) < 0$.`,
        tex`Bài toán GTLN – GTNN của hàm số trên đoạn đóng $[a, b]$: KHÔNG CẦN lập bảng biến thiên! Chỉ cần tính $f'(x) = 0$ lấy các nghiệm thuộc $(a, b)$ (cộng các điểm $\nexists f'$ trong $(a, b)$), rồi so sánh trực tiếp các con số $f(a), f(b), f(x_i)$!`
      ],
      patternKeywords: [
        'khao sat do thi ham so', 'bai toan toi uu', 'gia tri lon nhat', 'gia tri nho nhat', 'GTLN GTNN', 'toi uu hinh hoc', 'cuc tri duy nhat'
      ],
      examTips: [
        tex`Trong bài tự luận tối ưu trên **khoảng mở** (như bán kính $R \in (0, +\infty)$ không có hai đầu mút đóng $[a, b]$!), bạn KHÔNG ĐƯỢC chỉ giải $S'(R_0) = 0$ rồi kết luận luôn $R_0$ là GTNN! Phải viết thêm 1 dòng xét dấu $S'(R)$ đổi từ $(-) \to (+)$ qua $R_0$ (hoặc chứng minh $S''(R_0) > 0$ trên toàn $(0, +\infty)$) để khẳng định $R_0$ là điểm cực tiểu duy nhất trên $(0, +\infty)$, từ đó suy ra GTNN toàn cục!`,
        tex`Kết quả kinh điển của chiếc lon hình trụ tiết kiệm vật liệu nhất (có cả 2 đáy): luôn đạt tại **$h = 2R$** (chiều cao bằng đúng đường kính đáy — mặt cắt qua trục là một hình vuông!). Còn nếu bể trụ **KHÔNG NẮP** (chỉ có 1 đáy): luôn đạt tại **$h = R$** (chiều cao bằng bán kính đáy)! Biết trước tỷ lệ vàng này giúp bạn tự kiểm tra bài giải trong 1 giây!`
      ],
      classicMistakes: [
        tex`Khi tìm GTLN – GTNN của $f(x)$ trên đoạn $[a, b]$, giải $f'(x) = 0$ ra nghiệm $x_0 \notin [a, b]$ mà quên loại bỏ, vẫn tính $f(x_0)$ đưa vào danh sách so sánh $\max / \min$!`,
        tex`Lập hàm mục tiêu tối ưu còn dính 2 biến (ví dụ $S = 2\pi R^2 + 2\pi R h$) mà đã vội lấy đạo hàm coi $h$ như hằng số (trong khi $R$ thay đổi thì $h = \frac{V}{\pi R^2}$ bắt buộc phải thay đổi theo để giữ thể tích $V$ cố định!).`
      ],
      prerequisiteIds: [
        'pre-alg-transpose',
        'pre-pow-zero-neg-frac',
        'pre-rad-nth-rules',
        'pre-deriv-power-rad',
        'pre-deriv-rules'
      ],
      relatedFormulaIds: [
        'calc1-ch2-closed-interval-theorems',
        'calc1-ch4-monotonicity-extrema',
        'calc1-ch4-convexity-inflection-points',
        'calc1-ch4-asymptotes-vertical-horizontal-oblique'
      ],
      workedExamples: [
        {
          id: 'calc1-ch4-ex-opt-1',
          difficulty: 'trung-binh',
          title: 'Bài toán tối ưu thực tế: Thiết kế vỏ lon nước giải khát hình trụ tốn ít kim loại nhất',
          problemStatement: tex`Một nhà máy cần sản xuất vỏ lon nước giải khát hình trụ kín (có đầy đủ hai nắp đáy) với dung tích cố định $V > 0$ cho trước. Hỏi phải thiết kế bán kính đáy $R$ và chiều cao $h$ theo $V$ (và tỉ số $\frac{h}{R}$ bằng bao nhiêu) để diện tích toàn phần $S_{\text{tp}}$ của vỏ lon là **nhỏ nhất** (tốn ít nguyên liệu nhôm nhất)?`,
          problemLatex: tex`V = \pi R^2 h = \text{const} \; (R, h > 0) \implies \text{Tìm } (R, h) \text{ để } S_{\text{tp}} = 2\pi R^2 + 2\pi R h \to \min`,
          goalSummary: tex`Dùng ràng buộc thể tích $V = \pi R^2 h$ rút chiều cao $h$ theo biến độc lập duy nhất $R \in (0, +\infty)$, thế vào công thức diện tích toàn phần để lập hàm một biến $S(R)$, tính $S'(R) = 0$ giải tìm $R_0$, chứng minh $R_0$ là điểm cực tiểu duy nhất trên $(0, +\infty)$ rồi tính $h_0$ và tỉ số $\frac{h_0}{R_0}$.`,
          finalAnswerLatex: tex`R = \sqrt[3]{\frac{V}{2\pi}}, \quad h = 2\sqrt[3]{\frac{V}{2\pi}} = \sqrt[3]{\frac{4V}{\pi}} \quad \left(\text{tỉ lệ vàng } h = 2R\right)`,
          steps: [
            {
              stepIndex: 1,
              title: 'Chọn ẩn, đặt điều kiện thực tế và rút biến phụ h theo biến chính R từ ràng buộc thể tích',
              actionTag: 'Rút h theo R từ V cố định',
              latex: tex`R > 0, \; h > 0; \qquad V = \pi R^2 h \implies \hlR{h = \frac{V}{\pi R^2}} \quad \left(\forall R \in (0, +\infty)\right)`,
              transitionLabel: 'Đề bài xuất phát & Chia hai vế V = πR²h cho πR²',
              explanation: tex`Gọi $R > 0$ là bán kính đáy và $h > 0$ là chiều cao của hình trụ. Từ giả thiết dung tích cố định $V = \pi R^2 h$, ta rút biến phụ $h$ theo biến độc lập $R$: $h = \frac{V}{\pi R^2}$, với miền xác định thực tế của $R$ là khoảng mở $I = (0, +\infty)$.`,
              narrationText: 'Bước một, với bán kính đáy R dương và chiều cao h dương, từ công thức thể tích hình trụ cố định V bằng pi nhân R bình phương nhân h, ta rút chiều cao h bằng V chia cho pi nhân R bình phương trên miền R thuộc khoảng mở từ 0 đến dương vô cực.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch4-curve-sketching-optimization',
                  role: 'primary',
                  whyUsed: 'Bước 1 của quy trình tối ưu thực tế: dùng phương trình ràng buộc để khử biến phụ h.',
                  mappings: [
                    { symbolLatex: tex`x \in I`, expressionLatex: tex`R \in (0, +\infty)`, note: 'Biến độc lập duy nhất và miền xác định mở' }
                  ]
                },
                {
                  formulaId: 'pre-alg-transpose',
                  role: 'prerequisite',
                  whyUsed: 'Chia cả hai vế đẳng thức V = pi R^2 h cho pi R^2 > 0.',
                  mappings: [
                    { symbolLatex: tex`h`, expressionLatex: tex`\frac{V}{\pi R^2}`, note: 'Biểu diễn h hoàn toàn theo R' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$V$ là hằng số đề bài cho trước, còn $R$ và $h$ là hai đại lượng biến thiên ràng buộc lẫn nhau ($R$ tăng thì $h$ phải giảm).`,
                whyThisStep: tex`Để dùng đạo hàm Giải tích 1, hàm mục tiêu bắt buộc chỉ được phép chứa **DUY NHẤT 1 BIẾN** ($R$)!`,
                pitfallToAvoid: tex`Rút $R = \sqrt{\frac{V}{\pi h}}$ theo $h$ sẽ làm xuất hiện căn bậc hai phức tạp hơn nhiều so với rút $h = \frac{V}{\pi R^2}$ không hề có căn!`
              }
            },
            {
              stepIndex: 2,
              title: 'Thế h vào diện tích toàn phần để lập hàm mục tiêu một biến S(R)',
              actionTag: 'Thiết lập hàm mục tiêu S(R)',
              latex: tex`S_{\text{tp}} = 2\pi R^2 + 2\pi R \cdot \hlT{h} = 2\pi R^2 + \hlC{2\pi R} \cdot \frac{V}{\hlC{\pi R^{\,2}}} = \hlR{2\pi R^2 + \frac{2V}{R}} = S(R), \quad R \in (0, +\infty)`,
              transitionLabel: 'Thay h = V / (πR²) vào S_{tp} = 2πR² + 2πRh và giản ước πR',
              explanation: tex`Vỏ lon kín gồm 2 hình tròn đáy (diện tích $2 \cdot \pi R^2$) và mặt xung quanh (diện tích $2\pi R h$). Thay $h = \frac{V}{\pi R^2}$ vào và giản ước $\pi R$, ta thu được hàm mục tiêu một biến cực gọn: $S(R) = 2\pi R^2 + \frac{2V}{R}$ với $R > 0$.`,
              narrationText: 'Bước hai, diện tích toàn phần vỏ lon kín bằng tổng diện tích hai mặt đáy 2 pi R bình phương cộng diện tích xung quanh 2 pi R h. Thay h bằng V chia pi R bình vào và giản ước pi nhân R, ta thu được hàm mục tiêu một biến S theo R bằng 2 pi R bình phương cộng 2 V chia R.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch4-curve-sketching-optimization',
                  role: 'primary',
                  whyUsed: 'Bước 2 của quy trình tối ưu: thiết lập tường minh hàm mục tiêu 1 biến S(R) trên (0, +infinity).',
                  mappings: [
                    { symbolLatex: tex`f(x)`, expressionLatex: tex`S(R) = 2\pi R^2 + 2V \cdot R^{-1}`, note: 'Hàm mục tiêu cần tìm GTNN' }
                  ]
                },
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Giản ước thừa số chung pi * R ở tử và mẫu của hạng tử thứ hai.',
                  mappings: [
                    { symbolLatex: tex`\frac{2\pi R \cdot V}{\pi R^2}`, expressionLatex: tex`\frac{2V}{R}`, note: 'Sạch bóng chữ pi ở hạng tử thứ hai!' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Sự đánh đổi vật lý hiện rõ trên công thức $S(R) = 2\pi R^2 + \frac{2V}{R}$: nếu làm lon quá dẹt ($R \to +\infty$) thì tốn nhôm làm 2 nắp đáy $2\pi R^2 \to +\infty$; nếu làm lon quá gầy cao ($R \to 0^+$) thì tốn nhôm làm thân ống $\frac{2V}{R} \to +\infty$!`,
                whyThisStep: tex`Chắc chắn ở khoảng giữa phải có một điểm cân bằng tối ưu làm $S(R)$ đạt cực tiểu!`,
                pitfallToAvoid: tex`Quên số $2$ ở diện tích hai đáy (chỉ viết $\pi R^2 + 2\pi Rh$ là biến thành cái xô không nắp!).`
              }
            },
            {
              stepIndex: 3,
              title: 'Tính đạo hàm cấp một S\'(R) theo biến R (coi V và π là hằng số)',
              actionTag: 'Tính đạo hàm S\'(R)',
              latex: tex`S'(R) = \left(2\pi R^2 + 2V \cdot \hlT{R^{-1}}\right)'_R = \hlR{4\pi R - \frac{2V}{R^2}} = \hlR{\frac{4\pi R^3 - 2V}{R^2}}`,
              transitionLabel: 'Áp dụng (R²)\' = 2R, (1/R)\' = -1/R² và quy đồng mẫu R²',
              explanation: tex`Lấy đạo hàm của $S(R)$ theo biến $R$ (với $2\pi$ và $2V$ là các hằng số dương): $(2\pi R^2)' = 4\pi R$ và $\left(\frac{2V}{R}\right)' = -\frac{2V}{R^2}$. Quy đồng mẫu số dương $R^2$ được $S'(R) = \frac{4\pi R^3 - 2V}{R^2}$.`,
              narrationText: 'Bước ba, lấy đạo hàm của hàm mục tiêu S theo biến R, chú ý 2 pi và 2 V là các hằng số. Đạo hàm của 2 pi R bình bằng 4 pi R, đạo hàm của 2 V chia R bằng trừ 2 V chia R bình phương. Quy đồng mẫu số R bình phương ta được 4 pi R mũ 3 trừ 2 V tất cả chia R bình.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-power-rad',
                  role: 'prerequisite',
                  whyUsed: 'Công thức đạo hàm lũy thừa (R^2)\' = 2R và (1/R)\' = (R^{-1})\' = -1/R^2.',
                  mappings: [
                    { symbolLatex: tex`\left(\frac{1}{R}\right)'`, expressionLatex: tex`-\frac{1}{R^2}`, note: 'Xuất hiện dấu trừ' }
                  ]
                },
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Quy đồng 4 pi R - 2V / R^2 về chung mẫu R^2 > 0.',
                  mappings: [
                    { symbolLatex: tex`4\pi R \cdot R^2`, expressionLatex: tex`4\pi R^3`, note: 'Tử số bậc 3 đơn điệu tăng theo R' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mẫu số $R^2 > 0$ luôn dương nên dấu của $S'(R)$ chỉ phụ thuộc hoàn toàn vào tử số $4\pi R^3 - 2V$!`,
                whyThisStep: tex`Quy đồng mẫu $R^2$ giúp vừa giải nghiệm $S'(R) = 0$ vừa xét dấu đổi chiều của $S'(R)$ trong cùng 1 bước!`,
                pitfallToAvoid: tex`Quên dấu trừ khi đạo hàm $\left(\frac{1}{R}\right)' = -\frac{1}{R^2}$ (nếu viết dấu cộng thì $S'(R) > 0$ vô nghiệm, phát hiện sai ngay!).`
              }
            },
            {
              stepIndex: 4,
              title: 'Giải phương trình S\'(R) = 0 tìm điểm dừng duy nhất R₀ trên (0, +∞)',
              actionTag: 'Giải S\'(R) = 0 tìm R₀',
              latex: tex`S'(R) = 0 \iff 4\pi R^3 - 2V = 0 \iff R^3 = \frac{2V}{4\pi} = \frac{V}{2\pi} \iff \hlR{R_0 = \sqrt[3]{\frac{V}{2\pi}}} \in (0, +\infty)`,
              transitionLabel: 'Cho tử số bằng 0, rút R³ và khai căn bậc ba',
              explanation: tex`Với $R > 0$, $S'(R) = 0 \iff 4\pi R^3 = 2V \iff R^3 = \frac{V}{2\pi}$. Vì hàm lũy thừa bậc ba là song ánh trên $\mathbb{R}$, khai căn bậc ba hai vế ta tìm được điểm dừng duy nhất $R_0 = \sqrt[3]{\frac{V}{2\pi}} > 0$.`,
              narrationText: 'Bước bốn, giải phương trình đạo hàm S phẩy bằng 0 tương đương tử số 4 pi R mũ 3 trừ 2 V bằng 0. Rút gọn 2 phần 4 được R mũ 3 bằng V chia 2 pi, khai căn bậc ba cho ta điểm dừng dương duy nhất R 0 bằng căn bậc ba của V chia 2 pi.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-rad-nth-rules',
                  role: 'prerequisite',
                  whyUsed: 'Giải phương trình lũy thừa bậc lẻ R^3 = A <=> R = căn bậc 3 của A.',
                  mappings: [
                    { symbolLatex: tex`R_0`, expressionLatex: tex`\sqrt[3]{\frac{V}{2\pi}}`, note: 'Điểm dừng duy nhất thuộc khoảng (0, +infinity)' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Ghi nhớ đẳng thức trung gian cực đẹp **$2\pi R_0^3 = V$** để lát nữa tính chiều cao $h_0$ trong 1 giây không cần vác căn bậc ba đi chia!`,
                whyThisStep: tex`Tìm được ứng viên duy nhất $R_0$, nhưng bắt buộc phải có bước 5 chứng minh $R_0$ thực sự là điểm đạt **GTNN** trên khoảng mở $(0, +\infty)$!`,
                pitfallToAvoid: tex`Rút gọn $\frac{2V}{4\pi}$ nhầm thành $\frac{2V}{\pi}$.`
              }
            },
            {
              stepIndex: 5,
              title: 'Xét dấu S\'(R) (hoặc S\'\'(R)) khẳng định S(R) đạt GTNN tuyệt đối tại R₀ trên (0, +∞)',
              actionTag: 'Chứng minh đạt GTNN toàn cục',
              latex: tex`\begin{cases} 0 < R < R_0 \implies R^3 < R_0^3 = \frac{V}{2\pi} \implies \hlA{S'(R) < 0} \; (\text{nghịch biến}) \\ R > R_0 \implies R^3 > R_0^3 = \frac{V}{2\pi} \implies \hlA{S'(R) > 0} \; (\text{đồng biến}) \end{cases} \implies \hlR{\min_{R \in (0, +\infty)} S(R) = S(R_0)}`,
              transitionLabel: 'Xét sự đổi dấu (-) → (+) của S\'(R) qua điểm dừng duy nhất R₀',
              explanation: tex`Trên $(0, R_0)$ thì $4\pi R^3 - 2V < 0 \implies S'(R) < 0$ (hàm giảm nghiêm ngặt xuống $S(R_0)$); trên $(R_0, +\infty)$ thì $4\pi R^3 - 2V > 0 \implies S'(R) > 0$ (hàm tăng nghiêm ngặt từ $S(R_0)$ lên). Do đó $S(R) > S(R_0)$ với mọi $R \neq R_0$, tức $S(R)$ đạt **giá trị nhỏ nhất tuyệt đối** trên toàn khoảng $(0, +\infty)$ tại $R = R_0$! (Cách 2: $S''(R) = 4\pi + \frac{4V}{R^3} > 0, \forall R > 0$).`,
              narrationText: 'Bước năm, chứng minh tính cực tiểu toàn cục trên khoảng mở: khi R nhỏ hơn R 0 thì S phẩy âm nên hàm giảm xuống S tại R 0; khi R lớn hơn R 0 thì S phẩy dương nên hàm tăng từ S tại R 0 đi lên. Vậy hàm diện tích S đạt giá trị nhỏ nhất tuyệt đối trên toàn khoảng mở từ 0 đến dương vô cực tại R bằng R 0.',
              durationMs: 4900,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch4-curve-sketching-optimization',
                  role: 'primary',
                  whyUsed: 'Định lý cực trị duy nhất trên khoảng mở liên thông: hàm giảm trên (0, R_0] và tăng trên [R_0, +infinity) nên đạt GTNN toàn cục tại R_0.',
                  mappings: [
                    { symbolLatex: tex`x_0 \in I`, expressionLatex: tex`R_0 \in (0, +\infty)`, note: 'Điểm cực tiểu duy nhất -> GTNN toàn cục' }
                  ]
                },
                {
                  formulaId: 'calc1-ch4-monotonicity-extrema',
                  role: 'related',
                  whyUsed: 'Quy tắc đổi dấu đạo hàm (-) -> (+) qua điểm dừng.',
                  mappings: [
                    { symbolLatex: tex`(-) \to (+)`, expressionLatex: tex`R = R_0`, note: 'Đáy thấp nhất của đồ thị' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Bước chứng minh dấu trên khoảng mở $(0, +\infty)$ này ăn trọn $0{,}5$ điểm chặt chẽ trong bài thi tự luận!`,
                whyThisStep: tex`Nếu thiếu bước này, về mặt logic $R_0$ biết đâu lại là điểm cực đại làm tốn nhôm NHIỀU NHẤT thì sao!`,
                pitfallToAvoid: tex`Bỏ qua bước xét dấu $S'(R)$ (hoặc $S''(R) > 0$) sau khi giải $S'(R) = 0$.`
              }
            },
            {
              stepIndex: 6,
              title: 'Tính chiều cao tối ưu h₀ từ hệ thức V = 2πR₀³ và chốt tỉ lệ vàng h₀ = 2R₀',
              actionTag: 'Tính h₀ & Chốt tỉ lệ h = 2R',
              latex: tex`h_0 = \frac{\hlT{V}}{\pi R_0^2} \xlongequal{V = 2\pi R_0^3} \frac{\hlR{2\hlC{\pi} R_0^{\,\hlC{3}}}}{\hlC{\pi R_0^2}} = \hlR{2 R_0 = 2\sqrt[3]{\frac{V}{2\pi}}} \implies \hlA{\frac{h_0}{R_0} = 2 \; (\text{chiều cao bằng đường kính đáy!})}`,
              transitionLabel: 'Thay V = 2πR₀³ vào h₀ = V / (πR₀²) để rút gọn ngay ra 2R₀',
              explanation: tex`Mẹo đại số siêu đẹp: thay vì thế căn bậc ba vào mẫu của $h_0 = \frac{V}{\pi R_0^2}$, ta thay $V = 2\pi R_0^3$ (từ bước 4: $4\pi R_0^3 = 2V \iff V = 2\pi R_0^3$) lên tử số! Lập tức $\frac{2\pi R_0^3}{\pi R_0^2} = 2R_0 = 2\sqrt[3]{\frac{V}{2\pi}}$. Vậy vỏ lon tốn ít nguyên liệu nhất khi chiều cao bằng đúng đường kính đáy ($h = 2R$, tỉ số $\frac{h}{R} = 2$).`,
              narrationText: 'Bước sáu, để tính chiều cao tối ưu h 0 thật gọn, từ bước bốn ta có V bằng 2 pi nhân R 0 mũ 3, đem thay thẳng lên tử số của công thức h 0 bằng V chia pi R 0 bình phương. Giản ước pi nhân R 0 bình phương, ta được ngay h 0 bằng 2 lần R 0! Vậy lon hình trụ tốn ít kim loại nhất khi chiều cao bằng đúng đường kính đáy.',
              durationMs: 4900,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch4-curve-sketching-optimization',
                  role: 'primary',
                  whyUsed: 'Tính đầy đủ các kích thước thiết kế tối ưu (R_0, h_0) theo tham số đầu vào V.',
                  mappings: [
                    { symbolLatex: tex`R_0, \; h_0`, expressionLatex: tex`\sqrt[3]{\frac{V}{2\pi}}, \;\; 2\sqrt[3]{\frac{V}{2\pi}}`, note: 'Tỉ số tối ưu h_0 / R_0 = 2' }
                  ]
                },
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: 'Chia hai lũy thừa cùng cơ số R_0^3 / R_0^2 = R_0.',
                  mappings: [
                    { symbolLatex: tex`\frac{R_0^3}{R_0^2}`, expressionLatex: tex`R_0`, note: 'Tránh trục căn bậc ba phức tạp' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mẹo thế ngược $V = 2\pi R_0^3$ giúp bạn tìm ra $h_0 = 2R_0$ chỉ trong 2 giây mà không phải biến đổi một dấu căn phân số nào!`,
                whyThisStep: tex`Trong thực tế lon Coca/Pepsi cao hơn bề ngang một chút vì nắp lon phải làm dày gấp 3 lần thành lon để chịu lực bật nắp — nếu tính cả hệ số độ dày $k$ lần ở nắp, cùng phương pháp này giải ra đúng tỉ lệ lon nước ngọt ngoài đời thật $h = 2kR$!`,
                pitfallToAvoid: tex`Chỉ trả lời tỉ số $h = 2R$ mà quên viết biểu thức của $R$ và $h$ theo hằng số đề cho là $V$!`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'calc1-ch4-q4-1',
          question: tex`Giá trị lớn nhất ($M$) và giá trị nhỏ nhất ($m$) của hàm số $f(x) = x^3 - 3x^2 - 9x + 5$ trên đoạn đóng $[0, 4]$ lần lượt là bao nhiêu?`,
          options: [
            tex`$M = 5$ và $m = -22$`,
            tex`$M = 10$ và $m = -22$`,
            tex`$M = 5$ và $m = -15$`,
            tex`$M = -15$ và $m = -22$`
          ],
          correctIndex: 0,
          explanation: tex`Trên $[0, 4]$: $f'(x) = 3x^2 - 6x - 9 = 3(x + 1)(x - 3) = 0 \iff x = -1 \notin [0, 4]$ (**loại!**) hoặc $x = 3 \in (0, 4)$ (**nhận**). So sánh tại 2 đầu mút và điểm dừng hợp lệ: $f(0) = 5$, $f(3) = 27 - 27 - 27 + 5 = -22$, $f(4) = 64 - 48 - 36 + 5 = -15$. Vậy $M = \max_{[0,4]} f = 5$ và $m = \min_{[0,4]} f = -22$! (Ai quên loại $x = -1$ với $f(-1) = 10$ sẽ bị lừa khoanh đáp án B!).`
        },
        {
          id: 'calc1-ch4-q4-2',
          question: tex`Cần xây một bể chứa nước hình trụ **KHÔNG CÓ NẮP TRÊN** (chỉ có 1 mặt đáy tròn và thành xung quanh) với thể tích cố định $V$. Để tổng diện tích vật liệu $S = \pi R^2 + 2\pi R h$ là nhỏ nhất, tỉ số giữa chiều cao $h$ và bán kính đáy $R$ phải bằng bao nhiêu?`,
          options: [
            tex`$\frac{h}{R} = 2$ (tức $h = 2R$)`,
            tex`$\frac{h}{R} = 1$ (tức $h = R$)`,
            tex`$\frac{h}{R} = \frac{1}{2}$ (tức $2h = R$)`,
            tex`$\frac{h}{R} = \pi$`
          ],
          correctIndex: 1,
          explanation: tex`Thay $h = \frac{V}{\pi R^2}$ vào $S(R) = \pi R^2 + 2\pi R \cdot \frac{V}{\pi R^2} = \pi R^2 + \frac{2V}{R}$ ($R > 0$). Đạo hàm $S'(R) = 2\pi R - \frac{2V}{R^2} = 0 \iff V = \pi R^3$. Mà $V = \pi R^2 h$, suy ra $\pi R^2 h = \pi R^3 \iff h = R$, tức tỉ số $\frac{h}{R} = 1$!`
        }
      ]
    }
  ];

  if (typeof window !== 'undefined' && window.MathRegistry) {
    window.MathRegistry.registerFormulas(FORMULAS);
  }
})();
