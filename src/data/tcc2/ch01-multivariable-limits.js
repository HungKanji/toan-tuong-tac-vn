(function () {
  'use strict';
  const tex = String.raw;

  const FORMULAS = [
    // =========================================================================
    // 1. MIỀN XÁC ĐỊNH & ĐƯỜNG MỨC CỦA HÀM NHIỀU BIẾN
    // =========================================================================
    {
      id: 'tcc2-ch1-domain-level-curves',
      kind: 'main',
      courseId: 'tcc2',
      chapterId: 'tcc2-ch1-multivariable-limits',
      order: 1,
      title: 'Miền xác định và Đường mức của hàm hai biến z = f(x, y)',
      shortTitle: 'Miền xác định & Đường mức',
      universityTopic: 'Giải tích nhiều biến — Hàm nhiều biến & Biểu diễn hình học',
      level: 'co-ban',
      formulaLatex: tex`D_f = \left\{ (x, y) \in \mathbb{R}^2 \;\middle|\; f(x, y) \text{ có nghĩa} \right\}, \qquad \Gamma_C: f(x, y) = C`,
      conditionsLatex: tex`\frac{1}{A} \iff A \neq 0; \quad \sqrt[2k]{A} \iff A \ge 0; \quad \ln A \iff A > 0; \quad \arcsin A, \arccos A \iff -1 \le A \le 1`,
      plainLanguage: tex`Với hàm một biến $y = f(x)$, tập xác định chỉ là các đoạn thẳng trên trục số. Sang hàm hai biến $z = f(x, y)$, mỗi đầu vào là một điểm $(x, y)$ trên mặt phẳng $Oxy$, nên miền xác định $D_f$ là một "vùng đất" phẳng (hình tròn, nửa mặt phẳng, dải băng...). Còn đường mức $f(x, y) = C$ giống hệt các đường đồng mức trên bản đồ địa hình: nối tất cả những điểm có cùng độ cao $z = C$.`,
      miniExampleLatex: tex`z = \ln(x + y) \implies D = \{(x,y) \in \mathbb{R}^2 \mid x + y > 0\}, \quad \Gamma_0: x + y = 1`,
      miniExampleNote: tex`Biểu thức trong $\ln$ phải dương nghiêm ngặt; đường mức $z = 0$ ứng với $\ln(x + y) = 0 \iff x + y = 1$.`,
      variants: [
        {
          title: 'Căn bậc chẵn nằm ở dưới mẫu số',
          latex: tex`z = \frac{g(x,y)}{\sqrt[2k]{A(x,y)}} \implies A(x,y) > 0 \text{ (loại bỏ dấu bằng!)}`,
          note: tex`Kết hợp cả điều kiện trong căn $A \ge 0$ và điều kiện mẫu khác $0$ ($A \neq 0$) nên chỉ còn $A > 0$, đường biên vẽ nét đứt.`
        },
        {
          title: 'Mặt mức của hàm ba biến u = f(x, y, z)',
          latex: tex`S_C = \left\{ (x, y, z) \in \mathbb{R}^3 \;\middle|\; f(x, y, z) = C \right\}`,
          note: tex`Khi tăng lên 3 biến đầu vào, tập hợp các điểm giữ hàm số không đổi bằng $C$ tạo thành một mặt cong trong không gian $\mathbb{R}^3$ gọi là mặt mức.`
        },
        {
          title: 'Biểu diễn biên đóng (nét liền) và biên mở (nét đứt)',
          latex: tex`x^2 + y^2 \le R^2 \text{ (lấy biên tròn)}, \qquad x^2 + y^2 < R^2 \text{ (bỏ biên tròn)}`,
          note: tex`Khi vẽ miền $D$ trên mặt phẳng $Oxy$, dấu $\le, \ge$ vẽ đường biên nét liền; dấu $<, >, \neq$ vẽ đường biên nét đứt.`
        }
      ],
      patternRecognition: [
        tex`Đề bài yêu cầu "Tìm và biểu diễn hình học miền xác định của hàm số $z = f(x, y)$".`,
        tex`Biểu thức hàm hai biến chứa phân thức, căn bậc hai/bốn, logarit $\ln$ hoặc hàm lượng giác ngược $\arcsin, \arccos$.`,
        tex`Đề bài hỏi "Tìm họ đường mức" hoặc "Viết phương trình đường mức đi qua điểm $M_0(x_0, y_0)$".`
      ],
      patternKeywords: [
        'mien xac dinh',
        'duong muc',
        'mat muc',
        'ham hai bien',
        'dieu kien xac dinh',
        'level curves'
      ],
      examTips: [
        tex`Nếu đề hỏi "Viết phương trình đường mức của $z = f(x,y)$ đi qua điểm $M_0(x_0, y_0)$", bạn chỉ cần tính $C = f(x_0, y_0)$ rồi viết $f(x, y) = C$ (nhớ đối chiếu với miền xác định $D$).`,
        tex`Khi giải bất phương trình dạng $x^2 + y^2 < R^2$ hay $x + y > 1$, chỉ cần lấy 1 điểm thử cực dễ như gốc tọa độ $O(0,0)$ thay vào để biết ngay miền cần lấy nằm bên nào của đường biên.`
      ],
      classicMistakes: [
        tex`Quên loại bỏ dấu bằng khi căn bậc hai hoặc $\ln$ nằm ở dưới mẫu, ví dụ với $\frac{1}{\ln(x+y)}$ chỉ đặt $x + y > 0$ mà quên mất $\ln(x+y) \neq 0 \iff x + y \neq 1$.`,
        tex`Tìm ra phương trình đường mức $f(x,y) = C$ rồi kết luận toàn bộ đường thẳng/đường cong đó mà quên cắt bỏ phần nằm ngoài miền xác định $D_f$.`
      ],
      prerequisiteIds: [
        'pre-alg-transpose',
        'pre-rad-nth-rules',
        'pre-log-def-ln',
        'pre-trig-inverse',
        'pre-eq-linear-ineq'
      ],
      relatedFormulaIds: [
        'tcc2-ch1-continuity-parameter',
        'tcc2-ch2-tangent-plane-normal-line'
      ],
      workedExamples: [
        {
          id: 'tcc2-ch1-ex-domain-01',
          difficulty: 'de',
          title: 'Tìm miền xác định và đường mức C = 0 của hàm logarit chia căn thức',
          problemStatement: 'Tìm miền xác định D và xác định đường mức ứng với C = 0 của hàm số hai biến sau:',
          problemLatex: tex`z = f(x, y) = \frac{\ln(x + y - 1)}{\sqrt{4 - x^2 - y^2}}`,
          goalSummary: 'Đặt điều kiện cho biểu thức trong logarit tự nhiên và căn bậc hai dưới mẫu để tìm miền D, sau đó giải phương trình f(x, y) = 0 trên miền D.',
          finalAnswerLatex: tex`D = \left\{(x,y) \in \mathbb{R}^2 \;\middle|\; x + y > 1,\; x^2 + y^2 < 4\right\}; \quad \Gamma_0: x + y = 2 \text{ với } 0 < x < 2`,
          steps: [
            {
              stepIndex: 1,
              title: 'Nhận diện các thành phần cần đặt điều kiện xác định',
              actionTag: 'Phân tích cấu trúc hàm',
              latex: tex`z = \frac{\ln(\hlT{x + y - 1})}{\hlT{\sqrt{4 - x^2 - y^2}}}`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Quan sát biểu thức $f(x,y)$, ta thấy có 2 vị trí "nhạy cảm" cần đặt điều kiện: biểu thức $x + y - 1$ nằm trong hàm $\ln$ trên tử số, và căn bậc hai $\sqrt{4 - x^2 - y^2}$ nằm dưới mẫu số.`,
              narrationText: 'Bước một, quan sát biểu thức hàm số, ta thấy có hai vị trí cần đặt điều kiện là biểu thức x cộng y trừ 1 nằm trong logarit tự nhiên trên tử và căn bậc hai của 4 trừ x bình trừ y bình nằm dưới mẫu.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch1-domain-level-curves',
                  role: 'primary',
                  whyUsed: 'Quét toàn bộ các phép toán có điều kiện để lập hệ bất phương trình xác định miền D.',
                  mappings: [
                    { symbolLatex: tex`f(x, y)`, expressionLatex: tex`\frac{\ln(x + y - 1)}{\sqrt{4 - x^2 - y^2}}`, note: 'Hàm hai biến cần tìm miền xác định' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Có dấu phân số, dấu căn bậc hai $\sqrt{\dots}$ và chữ $\ln(\dots)$.`,
                whyThisStep: tex`Muốn không bỏ sót điều kiện nào, ta luôn khoanh vùng hết các cụm căn, mẫu và logarit trước khi giải.`,
                pitfallToAvoid: tex`Đừng vội cho $f(x,y) = 0$ tìm đường mức ngay khi chưa biết miền xác định $D$ ở đâu.`
              }
            },
            {
              stepIndex: 2,
              title: 'Đặt điều kiện cho biểu thức trong logarit tự nhiên',
              actionTag: 'Điều kiện logarit',
              latex: tex`\ln(\hlT{x + y - 1}) \text{ xác định} \iff \hlR{x + y - 1 > 0}`,
              transitionLabel: 'Đặt điều kiện ln(A) có nghĩa',
              explanation: tex`Hàm logarit tự nhiên $\ln A$ chỉ có nghĩa khi đối số $A$ dương nghiêm ngặt ($A > 0$), do đó ta bắt buộc có $x + y - 1 > 0$.`,
              narrationText: 'Bước hai, hàm logarit tự nhiên chỉ xác định khi biểu thức bên trong dương nghiêm ngặt, nên ta đặt điều kiện x cộng y trừ 1 lớn hơn 0.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-log-def-ln',
                  role: 'prerequisite',
                  whyUsed: 'Áp dụng điều kiện tồn tại của logarit tự nhiên ln(A) là A > 0.',
                  mappings: [
                    { symbolLatex: tex`b`, expressionLatex: tex`x + y - 1`, note: 'Biểu thức bên trong dấu ln' }
                  ]
                },
                {
                  formulaId: 'tcc2-ch1-domain-level-curves',
                  role: 'primary',
                  whyUsed: 'Thiết lập bất phương trình biên thứ nhất của miền xác định D.',
                  mappings: [
                    { symbolLatex: tex`A`, expressionLatex: tex`x + y - 1`, note: 'Đối số logarit phải dương' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cụm $\ln(x + y - 1)$ trên tử số.`,
                whyThisStep: tex`Không tồn tại $\ln 0$ hay $\ln$ của số âm trong tập số thực.`,
                pitfallToAvoid: tex`Tuyệt đối không viết $\ge 0$ cho biểu thức bên trong $\ln$!`
              }
            },
            {
              stepIndex: 3,
              title: 'Đặt điều kiện cho căn bậc hai nằm dưới mẫu số',
              actionTag: 'Điều kiện căn ở mẫu',
              latex: tex`\begin{cases} 4 - x^2 - y^2 \ge 0 \\ \sqrt{4 - x^2 - y^2} \neq 0 \end{cases} \iff \hlR{4 - x^2 - y^2 > 0}`,
              transitionLabel: 'Kết hợp điều kiện căn và mẫu khác 0',
              explanation: tex`Căn bậc hai đòi hỏi $4 - x^2 - y^2 \ge 0$, nhưng vì căn này nằm ở dưới mẫu số nên mẫu phải khác $0$, tức là $4 - x^2 - y^2 \neq 0$. Gộp lại ta được bất phương trình nghiêm ngặt $4 - x^2 - y^2 > 0$.`,
              narrationText: 'Bước ba, căn bậc hai đòi hỏi biểu thức bên trong lớn hơn hoặc bằng 0, nhưng vì nằm ở dưới mẫu số nên không được bằng 0. Gộp lại ta có 4 trừ x bình trừ y bình lớn hơn 0.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-rad-nth-rules',
                  role: 'prerequisite',
                  whyUsed: 'Điều kiện căn bậc chẵn có nghĩa kết hợp mẫu thức khác không.',
                  mappings: [
                    { symbolLatex: tex`A`, expressionLatex: tex`4 - x^2 - y^2`, note: 'Biểu thức dưới dấu căn ở mẫu' }
                  ]
                },
                {
                  formulaId: 'tcc2-ch1-domain-level-curves',
                  role: 'primary',
                  whyUsed: 'Áp dụng biến thể căn bậc chẵn ở dưới mẫu số.',
                  mappings: [
                    { symbolLatex: tex`A(x,y)`, expressionLatex: tex`4 - x^2 - y^2`, note: 'Phải dương nghiêm ngặt' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mẫu số có dạng $\sqrt{A(x,y)}$.`,
                whyThisStep: tex`Vừa tránh căn số âm, vừa tránh phép chia cho $0$.`,
                pitfallToAvoid: tex`Rất nhiều bạn quen tay ghi $4 - x^2 - y^2 \ge 0$ làm thừa cả đường tròn biên $x^2 + y^2 = 4$ khiến mẫu bằng $0$.`
              }
            },
            {
              stepIndex: 4,
              title: 'Chuyển vế đưa hệ bất phương trình về dạng hình học chuẩn',
              actionTag: 'Chuyển vế đổi dấu',
              latex: tex`\begin{cases} x + y \hlM{- 1} > 0 \\ 4 \hlM{- x^2 - y^2} > 0 \end{cases} \iff \begin{cases} \hlR{x + y > 1} \\ \hlR{x^2 + y^2 < 4} \end{cases}`,
              transitionLabel: 'Chuyển vế sang dạng đường thẳng & hình tròn',
              explanation: tex`Ở dòng trên, chuyển $-1$ sang vế phải thành $+1$ được $x + y > 1$ (nửa mặt phẳng mở phía trên đường thẳng $x + y = 1$). Ở dòng dưới, chuyển $-x^2 - y^2$ sang vế phải đổi dấu thành $x^2 + y^2 < 4$ (phần bên trong hình tròn tâm $O(0,0)$ bán kính $R = 2$, bỏ biên).`,
              narrationText: 'Bước bốn, chuyển âm 1 sang vế phải được x cộng y lớn hơn 1, và chuyển âm x bình trừ y bình sang vế phải được x bình cộng y bình nhỏ hơn 4. Miền D là phần bên trong hình tròn bán kính 2 nằm phía trên đường thẳng x cộng y bằng 1.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-transpose',
                  role: 'prerequisite',
                  whyUsed: 'Chuyển hạng tử qua dấu bất đẳng thức thì phải đổi dấu hạng tử đó (không nhân chia số âm nên giữ nguyên chiều).',
                  mappings: [
                    { symbolLatex: tex`-1`, expressionLatex: tex`+1`, note: 'Chuyển hằng số sang vế phải' },
                    { symbolLatex: tex`-x^2 - y^2`, expressionLatex: tex`x^2 + y^2`, note: 'Chuyển cụm bậc hai sang vế phải' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Các dấu trừ đứng trước $x^2, y^2$ làm khó nhìn ra phương trình đường tròn.`,
                whyThisStep: tex`Đưa về $x^2 + y^2 < 2^2$ giúp nhìn thấy ngay hình tròn tâm $O(0,0)$ bán kính $R = 2$.`,
                pitfallToAvoid: tex`Nếu bạn giữ $x^2 + y^2$ ở vế trái rồi nhân hai vế của $-x^2 - y^2 > -4$ với $-1$ thì nhớ phải đổi chiều $>$ thành $<$.`
              }
            },
            {
              stepIndex: 5,
              title: 'Thiết lập phương trình đường mức ứng với C = 0',
              actionTag: 'Lập phương trình đường mức',
              latex: tex`\Gamma_0:\; \hlA{f(x, y) = 0} \iff \frac{\ln(x + y - 1)}{\sqrt{4 - x^2 - y^2}} = \hlA{0} \quad ((x,y) \in D)`,
              transitionLabel: 'Thay C = 0 vào f(x, y) = C',
              explanation: tex`Theo định nghĩa đường mức mức $C = 0$, ta cho biểu thức hàm số $f(x, y) = 0$ với điểm $(x, y)$ phải thuộc miền xác định $D$ vừa tìm được ở Bước 4.`,
              narrationText: 'Bước năm, để tìm đường mức ứng với C bằng 0, ta lập phương trình f của x, y bằng 0 trên miền xác định D.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch1-domain-level-curves',
                  role: 'primary',
                  whyUsed: 'Áp dụng định nghĩa phương trình đường mức f(x, y) = C với C = 0.',
                  mappings: [
                    { symbolLatex: tex`C`, expressionLatex: tex`0`, note: 'Mức độ cao đề bài yêu cầu' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Yêu cầu "xác định đường mức ứng với $C = 0$".`,
                whyThisStep: tex`Đường mức là tập hợp mọi điểm $(x,y) \in D$ làm cho độ cao $z$ bằng đúng $0$.`,
                pitfallToAvoid: tex`Luôn ghi kèm điều kiện $(x,y) \in D$ để lát nữa lọc nghiệm.`
              }
            },
            {
              stepIndex: 6,
              title: 'Khử mẫu dương và giải phương trình logarit',
              actionTag: 'Giải phương trình logarit',
              latex: tex`\ln(x + y - 1) = 0 \iff x + y - 1 = \hlA{e^0} = 1 \iff \hlR{x + y = 2}`,
              transitionLabel: 'Tử số bằng 0 và mũ hóa cơ số e',
              explanation: tex`Trên miền $D$, mẫu số $\sqrt{4 - x^2 - y^2} > 0$ nên phân thức bằng $0$ khi và chỉ khi tử số $\ln(x + y - 1) = 0$. Theo định nghĩa logarit tự nhiên, $\ln u = 0 \iff u = e^0 = 1$, chuyển $-1$ sang phải được $x + y = 2$.`,
              narrationText: 'Bước sáu, vì mẫu số luôn dương trên miền D nên phân thức bằng 0 khi tử số ln của x cộng y trừ 1 bằng 0. Suy ra x cộng y trừ 1 bằng e mũ 0 tức bằng 1, chuyển vế được đường thẳng x cộng y bằng 2.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-log-def-ln',
                  role: 'prerequisite',
                  whyUsed: 'Giải phương trình logarit cơ bản ln(u) = 0 tương đương u = e^0 = 1.',
                  mappings: [
                    { symbolLatex: tex`\ln b = 0`, expressionLatex: tex`x + y - 1 = 1`, note: 'e^0 luôn bằng 1' }
                  ]
                },
                {
                  formulaId: 'pre-pow-zero-neg-frac',
                  role: 'prerequisite',
                  whyUsed: 'Mọi cơ số khác 0 mũ 0 đều bằng 1: e^0 = 1.',
                  mappings: [
                    { symbolLatex: tex`a^0`, expressionLatex: tex`e^0 = 1`, note: 'Giá trị lũy thừa mũ 0' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Phương trình dạng $\frac{A}{B} = 0$ với $B > 0$ kéo theo $A = 0$.`,
                whyThisStep: tex`Đưa phương trình siêu việt chứa $\ln$ và căn về phương trình đường thẳng bậc nhất $x + y = 2$.`,
                pitfallToAvoid: tex`Đừng nhầm $\ln u = 0 \iff u = 0$! Nhớ $\ln 1 = 0$ nên bên trong $\ln$ phải bằng $1$.`
              }
            },
            {
              stepIndex: 7,
              title: 'Đối chiếu với miền xác định D để chốt đoạn đường mức',
              actionTag: 'Giao với miền xác định',
              latex: tex`\begin{cases} y = 2 - x \\ x^2 + (2 - x)^2 < 4 \end{cases} \iff 2x^2 - 4x < 0 \iff \hlR{0 < x < 2}`,
              transitionLabel: 'Thế y = 2 - x vào x² + y² < 4',
              explanation: tex`Kiểm tra điều kiện $(x,y) \in D$: khi $x + y = 2$ thì $x + y - 1 = 1 > 0$ (đã thỏa). Thế $y = 2 - x$ vào $x^2 + y^2 < 4$ được $x^2 + 4 - 4x + x^2 < 4 \iff 2x(x - 2) < 0 \iff 0 < x < 2$. Vậy đường mức $\Gamma_0$ chỉ là đoạn thẳng mở $x + y = 2$ nối hai điểm $(0, 2)$ và $(2, 0)$ (không lấy hai đầu mút).`,
              narrationText: 'Bước bảy, ta lấy giao của đường thẳng x cộng y bằng 2 với hình tròn mở x bình cộng y bình nhỏ hơn 4. Thế y bằng 2 trừ x vào được 2 x bình trừ 4 x nhỏ hơn 0, tức x chạy từ 0 đến 2. Vậy đường mức là đoạn thẳng mở nối điểm 0, 2 và điểm 2, 0.',
              durationMs: 5200,
              formulaRefs: [
                {
                  formulaId: 'pre-id-square-diff',
                  role: 'prerequisite',
                  whyUsed: 'Khai triển hằng đẳng thức (2 - x)^2 = 4 - 4x + x^2.',
                  mappings: [
                    { symbolLatex: tex`(a - b)^2`, expressionLatex: tex`(2 - x)^2 = 4 - 4x + x^2`, note: 'Bình phương một hiệu' }
                  ]
                },
                {
                  formulaId: 'pre-eq-quadratic-viet',
                  role: 'prerequisite',
                  whyUsed: 'Xét dấu tam thức bậc hai 2x^2 - 4x < 0 (trong trái ngoài cùng với hai nghiệm 0 và 2).',
                  mappings: [
                    { symbolLatex: tex`ax^2 + bx + c < 0`, expressionLatex: tex`2x^2 - 4x < 0 \iff 0 < x < 2`, note: 'a = 2 > 0 nên âm ở khoảng giữa hai nghiệm' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đường thẳng $x + y = 2$ kéo dài vô tận nhưng miền $D$ bị chặn trong hình tròn bán kính $2$.`,
                whyThisStep: tex`Điểm ngoài hình tròn làm căn dưới mẫu vô nghĩa nên không thể nằm trên đường mức của hàm số.`,
                pitfallToAvoid: tex`Không lấy dấu bằng tại $x = 0$ và $x = 2$ vì hai điểm $(0,2)$ và $(2,0)$ nằm trên đường tròn biên $x^2 + y^2 = 4$ (làm mẫu bằng $0$).`
              }
            }
          ]
        },
        {
          id: 'tcc2-ch1-ex-domain-02',
          difficulty: 'trung-binh',
          title: 'Tìm miền xác định của hàm chứa căn thức và arcsin',
          problemStatement: 'Tìm miền xác định D của hàm số hai biến:',
          problemLatex: tex`z = \sqrt{y - x^2} + \arcsin(x - 1)`,
          goalSummary: 'Giải hệ bất phương trình gồm điều kiện căn bậc hai và điều kiện miền giá trị đối số [-1, 1] của hàm arcsin.',
          finalAnswerLatex: tex`D = \left\{ (x, y) \in \mathbb{R}^2 \;\middle|\; 0 \le x \le 2,\; y \ge x^2 \right\}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Khoanh vùng hai biểu thức con cần điều kiện',
              actionTag: 'Phân tích đề bài',
              latex: tex`z = \sqrt{\hlT{y - x^2}} + \arcsin(\hlT{x - 1})`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Hàm số là tổng của hai số hạng: căn bậc hai $\sqrt{y - x^2}$ và hàm lượng giác ngược $\arcsin(x - 1)$. Hàm tổng xác định khi và chỉ khi cả hai số hạng đồng thời có nghĩa.`,
              narrationText: 'Bước một, hàm số là tổng của căn bậc hai y trừ x bình và arcsin của x trừ 1. Cả hai thành phần này đều phải đồng thời xác định.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch1-domain-level-curves',
                  role: 'primary',
                  whyUsed: 'Xác định giao các điều kiện có nghĩa của từng số hạng.',
                  mappings: [
                    { symbolLatex: tex`f(x, y)`, expressionLatex: tex`\sqrt{y - x^2} + \arcsin(x - 1)`, note: 'Tổng hai hàm thành phần' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dấu căn $\sqrt{\dots}$ và ký hiệu hàm ngược $\arcsin(\dots)$.`,
                whyThisStep: tex`Tách bài toán thành 2 bất phương trình đơn giản rồi lấy giao nghiệm.`,
                pitfallToAvoid: tex`Đừng nhầm điều kiện của $\arcsin u$ (là $-1 \le u \le 1$) với $\arctan u$ (xác định với mọi $u \in \mathbb{R}$).`
              }
            },
            {
              stepIndex: 2,
              title: 'Đặt điều kiện cho biểu thức dưới dấu căn bậc hai',
              actionTag: 'Điều kiện căn chẵn',
              latex: tex`\sqrt{\hlT{y - x^2}} \text{ có nghĩa} \iff \hlR{y - x^2 \ge 0}`,
              transitionLabel: 'Biểu thức trong căn không âm',
              explanation: tex`Vì căn bậc hai $\sqrt{y - x^2}$ nằm ở trên tử (không nằm dưới mẫu), nên biểu thức bên trong căn được phép lớn hơn hoặc bằng $0$.`,
              narrationText: 'Bước hai, vì căn bậc hai không nằm dưới mẫu số nên biểu thức bên trong căn là y trừ x bình được phép lớn hơn hoặc bằng 0.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-rad-nth-rules',
                  role: 'prerequisite',
                  whyUsed: 'Điều kiện tồn tại của căn bậc chẵn trên tập số thực là biểu thức dưới căn không âm.',
                  mappings: [
                    { symbolLatex: tex`A \ge 0`, expressionLatex: tex`y - x^2 \ge 0`, note: 'Lấy cả dấu bằng' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$\sqrt{y - x^2}$ đứng độc lập, không phải mẫu thức.`,
                whyThisStep: tex`Căn bậc hai của $0$ vẫn bằng $0$ hợp lệ.`,
                pitfallToAvoid: tex`Không bỏ sót dấu bằng $\ge$, nghĩa là đường biên parabol sẽ được vẽ bằng nét liền.`
              }
            },
            {
              stepIndex: 3,
              title: 'Chuyển vế nhận diện miền phía trên parabol',
              actionTag: 'Chuyển vế đổi dấu',
              latex: tex`y \hlM{- x^2} \ge 0 \iff \hlR{y \ge x^2}`,
              transitionLabel: 'Chuyển -x² sang vế phải',
              explanation: tex`Chuyển hạng tử $-x^2$ sang vế phải và đổi dấu thành $+x^2$, ta được $y \ge x^2$. Trên mặt phẳng $Oxy$, đây là toàn bộ phần mặt phẳng nằm phía bên trên (bên trong bề lõm) và lấy cả đường parabol $y = x^2$.`,
              narrationText: 'Bước ba, chuyển âm x bình sang vế phải đổi dấu thành dương x bình, ta được y lớn hơn hoặc bằng x bình, tức phần nằm từ đường parabol y bằng x bình trở lên trên.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-transpose',
                  role: 'prerequisite',
                  whyUsed: 'Chuyển vế hạng tử đổi dấu giữ nguyên chiều bất đẳng thức.',
                  mappings: [
                    { symbolLatex: tex`-x^2`, expressionLatex: tex`+x^2`, note: 'Đổi dấu khi chuyển qua vế phải' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cô lập biến $y$ theo biến $x$ để nhận diện đồ thị quen thuộc $y = x^2$.`,
                whyThisStep: tex`Viết dạng $y \ge x^2$ giúp vẽ hình ngay lập tức mà không cần thử điểm phức tạp.`,
                pitfallToAvoid: tex`Nhớ chuyển vế phải đổi dấu từ $-x^2$ sang $+x^2$.`
              }
            },
            {
              stepIndex: 4,
              title: 'Đặt điều kiện cho đối số của hàm arcsin',
              actionTag: 'Điều kiện hàm arcsin',
              latex: tex`\arcsin(\hlT{x - 1}) \text{ có nghĩa} \iff \hlR{-1 \le x - 1 \le 1}`,
              transitionLabel: 'Đối số của arcsin thuộc [-1, 1]',
              explanation: tex`Vì giá trị của hàm $\sin$ luôn nằm trong đoạn $[-1, 1]$, nên hàm ngược $\arcsin u$ chỉ xác định khi đối số $u = x - 1$ thỏa mãn $-1 \le x - 1 \le 1$.`,
              narrationText: 'Bước bốn, hàm arcsin chỉ có nghĩa khi biểu thức bên trong nằm từ âm 1 đến 1, do đó ta có bất phương trình kép âm 1 nhỏ hơn hoặc bằng x trừ 1 nhỏ hơn hoặc bằng 1.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-inverse',
                  role: 'prerequisite',
                  whyUsed: 'Tập xác định của hàm số y = arcsin(u) là đoạn [-1, 1].',
                  mappings: [
                    { symbolLatex: tex`u`, expressionLatex: tex`x - 1`, note: 'Đối số của hàm arcsin' }
                  ]
                },
                {
                  formulaId: 'tcc2-ch1-domain-level-curves',
                  role: 'primary',
                  whyUsed: 'Áp dụng điều kiện xác định cho thành phần hàm lượng giác ngược.',
                  mappings: [
                    { symbolLatex: tex`A`, expressionLatex: tex`x - 1`, note: 'Bị chặn trong [-1, 1]' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hàm $\arcsin(x - 1)$ (hoặc $\arccos$).`,
                whyThisStep: tex`Không có góc thực nào có $\sin$ vượt quá $1$ hoặc nhỏ hơn $-1$.`,
                pitfallToAvoid: tex`Đừng nhầm thành $-\frac{\pi}{2} \le x - 1 \le \frac{\pi}{2}$ (đó là tập giá trị đầu ra của $\arcsin$, không phải điều kiện đầu vào!).`
              }
            },
            {
              stepIndex: 5,
              title: 'Cộng 1 vào cả ba vế để cô lập biến x',
              actionTag: 'Giải bất phương trình kép',
              latex: tex`-1 \hlM{+ 1} \le x - 1 \hlM{+ 1} \le 1 \hlM{+ 1}`,
              transitionLabel: 'Cộng 1 vào cả 3 vế',
              explanation: tex`Để khử $-1$ đi kèm với $x$ ở vế giữa, ta cộng cùng số $+1$ vào cả ba vế của bất phương trình kép (phép cộng không làm đổi chiều bất đẳng thức).`,
              narrationText: 'Bước năm, để tìm x từ bất phương trình kép, ta cộng thêm 1 vào cả ba vế.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-eq-linear-ineq',
                  role: 'prerequisite',
                  whyUsed: 'Cộng cùng một số thực vào các vế của bất đẳng thức giữ nguyên chiều.',
                  mappings: [
                    { symbolLatex: tex`c`, expressionLatex: tex`1`, note: 'Số cộng thêm vào cả 3 vế' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Vế giữa đang là $x - 1$, cần biến thành $x$ đứng một mình.`,
                whyThisStep: tex`Giải đồng thời hai bất phương trình trên cùng một dòng nhanh gấp đôi cách tách làm hai dòng.`,
                pitfallToAvoid: tex`Phải cộng $+1$ vào ĐỦ cả 3 vế (nhiều bạn quên cộng ở vế trái $-1$).`
              }
            },
            {
              stepIndex: 6,
              title: 'Thu gọn khoảng x và kết luận miền xác định D',
              actionTag: 'Kết luận miền D',
              latex: tex`\hlR{0 \le x \le 2} \implies D = \left\{ (x, y) \in \mathbb{R}^2 \;\middle|\; \hlR{0 \le x \le 2,\; y \ge x^2} \right\}`,
              transitionLabel: 'Thu gọn và gộp hệ điều kiện',
              explanation: tex`Tính toán $-1 + 1 = 0$ và $1 + 1 = 2$, ta được dải thẳng đứng $0 \le x \le 2$. Kết hợp với $y \ge x^2$ ở Bước 3, miền xác định $D$ là phần mặt phẳng nằm trong dải $0 \le x \le 2$ và từ parabol $y = x^2$ trở lên trên (lấy toàn bộ các đường biên).`,
              narrationText: 'Bước sáu, thu gọn ta được x lớn hơn hoặc bằng 0 và nhỏ hơn hoặc bằng 2. Gộp hai điều kiện lại, miền xác định D là tập hợp các điểm x, y thỏa mãn x thuộc đoạn từ 0 đến 2 và y lớn hơn hoặc bằng x bình phương.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Cộng hai số đối nhau -1 + 1 = 0 và cộng số dương 1 + 1 = 2.',
                  mappings: [
                    { symbolLatex: tex`-1 + 1`, expressionLatex: tex`0`, note: 'Cận trái của x' },
                    { symbolLatex: tex`1 + 1`, expressionLatex: tex`2`, note: 'Cận phải của x' }
                  ]
                },
                {
                  formulaId: 'tcc2-ch1-domain-level-curves',
                  role: 'primary',
                  whyUsed: 'Viết tập hợp miền xác định D chuẩn ký hiệu giải tích nhiều biến.',
                  mappings: [
                    { symbolLatex: tex`D_f`, expressionLatex: tex`\{(x,y)\in\mathbb{R}^2 \mid 0 \le x \le 2, y \ge x^2\}`, note: 'Miền đóng không bị chặn phía trên' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đã giải xong điều kiện riêng rẽ của cả hai thành phần.`,
                whyThisStep: tex`Ghi kết quả dưới dạng tập hợp $\{(x,y) \in \mathbb{R}^2 \mid \dots\}$ để đạt điểm tối đa trình bày tự luận.`,
                pitfallToAvoid: tex`Đừng viết $D = [0, 2]$ như hàm 1 biến! Miền của hàm 2 biến phải là tập các cặp $(x, y) \in \mathbb{R}^2$.`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc2-ch1-q-domain-01',
          question: tex`Miền xác định của hàm số $z = \frac{1}{\sqrt{9 - x^2 - y^2}}$ là tập hợp nào sau đây?`,
          options: [
            tex`$D = \{(x,y) \in \mathbb{R}^2 \mid x^2 + y^2 < 9\}$`,
            tex`$D = \{(x,y) \in \mathbb{R}^2 \mid x^2 + y^2 \le 9\}$`,
            tex`$D = \{(x,y) \in \mathbb{R}^2 \mid x^2 + y^2 > 9\}$`,
            tex`$D = \{(x,y) \in \mathbb{R}^2 \mid x^2 + y^2 \neq 9\}$`
          ],
          correctIndex: 0,
          explanation: tex`Vì căn bậc hai nằm ở dưới mẫu số nên biểu thức dưới căn phải dương nghiêm ngặt: $9 - x^2 - y^2 > 0 \iff x^2 + y^2 < 9$ (phần bên trong hình tròn bán kính $3$, không lấy đường biên).`
        },
        {
          id: 'tcc2-ch1-q-domain-02',
          question: tex`Họ các đường mức $\Gamma_C$ (với hằng số $C > 0$) của hàm số $z = x^2 + 4y^2$ có hình dạng là gì trên mặt phẳng $Oxy$?`,
          options: [
            tex`Họ các đường thẳng song song`,
            tex`Họ các đường tròn đồng tâm $O$`,
            tex`Họ các đường elip có tâm tại gốc tọa độ $O$`,
            tex`Họ các đường parabol có đỉnh tại $O$`
          ],
          correctIndex: 2,
          explanation: tex`Cho $z = C > 0 \iff x^2 + 4y^2 = C \iff \frac{x^2}{C} + \frac{y^2}{C/4} = 1$, đây là phương trình chính tắc của họ các đường elip tâm $O(0,0)$.`
        }
      ]
    },

    // =========================================================================
    // 2. CHỨNG MINH GIỚI HẠN KHÔNG TỒN TẠI BẰNG CHỌN ĐƯỜNG ĐI
    // =========================================================================
    {
      id: 'tcc2-ch1-limit-nonexistence-paths',
      kind: 'main',
      courseId: 'tcc2',
      chapterId: 'tcc2-ch1-multivariable-limits',
      order: 2,
      title: 'Chứng minh giới hạn hàm nhiều biến KHÔNG tồn tại bằng phương pháp chọn đường đi',
      shortTitle: 'Giới hạn không tồn tại (Chọn đường đi)',
      universityTopic: 'Giải tích nhiều biến — Giới hạn theo phương & đường cong',
      level: 'trung-binh',
      formulaLatex: tex`\begin{cases} (x,y) \xrightarrow{\Gamma_1} (x_0, y_0) \implies f(x,y) \to L_1 \\ (x,y) \xrightarrow{\Gamma_2} (x_0, y_0) \implies f(x,y) \to L_2 \end{cases} \text{ với } L_1 \neq L_2 \implies \nexists \lim_{(x,y)\to(x_0,y_0)} f(x,y)`,
      conditionsLatex: tex`(x_0, y_0) \in \Gamma_1 \cap \Gamma_2 \quad (\text{cả hai đường đi đều phải thực sự đi qua điểm giới hạn } (x_0, y_0))`,
      plainLanguage: tex`Với hàm 1 biến, tiến về $x_0$ chỉ có 2 chiều là bên trái và bên phải. Nhưng trên mặt phẳng $Oxy$, tiến về điểm $(0,0)$ giống như đi về ngã tư trung tâm thành phố: bạn có thể đi theo đường thẳng hướng Đông, hướng Bắc, đường chéo $y = kx$, hay uốn lượn theo đường cong parabol $y = kx^2$. Giới hạn chỉ tồn tại nếu MỌI con đường đều dẫn đến CÙNG một con số $L$. Chỉ cần chỉ ra 2 con đường cho ra 2 đáp số khác nhau (hoặc đáp số phụ thuộc hệ số góc $k$), ta lập tức kết luận giới hạn KHÔNG tồn tại!`,
      miniExampleLatex: tex`\lim_{(x,y)\to(0,0)} \frac{xy}{x^2+y^2}: \text{ đặt } y = kx \implies \lim_{x\to 0} \frac{kx^2}{(1+k^2)x^2} = \frac{k}{1+k^2} \text{ (phụ thuộc } k \implies \text{không tồn tại)}`,
      miniExampleNote: tex`Với $k = 0$ giới hạn ra $0$, với $k = 1$ giới hạn ra $\frac{1}{2} \neq 0$, vậy giới hạn kép không tồn tại.`,
      variants: [
        {
          title: 'Chọn họ đường thẳng y = kx khi tử và mẫu đồng bậc',
          latex: tex`\frac{a x y}{b x^2 + c y^2} \xrightarrow{y = kx} \frac{a k}{b + c k^2}`,
          note: tex`Khi các hạng tử dưới mẫu có cùng bậc (ví dụ $x^2$ và $y^2$) và tổng bậc của tử cũng bằng bậc mẫu ($x^1 y^1$ bậc 2), đặt $y = kx$ chắc chắn rút gọn sạch $x^2$.`
        },
        {
          title: 'Chọn họ đường cong y = k x^m khi mẫu lệch bậc (Cân bằng bậc)',
          latex: tex`\frac{x^m y}{x^{2m} + y^2} \xrightarrow{y = k x^m} \frac{k x^{2m}}{(1 + k^2)x^{2m}} = \frac{k}{1 + k^2}`,
          note: tex`Nếu mẫu là $x^4 + y^2$, đặt $y = kx$ vẫn ra $0$ (bẫy kinh điển!). Phải cân bằng bậc dưới mẫu $y^2 \sim x^4 \implies$ chọn $y = kx^2$ mới lộ ra kết quả phụ thuộc $k$.`
        },
        {
          title: 'Khi điểm giới hạn khác gốc tọa độ: (x, y) -> (x_0, y_0)',
          latex: tex`y - y_0 = k(x - x_0) \quad \text{hoặc} \quad y - y_0 = k(x - x_0)^m`,
          note: tex`Đường đi bắt buộc phải đi qua $(x_0, y_0)$! Nếu $(x,y) \to (1, 2)$ mà bạn đặt $y = kx$ thì sai hoàn toàn vì khi $x \to 1$, $y \to k \neq 2$; phải đặt $y - 2 = k(x - 1)$.`
        }
      ],
      patternRecognition: [
        tex`Phân thức dạng $\frac{0}{0}$ tại $(0,0)$ mà tổng số mũ trên tử BẰNG (hoặc cân bằng trọng số với) số mũ dưới mẫu.`,
        tex`Mẫu số là tổng các bình phương lệch bậc kiểu $x^4 + y^2$, $x^6 + y^2$ và tử số là tích trung bình nhân tương ứng $x^2 y$, $x^3 y$.`,
        tex`Đề bài yêu cầu trực tiếp: "Chứng minh giới hạn sau không tồn tại" hoặc "Xét sự tồn tại của giới hạn".`
      ],
      patternKeywords: [
        'gioi han khong ton tai',
        'chon duong di',
        'y = kx',
        'y = kx^2',
        'phu thuoc k',
        'can bang bac'
      ],
      examTips: [
        tex`Mẹo cân bằng bậc trong 3 giây: Nhìn mẫu số $x^a + y^b$, hãy đặt $x^a$ cùng bậc với $y^b$, tức chọn $y = k \cdot x^{a/b}$. Ví dụ mẫu $x^6 + y^2 \implies y = k x^{6/2} = k x^3$.`,
        tex`CẢNH BÁO SỐNG CÒN: Đi theo $y = kx$ mà ra hằng số (ví dụ đều ra $0$ với mọi $k$) thì CHƯA ĐƯỢC KẾT LUẬN giới hạn tồn tại bằng $0$! Vì mới thử đường thẳng, rất có thể đi theo đường cong $y = kx^2$ nó sẽ ra số khác $0$.`
      ],
      classicMistakes: [
        tex`Thử đường thẳng $y = kx$ cho $\lim_{(x,y)\to(0,0)} \frac{x^2 y}{x^4 + y^2}$ thấy ra $0$ với mọi $k$ rồi vội kết luận giới hạn bằng $0$ (sai hoàn toàn vì đi theo $y = x^2$ giới hạn ra $\frac{1}{2}$!).`,
        tex`Chọn đường đi không đi qua điểm giới hạn $(x_0, y_0)$, ví dụ khi $(x,y) \to (1, 0)$ lại đặt $y = kx$ thay vì $y = k(x - 1)$.`
      ],
      prerequisiteIds: [
        'pre-pow-basic-rules',
        'pre-alg-distribute-factor',
        'pre-arith-frac-common',
        'pre-lim-infinity-rules'
      ],
      relatedFormulaIds: [
        'tcc2-ch1-limit-squeeze-polar',
        'tcc2-ch1-continuity-parameter'
      ],
      workedExamples: [
        {
          id: 'tcc2-ch1-ex-nonexist-01',
          difficulty: 'de',
          title: 'Chứng minh giới hạn đồng bậc bậc hai không tồn tại bằng đường thẳng y = kx',
          problemStatement: 'Xét sự tồn tại của giới hạn hàm hai biến sau khi (x, y) tiến về (0, 0):',
          problemLatex: tex`L = \lim_{(x,y)\to(0,0)} \frac{2xy}{x^2 + 3y^2}`,
          goalSummary: 'Nhận diện phân thức đồng bậc 2 dạng 0/0, cho (x, y) tiến về (0, 0) dọc theo họ đường thẳng y = kx để chỉ ra giới hạn phụ thuộc hệ số góc k.',
          finalAnswerLatex: tex`\text{Giới hạn không tồn tại (vì dọc theo } y = kx \text{ giới hạn bằng } \frac{2k}{1 + 3k^2} \text{ phụ thuộc } k\text{)}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Kiểm tra dạng vô định 0/0 và so sánh bậc tử - mẫu',
              actionTag: 'So sánh bậc',
              latex: tex`\lim_{(x,y)\to(0,0)} \frac{\hlT{2 x^1 y^1}}{\hlT{x^2 + 3y^2}} \quad \left(\text{dạng } \frac{0}{0},\; \text{bậc tử } = 1+1 = 2 = \text{bậc mẫu}\right)`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Thay $(x,y) = (0,0)$ vào biểu thức ta gặp dạng vô định $\frac{0}{0}$. Quan sát bậc: tử số $2xy$ có tổng bậc $1 + 1 = 2$, mẫu số gồm $x^2$ (bậc 2) và $3y^2$ (bậc 2). Tử và mẫu đồng bậc 2 — đây là dấu hiệu kinh điển của giới hạn KHÔNG tồn tại!`,
              narrationText: 'Bước một, thay x bằng 0 và y bằng 0 ta thấy dạng vô định 0 chia 0. Tử số 2 x y có tổng bậc là 2, bằng đúng bậc 2 của mẫu số x bình cộng 3 y bình. Đây là dấu hiệu đặc trưng cho thấy giới hạn không tồn tại.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-lim-infinity-rules',
                  role: 'prerequisite',
                  whyUsed: 'Nhận diện dạng vô định 0/0 trước khi chọn phương pháp khử.',
                  mappings: [
                    { symbolLatex: tex`\frac{0}{0}`, expressionLatex: tex`\frac{2\cdot 0\cdot 0}{0^2 + 3\cdot 0^2}`, note: 'Dạng vô định tại gốc tọa độ' }
                  ]
                },
                {
                  formulaId: 'tcc2-ch1-limit-nonexistence-paths',
                  role: 'primary',
                  whyUsed: 'Phân thức đồng bậc giữa tử và mẫu gợi ý dùng họ đường thẳng qua gốc tọa độ.',
                  mappings: [
                    { symbolLatex: tex`f(x, y)`, expressionLatex: tex`\frac{2xy}{x^2 + 3y^2}`, note: 'Biểu thức đồng bậc 2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Bậc tử $\le$ bậc mẫu (ở đây $2 = 2$). Nếu bậc tử $>$ bậc mẫu (ví dụ bậc $3$ chia bậc $2$) thì thường giới hạn bằng $0$.`,
                whyThisStep: tex`So sánh bậc trước giúp bạn quyết định ngay nên chứng minh "không tồn tại" hay nên "kẹp về $0$".`,
                pitfallToAvoid: tex`Đừng áp dụng quy tắc L'Hôpital cho hàm hai biến — quy tắc L'Hôpital chỉ dành cho hàm một biến!`
              }
            },
            {
              stepIndex: 2,
              title: 'Chọn họ đường thẳng y = kx đi qua gốc tọa độ O(0, 0)',
              actionTag: 'Chọn đường đi y = kx',
              latex: tex`\text{Chọn đường đi } \Gamma_k:\; \hlM{y = kx} \quad (k \in \mathbb{R}); \quad \text{khi } x \to 0 \implies (x, kx) \to (0, 0)`,
              transitionLabel: 'Đặt đường đi y = kx qua (0, 0)',
              explanation: tex`Ta xét điểm $M(x, y)$ tiến về $O(0, 0)$ dọc theo đường thẳng $y = kx$ (với $k \in \mathbb{R}$ là hệ số góc tùy ý). Kiểm tra: khi $x = 0$ thì $y = k \cdot 0 = 0$, nên mọi đường thẳng trong họ này đều thực sự đi qua $(0, 0)$.`,
              narrationText: 'Bước hai, ta chọn họ đường thẳng y bằng k nhân x đi qua gốc tọa độ 0, 0 với k là tham số thực tùy ý. Khi x tiến về 0 thì điểm x, k x sẽ tiến về gốc tọa độ dọc theo đường thẳng này.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch1-limit-nonexistence-paths',
                  role: 'primary',
                  whyUsed: 'Chọn đường thẳng đồng bậc y = kx đi qua điểm giới hạn (0, 0).',
                  mappings: [
                    { symbolLatex: tex`\Gamma`, expressionLatex: tex`y = kx`, note: 'Họ đường thẳng qua gốc O' },
                    { symbolLatex: tex`(x_0, y_0)`, expressionLatex: tex`(0, 0)`, note: 'Điểm giới hạn' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$x$ và $y$ dưới mẫu đều mang mũ $2$ bình đẳng nhau.`,
                whyThisStep: tex`Thay $y = kx$ sẽ biến giới hạn 2 biến phức tạp về giới hạn 1 biến duy nhất theo $x$.`,
                pitfallToAvoid: tex`Luôn kiểm tra đường vừa chọn có đi qua điểm giới hạn hay không trước khi thế vào.`
              }
            },
            {
              stepIndex: 3,
              title: 'Thế y = kx vào biểu thức giới hạn',
              actionTag: 'Thế biến theo đường đi',
              latex: tex`L_k = \lim_{x \to 0} \frac{2x \cdot (\hlA{kx})}{x^2 + 3(\hlA{kx})^2}`,
              transitionLabel: 'Thay y bằng kx',
              explanation: tex`Ở mọi vị trí có chữ $y$ trong phân thức, ta thay bằng $(kx)$ và chuyển ký hiệu giới hạn từ $(x,y) \to (0,0)$ thành giới hạn một biến $x \to 0$.`,
              narrationText: 'Bước ba, thay toàn bộ biến y trong phân thức bằng k nhân x, đưa bài toán về giới hạn một biến khi x tiến về 0.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch1-limit-nonexistence-paths',
                  role: 'primary',
                  whyUsed: 'Thu hẹp hàm hai biến f(x, y) lên đường đi y = kx thành f(x, kx).',
                  mappings: [
                    { symbolLatex: tex`y`, expressionLatex: tex`kx`, note: 'Thế y theo x' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Biểu thức có $3y^2$, cần bọc ngoặc $(kx)^2$ cẩn thận.`,
                whyThisStep: tex`Bọc ngoặc $(kx)^2$ để đảm bảo bình phương cả hệ số $k$ lẫn biến $x$.`,
                pitfallToAvoid: tex`Rất nhiều bạn viết thiếu ngoặc thành $3kx^2$ thay vì $3k^2 x^2$ dẫn tới sai hệ số mẫu!`
              }
            },
            {
              stepIndex: 4,
              title: 'Khai triển tích và lũy thừa ở tử và mẫu',
              actionTag: 'Khai triển lũy thừa',
              latex: tex`L_k = \lim_{x \to 0} \frac{\hlR{2k x^2}}{x^2 + \hlR{3k^2 x^2}}`,
              transitionLabel: 'Tính x·(kx) và (kx)²',
              explanation: tex`Trên tử số: $2x \cdot (kx) = 2k x^2$. Dưới mẫu số: áp dụng quy tắc lũy thừa của một tích $(kx)^2 = k^2 x^2$, nhân với $3$ được $3k^2 x^2$.`,
              narrationText: 'Bước bốn, nhân đơn thức trên tử được 2 k x bình, và khai triển bình phương ở mẫu được x bình cộng 3 k bình nhân x bình.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: 'Áp dụng quy tắc nhân lũy thừa x·x = x^2 và lũy thừa của tích (kx)^2 = k^2 x^2.',
                  mappings: [
                    { symbolLatex: tex`(ab)^n`, expressionLatex: tex`(kx)^2 = k^2 x^2`, note: 'Bình phương từng thừa số' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cả tử và mọi số hạng dưới mẫu lúc này đều xuất hiện nhân tử $x^2$.`,
                whyThisStep: tex`Sự xuất hiện đồng loạt của $x^2$ chứng tỏ phép chọn đường đi $y = kx$ đã đánh trúng hồng tâm!`,
                pitfallToAvoid: tex`Nhớ $3(kx)^2 = 3k^2 x^2$ chứ không phải $(3kx)^2 = 9k^2 x^2$ (số $3$ nằm ngoài ngoặc).`
              }
            },
            {
              stepIndex: 5,
              title: 'Đặt nhân tử chung x² ở dưới mẫu số',
              actionTag: 'Đặt nhân tử chung',
              latex: tex`L_k = \lim_{x \to 0} \frac{2k x^2}{\hlR{x^2 (1 + 3k^2)}}`,
              transitionLabel: 'Đặt x² ra ngoài ở mẫu',
              explanation: tex`Ở dưới mẫu số $x^2 + 3k^2 x^2 = 1\cdot x^2 + 3k^2 \cdot x^2$, ta đặt $x^2$ làm nhân tử chung ra ngoài, bên trong ngoặc còn lại $(1 + 3k^2)$.`,
              narrationText: 'Bước năm, đặt x bình phương làm nhân tử chung ở dưới mẫu số, bên trong ngoặc còn lại 1 cộng 3 k bình phương.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Đặt thừa số chung x^2 từ tổng hai hạng tử x^2 + 3k^2 x^2.',
                  mappings: [
                    { symbolLatex: tex`ab + ac`, expressionLatex: tex`x^2 \cdot 1 + x^2 \cdot 3k^2 = x^2(1 + 3k^2)`, note: 'Tách x^2 ra ngoài' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hai số hạng dưới mẫu đều chứa $x^2$.`,
                whyThisStep: tex`Phải đưa mẫu về dạng tích mới được phép rút gọn $x^2$ với tử số.`,
                pitfallToAvoid: tex`Khi rút $x^2$ khỏi hạng tử đầu tiên $x^2$, trong ngoặc phải còn số $1$ (không phải số $0$!).`
              }
            },
            {
              stepIndex: 6,
              title: 'Triệt tiêu nhân tử x² khử hoàn toàn dạng vô định',
              actionTag: 'Rút gọn phân thức',
              latex: tex`L_k = \lim_{x \to 0} \frac{2k \cdot \hlC{x^2}}{\hlC{x^2} \cdot (1 + 3k^2)} = \lim_{x \to 0} \frac{2k}{1 + 3k^2} = \hlR{\frac{2k}{1 + 3k^2}}`,
              transitionLabel: 'Rút gọn x² ≠ 0 khi x → 0',
              explanation: tex`Khi xét giới hạn $x \to 0$ nghĩa là $x$ tiến sát $0$ nhưng $x \neq 0$, do đó $x^2 \neq 0$ và ta rút gọn sạch $x^2$ ở tử và mẫu. Biểu thức còn lại $\frac{2k}{1 + 3k^2}$ là hằng số không còn chứa $x$, nên giới hạn bằng chính $\frac{2k}{1 + 3k^2}$.`,
              narrationText: 'Bước sáu, vì x tiến về 0 nhưng khác 0 nên ta triệt tiêu x bình phương ở cả tử và mẫu, thu được kết quả giới hạn bằng 2 k chia cho 1 cộng 3 k bình phương.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Chia cả tử và mẫu của phân thức cho cùng thừa số khác không x^2.',
                  mappings: [
                    { symbolLatex: tex`\frac{A \cdot C}{B \cdot C}`, expressionLatex: tex`\frac{2k \cdot x^2}{(1+3k^2) \cdot x^2} = \frac{2k}{1+3k^2}`, note: 'Triệt tiêu nhân tử gây vô định' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cặp nhân tử $x^2$ giống hệt nhau ở tử và mẫu.`,
                whyThisStep: tex`Chính thừa số $x^2$ là thủ phạm gây ra dạng $\frac{0}{0}$; xóa nó đi là hết vô định.`,
                pitfallToAvoid: tex`Kiểm tra mẫu mới $1 + 3k^2$: vì $k^2 \ge 0$ nên $1 + 3k^2 \ge 1 > 0$ luôn khác $0$ với mọi $k \in \mathbb{R}$.`
              }
            },
            {
              stepIndex: 7,
              title: 'Chỉ ra hai giá trị k cho hai giới hạn khác nhau và kết luận',
              actionTag: 'Kết luận không tồn tại',
              latex: tex`\begin{cases} k = 0 \;(y = 0) \implies \hlR{L_0 = 0} \\ k = 1 \;(y = x) \implies \hlR{L_1 = \frac{2}{1 + 3} = \frac{1}{2}} \end{cases} \implies L_0 \neq L_1 \implies \hlR{\nexists L}`,
              transitionLabel: 'Thay k = 0 và k = 1 đối chứng',
              explanation: tex`Kết quả $\frac{2k}{1 + 3k^2}$ phụ thuộc vào hệ số góc $k$: cụ thể đi theo trục hoành $y = 0$ ($k = 0$) thì $L_0 = 0$, còn đi theo đường phân giác $y = x$ ($k = 1$) thì $L_1 = \frac{2 \cdot 1}{1 + 3 \cdot 1^2} = \frac{2}{4} = \frac{1}{2}$. Vì $0 \neq \frac{1}{2}$, giới hạn đã cho KHÔNG tồn tại.`,
              narrationText: 'Bước bảy, thay k bằng 0 ta được giới hạn bằng 0, thay k bằng 1 ta được giới hạn bằng 1 phần 2. Vì hai đường đi khác nhau cho ra hai giá trị giới hạn khác nhau nên giới hạn đã cho không tồn tại.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch1-limit-nonexistence-paths',
                  role: 'primary',
                  whyUsed: 'Hai đường đi qua (0, 0) dẫn tới hai giới hạn khác nhau L_0 ≠ L_1 nên giới hạn hàm hai biến không tồn tại.',
                  mappings: [
                    { symbolLatex: tex`L_1`, expressionLatex: tex`0 \text{ (ứng với } y = 0\text{)}`, note: 'Giới hạn dọc trục Ox' },
                    { symbolLatex: tex`L_2`, expressionLatex: tex`\frac{1}{2} \text{ (ứng với } y = x\text{)}`, note: 'Giới hạn dọc đường y = x' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Biểu thức sau rút gọn vẫn còn chứa tham số $k$.`,
                whyThisStep: tex`Chấm thi tự luận rất thích bạn lấy cụ thể 2 giá trị $k$ (như $k=0, k=1$) để chỉ rõ $L_1 \neq L_2$ thật thuyết phục.`,
                pitfallToAvoid: tex`Đừng chọn 2 giá trị $k$ vô tình làm bằng nhau (ví dụ $k = 1$ và $k = \frac{1}{3}$ có thể cho cùng giá trị), cứ chọn $k = 0$ và $k = 1$ là nhanh và khác nhau ngay!`
              }
            }
          ]
        },
        {
          id: 'tcc2-ch1-ex-nonexist-02',
          difficulty: 'trung-binh',
          title: 'Kỹ thuật cân bằng bậc chọn đường cong y = kx³ khi mẫu lệch bậc',
          problemStatement: 'Chứng minh giới hạn sau đây KHÔNG tồn tại:',
          problemLatex: tex`L = \lim_{(x,y)\to(0,0)} \frac{x^3 y}{x^6 + y^2}`,
          goalSummary: 'Cân bằng bậc giữa x^6 và y^2 ở mẫu số bằng cách chọn họ đường cong bậc ba y = kx^3 đi qua gốc tọa độ.',
          finalAnswerLatex: tex`\text{Không tồn tại giới hạn (vì dọc theo } y = kx^3 \text{ giới hạn bằng } \frac{k}{1 + k^2} \text{ phụ thuộc } k\text{)}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Phân tích sự lệch bậc giữa các số hạng ở mẫu số',
              actionTag: 'Phân tích độ lệch bậc',
              latex: tex`\lim_{(x,y)\to(0,0)} \frac{x^3 y}{\hlT{x^6} + \hlT{y^2}} \quad \left(\text{dạng } \frac{0}{0};\text{ mẫu có } x^6 \text{ bậc } 6 \text{ và } y^2 \text{ bậc } 2\right)`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Tại $(0,0)$ phân thức có dạng $\frac{0}{0}$. Nếu bạn thử đường thẳng $y = kx$, tử sẽ thành $kx^4$ chia mẫu $x^6 + k^2 x^2 \approx k^2 x^2$ và tiến về $0$ với mọi $k \neq 0$ (mắc bẫy!). Lý do là ở mẫu số, $x^6$ và $y^2$ bị lệch bậc!`,
              narrationText: 'Bước một, nhận diện dạng vô định 0 chia 0 với mẫu số gồm x mũ 6 và y mũ 2 bị lệch bậc nhau. Nếu chỉ thử đường thẳng y bằng k x sẽ bị mắc bẫy vì chưa cân bằng được hai số hạng dưới mẫu.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch1-limit-nonexistence-paths',
                  role: 'primary',
                  whyUsed: 'Nhận diện mẫu lệch bậc x^{2m} + y^2 để áp dụng biến thể chọn đường cong lũy thừa.',
                  mappings: [
                    { symbolLatex: tex`2m`, expressionLatex: tex`6 \implies m = 3`, note: 'Tỷ lệ bậc giữa x và y' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mẫu là $x^6 + y^2$, còn tử vừa khéo là căn bậc hai của từng anh nhân lại: $\sqrt{x^6}\cdot\sqrt{y^2} = x^3 y$.`,
                whyThisStep: tex`Mỗi khi thấy dạng $\frac{x^m y^n}{x^{2m} + y^{2n}}$, chắc chắn 100% giới hạn KHÔNG tồn tại!`,
                pitfallToAvoid: tex`Tuyệt đối không kết luận giới hạn bằng $0$ chỉ vì thử đường thẳng $y = kx$ thấy ra $0$.`
              }
            },
            {
              stepIndex: 2,
              title: 'Cân bằng bậc để tìm phương trình đường cong y = kx³',
              actionTag: 'Chọn đường cong y = kx³',
              latex: tex`\text{Cân bằng mẫu: } y^2 \sim x^6 \implies \hlM{y = kx^3} \quad (k \in \mathbb{R})`,
              transitionLabel: 'Đặt y² cùng bậc x⁶ → chọn y = kx³',
              explanation: tex`Để hai số hạng dưới mẫu có cùng số mũ của $x$, ta muốn $y^2$ có bậc $x^6$, suy ra chọn họ đường cong bậc ba $y = kx^3$ ($k \in \mathbb{R}$). Khi $x \to 0$ thì $y = kx^3 \to 0$, nên đường cong này đi đúng qua gốc tọa độ $(0, 0)$.`,
              narrationText: 'Bước hai, để cân bằng bậc ở mẫu cho y bình phương cùng bậc với x mũ 6, ta chọn họ đường cong y bằng k nhân x mũ 3 đi qua gốc tọa độ.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch1-limit-nonexistence-paths',
                  role: 'primary',
                  whyUsed: 'Chọn đường cong y = k x^m với m = 6/2 = 3.',
                  mappings: [
                    { symbolLatex: tex`y = k x^m`, expressionLatex: tex`y = k x^3`, note: 'Họ đường cong bậc ba qua (0,0)' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Muốn $y^2$ biến thành bội của $x^6$ thì lấy căn: $y$ phải tỉ lệ với $x^{6/2} = x^3$.`,
                whyThisStep: tex`Chỉ khi cả tử và hai số hạng dưới mẫu đều biến thành $x^6$ thì $x^6$ mới triệt tiêu sạch sẽ.`,
                pitfallToAvoid: tex`Nhớ gắn thêm tham số $k$ phía trước ($y = kx^3$) để thử được vô số đường cong một lúc.`
              }
            },
            {
              stepIndex: 3,
              title: 'Thay y = kx³ vào biểu thức dưới dấu giới hạn',
              actionTag: 'Thế y = kx³',
              latex: tex`L_k = \lim_{x \to 0} \frac{x^3 \cdot (\hlA{kx^3})}{x^6 + (\hlA{kx^3})^2}`,
              transitionLabel: 'Thế y bằng kx³ khi x → 0',
              explanation: tex`Thay $y = kx^3$ vào cả tử số và mẫu số, chuyển giới hạn hai biến thành giới hạn một biến khi $x \to 0$.`,
              narrationText: 'Bước ba, thay y bằng k nhân x mũ 3 vào cả tử và mẫu, đưa về giới hạn một biến theo x khi x tiến về 0.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch1-limit-nonexistence-paths',
                  role: 'primary',
                  whyUsed: 'Xét giới hạn dọc theo đường cong y = kx^3.',
                  mappings: [
                    { symbolLatex: tex`y`, expressionLatex: tex`kx^3`, note: 'Biểu thức thế theo x' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Chỗ $y^2$ ở mẫu trở thành $(kx^3)^2$.`,
                whyThisStep: tex`Biến toàn bộ biểu thức về lũy thừa của duy nhất biến $x$.`,
                pitfallToAvoid: tex`Đừng quên đóng mở ngoặc quanh $(kx^3)^2$.`
              }
            },
            {
              stepIndex: 4,
              title: 'Áp dụng quy tắc nhân lũy thừa và lũy thừa của lũy thừa',
              actionTag: 'Thu gọn số mũ',
              latex: tex`L_k = \lim_{x \to 0} \frac{\hlR{k x^6}}{x^6 + \hlR{k^2 x^6}}`,
              transitionLabel: 'x³·x³ = x⁶ và (kx³)² = k²x⁶',
              explanation: tex`Ở tử số: $x^3 \cdot (kx^3) = k x^{3+3} = k x^6$. Ở mẫu số: $(kx^3)^2 = k^2 \cdot (x^3)^2 = k^2 x^{3 \cdot 2} = k^2 x^6$. Đúng như tính toán, mọi hạng tử đều mang mũ $6$!`,
              narrationText: 'Bước bốn, trên tử ta có x mũ 3 nhân x mũ 3 thành x mũ 6, dưới mẫu k x mũ 3 tất cả bình phương thành k bình nhân x mũ 6.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: 'Dùng quy tắc a^m · a^n = a^{m+n} và (a^m)^n = a^{m·n}.',
                  mappings: [
                    { symbolLatex: tex`x^3 \cdot x^3`, expressionLatex: tex`x^{3+3} = x^6`, note: 'Cộng hai số mũ' },
                    { symbolLatex: tex`(x^3)^2`, expressionLatex: tex`x^{3\cdot 2} = x^6`, note: 'Nhân hai số mũ' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$(x^3)^2$ nhân số mũ ra $x^6$ chứ không phải cộng số mũ ra $x^5$!`,
                whyThisStep: tex`Đưa tử và mẫu về cùng nhân tử $x^6$.`,
                pitfallToAvoid: tex`Lỗi kinh điển của người mất gốc: nhầm $(x^3)^2 = x^{3+2} = x^5$ hoặc $x^{3^2} = x^9$. Nhớ $(a^m)^n = a^{m \cdot n}$!`
              }
            },
            {
              stepIndex: 5,
              title: 'Đặt nhân tử chung x⁶ ở dưới mẫu số',
              actionTag: 'Đặt nhân tử chung',
              latex: tex`L_k = \lim_{x \to 0} \frac{k x^6}{\hlR{x^6 (1 + k^2)}}`,
              transitionLabel: 'Đặt x⁶ làm nhân tử chung ở mẫu',
              explanation: tex`Tách $x^6$ ra khỏi tổng $x^6 + k^2 x^6$ ở dưới mẫu, ta thu được tích $x^6(1 + k^2)$.`,
              narrationText: 'Bước năm, đặt x mũ 6 làm nhân tử chung ở dưới mẫu số, trong ngoặc còn 1 cộng k bình phương.',
              durationMs: 3600,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Đặt nhân tử chung x^6 ra ngoài ngoặc.',
                  mappings: [
                    { symbolLatex: tex`ab + ac`, expressionLatex: tex`x^6(1 + k^2)`, note: 'a = x^6, b = 1, c = k^2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cả hai hạng tử dưới mẫu đều có $x^6$.`,
                whyThisStep: tex`Tạo dạng tích để rút gọn với $x^6$ trên tử.`,
                pitfallToAvoid: tex`Nhớ giữ lại số $1$ khi rút $x^6$ ra khỏi chính nó.`
              }
            },
            {
              stepIndex: 6,
              title: 'Triệt tiêu x⁶ và tính giới hạn hằng số theo k',
              actionTag: 'Rút gọn x⁶',
              latex: tex`L_k = \lim_{x \to 0} \frac{k \cdot \hlC{x^6}}{\hlC{x^6} \cdot (1 + k^2)} = \hlR{\frac{k}{1 + k^2}}`,
              transitionLabel: 'Triệt tiêu x⁶ ≠ 0',
              explanation: tex`Vì $x \to 0$ nên $x \neq 0 \implies x^6 \neq 0$, triệt tiêu $x^6$ ở tử và mẫu ta còn lại hằng số $\frac{k}{1 + k^2}$.`,
              narrationText: 'Bước sáu, rút gọn x mũ 6 khác 0 ở cả tử và mẫu, giới hạn thu được bằng k chia cho 1 cộng k bình phương.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Rút gọn phân thức cho nhân tử chung x^6 ≠ 0.',
                  mappings: [
                    { symbolLatex: tex`C`, expressionLatex: tex`x^6`, note: 'Nhân tử bị triệt tiêu' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Biến $x$ đã biến mất hoàn toàn sau khi gạch chéo $x^6$.`,
                whyThisStep: tex`Giới hạn của một hằng số (không phụ thuộc $x$) bằng chính hằng số đó.`,
                pitfallToAvoid: tex`Đừng thay $k = 0$ từ đầu trước khi rút gọn; để công thức tổng quát theo $k$ giúp chọn 2 đường đi cực dễ ở bước cuối.`
              }
            },
            {
              stepIndex: 7,
              title: 'Chọn hai giá trị k = 0 và k = 1 để kết luận giới hạn không tồn tại',
              actionTag: 'Đối chứng hai đường cong',
              latex: tex`\begin{cases} k = 0 \;(y = 0) \implies \hlR{L_0 = 0} \\ k = 1 \;(y = x^3) \implies \hlR{L_1 = \frac{1}{2}} \end{cases} \implies 0 \neq \frac{1}{2} \implies \hlR{\nexists \lim_{(x,y)\to(0,0)} \frac{x^3 y}{x^6 + y^2}}`,
              transitionLabel: 'So sánh L₀ ≠ L₁ và kết luận',
              explanation: tex`Khi chọn $k = 0$ (đi dọc trục $Ox: y = 0$), giới hạn bằng $0$. Khi chọn $k = 1$ (đi dọc đường cong $y = x^3$), giới hạn bằng $\frac{1}{1 + 1^2} = \frac{1}{2}$. Vì $0 \neq \frac{1}{2}$ nên giới hạn đã cho không tồn tại.`,
              narrationText: 'Bước bảy, với k bằng 0 tức đi theo đường y bằng 0 thì giới hạn bằng 0; với k bằng 1 tức đi theo đường cong y bằng x mũ 3 thì giới hạn bằng 1 phần 2. Hai kết quả khác nhau nên giới hạn đã cho không tồn tại.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch1-limit-nonexistence-paths',
                  role: 'primary',
                  whyUsed: 'Kết luận không tồn tại giới hạn do tồn tại hai đường đi cho hai giới hạn khác nhau.',
                  mappings: [
                    { symbolLatex: tex`\Gamma_1`, expressionLatex: tex`y = 0 \implies L_0 = 0`, note: 'Đường thứ nhất' },
                    { symbolLatex: tex`\Gamma_2`, expressionLatex: tex`y = x^3 \implies L_1 = \frac{1}{2}`, note: 'Đường thứ hai' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$L_k = \frac{k}{1 + k^2}$ thay đổi khi $k$ thay đổi.`,
                whyThisStep: tex`Khẳng định rõ $0 \neq \frac{1}{2}$ là bằng chứng không thể chối cãi để kết thúc bài chứng minh.`,
                pitfallToAvoid: tex`Nhớ ghi rõ câu kết luận cuối cùng: "Vậy giới hạn đã cho không tồn tại".`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc2-ch1-q-nonexist-01',
          question: tex`Để chứng minh giới hạn $\lim_{(x,y)\to(0,0)} \frac{x^2 y}{x^4 + y^2}$ KHÔNG tồn tại, ta nên chọn họ đường cong nào dưới đây đi qua $(0,0)$?`,
          options: [
            tex`$y = kx$`,
            tex`$y = kx^2$`,
            tex`$y = kx^4$`,
            tex`$y = k\sqrt{x}$`
          ],
          correctIndex: 1,
          explanation: tex`Dưới mẫu có $x^4$ và $y^2$. Cân bằng bậc $y^2 \sim x^4 \implies$ chọn $y = kx^2$. Khi đó $\frac{x^2(kx^2)}{x^4 + k^2 x^4} = \frac{k}{1 + k^2}$ phụ thuộc vào $k$.`
        },
        {
          id: 'tcc2-ch1-q-nonexist-02',
          question: tex`Khi xét giới hạn $\lim_{(x,y)\to(0,0)} f(x,y)$, nếu đi dọc theo MỌI đường thẳng $y = kx$ (và cả trục $Oy: x = 0$) đều thu được cùng kết quả bằng $0$, ta kết luận được điều gì?`,
          options: [
            tex`Giới hạn chắc chắn tồn tại và bằng $0$`,
            tex`Giới hạn chắc chắn không tồn tại`,
            tex`Chưa đủ cơ sở kết luận giới hạn tồn tại; nếu tồn tại thì nó chỉ có thể bằng $0$`,
            tex`Hàm số liên tục tại $(0,0)$`
          ],
          correctIndex: 2,
          explanation: tex`Mới thử các đường thẳng chưa bao quát hết các đường cong (như $y = kx^2, y = kx^3$). Do đó chưa thể kết luận giới hạn tồn tại, chỉ biết rằng nếu nó tồn tại thì giá trị bắt buộc phải là $0$.`
        }
      ]
    },

    // =========================================================================
    // 3. TÍNH GIỚI HẠN BẰNG ĐỊNH LÝ KẸP & TỌA ĐỘ CỰC
    // =========================================================================
    {
      id: 'tcc2-ch1-limit-squeeze-polar',
      kind: 'main',
      courseId: 'tcc2',
      chapterId: 'tcc2-ch1-multivariable-limits',
      order: 3,
      title: 'Chứng minh tồn tại và tính giới hạn bằng Định lý Kẹp và Tọa độ cực',
      shortTitle: 'Định lý Kẹp & Tọa độ cực',
      universityTopic: 'Giải tích nhiều biến — Định lý Kẹp & Đổi biến tọa độ cực',
      level: 'trung-binh',
      formulaLatex: tex`0 \le \left|f(x, y) - L\right| \le g(x, y) \xrightarrow{(x,y)\to(x_0,y_0)} 0 \implies \lim_{(x,y)\to(x_0,y_0)} f(x,y) = L`,
      conditionsLatex: tex`\text{Tọa độ cực quanh } (0,0):\; x = r\cos\varphi,\; y = r\sin\varphi \implies x^2 + y^2 = r^2,\; \left|f(r\cos\varphi, r\sin\varphi) - L\right| \le h(r) \xrightarrow{r \to 0^+} 0`,
      plainLanguage: tex`Chứng minh giới hạn tồn tại khó hơn chứng minh không tồn tại, vì bạn phải kiểm soát VÔ SỐ hướng đi cùng một lúc! Hai vũ khí mạnh nhất là: (1) Định lý Kẹp: kẹp khoảng cách $|f(x,y) - L|$ giữa số $0$ và một hàm $g(x,y)$ dễ thương tiến về $0$; (2) Tọa độ cực: đặt $x = r\cos\varphi, y = r\sin\varphi$ để gom khoảng cách đến gốc vào bán kính $r \to 0^+$, rồi đánh giá $|\cos\varphi| \le 1, |\sin\varphi| \le 1$ triệt tiêu hoàn toàn góc $\varphi$!`,
      miniExampleLatex: tex`\left|\frac{x^3}{x^2+y^2}\right| = \frac{r^3 |\cos^3\varphi|}{r^2} = r|\cos^3\varphi| \le r \xrightarrow{r\to 0^+} 0 \implies \lim_{(x,y)\to(0,0)} \frac{x^3}{x^2+y^2} = 0`,
      miniExampleNote: tex`Bậc tử (bậc 3) lớn hơn bậc mẫu $x^2 + y^2$ (bậc 2) nên dư ra $r^1 \to 0$, kẹp gọn về $0$ bất chấp mọi góc $\varphi$.`,
      variants: [
        {
          title: 'Bộ 4 bất đẳng thức đánh giá vàng cho mẫu x² + y²',
          latex: tex`\frac{x^2}{x^2+y^2} \le 1, \quad \frac{y^2}{x^2+y^2} \le 1, \quad \frac{|x|}{\sqrt{x^2+y^2}} \le 1, \quad \frac{2|xy|}{x^2+y^2} \le 1`,
          note: tex`Xuất phát từ $y^2 \ge 0 \implies x^2 \le x^2 + y^2$ và bất đẳng thức Cauchy $(|x| - |y|)^2 \ge 0 \implies 2|xy| \le x^2 + y^2$.`
        },
        {
          title: 'Đánh giá kẹp với hàm lượng giác sin u',
          latex: tex`|\sin u| \le 1 \quad (\forall u \in \mathbb{R}) \qquad \text{và} \qquad |\sin u| \le |u| \quad (\forall u \in \mathbb{R})`,
          note: tex`Khi cần hạ bậc hoặc gom tử số tiến về $0$, bất đẳng thức $|\sin(xy)| \le |xy|$ giúp tăng bậc của tử lên rất mạnh!`
        },
        {
          title: 'Đổi biến một ẩn phụ u = g(x, y) cho biểu thức đối xứng',
          latex: tex`\lim_{(x,y)\to(0,0)} \frac{\sin(x^2+y^2)}{x^2+y^2} = \lim_{u \to 0^+} \frac{\sin u}{u} = 1 \quad (u = x^2 + y^2)`,
          note: tex`Khi cả tử và mẫu chỉ phụ thuộc duy nhất vào một cụm $u = x^2 + y^2$ (hoặc $u = xy \to 0$), đặt ẩn phụ $u$ đưa ngay về giới hạn VCB hàm 1 biến.`
        }
      ],
      patternRecognition: [
        tex`Mẫu số có dạng tổng bình phương $x^2 + y^2$ (hoặc $(x^2+y^2)^\alpha$), còn bậc tổng cộng của tử số LỚN HƠN bậc của mẫu số (ví dụ tử bậc $3$, mẫu bậc $2$).`,
        tex`Biểu thức chứa tích của một đại lượng tiến về $0$ với một đại lượng bị chặn (như $\sin\frac{1}{x^2+y^2}$, $\frac{x^2}{x^2+y^2}$).`,
        tex`Khi thử đường thẳng $y = kx$ và đường cong đều thấy ra $0$, nghi ngờ giới hạn tồn tại bằng $0$ và cần chứng minh chặt chẽ.`
      ],
      patternKeywords: [
        'dinh ly kep',
        'nguyen ly kep',
        'toa do cuc',
        'r cos phi',
        'x^2 + y^2',
        'chung minh gioi han ton tai'
      ],
      examTips: [
        tex`Quy tắc vàng khi dùng tọa độ cực: Sau khi thay $x = r\cos\varphi, y = r\sin\varphi$, bạn BẮT BUỘC phải đánh giá $|f(r\cos\varphi, r\sin\varphi) - L| \le h(r)$ sao cho $h(r)$ KHÔNG CÒN CHỨA $\varphi$ và $h(r) \to 0$!`,
        tex`Tại sao phải làm mất $\varphi$? Vì nếu mẫu sau khi đổi cực có dạng $\cos^2\varphi + r\sin^2\varphi$, với mỗi $\varphi$ cố định cho $r \to 0$ thì ra $0$, nhưng nếu góc $\varphi$ xoắn dần về $\frac{\pi}{2}$ cùng lúc $r \to 0$ thì mẫu có thể nhỏ cực nhanh làm giới hạn không bằng $0$!`
      ],
      classicMistakes: [
        tex`Đổi sang tọa độ cực xong cho $r \to 0$ trực tiếp khi dưới mẫu vẫn còn biểu thức lượng giác có thể bằng $0$ tại một góc $\varphi_0$ nào đó (ví dụ mẫu là $\cos\varphi$: tại $\varphi = \frac{\pi}{2}$ mẫu bằng $0$ nên không bị chặn đều!).`,
        tex`Đánh giá sai chiều phân số: viết $\frac{1}{x^2 + y^2} \le \frac{1}{x^2}$ để kẹp về $0$, nhưng khi $x \to 0$ thì $\frac{1}{x^2} \to +\infty$ chứ không tiến về $0$!`
      ],
      prerequisiteIds: [
        'pre-alg-abs-value',
        'pre-trig-fundamental',
        'pre-pow-basic-rules',
        'pre-eq-linear-ineq',
        'pre-lim-infinitesimals-basic'
      ],
      relatedFormulaIds: [
        'tcc2-ch1-limit-nonexistence-paths',
        'tcc2-ch1-continuity-parameter',
        'tcc2-ch4-double-integral-jacobian-polar'
      ],
      workedExamples: [
        {
          id: 'tcc2-ch1-ex-polar-01',
          difficulty: 'de',
          title: 'Tính giới hạn hàm hai biến bằng phương pháp tọa độ cực kết hợp kẹp',
          problemStatement: 'Tính giới hạn của hàm hai biến sau đây:',
          problemLatex: tex`L = \lim_{(x,y)\to(0,0)} \frac{3x^2 y}{x^2 + y^2}`,
          goalSummary: 'Đổi sang tọa độ cực x = r cos φ, y = r sin φ để rút gọn mẫu x² + y² = r², sau đó đánh giá chặn trên trị tuyệt đối bằng 3r → 0.',
          finalAnswerLatex: tex`L = 0`,
          steps: [
            {
              stepIndex: 1,
              title: 'So sánh bậc tử - mẫu và dự đoán giới hạn L = 0',
              actionTag: 'So sánh bậc & Dự đoán',
              latex: tex`\lim_{(x,y)\to(0,0)} \frac{\hlT{3 x^2 y^1}}{\hlT{x^2 + y^2}} \quad \left(\text{bậc tử } = 2 + 1 = 3 > \text{bậc mẫu } = 2 \implies \text{dự đoán } L = 0\right)`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Tại $(0,0)$ phân thức có dạng $\frac{0}{0}$. Tử số $3x^2 y$ có tổng bậc là $2 + 1 = 3$, lớn hơn bậc $2$ của mẫu số $x^2 + y^2$. Tử tiến về $0$ nhanh hơn mẫu nên ta dự đoán giới hạn tồn tại và bằng $0$, đồng thời mẫu $x^2 + y^2$ là đối tượng hoàn hảo để đổi sang tọa độ cực!`,
              narrationText: 'Bước một, nhận thấy tử số 3 x bình nhân y có tổng bậc là 3, lớn hơn bậc 2 của mẫu số x bình cộng y bình. Ta dự đoán giới hạn bằng 0 và dùng tọa độ cực vì mẫu có cụm x bình cộng y bình.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch1-limit-squeeze-polar',
                  role: 'primary',
                  whyUsed: 'Mẫu dạng x^2 + y^2 với bậc tử > bậc mẫu là dấu hiệu chuẩn để đổi tọa độ cực và kẹp về 0.',
                  mappings: [
                    { symbolLatex: tex`f(x, y)`, expressionLatex: tex`\frac{3x^2 y}{x^2 + y^2}`, note: 'Hàm cần tính giới hạn' },
                    { symbolLatex: tex`L`, expressionLatex: tex`0`, note: 'Giá trị giới hạn dự đoán' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mẫu là $x^2 + y^2$ và tổng mũ ở tử là $3 > 2$.`,
                whyThisStep: tex`Trong tọa độ cực, $x^2 + y^2$ biến ngay thành một đơn thức duy nhất $r^2$ nên rút gọn cực kỳ sướng!`,
                pitfallToAvoid: tex`Đừng mất thời gian chọn $y = kx$ để chứng minh không tồn tại, vì bài này mọi đường đi đều ra $0$ thật!`
              }
            },
            {
              stepIndex: 2,
              title: 'Đặt phép đổi biến sang hệ tọa độ cực quanh gốc O(0, 0)',
              actionTag: 'Đổi sang tọa độ cực',
              latex: tex`\begin{cases} \hlM{x = r\cos\varphi} \\ \hlM{y = r\sin\varphi} \end{cases} \quad (r > 0,\; \varphi \in [0, 2\pi)); \qquad (x,y) \to (0,0) \iff \hlR{r \to 0^+}`,
              transitionLabel: 'Đặt x = r cos φ, y = r sin φ',
              explanation: tex`Đặt $x = r\cos\varphi$ và $y = r\sin\varphi$ với bán kính cực $r = \sqrt{x^2 + y^2} > 0$. Điểm $(x,y) \neq (0,0)$ tiến về gốc tọa độ $(0,0)$ khi và chỉ khi khoảng cách $r$ tiến về $0^+$.`,
              narrationText: 'Bước hai, đặt x bằng r nhân cos phi và y bằng r nhân sin phi với r lớn hơn 0. Khi điểm x, y tiến về gốc tọa độ 0, 0 thì bán kính r tiến về 0 cộng.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch1-limit-squeeze-polar',
                  role: 'primary',
                  whyUsed: 'Chuyển hệ tọa độ Đề-các (x, y) sang tọa độ cực (r, φ).',
                  mappings: [
                    { symbolLatex: tex`r`, expressionLatex: tex`\sqrt{x^2 + y^2}`, note: 'Khoảng cách từ M(x,y) tới gốc O' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Điểm giới hạn là gốc tọa độ $(0, 0)$.`,
                whyThisStep: tex`Tách biệt "khoảng cách tiến về $0$" (biến $r$) và "hướng tiến về tâm" (góc $\varphi$).`,
                pitfallToAvoid: tex`Với $(x,y) \neq (0,0)$ thì $r > 0$ nghiêm ngặt, nhờ đó lát nữa ta chia cho $r^2$ hoàn toàn hợp lệ.`
              }
            },
            {
              stepIndex: 3,
              title: 'Thay tọa độ cực vào giá trị tuyệt đối của biểu thức',
              actionTag: 'Lấy trị tuyệt đối & Thế biến',
              latex: tex`0 \le \left|\frac{3x^2 y}{x^2 + y^2} - 0\right| = \left|\frac{3(\hlA{r\cos\varphi})^2 (\hlA{r\sin\varphi})}{(\hlA{r\cos\varphi})^2 + (\hlA{r\sin\varphi})^2}\right|`,
              transitionLabel: 'Thế x, y vào |f(x, y) - 0|',
              explanation: tex`Để dùng Định lý Kẹp với $L = 0$, ta xét khoảng cách $|f(x,y) - 0| \ge 0$ và thay $x = r\cos\varphi$, $y = r\sin\varphi$ vào cả tử và mẫu.`,
              narrationText: 'Bước ba, xét giá trị tuyệt đối của biểu thức hàm số và thay x bằng r cos phi, y bằng r sin phi vào tử và mẫu.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-abs-value',
                  role: 'prerequisite',
                  whyUsed: 'Giá trị tuyệt đối của mọi biểu thức thực luôn không âm: |A| >= 0.',
                  mappings: [
                    { symbolLatex: tex`|A| \ge 0`, expressionLatex: tex`\left|\frac{3x^2 y}{x^2 + y^2}\right| \ge 0`, note: 'Tạo cận dưới bằng 0 cho Định lý Kẹp' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Biểu thức $y = r\sin\varphi$ có thể âm hoặc dương tùy góc $\varphi$.`,
                whyThisStep: tex`Đóng dấu giá trị tuyệt đối $|\dots|$ giúp chặn dưới ngay bằng $0$, không phải lo xét dấu âm dương của $\sin\varphi$ nữa!`,
                pitfallToAvoid: tex`Quên dấu giá trị tuyệt đối mà viết thẳng $0 \le \frac{3x^2 y}{x^2 + y^2}$ là SAI vì khi $y < 0$ phân thức mang dấu âm!`
              }
            },
            {
              stepIndex: 4,
              title: 'Khai triển lũy thừa trên tử và đặt r² làm nhân tử chung dưới mẫu',
              actionTag: 'Khai triển & Đặt nhân tử r²',
              latex: tex`\left|\frac{3x^2 y}{x^2 + y^2}\right| = \frac{\hlR{3 r^3 \cos^2\varphi |\sin\varphi|}}{\hlR{r^2 (\cos^2\varphi + \sin^2\varphi)}}`,
              transitionLabel: 'Gom r³ ở tử và r² ở mẫu',
              explanation: tex`Do $r > 0$ và $\cos^2\varphi \ge 0$, khi phá trị tuyệt đối trên tử ta có $|3 r^2 \cos^2\varphi \cdot r\sin\varphi| = 3 r^3 \cos^2\varphi |\sin\varphi|$. Ở mẫu số: $r^2\cos^2\varphi + r^2\sin^2\varphi = r^2(\cos^2\varphi + \sin^2\varphi) > 0$.`,
              narrationText: 'Bước bốn, khai triển trên tử được 3 r mũ 3 nhân cos bình phi nhân trị tuyệt đối của sin phi, và đặt r bình làm nhân tử chung ở dưới mẫu.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: 'Tính (r cos φ)^2 · r = r^3 cos^2 φ.',
                  mappings: [
                    { symbolLatex: tex`r^2 \cdot r`, expressionLatex: tex`r^3`, note: 'Nhân hai lũy thừa cùng cơ số r' }
                  ]
                },
                {
                  formulaId: 'pre-alg-abs-value',
                  role: 'prerequisite',
                  whyUsed: 'Trị tuyệt đối của một tích bằng tích các trị tuyệt đối: |AB| = |A|·|B|.',
                  mappings: [
                    { symbolLatex: tex`|3r^3 \cos^2\varphi \sin\varphi|`, expressionLatex: tex`3r^3 \cos^2\varphi |\sin\varphi|`, note: '3r^3 cos^2 φ đã không âm' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cụm vàng $\cos^2\varphi + \sin^2\varphi$ đã lộ diện ở dưới mẫu!`,
                whyThisStep: tex`Tách rời phần bán kính $r$ và phần góc lượng giác $\varphi$.`,
                pitfallToAvoid: tex`Phải giữ dấu trị tuyệt đối quanh $|\sin\varphi|$ vì $\sin\varphi$ có thể âm khi $\varphi \in (\pi, 2\pi)$.`
              }
            },
            {
              stepIndex: 5,
              title: 'Áp dụng cos²φ + sin²φ = 1 và rút gọn lũy thừa của r',
              actionTag: 'Rút gọn lượng giác & r²',
              latex: tex`\left|\frac{3x^2 y}{x^2 + y^2}\right| = \frac{3 r^{\hlC{3}\to 1} \cos^2\varphi |\sin\varphi|}{\hlC{r^2} \cdot \hlA{1}} = \hlR{3r \cos^2\varphi |\sin\varphi|}`,
              transitionLabel: 'Thay cos²φ + sin²φ = 1 và chia r³/r² = r',
              explanation: tex`Theo hệ thức lượng giác cơ bản, $\cos^2\varphi + \sin^2\varphi = 1$ với mọi góc $\varphi$. Đồng thời rút gọn $\frac{r^3}{r^2} = r^{3-2} = r$, toàn bộ phân thức thu gọn chỉ còn tích $3r \cos^2\varphi |\sin\varphi|$.`,
              narrationText: 'Bước năm, thay cos bình phi cộng sin bình phi bằng 1 và rút gọn r mũ 3 chia r bình phương còn r, ta thu được 3 r nhân cos bình phi nhân trị tuyệt đối sin phi.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-fundamental',
                  role: 'prerequisite',
                  whyUsed: 'Hằng đẳng thức lượng giác cơ bản sin^2 φ + cos^2 φ = 1.',
                  mappings: [
                    { symbolLatex: tex`\sin^2 x + \cos^2 x`, expressionLatex: tex`\sin^2\varphi + \cos^2\varphi = 1`, note: 'Triệt tiêu hoàn toàn góc φ ở mẫu' }
                  ]
                },
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: 'Chia hai lũy thừa cùng cơ số r^3 / r^2 = r^{3-2} = r.',
                  mappings: [
                    { symbolLatex: tex`\frac{a^m}{a^n}`, expressionLatex: tex`\frac{r^3}{r^2} = r`, note: 'Còn dư r mũ 1 trên tử' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mẫu số đã biến thành số $1$, không còn lo mẫu tiến về $0$ theo góc $\varphi$ nào nữa!`,
                whyThisStep: tex`Phần dư $r^1$ chính là chênh lệch giữa bậc tử ($3$) và bậc mẫu ($2$).`,
                pitfallToAvoid: tex`Chưa dừng ở đây vội, cần thêm 1 bước đánh giá mất hẳn $\varphi$ để bài làm chặt chẽ 10/10 điểm.`
              }
            },
            {
              stepIndex: 6,
              title: 'Đánh giá chặn trên cos²φ ≤ 1 và |sin φ| ≤ 1 để khử góc φ',
              actionTag: 'Đánh giá chặn trên',
              latex: tex`0 \le \left|\frac{3x^2 y}{x^2 + y^2}\right| = 3r \underbrace{\cos^2\varphi}_{\le 1} \underbrace{|\sin\varphi|}_{\le 1} \le \hlR{3r}`,
              transitionLabel: 'Dùng cos²φ ≤ 1, |sin φ| ≤ 1',
              explanation: tex`Vì với mọi góc $\varphi \in [0, 2\pi)$ ta luôn có $0 \le \cos^2\varphi \le 1$ và $0 \le |\sin\varphi| \le 1$, nhân với số dương $3r > 0$ suy ra $0 \le \left|\frac{3x^2 y}{x^2 + y^2}\right| \le 3r = 3\sqrt{x^2 + y^2}$.`,
              narrationText: 'Bước sáu, vì cos bình phi và trị tuyệt đối sin phi luôn nhỏ hơn hoặc bằng 1 với mọi góc phi, nên toàn bộ biểu thức bị kẹp giữa 0 và 3 r.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch1-limit-squeeze-polar',
                  role: 'primary',
                  whyUsed: 'Thiết lập hàm chặn trên h(r) = 3r hoàn toàn không phụ thuộc vào góc φ.',
                  mappings: [
                    { symbolLatex: tex`h(r)`, expressionLatex: tex`3r`, note: 'Hàm chặn trên độc lập với φ' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Các thừa số $\cos\varphi, \sin\varphi$ luôn bị nhốt trong đoạn $[-1, 1]$.`,
                whyThisStep: tex`Loại bỏ hoàn toàn biến góc $\varphi$, đưa cận trên về hàm $3r$ chỉ phụ thuộc khoảng cách tới gốc.`,
                pitfallToAvoid: tex`Chỉ được nhân bất đẳng thức $A \le 1$ với đại lượng KHÔNG ÂM ($3r > 0$) để giữ nguyên chiều $\le$.`
              }
            },
            {
              stepIndex: 7,
              title: 'Áp dụng Định lý Kẹp khi r → 0⁺ để kết luận giới hạn',
              actionTag: 'Áp dụng Định lý Kẹp',
              latex: tex`\lim_{r \to 0^+} \hlT{3r} = 0 \implies \lim_{(x,y)\to(0,0)} \left|\frac{3x^2 y}{x^2 + y^2}\right| = 0 \implies \hlR{L = \lim_{(x,y)\to(0,0)} \frac{3x^2 y}{x^2 + y^2} = 0}`,
              transitionLabel: 'Cho r → 0⁺ theo Định lý Kẹp',
              explanation: tex`Khi $(x,y) \to (0,0)$ thì $r \to 0^+$, kéo theo cận trên $3r \to 3 \cdot 0 = 0$. Theo Định lý Kẹp, $\left|\frac{3x^2 y}{x^2 + y^2}\right| \to 0$, suy ra giới hạn cần tìm tồn tại và bằng $L = 0$.`,
              narrationText: 'Bước bảy, khi x, y tiến về 0, 0 thì r tiến về 0 cộng làm cho 3 r tiến về 0. Theo định lý kẹp, trị tuyệt đối của hàm số tiến về 0, vậy giới hạn cần tính bằng 0.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch1-limit-squeeze-polar',
                  role: 'primary',
                  whyUsed: 'Hai đầu kẹp đều tiến về 0 nên biểu thức ở giữa tiến về 0.',
                  mappings: [
                    { symbolLatex: tex`g(x, y)`, expressionLatex: tex`3r = 3\sqrt{x^2 + y^2} \to 0`, note: 'Cận trên hội tụ về 0' },
                    { symbolLatex: tex`L`, expressionLatex: tex`0`, note: 'Kết quả giới hạn' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$0 \le |f(x,y)| \le 3r$ và cả hai đầu $0$, $3r$ đều tiến tới $0$.`,
                whyThisStep: tex`Một biểu thức có giá trị tuyệt đối tiến về $0$ thì bản thân biểu thức đó cũng tiến về $0$.`,
                pitfallToAvoid: tex`Nhớ trả kết luận cuối cùng cho $\lim_{(x,y)\to(0,0)} f(x,y) = 0$ chứ đừng dừng lại ở trị tuyệt đối.`
              }
            }
          ]
        },
        {
          id: 'tcc2-ch1-ex-squeeze-02',
          difficulty: 'trung-binh',
          title: 'Tính giới hạn chứa hàm lượng giác sin(xy) bằng bất đẳng thức kẹp trực tiếp',
          problemStatement: 'Sử dụng Định lý Kẹp để tính giới hạn hàm hai biến sau:',
          problemLatex: tex`L = \lim_{(x,y)\to(0,0)} \frac{x^2 \sin(xy)}{x^2 + y^2}`,
          goalSummary: 'Đánh giá phân thức x²/(x² + y²) ≤ 1 và dùng bất đẳng thức |sin(xy)| ≤ |xy| để kẹp biểu thức về 0.',
          finalAnswerLatex: tex`L = 0`,
          steps: [
            {
              stepIndex: 1,
              title: 'Tách biểu thức dưới dấu giới hạn thành tích hai nhân tử',
              actionTag: 'Tách tích hai nhân tử',
              latex: tex`\frac{x^2 \sin(xy)}{x^2 + y^2} = \hlT{\frac{x^2}{x^2 + y^2}} \cdot \hlT{\sin(xy)}`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Tại $(0,0)$ ta gặp dạng vô định $\frac{0}{0}$. Thay vì đổi tọa độ cực (vì bên trong $\sin(xy)$ sẽ biến thành $\sin(r^2\cos\varphi\sin\varphi)$ hơi rắc rối), ta tách khéo biểu thức thành tích của phân thức bị chặn $\frac{x^2}{x^2 + y^2}$ với đại lượng tiến về không $\sin(xy)$.`,
              narrationText: 'Bước một, ta tách biểu thức thành tích của hai nhân tử là phân thức x bình chia x bình cộng y bình nhân với sin của x y.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-muldiv',
                  role: 'prerequisite',
                  whyUsed: 'Viết phân thức (A·B)/C thành tích (A/C)·B.',
                  mappings: [
                    { symbolLatex: tex`\frac{A \cdot B}{C}`, expressionLatex: tex`\frac{x^2}{x^2+y^2} \cdot \sin(xy)`, note: 'Tách phần đại số và phần lượng giác' }
                  ]
                },
                {
                  formulaId: 'tcc2-ch1-limit-squeeze-polar',
                  role: 'primary',
                  whyUsed: 'Nhận diện cấu trúc (Hàm bị chặn) × (Hàm tiến về 0) để dùng Định lý Kẹp.',
                  mappings: [
                    { symbolLatex: tex`f(x, y)`, expressionLatex: tex`\frac{x^2}{x^2 + y^2}\sin(xy)`, note: 'Tích cần đánh giá kẹp' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cụm $\frac{x^2}{x^2 + y^2}$ nằm ngay trong bảng 4 bất đẳng thức vàng ($\le 1$).`,
                whyThisStep: tex`Tách riêng từng cụm giúp đánh giá từng mảnh nhỏ cực kỳ nhẹ nhàng.`,
                pitfallToAvoid: tex`Đừng tách thành $x^2 \cdot \frac{\sin(xy)}{x^2 + y^2}$ vì cụm $\frac{\sin(xy)}{x^2 + y^2}$ không dễ chặn trên bằng $1$.`
              }
            },
            {
              stepIndex: 2,
              title: 'Lấy giá trị tuyệt đối của tích hai nhân tử',
              actionTag: 'Lấy trị tuyệt đối',
              latex: tex`0 \le \left|\frac{x^2 \sin(xy)}{x^2 + y^2}\right| = \hlR{\frac{x^2}{x^2 + y^2} \cdot |\sin(xy)|}`,
              transitionLabel: 'Áp dụng |A·B| = |A|·|B|',
              explanation: tex`Lấy giá trị tuyệt đối để tạo cận dưới bằng $0$. Vì $x^2 \ge 0$ và $x^2 + y^2 > 0$ với mọi $(x,y) \neq (0,0)$, phân thức $\frac{x^2}{x^2 + y^2}$ đã không âm nên bỏ thẳng dấu trị tuyệt đối, chỉ giữ trị tuyệt đối ở $|\sin(xy)|$.`,
              narrationText: 'Bước hai, lấy giá trị tuyệt đối biểu thức. Vì x bình chia x bình cộng y bình luôn không âm nên ta giữ nguyên và nhân với trị tuyệt đối của sin x y.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-abs-value',
                  role: 'prerequisite',
                  whyUsed: 'Tính chất trị tuyệt đối của một tích |A·B| = |A|·|B| và |A| = A khi A >= 0.',
                  mappings: [
                    { symbolLatex: tex`|A|`, expressionLatex: tex`\frac{x^2}{x^2 + y^2}`, note: 'Luôn không âm với (x,y) ≠ (0,0)' },
                    { symbolLatex: tex`|B|`, expressionLatex: tex`|\sin(xy)|`, note: 'Giữ dấu trị tuyệt đối' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mọi bình phương số thực $x^2, y^2$ đều $\ge 0$.`,
                whyThisStep: tex`Tạo vế trái $0 \le \dots$ đúng khuôn mẫu chuẩn của Định lý Kẹp.`,
                pitfallToAvoid: tex`Nhớ ghi rõ điều kiện $(x, y) \neq (0, 0)$ khi xét giới hạn để mẫu $x^2 + y^2$ chắc chắn dương.`
              }
            },
            {
              stepIndex: 3,
              title: 'Chứng minh đánh giá phân thức x²/(x² + y²) ≤ 1',
              actionTag: 'Đánh giá phân thức ≤ 1',
              latex: tex`y^2 \ge 0 \implies 0 \le x^2 \le x^2 + y^2 \implies \hlR{0 \le \frac{x^2}{x^2 + y^2} \le 1} \quad (\forall (x,y) \neq (0,0))`,
              transitionLabel: 'Vì y² ≥ 0 nên tử ≤ mẫu',
              explanation: tex`Với mọi số thực $y$, ta luôn có $y^2 \ge 0$. Cộng $x^2$ vào hai vế được $x^2 \le x^2 + y^2$. Chia hai vế cho số dương $x^2 + y^2 > 0$, ta chứng minh được $\frac{x^2}{x^2 + y^2} \le 1$.`,
              narrationText: 'Bước ba, vì y bình phương luôn lớn hơn hoặc bằng 0 nên x bình phương luôn nhỏ hơn hoặc bằng x bình cộng y bình. Chia cả hai vế cho số dương x bình cộng y bình ta được phân thức nhỏ hơn hoặc bằng 1.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-eq-linear-ineq',
                  role: 'prerequisite',
                  whyUsed: 'Cộng x^2 vào hai vế và chia cho số dương x^2 + y^2 giữ nguyên chiều bất đẳng thức.',
                  mappings: [
                    { symbolLatex: tex`x^2 \le x^2 + y^2`, expressionLatex: tex`\frac{x^2}{x^2 + y^2} \le 1`, note: 'Tử không vượt quá mẫu dương' }
                  ]
                },
                {
                  formulaId: 'tcc2-ch1-limit-squeeze-polar',
                  role: 'primary',
                  whyUsed: 'Áp dụng bất đẳng thức đánh giá vàng x^2 / (x^2 + y^2) <= 1.',
                  mappings: [
                    { symbolLatex: tex`\frac{x^2}{x^2+y^2}`, expressionLatex: tex`\le 1`, note: 'Đại lượng bị chặn trên bởi 1' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tử chỉ là một mảnh $x^2$ nằm trong tổng dương $x^2 + y^2$ ở mẫu.`,
                whyThisStep: tex`Trình bày rõ 1 dòng $y^2 \ge 0 \implies \frac{x^2}{x^2+y^2} \le 1$ giúp bạn không bao giờ bị trừ điểm giải thích tắt.`,
                pitfallToAvoid: tex`Bất đẳng thức này chỉ đúng vì ở mẫu là dấu CỘNG $x^2 + y^2$; nếu mẫu là $x^2 - y^2$ thì hoàn toàn KHÔNG có $\le 1$ đâu nhé!`
              }
            },
            {
              stepIndex: 4,
              title: 'Thay đánh giá ≤ 1 vào tích để làm mất mẫu số',
              actionTag: 'Nhân bất đẳng thức',
              latex: tex`0 \le \left|\frac{x^2 \sin(xy)}{x^2 + y^2}\right| = \underbrace{\frac{x^2}{x^2 + y^2}}_{\le 1} \cdot |\sin(xy)| \le 1 \cdot |\sin(xy)| = \hlR{|\sin(xy)|}`,
              transitionLabel: 'Thay x²/(x²+y²) ≤ 1',
              explanation: tex`Nhân hai vế của $\frac{x^2}{x^2 + y^2} \le 1$ với số không âm $|\sin(xy)| \ge 0$, ta loại bỏ hoàn toàn được mẫu thức phức tạp $x^2 + y^2$, cận trên nay chỉ còn $|\sin(xy)|$.`,
              narrationText: 'Bước bốn, nhân bất đẳng thức vừa chứng minh với đại lượng không âm là trị tuyệt đối sin x y, ta làm biến mất hoàn toàn mẫu số và chặn trên biểu thức bởi trị tuyệt đối sin x y.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-eq-linear-ineq',
                  role: 'prerequisite',
                  whyUsed: 'Nhân hai vế của A <= 1 với B >= 0 suy ra A·B <= B.',
                  mappings: [
                    { symbolLatex: tex`A`, expressionLatex: tex`\frac{x^2}{x^2 + y^2}`, note: 'Nhỏ hơn hoặc bằng 1' },
                    { symbolLatex: tex`B`, expressionLatex: tex`|\sin(xy)|`, note: 'Không âm' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mẫu số $x^2 + y^2$ gây dạng $\frac{0}{0}$ đã bị khử sạch khỏi vế phải!`,
                whyThisStep: tex`Một khi không còn mẫu số bằng $0$, việc tính giới hạn của cận trên trở nên sơ cấp hoàn toàn.`,
                pitfallToAvoid: tex`Đừng dùng $|\sin(xy)| \le 1$ ở bước này! Nếu bạn thay tiếp $|\sin(xy)| \le 1$ thì cận trên thành số $1$ (không tiến về $0$), kẹp thất bại!`
              }
            },
            {
              stepIndex: 5,
              title: 'Áp dụng bất đẳng thức lượng giác |sin u| ≤ |u|',
              actionTag: 'Đánh giá |sin(xy)| ≤ |xy|',
              latex: tex`0 \le \left|\frac{x^2 \sin(xy)}{x^2 + y^2}\right| \le \hlT{|\sin(xy)|} \le \hlA{|xy|} = \hlR{|x| \cdot |y|}`,
              transitionLabel: 'Dùng |sin u| ≤ |u| với u = xy',
              explanation: tex`Áp dụng bất đẳng thức lượng giác quen thuộc $|\sin u| \le |u|$ đúng với mọi số thực $u \in \mathbb{R}$. Với $u = xy$, ta có $|\sin(xy)| \le |xy| = |x|\cdot|y|$.`,
              narrationText: 'Bước năm, áp dụng bất đẳng thức trị tuyệt đối của sin u luôn nhỏ hơn hoặc bằng trị tuyệt đối của u với u bằng x y, ta chặn trên tiếp bởi trị tuyệt đối của x nhân trị tuyệt đối của y.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch1-limit-squeeze-polar',
                  role: 'primary',
                  whyUsed: 'Sử dụng biến thể đánh giá |sin u| <= |u| đưa về đa thức bậc hai sơ cấp.',
                  mappings: [
                    { symbolLatex: tex`u`, expressionLatex: tex`xy`, note: 'Góc bên trong hàm sin' }
                  ]
                },
                {
                  formulaId: 'pre-alg-abs-value',
                  role: 'prerequisite',
                  whyUsed: 'Tách |xy| = |x| · |y|.',
                  mappings: [
                    { symbolLatex: tex`|ab|`, expressionLatex: tex`|x|\cdot|y|`, note: 'Tích hai khoảng cách tới trục tọa độ' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hàm $\sin(\text{cụm tiến về } 0)$ nằm ở cận trên.`,
                whyThisStep: tex`Thay $|\sin(xy)|$ bằng $|x|\cdot|y|$ giúp thấy trực quan $0 \cdot 0 = 0$ mà không cần viện dẫn tính liên tục của hàm hợp nhiều biến.`,
                pitfallToAvoid: tex`Phân biệt rõ lúc nào dùng $|\sin u| \le 1$ (khi đối số lớn kiểu $\sin\frac{1}{x}$) và lúc nào dùng $|\sin u| \le |u|$ (khi đối số $u \to 0$).`
              }
            },
            {
              stepIndex: 6,
              title: 'Cho (x, y) → (0, 0) và kết luận giới hạn theo Định lý Kẹp',
              actionTag: 'Kết luận theo Định lý Kẹp',
              latex: tex`\lim_{(x,y)\to(0,0)} \hlT{|x|\cdot|y|} = 0 \cdot 0 = 0 \implies \hlR{L = \lim_{(x,y)\to(0,0)} \frac{x^2 \sin(xy)}{x^2 + y^2} = 0}`,
              transitionLabel: 'Cho (x, y) → (0, 0) kẹp về 0',
              explanation: tex`Khi $(x,y) \to (0,0)$ thì $|x| \to 0$ và $|y| \to 0$, do đó cận trên $|x|\cdot|y| \to 0$. Vì $0 \le \left|\frac{x^2 \sin(xy)}{x^2 + y^2}\right| \le |x|\cdot|y|$, theo Định lý Kẹp biểu thức ở giữa tiến về $0$, vậy $L = 0$.`,
              narrationText: 'Bước sáu, khi x, y tiến về 0, 0 thì tích trị tuyệt đối x nhân trị tuyệt đối y tiến về 0. Theo định lý kẹp, biểu thức đã cho có giới hạn tồn tại và bằng 0.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch1-limit-squeeze-polar',
                  role: 'primary',
                  whyUsed: 'Kết luận giới hạn L = 0 nhờ hàm kẹp g(x, y) = |x|·|y| -> 0.',
                  mappings: [
                    { symbolLatex: tex`g(x, y)`, expressionLatex: tex`|x|\cdot|y|`, note: 'Hàm chặn trên tiến về 0' },
                    { symbolLatex: tex`L`, expressionLatex: tex`0`, note: 'Đáp số giới hạn' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hai đầu bất đẳng thức kép đều hội tụ về cùng giá trị $0$.`,
                whyThisStep: tex`Hoàn tất chuỗi suy luận Định lý Kẹp một cách chặt chẽ tuyệt đối.`,
                pitfallToAvoid: tex`Đừng quên ghi chữ "Theo Định lý Kẹp (hoặc Nguyên lý Kẹp), ta suy ra..." trong bài thi tự luận.`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc2-ch1-q-polar-01',
          question: tex`Giá trị của giới hạn $\lim_{(x,y)\to(0,0)} \frac{x^4 + y^4}{x^2 + y^2}$ bằng bao nhiêu?`,
          options: [
            tex`$0$`,
            tex`$1$`,
            tex`$2$`,
            tex`Không tồn tại`
          ],
          correctIndex: 0,
          explanation: tex`Đổi sang tọa độ cực: $\frac{r^4(\cos^4\varphi + \sin^4\varphi)}{r^2} = r^2(\cos^4\varphi + \sin^4\varphi)$. Vì $0 \le \cos^4\varphi + \sin^4\varphi \le 1 + 1 = 2$, biểu thức bị kẹp giữa $0$ và $2r^2 \to 0$ khi $r \to 0^+$, vậy giới hạn bằng $0$.`
        },
        {
          id: 'tcc2-ch1-q-polar-02',
          question: tex`Bất đẳng thức nào dưới đây LUÔN ĐÚNG với mọi $(x, y) \neq (0, 0)$ và thường dùng trong Định lý Kẹp?`,
          options: [
            tex`$\frac{x^2 + y^2}{|xy|} \le 2$`,
            tex`$\frac{|xy|}{x^2 + y^2} \le \frac{1}{2}$`,
            tex`$\frac{1}{x^2 + y^2} \le 1$`,
            tex`$\frac{x^2}{x^2 - y^2} \le 1$`
          ],
          correctIndex: 1,
          explanation: tex`Từ hằng đẳng thức $(|x| - |y|)^2 \ge 0 \iff x^2 - 2|xy| + y^2 \ge 0 \iff 2|xy| \le x^2 + y^2$. Chia hai vế cho $2(x^2 + y^2) > 0$ ta luôn có $\frac{|xy|}{x^2 + y^2} \le \frac{1}{2}$.`
        }
      ]
    },

    // =========================================================================
    // 4. TÍNH LIÊN TỤC & TÌM THAM SỐ ĐỂ HÀM GHÉP LIÊN TỤC
    // =========================================================================
    {
      id: 'tcc2-ch1-continuity-parameter',
      kind: 'main',
      courseId: 'tcc2',
      chapterId: 'tcc2-ch1-multivariable-limits',
      order: 4,
      title: 'Tính liên tục của hàm nhiều biến và bài toán tìm tham số để hàm ghép liên tục',
      shortTitle: 'Tính liên tục & Ghép tham số',
      universityTopic: 'Giải tích nhiều biến — Hàm liên tục & Điểm gián đoạn',
      level: 'nang-cao',
      formulaLatex: tex`f \text{ liên tục tại } M_0(x_0, y_0) \iff \lim_{(x,y)\to(x_0,y_0)} f(x, y) = f(x_0, y_0)`,
      conditionsLatex: tex`M_0 \in D_f; \quad \text{Phải tồn tại hữu hạn } L = \lim_{(x,y)\to(x_0,y_0)} f(x,y) \text{ và } L = f(x_0, y_0)`,
      plainLanguage: tex`Hãy tưởng tượng đồ thị hàm hai biến $z = f(x, y)$ là một tấm thảm vải căng trong không gian. Hàm số liên tục tại điểm $M_0(x_0, y_0)$ nghĩa là tấm thảm tại đúng vị trí $M_0$ không bị thủng lỗ, không bị rách toạc, cũng không có một hạt bụi bay lơ lửng lệch khỏi mặt thảm: dù bạn bước tới $M_0$ từ bất kỳ hướng nào, độ cao của mặt thảm $\lim f(x,y)$ đều khớp khít với giá trị thực tế $f(x_0, y_0)$ được ghim tại đó.`,
      miniExampleLatex: tex`f(x,y)=\begin{cases}\frac{\sin(xy)}{xy}, & xy \neq 0 \\ m, & xy = 0\end{cases} \text{ liên tục tại } (0,0) \iff m = \lim_{u\to 0}\frac{\sin u}{u} = 1`,
      miniExampleNote: tex`Khi $(x,y) \to (0,0)$ trên vùng $xy \neq 0$, đặt $u = xy \to 0$ được giới hạn bằng $1$; cho khớp với $f(0,0) = m \implies m = 1$.`,
      variants: [
        {
          title: 'Tính liên tục của hàm sơ cấp trên miền xác định',
          latex: tex`\text{Mọi hàm sơ cấp nhiều biến đều liên tục tại mọi điểm thuộc miền xác định } D_f`,
          note: tex`Vì vậy với hàm ghép 2 nhánh (khi $(x,y) \neq (0,0)$ và khi $(x,y) = (0,0)$), trên vùng $(x,y) \neq (0,0)$ hàm đã tự động liên tục; ta chỉ cần xét tại đúng điểm ghép $(0,0)$!`
        },
        {
          title: 'Điều kiện để hàm số gián đoạn tại M_0(x_0, y_0)',
          latex: tex`\nexists \lim_{(x,y)\to(x_0,y_0)} f(x,y) \quad \text{hoặc} \quad \lim_{(x,y)\to(x_0,y_0)} f(x,y) \neq f(x_0, y_0)`,
          note: tex`Nếu bản thân giới hạn tại $(0,0)$ đã không tồn tại (hoặc bằng $\infty$), thì KHÔNG TỒN TẠI bất kỳ giá trị tham số $m$ nào giúp hàm số liên tục tại $(0,0)$!`
        },
        {
          title: 'Ghép tham số trên cả một đường thẳng / mặt phẳng gián đoạn',
          latex: tex`f(x,y) = \begin{cases} g(x,y), & xy \neq 0 \\ m, & xy = 0 \end{cases} \implies \text{phải kiểm tra cả điểm } (x_0, 0) \text{ và } (0, y_0)`,
          note: tex`Chú ý đọc kỹ điều kiện nhánh: $(x,y) = (0,0)$ chỉ là 1 điểm gốc tọa độ; còn $xy = 0$ là toàn bộ hai trục tọa độ $Ox \cup Oy$!`
        }
      ],
      patternRecognition: [
        tex`Đề bài cho hàm $f(x,y)$ viết dưới dạng ngoặc nhọn rẽ hai nhánh: một công thức khi $(x,y) \neq (0,0)$ và một hằng số/biểu thức chứa tham số $a, m$ khi $(x,y) = (0,0)$.`,
        tex`Câu hỏi dạng: "Tìm $m$ để hàm số liên tục trên $\mathbb{R}^2$" hoặc "Xét tính liên tục của hàm số tại $(0,0)$".`,
        tex`Nhánh thứ nhất khi $(x,y) \neq (0,0)$ thường có dạng vô định $\frac{0}{0}$ giải được bằng VCB tương đương 1 ẩn phụ $u = x^2 + y^2$, tọa độ cực hoặc chọn đường đi.`
      ],
      patternKeywords: [
        'lien tuc tai (0,0)',
        'tim tham so m de ham lien tuc',
        'ham ghep hai bien',
        'diem gian doan',
        'lien tuc tren R^2'
      ],
      examTips: [
        tex`Ba bước chuẩn ăn trọn điểm tự luận bài xét liên tục tại $(0,0)$: Bước 1: Ghi $f(0,0) = \dots$; Bước 2: Tính $L = \lim_{(x,y)\to(0,0)} f(x,y)$ (dùng công thức nhánh $(x,y) \neq (0,0)$); Bước 3: So sánh $L$ với $f(0,0)$ (hoặc giải phương trình $L = f(0,0)$ tìm tham số).`,
        tex`Khi thấy các cụm $\sin(x^2+y^2)$, $\ln(1 + x^2 + y^2)$, $e^{x^2+y^2} - 1$, $1 - \cos\sqrt{x^2+y^2}$ chia cho $x^2 + y^2$, hãy đặt ngay ẩn phụ $u = x^2 + y^2 \to 0^+$ rồi áp dụng bảng VCB tương đương 1 biến!`
      ],
      classicMistakes: [
        tex`Chỉ kiểm tra liên tục theo từng biến riêng rẽ ($\lim_{x\to 0} f(x,0) = f(0,0)$ và $\lim_{y\to 0} f(0,y) = f(0,0)$) rồi kết luận hàm hai biến liên tục! Liên tục theo từng biến KHÔNG suy ra liên tục hai biến (ví dụ $\frac{xy}{x^2+y^2}$ bằng $0$ trên cả hai trục nhưng vẫn gián đoạn tại $(0,0)$!).`,
        tex`Đọc nhầm điều kiện nhánh $x^2 + y^2 \neq 0$ với $x + y \neq 0$: chú ý $x^2 + y^2 = 0 \iff (x,y) = (0,0)$ (chỉ 1 điểm), còn $x + y = 0 \iff y = -x$ (cả một đường thẳng!).`
      ],
      prerequisiteIds: [
        'pre-lim-infinitesimals-basic',
        'pre-alg-transpose',
        'pre-eq-linear-ineq',
        'pre-arith-frac-muldiv'
      ],
      relatedFormulaIds: [
        'tcc2-ch1-domain-level-curves',
        'tcc2-ch1-limit-nonexistence-paths',
        'tcc2-ch1-limit-squeeze-polar'
      ],
      workedExamples: [
        {
          id: 'tcc2-ch1-ex-cont-01',
          difficulty: 'trung-binh',
          title: 'Tìm tham số a để hàm ghép chứa sin(x² + y²) liên tục tại gốc tọa độ',
          problemStatement: 'Tìm giá trị của tham số thực a để hàm số hai biến sau liên tục tại điểm O(0, 0):',
          problemLatex: tex`f(x, y) = \begin{cases} \dfrac{\sin(x^2 + y^2)}{2(x^2 + y^2)} & \text{khi } (x, y) \neq (0, 0) \\ 2a - 1 & \text{khi } (x, y) = (0, 0) \end{cases}`,
          goalSummary: 'Đặt ẩn phụ u = x² + y² → 0⁺ để tính giới hạn của nhánh trên tại (0, 0), sau đó giải phương trình L = f(0, 0) tìm tham số a.',
          finalAnswerLatex: tex`a = \frac{3}{4}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Phát biểu điều kiện cần và đủ để hàm số liên tục tại (0, 0)',
              actionTag: 'Điều kiện liên tục',
              latex: tex`f \text{ liên tục tại } (0,0) \iff \hlA{\lim_{(x,y)\to(0,0)} f(x, y) = f(0, 0)}`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Hàm số $f(x,y)$ đã xác định trên toàn bộ $\mathbb{R}^2$. Theo định nghĩa, hàm số liên tục tại điểm ghép $O(0,0)$ khi và chỉ khi giới hạn của $f(x,y)$ khi $(x,y) \to (0,0)$ tồn tại hữu hạn và bằng đúng giá trị $f(0,0)$.`,
              narrationText: 'Bước một, theo định nghĩa, hàm số f liên tục tại gốc tọa độ 0, 0 khi và chỉ khi giới hạn của f khi x, y tiến về 0, 0 tồn tại hữu hạn và bằng đúng giá trị f tại 0, 0.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch1-continuity-parameter',
                  role: 'primary',
                  whyUsed: 'Áp dụng định nghĩa tính liên tục của hàm hai biến tại điểm M_0(0, 0).',
                  mappings: [
                    { symbolLatex: tex`(x_0, y_0)`, expressionLatex: tex`(0, 0)`, note: 'Điểm ghép hai nhánh công thức' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hàm cho bởi dấu ngoặc nhọn 2 nhánh tách biệt giữa $(x,y) \neq (0,0)$ và $(x,y) = (0,0)$.`,
                whyThisStep: tex`Viết công thức điều kiện ra đầu tiên giúp định hướng bài giải rõ ràng thành 2 việc: đọc $f(0,0)$ và tính $\lim$.`,
                pitfallToAvoid: tex`Đừng thay $(0,0)$ vào nhánh trên — nhánh trên chỉ dùng để lấy giới hạn khi $(x,y)$ tiến sát $(0,0)$ mà thôi!`
              }
            },
            {
              stepIndex: 2,
              title: 'Xác định giá trị của hàm số ngay tại điểm (0, 0)',
              actionTag: 'Đọc giá trị f(0, 0)',
              latex: tex`\text{Tại } (x, y) = (0, 0):\quad \hlR{f(0, 0) = 2a - 1}`,
              transitionLabel: 'Lấy giá trị từ nhánh thứ hai',
              explanation: tex`Nhìn vào dòng thứ hai của đề bài (ứng với điều kiện $(x, y) = (0, 0)$), giá trị của hàm tại gốc tọa độ được định nghĩa bằng biểu thức tham số $2a - 1$.`,
              narrationText: 'Bước hai, từ nhánh thứ hai của hàm số ứng với x, y bằng 0, 0, ta có giá trị f tại 0, 0 bằng 2 a trừ 1.',
              durationMs: 3600,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch1-continuity-parameter',
                  role: 'primary',
                  whyUsed: 'Lấy giá trị hàm tại điểm đang xét f(x_0, y_0).',
                  mappings: [
                    { symbolLatex: tex`f(x_0, y_0)`, expressionLatex: tex`2a - 1`, note: 'Biểu thức chứa tham số a cần tìm' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dòng có ghi chữ "khi $(x, y) = (0, 0)$".`,
                whyThisStep: tex`Tách riêng $f(0,0)$ ra một dòng để lát nữa lập phương trình không bị rối.`,
                pitfallToAvoid: tex`Chép cẩn thận dấu của $2a - 1$.`
              }
            },
            {
              stepIndex: 3,
              title: 'Thiết lập giới hạn của hàm số khi (x, y) → (0, 0)',
              actionTag: 'Thiết lập giới hạn',
              latex: tex`L = \lim_{(x,y)\to(0,0)} f(x, y) = \lim_{(x,y)\to(0,0)} \frac{\sin(\hlT{x^2 + y^2})}{2(\hlT{x^2 + y^2})}`,
              transitionLabel: 'Dùng nhánh (x, y) ≠ (0, 0) để tính lim',
              explanation: tex`Khi xét $(x,y) \to (0,0)$, theo định nghĩa giới hạn ta chỉ xét các điểm $(x,y)$ nằm lân cận $(0,0)$ và KHÁC $(0,0)$, nên $f(x,y)$ nhận biểu thức ở nhánh thứ nhất.`,
              narrationText: 'Bước ba, khi x, y tiến về 0, 0 nghĩa là x, y khác 0, 0 nên ta dùng công thức ở nhánh thứ nhất để tính giới hạn L.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch1-continuity-parameter',
                  role: 'primary',
                  whyUsed: 'Thay biểu thức hàm ở lân cận thủng (x, y) ≠ (0, 0) vào dưới dấu lim.',
                  mappings: [
                    { symbolLatex: tex`f(x, y)`, expressionLatex: tex`\frac{\sin(x^2 + y^2)}{2(x^2 + y^2)}`, note: 'Công thức khi (x,y) ≠ (0,0)' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cụm $x^2 + y^2$ lặp lại giống hệt nhau ở cả trong hàm $\sin$ lẫn dưới mẫu số!`,
                whyThisStep: tex`Sự đối xứng hoàn hảo này cho phép gom cả hai biến $x, y$ vào một ẩn phụ duy nhất.`,
                pitfallToAvoid: tex`Đừng khai triển $\sin(x^2 + y^2) = \sin(x^2)\cos(y^2) + \cos(x^2)\sin(y^2)$ làm bài toán phình to gấp chục lần!`
              }
            },
            {
              stepIndex: 4,
              title: 'Đặt ẩn phụ u = x² + y² quy về giới hạn hàm một biến',
              actionTag: 'Đặt ẩn phụ u = x² + y²',
              latex: tex`\text{Đặt } \hlM{u = x^2 + y^2}; \quad \text{khi } (x,y) \to (0,0) \text{ và } (x,y) \neq (0,0) \implies \hlR{u \to 0^+}`,
              transitionLabel: 'Đặt u = x² + y² > 0',
              explanation: tex`Đặt biến phụ một chiều $u = x^2 + y^2$. Vì $(x,y) \neq (0,0)$ nên $u > 0$ nghiêm ngặt, và khi $(x,y) \to (0,0)$ thì $u = x^2 + y^2 \to 0^+$.`,
              narrationText: 'Bước bốn, đặt ẩn phụ u bằng x bình cộng y bình. Khi x, y khác 0, 0 và tiến về 0, 0 thì u luôn dương và tiến về 0 cộng.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch1-limit-squeeze-polar',
                  role: 'related',
                  whyUsed: 'Sử dụng kỹ thuật đổi biến một ẩn phụ u = x^2 + y^2 cho hàm đối xứng cầu.',
                  mappings: [
                    { symbolLatex: tex`u`, expressionLatex: tex`x^2 + y^2`, note: 'Ẩn phụ dương hội tụ về 0+' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mọi chữ $x, y$ trong biểu thức đều đi theo gói $x^2 + y^2$.`,
                whyThisStep: tex`Biến bài toán Toán cao cấp 2 về ngay bài giới hạn lớp 11 / Giải tích 1 siêu quen thuộc.`,
                pitfallToAvoid: tex`Phải kiểm tra chắc chắn rằng $(x,y) \neq (0,0) \implies u \neq 0$ (đúng vì $x^2 + y^2 = 0$ chỉ xảy ra tại đúng gốc $(0,0)$).`
              }
            },
            {
              stepIndex: 5,
              title: 'Đưa hằng số 1/2 ra ngoài dấu giới hạn một biến',
              actionTag: 'Tách hằng số 1/2',
              latex: tex`L = \lim_{u \to 0^+} \frac{\sin u}{2u} = \hlM{\frac{1}{2}} \cdot \lim_{u \to 0^+} \hlT{\frac{\sin u}{u}}`,
              transitionLabel: 'Thay x² + y² = u và tách 1/2',
              explanation: tex`Thay $x^2 + y^2 = u$ vào giới hạn, ta được $\lim_{u \to 0^+} \frac{\sin u}{2u}$. Tách thừa số hằng số $\frac{1}{2}$ ở mẫu ra phía trước dấu $\lim$.`,
              narrationText: 'Bước năm, thay u vào biểu thức giới hạn và đưa thừa số hằng số 1 phần 2 ra phía trước dấu lim, bên trong còn giới hạn của sin u chia u khi u tiến về 0 cộng.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-muldiv',
                  role: 'prerequisite',
                  whyUsed: 'Tách phân thức sin(u)/(2u) thành tích (1/2) · (sin(u)/u).',
                  mappings: [
                    { symbolLatex: tex`\frac{A}{2B}`, expressionLatex: tex`\frac{1}{2} \cdot \frac{\sin u}{u}`, note: 'Đưa số 2 dưới mẫu thành 1/2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Số $2$ nằm ở dưới mẫu của $2(x^2 + y^2)$.`,
                whyThisStep: tex`Tách $\frac{1}{2}$ ra riêng để lộ nguyên mẫu giới hạn cơ bản $\lim_{u \to 0} \frac{\sin u}{u}$.`,
                pitfallToAvoid: tex`Số $2$ nằm ở dưới mẫu nên đưa ra ngoài phải là $\frac{1}{2}$ chứ không phải $2$!`
              }
            },
            {
              stepIndex: 6,
              title: 'Áp dụng giới hạn lượng giác cơ bản lim (sin u / u) = 1',
              actionTag: 'Áp dụng giới hạn cơ bản',
              latex: tex`L = \frac{1}{2} \cdot \hlA{1} = \hlR{\frac{1}{2}}`,
              transitionLabel: 'Dùng lim (sin u / u) = 1 khi u → 0',
              explanation: tex`Theo bảng giới hạn vô cùng bé cơ bản, khi $u \to 0$ (kể cả $u \to 0^+$) thì $\sin u \sim u$, tức $\lim_{u \to 0^+} \frac{\sin u}{u} = 1$. Nhân với $\frac{1}{2}$ ta thu được giới hạn $L = \frac{1}{2}$.`,
              narrationText: 'Bước sáu, áp dụng giới hạn cơ bản lim của sin u chia u khi u tiến về 0 bằng 1, ta tính được giới hạn L bằng 1 phần 2 nhân 1 bằng 1 phần 2.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-lim-infinitesimals-basic',
                  role: 'prerequisite',
                  whyUsed: 'Sử dụng giới hạn cơ bản sin(u) ~ u khi u -> 0 (lim sin(u)/u = 1).',
                  mappings: [
                    { symbolLatex: tex`\lim_{u\to 0}\frac{\sin u}{u}`, expressionLatex: tex`1`, note: 'VCB tương đương lượng giác chuẩn' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cụm $\lim_{u \to 0^+} \frac{\sin u}{u}$.`,
                whyThisStep: tex`Giới hạn $L = \frac{1}{2}$ tồn tại hữu hạn nên chắc chắn tìm được tham số $a$ để hàm số liên tục!`,
                pitfallToAvoid: tex`Đừng nhầm $\lim_{u \to 0} \frac{\sin u}{u} = 0$; tỉ số của $\sin u$ và $u$ quanh $0$ tiến về $1$!`
              }
            },
            {
              stepIndex: 7,
              title: 'Thiết lập phương trình gắn kết L = f(0, 0)',
              actionTag: 'Lập phương trình tìm a',
              latex: tex`\lim_{(x,y)\to(0,0)} f(x,y) = f(0,0) \iff \hlT{2a - 1} = \hlA{\frac{1}{2}}`,
              transitionLabel: 'Cho f(0, 0) = L = 1/2',
              explanation: tex`Thay $f(0,0) = 2a - 1$ (ở Bước 2) và $\lim_{(x,y)\to(0,0)} f(x,y) = \frac{1}{2}$ (ở Bước 6) vào điều kiện liên tục ở Bước 1, ta được phương trình bậc nhất một ẩn $2a - 1 = \frac{1}{2}$.`,
              narrationText: 'Bước bảy, cho giá trị hàm tại 0, 0 bằng với giới hạn vừa tính được, ta lập phương trình bậc nhất 2 a trừ 1 bằng 1 phần 2.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch1-continuity-parameter',
                  role: 'primary',
                  whyUsed: 'Đồng nhất giá trị giới hạn và giá trị hàm tại điểm ghép.',
                  mappings: [
                    { symbolLatex: tex`\lim f(x,y)`, expressionLatex: tex`\frac{1}{2}`, note: 'Vế giới hạn' },
                    { symbolLatex: tex`f(0,0)`, expressionLatex: tex`2a - 1`, note: 'Vế giá trị hàm' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đã có đủ cả 2 vế của đẳng thức liên tục.`,
                whyThisStep: tex`Tìm giá trị độ cao $2a - 1$ để "vá kín" lỗ thủng $\frac{1}{2}$ trên mặt đồ thị.`,
                pitfallToAvoid: tex`Đừng vội kết luận $a = \frac{1}{2}$! Đề bài đặt $f(0,0) = 2a - 1$ chứ không phải $f(0,0) = a$.`
              }
            },
            {
              stepIndex: 8,
              title: 'Chuyển vế, quy đồng và chia hệ số tìm tham số a',
              actionTag: 'Giải phương trình bậc nhất',
              latex: tex`2a = \frac{1}{2} \hlM{+ 1} = \frac{3}{2} \iff a = \frac{3}{2} : 2 = \hlR{\frac{3}{4}}`,
              transitionLabel: 'Chuyển -1 sang phải và chia cho 2',
              explanation: tex`Chuyển $-1$ sang vế phải thành $+1$, quy đồng $\frac{1}{2} + \frac{2}{2} = \frac{3}{2}$. Chia cả hai vế của $2a = \frac{3}{2}$ cho $2$ (tức nhân với $\frac{1}{2}$), ta thu được đáp số duy nhất $a = \frac{3}{4}$.`,
              narrationText: 'Bước tám, chuyển âm 1 sang vế phải thành cộng 1, cộng với 1 phần 2 được 3 phần 2. Chia hai vế cho 2 ta tìm được đáp số cuối cùng là a bằng 3 phần 4.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-transpose',
                  role: 'prerequisite',
                  whyUsed: 'Chuyển vế -1 thành +1.',
                  mappings: [
                    { symbolLatex: tex`-1`, expressionLatex: tex`+1`, note: 'Chuyển hạng tử tự do sang vế phải' }
                  ]
                },
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Quy đồng cộng phân số 1/2 + 1 = 3/2.',
                  mappings: [
                    { symbolLatex: tex`\frac{1}{2} + \frac{2}{2}`, expressionLatex: tex`\frac{3}{2}`, note: 'Tổng vế phải' }
                  ]
                },
                {
                  formulaId: 'pre-arith-frac-muldiv',
                  role: 'prerequisite',
                  whyUsed: 'Chia phân số 3/2 cho 2 bằng cách nhân nghịch đảo với 1/2 được 3/4.',
                  mappings: [
                    { symbolLatex: tex`\frac{3}{2} \cdot \frac{1}{2}`, expressionLatex: tex`\frac{3}{4}`, note: 'Giá trị tham số a' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Phương trình bậc nhất $2a = \frac{3}{2}$.`,
                whyThisStep: tex`Tính cẩn thận từng bước phân số để không đánh rơi điểm ở dòng cuối cùng.`,
                pitfallToAvoid: tex`Chia $\frac{3}{2}$ cho $2$ là $\frac{3}{2 \cdot 2} = \frac{3}{4}$, tuyệt đối đừng nhầm thành $\frac{3}{2} \cdot 2 = 3$!`
              }
            }
          ]
        },
        {
          id: 'tcc2-ch1-ex-cont-02',
          difficulty: 'kho',
          title: 'Xét tính liên tục và phát hiện điểm gián đoạn không thể khử tại (0, 0)',
          problemStatement: 'Xét tính liên tục tại điểm O(0, 0) của hàm số hai biến sau:',
          problemLatex: tex`f(x, y) = \begin{cases} \dfrac{x^2 - y^2}{x^2 + y^2} & \text{khi } (x, y) \neq (0, 0) \\ 0 & \text{khi } (x, y) = (0, 0) \end{cases}`,
          goalSummary: 'Kiểm tra sự tồn tại của giới hạn khi (x, y) → (0, 0) bằng hai đường đi dọc trục Ox và trục Oy để chứng minh hàm số bị gián đoạn tại (0, 0).',
          finalAnswerLatex: tex`\text{Hàm số gián đoạn tại } (0, 0) \text{ (vì } \nexists \lim_{(x,y)\to(0,0)} f(x, y)\text{)}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Ghi nhận giá trị hàm tại (0, 0) và nhận diện bậc phân thức',
              actionTag: 'Phân tích tại điểm ghép',
              latex: tex`f(0, 0) = 0; \qquad \text{Xét } L = \lim_{(x,y)\to(0,0)} \frac{\hlT{x^2 - y^2}}{\hlT{x^2 + y^2}} \quad (\text{tử bậc } 2 = \text{mẫu bậc } 2)`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Tại $(0,0)$ đề bài cho $f(0,0) = 0$. Muốn biết hàm có liên tục hay không, ta xét giới hạn của nhánh $(x,y) \neq (0,0)$. Nhận thấy tử $x^2 - y^2$ và mẫu $x^2 + y^2$ đều đồng bậc $2$, nên ta nghi ngờ giới hạn này KHÔNG tồn tại!`,
              narrationText: 'Bước một, đề bài cho f tại 0, 0 bằng 0. Quan sát nhánh trên khi x, y khác 0, 0, ta thấy cả tử số x bình trừ y bình và mẫu số x bình cộng y bình đều có bậc 2, nên nghi ngờ giới hạn tại 0, 0 không tồn tại.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch1-continuity-parameter',
                  role: 'primary',
                  whyUsed: 'Muốn xét liên tục tại (0, 0) trước hết phải kiểm tra sự tồn tại của giới hạn tại (0, 0).',
                  mappings: [
                    { symbolLatex: tex`f(0, 0)`, expressionLatex: tex`0`, note: 'Giá trị hàm tại gốc tọa độ' }
                  ]
                },
                {
                  formulaId: 'tcc2-ch1-limit-nonexistence-paths',
                  role: 'related',
                  whyUsed: 'Phân thức đồng bậc 2 gợi ý chọn hai đường đi khác nhau qua gốc O.',
                  mappings: [
                    { symbolLatex: tex`f(x, y)`, expressionLatex: tex`\frac{x^2 - y^2}{x^2 + y^2}`, note: 'Phân thức đồng bậc 2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tử $x^2 - y^2$ và mẫu $x^2 + y^2$ cùng bậc $2$.`,
                whyThisStep: tex`Nếu giới hạn không tồn tại thì hàm số lập tức gián đoạn mà không cần tính thêm gì nữa.`,
                pitfallToAvoid: tex`Đừng thấy $x^2$ với $-y^2$ đối xứng trái dấu rồi đoán bừa giới hạn bằng $0$ khớp với $f(0,0) = 0$!`
              }
            },
            {
              stepIndex: 2,
              title: 'Chọn đường đi thứ nhất dọc theo trục hoành Ox (y = 0)',
              actionTag: 'Chọn đường đi y = 0',
              latex: tex`\text{Đường đi } \Gamma_1:\; \hlM{y = 0},\; x \to 0 \; (x \neq 0) \implies (x, 0) \to (0, 0)`,
              transitionLabel: 'Cho điểm tiến về O dọc trục Ox',
              explanation: tex`Với biểu thức $x^2 - y^2$, hai đường đi đơn giản nhất mà không cần dùng tới tham số $k$ chính là hai trục tọa độ! Trước hết ta cho $(x,y) \to (0,0)$ dọc theo trục hoành $Ox$ ($y = 0, x \neq 0$).`,
              narrationText: 'Bước hai, ta chọn đường đi thứ nhất là trục hoành O x có phương trình y bằng 0 với x khác 0 tiến về 0.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch1-limit-nonexistence-paths',
                  role: 'related',
                  whyUsed: 'Chọn đường thẳng đặc biệt y = 0 (ứng với k = 0) đi qua (0, 0).',
                  mappings: [
                    { symbolLatex: tex`\Gamma_1`, expressionLatex: tex`y = 0`, note: 'Trục hoành Ox' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tử số có $x^2$ mang dấu dương và $-y^2$ mang dấu âm.`,
                whyThisStep: tex`Cho $y = 0$ sẽ giữ lại phần dương $+x^2$, còn lát nữa cho $x = 0$ sẽ giữ lại phần âm $-y^2$ — trái dấu nhau ngay lập tức!`,
                pitfallToAvoid: tex`Nhớ ghi $x \neq 0$ để điểm $(x, 0) \neq (0, 0)$, đảm bảo được phép dùng công thức ở nhánh thứ nhất.`
              }
            },
            {
              stepIndex: 3,
              title: 'Tính giới hạn L₁ dọc theo đường đi y = 0',
              actionTag: 'Tính giới hạn dọc Ox',
              latex: tex`L_1 = \lim_{x \to 0} f(x, \hlA{0}) = \lim_{x \to 0} \frac{x^2 - \hlA{0}^2}{x^2 + \hlA{0}^2} = \lim_{x \to 0} \frac{\hlC{x^2}}{\hlC{x^2}} = \hlR{1}`,
              transitionLabel: 'Thay y = 0 và rút gọn x²/x²',
              explanation: tex`Thay $y = 0$ vào biểu thức nhánh trên: tử còn $x^2$, mẫu còn $x^2$. Vì $x \neq 0$ nên $\frac{x^2}{x^2} = 1$, suy ra giới hạn dọc trục hoành bằng $L_1 = 1$.`,
              narrationText: 'Bước ba, thay y bằng 0 vào phân thức, ta được x bình chia x bình. Rút gọn x bình khác 0 thu được giới hạn thứ nhất L 1 bằng 1.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Rút gọn phân thức có tử bằng mẫu khác 0: x^2 / x^2 = 1.',
                  mappings: [
                    { symbolLatex: tex`\frac{A}{A}`, expressionLatex: tex`\frac{x^2}{x^2} = 1`, note: 'Với x ≠ 0' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Ngay ở đường đi đầu tiên ta đã thấy $L_1 = 1 \neq f(0,0) = 0$ rồi!`,
                whyThisStep: tex`Dù $L_1 = 1 \neq f(0,0)$ đã đủ kết luận không liên tục, ta tính thêm $L_2$ dọc trục $Oy$ để chỉ rõ sâu hơn bản chất giới hạn không hề tồn tại.`,
                pitfallToAvoid: tex`Phải rút gọn $\frac{x^2}{x^2} = 1$ TRƯỚC khi cho $x \to 0$ (đừng thay $x = 0$ vào $\frac{x^2}{x^2}$ lại quay về $\frac{0}{0}$).`
              }
            },
            {
              stepIndex: 4,
              title: 'Chọn đường đi thứ hai dọc theo trục tung Oy (x = 0)',
              actionTag: 'Chọn đường đi x = 0',
              latex: tex`\text{Đường đi } \Gamma_2:\; \hlM{x = 0},\; y \to 0 \; (y \neq 0) \implies (0, y) \to (0, 0)`,
              transitionLabel: 'Cho điểm tiến về O dọc trục Oy',
              explanation: tex`Tiếp theo, ta cho điểm $M(x,y)$ tiến về gốc $O(0,0)$ dọc theo trục tung $Oy$ (tức $x = 0$ và $y \to 0$ với $y \neq 0$).`,
              narrationText: 'Bước bốn, chọn đường đi thứ hai dọc theo trục tung O y có phương trình x bằng 0 với y khác 0 tiến về 0.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch1-limit-nonexistence-paths',
                  role: 'related',
                  whyUsed: 'Chọn đường thẳng thứ hai qua gốc tọa độ O(0, 0).',
                  mappings: [
                    { symbolLatex: tex`\Gamma_2`, expressionLatex: tex`x = 0`, note: 'Trục tung Oy' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Trục $Oy$ ($x = 0$) không nằm trong họ $y = kx$, nên thử riêng $x = 0$ là thói quen cực kỳ tốt.`,
                whyThisStep: tex`Tạo đường đi đối nghịch hoàn toàn với trục $Ox$.`,
                pitfallToAvoid: tex`Đảm bảo $y \neq 0$ để điểm $(0, y)$ nằm trên miền của nhánh công thức thứ nhất.`
              }
            },
            {
              stepIndex: 5,
              title: 'Tính giới hạn L₂ dọc theo đường đi x = 0',
              actionTag: 'Tính giới hạn dọc Oy',
              latex: tex`L_2 = \lim_{y \to 0} f(\hlA{0}, y) = \lim_{y \to 0} \frac{\hlA{0}^2 - y^2}{\hlA{0}^2 + y^2} = \lim_{y \to 0} \frac{-\hlC{y^2}}{\hlC{y^2}} = \hlR{-1}`,
              transitionLabel: 'Thay x = 0 và rút gọn -y²/y²',
              explanation: tex`Thay $x = 0$ vào biểu thức nhánh trên: tử số còn $0 - y^2 = -y^2$, mẫu số còn $0 + y^2 = y^2$. Rút gọn $y^2 \neq 0$ ta thu được $\frac{-1}{1} = -1$, nên $L_2 = -1$.`,
              narrationText: 'Bước năm, thay x bằng 0 vào phân thức được âm y bình chia dương y bình. Rút gọn y bình khác 0 ta được giới hạn thứ hai L 2 bằng âm 1.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-mul',
                  role: 'prerequisite',
                  whyUsed: 'Phép chia hai số trái dấu (-y^2)/(+y^2) cho kết quả âm -1.',
                  mappings: [
                    { symbolLatex: tex`\frac{-A}{+A}`, expressionLatex: tex`\frac{-y^2}{y^2} = -1`, note: 'Chú ý dấu âm trước y^2 ở tử' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dấu trừ đứng trước $y^2$ trên tử số không bị bình phương làm mất dấu (vì là $-(y^2)$ chứ không phải $(-y)^2$).`,
                whyThisStep: tex`Thu được con số $L_2 = -1$ khác hẳn $L_1 = 1$.`,
                pitfallToAvoid: tex`Đừng nhìn nhầm $-y^2$ thành $(-y)^2 = +y^2$!`
              }
            },
            {
              stepIndex: 6,
              title: 'So sánh L₁ ≠ L₂ và kết luận hàm số gián đoạn tại (0, 0)',
              actionTag: 'Kết luận gián đoạn',
              latex: tex`L_1 = 1 \neq -1 = L_2 \implies \hlR{\nexists \lim_{(x,y)\to(0,0)} f(x, y)} \implies \hlR{f \text{ gián đoạn tại } (0, 0)}`,
              transitionLabel: '1 ≠ -1 ⇒ không tồn tại lim ⇒ gián đoạn',
              explanation: tex`Vì hai đường đi qua $(0,0)$ cho hai kết quả giới hạn khác nhau ($1 \neq -1$) nên không tồn tại $\lim_{(x,y)\to(0,0)} f(x,y)$. Vi phạm điều kiện tồn tại giới hạn, ta kết luận hàm số $f(x,y)$ gián đoạn tại gốc tọa độ $(0,0)$ (và dù có đổi $f(0,0)$ thành bất kỳ số nào khác $0$ thì hàm vẫn gián đoạn!).`,
              narrationText: 'Bước sáu, vì giới hạn dọc trục hoành bằng 1 khác với giới hạn dọc trục tung bằng âm 1 nên giới hạn của hàm số tại 0, 0 không tồn tại. Vậy hàm số bị gián đoạn tại điểm 0, 0.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch1-continuity-parameter',
                  role: 'primary',
                  whyUsed: 'Không tồn tại giới hạn tại (0, 0) suy ra hàm số gián đoạn (không thể khử) tại (0, 0).',
                  mappings: [
                    { symbolLatex: tex`L_1 \neq L_2`, expressionLatex: tex`1 \neq -1`, note: 'Mâu thuẫn hai hướng tiến về tâm' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mặt đồ thị dọc trục $Ox$ có độ cao $+1$, dọc trục $Oy$ tụt xuống độ cao $-1$ ngay sát gốc $O$.`,
                whyThisStep: tex`Tấm thảm đồ thị bị "xé rách" chênh nhau $2$ đơn vị độ cao ngay tại tâm, nên không một giá trị đơn lẻ $f(0,0)$ nào vá liền được vết rách đó!`,
                pitfallToAvoid: tex`Nếu đề hỏi "Tìm $m$ để hàm trên liên tục khi thay $f(0,0) = m$", đáp án chuẩn phải là: "Không tồn tại $m \in \mathbb{R}$".`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc2-ch1-q-cont-01',
          question: tex`Tìm tham số $m$ để hàm số $f(x,y) = \begin{cases} \frac{e^{x^2 + y^2} - 1}{x^2 + y^2} & \text{khi } (x,y) \neq (0,0) \\ m & \text{khi } (x,y) = (0,0) \end{cases}$ liên tục trên toàn mặt phẳng $\mathbb{R}^2$.`,
          options: [
            tex`$m = 0$`,
            tex`$m = 1$`,
            tex`$m = e$`,
            tex`Không tồn tại $m$`
          ],
          correctIndex: 1,
          explanation: tex`Đặt $u = x^2 + y^2 \to 0^+$ khi $(x,y) \to (0,0)$. Áp dụng VCB tương đương $e^u - 1 \sim u$, ta có $\lim_{u\to 0^+} \frac{e^u - 1}{u} = 1$. Để hàm liên tục tại $(0,0)$ thì $f(0,0) = m = 1$.`
        },
        {
          id: 'tcc2-ch1-q-cont-02',
          question: tex`Cho hàm số $f(x,y) = \begin{cases} \frac{2xy}{x^2 + y^2} & \text{khi } (x,y) \neq (0,0) \\ m & \text{khi } (x,y) = (0,0) \end{cases}$. Có bao nhiêu giá trị thực của $m$ để hàm số liên tục tại $(0,0)$?`,
          options: [
            tex`$0$ (không tồn tại $m$)`,
            tex`$1$ giá trị ($m = 0$)`,
            tex`$2$ giá trị ($m = 1$ và $m = -1$)`,
            tex`Vô số giá trị của $m$`
          ],
          correctIndex: 0,
          explanation: tex`Khi $(x,y) \to (0,0)$ dọc theo $y = kx$, giới hạn bằng $\frac{2k}{1 + k^2}$ phụ thuộc vào $k$ (với $k=0$ ra $0$, với $k=1$ ra $1$). Do $\lim_{(x,y)\to(0,0)} f(x,y)$ không tồn tại nên không có giá trị $m$ nào làm hàm liên tục tại $(0,0)$.`
        }
      ]
    }
  ];

  if (typeof window !== 'undefined' && window.MathRegistry) {
    window.MathRegistry.registerFormulas(FORMULAS);
  }
})();
