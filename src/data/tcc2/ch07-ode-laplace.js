(function () {
  'use strict';
  const tex = String.raw;

  const FORMULAS = [
    // =========================================================================
    // 1. PTVP CẤP 1 TÁCH BIẾN & PTVP ĐẲNG CẤP (THUẦN NHẤT y' = f(y/x))
    // =========================================================================
    {
      id: 'tcc2-ch7-ode1-separable-homogeneous',
      kind: 'main',
      courseId: 'tcc2',
      chapterId: 'tcc2-ch7-ode-laplace',
      order: 1,
      title: 'Phương trình vi phân cấp 1 tách biến & Phương trình đẳng cấp (thuần nhất)',
      shortTitle: 'PTVP cấp 1 tách biến & đẳng cấp',
      level: 'co-ban',
      universityTopic: 'Phương trình vi phân — PTVP cấp 1 cơ bản',
      formulaLatex: tex`\text{Tách biến: } f(x)\,dx = g(y)\,dy \implies \int f(x)\,dx = \int g(y)\,dy + C \qquad \Big| \qquad \text{Đẳng cấp: } y' = \varphi\!\left(\frac{y}{x}\right) \xrightarrow{u = \frac{y}{x}} y' = u + x u'`,
      conditionsLatex: tex`g(y) \neq 0 \text{ khi chia hai vế (cần thử riêng nghiệm kỳ dị } g(y) = 0\text{)};\quad x \neq 0 \text{ khi đặt } u = \frac{y}{x}`,
      plainLanguage: tex`**Phương trình tách biến** giống như việc "dọn phòng": bạn đưa toàn bộ những gì chứa chữ $x$ và $dx$ sang một vế, toàn bộ những gì chứa chữ $y$ và $dy$ sang vế kia, rồi lấy nguyên hàm hai vế là xong! Còn **phương trình đẳng cấp** là dạng mà mọi số hạng đều có cùng "tổng bậc" của $x$ và $y$ (như $x^2$, $xy$, $y^2$ đều bậc 2): bạn chỉ cần chia cho lũy thừa của $x$ rồi đặt ẩn phụ tỷ số $u = \frac{y}{x}$ (tức $y = u \cdot x$, đạo hàm tích ra $y' = u + x u'$), lập tức phương trình tự động biến thành dạng tách biến theo $u$ và $x$!`,
      miniExampleLatex: tex`y' = \frac{x}{y} \implies \frac{dy}{dx} = \frac{x}{y} \implies y\,dy = x\,dx \implies \frac{y^2}{2} = \frac{x^2}{2} + C_1 \implies y^2 - x^2 = C`,
      miniExampleNote: tex`Viết $y' = \frac{dy}{dx}$, nhân chéo để gom $y\,dy$ sang trái, $x\,dx$ sang phải rồi lấy nguyên hàm từng vế.`,
      variants: [
        {
          title: 'Dạng tách biến tổng quát f₁(x)·g₁(y) dx + f₂(x)·g₂(y) dy = 0 (Kiểm tra nghiệm kỳ dị!)',
          latex: tex`f_1(x)g_1(y)\,dx + f_2(x)g_2(y)\,dy = 0 \xrightarrow{: \, f_2(x)g_1(y)} \frac{f_1(x)}{f_2(x)}\,dx + \frac{g_2(y)}{g_1(y)}\,dy = 0`,
          note: tex`**Cực kỳ quan trọng:** Trước khi chia hai vế cho $g_1(y)$, phải xét riêng phương trình $g_1(y) = 0$. Nếu $y = y_0$ thỏa mãn đề bài thì $y = y_0$ là **nghiệm kỳ dị** (thường không nằm trong họ nghiệm tổng quát)!`
        },
        {
          title: 'Dạng đưa về tách biến nhờ ẩn phụ tuyến tính y\' = f(ax + by + c)',
          latex: tex`y' = f(ax + by + c) \quad (b \neq 0) \xrightarrow{\text{Đặt } u = ax + by + c} u' = a + b y' = a + b f(u) \implies \frac{du}{a + b f(u)} = dx`,
          note: tex`Khi $x$ và $y$ bị nhốt chung trong một tổ hợp bậc nhất $(ax + by + c)$ như $\sin(x+y)$ hay $(2x - y + 1)^2$, đặt cả ruột đó bằng $u$ sẽ tách biến ngay lập tức.`
        },
        {
          title: 'Phương trình đẳng cấp dạng vi phân M(x, y) dx + N(x, y) dy = 0 (M, N cùng bậc thuần nhất k)',
          latex: tex`M(tx, ty) = t^k M(x, y),\; N(tx, ty) = t^k N(x, y) \xrightarrow{y = ux \implies dy = u\,dx + x\,du} \frac{dx}{x} + \frac{N(1, u)}{M(1, u) + u N(1, u)}\,du = 0`,
          note: tex`Nếu $N(x, y)$ gọn hơn thì đặt $y = u x$; ngược lại nếu $M(x, y)$ gọn hơn thì đặt $x = v y \implies dx = v\,dy + y\,dv$ để tích phân nhẹ hơn nhiều.`
        }
      ],
      patternRecognition: [
        tex`Vế phải tách được thành tích hoặc thương của một hàm thuần theo $x$ với một hàm thuần theo $y$: $y' = f(x)\cdot h(y)$.`,
        tex`Đề bài xuất hiện sẵn cụm phân số $\frac{y}{x}$, $\tan\frac{y}{x}$, $e^{y/x}$ hoặc mọi hạng tử đa thức/căn thức có cùng tổng số mũ của $x$ và $y$ (ví dụ $x^2 + xy - y^2$).`,
        tex`Xuất hiện bài toán Cauchy kèm điều kiện ban đầu $y(x_0) = y_0$ để tìm hằng số $C$ cụ thể.`
      ],
      patternKeywords: ['ptvp tach bien', 'phuong trinh vi phan cap 1', 'ptvp dang cap', 'thuan nhat', 'u = y/x', 'bai toan cauchy'],
      examTips: [
        tex`Khi nguyên hàm hai vế đều có chứa $\ln|\dots|$, hãy viết hằng số $C$ dưới dạng $\ln|C|$ (với $C \neq 0$) rồi gộp logarit $\ln|A| + \ln|C| = \ln|CA|$ để khử $\ln$ cực đẹp!`,
        tex`Với bài toán Cauchy $y(x_0) = y_0$, nên thay $(x_0, y_0)$ ngay sau khi lấy nguyên hàm xong để tìm số $C$ trước rồi mới rút gọn biểu thức — nhanh và ít sai hơn rút gọn chữ $C$ tổng quát.`
      ],
      classicMistakes: [
        tex`Khi đặt $y = u \cdot x$ trong phương trình đẳng cấp, rất nhiều sinh viên đạo hàm sai thành $y' = u'$ (quên quy tắc đạo hàm tích $(u \cdot x)' = u' \cdot x + u \cdot 1 = u + x u'$!).`,
        tex`Chia hai vế cho $y$ (hoặc $y - 1$) mà quên thử lại xem $y = 0$ (hoặc $y = 1$) có phải là nghiệm của phương trình hay không, dẫn đến mất nghiệm trong bài tự luận.`
      ],
      prerequisiteIds: [
        'pre-deriv-rules',
        'pre-int-basic-table',
        'pre-log-product-quotient-power',
        'pre-alg-transpose'
      ],
      relatedFormulaIds: [
        'calc1-ch5-differential-table',
        'tcc2-ch7-ode1-linear-bernoulli'
      ],
      workedExamples: [
        {
          id: 'tcc2-ch7-ex-sep-1',
          difficulty: 'de',
          title: 'Giải bài toán Cauchy cho PTVP tách biến có điều kiện đầu',
          problemStatement: tex`Giải bài toán giá trị ban đầu (bài toán Cauchy): $(1 + x^2)y' - 2xy = 0$ thỏa mãn $y(0) = 3$.`,
          problemLatex: tex`\begin{cases} (1 + x^2)y' - 2xy = 0 \\ y(0) = 3 \end{cases}`,
          goalSummary: tex`Chuyển $y'$ về $\frac{dy}{dx}$, phân ly hoàn toàn biến $y$ sang vế trái, biến $x$ sang vế phải, lấy nguyên hàm logarit và thay $y(0) = 3$ để tìm nghiệm riêng duy nhất.`,
          finalAnswerLatex: tex`y(x) = 3(1 + x^2)`,
          steps: [
            {
              stepIndex: 1,
              title: 'Chuyển vế và viết đạo hàm y\' dưới dạng thương vi phân dy/dx',
              actionTag: 'Viết y\' = dy/dx & chuyển vế',
              latex: tex`(1 + x^2)\hlT{\frac{dy}{dx}} = \hlM{2xy}`,
              transitionLabel: 'Đề bài xuất phát: chuyển -2xy sang vế phải đổi thành +2xy',
              explanation: tex`Chuyển hạng tử $-2xy$ sang vế phải đổi dấu thành $+2xy$, đồng thời thay ký hiệu $y'$ bằng thương vi phân $\frac{dy}{dx}$ để chuẩn bị tách $dx$ và $dy$ về hai phía.`,
              narrationText: 'Bước một, ta chuyển trừ 2 x y sang vế phải đổi dấu thành dương 2 x y, đồng thời viết y phẩy dưới dạng d y trên d x để chuẩn bị tách biến.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch7-ode1-separable-homogeneous',
                  role: 'primary',
                  whyUsed: 'Đưa phương trình về dạng tích để chuẩn bị phân ly biến x và biến y.',
                  mappings: [
                    { symbolLatex: tex`y'`, expressionLatex: tex`\frac{dy}{dx}`, note: 'Ký hiệu Leibniz' }
                  ]
                },
                {
                  formulaId: 'pre-alg-transpose',
                  role: 'prerequisite',
                  whyUsed: 'Chuyển hạng tử -2xy qua dấu bằng phải đổi dấu thành +2xy.',
                  mappings: [
                    { symbolLatex: tex`-2xy`, expressionLatex: tex`+2xy`, note: 'Chuyển sang vế phải' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Phương trình chỉ gồm hai cụm nhân/chia giữa các biểu thức thuần $x$ là $(1+x^2), 2x$ và thuần $y$.`,
                whyThisStep: tex`Viết $y' = \frac{dy}{dx}$ giúp ta thao tác nhân chéo $dx$ và chia $y$ một cách trực quan không bao giờ nhầm vế.`,
                pitfallToAvoid: tex`Quên đổi dấu $-2xy$ khi chuyển sang vế phải sẽ làm kết quả bị nghịch đảo thành $\frac{3}{1+x^2}$!`
              }
            },
            {
              stepIndex: 2,
              title: 'Kiểm tra y = 0 rồi chia tách biến y sang trái, biến x sang phải',
              actionTag: 'Phân ly biến số x và y',
              latex: tex`\hlR{\frac{1}{y}\,dy} = \hlR{\frac{2x}{1 + x^2}\,dx} \qquad (y \neq 0)`,
              transitionLabel: 'Chia hai vế cho y(1 + x^2) và nhân dx sang vế phải',
              explanation: tex`Do điều kiện ban đầu yêu cầu $y(0) = 3 \neq 0$, nghiệm cần tìm khác $0$ lân cận điểm đầu (và $1 + x^2 \ge 1 > 0$ với mọi $x \in \mathbb{R}$). Chia hai vế cho $y(1 + x^2)$ và nhân $dx$ lên phải, vế trái chỉ còn biến $y$, vế phải chỉ còn biến $x$.`,
              narrationText: 'Bước hai, vì điều kiện ban đầu y tại 0 bằng 3 khác 0 và 1 cộng x bình luôn dương, ta chia hai vế cho y nhân 1 cộng x bình. Lúc này vế trái chỉ còn 1 phần y d y, vế phải chỉ còn 2 x phần 1 cộng x bình d x.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch7-ode1-separable-homogeneous',
                  role: 'primary',
                  whyUsed: 'Phân ly hoàn toàn g(y)dy sang một vế và f(x)dx sang vế đối diện.',
                  mappings: [
                    { symbolLatex: tex`g(y)\,dy`, expressionLatex: tex`\frac{1}{y}\,dy`, note: 'Vế thuần biến y' },
                    { symbolLatex: tex`f(x)\,dx`, expressionLatex: tex`\frac{2x}{1+x^2}\,dx`, note: 'Vế thuần biến x' }
                  ]
                },
                {
                  formulaId: 'pre-arith-frac-muldiv',
                  role: 'prerequisite',
                  whyUsed: 'Chia cả hai vế cho tích y(1 + x^2) khác 0.',
                  mappings: [
                    { symbolLatex: tex`1 + x^2`, expressionLatex: tex`\ge 1 > 0,\;\forall x`, note: 'Mẫu số luôn khác 0' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mỗi vế chỉ được phép chứa DUY NHẤT một chữ cái biến số ($y$ bên trái, $x$ bên phải).`,
                whyThisStep: tex`Chỉ khi biến đã tách rời 100% thì ta mới được lấy dấu tích phân $\int$ độc lập cho từng bên.`,
                pitfallToAvoid: tex`Để sót $dx$ hoặc $dy$ nằm dưới mẫu số (như $\frac{y}{dy}$) là lỗi nặng: $dx$ và $dy$ bắt buộc phải nằm trên tử!`
              }
            },
            {
              stepIndex: 3,
              title: 'Lấy nguyên hàm hai vế và đưa 2x dx vào vi phân d(1 + x²)',
              actionTag: 'Lấy tích phân & đưa vào vi phân',
              latex: tex`\int \frac{1}{y}\,dy = \int \frac{\hlT{2x\,dx}}{1 + x^2} = \int \frac{\hlR{d(1 + x^2)}}{1 + x^2}`,
              transitionLabel: 'Đặt dấu nguyên hàm hai vế, nhận ra (1 + x^2)\' = 2x',
              explanation: tex`Lấy nguyên hàm hai vế. Ở vế phải, nhận thấy đạo hàm của mẫu số là $(1 + x^2)' = 0 + 2x = 2x$ khớp y hệt tử số, nên ta gộp $2x\,dx = d(1 + x^2)$.`,
              narrationText: 'Bước ba, ta lấy nguyên hàm cả hai vế. Ở vế phải, đạo hàm của mẫu số 1 cộng x bình chính bằng 2 x trên tử, nên ta đưa 2 x d x vào trong vi phân d của 1 cộng x bình.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-differential-table',
                  role: 'related',
                  whyUsed: 'Sử dụng công thức đưa vào vi phân u\'(x)dx = d(u(x)) cho mẫu u = 1 + x^2.',
                  mappings: [
                    { symbolLatex: tex`u(x)`, expressionLatex: tex`1 + x^2`, note: 'Biểu thức mẫu số' },
                    { symbolLatex: tex`du`, expressionLatex: tex`2x\,dx`, note: 'Khớp hoàn toàn tử số' }
                  ]
                },
                {
                  formulaId: 'pre-deriv-power-rad',
                  role: 'prerequisite',
                  whyUsed: 'Tính đạo hàm (1 + x^2)\' = 2x.',
                  mappings: [
                    { symbolLatex: tex`(x^2)'`, expressionLatex: tex`2x`, note: 'Hạ mũ 2 xuống' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Phân thức có tử số chính là đạo hàm của mẫu số: dạng vàng $\int \frac{u'}{u}\,dx = \ln|u| + C$.`,
                whyThisStep: tex`Đưa thẳng vào vi phân giúp nhẩm ra ngay logarit tự nhiên mà không cần đặt ẩn phụ rườm rà.`,
                pitfallToAvoid: tex`Nhầm nguyên hàm $\int \frac{2x}{1+x^2}\,dx$ sang $\arctan x$ (chỉ khi trên tử là hằng số $\int \frac{1}{1+x^2}\,dx$ mới ra $\arctan x$!).`
              }
            },
            {
              stepIndex: 4,
              title: 'Tính nguyên hàm logarit hai vế với mẹo đặt hằng số ln|C|',
              actionTag: 'Tính nguyên hàm ln & gộp hằng số',
              latex: tex`\hlR{\ln|y|} = \hlR{\ln(1 + x^2)} + \hlM{\ln|C|} \qquad (C \neq 0)`,
              transitionLabel: 'Áp dụng ∫ (du/u) = ln|u| và chọn hằng số dạng ln|C|',
              explanation: tex`Áp dụng bảng nguyên hàm $\int \frac{du}{u} = \ln|u|$. Vì $1 + x^2 > 0$ nên không cần trị tuyệt đối ở $\ln(1 + x^2)$. Đặc biệt, do cả hai vế đều là hàm $\ln$, ta viết hằng số cộng là $\ln|C|$ (với $C \neq 0$) để lát nữa gộp logarit cực gọn.`,
              narrationText: 'Bước bốn, nguyên hàm của 1 phần y là lô-ga-rít tự nhiên trị tuyệt đối của y, còn vế phải ra lô-ga-rít tự nhiên của 1 cộng x bình. Vì hai vế đều có ln, ta khéo léo viết hằng số tích phân dưới dạng ln trị tuyệt đối của C.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Công thức nguyên hàm cơ bản ∫ (1/u) du = ln|u| + const.',
                  mappings: [
                    { symbolLatex: tex`\int \frac{dy}{y}`, expressionLatex: tex`\ln|y|`, note: 'Vế trái' },
                    { symbolLatex: tex`\int \frac{d(1+x^2)}{1+x^2}`, expressionLatex: tex`\ln(1+x^2)`, note: 'Vế phải (1+x^2 > 0)' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mọi số hạng sau khi lấy nguyên hàm đều nằm trong hàm $\ln$.`,
                whyThisStep: tex`Vì hàm $\ln|C|$ quét hết mọi giá trị thực từ $-\infty$ đến $+\infty$ khi $C \neq 0$, viết $+\ln|C|$ hoàn toàn tương đương với $+C_1$ nhưng rút gọn nhanh gấp 3 lần!`,
                pitfallToAvoid: tex`Viết thiếu trị tuyệt đối ở $\ln|y|$ khiến mất nhánh nghiệm âm khi điều kiện đầu cho $y_0 < 0$.`
              }
            },
            {
              stepIndex: 5,
              title: 'Gộp tổng hai logarit thành logarit của tích và khử ln hai vế',
              actionTag: 'Gộp ln(A) + ln(B) = ln(AB)',
              latex: tex`\ln|y| = \hlT{\ln\!\big(|C|(1 + x^2)\big)} \implies |y| = |C|(1 + x^2) \implies \hlR{y = C(1 + x^2)}`,
              transitionLabel: 'Dùng ln M + ln N = ln(M·N) rồi bỏ dấu trị tuyệt đối vào C ∈ ℝ',
              explanation: tex`Dùng quy tắc $\ln M + \ln N = \ln(MN)$ cho vế phải: $\ln(1 + x^2) + \ln|C| = \ln\big(|C|(1 + x^2)\big)$. Vì hàm $\ln$ đơn ánh nên $|y| = |C|(1 + x^2)$, suy ra $y = \pm |C|(1 + x^2)$. Cho hằng số $C$ nhận cả dấu âm, dương và cả $C = 0$ (vì $y = 0$ cũng thỏa đề bài), ta thu được họ nghiệm tổng quát $y = C(1 + x^2)$ với mọi $C \in \mathbb{R}$.`,
              narrationText: 'Bước năm, áp dụng quy tắc tổng hai lô-ga-rít bằng lô-ga-rít của một tích, vế phải gộp thành ln của trị tuyệt đối C nhân 1 cộng x bình. Khử ln hai vế và gộp cả dấu cộng trừ lẫn trường hợp C bằng 0, ta được nghiệm tổng quát y bằng C nhân mở ngoặc 1 cộng x bình đóng ngoặc.',
              durationMs: 4700,
              formulaRefs: [
                {
                  formulaId: 'pre-log-product-quotient-power',
                  role: 'prerequisite',
                  whyUsed: 'Gộp tổng hai logarit cùng cơ số e: ln(1 + x^2) + ln|C| = ln(|C|(1 + x^2)).',
                  mappings: [
                    { symbolLatex: tex`M`, expressionLatex: tex`1 + x^2`, note: 'Biểu thức thứ nhất' },
                    { symbolLatex: tex`N`, expressionLatex: tex`|C|`, note: 'Hằng số dương' }
                  ]
                },
                {
                  formulaId: 'pre-alg-abs-value',
                  role: 'prerequisite',
                  whyUsed: 'Phá trị tuyệt đối |y| = |C|(1 + x^2) <=> y = ±|C|(1 + x^2) = C(1 + x^2).',
                  mappings: [
                    { symbolLatex: tex`\pm |C|`, expressionLatex: tex`C \in \mathbb{R}`, note: 'Gộp cả nghiệm y = 0 ứng với C = 0' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dạng $\ln|A| = \ln|B| \iff A = \pm B$.`,
                whyThisStep: tex`Nhận lại cả giá trị $C = 0$ giúp thu hồi luôn nghiệm $y = 0$ đã tạm chia ở Bước 2!`,
                pitfallToAvoid: tex`Lỗi sai kinh điển: từ $\ln|y| = \ln(1+x^2) + C$ lại hạ bừa thành $y = (1+x^2) + C$ (hàm mũ của tổng phải là TÍCH $e^{\ln(1+x^2) + C} = e^C(1+x^2)$, không bao giờ là tổng!).`
              }
            },
            {
              stepIndex: 6,
              title: 'Thay điều kiện ban đầu y(0) = 3 để xác định hằng số C và chốt nghiệm riêng',
              actionTag: 'Giải điều kiện Cauchy y(0) = 3',
              latex: tex`y(\hlA{0}) = C(1 + \hlA{0}^2) = \hlA{3} \implies \hlR{C = 3} \implies \hlR{y(x) = 3(1 + x^2)}`,
              transitionLabel: 'Thay x = 0 và y = 3 vào nghiệm tổng quát',
              explanation: tex`Thay $x = 0$ và $y = 3$ vào họ nghiệm tổng quát $y = C(1 + x^2)$: ta được $3 = C(1 + 0) \implies C = 3$. Vậy nghiệm riêng duy nhất của bài toán Cauchy là $y(x) = 3(1 + x^2) = 3 + 3x^2$.`,
              narrationText: 'Bước sáu, thay điều kiện ban đầu x bằng 0 và y bằng 3 vào họ nghiệm tổng quát, ta tìm được hằng số C bằng 3. Vậy nghiệm riêng duy nhất của bài toán là y bằng 3 nhân mở ngoặc 1 cộng x bình đóng ngoặc.',
              durationMs: 4100,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch7-ode1-separable-homogeneous',
                  role: 'primary',
                  whyUsed: 'Xác định hằng số C từ điều kiện ban đầu y(x_0) = y_0.',
                  mappings: [
                    { symbolLatex: tex`x_0`, expressionLatex: tex`0`, note: 'Hoành độ điểm đầu' },
                    { symbolLatex: tex`y_0`, expressionLatex: tex`3`, note: 'Tung độ điểm đầu' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đề bài cho $y(0) = 3$ nên kết quả cuối cùng KHÔNG ĐƯỢC còn chữ $C$ tự do!`,
                whyThisStep: tex`Thử lại cực nhanh: $y(0) = 3(1+0) = 3$ (đúng) và $(1+x^2)(6x) - 2x\cdot 3(1+x^2) = 0$ (đúng 100%!).`,
                pitfallToAvoid: tex`Nhầm vị trí $x_0$ và $y_0$: trong ký hiệu $y(0) = 3$ thì số trong ngoặc là $x = 0$, số sau dấu bằng là $y = 3$.`
              }
            }
          ]
        },
        {
          id: 'tcc2-ch7-ex-hom-2',
          difficulty: 'trung-binh',
          title: 'Giải phương trình vi phân đẳng cấp bằng phép thế u = y/x',
          problemStatement: tex`Tìm nghiệm tổng quát của phương trình vi phân trên miền $x > 0$: $x y' = y + x e^{y/x}$.`,
          problemLatex: tex`x y' = y + x e^{\frac{y}{x}} \quad (x > 0)`,
          goalSummary: tex`Chia hai vế cho $x$ để xuất hiện thuần tỷ số $\frac{y}{x}$, đặt $u = \frac{y}{x} \implies y' = u + x u'$, khử $u$ hai vế để đưa về tách biến theo $u$ và $x$.`,
          finalAnswerLatex: tex`y = -x \ln|\ln x + C| \quad (\text{hoặc } e^{-y/x} + \ln x = C)`,
          steps: [
            {
              stepIndex: 1,
              title: 'Chia hai vế cho x > 0 để đưa về dạng chuẩn y\' = φ(y/x)',
              actionTag: 'Chia cho x > 0 nhận diện đẳng cấp',
              latex: tex`y' = \hlR{\frac{y}{x}} + \frac{\hlC{x} e^{y/x}}{\hlC{x}} \implies y' = \hlT{\frac{y}{x}} + e^{\hlT{y/x}}`,
              transitionLabel: 'Chia cả hai vế của đề bài cho x > 0',
              explanation: tex`Với $x > 0$, chia cả hai vế cho $x$. Thừa số $x$ trước $e^{y/x}$ tự triệt tiêu, phương trình hiện rõ dạng chuẩn đẳng cấp $y' = \varphi\left(\frac{y}{x}\right)$ trong đó biến $x, y$ chỉ xuất hiện qua tỷ số $\frac{y}{x}$.`,
              narrationText: 'Bước một, với x dương, ta chia cả hai vế của phương trình cho x. Lúc này vế phải trở thành y trên x cộng e mũ y trên x, hiện rõ dạng phương trình đẳng cấp chuẩn mực.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch7-ode1-separable-homogeneous',
                  role: 'primary',
                  whyUsed: 'Đưa phương trình về dạng chuẩn y\' = φ(y/x) để kiểm chứng tính đẳng cấp.',
                  mappings: [
                    { symbolLatex: tex`\varphi\!\left(\frac{y}{x}\right)`, expressionLatex: tex`\frac{y}{x} + e^{y/x}`, note: 'Vế phải chỉ phụ thuộc tỷ số y/x' }
                  ]
                },
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Tách phân số (y + x e^(y/x)) / x thành y/x + e^(y/x).',
                  mappings: [
                    { symbolLatex: tex`\frac{A + B}{x}`, expressionLatex: tex`\frac{y}{x} + e^{y/x}`, note: 'Chia từng số hạng cho x' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cụm mũ $e^{y/x}$ là "biển báo giao thông" rõ nhất bắt buộc phải đặt $u = \frac{y}{x}$!`,
                whyThisStep: tex`Cô lập $y'$ ở vế trái giúp chuẩn bị thay công thức $y' = u + x u'$ ở bước kế tiếp.`,
                pitfallToAvoid: tex`Quên chia số hạng đầu $y$ cho $x$ (viết nhầm thành $y' = y + e^{y/x}$).`
              }
            },
            {
              stepIndex: 2,
              title: 'Đặt ẩn phụ u(x) = y/x ⇔ y = u·x và tính đạo hàm tích y\' = u + x·u\'',
              actionTag: 'Đặt y = u·x => y\' = u + x·u\'',
              latex: tex`\text{Đặt } \hlM{u = \frac{y}{x}} \iff y = u \cdot x \implies y' = (u \cdot x)' = u' \cdot x + u \cdot (x)' = \hlR{u + x u'}`,
              transitionLabel: 'Đạo hàm hai vế của y = u(x)·x theo biến x bằng quy tắc tích',
              explanation: tex`Đặt hàm mới $u(x) = \frac{y(x)}{x}$, nhân chéo được $y = u \cdot x$. Vì cả $u$ và $x$ đều phụ thuộc $x$, áp dụng quy tắc đạo hàm của một tích $(u \cdot x)' = u' x + u \cdot 1 = u + x u'$.`,
              narrationText: 'Bước hai, đặt u bằng y trên x, hay tương đương y bằng u nhân x. Lấy đạo hàm hai vế theo biến x bằng quy tắc đạo hàm của tích, ta được y phẩy bằng u cộng x nhân u phẩy.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch7-ode1-separable-homogeneous',
                  role: 'primary',
                  whyUsed: 'Phép đổi biến chuẩn giải mọi phương trình vi phân đẳng cấp cấp 1.',
                  mappings: [
                    { symbolLatex: tex`u`, expressionLatex: tex`\frac{y}{x}`, note: 'Ẩn phụ mới' },
                    { symbolLatex: tex`y'`, expressionLatex: tex`u + x u'`, note: 'Biểu diễn đạo hàm y\' theo u và u\'' }
                  ]
                },
                {
                  formulaId: 'pre-deriv-rules',
                  role: 'prerequisite',
                  whyUsed: 'Quy tắc đạo hàm tích (u·v)\' = u\'v + uv\' với v = x (v\' = 1).',
                  mappings: [
                    { symbolLatex: tex`u`, expressionLatex: tex`u(x)`, note: 'Thừa số thứ nhất' },
                    { symbolLatex: tex`v`, expressionLatex: tex`x \implies v' = 1`, note: 'Thừa số thứ hai' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$y = u \cdot x$ là tích của HAI hàm theo $x$, không phải hằng số nhân $x$!`,
                whyThisStep: tex`Số hạng $+u$ sinh ra từ đạo hàm tích chính là chìa khóa để lát nữa triệt tiêu số hạng $\frac{y}{x} = u$ ở vế phải!`,
                pitfallToAvoid: tex`Viết $y' = u'$ (coi $x$ biến mất) hoặc $y' = x u'$ (coi $u$ là hằng số) đều sai bản chất!`
              }
            },
            {
              stepIndex: 3,
              title: 'Thay y/x = u và y\' = u + x·u\' vào phương trình rồi triệt tiêu u hai vế',
              actionTag: 'Thế vào PT & triệt tiêu u',
              latex: tex`\hlC{u} + x u' = \hlC{u} + e^u \implies x \frac{du}{dx} = \hlR{e^u}`,
              transitionLabel: 'Thay vào kết quả Bước 1 và rút gọn +u ở cả hai vế',
              explanation: tex`Thế $y' = u + x u'$ vào vế trái và $\frac{y}{x} = u$ vào vế phải, ta được $u + x u' = u + e^u$. Hai vế cùng có $+u$ nên triệt tiêu sạch sẽ, còn lại phương trình tách biến siêu gọn $x \frac{du}{dx} = e^u$.`,
              narrationText: 'Bước ba, thay y phẩy bằng u cộng x u phẩy và y trên x bằng u vào phương trình. Số hạng u ở cả hai vế tự triệt tiêu sạch sẽ, chỉ còn lại x nhân d u trên d x bằng e mũ u.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-transpose',
                  role: 'prerequisite',
                  whyUsed: 'Trừ cả hai vế cho u để triệt tiêu số hạng giống nhau.',
                  mappings: [
                    { symbolLatex: tex`u + x u' = u + e^u`, expressionLatex: tex`x u' = e^u`, note: 'Rút gọn u hai vế' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Sau khi thay $y' = u + x u'$, phương trình BẮT BUỘC phải tách được biến giữa $u$ và $x$.`,
                whyThisStep: tex`Nếu sau khi thay mà không tách được $u$ và $x$, chắc chắn bạn đã chia nhầm ở Bước 1 hoặc đạo hàm thiếu ở Bước 2!`,
                pitfallToAvoid: tex`Quên đổi $u'$ thành $\frac{du}{dx}$ trước khi chuyển $dx$ sang vế phải.`
              }
            },
            {
              stepIndex: 4,
              title: 'Phân ly biến u sang trái (dùng mũ âm e⁻ᵘ) và biến x sang phải',
              actionTag: 'Tách biến e^(-u) du = (1/x) dx',
              latex: tex`\frac{1}{\hlT{e^u}}\,du = \frac{1}{x}\,dx \iff \hlR{e^{-u}\,du} = \hlR{\frac{1}{x}\,dx}`,
              transitionLabel: 'Chia hai vế cho x·e^u (luôn dương vì x > 0 và e^u > 0)',
              explanation: tex`Vì $e^u > 0$ với mọi $u$ (không có nghiệm kỳ dị nào bị mất!) và $x > 0$, chia hai vế cho $x \cdot e^u$ rồi viết lại $\frac{1}{e^u} = e^{-u}$ theo quy tắc số mũ âm để lấy nguyên hàm dễ dàng.`,
              narrationText: 'Bước bốn, vì e mũ u và x đều luôn dương, ta chia hai vế cho x nhân e mũ u. Đưa 1 phần e mũ u lên tử thành e mũ trừ u d u ở vế trái, bằng 1 phần x d x ở vế phải.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-zero-neg-frac',
                  role: 'prerequisite',
                  whyUsed: 'Đổi phân thức 1 / e^u thành lũy thừa mũ âm e^(-u) để lấy nguyên hàm hàm mũ.',
                  mappings: [
                    { symbolLatex: tex`\frac{1}{a^n}`, expressionLatex: tex`\frac{1}{e^u} = e^{-u}`, note: 'Đưa mũ dưới mẫu lên tử thì đổi dấu mũ' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Gặp $\int \frac{du}{e^u}$, tuyệt đối đừng nghĩ tới $\ln(e^u)$!`,
                whyThisStep: tex`Viết thành $e^{-u}$ giúp áp dụng thẳng công thức nguyên hàm hàm mũ $\int e^{ku}\,du = \frac{1}{k}e^{ku}$.`,
                pitfallToAvoid: tex`Lỗi kinh điển: viết $\int \frac{1}{e^u}\,du = \ln(e^u) = u$ (sai hoàn toàn vì mẫu là $e^u$ chứ không phải $u$!).`
              }
            },
            {
              stepIndex: 5,
              title: 'Lấy nguyên hàm hai vế (chú ý dấu trừ của nguyên hàm e⁻ᵘ!)',
              actionTag: 'Lấy nguyên hàm hai vế',
              latex: tex`\int e^{-u}\,du = \int \frac{1}{x}\,dx \implies \hlR{-e^{-u}} = \hlR{\ln x + C_1}`,
              transitionLabel: 'Nguyên hàm ∫ e^(-u) du = -e^(-u) và ∫ (1/x) dx = ln x (vì x > 0)',
              explanation: tex`Tính nguyên hàm hai vế: vế trái $\int e^{-u}\,du = \frac{1}{-1}e^{-u} = -e^{-u}$ (nhớ chia cho hệ số $-1$ trước $u$!). Vế phải với $x > 0$ cho $\int \frac{1}{x}\,dx = \ln x + C_1$.`,
              narrationText: 'Bước năm, lấy nguyên hàm hai vế: nguyên hàm của e mũ trừ u bằng âm e mũ trừ u do chia cho hệ số âm 1. Vế phải với x dương có nguyên hàm là ln x cộng hằng số C 1.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Bảng nguyên hàm cơ bản của hàm mũ e^(au) và hàm 1/x.',
                  mappings: [
                    { symbolLatex: tex`\int e^{au}\,du`, expressionLatex: tex`-e^{-u} \;\;(a = -1)`, note: 'Có dấu trừ phía trước' },
                    { symbolLatex: tex`\int \frac{dx}{x}`, expressionLatex: tex`\ln x \;\;(x > 0)`, note: 'Vì x > 0 nên |x| = x' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Số mũ có dấu âm $(-u)$ nên khi lấy nguyên hàm phải sinh ra dấu trừ "$-$".`,
                whyThisStep: tex`Kiểm tra ngược bằng đạo hàm: $(-e^{-u})' = -(-1)e^{-u} = +e^{-u}$ khớp 100%!`,
                pitfallToAvoid: tex`Quên dấu trừ ở $-e^{-u}$ sẽ làm sai dấu toàn bộ nghiệm cuối cùng.`
              }
            },
            {
              stepIndex: 6,
              title: 'Trả lại biến cũ u = y/x và rút hàm y(x) tường minh',
              actionTag: 'Trả biến u = y/x & kết luận',
              latex: tex`e^{-\hlA{y/x}} = -\ln x - C_1 \xrightarrow{C = -C_1} e^{-y/x} = C - \ln x \implies -\frac{y}{x} = \ln(C - \ln x) \implies \hlR{y = -x \ln(C - \ln x)}`,
              transitionLabel: 'Đổi dấu hai vế, đặt C = -C_1 và thay lại u = y/x',
              explanation: tex`Nhân hai vế với $-1$ và đặt hằng số mới $C = -C_1 \in \mathbb{R}$, đồng thời trả lại biến gốc $u = \frac{y}{x}$ ta được tích phân tổng quát dạng ẩn rất gọn $e^{-y/x} + \ln x = C$, hoặc lấy $\ln$ hai vế (trên miền $C - \ln x > 0$) rút tường minh $y = -x\ln(C - \ln x)$ (cũng có thể viết dạng tổng quát $y = -x\ln|\ln x + C'|$ nếu xét hằng số trước khi khử dấu).`,
              narrationText: 'Bước sáu, nhân hai vế với âm 1, đặt hằng số mới C bằng âm C 1 và trả lại biến cũ u bằng y trên x. Ta thu được tích phân tổng quát e mũ âm y trên x cộng ln x bằng C, hay rút tường minh y bằng âm x nhân ln của C trừ ln x.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-log-def-ln',
                  role: 'prerequisite',
                  whyUsed: 'Giải phương trình mũ cơ số e: e^A = B <=> A = ln B (với B > 0).',
                  mappings: [
                    { symbolLatex: tex`A`, expressionLatex: tex`-\frac{y}{x}`, note: 'Số mũ của e' },
                    { symbolLatex: tex`B`, expressionLatex: tex`C - \ln x > 0`, note: 'Vế phải dương vì e^(-y/x) > 0' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Bài giải chỉ hoàn tất khi chữ ẩn phụ $u$ đã biến mất hoàn toàn và trở về hai chữ gốc $x, y$!`,
                whyThisStep: tex`Vì $e^{-y/x} > 0$ nên $C - \ln x$ tự động dương trên miền xác định của nghiệm, đảm bảo $\ln(C - \ln x)$ hoàn toàn có nghĩa.`,
                pitfallToAvoid: tex`Giải xong theo chữ $u$ rồi nộp bài luôn mà quên trả lại $u = \frac{y}{x}$ là lỗi mất 25% số điểm câu PTVP!`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc2-ch7-q1-1',
          question: tex`Khi giải phương trình vi phân đẳng cấp $y' = \varphi\!\left(\frac{y}{x}\right)$ bằng phép đổi biến $u = \frac{y}{x}$ (tức $y = u \cdot x$), công thức biểu diễn $y'$ theo $u$ và $u'$ nào dưới đây là **ĐÚNG**?`,
          options: [
            tex`$y' = u'$`,
            tex`$y' = x u'$`,
            tex`$y' = u + x u'$`,
            tex`$y' = \frac{u' x - u}{x^2}$`
          ],
          correctIndex: 2,
          explanation: tex`Vì $y(x) = u(x) \cdot x$ là tích của hai hàm theo $x$, áp dụng quy tắc đạo hàm tích $(u \cdot x)' = u' \cdot x + u \cdot (x)' = x u' + u = u + x u'$.`
        },
        {
          id: 'tcc2-ch7-q1-2',
          question: tex`Nghiệm riêng của bài toán Cauchy $y' = 2x y^2$ thỏa mãn điều kiện đầu $y(0) = 1$ là hàm số nào?`,
          options: [
            tex`$y = \frac{1}{1 - x^2}$`,
            tex`$y = \frac{1}{1 + x^2}$`,
            tex`$y = e^{x^2}$`,
            tex`$y = 1 + x^2$`
          ],
          correctIndex: 0,
          explanation: tex`Tách biến: $\frac{dy}{y^2} = 2x\,dx \implies \int y^{-2}\,dy = \int 2x\,dx \implies -\frac{1}{y} = x^2 + C$. Thay $y(0) = 1 \implies -1 = 0 + C \implies C = -1$. Vậy $-\frac{1}{y} = x^2 - 1 \implies y = \frac{1}{1 - x^2}$.`
        }
      ]
    },

    // =========================================================================
    // 2. PTVP TUYẾN TÍNH CẤP 1 & PHƯƠNG TRÌNH BERNOULLI
    // =========================================================================
    {
      id: 'tcc2-ch7-ode1-linear-bernoulli',
      kind: 'main',
      courseId: 'tcc2',
      chapterId: 'tcc2-ch7-ode-laplace',
      order: 2,
      title: 'Phương trình vi phân tuyến tính cấp 1 & Phương trình Bernoulli',
      shortTitle: 'PTVP tuyến tính cấp 1 & Bernoulli',
      level: 'trung-binh',
      universityTopic: 'Phương trình vi phân — Thừa số tích phân & Bernoulli',
      formulaLatex: tex`y' + p(x)y = q(x) \xrightarrow{\mu(x) = e^{\int p(x)\,dx}} y(x) = e^{-\int p(x)\,dx}\!\left(\int q(x)\,e^{\int p(x)\,dx}\,dx + C\right) \quad \Big| \quad \text{Bernoulli: } y' + p(x)y = q(x)y^\alpha \xrightarrow{z = y^{1-\alpha}} z' + (1-\alpha)p(x)z = (1-\alpha)q(x)`,
      conditionsLatex: tex`p(x),\; q(x) \text{ liên tục trên khoảng } I;\quad \text{với Bernoulli: } \alpha \notin \{0, 1\} \text{ (cần xét riêng } y = 0 \text{ khi } \alpha > 0\text{)}`,
      plainLanguage: tex`**Phương trình tuyến tính cấp 1** có dạng $y' + p(x)y = q(x)$ (trong đó $y$ và $y'$ chỉ mang mũ 1 và không nhân với nhau). Phép màu để giải nó là nhân cả hai vế với **Thừa số tích phân** $\mu(x) = e^{\int p(x)\,dx}$: ngay lập tức toàn bộ vế trái tự gom khít thành đạo hàm của một tích $\big(\mu(x) \cdot y\big)' = \mu(x)q(x)$, lúc đó chỉ việc lấy nguyên hàm một lần là ra thẳng $y$! Còn **phương trình Bernoulli** chỉ khác đúng một chỗ là vế phải dính thêm $y^\alpha$: bạn chia cả hai vế cho $y^\alpha$ rồi đặt ẩn phụ $z = y^{1-\alpha}$, nó sẽ rụng sạch lũy thừa của $y$ và biến ngay thành phương trình tuyến tính cấp 1 theo biến mới $z$!`,
      miniExampleLatex: tex`y' + \frac{1}{x}y = 3x \quad (x > 0): \quad \mu(x) = e^{\int \frac{1}{x}dx} = e^{\ln x} = x \implies (x \cdot y)' = 3x^2 \implies x y = x^3 + C \implies y = x^2 + \frac{C}{x}`,
      miniExampleNote: tex`Nhân $\mu(x) = x$ vào hai vế: vế trái $x y' + y$ chính là $(x \cdot y)'$, vế phải là $3x^2$, lấy nguyên hàm ra ngay trong 1 dòng!`,
      variants: [
        {
          title: 'Phương pháp Biến thiên hằng số Lagrange cho PTVP tuyến tính cấp 1',
          latex: tex`1)\; y' + p(x)y = 0 \implies y_0 = C\,e^{-\int p(x)\,dx} \qquad 2)\; \text{Thay } C \to C(x): \; y = C(x)e^{-\int p(x)\,dx} \implies C'(x) = q(x)e^{\int p(x)\,dx}`,
          note: tex`Nếu quên công thức tổng quát, bạn chỉ cần giải PT thuần nhất (cho vế phải $= 0$ dùng tách biến) được $y = C \cdot u_0(x)$, sau đó coi $C = C(x)$ là hàm số rồi thế lại vào đề bài, số hạng chứa $C(x)$ sẽ tự triệt tiêu 100%!`
        },
        {
          title: 'PTVP tuyến tính đối với x coi x = x(y) là hàm theo biến y!',
          latex: tex`y' = \frac{1}{a(y)x + b(y)} \iff \frac{dx}{dy} - a(y)x = b(y) \implies \text{Tuyến tính cấp 1 ẩn } x(y) \text{ theo biến } y!`,
          note: tex`**Mẹo vàng cứu cánh trong đề thi:** Khi gặp phương trình rất xấu theo $y(x)$ như $(x + y^3)y' = y$, hãy lật ngược $\frac{dx}{dy} = \frac{x + y^3}{y} \iff x'_y - \frac{1}{y}x = y^2$: nó trở thành tuyến tính cấp 1 cực dễ theo hàm $x(y)$!`
        }
      ],
      patternRecognition: [
        tex`$y'$ và $y$ đều bậc nhất (mũ 1), còn biến $x$ có thể phức tạp tùy ý ($\sin x, e^x, \ln x, x^3\dots$) $\implies$ **Tuyến tính cấp 1**.`,
        tex`Giống tuyến tính cấp 1 nhưng vế phải nhân thêm $y^2, y^3, \sqrt{y}$ hay $\frac{1}{y}$ $\implies$ **Phương trình Bernoulli** với $z = y^{1-\alpha}$.`,
        tex`$x$ xuất hiện bậc nhất còn $y$ xuất hiện bậc cao hoặc hàm mũ/lượng giác $\implies$ Đảo vai trò coi $x = x(y)$ và $x'_y = \frac{1}{y'_x}$.`
      ],
      patternKeywords: ['ptvp tuyen tinh cap 1', 'thua so tich phan', 'phuong trinh bernoulli', 'bien thien hang so', 'y\' + p(x)y = q(x)'],
      examTips: [
        tex`**Bắt buộc bước 0:** Trước khi tìm $p(x)$ và $q(x)$, hệ số đứng trước $y'$ PHẢI BẰNG $1$! Nếu đề cho $x y' - 2y = x^3$, phải chia hai vế cho $x$ được $y' - \frac{2}{x}y = x^2$ rồi mới lấy $p(x) = -\frac{2}{x}$ (nhớ mang cả dấu trừ!).`,
        tex`Khi tính thừa số tích phân $\mu(x) = e^{\int p(x)\,dx}$, ta chỉ cần MỘT nguyên hàm nên chọn hằng số cộng bằng $0$, và nếu có $e^{k \ln|x|}$ hãy đẩy $k$ vào mũ trước: $e^{\ln(|x|^k)} = |x|^k$!`
      ],
      classicMistakes: [
        tex`Quên chia hệ số $a(x)$ đứng trước $y'$ (ví dụ từ $x y' + 2y = x$ lại lấy nhầm $p(x) = 2$ thay vì $p(x) = \frac{2}{x}$).`,
        tex`Rút gọn sai $e^{-2\ln x} = -2x$ hoặc $-x^2$! Phải dùng quy tắc logarit đưa $-2$ lên số mũ: $e^{-2\ln x} = e^{\ln(x^{-2})} = x^{-2} = \frac{1}{x^2}$!`,
        tex`Đặt hằng số $+C$ ở BÊN NGOÀI ngoặc: viết nhầm $y = e^{-\int p\,dx}\int q e^{\int p\,dx}\,dx + C$ thay vì $y = e^{-\int p\,dx}\left(\int q e^{\int p\,dx}\,dx + C\right)$ — thiếu nhân $C$ với $e^{-\int p\,dx}$ là sai hoàn toàn!`
      ],
      prerequisiteIds: [
        'pre-deriv-rules',
        'pre-deriv-chain-basic',
        'pre-log-def-ln',
        'pre-log-product-quotient-power',
        'pre-int-basic-table'
      ],
      relatedFormulaIds: [
        'tcc2-ch7-ode1-separable-homogeneous',
        'calc1-ch5-ibp-liate-di'
      ],
      workedExamples: [
        {
          id: 'tcc2-ch7-ex-lin1-1',
          difficulty: 'de',
          title: 'Giải PTVP tuyến tính cấp 1 bằng phương pháp thừa số tích phân',
          problemStatement: tex`Giải phương trình vi phân trên khoảng $x > 0$: $x y' - 2y = x^3 \cos x$.`,
          problemLatex: tex`x y' - 2y = x^3 \cos x \quad (x > 0)`,
          goalSummary: tex`Chia hai vế cho $x$ để đưa hệ số trước $y'$ về $1$, tìm thừa số tích phân $\mu(x) = e^{\int p(x)\,dx}$, gom vế trái thành đạo hàm của tích $(\mu \cdot y)'$ và lấy nguyên hàm.`,
          finalAnswerLatex: tex`y(x) = x^2(\sin x + C)`,
          steps: [
            {
              stepIndex: 1,
              title: 'Chia hai vế cho x > 0 để đưa về dạng chuẩn y\' + p(x)y = q(x)',
              actionTag: 'Chuẩn hóa hệ số trước y\' bằng 1',
              latex: tex`y' \hlT{- \frac{2}{x}} y = \frac{x^3 \cos x}{x} \iff y' + \hlR{\left(-\frac{2}{x}\right)}y = \hlR{x^2 \cos x}`,
              transitionLabel: 'Chia toàn bộ hai vế của đề bài cho hệ số x đứng trước y\'',
              explanation: tex`Công thức thừa số tích phân chỉ đúng khi hệ số trước $y'$ bằng $1$. Chia hai vế cho $x > 0$, ta xác định chính xác $p(x) = -\frac{2}{x}$ (nhớ lấy cả dấu trừ!) và $q(x) = x^2 \cos x$.`,
              narrationText: 'Bước một, để áp dụng công thức tuyến tính cấp 1, hệ số đứng trước y phẩy bắt buộc phải bằng 1. Ta chia cả hai vế cho x dương, thu được p x bằng âm 2 phần x và q x bằng x bình nhân cos x.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch7-ode1-linear-bernoulli',
                  role: 'primary',
                  whyUsed: 'Đưa phương trình về đúng dạng chuẩn y\' + p(x)y = q(x).',
                  mappings: [
                    { symbolLatex: tex`p(x)`, expressionLatex: tex`-\frac{2}{x}`, note: 'Lấy cả dấu trừ đứng trước 2/x!' },
                    { symbolLatex: tex`q(x)`, expressionLatex: tex`x^2 \cos x`, note: 'Vế phải sau khi rút gọn x^3 / x' }
                  ]
                },
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: 'Rút gọn lũy thừa x^3 / x = x^(3-1) = x^2.',
                  mappings: [
                    { symbolLatex: tex`\frac{x^3}{x^1}`, expressionLatex: tex`x^2`, note: 'Trừ số mũ 3 - 1 = 2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Trước $y'$ đang có thừa số $x \neq 1$.`,
                whyThisStep: tex`Nếu quên chia $x$ mà lấy $p(x) = -2$, thừa số tích phân sẽ ra $e^{-2x}$ thay vì $\frac{1}{x^2}$ — bài toán hỏng ngay từ dòng 1!`,
                pitfallToAvoid: tex`Bỏ quên dấu trừ của $-\frac{2}{x}$ khi chép $p(x)$.`
              }
            },
            {
              stepIndex: 2,
              title: 'Tính nguyên hàm ∫ p(x) dx và rút gọn thừa số tích phân μ(x)',
              actionTag: 'Tính thừa số tích phân μ(x)',
              latex: tex`\mu(x) = e^{\int \hlA{-\frac{2}{x}}\,dx} = e^{\hlT{-2 \ln x}} = e^{\ln(\hlT{x^{-2}})} = \hlR{x^{-2}} = \hlR{\frac{1}{x^2}}`,
              transitionLabel: 'Đẩy hệ số -2 vào trong số mũ của ln trước khi khử e^(ln A) = A',
              explanation: tex`Với $x > 0$, $\int -\frac{2}{x}\,dx = -2\ln x$ (chọn hằng số cộng bằng $0$). Để khử $e$ và $\ln$, ta BẮT BUỘC dùng tính chất $k\ln x = \ln(x^k)$ đẩy $-2$ lên số mũ: $-2\ln x = \ln(x^{-2})$, từ đó $e^{\ln(x^{-2})} = x^{-2} = \frac{1}{x^2}$.`,
              narrationText: 'Bước hai, tính thừa số tích phân muy x bằng e mũ nguyên hàm của âm 2 phần x d x, tức e mũ âm 2 ln x. Ta đẩy hệ số âm 2 vào trong làm số mũ thành e mũ ln của x mũ âm 2, rồi triệt tiêu e với ln được 1 phần x bình.',
              durationMs: 4700,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch7-ode1-linear-bernoulli',
                  role: 'primary',
                  whyUsed: 'Công thức thừa số tích phân μ(x) = e^(∫ p(x) dx).',
                  mappings: [
                    { symbolLatex: tex`\int p(x)\,dx`, expressionLatex: tex`-2\ln x`, note: 'Với x > 0' },
                    { symbolLatex: tex`\mu(x)`, expressionLatex: tex`\frac{1}{x^2}`, note: 'Thừa số tích phân tối giản' }
                  ]
                },
                {
                  formulaId: 'pre-log-product-quotient-power',
                  role: 'prerequisite',
                  whyUsed: 'Đưa thừa số -2 bên ngoài vào số mũ bên trong logarit: -2 ln x = ln(x^(-2)).',
                  mappings: [
                    { symbolLatex: tex`\alpha \ln M`, expressionLatex: tex`-2\ln x = \ln(x^{-2})`, note: 'Chuẩn bị áp dụng e^(ln A) = A' }
                  ]
                },
                {
                  formulaId: 'pre-log-def-ln',
                  role: 'prerequisite',
                  whyUsed: 'Hằng đẳng thức khử mũ và logarit cơ số e: e^(ln A) = A.',
                  mappings: [
                    { symbolLatex: tex`e^{\ln(x^{-2})}`, expressionLatex: tex`x^{-2} = \frac{1}{x^2}`, note: 'Khử e và ln khi hệ số trước ln đã bằng 1' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cụm $e^{k \ln x}$ xuất hiện trong 80% các bài PTVP tuyến tính cấp 1!`,
                whyThisStep: tex`Chỉ khi trước chữ $\ln$ là hệ số $+1$ trần trụi thì $e$ và $\ln$ mới khử được nhau.`,
                pitfallToAvoid: tex`Tuyệt đối cấm rút gọn $e^{-2\ln x} = -2x$ (đây là lỗi sai nhiều sinh viên mắc nhất trong phòng thi TCC2!).`
              }
            },
            {
              stepIndex: 3,
              title: 'Nhân cả hai vế của phương trình chuẩn hóa với μ(x) = 1/x²',
              actionTag: 'Nhân hai vế với μ(x) = 1/x²',
              latex: tex`\hlA{\frac{1}{x^2}} y' - \frac{2}{x^3} y = \hlA{\frac{1}{\hlC{x^2}}} \cdot \hlC{x^2} \cos x = \hlR{\cos x}`,
              transitionLabel: 'Nhân 1/x^2 vào cả hai vế của phương trình ở Bước 1',
              explanation: tex`Nhân $\mu(x) = \frac{1}{x^2}$ vào hai vế: vế trái trở thành $\frac{1}{x^2}y' - \frac{2}{x^3}y$; vế phải $\frac{1}{x^2} \cdot x^2 \cos x$ giản ước sạch $x^2$ chỉ còn $\cos x$ cực đẹp!`,
              narrationText: 'Bước ba, nhân cả hai vế của phương trình đã chuẩn hóa với thừa số tích phân 1 phần x bình. Ở vế phải, 1 phần x bình triệt tiêu gọn với x bình, chỉ còn lại cos x.',
              durationMs: 4100,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-muldiv',
                  role: 'prerequisite',
                  whyUsed: 'Rút gọn (1 / x^2) · x^2 cos x = cos x.',
                  mappings: [
                    { symbolLatex: tex`\frac{1}{x^2}\cdot x^2`, expressionLatex: tex`1`, note: 'Triệt tiêu hoàn toàn x^2 ở vế phải' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Vế phải từ $x^2 \cos x$ khó tích phân bỗng dưng rụng mất $x^2$ chỉ còn $\cos x$!`,
                whyThisStep: tex`Thừa số tích phân được thiết kế vừa để gom vế trái thành đạo hàm tích, vừa làm gọn cả vế phải.`,
                pitfallToAvoid: tex`Nhầm lẫn nhân $\frac{1}{x^2}$ vào phương trình GỐC chưa chia $x$ ở đề bài (phải nhân vào phương trình ĐÃ CHUẨN HÓA ở Bước 1!).`
              }
            },
            {
              stepIndex: 4,
              title: 'Gom toàn bộ vế trái thành đạo hàm của tích (y / x²)\'',
              actionTag: 'Gom vế trái thành (μ(x)·y)\'',
              latex: tex`\hlT{\frac{1}{x^2} y' - \frac{2}{x^3} y} = \cos x \iff \hlR{\left(\frac{1}{x^2} \cdot y\right)'} = \cos x`,
              transitionLabel: 'Kiểm chứng: (x^(-2))\' = -2x^(-3) = -2/x^3 nên vế trái đúng bằng (y/x^2)\'',
              explanation: tex`Kiểm tra lại bằng quy tắc đạo hàm tích: $\left(\frac{1}{x^2} \cdot y\right)' = \frac{1}{x^2}y' + \left(x^{-2}\right)' y = \frac{1}{x^2}y' - \frac{2}{x^3}y$, khớp chính xác 100% với vế trái! Ta thu gọn cả vế trái thành $\left(\frac{y}{x^2}\right)' = \cos x$.`,
              narrationText: 'Bước bốn, kiểm tra theo quy tắc đạo hàm của tích, đạo hàm của 1 phần x bình bằng âm 2 phần x lập phương, nên toàn bộ vế trái thu gọn vừa khít thành đạo hàm của tích 1 phần x bình nhân y.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch7-ode1-linear-bernoulli',
                  role: 'primary',
                  whyUsed: 'Tính chất cốt lõi của thừa số tích phân: μ(x)y\' + μ(x)p(x)y = (μ(x)·y)\'.',
                  mappings: [
                    { symbolLatex: tex`\mu(x) \cdot y`, expressionLatex: tex`\frac{1}{x^2}\cdot y`, note: 'Biểu thức tích dưới dấu đạo hàm' }
                  ]
                },
                {
                  formulaId: 'pre-deriv-rules',
                  role: 'prerequisite',
                  whyUsed: 'Áp dụng chiều ngược của quy tắc đạo hàm tích u\'v + uv\' = (u·v)\'.',
                  mappings: [
                    { symbolLatex: tex`u`, expressionLatex: tex`\frac{1}{x^2} \implies u' = -\frac{2}{x^3}`, note: 'Khớp hệ số trước y' },
                    { symbolLatex: tex`v`, expressionLatex: tex`y(x) \implies v' = y'`, note: 'Hàm cần tìm' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Vế trái luôn luôn gom được thành $(\mu(x) \cdot y)'$ — đây là chốt kiểm tra tự động xem Bước 2 bạn tính $\mu(x)$ đúng hay sai!`,
                whyThisStep: tex`Khi vế trái chỉ còn dấu phẩy đạo hàm ngoài cùng $(\dots)'$, phép lấy nguyên hàm ở bước sau sẽ triệt tiêu dấu phẩy đó ngay lập tức.`,
                pitfallToAvoid: tex`Nếu thử đạo hàm ngược $(\mu \cdot y)'$ mà không khớp vế trái, hãy dừng lại kiểm tra dấu của $p(x)$ ở Bước 1 ngay!`
              }
            },
            {
              stepIndex: 5,
              title: 'Lấy nguyên hàm hai vế theo biến x (nhớ cộng hằng số C ngay lúc này!)',
              actionTag: 'Lấy nguyên hàm hai vế',
              latex: tex`\frac{1}{x^2} \cdot y = \int \cos x\,dx = \hlR{\sin x + C} \qquad (C \in \mathbb{R})`,
              transitionLabel: 'Nguyên hàm của (y/x^2)\' là y/x^2; nguyên hàm của cos x là +sin x + C',
              explanation: tex`Lấy nguyên hàm hai vế theo $x$: bên trái khử dấu đạo hàm còn $\frac{y}{x^2}$; bên phải $\int \cos x\,dx = \sin x + C$ (chú ý đạo hàm của $\sin x$ là $+\cos x$, nên nguyên hàm của $\cos x$ mang dấu DƯƠNG $+\sin x$, và hằng số $+C$ xuất hiện ngay tại bước này!).`,
              narrationText: 'Bước năm, lấy nguyên hàm cả hai vế theo biến x: vế trái mất dấu đạo hàm còn lại y chia x bình, vế phải nguyên hàm của cos x bằng dương sin x cộng hằng số C.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Công thức nguyên hàm lượng giác cơ bản ∫ cos x dx = sin x + C.',
                  mappings: [
                    { symbolLatex: tex`\int \cos x\,dx`, expressionLatex: tex`\sin x + C`, note: 'Mang dấu dương!' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hằng số $+C$ bắt buộc phải cộng NGAY khi lấy nguyên hàm, trước khi nhân $x^2$ lên!`,
                whyThisStep: tex`Cộng $+C$ đúng thời điểm đảm bảo khi nhân $x^2$ sang ở bước cuối, $C$ cũng được nhân với $x^2$.`,
                pitfallToAvoid: tex`Nhầm dấu nguyên hàm $\int \cos x\,dx = -\sin x + C$ (nguyên hàm của $\sin x$ mới có dấu trừ, còn nguyên hàm của $\cos x$ là $+\sin x$!).`
              }
            },
            {
              stepIndex: 6,
              title: 'Nhân hai vế với x² để rút nghiệm tổng quát tường minh y(x)',
              actionTag: 'Nhân x² cho cả cụm (sin x + C)',
              latex: tex`y(x) = \hlM{x^2}\big(\sin x + C\big) = \hlR{x^2 \sin x + C x^2} \qquad (C \in \mathbb{R})`,
              transitionLabel: 'Nhân hai vế với x^2, phân phối x^2 cho cả sin x và C',
              explanation: tex`Nhân cả hai vế với $x^2$, ta thu được nghiệm tổng quát của phương trình trên khoảng $(0, +\infty)$ là $y(x) = x^2(\sin x + C) = x^2 \sin x + C x^2$, với $C \in \mathbb{R}$ tùy ý.`,
              narrationText: 'Bước sáu, nhân cả hai vế với x bình phương cho toàn bộ cụm mở ngoặc sin x cộng C đóng ngoặc. Vậy nghiệm tổng quát của phương trình là y bằng x bình sin x cộng C nhân x bình.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Nhân phân phối x^2 vào tổng (sin x + C).',
                  mappings: [
                    { symbolLatex: tex`a(b + c)`, expressionLatex: tex`x^2(\sin x + C) = x^2\sin x + Cx^2`, note: 'C cũng được nhân với x^2!' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cấu trúc nghiệm tổng quát luôn là: Nghiệm riêng $x^2\sin x$ + Nghiệm thuần nhất $C x^2$.`,
                whyThisStep: tex`Thử lại: với $y = C x^2 \implies x(2Cx) - 2(Cx^2) = 0$ khớp vế trái thuần nhất!`,
                pitfallToAvoid: tex`Viết $y = x^2 \sin x + C$ (quên nhân $x^2$ vào $C$) — thử lại vào đề bài sẽ thấy $x(0) - 2C = -2C \neq 0$ sai ngay!`
              }
            }
          ]
        },
        {
          id: 'tcc2-ch7-ex-bern-2',
          difficulty: 'kho',
          title: 'Giải phương trình Bernoulli bằng phép đổi biến z = y^(1 - α)',
          problemStatement: tex`Tìm nghiệm tổng quát của phương trình Bernoulli trên khoảng $x > 0$: $y' + \frac{1}{x}y = x^2 y^3$.`,
          problemLatex: tex`y' + \frac{1}{x}y = x^2 y^3 \quad (x > 0)`,
          goalSummary: tex`Nhận diện mũ $\alpha = 3$, xét riêng nghiệm $y = 0$, chia hai vế cho $y^3$ và đặt $z = y^{1-3} = y^{-2}$ để quy về phương trình tuyến tính cấp 1 theo ẩn $z(x)$.`,
          finalAnswerLatex: tex`y = \pm \frac{1}{x\sqrt{C - 2x}} \quad \text{và nghiệm } y = 0`,
          steps: [
            {
              stepIndex: 1,
              title: 'Nhận diện mũ Bernoulli α = 3, xét nghiệm y = 0 rồi chia hai vế cho y³',
              actionTag: 'Chia hai vế cho y³ (xét riêng y = 0)',
              latex: tex`y = 0 \text{ là nghiệm};\quad \text{Với } y \neq 0:\; \hlR{y^{-3} y'} + \frac{1}{x}\hlR{y^{-2}} = \frac{x^2 \hlC{y^3}}{\hlC{y^3}} = \hlR{x^2}`,
              transitionLabel: 'Đề bài có y^3 ở vế phải (α = 3) => chia cả hai vế cho y^3',
              explanation: tex`Vế phải có thừa số $y^3$ nên đây là phương trình Bernoulli với $\alpha = 3$. Trước hết thử trực tiếp $y = 0 \implies 0 + 0 = 0$ đúng, vậy $y = 0$ là một nghiệm. Với $y \neq 0$, chia cả hai vế cho $y^3$ và dùng mũ âm: $\frac{y'}{y^3} = y^{-3}y'$ và $\frac{y}{y^3} = y^{1-3} = y^{-2}$.`,
              narrationText: 'Bước một, nhận diện đây là phương trình Béc-nu-li với số mũ an-pha bằng 3. Trước hết thấy ngay y bằng 0 là một nghiệm. Với y khác 0, ta chia cả hai vế cho y mũ 3, đưa về y mũ âm 3 nhân y phẩy cộng 1 phần x nhân y mũ âm 2 bằng x bình phương.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch7-ode1-linear-bernoulli',
                  role: 'primary',
                  whyUsed: 'Bước đầu tiên khử y^α ở vế phải của phương trình Bernoulli bằng cách chia hai vế cho y^α.',
                  mappings: [
                    { symbolLatex: tex`\alpha`, expressionLatex: tex`3`, note: 'Số mũ của y ở vế phải' },
                    { symbolLatex: tex`1 - \alpha`, expressionLatex: tex`1 - 3 = -2`, note: 'Số mũ mới của y ở hạng tử giữa' }
                  ]
                },
                {
                  formulaId: 'pre-pow-zero-neg-frac',
                  role: 'prerequisite',
                  whyUsed: 'Viết 1/y^3 = y^(-3) và y/y^3 = y^(-2).',
                  mappings: [
                    { symbolLatex: tex`\frac{y^1}{y^3}`, expressionLatex: tex`y^{1-3} = y^{-2}`, note: 'Gợi ý sẵn ẩn phụ z = y^(-2)!' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Sau khi chia $y^\alpha$, số mũ của $y$ ở số hạng giữa (tức $y^{1-\alpha}$) CHÍNH LÀ ẩn phụ $z$ cần đặt!`,
                whyThisStep: tex`Nhìn thẳng vào số hạng giữa $\frac{1}{x}\mathbf{y^{-2}}$, khỏi cần thuộc lòng công thức $1-\alpha$, bạn thấy ngay phải đặt $z = y^{-2}$!`,
                pitfallToAvoid: tex`Quên kiểm tra nghiệm $y = 0$ trước khi chia cho $y^3$.`
              }
            },
            {
              stepIndex: 2,
              title: 'Đặt ẩn phụ z = y⁻² và tính đạo hàm hàm hợp z\' = -2 y⁻³ y\'',
              actionTag: 'Đặt z = y⁻² & tính z\' theo y\'',
              latex: tex`\text{Đặt } \hlM{z = y^{-2}} \implies z' = \big(y^{-2}\big)' = \hlT{-2 y^{-3} y'} \iff \hlR{y^{-3} y' = -\frac{1}{2} z'}`,
              transitionLabel: 'Lấy đạo hàm hai vế của z(x) = [y(x)]^(-2) theo biến x',
              explanation: tex`Đặt $z(x) = y^{-2}$. Vì $y = y(x)$ là hàm của $x$, theo quy tắc đạo hàm hàm hợp $(u^n)' = n u^{n-1} u'$, ta có $z' = -2 y^{-2-1} y' = -2 y^{-3} y'$. Chia $-2$ sang vế trái được $y^{-3}y' = -\frac{1}{2}z'$.`,
              narrationText: 'Bước hai, ta đặt ẩn phụ z bằng y mũ âm 2. Đạo hàm hai vế theo biến x bằng quy tắc hàm hợp, ta được z phẩy bằng âm 2 nhân y mũ âm 3 nhân y phẩy, rút ra y mũ âm 3 nhân y phẩy bằng âm 1 phần 2 z phẩy.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-chain-basic',
                  role: 'prerequisite',
                  whyUsed: 'Đạo hàm hàm hợp [y(x)]^(-2) theo biến x phải nhân thêm đuôi y\'(x).',
                  mappings: [
                    { symbolLatex: tex`u(x)`, expressionLatex: tex`y(x)`, note: 'Hàm trung gian' },
                    { symbolLatex: tex`(u^{-2})'`, expressionLatex: tex`-2 u^{-3} u' = -2 y^{-3} y'`, note: 'Mũ -2 giảm 1 thành -3!' }
                  ]
                },
                {
                  formulaId: 'pre-deriv-power-rad',
                  role: 'prerequisite',
                  whyUsed: 'Hạ mũ α = -2 và bớt mũ đi 1: -2 - 1 = -3.',
                  mappings: [
                    { symbolLatex: tex`-2 - 1`, expressionLatex: tex`-3`, note: 'Khớp khít với y^(-3) ở Bước 1' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đạo hàm $z' = -2 y^{-3} y'$ sinh ra cụm $y^{-3}y'$ khớp y đúc với cụm đầu tiên ở Bước 1!`,
                whyThisStep: tex`Sự ăn khớp tuyệt đối giữa $z'$ và $y^{-\alpha}y'$ là lý do mọi phương trình Bernoulli đều tuyến tính hóa được.`,
                pitfallToAvoid: tex`Tính nhầm số mũ $-2 - 1 = -1$ thay vì $-3$, hoặc quên hệ số $-\frac{1}{2}$ khi rút $y^{-3}y'$.`
              }
            },
            {
              stepIndex: 3,
              title: 'Thế z và z\' vào phương trình rồi nhân -2 để đưa về tuyến tính chuẩn',
              actionTag: 'Đưa về PTVP tuyến tính chuẩn ẩn z',
              latex: tex`\hlT{-\frac{1}{2} z'} + \frac{1}{x}\hlT{z} = x^2 \xrightarrow{\times (-2)} \hlR{z' - \frac{2}{x} z = -2 x^2}`,
              transitionLabel: 'Thay y^(-3)y\' = (-1/2)z\', y^(-2) = z rồi nhân cả hai vế với (-2)',
              explanation: tex`Thay vào kết quả Bước 1 ta được $-\frac{1}{2}z' + \frac{1}{x}z = x^2$. Nhân cả hai vế với $-2$ để chuẩn hóa hệ số trước $z'$ về $+1$ (chú ý đổi dấu tất cả các số hạng!): $z' - \frac{2}{x}z = -2x^2$. Đây là PTVP tuyến tính cấp 1 chuẩn theo $z(x)$!`,
              narrationText: 'Bước ba, thay vào phương trình ta được âm 1 phần 2 z phẩy cộng 1 phần x nhân z bằng x bình. Nhân cả hai vế với âm 2 để chuẩn hóa hệ số trước z phẩy về 1, ta thu được phương trình tuyến tính cấp 1 chuẩn: z phẩy trừ 2 phần x nhân z bằng âm 2 x bình.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch7-ode1-linear-bernoulli',
                  role: 'primary',
                  whyUsed: 'Chuyển hoàn toàn phương trình phi tuyến Bernoulli về phương trình tuyến tính cấp 1 theo z.',
                  mappings: [
                    { symbolLatex: tex`P(x)`, expressionLatex: tex`-\frac{2}{x}`, note: 'Hệ số của z sau khi nhân -2' },
                    { symbolLatex: tex`Q(x)`, expressionLatex: tex`-2x^2`, note: 'Vế phải sau khi nhân -2' }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-mul',
                  role: 'prerequisite',
                  whyUsed: 'Nhân (-2) với (+1/x) ra (-2/x) và nhân (-2) với (+x^2) ra (-2x^2).',
                  mappings: [
                    { symbolLatex: tex`(-2)\cdot\left(+\frac{1}{x}\right)`, expressionLatex: tex`-\frac{2}{x}`, note: 'Trái dấu ra âm' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Chữ $y$ đã biến mất 100%, chỉ còn $z'$ và $z$ bậc nhất.`,
                whyThisStep: tex`Nhân $-2$ cho mọi số hạng đưa hệ số trước $z'$ về đúng số $1$ để tìm thừa số tích phân.`,
                pitfallToAvoid: tex`Nhân $-2$ ở vế trái nhưng quên nhân $-2$ cho $x^2$ ở vế phải!`
              }
            },
            {
              stepIndex: 4,
              title: 'Tính thừa số tích phân μ(x) = 1/x² và gom đạo hàm tích (z / x²)\'',
              actionTag: 'Nhân thừa số tích phân μ(x) = 1/x²',
              latex: tex`\mu(x) = e^{\int -\frac{2}{x}\,dx} = \hlA{\frac{1}{x^2}} \implies \hlR{\left(\frac{1}{x^2} \cdot z\right)'} = \frac{1}{\hlC{x^2}}\cdot\big(-2\hlC{x^2}\big) = \hlR{-2}`,
              transitionLabel: 'Nhân hai vế với μ(x) = 1/x^2, rút gọn x^2 ở vế phải',
              explanation: tex`Với $P(x) = -\frac{2}{x}$ trên khoảng $x > 0$, thừa số tích phân là $\mu(x) = e^{-2\ln x} = e^{\ln(x^{-2})} = \frac{1}{x^2}$. Nhân $\frac{1}{x^2}$ vào hai vế: vế trái gom thành $\left(\frac{z}{x^2}\right)'$, vế phải $\frac{1}{x^2}\cdot(-2x^2) = -2$ là một hằng số siêu đơn giản!`,
              narrationText: 'Bước bốn, thừa số tích phân của phương trình là muy x bằng e mũ âm 2 ln x, rút gọn thành 1 phần x bình. Nhân 1 phần x bình vào hai vế, vế trái gom thành đạo hàm của z trên x bình, còn vế phải rút gọn sạch x bình chỉ còn hằng số âm 2.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch7-ode1-linear-bernoulli',
                  role: 'primary',
                  whyUsed: 'Áp dụng thừa số tích phân cho phương trình tuyến tính ẩn z.',
                  mappings: [
                    { symbolLatex: tex`\mu(x)`, expressionLatex: tex`\frac{1}{x^2}`, note: 'Thừa số tích phân' },
                    { symbolLatex: tex`(\mu z)'`, expressionLatex: tex`\left(\frac{z}{x^2}\right)' = -2`, note: 'Vế phải chỉ còn -2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Vế phải rút gọn chỉ còn hằng số $-2$, chứng tỏ mọi bước biến đổi dấu và mũ phía trên đều chuẩn xác!`,
                whyThisStep: tex`Gom về $\left(\frac{z}{x^2}\right)' = -2$ giúp việc lấy nguyên hàm trở nên sơ cấp nhất có thể.`,
                pitfallToAvoid: tex`Quên dấu âm của $-2$ ở vế phải.`
              }
            },
            {
              stepIndex: 5,
              title: 'Lấy nguyên hàm hai vế để tìm hàm trung gian z(x)',
              actionTag: 'Lấy nguyên hàm tìm z(x)',
              latex: tex`\frac{z}{x^2} = \int (-2)\,dx = -2x + C \implies \hlR{z(x) = x^2(C - 2x)}`,
              transitionLabel: 'Nguyên hàm của hằng số -2 là -2x + C, sau đó nhân chéo x^2',
              explanation: tex`Lấy nguyên hàm hai vế theo $x$: $\frac{z}{x^2} = -2x + C = C - 2x$ (với $C \in \mathbb{R}$). Nhân cả hai vế với $x^2$ ta tìm được hoàn chỉnh ẩn phụ $z(x) = x^2(C - 2x)$.`,
              narrationText: 'Bước năm, lấy nguyên hàm hai vế theo x, ta được z chia x bình bằng âm 2 x cộng C. Nhân x bình sang vế phải, ta tìm được hàm ẩn phụ z bằng x bình nhân mở ngoặc C trừ 2 x đóng ngoặc.',
              durationMs: 4100,
              formulaRefs: [
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Nguyên hàm của hằng số: ∫ (-2) dx = -2x + C.',
                  mappings: [
                    { symbolLatex: tex`\int k\,dx`, expressionLatex: tex`-2x + C`, note: 'k = -2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đã tìm xong $z(x)$, nhưng đề bài hỏi $y(x)$!`,
                whyThisStep: tex`Viết $C - 2x$ thay vì $-2x + C$ giúp biểu thức dưới dấu căn ở bước cuối đẹp mắt hơn.`,
                pitfallToAvoid: tex`Dừng bài làm tại $z = x^2(C - 2x)$ mà quên trả về biến $y$!`
              }
            },
            {
              stepIndex: 6,
              title: 'Trả lại biến gốc z = 1/y² và kết luận trọn vẹn cả họ nghiệm lẫn y = 0',
              actionTag: 'Trả biến z = 1/y² & lấy căn bậc hai',
              latex: tex`\hlT{\frac{1}{y^2}} = x^2(C - 2x) \implies y^2 = \frac{1}{x^2(C - 2x)} \implies \hlR{y = \pm \frac{1}{x\sqrt{C - 2x}}} \;\; \text{và} \;\; \hlR{y = 0}`,
              transitionLabel: 'Thay z = y^(-2) = 1/y^2, nghịch đảo hai vế và khai căn bậc hai (x > 0)',
              explanation: tex`Thay lại $z = y^{-2} = \frac{1}{y^2}$, nghịch đảo hai vế (trên miền $C - 2x > 0$) được $y^2 = \frac{1}{x^2(C - 2x)}$. Khai căn bậc hai hai vế với $x > 0$ (nên $\sqrt{x^2} = |x| = x$), nhớ lấy đủ hai dấu $\pm$ và bổ sung nghiệm kỳ dị $y = 0$ đã xét ở Bước 1!`,
              narrationText: 'Bước sáu, trả lại biến gốc z bằng 1 phần y bình phương, nghịch đảo hai vế rồi lấy căn bậc hai với x dương. Nhớ giữ đủ cả hai dấu cộng trừ và kết luận kèm nghiệm y bằng 0 đã xét ở bước đầu tiên.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-rad-nth-rules',
                  role: 'prerequisite',
                  whyUsed: 'Khai căn bậc hai y^2 = A (> 0) <=> y = ±√A và √(x^2) = x khi x > 0.',
                  mappings: [
                    { symbolLatex: tex`\sqrt{x^2(C - 2x)}`, expressionLatex: tex`x\sqrt{C - 2x}`, note: 'Vì x > 0 nên |x| = x' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Phương trình $y^2 = \dots$ luôn sinh ra **hai nhánh dấu $\pm$**!`,
                whyThisStep: tex`Chú ý nghiệm $y = 0$ không thể thu được từ $\pm \frac{1}{x\sqrt{C - 2x}}$ với bất kỳ số thực $C$ hữu hạn nào — đó chính là nghiệm kỳ dị nếu bỏ sót ở Bước 1 là thiếu nghiệm!`,
                pitfallToAvoid: tex`Khai căn $y^2$ mà quên dấu $\pm$, làm mất hẳn một nửa họ nghiệm âm.`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc2-ch7-q2-1',
          question: tex`Cho phương trình vi phân tuyến tính cấp 1 trên khoảng $(0, +\infty)$: $x y' - 3y = x^5$. Thừa số tích phân $\mu(x)$ chuẩn của phương trình (sau khi đã chia hai vế cho $x$) là biểu thức nào?`,
          options: [
            tex`$\mu(x) = e^{-3x}$`,
            tex`$\mu(x) = x^3$`,
            tex`$\mu(x) = \frac{1}{x^3}$`,
            tex`$\mu(x) = -3x$`
          ],
          correctIndex: 2,
          explanation: tex`Chuẩn hóa trước: chia hai vế cho $x > 0$ được $y' - \frac{3}{x}y = x^4 \implies p(x) = -\frac{3}{x}$. Khi đó $\mu(x) = e^{\int -\frac{3}{x}\,dx} = e^{-3\ln x} = e^{\ln(x^{-3})} = x^{-3} = \frac{1}{x^3}$.`
        },
        {
          id: 'tcc2-ch7-q2-2',
          question: tex`Để giải phương trình Bernoulli $y' + 2x y = x \sqrt{y}$ (với $y > 0$), phép đặt ẩn phụ chuẩn đưa thẳng về phương trình tuyến tính cấp 1 là:`,
          options: [
            tex`$z = \sqrt{y}$ (tức $z = y^{1/2}$)`,
            tex`$z = \frac{1}{\sqrt{y}}$ (tức $z = y^{-1/2}$)`,
            tex`$z = y^2$`,
            tex`$z = \frac{y}{x}$`
          ],
          correctIndex: 0,
          explanation: tex`Ở đây $\sqrt{y} = y^{1/2}$ nên $\alpha = \frac{1}{2}$. Theo công thức chuẩn $z = y^{1 - \alpha} = y^{1 - 1/2} = y^{1/2} = \sqrt{y}$.`
        }
      ]
    },

    // =========================================================================
    // 3. PTVP TOÀN PHẦN & PHƯƠNG PHÁP THỪA SỐ TÍCH PHÂN μ(x), μ(y)
    // =========================================================================
    {
      id: 'tcc2-ch7-ode1-exact-integrating-factor',
      kind: 'main',
      courseId: 'tcc2',
      chapterId: 'tcc2-ch7-ode-laplace',
      order: 3,
      title: 'Phương trình vi phân toàn phần & Phương pháp Thừa số tích phân',
      shortTitle: 'PTVP toàn phần & Thừa số tích phân',
      level: 'trung-binh',
      universityTopic: 'Phương trình vi phân — Vi phân toàn phần dU(x, y) = 0',
      formulaLatex: tex`M(x,y)\,dx + N(x,y)\,dy = 0: \quad \frac{\partial M}{\partial y} = \frac{\partial N}{\partial x} \iff \exists\, U(x,y): dU = M\,dx + N\,dy \implies U(x,y) = \int_{x_0}^x M(t,y)\,dt + \int_{y_0}^y N(x_0,t)\,dt = C`,
      conditionsLatex: tex`M,\; N \in C^1(D) \text{ trên miền đơn liên } D;\quad \text{Nếu } M'_y \neq N'_x:\; \frac{M'_y - N'_x}{N} = \varphi(x) \implies \mu(x) = e^{\int \varphi(x)\,dx};\; \frac{N'_x - M'_y}{M} = \psi(y) \implies \mu(y) = e^{\int \psi(y)\,dy}`,
      plainLanguage: tex`Hãy nhớ lại vi phân toàn phần của hàm hai biến: $dU(x,y) = U'_x\,dx + U'_y\,dy$. Nếu phương trình $M\,dx + N\,dy = 0$ thỏa mãn điều kiện chéo **$\frac{\partial M}{\partial y} = \frac{\partial N}{\partial x}$** (đạo hàm cụm đi với $dx$ theo biến ngược lại là $y$, bằng đạo hàm cụm đi với $dy$ theo $x$), thì toàn bộ vế trái chính là vi phân $dU(x,y) = 0$, nghĩa là hàm thế vị $U(x,y) = C$! Để tìm $U(x,y)$ không bao giờ nhầm, bạn chỉ cần lấy nguyên hàm $M(x,y)$ theo $x$ (coi $y$ là hằng số, cộng thêm "hằng số phụ thuộc $y$" là $\varphi(y)$), sau đó đạo hàm ngược lại theo $y$ cho khớp với $N(x,y)$ để tìm nốt $\varphi(y)$! Còn nếu $M'_y \neq N'_x$, ta nhân thêm **Thừa số tích phân** $\mu(x)$ hoặc $\mu(y)$ để ép hai đạo hàm chéo bằng nhau!`,
      miniExampleLatex: tex`(2xy + 1)\,dx + x^2\,dy = 0: \quad M'_y = 2x = N'_x \implies U = \int (2xy+1)\,dx = x^2 y + x + \varphi(y),\; U'_y = x^2 + \varphi'(y) = x^2 \implies x^2 y + x = C`,
      miniExampleNote: tex`Kiểm tra $M'_y = 2x = N'_x$ (toàn phần!), tích phân $M$ theo $x$ rồi đối chiếu đạo hàm theo $y$ với $N$ để chốt $\varphi'(y) = 0$.`,
      variants: [
        {
          title: 'Cách 1 tìm U(x, y): Nguyên hàm bất định theo x rồi đạo hàm đối chiếu theo y (Khuyên dùng số 1!)',
          latex: tex`1)\; U(x,y) = \int M(x,y)\,dx + \varphi(y) \qquad 2)\; \frac{\partial U}{\partial y} = N(x,y) \implies \text{Tìm } \varphi'(y) \implies \varphi(y) \qquad 3)\; U(x,y) = C`,
          note: tex`Ở Bước 2, sau khi giải phương trình $\frac{\partial U}{\partial y} = N(x,y)$, mọi chữ $x$ BẮT BUỘC phải tự triệt tiêu sạch 100%, chỉ còn $\varphi'(y)$ thuần theo $y$! Nếu còn sót chữ $x$ nghĩa là bạn tính sai đạo hàm hoặc phương trình chưa toàn phần.`
        },
        {
          title: 'Cách 2 tìm U(x, y): Công thức tích phân đường gộp một dòng chọn điểm neo (x₀, y₀)',
          latex: tex`U(x,y) = \int_{x_0}^{x} M(x, y)\,dx + \int_{y_0}^{y} N(x_0, y)\,dy = C \quad (\text{thường chọn } x_0 = 0, y_0 = 0 \text{ nếu } M, N \text{ xác định tại } (0,0))`,
          note: tex`Ở tích phân thứ hai nhớ thay trước $x = x_0$ vào $N(x_0, y)$ rồi mới tính tích phân theo $y$! Chọn $(x_0, y_0) = (0, 0)$ thường làm $N(0, y)$ biến mất rất nhiều hạng tử.`
        },
        {
          title: 'Mẹo nhớ dấu Công thức Thừa số tích phân μ(x) và μ(y) không bao giờ lộn',
          latex: tex`\text{Tìm } \mu(x): \frac{M'_y - N'_x}{N} = \varphi(x) \implies \mu(x) = e^{\int \varphi(x)\,dx} \qquad \Big| \qquad \text{Tìm } \mu(y): \frac{N'_x - M'_y}{M} = \psi(y) \implies \mu(y) = e^{\int \psi(y)\,dy}`,
          note: tex`**Mẹo nhớ trong 3 giây:** Tử số luôn lấy hiệu hai đạo hàm chéo $M'_y$ và $N'_x$. Muốn ra hàm theo **$x$** thì chia cho **$N$** (với tử là $M'_y - N'_x$); muốn ra hàm theo **$y$** thì chia cho **$M$** và ĐẢO DẤU tử thành $N'_x - M'_y$ (hoặc giữ nguyên tử $M'_y - N'_x$ chia cho $-M$)!`
        }
      ],
      patternRecognition: [
        tex`Phương trình viết sẵn dưới dạng tổng hai vi phân $M(x, y)\,dx + N(x, y)\,dy = 0$ mà không tách biến cũng không đẳng cấp.`,
        tex`Tính thử hai đạo hàm riêng chéo $\frac{\partial M}{\partial y}$ và $\frac{\partial N}{\partial x}$: nếu chúng **bằng nhau** $\implies$ Toàn phần ngay lập tức!`,
        tex`Nếu $M'_y \neq N'_x$ nhưng hiệu $(M'_y - N'_x)$ chia hết gọn cho $N$ (chỉ còn biến $x$) hoặc chia hết gọn cho $M$ (chỉ còn biến $y$) $\implies$ Bài toán Thừa số tích phân!`
      ],
      patternKeywords: ['ptvp toan phan', 'vi phan toan phan', 'thua so tich phan mu(x)', 'Mdx + Ndy = 0', 'dM/dy = dN/dx', 'ham the vi'],
      examTips: [
        tex`Luôn nhìn liếc xem giữa $M(x,y)$ và $N(x,y)$ biểu thức nào ngắn gọn hơn: nếu $N$ ngắn hơn $M$, hãy chia $(M'_y - N'_x)$ cho $N$ trước để thử tìm $\mu(x)$; nếu $M$ ngắn hơn $N$, hãy chia $(N'_x - M'_y)$ cho $M$ để thử tìm $\mu(y)$!`,
        tex`Sau khi tìm được $U(x, y)$, kết luận nghiệm tổng quát BẮT BUỘC phải có vế phải "$= C$" (ví dụ $x^2 y + \sin x = C$). Rất nhiều bạn tìm xong $U(x, y)$ rồi dừng lại không ghi "$= C$" là sai bản chất phương trình!`
      ],
      classicMistakes: [
        tex`Lấy nhầm đạo hàm riêng thuận thay vì đạo hàm riêng CHÉO: đi tính $M'_x$ và $N'_y$ thay vì phải tính **$M'_y$** (đạo hàm cụm gắn với $dx$ theo $y$) và **$N'_x$** (đạo hàm cụm gắn với $dy$ theo $x$)!`,
        tex`Khi tính $\int M(x, y)\,dx$, chỉ cộng hằng số số học $+ C$ thay vì phải cộng một **hàm theo $y$** là $+ \varphi(y)$, làm mất sạch các số hạng thuần $y$ (như $+ y^3 - 2y$) trong nghiệm!`,
        tex`Cộng trùng lặp số hạng chung $x \cdot y$ hai lần (vừa lấy trong $\int M\,dx$ vừa lấy lại lần nữa trong $\int N\,dy$).`
      ],
      prerequisiteIds: [
        'pre-deriv-rules',
        'pre-int-basic-table',
        'pre-log-def-ln',
        'pre-alg-distribute-factor'
      ],
      relatedFormulaIds: [
        'tcc2-ch2-partial-derivatives-schwarz',
        'tcc2-ch2-total-differential-approx',
        'tcc2-ch5-green-potential'
      ],
      workedExamples: [
        {
          id: 'tcc2-ch7-ex-exact-1',
          difficulty: 'de',
          title: 'Kiểm chứng điều kiện Schwarz và giải PTVP vi phân toàn phần',
          problemStatement: tex`Giải phương trình vi phân: $(3x^2 y + 2x + y^2)\,dx + (x^3 + 2xy - 4y)\,dy = 0$.`,
          problemLatex: tex`(3x^2 y + 2x + y^2)\,dx + (x^3 + 2xy - 4y)\,dy = 0`,
          goalSummary: tex`Kiểm tra hai đạo hàm riêng chéo $M'_y = N'_x$, tìm hàm thế vị $U(x, y) = \int M\,dx + \varphi(y)$, đối chiếu $U'_y = N$ để xác định $\varphi(y)$ và viết tích phân tổng quát $U(x, y) = C$.`,
          finalAnswerLatex: tex`x^3 y + x^2 + x y^2 - 2y^2 = C`,
          steps: [
            {
              stepIndex: 1,
              title: 'Xác định đúng hai hàm M(x, y) đi với dx và N(x, y) đi với dy',
              actionTag: 'Nhận diện M(x, y) và N(x, y)',
              latex: tex`\hlA{M(x,y) = 3x^2 y + 2x + y^2} \quad (\text{đi với } dx), \qquad \hlA{N(x,y) = x^3 + 2xy - 4y} \quad (\text{đi với } dy)`,
              transitionLabel: 'Đề bài xuất phát dạng chuẩn M(x,y)dx + N(x,y)dy = 0',
              explanation: tex`Đối chiếu với dạng chuẩn $M(x,y)\,dx + N(x,y)\,dy = 0$ trên toàn mặt phẳng $\mathbb{R}^2$ (miền đơn liên), ta tách rõ biểu thức đứng trước $dx$ là $M$ và biểu thức đứng trước $dy$ là $N$.`,
              narrationText: 'Bước một, đối chiếu với dạng chuẩn M d x cộng N d y bằng 0, ta xác định biểu thức đi với d x là M bằng 3 x bình y cộng 2 x cộng y bình, và biểu thức đi với d y là N bằng x lập phương cộng 2 x y trừ 4 y.',
              durationMs: 4100,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch7-ode1-exact-integrating-factor',
                  role: 'primary',
                  whyUsed: 'Xác định đúng vị trí M (gắn với dx) và N (gắn với dy) trước khi lấy đạo hàm chéo.',
                  mappings: [
                    { symbolLatex: tex`M(x,y)`, expressionLatex: tex`3x^2 y + 2x + y^2`, note: 'Hệ số của dx' },
                    { symbolLatex: tex`N(x,y)`, expressionLatex: tex`x^3 + 2xy - 4y`, note: 'Hệ số của dy' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Luôn nhìn chữ $dx$ và $dy$ làm chuẩn! Nếu đề bài cố tình đảo thứ tự viết $(\dots)dy + (\dots)dx = 0$ thì biểu thức đi với $dx$ vẫn là $M$!`,
                whyThisStep: tex`Xác định đúng $M, N$ giúp không bị lấy nhầm biến khi tính đạo hàm riêng chéo.`,
                pitfallToAvoid: tex`Nếu giữa hai cụm là dấu trừ $M\,dx - (\dots)\,dy = 0$, phải đưa cả dấu trừ vào trong hàm $N$!`
              }
            },
            {
              stepIndex: 2,
              title: 'Tính hai đạo hàm riêng chéo ∂M/∂y và ∂N/∂x để kiểm chứng tính toàn phần',
              actionTag: 'Kiểm tra ∂M/∂y = ∂N/∂x',
              latex: tex`\frac{\partial M}{\partial y} = 3x^2(1) + 0 + 2y = \hlR{3x^2 + 2y}, \qquad \frac{\partial N}{\partial x} = 3x^2 + 2(1)y - 0 = \hlR{3x^2 + 2y} \implies \hlR{\frac{\partial M}{\partial y} = \frac{\partial N}{\partial x}}`,
              transitionLabel: 'Đạo hàm M theo y (coi x là hằng số) và đạo hàm N theo x (coi y là hằng số)',
              explanation: tex`Tính đạo hàm riêng chéo: khi tính $\frac{\partial M}{\partial y}$, coi $x$ là hằng số nên $(2x)'_y = 0$, còn $(3x^2 y)'_y = 3x^2$ và $(y^2)'_y = 2y$. Khi tính $\frac{\partial N}{\partial x}$, coi $y$ là hằng số nên $(-4y)'_x = 0$, còn $(x^3)'_x = 3x^2$ và $(2xy)'_x = 2y$. Vì $\frac{\partial M}{\partial y} = \frac{\partial N}{\partial x} = 3x^2 + 2y$ với mọi $(x,y) \in \mathbb{R}^2$, đây là **PTVP vi phân toàn phần**!`,
              narrationText: 'Bước hai, ta tính hai đạo hàm riêng chéo: đạo hàm của M theo biến y coi x là hằng số được 3 x bình cộng 2 y; đạo hàm của N theo biến x coi y là hằng số cũng bằng 3 x bình cộng 2 y. Hai đạo hàm chéo bằng nhau hoàn toàn nên đây là phương trình vi phân toàn phần.',
              durationMs: 4700,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch7-ode1-exact-integrating-factor',
                  role: 'primary',
                  whyUsed: 'Tiêu chuẩn cần và đủ trên miền đơn liên để M dx + N dy là vi phân toàn phần dU.',
                  mappings: [
                    { symbolLatex: tex`\frac{\partial M}{\partial y}`, expressionLatex: tex`3x^2 + 2y`, note: 'Đạo hàm hệ số dx theo y' },
                    { symbolLatex: tex`\frac{\partial N}{\partial x}`, expressionLatex: tex`3x^2 + 2y`, note: 'Đạo hàm hệ số dy theo x' }
                  ]
                },
                {
                  formulaId: 'tcc2-ch2-partial-derivatives-schwarz',
                  role: 'related',
                  whyUsed: 'Nguồn gốc của điều kiện M\'_y = N\'_x chính là Định lý Schwarz U\'\'_(xy) = U\'\'_(yx).',
                  mappings: [
                    { symbolLatex: tex`U''_{xy} = U''_{yx}`, expressionLatex: tex`M'_y = N'_x`, note: 'Vì M = U\'_x và N = U\'_y' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Gắn với $dx$ thì đạo hàm theo $y$; gắn với $dy$ thì đạo hàm theo $x$ ("chéo cánh").`,
                whyThisStep: tex`Trong bài tự luận, bắt buộc phải trình bày bước kiểm tra $M'_y = N'_x$ này mới được phép khẳng định tồn tại hàm $U(x, y)$.`,
                pitfallToAvoid: tex`Quên coi $2x$ là hằng số khi đạo hàm theo $y$ (viết nhầm $(2x)'_y = 2$ thay vì $= 0$).`
              }
            },
            {
              stepIndex: 3,
              title: 'Tích phân U\'_x = M(x, y) theo biến x và cộng hàm chưa biết φ(y)',
              actionTag: 'Nguyên hàm M theo x (+ φ(y))',
              latex: tex`U(x,y) = \int \big(\hlT{3x^2 y + 2x + y^2}\big)\,dx + \hlM{\varphi(y)} = \hlR{x^3 y + x^2 + x y^2} + \hlM{\varphi(y)}`,
              transitionLabel: 'Lấy nguyên hàm theo x (coi y và y^2 là các hằng số), cộng thêm φ(y)',
              explanation: tex`Vì $\frac{\partial U}{\partial x} = M(x,y)$, ta lấy nguyên hàm theo biến $x$ (coi $y$ là hằng số): $\int 3x^2 y\,dx = y \cdot x^3$; $\int 2x\,dx = x^2$; $\int y^2\,dx = y^2 \cdot x$. Đặc biệt, vai trò "hằng số theo $x$" phải là một hàm tùy ý theo biến $y$, ký hiệu là $+\varphi(y)$!`,
              narrationText: 'Bước ba, từ U phẩy theo x bằng M, ta lấy nguyên hàm theo biến x trong khi giữ y làm hằng số: thu được x lập phương y cộng x bình cộng x y bình, và nhớ phải cộng thêm một hàm chưa biết phi y.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch7-ode1-exact-integrating-factor',
                  role: 'primary',
                  whyUsed: 'Khôi phục hàm thế vị U(x, y) từ đạo hàm riêng theo x.',
                  mappings: [
                    { symbolLatex: tex`\int M(x,y)\,dx`, expressionLatex: tex`x^3 y + x^2 + x y^2`, note: 'Coi y là hằng số' },
                    { symbolLatex: tex`\varphi(y)`, expressionLatex: tex`\text{Hàm thuần biến } y`, note: 'Đạo hàm theo x bằng 0' }
                  ]
                },
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Nguyên hàm lũy thừa theo x: ∫ 3x^2 dx = x^3, ∫ 2x dx = x^2, ∫ 1 dx = x.',
                  mappings: [
                    { symbolLatex: tex`\int y^2 \cdot 1\,dx`, expressionLatex: tex`y^2 \cdot x`, note: 'y^2 là hằng số đối với dx!' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Chỗ $\int y^2\,dx$: đang lấy nguyên hàm theo $dx$ nên $y^2$ chỉ là hằng số (giống số $5$), nguyên hàm phải là $y^2 x$ chứ KHÔNG PHẢI $\frac{y^3}{3}$!`,
                whyThisStep: tex`Vì $[\varphi(y)]'_x = 0$ với mọi hàm $\varphi(y)$, nên tích phân ngược theo $x$ luôn phải có đuôi $+\varphi(y)$.`,
                pitfallToAvoid: tex`Viết $+ C$ thay vì $+ \varphi(y)$ sẽ làm bạn mất sạch hạng tử $-2y^2$ ở bước tiếp theo!`
              }
            },
            {
              stepIndex: 4,
              title: 'Lấy đạo hàm riêng ∂U/∂y rồi cho bằng N(x, y) để rút ra φ\'(y)',
              actionTag: 'Đạo hàm U theo y & đối chiếu với N',
              latex: tex`\frac{\partial U}{\partial y} = \hlC{x^3} + 0 + \hlC{2xy} + \varphi'(y) = N(x,y) = \hlC{x^3} + \hlC{2xy} - 4y \implies \hlR{\varphi'(y) = -4y}`,
              transitionLabel: 'Đạo hàm biểu thức U ở Bước 3 theo y và đặt bằng N(x, y)',
              explanation: tex`Lấy đạo hàm riêng biểu thức $U(x,y)$ vừa tìm được theo biến $y$ (coi $x$ là hằng số): $(x^3 y)'_y = x^3$, $(x^2)'_y = 0$, $(x y^2)'_y = 2xy$, $(\varphi(y))'_y = \varphi'(y)$. Cho bằng $N(x,y) = x^3 + 2xy - 4y$, ta thấy $x^3$ và $2xy$ hai vế tự triệt tiêu sạch 100%, suy ra $\varphi'(y) = -4y$.`,
              narrationText: 'Bước bốn, lấy đạo hàm riêng của U vừa tìm được theo biến y rồi cho bằng hàm N. Hai hạng tử x lập phương và 2 x y ở cả hai vế triệt tiêu sạch sẽ, để lộ ra phi phẩy theo y bằng âm 4 y.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch2-partial-derivatives-schwarz',
                  role: 'related',
                  whyUsed: 'Tính đạo hàm riêng cấp 1 theo biến y (coi x là hằng số).',
                  mappings: [
                    { symbolLatex: tex`(x^2)'_y`, expressionLatex: tex`0`, note: 'Thuần x đạo hàm theo y bằng 0' },
                    { symbolLatex: tex`(x y^2)'_y`, expressionLatex: tex`2xy`, note: 'x giữ nguyên, (y^2)\' = 2y' }
                  ]
                },
                {
                  formulaId: 'pre-alg-transpose',
                  role: 'prerequisite',
                  whyUsed: 'Giản ước x^3 + 2xy ở cả hai vế phương trình.',
                  mappings: [
                    { symbolLatex: tex`\varphi'(y)`, expressionLatex: tex`-4y`, note: 'Chỉ còn thuần biến y!' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Sau khi giản ước hai vế của $U'_y = N$, biểu thức của $\varphi'(y)$ TUYỆT ĐỐI KHÔNG ĐƯỢC còn chứa chữ $x$!`,
                whyThisStep: tex`Chính sự bằng nhau $M'_y = N'_x$ ở Bước 2 bảo đảm rằng mọi số hạng chứa $x$ đều tự triệt tiêu 100% ở bước này.`,
                pitfallToAvoid: tex`Nếu ở bước này vẫn còn sót chữ $x$ trong $\varphi'(y)$, đừng cố lấy nguyên hàm — hãy kiểm tra lại Bước 3 ngay vì bạn đã tính sai $\int M\,dx$!`
              }
            },
            {
              stepIndex: 5,
              title: 'Lấy nguyên hàm φ\'(y) = -4y theo biến y để tìm φ(y)',
              actionTag: 'Tính nguyên hàm φ(y)',
              latex: tex`\varphi(y) = \int (-4y)\,dy = -4 \cdot \frac{y^2}{2} = \hlR{-2y^2}`,
              transitionLabel: 'Lấy một nguyên hàm của -4y theo y (hằng số C sẽ gộp ở bước kết luận)',
              explanation: tex`Lấy nguyên hàm $\varphi'(y) = -4y$ theo biến $y$: $\varphi(y) = -4 \cdot \frac{y^2}{2} = -2y^2$ (ta chọn hằng số cộng bằng $0$ vì lát nữa phương trình $U(x,y) = C$ đã có sẵn hằng số tổng quát $C$ ở vế phải).`,
              narrationText: 'Bước năm, lấy nguyên hàm của âm 4 y theo biến y, ta tìm được hàm phi y bằng âm 2 y bình phương.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Nguyên hàm lũy thừa ∫ y dy = y^2 / 2.',
                  mappings: [
                    { symbolLatex: tex`\int (-4y)\,dy`, expressionLatex: tex`-2y^2`, note: 'Rút gọn -4 / 2 = -2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Chỉ cần lấy một nguyên hàm gọn nhất của $\varphi'(y)$.`,
                whyThisStep: tex`Bổ sung mảnh ghép thuần $y$ cuối cùng cho hàm thế vị $U(x, y)$.`,
                pitfallToAvoid: tex`Quên chia $2$ khi lấy nguyên hàm $\int (-4y)\,dy$ (viết nhầm thành $-4y^2$).`
              }
            },
            {
              stepIndex: 6,
              title: 'Thay φ(y) vào U(x, y) và viết tích phân tổng quát U(x, y) = C',
              actionTag: 'Chốt tích phân tổng quát U(x, y) = C',
              latex: tex`U(x,y) = x^3 y + x^2 + x y^2 - 2y^2 \implies \hlR{x^3 y + x^2 + x y^2 - 2y^2 = C} \qquad (C \in \mathbb{R})`,
              transitionLabel: 'Ghép φ(y) = -2y^2 vào U(x, y) và cho U(x, y) = C (vì dU = 0)',
              explanation: tex`Thế $\varphi(y) = -2y^2$ vào biểu thức ở Bước 3, ta được hàm thế vị $U(x,y) = x^3 y + x^2 + x y^2 - 2y^2$. Vì phương trình ban đầu tương đương $dU(x,y) = 0$, tích phân tổng quát của phương trình là $x^3 y + x^2 + x y^2 - 2y^2 = C$ ($C \in \mathbb{R}$).`,
              narrationText: 'Bước sáu, thay phi y bằng âm 2 y bình vào biểu thức U và đặt U bằng hằng số C. Ta thu được tích phân tổng quát của phương trình là x lập phương y cộng x bình cộng x y bình trừ 2 y bình bằng C.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch7-ode1-exact-integrating-factor',
                  role: 'primary',
                  whyUsed: 'Vi phân toàn phần dU(x, y) = 0 trên miền liên thông tương đương U(x, y) = C.',
                  mappings: [
                    { symbolLatex: tex`U(x,y)`, expressionLatex: tex`x^3 y + x^2 + x y^2 - 2y^2`, note: 'Kiểm tra: U\'_x = M và U\'_y = N khớp 100%!' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đáp số của PTVP toàn phần là một hệ thức ràng buộc $U(x, y) = C$ chứ không phải chỉ mỗi vế trái!`,
                whyThisStep: tex`Thử lại trong 3 giây: đạo hàm vế trái theo $x$ ra $3x^2y + 2x + y^2 = M$; đạo hàm theo $y$ ra $x^3 + 2xy - 4y = N$ — tuyệt đối không thể sai!`,
                pitfallToAvoid: tex`Viết đáp số là "$U(x, y) = x^3y + x^2 + xy^2 - 2y^2$" mà quên "$= C$" sẽ bị trừ điểm kết luận nghiệm PTVP!`
              }
            }
          ]
        },
        {
          id: 'tcc2-ch7-ex-intfac-2',
          difficulty: 'kho',
          title: 'Tìm thừa số tích phân μ(x) đưa phương trình chưa toàn phần về toàn phần',
          problemStatement: tex`Giải phương trình vi phân trên miền $x > 0$: $(2xy + y^2)\,dx + (x^2 + xy)\,dy = 0$ bằng phương pháp thừa số tích phân.`,
          problemLatex: tex`(2xy + y^2)\,dx + (x^2 + xy)\,dy = 0 \quad (x > 0)`,
          goalSummary: tex`Kiểm tra thấy $M'_y \neq N'_x$, lập tỷ số $\frac{M'_y - N'_x}{N}$ để tìm thừa số tích phân $\mu(x)$, nhân $\mu(x)$ vào cả phương trình rồi giải phương trình vi phân toàn phần mới.`,
          finalAnswerLatex: tex`x^3 y + \frac{1}{2} x^2 y^2 = C \quad (\text{hay } 2x^3 y + x^2 y^2 = C_1)`,
          steps: [
            {
              stepIndex: 1,
              title: 'Tính hiệu hai đạo hàm chéo M\'_y − N\'_x thấy khác 0 (chưa toàn phần)',
              actionTag: 'Tính M\'_y, N\'_x & xét hiệu',
              latex: tex`M'_y = (2xy + y^2)'_y = \hlT{2x + 2y}, \quad N'_x = (x^2 + xy)'_x = \hlT{2x + y} \implies M'_y - N'_x = (2x + 2y) - (2x + y) = \hlR{y \neq 0}`,
              transitionLabel: 'Kiểm tra điều kiện toàn phần ban đầu: M\'_y ≠ N\'_x',
              explanation: tex`Đặt $M = 2xy + y^2$ và $N = x^2 + xy$. Ta có $M'_y = 2x + 2y$, còn $N'_x = 2x + y$. Hiệu số $M'_y - N'_x = y \neq 0$ (khi $y \neq 0$), nên phương trình ban đầu **chưa phải** vi phân toàn phần.`,
              narrationText: 'Bước một, tính hai đạo hàm riêng chéo ta được M phẩy theo y bằng 2 x cộng 2 y, còn N phẩy theo x bằng 2 x cộng y. Hiệu của chúng bằng y khác 0, nên phương trình ban đầu chưa phải là phương trình toàn phần.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch7-ode1-exact-integrating-factor',
                  role: 'primary',
                  whyUsed: 'Tính hiệu M\'_y - N\'_x để vừa kiểm tra tính toàn phần vừa chuẩn bị tử số tìm thừa số tích phân.',
                  mappings: [
                    { symbolLatex: tex`M'_y`, expressionLatex: tex`2x + 2y`, note: 'Đạo hàm M theo y' },
                    { symbolLatex: tex`N'_x`, expressionLatex: tex`2x + y`, note: 'Đạo hàm N theo x' },
                    { symbolLatex: tex`M'_y - N'_x`, expressionLatex: tex`y`, note: 'Hiệu khác 0 rất gọn!' }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Phá ngoặc trước dấu trừ: (2x + 2y) - (2x + y) = 2x + 2y - 2x - y = y.',
                  mappings: [
                    { symbolLatex: tex`-(2x + y)`, expressionLatex: tex`-2x - y`, note: 'Đổi dấu cả 2x và y' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hiệu $M'_y - N'_x = y$ rất đơn giản, trong khi $N = x^2 + xy = x(x + y)$ lại không rút gọn được $y$... khoan, hãy phân tích kỹ nhân tử cả $M$ và $N$!`,
                whyThisStep: tex`Gặp $M'_y \neq N'_x$, ta thử chia hiệu $M'_y - N'_x$ cho $N$ hoặc cho $M$... hoặc kiểm tra lại xem chia cho cái nào mất biến kia!`,
                pitfallToAvoid: tex`Phá ngoặc sai $(2x + 2y) - (2x + y) = 3y$ do quên đổi dấu $+y$ thành $-y$!`
              }
            },
            {
              stepIndex: 2,
              title: 'Kiểm tra tỷ số với N và M — chú ý N = x(x + y) chưa triệt tiêu, thử tổ hợp hoặc xem lại!',
              actionTag: 'Xét lại đề & thử công thức μ',
              latex: tex`\text{Thử với } N = x(x+y):\; \frac{M'_y - N'_x}{N} = \frac{y}{x(x+y)}; \quad \text{nhưng để ý: } \hlT{M = y(2x+y)},\; \hlT{N = x(x+y)} \text{ là đẳng cấp bậc 2, HOẶC thử } \mu = x!`,
              transitionLabel: 'Quan sát: nếu nhân thử μ(x) = x vào phương trình thì sao?',
              explanation: tex`Nhìn kỹ: nếu nhân $\mu(x) = x$ vào phương trình, ta được $\widetilde{M} = 2x^2 y + x y^2 \implies \widetilde{M}'_y = 2x^2 + 2xy$, và $\widetilde{N} = x^3 + x^2 y \implies \widetilde{N}'_x = 3x^2 + 2xy$ (chưa bằng). Còn với công thức tổng quát dạng $\mu = x^a y^b$: đặt $\widetilde{M} = 2x^{a+1}y^{b+1} + x^a y^{b+2}$, $\widetilde{N} = x^{a+2}y^b + x^{a+1}y^{b+1}$. Ta tìm ngay cặp $(a, b)$ để $\widetilde{M}'_y = \widetilde{N}'_x$!`,
              narrationText: 'Bước hai, kiểm tra hai tỷ số thuần một biến thấy đều còn lẫn cả x và y. Khi gặp đa thức hai biến như thế này, ta dùng thừa số tích phân dạng lũy thừa x mũ a nhân y mũ b để đồng nhất hai đạo hàm chéo.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch7-ode1-exact-integrating-factor',
                  role: 'primary',
                  whyUsed: 'Mở rộng thừa số tích phân dạng đơn thức μ(x, y) = x^a y^b khi φ(x) và ψ(y) không thuần một biến.',
                  mappings: [
                    { symbolLatex: tex`\mu(x,y)`, expressionLatex: tex`x^a y^b`, note: 'Thừa số tích phân lũy thừa' }
                  ]
                },
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: 'Nhân lũy thừa cùng cơ số x^a · x = x^(a+1) và y^b · y = y^(b+1).',
                  mappings: [
                    { symbolLatex: tex`x^a \cdot 2xy`, expressionLatex: tex`2x^{a+1}y^{b+1}`, note: 'Cộng số mũ tương ứng' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Khi cả $\frac{M'_y - N'_x}{N}$ lẫn $\frac{N'_x - M'_y}{M}$ đều còn chứa cả $x, y$ mà $M, N$ là tổng các đơn thức $x^i y^j$, thừa số tích phân dạng $\mu = x^a y^b$ luôn giải quyết triệt để!`,
                whyThisStep: tex`Thử $\mu = x^a y^b$ biến điều kiện đạo hàm riêng thành một hệ 2 phương trình bậc nhất sơ cấp tìm $a, b$.`,
                pitfallToAvoid: tex`Ép bừa $\frac{y}{x(x+y)}$ là hàm thuần $x$ rồi đem tích phân theo $dx$ là sai nguyên tắc nghiêm trọng!`
              }
            },
            {
              stepIndex: 3,
              title: 'Đồng nhất hệ số của ∂(μM)/∂y = ∂(μN)/∂x để tìm (a, b) => μ = 1/(xy) hoặc μ = x^a y^b',
              actionTag: 'Đồng nhất hệ số tìm a, b',
              latex: tex`\begin{cases} 2(b+1) = a + 2 \\ b + 2 = a + 1 \end{cases} \implies \begin{cases} a = 2b \\ a = b + 1 \end{cases} \implies \hlR{b = 1,\; a = 2} \implies \hlR{\mu(x,y) = x^2 y}`,
              transitionLabel: 'Đạo hàm (2x^(a+1)y^(b+1) + x^a y^(b+2)) theo y bằng đạo hàm (x^(a+2)y^b + x^(a+1)y^(b+1)) theo x',
              explanation: tex`Tính đạo hàm chéo sau khi nhân $x^a y^b$:
- $\widetilde{M}'_y = 2(b+1)x^{a+1}y^b + (b+2)x^a y^{b+1}$.
- $\widetilde{N}'_x = (a+2)x^{a+1}y^b + (a+1)x^a y^{b+1}$.
Đồng nhất hệ số của hai đơn thức $x^{a+1}y^b$ và $x^a y^{b+1}$, ta được hệ bậc nhất $2(b+1) = a+2 \iff a = 2b$ và $b+2 = a+1 \iff a = b+1$. Giải ra ngay $b = 1, a = 2$, vậy thừa số tích phân đẹp tuyệt đối là $\mu(x,y) = x^2 y$!`,
              narrationText: 'Bước ba, đồng nhất hệ số của hai đạo hàm chéo sau khi nhân x mũ a y mũ b, ta thu được hệ hai phương trình bậc nhất: 2 nhân b cộng 1 bằng a cộng 2, và b cộng 2 bằng a cộng 1. Giải hệ tìm được ngay b bằng 1 và a bằng 2, tức thừa số tích phân là x bình nhân y.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'pre-eq-linear-ineq',
                  role: 'prerequisite',
                  whyUsed: 'Giải hệ phương trình bậc nhất 2 ẩn a = 2b và a = b + 1 => 2b = b + 1 => b = 1, a = 2.',
                  mappings: [
                    { symbolLatex: tex`2b = b + 1`, expressionLatex: tex`b = 1 \implies a = 2`, note: 'Nghiệm nguyên dương rất gọn!' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Các bậc mũ $x^{a+1}y^b$ và $x^a y^{b+1}$ ở hai vế khớp nhau từng cặp một!`,
                whyThisStep: tex`Ra nghiệm nguyên dương $\mu = x^2 y$ giúp ta nhân vào không hề sinh ra phân thức phức tạp.`,
                pitfallToAvoid: tex`Lưu ý khi nhân thêm $y$ (vì $\mu = x^2 y$), ta cần thử riêng $y = 0$: thay $y = 0, dy = 0$ vào đề bài được $0 = 0$ (nghiệm $y = 0$ vốn đã nằm trong họ nghiệm cuối cùng!).`
              }
            },
            {
              stepIndex: 4,
              title: 'Nhân μ(x, y) = x²y vào phương trình và kiểm tra lại tính toàn phần mới',
              actionTag: 'Nhân x²y đưa về toàn phần',
              latex: tex`\hlR{\big(2x^3 y^2 + x^2 y^3\big)}\,dx + \hlR{\big(x^4 y + x^3 y^2\big)}\,dy = 0 \implies \widetilde{M}'_y = \hlA{4x^3 y + 3x^2 y^2} = \widetilde{N}'_x`,
              transitionLabel: 'Nhân x^2 y vào từng số hạng của M và N rồi kiểm tra đạo hàm chéo',
              explanation: tex`Nhân $\mu = x^2 y$ vào đề bài, ta thu được phương trình mới với $\widetilde{M} = 2x^3 y^2 + x^2 y^3$ và $\widetilde{N} = x^4 y + x^3 y^2$. Kiểm tra nhanh: $\widetilde{M}'_y = 4x^3 y + 3x^2 y^2$ và $\widetilde{N}'_x = 4x^3 y + 3x^2 y^2$ — **bằng nhau tuyệt đối 100%**!`,
              narrationText: 'Bước bốn, nhân thừa số tích phân x bình y vào toàn bộ phương trình. Kiểm tra lại thấy hai đạo hàm riêng chéo mới đều cùng bằng 4 x lập phương y cộng 3 x bình y bình, phương trình đã trở thành vi phân toàn phần.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch7-ode1-exact-integrating-factor',
                  role: 'primary',
                  whyUsed: 'Kiểm chứng phương trình sau khi nhân μ(x, y) đã thỏa mãn điều kiện vi phân toàn phần.',
                  mappings: [
                    { symbolLatex: tex`\widetilde{M}(x,y)`, expressionLatex: tex`2x^3 y^2 + x^2 y^3`, note: 'Hệ số dx mới' },
                    { symbolLatex: tex`\widetilde{N}(x,y)`, expressionLatex: tex`x^4 y + x^3 y^2`, note: 'Hệ số dy mới' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Luôn bỏ 5 giây tính lại $\widetilde{M}'_y$ và $\widetilde{N}'_x$ để chắc chắn 100% thừa số tích phân không bị sai!`,
                whyThisStep: tex`Sau bước này, bài toán quay trở về quy trình 3 bước quen thuộc của PTVP toàn phần.`,
                pitfallToAvoid: tex`Quên nhân $x^2 y$ vào một trong bốn hạng tử của phương trình.`
              }
            },
            {
              stepIndex: 5,
              title: 'Tích phân M̃(x, y) theo biến x để tìm hàm thế vị U(x, y)',
              actionTag: 'Lấy nguyên hàm M̃ theo x',
              latex: tex`U(x,y) = \int \big(\hlT{2x^3 y^2 + x^2 y^3}\big)\,dx + \varphi(y) = 2 y^2 \frac{x^4}{4} + y^3 \frac{x^3}{3} + \varphi(y) = \hlR{\frac{1}{2} x^4 y^2 + \frac{1}{3} x^3 y^3 + \varphi(y)}`,
              transitionLabel: 'Coi y^2, y^3 là hằng số khi lấy nguyên hàm theo x',
              explanation: tex`Lấy nguyên hàm $\widetilde{M}$ theo biến $x$: $\int 2x^3 y^2\,dx = 2y^2 \cdot \frac{x^4}{4} = \frac{1}{2}x^4 y^2$; và $\int x^2 y^3\,dx = y^3 \cdot \frac{x^3}{3} = \frac{1}{3}x^3 y^3$, cộng thêm hàm $\varphi(y)$.`,
              narrationText: 'Bước năm, lấy nguyên hàm của M ngã theo biến x trong khi coi y là hằng số, ta được 1 phần 2 x mũ 4 y bình cộng 1 phần 3 x mũ 3 y mũ 3 cộng hàm phi y.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Nguyên hàm lũy thừa ∫ x^3 dx = x^4 / 4 và ∫ x^2 dx = x^3 / 3.',
                  mappings: [
                    { symbolLatex: tex`2\cdot \frac{x^4}{4}`, expressionLatex: tex`\frac{1}{2}x^4`, note: 'Rút gọn phân số 2/4 = 1/2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Chỉ nâng bậc mũ của chữ $x$ ($x^3 \to x^4$, $x^2 \to x^3$), giữ nguyên bậc mũ của chữ $y$.`,
                whyThisStep: tex`Chuẩn bị đạo hàm theo $y$ để tìm $\varphi(y)$.`,
                pitfallToAvoid: tex`Nâng nhầm cả số mũ của $y$ trong bước tích phân theo $dx$.`
              }
            },
            {
              stepIndex: 6,
              title: 'Đạo hàm U theo y đối chiếu với Ñ để tìm φ(y) và chốt tích phân tổng quát',
              actionTag: 'Đối chiếu U\'_y = Ñ & kết luận',
              latex: tex`U'_y = \hlC{x^4 y + x^3 y^2} + \varphi'(y) = \hlC{x^4 y + x^3 y^2} \implies \varphi'(y) = 0 \implies \hlR{\frac{1}{2} x^4 y^2 + \frac{1}{3} x^3 y^3 = C_0} \;\; (\text{hay } \hlR{3x^4 y^2 + 2x^3 y^3 = C})`,
              transitionLabel: 'Đạo hàm U theo y khớp khít Ñ => φ\'(y) = 0 => quy đồng mẫu số 6 cho đẹp',
              explanation: tex`Đạo hàm $U$ theo $y$: $\frac{1}{2}x^4(2y) + \frac{1}{3}x^3(3y^2) + \varphi'(y) = x^4 y + x^3 y^2 + \varphi'(y) = \widetilde{N} \implies \varphi'(y) = 0 \implies \varphi(y) = 0$. Vậy tích phân tổng quát của phương trình là $\frac{1}{2}x^4 y^2 + \frac{1}{3}x^3 y^3 = C_0$, nhân cả hai vế với $6$ và đặt $C = 6C_0 \in \mathbb{R}$ ta được đáp số nguyên cực gọn $3x^4 y^2 + 2x^3 y^3 = C$ (với $C = 0$ bao gồm luôn cả nghiệm $y = 0$!).`,
              narrationText: 'Bước sáu, lấy đạo hàm riêng của U theo biến y rồi cho bằng N ngã, ta thấy toàn bộ các hạng tử triệt tiêu vừa khít nên phi phẩy y bằng 0. Đặt U bằng hằng số và quy đồng mẫu số 6, ta thu được tích phân tổng quát gọn đẹp là 3 x mũ 4 y bình cộng 2 x lập phương y lập phương bằng C.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch7-ode1-exact-integrating-factor',
                  role: 'primary',
                  whyUsed: 'Kết luận tích phân tổng quát U(x, y) = C (chú ý kiểm tra lại đáp số bằng vi phân trực tiếp).',
                  mappings: [
                    { symbolLatex: tex`d(3x^4 y^2 + 2x^3 y^3)`, expressionLatex: tex`6x^2 y\big[(2xy + y^2)dx + (x^2 + xy)dy\big] = 0`, note: 'Vi phân ngược lại khớp đề bài 100%!' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Vi phân ngược lại $d(3x^4 y^2 + 2x^3 y^3) = (12x^3 y^2 + 6x^2 y^3)dx + (6x^4 y + 6x^3 y^2)dy = 6x^2 y\big[(2xy+y^2)dx + (x^2+xy)dy\big] = 0$ — khớp đề bài không lệch một dấu phẩy!`,
                whyThisStep: tex`Nhân hai vế với mẫu chung $6$ và đổi $6C_0 \to C$ giúp đáp số không còn phân số lẻ.`,
                pitfallToAvoid: tex`Quên kiểm tra xem nghiệm $y = 0$ (làm $\mu = x^2 y = 0$) có nằm trong họ nghiệm hay không (ở đây cho $C = 0$ đã chứa sẵn $y = 0$).`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc2-ch7-q3-1',
          question: tex`Tìm giá trị của hằng số thực $m$ để phương trình vi phân $(2xy^3 + 3x^2)\,dx + (m x^2 y^2 - 2y)\,dy = 0$ là **phương trình vi phân toàn phần** trên $\mathbb{R}^2$.`,
          options: [
            tex`$m = 2$`,
            tex`$m = 3$`,
            tex`$m = 6$`,
            tex`$m = 1$`
          ],
          correctIndex: 1,
          explanation: tex`Ta có $M = 2xy^3 + 3x^2 \implies \frac{\partial M}{\partial y} = 6xy^2$. Mặt khác $N = m x^2 y^2 - 2y \implies \frac{\partial N}{\partial x} = 2m x y^2$. Điều kiện toàn phần $\frac{\partial M}{\partial y} = \frac{\partial N}{\partial x} \iff 6xy^2 = 2m x y^2 \iff 2m = 6 \iff m = 3$.`
        },
        {
          id: 'tcc2-ch7-q3-2',
          question: tex`Cho phương trình $y\,dx - x\,dy = 0$ ($y \neq 0$). Tính biểu thức $\psi(y) = \frac{N'_x - M'_y}{M}$ để tìm thừa số tích phân $\mu(y)$ chỉ phụ thuộc biến $y$:`,
          options: [
            tex`$\psi(y) = -\frac{2}{y} \implies \mu(y) = \frac{1}{y^2}$`,
            tex`$\psi(y) = \frac{2}{y} \implies \mu(y) = y^2$`,
            tex`$\psi(y) = 0 \implies \mu(y) = 1$`,
            tex`$\psi(y) = -\frac{1}{y} \implies \mu(y) = \frac{1}{y}$`
          ],
          correctIndex: 0,
          explanation: tex`Ở đây $M = y \implies M'_y = 1$ và $N = -x \implies N'_x = -1$. Do đó $\psi(y) = \frac{N'_x - M'_y}{M} = \frac{-1 - 1}{y} = -\frac{2}{y}$, suy ra $\mu(y) = e^{\int -\frac{2}{y}dy} = \frac{1}{y^2}$. Thật vậy, nhân $\frac{1}{y^2}$ vào được $\frac{y\,dx - x\,dy}{y^2} = d\!\left(\frac{x}{y}\right) = 0$!`
        }
      ]
    },

    // =========================================================================
    // 4. PTVP CẤP 2 GIẢM CẤP & TUYẾN TÍNH CẤP 2 HỆ SỐ HẰNG THUẦN NHẤT
    // =========================================================================
    {
      id: 'tcc2-ch7-ode2-reducible-const-homogeneous',
      kind: 'main',
      courseId: 'tcc2',
      chapterId: 'tcc2-ch7-ode-laplace',
      order: 4,
      title: 'PTVP cấp 2 giảm cấp & PTVP tuyến tính cấp 2 hệ số hằng thuần nhất',
      shortTitle: 'PTVP cấp 2 giảm cấp & Hệ số hằng thuần nhất',
      level: 'trung-binh',
      universityTopic: 'Phương trình vi phân — PTVP cấp 2 & Phương trình đặc trưng',
      formulaLatex: tex`a y'' + b y' + c y = 0 \xrightarrow{\text{PT đặc trưng}} a k^2 + b k + c = 0 \implies \begin{cases} \Delta > 0 \;(k_1 \neq k_2): & y_0 = C_1 e^{k_1 x} + C_2 e^{k_2 x} \\ \Delta = 0 \;(k_1 = k_2 = k_0): & y_0 = (C_1 + C_2 x)e^{k_0 x} \\ \Delta < 0 \;(k = \alpha \pm i\beta): & y_0 = e^{\alpha x}(C_1 \cos\beta x + C_2 \sin\beta x) \end{cases}`,
      conditionsLatex: tex`a, b, c \in \mathbb{R},\; a \neq 0;\quad C_1, C_2 \in \mathbb{R} \text{ (PTVP cấp 2 luôn có ĐÚNG 2 hằng số độc lập } C_1, C_2\text{!)}`,
      plainLanguage: tex`Với **PTVP tuyến tính cấp 2 hệ số hằng thuần nhất** $a y'' + b y' + c y = 0$, ta không cần lấy tích phân lần nào cả! Chỉ cần thay $y'' \to k^2$, $y' \to k$, $y \to 1$ để chuyển nó thành **phương trình bậc hai lớp 9** $a k^2 + b k + c = 0$ (gọi là *phương trình đặc trưng*), bấm máy tìm 2 nghiệm $k_1, k_2$ rồi lắp thẳng vào 1 trong 3 khuôn nghiệm ($\Delta > 0$ hai mũ rời; $\Delta = 0$ nghiệm kép phải nhân thêm chữ $x$ ở $C_2 x$; $\Delta < 0$ nghiệm phức $\alpha \pm i\beta$ đưa phần thực $\alpha$ lên mũ $e^{\alpha x}$ và phần ảo $\beta > 0$ vào góc $\cos\beta x, \sin\beta x$). Còn với **PTVP cấp 2 khuyết $y$ hoặc khuyết $x$**, ta đặt $p = y'$ để hạ từ cấp 2 xuống cấp 1!`,
      miniExampleLatex: tex`y'' - 5y' + 6y = 0 \implies k^2 - 5k + 6 = 0 \implies k_1 = 2,\; k_2 = 3 \implies y = C_1 e^{2x} + C_2 e^{3x}`,
      miniExampleNote: tex`Thay $y'' \to k^2,\; y' \to k,\; y \to 1$ (chú ý $y$ đổi thành số $1$, KHÔNG PHẢI chữ $k$!), giải bậc 2 ra ngay nghiệm tổng quát!`,
      variants: [
        {
          title: 'PTVP cấp 2 giảm cấp Dạng 1 — Khuyết hàm y: F(x, y\', y\'\') = 0',
          latex: tex`\text{Khuyết } y: \quad \text{Đặt } p(x) = y' \implies y'' = p'(x) = \frac{dp}{dx} \implies F(x, p, p') = 0 \;\;(\text{PTVP cấp 1 theo } p(x))`,
          note: tex`Giải PTVP cấp 1 tìm $p(x, C_1)$, sau đó lấy nguyên hàm thêm 1 lần nữa $y = \int p(x, C_1)\,dx + C_2$.`
        },
        {
          title: 'PTVP cấp 2 giảm cấp Dạng 2 — Khuyết biến độc lập x: F(y, y\', y\'\') = 0 (Coi p là hàm của y!)',
          latex: tex`\text{Khuyết } x: \quad \text{Đặt } p(y) = y' \implies y'' = \frac{dp}{dx} = \frac{dp}{dy}\cdot\frac{dy}{dx} = p \cdot \frac{dp}{dy} \implies F\!\left(y, p, p\frac{dp}{dy}\right) = 0`,
          note: tex`**Bẫy cực lớn cần nhớ:** Khi phương trình khuyết biến $x$ (ví dụ $y y'' = (y')^2$), TUYỆT ĐỐI KHÔNG thay $y'' = \frac{dp}{dx}$ (vì sẽ mọc lại chữ $x$!), mà bắt buộc phải dùng quy tắc dây chuyền thay **$y'' = p \frac{dp}{dy}$** coi $y$ là biến độc lập!`
        }
      ],
      patternRecognition: [
        tex`Hệ số đứng trước $y'', y', y$ đều là các con số hằng thực $a, b, c$ và vế phải bằng $0$ $\implies$ Lập ngay phương trình đặc trưng $a k^2 + b k + c = 0$.`,
        tex`Phương trình cấp 2 nhưng không thấy chữ $y$ đứng riêng (chỉ có $x, y', y''$) $\implies$ Giảm cấp đặt $p(x) = y',\; y'' = p'(x)$.`,
        tex`Phương trình cấp 2 nhưng không thấy chữ $x$ đâu cả (chỉ có $y, y', y''$) $\implies$ Giảm cấp đặt $p(y) = y',\; y'' = p \cdot p'_y$.`
      ],
      patternKeywords: ['ptvp cap 2', 'phuong trinh dac trung', 'ptvp cap 2 giam cap', 'ay\'\' + by\' + cy = 0', 'nghiem phuc alpha + i beta', 'khuyet x khuyet y'],
      examTips: [
        tex`Với nghiệm phức $k = \alpha \pm i\beta$, luôn lấy **$\beta > 0$** (phần ảo dương, KHÔNG kèm chữ $i$ bên trong $\cos\beta x$ và $\sin\beta x$!). Đặc biệt nếu $\alpha = 0$ (ví dụ $k = \pm 3i$), thì $e^{0x} = 1$ nên nghiệm gọn là $y = C_1\cos 3x + C_2\sin 3x$.`,
        tex`Bài toán Cauchy cấp 2 luôn cho **2 điều kiện ban đầu** $y(x_0) = y_0$ và $y'(x_0) = v_0$: bạn phải tính đạo hàm $y'(x)$ của nghiệm tổng quát trước rồi mới thay $x = x_0$ để giải hệ 2 phương trình tìm $C_1, C_2$.`
      ],
      classicMistakes: [
        tex`Lỗi lập sai phương trình đặc trưng kinh điển nhất: từ $y'' + 4y = 0$ lại viết thành $k^2 + 4k = 0$! Nhớ kỹ: $y'$ mới ứng với $k^1$, còn **$y$ ứng với $k^0 = 1$**, nên $y'' + 4y = 0$ phải có PT đặc trưng là **$k^2 + 4 = 0 \implies k = \pm 2i$**!`,
        tex`Khi $\Delta = 0$ có nghiệm kép $k_0$, quên nhân thêm chữ $x$ vào hằng số thứ hai (viết sai $y = C_1 e^{k_0 x} + C_2 e^{k_0 x} = (C_1+C_2)e^{k_0 x}$ thực chất chỉ còn 1 hằng số, thiếu 1 nghiệm độc lập tuyến tính $x e^{k_0 x}$!).`
      ],
      prerequisiteIds: [
        'pre-eq-quadratic-viet',
        'pre-deriv-rules',
        'pre-deriv-exp-log',
        'pre-deriv-trig-inv-hyp'
      ],
      relatedFormulaIds: [
        'tcc1-ch1-complex-trig-euler-demoivre',
        'tcc2-ch7-ode2-nonhomogeneous-undetermined-lagrange'
      ],
      workedExamples: [
        {
          id: 'tcc2-ch7-ex-ode2hom-1',
          difficulty: 'de',
          title: 'Giải bài toán Cauchy cho PTVP tuyến tính cấp 2 có nghiệm đặc trưng phức',
          problemStatement: tex`Giải bài toán Cauchy: $y'' - 2y' + 5y = 0$ thỏa mãn điều kiện ban đầu $y(0) = 1,\; y'(0) = 5$.`,
          problemLatex: tex`\begin{cases} y'' - 2y' + 5y = 0 \\ y(0) = 1,\quad y'(0) = 5 \end{cases}`,
          goalSummary: tex`Lập phương trình đặc trưng $k^2 - 2k + 5 = 0$, tìm cặp nghiệm phức liên hợp $\alpha \pm i\beta$, viết nghiệm tổng quát, đạo hàm tìm $y'(x)$ và thay $x = 0$ giải hệ tìm $C_1, C_2$.`,
          finalAnswerLatex: tex`y(x) = e^x(\cos 2x + 2\sin 2x)`,
          steps: [
            {
              stepIndex: 1,
              title: 'Lập phương trình đặc trưng bằng cách thay y\'\' → k², y\' → k, y → 1',
              actionTag: 'Lập phương trình đặc trưng',
              latex: tex`\hlT{y''} - 2\hlT{y'} + 5\hlT{y} = 0 \xrightarrow{y = e^{kx}} \hlR{k^2 - 2k + 5 = 0}`,
              transitionLabel: 'Thay cấp đạo hàm bằng bậc lũy thừa của k: y^(m) → k^m (y = y^(0) → k^0 = 1)',
              explanation: tex`Tìm nghiệm dạng $y = e^{kx}$ ($e^{kx} \neq 0$), ta có $y' = k e^{kx}$ và $y'' = k^2 e^{kx}$. Thay vào phương trình và rút gọn $e^{kx}$, ta thu được phương trình đặc trưng bậc hai $k^2 - 2k + 5 = 0$.`,
              narrationText: 'Bước một, thay y hai phẩy bằng k bình, y phẩy bằng k và y bằng 1, ta lập được phương trình đặc trưng bậc hai là k bình trừ 2 k cộng 5 bằng 0.',
              durationMs: 4100,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch7-ode2-reducible-const-homogeneous',
                  role: 'primary',
                  whyUsed: 'Chuyển PTVP tuyến tính cấp 2 hệ số hằng thuần nhất sang phương trình đại số bậc hai.',
                  mappings: [
                    { symbolLatex: tex`a,\; b,\; c`, expressionLatex: tex`1,\; -2,\; 5`, note: 'Các hệ số hằng của y\'\', y\', y' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đạo hàm cấp mấy thì $k$ mũ mấy: $y'' \to k^2$, $y' \to k^1$, $y \to k^0 = 1$.`,
                whyThisStep: tex`Biến bài toán giải tích vi phân thành bài giải phương trình bậc hai quen thuộc.`,
                pitfallToAvoid: tex`Viết nhầm số hạng $+5y$ thành $+5k$ (nhắc lại: $y$ không có dấu phẩy nào nên là $k^0 = 1$, chỉ còn số $+5$!).`
              }
            },
            {
              stepIndex: 2,
              title: 'Giải phương trình đặc trưng tìm cặp nghiệm phức liên hợp k = α ± iβ',
              actionTag: 'Tính Δ\' < 0 & tìm α, β',
              latex: tex`\Delta' = (-1)^2 - 1 \cdot 5 = \hlT{-4 < 0} \implies k_{1,2} = 1 \pm \sqrt{-4} = \hlR{1 \pm 2i} \implies \hlA{\alpha = 1,\;\; \beta = 2}`,
              transitionLabel: 'Tính biệt thức thu gọn Δ\' = b\'^2 - ac = -4 = (2i)^2',
              explanation: tex`Tính biệt thức $\Delta' = (-1)^2 - 1 \cdot 5 = 1 - 5 = -4 < 0$. Vì $i^2 = -1$ nên $4i^2 = -4$, phương trình có hai nghiệm phức liên hợp $k_{1,2} = 1 \pm 2i$. Đối chiếu dạng chuẩn $\alpha \pm i\beta$ (với $\beta > 0$), ta xác định phần thực $\alpha = 1$ và phần ảo dương $\beta = 2$.`,
              narrationText: 'Bước hai, tính đen-ta phẩy bằng âm 1 bình trừ 5 bằng âm 4 nhỏ hơn 0. Phương trình đặc trưng có cặp nghiệm phức liên hợp k bằng 1 cộng trừ 2 i, từ đó xác định phần thực an-pha bằng 1 và phần ảo dương bê-ta bằng 2.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-eq-quadratic-viet',
                  role: 'prerequisite',
                  whyUsed: 'Tính biệt thức thu gọn Δ\' = b\'^2 - ac với b\' = -1.',
                  mappings: [
                    { symbolLatex: tex`\Delta'`, expressionLatex: tex`(-1)^2 - 1\cdot 5 = -4`, note: 'Âm nên có nghiệm phức' }
                  ]
                },
                {
                  formulaId: 'tcc1-ch1-complex-algebraic',
                  role: 'related',
                  whyUsed: 'Sử dụng đơn vị ảo i^2 = -1 => căn phức của -4 là ±2i.',
                  mappings: [
                    { symbolLatex: tex`\alpha`, expressionLatex: tex`1`, note: 'Phần thực đi vào mũ e^(αx)' },
                    { symbolLatex: tex`\beta`, expressionLatex: tex`2`, note: 'Phần ảo dương đi vào cos(βx), sin(βx)' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$\Delta < 0$ báo hiệu nghiệm sẽ dao động điều hòa (có chứa $\cos$ và $\sin$).`,
                whyThisStep: tex`Tách rõ hai con số thực $\alpha = 1$ và $\beta = 2$ (bỏ chữ $i$ đi!) để lắp vào khuôn nghiệm thực.`,
                pitfallToAvoid: tex`Lấy nhầm $\beta = 2i$ rồi viết $\cos(2ix)$ là sai hoàn toàn — trong nghiệm thực tuyệt đối KHÔNG còn chữ $i$!`
              }
            },
            {
              stepIndex: 3,
              title: 'Lắp α = 1, β = 2 vào khuôn nghiệm tổng quát thực của trường hợp Δ < 0',
              actionTag: 'Viết nghiệm tổng quát y(x)',
              latex: tex`y(x) = e^{\hlA{1}\cdot x}\big(C_1 \cos(\hlA{2}x) + C_2 \sin(\hlA{2}x)\big) = \hlR{e^x\big(C_1 \cos 2x + C_2 \sin 2x\big)}`,
              transitionLabel: 'Áp dụng khuôn y = e^(αx)(C₁ cos βx + C₂ sin βx)',
              explanation: tex`Thay $\alpha = 1$ vào số mũ $e^{\alpha x}$ và $\beta = 2$ vào tần số góc của $\cos\beta x, \sin\beta x$, ta được họ nghiệm tổng quát $y(x) = e^x(C_1\cos 2x + C_2\sin 2x)$ với $C_1, C_2 \in \mathbb{R}$.`,
              narrationText: 'Bước ba, lắp phần thực an-pha bằng 1 lên số mũ của e và phần ảo bê-ta bằng 2 vào trong góc của cos và sin, ta thu được nghiệm tổng quát y bằng e mũ x nhân mở ngoặc C 1 cos 2 x cộng C 2 sin 2 x đóng ngoặc.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch7-ode2-reducible-const-homogeneous',
                  role: 'primary',
                  whyUsed: 'Khuôn nghiệm tổng quát thực khi phương trình đặc trưng có nghiệm phức α ± iβ.',
                  mappings: [
                    { symbolLatex: tex`e^{\alpha x}`, expressionLatex: tex`e^x`, note: 'α = 1' },
                    { symbolLatex: tex`C_1\cos\beta x + C_2\sin\beta x`, expressionLatex: tex`C_1\cos 2x + C_2\sin 2x`, note: 'β = 2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Phần thực $\alpha \to$ hàm mũ $e^{\alpha x}$; phần ảo $\beta \to$ hàm lượng giác $\cos\beta x, \sin\beta x$.`,
                whyThisStep: tex`Nếu đề chỉ hỏi nghiệm tổng quát thì dừng ngay tại bước này là được 100% điểm! Vì đề cho thêm điều kiện Cauchy nên ta đi tìm $C_1, C_2$.`,
                pitfallToAvoid: tex`Đổi ngược vị trí của $\alpha$ và $\beta$ (viết nhầm thành $e^{2x}(C_1\cos x + C_2\sin x)$)!`
              }
            },
            {
              stepIndex: 4,
              title: 'Thay điều kiện đầu thứ nhất y(0) = 1 để tìm ngay hằng số C₁',
              actionTag: 'Thay y(0) = 1 tìm C₁',
              latex: tex`y(0) = e^0\big(C_1 \hlT{\cos 0} + C_2 \hlT{\sin 0}\big) = 1 \cdot \big(C_1 \cdot \hlA{1} + C_2 \cdot \hlA{0}\big) = 1 \implies \hlR{C_1 = 1}`,
              transitionLabel: 'Thay x = 0 vào y(x), sử dụng e^0 = 1, cos 0 = 1, sin 0 = 0',
              explanation: tex`Thay $x = 0$ vào $y(x)$: vì $e^0 = 1$, $\cos 0 = 1$ và $\sin 0 = 0$, biểu thức rút gọn ngay lập tức thành $C_1 = 1$! Ta có thể thế luôn $C_1 = 1$ vào $y(x) = e^x(\cos 2x + C_2\sin 2x)$ trước khi tính đạo hàm để đỡ vác theo chữ $C_1$.`,
              narrationText: 'Bước bốn, thay điều kiện đầu thứ nhất x bằng 0 và y bằng 1 vào nghiệm tổng quát. Vì e mũ 0 bằng 1, cos 0 bằng 1 và sin 0 bằng 0, ta tìm được ngay lập tức C 1 bằng 1.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-special-angles',
                  role: 'prerequisite',
                  whyUsed: 'Giá trị lượng giác tại góc đặc biệt 0 radian: cos 0 = 1 và sin 0 = 0.',
                  mappings: [
                    { symbolLatex: tex`\cos 0`, expressionLatex: tex`1`, note: 'Giữ lại C_1' },
                    { symbolLatex: tex`\sin 0`, expressionLatex: tex`0`, note: 'Làm mất C_2' }
                  ]
                },
                {
                  formulaId: 'pre-pow-zero-neg-frac',
                  role: 'prerequisite',
                  whyUsed: 'Tính lũy thừa mũ không: e^0 = 1.',
                  mappings: [
                    { symbolLatex: tex`e^0`, expressionLatex: tex`1`, note: 'Mọi cơ số khác 0 mũ 0 đều bằng 1' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tại $x = 0$, $\sin 0 = 0$ làm biến mất $C_2$, nên thay $y(0)$ TRƯỚC khi tính đạo hàm $y'(x)$ sẽ giúp bước đạo hàm nhẹ hơn rất nhiều!`,
                whyThisStep: tex`Biết trước $C_1 = 1$ nên ta chỉ cần đạo hàm $y(x) = e^x(\cos 2x + C_2\sin 2x)$.`,
                pitfallToAvoid: tex`Nhầm $e^0 = 0$ hoặc $\cos 0 = 0$!`
              }
            },
            {
              stepIndex: 5,
              title: 'Tính đạo hàm tích y\'(x) để chuẩn bị áp điều kiện y\'(0) = 5',
              actionTag: 'Tính đạo hàm tích y\'(x)',
              latex: tex`y'(x) = \big(\hlT{e^x}\big)'(\cos 2x + C_2\sin 2x) + e^x\big(\hlT{\cos 2x + C_2\sin 2x}\big)' = \hlR{e^x(\cos 2x + C_2\sin 2x) + e^x(-2\sin 2x + 2C_2\cos 2x)}`,
              transitionLabel: 'Áp dụng (u·v)\' = u\'v + uv\' và đạo hàm hợp (cos 2x)\' = -2 sin 2x, (sin 2x)\' = 2 cos 2x',
              explanation: tex`Với $y(x) = e^x(\cos 2x + C_2\sin 2x)$, áp dụng quy tắc đạo hàm tích $(uv)' = u'v + uv'$ và quy tắc hàm hợp $(\cos 2x)' = -2\sin 2x$, $(\sin 2x)' = +2\cos 2x$ (nhớ nhân hệ số $2$ của góc $2x$ ra ngoài!).`,
              narrationText: 'Bước năm, tính đạo hàm y phẩy x theo quy tắc đạo hàm của một tích kết hợp đạo hàm hàm hợp của góc 2 x. Chú ý nhân hệ số 2 ra ngoài khi đạo hàm cos 2 x và sin 2 x.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-rules',
                  role: 'prerequisite',
                  whyUsed: 'Quy tắc đạo hàm của tích hai hàm u = e^x và v = cos 2x + C_2 sin 2x.',
                  mappings: [
                    { symbolLatex: tex`u'`, expressionLatex: tex`(e^x)' = e^x`, note: 'Đạo hàm e^x giữ nguyên' },
                    { symbolLatex: tex`v'`, expressionLatex: tex`-2\sin 2x + 2C_2\cos 2x`, note: 'Đạo hàm cụm lượng giác' }
                  ]
                },
                {
                  formulaId: 'pre-deriv-chain-basic',
                  role: 'prerequisite',
                  whyUsed: 'Đạo hàm hàm hợp (sin 2x)\' = (2x)\' cos 2x = 2 cos 2x.',
                  mappings: [
                    { symbolLatex: tex`(\sin 2x)'`, expressionLatex: tex`2\cos 2x`, note: 'Nhớ hệ số 2!' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Chỉ cần tính $y'(0)$ nên KHÔNG CẦN mất công nhóm rút gọn $y'(x)$, cứ để nguyên rồi thay $x = 0$ luôn cho đỡ nhầm dấu!`,
                whyThisStep: tex`Tiết kiệm thời gian phòng thi và giảm 90% nguy cơ cộng trừ nhầm hệ số.`,
                pitfallToAvoid: tex`Quên hệ số $2$ khi đạo hàm $(\sin 2x)'$ (viết nhầm thành $\cos 2x$ thay vì $2\cos 2x$) — làm $C_2$ bị sai gấp đôi!`
              }
            },
            {
              stepIndex: 6,
              title: 'Thay y\'(0) = 5 tìm C₂ và kết luận nghiệm riêng duy nhất',
              actionTag: 'Thay y\'(0) = 5 tìm C₂ & kết luận',
              latex: tex`y'(0) = 1\cdot(1 + 0) + 1\cdot(0 + \hlT{2C_2}) = \hlA{5} \implies 1 + 2C_2 = 5 \implies \hlR{C_2 = 2} \implies \hlR{y(x) = e^x(\cos 2x + 2\sin 2x)}`,
              transitionLabel: 'Thay x = 0 vào y\'(x), giải 1 + 2C₂ = 5 được C₂ = 2',
              explanation: tex`Thay $x = 0$ vào $y'(x)$: vì $\sin 0 = 0, \cos 0 = 1, e^0 = 1$, ta được $y'(0) = 1 + 2C_2 = 5 \implies 2C_2 = 4 \implies C_2 = 2$. Lắp $C_1 = 1, C_2 = 2$ vào nghiệm tổng quát, ta chốt được nghiệm riêng duy nhất $y(x) = e^x(\cos 2x + 2\sin 2x)$.`,
              narrationText: 'Bước sáu, thay x bằng 0 vào biểu thức y phẩy và cho bằng 5, ta được phương trình 1 cộng 2 C 2 bằng 5, giải ra C 2 bằng 2. Vậy nghiệm riêng duy nhất của bài toán Cauchy là y bằng e mũ x nhân mở ngoặc cos 2 x cộng 2 sin 2 x đóng ngoặc.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'pre-eq-linear-ineq',
                  role: 'prerequisite',
                  whyUsed: 'Giải phương trình bậc nhất 1 + 2C_2 = 5 => C_2 = (5 - 1)/2 = 2.',
                  mappings: [
                    { symbolLatex: tex`C_1,\; C_2`, expressionLatex: tex`1,\; 2`, note: 'Hai hằng số duy nhất thỏa điều kiện đầu' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cả $C_1 = 1$ và $C_2 = 2$ đều đã xác định thành số cụ thể.`,
                whyThisStep: tex`Thử nhẩm: $y(0) = 1(1+0) = 1$ (đúng); $y'(0) = 1 + 2(2) = 5$ (đúng!).`,
                pitfallToAvoid: tex`Quên cộng số $1$ đầu tiên sinh ra từ nhánh đạo hàm $(e^x)'$ (viết nhầm $2C_2 = 5 \implies C_2 = 5/2$)!`
              }
            }
          ]
        },
        {
          id: 'tcc2-ch7-ex-ode2red-2',
          difficulty: 'trung-binh',
          title: 'Giải PTVP cấp 2 giảm cấp khuyết y bằng phép đặt p(x) = y\'',
          problemStatement: tex`Tìm nghiệm tổng quát của phương trình vi phân cấp 2 trên khoảng $x > 0$: $x y'' - y' = 3x^2$.`,
          problemLatex: tex`x y'' - y' = 3x^2 \quad (x > 0)`,
          goalSummary: tex`Nhận ra phương trình khuyết $y$, đặt $p(x) = y' \implies y'' = p'(x)$ để hạ xuống PTVP tuyến tính cấp 1 theo $p(x)$, tìm $p(x)$ rồi nguyên hàm thêm lần nữa để tìm $y(x)$ chứa đủ 2 hằng số $C_1, C_2$.`,
          finalAnswerLatex: tex`y(x) = x^3 + C_1 x^2 + C_2`,
          steps: [
            {
              stepIndex: 1,
              title: 'Nhận diện phương trình khuyết y và đặt p(x) = y\' => y\'\' = p\'(x)',
              actionTag: 'Đặt p = y\' để giảm cấp',
              latex: tex`\text{Đặt } \hlM{p(x) = y'} \implies \hlM{y'' = p'(x)} \implies x \hlR{p'} - \hlR{p} = 3x^2`,
              transitionLabel: 'Đề bài không chứa chữ y đứng riêng => hạ từ cấp 2 xuống cấp 1 theo p(x)',
              explanation: tex`Quan sát đề bài chỉ chứa $x, y', y''$ mà hoàn toàn khuyết mặt hàm $y$. Đặt ẩn phụ $p(x) = y'(x)$, đạo hàm hai vế theo $x$ được $y'' = p'(x)$. Thay vào đề bài ta hạ ngay xuống PTVP tuyến tính cấp 1: $x p' - p = 3x^2$.`,
              narrationText: 'Bước một, quan sát thấy phương trình hoàn toàn không chứa chữ y đứng riêng nên đây là dạng giảm cấp khuyết y. Ta đặt p x bằng y phẩy, suy ra y hai phẩy bằng p phẩy, đưa phương trình cấp 2 hạ xuống cấp 1 là x nhân p phẩy trừ p bằng 3 x bình.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch7-ode2-reducible-const-homogeneous',
                  role: 'primary',
                  whyUsed: 'Phép đổi biến giảm cấp chuẩn cho PTVP cấp 2 khuyết hàm y: F(x, y\', y\'\') = 0.',
                  mappings: [
                    { symbolLatex: tex`y'`, expressionLatex: tex`p(x)`, note: 'Ẩn phụ cấp 1' },
                    { symbolLatex: tex`y''`, expressionLatex: tex`p'(x)`, note: 'Đạo hàm của ẩn phụ' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Không thấy chữ $y$ trần trụi nào trong đề bài!`,
                whyThisStep: tex`Mỗi lần giảm 1 cấp đạo hàm giúp ta áp dụng được toàn bộ kho công cụ giải PTVP cấp 1 đã học.`,
                pitfallToAvoid: tex`Đừng nhầm phương trình này với hệ số hằng thuần nhất (vì trước $y''$ đang có biến số $x$ và vế phải là $3x^2 \neq 0$!).`
              }
            },
            {
              stepIndex: 2,
              title: 'Chia hai vế cho x² để gom trực tiếp đạo hàm thương (p / x)\' (hoặc thừa số tích phân)',
              actionTag: 'Chia x² đưa về (p/x)\' = 3',
              latex: tex`\frac{x p' - p}{\hlA{x^2}} = \frac{3\hlC{x^2}}{\hlC{x^2}} \iff \hlR{\left(\frac{p}{x}\right)'} = \hlR{3}`,
              transitionLabel: 'Chia hai vế cho x^2 (nhận thấy chuẩn hóa p\' - (1/x)p = 3x có μ(x) = 1/x)',
              explanation: tex`Chuẩn hóa $p' - \frac{1}{x}p = 3x$ có thừa số tích phân $\mu(x) = e^{-\ln x} = \frac{1}{x}$, tương đương chia thẳng phương trình $x p' - p = 3x^2$ cho $x^2$! Nhớ công thức đạo hàm thương $\left(\frac{p}{x}\right)' = \frac{p' \cdot x - p \cdot 1}{x^2}$, toàn bộ vế trái gom gọn thành $\left(\frac{p}{x}\right)'$, còn vế phải rút gọn $x^2$ chỉ còn số $3$!`,
              narrationText: 'Bước hai, chia cả hai vế của phương trình cho x bình phương. Theo công thức đạo hàm của một thương, vế trái chính là đạo hàm của p trên x, còn vế phải giản ước sạch x bình chỉ còn hằng số 3.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch7-ode1-linear-bernoulli',
                  role: 'related',
                  whyUsed: 'Giải PTVP tuyến tính cấp 1 p\' - (1/x)p = 3x với thừa số tích phân μ(x) = 1/x.',
                  mappings: [
                    { symbolLatex: tex`\mu(x) \cdot p`, expressionLatex: tex`\frac{1}{x} \cdot p = \frac{p}{x}`, note: 'Gom đạo hàm tích/thương' }
                  ]
                },
                {
                  formulaId: 'pre-deriv-rules',
                  role: 'prerequisite',
                  whyUsed: 'Nhận diện chiều ngược công thức đạo hàm thương (p/x)\' = (p\'x - p) / x^2.',
                  mappings: [
                    { symbolLatex: tex`\frac{u'v - uv'}{v^2}`, expressionLatex: tex`\frac{p'x - p\cdot 1}{x^2} = \left(\frac{p}{x}\right)'`, note: 'u = p, v = x' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cụm $x p' - p$ là tử số kinh điển của đạo hàm thương $\left(\frac{p}{x}\right)'$!`,
                whyThisStep: tex`Chia cho $x^2$ giúp giải xong phương trình cấp 1 chỉ trong một dòng duy nhất.`,
                pitfallToAvoid: tex`Chia vế trái cho $x^2$ nhưng vế phải lại chỉ chia cho $x$!`
              }
            },
            {
              stepIndex: 3,
              title: 'Lấy nguyên hàm lần thứ nhất tìm hàm p(x) với hằng số đầu tiên K₁',
              actionTag: 'Nguyên hàm lần 1 tìm p(x)',
              latex: tex`\frac{p}{x} = \int 3\,dx = 3x + K_1 \implies \hlR{p(x) = 3x^2 + K_1 x} \qquad (K_1 \in \mathbb{R})`,
              transitionLabel: 'Nguyên hàm của 3 là 3x + K₁, sau đó nhân chéo x sang vế phải',
              explanation: tex`Lấy nguyên hàm hai vế theo biến $x$: $\frac{p}{x} = 3x + K_1$ (sinh ra hằng số tích phân thứ nhất $K_1$). Nhân hai vế với $x$ ta tìm được $p(x) = 3x^2 + K_1 x$.`,
              narrationText: 'Bước ba, lấy nguyên hàm lần thứ nhất theo biến x, ta được p trên x bằng 3 x cộng hằng số K 1. Nhân x sang vế phải được p x bằng 3 x bình cộng K 1 nhân x.',
              durationMs: 4100,
              formulaRefs: [
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Nguyên hàm hằng số ∫ 3 dx = 3x + K_1.',
                  mappings: [
                    { symbolLatex: tex`\int 3\,dx`, expressionLatex: tex`3x + K_1`, note: 'Hằng số tích phân thứ nhất' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mới lấy tích phân 1 lần nên mới có 1 hằng số $K_1$.`,
                whyThisStep: tex`Đặt tên hằng số tạm là $K_1$ để lát nữa chia $2$ đổi thành $C_1 = \frac{K_1}{2}$ cho đáp số cuối không bị vướng phân số!`,
                pitfallToAvoid: tex`Quên nhân chữ $x$ vào hằng số $K_1$ (viết sai $p(x) = 3x^2 + K_1$ thay vì $3x^2 + K_1 x$)!`
              }
            },
            {
              stepIndex: 4,
              title: 'Trả lại biến p(x) = y\'(x) để thu được phương trình đạo hàm trực tiếp của y',
              actionTag: 'Trả lại y\'(x) = p(x)',
              latex: tex`\hlT{y'(x)} = 3x^2 + K_1 x`,
              transitionLabel: 'Thay lại định nghĩa ẩn phụ p(x) = y\'(x)',
              explanation: tex`Trả lại $p(x) = y'(x)$, bài toán trở về việc tìm hàm $y(x)$ khi đã biết tường minh đạo hàm cấp 1 của nó là đa thức $3x^2 + K_1 x$.`,
              narrationText: 'Bước bốn, trả lại p x bằng y phẩy x, ta có y phẩy x bằng 3 x bình cộng K 1 nhân x.',
              durationMs: 3600,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch7-ode2-reducible-const-homogeneous',
                  role: 'primary',
                  whyUsed: 'Quay trở lại hàm gốc y(x) từ hàm đạo hàm p(x) = y\'(x).',
                  mappings: [
                    { symbolLatex: tex`y'(x)`, expressionLatex: tex`3x^2 + K_1 x`, note: 'Đa thức bậc 2 theo x' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$y'(x) = f(x) \iff y(x) = \int f(x)\,dx + C_2$.`,
                whyThisStep: tex`Tách rõ bước chuyển từ ẩn phụ $p$ sang $y'$ để không nhầm lẫn biến số.`,
                pitfallToAvoid: tex`Dừng lại ở $p(x)$ mà quên nguyên hàm thêm 1 lần nữa để ra $y(x)$!`
              }
            },
            {
              stepIndex: 5,
              title: 'Lấy nguyên hàm lần thứ hai để tìm y(x) kèm hằng số thứ hai C₂',
              actionTag: 'Nguyên hàm lần 2 tìm y(x)',
              latex: tex`y(x) = \int \big(3x^2 + K_1 x\big)\,dx = 3\cdot\frac{x^3}{3} + K_1\cdot\frac{x^2}{2} + \hlM{C_2} = \hlR{x^3 + \frac{K_1}{2} x^2 + C_2}`,
              transitionLabel: 'Tính nguyên hàm từng số hạng lũy thừa và cộng thêm hằng số độc lập C₂',
              explanation: tex`Lấy nguyên hàm lần thứ hai theo $x$: $\int 3x^2\,dx = x^3$, $\int K_1 x\,dx = \frac{K_1}{2}x^2$, và cộng thêm hằng số tích phân độc lập thứ hai $C_2 \in \mathbb{R}$.`,
              narrationText: 'Bước năm, lấy nguyên hàm lần thứ hai theo biến x cho từng hạng tử: nguyên hàm của 3 x bình là x lập phương, nguyên hàm của K 1 nhân x là K 1 phần 2 nhân x bình, rồi cộng thêm hằng số độc lập thứ hai C 2.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Nguyên hàm hàm lũy thừa ∫ x^n dx = x^(n+1)/(n+1).',
                  mappings: [
                    { symbolLatex: tex`\int 3x^2\,dx`, expressionLatex: tex`x^3`, note: 'n = 2' },
                    { symbolLatex: tex`\int K_1 x\,dx`, expressionLatex: tex`\frac{K_1}{2}x^2`, note: 'n = 1' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Phương trình vi phân cấp 2 BẮT BUỘC phải có đủ **2 hằng số tùy ý độc lập** ($K_1$ và $C_2$) trong nghiệm tổng quát!`,
                whyThisStep: tex`Số lượng hằng số độc lập luôn đúng bằng cấp cao nhất của đạo hàm trong phương trình.`,
                pitfallToAvoid: tex`Quên cộng $+ C_2$ ở lần nguyên hàm thứ hai, hoặc dùng trùng lại chữ $K_1$ thay vì hằng số mới $C_2$!`
              }
            },
            {
              stepIndex: 6,
              title: 'Đặt lại hằng số C₁ = K₁/2 cho gọn và kiểm chứng nghiệm tổng quát',
              actionTag: 'Chuẩn hóa hằng số C₁, C₂',
              latex: tex`\text{Đặt } \hlM{C_1 = \frac{K_1}{2} \in \mathbb{R}} \implies \hlR{y(x) = x^3 + C_1 x^2 + C_2} \qquad (C_1, C_2 \in \mathbb{R})`,
              transitionLabel: 'Đổi tên hằng số tự do K₁/2 thành C₁ để biểu thức nghiệm sạch đẹp nhất',
              explanation: tex`Vì $K_1$ là hằng số thực tùy ý nên $C_1 = \frac{K_1}{2}$ cũng là hằng số thực tùy ý. Ta viết gọn nghiệm tổng quát là $y(x) = x^3 + C_1 x^2 + C_2$. Thử lại: $y' = 3x^2 + 2C_1 x$, $y'' = 6x + 2C_1 \implies x y'' - y' = (6x^2 + 2C_1 x) - (3x^2 + 2C_1 x) = 3x^2$ (đúng tuyệt đối 100%!).`,
              narrationText: 'Bước sáu, đặt hằng số thực mới C 1 bằng K 1 chia 2, ta chốt được nghiệm tổng quát gọn đẹp là y bằng x lập phương cộng C 1 nhân x bình cộng C 2, với C 1 và C 2 là hai hằng số thực tùy ý.',
              durationMs: 4100,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch7-ode2-reducible-const-homogeneous',
                  role: 'primary',
                  whyUsed: 'Hoàn chỉnh biểu thức nghiệm tổng quát chứa đúng 2 hằng số tự do C_1, C_2.',
                  mappings: [
                    { symbolLatex: tex`C_1,\; C_2`, expressionLatex: tex`\in \mathbb{R}`, note: 'Hai hằng số tùy ý độc lập' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đổi $\frac{K_1}{2} \to C_1$ hoàn toàn hợp lệ khi tìm nghiệm tổng quát (chưa thay điều kiện đầu).`,
                whyThisStep: tex`Thử lại đạo hàm đa thức chỉ mất 5 giây nhưng đảm bảo chắc chắn lấy trọn điểm tối đa.`,
                pitfallToAvoid: tex`Nếu đã thay điều kiện đầu tính ra số cụ thể cho $K_1$ rồi thì KHÔNG ĐƯỢC tự ý bỏ mẫu số "$/2$" đi nữa!`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc2-ch7-q4-1',
          question: tex`Nghiệm tổng quát của phương trình vi phân tuyến tính cấp 2 thuần nhất $y'' - 6y' + 9y = 0$ là:`,
          options: [
            tex`$y = C_1 e^{3x} + C_2 e^{-3x}$`,
            tex`$y = (C_1 + C_2 x)e^{3x}$`,
            tex`$y = C_1 e^{3x}$`,
            tex`$y = e^{3x}(C_1\cos 3x + C_2\sin 3x)$`
          ],
          correctIndex: 1,
          explanation: tex`Phương trình đặc trưng $k^2 - 6k + 9 = 0 \iff (k - 3)^2 = 0$ có **nghiệm thực kép** $k_1 = k_2 = k_0 = 3$ ($\Delta = 0$). Do đó nghiệm tổng quát bắt buộc phải nhân thêm chữ $x$ ở hằng số thứ hai: $y = (C_1 + C_2 x)e^{3x}$.`
        },
        {
          id: 'tcc2-ch7-q4-2',
          question: tex`Nghiệm tổng quát của phương trình dao động điều hòa $y'' + 9y = 0$ là hàm số nào dưới đây?`,
          options: [
            tex`$y = C_1 + C_2 e^{-9x}$`,
            tex`$y = C_1 e^{3x} + C_2 e^{-3x}$`,
            tex`$y = C_1 \cos 3x + C_2 \sin 3x$`,
            tex`$y = e^{9x}(C_1 \cos x + C_2 \sin x)$`
          ],
          correctIndex: 2,
          explanation: tex`Cẩn thận bẫy lập phương trình đặc trưng! Phương trình khuyết $y'$ nên $y'' + 9y = 0$ có PT đặc trưng là **$k^2 + 9 = 0$** (KHÔNG PHẢI $k^2 + 9k = 0$!), suy ra $k = 0 \pm 3i$ ($\alpha = 0, \beta = 3$). Vậy $y = e^{0x}(C_1\cos 3x + C_2\sin 3x) = C_1\cos 3x + C_2\sin 3x$.`
        }
      ]
    },

    // =========================================================================
    // 5. PTVP TUYẾN TÍNH CẤP 2 KHÔNG THUẦN NHẤT: HỆ SỐ BẤT ĐỊNH & LAGRANGE
    // =========================================================================
    {
      id: 'tcc2-ch7-ode2-nonhomogeneous-undetermined-lagrange',
      kind: 'main',
      courseId: 'tcc2',
      chapterId: 'tcc2-ch7-ode-laplace',
      order: 5,
      title: 'PTVP tuyến tính cấp 2 không thuần nhất: Hệ số bất định & Biến thiên hằng số Lagrange',
      shortTitle: 'Hệ số bất định & Biến thiên hằng số Lagrange',
      level: 'nang-cao',
      universityTopic: 'Phương trình vi phân — PTVP cấp 2 không thuần nhất',
      formulaLatex: tex`a y'' + b y' + c y = f(x) \implies y = y_0(x) + y_p(x) \qquad \Big| \qquad \text{Lagrange: } \begin{cases} C'_1(x) y_1 + C'_2(x) y_2 = 0 \\ C'_1(x) y'_1 + C'_2(x) y'_2 = \dfrac{f(x)}{a} \end{cases}`,
      conditionsLatex: tex`\text{Hệ số bất định: } f(x) = e^{\alpha x}P_m(x) \implies y_p = x^s e^{\alpha x}Q_m(x) \;(s \in \{0,1,2\} \text{ là bội của } \alpha \text{ trong PT đặc trưng})`,
      plainLanguage: tex`Nghiệm tổng quát của phương trình không thuần nhất luôn gồm **2 mảnh ghép cộng lại**: $y = y_0 + y_p$, trong đó $y_0$ là nghiệm của vế trái thuần nhất ($= 0$), còn $y_p$ là **một nghiệm riêng bất kỳ** sinh ra vế phải $f(x)$. Để tìm $y_p$, ta có 2 vũ khí:
1. **Phương pháp Hệ số bất định** (nhanh gấp 5 lần khi vế phải $f(x)$ là đa thức, mũ $e^{\alpha x}$, $\cos\beta x, \sin\beta x$): bạn "đoán khuôn" $y_p$ giống hệt dáng của $f(x)$, nhưng nhớ kiểm tra xem số $\alpha$ (hoặc $\alpha + i\beta$) có **trùng với nghiệm đặc trưng** $k_1, k_2$ hay không — trùng bao nhiêu lần ($s$ lần) thì BẮT BUỘC phải nhân thêm bấy nhiêu chữ **$x^s$** để chống triệt tiêu!
2. **Phương pháp Biến thiên hằng số Lagrange** (vạn năng cho MỌI vế phải như $\tan x, \frac{1}{\cos x}, \frac{e^x}{x}, \ln x$): biến $C_1, C_2$ trong $y_0 = C_1 y_1 + C_2 y_2$ thành hàm $C_1(x), C_2(x)$ và giải hệ Cramer 2 ẩn tìm $C'_1, C'_2$!`,
      miniExampleLatex: tex`y'' - 3y' + 2y = 4e^{3x}: \; k \in \{1, 2\}, \; \alpha = 3 \notin \{1, 2\} \;(s = 0) \implies y_p = A e^{3x} \implies (9 - 9 + 2)A e^{3x} = 4e^{3x} \implies A = 2`,
      miniExampleNote: tex`Vì $\alpha = 3$ không trùng nghiệm đặc trưng $\{1, 2\}$ nên $s = 0$, đặt $y_p = A e^{3x}$ thế vào tìm ra $A = 2$ ngay lập tức!`,
      variants: [
        {
          title: 'Hệ số bất định Dạng 1: f(x) = e^(αx) · P_m(x) (Mũ nhân Đa thức bậc m)',
          latex: tex`f(x) = e^{\alpha x} P_m(x) \implies y_p(x) = x^s \, e^{\alpha x}\big(A_m x^m + \dots + A_1 x + A_0\big), \quad s = \begin{cases} 0 & \text{nếu } \alpha \text{ không là nghiệm PTĐT} \\ 1 & \text{nếu } \alpha \text{ là nghiệm đơn PTĐT} \\ 2 & \text{nếu } \alpha \text{ là nghiệm kép PTĐT} \end{cases}`,
          note: tex`Dù đề bài cho đa thức khuyết như $f(x) = x^2$, bạn BẮT BUỘC vẫn phải đặt đa thức ĐẦY ĐỦ mọi bậc từ $m$ xuống $0$: $Q_2(x) = A x^2 + B x + D$ (cấm đặt cụt $y_p = A x^2$!). Nếu không có $e^{\alpha x}$ nghĩa là $\alpha = 0$ ($e^{0x} = 1$), nhớ kiểm tra xem $k = 0$ có là nghiệm đặc trưng không!`
        },
        {
          title: 'Hệ số bất định Dạng 2: f(x) = e^(αx) · [P_m(x)cos(βx) + R_n(x)sin(βx)] (Cộng hưởng dao động)',
          latex: tex`y_p(x) = x^s \, e^{\alpha x}\Big[\widetilde{P}_M(x)\cos\beta x + \widetilde{Q}_M(x)\sin\beta x\Big], \quad M = \max(m, n), \quad s = \begin{cases} 0 & \text{nếu } \alpha + i\beta \text{ không là nghiệm PTĐT} \\ 1 & \text{nếu } \alpha + i\beta \text{ là nghiệm PTĐT} \end{cases}`,
          note: tex`**Lưu ý sống còn:** Dù vế phải chỉ có một mình $\sin 2x$ (khuyết $\cos 2x$), khuôn nghiệm riêng $y_p$ BẮT BUỘC phải đặt ĐỦ CẢ CẶP $A\cos 2x + B\sin 2x$!`
        },
        {
          title: 'Nguyên lý Chồng chất nghiệm khi vế phải là tổng f(x) = f₁(x) + f₂(x)',
          latex: tex`a y'' + b y' + c y = f_1(x) + f_2(x) \implies y_p(x) = y_{p1}(x) + y_{p2}(x)`,
          note: tex`Khi vế phải là tổng hai họ khác nhau (ví dụ $f(x) = 2e^x + \cos x$), ta tách làm 2 bài con tìm $y_{p1}$ cho $2e^x$ và $y_{p2}$ cho $\cos x$ độc lập rồi cộng lại.`
        }
      ],
      patternRecognition: [
        tex`Hệ số trái $a, b, c$ là hằng số và vế phải $f(x)$ chỉ chứa đa thức, $e^{\alpha x}$, $\sin\beta x, \cos\beta x$ $\implies$ Dùng **Hệ số bất định**!`,
        tex`Vế phải $f(x)$ chứa phân thức của $x$, logarit $\ln x$, hoặc $\tan x, \cot x, \frac{1}{\sin x}, \frac{1}{\cos x}$ $\implies$ Hệ số bất định bó tay, BẮT BUỘC dùng **Biến thiên hằng số Lagrange**!`,
        tex`Trong hệ Lagrange, phương trình thứ hai có vế phải là **$\frac{f(x)}{a}$** (nếu hệ số trước $y''$ là $a \neq 1$, phải chia $f(x)$ cho $a$!).`
      ],
      patternKeywords: ['he so bat dinh', 'bien thien hang so lagrange', 'ptvp cap 2 khong thuan nhat', 'cong huong trung nghiem', 'wronskian'],
      examTips: [
        tex`**Luôn giải $y_0$ TRƯỚC KHI đoán khuôn $y_p$!** Vì nếu không biết tập nghiệm đặc trưng $\{k_1, k_2\}$, bạn sẽ không thể biết số lần trùng nghiệm $s \in \{0, 1, 2\}$ để nhân $x^s$!`,
        tex`Trong hệ Lagrange 2 ẩn $C'_1, C'_2$, định thức chính chính là định thức Wronski $W(x) = \begin{vmatrix} y_1 & y_2 \\ y'_1 & y'_2 \end{vmatrix} \neq 0$: dùng quy tắc Cramer sẽ tính ra thẳng $C'_1 = \frac{-y_2 f(x)}{a W(x)}$ và $C'_2 = \frac{y_1 f(x)}{a W(x)}$ cực nhanh!`
      ],
      classicMistakes: [
        tex`Quên kiểm tra trùng nghiệm đặc trưng ($s = 1$ hoặc $s = 2$): ví dụ với $y'' - y = e^x$, nghiệm đặc trưng là $k = \pm 1$ trùng với $\alpha = 1$; nếu đặt $y_p = A e^x$ thay vào vế trái sẽ ra $0 = e^x$ vô lý ngay! Phải nhân thêm $x^1$: $y_p = A x e^x$!`,
        tex`Với vế phải là đa thức thuần $f(x) = 2x + 1$ (tức $\alpha = 0$) trong phương trình khuyết $y$ như $y'' - 3y' = 2x + 1$: vì $k^2 - 3k = 0$ có nghiệm **$k = 0$** trùng với $\alpha = 0$ ($s = 1$), nên phải đặt $y_p = x(Ax + B)$ chứ không phải $Ax + B$!`,
        tex`Vế phải có $f(x) = \sin 3x$, đặt cụt $y_p = A\sin 3x$ (thiếu $+ B\cos 3x$) nên khi đạo hàm cấp 1 $y'$ mọc ra $\cos 3x$ không có gì cân bằng!`
      ],
      prerequisiteIds: [
        'pre-eq-quadratic-viet',
        'pre-deriv-rules',
        'pre-alg-distribute-factor',
        'pre-int-basic-table'
      ],
      relatedFormulaIds: [
        'tcc2-ch7-ode2-reducible-const-homogeneous',
        'tcc1-ch2-det-2x2-3x3-sarrus',
        'tcc1-ch3-cramer-rule'
      ],
      workedExamples: [
        {
          id: 'tcc2-ch7-ex-undet-1',
          difficulty: 'trung-binh',
          title: 'Giải PTVP cấp 2 bằng Hệ số bất định (Trường hợp trùng nghiệm đặc trưng s = 1)',
          problemStatement: tex`Tìm nghiệm tổng quát của phương trình vi phân: $y'' - 3y' + 2y = (4x + 2)e^x$.`,
          problemLatex: tex`y'' - 3y' + 2y = (4x + 2)e^x`,
          goalSummary: tex`Giải phương trình thuần nhất tìm $k_1 = 1, k_2 = 2$, phát hiện $\alpha = 1$ trùng nghiệm đơn ($s = 1$), lập khuôn nghiệm riêng $y_p = x(Ax + B)e^x$, đạo hàm thế vào đồng nhất hệ số tìm $A, B$.`,
          finalAnswerLatex: tex`y(x) = C_1 e^x + C_2 e^{2x} - (2x^2 + 6x)e^x`,
          steps: [
            {
              stepIndex: 1,
              title: 'Giải phương trình thuần nhất tương ứng để tìm tập nghiệm đặc trưng {k₁, k₂}',
              actionTag: 'Giải PT thuần nhất tìm y₀(x)',
              latex: tex`k^2 - 3k + 2 = 0 \iff (k - 1)(k - 2) = 0 \implies \hlA{k_1 = 1,\; k_2 = 2} \implies \hlR{y_0(x) = C_1 e^x + C_2 e^{2x}}`,
              transitionLabel: 'Cho vế phải bằng 0, lập và giải phương trình đặc trưng bậc hai',
              explanation: tex`Xét phương trình thuần nhất $y'' - 3y' + 2y = 0$ có phương trình đặc trưng $k^2 - 3k + 2 = 0$, cho hai nghiệm thực phân biệt $k_1 = 1$ và $k_2 = 2$. Vậy nghiệm tổng quát thuần nhất là $y_0(x) = C_1 e^x + C_2 e^{2x}$.`,
              narrationText: 'Bước một, giải phương trình thuần nhất tương ứng có phương trình đặc trưng k bình trừ 3 k cộng 2 bằng 0, ta tìm được hai nghiệm đơn k 1 bằng 1 và k 2 bằng 2. Nghiệm thuần nhất y 0 bằng C 1 e mũ x cộng C 2 e mũ 2 x.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch7-ode2-reducible-const-homogeneous',
                  role: 'related',
                  whyUsed: 'Tìm nghiệm tổng quát thuần nhất y_0 và tập nghiệm đặc trưng {1, 2}.',
                  mappings: [
                    { symbolLatex: tex`k_1,\; k_2`, expressionLatex: tex`1,\; 2`, note: 'Hai nghiệm đơn thực' }
                  ]
                },
                {
                  formulaId: 'pre-eq-quadratic-viet',
                  role: 'prerequisite',
                  whyUsed: 'Nhẩm nghiệm Vi-ét a + b + c = 1 - 3 + 2 = 0 => k_1 = 1, k_2 = c/a = 2.',
                  mappings: [
                    { symbolLatex: tex`a + b + c = 0`, expressionLatex: tex`k_1 = 1,\; k_2 = 2`, note: 'Nhẩm nghiệm trong 2 giây' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Ghi nhớ thật rõ tập nghiệm đặc trưng $\{1, 2\}$ để đối chiếu với số mũ $\alpha$ của vế phải ở bước sau!`,
                whyThisStep: tex`Không bao giờ được đoán khuôn $y_p$ khi chưa biết $k_1, k_2$.`,
                pitfallToAvoid: tex`Nhẩm sai dấu nghiệm đặc trưng thành $-1$ và $-2$ sẽ làm sai cả $y_0$ lẫn bậc trùng nghiệm $s$ của $y_p$!`
              }
            },
            {
              stepIndex: 2,
              title: 'Phân tích vế phải f(x) = (4x + 2)e^(1·x), phát hiện trùng nghiệm đơn s = 1 và lập khuôn y_p',
              actionTag: 'Xác định s = 1 & lập khuôn y_p',
              latex: tex`f(x) = (4x + 2)e^{\hlT{1}\cdot x}: \quad \hlT{\alpha = 1 = k_1} \text{ (nghiệm đơn} \implies \hlM{s = 1}\text{)}, \; m = 1 \implies y_p = \hlM{x^1}(Ax + B)e^x = \hlR{(Ax^2 + Bx)e^x}`,
              transitionLabel: 'Vì α = 1 trùng nghiệm đơn k₁ = 1 nên BẮT BUỘC nhân thêm x¹ vào đa thức bậc 1',
              explanation: tex`Vế phải có dạng $e^{\alpha x}P_m(x)$ với $\alpha = 1$ và đa thức bậc $m = 1$. Đối chiếu với $\{k_1 = 1, k_2 = 2\}$, ta thấy $\alpha = 1$ **trùng với nghiệm đơn $k_1 = 1$** nên số bội trùng là $s = 1$! Do đó phải nhân thêm $x^1$: $y_p = x(Ax + B)e^x = (Ax^2 + Bx)e^x$.`,
              narrationText: 'Bước hai, vế phải có dạng đa thức bậc 1 nhân e mũ 1 x, tức an-pha bằng 1. Vì an-pha bằng 1 trùng đúng với nghiệm đơn k 1 bằng 1 của phương trình đặc trưng nên số bội s bằng 1. Ta bắt buộc nhân thêm x mũ 1, đặt y p bằng mở ngoặc A x bình cộng B x đóng ngoặc nhân e mũ x.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch7-ode2-nonhomogeneous-undetermined-lagrange',
                  role: 'primary',
                  whyUsed: 'Quy tắc lập dạng nghiệm riêng y_p = x^s Q_m(x) e^(αx) khi α trùng nghiệm đơn (s = 1).',
                  mappings: [
                    { symbolLatex: tex`\alpha,\; m`, expressionLatex: tex`1,\; 1`, note: 'Mũ e^(1x) và đa thức bậc 1' },
                    { symbolLatex: tex`s`, expressionLatex: tex`1`, note: 'α = 1 là nghiệm đơn của k^2 - 3k + 2 = 0' },
                    { symbolLatex: tex`y_p(x)`, expressionLatex: tex`(Ax^2 + Bx)e^x`, note: 'Nhân phân phối x vào (Ax + B)' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tại sao không có hệ số tự do $+ D$ trong $(Ax^2 + Bx)e^x$? Vì $D e^x$ chính là nghiệm thuần nhất $y_0$ nên thay vào vế trái cũng chỉ bằng $0$!`,
                whyThisStep: tex`Nhân phân phối luôn $x(Ax + B) = Ax^2 + Bx$ trước khi đạo hàm giúp ta chỉ cần đạo hàm tích 2 thừa số thay vì 3 thừa số.`,
                pitfallToAvoid: tex`Quên nhân $x^1$ (đặt sai $y_p = (Ax + B)e^x$) sẽ dẫn tới hệ phương trình vô nghiệm khi đồng nhất hệ số!`
              }
            },
            {
              stepIndex: 3,
              title: 'Tính đạo hàm cấp 1 y\'_p và đạo hàm cấp 2 y\'\'_p (nhóm gọn nhân tử e^x)',
              actionTag: 'Tính y\'_p và y\'\'_p',
              latex: tex`\begin{aligned} y'_p &= \big[(Ax^2 + Bx) + (2Ax + B)\big]e^x = \hlR{\big[Ax^2 + (2A + B)x + B\big]e^x} \\ y''_p &= \big[Ax^2 + (2A + B)x + B + 2Ax + 2A + B\big]e^x = \hlR{\big[Ax^2 + (4A + B)x + (2A + 2B)\big]e^x} \end{aligned}`,
              transitionLabel: 'Áp dụng mẹo đạo hàm nhanh: [P(x) e^x]\' = [P(x) + P\'(x)] e^x',
              explanation: tex`Dùng quy tắc đạo hàm tích cực nhanh $\big(P(x)e^x\big)' = \big(P(x) + P'(x)\big)e^x$:
- Với $P(x) = Ax^2 + Bx$ có $P'(x) = 2Ax + B$, cộng lại được $y'_p = \big[Ax^2 + (2A+B)x + B\big]e^x$.
- Lặp lại lần nữa: lấy đa thức của $y'_p$ cộng với đạo hàm của chính nó là $2Ax + (2A+B)$, ta được $y''_p = \big[Ax^2 + (4A+B)x + (2A + 2B)\big]e^x$.`,
              narrationText: 'Bước ba, áp dụng công thức đạo hàm nhanh của đa thức nhân e mũ x bằng chính đa thức đó cộng đạo hàm của nó tất cả nhân e mũ x, ta tính và gom gọn được biểu thức của y p phẩy và y p hai phẩy.',
              durationMs: 4900,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-rules',
                  role: 'prerequisite',
                  whyUsed: 'Quy tắc đạo hàm tích: (P(x)e^x)\' = P\'(x)e^x + P(x)e^x = [P(x) + P\'(x)]e^x.',
                  mappings: [
                    { symbolLatex: tex`P(x)`, expressionLatex: tex`Ax^2 + Bx`, note: 'Đa thức nhân với e^x' },
                    { symbolLatex: tex`P'(x)`, expressionLatex: tex`2Ax + B`, note: 'Đạo hàm đa thức' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Công thức bỏ túi $\big(P(x)e^{\alpha x}\big)' = \big(\alpha P(x) + P'(x)\big)e^{\alpha x}$ giúp không bao giờ bị rối ngoặc!`,
                whyThisStep: tex`Nhóm gọn theo lũy thừa giảm dần $x^2, x^1, x^0$ ở từng dòng giúp bước thế vào phương trình rõ như kẻ bảng.`,
                pitfallToAvoid: tex`Quên cộng phần $P(x)$ hoặc cộng thiếu hệ số tự do $(2A + B) + B = 2A + 2B$ ở $y''_p$.`
              }
            },
            {
              stepIndex: 4,
              title: 'Thế y_p, y\'_p, y\'\'_p vào phương trình và chia bỏ e^x > 0 hai vế',
              actionTag: 'Thế vào PT & rút gọn (Ax² tự triệt tiêu!)',
              latex: tex`\hlC{(A - 3A + 2A)x^2} + \hlT{\big[(4A+B) - 3(2A+B) + 2B\big]x} + \hlT{\big[(2A+2B) - 3B\big]} = 4x + 2 \iff \hlR{-2Ax + (2A - B) = 4x + 2}`,
              transitionLabel: 'Tính tổ hợp y\'\'_p - 3y\'_p + 2y_p và giản ước e^x ≠ 0 ở cả hai vế',
              explanation: tex`Thế vào $y''_p - 3y'_p + 2y_p = (4x + 2)e^x$ và chia hai vế cho $e^x > 0$:
- Hệ số của $x^2$: $A - 3A + 2A = 0$ (tự triệt tiêu 100% đúng lý thuyết trùng nghiệm!).
- Hệ số của $x^1$: $(4A + B) - 3(2A + B) + 2B = 4A + B - 6A - 3B + 2B = -2A$ (cả $B$ cũng tự triệt tiêu!).
- Hệ số tự do $x^0$: $(2A + 2B) - 3B + 0 = 2A - B$.
Ta thu được đẳng thức đa thức cực kỳ gọn: $-2Ax + (2A - B) = 4x + 2$!`,
              narrationText: 'Bước bốn, thế y p, y p phẩy và y p hai phẩy vào phương trình rồi chia hai vế cho e mũ x dương. Đúng như lý thuyết trùng nghiệm, hệ số của x bình tự triệt tiêu bằng 0, toàn bộ vế trái rút gọn chỉ còn âm 2 A nhân x cộng mở ngoặc 2 A trừ B đóng ngoặc bằng 4 x cộng 2.',
              durationMs: 4900,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch7-ode2-nonhomogeneous-undetermined-lagrange',
                  role: 'primary',
                  whyUsed: 'Thay nghiệm riêng vào phương trình để thiết lập đồng nhất thức đa thức.',
                  mappings: [
                    { symbolLatex: tex`\text{Hệ số } x^2`, expressionLatex: tex`A - 3A + 2A = 0`, note: 'Chốt kiểm tra tự động: bậc x^2 BẮT BUỘC phải triệt tiêu!' },
                    { symbolLatex: tex`\text{Hệ số } x^1`, expressionLatex: tex`-2A`, note: 'Khớp với 4x ở vế phải' },
                    { symbolLatex: tex`\text{Hệ số } x^0`, expressionLatex: tex`2A - B`, note: 'Khớp với +2 ở vế phải' }
                  ]
                },
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Nhân phân phối -3 vào từng hệ số của y\'_p và gom các số hạng đồng dạng.',
                  mappings: [
                    { symbolLatex: tex`-3(2A + B)`, expressionLatex: tex`-6A - 3B`, note: 'Đổi dấu cả hai số hạng!' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`**Chốt kiểm tra vàng:** Khi $s = 1$, bậc cao nhất $x^2$ (và cả chữ $B$ ở bậc $x^1$) BẮT BUỘC phải tự triệt tiêu bằng $0$! Nếu hệ số của $x^2$ khác $0$ thì chắc chắn 100% bạn đã đạo hàm sai ở Bước 3!`,
                whyThisStep: tex`Nhờ bậc $x^2$ triệt tiêu nên bậc $x^1$ và $x^0$ vừa khít với $4x + 2$ ở vế phải.`,
                pitfallToAvoid: tex`Nhân $-3$ vào $(2A + B)$ mà quên đổi dấu $+B$ thành $-3B$.`
              }
            },
            {
              stepIndex: 5,
              title: 'Đồng nhất hệ số hai đa thức để giải tìm A, B và viết nghiệm riêng y_p',
              actionTag: 'Đồng nhất hệ số tìm A = -2, B = -6',
              latex: tex`\begin{cases} -2A = 4 \\ 2A - B = 2 \end{cases} \implies \begin{cases} \hlR{A = -2} \\ \hlR{B = 2(-2) - 2 = -6} \end{cases} \implies \hlR{y_p(x) = (-2x^2 - 6x)e^x}`,
              transitionLabel: 'Cho hệ số của x bằng 4 và hệ số tự do bằng 2',
              explanation: tex`Hai đa thức bằng nhau với mọi $x \in \mathbb{R}$ khi và chỉ khi các hệ số cùng bậc bằng nhau từng đôi một: $-2A = 4 \implies A = -2$; thay vào $2A - B = 2 \implies -4 - B = 2 \implies B = -6$. Vậy một nghiệm riêng của phương trình là $y_p(x) = (-2x^2 - 6x)e^x = -(2x^2 + 6x)e^x$.`,
              narrationText: 'Bước năm, đồng nhất hệ số của hai đa thức ở hai vế: âm 2 A bằng 4 suy ra A bằng âm 2; thay vào 2 A trừ B bằng 2 tìm được B bằng âm 6. Vậy nghiệm riêng y p bằng âm mở ngoặc 2 x bình cộng 6 x đóng ngoặc nhân e mũ x.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-eq-linear-ineq',
                  role: 'prerequisite',
                  whyUsed: 'Giải hệ hai phương trình bậc nhất dạng tam giác tìm A và B.',
                  mappings: [
                    { symbolLatex: tex`A`, expressionLatex: tex`-2`, note: '4 / (-2) = -2' },
                    { symbolLatex: tex`B`, expressionLatex: tex`-6`, note: '2(-2) - 2 = -6' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hệ đồng nhất hệ số của đa thức luôn có cấu trúc tam giác giải từ bậc cao xuống bậc thấp rất nhanh!`,
                whyThisStep: tex`Tìm xong $A, B$ là hoàn tất mảnh ghép nghiệm riêng $y_p$.`,
                pitfallToAvoid: tex`Tính nhầm $-4 - B = 2 \implies B = -2$ thay vì $B = -6$!`
              }
            },
            {
              stepIndex: 6,
              title: 'Cộng nghiệm thuần nhất y₀ và nghiệm riêng y_p để chốt nghiệm tổng quát',
              actionTag: 'Tổng hợp y(x) = y₀(x) + y_p(x)',
              latex: tex`y(x) = y_0(x) + y_p(x) = \hlR{C_1 e^x + C_2 e^{2x} - (2x^2 + 6x)e^x} \qquad (C_1, C_2 \in \mathbb{R})`,
              transitionLabel: 'Ghép y₀ ở Bước 1 với y_p ở Bước 5',
              explanation: tex`Theo định lý cấu trúc nghiệm của PTVP tuyến tính không thuần nhất, nghiệm tổng quát là tổng của nghiệm thuần nhất $y_0$ và nghiệm riêng $y_p$: $y(x) = C_1 e^x + C_2 e^{2x} - (2x^2 + 6x)e^x$, với $C_1, C_2 \in \mathbb{R}$ tùy ý.`,
              narrationText: 'Bước sáu, cộng nghiệm thuần nhất y 0 với nghiệm riêng y p vừa tìm được, ta chốt được nghiệm tổng quát của phương trình là y bằng C 1 e mũ x cộng C 2 e mũ 2 x trừ mở ngoặc 2 x bình cộng 6 x đóng ngoặc nhân e mũ x.',
              durationMs: 4100,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch7-ode2-nonhomogeneous-undetermined-lagrange',
                  role: 'primary',
                  whyUsed: 'Công thức cấu trúc nghiệm tổng quát y = y_0 + y_p.',
                  mappings: [
                    { symbolLatex: tex`y_0(x)`, expressionLatex: tex`C_1 e^x + C_2 e^{2x}`, note: 'Nghiệm tổng quát thuần nhất' },
                    { symbolLatex: tex`y_p(x)`, expressionLatex: tex`-(2x^2 + 6x)e^x`, note: 'Nghiệm riêng không thuần nhất' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đáp số cuối cùng phải có đủ cả phần chứa $C_1, C_2$ lẫn phần nghiệm riêng không chứa hằng số.`,
                whyThisStep: tex`Hoàn thiện toàn bộ họ nghiệm của phương trình không thuần nhất.`,
                pitfallToAvoid: tex`Tìm xong $y_p$ quá mừng rỡ nên kết luận luôn $y = y_p$ mà quên cộng $y_0$ — lỗi mất 30% điểm bài thi rất phổ biến!`
              }
            }
          ]
        },
        {
          id: 'tcc2-ch7-ex-lagrange-2',
          difficulty: 'kho',
          title: 'Giải PTVP cấp 2 bằng Phương pháp Biến thiên hằng số Lagrange (vế phải 1 / cos x)',
          problemStatement: tex`Giải phương trình vi phân trên khoảng $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$: $y'' + y = \frac{1}{\cos x}$.`,
          problemLatex: tex`y'' + y = \frac{1}{\cos x} \quad \left(x \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)\right)`,
          goalSummary: tex`Vì vế phải $\frac{1}{\cos x}$ không thuộc dạng hệ số bất định, ta giải $y_0 = C_1\cos x + C_2\sin x$, thiết lập hệ Lagrange cho $C'_1(x), C'_2(x)$, giải bằng Cramer, lấy nguyên hàm tìm $C_1(x), C_2(x)$ và lắp vào nghiệm tổng quát.`,
          finalAnswerLatex: tex`y(x) = C_1 \cos x + C_2 \sin x + (\cos x)\ln(\cos x) + x \sin x`,
          steps: [
            {
              stepIndex: 1,
              title: 'Giải phương trình thuần nhất y\'\' + y = 0 tìm cặp nghiệm cơ bản y₁, y₂',
              actionTag: 'Tìm cặp nghiệm cơ bản y₁ = cos x, y₂ = sin x',
              latex: tex`k^2 + 1 = 0 \implies k = \pm i \implies y_0 = C_1 \hlA{\cos x} + C_2 \hlA{\sin x} \quad (\hlR{y_1 = \cos x,\;\; y_2 = \sin x})`,
              transitionLabel: 'Giải PT đặc trưng k^2 + 1 = 0 (α = 0, β = 1)',
              explanation: tex`Phương trình thuần nhất $y'' + y = 0$ có phương trình đặc trưng $k^2 + 1 = 0 \implies k = 0 \pm 1i$, cho nghiệm tổng quát thuần nhất $y_0 = C_1\cos x + C_2\sin x$. Ta trích ra hệ hai nghiệm cơ bản độc lập tuyến tính $y_1(x) = \cos x$ và $y_2(x) = \sin x$.`,
              narrationText: 'Bước một, phương trình thuần nhất y hai phẩy cộng y bằng 0 có phương trình đặc trưng k bình cộng 1 bằng 0, nghiệm k bằng cộng trừ i. Ta thu được cặp nghiệm cơ bản y 1 bằng cos x và y 2 bằng sin x.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch7-ode2-reducible-const-homogeneous',
                  role: 'related',
                  whyUsed: 'Xác định hai hàm cơ sở y_1(x), y_2(x) của không gian nghiệm thuần nhất.',
                  mappings: [
                    { symbolLatex: tex`y_1(x),\; y_2(x)`, expressionLatex: tex`\cos x,\; \sin x`, note: 'Hai nghiệm độc lập tuyến tính' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Vế phải $f(x) = \frac{1}{\cos x}$ có mẫu chứa $\cos x$ nên KHÔNG THỂ dùng hệ số bất định — bắt buộc dùng Biến thiên hằng số Lagrange!`,
                whyThisStep: tex`Mọi bài Lagrange đều bắt đầu từ việc tìm hai hàm nền $y_1, y_2$ của phương trình thuần nhất.`,
                pitfallToAvoid: tex`Viết nhầm PT đặc trưng của $y'' + y = 0$ thành $k^2 + k = 0$!`
              }
            },
            {
              stepIndex: 2,
              title: 'Biến thiên hằng số y = C₁(x)cos x + C₂(x)sin x và lập hệ phương trình Lagrange',
              actionTag: 'Thiết lập hệ Lagrange cho C\'₁(x), C\'₂(x)',
              latex: tex`\begin{cases} C'_1(x)\hlA{\cos x} + C'_2(x)\hlA{\sin x} = \hlR{0} \\ C'_1(x)(\hlT{-\sin x}) + C'_2(x)(\hlT{\cos x}) = \hlR{\dfrac{1}{\cos x}} \end{cases}`,
              transitionLabel: 'Dòng 1: C\'₁y₁ + C\'₂y₂ = 0; Dòng 2: C\'₁y\'₁ + C\'₂y\'₂ = f(x)/a (với a = 1)',
              explanation: tex`Tìm nghiệm tổng quát dưới dạng $y(x) = C_1(x)\cos x + C_2(x)\sin x$. Tính đạo hàm $y'_1 = (\cos x)' = -\sin x$ và $y'_2 = (\sin x)' = \cos x$, đồng thời chú ý hệ số trước $y''$ là $a = 1$ nên vế phải dòng 2 đúng bằng $\frac{f(x)}{1} = \frac{1}{\cos x}$.`,
              narrationText: 'Bước hai, coi C 1 và C 2 là các hàm của biến x, ta lập hệ phương trình La-grăng gồm hai dòng: dòng một C 1 phẩy nhân cos x cộng C 2 phẩy nhân sin x bằng 0; dòng hai thay cos và sin bằng đạo hàm của chúng là trừ sin x và cos x, cho bằng vế phải 1 phần cos x.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch7-ode2-nonhomogeneous-undetermined-lagrange',
                  role: 'primary',
                  whyUsed: 'Hệ phương trình chuẩn của phương pháp Biến thiên hằng số Lagrange.',
                  mappings: [
                    { symbolLatex: tex`y'_1,\; y'_2`, expressionLatex: tex`-\sin x,\; \cos x`, note: 'Đạo hàm của y_1, y_2 ở dòng 2' },
                    { symbolLatex: tex`\frac{f(x)}{a}`, expressionLatex: tex`\frac{1}{\cos x}`, note: 'a = 1' }
                  ]
                },
                {
                  formulaId: 'pre-deriv-trig-inv-hyp',
                  role: 'prerequisite',
                  whyUsed: 'Đạo hàm (cos x)\' = -sin x và (sin x)\' = cos x.',
                  mappings: [
                    { symbolLatex: tex`(\cos x)'`, expressionLatex: tex`-\sin x`, note: 'Có dấu trừ!' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dòng 1 luôn có vế phải bằng $0$; Dòng 2 chỉ việc phẩy đạo hàm $y_1, y_2$ ở dòng 1 và cho vế phải bằng $\frac{f(x)}{a}$!`,
                whyThisStep: tex`Điều kiện phụ ở dòng 1 giúp khi tính $y'(x)$ không bị xuất hiện đạo hàm cấp hai $C''_1, C''_2$.`,
                pitfallToAvoid: tex`Nếu đề bài cho $2y'' + 2y = \dots$ ($a = 2$) mà quên chia vế phải dòng 2 cho $a = 2$ là sai toàn bộ hệ số nghiệm riêng!`
              }
            },
            {
              stepIndex: 3,
              title: 'Tính định thức Wronski W(x) và dùng quy tắc Cramer giải C\'₁(x), C\'₂(x)',
              actionTag: 'Tính Wronski W = 1 & giải Cramer',
              latex: tex`W(x) = \begin{vmatrix} \cos x & \sin x \\ -\sin x & \cos x \end{vmatrix} = \hlT{\cos^2 x + \sin^2 x} = \hlA{1} \implies \begin{cases} C'_1(x) = \dfrac{-\sin x}{\cos x} = \hlR{-\tan x} \\ C'_2(x) = \dfrac{\cos x}{\cos x} = \hlR{1} \end{cases}`,
              transitionLabel: 'Áp dụng quy tắc Cramer với định thức chính W(x) = cos^2 x + sin^2 x = 1',
              explanation: tex`Tính định thức Wronski của hệ: $W(x) = \cos x \cdot \cos x - (-\sin x)\sin x = \cos^2 x + \sin^2 x = 1 \neq 0$! Theo quy tắc Cramer:
- $C'_1(x) = \frac{1}{W}\begin{vmatrix} 0 & \sin x \\ \frac{1}{\cos x} & \cos x \end{vmatrix} = 0 - \frac{\sin x}{\cos x} = -\tan x$.
- $C'_2(x) = \frac{1}{W}\begin{vmatrix} \cos x & 0 \\ -\sin x & \frac{1}{\cos x} \end{vmatrix} = \cos x \cdot \frac{1}{\cos x} - 0 = 1$.`,
              narrationText: 'Bước ba, tính định thức Vơ-rôn-xki của hệ bằng cos bình x cộng sin bình x bằng 1. Áp dụng quy tắc Cra-me, ta giải ra ngay C 1 phẩy bằng âm sin x chia cos x tức âm tan x, và C 2 phẩy rút gọn cos x chia cos x đúng bằng 1.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch3-cramer-rule',
                  role: 'related',
                  whyUsed: 'Giải hệ 2 phương trình tuyến tính 2 ẩn C\'_1(x), C\'_2(x) bằng định thức Cramer.',
                  mappings: [
                    { symbolLatex: tex`W = \det A`, expressionLatex: tex`\cos^2 x + \sin^2 x = 1`, note: 'Định thức Wronski luôn khác 0' },
                    { symbolLatex: tex`W_1,\; W_2`, expressionLatex: tex`-\frac{\sin x}{\cos x},\; 1`, note: 'Hai định thức con thay cột vế phải' }
                  ]
                },
                {
                  formulaId: 'pre-trig-fundamental',
                  role: 'prerequisite',
                  whyUsed: 'Hằng đẳng thức lượng giác sin^2 x + cos^2 x = 1 và sin x / cos x = tan x.',
                  mappings: [
                    { symbolLatex: tex`\cos^2 x + \sin^2 x`, expressionLatex: tex`1`, note: 'Giúp mẫu số Cramer bằng 1 cực đẹp!' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Định thức chéo phụ có dấu trừ công thức trừ đi dấu âm của $-\sin x$: $0 - \sin x \cdot \frac{1}{\cos x} = -\frac{\sin x}{\cos x}$ (cẩn thận dấu của $C'_1$!).`,
                whyThisStep: tex`Cramer cho phép rút thẳng $C'_1$ và $C'_2$ độc lập mà không cần thế qua thế lại rườm rà.`,
                pitfallToAvoid: tex`Quên dấu trừ ở $W_1 = 0 - \frac{\sin x}{\cos x}$ làm $C'_1(x)$ bị sai dấu thành $+\tan x$!`
              }
            },
            {
              stepIndex: 4,
              title: 'Lấy nguyên hàm C\'₁(x) tìm C₁(x) trên khoảng (-π/2, π/2) nơi cos x > 0',
              actionTag: 'Tính nguyên hàm C₁(x) = ∫ (-tan x) dx',
              latex: tex`C_1(x) = \int \frac{-\sin x}{\cos x}\,dx = \int \frac{\hlT{d(\cos x)}}{\cos x} = \hlR{\ln(\cos x) + C_1} \qquad (\cos x > 0)`,
              transitionLabel: 'Đưa (-sin x dx) vào vi phân d(cos x) vì (cos x)\' = -sin x',
              explanation: tex`Tính nguyên hàm $C_1(x) = \int \frac{-\sin x}{\cos x}\,dx$: nhận thấy $(\cos x)' = -\sin x$ nên $-\sin x\,dx = d(\cos x)$ khớp hoàn hảo trên tử! Trên khoảng $x \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ ta có $\cos x > 0$, vậy $C_1(x) = \ln(\cos x) + C_1$ (với $C_1 \in \mathbb{R}$ là hằng số thực).`,
              narrationText: 'Bước bốn, lấy nguyên hàm tìm hàm C 1 x: vì đạo hàm của cos x bằng âm sin x vừa khít với tử số, tích phân của âm sin x chia cos x chính là ln của cos x cộng hằng số C 1, do cos x dương trên khoảng trừ pi phần 2 đến pi phần 2.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-differential-table',
                  role: 'related',
                  whyUsed: 'Đưa -sin x dx = d(cos x) để áp dụng ∫ du/u = ln|u| + C.',
                  mappings: [
                    { symbolLatex: tex`u = \cos x`, expressionLatex: tex`du = -\sin x\,dx`, note: 'Dấu trừ kết hợp với sin x tạo thành d(cos x)!' }
                  ]
                },
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Nguyên hàm ∫ (1/u) du = ln|u| + C_1.',
                  mappings: [
                    { symbolLatex: tex`\ln|\cos x|`, expressionLatex: tex`\ln(\cos x)`, note: 'Vì cos x > 0 trên (-π/2, π/2)' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dấu trừ sẵn có ở $-\frac{\sin x}{\cos x}$ giúp $\int -\tan x\,dx = +\ln|\cos x| + C_1$ (mang dấu CỘNG trước $\ln$!).`,
                whyThisStep: tex`Nhớ cộng hằng số tự do $+ C_1$ ngay trong $C_1(x)$ để lát nữa sinh ra luôn phần nghiệm thuần nhất!`,
                pitfallToAvoid: tex`Thêm thừa một dấu trừ thành $-\ln(\cos x)$ (hãy nhớ $(\ln \cos x)' = \frac{-\sin x}{\cos x} = -\tan x$ đã có sẵn dấu trừ rồi!).`
              }
            },
            {
              stepIndex: 5,
              title: 'Lấy nguyên hàm C\'₂(x) = 1 tìm C₂(x)',
              actionTag: 'Tính nguyên hàm C₂(x) = ∫ 1 dx',
              latex: tex`C_2(x) = \int 1\,dx = \hlR{x + C_2} \qquad (C_2 \in \mathbb{R})`,
              transitionLabel: 'Nguyên hàm của 1 theo biến x là x + C₂',
              explanation: tex`Lấy nguyên hàm $C'_2(x) = 1$ theo biến $x$, ta thu được ngay $C_2(x) = x + C_2$, trong đó $C_2 \in \mathbb{R}$ là hằng số tích phân độc lập thứ hai.`,
              narrationText: 'Bước năm, lấy nguyên hàm của C 2 phẩy bằng 1 theo biến x, ta tìm được ngay hàm C 2 x bằng x cộng hằng số C 2.',
              durationMs: 3600,
              formulaRefs: [
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Nguyên hàm cơ bản ∫ 1 dx = x + C_2.',
                  mappings: [
                    { symbolLatex: tex`C_2(x)`, expressionLatex: tex`x + C_2`, note: 'Chứa hằng số tự do thứ hai C_2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cả hai hàm $C_1(x)$ và $C_2(x)$ đều đã tìm xong kèm hai hằng số $C_1, C_2$.`,
                whyThisStep: tex`Chuẩn bị thế ngược lại vào công thức $y(x) = C_1(x)\cos x + C_2(x)\sin x$.`,
                pitfallToAvoid: tex`Quên cộng hằng số $+ C_2$.`
              }
            },
            {
              stepIndex: 6,
              title: 'Thế C₁(x), C₂(x) vào y = C₁(x)cos x + C₂(x)sin x và tách gọn nghiệm tổng quát',
              actionTag: 'Thế C₁(x), C₂(x) & chốt nghiệm tổng quát',
              latex: tex`y(x) = \big(\hlA{\ln(\cos x) + C_1}\big)\cos x + \big(\hlA{x + C_2}\big)\sin x = \hlR{C_1\cos x + C_2\sin x + (\cos x)\ln(\cos x) + x\sin x}`,
              transitionLabel: 'Nhân phân phối để tách riêng phần thuần nhất y₀ và phần nghiệm riêng y_p',
              explanation: tex`Thay $C_1(x) = \ln(\cos x) + C_1$ và $C_2(x) = x + C_2$ vào $y(x) = C_1(x)\cos x + C_2(x)\sin x$, nhân phân phối ra ta được nghiệm tổng quát hoàn chỉnh: $y(x) = C_1\cos x + C_2\sin x + (\cos x)\ln(\cos x) + x\sin x$ trên khoảng $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$.`,
              narrationText: 'Bước sáu, thay biểu thức C 1 x và C 2 x vào dạng nghiệm y bằng C 1 x nhân cos x cộng C 2 x nhân sin x rồi nhân phân phối. Ta thu được nghiệm tổng quát y bằng C 1 cos x cộng C 2 sin x cộng cos x nhân ln của cos x cộng x nhân sin x.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch7-ode2-nonhomogeneous-undetermined-lagrange',
                  role: 'primary',
                  whyUsed: 'Lắp C_1(x), C_2(x) vào y = C_1(x)y_1 + C_2(x)y_2 tự động thu được cả y_0 + y_p.',
                  mappings: [
                    { symbolLatex: tex`y_0(x)`, expressionLatex: tex`C_1\cos x + C_2\sin x`, note: 'Họ nghiệm thuần nhất' },
                    { symbolLatex: tex`y_p(x)`, expressionLatex: tex`(\cos x)\ln(\cos x) + x\sin x`, note: 'Nghiệm riêng không thuần nhất' }
                  ]
                },
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Nhân phân phối (x + C_2)sin x = x sin x + C_2 sin x.',
                  mappings: [
                    { symbolLatex: tex`(A + B)u`, expressionLatex: tex`Au + Bu`, note: 'Tách riêng phần hằng số và phần hàm' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Nhìn nghiệm riêng $y_p = (\cos x)\ln(\cos x) + x\sin x$ có chứa $\ln(\cos x)$ — thấy ngay tại sao phương pháp đoán hệ số bất định không bao giờ mò ra được hàm này!`,
                whyThisStep: tex`Nhân phân phối gom $C_1\cos x + C_2\sin x$ ra đầu giúp giám khảo chấm điểm dễ dàng thấy rõ cấu trúc $y_0 + y_p$.`,
                pitfallToAvoid: tex`Tìm xong $C_1(x), C_2(x)$ rồi cộng thẳng $y = C_1(x) + C_2(x)$ mà quên nhân lại với $y_1 = \cos x$ và $y_2 = \sin x$!`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc2-ch7-q5-1',
          question: tex`Cho phương trình vi phân $y'' - 4y' + 4y = (3x - 1)e^{2x}$. Dạng nghiệm riêng $y_p(x)$ ĐÚNG theo phương pháp hệ số bất định là biểu thức nào?`,
          options: [
            tex`$y_p(x) = (Ax + B)e^{2x}$`,
            tex`$y_p(x) = x(Ax + B)e^{2x}$`,
            tex`$y_p(x) = x^2(Ax + B)e^{2x}$`,
            tex`$y_p(x) = A x^2 e^{2x}$`
          ],
          correctIndex: 2,
          explanation: tex`Phương trình đặc trưng $k^2 - 4k + 4 = 0 \iff (k - 2)^2 = 0$ có **nghiệm kép** $k_1 = k_2 = 2$. Vế phải có mũ $\alpha = 2$ trùng với nghiệm kép nên số bội trùng là **$s = 2$**, còn đa thức $3x - 1$ có bậc $m = 1$ phải đặt đủ $Ax + B$. Vậy khuôn đúng là $y_p(x) = x^2(Ax + B)e^{2x}$!`
        },
        {
          id: 'tcc2-ch7-q5-2',
          question: tex`Cho phương trình $y'' + 4y = \sin 2x$. Khuôn nghiệm riêng $y_p(x)$ ĐÚNG theo phương pháp hệ số bất định là:`,
          options: [
            tex`$y_p(x) = A\sin 2x$`,
            tex`$y_p(x) = x A\sin 2x$`,
            tex`$y_p(x) = A\cos 2x + B\sin 2x$`,
            tex`$y_p(x) = x(A\cos 2x + B\sin 2x)$`
          ],
          correctIndex: 3,
          explanation: tex`Phương trình đặc trưng $k^2 + 4 = 0$ có nghiệm phức $k = 0 \pm 2i$. Vế phải $\sin 2x = e^{0x}\sin 2x$ ứng với số phức $\alpha + i\beta = 0 + 2i = 2i$ **trùng nghiệm đặc trưng** nên **$s = 1$** (phải nhân $x$), và luôn phải đặt ĐỦ CẢ CẶP $\cos 2x, \sin 2x$. Vậy $y_p(x) = x(A\cos 2x + B\sin 2x)$.`
        }
      ]
    },

    // =========================================================================
    // 6. HỆ PHƯƠNG TRÌNH VI PHÂN TUYẾN TÍNH CẤP 1 HỆ SỐ HẰNG
    // =========================================================================
    {
      id: 'tcc2-ch7-linear-ode-systems',
      kind: 'main',
      courseId: 'tcc2',
      chapterId: 'tcc2-ch7-ode-laplace',
      order: 6,
      title: 'Hệ phương trình vi phân tuyến tính cấp 1 hệ số hằng (Phương pháp khử & Trị riêng)',
      shortTitle: 'Hệ PTVP tuyến tính (Khử & Trị riêng)',
      level: 'nang-cao',
      universityTopic: 'Phương trình vi phân — Hệ PTVP tuyến tính X\'(t) = A X(t)',
      formulaLatex: tex`X'(t) = A X(t) \quad \Big(A \in \mathbb{R}^{n \times n}\Big): \quad \det(A - \lambda I) = 0,\;\; (A - \lambda_j I)v_j = 0 \implies X(t) = \sum_{j=1}^{n} C_j \, e^{\lambda_j t} v_j`,
      conditionsLatex: tex`\text{Công thức } \sum C_j e^{\lambda_j t} v_j \text{ áp dụng khi ma trận } A \text{ có } n \text{ vector riêng độc lập tuyến tính } v_1, \dots, v_n`,
      plainLanguage: tex`Một hệ PTVP tuyến tính như $\begin{cases} x'(t) = a x + b y \\ y'(t) = c x + d y \end{cases}$ mô tả hai đại lượng $x(t), y(t)$ biến thiên xoắn xuýt vào nhau theo thời gian $t$. Bạn có **2 con đường cực mạnh** để gỡ xoắn:
1. **Phương pháp Khử (Đưa về 1 PTVP cấp 2 — khuyên dùng cho hệ 2 ẩn trong phòng thi!):** Từ phương trình (1) bạn rút thẳng $y = \dots$ theo $x$ và $x'$, đạo hàm nó ra $y'$ rồi thế cả $y$ và $y'$ vào phương trình (2) — lập tức chữ $y$ biến mất, chỉ còn 1 phương trình cấp 2 hệ số hằng quen thuộc cho $x(t)$! Giải xong $x(t)$ thì thay ngược vào biểu thức rút ban đầu là có ngay $y(t)$ mà không tốn thêm hằng số dư nào!
2. **Phương pháp Đại số tuyến tính (Trị riêng & Vector riêng):** Viết hệ thành $X' = A X$, tìm các trị riêng $\lambda_j$ và vector riêng $v_j$ của ma trận $A$ (kiến thức TCC1 Chương 7!), mỗi cặp $(\lambda_j, v_j)$ đóng góp ngay một nhánh nghiệm $C_j e^{\lambda_j t} v_j$!`,
      miniExampleLatex: tex`\begin{cases} x' = y \\ y' = x \end{cases} \implies x'' = y' = x \implies x'' - x = 0 \implies \begin{cases} x(t) = C_1 e^t + C_2 e^{-t} \\ y(t) = x'(t) = C_1 e^t - C_2 e^{-t} \end{cases}`,
      miniExampleNote: tex`Đạo hàm dòng 1 được $x'' = y'$, thay $y' = x$ ở dòng 2 vào ra ngay $x'' - x = 0$; sau đó tính $y = x'$ không cần giải lại!`,
      variants: [
        {
          title: 'Phương pháp Khử tổng quát cho hệ 2 phương trình không thuần nhất',
          latex: tex`\begin{cases} x' = a_{11}x + a_{12}y + f_1(t) \\ y' = a_{21}x + a_{22}y + f_2(t) \end{cases} \;(a_{12} \neq 0) \implies y = \frac{1}{a_{12}}\big(x' - a_{11}x - f_1(t)\big) \implies x'' - (a_{11}+a_{22})x' + (a_{11}a_{22}-a_{12}a_{21})x = g(t)`,
          note: tex`**Mẹo kiểm tra thần tốc:** Phương trình cấp 2 thu được sau khi khử LUÔN LUÔN có hệ số của $x'$ là $-\operatorname{tr}(A) = -(a_{11}+a_{22})$ và hệ số của $x$ là $+\det(A) = a_{11}a_{22} - a_{12}a_{21}$! Bạn có thể dùng vết và định thức để kiểm tra xem mình khử đúng hay sai trong 3 giây!`
        },
        {
          title: 'Phương pháp Trị riêng khi A có trị riêng kép λ₀ thiếu vector riêng (Bội hình học = 1 < 2)',
          latex: tex`(A - \lambda_0 I)v_1 = 0,\quad (A - \lambda_0 I)v_2 = v_1 \implies X(t) = C_1 e^{\lambda_0 t} v_1 + C_2 e^{\lambda_0 t}\big(t v_1 + v_2\big)`,
          note: tex`Khi trị riêng kép $\lambda_0$ chỉ tìm được 1 vector riêng độc lập $v_1$, ta tìm thêm vector riêng suy rộng $v_2$ bằng hệ không thuần nhất $(A - \lambda_0 I)v_2 = v_1$.`
        },
        {
          title: 'Phương pháp Trị riêng khi A có cặp trị riêng phức liên hợp λ = α ± iβ và vector riêng phức v = u + iw',
          latex: tex`e^{(\alpha + i\beta)t}(u + i w) = e^{\alpha t}\big[(u\cos\beta t - w\sin\beta t) + i(u\sin\beta t + w\cos\beta t)\big] \implies X(t) = e^{\alpha t}\big[C_1(u\cos\beta t - w\sin\beta t) + C_2(u\sin\beta t + w\cos\beta t)\big]`,
          note: tex`Với trị riêng phức, thực tế trong phòng thi dùng **Phương pháp Khử** sẽ nhanh hơn và tránh phải nhân tách phần thực – phần ảo của vector phức!`
        }
      ],
      patternRecognition: [
        tex`Hệ 2 phương trình vi phân cấp 1 chứa $x'(t), y'(t)$ (hoặc $\frac{dx}{dt}, \frac{dy}{dt}$), có thể thuần nhất hoặc kèm vế phải $f_1(t), f_2(t)$ $\implies$ Dùng **Phương pháp Khử** là an toàn và nhanh nhất.`,
        tex`Hệ 3 phương trình $X'(t) = A X(t)$ hoặc đề bài cho sẵn ma trận $A$ yêu cầu giải bằng đại số tuyến tính $\implies$ Dùng **Phương pháp Trị riêng – Vector riêng**.`
      ],
      patternKeywords: ['he phuong trinh vi phan', 'he ptvp tuyen tinh', 'phuong phap khu he ptvp', 'tri rieng vector rieng he ptvp', 'X\' = AX'],
      examTips: [
        tex`**Tuyệt chiêu không bao giờ sinh hằng số giả:** Sau khi giải xong $x(t) = C_1 \dots + C_2 \dots$, TUYỆT ĐỐI KHÔNG quay lại giải phương trình vi phân cho $y(t)$ (vì sẽ sinh ra $C_3, C_4$ sai!). Hãy lấy thẳng biểu thức đại số $y = \frac{1}{a_{12}}(x' - a_{11}x - f_1)$ đã rút ở Bước 1, thay $x$ và $x'$ vào là ra ngay $y(t)$ chuẩn xác theo đúng $C_1, C_2$!`,
        tex`Chú ý tên biến độc lập của hệ PTVP thường là **$t$** (vì chữ $x, y$ đã dùng làm tên hai hàm cần tìm $x(t), y(t)$ rồi!) — đừng viết nhầm đáp số thành $e^{2x}$ thay vì $e^{2t}$!`
      ],
      classicMistakes: [
        tex`Quên rằng biến độc lập là **$t$**: giải ra $x = C_1 e^x + C_2 e^{3x}$ (vô nghĩa vì $x$ đang là hàm ở vế trái!) thay vì $x(t) = C_1 e^t + C_2 e^{3t}$!`,
        tex`Giải riêng hai phương trình cấp 2 độc lập cho cả $x(t)$ (ra $C_1, C_2$) và $y(t)$ (ra $C_3, C_4$) rồi kết luận hệ cấp 1 gồm 2 phương trình lại có tới 4 hằng số tự do (hệ 2 PT cấp 1 chỉ được phép có ĐÚNG **2 hằng số** $C_1, C_2$!).`
      ],
      prerequisiteIds: [
        'pre-eq-quadratic-viet',
        'pre-deriv-rules',
        'pre-alg-transpose',
        'pre-alg-distribute-factor'
      ],
      relatedFormulaIds: [
        'tcc1-ch7-characteristic-poly-eigen',
        'tcc2-ch7-ode2-reducible-const-homogeneous'
      ],
      workedExamples: [
        {
          id: 'tcc2-ch7-ex-sys-elim-1',
          difficulty: 'trung-binh',
          title: 'Giải bài toán Cauchy cho hệ PTVP tuyến tính bằng Phương pháp Khử',
          problemStatement: tex`Giải hệ phương trình vi phân: $\begin{cases} x'(t) = x + 2y \\ y'(t) = 2x + y \end{cases}$ với điều kiện đầu $x(0) = 3,\; y(0) = 1$.`,
          problemLatex: tex`\begin{cases} x'(t) = x + 2y \quad (1) \\ y'(t) = 2x + y \quad (2) \\ x(0) = 3,\;\; y(0) = 1 \end{cases}`,
          goalSummary: tex`Rút $y$ từ phương trình (1) theo $x$ và $x'$, đạo hàm tìm $y'$, thế vào phương trình (2) để thu được PTVP cấp 2 theo $x(t)$, giải tìm $x(t)$, suy ra $y(t)$ và áp điều kiện đầu tìm $C_1, C_2$.`,
          finalAnswerLatex: tex`\begin{cases} x(t) = 2 e^{3t} + e^{-t} \\ y(t) = 2 e^{3t} - e^{-t} \end{cases}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Rút đại số hàm y(t) từ phương trình (1) theo x(t) và x\'(t)',
              actionTag: 'Rút y từ PT (1)',
              latex: tex`x' = x + 2y \implies 2y = x' - x \implies \hlR{y = \frac{1}{2}(x' - x)} \qquad (*)`,
              transitionLabel: 'Chuyển x sang vế trái của PT (1) rồi chia hai vế cho 2',
              explanation: tex`Từ phương trình (1): $x' = x + 2y$, ta chuyển $x$ sang trái được $2y = x' - x$, chia $2$ thu được công thức cầu nối đại số $(*): y = \frac{1}{2}(x' - x)$. Hãy đóng khung công thức $(*)$ này vì lát nữa có $x(t)$ ta chỉ việc thay vào $(*)$ là ra ngay $y(t)$!`,
              narrationText: 'Bước một, từ phương trình thứ nhất ta chuyển x sang vế trái và chia cho 2, rút được công thức cầu nối sao: y bằng 1 phần 2 nhân mở ngoặc x phẩy trừ x đóng ngoặc.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch7-linear-ode-systems',
                  role: 'primary',
                  whyUsed: 'Bước khởi đầu của phương pháp khử: biểu diễn ẩn y qua ẩn x và đạo hàm x\'.',
                  mappings: [
                    { symbolLatex: tex`y(t)`, expressionLatex: tex`\frac{1}{2}(x'(t) - x(t))`, note: 'Công thức (*) không chứa dấu tích phân!' }
                  ]
                },
                {
                  formulaId: 'pre-alg-transpose',
                  role: 'prerequisite',
                  whyUsed: 'Chuyển vế đổi dấu x\' - x = 2y.',
                  mappings: [
                    { symbolLatex: tex`+x`, expressionLatex: tex`-x`, note: 'Chuyển sang vế trái' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cả hai phương trình đều rút dễ như nhau; ở đây rút $y$ từ (1) có hệ số $2 \neq 0$ hoàn toàn hợp lệ.`,
                whyThisStep: tex`Công thức $(*)$ đóng hai vai trò: vừa dùng để khử $y$ ngay bây giờ, vừa dùng để tính $y(t)$ ở bước cuối mà không sinh hằng số dư.`,
                pitfallToAvoid: tex`Quên chia $2$ cho cả cụm $(x' - x)$ (viết nhầm thành $y = \frac{1}{2}x' - x$).`
              }
            },
            {
              stepIndex: 2,
              title: 'Đạo hàm hai vế của (*) theo t để biểu diễn y\'(t) theo x\' và x\'\'',
              actionTag: 'Đạo hàm (*) tìm y\'(t)',
              latex: tex`y'(t) = \left[\frac{1}{2}(x' - x)\right]' = \hlR{\frac{1}{2}(x'' - x')}`,
              transitionLabel: 'Lấy đạo hàm theo biến thời gian t cho cả hai vế của (*)',
              explanation: tex`Lấy đạo hàm hai vế của công thức $(*)$ theo biến $t$: hằng số $\frac{1}{2}$ giữ nguyên, đạo hàm của $x'$ là $x''$ và đạo hàm của $x$ là $x'$, ta được $y' = \frac{1}{2}(x'' - x')$.`,
              narrationText: 'Bước hai, lấy đạo hàm hai vế của biểu thức sao theo biến thời gian t, ta được y phẩy bằng 1 phần 2 nhân mở ngoặc x hai phẩy trừ x phẩy đóng ngoặc.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-rules',
                  role: 'prerequisite',
                  whyUsed: 'Tính chất tuyến tính của đạo hàm: [k(u - v)]\' = k(u\' - v\').',
                  mappings: [
                    { symbolLatex: tex`(x')'`, expressionLatex: tex`x''`, note: 'Đạo hàm của cấp 1 ra cấp 2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hiện giờ cả $y$ và $y'$ đều đã được viết hoàn toàn bằng chữ $x$!`,
                whyThisStep: tex`Chuẩn bị thay đồng thời $y$ và $y'$ vào phương trình (2) để xóa sổ hoàn toàn chữ $y$.`,
                pitfallToAvoid: tex`Thay ngược lại vào chính phương trình (1) sẽ chỉ ra $0 = 0$ vô ích — rút từ (1) thì BẮT BUỘC phải thế vào (2)!`
              }
            },
            {
              stepIndex: 3,
              title: 'Thế y và y\' vào phương trình (2), nhân 2 thu gọn về PTVP cấp 2 thuần nhất ẩn x(t)',
              actionTag: 'Thế vào PT (2) khử hoàn toàn y',
              latex: tex`\hlT{\frac{1}{2}(x'' - x')} = 2x + \hlT{\frac{1}{2}(x' - x)} \xrightarrow{\times 2} x'' - x' = 4x + x' - x \iff \hlR{x'' - 2x' - 3x = 0}`,
              transitionLabel: 'Thay y, y\' vào (2), nhân cả hai vế với 2 rồi chuyển hết sang vế trái',
              explanation: tex`Thế vào phương trình (2) $y' = 2x + y$: $\frac{1}{2}(x'' - x') = 2x + \frac{1}{2}(x' - x)$. Nhân cả hai vế với $2$ để khử mẫu: $x'' - x' = 4x + x' - x = x' + 3x$. Chuyển tất cả sang vế trái ta được PTVP cấp 2 chuẩn $x'' - 2x' - 3x = 0$! (Kiểm tra nhanh bằng ma trận $A = \begin{pmatrix}1 & 2 \\ 2 & 1\end{pmatrix}$: vết $\operatorname{tr}(A) = 2$ và $\det(A) = 1 - 4 = -3 \implies x'' - 2x' - 3x = 0$ khớp 100%!).`,
              narrationText: 'Bước ba, thay y và y phẩy vào phương trình thứ hai, nhân hai vế với 2 để khử phân số rồi chuyển toàn bộ sang vế trái. Ta thu được phương trình vi phân tuyến tính cấp 2 hệ số hằng thuần nhất là x hai phẩy trừ 2 x phẩy trừ 3 x bằng 0.',
              durationMs: 4700,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch7-linear-ode-systems',
                  role: 'primary',
                  whyUsed: 'Khử hoàn toàn hàm y(t), quy hệ 2 phương trình cấp 1 về 1 phương trình cấp 2 theo x(t).',
                  mappings: [
                    { symbolLatex: tex`\operatorname{tr}(A)`, expressionLatex: tex`1 + 1 = 2`, note: 'Hệ số của x\' là -tr(A) = -2' },
                    { symbolLatex: tex`\det(A)`, expressionLatex: tex`1\cdot 1 - 2\cdot 2 = -3`, note: 'Hệ số của x là +det(A) = -3' }
                  ]
                },
                {
                  formulaId: 'pre-alg-transpose',
                  role: 'prerequisite',
                  whyUsed: 'Chuyển x\' + 3x sang vế trái: -x\' - x\' = -2x\' và -3x.',
                  mappings: [
                    { symbolLatex: tex`-x' - x'`, expressionLatex: tex`-2x'`, note: 'Gom hai hạng tử x\'' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mẹo kiểm tra vết $\operatorname{tr}(A) = 2$ và $\det(A) = -3$ xác nhận ngay phương trình $x'' - 2x' - 3x = 0$ đúng tuyệt đối!`,
                whyThisStep: tex`Nhân $2$ khử mẫu trước khi chuyển vế giúp tránh cộng trừ phân số dễ nhầm.`,
                pitfallToAvoid: tex`Khi nhân $2$ vào vế phải $2x + \frac{1}{2}(x'-x)$, quên nhân $2$ vào $2x$ thành $4x$!`
              }
            },
            {
              stepIndex: 4,
              title: 'Giải phương trình đặc trưng tìm họ nghiệm tổng quát x(t) (theo biến t!)',
              actionTag: 'Giải PT đặc trưng tìm x(t)',
              latex: tex`k^2 - 2k - 3 = 0 \implies \hlA{k_1 = 3,\;\; k_2 = -1} \implies \hlR{x(t) = C_1 e^{3t} + C_2 e^{-t}}`,
              transitionLabel: 'Nhẩm nghiệm a - b + c = 1 - (-2) + (-3) = 0 => k = -1 và k = -c/a = 3',
              explanation: tex`Phương trình đặc trưng $k^2 - 2k - 3 = 0$ có $a - b + c = 1 - (-2) - 3 = 0$ nên có hai nghiệm thực phân biệt $k_1 = 3$ và $k_2 = -1$. Nhớ biến độc lập là **$t$**, ta viết nghiệm tổng quát $x(t) = C_1 e^{3t} + C_2 e^{-t}$.`,
              narrationText: 'Bước bốn, giải phương trình đặc trưng k bình trừ 2 k trừ 3 bằng 0 được hai nghiệm k 1 bằng 3 và k 2 bằng âm 1. Nhớ biến độc lập là t, ta viết được x t bằng C 1 e mũ 3 t cộng C 2 e mũ âm t.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch7-ode2-reducible-const-homogeneous',
                  role: 'related',
                  whyUsed: 'Khuôn nghiệm tổng quát trường hợp Δ > 0 có hai nghiệm thực phân biệt k_1, k_2.',
                  mappings: [
                    { symbolLatex: tex`k_1,\; k_2`, expressionLatex: tex`3,\; -1`, note: 'Hai trị riêng của ma trận hệ số A' }
                  ]
                },
                {
                  formulaId: 'pre-eq-quadratic-viet',
                  role: 'prerequisite',
                  whyUsed: 'Nhẩm nghiệm phương trình bậc hai có a - b + c = 0.',
                  mappings: [
                    { symbolLatex: tex`k_2 = -1,\; k_1 = -\frac{c}{a}`, expressionLatex: tex`-1,\; 3`, note: '-(-3)/1 = 3' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Biến ở trên số mũ của $e$ bắt buộc phải là chữ **$t$** ($e^{3t}, e^{-t}$)!`,
                whyThisStep: tex`Có $x(t)$ rồi, ta chỉ cần đạo hàm tìm $x'(t)$ và lắp vào $(*)$ ở Bước 1 là ra luôn $y(t)$.`,
                pitfallToAvoid: tex`Theo thói quen quen tay viết $x = C_1 e^{3x} + C_2 e^{-x}$ là lỗi ký hiệu nghiêm trọng!`
              }
            },
            {
              stepIndex: 5,
              title: 'Tính x\'(t) và thay vào công thức cầu nối (*) để tìm hàm y(t)',
              actionTag: 'Thế x, x\' vào (*) tìm y(t)',
              latex: tex`x'(t) = \hlT{3C_1 e^{3t} - C_2 e^{-t}} \implies y(t) = \frac{1}{2}\big[(3C_1 e^{3t} - C_2 e^{-t}) - (C_1 e^{3t} + C_2 e^{-t})\big] = \hlR{C_1 e^{3t} - C_2 e^{-t}}`,
              transitionLabel: 'Thay x(t) và x\'(t) vào y = (1/2)(x\' - x), thu gọn (3C₁ - C₁)/2 = C₁ và (-C₂ - C₂)/2 = -C₂',
              explanation: tex`Tính đạo hàm $x'(t) = 3C_1 e^{3t} - C_2 e^{-t}$. Thế cả $x'(t)$ và $x(t)$ vào công thức $(*)$ ở Bước 1:
$y(t) = \frac{1}{2}\big[(3C_1 - C_1)e^{3t} + (-C_2 - C_2)e^{-t}\big] = \frac{1}{2}\big(2C_1 e^{3t} - 2C_2 e^{-t}\big) = C_1 e^{3t} - C_2 e^{-t}$.`,
              narrationText: 'Bước năm, đạo hàm x t được x phẩy t bằng 3 C 1 e mũ 3 t trừ C 2 e mũ âm t. Thay cả x và x phẩy vào công thức cầu nối sao ở bước 1 và chia cho 2, ta tìm được ngay hàm y t bằng C 1 e mũ 3 t trừ C 2 e mũ âm t.',
              durationMs: 4700,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch7-linear-ode-systems',
                  role: 'primary',
                  whyUsed: 'Khôi phục hàm thứ hai y(t) trực tiếp từ công thức cầu nối đại số (*) theo cùng bộ hằng số C_1, C_2.',
                  mappings: [
                    { symbolLatex: tex`\frac{3C_1 - C_1}{2}`, expressionLatex: tex`C_1`, note: 'Hệ số của e^(3t) trong y(t)' },
                    { symbolLatex: tex`\frac{-C_2 - C_2}{2}`, expressionLatex: tex`-C_2`, note: 'Hệ số của e^(-t) trong y(t)' }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Phá ngoặc trừ: -C_2 - (+C_2) = -2C_2.',
                  mappings: [
                    { symbolLatex: tex`-C_2 - C_2`, expressionLatex: tex`-2C_2`, note: 'Hai số âm cộng dồn, không triệt tiêu!' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Để ý cấu trúc vector của họ nghiệm tổng quát chính là: $\begin{pmatrix} x(t) \\ y(t) \end{pmatrix} = C_1 e^{3t}\begin{pmatrix} 1 \\ 1 \end{pmatrix} + C_2 e^{-t}\begin{pmatrix} 1 \\ -1 \end{pmatrix}$!`,
                whyThisStep: tex`Không tốn bất kỳ phép tích phân nào mà vẫn tìm được $y(t)$ gắn chặt với đúng $C_1, C_2$ của $x(t)$.`,
                pitfallToAvoid: tex`Tính nhầm $(-C_2 e^{-t}) - (C_2 e^{-t}) = 0$ do quên dấu trừ đằng trước $C_2 e^{-t}$ đầu tiên!`
              }
            },
            {
              stepIndex: 6,
              title: 'Áp điều kiện đầu x(0) = 3, y(0) = 1 giải tìm C₁, C₂ và kết luận nghiệm riêng',
              actionTag: 'Thay t = 0 tìm C₁ = 2, C₂ = 1',
              latex: tex`\begin{cases} x(0) = C_1 + C_2 = 3 \\ y(0) = C_1 - C_2 = 1 \end{cases} \implies \begin{cases} \hlR{C_1 = 2} \\ \hlR{C_2 = 1} \end{cases} \implies \hlR{\begin{cases} x(t) = 2e^{3t} + e^{-t} \\ y(t) = 2e^{3t} - e^{-t} \end{cases}}`,
              transitionLabel: 'Thay t = 0 (e^0 = 1) vào x(t), y(t) rồi cộng/trừ hai phương trình theo vế',
              explanation: tex`Thay $t = 0$ (với $e^0 = 1$) vào $x(t)$ và $y(t)$ ta có hệ tổng – hiệu siêu dễ: $C_1 + C_2 = 3$ và $C_1 - C_2 = 1$. Cộng hai vế được $2C_1 = 4 \implies C_1 = 2$, suy ra $C_2 = 3 - 2 = 1$. Vậy nghiệm riêng duy nhất của hệ là $x(t) = 2e^{3t} + e^{-t}$ và $y(t) = 2e^{3t} - e^{-t}$.`,
              narrationText: 'Bước sáu, thay điều kiện ban đầu tại t bằng 0 vào x t và y t, ta được hệ C 1 cộng C 2 bằng 3 và C 1 trừ C 2 bằng 1, giải ra ngay C 1 bằng 2 và C 2 bằng 1. Lắp vào ta thu được cặp nghiệm riêng duy nhất của hệ phương trình vi phân.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-eq-linear-ineq',
                  role: 'prerequisite',
                  whyUsed: 'Giải hệ hai phương trình tổng - hiệu: C_1 = (3+1)/2 = 2, C_2 = (3-1)/2 = 1.',
                  mappings: [
                    { symbolLatex: tex`C_1,\; C_2`, expressionLatex: tex`2,\; 1`, note: 'Thỏa mãn x(0)=3, y(0)=1' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tại $t = 0$, $x(0) = 2 + 1 = 3$, $y(0) = 2 - 1 = 1$, và $x'(t) = 6e^{3t} - e^{-t} = (2e^{3t} + e^{-t}) + 2(2e^{3t} - e^{-t}) = x + 2y$ đúng 100%!`,
                whyThisStep: tex`Thử lại trực tiếp vào hệ đề bài chỉ mất 5 giây mà yên tâm tuyệt đối.`,
                pitfallToAvoid: tex`Thay nhầm $x = 3$ vào vị trí của biến thời gian $t$!`
              }
            }
          ]
        },
        {
          id: 'tcc2-ch7-ex-sys-eigen-2',
          difficulty: 'kho',
          title: 'Giải hệ PTVP tuyến tính X\'(t) = A X(t) bằng Phương pháp Trị riêng & Vector riêng',
          problemStatement: tex`Giải hệ phương trình vi phân bằng phương pháp đại số tuyến tính (trị riêng – vector riêng): $\begin{cases} x'_1(t) = 4 x_1 - x_2 \\ x'_2(t) = 2 x_1 + x_2 \end{cases}$.`,
          problemLatex: tex`\begin{cases} x'_1(t) = 4 x_1 - x_2 \\ x'_2(t) = 2 x_1 + x_2 \end{cases} \iff X'(t) = \begin{pmatrix} 4 & -1 \\ 2 & 1 \end{pmatrix} X(t)`,
          goalSummary: tex`Lập ma trận hệ số $A$, giải phương trình đặc trưng $\det(A - \lambda I) = 0$ tìm hai trị riêng $\lambda_1, \lambda_2$, tìm hai vector riêng tương ứng $v_1, v_2$ và lắp vào tổ hợp $X(t) = C_1 e^{\lambda_1 t}v_1 + C_2 e^{\lambda_2 t}v_2$.`,
          finalAnswerLatex: tex`\begin{cases} x_1(t) = C_1 e^{3t} + C_2 e^{2t} \\ x_2(t) = C_1 e^{3t} + 2 C_2 e^{2t} \end{cases}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Viết hệ dưới dạng ma trận X\'(t) = A·X(t) và lập đa thức đặc trưng det(A - λI)',
              actionTag: 'Lập ma trận A & det(A - λI) = 0',
              latex: tex`A = \begin{pmatrix} \hlA{4} & \hlA{-1} \\ \hlA{2} & \hlA{1} \end{pmatrix} \implies \det(A - \lambda I) = \begin{vmatrix} 4 - \lambda & -1 \\ 2 & 1 - \lambda \end{vmatrix} = (4 - \lambda)(1 - \lambda) - (-1)(2) = \hlR{\lambda^2 - 5\lambda + 6 = 0}`,
              transitionLabel: 'Trừ λ dọc theo đường chéo chính của A và tính định thức cấp 2 ad - bc',
              explanation: tex`Ma trận hệ số của hệ là $A = \begin{pmatrix} 4 & -1 \\ 2 & 1 \end{pmatrix}$. Lập phương trình đặc trưng $\det(A - \lambda I) = 0$: tích chéo chính $(4-\lambda)(1-\lambda) = \lambda^2 - 5\lambda + 4$, trừ tích chéo phụ $(-1)\cdot 2 = -2$ thành $+2$, cộng lại được $\lambda^2 - 5\lambda + 6 = 0$.`,
              narrationText: 'Bước một, viết ma trận hệ số A gồm dòng một là 4, âm 1 và dòng hai là 2, 1. Lập định thức của A trừ lam-đa I bằng tích đường chéo chính trừ tích đường chéo phụ, thu gọn được phương trình đặc trưng lam-đa bình trừ 5 lam-đa cộng 6 bằng 0.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch7-linear-ode-systems',
                  role: 'primary',
                  whyUsed: 'Chuyển hệ PTVP sang bài toán trị riêng det(A - λI) = 0 của ma trận hệ số A.',
                  mappings: [
                    { symbolLatex: tex`A`, expressionLatex: tex`\begin{pmatrix} 4 & -1 \\ 2 & 1 \end{pmatrix}`, note: 'tr(A) = 5, det(A) = 4 - (-2) = 6' }
                  ]
                },
                {
                  formulaId: 'tcc1-ch7-characteristic-poly-eigen',
                  role: 'related',
                  whyUsed: 'Công thức đa thức đặc trưng cấp 2: λ^2 - tr(A)λ + det(A) = 0.',
                  mappings: [
                    { symbolLatex: tex`\lambda^2 - \operatorname{tr}(A)\lambda + \det(A)`, expressionLatex: tex`\lambda^2 - 5\lambda + 6`, note: 'Kiểm tra chéo cực nhanh!' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Với ma trận cấp 2, phương trình đặc trưng luôn là $\lambda^2 - \operatorname{tr}(A)\lambda + \det(A) = 0$! Ở đây $\operatorname{tr}(A) = 4 + 1 = 5$ và $\det(A) = 4(1) - (-1)(2) = 6 \implies \lambda^2 - 5\lambda + 6 = 0$!`,
                whyThisStep: tex`Liên kết trực tiếp Toán cao cấp 1 (Đại số tuyến tính) với Toán cao cấp 2 (Hệ PTVP).`,
                pitfallToAvoid: tex`Quên đổi dấu trừ của tích chéo phụ $-(-2) = +2$ (viết nhầm thành $\lambda^2 - 5\lambda + 2 = 0$).`
              }
            },
            {
              stepIndex: 2,
              title: 'Giải phương trình đặc trưng tìm hai trị riêng thực phân biệt λ₁ = 3, λ₂ = 2',
              actionTag: 'Giải tìm trị riêng λ₁ = 3, λ₂ = 2',
              latex: tex`\lambda^2 - 5\lambda + 6 = 0 \iff (\lambda - 3)(\lambda - 2) = 0 \implies \hlR{\lambda_1 = 3}, \quad \hlR{\lambda_2 = 2}`,
              transitionLabel: 'Phân tích tam thức bậc hai thành nhân tử (tổng 5, tích 6)',
              explanation: tex`Giải $\lambda^2 - 5\lambda + 6 = 0$ ta thu được hai trị riêng thực đơn phân biệt $\lambda_1 = 3$ và $\lambda_2 = 2$. Vì $A$ cấp $2$ có $2$ trị riêng phân biệt nên chắc chắn có đủ $2$ vector riêng độc lập tuyến tính!`,
              narrationText: 'Bước hai, giải phương trình bậc hai lam-đa bình trừ 5 lam-đa cộng 6 bằng 0, ta tìm được hai trị riêng thực phân biệt là lam-đa 1 bằng 3 và lam-đa 2 bằng 2.',
              durationMs: 3900,
              formulaRefs: [
                {
                  formulaId: 'pre-eq-quadratic-viet',
                  role: 'prerequisite',
                  whyUsed: 'Tìm hai nghiệm có tổng S = 5 và tích P = 6 là 3 và 2.',
                  mappings: [
                    { symbolLatex: tex`\lambda_1,\; \lambda_2`, expressionLatex: tex`3,\; 2`, note: 'Hai số mũ của e^(3t) và e^(2t)' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hai trị riêng $\lambda_1 = 3, \lambda_2 = 2$ cho biết ngay nghiệm hệ sẽ chứa $e^{3t}$ và $e^{2t}$.`,
                whyThisStep: tex`Tiếp theo ta lần lượt thay từng $\lambda$ vào hệ thuần nhất $(A - \lambda I)v = 0$ để tìm hai vector riêng $v_1, v_2$.`,
                pitfallToAvoid: tex`Tìm xong trị riêng mà quên tìm vector riêng (tự ý gắn bừa hệ số $1, 1$ là sai!).`
              }
            },
            {
              stepIndex: 3,
              title: 'Với λ₁ = 3: Giải hệ thuần nhất (A − 3I)v₁ = 0 để chọn vector riêng v₁ ≠ 0',
              actionTag: 'Tìm vector riêng v₁ ứng với λ₁ = 3',
              latex: tex`(A - \hlA{3}I)v_1 = \begin{pmatrix} 4 - 3 & -1 \\ 2 & 1 - 3 \end{pmatrix}\begin{pmatrix} \xi_1 \\ \xi_2 \end{pmatrix} = \begin{pmatrix} \hlT{1} & \hlT{-1} \\ 2 & -2 \end{pmatrix}\begin{pmatrix} \xi_1 \\ \xi_2 \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix} \iff \xi_1 - \xi_2 = 0 \xrightarrow{\xi_2 = 1} \hlR{v_1 = \begin{pmatrix} 1 \\ 1 \end{pmatrix}}`,
              transitionLabel: 'Thay λ = 3 vào đường chéo của (A - λI), hai dòng tỷ lệ nhau => chọn ξ₂ = 1',
              explanation: tex`Với $\lambda_1 = 3$, ma trận $A - 3I = \begin{pmatrix} 1 & -1 \\ 2 & -2 \end{pmatrix}$ có dòng 2 gấp đôi dòng 1 (chứng tỏ trị riêng $\lambda_1 = 3$ tính ĐÚNG 100%!). Hệ rút về một phương trình duy nhất $\xi_1 - \xi_2 = 0 \iff \xi_1 = \xi_2$. Chọn ẩn tự do $\xi_2 = 1 \neq 0$, ta được vector riêng thứ nhất $v_1 = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$.`,
              narrationText: 'Bước ba, ứng với trị riêng thứ nhất lam-đa 1 bằng 3, ta lập hệ thuần nhất A trừ 3 I nhân v 1 bằng 0. Hai dòng của ma trận tỷ lệ với nhau, rút gọn còn xi 1 bằng xi 2. Chọn xi 2 bằng 1 khác 0, ta được véc-tơ riêng thứ nhất v 1 có tọa độ 1, 1.',
              durationMs: 4700,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch7-characteristic-poly-eigen',
                  role: 'related',
                  whyUsed: 'Giải hệ thuần nhất suy biến (A - λ_1 I)v_1 = 0 để chọn một vector riêng cơ sở khác không.',
                  mappings: [
                    { symbolLatex: tex`\lambda_1`, expressionLatex: tex`3`, note: 'Trị riêng thứ nhất' },
                    { symbolLatex: tex`v_1`, expressionLatex: tex`(1,\; 1)^T`, note: 'Vector riêng khác vector 0' }
                  ]
                },
                {
                  formulaId: 'tcc1-ch3-homogeneous-fsr',
                  role: 'related',
                  whyUsed: 'Tìm hệ nghiệm cơ bản của hệ phương trình tuyến tính thuần nhất hạng bằng 1.',
                  mappings: [
                    { symbolLatex: tex`\xi_1 = \xi_2`, expressionLatex: tex`\xi_2 = 1 \implies \xi_1 = 1`, note: '1 ẩn tự do' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`**Chốt kiểm tra tự động:** Khi thay $\lambda$ vào $A - \lambda I$ cấp $2 \times 2$, hai dòng BẮT BUỘC phải tỷ lệ với nhau! Nếu hai dòng không tỷ lệ thì $\lambda$ của bạn tính sai rồi!`,
                whyThisStep: tex`Vector riêng luôn phải khác vector $\vec{0}$, nên ta chọn giá trị nguyên đẹp nhất $\xi_2 = 1$.`,
                pitfallToAvoid: tex`Chọn $\xi_2 = 0 \implies v_1 = (0, 0)^T$ là sai định nghĩa (vector không KHÔNG BAO GIỜ là vector riêng!).`
              }
            },
            {
              stepIndex: 4,
              title: 'Với λ₂ = 2: Giải hệ thuần nhất (A − 2I)v₂ = 0 để chọn vector riêng v₂ ≠ 0',
              actionTag: 'Tìm vector riêng v₂ ứng với λ₂ = 2',
              latex: tex`(A - \hlA{2}I)v_2 = \begin{pmatrix} 4 - 2 & -1 \\ 2 & 1 - 2 \end{pmatrix}\begin{pmatrix} \eta_1 \\ \eta_2 \end{pmatrix} = \begin{pmatrix} \hlT{2} & \hlT{-1} \\ 2 & -1 \end{pmatrix}\begin{pmatrix} \eta_1 \\ \eta_2 \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix} \iff \eta_2 = 2\eta_1 \xrightarrow{\eta_1 = 1} \hlR{v_2 = \begin{pmatrix} 1 \\ 2 \end{pmatrix}}`,
              transitionLabel: 'Thay λ = 2 vào đường chéo của (A - λI), hai dòng giống hệt nhau => chọn η₁ = 1',
              explanation: tex`Với $\lambda_2 = 2$, ma trận $A - 2I = \begin{pmatrix} 2 & -1 \\ 2 & -1 \end{pmatrix}$ có hai dòng giống hệt nhau! Hệ rút gọn thành $2\eta_1 - \eta_2 = 0 \iff \eta_2 = 2\eta_1$. Chọn $\eta_1 = 1$ để né phân số, suy ra $\eta_2 = 2$, ta được vector riêng thứ hai $v_2 = \begin{pmatrix} 1 \\ 2 \end{pmatrix}$.`,
              narrationText: 'Bước bốn, ứng với trị riêng thứ hai lam-đa 2 bằng 2, ma trận A trừ 2 I có hai dòng giống hệt nhau là 2 và âm 1, rút ra ê-ta 2 bằng 2 lần ê-ta 1. Chọn ê-ta 1 bằng 1 để không vướng phân số, ta thu được véc-tơ riêng thứ hai v 2 có tọa độ 1, 2.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch7-characteristic-poly-eigen',
                  role: 'related',
                  whyUsed: 'Giải hệ (A - λ_2 I)v_2 = 0 tìm vector riêng thứ hai độc lập tuyến tính với v_1.',
                  mappings: [
                    { symbolLatex: tex`\lambda_2`, expressionLatex: tex`2`, note: 'Trị riêng thứ hai' },
                    { symbolLatex: tex`v_2`, expressionLatex: tex`(1,\; 2)^T`, note: 'Độc lập tuyến tính với v_1 = (1, 1)^T' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hai dòng đều là $(2 \;\; -1)$ giống hệt nhau — khẳng định $\lambda_2 = 2$ chính xác 100%!`,
                whyThisStep: tex`Chọn $\eta_1 = 1 \implies \eta_2 = 2$ đẹp hơn chọn $\eta_2 = 1 \implies \eta_1 = \frac{1}{2}$.`,
                pitfallToAvoid: tex`Đổi nhầm thứ tự thành phần của vector: từ $2\eta_1 - \eta_2 = 0$ lại viết ngược thành $v_2 = \begin{pmatrix} 2 \\ 1 \end{pmatrix}$ (thử nhân lại $2(2) - 1(1) = 3 \neq 0$ thấy sai ngay!).`
              }
            },
            {
              stepIndex: 5,
              title: 'Lắp hai cặp (λ₁, v₁) và (λ₂, v₂) vào công thức tổ hợp tuyến tính nghiệm vector X(t)',
              actionTag: 'Lắp nghiệm dạng vector X(t)',
              latex: tex`X(t) = C_1 e^{\hlA{3}t}\begin{pmatrix} \hlA{1} \\ \hlA{1} \end{pmatrix} + C_2 e^{\hlA{2}t}\begin{pmatrix} \hlA{1} \\ \hlA{2} \end{pmatrix} \qquad (C_1, C_2 \in \mathbb{R})`,
              transitionLabel: 'Áp dụng công thức X(t) = C₁ e^(λ₁t) v₁ + C₂ e^(λ₂t) v₂',
              explanation: tex`Mỗi cặp trị riêng – vector riêng $(\lambda_j, v_j)$ sinh ra một nghiệm riêng độc lập $e^{\lambda_j t}v_j$. Lập tổ hợp tuyến tính với hai hằng số tùy ý $C_1, C_2 \in \mathbb{R}$, ta được nghiệm tổng quát dạng ma trận cột của hệ.`,
              narrationText: 'Bước năm, ghép từng cặp trị riêng và véc-tơ riêng tương ứng vào công thức nghiệm tổng quát dạng véc-tơ: X t bằng C 1 e mũ 3 t nhân véc-tơ 1, 1 cộng C 2 e mũ 2 t nhân véc-tơ 1, 2.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch7-linear-ode-systems',
                  role: 'primary',
                  whyUsed: 'Công thức nghiệm tổng quát dạng tổ hợp vector riêng cho hệ X\'(t) = A X(t).',
                  mappings: [
                    { symbolLatex: tex`e^{\lambda_1 t} v_1`, expressionLatex: tex`e^{3t}(1, 1)^T`, note: 'Nhánh nghiệm thứ nhất' },
                    { symbolLatex: tex`e^{\lambda_2 t} v_2`, expressionLatex: tex`e^{2t}(1, 2)^T`, note: 'Nhánh nghiệm thứ hai' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Phải ghép ĐÚNG ĐÔI: $\lambda_1 = 3$ đi với $v_1 = (1,1)^T$, và $\lambda_2 = 2$ đi với $v_2 = (1,2)^T$!`,
                whyThisStep: tex`Biểu diễn vector cho thấy rõ bản chất hình học của quỹ đạo nghiệm trên mặt phẳng pha $(x_1, x_2)$.`,
                pitfallToAvoid: tex`Ghép chéo nhầm $e^{3t}$ đi với $v_2$ và $e^{2t}$ đi với $v_1$!`
              }
            },
            {
              stepIndex: 6,
              title: 'Tách từng dòng tọa độ để viết tường minh cặp hàm nghiệm x₁(t), x₂(t)',
              actionTag: 'Tách tọa độ chốt nghiệm x₁(t), x₂(t)',
              latex: tex`\begin{pmatrix} x_1(t) \\ x_2(t) \end{pmatrix} = \begin{pmatrix} C_1 e^{3t}\cdot 1 + C_2 e^{2t}\cdot 1 \\ C_1 e^{3t}\cdot 1 + C_2 e^{2t}\cdot 2 \end{pmatrix} \iff \hlR{\begin{cases} x_1(t) = C_1 e^{3t} + C_2 e^{2t} \\ x_2(t) = C_1 e^{3t} + 2 C_2 e^{2t} \end{cases}}`,
              transitionLabel: 'Nhân vô hướng C₁e^(3t), C₂e^(2t) vào từng tọa độ của cột rồi cộng hai vector',
              explanation: tex`Đọc dòng trên của tổng hai vector cột được $x_1(t) = C_1 e^{3t} + C_2 e^{2t}$; đọc dòng dưới được $x_2(t) = C_1 e^{3t} + 2C_2 e^{2t}$ ($C_1, C_2 \in \mathbb{R}$). Thử nhẩm: $4x_1 - x_2 = (4C_1 - C_1)e^{3t} + (4C_2 - 2C_2)e^{2t} = 3C_1 e^{3t} + 2C_2 e^{2t} = x'_1(t)$ khớp 100%!`,
              narrationText: 'Bước sáu, cộng từng thành phần tọa độ theo dòng trên và dòng dưới, ta kết luận nghiệm tổng quát tường minh của hệ là x 1 t bằng C 1 e mũ 3 t cộng C 2 e mũ 2 t, và x 2 t bằng C 1 e mũ 3 t cộng 2 C 2 e mũ 2 t.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-matrix-ops-transpose-trace',
                  role: 'related',
                  whyUsed: 'Phép nhân vô hướng với ma trận cột và cộng hai ma trận cột cùng cỡ 2×1.',
                  mappings: [
                    { symbolLatex: tex`x_1(t)`, expressionLatex: tex`C_1 e^{3t} + C_2 e^{2t}`, note: 'Thành phần dòng 1' },
                    { symbolLatex: tex`x_2(t)`, expressionLatex: tex`C_1 e^{3t} + 2C_2 e^{2t}`, note: 'Thành phần dòng 2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đề bài cho dưới dạng hệ $\{x_1, x_2\}$ thì bước cuối cùng nên bung ra lại dạng hệ $\{x_1(t), x_2(t)\}$ tương ứng.`,
                whyThisStep: tex`Thử lại đạo hàm dòng 1 chỉ mất 3 giây và khẳng định chắc chắn cả trị riêng lẫn vector riêng đều không hề nhầm dấu.`,
                pitfallToAvoid: tex`Viết nhầm biến $x$ lên số mũ $e^{3x}$ thay vì biến thời gian $t$ ($e^{3t}$).`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc2-ch7-q6-1',
          question: tex`Khi khử ẩn $y(t)$ từ hệ phương trình vi phân $\begin{cases} x'(t) = 2x - 3y \\ y'(t) = x + 6y \end{cases}$, phương trình vi phân cấp 2 thuần nhất thu được cho hàm $x(t)$ là:`,
          options: [
            tex`$x'' - 8x' + 15x = 0$`,
            tex`$x'' + 8x' + 15x = 0$`,
            tex`$x'' - 8x' + 9x = 0$`,
            tex`$x'' - 4x' + 15x = 0$`
          ],
          correctIndex: 0,
          explanation: tex`Ma trận hệ số $A = \begin{pmatrix} 2 & -3 \\ 1 & 6 \end{pmatrix}$ có vết $\operatorname{tr}(A) = 2 + 6 = 8$ và định thức $\det(A) = 2\cdot 6 - (-3)\cdot 1 = 12 + 3 = 15$. Phương trình cấp 2 sau khi khử luôn là $x'' - \operatorname{tr}(A)x' + \det(A)x = 0 \iff x'' - 8x' + 15x = 0$!`
        },
        {
          id: 'tcc2-ch7-q6-2',
          question: tex`Nghiệm tổng quát của một hệ 2 phương trình vi phân tuyến tính cấp 1 hệ số hằng $X'(t) = A X(t)$ (với $A \in \mathbb{R}^{2 \times 2}$) chứa bao nhiêu hằng số thực tùy ý độc lập?`,
          options: [
            tex`$1$ hằng số`,
            tex`$2$ hằng số`,
            tex`$4$ hằng số`,
            tex`$3$ hằng số`
          ],
          correctIndex: 1,
          explanation: tex`Không gian nghiệm của hệ $n$ phương trình vi phân tuyến tính cấp 1 có số chiều đúng bằng $n$. Với $n = 2$, nghiệm tổng quát chứa ĐÚNG **2 hằng số** độc lập $C_1, C_2$.`
        }
      ]
    },

    // =========================================================================
    // 7. PHÉP BIẾN ĐỔI LAPLACE, LAPLACE NGƯỢC & GIẢI PTVP CAUCHY
    // =========================================================================
    {
      id: 'tcc2-ch7-laplace-transform-ode',
      kind: 'main',
      courseId: 'tcc2',
      chapterId: 'tcc2-ch7-ode-laplace',
      order: 7,
      title: 'Phép biến đổi Laplace, Laplace ngược & Ứng dụng giải bài toán Cauchy PTVP',
      shortTitle: 'Biến đổi Laplace & Giải PTVP',
      level: 'nang-cao',
      universityTopic: 'Phương trình vi phân — Toán tử Laplace L{f(t)} = F(s)',
      formulaLatex: tex`\mathcal{L}\{f(t)\} = F(s) = \int_0^{+\infty} e^{-st} f(t)\,dt \qquad \Big| \qquad \begin{aligned} &\mathcal{L}\{y'(t)\} = s Y(s) - y(0) \\ &\mathcal{L}\{y''(t)\} = s^2 Y(s) - s\,y(0) - y'(0) \end{aligned}`,
      conditionsLatex: tex`\text{Bảng cốt lõi: } \mathcal{L}\{1\} = \frac{1}{s},\;\; \mathcal{L}\{t^n\} = \frac{n!}{s^{n+1}},\;\; \mathcal{L}\{e^{at}\} = \frac{1}{s-a},\;\; \mathcal{L}\{\sin\omega t\} = \frac{\omega}{s^2+\omega^2},\;\; \mathcal{L}\{\cos\omega t\} = \frac{s}{s^2+\omega^2}`,
      plainLanguage: tex`**Phép biến đổi Laplace** là một "cỗ máy dịch thuật thần kỳ": nó mang một bài toán **phương trình vi phân** rắc rối theo thời gian $t$ (kèm sẵn cả điều kiện đầu $y(0), y'(0)$!) dịch sang miền tần số phức $s$, biến đạo hàm cấp 1, cấp 2 thành phép nhân đại số thông thường với $s$ và $s^2$! Ở miền $s$, bạn chỉ cần giải một phương trình bậc nhất sơ cấp rút ra phân thức $Y(s) = \frac{P(s)}{Q(s)}$, sau đó tách phân thức hữu tỉ (hoặc thêm bớt bình phương mẫu số) rồi tra bảng ngược **$\mathcal{L}^{-1}\{Y(s)\}$** là ra thẳng nghiệm riêng $y(t)$ một phát ăn ngay — không cần giải riêng $y_0, y_p$ cũng không cần giải hệ tìm $C_1, C_2$!`,
      miniExampleLatex: tex`y' + 2y = 0,\; y(0) = 5 \xrightarrow{\mathcal{L}} [s Y(s) - 5] + 2 Y(s) = 0 \implies Y(s) = \frac{5}{s + 2} \xrightarrow{\mathcal{L}^{-1}} y(t) = 5 e^{-2t}`,
      miniExampleNote: tex`Thay $y' \to sY(s) - 5$ và $y \to Y(s)$, rút đại số $Y(s) = \frac{5}{s+2}$ rồi tra bảng ngược $\frac{1}{s-a} \leftrightarrow e^{at}$ với $a = -2$!`,
      variants: [
        {
          title: 'Định lý Dịch chuyển thứ nhất (Dịch trên miền ảnh s khi nhân e^(at) ở hàm gốc!)',
          latex: tex`\mathcal{L}\{e^{at} f(t)\} = F(s - a) \implies \begin{cases} \mathcal{L}\{e^{at} t^n\} = \dfrac{n!}{(s - a)^{n+1}} \\ \mathcal{L}\{e^{at}\sin\omega t\} = \dfrac{\omega}{(s - a)^2 + \omega^2}, \quad \mathcal{L}\{e^{at}\cos\omega t\} = \dfrac{s - a}{(s - a)^2 + \omega^2} \end{cases}`,
          note: tex`**Bí quyết tìm Laplace ngược mẫu bậc hai vô nghiệm $\Delta < 0$:** Đưa mẫu $s^2 + bs + c$ về bình phương đúng $(s - a)^2 + \omega^2$, đồng thời tách tử số xuất hiện đúng cụm **$(s - a)$** cho nhánh $\cos\omega t$ và hằng số **$\omega$** cho nhánh $\sin\omega t$, rồi nhân chung $e^{at}$ ra ngoài!`
        },
        {
          title: 'Định lý Dịch chuyển thứ hai (Hàm bậc thang đơn vị Heaviside u(t − a) — Tín hiệu trễ)',
          latex: tex`\mathcal{L}\big\{u(t - a)\,f(t - a)\big\} = e^{-as} F(s) \iff \mathcal{L}^{-1}\big\{e^{-as} F(s)\big\} = u(t - a)\,f(t - a) \quad (a > 0)`,
          note: tex`Khi trong ảnh $Y(s)$ thấy nhân thêm hàm mũ $e^{-as}$, đó là dấu hiệu của tín hiệu bị trễ $a$ giây: bạn cứ tìm gốc $f(t) = \mathcal{L}^{-1}\{F(s)\}$ bình thường, rồi thay $t \to (t - a)$ và nhân hàm công tắc $u(t - a)$!`
        },
        {
          title: 'Định lý Tích chập (Convolution) & Đạo hàm trên miền ảnh s',
          latex: tex`\mathcal{L}\{(f * g)(t)\} = \mathcal{L}\!\left\{\int_0^t f(\tau)g(t-\tau)\,d\tau\right\} = F(s)\cdot G(s) \qquad \Big| \qquad \mathcal{L}\{t \cdot f(t)\} = -F'(s)`,
          note: tex`Khi ảnh là tích hai phân thức quen thuộc như $\frac{1}{(s^2+1)^2} = \frac{1}{s^2+1}\cdot\frac{1}{s^2+1}$, dùng tích chập $\int_0^t \sin\tau \sin(t-\tau)\,d\tau$ hoặc đạo hàm ảnh $-\frac{d}{ds}\left(\frac{1}{s^2+1}\right) = \frac{2s}{(s^2+1)^2}$ cực kỳ lợi hại!`
        }
      ],
      patternRecognition: [
        tex`Bài toán Cauchy cho PTVP tuyến tính hệ số hằng có cho sẵn giá trị tại gốc $t = 0$: $y(0) = y_0,\; y'(0) = v_0$ (đặc biệt khi vế phải là hàm xung/bậc thang hoặc yêu cầu giải bằng toán tử Laplace).`,
        tex`Tìm biến đổi Laplace ngược $\mathcal{L}^{-1}\{F(s)\}$ của phân thức hữu tỉ: nếu mẫu tách được nhân tử bậc nhất $\implies$ **Tách phân thức Heaviside**; nếu mẫu bậc 2 có $\Delta < 0$ $\implies$ **Thêm bớt bình phương $(s-a)^2 + \omega^2$**.`
      ],
      patternKeywords: ['bien doi laplace', 'laplace nguoc', 'dinh ly dich chuyen laplace', 'tich chap convolution', 'giai ptvp bang laplace', 'heaviside'],
      examTips: [
        tex`**Phân biệt cực kỹ $\sin\omega t$ và $\cos\omega t$ trên bảng Laplace:** Mẫu số của cả hai đều là $s^2 + \omega^2$, nhưng trên tử có chữ **$s$** là **$\cos\omega t$** ($\frac{s}{s^2+\omega^2}$), còn trên tử là hằng số **$\omega$** là **$\sin\omega t$** ($\frac{\omega}{s^2+\omega^2}$)!`,
        tex`Khi dùng định lý dịch chuyển ngược cho $\frac{s + 1}{(s - 2)^2 + 9}$, mẫu có $(s - 2)$ nên trên tử BẮT BUỘC cũng phải tách theo $(s - 2)$: viết $s + 1 = (s - 2) + 3 = (s - 2) + 1 \cdot 3$ để ra ngay $e^{2t}\cos 3t + e^{2t}\sin 3t$!`
      ],
      classicMistakes: [
        tex`Sai dấu và sai bậc của $s$ trong công thức đạo hàm cấp 2: nhớ kỹ $\mathcal{L}\{y''\} = s^2 Y(s) - \mathbf{s\,y(0)} - y'(0)$ ($y(0)$ đi với $s^1$, còn $y'(0)$ không nhân với $s$, và cả hai đều mang dấu **TRỪ**!).`,
        tex`Quên giai thừa $n!$ hoặc lệch mũ trong $\mathcal{L}\{t^n\} = \frac{n!}{s^{n+1}}$: ví dụ $\mathcal{L}^{-1}\left\{\frac{1}{s^3}\right\}$ có $n + 1 = 3 \implies n = 2$, nên phải chia cho $2! = 2$ ra **$\frac{t^2}{2}$** (chứ không phải $t^2$ hay $t^3$!).`,
        tex`Nhầm dấu ở $\mathcal{L}\{e^{at}\} = \frac{1}{s - a}$: dưới mẫu là $s + 3 = s - (-3)$ thì hàm gốc phải là **$e^{-3t}$** (trái dấu với số hạng tự do dưới mẫu!).`
      ],
      prerequisiteIds: [
        'pre-id-square-diff',
        'pre-poly-partial-fractions',
        'pre-eq-linear-ineq',
        'pre-arith-frac-common'
      ],
      relatedFormulaIds: [
        'calc1-ch6-improper-type1',
        'calc1-ch5-rational-fractions',
        'tcc2-ch7-ode2-nonhomogeneous-undetermined-lagrange'
      ],
      workedExamples: [
        {
          id: 'tcc2-ch7-ex-invlap-1',
          difficulty: 'trung-binh',
          title: 'Tìm biến đổi Laplace ngược bằng Thêm bớt bình phương & Định lý dịch chuyển',
          problemStatement: tex`Tìm hàm gốc $f(t) = \mathcal{L}^{-1}\{F(s)\}$ của hàm ảnh: $F(s) = \frac{2s + 5}{s^2 - 4s + 13}$.`,
          problemLatex: tex`f(t) = \mathcal{L}^{-1}\!\left\{\frac{2s + 5}{s^2 - 4s + 13}\right\}`,
          goalSummary: tex`Thêm bớt bình phương mẫu số về dạng $(s - 2)^2 + 3^2$, biến đổi tử số xuất hiện cụm dịch chuyển $(s - 2)$ và tần số $\omega = 3$, tách làm hai phân thức chuẩn rồi áp dụng định lý dịch chuyển ảnh ngược.`,
          finalAnswerLatex: tex`f(t) = e^{2t}\big(2\cos 3t + 3\sin 3t\big)`,
          steps: [
            {
              stepIndex: 1,
              title: 'Kiểm tra mẫu số Δ\' < 0 và thêm bớt tạo hằng đẳng thức bình phương (s - a)² + ω²',
              actionTag: 'Phối bình phương mẫu số',
              latex: tex`s^2 - 4s + 13 = \big(\hlT{s^2 - 4s + 4}\big) + 9 = \hlR{(s - 2)^2 + 3^2} \implies \hlA{a = 2,\;\; \omega = 3}`,
              transitionLabel: 'Tách 13 = 4 + 9 để gom s^2 - 4s + 4 = (s - 2)^2',
              explanation: tex`Mẫu số $s^2 - 4s + 13$ có $\Delta' = (-2)^2 - 13 = -9 < 0$ (vô nghiệm thực, nên không tách nhân tử bậc nhất mà đưa về tổng hai bình phương!). Tách $13 = 4 + 9$, ta gom $s^2 - 4s + 4 = (s - 2)^2$ và $9 = 3^2$. Từ đây nhận diện ngay độ dịch tần số $a = 2$ (ứng với $e^{2t}$) và tần số góc $\omega = 3$ (ứng với $\cos 3t, \sin 3t$).`,
              narrationText: 'Bước một, mẫu số có đen-ta phẩy bằng âm 9 nhỏ hơn 0 nên ta tách 13 thành 4 cộng 9 để gom hằng đẳng thức s trừ 2 tất cả bình cộng 3 bình. Từ đó xác định ngay độ dịch a bằng 2 và tần số góc ô-mê-ga bằng 3.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch7-laplace-transform-ode',
                  role: 'primary',
                  whyUsed: 'Đưa mẫu bậc hai vô nghiệm thực về khuôn chuẩn (s - a)^2 + ω^2 của định lý dịch chuyển thứ nhất.',
                  mappings: [
                    { symbolLatex: tex`a`, expressionLatex: tex`2`, note: 'Sẽ sinh ra nhân tử mũ e^(2t)' },
                    { symbolLatex: tex`\omega`, expressionLatex: tex`3`, note: 'Sẽ sinh ra góc 3t trong cos 3t, sin 3t' }
                  ]
                },
                {
                  formulaId: 'pre-id-square-diff',
                  role: 'prerequisite',
                  whyUsed: 'Hằng đẳng thức bình phương một hiệu: s^2 - 2·s·2 + 2^2 = (s - 2)^2.',
                  mappings: [
                    { symbolLatex: tex`s^2 - 4s + 4`, expressionLatex: tex`(s - 2)^2`, note: 'Thêm 4 từ số 13 = 4 + 9' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Gặp mẫu bậc hai trong Laplace ngược: $\Delta > 0 \to$ tách nhân tử bậc nhất; $\Delta < 0 \to$ luôn luôn gom bình phương $(s - a)^2 + \omega^2$!`,
                whyThisStep: tex`Con số $(s - 2)$ dưới mẫu chính là "kim chỉ nam" bắt buộc trên tử cũng phải viết theo $(s - 2)$!`,
                pitfallToAvoid: tex`Viết $9$ mà quên đổi thành $3^2$, lát nữa rất dễ nhầm $\omega = 9$ thay vì $\omega = 3$!`
              }
            },
            {
              stepIndex: 2,
              title: 'Biến đổi tử số 2s + 5 theo đúng cụm dịch chuyển (s - 2) để khớp với cos',
              actionTag: 'Thêm bớt tử số theo (s - 2)',
              latex: tex`2s + 5 = 2(\hlT{s - 2}) \hlM{+ 4} + 5 = \hlR{2(s - 2) + 9}`,
              transitionLabel: 'Viết 2s = 2(s - 2) + 4 để bù lại -4 vừa trừ bên trong ngoặc',
              explanation: tex`Vì mẫu đã dịch từ $s$ sang $(s - 2)$, nhánh $\mathcal{L}\{e^{2t}\cos 3t\} = \frac{s - 2}{(s - 2)^2 + 3^2}$ đòi hỏi trên tử phải là $(s - 2)$ chứ không được để chữ $s$ lẻ loi! Ta viết $2s + 5 = 2(s - 2) + 4 + 5 = 2(s - 2) + 9$.`,
              narrationText: 'Bước hai, để khớp với công thức dịch chuyển của hàm cos, trên tử số phải xuất hiện đúng cụm s trừ 2 giống dưới mẫu. Ta tách 2 s cộng 5 thành 2 nhân mở ngoặc s trừ 2 đóng ngoặc cộng 4 cộng 5, rút gọn bằng 2 nhân s trừ 2 cộng 9.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch7-laplace-transform-ode',
                  role: 'primary',
                  whyUsed: 'Đồng bộ biến dịch chuyển (s - a) ở cả tử và mẫu cho F(s - a).',
                  mappings: [
                    { symbolLatex: tex`s - a`, expressionLatex: tex`s - 2`, note: 'Biến đã dịch chuyển' }
                  ]
                },
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Kiểm tra nhân phân phối ngược: 2(s - 2) + 9 = 2s - 4 + 9 = 2s + 5.',
                  mappings: [
                    { symbolLatex: tex`2(s - 2) + 4`, expressionLatex: tex`2s`, note: 'Thêm -2 trong ngoặc nhân 2 là -4, nên ngoài ngoặc phải +4!' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dưới mẫu là $(s - 2)^2$ thì mọi chữ $s$ trên tử đều phải hóa trang thành $(s - 2)$!`,
                whyThisStep: tex`Nếu bạn giữ nguyên $\frac{2s}{(s-2)^2 + 3^2}$ thì KHÔNG HỀ có công thức bảng chuẩn nào khớp với nó cả!`,
                pitfallToAvoid: tex`Lỗi kinh điển: viết $2s + 5 = 2(s - 2) + 2 + 5 = 2(s-2) + 7$ (quên nhân hệ số $2$ ngoài ngoặc với $-2$ trong ngoặc là $-4$ chứ không phải $-2$!).`
              }
            },
            {
              stepIndex: 3,
              title: 'Tách phân thức thành 2 nhánh chuẩn và tách hằng số 9 = 3·3 cho khớp ω = 3',
              actionTag: 'Tách thành 2 phân thức chuẩn cos & sin',
              latex: tex`F(s) = \frac{2(s - 2) + 9}{(s - 2)^2 + 3^2} = \hlR{2 \cdot \frac{s - 2}{(s - 2)^2 + 3^2}} + \hlR{3 \cdot \frac{\hlA{3}}{(s - 2)^2 + \hlA{3}^2}}`,
              transitionLabel: 'Tách mẫu chung và viết số 9 = 3 · 3 để trên tử nhánh hai xuất hiện đúng ω = 3',
              explanation: tex`Tách thành tổng hai phân thức:
- Nhánh 1: $2 \cdot \frac{s - 2}{(s - 2)^2 + 3^2}$ đã khớp hoàn hảo khuôn $\frac{s - a}{(s - a)^2 + \omega^2}$.
- Nhánh 2: $\frac{9}{(s - 2)^2 + 3^2}$ cần trên tử là $\omega = 3$ cho khuôn $\frac{\omega}{(s - a)^2 + \omega^2}$, nên ta tách $9 = 3 \cdot 3$, giữ một số $3$ trên tử và đưa thừa số $3$ còn lại ra trước!`,
              narrationText: 'Bước ba, tách phân thức thành hai nhánh: nhánh đầu tiên là 2 nhân s trừ 2 phần s trừ 2 bình cộng 3 bình; nhánh thứ hai ta tách số 9 thành 3 nhân 3 để để lại đúng tần số ô-mê-ga bằng 3 trên tử cho khuôn hàm sin.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch7-laplace-transform-ode',
                  role: 'primary',
                  whyUsed: 'Chuẩn hóa đúng hệ số tử số ω = 3 của ảnh Laplace hàm e^(at) sin(ωt).',
                  mappings: [
                    { symbolLatex: tex`\frac{s - a}{(s - a)^2 + \omega^2}`, expressionLatex: tex`\frac{s - 2}{(s - 2)^2 + 3^2}`, note: 'Ảnh của e^(2t) cos(3t)' },
                    { symbolLatex: tex`\frac{\omega}{(s - a)^2 + \omega^2}`, expressionLatex: tex`\frac{3}{(s - 2)^2 + 3^2}`, note: 'Ảnh của e^(2t) sin(3t)' }
                  ]
                },
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Tách phân số (A + B)/M = A/M + B/M.',
                  mappings: [
                    { symbolLatex: tex`9`, expressionLatex: tex`3 \cdot 3`, note: 'Hệ số ngoài bằng 3, tử số chuẩn bằng 3' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Nhánh $\sin\omega t$ LUÔN đòi hỏi tử số bằng đúng $\omega$! Nếu trên tử là số $k$ bất kỳ, hãy nhân và chia cho $\omega$: $k = \frac{k}{\omega} \cdot \omega$.`,
                whyThisStep: tex`Chuẩn hóa xong 100% rồi thì bước tra bảng ngược không bao giờ lệch hệ số.`,
                pitfallToAvoid: tex`Quên chia cho $\omega = 3$ ở nhánh $\sin$, viết vội $\mathcal{L}^{-1}\left\{\frac{9}{(s-2)^2+3^2}\right\} = 9 e^{2t}\sin 3t$ (sai gấp 3 lần!).`
              }
            },
            {
              stepIndex: 4,
              title: 'Áp dụng tính chất tuyến tính của biến đổi Laplace ngược L⁻¹',
              actionTag: 'Đưa L⁻¹ vào từng nhánh tuyến tính',
              latex: tex`f(t) = 2\,\mathcal{L}^{-1}\!\left\{\hlT{\frac{s - 2}{(s - 2)^2 + 3^2}}\right\} + 3\,\mathcal{L}^{-1}\!\left\{\hlT{\frac{3}{(s - 2)^2 + 3^2}}\right\}`,
              transitionLabel: 'Đưa các hằng số nhân 2 và 3 ra ngoài toán tử tuyến tính L⁻¹',
              explanation: tex`Phép biến đổi Laplace và Laplace ngược đều là các toán tử tuyến tính: $\mathcal{L}^{-1}\{\alpha F_1 + \beta F_2\} = \alpha \mathcal{L}^{-1}\{F_1\} + \beta \mathcal{L}^{-1}\{F_2\}$. Ta đưa hệ số $2$ và $3$ ra ngoài dấu $\mathcal{L}^{-1}$.`,
              narrationText: 'Bước bốn, sử dụng tính chất tuyến tính của phép biến đổi La-pla-xơ ngược, ta đưa hai hằng số nhân 2 và 3 ra ngoài toán tử L mũ trừ 1.',
              durationMs: 3900,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch7-laplace-transform-ode',
                  role: 'primary',
                  whyUsed: 'Tính chất tuyến tính của toán tử biến đổi Laplace ngược.',
                  mappings: [
                    { symbolLatex: tex`\alpha,\; \beta`, expressionLatex: tex`2,\; 3`, note: 'Hai hệ số tuyến tính' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mỗi ngoặc nhọn $\{\dots\}$ bên trong $\mathcal{L}^{-1}$ bây giờ đã khớp 100% với bảng công thức dịch chuyển!`,
                whyThisStep: tex`Tách bạch hằng số nhân với biểu thức tra bảng chuẩn.`,
                pitfallToAvoid: tex`Đừng đưa biến $s$ ra ngoài $\mathcal{L}^{-1}$ — chỉ hằng số độc lập với $s$ mới được đưa ra ngoài!`
              }
            },
            {
              stepIndex: 5,
              title: 'Áp dụng Định lý dịch chuyển thứ nhất tìm hàm gốc của từng nhánh',
              actionTag: 'Tra bảng dịch chuyển ảnh F(s - 2)',
              latex: tex`\mathcal{L}^{-1}\!\left\{\frac{s - 2}{(s - 2)^2 + 3^2}\right\} = \hlR{e^{2t}\cos 3t}, \qquad \mathcal{L}^{-1}\!\left\{\frac{3}{(s - 2)^2 + 3^2}\right\} = \hlR{e^{2t}\sin 3t}`,
              transitionLabel: 'Dịch s → (s - 2) trên miền s tương đương nhân e^(+2t) trên miền thời gian t',
              explanation: tex`Theo bảng gốc: $\frac{s}{s^2 + 3^2} \leftrightarrow \cos 3t$ và $\frac{3}{s^2 + 3^2} \leftrightarrow \sin 3t$. Vì biến $s$ đã bị dịch thành $(s - 2)$ (tức $a = +2$), theo Định lý dịch chuyển thứ nhất $\mathcal{L}^{-1}\{F(s - a)\} = e^{at}f(t)$, ta nhân thêm $e^{2t}$ vào cả hai hàm gốc!`,
              narrationText: 'Bước năm, áp dụng định lý dịch chuyển thứ nhất: sự dịch chuyển từ s sang s trừ 2 trên miền ảnh tương ứng với phép nhân thêm hàm mũ e mũ dương 2 t trên miền thời gian, cho ra e mũ 2 t cos 3 t và e mũ 2 t sin 3 t.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch7-laplace-transform-ode',
                  role: 'primary',
                  whyUsed: 'Định lý dịch chuyển ảnh: L^(-1){F(s - a)} = e^(at) L^(-1){F(s)}.',
                  mappings: [
                    { symbolLatex: tex`s - a = s - 2`, expressionLatex: tex`e^{+2t}`, note: 'Dưới mẫu là -2 thì trên mũ là +2!' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dưới mẫu là $(s \mathbf{- 2})$ thì trên mũ của $e$ là $\mathbf{+2}t$ (luôn ngược dấu)!`,
                whyThisStep: tex`Hoàn tất bước dịch ngược từ miền tần số phức $s$ về miền thời gian thực $t \ge 0$.`,
                pitfallToAvoid: tex`Viết nhầm dấu số mũ thành $e^{-2t}$ do nhìn thấy dấu trừ trong $(s - 2)$!`
              }
            },
            {
              stepIndex: 6,
              title: 'Đặt nhân tử chung e^(2t) và chốt hàm gốc f(t)',
              actionTag: 'Nhóm nhân tử e^(2t) & kết luận',
              latex: tex`f(t) = 2 e^{2t}\cos 3t + 3 e^{2t}\sin 3t = \hlR{e^{2t}\big(2\cos 3t + 3\sin 3t\big)} \qquad (t \ge 0)`,
              transitionLabel: 'Gom nhân tử chung e^(2t) ra ngoài ngoặc',
              explanation: tex`Thay hai kết quả vừa tra bảng vào Bước 4 và đặt nhân tử chung $e^{2t}$ ra ngoài, ta thu được hàm gốc cần tìm: $f(t) = e^{2t}(2\cos 3t + 3\sin 3t)$ (xác định với $t \ge 0$).`,
              narrationText: 'Bước sáu, thay vào biểu thức tuyến tính ở bước 4 và đặt nhân tử chung e mũ 2 t ra ngoài, ta chốt được hàm gốc f t bằng e mũ 2 t nhân mở ngoặc 2 cos 3 t cộng 3 sin 3 t đóng ngoặc.',
              durationMs: 3900,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Đặt nhân tử chung e^(2t) ra ngoài tổng.',
                  mappings: [
                    { symbolLatex: tex`2e^{2t}\cos 3t + 3e^{2t}\sin 3t`, expressionLatex: tex`e^{2t}(2\cos 3t + 3\sin 3t)`, note: 'Dạng chuẩn gọn đẹp' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đáp số của biến đổi Laplace ngược luôn là hàm của biến thời gian **$t$** (không được còn chữ $s$ nào!).`,
                whyThisStep: tex`Gom $e^{2t}$ ra ngoài thể hiện rõ dao động điều hòa có biên độ tăng mũ theo thời gian.`,
                pitfallToAvoid: tex`Viết nhầm biến độc lập thành $f(x)$ hoặc $f(s)$ thay vì $f(t)$.`
              }
            }
          ]
        },
        {
          id: 'tcc2-ch7-ex-lapode-2',
          difficulty: 'kho',
          title: 'Giải trọn vẹn bài toán Cauchy cho PTVP cấp 2 bằng Phép biến đổi Laplace',
          problemStatement: tex`Sử dụng phép biến đổi Laplace để giải bài toán Cauchy: $\begin{cases} y'' - 3y' + 2y = 4 e^{3t} \\ y(0) = 1,\;\; y'(0) = -1 \end{cases}$.`,
          problemLatex: tex`\begin{cases} y''(t) - 3y'(t) + 2y(t) = 4 e^{3t} \\ y(0) = 1,\quad y'(0) = -1 \end{cases}`,
          goalSummary: tex`Tác động toán tử $\mathcal{L}$ lên cả hai vế, nhúng trực tiếp $y(0)=1, y'(0)=-1$ vào công thức ảnh đạo hàm để rút đại số $Y(s)$, tách phân thức hữu tỉ bằng phương pháp che nghiệm Heaviside rồi lấy $\mathcal{L}^{-1}$ tìm thẳng $y(t)$.`,
          finalAnswerLatex: tex`y(t) = 5 e^t - 6 e^{2t} + 2 e^{3t}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Tác động toán tử Laplace L lên hai vế và áp dụng công thức ảnh của y\', y\'\' và 4e^(3t)',
              actionTag: 'Lấy biến đổi Laplace hai vế',
              latex: tex`\hlR{\big[s^2 Y(s) - s\,y(0) - y'(0)\big]} - 3\hlR{\big[s Y(s) - y(0)\big]} + 2\hlR{Y(s)} = \hlR{\frac{4}{s - 3}}`,
              transitionLabel: 'Đặt Y(s) = L{y(t)}, thay L{y\'\'}, L{y\'} (bọc ngoặc vuông!) và L{4e^(3t)} = 4/(s - 3)',
              explanation: tex`Đặt $Y(s) = \mathcal{L}\{y(t)\}$. Tác động $\mathcal{L}$ lên toàn bộ phương trình:
- $\mathcal{L}\{y''\} = s^2 Y(s) - s\,y(0) - y'(0)$.
- $-3\mathcal{L}\{y'\} = -3\big[s Y(s) - y(0)\big]$ (**cực kỳ cẩn thận bọc ngoặc vuông** để nhân $-3$ cho cả $-y(0)$!).
- $+2\mathcal{L}\{y\} = 2Y(s)$, và vế phải $\mathcal{L}\{4e^{3t}\} = \frac{4}{s - 3}$ (với $s > 3$).`,
              narrationText: 'Bước một, đặt Y lớn s là ảnh La-pla-xơ của y t và tác động toán tử L lên cả hai vế. Nhớ bọc ngoặc vuông thật kỹ quanh ảnh của y phẩy khi nhân với âm 3, đồng thời biến đổi vế phải 4 e mũ 3 t thành 4 phần s trừ 3.',
              durationMs: 4700,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch7-laplace-transform-ode',
                  role: 'primary',
                  whyUsed: 'Công thức biến đổi Laplace của đạo hàm cấp 1, cấp 2 và hàm mũ e^(at).',
                  mappings: [
                    { symbolLatex: tex`\mathcal{L}\{y''\}`, expressionLatex: tex`s^2 Y(s) - s y(0) - y'(0)`, note: 'Ảnh đạo hàm cấp 2' },
                    { symbolLatex: tex`\mathcal{L}\{y'\}`, expressionLatex: tex`s Y(s) - y(0)`, note: 'Ảnh đạo hàm cấp 1' },
                    { symbolLatex: tex`\mathcal{L}\{4e^{3t}\}`, expressionLatex: tex`\frac{4}{s - 3}`, note: 'a = 3' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Chỉ sau 1 dòng, toàn bộ dấu đạo hàm vi phân đã biến mất sạch sẽ, chỉ còn phép cộng trừ nhân chia đại số theo chữ $Y(s)$!`,
                whyThisStep: tex`Điều kiện đầu $y(0), y'(0)$ được nạp thẳng ngay từ bước đầu tiên nên cuối bài không phải tìm $C_1, C_2$ nữa!`,
                pitfallToAvoid: tex`Quên ngoặc vuông sau số $-3$: viết sai $-3 s Y(s) - y(0)$ thay vì $-3[s Y(s) - y(0)] = -3s Y(s) + 3y(0)$!`
              }
            },
            {
              stepIndex: 2,
              title: 'Thay số y(0) = 1, y\'(0) = -1 và nhóm nhân tử chung của Y(s)',
              actionTag: 'Thay y(0) = 1, y\'(0) = -1 & gom Y(s)',
              latex: tex`\big[s^2 Y(s) - s(\hlA{1}) - (\hlA{-1})\big] - 3\big[s Y(s) - \hlA{1}\big] + 2 Y(s) = \frac{4}{s - 3} \iff \hlR{(s^2 - 3s + 2)Y(s)} \hlT{- s + 4} = \frac{4}{s - 3}`,
              transitionLabel: 'Phá ngoặc chú ý -(-1) = +1 và -3(-1) = +3 => gom 1 + 3 = +4',
              explanation: tex`Thay $y(0) = 1$ và $y'(0) = -1$ vào phương trình:
- Các hạng tử chứa $Y(s)$ nhóm lại thành $(s^2 - 3s + 2)Y(s)$ (chú ý $s^2 - 3s + 2$ chính là đa thức đặc trưng!).
- Các hạng tử không chứa $Y(s)$ ở vế trái: $-s(1) - (-1) - 3(-1) = -s + 1 + 3 = -s + 4$.`,
              narrationText: 'Bước hai, thay giá trị ban đầu y tại 0 bằng 1 và y phẩy tại 0 bằng âm 1 vào phương trình. Chú ý trừ của âm 1 là cộng 1 và âm 3 nhân âm 1 là cộng 3, cộng lại thành cộng 4. Gom nhân tử chung của Y s ta được s bình trừ 3 s cộng 2 tất cả nhân Y s, trừ s cộng 4 bằng 4 phần s trừ 3.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-mul',
                  role: 'prerequisite',
                  whyUsed: 'Phá ngoặc hai dấu âm nhân nhau: -(-1) = +1 và (-3)·(-1) = +3.',
                  mappings: [
                    { symbolLatex: tex`-(-1) - 3(-1)`, expressionLatex: tex`+1 + 3 = +4`, note: 'Cẩn thận 2 chỗ đổi dấu liên tiếp!' }
                  ]
                },
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Đặt nhân tử chung Y(s) ra khỏi ba hạng tử s^2 Y - 3s Y + 2Y.',
                  mappings: [
                    { symbolLatex: tex`s^2 - 3s + 2`, expressionLatex: tex`(s - 1)(s - 2)`, note: 'Trùng khít đa thức đặc trưng!' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`**Chốt kiểm tra tự động:** Đa thức đứng trước $Y(s)$ LUÔN LUÔN trùng khít với đa thức đặc trưng $a s^2 + b s + c$ của vế trái đề bài ($s^2 - 3s + 2$)!`,
                whyThisStep: tex`Tách rõ cụm chứa ẩn $Y(s)$ và cụm tự do $-s + 4$ để chuyển vế rút $Y(s)$.`,
                pitfallToAvoid: tex`Sai dấu khi thay $y'(0) = -1$ vào $-y'(0)$ (quên dấu trừ công thức nên viết thành $-1$ thay vì $+1$).`
              }
            },
            {
              stepIndex: 3,
              title: 'Chuyển (-s + 4) sang vế phải, quy đồng mẫu số và giải rút hàm ảnh Y(s)',
              actionTag: 'Quy đồng & rút phân thức Y(s)',
              latex: tex`(s - 1)(s - 2)Y(s) = \frac{4}{s - 3} + \hlM{(s - 4)} = \frac{4 + (s - 4)(s - 3)}{s - 3} = \frac{\hlT{s^2 - 7s + 16}}{s - 3} \implies \hlR{Y(s) = \frac{s^2 - 7s + 16}{(s - 1)(s - 2)(s - 3)}}`,
              transitionLabel: 'Chuyển -s + 4 sang phải thành +(s - 4), quy đồng với mẫu (s - 3) rồi chia cho (s - 1)(s - 2)',
              explanation: tex`Chuyển $-s + 4$ sang vế phải đổi dấu thành $+s - 4$, quy đồng lên mẫu $(s - 3)$: tử số là $4 + (s - 4)(s - 3) = 4 + (s^2 - 7s + 12) = s^2 - 7s + 16$. Phân tích $s^2 - 3s + 2 = (s - 1)(s - 2)$ rồi chia xuống mẫu, ta thu được tường minh hàm ảnh $Y(s) = \frac{s^2 - 7s + 16}{(s - 1)(s - 2)(s - 3)}$.`,
              narrationText: 'Bước ba, chuyển âm s cộng 4 sang vế phải thành dương s trừ 4 và quy đồng với mẫu số s trừ 3, tử số khai triển rút gọn thành s bình trừ 7 s cộng 16. Chia hai vế cho tích s trừ 1 nhân s trừ 2, ta tìm được trọn vẹn hàm ảnh Y s.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Quy đồng tổng của phân thức 4/(s - 3) với đa thức (s - 4).',
                  mappings: [
                    { symbolLatex: tex`4 + (s - 4)(s - 3)`, expressionLatex: tex`4 + s^2 - 7s + 12 = s^2 - 7s + 16`, note: '(-4)(-3) = +12, 4 + 12 = 16' }
                  ]
                },
                {
                  formulaId: 'pre-eq-quadratic-viet',
                  role: 'prerequisite',
                  whyUsed: 'Phân tích tam thức s^2 - 3s + 2 = (s - 1)(s - 2).',
                  mappings: [
                    { symbolLatex: tex`s^2 - 3s + 2`, expressionLatex: tex`(s - 1)(s - 2)`, note: 'Mẫu số có đủ 3 nghiệm đơn 1, 2, 3' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Nên quy đồng gộp thành MỘT phân thức duy nhất $\frac{P(s)}{(s-1)(s-2)(s-3)}$ rồi tách Heaviside một thể sẽ nhanh hơn tách lẻ hai cụm!`,
                whyThisStep: tex`Mẫu số đã phân tích sẵn thành 3 nhân tử bậc nhất đơn $(s-1)(s-2)(s-3)$ — quá lý tưởng để bấm che nghiệm Heaviside!`,
                pitfallToAvoid: tex`Nhân nhầm $(s - 4)(s - 3) = s^2 - 7s - 12$ (quên $(-4)(-3) = +12$).`
              }
            },
            {
              stepIndex: 4,
              title: 'Tách phân thức hữu tỉ Y(s) bằng quy tắc che nghiệm đơn Heaviside',
              actionTag: 'Che nghiệm Heaviside tìm A, B, D',
              latex: tex`Y(s) = \frac{A}{s - 1} + \frac{B}{s - 2} + \frac{D}{s - 3} \implies \hlR{A = \frac{10}{(-1)(-2)} = 5}, \;\; \hlR{B = \frac{6}{(1)(-1)} = -6}, \;\; \hlR{D = \frac{4}{(2)(1)} = 2}`,
              transitionLabel: 'Che lần lượt từng nhân tử ở mẫu rồi thay s = 1, s = 2, s = 3 vào phần còn lại',
              explanation: tex`Áp dụng quy tắc che nghiệm đơn Heaviside cho $Y(s) = \frac{s^2 - 7s + 16}{(s - 1)(s - 2)(s - 3)}$:
- Tại $s = 1$ (che $s - 1$): $A = \frac{1^2 - 7(1) + 16}{(1 - 2)(1 - 3)} = \frac{10}{(-1)(-2)} = \frac{10}{2} = 5$.
- Tại $s = 2$ (che $s - 2$): $B = \frac{2^2 - 7(2) + 16}{(2 - 1)(2 - 3)} = \frac{4 - 14 + 16}{(1)(-1)} = \frac{6}{-1} = -6$.
- Tại $s = 3$ (che $s - 3$): $D = \frac{3^2 - 7(3) + 16}{(3 - 1)(3 - 2)} = \frac{9 - 21 + 16}{(2)(1)} = \frac{4}{2} = 2$.
Chốt kiểm tra nhanh: $A + B + D = 5 + (-6) + 2 = 1$ (bằng đúng hệ số $1$ của $s^2$ trên tử số!).`,
              narrationText: 'Bước bốn, tách phân thức hữu tỉ bằng phương pháp che nghiệm đơn He-vi-sai: thay s bằng 1 tìm được A bằng 5; thay s bằng 2 tìm được B bằng âm 6; thay s bằng 3 tìm được D bằng 2. Kiểm tra nhanh tổng A cộng B cộng D bằng 5 trừ 6 cộng 2 đúng bằng 1 là hệ số của s bình trên tử!',
              durationMs: 5000,
              formulaRefs: [
                {
                  formulaId: 'pre-poly-partial-fractions',
                  role: 'prerequisite',
                  whyUsed: 'Phương pháp che nghiệm đơn Heaviside tách phân thức hữu tỉ có mẫu gồm các nhân tử bậc nhất phân biệt.',
                  mappings: [
                    { symbolLatex: tex`A \;(s = 1)`, expressionLatex: tex`\frac{10}{(-1)(-2)} = 5`, note: 'Che (s - 1), thay s = 1' },
                    { symbolLatex: tex`B \;(s = 2)`, expressionLatex: tex`\frac{6}{(1)(-1)} = -6`, note: 'Che (s - 2), thay s = 2' },
                    { symbolLatex: tex`D \;(s = 3)`, expressionLatex: tex`\frac{4}{(2)(1)} = 2`, note: 'Che (s - 3), thay s = 3' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`**Mẹo kiểm tra thần thánh chống sai tính nhẩm:** Với mẫu bậc 3 $(s-1)(s-2)(s-3)$, tổng các tử số tách ra $A + B + D$ LUÔN LUÔN bằng hệ số của $s^2$ trên tử gốc! Ở đây $5 - 6 + 2 = 1$ khớp với $1\cdot s^2$!`,
                whyThisStep: tex`Che nghiệm Heaviside giúp tìm $A, B, D$ trong 15 giây thay vì lập hệ 3 phương trình 3 ẩn mất 5 phút.`,
                pitfallToAvoid: tex`Quên dấu âm ở mẫu $(2 - 1)(2 - 3) = -1$ khi tính $B$ làm $B$ bị sai dấu thành $+6$!`
              }
            },
            {
              stepIndex: 5,
              title: 'Viết biểu thức tách hoàn chỉnh của Y(s) chuẩn bị tra bảng Laplace ngược',
              actionTag: 'Viết Y(s) dạng tổng 3 phân thức đơn giản',
              latex: tex`Y(s) = \hlR{\frac{5}{s - 1} - \frac{6}{s - 2} + \frac{2}{s - 3}}`,
              transitionLabel: 'Thay A = 5, B = -6, D = 2 vào dạng phân thức đơn giản',
              explanation: tex`Thay các hệ số vừa tìm được $A = 5,\; B = -6,\; D = 2$, hàm ảnh $Y(s)$ phân rã hoàn toàn thành ba phân thức cơ bản dạng $\frac{1}{s - a}$ có sẵn trực tiếp trong bảng biến đổi Laplace chuẩn.`,
              narrationText: 'Bước năm, lắp A bằng 5, B bằng âm 6 và D bằng 2 vào, ta viết được Y s dưới dạng tổng ba phân thức cơ bản: 5 phần s trừ 1, trừ 6 phần s trừ 2, cộng 2 phần s trừ 3.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-rational-fractions',
                  role: 'related',
                  whyUsed: 'Biểu diễn phân thức hữu tỉ thực sự (bậc tử 2 < bậc mẫu 3) thành tổng các phân thức đơn giản.',
                  mappings: [
                    { symbolLatex: tex`Y(s)`, expressionLatex: tex`\frac{5}{s-1} - \frac{6}{s-2} + \frac{2}{s-3}`, note: 'Ba phân thức chuẩn 1/(s - a)' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mỗi số hạng đều có dạng $\frac{k}{s - a} \xrightarrow{\mathcal{L}^{-1}} k e^{at}$.`,
                whyThisStep: tex`Chuyển bài toán về phép tra bảng 1-đối-1 đơn giản nhất.`,
                pitfallToAvoid: tex`Nếu bậc tử $\ge$ bậc mẫu thì phải chia đa thức trước rồi mới được tách phân thức!`
              }
            },
            {
              stepIndex: 6,
              title: 'Lấy biến đổi Laplace ngược L⁻¹{Y(s)} để chốt nghiệm riêng y(t) và kiểm chứng',
              actionTag: 'Lấy L⁻¹ tìm nghiệm riêng y(t)',
              latex: tex`y(t) = \mathcal{L}^{-1}\{Y(s)\} = 5\,\mathcal{L}^{-1}\!\left\{\frac{1}{s - 1}\right\} - 6\,\mathcal{L}^{-1}\!\left\{\frac{1}{s - 2}\right\} + 2\,\mathcal{L}^{-1}\!\left\{\frac{1}{s - 3}\right\} = \hlR{5 e^t - 6 e^{2t} + 2 e^{3t}}`,
              transitionLabel: 'Áp dụng L⁻¹{1/(s - a)} = e^(at) cho a = 1, a = 2, a = 3',
              explanation: tex`Áp dụng công thức bảng chuẩn $\mathcal{L}^{-1}\left\{\frac{1}{s - a}\right\} = e^{at}$, ta thu được ngay nghiệm riêng duy nhất của bài toán Cauchy: $y(t) = 5e^t - 6e^{2t} + 2e^{3t}$!
**Kiểm chứng tức thì:**
- $y(0) = 5(1) - 6(1) + 2(1) = \mathbf{1}$ (khớp $y(0) = 1$!).
- $y'(0) = 5(1) - 12(1) + 6(1) = \mathbf{-1}$ (khớp $y'(0) = -1$!).
- $y'' - 3y' + 2y = 2(9 - 9 + 2)e^{3t} = \mathbf{4e^{3t}}$ (khớp 100% phương trình!).`,
              narrationText: 'Bước sáu, áp dụng công thức La-pla-xơ ngược của 1 phần s trừ a bằng e mũ a t cho cả ba số hạng, ta thu được ngay nghiệm riêng duy nhất y t bằng 5 e mũ t trừ 6 e mũ 2 t cộng 2 e mũ 3 t. Thử lại tại t bằng 0 thấy y tại 0 bằng 5 trừ 6 cộng 2 bằng 1 và y phẩy tại 0 bằng 5 trừ 12 cộng 6 bằng âm 1, khớp tuyệt đối 100 phần trăm!',
              durationMs: 4900,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch7-laplace-transform-ode',
                  role: 'primary',
                  whyUsed: 'Biến đổi Laplace ngược L^(-1){1 / (s - a)} = e^(at) hoàn tất nghiệm bài toán Cauchy.',
                  mappings: [
                    { symbolLatex: tex`\frac{5}{s - 1}`, expressionLatex: tex`5 e^{t}`, note: 'a = 1' },
                    { symbolLatex: tex`-\frac{6}{s - 2}`, expressionLatex: tex`-6 e^{2t}`, note: 'a = 2' },
                    { symbolLatex: tex`\frac{2}{s - 3}`, expressionLatex: tex`2 e^{3t}`, note: 'a = 3 (nhánh nghiệm riêng không thuần nhất!)' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Thử lại $y(0) = 5 - 6 + 2 = 1$ và $y'(0) = 5 - 12 + 6 = -1$ chỉ mất 3 giây và đảm bảo không thể có bất kỳ sai sót số học nào lọt qua được!`,
                whyThisStep: tex`Thấy rõ sức mạnh của Laplace: ra thẳng một phát cả phần thuần nhất ($5e^t - 6e^{2t}$) lẫn phần không thuần nhất ($+2e^{3t}$) đã gắn sẵn hằng số cụ thể!`,
                pitfallToAvoid: tex`Đổi nhầm dấu mũ $\frac{1}{s - 2} \to e^{-2t}$ thay vì $e^{+2t}$.`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc2-ch7-q7-1',
          question: tex`Cho hàm $y(t)$ thỏa mãn $y(0) = 2$ và $y'(0) = -5$, đặt $Y(s) = \mathcal{L}\{y(t)\}$. Biểu thức biến đổi Laplace $\mathcal{L}\{y''(t)\}$ của đạo hàm cấp 2 là:`,
          options: [
            tex`$s^2 Y(s) - 2s + 5$`,
            tex`$s^2 Y(s) - 2s - 5$`,
            tex`$s^2 Y(s) + 5s - 2$`,
            tex`$s^2 Y(s) + 2s - 5$`
          ],
          correctIndex: 0,
          explanation: tex`Theo công thức chuẩn $\mathcal{L}\{y''(t)\} = s^2 Y(s) - s\,y(0) - y'(0)$. Thay $y(0) = 2$ và $y'(0) = -5$ vào ta được $s^2 Y(s) - s(2) - (-5) = s^2 Y(s) - 2s + 5$.`
        },
        {
          id: 'tcc2-ch7-q7-2',
          question: tex`Biến đổi Laplace ngược $\mathcal{L}^{-1}\!\left\{\frac{6}{(s + 2)^4}\right\}$ bằng hàm gốc nào dưới đây (với $t \ge 0$)?`,
          options: [
            tex`$t^4 e^{-2t}$`,
            tex`$6 t^3 e^{2t}$`,
            tex`$t^3 e^{-2t}$`,
            tex`$t^3 e^{2t}$`
          ],
          correctIndex: 2,
          explanation: tex`Áp dụng công thức $\mathcal{L}\{e^{at} t^n\} = \frac{n!}{(s - a)^{n+1}}$: ở đây mũ dưới mẫu là $n + 1 = 4 \implies n = 3$, mà $3! = 6$ vừa khít với số $6$ trên tử! Đồng thời $s + 2 = s - (-2) \implies a = -2$. Vậy hàm gốc là $t^3 e^{-2t}$.`
        }
      ]
    }
  ];

  if (typeof window !== 'undefined' && window.MathRegistry) {
    window.MathRegistry.registerFormulas(FORMULAS);
  }
})();
