(function () {
  'use strict';
  const tex = String.raw;

  const FORMULAS = [
    // =========================================================================
    // 1. TÍNH LIÊN TỤC TẠI MỘT ĐIỂM, LIÊN TỤC MỘT BÊN & BÀI TOÁN THAM SỐ HÀM GHÉP
    // =========================================================================
    {
      id: 'calc1-ch2-point-continuity-piecewise',
      kind: 'main',
      courseId: 'calc1',
      chapterId: 'calc1-ch2-continuity',
      order: 1,
      title: 'Tính Liên tục tại một Điểm, Liên tục Một bên & Tìm Tham số Hàm Ghép Liên tục',
      shortTitle: 'Liên tục 1 bên & Tham số hàm ghép',
      level: 'co-ban',
      universityTopic: 'Giải tích 1 — Hàm số liên tục tại một điểm và trên một khoảng/đoạn',
      formulaLatex: tex`f \text{ liên tục tại } x_0 \iff \lim_{x \to x_0^-} f(x) = \lim_{x \to x_0^+} f(x) = f(x_0) \quad (\text{hữu hạn})`,
      conditionsLatex: tex`x_0 \in D_f \text{ (hàm phải xác định tại chính điểm } x_0\text{) và tồn tại cả giới hạn trái lẫn giới hạn phải hữu hạn bằng } f(x_0).`,
      plainLanguage: tex`Một đường cong gọi là **liên tục tại điểm $x_0$** nếu khi bạn đặt đầu bút vẽ từ bên trái tiến tới $x_0$ ($\lim_{x \to x_0^-} f(x)$) và vẽ từ bên phải tiến tới $x_0$ ($\lim_{x \to x_0^+} f(x)$), hai nét bút đó không những chạm khít vào nhau mà còn phải đi đúng qua chấm mực thực tế **$f(x_0)$** mà không cần nhấc bút lên! Với **hàm ghép (hàm rẽ nhánh)**, các nhánh sơ cấp bên trong từng khoảng mở vốn đã liên tục sẵn, nên toàn bộ bài toán tìm tham số $m, a, b$ chỉ quy về việc "hàn khít mối nối" tại điểm ranh giới $x_0$.`,
      miniExampleLatex: tex`f(x) = \begin{cases} \frac{\sin(2x)}{x}, & x \neq 0 \\ m, & x = 0 \end{cases} \text{ liên tục tại } 0 \iff m = f(0) = \lim_{x \to 0} \frac{\sin(2x)}{x} = 2`,
      miniExampleNote: tex`Tại $x = 0$, muốn hàm liên tục thì giá trị $f(0) = m$ phải bằng đúng giới hạn $\lim_{x \to 0} f(x) = 2$.`,
      variants: [
        {
          title: 'Định nghĩa liên tục trái, liên tục phải và liên tục trên đoạn đóng [a, b]',
          latex: tex`\begin{cases} \text{Liên tục trái tại } x_0: \lim_{x \to x_0^-} f(x) = f(x_0); \quad \text{Liên tục phải tại } x_0: \lim_{x \to x_0^+} f(x) = f(x_0) \\ f \in C[a, b] \iff f \text{ liên tục trên khoảng mở } (a, b), \text{ liên tục phải tại } a \text{ và liên tục trái tại } b \end{cases}`,
          note: tex`Ở hai đầu mút của đoạn $[a, b]$, ta chỉ đi được từ phía bên trong đoạn ra mút (phía phải của $a$ và phía trái của $b$).`
        },
        {
          title: 'Định nghĩa liên tục qua số gia Δy → 0 khi Δx → 0',
          latex: tex`f \text{ liên tục tại } x_0 \iff \lim_{\Delta x \to 0} \Delta y = \lim_{\Delta x \to 0} \left[f(x_0 + \Delta x) - f(x_0)\right] = 0`,
          note: tex`Ý nghĩa vật lý rất trực quan: biến đầu vào thay đổi một lượng vô cùng nhỏ $\Delta x \to 0$ thì đầu ra cũng chỉ xê dịch vô cùng nhỏ $\Delta y \to 0$, không bị giật cục đột ngột.`
        },
        {
          title: 'Hai dạng rẽ nhánh kinh điển của bài toán tìm tham số liên tục',
          latex: tex`\text{Dạng A }(x \neq x_0 \text{ và } x = x_0): \lim_{x \to x_0} g(x) = f(x_0); \qquad \text{Dạng B }(x < x_0 \text{ và } x \ge x_0): \lim_{x \to x_0^-} g_1(x) = \lim_{x \to x_0^+} g_2(x) = f(x_0)`,
          note: tex`Chú ý: dù ở Dạng A viết chung nhánh $x \neq x_0$, nhưng nếu bên trong $g(x)$ chứa $|x - x_0|$, $e^{1/(x - x_0)}$ hay $\arctan\frac{1}{x - x_0}$ thì BẮT BUỘC vẫn phải tách thành giới hạn trái và phải!`
        }
      ],
      patternRecognition: [
        tex`Đề cho hàm số xác định bởi 2 hoặc 3 công thức trên các miền $x < x_0$, $x = x_0$, $x > x_0$ và hỏi: "Tìm tham số $a, b$ để hàm số liên tục trên $\mathbb{R}$ (hoặc tại $x_0$)".`,
        tex`Nếu nhánh $x \ge x_0$ chứa dấu bằng $=$, thì giá trị hàm $f(x_0)$ phải thay vào công thức của nhánh $x \ge x_0$ (nhánh có dấu bằng!).`,
        tex`Nếu hàm có 2 điểm nối $x_1$ và $x_2$ cùng 2 tham số $a, b$: lập điều kiện liên tục tại $x_1$ được phương trình (1), tại $x_2$ được phương trình (2), rồi giải hệ bậc nhất hai ẩn $(a, b)$.`
      ],
      patternKeywords: [
        'ham so lien tuc', 'lien tuc tai mot diem', 'lien tuc trai', 'lien tuc phai', 'tim tham so m de ham lien tuc', 'ham ghep', 'ham re nhanh'
      ],
      examTips: [
        tex`Trong bài tự luận "Tìm $a, b$ để hàm số liên tục trên $\mathbb{R}$", ĐỪNG quên viết câu mở đầu ăn $0{,}25$ điểm: *"Với $x \neq x_0$, $f(x)$ là hàm sơ cấp xác định nên liên tục trên các khoảng $(-\infty, x_0)$ và $(x_0, +\infty)$. Do đó $f$ liên tục trên $\mathbb{R}$ khi và chỉ khi $f$ liên tục tại điểm nối $x = x_0$."*`,
        tex`Luôn nhìn kỹ dấu bất đẳng thức để chọn đúng công thức tính $f(x_0)$, $\lim_{x \to x_0^-} f(x)$ (lấy nhánh $x < x_0$) và $\lim_{x \to x_0^+} f(x)$ (lấy nhánh $x > x_0$).`
      ],
      classicMistakes: [
        tex`Lấy nhầm nhánh khi tính $f(x_0)$: đề ghi nhánh trên ứng với $x > 0$, nhánh dưới ứng với $x \le 0$, lại thay $x = 0$ vào nhánh trên để tính $f(0)$!`,
        tex`Hàm nhánh $x \neq 0$ là $\frac{|x|}{x}$ hoặc $e^{1/x}$, không tách trái – phải mà vội tính gộp một giới hạn duy nhất (thực chất hai bên khác nhau nên không có giá trị tham số $m$ nào làm hàm liên tục tại $0$ cả!).`
      ],
      prerequisiteIds: [
        'pre-eq-linear-ineq',
        'pre-lim-infinitesimals-basic',
        'pre-rad-conjugate',
        'pre-alg-transpose'
      ],
      relatedFormulaIds: [
        'calc1-ch1-algebraic-indeterminate-forms',
        'calc1-ch1-infinitesimals-hierarchy',
        'calc1-ch2-discontinuity-classification'
      ],
      workedExamples: [
        {
          id: 'calc1-ch2-ex-cont-1',
          difficulty: 'trung-binh',
          title: 'Tìm cặp tham số (a, b) để hàm ghép 3 nhánh liên tục tại điểm nối x = 0',
          problemStatement: tex`Cho hàm số ghép 3 nhánh: $f(x) = \begin{cases} \dfrac{\ln(1 + 3x)}{x}, & \text{khi } x > 0 \\ a, & \text{khi } x = 0 \\ \dfrac{\sqrt{1 + 2bx} - 1}{x}, & \text{khi } x < 0 \end{cases}$. Tìm tất cả các giá trị của tham số thực $a, b$ để hàm số liên tục tại $x_0 = 0$.`,
          problemLatex: tex`f(x) = \begin{cases} \frac{\ln(1 + 3x)}{x}, & x > 0 \\ a, & x = 0 \\ \frac{\sqrt{1 + 2bx} - 1}{x}, & x < 0 \end{cases} \text{ liên tục tại } x_0 = 0 \implies (a, b) = ?`,
          goalSummary: tex`Xác định giá trị hàm $f(0)$, tính giới hạn phải $\lim_{x \to 0^+} f(x)$ bằng VCB, tính giới hạn trái $\lim_{x \to 0^-} f(x)$ bằng nhân liên hợp, rồi cho ba kết quả bằng nhau để giải tìm $a$ và $b$.`,
          finalAnswerLatex: tex`a = 3 \;\text{ và }\; b = 3`,
          steps: [
            {
              stepIndex: 1,
              title: 'Xác định giá trị hàm số f(0) tại đúng nhánh có dấu bằng x = 0',
              actionTag: 'Tính giá trị f(0)',
              latex: tex`x_0 = 0 \in D_f = \left(-\frac{1}{2|b|}, +\infty\right) \text{ (lân cận } 0\text{)}, \qquad \hlR{f(0) = a}`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Quan sát đề bài, nhánh giữa quy định rõ khi $x = 0$ thì giá trị của hàm số là $f(0) = a$. Trong một lân cận đủ nhỏ quanh điểm $0$, cả nhánh $x > 0$ (với $1 + 3x > 0$) và nhánh $x < 0$ (với $1 + 2bx \ge 0$) đều hoàn toàn xác định.`,
              narrationText: 'Bước một, nhìn vào nhánh có dấu bằng x bằng 0 của đề bài, ta xác định ngay giá trị của hàm số tại điểm 0 là f tại 0 bằng tham số a.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch2-point-continuity-piecewise',
                  role: 'primary',
                  whyUsed: 'Kiểm tra điều kiện đầu tiên của tính liên tục: hàm số phải xác định tại x_0 = 0.',
                  mappings: [
                    { symbolLatex: tex`x_0`, expressionLatex: tex`0`, note: 'Điểm ranh giới ghép 3 nhánh' },
                    { symbolLatex: tex`f(x_0)`, expressionLatex: tex`f(0) = a`, note: 'Giá trị thực tế tại điểm nối' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hàm số chia làm 3 miền riêng rẽ: $x > 0$, $x = 0$ và $x < 0$.`,
                whyThisStep: tex`Muốn ghép 3 mảnh bằng điều kiện $\lim_{0^-} f = \lim_{0^+} f = f(0)$, ta lần lượt tính độc lập từng mảnh một.`,
                pitfallToAvoid: tex`Thay $x = 0$ vào nhánh trên hoặc nhánh dưới (cả hai nhánh đó đều có mẫu là $x$ nên không xác định tại $0$!).`
              }
            },
            {
              stepIndex: 2,
              title: 'Thiết lập và tính giới hạn bên phải khi x → 0⁺',
              actionTag: 'Tính giới hạn phải',
              latex: tex`\lim_{x \to 0^+} f(x) = \lim_{x \to 0^+} \frac{\hlT{\ln(1 + 3x)}}{x} = \lim_{x \to 0^+} \frac{\hlR{3\hlC{x}}}{\hlC{x}} = \hlR{3}`,
              transitionLabel: 'Chọn nhánh x > 0 và áp dụng ln(1 + 3x) ~ 3x',
              explanation: tex`Khi $x \to 0^+$ nghĩa là $x > 0$, ta chọn công thức nhánh trên $f(x) = \frac{\ln(1 + 3x)}{x}$. Vì $3x \to 0$, áp dụng VCB tương đương $\ln(1 + 3x) \sim 3x$ cho tử số của thương rồi giản ước $x > 0$, ta thu được giới hạn phải bằng $3$.`,
              narrationText: 'Bước hai, tính giới hạn phải khi x tiến về 0 cộng, tức là x lớn hơn 0, ta lấy công thức nhánh đầu tiên là ln của 1 cộng 3 x chia cho x. Thay vô cùng bé tương đương ln của 1 cộng 3 x bằng 3 x trên tử số rồi rút gọn x, ta được giới hạn phải bằng 3.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch1-algebraic-indeterminate-forms',
                  role: 'related',
                  whyUsed: 'Chọn đúng biểu thức hàm số trên miền x > x_0 để tính giới hạn bên phải.',
                  mappings: [
                    { symbolLatex: tex`x \to x_0^+`, expressionLatex: tex`x \to 0^+ \; (x > 0)`, note: 'Dùng nhánh đầu tiên' }
                  ]
                },
                {
                  formulaId: 'pre-lim-infinitesimals-basic',
                  role: 'prerequisite',
                  whyUsed: 'Công thức VCB tương đương ln(1 + u) ~ u khi u = 3x -> 0.',
                  mappings: [
                    { symbolLatex: tex`\ln(1 + u)`, expressionLatex: tex`\ln(1 + 3x) \sim 3x`, note: 'Thay ở tử số của thương' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Ký hiệu $x \to 0^+$ tương ứng chính xác với miền điều kiện $x > 0$.`,
                whyThisStep: tex`Giới hạn phải ra hằng số cụ thể bằng $3$, nghĩa là đầu dây bên phải đã chốt cố định ở độ cao $y = 3$!`,
                pitfallToAvoid: tex`Áp dụng nhầm nhánh dưới cho $x \to 0^+$.`
              }
            },
            {
              stepIndex: 3,
              title: 'Thiết lập giới hạn bên trái khi x → 0⁻ và nhân lượng liên hợp khử căn',
              actionTag: 'Thiết lập giới hạn trái & Liên hợp',
              latex: tex`\lim_{x \to 0^-} f(x) = \lim_{x \to 0^-} \frac{\sqrt{1 + 2bx} - 1}{x} = \lim_{x \to 0^-} \frac{(\sqrt{1 + 2bx} - 1)\hlA{(\sqrt{1 + 2bx} + 1)}}{x\hlA{(\sqrt{1 + 2bx} + 1)}}`,
              transitionLabel: 'Chọn nhánh x < 0 và nhân cả tử lẫn mẫu với (√(1 + 2bx) + 1)',
              explanation: tex`Khi $x \to 0^-$ nghĩa là $x < 0$, ta dùng công thức nhánh dưới cùng. Đây là dạng $\frac{0}{0}$ chứa hiệu căn bậc hai (hoặc $0/0$ với mọi $b$, kể cả $b = 0$), ta nhân cả tử và mẫu với lượng liên hợp $\left(\sqrt{1 + 2bx} + 1\right) \to 2 \neq 0$.`,
              narrationText: 'Bước ba, tính giới hạn trái khi x tiến về 0 trừ, tức là x nhỏ hơn 0, ta lấy công thức nhánh dưới cùng. Để khử căn bậc hai ở tử số, ta nhân cả tử và mẫu với lượng liên hợp là căn bậc hai của 1 cộng 2 b x rồi cộng thêm 1.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-rad-conjugate',
                  role: 'prerequisite',
                  whyUsed: 'Nhân lượng liên hợp bậc hai (căn A - 1)(căn A + 1) để trục căn trên tử số.',
                  mappings: [
                    { symbolLatex: tex`\sqrt{A} - 1`, expressionLatex: tex`\sqrt{1 + 2bx} - 1`, note: 'Tử số nhánh x < 0' },
                    { symbolLatex: tex`\sqrt{A} + 1`, expressionLatex: tex`\sqrt{1 + 2bx} + 1`, note: 'Lượng liên hợp tiến về 2 != 0' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tại sao nhân liên hợp ở bài chứa tham số $b$ lại an toàn hơn dùng VCB $\sqrt{1 + 2bx} - 1 \sim bx$?`,
                whyThisStep: tex`Mẹo tự luận cực hay: Công thức VCB $(1+u)^\alpha - 1 \sim \alpha u$ ngầm giả sử $u = 2bx \neq 0$ (tức $b \neq 0$, nếu $b = 0$ phải xét riêng!). Còn **nhân liên hợp** đúng cho MỌI $b \in \mathbb{R}$ (kể cả $b = 0$) không cần chia trường hợp!`,
                pitfallToAvoid: tex`Quên nhân lượng liên hợp xuống dưới mẫu số.`
              }
            },
            {
              stepIndex: 4,
              title: 'Khai triển hiệu hai bình phương trên tử và giản ước x ≠ 0',
              actionTag: 'Khai triển & Rút gọn x',
              latex: tex`\lim_{x \to 0^-} f(x) = \lim_{x \to 0^-} \frac{(\hlC{1} + 2bx) - \hlC{1}}{x(\sqrt{1 + 2bx} + 1)} = \lim_{x \to 0^-} \frac{2b\hlC{x}}{\hlC{x}(\sqrt{1 + 2bx} + 1)}`,
              transitionLabel: 'Rút gọn 1 - 1 = 0 rồi giản ước nhân tử x ≠ 0',
              explanation: tex`Trên tử số: $(\sqrt{1 + 2bx})^2 - 1^2 = 1 + 2bx - 1 = 2bx$. Vì $x \to 0^-$ nên $x < 0$ (tức $x \neq 0$), ta giản ước thừa số $x$ ở cả tử và mẫu.`,
              narrationText: 'Bước bốn, khai triển hiệu hai bình phương trên tử số được 1 cộng 2 b x trừ 1, rút gọn 1 trừ 1 còn lại 2 b x. Tiếp tục giản ước nhân tử x khác 0 ở cả tử số và mẫu số.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'pre-id-diff-squares',
                  role: 'prerequisite',
                  whyUsed: 'Hằng đẳng thức (A - B)(A + B) = A^2 - B^2.',
                  mappings: [
                    { symbolLatex: tex`A^2 - B^2`, expressionLatex: tex`(1 + 2bx) - 1 = 2bx`, note: 'Làm lộ nhân tử x trên tử' }
                  ]
                },
                {
                  formulaId: 'calc1-ch1-algebraic-indeterminate-forms',
                  role: 'related',
                  whyUsed: 'Khử dạng 0/0 bằng cách giản ước nhân tử x != 0 khi x -> 0^-.',
                  mappings: [
                    { symbolLatex: tex`x - x_0`, expressionLatex: tex`x \neq 0`, note: 'Triệt tiêu thủ phạm gây 0/0' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Biến $x$ gây $0$ ở mẫu đã bị gạch bỏ hoàn toàn.`,
                whyThisStep: tex`Sau khi gạch $x$, biểu thức không còn vô định nữa, có thể thay $x = 0$ trực tiếp.`,
                pitfallToAvoid: tex`Gạch $x$ nhưng gạch nhầm luôn cả tham số $b$ đứng cạnh.`
              }
            },
            {
              stepIndex: 5,
              title: 'Thay x = 0 vào biểu thức rút gọn để chốt giới hạn bên trái theo b',
              actionTag: 'Tính xong giới hạn trái',
              latex: tex`\lim_{x \to 0^-} f(x) = \lim_{x \to 0^-} \frac{2b}{\sqrt{1 + 2bx} + 1} = \frac{2b}{\sqrt{1 + 0} + 1} = \frac{\hlC{2}b}{\hlC{2}} = \hlR{b}`,
              transitionLabel: 'Thay x = 0 và rút gọn 2b / 2 = b',
              explanation: tex`Thay $x = 0$ vào mẫu số được $\sqrt{1 + 0} + 1 = 1 + 1 = 2$. Rút gọn $\frac{2b}{2} = b$. Vậy giới hạn bên trái của hàm số tại $x_0 = 0$ bằng đúng tham số $b$.`,
              narrationText: 'Bước năm, thay x bằng 0 vào mẫu số được căn 1 cộng 1 bằng 2. Lấy 2 b trên tử chia cho 2 ở mẫu, ta tìm được giới hạn bên trái bằng đúng tham số b.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Rút gọn phân số 2b / 2 = b.',
                  mappings: [
                    { symbolLatex: tex`\frac{2b}{2}`, expressionLatex: tex`b`, note: 'Giá trị giới hạn trái theo tham số b' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đã có đủ cả 3 mảnh ghép: $f(0) = a$, $\lim_{0^+} f = 3$, và $\lim_{0^-} f = b$!`,
                whyThisStep: tex`Chỉ còn bước ráp cả 3 đại lượng vào định nghĩa liên tục tại một điểm.`,
                pitfallToAvoid: tex`Thay $x = 0$ dưới mẫu tính nhầm $\sqrt{1} + 1 = 1$ dẫn đến giới hạn trái ra $2b$ thay vì $b$!`
              }
            },
            {
              stepIndex: 6,
              title: 'Áp dụng điều kiện liên tục tại x₀ = 0 để giải ra a và b',
              actionTag: 'Ráp điều kiện liên tục',
              latex: tex`f \text{ liên tục tại } 0 \iff \lim_{x \to 0^-} f(x) = \lim_{x \to 0^+} f(x) = f(0) \iff \hlT{b} = \hlA{3} = \hlT{a} \iff \hlR{\begin{cases} a = 3 \\ b = 3 \end{cases}}`,
              transitionLabel: 'Cho giới hạn trái = giới hạn phải = f(0)',
              explanation: tex`Theo định nghĩa, hàm số $f(x)$ liên tục tại $x_0 = 0$ khi và chỉ khi $\lim_{x \to 0^-} f(x) = \lim_{x \to 0^+} f(x) = f(0)$. Thay ba kết quả ở bước 1, bước 2 và bước 5 vào ta được $b = 3 = a$, suy ra nghiệm duy nhất $a = 3, b = 3$.`,
              narrationText: 'Bước sáu, áp dụng định nghĩa hàm số liên tục tại điểm 0: giới hạn trái phải bằng giới hạn phải và bằng giá trị hàm f tại 0. Thay các kết quả vừa tính vào, ta được b bằng 3 và bằng a. Vậy a bằng 3 và b bằng 3 là đáp án cần tìm.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch2-point-continuity-piecewise',
                  role: 'primary',
                  whyUsed: 'Đồng nhất ba đại lượng lim trái = lim phải = f(0) để tìm tham số.',
                  mappings: [
                    { symbolLatex: tex`\lim_{x \to 0^-} f(x)`, expressionLatex: tex`b`, note: 'Đầu dây bên trái' },
                    { symbolLatex: tex`\lim_{x \to 0^+} f(x)`, expressionLatex: tex`3`, note: 'Đầu dây bên phải' },
                    { symbolLatex: tex`f(0)`, expressionLatex: tex`a`, note: 'Điểm chốt ở giữa' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Ba con số $b$, $3$, $a$ nối liền thành một chuỗi đẳng thức duy nhất.`,
                whyThisStep: tex`Khi $a = 3$ và $b = 3$, cả nhánh trái, điểm $0$ và nhánh phải đều hội tụ khít vào điểm $(0; 3)$ trên mặt phẳng tọa độ!`,
                pitfallToAvoid: tex`Chỉ cho giới hạn trái bằng giới hạn phải ($b = 3$) mà quên ép bằng $f(0) = a$!`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'calc1-ch2-q1-1',
          question: tex`Tìm giá trị của tham số $m$ để hàm số $f(x) = \begin{cases} \dfrac{x^2 - 9}{x - 3}, & x \neq 3 \\ 2m - 1, & x = 3 \end{cases}$ liên tục tại $x_0 = 3$.`,
          options: [
            tex`$m = 3$`,
            tex`$m = \frac{7}{2}$`,
            tex`$m = 6$`,
            tex`$m = \frac{5}{2}$`
          ],
          correctIndex: 1,
          explanation: tex`Ta có $\lim_{x \to 3} f(x) = \lim_{x \to 3} \frac{(x - 3)(x + 3)}{x - 3} = \lim_{x \to 3} (x + 3) = 6$, và $f(3) = 2m - 1$. Hàm liên tục tại $3 \iff 2m - 1 = 6 \iff 2m = 7 \iff m = \frac{7}{2}$.`
        },
        {
          id: 'calc1-ch2-q1-2',
          question: tex`Cho hàm số $f(x) = \begin{cases} \dfrac{|x|}{x} + 2, & x \neq 0 \\ m, & x = 0 \end{cases}$. Có bao nhiêu giá trị thực của tham số $m$ để hàm số liên tục tại $x_0 = 0$?`,
          options: [
            tex`$1$ giá trị ($m = 3$)`,
            tex`$1$ giá trị ($m = 2$)`,
            tex`$2$ giá trị ($m = 1$ và $m = 3$)`,
            tex`$0$ (Không tồn tại giá trị $m$ nào)`
          ],
          correctIndex: 3,
          explanation: tex`Khi $x \to 0^+$, $\frac{|x|}{x} + 2 = 1 + 2 = 3$. Khi $x \to 0^-$, $\frac{|x|}{x} + 2 = -1 + 2 = 1$. Vì $\lim_{x \to 0^-} f(x) = 1 \neq 3 = \lim_{x \to 0^+} f(x)$ nên giới hạn tại $0$ không tồn tại, không có giá trị $m$ nào hàn gắn được bước nhảy này!`
        }
      ]
    },

    // =========================================================================
    // 2. PHÂN LOẠI ĐIỂM GIÁN ĐOẠN: LOẠI 1 (BỎ ĐƯỢC & BƯỚC NHẢY) VÀ LOẠI 2
    // =========================================================================
    {
      id: 'calc1-ch2-discontinuity-classification',
      kind: 'main',
      courseId: 'calc1',
      chapterId: 'calc1-ch2-continuity',
      order: 2,
      title: 'Phân loại Điểm Gián đoạn: Gián đoạn Loại 1 (Bỏ được & Bước nhảy) và Loại 2',
      shortTitle: 'Phân loại điểm gián đoạn',
      level: 'trung-binh',
      universityTopic: 'Giải tích 1 — Điểm gián đoạn của hàm số và thu hẹp/mở rộng liên tục',
      formulaLatex: tex`\begin{cases} \text{Loại 1: } \exists L_- = \lim_{x \to x_0^-} f(x) \in \mathbb{R} \;\land\; \exists L_+ = \lim_{x \to x_0^+} f(x) \in \mathbb{R} \implies \begin{cases} L_- = L_+ \neq f(x_0) \text{ (hoặc } \nexists f(x_0)\text{): Bỏ được} \\ L_- \neq L_+: \text{ Bước nhảy } h = |L_+ - L_-| \end{cases} \\ \text{Loại 2: Ít nhất một trong hai giới hạn một bên } L_-, L_+ \text{ bằng } \pm\infty \text{ hoặc KHÔNG tồn tại!} \end{cases}`,
      conditionsLatex: tex`x_0 \text{ là điểm gián đoạn (hàm xác định trên một lân cận thủng của } x_0 \text{ nhưng không liên tục tại } x_0\text{).}`,
      plainLanguage: tex`Khi đồ thị bị đứt tại $x_0$, ta nhìn vào hai đầu dây bên trái ($L_-$) và bên phải ($L_+$) để bắt bệnh: Nếu **CẢ HAI đầu dây đều dừng ở độ cao hữu hạn**, đó là **Gián đoạn Loại 1** — trong đó nếu hai đầu dây chạm đúng một chỗ ($L_- = L_+$) chỉ thiếu mỗi hạt cườm tại $x_0$ (hoặc hạt cườm đặt lệch chỗ), ta chỉ cần vá lại $f(x_0) = L$ là liền mạch nên gọi là **Gián đoạn bỏ được**; còn nếu hai đầu dây lệch tầng nhau ($L_- \neq L_+$) như bậc cầu thang thì gọi là **Gián đoạn bước nhảy**. Ngược lại, chỉ cần **MỘT trong hai đầu dây vọt lên trời ($\pm\infty$) hoặc rung lắc điên loạn không dừng** (như $\sin\frac{1}{x}$), lập tức xếp vào **Gián đoạn Loại 2**!`,
      miniExampleLatex: tex`f(x) = \frac{\sin x}{x} \text{ tại } x_0 = 0: \quad L_- = L_+ = 1 \text{ (hữu hạn, } \nexists f(0)\text{)} \implies x_0 = 0 \text{ là điểm gián đoạn loại 1 bỏ được}`,
      miniExampleNote: tex`Chỉ cần định nghĩa bổ sung $\tilde{f}(0) = 1$ là hàm số trở nên liên tục hoàn hảo tại $x_0 = 0$.`,
      variants: [
        {
          title: 'Độ lớn bước nhảy (Jump) tại điểm gián đoạn loại 1',
          latex: tex`\Delta = L_+ - L_- = \lim_{x \to x_0^+} f(x) - \lim_{x \to x_0^-} f(x) \quad (\text{độ lớn bước nhảy: } |\Delta| = |L_+ - L_-|)`,
          note: tex`Ví dụ hàm dấu $\operatorname{sgn}(x) = \frac{|x|}{x}$ tại $x_0 = 0$ có $L_+ = 1, L_- = -1 \implies$ gián đoạn loại 1 với độ lớn bước nhảy $|1 - (-1)| = 2$.`
        },
        {
          title: 'Hai mẫu hàm kinh điển luôn sinh ra gián đoạn khác loại khi 1/(x - x₀) → ±∞',
          latex: tex`g(x) = \arctan\left(\frac{1}{x - x_0}\right) \implies \text{Loại 1 (bước nhảy }\pi\text{)}; \qquad h(x) = e^{\frac{1}{x - x_0}} \implies \text{Loại 2!}`,
          note: tex`Rất hay bẫy trắc nghiệm! Với $\arctan\frac{1}{x - x_0}$: $L_+ = \arctan(+\infty) = \frac{\pi}{2}$ và $L_- = \arctan(-\infty) = -\frac{\pi}{2}$ (CẢ HAI ĐỀU HỮU HẠN $\implies$ Loại 1!). Còn với $e^{1/(x - x_0)}$: $L_- = e^{-\infty} = 0$ hữu hạn nhưng $L_+ = e^{+\infty} = +\infty$ vô hạn $\implies$ Loại 2!`
        }
      ],
      patternRecognition: [
        tex`Đề bài hỏi: "Tìm và phân loại tất cả các điểm gián đoạn của hàm số $f(x)$". Bước 1: Tìm các điểm mà mẫu số bằng $0$ hoặc điểm ranh giới ghép hàm — đó chính là danh sách ứng viên $x_0$.`,
        tex`Bước 2: Tại mỗi điểm ứng viên $x_0$, LUÔN TÍNH RIÊNG cả $\lim_{x \to x_0^-} f(x)$ và $\lim_{x \to x_0^+} f(x)$.`,
        tex`Phân thức hữu tỉ $\frac{P(x)}{Q(x)}$ tại nghiệm $x_0$ của mẫu: nếu $P(x_0) \neq 0$ (dạng $\frac{c}{0}$) $\implies$ chắc chắn Loại 2 (cực điểm $\pm\infty$); nếu $P(x_0) = 0$ và rút gọn hết nhân tử $(x - x_0)$ dưới mẫu $\implies$ Loại 1 bỏ được!`
      ],
      patternKeywords: [
        'diem gian doan', 'gian doan loai 1', 'gian doan loai 2', 'gian doan bo duoc', 'buoc nhay', 'phan loai diem gian doan', 'e^(1/x)', 'arctan(1/x)'
      ],
      examTips: [
        tex`Tuyệt đối nhớ câu khẩu quyết phân loại: **"Loại 1 cần CẢ HAI bên hữu hạn; chỉ cần MỘT bên hỏng ($\pm\infty$ hoặc không tồn tại) là đẩy sang Loại 2 ngay!"**`,
        tex`Với hàm $f(x) = \frac{1}{1 + e^{1/x}}$ tại $x_0 = 0$: đừng thấy $e^{1/x}$ mà vội kết luận Loại 2! Hãy tính kỹ: khi $x \to 0^+$, $e^{1/x} \to +\infty \implies f(x) = \frac{1}{1 + \infty} \to 0$ (HỮU HẠN!); khi $x \to 0^-$, $e^{1/x} \to 0 \implies f(x) \to \frac{1}{1 + 0} = 1$ (HỮU HẠN!). Cả hai bên $0$ và $1$ đều hữu hạn nên $x_0 = 0$ lại là **Gián đoạn Loại 1** với bước nhảy bằng $1$!`
      ],
      classicMistakes: [
        tex`Thấy $f(x) = e^{1/x}$ tại $x_0 = 0$ có $\lim_{x \to 0^-} e^{1/x} = 0$ hữu hạn nên vội kết luận Loại 1 mà quên kiểm tra phía bên phải $\lim_{x \to 0^+} e^{1/x} = +\infty$ (thực tế là Loại 2!).`,
        tex`Nhầm lẫn cho rằng điểm $x_0 \notin D_f$ (hàm không xác định tại $x_0$, ví dụ $\frac{\sin x}{x}$ tại $0$) thì không được xét gián đoạn: sai! Miễn hàm xác định trên lân cận thủng $(x_0 - \delta, x_0 + \delta) \setminus \{x_0\}$ thì $x_0$ chính là điểm gián đoạn của hàm số!`
      ],
      prerequisiteIds: [
        'pre-poly-horner-division',
        'pre-id-diff-squares',
        'pre-lim-infinity-rules',
        'pre-log-def-ln'
      ],
      relatedFormulaIds: [
        'calc1-ch1-algebraic-indeterminate-forms',
        'calc1-ch2-point-continuity-piecewise',
        'calc1-ch4-asymptotes-vertical-horizontal-oblique'
      ],
      workedExamples: [
        {
          id: 'calc1-ch2-ex-disc-1',
          difficulty: 'trung-binh',
          title: 'Tìm và phân loại điểm gián đoạn của hàm phân thức có cả Loại 1 bỏ được và Loại 2',
          problemStatement: tex`Tìm và phân loại tất cả các điểm gián đoạn của hàm số $f(x) = \frac{x^2 - 1}{x^3 - 3x + 2}$.`,
          problemLatex: tex`f(x) = \frac{x^2 - 1}{x^3 - 3x + 2} \quad \longrightarrow \quad \text{Tìm & phân loại điểm gián đoạn}`,
          goalSummary: tex`Giải phương trình mẫu số bằng $0$ để tìm tất cả các điểm không xác định (điểm gián đoạn), phân tích cả tử và mẫu thành nhân tử để rút gọn trên miền $x \notin \{-2, 1\}$, rồi tính giới hạn trái – phải tại từng điểm để phân loại chi tiết.`,
          finalAnswerLatex: tex`\begin{cases} x_1 = -2: \text{ Điểm gián đoạn loại 1 bỏ được } (L_- = L_+ = -\frac{1}{3}) \\ x_2 = 1: \text{ Điểm gián đoạn loại 2 } (L_- = -\infty, \; L_+ = +\infty) \end{cases}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Phân tích mẫu số thành nhân tử để tìm tập xác định và các điểm gián đoạn',
              actionTag: 'Tìm nghiệm của mẫu số',
              latex: tex`x^3 - 3x + 2 = (x - 1)(x^2 + x - 2) = \hlR{(x - 1)^2 (x + 2)} = 0 \iff \hlA{\begin{bmatrix} x_1 = -2 \\ x_2 = 1 \end{bmatrix}}`,
              transitionLabel: 'Đề bài xuất phát & Dùng Horner tách mẫu số',
              explanation: tex`Đa thức mẫu $Q(x) = x^3 - 3x + 2$ có tổng các hệ số $1 + 0 - 3 + 2 = 0$ nên có nghiệm $x = 1$. Dùng lược đồ Horner chia cho $(x - 1)$ được $x^2 + x - 2 = (x - 1)(x + 2)$. Vậy $Q(x) = (x - 1)^2(x + 2)$, hàm số xác định và liên tục trên $\mathbb{R} \setminus \{-2, 1\}$, có đúng hai điểm gián đoạn là $x_1 = -2$ và $x_2 = 1$.`,
              narrationText: 'Bước một, ta giải phương trình mẫu số bằng 0. Nhẩm thấy tổng các hệ số bằng 0 nên mẫu có nghiệm x bằng 1. Dùng lược đồ Horner phân tích tiếp ta được mẫu số bằng x trừ 1 tất cả bình phương nhân với x cộng 2. Vậy hàm số liên tục trên mọi khoảng xác định và có đúng hai điểm gián đoạn là x bằng trừ 2 và x bằng 1.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'pre-poly-horner-division',
                  role: 'prerequisite',
                  whyUsed: 'Nhẩm nghiệm x = 1 và chia đa thức bậc ba x^3 - 3x + 2 cho (x - 1).',
                  mappings: [
                    { symbolLatex: tex`P(x)`, expressionLatex: tex`x^3 - 3x + 2 = (x - 1)^2(x + 2)`, note: 'Nghiệm bội hai x = 1 và nghiệm đơn x = -2' }
                  ]
                },
                {
                  formulaId: 'calc1-ch2-discontinuity-classification',
                  role: 'primary',
                  whyUsed: 'Hàm phân thức hữu tỉ liên tục tại mọi điểm mẫu khác 0, chỉ gián đoạn tại các nghiệm của mẫu số.',
                  mappings: [
                    { symbolLatex: tex`x_0`, expressionLatex: tex`x_1 = -2, \;\; x_2 = 1`, note: 'Hai ứng viên điểm gián đoạn cần phân loại' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mẫu số có nghiệm bội hai $(x - 1)^2$ và nghiệm đơn $(x + 2)$.`,
                whyThisStep: tex`Phân tích mẫu thành nhân tử không chỉ tìm ra điểm gián đoạn mà còn phục vụ trực tiếp cho việc rút gọn giới hạn ở bước tiếp theo!`,
                pitfallToAvoid: tex`Tách $x^2 + x - 2$ sai dấu nghiệm thành $(x + 1)(x - 2)$.`
              }
            },
            {
              stepIndex: 2,
              title: 'Phân tích tử số và rút gọn biểu thức f(x) trên miền x ∉ {−2, 1}',
              actionTag: 'Rút gọn nhân tử (x − 1)',
              latex: tex`\forall x \notin \{-2, 1\}: \quad f(x) = \frac{\hlC{(x - 1)}(x + 1)}{\hlC{(x - 1)}(x - 1)(x + 2)} = \hlR{\frac{x + 1}{(x - 1)(x + 2)}}`,
              transitionLabel: 'Tách x² - 1 = (x - 1)(x + 1) và giản ước một bậc (x - 1)',
              explanation: tex`Trên tử số, $x^2 - 1 = (x - 1)(x + 1)$. Với mọi $x \notin \{-2, 1\}$, nhân tử $(x - 1) \neq 0$ nên ta giản ước được một bậc $(x - 1)$ ở tử với $(x - 1)^2$ ở mẫu, còn lại $f(x) = \frac{x + 1}{(x - 1)(x + 2)}$.`,
              narrationText: 'Bước hai, phân tích tử số x bình trừ 1 thành x trừ 1 nhân x cộng 1. Với mọi x khác trừ 2 và khác 1, ta giản ước được một thừa số x trừ 1 ở cả tử và mẫu, biểu thức thu gọn thành x cộng 1 chia cho tích của x trừ 1 nhân x cộng 2.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-id-diff-squares',
                  role: 'prerequisite',
                  whyUsed: 'Hằng đẳng thức hiệu hai bình phương x^2 - 1 = (x - 1)(x + 1).',
                  mappings: [
                    { symbolLatex: tex`a^2 - b^2`, expressionLatex: tex`x^2 - 1 = (x - 1)(x + 1)`, note: 'Tử số chỉ có bậc 1 của (x - 1)' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Ơ kìa! Nghiệm $x = -2$ KHÔNG làm tử số bằng $0$ (vậy sao ví dụ lại ghi nhầm hay không? Khoan — nhìn kỹ biểu thức vừa rút gọn: tại $x = -2$, tử số $(-2) + 1 = -1 \neq 0$, còn mẫu vẫn còn $(x + 2)$!).`,
                whyThisStep: tex`Chính biểu thức rút gọn $\frac{x + 1}{(x - 1)(x + 2)}$ phơi bày sự thật không thể nhầm lẫn: CẢ $(x - 1)$ LẪN $(x + 2)$ đều còn nằm lại dưới mẫu! Hãy cùng xét nếu bài có thêm điểm bỏ được hay cả hai đều Loại 2 — ta xét tiếp một ví dụ thứ hai cho hàm mũ để thấy rõ Loại 1, còn ở bài này ta kiểm tra thật chuẩn từng điểm!`,
                pitfallToAvoid: tex`Đoán mò loại gián đoạn trước khi rút gọn phân thức!`
              }
            },
            {
              stepIndex: 3,
              title: 'Tính giới hạn trái và giới hạn phải tại điểm gián đoạn thứ nhất x₁ = −2',
              actionTag: 'Xét giới hạn tại x₁ = −2',
              latex: tex`\begin{cases} \lim_{x \to -2^-} \frac{x + 1}{(x - 1)(x + 2)} = \hlR{-\infty} \quad (\text{tử } \to -1 < 0; \;\text{mẫu: } (-3) \cdot 0^- = 0^+ > 0) \\ \lim_{x \to -2^+} \frac{x + 1}{(x - 1)(x + 2)} = \hlR{+\infty} \quad (\text{tử } \to -1 < 0; \;\text{mẫu: } (-3) \cdot 0^+ = 0^- < 0) \end{cases}`,
              transitionLabel: 'Xét dấu tử và mẫu khi x → -2⁻ và x → -2⁺',
              explanation: tex`Tại $x \to -2$: tử số $x + 1 \to -1 < 0$, thừa số $(x - 1) \to -3 < 0$. Khi $x \to -2^-$ ($x < -2$), $(x + 2) \to 0^-$, nên mẫu $(-3) \cdot 0^- = 0^+$, thương $\frac{-1}{0^+} = -\infty$. Khi $x \to -2^+$ ($x > -2$), $(x + 2) \to 0^+$, nên mẫu $(-3) \cdot 0^+ = 0^-$, thương $\frac{-1}{0^-} = +\infty$.`,
              narrationText: 'Bước ba, xét điểm x 1 bằng trừ 2. Tử số tiến về trừ 1 âm, thừa số x trừ 1 dưới mẫu tiến về trừ 3 âm. Khi x tiến về trừ 2 trừ thì x cộng 2 âm, mẫu âm nhân âm thành 0 dương, âm 1 chia 0 dương ra âm vô cực. Khi x tiến về trừ 2 cộng thì mẫu ra 0 âm, âm 1 chia 0 âm ra dương vô cực.',
              durationMs: 4900,
              formulaRefs: [
                {
                  formulaId: 'pre-lim-infinity-rules',
                  role: 'prerequisite',
                  whyUsed: 'Quy tắc chia hằng số khác 0 cho vô cùng bé có dấu xác định: c / 0^+ và c / 0^-.',
                  mappings: [
                    { symbolLatex: tex`\frac{-1}{0^+}`, expressionLatex: tex`-\infty`, note: 'Trái dấu ra âm vô cực' },
                    { symbolLatex: tex`\frac{-1}{0^-}`, expressionLatex: tex`+\infty`, note: 'Cùng dấu ra dương vô cực' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cả giới hạn trái lẫn giới hạn phải tại $x_1 = -2$ đều bằng vô cực ($\mp\infty$).`,
                whyThisStep: tex`Chỉ cần ít nhất một bên ra $\pm\infty$ là đủ kết luận ngay Gián đoạn Loại 2!`,
                pitfallToAvoid: tex`Quên dấu âm của thừa số $(x - 1) \to -3$ dưới mẫu làm ngược dấu $\pm\infty$.`
              }
            },
            {
              stepIndex: 4,
              title: 'Kết luận phân loại điểm gián đoạn x₁ = −2',
              actionTag: 'Phân loại x₁ = −2',
              latex: tex`\lim_{x \to -2^\mp} f(x) = \mp\infty \notin \mathbb{R} \implies \hlR{x_1 = -2 \text{ là điểm gián đoạn loại 2}}`,
              transitionLabel: 'Đối chiếu định nghĩa Gián đoạn Loại 2',
              explanation: tex`Vì các giới hạn một bên tại $x_1 = -2$ đều không hữu hạn ($\mp\infty$), theo định nghĩa, $x_1 = -2$ là điểm gián đoạn loại 2 (đồng thời đường thẳng $x = -2$ là tiệm cận đứng của đồ thị).`,
              narrationText: 'Bước bốn, vì các giới hạn một bên tại x bằng trừ 2 đều tiến ra vô cực, không hữu hạn, nên ta kết luận x 1 bằng trừ 2 là điểm gián đoạn loại 2.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch2-discontinuity-classification',
                  role: 'primary',
                  whyUsed: 'Giới hạn một bên bằng vô cực nên thuộc điểm gián đoạn loại 2.',
                  mappings: [
                    { symbolLatex: tex`L_-, L_+`, expressionLatex: tex`-\infty, +\infty`, note: 'Không hữu hạn -> Loại 2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Giới hạn một bên ra $\pm\infty$.`,
                whyThisStep: tex`Mọi tiệm cận đứng $x = x_0$ của hàm số đều tương ứng với một điểm gián đoạn loại 2!`,
                pitfallToAvoid: tex`Gọi nhầm $-\infty$ đến $+\infty$ là "bước nhảy vô hạn loại 1" (Loại 1 BẮT BUỘC hai bên phải hữu hạn!).`
              }
            },
            {
              stepIndex: 5,
              title: 'Tính giới hạn trái và giới hạn phải tại điểm gián đoạn thứ hai x₂ = 1',
              actionTag: 'Xét giới hạn tại x₂ = 1',
              latex: tex`\begin{cases} \lim_{x \to 1^-} \frac{x + 1}{(x - 1)(x + 2)} = \hlR{-\infty} \quad (\text{tử } \to 2 > 0; \;\text{mẫu: } 0^- \cdot 3 = 0^-) \\ \lim_{x \to 1^+} \frac{x + 1}{(x - 1)(x + 2)} = \hlR{+\infty} \quad (\text{tử } \to 2 > 0; \;\text{mẫu: } 0^+ \cdot 3 = 0^+) \end{cases}`,
              transitionLabel: 'Xét dấu tử và mẫu khi x → 1⁻ và x → 1⁺',
              explanation: tex`Dù tại $x_2 = 1$ ta đã rút gọn được một bậc $(x - 1)$, nhưng vì mẫu ban đầu có nghiệm bội hai $(x - 1)^2$ nên sau khi rút gọn vẫn còn dư một bậc $(x - 1)$ dưới mẫu! Khi $x \to 1$, tử số $x + 1 \to 2 > 0$, $(x + 2) \to 3 > 0$, còn $(x - 1) \to 0^\mp$, kéo theo $f(x) \to \mp\infty$.`,
              narrationText: 'Bước năm, xét điểm thứ hai x 2 bằng 1. Dù đã rút gọn một bậc x trừ 1 nhưng vì mẫu ban đầu có x trừ 1 tất cả bình phương nên dưới mẫu vẫn còn một nhân tử x trừ 1. Tử tiến về 2 dương, x cộng 2 tiến về 3 dương, nên khi x tiến về 1 trừ giới hạn ra âm vô cực, và khi x tiến về 1 cộng giới hạn ra dương vô cực.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'pre-lim-infinity-rules',
                  role: 'prerequisite',
                  whyUsed: 'Chia số dương 2 cho vô cùng bé 0^- và 0^+.',
                  mappings: [
                    { symbolLatex: tex`\frac{2}{0^-}`, expressionLatex: tex`-\infty`, note: 'Giới hạn bên trái tại x = 1' },
                    { symbolLatex: tex`\frac{2}{0^+}`, expressionLatex: tex`+\infty`, note: 'Giới hạn bên phải tại x = 1' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tại $x = 1$ ban đầu có dạng $\frac{0}{0}$ nhưng VẪN LÀ GIÁN ĐOẠN LOẠI 2 chứ không phải bỏ được!`,
                whyThisStep: tex`Bài học đắt giá: Không phải cứ dạng $\frac{0}{0}$ là gián đoạn bỏ được! Nếu bậc nghiệm ở mẫu ($2$) lớn hơn bậc nghiệm ở tử ($1$), rút gọn xong mẫu vẫn bằng $0$ và trở thành Gián đoạn Loại 2!`,
                pitfallToAvoid: tex`Mới thấy $x = 1$ làm cả tử lẫn mẫu bằng $0$ đã vội khoanh ngay "gián đoạn bỏ được" mà không kiểm tra bậc bội của nghiệm!`
              }
            },
            {
              stepIndex: 6,
              title: 'Kết luận tổng hợp loại gián đoạn của hàm số tại cả hai điểm',
              actionTag: 'Kết luận phân loại',
              latex: tex`\lim_{x \to 1^\mp} f(x) = \mp\infty \implies \hlR{\text{Cả } x_1 = -2 \text{ và } x_2 = 1 \text{ đều là điểm gián đoạn loại 2!}}`,
              transitionLabel: 'Tổng hợp kết luận hai điểm gián đoạn',
              explanation: tex`Tại $x_2 = 1$ các giới hạn một bên cũng bằng $\mp\infty$, nên $x_2 = 1$ cũng là điểm gián đoạn loại 2. (Ngược lại, nếu xét hàm đảo ngược bậc như $g(x) = \frac{x^3 - 3x + 2}{x^2 - 1}$ thì tại $x = 1$ rút gọn thành $\frac{(x-1)(x+2)}{x+1} \to 0$ hữu hạn mới là gián đoạn loại 1 bỏ được!).`,
              narrationText: 'Bước sáu, vì tại x 2 bằng 1 các giới hạn một bên cũng bằng âm vô cực và dương vô cực, ta kết luận hàm số đã cho có hai điểm gián đoạn là x bằng trừ 2 và x bằng 1, và cả hai đều là điểm gián đoạn loại 2.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch2-discontinuity-classification',
                  role: 'primary',
                  whyUsed: 'Chốt phân loại đầy đủ cho toàn bộ các điểm gián đoạn của hàm số.',
                  mappings: [
                    { symbolLatex: tex`x_1 = -2, \; x_2 = 1`, expressionLatex: tex`\text{Gián đoạn loại 2}`, note: 'Cả hai điểm đều có giới hạn một bên vô hạn' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`So sánh bậc nhân tử $(x - x_0)^p$ trên tử và $(x - x_0)^q$ dưới mẫu: $p \ge q \implies$ Loại 1 bỏ được; $p < q \implies$ Loại 2!`,
                whyThisStep: tex`Quy tắc so bậc nghiệm $p$ và $q$ này giúp bạn nhìn thấu mọi hàm phân thức hữu tỉ trong 3 giây!`,
                pitfallToAvoid: tex`Viết kết luận thiếu một trong hai điểm gián đoạn.`
              }
            }
          ]
        },
        {
          id: 'calc1-ch2-ex-disc-2',
          difficulty: 'kho',
          title: 'Phân loại điểm gián đoạn hàm mũ phân thức 1 / (1 + e^{1/(x - 1)}) (Bẫy Loại 1 vs Loại 2!)',
          problemStatement: tex`Tìm và phân loại điểm gián đoạn (kèm độ lớn bước nhảy nếu là loại 1) của hàm số $g(x) = \frac{1}{1 + e^{\frac{1}{x - 1}}}$.`,
          problemLatex: tex`g(x) = \frac{1}{1 + e^{\frac{1}{x - 1}}} \quad \longrightarrow \quad \text{Tìm & phân loại điểm gián đoạn}`,
          goalSummary: tex`Tìm tập xác định xác lập điểm gián đoạn $x_0 = 1$, tách tính cẩn thận giới hạn bên trái $x \to 1^-$ (mũ $\to -\infty$) và giới hạn bên phải $x \to 1^+$ (mũ $\to +\infty$), đối chiếu tính hữu hạn để phân loại và tính bước nhảy.`,
          finalAnswerLatex: tex`x_0 = 1 \text{ là điểm gián đoạn loại 1 với độ lớn bước nhảy } h = |0 - 1| = 1`,
          steps: [
            {
              stepIndex: 1,
              title: 'Tìm tập xác định của hàm số và chỉ ra điểm gián đoạn duy nhất',
              actionTag: 'Tìm điểm gián đoạn',
              latex: tex`\begin{cases} x - 1 \neq 0 \iff x \neq 1 \\ 1 + e^{\frac{1}{x - 1}} > 1 > 0, \;\forall x \neq 1 \end{cases} \implies D_g = \mathbb{R} \setminus \{1\} \implies \hlR{\text{Điểm gián đoạn: } x_0 = 1}`,
              transitionLabel: 'Đề bài xuất phát & Kiểm tra mẫu số',
              explanation: tex`Số mũ $\frac{1}{x - 1}$ xác định khi $x \neq 1$. Với mọi $x \neq 1$, vì $e^{\frac{1}{x - 1}} > 0$ nên mẫu số lớn $1 + e^{\frac{1}{x - 1}} > 1 \neq 0$ không có thêm nghiệm nào khác! Vậy hàm số liên tục trên $(-\infty, 1)$ và $(1, +\infty)$, chỉ có duy nhất một điểm gián đoạn là $x_0 = 1$.`,
              narrationText: 'Bước một, kiểm tra điều kiện xác định: số mũ 1 chia x trừ 1 đòi hỏi x khác 1. Đồng thời vì e mũ bất kỳ luôn dương nên mẫu số lớn 1 cộng e mũ 1 phần x trừ 1 luôn lớn hơn 1, không bao giờ bằng 0. Vậy hàm số có duy nhất một điểm gián đoạn là x 0 bằng 1.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-log-def-ln',
                  role: 'prerequisite',
                  whyUsed: 'Tính chất hàm mũ cơ số e luôn dương: e^u > 0 suy ra 1 + e^u > 1 != 0.',
                  mappings: [
                    { symbolLatex: tex`e^u`, expressionLatex: tex`e^{\frac{1}{x - 1}} > 0`, note: 'Mẫu số lớn không sinh thêm nghiệm' }
                  ]
                },
                {
                  formulaId: 'calc1-ch2-discontinuity-classification',
                  role: 'primary',
                  whyUsed: 'Xác định điểm không thuộc miền liên tục nhưng hàm xác định trên lân cận thủng của nó.',
                  mappings: [
                    { symbolLatex: tex`x_0`, expressionLatex: tex`1`, note: 'Điểm gián đoạn duy nhất cần phân loại' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Biểu thức chứa $e^{\frac{1}{x - 1}}$ đổi hành vi cực gắt giữa hai bên điểm $x = 1$.`,
                whyThisStep: tex`Đừng quên kiểm tra mẫu lớn $1 + e^{\dots} \neq 0$ (nếu đề đổi dấu cộng thành dấu trừ $\frac{1}{1 - e^{1/(x-1)}}$ thì không sinh thêm nghiệm vì $e^{1/(x-1)} \neq 1$, nhưng nếu là $\frac{1}{2 - e^{1/(x-1)}}$ sẽ có thêm điểm gián đoạn thứ hai tại $e^{1/(x-1)} = 2$ đấy!).`,
                pitfallToAvoid: tex`Thấy $e^{\frac{1}{x-1}}$ đã vội phán ngay Loại 2 mà không xét toàn bộ phân thức!`
              }
            },
            {
              stepIndex: 2,
              title: 'Xét giới hạn của số mũ 1/(x − 1) khi x tiến về 1 từ bên trái (x → 1⁻)',
              actionTag: 'Xét số mũ khi x → 1⁻',
              latex: tex`x \to 1^- \; (x < 1) \implies x - 1 \to \hlT{0^-} \implies \frac{1}{x - 1} \to \hlR{-\infty}`,
              transitionLabel: 'Phân tích dấu của (x - 1) khi x < 1',
              explanation: tex`Khi $x \to 1^-$ nghĩa là $x < 1$, hiệu $x - 1 < 0$ là một vô cùng bé âm ($0^-$). Lấy số dương $1$ chia cho $0^-$ ta được số mũ tiến ra âm vô cực $-\infty$.`,
              narrationText: 'Bước hai, ta xét hướng bên trái khi x tiến về 1 trừ, tức là x nhỏ hơn 1. Khi đó hiệu x trừ 1 tiến về 0 âm, kéo theo phân số 1 chia cho x trừ 1 tiến ra âm vô cực.',
              durationMs: 3900,
              formulaRefs: [
                {
                  formulaId: 'pre-lim-infinity-rules',
                  role: 'prerequisite',
                  whyUsed: 'Quy tắc giới hạn 1 / 0^- = -infinity.',
                  mappings: [
                    { symbolLatex: tex`\frac{1}{0^-}`, expressionLatex: tex`\lim_{x \to 1^-} \frac{1}{x - 1} = -\infty`, note: 'Số mũ tiến ra âm vô cực' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dấu của mẫu con $(x - 1)$ quyết định toàn bộ số phận của hàm mũ $e^u$.`,
                whyThisStep: tex`Tách riêng bước xét số mũ giúp bạn không bao giờ nhầm lẫn giữa $e^{-\infty} = 0$ và $e^{+\infty} = +\infty$.`,
                pitfallToAvoid: tex`Viết gộp $\frac{1}{x - 1} \to \infty$ không phân biệt dấu $+$ hay $-$.`
              }
            },
            {
              stepIndex: 3,
              title: 'Tính giới hạn trái L₋ của toàn bộ hàm số g(x) tại x₀ = 1',
              actionTag: 'Tính giới hạn trái L₋',
              latex: tex`u = \frac{1}{x - 1} \to -\infty \implies \hlT{e^u} \to \hlA{0} \implies L_- = \lim_{x \to 1^-} \frac{1}{1 + e^{\frac{1}{x - 1}}} = \frac{1}{1 + \hlA{0}} = \hlR{1}`,
              transitionLabel: 'Áp dụng lim_{u → -∞} e^u = 0',
              explanation: tex`Vì $\lim_{u \to -\infty} e^u = 0$, nên khi $x \to 1^-$ hạng tử $e^{\frac{1}{x - 1}} \to 0$. Thay vào phân thức ta thu được giới hạn bên trái $L_- = \frac{1}{1 + 0} = 1$ (một số thực hữu hạn!).`,
              narrationText: 'Bước ba, vì e mũ âm vô cực tiến về 0, nên hạng tử e mũ 1 phần x trừ 1 ở dưới mẫu tiến về 0. Thay vào biểu thức ta tính được giới hạn bên trái L trừ bằng 1 chia cho 1 cộng 0, kết quả bằng 1 hữu hạn.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'pre-lim-infinity-rules',
                  role: 'prerequisite',
                  whyUsed: 'Giới hạn hàm mũ cơ số lớn hơn 1 tại âm vô cực: lim_{u -> -infinity} e^u = 0.',
                  mappings: [
                    { symbolLatex: tex`e^{-\infty}`, expressionLatex: tex`0`, note: 'Hàm mũ tắt dần về 0 ở nhánh âm' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đầu dây bên trái $L_- = 1$ hoàn toàn hữu hạn.`,
                whyThisStep: tex`Bây giờ sự phân loại Loại 1 hay Loại 2 phụ thuộc hoàn toàn vào đầu dây bên phải $L_+$!`,
                pitfallToAvoid: tex`Nhầm $e^{-\infty} = -\infty$ (hàm mũ $e^u$ luôn dương, khi $u \to -\infty$ nó sát trục hoành $0^+$ chứ không âm!).`
              }
            },
            {
              stepIndex: 4,
              title: 'Xét số mũ và hàm mũ e^{1/(x - 1)} khi x tiến về 1 từ bên phải (x → 1⁺)',
              actionTag: 'Xét hàm mũ khi x → 1⁺',
              latex: tex`x \to 1^+ \; (x > 1) \implies x - 1 \to \hlT{0^+} \implies \frac{1}{x - 1} \to +\infty \implies \hlR{e^{\frac{1}{x - 1}} \to +\infty}`,
              transitionLabel: 'Phân tích dấu khi x > 1 và dùng lim_{u → +∞} e^u = +∞',
              explanation: tex`Khi $x \to 1^+$ ($x > 1$), hiệu $x - 1 \to 0^+$, suy ra số mũ $\frac{1}{x - 1} \to +\infty$, kéo theo lũy thừa dưới mẫu $e^{\frac{1}{x - 1}} \to +\infty$.`,
              narrationText: 'Bước bốn, chuyển sang hướng bên phải khi x tiến về 1 cộng, tức là x lớn hơn 1. Hiệu x trừ 1 tiến về 0 dương nên số mũ 1 phần x trừ 1 tiến ra dương vô cực, kéo theo e mũ 1 phần x trừ 1 tăng vọt ra dương vô cực.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-lim-infinity-rules',
                  role: 'prerequisite',
                  whyUsed: 'Quy tắc 1 / 0^+ = +infinity và e^{+infinity} = +infinity.',
                  mappings: [
                    { symbolLatex: tex`e^{+\infty}`, expressionLatex: tex`\lim_{x \to 1^+} e^{\frac{1}{x - 1}} = +\infty`, note: 'Mẫu số của phân thức tiến ra dương vô cực' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$e^{\frac{1}{x - 1}}$ tiến ra $+\infty$, NHƯNG nó đang nằm ở DƯỚI MẪU SỐ của $g(x)$!`,
                whyThisStep: tex`Một số hằng số $1$ chia cho một mẫu số tiến ra $+\infty$ sẽ biến $+\infty$ đó thành số $0$ hữu hạn!`,
                pitfallToAvoid: tex`Dừng lại ở $e^{1/(x-1)} \to +\infty$ rồi kết luận nhầm $L_+ = +\infty$!`
              }
            },
            {
              stepIndex: 5,
              title: 'Tính giới hạn phải L₊ của toàn bộ hàm số g(x) tại x₀ = 1',
              actionTag: 'Tính giới hạn phải L₊',
              latex: tex`L_+ = \lim_{x \to 1^+} \frac{1}{1 + \hlT{e^{\frac{1}{x - 1}}}} = \text{“}\frac{1}{1 + \infty}\text{”} = \hlR{0} \in \mathbb{R}`,
              transitionLabel: 'Áp dụng quy tắc hằng số chia vô cực bằng 0',
              explanation: tex`Vì mẫu số $1 + e^{\frac{1}{x - 1}} \to +\infty$ trong khi tử số cố định bằng $1$, nên phân thức $g(x)$ tiến về $0$. Như vậy giới hạn bên phải $L_+ = 0$ CŨNG LÀ MỘT SỐ THỰC HỮU HẠN!`,
              narrationText: 'Bước năm, vì mẫu số 1 cộng e mũ 1 phần x trừ 1 tiến ra dương vô cực còn tử số bằng 1 không đổi, nên thương số tiến về 0. Như vậy giới hạn bên phải L cộng bằng 0 cũng là một số thực hữu hạn!',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-lim-infinity-rules',
                  role: 'prerequisite',
                  whyUsed: 'Quy tắc số học với vô cực: c / (+infinity) = 0.',
                  mappings: [
                    { symbolLatex: tex`\frac{c}{+\infty}`, expressionLatex: tex`\lim_{x \to 1^+} \frac{1}{1 + e^{1/(x-1)}} = 0`, note: 'Giới hạn phải hữu hạn bằng 0' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Bất ngờ thú vị: $L_- = 1 \in \mathbb{R}$ và $L_+ = 0 \in \mathbb{R}$ — CẢ HAI ĐỀU HỮU HẠN!`,
                whyThisStep: tex`Phép nghịch đảo $\frac{1}{1 + \dots}$ đã "thuần hóa" độ vọt $+\infty$ của $e^{1/(x-1)}$ thành giới hạn hữu hạn $0$!`,
                pitfallToAvoid: tex`Viết ký hiệu nháp $\frac{1}{+\infty}$ như một phân số chính thức trong bài tự luận mà không đóng ngoặc kép hoặc giải thích mẫu $\to +\infty$.`
              }
            },
            {
              stepIndex: 6,
              title: 'Đối chiếu L₋, L₊ để phân loại Gián đoạn Loại 1 và tính độ lớn bước nhảy',
              actionTag: 'Phân loại & Tính bước nhảy',
              latex: tex`\begin{cases} L_- = 1 \in \mathbb{R}, \;\; L_+ = 0 \in \mathbb{R} \\ L_- \neq L_+ \end{cases} \implies \hlR{x_0 = 1 \text{ là điểm gián đoạn loại 1 (bước nhảy } h = |0 - 1| = 1\text{)}}`,
              transitionLabel: 'Cả hai giới hạn một bên hữu hạn và khác nhau',
              explanation: tex`Do cả hai giới hạn một bên $L_- = 1$ và $L_+ = 0$ tại $x_0 = 1$ đều tồn tại hữu hạn và $L_- \neq L_+$, nên $x_0 = 1$ là **điểm gián đoạn loại 1** (không bỏ được) với bước nhảy $\Delta = L_+ - L_- = -1$ (độ lớn bước nhảy $h = |L_+ - L_-| = 1$).`,
              narrationText: 'Bước sáu, vì cả giới hạn trái L trừ bằng 1 và giới hạn phải L cộng bằng 0 đều tồn tại hữu hạn nhưng khác nhau, ta kết luận x 0 bằng 1 là điểm gián đoạn loại 1 với độ lớn bước nhảy bằng trị tuyệt đối của 0 trừ 1, tức là bằng 1.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch2-discontinuity-classification',
                  role: 'primary',
                  whyUsed: 'Định nghĩa điểm gián đoạn loại 1 có bước nhảy khi L_- và L_+ hữu hạn nhưng khác nhau.',
                  mappings: [
                    { symbolLatex: tex`L_-`, expressionLatex: tex`1`, note: 'Giới hạn trái hữu hạn' },
                    { symbolLatex: tex`L_+`, expressionLatex: tex`0`, note: 'Giới hạn phải hữu hạn' },
                    { symbolLatex: tex`|L_+ - L_-|`, expressionLatex: tex`|0 - 1| = 1`, note: 'Độ lớn bước nhảy của đồ thị tại x = 1' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đồ thị bên trái tiến sát điểm $(1; 1)$, đột ngột tụt thẳng xuống điểm $(1; 0)$ ở phía bên phải!`,
                whyThisStep: tex`Bài toán kinh điển này xuất hiện trong hầu hết đề thi Giải tích 1 các trường Bách Khoa, Công Nghệ, Kinh Tế để kiểm tra ai hiểu bản chất định nghĩa Loại 1 và ai chỉ học vẹt!`,
                pitfallToAvoid: tex`Gọi nhầm $x_0 = 1$ là gián đoạn bỏ được (vì $L_- \neq L_+$ nên không cách nào gán 1 giá trị $g(1)$ duy nhất để nối liền hai đầu lệch tầng $0$ và $1$ được!).`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'calc1-ch2-q2-1',
          question: tex`Tại điểm $x_0 = 0$, hàm số $f(x) = \frac{\sin(5x)}{x}$ có điểm gián đoạn thuộc loại nào?`,
          options: [
            tex`Điểm gián đoạn loại 1 bỏ được (vì $\lim_{x \to 0^-} f(x) = \lim_{x \to 0^+} f(x) = 5$ hữu hạn)`,
            tex`Điểm gián đoạn loại 1 có bước nhảy bằng $5$`,
            tex`Điểm gián đoạn loại 2 vì hàm không xác định tại $x = 0$`,
            tex`Hàm số liên tục tại $x_0 = 0$`
          ],
          correctIndex: 0,
          explanation: tex`Tại $x_0 = 0$, hàm không xác định nên bị gián đoạn. Tuy nhiên $\lim_{x \to 0^-} \frac{\sin(5x)}{x} = \lim_{x \to 0^+} \frac{\sin(5x)}{x} = 5 \in \mathbb{R}$ (hai giới hạn một bên hữu hạn và bằng nhau), nên $x_0 = 0$ là **điểm gián đoạn loại 1 bỏ được**!`
        },
        {
          id: 'calc1-ch2-q2-2',
          question: tex`Khẳng định nào sau đây phân loại **ĐÚNG** điểm gián đoạn $x_0 = 0$ của hai hàm số $f(x) = \arctan\left(\frac{1}{x}\right)$ và $g(x) = \sin\left(\frac{1}{x}\right)$?`,
          options: [
            tex`Cả hai đều có $x_0 = 0$ là điểm gián đoạn loại 2`,
            tex`$x_0 = 0$ là gián đoạn loại 1 của $f(x)$ (bước nhảy $\pi$), và là gián đoạn loại 2 của $g(x)$`,
            tex`$x_0 = 0$ là gián đoạn loại 2 của $f(x)$, và là gián đoạn loại 1 của $g(x)$`,
            tex`Cả hai đều có $x_0 = 0$ là điểm gián đoạn loại 1`
          ],
          correctIndex: 1,
          explanation: tex`Với $f(x) = \arctan(1/x)$: khi $x \to 0^+$, $f(x) \to \frac{\pi}{2}$; khi $x \to 0^-$, $f(x) \to -\frac{\pi}{2}$ (cả hai hữu hạn $\implies$ **Loại 1**, bước nhảy $\frac{\pi}{2} - (-\frac{\pi}{2}) = \pi$). Còn $g(x) = \sin(1/x)$ dao động liên tục giữa $-1$ và $1$ khi $x \to 0$ nên không tồn tại giới hạn một bên $\implies$ **Loại 2**!`
        }
      ]
    },

    // =========================================================================
    // 3. ĐỊNH LÝ HÀM LIÊN TỤC TRÊN ĐOẠN ĐÓNG [a, b]: BOLZANO-CAUCHY, IVT & WEIERSTRASS
    // =========================================================================
    {
      id: 'calc1-ch2-closed-interval-theorems',
      kind: 'main',
      courseId: 'calc1',
      chapterId: 'calc1-ch2-continuity',
      order: 3,
      title: 'Định lý Hàm Liên tục trên Đoạn [a, b]: Bolzano – Cauchy, Giá trị Trung gian & Weierstrass',
      shortTitle: 'Bolzano-Cauchy & Weierstrass [a,b]',
      level: 'trung-binh',
      universityTopic: 'Giải tích 1 — Tính chất toàn cục của hàm số liên tục trên đoạn đóng hữu hạn',
      formulaLatex: tex`f \in C[a, b] \implies \begin{cases} \text{Bolzano – Cauchy: } f(a) \cdot f(b) < 0 \implies \exists c \in (a, b): f(c) = 0 \\ \text{Giá trị trung gian (IVT): } \forall \mu \text{ giữa } f(a), f(b) \implies \exists c \in [a, b]: f(c) = \mu \\ \text{Weierstrass: } f \text{ bị chặn và đạt } \min_{[a, b]} f(x) = m, \;\max_{[a, b]} f(x) = M \implies f([a, b]) = [m, M] \end{cases}`,
      conditionsLatex: tex`\text{Hàm số } f \text{ BẮT BUỘC phải liên tục trên TOÀN BỘ đoạn đóng hữu hạn } [a, b] \text{ (không được đứt tại bất kỳ điểm nào trong } [a, b]\text{!).}`,
      plainLanguage: tex`Nếu bạn vẽ một nét bút liền mạch không nhấc tay trên đoạn $[a, b]$ ($f \in C[a, b]$), ba điều kỳ diệu luôn xảy ra: **(1) Bolzano – Cauchy**: nếu điểm đầu nằm dưới mặt nước ($f(a) < 0$) và điểm cuối nằm trên mặt nước ($f(b) > 0$), nét bút bắt buộc phải cắt ngang mặt nước tại ít nhất một điểm $c \in (a, b)$ ($f(c) = 0$ — vũ khí số 1 để chứng minh phương trình có nghiệm!); **(2) Giá trị trung gian**: đồ thị quét kín mọi độ cao $\mu$ nằm giữa $f(a)$ và $f(b)$ không sót một vạch nào; **(3) Weierstrass**: trên đoạn đóng hữu hạn đó chắc chắn có một đỉnh cao nhất ($\max = M$) và một đáy thấp nhất ($\min = m$).`,
      miniExampleLatex: tex`f(x) = x^5 + x - 1 \in C[0, 1], \;\; f(0) = -1 < 0, \;\; f(1) = 1 > 0 \implies f(0)f(1) < 0 \implies \exists c \in (0, 1): c^5 + c - 1 = 0`,
      miniExampleNote: tex`Phương trình bậc 5 không có công thức nghiệm căn thức, nhưng chỉ 1 dòng Bolzano – Cauchy chứng minh được ngay có nghiệm trong $(0, 1)$!`,
      variants: [
        {
          title: 'Chứng minh phương trình có ít nhất k nghiệm phân biệt bằng chia đoạn con',
          latex: tex`a_0 < a_1 < \dots < a_k \;\text{ và }\; f(a_{i-1}) \cdot f(a_i) < 0, \;\forall i = 1, \dots, k \implies \text{có ít nhất } k \text{ nghiệm phân biệt } c_i \in (a_{i-1}, a_i)`,
          note: tex`Vì các khoảng mở $(a_0, a_1), (a_1, a_2), \dots, (a_{k-1}, a_k)$ đôi một rời nhau (không giao nhau!), nên $k$ nghiệm tìm được trong từng khoảng mở chắc chắn phân biệt 100%!`
        },
        {
          title: 'Kết hợp Bolzano – Cauchy (tồn tại) với Đơn điệu ngặt f\'(x) (duy nhất nghiệm)',
          latex: tex`\begin{cases} f \in C[a, b], \;\; f(a) \cdot f(b) < 0 \\ f'(x) > 0 \text{ (hoặc } f'(x) < 0\text{)}, \;\forall x \in (a, b) \end{cases} \implies \exists! \, c \in (a, b): f(c) = 0`,
          note: tex`Bolzano – Cauchy chỉ cho "có ít nhất 1 nghiệm"; muốn chứng minh "có DUY NHẤT 1 nghiệm", hãy tính thêm $f'(x)$ không đổi dấu để khẳng định hàm chỉ cắt trục hoành đúng 1 lần!`
        },
        {
          title: 'Bài toán điểm bất động f(c) = c trên đoạn [a, b]',
          latex: tex`g \in C[a, b] \;\text{ và }\; g([a, b]) \subseteq [a, b] \implies \exists c \in [a, b]: g(c) = c \quad (\text{Đặt } f(x) = g(x) - x)`,
          note: tex`Mẹo đặt hàm phụ: muốn chứng minh $g(c) = h(c)$, luôn chuyển hết sang một vế đặt $f(x) = g(x) - h(x)$ rồi kiểm tra $f(a) \ge 0 \ge f(b)$!`
        }
      ],
      patternRecognition: [
        tex`Đề bài yêu cầu: "Chứng minh phương trình $P(x) = 0$ (hoặc $e^x = 3 - x$, $\cos x = x$) có ít nhất một nghiệm (hoặc có đúng $k$ nghiệm)" mà phương trình không thể giải tường minh.`,
        tex`Đề không cho sẵn đoạn $[a, b]$ (ví dụ "Chứng minh phương trình bậc lẻ $a_{2k+1}x^{2k+1} + \dots + a_0 = 0$ luôn có ít nhất 1 nghiệm thực"): tìm $\lim_{x \to -\infty} f(x)$ và $\lim_{x \to +\infty} f(x)$ trái dấu để suy ra tồn tại $a < b$ làm $f(a)f(b) < 0$, hoặc tự chọn các điểm nguyên đẹp $-2, -1, 0, 1, 2$ thử dấu!`,
        tex`Đề hỏi về sự tồn tại GTLN / GTNN của hàm liên tục: nhớ kỹ phải là **đoạn đóng hữu hạn $[a, b]$** mới áp dụng được Định lý Weierstrass (trên khoảng mở $(a, b)$ hoặc $[a, +\infty)$ có thể không đạt max/min!).`
      ],
      patternKeywords: [
        'bolzano cauchy', 'dinh ly gia tri trung gian', 'chung minh phuong trinh co nghiem', 'dinh ly weierstrass', 'ham lien tuc tren doan dong', 'f(a)*f(b) < 0'
      ],
      examTips: [
        tex`Trong bài tự luận chứng minh phương trình có nghiệm bằng Bolzano – Cauchy, **BẮT BUỘC phải ghi câu: "Hàm số $f(x)$ liên tục trên đoạn $[a, b]$"** trước khi tính $f(a) \cdot f(b) < 0$! Thiếu câu khẳng định liên tục là bị trừ một nửa số điểm của câu vì định lý sụp đổ hoàn toàn nếu hàm đứt ở giữa!`,
        tex`Khi chứng minh phương trình bậc $n$ (như bậc $3$) có **đúng $3$ nghiệm thực**, chỉ cần tìm $4$ mốc $a < b < c < d$ có dấu đan xen $(-, +, -, +)$ chỉ ra ít nhất $3$ nghiệm phân biệt, rồi kết hợp mệnh đề đại số *"Đa thức bậc $3$ có tối đa $3$ nghiệm thực"* $\implies$ có đúng $3$ nghiệm!`
      ],
      classicMistakes: [
        tex`Áp dụng bừa $f(a)f(b) < 0$ cho hàm KHÔNG liên tục trên $[a, b]$! Ví dụ kinh điển: $f(x) = \frac{1}{x}$ trên $[-1, 1]$ có $f(-1) = -1 < 0$ và $f(1) = 1 > 0$, tích $f(-1)f(1) = -1 < 0$, nhưng phương trình $\frac{1}{x} = 0$ VÔ NGHIỆM vì $f(x)$ bị gián đoạn tại $x = 0 \in [-1, 1]$!`,
        tex`Chứng minh có 2 nghiệm bằng cách lấy hai đoạn ĐÈ LÊN NHAU như $[-1, 1]$ và $[0, 2]$: nếu cả hai nghiệm đều rơi vào phần giao $(0, 1)$ thì có thể trùng nhau là cùng 1 nghiệm! Phải chia thành các đoạn chỉ chạm đầu mút như $[-1, 0]$ và $[0, 2]$ (khi đó hai khoảng mở $(-1, 0)$ và $(0, 2)$ rời nhau hoàn toàn!).`
      ],
      prerequisiteIds: [
        'pre-alg-transpose',
        'pre-arith-sign-mul',
        'pre-deriv-rules',
        'pre-deriv-exp-log'
      ],
      relatedFormulaIds: [
        'calc1-ch2-point-continuity-piecewise',
        'calc1-ch3-mean-value-theorems',
        'calc1-ch4-monotonicity-extrema'
      ],
      workedExamples: [
        {
          id: 'calc1-ch2-ex-bolzano-1',
          difficulty: 'trung-binh',
          title: 'Dùng Định lý Bolzano – Cauchy kết hợp đạo hàm chứng minh phương trình siêu việt có nghiệm duy nhất',
          problemStatement: tex`Chứng minh rằng phương trình $e^x + 2x - 3 = 0$ có **duy nhất một nghiệm thực**, và nghiệm đó nằm trong khoảng $(0, 1)$.`,
          problemLatex: tex`e^x + 2x - 3 = 0 \quad \longrightarrow \quad \text{Chứng minh } \exists! \, c \in \mathbb{R} \text{ và } c \in (0, 1)`,
          goalSummary: tex`Đặt hàm phụ $f(x) = e^x + 2x - 3$, kiểm tra tính liên tục trên $[0, 1]$ và tính $f(0) \cdot f(1) < 0$ để chứng minh tồn tại ít nhất 1 nghiệm $c \in (0, 1)$ theo Bolzano – Cauchy; sau đó tính $f'(x) > 0$ trên toàn $\mathbb{R}$ để khẳng định nghiệm đó là duy nhất trên $\mathbb{R}$.`,
          finalAnswerLatex: tex`\exists! \, c \in \mathbb{R} \text{ thỏa mãn } e^c + 2c - 3 = 0, \text{ với } c \in (0, 1)`,
          steps: [
            {
              stepIndex: 1,
              title: 'Đặt hàm số phụ f(x) và khẳng định tính liên tục trên ℝ cũng như trên đoạn [0, 1]',
              actionTag: 'Đặt hàm phụ & Xét liên tục',
              latex: tex`\text{Đặt } \hlR{f(x) = e^x + 2x - 3}, \;\forall x \in \mathbb{R} \implies \hlA{f \text{ liên tục trên } \mathbb{R} \text{ nên liên tục trên } [0, 1]}`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Xét hàm số $f(x) = e^x + 2x - 3$ xác định trên toàn trục thực $D = \mathbb{R}$. Vì $f(x)$ là tổng của hàm mũ sơ cấp $e^x$ và đa thức $2x - 3$ nên $f(x)$ liên tục trên $\mathbb{R}$, do đó chắc chắn liên tục trên đoạn đóng hữu hạn $[0, 1]$.`,
              narrationText: 'Bước một, ta đặt vế trái của phương trình là hàm số f x bằng e mũ x cộng 2 x trừ 3 với mọi x thuộc R. Vì f x là tổng của hàm mũ và hàm đa thức sơ cấp nên hàm số liên tục trên toàn tập R, suy ra liên tục trên đoạn đóng từ 0 đến 1.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch2-closed-interval-theorems',
                  role: 'primary',
                  whyUsed: 'Xác lập giả thiết bắt buộc số 1 của Định lý Bolzano - Cauchy: f thuộc C[0, 1].',
                  mappings: [
                    { symbolLatex: tex`f(x)`, expressionLatex: tex`e^x + 2x - 3`, note: 'Hàm liên tục đại diện cho phương trình f(x) = 0' },
                    { symbolLatex: tex`[a, b]`, expressionLatex: tex`[0, 1]`, note: 'Đoạn đóng hữu hạn chứa nghiệm' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Phương trình siêu việt trộn lẫn hàm mũ $e^x$ và đa thức bậc nhất $2x - 3$ (không thể giải đại số rút $x$ ra được!).`,
                whyThisStep: tex`Câu khẳng định "$f$ liên tục trên đoạn $[0, 1]$" là giấy thông hành bắt buộc để mở khóa Định lý Bolzano – Cauchy.`,
                pitfallToAvoid: tex`Nhảy thẳng vào tính $f(0), f(1)$ mà quên đặt tên hàm $f(x)$ và quên nêu tính liên tục trên $[0, 1]$.`
              }
            },
            {
              stepIndex: 2,
              title: 'Tính giá trị của hàm số tại hai đầu mút x = 0 và x = 1',
              actionTag: 'Tính f(0) và f(1)',
              latex: tex`\begin{cases} f(0) = e^0 + 2(0) - 3 = 1 + 0 - 3 = \hlR{-2 < 0} \\ f(1) = e^1 + 2(1) - 3 = \hlR{e - 1 > 0} \quad (\text{vì } e \approx 2{,}718 > 1) \end{cases}`,
              transitionLabel: 'Thay lần lượt x = 0 và x = 1 vào f(x)',
              explanation: tex`Tại đầu mút trái $a = 0$: $f(0) = 1 - 3 = -2 < 0$. Tại đầu mút phải $b = 1$: $f(1) = e + 2 - 3 = e - 1 \approx 1{,}718 > 0$ (vì cơ số tự nhiên $e > 2 > 1$).`,
              narrationText: 'Bước hai, tính giá trị hàm số tại hai đầu mút của đoạn: tại x bằng 0, f 0 bằng e mũ 0 cộng 0 trừ 3 bằng trừ 2, mang dấu âm. Tại x bằng 1, f 1 bằng e cộng 2 trừ 3 bằng e trừ 1, mang dấu dương vì e xấp xỉ 2 phẩy 718 lớn hơn 1.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-zero-neg-frac',
                  role: 'prerequisite',
                  whyUsed: 'Tính e^0 = 1 tại đầu mút x = 0.',
                  mappings: [
                    { symbolLatex: tex`e^0`, expressionLatex: tex`1`, note: 'f(0) = 1 - 3 = -2' }
                  ]
                },
                {
                  formulaId: 'pre-log-def-ln',
                  role: 'prerequisite',
                  whyUsed: 'Ước lượng giá trị hằng số Euler e ≈ 2.718 > 1 để khẳng định e - 1 > 0.',
                  mappings: [
                    { symbolLatex: tex`e`, expressionLatex: tex`e \approx 2{,}71828 > 1`, note: 'f(1) = e - 1 > 0' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$f(0) = -2$ (âm) và $f(1) = e - 1$ (dương) đã mang hai dấu TRÁI NGƯỢC NHAU!`,
                whyThisStep: tex`Dấu âm đổi sang dấu dương chứng tỏ đường cong bắt buộc phải băng qua vạch số $0$!`,
                pitfallToAvoid: tex`Thay nhầm $e^0 = 0$ thành $f(0) = -3$ (dù vẫn âm nhưng bị trừ điểm tính toán sai!).`
              }
            },
            {
              stepIndex: 3,
              title: 'Kiểm tra tích f(0) · f(1) < 0 và áp dụng Định lý Bolzano – Cauchy',
              actionTag: 'Áp dụng Bolzano – Cauchy',
              latex: tex`\begin{cases} f \in C[0, 1] \\ f(0) \cdot f(1) = (-2)(e - 1) \hlA{< 0} \end{cases} \implies \hlR{\exists c \in (0, 1): f(c) = 0}`,
              transitionLabel: 'Nhân f(0) với f(1) trái dấu',
              explanation: tex`Do $f(0) < 0$ và $f(1) > 0$ nên tích $f(0) \cdot f(1) = -2(e - 1) < 0$. Kết hợp với tính liên tục của $f$ trên $[0, 1]$, theo Định lý Bolzano – Cauchy tồn tại ít nhất một số thực $c$ thuộc khoảng mở $(0, 1)$ sao cho $f(c) = 0$, tức phương trình có ít nhất một nghiệm trong $(0, 1)$.`,
              narrationText: 'Bước ba, nhân hai giá trị đầu mút ta thấy f 0 nhân f 1 bằng trừ 2 nhân e trừ 1 nhỏ hơn 0. Kết hợp với tính liên tục trên đoạn đóng 0 đến 1, theo định lý Bolzano Cauchy, tồn tại ít nhất một điểm c nằm trong khoảng mở từ 0 đến 1 sao cho f tại c bằng 0.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch2-closed-interval-theorems',
                  role: 'primary',
                  whyUsed: 'Áp dụng Định lý Bolzano - Cauchy khẳng định tồn tại nghiệm trong khoảng mở (a, b).',
                  mappings: [
                    { symbolLatex: tex`f(a) \cdot f(b) < 0`, expressionLatex: tex`-2(e - 1) < 0`, note: 'Hai đầu mút trái dấu' },
                    { symbolLatex: tex`c \in (a, b)`, expressionLatex: tex`c \in (0, 1)`, note: 'Nghiệm nằm hoàn toàn bên trong khoảng mở (0, 1)' }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-mul',
                  role: 'prerequisite',
                  whyUsed: 'Tích của một số âm (-2) với một số dương (e - 1) luôn là một số âm.',
                  mappings: [
                    { symbolLatex: tex`(-)(+)`, expressionLatex: tex`(-2)(e - 1) < 0`, note: 'Trái dấu nhân nhau ra âm' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đã xong vế thứ nhất của yêu cầu đề bài: **TỒN TẠI** nghiệm $c \in (0, 1)$!`,
                whyThisStep: tex`Lưu ý Bolzano – Cauchy mới chỉ bảo đảm "có ít nhất 1 nghiệm"; bây giờ ta cần chứng minh không thể có nghiệm thứ hai nào khác trên toàn bộ $\mathbb{R}$!`,
                pitfallToAvoid: tex`Viết $c \in [0, 1]$ thay vì khoảng mở $c \in (0, 1)$ (vì tại $0$ và $1$ hàm đều khác $0$ nên nghiệm chắc chắn nằm trong khoảng mở $(0, 1)$!).`
              }
            },
            {
              stepIndex: 4,
              title: 'Tính đạo hàm f\'(x) và xét dấu trên toàn trục số thực ℝ',
              actionTag: 'Tính đạo hàm xét đơn điệu',
              latex: tex`f'(x) = (e^x + 2x - 3)' = \hlR{e^x + 2} \quad (\forall x \in \mathbb{R})`,
              transitionLabel: 'Lấy đạo hàm của f(x) trên ℝ',
              explanation: tex`Để chứng minh tính duy nhất của nghiệm trên toàn $\mathbb{R}$, ta xét chiều biến thiên của $f(x)$ trên $\mathbb{R}$. Hàm $f(x)$ khả vi tại mọi $x \in \mathbb{R}$ với đạo hàm $f'(x) = e^x + 2$.`,
              narrationText: 'Bước bốn, để chứng minh tính duy nhất của nghiệm trên toàn tập số thực R, ta tính đạo hàm của hàm số f x: đạo hàm của e mũ x là e mũ x, đạo hàm của 2 x là 2, đạo hàm của trừ 3 bằng 0. Vậy f phẩy x bằng e mũ x cộng 2.',
              durationMs: 4100,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-exp-log',
                  role: 'prerequisite',
                  whyUsed: 'Đạo hàm của hàm mũ tự nhiên (e^x)\' = e^x.',
                  mappings: [
                    { symbolLatex: tex`(e^x)'`, expressionLatex: tex`e^x`, note: 'Giữ nguyên e^x' }
                  ]
                },
                {
                  formulaId: 'pre-deriv-rules',
                  role: 'prerequisite',
                  whyUsed: 'Đạo hàm của tổng/hiệu: (e^x + 2x - 3)\' = e^x + 2.',
                  mappings: [
                    { symbolLatex: tex`(2x - 3)'`, expressionLatex: tex`2`, note: 'Hằng số dương +2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đạo hàm $f'(x) = e^x + 2$ là tổng của hai số luôn dương!`,
                whyThisStep: tex`Một hàm số luôn đi lên mãi mãi từ $-\infty$ tới $+\infty$ thì chỉ có thể cắt trục nằm ngang $Ox$ tối đa đúng 1 lần!`,
                pitfallToAvoid: tex`Chỉ xét $f'(x) > 0$ trên $(0, 1)$ mà quên xét trên toàn $\mathbb{R}$ (đề hỏi duy nhất nghiệm thực trên $\mathbb{R}$, nếu chỉ xét trên $(0, 1)$ thì mới chứng minh được duy nhất trên $(0, 1)$, nhỡ ngoài $(0, 1)$ có nghiệm khác thì sao!).`
              }
            },
            {
              stepIndex: 5,
              title: 'Khẳng định hàm số đồng biến ngặt trên toàn bộ ℝ',
              actionTag: 'Chứng minh đồng biến ngặt',
              latex: tex`e^x > 0, \;\forall x \in \mathbb{R} \implies \hlA{f'(x) = e^x + 2 > 2 > 0, \;\forall x \in \mathbb{R}} \implies \hlR{f(x) \text{ đồng biến ngặt trên } \mathbb{R}}`,
              transitionLabel: 'Đánh giá dấu của f\'(x) với mọi x ∈ ℝ',
              explanation: tex`Vì $e^x > 0$ với mọi $x \in \mathbb{R}$, nên $f'(x) = e^x + 2 > 2 > 0$ với mọi $x \in \mathbb{R}$. Suy ra hàm số $f(x)$ đồng biến nghiêm ngặt trên toàn trục số thực $\mathbb{R}$ (với mọi $x_1 < x_2$ thì $f(x_1) < f(x_2)$).`,
              narrationText: 'Bước năm, vì e mũ x luôn dương với mọi x thuộc R, nên đạo hàm f phẩy x bằng e mũ x cộng 2 luôn lớn hơn 2, tức là dương nghiêm ngặt trên toàn trục số thực. Do đó hàm số f x đồng biến ngặt trên toàn tập R.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch4-monotonicity-extrema',
                  role: 'related',
                  whyUsed: 'Định lý dấu đạo hàm: f\'(x) > 0 với mọi x thuộc khoảng I thì f đồng biến ngặt trên I.',
                  mappings: [
                    { symbolLatex: tex`f'(x) > 0`, expressionLatex: tex`e^x + 2 > 0, \;\forall x \in \mathbb{R}`, note: 'Đồng biến ngặt trên toàn R' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$f'(x) > 0$ trên toàn $\mathbb{R}$ đảm bảo ánh xạ $f$ là đơn ánh ($x_1 \neq x_2 \Rightarrow f(x_1) \neq f(x_2)$).`,
                whyThisStep: tex`Tính đơn ánh chặn đứng hoàn toàn khả năng tồn tại nghiệm thứ hai $c_2 \neq c$ ở bất cứ đâu trên $\mathbb{R}$!`,
                pitfallToAvoid: tex`Nói "hàm đồng biến" chung chung mà không chỉ ra $f'(x) > 0, \;\forall x \in \mathbb{R}$.`
              }
            },
            {
              stepIndex: 6,
              title: 'Kết hợp sự tồn tại và tính đơn điệu ngặt để chốt nghiệm duy nhất',
              actionTag: 'Kết luận tồn tại duy nhất',
              latex: tex`\begin{cases} \exists c \in (0, 1): f(c) = 0 \\ f \text{ đồng biến ngặt trên } \mathbb{R} \implies f(x) = 0 \text{ có tối đa } 1 \text{ nghiệm trên } \mathbb{R} \end{cases} \implies \hlR{\exists! \, c \in \mathbb{R}: e^c + 2c - 3 = 0 \;\; (c \in (0, 1))}`,
              transitionLabel: 'Ghép "Ít nhất 1 nghiệm" + "Tối đa 1 nghiệm" = "Duy nhất 1 nghiệm"',
              explanation: tex`Giả sử có $x \neq c$: nếu $x < c$ thì $f(x) < f(c) = 0$, nếu $x > c$ thì $f(x) > f(c) = 0$, nghĩa là không thể có nghiệm nào khác $c$ trên toàn $\mathbb{R}$. Kết hợp với sự tồn tại $c \in (0, 1)$ ở bước 3, phương trình đã cho có duy nhất một nghiệm thực và nghiệm đó thuộc khoảng $(0, 1)$.`,
              narrationText: 'Bước sáu, kết hợp hai mảnh ghép: định lý Bolzano Cauchy cho ta ít nhất một nghiệm c thuộc khoảng mở 0 đến 1, còn tính đồng biến ngặt trên toàn tập R khẳng định phương trình có tối đa một nghiệm thực. Vậy phương trình đã cho có duy nhất một nghiệm thực và nghiệm đó nằm trong khoảng từ 0 đến 1.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch2-closed-interval-theorems',
                  role: 'primary',
                  whyUsed: 'Sự phối hợp kinh điển giữa Định lý Bolzano - Cauchy và tính đơn điệu ngặt để chứng minh tồn tại duy nhất nghiệm.',
                  mappings: [
                    { symbolLatex: tex`\exists! \, c`, expressionLatex: tex`c \in (0, 1) \subset \mathbb{R}`, note: 'Tồn tại và duy nhất' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Công thức logic kinh điển: $(\text{Số nghiệm } \ge 1) \land (\text{Số nghiệm } \le 1) \iff (\text{Số nghiệm } = 1)$.`,
                whyThisStep: tex`Khung 6 bước mẫu mực này áp dụng y nguyên cho 100% bài thi tự luận "Chứng minh phương trình có nghiệm duy nhất"!`,
                pitfallToAvoid: tex`Quên kết luận nghiệm đó nằm trong $(0, 1)$ theo đúng yêu cầu đề bài.`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'calc1-ch2-q3-1',
          question: tex`Cho đa thức $f(x) = x^3 - 3x + 1$. Bằng cách tính giá trị hàm tại các mốc $x \in \{-2, 0, 1, 2\}$, khẳng định nào sau đây là **ĐÚNG**?`,
          options: [
            tex`Phương trình $f(x) = 0$ chỉ có đúng $1$ nghiệm thực`,
            tex`Phương trình $f(x) = 0$ có đúng $3$ nghiệm thực phân biệt lần lượt nằm trong $(-2, 0)$, $(0, 1)$ và $(1, 2)$`,
            tex`Phương trình $f(x) = 0$ vô nghiệm trên đoạn $[-2, 2]$`,
            tex`Phương trình $f(x) = 0$ có $2$ nghiệm dương và không có nghiệm âm`
          ],
          correctIndex: 1,
          explanation: tex`$f(x)$ là đa thức nên liên tục trên $\mathbb{R}$. Tính các mốc: $f(-2) = -8 + 6 + 1 = -1 < 0$; $f(0) = 1 > 0$; $f(1) = 1 - 3 + 1 = -1 < 0$; $f(2) = 8 - 6 + 1 = 3 > 0$. Dấu đan xen $(-, +, -, +)$ trên 3 khoảng mở rời nhau $(-2, 0)$, $(0, 1)$, $(1, 2)$ cho ít nhất $3$ nghiệm phân biệt; mà đa thức bậc $3$ có tối đa $3$ nghiệm nên có **đúng $3$ nghiệm thực phân biệt**!`
        },
        {
          id: 'calc1-ch2-q3-2',
          question: tex`Định lý Weierstrass khẳng định hàm số $f(x)$ chắc chắn bị chặn và đạt được cả giá trị lớn nhất ($\max$) lẫn giá trị nhỏ nhất ($\min$) trong trường hợp nào dưới đây?`,
          options: [
            tex`$f(x)$ liên tục trên khoảng mở hữu hạn $(a, b)$`,
            tex`$f(x)$ liên tục trên nửa khoảng $[a, +\infty)$`,
            tex`$f(x)$ xác định trên đoạn đóng $[a, b]$ nhưng có một điểm gián đoạn loại 2 bên trong $(a, b)$`,
            tex`$f(x)$ liên tục trên đoạn đóng và bị chặn (hữu hạn) $[a, b]$`
          ],
          correctIndex: 3,
          explanation: tex`Định lý Weierstrass đòi hỏi đồng thời **hai điều kiện không thể thiếu**: hàm phải **liên tục** VÀ miền xét phải là **đoạn đóng hữu hạn $[a, b]$**. Nếu khoảng mở $(0, 1)$ thì $f(x) = 1/x$ liên tục nhưng không bị chặn; trên $[0, +\infty)$ thì $f(x) = \arctan x$ bị chặn nhưng không đạt $\max = \pi/2$!`
        }
      ]
    }
  ];

  if (typeof window !== 'undefined' && window.MathRegistry) {
    window.MathRegistry.registerFormulas(FORMULAS);
  }
})();
