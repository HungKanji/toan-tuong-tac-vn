(function () {
  'use strict';
  const tex = String.raw;

  const FORMULAS = [
    // =========================================================================
    // 1. TỔNG RIEMANN & CÔNG THỨC NEWTON-LEIBNIZ
    // =========================================================================
    {
      id: 'calc1-ch6-riemann-newton-leibniz',
      kind: 'main',
      courseId: 'calc1',
      chapterId: 'calc1-ch6-definite-improper-integrals',
      order: 1,
      universityTopic: 'Giải tích 1 — Tổng Riemann & Công thức Newton-Leibniz',
      title: 'Định nghĩa Tích phân Xác định qua Tổng Riemann & Công thức Newton-Leibniz',
      shortTitle: 'Tổng Riemann & Newton-Leibniz',
      level: 'co-ban',
      formulaLatex: tex`\int_a^b f(x)\,dx = \lim_{\max \Delta x_k \to 0} \sum_{k=1}^n f(\xi_k)\Delta x_k = \Big[F(x)\Big]_a^b = F(b) - F(a)`,
      conditionsLatex: tex`f(x) \text{ liên tục trên } [a, b]; \quad F'(x) = f(x),\; \forall x \in [a, b]`,
      plainLanguage: tex`Tích phân xác định $\int_a^b f(x)\,dx$ có hai gương mặt gắn kết kỳ diệu: về bản chất hình học, nó là giới hạn tổng diện tích đại số của $n$ dải hình chữ nhật siêu mảnh (**Tổng Riemann**); còn về cách tính thực hành, **Công thức Newton-Leibniz** cho phép tìm một nguyên hàm $F(x)$ bất kỳ rồi lấy giá trị tại cận trên trừ đi giá trị tại cận dưới $F(b) - F(a)$!`,
      miniExampleLatex: tex`\int_0^1 3x^2\,dx = \Big[x^3\Big]_0^1 = 1^3 - 0^3 = 1`,
      miniExampleNote: tex`Trong tích phân xác định không cần viết $+ C$ vì $(F(b) + C) - (F(a) + C) = F(b) - F(a)$ tự triệt tiêu hằng số $C$.`,
      variants: [
        {
          title: 'Công thức tính giới hạn dãy tổng hữu hạn bằng Tổng Riemann trên [0, 1]',
          latex: tex`\lim_{n \to \infty} \frac{1}{n}\sum_{k=1}^n f\left(\frac{k}{n}\right) = \lim_{n \to \infty} \frac{1}{n}\sum_{k=0}^{n-1} f\left(\frac{k}{n}\right) = \int_0^1 f(x)\,dx`,
          note: tex`Vũ khí số 1 cho câu điểm 9–10 phần Giới hạn dãy số: đưa $\frac{1}{n}$ ra ngoài tổng và biến tỷ số $\frac{k}{n}$ thành biến liên tục $x \in [0, 1]$!`
        },
        {
          title: 'Tính chất đảo cận, tách cận và phá dấu giá trị tuyệt đối',
          latex: tex`\int_a^a f(x)\,dx = 0, \quad \int_b^a f(x)\,dx = -\int_a^b f(x)\,dx, \quad \int_a^b f(x)\,dx = \int_a^c f(x)\,dx + \int_c^b f(x)\,dx`,
          note: tex`Khi dưới dấu tích phân có trị tuyệt đối $|g(x)|$, bắt buộc giải $g(x) = 0$ tìm nghiệm $c \in (a, b)$ để tách cận rồi mới bỏ dấu $| \cdot |$!`
        },
        {
          title: 'Định lý Giá trị Trung bình của Tích phân Xác định',
          latex: tex`f \text{ liên tục trên } [a, b] \implies \exists c \in [a, b]: \quad f(c) = \frac{1}{b - a}\int_a^b f(x)\,dx`,
          note: tex`Đại lượng $\bar{f} = \frac{1}{b - a}\int_a^b f(x)\,dx$ được gọi là giá trị trung bình của hàm $f(x)$ trên đoạn $[a, b]$.`
        }
      ],
      patternRecognition: [
        tex`Tính tích phân có hai cận số cụ thể $\int_a^b f(x)\,dx$ mà hàm $f(x)$ liên tục trên khắp đoạn $[a, b]$.`,
        tex`Tính giới hạn dãy số có tổng $n$ phân số dạng $\lim_{n\to\infty} \sum_{k=1}^n \frac{\dots}{n^2 + k^2}$ hoặc $\sum_{k=1}^n \frac{1}{n + k}$ (số số hạng tăng theo $n$, bậc mẫu vượt bậc tử đúng $1$ bậc đối với $n$).`,
        tex`Tích phân chứa hàm trị tuyệt đối $\int_a^b |f(x)|\,dx$ hoặc hàm cho bởi nhiều công thức ghép nối tại điểm $c$.`
      ],
      patternKeywords: [
        'tong Riemann',
        'cong thuc Newton-Leibniz',
        'tich phan xac dinh',
        'gioi han tong day so',
        '1/n sigma f(k/n)',
        'tach can tri tuyet doi'
      ],
      examTips: [
        tex`Mẹo nhận diện nhanh bài giới hạn dãy dùng Tổng Riemann: Hễ thấy tổng có $n$ số hạng thay đổi dạng $\sum_{k=1}^n (\dots)$, hãy đặt lũy thừa cao nhất của $n$ ra làm sao cho bên ngoài xuất hiện đúng $\frac{1}{n}$, còn bên trong mọi chỗ có $k$ và $n$ đều gom sạch về tỷ số $\frac{k}{n}$!`,
        tex`Trước khi áp dụng thẳng $F(b) - F(a)$, hãy liếc nhanh xem hàm $f(x)$ có bị mất xác định tại điểm nào nằm giữa $[a, b]$ không! Ví dụ $\int_{-1}^1 \frac{dx}{x^2}$ bị đứt tại $x = 0 \in [-1, 1]$ (là tích phân suy rộng phân kỳ!), nếu thay bừa $\left[-\frac{1}{x}\right]_{-1}^1 = -2$ sẽ nhận $0$ điểm tròn trĩnh vì hàm dương mà tích phân ra âm!`,
        tex`Khi thế cận dưới $F(a)$, LUÔN đóng mở ngoặc tròn $F(b) - \big(F(a)\big)$ để không bị sai dấu trừ khi $F(a)$ gồm nhiều số hạng hoặc mang dấu âm.`
      ],
      classicMistakes: [
        tex`Thế ngược thứ tự cận: lấy $F(a) - F(b)$ thay vì $F(b) - F(a)$ (cận trên luôn trừ cận dưới!).`,
        tex`Cho rằng tại cận $x = 0$ thì mọi nguyên hàm $F(0)$ đều bằng $0$! Cực kỳ nguy hiểm vì $e^0 = 1$, $\cos 0 = 1$, $\ln(0 + 2) = \ln 2 \neq 0$!`,
        tex`Bỏ bừa dấu trị tuyệt đối $\int_0^3 |x - 1|\,dx = \left|\int_0^3 (x - 1)\,dx\right|$ — hoàn toàn SAI vì $x - 1$ đổi dấu tại $x = 1 \in (0, 3)$, phải tách thành $\int_0^1 (1 - x)\,dx + \int_1^3 (x - 1)\,dx$!`
      ],
      prerequisiteIds: [
        'pre-int-basic-table',
        'pre-lim-infinity-rules',
        'pre-alg-abs-value',
        'pre-trig-special-angles',
        'pre-arith-sign-add'
      ],
      relatedFormulaIds: [
        'calc1-ch5-differential-table',
        'calc1-ch6-sub-ibp-definite',
        'calc1-ch6-improper-type2'
      ],
      workedExamples: [
        {
          id: 'calc1-ch6-ex1-riemann-sum',
          difficulty: 'trung-binh',
          title: 'Tính giới hạn tổng dãy số vô hạn bằng Tổng tích phân Riemann',
          problemStatement: tex`Tính giới hạn dãy số $L = \lim_{n \to \infty} \left(\frac{n}{n^2 + 1^2} + \frac{n}{n^2 + 2^2} + \cdots + \frac{n}{n^2 + n^2}\right)$.`,
          problemLatex: tex`L = \lim_{n \to \infty} \sum_{k=1}^n \frac{n}{n^2 + k^2}`,
          goalSummary: tex`Biến đổi tổng hữu hạn về dạng chuẩn Tổng Riemann $\frac{1}{n}\sum_{k=1}^n f\left(\frac{k}{n}\right)$, chuyển sang tích phân xác định trên $[0, 1]$ rồi tính bằng công thức Newton-Leibniz.`,
          finalAnswerLatex: tex`L = \frac{\pi}{4}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Viết tổng đã cho dưới ký hiệu tổng Sigma gọn gàng',
              actionTag: 'Viết ký hiệu Sigma',
              latex: tex`L = \lim_{n \to \infty} \sum_{k=1}^n \frac{\hlT{n}}{\hlT{n^2 + k^2}}`,
              transitionLabel: 'Đề bài xuất phát (k chạy từ 1 đến n)',
              explanation: tex`Các số hạng có cấu trúc chung $\frac{n}{n^2 + k^2}$ khi chỉ số $k$ chạy lần lượt từ $1, 2, \dots, n$ (tổng có $n$ số hạng thay đổi theo $n$).`,
              narrationText: 'Đầu tiên, ta viết gọn tổng của n phân số dưới dạng ký hiệu xích-ma với k chạy từ 1 đến n của n chia cho n bình phương cộng k bình phương.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch6-riemann-newton-leibniz',
                  role: 'primary',
                  whyUsed: 'Nhận diện tổng có số lượng số hạng tăng vô hạn theo n để quy về Tổng Riemann.',
                  mappings: [
                    { symbolLatex: tex`k`, expressionLatex: tex`1, 2, \dots, n`, note: 'Chỉ số phân hoạch' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tổng có $n$ số hạng (không thể tách giới hạn từng số hạng vì $\lim$ của tổng vô hạn số hạng KHÔNG bằng tổng các $\lim$!).`,
                whyThisStep: tex`Gom về số hạng tổng quát theo $k$ và $n$ để dễ rút nhân tử $n^2$ ở mẫu.`,
                pitfallToAvoid: tex`Sai lầm chết người của người mất gốc: thấy mỗi số hạng $\frac{n}{n^2+k^2} \to 0$ liền kết luận cả tổng bằng $0$! Có tới $n$ số hạng cộng dồn nên tổng khác $0$!`
              }
            },
            {
              stepIndex: 2,
              title: 'Đặt n² làm nhân tử chung ở mẫu số để tạo tỷ số (k/n)',
              actionTag: 'Đặt nhân tử chung n²',
              latex: tex`L = \lim_{n \to \infty} \sum_{k=1}^n \frac{n}{\hlA{n^2}\left(1 + \hlR{\frac{k^2}{n^2}}\right)}`,
              transitionLabel: 'Rút n² ra khỏi mẫu (n² + k²)',
              explanation: tex`Đặt $n^2$ ra ngoài ngoặc ở mẫu số: $n^2 + k^2 = n^2\left(1 + \frac{k^2}{n^2}\right)$.`,
              narrationText: 'Để tạo ra tỷ số k trên n của tổng Riemann, ta đặt n bình phương ở dưới mẫu ra làm nhân tử chung, bên trong còn 1 cộng k bình chia n bình.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Đặt nhân tử chung n² ra ngoài tổng hai bình phương.',
                  mappings: [
                    { symbolLatex: tex`n^2 + k^2`, expressionLatex: tex`n^2\left(1 + \frac{k^2}{n^2}\right)`, note: 'Tạo cấu trúc k/n' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mục tiêu bất di bất dịch của Tổng Riemann là tạo ra hai mảnh ghép: $\frac{1}{n}$ và $\frac{k}{n}$.`,
                whyThisStep: tex`Chia cho $n^2$ vừa tạo ra $\left(\frac{k}{n}\right)^2$ vừa kết hợp với $n$ trên tử để dư ra đúng $\frac{1}{n}$!`,
                pitfallToAvoid: tex`Khi rút $n^2$ khỏi $n^2$, vị trí đầu tiên trong ngoặc còn lại số $1$ (đừng bỏ trống!).`
              }
            },
            {
              stepIndex: 3,
              title: 'Rút gọn n / n² thành 1/n và đưa ra trước dấu tổng Sigma',
              actionTag: 'Chuẩn hóa Tổng Riemann',
              latex: tex`L = \lim_{n \to \infty} \hlR{\frac{1}{n}} \sum_{k=1}^n \frac{1}{1 + \hlR{\left(\frac{k}{n}\right)^2}}`,
              transitionLabel: 'Rút gọn n/n² = 1/n và gom (k/n)²',
              explanation: tex`Rút gọn $\frac{n}{n^2} = \frac{1}{n}$ (hằng số đối với chỉ số chạy $k$ nên đưa ra trước $\sum$), đồng thời viết $\frac{k^2}{n^2} = \left(\frac{k}{n}\right)^2$.`,
              narrationText: 'Rút gọn n trên tử với n bình dưới mẫu được một trên n đưa ra trước dấu tổng, đồng thời viết k bình trên n bình thành k trên n tất cả bình phương.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch6-riemann-newton-leibniz',
                  role: 'primary',
                  whyUsed: 'Đưa biểu thức khớp 100% với dạng chuẩn (1/n) Σ f(k/n).',
                  mappings: [
                    { symbolLatex: tex`\Delta x_k`, expressionLatex: tex`\frac{1}{n}`, note: 'Độ rộng mỗi đoạn chia đều [0, 1]' },
                    { symbolLatex: tex`\xi_k`, expressionLatex: tex`\frac{k}{n}`, note: 'Điểm chọn trên đoạn con thứ k' },
                    { symbolLatex: tex`f(x)`, expressionLatex: tex`\frac{1}{1 + x^2}`, note: 'Hàm dưới dấu tích phân' }
                  ]
                },
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: 'Gộp thương hai bình phương k²/n² = (k/n)².',
                  mappings: [
                    { symbolLatex: tex`\frac{a^2}{b^2}`, expressionLatex: tex`\left(\frac{k}{n}\right)^2`, note: 'Thấy rõ biến x = k/n' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Bên ngoài có $\frac{1}{n}$, bên trong mọi $k$ và $n$ chỉ còn xuất hiện qua cụm $\frac{k}{n}$.`,
                whyThisStep: tex`Chỉ cần thay cụm $\frac{k}{n} \to x$ và $\frac{1}{n} \to dx$ là thấy ngay hàm $f(x) = \frac{1}{1 + x^2}$!`,
                pitfallToAvoid: tex`Nếu sau khi rút gọn mà bên ngoài là $\frac{1}{n^2}$ (thừa một chữ $n$ dưới mẫu) thì giới hạn sẽ bằng $0 \cdot \int_0^1 f(x)\,dx = 0$.`
              }
            },
            {
              stepIndex: 4,
              title: 'Chuyển giới hạn Tổng Riemann thành Tích phân xác định trên [0, 1]',
              actionTag: 'Chuyển sang tích phân',
              latex: tex`L = \hlR{\int_0^1 \frac{1}{1 + x^2}\,dx}`,
              transitionLabel: 'f(x) = 1/(1 + x²) liên tục trên [0, 1]',
              explanation: tex`Vì hàm $f(x) = \frac{1}{1 + x^2}$ liên tục trên đoạn $[0, 1]$, theo định nghĩa tích phân Riemann, giới hạn của tổng trên khi $n \to \infty$ chính bằng $\int_0^1 \frac{1}{1 + x^2}\,dx$.`,
              narrationText: 'Vì hàm một trên một cộng x bình phương liên tục trên đoạn từ 0 đến 1, giới hạn tổng Riemann này chuyển thành tích phân xác định từ 0 đến 1 của một trên một cộng x bình d x.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch6-riemann-newton-leibniz',
                  role: 'primary',
                  whyUsed: 'Áp dụng định lý giới hạn Tổng Riemann trên đoạn [0, 1].',
                  mappings: [
                    { symbolLatex: tex`[a, b]`, expressionLatex: tex`[0, 1]`, note: 'Do k/n chạy từ 1/n → 0 đến n/n = 1' },
                    { symbolLatex: tex`f(x)`, expressionLatex: tex`\frac{1}{1 + x^2}`, note: 'Hàm liên tục trên [0, 1]' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tại sao cận là từ $0$ đến $1$?`,
                whyThisStep: tex`Khi $k = 1 \implies \frac{1}{n} \to 0$ (cận dưới); khi $k = n \implies \frac{n}{n} = 1$ (cận trên)! Nếu tổng chạy tới $2n$ thì cận trên sẽ là $\frac{2n}{n} = 2$.`,
                pitfallToAvoid: tex`Trong bài tự luận nhớ ghi câu ngắn gọn: "Vì $f(x) = \frac{1}{1+x^2}$ liên tục trên $[0, 1]$ nên..." để đủ điều kiện khả tích.`
              }
            },
            {
              stepIndex: 5,
              title: 'Tìm nguyên hàm F(x) = arctan x và áp dụng công thức Newton-Leibniz',
              actionTag: 'Áp dụng Newton-Leibniz',
              latex: tex`L = \hlR{\Big[\arctan x\Big]_0^1} = \hlA{\arctan(1)} - \hlA{\arctan(0)}`,
              transitionLabel: 'Nguyên hàm của 1/(1+x²) là arctan x',
              explanation: tex`Một nguyên hàm của $\frac{1}{1 + x^2}$ là $F(x) = \arctan x$. Áp dụng công thức Newton-Leibniz: lấy giá trị tại cận trên $x = 1$ trừ giá trị tại cận dưới $x = 0$.`,
              narrationText: 'Nguyên hàm của một trên một cộng x bình phương là arctan x. Áp dụng công thức Newton Leibniz thế cận từ 0 đến 1, ta được arctan của 1 trừ đi arctan của 0.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch6-riemann-newton-leibniz',
                  role: 'primary',
                  whyUsed: 'Áp dụng công thức Newton-Leibniz F(b) - F(a).',
                  mappings: [
                    { symbolLatex: tex`F(x)`, expressionLatex: tex`\arctan x`, note: 'Nguyên hàm chuẩn' },
                    { symbolLatex: tex`F(b) - F(a)`, expressionLatex: tex`\arctan(1) - \arctan(0)`, note: 'Thế cận b = 1, a = 0' }
                  ]
                },
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Công thức nguyên hàm ∫ dx/(1 + x²) = arctan x + C.',
                  mappings: [
                    { symbolLatex: tex`a`, expressionLatex: tex`1`, note: '1² + x²' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Ký hiệu thế cận $\Big[F(x)\Big]_0^1$.`,
                whyThisStep: tex`Chuyển bài toán tích phân thành phép trừ hai giá trị lượng giác ngược cơ bản.`,
                pitfallToAvoid: tex`Không cộng $+ C$ ở tích phân xác định.`
              }
            },
            {
              stepIndex: 6,
              title: 'Tính giá trị lượng giác ngược tại hai cận và kết luận',
              actionTag: 'Tính giá trị góc đặc biệt',
              latex: tex`L = \hlA{\frac{\pi}{4}} - \hlA{0} = \hlR{\frac{\pi}{4}}`,
              transitionLabel: 'Vì tan(π/4) = 1 và tan(0) = 0',
              explanation: tex`Ta có $\arctan(1) = \frac{\pi}{4}$ radian và $\arctan(0) = 0$. Vậy giới hạn cần tìm bằng $\frac{\pi}{4}$.`,
              narrationText: 'Thay giá trị góc đặc biệt bằng đơn vị ra-đi-an: arctan của 1 bằng pi chia 4, arctan của 0 bằng 0. Vậy giới hạn của dãy tổng đã cho bằng pi chia 4.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-special-angles',
                  role: 'prerequisite',
                  whyUsed: 'Bảng giá trị lượng giác góc đặc biệt theo đơn vị radian.',
                  mappings: [
                    { symbolLatex: tex`\arctan(1)`, expressionLatex: tex`\frac{\pi}{4}`, note: 'Góc 45° đổi sang radian' },
                    { symbolLatex: tex`\arctan(0)`, expressionLatex: tex`0`, note: 'Góc 0 rad' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Trong Giải tích, mọi hàm lượng giác và lượng giác ngược LUÔN dùng đơn vị **radian**!`,
                whyThisStep: tex`Viết $\frac{\pi}{4}$ chứ tuyệt đối không viết $45^\circ$!`,
                pitfallToAvoid: tex`Nếu để máy tính Casio ở chế độ độ (D) thấy hiện số $45$ rồi ghi đáp án $L = 45$ hoặc $45^\circ$ là sai hoàn toàn!`
              }
            }
          ]
        },
        {
          id: 'calc1-ch6-ex2-abs-split',
          difficulty: 'de',
          title: 'Tích phân xác định chứa giá trị tuyệt đối: Tách cận tại nghiệm đổi dấu',
          problemStatement: tex`Tính tích phân xác định $I = \int_0^3 |x^2 - 2x|\,dx$.`,
          problemLatex: tex`I = \int_0^3 |x^2 - 2x|\,dx`,
          goalSummary: tex`Tìm nghiệm của $x^2 - 2x = 0$ thuộc $(0, 3)$ là $x = 2$, tách tích phân thành $\int_0^2 + \int_2^3$ để phá dấu trị tuyệt đối rồi áp dụng công thức Newton-Leibniz.`,
          finalAnswerLatex: tex`I = \frac{8}{3}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Tìm nghiệm của biểu thức bên trong dấu giá trị tuyệt đối trên đoạn [0, 3]',
              actionTag: 'Giải nghiệm đổi dấu',
              latex: tex`x^2 - 2x = 0 \iff x(x - 2) = 0 \iff \begin{bmatrix} x = 0 \in [0, 3] \\ \hlR{x = 2 \in (0, 3)} \end{bmatrix}`,
              transitionLabel: 'Đề bài xuất phát trên đoạn [0, 3]',
              explanation: tex`Giải $x^2 - 2x = 0$ được hai nghiệm $x = 0$ (trùng cận dưới) và $x = 2$ nằm lọt bên trong khoảng $(0, 3)$ — đây là điểm cắt đoạn $[0, 3]$ thành hai miền khác dấu.`,
              narrationText: 'Để phá dấu giá trị tuyệt đối, ta cho biểu thức bên trong x bình trừ 2 x bằng 0, tìm được nghiệm x bằng 0 và nghiệm x bằng 2 nằm bên trong khoảng từ 0 đến 3.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-eq-quadratic-viet',
                  role: 'prerequisite',
                  whyUsed: 'Giải phương trình bậc hai và xét dấu tam thức trên từng khoảng.',
                  mappings: [
                    { symbolLatex: tex`x_1,\; x_2`, expressionLatex: tex`0,\; 2`, note: 'Hai nghiệm của tam thức x² - 2x' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dấu giá trị tuyệt đối $|g(x)|$ nằm dưới dấu tích phân xác định.`,
                whyThisStep: tex`Bảng nguyên hàm KHÔNG có công thức nguyên hàm trực tiếp cho $|g(x)|$; bắt buộc phải khử dấu $| \cdot |$ trước khi lấy nguyên hàm!`,
                pitfallToAvoid: tex`Chỉ những nghiệm nằm **lọt bên trong** $(a, b)$ mới dùng để chẻ cận; nghiệm nằm ngoài $[a, b]$ thì bỏ qua.`
              }
            },
            {
              stepIndex: 2,
              title: 'Xét dấu x² - 2x trên hai đoạn con [0, 2] và [2, 3]',
              actionTag: 'Xét dấu tam thức',
              latex: tex`\begin{cases} x \in [0, 2] \implies x^2 - 2x \le 0 \implies |x^2 - 2x| = \hlR{2x - x^2} \\ x \in [2, 3] \implies x^2 - 2x \ge 0 \implies |x^2 - 2x| = \hlR{x^2 - 2x} \end{cases}`,
              transitionLabel: 'Quy tắc "Trong trái, ngoài cùng" (a = 1 > 0)',
              explanation: tex`Tam thức $x^2 - 2x$ có hệ số $a = 1 > 0$: trong khoảng hai nghiệm $(0, 2)$ mang dấu âm nên phá trị tuyệt đối phải đổi dấu thành $-(x^2 - 2x) = 2x - x^2$; ngoài khoảng nghiệm $(2, 3)$ mang dấu dương nên giữ nguyên $x^2 - 2x$.`,
              narrationText: 'Theo quy tắc trong trái ngoài cùng với hệ số a bằng 1 dương: trên đoạn từ 0 đến 2 biểu thức âm nên phá trị tuyệt đối thành 2 x trừ x bình; trên đoạn từ 2 đến 3 biểu thức dương nên giữ nguyên x bình trừ 2 x.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-abs-value',
                  role: 'prerequisite',
                  whyUsed: 'Định nghĩa giá trị tuyệt đối: |A| = -A khi A ≤ 0 và |A| = A khi A ≥ 0.',
                  mappings: [
                    { symbolLatex: tex`|A| \;(A \le 0)`, expressionLatex: tex`2x - x^2`, note: 'Trên đoạn [0, 2]' },
                    { symbolLatex: tex`|A| \;(A \ge 0)`, expressionLatex: tex`x^2 - 2x`, note: 'Trên đoạn [2, 3]' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Có thể thử nhanh một điểm đại diện: thay $x = 1 \in (0, 2)$ thấy $1^2 - 2(1) = -1 < 0$; thay $x = 2.5 \in (2, 3)$ thấy dương!`,
                whyThisStep: tex`Bảo đảm biểu thức dưới mỗi tích phân con đều không âm và là đa thức thuần túy.`,
                pitfallToAvoid: tex`Khi đổi dấu $-(x^2 - 2x)$, nhớ đổi cả hai hạng tử thành $-x^2 + 2x = 2x - x^2$.`
              }
            },
            {
              stepIndex: 3,
              title: 'Tách tích phân tại điểm c = 2 và khử dấu trị tuyệt đối',
              actionTag: 'Tách cận tại x = 2',
              latex: tex`I = \int_0^2 |x^2 - 2x|\,dx + \int_2^3 |x^2 - 2x|\,dx = \int_0^2 \hlR{(2x - x^2)}\,dx + \int_2^3 \hlR{(x^2 - 2x)}\,dx`,
              transitionLabel: 'Áp dụng tính chất cộng tính cận ∫₀³ = ∫₀² + ∫₂³',
              explanation: tex`Dùng tính chất chèn điểm $c = 2$ tách thành tổng hai tích phân trên $[0, 2]$ và $[2, 3]$, sau đó thay biểu thức đã phá trị tuyệt đối tương ứng vào từng đoạn.`,
              narrationText: 'Áp dụng tính chất tách cận tại điểm 2, ta viết I thành tích phân từ 0 đến 2 của 2 x trừ x bình, cộng với tích phân từ 2 đến 3 của x bình trừ 2 x.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch6-riemann-newton-leibniz',
                  role: 'primary',
                  whyUsed: 'Tính chất cộng tính đối với cận lấy tích phân: ∫_a^b = ∫_a^c + ∫_c^b.',
                  mappings: [
                    { symbolLatex: tex`[a, c] \cup [c, b]`, expressionLatex: tex`[0, 2] \cup [2, 3]`, note: 'Điểm chia c = 2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mọi dấu trị tuyệt đối đã biến mất, chỉ còn hai tích phân đa thức đơn giản.`,
                whyThisStep: tex`Giờ đã đủ điều kiện áp dụng trực tiếp bảng nguyên hàm và Newton-Leibniz.`,
                pitfallToAvoid: tex`Kiểm tra khớp nối cận: cận trên của tích phân trước ($2$) phải bằng cận dưới của tích phân sau ($2$).`
              }
            },
            {
              stepIndex: 4,
              title: 'Tìm nguyên hàm và gắn vạch thế cận Newton-Leibniz cho từng đoạn',
              actionTag: 'Lấy nguyên hàm & Gắn cận',
              latex: tex`I = \hlR{\left[x^2 - \frac{x^3}{3}\right]_0^2} + \hlR{\left[\frac{x^3}{3} - x^2\right]_2^3}`,
              transitionLabel: 'Nguyên hàm của 2x là x², của x² là x³/3',
              explanation: tex`Nguyên hàm của $2x - x^2$ là $x^2 - \frac{x^3}{3}$ (cận từ $0$ đến $2$); nguyên hàm của $x^2 - 2x$ là $\frac{x^3}{3} - x^2$ (cận từ $2$ đến $3$).`,
              narrationText: 'Tìm nguyên hàm cho từng tích phân: đoạn thứ nhất là x bình trừ x mũ 3 chia 3 thế cận từ 0 đến 2; đoạn thứ hai là x mũ 3 chia 3 trừ x bình thế cận từ 2 đến 3.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch6-riemann-newton-leibniz',
                  role: 'primary',
                  whyUsed: 'Áp dụng công thức Newton-Leibniz trên từng đoạn con.',
                  mappings: [
                    { symbolLatex: tex`F_1(x)`, expressionLatex: tex`x^2 - \frac{x^3}{3}`, note: 'Nguyên hàm trên [0, 2]' },
                    { symbolLatex: tex`F_2(x)`, expressionLatex: tex`\frac{x^3}{3} - x^2`, note: 'Nguyên hàm trên [2, 3]' }
                  ]
                },
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Nguyên hàm lũy thừa ∫ 2x dx = x² và ∫ x² dx = x³/3.',
                  mappings: [
                    { symbolLatex: tex`\int 2x\,dx`, expressionLatex: tex`x^2`, note: '2 · x²/2 = x²' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hai nguyên hàm $F_1(x)$ và $F_2(x)$ chỉ trái dấu nhau ($F_1(x) = -F_2(x)$).`,
                whyThisStep: tex`Chuẩn bị thay số cận trên trừ cận dưới cho từng ngoặc vuông.`,
                pitfallToAvoid: tex`Đừng rút gọn $2$ số $2$ của hai vạch cận với nhau — phải thay số cụ thể vào từng ngoặc vuông!`
              }
            },
            {
              stepIndex: 5,
              title: 'Thay cận trên trừ cận dưới vào cả hai biểu thức (Bọc ngoặc đầy đủ!)',
              actionTag: 'Thế số cận trên & dưới',
              latex: tex`I = \left[\left(\hlA{2^2 - \frac{2^3}{3}}\right) - (\hlA{0})\right] + \left[\left(\hlA{\frac{3^3}{3} - 3^2}\right) - \left(\hlM{\frac{2^3}{3} - 2^2}\right)\right]`,
              transitionLabel: 'Thay x = 2, x = 0 và x = 3, x = 2',
              explanation: tex`Ở đoạn 1: tại $x = 2$ là $4 - \frac{8}{3}$, tại $x = 0$ bằng $0$. Ở đoạn 2: tại $x = 3$ là $\frac{27}{3} - 9 = 9 - 9 = 0$, trừ đi tại $x = 2$ là $\left(\frac{8}{3} - 4\right)$.`,
              narrationText: 'Thế số cẩn thận kèm dấu ngoặc tròn: đoạn đầu là 4 trừ 8 phần 3 trừ đi 0; đoạn sau là tại cận 3 được 27 phần 3 trừ 9, trừ đi mở ngoặc tại cận 2 là 8 phần 3 trừ 4.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch6-riemann-newton-leibniz',
                  role: 'primary',
                  whyUsed: 'Thực hiện phép trừ F(b) - F(a) trên từng đoạn.',
                  mappings: [
                    { symbolLatex: tex`F_1(2) - F_1(0)`, expressionLatex: tex`\left(4 - \frac{8}{3}\right) - 0`, note: 'Giá trị đoạn [0, 2]' },
                    { symbolLatex: tex`F_2(3) - F_2(2)`, expressionLatex: tex`(9 - 9) - \left(\frac{8}{3} - 4\right)`, note: 'Giá trị đoạn [2, 3]' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Ngoặc tròn bọc quanh $\left(\frac{2^3}{3} - 2^2\right)$ đứng ngay sau dấu trừ!`,
                whyThisStep: tex`Bảo vệ khỏi lỗi sai dấu kinh điển khi trừ cận dưới gồm hai số hạng.`,
                pitfallToAvoid: tex`Nếu không mở ngoặc mà viết $-\frac{8}{3} - 4$ thì kết quả sẽ ra âm vô lý ngay lập tức!`
              }
            },
            {
              stepIndex: 6,
              title: 'Quy đồng phân số và cộng hai giá trị dương',
              actionTag: 'Tính toán kết quả',
              latex: tex`I = \left(4 - \frac{8}{3}\right) + \left[0 - \left(-\frac{4}{3}\right)\right] = \hlR{\frac{4}{3}} + \hlR{\frac{4}{3}} = \hlR{\frac{8}{3}}`,
              transitionLabel: '4 - 8/3 = 4/3 và -(8/3 - 4) = +4/3',
              explanation: tex`Ta có $4 - \frac{8}{3} = \frac{12 - 8}{3} = \frac{4}{3} > 0$, và $-\left(\frac{8}{3} - 4\right) = -\left(-\frac{4}{3}\right) = \frac{4}{3} > 0$. Cộng lại được $I = \frac{8}{3}$.`,
              narrationText: 'Tính giá trị từng đoạn: 4 trừ 8 phần 3 bằng 4 phần 3 dương; đoạn sau trừ của âm 4 phần 3 cũng bằng cộng 4 phần 3 dương. Cộng hai đoạn lại ta thu được đáp số bằng 8 phần 3.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Quy đồng mẫu số 3 để cộng trừ phân số.',
                  mappings: [
                    { symbolLatex: tex`4 - \frac{8}{3}`, expressionLatex: tex`\frac{12 - 8}{3} = \frac{4}{3}`, note: 'Mẫu chung bằng 3' }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Trừ đi một số âm bằng cộng số dương: -(-4/3) = +4/3.',
                  mappings: [
                    { symbolLatex: tex`-(-a)`, expressionLatex: tex`+\frac{4}{3}`, note: 'Đổi thành dấu cộng' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mỗi tích phân con của hàm $|f(x)| \ge 0$ trên cận tăng $a < b$ BẮT BUỘC phải ra một số $\ge 0$!`,
                whyThisStep: tex`Thấy cả hai đoạn đều ra $+\frac{4}{3} > 0$ là dấu hiệu kiểm tra tự động cho biết ta đã xét dấu phá trị tuyệt đối hoàn toàn chuẩn xác!`,
                pitfallToAvoid: tex`Nếu không tách cận mà tính thẳng $\int_0^3 (x^2 - 2x)\,dx = \left[\frac{x^3}{3} - x^2\right]_0^3 = 0$, hai phần diện tích âm dương sẽ tự triệt tiêu mất sạch!`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'calc1-ch6-q1-riemann',
          question: tex`Giới hạn tổng dãy số $L = \lim_{n \to \infty} \frac{1}{n}\sum_{k=1}^n \sqrt{1 + \frac{k}{n}}$ bằng tích phân xác định nào sau đây?`,
          options: [
            tex`\int_0^1 \sqrt{1 + x}\,dx`,
            tex`\int_1^2 \sqrt{1 + x}\,dx`,
            tex`\int_0^1 \sqrt{x}\,dx`,
            tex`\int_0^\infty \sqrt{1 + x}\,dx`
          ],
          correctIndex: 0,
          explanation: tex`Biểu thức có dạng chuẩn Tổng Riemann $\frac{1}{n}\sum_{k=1}^n f\left(\frac{k}{n}\right)$ trên đoạn $[0, 1]$ với $f(x) = \sqrt{1 + x}$, nên giới hạn bằng $\int_0^1 \sqrt{1 + x}\,dx$ (hoặc đổi biến $u = 1 + x$ thì bằng $\int_1^2 \sqrt{u}\,du$).`
        },
        {
          id: 'calc1-ch6-q2-nl-zero',
          question: tex`Giá trị của tích phân xác định $I = \int_0^{\ln 2} e^{2x}\,dx$ bằng bao nhiêu?`,
          options: [
            tex`2`,
            tex`\frac{3}{2}`,
            tex`4`,
            tex`3`
          ],
          correctIndex: 1,
          explanation: tex`Ta có $I = \left[\frac{1}{2}e^{2x}\right]_0^{\ln 2} = \frac{1}{2}\left(e^{2\ln 2} - e^0\right) = \frac{1}{2}\left((e^{\ln 2})^2 - 1\right) = \frac{1}{2}(4 - 1) = \frac{3}{2}$. Đặc biệt chú ý tại cận dưới $x = 0$ thì $e^0 = 1 \neq 0$!`
        }
      ]
    },

    // =========================================================================
    // 2. ĐỔI BIẾN (NHỚ ĐỔI CẬN!), TỪNG PHẦN XÁC ĐỊNH, CẬN ĐỐI XỨNG & TUẦN HOÀN
    // =========================================================================
    {
      id: 'calc1-ch6-sub-ibp-definite',
      kind: 'main',
      courseId: 'calc1',
      chapterId: 'calc1-ch6-definite-improper-integrals',
      order: 2,
      universityTopic: 'Giải tích 1 — Đổi biến, Từng phần xác định & Tích phân hàm đối xứng / tuần hoàn',
      title: 'Đổi biến (Nhớ Đổi cận!), Từng phần Xác định, Cận đối xứng [-a, a] & Hàm tuần hoàn',
      shortTitle: 'Đổi biến đổi cận, Từng phần & Đối xứng',
      level: 'trung-binh',
      formulaLatex: tex`\int_a^b f(\varphi(x))\varphi'(x)\,dx = \int_{\varphi(a)}^{\varphi(b)} f(t)\,dt, \qquad \int_a^b u\,dv = \Big[u\cdot v\Big]_a^b - \int_a^b v\,du`,
      conditionsLatex: tex`\varphi \in C^1([a, b]); \quad f \text{ liên tục}; \quad u, v \in C^1([a, b])`,
      plainLanguage: tex`Trong tích phân xác định, câu thần chú sống còn là **"Đổi biến thì PHẢI đổi cận!"** — và cái lợi cực lớn là sau khi đã đổi cận sang $t$, bạn tính thẳng ra con số cuối cùng luôn mà KHÔNG CẦN trả biến ngược lại về $x$! Đặc biệt, khi gặp đoạn cận đối xứng $[-a, a]$, chỉ cần phát hiện hàm lẻ là kết luận ngay tích phân bằng $0$ trong 1 giây!`,
      miniExampleLatex: tex`\int_{-2}^{2} x^3 \cos^4 x \sqrt{4 - x^2}\,dx = 0 \quad \big(\text{vì hàm dưới tích phân là hàm lẻ trên } [-2, 2]\big)`,
      miniExampleNote: tex`Biểu thức trông cực kỳ khủng khiếp nhưng vì $(-x)^3 = -x^3$ còn hai thừa số sau là hàm chẵn nên tích là hàm lẻ trên đoạn đối xứng $[-2, 2] \implies$ kết quả bằng $0$ ngay lập tức!`,
      variants: [
        {
          title: 'Tính chất Vàng trên đoạn cận đối xứng [-a, a] (Hàm Chẵn & Hàm Lẻ)',
          latex: tex`f(-x) = -f(x) \text{ (lẻ)} \implies \int_{-a}^a f(x)\,dx = 0; \qquad f(-x) = f(x) \text{ (chẵn)} \implies \int_{-a}^a f(x)\,dx = 2\int_0^a f(x)\,dx`,
          note: tex`Nếu biểu thức gồm tổng của một phần chẵn và một phần lẻ trên $[-a, a]$, hãy tách làm đôi: phần lẻ gạch bỏ về $0$, phần chẵn gấp đôi tích phân từ $0$ đến $a$!`
        },
        {
          title: 'Mẹo đổi biến đối xứng x = a + b - t (Đẳng thức King\'s Property)',
          latex: tex`\int_a^b f(x)\,dx = \int_a^b f(a + b - x)\,dx; \qquad \int_{-a}^a \frac{g(x)}{1 + k^x}\,dx = \int_0^a g(x)\,dx \quad \big(\text{khi } g \text{ chẵn, } k > 0\big)`,
          note: tex`Phép thế $t = a + b - x$ giúp giải hàng loạt câu tích phân vận dụng cao như $\int_0^{\pi/2} \frac{\sin^n x}{\sin^n x + \cos^n x}\,dx = \frac{\pi}{4}$ hoặc khử $1 + 2^x$ dưới mẫu trên $[-a, a]$!`
        },
        {
          title: 'Tích phân của Hàm tuần hoàn chu kỳ T > 0',
          latex: tex`f(x + T) = f(x),\; \forall x \implies \int_a^{a + T} f(x)\,dx = \int_0^T f(x)\,dx \quad \text{và} \quad \int_0^{nT} f(x)\,dx = n\int_0^T f(x)\,dx \; (n \in \mathbb{Z})`,
          note: tex`Tích phân trên mọi đoạn có độ dài đúng bằng một chu kỳ $T$ luôn không đổi dù điểm xuất phát $a$ nằm ở đâu.`
        }
      ],
      patternRecognition: [
        tex`Cận dưới và cận trên là hai số đối nhau $[-a, a]$ (ví dụ $[-1, 1]$, $[-\frac{\pi}{2}, \frac{\pi}{2}]$): PHẢI kiểm tra tính chẵn – lẻ của hàm trước tiên!`,
        tex`Đổi biến trong tích phân xác định: luôn kẻ bảng nhỏ 2 dòng đổi cận $x = a \mapsto t = \varphi(a)$ và $x = b \mapsto t = \varphi(b)$.`,
        tex`Tích phân trên đoạn rất rộng $[0, 100\pi]$ của các hàm tuần hoàn như $|\sin x|$, $\cos^2 x$: dùng chu kỳ $T = \pi$ để rút về $100\int_0^\pi$.`
      ],
      patternKeywords: [
        'doi bien doi can',
        'tich phan tung phan xac dinh',
        'can doi xung -a den a',
        'tich phan ham chan ham le',
        'tich phan ham tuan hoan',
        'x = a + b - t'
      ],
      examTips: [
        tex`Khi đổi biến, nếu cận mới bị đảo chiều (ví dụ $x = 0 \mapsto t = 1$ và $x = 1 \mapsto t = 0$, đồng thời $dx = -dt$), hãy dùng chính dấu trừ của $-dt$ để **đảo lại cận từ $0$ đến $1$** ($\int_1^0 (-f(t))\,dt = +\int_0^1 f(t)\,dt$) cho thuận mắt và không sai dấu!`,
        tex`Trong tích phân từng phần xác định $\int_a^b u\,dv = \Big[uv\Big]_a^b - \int_a^b v\,du$, hãy thay số tính gọn cụm đầu $\Big[uv\Big]_a^b$ ra một hằng số ngay lập tức để đỡ phải chép theo qua nhiều dòng!`,
        tex`Gặp bài $\int_{-a}^a \frac{x^2}{1 + e^x}\,dx$: hàm $\frac{x^2}{1+e^x}$ không chẵn cũng không lẻ vì vướng $e^x$, nhưng chỉ cần đặt $x = -t$, cộng hai tích phân $2I = \int_{-a}^a x^2\left(\frac{1}{1+e^x} + \frac{1}{1+e^{-x}}\right)dx = \int_{-a}^a x^2 \cdot 1\,dx$ là bay sạch hàm mũ!`
      ],
      classicMistakes: [
        tex`Đổi biến từ $x$ sang $t$ nhưng GIỮ NGUYÊN hai con số cận cũ của $x$ để thế vào nguyên hàm theo $t$ — lỗi sai bị trừ sạch điểm phổ biến số 1 ở Chương 6!`,
        tex`Quên thế cận cho phần $u\cdot v$ trong công thức từng phần xác định: viết sai $\int_a^b u\,dv = uv - \int_a^b v\,du$ (để nguyên $uv$ còn chứa chữ $x$ trong khi tích phân xác định phải ra một con số!).`,
        tex`Áp dụng tính chất hàm lẻ bằng $0$ cho đoạn cận KHÔNG đối xứng (ví dụ $\int_{-1}^2 x^3\,dx \neq 0$ vì $-1$ và $2$ không đối xứng qua $0$!).`
      ],
      prerequisiteIds: [
        'pre-int-basic-table',
        'pre-trig-special-angles',
        'pre-deriv-power-rad',
        'pre-deriv-exp-log',
        'pre-arith-sign-mul'
      ],
      relatedFormulaIds: [
        'calc1-ch6-riemann-newton-leibniz',
        'calc1-ch5-sub-type1',
        'calc1-ch5-ibp-liate-di'
      ],
      workedExamples: [
        {
          id: 'calc1-ch6-ex3-sub-bounds',
          difficulty: 'de',
          title: 'Đổi biến số nhớ đổi cận (Không cần trả lại biến gốc x!)',
          problemStatement: tex`Tính tích phân xác định $I = \int_0^{\sqrt{3}} x\sqrt{x^2 + 1}\,dx$.`,
          problemLatex: tex`I = \int_0^{\sqrt{3}} x\sqrt{x^2 + 1}\,dx`,
          goalSummary: tex`Đặt $t = \sqrt{x^2 + 1}$, bình phương lấy vi phân $t\,dt = x\,dx$, lập bảng đổi cận từ $x \in [0, \sqrt{3}]$ sang $t \in [1, 2]$ rồi tính trực tiếp theo $t$.`,
          finalAnswerLatex: tex`I = \frac{7}{3}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Đặt ẩn phụ t bằng căn bậc hai √(x² + 1)',
              actionTag: 'Đặt ẩn phụ',
              latex: tex`I = \int_0^{\sqrt{3}} \hlT{\sqrt{x^2 + 1}} \cdot \hlA{x\,dx} \implies \text{Đặt } \hlM{t = \sqrt{x^2 + 1}} \quad (t > 0)`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Bên ngoài căn $\sqrt{x^2 + 1}$ có sẵn thừa số $x\,dx$ (cùng bậc với đạo hàm của $x^2 + 1$), nên ta đặt $t = \sqrt{x^2 + 1}$ thay vì lượng giác hóa.`,
              narrationText: 'Quan sát thấy bên ngoài căn có sẵn x nhân d x, ta đặt ẩn phụ t bằng căn bậc hai của x bình phương cộng 1.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch6-sub-ibp-definite',
                  role: 'primary',
                  whyUsed: 'Chọn hàm đổi biến t = φ(x) = √(x² + 1) trên đoạn [0, √3].',
                  mappings: [
                    { symbolLatex: tex`\varphi(x)`, expressionLatex: tex`\sqrt{x^2 + 1}`, note: 'Khả vi liên tục trên [0, √3]' }
                  ]
                },
                {
                  formulaId: 'calc1-ch5-sub-type1',
                  role: 'related',
                  whyUsed: 'Kỹ thuật đặt cả căn bậc hai làm ẩn phụ t.',
                  mappings: [
                    { symbolLatex: tex`t`, expressionLatex: tex`\sqrt{x^2 + 1}`, note: 'Khử dấu căn' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Căn $\sqrt{x^2 + 1}$ đi kèm $x\,dx$ ở bên ngoài.`,
                whyThisStep: tex`Nếu không có chữ $x$ ở ngoài thì mới phải đặt $x = \tan u$; có chữ $x$ ở ngoài thì đặt $t = \sqrt{x^2+1}$ nhanh gấp 4 lần!`,
                pitfallToAvoid: tex`Đừng quên ngay sau khi đặt $t$ và tính $dt$ thì việc tiếp theo BẮT BUỘC là lập bảng đổi cận!`
              }
            },
            {
              stepIndex: 2,
              title: 'Bình phương hai vế và lấy vi phân rút x dx theo t dt',
              actionTag: 'Bình phương & Vi phân',
              latex: tex`t^2 = x^2 + 1 \implies \hlC{2}t\,dt = \hlC{2}x\,dx \iff \hlR{x\,dx = t\,dt}`,
              transitionLabel: 'Vi phân hai vế và chia 2',
              explanation: tex`Bình phương hai vế được $t^2 = x^2 + 1$. Lấy vi phân hai vế: $2t\,dt = 2x\,dx$, chia cả hai vế cho $2$ ta rút được $x\,dx = t\,dt$ cực gọn.`,
              narrationText: 'Bình phương hai vế được t bình bằng x bình cộng 1. Lấy vi phân hai vế ra 2 t d t bằng 2 x d x, rút gọn số 2 ở hai vế ta có x d x bằng t d t.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-power-rad',
                  role: 'prerequisite',
                  whyUsed: 'Đạo hàm (t²)\' = 2t và (x² + 1)\' = 2x.',
                  mappings: [
                    { symbolLatex: tex`d(t^2)`, expressionLatex: tex`2t\,dt`, note: 'Vế trái' },
                    { symbolLatex: tex`d(x^2 + 1)`, expressionLatex: tex`2x\,dx`, note: 'Vế phải' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Số $2$ ở cả hai vế tự triệt tiêu đẹp mắt.`,
                whyThisStep: tex`Ghép trọn cụm $x\,dx$ ở đề bài thành $t\,dt$.`,
                pitfallToAvoid: tex`Đừng quên nhân thêm chữ $t$ của $\sqrt{x^2+1}$ nữa: tổng cộng dưới dấu tích phân sẽ là $t \cdot (t\,dt) = t^2\,dt$!`
              }
            },
            {
              stepIndex: 3,
              title: 'Thực hiện ĐỔI CẬN từ biến x sang biến t',
              actionTag: 'Đổi cận tích phân',
              latex: tex`\begin{cases} x = \hlT{0} \implies t = \sqrt{0^2 + 1} = \hlR{1} \\ x = \hlT{\sqrt{3}} \implies t = \sqrt{(\sqrt{3})^2 + 1} = \sqrt{4} = \hlR{2} \end{cases}`,
              transitionLabel: 'Thay hai cận x = 0, x = √3 vào t = √(x² + 1)',
              explanation: tex`Tại cận dưới $x = 0$: $t = \sqrt{0 + 1} = 1$. Tại cận trên $x = \sqrt{3}$: $t = \sqrt{3 + 1} = \sqrt{4} = 2$. Vậy đoạn lấy tích phân chuyển từ $[0, \sqrt{3}]$ sang $[1, 2]$.`,
              narrationText: 'Bước sống còn của tích phân xác định là đổi cận: khi x bằng 0 thì t bằng căn của 0 cộng 1 bằng 1; khi x bằng căn 3 thì t bằng căn của 3 cộng 1 bằng 2.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch6-sub-ibp-definite',
                  role: 'primary',
                  whyUsed: 'Quy tắc đổi cận bắt buộc: a ↦ φ(a) và b ↦ φ(b).',
                  mappings: [
                    { symbolLatex: tex`\varphi(0)`, expressionLatex: tex`1`, note: 'Cận dưới mới theo t' },
                    { symbolLatex: tex`\varphi(\sqrt{3})`, expressionLatex: tex`2`, note: 'Cận trên mới theo t' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hai con số cận vô tỉ $[0, \sqrt{3}]$ biến thành hai số nguyên siêu đẹp $[1, 2]$!`,
                whyThisStep: tex`Trong 95% đề thi đại học, người ra đề cố tình chọn cận $\sqrt{3}, \sqrt{8}, \ln 2...$ sao cho sau khi đổi cận sang $t$ sẽ ra số nguyên cực chẵn! Thấy cận mới đẹp là biết mình đặt ẩn phụ đúng hướng 100%!`,
                pitfallToAvoid: tex`Thay $x = \sqrt{3}$ vào $x^2$ được $(\sqrt{3})^2 = 3$, cộng $1$ bằng $4$, nhớ lấy căn $\sqrt{4} = 2$ (đừng ghi nhầm cận trên $t = 4$!).`
              }
            },
            {
              stepIndex: 4,
              title: 'Viết tích phân mới hoàn toàn theo biến t và cận mới [1, 2]',
              actionTag: 'Thế biến & Cận mới',
              latex: tex`I = \int_{\hlA{1}}^{\hlA{2}} \hlA{t} \cdot \hlA{t\,dt} = \hlR{\int_1^2 t^2\,dt}`,
              transitionLabel: 'Thay cận [1, 2], √(x²+1) = t và x dx = t dt',
              explanation: tex`Thay đồng bộ cận mới từ $1$ đến $2$, căn thức bằng $t$ và $x\,dx = t\,dt$, ta thu được tích phân cực gọn $\int_1^2 t^2\,dt$.`,
              narrationText: 'Thay đồng bộ cận mới từ 1 đến 2 cùng các biểu thức theo t, tích phân rút gọn thành tích phân từ 1 đến 2 của t bình phương d t.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch6-sub-ibp-definite',
                  role: 'primary',
                  whyUsed: 'Chuyển hoàn toàn tích phân xác định sang biến mới t và cận mới.',
                  mappings: [
                    { symbolLatex: tex`\int_{\varphi(a)}^{\varphi(b)} f(t)\,dt`, expressionLatex: tex`\int_1^2 t^2\,dt`, note: 'Không còn phụ thuộc biến cũ x' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Từ dòng này trở đi, hãy quên hẳn chữ $x$ đi — không bao giờ cần quay lại $x$ nữa!`,
                whyThisStep: tex`Tích phân xác định là một con số thực không phụ thuộc tên biến tích phân.`,
                pitfallToAvoid: tex`Nhớ nhân $t \cdot t = t^2$ (một chữ $t$ từ cái căn, một chữ $t$ từ $x\,dx = t\,dt$).`
              }
            },
            {
              stepIndex: 5,
              title: 'Lấy nguyên hàm theo t và áp dụng công thức Newton-Leibniz',
              actionTag: 'Áp dụng Newton-Leibniz',
              latex: tex`I = \hlR{\left[\frac{t^3}{3}\right]_1^2} = \hlA{\frac{2^3}{3}} - \hlA{\frac{1^3}{3}}`,
              transitionLabel: 'Nguyên hàm của t² là t³/3',
              explanation: tex`Nguyên hàm của $t^2$ là $\frac{t^3}{3}$, thế cận trực tiếp tại $t = 2$ trừ tại $t = 1$.`,
              narrationText: 'Lấy nguyên hàm của t bình phương được t mũ 3 chia 3, thế cận trực tiếp từ 1 đến 2 ta có 2 mũ 3 chia 3 trừ đi 1 mũ 3 chia 3.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch6-riemann-newton-leibniz',
                  role: 'related',
                  whyUsed: 'Áp dụng công thức Newton-Leibniz trên đoạn [1, 2].',
                  mappings: [
                    { symbolLatex: tex`F(2) - F(1)`, expressionLatex: tex`\frac{2^3}{3} - \frac{1^3}{3}`, note: 'Thế thẳng cận của t' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Không mất công trả $t = \sqrt{x^2+1}$ về $x$.`,
                whyThisStep: tex`Tiết kiệm thời gian và tránh sai sót căn thức khi tính số.`,
                pitfallToAvoid: tex`Tính đúng $2^3 = 8$ (không phải $2 \times 3 = 6$!).`
              }
            },
            {
              stepIndex: 6,
              title: 'Trừ hai phân số cùng mẫu và chốt đáp án',
              actionTag: 'Hoàn tất kết quả',
              latex: tex`I = \frac{8}{3} - \frac{1}{3} = \hlR{\frac{7}{3}}`,
              transitionLabel: '8/3 - 1/3 = 7/3',
              explanation: tex`Ta có $\frac{8 - 1}{3} = \frac{7}{3}$. Đáp án cuối cùng là $I = \frac{7}{3}$.`,
              narrationText: 'Thực hiện phép trừ hai phân số cùng mẫu 8 phần 3 trừ 1 phần 3, ta thu được kết quả cuối cùng bằng 7 phần 3.',
              durationMs: 3500,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Trừ hai phân số cùng mẫu số.',
                  mappings: [
                    { symbolLatex: tex`\frac{a}{c} - \frac{b}{c}`, expressionLatex: tex`\frac{8 - 1}{3} = \frac{7}{3}`, note: 'Kết quả tối giản' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hàm $x\sqrt{x^2+1} \ge 0$ trên $[0, \sqrt{3}]$ nên kết quả dương $\frac{7}{3} > 0$ hoàn toàn hợp lý.`,
                whyThisStep: tex`Kết thúc gọn nhẹ bài toán đổi biến tích phân xác định.`,
                pitfallToAvoid: tex`Kiểm tra phân số $\frac{7}{3}$ đã tối giản.`
              }
            }
          ]
        },
        {
          id: 'calc1-ch6-ex4-symmetry-ibp',
          difficulty: 'trung-binh',
          title: 'Kết hợp Tính chất Cận đối xứng [-a, a] (Khử hàm lẻ) & Tích phân từng phần xác định',
          problemStatement: tex`Tính tích phân xác định $I = \int_{-\pi/2}^{\pi/2} \left(x^3 \cos x + |x|\cos x\right)dx$.`,
          problemLatex: tex`I = \int_{-\pi/2}^{\pi/2} \left(x^3 \cos x + |x|\cos x\right)dx`,
          goalSummary: tex`Khai thác đoạn đối xứng $[-\frac{\pi}{2}, \frac{\pi}{2}]$: khử ngay phần hàm lẻ $x^3\cos x$ về $0$, gấp đôi phần hàm chẵn $|x|\cos x$ thành $2\int_0^{\pi/2} x\cos x\,dx$ rồi tính bằng tích phân từng phần xác định.`,
          finalAnswerLatex: tex`I = \pi - 2`,
          steps: [
            {
              stepIndex: 1,
              title: 'Nhận diện đoạn cận đối xứng [-π/2, π/2] và tách hai tích phân',
              actionTag: 'Nhận diện cận đối xứng',
              latex: tex`I = \underbrace{\int_{-\pi/2}^{\pi/2} \hlT{x^3 \cos x}\,dx}_{I_1} + \underbrace{\int_{-\pi/2}^{\pi/2} \hlA{|x|\cos x}\,dx}_{I_2}`,
              transitionLabel: 'Đề bài có cận đối xứng [-π/2, π/2]',
              explanation: tex`Hai cận $-\frac{\pi}{2}$ và $\frac{\pi}{2}$ đối xứng qua gốc $0$! Ta tách ngay thành $I = I_1 + I_2$ để xét tính chẵn – lẻ của từng số hạng.`,
              narrationText: 'Thấy cận tích phân chạy đối xứng từ trừ pi chia 2 đến pi chia 2, ta lập tức tách tổng thành hai tích phân I 1 và I 2 để khai thác tính chất hàm chẵn và hàm lẻ.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch6-sub-ibp-definite',
                  role: 'primary',
                  whyUsed: 'Phản xạ đầu tiên khi thấy cận [-a, a] là tách tổng để xét tính chẵn lẻ.',
                  mappings: [
                    { symbolLatex: tex`[-a, a]`, expressionLatex: tex`\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]`, note: 'Đoạn đối xứng với a = π/2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cận dưới bằng đúng số đối của cận trên ($-a$ và $+a$).`,
                whyThisStep: tex`Nếu không xét chẵn lẻ mà lao vào từng phần $x^3\cos x$ mất 4 dòng tính toán thì quá phí công sức vì thực chất nó bằng $0$!`,
                pitfallToAvoid: tex`Tổng của một hàm lẻ và một hàm chẵn thì không chẵn không lẻ, nên phải tách riêng từng số hạng ra trước!`
              }
            },
            {
              stepIndex: 2,
              title: 'Chứng minh f₁(x) = x³ cos x là hàm lẻ ⇒ I₁ = 0',
              actionTag: 'Khử tích phân hàm lẻ',
              latex: tex`f_1(-x) = (-x)^3\cos(-x) = \hlM{-}x^3\cos x = -f_1(x) \implies \hlR{I_1 = 0}`,
              transitionLabel: 'Hàm lẻ trên đoạn đối xứng [-π/2, π/2]',
              explanation: tex`Vì $(-x)^3 = -x^3$ (lẻ) và $\cos(-x) = \cos x$ (chẵn) nên tích $f_1(x) = x^3\cos x$ là hàm lẻ liên tục trên $[-\frac{\pi}{2}, \frac{\pi}{2}]$. Do đó $I_1 = 0$ ngay lập tức!`,
              narrationText: 'Xét hàm f 1 bằng x mũ 3 nhân cos x: thay trừ x vào được trừ x mũ 3 nhân cos x bằng trừ f 1, đây là hàm lẻ trên đoạn đối xứng nên tích phân I 1 bằng 0 ngay lập tức.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch6-sub-ibp-definite',
                  role: 'primary',
                  whyUsed: 'Tích phân của hàm lẻ liên tục trên đoạn đối xứng [-a, a] luôn bằng 0.',
                  mappings: [
                    { symbolLatex: tex`f_1(x)`, expressionLatex: tex`x^3\cos x`, note: 'Lẻ × Chẵn = Lẻ' }
                  ]
                },
                {
                  formulaId: 'pre-trig-associated-angles',
                  role: 'prerequisite',
                  whyUsed: 'Tính chất cung đối: cos(-x) = cos x ("Cos đối").',
                  mappings: [
                    { symbolLatex: tex`\cos(-x)`, expressionLatex: tex`\cos x`, note: 'Hàm cos là hàm chẵn' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Lũy thừa bậc lẻ $x^3$ nhân với hàm chẵn $\cos x$.`,
                whyThisStep: tex`Quy tắc nhân dấu chẵn lẻ giống hệt nhân dấu số học: $(\text{Lẻ}) \times (\text{Chẵn}) = (\text{Lẻ})$, giống như $(-)\times(+) = (-)$!`,
                pitfallToAvoid: tex`Trong bài tự luận chỉ cần viết đúng 1 dòng kiểm tra $f_1(-x) = -f_1(x)$ là đủ điểm tối đa cho $I_1 = 0$.`
              }
            },
            {
              stepIndex: 3,
              title: 'Chứng minh f₂(x) = |x| cos x là hàm chẵn ⇒ Thu nửa cận và bỏ trị tuyệt đối',
              actionTag: 'Gấp đôi nửa đoạn dương',
              latex: tex`f_2(-x) = |-x|\cos(-x) = |x|\cos x = f_2(x) \implies I = I_2 = \hlR{2\int_0^{\pi/2} x\cos x\,dx}`,
              transitionLabel: 'Hàm chẵn: ∫_{-a}^a = 2∫_0^a và |x| = x khi x ≥ 0',
              explanation: tex`Hàm $f_2(x) = |x|\cos x$ là hàm chẵn nên $I_2 = 2\int_0^{\pi/2} |x|\cos x\,dx$. Tuyệt vời hơn, trên đoạn $[0, \frac{\pi}{2}]$ thì $x \ge 0$ nên $|x| = x$ — dấu trị tuyệt đối tự động biến mất!`,
              narrationText: 'Hàm f 2 bằng trị tuyệt đối của x nhân cos x là hàm chẵn nên I 2 bằng 2 lần tích phân từ 0 đến pi chia 2. Nhờ x lớn hơn hoặc bằng 0 trên đoạn mới này, trị tuyệt đối của x bằng chính x.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch6-sub-ibp-definite',
                  role: 'primary',
                  whyUsed: 'Tích phân hàm chẵn trên [-a, a] bằng 2 lần tích phân trên [0, a].',
                  mappings: [
                    { symbolLatex: tex`f_2(x)`, expressionLatex: tex`|x|\cos x`, note: 'Chẵn × Chẵn = Chẵn' }
                  ]
                },
                {
                  formulaId: 'pre-alg-abs-value',
                  role: 'prerequisite',
                  whyUsed: 'Phá trị tuyệt đối |x| = x trên miền x ∈ [0, π/2].',
                  mappings: [
                    { symbolLatex: tex`|x|`, expressionLatex: tex`x`, note: 'Do x ≥ 0' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Lợi ích kép của công thức hàm chẵn: vừa đưa một cận về số $0$ dễ tính, vừa khử luôn dấu $|x|$!`,
                whyThisStep: tex`Bài toán phức tạp rút gọn chỉ còn $2\int_0^{\pi/2} x\cos x\,dx$.`,
                pitfallToAvoid: tex`Đừng quên hệ số $2$ đứng trước dấu tích phân khi thu đoạn $[-\frac{\pi}{2}, \frac{\pi}{2}]$ về $[0, \frac{\pi}{2}]$!`
              }
            },
            {
              stepIndex: 4,
              title: 'Đặt u và dv theo quy tắc LIATE cho tích phân từng phần',
              actionTag: 'Chọn u, dv (LIATE)',
              latex: tex`\begin{cases} u = \hlT{x} \\ dv = \hlA{\cos x\,dx} \end{cases} \implies \begin{cases} \hlR{du = dx} \\ \hlR{v = \sin x} \end{cases}`,
              transitionLabel: 'Đa thức (A) ưu tiên làm u trước Lượng giác (T)',
              explanation: tex`Với tích $x\cos x$, theo LIATE ta chọn đa thức $u = x \implies du = dx$, và phần lượng giác $dv = \cos x\,dx \implies v = \sin x$.`,
              narrationText: 'Để tính tích phân của x nhân cos x, theo quy tắc LIATE ta đặt u bằng x suy ra d u bằng d x, và đặt d v bằng cos x d x lấy nguyên hàm được v bằng sin x.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-ibp-liate-di',
                  role: 'related',
                  whyUsed: 'Chọn u = x (Algebraic) và dv = cos x dx (Trig) theo LIATE.',
                  mappings: [
                    { symbolLatex: tex`u`, expressionLatex: tex`x`, note: 'Đạo hàm ra 1' },
                    { symbolLatex: tex`v`, expressionLatex: tex`\sin x`, note: 'Nguyên hàm của cos x' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đa thức bậc nhất $x$ nhân hàm lượng giác $\cos x$.`,
                whyThisStep: tex`Đạo hàm $x$ một lần biến thành số $1$, làm mất sạch đa thức trong $\int v\,du$.`,
                pitfallToAvoid: tex`Nhớ còn thừa số $2$ đang đứng bọc ngoài toàn bộ công thức từng phần!`
              }
            },
            {
              stepIndex: 5,
              title: 'Áp dụng công thức Tích phân từng phần xác định',
              actionTag: 'Ráp từng phần có cận',
              latex: tex`I = 2\left(\hlR{\Big[x\sin x\Big]_0^{\pi/2}} - \hlR{\int_0^{\pi/2} \sin x\,dx}\right)`,
              transitionLabel: 'Áp dụng ∫₀^(π/2) u dv = [uv]₀^(π/2) - ∫₀^(π/2) v du',
              explanation: tex`Áp dụng công thức từng phần xác định, bọc toàn bộ trong ngoặc tròn nhân với hệ số $2$ ở ngoài. Nhớ gắn vạch thế cận $\Big]_0^{\pi/2}$ ngay cho cụm $u\cdot v = x\sin x$!`,
              narrationText: 'Ráp công thức tích phân từng phần xác định có nhân hệ số 2 bên ngoài: trong ngoặc là x nhân sin x thế cận từ 0 đến pi chia 2, trừ đi tích phân từ 0 đến pi chia 2 của sin x d x.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch6-sub-ibp-definite',
                  role: 'primary',
                  whyUsed: 'Công thức tích phân từng phần xác định ∫_a^b u dv = [uv]_a^b - ∫_a^b v du.',
                  mappings: [
                    { symbolLatex: tex`\Big[uv\Big]_a^b`, expressionLatex: tex`\Big[x\sin x\Big]_0^{\pi/2}`, note: 'Gắn cận cho cả cụm uv' },
                    { symbolLatex: tex`\int_a^b v\,du`, expressionLatex: tex`\int_0^{\pi/2} \sin x\,dx`, note: 'Tích phân cơ bản còn lại' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Ngoặc lớn bọc quanh cả $\Big[x\sin x\Big]_0^{\pi/2} - \int_0^{\pi/2} \sin x\,dx$ vì số $2$ nhân cho toàn bộ tích phân!`,
                whyThisStep: tex`Giữ đúng hệ số $2$ cho cả hai hạng tử.`,
                pitfallToAvoid: tex`Quên đóng ngoặc khiến số $2$ chỉ nhân với $x\sin x$ mà không nhân với phần $-\int \sin x\,dx$!`
              }
            },
            {
              stepIndex: 6,
              title: 'Lấy nguyên hàm của sin x và gộp dấu trừ thành dấu cộng',
              actionTag: 'Tính nguyên hàm còn lại',
              latex: tex`I = 2\left(\Big[x\sin x\Big]_0^{\pi/2} - \Big[\hlM{-\cos x}\Big]_0^{\pi/2}\right) = 2\Big[\hlR{x\sin x + \cos x}\Big]_0^{\pi/2}`,
              transitionLabel: 'Vì ∫ sin x dx = -cos x; trừ với trừ thành cộng',
              explanation: tex`Nguyên hàm của $\sin x$ là $-\cos x$. Hai dấu trừ gặp nhau thành $+\cos x$, gộp chung vào một ngoặc vuông thế cận từ $0$ đến $\frac{\pi}{2}$.`,
              narrationText: 'Nguyên hàm của sin x là trừ cos x, kết hợp với dấu trừ phía trước đổi thành cộng cos x. Ta gộp chung thành 2 nhân với x sin x cộng cos x thế cận từ 0 đến pi chia 2.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Nguyên hàm ∫ sin x dx = -cos x.',
                  mappings: [
                    { symbolLatex: tex`-\int \sin x\,dx`, expressionLatex: tex`-(-\cos x) = +\cos x`, note: 'Hai dấu âm triệt tiêu' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cả hai cụm đều có chung cận từ $0$ đến $\frac{\pi}{2}$.`,
                whyThisStep: tex`Gộp chung vào một ngoặc vuông giúp chỉ cần thế cận trên và cận dưới một lần duy nhất.`,
                pitfallToAvoid: tex`Kiểm tra kỹ dấu của $+\cos x$: đạo hàm của $(x\sin x + \cos x)$ là $\sin x + x\cos x - \sin x = x\cos x$ — khớp 100%!`
              }
            },
            {
              stepIndex: 7,
              title: 'Thế cận trên x = π/2 và cận dưới x = 0 (Cẩn thận cos 0 = 1!)',
              actionTag: 'Thế cận & Kết luận',
              latex: tex`I = 2\left[\left(\frac{\pi}{2}\sin\frac{\pi}{2} + \cos\frac{\pi}{2}\right) - \big(\hlA{0\cdot\sin 0 + \cos 0}\big)\right] = 2\left[\left(\frac{\pi}{2}\cdot 1 + 0\right) - (\hlA{0 + 1})\right] = \hlR{\pi - 2}`,
              transitionLabel: 'sin(π/2) = 1, cos(π/2) = 0, sin 0 = 0, cos 0 = 1',
              explanation: tex`Tại $x = \frac{\pi}{2}$ được $\frac{\pi}{2}\cdot 1 + 0 = \frac{\pi}{2}$. Tại $x = 0$ được $0 + \cos 0 = 1$ (KHÔNG PHẢI $0$!). Vậy $I = 2\left(\frac{\pi}{2} - 1\right) = \pi - 2$.`,
              narrationText: 'Thế cận trên pi chia 2 được pi chia 2 nhân 1 cộng 0. Thế cận dưới x bằng 0 được 0 cộng cos 0 bằng 1, tuyệt đối không phải bằng 0. Nhân số 2 bên ngoài với pi chia 2 trừ 1, ta thu được kết quả cuối cùng là pi trừ 2.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-special-angles',
                  role: 'prerequisite',
                  whyUsed: 'Giá trị lượng giác tại 0 và π/2.',
                  mappings: [
                    { symbolLatex: tex`\sin\frac{\pi}{2},\; \cos\frac{\pi}{2}`, expressionLatex: tex`1,\; 0`, note: 'Tại cận trên' },
                    { symbolLatex: tex`\sin 0,\; \cos 0`, expressionLatex: tex`0,\; 1`, note: 'Chú ý cos 0 = 1 ≠ 0!' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cái bẫy kinh điển $\cos 0 = 1$ ở cận dưới $x = 0$!`,
                whyThisStep: tex`Rất nhiều bạn thấy cận dưới $x = 0$ liền gạch bỏ luôn cả cận dưới bằng $0$ và ghi đáp số sai $I = \pi$!`,
                pitfallToAvoid: tex`Luôn thay trực tiếp số $0$ vào từng hàm lượng giác/hàm mũ chứ không bao giờ mặc định cận $0$ cho giá trị $0$.`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'calc1-ch6-q3-odd-sym',
          question: tex`Giá trị của tích phân $I = \int_{-1}^{1} \frac{x^5 + \sin x}{x^4 + \cos x + 2}\,dx$ bằng bao nhiêu?`,
          options: [
            tex`0`,
            tex`1`,
            tex`2`,
            tex`\frac{\pi}{2}`
          ],
          correctIndex: 0,
          explanation: tex`Đặt $f(x) = \frac{x^5 + \sin x}{x^4 + \cos x + 2}$. Mẫu số luôn dương ($\ge 1 > 0$) và là hàm chẵn: $(-x)^4 + \cos(-x) + 2 = x^4 + \cos x + 2$. Tử số là hàm lẻ: $(-x)^5 + \sin(-x) = -(x^5 + \sin x)$. Thương của hàm lẻ cho hàm chẵn là hàm lẻ liên tục trên đoạn đối xứng $[-1, 1]$, nên $I = 0$!`
        },
        {
          id: 'calc1-ch6-q4-periodic',
          question: tex`Cho hàm $f(x) = |\sin x|$ tuần hoàn với chu kỳ $T = \pi$. Giá trị của tích phân $I = \int_0^{20\pi} |\sin x|\,dx$ bằng bao nhiêu?`,
          options: [
            tex`0`,
            tex`20`,
            tex`40`,
            tex`20\pi`
          ],
          correctIndex: 2,
          explanation: tex`Vì $|\sin(x + \pi)| = |-\sin x| = |\sin x|$ có chu kỳ $T = \pi$, theo tính chất tích phân hàm tuần hoàn: $I = 20\int_0^\pi |\sin x|\,dx = 20\int_0^\pi \sin x\,dx = 20\Big[-\cos x\Big]_0^\pi = 20\big(-(-1) - (-1)\big) = 20 \cdot 2 = 40$.`
        }
      ]
    },

    // =========================================================================
    // 3. ĐẠO HÀM TÍCH PHÂN THEO CẬN BIẾN THIÊN & QUY TẮC LEIBNIZ (THAM SỐ)
    // =========================================================================
    {
      id: 'calc1-ch6-variable-limits-leibniz',
      kind: 'main',
      courseId: 'calc1',
      chapterId: 'calc1-ch6-definite-improper-integrals',
      order: 3,
      universityTopic: 'Giải tích 1 — Đạo hàm tích phân cận biến thiên & Tích phân phụ thuộc tham số',
      title: 'Đạo hàm của Tích phân theo Cận biến thiên & Tích phân phụ thuộc Tham số (Quy tắc Leibniz)',
      shortTitle: 'Đạo hàm theo cận & Quy tắc Leibniz',
      level: 'nang-cao',
      formulaLatex: tex`\frac{d}{dx}\left(\int_{u(x)}^{v(x)} f(t)\,dt\right) = f\big(v(x)\big)\cdot v'(x) - f\big(u(x)\big)\cdot u'(x)`,
      conditionsLatex: tex`f(t) \text{ liên tục}; \quad u(x),\; v(x) \text{ khả vi theo } x`,
      plainLanguage: tex`Khi cần lấy đạo hàm của một tích phân có cận chứa chữ $x$, bạn **KHÔNG CẦN** và **KHÔNG NÊN** tính tích phân đó ra (vì nhiều hàm như $e^{-t^2}$ không hề có nguyên hàm sơ cấp)! Chỉ cần thay cận trên $v(x)$ vào chỗ chữ $t$ rồi nhân đạo hàm $v'(x)$, trừ đi thay cận dưới $u(x)$ vào chữ $t$ rồi nhân đạo hàm $u'(x)$. Mở rộng hơn, **Quy tắc Leibniz** còn cho phép đưa phép đạo hàm xuyên qua dấu tích phân đối với tham số $y$!`,
      miniExampleLatex: tex`\left(\int_0^{x^2} e^{-t^2}\,dt\right)' = e^{-(x^2)^2}\cdot (x^2)' - e^{-0}\cdot (0)' = 2x\,e^{-x^4}`,
      miniExampleNote: tex`Dù $\int e^{-t^2}\,dt$ không thể tính bằng hàm sơ cấp, đạo hàm của tích phân theo $x$ lại tính xong chỉ trong 3 giây!`,
      variants: [
        {
          title: 'Định lý Cơ bản của Giải tích (Cận dưới hằng số a, cận trên là x)',
          latex: tex`\Phi(x) = \int_a^x f(t)\,dt \implies \Phi'(x) = f(x); \qquad \left(\int_x^b f(t)\,dt\right)' = -f(x)`,
          note: tex`Nếu $x$ nằm ở cận dưới còn cận trên là hằng số $b$ thì đạo hàm của cận trên $(b)' = 0$, nên kết quả mang **dấu trừ** $-f(x)$!`
        },
        {
          title: 'Quy tắc Leibniz đạo hàm dưới dấu tích phân (Cận hằng số, hàm phụ thuộc tham số y)',
          latex: tex`I(y) = \int_a^b f(x, y)\,dx \implies I'(y) = \int_a^b \frac{\partial f}{\partial y}(x, y)\,dx \qquad \big(f,\; f'_y \text{ liên tục trên } [a, b]\times[\alpha, \beta]\big)`,
          note: tex`"Tuyệt kỹ Feynman": Dùng tham số $y$ để đạo hàm khử mẫu $\ln x$ trong các tích phân hóc búa dạng $\int_0^1 \frac{x^y - 1}{\ln x}\,dx$, sau đó lấy nguyên hàm theo $y$ để tìm $I(y)$!`
        },
        {
          title: 'Quy tắc Leibniz Tổng quát (Vừa có tham số y trong hàm, vừa có y ở cả hai cận)',
          latex: tex`\frac{d}{dy}\left(\int_{u(y)}^{v(y)} f(x, y)\,dx\right) = \int_{u(y)}^{v(y)} \frac{\partial f}{\partial y}(x, y)\,dx + f\big(v(y), y\big)v'(y) - f\big(u(y), y\big)u'(y)`,
          note: tex`Tổng hợp trọn vẹn cả hai hiệu ứng: sự biến thiên bên trong thân hàm cộng với sự biến thiên tại hai biên $v(y)$ và $u(y)$.`
        }
      ],
      patternRecognition: [
        tex`Yêu cầu tính đạo hàm $G'(x)$ hoặc xét cực trị / khai triển Maclaurin của hàm cho dưới dạng tích phân $G(x) = \int_{u(x)}^{v(x)} f(t)\,dt$.`,
        tex`Bài toán giới hạn dạng $\frac{0}{0}$ có tử số là tích phân cận biến thiên, ví dụ $\lim_{x \to 0} \frac{\int_0^{\sin x} \sqrt{1 + t^3}\,dt}{x}$ (dùng quy tắc L'Hôpital kết hợp đạo hàm theo cận!).`,
        tex`Tính tích phân xác định có mẫu số chứa $\ln x$ dạng $\int_0^1 \frac{x^b - x^a}{\ln x}\,dx$ (gắn tham số $y$ dùng Quy tắc Leibniz đạo hàm dưới dấu tích phân!).`
      ],
      patternKeywords: [
        'dao ham tich phan theo can',
        'tich phan can bien thien',
        'quy tac Leibniz',
        'tich phan phu thuoc tham so',
        'dao ham duoi dau tich phan',
        'LHopital tich phan'
      ],
      examTips: [
        tex`Nếu bên trong dấu tích phân $\int_0^x f(x, t)\,dt$ lại lẫn cả chữ $x$ (ví dụ $\int_0^x x^2 e^{t^2}\,dt$ hoặc $\int_0^x (x - t)g(t)\,dt$), hãy **đưa các thừa số chỉ chứa $x$ ra ngoài dấu tích phân** trước (vì biến chạy là $dt$ nên $x$ đóng vai trò hằng số đối với $t$!), rồi dùng đạo hàm tích $(U\cdot V)'$, hoặc dùng thẳng công thức Leibniz tổng quát!`,
        tex`Sự kết hợp "Song kiếm hợp bích" **L'Hôpital + Đạo hàm theo cận**: Gặp $\lim_{x \to 0} \frac{\int_0^{x^2} \sin(t^2)\,dt}{x^6}$ là dạng $\frac{0}{0}$, chỉ cần lấy đạo hàm tử theo cận ra $\sin(x^4)\cdot 2x$, mẫu ra $6x^5$, dùng $\sin(x^4) \sim x^4$ ra đáp số $\frac{2}{6} = \frac{1}{3}$ trong 10 giây!`,
        tex`Khi dùng kỹ thuật tham số $I(y)$ tìm được $I'(y)$ rồi lấy nguyên hàm ngược ra $I(y) = H(y) + C$, để tìm hằng số $C$ hãy chọn một giá trị tham số đặc biệt $y_0$ sao cho hàm dưới dấu tích phân triệt tiêu bằng $0$ (tức $I(y_0) = 0$)!`
      ],
      classicMistakes: [
        tex`Quên nhân với đạo hàm của hàm cận $v'(x)$ và $u'(x)$ (dây chuyền hàm hợp!): ví dụ viết sai $\left(\int_0^{x^3} \cos(t^2)\,dt\right)' = \cos(x^6)$ mà bỏ sót thừa số $(x^3)' = 3x^2$!`,
        tex`Không thay $t = v(x)$ vào hàm $f(t)$ mà giữ nguyên biến $t$ hoặc chỉ thay $t = x$: với $f(t) = \sin(t^2)$ và cận trên $v(x) = x^3$ thì $f(v(x))$ phải là $\sin\big((x^3)^2\big) = \sin(x^6)$!`,
        tex`Quên dấu trừ trước thành phần cận dưới $- f(u(x))\cdot u'(x)$ khi cận dưới $u(x)$ cũng phụ thuộc vào $x$ (chứ không phải hằng số).`
      ],
      prerequisiteIds: [
        'pre-deriv-chain-basic',
        'pre-deriv-exp-log',
        'pre-deriv-trig-inv-hyp',
        'pre-int-basic-table',
        'pre-lim-infinitesimals-basic'
      ],
      relatedFormulaIds: [
        'calc1-ch6-riemann-newton-leibniz',
        'calc1-ch6-euler-gamma-beta'
      ],
      workedExamples: [
        {
          id: 'calc1-ch6-ex5-var-limits-deriv',
          difficulty: 'de',
          title: 'Tính đạo hàm của tích phân có cả hai cận biến thiên theo x',
          problemStatement: tex`Cho hàm số $G(x) = \int_{2x}^{x^2} \frac{\sin t}{1 + t^2}\,dt$. Tính đạo hàm $G'(x)$.`,
          problemLatex: tex`G'(x) = \frac{d}{dx}\left(\int_{2x}^{x^2} \frac{\sin t}{1 + t^2}\,dt\right)`,
          goalSummary: tex`Xác định hàm dưới tích phân $f(t)$, cận dưới $u(x) = 2x$, cận trên $v(x) = x^2$ rồi áp dụng trực tiếp công thức đạo hàm theo cận $f(v(x))v'(x) - f(u(x))u'(x)$.`,
          finalAnswerLatex: tex`G'(x) = \frac{2x\sin(x^2)}{1 + x^4} - \frac{2\sin(2x)}{1 + 4x^2}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Xác định hàm f(t) và hai hàm cận u(x), v(x)',
              actionTag: 'Nhận diện thành phần',
              latex: tex`f(t) = \hlA{\frac{\sin t}{1 + t^2}}, \qquad u(x) = \hlT{2x}, \qquad v(x) = \hlT{x^2}`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Hàm dưới dấu tích phân $f(t) = \frac{\sin t}{1 + t^2}$ liên tục với mọi $t \in \mathbb{R}$ (vì $1 + t^2 \ge 1 > 0$), cận dưới $u(x) = 2x$ và cận trên $v(x) = x^2$ đều khả vi trên $\mathbb{R}$.`,
              narrationText: 'Ta xác định rõ ba thành phần: hàm dưới dấu tích phân f t bằng sin t chia 1 cộng t bình liên tục trên toàn tập số thực, cận dưới u x bằng 2 x và cận trên v x bằng x bình phương.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch6-variable-limits-leibniz',
                  role: 'primary',
                  whyUsed: 'Kiểm tra điều kiện liên tục của f(t) và khả vi của hai hàm cận u(x), v(x).',
                  mappings: [
                    { symbolLatex: tex`f(t)`, expressionLatex: tex`\frac{\sin t}{1 + t^2}`, note: 'Không có nguyên hàm sơ cấp!' },
                    { symbolLatex: tex`u(x),\; v(x)`, expressionLatex: tex`2x,\; x^2`, note: 'Cận dưới và cận trên' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đề bài hỏi đạo hàm $G'(x)$ của một tích phân mà hàm $\frac{\sin t}{1+t^2}$ không thể tính được nguyên hàm sơ cấp.`,
                whyThisStep: tex`Thấy hàm "không lấy nguyên hàm được" chính là tín hiệu 100% bài toán dùng công thức đạo hàm theo cận biến thiên!`,
                pitfallToAvoid: tex`Đừng phí một giây nào cố gắng từng phần hay đổi biến để tính $\int \frac{\sin t}{1+t^2}\,dt$!`
              }
            },
            {
              stepIndex: 2,
              title: 'Tính đạo hàm của cận trên v\'(x) và cận dưới u\'(x)',
              actionTag: 'Đạo hàm hai cận',
              latex: tex`v'(x) = (x^2)' = \hlR{2x}, \qquad u'(x) = (2x)' = \hlR{2}`,
              transitionLabel: 'Lấy đạo hàm theo x của hai cận',
              explanation: tex`Đạo hàm của cận trên $v(x) = x^2$ là $v'(x) = 2x$; đạo hàm của cận dưới $u(x) = 2x$ là $u'(x) = 2$.`,
              narrationText: 'Tính riêng đạo hàm của hai hàm cận: đạo hàm cận trên x bình phương bằng 2 x, đạo hàm cận dưới 2 x bằng 2.',
              durationMs: 3600,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-power-rad',
                  role: 'prerequisite',
                  whyUsed: 'Công thức đạo hàm lũy thừa cơ bản.',
                  mappings: [
                    { symbolLatex: tex`(x^2)'`, expressionLatex: tex`2x`, note: 'Đạo hàm cận trên' },
                    { symbolLatex: tex`(2x)'`, expressionLatex: tex`2`, note: 'Đạo hàm cận dưới' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cả hai cận đều phụ thuộc vào $x$ nên cả $v'(x)$ và $u'(x)$ đều khác $0$.`,
                whyThisStep: tex`Chuẩn bị sẵn hai thừa số đạo hàm hàm hợp để không bị quên ở bước lắp ráp.`,
                pitfallToAvoid: tex`Quên bước này là mất trắng các thừa số $2x$ và $2$ ở tử số!`
              }
            },
            {
              stepIndex: 3,
              title: 'Thay cận trên t = x² vào hàm f(t)',
              actionTag: 'Tính f(v(x))',
              latex: tex`f\big(v(x)\big) = f(x^2) = \frac{\sin(\hlA{x^2})}{1 + (\hlA{x^2})^2} = \hlR{\frac{\sin(x^2)}{1 + x^4}}`,
              transitionLabel: 'Thay mọi chữ t trong f(t) bằng x²',
              explanation: tex`Thay $t = x^2$ vào cả tử lẫn mẫu của $f(t) = \frac{\sin t}{1 + t^2}$: trên tử thành $\sin(x^2)$, dưới mẫu thành $1 + (x^2)^2 = 1 + x^4$.`,
              narrationText: 'Thay cận trên t bằng x bình phương vào mọi vị trí của chữ t trong hàm f, ta được sin của x bình phương chia cho 1 cộng x mũ 4.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: 'Lũy thừa của lũy thừa (x²)² = x⁴.',
                  mappings: [
                    { symbolLatex: tex`t^2\big|_{t = x^2}`, expressionLatex: tex`(x^2)^2 = x^4`, note: 'Nhân hai số mũ 2·2 = 4' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Trong $f(t)$ có hai chỗ chứa chữ $t$ (trong $\sin t$ và trong $t^2$).`,
                whyThisStep: tex`Tách riêng bước thế hàm hợp giúp không ghi nhầm $1 + x^2$ ở mẫu.`,
                pitfallToAvoid: tex`Rất nhiều bạn thay $t = x^2$ ở tử thành $\sin(x^2)$ nhưng dưới mẫu lại chép nhầm thành $1 + x^2$ thay vì $1 + x^4$!`
              }
            },
            {
              stepIndex: 4,
              title: 'Thay cận dưới t = 2x vào hàm f(t)',
              actionTag: 'Tính f(u(x))',
              latex: tex`f\big(u(x)\big) = f(2x) = \frac{\sin(\hlA{2x})}{1 + (\hlA{2x})^2} = \hlR{\frac{\sin(2x)}{1 + 4x^2}}`,
              transitionLabel: 'Thay mọi chữ t trong f(t) bằng 2x',
              explanation: tex`Thay $t = 2x$ vào $f(t)$: chú ý dưới mẫu $(2x)^2 = 2^2 x^2 = 4x^2$ (phải bình phương cả hệ số $2$!).`,
              narrationText: 'Tương tự ở cận dưới, thay mọi chữ t bằng 2 x, chú ý bình phương cả cụm 2 x dưới mẫu được 4 x bình phương, ta có sin 2 x chia cho 1 cộng 4 x bình phương.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: 'Lũy thừa của một tích (ab)² = a²b² ⇒ (2x)² = 4x².',
                  mappings: [
                    { symbolLatex: tex`t^2\big|_{t = 2x}`, expressionLatex: tex`(2x)^2 = 4x^2`, note: 'Bình phương cả số 2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Khi thay $t = 2x$ vào $t^2$, bắt buộc phải có ngoặc $(2x)^2$.`,
                whyThisStep: tex`Tránh lỗi kinh điển viết $1 + 2x^2$ thay vì $1 + 4x^2$.`,
                pitfallToAvoid: tex`Quên bình phương số $2$ trong $(2x)^2$ là lỗi mất điểm đáng tiếc nhất ở câu này!`
              }
            },
            {
              stepIndex: 5,
              title: 'Ráp vào công thức Đạo hàm tích phân theo cận biến thiên',
              actionTag: 'Ráp công thức G\'(x)',
              latex: tex`G'(x) = f\big(v(x)\big)\cdot v'(x) - f\big(u(x)\big)\cdot u'(x) = \hlA{\frac{\sin(x^2)}{1 + x^4}} \cdot \hlA{2x} \hlM{-} \hlA{\frac{\sin(2x)}{1 + 4x^2}} \cdot \hlA{2}`,
              transitionLabel: 'Cận trên nhân v\'(x) trừ cận dưới nhân u\'(x)',
              explanation: tex`Ghép các kết quả từ Bước 2, Bước 3 và Bước 4 vào công thức $G'(x) = f(v(x))v'(x) - f(u(x))u'(x)$.`,
              narrationText: 'Ráp đủ bốn mảnh ghép vào công thức: lấy giá trị hàm tại cận trên nhân 2 x, trừ đi giá trị hàm tại cận dưới nhân 2.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch6-variable-limits-leibniz',
                  role: 'primary',
                  whyUsed: 'Áp dụng công thức tổng quát đạo hàm tích phân theo hai cận khả vi.',
                  mappings: [
                    { symbolLatex: tex`f(v(x))v'(x)`, expressionLatex: tex`\frac{\sin(x^2)}{1 + x^4}\cdot 2x`, note: 'Đóng góp của cận trên' },
                    { symbolLatex: tex`f(u(x))u'(x)`, expressionLatex: tex`\frac{\sin(2x)}{1 + 4x^2}\cdot 2`, note: 'Đóng góp của cận dưới' }
                  ]
                },
                {
                  formulaId: 'pre-deriv-chain-basic',
                  role: 'prerequisite',
                  whyUsed: 'Bản chất công thức xuất phát từ đạo hàm hàm hợp [F(v(x)) - F(u(x))]\'.',
                  mappings: [
                    { symbolLatex: tex`(F(v(x)))'`, expressionLatex: tex`F'(v(x))v'(x) = f(v(x))v'(x)`, note: 'Vì F\' = f' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cận trên mang dấu $+$, cận dưới mang dấu $-$ (giống hệt thứ tự $F(b) - F(a)$ của Newton-Leibniz!).`,
                whyThisStep: tex`Liên tưởng từ $G(x) = F(v(x)) - F(u(x))$ lấy đạo hàm hàm hợp sẽ không bao giờ quên công thức này cả đời!`,
                pitfallToAvoid: tex`Không còn bất kỳ chữ $t$ nào trong kết quả của $G'(x)$!`
              }
            },
            {
              stepIndex: 6,
              title: 'Sắp xếp hệ số đứng trước hàm lượng giác chuẩn đẹp',
              actionTag: 'Hoàn tất đáp án',
              latex: tex`G'(x) = \hlR{\frac{2x\sin(x^2)}{1 + x^4} - \frac{2\sin(2x)}{1 + 4x^2}}`,
              transitionLabel: 'Đưa 2x và 2 ra phía trước hàm sin',
              explanation: tex`Đưa các thừa số đa thức $2x$ và $2$ lên đứng trước $\sin(\dots)$ để tránh hiểu nhầm chúng nằm bên trong góc của hàm $\sin$.`,
              narrationText: 'Đưa các thừa số 2 x và 2 lên đứng trước hàm sin cho rõ ràng, ta hoàn tất kết quả đạo hàm G phẩy x.',
              durationMs: 3600,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch6-variable-limits-leibniz',
                  role: 'primary',
                  whyUsed: 'Biểu diễn kết quả đạo hàm tối giản theo biến x.',
                  mappings: [
                    { symbolLatex: tex`G'(x)`, expressionLatex: tex`\frac{2x\sin(x^2)}{1 + x^4} - \frac{2\sin(2x)}{1 + 4x^2}`, note: 'Đáp số hoàn chỉnh' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Viết $2x\sin(x^2)$ rõ nghĩa hơn hẳn so với $\sin(x^2)\cdot 2x$.`,
                whyThisStep: tex`Trình bày toán học chuẩn mực, không thể nhầm với $\sin(2x^3)$.`,
                pitfallToAvoid: tex`Không rút gọn $2$ ở tử với $4x^2$ dưới mẫu vì dưới mẫu là tổng $1 + 4x^2$!`
              }
            }
          ]
        },
        {
          id: 'calc1-ch6-ex6-leibniz-feynman',
          difficulty: 'kho',
          title: 'Quy tắc Leibniz (Kỹ thuật Tham số Feynman) tính tích phân Frullani trên [0, 1]',
          problemStatement: tex`Sử dụng tích phân phụ thuộc tham số $I(y) = \int_0^1 \frac{x^y - 1}{\ln x}\,dx$ ($y \ge 0$), hãy tính giá trị tích phân $J = \int_0^1 \frac{x^3 - 1}{\ln x}\,dx$.`,
          problemLatex: tex`J = \int_0^1 \frac{x^3 - 1}{\ln x}\,dx`,
          goalSummary: tex`Lấy đạo hàm $I'(y)$ dưới dấu tích phân theo biến $y$ để triệt tiêu mẫu số $\ln x$, tính tích phân sơ cấp theo $x$ ra $I'(y) = \frac{1}{y + 1}$, lấy nguyên hàm theo $y$, dùng điều kiện biên $I(0) = 0$ tìm $C$ rồi thay $y = 3$.`,
          finalAnswerLatex: tex`J = \ln 4 = 2\ln 2`,
          steps: [
            {
              stepIndex: 1,
              title: 'Xét họ tích phân phụ thuộc tham số I(y) và kiểm tra giá trị biên I(0)',
              actionTag: 'Khởi tạo hàm tham số',
              latex: tex`I(y) = \int_0^1 \frac{\hlT{x^y} - 1}{\hlA{\ln x}}\,dx \quad (y \ge 0) \implies I(0) = \int_0^1 \frac{x^0 - 1}{\ln x}\,dx = \int_0^1 0\,dx = \hlR{0}`,
              transitionLabel: 'Đặt tham số y ≥ 0 vào mũ (cần tìm J = I(3))',
              explanation: tex`Với $y \ge 0$, hàm dưới dấu tích phân có giới hạn hữu hạn tại hai đầu mút ($x \to 0^+$ và $x \to 1^-$ vì $\frac{x^y - 1}{\ln x} = \frac{e^{y\ln x} - 1}{\ln x} \to y$). Đặc biệt tại $y = 0$, tử số $x^0 - 1 = 0$ nên $I(0) = 0$, còn tích phân đề bài cần tìm chính là $J = I(3)$.`,
              narrationText: 'Xét tích phân phụ thuộc tham số I y với y lớn hơn hoặc bằng 0. Tại y bằng 0, tử số x mũ 0 trừ 1 bằng 0 nên I tại 0 bằng 0. Giá trị J cần tìm chính là I tại y bằng 3.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch6-variable-limits-leibniz',
                  role: 'primary',
                  whyUsed: 'Thiết lập hàm tích phân phụ thuộc tham số I(y) để áp dụng Quy tắc Leibniz.',
                  mappings: [
                    { symbolLatex: tex`f(x, y)`, expressionLatex: tex`\frac{x^y - 1}{\ln x}`, note: 'Thác triển liên tục trên [0, 1]×[0, +∞)' },
                    { symbolLatex: tex`I(0)`, expressionLatex: tex`0`, note: 'Điều kiện ban đầu để tìm hằng số C' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mẫu số có $\ln x$ gây bế tắc cho mọi phương pháp đổi biến và từng phần thông thường!`,
                whyThisStep: tex`Nhận ra đạo hàm của hàm mũ $x^y$ theo biến **số mũ $y$** (coi $x$ là cơ số hằng!) là $(x^y)'_y = x^y \ln x$ — sinh ra đúng $\ln x$ để chém bay mẫu số!`,
                pitfallToAvoid: tex`Phân biệt rõ: đạo hàm $x^y$ theo $x$ ra $y x^{y-1}$, nhưng đạo hàm $x^y$ theo **$y$** (hàm mũ cơ số $x$) ra $x^y \ln x$!`
              }
            },
            {
              stepIndex: 2,
              title: 'Áp dụng Quy tắc Leibniz đưa đạo hàm theo y vào dưới dấu tích phân',
              actionTag: 'Đạo hàm dưới dấu tích phân',
              latex: tex`I'(y) = \frac{d}{dy}\left(\int_0^1 \frac{x^y - 1}{\ln x}\,dx\right) = \int_0^1 \hlR{\frac{\partial}{\partial y}\left(\frac{x^y - 1}{\ln x}\right)}dx`,
              transitionLabel: 'Đưa d/dy vào trong ∫₀¹ (cận 0, 1 độc lập với y)',
              explanation: tex`Hai cận $0$ và $1$ không phụ thuộc vào $y$, hàm và đạo hàm riêng theo $y$ liên tục (khả tích đều), nên theo Quy tắc Leibniz ta đưa đạo hàm riêng $\frac{\partial}{\partial y}$ vào bên trong dấu tích phân.`,
              narrationText: 'Áp dụng quy tắc Leibniz với hai cận hằng số 0 và 1, đạo hàm I phẩy theo y bằng tích phân từ 0 đến 1 của đạo hàm riêng theo y của biểu thức bên trong.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch6-variable-limits-leibniz',
                  role: 'primary',
                  whyUsed: 'Quy tắc Leibniz: (∫_a^b f(x, y) dx)\'_y = ∫_a^b f\'_y(x, y) dx.',
                  mappings: [
                    { symbolLatex: tex`I'(y)`, expressionLatex: tex`\int_0^1 \frac{\partial f}{\partial y}(x, y)\,dx`, note: 'Đạo hàm xuyên qua dấu tích phân' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Khi lấy đạo hàm riêng theo $y$, mọi biểu thức chỉ chứa $x$ (như $\frac{1}{\ln x}$ và số $-1$) đều được coi là **hằng số**!`,
                whyThisStep: tex`Không cần đụng tới quy tắc đạo hàm thương vì mẫu số $\ln x$ là hằng số đối với biến $y$!`,
                pitfallToAvoid: tex`Đừng đạo hàm nhầm theo biến $x$! Ở bước này biến đạo hàm là $y$, còn $x$ tạm thời đứng yên.`
              }
            },
            {
              stepIndex: 3,
              title: 'Tính đạo hàm riêng theo y và triệt tiêu mẫu số ln x',
              actionTag: 'Triệt tiêu mẫu ln x',
              latex: tex`\frac{\partial}{\partial y}\left(\frac{x^y - 1}{\ln x}\right) = \frac{x^y \hlC{\ln x} - 0}{\hlC{\ln x}} = \hlR{x^y} \implies I'(y) = \hlR{\int_0^1 x^y\,dx}`,
              transitionLabel: '(x^y)\'_y = x^y ln x (coi x là cơ số hằng)',
              explanation: tex`Với cơ số $x \in (0, 1)$ cố định, đạo hàm của $a^y$ theo $y$ là $a^y \ln a$, nên $(x^y)'_y = x^y \ln x$ và $(-1)'_y = 0$. Nhân tử $\ln x$ ở tử và mẫu triệt tiêu sạch sẽ, chỉ còn $I'(y) = \int_0^1 x^y\,dx$!`,
              narrationText: 'Khi đạo hàm theo biến y với cơ số x cố định, đạo hàm của x mũ y bằng x mũ y nhân ln x, đạo hàm của 1 bằng 0. Thừa số ln x ở tử và mẫu triệt tiêu nhau ngoạn mục, giúp I phẩy y chỉ còn là tích phân từ 0 đến 1 của x mũ y d x!',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-exp-log',
                  role: 'prerequisite',
                  whyUsed: 'Công thức đạo hàm hàm mũ cơ số a theo biến số mũ y: (a^y)\'_y = a^y ln a.',
                  mappings: [
                    { symbolLatex: tex`a`, expressionLatex: tex`x`, note: 'Cơ số cố định x > 0' },
                    { symbolLatex: tex`(a^y)'_y`, expressionLatex: tex`x^y \ln x`, note: 'Sinh ra nhân tử ln x' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Sự biến mất hoàn toàn của mẫu số khó chịu $\ln x$!`,
                whyThisStep: tex`Đây chính là khoảnh khắc làm nên danh tiếng "Tuyệt kỹ tích phân yêu thích của nhà vật lý Richard Feynman".`,
                pitfallToAvoid: tex`Bây giờ khi quay lại tính tích phân $\int_0^1 x^y\,dx$, hãy chuyển não trở lại: biến lấy tích phân là **$dx$** (lũy thừa của $x$ với số mũ hằng $y$)!`
              }
            },
            {
              stepIndex: 4,
              title: 'Tính tích phân lũy thừa theo biến x để tìm tường minh I\'(y)',
              actionTag: 'Tính tích phân theo x',
              latex: tex`I'(y) = \left[\hlA{\frac{x^{y + 1}}{y + 1}}\right]_{x = 0}^{x = 1} = \frac{1^{y + 1}}{y + 1} - \frac{0^{y + 1}}{y + 1} = \hlR{\frac{1}{y + 1}}`,
              transitionLabel: 'Áp dụng ∫ x^y dx = x^(y+1)/(y+1) với y ≥ 0',
              explanation: tex`Lấy tích phân theo $x$ (với $y \ge 0 \implies y + 1 \ge 1 > 0$): nguyên hàm của $x^y$ là $\frac{x^{y + 1}}{y + 1}$. Thế cận $x = 1$ và $x = 0$ (vì $y + 1 > 0$ nên $0^{y+1} = 0$), ta được $I'(y) = \frac{1}{y + 1}$.`,
              narrationText: 'Tính tích phân theo biến x với số mũ y lớn hơn hoặc bằng 0, nguyên hàm là x mũ y cộng 1 chia cho y cộng 1. Thế cận x bằng 1 trừ cận x bằng 0, ta thu được I phẩy y bằng một trên y cộng 1.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch6-riemann-newton-leibniz',
                  role: 'related',
                  whyUsed: 'Áp dụng công thức Newton-Leibniz theo biến x trên [0, 1].',
                  mappings: [
                    { symbolLatex: tex`F(1) - F(0)`, expressionLatex: tex`\frac{1}{y + 1} - 0`, note: 'Do y + 1 > 0' }
                  ]
                },
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Nguyên hàm hàm lũy thừa ∫ x^α dx = x^(α+1)/(α+1) với α = y ≠ -1.',
                  mappings: [
                    { symbolLatex: tex`\alpha`, expressionLatex: tex`y`, note: 'Số mũ tham số y ≥ 0' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Ghi rõ cận $x = 0$ đến $x = 1$ trên vạch thế cận để không bao giờ thế nhầm vào chữ $y$!`,
                whyThisStep: tex`Ta đã tìm được đạo hàm của hàm ẩn $I(y)$ là một phân thức siêu sơ cấp $\frac{1}{y + 1}$.`,
                pitfallToAvoid: tex`Thế cận $0$ và $1$ là thế vào chữ **$x$**, tuyệt đối không phải thế vào chữ $y$!`
              }
            },
            {
              stepIndex: 5,
              title: 'Lấy nguyên hàm theo biến y để khôi phục hàm I(y)',
              actionTag: 'Khôi phục I(y)',
              latex: tex`I(y) = \int I'(y)\,dy = \int \frac{1}{y + 1}\,dy = \hlR{\ln(y + 1) + C} \quad (y \ge 0)`,
              transitionLabel: 'Lấy nguyên hàm hai vế theo biến y',
              explanation: tex`Từ $I'(y) = \frac{1}{y + 1}$ ($y \ge 0 \implies y + 1 > 0$), lấy nguyên hàm theo $y$ ta được $I(y) = \ln(y + 1) + C$, trong đó $C$ là hằng số độc lập với $y$.`,
              narrationText: 'Bây giờ ta lấy nguyên hàm theo biến y cho một trên y cộng 1, thu được I y bằng ln của y cộng 1 cộng với hằng số C.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Nguyên hàm ∫ dy/(y + 1) = ln|y + 1| + C.',
                  mappings: [
                    { symbolLatex: tex`y + 1`, expressionLatex: tex`y + 1 > 0`, note: 'Bỏ dấu trị tuyệt đối vì y ≥ 0' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Xuất hiện hằng số tích phân $C$ chưa biết!`,
                whyThisStep: tex`Bước kế tiếp ta dùng điều kiện biên $I(0) = 0$ đã chuẩn bị ở Bước 1 để khóa chặt giá trị của $C$.`,
                pitfallToAvoid: tex`Bỏ quên $+ C$ ở bước này rất nguy hiểm (dù bài này tình cờ $C = 0$, nhưng nhiều bài khác $C = \frac{\pi}{2}$ hoặc $\ln 2 \neq 0$!).`
              }
            },
            {
              stepIndex: 6,
              title: 'Dùng điều kiện biên I(0) = 0 xác định hằng số C',
              actionTag: 'Tìm hằng số C',
              latex: tex`I(0) = 0 \iff \ln(0 + 1) + C = 0 \iff 0 + C = 0 \iff \hlR{C = 0} \implies \hlR{I(y) = \ln(y + 1)}`,
              transitionLabel: 'Thay y = 0 vào I(y) = ln(y + 1) + C',
              explanation: tex`Thay $y = 0$: vì $\ln 1 = 0$ và $I(0) = 0$ (từ Bước 1), ta suy ra $C = 0$. Vậy công thức tổng quát cho mọi $y \ge 0$ là $I(y) = \ln(y + 1)$!`,
              narrationText: 'Thay y bằng 0 vào công thức vừa tìm được: vì I tại 0 bằng 0 và ln của 1 cũng bằng 0 nên hằng số C bằng 0. Vậy I y bằng ln của y cộng 1 với mọi y không âm.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-log-def-ln',
                  role: 'prerequisite',
                  whyUsed: 'Tính chất cơ bản ln(1) = 0.',
                  mappings: [
                    { symbolLatex: tex`\ln(1)`, expressionLatex: tex`0`, note: 'Do e⁰ = 1' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Ta không chỉ giải được một bài mà giải được **cả một họ vô hạn bài toán** $\int_0^1 \frac{x^y - 1}{\ln x}\,dx = \ln(y + 1)$!`,
                whyThisStep: tex`Chốt hoàn chỉnh hàm $I(y)$ không còn hằng số tự do.`,
                pitfallToAvoid: tex`Nếu đề hỏi $\int_0^1 \frac{x^b - x^a}{\ln x}\,dx$ thì chỉ việc tách thành $I(b) - I(a) = \ln\frac{b + 1}{a + 1}$!`
              }
            },
            {
              stepIndex: 7,
              title: 'Thay y = 3 để nhận kết quả tích phân J',
              actionTag: 'Thay y = 3 chốt đáp án',
              latex: tex`J = I(\hlA{3}) = \ln(\hlA{3} + 1) = \hlR{\ln 4 = 2\ln 2}`,
              transitionLabel: 'Thay y = 3 vào I(y) = ln(y + 1)',
              explanation: tex`Đối chiếu đề bài $J = \int_0^1 \frac{x^3 - 1}{\ln x}\,dx = I(3)$, thay $y = 3$ ta được $J = \ln(3 + 1) = \ln 4 = 2\ln 2$.`,
              narrationText: 'Cuối cùng, thay y bằng 3 vào công thức I y, ta thu được giá trị tích phân J bằng ln của 4, hay viết gọn là 2 ln 2.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch6-variable-limits-leibniz',
                  role: 'primary',
                  whyUsed: 'Đánh giá hàm tích phân tham số tại giá trị cụ thể y = 3.',
                  mappings: [
                    { symbolLatex: tex`y`, expressionLatex: tex`3`, note: 'Giá trị tham số của đề bài' }
                  ]
                },
                {
                  formulaId: 'pre-log-product-quotient-power',
                  role: 'prerequisite',
                  whyUsed: 'Đưa mũ ra trước logarit: ln(4) = ln(2²) = 2 ln 2.',
                  mappings: [
                    { symbolLatex: tex`\ln(2^2)`, expressionLatex: tex`2\ln 2`, note: 'Dạng tối giản' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Một tích phân tưởng như "bất khả thi" đã cho ra kết quả đẹp ngỡ ngàng $2\ln 2$!`,
                whyThisStep: tex`Hoàn tất trọn vẹn quy trình 4 bước của phương pháp tích phân phụ thuộc tham số: Đặt $I(y) \to$ Tính $I'(y) \to$ Nguyên hàm tìm $I(y) + C \to$ Thế biên $I(y_0)$ tìm $C$.`,
                pitfallToAvoid: tex`Nhớ thay $y = 3$ vào $\ln(y + 1)$ ra $\ln 4$ (đừng ghi nhầm $\ln 3$!).`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'calc1-ch6-q5-var-lower',
          question: tex`Đạo hàm của hàm số $F(x) = \int_{\cos x}^{5} e^{t^2}\,dt$ là biểu thức nào sau đây?`,
          options: [
            tex`e^{\cos^2 x}\cdot \sin x`,
            tex`-e^{\cos^2 x}\cdot \sin x`,
            tex`e^{25} - e^{\cos^2 x}`,
            tex`-e^{\cos^2 x}\cdot \cos x`
          ],
          correctIndex: 0,
          explanation: tex`Áp dụng công thức với cận trên hằng số $v(x) = 5 \implies v'(x) = 0$ và cận dưới $u(x) = \cos x \implies u'(x) = -\sin x$: $F'(x) = e^{25}\cdot 0 - e^{\cos^2 x}\cdot (-\sin x) = +e^{\cos^2 x}\sin x$ (hai dấu trừ nhân nhau thành dấu cộng!).`
        },
        {
          id: 'calc1-ch6-q6-lhopital-int',
          question: tex`Giá trị của giới hạn $L = \lim_{x \to 0} \frac{\int_0^{x^2} \cos(t^2)\,dt}{x^2}$ bằng bao nhiêu?`,
          options: [
            tex`0`,
            tex`1`,
            tex`2`,
            tex`\frac{1}{2}`
          ],
          correctIndex: 1,
          explanation: tex`Khi $x \to 0$, giới hạn có dạng $\frac{0}{0}$. Áp dụng quy tắc L'Hôpital kết hợp đạo hàm tích phân theo cận trên $v(x) = x^2$: $L = \lim_{x \to 0} \frac{\cos((x^2)^2)\cdot (x^2)'}{(x^2)'} = \lim_{x \to 0} \frac{\cos(x^4)\cdot 2x}{2x} = \lim_{x \to 0} \cos(x^4) = \cos 0 = 1$.`
        }
      ]
    },

    // =========================================================================
    // 4. TÍCH PHÂN SUY RỘNG LOẠI 1 (CẬN VÔ CỰC) & CÁC TIÊU CHUẨN HỘI TỤ
    // =========================================================================
    {
      id: 'calc1-ch6-improper-type1',
      kind: 'main',
      courseId: 'calc1',
      chapterId: 'calc1-ch6-definite-improper-integrals',
      order: 4,
      universityTopic: 'Giải tích 1 — Tích phân suy rộng loại 1 (Cận vô cực) & Tiêu chuẩn hội tụ',
      title: 'Tích phân Suy rộng Loại 1 (Cận vô cực) & Các Tiêu chuẩn Hội tụ',
      shortTitle: 'Suy rộng loại 1 (Cận ±∞)',
      level: 'nang-cao',
      formulaLatex: tex`\int_a^{+\infty} f(x)\,dx = \lim_{b \to +\infty} \int_a^b f(x)\,dx; \qquad \int_a^{+\infty} \frac{dx}{x^\alpha} \text{ hội tụ } \iff \alpha > 1 \quad (a > 0)`,
      conditionsLatex: tex`f(x) \text{ khả tích trên mọi đoạn hữu hạn } [a, b] \text{ với } b > a`,
      plainLanguage: tex`Khi một (hoặc cả hai) cận tích phân kéo dài ra tận vô cực $+\infty$, ta không được phép thế chữ $\infty$ như một con số bình thường mà phải thay cận trên bằng chữ $b$, tính tích phân hữu hạn trên $[a, b]$ rồi mới cho $b \to +\infty$. Nếu giới hạn ra một **số thực hữu hạn** thì tích phân **hội tụ**; nếu ra $\pm\infty$ hoặc không tồn tại thì **phân kỳ**. Thước đo chuẩn quan trọng nhất là $\int_1^{+\infty} \frac{dx}{x^\alpha}$: chỉ hội tụ khi số mũ ở mẫu **lớn hơn hẳn 1** ($\alpha > 1$)!`,
      miniExampleLatex: tex`\int_1^{+\infty} \frac{dx}{x^2} = \lim_{b \to +\infty} \left[-\frac{1}{x}\right]_1^b = \lim_{b \to +\infty} \left(-\frac{1}{b} + 1\right) = 1 \quad (\text{Hội tụ, } \alpha = 2 > 1)`,
      miniExampleNote: tex`Ngược lại $\int_1^{+\infty} \frac{dx}{x}$ ($\alpha = 1$) cho $\lim_{b \to +\infty} \ln b = +\infty$ nên **phân kỳ**!`,
      variants: [
        {
          title: 'Tích phân trên toàn trục thực (-∞, +∞): Phải tách thành 2 giới hạn ĐỘC LẬP!',
          latex: tex`\int_{-\infty}^{+\infty} f(x)\,dx = \lim_{A \to -\infty} \int_A^c f(x)\,dx + \lim_{B \to +\infty} \int_c^B f(x)\,dx`,
          note: tex`Chỉ hội tụ khi **CẢ HAI** giới hạn độc lập theo $A \to -\infty$ và $B \to +\infty$ cùng hữu hạn! Cấm tuyệt đối gộp chung thành $\lim_{R \to +\infty} \int_{-R}^{R} f(x)\,dx$ (đó chỉ là giá trị chính Cauchy, ví dụ $\int_{-\infty}^{+\infty} x\,dx$ phân kỳ dù $\int_{-R}^R x\,dx = 0$!).`
        },
        {
          title: 'Tiêu chuẩn So sánh Bất đẳng thức & So sánh Tương đương (Hàm không âm f, g ≥ 0)',
          latex: tex`\begin{cases} 0 \le f(x) \le g(x)\!: \quad \int_a^{+\infty} g \text{ HT} \implies \int_a^{+\infty} f \text{ HT}; \quad \int_a^{+\infty} f \text{ PK} \implies \int_a^{+\infty} g \text{ PK} \\ f(x) \sim \frac{C}{x^\alpha} \; (C > 0,\; x \to +\infty) \implies \int_a^{+\infty} f(x)\,dx \text{ cùng bản chất với } \int_a^{+\infty} \frac{dx}{x^\alpha} \; (\text{HT} \iff \alpha > 1) \end{cases}`,
          note: tex`Chỉ cần giữ lại bậc cao nhất của $x$ ở tử và mẫu khi $x \to +\infty$ để tìm mũ hiệu dụng $\alpha = \deg(\text{mẫu}) - \deg(\text{tử})$ rồi so với số $1$!`
        },
        {
          title: 'Hội tụ Tuyệt đối & Tiêu chuẩn Dirichlet cho hàm đổi dấu (Chứa sin x, cos x)',
          latex: tex`\int_a^{+\infty} |f(x)|\,dx \text{ HT} \implies \int_a^{+\infty} f(x)\,dx \text{ HT}; \qquad \text{Dirichlet: } \left|\int_a^B f\right| \le M \text{ và } g(x) \searrow 0 \implies \int_a^{+\infty} f(x)g(x)\,dx \text{ HT}`,
          note: tex`Ví dụ kinh điển: $\int_1^{+\infty} \frac{\sin x}{x^\alpha}\,dx$ hội tụ tuyệt đối khi $\alpha > 1$, và **bán hội tụ** (hội tụ có điều kiện nhờ tiêu chuẩn Dirichlet vì $|\int_1^B \sin x\,dx| \le 2$ và $\frac{1}{x^\alpha} \searrow 0$) khi $0 < \alpha \le 1$!`
        }
      ],
      patternRecognition: [
        tex`Cận tích phân có chứa $+\infty$, $-\infty$ hoặc cả hai $-\infty$ đến $+\infty$.`,
        tex`Đề bài yêu cầu **"Tính tích phân suy rộng"** $\longrightarrow$ dùng định nghĩa giới hạn $\lim_{b \to +\infty} \int_a^b$.`,
        tex`Đề bài yêu cầu **"Xét sự hội tụ / Tìm tham số $\alpha$ để tích phân hội tụ"** mà hàm phức tạp không tính được nguyên hàm $\longrightarrow$ dùng ngay Tiêu chuẩn tương đương với $\frac{1}{x^\alpha}$ khi $x \to +\infty$ (hoặc tiêu chuẩn so sánh / Dirichlet).`
      ],
      patternKeywords: [
        'tich phan suy rong loai 1',
        'can vo cuc',
        'tich phan Riemann suy rong 1/x^alpha',
        'tieu chuan so sanh tuong duong',
        'tieu chuan Dirichlet Abel',
        'hoi tu va phan ky'
      ],
      examTips: [
        tex`Khẩu quyết chống nhầm ngược chiều giữa Loại 1 ($x \to +\infty$) và Loại 2 ($x \to c$): Ở **vô cực (Loại 1)** muốn diện tích đuôi ép nhỏ về hữu hạn thì mẫu phải lớn thật nhanh $\implies$ cần **$\alpha > 1$**! (Ngược lại ở Loại 2 sát điểm kỳ dị $c$ sẽ là $\alpha < 1$).`,
        tex`Trước khi áp dụng tiêu chuẩn so sánh hay tương đương, BẮT BUỘC phải kiểm tra điều kiện **hàm dương** ($f(x) > 0$ với $x$ đủ lớn)! Nếu hàm có $\sin x, \cos x$ đổi dấu thì KHÔNG ĐƯỢC dùng tương đương trực tiếp mà phải xét trị tuyệt đối hoặc dùng Dirichlet!`,
        tex`Ngoài họ chuẩn $\frac{1}{x^\alpha}$, hãy thuộc thêm tích phân Bertrand ở vô cực: $\int_2^{+\infty} \frac{dx}{x^\alpha \ln^\beta x}$ hội tụ $\iff$ ($\alpha > 1$, $\beta$ tùy ý) HOẶC ($\alpha = 1$ và $\beta > 1$).`
      ],
      classicMistakes: [
        tex`Gộp hai cận vô cực $\int_{-\infty}^{+\infty} f(x)\,dx = \lim_{R \to +\infty} \int_{-R}^R f(x)\,dx$ rồi dùng tính chất hàm lẻ kết luận $\int_{-\infty}^{+\infty} \frac{x}{x^2 + 1}\,dx = 0$ — SAI NGHIÊM TRỌNG! Tách riêng $\int_0^{+\infty} \frac{x}{x^2+1}\,dx = +\infty$ nên tích phân này **phân kỳ**!`,
        tex`Nhầm lẫn mốc hội tụ $\alpha \ge 1$ với $\alpha > 1$: tại biên giới **$\alpha = 1$**, tích phân $\int_1^{+\infty} \frac{dx}{x}$ luôn **PHÂN KỲ**!`,
        tex`Áp dụng tiêu chuẩn tương đương $f(x) \sim g(x)$ cho hàm đổi dấu (không giữ dấu dương).`
      ],
      prerequisiteIds: [
        'pre-lim-infinity-rules',
        'pre-lim-infinitesimals-basic',
        'pre-int-basic-table',
        'pre-trig-inverse',
        'pre-pow-zero-neg-frac'
      ],
      relatedFormulaIds: [
        'calc1-ch6-riemann-newton-leibniz',
        'calc1-ch6-improper-type2',
        'calc1-ch6-euler-gamma-beta'
      ],
      workedExamples: [
        {
          id: 'calc1-ch6-ex7-imp1-both-inf',
          difficulty: 'trung-binh',
          title: 'Tính tích phân suy rộng trên toàn trục thực (-∞, +∞) qua hai giới hạn độc lập',
          problemStatement: tex`Tính tích phân suy rộng (hoặc xét sự hội tụ của) $I = \int_{-\infty}^{+\infty} \frac{dx}{x^2 + 2x + 5}$.`,
          problemLatex: tex`I = \int_{-\infty}^{+\infty} \frac{dx}{x^2 + 2x + 5}`,
          goalSummary: tex`Hoàn thành bình phương mẫu số thành $(x + 1)^2 + 2^2$, tách tại $c = -1$ thành tổng hai tích phân suy rộng độc lập ở $-\infty$ và $+\infty$, tính từng giới hạn để kết luận hội tụ.`,
          finalAnswerLatex: tex`I = \frac{\pi}{2} \quad (\text{Hội tụ})`,
          steps: [
            {
              stepIndex: 1,
              title: 'Hoàn thành bình phương mẫu số bậc hai',
              actionTag: 'Hoàn thành bình phương',
              latex: tex`x^2 + 2x + 5 = (x^2 + 2x + 1) + 4 = \hlR{(x + 1)^2 + 2^2} > 0, \quad \forall x \in \mathbb{R}`,
              transitionLabel: 'Đề bài có cả hai cận -∞ và +∞',
              explanation: tex`Ta biến đổi mẫu số thành $(x + 1)^2 + 2^2 \ge 4 > 0$ với mọi $x \in \mathbb{R}$, xác nhận hàm dưới dấu tích phân hoàn toàn liên tục trên toàn trục số $(-\infty, +\infty)$ (không bị vướng điểm kỳ dị loại 2 nào ở giữa!).`,
              narrationText: 'Trước tiên ta hoàn thành bình phương mẫu số thành x cộng 1 tất cả bình cộng 2 bình phương. Mẫu số luôn lớn hơn hoặc bằng 4 nên hàm số liên tục trên toàn bộ trục số thực.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-id-square-sum',
                  role: 'prerequisite',
                  whyUsed: 'Hằng đẳng thức x² + 2x + 1 = (x + 1)².',
                  mappings: [
                    { symbolLatex: tex`x^2 + 2x + 5`, expressionLatex: tex`(x + 1)^2 + 2^2`, note: 'Dạng chuẩn u² + a² với a = 2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Khi cận chạy từ $-\infty$ đến $+\infty$, luôn phải kiểm tra mẫu số có nghiệm thực nào không!`,
                whyThisStep: tex`Nếu mẫu có nghiệm thực (như $x^2 - 4 = 0$ tại $x = \pm 2$), bài toán sẽ vừa là suy rộng loại 1 vừa là suy rộng loại 2! Ở đây mẫu luôn dương nên chỉ thuần túy là loại 1.`,
                pitfallToAvoid: tex`Viết $4 = 2^2$ để lát nữa không quên hệ số $\frac{1}{a} = \frac{1}{2}$ trước $\arctan$.`
              }
            },
            {
              stepIndex: 2,
              title: 'Tách tích phân (-∞, +∞) tại điểm c = -1 thành hai tích phân suy rộng độc lập',
              actionTag: 'Tách hai cận vô cực',
              latex: tex`I = \underbrace{\int_{\hlT{-\infty}}^{\hlA{-1}} \frac{dx}{(x + 1)^2 + 2^2}}_{I_1} + \underbrace{\int_{\hlA{-1}}^{\hlT{+\infty}} \frac{dx}{(x + 1)^2 + 2^2}}_{I_2}`,
              transitionLabel: 'Chọn điểm chia thông minh c = -1',
              explanation: tex`Theo định nghĩa tích phân trên $(-\infty, +\infty)$, ta bắt buộc tách tại một điểm thực $c$ bất kỳ thành $I_1$ và $I_2$. Chọn $c = -1$ là khôn ngoan nhất vì tại $x = -1$ thì $x + 1 = 0 \implies \arctan 0 = 0$ cực dễ tính!`,
              narrationText: 'Theo định nghĩa tích phân suy rộng có cả hai cận vô cực, ta bắt buộc phải tách thành tổng hai tích phân độc lập. Ta chọn điểm chia tại x bằng âm 1 để làm triệt tiêu biểu thức x cộng 1 tại cận ghép.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch6-improper-type1',
                  role: 'primary',
                  whyUsed: 'Định nghĩa bắt buộc cho tích phân hai cận vô cực: tách thành tổng hai tích phân một cận vô cực.',
                  mappings: [
                    { symbolLatex: tex`c`, expressionLatex: tex`-1`, note: 'Điểm chia thực tùy ý (chọn c = -1 tối ưu nhất)' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hai cận đều là vô cực $(-\infty$ và $+\infty)$.`,
                whyThisStep: tex`Bạn chọn $c = 0$ vẫn hoàn toàn đúng, nhưng chọn $c = -1$ làm $\arctan\frac{-1+1}{2} = \arctan 0 = 0$ đẹp hơn hẳn $\arctan\frac{1}{2}$!`,
                pitfallToAvoid: tex`TUYỆT ĐỐI không viết $\lim_{b \to +\infty} \int_{-b}^{b}$ trong bài thi tự luận vì chưa chứng minh tích phân đã hội tụ!`
              }
            },
            {
              stepIndex: 3,
              title: 'Tìm một nguyên hàm chung F(x) của hàm dưới dấu tích phân',
              actionTag: 'Tìm nguyên hàm F(x)',
              latex: tex`F(x) = \int \frac{d(x + 1)}{(x + 1)^2 + 2^2} = \hlR{\frac{1}{2}\arctan\left(\frac{x + 1}{2}\right)}`,
              transitionLabel: 'Áp dụng ∫ du/(u² + a²) = (1/a)arctan(u/a)',
              explanation: tex`Tìm sẵn một nguyên hàm $F(x) = \frac{1}{2}\arctan\left(\frac{x + 1}{2}\right)$ để dùng chung cho cả hai giới hạn $I_1$ và $I_2$.`,
              narrationText: 'Tìm sẵn nguyên hàm chung F x cho hàm dưới dấu tích phân, ta được một phần hai arctan của x cộng 1 tất cả chia 2.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Nguyên hàm cơ bản dạng 1/(u² + a²) với u = x + 1, a = 2.',
                  mappings: [
                    { symbolLatex: tex`\frac{1}{a}\arctan\frac{u}{a}`, expressionLatex: tex`\frac{1}{2}\arctan\left(\frac{x + 1}{2}\right)`, note: 'Nguyên hàm F(x)' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cả $I_1$ và $I_2$ có chung hàm dưới dấu tích phân.`,
                whyThisStep: tex`Tính nguyên hàm $F(x)$ ra trước giúp hai dòng giới hạn phía sau cực kỳ gọn gàng.`,
                pitfallToAvoid: tex`Nhớ hệ số $\frac{1}{2}$ đứng trước $\arctan$.`
              }
            },
            {
              stepIndex: 4,
              title: 'Tính tích phân suy rộng thứ hai I₂ qua giới hạn B → +∞',
              actionTag: 'Tính giới hạn B → +∞',
              latex: tex`I_2 = \lim_{B \to +\infty} \Big[F(x)\Big]_{-1}^B = \lim_{B \to +\infty} \left[\frac{1}{2}\arctan\left(\frac{B + 1}{2}\right) - \frac{1}{2}\arctan(0)\right] = \frac{1}{2}\cdot \hlA{\frac{\pi}{2}} - 0 = \hlR{\frac{\pi}{4}}`,
              transitionLabel: 'Khi B → +∞ thì (B+1)/2 → +∞ ⇒ arctan → π/2',
              explanation: tex`Khi $B \to +\infty$ thì $\frac{B + 1}{2} \to +\infty$, mà $\lim_{u \to +\infty} \arctan u = \frac{\pi}{2}$. Còn $\arctan(0) = 0$. Vậy $I_2 = \frac{1}{2}\cdot\frac{\pi}{2} = \frac{\pi}{4}$ (hữu hạn $\implies I_2$ hội tụ!).`,
              narrationText: 'Tính I 2 bằng giới hạn khi B tiến ra dương vô cực của F tại B trừ F tại âm 1. Khi B ra dương vô cực thì arctan tiến tới pi chia 2, nhân với một phần hai ta được I 2 bằng pi chia 4 hữu hạn.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch6-improper-type1',
                  role: 'primary',
                  whyUsed: 'Định nghĩa tích phân suy rộng cận trên +∞ qua giới hạn B → +∞.',
                  mappings: [
                    { symbolLatex: tex`b`, expressionLatex: tex`B \to +\infty`, note: 'Cận trên tiến ra dương vô cực' }
                  ]
                },
                {
                  formulaId: 'pre-trig-inverse',
                  role: 'prerequisite',
                  whyUsed: 'Giới hạn ngang (tiệm cận ngang) của hàm arctan: lim_{u → +∞} arctan u = +π/2.',
                  mappings: [
                    { symbolLatex: tex`\lim_{u \to +\infty} \arctan u`, expressionLatex: tex`\frac{\pi}{2}`, note: 'Tiệm cận ngang bên phải' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Giới hạn cơ bản sống còn của Chương 6: $\lim_{u \to +\infty} \arctan u = +\frac{\pi}{2}$ và $\lim_{u \to -\infty} \arctan u = -\frac{\pi}{2}$!`,
                whyThisStep: tex`Xác nhận nhánh bên phải $I_2$ hội tụ về số thực $\frac{\pi}{4}$.`,
                pitfallToAvoid: tex`Đừng viết ký hiệu sai chuẩn toán học kiểu $\arctan(+\infty)$ trong bài thi tự luận; hãy viết chuẩn dưới dấu $\lim_{B \to +\infty}$!`
              }
            },
            {
              stepIndex: 5,
              title: 'Tính tích phân suy rộng thứ nhất I₁ qua giới hạn A → -∞',
              actionTag: 'Tính giới hạn A → -∞',
              latex: tex`I_1 = \lim_{A \to -\infty} \Big[F(x)\Big]_A^{-1} = \lim_{A \to -\infty} \left[\frac{1}{2}\arctan(0) - \frac{1}{2}\arctan\left(\frac{A + 1}{2}\right)\right] = 0 - \frac{1}{2}\cdot\left(\hlM{-\frac{\pi}{2}}\right) = \hlR{\frac{\pi}{4}}`,
              transitionLabel: 'Khi A → -∞ thì (A+1)/2 → -∞ ⇒ arctan → -π/2',
              explanation: tex`Tại cận trên $x = -1$ được $0$, trừ đi cận dưới tại $x = A$. Khi $A \to -\infty$ thì $\frac{A + 1}{2} \to -\infty \implies \arctan\left(\frac{A + 1}{2}\right) \to -\frac{\pi}{2}$. Hai dấu trừ nhân nhau cho $I_1 = +\frac{\pi}{4}$ (hội tụ!).`,
              narrationText: 'Tính I 1 bằng giới hạn khi A tiến ra âm vô cực của F tại âm 1 trừ F tại A. Khi A tiến ra âm vô cực thì arctan tiến tới âm pi chia 2. Lấy 0 trừ đi một phần hai nhân âm pi chia 2, ta cũng thu được cộng pi chia 4 hữu hạn.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch6-improper-type1',
                  role: 'primary',
                  whyUsed: 'Định nghĩa tích phân suy rộng cận dưới -∞ qua giới hạn A → -∞.',
                  mappings: [
                    { symbolLatex: tex`A`, expressionLatex: tex`A \to -\infty`, note: 'Cận dưới tiến ra âm vô cực' }
                  ]
                },
                {
                  formulaId: 'pre-trig-inverse',
                  role: 'prerequisite',
                  whyUsed: 'Giới hạn của hàm arctan tại âm vô cực: lim_{u → -∞} arctan u = -π/2.',
                  mappings: [
                    { symbolLatex: tex`\lim_{u \to -\infty} \arctan u`, expressionLatex: tex`-\frac{\pi}{2}`, note: 'Tiệm cận ngang bên trái' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dấu trừ của cận dưới $- F(A)$ gặp dấu trừ của $-\frac{\pi}{2}$ biến thành $+\frac{\pi}{4} > 0$!`,
                whyThisStep: tex`Hàm dưới dấu tích phân dương hoàn toàn nên cả $I_1$ và $I_2$ bắt buộc phải dương!`,
                pitfallToAvoid: tex`Nếu quên dấu âm của $\lim_{u \to -\infty}\arctan u = -\frac{\pi}{2}$, bạn sẽ ra $I_1 = -\frac{\pi}{4} < 0$ và cộng lại ra $0$ sai bét!`
              }
            },
            {
              stepIndex: 6,
              title: 'Tổng hợp hai tích phân hội tụ và kết luận giá trị I',
              actionTag: 'Kết luận hội tụ',
              latex: tex`I = I_1 + I_2 = \frac{\pi}{4} + \frac{\pi}{4} = \hlR{\frac{\pi}{2}} \quad (\text{Tích phân hội tụ})`,
              transitionLabel: 'Cả I₁ và I₂ đều hội tụ hữu hạn',
              explanation: tex`Vì cả $I_1$ và $I_2$ đều hội tụ hữu hạn nên tích phân đã cho hội tụ và có giá trị $I = \frac{\pi}{4} + \frac{\pi}{4} = \frac{\pi}{2}$.`,
              narrationText: 'Vì cả hai tích phân I 1 và I 2 đều hội tụ hữu hạn, tích phân suy rộng ban đầu hội tụ và có giá trị bằng pi chia 4 cộng pi chia 4 bằng pi chia 2.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch6-improper-type1',
                  role: 'primary',
                  whyUsed: 'Kết luận sự hội tụ và tổng giá trị trên (-∞, +∞).',
                  mappings: [
                    { symbolLatex: tex`I_1 + I_2`, expressionLatex: tex`\frac{\pi}{4} + \frac{\pi}{4} = \frac{\pi}{2}`, note: 'Tổng hai nhánh đối xứng quanh x = -1' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đồ thị $y = \frac{1}{(x+1)^2 + 4}$ đối xứng qua đường thẳng $x = -1$, nên hai nhánh $I_1$ và $I_2$ có diện tích bằng hệt nhau ($\frac{\pi}{4}$).`,
                whyThisStep: tex`Hoàn chỉnh cả hai vế yêu cầu: khẳng định hội tụ và nêu đúng giá trị $\frac{\pi}{2}$.`,
                pitfallToAvoid: tex`Nếu một trong hai nhánh ra $\pm\infty$, phải kết luận ngay cả tích phân $I$ **phân kỳ** (không bao giờ được lấy $+\infty - \infty = 0$!).`
              }
            }
          ]
        },
        {
          id: 'calc1-ch6-ex8-imp1-equiv',
          difficulty: 'kho',
          title: 'Xét sự hội tụ của tích phân suy rộng loại 1 bằng Tiêu chuẩn Tương đương khi x → +∞',
          problemStatement: tex`Xét sự hội tụ của tích phân suy rộng $I = \int_1^{+\infty} \frac{\ln\left(1 + \frac{1}{x}\right)}{\sqrt{x^2 + 3x + 1}}\,dx$.`,
          problemLatex: tex`I = \int_1^{+\infty} \frac{\ln\left(1 + \frac{1}{x}\right)}{\sqrt{x^2 + 3x + 1}}\,dx`,
          goalSummary: tex`Kiểm tra hàm dương trên $[1, +\infty)$, tìm hàm tương đương của tử và mẫu khi $x \to +\infty$ để quy về dạng chuẩn $\frac{1}{x^2}$, đối chiếu $\alpha = 2 > 1$ kết luận tích phân hội tụ.`,
          finalAnswerLatex: tex`I \text{ hội tụ (vì } f(x) \sim \frac{1}{x^2} \text{ khi } x \to +\infty,\; \alpha = 2 > 1\text{)}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Kiểm tra tính liên tục và dấu dương của hàm dưới tích phân trên [1, +∞)',
              actionTag: 'Kiểm tra hàm dương',
              latex: tex`f(x) = \frac{\ln\left(1 + \frac{1}{x}\right)}{\sqrt{x^2 + 3x + 1}} \text{ liên tục và } \hlR{f(x) > 0, \quad \forall x \in [1, +\infty)}`,
              transitionLabel: 'Điều kiện tiên quyết để dùng Tiêu chuẩn Tương đương',
              explanation: tex`Với mọi $x \ge 1$: ta có $1 + \frac{1}{x} > 1 \implies \ln\left(1 + \frac{1}{x}\right) > \ln 1 = 0$, và mẫu $\sqrt{x^2 + 3x + 1} > 0$. Vậy $f(x)$ liên tục và **dương nghiêm ngặt** trên $[1, +\infty)$ (chỉ có duy nhất điểm suy rộng là $+\infty$).`,
              narrationText: 'Bước đầu tiên bắt buộc trước khi dùng tiêu chuẩn tương đương: kiểm tra thấy với mọi x lớn hơn hoặc bằng 1, cả tử số lô-ga-rít lẫn mẫu số căn thức đều liên tục và dương nghiêm ngặt.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch6-improper-type1',
                  role: 'primary',
                  whyUsed: 'Kiểm tra điều kiện hàm không âm f(x) > 0 của tiêu chuẩn so sánh tương đương.',
                  mappings: [
                    { symbolLatex: tex`f(x)`, expressionLatex: tex`\frac{\ln(1 + 1/x)}{\sqrt{x^2 + 3x + 1}}`, note: 'Hàm dương trên [1, +∞)' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đề bài chỉ hỏi "Xét sự hội tụ", không bắt tính ra con số giá trị cụ thể!`,
                whyThisStep: tex`Trong bài tự luận đại học, nếu quên viết dòng "$f(x) > 0$ với mọi $x \ge 1$" mà dùng luôn dấu tương đương $\sim$ thì sẽ bị trừ ngay $0.25$ điểm điều kiện!`,
                pitfallToAvoid: tex`Luôn kiểm tra tại cận dưới $x = 1$ xem mẫu có bằng $0$ không: $\sqrt{1 + 3 + 1} = \sqrt{5} \neq 0$, an toàn tuyệt đối!`
              }
            },
            {
              stepIndex: 2,
              title: 'Tìm VCB tương đương của tử số ln(1 + 1/x) khi x → +∞',
              actionTag: 'Tương đương tử số',
              latex: tex`x \to +\infty \implies u = \frac{1}{x} \to 0 \implies \ln\left(1 + \hlT{\frac{1}{x}}\right) \sim \hlR{\frac{1}{x}}`,
              transitionLabel: 'Áp dụng ln(1 + u) ~ u khi u → 0',
              explanation: tex`Khi $x \to +\infty$ thì đại lượng $u = \frac{1}{x} \to 0$. Áp dụng công thức vô cùng bé tương đương $\ln(1 + u) \sim u$ khi $u \to 0$, ta được $\ln\left(1 + \frac{1}{x}\right) \sim \frac{1}{x}$.`,
              narrationText: 'Xét tử số khi x tiến ra dương vô cực: đại lượng một trên x tiến về 0, áp dụng vô cùng bé tương đương ln của 1 cộng u tương đương với u, ta có tử số tương đương với một trên x.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-lim-infinitesimals-basic',
                  role: 'prerequisite',
                  whyUsed: 'Công thức VCB tương đương ln(1 + u) ~ u khi u → 0.',
                  mappings: [
                    { symbolLatex: tex`u`, expressionLatex: tex`\frac{1}{x} \to 0`, note: 'Khi x → +∞' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cấu trúc $\ln(1 + \text{đại lượng tiến về } 0)$, $\sin(\frac{1}{x})$, $e^{1/x} - 1$ khi $x \to +\infty$.`,
                whyThisStep: tex`Thay hàm logarit phức tạp bằng lũy thừa sơ cấp $\frac{1}{x}$.`,
                pitfallToAvoid: tex`Chỉ được dùng $\ln(1 + u) \sim u$ khi $u \to 0$ (ở đây $\frac{1}{x} \to 0$ chuẩn xác; đừng dùng nhầm cho $\ln(1 + x)$ khi $x \to +\infty$!).`
              }
            },
            {
              stepIndex: 3,
              title: 'Tìm VCL tương đương của mẫu số √(x² + 3x + 1) khi x → +∞',
              actionTag: 'Tương đương mẫu số',
              latex: tex`\sqrt{\hlA{x^2} + 3x + 1} = x\sqrt{1 + \frac{3}{x} + \frac{1}{x^2}} \sim \hlR{x} \quad (x \to +\infty)`,
              transitionLabel: 'Giữ bậc cao nhất x² trong căn (x > 0)',
              explanation: tex`Đặt bậc cao nhất $x^2$ ra khỏi căn (với $x \ge 1 > 0$ thì $\sqrt{x^2} = x$). Khi $x \to +\infty$, $\frac{3}{x} \to 0$ và $\frac{1}{x^2} \to 0$ nên $\sqrt{1 + \frac{3}{x} + \frac{1}{x^2}} \to 1$, suy ra mẫu số tương đương với $x$.`,
              narrationText: 'Xét mẫu số khi x tiến ra dương vô cực: chỉ giữ lại số hạng bậc cao nhất x bình phương dưới dấu căn, khai căn với x dương ta được mẫu số tương đương với x.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-lim-infinity-rules',
                  role: 'prerequisite',
                  whyUsed: 'Quy tắc ngắt bỏ vô cùng lớn bậc thấp khi x → +∞.',
                  mappings: [
                    { symbolLatex: tex`\sqrt{x^2 + 3x + 1}`, expressionLatex: tex`\sqrt{x^2} = x`, note: 'Bậc hiệu dụng của mẫu là bậc 1' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đa thức dưới căn bậc $k$ khi $x \to +\infty$: bậc tương đương bằng (Bậc cao nhất trong căn) chia cho $k$ (ở đây $\frac{2}{2} = 1$).`,
                whyThisStep: tex`Rút gọn cả cái căn tam thức bậc hai thành chữ $x$ đơn giản.`,
                pitfallToAvoid: tex`Nhớ lấy căn của mũ $2$: $\sqrt{x^2} = x$ (bậc $1$, đừng ghi nhầm tương đương với $x^2$!).`
              }
            },
            {
              stepIndex: 4,
              title: 'Ghép tương đương của thương f(x) về dạng chuẩn 1 / x^α',
              actionTag: 'Lập hàm tương đương g(x)',
              latex: tex`f(x) = \frac{\ln\left(1 + \frac{1}{x}\right)}{\sqrt{x^2 + 3x + 1}} \sim \frac{\hlA{\frac{1}{x}}}{\hlA{x}} = \hlR{\frac{1}{x^2}} = g(x) \quad (x \to +\infty)`,
              transitionLabel: 'Chia (1/x) cho x được 1/x²',
              explanation: tex`Phép tương đương bảo toàn qua phép nhân và phép chia, nên $f(x) \sim \frac{1/x}{x} = \frac{1}{x^2}$ khi $x \to +\infty$ (với $g(x) = \frac{1}{x^2} > 0$ trên $[1, +\infty)$).`,
              narrationText: 'Chia tương đương của tử cho tương đương của mẫu: lấy một trên x chia cho x, ta thu được hàm f x tương đương với g x bằng một trên x bình phương khi x tiến ra dương vô cực.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch6-improper-type1',
                  role: 'primary',
                  whyUsed: 'Đưa f(x) tương đương với hàm chuẩn Riemann g(x) = 1 / x^α.',
                  mappings: [
                    { symbolLatex: tex`g(x)`, expressionLatex: tex`\frac{1}{x^2}`, note: 'Hàm mẫu so sánh dương' },
                    { symbolLatex: tex`\alpha`, expressionLatex: tex`2`, note: 'Số mũ α = 2' }
                  ]
                },
                {
                  formulaId: 'pre-arith-frac-muldiv',
                  role: 'prerequisite',
                  whyUsed: 'Chia phân số (1/x) / x = 1 / x².',
                  mappings: [
                    { symbolLatex: tex`\frac{1/x}{x}`, expressionLatex: tex`\frac{1}{x^2}`, note: 'Nhân x xuống mẫu' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Phép tương đương được phép dùng thoải mái cho **tích** và **thương** (chỉ cấm dùng trong tổng – hiệu bị triệt tiêu!).`,
                whyThisStep: tex`Lộ diện rõ số mũ quyết định $\alpha = 2$.`,
                pitfallToAvoid: tex`Cẩn thận phép chia phân số tầng: $\frac{1/x}{x} = \frac{1}{x^2}$, đừng rút gọn nhầm thành $\frac{x}{x} = 1$!`
              }
            },
            {
              stepIndex: 5,
              title: 'Xét sự hội tụ của tích phân Riemann chuẩn ∫₁^(+∞) (1/x²) dx',
              actionTag: 'Đối chiếu mốc α > 1',
              latex: tex`\int_1^{+\infty} \frac{dx}{x^{\hlA{2}}} \text{ \hlR{hội tụ}} \qquad (\text{vì } \alpha = \hlA{2} > 1)`,
              transitionLabel: 'Tiêu chuẩn Riemann loại 1: hội tụ ⇔ α > 1',
              explanation: tex`Tích phân Riemann suy rộng loại 1 $\int_1^{+\infty} \frac{dx}{x^\alpha}$ có số mũ $\alpha = 2 > 1$, nên hội tụ.`,
              narrationText: 'Đối chiếu với tích phân Riemann chuẩn loại 1 từ 1 đến dương vô cực của một trên x mũ alpha: vì số mũ alpha bằng 2 lớn hơn 1 nên tích phân chuẩn này hội tụ.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch6-improper-type1',
                  role: 'primary',
                  whyUsed: 'Định lý chuẩn: ∫_a^(+∞) dx / x^α (a > 0) hội tụ khi và chỉ khi α > 1.',
                  mappings: [
                    { symbolLatex: tex`\alpha`, expressionLatex: tex`2 > 1`, note: 'Thỏa mãn điều kiện hội tụ ở +∞' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đang xét cận $+\infty$ (Loại 1) $\implies$ cần $\alpha > 1$ để hội tụ.`,
                whyThisStep: tex`Khẳng định bản chất của tích phân mẫu trước khi suy ra tích phân đề bài.`,
                pitfallToAvoid: tex`Đừng nhầm với $\alpha < 1$ của tích phân suy rộng Loại 2!`
              }
            },
            {
              stepIndex: 6,
              title: 'Áp dụng Tiêu chuẩn So sánh Tương đương kết luận cho I',
              actionTag: 'Kết luận hội tụ',
              latex: tex`\text{Theo tiêu chuẩn so sánh tương đương} \implies \hlR{I = \int_1^{+\infty} \frac{\ln\left(1 + \frac{1}{x}\right)}{\sqrt{x^2 + 3x + 1}}\,dx \text{ hội tụ}}`,
              transitionLabel: 'f(x), g(x) > 0 và f(x) ~ g(x) khi x → +∞',
              explanation: tex`Vì $f(x) > 0$, $g(x) = \frac{1}{x^2} > 0$ trên $[1, +\infty)$, $f(x) \sim g(x)$ khi $x \to +\infty$ và $\int_1^{+\infty} g(x)\,dx$ hội tụ, theo tiêu chuẩn so sánh tương đương ta kết luận tích phân $I$ **hội tụ**.`,
              narrationText: 'Theo tiêu chuẩn so sánh tương đương cho hai hàm dương, vì tích phân của một trên x bình phương hội tụ nên tích phân I ban đầu cũng hội tụ.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch6-improper-type1',
                  role: 'primary',
                  whyUsed: 'Tiêu chuẩn so sánh tương đương: hai hàm dương tương đương tại +∞ có tích phân suy rộng cùng tính chất hội tụ/phân kỳ.',
                  mappings: [
                    { symbolLatex: tex`f(x) \sim g(x)`, expressionLatex: tex`f(x) \sim \frac{1}{x^2}`, note: 'Cùng hội tụ' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đủ bộ 3 câu lập luận vàng cho bài tự luận đạt điểm tuyệt đối: (1) $f, g > 0$; (2) $f(x) \sim \frac{1}{x^2}$ khi $x \to +\infty$; (3) $\int_1^{+\infty} \frac{dx}{x^2}$ hội tụ do $\alpha = 2 > 1 \implies I$ hội tụ.`,
                whyThisStep: tex`Chặt chẽ không một giáo viên khó tính nào có thể bắt bẻ.`,
                pitfallToAvoid: tex`Lưu ý: hai tích phân cùng hội tụ nhưng **giá trị của chúng KHÔNG bằng nhau** ($I$ không bằng $\int_1^{+\infty} \frac{dx}{x^2} = 1$ đâu nhé!).`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'calc1-ch6-q7-imp1-param',
          question: tex`Tích phân suy rộng loại 1 $I = \int_1^{+\infty} \frac{x + 2}{x^3 + \sqrt{x}}\,dx$ có tính chất nào sau đây?`,
          options: [
            tex`Hội tụ (vì khi $x \to +\infty$, hàm dương và tương đương với $\frac{1}{x^2}$, có $\alpha = 2 > 1$)`,
            tex`Phân kỳ (vì có $\sqrt{x}$ ở mẫu số với mũ $\frac{1}{2} < 1$)`,
            tex`Phân kỳ (vì tương đương với $\frac{1}{x}$ khi $x \to +\infty$)`,
            tex`Hội tụ về $0$`
          ],
          correctIndex: 0,
          explanation: tex`Trên $[1, +\infty)$, hàm dưới tích phân dương. Khi $x \to +\infty$, giữ bậc cao nhất ở tử và mẫu: $\frac{x + 2}{x^3 + x^{1/2}} \sim \frac{x}{x^3} = \frac{1}{x^2}$. Vì $\int_1^{+\infty} \frac{dx}{x^2}$ hội tụ ($\alpha = 2 > 1$) nên $I$ hội tụ.`
        },
        {
          id: 'calc1-ch6-q8-dirichlet',
          question: tex`Khẳng định nào sau đây là ĐÚNG về tích phân Dirichlet $I = \int_1^{+\infty} \frac{\sin x}{\sqrt{x}}\,dx$?`,
          options: [
            tex`Hội tụ tuyệt đối`,
            tex`Bán hội tụ (hội tụ theo tiêu chuẩn Dirichlet nhưng không hội tụ tuyệt đối)`,
            tex`Phân kỳ vì $\alpha = \frac{1}{2} \le 1$`,
            tex`Không xác định tại $x = 1$`
          ],
          correctIndex: 1,
          explanation: tex`Áp dụng Tiêu chuẩn Dirichlet: hàm $\sin x$ có nguyên hàm bị chặn $\left|\int_1^B \sin x\,dx\right| = |\cos 1 - \cos B| \le 2$, còn hàm $g(x) = \frac{1}{\sqrt{x}}$ giảm đơn điệu về $0$ khi $x \to +\infty$, nên $I$ **hội tụ**. Tuy nhiên $\int_1^{+\infty} \frac{|\sin x|}{\sqrt{x}}\,dx \ge \int_1^{+\infty} \frac{\sin^2 x}{\sqrt{x}}\,dx$ phân kỳ (do $\alpha = \frac{1}{2} \le 1$), nên $I$ là tích phân **bán hội tụ**!`
        }
      ]
    },

    // =========================================================================
    // 5. TÍCH PHÂN SUY RỘNG LOẠI 2 (HÀM KHÔNG BỊ CHẶN TẠI ĐIỂM KỲ DỊ)
    // =========================================================================
    {
      id: 'calc1-ch6-improper-type2',
      kind: 'main',
      courseId: 'calc1',
      chapterId: 'calc1-ch6-definite-improper-integrals',
      order: 5,
      universityTopic: 'Giải tích 1 — Tích phân suy rộng loại 2 (Hàm không bị chặn)',
      title: 'Tích phân Suy rộng Loại 2 (Hàm không bị chặn tại Điểm kỳ dị) & Tiêu chuẩn 1/|x - c|^α',
      shortTitle: 'Suy rộng loại 2 (Điểm kỳ dị)',
      level: 'nang-cao',
      formulaLatex: tex`\lim_{x \to b^-} f(x) = \infty \implies \int_a^b f(x)\,dx = \lim_{\varepsilon \to 0^+} \int_a^{b - \varepsilon} f(x)\,dx; \qquad \int_a^b \frac{dx}{(b - x)^\alpha} \text{ hội tụ } \iff \alpha < 1`,
      conditionsLatex: tex`-\infty < a < b < +\infty; \quad f \text{ khả tích trên mọi đoạn } [a, b - \varepsilon] \text{ với } 0 < \varepsilon < b - a`,
      plainLanguage: tex`Khác với Loại 1 (cận lộ liễu ghi chữ $\infty$), Tích phân suy rộng **Loại 2** là "kẻ ngụy trang" nguy hiểm: hai cận $a, b$ đều là con số hữu hạn bình thường, nhưng tại một điểm **kỳ dị** $c \in [a, b]$ mẫu số bằng $0$ làm hàm số vọt lên vô cực! Khi đó phải khoét bỏ một khoảng nhỏ $\varepsilon > 0$ quanh điểm kỳ dị rồi cho $\varepsilon \to 0^+$. Đặc biệt chú ý mốc hội tụ bị **ĐẢO NGƯỢC** hoàn toàn so với Loại 1: $\int_a^b \frac{dx}{|x - c|^\alpha}$ chỉ hội tụ khi số mũ ở mẫu **nhỏ hơn hẳn 1** ($\alpha < 1$)!`,
      miniExampleLatex: tex`\int_0^1 \frac{dx}{\sqrt{x}} = \lim_{\varepsilon \to 0^+} \Big[2\sqrt{x}\Big]_\varepsilon^1 = \lim_{\varepsilon \to 0^+} \big(2 - 2\sqrt{\varepsilon}\big) = 2 \quad (\text{Hội tụ, } \alpha = \tfrac{1}{2} < 1)`,
      miniExampleNote: tex`Kỳ dị tại cận dưới $x = 0$: vì $\alpha = \frac{1}{2} < 1$ nên tích phân hội tụ về $2$; còn $\int_0^1 \frac{dx}{x^2}$ ($\alpha = 2 \ge 1$) phân kỳ ra $+\infty$!`,
      variants: [
        {
          title: 'Kỳ dị tại Cận dưới x = a và Kỳ dị nằm LỌT Ở GIỮA c ∈ (a, b)',
          latex: tex`\lim_{x \to a^+} f(x) = \infty \implies \int_a^b f(x)\,dx = \lim_{\varepsilon \to 0^+} \int_{a + \varepsilon}^b f(x)\,dx; \qquad c \in (a, b) \implies \int_a^b f = \int_a^c f + \int_c^b f`,
          note: tex`Nếu điểm kỳ dị $c$ nằm ở giữa khoảng $(a, b)$, BẮT BUỘC phải tách thành tổng hai tích phân $\int_a^c + \int_c^b$ và chỉ hội tụ khi **CẢ HAI** nhánh trái – phải cùng hội tụ!`
        },
        {
          title: 'Tiêu chuẩn Tương đương tại Điểm kỳ dị x → c (Hàm dương f(x) > 0)',
          latex: tex`f(x) > 0, \quad f(x) \sim \frac{C}{|x - c|^\alpha} \; (C > 0,\; x \to c) \implies \int \text{ hội tụ } \iff \alpha < 1`,
          note: tex`Dùng bảng VCB tương đương khi $x \to c$ (ví dụ khi $x \to 0^+$: $\sin x \sim x$, $1 - \cos x \sim \frac{x^2}{2}$, $\ln(1 + x) \sim x$, $e^x - 1 \sim x$) để tìm nhanh bậc $\alpha$ của cực điểm dưới mẫu!`
        },
        {
          title: 'Tích phân Hỗn hợp (Vừa có cận +∞ Loại 1, vừa có điểm kỳ dị c Loại 2!)',
          latex: tex`\int_0^{+\infty} f(x)\,dx = \underbrace{\int_0^1 f(x)\,dx}_{\text{Loại 2 tại } x \to 0^+\; (\text{cần } \alpha_0 < 1)} + \underbrace{\int_1^{+\infty} f(x)\,dx}_{\text{Loại 1 tại } x \to +\infty\; (\text{cần } \alpha_\infty > 1)}`,
          note: tex`Dạng bài bẫy kinh điển nhất đề thi cuối kỳ! Phải chẻ đôi tại $x = 1$: nhánh $I_1$ trên $(0, 1]$ đòi hỏi mũ tương đương tại $0$ phải $< 1$, còn nhánh $I_2$ trên $[1, +\infty)$ đòi hỏi mũ tương đương tại $+\infty$ phải $> 1$; giao hai điều kiện mới ra tập tham số hội tụ!`
        }
      ],
      patternRecognition: [
        tex`Tích phân có hai cận hữu hạn $\int_a^b f(x)\,dx$ nhưng mẫu số bằng $0$ (hoặc có $\ln 0$) tại $x = a$, $x = b$ hoặc tại một điểm $c \in (a, b)$.`,
        tex`Tích phân có cận từ $0$ đến $+\infty$ như $\int_0^{+\infty} \frac{dx}{x^p + x^q}$ hoặc $\int_0^{+\infty} \frac{\sin x}{x^p}\,dx$: luôn có 2 đầu nguy hiểm là $x \to 0^+$ (Loại 2) và $x \to +\infty$ (Loại 1)!`,
        tex`Dưới mẫu có căn thức chạm $0$ tại cận, ví dụ $\int_0^a \frac{dx}{\sqrt{a^2 - x^2}}$ (kỳ dị tại $x = a$, mũ của $(a - x)$ là $\frac{1}{2} < 1$ nên hội tụ!).`
      ],
      patternKeywords: [
        'tich phan suy rong loai 2',
        'diem ky di',
        'ham khong bi chan',
        '1/|x-c|^alpha',
        'alpha nho hon 1',
        'tich phan hon hop loai 1 va loai 2'
      ],
      examTips: [
        tex`Bảng đối chiếu 3 giây không bao giờ lộn: Với $\frac{1}{x^\alpha}$ — Tại **$x \to +\infty$** (cần đuôi bẹp nhanh): **$\alpha > 1$ hội tụ**; Tại **$x \to 0^+$** (cần đỉnh nhọn không quá gắt): **$\alpha < 1$ hội tụ**; Còn **$\alpha = 1$** thì **PHÂN KỲ ở cả hai loại**!`,
        tex`Cách tìm đúng bậc kỳ dị tại $x = a$ cho biểu thức dạng $\sqrt{a^2 - x^2}$: phải tách nhân tử $\sqrt{(a - x)(a + x)} = \sqrt{a + x}\cdot (a - x)^{1/2} \sim \sqrt{2a}\cdot (a - x)^{1/2}$ khi $x \to a^-$! Số mũ của $(a - x)$ là **$\alpha = \frac{1}{2} < 1$** chứ KHÔNG PHẢI bậc $2$ rồi khai căn thành bậc $1$!`,
        tex`Với tích phân hỗn hợp $\int_0^{+\infty} f(x)\,dx$: khi $x \to 0^+$ trong tổng hai lũy thừa $x^p + x^q$, số hạng có **số mũ nhỏ hơn** sẽ thống trị ($x^2 + x^5 \sim x^2$ khi $x \to 0$!); ngược lại khi $x \to +\infty$, số hạng có **số mũ lớn hơn** sẽ thống trị ($x^2 + x^5 \sim x^5$ khi $x \to +\infty$)!`
      ],
      classicMistakes: [
        tex`Không phát hiện ra điểm kỳ dị nằm ở giữa đoạn tích phân: ví dụ gặp $\int_0^2 \frac{dx}{(x - 1)^2}$ không để ý mẫu bằng $0$ tại $x = 1 \in (0, 2)$ mà dùng thẳng Newton-Leibniz $\left[-\frac{1}{x - 1}\right]_0^2 = -1 - 1 = -2$ (hàm dương mà ra số âm — thực tế tích phân phân kỳ vì $\alpha = 2 \ge 1$!).`,
        tex`Dùng ngược điều kiện hội tụ của Loại 1 cho Loại 2 (thấy $\alpha = 2 > 1$ tại $x \to 0^+$ lại kết luận hội tụ!).`,
        tex`Khi $x \to 0^+$, thấy $x^2 + \sqrt{x}$ ở mẫu lại giữ $x^2$ (bậc cao) thay vì giữ $\sqrt{x} = x^{1/2}$ (khi $x = 0.01$ thì $\sqrt{x} = 0.1$ lớn gấp $1000$ lần $x^2 = 0.0001$!).`
      ],
      prerequisiteIds: [
        'pre-lim-infinitesimals-basic',
        'pre-lim-infinity-rules',
        'pre-pow-zero-neg-frac',
        'pre-id-diff-squares',
        'pre-trig-inverse',
        'pre-eq-linear-ineq'
      ],
      relatedFormulaIds: [
        'calc1-ch6-improper-type1',
        'calc1-ch6-riemann-newton-leibniz',
        'calc1-ch6-euler-gamma-beta'
      ],
      workedExamples: [
        {
          id: 'calc1-ch6-ex9-imp2-calc',
          difficulty: 'trung-binh',
          title: 'Tính tích phân suy rộng loại 2 có điểm kỳ dị tại cận trên bằng định nghĩa giới hạn',
          problemStatement: tex`Tính tích phân suy rộng $I = \int_0^2 \frac{dx}{\sqrt{4 - x^2}}$.`,
          problemLatex: tex`I = \int_0^2 \frac{dx}{\sqrt{4 - x^2}}`,
          goalSummary: tex`Chỉ ra điểm kỳ dị duy nhất tại cận trên $x = 2$, thiết lập giới hạn $\lim_{\varepsilon \to 0^+} \int_0^{2 - \varepsilon}$, lấy nguyên hàm $\arcsin\frac{x}{2}$ và tính giới hạn khi $\varepsilon \to 0^+$.`,
          finalAnswerLatex: tex`I = \frac{\pi}{2} \quad (\text{Hội tụ})`,
          steps: [
            {
              stepIndex: 1,
              title: 'Phát hiện điểm kỳ dị làm hàm không bị chặn trên đoạn [0, 2]',
              actionTag: 'Tìm điểm kỳ dị',
              latex: tex`f(x) = \frac{1}{\sqrt{4 - x^2}} \text{ liên tục trên } [0, 2), \quad \lim_{x \to \hlT{2^-}} \frac{1}{\sqrt{4 - x^2}} = \hlR{+\infty}`,
              transitionLabel: 'Mẫu số √(4 - x²) = 0 tại cận trên x = 2',
              explanation: tex`Tại $x = 0$, mẫu số bằng $\sqrt{4} = 2 \neq 0$ (bình thường). Nhưng khi $x \to 2^-$, $4 - x^2 \to 0^+$ làm $f(x) \to +\infty$. Vậy $x = 2$ là **điểm kỳ dị** và $I$ là tích phân suy rộng loại 2!`,
              narrationText: 'Kiểm tra miền xác định trên đoạn từ 0 đến 2: tại x bằng 2 mẫu số bằng 0 làm hàm số tiến ra dương vô cực. Vậy x bằng 2 là điểm kỳ dị và đây là tích phân suy rộng loại 2.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch6-improper-type2',
                  role: 'primary',
                  whyUsed: 'Nhận diện điểm kỳ dị tại cận trên b = 2 của tích phân suy rộng loại 2.',
                  mappings: [
                    { symbolLatex: tex`[a, b)`, expressionLatex: tex`[0, 2)`, note: 'Kỳ dị tại đầu mút phải b = 2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Thế thử hai cận $0$ và $2$ vào mẫu số thấy tại $x = 2$ bị chia cho $0$!`,
                whyThisStep: tex`Trong bài thi tự luận Giải tích 1, nếu bạn không phát hiện $x = 2$ là kỳ dị mà viết thẳng Newton-Leibniz $\Big[\arcsin\frac{x}{2}\Big]_0^2$ không qua $\lim_{\varepsilon \to 0^+}$ thì dù đáp số đúng vẫn bị trừ một nửa số điểm lý thuyết!`,
                pitfallToAvoid: tex`Nhẩm nhanh trước sự hội tụ: $\sqrt{4 - x^2} = \sqrt{2 + x}\sqrt{2 - x} \sim 2(2 - x)^{1/2}$ có $\alpha = \frac{1}{2} < 1 \implies$ chắc chắn hội tụ!`
              }
            },
            {
              stepIndex: 2,
              title: 'Viết định nghĩa tích phân suy rộng loại 2 qua giới hạn ε → 0⁺',
              actionTag: 'Thiết lập giới hạn ε → 0⁺',
              latex: tex`I = \hlR{\lim_{\varepsilon \to 0^+} \int_0^{2 - \varepsilon} \frac{dx}{\sqrt{2^2 - x^2}}} \qquad (0 < \varepsilon < 2)`,
              transitionLabel: 'Lùi cận trên từ 2 xuống 2 - ε',
              explanation: tex`Khoét bỏ lân cận nhỏ bên trái điểm $2$ bằng cách thay cận trên bởi $2 - \varepsilon$ (với $0 < \varepsilon < 2$). Trên đoạn đóng $[0, 2 - \varepsilon]$, hàm số hoàn toàn liên tục nên khả tích Riemann chuẩn.`,
              narrationText: 'Theo định nghĩa tích phân suy rộng loại 2 tại cận trên, ta thay cận 2 bởi 2 trừ ép-xi-lon và lấy giới hạn khi ép-xi-lon tiến về 0 cộng.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch6-improper-type2',
                  role: 'primary',
                  whyUsed: 'Công thức định nghĩa ∫_a^b f(x)dx = lim_{ε → 0⁺} ∫_a^(b - ε) f(x)dx.',
                  mappings: [
                    { symbolLatex: tex`b - \varepsilon`, expressionLatex: tex`2 - \varepsilon`, note: 'Lùi vào bên trong khoảng [0, 2)' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Vì cận trên là $b = 2$ nên điểm lùi vào trong đoạn $[0, 2]$ phải là $2 - \varepsilon$ (với $\varepsilon > 0$).`,
                whyThisStep: tex`Nếu kỳ dị ở cận dưới $a$ thì ta mới tiến lên $a + \varepsilon$; ở cận trên $b$ thì phải lùi xuống $b - \varepsilon$!`,
                pitfallToAvoid: tex`Viết nhầm cận $2 + \varepsilon$ sẽ làm $4 - (2 + \varepsilon)^2 < 0$ âm bên trong căn bậc hai!`
              }
            },
            {
              stepIndex: 3,
              title: 'Áp dụng bảng nguyên hàm và công thức Newton-Leibniz trên [0, 2 - ε]',
              actionTag: 'Tính tích phân hữu hạn',
              latex: tex`\int_0^{2 - \varepsilon} \frac{dx}{\sqrt{2^2 - x^2}} = \hlR{\left[\arcsin\left(\frac{x}{2}\right)\right]_0^{2 - \varepsilon}}`,
              transitionLabel: 'Áp dụng ∫ dx/√(a² - x²) = arcsin(x/a) với a = 2',
              explanation: tex`Trên đoạn $[0, 2 - \varepsilon]$, áp dụng công thức nguyên hàm $\int \frac{dx}{\sqrt{a^2 - x^2}} = \arcsin\frac{x}{a} + C$ với $a = 2$.`,
              narrationText: 'Trên đoạn hữu hạn từ 0 đến 2 trừ ép-xi-lon, nguyên hàm của một trên căn 2 bình trừ x bình là arcsin của x chia 2.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Công thức nguyên hàm cơ bản ∫ dx / √(a² - x²) = arcsin(x/a) + C.',
                  mappings: [
                    { symbolLatex: tex`a`, expressionLatex: tex`2`, note: 'Trong arcsin KHÔNG có hệ số 1/a ở ngoài!' }
                  ]
                },
                {
                  formulaId: 'calc1-ch6-riemann-newton-leibniz',
                  role: 'related',
                  whyUsed: 'Hàm liên tục trên [0, 2 - ε] nên áp dụng hợp lệ Newton-Leibniz.',
                  mappings: [
                    { symbolLatex: tex`F(x)`, expressionLatex: tex`\arcsin\left(\frac{x}{2}\right)`, note: 'Nguyên hàm trên [0, 2 - ε]' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Công thức $\int \frac{dx}{\sqrt{a^2 - x^2}} = \arcsin\frac{x}{a}$ **KHÔNG CÓ** $\frac{1}{a}$ ở đằng trước!`,
                whyThisStep: tex`Chỉ $\arctan$ mới có $\frac{1}{a}\arctan\frac{x}{a}$, còn $\arcsin\frac{x}{a}$ đứng trơn không hệ số!`,
                pitfallToAvoid: tex`Bịa thêm $\frac{1}{2}$ trước $\arcsin\frac{x}{2}$ là lỗi nhầm công thức rất phổ biến.`
              }
            },
            {
              stepIndex: 4,
              title: 'Thế cận trên x = 2 - ε và cận dưới x = 0',
              actionTag: 'Thế cận theo ε',
              latex: tex`I = \lim_{\varepsilon \to 0^+} \left[\hlA{\arcsin\left(\frac{2 - \varepsilon}{2}\right)} - \hlA{\arcsin(0)}\right] = \lim_{\varepsilon \to 0^+} \hlR{\arcsin\left(1 - \frac{\varepsilon}{2}\right)}`,
              transitionLabel: 'Vì arcsin(0) = 0 và (2 - ε)/2 = 1 - ε/2',
              explanation: tex`Thế cận vào được $\arcsin\left(\frac{2 - \varepsilon}{2}\right) - \arcsin(0)$. Vì $\arcsin(0) = 0$ và $\frac{2 - \varepsilon}{2} = 1 - \frac{\varepsilon}{2}$, biểu thức rút gọn đẹp.`,
              narrationText: 'Thế hai cận vào biểu thức: tại cận dưới 0 thì arcsin 0 bằng 0, tại cận trên 2 trừ ép-xi-lon chia 2 viết gọn thành 1 trừ ép-xi-lon chia 2.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-inverse',
                  role: 'prerequisite',
                  whyUsed: 'Giá trị arcsin(0) = 0.',
                  mappings: [
                    { symbolLatex: tex`\arcsin(0)`, expressionLatex: tex`0`, note: 'Do sin 0 = 0' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đối số $1 - \frac{\varepsilon}{2}$ nằm hoàn toàn trong miền xác định $[-1, 1]$ của hàm $\arcsin$.`,
                whyThisStep: tex`Chuẩn bị lấy giới hạn trái tại đầu mút $u \to 1^-$ của hàm liên tục $\arcsin u$.`,
                pitfallToAvoid: tex`Giữ nguyên ký hiệu $\lim_{\varepsilon \to 0^+}$ cho đến khi thực sự thay giới hạn xong.`
              }
            },
            {
              stepIndex: 5,
              title: 'Tính giới hạn khi ε → 0⁺ nhờ tính liên tục trái của hàm arcsin u tại u = 1',
              actionTag: 'Lấy giới hạn ε → 0⁺',
              latex: tex`\varepsilon \to 0^+ \implies 1 - \frac{\varepsilon}{2} \to 1^- \implies I = \arcsin(1) = \hlR{\frac{\pi}{2}}`,
              transitionLabel: 'Hàm arcsin u liên tục trên đoạn đóng [-1, 1]',
              explanation: tex`Khi $\varepsilon \to 0^+$ thì $1 - \frac{\varepsilon}{2} \to 1^-$. Vì hàm $\arcsin u$ liên tục trên toàn đoạn $[-1, 1]$ (liên tục trái tại $u = 1$), giới hạn bằng $\arcsin(1) = \frac{\pi}{2}$.`,
              narrationText: 'Khi ép-xi-lon tiến về 0 cộng thì 1 trừ ép-xi-lon chia 2 tiến về 1 trừ. Nhờ hàm arcsin liên tục trái tại 1 nên giới hạn bằng arcsin của 1 bằng pi chia 2.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-special-angles',
                  role: 'prerequisite',
                  whyUsed: 'Giá trị góc đặc biệt arcsin(1) = π/2.',
                  mappings: [
                    { symbolLatex: tex`\arcsin(1)`, expressionLatex: tex`\frac{\pi}{2}`, note: 'Do sin(π/2) = 1' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mặc dù đạo hàm của $\arcsin\frac{x}{2}$ vọt ra $+\infty$ tại $x = 2$, nhưng bản thân hàm nguyên hàm $\arcsin\frac{x}{2}$ vẫn hữu hạn bằng $\frac{\pi}{2}$ tại $x = 2$!`,
                whyThisStep: tex`Đó chính là bản chất hình học vì sao một miền hình phẳng có tiệm cận đứng dài vô hạn vẫn có thể có diện tích hữu hạn!`,
                pitfallToAvoid: tex`Ghi đáp số bằng radian $\frac{\pi}{2}$, không ghi $90^\circ$.`
              }
            },
            {
              stepIndex: 6,
              title: 'Kết luận sự hội tụ và giá trị của tích phân suy rộng',
              actionTag: 'Kết luận hoàn chỉnh',
              latex: tex`\text{Giới hạn hữu hạn} \implies \hlR{I = \int_0^2 \frac{dx}{\sqrt{4 - x^2}} = \frac{\pi}{2} \quad (\text{Hội tụ})}`,
              transitionLabel: 'Chốt kết luận',
              explanation: tex`Vì giới hạn khi $\varepsilon \to 0^+$ tồn tại hữu hạn bằng $\frac{\pi}{2}$, tích phân suy rộng loại 2 đã cho hội tụ và có giá trị $I = \frac{\pi}{2}$.`,
              narrationText: 'Vì giới hạn tồn tại hữu hạn, ta kết luận tích phân suy rộng loại 2 đã cho hội tụ và có giá trị bằng pi chia 2.',
              durationMs: 3600,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch6-improper-type2',
                  role: 'primary',
                  whyUsed: 'Kết luận hội tụ theo định nghĩa tích phân suy rộng loại 2.',
                  mappings: [
                    { symbolLatex: tex`I`, expressionLatex: tex`\frac{\pi}{2}`, note: 'Giá trị hữu hạn' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Kết quả khớp hoàn toàn với dự đoán $\alpha = \frac{1}{2} < 1$ ở Bước 1.`,
                whyThisStep: tex`Bài trình bày đủ mọi bước chuẩn mực cho đề thi tự luận.`,
                pitfallToAvoid: tex`Tổng quát: với mọi $a > 0$, ta luôn có công thức đáng nhớ $\int_0^a \frac{dx}{\sqrt{a^2 - x^2}} = \frac{\pi}{2}$ (không phụ thuộc vào $a$!).`
              }
            }
          ]
        },
        {
          id: 'calc1-ch6-ex10-imp-mixed-param',
          difficulty: 'kho',
          title: 'Tìm tham số p để tích phân suy rộng HỖN HỢP (Loại 1 + Loại 2) hội tụ',
          problemStatement: tex`Tìm tất cả các giá trị của tham số thực $p$ để tích phân suy rộng $I = \int_0^{+\infty} \frac{1 - \cos x}{x^p}\,dx$ hội tụ.`,
          problemLatex: tex`I = \int_0^{+\infty} \frac{1 - \cos x}{x^p}\,dx \text{ hội tụ} \iff p \in \;?`,
          goalSummary: tex`Tách tại $x = 1$ thành $I_1$ trên $(0, 1]$ (Loại 2 tại $x \to 0^+$, dùng $1 - \cos x \sim \frac{x^2}{2}$) và $I_2$ trên $[1, +\infty)$ (Loại 1 tại $x \to +\infty$, dùng $0 \le 1 - \cos x \le 2$ kết hợp kiểm tra phản chứng khi $p \le 1$), rồi lấy giao hai miền của $p$.`,
          finalAnswerLatex: tex`1 < p < 3`,
          steps: [
            {
              stepIndex: 1,
              title: 'Tách tích phân hỗn hợp (0, +∞) tại x = 1 thành Loại 2 (I₁) và Loại 1 (I₂)',
              actionTag: 'Tách Loại 2 & Loại 1',
              latex: tex`I = \underbrace{\int_{\hlT{0}}^{\hlA{1}} \frac{1 - \cos x}{x^p}\,dx}_{I_1 \text{ (Kỳ dị tại } x \to 0^+\text{)}} + \underbrace{\int_{\hlA{1}}^{\hlT{+\infty}} \frac{1 - \cos x}{x^p}\,dx}_{I_2 \text{ (Cận vô cực } x \to +\infty\text{)}}`,
              transitionLabel: 'I hội tụ ⇔ CẢ I₁ VÀ I₂ cùng hội tụ',
              explanation: tex`Tích phân trên $(0, +\infty)$ có tới 2 đầu suy rộng: tại $x \to 0^+$ mẫu $x^p$ có thể bằng $0$ (Loại 2) và cận trên $+\infty$ (Loại 1). Ta bắt buộc tách tại $x = 1$: $I$ hội tụ $\iff$ **cả $I_1$ và $I_2$ đồng thời hội tụ**.`,
              narrationText: 'Vì tích phân chạy từ 0 đến dương vô cực có hai đầu suy rộng khác loại, ta bắt buộc tách tại điểm 1 thành tổng I 1 trên khoảng 0 đến 1 và I 2 từ 1 đến dương vô cực. Tích phân I chỉ hội tụ khi cả I 1 và I 2 đồng thời hội tụ.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch6-improper-type2',
                  role: 'primary',
                  whyUsed: 'Quy tắc bắt buộc tách tích phân hỗn hợp thành một tích phân loại 2 và một tích phân loại 1.',
                  mappings: [
                    { symbolLatex: tex`I_1`, expressionLatex: tex`\int_0^1 \frac{1 - \cos x}{x^p}\,dx`, note: 'Xét tại x → 0⁺' },
                    { symbolLatex: tex`I_2`, expressionLatex: tex`\int_1^{+\infty} \frac{1 - \cos x}{x^p}\,dx`, note: 'Xét tại x → +∞' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mọi bài toán có cận $\int_0^{+\infty}$ mà mẫu chứa $x^p$ đều là tích phân hỗn hợp 2 đầu!`,
                whyThisStep: tex`Không có một công thức đơn lẻ nào xét chung cả $0$ lẫn $+\infty$ được vì điều kiện mũ của chúng ngược chiều nhau ($\alpha_0 < 1$ đối lập với $\alpha_\infty > 1$)!`,
                pitfallToAvoid: tex`Quên tách tại $x = 1$ mà chỉ xét tại $+\infty$ sẽ bị thiếu mất một nửa điều kiện chặn trên hoặc chặn dưới của $p$!`
              }
            },
            {
              stepIndex: 2,
              title: 'Xét nhánh I₁ trên (0, 1]: Dùng VCB tương đương 1 - cos x ~ x²/2 khi x → 0⁺',
              actionTag: 'Tương đương tại x → 0⁺',
              latex: tex`\forall x \in (0, 1],\; \frac{1 - \cos x}{x^p} > 0; \qquad x \to 0^+ \implies \frac{\hlT{1 - \cos x}}{x^p} \sim \frac{\hlR{\frac{1}{2}x^2}}{x^p} = \hlR{\frac{1}{2 x^{p - 2}}}`,
              transitionLabel: 'Áp dụng 1 - cos x ~ x²/2 khi x → 0',
              explanation: tex`Trên $(0, 1]$ thì $\cos x < 1$ nên hàm dưới tích phân dương nghiêm ngặt. Khi $x \to 0^+$, dùng VCB tương đương $1 - \cos x \sim \frac{x^2}{2}$, rút gọn lũy thừa $\frac{x^2}{x^p} = \frac{1}{x^{p - 2}}$.`,
              narrationText: 'Xét nhánh I 1 trên đoạn từ 0 đến 1: hàm số luôn dương. Khi x tiến về 0 cộng, ta dùng vô cùng bé tương đương 1 trừ cos x tương đương x bình chia 2, rút gọn với x mũ p dưới mẫu được một trên hai nhân x mũ p trừ 2.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-lim-infinitesimals-basic',
                  role: 'prerequisite',
                  whyUsed: 'VCB tương đương cơ bản 1 - cos x ~ x²/2 khi x → 0.',
                  mappings: [
                    { symbolLatex: tex`1 - \cos x`, expressionLatex: tex`\frac{x^2}{2}`, note: 'Giúp giảm bậc kỳ dị ở mẫu đi 2 đơn vị!' }
                  ]
                },
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: 'Chia hai lũy thừa cùng cơ số x² / x^p = 1 / x^(p - 2).',
                  mappings: [
                    { symbolLatex: tex`\frac{x^2}{x^p}`, expressionLatex: tex`\frac{1}{x^{p - 2}}`, note: 'Số mũ dưới mẫu là α₀ = p - 2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tử số $1 - \cos x$ cũng tiến về $0$ khi $x \to 0^+$, nên nó "cứu" mẫu số giảm đi được $2$ bậc!`,
                whyThisStep: tex`Tìm ra đúng số mũ hiệu dụng dưới mẫu tại điểm kỳ dị $x = 0$ là $\alpha_0 = p - 2$.`,
                pitfallToAvoid: tex`Viết nhầm $\frac{x^2}{x^p} = \frac{1}{x^{2 - p}}$ là ngược dấu mũ ngay! Muốn đưa xuống mẫu phải lấy mũ dưới trừ mũ trên: $p - 2$.`
              }
            },
            {
              stepIndex: 3,
              title: 'Tìm điều kiện của p để tích phân Loại 2 (I₁) hội tụ',
              actionTag: 'Điều kiện hội tụ I₁',
              latex: tex`I_1 \text{ hội tụ} \iff \int_0^1 \frac{dx}{x^{\hlA{p - 2}}} \text{ hội tụ} \iff \hlA{p - 2 < 1} \iff \hlR{p < 3}`,
              transitionLabel: 'Tiêu chuẩn Loại 2 tại x = 0: số mũ < 1',
              explanation: tex`Theo tiêu chuẩn tương đương của tích phân suy rộng **Loại 2** tại kỳ dị $x = 0$, $\int_0^1 \frac{dx}{x^{\alpha_0}}$ hội tụ khi và chỉ khi $\alpha_0 < 1 \iff p - 2 < 1 \iff p < 3$ (lưu ý khi $p - 2 \le 0$ hàm thậm chí có giới hạn hữu hạn tại $0$ nên đương nhiên hội tụ!).`,
              narrationText: 'Theo tiêu chuẩn hội tụ của tích phân suy rộng loại 2 tại điểm kỳ dị 0, số mũ ở mẫu phải nhỏ hơn 1, tức là p trừ 2 nhỏ hơn 1, giải ra điều kiện thứ nhất p nhỏ hơn 3.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch6-improper-type2',
                  role: 'primary',
                  whyUsed: 'Tiêu chuẩn hội tụ Loại 2: ∫_0^1 dx / x^α hội tụ ⇔ α < 1.',
                  mappings: [
                    { symbolLatex: tex`\alpha`, expressionLatex: tex`p - 2 < 1`, note: 'Giải ra p < 3' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tại $x \to 0^+$ là **Loại 2** $\implies$ dùng dấu **$< 1$**!`,
                whyThisStep: tex`Chốt xong nửa điều kiện bên phải: $p < 3$.`,
                pitfallToAvoid: tex`Nhiều bạn thắc mắc "nếu $p = 1$ thì $p - 2 = -1 < 0$ có phải suy rộng đâu?": công thức $\alpha_0 < 1$ bao gộp đúng luôn cả trường hợp $\alpha_0 \le 0$ (tích phân xác định thông thường là trường hợp hội tụ hiển nhiên!).`
              }
            },
            {
              stepIndex: 4,
              title: 'Xét nhánh I₂ trên [1, +∞) khi p > 1 bằng Tiêu chuẩn So sánh Bất đẳng thức',
              actionTag: 'So sánh khi p > 1',
              latex: tex`\forall x \ge 1:\; 0 \le \frac{1 - \cos x}{x^p} \le \hlA{\frac{2}{x^p}} \implies \text{Khi } \hlR{p > 1},\; \int_1^{+\infty} \frac{2\,dx}{x^p} \text{ hội tụ} \implies \hlR{I_2 \text{ hội tụ}}`,
              transitionLabel: 'Vì -1 ≤ cos x ≤ 1 ⇒ 0 ≤ 1 - cos x ≤ 2',
              explanation: tex`Khi $x \to +\infty$, hàm $1 - \cos x$ dao động tuần hoàn giữa $0$ và $2$ (KHÔNG có giới hạn nên không dùng tương đương $1 - \cos x \sim \text{hằng số}$ được!). Thay vào đó ta dùng đánh giá $0 \le \frac{1 - \cos x}{x^p} \le \frac{2}{x^p}$: khi $p > 1$, $\int_1^{+\infty} \frac{2}{x^p}\,dx$ (Loại 1) hội tụ nên $I_2$ hội tụ!`,
              narrationText: 'Chuyển sang nhánh I 2 ở dương vô cực: vì 1 trừ cos x dao động từ 0 đến 2 nên ta dùng tiêu chuẩn so sánh bất đẳng thức: biểu thức không âm và nhỏ hơn hoặc bằng 2 trên x mũ p. Khi p lớn hơn 1, tích phân loại 1 của 2 trên x mũ p hội tụ nên I 2 hội tụ.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch6-improper-type1',
                  role: 'related',
                  whyUsed: 'Tiêu chuẩn so sánh bất đẳng thức cho hàm không âm tại +∞ và mốc Loại 1 (p > 1).',
                  mappings: [
                    { symbolLatex: tex`0 \le f(x) \le g(x)`, expressionLatex: tex`0 \le \frac{1 - \cos x}{x^p} \le \frac{2}{x^p}`, note: 'g(x) hội tụ khi p > 1' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tại $+\infty$, $\cos x$ KHÔNG tiến về đâu cả mà lắc lư mãi trong $[-1, 1]$!`,
                whyThisStep: tex`Dùng bất đẳng thức $1 - \cos x \le 2$ là cách chứng minh hội tụ chuẩn xác nhất khi $p > 1$.`,
                pitfallToAvoid: tex`Cấm tuyệt đối dùng công thức $1 - \cos x \sim \frac{x^2}{2}$ khi $x \to +\infty$ (công thức đó chỉ đúng khi $x \to 0$!). Và chưa dừng lại: ta còn phải kiểm tra nốt xem khi $p \le 1$ thì $I_2$ có thực sự phân kỳ không!`
              }
            },
            {
              stepIndex: 5,
              title: 'Chứng minh chặt chẽ I₂ phân kỳ khi p ≤ 1 (Tách 1/x^p - cos x / x^p)',
              actionTag: 'Kiểm tra khi p ≤ 1',
              latex: tex`0 < p \le 1:\; \int_1^{+\infty} \frac{\cos x}{x^p}\,dx \text{ hội tụ (Dirichlet)},\; \int_1^{+\infty} \frac{dx}{x^p} \text{ \hlC{phân kỳ}} \implies I_2 \text{ \hlC{phân kỳ}}; \quad p \le 0 \implies I_2 \text{ \hlC{phân kỳ}}`,
              transitionLabel: 'Hiệu của 1 tích phân phân kỳ và 1 tích phân hội tụ là phân kỳ!',
              explanation: tex`Nếu $0 < p \le 1$: theo tiêu chuẩn Dirichlet thì $\int_1^{+\infty} \frac{\cos x}{x^p}\,dx$ hội tụ; giả sử phản chứng $I_2 = \int_1^{+\infty} \frac{1 - \cos x}{x^p}\,dx$ cũng hội tụ thì tổng của chúng là $\int_1^{+\infty} \frac{dx}{x^p}$ phải hội tụ — vô lý vì $p \le 1$! Còn nếu $p \le 0$ thì hàm không tiến về $0$ trên các đoạn $[\frac{\pi}{2}+2k\pi, \pi+2k\pi]$ nơi $\frac{1-\cos x}{x^p} \ge 1$, nên hiển nhiên phân kỳ. Vậy $I_2$ hội tụ $\iff p > 1$!`,
              narrationText: 'Kiểm tra nốt trường hợp p nhỏ hơn hoặc bằng 1: khi p từ 0 đến 1, tích phân của cos x chia x mũ p hội tụ theo tiêu chuẩn Dirichlet, trong khi tích phân của một trên x mũ p lại phân kỳ, nên hiệu của chúng là I 2 bắt buộc phân kỳ. Với p âm hoặc bằng 0 thì I 2 càng phân kỳ. Vậy I 2 hội tụ khi và chỉ khi p lớn hơn 1.',
              durationMs: 5200,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch6-improper-type1',
                  role: 'related',
                  whyUsed: 'Sử dụng tiêu chuẩn Dirichlet cho ∫ (cos x / x^p) dx (0 < p ≤ 1) để chứng minh I₂ phân kỳ khi p ≤ 1.',
                  mappings: [
                    { symbolLatex: tex`\int_1^{+\infty} \frac{dx}{x^p}`, expressionLatex: tex`I_2 + \int_1^{+\infty} \frac{\cos x}{x^p}\,dx`, note: 'Phân kỳ khi p ≤ 1' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tại sao không thể kết luận "phân kỳ vì $\frac{2}{x^p}$ phân kỳ"?`,
                whyThisStep: tex`Vì $\frac{1-\cos x}{x^p} \le \frac{2}{x^p}$ (nhỏ hơn một anh phân kỳ thì CHƯA CHẮC đã phân kỳ!). Phải tách $\frac{1}{x^p} - \frac{\cos x}{x^p}$ nhờ Dirichlet mới chứng minh chặt chẽ 10/10 điểm rằng $p \le 1$ bị phân kỳ!`,
                pitfallToAvoid: tex`Lỗi logic hay bị trừ điểm nhất: từ $0 \le f(x) \le g(x)$ và $\int g$ phân kỳ lại suy bừa ra $\int f$ phân kỳ!`
              }
            },
            {
              stepIndex: 6,
              title: 'Kết hợp giao hai điều kiện của I₁ và I₂ để kết luận tập giá trị p',
              actionTag: 'Giao hai điều kiện',
              latex: tex`I \text{ hội tụ} \iff \begin{cases} I_1 \text{ hội tụ} \\ I_2 \text{ hội tụ} \end{cases} \iff \begin{cases} \hlA{p < 3} \\ \hlA{p > 1} \end{cases} \iff \hlR{1 < p < 3}`,
              transitionLabel: 'Giao p < 3 và p > 1',
              explanation: tex`Lấy giao điều kiện $p < 3$ (từ nhánh Loại 2 tại $0$) và $p > 1$ (từ nhánh Loại 1 tại $+\infty$), ta thu được khoảng hội tụ chính xác là $1 < p < 3$.`,
              narrationText: 'Kết hợp giao hai điều kiện: I 1 hội tụ khi p nhỏ hơn 3 và I 2 hội tụ khi p lớn hơn 1. Vậy tích phân hỗn hợp I hội tụ khi và chỉ khi p lớn hơn 1 và nhỏ hơn 3.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-eq-linear-ineq',
                  role: 'prerequisite',
                  whyUsed: 'Giải hệ hai bất phương trình bậc nhất một ẩn.',
                  mappings: [
                    { symbolLatex: tex`p < 3 \text{ và } p > 1`, expressionLatex: tex`p \in (1, 3)`, note: 'Khoảng mở (1, 3)' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đáp án của bài tích phân hỗn hợp hầu như luôn là một khoảng bị kẹp hai đầu $(p_1, p_2)$ (hoặc rỗng nếu hai điều kiện mâu thuẫn nhau!).`,
                whyThisStep: tex`Hoàn tất bài toán tham số kinh điển thường xuyên nằm ở câu cuối đề thi Giải tích 1.`,
                pitfallToAvoid: tex`Hai đầu mút $p = 1$ và $p = 3$ đều KHÔNG lấy dấu bằng (khoảng mở hoàn toàn $1 < p < 3$).`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'calc1-ch6-q9-imp2-middle',
          question: tex`Tích phân suy rộng loại 2 $I = \int_{-1}^{1} \frac{dx}{\sqrt[3]{x^2}}$ có tính chất nào sau đây?`,
          options: [
            tex`Phân kỳ vì mẫu bằng $0$ tại $x = 0 \in (-1, 1)$`,
            tex`Hội tụ và có giá trị bằng $6$`,
            tex`Hội tụ và có giá trị bằng $0$`,
            tex`Phân kỳ vì $\alpha = \frac{2}{3} < 1$`
          ],
          correctIndex: 1,
          explanation: tex`Điểm kỳ dị $x = 0$ nằm ở giữa $(-1, 1)$ với mũ $\alpha = \frac{2}{3} < 1$ nên cả hai nhánh $\int_{-1}^0 x^{-2/3}\,dx$ và $\int_0^1 x^{-2/3}\,dx$ đều **hội tụ**! Vì $x^{-2/3} = (x^2)^{-1/3}$ là hàm chẵn dương nên $I = 2\int_0^1 x^{-2/3}\,dx = 2\lim_{\varepsilon \to 0^+}\Big[3x^{1/3}\Big]_\varepsilon^1 = 2 \cdot 3 = 6$.`
        },
        {
          id: 'calc1-ch6-q10-imp-mixed',
          question: tex`Tích phân hỗn hợp $I = \int_0^{+\infty} \frac{dx}{\sqrt{x} + x^2}$ hội tụ hay phân kỳ?`,
          options: [
            tex`Hội tụ (vì tại $x \to 0^+$ tương đương $\frac{1}{x^{1/2}}$ có $\alpha_0 = \frac{1}{2} < 1$, và tại $x \to +\infty$ tương đương $\frac{1}{x^2}$ có $\alpha_\infty = 2 > 1$)`,
            tex`Phân kỳ tại nhánh $(0, 1]$ vì có $\sqrt{x}$`,
            tex`Phân kỳ tại nhánh $[1, +\infty)$ vì có $\sqrt{x}$`,
            tex`Phân kỳ ở cả hai nhánh`
          ],
          correctIndex: 0,
          explanation: tex`Tách tại $x = 1$: (1) Khi $x \to 0^+$, số mũ nhỏ hơn thống trị nên $x^{1/2} + x^2 \sim x^{1/2} \implies \alpha_0 = \frac{1}{2} < 1$ (nhánh Loại 2 hội tụ!); (2) Khi $x \to +\infty$, số mũ lớn hơn thống trị nên $x^{1/2} + x^2 \sim x^2 \implies \alpha_\infty = 2 > 1$ (nhánh Loại 1 cũng hội tụ!). Vậy cả tích phân $I$ **hội tụ**!`
        }
      ]
    },

    // =========================================================================
    // 6. TÍCH PHÂN EULER: HÀM GAMMA Γ(p) & HÀM BETA B(p, q)
    // =========================================================================
    {
      id: 'calc1-ch6-euler-gamma-beta',
      kind: 'main',
      courseId: 'calc1',
      chapterId: 'calc1-ch6-definite-improper-integrals',
      order: 6,
      universityTopic: 'Giải tích 1 — Tích phân Euler: Hàm Gamma & Hàm Beta',
      title: 'Tích phân Euler: Hàm Gamma Γ(p), Hàm Beta B(p, q) & Công thức Liên hệ',
      shortTitle: 'Hàm Gamma Γ(p) & Hàm Beta B(p, q)',
      level: 'nang-cao',
      formulaLatex: tex`\Gamma(p) = \int_0^{+\infty} x^{p - 1}e^{-x}\,dx, \quad B(p, q) = \int_0^1 x^{p - 1}(1 - x)^{q - 1}\,dx = \frac{\Gamma(p)\,\Gamma(q)}{\Gamma(p + q)}`,
      conditionsLatex: tex`p > 0, \quad q > 0`,
      plainLanguage: tex`**Hàm Gamma $\Gamma(p)$** chính là sự mở rộng tuyệt đẹp của giai thừa $n!$ sang số thực dương bất kỳ (với công thức hạ bậc $\Gamma(p + 1) = p\,\Gamma(p)$ và $\Gamma(n + 1) = n!$). Còn **Hàm Beta $B(p, q)$** gắn kết với Gamma qua công thức cầu nối $B(p, q) = \frac{\Gamma(p)\Gamma(q)}{\Gamma(p+q)}$, cho phép tính trong nháy mắt hàng loạt tích phân mũ Gauss $\int_0^{+\infty} e^{-x^2}dx$, tích phân nhị thức căn và lũy thừa lượng giác $\int_0^{\pi/2} \sin^m\varphi \cos^n\varphi\,d\varphi$ mà nguyên hàm sơ cấp hoàn toàn bó tay!`,
      miniExampleLatex: tex`\int_0^{+\infty} x^4 e^{-x}\,dx = \Gamma(4 + 1) = \Gamma(5) = 4! = 24`,
      miniExampleNote: tex`Cẩn thận số mũ trong định nghĩa là $x^{p - 1}$: thấy $x^4$ thì $p - 1 = 4 \implies p = 5$, và $\Gamma(5) = 4! = 24$ (giảm đi $1$ so với $5$!).`,
      variants: [
        {
          title: 'Các giá trị chuẩn & Công thức Bổ sung Euler của Hàm Gamma',
          latex: tex`\Gamma(p + 1) = p\,\Gamma(p),\quad \Gamma(n + 1) = n!,\quad \Gamma(1) = 1,\quad \Gamma\!\left(\frac{1}{2}\right) = \sqrt{\pi},\quad \Gamma(p)\Gamma(1 - p) = \frac{\pi}{\sin(p\pi)} \; (0 < p < 1)`,
          note: tex`Nhờ $\Gamma\!\left(\frac{1}{2}\right) = \sqrt{\pi}$, ta suy ra ngay tích phân xác suất Poisson-Gauss nổi tiếng: $\int_0^{+\infty} e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}$ và $\int_{-\infty}^{+\infty} e^{-x^2}\,dx = \sqrt{\pi}$!`
        },
        {
          title: 'Biểu diễn Lượng giác của Hàm Beta (Tính cực nhanh ∫₀^(π/2) sin^m φ cos^n φ dφ)',
          latex: tex`\int_0^{\pi/2} \sin^{2p - 1}\varphi \cos^{2q - 1}\varphi\,d\varphi = \frac{1}{2}B(p, q) = \frac{\Gamma(p)\,\Gamma(q)}{2\,\Gamma(p + q)} \qquad (p > 0,\; q > 0)`,
          note: tex`Đổi ngược theo số mũ đề bài $m, n > -1$: $\int_0^{\pi/2} \sin^m\varphi \cos^n\varphi\,d\varphi = \frac{1}{2}B\!\left(\frac{m + 1}{2},\; \frac{n + 1}{2}\right)$ — giải trong 15 giây không cần hạ bậc 3–4 lần!`
        },
        {
          title: 'Biểu diễn Phân thức trên (0, +∞) của Hàm Beta',
          latex: tex`B(p, q) = B(q, p) = \int_0^{+\infty} \frac{t^{p - 1}}{(1 + t)^{p + q}}\,dt \qquad (p > 0,\; q > 0)`,
          note: tex`Thu được từ định nghĩa $B(p, q)$ trên $[0, 1]$ qua phép đổi biến $x = \frac{t}{1 + t}$; giúp tính cực nhanh các tích phân suy rộng phân thức mũ không nguyên như $\int_0^{+\infty} \frac{dt}{1 + t^4}$!`
        }
      ],
      patternRecognition: [
        tex`Tích phân từ $0$ đến $+\infty$ có dạng lũy thừa nhân hàm mũ âm $\int_0^{+\infty} x^\alpha e^{-k x^\beta}\,dx$ $\longrightarrow$ đặt $t = k x^\beta$ đưa ngay về Hàm Gamma $\Gamma(p)$!`,
        tex`Tích phân từ $0$ đến $1$ (hoặc từ $0$ đến $a$) dạng $\int_0^1 x^\alpha (1 - x^\beta)^\gamma\,dx$ $\longrightarrow$ đặt $t = x^\beta$ đưa ngay về Hàm Beta $B(p, q)$!`,
        tex`Tích phân lượng giác trên $\left[0, \frac{\pi}{2}\right]$ của $\sin^m x \cos^n x$ với số mũ $m, n$ cao hoặc mũ phân số (như $\int_0^{\pi/2} \sqrt{\tan x}\,dx = \int_0^{\pi/2} \sin^{1/2}x \cos^{-1/2}x\,dx$) $\longrightarrow$ dùng ngay dạng lượng giác của Hàm Beta!`
      ],
      patternKeywords: [
        'tich phan Euler',
        'ham Gamma',
        'ham Beta',
        'Gamma(1/2) = can pi',
        'tich phan Gauss e^-x^2',
        'B(p, q) = Gamma(p)Gamma(q)/Gamma(p+q)'
      ],
      examTips: [
        tex`Mẹo chống nhầm số $+1$ và $-1$ khi đọc tham số $p, q$: Trong mọi công thức định nghĩa Euler, tham số $p$ luôn bằng **(Số mũ của $x$ cộng thêm 1)**! Ví dụ thấy $x^3(1 - x)^2 \implies p = 3 + 1 = 4, q = 2 + 1 = 3$; còn trong lượng giác thấy $\sin^m\varphi\cos^n\varphi \implies p = \frac{m + 1}{2}, q = \frac{n + 1}{2}$ (lấy mũ cộng $1$ rồi chia $2$)!`,
        tex`Khi tính $\Gamma\!\left(k + \frac{1}{2}\right)$, hãy hạ bậc lùi từng đơn vị về $\Gamma\!\left(\frac{1}{2}\right) = \sqrt{\pi}$: ví dụ $\Gamma\!\left(\frac{5}{2}\right) = \frac{3}{2}\Gamma\!\left(\frac{3}{2}\right) = \frac{3}{2}\cdot\frac{1}{2}\Gamma\!\left(\frac{1}{2}\right) = \frac{3}{4}\sqrt{\pi}$!`,
        tex`Khi gặp $\int_0^{\pi/2} \tan^\alpha x\,dx$ với $|\alpha| < 1$: viết $\tan^\alpha x = \sin^\alpha x \cos^{-\alpha} x$, dùng công thức Beta ra $\frac{1}{2}B\!\left(\frac{1+\alpha}{2}, \frac{1-\alpha}{2}\right) = \frac{1}{2}\frac{\Gamma(\frac{1+\alpha}{2})\Gamma(\frac{1-\alpha}{2})}{\Gamma(1)}$, rồi dùng công thức bổ sung Euler $\Gamma(p)\Gamma(1-p) = \frac{\pi}{\sin(p\pi)}$ ra đáp số trong 3 dòng!`
      ],
      classicMistakes: [
        tex`Nhầm $\Gamma(n) = n!$ thay vì **$\Gamma(n) = (n - 1)!$** (ví dụ viết sai $\Gamma(4) = 4! = 24$ trong khi đúng phải là $\Gamma(4) = 3! = 6$!).`,
        tex`Quên hệ số **$\frac{1}{2}$** trong biểu diễn lượng giác của Hàm Beta: viết sai $\int_0^{\pi/2} \sin^{2p-1}\varphi \cos^{2q-1}\varphi\,d\varphi = B(p, q)$ thay vì **$\frac{1}{2}B(p, q)$**!`,
        tex`Trong tích phân $\int_0^{+\infty} x^\alpha e^{-x^3}\,dx$, đặt $t = x^3$ nhưng chỉ thay $e^{-t}$ mà quên rút cả $x = t^{1/3}$ và $dx = \frac{1}{3}t^{-2/3}\,dt$ làm sai toàn bộ số mũ của $t$!`
      ],
      prerequisiteIds: [
        'pre-pow-zero-neg-frac',
        'pre-pow-basic-rules',
        'pre-trig-special-angles',
        'pre-deriv-power-rad',
        'pre-arith-frac-muldiv'
      ],
      relatedFormulaIds: [
        'calc1-ch6-improper-type1',
        'calc1-ch6-improper-type2',
        'calc1-ch6-sub-ibp-definite'
      ],
      workedExamples: [
        {
          id: 'calc1-ch6-ex11-gamma-gauss',
          difficulty: 'trung-binh',
          title: 'Quy đổi tích phân mũ bậc cao về Hàm Gamma Γ(p)',
          problemStatement: tex`Tính tích phân suy rộng $I = \int_0^{+\infty} x^4 e^{-x^2}\,dx$ (biết $\Gamma\!\left(\frac{1}{2}\right) = \sqrt{\pi}$).`,
          problemLatex: tex`I = \int_0^{+\infty} x^4 e^{-x^2}\,dx`,
          goalSummary: tex`Đặt $t = x^2$ để đưa phần hàm mũ $e^{-x^2}$ về dạng chuẩn $e^{-t}$ của Hàm Gamma, rút $x^4$ và $dx$ theo $t$, nhận diện $\Gamma\!\left(\frac{5}{2}\right)$ rồi dùng công thức truy hồi $\Gamma(p + 1) = p\Gamma(p)$.`,
          finalAnswerLatex: tex`I = \frac{3\sqrt{\pi}}{8}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Nhận diện cấu trúc Hàm Gamma và đặt ẩn phụ t = x² cho số mũ của e',
              actionTag: 'Đặt ẩn phụ t = x²',
              latex: tex`I = \int_0^{+\infty} x^4 e^{-\hlT{x^2}}\,dx \implies \text{Đặt } \hlM{t = x^2} \quad (x \ge 0 \implies \hlR{x = t^{1/2}})`,
              transitionLabel: 'Đưa e^(-x²) về khuôn chuẩn e^(-t)',
              explanation: tex`Định nghĩa Hàm Gamma có hàm mũ là $e^{-t}$ bậc nhất trên mũ, nên thấy $e^{-x^2}$ ta lập tức đặt $t = x^2$. Vì $x \in [0, +\infty)$ nên rút ngược $x = \sqrt{t} = t^{1/2}$.`,
              narrationText: 'Để đưa hàm mũ e mũ trừ x bình về khuôn chuẩn e mũ trừ t của hàm Gamma, ta đặt t bằng x bình phương. Vì x không âm nên rút ngược được x bằng t mũ một phần hai.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch6-euler-gamma-beta',
                  role: 'primary',
                  whyUsed: 'Định hướng biến đổi tích phân về dạng định nghĩa Γ(p) = ∫_0^(+∞) t^(p-1) e^(-t) dt.',
                  mappings: [
                    { symbolLatex: tex`e^{-x^2}`, expressionLatex: tex`e^{-t}`, note: 'Chuẩn hóa mũ của cơ số e' }
                  ]
                },
                {
                  formulaId: 'pre-pow-zero-neg-frac',
                  role: 'prerequisite',
                  whyUsed: 'Biểu diễn căn bậc hai √t = t^(1/2).',
                  mappings: [
                    { symbolLatex: tex`x = \sqrt{t}`, expressionLatex: tex`t^{1/2}`, note: 'Thuận lợi cho việc gom mũ' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tích phân trên $(0, +\infty)$ của $x^\alpha \cdot e^{-k x^\beta}$ (nguyên hàm sơ cấp của $x^4 e^{-x^2}$ hoàn toàn không tồn tại!).`,
                whyThisStep: tex`Quy tắc bất biến: mũ của $e$ có cái gì sau dấu trừ thì đặt $t$ bằng đúng cái đó!`,
                pitfallToAvoid: tex`Viết $x = t^{1/2}$ dưới dạng mũ phân số ngay từ đầu sẽ giúp bước cộng trừ số mũ ở sau không bao giờ nhầm.`
              }
            },
            {
              stepIndex: 2,
              title: 'Tính vi phân dx theo dt và kiểm tra đổi cận',
              actionTag: 'Lấy vi phân & Đổi cận',
              latex: tex`dx = (t^{1/2})'\,dt = \hlR{\frac{1}{2}t^{-1/2}\,dt}; \qquad \begin{cases} x = 0 \implies \hlR{t = 0} \\ x \to +\infty \implies \hlR{t \to +\infty} \end{cases}`,
              transitionLabel: 'Đạo hàm (t^(1/2))\' = (1/2)t^(-1/2)',
              explanation: tex`Lấy đạo hàm $x = t^{1/2}$ được $dx = \frac{1}{2}t^{-1/2}\,dt$. Kiểm tra cận: khi $x = 0 \implies t = 0$, khi $x \to +\infty \implies t \to +\infty$ (cận $(0, +\infty)$ giữ nguyên không đổi!).`,
              narrationText: 'Lấy vi phân x bằng t mũ một phần hai ta được d x bằng một phần hai nhân t mũ trừ một phần hai d t. Đổi cận thấy khi x bằng 0 thì t bằng 0, khi x ra dương vô cực thì t cũng ra dương vô cực.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-power-rad',
                  role: 'prerequisite',
                  whyUsed: 'Đạo hàm lũy thừa mũ phân số: (t^(1/2))\' = (1/2)t^(1/2 - 1) = (1/2)t^(-1/2).',
                  mappings: [
                    { symbolLatex: tex`\alpha`, expressionLatex: tex`\frac{1}{2}`, note: '1/2 - 1 = -1/2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mũ $-1/2$ xuất hiện trong $dx = \frac{1}{2}t^{-1/2}\,dt$.`,
                whyThisStep: tex`Đây là phần mà 50% sinh viên hay bỏ quên nếu chỉ nhẩm vội $x^4 = t^2$!`,
                pitfallToAvoid: tex`Quên hệ số $\frac{1}{2}$ hoặc quên $t^{-1/2}$ của $dx$ sẽ làm sai cả bậc của hàm Gamma lẫn hệ số đáp án!`
              }
            },
            {
              stepIndex: 3,
              title: 'Thế x⁴, e^(-x²), dx vào tích phân và gom số mũ của t',
              actionTag: 'Thế & Gom lũy thừa t',
              latex: tex`I = \int_0^{+\infty} \hlA{(t^{1/2})^4} \cdot \hlA{e^{-t}} \cdot \hlA{\frac{1}{2}t^{-1/2}\,dt} = \frac{1}{2}\int_0^{+\infty} t^{2 - 1/2} e^{-t}\,dt = \hlR{\frac{1}{2}\int_0^{+\infty} t^{3/2} e^{-t}\,dt}`,
              transitionLabel: 'Gom t² · t^(-1/2) = t^(3/2)',
              explanation: tex`Ta có $x^4 = (t^{1/2})^4 = t^2$. Nhân $t^2 \cdot t^{-1/2} = t^{2 - 1/2} = t^{3/2}$ và đưa hằng số $\frac{1}{2}$ ra ngoài dấu tích phân.`,
              narrationText: 'Thay tất cả vào tích phân: x mũ 4 bằng t bình phương, nhân với t mũ trừ một phần hai từ d x ta cộng số mũ 2 trừ một phần hai được t mũ ba phần hai, đưa hệ số một phần hai ra trước dấu tích phân.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: 'Nhân hai lũy thừa cùng cơ số: t² · t^(-1/2) = t^(2 - 1/2) = t^(3/2).',
                  mappings: [
                    { symbolLatex: tex`t^m \cdot t^n`, expressionLatex: tex`t^2 \cdot t^{-1/2} = t^{3/2}`, note: '2 - 1/2 = 3/2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Biểu thức $\int_0^{+\infty} t^{3/2} e^{-t}\,dt$ đã khớp hoàn toàn với định nghĩa của $\Gamma(p)$!`,
                whyThisStep: tex`Chỉ còn bước đọc đúng giá trị của tham số $p$ từ số mũ $\frac{3}{2}$.`,
                pitfallToAvoid: tex`Đừng nhìn thấy $t^{3/2}$ mà viết vội $\Gamma\!\left(\frac{3}{2}\right)$ — phải cộng thêm $1$ vào số mũ!`
              }
            },
            {
              stepIndex: 4,
              title: 'Đọc đúng tham số p từ p - 1 = 3/2 và chuyển sang ký hiệu Γ(5/2)',
              actionTag: 'Nhận diện Γ(5/2)',
              latex: tex`p - 1 = \frac{3}{2} \implies p = \frac{3}{2} + 1 = \hlA{\frac{5}{2}} > 0 \implies I = \hlR{\frac{1}{2}\,\Gamma\!\left(\frac{5}{2}\right)}`,
              transitionLabel: 'Áp dụng ∫₀^(+∞) t^(p-1) e^(-t) dt = Γ(p)',
              explanation: tex`Trong định nghĩa $\Gamma(p) = \int_0^{+\infty} t^{p - 1}e^{-t}\,dt$, đối chiếu $p - 1 = \frac{3}{2}$ suy ra $p = \frac{5}{2} > 0$ (hội tụ). Vậy $I = \frac{1}{2}\Gamma\!\left(\frac{5}{2}\right)$.`,
              narrationText: 'Đối chiếu với định nghĩa hàm Gamma có số mũ p trừ 1 bằng 3 phần 2, ta cộng thêm 1 tìm được p bằng 5 phần 2. Vậy I bằng một phần hai nhân Gamma của 5 phần 2.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch6-euler-gamma-beta',
                  role: 'primary',
                  whyUsed: 'Định nghĩa Hàm Gamma Γ(p) với p = 5/2 > 0.',
                  mappings: [
                    { symbolLatex: tex`p - 1`, expressionLatex: tex`\frac{3}{2}`, note: 'Số mũ của t trong tích phân' },
                    { symbolLatex: tex`p`, expressionLatex: tex`\frac{5}{2}`, note: 'Đối số của Hàm Gamma' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mẹo viết tách $t^{3/2} = t^{\frac{5}{2} - 1}$ ngay trong bài thi sẽ giúp không bao giờ đọc nhầm $p$!`,
                whyThisStep: tex`Chuyển trọn vẹn tích phân suy rộng thành giá trị của hàm đặc biệt Gamma.`,
                pitfallToAvoid: tex`Luôn kiểm tra $p > 0$ để đảm bảo tích phân Gamma hội tụ.`
              }
            },
            {
              stepIndex: 5,
              title: 'Dùng công thức hạ bậc Γ(p + 1) = p·Γ(p) hai lần lùi về Γ(1/2)',
              actionTag: 'Hạ bậc Hàm Gamma',
              latex: tex`\Gamma\!\left(\frac{5}{2}\right) = \Gamma\!\left(\hlA{\frac{3}{2}} + 1\right) = \hlR{\frac{3}{2}}\,\Gamma\!\left(\frac{3}{2}\right) = \frac{3}{2} \cdot \hlR{\frac{1}{2}}\,\Gamma\!\left(\frac{1}{2}\right) = \hlR{\frac{3}{4}\sqrt{\pi}}`,
              transitionLabel: 'Áp dụng Γ(p + 1) = p·Γ(p) và Γ(1/2) = √π',
              explanation: tex`Áp dụng liên tiếp $\Gamma(p + 1) = p\,\Gamma(p)$: lần 1 từ $\frac{5}{2}$ lùi $1$ còn $\frac{3}{2}\Gamma\!\left(\frac{3}{2}\right)$; lần 2 từ $\frac{3}{2}$ lùi $1$ còn $\frac{1}{2}\Gamma\!\left(\frac{1}{2}\right)$. Thay giá trị chuẩn $\Gamma\!\left(\frac{1}{2}\right) = \sqrt{\pi}$ được $\frac{3}{4}\sqrt{\pi}$.`,
              narrationText: 'Dùng công thức truy hồi hạ bậc Gamma của p cộng 1 bằng p nhân Gamma p hai lần liên tiếp: Gamma của 5 phần 2 bằng 3 phần 2 nhân 1 phần 2 nhân Gamma của 1 phần 2. Thay Gamma của 1 phần 2 bằng căn pi, ta được 3 phần 4 căn pi.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch6-euler-gamma-beta',
                  role: 'primary',
                  whyUsed: 'Công thức truy hồi Γ(p + 1) = p·Γ(p) và hằng số chuẩn Γ(1/2) = √π.',
                  mappings: [
                    { symbolLatex: tex`\Gamma\!\left(\frac{5}{2}\right)`, expressionLatex: tex`\frac{3}{2}\cdot\frac{1}{2}\,\Gamma\!\left(\frac{1}{2}\right)`, note: 'Hạ mỗi bước 1 đơn vị' },
                    { symbolLatex: tex`\Gamma\!\left(\frac{1}{2}\right)`, expressionLatex: tex`\sqrt{\pi}`, note: 'Giá trị cơ sở bán nguyên' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mẹo nhớ nhanh công thức hạ bậc: lấy số bên trong $\Gamma(\dots)$ **trừ đi 1** đưa ra ngoài làm thừa số nhân, rồi giữ nguyên số vừa trừ đó ở bên trong $\Gamma$! ($\frac{5}{2} - 1 = \frac{3}{2} \implies \frac{3}{2}\Gamma(\frac{3}{2})$).`,
                whyThisStep: tex`Mọi $\Gamma\left(n + \frac{1}{2}\right)$ đều rút gọn được về tích các phân số lẻ phần $2$ nhân với $\sqrt{\pi}$.`,
                pitfallToAvoid: tex`Đừng nhân nhầm $\frac{5}{2}$ ở đầu (phải là $\frac{3}{2} \cdot \frac{1}{2}$ chứ không có $\frac{5}{2}$!).`
              }
            },
            {
              stepIndex: 6,
              title: 'Nhân với hệ số 1/2 ở ngoài và chốt kết quả cuối cùng',
              actionTag: 'Hoàn tất đáp án',
              latex: tex`I = \frac{1}{2} \cdot \frac{3}{4}\sqrt{\pi} = \hlR{\frac{3\sqrt{\pi}}{8}}`,
              transitionLabel: 'Nhân 1/2 · (3/4)√π',
              explanation: tex`Thay $\Gamma\!\left(\frac{5}{2}\right) = \frac{3}{4}\sqrt{\pi}$ vào biểu thức $I = \frac{1}{2}\Gamma\!\left(\frac{5}{2}\right)$ ở Bước 4, nhân hai phân số được $I = \frac{3\sqrt{\pi}}{8}$.`,
              narrationText: 'Cuối cùng, nhân hệ số một phần hai ở Bước 4 với 3 phần 4 căn pi, ta thu được kết quả 3 căn pi chia 8.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-muldiv',
                  role: 'prerequisite',
                  whyUsed: 'Nhân hai phân số (1/2) · (3/4) = 3/8.',
                  mappings: [
                    { symbolLatex: tex`\frac{1}{2}\cdot\frac{3}{4}`, expressionLatex: tex`\frac{3}{8}`, note: 'Mẫu số 2 · 4 = 8' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Nếu đề hỏi trên toàn trục $\int_{-\infty}^{+\infty} x^4 e^{-x^2}\,dx$, vì hàm chẵn nên chỉ cần nhân đôi đáp số này thành $\frac{3\sqrt{\pi}}{4}$!`,
                whyThisStep: tex`Đây đồng thời là công thức tính mô-men bậc 4 của phân phối chuẩn Gauss trong Xác suất Thống kê!`,
                pitfallToAvoid: tex`Đừng bỏ quên thừa số $\frac{1}{2}$ của Bước 4 khi kết luận.`
              }
            }
          ]
        },
        {
          id: 'calc1-ch6-ex12-beta-trig',
          difficulty: 'trung-binh',
          title: 'Tính siêu tốc tích phân lũy thừa bậc cao lượng giác trên [0, π/2] bằng Hàm Beta – Gamma',
          problemStatement: tex`Sử dụng Hàm Beta và Hàm Gamma, tính tích phân xác định $I = \int_0^{\pi/2} \sin^4 x \cos^6 x\,dx$.`,
          problemLatex: tex`I = \int_0^{\pi/2} \sin^4 x \cos^6 x\,dx`,
          goalSummary: tex`Đối chiếu biểu diễn lượng giác $\frac{1}{2}B(p, q)$ của Hàm Beta để tìm $p = \frac{5}{2}, q = \frac{7}{2}$, chuyển sang Hàm Gamma $\frac{\Gamma(5/2)\Gamma(7/2)}{2\Gamma(6)}$ và rút gọn giai thừa để ra kết quả mà không phải hạ bậc lượng giác 5 lần.`,
          finalAnswerLatex: tex`I = \frac{3\pi}{512}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Nhận diện dạng lượng giác trên [0, π/2] của Hàm Beta',
              actionTag: 'Nhận diện Hàm Beta lượng giác',
              latex: tex`I = \int_0^{\pi/2} \sin^{\hlT{4}} x \cos^{\hlT{6}} x\,dx = \frac{1}{2}B(p, q) \quad \text{với } \begin{cases} 2p - 1 = 4 \\ 2q - 1 = 6 \end{cases}`,
              transitionLabel: 'Đối chiếu ∫₀^(π/2) sin^(2p-1)x cos^(2q-1)x dx = (1/2)B(p, q)',
              explanation: tex`Nếu làm bằng công thức hạ bậc Chương 5 cho bậc $4 + 6 = 10$ sẽ cực kỳ dài và dễ nhầm. Nhờ cận đúng bằng $\left[0, \frac{\pi}{2}\right]$, ta đối chiếu ngay với biểu diễn lượng giác của Hàm Beta!`,
              narrationText: 'Với bậc chẵn tổng cộng lên tới bậc 10 trên đoạn từ 0 đến pi chia 2, thay vì hạ bậc lượng giác rất dài, ta đối chiếu trực tiếp với công thức lượng giác của hàm Beta có 2 p trừ 1 bằng 4 và 2 q trừ 1 bằng 6.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch6-euler-gamma-beta',
                  role: 'primary',
                  whyUsed: 'Biểu diễn lượng giác của Hàm Beta trên [0, π/2].',
                  mappings: [
                    { symbolLatex: tex`2p - 1`, expressionLatex: tex`4`, note: 'Số mũ của sin x' },
                    { symbolLatex: tex`2q - 1`, expressionLatex: tex`6`, note: 'Số mũ của cos x' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cận tích phân là $\left[0, \frac{\pi}{2}\right]$ và hàm dưới tích phân là $\sin^m x \cos^n x$.`,
                whyThisStep: tex`Rút ngắn bài giải 2 trang giấy hạ bậc xuống còn 5 dòng số học!`,
                pitfallToAvoid: tex`Ghi sẵn hệ số **$\frac{1}{2}$** đứng trước $B(p, q)$ ngay từ dòng đầu tiên để không bao giờ quên!`
              }
            },
            {
              stepIndex: 2,
              title: 'Giải tìm cặp tham số p, q và tính tổng p + q',
              actionTag: 'Tính tham số p, q',
              latex: tex`p = \frac{4 + 1}{2} = \hlR{\frac{5}{2}} > 0, \qquad q = \frac{6 + 1}{2} = \hlR{\frac{7}{2}} > 0 \implies p + q = \frac{5 + 7}{2} = \hlR{6}`,
              transitionLabel: 'Lấy (mũ + 1) chia 2',
              explanation: tex`Từ $2p - 1 = 4 \implies p = \frac{5}{2}$, từ $2q - 1 = 6 \implies q = \frac{7}{2}$. Tổng $p + q = \frac{5}{2} + \frac{7}{2} = \frac{12}{2} = 6$ là một số nguyên dương cực đẹp!`,
              narrationText: 'Lấy từng số mũ cộng 1 rồi chia 2: ta tìm được p bằng 5 phần 2, q bằng 7 phần 2, và tổng p cộng q bằng đúng số nguyên 6.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-eq-linear-ineq',
                  role: 'prerequisite',
                  whyUsed: 'Giải phương trình bậc nhất 2p - 1 = m ⇒ p = (m + 1)/2.',
                  mappings: [
                    { symbolLatex: tex`p,\; q`, expressionLatex: tex`\frac{5}{2},\; \frac{7}{2}`, note: 'Đều dương nên thỏa điều kiện hội tụ' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Vì cả hai mũ $4$ và $6$ đều chẵn nên $p$ và $q$ đều là bán nguyên ($\frac{5}{2}, \frac{7}{2}$), hai cái $\sqrt{\pi}$ nhân nhau sẽ sinh ra chữ $\pi$ đẹp mắt!`,
                whyThisStep: tex`Chuẩn bị sẵn $p, q$ và $p + q$ cho công thức cầu nối Beta – Gamma.`,
                pitfallToAvoid: tex`Tính tổng $\frac{5}{2} + \frac{7}{2} = \frac{12}{2} = 6$ thật chuẩn.`
              }
            },
            {
              stepIndex: 3,
              title: 'Chuyển Hàm Beta sang Hàm Gamma qua công thức liên hệ',
              actionTag: 'Liên hệ Beta – Gamma',
              latex: tex`I = \frac{1}{2}B\!\left(\frac{5}{2}, \frac{7}{2}\right) = \hlR{\frac{\Gamma\!\left(\frac{5}{2}\right)\cdot \Gamma\!\left(\frac{7}{2}\right)}{2\,\Gamma(6)}}`,
              transitionLabel: 'Áp dụng B(p, q) = Γ(p)Γ(q) / Γ(p + q)',
              explanation: tex`Áp dụng công thức cầu nối $B(p, q) = \frac{\Gamma(p)\Gamma(q)}{\Gamma(p + q)}$ với $p = \frac{5}{2}$, $q = \frac{7}{2}$ và $p + q = 6$, nhớ giữ thừa số $2$ dưới mẫu.`,
              narrationText: 'Áp dụng công thức liên hệ giữa hàm Beta và hàm Gamma, ta biểu diễn I bằng tích Gamma của 5 phần 2 nhân Gamma của 7 phần 2, tất cả chia cho 2 lần Gamma của 6.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch6-euler-gamma-beta',
                  role: 'primary',
                  whyUsed: 'Công thức liên hệ B(p, q) = Γ(p)Γ(q) / Γ(p + q).',
                  mappings: [
                    { symbolLatex: tex`\Gamma(p)\Gamma(q)`, expressionLatex: tex`\Gamma\!\left(\frac{5}{2}\right)\Gamma\!\left(\frac{7}{2}\right)`, note: 'Tử số' },
                    { symbolLatex: tex`2\Gamma(p + q)`, expressionLatex: tex`2\Gamma(6)`, note: 'Mẫu số có số 2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Ba giá trị Gamma riêng rẽ cần tính: $\Gamma(5/2)$, $\Gamma(7/2)$ và $\Gamma(6)$.`,
                whyThisStep: tex`Tách bài toán tích phân thành phép tính giai thừa sơ cấp.`,
                pitfallToAvoid: tex`Kiểm tra lại chữ số $2$ trước $\Gamma(6)$ dưới mẫu (từ hệ số $\frac{1}{2}B(p, q)$).`
              }
            },
            {
              stepIndex: 4,
              title: 'Tính các giá trị Γ(5/2) và Γ(7/2) theo √π bằng hạ bậc',
              actionTag: 'Tính tử số Gamma',
              latex: tex`\begin{cases} \Gamma\!\left(\frac{5}{2}\right) = \frac{3}{2}\cdot\frac{1}{2}\Gamma\!\left(\frac{1}{2}\right) = \hlR{\frac{3}{4}\sqrt{\pi}} \\ \Gamma\!\left(\frac{7}{2}\right) = \frac{5}{2}\Gamma\!\left(\frac{5}{2}\right) = \frac{5}{2}\cdot\frac{3}{4}\sqrt{\pi} = \hlR{\frac{15}{8}\sqrt{\pi}} \end{cases}`,
              transitionLabel: 'Dùng Γ(p + 1) = p·Γ(p) và Γ(1/2) = √π',
              explanation: tex`Ta tính $\Gamma\!\left(\frac{5}{2}\right) = \frac{3}{4}\sqrt{\pi}$, sau đó tận dụng ngay kết quả vừa tính để suy ra $\Gamma\!\left(\frac{7}{2}\right) = \frac{5}{2}\Gamma\!\left(\frac{5}{2}\right) = \frac{15}{8}\sqrt{\pi}$ trong 2 giây!`,
              narrationText: 'Hạ bậc Gamma của 5 phần 2 được 3 phần 4 căn pi. Từ đó nhân thêm 5 phần 2 ta suy ra ngay Gamma của 7 phần 2 bằng 15 phần 8 căn pi.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch6-euler-gamma-beta',
                  role: 'primary',
                  whyUsed: 'Công thức hạ bậc Γ(p + 1) = p·Γ(p) cho các số bán nguyên.',
                  mappings: [
                    { symbolLatex: tex`\Gamma(5/2)`, expressionLatex: tex`\frac{3}{4}\sqrt{\pi}`, note: '(3/2)·(1/2)·√π' },
                    { symbolLatex: tex`\Gamma(7/2)`, expressionLatex: tex`\frac{15}{8}\sqrt{\pi}`, note: '(5/2)·Γ(5/2)' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tính $\Gamma(5/2)$ trước rồi nhân $\frac{5}{2}$ để ra $\Gamma(7/2)$ giúp không phải hạ bậc lại từ đầu!`,
                whyThisStep: tex`Nhân hai kết quả này lại, $\sqrt{\pi} \cdot \sqrt{\pi} = \pi$ mất sạch dấu căn.`,
                pitfallToAvoid: tex`$\Gamma\!\left(\frac{7}{2}\right) = \frac{5}{2}\Gamma\!\left(\frac{5}{2}\right)$ (nhân với $\frac{5}{2}$, đừng nhân nhầm với $\frac{7}{2}$!).`
              }
            },
            {
              stepIndex: 5,
              title: 'Tính mẫu số 2·Γ(6) bằng giai thừa Γ(n + 1) = n!',
              actionTag: 'Tính mẫu số giai thừa',
              latex: tex`\Gamma(6) = \Gamma(\hlA{5} + 1) = \hlR{5!} = 120 \implies 2\,\Gamma(6) = 2 \cdot 120 = \hlR{240}`,
              transitionLabel: 'Chú ý Γ(6) = 5! (không phải 6!!)',
              explanation: tex`Với số nguyên dương: $\Gamma(6) = \Gamma(5 + 1) = 5! = 5 \cdot 4 \cdot 3 \cdot 2 \cdot 1 = 120$. Nhân với $2$ được mẫu số bằng $240$.`,
              narrationText: 'Ở dưới mẫu, đặc biệt lưu ý Gamma của 6 bằng 5 giai thừa bằng 120 chứ không phải 6 giai thừa. Nhân với 2 ta được mẫu số bằng 240.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch6-euler-gamma-beta',
                  role: 'primary',
                  whyUsed: 'Giá trị Hàm Gamma tại số nguyên dương: Γ(n + 1) = n!.',
                  mappings: [
                    { symbolLatex: tex`\Gamma(6)`, expressionLatex: tex`5! = 120`, note: 'Giảm 1 đơn vị trước khi lấy giai thừa' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cái bẫy $\Gamma(6) = 5!$!`,
                whyThisStep: tex`Giữ nguyên dạng tích $2 \cdot 120$ (hoặc $2 \cdot 5 \cdot 3 \cdot 8$) cũng rất tiện để lát rút gọn với tử số $3 \cdot 15 = 45$!`,
                pitfallToAvoid: tex`Viết nhầm $\Gamma(6) = 6! = 720$ là đáp số bị lệch đúng $6$ lần!`
              }
            },
            {
              stepIndex: 6,
              title: 'Thay tử và mẫu vào rút gọn phân số tối giản',
              actionTag: 'Rút gọn đáp án',
              latex: tex`I = \frac{\left(\frac{3}{4}\sqrt{\pi}\right)\cdot\left(\frac{15}{8}\sqrt{\pi}\right)}{240} = \frac{\frac{45\pi}{32}}{240} = \frac{3 \cdot \hlC{15}\,\pi}{32 \cdot 16 \cdot \hlC{15}} = \hlR{\frac{3\pi}{512}}`,
              transitionLabel: 'Rút gọn 45/240 = 3/16 và nhân 32 · 16 = 512',
              explanation: tex`Trên tử: $\frac{3}{4}\cdot\frac{15}{8}\cdot(\sqrt{\pi})^2 = \frac{45\pi}{32}$. Chia cho $240 = 15 \cdot 16$: rút gọn thừa số $15$ trên tử và dưới mẫu còn $\frac{3\pi}{32 \cdot 16} = \frac{3\pi}{512}$.`,
              narrationText: 'Thay tử số và mẫu số vào: căn pi nhân căn pi bằng pi, 3 nhân 15 bằng 45 phần 32 chia cho 240. Rút gọn cả tử và mẫu cho 15, lấy 32 nhân 16 bằng 512, ta thu được đáp án chính xác là 3 pi chia 512.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-muldiv',
                  role: 'prerequisite',
                  whyUsed: 'Nhân và chia phân số, rút gọn ước chung lớn nhất 15.',
                  mappings: [
                    { symbolLatex: tex`\frac{45}{32 \cdot 240}`, expressionLatex: tex`\frac{3}{32 \cdot 16} = \frac{3}{512}`, note: '2⁵ · 2⁴ = 2⁹ = 512' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Các mẫu số đều là lũy thừa của $2$: $4 \cdot 8 \cdot 16 = 2^2 \cdot 2^3 \cdot 2^4 = 2^9 = 512$!`,
                whyThisStep: tex`Nhẩm theo lũy thừa của $2$ ($2^9 = 512$) cực nhanh và chính xác không cần máy tính.`,
                pitfallToAvoid: tex`Kiểm tra lại $3$ không chia hết cho $2$ nên $\frac{3\pi}{512}$ đã tối giản tuyệt đối.`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'calc1-ch6-q11-gamma-val',
          question: tex`Giá trị của tích phân suy rộng $I = \int_0^{+\infty} x^5 e^{-x}\,dx$ bằng bao nhiêu?`,
          options: [
            tex`5! = 120`,
            tex`6! = 720`,
            tex`4! = 24`,
            tex`\frac{5!}{2} = 60`
          ],
          correctIndex: 0,
          explanation: tex`Đối chiếu với định nghĩa $\Gamma(p) = \int_0^{+\infty} x^{p - 1}e^{-x}\,dx$: ta có $p - 1 = 5 \implies p = 6$. Vậy $I = \Gamma(6) = \Gamma(5 + 1) = 5! = 120$.`
        },
        {
          id: 'calc1-ch6-q12-beta-def',
          question: tex`Tích phân $I = \int_0^1 x^2(1 - x)^3\,dx$ được biểu diễn qua Hàm Beta và có giá trị bằng bao nhiêu?`,
          options: [
            tex`B(2, 3) = \frac{1}{12}`,
            tex`B(3, 4) = \frac{1}{60}`,
            tex`B(3, 4) = \frac{1}{120}`,
            tex`\frac{1}{2}B(3, 4) = \frac{1}{120}`
          ],
          correctIndex: 1,
          explanation: tex`Đối chiếu $B(p, q) = \int_0^1 x^{p - 1}(1 - x)^{q - 1}\,dx$: ta có $p - 1 = 2 \implies p = 3$ và $q - 1 = 3 \implies q = 4$ (dạng đại số trên $[0, 1]$ KHÔNG có hệ số $\frac{1}{2}$!). Vậy $I = B(3, 4) = \frac{\Gamma(3)\Gamma(4)}{\Gamma(7)} = \frac{2! \cdot 3!}{6!} = \frac{2 \cdot 6}{720} = \frac{12}{720} = \frac{1}{60}$.`
        }
      ]
    }
  ];

  if (typeof window !== 'undefined' && window.MathRegistry) {
    window.MathRegistry.registerFormulas(FORMULAS);
  }
})();
