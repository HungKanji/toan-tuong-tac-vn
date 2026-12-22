(function () {
  'use strict';
  const tex = String.raw;

  const FORMULAS = [
    // =========================================================================
    // 1. DIỆN TÍCH HÌNH PHẲNG: ĐỀ-CÁC, THAM SỐ & TỌA ĐỘ CỰC
    // =========================================================================
    {
      id: 'calc1-ch7-planar-area',
      kind: 'main',
      courseId: 'calc1',
      chapterId: 'calc1-ch7-integral-applications',
      order: 1,
      universityTopic: 'Giải tích 1 — Diện tích hình phẳng (Đề-các, Tham số & Tọa độ cực)',
      title: 'Diện tích Hình phẳng trong Tọa độ Đề-các, Phương trình Tham số & Hệ Tọa độ cực',
      shortTitle: 'Diện tích hình phẳng (Đề-các, Tham số, Cực)',
      level: 'co-ban',
      formulaLatex: tex`S = \int_a^b \big|f(x) - g(x)\big|\,dx, \qquad S_{\text{cực}} = \frac{1}{2}\int_\alpha^\beta r^2(\varphi)\,d\varphi`,
      conditionsLatex: tex`f,\; g \text{ liên tục trên } [a, b]; \quad r(\varphi) \text{ liên tục trên } [\alpha, \beta] \; (0 < \beta - \alpha \le 2\pi)`,
      plainLanguage: tex`Muốn tính diện tích một miếng hình phẳng bất kỳ, hãy cắt nó thành vô số dải siêu mảnh rồi cộng dồn bằng tích phân: trong **tọa độ Đề-các** mỗi dải là một hình chữ nhật đứng có chiều cao bằng đường nằm trên trừ đường nằm dưới $|f(x) - g(x)|$ nhân bề rộng $dx$; còn trong **hệ tọa độ cực** mỗi lát cắt từ gốc $O$ là một hình quạt tròn nhỏ có diện tích $\frac{1}{2}r^2(\varphi)\,d\varphi$!`,
      miniExampleLatex: tex`S = \int_0^1 |x - x^2|\,dx = \int_0^1 (x - x^2)\,dx = \left[\frac{x^2}{2} - \frac{x^3}{3}\right]_0^1 = \frac{1}{6}`,
      miniExampleNote: tex`Trên $[0, 1]$ đường thẳng $y = x$ nằm trên parabol $y = x^2$ nên $|x - x^2| = x - x^2$.`,
      variants: [
        {
          title: 'Chiếu theo trục Oy (Cắt lát nằm ngang khi biên cho dưới dạng x = φ(y), x = ψ(y))',
          latex: tex`S = \int_c^d \big|\varphi(y) - \psi(y)\big|\,dy = \int_c^d \big(x_{\text{phải}}(y) - x_{\text{trái}}(y)\big)\,dy`,
          note: tex`Khi gặp đường cong dạng $x = y^2 - 2y$ và đường thẳng $x = y$, chiếu sang trục $Oy$ chỉ cần tính $1$ tích phân duy nhất thay vì phải tách căn làm $2$ miền theo $Ox$!`
        },
        {
          title: 'Đường cong cho bởi Phương trình Tham số x = x(t), y = y(t)',
          latex: tex`S = \int_{t_1}^{t_2} \big|y(t)\cdot x'(t)\big|\,dt \qquad \Big(\text{Đường cong kín giới hạn miền } D: \; S = \frac{1}{2}\left|\oint_{\partial D} \big(x\,dy - y\,dx\big)\right|\Big)`,
          note: tex`Thực chất là thay trực tiếp $y = y(t)$ và $dx = x'(t)\,dt$ vào công thức $\int_a^b |y|\,dx$ (ví dụ tính cực nhanh diện tích hình Elip $x = a\cos t, y = b\sin t$ ra $S = \pi a b$ hoặc một nhịp đường Cycloid!).`
        },
        {
          title: 'Hình quạt cong giới hạn bởi hai đường cong cực 0 ≤ r₁(φ) ≤ r₂(φ)',
          latex: tex`S = \frac{1}{2}\int_\alpha^\beta \Big[r_2^2(\varphi) - r_1^2(\varphi)\Big]\,d\varphi`,
          note: tex`Lấy diện tích quạt ngoài trừ diện tích quạt trong; nhớ phải bình phương từng bán kính $r_2^2 - r_1^2$ chứ KHÔNG PHẢI $(r_2 - r_1)^2$!`
        }
      ],
      patternRecognition: [
        tex`Đề bài cho hai đường $y = f(x)$ và $y = g(x)$ nhưng **CHƯA cho hai cận $a, b$** $\longrightarrow$ bước đầu tiên bắt buộc là giải phương trình hoành độ giao điểm $f(x) = g(x)$ để tìm cận nhỏ nhất $a$ và lớn nhất $b$ (cùng mọi giao điểm trung gian)!`,
        tex`Đường cong là các hình hoa hồng $r = a\cos(n\varphi)$, hình trái tim Cardioid $r = a(1 + \cos\varphi)$ hoặc Lemniscate $r^2 = a^2\cos 2\varphi$ $\longrightarrow$ dùng ngay công thức tọa độ cực $\frac{1}{2}\int_\alpha^\beta r^2(\varphi)\,d\varphi$!`,
        tex`Biên của miền chứa $y^2$ (như parabol nằm ngang $y^2 = 2px$) $\longrightarrow$ đổi vai trò lấy tích phân theo biến $dy$ (phải trừ trái).`
      ],
      patternKeywords: [
        'dien tich hinh phang',
        'phuong trinh hoanh do giao diem',
        'dien tich toa do cuc',
        '1/2 tich phan r binh d phi',
        'dien tich tham so',
        'hinh tim Cardioid'
      ],
      examTips: [
        tex`Quy tắc vàng xử lý $|f(x) - g(x)|$ trên $[a, b]$: Giải $f(x) - g(x) = 0$ tìm tất cả nghiệm $x_1 < x_2 < \dots < x_k$ nằm trong $(a, b)$. Trên mỗi khoảng con không còn nghiệm nào ở giữa, hiệu $f(x) - g(x)$ **không đổi dấu**, nên được phép đưa dấu trị tuyệt đối ra ngoài dấu tích phân: $\int_a^b |h(x)|\,dx = \left|\int_a^{x_1} h(x)\,dx\right| + \left|\int_{x_1}^b h(x)\,dx\right|$!`,
        tex`Trong hệ tọa độ cực, hãy triệt để tận dụng **tính đối xứng của cánh hoa / hình trái tim**: ví dụ hình Cardioid $r = a(1 + \cos\varphi)$ đối xứng qua trục cực $\varphi = 0$, chỉ cần tính nửa trên $\varphi \in [0, \pi]$ rồi nhân $2$, khi đó $2 \cdot \frac{1}{2} = 1$ triệt tiêu luôn phân số $\frac{1}{2}$!`,
        tex`Để tìm cận góc $\alpha, \beta$ của một cánh hoa cực (như $r = a\cos 2\varphi$), hãy cho $r(\varphi) = 0$ để tìm hai tia tiếp tuyến đi qua gốc cực $O$ kẹp lấy đúng 1 cánh hoa ($\cos 2\varphi = 0 \implies 2\varphi \in [-\frac{\pi}{2}, \frac{\pi}{2}] \implies \varphi \in [-\frac{\pi}{4}, \frac{\pi}{4}]$)!`
      ],
      classicMistakes: [
        tex`Đưa thẳng dấu trị tuyệt đối ra ngoài $\int_a^b |f(x) - g(x)|\,dx = \left|\int_a^b [f(x) - g(x)]\,dx\right|$ mà KHÔNG kiểm tra nghiệm giao điểm nằm giữa $(a, b)$ làm hai phần diện tích âm – dương tự trừ mất nhau!`,
        tex`Quên hệ số **$\frac{1}{2}$** hoặc quên **bình phương** $r(\varphi)$ trong công thức diện tích tọa độ cực $S = \frac{1}{2}\int_\alpha^\beta r^2(\varphi)\,d\varphi$!`,
        tex`Tính diện tích ra kết quả **số âm** hoặc có cộng thêm hằng số $+ C$ (diện tích hình học là một số thực dương xác định!).`
      ],
      prerequisiteIds: [
        'pre-eq-quadratic-viet',
        'pre-alg-abs-value',
        'pre-id-square-sum',
        'pre-trig-power-reduction',
        'pre-int-basic-table'
      ],
      relatedFormulaIds: [
        'calc1-ch6-riemann-newton-leibniz',
        'calc1-ch6-sub-ibp-definite',
        'calc1-ch7-volume-solids-revolution'
      ],
      workedExamples: [
        {
          id: 'calc1-ch7-ex1-area-cartesian',
          difficulty: 'de',
          title: 'Diện tích hình phẳng giới hạn bởi đường bậc ba và đường thẳng (3 giao điểm đổi dấu!)',
          problemStatement: tex`Tính diện tích hình phẳng $D$ giới hạn bởi đồ thị hàm số $y = x^3 - 3x$ và đường thẳng $y = x$.`,
          problemLatex: tex`S = \int_a^b \big|(x^3 - 3x) - x\big|\,dx`,
          goalSummary: tex`Lập phương trình hoành độ giao điểm tìm đủ 3 nghiệm $x = -2, 0, 2$, khai thác tính đối xứng (hoặc tách cận tại $x = 0$) để khử trị tuyệt đối và tính diện tích chính xác.`,
          finalAnswerLatex: tex`S = 8`,
          steps: [
            {
              stepIndex: 1,
              title: 'Lập phương trình hoành độ giao điểm để tìm toàn bộ các cận và điểm cắt',
              actionTag: 'Tìm hoành độ giao điểm',
              latex: tex`x^3 - 3x = x \iff \hlR{x^3 - 4x = 0} \iff x(x^2 - 4) = 0 \iff \begin{bmatrix} \hlR{x = -2} \\ \hlR{x = 0} \\ \hlR{x = 2} \end{bmatrix}`,
              transitionLabel: 'Cho f(x) = g(x) chuyển vế',
              explanation: tex`Đề chưa cho hai đường thẳng đứng $x = a, x = b$, nên miền kín $D$ được khóa bởi nghiệm nhỏ nhất $a = -2$ và nghiệm lớn nhất $b = 2$. Đặc biệt ở chính giữa còn có giao điểm thứ ba $x = 0 \in (-2, 2)$!`,
              narrationText: 'Đầu tiên ta giải phương trình hoành độ giao điểm x mũ 3 trừ 3 x bằng x, chuyển vế được x mũ 3 trừ 4 x bằng 0. Phương trình có ba nghiệm là âm 2, 0 và dương 2.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch7-planar-area',
                  role: 'primary',
                  whyUsed: 'Tìm hai biên ngoài [a, b] = [-2, 2] và điểm cắt trung gian x = 0 của hai đường cong.',
                  mappings: [
                    { symbolLatex: tex`f(x) - g(x)`, expressionLatex: tex`x^3 - 4x`, note: 'Hiệu hai hàm số' },
                    { symbolLatex: tex`a,\; c,\; b`, expressionLatex: tex`-2,\; 0,\; 2`, note: 'Ba hoành độ giao điểm' }
                  ]
                },
                {
                  formulaId: 'pre-id-diff-squares',
                  role: 'prerequisite',
                  whyUsed: 'Phân tích x² - 4 = (x - 2)(x + 2).',
                  mappings: [
                    { symbolLatex: tex`x^2 - 2^2`, expressionLatex: tex`(x - 2)(x + 2)`, note: 'Nghiệm ±2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đa thức bậc $3$ cắt đường thẳng tại $3$ điểm tạo thành **2 miền khép kín** nằm về hai phía của gốc tọa độ!`,
                whyThisStep: tex`Tìm đủ mọi nghiệm để không bỏ sót điểm đổi dấu $x = 0$ ở giữa.`,
                pitfallToAvoid: tex`Khi giải $x^3 = 4x$, CẤM chia hai vế cho $x$ vì sẽ làm mất nghiệm $x = 0$ và dẫn tới sai hoàn toàn bài toán!`
              }
            },
            {
              stepIndex: 2,
              title: 'Thiết lập công thức tích phân diện tích với dấu giá trị tuyệt đối trên [-2, 2]',
              actionTag: 'Thiết lập tích phân diện tích',
              latex: tex`S = \int_{\hlA{-2}}^{\hlA{2}} \big|\hlT{x^3 - 4x}\big|\,dx`,
              transitionLabel: 'Áp dụng S = ∫_a^b |f(x) - g(x)| dx',
              explanation: tex`Diện tích hình phẳng giới hạn từ giao điểm ngoài cùng bên trái $x = -2$ đến ngoài cùng bên phải $x = 2$ là $S = \int_{-2}^2 |x^3 - 4x|\,dx$.`,
              narrationText: 'Ráp vào công thức diện tích hình phẳng từ nghiệm nhỏ nhất âm 2 đến nghiệm lớn nhất dương 2 của giá trị tuyệt đối x mũ 3 trừ 4 x d x.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch7-planar-area',
                  role: 'primary',
                  whyUsed: 'Công thức tổng quát diện tích hình phẳng trong tọa độ Đề-các.',
                  mappings: [
                    { symbolLatex: tex`[a, b]`, expressionLatex: tex`[-2, 2]`, note: 'Đoạn bao toàn bộ miền kín' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cận $[-2, 2]$ là đoạn đối xứng, còn bên trong trị tuyệt đối là $|x^3 - 4x|$!`,
                whyThisStep: tex`Nhờ có dấu giá trị tuyệt đối bọc ngoài hàm lẻ $x^3 - 4x$, cả hàm $|x^3 - 4x|$ trở thành **HÀM CHẴN**!`,
                pitfallToAvoid: tex`Nếu không có dấu $| \cdot |$ thì $\int_{-2}^2 (x^3 - 4x)\,dx = 0$ ngay lập tức — bạn thấy sức mạnh sinh tử của dấu trị tuyệt đối trong công thức diện tích chưa!`
              }
            },
            {
              stepIndex: 3,
              title: 'Dùng tính chất hàm chẵn |x³ - 4x| trên [-2, 2] để thu gọn về 2 lần đoạn [0, 2]',
              actionTag: 'Gấp đôi miền đối xứng',
              latex: tex`h(x) = |x^3 - 4x| \implies h(-x) = |-x^3 + 4x| = |x^3 - 4x| = h(x) \implies S = \hlR{2\int_0^2 |x^3 - 4x|\,dx}`,
              transitionLabel: 'Hàm chẵn trên đoạn đối xứng [-2, 2]',
              explanation: tex`Hai búp diện tích trên $[-2, 0]$ và $[0, 2]$ đối xứng tâm qua gốc $O$ nên có diện tích bằng hệt nhau. Áp dụng tính chất hàm chẵn trên $[-2, 2]$, ta rút về $S = 2\int_0^2 |x^3 - 4x|\,dx$.`,
              narrationText: 'Nhận thấy trị tuyệt đối của x mũ 3 trừ 4 x là hàm chẵn trên đoạn đối xứng từ âm 2 đến 2, nên diện tích S bằng 2 lần tích phân từ 0 đến 2.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch6-sub-ibp-definite',
                  role: 'related',
                  whyUsed: 'Tính chất tích phân hàm chẵn trên đoạn đối xứng [-a, a] bằng 2 lần tích phân trên [0, a].',
                  mappings: [
                    { symbolLatex: tex`h(x)`, expressionLatex: tex`|x^3 - 4x|`, note: 'Trị tuyệt đối biến hàm lẻ thành hàm chẵn!' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Vừa giảm một nửa khối lượng tính toán, vừa đưa cận dưới về số $0$ siêu đẹp!`,
                whyThisStep: tex`Trên $(0, 2)$ không còn nghiệm nào của $x^3 - 4x$ nữa nên dấu của $x^3 - 4x$ giữ nguyên cố định.`,
                pitfallToAvoid: tex`Nếu miền không đối xứng (ví dụ nghiệm là $-1, 0, 2$) thì chỉ cần tách $\int_{-1}^0 + \int_0^2$ như bình thường.`
              }
            },
            {
              stepIndex: 4,
              title: 'Xét dấu x³ - 4x trên [0, 2] để phá dấu giá trị tuyệt đối',
              actionTag: 'Phá trị tuyệt đối',
              latex: tex`\forall x \in [0, 2]:\; x^3 - 4x = x(x^2 - 4) \le 0 \implies |x^3 - 4x| = \hlR{4x - x^3} \implies S = 2\int_0^2 \hlR{(4x - x^3)}\,dx`,
              transitionLabel: 'Thử x = 1 ∈ (0, 2): 1³ - 4(1) = -3 < 0',
              explanation: tex`Với $x \in [0, 2]$, ta có $x \ge 0$ và $x^2 \le 4 \implies x^2 - 4 \le 0$, nên $x^3 - 4x \le 0$ (đường thẳng $y = x$ nằm phía trên đồ thị bậc ba!). Phá trị tuyệt đối đổi dấu thành $4x - x^3$.`,
              narrationText: 'Trên đoạn từ 0 đến 2, thử tại x bằng 1 thấy 1 trừ 4 bằng âm 3 âm, nên x mũ 3 trừ 4 x luôn nhỏ hơn hoặc bằng 0. Phá dấu giá trị tuyệt đối ta đổi dấu thành 4 x trừ x mũ 3.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-abs-value',
                  role: 'prerequisite',
                  whyUsed: 'Phá dấu trị tuyệt đối |A| = -A khi A ≤ 0.',
                  mappings: [
                    { symbolLatex: tex`|x^3 - 4x|`, expressionLatex: tex`4x - x^3`, note: 'Trên đoạn [0, 2]' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Chỉ cần nhẩm đúng 1 điểm thử $x = 1 \in (0, 2)$ là biết ngay dấu của cả khoảng $(0, 2)$!`,
                whyThisStep: tex`Vì hàm liên tục chỉ có thể đổi dấu tại nghiệm của nó, mà giữa $0$ và $2$ không còn nghiệm nào khác.`,
                pitfallToAvoid: tex`Đừng quên thừa số $2$ ở đằng trước dấu tích phân!`
              }
            },
            {
              stepIndex: 5,
              title: 'Lấy nguyên hàm và gắn cận Newton-Leibniz từ 0 đến 2',
              actionTag: 'Lấy nguyên hàm',
              latex: tex`S = 2\left[4\cdot\frac{x^2}{2} - \frac{x^4}{4}\right]_0^2 = 2\hlR{\left[2x^2 - \frac{x^4}{4}\right]_0^2}`,
              transitionLabel: 'Nguyên hàm của 4x là 2x², của x³ là x⁴/4',
              explanation: tex`Nguyên hàm của $4x$ là $2x^2$, nguyên hàm của $x^3$ là $\frac{x^4}{4}$.`,
              narrationText: 'Lấy nguyên hàm của 4 x trừ x mũ 3 được 2 x bình phương trừ x mũ 4 chia 4, thế cận từ 0 đến 2 và nhân với 2 ở ngoài.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch6-riemann-newton-leibniz',
                  role: 'related',
                  whyUsed: 'Áp dụng công thức Newton-Leibniz.',
                  mappings: [
                    { symbolLatex: tex`F(x)`, expressionLatex: tex`2x^2 - \frac{x^4}{4}`, note: 'Nguyên hàm trên [0, 2]' }
                  ]
                },
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Nguyên hàm lũy thừa cơ bản.',
                  mappings: [
                    { symbolLatex: tex`\int x^3\,dx`, expressionLatex: tex`\frac{x^4}{4}`, note: 'α = 3' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Rút gọn $\frac{4x^2}{2} = 2x^2$ ngay trước khi thay số.`,
                whyThisStep: tex`Tính số nguyên nhanh gọn không cần quy đồng nhiều.`,
                pitfallToAvoid: tex`Tại cận dưới $x = 0$, cả hai hạng tử $2(0)^2$ và $\frac{0^4}{4}$ đều bằng $0$.`
              }
            },
            {
              stepIndex: 6,
              title: 'Thế số tại cận x = 2 và kết luận diện tích S',
              actionTag: 'Thế cận & Kết luận',
              latex: tex`S = 2\left[\left(\hlA{2\cdot 2^2 - \frac{2^4}{4}}\right) - 0\right] = 2\big(8 - 4\big) = \hlR{8}`,
              transitionLabel: '2·4 - 16/4 = 8 - 4 = 4; nhân 2 bằng 8',
              explanation: tex`Thay $x = 2$: $2\cdot 4 - \frac{16}{4} = 8 - 4 = 4$ (mỗi búp có diện tích bằng $4$). Nhân $2$ được tổng diện tích $S = 8$ (đơn vị diện tích).`,
              narrationText: 'Thay cận x bằng 2 vào ngoặc vuông ta được 8 trừ 16 phần 4 bằng 4. Nhân với 2 bên ngoài, tổng diện tích của hình phẳng bằng 8.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch7-planar-area',
                  role: 'primary',
                  whyUsed: 'Hoàn tất tính diện tích hình phẳng (kết quả dương S = 8 > 0).',
                  mappings: [
                    { symbolLatex: tex`S`, expressionLatex: tex`8`, note: 'Đơn vị diện tích (đvdt)' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đáp số dương $S = 8 > 0$.`,
                whyThisStep: tex`Chốt kết quả diện tích trọn vẹn của cả hai miền khép kín.`,
                pitfallToAvoid: tex`Nhiều bạn chỉ tính trên $[0, 2]$ ra $4$ rồi dừng lại vì quên đề bài không hề giới hạn $x \ge 0$!`
              }
            }
          ]
        },
        {
          id: 'calc1-ch7-ex2-area-polar-cardioid',
          difficulty: 'trung-binh',
          title: 'Diện tích hình trái tim Cardioid trong Hệ tọa độ cực',
          problemStatement: tex`Tính diện tích miền phẳng giới hạn bởi đường cong hình tim (Cardioid) có phương trình trong hệ tọa độ cực $r = a(1 + \cos\varphi)$ ($a > 0$).`,
          problemLatex: tex`S = \frac{1}{2}\int_0^{2\pi} a^2(1 + \cos\varphi)^2\,d\varphi`,
          goalSummary: tex`Dùng tính đối xứng qua trục cực thu về $2 \cdot \frac{1}{2}\int_0^\pi r^2(\varphi)\,d\varphi$, khai triển bình phương, hạ bậc $\cos^2\varphi$ và thế cận tìm diện tích theo $a$.`,
          finalAnswerLatex: tex`S = \frac{3\pi a^2}{2}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Xác định góc quét và khai thác tính đối xứng của đường Cardioid',
              actionTag: 'Xét đối xứng tọa độ cực',
              latex: tex`r(\varphi) = \hlA{a(1 + \cos\varphi)} \ge 0,\; \forall \varphi \in [0, 2\pi]; \qquad r(-\varphi) = r(\varphi) \implies S = \hlR{2} \cdot \frac{1}{2}\int_{\hlR{0}}^{\hlR{\pi}} r^2(\varphi)\,d\varphi`,
              transitionLabel: 'Đối xứng qua trục cực φ = 0',
              explanation: tex`Vì $1 + \cos\varphi \ge 0$ với mọi $\varphi$ và tuần hoàn chu kỳ $2\pi$, đường Cardioid khép kín khi $\varphi$ quét từ $0$ đến $2\pi$. Hơn nữa $\cos(-\varphi) = \cos\varphi$ nên hình đối xứng qua trục cực: diện tích toàn hình bằng $2$ lần nửa trên $\varphi \in [0, \pi]$.`,
              narrationText: 'Đường hình tim khép kín khi góc phi quét từ 0 đến 2 pi và đối xứng qua trục cực vì hàm cos là hàm chẵn. Do đó diện tích toàn hình bằng 2 lần diện tích nửa trên khi phi chạy từ 0 đến pi.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch7-planar-area',
                  role: 'primary',
                  whyUsed: 'Áp dụng công thức diện tích trong tọa độ cực S = (1/2) ∫ r²(φ) dφ kết hợp tính đối xứng.',
                  mappings: [
                    { symbolLatex: tex`r(\varphi)`, expressionLatex: tex`a(1 + \cos\varphi)`, note: 'Bán kính cực không âm' },
                    { symbolLatex: tex`[\alpha, \beta]`, expressionLatex: tex`[0, \pi] \text{ (nhân 2)}`, note: 'Nửa trên của Cardioid' }
                  ]
                },
                {
                  formulaId: 'pre-trig-associated-angles',
                  role: 'prerequisite',
                  whyUsed: 'Tính chất cos(-φ) = cos φ suy ra đối xứng qua trục cực.',
                  mappings: [
                    { symbolLatex: tex`\cos(-\varphi)`, expressionLatex: tex`\cos\varphi`, note: 'Đối xứng qua tia φ = 0' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Nhân $2$ gặp hệ số $\frac{1}{2}$ của công thức cực vừa khéo triệt tiêu $2 \cdot \frac{1}{2} = 1$!`,
                whyThisStep: tex`Giúp cận trên là $\pi$ (nơi $\sin\pi = 0$ và $\sin 2\pi = 0$) cực kỳ dễ tính nhẩm.`,
                pitfallToAvoid: tex`Nếu bạn lấy tích phân thẳng từ $0$ đến $2\pi$ với hệ số $\frac{1}{2}$ ở ngoài thì kết quả vẫn giống hệt 100%!`
              }
            },
            {
              stepIndex: 2,
              title: 'Thay r(φ) = a(1 + cos φ) và đưa hằng số a² ra ngoài dấu tích phân',
              actionTag: 'Thế biểu thức r²(φ)',
              latex: tex`S = \hlC{2} \cdot \hlC{\frac{1}{2}}\int_0^\pi \hlA{a^2}(1 + \cos\varphi)^2\,d\varphi = \hlR{a^2\int_0^\pi (1 + \cos\varphi)^2\,d\varphi}`,
              transitionLabel: 'Bình phương cả a lẫn (1 + cos φ)',
              explanation: tex`Rút gọn $2 \cdot \frac{1}{2} = 1$, bình phương $r^2 = a^2(1 + \cos\varphi)^2$ và đưa hằng số $a^2$ ra trước dấu tích phân.`,
              narrationText: 'Triệt tiêu 2 với một phần hai, bình phương bán kính cực và đưa hằng số a bình phương ra ngoài, ta được a bình nhân tích phân từ 0 đến pi của 1 cộng cos phi tất cả bình phương.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch7-planar-area',
                  role: 'primary',
                  whyUsed: 'Thiết lập tích phân r²(φ) theo góc cực φ.',
                  mappings: [
                    { symbolLatex: tex`r^2(\varphi)`, expressionLatex: tex`a^2(1 + \cos\varphi)^2`, note: 'Đơn vị diện tích tỷ lệ với a²' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Diện tích luôn có thứ nguyên độ dài bình phương ($a^2$)!`,
                whyThisStep: tex`Nếu nhìn đáp án của mình mà thấy bậc một $a$ (chứ không phải $a^2$) là biết ngay đã quên bình phương $r$!`,
                pitfallToAvoid: tex`Nhớ khai triển hằng đẳng thức $(1 + \cos\varphi)^2$ đầy đủ cả số hạng giữa $2\cos\varphi$!`
              }
            },
            {
              stepIndex: 3,
              title: 'Khai triển hằng đẳng thức bình phương của một tổng (1 + cos φ)²',
              actionTag: 'Khai triển hằng đẳng thức',
              latex: tex`S = a^2\int_0^\pi \left(\hlR{1 + 2\cos\varphi + \cos^2\varphi}\right)d\varphi`,
              transitionLabel: 'Áp dụng (1 + B)² = 1 + 2B + B²',
              explanation: tex`Khai triển $(1 + \cos\varphi)^2 = 1 + 2\cos\varphi + \cos^2\varphi$.`,
              narrationText: 'Khai triển hằng đẳng thức bình phương một tổng, bên trong tích phân thành 1 cộng 2 cos phi cộng cos bình phương phi.',
              durationMs: 3600,
              formulaRefs: [
                {
                  formulaId: 'pre-id-square-sum',
                  role: 'prerequisite',
                  whyUsed: 'Hằng đẳng thức (a + b)² = a² + 2ab + b².',
                  mappings: [
                    { symbolLatex: tex`(1 + \cos\varphi)^2`, expressionLatex: tex`1 + 2\cos\varphi + \cos^2\varphi`, note: 'Đủ 3 hạng tử' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hai hạng tử đầu ($1$ và $2\cos\varphi$) đã lấy nguyên hàm được ngay, chỉ còn vướng $\cos^2\varphi$ bậc hai.`,
                whyThisStep: tex`Chuẩn bị hạ bậc cho $\cos^2\varphi$.`,
                pitfallToAvoid: tex`Không bao giờ được viết sai $(1 + \cos\varphi)^2 = 1 + \cos^2\varphi$ (thiếu $2\cos\varphi$)!`
              }
            },
            {
              stepIndex: 4,
              title: 'Hạ bậc cos²φ và thu gọn hằng số tự do',
              actionTag: 'Hạ bậc & Thu gọn',
              latex: tex`S = a^2\int_0^\pi \left(1 + 2\cos\varphi + \hlA{\frac{1 + \cos 2\varphi}{2}}\right)d\varphi = a^2\int_0^\pi \left(\hlR{\frac{3}{2} + 2\cos\varphi + \frac{1}{2}\cos 2\varphi}\right)d\varphi`,
              transitionLabel: 'Thay cos²φ = (1 + cos 2φ)/2 và cộng 1 + 1/2 = 3/2',
              explanation: tex`Thay $\cos^2\varphi = \frac{1}{2} + \frac{1}{2}\cos 2\varphi$, rồi cộng hai hằng số $1 + \frac{1}{2} = \frac{3}{2}$.`,
              narrationText: 'Áp dụng công thức hạ bậc thay cos bình phương phi bằng một phần hai cộng một phần hai cos 2 phi. Gom hằng số 1 cộng một phần hai ta được ba phần hai.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-power-reduction',
                  role: 'prerequisite',
                  whyUsed: 'Công thức hạ bậc cos²φ = (1 + cos 2φ)/2.',
                  mappings: [
                    { symbolLatex: tex`\cos^2\varphi`, expressionLatex: tex`\frac{1}{2} + \frac{1}{2}\cos 2\varphi`, note: 'Tách phần hằng số 1/2' }
                  ]
                },
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Cộng phân số 1 + 1/2 = 3/2.',
                  mappings: [
                    { symbolLatex: tex`1 + \frac{1}{2}`, expressionLatex: tex`\frac{3}{2}`, note: 'Hệ số quyết định diện tích' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Con số $\frac{3}{2}$ vừa xuất hiện chính là "linh hồn" tạo ra đáp số $\frac{3\pi a^2}{2}$ (vì hai hàm $\cos\varphi, \cos 2\varphi$ tích phân trên $[0, \pi]$ sẽ triệt tiêu sạch về $0$)!`,
                whyThisStep: tex`Mọi hạng tử giờ đều là bậc nhất lấy nguyên hàm trực tiếp.`,
                pitfallToAvoid: tex`Nhớ chia $2$ cho cả $\cos 2\varphi$: hệ số trước $\cos 2\varphi$ là $\frac{1}{2}$.`
              }
            },
            {
              stepIndex: 5,
              title: 'Lấy nguyên hàm theo góc φ và gắn cận từ 0 đến π',
              actionTag: 'Lấy nguyên hàm',
              latex: tex`S = a^2\hlR{\left[\frac{3}{2}\varphi + 2\sin\varphi + \frac{1}{4}\sin 2\varphi\right]_0^\pi}`,
              transitionLabel: '∫ cos 2φ dφ = (1/2)sin 2φ ⇒ (1/2)·(1/2) = 1/4',
              explanation: tex`Nguyên hàm của $\frac{3}{2}$ theo $\varphi$ là $\frac{3}{2}\varphi$; của $2\cos\varphi$ là $2\sin\varphi$; của $\frac{1}{2}\cos 2\varphi$ là $\frac{1}{2}\cdot\frac{\sin 2\varphi}{2} = \frac{1}{4}\sin 2\varphi$.`,
              narrationText: 'Lấy nguyên hàm theo biến phi: ta được ba phần hai nhân phi, cộng 2 sin phi, cộng một phần tư sin 2 phi, thế cận từ 0 đến pi.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch6-riemann-newton-leibniz',
                  role: 'related',
                  whyUsed: 'Áp dụng công thức Newton-Leibniz theo biến góc φ.',
                  mappings: [
                    { symbolLatex: tex`F(\varphi)`, expressionLatex: tex`\frac{3}{2}\varphi + 2\sin\varphi + \frac{1}{4}\sin 2\varphi`, note: 'Nguyên hàm trên [0, π]' }
                  ]
                },
                {
                  formulaId: 'calc1-ch5-differential-table',
                  role: 'related',
                  whyUsed: 'Nguyên hàm ∫ cos(2φ) dφ = (1/2)sin(2φ).',
                  mappings: [
                    { symbolLatex: tex`\frac{1}{2}\int \cos 2\varphi\,d\varphi`, expressionLatex: tex`\frac{1}{4}\sin 2\varphi`, note: 'Chia hệ số góc 2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Biến lấy tích phân là $d\varphi$ nên nguyên hàm của $\frac{3}{2}$ là $\frac{3}{2}\varphi$ (đừng viết nhầm $\frac{3}{2}x$!).`,
                whyThisStep: tex`Chuẩn bị thay cận $\varphi = \pi$ và $\varphi = 0$.`,
                pitfallToAvoid: tex`Kiểm tra mẫu số $\frac{1}{4}\sin 2\varphi$ chuẩn xác.`
              }
            },
            {
              stepIndex: 6,
              title: 'Thế cận φ = π và φ = 0 để kết luận diện tích hình Cardioid',
              actionTag: 'Thế cận & Kết luận',
              latex: tex`S = a^2\left[\left(\frac{3}{2}\pi + 2\hlC{\sin\pi} + \frac{1}{4}\hlC{\sin 2\pi}\right) - (0 + 0 + 0)\right] = \hlR{\frac{3\pi a^2}{2}}`,
              transitionLabel: 'Vì sin π = sin 2π = sin 0 = 0',
              explanation: tex`Tại $\varphi = \pi$: $\sin\pi = 0$ và $\sin 2\pi = 0$, chỉ còn $\frac{3\pi}{2}$. Tại $\varphi = 0$: cả ba số hạng đều bằng $0$. Vậy diện tích hình Cardioid là $S = \frac{3\pi a^2}{2}$ (gấp $1.5$ lần diện tích hình tròn bán kính $a$!).`,
              narrationText: 'Thay cận phi bằng pi và phi bằng 0: vì sin của pi, sin của 2 pi và sin của 0 đều bằng 0 nên mọi số hạng lượng giác triệt tiêu sạch sẽ, chỉ còn lại đáp số tuyệt đẹp là 3 pi a bình phương chia 2.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-special-angles',
                  role: 'prerequisite',
                  whyUsed: 'Giá trị sin(kπ) = 0 với mọi số nguyên k.',
                  mappings: [
                    { symbolLatex: tex`\sin\pi,\; \sin 2\pi,\; \sin 0`, expressionLatex: tex`0`, note: 'Triệt tiêu toàn bộ phần sin' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Diện tích hình tim $r = a(1 \pm \cos\varphi)$ hoặc $r = a(1 \pm \sin\varphi)$ luôn bằng $\frac{3}{2}\pi a^2$.`,
                whyThisStep: tex`Một kết quả hình học cổ điển rất đáng nhớ để tự kiểm tra nhanh trong các bài trắc nghiệm và tích phân kép Chương 4 TCC2!`,
                pitfallToAvoid: tex`Đừng quên nhân hằng số $a^2$ đứng chờ bên ngoài ngoặc vuông.`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'calc1-ch7-q1-area- polar',
          question: tex`Công thức tính diện tích của hình quạt cong giới hạn bởi đường cong cực $r = r(\varphi)$ và hai tia $\varphi = \alpha, \varphi = \beta$ ($\alpha < \beta$) là công thức nào?`,
          options: [
            tex`S = \int_\alpha^\beta r(\varphi)\,d\varphi`,
            tex`S = \frac{1}{2}\int_\alpha^\beta r^2(\varphi)\,d\varphi`,
            tex`S = \pi\int_\alpha^\beta r^2(\varphi)\,d\varphi`,
            tex`S = 2\pi\int_\alpha^\beta r(\varphi)\,d\varphi`
          ],
          correctIndex: 1,
          explanation: tex`Diện tích hình quạt tròn vi phân góc mở $d\varphi$, bán kính $r(\varphi)$ là $dS = \frac{1}{2}r^2(\varphi)\,d\varphi$ (không có chữ $\pi$ vì góc $\varphi$ đo bằng radian: với cả hình tròn $\frac{1}{2}\cdot 2\pi \cdot R^2 = \pi R^2$), nên $S = \frac{1}{2}\int_\alpha^\beta r^2(\varphi)\,d\varphi$.`
        },
        {
          id: 'calc1-ch7-q2-area-ellipse-param',
          question: tex`Sử dụng phương trình tham số $x = a\cos t,\; y = b\sin t$ ($a, b > 0,\; t \in [0, 2\pi]$), diện tích toàn bộ hình Elip $\frac{x^2}{a^2} + \frac{y^2}{b^2} \le 1$ bằng bao nhiêu?`,
          options: [
            tex`\pi(a^2 + b^2)`,
            tex`\pi a b`,
            tex`2\pi a b`,
            tex`\frac{1}{2}\pi a b`
          ],
          correctIndex: 1,
          explanation: tex`Do Elip đối xứng qua cả 2 trục tọa độ nên $S = 4\int_0^a y\,dx$. Khi $x$ tăng từ $0$ đến $a$ thì $t$ giảm từ $\frac{\pi}{2}$ về $0$, với $dx = -a\sin t\,dt$: $S = 4\int_{\pi/2}^0 (b\sin t)(-a\sin t\,dt) = 4ab\int_0^{\pi/2} \sin^2 t\,dt = 4ab \cdot \frac{\pi}{4} = \pi a b$ (khi $a = b = R$ suy biến đúng về hình tròn $\pi R^2$!).`
        }
      ]
    },

    // =========================================================================
    // 2. ĐỘ DÀI CUNG ĐƯỜNG CONG PHẲNG (ĐỀ-CÁC, THAM SỐ & TỌA ĐỘ CỰC)
    // =========================================================================
    {
      id: 'calc1-ch7-arc-length',
      kind: 'main',
      courseId: 'calc1',
      chapterId: 'calc1-ch7-integral-applications',
      order: 2,
      universityTopic: 'Giải tích 1 — Độ dài cung đường cong phẳng',
      title: 'Độ dài Cung Đường cong Phẳng trong Tọa độ Đề-các, Tham số & Hệ Tọa độ cực',
      shortTitle: 'Độ dài cung đường cong (L)',
      level: 'trung-binh',
      formulaLatex: tex`L = \int_a^b \sqrt{1 + \big[f'(x)\big]^2}\,dx, \qquad L_{\text{ts}} = \int_{t_1}^{t_2} \sqrt{\big[x'(t)\big]^2 + \big[y'(t)\big]^2}\,dt`,
      conditionsLatex: tex`f \in C^1([a, b]); \quad x(t),\; y(t) \in C^1([t_1, t_2]) \text{ với } t_1 < t_2`,
      plainLanguage: tex`Tất cả mọi công thức độ dài cung thực chất chỉ là **Định lý Pythagore ở cấp độ vi mô**! Một đoạn cung siêu nhỏ $ds$ có cạnh ngang là $dx$ và cạnh đứng là $dy$, nên cạnh huyền là $ds = \sqrt{(dx)^2 + (dy)^2}$. Rút $dx$ ra ngoài căn được $\sqrt{1 + (y')^2}\,dx$; rút $dt$ ra ngoài căn được $\sqrt{(x'_t)^2 + (y'_t)^2}\,dt$; và trong tọa độ cực là $\sqrt{r^2 + (r'_\varphi)^2}\,d\varphi$!`,
      miniExampleLatex: tex`y = x \text{ trên } [0, 3] \implies L = \int_0^3 \sqrt{1 + 1^2}\,dx = 3\sqrt{2}`,
      miniExampleNote: tex`Khớp 100% với đường chéo hình vuông cạnh $3$ theo định lý Pythagore $\sqrt{3^2 + 3^2} = 3\sqrt{2}$.`,
      variants: [
        {
          title: 'Độ dài cung đường cong theo biến y: x = g(y) với c ≤ y ≤ d',
          latex: tex`L = \int_c^d \sqrt{1 + \big[g'(y)\big]^2}\,dy`,
          note: tex`Dùng khi phương trình cho dạng $x = g(y)$ hoặc khi $f'(x)$ không bị chặn tại đầu mút nhưng $g'(y)$ lại liên tục đẹp.`
        },
        {
          title: 'Độ dài cung đường cong trong Hệ tọa độ cực r = r(φ) (α ≤ φ ≤ β)',
          latex: tex`L_{\text{cực}} = \int_\alpha^\beta \sqrt{\big[r(\varphi)\big]^2 + \big[r'(\varphi)\big]^2}\,d\varphi \qquad \big(r \in C^1([\alpha, \beta]),\; \alpha < \beta\big)`,
          note: tex`Xuất phát từ $x = r\cos\varphi, y = r\sin\varphi \implies (x'_\varphi)^2 + (y'_\varphi)^2 = r^2 + (r'_\varphi)^2$! Ví dụ đường xoắn ốc logarit $r = a e^{k\varphi}$ có $\sqrt{r^2 + k^2 r^2} = r\sqrt{1 + k^2}$ cực đẹp!`
        },
        {
          title: 'Mẹo nhận diện "Bình phương Đúng" 1 + (y\')² = (A + B)² trong đề thi',
          latex: tex`y' = \frac{1}{2}\left(u - \frac{1}{u}\right) \implies 1 + (y')^2 = 1 + \frac{1}{4}\left(u^2 - 2 + \frac{1}{u^2}\right) = \left[\frac{1}{2}\left(u + \frac{1}{u}\right)\right]^2`,
          note: tex`Kinh điển nhất là dây xích $y = a\cosh\frac{x}{a}$ có $1 + \sinh^2\frac{x}{a} = \cosh^2\frac{x}{a}$, hoặc các hàm dạng $y = \frac{x^3}{6} + \frac{1}{2x}$, $y = \ln(\cos x)$: số $+1$ cộng vào làm $-2ab$ đổi dấu thành $+2ab$ để gom thành bình phương đúng khai căn sạch sẽ!`
        }
      ],
      patternRecognition: [
        tex`Đề bài yêu cầu tính **"Độ dài cung / Chu vi đường cong"** trên đoạn $[a, b]$, $[t_1, t_2]$ hoặc $[\alpha, \beta]$.`,
        tex`Hàm $y = f(x)$ có dạng $y = k x^{3/2}$ (khai căn bằng đặt ẩn phụ bậc nhất $t = 1 + \frac{9}{4}k^2 x$), hoặc dạng $y = a x^n + \frac{b}{x^{n-2}}$ / $y = \ln(\sin x)$ / $y = \cosh x$ (gom thành bình phương đúng dưới dấu căn!).`,
        tex`Đường cong tham số quen thuộc: đường Cycloid $\begin{cases} x = a(t - \sin t) \\ y = a(1 - \cos t) \end{cases}$ hoặc đường Astroid $\begin{cases} x = a\cos^3 t \\ y = a\sin^3 t \end{cases}$ (nhớ dùng công thức hạ bậc ngược $1 - \cos t = 2\sin^2\frac{t}{2}$ và giữ dấu $|\sin|$ khi khai căn!).`
      ],
      patternKeywords: [
        'do dai cung duong cong',
        'ds = can(1 + y phay binh) dx',
        'do dai cung tham so',
        'do dai cung toa do cuc',
        'duong Cycloid',
        'duong day xich Catenary'
      ],
      examTips: [
        tex`Khi tính $1 + [f'(x)]^2$ trong phòng thi, nếu thấy $f'(x)$ có dạng hiệu $A - B$ sao cho tích $2AB = \frac{1}{2}$ (hoặc $4AB = 1$ khi có hệ số $\frac{1}{2}$), đừng quy đồng bung bét vội! Số $+1$ cộng vào đúng bằng $+4AB$ ở giữa sẽ biến $(A - B)^2$ thành **$(A + B)^2$** giúp khai căn mất dấu căn ngay lập tức!`,
        tex`Khi khai căn $\sqrt{A^2(t)}$, LUÔN viết bước trung gian **$|A(t)|$** (có dấu trị tuyệt đối!) rồi kiểm tra dấu của $A(t)$ trên đoạn cận $[t_1, t_2]$! Ví dụ với Astroid trên $[0, 2\pi]$, $\sqrt{\sin^2 t\cos^2 t} = |\sin t\cos t|$ đổi dấu ở từng góc phần tư nên phải tính $4$ lần góc phần tư thứ nhất $[0, \frac{\pi}{2}]$!`,
        tex`Trong công thức độ dài cung, cận tích phân LUÔN viết theo chiều **tăng dần** ($a < b$, $t_1 < t_2$, $\alpha < \beta$) để $dx, dt, d\varphi > 0$ đảm bảo độ dài $L > 0$!`
      ],
      classicMistakes: [
        tex`Quên bình phương đạo hàm (viết sai $\sqrt{1 + f'(x)}$ thay vì $\sqrt{1 + [f'(x)]^2}$) hoặc đặt chính hàm $f(x)$ thay vì đạo hàm $f'(x)$ vào dưới dấu căn!`,
        tex`Trong hệ tọa độ cực, nhầm công thức độ dài cung $\int_\alpha^\beta \sqrt{r^2 + (r')^2}\,d\varphi$ thành $\int_\alpha^\beta \sqrt{1 + (r')^2}\,d\varphi$ (chữ số $1$ của hệ Đề-các phải thay bằng **$r^2(\varphi)$** trong hệ cực!).`,
        tex`Khai căn $\sqrt{\sin^2 u} = \sin u$ trên đoạn mà $\sin u$ bị âm (làm độ dài cung ra bằng $0$ hoặc âm vô lý!).`
      ],
      prerequisiteIds: [
        'pre-deriv-power-rad',
        'pre-deriv-trig-inv-hyp',
        'pre-id-square-sum',
        'pre-id-square-diff',
        'pre-rad-nth-rules',
        'pre-trig-power-reduction'
      ],
      relatedFormulaIds: [
        'calc1-ch5-sub-type1',
        'calc1-ch6-riemann-newton-leibniz',
        'calc1-ch7-surface-area-physics-apps'
      ],
      workedExamples: [
        {
          id: 'calc1-ch7-ex3-arclength-perfect-sq',
          difficulty: 'trung-binh',
          title: 'Độ dài cung trong tọa độ Đề-các: Kỹ thuật gom bình phương đúng 1 + (y\')²',
          problemStatement: tex`Tính độ dài cung đường cong $y = \frac{x^3}{6} + \frac{1}{2x}$ từ điểm có hoành độ $x = 1$ đến điểm có hoành độ $x = 2$.`,
          problemLatex: tex`L = \int_1^2 \sqrt{1 + (y')^2}\,dx \quad \text{với } y = \frac{x^3}{6} + \frac{1}{2x}`,
          goalSummary: tex`Tính đạo hàm $y' = \frac{1}{2}\left(x^2 - \frac{1}{x^2}\right)$, cộng thêm $1$ để biến bình phương của hiệu thành bình phương của tổng $\left[\frac{1}{2}\left(x^2 + \frac{1}{x^2}\right)\right]^2$, khai căn và tính tích phân trên $[1, 2]$.`,
          finalAnswerLatex: tex`L = \frac{17}{12}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Tính đạo hàm y\' = f\'(x) trên đoạn [1, 2]',
              actionTag: 'Tính đạo hàm y\'',
              latex: tex`y = \frac{1}{6}x^3 + \frac{1}{2}x^{-1} \implies y' = \frac{1}{6}\cdot 3x^2 + \frac{1}{2}(-1)x^{-2} = \hlR{\frac{1}{2}\left(x^2 - \frac{1}{x^2}\right)}`,
              transitionLabel: 'Đổi 1/(2x) = (1/2)x⁻¹ rồi lấy đạo hàm',
              explanation: tex`Trên đoạn $[1, 2]$ ($x > 0$), đạo hàm của $\frac{x^3}{6}$ là $\frac{x^2}{2}$, đạo hàm của $\frac{1}{2x}$ là $-\frac{1}{2x^2}$. Đặt $\frac{1}{2}$ chung được $y' = \frac{1}{2}\left(x^2 - \frac{1}{x^2}\right)$ liên tục trên $[1, 2]$.`,
              narrationText: 'Trước tiên ta tính đạo hàm y phẩy: đạo hàm của x mũ 3 chia 6 là x bình chia 2, đạo hàm của một trên hai x là trừ một trên hai x bình. Đặt một phần hai ra chung ta được một phần hai nhân mở ngoặc x bình trừ một trên x bình.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-power-rad',
                  role: 'prerequisite',
                  whyUsed: 'Đạo hàm lũy thừa dương (x³)\' = 3x² và lũy thừa âm (x⁻¹)\' = -x⁻².',
                  mappings: [
                    { symbolLatex: tex`(x^{-1})'`, expressionLatex: tex`-\frac{1}{x^2}`, note: 'Xuất hiện dấu trừ ở giữa' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cấu trúc "vàng" $y' = \frac{1}{2}\left(u - \frac{1}{u}\right)$ với $u = x^2$!`,
                whyThisStep: tex`Tích của hai hạng tử trong ngoặc $x^2 \cdot \frac{1}{x^2} = 1$ là hằng số! Đây là dấu hiệu 100% biểu thức $1 + (y')^2$ sẽ gom được thành bình phương đúng!`,
                pitfallToAvoid: tex`Đừng quy đồng $y' = \frac{x^4 - 1}{2x^2}$ vội; để nguyên dạng $\frac{1}{2}\left(x^2 - \frac{1}{x^2}\right)$ nhìn hằng đẳng thức dễ hơn gấp bội.`
              }
            },
            {
              stepIndex: 2,
              title: 'Bình phương đạo hàm (y\')²',
              actionTag: 'Khai triển (y\')²',
              latex: tex`(y')^2 = \frac{1}{4}\left(x^2 - \frac{1}{x^2}\right)^2 = \frac{1}{4}\left(x^4 - 2\cdot \hlC{x^2}\cdot\hlC{\frac{1}{x^2}} + \frac{1}{x^4}\right) = \hlR{\frac{1}{4}x^4 - \frac{1}{2} + \frac{1}{4x^4}}`,
              transitionLabel: 'Áp dụng (a - b)² = a² - 2ab + b²',
              explanation: tex`Bình phương $\frac{1}{2}$ ra $\frac{1}{4}$. Ở giữa $-2 \cdot x^2 \cdot \frac{1}{x^2} = -2$, nhân với $\frac{1}{4}$ ở ngoài thành $-\frac{1}{2}$!`,
              narrationText: 'Bình phương y phẩy: một phần hai bình phương thành một phần tư; khai triển bình phương của hiệu bên trong có tích hai lần x bình nhân một trên x bình bằng trừ 2, nhân với một phần tư ra hằng số âm một phần hai ở giữa.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-id-square-diff',
                  role: 'prerequisite',
                  whyUsed: 'Hằng đẳng thức (a - b)² = a² - 2ab + b².',
                  mappings: [
                    { symbolLatex: tex`-2ab`, expressionLatex: tex`-2\cdot x^2 \cdot \frac{1}{x^2} = -2`, note: 'Triệt tiêu sạch biến x ở hạng tử giữa' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hạng tử giữa là $-\frac{1}{2}$!`,
                whyThisStep: tex`Ngay bước sau khi cộng thêm số $+1$ của công thức $1 + (y')^2$, ta có $1 - \frac{1}{2} = +\frac{1}{2}$ (chỉ đổi đúng dấu $-$ thành dấu $+$)!`,
                pitfallToAvoid: tex`Nhớ bình phương cả hệ số $\left(\frac{1}{2}\right)^2 = \frac{1}{4}$ ở ngoài.`
              }
            },
            {
              stepIndex: 3,
              title: 'Tính 1 + (y\')² và thu gọn ngược thành bình phương của một tổng',
              actionTag: 'Gom bình phương đúng',
              latex: tex`1 + (y')^2 = \hlT{1} + \left(\frac{1}{4}x^4 \hlT{- \frac{1}{2}} + \frac{1}{4x^4}\right) = \frac{1}{4}x^4 \hlR{+ \frac{1}{2}} + \frac{1}{4x^4} = \hlR{\left[\frac{1}{2}\left(x^2 + \frac{1}{x^2}\right)\right]^2}`,
              transitionLabel: '1 - 1/2 = +1/2 ⇒ Hằng đẳng thức (a + b)²',
              explanation: tex`Cộng $1 - \frac{1}{2} = +\frac{1}{2}$. Đặt lại $\frac{1}{4}$ ra ngoài được $\frac{1}{4}\left(x^4 + 2 + \frac{1}{x^4}\right) = \left[\frac{1}{2}\left(x^2 + \frac{1}{x^2}\right)\right]^2$.`,
              narrationText: 'Cộng thêm 1 vào y phẩy bình phương: 1 trừ một phần hai biến thành cộng một phần hai. Toàn bộ biểu thức lập tức gom lại thành bình phương đúng của một phần hai nhân mở ngoặc x bình cộng một trên x bình!',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-id-square-sum',
                  role: 'prerequisite',
                  whyUsed: 'Gom ngược a² + 2ab + b² = (a + b)².',
                  mappings: [
                    { symbolLatex: tex`(a + b)^2`, expressionLatex: tex`\left(x^2 + \frac{1}{x^2}\right)^2`, note: 'Đổi từ dấu - của y\' sang dấu +!' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Phép màu kinh điển của bài toán độ dài cung: $y'$ mang dấu trừ ở giữa, còn $\sqrt{1 + (y')^2}$ giống hệt $y'$ nhưng đổi thành **dấu cộng** ở giữa!`,
                whyThisStep: tex`Biến tổng dưới dấu căn thành một bình phương hoàn hảo để khai căn.`,
                pitfallToAvoid: tex`Nếu ở bước này không gom được bình phương đúng, 99% là bạn đã tính sai hệ số đạo hàm ở Bước 1!`
              }
            },
            {
              stepIndex: 4,
              title: 'Thay vào công thức độ dài cung L và khai căn bậc hai',
              actionTag: 'Khai căn tích phân L',
              latex: tex`L = \int_1^2 \sqrt{\left[\frac{1}{2}\left(x^2 + \frac{1}{x^2}\right)\right]^2}\,dx = \frac{1}{2}\int_1^2 \hlR{\left(x^2 + x^{-2}\right)}\,dx`,
              transitionLabel: 'Vì x² + 1/x² > 0 nên √(A²) = |A| = A',
              explanation: tex`Vì $x^2 + \frac{1}{x^2} > 0$ với mọi $x \in [1, 2]$, khai căn bỏ dấu trị tuyệt đối và viết $\frac{1}{x^2} = x^{-2}$ để lấy nguyên hàm.`,
              narrationText: 'Thay vào công thức tích phân độ dài cung từ 1 đến 2. Vì x bình cộng một trên x bình luôn dương nên khai căn trực tiếp, đưa một phần hai ra ngoài và viết một trên x bình thành x mũ trừ 2.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch7-arc-length',
                  role: 'primary',
                  whyUsed: 'Áp dụng công thức độ dài cung trong tọa độ Đề-các L = ∫_a^b √(1 + (y\')²) dx.',
                  mappings: [
                    { symbolLatex: tex`\sqrt{1 + [f'(x)]^2}`, expressionLatex: tex`\frac{1}{2}\left(x^2 + \frac{1}{x^2}\right)`, note: 'Phần tử độ dài cung ds/dx' }
                  ]
                },
                {
                  formulaId: 'pre-rad-nth-rules',
                  role: 'prerequisite',
                  whyUsed: 'Hằng đẳng thức √(A²) = |A| = A khi A > 0.',
                  mappings: [
                    { symbolLatex: tex`A`, expressionLatex: tex`\frac{1}{2}\left(x^2 + \frac{1}{x^2}\right) > 0`, note: 'Dương trên [1, 2]' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mọi dấu căn đã biến mất, chỉ còn hai lũy thừa cơ bản $x^2$ và $x^{-2}$.`,
                whyThisStep: tex`Viết $x^{-2}$ tránh nhầm nguyên hàm của $\frac{1}{x^2}$ thành $\ln(x^2)$!`,
                pitfallToAvoid: tex`Nhắc lại lần nữa: nguyên hàm của $x^{-2}$ là $-\frac{1}{x}$ chứ KHÔNG PHẢI $\ln$!`
              }
            },
            {
              stepIndex: 5,
              title: 'Lấy nguyên hàm và gắn cận Newton-Leibniz từ 1 đến 2',
              actionTag: 'Lấy nguyên hàm',
              latex: tex`L = \frac{1}{2}\hlR{\left[\frac{x^3}{3} - \frac{1}{x}\right]_1^2}`,
              transitionLabel: '∫ x² dx = x³/3 và ∫ x⁻² dx = -1/x',
              explanation: tex`Nguyên hàm của $x^2$ là $\frac{x^3}{3}$, nguyên hàm của $x^{-2}$ là $\frac{x^{-1}}{-1} = -\frac{1}{x}$.`,
              narrationText: 'Lấy nguyên hàm từng hạng tử, ta được một phần hai nhân với ngoặc vuông x mũ 3 chia 3 trừ một trên x, thế cận từ 1 đến 2.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Nguyên hàm lũy thừa với α = 2 và α = -2.',
                  mappings: [
                    { symbolLatex: tex`\int x^{-2}\,dx`, expressionLatex: tex`-\frac{1}{x}`, note: 'Đổi dấu thành trừ' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dấu trừ trước $\frac{1}{x}$ do chia cho số mũ mới $-2 + 1 = -1$.`,
                whyThisStep: tex`Chuẩn bị thay cận $x = 2$ và $x = 1$.`,
                pitfallToAvoid: tex`Khi thay cận dưới $x = 1$ nhớ đóng mở ngoặc tròn vì bên trong có dấu trừ!`
              }
            },
            {
              stepIndex: 6,
              title: 'Thế cận trên x = 2, cận dưới x = 1 và thu gọn phân số',
              actionTag: 'Thế cận & Kết luận',
              latex: tex`L = \frac{1}{2}\left[\left(\hlA{\frac{8}{3} - \frac{1}{2}}\right) - \left(\hlM{\frac{1}{3} - 1}\right)\right] = \frac{1}{2}\left(\frac{7}{3} + \frac{1}{2}\right) = \frac{1}{2}\cdot\frac{17}{6} = \hlR{\frac{17}{12}}`,
              transitionLabel: '(8/3 - 1/3) + (-1/2 + 1) = 7/3 + 1/2 = 17/6',
              explanation: tex`Phá ngoặc gom cùng mẫu trước cho nhanh: $\left(\frac{8}{3} - \frac{1}{3}\right) + \left(-\frac{1}{2} + 1\right) = \frac{7}{3} + \frac{1}{2} = \frac{14 + 3}{6} = \frac{17}{6}$. Nhân với $\frac{1}{2}$ ở ngoài được $L = \frac{17}{12}$.`,
              narrationText: 'Thay cận x bằng 2 trừ đi mở ngoặc tại cận x bằng 1. Gom các phân số cùng mẫu: 8 phần 3 trừ 1 phần 3 được 7 phần 3; âm một phần hai cộng 1 được dương một phần hai. Cộng lại ra 17 phần 6 rồi nhân một phần hai bên ngoài, ta được độ dài cung bằng 17 phần 12.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch6-riemann-newton-leibniz',
                  role: 'related',
                  whyUsed: 'Tính hiệu F(2) - F(1).',
                  mappings: [
                    { symbolLatex: tex`F(2) - F(1)`, expressionLatex: tex`\frac{17}{6}`, note: 'Nhân 1/2 ra 17/12' }
                  ]
                },
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Quy đồng mẫu chung 6 cho 7/3 + 1/2 = 17/6.',
                  mappings: [
                    { symbolLatex: tex`\frac{7}{3} + \frac{1}{2}`, expressionLatex: tex`\frac{17}{6}`, note: '14/6 + 3/6' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mẹo gom cùng mẫu $\left(\frac{8}{3} - \frac{1}{3}\right)$ trước giúp nhẩm phân số nhanh gấp đôi và ít sai hơn quy đồng từng ngoặc riêng!`,
                whyThisStep: tex`Kiểm tra hợp lý hình học: trên $[1, 2]$ có $\Delta x = 1$, nên độ dài cung $L = \frac{17}{12} \approx 1.417 > \Delta x = 1$ (đường cong luôn dài hơn hình chiếu ngang của nó!).`,
                pitfallToAvoid: tex`Phá ngoặc $-\left(\frac{1}{3} - 1\right) = -\frac{1}{3} + 1$ (nhớ đổi $-1$ thành $+1$!).`
              }
            }
          ]
        },
        {
          id: 'calc1-ch7-ex4-arclength-cycloid',
          difficulty: 'kho',
          title: 'Độ dài một nhịp đường cong Tham số Cycloid (Bánh xe lăn)',
          problemStatement: tex`Tính độ dài một nhịp cung đường Cycloid cho bởi phương trình tham số $\begin{cases} x(t) = a(t - \sin t) \\ y(t) = a(1 - \cos t) \end{cases}$ với $a > 0$ và $t \in [0, 2\pi]$.`,
          problemLatex: tex`L = \int_0^{2\pi} \sqrt{\big[x'(t)\big]^2 + \big[y'(t)\big]^2}\,dt`,
          goalSummary: tex`Tính $x'(t), y'(t)$, rút gọn $[x'(t)]^2 + [y'(t)]^2 = 2a^2(1 - \cos t) = 4a^2\sin^2\frac{t}{2}$, khai căn chú ý dấu dương của $\sin\frac{t}{2}$ trên $[0, 2\pi]$ và lấy tích phân.`,
          finalAnswerLatex: tex`L = 8a`,
          steps: [
            {
              stepIndex: 1,
              title: 'Tính đạo hàm theo tham số t của x(t) và y(t)',
              actionTag: 'Tính x\'(t) và y\'(t)',
              latex: tex`\begin{cases} x'(t) = \big[a(t - \sin t)\big]' = \hlR{a(1 - \cos t)} \\ y'(t) = \big[a(1 - \cos t)\big]' = \hlR{a\sin t} \end{cases}`,
              transitionLabel: 'Đạo hàm từng thành phần theo t (a > 0 là hằng số)',
              explanation: tex`Lấy đạo hàm theo $t$: $(t - \sin t)' = 1 - \cos t$ nên $x'(t) = a(1 - \cos t)$; và $(1 - \cos t)' = 0 - (-\sin t) = \sin t$ nên $y'(t) = a\sin t$.`,
              narrationText: 'Bước đầu tiên, ta tính đạo hàm từng phương trình theo tham số t: x phẩy t bằng a nhân mở ngoặc 1 trừ cos t; y phẩy t bằng a nhân sin t.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-trig-inv-hyp',
                  role: 'prerequisite',
                  whyUsed: 'Đạo hàm (sin t)\' = cos t và (cos t)\' = -sin t.',
                  mappings: [
                    { symbolLatex: tex`(1 - \cos t)'`, expressionLatex: tex`+\sin t`, note: 'Hai dấu trừ thành cộng' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đường Cycloid là quỹ đạo của một điểm gắn trên vành bánh xe bán kính $a$ khi lăn không trượt đúng $1$ vòng ($t \in [0, 2\pi]$).`,
                whyThisStep: tex`Chuẩn bị hai thành phần vận tốc $x'(t), y'(t)$ để lắp vào công thức độ dài cung tham số.`,
                pitfallToAvoid: tex`Cẩn thận dấu đạo hàm của $-\cos t$ là $+\sin t$ (dù lát bình phương lên dấu cũng mất, nhưng viết sai đạo hàm sẽ bị trừ điểm trình bày!).`
              }
            },
            {
              stepIndex: 2,
              title: 'Tính tổng bình phương [x\'(t)]² + [y\'(t)]² và rút gọn lượng giác',
              actionTag: 'Rút gọn (x\')² + (y\')²',
              latex: tex`[x'(t)]^2 + [y'(t)]^2 = a^2(1 - 2\cos t + \hlA{\cos^2 t}) + a^2\hlA{\sin^2 t} = a^2(1 - 2\cos t + \hlR{1}) = \hlR{2a^2(1 - \cos t)}`,
              transitionLabel: 'Dùng cos²t + sin²t = 1',
              explanation: tex`Đặt $a^2$ chung, khai triển $(1 - \cos t)^2 = 1 - 2\cos t + \cos^2 t$, gom $\cos^2 t + \sin^2 t = 1$, cộng $1 + 1 = 2$ được $2a^2(1 - \cos t)$.`,
              narrationText: 'Tính tổng bình phương của x phẩy và y phẩy: đặt a bình ra ngoài, khai triển 1 trừ cos t tất cả bình rồi gom cos bình cộng sin bình bằng 1. Thu gọn 1 cộng 1 bằng 2, ta được 2 a bình nhân mở ngoặc 1 trừ cos t.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-fundamental',
                  role: 'prerequisite',
                  whyUsed: 'Hệ thức lượng giác cơ bản cos²t + sin²t = 1.',
                  mappings: [
                    { symbolLatex: tex`\cos^2 t + \sin^2 t`, expressionLatex: tex`1`, note: 'Rút gọn bậc hai về bậc nhất' }
                  ]
                },
                {
                  formulaId: 'pre-id-square-diff',
                  role: 'prerequisite',
                  whyUsed: 'Hằng đẳng thức (1 - cos t)² = 1 - 2 cos t + cos²t.',
                  mappings: [
                    { symbolLatex: tex`(1 - \cos t)^2`, expressionLatex: tex`1 - 2\cos t + \cos^2 t`, note: 'Khai triển bình phương' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Biểu thức $1 - \cos t$ nằm dưới dấu căn bậc hai!`,
                whyThisStep: tex`Mẹo thần thánh cho mọi bài tích phân chứa $\sqrt{1 - \cos t}$ hoặc $\sqrt{1 + \cos t}$: dùng ngược công thức hạ bậc $1 - \cos t = 2\sin^2\frac{t}{2}$ và $1 + \cos t = 2\cos^2\frac{t}{2}$ để tạo bình phương khai căn!`,
                pitfallToAvoid: tex`Đừng nhân liên hợp $1 + \cos t$ vì sẽ làm xuất hiện $\sin t$ đổi dấu tại $t = \pi$ phức tạp hơn nhiều.`
              }
            },
            {
              stepIndex: 3,
              title: 'Đưa 1 - cos t về bình phương nửa góc 2 sin²(t/2)',
              actionTag: 'Công thức nửa góc',
              latex: tex`[x'(t)]^2 + [y'(t)]^2 = 2a^2 \cdot \hlA{2\sin^2\left(\frac{t}{2}\right)} = \hlR{4a^2\sin^2\left(\frac{t}{2}\right)}`,
              transitionLabel: 'Áp dụng 1 - cos t = 2 sin²(t/2)',
              explanation: tex`Từ công thức hạ bậc $\sin^2\frac{t}{2} = \frac{1 - \cos t}{2} \implies 1 - \cos t = 2\sin^2\frac{t}{2}$. Nhân với $2a^2$ ta được bình phương hoàn hảo $4a^2\sin^2\frac{t}{2} = \left(2a\sin\frac{t}{2}\right)^2$.`,
              narrationText: 'Áp dụng công thức lượng giác 1 trừ cos t bằng 2 lần sin bình phương của t chia 2. Nhân với 2 a bình, ta thu được 4 a bình nhân sin bình phương của t chia 2.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-power-reduction',
                  role: 'prerequisite',
                  whyUsed: 'Viết ngược công thức hạ bậc: 1 - cos t = 2 sin²(t/2).',
                  mappings: [
                    { symbolLatex: tex`1 - \cos(2u)`, expressionLatex: tex`2\sin^2 u`, note: 'Với u = t/2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hệ số $2 \times 2 = 4$ là số chính phương ($\sqrt{4} = 2$).`,
                whyThisStep: tex`Mọi thành phần $4$, $a^2$ và $\sin^2\frac{t}{2}$ đều đã là bình phương!`,
                pitfallToAvoid: tex`Khi khai căn ở bước kế tiếp, BẮT BUỘC phải đặt dấu giá trị tuyệt đối $\left|\sin\frac{t}{2}\right|$ rồi mới xét dấu!`
              }
            },
            {
              stepIndex: 4,
              title: 'Thay vào tích phân độ dài cung và khai căn kèm xét dấu sin(t/2) trên [0, 2π]',
              actionTag: 'Khai căn & Xét dấu trị tuyệt đối',
              latex: tex`L = \int_0^{2\pi} \sqrt{4a^2\sin^2\left(\frac{t}{2}\right)}\,dt = 2a\int_0^{2\pi} \left|\sin\frac{t}{2}\right|dt = \hlR{2a\int_0^{2\pi} \sin\left(\frac{t}{2}\right)dt}`,
              transitionLabel: 't ∈ [0, 2π] ⇒ t/2 ∈ [0, π] ⇒ sin(t/2) ≥ 0 (và a > 0)',
              explanation: tex`Vì $a > 0$ nên $\sqrt{4a^2} = 2a$. Đặc biệt: khi $t \in [0, 2\pi]$ thì nửa góc $\frac{t}{2} \in [0, \pi]$ (nửa trên đường tròn lượng giác!), tại đó $\sin\frac{t}{2} \ge 0$ luôn không âm nên $\left|\sin\frac{t}{2}\right| = \sin\frac{t}{2}$!`,
              narrationText: 'Thay vào tích phân độ dài cung và khai căn với a dương được 2 a nhân trị tuyệt đối của sin t chia 2. Vì t thuộc đoạn từ 0 đến 2 pi nên t chia 2 thuộc đoạn từ 0 đến pi, trên đó hàm sin luôn không âm, ta bỏ dấu trị tuyệt đối hợp lệ.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch7-arc-length',
                  role: 'primary',
                  whyUsed: 'Công thức độ dài cung tham số L = ∫_{t₁}^{t₂} √([x\'(t)]² + [y\'(t)]²) dt.',
                  mappings: [
                    { symbolLatex: tex`[t_1, t_2]`, expressionLatex: tex`[0, 2\pi]`, note: 'Một nhịp Cycloid hoàn chỉnh' }
                  ]
                },
                {
                  formulaId: 'pre-rad-nth-rules',
                  role: 'prerequisite',
                  whyUsed: 'Khai căn √(A²) = |A| = A khi A ≥ 0.',
                  mappings: [
                    { symbolLatex: tex`\left|\sin\frac{t}{2}\right|`, expressionLatex: tex`\sin\frac{t}{2}`, note: 'Do t/2 ∈ [0, π]' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tại sao nếu đề hỏi $2$ nhịp $t \in [0, 4\pi]$ mà bỏ thẳng dấu trị tuyệt đối sẽ SAI THẢM HẠI?`,
                whyThisStep: tex`Vì trên $[2\pi, 4\pi]$ thì $\frac{t}{2} \in [\pi, 2\pi]$ làm $\sin\frac{t}{2} \le 0$! Nếu không có trị tuyệt đối, $\int_0^{4\pi} \sin\frac{t}{2}\,dt = 0$ (độ dài bằng $0$ vô lý!), trong khi đáp án đúng phải gấp đôi lên là $16a$!`,
                pitfallToAvoid: tex`Thói quen viết dấu $| \cdot |$ ngay sau khi khai căn là "áo giáp chống đạn" cứu bạn trong mọi đề thi Giải tích.`
              }
            },
            {
              stepIndex: 5,
              title: 'Lấy nguyên hàm của sin(t/2) (Chú ý chia cho hệ số góc 1/2!)',
              actionTag: 'Lấy nguyên hàm nửa góc',
              latex: tex`L = 2a\left[\frac{-\cos\left(\frac{t}{2}\right)}{\hlA{\frac{1}{2}}}\right]_0^{2\pi} = \hlR{-4a\left[\cos\left(\frac{t}{2}\right)\right]_0^{2\pi}}`,
              transitionLabel: 'Áp dụng ∫ sin(kt) dt = -(1/k)cos(kt) với k = 1/2',
              explanation: tex`Hệ số trước $t$ trong $\sin\left(\frac{1}{2}t\right)$ là $k = \frac{1}{2}$, nên khi lấy nguyên hàm phải chia cho $\frac{1}{2}$ (tức nhân $2$): $\int \sin\frac{t}{2}\,dt = -2\cos\frac{t}{2}$. Nhân với $2a$ ở ngoài thành $-4a$.`,
              narrationText: 'Lấy nguyên hàm của sin t chia 2: nhớ chia cho hệ số góc một phần hai tức là nhân thêm 2, ta được trừ 2 cos của t chia 2. Nhân với 2 a bên ngoài thành trừ 4 a nhân cos của t chia 2 thế cận từ 0 đến 2 pi.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-differential-table',
                  role: 'related',
                  whyUsed: 'Nguyên hàm hàm hợp bậc nhất ∫ sin(at) dt = -(1/a)cos(at) với a = 1/2.',
                  mappings: [
                    { symbolLatex: tex`\frac{1}{1/2}`, expressionLatex: tex`2`, note: 'Chia 1/2 bằng nhân 2!' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Góc chia hai $\frac{t}{2}$ khi đạo hàm thì chia $2$, nên khi **lấy nguyên hàm phải NHÂN $2$**!`,
                whyThisStep: tex`Rất nhiều bạn quen tay chia $2$ thành $-\frac{1}{2}\cos\frac{t}{2}$ làm đáp số chỉ còn $2a$ thay vì $8a$!`,
                pitfallToAvoid: tex`Đạo hàm nhẩm kiểm tra ngay: $\left(-2\cos\frac{t}{2}\right)' = -2\left(-\sin\frac{t}{2}\right)\cdot\frac{1}{2} = +\sin\frac{t}{2}$ — chuẩn 100%!`
              }
            },
            {
              stepIndex: 6,
              title: 'Thế cận t = 2π và t = 0 để tìm độ dài một nhịp Cycloid',
              actionTag: 'Thế cận & Kết luận',
              latex: tex`L = -4a\big(\hlA{\cos\pi} - \hlA{\cos 0}\big) = -4a\big(-1 - 1\big) = -4a(-2) = \hlR{8a}`,
              transitionLabel: 'Tại t = 2π: cos(2π/2) = cos π = -1; tại t = 0: cos 0 = 1',
              explanation: tex`Thay $t = 2\pi$ được $\cos\pi = -1$; thay $t = 0$ được $\cos 0 = 1$. Hiệu $(-1 - 1) = -2$, nhân với $-4a$ cho kết quả bất ngờ không chứa $\pi$: $L = 8a$ (gấp đúng $4$ lần đường kính $2a$ của bánh xe!).`,
              narrationText: 'Thay cận t bằng 2 pi ta có cos của pi bằng âm 1; thay t bằng 0 ta có cos 0 bằng 1. Lấy âm 1 trừ 1 được âm 2, nhân với trừ 4 a bên ngoài, độ dài một nhịp đường Cycloid bằng đúng 8 a!',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-special-angles',
                  role: 'prerequisite',
                  whyUsed: 'Giá trị cos π = -1 và cos 0 = 1.',
                  mappings: [
                    { symbolLatex: tex`\cos\pi - \cos 0`, expressionLatex: tex`-1 - 1 = -2`, note: 'Hiệu bằng -2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Định lý kinh điển của Christopher Wren (1658): Độ dài một vòm bánh xe Cycloid bằng số hữu tỉ tròn trĩnh **$8a$** (dù chu vi bánh xe là $2\pi a \approx 6.28a$)!`,
                whyThisStep: tex`Kiểm tra trực giác: khi bánh xe lăn $1$ vòng, quãng đường tâm đi là $2\pi a \approx 6.28a$, còn điểm trên vành vừa tiến tới vừa nhô lên hạ xuống nên vạch đường cong dài $8a > 6.28a$ hoàn toàn hợp lý!`,
                pitfallToAvoid: tex`Đừng tính nhầm $-1 - 1 = 0$!`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'calc1-ch7-q3-arclength-polar',
          question: tex`Độ dài cung của đường cong cho trong hệ tọa độ cực $r = e^\varphi$ khi góc $\varphi$ chạy từ $0$ đến $\ln 3$ bằng bao nhiêu?`,
          options: [
            tex`2\sqrt{2}`,
            tex`3\sqrt{2}`,
            tex`2`,
            tex`\sqrt{2}\ln 3`
          ],
          correctIndex: 0,
          explanation: tex`Ta có $r(\varphi) = e^\varphi \implies r'(\varphi) = e^\varphi$. Áp dụng công thức cực: $L = \int_0^{\ln 3} \sqrt{r^2 + (r')^2}\,d\varphi = \int_0^{\ln 3} \sqrt{e^{2\varphi} + e^{2\varphi}}\,d\varphi = \sqrt{2}\int_0^{\ln 3} e^\varphi\,d\varphi = \sqrt{2}\Big[e^\varphi\Big]_0^{\ln 3} = \sqrt{2}(3 - 1) = 2\sqrt{2}$.`
        },
        {
          id: 'calc1-ch7-q4-arclength-catenary',
          question: tex`Cho đường dây xích $y = \cosh x$ trên đoạn $[0, \ln 2]$ (biết $(\cosh x)' = \sinh x$ và $1 + \sinh^2 x = \cosh^2 x$). Độ dài cung đường cong này bằng bao nhiêu?`,
          options: [
            tex`\frac{3}{4}`,
            tex`\frac{5}{4}`,
            tex`\frac{3}{2}`,
            tex`1`
          ],
          correctIndex: 0,
          explanation: tex`Ta có $1 + (y')^2 = 1 + \sinh^2 x = \cosh^2 x$. Vì $\cosh x > 0$ nên $L = \int_0^{\ln 2} \cosh x\,dx = \Big[\sinh x\Big]_0^{\ln 2} = \sinh(\ln 2) - 0 = \frac{e^{\ln 2} - e^{-\ln 2}}{2} = \frac{2 - \frac{1}{2}}{2} = \frac{3}{4}$.`
        }
      ]
    },

    // =========================================================================
    // 3. THỂ TÍCH VẬT THỂ THIẾT DIỆN & KHỐI TRÒN XOAY (ĐĨA, VÒNG ĐỆM, VỎ TRỤ)
    // =========================================================================
    {
      id: 'calc1-ch7-volume-solids-revolution',
      kind: 'main',
      courseId: 'calc1',
      chapterId: 'calc1-ch7-integral-applications',
      order: 3,
      universityTopic: 'Giải tích 1 — Thể tích theo thiết diện & Thể tích khối tròn xoay (Đĩa, Vòng đệm, Vỏ trụ)',
      title: 'Thể tích theo Thiết diện S(x) & Thể tích Khối tròn xoay: Đĩa, Vòng đệm & Vỏ trụ',
      shortTitle: 'Thể tích (Thiết diện, Đĩa/Đệm, Vỏ trụ)',
      level: 'trung-binh',
      formulaLatex: tex`V = \int_a^b S(x)\,dx, \qquad V_{Ox} = \pi\int_a^b \Big[R^2(x) - r^2(x)\Big]dx, \qquad V_{Oy}^{\text{vỏ trụ}} = 2\pi\int_a^b x\,\big|f(x)\big|\,dx`,
      conditionsLatex: tex`S(x),\; f(x) \text{ liên tục trên } [a, b]; \quad 0 \le r(x) \le R(x); \quad (\text{Vỏ trụ quanh } Oy\!: \; 0 \le a < b)`,
      plainLanguage: tex`Giống như cắt ổ bánh mì thành từng lát mỏng bề dày $dx$: nếu mỗi lát cắt vuông góc trục $Ox$ có diện tích mặt cắt là $S(x)$ thì thể tích là $\int_a^b S(x)\,dx$. Khi quay hình phẳng quanh trục $Ox$, mỗi lát cắt là một **đĩa tròn** $\pi f^2(x)$ (hoặc **vòng đệm rỗng giữa** có diện tích $\pi(R_{\text{ngoài}}^2 - r_{\text{trong}}^2)$). Còn khi quay hình $y = f(x)$ quanh trục đứng $Oy$ mà ngại rút ngược $x$ theo $y$, hãy cuộn các dải đứng thành các ống **vỏ trụ** mỏng có chu vi $2\pi x$, chiều cao $|f(x)|$, bề dày $dx$ $\implies V = 2\pi\int_a^b x|f(x)|\,dx$!`,
      miniExampleLatex: tex`y = \sqrt{x} \text{ trên } [0, 2] \text{ quay quanh } Ox \implies V = \pi\int_0^2 (\sqrt{x})^2\,dx = \pi\left[\frac{x^2}{2}\right]_0^2 = 2\pi`,
      miniExampleNote: tex`Bình phương $(\sqrt{x})^2 = x$ làm mất căn ngay lập tức và nhớ nhân chữ $\pi$ ở đầu!`,
      variants: [
        {
          title: 'Phương pháp Đĩa đặc quanh trục Ox (Miền sát trục Ox giới hạn bởi y = f(x), y = 0, x = a, x = b)',
          latex: tex`V_{Ox} = \pi\int_a^b f^2(x)\,dx \qquad \Big(\text{Tương tự đĩa ngang quay quanh } Oy\!: \; V_{Oy} = \pi\int_c^d g^2(y)\,dy\Big)`,
          note: tex`Áp dụng khi miền phẳng áp sát trực tiếp vào trục quay (không có khe hở rỗng ở giữa miền và trục quay).`
        },
        {
          title: 'Phương pháp Vòng đệm (Washer) khi miền bị tách rời trục quay (0 ≤ |g(x)| ≤ |f(x)| cùng phía Ox)',
          latex: tex`V_{Ox} = \pi\int_a^b \Big|f^2(x) - g^2(x)\Big|\,dx = \pi\int_a^b \Big(R_{\text{ngoài}}^2(x) - r_{\text{trong}}^2(x)\Big)\,dx`,
          note: tex`Diện tích hình vành khăn bằng diện tích hình tròn lớn $\pi R^2$ trừ diện tích lỗ rỗng $\pi r^2$. Cấm tuyệt đối viết $\pi\int [f(x) - g(x)]^2\,dx$!`
        },
        {
          title: 'Phương pháp Vỏ trụ (Cylindrical Shells) quay miền giữa f(x), g(x) (0 ≤ a ≤ x ≤ b) quanh trục Oy',
          latex: tex`V_{Oy} = 2\pi\int_a^b x\,\big|f(x) - g(x)\big|\,dx`,
          note: tex`Cứu tinh số 1 khi đề cho $y = \sin(x^2)$ hoặc $y = 2x - x^2$ quay quanh $Oy$ (không thể hoặc rất cực khi giải ngược $x$ theo $y$ để dùng vòng đệm ngang $dy$!).`
        }
      ],
      patternRecognition: [
        tex`Đề cho hình dáng của **thiết diện vuông góc trục $Ox$** (ví dụ: mỗi thiết diện là một tam giác đều, một hình vuông hay nửa hình tròn) $\longrightarrow$ tính diện tích mặt cắt $S(x)$ theo $x$ rồi lấy $V = \int_a^b S(x)\,dx$ (KHÔNG nhân thêm $\pi$ nếu thiết diện là đa giác!).`,
        tex`Miền phẳng cho bởi $y = f(x)$, $y = g(x)$ ($f, g$ cùng dấu) quay **quanh trục $Ox$** $\longrightarrow$ dùng Phương pháp Đĩa / Vòng đệm $\pi\int_a^b |f^2(x) - g^2(x)|\,dx$.`,
        tex`Miền phẳng cho bởi $y = f(x)$ ($x \ge 0$) quay **quanh trục $Oy$** $\longrightarrow$ dùng Phương pháp Vỏ trụ $2\pi\int_a^b x|f(x)|\,dx$ giữ nguyên biến $dx$ cực nhanh!`
      ],
      patternKeywords: [
        'the tich khoi tron xoay',
        'the tich theo thiet dien S(x)',
        'phuong phap dia va vong dem',
        'phuong phap vo tru',
        'quay quanh truc Ox',
        'quay quanh truc Oy'
      ],
      examTips: [
        tex`Mẹo phân biệt hệ số **$\pi$** và **$2\pi$** không bao giờ lộn: **Đĩa / Vòng đệm** dùng diện tích hình tròn $S = \pi R^2$ nên hệ số là **$\pi$** (đi kèm bình phương hàm số $f^2$); **Vỏ trụ** dùng chu vi đường tròn $C = 2\pi x$ nhân chiều cao $f(x)$ nên hệ số là **$2\pi$** (đi kèm $x\cdot f(x)$ bậc nhất, KHÔNG bình phương $f$)!`,
        tex`Quy tắc hình học chọn phương pháp trong 2 giây: Kẻ một dải chữ nhật mảnh song song trục $Oy$ (bề rộng $dx$). Nếu dải đó **VUÔNG GÓC** với trục quay (quay quanh $Ox$) $\implies$ tạo ra **Đĩa / Vòng đệm**; nếu dải đó **SONG SONG** với trục quay (quay quanh $Oy$) $\implies$ tạo ra **Vỏ trụ**!`,
        tex`Nếu quay quanh một đường thẳng song song trục tọa độ như $y = k$ (thay vì $Ox: y = 0$), chỉ cần dịch bán kính: $R(x) = |f(x) - k|$ và $r(x) = |g(x) - k|$!`
      ],
      classicMistakes: [
        tex`Lỗi sai kinh điển số 1 toàn quốc: Quay miền giới hạn bởi $y = f(x)$ và $y = g(x)$ quanh $Ox$ nhưng lại viết sai công thức thành $\pi\int_a^b \big[f(x) - g(x)\big]^2\,dx$ thay vì **$\pi\int_a^b \big|f^2(x) - g^2(x)\big|\,dx$**!`,
        tex`Quên nhân chữ **$\pi$** (ở phương pháp đĩa/vòng đệm) hoặc **$2\pi$** (ở phương pháp vỏ trụ) trong đáp án cuối cùng — mất oan $25\%$–$50\%$ điểm dù tích phân tính đúng hết!`,
        tex`Áp dụng công thức $\pi\int_a^b |f^2(x) - g^2(x)|\,dx$ khi hai đường $f(x)$ và $g(x)$ nằm **khác phía** đối với trục $Ox$ mà không kiểm tra phần chồng lấp khi hai nửa cùng quét qua không gian!`
      ],
      prerequisiteIds: [
        'pre-eq-quadratic-viet',
        'pre-id-square-diff',
        'pre-alg-distribute-factor',
        'pre-pow-basic-rules',
        'pre-int-basic-table'
      ],
      relatedFormulaIds: [
        'calc1-ch7-planar-area',
        'calc1-ch6-riemann-newton-leibniz',
        'calc1-ch7-surface-area-physics-apps'
      ],
      workedExamples: [
        {
          id: 'calc1-ch7-ex5-vol-washer-ox',
          difficulty: 'de',
          title: 'Phương pháp Vòng đệm (Washer): Thể tích khối tròn xoay quanh trục Ox của miền giữa 2 đường',
          problemStatement: tex`Tính thể tích khối tròn xoay tạo thành khi quay miền phẳng $D$ giới hạn bởi đường thẳng $y = x$ và parabol $y = x^2$ quanh trục hoành $Ox$.`,
          problemLatex: tex`V_{Ox} = \pi\int_a^b \Big[R^2(x) - r^2(x)\Big]\,dx`,
          goalSummary: tex`Tìm giao điểm $x = 0, x = 1$, xác định bán kính ngoài $R(x) = x$ và bán kính trong $r(x) = x^2$ trên $[0, 1]$, lắp vào công thức vòng đệm $\pi\int_0^1 (x^2 - x^4)\,dx$ và tính giá trị.`,
          finalAnswerLatex: tex`V_{Ox} = \frac{2\pi}{15}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Tìm hoành độ giao điểm của hai đường biên y = x và y = x²',
              actionTag: 'Tìm cận giao điểm',
              latex: tex`x = x^2 \iff x^2 - x = 0 \iff x(x - 1) = 0 \iff \begin{bmatrix} \hlR{x = 0} \\ \hlR{x = 1} \end{bmatrix}`,
              transitionLabel: 'Giải phương trình hoành độ giao điểm',
              explanation: tex`Giải $x = x^2$ được hai nghiệm $x = 0$ và $x = 1$. Vậy miền phẳng $D$ trải dọc trên đoạn $[0, 1]$.`,
              narrationText: 'Trước hết ta giải phương trình hoành độ giao điểm x bằng x bình phương, tìm được hai cận của miền phẳng là x bằng 0 và x bằng 1.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-eq-quadratic-viet',
                  role: 'prerequisite',
                  whyUsed: 'Giải phương trình bậc hai khuyết c: x² - x = 0.',
                  mappings: [
                    { symbolLatex: tex`a,\; b`, expressionLatex: tex`0,\; 1`, note: 'Hai cận lấy tích phân' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Chưa có cận $x = a, x = b$ thì giao điểm của hai đường biên chính là hai cận.`,
                whyThisStep: tex`Khóa miền lấy tích phân trên đoạn $[0, 1]$.`,
                pitfallToAvoid: tex`Trên $[0, 1]$, cả hai hàm $x \ge 0$ và $x^2 \ge 0$ đều nằm cùng phía trên trục quay $Ox$ (góc phần tư thứ nhất), hoàn toàn đủ điều kiện áp dụng công thức vòng đệm!`
              }
            },
            {
              stepIndex: 2,
              title: 'So sánh khoảng cách tới trục quay Ox để xác định Bán kính ngoài R(x) và Bán kính trong r(x)',
              actionTag: 'Xác định R(x) và r(x)',
              latex: tex`\forall x \in [0, 1]:\; 0 \le x^2 \le x \implies \begin{cases} R_{\text{ngoài}}(x) = \hlR{x} \\ r_{\text{trong}}(x) = \hlR{x^2} \end{cases}`,
              transitionLabel: 'Trên (0, 1) đường y = x nằm xa trục Ox hơn y = x²',
              explanation: tex`Với $x \in (0, 1)$ (ví dụ $x = \frac{1}{2}$), ta có $x = \frac{1}{2} > x^2 = \frac{1}{4} > 0$. Vậy đường thẳng $y = x$ nằm xa trục $Ox$ hơn làm **bán kính ngoài $R(x) = x$**, còn parabol $y = x^2$ gần trục $Ox$ hơn làm **bán kính lỗ rỗng bên trong $r(x) = x^2$**.`,
              narrationText: 'Trên đoạn từ 0 đến 1, đường thẳng y bằng x nằm cao hơn parabol y bằng x bình phương, nên bán kính vòng ngoài R lớn bằng x, còn bán kính lỗ rỗng bên trong r nhỏ bằng x bình phương.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch7-volume-solids-revolution',
                  role: 'primary',
                  whyUsed: 'Xác định bán kính ngoài R(x) và bán kính trong r(x) của lát cắt vòng đệm vuông góc Ox.',
                  mappings: [
                    { symbolLatex: tex`R(x)`, expressionLatex: tex`x`, note: 'Đường biên xa trục Ox hơn' },
                    { symbolLatex: tex`r(x)`, expressionLatex: tex`x^2`, note: 'Đường biên gần trục Ox hơn' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Với số $x \in (0, 1)$ nhỏ hơn $1$, bình phương càng cao thì số càng NHỎ ($x^2 < x$)!`,
                whyThisStep: tex`Xác định đúng $R \ge r$ giúp $R^2 - r^2 \ge 0$ không bị ngược dấu âm.`,
                pitfallToAvoid: tex`Đừng theo quán tính thấy $x^2$ mũ to hơn $x$ mà tưởng $x^2 > x$ trên $(0, 1)$ nhé!`
              }
            },
            {
              stepIndex: 3,
              title: 'Thiết lập công thức tích phân thể tích Vòng đệm (Hiệu hai bình phương R² - r²!)',
              actionTag: 'Thiết lập tích phân Vòng đệm',
              latex: tex`V_{Ox} = \hlA{\pi}\int_0^1 \Big[\hlT{(x)^2} - \hlT{(x^2)^2}\Big]\,dx = \hlR{\pi\int_0^1 \left(x^2 - x^4\right)\,dx}`,
              transitionLabel: 'Bình phương TỪNG bán kính rồi mới trừ: x² - (x²)²',
              explanation: tex`Áp dụng công thức $V_{Ox} = \pi\int_0^1 [R^2(x) - r^2(x)]\,dx$: ta có $R^2(x) = x^2$ và $r^2(x) = (x^2)^2 = x^4$. Đặc biệt nhớ hệ số $\pi$ đứng trước dấu tích phân!`,
              narrationText: 'Áp dụng công thức phương pháp vòng đệm có nhân pi ở đầu: lấy bình phương bán kính ngoài là x bình, trừ đi bình phương bán kính trong là x bình tất cả bình bằng x mũ 4.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch7-volume-solids-revolution',
                  role: 'primary',
                  whyUsed: 'Công thức vòng đệm V_Ox = π ∫_a^b [R²(x) - r²(x)] dx.',
                  mappings: [
                    { symbolLatex: tex`R^2(x) - r^2(x)`, expressionLatex: tex`x^2 - x^4`, note: 'Hiệu hai bình phương' }
                  ]
                },
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: 'Lũy thừa tầng (x²)² = x⁴.',
                  mappings: [
                    { symbolLatex: tex`(x^2)^2`, expressionLatex: tex`x^4`, note: 'Bậc 4' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`So sánh sự khác biệt trời vực: ĐÚNG là $x^2 - x^4$, còn SAI là $(x - x^2)^2 = x^2 - 2x^3 + x^4$!`,
                whyThisStep: tex`Mỗi lát cắt là hình tròn bán kính $x$ bị khoét mất cái lỗ tròn đồng tâm bán kính $x^2$, nên diện tích lát cắt phải là $\pi x^2 - \pi (x^2)^2$!`,
                pitfallToAvoid: tex`Viết chữ $\pi$ thật to rõ ở ngay đầu dấu $\int$ và chép theo không sót dòng nào.`
              }
            },
            {
              stepIndex: 4,
              title: 'Lấy nguyên hàm của (x² - x⁴) và gắn cận từ 0 đến 1',
              actionTag: 'Lấy nguyên hàm',
              latex: tex`V_{Ox} = \pi\hlR{\left[\frac{x^3}{3} - \frac{x^5}{5}\right]_0^1}`,
              transitionLabel: 'Nguyên hàm của x² là x³/3, của x⁴ là x⁵/5',
              explanation: tex`Áp dụng nguyên hàm lũy thừa: $\int x^2\,dx = \frac{x^3}{3}$ và $\int x^4\,dx = \frac{x^5}{5}$.`,
              narrationText: 'Lấy nguyên hàm của x bình trừ x mũ 4, ta được pi nhân với ngoặc vuông x mũ 3 chia 3 trừ x mũ 5 chia 5, thế cận từ 0 đến 1.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Bảng nguyên hàm lũy thừa.',
                  mappings: [
                    { symbolLatex: tex`\int (x^2 - x^4)\,dx`, expressionLatex: tex`\frac{x^3}{3} - \frac{x^5}{5}`, note: 'Tăng số mũ thêm 1' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hai cận $0$ và $1$ siêu dễ thế số.`,
                whyThisStep: tex`Áp dụng Newton-Leibniz trên $[0, 1]$.`,
                pitfallToAvoid: tex`Giữ nguyên thừa số $\pi$ ở ngoài ngoặc vuông.`
              }
            },
            {
              stepIndex: 5,
              title: 'Thế cận x = 1 và cận x = 0 vào biểu thức',
              actionTag: 'Thế cận Newton-Leibniz',
              latex: tex`V_{Ox} = \pi\left[\left(\hlA{\frac{1^3}{3} - \frac{1^5}{5}}\right) - (\hlA{0 - 0})\right] = \pi\left(\frac{1}{3} - \frac{1}{5}\right)`,
              transitionLabel: 'Thay x = 1 và x = 0',
              explanation: tex`Tại $x = 1$ được $\frac{1}{3} - \frac{1}{5}$; tại $x = 0$ bằng $0$.`,
              narrationText: 'Thế cận trên x bằng 1 và cận dưới x bằng 0, trong ngoặc còn lại một phần ba trừ một phần năm.',
              durationMs: 3600,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch6-riemann-newton-leibniz',
                  role: 'related',
                  whyUsed: 'Thế cận F(1) - F(0).',
                  mappings: [
                    { symbolLatex: tex`F(1) - F(0)`, expressionLatex: tex`\frac{1}{3} - \frac{1}{5}`, note: 'Hiệu hai phân số dương' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$\frac{1}{3} > \frac{1}{5}$ nên hiệu số dương.`,
                whyThisStep: tex`Chuẩn bị quy đồng mẫu chung $15$.`,
                pitfallToAvoid: tex`Không quên chữ $\pi$.`
              }
            },
            {
              stepIndex: 6,
              title: 'Quy đồng mẫu số 15 và kết luận thể tích khối tròn xoay',
              actionTag: 'Quy đồng & Kết luận',
              latex: tex`V_{Ox} = \pi \cdot \frac{5 - 3}{15} = \hlR{\frac{2\pi}{15}}`,
              transitionLabel: '1/3 - 1/5 = (5 - 3)/15 = 2/15',
              explanation: tex`Quy đồng $\frac{1}{3} - \frac{1}{5} = \frac{5 - 3}{15} = \frac{2}{15}$. Nhân với $\pi$ ta được thể tích khối tròn xoay là $V_{Ox} = \frac{2\pi}{15}$ (đơn vị thể tích).`,
              narrationText: 'Quy đồng mẫu số chung là 15: 5 trừ 3 bằng 2, nhân với pi ta thu được thể tích khối tròn xoay bằng 2 pi chia 15.',
              durationMs: 3600,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Quy đồng trừ hai phân số 1/3 - 1/5 = 2/15.',
                  mappings: [
                    { symbolLatex: tex`\frac{1}{3} - \frac{1}{5}`, expressionLatex: tex`\frac{2}{15}`, note: 'Mẫu số chung 15' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Kết quả dương và có chứa thừa số $\pi$.`,
                whyThisStep: tex`Hoàn tất trọn vẹn bài toán phương pháp vòng đệm quanh trục $Ox$.`,
                pitfallToAvoid: tex`Mọi thể tích khối tròn xoay của miền đa thức hữu tỉ đều phải chứa chữ $\pi$!`
              }
            }
          ]
        },
        {
          id: 'calc1-ch7-ex6-vol-shell-oy',
          difficulty: 'trung-binh',
          title: 'Phương pháp Vỏ trụ (Cylindrical Shells): Quay miền y = 2x - x² quanh trục đứng Oy',
          problemStatement: tex`Tính thể tích khối tròn xoay tạo thành khi quay miền phẳng giới hạn bởi parabol $y = 2x - x^2$ và trục hoành $y = 0$ quanh trục tung $Oy$.`,
          problemLatex: tex`V_{Oy} = 2\pi\int_a^b x\,\big|f(x)\big|\,dx`,
          goalSummary: tex`Tìm giao điểm với trục hoành $x = 0, x = 2$, nhận thấy $x \ge 0$ và không tiện rút ngược $x$ theo $y$, dùng Phương pháp Vỏ trụ $V_{Oy} = 2\pi\int_0^2 x(2x - x^2)\,dx$ tính gọn trong một tích phân đa thức.`,
          finalAnswerLatex: tex`V_{Oy} = \frac{8\pi}{3}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Tìm hoành độ giao điểm của parabol y = 2x - x² với trục hoành y = 0',
              actionTag: 'Tìm cận trên Ox',
              latex: tex`2x - x^2 = 0 \iff x(2 - x) = 0 \iff \begin{bmatrix} \hlR{x = 0} \\ \hlR{x = 2} \end{bmatrix}`,
              transitionLabel: 'Cho y = 0 tìm đoạn hoành độ [a, b]',
              explanation: tex`Cho $2x - x^2 = 0$ tìm được $x = 0$ và $x = 2$. Toàn bộ miền phẳng nằm bên phải trục tung ($x \in [0, 2] \implies x \ge 0$) và phía trên trục hoành ($2x - x^2 \ge 0$).`,
              narrationText: 'Đầu tiên cho 2 x trừ x bình bằng 0, ta tìm được miền phẳng trải trên đoạn từ x bằng 0 đến x bằng 2, tức nằm hoàn toàn bên phải trục quay O y.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-eq-quadratic-viet',
                  role: 'prerequisite',
                  whyUsed: 'Giải phương trình bậc hai tìm giao điểm với trục hoành.',
                  mappings: [
                    { symbolLatex: tex`[a, b]`, expressionLatex: tex`[0, 2]`, note: 'Miền không âm 0 ≤ a < b' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đề cho hàm theo biến $x$: $y = 2x - x^2$, nhưng lại bắt quay quanh trục **$Oy$**!`,
                whyThisStep: tex`Nếu cố dùng vòng đệm ngang theo $dy$, bạn phải rút $x = 1 \pm \sqrt{1 - y}$ dính hai nhánh căn thức rất cực! Trong khi **Phương pháp Vỏ trụ** giữ nguyên biến $dx$ giải đa thức nhẹ như lông hồng!`,
                pitfallToAvoid: tex`Luôn kiểm tra miền phẳng nằm toàn bộ về một phía của trục quay $Oy$ ($x \in [0, 2] \ge 0$) để các vỏ trụ không tự đè lên nhau.`
              }
            },
            {
              stepIndex: 2,
              title: 'Xác định bán kính vỏ trụ x và chiều cao vỏ trụ |2x - x²| trên [0, 2]',
              actionTag: 'Phân tích ống Vỏ trụ',
              latex: tex`\forall x \in [0, 2]: \quad \begin{cases} \text{Bán kính quay quanh } Oy\!: & r_{\text{vỏ}} = \hlA{x} \ge 0 \\ \text{Chiều cao dải đứng}\!: & h(x) = |2x - x^2| = \hlR{2x - x^2} \ge 0 \end{cases}`,
              transitionLabel: 'Chu vi vỏ trụ 2πx × Chiều cao (2x - x²) × Bề dày dx',
              explanation: tex`Tại mỗi hoành độ $x \in [0, 2]$, dải đứng tại $x$ cách trục $Oy$ một khoảng đúng bằng $x$ (khi quay tạo vòng tròn chu vi $2\pi x$) và có chiều cao $h(x) = 2x - x^2 \ge 0$.`,
              narrationText: 'Mỗi dải thẳng đứng tại hoành độ x khi quay quanh trục O y sẽ quét thành một ống vỏ trụ mỏng có bán kính là x, chu vi là 2 pi x, chiều cao là 2 x trừ x bình và bề dày d x.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch7-volume-solids-revolution',
                  role: 'primary',
                  whyUsed: 'Thiết lập các yếu tố hình học của phần tử thể tích vỏ trụ dV = 2π x |f(x)| dx.',
                  mappings: [
                    { symbolLatex: tex`2\pi x`, expressionLatex: tex`2\pi x`, note: 'Chu vi đáy vỏ trụ' },
                    { symbolLatex: tex`|f(x)|`, expressionLatex: tex`2x - x^2`, note: 'Chiều cao vỏ trụ trên [0, 2]' }
                  ]
                },
                {
                  formulaId: 'pre-alg-abs-value',
                  role: 'prerequisite',
                  whyUsed: 'Bỏ trị tuyệt đối |2x - x²| = 2x - x² vì 2x - x² ≥ 0 trên [0, 2].',
                  mappings: [
                    { symbolLatex: tex`|2x - x^2|`, expressionLatex: tex`2x - x^2`, note: 'Parabol úp xuống không âm giữa 2 nghiệm' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tưởng tượng cắt dọc ống trụ rồi trải phẳng ra thành tấm tôn hình chữ nhật: Dài $= 2\pi x$, Cao $= f(x)$, Dày $= dx$ $\implies dV = 2\pi x f(x)\,dx$!`,
                whyThisStep: tex`Hiểu hình ảnh tấm tôn trải phẳng này, cả đời bạn sẽ không bao giờ quên hay nhầm công thức vỏ trụ!`,
                pitfallToAvoid: tex`Hệ số ở ngoài của Vỏ trụ là **$2\pi$** (của chu vi $2\pi r$), KHÔNG PHẢI $\pi$!`
              }
            },
            {
              stepIndex: 3,
              title: 'Lắp vào công thức tích phân Thể tích Vỏ trụ quanh trục Oy',
              actionTag: 'Thiết lập tích phân Vỏ trụ',
              latex: tex`V_{Oy} = \hlA{2\pi}\int_0^2 \hlA{x}\cdot \hlT{(2x - x^2)}\,dx`,
              transitionLabel: 'Áp dụng V_Oy = 2π ∫₀² x f(x) dx',
              explanation: tex`Ghép các thành phần vào công thức phương pháp vỏ trụ trên đoạn $[0, 2]$.`,
              narrationText: 'Lắp vào công thức vỏ trụ, thể tích bằng 2 pi nhân tích phân từ 0 đến 2 của x nhân mở ngoặc 2 x trừ x bình đóng ngoặc d x.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch7-volume-solids-revolution',
                  role: 'primary',
                  whyUsed: 'Công thức Phương pháp Vỏ trụ quay quanh Oy.',
                  mappings: [
                    { symbolLatex: tex`2\pi\int_a^b x|f(x)|\,dx`, expressionLatex: tex`2\pi\int_0^2 x(2x - x^2)\,dx`, note: 'Không hề có dấu căn nào!' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Trong công thức vỏ trụ, $2x - x^2$ giữ nguyên bậc nhất của hàm $f(x)$ (KHÔNG bình phương $(2x - x^2)^2$!) nhưng được nhân thêm thừa số $x$ ở trước!`,
                whyThisStep: tex`Chuẩn bị nhân phân phối $x$ vào ngoặc.`,
                pitfallToAvoid: tex`Đừng quên chữ $x$ (bán kính vỏ trụ) nhân trước $(2x - x^2)$!`
              }
            },
            {
              stepIndex: 4,
              title: 'Nhân phân phối x vào trong ngoặc đa thức',
              actionTag: 'Nhân phân phối',
              latex: tex`V_{Oy} = 2\pi\int_0^2 \left(\hlR{2x^2 - x^3}\right)\,dx`,
              transitionLabel: 'Nhân x(2x - x²) = 2x² - x³',
              explanation: tex`Nhân phân phối $x \cdot 2x = 2x^2$ và $x \cdot (-x^2) = -x^3$.`,
              narrationText: 'Nhân phân phối x vào trong ngoặc, ta được 2 pi nhân tích phân từ 0 đến 2 của 2 x bình phương trừ x mũ 3.',
              durationMs: 3600,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Nhân đơn thức với đa thức.',
                  mappings: [
                    { symbolLatex: tex`x(2x - x^2)`, expressionLatex: tex`2x^2 - x^3`, note: 'Đa thức bậc 3 đơn giản' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Biểu thức tích phân chỉ gồm hai đơn thức bậc 2 và bậc 3.`,
                whyThisStep: tex`Lấy nguyên hàm trong 3 giây.`,
                pitfallToAvoid: tex`Cộng số mũ chuẩn xác: $x^1 \cdot x^2 = x^3$.`
              }
            },
            {
              stepIndex: 5,
              title: 'Lấy nguyên hàm và gắn cận Newton-Leibniz từ 0 đến 2',
              actionTag: 'Lấy nguyên hàm',
              latex: tex`V_{Oy} = 2\pi\hlR{\left[\frac{2x^3}{3} - \frac{x^4}{4}\right]_0^2}`,
              transitionLabel: 'Nguyên hàm của 2x² là 2x³/3, của x³ là x⁴/4',
              explanation: tex`Lấy nguyên hàm của $2x^2$ được $\frac{2x^3}{3}$, của $x^3$ được $\frac{x^4}{4}$.`,
              narrationText: 'Lấy nguyên hàm từng số hạng được 2 pi nhân với ngoặc vuông 2 x mũ 3 chia 3 trừ x mũ 4 chia 4, thế cận từ 0 đến 2.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Bảng nguyên hàm lũy thừa.',
                  mappings: [
                    { symbolLatex: tex`\int 2x^2\,dx`, expressionLatex: tex`\frac{2x^3}{3}`, note: 'α = 2' },
                    { symbolLatex: tex`\int x^3\,dx`, expressionLatex: tex`\frac{x^4}{4}`, note: 'α = 3' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tại cận dưới $x = 0$, cả hai số hạng đều bằng $0$.`,
                whyThisStep: tex`Chỉ cần tính giá trị tại cận trên $x = 2$.`,
                pitfallToAvoid: tex`Giữ nguyên hệ số $2\pi$ ở bên ngoài.`
              }
            },
            {
              stepIndex: 6,
              title: 'Thế cận x = 2, rút gọn phân số và kết luận thể tích',
              actionTag: 'Thế cận & Kết luận',
              latex: tex`V_{Oy} = 2\pi\left[\left(\frac{2\cdot 2^3}{3} - \frac{2^4}{4}\right) - 0\right] = 2\pi\left(\frac{16}{3} - 4\right) = 2\pi \cdot \frac{4}{3} = \hlR{\frac{8\pi}{3}}`,
              transitionLabel: '16/3 - 4 = (16 - 12)/3 = 4/3; nhân 2π được 8π/3',
              explanation: tex`Thay $x = 2$: $\frac{2 \cdot 8}{3} - \frac{16}{4} = \frac{16}{3} - 4 = \frac{4}{3}$. Nhân với $2\pi$ ở ngoài ta thu được thể tích chiếc bánh vòng Bundt cake này là $V_{Oy} = \frac{8\pi}{3}$.`,
              narrationText: 'Thay cận x bằng 2 vào ngoặc vuông: 16 phần 3 trừ đi 16 phần 4 tức trừ 4 còn lại 4 phần 3. Nhân với 2 pi ở ngoài, ta thu được kết quả cuối cùng bằng 8 pi chia 3.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch6-riemann-newton-leibniz',
                  role: 'related',
                  whyUsed: 'Thế cận Newton-Leibniz trên [0, 2].',
                  mappings: [
                    { symbolLatex: tex`F(2) - F(0)`, expressionLatex: tex`\frac{4}{3}`, note: 'Nhân 2π ra 8π/3' }
                  ]
                },
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Quy đồng 16/3 - 4 = (16 - 12)/3 = 4/3.',
                  mappings: [
                    { symbolLatex: tex`\frac{16}{3} - 4`, expressionLatex: tex`\frac{4}{3}`, note: 'Mẫu số 3' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Chỉ 6 dòng phép tính đa thức cơ bản, không hề phải đụng tới một dấu căn bậc hai nào!`,
                whyThisStep: tex`Thể hiện uy lực vượt trội của Phương pháp Vỏ trụ khi quay đồ thị $y = f(x)$ quanh trục đứng $Oy$.`,
                pitfallToAvoid: tex`Đừng quên nhân số $2$ của $2\pi$ với $\frac{4}{3}$ để ra $\frac{8\pi}{3}$!`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'calc1-ch7-q5-vol-cross-sec',
          question: tex`Một vật thể giới hạn bởi hai mặt phẳng $x = 0$ và $x = 3$. Biết rằng thiết diện của vật thể khi cắt bởi mặt phẳng vuông góc với trục $Ox$ tại điểm có hoành độ $x \in [0, 3]$ luôn là một **hình vuông** có cạnh bằng $2x$. Thể tích $V$ của vật thể đó bằng bao nhiêu?`,
          options: [
            tex`36`,
            tex`36\pi`,
            tex`9`,
            tex`18\pi`
          ],
          correctIndex: 0,
          explanation: tex`Diện tích thiết diện hình vuông cạnh $2x$ là $S(x) = (2x)^2 = 4x^2$ (KHÔNG có chữ $\pi$ vì thiết diện là hình vuông chứ không phải khối tròn xoay!). Áp dụng $V = \int_0^3 S(x)\,dx = \int_0^3 4x^2\,dx = \left[\frac{4x^3}{3}\right]_0^3 = \frac{4 \cdot 27}{3} = 36$.`
        },
        {
          id: 'calc1-ch7-q6-washer-vs-wrong',
          question: tex`Cho miền phẳng giới hạn bởi $y = 3$, $y = 1$, $x = 0$ và $x = 2$ quay quanh trục $Ox$. Biểu thức tích phân nào sau đây tính ĐÚNG thể tích khối trụ rỗng tạo thành?`,
          options: [
            tex`\pi\int_0^2 (3 - 1)^2\,dx = 8\pi`,
            tex`\pi\int_0^2 (3^2 - 1^2)\,dx = 16\pi`,
            tex`2\pi\int_0^2 (3^2 - 1^2)\,dx = 32\pi`,
            tex`\int_0^2 (3^2 - 1^2)\,dx = 16`
          ],
          correctIndex: 1,
          explanation: tex`Theo phương pháp vòng đệm quanh $Ox$ với bán kính ngoài $R = 3$ và bán kính lỗ trong $r = 1$: $V = \pi\int_0^2 (R^2 - r^2)\,dx = \pi\int_0^2 (3^2 - 1^2)\,dx = \pi \cdot 8 \cdot 2 = 16\pi$ (khớp hoàn toàn công thức hình trụ lớn $\pi\cdot 3^2\cdot 2 = 18\pi$ trừ lỗ trụ nhỏ $\pi\cdot 1^2\cdot 2 = 2\pi$!). Nếu viết nhầm $(3 - 1)^2$ sẽ ra $8\pi$ sai mất một nửa!`
        }
      ]
    },

    // =========================================================================
    // 4. DIỆN TÍCH MẶT TRÒN XOAY & ỨNG DỤNG VẬT LÝ CỦA TÍCH PHÂN
    // =========================================================================
    {
      id: 'calc1-ch7-surface-area-physics-apps',
      kind: 'main',
      courseId: 'calc1',
      chapterId: 'calc1-ch7-integral-applications',
      order: 4,
      universityTopic: 'Giải tích 1 — Diện tích mặt tròn xoay & Ứng dụng vật lý của tích phân',
      title: 'Diện tích Mặt tròn xoay & Ứng dụng Vật lý (Quãng đường, Công của Lực biến thiên)',
      shortTitle: 'Diện tích mặt tròn xoay & Ứng dụng Vật lý',
      level: 'nang-cao',
      formulaLatex: tex`S_{xq,\,Ox} = 2\pi\int_a^b \big|f(x)\big|\sqrt{1 + \big[f'(x)\big]^2}\,dx, \qquad A = \int_a^b F(x)\,dx`,
      conditionsLatex: tex`f \in C^1([a, b]); \quad F(x) \text{ là lực dọc theo phương chuyển dời } Ox \text{ liên tục trên } [a, b]`,
      plainLanguage: tex`Khi một mẩu cung đường cong ngắn $ds = \sqrt{1 + [f'(x)]^2}\,dx$ quay quanh trục $Ox$, nó vạch ra một dải băng hình nón cụt mỏng có chu vi vòng quay $2\pi|f(x)|$ nhân với **bề rộng nghiêng $ds$** (chứ không phải $dx$!) $\implies S_{xq} = 2\pi\int |y|\,ds$. Còn trong Vật lý, tích phân chính là bộ cộng dồn vi phân vạn năng: tích phân của vận tốc $|v(t)|$ ra **quãng đường**, và tích phân của lực biến thiên $F(x)$ theo độ dời $dx$ ra **công cơ học $A$**!`,
      miniExampleLatex: tex`F(x) = kx \text{ (lò xo kéo giãn từ } 0 \text{ đến } x_0\text{)} \implies A = \int_0^{x_0} kx\,dx = \frac{1}{2}k x_0^2`,
      miniExampleNote: tex`Chứng minh trong 1 dòng công thức thế năng đàn hồi $\frac{1}{2}kx_0^2$ quen thuộc thời Vật lý cấp 3!`,
      variants: [
        {
          title: 'Diện tích mặt tròn xoay cho bởi Phương trình Tham số (Quay quanh Ox & Quay quanh Oy)',
          latex: tex`S_{xq,\,Ox} = 2\pi\int_{t_1}^{t_2} \big|y(t)\big|\sqrt{[x'(t)]^2 + [y'(t)]^2}\,dt; \qquad S_{xq,\,Oy} = 2\pi\int_{t_1}^{t_2} \big|x(t)\big|\sqrt{[x'(t)]^2 + [y'(t)]^2}\,dt`,
          note: tex`Chỉ cần nhớ công thức gốc gọn nhất thế giới: **Quay quanh $Ox$ thì bán kính là $|y|$ ($2\pi\int |y|\,ds$); quay quanh $Oy$ thì bán kính là $|x|$ ($2\pi\int |x|\,ds$)**, còn $ds$ lấy nguyên từ bài Độ dài cung!`
        },
        {
          title: 'Quãng đường đi được S so với Độ dời Δx từ hàm Vận tốc v(t) trên [t₁, t₂]',
          latex: tex`\Delta x = x(t_2) - x(t_1) = \int_{t_1}^{t_2} v(t)\,dt, \qquad S_{\text{quãng đường}} = \int_{t_1}^{t_2} \big|v(t)\big|\,dt`,
          note: tex`Nếu vật đổi chiều chuyển động ($v(t)$ đổi dấu trên $(t_1, t_2)$), muốn tính **tổng quãng đường thực đi** bắt buộc phải có dấu trị tuyệt đối $|v(t)|$ và tách cận tại thời điểm dừng $v(t) = 0$!`
        },
        {
          title: 'Công bơm chất lỏng (trọng lượng riêng γ = ρg) ra khỏi bể từ độ sâu y ∈ [a, b] lên miệng bể y = H',
          latex: tex`A = \gamma \int_a^b S(y)\cdot (H - y)\,dy`,
          note: tex`Mỗi lớp nước mỏng dày $dy$ ở tọa độ $y$ có thể tích $S(y)\,dy$, trọng lượng $\gamma S(y)\,dy$ và cần nâng lên quãng đường $(H - y)$.`
        }
      ],
      patternRecognition: [
        tex`Đề bài yêu cầu tính **"Diện tích xung quanh của mặt tròn xoay"** khi quay cung đường cong $y = f(x)$ (hoặc đường tham số, đường tròn/cầu) quanh $Ox$ hoặc $Oy$.`,
        tex`Đề bài Vật lý cho lực biến thiên theo vị trí: lực đàn hồi lò xo $F(x) = kx$ (Định luật Hooke), lực hấp dẫn/tĩnh điện $F(x) = \frac{C}{x^2}$, hoặc bài toán tính công bơm nước ra khỏi bể hình nón / hình trụ / bán cầu.`,
        tex`Đề bài chuyển động cơ học cho vận tốc $v(t)$ hoặc gia tốc $a(t)$ yêu cầu tìm quãng đường đi được trong khoảng thời gian $[t_1, t_2]$.`
      ],
      patternKeywords: [
        'dien tich mat tron xoay',
        '2 pi tich phan y ds',
        'cong cua luc bien thien',
        'dinh luat Hooke lo xo',
        'quang duong tu van toc',
        'cong bom chat long'
      ],
      examTips: [
        tex`Cảnh báo phân biệt 2 công thức rất giống nhau: $2\pi\int_a^b x|f(x)|\,dx$ (không có căn $ds$) là **Thể tích vỏ trụ quanh $Oy$**; còn $2\pi\int_a^b |f(x)|\sqrt{1 + [f'(x)]^2}\,dx$ (có căn $ds$!) là **Diện tích mặt tròn xoay quanh $Ox$**!`,
        tex`Trong các bài toán Vật lý về lò xo (Định luật Hooke $F(x) = kx$), **gốc tọa độ $x = 0$ LUÔN phải đặt tại vị trí lò xo tự nhiên chưa biến dạng**, và mọi đơn vị cm phải đổi sạch sang **mét (m)** trước khi thay vào tích phân để công $A$ ra đơn vị chuẩn **Joule (J)**!`,
        tex`Ví dụ kinh điển: Nếu lò xo dài tự nhiên $20\text{ cm}$, kéo giãn từ độ dài $25\text{ cm}$ thêm tới $30\text{ cm}$, thì hai cận độ biến dạng trong tích phân phải là $a = 0.25 - 0.20 = 0.05\text{ m}$ và $b = 0.30 - 0.20 = 0.10\text{ m}$ (tuyệt đối không lấy cận từ $0$ đến $0.05$ vì lực ban đầu ở mốc $25\text{ cm}$ đã khác $0$ rồi!).`
      ],
      classicMistakes: [
        tex`Tính diện tích mặt tròn xoay bằng công thức sai $2\pi\int_a^b |f(x)|\,dx$ (bỏ quên mất căn thức hệ số nghiêng $\sqrt{1 + [f'(x)]^2}$ của vi phân cung $ds$! Ví dụ mặt nón nghiêng nếu bỏ căn sẽ ra nhầm diện tích mặt trụ!).`,
        tex`Quay cung $y = f(x)$ quanh trục **$Oy$** nhưng vẫn viết $2\pi\int_a^b |f(x)|\sqrt{1 + [f'(x)]^2}\,dx$ thay vì phải đổi bán kính vòng quay thành **$|x|$**: $S_{xq,\,Oy} = 2\pi\int_a^b |x|\sqrt{1 + [f'(x)]^2}\,dx$!`,
        tex`Trong bài toán lò xo kéo từ trạng thái đã giãn sẵn $x_1$ tới trạng thái giãn $x_2$, lấy nhầm tích phân $\int_0^{x_2 - x_1} kx\,dx$ thay vì $\int_{x_1}^{x_2} kx\,dx$ (vì $F(x) = kx$ không phải hằng số nên $\int_{x_1}^{x_2} kx\,dx \neq \int_0^{x_2-x_1} kx\,dx$!).`
      ],
      prerequisiteIds: [
        'pre-deriv-power-rad',
        'pre-rad-nth-rules',
        'pre-pow-zero-neg-frac',
        'pre-int-basic-table',
        'pre-eq-linear-ineq'
      ],
      relatedFormulaIds: [
        'calc1-ch7-arc-length',
        'calc1-ch7-volume-solids-revolution',
        'calc1-ch5-sub-type1',
        'calc1-ch6-sub-ibp-definite'
      ],
      workedExamples: [
        {
          id: 'calc1-ch7-ex7-surface-revolution',
          difficulty: 'trung-binh',
          title: 'Diện tích mặt tròn xoay (Chỏm Paraboloid) khi quay cung y = √x quanh trục Ox',
          problemStatement: tex`Tính diện tích mặt tròn xoay tạo thành khi quay cung đường cong $y = \sqrt{x}$ với $x \in [0, 2]$ quanh trục hoành $Ox$.`,
          problemLatex: tex`S_{xq} = 2\pi\int_0^2 \sqrt{x}\cdot \sqrt{1 + \big[(\sqrt{x})'\big]^2}\,dx`,
          goalSummary: tex`Tính đạo hàm $y' = \frac{1}{2\sqrt{x}}$, ghép $\sqrt{x}\cdot\sqrt{1 + \frac{1}{4x}} = \sqrt{x + \frac{1}{4}}$ để triệt tiêu kỳ dị tại $x = 0$, sau đó đổi biến (hoặc đưa vào vi phân) tính tích phân căn bậc nhất.`,
          finalAnswerLatex: tex`S_{xq} = \frac{13\pi}{3}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Tính đạo hàm y\' và bình phương (y\')² trên khoảng (0, 2]',
              actionTag: 'Tính y\' và (y\')²',
              latex: tex`y = \sqrt{x} \implies y' = \frac{1}{2\sqrt{x}} \implies (y')^2 = \left(\frac{1}{2\sqrt{x}}\right)^2 = \hlR{\frac{1}{4x}} \quad (x \in (0, 2])`,
              transitionLabel: 'Áp dụng (√x)\' = 1 / (2√x)',
              explanation: tex`Với $x > 0$, đạo hàm của $\sqrt{x}$ là $\frac{1}{2\sqrt{x}}$, bình phương lên được $(y')^2 = \frac{1}{4x}$.`,
              narrationText: 'Đầu tiên ta tính đạo hàm của căn x được một trên hai căn x. Bình phương đạo hàm lên ta thu được một trên bốn x với x dương.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-power-rad',
                  role: 'prerequisite',
                  whyUsed: 'Công thức đạo hàm căn bậc hai (√x)\' = 1/(2√x).',
                  mappings: [
                    { symbolLatex: tex`(\sqrt{x})'`, expressionLatex: tex`\frac{1}{2\sqrt{x}}`, note: 'Bình phương ra 1/(4x)' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mặc dù $y'$ không xác định tại đầu mút $x = 0$ (tiếp tuyến thẳng đứng), nhưng khi nhân với $y = \sqrt{x}$ ở bước kế tiếp thì $\sqrt{x}$ dưới mẫu sẽ tự triệt tiêu sạch sẽ!`,
                whyThisStep: tex`Chuẩn bị biểu thức cho phần tử vi phân cung $ds$.`,
                pitfallToAvoid: tex`Nhớ bình phương cả số $2$ dưới mẫu: $(2\sqrt{x})^2 = 4x$ (không phải $2x$!).`
              }
            },
            {
              stepIndex: 2,
              title: 'Lắp vào công thức Diện tích mặt tròn xoay quanh Ox',
              actionTag: 'Thiết lập công thức S_xq',
              latex: tex`S_{xq} = 2\pi\int_0^2 |\sqrt{x}|\sqrt{1 + (y')^2}\,dx = \hlR{2\pi\int_0^2 \sqrt{x}\cdot \sqrt{1 + \frac{1}{4x}}\,dx}`,
              transitionLabel: 'Áp dụng S_xq = 2π ∫₀² |f(x)| √(1 + (y\')²) dx',
              explanation: tex`Trên $[0, 2]$, $f(x) = \sqrt{x} \ge 0$ nên $|\sqrt{x}| = \sqrt{x}$. Thay $(y')^2 = \frac{1}{4x}$ vào dưới dấu căn thứ hai.`,
              narrationText: 'Lắp vào công thức diện tích mặt tròn xoay quanh trục O x, ta có 2 pi nhân tích phân từ 0 đến 2 của căn x nhân với căn bậc hai của 1 cộng một trên bốn x.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch7-surface-area-physics-apps',
                  role: 'primary',
                  whyUsed: 'Công thức diện tích mặt tròn xoay quay quanh trục Ox.',
                  mappings: [
                    { symbolLatex: tex`|f(x)|`, expressionLatex: tex`\sqrt{x}`, note: 'Bán kính vòng quay tại hoành độ x' },
                    { symbolLatex: tex`\sqrt{1 + [f'(x)]^2}`, expressionLatex: tex`\sqrt{1 + \frac{1}{4x}}`, note: 'Hệ số nghiêng vi phân cung' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tích của hai căn bậc hai $\sqrt{x} \cdot \sqrt{1 + \frac{1}{4x}}$ đứng sát nhau!`,
                whyThisStep: tex`Dùng ngay phép nhân hai căn $\sqrt{A}\cdot\sqrt{B} = \sqrt{A\cdot B}$ để đưa $x$ vào trong căn thứ hai khử mẫu $4x$!`,
                pitfallToAvoid: tex`Đừng quy đồng rồi để rời hai căn riêng lẻ sẽ tự làm bài toán rối lên gấp 3 lần.`
              }
            },
            {
              stepIndex: 3,
              title: 'Nhân gộp hai căn thức bậc hai để triệt tiêu x ở mẫu số',
              actionTag: 'Gộp hai căn thức',
              latex: tex`\sqrt{x}\cdot \sqrt{1 + \frac{1}{4x}} = \sqrt{x\left(1 + \frac{1}{4x}\right)} = \sqrt{x + \frac{\hlC{x}}{4\hlC{x}}} = \hlR{\sqrt{x + \frac{1}{4}}}`,
              transitionLabel: 'Áp dụng √A · √B = √(A·B) (A, B > 0)',
              explanation: tex`Đưa $x$ vào nhân phân phối bên trong dấu căn: $x \cdot 1 = x$ và $x \cdot \frac{1}{4x} = \frac{1}{4}$. Hàm $\sqrt{x + \frac{1}{4}}$ giờ hoàn toàn liên tục và xác định đẹp trên cả đoạn đóng $[0, 2]$!`,
              narrationText: 'Nhân gộp hai căn bậc hai lại bằng cách đưa x vào nhân phân phối bên trong căn: x nhân 1 là x, x nhân một trên bốn x rút gọn còn một phần tư. Biểu thức thu gọn ngoạn mục chỉ còn căn bậc hai của x cộng một phần tư!',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-rad-nth-rules',
                  role: 'prerequisite',
                  whyUsed: 'Quy tắc nhân hai căn bậc hai không âm: √A · √B = √(AB).',
                  mappings: [
                    { symbolLatex: tex`\sqrt{x}\sqrt{1 + \frac{1}{4x}}`, expressionLatex: tex`\sqrt{x + \frac{1}{4}}`, note: 'Khử sạch kỳ dị tại x = 0!' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Sự phối hợp thần kỳ giữa $|y| = \sqrt{x}$ và $ds = \sqrt{1 + \frac{1}{4x}}\,dx$: riêng lẻ thì tính độ dài cung $\int \sqrt{1+\frac{1}{4x}}\,dx$ rất vất vả, nhưng tính **diện tích mặt tròn xoay** của parabol lại ra tích phân siêu sơ cấp!`,
                whyThisStep: tex`Chuyển biểu thức về nhị thức bậc nhất dưới căn $\left(x + \frac{1}{4}\right)^{1/2}$.`,
                pitfallToAvoid: tex`Khi rút gọn $\frac{x}{4x}$, kết quả là $\frac{1}{4}$ chứ không phải $4$!`
              }
            },
            {
              stepIndex: 4,
              title: 'Viết căn thức dưới dạng lũy thừa mũ 1/2 và đưa dx = d(x + 1/4) vào vi phân',
              actionTag: 'Đổi mũ 1/2 & Vi phân',
              latex: tex`S_{xq} = 2\pi\int_0^2 \hlT{\left(x + \frac{1}{4}\right)^{1/2}}\,\hlR{d\left(x + \frac{1}{4}\right)}`,
              transitionLabel: '√u = u^(1/2) và dx = d(x + 1/4)',
              explanation: tex`Đổi căn bậc hai sang số mũ $\frac{1}{2}$ và vì hệ số góc của $x$ bằng $1$ nên $dx = d\left(x + \frac{1}{4}\right)$.`,
              narrationText: 'Ta viết căn bậc hai thành lũy thừa mũ một phần hai và thay d x bằng vi phân d của x cộng một phần tư.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-differential-table',
                  role: 'related',
                  whyUsed: 'Đưa biểu thức bậc nhất hệ số 1 vào dấu vi phân.',
                  mappings: [
                    { symbolLatex: tex`u`, expressionLatex: tex`x + \frac{1}{4}`, note: 'du = dx' }
                  ]
                },
                {
                  formulaId: 'pre-pow-zero-neg-frac',
                  role: 'prerequisite',
                  whyUsed: 'Đổi √u = u^(1/2).',
                  mappings: [
                    { symbolLatex: tex`\sqrt{u}`, expressionLatex: tex`u^{1/2}`, note: 'Chuẩn bị lấy nguyên hàm lũy thừa' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dạng chuẩn $\int u^{1/2}\,du$.`,
                whyThisStep: tex`Không cần đổi biến phụ cũng lấy nguyên hàm được ngay.`,
                pitfallToAvoid: tex`Cộng số mũ $\frac{1}{2} + 1 = \frac{3}{2}$, nhớ chia cho $\frac{3}{2}$ tức là nhân với $\frac{2}{3}$!`
              }
            },
            {
              stepIndex: 5,
              title: 'Lấy nguyên hàm của u^(1/2) và rút gọn hệ số ngoài ngoặc vuông',
              actionTag: 'Lấy nguyên hàm',
              latex: tex`S_{xq} = 2\pi \cdot \hlA{\frac{2}{3}}\left[\left(x + \frac{1}{4}\right)^{3/2}\right]_0^2 = \hlR{\frac{4\pi}{3}\left[\left(x + \frac{1}{4}\right)^{3/2}\right]_0^2}`,
              transitionLabel: '∫ u^(1/2) du = (2/3)u^(3/2); nhân 2π · 2/3 = 4π/3',
              explanation: tex`Nguyên hàm của $\left(x + \frac{1}{4}\right)^{1/2}$ là $\frac{2}{3}\left(x + \frac{1}{4}\right)^{3/2}$. Nhân $2\pi \cdot \frac{2}{3} = \frac{4\pi}{3}$ ra phía trước ngoặc vuông.`,
              narrationText: 'Lấy nguyên hàm của u mũ một phần hai được hai phần ba nhân u mũ ba phần hai. Nhân hai phần ba với 2 pi ở ngoài thành 4 pi chia 3.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Công thức ∫ u^α du = u^(α+1)/(α+1) với α = 1/2.',
                  mappings: [
                    { symbolLatex: tex`\frac{1}{1/2 + 1}`, expressionLatex: tex`\frac{2}{3}`, note: 'Nghịch đảo của 3/2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cả hai giá trị $x = 2$ (cho $2 + \frac{1}{4} = \frac{9}{4}$) và $x = 0$ (cho $\frac{1}{4}$) đều là **phân số chính phương** ($\left(\frac{3}{2}\right)^2$ và $\left(\frac{1}{2}\right)^2$)!`,
                whyThisStep: tex`Khi mũ $\frac{3}{2}$ (lấy căn bậc hai trước rồi lập phương sau), mọi dấu căn sẽ biến mất thành phân số hữu tỉ cực đẹp!`,
                pitfallToAvoid: tex`Tại cận dưới $x = 0$, biểu thức $\left(0 + \frac{1}{4}\right)^{3/2} = \left(\frac{1}{4}\right)^{3/2} \neq 0$ — CẤM gạch bỏ cận dưới bằng $0$!`
              }
            },
            {
              stepIndex: 6,
              title: 'Thế cận x = 2 và x = 0 (Cẩn thận cận dưới khác 0!) và tính lũy thừa 3/2',
              actionTag: 'Thế cận & Khai căn',
              latex: tex`S_{xq} = \frac{4\pi}{3}\left[\left(\hlA{\frac{9}{4}}\right)^{3/2} - \left(\hlA{\frac{1}{4}}\right)^{3/2}\right] = \frac{4\pi}{3}\left[\left(\frac{3}{2}\right)^3 - \left(\frac{1}{2}\right)^3\right] = \frac{4\pi}{3}\left(\hlR{\frac{27}{8} - \frac{1}{8}}\right)`,
              transitionLabel: '(9/4)^(3/2) = (√(9/4))³ = (3/2)³ = 27/8; (1/4)^(3/2) = 1/8',
              explanation: tex`Tại $x = 2$: $2 + \frac{1}{4} = \frac{9}{4}$, lấy căn bậc hai được $\frac{3}{2}$, mũ $3$ lên thành $\frac{27}{8}$. Tại $x = 0$: $\left(\frac{1}{4}\right)^{3/2} = \left(\frac{1}{2}\right)^3 = \frac{1}{8}$.`,
              narrationText: 'Thay cận x bằng 2 được 9 phần 4 mũ ba phần hai: lấy căn bậc hai được 3 phần 2 rồi mũ 3 lên bằng 27 phần 8. Thay cận dưới x bằng 0 được 1 phần 4 mũ ba phần hai bằng 1 phần 8.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-zero-neg-frac',
                  role: 'prerequisite',
                  whyUsed: 'Tính a^(3/2) = (√a)³ bằng cách khai căn trước rồi lập phương sau.',
                  mappings: [
                    { symbolLatex: tex`(9/4)^{3/2}`, expressionLatex: tex`(3/2)^3 = \frac{27}{8}`, note: 'Khai căn trước giúp số nhỏ dễ nhẩm' },
                    { symbolLatex: tex`(1/4)^{3/2}`, expressionLatex: tex`(1/2)^3 = \frac{1}{8}`, note: 'Giá trị tại cận dưới x = 0' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mẹo tính nhẩm $A^{3/2}$: Luôn lấy **căn bậc hai trước** rồi mới **mũ 3 sau** ($\sqrt{9/4} = 3/2 \to 27/8$), nhanh hơn gấp chục lần việc tính $9^3 = 729$ rồi mới khai căn!`,
                whyThisStep: tex`Đưa về hiệu hai phân số cùng mẫu $8$.`,
                pitfallToAvoid: tex`Nếu quên thế cận dưới $x = 0$ (tưởng bằng $0$), bạn sẽ ra sai $\frac{4\pi}{3}\cdot\frac{27}{8} = \frac{9\pi}{2}$ thay vì $\frac{13\pi}{3}$!`
              }
            },
            {
              stepIndex: 7,
              title: 'Rút gọn phân số và kết luận diện tích mặt tròn xoay',
              actionTag: 'Hoàn tất kết quả',
              latex: tex`S_{xq} = \frac{4\pi}{3} \cdot \frac{26}{8} = \frac{\hlC{4}\pi}{3} \cdot \frac{13}{\hlC{4}} = \hlR{\frac{13\pi}{3}}`,
              transitionLabel: '27/8 - 1/8 = 26/8 = 13/4; triệt tiêu 4',
              explanation: tex`Ta có $\frac{27 - 1}{8} = \frac{26}{8} = \frac{13}{4}$. Triệt tiêu thừa số $4$ trên tử và dưới mẫu, diện tích mặt chỏm paraboloid bằng $\frac{13\pi}{3}$.`,
              narrationText: 'Trừ 27 phần 8 cho 1 phần 8 được 26 phần 8, rút gọn thành 13 phần 4. Triệt tiêu số 4 ở tử và mẫu, ta thu được diện tích mặt tròn xoay bằng 13 pi chia 3.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-muldiv',
                  role: 'prerequisite',
                  whyUsed: 'Rút gọn tích hai phân số (4π/3)·(13/4) = 13π/3.',
                  mappings: [
                    { symbolLatex: tex`\frac{4\pi}{3}\cdot\frac{13}{4}`, expressionLatex: tex`\frac{13\pi}{3}`, note: 'Kết quả tối giản' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đáp số dương, chứa $\pi$ và tối giản.`,
                whyThisStep: tex`Hoàn tất lời giải mẫu mực cho bài toán diện tích mặt tròn xoay.`,
                pitfallToAvoid: tex`Kiểm tra lại ước chung của $13$ và $3$ bằng $1$.`
              }
            }
          ]
        },
        {
          id: 'calc1-ch7-ex8-physics-spring-work',
          difficulty: 'de',
          title: 'Ứng dụng Vật lý: Tính công của lực đàn hồi biến thiên kéo giãn lò xo (Định luật Hooke)',
          problemStatement: tex`Một lò xo có chiều dài tự nhiên là $20\text{ cm}$. Biết rằng cần một lực $25\text{ N}$ để giữ cho lò xo giãn tới chiều dài $25\text{ cm}$. Tính công cơ học $A$ (theo đơn vị Joule) cần thực hiện để kéo lò xo giãn tiếp từ chiều dài $25\text{ cm}$ đến chiều dài $30\text{ cm}$.`,
          problemLatex: tex`A = \int_{x_1}^{x_2} F(x)\,dx = \int_{0.05}^{0.10} k x\,dx`,
          goalSummary: tex`Đổi toàn bộ đơn vị độ dài sang mét (m) và tính độ biến dạng so với vị trí tự nhiên $20\text{ cm}$, dùng dữ kiện $F(0.05) = 25\text{ N}$ tìm độ cứng $k$ của lò xo theo định luật Hooke $F(x) = kx$, rồi tính tích phân công trên đoạn $[0.05,\; 0.10]$.`,
          finalAnswerLatex: tex`A = \frac{15}{8}\text{ J} = 1.875\text{ J}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Chọn gốc tọa độ x = 0 tại chiều dài tự nhiên l₀ = 20 cm và đổi đơn vị sang mét (SI)',
              actionTag: 'Chuẩn hóa hệ trục & Đơn vị SI',
              latex: tex`l_0 = 20\text{ cm} = \hlA{0.20\text{ m}} \implies \begin{cases} l = 25\text{ cm} \mapsto x_1 = 0.25 - 0.20 = \hlR{0.05\text{ m}} \\ l = 30\text{ cm} \mapsto x_2 = 0.30 - 0.20 = \hlR{0.10\text{ m}} \end{cases}`,
              transitionLabel: 'Độ giãn x = l - l₀ (đổi cm → m chia cho 100)',
              explanation: tex`Trong Định luật Hooke $F(x) = kx$, biến $x$ là **độ giãn** so với chiều dài tự nhiên $l_0 = 0.20\text{ m}$ (KHÔNG PHẢI tổng chiều dài lò xo!). Đổi sang hệ SI (mét) để công ra đơn vị chuẩn $\text{N}\cdot\text{m} = \text{Joule (J)}$.`,
              narrationText: 'Bước đầu tiên sống còn: trong định luật Hooke, biến x là độ giãn so với chiều dài tự nhiên 20 xăng-ti-mét và phải đổi sang đơn vị chuẩn mét. Vậy ở mốc 25 xăng-ti-mét độ giãn x 1 bằng 0 phẩy 05 mét; ở mốc 30 xăng-ti-mét độ giãn x 2 bằng 0 phẩy 10 mét.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch7-surface-area-physics-apps',
                  role: 'primary',
                  whyUsed: 'Xác định biến độ dời x và hai cận tích phân [x₁, x₂] trong hệ đơn vị SI.',
                  mappings: [
                    { symbolLatex: tex`[a, b]`, expressionLatex: tex`[0.05,\; 0.10]\text{ (m)}`, note: 'Đoạn biến dạng cần tính công' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đề bài cho "chiều dài tự nhiên $20\text{ cm}$" và đơn vị lực là Newton ($\text{N}$).`,
                whyThisStep: tex`$1\text{ Joule} = 1\text{ N} \times 1\text{ m}$! Nếu để nguyên cm thì kết quả sẽ bị lớn gấp $100$ lần (hoặc sai gấp $10\,000$ lần nếu quên đổi ở cả bước tìm $k$ lẫn bước cận!).`,
                pitfallToAvoid: tex`Hai lỗi chết người cần né ngay từ Bước 1: (1) Lấy cận $25$ đến $30$ (chiều dài tổng) thay vì độ giãn $0.05$ đến $0.10$; (2) Lấy cận từ $0$ đến $0.05$!`
              }
            },
            {
              stepIndex: 2,
              title: 'Áp dụng Định luật Hooke F(x) = kx để tìm hệ số độ cứng k của lò xo',
              actionTag: 'Tìm độ cứng lò xo k',
              latex: tex`F(x) = k x \quad \text{mà } F(\hlA{0.05}) = \hlA{25} \implies k \cdot 0.05 = 25 \implies k = \frac{25}{0.05} = \hlR{500\text{ (N/m)}}`,
              transitionLabel: 'Thay x = 0.05 m và F = 25 N vào F(x) = kx',
              explanation: tex`Theo định luật Hooke, lực kéo cân bằng với lực đàn hồi có độ lớn $F(x) = kx$. Biết tại độ giãn $x_1 = 0.05\text{ m}$ cần lực $25\text{ N}$, ta tìm được độ cứng $k = \frac{25}{0.05} = 500\text{ N/m}$.`,
              narrationText: 'Theo định luật Hooke F x bằng k nhân x, thay lực 25 Niu-tơn tại độ giãn 0 phẩy 05 mét, ta chia 25 cho 0 phẩy 05 tìm được độ cứng k của lò xo bằng 500 Niu-tơn trên mét.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'pre-eq-linear-ineq',
                  role: 'prerequisite',
                  whyUsed: 'Giải phương trình bậc nhất 0.05·k = 25 tìm k.',
                  mappings: [
                    { symbolLatex: tex`k`, expressionLatex: tex`\frac{25}{1/20} = 500`, note: 'Độ cứng lò xo (N/m)' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$0.05 = \frac{1}{20}$, chia cho $\frac{1}{20}$ tức là nhân với $20$: $25 \times 20 = 500$!`,
                whyThisStep: tex`Tìm tường minh hàm lực biến thiên $F(x) = 500x$.`,
                pitfallToAvoid: tex`Đừng lấy $k = \frac{25}{0.25} = 100$ (chia nhầm cho tổng chiều dài $25\text{ cm}$ thay vì độ giãn $5\text{ cm}$!).`
              }
            },
            {
              stepIndex: 3,
              title: 'Thiết lập công thức tích phân tính Công cơ học trên đoạn giãn [0.05, 0.10]',
              actionTag: 'Thiết lập tích phân Công A',
              latex: tex`A = \int_{x_1}^{x_2} F(x)\,dx = \hlR{\int_{0.05}^{0.10} 500x\,dx}`,
              transitionLabel: 'Áp dụng A = ∫_a^b F(x) dx với F(x) = 500x',
              explanation: tex`Lực kéo tăng liên tục từ $F(0.05) = 25\text{ N}$ lên $F(0.10) = 50\text{ N}$ nên không thể dùng công thức lực không đổi $A = F \cdot s$, mà phải lấy tích phân $\int_{0.05}^{0.10} 500x\,dx$.`,
              narrationText: 'Vì lực kéo tăng liên tục theo độ giãn x, công cơ học cần thực hiện bằng tích phân từ 0 phẩy 05 đến 0 phẩy 10 của hàm lực 500 x d x.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch7-surface-area-physics-apps',
                  role: 'primary',
                  whyUsed: 'Công thức tính công của lực biến thiên dọc theo trục chuyển dời: A = ∫_a^b F(x) dx.',
                  mappings: [
                    { symbolLatex: tex`F(x)`, expressionLatex: tex`500x`, note: 'Hàm lực theo độ giãn x' },
                    { symbolLatex: tex`[a, b]`, expressionLatex: tex`[0.05,\; 0.10]`, note: 'Từ giãn 5 cm lên giãn 10 cm' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tại sao cận là $[0.05, 0.10]$ chứ không phải $[0, 0.05]$?`,
                whyThisStep: tex`Cùng kéo thêm $5\text{ cm}$, nhưng kéo ở khúc lò xo đã căng sẵn ($5\text{ cm} \to 10\text{ cm}$) nặng hơn gấp **3 lần** so với kéo từ lúc lò xo còn chùng ($0 \to 5\text{ cm}$)!`,
                pitfallToAvoid: tex`Đổi phân số thập phân sang phân số tối giản $0.05 = \frac{1}{20}$ và $0.10 = \frac{1}{10}$ nếu bạn muốn tính nhẩm phân số không cần máy tính.`
              }
            },
            {
              stepIndex: 4,
              title: 'Lấy nguyên hàm của 500x và gắn cận Newton-Leibniz',
              actionTag: 'Lấy nguyên hàm',
              latex: tex`A = \left[500 \cdot \frac{x^2}{2}\right]_{0.05}^{0.10} = \hlR{\Big[250 x^2\Big]_{1/20}^{1/10}}`,
              transitionLabel: '500/2 = 250; đổi 0.05 = 1/20 và 0.10 = 1/10',
              explanation: tex`Nguyên hàm của $500x$ là $250x^2$. Viết hai cận dưới dạng phân số $\frac{1}{20}$ và $\frac{1}{10}$ để bình phương nhẩm chính xác tuyệt đối.`,
              narrationText: 'Lấy nguyên hàm của 500 x được 250 x bình phương. Ta đổi cận 0 phẩy 05 thành một phần hai mươi và 0 phẩy 10 thành một phần mười để bình phương thật gọn.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Nguyên hàm ∫ 500x dx = 250x².',
                  mappings: [
                    { symbolLatex: tex`\int 500x\,dx`, expressionLatex: tex`250x^2`, note: 'Thế năng đàn hồi (1/2)kx²' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Biểu thức $250x^2$ chính là thế năng đàn hồi $W_t(x) = \frac{1}{2}kx^2$!`,
                whyThisStep: tex`Công của lực kéo đúng bằng độ biến thiên thế năng đàn hồi $W_t(x_2) - W_t(x_1)$.`,
                pitfallToAvoid: tex`Nhớ rút gọn $\frac{500}{2} = 250$ trước khi thay cận.`
              }
            },
            {
              stepIndex: 5,
              title: 'Thế cận trên 1/10 và cận dưới 1/20 vào biểu thức',
              actionTag: 'Thế cận Newton-Leibniz',
              latex: tex`A = 250\left[\hlA{\left(\frac{1}{10}\right)^2} - \hlA{\left(\frac{1}{20}\right)^2}\right] = 250\left(\hlR{\frac{1}{100} - \frac{1}{400}}\right)`,
              transitionLabel: '(1/10)² = 1/100 và (1/20)² = 1/400',
              explanation: tex`Đặt hệ số chung $250$ ra ngoài, thay $x_2 = \frac{1}{10}$ được $\frac{1}{100}$, trừ đi thay $x_1 = \frac{1}{20}$ được $\frac{1}{400}$.`,
              narrationText: 'Đặt 250 ra ngoài ngoặc, thế cận trên một phần mười bình phương được một phần một trăm, trừ đi cận dưới một phần hai mươi bình phương được một phần bốn trăm.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch6-riemann-newton-leibniz',
                  role: 'related',
                  whyUsed: 'Áp dụng công thức Newton-Leibniz F(x₂) - F(x₁).',
                  mappings: [
                    { symbolLatex: tex`x_2^2 - x_1^2`, expressionLatex: tex`\frac{1}{100} - \frac{1}{400}`, note: 'Hiệu hai bình phương độ giãn' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đặt $250$ ra ngoài ngoặc giúp chỉ phải nhân $250$ một lần duy nhất sau khi đã trừ phân số!`,
                whyThisStep: tex`Tránh nhân số thập phân dài dòng.`,
                pitfallToAvoid: tex`Cấm tính kiểu $(x_2 - x_1)^2 = \left(\frac{1}{10} - \frac{1}{20}\right)^2 = \frac{1}{400}$! Đúng phải là $x_2^2 - x_1^2 = \frac{3}{400}$ (lớn gấp 3 lần!).`
              }
            },
            {
              stepIndex: 6,
              title: 'Quy đồng phân số và kết luận Công cơ học theo đơn vị Joule',
              actionTag: 'Tính toán & Ghi đơn vị',
              latex: tex`A = 250 \cdot \frac{4 - 1}{400} = \frac{250 \cdot 3}{400} = \frac{5 \cdot 3}{8} = \hlR{\frac{15}{8}\text{ (J)} = 1.875\text{ (J)}}`,
              transitionLabel: 'Rút gọn 250/400 = 5/8 (chia cả tử và mẫu cho 50)',
              explanation: tex`Quy đồng $\frac{1}{100} - \frac{1}{400} = \frac{3}{400}$. Rút gọn $\frac{250}{400} = \frac{5}{8}$ (chia cho $50$), nhân với $3$ được $A = \frac{15}{8}\text{ J} = 1.875\text{ J}$.`,
              narrationText: 'Quy đồng trong ngoặc được 3 phần 400. Rút gọn 250 phần 400 cho 50 còn 5 phần 8, nhân với 3 ta thu được công cơ học bằng 15 phần 8 Jun, hay 1 phẩy 875 Jun.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Quy đồng mẫu 400 và rút gọn phân số tối giản.',
                  mappings: [
                    { symbolLatex: tex`250\cdot\frac{3}{400}`, expressionLatex: tex`\frac{15}{8} = 1.875`, note: 'Đơn vị Joule (J)' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Kiểm tra nhanh bằng lực trung bình (vì lực bậc nhất!): $F_{\text{tb}} = \frac{25 + 50}{2} = 37.5\text{ N}$, nhân quãng đường $\Delta x = 0.05\text{ m}$ ra $37.5 \times 0.05 = 1.875\text{ J}$ — khớp từng chữ số!`,
                whyThisStep: tex`Trong các bài toán ứng dụng Vật lý, luôn nhớ ghi kèm đơn vị chuẩn ($\text{J}$, $\text{m}$) ở dòng đáp số cuối cùng.`,
                pitfallToAvoid: tex`Đừng bỏ quên đơn vị vật lý khi đề bài đã nêu rõ đơn vị $\text{cm}, \text{N}, \text{Joule}$.`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'calc1-ch7-q7-sphere-surface',
          question: tex`Khi quay nửa đường tròn $y = \sqrt{R^2 - x^2}$ ($x \in [-R, R],\; R > 0$) quanh trục hoành $Ox$, công thức $S_{xq} = 2\pi\int_{-R}^R y\sqrt{1 + (y')^2}\,dx$ cho diện tích mặt cầu bán kính $R$ bằng bao nhiêu?`,
          options: [
            tex`2\pi R^2`,
            tex`4\pi R^2`,
            tex`\frac{4}{3}\pi R^3`,
            tex`\pi R^2`
          ],
          correctIndex: 1,
          explanation: tex`Ta có $y' = \frac{-x}{\sqrt{R^2 - x^2}} \implies 1 + (y')^2 = 1 + \frac{x^2}{R^2 - x^2} = \frac{R^2}{R^2 - x^2}$. Do đó $y\sqrt{1 + (y')^2} = \sqrt{R^2 - x^2}\cdot \frac{R}{\sqrt{R^2 - x^2}} = R$ (hằng số!). Vậy $S_{xq} = 2\pi\int_{-R}^R R\,dx = 2\pi R \cdot (2R) = 4\pi R^2$ — chứng minh trọn vẹn công thức diện tích mặt cầu nổi tiếng!`
        },
        {
          id: 'calc1-ch7-q8-velocity-distance',
          question: tex`Một chất điểm chuyển động thẳng trên trục $Ox$ với vận tốc $v(t) = t^2 - 2t\text{ (m/s)}$. **Tổng quãng đường thực đi được** của chất điểm từ thời điểm $t = 0\text{ s}$ đến $t = 3\text{ s}$ bằng bao nhiêu?`,
          options: [
            tex`0\text{ m}`,
            tex`\frac{4}{3}\text{ m}`,
            tex`\frac{8}{3}\text{ m}`,
            tex`3\text{ m}`
          ],
          correctIndex: 2,
          explanation: tex`Tổng quãng đường là $S = \int_0^3 |v(t)|\,dt = \int_0^3 |t^2 - 2t|\,dt$ (còn $\int_0^3 (t^2 - 2t)\,dt = 0$ chỉ là độ dời vì vật lùi về $-\frac{4}{3}$ trong $[0, 2]$ rồi tiến lên $+\frac{4}{3}$ trong $[2, 3]$ quay về vị trí xuất phát!). Tách tại $t = 2$: $S = \int_0^2 (2t - t^2)\,dt + \int_2^3 (t^2 - 2t)\,dt = \frac{4}{3} + \frac{4}{3} = \frac{8}{3}\text{ m}$.`
        }
      ]
    }
  ];

  if (typeof window !== 'undefined' && window.MathRegistry) {
    window.MathRegistry.registerFormulas(FORMULAS);
  }
})();
