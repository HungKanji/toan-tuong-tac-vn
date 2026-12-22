(function () {
  'use strict';
  const tex = String.raw;

  const FORMULAS = [
    // =========================================================================
    // 1. ĐỊNH NGHĨA ĐẠO HÀM BẰNG GIỚI HẠN, ĐẠO HÀM MỘT BÊN & TIẾP TUYẾN - PHÁP TUYẾN
    // =========================================================================
    {
      id: 'calc1-ch3-derivative-limit-definition',
      kind: 'main',
      courseId: 'calc1',
      chapterId: 'calc1-ch3-derivatives-differentials',
      order: 1,
      title: 'Định nghĩa Đạo hàm bằng Giới hạn, Đạo hàm Một bên & Phương trình Tiếp tuyến – Pháp tuyến',
      shortTitle: 'Định nghĩa đạo hàm & Tiếp tuyến',
      level: 'co-ban',
      universityTopic: 'Giải tích 1 — Khái niệm khả vi, đạo hàm một bên và ý nghĩa cơ - hình học',
      formulaLatex: tex`\begin{cases} f'(x_0) = \lim_{\Delta x \to 0} \frac{f(x_0 + \Delta x) - f(x_0)}{\Delta x} = \lim_{x \to x_0} \frac{f(x) - f(x_0)}{x - x_0} \iff f'_-(x_0) = f'_+(x_0) \in \mathbb{R} \\ \text{Tiếp tuyến tại } M_0(x_0, y_0): \; y - y_0 = f'(x_0)(x - x_0); \quad \text{Pháp tuyến: } y - y_0 = -\frac{1}{f'(x_0)}(x - x_0) \end{cases}`,
      conditionsLatex: tex`f \text{ khả vi tại } x_0 \implies f \text{ BẮT BUỘC liên tục tại } x_0 \text{ (chiều ngược lại KHÔNG đúng, ví dụ } |x| \text{ tại } 0\text{!).}`,
      plainLanguage: tex`**Đạo hàm $f'(x_0)$** chính là tốc độ thay đổi tức thời (vận tốc $v(t_0) = s'(t_0)$ trong vật lý) hoặc **hệ số góc (độ dốc) của đường thẳng tiếp tuyến** áp sát đường cong tại $x_0$. Hàm số chỉ thực sự có đạo hàm (trơn tru, không bị gãy góc nhọn) tại $x_0$ khi độ dốc nhìn từ bên trái **$f'_-(x_0)$** khớp đúng bằng độ dốc nhìn từ bên phải **$f'_+(x_0)$** và hữu hạn. Đặc biệt với **hàm ghép (rẽ nhánh)** hoặc hàm chứa $\sin(1/x)$ tại điểm nối $x_0$, bạn CẤM dùng quy tắc đạo hàm sơ cấp mà BẮT BUỘC phải lập tỉ số giới hạn $\lim_{x \to x_0} \frac{f(x) - f(x_0)}{x - x_0}$!`,
      miniExampleLatex: tex`f(x) = |x| \text{ tại } x_0 = 0: \quad f'_+(0) = \lim_{x \to 0^+} \frac{x - 0}{x} = 1 \neq f'_-(0) = \lim_{x \to 0^-} \frac{-x - 0}{x} = -1 \implies \nexists f'(0)`,
      miniExampleNote: tex`Đồ thị $y = |x|$ liền nét (liên tục) tại $0$ nhưng bị gãy chữ V nhọn hoắt ($f'_-(0) \neq f'_+(0)$) nên không có đạo hàm tại $0$.`,
      variants: [
        {
          title: 'Đạo hàm bên trái và đạo hàm bên phải tại điểm ghép hàm x₀',
          latex: tex`f'_-(x_0) = \lim_{x \to x_0^-} \frac{f(x) - f(x_0)}{x - x_0}, \qquad f'_+(x_0) = \lim_{x \to x_0^+} \frac{f(x) - f(x_0)}{x - x_0}`,
          note: tex`Để tìm tham số $(a, b)$ cho hàm ghép khả vi tại $x_0$, luôn kiểm tra **điều kiện liên tục TRƯỚC** (cho ra phương trình 1 siêu nhanh!), rồi mới tính $f'_-(x_0) = f'_+(x_0)$ (cho ra phương trình 2). Nếu hàm đã KHÔNG liên tục tại $x_0$ thì kết luận luôn KHÔNG khả vi tại $x_0$ mà không cần tính đạo hàm!`
        },
        {
          title: 'Ý nghĩa cơ học: Vận tốc tức thời và Gia tốc tức thời',
          latex: tex`v(t_0) = s'(t_0) = \lim_{\Delta t \to 0} \frac{s(t_0 + \Delta t) - s(t_0)}{\Delta t}, \qquad a(t_0) = v'(t_0) = s''(t_0)`,
          note: tex`Đạo hàm cấp 1 của quãng đường theo thời gian là vận tốc tức thời; đạo hàm cấp 2 là gia tốc tức thời.`
        },
        {
          title: 'Trường hợp tiếp tuyến nằm ngang và tiếp tuyến thẳng đứng',
          latex: tex`f'(x_0) = 0 \implies \text{Tiếp tuyến ngang } y = y_0, \;\text{Pháp tuyến đứng } x = x_0; \quad \lim_{x \to x_0} \frac{f(x) - y_0}{x - x_0} = \pm\infty \implies \text{Tiếp tuyến đứng } x = x_0`,
          note: tex`Ví dụ $y = \sqrt[3]{x}$ tại $x_0 = 0$ có tỉ số số gia $\frac{x^{1/3}}{x} = x^{-2/3} \to +\infty$, đồ thị nhận trục tung $x = 0$ làm tiếp tuyến thẳng đứng.`
        }
      ],
      patternRecognition: [
        tex`Đề bài cho hàm ghép $f(x) = \begin{cases} g(x), & x \neq 0 \\ c, & x = 0 \end{cases}$ (ví dụ $x^2 \sin\frac{1}{x}$ khi $x \neq 0$ và $0$ khi $x = 0$) rồi hỏi tính $f'(0)$: 100% phải dùng định nghĩa $f'(0) = \lim_{x \to 0} \frac{f(x) - f(0)}{x - 0}$!`,
        tex`Đề yêu cầu tìm $(a, b)$ để hàm ghép $f(x) = \begin{cases} ax + b, & x \ge 1 \\ x^2, & x < 1 \end{cases}$ **khả vi** tại $x_0 = 1$: Bước 1 ép liên tục tại $1$; Bước 2 ép $f'_-(1) = f'_+(1)$ bằng định nghĩa.`,
        tex`Đề cho giới hạn dạng $\lim_{h \to 0} \frac{f(x_0 + \alpha h) - f(x_0 + \beta h)}{h}$ với hàm $f$ khả vi tại $x_0$: tách thêm bớt $-f(x_0) + f(x_0)$ đưa ngay về $(\alpha - \beta)f'(x_0)$!`
      ],
      patternKeywords: [
        'dinh nghia dao ham', 'dao ham mot ben', 'kha vi tai diem ghep', 'tiep tuyen', 'phap tuyen', 'van toc tuc thoi', 'kha vi suy ra lien tuc'
      ],
      examTips: [
        tex`Mẹo nhớ nhanh hệ số góc pháp tuyến: Pháp tuyến vuông góc với tiếp tuyến nên tích hai hệ số góc bằng $-1$ ($k_{\text{TT}} \cdot k_{\text{PT}} = -1 \implies k_{\text{PT}} = -\frac{1}{f'(x_0)}$).`,
        tex`Cẩn thận cạm bẫy tự luận: Muốn tính $f'(x_0)$ tại điểm nối $x_0$ của hàm ghép, nhiều bạn đạo hàm công thức nhánh trên rồi lấy $\lim_{x \to x_0^+} g'(x)$ — cách này CHỈ ĐÚNG nếu bạn đã chứng minh trước hàm liên tục tại $x_0$ VÀ $\lim g'(x)$ tồn tại! Dùng trực tiếp định nghĩa $\lim_{x \to x_0^+} \frac{f(x) - f(x_0)}{x - x_0}$ vừa không bao giờ bị bắt bẻ lý thuyết, thậm chí với hàm $x^2 \sin(1/x)$ tại $0$ thì $\lim f'(x)$ không tồn tại nhưng định nghĩa vẫn tính ra $f'(0) = 0$ ngon lành!`
      ],
      classicMistakes: [
        tex`Thấy $f'_-(x_0) = f'_+(x_0)$ theo công thức đạo hàm hai nhánh rời nhau mà quên kiểm tra tính **liên tục** tại $x_0$! Ví dụ $f(x) = x^2 + 5$ khi $x \ge 0$ và $f(x) = x^2$ khi $x < 0$: đạo hàm hai nhánh tại $0$ đều bằng $0$, nhưng hàm bị đứt bước nhảy $5$ tại $0$ nên $f'_-(0) = \lim_{x \to 0^-} \frac{x^2 - 5}{x} = +\infty$ — hoàn toàn KHÔNG khả vi!`,
        tex`Viết phương trình pháp tuyến quên dấu trừ nghịch đảo: viết nhầm $\frac{1}{f'(x_0)}(x - x_0)$ thay vì $-\frac{1}{f'(x_0)}(x - x_0)$.`
      ],
      prerequisiteIds: [
        'pre-alg-abs-value',
        'pre-lim-infinitesimals-basic',
        'pre-deriv-rules',
        'pre-eq-linear-ineq'
      ],
      relatedFormulaIds: [
        'calc1-ch1-seq-weierstrass-squeeze',
        'calc1-ch2-point-continuity-piecewise',
        'calc1-ch3-mean-value-theorems'
      ],
      workedExamples: [
        {
          id: 'calc1-ch3-ex-def-1',
          difficulty: 'trung-binh',
          title: 'Dùng định nghĩa đạo hàm tìm tham số (a, b) để hàm ghép khả vi tại điểm nối',
          problemStatement: tex`Cho hàm số $f(x) = \begin{cases} x^2 + 1, & \text{khi } x \le 1 \\ ax + b, & \text{khi } x > 1 \end{cases}$. Tìm các tham số thực $a, b$ để hàm số **khả vi** tại $x_0 = 1$, từ đó viết phương trình tiếp tuyến và pháp tuyến của đồ thị tại điểm $M_0(1, f(1))$.`,
          problemLatex: tex`f(x) = \begin{cases} x^2 + 1, & x \le 1 \\ ax + b, & x > 1 \end{cases} \text{ khả vi tại } x_0 = 1 \implies (a, b) = ?, \;\text{TT & PT tại } x_0 = 1`,
          goalSummary: tex`Dùng điều kiện cần "khả vi suy ra liên tục" để lập mối liên hệ $a + b = 2$, sau đó tính đạo hàm trái $f'_-(1)$ và đạo hàm phải $f'_+(1)$ bằng định nghĩa giới hạn để giải $(a, b)$, cuối cùng lập phương trình tiếp tuyến và pháp tuyến.`,
          finalAnswerLatex: tex`a = 2, \; b = 0; \quad \text{Tiếp tuyến: } y = 2x; \quad \text{Pháp tuyến: } y = -\frac{1}{2}x + \frac{5}{2}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Áp dụng điều kiện cần: Hàm khả vi tại x₀ = 1 thì trước hết phải liên tục tại x₀ = 1',
              actionTag: 'Điều kiện cần: Liên tục',
              latex: tex`\begin{cases} f(1) = 1^2 + 1 = \hlA{2}, \quad \lim_{x \to 1^-} (x^2 + 1) = \hlA{2} \\ \lim_{x \to 1^+} (ax + b) = \hlT{a + b} \end{cases} \xrightarrow{\text{Liên tục tại } 1} \hlR{a + b = 2 \iff b = 2 - a}`,
              transitionLabel: 'Đề bài xuất phát & Ép điều kiện liên tục tại x₀ = 1',
              explanation: tex`Để hàm số khả vi tại $x_0 = 1$, điều kiện cần tiên quyết là hàm phải liên tục tại $x_0 = 1$: $\lim_{x \to 1^-} f(x) = \lim_{x \to 1^+} f(x) = f(1)$. Tại nhánh có dấu bằng ($x \le 1$), $f(1) = 1^2 + 1 = 2$ và $\lim_{x \to 1^-} f(x) = 2$. Tại nhánh $x > 1$, $\lim_{x \to 1^+} (ax + b) = a + b$. Suy ra $a + b = 2 \iff b = 2 - a$.`,
              narrationText: 'Bước một, điều kiện cần để hàm số khả vi tại x bằng 1 là hàm phải liên tục tại x bằng 1. Từ nhánh x nhỏ hơn hoặc bằng 1 ta có f tại 1 và giới hạn trái đều bằng 2. Từ nhánh x lớn hơn 1 ta có giới hạn phải bằng a cộng b. Ép liên tục ta thu được a cộng b bằng 2, rút ra b bằng 2 trừ a.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch3-derivative-limit-definition',
                  role: 'primary',
                  whyUsed: 'Sử dụng định lý nền tảng: nếu hàm số khả vi tại x_0 thì bắt buộc phải liên tục tại x_0.',
                  mappings: [
                    { symbolLatex: tex`x_0`, expressionLatex: tex`1`, note: 'Điểm ranh giới cần xét khả vi' },
                    { symbolLatex: tex`f(x_0)`, expressionLatex: tex`f(1) = 2`, note: 'Tính từ nhánh x <= 1' }
                  ]
                },
                {
                  formulaId: 'calc1-ch2-point-continuity-piecewise',
                  role: 'related',
                  whyUsed: 'Điều kiện liên tục tại điểm ghép lim_{1^-} f = lim_{1^+} f = f(1).',
                  mappings: [
                    { symbolLatex: tex`\lim_{x \to 1^+} f(x) = f(1)`, expressionLatex: tex`a + b = 2`, note: 'Rút b = 2 - a để khử tham số b khi tính đạo hàm phải' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Bài toán tìm 2 tham số $(a, b)$ để hàm ghép khả vi.`,
                whyThisStep: tex`Nhờ rút $b = 2 - a$ từ tính liên tục trước, lát nữa khi lập tỉ số $\frac{f(x) - f(1)}{x - 1}$ cho nhánh phải, tử số sẽ tự động tách được nhân tử $(x - 1)$!`,
                pitfallToAvoid: tex`Bỏ qua điều kiện liên tục khiến giới hạn đạo hàm phải có dạng $\frac{a + b - 2}{0}$ bị tắc nghẽn.`
              }
            },
            {
              stepIndex: 2,
              title: 'Tính đạo hàm bên trái f\'₋(1) bằng định nghĩa giới hạn',
              actionTag: 'Tính đạo hàm trái f\'₋(1)',
              latex: tex`f'_-(1) = \lim_{x \to 1^-} \frac{f(x) - f(1)}{x - 1} = \lim_{x \to 1^-} \frac{(x^2 + 1) - 2}{x - 1} = \lim_{x \to 1^-} \frac{\hlT{x^2 - 1}}{x - 1}`,
              transitionLabel: 'Áp dụng định nghĩa đạo hàm trái trên miền x < 1',
              explanation: tex`Theo định nghĩa đạo hàm bên trái tại $x_0 = 1$, với $x \to 1^-$ ($x < 1$) ta thay $f(x) = x^2 + 1$ và $f(1) = 2$ vào tỉ số số gia, thu gọn tử số được $\frac{x^2 - 1}{x - 1}$.`,
              narrationText: 'Bước hai, tính đạo hàm bên trái tại 1 bằng định nghĩa giới hạn khi x tiến về 1 trừ. Thay f x bằng x bình cộng 1 và f 1 bằng 2 vào tử số, thu gọn 1 trừ 2 ta được x bình trừ 1 chia cho x trừ 1.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch3-derivative-limit-definition',
                  role: 'primary',
                  whyUsed: 'Công thức định nghĩa đạo hàm bên trái tại x_0 = 1.',
                  mappings: [
                    { symbolLatex: tex`f(x) - f(1)`, expressionLatex: tex`(x^2 + 1) - 2 = x^2 - 1`, note: 'Số gia hàm số bên trái' },
                    { symbolLatex: tex`x - 1`, expressionLatex: tex`x - 1`, note: 'Số gia đối số âm' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tại điểm nối $x_0 = 1$, không được viết $f'(x) = 2x$ ngay tại $x = 1$ mà phải đi qua định nghĩa giới hạn một bên.`,
                whyThisStep: tex`Trình bày bằng định nghĩa đảm bảo tuyệt đối chặt chẽ theo chuẩn chấm thi Giải tích đại học.`,
                pitfallToAvoid: tex`Thay nhầm $f(1) = a + b$ chưa rút gọn thay vì con số cụ thể $f(1) = 2$.`
              }
            },
            {
              stepIndex: 3,
              title: 'Phân tích tử số, giản ước (x − 1) để chốt giá trị f\'₋(1) = 2',
              actionTag: 'Rút gọn chốt f\'₋(1)',
              latex: tex`f'_-(1) = \lim_{x \to 1^-} \frac{\hlC{(x - 1)}(x + 1)}{\hlC{x - 1}} = \lim_{x \to 1^-} (x + 1) = 1 + 1 = \hlR{2}`,
              transitionLabel: 'Tách x² - 1 = (x - 1)(x + 1), rút gọn (x - 1) và thay x = 1',
              explanation: tex`Tách $x^2 - 1 = (x - 1)(x + 1)$, giản ước nhân tử $(x - 1) \neq 0$ (do $x < 1$), rồi thay $x = 1$ vào $(x + 1)$ ta tìm được đạo hàm bên trái $f'_-(1) = 2$.`,
              narrationText: 'Bước ba, tách x bình trừ 1 thành x trừ 1 nhân x cộng 1, giản ước nhân tử x trừ 1 ở cả tử và mẫu, rồi thay x bằng 1 vào x cộng 1 ta được đạo hàm bên trái tại 1 bằng 2.',
              durationMs: 3900,
              formulaRefs: [
                {
                  formulaId: 'pre-id-diff-squares',
                  role: 'prerequisite',
                  whyUsed: 'Hằng đẳng thức hiệu hai bình phương x^2 - 1 = (x - 1)(x + 1).',
                  mappings: [
                    { symbolLatex: tex`x^2 - 1`, expressionLatex: tex`(x - 1)(x + 1)`, note: 'Tách nhân tử khử dạng 0/0' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Độ dốc của nhánh parabol $y = x^2 + 1$ ngay khi chạm vào điểm $(1; 2)$ từ bên trái đúng bằng $2$.`,
                whyThisStep: tex`Vậy nhánh đường thẳng bên phải $y = ax + b$ muốn nối trơn tru không gãy góc thì cũng phải có độ dốc bằng $2$!`,
                pitfallToAvoid: tex`Tính nhầm $1 + 1 = 1$.`
              }
            },
            {
              stepIndex: 4,
              title: 'Tính đạo hàm bên phải f\'₊(1) bằng định nghĩa (thay b = 2 − a)',
              actionTag: 'Tính đạo hàm phải f\'₊(1)',
              latex: tex`f'_+(1) = \lim_{x \to 1^+} \frac{(ax + \hlT{b}) - 2}{x - 1} \xlongequal{b = 2 - a} \lim_{x \to 1^+} \frac{ax + (2 - a) - 2}{x - 1} = \lim_{x \to 1^+} \frac{a\hlC{(x - 1)}}{\hlC{x - 1}} = \hlR{a}`,
              transitionLabel: 'Thế b = 2 - a vào nhánh x > 1 và đặt nhân tử chung a',
              explanation: tex`Khi $x \to 1^+$ ($x > 1$), $f(x) = ax + b$. Thế $b = 2 - a$ (từ điều kiện liên tục ở bước 1) vào tử số: $ax + 2 - a - 2 = ax - a = a(x - 1)$. Giản ước $(x - 1) > 0$, ta thu được đạo hàm bên phải $f'_+(1) = a$.`,
              narrationText: 'Bước bốn, tính đạo hàm bên phải tại 1 khi x tiến về 1 cộng với biểu thức a x cộng b. Thế b bằng 2 trừ a từ bước một vào tử số, số 2 trừ 2 triệt tiêu hết, còn lại a x trừ a tức là a nhân mở ngoặc x trừ 1 đóng ngoặc. Giản ước x trừ 1 ta được đạo hàm bên phải bằng đúng a.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch3-derivative-limit-definition',
                  role: 'primary',
                  whyUsed: 'Công thức định nghĩa đạo hàm bên phải tại x_0 = 1.',
                  mappings: [
                    { symbolLatex: tex`f'_+(1)`, expressionLatex: tex`a`, note: 'Độ dốc nhánh đường thẳng bên phải' }
                  ]
                },
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Đặt nhân tử chung ax - a = a(x - 1).',
                  mappings: [
                    { symbolLatex: tex`ax - a`, expressionLatex: tex`a(x - 1)`, note: 'Khử hoàn toàn mẫu số (x - 1)' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Nhờ $b = 2 - a$ mà $+2$ và $-2$ trên tử tự gạch bỏ nhau đẹp như mơ!`,
                whyThisStep: tex`Tìm được $f'_+(1) = a$ hữu hạn để ghép với $f'_-(1) = 2$.`,
                pitfallToAvoid: tex`Vẫn lấy $f(1) = a + b$ từ nhánh phải (nhánh $x > 1$ không chứa $x = 1$, bắt buộc $f(1) = 2$ luôn lấy từ nhánh $x \le 1$, nhưng nhờ $a + b = 2$ hai cái mới khớp nhau!).`
              }
            },
            {
              stepIndex: 5,
              title: 'Cho f\'₋(1) = f\'₊(1) để giải ra (a, b) và chốt giá trị f\'(1)',
              actionTag: 'Cân bằng đạo hàm 2 bên',
              latex: tex`f \text{ khả vi tại } 1 \iff \begin{cases} b = 2 - a \\ f'_-(1) = f'_+(1) \end{cases} \iff \begin{cases} \hlR{a = 2} \\ \hlR{b = 2 - 2 = 0} \end{cases} \implies \hlA{f'(1) = 2}`,
              transitionLabel: 'Đồng nhất f\'₋(1) = f\'₊(1) và tính b',
              explanation: tex`Hàm số khả vi tại $x_0 = 1$ khi và chỉ khi hàm liên tục tại $1$ và $f'_-(1) = f'_+(1)$, suy ra $a = 2$ và $b = 2 - 2 = 0$. Khi đó đạo hàm hai bên tại $x_0 = 1$ tồn tại và bằng $f'(1) = 2$.`,
              narrationText: 'Bước năm, cho đạo hàm trái bằng đạo hàm phải, ta giải ra ngay a bằng 2. Thay ngược lại b bằng 2 trừ a được b bằng 0. Khi đó hàm số khả vi tại x 0 bằng 1 với giá trị đạo hàm f phẩy tại 1 bằng 2.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch3-derivative-limit-definition',
                  role: 'primary',
                  whyUsed: 'Điều kiện cần và đủ để tồn tại đạo hàm hai bên: f\'_-(x_0) = f\'_+(x_0) hữu hạn.',
                  mappings: [
                    { symbolLatex: tex`f'_-(1) = f'_+(1)`, expressionLatex: tex`2 = a`, note: 'Khớp trơn độ dốc hai nhánh tại x = 1' },
                    { symbolLatex: tex`f'(1)`, expressionLatex: tex`2`, note: 'Hệ số góc tiếp tuyến chung' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Với $a = 2, b = 0$, nhánh phải chính là đường thẳng $y = 2x$!`,
                whyThisStep: tex`Thú vị chưa: nhánh phải $y = 2x$ nối trơn vào parabol $y = x^2 + 1$ tại $(1; 2)$ vì bản thân đường thẳng $y = 2x$ CHÍNH LÀ tiếp tuyến của parabol $y = x^2 + 1$ tại $x = 1$!`,
                pitfallToAvoid: tex`Tìm xong $a = 2$ rồi quên tính nốt $b = 0$.`
              }
            },
            {
              stepIndex: 6,
              title: 'Viết phương trình tiếp tuyến và pháp tuyến tại tiếp điểm M₀(1; 2)',
              actionTag: 'Viết Tiếp tuyến & Pháp tuyến',
              latex: tex`M_0(1, 2), \; f'(1) = 2 \implies \begin{cases} \text{Tiếp tuyến: } y - 2 = \hlA{2}(x - 1) \iff \hlR{y = 2x} \\ \text{Pháp tuyến: } y - 2 = \hlA{-\frac{1}{2}}(x - 1) \iff \hlR{y = -\frac{1}{2}x + \frac{5}{2}} \end{cases}`,
              transitionLabel: 'Thay x₀ = 1, y₀ = 2, f\'(1) = 2 vào công thức TT và PT',
              explanation: tex`Tại tiếp điểm $M_0(x_0, y_0) = (1, 2)$ với hệ số góc $f'(1) = 2 \neq 0$: Phương trình tiếp tuyến là $y - 2 = 2(x - 1) \iff y = 2x$. Phương trình pháp tuyến có hệ số góc $-\frac{1}{2}$ là $y - 2 = -\frac{1}{2}(x - 1) \iff y = -\frac{1}{2}x + \frac{1}{2} + 2 = -\frac{1}{2}x + \frac{5}{2}$.`,
              narrationText: 'Bước sáu, tại tiếp điểm M 0 tọa độ 1, 2 với hệ số góc f phẩy 1 bằng 2: phương trình tiếp tuyến là y trừ 2 bằng 2 nhân mở ngoặc x trừ 1 đóng ngoặc, thu gọn thành y bằng 2 x. Phương trình pháp tuyến có hệ số góc trừ 1 phần 2 là y trừ 2 bằng trừ 1 phần 2 nhân mở ngoặc x trừ 1 đóng ngoặc, thu gọn thành y bằng trừ 1 phần 2 x cộng 5 phần 2.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch3-derivative-limit-definition',
                  role: 'primary',
                  whyUsed: 'Áp dụng công thức phương trình tiếp tuyến và phương trình pháp tuyến tại M_0(x_0, y_0).',
                  mappings: [
                    { symbolLatex: tex`(x_0, y_0)`, expressionLatex: tex`(1, 2)`, note: 'Tọa độ tiếp điểm' },
                    { symbolLatex: tex`f'(x_0)`, expressionLatex: tex`2`, note: 'Hệ số góc tiếp tuyến' },
                    { symbolLatex: tex`-\frac{1}{f'(x_0)}`, expressionLatex: tex`-\frac{1}{2}`, note: 'Hệ số góc pháp tuyến vuông góc' }
                  ]
                },
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Quy đồng cộng hằng số 1/2 + 2 = 5/2 trong phương trình pháp tuyến.',
                  mappings: [
                    { symbolLatex: tex`\frac{1}{2} + 2`, expressionLatex: tex`\frac{5}{2}`, note: 'Tung độ gốc của pháp tuyến' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Kiểm tra nhanh cả tiếp tuyến $y = 2x$ và pháp tuyến $y = -\frac{1}{2}x + \frac{5}{2}$ tại $x = 1$: cả hai đều cho $y = 2$, và tích hai hệ số góc $2 \cdot \left(-\frac{1}{2}\right) = -1$!`,
                whyThisStep: tex`Phép thử lại 2 giây này đảm bảo không bao giờ có chuyện nhân phá ngoặc sai dấu ở dòng đáp số cuối!`,
                pitfallToAvoid: tex`Phá ngoặc $-\frac{1}{2}(x - 1)$ thành $-\frac{1}{2}x - \frac{1}{2}$ (quên âm nhân âm ra dương $+\frac{1}{2}$!).`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'calc1-ch3-q1-1',
          question: tex`Cho hàm số kinh điển $f(x) = \begin{cases} x^2 \sin\left(\dfrac{1}{x}\right), & x \neq 0 \\ 0, & x = 0 \end{cases}$. Giá trị của đạo hàm $f'(0)$ tính theo định nghĩa bằng bao nhiêu?`,
          options: [
            tex`Không tồn tại vì $\sin(1/x)$ không có giới hạn khi $x \to 0$`,
            tex`$f'(0) = 1$`,
            tex`$f'(0) = 0$`,
            tex`$f'(0) = +\infty$`
          ],
          correctIndex: 2,
          explanation: tex`Dùng đúng định nghĩa: $f'(0) = \lim_{x \to 0} \frac{f(x) - f(0)}{x - 0} = \lim_{x \to 0} \frac{x^2 \sin(1/x)}{x} = \lim_{x \to 0} \left[x \sin\left(\frac{1}{x}\right)\right] = 0$ (tích của VCB $x \to 0$ với hàm bị chặn $|\sin(1/x)| \le 1$, theo nguyên lý kẹp)!`
        },
        {
          id: 'calc1-ch3-q1-2',
          question: tex`Khẳng định nào sau đây về mối quan hệ giữa tính **liên tục** và tính **khả vi** tại một điểm $x_0$ là **ĐÚNG**?`,
          options: [
            tex`Hàm số liên tục tại $x_0$ thì chắc chắn khả vi tại $x_0$`,
            tex`Hàm số khả vi tại $x_0$ thì chắc chắn liên tục tại $x_0$, nhưng liên tục tại $x_0$ chưa chắc đã khả vi tại $x_0$`,
            tex`Hàm số không liên tục tại $x_0$ vẫn có thể có đạo hàm hữu hạn $f'(x_0)$`,
            tex`Tính liên tục và tính khả vi tại $x_0$ là hai điều kiện hoàn toàn tương đương`
          ],
          correctIndex: 1,
          explanation: tex`Khả vi tại $x_0$ kéo theo $\lim_{x \to x_0} [f(x) - f(x_0)] = \lim_{x \to x_0} \left[\frac{f(x) - f(x_0)}{x - x_0} \cdot (x - x_0)\right] = f'(x_0) \cdot 0 = 0 \implies$ liên tục tại $x_0$. Ngược lại, hàm có điểm gãy nhọn như $f(x) = |x|$ liên tục tại $0$ nhưng không khả vi tại $0$!`
        }
      ]
    },

    // =========================================================================
    // 2. ĐẠO HÀM HÀM NGƯỢC, HÀM ẨN F(x, y) = 0 & HÀM THAM SỐ (CẤP 1, CẤP 2)
    // =========================================================================
    {
      id: 'calc1-ch3-inverse-implicit-parametric-deriv',
      kind: 'main',
      courseId: 'calc1',
      chapterId: 'calc1-ch3-derivatives-differentials',
      order: 2,
      title: 'Đạo hàm Hàm Ngược, Đạo hàm Hàm Ẩn F(x, y) = 0 & Hàm Tham số (Cấp 1 – Cấp 2)',
      shortTitle: 'Đạo hàm ngược, ẩn & tham số',
      level: 'trung-binh',
      universityTopic: 'Giải tích 1 — Đạo hàm các hàm số không cho dưới dạng tường minh y = f(x)',
      formulaLatex: tex`\begin{cases} \text{Hàm ngược: } \left(f^{-1}\right)'(y_0) = \dfrac{1}{f'(x_0)} \; \left(y_0 = f(x_0)\right); \qquad \text{Hàm ẩn } F(x, y) = 0: \; y'_x = -\dfrac{F'_x}{F'_y} \\ \text{Hàm tham số } \begin{cases} x = x(t) \\ y = y(t) \end{cases}: \quad y'_x = \dfrac{y'_t}{x'_t}, \qquad y''_{xx} = \dfrac{\left(y'_x\right)'_t}{x'_t} = \dfrac{y''_{tt} x'_t - x''_{tt} y'_t}{\left(x'_t\right)^3} \end{cases}`,
      conditionsLatex: tex`\text{Hàm ngược: } f'(x_0) \neq 0; \quad \text{Hàm ẩn: } F'_y(x, y) \neq 0; \quad \text{Hàm tham số: } x'_t(t) \neq 0.`,
      plainLanguage: tex`Trong thực tế, rất nhiều đường cong (như đường tròn $x^2 + y^2 = R^2$, đường Cycloid lăn bánh xe) không thể rút gọn đẹp thành $y = f(x)$. Bạn có 3 công cụ giải cứu: **(1) Hàm ngược**: tốc độ đảo ngược bằng nghịch đảo tốc độ xuôi $\frac{dx}{dy} = \frac{1}{dy/dx}$ (lưu ý thay đúng hoành độ gốc $x_0$ chứ không phải $y_0$!); **(2) Hàm ẩn $F(x, y) = 0$**: đạo hàm cả hai vế theo $x$, cứ hễ đụng tới chữ $y$ thì nhớ $y = y(x)$ là hàm hợp nên phải nhân kèm đuôi **$y'$** (ví dụ $(y^3)'_x = 3y^2 \cdot y'$); **(3) Hàm tham số**: đạo hàm cấp 1 là $\frac{dy}{dx} = \frac{dy/dt}{dx/dt}$, còn **đạo hàm cấp 2 $y''_{xx}$** phải lấy đạo hàm của $y'_x$ theo $t$ rồi **CHIA TIẾP CHO $x'_t$ MỘT LẦN NỮA** (chứ tuyệt đối không phải $\frac{y''_{tt}}{x''_{tt}}$)!`,
      miniExampleLatex: tex`\begin{cases} x = \cos t \\ y = \sin t \end{cases} \implies y'_x = \frac{(\sin t)'}{(\cos t)'} = \frac{\cos t}{-\sin t} = -\cot t \implies y''_{xx} = \frac{(-\cot t)'_t}{-\sin t} = \frac{1/\sin^2 t}{-\sin t} = -\frac{1}{\sin^3 t}`,
      miniExampleNote: tex`Ở bước tính $y''_{xx}$, lấy đạo hàm của $y'_x = -\cot t$ theo $t$ được $\frac{1}{\sin^2 t}$, sau đó bắt buộc chia cho $x'_t = -\sin t$!`,
      variants: [
        {
          title: 'Quy trình đạo hàm trực tiếp hai vế cho hàm ẩn (không cần nhớ dấu trừ -F\'_x / F\'_y)',
          latex: tex`x^2 + x y + y^3 = 1 \xrightarrow{d/dx} 2x + (1 \cdot y + x \cdot y') + 3y^2 y' = 0 \implies y'(x + 3y^2) = -2x - y \implies y' = -\frac{2x + y}{x + 3y^2}`,
          note: tex`Cách đạo hàm trực tiếp từng số hạng theo $x$ (nhớ $(x y)' = y + x y'$ theo quy tắc tích!) không bao giờ sợ quên dấu trừ như công thức $-\frac{F'_x}{F'_y}$, và còn tính tiếp được $y''$ cực kỳ dễ dàng!`
        },
        {
          title: 'Bản chất vi phân giúp nhớ công thức y\'\'_{xx} của hàm tham số suốt đời không quên',
          latex: tex`y''_{xx} = \frac{d}{dx}\left(y'_x\right) = \frac{d\left(y'_x\right) / dt}{dx / dt} = \frac{\left(y'_x\right)'_t}{x'_t}`,
          note: tex`Ký hiệu Leibniz $\frac{d(y'_x)}{dx} = \frac{d(y'_x)}{dt} \cdot \frac{dt}{dx} = \frac{(y'_x)'_t}{x'_t}$ giải thích tại sao ở mẫu lại chia cho $x'_t$ một lần nữa!`
        }
      ],
      patternRecognition: [
        tex`Đề cho $f(x) = x^5 + 2x^3 + x - 1$ (không thể giải được công thức hàm ngược $f^{-1}$!) nhưng bắt tính $(f^{-1})'(3)$: nhẩm ngay nghiệm $x_0$ sao cho $f(x_0) = 3$ (thấy $x_0 = 1$ vì $1 + 2 + 1 - 1 = 3$!), rồi bấm $(f^{-1})'(3) = \frac{1}{f'(1)}$ trong 5 giây!`,
        tex`Đề cho phương trình trộn lẫn $x$ và $y$ như $e^y + xy - e = 0$, hỏi tính $y'(0)$ và $y''(0)$: thay $x = 0$ vào phương trình gốc TRƯỚC để tìm $y(0) = 1$, rồi đạo hàm hai vế theo $x$ và thay số ngay!`,
        tex`Đề cho đường cong tham số $\begin{cases} x = t - \sin t \\ y = 1 - \cos t \end{cases}$ hoặc $\begin{cases} x = \ln(1+t^2) \\ y = t - \arctan t \end{cases}$, yêu cầu tính $y'_x$ và $y''_{xx}$.`
      ],
      patternKeywords: [
        'dao ham ham nguoc', 'dao ham ham an', 'F(x,y) = 0', 'dao ham ham tham so', 'y\'\'_xx', '(y\'_x)\'_t / x\'_t'
      ],
      examTips: [
        tex`Mẹo ăn điểm tốc độ bài tính $y''(x_0)$ của **hàm ẩn**: ĐỪNG rút $y' = \frac{\dots}{\dots}$ thành phân thức cồng kềnh rồi mới đạo hàm thương để tìm $y''$! Hãy giữ nguyên phương trình tuyến tính sau lần đạo hàm 1 (ví dụ $e^y y' + y + x y' = 0$), thay $x_0, y_0$ giải số $y'(x_0)$ trước, rồi đạo hàm tiếp chính dòng phẳng đó một lần nữa và thay cả bộ số $(x_0, y_0, y'(x_0))$ vào — nhanh gấp 3 lần và không bao giờ nhầm mẫu bình phương!`,
        tex`Với bài $(f^{-1})'(y_0)$, con số đề bài cho trong ngoặc của $f^{-1}$ LUÔN LÀ **$y_0$** (tung độ của hàm gốc), bạn phải giải nháp $f(x_0) = y_0$ tìm **$x_0$** rồi mới thay $x_0$ vào $\frac{1}{f'(x_0)}$!`
      ],
      classicMistakes: [
        tex`Lỗi sai kinh hoàng nhất Chương 3: Tính đạo hàm cấp 2 hàm tham số bằng công thức bịa $y''_{xx} = \frac{y''_{tt}}{x''_{tt}}$ hoặc quên chia cho $x'_t$ ở lần thứ 2 (chỉ viết $y''_{xx} = (y'_x)'_t$)!`,
        tex`Tính $(f^{-1})'(y_0)$ bằng $\frac{1}{f'(y_0)}$ (thay trực tiếp $y_0$ vào $f'$ thay vì tìm $x_0$ sao cho $f(x_0) = y_0$!).`,
        tex`Khi đạo hàm hàm ẩn hạng tử tích $x \cdot y$, quên quy tắc đạo hàm tích $(uv)' = u'v + uv'$, viết thiếu thành $x y'$ thay vì $1 \cdot y + x \cdot y'$.`
      ],
      prerequisiteIds: [
        'pre-deriv-rules',
        'pre-deriv-chain-basic',
        'pre-deriv-exp-log',
        'pre-deriv-trig-inv-hyp',
        'pre-trig-double-triple',
        'pre-trig-power-reduction'
      ],
      relatedFormulaIds: [
        'calc1-ch1-domain-parity-inverse',
        'calc1-ch3-derivative-limit-definition',
        'calc1-ch3-higher-derivatives-leibniz'
      ],
      workedExamples: [
        {
          id: 'calc1-ch3-ex-param-1',
          difficulty: 'trung-binh',
          title: 'Tính đạo hàm cấp 1 (y\'_x) và đạo hàm cấp 2 (y\'\'_{xx}) của đường cong Cycloid tham số',
          problemStatement: tex`Cho hàm số $y = y(x)$ xác định bởi phương trình tham số của đường Cycloid: $\begin{cases} x(t) = t - \sin t \\ y(t) = 1 - \cos t \end{cases}$ với $t \in (0, 2\pi)$. Hãy tính đạo hàm cấp một $y'_x$ và đạo hàm cấp hai $y''_{xx}$ theo $t$, rồi tính giá trị $y''_{xx}$ tại $t = \frac{\pi}{2}$.`,
          problemLatex: tex`\begin{cases} x(t) = t - \sin t \\ y(t) = 1 - \cos t \end{cases}, \; t \in (0, 2\pi) \implies y'_x = ?, \;\; y''_{xx} = ?, \;\; y''_{xx}\Big|_{t = \frac{\pi}{2}} = ?`,
          goalSummary: tex`Tính $x'_t, y'_t$ để lập $y'_x = \frac{y'_t}{x'_t}$, rút gọn lượng giác về $\cot(t/2)$ cho siêu gọn, sau đó lấy đạo hàm của $y'_x$ theo $t$ rồi CHIA TIẾP cho $x'_t$ để tìm $y''_{xx}$.`,
          finalAnswerLatex: tex`y'_x = \frac{\sin t}{1 - \cos t} = \cot\left(\frac{t}{2}\right), \quad y''_{xx} = -\frac{1}{(1 - \cos t)^2}, \quad y''_{xx}\Big|_{t = \frac{\pi}{2}} = -1`,
          steps: [
            {
              stepIndex: 1,
              title: 'Tính đạo hàm riêng rẽ của x(t) và y(t) theo tham số t',
              actionTag: 'Tính x\'(t) và y\'(t)',
              latex: tex`\begin{cases} x'_t = (t - \sin t)'_t = \hlR{1 - \cos t} \neq 0, \;\forall t \in (0, 2\pi) \\ y'_t = (1 - \cos t)'_t = 0 - (-\sin t) = \hlR{\sin t} \end{cases}`,
              transitionLabel: 'Đề bài xuất phát & Đạo hàm theo biến t',
              explanation: tex`Lấy đạo hàm từng phương trình theo biến $t$: $(t - \sin t)' = 1 - \cos t$ (với $t \in (0, 2\pi)$ thì $\cos t \neq 1$ nên $x'_t > 0$ luôn khác $0$). Tương tự, $(1 - \cos t)' = -(-\sin t) = \sin t$.`,
              narrationText: 'Bước một, ta lấy đạo hàm của từng biến x và y theo tham số t. Đạo hàm của x theo t bằng 1 trừ cos t, luôn dương với mọi t nằm trong khoảng mở 0 đến 2 pi. Đạo hàm của y theo t bằng trừ của trừ sin t, tức là cộng sin t.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-trig-inv-hyp',
                  role: 'prerequisite',
                  whyUsed: 'Bảng đạo hàm lượng giác cơ bản: (sin t)\' = cos t và (cos t)\' = -sin t.',
                  mappings: [
                    { symbolLatex: tex`(\sin t)'`, expressionLatex: tex`\cos t`, note: 'x\'_t = 1 - cos t' },
                    { symbolLatex: tex`(\cos t)'`, expressionLatex: tex`-\sin t`, note: 'y\'_t = -(-sin t) = sin t' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cả $x$ và $y$ đều là hàm một biến đơn giản theo tham số chung $t$.`,
                whyThisStep: tex`Kiểm tra $x'_t = 1 - \cos t \neq 0$ đảm bảo phép chia ở mẫu luôn có nghĩa trên $(0, 2\pi)$.`,
                pitfallToAvoid: tex`Quên dấu trừ khi đạo hàm $(\cos t)' = -\sin t$ làm $y'_t$ bị sai dấu thành $-\sin t$.`
              }
            },
            {
              stepIndex: 2,
              title: 'Lập tỉ số y\'_x = y\'_t / x\'_t tìm đạo hàm cấp 1',
              actionTag: 'Áp dụng y\'_x = y\'_t / x\'_t',
              latex: tex`y'_x = \frac{y'_t}{x'_t} = \hlR{\frac{\sin t}{1 - \cos t}}`,
              transitionLabel: 'Chia y\'_t cho x\'_t',
              explanation: tex`Áp dụng công thức đạo hàm cấp một của hàm số cho bởi phương trình tham số: $y'_x = \frac{y'_t}{x'_t} = \frac{\sin t}{1 - \cos t}$.`,
              narrationText: 'Bước hai, áp dụng công thức đạo hàm cấp một của hàm tham số, ta lấy y phẩy theo t chia cho x phẩy theo t, thu được y phẩy theo x bằng sin t chia cho 1 trừ cos t.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch3-inverse-implicit-parametric-deriv',
                  role: 'primary',
                  whyUsed: 'Công thức đạo hàm cấp 1 của hàm tham số y\'_x = y\'_t / x\'_t.',
                  mappings: [
                    { symbolLatex: tex`y'_t`, expressionLatex: tex`\sin t`, note: 'Tử số' },
                    { symbolLatex: tex`x'_t`, expressionLatex: tex`1 - \cos t`, note: 'Mẫu số khác 0' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Phân thức $\frac{\sin t}{1 - \cos t}$ có thể rút gọn cực đẹp bằng công thức nhân đôi / hạ bậc góc $\frac{t}{2}$ (hoặc để nguyên đạo hàm thương cũng được)!`,
                whyThisStep: tex`Rút gọn $y'_x$ trước khi tính đạo hàm cấp 2 giúp bước tiếp theo nhẹ đi một nửa công sức!`,
                pitfallToAvoid: tex`Viết lộn ngược tỉ số thành $\frac{x'_t}{y'_t}$.`
              }
            },
            {
              stepIndex: 3,
              title: 'Rút gọn lượng giác biểu thức y\'_x theo góc chia đôi t/2',
              actionTag: 'Rút gọn lượng giác y\'_x',
              latex: tex`y'_x = \frac{\hlT{\sin t}}{\hlT{1 - \cos t}} = \frac{\hlC{2}\hlC{\sin(t/2)}\cos(t/2)}{\hlC{2}\sin^{\hlC{2}}(t/2)} = \frac{\cos(t/2)}{\sin(t/2)} = \hlR{\cot\left(\frac{t}{2}\right)}`,
              transitionLabel: 'Dùng sin t = 2 sin(t/2)cos(t/2) và 1 - cos t = 2 sin²(t/2)',
              explanation: tex`Dùng công thức nhân đôi $\sin t = 2\sin\frac{t}{2}\cos\frac{t}{2}$ và công thức hạ bậc $1 - \cos t = 2\sin^2\frac{t}{2}$. Giản ước $2\sin\frac{t}{2} \neq 0$ (vì $\frac{t}{2} \in (0, \pi)$), ta được $y'_x = \cot\left(\frac{t}{2}\right)$ siêu gọn!`,
              narrationText: 'Bước ba, rút gọn lượng giác thông minh bằng góc chia đôi: thay sin t bằng 2 sin t phần 2 nhân cos t phần 2, và thay 1 trừ cos t bằng 2 sin bình phương t phần 2. Giản ước 2 lần sin t phần 2, biểu thức y phẩy theo x thu gọn chỉ còn cot của t phần 2.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-double-triple',
                  role: 'prerequisite',
                  whyUsed: 'Công thức nhân đôi áp dụng cho góc t = 2*(t/2): sin t = 2 sin(t/2) cos(t/2).',
                  mappings: [
                    { symbolLatex: tex`\sin(2u)`, expressionLatex: tex`\sin t = 2\sin\frac{t}{2}\cos\frac{t}{2}`, note: 'u = t/2' }
                  ]
                },
                {
                  formulaId: 'pre-trig-power-reduction',
                  role: 'prerequisite',
                  whyUsed: 'Công thức hạ bậc: 1 - cos t = 2 sin^2(t/2).',
                  mappings: [
                    { symbolLatex: tex`1 - \cos(2u)`, expressionLatex: tex`1 - \cos t = 2\sin^2\frac{t}{2}`, note: 'Khử hoàn toàn số 1 ở mẫu' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cặp đôi kinh điển $\sin t$ và $1 \mp \cos t$ luôn khử sạch số $1$ khi chuyển về góc $\frac{t}{2}$!`,
                whyThisStep: tex`Đạo hàm một hàm đơn $\cot(t/2)$ dễ hơn gấp bội so với đạo hàm thương $\frac{\sin t}{1 - \cos t}$.`,
                pitfallToAvoid: tex`Nhầm công thức $1 - \cos t = 2\cos^2(t/2)$ (nhớ: trừ cos ra $\sin^2$, cộng cos ra $\cos^2$!).`
              }
            },
            {
              stepIndex: 4,
              title: 'Tính đạo hàm của y\'_x theo tham số t: (y\'_x)\'_t',
              actionTag: 'Đạo hàm y\'_x theo t',
              latex: tex`\left(y'_x\right)'_t = \left[\cot\left(\frac{t}{2}\right)\right]'_t = -\frac{1}{\sin^2(t/2)} \cdot \left(\frac{t}{2}\right)'_t = \hlR{-\frac{1}{2\sin^2(t/2)}}`,
              transitionLabel: 'Áp dụng đạo hàm hàm hợp (cot u)\' = -u\' / sin²u với u = t/2',
              explanation: tex`Lấy đạo hàm của $y'_x = \cot\left(\frac{t}{2}\right)$ theo biến $t$ bằng quy tắc hàm hợp: $(\cot u)' = -\frac{u'}{\sin^2 u}$ với $u = \frac{t}{2} \implies u'_t = \frac{1}{2}$. Kết quả là $-\frac{1}{2\sin^2(t/2)}$.`,
              narrationText: 'Bước bốn, để chuẩn bị tử số cho đạo hàm cấp hai, ta lấy đạo hàm của cot t phần 2 theo biến t. Theo quy tắc đạo hàm hàm hợp, kết quả bằng trừ 1 phần sin bình phương t phần 2 nhân với đạo hàm của t phần 2 là 1 phần 2.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-trig-inv-hyp',
                  role: 'prerequisite',
                  whyUsed: 'Công thức đạo hàm (cot u)\' = -1 / sin^2(u).',
                  mappings: [
                    { symbolLatex: tex`(\cot u)'`, expressionLatex: tex`-\frac{1}{\sin^2(t/2)} \cdot u'`, note: 'Có dấu trừ phía trước' }
                  ]
                },
                {
                  formulaId: 'pre-deriv-chain-basic',
                  role: 'prerequisite',
                  whyUsed: 'Nhân với đạo hàm lớp trong (t/2)\' = 1/2.',
                  mappings: [
                    { symbolLatex: tex`u'(t)`, expressionLatex: tex`\left(\frac{t}{2}\right)' = \frac{1}{2}`, note: 'Hệ số 1/2 từ góc chia đôi' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dưới mẫu xuất hiện đúng cụm $2\sin^2(t/2)$ — mà $2\sin^2(t/2)$ chính là $(1 - \cos t)$!`,
                whyThisStep: tex`Đây mới là **TỬ SỐ** $(y'_x)'_t$ của công thức $y''_{xx}$, tuyệt đối chưa phải là $y''_{xx}$!`,
                pitfallToAvoid: tex`Quên nhân hệ số hàm hợp $\left(\frac{t}{2}\right)' = \frac{1}{2}$, hoặc dừng luôn tại đây tưởng đã tính xong $y''_{xx}$!`
              }
            },
            {
              stepIndex: 5,
              title: 'Chia tiếp (y\'_x)\'_t cho x\'_t để tìm đạo hàm cấp 2 chuẩn y\'\'_{xx}',
              actionTag: 'Chia cho x\'_t tìm y\'\'_{xx}',
              latex: tex`y''_{xx} = \frac{\left(y'_x\right)'_t}{\hlA{x'_t}} = \frac{-\dfrac{1}{\hlT{2\sin^2(t/2)}}}{\hlA{1 - \cos t}} = \frac{-\dfrac{1}{\hlR{1 - \cos t}}}{1 - \cos t} = \hlR{-\frac{1}{(1 - \cos t)^2}}`,
              transitionLabel: 'Áp dụng y\'\'_{xx} = (y\'_x)\'_t / x\'_t và thay 2 sin²(t/2) = 1 - cos t',
              explanation: tex`Áp dụng đúng công thức $y''_{xx} = \frac{(y'_x)'_t}{x'_t}$: thay $2\sin^2(t/2) = 1 - \cos t$ ở tử số, rồi chia tiếp cho $x'_t = 1 - \cos t$ dưới mẫu, hai mẫu số nhân gộp thành $y''_{xx} = -\frac{1}{(1 - \cos t)^2}$ (hoặc viết theo góc chia đôi là $-\frac{1}{4\sin^4(t/2)}$).`,
              narrationText: 'Bước năm, bước quyết định không được quên: chia kết quả vừa tính cho x phẩy theo t một lần nữa! Thay 2 sin bình phương t phần 2 trở lại thành 1 trừ cos t, rồi chia tiếp cho x phẩy theo t cũng là 1 trừ cos t, ta thu được y hai phẩy theo x bằng trừ 1 chia cho 1 trừ cos t tất cả bình phương.',
              durationMs: 4900,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch3-inverse-implicit-parametric-deriv',
                  role: 'primary',
                  whyUsed: 'Công thức đạo hàm cấp hai của hàm tham số: y\'\'_{xx} = (y\'_x)\'_t / x\'_t.',
                  mappings: [
                    { symbolLatex: tex`\left(y'_x\right)'_t`, expressionLatex: tex`-\frac{1}{1 - \cos t}`, note: 'Đạo hàm của y\'_x theo t' },
                    { symbolLatex: tex`x'_t`, expressionLatex: tex`1 - \cos t`, note: 'Chia lần thứ hai cho x\'_t' }
                  ]
                },
                {
                  formulaId: 'pre-arith-frac-muldiv',
                  role: 'prerequisite',
                  whyUsed: 'Chia một phân số cho C: (-1/B) / B = -1 / B^2.',
                  mappings: [
                    { symbolLatex: tex`\frac{-1/B}{B}`, expressionLatex: tex`-\frac{1}{(1 - \cos t)^2}`, note: 'Gộp hai tầng mẫu số' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Nhìn dấu của $y''_{xx} = -\frac{1}{(1 - \cos t)^2} < 0$ luôn âm trên $(0, 2\pi)$!`,
                whyThisStep: tex`Ý nghĩa hình học tuyệt đẹp: một nhịp đường Cycloid của điểm trên vành bánh xe lăn luôn úp bề lõm xuống dưới ($y''_{xx} < 0$) như một vòm cầu!`,
                pitfallToAvoid: tex`Lỗi kinh điển: lấy $\frac{y''_{tt}}{x''_{tt}} = \frac{\cos t}{\sin t} = \cot t$ (SAI HOÀN TOÀN 100%!).`
              }
            },
            {
              stepIndex: 6,
              title: 'Thay giá trị tham số t = π/2 để tính giá trị cụ thể của y\'\'_{xx}',
              actionTag: 'Thay t = π/2',
              latex: tex`y''_{xx}\Big|_{t = \frac{\pi}{2}} = -\frac{1}{\left(1 - \hlA{\cos\frac{\pi}{2}}\right)^2} = -\frac{1}{(1 - \hlA{0})^2} = \hlR{-1}`,
              transitionLabel: 'Thay t = π/2 với cos(π/2) = 0',
              explanation: tex`Tại $t = \frac{\pi}{2}$, ta có $\cos\frac{\pi}{2} = 0$, thay vào biểu thức $y''_{xx}$ thu được $-\frac{1}{(1 - 0)^2} = -1$.`,
              narrationText: 'Bước sáu, thay giá trị t bằng pi chia 2 vào công thức đạo hàm cấp hai. Vì cos của pi chia 2 bằng 0, mẫu số bằng 1 trừ 0 tất cả bình phương là 1, vậy giá trị y hai phẩy theo x tại t bằng pi chia 2 bằng trừ 1.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-special-angles',
                  role: 'prerequisite',
                  whyUsed: 'Giá trị lượng giác góc đặc biệt cos(pi/2) = 0.',
                  mappings: [
                    { symbolLatex: tex`\cos\frac{\pi}{2}`, expressionLatex: tex`0`, note: 'Mẫu số bằng 1^2 = 1' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Chỉ thay số $t = \frac{\pi}{2}$ SAU KHI đã hoàn tất toàn bộ các bước lấy đạo hàm theo biến $t$!`,
                whyThisStep: tex`Hoàn thành trọn vẹn cả biểu thức tổng quát lẫn giá trị số tại điểm yêu cầu.`,
                pitfallToAvoid: tex`Thay $t = \frac{\pi}{2}$ vào $y'_x = 1$ ngay từ bước 3 rồi đạo hàm hằng số $1$ ra $0$ (thay số trước khi đạo hàm là tự hủy bài làm!).`
              }
            }
          ]
        },
        {
          id: 'calc1-ch3-ex-implicit-2',
          difficulty: 'trung-binh',
          title: 'Tính đạo hàm cấp 1 và cấp 2 tại một điểm của hàm ẩn F(x, y) = 0',
          problemStatement: tex`Cho hàm ẩn $y = y(x)$ xác định bởi phương trình $e^y + xy - e = 0$. Hãy tính $y'(0)$ và $y''(0)$.`,
          problemLatex: tex`e^y + xy - e = 0 \implies y'(0) = ?, \quad y''(0) = ?`,
          goalSummary: tex`Thay $x = 0$ vào phương trình gốc để tìm tung độ $y(0)$, đạo hàm hai vế theo $x$ (coi $y = y(x)$ là hàm hợp) rồi thay số tìm $y'(0)$, tiếp tục đạo hàm lần 2 phương trình phẳng đó theo $x$ rồi thay $(0, y(0), y'(0))$ tìm $y''(0)$.`,
          finalAnswerLatex: tex`y(0) = 1, \quad y'(0) = -\frac{1}{e}, \quad y''(0) = \frac{1}{e^2}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Thay x = 0 vào phương trình gốc để tìm giá trị ban đầu y(0)',
              actionTag: 'Tìm tung độ y(0)',
              latex: tex`x = 0 \implies e^{y(0)} + \hlC{0 \cdot y(0)} - e = 0 \iff e^{y(0)} = e^1 \iff \hlR{y(0) = 1}`,
              transitionLabel: 'Đề bài xuất phát & Thế x = 0 vào phương trình hàm ẩn',
              explanation: tex`Trong các bài toán hàm ẩn tại điểm $x_0 = 0$, công thức đạo hàm luôn chứa cả $x$ lẫn $y$, nên bước đầu tiên BẮT BUỘC là thay $x = 0$ vào phương trình gốc $e^y + xy - e = 0$ để tìm $y(0)$: ta có $e^{y(0)} = e \iff y(0) = 1$.`,
              narrationText: 'Bước một, trước khi lấy đạo hàm, ta thay x bằng 0 vào phương trình gốc để tìm giá trị y tại 0. Hạng tử 0 nhân y bằng 0, còn lại e mũ y tại 0 trừ e bằng 0, giải ra y tại 0 bằng 1.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-log-def-ln',
                  role: 'prerequisite',
                  whyUsed: 'Tính đơn ánh của hàm mũ e^u: e^{y(0)} = e^1 khi và chỉ khi y(0) = 1.',
                  mappings: [
                    { symbolLatex: tex`e^{y(0)} = e`, expressionLatex: tex`y(0) = 1`, note: 'Điểm gốc (x_0, y_0) = (0, 1)' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đề chỉ cho hoành độ $x_0 = 0$ mà chưa cho tung độ $y_0 = y(0)$.`,
                whyThisStep: tex`Có sẵn $y(0) = 1$ ngay từ đầu giúp lát nữa thay số thẳng vào dòng đạo hàm mà không cần biến đổi phân thức dài dòng!`,
                pitfallToAvoid: tex`Quên tính $y(0)$, đến lúc đạo hàm ra $e^y y' + y + xy' = 0$ lại loay hoay không biết thay $y$ bằng bao nhiêu.`
              }
            },
            {
              stepIndex: 2,
              title: 'Lấy đạo hàm cả hai vế của phương trình theo biến độc lập x (lần 1)',
              actionTag: 'Đạo hàm hai vế lần 1',
              latex: tex`\left(e^y + xy - e\right)'_x = 0 \iff \hlR{e^y \cdot y'} + \hlR{\left(1 \cdot y + x \cdot y'\right)} - 0 = 0`,
              transitionLabel: 'Đạo hàm theo x: nhớ y = y(x) là hàm hợp và (xy)\' là đạo hàm tích',
              explanation: tex`Đạo hàm từng số hạng theo $x$: Hạng tử thứ nhất là hàm hợp $(e^{y(x)})'_x = e^y \cdot y'$. Hạng tử thứ hai là tích hai hàm của $x$: $(x \cdot y(x))'_x = (x)' y + x (y)' = y + x y'$. Hằng số $(-e)' = 0$.`,
              narrationText: 'Bước hai, lấy đạo hàm cả hai vế của phương trình theo biến x. Vì y là hàm của x nên đạo hàm của e mũ y bằng e mũ y nhân với y phẩy. Đạo hàm của tích x nhân y bằng 1 nhân y cộng x nhân y phẩy. Đạo hàm hằng số trừ e bằng 0.',
              durationMs: 4700,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch3-inverse-implicit-parametric-deriv',
                  role: 'primary',
                  whyUsed: 'Phương pháp đạo hàm trực tiếp hai vế cho hàm ẩn y = y(x).',
                  mappings: [
                    { symbolLatex: tex`F(x, y(x)) = 0`, expressionLatex: tex`e^y y' + y + x y' = 0`, note: 'Hệ thức đạo hàm cấp 1 dạng phẳng' }
                  ]
                },
                {
                  formulaId: 'pre-deriv-chain-basic',
                  role: 'prerequisite',
                  whyUsed: 'Quy tắc hàm hợp (e^{y(x)})\' = e^y * y\'(x).',
                  mappings: [
                    { symbolLatex: tex`u(x)`, expressionLatex: tex`y(x)`, note: 'Phải nhân thêm y\'' }
                  ]
                },
                {
                  formulaId: 'pre-deriv-rules',
                  role: 'prerequisite',
                  whyUsed: 'Quy tắc đạo hàm của một tích (x * y)\' = x\'*y + x*y\' = y + x*y\'.',
                  mappings: [
                    { symbolLatex: tex`(uv)'`, expressionLatex: tex`1 \cdot y + x \cdot y'`, note: 'u = x, v = y(x)' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mỗi lần đạo hàm chữ $y$ theo $x$ phải sinh ra một cái đuôi $y'$.`,
                whyThisStep: tex`Giữ nguyên phương trình phẳng $e^y y' + y + x y' = 0$ vừa dùng để thay số tính $y'(0)$, vừa dùng để đạo hàm tiếp lần 2 cực sướng!`,
                pitfallToAvoid: tex`Viết $(e^y)'_x = e^y$ (quên nhân $y'$!) hoặc $(xy)'_x = x y'$ (quên số hạng $+y$!).`
              }
            },
            {
              stepIndex: 3,
              title: 'Thay x = 0 và y(0) = 1 vào hệ thức đạo hàm cấp 1 để tìm y\'(0)',
              actionTag: 'Thay số tìm y\'(0)',
              latex: tex`x = 0, \; y(0) = 1 \implies e^1 \cdot y'(0) + 1 + \hlC{0 \cdot y'(0)} = 0 \iff e \cdot y'(0) = \hlM{-1} \iff \hlR{y'(0) = -\frac{1}{e}}`,
              transitionLabel: 'Thế x = 0, y = 1 vào e^y·y\' + y + x·y\' = 0',
              explanation: tex`Thay $x = 0$ và $y(0) = 1$ trực tiếp vào phương trình bước 2: $e^1 \cdot y'(0) + 1 + 0 = 0 \iff e \cdot y'(0) = -1 \iff y'(0) = -\frac{1}{e}$.`,
              narrationText: 'Bước ba, thay trực tiếp x bằng 0 và y tại 0 bằng 1 vào phương trình vừa đạo hàm, ta được e nhân y phẩy tại 0 cộng 1 cộng 0 bằng 0. Chuyển vế giải ra ngay y phẩy tại 0 bằng trừ 1 phần e.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-transpose',
                  role: 'prerequisite',
                  whyUsed: 'Chuyển +1 sang vế phải thành -1 và chia cho e != 0.',
                  mappings: [
                    { symbolLatex: tex`e \cdot y'(0) + 1 = 0`, expressionLatex: tex`y'(0) = -\frac{1}{e}`, note: 'Giá trị đạo hàm cấp 1 tại x = 0' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Kiểm tra chéo với công thức $-\frac{F'_x}{F'_y} = -\frac{y}{e^y + x}$ tại $(0, 1)$: ra đúng $-\frac{1}{e^1 + 0} = -\frac{1}{e}$!`,
                whyThisStep: tex`Ta đã có bộ ba số liệu $(x_0, y_0, y'_0) = \left(0, 1, -\frac{1}{e}\right)$ sẵn sàng cho đạo hàm cấp 2.`,
                pitfallToAvoid: tex`Rút $y' = -\frac{y}{e^y + x}$ rồi đem phân thức này đi đạo hàm thương tìm $y''$ (tự làm khó mình gấp 3 lần!).`
              }
            },
            {
              stepIndex: 4,
              title: 'Đạo hàm tiếp hai vế hệ thức phẳng e^y·y\' + y + x·y\' = 0 theo x (lần 2)',
              actionTag: 'Đạo hàm hai vế lần 2',
              latex: tex`\left(\hlT{e^y \cdot y'} + y + \hlT{x \cdot y'}\right)'_x = 0 \iff \hlR{\left[e^y y' \cdot y' + e^y \cdot y''\right]} + y' + \hlR{\left[1 \cdot y' + x \cdot y''\right]} = 0`,
              transitionLabel: 'Áp dụng đạo hàm tích cho cả (e^y · y\') và (x · y\')',
              explanation: tex`Đạo hàm tiếp phương trình ở bước 2 theo biến $x$: Cụm thứ nhất $(e^y \cdot y')'_x = (e^y)'_x y' + e^y (y')'_x = (e^y y')y' + e^y y'' = e^y (y')^2 + e^y y''$. Cụm giữa $(y)'_x = y'$. Cụm thứ ba $(x \cdot y')'_x = 1 \cdot y' + x \cdot y''$.`,
              narrationText: 'Bước bốn, lấy đạo hàm theo x thêm một lần nữa trên chính phương trình phẳng ở bước hai. Chú ý áp dụng quy tắc đạo hàm tích cho hai cụm: đạo hàm của e mũ y nhân y phẩy bằng e mũ y nhân y phẩy tất cả nhân y phẩy, cộng với e mũ y nhân y hai phẩy. Đạo hàm của y là y phẩy. Đạo hàm của x nhân y phẩy bằng 1 nhân y phẩy cộng x nhân y hai phẩy.',
              durationMs: 5000,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-rules',
                  role: 'prerequisite',
                  whyUsed: 'Áp dụng quy tắc đạo hàm tích (U*V)\' = U\'V + UV\' cho hai tích (e^y * y\') và (x * y\').',
                  mappings: [
                    { symbolLatex: tex`(e^y \cdot y')'_x`, expressionLatex: tex`e^y (y')^2 + e^y y''`, note: 'U = e^y => U\' = e^y * y\'; V = y\' => V\' = y\'\'' },
                    { symbolLatex: tex`(x \cdot y')'_x`, expressionLatex: tex`y' + x y''`, note: 'U = x => U\' = 1; V = y\' => V\' = y\'\'' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Có tới HAI số hạng $y'$ rời ở giữa ($+y' + y' = +2y'$)!`,
                whyThisStep: tex`Không một cái mẫu số bình phương nào xuất hiện — toàn bộ phương trình chỉ là tổng đơn giản các tích!`,
                pitfallToAvoid: tex`Đạo hàm $(e^y \cdot y')'_x$ viết thiếu thành $e^y y''$ (quên rằng cả $e^y$ lẫn $y'$ đều phụ thuộc vào $x$ nên phải dùng đạo hàm tích!).`
              }
            },
            {
              stepIndex: 5,
              title: 'Thu gọn phương trình cấp 2 và thay x = 0, y(0) = 1, y\'(0) = −1/e',
              actionTag: 'Thu gọn & Thay bộ 3 số',
              latex: tex`e^y(y')^2 + (e^y + x)y'' + 2y' = 0 \xrightarrow{x=0,\; y=1,\; y'=-\frac{1}{e}} e^1 \cdot \hlA{\left(-\frac{1}{e}\right)^2} + (e^1 + 0)y''(0) + 2\hlA{\left(-\frac{1}{e}\right)} = 0`,
              transitionLabel: 'Gộp y\' + y\' = 2y\' rồi thế x = 0, y(0) = 1, y\'(0) = -1/e',
              explanation: tex`Thu gọn $y' + y' = 2y'$ và nhóm $(e^y + x)y''$, sau đó thay $x = 0$, $y(0) = 1$ và $y'(0) = -\frac{1}{e}$ vào từng vị trí tương ứng.`,
              narrationText: 'Bước năm, gộp hai hạng tử y phẩy ở giữa thành 2 y phẩy, rồi thay đồng loạt x bằng 0, y bằng 1 và y phẩy bằng trừ 1 phần e vào phương trình.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch3-inverse-implicit-parametric-deriv',
                  role: 'primary',
                  whyUsed: 'Thế các giá trị đã biết (x_0, y_0, y\'_0) vào hệ thức vi phân cấp 2 của hàm ẩn.',
                  mappings: [
                    { symbolLatex: tex`(x_0, y_0, y'_0)`, expressionLatex: tex`\left(0, \; 1, \; -\frac{1}{e}\right)`, note: 'Chỉ còn ẩn duy nhất y\'\'(0)' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mọi chữ $x, y, y'$ đều đã biến thành hằng số theo $e$, chỉ còn duy nhất ẩn bậc nhất $y''(0)$!`,
                whyThisStep: tex`Chuẩn bị thu gọn lũy thừa của $e$ để giải $y''(0)$.`,
                pitfallToAvoid: tex`Quên bình phương dấu trừ trong $\left(-\frac{1}{e}\right)^2 = +\frac{1}{e^2}$.`
              }
            },
            {
              stepIndex: 6,
              title: 'Rút gọn các phân số chứa e và giải ra kết quả y\'\'(0)',
              actionTag: 'Giải tìm y\'\'(0)',
              latex: tex`e \cdot \frac{1}{e^2} + e \cdot y''(0) - \frac{2}{e} = 0 \iff \frac{1}{e} - \frac{2}{e} + e \cdot y''(0) = 0 \iff e \cdot y''(0) = \hlM{\frac{1}{e}} \iff \hlR{y''(0) = \frac{1}{e^2}}`,
              transitionLabel: 'Rút gọn e/e² = 1/e, trừ 2/e rồi chia hai vế cho e',
              explanation: tex`Ta có $e \cdot \frac{1}{e^2} = \frac{1}{e}$. Kết hợp $\frac{1}{e} - \frac{2}{e} = -\frac{1}{e}$, chuyển vế sang phải thành $+\frac{1}{e}$, rồi chia hai vế cho $e$ thu được $y''(0) = \frac{1}{e^2}$.`,
              narrationText: 'Bước sáu, rút gọn e nhân 1 phần e bình phương thành 1 phần e. Lấy 1 phần e trừ 2 phần e được trừ 1 phần e, chuyển sang vế phải thành cộng 1 phần e, rồi chia cả hai vế cho e, ta thu được kết quả cuối cùng y hai phẩy tại 0 bằng 1 phần e bình phương.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: 'Rút gọn lũy thừa cùng cơ số e / e^2 = 1 / e và (1/e) / e = 1 / e^2.',
                  mappings: [
                    { symbolLatex: tex`\frac{e}{e^2}`, expressionLatex: tex`\frac{1}{e}`, note: 'Số hạng đầu tiên' },
                    { symbolLatex: tex`\frac{1/e}{e}`, expressionLatex: tex`\frac{1}{e^2}`, note: 'Đáp số y\'\'(0)' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đáp số gọn đẹp $y''(0) = \frac{1}{e^2} > 0$.`,
                whyThisStep: tex`Bạn có thể tự tin giải mọi bài hàm ẩn cấp 2 trong vòng chưa đầy 2 phút bằng quy trình "đạo hàm phẳng – thế số từng nấc" này!`,
                pitfallToAvoid: tex`Chia $\frac{1}{e}$ cho $e$ mà viết nhầm thành $\frac{e}{e} = 1$ thay vì $\frac{1}{e^2}$!`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'calc1-ch3-q2-1',
          question: tex`Cho hàm số $y = f(x) = x^3 + 2x + 1$ đồng biến trên $\mathbb{R}$ và có hàm ngược $x = f^{-1}(y)$. Giá trị đạo hàm của hàm ngược tại điểm $y_0 = 4$, tức là $\left(f^{-1}\right)'(4)$, bằng bao nhiêu?`,
          options: [
            tex`$\frac{1}{50}$`,
            tex`$\frac{1}{5}$`,
            tex`$5$`,
            tex`$\frac{1}{3}$`
          ],
          correctIndex: 1,
          explanation: tex`**Cẩn thận bẫy thay nhầm $y_0 = 4$ vào $f'$!** Giải $f(x_0) = 4 \iff x_0^3 + 2x_0 + 1 = 4 \iff x_0 = 1$. Ta có $f'(x) = 3x^2 + 2 \implies f'(1) = 3(1)^2 + 2 = 5$. Theo công thức đạo hàm hàm ngược: $(f^{-1})'(4) = \frac{1}{f'(1)} = \frac{1}{5}$! (Ai thay nhầm $f'(4) = 50$ sẽ khoanh nhầm $\frac{1}{50}$!).`
        },
        {
          id: 'calc1-ch3-q2-2',
          question: tex`Cho đường cong tham số $\begin{cases} x(t) = t^2 \\ y(t) = t^3 \end{cases}$ với $t > 0$. Đạo hàm cấp hai $y''_{xx}$ theo biến $x$ tại $t = 2$ có giá trị bằng bao nhiêu?`,
          options: [
            tex`$3$`,
            tex`$\frac{3}{2}$`,
            tex`$\frac{3}{8}$`,
            tex`$\frac{3}{4}$`
          ],
          correctIndex: 2,
          explanation: tex`Ta có $x'_t = 2t, \; y'_t = 3t^2 \implies y'_x = \frac{3t^2}{2t} = \frac{3}{2}t$. Đạo hàm cấp hai: $y''_{xx} = \frac{(y'_x)'_t}{x'_t} = \frac{(3t/2)'_t}{2t} = \frac{3/2}{2t} = \frac{3}{4t}$. Thay $t = 2$ được $y''_{xx} = \frac{3}{8}$! (Nếu ai dùng công thức sai $\frac{y''_{tt}}{x''_{tt}} = \frac{6t}{2} = 3t = 6$ hoặc quên chia $2t$ ra $\frac{3}{2}$ là sai ngay!).`
        }
      ]
    },

    // =========================================================================
    // 3. PHƯƠNG PHÁP LẤY LOGARIT HAI VẾ TÍNH ĐẠO HÀM y = u(x)^{v(x)}
    // =========================================================================
    {
      id: 'calc1-ch3-logarithmic-differentiation',
      kind: 'main',
      courseId: 'calc1',
      chapterId: 'calc1-ch3-derivatives-differentials',
      order: 3,
      title: 'Phương pháp Lấy Logarit Hai vế Tính Đạo hàm Hàm Lũy thừa – Mũ y = u(x)^{v(x)}',
      shortTitle: 'Đạo hàm lấy ln hai vế u(x)^v(x)',
      level: 'trung-binh',
      universityTopic: 'Giải tích 1 — Đạo hàm logarit cho hàm lũy thừa - mũ và tích thương phức tạp',
      formulaLatex: tex`y = u(x)^{v(x)} \xrightarrow{\ln 2 \text{ vế}} \ln y = v(x)\ln u(x) \xrightarrow{d/dx} \frac{y'}{y} = v' \ln u + v \frac{u'}{u} \implies y' = u^v \left(v' \ln u + v \frac{u'}{u}\right)`,
      conditionsLatex: tex`u(x) > 0 \text{ và } u(x), v(x) \text{ khả vi. Với tích/thương các biểu thức có dấu bất kỳ } \neq 0, \text{ lấy } \ln|y| \text{ hai vế: } (\ln|y|)' = \frac{y'}{y}.`,
      plainLanguage: tex`Hàm **$y = u(x)^{v(x)}$** (như $x^x$, $(\sin x)^{\tan x}$, $x^{\ln x}$) là "quái vật lai": nó **KHÔNG PHẢI** hàm lũy thừa $(x^\alpha)' = \alpha x^{\alpha-1}$ (vì số mũ chứa $x$), cũng **KHÔNG PHẢI** hàm mũ $(a^x)' = a^x \ln a$ (vì cơ số cũng chứa $x$)! Cách thuần phục cực dễ là **lấy $\ln$ hai vế** ($\ln y = v \ln u$) để kéo số mũ $v(x)$ xuống đất thành phép nhân, đạo hàm hai vế theo quy tắc tích $(\ln y)' = \frac{y'}{y}$, rồi nhân trả $y = u^v$ sang vế phải! Bạn cũng có thể hiểu kết quả cuối cùng đẹp như một định luật đối xứng: **Đạo hàm của $u^v$ chính bằng tổng của (coi $v$ là hằng số đạo hàm theo lũy thừa) CỘNG VỚI (coi $u$ là hằng số đạo hàm theo hàm mũ)**: $v u^{v-1} u' + u^v \ln u \cdot v'$!`,
      miniExampleLatex: tex`y = x^x \; (x > 0) \implies \ln y = x \ln x \implies \frac{y'}{y} = 1 \cdot \ln x + x \cdot \frac{1}{x} = \ln x + 1 \implies y' = x^x(\ln x + 1)`,
      miniExampleNote: tex`Tuyệt đối không phải $x \cdot x^{x-1} = x^x$, cũng không phải $x^x \ln x$, mà là tổng của cả hai: $x^x(\ln x + 1)$!`,
      variants: [
        {
          title: 'Cách 2 tương đương: Mũ hóa trực tiếp qua cơ số e rồi dùng đạo hàm hàm hợp',
          latex: tex`y = u(x)^{v(x)} = e^{v(x) \ln u(x)} \implies y' = e^{v \ln u} \cdot \left(v \ln u\right)' = u^v \left(v' \ln u + v \frac{u'}{u}\right)`,
          note: tex`Viết $u^v = e^{v \ln u}$ rất tiện khi biểu thức $u^v$ chỉ là một số hạng nằm trong một tổng lớn kiểu $y = x^{\sin x} + (\sin x)^x$ (vì tổng không lấy $\ln$ gộp hai vế ngay được!).`
        },
        {
          title: 'Đạo hàm logarit cho tích – thương nhiều thừa số căn thức cồng kềnh',
          latex: tex`y = \frac{A^{\alpha} \cdot B^{\beta}}{C^{\gamma}} \implies \ln|y| = \alpha\ln|A| + \beta\ln|B| - \gamma\ln|C| \implies y' = y\left(\alpha\frac{A'}{A} + \beta\frac{B'}{B} - \gamma\frac{C'}{C}\right)`,
          note: tex`Biến mọi phép nhân, phép chia và căn bậc $n$ thành phép cộng trừ đơn giản trước khi đạo hàm — cứu tinh cho các phân thức chứa 3–4 căn thức!`
        }
      ],
      patternRecognition: [
        tex`Biến số $x$ xuất hiện đồng thời ở CẢ cơ số lẫn số mũ: $x^x$, $x^{\sin x}$, $(\cos x)^x$, $(x^2 + 1)^{\arctan x}$, $(\ln x)^x$.`,
        tex`Tổng của hai hàm lũy thừa – mũ như $y = x^{\tan x} + (\tan x)^x$: CẤM lấy $\ln y = \ln(A + B)$ (vì $\ln$ của tổng không tách được!), hãy mũ hóa từng số hạng $y = e^{\tan x \ln x} + e^{x \ln(\tan x)}$ rồi đạo hàm từng số hạng!`,
        tex`Phân thức có tích nhiều ngoặc mũ cao và căn bậc $3, 4, 5$ như $y = \frac{(x+1)^3 \sqrt[4]{x-2}}{(2x+5)^6}$: lấy $\ln|y|$ hai vế.`
      ],
      patternKeywords: [
        'lay logarit hai ve', 'dao ham logarit', 'u(x)^v(x)', 'x^x', 'ham luy thua mu', 'ln|y|', 'y\'/y'
      ],
      examTips: [
        tex`Sau khi đạo hàm ra $\frac{y'}{y} = \dots$ và nhân $y$ sang vế phải, **BẮT BUỘC phải thay lại chữ $y$ bằng biểu thức theo $x$ ban đầu** (ví dụ thay $y = (\sin x)^{\cos x}$), đừng bỏ dở chữ $y$ trong đáp số cuối cùng!`,
        tex`Mẹo kiểm tra nhanh không bao giờ sót số hạng: Đạo hàm của $u^v$ LUÔN CÓ **2 Cụm** (1 cụm chứa $\ln u$ và 1 cụm không chứa $\ln$). Nếu kết quả của bạn chỉ có 1 cụm là chắc chắn đã dùng nhầm công thức sơ cấp!`
      ],
      classicMistakes: [
        tex`Áp dụng nhầm công thức lũy thừa $(x^n)' = n x^{n-1}$ cho $(x^x)' = x \cdot x^{x-1} = x^x$ (thiếu hẳn cụm $x^x \ln x$!), hoặc áp dụng nhầm công thức hàm mũ $(a^x)' = a^x \ln a$ cho $(x^x)' = x^x \ln x$ (thiếu hẳn cụm $+x^x$!).`,
        tex`Gặp $y = u_1^{v_1} + u_2^{v_2}$, lấy $\ln$ hai vế rồi bịa công thức $\ln(A + B) = \ln A + \ln B$ (tội đồ đại số!). Với tổng hai cụm, phải đặt $y = y_1 + y_2$ tính riêng $y'_1, y'_2$ hoặc viết $e^{v_1 \ln u_1} + e^{v_2 \ln u_2}$!`,
        tex`Đạo hàm vế trái $(\ln y)'_x$ mà viết bằng $\frac{1}{y}$ (quên nhân $y'$ của hàm hợp!) hoặc viết bằng $y'$ luôn (quên chia $y$!).`
      ],
      prerequisiteIds: [
        'pre-log-def-ln',
        'pre-log-product-quotient-power',
        'pre-deriv-rules',
        'pre-deriv-chain-basic',
        'pre-deriv-exp-log',
        'pre-deriv-trig-inv-hyp'
      ],
      relatedFormulaIds: [
        'calc1-ch1-power-indeterminate-forms',
        'calc1-ch3-inverse-implicit-parametric-deriv'
      ],
      workedExamples: [
        {
          id: 'calc1-ch3-ex-logdiff-1',
          difficulty: 'trung-binh',
          title: 'Tính đạo hàm hàm lũy thừa – mũ y = (sin x)^{tan x} bằng phương pháp lấy ln hai vế',
          problemStatement: tex`Cho hàm số $y = (\sin x)^{\tan x}$ xác định trên khoảng $x \in \left(0, \frac{\pi}{2}\right)$. Hãy tính đạo hàm $y'(x)$ và giá trị $y'\left(\frac{\pi}{4}\right)$.`,
          problemLatex: tex`y = (\sin x)^{\tan x}, \quad x \in \left(0, \frac{\pi}{2}\right) \implies y'(x) = ?, \;\; y'\left(\frac{\pi}{4}\right) = ?`,
          goalSummary: tex`Kiểm tra điều kiện dương $y > 0$, lấy $\ln$ hai vế hạ số mũ $\tan x$ xuống, lấy đạo hàm hai vế theo $x$ bằng quy tắc hàm hợp và quy tắc tích, rút gọn lượng giác rồi nhân trả $y = (\sin x)^{\tan x}$ và thay $x = \frac{\pi}{4}$.`,
          finalAnswerLatex: tex`y'(x) = (\sin x)^{\tan x} \left[\frac{\ln(\sin x)}{\cos^2 x} + 1\right], \qquad y'\left(\frac{\pi}{4}\right) = \frac{1 - \ln 2}{\sqrt{2}}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Kiểm tra điều kiện cơ số dương và lấy logarit tự nhiên ln cả hai vế',
              actionTag: 'Lấy ln hai vế',
              latex: tex`x \in \left(0, \frac{\pi}{2}\right) \implies \sin x > 0, \; y > 0 \implies \ln y = \ln\left[(\sin x)^{\tan x}\right] = \hlR{\tan x \cdot \ln(\sin x)}`,
              transitionLabel: 'Đề bài xuất phát & Áp dụng ln(u^v) = v · ln u',
              explanation: tex`Với $x \in \left(0, \frac{\pi}{2}\right)$, cơ số $\sin x > 0$ nên $y = (\sin x)^{\tan x} > 0$. Lấy logarit tự nhiên hai vế và áp dụng quy tắc $\ln(M^\alpha) = \alpha \ln M$, số mũ $\tan x$ được hạ xuống thành thừa số nhân $\tan x \cdot \ln(\sin x)$.`,
              narrationText: 'Bước một, trên khoảng mở từ 0 đến pi chia 2 thì sin x luôn dương nên y luôn dương. Ta lấy logarit tự nhiên hai vế và dùng quy tắc hạ số mũ của logarit, thu được ln y bằng tan x nhân với ln của sin x.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch3-logarithmic-differentiation',
                  role: 'primary',
                  whyUsed: 'Bước mở đầu phương pháp đạo hàm logarit: lấy ln hai vế để chuyển lũy thừa u^v thành tích v * ln(u).',
                  mappings: [
                    { symbolLatex: tex`u(x)`, expressionLatex: tex`\sin x > 0`, note: 'Cơ số chứa biến x' },
                    { symbolLatex: tex`v(x)`, expressionLatex: tex`\tan x`, note: 'Số mũ chứa biến x' }
                  ]
                },
                {
                  formulaId: 'pre-log-product-quotient-power',
                  role: 'prerequisite',
                  whyUsed: 'Tính chất logarit của lũy thừa: ln(u^v) = v * ln(u).',
                  mappings: [
                    { symbolLatex: tex`\ln(M^\alpha)`, expressionLatex: tex`\tan x \cdot \ln(\sin x)`, note: 'Hạ mũ thành tích' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Biến $x$ nằm ở cả cơ số $\sin x$ và số mũ $\tan x$.`,
                whyThisStep: tex`Sau khi lấy $\ln$, phép lũy thừa khó chịu biến mất, chỉ còn tích quen thuộc của hai hàm một biến!`,
                pitfallToAvoid: tex`Viết nhầm $\ln\left[(\sin x)^{\tan x}\right] = (\ln \sin x)^{\tan x}$ (chỉ hạ mũ khi mũ nằm BÊN TRONG dấu $\ln$!).`
              }
            },
            {
              stepIndex: 2,
              title: 'Lấy đạo hàm hai vế theo biến x bằng quy tắc hàm hợp và quy tắc tích',
              actionTag: 'Đạo hàm hai vế theo x',
              latex: tex`(\ln y)'_x = \left[\tan x \cdot \ln(\sin x)\right]'_x \iff \hlR{\frac{y'}{y}} = \hlT{(\tan x)'}\ln(\sin x) + \tan x \cdot \hlT{\left[\ln(\sin x)\right]'}`,
              transitionLabel: 'Áp dụng (ln y)\' = y\'/y ở vế trái và (U·V)\' = U\'V + UV\' ở vế phải',
              explanation: tex`Ở vế trái, $y = y(x)$ là hàm của $x$ nên theo quy tắc đạo hàm hàm hợp $(\ln y)'_x = \frac{1}{y} \cdot y' = \frac{y'}{y}$. Ở vế phải, áp dụng công thức đạo hàm của một tích $(U \cdot V)' = U'V + UV'$ với $U = \tan x$ và $V = \ln(\sin x)$.`,
              narrationText: 'Bước hai, lấy đạo hàm cả hai vế theo biến x. Vế trái là hàm hợp ln của y nên đạo hàm bằng y phẩy chia y. Vế phải áp dụng quy tắc đạo hàm của một tích: đạo hàm tan x nhân ln sin x, cộng với tan x nhân đạo hàm của ln sin x.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-chain-basic',
                  role: 'prerequisite',
                  whyUsed: 'Đạo hàm hàm hợp cho vế trái: (ln y(x))\' = y\'(x) / y(x).',
                  mappings: [
                    { symbolLatex: tex`(\ln u)'`, expressionLatex: tex`\frac{y'}{y}`, note: 'u = y(x)' }
                  ]
                },
                {
                  formulaId: 'pre-deriv-rules',
                  role: 'prerequisite',
                  whyUsed: 'Quy tắc đạo hàm của tích (U*V)\' = U\'V + UV\'.',
                  mappings: [
                    { symbolLatex: tex`U`, expressionLatex: tex`\tan x`, note: 'Thừa số thứ nhất' },
                    { symbolLatex: tex`V`, expressionLatex: tex`\ln(\sin x)`, note: 'Thừa số thứ hai' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Vế trái luôn ra cụm chuẩn $\frac{y'}{y}$.`,
                whyThisStep: tex`Tách riêng bước viết cấu trúc $(UV)' = U'V + UV'$ trước khi tính từng đạo hàm con giúp không bao giờ nhầm lẫn giữa các lớp hàm hợp.`,
                pitfallToAvoid: tex`Viết vế trái là $y'$ thay vì $\frac{y'}{y}$!`
              }
            },
            {
              stepIndex: 3,
              title: 'Tính chi tiết các đạo hàm thành phần (tan x)\' và [ln(sin x)]\'',
              actionTag: 'Tính đạo hàm thành phần',
              latex: tex`\begin{cases} (\tan x)' = \hlR{\dfrac{1}{\cos^2 x}} \\ \left[\ln(\sin x)\right]' = \dfrac{(\sin x)'}{\sin x} = \hlR{\dfrac{\cos x}{\sin x}} \end{cases} \implies \frac{y'}{y} = \frac{\ln(\sin x)}{\cos^2 x} + \tan x \cdot \frac{\cos x}{\sin x}`,
              transitionLabel: 'Thay (tan x)\' = 1/cos²x và [ln(sin x)]\' = cos x / sin x',
              explanation: tex`Ta có $(\tan x)' = \frac{1}{\cos^2 x}$, và theo công thức đạo hàm hàm hợp $(\ln u)' = \frac{u'}{u}$ với $u = \sin x$ ta được $[\ln(\sin x)]' = \frac{\cos x}{\sin x}$. Thay cả hai vào vế phải.`,
              narrationText: 'Bước ba, tính từng đạo hàm thành phần: đạo hàm của tan x bằng 1 chia cos bình phương x; đạo hàm của hàm hợp ln sin x bằng đạo hàm sin x chia cho sin x, tức là cos x chia sin x.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-trig-inv-hyp',
                  role: 'prerequisite',
                  whyUsed: 'Bảng đạo hàm lượng giác: (tan x)\' = 1 / cos^2(x) và (sin x)\' = cos x.',
                  mappings: [
                    { symbolLatex: tex`(\tan x)'`, expressionLatex: tex`\frac{1}{\cos^2 x}`, note: 'Đạo hàm của số mũ' }
                  ]
                },
                {
                  formulaId: 'pre-deriv-exp-log',
                  role: 'prerequisite',
                  whyUsed: 'Đạo hàm hàm hợp logarit: (ln u)\' = u\' / u với u = sin x.',
                  mappings: [
                    { symbolLatex: tex`\frac{u'}{u}`, expressionLatex: tex`\frac{\cos x}{\sin x}`, note: 'Chính là cot x' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Ở cụm thứ hai xuất hiện tích $\tan x \cdot \frac{\cos x}{\sin x} = \tan x \cdot \cot x$!`,
                whyThisStep: tex`Tích $\tan x \cdot \cot x$ rút gọn sạch trơn bằng số $1$!`,
                pitfallToAvoid: tex`Tính $[\ln(\sin x)]' = \frac{1}{\sin x}$ (quên nhân đạo hàm lớp trong $(\sin x)' = \cos x$!).`
              }
            },
            {
              stepIndex: 4,
              title: 'Rút gọn tích lượng giác tan x · (cos x / sin x) = 1 ở vế phải',
              actionTag: 'Triệt tiêu lượng giác',
              latex: tex`\frac{y'}{y} = \frac{\ln(\sin x)}{\cos^2 x} + \frac{\hlC{\sin x}}{\hlC{\cos x}} \cdot \frac{\hlC{\cos x}}{\hlC{\sin x}} = \hlR{\frac{\ln(\sin x)}{\cos^2 x} + 1}`,
              transitionLabel: 'Viết tan x = sin x / cos x và giản ước bằng 1',
              explanation: tex`Thay $\tan x = \frac{\sin x}{\cos x}$ vào hạng tử thứ hai: $\frac{\sin x}{\cos x} \cdot \frac{\cos x}{\sin x} = 1$. Biểu thức vế phải gọn lại thành $\frac{\ln(\sin x)}{\cos^2 x} + 1$.`,
              narrationText: 'Bước bốn, thay tan x bằng sin x chia cos x ở hạng tử thứ hai, cả sin x và cos x ở tử và mẫu triệt tiêu hoàn toàn cho nhau, chỉ còn lại đúng số 1.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-fundamental',
                  role: 'prerequisite',
                  whyUsed: 'Hệ thức lượng giác cơ bản tan x * cot x = 1.',
                  mappings: [
                    { symbolLatex: tex`\tan x \cdot \cot x`, expressionLatex: tex`\frac{\sin x}{\cos x} \cdot \frac{\cos x}{\sin x} = 1`, note: 'Rút gọn tối giản' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hạng tử thứ hai biến thành số $1$ gọn gàng.`,
                whyThisStep: tex`Luôn rút gọn tối giản phần trong ngoặc trước khi nhân trả $y$ sang vế phải.`,
                pitfallToAvoid: tex`Triệt tiêu hết cả tử và mẫu mà viết bằng $0$ thay vì bằng $1$!`
              }
            },
            {
              stepIndex: 5,
              title: 'Nhân y sang vế phải và thế lại y = (sin x)^{tan x} để hoàn tất y\'(x)',
              actionTag: 'Nhân trả y & Thế theo x',
              latex: tex`y' = \hlT{y}\left[\frac{\ln(\sin x)}{\cos^2 x} + 1\right] = \hlR{(\sin x)^{\tan x}\left[\frac{\ln(\sin x)}{\cos^2 x} + 1\right]}`,
              transitionLabel: 'Nhân hai vế với y và thay y = (sin x)^{tan x}',
              explanation: tex`Nhân hai vế với $y$ và thay biểu thức tường minh $y = (\sin x)^{\tan x}$ vào, ta thu được công thức đạo hàm hoàn chỉnh $y'(x) = (\sin x)^{\tan x}\left[\frac{\ln(\sin x)}{\cos^2 x} + 1\right]$.`,
              narrationText: 'Bước năm, nhân mẫu số y từ vế trái sang vế phải và thay lại y bằng biểu thức gốc sin x tất cả mũ tan x, ta có công thức hoàn chỉnh của đạo hàm y phẩy x.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch3-logarithmic-differentiation',
                  role: 'primary',
                  whyUsed: 'Hoàn tất công thức y\' = u^v * (v\' ln u + v u\' / u).',
                  mappings: [
                    { symbolLatex: tex`u^v`, expressionLatex: tex`(\sin x)^{\tan x}`, note: 'Nhân trả hàm gốc y' },
                    { symbolLatex: tex`v' \ln u + v \frac{u'}{u}`, expressionLatex: tex`\frac{\ln(\sin x)}{\cos^2 x} + 1`, note: 'Đủ 2 cụm chuẩn' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đáp số có đủ nhân tử gốc $(\sin x)^{\tan x}$ bên ngoài và 2 cụm bên trong ngoặc vuông.`,
                whyThisStep: tex`Thay lại $y$ theo biến độc lập $x$ là yêu cầu bắt buộc cho một hàm tường minh $y = f(x)$.`,
                pitfallToAvoid: tex`Quên bước nhân $y$ sang phải (để nguyên $\frac{y'}{y}$ làm đáp số cho $y'$!).`
              }
            },
            {
              stepIndex: 6,
              title: 'Thay x = π/4 để tính giá trị cụ thể y\'(π/4) và rút gọn logarit',
              actionTag: 'Tính giá trị y\'(π/4)',
              latex: tex`y'\left(\frac{\pi}{4}\right) = \left(\frac{1}{\sqrt{2}}\right)^1 \left[\frac{\ln(2^{-1/2})}{(1/\sqrt{2})^2} + 1\right] = \frac{1}{\sqrt{2}}\left[\frac{-\frac{1}{2}\ln 2}{\frac{1}{2}} + 1\right] = \hlR{\frac{1 - \ln 2}{\sqrt{2}}}`,
              transitionLabel: 'Thay sin(π/4) = cos(π/4) = 1/√2, tan(π/4) = 1 và ln(2^{-1/2}) = -(1/2)ln 2',
              explanation: tex`Tại $x = \frac{\pi}{4}$: $\sin\frac{\pi}{4} = \cos\frac{\pi}{4} = \frac{1}{\sqrt{2}} = 2^{-1/2}$ và $\tan\frac{\pi}{4} = 1$. Khi đó $\ln\left(\frac{1}{\sqrt{2}}\right) = \ln(2^{-1/2}) = -\frac{1}{2}\ln 2$, chia cho $\cos^2\frac{\pi}{4} = \frac{1}{2}$ được $-\ln 2$. Vậy $y'\left(\frac{\pi}{4}\right) = \frac{1 - \ln 2}{\sqrt{2}}$.`,
              narrationText: 'Bước sáu, thay x bằng pi chia 4 vào công thức đạo hàm, với sin và cos của pi chia 4 đều bằng 1 chia căn 2, còn tan của pi chia 4 bằng 1. Ta có ln của 1 chia căn 2 bằng trừ 1 phần 2 nhân ln 2, chia cho 1 phần 2 ở mẫu còn trừ ln 2. Vậy kết quả cuối cùng là 1 trừ ln 2 tất cả chia cho căn 2.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-special-angles',
                  role: 'prerequisite',
                  whyUsed: 'Bảng giá trị lượng giác tại góc đặc biệt x = pi/4.',
                  mappings: [
                    { symbolLatex: tex`\sin\frac{\pi}{4} = \cos\frac{\pi}{4}`, expressionLatex: tex`\frac{1}{\sqrt{2}}`, note: 'Bình phương bằng 1/2' },
                    { symbolLatex: tex`\tan\frac{\pi}{4}`, expressionLatex: tex`1`, note: 'Số mũ ngoài bằng 1' }
                  ]
                },
                {
                  formulaId: 'pre-log-product-quotient-power',
                  role: 'prerequisite',
                  whyUsed: 'Biến đổi ln(1 / căn 2) = ln(2^{-1/2}) = -(1/2) ln 2.',
                  mappings: [
                    { symbolLatex: tex`\ln(2^{-1/2})`, expressionLatex: tex`-\frac{1}{2}\ln 2`, note: 'Rút gọn hệ số 1/2 với mẫu số 1/2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cụm $\frac{1}{\sqrt{2}} = 2^{-1/2}$ đổi sang mũ âm phân số giúp rút gọn logarit siêu mượt.`,
                whyThisStep: tex`Đưa đáp số về dạng chuẩn đẹp nhất để so khớp với các phương án trắc nghiệm hoặc đáp án tự luận.`,
                pitfallToAvoid: tex`Quên bình phương $\cos\frac{\pi}{4} = \frac{1}{\sqrt{2}}$ ở mẫu số $\cos^2 x$.`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'calc1-ch3-q3-1',
          question: tex`Đạo hàm của hàm số $y = x^{\ln x}$ trên khoảng $(0, +\infty)$ là biểu thức nào sau đây?`,
          options: [
            tex`$y' = (\ln x) \cdot x^{\ln x - 1}$`,
            tex`$y' = \frac{2 \ln x}{x} \cdot x^{\ln x}$`,
            tex`$y' = x^{\ln x} \cdot \ln x$`,
            tex`$y' = \frac{1}{x} \cdot x^{\ln x}$`
          ],
          correctIndex: 1,
          explanation: tex`Lấy $\ln$ hai vế: $\ln y = \ln(x^{\ln x}) = \ln x \cdot \ln x = (\ln x)^2$. Đạo hàm hai vế theo $x$: $\frac{y'}{y} = 2 \ln x \cdot (\ln x)' = \frac{2\ln x}{x} \implies y' = \frac{2\ln x}{x} \cdot x^{\ln x}$!`
        },
        {
          id: 'calc1-ch3-q3-2',
          question: tex`Để tính đạo hàm của hàm số $y = x^x + (\cos x)^x$ trên $\left(0, \frac{\pi}{2}\right)$, cách làm nào dưới đây là **ĐÚNG**?`,
          options: [
            tex`Lấy $\ln$ hai vế được $\ln y = x\ln x + x\ln(\cos x)$ rồi đạo hàm`,
            tex`Dùng công thức lũy thừa được $y' = x \cdot x^{x-1} + x(\cos x)^{x-1}(-\sin x)$`,
            tex`Tách $y = y_1 + y_2$ (hoặc viết $y = e^{x\ln x} + e^{x\ln(\cos x)}$) để tính riêng đạo hàm từng số hạng rồi cộng lại`,
            tex`Dùng công thức hàm mũ được $y' = x^x \ln x + (\cos x)^x \ln(\cos x)$`
          ],
          correctIndex: 2,
          explanation: tex`Vì $\ln(A + B) \neq \ln A + \ln B$ nên **TUYỆT ĐỐI KHÔNG** lấy $\ln y$ tách trực tiếp qua dấu cộng! Phải viết $y = e^{x\ln x} + e^{x\ln(\cos x)}$ (hoặc tính riêng đạo hàm từng số hạng $y_1 = x^x$, $y_2 = (\cos x)^x$ bằng $\ln$ rồi cộng $y' = y'_1 + y'_2$).`
        }
      ]
    },

    // =========================================================================
    // 4. ĐẠO HÀM CẤP CAO, VI PHÂN CẤP 1 - CẤP CAO & CÔNG THỨC LEIBNIZ (u·v)^{(n)}
    // =========================================================================
    {
      id: 'calc1-ch3-higher-derivatives-leibniz',
      kind: 'main',
      courseId: 'calc1',
      chapterId: 'calc1-ch3-derivatives-differentials',
      order: 4,
      title: 'Đạo hàm Cấp cao, Vi phân Cấp 1 – Cấp cao (Tính không bất biến của d²y) & Công thức Leibniz',
      shortTitle: 'Vi phân cấp cao & Công thức Leibniz',
      level: 'nang-cao',
      universityTopic: 'Giải tích 1 — Vi phân cấp n, tính bất biến của dy và công thức đạo hàm cấp n Leibniz',
      formulaLatex: tex`\begin{cases} dy = f'(x)\,dx \;\; (\text{bất biến}); \quad d^n y = f^{(n)}(x)\,dx^n \text{ (khi } x \text{ độc lập)}; \quad d^2 y = f''(u)\,du^2 + f'(u)\,d^2 u \text{ (khi } u = u(x)\text{!)} \\ \text{Công thức Leibniz: } \left(u \cdot v\right)^{(n)} = \sum_{k=0}^{n} C_n^k \, u^{(n-k)} \, v^{(k)} \quad \left(\text{với } u^{(0)} = u, \; v^{(0)} = v\right) \end{cases}`,
      conditionsLatex: tex`u(x), v(x) \text{ khả vi đến cấp } n. \text{ Lưu ý sống còn: Vi phân cấp } \ge 2 \text{ KHÔNG CÓ tính bất biến hình thức khi biến là hàm trung gian!}`,
      plainLanguage: tex`**Vi phân cấp 1 $dy = f'(x)dx$** là phần tuyến tính chính của độ tăng $\Delta y \approx dy$, và nó có phép màu **bất biến hình thức**: dù $u$ là biến độc lập hay $u = u(x)$ là hàm trung gian thì $dy = f'(u)du$ vẫn LUÔN ĐÚNG! Trái lại, ở **vi phân cấp 2**, nếu $u = u(x)$ không độc lập thì $du$ không còn là hằng số nữa, đạo hàm tích làm mọc thêm một cái đuôi **$+ f'(u)\,d^2 u$** — tức là $d^2 y$ **MẤT TÍNH BẤT BIẾN**! Còn khi cần tính **đạo hàm cấp $n$ của một tích** (như $x^2 e^{3x}$ hay $x^2 \sin x$ với $n = 50, 100$), **Công thức Leibniz** có cấu trúc giống hệt Nhị thức Newton $(a + b)^n$ với số mũ thay bằng cấp đạo hàm: luôn đặt **đa thức làm $v$** để các đạo hàm từ bậc $3$ trở đi của đa thức bằng $0$ sạch trơn, tổng $100$ số hạng co lại chỉ còn đúng $3$ số hạng đầu!`,
      miniExampleLatex: tex`\left(x \cdot e^x\right)^{(n)} = C_n^0 (e^x)^{(n)} x + C_n^1 (e^x)^{(n-1)} x' + 0 = x e^x + n e^x = (x + n)e^x`,
      miniExampleNote: tex`Chọn $u = e^x$ và $v = x$: từ $k = 2$ trở đi $v'' = (x)'' = 0$, nên tổng $n + 1$ số hạng của Leibniz dừng ngay ở $k = 1$!`,
      variants: [
        {
          title: 'Bảng 5 công thức đạo hàm cấp n cơ bản bắt buộc thuộc lòng',
          latex: tex`\begin{aligned} &\left(e^{ax}\right)^{(n)} = a^n e^{ax}; \qquad \left(\sin(ax + b)\right)^{(n)} = a^n \sin\left(ax + b + n\frac{\pi}{2}\right); \qquad \left(\cos(ax + b)\right)^{(n)} = a^n \cos\left(ax + b + n\frac{\pi}{2}\right) \\ &\left(\frac{1}{ax + b}\right)^{(n)} = \frac{(-1)^n n! \, a^n}{(ax + b)^{n+1}}; \qquad \left[\ln(ax + b)\right]^{(n)} = \frac{(-1)^{n-1} (n-1)! \, a^n}{(ax + b)^n} \; (n \ge 1) \end{aligned}`,
          note: tex`Mẹo nhớ đạo hàm cấp $n$ của $\sin$ và $\cos$: mỗi lần đạo hàm tương đương với **cộng thêm góc $\frac{\pi}{2}$** vào đối số (thử $n = 1$: $\sin(x + \frac{\pi}{2}) = \cos x$, chuẩn 100%!) và nhân hệ số $a$ ra ngoài!`
        },
        {
          title: 'Ứng dụng vi phân cấp 1 tính xấp xỉ tuyến tính giá trị hàm số',
          latex: tex`f(x_0 + \Delta x) \approx f(x_0) + dy(x_0) = f(x_0) + f'(x_0)\,\Delta x \quad (\text{khi } |\Delta x| \text{ rất nhỏ})`,
          note: tex`Ví dụ tính gần đúng $\sqrt{4{,}08}$: chọn $f(x) = \sqrt{x}, x_0 = 4, \Delta x = 0{,}08 \implies \sqrt{4{,}08} \approx 2 + \frac{1}{2\sqrt{4}}(0{,}08) = 2 + 0{,}02 = 2{,}02$.`
        }
      ],
      patternRecognition: [
        tex`Đề yêu cầu tính đạo hàm cấp cao $y^{(20)}, y^{(50)}, y^{(n)}$ của tích **(Đa thức bậc 1, 2, 3) × ($e^{ax}, \sin ax, \cos ax, \ln x$)**: 100% dùng Công thức Leibniz và LUÔN ĐẶT ĐA THỨC LÀ $v(x)$!`,
        tex`Đề yêu cầu tính $y^{(n)}$ của phân thức hữu tỉ như $\frac{2x + 1}{x^2 - 3x + 2}$: tách thành tổng các phân thức đơn giản $\frac{A}{x - 1} + \frac{B}{x - 2}$ rồi áp dụng công thức $\left(\frac{1}{ax+b}\right)^{(n)}$!`,
        tex`Đề cho $y = f(u)$ với $u = \varphi(x)$ (biến trung gian KHÔNG độc lập!) và hỏi biểu thức vi phân cấp hai $d^2 y$ theo $u, du, d^2 u$: nhớ ngay công thức đầy đủ có đuôi $d^2 y = f''(u)du^2 + f'(u)d^2 u$!`
      ],
      patternKeywords: [
        'dao ham cap cao', 'dao ham cap n', 'cong thuc leibniz', 'vi phan cap 1', 'vi phan cap 2', 'd^2y', 'tinh bat bien hinh thuc'
      ],
      examTips: [
        tex`Trong công thức Leibniz $(u \cdot v)^{(n)} = \sum_{k=0}^{n} C_n^k u^{(n-k)} v^{(k)}$, luôn nhớ 3 hệ số tổ hợp đầu tiên: **$C_n^0 = 1$, $C_n^1 = n$, $C_n^2 = \frac{n(n-1)}{2}$, $C_n^3 = \frac{n(n-1)(n-2)}{6}$**. Với đa thức bậc 2 thì chỉ dùng tới $C_n^2$ là hết sạch!`,
        tex`Nếu gặp tích lượng giác kiểu $\sin(2x)\cos(3x)$ hay $\sin^2 x$ mà bắt tính $y^{(n)}$: ĐỪNG dùng Leibniz! Hãy hạ bậc / biến tích thành tổng ($\frac{1}{2}[\sin 5x - \sin x]$ hoặc $\frac{1 - \cos 2x}{2}$) rồi áp dụng công thức $(\sin ax)^{(n)}$ trong 1 dòng!`
      ],
      classicMistakes: [
        tex`Viết $d^2 y = f''(u)du^2$ khi $u = x^2$ không phải là biến độc lập! Thử kiểm tra với $y = u^3, u = x^2$ (tức $y = x^6 \Rightarrow d^2 y = 30x^4 dx^2$): nếu viết sai $f''(u)du^2 = 6u(2x\,dx)^2 = 24x^4 dx^2$ là thiếu mất đúng phần đuôi $f'(u)d^2 u = 3u^2(2\,dx^2) = 6x^4 dx^2$!`,
        tex`Khi áp dụng công thức $\left(\frac{1}{ax+b}\right)^{(n)} = \frac{(-1)^n n! a^n}{(ax+b)^{n+1}}$, quên mất thừa số $(-1)^n$, quên giai thừa $n!$ hoặc quên lũy thừa hệ số $a^n$!`
      ],
      prerequisiteIds: [
        'pre-id-newton-binomial',
        'pre-deriv-rules',
        'pre-deriv-exp-log',
        'pre-deriv-trig-inv-hyp',
        'pre-trig-associated-angles'
      ],
      relatedFormulaIds: [
        'calc1-ch3-inverse-implicit-parametric-deriv',
        'calc1-ch3-taylor-maclaurin-expansion'
      ],
      workedExamples: [
        {
          id: 'calc1-ch3-ex-leibniz-1',
          difficulty: 'trung-binh',
          title: 'Dùng Công thức Leibniz tính đạo hàm cấp 50 của hàm tích y = (x² + 1) · e^{2x}',
          problemStatement: tex`Áp dụng công thức Leibniz, hãy tìm công thức đạo hàm cấp $n$ tổng quát ($n \ge 2$) và tính đạo hàm cấp $50$ của hàm số $y = (x^2 + 1)e^{2x}$.`,
          problemLatex: tex`y = (x^2 + 1)e^{2x} \implies y^{(n)}(x) = ? \; (n \ge 2), \quad y^{(50)}(0) = ?`,
          goalSummary: tex`Chọn $u(x) = e^{2x}$ và đa thức $v(x) = x^2 + 1$ (để $v^{(k)} = 0$ với mọi $k \ge 3$), tính các đạo hàm thành phần, ráp vào công thức Leibniz dừng ở $k = 2$, đặt nhân tử chung thu gọn rồi thay $n = 50, x = 0$.`,
          finalAnswerLatex: tex`y^{(n)}(x) = 2^{n-2} e^{2x} \left[4x^2 + 4nx + n(n - 1) + 4\right], \qquad y^{(50)}(0) = 2454 \cdot 2^{48}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Phân vai thông minh u(x) và v(x) để cắt cụt tổng Leibniz ở k = 2',
              actionTag: 'Chọn u = e^{2x}, v = x² + 1',
              latex: tex`\text{Đặt } \begin{cases} \hlA{u(x) = e^{2x}} \\ \hlA{v(x) = x^2 + 1} \end{cases} \implies v'(x) = \hlR{2x}, \;\; v''(x) = \hlR{2}, \;\; \hlC{v^{(k)}(x) = 0 \; (\forall k \ge 3)}`,
              transitionLabel: 'Đề bài xuất phát & Chọn đa thức bậc 2 làm v(x)',
              explanation: tex`Nguyên tắc vàng của công thức Leibniz là luôn đặt đa thức làm $v(x)$. Vì $v(x) = x^2 + 1$ có bậc $2$, ta có $v'(x) = 2x$, $v''(x) = 2$, và mọi đạo hàm cấp $k \ge 3$ của $v(x)$ đều bằng $0$! Nhờ vậy tổng Leibniz $n + 1$ số hạng chỉ còn đúng $3$ số hạng đầu ứng với $k = 0, 1, 2$.`,
              narrationText: 'Bước một, theo nguyên tắc vàng của công thức Leibniz, ta đặt u x bằng e mũ 2 x và đặt đa thức bậc hai x bình cộng 1 làm v x. Khi đó v phẩy bằng 2 x, v hai phẩy bằng 2, và mọi đạo hàm từ cấp 3 trở đi của v đều bằng 0.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch3-higher-derivatives-leibniz',
                  role: 'primary',
                  whyUsed: 'Chọn vai trò u và v sao cho đạo hàm của v triệt tiêu sớm nhất.',
                  mappings: [
                    { symbolLatex: tex`u(x)`, expressionLatex: tex`e^{2x}`, note: 'Dễ tính đạo hàm cấp cao bất kỳ' },
                    { symbolLatex: tex`v(x)`, expressionLatex: tex`x^2 + 1`, note: 'Đa thức bậc 2 triệt tiêu từ đạo hàm cấp 3' }
                  ]
                },
                {
                  formulaId: 'pre-deriv-power-rad',
                  role: 'prerequisite',
                  whyUsed: 'Đạo hàm liên tiếp đa thức (x^2 + 1)\' = 2x, (2x)\' = 2, (2)\' = 0.',
                  mappings: [
                    { symbolLatex: tex`(x^2)'`, expressionLatex: tex`2x`, note: 'Giảm bậc sau mỗi lần đạo hàm' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tích của một đa thức $(x^2 + 1)$ với hàm mũ $e^{2x}$.`,
                whyThisStep: tex`Nếu chọn ngược vai cũng không sai, nhưng chọn đa thức là $v$ giúp chỉ số $k$ chỉ chạy gọn nhẹ $k = 0, 1, 2$ cực dễ nhớ!`,
                pitfallToAvoid: tex`Quên hạng tử $+1$ trong $v^{(0)}(x) = v(x) = x^2 + 1$ ở số hạng đầu tiên $k = 0$!`
              }
            },
            {
              stepIndex: 2,
              title: 'Viết công thức đạo hàm cấp m bất kỳ của u(x) = e^{2x}',
              actionTag: 'Tính u^{(n-k)}(x)',
              latex: tex`u(x) = e^{2x} \implies u^{(m)}(x) = \hlR{2^m e^{2x}} \implies \begin{cases} u^{(n)}(x) = 2^n e^{2x} \\ u^{(n-1)}(x) = 2^{n-1} e^{2x} \\ u^{(n-2)}(x) = 2^{n-2} e^{2x} \end{cases}`,
              transitionLabel: 'Áp dụng (e^{ax})^{(m)} = a^m · e^{ax} với a = 2',
              explanation: tex`Mỗi lần lấy đạo hàm của $e^{2x}$ theo quy tắc hàm hợp sẽ nhân thêm hệ số $2$ ra phía trước, nên đạo hàm cấp $m$ là $u^{(m)}(x) = 2^m e^{2x}$. Từ đó viết sẵn 3 bậc cần dùng là $u^{(n)}, u^{(n-1)}$ và $u^{(n-2)}$.`,
              narrationText: 'Bước hai, tính đạo hàm cấp cao của u x bằng e mũ 2 x. Mỗi lần đạo hàm sinh ra một thừa số 2, nên đạo hàm cấp m là 2 mũ m nhân e mũ 2 x. Từ đó ta có ngay u đạo hàm cấp n, cấp n trừ 1 và cấp n trừ 2.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch3-higher-derivatives-leibniz',
                  role: 'primary',
                  whyUsed: 'Công thức đạo hàm cấp cao cơ bản của hàm mũ: (e^{ax})^{(m)} = a^m e^{ax}.',
                  mappings: [
                    { symbolLatex: tex`a`, expressionLatex: tex`2`, note: 'Hệ số trong số mũ 2x' },
                    { symbolLatex: tex`u^{(m)}`, expressionLatex: tex`2^m e^{2x}`, note: 'Áp dụng cho m = n, n-1, n-2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hệ số $2$ nằm trên số mũ $e^{2x}$.`,
                whyThisStep: tex`Liệt kê rõ 3 bậc $n, n-1, n-2$ ra giấy nháp giúp bước ráp công thức không bao giờ bị lệch mũ của số $2$!`,
                pitfallToAvoid: tex`Quên hệ số $2^m$ (viết nhầm $(e^{2x})^{(n)} = e^{2x}$ giống như $e^x$!).`
              }
            },
            {
              stepIndex: 3,
              title: 'Khai triển Công thức Leibniz với 3 số hạng khác 0 ứng với k = 0, 1, 2',
              actionTag: 'Ráp công thức Leibniz',
              latex: tex`y^{(n)} = \hlA{C_n^0} u^{(n)} v + \hlA{C_n^1} u^{(n-1)} v' + \hlA{C_n^2} u^{(n-2)} v'' + \hlC{0}`,
              transitionLabel: 'Áp dụng (u·v)^{(n)} = ∑ C_n^k u^{(n-k)} v^{(k)} cho k = 0, 1, 2',
              explanation: tex`Áp dụng công thức Leibniz với $n \ge 2$: chỉ có ba số hạng đầu ứng với $k = 0$, $k = 1$, $k = 2$ là khác $0$; toàn bộ đuôi từ $k = 3$ đến $n$ đều chứa $v^{(k)} = 0$ nên triệt tiêu hết.`,
              narrationText: 'Bước ba, khai triển công thức Leibniz cho tích u nhân v. Vì từ k bằng 3 trở đi đạo hàm của v bằng 0 nên toàn bộ tổng chỉ còn 3 số hạng ứng với k bằng 0, k bằng 1 và k bằng 2.',
              durationMs: 4100,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch3-higher-derivatives-leibniz',
                  role: 'primary',
                  whyUsed: 'Khai triển tổng Leibniz cắt cụt tại bậc của đa thức v.',
                  mappings: [
                    { symbolLatex: tex`k = 0, 1, 2`, expressionLatex: tex`C_n^0 u^{(n)}v + C_n^1 u^{(n-1)}v' + C_n^2 u^{(n-2)}v''`, note: 'Tổng cấp đạo hàm ở mỗi tích luôn bằng n' }
                  ]
                },
                {
                  formulaId: 'pre-id-newton-binomial',
                  role: 'prerequisite',
                  whyUsed: 'Cấu trúc hệ số tổ hợp C_n^k giống hệt Nhị thức Newton.',
                  mappings: [
                    { symbolLatex: tex`C_n^0, \; C_n^1, \; C_n^2`, expressionLatex: tex`1, \;\; n, \;\; \frac{n(n-1)}{2}`, note: 'Ba hệ số nhị thức đầu tiên' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Kiểm tra tổng cấp đạo hàm ở mỗi cụm: $(n + 0) = (n-1 + 1) = (n-2 + 2) = n$!`,
                whyThisStep: tex`Quy luật bảo toàn tổng cấp đạo hàm bằng $n$ giúp bạn kiểm tra công thức trong 1 giây.`,
                pitfallToAvoid: tex`Quên hệ số tổ hợp $C_n^1 = n$ và $C_n^2 = \frac{n(n-1)}{2}$! (Rất nhiều bạn viết $u^{(n)}v + u^{(n-1)}v' + u^{(n-2)}v''$ mà thiếu hẳn $C_n^k$!).`
              }
            },
            {
              stepIndex: 4,
              title: 'Thay các hệ số tổ hợp C_n^k và các biểu thức đạo hàm thành phần vào tổng',
              actionTag: 'Thế biểu thức chi tiết',
              latex: tex`y^{(n)} = 1 \cdot \left(2^n e^{2x}\right)(x^2 + 1) + n \cdot \left(2^{n-1} e^{2x}\right)(2x) + \frac{n(n - 1)}{\hlC{2}} \cdot \left(2^{n-2} e^{2x}\right) \cdot \hlC{2}`,
              transitionLabel: 'Thay C_n^0 = 1, C_n^1 = n, C_n^2 = n(n-1)/2 cùng u^{(n-k)}, v^{(k)}',
              explanation: tex`Thay $C_n^0 = 1$, $C_n^1 = n$, $C_n^2 = \frac{n(n-1)}{2}$ và các đạo hàm ở bước 1 – bước 2 vào. Ở số hạng thứ ba, mẫu số $2$ của $C_n^2$ giản ước vừa khít với $v'' = 2$!`,
              narrationText: 'Bước bốn, thay tường minh các hệ số tổ hợp 1, n, n nhân n trừ 1 chia 2 cùng các biểu thức đạo hàm vào. Ở số hạng thứ ba, số 2 dưới mẫu của tổ hợp triệt tiêu vừa đẹp với đạo hàm cấp hai v hai phẩy bằng 2.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-id-newton-binomial',
                  role: 'prerequisite',
                  whyUsed: 'Tính C_n^2 = n(n - 1) / 2!.',
                  mappings: [
                    { symbolLatex: tex`C_n^2 \cdot 2`, expressionLatex: tex`\frac{n(n - 1)}{2} \cdot 2 = n(n - 1)`, note: 'Triệt tiêu mẫu số 2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Ở số hạng giữa có $2^{n-1} \cdot 2x = 2^n x$, ở số hạng đầu có $2^n$, ở số hạng cuối có $2^{n-2}$.`,
                whyThisStep: tex`Lũy thừa nhỏ nhất của $2$ trong cả ba cụm là $2^{n-2}$, nên ta sẽ đặt nhân tử chung $2^{n-2} e^{2x}$ ra ngoài!`,
                pitfallToAvoid: tex`Gộp nhầm $2^{n-1} \cdot 2 = 4^{n-1}$ thay vì quy tắc cùng cơ số $2^{n-1} \cdot 2^1 = 2^n$!`
              }
            },
            {
              stepIndex: 5,
              title: 'Đặt nhân tử chung 2^{n-2}·e^{2x} và thu gọn đa thức trong ngoặc vuông',
              actionTag: 'Đặt nhân tử chung thu gọn',
              latex: tex`y^{(n)}(x) = 2^{n-2} e^{2x} \left[2^2(x^2 + 1) + n \cdot 2^2 x + n(n - 1)\right] = \hlR{2^{n-2} e^{2x}\left[4x^2 + 4nx + n(n - 1) + 4\right]}`,
              transitionLabel: 'Đặt 2^{n-2}·e^{2x} ra ngoài (với 2^n = 4 · 2^{n-2})',
              explanation: tex`Do $2^n = 2^2 \cdot 2^{n-2} = 4 \cdot 2^{n-2}$ và $2^{n-1} \cdot 2 = 2^n = 4 \cdot 2^{n-2}$, khi đặt $2^{n-2} e^{2x}$ ra ngoài ngoặc vuông, bên trong còn $4(x^2 + 1) + 4nx + n(n - 1) = 4x^2 + 4nx + n(n - 1) + 4$.`,
              narrationText: 'Bước năm, đặt nhân tử chung nhỏ nhất là 2 mũ n trừ 2 nhân e mũ 2 x ra ngoài ngoặc vuông. Vì 2 mũ n bằng 4 nhân 2 mũ n trừ 2, bên trong ngoặc vuông thu gọn thành đa thức bậc hai theo x là 4 x bình cộng 4 n x cộng n nhân n trừ 1 cộng 4.',
              durationMs: 4700,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: 'Tách lũy thừa cùng cơ số 2^n = 2^2 * 2^{n-2} = 4 * 2^{n-2}.',
                  mappings: [
                    { symbolLatex: tex`2^n`, expressionLatex: tex`4 \cdot 2^{n-2}`, note: 'Đưa hệ số 4 vào trong ngoặc' }
                  ]
                },
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Đặt nhân tử chung 2^{n-2} e^{2x} và nhân phân phối 4(x^2 + 1) = 4x^2 + 4.',
                  mappings: [
                    { symbolLatex: tex`4(x^2 + 1)`, expressionLatex: tex`4x^2 + 4`, note: 'Nhớ nhân 4 với cả số +1!' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Thử kiểm tra lại công thức tổng quát với $n = 2$: $2^0 e^{2x}[4x^2 + 8x + 2 + 4] = e^{2x}(4x^2 + 8x + 6)$ — đạo hàm trực tiếp 2 lần hàm gốc ra khớp 100% từng con số!`,
                whyThisStep: tex`Mẹo thử $n = 2$ mất 10 giây nhưng bảo hành 100% điểm tuyệt đối cho mọi bài Leibniz!`,
                pitfallToAvoid: tex`Nhân $4(x^2 + 1)$ quên nhân số $4$ với $1$ (viết nhầm thành $4x^2 + 1$).`
              }
            },
            {
              stepIndex: 6,
              title: 'Thay n = 50 và x = 0 vào công thức tổng quát để tính y^{(50)}(0)',
              actionTag: 'Thay n = 50, x = 0',
              latex: tex`y^{(50)}(0) = 2^{50 - 2} e^0 \left[\hlC{4(0)^2} + \hlC{4(50)(0)} + \hlA{50 \cdot 49 + 4}\right] = 2^{48} \cdot 1 \cdot (2450 + 4) = \hlR{2454 \cdot 2^{48}}`,
              transitionLabel: 'Thế n = 50 và x = 0 (với e⁰ = 1)',
              explanation: tex`Thay $n = 50$ và $x = 0$ vào biểu thức vừa tìm được: các hạng tử chứa $x$ đều bằng $0$, $e^0 = 1$, bên trong ngoặc còn $50 \times 49 + 4 = 2450 + 4 = 2454$. Vậy $y^{(50)}(0) = 2454 \cdot 2^{48}$ (hoặc rút $2$ thành $1227 \cdot 2^{49}$).`,
              narrationText: 'Bước sáu, thay n bằng 50 và x bằng 0 vào công thức tổng quát. Các số hạng chứa x bằng 0, e mũ 0 bằng 1, trong ngoặc còn 50 nhân 49 cộng 4 bằng 2454. Vậy giá trị đạo hàm cấp 50 tại 0 bằng 2454 nhân 2 mũ 48.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch3-higher-derivatives-leibniz',
                  role: 'primary',
                  whyUsed: 'Tính giá trị đạo hàm cấp rất cao tại một điểm cụ thể từ công thức tổng quát Leibniz.',
                  mappings: [
                    { symbolLatex: tex`n, \; x`, expressionLatex: tex`50, \; 0`, note: '50 * 49 + 4 = 2454' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tại $x = 0$, cả hai số hạng chứa $x^2$ và $x$ đều biến mất sạch!`,
                whyThisStep: tex`Nếu đề chỉ hỏi $y^{(50)}(0)$ trắc nghiệm, bạn thậm chí chỉ cần thay $x = 0$ ngay từ dòng bước 4 là ra đáp số trong 15 giây!`,
                pitfallToAvoid: tex`Tính nhầm $50 - 2 = 49$ ở số mũ của $2^{n-2}$.`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'calc1-ch3-q4-1',
          question: tex`Cho hàm số $y = f(u)$ khả vi đến cấp hai và $u = \varphi(x)$ là một hàm khả vi đến cấp hai (tức là $u$ **KHÔNG PHẢI** biến độc lập). Công thức vi phân cấp hai $d^2 y$ nào sau đây là **ĐÚNG**?`,
          options: [
            tex`$d^2 y = f''(u)\,du^2$ (vì vi phân mọi cấp đều có tính bất biến hình thức)`,
            tex`$d^2 y = f''(u)\,du^2 + f'(u)\,d^2 u$ (vi phân cấp 2 KHÔNG có tính bất biến hình thức khi $u$ là hàm trung gian)`,
            tex`$d^2 y = f''(u)\,d^2 u$`,
            tex`$d^2 y = f''(u)\,du^2 - f'(u)\,d^2 u$`
          ],
          correctIndex: 1,
          explanation: tex`Chỉ vi phân cấp 1 mới bất biến: $dy = f'(u)\,du$. Khi lấy vi phân lần nữa: $d^2 y = d(dy) = d\left[f'(u) \cdot du\right] = d\left[f'(u)\right] \cdot du + f'(u) \cdot d(du) = f''(u)\,du^2 + f'(u)\,d^2 u$! Khi $u$ là hàm của $x$ thì $d^2 u = \varphi''(x)\,dx^2 \neq 0$, nên đuôi $+ f'(u)\,d^2 u$ không triệt tiêu!`
        },
        {
          id: 'calc1-ch3-q4-2',
          question: tex`Đạo hàm cấp $20$ của hàm số $y = \sin(2x)$ tại $x = 0$, tức là $y^{(20)}(0)$, có giá trị bằng bao nhiêu?`,
          options: [
            tex`$0$`,
            tex`$2^{20}$`,
            tex`$-2^{20}$`,
            tex`$20!$`
          ],
          correctIndex: 0,
          explanation: tex`Áp dụng $(\sin(ax))^{(n)} = a^n \sin\left(ax + n\frac{\pi}{2}\right)$ với $a = 2, n = 20$: $y^{(20)}(x) = 2^{20} \sin\left(2x + 20\frac{\pi}{2}\right) = 2^{20} \sin(2x + 10\pi) = 2^{20}\sin(2x)$. Thay $x = 0$ được $2^{20}\sin 0 = 0$!`
        }
      ]
    },

    // =========================================================================
    // 5. CÁC ĐỊNH LÝ GIÁ TRỊ TRUNG BÌNH KHẢ VI: FERMAT, ROLLE, LAGRANGE & CAUCHY
    // =========================================================================
    {
      id: 'calc1-ch3-mean-value-theorems',
      kind: 'main',
      courseId: 'calc1',
      chapterId: 'calc1-ch3-derivatives-differentials',
      order: 5,
      title: 'Các Định lý Giá trị Trung bình Khả vi: Fermat, Rolle, Lagrange & Cauchy',
      shortTitle: 'Fermat, Rolle, Lagrange & Cauchy',
      level: 'trung-binh',
      universityTopic: 'Giải tích 1 — Bộ tứ định lý giá trị trung bình của phép tính vi phân',
      formulaLatex: tex`\begin{cases} \text{Fermat: } f \text{ đạt cực trị tại } c \in (a, b) \text{ và } \exists f'(c) \implies f'(c) = 0 \\ \text{Rolle: } f \in C[a, b], \text{ khả vi trên } (a, b), \; f(a) = f(b) \implies \exists c \in (a, b): f'(c) = 0 \\ \text{Lagrange: } f \in C[a, b], \text{ khả vi trên } (a, b) \implies \exists c \in (a, b): f(b) - f(a) = f'(c)(b - a) \\ \text{Cauchy: } f, g \in C[a, b], \text{ khả vi trên } (a, b), \; g'(x) \neq 0 \implies \exists c \in (a, b): \dfrac{f(b) - f(a)}{g(b) - g(a)} = \dfrac{f'(c)}{g'(c)} \end{cases}`,
      conditionsLatex: tex`\text{Rolle, Lagrange, Cauchy ĐỀU yêu cầu: Liên tục trên đoạn đóng } [a, b] \text{ VÀ khả vi trên khoảng mở } (a, b) \text{ (không cần khả vi tại 2 đầu mút } a, b\text{!).}`,
      plainLanguage: tex`Bộ tứ định lý này là "trái tim lý thuyết" nối liền giá trị hàm với đạo hàm: **(1) Fermat**: tại đỉnh đồi hay đáy thung lũng trơn tru thì tiếp tuyến phải nằm ngang ($f'(c) = 0$); **(2) Rolle**: đi từ độ cao $f(a)$ rồi quay về đúng độ cao $f(b) = f(a)$ bằng đường trơn thì dọc đường chắc chắn có lúc bạn đi ngang ($f'(c) = 0$); **(3) Lagrange** (Rolle nghiêng!): nếu bạn lái xe đi quãng đường $120\,\text{km}$ trong $2$ giờ (vận tốc trung bình $\frac{f(b)-f(a)}{b-a} = 60\,\text{km/h}$), chắc chắn có ít nhất một thời điểm $c$ kim đồng hồ tốc độ tức thời chỉ đúng $f'(c) = 60\,\text{km/h}$! **(4) Cauchy** là bản nâng cấp tỉ số hai hàm số — chính là ông tổ đẻ ra Quy tắc L'Hôpital!`,
      miniExampleLatex: tex`f(x) = \arctan x \text{ trên } [a, b] \; (0 < a < b): \quad \frac{\arctan b - \arctan a}{b - a} = \frac{1}{1 + c^2} \implies \frac{b - a}{1 + b^2} < \arctan b - \arctan a < \frac{b - a}{1 + a^2}`,
      miniExampleNote: tex`Ứng dụng số 1 của Định lý Lagrange: chứng minh các bất đẳng thức kép siêu đẹp chỉ bằng cách đánh giá $a < c < b$!`,
      variants: [
        {
          title: 'Hệ quả Định lý Rolle: Giữa hai nghiệm của f(x) = 0 luôn có ít nhất một nghiệm của f\'(x) = 0',
          latex: tex`f(x) = 0 \text{ có } k \text{ nghiệm phân biệt trên } I \implies f'(x) = 0 \text{ có ít nhất } (k - 1) \text{ nghiệm phân biệt trên } I`,
          note: tex`Phản chứng cực mạnh: Nếu $f'(x) = 0$ vô nghiệm trên $I$ thì $f(x) = 0$ có **tối đa $1$ nghiệm** trên $I$; nếu $f'(x) = 0$ chỉ có $1$ nghiệm thì $f(x) = 0$ có **tối đa $2$ nghiệm**!`
        },
        {
          title: 'Dạng số gia hữu hạn của Định lý Lagrange với θ ∈ (0, 1)',
          latex: tex`f(x_0 + h) - f(x_0) = h \cdot f'(x_0 + \theta h), \quad \text{với } 0 < \theta < 1`,
          note: tex`Hệ quả nền tảng: Nếu $f'(x) = 0$ với mọi $x \in (a, b)$ thì $f(x) \equiv C$ (hằng số) trên $(a, b)$ — nền móng chứng minh hai nguyên hàm của cùng một hàm chỉ sai khác hằng số $C$!`
        }
      ],
      patternRecognition: [
        tex`Đề yêu cầu chứng minh bất đẳng thức kép có hiệu $g(b) - g(a)$ ở giữa, ví dụ $\frac{b - a}{b} < \ln\frac{b}{a} < \frac{b - a}{a}$ hoặc $|\sin b - \sin a| \le |b - a|$: **100% dùng Định lý Lagrange** cho hàm $g(x)$ trên đoạn $[a, b]$!`,
        tex`Đề cho mối quan hệ hệ số kiểu $a_0 + \frac{a_1}{2} + \frac{a_2}{3} + \dots + \frac{a_n}{n+1} = 0$ rồi bắt chứng minh phương trình $a_0 + a_1 x + \dots + a_n x^n = 0$ có nghiệm trong $(0, 1)$: **100% dùng Định lý Rolle** cho hàm nguyên hàm $F(x) = a_0 x + \frac{a_1}{2}x^2 + \dots + \frac{a_n}{n+1}x^{n+1}$ trên $[0, 1]$ (vì $F(0) = 0 = F(1)$)!`,
        tex`Đề hỏi tìm điểm $c \in (a, b)$ nghiệm đúng công thức Lagrange hoặc Rolle cho một hàm cụ thể.`
      ],
      patternKeywords: [
        'dinh ly fermat', 'dinh ly rolle', 'dinh ly lagrange', 'dinh ly cauchy', 'gia tri trung binh kha vi', 'chung minh bat dang thuc bang lagrange'
      ],
      examTips: [
        tex`Mẹo nhận diện **Rolle ngược (tìm hàm nguyên hàm $F(x)$)**: Khi đề bài yêu cầu chứng minh phương trình có nghiệm trong $(0, 1)$ mà thay $x = 0$ và $x = 1$ vào KHÔNG trái dấu (Bolzano – Cauchy bó tay!), hãy lấy **nguyên hàm** vế trái thành $F(x)$ rồi kiểm tra $F(0) = F(1)$ — Định lý Rolle sẽ giải quyết trong 3 dòng!`,
        tex`Khi kiểm tra điều kiện áp dụng Rolle / Lagrange cho hàm chứa căn như $f(x) = \sqrt{1 - x^2}$ trên $[-1, 1]$: tại $x = \pm 1$ hàm KHÔNG khả vi ($f' \to \infty$), NHƯNG định lý VẪN ÁP DỤNG ĐƯỢC vì chỉ cần liên tục trên đoạn đóng $[-1, 1]$ và khả vi trên **khoảng mở** $(-1, 1)$!`
      ],
      classicMistakes: [
        tex`Áp dụng Định lý Rolle cho hàm bị gãy nhọn bên trong khoảng $(a, b)$: ví dụ $f(x) = 1 - |x|$ trên $[-1, 1]$ có $f(-1) = f(1) = 0$ và liên tục trên $[-1, 1]$, nhưng KHÔNG khả vi tại $x = 0 \in (-1, 1)$ nên không có điểm $c$ nào làm $f'(c) = 0$ cả!`,
        tex`Ngộ nhận chiều đảo của Định lý Fermat: thấy $f'(x_0) = 0$ đã vội kết luận $x_0$ là điểm cực trị (ví dụ $f(x) = x^3$ có $f'(0) = 0$ nhưng $x = 0$ không phải cực trị!).`
      ],
      prerequisiteIds: [
        'pre-eq-linear-ineq',
        'pre-log-product-quotient-power',
        'pre-deriv-exp-log',
        'pre-deriv-trig-inv-hyp'
      ],
      relatedFormulaIds: [
        'calc1-ch2-closed-interval-theorems',
        'calc1-ch3-derivative-limit-definition',
        'calc1-ch3-taylor-maclaurin-expansion',
        'calc1-ch4-monotonicity-extrema'
      ],
      workedExamples: [
        {
          id: 'calc1-ch3-ex-lagrange-1',
          difficulty: 'trung-binh',
          title: 'Dùng Định lý Lagrange chứng minh bất đẳng thức logarit hai chiều kinh điển',
          problemStatement: tex`Sử dụng Định lý giá trị trung bình Lagrange, hãy chứng minh rằng với mọi cặp số thực $0 < a < b$, ta luôn có bất đẳng thức kép: $\frac{b - a}{b} < \ln\left(\frac{b}{a}\right) < \frac{b - a}{a}$. Áp dụng để chứng minh $\frac{1}{101} < \ln\left(\frac{101}{100}\right) < \frac{1}{100}$.`,
          problemLatex: tex`0 < a < b \implies \frac{b - a}{b} < \ln\left(\frac{b}{a}\right) < \frac{b - a}{a}`,
          goalSummary: tex`Biến đổi $\ln(b/a) = \ln b - \ln a$ để nhận ra hiệu $f(b) - f(a)$ của hàm $f(x) = \ln x$ trên đoạn $[a, b]$, kiểm tra giả thiết Định lý Lagrange, rút $\frac{\ln b - \ln a}{b - a} = \frac{1}{c}$ với $c \in (a, b)$, rồi đánh giá từ $a < c < b$ và thay $a = 100, b = 101$.`,
          finalAnswerLatex: tex`\frac{b - a}{b} < \ln\left(\frac{b}{a}\right) < \frac{b - a}{a} \implies \frac{1}{101} < \ln\left(\frac{101}{100}\right) < \frac{1}{100}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Viết ln(b/a) = ln b − ln a để nhận diện hàm số f(x) = ln x trên đoạn [a, b]',
              actionTag: 'Nhận diện hàm f(x) = ln x',
              latex: tex`\ln\left(\frac{b}{a}\right) = \hlT{\ln b - \ln a} \implies \text{Xét hàm số } \hlR{f(x) = \ln x} \text{ trên đoạn } \hlA{[a, b]} \subset (0, +\infty)`,
              transitionLabel: 'Đề bài xuất phát & Tách logarit của thương',
              explanation: tex`Với $0 < a < b$, theo tính chất logarit của thương ta có $\ln\left(\frac{b}{a}\right) = \ln b - \ln a$, đây chính là hiệu $f(b) - f(a)$ của hàm số $f(x) = \ln x$ trên đoạn $[a, b]$.`,
              narrationText: 'Bước một, với a và b dương, ta tách ln của b chia a thành hiệu ln b trừ ln a. Cấu trúc hiệu f b trừ f a này chỉ điểm ngay hàm số cần xét là f x bằng ln x trên đoạn đóng từ a đến b.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'pre-log-product-quotient-power',
                  role: 'prerequisite',
                  whyUsed: 'Công thức logarit của một thương: ln(b/a) = ln b - ln a (với a, b > 0).',
                  mappings: [
                    { symbolLatex: tex`\ln\frac{M}{N}`, expressionLatex: tex`\ln b - \ln a`, note: 'Xuất hiện đúng dạng f(b) - f(a)' }
                  ]
                },
                {
                  formulaId: 'calc1-ch3-mean-value-theorems',
                  role: 'primary',
                  whyUsed: 'Chọn hàm f(x) = ln x phù hợp với biểu thức cần đánh giá bằng Định lý Lagrange.',
                  mappings: [
                    { symbolLatex: tex`f(x)`, expressionLatex: tex`\ln x`, note: 'Xét trên đoạn [a, b] với 0 < a < b' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Vế giữa có $\ln(b/a)$ và hai vế biên đều có nhân tử $(b - a)$!`,
                whyThisStep: tex`Hễ thấy cả hiệu hàm số $f(b) - f(a)$ lẫn hiệu đối số $(b - a)$ cùng xuất hiện trong một bất đẳng thức, 100% đó là dấu vân tay của Định lý Lagrange!`,
                pitfallToAvoid: tex`Đặt hàm hai biến hoặc khảo sát hàm phức tạp theo $b$ trong khi Lagrange giải quyết chỉ bằng $f(x) = \ln x$ siêu sơ cấp!`
              }
            },
            {
              stepIndex: 2,
              title: 'Kiểm tra đầy đủ 2 điều kiện của Định lý Lagrange trên đoạn [a, b]',
              actionTag: 'Kiểm tra giả thiết Lagrange',
              latex: tex`0 < a < b \implies \begin{cases} \hlA{f(x) = \ln x \text{ liên tục trên đoạn đóng } [a, b]} \\ \hlA{f(x) \text{ khả vi trên khoảng mở } (a, b)} \text{ với } \hlR{f'(x) = \dfrac{1}{x}} \end{cases}`,
              transitionLabel: 'Kiểm tra liên tục trên [a, b] và khả vi trên (a, b)',
              explanation: tex`Vì $0 < a < b$ nên toàn bộ đoạn $[a, b]$ nằm gọn trong miền $(0, +\infty)$. Hàm $f(x) = \ln x$ xác định, liên tục trên $[a, b]$ và có đạo hàm $f'(x) = \frac{1}{x}$ tại mọi điểm $x \in (a, b)$, thỏa mãn trọn vẹn giả thiết Định lý Lagrange.`,
              narrationText: 'Bước hai, kiểm tra giả thiết của định lý Lagrange: vì a lớn hơn 0 nên đoạn từ a đến b nằm hoàn toàn trong miền dương. Hàm f x bằng ln x liên tục trên đoạn đóng a b và khả vi trên khoảng mở a b với đạo hàm f phẩy x bằng 1 phần x.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch3-mean-value-theorems',
                  role: 'primary',
                  whyUsed: 'Xác lập hai điều kiện bắt buộc: f thuộc C[a, b] và khả vi trên (a, b).',
                  mappings: [
                    { symbolLatex: tex`[a, b]`, expressionLatex: tex`[a, b] \subset (0, +\infty)`, note: 'Không chứa điểm kỳ dị x = 0' }
                  ]
                },
                {
                  formulaId: 'pre-deriv-exp-log',
                  role: 'prerequisite',
                  whyUsed: 'Đạo hàm của hàm logarit tự nhiên: (ln x)\' = 1/x.',
                  mappings: [
                    { symbolLatex: tex`(\ln x)'`, expressionLatex: tex`\frac{1}{x}`, note: 'Với x > 0' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Điều kiện $0 < a$ của đề bài đảm bảo đoạn $[a, b]$ cách xa điểm $0$ (nơi $\ln x$ không xác định).`,
                whyThisStep: tex`Trong bài thi tự luận, câu nêu rõ "liên tục trên $[a, b]$ và khả vi trên $(a, b)$" chiếm trọn $0{,}25 - 0{,}5$ điểm lý thuyết!`,
                pitfallToAvoid: tex`Viết nhầm "liên tục trên $(a, b)$ và khả vi trên $[a, b]$" (đảo ngược ngoặc vuông và ngoặc tròn!).`
              }
            },
            {
              stepIndex: 3,
              title: 'Áp dụng Định lý Lagrange chỉ ra sự tồn tại của điểm trung gian c ∈ (a, b)',
              actionTag: 'Áp dụng Định lý Lagrange',
              latex: tex`\exists c \in (a, b): \quad \frac{f(b) - f(a)}{b - a} = f'(c) \iff \hlR{\frac{\ln b - \ln a}{b - a} = \frac{1}{c}}`,
              transitionLabel: 'Thay f(b) - f(a) = ln b - ln a và f\'(c) = 1/c',
              explanation: tex`Theo Định lý Lagrange, tồn tại ít nhất một số thực $c$ nằm nghiêm ngặt bên trong khoảng mở $(a, b)$ (tức $0 < a < c < b$) sao cho $\frac{\ln b - \ln a}{b - a} = f'(c) = \frac{1}{c}$.`,
              narrationText: 'Bước ba, theo định lý Lagrange, tồn tại ít nhất một điểm trung gian c thuộc khoảng mở từ a đến b sao cho ln b trừ ln a tất cả chia cho b trừ a bằng đúng f phẩy tại c, tức là bằng 1 phần c.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch3-mean-value-theorems',
                  role: 'primary',
                  whyUsed: 'Áp dụng đẳng thức Lagrange (f(b) - f(a)) / (b - a) = f\'(c).',
                  mappings: [
                    { symbolLatex: tex`c`, expressionLatex: tex`c \in (a, b) \iff a < c < b`, note: 'Điểm trung gian nằm hẳn bên trong khoảng mở' },
                    { symbolLatex: tex`f'(c)`, expressionLatex: tex`\frac{1}{c}`, note: 'Giá trị đạo hàm tại c' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tỉ số phức tạp $\frac{\ln b - \ln a}{b - a}$ đã hóa thân thành phân số đơn giản $\frac{1}{c}$ với $a < c < b$!`,
                whyThisStep: tex`Dấu bất đẳng thức ngặt $<$ của đề bài sinh ra chính từ việc $c$ thuộc **khoảng mở** $(a, b)$ ($a < c < b$)!`,
                pitfallToAvoid: tex`Viết $a \le c \le b$ làm mất dấu bất đẳng thức ngặt $<$ của bài toán!`
              }
            },
            {
              stepIndex: 4,
              title: 'Lấy nghịch đảo bất đẳng thức dương 0 < a < c < b để chặn 1/c',
              actionTag: 'Nghịch đảo đánh giá 1/c',
              latex: tex`0 < a < \hlT{c} < b \implies \hlR{\frac{1}{b} < \frac{1}{c} < \frac{1}{a}} \iff \hlR{\frac{1}{b} < \frac{\ln b - \ln a}{b - a} < \frac{1}{a}}`,
              transitionLabel: 'Nghịch đảo các số dương đổi chiều bất đẳng thức và thế 1/c',
              explanation: tex`Vì $0 < a < c < b$ đều là các số thực dương, khi lấy nghịch đảo chiều bất đẳng thức đảo ngược thành $\frac{1}{b} < \frac{1}{c} < \frac{1}{a}$. Thay $\frac{1}{c} = \frac{\ln b - \ln a}{b - a}$ từ bước 3 vào giữa.`,
              narrationText: 'Bước bốn, xuất phát từ 0 nhỏ hơn a nhỏ hơn c nhỏ hơn b, vì các số đều dương nên lấy nghịch đảo ta được 1 phần b nhỏ hơn 1 phần c và nhỏ hơn 1 phần a. Thay 1 phần c bằng tỉ số ln b trừ ln a chia b trừ a vào chính giữa.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-eq-linear-ineq',
                  role: 'prerequisite',
                  whyUsed: 'Quy tắc lấy nghịch đảo bất đẳng thức các số cùng dấu dương: 0 < a < c < b suy ra 1/b < 1/c < 1/a.',
                  mappings: [
                    { symbolLatex: tex`a < c < b`, expressionLatex: tex`\frac{1}{b} < \frac{1}{c} < \frac{1}{a}`, note: 'Đảo vị trí hai biên a và b' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mẫu số $b$ lớn hơn thì phân số $\frac{1}{b}$ nhỏ hơn nằm bên trái; mẫu số $a$ nhỏ hơn thì $\frac{1}{a}$ lớn hơn nằm bên phải.`,
                whyThisStep: tex`Chỉ còn thiếu thừa số dương $(b - a)$ trên tử của hai biên là khớp y hệt điều phải chứng minh!`,
                pitfallToAvoid: tex`Quên đảo chiều khi nghịch đảo (viết sai thành $\frac{1}{a} < \frac{1}{c} < \frac{1}{b}$).`
              }
            },
            {
              stepIndex: 5,
              title: 'Nhân cả ba vế với số dương (b − a) > 0 và gộp lại ln(b/a)',
              actionTag: 'Nhân (b − a) > 0 hoàn tất CM',
              latex: tex`b - a > 0 \implies \hlR{\frac{b - a}{b} < \ln\left(\frac{b}{a}\right) < \frac{b - a}{a}} \quad (\text{đpcm})`,
              transitionLabel: 'Nhân ba vế với (b - a) > 0 giữ nguyên chiều',
              explanation: tex`Do $a < b$ nên $b - a > 0$. Nhân cả ba vế của bất đẳng thức kép với số dương $(b - a)$ thì chiều bất đẳng thức giữ nguyên, đồng thời viết lại $\ln b - \ln a = \ln\left(\frac{b}{a}\right)$, ta thu được điều phải chứng minh.`,
              narrationText: 'Bước năm, vì b lớn hơn a nên hiệu b trừ a là số dương. Nhân cả ba vế với b trừ a giữ nguyên chiều bất đẳng thức, và gộp ln b trừ ln a trở lại thành ln của b phần a, ta hoàn tất chứng minh bất đẳng thức tổng quát.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'pre-eq-linear-ineq',
                  role: 'prerequisite',
                  whyUsed: 'Nhân cả ba vế bất đẳng thức với số dương (b - a) > 0 thì chiều không đổi.',
                  mappings: [
                    { symbolLatex: tex`k > 0`, expressionLatex: tex`b - a > 0`, note: 'Khử mẫu ở vế giữa' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Nêu rõ lý do "$b - a > 0$" trước khi nhân qua bất đẳng thức.`,
                whyThisStep: tex`Chặt chẽ 100% về dấu!`,
                pitfallToAvoid: tex`Nhân hai vế bất đẳng thức với $(b - a)$ mà không giải thích vì sao $(b - a) > 0$.`
              }
            },
            {
              stepIndex: 6,
              title: 'Áp dụng trực tiếp với a = 100 và b = 101 để suy ra bất đẳng thức số',
              actionTag: 'Áp dụng với a = 100, b = 101',
              latex: tex`\text{Chọn } \hlA{a = 100, \; b = 101} \; (0 < 100 < 101) \implies \frac{101 - 100}{101} < \ln\left(\frac{101}{100}\right) < \frac{101 - 100}{100} \iff \hlR{\frac{1}{101} < \ln\left(\frac{101}{100}\right) < \frac{1}{100}}`,
              transitionLabel: 'Thay a = 100, b = 101 (với b - a = 1)',
              explanation: tex`Chọn $a = 100$ và $b = 101$ thỏa mãn $0 < a < b$ với $b - a = 1$, thay thẳng vào bất đẳng thức vừa chứng minh ta có ngay $\frac{1}{101} < \ln\left(\frac{101}{100}\right) < \frac{1}{100}$ (ước lượng $\ln(1{,}01) \in (0{,}0099; 0{,}01)$ cực kỳ chính xác không cần máy tính!).`,
              narrationText: 'Bước sáu, áp dụng bất đẳng thức vừa chứng minh cho cặp số dương a bằng 100 và b bằng 101. Vì hiệu 101 trừ 100 bằng 1, ta suy ra ngay 1 phần 101 nhỏ hơn ln của 101 phần 100 và nhỏ hơn 1 phần 100.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch3-mean-value-theorems',
                  role: 'primary',
                  whyUsed: 'Đặc biệt hóa kết quả Lagrange cho cặp số nguyên liên tiếp n = 100 và n + 1 = 101.',
                  mappings: [
                    { symbolLatex: tex`a, \; b`, expressionLatex: tex`100, \; 101`, note: 'Suy ra còn có (1 + 1/100)^{100} < e < (1 + 1/100)^{101}!' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Nếu mũ hóa bất đẳng thức tổng quát $\frac{1}{n+1} < \ln\left(1 + \frac{1}{n}\right) < \frac{1}{n}$, ta còn chứng minh được $\left(1 + \frac{1}{n}\right)^n < e < \left(1 + \frac{1}{n}\right)^{n+1}$!`,
                whyThisStep: tex`Thấy được mối liên kết kỳ diệu giữa Định lý Lagrange của Chương 3 và Giới hạn cơ số $e$ của Chương 1!`,
                pitfallToAvoid: tex`Đặt ngược $a = 101, b = 100$ vi phạm giả thiết $a < b$.`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'calc1-ch3-q5-1',
          question: tex`Cho hàm số $f(x) = x^2 - 4x + 3$ trên đoạn $[1, 3]$. Điểm $c \in (1, 3)$ thỏa mãn kết luận của **Định lý Rolle** ($f'(c) = 0$) là giá trị nào?`,
          options: [
            tex`$c = 1$`,
            tex`$c = 2$`,
            tex`$c = 3$`,
            tex`$c = \frac{3}{2}$`
          ],
          correctIndex: 1,
          explanation: tex`$f(x)$ liên tục trên $[1, 3]$, khả vi trên $(1, 3)$ và có $f(1) = 1 - 4 + 3 = 0 = f(3) = 9 - 12 + 3$. Giải $f'(c) = 2c - 4 = 0 \iff c = 2 \in (1, 3)$!`
        },
        {
          id: 'calc1-ch3-q5-2',
          question: tex`Cho các số thực $a, b, c$ thỏa mãn $\frac{a}{3} + \frac{b}{2} + c = 0$. Áp dụng Định lý Rolle cho hàm số nào dưới đây trên đoạn $[0, 1]$ sẽ chứng minh được ngay phương trình $a x^2 + b x + c = 0$ luôn có ít nhất một nghiệm thuộc khoảng $(0, 1)$?`,
          options: [
            tex`$F(x) = a x^2 + b x + c$`,
            tex`$F(x) = 2a x + b$`,
            tex`$F(x) = \frac{a}{3}x^3 + \frac{b}{2}x^2 + c x$`,
            tex`$F(x) = a x^3 + b x^2 + c x$`
          ],
          correctIndex: 2,
          explanation: tex`Chọn hàm nguyên hàm $F(x) = \frac{a}{3}x^3 + \frac{b}{2}x^2 + c x$. Khi đó $F$ liên tục trên $[0, 1]$, khả vi trên $(0, 1)$, có $F(0) = 0$ và $F(1) = \frac{a}{3} + \frac{b}{2} + c = 0 = F(0)$. Theo Định lý Rolle, $\exists x_0 \in (0, 1)$ sao cho $F'(x_0) = a x_0^2 + b x_0 + c = 0$!`
        }
      ]
    },

    // =========================================================================
    // 6. CÔNG THỨC KHAI TRIỂN TAYLOR & MACLAURIN (PHẦN DƯ PEANO & LAGRANGE)
    // =========================================================================
    {
      id: 'calc1-ch3-taylor-maclaurin-expansion',
      kind: 'main',
      courseId: 'calc1',
      chapterId: 'calc1-ch3-derivatives-differentials',
      order: 6,
      title: 'Công thức Khai triển Taylor & Maclaurin với Phần dư Peano và Phần dư Lagrange',
      shortTitle: 'Khai triển Taylor & Maclaurin',
      level: 'nang-cao',
      universityTopic: 'Giải tích 1 — Xấp xỉ hàm khả vi bằng đa thức Taylor và đánh giá sai số phần dư',
      formulaLatex: tex`\begin{aligned} &f(x) = \sum_{k=0}^{n} \frac{f^{(k)}(x_0)}{k!}(x - x_0)^k + R_n(x), \qquad (\text{Maclaurin là trường hợp } x_0 = 0) \\ &\text{Phần dư Peano: } R_n(x) = o\left((x - x_0)^n\right) \; (x \to x_0); \qquad \text{Phần dư Lagrange: } R_n(x) = \frac{f^{(n+1)}(c)}{(n + 1)!}(x - x_0)^{n+1} \end{aligned}`,
      conditionsLatex: tex`\text{Peano: } f \text{ khả vi đến cấp } n \text{ tại } x_0. \quad \text{Lagrange: } f \text{ có đạo hàm đến cấp } n + 1 \text{ trên lân cận chứa } x_0 \text{ và } x \text{ (với } c \text{ nằm giữa } x_0 \text{ và } x\text{).}`,
      plainLanguage: tex`Định lý Taylor nói rằng mọi hàm số trơn phức tạp (như $e^x, \sin x, \ln(1+x)$) quanh điểm $x_0$ đều có thể "hóa thân" thành một **đa thức bậc $n$** có cùng giá trị, cùng đạo hàm cấp $1, 2, \dots, n$ tại $x_0$, cộng thêm một phần sai số nhỏ $R_n(x)$. Khi $x_0 = 0$, công thức mang tên **Maclaurin**. Bạn chọn loại phần dư theo đúng mục đích: nếu chỉ cần **tính giới hạn** tại $x_0$ hoặc **đọc nhanh đạo hàm cấp cao $f^{(k)}(x_0)$**, hãy dùng **phần dư Peano** $o((x - x_0)^n)$ siêu gọn; còn nếu cần **tính gần đúng một con số (như $\sqrt{e}$, $\sin 1^\circ$) kèm đánh giá độ lớn sai số tối đa $|\text{sai số}| \le \varepsilon$**, BẮT BUỘC phải dùng **phần dư Lagrange** $\frac{f^{(n+1)}(c)}{(n+1)!}(x - x_0)^{n+1}$!`,
      miniExampleLatex: tex`f(x) = \frac{1}{1 - x} = 1 + x + x^2 + \dots + x^n + o(x^n) \; (x \to 0) \implies \frac{f^{(n)}(0)}{n!} = 1 \implies f^{(n)}(0) = n!`,
      miniExampleNote: tex`Tính duy nhất của khai triển Maclaurin: biết hệ số của $x^k$ là $a_k$, suy ra ngay $f^{(k)}(0) = k! \cdot a_k$ không cần đạo hàm một dòng nào!`,
      variants: [
        {
          title: 'Dạng số gia với θ ∈ (0, 1) của phần dư Lagrange (hay dùng đánh giá sai số)',
          latex: tex`R_n(x) = \frac{f^{(n+1)}\left(x_0 + \theta(x - x_0)\right)}{(n + 1)!}(x - x_0)^{n+1}, \qquad 0 < \theta < 1`,
          note: tex`Đặc biệt khi $n = 0$: $f(x) = f(x_0) + f'(c)(x - x_0)$ chính là Định lý Lagrange ở mục 5! Phần dư Lagrange thực chất là sự tổng quát hóa Định lý Lagrange lên cấp $n + 1$.`
        },
        {
          title: 'Mẹo đọc đạo hàm cấp cao tại x₀ từ hệ số Taylor – Maclaurin (Định lý duy nhất)',
          latex: tex`f(x) = \sum_{k=0}^{n} a_k (x - x_0)^k + o\left((x - x_0)^n\right) \implies f^{(k)}(x_0) = k! \cdot a_k \quad (\forall k = 0, 1, \dots, n)`,
          note: tex`Ví dụ cho $f(x) = x^3 \sin(x^2)$, hỏi $f^{(11)}(0)$! Đạo hàm 11 lần hay Leibniz đều chết mệt, nhưng khai triển Maclaurin: $x^3\left(x^2 - \frac{x^6}{3!} + \frac{x^{10}}{5!} - \dots\right) = x^5 - \frac{x^9}{6} + \frac{x^{13}}{120} - \dots$ không hề có số hạng $x^{11}$ ($a_{11} = 0$) $\implies f^{(11)}(0) = 0$ trong 3 giây; còn $f^{(9)}(0) = 9! \cdot \left(-\frac{1}{6}\right)$!`
        },
        {
          title: 'Kỹ thuật dịch tâm u = x − x₀ khi viết khai triển Taylor tại điểm x₀ ≠ 0',
          latex: tex`\text{Đặt } u = x - x_0 \iff x = x_0 + u \; (u \to 0), \text{ biến đổi về bảng Maclaurin theo } u \text{ rồi thay lại } u = x - x_0!`,
          note: tex`Ví dụ khai triển Taylor $\ln x$ tại $x_0 = 2$: đặt $u = x - 2 \Rightarrow \ln x = \ln(2 + u) = \ln\left[2\left(1 + \frac{u}{2}\right)\right] = \ln 2 + \ln\left(1 + \frac{u}{2}\right)$, dùng bảng Maclaurin $\ln(1 + t)$ với $t = \frac{u}{2}$ nhanh gấp 5 lần việc tính đạo hàm cấp $n$!`
        }
      ],
      patternRecognition: [
        tex`Đề bài yêu cầu: "Viết khai triển Taylor của hàm số $f(x)$ tại lân cận điểm $x_0$ đến bậc $n$ với phần dư Peano (hoặc Lagrange)" — luôn ưu tiên đặt $u = x - x_0$ để quy về bảng Maclaurin chuẩn!`,
        tex`Đề yêu cầu tính giá trị đạo hàm cấp rất cao tại $0$ của hàm hợp kiểu $f(x) = e^{x^2}$, $f(x) = \ln(1 + x^3)$, $f(x) = \arctan(2x)$ (Leibniz không áp dụng được cho hàm hợp!): **100% khai triển Maclaurin rồi nhân hệ số $a_k$ với $k!$**!`,
        tex`Đề yêu cầu tính gần đúng số $e, \sqrt{e}, \ln(1{,}1), \cos(0{,}2)$ bằng đa thức Maclaurin bậc $n$ và **ước lượng sai số**: viết phần dư Lagrange $R_n(x)$ và chặn $|f^{(n+1)}(c)| \le M$.`
      ],
      patternKeywords: [
        'khai trien taylor', 'khai trien maclaurin', 'phan du peano', 'phan du lagrange', 'danh gia sai so taylor', 'tinh f^(n)(0) bang maclaurin'
      ],
      examTips: [
        tex`**Tuyệt chiêu ăn điểm câu 10 điểm đề thi cuối kỳ** (tính $f^{(n)}(0)$ hàm hợp): Nhớ công thức vàng **$f^{(k)}(0) = k! \times (\text{hệ số của } x^k \text{ trong khai triển Maclaurin})$**! Đừng quên nhân với $k!$ (rất nhiều bạn tìm đúng hệ số $a_k$ rồi khoanh luôn $a_k$ mà quên nhân $k!$!).`,
        tex`Khi khai triển Taylor tại $x_0 \neq 0$, phần dư Peano phải viết đúng theo tâm $x_0$ là **$o\left((x - x_0)^n\right)$** chứ KHÔNG PHẢI $o(x^n)$!`
      ],
      classicMistakes: [
        tex`Viết khai triển Taylor tại $x_0 = 1$ đến bậc $3$ mà ghi đuôi phần dư là $+ o(x^3)$ thay vì $+ o\left((x - 1)^3\right)$! (Khi $x \to 1$ thì $x^3 \to 1$ đâu phải vô cùng bé!).`,
        tex`Nhầm lẫn giai thừa trong bảng Maclaurin: của $\sin x, \cos x, e^x$ có dấu **giai thừa $k!$** dưới mẫu ($\frac{x^3}{3!} = \frac{x^3}{6}$), trong khi của $\ln(1 + x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \frac{x^4}{4} + \dots$ chỉ chia cho **$k$ (KHÔNG CÓ giai thừa!)** vì $(k-1)!$ ở tử đã rút gọn với $k!$ ở mẫu!`
      ],
      prerequisiteIds: [
        'pre-log-product-quotient-power',
        'pre-pow-basic-rules',
        'pre-deriv-exp-log',
        'pre-eq-linear-ineq'
      ],
      relatedFormulaIds: [
        'calc1-ch1-lhopital-taylor-limits',
        'calc1-ch3-higher-derivatives-leibniz',
        'calc1-ch3-mean-value-theorems'
      ],
      workedExamples: [
        {
          id: 'calc1-ch3-ex-taylor-1',
          difficulty: 'trung-binh',
          title: 'Viết khai triển Taylor tại x₀ = 2 bằng kỹ thuật dịch tâm và suy ra đạo hàm cấp cao f^{(n)}(2)',
          problemStatement: tex`Viết khai triển Taylor của hàm số $f(x) = \ln(x + 1)$ tại lân cận điểm $x_0 = 2$ đến bậc $3$ với phần dư Peano, và tìm công thức tổng quát của $f^{(3)}(2)$ cũng như kiểm chứng từ hệ số khai triển.`,
          problemLatex: tex`f(x) = \ln(x + 1) \text{ tại } x_0 = 2 \text{ đến bậc } 3 \implies f(x) = \sum_{k=0}^{3} a_k (x - 2)^k + o\left((x - 2)^3\right)`,
          goalSummary: tex`Đặt biến dịch tâm $u = x - 2 \to 0$, biến đổi $\ln(x + 1) = \ln(3 + u) = \ln 3 + \ln\left(1 + \frac{u}{3}\right)$, áp dụng khai triển Maclaurin chuẩn của $\ln(1 + t)$ với $t = \frac{u}{3}$ đến bậc $3$, trả lại biến $(x - 2)$ rồi đọc $f^{(3)}(2) = 3! \cdot a_3$.`,
          finalAnswerLatex: tex`\ln(x + 1) = \ln 3 + \frac{x - 2}{3} - \frac{(x - 2)^2}{18} + \frac{(x - 2)^3}{81} + o\left((x - 2)^3\right); \qquad f^{(3)}(2) = \frac{2}{27}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Đặt biến phụ dịch tâm u = x − 2 để đưa điểm x → 2 về u → 0',
              actionTag: 'Đặt biến dịch tâm u = x − 2',
              latex: tex`\text{Đặt } \hlA{u = x - 2} \iff \hlR{x = 2 + u} \quad (x \to 2 \iff u \to 0) \implies f(x) = \ln(\hlT{2 + u} + 1) = \hlR{\ln(3 + u)}`,
              transitionLabel: 'Đề bài xuất phát & Đổi biến u = x - 2',
              explanation: tex`Thay vì tính đạo hàm trực tiếp nhiều lần tại $x_0 = 2$, ta đặt $u = x - 2 \iff x = 2 + u$. Khi $x \to 2$ thì $u \to 0$, biểu thức hàm số trở thành $\ln((2 + u) + 1) = \ln(3 + u)$.`,
              narrationText: 'Bước một, để tận dụng bảng khai triển Maclaurin tại điểm 0, ta đặt biến phụ dịch tâm u bằng x trừ 2, suy ra x bằng 2 cộng u. Khi x tiến về 2 thì u tiến về 0, và hàm số trở thành ln của 3 cộng u.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch3-taylor-maclaurin-expansion',
                  role: 'primary',
                  whyUsed: 'Kỹ thuật dịch tâm u = x - x_0 quy bài toán Taylor bất kỳ về bài toán Maclaurin tại u = 0.',
                  mappings: [
                    { symbolLatex: tex`x - x_0`, expressionLatex: tex`u = x - 2`, note: 'Lũy thừa u^k chính là (x - 2)^k' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tâm khai triển $x_0 = 2 \neq 0$.`,
                whyThisStep: tex`Mọi công thức Maclaurin chỉ đúng cho biến tiến về $0$, nên bước đặt $u = x - x_0$ là cầu nối chuẩn xác nhất.`,
                pitfallToAvoid: tex`Áp dụng thẳng công thức $\ln(1 + x) = x - \frac{x^2}{2} + \dots$ cho $x \to 2$ (SAI NẶNG vì $x$ tiến về $2$ chứ không tiến về $0$!).`
              }
            },
            {
              stepIndex: 2,
              title: 'Rút hằng số 3 ra ngoài để tạo dạng chuẩn ln(1 + t) với t = u/3 → 0',
              actionTag: 'Tạo cấu trúc ln(1 + t)',
              latex: tex`\ln(3 + u) = \ln\left[3\left(1 + \frac{u}{3}\right)\right] = \hlR{\ln 3 + \ln\left(1 + \frac{u}{3}\right)}`,
              transitionLabel: 'Đặt 3 làm nhân tử chung trong ln và dùng ln(3·M) = ln 3 + ln M',
              explanation: tex`Bảng Maclaurin chuẩn có dạng $\ln(1 + t)$ (bắt đầu bằng số $1$!). Vì trong ngoặc đang là $(3 + u)$, ta đặt $3$ ra ngoài: $3 + u = 3\left(1 + \frac{u}{3}\right)$, rồi dùng quy tắc logarit của tích tách thành $\ln 3 + \ln\left(1 + \frac{u}{3}\right)$.`,
              narrationText: 'Bước hai, để tạo ra số 1 đứng đầu giống công thức chuẩn ln của 1 cộng t, ta đặt số 3 ra ngoài làm nhân tử chung bên trong dấu logarit, rồi dùng quy tắc logarit của một tích tách thành ln 3 cộng với ln của 1 cộng u phần 3.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Đặt thừa số 3 ra khỏi tổng 3 + u = 3(1 + u/3).',
                  mappings: [
                    { symbolLatex: tex`3 + u`, expressionLatex: tex`3\left(1 + \frac{u}{3}\right)`, note: 'Tạo số 1 chuẩn' }
                  ]
                },
                {
                  formulaId: 'pre-log-product-quotient-power',
                  role: 'prerequisite',
                  whyUsed: 'Công thức logarit của tích: ln(A * B) = ln A + ln B (với A = 3 > 0, B = 1 + u/3 > 0 quanh u = 0).',
                  mappings: [
                    { symbolLatex: tex`\ln(3B)`, expressionLatex: tex`\ln 3 + \ln\left(1 + \frac{u}{3}\right)`, note: 'ln 3 chính là hệ số tự do f(2)!' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hằng số tự do tách ra là $\ln 3$ khớp đúng $f(2) = \ln(2 + 1) = \ln 3$!`,
                whyThisStep: tex`Lượng $t = \frac{u}{3} \to 0$ khi $u \to 0$ đã sẵn sàng lắp vào khai triển Maclaurin của $\ln(1 + t)$.`,
                pitfallToAvoid: tex`Tách sai đại số $\ln(3 + u) = \ln 3 + \ln u$!`
              }
            },
            {
              stepIndex: 3,
              title: 'Áp dụng công thức Maclaurin của ln(1 + t) đến bậc 3 với t = u/3',
              actionTag: 'Khai triển Maclaurin ln(1 + t)',
              latex: tex`\ln(1 + t) = t - \frac{t^2}{2} + \frac{t^3}{3} + o(t^3) \xrightarrow{\hlA{t = \frac{u}{3}}} \ln\left(1 + \frac{u}{3}\right) = \hlR{\frac{u}{3} - \frac{1}{2}\left(\frac{u}{3}\right)^2 + \frac{1}{3}\left(\frac{u}{3}\right)^3 + o\left(\left(\frac{u}{3}\right)^3\right)}`,
              transitionLabel: 'Thay t = u/3 → 0 vào ln(1 + t) = t - t²/2 + t³/3 + o(t³)',
              explanation: tex`Áp dụng khai triển Maclaurin $\ln(1 + t) = t - \frac{t^2}{2} + \frac{t^3}{3} + o(t^3)$ (lưu ý mẫu số là $1, 2, 3$ KHÔNG có giai thừa, dấu đan xen $+, -, +$) với $t = \frac{u}{3}$.`,
              narrationText: 'Bước ba, áp dụng công thức khai triển Maclaurin của ln 1 cộng t đến bậc 3 là t trừ t bình chia 2 cộng t mũ 3 chia 3 cộng o nhỏ của t mũ 3. Thay t bằng u phần 3 vào từng số hạng.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch3-taylor-maclaurin-expansion',
                  role: 'primary',
                  whyUsed: 'Khai triển Maclaurin chuẩn của hàm logarit ln(1 + t) đến bậc 3 với phần dư Peano.',
                  mappings: [
                    { symbolLatex: tex`t`, expressionLatex: tex`\frac{u}{3}`, note: 'Vô cùng bé bậc 1 theo u' }
                  ]
                },
                {
                  formulaId: 'calc1-ch1-lhopital-taylor-limits',
                  role: 'related',
                  whyUsed: 'Bảng các khai triển Maclaurin sơ cấp đến bậc n.',
                  mappings: [
                    { symbolLatex: tex`\ln(1 + t)`, expressionLatex: tex`t - \frac{t^2}{2} + \frac{t^3}{3} + o(t^3)`, note: 'Mẫu số là k chứ không phải k!' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đan dấu $+, -, +$ và mẫu số là $1, 2, 3$ (không phải $1!, 2!, 3!$).`,
                whyThisStep: tex`Thay $t = \frac{u}{3}$ có đóng ngoặc đầy đủ để tính lũy thừa mẫu số $3^2 = 9, 3^3 = 27$ chính xác.`,
                pitfallToAvoid: tex`Viết nhầm $\frac{t^3}{3!} = \frac{t^3}{6}$ ở số hạng bậc 3 của $\ln(1 + t)$!`
              }
            },
            {
              stepIndex: 4,
              title: 'Thu gọn các hệ số phân số và phần dư Peano theo biến u',
              actionTag: 'Thu gọn hệ số theo u',
              latex: tex`f(2 + u) = \ln 3 + \frac{u}{3} - \frac{1}{2} \cdot \frac{u^2}{9} + \frac{1}{3} \cdot \frac{u^3}{27} + o(u^3) = \hlR{\ln 3 + \frac{u}{3} - \frac{u^2}{18} + \frac{u^3}{81} + o(u^3)}`,
              transitionLabel: 'Tính 2·9 = 18, 3·27 = 81 và o((u/3)³) = o(u³)',
              explanation: tex`Tính các mẫu số: $2 \times 3^2 = 2 \times 9 = 18$, và $3 \times 3^3 = 3 \times 27 = 81$. Hằng số $\frac{1}{27}$ trong $o\left(\frac{u^3}{27}\right)$ được hấp thụ vào ký hiệu Peano thành $o(u^3)$.`,
              narrationText: 'Bước bốn, thu gọn các mẫu số lũy thừa: 2 nhân 9 bằng 18, 3 nhân 27 bằng 81, và thu gọn phần dư Peano thành o nhỏ của u mũ 3. Kết hợp với hằng số ln 3 ở bước hai ta được đa thức bậc 3 theo u.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: 'Tính lũy thừa của thương (u/3)^2 = u^2/9 và (u/3)^3 = u^3/27.',
                  mappings: [
                    { symbolLatex: tex`\frac{1}{3} \cdot \frac{u^3}{27}`, expressionLatex: tex`\frac{u^3}{81}`, note: 'Hệ số a_3 = 1/81' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Các hệ số thu gọn tối giản: $a_0 = \ln 3, \; a_1 = \frac{1}{3}, \; a_2 = -\frac{1}{18}, \; a_3 = \frac{1}{81}$.`,
                whyThisStep: tex`Chỉ còn bước thay ngược $u = x - 2$ để trả về biến gốc $x$.`,
                pitfallToAvoid: tex`Nhân nhầm $3 \times 27 = 71$ hoặc bỏ sót hằng số $\ln 3$ ở đầu.`
              }
            },
            {
              stepIndex: 5,
              title: 'Thay ngược u = x − 2 để hoàn tất khai triển Taylor tại x₀ = 2',
              actionTag: 'Trả biến x − 2 hoàn chỉnh',
              latex: tex`\ln(x + 1) = \hlR{\ln 3 + \frac{x - 2}{3} - \frac{(x - 2)^2}{18} + \frac{(x - 2)^3}{81} + o\left((x - 2)^3\right)} \quad (x \to 2)`,
              transitionLabel: 'Thế u = x - 2 vào toàn bộ đa thức và phần dư Peano',
              explanation: tex`Thay $u = x - 2$ trở lại biểu thức ở bước 4 (kể cả trong phần dư Peano $o(u^3) = o\left((x - 2)^3\right)$!), ta thu được khai triển Taylor chuẩn mực của $\ln(x + 1)$ tại $x_0 = 2$ đến bậc $3$.`,
              narrationText: 'Bước năm, thay ngược u bằng x trừ 2 vào tất cả các số hạng và cả vào phần dư Peano, ta hoàn tất khai triển Taylor của ln x cộng 1 tại điểm x 0 bằng 2 đến bậc 3.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch3-taylor-maclaurin-expansion',
                  role: 'primary',
                  whyUsed: 'Biểu diễn hoàn chỉnh công thức Taylor theo các lũy thừa của (x - x_0) và phần dư o((x - x_0)^n).',
                  mappings: [
                    { symbolLatex: tex`(x - x_0)^k`, expressionLatex: tex`(x - 2)^k`, note: 'k = 0, 1, 2, 3' },
                    { symbolLatex: tex`R_3(x)`, expressionLatex: tex`o\left((x - 2)^3\right)`, note: 'Phần dư Peano tại tâm x_0 = 2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mọi chữ $u$ (kể cả trong chữ $o(\dots)$) đều đã được thay bằng $(x - 2)$!`,
                whyThisStep: tex`Đây là hình thức chuẩn 100% để ăn điểm tối đa câu khai triển Taylor.`,
                pitfallToAvoid: tex`Thay $u = x - 2$ ở đa thức nhưng quên thay trong phần dư (để sót $+ o(u^3)$ hoặc viết nhầm $+ o(x^3)$).`
              }
            },
            {
              stepIndex: 6,
              title: 'Đọc giá trị đạo hàm cấp 3 tại x₀ = 2 từ hệ số a₃ (và kiểm chứng chéo)',
              actionTag: 'Suy ra f^{(3)}(2) = 3! · a₃',
              latex: tex`a_3 = \frac{f^{(3)}(2)}{3!} = \hlA{\frac{1}{81}} \implies f^{(3)}(2) = 3! \cdot \frac{1}{81} = \frac{6}{81} = \hlR{\frac{2}{27}} \quad \left(\text{Khớp: } \frac{(-1)^2 \cdot 2!}{(2 + 1)^3} = \frac{2}{27}\right)`,
              transitionLabel: 'Đồng nhất hệ số của (x - 2)³ với f^{(3)}(2) / 3!',
              explanation: tex`Theo tính duy nhất của khai triển Taylor, hệ số của $(x - 2)^3$ chính là $a_3 = \frac{f^{(3)}(2)}{3!} = \frac{1}{81}$. Nhân $3! = 6$ sang phải được $f^{(3)}(2) = \frac{6}{81} = \frac{2}{27}$. Kiểm chứng bằng công thức đạo hàm cấp $n$ của $\ln(x + 1)$ là $\frac{(-1)^{3-1} 2!}{(x + 1)^3}$ tại $x = 2$ cũng cho đúng $\frac{2}{3^3} = \frac{2}{27}$!`,
              narrationText: 'Bước sáu, đồng nhất hệ số của x trừ 2 tất cả mũ 3 là 1 phần 81 với f đạo hàm cấp 3 tại 2 chia cho 3 giai thừa. Nhân 3 giai thừa là 6 sang vế phải và rút gọn cho 3, ta tìm được f đạo hàm cấp 3 tại 2 bằng 2 phần 27, khớp tuyệt đối với công thức đạo hàm cấp cao trực tiếp.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch3-taylor-maclaurin-expansion',
                  role: 'primary',
                  whyUsed: 'Sử dụng định lý duy nhất của đa thức Taylor: f^{(k)}(x_0) = k! * a_k.',
                  mappings: [
                    { symbolLatex: tex`a_3`, expressionLatex: tex`\frac{1}{81}`, note: 'Hệ số của (x - 2)^3' },
                    { symbolLatex: tex`3! \cdot a_3`, expressionLatex: tex`6 \cdot \frac{1}{81} = \frac{2}{27}`, note: 'Giá trị đạo hàm cấp 3 tại x_0 = 2' }
                  ]
                },
                {
                  formulaId: 'calc1-ch3-higher-derivatives-leibniz',
                  role: 'related',
                  whyUsed: 'Kiểm chứng chéo bằng công thức [ln(x + 1)]^{(n)} = (-1)^{n-1} (n-1)! / (x + 1)^n.',
                  mappings: [
                    { symbolLatex: tex`n = 3, \; x = 2`, expressionLatex: tex`\frac{2!}{3^3} = \frac{2}{27}`, note: 'Hai phương pháp khớp nhau 100%' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Phép kiểm chứng hai chiều (Dịch tâm Maclaurin $\leftrightarrow$ Đạo hàm cấp cao) khớp nhau từng con số!`,
                whyThisStep: tex`Trong phòng thi, phép kiểm chứng 5 giây này giúp bạn biết chắc chắn 100% mình không hề tính sai bất kỳ dấu hay mẫu số nào ở 5 bước trên!`,
                pitfallToAvoid: tex`Quên nhân với $3! = 6$ (kết luận nhầm $f^{(3)}(2) = \frac{1}{81}$).`
              }
            }
          ]
        },
        {
          id: 'calc1-ch3-ex-taylor-2',
          difficulty: 'kho',
          title: 'Dùng khai triển Maclaurin với phần dư Lagrange tính gần đúng √e và đánh giá sai số',
          problemStatement: tex`Viết công thức Maclaurin của hàm số $f(x) = e^x$ đến bậc $n = 3$ với phần dư Lagrange. Áp dụng tại $x = \frac{1}{2}$ để tính giá trị xấp xỉ của $\sqrt{e}$ và chứng minh sai số tuyệt đối nhỏ hơn $0{,}005$ (cho biết $e < 3$).`,
          problemLatex: tex`e^x = \sum_{k=0}^{3} \frac{x^k}{k!} + R_3(x) \xrightarrow{x = \frac{1}{2}} \sqrt{e} \approx ?, \quad |R_3(1/2)| < 0{,}005`,
          goalSummary: tex`Viết công thức Maclaurin bậc $3$ kèm phần dư Lagrange $R_3(x) = \frac{e^c}{4!}x^4$, thay $x = \frac{1}{2}$ tính phân số xấp xỉ của $\sqrt{e}$, sau đó dùng điều kiện $0 < c < \frac{1}{2}$ và $e < 3$ để chặn trên $|R_3(1/2)|$.`,
          finalAnswerLatex: tex`\sqrt{e} \approx \frac{79}{48} \approx 1{,}64583, \qquad \left|R_3\left(\frac{1}{2}\right)\right| < \frac{\sqrt{3}}{384} < \frac{2}{384} = \frac{1}{192} \approx 0{,}0052 \text{ (chặt hơn: } \sqrt{3} < 1{,}74 \Rightarrow < 0{,}0046 < 0{,}005\text{)}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Tính các đạo hàm cấp cao của f(x) = e^x tại x₀ = 0 và tại điểm trung gian c',
              actionTag: 'Tính đạo hàm cấp k của e^x',
              latex: tex`f(x) = e^x \implies f^{(k)}(x) = e^x, \;\forall k \ge 0 \implies \begin{cases} \hlR{f^{(k)}(0) = e^0 = 1} \; (k = 0, 1, 2, 3) \\ \hlR{f^{(4)}(c) = e^c} \end{cases}`,
              transitionLabel: 'Đề bài xuất phát & Tính đạo hàm đến cấp n + 1 = 4',
              explanation: tex`Hàm mũ tự nhiên $f(x) = e^x$ khả vi vô hạn lần trên $\mathbb{R}$ với mọi đạo hàm $f^{(k)}(x) = e^x$. Tại tâm Maclaurin $x_0 = 0$, ta có $f(0) = f'(0) = f''(0) = f^{(3)}(0) = 1$, và đạo hàm cấp $n + 1 = 4$ tại điểm trung gian $c$ là $f^{(4)}(c) = e^c$.`,
              narrationText: 'Bước một, hàm số f x bằng e mũ x có đạo hàm mọi cấp đều bằng chính e mũ x. Tại x 0 bằng 0, mọi đạo hàm từ cấp 0 đến cấp 3 đều bằng 1, còn đạo hàm cấp 4 tại điểm trung gian c bằng e mũ c.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch3-higher-derivatives-leibniz',
                  role: 'related',
                  whyUsed: 'Đạo hàm cấp k của hàm mũ tự nhiên: (e^x)^{(k)} = e^x.',
                  mappings: [
                    { symbolLatex: tex`f^{(k)}(0)`, expressionLatex: tex`1`, note: 'Các tử số của hệ số Maclaurin đều bằng 1' },
                    { symbolLatex: tex`f^{(4)}(c)`, expressionLatex: tex`e^c`, note: 'Xuất hiện trong phần dư Lagrange bậc 3' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đề yêu cầu khai triển bậc $n = 3$ kèm đánh giá sai số, nên phần dư Lagrange phải dùng tới đạo hàm cấp $n + 1 = 4$!`,
                whyThisStep: tex`Chuẩn bị đủ cả 4 hệ số đa thức lẫn biểu thức đạo hàm cấp 4 cho phần dư.`,
                pitfallToAvoid: tex`Viết phần dư Lagrange của khai triển bậc $3$ mà lại dùng bậc $3$ ($\frac{f^{(3)}(c)}{3!}x^3$) thay vì bậc $n + 1 = 4$ ($\frac{f^{(4)}(c)}{4!}x^4$)!`
              }
            },
            {
              stepIndex: 2,
              title: 'Viết công thức Maclaurin bậc 3 của e^x kèm phần dư Lagrange R₃(x)',
              actionTag: 'Lập công thức Maclaurin + Lagrange',
              latex: tex`e^x = \hlR{1 + x + \frac{x^2}{2!} + \frac{x^3}{3!}} + \hlA{\frac{e^c}{4!}x^4} \quad (\text{với } c \text{ nằm giữa } 0 \text{ và } x)`,
              transitionLabel: 'Ráp f^{(k)}(0) = 1 và R₃(x) = f^{(4)}(c) · x⁴ / 4!',
              explanation: tex`Thay các đạo hàm ở bước 1 vào công thức Maclaurin bậc $3$ với phần dư Lagrange: $e^x = 1 + x + \frac{x^2}{2} + \frac{x^3}{6} + R_3(x)$, trong đó $R_3(x) = \frac{e^c}{24}x^4$ với $c$ nằm nghiêm ngặt giữa $0$ và $x$ (tức $c = \theta x, \; 0 < \theta < 1$).`,
              narrationText: 'Bước hai, ráp vào công thức Maclaurin bậc 3 với phần dư Lagrange, ta được e mũ x bằng 1 cộng x cộng x bình chia 2 giai thừa cộng x mũ 3 chia 3 giai thừa, cộng với phần dư e mũ c chia 4 giai thừa nhân x mũ 4, với c nằm giữa 0 và x.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch3-taylor-maclaurin-expansion',
                  role: 'primary',
                  whyUsed: 'Công thức Maclaurin đến bậc n = 3 với phần dư dạng Lagrange.',
                  mappings: [
                    { symbolLatex: tex`P_3(x)`, expressionLatex: tex`1 + x + \frac{x^2}{2} + \frac{x^3}{6}`, note: 'Đa thức xấp xỉ bậc 3' },
                    { symbolLatex: tex`R_3(x)`, expressionLatex: tex`\frac{e^c}{24}x^4`, note: '4! = 24, c nằm giữa 0 và x' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Khác với giới hạn dùng $o(x^3)$, bài toán sai số cụ thể bắt buộc phải có biểu thức tường minh $\frac{e^c}{24}x^4$!`,
                whyThisStep: tex`Chính biểu thức $\frac{e^c}{24}x^4$ mới cho phép ta thay $x = \frac{1}{2}$ vào để ước lượng bằng số!`,
                pitfallToAvoid: tex`Tính nhầm $4! = 12$ hoặc $4! = 16$ thay vì $4! = 1 \cdot 2 \cdot 3 \cdot 4 = 24$.`
              }
            },
            {
              stepIndex: 3,
              title: 'Thay x = 1/2 vào đa thức Maclaurin P₃(x) để tính giá trị xấp xỉ của √e',
              actionTag: 'Tính giá trị xấp xỉ P₃(1/2)',
              latex: tex`\sqrt{e} = e^{1/2} \approx P_3\left(\frac{1}{2}\right) = 1 + \frac{1}{2} + \frac{(1/2)^2}{2} + \frac{(1/2)^3}{6} = \hlR{1 + \frac{1}{2} + \frac{1}{8} + \frac{1}{48}}`,
              transitionLabel: 'Thế x = 1/2 (vì e^{1/2} = √e) vào đa thức bậc 3',
              explanation: tex`Ta có $\sqrt{e} = e^{1/2}$, nên chọn $x = \frac{1}{2}$. Thay vào đa thức xấp xỉ $P_3(1/2)$: hạng tử bậc hai là $\frac{1/4}{2} = \frac{1}{8}$, hạng tử bậc ba là $\frac{1/8}{6} = \frac{1}{48}$.`,
              narrationText: 'Bước ba, vì căn bậc hai của e chính là e mũ 1 phần 2, ta thay x bằng 1 phần 2 vào đa thức xấp xỉ bậc 3, thu được tổng của bốn phân số: 1 cộng 1 phần 2 cộng 1 phần 8 cộng 1 phần 48.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-zero-neg-frac',
                  role: 'prerequisite',
                  whyUsed: 'Đổi căn bậc hai thành số mũ phân số: căn(e) = e^{1/2}.',
                  mappings: [
                    { symbolLatex: tex`\sqrt{e}`, expressionLatex: tex`e^{1/2}`, note: 'Chọn x = 1/2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Chỉ với 4 phân số sơ cấp, ta sắp tính ra $\sqrt{e}$ chính xác tới hàng phần nghìn!`,
                whyThisStep: tex`Đây chính là thuật toán lõi mà máy tính bỏ túi Casio và CPU máy tính dùng để tính hàm mũ, lượng giác đấy!`,
                pitfallToAvoid: tex`Tính nhầm $\frac{(1/2)^3}{6} = \frac{1/6}{6} = \frac{1}{36}$ (vội vàng tính $(1/2)^3 = 1/6$ thay vì $1/8$!).`
              }
            },
            {
              stepIndex: 4,
              title: 'Quy đồng mẫu số chung 48 chốt phân số xấp xỉ cho √e',
              actionTag: 'Quy đồng mẫu số 48',
              latex: tex`P_3\left(\frac{1}{2}\right) = \frac{48 + 24 + 6 + 1}{48} = \hlR{\frac{79}{48}} \approx \hlR{1{,}64583}`,
              transitionLabel: 'Quy đồng mẫu số chung 48 và cộng tử số',
              explanation: tex`Quy đồng cả bốn số hạng về mẫu số chung $48$: $1 = \frac{48}{48}$, $\frac{1}{2} = \frac{24}{48}$, $\frac{1}{8} = \frac{6}{48}$, cộng thêm $\frac{1}{48}$ được $\frac{48 + 24 + 6 + 1}{48} = \frac{79}{48} \approx 1{,}64583$ (giá trị thực $\sqrt{e} \approx 1{,}64872$!).`,
              narrationText: 'Bước bốn, quy đồng bốn số hạng về mẫu số chung là 48: tử số gồm 48 cộng 24 cộng 6 cộng 1 bằng 79. Vậy giá trị xấp xỉ của căn e là 79 phần 48, xấp xỉ 1 phẩy 64583.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Quy đồng mẫu số chung nhỏ nhất BCNN(1, 2, 8, 48) = 48.',
                  mappings: [
                    { symbolLatex: tex`48 + 24 + 6 + 1`, expressionLatex: tex`79`, note: 'Phân số tối giản 79/48' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Độ lệch thực tế $1{,}64872 - 1{,}64583 \approx 0{,}00289$, nhỏ hơn $0{,}005$ rất nhiều!`,
                whyThisStep: tex`Bây giờ ta chứng minh chặt chẽ sai số $< 0{,}005$ mà không cần biết trước giá trị thật của $\sqrt{e}$!`,
                pitfallToAvoid: tex`Cộng nhầm $48 + 24 + 6 + 1 = 78$.`
              }
            },
            {
              stepIndex: 5,
              title: 'Thiết lập biểu thức sai số phần dư Lagrange tại x = 1/2 với c ∈ (0, 1/2)',
              actionTag: 'Thiết lập sai số |R₃(1/2)|',
              latex: tex`\left|R_3\left(\frac{1}{2}\right)\right| = \frac{e^c}{24} \cdot \left(\frac{1}{2}\right)^4 = \frac{e^c}{24 \cdot 16} = \hlR{\frac{e^c}{384}}, \quad \text{với } \hlA{0 < c < \frac{1}{2}}`,
              transitionLabel: 'Thay x = 1/2 vào R₃(x) = e^c · x⁴ / 24 (24 × 16 = 384)',
              explanation: tex`Sai số tuyệt đối của phép xấp xỉ chính là $\left|\sqrt{e} - \frac{79}{48}\right| = \left|R_3\left(\frac{1}{2}\right)\right| = \frac{e^c}{24} \cdot \frac{1}{16} = \frac{e^c}{384}$, trong đó điểm trung gian $c$ nằm trong khoảng mở $\left(0, \frac{1}{2}\right)$.`,
              narrationText: 'Bước năm, viết biểu thức sai số tuyệt đối là trị tuyệt đối của phần dư R 3 tại 1 phần 2: lấy e mũ c chia 24 nhân với 1 phần 2 tất cả mũ 4 là 1 phần 16. Nhân 24 với 16 được 384, vậy sai số bằng e mũ c chia 384 với c nằm từ 0 đến 1 phần 2.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch3-taylor-maclaurin-expansion',
                  role: 'primary',
                  whyUsed: 'Thay x = 1/2 vào công thức phần dư Lagrange để biểu diễn sai số chính xác qua điểm c thuộc (0, 1/2).',
                  mappings: [
                    { symbolLatex: tex`R_3(1/2)`, expressionLatex: tex`\frac{e^c}{384}`, note: 'c thuộc khoảng (0, 1/2)' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Ta không biết chính xác $c$ bằng bao nhiêu, nhưng ta biết chắc chắn $c < \frac{1}{2}$!`,
                whyThisStep: tex`Vì hàm $e^t$ đồng biến, ta chặn trên $e^c < e^{1/2} < 3^{1/2} = \sqrt{3}$!`,
                pitfallToAvoid: tex`Đánh giá quá thô $e^c < e < 3 \implies \frac{3}{384} = \frac{1}{128} \approx 0{,}0078$ (chưa đủ nhỏ hơn $0{,}005$ vì quên tận dụng $c < \frac{1}{2}$ chứ không phải $c < 1$!).`
              }
            },
            {
              stepIndex: 6,
              title: 'Đánh giá chặn trên e^c < √3 < 1,8 từ 0 < c < 1/2 để chứng minh sai số < 0,005',
              actionTag: 'Chặn trên sai số < 0,005',
              latex: tex`0 < c < \frac{1}{2} \;\land\; e < 3 \implies e^c < e^{1/2} < \sqrt{3} < \hlA{1{,}8} \implies \left|R_3\left(\frac{1}{2}\right)\right| < \frac{1{,}8}{384} = \frac{3}{640} < \frac{3}{600} = \hlR{\frac{1}{200} = 0{,}005}`,
              transitionLabel: 'Dùng e^c < e^{1/2} < √3 < 1,8 (vì 1,8² = 3,24 > 3)',
              explanation: tex`Do $c < \frac{1}{2}$ và hàm $e^t$ đồng biến nên $e^c < e^{1/2}$. Kết hợp giả thiết $e < 3$, ta có $e^{1/2} < \sqrt{3} < 1{,}8$ (vì $1{,}8^2 = 3{,}24 > 3$). Suy ra $\left|R_3\left(\frac{1}{2}\right)\right| < \frac{1{,}8}{384} = \frac{18}{3840} = \frac{3}{640} < \frac{3}{600} = \frac{1}{200} = 0{,}005$ (điều phải chứng minh!).`,
              narrationText: 'Bước sáu, vì c nhỏ hơn 1 phần 2 và e nhỏ hơn 3, nên e mũ c nhỏ hơn e mũ 1 phần 2, tức là nhỏ hơn căn 3, và nhỏ hơn 1 phẩy 8 do 1 phẩy 8 bình phương bằng 3 phẩy 24 lớn hơn 3. Thay vào mẫu 384, ta có sai số nhỏ hơn 1 phẩy 8 chia 384 bằng 3 phần 640, hiển nhiên nhỏ hơn 3 phần 600 là 0 phẩy 005.',
              durationMs: 5000,
              formulaRefs: [
                {
                  formulaId: 'pre-eq-linear-ineq',
                  role: 'prerequisite',
                  whyUsed: 'Tính bắc cầu của bất đẳng thức và so sánh phân số cùng tử dương: 3/640 < 3/600 = 0.005.',
                  mappings: [
                    { symbolLatex: tex`\sqrt{3} < 1{,}8`, expressionLatex: tex`3 < 3{,}24 = 1{,}8^2`, note: 'Chặn hữu tỉ không cần máy tính!' },
                    { symbolLatex: tex`\frac{3}{640} < \frac{3}{600}`, expressionLatex: tex`< 0{,}005`, note: 'Hoàn tất chứng minh sai số' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Kỹ thuật chặn số vô tỉ $\sqrt{3} < 1{,}8$ (do $1{,}8^2 = 3{,}24 > 3$) hoàn toàn bằng tay không cần bấm máy!`,
                whyThisStep: tex`Chứng minh bất đẳng thức sai số trong bài tự luận phải dùng các đánh giá hữu tỉ kiểm chứng được bằng tay như $1{,}8^2 = 3{,}24 > 3$ và $\frac{3}{640} < \frac{3}{600}$ mới đạt điểm tuyệt đối 10/10!`,
                pitfallToAvoid: tex`Viết dấu xấp xỉ $\approx$ thay cho dấu bất đẳng thức chặt $<$ khi chứng minh đánh giá sai số.`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'calc1-ch3-q6-1',
          question: tex`Cho hàm số $f(x) = e^{x^2}$. Dựa vào khai triển Maclaurin của hàm số $e^t$, giá trị của đạo hàm cấp $6$ tại $0$, tức là $f^{(6)}(0)$, bằng bao nhiêu?`,
          options: [
            tex`$\frac{1}{6}$`,
            tex`$1$`,
            tex`$120$`,
            tex`$720$`
          ],
          correctIndex: 2,
          explanation: tex`Ta có $e^t = 1 + t + \frac{t^2}{2!} + \frac{t^3}{3!} + \dots$, thay $t = x^2$ được $e^{x^2} = 1 + x^2 + \frac{x^4}{2!} + \frac{x^6}{3!} + o(x^6)$. Hệ số của $x^6$ là $a_6 = \frac{1}{3!} = \frac{1}{6}$. Theo công thức Taylor: $f^{(6)}(0) = 6! \cdot a_6 = \frac{720}{6} = 120$!`
        },
        {
          id: 'calc1-ch3-q6-2',
          question: tex`Khi viết khai triển Taylor của hàm số $f(x)$ đến bậc $n$ tại lân cận điểm $x_0 = -1$ với **phần dư dạng Peano**, cách viết phần dư nào sau đây là **ĐÚNG**?`,
          options: [
            tex`$+ o(x^n)$ khi $x \to -1$`,
            tex`$+ o\left((x - 1)^n\right)$ khi $x \to -1$`,
            tex`$+ o\left((x + 1)^n\right)$ khi $x \to -1$`,
            tex`$+ \frac{f^{(n)}(-1)}{n!}(x + 1)^n$`
          ],
          correctIndex: 2,
          explanation: tex`Tại tâm $x_0 = -1$, hiệu $x - x_0 = x - (-1) = x + 1$, nên phần dư Peano bậc $n$ phải được viết chính xác là $o\left((x - x_0)^n\right) = o\left((x + 1)^n\right)$ khi $x \to -1$!`
        }
      ]
    }
  ];

  if (typeof window !== 'undefined' && window.MathRegistry) {
    window.MathRegistry.registerFormulas(FORMULAS);
  }
})();
