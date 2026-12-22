(function () {
  'use strict';
  const tex = String.raw;

  const FORMULAS = [
    // =========================================================================
    // 1. TẬP XÁC ĐỊNH, TÍNH CHẴN - LẺ - TUẦN HOÀN & HÀM NGƯỢC
    // =========================================================================
    {
      id: 'calc1-ch1-domain-parity-inverse',
      kind: 'main',
      courseId: 'calc1',
      chapterId: 'calc1-ch1-functions-limits',
      order: 1,
      title: 'Tập xác định, Tính Chẵn – Lẻ – Tuần hoàn & Tìm Hàm Ngược',
      shortTitle: 'Chẵn lẻ, Tuần hoàn & Hàm ngược',
      level: 'co-ban',
      universityTopic: 'Giải tích 1 — Đại cương về Hàm số thực một biến',
      formulaLatex: tex`\begin{cases} f(-x) = f(x)\; (\text{chẵn}), \quad f(-x) = -f(x)\; (\text{lẻ}), \quad \forall x \in D \text{ đối xứng} \\ y = f(x) \iff x = f^{-1}(y) \xrightarrow{\text{đổi tên } x \leftrightarrow y} y = f^{-1}(x) \end{cases}`,
      conditionsLatex: tex`\text{Chẵn/lẻ: } \forall x \in D \Rightarrow -x \in D. \quad \text{Hàm ngược tồn tại khi } f: D \to E \text{ là song ánh.}`,
      plainLanguage: tex`Trước khi đụng vào đạo hàm hay tích phân, bạn phải hiểu "căn cước" của hàm số: **Tập xác định** $D$ là vùng giá trị $x$ làm biểu thức có nghĩa; **Hàm chẵn** đối xứng qua trục tung $Oy$ (như $x^2, \cos x$), **Hàm lẻ** đối xứng qua gốc tọa độ $O$ (như $x^3, \sin x$), **Hàm tuần hoàn** lặp lại hình dáng sau mỗi chu kỳ $T > 0$, còn **Hàm ngược** $f^{-1}$ là cỗ máy đảo chiều giải ngược $x$ theo $y$ rồi đổi lại tên biến.`,
      miniExampleLatex: tex`y = 2x + 3 \iff x = \frac{y - 3}{2} \implies f^{-1}(x) = \frac{x - 3}{2}`,
      miniExampleNote: tex`Giải rút $x$ theo $y$, sau đó tráo ký hiệu $x$ và $y$ để viết hàm ngược theo biến chuẩn $x$.`,
      variants: [
        {
          title: 'Bảng điều kiện xác định 5 cấu trúc sơ cấp',
          latex: tex`\frac{1}{A} \Rightarrow A \neq 0;\quad \sqrt[2k]{A} \Rightarrow A \ge 0;\quad \ln A \Rightarrow A > 0;\quad \arcsin A, \arccos A \Rightarrow |A| \le 1`,
          note: tex`Với hàm lũy thừa mũ không nguyên $A^\alpha$ ($\alpha \notin \mathbb{Z}$) hoặc mũ chứa biến $u(x)^{v(x)}$, điều kiện chuẩn là cơ số dương $A > 0$.`
        },
        {
          title: 'Hàm tuần hoàn và chu kỳ cơ sở T',
          latex: tex`f(x + T) = f(x), \quad \forall x \in D \quad (T > 0 \text{ nhỏ nhất})`,
          note: tex`$\sin(\omega x + \varphi)$ và $\cos(\omega x + \varphi)$ có chu kỳ $T = \frac{2\pi}{|\omega|}$; còn $\tan(\omega x + \varphi)$ và $\cot(\omega x + \varphi)$ có chu kỳ $T = \frac{\pi}{|\omega|}$.`
        },
        {
          title: 'Đối xứng đồ thị giữa hàm thuận và hàm ngược',
          latex: tex`M(a, b) \in (C_f) \iff M'(b, a) \in (C_{f^{-1}})`,
          note: tex`Đồ thị của $y = f(x)$ và $y = f^{-1}(x)$ luôn đối xứng nhau qua đường phân giác thứ nhất $y = x$. Tập giá trị $E$ của $f$ chính là tập xác định của $f^{-1}$.`
        }
      ],
      patternRecognition: [
        tex`Đề bài yêu cầu xét tính chẵn lẻ của hàm chứa $\ln\left(x + \sqrt{x^2 + a^2}\right)$ hoặc dạng phân thức chứa mũ $\frac{a^x - 1}{a^x + 1}$.`,
        tex`Đề yêu cầu tìm hàm ngược $y = f^{-1}(x)$ kèm theo tập xác định của hàm ngược (chính là tập giá trị của hàm ban đầu).`,
        tex`Kiểm tra tập đối xứng thấy $D = \mathbb{R} \setminus \{1\}$ (thiếu $1$ nhưng vẫn chứa $-1$) thì kết luận ngay hàm không chẵn cũng không lẻ mà không cần tính $f(-x)$.`
      ],
      patternKeywords: [
        'tap xac dinh', 'ham chan', 'ham le', 'tuan hoan', 'ham nguoc', 'f^-1(x)', 'song anh', 'tap doi xung'
      ],
      examTips: [
        tex`Khi xét tính chẵn lẻ, bước đầu tiên BẮT BUỘC là kiểm tra tính đối xứng của tập xác định ($x \in D \Rightarrow -x \in D$). Quên bước này trong bài tự luận bị trừ điểm ngay cả khi biến đổi $f(-x)$ đúng!`,
        tex`Mẹo kiểm tra nhanh hàm lẻ chứa logarit: $f(x)$ là hàm lẻ khi và chỉ khi $f(x) + f(-x) = 0$. Cộng hai logarit thành $\ln(A \cdot B) = \ln 1 = 0$ nhanh hơn rất nhiều so với biến đổi một vế.`,
        tex`Khi tìm hàm ngược $y = f^{-1}(x)$, nhớ tìm điều kiện của $y$ (tập giá trị của hàm gốc) TRƯỚC khi đổi tên $y \leftrightarrow x$; điều kiện đó trở thành tập xác định của $f^{-1}(x)$.`
      ],
      classicMistakes: [
        tex`Thấy $f(-x) = f(x)$ trên biểu thức rút gọn mà quên tập xác định không đối xứng: ví dụ $f(x) = \frac{x^2 \cdot (x - 2)}{x - 2}$ có $D = \mathbb{R} \setminus \{2\}$ không đối xứng nên KHÔNG phải hàm chẵn.`,
        tex`Giải ra $x = g(y)$ rồi kết luận luôn $f^{-1}(x) = g(y)$ (quên bước đổi tên biến $y$ thành $x$), hoặc quên loại nghiệm ngoại lai khi hàm gốc chỉ xét trên một nhánh đơn điệu (như $y = x^2$ với $x \le 0 \Rightarrow x = -\sqrt{y}$ chứ không phải $+\sqrt{y}$).`
      ],
      prerequisiteIds: [
        'pre-alg-transpose',
        'pre-alg-distribute-factor',
        'pre-rad-conjugate',
        'pre-log-def-ln',
        'pre-log-product-quotient-power'
      ],
      relatedFormulaIds: [
        'calc1-ch3-inverse-implicit-parametric-deriv'
      ],
      workedExamples: [
        {
          id: 'calc1-ch1-ex-inv-1',
          difficulty: 'trung-binh',
          title: 'Tìm tập giá trị và công thức hàm ngược của hàm phân thức mũ',
          problemStatement: tex`Cho hàm số $y = f(x) = \frac{e^x - 1}{e^x + 1}$ xác định trên $\mathbb{R}$. Hãy tìm tập giá trị của hàm số và xác định hàm ngược $y = f^{-1}(x)$ cùng tập xác định của nó.`,
          problemLatex: tex`y = f(x) = \frac{e^x - 1}{e^x + 1}, \quad x \in \mathbb{R} \implies f^{-1}(x) = ?`,
          goalSummary: tex`Biến đổi phương trình giải rút $e^x$ theo $y$, dùng điều kiện $e^x > 0$ để tìm miền giá trị của $y$, lấy $\ln$ hai vế rút $x$ rồi tráo tên biến $x \leftrightarrow y$.`,
          finalAnswerLatex: tex`f^{-1}(x) = \ln\left(\frac{1 + x}{1 - x}\right), \quad x \in (-1, 1)`,
          steps: [
            {
              stepIndex: 1,
              title: 'Xuất phát từ phương trình hàm số và nhận xét dấu của mẫu',
              actionTag: 'Nhận xét điều kiện mũ',
              latex: tex`y = \frac{e^x - 1}{\hlT{e^x + 1}} \quad (\text{với } \hlA{e^x > 0}, \;\forall x \in \mathbb{R})`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Vì hàm mũ tự nhiên luôn dương ($e^x > 0$ với mọi $x \in \mathbb{R}$), nên mẫu số $e^x + 1 > 1 > 0$ luôn khác $0$. Hàm số xác định trên toàn trục thực $D = \mathbb{R}$.`,
              narrationText: 'Bước một, ta xuất phát từ phương trình y bằng e mũ x trừ 1 chia cho e mũ x cộng 1. Vì e mũ x luôn dương với mọi x thuộc R nên mẫu số luôn lớn hơn 1 và khác 0.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch1-domain-parity-inverse',
                  role: 'primary',
                  whyUsed: 'Thiết lập phương trình y = f(x) và xác định miền xác định ban đầu trước khi giải ngược.',
                  mappings: [
                    { symbolLatex: tex`f(x)`, expressionLatex: tex`\frac{e^x - 1}{e^x + 1}`, note: 'Biểu thức hàm thuận' },
                    { symbolLatex: tex`D`, expressionLatex: tex`\mathbb{R}`, note: 'Tập xác định của hàm thuận' }
                  ]
                },
                {
                  formulaId: 'pre-log-def-ln',
                  role: 'prerequisite',
                  whyUsed: 'Sử dụng tính chất hàm mũ cơ số e luôn nhận giá trị dương.',
                  mappings: [
                    { symbolLatex: tex`e^x`, expressionLatex: tex`e^x > 0`, note: 'Lũy thừa cơ số e luôn dương' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Biến $x$ nằm đồng thời trên cả tử số và mẫu số thông qua cụm lặp lại $e^x$.`,
                whyThisStep: tex`Ghi nhớ điều kiện $e^x > 0$ ngay từ đầu vì lát nữa nó chính là chìa khóa tìm ra tập xác định của hàm ngược!`,
                pitfallToAvoid: tex`Quên điều kiện $e^x > 0$ dẫn đến kết luận nhầm hàm ngược xác định với mọi $y \neq 1$.`
              }
            },
            {
              stepIndex: 2,
              title: 'Nhân chéo mẫu số sang vế trái để khử phân thức',
              actionTag: 'Nhân chéo khử mẫu',
              latex: tex`\hlR{y(e^x + 1)} = e^x - 1`,
              transitionLabel: 'Nhân hai vế với (e^x + 1)',
              explanation: tex`Do $e^x + 1 \neq 0$, ta nhân cả hai vế của đẳng thức với $(e^x + 1)$ để đưa phương trình phân thức về dạng đa thức bậc nhất đối với ẩn phụ $e^x$.`,
              narrationText: 'Bước hai, vì mẫu số e mũ x cộng 1 khác 0, ta nhân chéo mẫu số này sang vế trái với y, thu được y nhân mở ngoặc e mũ x cộng 1 đóng ngoặc bằng e mũ x trừ 1.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-transpose',
                  role: 'prerequisite',
                  whyUsed: 'Quy tắc nhân chéo mẫu số khác 0 qua dấu bằng.',
                  mappings: [
                    { symbolLatex: tex`\frac{A}{B} = C`, expressionLatex: tex`\frac{e^x - 1}{e^x + 1} = y`, note: 'Phương trình phân thức' },
                    { symbolLatex: tex`A = B \cdot C`, expressionLatex: tex`e^x - 1 = y(e^x + 1)`, note: 'Khử mẫu hợp lệ vì mẫu dương' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Ẩn cần rút ($e^x$) đang bị kẹt dưới mẫu số của phân thức.`,
                whyThisStep: tex`Muốn gom các số hạng chứa $e^x$ về một phía thì trước tiên phải phá bỏ phân thức bằng phép nhân chéo.`,
                pitfallToAvoid: tex`Nhân thiếu ngoặc thành $y e^x + 1$ thay vì $y(e^x + 1)$ là lỗi sai sơ cấp cực kỳ phổ biến.`
              }
            },
            {
              stepIndex: 3,
              title: 'Nhân phân phối y vào trong dấu ngoặc ở vế trái',
              actionTag: 'Nhân phân phối',
              latex: tex`\hlR{y \cdot e^x + y} = e^x - 1`,
              transitionLabel: 'Phá ngoặc vế trái',
              explanation: tex`Nhân $y$ lần lượt với từng số hạng bên trong ngoặc $(e^x + 1)$: $y \cdot e^x + y \cdot 1 = y e^x + y$.`,
              narrationText: 'Bước ba, nhân phân phối y vào từng hạng tử trong ngoặc ở vế trái, ta được y nhân e mũ x cộng y bằng e mũ x trừ 1.',
              durationMs: 3600,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Áp dụng tính chất nhân phân phối a(b + c) = ab + ac để tách riêng hạng tử chứa e^x.',
                  mappings: [
                    { symbolLatex: tex`a`, expressionLatex: tex`y`, note: 'Thừa số ngoài ngoặc' },
                    { symbolLatex: tex`b + c`, expressionLatex: tex`e^x + 1`, note: 'Tổng trong ngoặc' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hạng tử chứa $e^x$ và hằng số $1$ đang bị khóa chung trong ngoặc nhân với $y$.`,
                whyThisStep: tex`Phải bung ngoặc ra thì mới tách riêng được phần chứa $e^x$ và phần không chứa $e^x$.`,
                pitfallToAvoid: tex`Nhân $y$ với $e^x$ nhưng quên nhân $y$ với số $1$.`
              }
            },
            {
              stepIndex: 4,
              title: 'Chuyển vế đổi dấu để gom các hạng tử chứa e^x về cùng một vế',
              actionTag: 'Chuyển vế đổi dấu',
              latex: tex`y \hlM{+ 1} = e^x \hlM{- y \cdot e^x}`,
              transitionLabel: 'Chuyển -1 sang trái, y·e^x sang phải',
              explanation: tex`Ta coi $e^x$ là ẩn cần giải còn $y$ là tham số: chuyển $-1$ từ phải sang trái đổi dấu thành $+1$; đồng thời chuyển $+y \cdot e^x$ từ trái sang phải đổi dấu thành $-y \cdot e^x$.`,
              narrationText: 'Bước bốn, áp dụng quy tắc chuyển vế đổi dấu, ta chuyển trừ 1 sang vế trái thành cộng 1, và chuyển y nhân e mũ x sang vế phải thành trừ y nhân e mũ x.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-transpose',
                  role: 'prerequisite',
                  whyUsed: 'Chuyển hạng tử qua dấu bằng phải đổi dấu để gom ẩn về một vế.',
                  mappings: [
                    { symbolLatex: tex`-1`, expressionLatex: tex`+1`, note: 'Chuyển sang vế trái đổi dấu' },
                    { symbolLatex: tex`+y e^x`, expressionLatex: tex`-y e^x`, note: 'Chuyển sang vế phải đổi dấu' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$e^x$ đang nằm rải rác ở cả hai vế trái và phải của phương trình.`,
                whyThisStep: tex`Mục tiêu của tìm hàm ngược là cô lập hoàn toàn biến $x$, nên mọi thứ dính tới $e^x$ phải tập kết về một vế.`,
                pitfallToAvoid: tex`Chuyển vế nhưng quên đổi dấu một trong hai hạng tử.`
              }
            },
            {
              stepIndex: 5,
              title: 'Đặt nhân tử chung e^x để cô lập lũy thừa',
              actionTag: 'Đặt nhân tử chung',
              latex: tex`1 + y = \hlR{(1 - y) \cdot e^x}`,
              transitionLabel: 'Đặt e^x làm thừa số chung',
              explanation: tex`Ở vế phải, hai hạng tử $1 \cdot e^x - y \cdot e^x$ có chung thừa số $e^x$. Đặt $e^x$ ra ngoài ngoặc, bên trong còn lại $(1 - y)$.`,
              narrationText: 'Bước năm, đặt e mũ x làm nhân tử chung ở vế phải, bên trong ngoặc còn 1 trừ y. Phương trình trở thành 1 cộng y bằng 1 trừ y tất cả nhân e mũ x.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Đặt nhân tử chung ab - cb = (a - c)b để gom hai hạng tử chứa e^x thành một.',
                  mappings: [
                    { symbolLatex: tex`b`, expressionLatex: tex`e^x`, note: 'Nhân tử chung cần cô lập' },
                    { symbolLatex: tex`a - c`, expressionLatex: tex`1 - y`, note: 'Hệ số của e^x' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hiệu $e^x - y e^x$ thực chất là $1 \cdot e^x - y \cdot e^x$.`,
                whyThisStep: tex`Đặt nhân tử chung biến hai vị trí xuất hiện của $e^x$ thành duy nhất một vị trí để chia hệ số được ngay.`,
                pitfallToAvoid: tex`Rút $e^x$ ra khỏi chính nó mà bỏ trống số $1$ (viết nhầm thành $(-y)e^x$).`
              }
            },
            {
              stepIndex: 6,
              title: 'Chia hệ số rút e^x và tìm tập giá trị từ điều kiện e^x > 0',
              actionTag: 'Chia hệ số & Xét dấu',
              latex: tex`\hlR{e^x = \frac{1 + y}{1 - y}} > 0 \iff \hlA{-1 < y < 1}`,
              transitionLabel: 'Chia hai vế cho (1 - y) ≠ 0',
              explanation: tex`Nếu $y = 1$ thì phương trình thành $2 = 0 \cdot e^x$ (vô nghiệm), nên $1 - y \neq 0$ và $e^x = \frac{1 + y}{1 - y}$. Vì $e^x > 0$ nên cần $\frac{1 + y}{1 - y} > 0 \iff (1 + y)(1 - y) > 0 \iff 1 - y^2 > 0 \iff -1 < y < 1$. Vậy tập giá trị của hàm số là $E = (-1, 1)$.`,
              narrationText: 'Bước sáu, kiểm tra thấy y bằng 1 làm phương trình vô nghiệm nên 1 trừ y khác 0. Chia hai vế cho 1 trừ y ta được e mũ x bằng 1 cộng y chia 1 trừ y. Do e mũ x luôn dương nên phân thức này phải dương, giải ra y lớn hơn trừ 1 và nhỏ hơn 1. Đây chính là tập giá trị của hàm số.',
              durationMs: 5200,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch1-domain-parity-inverse',
                  role: 'primary',
                  whyUsed: 'Tập giá trị E của hàm thuận là tập hợp các y sao cho phương trình f(x) = y có nghiệm x.',
                  mappings: [
                    { symbolLatex: tex`E`, expressionLatex: tex`(-1, 1)`, note: 'Tập giá trị của f cũng là tập xác định của f^{-1}' }
                  ]
                },
                {
                  formulaId: 'pre-eq-quadratic-viet',
                  role: 'prerequisite',
                  whyUsed: 'Xét dấu tích (1 + y)(1 - y) > 0 (trong trái ngoài cùng với hệ số bậc hai âm -1).',
                  mappings: [
                    { symbolLatex: tex`ay^2 + by + c`, expressionLatex: tex`-y^2 + 1 > 0`, note: 'Trong khoảng hai nghiệm -1 và 1 mang dấu dương' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Vế trái là $e^x > 0$ bắt buộc vế phải $\frac{1 + y}{1 - y}$ cũng phải dương nghiêm ngặt.`,
                whyThisStep: tex`Bước này một công đôi việc: vừa kiểm tra $1 - y \neq 0$ để chia hợp lệ, vừa chốt luôn tập giá trị $E = (-1, 1)$!`,
                pitfallToAvoid: tex`Giải $\frac{1+y}{1-y} > 0$ bị sai dấu do hệ số của $y$ dưới mẫu là $-1$ âm (trong khoảng $(-1, 1)$ mới dương!).`
              }
            },
            {
              stepIndex: 7,
              title: 'Lấy logarit tự nhiên ln hai vế để giải ra x theo y',
              actionTag: 'Lấy logarit tự nhiên',
              latex: tex`\hlR{x = \ln\left(\frac{1 + y}{1 - y}\right)}, \quad \forall y \in (-1, 1)`,
              transitionLabel: 'Áp dụng e^x = M ⇔ x = ln M',
              explanation: tex`Với $y \in (-1, 1)$, biểu thức $\frac{1 + y}{1 - y} > 0$ nên theo định nghĩa logarit tự nhiên, đẳng thức $e^x = \frac{1 + y}{1 - y}$ tương đương duy nhất với $x = \ln\left(\frac{1 + y}{1 - y}\right)$.`,
              narrationText: 'Bước bảy, với y nằm trong khoảng từ trừ 1 đến 1 thì vế phải đã dương, ta lấy logarit tự nhiên hai vế để hạ số mũ x xuống, thu được x bằng ln của 1 cộng y chia 1 trừ y.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-log-def-ln',
                  role: 'prerequisite',
                  whyUsed: 'Định nghĩa logarit tự nhiên: e^x = b (b > 0) khi và chỉ khi x = ln b.',
                  mappings: [
                    { symbolLatex: tex`b`, expressionLatex: tex`\frac{1 + y}{1 - y}`, note: 'Biểu thức dương dưới dấu ln' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Biến $x$ đang nằm trên số mũ của cơ số $e$.`,
                whyThisStep: tex`Phép lấy $\ln$ chính là phép toán ngược của $e^x$, giúp giải phóng hoàn toàn $x$ xuống dòng chính.`,
                pitfallToAvoid: tex`Lấy $\ln$ khi chưa chứng minh biểu thức bên trong dương.`
              }
            },
            {
              stepIndex: 8,
              title: 'Đổi ký hiệu biến x và y để viết công thức hàm ngược chuẩn',
              actionTag: 'Đổi tên biến chuẩn hóa',
              latex: tex`\hlR{y = f^{-1}(x) = \ln\left(\frac{1 + x}{1 - x}\right)}, \quad \hlA{x \in (-1, 1)}`,
              transitionLabel: 'Đổi vai trò ký hiệu x ↔ y',
              explanation: tex`Theo quy ước ký hiệu hàm số biến độc lập là $x$ và biến phụ thuộc là $y$, ta đổi tên $y \leftrightarrow x$ ở kết quả bước 7. Tập giá trị $(-1, 1)$ của hàm gốc chính thức trở thành tập xác định của hàm ngược $f^{-1}(x)$.`,
              narrationText: 'Bước tám, theo quy ước viết hàm số theo biến độc lập x, ta đổi chỗ ký hiệu x và y cho nhau. Kết luận hàm ngược f mũ trừ 1 của x bằng ln của 1 cộng x chia 1 trừ x, với tập xác định là khoảng mở từ trừ 1 đến 1.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch1-domain-parity-inverse',
                  role: 'primary',
                  whyUsed: 'Hoàn tất bước chuẩn hóa ký hiệu x = f^{-1}(y) thành y = f^{-1}(x).',
                  mappings: [
                    { symbolLatex: tex`f^{-1}(x)`, expressionLatex: tex`\ln\left(\frac{1 + x}{1 - x}\right)`, note: 'Công thức hàm ngược hoàn chỉnh' },
                    { symbolLatex: tex`D_{f^{-1}}`, expressionLatex: tex`(-1, 1)`, note: 'Tập xác định của hàm ngược' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đã rút xong $x = g(y)$ duy nhất với miền $y \in (-1, 1)$.`,
                whyThisStep: tex`Trong Giải tích, mọi hàm số độc lập đều biểu diễn dưới dạng $y = f^{-1}(x)$ để vẽ cùng trên mặt phẳng tọa độ $Oxy$.`,
                pitfallToAvoid: tex`Đổi $y$ thành $x$ trong công thức $\ln$ nhưng quên đổi điều kiện $-1 < y < 1$ thành $-1 < x < 1$.`
              }
            }
          ]
        },
        {
          id: 'calc1-ch1-ex-odd-2',
          difficulty: 'trung-binh',
          title: 'Chứng minh hàm logarit chứa căn thức là hàm số lẻ kinh điển',
          problemStatement: tex`Xét tính chẵn – lẻ của hàm số $f(x) = \ln\left(x + \sqrt{x^2 + 1}\right)$.`,
          problemLatex: tex`f(x) = \ln\left(x + \sqrt{x^2 + 1}\right) \quad \longrightarrow \quad \text{Chẵn hay Lẻ?}`,
          goalSummary: tex`Chứng minh biểu thức trong $\ln$ luôn dương với mọi $x \in \mathbb{R}$ (tập đối xứng), sau đó tính $f(-x)$ và nhân liên hợp để đưa về $-f(x)$.`,
          finalAnswerLatex: tex`D = \mathbb{R} \text{ đối xứng và } f(-x) = -f(x), \;\forall x \in \mathbb{R} \implies f(x) \text{ là hàm số lẻ.}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Tìm tập xác định và kiểm tra điều kiện tập đối xứng',
              actionTag: 'Kiểm tra tập đối xứng',
              latex: tex`\sqrt{x^2 + 1} > \sqrt{x^2} = |x| \ge -x \implies \hlR{x + \sqrt{x^2 + 1} > 0, \;\forall x \in \mathbb{R}} \implies \hlA{D = \mathbb{R}}`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Vì $x^2 + 1 > x^2$ với mọi $x \in \mathbb{R}$, lấy căn bậc hai ta được $\sqrt{x^2 + 1} > |x| \ge -x$, chuyển vế suy ra $x + \sqrt{x^2 + 1} > 0$ luôn đúng trên toàn $\mathbb{R}$. Tập xác định $D = \mathbb{R}$ hiển nhiên là tập đối xứng ($\forall x \in \mathbb{R} \Rightarrow -x \in \mathbb{R}$).`,
              narrationText: 'Bước một, ta tìm tập xác định. Do căn bậc hai của x bình cộng 1 luôn lớn hơn căn của x bình là trị tuyệt đối của x, và lớn hơn hoặc bằng trừ x, nên tổng x cộng căn x bình cộng 1 luôn dương với mọi x thuộc R. Vậy tập xác định D bằng R là một tập đối xứng.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch1-domain-parity-inverse',
                  role: 'primary',
                  whyUsed: 'Kiểm tra điều kiện tiên quyết x thuộc D suy ra -x thuộc D khi xét tính chẵn lẻ.',
                  mappings: [
                    { symbolLatex: tex`D`, expressionLatex: tex`\mathbb{R}`, note: 'Tập đối xứng qua gốc 0' }
                  ]
                },
                {
                  formulaId: 'pre-rad-nth-rules',
                  role: 'prerequisite',
                  whyUsed: 'Sử dụng hằng đẳng thức căn của bình phương bằng giá trị tuyệt đối.',
                  mappings: [
                    { symbolLatex: tex`\sqrt{A^2}`, expressionLatex: tex`\sqrt{x^2} = |x|`, note: 'Đánh giá |x| >= -x với cả x âm lẫn dương' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Biểu thức $\ln\left(x + \sqrt{x^2 + 1}\right)$ có $x$ có thể âm, dễ lo ngại biểu thức trong $\ln$ bị âm.`,
                whyThisStep: tex`Nhờ $+1$ dưới dấu căn nên phần căn luôn thắng phần âm của $x$, giúp hàm xác định trên toàn $\mathbb{R}$.`,
                pitfallToAvoid: tex`Bỏ qua bước chứng minh $x + \sqrt{x^2 + 1} > 0$ mà phán bừa $D = \mathbb{R}$ không giải thích.`
              }
            },
            {
              stepIndex: 2,
              title: 'Thay x bởi -x vào công thức hàm số để lập f(-x)',
              actionTag: 'Thiết lập f(-x)',
              latex: tex`f(-x) = \ln\left(\hlT{-x} + \sqrt{\hlT{(-x)^2} + 1}\right) = \hlR{\ln\left(\sqrt{x^2 + 1} - x\right)}`,
              transitionLabel: 'Thay x → -x',
              explanation: tex`Thay mọi chữ $x$ trong công thức $f(x)$ bằng $(-x)$. Do $(-x)^2 = x^2$, phần dưới dấu căn giữ nguyên là $x^2 + 1$, ta viết đảo lại thành $\sqrt{x^2 + 1} - x$.`,
              narrationText: 'Bước hai, thay x bởi trừ x vào biểu thức hàm số. Vì trừ x tất cả bình phương vẫn bằng x bình phương, ta thu được f tại trừ x bằng ln của căn x bình cộng 1 rồi trừ đi x.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch1-domain-parity-inverse',
                  role: 'primary',
                  whyUsed: 'Tính biểu thức f(-x) để đối chiếu với f(x).',
                  mappings: [
                    { symbolLatex: tex`f(-x)`, expressionLatex: tex`\ln\left(\sqrt{x^2 + 1} - x\right)`, note: 'Biểu thức tại điểm đối xứng -x' }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-mul',
                  role: 'prerequisite',
                  whyUsed: 'Bình phương số đối (-x)(-x) = +x^2.',
                  mappings: [
                    { symbolLatex: tex`(-a)^2`, expressionLatex: tex`(-x)^2 = x^2`, note: 'Dấu âm triệt tiêu khi bình phương' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Xuất hiện hiệu $\sqrt{x^2 + 1} - x$, chính là cặp lượng liên hợp với biểu thức gốc $\sqrt{x^2 + 1} + x$.`,
                whyThisStep: tex`Viết $\sqrt{x^2 + 1} - x$ giúp nhìn thấy ngay dạng $A - B$ để chuẩn bị nhân lượng liên hợp $A + B$.`,
                pitfallToAvoid: tex`Viết thiếu ngoặc thành $-x^2 + 1$ dưới dấu căn (rất nguy hiểm vì $(-x)^2 = +x^2$ chứ không phải $-x^2$!).`
              }
            },
            {
              stepIndex: 3,
              title: 'Nhân và chia biểu thức trong ln với lượng liên hợp dương',
              actionTag: 'Nhân chia lượng liên hợp',
              latex: tex`f(-x) = \ln\left(\frac{\left(\sqrt{x^2 + 1} - x\right)\hlA{\left(\sqrt{x^2 + 1} + x\right)}}{\hlA{\sqrt{x^2 + 1} + x}}\right)`,
              transitionLabel: 'Nhân cả tử và mẫu với (√(x²+1) + x)',
              explanation: tex`Ở bước 1 ta đã chứng minh $\sqrt{x^2 + 1} + x > 0$ (luôn khác $0$), nên ta được phép nhân và chia biểu thức bên trong $\ln$ với lượng liên hợp $\left(\sqrt{x^2 + 1} + x\right)$ để tái tạo lại cụm gốc dưới mẫu.`,
              narrationText: 'Bước ba, nhân và chia biểu thức bên trong logarit với lượng liên hợp là căn bậc hai của x bình cộng 1 rồi cộng thêm x. Phép nhân chia này hoàn toàn hợp lệ vì lượng liên hợp luôn dương.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-rad-conjugate',
                  role: 'prerequisite',
                  whyUsed: 'Dùng lượng liên hợp (A - B)(A + B) để khử căn và làm xuất hiện lại biểu thức ban đầu ở mẫu.',
                  mappings: [
                    { symbolLatex: tex`A`, expressionLatex: tex`\sqrt{x^2 + 1}`, note: 'Số hạng chứa căn bậc hai' },
                    { symbolLatex: tex`B`, expressionLatex: tex`x`, note: 'Số hạng thứ hai' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$f(x)$ có $\sqrt{x^2 + 1} + x$ còn $f(-x)$ có $\sqrt{x^2 + 1} - x$.`,
                whyThisStep: tex`Nhân hai biểu thức liên hợp này với nhau sẽ khử sạch biến $x$ trên tử số!`,
                pitfallToAvoid: tex`Nhân thêm lượng liên hợp trên tử mà quên chia lại lượng đó dưới mẫu.`
              }
            },
            {
              stepIndex: 4,
              title: 'Áp dụng hằng đẳng thức hiệu hai bình phương trên tử số',
              actionTag: 'Khai triển hiệu hai bình phương',
              latex: tex`f(-x) = \ln\left(\frac{\hlR{(x^2 + 1) - x^2}}{x + \sqrt{x^2 + 1}}\right)`,
              transitionLabel: 'Áp dụng (A - B)(A + B) = A² - B²',
              explanation: tex`Trên tử số, $\left(\sqrt{x^2 + 1}\right)^2 - x^2 = (x^2 + 1) - x^2$. Dưới mẫu số ta viết giao hoán lại thành $x + \sqrt{x^2 + 1}$ giống hệt biểu thức trong $f(x)$.`,
              narrationText: 'Bước bốn, áp dụng hằng đẳng thức hiệu hai bình phương trên tử số, bình phương mất căn cho ta x bình phương cộng 1 rồi trừ đi x bình phương.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-id-diff-squares',
                  role: 'prerequisite',
                  whyUsed: 'Khai triển tích (A - B)(A + B) thành A^2 - B^2.',
                  mappings: [
                    { symbolLatex: tex`A^2`, expressionLatex: tex`x^2 + 1`, note: 'Bình phương của căn bậc hai' },
                    { symbolLatex: tex`B^2`, expressionLatex: tex`x^2`, note: 'Bình phương của x' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dạng $(A - B)(A + B)$ xuất hiện ngay trên tử số.`,
                whyThisStep: tex`Bình phương của căn giúp phá dấu căn để $x^2$ trực tiếp đối đầu và triệt tiêu với $-x^2$.`,
                pitfallToAvoid: tex`Nhầm dấu giữa thành $(x^2 + 1) + x^2$.`
              }
            },
            {
              stepIndex: 5,
              title: 'Rút gọn tử số bằng 1 và viết nghịch đảo thành số mũ -1',
              actionTag: 'Triệt tiêu & Đổi mũ âm',
              latex: tex`f(-x) = \ln\left(\frac{\hlC{x^2} + 1 - \hlC{x^2}}{x + \sqrt{x^2 + 1}}\right) = \ln\left(\hlR{\left(x + \sqrt{x^2 + 1}\right)^{-1}}\right)`,
              transitionLabel: 'Triệt tiêu x² - x² và dùng 1/M = M⁻¹',
              explanation: tex`Hai hạng tử $x^2$ và $-x^2$ trên tử triệt tiêu hết, chỉ còn số $1$. Phân thức $\frac{1}{x + \sqrt{x^2 + 1}}$ được viết lại dưới dạng lũy thừa mũ âm $\left(x + \sqrt{x^2 + 1}\right)^{-1}$.`,
              narrationText: 'Bước năm, triệt tiêu x bình trừ x bình trên tử số chỉ còn lại số 1. Ta viết phân thức 1 chia cho x cộng căn x bình cộng 1 dưới dạng lũy thừa mũ trừ 1.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-zero-neg-frac',
                  role: 'prerequisite',
                  whyUsed: 'Quy tắc lũy thừa với số mũ nguyên âm: 1 / M = M^{-1}.',
                  mappings: [
                    { symbolLatex: tex`M`, expressionLatex: tex`x + \sqrt{x^2 + 1}`, note: 'Cơ số dương bên trong logarit' },
                    { symbolLatex: tex`M^{-1}`, expressionLatex: tex`\left(x + \sqrt{x^2 + 1}\right)^{-1}`, note: 'Viết dạng mũ -1 để hạ mũ ra ngoài ln' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Bên trong $\ln$ xuất hiện dạng nghịch đảo $\frac{1}{M}$.`,
                whyThisStep: tex`Trong logarit, phép nghịch đảo $\frac{1}{M} = M^{-1}$ chính là dấu trừ phía trước $\ln M$!`,
                pitfallToAvoid: tex`Viết nhầm $\ln\left(\frac{1}{M}\right) = \frac{1}{\ln M}$ (sai bản chất phép logarit!).`
              }
            },
            {
              stepIndex: 6,
              title: 'Hạ số mũ -1 ra trước logarit và kết luận hàm số lẻ',
              actionTag: 'Hạ mũ logarit & Kết luận',
              latex: tex`f(-x) = \hlR{-\ln\left(x + \sqrt{x^2 + 1}\right)} = \hlA{-f(x)}, \;\forall x \in \mathbb{R} \implies \text{Hàm lẻ}`,
              transitionLabel: 'Áp dụng ln(M⁻¹) = -ln M',
              explanation: tex`Theo tính chất logarit của một lũy thừa $\ln(M^\alpha) = \alpha \ln M$, ta đưa số mũ $-1$ ra đằng trước dấu $\ln$, thu được đúng $-f(x)$ với mọi $x \in D = \mathbb{R}$. Vậy $f(x)$ là hàm số lẻ.`,
              narrationText: 'Bước sáu, áp dụng quy tắc logarit của lũy thừa để đưa số mũ trừ 1 ra đằng trước dấu ln, ta thu được trừ ln của x cộng căn x bình cộng 1, chính là trừ f x với mọi x thuộc R. Kết luận hàm số đã cho là hàm số lẻ.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-log-product-quotient-power',
                  role: 'prerequisite',
                  whyUsed: 'Công thức logarit của lũy thừa: ln(M^alpha) = alpha * ln(M) với alpha = -1.',
                  mappings: [
                    { symbolLatex: tex`M`, expressionLatex: tex`x + \sqrt{x^2 + 1}`, note: 'Biểu thức dương M' },
                    { symbolLatex: tex`\alpha`, expressionLatex: tex`-1`, note: 'Số mũ hạ xuống thành dấu trừ' }
                  ]
                },
                {
                  formulaId: 'calc1-ch1-domain-parity-inverse',
                  role: 'primary',
                  whyUsed: 'Khớp định nghĩa hàm số lẻ: D đối xứng và f(-x) = -f(x) với mọi x thuộc D.',
                  mappings: [
                    { symbolLatex: tex`f(-x)`, expressionLatex: tex`-f(x)`, note: 'Thỏa mãn định nghĩa hàm lẻ' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Biểu thức sau dấu trừ khớp 100% với đề bài $f(x)$ ban đầu.`,
                whyThisStep: tex`Ghi nhớ kết quả vàng này: hàm $f(x) = \ln(x + \sqrt{x^2 + 1})$ (chính là $\operatorname{arsinh} x$) là hàm lẻ mẫu mực rất hay gặp trong tích phân cận đối xứng $[-a, a]$!`,
                pitfallToAvoid: tex`Kết luận hàm lẻ nhưng quên ghi câu đối chiếu với tập đối xứng $D = \mathbb{R}$.`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'calc1-ch1-q1-1',
          question: tex`Cho hàm số $f(x) = \frac{\sin x}{x^2 + 1}$ xác định trên $D = [-2, 3]$. Khẳng định nào sau đây là **ĐÚNG**?`,
          options: [
            tex`$f(x)$ là hàm số lẻ vì $\frac{\sin(-x)}{(-x)^2 + 1} = -\frac{\sin x}{x^2 + 1}$`,
            tex`$f(x)$ là hàm số chẵn vì mẫu số $x^2 + 1$ là biểu thức chẵn`,
            tex`$f(x)$ không chẵn cũng không lẻ vì tập xác định $D = [-2, 3]$ không đối xứng qua $0$`,
            tex`$f(x)$ là hàm tuần hoàn với chu kỳ $T = 2\pi$`
          ],
          correctIndex: 2,
          explanation: tex`Dù biểu thức đại số thỏa mãn $f(-x) = -f(x)$, nhưng tập xác định $D = [-2, 3]$ **không đối xứng** (ví dụ $x = 3 \in D$ nhưng $-x = -3 \notin D$), do đó hàm số không chẵn cũng không lẻ!`
        },
        {
          id: 'calc1-ch1-q1-2',
          question: tex`Hàm ngược $y = f^{-1}(x)$ của hàm số $y = f(x) = 1 + \ln(x - 2)$ (với $x > 2$) là hàm số nào?`,
          options: [
            tex`$f^{-1}(x) = 2 + e^{x - 1}$ với $x \in \mathbb{R}$`,
            tex`$f^{-1}(x) = \frac{1}{1 + \ln(x - 2)}$ với $x > 2$`,
            tex`$f^{-1}(x) = 2 + e^{x + 1}$ với $x > 0$`,
            tex`$f^{-1}(x) = e^{x - 1} - 2$ với $x \in \mathbb{R}$`
          ],
          correctIndex: 0,
          explanation: tex`Từ $y = 1 + \ln(x - 2) \iff \ln(x - 2) = y - 1 \iff x - 2 = e^{y - 1} \iff x = 2 + e^{y - 1}$ (với $y \in \mathbb{R}$). Đổi ký hiệu $x \leftrightarrow y$ ta được $f^{-1}(x) = 2 + e^{x - 1}$ với mọi $x \in \mathbb{R}$.`
        }
      ]
    },

    // =========================================================================
    // 2. GIỚI HẠN DÃY SỐ: ĐỊNH LÝ WEIERSTRASS & NGUYÊN LÝ GIỚI HẠN KẸP
    // =========================================================================
    {
      id: 'calc1-ch1-seq-weierstrass-squeeze',
      kind: 'main',
      courseId: 'calc1',
      chapterId: 'calc1-ch1-functions-limits',
      order: 2,
      title: 'Giới hạn Dãy số: Định lý Đơn điệu Bị chặn Weierstrass & Nguyên lý Kẹp',
      shortTitle: 'Weierstrass & Giới hạn kẹp',
      level: 'trung-binh',
      universityTopic: 'Giải tích 1 — Sự hội tụ của dãy số thực',
      formulaLatex: tex`\begin{cases} (u_n)\text{ tăng và } u_n \le M \implies \exists \lim_{n \to \infty} u_n = L \le M \quad (\text{Weierstrass}) \\ a_n \le u_n \le b_n \;\land\; \lim_{n \to \infty} a_n = \lim_{n \to \infty} b_n = L \implies \lim_{n \to \infty} u_n = L \quad (\text{Kẹp}) \end{cases}`,
      conditionsLatex: tex`\text{Bất đẳng thức } u_n \le M \text{ hoặc } a_n \le u_n \le b_n \text{ chỉ cần đúng từ một chỉ số } n \ge N_0 \text{ trở đi.}`,
      plainLanguage: tex`**Định lý Weierstrass** nói rằng nếu bạn bước tiến mãi về phía trước (dãy tăng) nhưng trước mặt có một bức tường chắn ngang không thể vượt qua (bị chặn trên), chắc chắn bạn phải hội tụ đến một vạch dừng nào đó! Còn **Nguyên lý giới hạn kẹp** (định lý hai cảnh sát) nói rằng nếu dãy $u_n$ bị kẹp ở giữa hai dãy $a_n$ và $b_n$ cùng đi vào một cánh cửa $L$, thì $u_n$ bắt buộc cũng phải đi vào đúng cánh cửa $L$ đó.`,
      miniExampleLatex: tex`0 \le \frac{|\sin n|}{n} \le \frac{1}{n} \;\text{ và }\; \lim_{n \to \infty} \frac{1}{n} = 0 \implies \lim_{n \to \infty} \frac{\sin n}{n} = 0`,
      miniExampleNote: tex`$\sin n$ dao động hỗn loạn nhưng luôn bị chặn trong $[-1, 1]$, chia cho $n \to \infty$ sẽ bị kẹp chặt về $0$.`,
      variants: [
        {
          title: 'Định lý Weierstrass cho dãy đơn điệu giảm',
          latex: tex`u_{n+1} \le u_n \;\text{ và }\; u_n \ge m, \;\forall n \ge N_0 \implies \exists \lim_{n \to \infty} u_n = L \ge m`,
          note: tex`Dãy giảm và bị chặn dưới thì hội tụ về cận dưới lớn nhất ($\inf u_n$); dãy tăng và bị chặn trên hội tụ về cận trên nhỏ nhất ($\sup u_n$).`
        },
        {
          title: 'Hệ quả tích của dãy bị chặn với dãy vô cùng bé',
          latex: tex`|v_n| \le M \;\text{ và }\; \lim_{n \to \infty} \alpha_n = 0 \implies \lim_{n \to \infty} (\alpha_n \cdot v_n) = 0`,
          note: tex`Áp dụng tức thì cho các dãy chứa $\sin(\dots)$, $\cos(\dots)$, $(-1)^n$, $\arctan(\dots)$ nhân với một phân thức tiến về $0$.`
        },
        {
          title: 'Kẹp tổng có số lượng số hạng thay đổi theo n',
          latex: tex`n \cdot u_{\min} \le \sum_{k=1}^{n} u_{n,k} \le n \cdot u_{\max}`,
          note: tex`Khi tổng có $n$ số hạng (số lượng số hạng tiến ra $\infty$), TUYỆT ĐỐI không được lấy giới hạn từng số hạng cộng lại ($0 + 0 + \dots + 0$ với $n$ số hạng là dạng $0 \cdot \infty$!), mà phải dùng nguyên lý kẹp.`
        }
      ],
      patternRecognition: [
        tex`Dãy số cho dưới dạng truy hồi $u_{n+1} = g(u_n)$ (ví dụ căn lồng nhau $u_{n+1} = \sqrt{a + u_n}$): 99% dùng quy nạp chứng minh đơn điệu + bị chặn rồi áp dụng Định lý Weierstrass.`,
        tex`Dãy là tổng của $n$ phân thức $\sum_{k=1}^{n} \frac{\dots}{n^2 + k}$ hoặc căn bậc $n$ của tổng $\sqrt[n]{a^n + b^n + c^n}$: dùng Nguyên lý giới hạn kẹp.`,
        tex`Dãy chứa $\sin n, \cos(n^2), (-1)^n$ chia cho đa thức của $n$: kẹp trị tuyệt đối từ $0$ đến $\frac{M}{P(n)}$.`
      ],
      patternKeywords: [
        'day so', 'weierstrass', 'don dieu bi chan', 'nguyen ly kep', 'gioi han kep', 'day truy hoi', 'tong n so hang'
      ],
      examTips: [
        tex`Với bài dãy truy hồi $u_{n+1} = g(u_n)$, hãy giải nháp phương trình điểm bất động $L = g(L)$ TRƯỚC để biết ngay chặn trên (hoặc chặn dưới) cần quy nạp chính là con số $L$ đó!`,
        tex`Với căn bậc $n$ của tổng các lũy thừa dương $\sqrt[n]{a_1^n + a_2^n + \dots + a_m^n}$, đặt $M = \max\{a_1, \dots, a_m\}$, kẹp ngay $M \le \sqrt[n]{\dots} \le \sqrt[n]{m \cdot M^n} = M\sqrt[n]{m} \to M$.`,
        tex`Tuyệt đối không chuyển qua giới hạn $L = g(L)$ khi chưa chứng minh dãy $(u_n)$ có giới hạn hữu hạn bằng Weierstrass (ví dụ $u_1 = 1, u_{n+1} = 1 - u_n$ dao động $1, 0, 1, 0$ không hội tụ dù $L = 1 - L \Rightarrow L = 1/2$!).`
      ],
      classicMistakes: [
        tex`Sai lầm kinh điển nhất của sinh viên năm nhất: Tính $\lim_{n \to \infty} \left(\frac{n}{n^2+1} + \dots + \frac{n}{n^2+n}\right)$ bằng cách cho từng phân số $\to 0$ rồi kết luận tổng bằng $0 + \dots + 0 = 0$! Sai vì số lượng số hạng tăng lên $n$ lần ($n \cdot \frac{1}{n} = 1$).`,
        tex`Dùng Định lý Weierstrass chỉ chứng minh dãy tăng mà quên chứng minh bị chặn trên, đã vội đặt $\lim u_n = L$ giải phương trình.`
      ],
      prerequisiteIds: [
        'pre-eq-linear-ineq',
        'pre-eq-quadratic-viet',
        'pre-lim-infinity-rules'
      ],
      relatedFormulaIds: [
        'calc1-ch1-euler-number-limit',
        'calc1-ch1-algebraic-indeterminate-forms'
      ],
      workedExamples: [
        {
          id: 'calc1-ch1-ex-squeeze-1',
          difficulty: 'trung-binh',
          title: 'Dùng Nguyên lý giới hạn kẹp tính giới hạn tổng n phân thức',
          problemStatement: tex`Tính giới hạn của dãy số $u_n = \sum_{k=1}^{n} \frac{n}{n^2 + k} = \frac{n}{n^2 + 1} + \frac{n}{n^2 + 2} + \cdots + \frac{n}{n^2 + n}$ khi $n \to \infty$.`,
          problemLatex: tex`L = \lim_{n \to \infty} \sum_{k=1}^{n} \frac{n}{n^2 + k}`,
          goalSummary: tex`Đánh giá mẫu số $n^2 + k$ theo $k \in \{1, \ldots, n\}$ để chặn từng phân thức bởi số hạng nhỏ nhất và lớn nhất, cộng $n$ bất đẳng thức lại rồi tính giới hạn hai đầu kẹp.`,
          finalAnswerLatex: tex`L = 1`,
          steps: [
            {
              stepIndex: 1,
              title: 'Đánh giá khoảng biến thiên của mẫu số theo chỉ số chạy k',
              actionTag: 'Đánh giá mẫu số',
              latex: tex`\forall k \in \{1, 2, \ldots, n\}: \quad 1 \le \hlT{k} \le n \implies \hlR{n^2 + 1 \le n^2 + k \le n^2 + n}`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Trong tổng có $n$ số hạng, chỉ số $k$ chạy từ $1$ đến $n$. Cộng $n^2$ vào cả ba vế của bất đẳng thức $1 \le k \le n$, ta chặn được mẫu số $n^2 + k$ nằm giữa mẫu nhỏ nhất $n^2 + 1$ và mẫu lớn nhất $n^2 + n$.`,
              narrationText: 'Bước một, với mọi chỉ số k chạy từ 1 đến n, ta luôn có k lớn hơn hoặc bằng 1 và nhỏ hơn hoặc bằng n. Cộng n bình phương vào cả ba vế, ta chặn được mẫu số n bình cộng k nằm từ n bình cộng 1 đến n bình cộng n.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-eq-linear-ineq',
                  role: 'prerequisite',
                  whyUsed: 'Cộng cùng một số n^2 vào các vế của bất đẳng thức thì chiều bất đẳng thức giữ nguyên.',
                  mappings: [
                    { symbolLatex: tex`a \le b \le c`, expressionLatex: tex`1 \le k \le n`, note: 'Miền giá trị của chỉ số chạy k' },
                    { symbolLatex: tex`m`, expressionLatex: tex`n^2`, note: 'Lượng cộng thêm vào 3 vế' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tổng gồm $n$ phân thức có mẫu số chỉ lệch nhau một lượng nhỏ $k \ll n^2$.`,
                whyThisStep: tex`Không thể quy đồng $n$ mẫu số khác nhau, nên chiến thuật duy nhất là thay cả $n$ mẫu số về cùng mẫu lớn nhất và cùng mẫu nhỏ nhất!`,
                pitfallToAvoid: tex`Cho từng số hạng tiến về $0$ rồi cộng lại ra $0$ (vướng bẫy vô định $n \cdot 0 \sim \infty \cdot 0$).`
              }
            },
            {
              stepIndex: 2,
              title: 'Nghịch đảo bất đẳng thức dương và nhân tử số n',
              actionTag: 'Nghịch đảo đổi chiều',
              latex: tex`\frac{1}{n^2 + n} \le \frac{1}{n^2 + k} \le \frac{1}{n^2 + 1} \implies \hlR{\frac{n}{n^2 + n} \le \frac{n}{n^2 + k} \le \frac{n}{n^2 + 1}}`,
              transitionLabel: 'Lấy nghịch đảo và nhân n > 0',
              explanation: tex`Vì các mẫu số đều dương với $n \ge 1$, khi lấy nghịch đảo chiều bất đẳng thức đảo ngược (mẫu lớn hơn cho phân số nhỏ hơn). Sau đó nhân cả ba vế với số nguyên dương $n > 0$ (giữ nguyên chiều).`,
              narrationText: 'Bước hai, vì các vế đều dương nên khi lấy nghịch đảo ta đổi chiều bất đẳng thức, mẫu lớn nhất là n bình cộng n cho phân số nhỏ nhất. Tiếp tục nhân cả ba vế với số dương n để tái tạo đúng số hạng tổng quát.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-eq-linear-ineq',
                  role: 'prerequisite',
                  whyUsed: 'Quy tắc nghịch đảo các số dương 0 < A <= B suy ra 1/B <= 1/A và nhân với số dương n > 0.',
                  mappings: [
                    { symbolLatex: tex`A \le B`, expressionLatex: tex`n^2 + 1 \le n^2 + k`, note: 'Hai vế dương' },
                    { symbolLatex: tex`\frac{n}{B} \le \frac{n}{A}`, expressionLatex: tex`\frac{n}{n^2 + k} \le \frac{n}{n^2 + 1}`, note: 'Đảo chiều khi nghịch đảo' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Biểu thức cần đánh giá có $n^2 + k$ nằm dưới mẫu số.`,
                whyThisStep: tex`Chặn được từng số hạng lẻ $\frac{n}{n^2+k}$ bởi hai biên không còn phụ thuộc vào chỉ số chạy $k$!`,
                pitfallToAvoid: tex`Quên đổi chiều bất đẳng thức khi lấy nghịch đảo dẫn đến viết ngược $\frac{n}{n^2+1} \le \frac{n}{n^2+n}$.`
              }
            },
            {
              stepIndex: 3,
              title: 'Cộng vế theo vế n bất đẳng thức ứng với k = 1, 2, ..., n',
              actionTag: 'Lấy tổng từ k = 1 đến n',
              latex: tex`\hlR{\sum_{k=1}^{n} \frac{n}{n^2 + n}} \le \underbrace{\sum_{k=1}^{n} \frac{n}{n^2 + k}}_{u_n} \le \hlR{\sum_{k=1}^{n} \frac{n}{n^2 + 1}}`,
              transitionLabel: 'Cộng n bất đẳng thức cùng chiều',
              explanation: tex`Cho $k$ lần lượt nhận $n$ giá trị $1, 2, \ldots, n$ rồi cộng vế theo vế tất cả $n$ bất đẳng thức cùng chiều lại với nhau. Ở giữa chính là dãy tổng $u_n$ cần tìm giới hạn.`,
              narrationText: 'Bước ba, cho k chạy từ 1 đến n và cộng vế theo vế n bất đẳng thức cùng chiều lại với nhau. Biểu thức nằm chính giữa lúc này chính là tổng u n của đề bài.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch1-seq-weierstrass-squeeze',
                  role: 'primary',
                  whyUsed: 'Xây dựng hai dãy kẹp dưới a_n và kẹp trên b_n bao quanh dãy u_n.',
                  mappings: [
                    { symbolLatex: tex`u_n`, expressionLatex: tex`\sum_{k=1}^{n} \frac{n}{n^2 + k}`, note: 'Dãy số cần tính giới hạn' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Các biên trái $\frac{n}{n^2+n}$ và biên phải $\frac{n}{n^2+1}$ hoàn toàn KHÔNG chứa chữ $k$.`,
                whyThisStep: tex`Tổng của $n$ hằng số giống hệt nhau theo chỉ số $k$ chỉ đơn giản là lấy $n$ nhân với hằng số đó!`,
                pitfallToAvoid: tex`Đếm nhầm số lượng số hạng của tổng (từ $k = 1$ đến $k = n$ có đúng $n - 1 + 1 = n$ số hạng).`
              }
            },
            {
              stepIndex: 4,
              title: 'Thu gọn hai tổng biên bằng phép nhân n số hạng giống nhau',
              actionTag: 'Thu gọn hai đầu kẹp',
              latex: tex`n \cdot \frac{n}{n^2 + n} \le u_n \le n \cdot \frac{n}{n^2 + 1} \iff \hlR{\frac{n^2}{n^2 + n}} \le u_n \le \hlR{\frac{n^2}{n^2 + 1}}`,
              transitionLabel: 'Gom tổng n số hạng không đổi theo k',
              explanation: tex`Vì $\frac{n}{n^2 + n}$ không phụ thuộc $k$, cộng $n$ lần số hạng này ta được $n \cdot \frac{n}{n^2 + n} = \frac{n^2}{n^2 + n}$. Tương tự ở vế phải, cộng $n$ lần $\frac{n}{n^2 + 1}$ cho ta $\frac{n^2}{n^2 + 1}$.`,
              narrationText: 'Bước bốn, ở hai đầu kẹp, việc cộng n số hạng giống hệt nhau chính là nhân với n. Nhân n với tử số n tạo thành n bình phương, ta thu được n bình chia n bình cộng n nhỏ hơn hoặc bằng u n, và nhỏ hơn hoặc bằng n bình chia n bình cộng 1.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch1-seq-weierstrass-squeeze',
                  role: 'primary',
                  whyUsed: 'Đưa bất đẳng thức kẹp về dạng tường minh a_n <= u_n <= b_n.',
                  mappings: [
                    { symbolLatex: tex`a_n`, expressionLatex: tex`\frac{n^2}{n^2 + n}`, note: 'Dãy kẹp dưới tường minh' },
                    { symbolLatex: tex`b_n`, expressionLatex: tex`\frac{n^2}{n^2 + 1}`, note: 'Dãy kẹp trên tường minh' }
                  ]
                },
                {
                  formulaId: 'pre-arith-frac-muldiv',
                  role: 'prerequisite',
                  whyUsed: 'Nhân số nguyên n với phân số n/(n^2 + c) bằng cách nhân vào tử số.',
                  mappings: [
                    { symbolLatex: tex`n \cdot \frac{n}{B}`, expressionLatex: tex`\frac{n^2}{B}`, note: 'Tử số n * n = n^2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cả hai đầu kẹp giờ đã là các phân thức hữu tỉ đơn giản cùng bậc $2$ ở tử và mẫu!`,
                whyThisStep: tex`Ta đã biến một tổng dài $n$ số hạng phức tạp thành hai phân thức sơ cấp tính được giới hạn ngay lập tức.`,
                pitfallToAvoid: tex`Nhân $n$ vào cả tử lẫn mẫu thành $\frac{n^2}{n^3 + n^2}$ (nhân phân số với $n$ chỉ nhân vào tử!).`
              }
            },
            {
              stepIndex: 5,
              title: 'Tính giới hạn của dãy kẹp dưới a_n khi n tiến ra vô cực',
              actionTag: 'Giới hạn dãy kẹp dưới',
              latex: tex`\lim_{n \to \infty} a_n = \lim_{n \to \infty} \frac{\hlT{n^2}}{\hlT{n^2 + n}} = \lim_{n \to \infty} \frac{1}{1 + \hlC{\frac{1}{n}}} = \frac{1}{1 + 0} = \hlR{1}`,
              transitionLabel: 'Chia cả tử và mẫu của a_n cho n²',
              explanation: tex`Chia cả tử và mẫu của $a_n = \frac{n^2}{n^2 + n}$ cho bậc cao nhất là $n^2$, ta được $\frac{1}{1 + 1/n}$. Khi $n \to \infty$, $\frac{1}{n} \to 0$, nên $\lim_{n \to \infty} a_n = 1$.`,
              narrationText: 'Bước năm, ta tính giới hạn của dãy kẹp dưới a n. Chia cả tử và mẫu cho bậc cao nhất là n bình phương, ta được 1 chia cho 1 cộng 1 phần n. Khi n tiến ra vô cực thì 1 phần n tiến về 0, nên giới hạn kẹp dưới bằng 1.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-lim-infinity-rules',
                  role: 'prerequisite',
                  whyUsed: 'Khử dạng vô cực chia vô cực của dãy phân thức hữu tỉ bằng cách chia cho lũy thừa cao nhất n^2 và dùng lim(1/n) = 0.',
                  mappings: [
                    { symbolLatex: tex`\frac{1}{n^\alpha}`, expressionLatex: tex`\frac{1}{n} \to 0`, note: 'Vô cùng bé khi n -> infinity' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Phân thức $\frac{n^2}{n^2 + n}$ có cùng bậc cao nhất là $n^2$ ở tử và mẫu.`,
                whyThisStep: tex`Chia tử và mẫu cho $n^2$ biến các số hạng bậc thấp thành dạng $\frac{1}{n^k} \to 0$.`,
                pitfallToAvoid: tex`Viết tắt trong bài thi tự luận mà không trình bày phép chia cho $n^2$.`
              }
            },
            {
              stepIndex: 6,
              title: 'Tính giới hạn của dãy kẹp trên b_n khi n tiến ra vô cực',
              actionTag: 'Giới hạn dãy kẹp trên',
              latex: tex`\lim_{n \to \infty} b_n = \lim_{n \to \infty} \frac{\hlT{n^2}}{\hlT{n^2 + 1}} = \lim_{n \to \infty} \frac{1}{1 + \hlC{\frac{1}{n^2}}} = \frac{1}{1 + 0} = \hlR{1}`,
              transitionLabel: 'Chia cả tử và mẫu của b_n cho n²',
              explanation: tex`Chia cả tử và mẫu của $b_n = \frac{n^2}{n^2 + 1}$ cho $n^2$, ta được $\frac{1}{1 + 1/n^2}$. Khi $n \to \infty$, $\frac{1}{n^2} \to 0$, nên $\lim_{n \to \infty} b_n = 1$.`,
              narrationText: 'Bước sáu, tính giới hạn của dãy kẹp trên b n bằng cách chia cả tử và mẫu cho n bình phương, ta được 1 chia cho 1 cộng 1 phần n bình phương. Vì 1 phần n bình phương tiến về 0 nên giới hạn kẹp trên cũng bằng 1.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-lim-infinity-rules',
                  role: 'prerequisite',
                  whyUsed: 'Sử dụng giới hạn cơ bản lim(1/n^2) = 0 khi n tiến ra vô cực.',
                  mappings: [
                    { symbolLatex: tex`\frac{1}{n^\alpha}`, expressionLatex: tex`\frac{1}{n^2} \to 0`, note: 'alpha = 2 > 0' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Giới hạn của $b_n$ ra đúng bằng $1$, khớp hoàn toàn với giới hạn của $a_n$!`,
                whyThisStep: tex`Nếu hai đầu kẹp ra hai con số khác nhau (ví dụ $0$ và $1$) thì phép kẹp quá lỏng và không kết luận được; ra trùng bằng $1$ chứng tỏ đánh giá đã đạt độ chặt tối ưu!`,
                pitfallToAvoid: tex`Quên tính một trong hai đầu kẹp đã vội kết luận.`
              }
            },
            {
              stepIndex: 7,
              title: 'Kết luận giới hạn của dãy số theo Nguyên lý giới hạn kẹp',
              actionTag: 'Áp dụng Nguyên lý kẹp',
              latex: tex`\begin{cases} a_n \le u_n \le b_n, \;\forall n \ge 1 \\ \lim_{n \to \infty} a_n = \lim_{n \to \infty} b_n = \hlA{1} \end{cases} \implies \hlR{\lim_{n \to \infty} \sum_{k=1}^{n} \frac{n}{n^2 + k} = 1}`,
              transitionLabel: 'Hội đủ điều kiện Nguyên lý kẹp',
              explanation: tex`Do $a_n \le u_n \le b_n$ với mọi $n \ge 1$ và cả hai dãy kẹp $a_n, b_n$ đều hội tụ về cùng giới hạn $L = 1$, theo Nguyên lý giới hạn kẹp ta suy ra $\lim_{n \to \infty} u_n = 1$.`,
              narrationText: 'Bước bảy, vì dãy u n luôn nằm giữa hai dãy a n và b n, đồng thời cả hai dãy biên này cùng tiến về 1 khi n tiến ra vô cực, nên theo Nguyên lý giới hạn kẹp, giới hạn của dãy u n bằng 1.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch1-seq-weierstrass-squeeze',
                  role: 'primary',
                  whyUsed: 'Kết luận giới hạn của dãy bị kẹp giữa hai dãy cùng giới hạn L = 1.',
                  mappings: [
                    { symbolLatex: tex`a_n`, expressionLatex: tex`\frac{n^2}{n^2 + n}`, note: 'Tiến về 1' },
                    { symbolLatex: tex`b_n`, expressionLatex: tex`\frac{n^2}{n^2 + 1}`, note: 'Tiến về 1' },
                    { symbolLatex: tex`L`, expressionLatex: tex`1`, note: 'Giới hạn chung' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đủ hai mảnh ghép: bất đẳng thức kép $a_n \le u_n \le b_n$ và $\lim a_n = \lim b_n = 1$.`,
                whyThisStep: tex`Chốt lời giải chặt chẽ chuẩn thang điểm bài thi tự luận đại học.`,
                pitfallToAvoid: tex`Viết thiếu điều kiện $a_n \le u_n \le b_n$ ở dòng tổng kết.`
              }
            }
          ]
        },
        {
          id: 'calc1-ch1-ex-weierstrass-2',
          difficulty: 'kho',
          title: 'Dùng Định lý Weierstrass tìm giới hạn dãy căn lồng nhau truy hồi',
          problemStatement: tex`Cho dãy số $(u_n)$ xác định bởi $u_1 = \sqrt{2}$ và $u_{n+1} = \sqrt{2 + u_n}$ với mọi $n \ge 1$. Chứng minh dãy số hội tụ và tìm $\lim_{n \to \infty} u_n$.`,
          problemLatex: tex`u_1 = \sqrt{2}, \quad u_{n+1} = \sqrt{2 + u_n} \; (n \ge 1) \implies \lim_{n \to \infty} u_n = ?`,
          goalSummary: tex`Dùng quy nạp chứng minh $0 < u_n < 2$, xét hiệu $u_{n+1}^2 - u_n^2$ chứng minh dãy tăng, dùng Định lý Weierstrass khẳng định tồn tại giới hạn $L$ rồi giải $L = \sqrt{2 + L}$.`,
          finalAnswerLatex: tex`\lim_{n \to \infty} u_n = 2`,
          steps: [
            {
              stepIndex: 1,
              title: 'Chứng minh quy nạp dãy số dương và bị chặn trên bởi 2',
              actionTag: 'Quy nạp tính bị chặn',
              latex: tex`u_1 = \sqrt{2} \in (0, 2); \quad 0 < u_k < 2 \implies u_{k+1} = \sqrt{2 + \hlT{u_k}} < \sqrt{2 + \hlA{2}} = \hlR{2}`,
              transitionLabel: 'Đề bài xuất phát & Quy nạp',
              explanation: tex`Dễ thấy $u_n > 0$ với mọi $n \ge 1$. Ta chứng minh $u_n < 2$ bằng quy nạp: Với $n = 1$, $u_1 = \sqrt{2} \approx 1{,}414 < 2$ (đúng). Giả sử $u_k < 2$ với $k \ge 1$, khi đó $u_{k+1} = \sqrt{2 + u_k} < \sqrt{2 + 2} = \sqrt{4} = 2$. Theo nguyên lý quy nạp, $0 < u_n < 2$ với mọi $n \ge 1$.`,
              narrationText: 'Bước một, ta chứng minh dãy dương và bị chặn trên bởi 2 bằng quy nạp. Số hạng đầu u 1 bằng căn 2 nhỏ hơn 2. Giả sử u k nhỏ hơn 2, thì u k cộng 1 bằng căn của 2 cộng u k sẽ nhỏ hơn căn của 2 cộng 2 bằng căn 4 là 2. Vậy mọi số hạng u n đều nằm trong khoảng từ 0 đến 2.',
              durationMs: 5000,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch1-seq-weierstrass-squeeze',
                  role: 'primary',
                  whyUsed: 'Thiết lập điều kiện bị chặn trên u_n < M (với M = 2) của Định lý Weierstrass.',
                  mappings: [
                    { symbolLatex: tex`M`, expressionLatex: tex`2`, note: 'Chặn trên của dãy số' }
                  ]
                },
                {
                  formulaId: 'pre-rad-nth-rules',
                  role: 'prerequisite',
                  whyUsed: 'Tính đồng biến của căn bậc hai: 0 < A < B suy ra căn A < căn B.',
                  mappings: [
                    { symbolLatex: tex`A < B`, expressionLatex: tex`2 + u_k < 4`, note: 'Lấy căn hai vế dương giữ nguyên chiều' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tại sao lại đoán được số $2$ để làm chặn trên?`,
                whyThisStep: tex`Mẹo phòng thi: Nháp trước $L = \sqrt{2 + L} \Rightarrow L^2 - L - 2 = 0 \Rightarrow L = 2$. Con số $2$ đó chính là trần chặn trên cần quy nạp!`,
                pitfallToAvoid: tex`Chọn chặn trên quá thô (như $u_n < 10$) thì vẫn quy nạp được bị chặn, nhưng lát nữa chứng minh dãy tăng $u_{n+1} > u_n$ BẮT BUỘC phải dùng đúng $u_n < 2$!`
              }
            },
            {
              stepIndex: 2,
              title: 'Lập hiệu bình phương hai số hạng liên tiếp để xét tính đơn điệu',
              actionTag: 'Lập hiệu bình phương',
              latex: tex`\hlT{u_{n+1}^2 - u_n^2} = (2 + u_n) - u_n^2 = \hlR{-u_n^2 + u_n + 2}`,
              transitionLabel: 'Tính u_{n+1}² - u_n²',
              explanation: tex`Do $u_n > 0$ và $u_{n+1} > 0$, ta có $u_{n+1} > u_n \iff u_{n+1}^2 > u_n^2 \iff u_{n+1}^2 - u_n^2 > 0$. Thay $u_{n+1}^2 = 2 + u_n$ vào hiệu, ta được tam thức bậc hai $-u_n^2 + u_n + 2$.`,
              narrationText: 'Bước hai, vì các số hạng đều dương, để xét tính tăng giảm ta lập hiệu u n cộng 1 bình phương trừ u n bình phương. Thay u n cộng 1 bình phương bằng 2 cộng u n, ta thu được tam thức bậc hai trừ u n bình cộng u n cộng 2.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-rad-nth-rules',
                  role: 'prerequisite',
                  whyUsed: 'Bình phương của căn bậc hai (căn(2 + u_n))^2 = 2 + u_n để khử dấu căn khi so sánh hai số dương.',
                  mappings: [
                    { symbolLatex: tex`(\sqrt{A})^2`, expressionLatex: tex`2 + u_n`, note: 'Khử căn hoàn toàn' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$u_{n+1} = \sqrt{2 + u_n}$ chứa căn bậc hai làm việc xét hiệu trực tiếp $u_{n+1} - u_n$ vướng căn.`,
                whyThisStep: tex`Với hai số dương, xét dấu $u_{n+1}^2 - u_n^2$ khử căn ngay tức khắc mà không cần nhân liên hợp.`,
                pitfallToAvoid: tex`Dùng $a^2 > b^2 \iff a > b$ khi chưa khẳng định $a, b > 0$ ở bước 1.`
              }
            },
            {
              stepIndex: 3,
              title: 'Phân tích nhân tử và kết luận dãy số đơn điệu tăng nghiêm ngặt',
              actionTag: 'Xét dấu tam thức',
              latex: tex`u_{n+1}^2 - u_n^2 = \hlR{(2 - u_n)(u_n + 1)} > 0 \quad (\text{vì } \hlA{0 < u_n < 2}) \implies \hlR{u_{n+1} > u_n}`,
              transitionLabel: 'Phân tích -u_n² + u_n + 2 thành nhân tử',
              explanation: tex`Tam thức $-u_n^2 + u_n + 2$ có hai nghiệm là $-1$ và $2$, phân tích được thành $(2 - u_n)(u_n + 1)$. Vì $0 < u_n < 2$ (theo bước 1) nên $2 - u_n > 0$ và $u_n + 1 > 0$, tích của chúng dương, suy ra $u_{n+1}^2 > u_n^2 \iff u_{n+1} > u_n$ với mọi $n \ge 1$. Dãy $(u_n)$ đơn điệu tăng.`,
              narrationText: 'Bước ba, phân tích tam thức thành tích của 2 trừ u n nhân với u n cộng 1. Nhờ chứng minh ở bước một rằng u n lớn hơn 0 và nhỏ hơn 2, cả hai ngoặc đều dương nên tích dương. Suy ra u n cộng 1 lớn hơn u n, tức là dãy số đơn điệu tăng.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'pre-eq-quadratic-viet',
                  role: 'prerequisite',
                  whyUsed: 'Phân tích tam thức bậc hai -t^2 + t + 2 = -(t + 1)(t - 2) = (2 - t)(t + 1).',
                  mappings: [
                    { symbolLatex: tex`t_1, t_2`, expressionLatex: tex`-1, \; 2`, note: 'Hai nghiệm của tam thức' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tam thức bậc hai theo $u_n$ có tổng các hệ số $a - b + c = -1 - 1 + 2 = 0$, nhẩm nghiệm $-1$ và $2$ trong 1 giây!`,
                whyThisStep: tex`Thấy rõ vai trò sống còn của đánh giá $u_n < 2$ ở bước 1: nhờ nó mà thừa số $(2 - u_n)$ mới dương!`,
                pitfallToAvoid: tex`Quên dấu trừ ở hệ số bậc hai $-u_n^2$, phân tích nhầm thành $(u_n - 2)(u_n + 1)$.`
              }
            },
            {
              stepIndex: 4,
              title: 'Áp dụng Định lý Weierstrass khẳng định sự tồn tại giới hạn hữu hạn',
              actionTag: 'Định lý Weierstrass',
              latex: tex`\begin{cases} (u_n) \text{ đơn điệu tăng} \\ 0 < u_n < 2, \;\forall n \ge 1 \end{cases} \implies \hlR{\exists L = \lim_{n \to \infty} u_n} \;\text{ và }\; \hlA{0 < L \le 2}`,
              transitionLabel: 'Áp dụng Định lý đơn điệu bị chặn',
              explanation: tex`Dãy $(u_n)$ đơn điệu tăng và bị chặn trên bởi $2$, nên theo Định lý Weierstrass, dãy hội tụ tới một giới hạn hữu hạn $L$. Hơn nữa vì $u_n \ge u_1 = \sqrt{2} > 0$ và $u_n < 2$ nên giới hạn phải thỏa mãn $\sqrt{2} \le L \le 2$ (tức là $L > 0$).`,
              narrationText: 'Bước bốn, vì dãy u n vừa đơn điệu tăng vừa bị chặn trên bởi 2, nên theo Định lý Weierstrass, dãy bắt buộc hội tụ tới một giới hạn hữu hạn L, với L dương và nhỏ hơn hoặc bằng 2.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch1-seq-weierstrass-squeeze',
                  role: 'primary',
                  whyUsed: 'Khẳng định sự tồn tại của giới hạn hữu hạn L trước khi giải phương trình giới hạn.',
                  mappings: [
                    { symbolLatex: tex`u_n \le M`, expressionLatex: tex`u_n < 2`, note: 'Dãy tăng bị chặn trên hội tụ' },
                    { symbolLatex: tex`L`, expressionLatex: tex`\lim_{n \to \infty} u_n \in [\sqrt{2}, 2]`, note: 'Giới hạn hữu hạn dương' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đã có đủ combo vàng: "Đơn điệu tăng" + "Bị chặn trên".`,
                whyThisStep: tex`Chỉ khi khẳng định được $\exists \lim u_n = L$ hữu hạn thì bước tiếp theo mới được phép thay cả $\lim u_{n+1}$ và $\lim u_n$ bằng cùng chữ $L$!`,
                pitfallToAvoid: tex`Ghi $0 < L < 2$ (bỏ mất dấu bằng ở $L \le 2$ là sai lý thuyết giới hạn: bất đẳng thức ngặt $u_n < 2$ khi lấy $\lim$ phải nới thành $L \le 2$, và thực tế $L = 2$!).`
              }
            },
            {
              stepIndex: 5,
              title: 'Chuyển qua giới hạn hai vế của hệ thức truy hồi',
              actionTag: 'Lấy giới hạn hai vế',
              latex: tex`\lim_{n \to \infty} u_{n+1} = \lim_{n \to \infty} \sqrt{2 + u_n} \implies \hlR{L = \sqrt{2 + L}}`,
              transitionLabel: 'Cho n → ∞ ở hệ thức u_{n+1} = √(2 + u_n)',
              explanation: tex`Dãy con dịch chỉ số $(u_{n+1})$ có cùng giới hạn $L$ với dãy $(u_n)$. Do hàm căn bậc hai liên tục trên miền dương, lấy giới hạn hai vế khi $n \to \infty$ ta thu được phương trình $L = \sqrt{2 + L}$.`,
              narrationText: 'Bước năm, vì dãy u n cộng 1 có cùng giới hạn L với dãy u n, ta lấy giới hạn khi n tiến ra vô cực ở cả hai vế của công thức truy hồi, thu được phương trình đại số L bằng căn bậc hai của 2 cộng L.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch1-seq-weierstrass-squeeze',
                  role: 'primary',
                  whyUsed: 'Sử dụng tính chất lim u_{n+1} = lim u_n = L khi dãy hội tụ.',
                  mappings: [
                    { symbolLatex: tex`\lim u_{n+1}`, expressionLatex: tex`L`, note: 'Vế trái hệ thức truy hồi' },
                    { symbolLatex: tex`\lim \sqrt{2 + u_n}`, expressionLatex: tex`\sqrt{2 + L}`, note: 'Vế phải hệ thức truy hồi' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hệ thức liên hệ giữa $u_{n+1}$ và $u_n$.`,
                whyThisStep: tex`Khi $n$ rất lớn, $u_{n+1}$ và $u_n$ tiến sát vào cùng điểm dừng $L$, biến bài toán giải tích vô hạn thành phương trình chứa căn lớp 9!`,
                pitfallToAvoid: tex`Viết nhầm thành $L_{n+1} = \sqrt{2 + L_n}$ (giới hạn $L$ là hằng số, không còn chỉ số $n$ nữa).`
              }
            },
            {
              stepIndex: 6,
              title: 'Bình phương hai vế và giải phương trình bậc hai theo L',
              actionTag: 'Giải phương trình tìm L',
              latex: tex`L^2 = 2 + L \iff L^2 \hlM{- L - 2} = 0 \iff \hlR{(L - 2)(L + 1) = 0}`,
              transitionLabel: 'Bình phương (với L > 0) và phân tích nhân tử',
              explanation: tex`Do $L > 0$, hai vế của $L = \sqrt{2 + L}$ đều không âm, bình phương hai vế tương đương với $L^2 = 2 + L$. Chuyển vế ta được $L^2 - L - 2 = 0 \iff (L - 2)(L + 1) = 0$.`,
              narrationText: 'Bước sáu, vì L dương nên ta bình phương hai vế được L bình phương bằng 2 cộng L. Chuyển vế đổi dấu thành L bình trừ L trừ 2 bằng 0, phân tích thành tích của L trừ 2 nhân L cộng 1 bằng 0.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-transpose',
                  role: 'prerequisite',
                  whyUsed: 'Chuyển các hạng tử từ vế phải sang vế trái đổi dấu để đưa về phương trình chuẩn.',
                  mappings: [
                    { symbolLatex: tex`2 + L`, expressionLatex: tex`-L - 2`, note: 'Chuyển sang trái đổi dấu' }
                  ]
                },
                {
                  formulaId: 'pre-eq-quadratic-viet',
                  role: 'prerequisite',
                  whyUsed: 'Giải phương trình bậc hai L^2 - L - 2 = 0 (a - b + c = 1 - (-1) - 2 = 0).',
                  mappings: [
                    { symbolLatex: tex`L_1, L_2`, expressionLatex: tex`-1, \; 2`, note: 'Hai nghiệm đại số' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Phương trình vô tỉ cơ bản $\sqrt{A} = B$ với $B = L > 0$.`,
                whyThisStep: tex`Tìm toàn bộ các ứng viên điểm bất động $L$, rồi dùng điều kiện dấu của dãy để lọc nghiệm.`,
                pitfallToAvoid: tex`Nhận cả hai nghiệm $L = 2$ và $L = -1$ mà không đối chiếu điều kiện $L > 0$.`
              }
            },
            {
              stepIndex: 7,
              title: 'Đối chiếu điều kiện L > 0 để loại nghiệm âm và chốt đáp án',
              actionTag: 'Loại nghiệm ngoại lai',
              latex: tex`\begin{bmatrix} L = 2 \;\; (\text{nhận}) \\ \hlC{L = -1} \;\; (\text{loại vì } L > 0) \end{bmatrix} \implies \hlR{\lim_{n \to \infty} u_n = 2}`,
              transitionLabel: 'So sánh với điều kiện 0 < L ≤ 2',
              explanation: tex`Đối chiếu với điều kiện $0 < L \le 2$ đã xác lập ở bước 4, ta loại nghiệm âm $L = -1$ và nhận nghiệm duy nhất $L = 2$. Vậy giới hạn của dãy căn lồng nhau là $\lim_{n \to \infty} u_n = 2$.`,
              narrationText: 'Bước bảy, đối chiếu hai nghiệm vừa tìm được với điều kiện L dương ở bước bốn, ta loại nghiệm âm L bằng trừ 1 và nhận nghiệm duy nhất L bằng 2. Kết luận giới hạn của dãy số bằng 2.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch1-seq-weierstrass-squeeze',
                  role: 'primary',
                  whyUsed: 'Chốt giá trị giới hạn duy nhất của dãy đơn điệu bị chặn.',
                  mappings: [
                    { symbolLatex: tex`L`, expressionLatex: tex`2`, note: 'Cận trên nhỏ nhất sup(u_n) = 2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dãy toàn các số dương bắt đầu từ $\sqrt{2} \approx 1{,}414$ và tăng dần.`,
                whyThisStep: tex`Một dãy dương và tăng từ $\sqrt{2}$ không bao giờ có thể hội tụ về $-1$, nên phép kiểm tra thực tế loại ngay nghiệm ngoại lai sinh ra do bước bình phương.`,
                pitfallToAvoid: tex`Quên giải thích lý do loại $L = -1$ trong bài tự luận.`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'calc1-ch1-q2-1',
          question: tex`Dùng nguyên lý giới hạn kẹp, giá trị của giới hạn $\lim_{n \to \infty} \sqrt[n]{3^n + 5^n + 7^n}$ bằng bao nhiêu?`,
          options: [
            tex`$15$`,
            tex`$7$`,
            tex`$5$`,
            tex`$+\infty$`
          ],
          correctIndex: 1,
          explanation: tex`Đặt cơ số lớn nhất là $7$: ta có $7^n < 3^n + 5^n + 7^n < 3 \cdot 7^n$. Lấy căn bậc $n$ được $7 < \sqrt[n]{3^n + 5^n + 7^n} < 7\sqrt[n]{3}$. Vì $\lim_{n \to \infty} \sqrt[n]{3} = 3^0 = 1$, hai đầu kẹp cùng tiến về $7$, nên giới hạn bằng $7$.`
        },
        {
          id: 'calc1-ch1-q2-2',
          question: tex`Khẳng định nào sau đây phát biểu **ĐÚNG** Định lý Weierstrass về sự hội tụ của dãy số thực?`,
          options: [
            tex`Mọi dãy số bị chặn đều hội tụ`,
            tex`Mọi dãy số đơn điệu tăng đều hội tụ`,
            tex`Mọi dãy số đơn điệu tăng và bị chặn dưới đều hội tụ`,
            tex`Mọi dãy số đơn điệu tăng và bị chặn trên đều hội tụ tới một giới hạn hữu hạn`
          ],
          correctIndex: 3,
          explanation: tex`Dãy chỉ bị chặn có thể dao động (như $(-1)^n$); dãy tăng luôn bị chặn dưới bởi $u_1$ nhưng có thể tiến ra $+\infty$ (như $u_n = n$). Phải là **tăng + bị chặn trên** (hoặc **giảm + bị chặn dưới**) thì mới chắc chắn hội tụ!`
        }
      ]
    },

    // =========================================================================
    // 3. GIỚI HẠN CƠ SỐ TỰ NHIÊN e: lim (1 + 1/n)^n = e
    // =========================================================================
    {
      id: 'calc1-ch1-euler-number-limit',
      kind: 'main',
      courseId: 'calc1',
      chapterId: 'calc1-ch1-functions-limits',
      order: 3,
      title: 'Giới hạn Cơ số tự nhiên e: lim (1 + 1/n)^n = e & Mở rộng',
      shortTitle: 'Giới hạn cơ số e',
      level: 'co-ban',
      universityTopic: 'Giải tích 1 — Hằng số Euler e và giới hạn dạng chuẩn 1 mũ vô cực',
      formulaLatex: tex`\lim_{n \to \infty} \left(1 + \frac{1}{n}\right)^n = e \approx 2{,}71828\dots, \qquad \lim_{u \to \pm\infty} \left(1 + \frac{1}{u}\right)^u = \lim_{t \to 0} (1 + t)^{\frac{1}{t}} = e`,
      conditionsLatex: tex`\text{Dạng } \left(1 + \frac{1}{u}\right)^u \text{ đòi hỏi } u \to +\infty \text{ hoặc } u \to -\infty; \quad \text{dạng } (1 + t)^{1/t} \text{ đòi hỏi } t \to 0 \; (t \neq 0).`,
      plainLanguage: tex`Nếu bạn gửi ngân hàng $1$ đồng với lãi suất $100\%$/năm và chia năm đó thành $n$ kỳ nhập lãi kép liên tục ($n \to \infty$), số tiền nhận được không tăng ra vô cực mà hội tụ đẹp đẽ về hằng số tự nhiên **$e \approx 2{,}71828$**. Mấu chốt để dùng công thức này là phần cộng thêm sau số $1$ và phần số mũ phải **nghịch đảo chính xác của nhau**: trong ngoặc cộng $\frac{1}{\text{Hộp}}$ thì bên ngoài phải mũ đúng $\text{Hộp}$ (với $\text{Hộp} \to \pm\infty$)!`,
      miniExampleLatex: tex`\lim_{n \to \infty} \left(1 + \frac{3}{n}\right)^n = \lim_{n \to \infty} \left[\left(1 + \frac{1}{n/3}\right)^{n/3}\right]^3 = e^3`,
      miniExampleNote: tex`Trong ngoặc là $1 + \frac{3}{n}$ nên mũ chuẩn phải là $\frac{n}{3}$, bù thêm mũ $3$ ở ngoài cho ra $e^3$.`,
      variants: [
        {
          title: 'Công thức tổng quát với hệ số k chia n',
          latex: tex`\lim_{n \to \infty} \left(1 + \frac{k}{n}\right)^{m n} = e^{k \cdot m} \quad (\forall k, m \in \mathbb{R})`,
          note: tex`Áp dụng cực nhanh cho trắc nghiệm, ví dụ $\lim_{n \to \infty} \left(1 - \frac{2}{n}\right)^{5n} = e^{(-2) \cdot 5} = e^{-10}$.`
        },
        {
          title: 'Dạng biến số tiến về 0 (nghịch đảo biến t = 1/u)',
          latex: tex`\lim_{x \to 0} (1 + k x)^{\frac{m}{x}} = \lim_{x \to 0} \left[(1 + kx)^{\frac{1}{kx}}\right]^{km} = e^{km}`,
          note: tex`Khi lượng cộng thêm sau số $1$ là một vô cùng bé $t(x) \to 0$, số mũ chuẩn phải là $\frac{1}{t(x)}$.`
        }
      ],
      patternRecognition: [
        tex`Dãy số hoặc hàm số có dạng phân thức bậc của tử bằng bậc của mẫu VÀ hệ số cao nhất bằng nhau (như $\frac{2n+3}{2n-1}$ hoặc $\frac{n^2+1}{n^2-2}$), tất cả mũ một biểu thức tiến ra $\infty$.`,
        tex`Thay giới hạn thử thấy cơ số tiến về đúng số $1$ còn số mũ tiến ra $+\infty$ hoặc $-\infty$ (dạng vô định $1^\infty$).`,
        tex`Cần chứng minh sự tồn tại của số $e$: người ta chứng minh dãy $u_n = \left(1 + \frac{1}{n}\right)^n$ đơn điệu tăng và bị chặn trên bởi $3$ nhờ Định lý Weierstrass.`
      ],
      patternKeywords: [
        'so e', 'hang so euler', '(1 + 1/n)^n', 'lai kep', '1 mu vo cuc', '(1 + t)^(1/t)'
      ],
      examTips: [
        tex`Nếu cơ số là phân thức $\frac{A_n}{B_n} \to 1$, đừng quy đồng phức tạp: hãy viết ngay $\frac{A_n}{B_n} = 1 + \frac{A_n - B_n}{B_n}$ (lấy tử trừ mẫu rồi đặt trên mẫu cũ) là tách xong số $1$ trong 2 giây!`,
        tex`Luôn kiểm tra trước xem cơ số có thực sự tiến về $1$ không! Nếu đề gài bẫy $\lim_{n \to \infty} \left(\frac{2n + 3}{3n - 1}\right)^n$, cơ số tiến về $\frac{2}{3} < 1$ (KHÔNG phải vô định $1^\infty$), đáp án bằng $\left(\frac{2}{3}\right)^{+\infty} = 0$ ngay lập tức!`
      ],
      classicMistakes: [
        tex`Thay cơ số bên trong $\lim \left(1 + \frac{1}{n}\right) = 1$ trước rồi mới lấy $1^n = 1$! Sai nghiêm trọng vì không được lấy giới hạn từng phần riêng rẽ trong dạng vô định $1^\infty$.`,
        tex`Quên dấu trừ khi tách: $\left(1 - \frac{1}{n}\right)^n$ có giới hạn là $e^{-1} = \frac{1}{e}$, nhiều bạn nhớ máy móc viết nhầm thành $e$.`
      ],
      prerequisiteIds: [
        'pre-arith-frac-common',
        'pre-pow-basic-rules',
        'pre-log-def-ln',
        'pre-lim-infinity-rules'
      ],
      relatedFormulaIds: [
        'calc1-ch1-seq-weierstrass-squeeze',
        'calc1-ch1-power-indeterminate-forms'
      ],
      workedExamples: [
        {
          id: 'calc1-ch1-ex-euler-1',
          difficulty: 'trung-binh',
          title: 'Biến đổi dãy lũy thừa phân thức về giới hạn chuẩn cơ số e',
          problemStatement: tex`Tính giới hạn của dãy số $I = \lim_{n \to \infty} \left(\frac{2n + 3}{2n - 1}\right)^{3n + 1}$.`,
          problemLatex: tex`I = \lim_{n \to \infty} \left(\frac{2n + 3}{2n - 1}\right)^{3n + 1}`,
          goalSummary: tex`Kiểm tra dạng vô định $1^\infty$, tách số $1$ khỏi phân thức cơ số để đưa về cấu trúc $\left(1 + \frac{1}{u_n}\right)^{u_n}$, rồi tính giới hạn của số mũ bù bên ngoài.`,
          finalAnswerLatex: tex`I = e^6`,
          steps: [
            {
              stepIndex: 1,
              title: 'Kiểm tra giới hạn của cơ số và số mũ để nhận diện dạng 1^∞',
              actionTag: 'Nhận diện dạng vô định',
              latex: tex`\lim_{n \to \infty} \hlT{\frac{2n + 3}{2n - 1}} = \frac{2}{2} = 1, \quad \lim_{n \to \infty} \hlT{(3n + 1)} = +\infty \implies \text{Dạng } \hlA{1^\infty}`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Khi $n \to \infty$, phân thức cơ số có cùng bậc $1$ với tỉ số hệ số đầu là $\frac{2}{2} = 1$, trong khi số mũ $3n + 1 \to +\infty$. Đây chính là dạng vô định $1^\infty$, báo hiệu phải đưa về giới hạn chuẩn cơ số $e$.`,
              narrationText: 'Bước một, kiểm tra nhanh khi n tiến ra vô cực, cơ số 2 n cộng 3 chia 2 n trừ 1 tiến về 2 chia 2 bằng 1, còn số mũ 3 n cộng 1 tiến ra dương vô cực. Đây là dạng vô định 1 mũ vô cực.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-lim-infinity-rules',
                  role: 'prerequisite',
                  whyUsed: 'Nhận diện dạng vô định 1 mũ vô cực trước khi chọn phương pháp khử.',
                  mappings: [
                    { symbolLatex: tex`u_n`, expressionLatex: tex`\frac{2n + 3}{2n - 1} \to 1`, note: 'Cơ số tiến về 1' },
                    { symbolLatex: tex`v_n`, expressionLatex: tex`3n + 1 \to +\infty`, note: 'Số mũ tiến ra vô cực' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Phân thức có tử và mẫu cùng bắt đầu bằng $2n$, mũ bậc nhất $3n + 1$.`,
                whyThisStep: tex`Luôn kiểm tra cơ số có tiến về $1$ hay không trước khi biến đổi, tránh mất công vô ích nếu cơ số tiến về $\frac{2}{3}$ hay $2$.`,
                pitfallToAvoid: tex`Ngộ nhận $1^{+\infty} = 1$ và kết luận luôn đáp án bằng $1$!`
              }
            },
            {
              stepIndex: 2,
              title: 'Tách phần nguyên số 1 ra khỏi phân thức cơ số',
              actionTag: 'Tách phần nguyên 1',
              latex: tex`\frac{2n + 3}{2n - 1} = \frac{\hlT{(2n - 1) + 4}}{2n - 1} = \hlR{1 + \frac{4}{2n - 1}}`,
              transitionLabel: 'Tách tử số 2n + 3 = (2n - 1) + 4',
              explanation: tex`Để xuất hiện số $1$ giống công thức $\left(1 + \frac{1}{u}\right)^u$, ta tách tử số theo mẫu số: $2n + 3 = (2n - 1) + 4$, rồi chia từng cụm cho $(2n - 1)$ được $1 + \frac{4}{2n - 1}$.`,
              narrationText: 'Bước hai, để tạo ra số 1 đứng đầu trong cơ số, ta tách tử số 2 n cộng 3 thành 2 n trừ 1 rồi cộng thêm 4. Chia cho mẫu số 2 n trừ 1, ta thu được 1 cộng với 4 phần 2 n trừ 1.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Tách phân số cùng mẫu (B + r) / B = 1 + r / B.',
                  mappings: [
                    { symbolLatex: tex`B`, expressionLatex: tex`2n - 1`, note: 'Mẫu số giữ nguyên' },
                    { symbolLatex: tex`r`, expressionLatex: tex`4`, note: 'Phần dư sau khi lấy tử trừ mẫu: (2n+3) - (2n-1) = 4' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Công thức chuẩn cơ số $e$ luôn bắt đầu bằng chữ số $1 + \dots$`,
                whyThisStep: tex`Lấy Tử trừ Mẫu: $(2n + 3) - (2n - 1) = 2n + 3 - 2n + 1 = 4$ (chú ý đổi dấu $-(-1) = +1$!).`,
                pitfallToAvoid: tex`Tính nhầm $(2n + 3) - (2n - 1) = 2$ do quên đổi dấu trừ trước ngoặc!`
              }
            },
            {
              stepIndex: 3,
              title: 'Đưa phân số dư về dạng chuẩn 1 chia cho biểu thức u_n',
              actionTag: 'Chuẩn hóa dạng 1/u_n',
              latex: tex`1 + \hlT{\frac{4}{2n - 1}} = 1 + \hlR{\frac{1}{\frac{2n - 1}{4}}}`,
              transitionLabel: 'Đưa tử số 4 xuống mẫu của mẫu',
              explanation: tex`Công thức chuẩn yêu cầu tử số của phần đuôi phải là số $1$: ta viết $\frac{4}{2n - 1} = \frac{1}{(2n - 1)/4}$. Lúc này $u_n = \frac{2n - 1}{4} \to +\infty$ khi $n \to \infty$.`,
              narrationText: 'Bước ba, công thức chuẩn đòi hỏi tử số của phân số cộng thêm phải là số 1, nên ta đẩy số 4 xuống dưới mẫu của mẫu, viết thành 1 cộng với 1 chia cho cụm 2 n trừ 1 tất cả phần 4.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-muldiv',
                  role: 'prerequisite',
                  whyUsed: 'Quy tắc chia cho một phân số bằng nhân nghịch đảo: 1 / ((2n-1)/4) = 4 / (2n-1).',
                  mappings: [
                    { symbolLatex: tex`\frac{a}{b}`, expressionLatex: tex`\frac{4}{2n - 1}`, note: 'Phân số ban đầu' },
                    { symbolLatex: tex`\frac{1}{b/a}`, expressionLatex: tex`\frac{1}{(2n - 1)/4}`, note: 'Dạng tử số bằng 1' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tử số của phân số nhỏ đang là $4$ chứ chưa phải $1$.`,
                whyThisStep: tex`Viết rõ $u_n = \frac{2n - 1}{4}$ giúp bạn nhìn thấy chính xác số mũ cần bù ở bước tiếp theo mà không bao giờ bị lộn ngược!`,
                pitfallToAvoid: tex`Đẩy nhầm $4$ thành nhân ở mẫu $\frac{1}{4(2n - 1)}$.`
              }
            },
            {
              stepIndex: 4,
              title: 'Thêm bớt nhân chia trên số mũ để khớp với mẫu số u_n',
              actionTag: 'Bù trừ số mũ chuẩn',
              latex: tex`I = \lim_{n \to \infty} \left[\left(1 + \frac{1}{\hlA{\frac{2n - 1}{4}}}\right)^{\hlA{\frac{2n - 1}{4}}}\right]^{\hlR{\frac{4}{2n - 1}} \cdot (3n + 1)}`,
              transitionLabel: 'Nhân và chia số mũ với (2n - 1)/4',
              explanation: tex`Ta cần số mũ bên trong ngoặc vuông khớp y hệt mẫu số $u_n = \frac{2n - 1}{4}$. Để giá trị lũy thừa không đổi, bên ngoài ngoặc vuông ta nhân trả nghịch đảo $\frac{4}{2n - 1}$ với số mũ cũ $(3n + 1)$ theo quy tắc $(A^p)^q = A^{p \cdot q}$.`,
              narrationText: 'Bước bốn, ta ép số mũ bên trong ngoặc vuông thành đúng 2 n trừ 1 phần 4 để khớp với mẫu số. Nhằm giữ nguyên giá trị đề bài, bên ngoài ngoặc vuông ta nhân bù nghịch đảo là 4 phần 2 n trừ 1 với số mũ ban đầu 3 n cộng 1.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch1-euler-number-limit',
                  role: 'primary',
                  whyUsed: 'Tạo đúng cụm chuẩn (1 + 1/u_n)^{u_n} tiến về hằng số e.',
                  mappings: [
                    { symbolLatex: tex`u`, expressionLatex: tex`\frac{2n - 1}{4}`, note: 'Biểu thức u_n -> +infinity' }
                  ]
                },
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: 'Quy tắc lũy thừa của lũy thừa (a^p)^q = a^{p*q}.',
                  mappings: [
                    { symbolLatex: tex`p`, expressionLatex: tex`\frac{2n - 1}{4}`, note: 'Số mũ chuẩn tạo số e' },
                    { symbolLatex: tex`q`, expressionLatex: tex`\frac{4}{2n - 1}(3n + 1)`, note: 'Số mũ bù bên ngoài sao cho p * q = 3n + 1' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Trong ngoặc có $\frac{1}{\text{Hộp}}$ với $\text{Hộp} = \frac{2n-1}{4}$.`,
                whyThisStep: tex`Cụm $\left[\left(1 + \frac{1}{\text{Hộp}}\right)^{\text{Hộp}}\right]$ đã bị "khóa mục tiêu" về số $e$, mọi việc còn lại chỉ dồn vào số mũ bên ngoài!`,
                pitfallToAvoid: tex`Nhân bù ở ngoài bị thiếu nghịch đảo (nhân nhầm $\frac{2n-1}{4}$ một lần nữa thay vì $\frac{4}{2n-1}$).`
              }
            },
            {
              stepIndex: 5,
              title: 'Nhân phân phối thu gọn biểu thức ở số mũ ngoài',
              actionTag: 'Thu gọn mũ ngoài',
              latex: tex`\frac{4}{2n - 1} \cdot (3n + 1) = \hlR{\frac{12n + 4}{2n - 1}}`,
              transitionLabel: 'Nhân 4 vào (3n + 1) trên tử số',
              explanation: tex`Nhân phân phối $4(3n + 1) = 12n + 4$, số mũ bên ngoài ngoặc vuông gọn lại thành phân thức bậc nhất $\frac{12n + 4}{2n - 1}$.`,
              narrationText: 'Bước năm, nhân phân phối số 4 vào 3 n cộng 1 ở số mũ bên ngoài, ta thu gọn mũ ngoài thành phân thức 12 n cộng 4 chia cho 2 n trừ 1.',
              durationMs: 3600,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Nhân phân phối 4(3n + 1) = 12n + 4.',
                  mappings: [
                    { symbolLatex: tex`a(b + c)`, expressionLatex: tex`4(3n + 1) = 12n + 4`, note: 'Tử số của số mũ ngoài' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tích của một phân thức với một nhị thức ở số mũ.`,
                whyThisStep: tex`Đưa số mũ ngoài về một phân thức hữu tỉ chuẩn để tính giới hạn dễ dàng.`,
                pitfallToAvoid: tex`Nhân $4 \cdot 3n = 12n$ nhưng quên nhân $4 \cdot 1 = 4$.`
              }
            },
            {
              stepIndex: 6,
              title: 'Tính giới hạn của số mũ bên ngoài khi n tiến ra vô cực',
              actionTag: 'Tính giới hạn số mũ',
              latex: tex`\lim_{n \to \infty} \frac{\hlT{12n + 4}}{\hlT{2n - 1}} = \lim_{n \to \infty} \frac{12 + \hlC{\frac{4}{n}}}{2 - \hlC{\frac{1}{n}}} = \frac{12}{2} = \hlR{6}`,
              transitionLabel: 'Chia cả tử và mẫu của mũ cho n',
              explanation: tex`Chia cả tử và mẫu của số mũ $\frac{12n + 4}{2n - 1}$ cho bậc cao nhất là $n$. Vì $\frac{4}{n} \to 0$ và $\frac{1}{n} \to 0$ khi $n \to \infty$, giới hạn của số mũ bằng $\frac{12}{2} = 6$.`,
              narrationText: 'Bước sáu, ta tính riêng giới hạn của số mũ bên ngoài. Chia cả tử và mẫu cho n, các phần 4 chia n và 1 chia n đều tiến về 0, ta còn lại 12 chia 2 bằng 6.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-lim-infinity-rules',
                  role: 'prerequisite',
                  whyUsed: 'Tính giới hạn phân thức hữu tỉ cùng bậc 1 bằng cách chia tử và mẫu cho n.',
                  mappings: [
                    { symbolLatex: tex`\frac{4}{n}, \frac{1}{n}`, expressionLatex: tex`0`, note: 'Các số hạng tiến về 0 khi n -> infinity' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Phân thức bậc $1$ chia bậc $1$ khi $n \to \infty$.`,
                whyThisStep: tex`Số mũ tiến về hằng số hữu hạn $6$, còn cơ số trong ngoặc vuông tiến về hằng số dương $e > 0$ — không còn dạng vô định nữa!`,
                pitfallToAvoid: tex`Quên chữ $e$ mà ghi đáp án cuối cùng của bài toán là $6$ (rất nhiều sinh viên tính xong mũ bằng $6$ rồi mừng quá khoanh luôn đáp án $6$!).`
              }
            },
            {
              stepIndex: 7,
              title: 'Kết hợp giới hạn cơ số e và giới hạn số mũ để chốt kết quả',
              actionTag: 'Kết luận giới hạn',
              latex: tex`\begin{cases} \lim_{n \to \infty} \left(1 + \frac{1}{\frac{2n - 1}{4}}\right)^{\frac{2n - 1}{4}} = \hlA{e} \\ \lim_{n \to \infty} \frac{12n + 4}{2n - 1} = \hlA{6} \end{cases} \implies \hlR{I = e^6}`,
              transitionLabel: 'Ghép cơ số → e và số mũ → 6',
              explanation: tex`Do biểu thức trong ngoặc vuông có dạng $\left(1 + \frac{1}{u_n}\right)^{u_n}$ với $u_n = \frac{2n - 1}{4} \to +\infty$ nên hội tụ về $e$, còn số mũ ngoài hội tụ về $6$. Vậy giới hạn cần tìm là $I = e^6$.`,
              narrationText: 'Bước bảy, ghép hai kết quả lại: cụm trong ngoặc vuông tiến về cơ số tự nhiên e, còn số mũ bên ngoài tiến về 6. Vậy giới hạn cuối cùng của dãy số là I bằng e mũ 6.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch1-euler-number-limit',
                  role: 'primary',
                  whyUsed: 'Áp dụng lim (1 + 1/u)^u = e với u = (2n - 1)/4 -> +infinity.',
                  mappings: [
                    { symbolLatex: tex`\left(1 + \frac{1}{u}\right)^u`, expressionLatex: tex`e`, note: 'Giới hạn cơ số chuẩn' },
                    { symbolLatex: tex`I`, expressionLatex: tex`e^6`, note: 'Kết quả lũy thừa cuối cùng' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cơ số tiến tới hằng số dương $e \neq 1$, số mũ tiến tới hằng số hữu hạn $6$.`,
                whyThisStep: tex`Khi đã thoát khỏi dạng vô định $1^\infty$ (vì $e \approx 2{,}718 \neq 1$), phép lấy giới hạn lũy thừa $A_n^{B_n} \to A^B$ hoàn toàn hợp lệ.`,
                pitfallToAvoid: tex`Viết nhầm đáp án là $6$ hoặc $6e$ thay vì $e^6$.`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'calc1-ch1-q3-1',
          question: tex`Giá trị của giới hạn $\lim_{n \to \infty} \left(1 - \frac{3}{n}\right)^{2n}$ bằng bao nhiêu?`,
          options: [
            tex`$e^6$`,
            tex`$e^{-6}$`,
            tex`$e^{-3/2}$`,
            tex`$1$`
          ],
          correctIndex: 1,
          explanation: tex`Ta viết $\left(1 + \frac{1}{-n/3}\right)^{2n} = \left[\left(1 + \frac{1}{-n/3}\right)^{-n/3}\right]^{(-3/n) \cdot 2n} = \left[\dots\right]^{-6} \to e^{-6}$.`
        },
        {
          id: 'calc1-ch1-q3-2',
          question: tex`Hãy cẩn thận bẫy nhận diện! Giá trị của giới hạn $\lim_{n \to \infty} \left(\frac{n + 5}{2n + 1}\right)^n$ bằng bao nhiêu?`,
          options: [
            tex`$e^4$`,
            tex`$e^2$`,
            tex`$0$`,
            tex`$+\infty$`
          ],
          correctIndex: 2,
          explanation: tex`Cơ số $\frac{n + 5}{2n + 1} \to \frac{1}{2} \neq 1$! Đây **KHÔNG PHẢI** dạng vô định $1^\infty$. Vì cơ số tiến về $\frac{1}{2} \in (0, 1)$ và số mũ $n \to +\infty$, nên $\left(\frac{1}{2}\right)^{+\infty} = 0$ ngay lập tức!`
        }
      ]
    },

    // =========================================================================
    // 4. GIỚI HẠN MỘT BÊN & KHỬ 4 DẠNG VÔ ĐỊNH ĐẠI SỐ 0/0, ∞/∞, ∞ - ∞, 0·∞
    // =========================================================================
    {
      id: 'calc1-ch1-algebraic-indeterminate-forms',
      kind: 'main',
      courseId: 'calc1',
      chapterId: 'calc1-ch1-functions-limits',
      order: 4,
      title: 'Giới hạn Một bên & Kỹ thuật Khử 4 Dạng Vô định Đại số 0/0, ∞/∞, ∞ − ∞, 0·∞',
      shortTitle: 'Giới hạn 1 bên & 4 vô định đại số',
      level: 'co-ban',
      universityTopic: 'Giải tích 1 — Giới hạn hàm số và các phép biến đổi đại số khử vô định',
      formulaLatex: tex`\lim_{x \to x_0} f(x) = L \iff \lim_{x \to x_0^-} f(x) = \lim_{x \to x_0^+} f(x) = L; \qquad \text{4 dạng đại số: } \frac{0}{0}, \;\frac{\infty}{\infty}, \;\infty - \infty, \;0 \cdot \infty`,
      conditionsLatex: tex`x \to x_0^- \text{ nghĩa là } x < x_0; \quad x \to x_0^+ \text{ nghĩa là } x > x_0; \quad \text{khi } x \to -\infty \text{ luôn nhớ } \sqrt{x^2} = |x| = -x.`,
      plainLanguage: tex`**Giới hạn hai bên** chỉ tồn tại khi người đi từ bên trái tới $x_0$ và người đi từ bên phải tới $x_0$ gặp nhau ở cùng một độ cao $L$. Còn 4 dạng vô định đại số là những "cuộc kéo co chưa ngã ngũ": muốn biết bên nào thắng ở $\frac{0}{0}$ ta phân tích nhân tử hoặc nhân liên hợp để gạch bỏ thủ phạm gây $0$; ở $\frac{\infty}{\infty}$ ta rút lũy thừa to nhất ra đọ sức; ở $\infty - \infty$ ta quy đồng hoặc nhân liên hợp; còn ở $0 \cdot \infty$ ta đẩy một thừa số xuống mẫu để quy về $\frac{0}{0}$ hoặc $\frac{\infty}{\infty}$.`,
      miniExampleLatex: tex`\lim_{x \to 2} \frac{x^2 - 4}{x - 2} = \lim_{x \to 2} \frac{(x - 2)(x + 2)}{x - 2} = \lim_{x \to 2} (x + 2) = 4`,
      miniExampleNote: tex`Vì $x \to 2$ nghĩa là $x \neq 2$, nhân tử $(x - 2) \neq 0$ được phép rút gọn hợp pháp, phá tan dạng $\frac{0}{0}$.`,
      variants: [
        {
          title: 'Bẫy dấu giá trị tuyệt đối tại giới hạn một bên và tại -∞',
          latex: tex`\lim_{x \to 0^-} \frac{|x|}{x} = -1 \neq \lim_{x \to 0^+} \frac{|x|}{x} = +1; \qquad x \to -\infty \implies \sqrt{A x^2 + \dots} = |x|\sqrt{A + \dots} = -x\sqrt{A + \dots}`,
          note: tex`Bất cứ khi nào thấy $|u(x)|$, $e^{1/x}$, $\arctan(1/x)$ hoặc hàm rẽ nhánh, BẮT BUỘC phải tách xét giới hạn trái và giới hạn phải riêng biệt!`
        },
        {
          title: 'Khử căn lệch bậc (căn bậc 2 trừ căn bậc 3) trong dạng 0/0',
          latex: tex`\frac{\sqrt{u} - \sqrt[3]{v}}{x - x_0} = \frac{(\sqrt{u} - c) - (\sqrt[3]{v} - c)}{x - x_0} \quad (\text{với } c = \sqrt{u(x_0)} = \sqrt[3]{v(x_0)})`,
          note: tex`Tuyệt đối không nhân liên hợp trực tiếp $(\sqrt{u} + \sqrt[3]{v})$ vì bình phương không mất căn bậc 3! Hãy thêm bớt hằng số trung gian $c$ để tách thành 2 giới hạn riêng.`
        },
        {
          title: 'Quy đổi dạng 0 · ∞ về dạng 0/0 hoặc ∞/∞',
          latex: tex`f(x) \cdot g(x) = \frac{f(x)}{1 / g(x)} \; \left(\text{dạng } \frac{0}{0}\right) = \frac{g(x)}{1 / f(x)} \; \left(\text{dạng } \frac{\infty}{\infty}\right)`,
          note: tex`Mẹo chọn chiều đẩy xuống mẫu (đặc biệt để dùng L'Hôpital): luôn ưu tiên giữ $\ln x, \arcsin x, \arctan x$ ở trên tử và đẩy lũy thừa $x^\alpha$ xuống mẫu!`
        }
      ],
      patternRecognition: [
        tex`Phân thức đa thức trên đa thức $\frac{P(x)}{Q(x)}$ có dạng $\frac{0}{0}$ khi $x \to x_0$: dùng lược đồ Horner tách nhân tử $(x - x_0)$ ở cả tử và mẫu.`,
        tex`Hiệu chứa căn thức $\sqrt{a x^2 + b x + c} \pm k x$ khi $x \to \pm\infty$: kiểm tra xem có phải dạng $(+\infty) - (+\infty)$ hay không; nếu đúng dạng $\infty - \infty$ thì PHẢI nhân lượng liên hợp, nếu là $(+\infty) + (+\infty)$ thì ra $+\infty$ luôn không cần liên hợp!`,
        tex`Biểu thức có $|x - x_0|$ hoặc mũ $\frac{1}{x - x_0}$ khi $x \to x_0$: tách ngay hai giới hạn một bên $x \to x_0^+$ và $x \to x_0^-$.`
      ],
      patternKeywords: [
        'gioi han mot ben', '0/0', 'vo cuc chia vo cuc', 'vo cuc tru vo cuc', '0 nhan vo cuc', 'nhan lien hop', 'can x binh bang tri tuyet doi'
      ],
      examTips: [
        tex`Trước khi nhân liên hợp cho $\lim_{x \to -\infty} (\sqrt{x^2 + 3x} - x)$, hãy dừng 3 giây kiểm tra dấu: khi $x \to -\infty$, $\sqrt{x^2+3x} \to +\infty$ và $-x \to +\infty$, cộng lại là $+\infty + \infty = +\infty$ (KHÔNG PHẢI vô định!). Nếu cắm đầu nhân liên hợp ở bài này mẫu số sẽ thành $0$ cực kỳ rắc rối.`,
        tex`Với dạng $\frac{0}{0}$ của đa thức bậc $3, 4$, dùng lược đồ Horner ("đầu rơi, nhân ngang cộng chéo") chia cho $(x - x_0)$ chỉ mất 10 giây, không bao giờ sai dấu.`
      ],
      classicMistakes: [
        tex`Rút $x^2$ ra khỏi căn bậc hai khi $x \to -\infty$ mà viết $\sqrt{x^2(1 + \dots)} = x\sqrt{1 + \dots}$ (quên dấu trừ của $|x| = -x$). Đây là lỗi đánh trượt điểm giới hạn số 1 mọi thời đại!`,
        tex`Thấy $\lim_{x \to -\infty} (\sqrt{x^2 - 4x + 1} + x)$, rút thẳng $x$ ra thành $\lim_{x \to -\infty} x(-\sqrt{1 - 4/x + 1/x^2} + 1) = (-\infty) \cdot 0$ rồi phán bừa bằng $0$! Dạng $\infty \cdot 0$ là vô định, bắt buộc phải nhân liên hợp (đáp án đúng là $2$).`
      ],
      prerequisiteIds: [
        'pre-alg-abs-value',
        'pre-id-diff-squares',
        'pre-rad-nth-rules',
        'pre-rad-conjugate',
        'pre-poly-horner-division',
        'pre-lim-infinity-rules'
      ],
      relatedFormulaIds: [
        'calc1-ch1-infinitesimals-hierarchy',
        'calc1-ch1-lhopital-taylor-limits',
        'calc1-ch2-point-continuity-piecewise'
      ],
      workedExamples: [
        {
          id: 'calc1-ch1-ex-alg-1',
          difficulty: 'trung-binh',
          title: 'Khử dạng vô định ∞ − ∞ tại âm vô cực (chống bẫy √x² = |x| = −x)',
          problemStatement: tex`Tính giới hạn hàm số $I = \lim_{x \to -\infty} \left(\sqrt{x^2 - 4x + 1} + x\right)$.`,
          problemLatex: tex`I = \lim_{x \to -\infty} \left(\sqrt{x^2 - 4x + 1} + x\right)`,
          goalSummary: tex`Xác nhận đây thực sự là dạng $(+\infty) + (-\infty) = \infty - \infty$, nhân lượng liên hợp để chuyển về dạng $\frac{\infty}{\infty}$, sau đó đưa $x^2$ ra khỏi căn với quy tắc sống còn $\sqrt{x^2} = |x| = -x$ khi $x < 0$.`,
          finalAnswerLatex: tex`I = 2`,
          steps: [
            {
              stepIndex: 1,
              title: 'Kiểm tra dấu khi x → −∞ để nhận diện đúng dạng vô định ∞ − ∞',
              actionTag: 'Nhận diện dạng ∞ − ∞',
              latex: tex`x \to -\infty \implies \begin{cases} \hlT{\sqrt{x^2 - 4x + 1}} \to +\infty \\ \hlT{x} \to -\infty \end{cases} \implies \text{Dạng } (+\infty) + (-\infty) \equiv \hlA{\infty - \infty}`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Dù giữa hai số hạng là dấu cộng $+$, nhưng vì $x \to -\infty$ nên hạng tử thứ hai mang giá trị âm vô cực $-\infty$, còn căn bậc hai luôn dương tiến ra $+\infty$ (và bậc cao nhất $\sqrt{x^2} = -x$ đối đầu trực tiếp với $+x$). Đây đích thực là dạng vô định $\infty - \infty$!`,
              narrationText: 'Bước một, kiểm tra thật kỹ dấu khi x tiến ra âm vô cực: phần căn bậc hai tiến ra dương vô cực, trong khi cộng x lại tiến ra âm vô cực. Tổng của dương vô cực và âm vô cực có cùng bậc chính là dạng vô định vô cực trừ vô cực.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-lim-infinity-rules',
                  role: 'prerequisite',
                  whyUsed: 'Phân biệt tổng hai vô cực trái dấu (+infinity) + (-infinity) là dạng vô định với tổng cùng dấu.',
                  mappings: [
                    { symbolLatex: tex`+\infty - \infty`, expressionLatex: tex`\sqrt{x^2 - 4x + 1} + x`, note: 'Hai số hạng bậc 1 triệt tiêu nhau khi x -> -infinity' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Có dấu $+$ trước $x$ nhưng $x \to -\infty$!`,
                whyThisStep: tex`Nếu không kiểm tra dấu, thấy dấu $+$ dễ tưởng nhầm là $+\infty + \infty = +\infty$ rồi bỏ qua bước nhân liên hợp.`,
                pitfallToAvoid: tex`Rút nhân tử chung $x$ trực tiếp mà không liên hợp sẽ rơi vào bẫy $(-\infty) \cdot 0$ không tính được.`
              }
            },
            {
              stepIndex: 2,
              title: 'Nhân và chia biểu thức với lượng liên hợp bậc hai',
              actionTag: 'Nhân chia lượng liên hợp',
              latex: tex`I = \lim_{x \to -\infty} \frac{\left(\sqrt{x^2 - 4x + 1} + x\right)\hlA{\left(\sqrt{x^2 - 4x + 1} - x\right)}}{\hlA{\sqrt{x^2 - 4x + 1} - x}}`,
              transitionLabel: 'Nhân và chia với (√(x² - 4x + 1) - x)',
              explanation: tex`Khi $x \to -\infty$ ($x < 0$), ta có $-x > 0$ và $\sqrt{x^2 - 4x + 1} > 0$, nên lượng liên hợp $\sqrt{x^2 - 4x + 1} - x > 0$ luôn dương và tiến ra $+\infty + \infty = +\infty$ (tuyệt đối khác $0$). Phép nhân chia này hoàn toàn hợp lệ.`,
              narrationText: 'Bước hai, ta nhân và chia toàn bộ biểu thức với lượng liên hợp là căn bậc hai của x bình trừ 4 x cộng 1 rồi trừ đi x. Khi x âm thì trừ x là số dương nên mẫu số mới chắc chắn dương và khác 0.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-rad-conjugate',
                  role: 'prerequisite',
                  whyUsed: 'Dùng lượng liên hợp (A + B)(A - B) để khử hiệu hai hạng tử bậc nhất triệt tiêu.',
                  mappings: [
                    { symbolLatex: tex`A`, expressionLatex: tex`\sqrt{x^2 - 4x + 1}`, note: 'Số hạng căn thức' },
                    { symbolLatex: tex`B`, expressionLatex: tex`x`, note: 'Số hạng nhị thức' }
                  ]
                },
                {
                  formulaId: 'calc1-ch1-algebraic-indeterminate-forms',
                  role: 'primary',
                  whyUsed: 'Chuyển dạng vô định vô cực trừ vô cực về dạng phân thức vô cực chia vô cực.',
                  mappings: [
                    { symbolLatex: tex`\infty - \infty`, expressionLatex: tex`\frac{A^2 - B^2}{A - B}`, note: 'Chiến thuật trục căn ở tử' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dạng $\sqrt{U} + V$ bị triệt tiêu bậc cao nhất.`,
                whyThisStep: tex`Nhân liên hợp đẩy dấu đối đầu thành dấu cùng chiều ở dưới mẫu (vì $\sqrt{\dots} \to +\infty$ và $-x \to +\infty$, cộng lại không còn triệt tiêu nữa!).`,
                pitfallToAvoid: tex`Viết nhầm dấu lượng liên hợp dưới mẫu thành dấu $+$ giống tử số ban đầu.`
              }
            },
            {
              stepIndex: 3,
              title: 'Khai triển hiệu hai bình phương trên tử số để phá căn',
              actionTag: 'Hiệu hai bình phương',
              latex: tex`I = \lim_{x \to -\infty} \frac{\hlR{(x^2 - 4x + 1) - x^2}}{\sqrt{x^2 - 4x + 1} - x}`,
              transitionLabel: 'Áp dụng (A + B)(A - B) = A² - B²',
              explanation: tex`Áp dụng hằng đẳng thức $(A + B)(A - B) = A^2 - B^2$ trên tử số: bình phương của $\sqrt{x^2 - 4x + 1}$ làm mất dấu căn còn $x^2 - 4x + 1$, trừ đi $B^2 = x^2$.`,
              narrationText: 'Bước ba, khai triển hằng đẳng thức hiệu hai bình phương trên tử số, bình phương mất dấu căn cho ta x bình trừ 4 x cộng 1, rồi trừ đi x bình phương.',
              durationMs: 3900,
              formulaRefs: [
                {
                  formulaId: 'pre-id-diff-squares',
                  role: 'prerequisite',
                  whyUsed: 'Áp dụng (A + B)(A - B) = A^2 - B^2 trên tử số.',
                  mappings: [
                    { symbolLatex: tex`A^2`, expressionLatex: tex`x^2 - 4x + 1`, note: 'Bình phương căn bậc hai' },
                    { symbolLatex: tex`B^2`, expressionLatex: tex`x^2`, note: 'Bình phương của x' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tích hai ngoặc liên hợp trên tử số.`,
                whyThisStep: tex`Phá dấu căn trên tử để hai lượng $x^2$ triệt tiêu nhau, lộ ra phần bậc nhất $-4x$ quyết định giá trị giới hạn.`,
                pitfallToAvoid: tex`Phá căn nhưng làm sai dấu của $-4x + 1$.`
              }
            },
            {
              stepIndex: 4,
              title: 'Triệt tiêu x² trên tử số, chuyển bài toán về dạng ∞/∞',
              actionTag: 'Triệt tiêu bậc hai',
              latex: tex`I = \lim_{x \to -\infty} \frac{\hlC{x^2} - 4x + 1 - \hlC{x^2}}{\sqrt{x^2 - 4x + 1} - x} = \lim_{x \to -\infty} \frac{\hlR{-4x + 1}}{\sqrt{x^2 - 4x + 1} - x}`,
              transitionLabel: 'Rút gọn x² - x² = 0 trên tử',
              explanation: tex`Hai hạng tử bậc hai $x^2$ và $-x^2$ triệt tiêu nhau. Tử số còn $-4x + 1 \to +\infty$, mẫu số tiến ra $+\infty$, bài toán chính thức chuyển sang dạng chuẩn $\frac{\infty}{\infty}$ cùng bậc $1$.`,
              narrationText: 'Bước bốn, triệt tiêu x bình trừ x bình trên tử số, tử số chỉ còn lại trừ 4 x cộng 1. Lúc này cả tử và mẫu đều tiến ra dương vô cực, bài toán đã chuyển sang dạng quen thuộc vô cực chia vô cực.',
              durationMs: 4100,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch1-algebraic-indeterminate-forms',
                  role: 'primary',
                  whyUsed: 'Đã quy dạng vô cực trừ vô cực về dạng vô cực chia vô cực cùng bậc 1.',
                  mappings: [
                    { symbolLatex: tex`\frac{\infty}{\infty}`, expressionLatex: tex`\frac{-4x + 1}{\sqrt{x^2 - 4x + 1} - x}`, note: 'Tử bậc 1, mẫu bậc 1' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tử số có bậc cao nhất là $x^1$, dưới mẫu có $\sqrt{x^2} \sim |x|$ cũng là bậc $1$.`,
                whyThisStep: tex`Chuẩn bị đặt nhân tử bậc cao nhất ở cả tử và mẫu để rút gọn.`,
                pitfallToAvoid: tex`Chia tắt ngay trong đầu không đặt $|x|$ sẽ dính ngay bẫy dấu âm!`
              }
            },
            {
              stepIndex: 5,
              title: 'Đặt x² ra ngoài căn bậc hai ở mẫu số dưới dạng |x|',
              actionTag: 'Đưa thừa số ra ngoài căn',
              latex: tex`\sqrt{\hlT{x^2 - 4x + 1}} = \sqrt{x^2\left(1 - \frac{4}{x} + \frac{1}{x^2}\right)} = \hlR{|x|}\sqrt{1 - \frac{4}{x} + \frac{1}{x^2}}`,
              transitionLabel: 'Áp dụng √(x² · M) = |x| · √M',
              explanation: tex`Với $x \neq 0$, ta đặt $x^2$ làm nhân tử chung bên trong dấu căn bậc hai, rồi đưa $x^2$ ra khỏi dấu căn theo hằng đẳng thức bắt buộc $\sqrt{x^2} = |x|$.`,
              narrationText: 'Bước năm, đặt x bình phương làm nhân tử chung bên trong dấu căn ở mẫu số. Khi đưa x bình phương ra ngoài căn bậc hai, ta bắt buộc phải viết là giá trị tuyệt đối của x nhân với căn của 1 trừ 4 phần x cộng 1 phần x bình.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-rad-nth-rules',
                  role: 'prerequisite',
                  whyUsed: 'Hằng đẳng thức sống còn: căn bậc hai của x^2 luôn bằng |x| với mọi số thực x.',
                  mappings: [
                    { symbolLatex: tex`\sqrt{A^2 \cdot B}`, expressionLatex: tex`|x|\sqrt{1 - \frac{4}{x} + \frac{1}{x^2}}`, note: 'Phải giữ dấu trị tuyệt đối trước khi xét dấu x' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đưa $x^2$ ra ngoài dấu căn bậc chẵn $\sqrt{\dots}$ khi $x$ mang giá trị âm!`,
                whyThisStep: tex`Viết bước trung gian $|x|$ là chiếc phao cứu sinh đảm bảo bạn không bao giờ mất dấu trừ ở bước kế tiếp.`,
                pitfallToAvoid: tex`Viết thẳng $\sqrt{x^2(\dots)} = x\sqrt{\dots}$ khi $x < 0$ (vế trái dương mà vế phải âm — vô lý!).`
              }
            },
            {
              stepIndex: 6,
              title: 'Phá trị tuyệt đối |x| = −x (vì x → −∞) và đặt nhân tử chung x ở mẫu',
              actionTag: 'Phá trị tuyệt đối khi x < 0',
              latex: tex`x < 0 \implies \hlT{|x|} = \hlM{-x} \implies \text{Mẫu} = \hlM{-x}\sqrt{1 - \frac{4}{x} + \frac{1}{x^2}} - x = \hlR{x\left(-\sqrt{1 - \frac{4}{x} + \frac{1}{x^2}} - 1\right)}`,
              transitionLabel: 'Thay |x| = -x (do x → -∞) và rút x ra ngoài',
              explanation: tex`Vì $x \to -\infty$ nên ta chỉ xét lân cận $x < 0$, khi đó theo định nghĩa trị tuyệt đối $|x| = -x$. Thay vào mẫu số và đặt $x$ làm nhân tử chung, bên trong ngoặc là $-\sqrt{1 - \frac{4}{x} + \frac{1}{x^2}} - 1$.`,
              narrationText: 'Bước sáu, vì x tiến ra âm vô cực nên x nhỏ hơn 0, do đó giá trị tuyệt đối của x bằng trừ x. Thay trừ x vào mẫu số và đặt x ra làm nhân tử chung, bên trong ngoặc của mẫu số là trừ căn của 1 trừ 4 phần x cộng 1 phần x bình, rồi trừ tiếp cho 1.',
              durationMs: 4900,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-abs-value',
                  role: 'prerequisite',
                  whyUsed: 'Định nghĩa giá trị tuyệt đối: khi x < 0 thì |x| = -x.',
                  mappings: [
                    { symbolLatex: tex`|A|`, expressionLatex: tex`|x| = -x`, note: 'Do x -> -infinity nên x âm' }
                  ]
                },
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Đặt nhân tử chung x ra khỏi hai số hạng ở mẫu số.',
                  mappings: [
                    { symbolLatex: tex`x \cdot P + x \cdot Q`, expressionLatex: tex`x\left(-\sqrt{\dots} - 1\right)`, note: 'Cả hai hạng tử trong ngoặc đều mang dấu trừ' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dấu trừ xuất hiện trước dấu căn: $-\sqrt{1 - \dots} - 1$.`,
                whyThisStep: tex`Nhờ dấu trừ này mà hai số $-1$ và $-1$ trong ngoặc ở mẫu cộng gộp thành $-2 \neq 0$! Nếu quên đổi dấu $|x|=-x$, mẫu sẽ thành $+1 - 1 = 0$ báo động đỏ ngay lập tức!`,
                pitfallToAvoid: tex`Khi đặt $+x$ ra ngoài từ $-x\sqrt{\dots} - x$, viết nhầm dấu trong ngoặc thành $-\sqrt{\dots} + 1$.`
              }
            },
            {
              stepIndex: 7,
              title: 'Đặt x trên tử số và triệt tiêu thừa số chung x ≠ 0',
              actionTag: 'Rút gọn nhân tử x',
              latex: tex`I = \lim_{x \to -\infty} \frac{\hlC{x}\left(-4 + \frac{1}{x}\right)}{\hlC{x}\left(-\sqrt{1 - \frac{4}{x} + \frac{1}{x^2}} - 1\right)} = \lim_{x \to -\infty} \hlR{\frac{-4 + \frac{1}{x}}{-\sqrt{1 - \frac{4}{x} + \frac{1}{x^2}} - 1}}`,
              transitionLabel: 'Đặt x trên tử và giản ước x ở cả tử và mẫu',
              explanation: tex`Đặt $x$ làm nhân tử chung trên tử số $-4x + 1 = x\left(-4 + \frac{1}{x}\right)$, sau đó triệt tiêu thừa số $x \neq 0$ ở cả tử và mẫu. Dạng vô định $\frac{\infty}{\infty}$ đã bị khử hoàn toàn!`,
              narrationText: 'Bước bảy, đặt x ra ngoài tử số thành x nhân mở ngoặc trừ 4 cộng 1 phần x đóng ngoặc, rồi giản ước thừa số x khác 0 ở cả tử số và mẫu số.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch1-algebraic-indeterminate-forms',
                  role: 'primary',
                  whyUsed: 'Khử hoàn toàn nhân tử gây vô cực x ở tử và mẫu.',
                  mappings: [
                    { symbolLatex: tex`\frac{x \cdot A(x)}{x \cdot B(x)}`, expressionLatex: tex`\frac{-4 + 1/x}{-\sqrt{1 - 4/x + 1/x^2} - 1}`, note: 'Giản ước hợp lệ vì x -> -infinity nên x != 0' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mọi lượng còn biến $x$ đều đã nằm ở dạng phân số $\frac{c}{x^k}$.`,
                whyThisStep: tex`Khi mọi biến $x$ đã bị đẩy xuống mẫu của các phân số con $\frac{1}{x}, \frac{4}{x}, \frac{1}{x^2}$, chúng sẽ tự biến thành $0$ khi $x \to -\infty$.`,
                pitfallToAvoid: tex`Quên chia số $+1$ trên tử cho $x$ (viết nhầm tử là $x(-4 + 1)$).`
              }
            },
            {
              stepIndex: 8,
              title: 'Cho các phân số 1/x và 1/x² tiến về 0 để tính kết quả cuối cùng',
              actionTag: 'Thay giới hạn 1/x → 0',
              latex: tex`I = \frac{-4 + \hlC{0}}{-\sqrt{1 - \hlC{0} + \hlC{0}} - 1} = \frac{-4}{-1 - 1} = \frac{-4}{-2} = \hlR{2}`,
              transitionLabel: 'Áp dụng lim(c/x^k) = 0 khi x → -∞',
              explanation: tex`Khi $x \to -\infty$, các số hạng $\frac{1}{x} \to 0$, $\frac{4}{x} \to 0$ và $\frac{1}{x^2} \to 0$. Thay vào biểu thức ta thu được $\frac{-4}{-\sqrt{1} - 1} = \frac{-4}{-2} = 2$.`,
              narrationText: 'Bước tám, khi x tiến ra âm vô cực, tất cả các phân số có x ở mẫu như 1 phần x, 4 phần x và 1 phần x bình đều tiến về 0. Thay vào ta được trừ 4 chia cho trừ 1 trừ 1, tức là trừ 4 chia trừ 2, kết quả bằng 2.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-lim-infinity-rules',
                  role: 'prerequisite',
                  whyUsed: 'Giới hạn cơ bản lim (c / x^alpha) = 0 khi x -> -infinity (alpha > 0).',
                  mappings: [
                    { symbolLatex: tex`\frac{c}{x^\alpha}`, expressionLatex: tex`\frac{1}{x}, \frac{4}{x}, \frac{1}{x^2} \to 0`, note: 'Các vô cùng bé tại vô cực' }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-mul',
                  role: 'prerequisite',
                  whyUsed: 'Chia hai số cùng dấu âm (-4) / (-2) = +2.',
                  mappings: [
                    { symbolLatex: tex`\frac{-a}{-b}`, expressionLatex: tex`\frac{-4}{-2} = 2`, note: 'Âm chia âm ra dương' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Kết quả dương $+2$ hoàn toàn hợp lý trực giác: khi $x = -100$, $\sqrt{10000 + 400 + 1} - 100 = \sqrt{10401} - 100 \approx 101{,}985 - 100 \approx 2$!`,
                whyThisStep: tex`Mẹo thử số $x = -100$ bằng máy tính cầm tay giúp bạn kiểm chứng dấu $+2$ hay $-2$ chính xác tuyệt đối trong 5 giây.`,
                pitfallToAvoid: tex`Tính nhầm $-1 - 1 = 0$ ở mẫu số.`
              }
            }
          ]
        },
        {
          id: 'calc1-ch1-ex-alg-2',
          difficulty: 'de',
          title: 'Khử dạng vô định 0/0 bằng nhân liên hợp kết hợp phân tích đa thức',
          problemStatement: tex`Tính giới hạn hàm số $J = \lim_{x \to 1} \frac{\sqrt{x + 3} - 2}{x^2 - 1}$.`,
          problemLatex: tex`J = \lim_{x \to 1} \frac{\sqrt{x + 3} - 2}{x^2 - 1}`,
          goalSummary: tex`Thay $x = 1$ xác nhận dạng $\frac{0}{0}$, nhân liên hợp khử căn trên tử số đồng thời phân tích mẫu số để làm lộ và giản ước nhân tử chung $(x - 1)$.`,
          finalAnswerLatex: tex`J = \frac{1}{8}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Thay thử x = 1 vào tử và mẫu để nhận diện dạng vô định 0/0',
              actionTag: 'Nhận diện dạng 0/0',
              latex: tex`x = 1 \implies \begin{cases} \text{Tử: } \hlT{\sqrt{1 + 3} - 2} = 2 - 2 = 0 \\ \text{Mẫu: } \hlT{1^2 - 1} = 0 \end{cases} \implies \text{Dạng } \hlA{\frac{0}{0}}`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Thay $x = 1$ vào biểu thức thấy cả tử và mẫu đều triệt tiêu bằng $0$. Điều này chứng tỏ cả tử và mẫu đều đang ẩn chứa nhân tử thủ phạm $(x - 1)$ cần phải làm lộ ra để gạch bỏ.`,
              narrationText: 'Bước một, thay thử x bằng 1 vào biểu thức, ta thấy tử số căn của 1 cộng 3 rồi trừ 2 bằng 0, mẫu số 1 bình trừ 1 cũng bằng 0. Đây là dạng vô định 0 chia 0, báo hiệu cả tử và mẫu đều chứa nhân tử x trừ 1.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch1-algebraic-indeterminate-forms',
                  role: 'primary',
                  whyUsed: 'Kiểm tra dạng vô định 0/0 tại điểm hữu hạn x_0 = 1.',
                  mappings: [
                    { symbolLatex: tex`x_0`, expressionLatex: tex`1`, note: 'Điểm lấy giới hạn' },
                    { symbolLatex: tex`x - x_0`, expressionLatex: tex`x - 1`, note: 'Nhân tử gây vô định cần rút gọn' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Thay số trực tiếp ra $\frac{0}{0}$ và trên tử có hiệu chứa căn bậc hai $\sqrt{x + 3} - 2$.`,
                whyThisStep: tex`Nếu thay số mà mẫu khác $0$ thì ra kết quả luôn, không phải vô định; nên bước thay thử luôn là phản xạ số 1!`,
                pitfallToAvoid: tex`Quên thay thử, đi nhân liên hợp cho cả những bài không phải dạng $\frac{0}{0}$.`
              }
            },
            {
              stepIndex: 2,
              title: 'Nhân cả tử và mẫu với lượng liên hợp của tử số',
              actionTag: 'Nhân lượng liên hợp',
              latex: tex`J = \lim_{x \to 1} \frac{(\sqrt{x + 3} - 2)\hlA{(\sqrt{x + 3} + 2)}}{(x^2 - 1)\hlA{(\sqrt{x + 3} + 2)}}`,
              transitionLabel: 'Nhân cả tử và mẫu với (√(x + 3) + 2)',
              explanation: tex`Tại lân cận $x \to 1$, lượng liên hợp $\sqrt{x + 3} + 2 \to 2 + 2 = 4 \neq 0$, nên ta nhân cả tử và mẫu với $(\sqrt{x + 3} + 2)$ để khử căn bậc hai ở tử số.`,
              narrationText: 'Bước hai, nhân cả tử số và mẫu số với lượng liên hợp của tử là căn bậc hai của x cộng 3 rồi cộng thêm 2. Lượng này tiến về 4 khác 0 nên phép nhân hoàn toàn tương đương.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-rad-conjugate',
                  role: 'prerequisite',
                  whyUsed: 'Trục căn bậc hai dạng căn(A) - B bằng cách nhân lượng liên hợp căn(A) + B.',
                  mappings: [
                    { symbolLatex: tex`\sqrt{A} - B`, expressionLatex: tex`\sqrt{x + 3} - 2`, note: 'Hiệu chứa căn trên tử' },
                    { symbolLatex: tex`\sqrt{A} + B`, expressionLatex: tex`\sqrt{x + 3} + 2`, note: 'Lượng liên hợp dương' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hiệu $\sqrt{x + 3} - 2$ không thể tách nhân tử $(x - 1)$ nếu còn dấu căn.`,
                whyThisStep: tex`Nhân liên hợp bình phương hai hạng tử để phá dấu căn và làm xuất hiện $x + 3 - 4 = x - 1$.`,
                pitfallToAvoid: tex`Nhân phân phối bung mẫu số $(x^2 - 1)(\sqrt{x+3} + 2)$ ra (CẤM nhân bung mẫu, phải giữ nguyên dạng tích để rút gọn!).`
              }
            },
            {
              stepIndex: 3,
              title: 'Khai triển hiệu hai bình phương và rút gọn tử số',
              actionTag: 'Rút gọn tử số',
              latex: tex`J = \lim_{x \to 1} \frac{\hlT{(x + 3) - 2^2}}{(x^2 - 1)(\sqrt{x + 3} + 2)} = \lim_{x \to 1} \frac{\hlR{x - 1}}{(x^2 - 1)(\sqrt{x + 3} + 2)}`,
              transitionLabel: 'Áp dụng (√A - B)(√A + B) = A - B²',
              explanation: tex`Trên tử số: $\left(\sqrt{x + 3}\right)^2 - 2^2 = (x + 3) - 4 = x - 1$. Nhân tử gây vô định $(x - 1)$ đã hiện nguyên hình trên tử số!`,
              narrationText: 'Bước ba, khai triển hiệu hai bình phương trên tử số ta được x cộng 3 trừ đi 2 bình phương là 4, thu gọn tử số ra đúng nhân tử x trừ 1.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-id-diff-squares',
                  role: 'prerequisite',
                  whyUsed: 'Hằng đẳng thức (A - B)(A + B) = A^2 - B^2.',
                  mappings: [
                    { symbolLatex: tex`A^2 - B^2`, expressionLatex: tex`(x + 3) - 4 = x - 1`, note: 'Lộ diện nhân tử (x - 1)' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Sau khi trục căn tại $x \to x_0$, tử số BẮT BUỘC phải chia hết cho $(x - x_0)$.`,
                whyThisStep: tex`Nếu rút gọn tử mà KHÔNG ra nhân tử $(x - 1)$ thì chắc chắn bạn đã tính nhầm số học ở đâu đó — đây là chốt tự kiểm tra cực nhạy!`,
                pitfallToAvoid: tex`Quên bình phương số $2$ (viết nhầm $(x + 3) - 2 = x + 1$).`
              }
            },
            {
              stepIndex: 4,
              title: 'Phân tích đa thức x² − 1 dưới mẫu số thành nhân tử',
              actionTag: 'Phân tích mẫu thức',
              latex: tex`J = \lim_{x \to 1} \frac{x - 1}{\hlR{(x - 1)(x + 1)}(\sqrt{x + 3} + 2)}`,
              transitionLabel: 'Tách x² - 1 = (x - 1)(x + 1)',
              explanation: tex`Áp dụng hằng đẳng thức hiệu hai bình phương lần thứ hai cho đa thức mẫu $x^2 - 1 = x^2 - 1^2 = (x - 1)(x + 1)$ để làm lộ nhân tử $(x - 1)$ dưới mẫu.`,
              narrationText: 'Bước bốn, phân tích đa thức x bình trừ 1 dưới mẫu số thành tích của x trừ 1 nhân với x cộng 1 theo hằng đẳng thức hiệu hai bình phương.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-id-diff-squares',
                  role: 'prerequisite',
                  whyUsed: 'Phân tích x^2 - 1^2 = (x - 1)(x + 1) để tách nhân tử (x - 1) ở mẫu.',
                  mappings: [
                    { symbolLatex: tex`a^2 - b^2`, expressionLatex: tex`x^2 - 1^2`, note: 'a = x, b = 1' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đa thức $x^2 - 1$ bằng $0$ tại $x = 1$.`,
                whyThisStep: tex`Lộ diện nhân tử $(x - 1)$ ở cả tử lẫn mẫu để chuẩn bị triệt tiêu.`,
                pitfallToAvoid: tex`Tách nhầm $x^2 - 1 = (x - 1)^2$.`
              }
            },
            {
              stepIndex: 5,
              title: 'Giản ước nhân tử chung (x − 1) ≠ 0 ở tử và mẫu',
              actionTag: 'Khử nhân tử gây vô định',
              latex: tex`J = \lim_{x \to 1} \frac{\hlC{x - 1}}{\hlC{(x - 1)}(x + 1)(\sqrt{x + 3} + 2)} = \lim_{x \to 1} \hlR{\frac{1}{(x + 1)(\sqrt{x + 3} + 2)}}`,
              transitionLabel: 'Rút gọn (x - 1) vì x → 1 nên x ≠ 1',
              explanation: tex`Theo định nghĩa giới hạn hàm số tại $x_0 = 1$, biến $x$ tiến sát tới $1$ nhưng luôn thỏa mãn $x \neq 1$, nghĩa là $x - 1 \neq 0$. Do đó ta giản ước hoàn toàn hợp lệ thừa số $(x - 1)$, trên tử còn lại số $1$.`,
              narrationText: 'Bước năm, vì x tiến tới 1 có nghĩa là x tiến rất gần 1 nhưng luôn khác 1, nên hiệu x trừ 1 khác 0. Ta giản ước hoàn toàn nhân tử x trừ 1 ở cả tử và mẫu, trên tử còn lại số 1.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch1-algebraic-indeterminate-forms',
                  role: 'primary',
                  whyUsed: 'Bản chất khử dạng 0/0 là giản ước nhân tử (x - x_0) != 0 khi x -> x_0.',
                  mappings: [
                    { symbolLatex: tex`x - x_0`, expressionLatex: tex`x - 1 \neq 0`, note: 'Thủ phạm gây 0/0 đã bị loại bỏ' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Nhân tử $(x - 1)$ đã bị gạch bỏ ở cả tử và mẫu.`,
                whyThisStep: tex`Sau khi gạch $(x - 1)$, mẫu số tại $x = 1$ không còn bằng $0$ nữa — dạng vô định đã bị phá vỡ!`,
                pitfallToAvoid: tex`Gạch hết $(x - 1)$ trên tử rồi viết tử bằng $0$ thay vì bằng $1$!`
              }
            },
            {
              stepIndex: 6,
              title: 'Thay trực tiếp x = 1 vào biểu thức liên tục để tính kết quả',
              actionTag: 'Thay cận giới hạn',
              latex: tex`J = \frac{1}{(\hlA{1} + 1)\left(\sqrt{\hlA{1} + 3} + 2\right)} = \frac{1}{2 \cdot (2 + 2)} = \hlR{\frac{1}{8}}`,
              transitionLabel: 'Thay x = 1 (mẫu đã khác 0)',
              explanation: tex`Biểu thức còn lại xác định và liên tục tại $x = 1$. Thay trực tiếp $x = 1$ vào ta được $\frac{1}{(1 + 1)(\sqrt{4} + 2)} = \frac{1}{2 \cdot 4} = \frac{1}{8}$.`,
              narrationText: 'Bước sáu, biểu thức còn lại đã hết dạng vô định, ta thay trực tiếp x bằng 1 vào mẫu số: 1 cộng 1 bằng 2, nhân với căn 4 cộng 2 là 4. Vậy kết quả cuối cùng của giới hạn bằng 1 phần 8.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-order-ops',
                  role: 'prerequisite',
                  whyUsed: 'Tính toán biểu thức số học theo thứ tự căn thức -> ngoặc -> nhân.',
                  mappings: [
                    { symbolLatex: tex`2 \cdot (2 + 2)`, expressionLatex: tex`8`, note: 'Mẫu số bằng 8' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đã thay số nên KHÔNG còn viết chữ $\lim_{x \to 1}$ nữa!`,
                whyThisStep: tex`Hoàn tất phép tính số học cuối cùng để lấy trọn điểm.`,
                pitfallToAvoid: tex`Đã thay $x = 1$ thành số cụ thể rồi nhưng vẫn chép thừa ký hiệu $\lim_{x \to 1}$ ở phía trước (lỗi trình bày bị trừ điểm rất đáng tiếc!).`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'calc1-ch1-q4-1',
          question: tex`Cho hàm số $f(x) = \frac{|x - 3|}{x^2 - 9}$. Khẳng định nào sau đây là **ĐÚNG** về giới hạn tại $x_0 = 3$?`,
          options: [
            tex`$\lim_{x \to 3} f(x) = \frac{1}{6}$`,
            tex`$\lim_{x \to 3} f(x) = -\frac{1}{6}$`,
            tex`$\lim_{x \to 3^+} f(x) = \frac{1}{6}$ và $\lim_{x \to 3^-} f(x) = -\frac{1}{6}$ nên không tồn tại $\lim_{x \to 3} f(x)$`,
            tex`$\lim_{x \to 3} f(x) = 0$`
          ],
          correctIndex: 2,
          explanation: tex`Khi $x \to 3^+$ ($x > 3$), $|x - 3| = x - 3 \implies \frac{x - 3}{(x - 3)(x + 3)} = \frac{1}{x + 3} \to \frac{1}{6}$. Khi $x \to 3^-$ ($x < 3$), $|x - 3| = -(x - 3) \implies \frac{-1}{x + 3} \to -\frac{1}{6}$. Vì giới hạn trái khác giới hạn phải nên không tồn tại $\lim_{x \to 3} f(x)$!`
        },
        {
          id: 'calc1-ch1-q4-2',
          question: tex`Giá trị của giới hạn tại âm vô cực $\lim_{x \to -\infty} \frac{\sqrt{4x^2 + 1} - x}{2x + 3}$ bằng bao nhiêu?`,
          options: [
            tex`$\frac{1}{2}$`,
            tex`$-\frac{3}{2}$`,
            tex`$\frac{3}{2}$`,
            tex`$-\frac{1}{2}$`
          ],
          correctIndex: 1,
          explanation: tex`Khi $x \to -\infty$ ($x < 0$), $\sqrt{4x^2 + 1} = |x|\sqrt{4 + 1/x^2} = -x\sqrt{4 + 1/x^2} \sim -2x$. Do đó tử số $\sim -2x - x = -3x$, chia cho mẫu số $\sim 2x$ ta được giới hạn bằng $-\frac{3}{2}$!`
        }
      ]
    },

    // =========================================================================
    // 5. KHỬ 3 DẠNG VÔ ĐỊNH LŨY THỪA - MŨ: 1^∞, 0^0, ∞^0
    // =========================================================================
    {
      id: 'calc1-ch1-power-indeterminate-forms',
      kind: 'main',
      courseId: 'calc1',
      chapterId: 'calc1-ch1-functions-limits',
      order: 5,
      title: 'Khử 3 Dạng Vô định Lũy thừa – Mũ 1^∞, 0^0, ∞^0 (Mũ hóa & Mẹo 1^∞)',
      shortTitle: '3 vô định lũy thừa 1^∞, 0^0, ∞^0',
      level: 'trung-binh',
      universityTopic: 'Giải tích 1 — Khử dạng vô định hàm lũy thừa - mũ u(x)^{v(x)}',
      formulaLatex: tex`\begin{cases} \lim u(x)^{v(x)} = \lim e^{v(x) \ln u(x)} = e^{\lim [v(x) \ln u(x)]} \quad (\text{cho cả } 1^\infty, \;0^0, \;\infty^0) \\ \text{Đặc biệt dạng } 1^\infty \; (u \to 1, \; v \to \infty): \quad \lim u(x)^{v(x)} = e^{\lim [v(x)(u(x) - 1)]} \end{cases}`,
      conditionsLatex: tex`u(x) > 0 \text{ trong lân cận điểm lấy giới hạn. Công thức tắt } e^{\lim v(u - 1)} \text{ CHỈ DÙNG ĐƯỢC cho dạng } 1^\infty \text{ (khi } u \to 1\text{)!}`,
      plainLanguage: tex`Khi cả cơ số $u(x)$ và số mũ $v(x)$ đều thay đổi dẫn tới 3 thế giằng co **$1^\infty, 0^0, \infty^0$**, chìa khóa vạn năng là dùng đồng nhất thức **$u^v = e^{v \ln u}$** để hạ số mũ xuống thành phép nhân $v \cdot \ln u$ (đưa về dạng quen thuộc $0 \cdot \infty$). Riêng với dạng hay thi nhất là **$1^\infty$**, vì $\ln u = \ln[1 + (u - 1)] \sim u - 1$ khi $u \to 1$, bạn có siêu công thức tốc độ ánh sáng: lấy luôn **$e$ mũ giới hạn của $[v \cdot (u - 1)]$**!`,
      miniExampleLatex: tex`\lim_{x \to 0} (1 + \sin 2x)^{\frac{1}{x}} = e^{\lim_{x \to 0} \frac{1}{x} \cdot (1 + \sin 2x - 1)} = e^{\lim_{x \to 0} \frac{\sin 2x}{x}} = e^2`,
      miniExampleNote: tex`Dạng $1^\infty$ khi $x \to 0$: áp dụng $e^{\lim v(u - 1)}$ triệt tiêu ngay số $1$, còn $\frac{\sin 2x}{x} \to 2 \implies e^2$.`,
      variants: [
        {
          title: 'Bản chất chứng minh công thức tắt dạng 1^∞ qua VCB ln(1 + t) ~ t',
          latex: tex`u \to 1 \implies t = u - 1 \to 0 \implies v \ln u = v \ln(1 + u - 1) \sim v(u - 1)`,
          note: tex`Trong bài thi tự luận, bạn chỉ cần viết $u^v = e^{v \ln u}$ rồi thay VCB tương đương $\ln u = \ln[1 + (u - 1)] \sim u - 1$ (vì đây là tích với $v$, không phải hiệu!) là đúng chuẩn 100% thang điểm!`
        },
        {
          title: 'Xử lý dạng 0^0 và ∞^0 bằng mũ hóa kết hợp L\'Hôpital',
          latex: tex`\lim_{x \to 0^+} x^x = e^{\lim_{x \to 0^+} (x \ln x)} = e^{\lim_{x \to 0^+} \frac{\ln x}{1/x}} = e^{\lim_{x \to 0^+} \frac{1/x}{-1/x^2}} = e^0 = 1`,
          note: tex`Với $0^0$ (như $x^x$ khi $x \to 0^+$) và $\infty^0$ (như $x^{1/x}$ khi $x \to +\infty$), cơ số $u$ KHÔNG tiến về $1$, nên BẮT BUỘC dùng $e^{v \ln u}$ rồi chuyển $v \ln u$ thành $\frac{\ln u}{1/v}$ để L'Hôpital.`
        }
      ],
      patternRecognition: [
        tex`Biểu thức có biến $x$ nằm ở CẢ cơ số lẫn số mũ: $u(x)^{v(x)}$, ví dụ $(\cos x)^{1/x^2}$, $(1 + \tan x)^{\cot x}$, $x^{\sin x}$, $(x + e^x)^{1/x}$.`,
        tex`Thay cận thử ra $1^\infty \implies$ dùng ngay $e^{\lim v(u - 1)}$.`,
        tex`Thay cận thử ra $0^0$ hoặc $\infty^0 \implies$ mũ hóa $e^{v \ln u}$, giữ $\ln u$ trên tử và đẩy $v$ xuống mẫu thành $\frac{\ln u}{1/v}$ (dạng $\frac{\infty}{\infty}$).`
      ],
      patternKeywords: [
        '1 mu vo cuc', '0 mu 0', 'vo cuc mu 0', 'u(x)^v(x)', 'e^(v ln u)', 'e^(lim v(u-1))', 'mu hoa logarit'
      ],
      examTips: [
        tex`Ba giới hạn cơ bản dạng $0^0$ và $\infty^0$ nên thuộc lòng để kiểm tra đáp án trắc nghiệm trong 1 giây: $\lim_{x \to 0^+} x^x = 1$, $\lim_{x \to +\infty} x^{1/x} = 1$, $\lim_{n \to \infty} \sqrt[n]{n} = 1$.`,
        tex`Với $(\cos x)^{1/x^2}$ khi $x \to 0$ (dạng $1^\infty$), dùng $e^{\lim \frac{\cos x - 1}{x^2}}$ nhớ kỹ $\cos x - 1 \sim -\frac{x^2}{2}$ (CÓ DẤU TRỪ!), nên đáp án là $e^{-1/2} = \frac{1}{\sqrt{e}}$ chứ không phải $e^{1/2}$!`
      ],
      classicMistakes: [
        tex`Áp dụng nhầm công thức tắt $e^{\lim v(u - 1)}$ cho dạng $0^0$ hoặc $\infty^0$! Ví dụ $\lim_{x \to 0^+} x^x$ mà tính $e^{\lim x(x - 1)} = e^0 = 1$ (vô tình trúng đáp số nhưng lời giải SAI BẢN CHẤT 100% và bị 0 điểm tự luận; thử với $\lim_{x \to +\infty} x^{1/x}$ dùng $e^{\lim \frac{1}{x}(x-1)} = e^1 = e$ là sai bét vì đáp án đúng là $1$!).`,
        tex`Tính xong giới hạn của số mũ $K = \lim [v \ln u]$ rồi kết luận đáp án là $K$ mà quên đội lại lên mũ của cơ số $e$ (đáp án phải là $e^K$!).`
      ],
      prerequisiteIds: [
        'pre-log-def-ln',
        'pre-log-product-quotient-power',
        'pre-lim-infinity-rules',
        'pre-lim-infinitesimals-basic',
        'pre-trig-power-reduction'
      ],
      relatedFormulaIds: [
        'calc1-ch1-euler-number-limit',
        'calc1-ch1-infinitesimals-hierarchy',
        'calc1-ch1-lhopital-taylor-limits'
      ],
      workedExamples: [
        {
          id: 'calc1-ch1-ex-pow-1',
          difficulty: 'trung-binh',
          title: 'Khử dạng vô định 1^∞ hàm lượng giác (cos x)^{1/sin²x} bằng mũ hóa',
          problemStatement: tex`Tính giới hạn hàm số $I = \lim_{x \to 0} (\cos x)^{\frac{1}{\sin^2 x}}$.`,
          problemLatex: tex`I = \lim_{x \to 0} (\cos x)^{\frac{1}{\sin^2 x}}`,
          goalSummary: tex`Xác nhận dạng $1^\infty$ khi $x \to 0$, mũ hóa qua $e^{v \ln u}$, biến đổi $\ln(\cos x) = \ln[1 + (\cos x - 1)] \sim \cos x - 1$ rồi rút gọn với $\sin^2 x = 1 - \cos^2 x$.`,
          finalAnswerLatex: tex`I = e^{-\frac{1}{2}} = \frac{1}{\sqrt{e}}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Kiểm tra cơ số và số mũ khi x → 0 để nhận diện dạng 1^∞',
              actionTag: 'Nhận diện dạng 1^∞',
              latex: tex`x \to 0 \implies \begin{cases} u(x) = \hlT{\cos x} \to \cos 0 = 1 \\ v(x) = \hlT{\frac{1}{\sin^2 x}} \to +\infty \end{cases} \implies \text{Dạng } \hlA{1^\infty}`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Tại lân cận $x \to 0$ ($x \neq 0$), ta có $\cos x > 0$ và $\cos x \to 1$, trong khi $\sin^2 x \to 0^+$ nên số mũ $\frac{1}{\sin^2 x} \to +\infty$. Đây là dạng vô định $1^\infty$.`,
              narrationText: 'Bước một, khi x tiến về 0, cơ số cos x dương và tiến về 1, còn mẫu của số mũ là sin bình phương x tiến về 0 dương nên số mũ tiến ra dương vô cực. Bài toán thuộc dạng vô định 1 mũ vô cực.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-lim-infinity-rules',
                  role: 'prerequisite',
                  whyUsed: 'Nhận diện dạng vô định 1^infinity từ giới hạn cơ số và số mũ.',
                  mappings: [
                    { symbolLatex: tex`u(x)`, expressionLatex: tex`\cos x \to 1`, note: 'Cơ số tiến về 1' },
                    { symbolLatex: tex`v(x)`, expressionLatex: tex`\frac{1}{\sin^2 x} \to +\infty`, note: 'Số mũ tiến ra +infinity' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cả cơ số $\cos x$ lẫn số mũ $\frac{1}{\sin^2 x}$ đều chứa biến $x$.`,
                whyThisStep: tex`Xác nhận đúng $u(x) > 0$ và $u(x) \to 1$ để yên tâm dùng công thức mũ hóa dạng $1^\infty$.`,
                pitfallToAvoid: tex`Thay $\cos 0 = 1$ trước rồi phán $1^{1/\sin^2 x} = 1$.`
              }
            },
            {
              stepIndex: 2,
              title: 'Áp dụng đồng nhất thức mũ hóa u^v = e^{v ln u}',
              actionTag: 'Mũ hóa cơ số e',
              latex: tex`I = \lim_{x \to 0} \hlR{e^{\frac{1}{\sin^2 x} \cdot \ln(\cos x)}} = e^{\lim_{x \to 0} \hlT{\frac{\ln(\cos x)}{\sin^2 x}}}`,
              transitionLabel: 'Áp dụng u^v = e^{v · ln u} và tính liên tục của hàm e^t',
              explanation: tex`Với $\cos x > 0$ quanh $x = 0$, ta viết $(\cos x)^{1/\sin^2 x} = e^{\frac{\ln(\cos x)}{\sin^2 x}}$. Nhờ tính liên tục của hàm số mũ $e^t$, ta đưa dấu $\lim$ lên trên số mũ: $I = e^K$ với $K = \lim_{x \to 0} \frac{\ln(\cos x)}{\sin^2 x}$.`,
              narrationText: 'Bước hai, sử dụng đồng nhất thức u mũ v bằng e mũ v nhân ln u, và đẩy giới hạn lên trên số mũ nhờ tính liên tục của hàm mũ, bài toán quy về tính giới hạn số mũ K bằng lim của ln cos x chia cho sin bình phương x.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch1-power-indeterminate-forms',
                  role: 'primary',
                  whyUsed: 'Hạ biến ở số mũ xuống thành tích thông qua hàm mũ cơ số e và logarit tự nhiên.',
                  mappings: [
                    { symbolLatex: tex`u(x)`, expressionLatex: tex`\cos x`, note: 'Cơ số dương gần x = 0' },
                    { symbolLatex: tex`v(x)`, expressionLatex: tex`\frac{1}{\sin^2 x}`, note: 'Số mũ ban đầu' }
                  ]
                },
                {
                  formulaId: 'pre-log-def-ln',
                  role: 'prerequisite',
                  whyUsed: 'Đồng nhất thức cơ bản a = e^{ln a} suy ra u^v = (e^{ln u})^v = e^{v ln u}.',
                  mappings: [
                    { symbolLatex: tex`e^{\ln a}`, expressionLatex: tex`e^{\ln(\cos x)} = \cos x`, note: 'Đổi cơ số về e' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Biểu thức lũy thừa phức tạp đã biến thành phân thức $\frac{\ln(\cos x)}{\sin^2 x}$ dạng $\frac{0}{0}$!`,
                whyThisStep: tex`Tách riêng $K = \lim_{x \to 0} \frac{\ln(\cos x)}{\sin^2 x}$ để trình bày gọn gàng, không phải chép lại chữ $e^{\dots}$ nhiều tầng.`,
                pitfallToAvoid: tex`Đặt $K$ tính riêng nhưng cuối bài quên kết luận $I = e^K$!`
              }
            },
            {
              stepIndex: 3,
              title: 'Thêm bớt 1 bên trong logarit để tạo dạng chuẩn ln(1 + t)',
              actionTag: 'Tạo dạng ln(1 + t)',
              latex: tex`K = \lim_{x \to 0} \frac{\ln\left[\hlR{1 + (\cos x - 1)}\right]}{\sin^2 x} \quad (\text{với } t = \cos x - 1 \to 0)`,
              transitionLabel: 'Viết cos x = 1 + (cos x - 1)',
              explanation: tex`Để áp dụng VCB tương đương $\ln(1 + t) \sim t$ khi $t \to 0$, ta thêm bớt số $1$ bên trong dấu $\ln$: viết $\cos x = 1 + (\cos x - 1)$. Khi $x \to 0$ thì lượng $t = \cos x - 1 \to 0$.`,
              narrationText: 'Bước ba, xét riêng giới hạn số mũ K. Bên trong logarit, ta tách cos x thành 1 cộng với hiệu cos x trừ 1. Khi x tiến về 0 thì cụm cos x trừ 1 đóng vai trò là vô cùng bé t tiến về 0.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch1-power-indeterminate-forms',
                  role: 'primary',
                  whyUsed: 'Bước cầu nối chứng minh công thức v * ln(u) ~ v * (u - 1) cho dạng 1^infinity.',
                  mappings: [
                    { symbolLatex: tex`u - 1`, expressionLatex: tex`\cos x - 1`, note: 'Vô cùng bé khi x -> 0' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Gặp $\ln(u)$ với $u \to 1$ (chứ không phải $u \to 0$).`,
                whyThisStep: tex`Bảng VCB chỉ có $\ln(1 + t) \sim t$ khi $t \to 0$, nên hễ thấy $\ln(u)$ với $u \to 1$ là phản xạ tự động viết $\ln[1 + (u - 1)]$!`,
                pitfallToAvoid: tex`Thay bừa $\ln(\cos x) \sim \cos x$ (SAI NẶNG vì $\cos x \to 1$ chứ không tiến về $0$!).`
              }
            },
            {
              stepIndex: 4,
              title: 'Thay thế VCB tương đương ln[1 + (cos x − 1)] ~ (cos x − 1) trên tử',
              actionTag: 'Thay VCB tương đương',
              latex: tex`K = \lim_{x \to 0} \frac{\hlR{\cos x - 1}}{\sin^2 x}`,
              transitionLabel: 'Áp dụng ln(1 + t) ~ t khi t = cos x - 1 → 0',
              explanation: tex`Vì $\ln[1 + (\cos x - 1)]$ đứng độc lập làm toàn bộ tử số của thương (không nằm trong tổng hiệu triệt tiêu nào khác), ta thay tương đương $\ln[1 + (\cos x - 1)] \sim \cos x - 1$ hoàn toàn hợp lệ.`,
              narrationText: 'Bước bốn, áp dụng vô cùng bé tương đương ln của 1 cộng t tương đương với t khi t tiến về 0 cho toàn bộ tử số, ta thay tử số bởi cos x trừ 1, chia cho sin bình phương x ở mẫu.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-lim-infinitesimals-basic',
                  role: 'prerequisite',
                  whyUsed: 'Công thức VCB cơ bản: ln(1 + u) ~ u khi u -> 0, áp dụng trong tích/thương.',
                  mappings: [
                    { symbolLatex: tex`u`, expressionLatex: tex`\cos x - 1`, note: 'VCB khi x -> 0' },
                    { symbolLatex: tex`\ln(1 + u)`, expressionLatex: tex`\ln[1 + (\cos x - 1)] \sim \cos x - 1`, note: 'Thay ở tử số của phân thức' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Từ bước 1 nhảy tới bước 4 chính là công thức tắt $K = \lim v(u - 1) = \lim \frac{\cos x - 1}{\sin^2 x}$!`,
                whyThisStep: tex`Logarit đã biến mất hoàn toàn, chỉ còn phân thức lượng giác thuần túy!`,
                pitfallToAvoid: tex`Viết ngược dấu thành $1 - \cos x$ làm mất dấu âm quyết định đáp án.`
              }
            },
            {
              stepIndex: 5,
              title: 'Đổi sin²x = 1 − cos²x và phân tích hiệu hai bình phương dưới mẫu',
              actionTag: 'Biến đổi lượng giác',
              latex: tex`K = \lim_{x \to 0} \frac{\hlM{-(1 - \cos x)}}{\hlT{1 - \cos^2 x}} = \lim_{x \to 0} \frac{-(1 - \cos x)}{\hlR{(1 - \cos x)(1 + \cos x)}}`,
              transitionLabel: 'Đặt dấu trừ trên tử và tách 1 - cos²x = (1 - cos x)(1 + cos x)',
              explanation: tex`Trên tử, đặt dấu trừ ra ngoài: $\cos x - 1 = -(1 - \cos x)$. Dưới mẫu, dùng hệ thức lượng giác cơ bản $\sin^2 x = 1 - \cos^2 x = (1 - \cos x)(1 + \cos x)$.`,
              narrationText: 'Bước năm, đặt dấu trừ ra ngoài tử số thành trừ của 1 trừ cos x. Dưới mẫu số, thay sin bình phương x bằng 1 trừ cos bình phương x, rồi tách hiệu hai bình phương thành 1 trừ cos x nhân với 1 cộng cos x.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-fundamental',
                  role: 'prerequisite',
                  whyUsed: 'Hệ thức lượng giác cơ bản sin^2 x + cos^2 x = 1 suy ra sin^2 x = 1 - cos^2 x.',
                  mappings: [
                    { symbolLatex: tex`\sin^2 x`, expressionLatex: tex`1 - \cos^2 x`, note: 'Đưa mẫu về cùng hàm cos x như tử' }
                  ]
                },
                {
                  formulaId: 'pre-id-diff-squares',
                  role: 'prerequisite',
                  whyUsed: 'Phân tích 1^2 - cos^2 x = (1 - cos x)(1 + cos x).',
                  mappings: [
                    { symbolLatex: tex`a^2 - b^2`, expressionLatex: tex`1 - \cos^2 x`, note: 'a = 1, b = cos x' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tử có $(\cos x - 1)$ còn mẫu có $\sin^2 x$.`,
                whyThisStep: tex`Cách đại số lượng giác này vừa gọn vừa đẹp (hoặc bạn cũng có thể dùng VCB $1 - \cos x \sim \frac{x^2}{2}$ và $\sin^2 x \sim x^2$ đều ra ngay $-\frac{1}{2}$!).`,
                pitfallToAvoid: tex`Quên dấu trừ khi đảo $\cos x - 1$ thành $-(1 - \cos x)$.`
              }
            },
            {
              stepIndex: 6,
              title: 'Rút gọn nhân tử (1 − cos x) ≠ 0 và tính giá trị giới hạn số mũ K',
              actionTag: 'Giản ước & Thay x = 0',
              latex: tex`K = \lim_{x \to 0} \frac{-\hlC{(1 - \cos x)}}{\hlC{(1 - \cos x)}(1 + \cos x)} = \lim_{x \to 0} \frac{-1}{1 + \cos x} = \frac{-1}{1 + 1} = \hlR{-\frac{1}{2}}`,
              transitionLabel: 'Rút gọn (1 - cos x) và thay cos 0 = 1',
              explanation: tex`Khi $x \to 0$ ($x \neq 0$), $\cos x \neq 1$ nên $1 - \cos x \neq 0$, ta giản ước $(1 - \cos x)$ ở cả tử và mẫu. Thay $x = 0$ với $\cos 0 = 1$, ta tìm được giới hạn số mũ $K = -\frac{1}{2}$.`,
              narrationText: 'Bước sáu, giản ước nhân tử 1 trừ cos x khác 0 ở cả tử và mẫu, ta còn lại trừ 1 chia cho 1 cộng cos x. Thay x bằng 0 với cos 0 bằng 1, ta tính được giới hạn số mũ K bằng trừ 1 phần 2.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-special-angles',
                  role: 'prerequisite',
                  whyUsed: 'Giá trị lượng giác tại góc đặc biệt x = 0: cos 0 = 1.',
                  mappings: [
                    { symbolLatex: tex`\cos 0`, expressionLatex: tex`1`, note: 'Mẫu số 1 + 1 = 2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đã tính xong $K = -\frac{1}{2}$, nhưng đây mới là SỐ MŨ của $e$!`,
                whyThisStep: tex`Luôn tự nhắc bản thân bước cuối cùng phải ráp $I = e^K$.`,
                pitfallToAvoid: tex`Dừng bài làm tại đây và ghi đáp án $-\frac{1}{2}$ (mất điểm kết luận cực kỳ oan uổng!).`
              }
            },
            {
              stepIndex: 7,
              title: 'Đội kết quả K lên số mũ của cơ số e để hoàn tất bài toán',
              actionTag: 'Kết luận I = e^K',
              latex: tex`I = e^K = \hlR{e^{-\frac{1}{2}}} = \hlR{\frac{1}{\sqrt{e}}}`,
              transitionLabel: 'Thay K = -1/2 vào I = e^K',
              explanation: tex`Thay $K = -\frac{1}{2}$ trở lại biểu thức $I = e^K$ ở bước 2 và dùng quy tắc mũ âm – mũ phân số $e^{-1/2} = \frac{1}{e^{1/2}} = \frac{1}{\sqrt{e}}$, ta có đáp án hoàn chỉnh.`,
              narrationText: 'Bước bảy, thay K bằng trừ 1 phần 2 trở lại biểu thức I bằng e mũ K, ta thu được kết quả cuối cùng của giới hạn là e mũ trừ 1 phần 2, viết gọn là 1 chia căn bậc hai của e.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch1-power-indeterminate-forms',
                  role: 'primary',
                  whyUsed: 'Hoàn tất công thức lim u(x)^{v(x)} = e^K.',
                  mappings: [
                    { symbolLatex: tex`e^{\lim [v \ln u]}`, expressionLatex: tex`e^{-1/2}`, note: 'Giá trị giới hạn của hàm lũy thừa - mũ' }
                  ]
                },
                {
                  formulaId: 'pre-pow-zero-neg-frac',
                  role: 'prerequisite',
                  whyUsed: 'Chuyển đổi số mũ âm phân số e^{-1/2} = 1 / căn(e).',
                  mappings: [
                    { symbolLatex: tex`a^{-1/2}`, expressionLatex: tex`\frac{1}{\sqrt{e}}`, note: 'Dạng căn thức đẹp' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Vì $0 < \cos x < 1$ quanh $x = 0$, một số nhỏ hơn $1$ mũ dương rất lớn chắc chắn phải nhỏ hơn $1$!`,
                whyThisStep: tex`Kiểm tra trực giác: $\frac{1}{\sqrt{e}} \approx 0{,}606 < 1$ hoàn toàn khớp! Nếu bạn tính nhầm dấu ra $\sqrt{e} \approx 1{,}648 > 1$ là biết ngay bị sai dấu trừ!`,
                pitfallToAvoid: tex`Đổi nhầm $e^{-1/2} = -\sqrt{e}$ (số mũ âm là nghịch đảo dương, hàm mũ $e^K$ KHÔNG BAO GIỜ âm!).`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'calc1-ch1-q5-1',
          question: tex`Giá trị của giới hạn dạng $1^\infty$: $\lim_{x \to 0} (1 + 3\tan x)^{\frac{2}{x}}$ bằng bao nhiêu?`,
          options: [
            tex`$e^6$`,
            tex`$e^{3/2}$`,
            tex`$6$`,
            tex`$1$`
          ],
          correctIndex: 0,
          explanation: tex`Đây là dạng $1^\infty$ với $u = 1 + 3\tan x \to 1$ và $v = \frac{2}{x} \to \infty$. Áp dụng $e^{\lim_{x \to 0} v(u - 1)} = e^{\lim_{x \to 0} \frac{2}{x} \cdot 3\tan x} = e^{6 \lim_{x \to 0} \frac{\tan x}{x}} = e^6$.`
        },
        {
          id: 'calc1-ch1-q5-2',
          question: tex`Khi khử dạng vô định $\infty^0$ của giới hạn $\lim_{x \to +\infty} (x^2 + 1)^{\frac{1}{\ln x}}$, cách biến đổi bước đầu tiên nào sau đây là **ĐÚNG**?`,
          options: [
            tex`Áp dụng công thức tắt $e^{\lim_{x \to +\infty} \frac{1}{\ln x}(x^2 + 1 - 1)}$`,
            tex`Thay $\frac{1}{\ln x} \to 0$ trước để được $(x^2 + 1)^0 = 1$`,
            tex`Mũ hóa thành $e^{\lim_{x \to +\infty} \frac{\ln(x^2 + 1)}{\ln x}} = e^2$`,
            tex`Lấy đạo hàm cơ số chia đạo hàm số mũ theo L'Hôpital`
          ],
          correctIndex: 2,
          explanation: tex`Đây là dạng $\infty^0$ (cơ số KHÔNG tiến về $1$ nên cấm dùng $e^{\lim v(u-1)}$!). Phải mũ hóa $e^{\lim_{x \to +\infty} \frac{1}{\ln x}\ln(x^2+1)}$. Vì $\ln(x^2+1) = \ln[x^2(1+1/x^2)] = 2\ln x + \ln(1+1/x^2)$, chia cho $\ln x$ tiến về $2$, nên giới hạn bằng $e^2$!`
        }
      ]
    },

    // =========================================================================
    // 6. THAY THẾ VCB / VCL TƯƠNG ĐƯƠNG & QUY TẮC NGẮT BỎ BẬC CAO / BẬC THẤP
    // =========================================================================
    {
      id: 'calc1-ch1-infinitesimals-hierarchy',
      kind: 'main',
      courseId: 'calc1',
      chapterId: 'calc1-ch1-functions-limits',
      order: 6,
      title: 'Thay thế VCB / VCL Tương đương & Quy tắc Ngắt bỏ (Cảnh báo Bẫy Hiệu Triệt Tiêu!)',
      shortTitle: 'VCB/VCL tương đương & Ngắt bỏ',
      level: 'nang-cao',
      universityTopic: 'Giải tích 1 — So sánh bậc Vô cùng bé (VCB) và Vô cùng lớn (VCL)',
      formulaLatex: tex`\begin{cases} \alpha \sim \alpha_1 \;\land\; \beta \sim \beta_1 \implies \lim \frac{\alpha \cdot \gamma}{\beta} = \lim \frac{\alpha_1 \cdot \gamma}{\beta_1} \quad (\text{CHỈ thay trong TÍCH / THƯƠNG!}) \\ \text{Ngắt bỏ VCB bậc cao: } \alpha + o(\alpha) \sim \alpha \; (x \to x_0); \quad \text{Ngắt bỏ VCL bậc thấp: } A + o(A) \sim A \; (x \to \infty) \end{cases}`,
      conditionsLatex: tex`\text{CẤM TUYỆT ĐỐI thay } \alpha \sim \alpha_1, \;\beta \sim \beta_1 \text{ trong tổng/hiệu } (\alpha - \beta) \text{ nếu } \alpha_1 - \beta_1 = 0 \text{ (bậc 1 bị triệt tiêu)!}`,
      plainLanguage: tex`Khi $u \to 0$, các hàm số phức tạp như $\sin u, \tan u, \ln(1+u), e^u - 1$ đều xấp xỉ cực sát với chính $u$ — đó là **Vô cùng bé (VCB) tương đương**. Bạn được phép thay thế chúng thoải mái ở các thừa số của **TÍCH và THƯƠNG**, cũng như được phép **ngắt bỏ (vứt đi) các đuôi VCB bậc cao hơn** trong một tổng (ví dụ $x^2 + x^5 \sim x^2$ khi $x \to 0$, ngược hẳn với khi $x \to \infty$ là giữ bậc to nhất $x^5$!). Nhưng **TỬ HUYỆT SỐ 1** của Giải tích 1 là: trong phép trừ hai VCB cùng bậc kiểu $\tan x - \sin x$, nếu bạn thay $\tan x \sim x$ và $\sin x \sim x$ thì tử số biến thành $x - x = 0$ (làm bay mất phần chênh lệch bậc $3$ là $\frac{x^3}{2}$!), dẫn tới kết quả sai hoàn toàn!`,
      miniExampleLatex: tex`\lim_{x \to 0} \frac{\sin(3x) + x^3}{\ln(1 + 2x) - 5x^2} = \lim_{x \to 0} \frac{\sin(3x)}{\ln(1 + 2x)} = \lim_{x \to 0} \frac{3x}{2x} = \frac{3}{2}`,
      miniExampleNote: tex`Khi $x \to 0$, ngắt bỏ VCB bậc cao $x^3 = o(x)$ trên tử và $-5x^2 = o(x)$ dưới mẫu, rồi thay VCB tương đương trong thương.`,
      variants: [
        {
          title: 'Trọn bộ 8 cặp VCB tương đương vàng khi u(x) → 0',
          latex: tex`\begin{aligned} &\sin u \sim \tan u \sim \arcsin u \sim \arctan u \sim u; \qquad e^u - 1 \sim u \; (a^u - 1 \sim u \ln a) \\ &\ln(1 + u) \sim u; \qquad 1 - \cos u \sim \frac{u^2}{2}; \qquad (1 + u)^\alpha - 1 \sim \alpha u \;\left(\sqrt[n]{1 + u} - 1 \sim \frac{u}{n}\right) \end{aligned}`,
          note: tex`Đặc biệt cặp mở rộng bậc 3 cứu nguy khi hiệu triệt tiêu bậc 1: $\tan u - \sin u = \tan u(1 - \cos u) \sim u \cdot \frac{u^2}{2} = \frac{u^3}{2}$; còn $u - \sin u \sim \frac{u^3}{6}$ và $\tan u - u \sim \frac{u^3}{3}$.`
        },
        {
          title: 'Khi nào ĐƯỢC phép thay VCB trong tổng/hiệu (Định lý tỉ số khác −1)',
          latex: tex`\alpha \sim \alpha_1, \;\beta \sim \beta_1 \;\text{ và }\; \lim \frac{\alpha_1}{\beta_1} \neq -1 \implies \alpha + \beta \sim \alpha_1 + \beta_1`,
          note: tex`Ví dụ $\sin(3x) - \tan(x)$ khi $x \to 0$: thay thử $3x - x = 2x \neq 0$ (tỉ số $\frac{3x}{-x} = -3 \neq -1$, không bị triệt tiêu!) nên $\sin(3x) - \tan x \sim 2x$ ĐÚNG! Chỉ khi thay thử mà ra $0$ (như $\sin x - \tan x \to x - x = 0$) thì mới CẤM thay!`
        },
        {
          title: 'Thang bậc tốc độ tăng Vô cùng lớn (VCL) khi x → +∞',
          latex: tex`(\ln x)^p \ll x^\alpha \ll a^x \implies \lim_{x \to +\infty} \frac{(\ln x)^p}{x^\alpha} = 0, \quad \lim_{x \to +\infty} \frac{x^\alpha}{a^x} = 0 \quad (p > 0, \;\alpha > 0, \;a > 1)`,
          note: tex`Thần chú khi $x \to +\infty$: "Mũ thắng Đa thức, Đa thức thắng Logarit". Trong tổng các VCL, ngắt bỏ toàn bộ VCL bậc thấp hơn: $e^x + x^{100} + \ln x \sim e^x$.`
        }
      ],
      patternRecognition: [
        tex`Phân thức dạng $\frac{0}{0}$ khi $x \to 0$ gồm tích/thương của $\sin, \tan, \arcsin, \arctan, \ln(1+\dots), e^{\dots}-1, \sqrt[n]{1+\dots}-1$: thay VCB tương đương giải quyết bài toán trong 2 dòng!`,
        tex`Tổng các VCB khác bậc khi $x \to 0$ như $\sin(2x^2) + 5x^4 - x^5$: ngắt bỏ ngay $5x^4 - x^5$ vì khi $x \to 0$ bậc nhỏ nhất ($x^2$) mới là kẻ thống trị!`,
        tex`Hiệu hai VCB cùng bậc triệt tiêu như $\tan x - \sin x$, $e^x - 1 - x$, $\cos x - e^{-x^2/2}$: TUYỆT ĐỐI không thay VCB bậc 1, phải biến đổi đại số (như đặt nhân tử chung, thêm bớt số $1$) hoặc dùng khai triển Maclaurin / L'Hôpital!`
      ],
      patternKeywords: [
        'vo cung be', 'VCB tuong duong', 'vo cung lon', 'VCL', 'ngat bo VCB bac cao', 'ngat bo VCL bac thap', 'bay thay VCB trong hieu'
      ],
      examTips: [
        tex`Mẹo tách thêm bớt số $1$ siêu lợi hại khi gặp hiệu hai hàm cùng tiến về $1$ (như $\frac{e^{x^2} - \cos x}{x^2}$): viết $(e^{x^2} - 1) + (1 - \cos x)$, lúc này $e^{x^2} - 1 \sim x^2$ và $1 - \cos x \sim \frac{x^2}{2}$, cộng lại là $x^2 + \frac{x^2}{2} = \frac{3}{2}x^2 \neq 0$ (không triệt tiêu!), chia $x^2$ ra ngay $\frac{3}{2}$ cực nhanh và hoàn toàn chặt chẽ!`,
        tex`Phân biệt ngược chiều tuyệt đối giữa $x \to 0$ và $x \to \infty$: Khi $x \to 0$ (số rất nhỏ như $0{,}01$), $0{,}01^2 \gg 0{,}01^5$ nên **giữ bậc THẤP nhất, bỏ bậc cao**; khi $x \to \infty$ (số rất lớn như $100$), $100^5 \gg 100^2$ nên **giữ bậc CAO nhất, bỏ bậc thấp**!`
      ],
      classicMistakes: [
        tex`Mắc bẫy tử huyệt: $\lim_{x \to 0} \frac{\tan x - \sin x}{x^3} = \lim_{x \to 0} \frac{x - x}{x^3} = \lim_{x \to 0} \frac{0}{x^3} = 0$ (SAI HOÀN TOÀN! Đáp án đúng là $\frac{1}{2}$!).`,
        tex`Ngắt bỏ ngược bậc: Khi $x \to 0$, thấy $2x^2 + 3x^5$ lại quen tay giống $x \to \infty$ bỏ $2x^2$ giữ $3x^5$! Nhớ kỹ: khi $x \to 0$, bậc càng cao càng bé tí hon nên phải BỎ bậc cao ($3x^5$) và GIỮ bậc thấp ($2x^2$)!`
      ],
      prerequisiteIds: [
        'pre-alg-distribute-factor',
        'pre-trig-fundamental',
        'pre-lim-infinity-rules',
        'pre-lim-infinitesimals-basic'
      ],
      relatedFormulaIds: [
        'calc1-ch1-algebraic-indeterminate-forms',
        'calc1-ch1-power-indeterminate-forms',
        'calc1-ch1-lhopital-taylor-limits'
      ],
      workedExamples: [
        {
          id: 'calc1-ch1-ex-vcb-1',
          difficulty: 'trung-binh',
          title: 'Phá bẫy thay VCB trong hiệu triệt tiêu kết hợp ngắt bỏ VCB bậc cao',
          problemStatement: tex`Tính giới hạn hàm số $I = \lim_{x \to 0} \frac{\tan x - \sin x}{\ln(1 + 2x^3) + 5x^4}$.`,
          problemLatex: tex`I = \lim_{x \to 0} \frac{\tan x - \sin x}{\ln(1 + 2x^3) + 5x^4}`,
          goalSummary: tex`Phát hiện bẫy hiệu triệt tiêu $\tan x - \sin x$ trên tử số để chuyển từ hiệu sang tích $\tan x (1 - \cos x)$, đồng thời ngắt bỏ VCB bậc cao $5x^4$ ở mẫu số rồi thay VCB tương đương trong tích/thương.`,
          finalAnswerLatex: tex`I = \frac{1}{4}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Phát hiện dạng 0/0 và CẢNH BÁO bẫy thay VCB trực tiếp ở hiệu tử số',
              actionTag: 'Cảnh báo bẫy hiệu triệt tiêu',
              latex: tex`x \to 0: \quad \hlT{\tan x - \sin x} \xrightarrow{\text{NẾU thay }\tan x \sim x,\;\sin x \sim x} x - x = \hlC{0} \;\; (\text{BẪY SAI! Cấm thay trực tiếp!})`,
              transitionLabel: 'Đề bài xuất phát & Kiểm tra triệt tiêu',
              explanation: tex`Khi $x \to 0$, cả tử và mẫu đều tiến về $0$ (dạng $\frac{0}{0}$). Trên tử số là hiệu $\tan x - \sin x$: vì $\tan x \sim x$ và $\sin x \sim x$ có bậc $1$ giống hệt nhau nên hiệu $x - x = 0$ bị triệt tiêu sạch! Tuyệt đối KHÔNG ĐƯỢC thay VCB trực tiếp vào hiệu này, mà phải biến đổi lượng giác đưa hiệu về tích trước.`,
              narrationText: 'Bước một, kiểm tra thấy đây là dạng 0 chia 0 khi x tiến về 0. Đặc biệt chú ý trên tử số là hiệu tan x trừ sin x: nếu thay vô cùng bé tương đương tan x bằng x và sin x bằng x vào hiệu này thì x trừ x bằng 0 bị triệt tiêu mất bậc chính. Đây là bẫy sai kinh điển nên tuyệt đối không thay trực tiếp mà phải biến đổi hiệu thành tích.',
              durationMs: 5000,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch1-infinitesimals-hierarchy',
                  role: 'primary',
                  whyUsed: 'Kiểm tra điều kiện cấm thay VCB tương đương trong hiệu hai VCB có phần chính triệt tiêu nhau.',
                  mappings: [
                    { symbolLatex: tex`\alpha - \beta`, expressionLatex: tex`\tan x - \sin x`, note: 'Hiệu hai VCB cùng tương đương với x' },
                    { symbolLatex: tex`\alpha_1 - \beta_1`, expressionLatex: tex`x - x = 0`, note: 'Triệt tiêu bậc 1 -> cấm thay trực tiếp!' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Phép trừ $\tan x - \sin x$ giữa hai hàm có cùng VCB bậc nhất là $x$.`,
                whyThisStep: tex`Dừng lại 2 giây ở bước này cứu bạn khỏi cái bẫy lấy đi điểm của hơn 70% sinh viên trong đề thi giữa kỳ Giải tích 1!`,
                pitfallToAvoid: tex`Viết $\frac{\tan x - \sin x}{\dots} = \frac{x - x}{\dots} = 0$.`
              }
            },
            {
              stepIndex: 2,
              title: 'Biến đổi tan x = sin x / cos x và đặt nhân tử chung để chuyển hiệu thành tích',
              actionTag: 'Đưa hiệu về tích',
              latex: tex`\tan x - \sin x = \frac{\sin x}{\cos x} - \sin x = \sin x\left(\frac{1}{\cos x} - 1\right) = \hlR{\frac{\sin x \cdot (1 - \cos x)}{\cos x}}`,
              transitionLabel: 'Đặt sin x làm nhân tử chung và quy đồng mẫu cos x',
              explanation: tex`Viết $\tan x = \frac{\sin x}{\cos x}$, đặt $\sin x$ ra ngoài làm nhân tử chung rồi quy đồng $\frac{1}{\cos x} - 1 = \frac{1 - \cos x}{\cos x}$. Tuyệt vời: tử số đã chuyển hoàn toàn từ phép trừ nguy hiểm sang **tích và thương** của ba thừa số $\sin x$, $(1 - \cos x)$ và $\cos x$!`,
              narrationText: 'Bước hai, ta viết tan x thành sin x chia cos x, đặt sin x làm nhân tử chung và quy đồng trong ngoặc. Hiệu ban đầu được biến đổi hoàn toàn thành tích của sin x nhân với 1 trừ cos x, tất cả chia cho cos x.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-fundamental',
                  role: 'prerequisite',
                  whyUsed: 'Định nghĩa tan x = sin x / cos x.',
                  mappings: [
                    { symbolLatex: tex`\tan x`, expressionLatex: tex`\frac{\sin x}{\cos x}`, note: 'Xuất hiện nhân tử chung sin x' }
                  ]
                },
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Đặt nhân tử chung sin x và quy đồng phân thức để chuyển hiệu thành tích.',
                  mappings: [
                    { symbolLatex: tex`ab - a`, expressionLatex: tex`\sin x\left(\frac{1 - \cos x}{\cos x}\right)`, note: 'Biểu thức dạng tích/thương an toàn 100% để thay VCB' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cả $\tan x$ và $\sin x$ đều chứa thừa số $\sin x$.`,
                whyThisStep: tex`Khi đã trở thành TÍCH $\frac{\sin x (1 - \cos x)}{\cos x}$, luật thay VCB tương đương được bật đèn xanh 100%!`,
                pitfallToAvoid: tex`Quy đồng $\frac{1}{\cos x} - 1$ viết nhầm dấu tử số thành $\frac{\cos x - 1}{\cos x}$.`
              }
            },
            {
              stepIndex: 3,
              title: 'Xét bậc VCB của từng số hạng dưới mẫu số khi x → 0',
              actionTag: 'So sánh bậc VCB ở mẫu',
              latex: tex`x \to 0 \implies \begin{cases} \hlT{\ln(1 + 2x^3)} \sim \hlA{2x^3} \quad (\text{VCB bậc } 3) \\ \hlT{5x^4} = o(x^3) \quad (\text{VCB bậc } 4 > 3) \end{cases}`,
              transitionLabel: 'Xác định bậc VCB của mẫu số',
              explanation: tex`Dưới mẫu số là tổng $\ln(1 + 2x^3) + 5x^4$. Khi $x \to 0$, lượng $u = 2x^3 \to 0$ nên $\ln(1 + 2x^3) \sim 2x^3$ là VCB bậc $3$, trong khi $5x^4$ là VCB bậc $4$ (bậc cao hơn vì $\lim_{x \to 0} \frac{5x^4}{2x^3} = \lim_{x \to 0} \frac{5}{2}x = 0$).`,
              narrationText: 'Bước ba, ta phân tích bậc của hai số hạng dưới mẫu số khi x tiến về 0: ln của 1 cộng 2 x mũ 3 tương đương với 2 x mũ 3 là vô cùng bé bậc 3, còn 5 x mũ 4 là vô cùng bé bậc 4 cao hơn.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-lim-infinitesimals-basic',
                  role: 'prerequisite',
                  whyUsed: 'Công thức VCB tương đương ln(1 + u) ~ u khi u = 2x^3 -> 0.',
                  mappings: [
                    { symbolLatex: tex`u`, expressionLatex: tex`2x^3`, note: 'Tiến về 0 khi x -> 0' },
                    { symbolLatex: tex`\ln(1 + u)`, expressionLatex: tex`\ln(1 + 2x^3) \sim 2x^3`, note: 'VCB bậc 3' }
                  ]
                },
                {
                  formulaId: 'calc1-ch1-infinitesimals-hierarchy',
                  role: 'primary',
                  whyUsed: 'So sánh bậc giữa hai VCB trong một tổng khi x -> 0.',
                  mappings: [
                    { symbolLatex: tex`\alpha`, expressionLatex: tex`\ln(1 + 2x^3) \sim 2x^3`, note: 'Phần chính bậc 3' },
                    { symbolLatex: tex`o(\alpha)`, expressionLatex: tex`5x^4`, note: 'VCB bậc cao hơn (bậc 4)' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tổng của một VCB bậc $3$ và một VCB bậc $4$ khi $x \to 0$.`,
                whyThisStep: tex`Xác định rõ ai là bậc thấp nhất (bậc $3$) để giữ lại và ai là bậc cao hơn (bậc $4$) để ngắt bỏ.`,
                pitfallToAvoid: tex`Nhầm với $x \to \infty$ mà giữ $5x^4$ bỏ $2x^3$!`
              }
            },
            {
              stepIndex: 4,
              title: 'Áp dụng quy tắc ngắt bỏ VCB bậc cao 5x⁴ dưới mẫu số',
              actionTag: 'Ngắt bỏ VCB bậc cao',
              latex: tex`\ln(1 + 2x^3) + \hlC{5x^4} \sim \hlR{\ln(1 + 2x^3)} \implies I = \lim_{x \to 0} \frac{\sin x \cdot (1 - \cos x)}{\cos x \cdot \hlR{\ln(1 + 2x^3)}}`,
              transitionLabel: 'Ngắt bỏ VCB bậc cao 5x⁴ ở mẫu và ghép tử số mới',
              explanation: tex`Theo quy tắc ngắt bỏ VCB bậc cao trong tổng $\alpha + o(\alpha) \sim \alpha$, toàn bộ mẫu số tương đương với phần chính $\ln(1 + 2x^3)$. Kết hợp với tử số dạng tích ở bước 2, cả biểu thức dưới dấu $\lim$ giờ chỉ toàn phép nhân và phép chia!`,
              narrationText: 'Bước bốn, áp dụng quy tắc ngắt bỏ vô cùng bé bậc cao khi x tiến về 0, ta loại bỏ hạng tử bậc 4 là 5 x mũ 4 ở mẫu số. Ghép với tử số ở bước hai, toàn bộ biểu thức giờ chỉ còn các phép nhân và chia.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch1-infinitesimals-hierarchy',
                  role: 'primary',
                  whyUsed: 'Quy tắc ngắt bỏ VCB bậc cao: alpha + o(alpha) ~ alpha, thay toàn bộ mẫu số trong thương.',
                  mappings: [
                    { symbolLatex: tex`\alpha + o(\alpha)`, expressionLatex: tex`\ln(1 + 2x^3) + 5x^4 \sim \ln(1 + 2x^3)`, note: 'Loại bỏ 5x^4 hợp pháp' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Biểu thức phân thức đã sạch bóng mọi dấu cộng trừ giữa các VCB ngoài rìa!`,
                whyThisStep: tex`Đây là trạng thái lý tưởng nhất: mỗi thừa số độc lập trong tích/thương đều có thể thay VCB tương đương ngay lập tức.`,
                pitfallToAvoid: tex`Quên chép lại thừa số $\cos x$ dưới mẫu khi hạ từ $\frac{\sin x(1-\cos x)}{\cos x}$ xuống.`
              }
            },
            {
              stepIndex: 5,
              title: 'Thay thế đồng loạt 3 VCB tương đương vào các thừa số của tích và thương',
              actionTag: 'Thay VCB trong tích/thương',
              latex: tex`\begin{cases} \hlT{\sin x} \sim \hlR{x} \\ \hlT{1 - \cos x} \sim \hlR{\frac{x^2}{2}} \\ \hlT{\ln(1 + 2x^3)} \sim \hlR{2x^3} \end{cases} \implies I = \lim_{x \to 0} \frac{\hlR{x} \cdot \hlR{\frac{x^2}{2}}}{\cos x \cdot \hlR{2x^3}}`,
              transitionLabel: 'Áp dụng sin x ~ x, 1 - cos x ~ x²/2, ln(1 + 2x³) ~ 2x³',
              explanation: tex`Vì tất cả các cụm $\sin x$, $(1 - \cos x)$ và $\ln(1 + 2x^3)$ đều là các thừa số nhân/chia trực tiếp, ta áp dụng định lý thay thế VCB tương đương: thay $\sin x$ bởi $x$, thay $1 - \cos x$ bởi $\frac{x^2}{2}$, và thay $\ln(1 + 2x^3)$ bởi $2x^3$. (Lưu ý $\cos x \to 1 \neq 0$ không phải VCB nên giữ nguyên).`,
              narrationText: 'Bước năm, thay thế đồng loạt các vô cùng bé tương đương vào từng thừa số của tích và thương: trên tử thay sin x bởi x, thay 1 trừ cos x bởi x bình phương chia 2; dưới mẫu thay ln của 1 cộng 2 x mũ 3 bởi 2 x mũ 3.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch1-infinitesimals-hierarchy',
                  role: 'primary',
                  whyUsed: 'Định lý thay thế VCB tương đương cho các thừa số trong tích và thương.',
                  mappings: [
                    { symbolLatex: tex`\frac{\alpha \cdot \gamma}{\beta}`, expressionLatex: tex`\frac{\sin x \cdot (1 - \cos x)}{\ln(1 + 2x^3)}`, note: 'Cấu trúc tích và thương' },
                    { symbolLatex: tex`\frac{\alpha_1 \cdot \gamma_1}{\beta_1}`, expressionLatex: tex`\frac{x \cdot (x^2 / 2)}{2x^3}`, note: 'Các đa thức tương đương siêu gọn' }
                  ]
                },
                {
                  formulaId: 'pre-lim-infinitesimals-basic',
                  role: 'prerequisite',
                  whyUsed: 'Sử dụng 3 công thức trong bảng VCB sơ cấp: sin x ~ x, 1 - cos x ~ x^2/2, ln(1+u) ~ u.',
                  mappings: [
                    { symbolLatex: tex`1 - \cos u`, expressionLatex: tex`1 - \cos x \sim \frac{x^2}{2}`, note: 'VCB bậc 2 kinh điển' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Các hàm siêu việt $\sin, \cos, \ln$ đồng loạt biến thành lũy thừa $x, \frac{x^2}{2}, 2x^3$!`,
                whyThisStep: tex`Bạn thấy sức mạnh khủng khiếp của VCB chưa? Nếu bài này dùng L'Hôpital đạo hàm 3 lần của mẫu $\ln(1+2x^3)+5x^4$ thì dài gấp 5 lần!`,
                pitfallToAvoid: tex`Quên chia $2$ trong công thức $1 - \cos x \sim \frac{x^2}{2}$ (viết nhầm thành $x^2$).`
              }
            },
            {
              stepIndex: 6,
              title: 'Gom lũy thừa x³, giản ước và thay cos 0 = 1 để chốt kết quả',
              actionTag: 'Giản ước x³ & Kết luận',
              latex: tex`I = \lim_{x \to 0} \frac{\frac{1}{2}\hlC{x^3}}{2\hlC{x^3} \cdot \cos x} = \lim_{x \to 0} \frac{1}{4\cos x} = \frac{1}{4 \cdot \hlA{1}} = \hlR{\frac{1}{4}}`,
              transitionLabel: 'Nhân x · x² = x³, rút gọn x³ và thay x = 0',
              explanation: tex`Trên tử $x \cdot \frac{x^2}{2} = \frac{1}{2}x^3$. Giản ước $x^3 \neq 0$ ở cả tử và mẫu, chia $\frac{1/2}{2} = \frac{1}{4}$, rồi thay $x = 0$ ($\cos 0 = 1$) ta thu được kết quả chính xác $I = \frac{1}{4}$.`,
              narrationText: 'Bước sáu, trên tử nhân x với x bình chia 2 thành 1 phần 2 nhân x mũ 3. Giản ước x mũ 3 ở cả tử và mẫu, chia 1 phần 2 cho 2 được 1 phần 4, rồi thay cos 0 bằng 1 ta thu được kết quả cuối cùng là 1 phần 4.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: 'Nhân hai lũy thừa cùng cơ số x^1 * x^2 = x^3.',
                  mappings: [
                    { symbolLatex: tex`x^1 \cdot x^2`, expressionLatex: tex`x^3`, note: 'Khớp đúng bậc 3 của mẫu số!' }
                  ]
                },
                {
                  formulaId: 'pre-arith-frac-muldiv',
                  role: 'prerequisite',
                  whyUsed: 'Chia phân số (1/2) / 2 = 1/4.',
                  mappings: [
                    { symbolLatex: tex`\frac{1/2}{2}`, expressionLatex: tex`\frac{1}{4}`, note: 'Hệ số kết quả' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tử ra bậc $x^3$ khớp vừa khít với mẫu bậc $x^3$!`,
                whyThisStep: tex`Sự khớp bậc $x^3 / x^3$ chứng minh tại sao ở bước 1 nếu ta thay bừa $\tan x - \sin x \to x - x = 0$ là ta đã vứt mất đúng phần chính $\frac{1}{2}x^3$ của tử số!`,
                pitfallToAvoid: tex`Chia nhầm $\frac{1/2}{2} = 1$ thay vì $\frac{1}{4}$.`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'calc1-ch1-q6-1',
          question: tex`Khi $x \to 0$, áp dụng quy tắc ngắt bỏ VCB bậc cao và bảng VCB tương đương, biểu thức $A(x) = \sin(2x^2) + 5x^3 - \tan(x^4)$ tương đương với biểu thức nào sau đây?`,
          options: [
            tex`$-x^4$`,
            tex`$5x^3$`,
            tex`$2x^2$`,
            tex`$2x^2 + 5x^3 - x^4$`
          ],
          correctIndex: 2,
          explanation: tex`Khi $x \to 0$: $\sin(2x^2) \sim 2x^2$ (bậc $2$), $5x^3$ (bậc $3$), $-\tan(x^4) \sim -x^4$ (bậc $4$). Với VCB ($x \to 0$), ta **giữ lại bậc THẤP NHẤT** và ngắt bỏ toàn bộ các bậc cao hơn ($3$ và $4$), nên $A(x) \sim 2x^2$!`
        },
        {
          id: 'calc1-ch1-q6-2',
          question: tex`Ở phép tính nào dưới đây việc thay VCB tương đương $\sin x \sim x$ và $\tan x \sim x$ khi $x \to 0$ là **SAI PHƯƠNG PHÁP** (dính bẫy hiệu triệt tiêu)?`,
          options: [
            tex`$\lim_{x \to 0} \frac{\sin x \cdot \tan x}{x^2} = \lim_{x \to 0} \frac{x \cdot x}{x^2} = 1$`,
            tex`$\lim_{x \to 0} \frac{\sin(3x) - \tan x}{2x} = \lim_{x \to 0} \frac{3x - x}{2x} = 1$`,
            tex`$\lim_{x \to 0} \frac{\sin x - \tan x}{x^3} = \lim_{x \to 0} \frac{x - x}{x^3} = 0$`,
            tex`$\lim_{x \to 0} \frac{\sin(2x)}{\tan(5x)} = \lim_{x \to 0} \frac{2x}{5x} = \frac{2}{5}$`
          ],
          correctIndex: 2,
          explanation: tex`Ở đáp án C, $\sin x \sim x$ và $\tan x \sim x$ bị trừ nhau ra $x - x = 0$ (triệt tiêu mất phần chính bậc $3$ là $-\frac{x^3}{2}$), dẫn đến kết quả sai $0$ (đúng phải là $-\frac{1}{2}$). Còn ở đáp án B, $3x - x = 2x \neq 0$ (tỉ số $\neq -1$, không triệt tiêu) nên vẫn đúng!`
        }
      ]
    },

    // =========================================================================
    // 7. QUY TẮC L'HÔPITAL & KHAI TRIỂN TAYLOR - MACLAURIN KHỬ VÔ ĐỊNH BẬC CAO
    // =========================================================================
    {
      id: 'calc1-ch1-lhopital-taylor-limits',
      kind: 'main',
      courseId: 'calc1',
      chapterId: 'calc1-ch1-functions-limits',
      order: 7,
      title: 'Quy tắc L\'Hôpital & Dùng Khai triển Taylor – Maclaurin Khử Vô định Bậc cao',
      shortTitle: 'L\'Hôpital & Maclaurin khử vô định',
      level: 'nang-cao',
      universityTopic: 'Giải tích 1 — Phương pháp vi phân và đa thức Taylor trong bài toán giới hạn',
      formulaLatex: tex`\begin{cases} \text{L'Hôpital } \left(\frac{0}{0} \text{ hoặc } \frac{\infty}{\infty}\right): \quad \lim_{x \to a} \frac{f(x)}{g(x)} = \lim_{x \to a} \frac{f'(x)}{g'(x)} \quad (\text{nếu vế phải tồn tại hữu hạn hoặc } \pm\infty) \\ \text{Maclaurin } (x \to 0): \quad e^x = 1 + x + \frac{x^2}{2!} + \dots, \;\; \sin x = x - \frac{x^3}{3!} + \dots, \;\; \cos x = 1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \dots \end{cases}`,
      conditionsLatex: tex`f, g \text{ khả vi trên lân cận thủng của } a \text{ với } g'(x) \neq 0, \text{ ĐÚNG dạng } \frac{0}{0} \text{ hoặc } \frac{\infty}{\infty}, \text{ và } \exists \lim_{x \to a} \frac{f'(x)}{g'(x)}.`,
      plainLanguage: tex`Khi thay VCB bậc 1 bị triệt tiêu (như $x - \sin x$ hay $e^x - 1 - x - \frac{x^2}{2}$), bạn có hai "siêu vũ khí hạng nặng": **Quy tắc L'Hôpital** cho phép lấy **đạo hàm riêng tử số chia cho đạo hàm riêng mẫu số** (chứ KHÔNG phải đạo hàm của một thương $(u/v)'$!) cho đến khi phá vỡ dạng $\frac{0}{0}$ hoặc $\frac{\infty}{\infty}$. Còn khi mẫu có bậc lớn kiểu $x^4, x^6$ hoặc nhiều hàm nhân cộng đan xen mà đạo hàm 4–6 lần quá kinh khủng, **Khai triển Maclaurin** bung từng hàm thành đa thức bậc $n$ kèm phần dư Peano $o(x^n)$ sẽ giúp các bậc thấp tự gạch chéo nhau sạch sẽ chỉ trong 3 dòng!`,
      miniExampleLatex: tex`\lim_{x \to 0} \frac{x - \sin x}{x^3} \xlongequal{\text{L'H}\left(\frac{0}{0}\right)} \lim_{x \to 0} \frac{1 - \cos x}{3x^2} = \lim_{x \to 0} \frac{x^2 / 2}{3x^2} = \frac{1}{6}`,
      miniExampleNote: tex`Mẹo phối hợp thông minh nhất: L'Hôpital 1 lần rồi thay VCB tương đương $1 - \cos x \sim \frac{x^2}{2}$ ngay, không cần L'Hôpital tới lần thứ 3!`,
      variants: [
        {
          title: '6 khai triển Maclaurin cốt lõi đến bậc 3 - 4 (với phần dư Peano khi x → 0)',
          latex: tex`\begin{aligned} &e^x = 1 + x + \frac{x^2}{2} + \frac{x^3}{6} + o(x^3); \qquad \ln(1 + x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \frac{x^4}{4} + o(x^4) \\ &\sin x = x - \frac{x^3}{6} + o(x^4); \qquad \cos x = 1 - \frac{x^2}{2} + \frac{x^4}{24} + o(x^4); \qquad \tan x = x + \frac{x^3}{3} + o(x^4) \\ &(1 + x)^\alpha = 1 + \alpha x + \frac{\alpha(\alpha - 1)}{2}x^2 + o(x^2) \end{aligned}`,
          note: tex`Quy tắc chọn bậc khai triển Maclaurin: nếu mẫu số tương đương với $c \cdot x^k$, hãy khai triển mọi số hạng trên tử đến **đúng bậc $k$** kèm đuôi $+ o(x^k)$!`
        },
        {
          title: 'Khi nào quy tắc L\'Hôpital THẤT BẠI (không tồn tại lim f\'/g\')?',
          latex: tex`\lim_{x \to +\infty} \frac{x + \sin x}{x} = \lim_{x \to +\infty} \left(1 + \frac{\sin x}{x}\right) = 1, \quad \text{nhưng } \lim_{x \to +\infty} \frac{1 + \cos x}{1} \text{ KHÔNG TỒN TẠI!}`,
          note: tex`Định lý L'Hôpital là chiều suy ra ($\exists \lim \frac{f'}{g'} \Rightarrow \lim \frac{f}{g} = \lim \frac{f'}{g'}$). Nếu $\lim \frac{f'}{g'}$ dao động không tồn tại, KHÔNG ĐƯỢC kết luận giới hạn ban đầu không tồn tại, mà phải quay lại dùng kẹp/chia bậc cao nhất!`
        }
      ],
      patternRecognition: [
        tex`Dạng $\frac{0}{0}$ hoặc $\frac{\infty}{\infty}$ có bậc thấp ($1$ hoặc $2$) và đạo hàm tử – mẫu đơn giản (như $\frac{e^x - e^{-x} - 2x}{x - \sin x}$, $\frac{\ln x}{x^\alpha}$): dùng Quy tắc L'Hôpital kết hợp rút gọn/thay VCB giữa chừng.`,
        tex`Dạng $\frac{0}{0}$ tại $x \to 0$ có mẫu bậc cao $x^3, x^4, x^5, x^6$ và tử là hiệu nhiều hàm siêu việt triệt tiêu nhiều tầng (như $\frac{\cos x - e^{-x^2/2}}{x^4}$ hoặc $\frac{e^x - 1 - x - x^2/2}{x^3}$): dùng Khai triển Maclaurin nhanh gấp 5 lần L'Hôpital!`,
        tex`Gặp dạng $\infty - \infty$ hoặc $0 \cdot \infty$: PHẢI quy đồng hoặc đảo xuống mẫu đưa về đúng dạng $\frac{0}{0}$ hoặc $\frac{\infty}{\infty}$ rồi mới được L'Hôpital!`
      ],
      patternKeywords: [
        'lhopital', 'quy tac lhopital', 'dao ham tu chia dao ham mau', 'taylor', 'maclaurin', 'phan du peano', 'o(x^n)', 'khu vo dinh bac cao'
      ],
      examTips: [
        tex`**Chiến thuật vàng tiết kiệm 70% thời gian**: Trước MỖI LẦN bấm cò L'Hôpital tiếp theo, hãy: (1) Rút gọn ngay các thừa số có giới hạn khác $0$ (như $\cos x \to 1$, $e^x \to 1$ tách riêng ra ngoài!), và (2) Xem đã thay VCB tương đương được chưa — đừng máy móc L'Hôpital 4 lần liên tiếp!`,
        tex`Phép toán với vô cùng bé cấp cao Peano cực dễ: $o(x^4) \pm o(x^4) = o(x^4)$ (chứ KHÔNG PHẢI bằng $0$!), $c \cdot o(x^4) = o(x^4)$, $x^2 \cdot o(x^2) = o(x^4)$, và cuối cùng $\lim_{x \to 0} \frac{o(x^4)}{x^4} = 0$.`
      ],
      classicMistakes: [
        tex`Lấy đạo hàm của thương $\left(\frac{f}{g}\right)' = \frac{f'g - fg'}{g^2}$ khi dùng L'Hôpital! Nhớ kỹ: L'Hôpital là $\frac{f'(x)}{g'(x)}$ (đạo hàm tử riêng, đạo hàm mẫu riêng!).`,
        tex`Quên kiểm tra dạng $\frac{0}{0}$ hoặc $\frac{\infty}{\infty}$ ở lần L'Hôpital thứ 2: biểu thức đã hết vô định (ví dụ $\frac{2\cos x}{1}$ khi $x \to 0$, bằng $2$ luôn!) mà vẫn nhắm mắt đạo hàm tiếp thành $\frac{-2\sin x}{0}$ làm hỏng cả bài!`,
        tex`Khi khai triển Maclaurin hàm hợp như $e^{-x^2/2}$, thay $t = -\frac{x^2}{2}$ vào $1 + t + \frac{t^2}{2} + o(t^2)$ mà quên bình phương dấu trừ và hệ số $\frac{1}{2}$ ở số hạng $\frac{t^2}{2} = \frac{(-x^2/2)^2}{2} = +\frac{x^4}{8}$!`
      ],
      prerequisiteIds: [
        'pre-deriv-rules',
        'pre-deriv-chain-basic',
        'pre-deriv-exp-log',
        'pre-deriv-trig-inv-hyp',
        'pre-lim-infinity-rules',
        'pre-lim-infinitesimals-basic'
      ],
      relatedFormulaIds: [
        'calc1-ch1-infinitesimals-hierarchy',
        'calc1-ch3-taylor-maclaurin-expansion'
      ],
      workedExamples: [
        {
          id: 'calc1-ch1-ex-taylor-1',
          difficulty: 'kho',
          title: 'Dùng khai triển Maclaurin đến bậc 4 khử dạng vô định triệt tiêu kép',
          problemStatement: tex`Tính giới hạn hàm số bậc cao $I = \lim_{x \to 0} \frac{\cos x - e^{-\frac{x^2}{2}}}{x^4}$.`,
          problemLatex: tex`I = \lim_{x \to 0} \frac{\cos x - e^{-\frac{x^2}{2}}}{x^4}`,
          goalSummary: tex`Nhận thấy mẫu có bậc $x^4$ (nếu L'Hôpital 4 lần hàm hợp $e^{-x^2/2}$ sẽ cực kỳ cồng kềnh), ta khai triển Maclaurin cả $\cos x$ và $e^{-x^2/2}$ đến đúng bậc $4$ kèm phần dư Peano $o(x^4)$, thu gọn triệt tiêu bậc $0$ và bậc $2$ để tìm hệ số bậc $4$.`,
          finalAnswerLatex: tex`I = -\frac{1}{12}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Xác định bậc của mẫu số để chọn bậc khai triển Maclaurin tương ứng',
              actionTag: 'Chọn bậc khai triển n = 4',
              latex: tex`x \to 0: \quad \text{Mẫu số là } \hlA{x^4} \implies \text{Khai triển tử số đến bậc } \hlA{n = 4} \text{ với phần dư } \hlR{o(x^4)}`,
              transitionLabel: 'Đề bài xuất phát & Chiến thuật chọn bậc',
              explanation: tex`Tại $x = 0$, tử số $\cos 0 - e^0 = 1 - 1 = 0$, mẫu số $0^4 = 0$ (dạng $\frac{0}{0}$). Vì mẫu số là đơn thức bậc $4$ ($x^4$), nếu chỉ xấp xỉ bậc $2$ thì $\cos x \approx 1 - \frac{x^2}{2}$ và $e^{-x^2/2} \approx 1 - \frac{x^2}{2}$ vẫn triệt tiêu sạch! Do đó ta khai triển Maclaurin cả hai hàm đến đúng bậc $4$ kèm phần dư Peano $o(x^4)$.`,
              narrationText: 'Bước một, kiểm tra tại x bằng 0 thấy tử số 1 trừ 1 bằng 0 và mẫu số x mũ 4 bằng 0. Vì mẫu số có bậc 4 và phần bậc 2 trên tử cũng bị triệt tiêu, chiến thuật tối ưu nhất là khai triển Maclaurin cả hai hàm trên tử đến đúng bậc 4 kèm phần dư Peano o nhỏ của x mũ 4.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch1-lhopital-taylor-limits',
                  role: 'primary',
                  whyUsed: 'Chọn bậc khai triển Maclaurin khớp với bậc x^4 của mẫu số.',
                  mappings: [
                    { symbolLatex: tex`x^k`, expressionLatex: tex`x^4 \; (k = 4)`, note: 'Bậc chuẩn ở mẫu số' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mẫu số là $x^4$ và tử có hàm hợp $e^{-x^2/2}$.`,
                whyThisStep: tex`Thử tưởng tượng lấy đạo hàm cấp 4 của $e^{-x^2/2}$ theo quy tắc đạo hàm tích sẽ dài cả trang giấy, trong khi Maclaurin chỉ cần thay biến phụ $t = -x^2/2$!`,
                pitfallToAvoid: tex`Khai triển thiếu bậc (chỉ tới bậc $2$) làm tử số chỉ còn $o(x^2)$, chia $x^4$ thành $\frac{o(x^2)}{x^4}$ không biết bằng bao nhiêu!`
              }
            },
            {
              stepIndex: 2,
              title: 'Viết khai triển Maclaurin của hàm cos x đến bậc 4',
              actionTag: 'Khai triển cos x',
              latex: tex`\hlT{\cos x} = 1 - \frac{x^2}{2!} + \frac{x^4}{4!} + o(x^4) = \hlR{1 - \frac{x^2}{2} + \frac{x^4}{24} + o(x^4)}`,
              transitionLabel: 'Áp dụng Maclaurin của cos x khi x → 0',
              explanation: tex`Hàm chẵn $\cos x$ chỉ chứa các lũy thừa bậc chẵn đan dấu: $\cos x = 1 - \frac{x^2}{2!} + \frac{x^4}{4!} + o(x^4)$. Với $2! = 2$ và $4! = 24$, ta được $1 - \frac{x^2}{2} + \frac{x^4}{24} + o(x^4)$.`,
              narrationText: 'Bước hai, viết khai triển Maclaurin của hàm chẵn cos x đến bậc 4: cos x bằng 1 trừ x bình chia 2 giai thừa cộng x mũ 4 chia 4 giai thừa cộng o nhỏ của x mũ 4, tức là 1 trừ x bình phần 2 cộng x mũ 4 phần 24 cộng o nhỏ của x mũ 4.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch1-lhopital-taylor-limits',
                  role: 'primary',
                  whyUsed: 'Công thức khai triển Maclaurin cơ bản của cos x đến bậc 4.',
                  mappings: [
                    { symbolLatex: tex`2!, \; 4!`, expressionLatex: tex`2, \; 24`, note: 'Các giai thừa chẵn ở mẫu' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$\cos x$ là hàm chẵn nên bậc $1, 3, 5$ đều bằng $0$.`,
                whyThisStep: tex`Chuẩn bị sẵn đa thức bậc $4$ của số bị trừ trên tử.`,
                pitfallToAvoid: tex`Quên giai thừa $4! = 24$ (viết nhầm thành $\frac{x^4}{4}$) hoặc sai quy luật đan dấu $+, -, +$.`
              }
            },
            {
              stepIndex: 3,
              title: 'Khai triển Maclaurin hàm hợp e^{-x²/2} qua biến phụ t = −x²/2',
              actionTag: 'Khai triển hàm hợp e^t',
              latex: tex`e^t = 1 + t + \frac{t^2}{2!} + o(t^2) \xrightarrow{\hlA{t = -\frac{x^2}{2}}} \hlT{e^{-\frac{x^2}{2}}} = 1 + \left(-\frac{x^2}{2}\right) + \frac{1}{2}\left(-\frac{x^2}{2}\right)^2 + o\left(\left(-\frac{x^2}{2}\right)^2\right)`,
              transitionLabel: 'Đặt t = -x²/2 → 0 vào e^t = 1 + t + t²/2 + o(t²)',
              explanation: tex`Vì $t = -\frac{x^2}{2}$ đã có bậc $2$ theo $x$, muốn đạt đến bậc $4$ theo $x$ ta chỉ cần khai triển hàm gốc $e^t$ đến **bậc $2$ theo $t$**: $e^t = 1 + t + \frac{t^2}{2!} + o(t^2)$, rồi thay $t = -\frac{x^2}{2}$ vào từng vị trí.`,
              narrationText: 'Bước ba, để khai triển e mũ trừ x bình phần 2 đến bậc 4 theo x, ta đặt t bằng trừ x bình phần 2 tiến về 0. Vì t đã mang bậc 2 nên ta chỉ cần khai triển e mũ t đến bậc 2 theo t là 1 cộng t cộng t bình chia 2 cộng o nhỏ của t bình, rồi thay t bằng trừ x bình phần 2 vào.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch1-lhopital-taylor-limits',
                  role: 'primary',
                  whyUsed: 'Khai triển Maclaurin của hàm mũ e^t đến bậc 2 theo biến trung gian t -> 0.',
                  mappings: [
                    { symbolLatex: tex`t`, expressionLatex: tex`-\frac{x^2}{2}`, note: 'Biến trung gian bậc 2 theo x' },
                    { symbolLatex: tex`t^2`, expressionLatex: tex`\frac{x^4}{4}`, note: 'Bậc 2 theo t chính là bậc 4 theo x' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Số mũ của $e$ là $-\frac{x^2}{2} \to 0$ có bậc $2$.`,
                whyThisStep: tex`Bậc theo $t$ nhân với $2$ ra bậc theo $x$: $2 \times 2 = 4$, nên dừng ở $t^2$ là vừa đẹp khít bậc $4$!`,
                pitfallToAvoid: tex`Thay $t = -\frac{x^2}{2}$ không đóng mở ngoặc cẩn thận dẫn đến mất dấu cộng khi bình phương $(-x^2/2)^2$.`
              }
            },
            {
              stepIndex: 4,
              title: 'Thu gọn các hệ số của khai triển e^{-x²/2} đến bậc 4',
              actionTag: 'Thu gọn lũy thừa & Peano',
              latex: tex`e^{-\frac{x^2}{2}} = \hlR{1 - \frac{x^2}{2} + \frac{x^4}{8} + o(x^4)}`,
              transitionLabel: 'Tính (-x²/2)² / 2 = x⁴/8 và o(x⁴/4) = o(x⁴)',
              explanation: tex`Tính từng hạng tử: $\frac{1}{2}\left(-\frac{x^2}{2}\right)^2 = \frac{1}{2} \cdot \frac{x^4}{4} = +\frac{x^4}{8}$. Với phần dư Peano, hằng số $\frac{1}{4}$ được hấp thụ hoàn toàn vào ký hiệu $o$: $o\left(\frac{x^4}{4}\right) = o(x^4)$.`,
              narrationText: 'Bước bốn, thu gọn lũy thừa: trừ x bình phần 2 tất cả bình phương bằng cộng x mũ 4 phần 4, nhân với 1 phần 2 bên ngoài thành cộng x mũ 4 phần 8. Hằng số 1 phần 4 trong phần dư Peano được thu gọn luôn thành o nhỏ của x mũ 4.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: 'Bình phương một thương (-x^2 / 2)^2 = x^4 / 4.',
                  mappings: [
                    { symbolLatex: tex`\left(\frac{a}{b}\right)^2`, expressionLatex: tex`\left(-\frac{x^2}{2}\right)^2 = \frac{x^4}{4}`, note: 'Dấu âm bình phương thành dương' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hai hạng tử đầu $1 - \frac{x^2}{2}$ của $e^{-x^2/2}$ giống hệt hai hạng tử đầu của $\cos x$!`,
                whyThisStep: tex`Sự khác biệt duy nhất giữa hai hàm này chỉ bắt đầu lộ diện ở hệ số của $x^4$: $\frac{1}{24}$ so với $\frac{1}{8}$!`,
                pitfallToAvoid: tex`Nhân nhầm $\frac{1}{2} \cdot \frac{1}{4} = \frac{1}{6}$ hoặc quên dấu $+$ trước $\frac{x^4}{8}$.`
              }
            },
            {
              stepIndex: 5,
              title: 'Thay hai khai triển vào tử số và phá ngoặc đổi dấu',
              actionTag: 'Thế vào tử & Phá ngoặc',
              latex: tex`\cos x - e^{-\frac{x^2}{2}} = \left(1 - \frac{x^2}{2} + \frac{x^4}{24} + o(x^4)\right) \hlM{- 1 + \frac{x^2}{2} - \frac{x^4}{8} - o(x^4)}`,
              transitionLabel: 'Trừ hai khai triển và đổi dấu mọi hạng tử trong ngoặc sau',
              explanation: tex`Lấy khai triển của $\cos x$ trừ đi toàn bộ khai triển của $e^{-x^2/2}$. Khi phá dấu ngoặc đứng sau dấu trừ, ta đổi dấu từng hạng tử: $+1 \to -1$, $-\frac{x^2}{2} \to +\frac{x^2}{2}$, $+\frac{x^4}{8} \to -\frac{x^4}{8}$.`,
              narrationText: 'Bước năm, thay cả hai khai triển vào tử số và thực hiện phá ngoặc trước dấu trừ: đổi cộng 1 thành trừ 1, đổi trừ x bình phần 2 thành cộng x bình phần 2, và đổi cộng x mũ 4 phần 8 thành trừ x mũ 4 phần 8.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Quy tắc phá ngoặc có dấu trừ đằng trước: đổi dấu tất cả các số hạng bên trong ngoặc.',
                  mappings: [
                    { symbolLatex: tex`-(a - b + c)`, expressionLatex: tex`-1 + \frac{x^2}{2} - \frac{x^4}{8}`, note: 'Đổi dấu toàn bộ 3 hạng tử' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dấu trừ đứng trước cả một tổng gồm 4 số hạng.`,
                whyThisStep: tex`Tách riêng bước phá ngoặc đổi dấu giúp bạn không bao giờ bị nhầm dấu giữa $+\frac{x^4}{24}$ và $-\frac{x^4}{8}$.`,
                pitfallToAvoid: tex`Gạch tiêu $o(x^4) - o(x^4) = 0$! CỰC KỲ LƯU Ý: Hai chữ $o(x^4)$ đại diện cho hai phần dư khác nhau (bậc $\ge 5$), hiệu của chúng vẫn là một lượng $o(x^4)$ chứ KHÔNG PHẢI số $0$!`
              }
            },
            {
              stepIndex: 6,
              title: 'Triệt tiêu bậc 0, bậc 2 và quy đồng hệ số bậc 4 trên tử số',
              actionTag: 'Triệt tiêu & Quy đồng hệ số',
              latex: tex`\text{Tử số} = (\hlC{1 - 1}) + \left(\hlC{-\frac{x^2}{2} + \frac{x^2}{2}}\right) + \left(\frac{1}{24} - \frac{1}{8}\right)x^4 + o(x^4) = \hlR{-\frac{1}{12}x^4 + o(x^4)}`,
              transitionLabel: 'Rút gọn 1/24 - 3/24 = -2/24 = -1/12 và gộp o(x⁴) - o(x⁴) = o(x⁴)',
              explanation: tex`Các cặp hạng tử $1 - 1 = 0$ và $-\frac{x^2}{2} + \frac{x^2}{2} = 0$ tự triệt tiêu sạch sẽ. Quy đồng hệ số của $x^4$: $\frac{1}{24} - \frac{1}{8} = \frac{1 - 3}{24} = -\frac{2}{24} = -\frac{1}{12}$. Hiệu hai vô cùng bé cấp cao hơn $x^4$ gộp thành $+ o(x^4)$.`,
              narrationText: 'Bước sáu, trên tử số, 1 trừ 1 hết, trừ x bình phần 2 cộng x bình phần 2 cũng triệt tiêu hết. Quy đồng hệ số của x mũ 4: 1 phần 24 trừ 1 phần 8 tức là 1 phần 24 trừ 3 phần 24 bằng trừ 2 phần 24, rút gọn thành trừ 1 phần 12 nhân x mũ 4, cộng với phần dư o nhỏ của x mũ 4.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Quy đồng mẫu số chung 24 và rút gọn phân số (1 - 3)/24 = -1/12.',
                  mappings: [
                    { symbolLatex: tex`\frac{1}{24} - \frac{3}{24}`, expressionLatex: tex`-\frac{2}{24} = -\frac{1}{12}`, note: 'Hệ số chính xác của x^4' }
                  ]
                },
                {
                  formulaId: 'calc1-ch1-lhopital-taylor-limits',
                  role: 'primary',
                  whyUsed: 'Tính chất đại số của ký hiệu Peano: o(x^n) - o(x^n) = o(x^n).',
                  mappings: [
                    { symbolLatex: tex`o(x^4) - o(x^4)`, expressionLatex: tex`o(x^4)`, note: 'Hiệu hai phần dư bậc > 4 vẫn là bậc > 4' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mọi số hạng bậc nhỏ hơn $4$ đều biến mất, phần chính của tử số đúng là $-\frac{1}{12}x^4$!`,
                whyThisStep: tex`Chỉ còn bước cuối cùng là chia từng số hạng trên tử cho mẫu số $x^4$.`,
                pitfallToAvoid: tex`Rút gọn phân số $-\frac{2}{24}$ nhầm thành $-\frac{1}{14}$ hoặc quên dấu trừ.`
              }
            },
            {
              stepIndex: 7,
              title: 'Chia tử cho mẫu x⁴ và dùng định nghĩa o(x⁴)/x⁴ → 0 chốt kết quả',
              actionTag: 'Chia x⁴ & Kết luận',
              latex: tex`I = \lim_{x \to 0} \frac{-\frac{1}{12}\hlC{x^4} + o(x^4)}{\hlC{x^4}} = \lim_{x \to 0} \left(-\frac{1}{12} + \hlC{\frac{o(x^4)}{x^4}}\right) = \hlR{-\frac{1}{12}}`,
              transitionLabel: 'Tách phân thức và áp dụng lim [o(x⁴) / x⁴] = 0',
              explanation: tex`Chia từng hạng tử trên tử cho $x^4$ được $-\frac{1}{12} + \frac{o(x^4)}{x^4}$. Theo đúng định nghĩa phần dư Peano, $\lim_{x \to 0} \frac{o(x^4)}{x^4} = 0$, vậy giới hạn cần tìm là $I = -\frac{1}{12}$.`,
              narrationText: 'Bước bảy, chia từng số hạng trên tử cho mẫu số x mũ 4, ta được trừ 1 phần 12 cộng với o nhỏ của x mũ 4 chia x mũ 4. Theo định nghĩa phần dư Peano, tỷ số o nhỏ của x mũ 4 chia x mũ 4 tiến về 0 khi x tiến về 0. Vậy kết quả cuối cùng của giới hạn bằng trừ 1 phần 12.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch1-lhopital-taylor-limits',
                  role: 'primary',
                  whyUsed: 'Định nghĩa ký hiệu Peano: f(x) = o(x^n) khi x -> 0 nghĩa là lim [f(x) / x^n] = 0.',
                  mappings: [
                    { symbolLatex: tex`\lim_{x \to 0} \frac{o(x^n)}{x^n}`, expressionLatex: tex`\lim_{x \to 0} \frac{o(x^4)}{x^4} = 0`, note: 'Phần dư bậc cao hơn triệt tiêu khi lấy giới hạn' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đuôi $\frac{o(x^4)}{x^4}$ tự động bằng $0$ theo định nghĩa.`,
                whyThisStep: tex`Hoàn tất bài toán bậc $4$ phức tạp với lời giải sạch đẹp, không một dòng đạo hàm cồng kềnh!`,
                pitfallToAvoid: tex`Bỏ quên việc viết $+\frac{o(x^4)}{x^4}$ trước khi lấy $\lim$ trong bài thi tự luận yêu cầu chặt chẽ.`
              }
            }
          ]
        },
        {
          id: 'calc1-ch1-ex-lhopital-2',
          difficulty: 'trung-binh',
          title: 'Phối hợp Quy tắc L\'Hôpital với VCB tương đương giải nhanh dạng 0/0',
          problemStatement: tex`Tính giới hạn hàm số $J = \lim_{x \to 0} \frac{e^x - e^{-x} - 2x}{x - \sin x}$.`,
          problemLatex: tex`J = \lim_{x \to 0} \frac{e^x - e^{-x} - 2x}{x - \sin x}`,
          goalSummary: tex`Kiểm tra điều kiện dạng $\frac{0}{0}$, áp dụng Quy tắc L'Hôpital lần 1 rồi dùng ngay VCB tương đương $1 - \cos x \sim \frac{x^2}{2}$ dưới mẫu kết hợp L'Hôpital lần 2 để về đích siêu tốc.`,
          finalAnswerLatex: tex`J = 2`,
          steps: [
            {
              stepIndex: 1,
              title: 'Kiểm tra dạng vô định 0/0 tại x = 0 trước khi dùng L\'Hôpital',
              actionTag: 'Kiểm tra điều kiện 0/0',
              latex: tex`x = 0 \implies \begin{cases} f(0) = \hlT{e^0 - e^0 - 0} = 0 \\ g(0) = \hlT{0 - \sin 0} = 0 \end{cases} \implies \text{Đúng dạng } \hlA{\frac{0}{0}}`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Tại $x = 0$, tử số bằng $1 - 1 - 0 = 0$ và mẫu số bằng $0 - 0 = 0$. Hơn nữa $g'(x) = 1 - \cos x > 0$ với mọi $x \neq 0$ đủ nhỏ quanh $0$. Đủ mọi điều kiện áp dụng Quy tắc L'Hôpital!`,
              narrationText: 'Bước một, thay x bằng 0 kiểm tra thấy tử số 1 trừ 1 trừ 0 bằng 0, mẫu số 0 trừ sin 0 cũng bằng 0. Biểu thức có đúng dạng vô định 0 chia 0 và mẫu số khả vi có đạo hàm khác 0 quanh điểm 0, đủ điều kiện áp dụng quy tắc L Hôpital.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch1-lhopital-taylor-limits',
                  role: 'primary',
                  whyUsed: 'Xác nhận điều kiện bắt buộc dạng 0/0 và g\'(x) != 0 trước khi lấy đạo hàm tử và mẫu.',
                  mappings: [
                    { symbolLatex: tex`f(x)`, expressionLatex: tex`e^x - e^{-x} - 2x`, note: 'Tử số tiến về 0' },
                    { symbolLatex: tex`g(x)`, expressionLatex: tex`x - \sin x`, note: 'Mẫu số tiến về 0' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cả tử và mẫu đều bị triệt tiêu bậc 1 ($e^x - e^{-x} \approx 2x$ trừ đi $2x$, và $x$ trừ đi $\sin x$).`,
                whyThisStep: tex`Luôn kiểm tra đúng dạng $\frac{0}{0}$ rồi mới đạo hàm!`,
                pitfallToAvoid: tex`Thay bừa $\sin x \sim x$ dưới mẫu làm mẫu số thành $x - x = 0$ vô nghĩa.`
              }
            },
            {
              stepIndex: 2,
              title: 'Áp dụng Quy tắc L\'Hôpital lần thứ nhất: đạo hàm tử riêng, đạo hàm mẫu riêng',
              actionTag: 'L\'Hôpital lần 1',
              latex: tex`J = \lim_{x \to 0} \frac{(e^x - e^{-x} - 2x)'}{(x - \sin x)'} = \lim_{x \to 0} \frac{\hlR{e^x + e^{-x} - 2}}{\hlR{1 - \cos x}}`,
              transitionLabel: 'Đạo hàm tử và mẫu độc lập theo x',
              explanation: tex`Đạo hàm tử số: $(e^x)' = e^x$, $(-e^{-x})' = -(-e^{-x}) = +e^{-x}$ (chú ý đạo hàm hàm hợp $(-x)' = -1$!), và $(-2x)' = -2$. Đạo hàm mẫu số: $(x - \sin x)' = 1 - \cos x$.`,
              narrationText: 'Bước hai, áp dụng quy tắc L Hôpital lần thứ nhất bằng cách lấy đạo hàm tử số riêng và đạo hàm mẫu số riêng. Trên tử, đạo hàm của trừ e mũ trừ x đổi dấu thành cộng e mũ trừ x, trừ đi 2. Dưới mẫu, đạo hàm của x trừ sin x bằng 1 trừ cos x.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch1-lhopital-taylor-limits',
                  role: 'primary',
                  whyUsed: 'Áp dụng lim f(x)/g(x) = lim f\'(x)/g\'(x).',
                  mappings: [
                    { symbolLatex: tex`f'(x)`, expressionLatex: tex`e^x + e^{-x} - 2`, note: 'Đạo hàm của tử số' },
                    { symbolLatex: tex`g'(x)`, expressionLatex: tex`1 - \cos x`, note: 'Đạo hàm của mẫu số' }
                  ]
                },
                {
                  formulaId: 'pre-deriv-chain-basic',
                  role: 'prerequisite',
                  whyUsed: 'Đạo hàm hàm hợp (e^{-x})\' = (-x)\' * e^{-x} = -e^{-x}.',
                  mappings: [
                    { symbolLatex: tex`u(x)`, expressionLatex: tex`-x`, note: 'u\'(x) = -1 làm đổi dấu trừ thành cộng' }
                  ]
                },
                {
                  formulaId: 'pre-deriv-trig-inv-hyp',
                  role: 'prerequisite',
                  whyUsed: 'Đạo hàm cơ bản (sin x)\' = cos x.',
                  mappings: [
                    { symbolLatex: tex`(\sin x)'`, expressionLatex: tex`\cos x`, note: 'Mẫu thành 1 - cos x' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mẫu số mới xuất hiện cụm VCB quen thuộc $1 - \cos x$!`,
                whyThisStep: tex`Thay vì để $1 - \cos x$ dưới mẫu rồi đạo hàm tiếp tới lần 3, ta có thể thay VCB tương đương cho mẫu số ngay ở bước kế tiếp!`,
                pitfallToAvoid: tex`Quên dấu trừ của đạo hàm hàm hợp $(e^{-x})' = -e^{-x}$, viết nhầm tử thành $e^x - e^{-x} - 2$ (nếu viết nhầm vậy tử tại $0$ thành $-2 \neq 0$, hỏng toàn bộ bài toán!).`
              }
            },
            {
              stepIndex: 3,
              title: 'Thay VCB tương đương 1 − cos x ~ x²/2 cho mẫu số để đơn giản hóa',
              actionTag: 'Thay VCB ở mẫu số',
              latex: tex`\hlT{1 - \cos x} \sim \hlR{\frac{x^2}{2}} \; (x \to 0) \implies J = \lim_{x \to 0} \frac{e^x + e^{-x} - 2}{\hlR{\frac{1}{2}x^2}} = \lim_{x \to 0} \frac{\hlR{2(e^x + e^{-x} - 2)}}{\hlR{x^2}}`,
              transitionLabel: 'Thay 1 - cos x ~ x²/2 ở mẫu và nghịch đảo 1/2 lên tử',
              explanation: tex`Vì $(1 - \cos x)$ đóng vai trò là toàn bộ mẫu số của thương, ta thay VCB tương đương $1 - \cos x \sim \frac{1}{2}x^2$ khi $x \to 0$, rồi đưa hệ số $\frac{1}{2}$ ở mẫu lên tử thành nhân $2$.`,
              narrationText: 'Bước ba, phối hợp thông minh với vô cùng bé tương đương: vì 1 trừ cos x là toàn bộ mẫu số của thương nên ta thay ngay bằng 1 phần 2 nhân x bình phương, rồi nghịch đảo 1 phần 2 lên tử số thành nhân 2.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch1-infinitesimals-hierarchy',
                  role: 'related',
                  whyUsed: 'Thay thế mẫu số trong thương bằng VCB tương đương để biến mẫu lượng giác thành đa thức đơn giản x^2.',
                  mappings: [
                    { symbolLatex: tex`1 - \cos x`, expressionLatex: tex`\frac{x^2}{2}`, note: 'Thay ở toàn bộ mẫu số' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mẫu số đã trở thành đơn thức siêu gọn $x^2$!`,
                whyThisStep: tex`Phối hợp L'Hôpital + VCB giúp giảm bậc đạo hàm và làm biểu thức gọn đi một nửa.`,
                pitfallToAvoid: tex`Chia cho $\frac{1}{2}$ dưới mẫu mà viết nhầm thành $\frac{1}{2}$ trên tử thay vì $2$ trên tử.`
              }
            },
            {
              stepIndex: 4,
              title: 'Bình phương hoàn chỉnh trên tử số (hoặc L\'Hôpital lần 2) để lộ VCB',
              actionTag: 'L\'Hôpital lần 2',
              latex: tex`\text{Kiểm tra } \frac{0}{0}: \frac{2(1 + 1 - 2)}{0} = \frac{0}{0} \xrightarrow{\text{L'H lần 2}} J = \lim_{x \to 0} \frac{\left[2(e^x + e^{-x} - 2)\right]'}{(x^2)'} = \lim_{x \to 0} \frac{\hlR{2(e^x - e^{-x})}}{\hlR{2x}}`,
              transitionLabel: 'Kiểm tra đúng dạng 0/0 rồi đạo hàm tử và mẫu lần 2',
              explanation: tex`Tại $x = 0$, tử số $2(1 + 1 - 2) = 0$ và mẫu $0^2 = 0$, vẫn đúng dạng $\frac{0}{0}$. Áp dụng Quy tắc L'Hôpital lần thứ hai: đạo hàm tử là $2(e^x - e^{-x})$, đạo hàm mẫu là $2x$.`,
              narrationText: 'Bước bốn, kiểm tra lại tại x bằng 0 vẫn có dạng 0 chia 0, ta áp dụng quy tắc L Hôpital lần thứ hai. Đạo hàm tử số được 2 nhân mở ngoặc e mũ x trừ e mũ trừ x đóng ngoặc, chia cho đạo hàm mẫu số là 2 x.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch1-lhopital-taylor-limits',
                  role: 'primary',
                  whyUsed: 'Áp dụng L\'Hôpital lần 2 sau khi đã xác nhận biểu thức vẫn mang dạng 0/0.',
                  mappings: [
                    { symbolLatex: tex`f_1'(x)`, expressionLatex: tex`2(e^x - e^{-x})`, note: 'Đạo hàm hằng số -2 bằng 0, (e^{-x})\' = -e^{-x}' },
                    { symbolLatex: tex`g_1'(x)`, expressionLatex: tex`2x`, note: 'Đạo hàm của x^2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Số $2$ ở tử và mẫu có thể rút gọn ngay!`,
                whyThisStep: tex`Sau lần L'Hôpital thứ 2, mẫu số chỉ còn bậc nhất $x$, tức là không còn triệt tiêu bậc cao nữa!`,
                pitfallToAvoid: tex`Lười kiểm tra điều kiện $\frac{0}{0}$ trước khi L'Hôpital lần 2.`
              }
            },
            {
              stepIndex: 5,
              title: 'Rút gọn thừa số 2 và đặt e^{-x} đưa tử số về dạng chuẩn (e^{2x} − 1)',
              actionTag: 'Rút gọn & Đặt e^{-x}',
              latex: tex`J = \lim_{x \to 0} \frac{\hlC{2}(e^x - e^{-x})}{\hlC{2}x} = \lim_{x \to 0} \frac{\hlR{e^{-x}(e^{2x} - 1)}}{x}`,
              transitionLabel: 'Giản ước số 2 và đặt e^{-x} làm nhân tử chung trên tử',
              explanation: tex`Giản ước số $2$ ở tử và mẫu, sau đó đặt $e^{-x}$ ra ngoài trên tử: vì $e^{-x} \cdot e^{2x} = e^{-x + 2x} = e^x$, nên $e^x - e^{-x} = e^{-x}(e^{2x} - 1)$.`,
              narrationText: 'Bước năm, giản ước thừa số 2 ở cả tử và mẫu, sau đó đặt e mũ trừ x ra ngoài làm nhân tử chung trên tử số, bên trong ngoặc xuất hiện cụm vô cùng bé chuẩn e mũ 2 x trừ đi 1.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: 'Quy tắc nhân lũy thừa cùng cơ số e^{-x} * e^{2x} = e^x.',
                  mappings: [
                    { symbolLatex: tex`a^m \cdot a^n`, expressionLatex: tex`e^{-x} \cdot e^{2x} = e^x`, note: 'Kiểm tra phép đặt nhân tử chung' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Xuất hiện dạng chuẩn $e^u - 1$ với $u = 2x \to 0$!`,
                whyThisStep: tex`Hoặc bạn dùng VCB $e^{2x} - 1 \sim 2x$, hoặc L'Hôpital thêm 1 dòng $\frac{e^x + e^{-x}}{1}$ đều ra ngay đáp số!`,
                pitfallToAvoid: tex`Đặt $e^{-x}$ ra khỏi $e^x$ nhưng viết nhầm số mũ còn lại là $e^x$ thay vì $e^{2x}$.`
              }
            },
            {
              stepIndex: 6,
              title: 'Thay VCB e^{2x} − 1 ~ 2x, giản ước x và chốt đáp án J = 2',
              actionTag: 'Thay VCB & Kết luận',
              latex: tex`J = \lim_{x \to 0} \frac{e^{-x} \cdot \hlR{2\hlC{x}}}{\hlC{x}} = \lim_{x \to 0} \left(2 e^{-x}\right) = 2 \cdot \hlA{e^0} = \hlR{2}`,
              transitionLabel: 'Áp dụng e^{2x} - 1 ~ 2x, rút gọn x và thay e⁰ = 1',
              explanation: tex`Khi $x \to 0$, $u = 2x \to 0$ nên $e^{2x} - 1 \sim 2x$. Thay vào tích trên tử, giản ước $x \neq 0$ với mẫu số, rồi thay $x = 0$ ($e^0 = 1$) ta thu được $J = 2 \cdot 1 = 2$.`,
              narrationText: 'Bước sáu, thay vô cùng bé tương đương e mũ 2 x trừ 1 bằng 2 x vào tích trên tử số, giản ước x ở cả tử và mẫu, rồi thay x bằng 0 với e mũ 0 bằng 1, ta chốt được kết quả cuối cùng J bằng 2.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-lim-infinitesimals-basic',
                  role: 'prerequisite',
                  whyUsed: 'Công thức VCB cơ bản: e^u - 1 ~ u khi u = 2x -> 0.',
                  mappings: [
                    { symbolLatex: tex`e^u - 1`, expressionLatex: tex`e^{2x} - 1 \sim 2x`, note: 'VCB bậc nhất' }
                  ]
                },
                {
                  formulaId: 'pre-pow-zero-neg-frac',
                  role: 'prerequisite',
                  whyUsed: 'Mọi cơ số khác 0 mũ 0 đều bằng 1: e^0 = 1.',
                  mappings: [
                    { symbolLatex: tex`a^0`, expressionLatex: tex`e^0 = 1`, note: 'Giá trị tại x = 0' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cả cách Maclaurin ($e^x - e^{-x} - 2x = \frac{x^3}{3} + o(x^3)$ chia $x - \sin x = \frac{x^3}{6} + o(x^3)$) cũng cho đúng $\frac{1/3}{1/6} = 2$!`,
                whyThisStep: tex`Kiểm tra chéo bằng nhẩm hệ số Maclaurin bậc 3 trong đầu mất 3 giây giúp bạn tự tin 100% đáp án $J = 2$ không thể sai!`,
                pitfallToAvoid: tex`Thay nhầm $e^0 = 0$ làm đáp số biến thành $0$!`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'calc1-ch1-q7-1',
          question: tex`Dùng khai triển Maclaurin hoặc Quy tắc L'Hôpital, giá trị của giới hạn $\lim_{x \to 0} \frac{e^x - 1 - x - \frac{x^2}{2}}{x^3}$ bằng bao nhiêu?`,
          options: [
            tex`$\frac{1}{2}$`,
            tex`$\frac{1}{3}$`,
            tex`$\frac{1}{6}$`,
            tex`$0$`
          ],
          correctIndex: 2,
          explanation: tex`Khai triển Maclaurin của $e^x$ đến bậc $3$ là $e^x = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + o(x^3)$. Trừ đi $1 + x + \frac{x^2}{2}$ trên tử còn đúng $\frac{x^3}{3!} + o(x^3) = \frac{1}{6}x^3 + o(x^3)$, chia cho $x^3$ khi $x \to 0$ ra ngay $\frac{1}{6}$!`
        },
        {
          id: 'calc1-ch1-q7-2',
          question: tex`Một sinh viên tính $\lim_{x \to 1} \frac{x^2 + 1}{x - 1}$ bằng cách dùng L'Hôpital: $\lim_{x \to 1} \frac{(x^2 + 1)'}{(x - 1)'} = \lim_{x \to 1} \frac{2x}{1} = 2$. Lời giải này sai ở đâu?`,
          options: [
            tex`Đạo hàm của $x^2 + 1$ phải bằng $2x + 1$`,
            tex`Tại $x = 1$, tử số bằng $1^2 + 1 = 2 \neq 0$ còn mẫu bằng $0$, biểu thức có dạng $\frac{2}{0}$ (KHÔNG phải dạng vô định $\frac{0}{0}$ hay $\frac{\infty}{\infty}$) nên CẤM dùng L'Hôpital!`,
            tex`Phải dùng công thức đạo hàm của thương $(u/v)'$ thay vì $u'/v'$`,
            tex`Quy tắc L'Hôpital chỉ áp dụng được khi $x \to 0$, không áp dụng được khi $x \to 1$`
          ],
          correctIndex: 1,
          explanation: tex`Quy tắc L'Hôpital **CHỈ ĐƯỢC PHÉP** áp dụng khi biểu thức thực sự có dạng vô định $\frac{0}{0}$ hoặc $\frac{\infty}{\infty}$! Ở đây tử tiến về $2 \neq 0$ và mẫu tiến về $0$, nên giới hạn một bên là $+\infty$ (khi $x \to 1^+$) và $-\infty$ (khi $x \to 1^-$), giới hạn không tồn tại!`
        }
      ]
    }
  ];

  if (typeof window !== 'undefined' && window.MathRegistry) {
    window.MathRegistry.registerFormulas(FORMULAS);
  }
})();
