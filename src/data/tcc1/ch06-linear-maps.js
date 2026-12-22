(function () {
  'use strict';
  const tex = String.raw;

  const FORMULAS = [
    // =========================================================================
    // 1. ĐỊNH NGHĨA ÁNH XẠ TUYẾN TÍNH, NHÂN KER(f) VÀ ẢNH IM(f)
    // =========================================================================
    {
      id: 'tcc1-ch6-linear-map-ker-im',
      kind: 'main',
      courseId: 'tcc1',
      chapterId: 'tcc1-ch6-linear-maps',
      order: 1,
      title: 'Định nghĩa Ánh xạ tuyến tính, Nhân Ker(f) và Ảnh Im(f)',
      shortTitle: 'Ánh xạ tuyến tính, Ker(f) & Im(f)',
      level: 'co-ban',
      universityTopic: 'Đại số tuyến tính — Ánh xạ tuyến tính, Nhân & Không gian ảnh',
      formulaLatex: tex`f(\alpha u + \beta v) = \alpha f(u) + \beta f(v); \quad \operatorname{Ker}(f) = \{u \in V \mid f(u) = 0_W\}; \quad \operatorname{Im}(f) = \{f(u) \mid u \in V\}`,
      conditionsLatex: tex`V, W \text{ là hai không gian vector trên cùng trường số } \mathbb{K} \text{ (thường là } \mathbb{R}\text{)}; \; \forall u, v \in V, \; \forall \alpha, \beta \in \mathbb{K}`,
      plainLanguage: tex`Ánh xạ tuyến tính là chiếc máy biến đổi vector "trung thực tuyệt đối" với hai phép toán cơ bản: tổng của đầu vào biến thành tổng của đầu ra, phóng đại đầu vào bao nhiêu lần thì đầu ra phóng đại đúng bấy nhiêu lần. Nhân $\operatorname{Ker}(f)$ là "hố đen" gom tất cả các vector đầu vào bị máy nghiền nát về vector không $0_W$; còn Ảnh $\operatorname{Im}(f)$ là toàn bộ vùng không gian đích mà đầu ra của máy có thể vươn tới được.`,
      miniExampleLatex: tex`f(x_1, x_2) = (x_1 - x_2, 0) \implies \operatorname{Ker}(f) = \{(t, t) \mid t \in \mathbb{R}\}, \quad \operatorname{Im}(f) = \{(s, 0) \mid s \in \mathbb{R}\}`,
      miniExampleNote: tex`Mọi vector dạng $(t, t)$ đều bị $f$ ép về $(0, 0)$, còn đầu ra luôn nằm trên trục hoành $(s, 0)$.`,
      variants: [
        {
          title: 'Tách thành 2 điều kiện kiểm tra rời (Cộng tính & Thuần nhất)',
          latex: tex`\begin{cases} f(u + v) = f(u) + f(v), & \forall u, v \in V \\ f(\alpha u) = \alpha f(u), & \forall u \in V, \; \forall \alpha \in \mathbb{R} \end{cases}`,
          note: tex`Tương đương hoàn toàn với điều kiện gộp $f(\alpha u + \beta v) = \alpha f(u) + \beta f(v)$.`
        },
        {
          title: 'Dấu hiệu bác bỏ nhanh một ánh xạ KHÔNG tuyến tính',
          latex: tex`f(0_V) \neq 0_W \implies f \text{ chắc chắn KHÔNG phải là ánh xạ tuyến tính!}`,
          note: tex`Ngoài ra, hễ công thức chứa hằng số cộng thêm (như $x_1 + 1$), mũ khác $1$ ($x_1^2$), trị tuyệt đối $|x_1|$, tích hai biến $x_1 x_2$ hay $\sin x_1$ thì đều KHÔNG tuyến tính.`
        },
        {
          title: 'Tiêu chuẩn Đơn ánh và Toàn ánh qua Ker(f) & Im(f)',
          latex: tex`f \text{ đơn ánh} \iff \operatorname{Ker}(f) = \{0_V\}; \qquad f \text{ toàn ánh} \iff \operatorname{Im}(f) = W`,
          note: tex`Để chứng minh ánh xạ tuyến tính $f$ đơn ánh, chỉ cần giải $f(u) = 0_W$ và chỉ ra nghiệm duy nhất là $u = 0_V$!`
        },
        {
          title: 'Hệ sinh của không gian ảnh Im(f)',
          latex: tex`V = \operatorname{span}\{e_1, e_2, \dots, e_n\} \implies \operatorname{Im}(f) = \operatorname{span}\{f(e_1), f(e_2), \dots, f(e_n)\}`,
          note: tex`Lưu ý $\{f(e_1), \dots, f(e_n)\}$ mới chỉ là HỆ SINH của $\operatorname{Im}(f)$; phải loại bỏ các vector phụ thuộc tuyến tính mới thu được cơ sở của $\operatorname{Im}(f)$!`
        }
      ],
      patternRecognition: [
        tex`Đề bài hỏi "Ánh xạ nào sau đây là ánh xạ tuyến tính?" hoặc yêu cầu chứng minh $f$ tuyến tính.`,
        tex`Đề bài yêu cầu tìm cơ sở và số chiều của $\operatorname{Ker}(f)$ (nhân) và $\operatorname{Im}(f)$ (ảnh).`,
        tex`Đề bài hỏi ánh xạ tuyến tính $f$ có phải là đơn ánh hay toàn ánh không.`
      ],
      patternKeywords: [
        'anh xa tuyen tinh',
        'nhan cua anh xa',
        'Ker(f)',
        'Im(f)',
        'khong gian anh',
        'don anh',
        'toan anh'
      ],
      examTips: [
        tex`Làm trắc nghiệm nhận diện ánh xạ tuyến tính trong 3 giây: thay thử $x = (0, 0, \dots, 0)$ xem $f(0)$ có bằng $0$ không; sau đó kiểm tra từng thành phần tọa độ phải là đa thức bậc nhất thuần nhất $a_1 x_1 + a_2 x_2 + \dots + a_n x_n$ (không có số tự do!).`,
        tex`Khi tìm cơ sở của $\operatorname{Im}(f)$ cho $f: \mathbb{R}^n \to \mathbb{R}^m$, bạn chỉ cần tính $f(e_1), \dots, f(e_n)$ (chính là các cột hệ số của từng biến $x_1, \dots, x_n$), xếp chúng thành các dòng của ma trận rồi khử Gauss về bậc thang: các dòng khác $0$ tạo thành một cơ sở của $\operatorname{Im}(f)$!`
      ],
      classicMistakes: [
        tex`Thấy $f(0_V) = 0_W$ liền kết luận ngay $f$ là ánh xạ tuyến tính! Sai lầm chết người: ví dụ $f(x_1, x_2) = (x_1^2, x_2)$ vẫn có $f(0, 0) = (0, 0)$ nhưng $f(2, 0) = (4, 0) \neq 2 f(1, 0)$. Điều kiện $f(0) = 0$ chỉ là điều kiện cần để LOẠI đáp án sai!`,
        tex`Kết luận ngay tập $\{f(e_1), f(e_2), f(e_3)\}$ là cơ sở của $\operatorname{Im}(f)$ mà quên kiểm tra tính độc lập tuyến tính (ví dụ trong $\mathbb{R}^2$ không bao giờ có cơ sở gồm 3 vector!).`,
        tex`Nhầm lẫn không gian chứa $\operatorname{Ker}(f)$ và $\operatorname{Im}(f)$: nhớ kỹ $\operatorname{Ker}(f) \subseteq V$ (nằm ở tập nguồn), còn $\operatorname{Im}(f) \subseteq W$ (nằm ở tập đích)!`
      ],
      prerequisiteIds: [
        'pre-alg-distribute-factor',
        'pre-arith-sign-add',
        'pre-alg-transpose',
        'pre-eq-linear-ineq'
      ],
      relatedFormulaIds: [
        'tcc1-ch6-rank-nullity-theorem',
        'tcc1-ch6-matrix-of-linear-map'
      ],
      workedExamples: [
        {
          id: 'tcc1-ch6-ex-verify-linear-1',
          difficulty: 'de',
          title: 'Chứng minh một ánh xạ f: R² → R² là ánh xạ tuyến tính bằng định nghĩa',
          problemStatement: tex`Chứng minh rằng ánh xạ $f: \mathbb{R}^2 \to \mathbb{R}^2$ xác định bởi $f(x_1, x_2) = (2x_1 - x_2, \; x_1 + 3x_2)$ là một ánh xạ tuyến tính.`,
          problemLatex: tex`f(x_1, x_2) = (2x_1 - x_2, \; x_1 + 3x_2) \implies \text{Chứng minh } f(\alpha u + \beta v) = \alpha f(u) + \beta f(v)`,
          goalSummary: 'Lấy u, v bất kỳ trong R² và α, β thực bất kỳ, tính tọa độ αu + βv, thế vào công thức f rồi nhân phân phối và gom nhóm ngược lại thành αf(u) + βf(v).',
          finalAnswerLatex: tex`f(\alpha u + \beta v) = \alpha f(u) + \beta f(v), \; \forall u, v \in \mathbb{R}^2, \; \forall \alpha, \beta \in \mathbb{R} \implies f \text{ là ánh xạ tuyến tính}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Gọi tọa độ hai vector bất kỳ u, v ∈ R² và hai số thực α, β ∈ R',
              actionTag: 'Khai báo phần tử tổng quát',
              latex: tex`\forall u = \hlA{(x_1, x_2)}, \; v = \hlA{(y_1, y_2)} \in \mathbb{R}^2, \qquad \forall \alpha, \beta \in \mathbb{R}`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Để chứng minh bằng định nghĩa tổng quát, ta tuyệt đối không được lấy số cụ thể mà phải gọi tọa độ chữ tổng quát $u = (x_1, x_2)$ và $v = (y_1, y_2)$.`,
              narrationText: 'Bước 1: Lấy hai vector bất kỳ u có tọa độ x1, x2 và v có tọa độ y1, y2 trong R2 cùng hai số thực alpha, beta bất kỳ.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch6-linear-map-ker-im',
                  role: 'primary',
                  whyUsed: 'Thiết lập các phần tử tổng quát theo đúng định nghĩa ánh xạ tuyến tính.',
                  mappings: [
                    { symbolLatex: tex`u`, expressionLatex: tex`(x_1, x_2)` },
                    { symbolLatex: tex`v`, expressionLatex: tex`(y_1, y_2)` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Bài toán tự luận yêu cầu "Chứng minh f là ánh xạ tuyến tính".',
                whyThisStep: 'Dùng tiêu chuẩn gộp f(αu + βv) = αf(u) + βf(v) giúp gộp 2 bài chứng minh cộng tính và thuần nhất làm một.',
                pitfallToAvoid: 'Không được lấy ví dụ số như u = (1, 2), v = (3, 4) để chứng minh tính chất đúng với mọi vector!'
              }
            },
            {
              stepIndex: 2,
              title: 'Tính tọa độ của tổ hợp tuyến tính đầu vào αu + βv',
              actionTag: 'Tính αu + βv',
              latex: tex`\alpha u + \beta v = \alpha(x_1, x_2) + \beta(y_1, y_2) = (\hlR{\alpha x_1 + \beta y_1}, \; \hlR{\alpha x_2 + \beta y_2})`,
              transitionLabel: 'Nhân vô hướng và cộng hai vector',
              explanation: tex`Hoành độ mới của đầu vào là $X_1 = \alpha x_1 + \beta y_1$, còn tung độ mới là $X_2 = \alpha x_2 + \beta y_2$.`,
              narrationText: 'Bước 2: Tính tọa độ của tổ hợp đầu vào alpha u cộng beta v: hoành độ là alpha x1 cộng beta y1, tung độ là alpha x2 cộng beta y2.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Nhân số thực α, β vào từng tọa độ rồi cộng tương ứng.',
                  mappings: [
                    { symbolLatex: tex`X_1`, expressionLatex: tex`\alpha x_1 + \beta y_1`, note: 'Thành phần thứ nhất' },
                    { symbolLatex: tex`X_2`, expressionLatex: tex`\alpha x_2 + \beta y_2`, note: 'Thành phần thứ hai' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Cần đưa tổ hợp αu + βv vào bên trong hàm f.',
                whyThisStep: 'Gom thành một bộ 2 tọa độ rõ ràng để bước sau thế vào vị trí x₁ và x₂ của công thức f.',
                pitfallToAvoid: 'Chú ý ghép đúng x₁ với y₁ ở tọa độ đầu, x₂ với y₂ ở tọa độ sau.'
              }
            },
            {
              stepIndex: 3,
              title: 'Thay bộ tọa độ mới vào quy tắc ánh xạ f(X₁, X₂) = (2X₁ − X₂, X₁ + 3X₂)',
              actionTag: 'Thế vào công thức f',
              latex: tex`f(\alpha u + \beta v) = \big(2(\hlT{\alpha x_1 + \beta y_1}) - (\hlT{\alpha x_2 + \beta y_2}), \; (\hlT{\alpha x_1 + \beta y_1}) + 3(\hlT{\alpha x_2 + \beta y_2})\big)`,
              transitionLabel: 'Thay X₁ và X₂ vào công thức đề bài',
              explanation: tex`Ở đâu trong công thức $f(x_1, x_2) = (2x_1 - x_2, x_1 + 3x_2)$ có $x_1$ ta thay bằng $(\alpha x_1 + \beta y_1)$, ở đâu có $x_2$ ta thay bằng $(\alpha x_2 + \beta y_2)$.`,
              narrationText: 'Bước 3: Thay hoành độ và tung độ của tổ hợp vừa tìm được vào công thức của ánh xạ f, nhớ đóng mở ngoặc đơn đầy đủ quanh từng cụm.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch6-linear-map-ker-im',
                  role: 'primary',
                  whyUsed: 'Tính vế trái f(αu + βv) theo quy tắc ánh xạ đề cho.',
                  mappings: [
                    { symbolLatex: tex`2X_1 - X_2`, expressionLatex: tex`2(\alpha x_1 + \beta y_1) - (\alpha x_2 + \beta y_2)` },
                    { symbolLatex: tex`X_1 + 3X_2`, expressionLatex: tex`(\alpha x_1 + \beta y_1) + 3(\alpha x_2 + \beta y_2)` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Có dấu trừ đứng trước cụm X₂ = (αx₂ + βy₂).',
                whyThisStep: 'Đặt ngoặc đơn bảo vệ (αx₂ + βy₂) giúp không quên đổi dấu số hạng thứ hai khi phá ngoặc!',
                pitfallToAvoid: 'Viết thiếu ngoặc thành -αx₂ + βy₂ là lỗi sai dấu phổ biến nhất ở bước này.'
              }
            },
            {
              stepIndex: 4,
              title: 'Nhân phân phối và phá ngoặc đổi dấu trên cả hai tọa độ',
              actionTag: 'Khai triển phá ngoặc',
              latex: tex`f(\alpha u + \beta v) = (\hlR{2\alpha x_1 + 2\beta y_1 - \alpha x_2 - \beta y_2}, \; \hlR{\alpha x_1 + \beta y_1 + 3\alpha x_2 + 3\beta y_2})`,
              transitionLabel: 'Nhân 2, đổi dấu ngoặc trừ và nhân 3',
              explanation: tex`Phá ngoặc: $2(\alpha x_1 + \beta y_1) = 2\alpha x_1 + 2\beta y_1$; $-(\alpha x_2 + \beta y_2) = -\alpha x_2 - \beta y_2$; và $3(\alpha x_2 + \beta y_2) = 3\alpha x_2 + 3\beta y_2$.`,
              narrationText: 'Bước 4: Nhân phân phối và phá ngoặc đổi dấu: hoành độ thành 2 alpha x1 cộng 2 beta y1 trừ alpha x2 trừ beta y2; tung độ thành alpha x1 cộng beta y1 cộng 3 alpha x2 cộng 3 beta y2.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Nhân phân phối a(b + c) = ab + ac.',
                  mappings: [
                    { symbolLatex: tex`2(\alpha x_1 + \beta y_1)`, expressionLatex: tex`2\alpha x_1 + 2\beta y_1` },
                    { symbolLatex: tex`3(\alpha x_2 + \beta y_2)`, expressionLatex: tex`3\alpha x_2 + 3\beta y_2` }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Phá ngoặc có dấu trừ đằng trước: -(A + B) = -A - B.',
                  mappings: [
                    { symbolLatex: tex`-(\alpha x_2 + \beta y_2)`, expressionLatex: tex`-\alpha x_2 - \beta y_2` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Các ngoặc đơn đã sẵn sàng để khai triển.',
                whyThisStep: 'Phải bung rời từng hạng tử ra thì mới đảo vị trí gom nhóm theo α và β được.',
                pitfallToAvoid: 'Kiểm tra kỹ dấu trừ trước βy₂ ở hoành độ!'
              }
            },
            {
              stepIndex: 5,
              title: 'Giao hoán gom các hạng tử chứa α về một nhóm, chứa β về một nhóm',
              actionTag: 'Gom nhóm theo α và β',
              latex: tex`f(\alpha u + \beta v) = \big((\hlA{2\alpha x_1 - \alpha x_2}) + (\hlM{2\beta y_1 - \beta y_2}), \; (\hlA{\alpha x_1 + 3\alpha x_2}) + (\hlM{\beta y_1 + 3\beta y_2})\big)`,
              transitionLabel: 'Nhóm hạng tử chứa α và hạng tử chứa β',
              explanation: tex`Ở mỗi tọa độ, ta xếp các hạng tử đi với $x$ (chứa $\alpha$) đứng cạnh nhau và các hạng tử đi với $y$ (chứa $\beta$) đứng cạnh nhau.`,
              narrationText: 'Bước 5: Giao hoán để gom các số hạng chứa alpha vào một nhóm và các số hạng chứa beta vào nhóm còn lại trên cả hoành độ lẫn tung độ.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Giao hoán và kết hợp các số hạng mang theo đúng dấu đứng trước chúng.',
                  mappings: [
                    { symbolLatex: tex`\text{Nhóm }\alpha`, expressionLatex: tex`(2\alpha x_1 - \alpha x_2, \; \alpha x_1 + 3\alpha x_2)` },
                    { symbolLatex: tex`\text{Nhóm }\beta`, expressionLatex: tex`(2\beta y_1 - \beta y_2, \; \beta y_1 + 3\beta y_2)` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Đích đến vế phải là αf(u) + βf(v).',
                whyThisStep: 'Nhìn vào đích đến αf(u) + βf(v), ta biết chắc chắn phải tách đôi phần của u và phần của v.',
                pitfallToAvoid: 'Khi đổi chỗ -αx₂ lên cạnh 2αx₁, phải mang theo cả dấu trừ của nó!'
              }
            },
            {
              stepIndex: 6,
              title: 'Tách thành tổng hai vector, đặt α, β ra ngoài và kết luận',
              actionTag: 'Đặt nhân tử chung α, β',
              latex: tex`f(\alpha u + \beta v) = \hlA{\alpha}(2x_1 - x_2, \; x_1 + 3x_2) + \hlM{\beta}(2y_1 - y_2, \; y_1 + 3y_2) = \hlR{\alpha f(u) + \beta f(v)}`,
              transitionLabel: 'Tách vector và rút α, β ra ngoài',
              explanation: tex`Tách tổng tọa độ thành tổng của hai vector rồi rút $\alpha$ khỏi vector thứ nhất, rút $\beta$ khỏi vector thứ hai, ta thu được đúng $\alpha f(u) + \beta f(v)$. Vậy $f$ là ánh xạ tuyến tính!`,
              narrationText: 'Bước 6: Tách thành tổng hai vector rồi đặt nhân tử chung alpha và beta ra ngoài, biểu thức trở thành alpha f của u cộng beta f của v. Điều phải chứng minh hoàn tất.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch6-linear-map-ker-im',
                  role: 'primary',
                  whyUsed: 'Khớp hoàn toàn hai vế của định nghĩa f(αu + βv) = αf(u) + βf(v).',
                  mappings: [
                    { symbolLatex: tex`f(u)`, expressionLatex: tex`(2x_1 - x_2, \; x_1 + 3x_2)` },
                    { symbolLatex: tex`f(v)`, expressionLatex: tex`(2y_1 - y_2, \; y_1 + 3y_2)` }
                  ]
                },
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Đặt nhân tử chung α và β ra ngoài từng vector.',
                  mappings: [
                    { symbolLatex: tex`\alpha a + \alpha b`, expressionLatex: tex`\alpha(a + b)` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Biểu thức trong ngoặc đã khớp hệt công thức gốc của f(u) và f(v).',
                whyThisStep: 'Hoàn thành chuỗi biến đổi tương đương từ vế trái sang đúng vế phải của định nghĩa.',
                pitfallToAvoid: 'Nhớ ghi câu kết luận cuối cùng khẳng định tính đúng đắn với mọi u, v và mọi α, β.'
              }
            }
          ]
        },
        {
          id: 'tcc1-ch6-ex-ker-im-2',
          difficulty: 'trung-binh',
          title: 'Tìm cơ sở của Nhân Ker(f) và Ảnh Im(f) của ánh xạ tuyến tính f: R³ → R²',
          problemStatement: tex`Cho ánh xạ tuyến tính $f: \mathbb{R}^3 \to \mathbb{R}^2$ xác định bởi $f(x_1, x_2, x_3) = (x_1 - 2x_2 + x_3, \; 2x_1 - 3x_2 + 5x_3)$. Hãy tìm một cơ sở của $\operatorname{Ker}(f)$, một cơ sở của $\operatorname{Im}(f)$ và xét tính đơn ánh, toàn ánh của $f$.`,
          problemLatex: tex`f(x_1, x_2, x_3) = (x_1 - 2x_2 + x_3, \; 2x_1 - 3x_2 + 5x_3) \implies \text{Cơ sở } \operatorname{Ker}(f) = ?, \; \text{Cơ sở } \operatorname{Im}(f) = ?`,
          goalSummary: 'Giải hệ thuần nhất f(x) = (0, 0) để tìm cơ sở của Ker(f); tính ảnh của 3 vector cơ sở chính tắc rồi rút gọn về hệ độc lập tuyến tính cực đại để tìm cơ sở của Im(f).',
          finalAnswerLatex: tex`\text{Cơ sở } \operatorname{Ker}(f): \{(-7, -3, 1)\} \text{ (không đơn ánh)}; \quad \text{Cơ sở } \operatorname{Im}(f): \{(1, 2), (-2, -3)\} \text{ (toàn ánh)}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Thiết lập hệ phương trình thuần nhất xác định Ker(f)',
              actionTag: 'Lập hệ f(x) = (0, 0)',
              latex: tex`x = (x_1, x_2, x_3) \in \operatorname{Ker}(f) \iff f(x_1, x_2, x_3) = (0, 0) \iff \begin{cases} \hlR{x_1 - 2x_2 + x_3 = 0} \\ \hlR{2x_1 - 3x_2 + 5x_3 = 0} \end{cases}`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Theo định nghĩa, $x \in \operatorname{Ker}(f)$ khi ảnh của nó bằng vector không $(0, 0)$ của không gian đích $\mathbb{R}^2$, tức cả hai thành phần tọa độ của $f(x)$ đồng thời bằng $0$.`,
              narrationText: 'Bước 1: Cho ảnh f của x bằng vector không 0, 0 trong R2, ta thu được hệ hai phương trình tuyến tính thuần nhất ba ẩn x1, x2, x3.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch6-linear-map-ker-im',
                  role: 'primary',
                  whyUsed: 'Áp dụng định nghĩa nhân Ker(f) = {x ∈ R³ | f(x) = 0_{R²}}.',
                  mappings: [
                    { symbolLatex: tex`f(u) = 0_W`, expressionLatex: tex`(x_1 - 2x_2 + x_3, 2x_1 - 3x_2 + 5x_3) = (0, 0)` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Yêu cầu tìm cơ sở của Ker(f).',
                whyThisStep: 'Mọi bài toán tìm Ker(f) đều quy về giải hệ phương trình tuyến tính thuần nhất.',
                pitfallToAvoid: 'Chú ý nghiệm x phải có 3 tọa độ (x₁, x₂, x₃) ∈ R³ dù hệ chỉ có 2 phương trình!'
              }
            },
            {
              stepIndex: 2,
              title: 'Khử Gauss ẩn x₁ ở phương trình thứ hai (lấy PT2 trừ 2 lần PT1)',
              actionTag: 'Khử Gauss d₂ − 2d₁',
              latex: tex`\begin{cases} x_1 - 2x_2 + x_3 = 0 \\ (2x_1 - 3x_2 + 5x_3) - \hlA{2}(x_1 - 2x_2 + x_3) = 0 \end{cases} \iff \begin{cases} x_1 - 2x_2 + x_3 = 0 \\ \hlR{x_2 + 3x_3 = 0} \end{cases}`,
              transitionLabel: 'Lấy dòng 2 trừ 2 lần dòng 1',
              explanation: tex`Khử $2x_1$: $-3x_2 - 2(-2x_2) = -3x_2 + 4x_2 = x_2$; và $5x_3 - 2(x_3) = 3x_3$. Phương trình thứ hai rút gọn đẹp thành $x_2 + 3x_3 = 0$.`,
              narrationText: 'Bước 2: Khử ẩn x1 bằng cách lấy phương trình thứ hai trừ đi 2 lần phương trình thứ nhất, phương trình dưới rút gọn thành x2 cộng 3 x3 bằng 0.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Phá ngoặc trừ số âm: -3x₂ - 2(-2x₂) = -3x₂ + 4x₂ = x₂.',
                  mappings: [
                    { symbolLatex: tex`-3 - (-4)`, expressionLatex: tex`-3 + 4 = 1` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Hệ số trước x₁ ở dòng 1 là 1, ở dòng 2 là 2.',
                whyThisStep: 'Đưa hệ về dạng bậc thang giúp rút các ẩn chính theo ẩn tự do không bao giờ nhầm.',
                pitfallToAvoid: 'Cẩn thận dấu -2 nhân với (-2x₂) thành +4x₂!'
              }
            },
            {
              stepIndex: 3,
              title: 'Rút x₂ và thế ngược tìm x₁ theo ẩn tự do x₃',
              actionTag: 'Thế ngược theo x₃',
              latex: tex`x_2 = \hlR{-3x_3} \implies x_1 - 2(\hlT{-3x_3}) + x_3 = 0 \iff x_1 + 7x_3 = 0 \iff x_1 = \hlR{-7x_3}`,
              transitionLabel: 'Rút x₂ = −3x₃ rồi thế lên phương trình (1)',
              explanation: tex`Từ $x_2 + 3x_3 = 0 \Rightarrow x_2 = -3x_3$. Thế lên phương trình đầu: $x_1 - 2(-3x_3) + x_3 = x_1 + 6x_3 + x_3 = x_1 + 7x_3 = 0 \Rightarrow x_1 = -7x_3$.`,
              narrationText: 'Bước 3: Rút x2 bằng âm 3 x3 rồi thế lên phương trình đầu: x1 cộng 6 x3 cộng x3 bằng 0, suy ra x1 bằng âm 7 x3.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-transpose',
                  role: 'prerequisite',
                  whyUsed: 'Chuyển vế đổi dấu để biểu diễn x₂ và x₁ theo x₃.',
                  mappings: [
                    { symbolLatex: tex`x_1 + 7x_3 = 0`, expressionLatex: tex`x_1 = -7x_3` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Đã có dạng bậc thang với 2 ẩn chính x₁, x₂ và 1 ẩn tự do x₃.',
                whyThisStep: 'Biểu diễn mọi tọa độ theo duy nhất một tham số tự do x₃.',
                pitfallToAvoid: 'Chú ý -2 nhân (-3x₃) là +6x₃, cộng thêm +x₃ thành +7x₃ rồi chuyển vế mới đổi thành -7x₃!'
              }
            },
            {
              stepIndex: 4,
              title: 'Kết luận cơ sở của Ker(f) và xét tính đơn ánh',
              actionTag: 'Kết luận Ker(f)',
              latex: tex`x = (-7t, -3t, t) = t\hlR{(-7, -3, 1)} \;\; (t \in \mathbb{R}) \implies \text{Cơ sở } \operatorname{Ker}(f) \text{ là } \{\hlR{(-7, -3, 1)}\} \neq \{0\}`,
              transitionLabel: 'Đặt x₃ = t và rút vector cơ sở',
              explanation: tex`Đặt $x_3 = t \in \mathbb{R}$, cơ sở của $\operatorname{Ker}(f)$ gồm 1 vector $\{(-7, -3, 1)\}$ ($\dim \operatorname{Ker}(f) = 1$). Vì $\operatorname{Ker}(f) \neq \{(0, 0, 0)\}$ nên $f$ **không phải là đơn ánh**!`,
              narrationText: 'Bước 4: Đặt x3 bằng t, ta rút ra cơ sở của Ker f gồm một vector là âm 7, âm 3, 1. Vì nhân khác không nên ánh xạ f không phải là đơn ánh.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch6-linear-map-ker-im',
                  role: 'primary',
                  whyUsed: 'Kết luận cơ sở của Ker(f) và dùng tiêu chuẩn f đơn ánh ⇔ Ker(f) = {0}.',
                  mappings: [
                    { symbolLatex: tex`\operatorname{Ker}(f)`, expressionLatex: tex`\operatorname{span}\{(-7, -3, 1)\}` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Ker(f) chứa vô số vector khác 0 (ứng với mọi t ≠ 0).',
                whyThisStep: 'Thử lại vào đề: -7 - 2(-3) + 1 = 0 và 2(-7) - 3(-3) + 5(1) = -14 + 9 + 5 = 0 (đúng 100%!).',
                pitfallToAvoid: 'Đừng quên kết luận về tính đơn ánh theo yêu cầu đề bài.'
              }
            },
            {
              stepIndex: 5,
              title: 'Tính ảnh của cơ sở chính tắc R³ để tìm hệ sinh của Im(f)',
              actionTag: 'Tìm hệ sinh Im(f)',
              latex: tex`\begin{cases} f(1, 0, 0) = \hlR{(1, 2)} \\ f(0, 1, 0) = \hlR{(-2, -3)} \\ f(0, 0, 1) = \hlR{(1, 5)} \end{cases} \implies \operatorname{Im}(f) = \operatorname{span}\{(1, 2), (-2, -3), (1, 5)\}`,
              transitionLabel: 'Thay e₁, e₂, e₃ vào f(x₁, x₂, x₃)',
              explanation: tex`Thay lần lượt $e_1 = (1, 0, 0)$, $e_2 = (0, 1, 0)$, $e_3 = (0, 0, 1)$ vào công thức của $f$ (mẹo nhìn nhanh: chính là hệ số đứng trước $x_1$, trước $x_2$ và trước $x_3$!).`,
              narrationText: 'Bước 5: Tính ảnh của ba vector cơ sở chính tắc trong R3, ta thu được hệ sinh của không gian ảnh Im f gồm ba vector trong R2 là 1, 2; âm 2, âm 3; và 1, 5.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch6-linear-map-ker-im',
                  role: 'primary',
                  whyUsed: 'Áp dụng tính chất Im(f) = span{f(e₁), f(e₂), f(e₃)}.',
                  mappings: [
                    { symbolLatex: tex`f(e_1)`, expressionLatex: tex`(1, 2)` },
                    { symbolLatex: tex`f(e_2)`, expressionLatex: tex`(-2, -3)` },
                    { symbolLatex: tex`f(e_3)`, expressionLatex: tex`(1, 5)` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Tìm cơ sở của không gian ảnh Im(f) ⊆ R².',
                whyThisStep: 'Tập 3 vector này trong R² chắc chắn dư thừa (phụ thuộc tuyến tính), nên bước tiếp theo phải trích ra tập con độc lập tuyến tính cực đại!',
                pitfallToAvoid: 'Nếu ghi luôn cả 3 vector này là "cơ sở của Im(f)" thì sẽ bị gạch sai ngay vì dim R² = 2!'
              }
            },
            {
              stepIndex: 6,
              title: 'Chọn hệ con độc lập tuyến tính cực đại làm cơ sở của Im(f) và kết luận toàn ánh',
              actionTag: 'Kết luận cơ sở Im(f)',
              latex: tex`\begin{vmatrix} 1 & -2 \\ 2 & -3 \end{vmatrix} = 1(-3) - (-2)(2) = -3 + 4 = \hlR{1 \neq 0} \implies \text{Cơ sở } \operatorname{Im}(f): \{\hlR{(1, 2), (-2, -3)}\}`,
              transitionLabel: 'Kiểm tra 2 vector đầu độc lập tuyến tính trong R²',
              explanation: tex`Hai vector $(1, 2)$ và $(-2, -3)$ có định thức bằng $1 \neq 0$ (không tỉ lệ) nên độc lập tuyến tính. Trong không gian đích $\mathbb{R}^2$ (số chiều $2$), hệ $2$ vector độc lập tuyến tính sinh ra toàn bộ $\mathbb{R}^2$, nên $\operatorname{Im}(f) = \mathbb{R}^2$ và $f$ **là toàn ánh**!`,
              narrationText: 'Bước 6: Xét hai vector đầu tiên 1, 2 và âm 2, âm 3 có định thức bằng âm 3 cộng 4 bằng 1 khác 0 nên độc lập tuyến tính. Vì không gian đích R2 có chiều bằng 2 nên hai vector này lập thành cơ sở của Im f, đồng thời Im f trùng toàn bộ R2 nên f là toàn ánh.',
              durationMs: 5200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch6-linear-map-ker-im',
                  role: 'primary',
                  whyUsed: 'Rút ra cơ sở 2 vector của Im(f) và kết luận Im(f) = R² nên f toàn ánh.',
                  mappings: [
                    { symbolLatex: tex`\operatorname{Im}(f)`, expressionLatex: tex`\operatorname{span}\{(1, 2), (-2, -3)\} = \mathbb{R}^2` }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-mul',
                  role: 'prerequisite',
                  whyUsed: 'Tính tích hai số âm -(-2)(2) = +4 trong định thức cấp 2.',
                  mappings: [
                    { symbolLatex: tex`-(-2)\cdot 2`, expressionLatex: tex`+4` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Không gian đích là R² chỉ có tối đa 2 vector độc lập tuyến tính.',
                whyThisStep: 'Chỉ cần chỉ ra 2 trong 3 vector sinh không cùng phương là tự động vector thứ 3 biểu diễn được qua 2 vector đó!',
                pitfallToAvoid: 'Cơ sở của Im(f) không duy nhất (bạn chọn {(1, 2), (1, 5)} cũng đúng hoàn toàn).'
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc1-ch6-q-kerim-1',
          question: tex`Trong các ánh xạ $f: \mathbb{R}^2 \to \mathbb{R}^2$ dưới đây, ánh xạ nào LÀ một ánh xạ tuyến tính?`,
          options: [
            tex`f(x_1, x_2) = (x_1 + x_2 + 1, \; 2x_1)`,
            tex`f(x_1, x_2) = (x_1 x_2, \; x_1 - x_2)`,
            tex`f(x_1, x_2) = (3x_1 - 5x_2, \; 0)`,
            tex`f(x_1, x_2) = (|x_1|, \; 2x_2)`
          ],
          correctIndex: 2,
          explanation: tex`Chỉ có $f(x_1, x_2) = (3x_1 - 5x_2, 0)$ có cả hai thành phần đều là tổ hợp bậc nhất thuần nhất của $x_1, x_2$. Đáp án đầu vi phạm $f(0, 0) = (1, 0) \neq (0, 0)$; đáp án hai chứa tích $x_1 x_2$ bậc 2; đáp án cuối chứa trị tuyệt đối $|x_1|$ vi phạm $f(-1, 0) = (1, 0) \neq -f(1, 0)$.`
        },
        {
          id: 'tcc1-ch6-q-kerim-2',
          question: tex`Ánh xạ tuyến tính $f: V \to W$ là một ĐƠN ÁNH khi và chỉ khi điều kiện nào sau đây xảy ra?`,
          options: [
            tex`\operatorname{Im}(f) = W`,
            tex`\operatorname{Ker}(f) = \{0_V\}`,
            tex`\dim \operatorname{Ker}(f) = 1`,
            tex`\operatorname{Ker}(f) = V`
          ],
          correctIndex: 1,
          explanation: tex`Với ánh xạ tuyến tính, $f(u) = f(v) \iff f(u - v) = 0_W \iff u - v \in \operatorname{Ker}(f)$. Do đó $f$ đơn ánh ($u = v$) khi và chỉ khi $\operatorname{Ker}(f)$ chỉ chứa duy nhất vector không $\{0_V\}$ (tức $\dim \operatorname{Ker}(f) = 0$).`
        }
      ]
    },

    // =========================================================================
    // 2. ĐỊNH LÝ SỐ CHIỀU (RANK-NULLITY) CỦA ÁNH XẠ TUYẾN TÍNH
    // =========================================================================
    {
      id: 'tcc1-ch6-rank-nullity-theorem',
      kind: 'main',
      courseId: 'tcc1',
      chapterId: 'tcc1-ch6-linear-maps',
      order: 2,
      title: 'Định lý Số chiều (Rank-Nullity) của Ánh xạ tuyến tính',
      shortTitle: 'Định lý số chiều Rank-Nullity',
      level: 'trung-binh',
      universityTopic: 'Đại số tuyến tính — Định lý bảo toàn số chiều Nhân và Ảnh',
      formulaLatex: tex`\dim \operatorname{Ker}(f) + \dim \operatorname{Im}(f) = \dim V \qquad \big(\text{hay } \operatorname{nullity}(f) + \operatorname{rank}(f) = \dim V\big)`,
      conditionsLatex: tex`f: V \to W \text{ là ánh xạ tuyến tính với không gian nguồn } V \text{ hữu hạn chiều } (\dim V < +\infty)`,
      plainLanguage: tex`Hãy coi $\dim V$ là "tổng ngân sách số chiều" của tập nguồn đưa vào máy $f$: phần số chiều bị máy nghiền nát về $0$ là $\dim \operatorname{Ker}(f)$, còn phần số chiều sống sót đi sang tập đích là $\dim \operatorname{Im}(f)$. Định lý Rank-Nullity là định luật bảo toàn tuyệt đẹp: Số chiều bị mất đi cộng với Số chiều còn sống sót luôn bằng đúng Số chiều ban đầu của tập nguồn $\dim V$ (chứ không phải $\dim W$)!`,
      miniExampleLatex: tex`f: \mathbb{R}^5 \to \mathbb{R}^4 \text{ có } \dim \operatorname{Ker}(f) = 2 \implies \dim \operatorname{Im}(f) = 5 - 2 = 3`,
      miniExampleNote: tex`Tổng vế phải luôn là chiều của tập nguồn $\dim \mathbb{R}^5 = 5$, tuyệt đối không lấy chiều tập đích $4$!`,
      variants: [
        {
          title: 'Hệ quả vàng khi tập nguồn và tập đích CÙNG số chiều (dim V = dim W = n)',
          latex: tex`\dim V = \dim W < \infty \implies \big(f \text{ đơn ánh} \iff f \text{ toàn ánh} \iff f \text{ song ánh (đẳng cấu)}\big)`,
          note: tex`Chỉ đúng khi $\dim V = \dim W$ hữu hạn! Lúc đó chỉ cần chứng minh $\operatorname{Ker}(f) = \{0\}$ (hoặc $\det A \neq 0$) là tự động suy ra $f$ song ánh!`
        },
        {
          title: 'Định lý dưới ngôn ngữ Hệ phương trình tuyến tính thuần nhất Ax = 0',
          latex: tex`A \in M_{m \times n}(\mathbb{R}) \implies \dim(\text{Không gian nghiệm } Ax = 0) + \operatorname{rank}(A) = n \text{ (số ẩn)}`,
          note: tex`Số nghiệm cơ bản $n - r$ cộng với hạng ma trận $r$ luôn bằng số ẩn $n$ (số cột của $A$).`
        },
        {
          title: 'Chặn trên của hạng ánh xạ & Bẫy chiều lệch nhau',
          latex: tex`\operatorname{rank}(f) = \dim \operatorname{Im}(f) \le \min(\dim V, \dim W)`,
          note: tex`Nếu $\dim V > \dim W$ (ví dụ $\mathbb{R}^3 \to \mathbb{R}^2$) thì $\dim \operatorname{Ker}(f) \ge \dim V - \dim W > 0$ nên $f$ KHÔNG BAO GIỜ đơn ánh; nếu $\dim V < \dim W$ thì $f$ KHÔNG BAO GIỜ toàn ánh!`
        }
      ],
      patternRecognition: [
        tex`Đề bài cho ánh xạ tuyến tính $f: V \to W$, biết một trong hai đại lượng $\dim \operatorname{Ker}(f)$ hoặc $\dim \operatorname{Im}(f)$ và hỏi đại lượng còn lại.`,
        tex`Đề bài yêu cầu biện luận theo tham số $m$ để toán tử tuyến tính $f: \mathbb{R}^n \to \mathbb{R}^n$ là đẳng cấu (song ánh).`,
        tex`Câu hỏi lý thuyết hỏi có tồn tại hay không một ánh xạ tuyến tính đơn ánh từ $\mathbb{R}^4 \to \mathbb{R}^3$ hoặc toàn ánh từ $\mathbb{R}^2 \to \mathbb{R}^3$.`
      ],
      patternKeywords: [
        'dinh ly so chieu',
        'Rank-Nullity',
        'hang cua anh xa',
        'so khuyet',
        'dang cau',
        'song anh tuyen tinh',
        'dim Ker + dim Im'
      ],
      examTips: [
        tex`Khi đề bài chỉ hỏi SỐ CHIỀU $\dim \operatorname{Ker}(f)$ và $\dim \operatorname{Im}(f)$ (không bắt tìm cơ sở của cả hai), hãy tìm cái nào dễ hơn trước rồi lấy $\dim V$ trừ đi để ra ngay cái kia trong 2 giây!`,
        tex`Với toán tử $f: \mathbb{R}^n \to \mathbb{R}^n$ chứa tham số $m$, muốn $f$ là đẳng cấu (song ánh), cách nhanh nhất là lập ma trận hệ số $A$ rồi giải điều kiện duy nhất $\det(A) \neq 0$!`
      ],
      classicMistakes: [
        tex`Viết nhầm vế phải thành chiều của không gian đích: $\dim \operatorname{Ker}(f) + \dim \operatorname{Im}(f) = \dim W$ (SAI!). Phải luôn nhớ vế phải là chiều không gian NGUỒN $\dim V$!`,
        tex`Áp dụng nhầm tính chất "đơn ánh $\iff$ toàn ánh" cho ánh xạ giữa hai không gian KHÁC số chiều như $f: \mathbb{R}^2 \to \mathbb{R}^3$.`
      ],
      prerequisiteIds: [
        'pre-alg-transpose',
        'pre-id-diff-squares',
        'pre-eq-linear-ineq',
        'tcc1-ch6-linear-map-ker-im'
      ],
      relatedFormulaIds: [
        'tcc1-ch6-linear-map-ker-im',
        'tcc1-ch6-matrix-of-linear-map'
      ],
      workedExamples: [
        {
          id: 'tcc1-ch6-ex-rank-nullity-1',
          difficulty: 'de',
          title: 'Tìm dim Ker(f), suy ra dim Im(f) và xét tính đẳng cấu của toán tử trên R³',
          problemStatement: tex`Cho ánh xạ tuyến tính $f: \mathbb{R}^3 \to \mathbb{R}^3$ xác định bởi $f(x_1, x_2, x_3) = (x_1 + x_2, \; x_2 + x_3, \; x_1 + 2x_2 + x_3)$. Hãy tìm $\dim \operatorname{Ker}(f)$, dùng định lý số chiều tính $\dim \operatorname{Im}(f)$ và cho biết $f$ có phải là một đẳng cấu không.`,
          problemLatex: tex`f(x_1, x_2, x_3) = (x_1 + x_2, \; x_2 + x_3, \; x_1 + 2x_2 + x_3) \implies \dim \operatorname{Ker}(f), \; \dim \operatorname{Im}(f), \; \text{Đẳng cấu?}`,
          goalSummary: 'Giải hệ thuần nhất f(x) = (0, 0, 0) để tìm cơ sở và số chiều của Ker(f), áp dụng dim Ker(f) + dim Im(f) = 3 để suy ra ngay dim Im(f) và kết luận về tính song ánh.',
          finalAnswerLatex: tex`\dim \operatorname{Ker}(f) = 1, \quad \dim \operatorname{Im}(f) = 2 \implies f \text{ không phải là đẳng cấu}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Lập hệ phương trình tuyến tính thuần nhất tìm Ker(f)',
              actionTag: 'Lập hệ f(x) = (0, 0, 0)',
              latex: tex`x = (x_1, x_2, x_3) \in \operatorname{Ker}(f) \iff \begin{cases} \hlA{x_1 + x_2 = 0} & (1) \\ \hlA{x_2 + x_3 = 0} & (2) \\ \hlT{x_1 + 2x_2 + x_3 = 0} & (3) \end{cases}`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Cho từng thành phần tọa độ của $f(x_1, x_2, x_3)$ bằng $0$, ta được hệ 3 phương trình 3 ẩn.`,
              narrationText: 'Bước 1: Lập hệ ba phương trình thuần nhất cho nhân Ker f bằng cách cho cả ba thành phần tọa độ của f bằng 0.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch6-linear-map-ker-im',
                  role: 'prerequisite',
                  whyUsed: 'Thiết lập hệ phương trình xác định nhân Ker(f).',
                  mappings: [
                    { symbolLatex: tex`f(x) = 0`, expressionLatex: tex`(x_1+x_2, x_2+x_3, x_1+2x_2+x_3) = (0,0,0)` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Quan sát kỹ phương trình thứ (3): x₁ + 2x₂ + x₃.',
                whyThisStep: 'Nhận ra (x₁ + 2x₂ + x₃) chính là tổng của vế trái (1) và vế trái (2)!',
                pitfallToAvoid: 'Đừng vội kết luận 3 phương trình 3 ẩn thì chỉ có nghiệm tầm thường (0, 0, 0).'
              }
            },
            {
              stepIndex: 2,
              title: 'Khử phương trình phụ thuộc tuyến tính thứ ba',
              actionTag: 'Triệt tiêu phương trình dư',
              latex: tex`(3) \iff (x_1 + x_2) + (x_2 + x_3) = 0 \iff \hlC{0 + 0 = 0} \implies \begin{cases} \hlR{x_1 + x_2 = 0} \\ \hlR{x_2 + x_3 = 0} \end{cases}`,
              transitionLabel: 'Lấy PT(3) trừ PT(1) trừ PT(2)',
              explanation: tex`Vì vế trái phương trình $(3)$ bằng tổng của phương trình $(1)$ và $(2)$, khi khử Gauss phương trình $(3)$ biến thành $0 = 0$ và bị loại bỏ, chỉ còn lại $2$ phương trình độc lập.`,
              narrationText: 'Bước 2: Phương trình thứ ba bằng tổng của hai phương trình đầu nên tự động triệt tiêu, hệ rút gọn chỉ còn hai phương trình x1 cộng x2 bằng 0 và x2 cộng x3 bằng 0.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Tách 2x₂ = x₂ + x₂ để nhóm thành (x₁ + x₂) + (x₂ + x₃).',
                  mappings: [
                    { symbolLatex: tex`x_1 + 2x_2 + x_3`, expressionLatex: tex`(x_1 + x_2) + (x_2 + x_3)` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Một dòng của hệ bằng tổng hai dòng kia.',
                whyThisStep: 'Số phương trình độc lập còn 2 trong khi có 3 ẩn, báo hiệu có 3 - 2 = 1 ẩn tự do!',
                pitfallToAvoid: 'Loại bỏ dòng 0 = 0 chứ không phải hệ vô nghiệm (hệ thuần nhất không bao giờ vô nghiệm).'
              }
            },
            {
              stepIndex: 3,
              title: 'Biểu diễn x₁ và x₃ theo ẩn chung x₂',
              actionTag: 'Chuyển vế rút x₁, x₃',
              latex: tex`\begin{cases} x_1 = \hlR{-x_2} \\ x_3 = \hlR{-x_2} \end{cases}`,
              transitionLabel: 'Chuyển x₂ sang vế phải ở cả hai phương trình',
              explanation: tex`Cả hai phương trình đều chứa $x_2$, nên chọn $x_2$ làm ẩn tự do là khôn ngoan nhất: chuyển vế được ngay $x_1 = -x_2$ và $x_3 = -x_2$.`,
              narrationText: 'Bước 3: Chọn x2 làm ẩn tự do chung, chuyển vế đổi dấu ta rút được ngay x1 bằng âm x2 và x3 cũng bằng âm x2.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-transpose',
                  role: 'prerequisite',
                  whyUsed: 'Chuyển +x₂ sang vế phải đổi thành -x₂.',
                  mappings: [
                    { symbolLatex: tex`x_1 + x_2 = 0`, expressionLatex: tex`x_1 = -x_2` },
                    { symbolLatex: tex`x_2 + x_3 = 0`, expressionLatex: tex`x_3 = -x_2` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Biến x₂ xuất hiện trong cả hai phương trình.',
                whyThisStep: 'Đặt biến xuất hiện nhiều nhất làm tham số t giúp giải ra hai biến kia trong 1 dòng.',
                pitfallToAvoid: 'Cẩn thận gán đúng vị trí thứ tự (x₁, x₂, x₃) = (-t, t, -t) ở bước tiếp theo!'
              }
            },
            {
              stepIndex: 4,
              title: 'Xác định cơ sở và số chiều của nhân dim Ker(f)',
              actionTag: 'Suy ra dim Ker(f) = 1',
              latex: tex`x = (-t, t, -t) = t\hlA{(-1, 1, -1)} \;\; (t \in \mathbb{R}) \implies \text{Cơ sở } \operatorname{Ker}(f) = \{(-1, 1, -1)\} \implies \dim \operatorname{Ker}(f) = \hlR{1}`,
              transitionLabel: 'Đặt x₂ = t và đếm số vector cơ sở',
              explanation: tex`Cơ sở của $\operatorname{Ker}(f)$ có đúng $1$ vector khác không là $(-1, 1, -1)$, do đó $\dim \operatorname{Ker}(f) = 1$.`,
              narrationText: 'Bước 4: Đặt x2 bằng t, mọi vector trong nhân đều có dạng t nhân âm 1, 1, âm 1. Vậy cơ sở của Ker f có 1 vector nên số chiều của Ker f bằng 1.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch6-linear-map-ker-im',
                  role: 'prerequisite',
                  whyUsed: 'Số chiều của Ker(f) bằng số vector trong hệ nghiệm cơ bản.',
                  mappings: [
                    { symbolLatex: tex`\dim \operatorname{Ker}(f)`, expressionLatex: tex`1` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Biểu thức nghiệm phụ thuộc đúng 1 tham số tự do t.',
                whyThisStep: 'Có bao nhiêu tham số tự do độc lập thì dim Ker(f) bằng đúng bấy nhiêu!',
                pitfallToAvoid: 'Khi t = 1, nhớ vị trí giữa là x₂ = 1, hai đầu là x₁ = -1 và x₃ = -1.'
              }
            },
            {
              stepIndex: 5,
              title: 'Áp dụng Định lý số chiều Rank-Nullity để tìm dim Im(f)',
              actionTag: 'Dùng Định lý Rank-Nullity',
              latex: tex`\dim \operatorname{Ker}(f) + \dim \operatorname{Im}(f) = \dim \mathbb{R}^3 \iff \hlA{1} + \dim \operatorname{Im}(f) = \hlA{3} \implies \dim \operatorname{Im}(f) = 3 - 1 = \hlR{2}`,
              transitionLabel: 'Thay dim Ker(f) = 1 và dim V = 3',
              explanation: tex`Không cần mất công tìm hệ sinh của $\operatorname{Im}(f)$: nhờ Định lý số chiều $\dim \operatorname{Ker}(f) + \dim \operatorname{Im}(f) = \dim \mathbb{R}^3 = 3$, ta suy ra ngay lập tức $\dim \operatorname{Im}(f) = 3 - 1 = 2$!`,
              narrationText: 'Bước 5: Áp dụng định lý số chiều Rank-Nullity: chiều của Ker f cộng chiều của Im f bằng chiều không gian nguồn R3 bằng 3. Thay 1 vào ta tìm được ngay chiều của Im f bằng 3 trừ 1 bằng 2.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch6-rank-nullity-theorem',
                  role: 'primary',
                  whyUsed: 'Tính trực tiếp dim Im(f) = dim V - dim Ker(f) không cần khử Gauss hệ ảnh.',
                  mappings: [
                    { symbolLatex: tex`\dim V`, expressionLatex: tex`\dim \mathbb{R}^3 = 3` },
                    { symbolLatex: tex`\dim \operatorname{Ker}(f)`, expressionLatex: tex`1` },
                    { symbolLatex: tex`\dim \operatorname{Im}(f)`, expressionLatex: tex`3 - 1 = 2` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Đã biết dim Ker(f) và đề chỉ hỏi con số dim Im(f).',
                whyThisStep: 'Định lý Rank-Nullity tiết kiệm một nửa thời gian làm bài.',
                pitfallToAvoid: 'Ở bài này tập nguồn và tập đích đều là R³ (chiều 3), nhưng hãy nhớ số 3 lấy từ không gian nguồn!'
              }
            },
            {
              stepIndex: 6,
              title: 'Kết luận ánh xạ f không phải là đẳng cấu',
              actionTag: 'Kết luận tính đẳng cấu',
              latex: tex`\dim \operatorname{Ker}(f) = 1 \neq 0 \; (\text{không đơn ánh}) \;\text{ và }\; \dim \operatorname{Im}(f) = 2 < 3 \; (\text{không toàn ánh}) \implies \hlR{f \text{ không là đẳng cấu}}`,
              transitionLabel: 'Đối chiếu tiêu chuẩn song ánh tuyến tính',
              explanation: tex`Đẳng cấu là ánh xạ tuyến tính song ánh (vừa đơn ánh vừa toàn ánh). Ở đây $\dim \operatorname{Ker}(f) = 1 \neq 0$ nên $f$ không đơn ánh, đồng thời $\dim \operatorname{Im}(f) = 2 < \dim \mathbb{R}^3$ nên $f$ cũng không toàn ánh. Vậy $f$ không phải là đẳng cấu.`,
              narrationText: 'Bước 6: Vì chiều của Ker f bằng 1 khác 0 nên f không đơn ánh, và chiều của Im f bằng 2 nhỏ hơn 3 nên f cũng không toàn ánh. Kết luận f không phải là một đẳng cấu.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch6-rank-nullity-theorem',
                  role: 'primary',
                  whyUsed: 'Hệ quả định lý số chiều khi dim V = dim W = 3: không đơn ánh kéo theo không toàn ánh và không đẳng cấu.',
                  mappings: [
                    { symbolLatex: tex`f \text{ đẳng cấu}`, expressionLatex: tex`\dim \operatorname{Ker}(f) = 0 \;\text{(vi phạm)}` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Đề hỏi "f có phải là một đẳng cấu không?".',
                whyThisStep: 'Khi dim V = dim W, đơn ánh và toàn ánh cùng đúng hoặc cùng sai!',
                pitfallToAvoid: 'Chỉ cần chỉ ra không đơn ánh (hoặc không toàn ánh) là đủ bác bỏ tính đẳng cấu.'
              }
            }
          ]
        },
        {
          id: 'tcc1-ch6-ex-rank-param-2',
          difficulty: 'trung-binh',
          title: 'Biện luận tham số m để toán tử tuyến tính là song ánh (đẳng cấu)',
          problemStatement: tex`Cho toán tử tuyến tính $f_m: \mathbb{R}^2 \to \mathbb{R}^2$ phụ thuộc tham số thực $m$: $f_m(x_1, x_2) = (m x_1 + 2x_2, \; 2x_1 + m x_2)$. Hãy tìm tất cả các giá trị của $m$ để $f_m$ là một song ánh (đẳng cấu), và xác định $\dim \operatorname{Ker}(f_m)$, $\dim \operatorname{Im}(f_m)$ theo mọi giá trị của $m$.`,
          problemLatex: tex`f_m(x_1, x_2) = (m x_1 + 2x_2, \; 2x_1 + m x_2) \implies \text{Tìm } m \text{ để } f_m \text{ đẳng cấu & tính } \dim \operatorname{Ker}, \dim \operatorname{Im}`,
          goalSummary: 'Sử dụng hệ quả Rank-Nullity trên hai không gian cùng chiều dim R² = 2 để đưa điều kiện song ánh về Ker(f_m) = {(0, 0)}, tức định thức hệ số khác 0, rồi xét riêng từng giá trị đặc biệt của m.',
          finalAnswerLatex: tex`\begin{cases} m \neq \pm 2: & f_m \text{ là đẳng cấu}, \; \dim \operatorname{Ker}(f_m) = 0, \; \dim \operatorname{Im}(f_m) = 2 \\ m = \pm 2: & f_m \text{ không đẳng cấu}, \; \dim \operatorname{Ker}(f_m) = 1, \; \dim \operatorname{Im}(f_m) = 1 \end{cases}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Dùng hệ quả Rank-Nullity quy bài toán song ánh về điều kiện Ker(f_m) = {(0, 0)}',
              actionTag: 'Quy song ánh về đơn ánh',
              latex: tex`\dim \mathbb{R}^2 = \dim \mathbb{R}^2 = 2 \implies \big(f_m \text{ song ánh} \iff f_m \text{ đơn ánh} \iff \hlR{\operatorname{Ker}(f_m) = \{(0, 0)\}}\big)`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Vì không gian nguồn và không gian đích đều là $\mathbb{R}^2$ có cùng số chiều hữu hạn bằng $2$, theo hệ quả Định lý số chiều Rank-Nullity, $f_m$ là song ánh khi và chỉ khi $f_m$ là đơn ánh, tức $\operatorname{Ker}(f_m) = \{(0, 0)\}$.`,
              narrationText: 'Bước 1: Vì tập nguồn và tập đích cùng là R2 có chiều bằng 2, theo hệ quả định lý số chiều, f m là song ánh khi và chỉ khi nó đơn ánh, tức nhân Ker chỉ chứa duy nhất vector không.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch6-rank-nullity-theorem',
                  role: 'primary',
                  whyUsed: 'Hệ quả vàng cho toán tử tuyến tính V → V hữu hạn chiều: song ánh ⇔ đơn ánh ⇔ Ker = {0}.',
                  mappings: [
                    { symbolLatex: tex`\dim V = \dim W`, expressionLatex: tex`2 = 2` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Ánh xạ đi từ R² vào chính R² (cùng số chiều!).',
                whyThisStep: 'Nhờ hệ quả này, ta không cần chứng minh toàn ánh riêng nữa, giảm một nửa khối lượng biến đổi!',
                pitfallToAvoid: 'Nhớ ghi rõ lý do "vì dim nguồn = dim đích = 2" để được tối đa điểm trình bày tự luận.'
              }
            },
            {
              stepIndex: 2,
              title: 'Lập hệ phương trình thuần nhất của Ker(f_m) và tính định thức Δ',
              actionTag: 'Tính định thức hệ số Δ',
              latex: tex`\begin{cases} m x_1 + 2x_2 = 0 \\ 2x_1 + m x_2 = 0 \end{cases} \implies \Delta = \begin{vmatrix} m & 2 \\ 2 & m \end{vmatrix} = m \cdot m - 2 \cdot 2 = \hlR{m^2 - 4}`,
              transitionLabel: 'Lập định thức ma trận hệ số cấp 2',
              explanation: tex`Hệ thuần nhất $2$ phương trình $2$ ẩn có nghiệm duy nhất $(0, 0)$ khi và chỉ khi định thức của ma trận hệ số $\Delta = m^2 - 4$ khác $0$.`,
              narrationText: 'Bước 2: Lập hệ phương trình thuần nhất xác định nhân Ker và tính định thức cấp 2 của hệ: tích chéo chính m nhân m trừ tích chéo phụ 2 nhân 2 bằng m bình trừ 4.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch6-linear-map-ker-im',
                  role: 'prerequisite',
                  whyUsed: 'Biểu diễn Ker(f_m) bằng hệ phương trình thuần nhất f_m(x₁, x₂) = (0, 0).',
                  mappings: [
                    { symbolLatex: tex`f_m(x) = 0`, expressionLatex: tex`mx_1 + 2x_2 = 0, \; 2x_1 + mx_2 = 0` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Hệ tuyến tính vuông 2 phương trình 2 ẩn chứa tham số m.',
                whyThisStep: 'Định thức Δ là công cụ nhanh nhất để tách trường hợp nghiệm duy nhất và vô số nghiệm.',
                pitfallToAvoid: 'Cẩn thận xếp đúng cột x₁ là (m; 2) và cột x₂ là (2; m).'
              }
            },
            {
              stepIndex: 3,
              title: 'Phân tích nhân tử hiệu hai bình phương giải điều kiện Δ ≠ 0',
              actionTag: 'Phân tích m² − 4 ≠ 0',
              latex: tex`\Delta \neq 0 \iff \hlT{m^2 - 2^2} \neq 0 \iff \hlA{(m - 2)(m + 2)} \neq 0 \iff \hlR{m \neq 2 \;\text{ và }\; m \neq -2}`,
              transitionLabel: 'Dùng hằng đẳng thức a² − b²',
              explanation: tex`Áp dụng hằng đẳng thức hiệu hai bình phương $m^2 - 4 = (m - 2)(m + 2) \neq 0$, ta tìm được điều kiện để $f_m$ là song ánh (đẳng cấu) là $m \neq \pm 2$.`,
              narrationText: 'Bước 3: Áp dụng hằng đẳng thức hiệu hai bình phương tách m bình trừ 4 thành m trừ 2 nhân m cộng 2 khác 0, suy ra m khác 2 và m khác âm 2.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-id-diff-squares',
                  role: 'prerequisite',
                  whyUsed: 'Phân tích m² - 4 = m² - 2² = (m - 2)(m + 2).',
                  mappings: [
                    { symbolLatex: tex`a^2 - b^2`, expressionLatex: tex`m^2 - 2^2 = (m - 2)(m + 2)` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Biểu thức m² - 4.',
                whyThisStep: 'Tách nhân tử giúp không bỏ sót giá trị âm m = -2.',
                pitfallToAvoid: 'Với dấu ≠, phải dùng chữ "VÀ" (m ≠ 2 và m ≠ -2), tuyệt đối không viết "m ≠ 2 hoặc m ≠ -2" (vì điều đó đúng với mọi m!).'
              }
            },
            {
              stepIndex: 4,
              title: 'Xác định dim Ker và dim Im trong trường hợp m ≠ ±2',
              actionTag: 'Trường hợp 1: m ≠ ±2',
              latex: tex`m \neq \pm 2 \implies \operatorname{Ker}(f_m) = \{(0, 0)\} \implies \dim \operatorname{Ker}(f_m) = \hlR{0}, \quad \dim \operatorname{Im}(f_m) = 2 - 0 = \hlR{2}`,
              transitionLabel: 'Kết luận cho m ≠ ±2',
              explanation: tex`Khi $m \neq \pm 2$, không gian chỉ chứa vector không có số chiều bằng $0$ ($\dim \{0\} = 0$). Theo Rank-Nullity, $\dim \operatorname{Im}(f_m) = 2 - 0 = 2$ và $f_m$ là đẳng cấu.`,
              narrationText: 'Bước 4: Trường hợp 1, khi m khác cộng trừ 2, nhân chỉ gồm vector không nên có số chiều bằng 0, suy ra chiều của Im bằng 2 trừ 0 bằng 2 và f m là đẳng cấu.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch6-rank-nullity-theorem',
                  role: 'primary',
                  whyUsed: 'Tính dim Im = 2 - dim Ker = 2 - 0 = 2.',
                  mappings: [
                    { symbolLatex: tex`\dim \operatorname{Ker}(f_m)`, expressionLatex: tex`0` },
                    { symbolLatex: tex`\dim \operatorname{Im}(f_m)`, expressionLatex: tex`2` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Không gian con chỉ gồm duy nhất vector không {(0, 0)}.',
                whyThisStep: 'Quy ước chuẩn của Đại số tuyến tính: dim {0} = 0 (không phải bằng 1!).',
                pitfallToAvoid: 'Rất nhiều bạn đếm thấy 1 phần tử (0, 0) liền ghi dim Ker = 1 — sai hoàn toàn vì vector không phụ thuộc tuyến tính!'
              }
            },
            {
              stepIndex: 5,
              title: 'Thay m = 2 vào hệ để tìm dim Ker(f₂) và dim Im(f₂)',
              actionTag: 'Trường hợp 2: m = 2',
              latex: tex`m = 2 \implies 2x_1 + 2x_2 = 0 \iff x_1 = -x_2 \implies \dim \operatorname{Ker}(f_2) = \hlR{1}, \quad \dim \operatorname{Im}(f_2) = 2 - 1 = \hlR{1}`,
              transitionLabel: 'Xét giá trị suy biến m = 2',
              explanation: tex`Khi $m = 2$, cả hai phương trình trùng nhau thành $2x_1 + 2x_2 = 0 \iff x_1 = -x_2$, nên $\operatorname{Ker}(f_2) = \operatorname{span}\{(-1, 1)\}$ có chiều bằng $1$, kéo theo $\dim \operatorname{Im}(f_2) = 2 - 1 = 1$.`,
              narrationText: 'Bước 5: Trường hợp 2, thay m bằng 2 vào hệ, hai phương trình trùng nhau thành x1 bằng âm x2, nên chiều của Ker bằng 1 và chiều của Im bằng 2 trừ 1 bằng 1.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch6-rank-nullity-theorem',
                  role: 'primary',
                  whyUsed: 'Suy ra dim Im(f₂) = 2 - 1 = 1 bằng định lý Rank-Nullity.',
                  mappings: [
                    { symbolLatex: tex`\dim \operatorname{Ker}(f_2)`, expressionLatex: tex`1` },
                    { symbolLatex: tex`\dim \operatorname{Im}(f_2)`, expressionLatex: tex`1` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Giá trị biên m = 2 làm Δ = 0.',
                whyThisStep: 'Phải thay trực tiếp m = 2 vào hệ để biết hạng hệ còn 1 hay tụt xuống 0.',
                pitfallToAvoid: 'Khi Δ = 0, dim Ker có thể là 1 hoặc 2, nên bước thay cụ thể m là bắt buộc!'
              }
            },
            {
              stepIndex: 6,
              title: 'Thay m = −2 vào hệ để hoàn tất bảng biện luận toàn bộ tham số m',
              actionTag: 'Trường hợp 3: m = −2',
              latex: tex`m = -2 \implies -2x_1 + 2x_2 = 0 \iff x_1 = x_2 \implies \dim \operatorname{Ker}(f_{-2}) = \hlR{1}, \quad \dim \operatorname{Im}(f_{-2}) = 2 - 1 = \hlR{1}`,
              transitionLabel: 'Xét giá trị suy biến m = −2',
              explanation: tex`Khi $m = -2$, hệ rút về một phương trình $-2x_1 + 2x_2 = 0 \iff x_1 = x_2$, nên $\operatorname{Ker}(f_{-2}) = \operatorname{span}\{(1, 1)\}$ cũng có số chiều $1$ và $\dim \operatorname{Im}(f_{-2}) = 2 - 1 = 1$. Hoàn tất biện luận với mọi $m \in \mathbb{R}$!`,
              narrationText: 'Bước 6: Trường hợp 3, thay m bằng âm 2 vào hệ được x1 bằng x2, nên chiều của Ker cũng bằng 1 và chiều của Im bằng 1. Bài toán biện luận hoàn tất trọn vẹn.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch6-rank-nullity-theorem',
                  role: 'primary',
                  whyUsed: 'Suy ra dim Im(f_{-2}) = 2 - 1 = 1.',
                  mappings: [
                    { symbolLatex: tex`\dim \operatorname{Ker}(f_{-2})`, expressionLatex: tex`1` },
                    { symbolLatex: tex`\dim \operatorname{Im}(f_{-2})`, expressionLatex: tex`1` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Giá trị biên còn lại m = -2.',
                whyThisStep: 'Cả m = 2 và m = -2 đều cho cùng kết quả số chiều (1 và 1) dù cơ sở của Ker khác nhau.',
                pitfallToAvoid: 'Tổng hai số chiều ở cả 3 trường hợp đều bằng 2 (0 + 2 = 2 và 1 + 1 = 2), khớp định lý bảo toàn số chiều!'
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc1-ch6-q-rn-1',
          question: tex`Cho ánh xạ tuyến tính $f: \mathbb{R}^6 \to \mathbb{R}^4$ có hạng $\operatorname{rank}(f) = \dim \operatorname{Im}(f) = 4$ ($f$ là toàn ánh). Số chiều của nhân $\dim \operatorname{Ker}(f)$ bằng bao nhiêu?`,
          options: [
            tex`0`,
            tex`2`,
            tex`4`,
            tex`6`
          ],
          correctIndex: 1,
          explanation: tex`Theo định lý số chiều Rank-Nullity: $\dim \operatorname{Ker}(f) + \dim \operatorname{Im}(f) = \dim V = \dim \mathbb{R}^6 = 6$. Thay $\dim \operatorname{Im}(f) = 4$ được $\dim \operatorname{Ker}(f) = 6 - 4 = 2$. Chọn $0$ là lỗi sai kinh điển lấy nhầm chiều không gian đích $\dim \mathbb{R}^4 = 4$!`
        },
        {
          id: 'tcc1-ch6-q-rn-2',
          question: tex`Khẳng định nào sau đây là ĐÚNG về ánh xạ tuyến tính giữa hai không gian thực hữu hạn chiều?`,
          options: [
            tex`Tồn tại một ánh xạ tuyến tính đơn ánh từ $\mathbb{R}^4$ vào $\mathbb{R}^3$.`,
            tex`Tồn tại một ánh xạ tuyến tính toàn ánh từ $\mathbb{R}^2$ lên $\mathbb{R}^3$.`,
            tex`Mọi ánh xạ tuyến tính đơn ánh từ $\mathbb{R}^3$ vào $\mathbb{R}^3$ đều tự động là toàn ánh.`,
            tex`Nếu $\dim \operatorname{Ker}(f) = 0$ thì $f: \mathbb{R}^2 \to \mathbb{R}^3$ là một song ánh.`
          ],
          correctIndex: 2,
          explanation: tex`Với $f: \mathbb{R}^3 \to \mathbb{R}^3$, $f$ đơn ánh $\implies \dim \operatorname{Ker}(f) = 0 \implies \dim \operatorname{Im}(f) = 3 - 0 = 3 = \dim \mathbb{R}^3 \implies \operatorname{Im}(f) = \mathbb{R}^3$ ($f$ toàn ánh). Các phương án khác đều vi phạm $\dim \operatorname{Im}(f) \le \min(\dim V, \dim W)$.`
        }
      ]
    },

    // =========================================================================
    // 3. MA TRẬN BIỂU DIỄN CỦA ÁNH XẠ TUYẾN TÍNH & PHÉP TÍNH ẢNH QUA MA TRẬN
    // =========================================================================
    {
      id: 'tcc1-ch6-matrix-of-linear-map',
      kind: 'main',
      courseId: 'tcc1',
      chapterId: 'tcc1-ch6-linear-maps',
      order: 3,
      title: 'Ma trận biểu diễn của Ánh xạ tuyến tính trong cặp cơ sở & Tính ảnh qua ma trận',
      shortTitle: 'Ma trận của ánh xạ tuyến tính',
      level: 'trung-binh',
      universityTopic: 'Đại số tuyến tính — Ma trận hóa ánh xạ tuyến tính',
      formulaLatex: tex`A = [f]_{B, B'} = \Big[\, [f(u_1)]_{B'} \;\Big|\; [f(u_2)]_{B'} \;\Big|\; \dots \;\Big|\; [f(u_n)]_{B'} \,\Big] \in M_{m \times n}(\mathbb{R}); \qquad [f(x)]_{B'} = [f]_{B, B'} \cdot [x]_B`,
      conditionsLatex: tex`f: V \to W, \; B = \{u_1, \dots, u_n\} \text{ là cơ sở có thứ tự của } V, \; B' = \{w_1, \dots, w_m\} \text{ là cơ sở có thứ tự của } W`,
      plainLanguage: tex`Mỗi ánh xạ tuyến tính phức tạp đều có thể "đóng gói" gọn gàng thành một bảng số (ma trận) cấp $m \times n$: hãy đem lần lượt từng vector cơ sở của tập nguồn $u_1, u_2, \dots, u_n$ bỏ vào máy $f$, đo tọa độ của kết quả đầu ra theo cơ sở đích $B'$, rồi dựng các bộ tọa độ đó ĐỨNG THẲNG THÀNH TỪNG CỘT từ trái sang phải! Khi đã có ma trận này, việc tác động ánh xạ $f(x)$ biến thành phép nhân ma trận siêu tốc $[f]_{B, B'} \cdot [x]_B$.`,
      miniExampleLatex: tex`f(x_1, x_2) = (3x_1 - 4x_2, \; 5x_1 + 2x_2) \implies [f]_E = \begin{pmatrix} 3 & -4 \\ 5 & 2 \end{pmatrix}`,
      miniExampleNote: tex`Trong cơ sở chính tắc, các hệ số của dòng biểu thức $i$ trở thành dòng thứ $i$ của ma trận!`,
      variants: [
        {
          title: 'Trường hợp toán tử tuyến tính f: V → V trên cùng một cơ sở B',
          latex: tex`[f]_B = [f]_{B, B} = \Big[\, [f(u_1)]_B \;\Big|\; [f(u_2)]_B \;\Big|\; \dots \;\Big|\; [f(u_n)]_B \,\Big] \in M_n(\mathbb{R}); \qquad [f(x)]_B = [f]_B \cdot [x]_B`,
          note: tex`Ma trận của toán tử tuyến tính $f: V \to V$ luôn là một ma trận VUÔNG cấp $n \times n$.`
        },
        {
          title: 'Trường hợp cặp cơ sở chính tắc của Rⁿ và Rᵐ',
          latex: tex`f(x_1, \dots, x_n) = \left(\sum_{j=1}^n a_{1j} x_j, \dots, \sum_{j=1}^n a_{mj} x_j\right) \implies A = (a_{ij})_{m \times n}, \quad f(x) = A x`,
          note: tex`Trong cơ sở chính tắc, tọa độ $[f(e_j)]_{E'}$ chính là bản thân vector ảnh $f(e_j)$ xếp theo cột.`
        },
        {
          title: 'Ma trận của hợp thành hai ánh xạ tuyến tính g ∘ f',
          latex: tex`[g \circ f]_{B, B''} = [g]_{B', B''} \cdot [f]_{B, B'}`,
          note: tex`Phép hợp thành ánh xạ tuyến tính chính là lý do sâu xa định nghĩa quy tắc nhân hai ma trận "dòng nhân cột"!`
        }
      ],
      patternRecognition: [
        tex`Đề bài cho công thức $f(x_1, \dots, x_n)$ và yêu cầu tìm ma trận của $f$ trong cặp cơ sở chính tắc hoặc cặp cơ sở $B, B'$ cho trước.`,
        tex`Đề bài cho biết trước ma trận $[f]_{B, B'}$ cùng tọa độ vector $x$, yêu cầu tìm $f(x)$.`,
        tex`Đề bài chỉ cho giá trị của $f$ tại một cơ sở: $f(u_1) = \dots, f(u_2) = \dots$ và yêu cầu tìm công thức tổng quát $f(x_1, x_2)$.`
      ],
      patternKeywords: [
        'ma tran cua anh xa tuyen tinh',
        'ma tran bieu dien',
        'cap co so',
        'cot toa do anh',
        '[f]_B',
        'toan tu tuyen tinh'
      ],
      examTips: [
        tex`Câu thần chú chống ngược dòng - cột: **"Ảnh của cơ sở nguồn, tọa độ theo cơ sở đích, XẾP THEO CỘT!"** Với $f: \mathbb{R}^n \to \mathbb{R}^m$ thì ma trận luôn có kích thước $m \times n$ (Đích $\times$ Nguồn, ngược chiều mũi tên!).`,
        tex`Khi phải tìm tọa độ $[f(u_1)]_{B'}$ và $[f(u_2)]_{B'}$ theo cùng một cơ sở $B'$, bạn có thể lập ma trận mở rộng $[w_1 \; w_2 \mid f(u_1) \; f(u_2)]$ rồi khử Gauss-Jordan một lần duy nhất để thu được cả hai cột của $[f]_{B, B'}$ cùng lúc!`
      ],
      classicMistakes: [
        tex`Xếp tọa độ $[f(u_j)]_{B'}$ nằm ngang thành từng DÒNG thay vì dựng đứng thành từng CỘT — làm ma trận kết quả bị chuyển vị $A^T$ sai hoàn toàn!`,
        tex`Tính xong $f(u_j)$ liền bê nguyên tọa độ chính tắc của $f(u_j)$ nhét vào cột của $[f]_{B, B'}$ mà QUÊN tìm tọa độ của nó theo cơ sở đích $B'$!`,
        tex`Nhầm kích thước ma trận của $f: \mathbb{R}^3 \to \mathbb{R}^2$ thành $3 \times 2$ thay vì đúng là $2 \times 3$.`
      ],
      prerequisiteIds: [
        'pre-arith-sign-mul',
        'pre-arith-sign-add',
        'pre-eq-linear-ineq',
        'tcc1-ch6-linear-map-ker-im'
      ],
      relatedFormulaIds: [
        'tcc1-ch6-change-of-basis-similarity',
        'tcc1-ch6-linear-map-ker-im'
      ],
      workedExamples: [
        {
          id: 'tcc1-ch6-ex-matrix-canonical-1',
          difficulty: 'de',
          title: 'Lập ma trận trong cặp cơ sở chính tắc và nhân ma trận tính ảnh f(x)',
          problemStatement: tex`Cho ánh xạ tuyến tính $f: \mathbb{R}^3 \to \mathbb{R}^2$ xác định bởi $f(x_1, x_2, x_3) = (2x_1 - x_2 + 3x_3, \; x_1 + 4x_2 - x_3)$. Hãy tìm ma trận $A$ của $f$ trong cặp cơ sở chính tắc và dùng phép nhân ma trận $A \cdot [x]$ để tính $f(1, -2, 2)$.`,
          problemLatex: tex`f(x_1, x_2, x_3) = (2x_1 - x_2 + 3x_3, \; x_1 + 4x_2 - x_3) \implies A = ?, \quad f(1, -2, 2) = ?`,
          goalSummary: 'Tính ảnh của 3 vector cơ sở chính tắc e₁, e₂, e₃ của R³, dựng đứng thành 3 cột của ma trận A cấp 2×3, sau đó nhân A với vector cột (1, -2, 2)ᵀ.',
          finalAnswerLatex: tex`A = \begin{pmatrix} 2 & -1 & 3 \\ 1 & 4 & -1 \end{pmatrix}, \qquad f(1, -2, 2) = (10, -9)`,
          steps: [
            {
              stepIndex: 1,
              title: 'Xác định kích thước ma trận và cơ sở chính tắc của R³ và R²',
              actionTag: 'Xác định kích thước 2×3',
              latex: tex`f: \mathbb{R}^{\hlA{3}} \to \mathbb{R}^{\hlR{2}} \implies A \in M_{\hlR{2} \times \hlA{3}}(\mathbb{R}); \qquad E_3 = \{e_1 = (1,0,0), \; e_2 = (0,1,0), \; e_3 = (0,0,1)\}`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Ánh xạ đi từ không gian nguồn $3$ chiều sang không gian đích $2$ chiều nên ma trận biểu diễn $A$ phải có $2$ dòng và $3$ cột (cấp $2 \times 3$).`,
              narrationText: 'Bước 1: Ánh xạ đi từ R3 vào R2 nên ma trận biểu diễn A có kích thước 2 dòng nhân 3 cột, tương ứng với ảnh của ba vector cơ sở chính tắc e1, e2, e3.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch6-matrix-of-linear-map',
                  role: 'primary',
                  whyUsed: 'Xác định kích thước m × n (số chiều đích × số chiều nguồn) của ma trận ánh xạ tuyến tính.',
                  mappings: [
                    { symbolLatex: tex`n = \dim V`, expressionLatex: tex`3` },
                    { symbolLatex: tex`m = \dim W`, expressionLatex: tex`2` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Ký hiệu f: R³ → R².',
                whyThisStep: 'Chốt trước kích thước 2×3 giúp bạn không bao giờ bị xếp nhầm cột thành dòng!',
                pitfallToAvoid: 'Quy tắc ngược chiều mũi tên: R³ → R² cho ma trận 2×3 (không phải 3×2).'
              }
            },
            {
              stepIndex: 2,
              title: 'Tính ảnh f(e₁), f(e₂), f(e₃) của ba vector cơ sở nguồn',
              actionTag: 'Tính f(e₁), f(e₂), f(e₃)',
              latex: tex`\begin{cases} f(1, 0, 0) = \hlR{(2, 1)} \\ f(0, 1, 0) = \hlR{(-1, 4)} \\ f(0, 0, 1) = \hlR{(3, -1)} \end{cases}`,
              transitionLabel: 'Thay lần lượt e₁, e₂, e₃ vào công thức f',
              explanation: tex`Thay $e_1 = (1, 0, 0)$ được $(2, 1)$; thay $e_2 = (0, 1, 0)$ được $(-1, 4)$; thay $e_3 = (0, 0, 1)$ được $(3, -1)$. Trong cơ sở đích chính tắc $E_2$, tọa độ của một vector chính là bản thân nó!`,
              narrationText: 'Bước 2: Thay lần lượt e1, e2, e3 vào công thức của f, ta được ba vector ảnh là 2, 1; âm 1, 4; và 3, âm 1.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch6-matrix-of-linear-map',
                  role: 'primary',
                  whyUsed: 'Xác định tọa độ các cột [f(e_j)]_{E₂} = f(e_j).',
                  mappings: [
                    { symbolLatex: tex`[f(e_1)]_{E_2}`, expressionLatex: tex`(2, 1)^T` },
                    { symbolLatex: tex`[f(e_2)]_{E_2}`, expressionLatex: tex`(-1, 4)^T` },
                    { symbolLatex: tex`[f(e_3)]_{E_2}`, expressionLatex: tex`(3, -1)^T` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Đích là cơ sở chính tắc E₂ = {(1, 0), (0, 1)}.',
                whyThisStep: 'Nhờ cơ sở chính tắc, ta không cần giải hệ phương trình đổi tọa độ ở bước này.',
                pitfallToAvoid: 'Chú ý dấu âm đi kèm hệ số: -x₂ cho -1 và -x₃ cho -1.'
              }
            },
            {
              stepIndex: 3,
              title: 'Dựng đứng ba vector ảnh thành ba cột của ma trận A',
              actionTag: 'Dựng ma trận A theo cột',
              latex: tex`A = \begin{pmatrix} \hlR{2} & \hlA{-1} & \hlM{3} \\ \hlR{1} & \hlA{4} & \hlM{-1} \end{pmatrix}`,
              transitionLabel: 'Xếp f(e₁), f(e₂), f(e₃) thành cột 1, cột 2, cột 3',
              explanation: tex`Dựng $(2, 1)$ thành cột 1, $(-1, 4)$ thành cột 2 và $(3, -1)$ thành cột 3. Kiểm tra nhanh: dòng 1 là $(2, -1, 3)$ khớp hệ số của $2x_1 - x_2 + 3x_3$; dòng 2 là $(1, 4, -1)$ khớp hệ số của $x_1 + 4x_2 - x_3$!`,
              narrationText: 'Bước 3: Dựng đứng ba vector ảnh vừa tìm được thành cột 1, cột 2 và cột 3, ta thu được ma trận biểu diễn A kích thước 2 nhân 3.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch6-matrix-of-linear-map',
                  role: 'primary',
                  whyUsed: 'Ghép các cột tọa độ ảnh theo đúng thứ tự cơ sở nguồn.',
                  mappings: [
                    { symbolLatex: tex`[f]_{E_3, E_2}`, expressionLatex: tex`\begin{pmatrix} 2 & -1 & 3 \\ 1 & 4 & -1 \end{pmatrix}` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Ba vector ảnh đã sẵn sàng.',
                whyThisStep: 'Trong cơ sở chính tắc, dòng thứ i của A luôn khớp y hệt các hệ số của thành phần thứ i của f(x)!',
                pitfallToAvoid: 'Mẹo đọc hệ số theo dòng chỉ đúng cho CƠ SỞ CHÍNH TẮC; với cơ sở bất kỳ phải dựng theo cột tọa độ!'
              }
            },
            {
              stepIndex: 4,
              title: 'Thiết lập phép nhân ma trận A · [x] cho vector x = (1, −2, 2)',
              actionTag: 'Lập tích A · [x]',
              latex: tex`[f(1, -2, 2)]_{E_2} = A \cdot [x]_{E_3} = \begin{pmatrix} 2 & -1 & 3 \\ 1 & 4 & -1 \end{pmatrix} \begin{pmatrix} \hlA{1} \\ \hlA{-2} \\ \hlA{2} \end{pmatrix}`,
              transitionLabel: 'Viết x dưới dạng ma trận cột 3×1',
              explanation: tex`Áp dụng $[f(x)] = A \cdot [x]$: ma trận $A$ cấp $2 \times 3$ nhân với cột tọa độ $[x]$ cấp $3 \times 1$ sẽ sinh ra cột kết quả cấp $2 \times 1$.`,
              narrationText: 'Bước 4: Viết vector 1, âm 2, 2 thành ma trận cột 3 nhân 1 đặt bên phải ma trận A để thực hiện phép nhân ma trận.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch6-matrix-of-linear-map',
                  role: 'primary',
                  whyUsed: 'Công thức tính ảnh bằng nhân ma trận [f(x)] = A · [x].',
                  mappings: [
                    { symbolLatex: tex`[x]_B`, expressionLatex: tex`(1, -2, 2)^T` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Tính f(x) thông qua ma trận biểu diễn A.',
                whyThisStep: 'Đặt cột [x] bên phải A sao cho số cột của A (là 3) khớp với số dòng của [x] (là 3).',
                pitfallToAvoid: 'Không được viết [x] nằm ngang ở bên trái A!'
              }
            },
            {
              stepIndex: 5,
              title: 'Thực hiện quy tắc nhân Dòng × Cột cho từng thành phần',
              actionTag: 'Nhân dòng của A với cột x',
              latex: tex`A \cdot [x]_{E_3} = \begin{pmatrix} \hlT{2\cdot 1 + (-1)\cdot (-2) + 3\cdot 2} \\ \hlT{1\cdot 1 + 4\cdot (-2) + (-1)\cdot 2} \end{pmatrix} = \begin{pmatrix} \hlR{2 + 2 + 6} \\ \hlR{1 - 8 - 2} \end{pmatrix}`,
              transitionLabel: 'Lấy dòng 1 nhân cột x và dòng 2 nhân cột x',
              explanation: tex`Dòng 1 nhân cột $x$: $2(1) + (-1)(-2) + 3(2) = 2 + 2 + 6$; dòng 2 nhân cột $x$: $1(1) + 4(-2) + (-1)(2) = 1 - 8 - 2$.`,
              narrationText: 'Bước 5: Nhân từng dòng của A với cột x: dòng trên được 2 cộng 2 cộng 6, dòng dưới được 1 trừ 8 trừ 2.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-mul',
                  role: 'prerequisite',
                  whyUsed: 'Nhân hai số âm (-1)(-2) = +2 và nhân trái dấu 4(-2) = -8, (-1)(2) = -2.',
                  mappings: [
                    { symbolLatex: tex`(-1)(-2)`, expressionLatex: tex`+2` },
                    { symbolLatex: tex`4(-2)`, expressionLatex: tex`-8` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Các phép nhân có dấu âm đan xen.',
                whyThisStep: 'Tách riêng bước xử lý dấu tích trước khi cộng giúp không bị rối mắt.',
                pitfallToAvoid: 'Chú ý (-1) nhân (-2) ở dòng 1 ra +2 (dấu cộng!).'
              }
            },
            {
              stepIndex: 6,
              title: 'Thu gọn cột kết quả và kết luận vector ảnh f(1, −2, 2)',
              actionTag: 'Thu gọn & kết luận',
              latex: tex`[f(1, -2, 2)]_{E_2} = \begin{pmatrix} \hlR{10} \\ \hlR{-9} \end{pmatrix} \implies f(1, -2, 2) = \hlR{(10, -9)}`,
              transitionLabel: 'Cộng đại số từng dòng và chuyển về ký hiệu vector',
              explanation: tex`Ta có $2 + 2 + 6 = 10$ và $1 - 8 - 2 = -9$, suy ra $f(1, -2, 2) = (10, -9)$.`,
              narrationText: 'Bước 6: Cộng gọn từng dòng được cột 10 và âm 9, vậy ảnh f tại điểm 1, âm 2, 2 bằng 10, âm 9.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch6-matrix-of-linear-map',
                  role: 'primary',
                  whyUsed: 'Đổi từ cột tọa độ trong cơ sở chính tắc E₂ về lại vector trong R².',
                  mappings: [
                    { symbolLatex: tex`[f(x)]_{E_2}`, expressionLatex: tex`(10, -9)^T` },
                    { symbolLatex: tex`f(x)`, expressionLatex: tex`(10, -9)` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Đã có cột tọa độ ảnh [f(x)]_{E₂}.',
                whyThisStep: 'Vì E₂ là cơ sở chính tắc nên f(x) = 10(1, 0) - 9(0, 1) = (10, -9).',
                pitfallToAvoid: 'Nếu cơ sở đích B\' KHÔNG phải chính tắc, bạn phải lấy 10·w₁ - 9·w₂ mới ra được vector f(x)!'
              }
            }
          ]
        },
        {
          id: 'tcc1-ch6-ex-matrix-custom-basis-2',
          difficulty: 'kho',
          title: 'Tìm ma trận [f]_B của toán tử tuyến tính trên một cơ sở phi chính tắc B',
          problemStatement: tex`Cho toán tử tuyến tính $f: \mathbb{R}^2 \to \mathbb{R}^2$ xác định bởi $f(x_1, x_2) = (3x_1 + x_2, \; 2x_1 + x_2)$. Hãy dùng định nghĩa để tìm trực tiếp ma trận biểu diễn $[f]_B$ của $f$ trong cơ sở $B = \{u_1 = (1, 1), \; u_2 = (1, 2)\}$.`,
          problemLatex: tex`f(x_1, x_2) = (3x_1 + x_2, \; 2x_1 + x_2), \quad B = \{(1, 1), (1, 2)\} \implies [f]_B = ?`,
          goalSummary: 'Tính hai vector ảnh f(u₁) và f(u₂), giải hai hệ phương trình để phân tích f(u₁) và f(u₂) thành tổ hợp tuyến tính theo chính cơ sở B, rồi dựng hai bộ hệ số thành hai cột của [f]_B.',
          finalAnswerLatex: tex`[f]_B = \begin{pmatrix} 5 & 6 \\ -1 & -1 \end{pmatrix}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Tính ảnh f(u₁) và f(u₂) của hai vector trong cơ sở B',
              actionTag: 'Tính f(u₁) và f(u₂)',
              latex: tex`\begin{cases} f(u_1) = f(1, 1) = (3\cdot 1 + 1, \; 2\cdot 1 + 1) = \hlR{(4, 3)} \\ f(u_2) = f(1, 2) = (3\cdot 1 + 2, \; 2\cdot 1 + 2) = \hlR{(5, 4)} \end{cases}`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Thay tọa độ của $u_1 = (1, 1)$ và $u_2 = (1, 2)$ vào công thức $f(x_1, x_2) = (3x_1 + x_2, 2x_1 + x_2)$ ta thu được $f(u_1) = (4, 3)$ và $f(u_2) = (5, 4)$.`,
              narrationText: 'Bước 1: Thay tọa độ hai vector cơ sở u1 là 1, 1 và u2 là 1, 2 vào công thức của f, ta tìm được f của u1 bằng 4, 3 và f của u2 bằng 5, 4.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch6-matrix-of-linear-map',
                  role: 'primary',
                  whyUsed: 'Bước 1 của quy trình lập [f]_B: xác định ảnh của từng vector cơ sở u₁, u₂.',
                  mappings: [
                    { symbolLatex: tex`f(u_1)`, expressionLatex: tex`(4, 3)` },
                    { symbolLatex: tex`f(u_2)`, expressionLatex: tex`(5, 4)` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Tìm ma trận [f]_B trên cơ sở B = {(1, 1), (1, 2)} KHÔNG phải chính tắc.',
                whyThisStep: 'CẢNH BÁO ĐỎ: (4, 3) và (5, 4) mới là tọa độ chính tắc, TUYỆT ĐỐI KHÔNG được nhét luôn (4, 3) và (5, 4) làm hai cột của [f]_B!',
                pitfallToAvoid: '90% sinh viên mất trắng điểm câu này vì dừng ở đây và viết [[4, 5], [3, 4]] — quên đổi tọa độ sang cơ sở B!'
              }
            },
            {
              stepIndex: 2,
              title: 'Thiết lập hệ phương trình tìm tọa độ [f(u₁)]_B = (a, b)ᵀ',
              actionTag: 'Phân tích f(u₁) = a·u₁ + b·u₂',
              latex: tex`f(u_1) = a u_1 + b u_2 \iff (4, 3) = a(1, 1) + b(1, 2) \iff \begin{cases} \hlR{a + b = 4} \\ \hlR{a + 2b = 3} \end{cases}`,
              transitionLabel: 'Biểu diễn (4, 3) theo u₁ = (1, 1) và u₂ = (1, 2)',
              explanation: tex`Muốn tìm cột thứ nhất $[f(u_1)]_B$, ta phải tìm cặp hệ số $(a, b)$ sao cho $a(1, 1) + b(1, 2) = (4, 3)$. Cân bằng hoành độ và tung độ được hệ 2 phương trình.`,
              narrationText: 'Bước 2: Tìm tọa độ của f u1 trong cơ sở B bằng cách đặt 4, 3 bằng a nhân u1 cộng b nhân u2, ta được hệ phương trình a cộng b bằng 4 và a cộng 2b bằng 3.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch6-matrix-of-linear-map',
                  role: 'primary',
                  whyUsed: 'Tìm tọa độ [f(u₁)]_B để làm cột thứ nhất của ma trận [f]_B.',
                  mappings: [
                    { symbolLatex: tex`[f(u_1)]_B`, expressionLatex: tex`(a, b)^T` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Cần đổi vector (4, 3) sang tọa độ theo cơ sở B.',
                whyThisStep: 'Các cột hệ số bên trái của hệ luôn chính là các vector u₁, u₂ dựng đứng!',
                pitfallToAvoid: 'Xếp đúng u₁ = (1; 1) đi với ẩn a, u₂ = (1; 2) đi với ẩn b.'
              }
            },
            {
              stepIndex: 3,
              title: 'Giải hệ tìm (a, b) để chốt cột thứ nhất của [f]_B',
              actionTag: 'Giải cột 1: [f(u₁)]_B',
              latex: tex`(a + 2b) - (a + b) = 3 - 4 \implies b = \hlR{-1} \implies a = 4 - (-1) = \hlR{5} \implies [f(u_1)]_B = \begin{pmatrix} \hlR{5} \\ \hlR{-1} \end{pmatrix}`,
              transitionLabel: 'Lấy PT dưới trừ PT trên',
              explanation: tex`Lấy phương trình hai trừ phương trình một: $b = -1$. Thế lên $a + (-1) = 4 \Rightarrow a = 5$. Thử lại: $5(1, 1) - 1(1, 2) = (4, 3)$, chuẩn xác!`,
              narrationText: 'Bước 3: Lấy phương trình dưới trừ phương trình trên tìm được b bằng âm 1, thế ngược lên tìm được a bằng 5. Vậy cột thứ nhất của ma trận là 5, âm 1.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Trừ 3 - 4 = -1 và trừ số âm 4 - (-1) = 4 + 1 = 5.',
                  mappings: [
                    { symbolLatex: tex`4 - (-1)`, expressionLatex: tex`5` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Hệ số của a ở cả hai phương trình đều bằng 1.',
                whyThisStep: 'Trừ vế theo vế khử sạch ẩn a ngay lập tức.',
                pitfallToAvoid: 'Chú ý thứ tự tọa độ: a đứng trên (5), b đứng dưới (-1), đừng đảo vị trí khi giải ra b trước!'
              }
            },
            {
              stepIndex: 4,
              title: 'Thiết lập hệ phương trình tìm tọa độ [f(u₂)]_B = (c, d)ᵀ',
              actionTag: 'Phân tích f(u₂) = c·u₁ + d·u₂',
              latex: tex`f(u_2) = c u_1 + d u_2 \iff (5, 4) = c(1, 1) + d(1, 2) \iff \begin{cases} \hlR{c + d = 5} \\ \hlR{c + 2d = 4} \end{cases}`,
              transitionLabel: 'Biểu diễn (5, 4) theo u₁ = (1, 1) và u₂ = (1, 2)',
              explanation: tex`Tiếp tục tìm cột thứ hai $[f(u_2)]_B$ bằng cách phân tích $(5, 4) = c(1, 1) + d(1, 2)$. Lưu ý vế trái có cùng ma trận hệ số với Bước 2, chỉ thay cột tự do vế phải thành $(5, 4)$!`,
              narrationText: 'Bước 4: Tìm tọa độ của f u2 trong cơ sở B bằng cách đặt 5, 4 bằng c nhân u1 cộng d nhân u2, ta được hệ c cộng d bằng 5 và c cộng 2d bằng 4.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch6-matrix-of-linear-map',
                  role: 'primary',
                  whyUsed: 'Tìm tọa độ [f(u₂)]_B để làm cột thứ hai của ma trận [f]_B.',
                  mappings: [
                    { symbolLatex: tex`[f(u_2)]_B`, expressionLatex: tex`(c, d)^T` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Tìm cột thứ hai của [f]_B.',
                whyThisStep: 'Ma trận hệ số vế trái giữ nguyên 100% nên cách khử ẩn y hệt Bước 3.',
                pitfallToAvoid: 'Đổi vế phải thành (5; 4) tương ứng với f(u₂).'
              }
            },
            {
              stepIndex: 5,
              title: 'Giải hệ tìm (c, d) để chốt cột thứ hai của [f]_B',
              actionTag: 'Giải cột 2: [f(u₂)]_B',
              latex: tex`(c + 2d) - (c + d) = 4 - 5 \implies d = \hlR{-1} \implies c = 5 - (-1) = \hlR{6} \implies [f(u_2)]_B = \begin{pmatrix} \hlR{6} \\ \hlR{-1} \end{pmatrix}`,
              transitionLabel: 'Lấy PT dưới trừ PT trên',
              explanation: tex`Trừ vế theo vế được $d = 4 - 5 = -1$, suy ra $c = 5 - (-1) = 6$. Thử lại: $6(1, 1) - 1(1, 2) = (5, 4)$, khớp hoàn toàn!`,
              narrationText: 'Bước 5: Lấy phương trình dưới trừ phương trình trên được d bằng âm 1, thế lên tìm được c bằng 6. Vậy cột thứ hai của ma trận là 6, âm 1.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Tính 4 - 5 = -1 và 5 - (-1) = 6.',
                  mappings: [
                    { symbolLatex: tex`5 - (-1)`, expressionLatex: tex`6` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Giải ra d = -1 trước và c = 6 sau.',
                whyThisStep: 'Thử lại 6u₁ - 1u₂ = (5, 4) ngay tại chỗ giúp khóa chặt độ chính xác.',
                pitfallToAvoid: 'Nhớ viết c = 6 ở dòng 1 và d = -1 ở dòng 2!'
              }
            },
            {
              stepIndex: 6,
              title: 'Ghép hai cột tọa độ thành ma trận [f]_B và kiểm tra vết bất biến',
              actionTag: 'Ghép hai cột thành [f]_B',
              latex: tex`[f]_B = \Big[\, [f(u_1)]_B \;\Big|\; [f(u_2)]_B \,\Big] = \begin{pmatrix} \hlR{5} & \hlA{6} \\ \hlR{-1} & \hlA{-1} \end{pmatrix}`,
              transitionLabel: 'Ghép cột 1 và cột 2 theo thứ tự',
              explanation: tex`Dựng đứng cột 1 là $(5, -1)^T$ và cột 2 là $(6, -1)^T$ ta thu được $[f]_B$. Mẹo kiểm tra đáp án siêu đẳng: ma trận chính tắc là $A = \begin{pmatrix} 3 & 1 \\ 2 & 1 \end{pmatrix}$ có tổng chéo chính $\operatorname{tr}(A) = 3 + 1 = 4$, còn $\operatorname{tr}([f]_B) = 5 + (-1) = 4$ và $\det([f]_B) = -5 - (-6) = 1 = \det(A)$ — đúng tuyệt đối $100\%$!`,
              narrationText: 'Bước 6: Ghép cột thứ nhất 5, âm 1 và cột thứ hai 6, âm 1 lại với nhau, ta thu được ma trận biểu diễn của f trong cơ sở B. Kiểm tra tổng đường chéo chính bằng 4 và định thức bằng 1 khớp hoàn toàn với ma trận chính tắc.',
              durationMs: 5000,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch6-matrix-of-linear-map',
                  role: 'primary',
                  whyUsed: 'Ghép hai cột tọa độ [f(u₁)]_B và [f(u₂)]_B thành ma trận [f]_B.',
                  mappings: [
                    { symbolLatex: tex`[f(u_1)]_B`, expressionLatex: tex`(5, -1)^T` },
                    { symbolLatex: tex`[f(u_2)]_B`, expressionLatex: tex`(6, -1)^T` }
                  ]
                },
                {
                  formulaId: 'tcc1-ch6-change-of-basis-similarity',
                  role: 'related',
                  whyUsed: 'Kiểm chứng chéo bằng tính bất biến của vết (trace) và định thức giữa hai ma trận cùng biểu diễn một toán tử.',
                  mappings: [
                    { symbolLatex: tex`\operatorname{tr}([f]_B) = \operatorname{tr}(A)`, expressionLatex: tex`5 + (-1) = 3 + 1 = 4` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Đã có đủ 2 cột tọa độ [f(u₁)]_B và [f(u₂)]_B.',
                whyThisStep: 'Kiểm tra tổng đường chéo chính tr([f]_B) = tr(A) chỉ mất 2 giây nhưng phát hiện được 99% lỗi tính toán!',
                pitfallToAvoid: 'Không được viết nằm ngang thành [[5, -1], [6, -1]]!'
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc1-ch6-q-mat-1',
          question: tex`Cho ánh xạ tuyến tính $f: \mathbb{R}^4 \to \mathbb{R}^3$. Ma trận biểu diễn $A = [f]_{B, B'}$ của $f$ trong một cặp cơ sở bất kỳ có kích thước là bao nhiêu?`,
          options: [
            tex`4 \times 3`,
            tex`3 \times 4`,
            tex`4 \times 4`,
            tex`3 \times 3`
          ],
          correctIndex: 1,
          explanation: tex`Ma trận $[f]_{B, B'}$ có $4$ cột ứng với $4$ vector cơ sở nguồn của $\mathbb{R}^4$, và mỗi cột có $3$ dòng tọa độ theo cơ sở đích của $\mathbb{R}^3$. Vậy kích thước của $A$ là $3 \times 4$.`
        },
        {
          id: 'tcc1-ch6-q-mat-2',
          question: tex`Cho toán tử tuyến tính $f: V \to V$ và cơ sở $B = \{u_1, u_2\}$ thỏa mãn $f(u_1) = 2u_1 - 3u_2$ và $f(u_2) = 4u_1 + 5u_2$. Ma trận $[f]_B$ của $f$ trong cơ sở $B$ là ma trận nào?`,
          options: [
            tex`\begin{pmatrix} 2 & -3 \\ 4 & 5 \end{pmatrix}`,
            tex`\begin{pmatrix} 2 & 4 \\ -3 & 5 \end{pmatrix}`,
            tex`\begin{pmatrix} -3 & 5 \\ 2 & 4 \end{pmatrix}`,
            tex`\begin{pmatrix} 4 & 2 \\ 5 & -3 \end{pmatrix}`
          ],
          correctIndex: 1,
          explanation: tex`Tọa độ $[f(u_1)]_B = (2, -3)^T$ phải được dựng đứng làm CỘT 1, và $[f(u_2)]_B = (4, 5)^T$ dựng đứng làm CỘT 2, cho ta $\begin{pmatrix} 2 & 4 \\ -3 & 5 \end{pmatrix}$. Đáp án đầu là bẫy xếp theo dòng!`
        }
      ]
    },

    // =========================================================================
    // 4. CÔNG THỨC ĐỔI CƠ SỞ CỦA TOÁN TỬ TUYẾN TÍNH & MA TRẬN ĐỒNG DẠNG
    // =========================================================================
    {
      id: 'tcc1-ch6-change-of-basis-similarity',
      kind: 'main',
      courseId: 'tcc1',
      chapterId: 'tcc1-ch6-linear-maps',
      order: 4,
      title: 'Công thức đổi cơ sở của Toán tử tuyến tính & Ma trận đồng dạng',
      shortTitle: 'Đổi cơ sở & Ma trận đồng dạng',
      level: 'nang-cao',
      universityTopic: 'Đại số tuyến tính — Ma trận chuyển cơ sở & Quan hệ đồng dạng',
      formulaLatex: tex`[f]_{B'} = P^{-1} [f]_B P \qquad \big(\text{hay } B_{\text{mới}} = P^{-1} A_{\text{cũ}} P, \text{ ký hiệu } B_{\text{mới}} \sim A_{\text{cũ}}\big)`,
      conditionsLatex: tex`f: V \to V, \; P = P_{B \to B'} = \big[\, [u'_1]_B \mid \dots \mid [u'_n]_B \,\big] \text{ là ma trận chuyển từ cơ sở cũ } B \text{ sang cơ sở mới } B'`,
      plainLanguage: tex`Cùng một toán tử biến đổi hình học $f$, nhưng nhìn qua hai hệ trục tọa độ khác nhau $B$ (cũ) và $B'$ (mới) sẽ cho ra hai bảng số khác nhau $A$ và $B_{\text{mới}}$. Để tính tác động trong hệ mới $B'$, ta làm chuỗi 3 bước "Phiên dịch — Hành động — Dịch ngược": nhân $P$ bên phải để dịch tọa độ mới về hệ cũ ($[x]_B = P [x]_{B'}$), nhân $A$ để thực hiện phép biến đổi trong hệ cũ, rồi nhân $P^{-1}$ bên trái để dịch kết quả quay lại hệ mới! Hai ma trận liên hệ bởi $B = P^{-1} A P$ gọi là hai **ma trận đồng dạng**.`,
      miniExampleLatex: tex`P = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix} \implies P^{-1} = \begin{pmatrix} 1 & -1 \\ 0 & 1 \end{pmatrix}; \quad A \sim P^{-1} A P \implies \operatorname{tr}(P^{-1} A P) = \operatorname{tr}(A)`,
      miniExampleNote: tex`Dù đổi sang cơ sở nào, vết (tổng đường chéo chính) và định thức của ma trận toán tử vẫn giữ nguyên không đổi!`,
      variants: [
        {
          title: 'Trường hợp xuất phát từ cơ sở chính tắc E sang cơ sở mới B\'',
          latex: tex`[f]_{B'} = P^{-1} [f]_E P, \qquad \text{với } P = \big[\, u'_1 \;\big|\; u'_2 \;\big|\; \dots \;\big|\; u'_n \,\big]`,
          note: tex`Khi cơ sở cũ là chính tắc $E$, ma trận chuyển cơ sở $P$ lập cực dễ: chỉ việc dựng đứng các vector của cơ sở mới $B'$ thành từng cột!`
        },
        {
          title: 'Công thức đổi tọa độ vector đi kèm (Cẩn thận chiều ngược với cơ sở!)',
          latex: tex`[x]_B = P \cdot [x]_{B'} \iff [x]_{B'} = P^{-1} \cdot [x]_B`,
          note: tex`Cơ sở mới biểu diễn qua cơ sở cũ bằng $P$, thì tọa độ cũ bằng $P$ nhân tọa độ mới!`
        },
        {
          title: '4 Đại lượng Bất biến Sống còn của hai Ma trận Đồng dạng (B = P⁻¹ A P)',
          latex: tex`B \sim A \implies \begin{cases} \operatorname{tr}(B) = \operatorname{tr}(A) \\ \det(B) = \det(A) \\ \operatorname{rank}(B) = \operatorname{rank}(A) \\ \det(B - \lambda I) = \det(A - \lambda I) \end{cases}`,
          note: tex`Hai ma trận đồng dạng có cùng vết, cùng định thức, cùng hạng và cùng đa thức đặc trưng (cùng tập trị riêng — nền tảng của Chương 7 Chéo hóa!).`
        },
        {
          title: 'Công thức đổi cặp cơ sở tổng quát cho ánh xạ f: V → W',
          latex: tex`[f]_{B_1, B_2} = Q^{-1} [f]_{B, B'} P \qquad (P = P_{B \to B_1}, \; Q = P_{B' \to B_2})`,
          note: tex`Khi $V = W$ và $B = B'$, $B_1 = B_2$ thì $Q = P$ và thu về công thức đồng dạng $P^{-1} A P$.`
        }
      ],
      patternRecognition: [
        tex`Đề bài cho sẵn ma trận $A = [f]_E$ (hoặc $[f]_B$) và yêu cầu tìm ma trận của $f$ trong một cơ sở mới $B'$.`,
        tex`Đề bài hỏi hai ma trận cho trước có đồng dạng với nhau hay không, hoặc cho $A \sim B$ tìm tham số chưa biết.`,
        tex`Bước cốt lõi nối Chương 6 sang Chương 7: tìm cơ sở mới $B'$ gồm toàn các vector riêng để ma trận mới $D = P^{-1} A P$ trở thành ma trận đường chéo!`
      ],
      patternKeywords: [
        'cong thuc doi co so',
        'ma tran chuyen co so',
        'ma tran dong dang',
        'P^-1 A P',
        'bat bien dong dang',
        'vet va dinh thuc'
      ],
      examTips: [
        tex`Cách nhớ vị trí $P^{-1}$ và $P$ không bao giờ nhầm: viết nối đuôi chỉ số $[f]_{B'} = P_{B' \to B} \cdot [f]_B \cdot P_{B \to B'}$ (chỉ số $B$ ở giữa khử nhau giống nhân phân số!). Nếu đặt $P = P_{B \to B'}$ (cũ $\to$ mới) thì $P^{-1}$ luôn đứng BÊN TRÁI, $P$ đứng BÊN PHẢI: $P^{-1} A P$!`,
        tex`Với ma trận cấp 2 $P = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$, thuộc lòng công thức nghịch đảo thần tốc $P^{-1} = \frac{1}{ad - bc} \begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$ (đổi chỗ đường chéo chính, đổi dấu đường chéo phụ!).`
      ],
      classicMistakes: [
        tex`Đặt nhầm vị trí nghịch đảo thành $B = P A P^{-1}$ trong khi lập $P$ theo các cột của cơ sở mới — kết quả sẽ sai hoàn toàn vì phép nhân ma trận không giao hoán!`,
        tex`Thấy hai ma trận có cùng vết ($\operatorname{tr}$) và cùng định thức ($\det$) liền kết luận ngay chúng đồng dạng! Cẩn thận: cùng $\operatorname{tr}, \det$ chỉ là điều kiện CẦN (ví dụ $\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$ và $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ có cùng vết $2$, định thức $1$ nhưng KHÔNG đồng dạng!).`
      ],
      prerequisiteIds: [
        'pre-arith-sign-mul',
        'pre-arith-sign-add',
        'pre-eq-quadratic-viet',
        'tcc1-ch6-matrix-of-linear-map'
      ],
      relatedFormulaIds: [
        'tcc1-ch6-matrix-of-linear-map',
        'tcc1-ch7-diagonalization-process'
      ],
      workedExamples: [
        {
          id: 'tcc1-ch6-ex-similarity-change-1',
          difficulty: 'trung-binh',
          title: 'Dùng công thức P⁻¹ A P tìm ma trận của toán tử trong cơ sở mới B\'',
          problemStatement: tex`Cho toán tử tuyến tính $f: \mathbb{R}^2 \to \mathbb{R}^2$ có ma trận trong cơ sở chính tắc $E$ là $A = \begin{pmatrix} 3 & 1 \\ 2 & 1 \end{pmatrix}$. Bằng công thức đổi cơ sở $[f]_{B'} = P^{-1} A P$, hãy tìm ma trận của $f$ trong cơ sở mới $B' = \{u'_1 = (1, 1), \; u'_2 = (1, 2)\}$ và kiểm chứng tính bất biến của vết và định thức.`,
          problemLatex: tex`A = [f]_E = \begin{pmatrix} 3 & 1 \\ 2 & 1 \end{pmatrix}, \quad B' = \{(1, 1), (1, 2)\} \implies [f]_{B'} = P^{-1} A P = ?`,
          goalSummary: 'Lập ma trận chuyển cơ sở P từ E sang B\' bằng cách dựng các cột cơ sở mới, tìm P⁻¹ cấp 2, thực hiện hai phép nhân ma trận liên tiếp P⁻¹(AP) rồi đối chiếu vết và định thức.',
          finalAnswerLatex: tex`P = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}, \quad P^{-1} = \begin{pmatrix} 2 & -1 \\ -1 & 1 \end{pmatrix}, \quad [f]_{B'} = \begin{pmatrix} 5 & 6 \\ -1 & -1 \end{pmatrix}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Lập ma trận chuyển cơ sở P từ cơ sở chính tắc E sang cơ sở mới B\'',
              actionTag: 'Lập ma trận P theo cột',
              latex: tex`P = P_{E \to B'} = \Big[\, [u'_1]_E \;\Big|\; [u'_2]_E \,\Big] = \begin{pmatrix} \hlR{1} & \hlA{1} \\ \hlR{1} & \hlA{2} \end{pmatrix}`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Vì cơ sở cũ là chính tắc $E$, ma trận chuyển cơ sở $P$ được lập ngay bằng cách dựng đứng vector $u'_1 = (1, 1)$ thành cột 1 và $u'_2 = (1, 2)$ thành cột 2.`,
              narrationText: 'Bước 1: Lập ma trận chuyển cơ sở P từ cơ sở chính tắc sang cơ sở mới B phẩy bằng cách dựng đứng u1 phẩy là 1, 1 làm cột 1 và u2 phẩy là 1, 2 làm cột 2.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch6-change-of-basis-similarity',
                  role: 'primary',
                  whyUsed: 'Xây dựng ma trận chuyển cơ sở P = P_{E → B\'} từ các cột tọa độ của cơ sở mới.',
                  mappings: [
                    { symbolLatex: tex`u'_1`, expressionLatex: tex`(1, 1)^T` },
                    { symbolLatex: tex`u'_2`, expressionLatex: tex`(1, 2)^T` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Đổi từ cơ sở chính tắc E sang cơ sở mới B\'.',
                whyThisStep: 'Luôn nhớ quy ước chuẩn: các vector cơ sở mới xếp THEO CỘT để tạo thành P!',
                pitfallToAvoid: 'Ở bài này P tình cờ đối xứng nên xếp dòng hay cột giống nhau, nhưng ở bài tổng quát xếp theo dòng là sai!'
              }
            },
            {
              stepIndex: 2,
              title: 'Tính định thức det(P) để kiểm tra khả nghịch và chuẩn bị tìm P⁻¹',
              actionTag: 'Tính det(P)',
              latex: tex`\det(P) = \begin{vmatrix} 1 & 1 \\ 1 & 2 \end{vmatrix} = \hlT{1 \cdot 2 - 1 \cdot 1} = 2 - 1 = \hlR{1 \neq 0}`,
              transitionLabel: 'Nhân chéo chính trừ chéo phụ',
              explanation: tex`Định thức $\det(P) = 1 \cdot 2 - 1 \cdot 1 = 1 \neq 0$, vừa khẳng định $B'$ thực sự là một cơ sở của $\mathbb{R}^2$, vừa giúp $P^{-1}$ không hề chứa phân số!`,
              narrationText: 'Bước 2: Tính định thức của ma trận P bằng 1 nhân 2 trừ 1 nhân 1 bằng 1 khác 0, do đó P khả nghịch và ma trận nghịch đảo có toàn bộ phần tử là số nguyên.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-mul',
                  role: 'prerequisite',
                  whyUsed: 'Tính hiệu hai tích trong định thức cấp 2: ad - bc.',
                  mappings: [
                    { symbolLatex: tex`ad - bc`, expressionLatex: tex`1\cdot 2 - 1\cdot 1 = 1` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Cần tìm nghịch đảo P⁻¹ của ma trận vuông cấp 2.',
                whyThisStep: 'Tính det(P) trước để chia ở hệ số 1/det(P).',
                pitfallToAvoid: 'Nếu tính ra det(P) = 0 nghĩa là hệ vector đề cho không phải cơ sở hoặc bạn chép nhầm tọa độ!'
              }
            },
            {
              stepIndex: 3,
              title: 'Tìm ma trận nghịch đảo P⁻¹ bằng quy tắc cấp 2',
              actionTag: 'Lập ma trận nghịch đảo P⁻¹',
              latex: tex`P^{-1} = \frac{1}{\det(P)} \begin{pmatrix} d & -b \\ -c & a \end{pmatrix} = \frac{1}{1} \begin{pmatrix} \hlR{2} & \hlM{-1} \\ \hlM{-1} & \hlR{1} \end{pmatrix} = \begin{pmatrix} 2 & -1 \\ -1 & 1 \end{pmatrix}`,
              transitionLabel: 'Đổi chỗ chéo chính, đổi dấu chéo phụ',
              explanation: tex`Với $P = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}$: đổi chỗ hai phần tử đường chéo chính ($1 \leftrightarrow 2$) và đổi dấu hai phần tử đường chéo phụ ($1 \to -1$), chia cho $\det(P) = 1$.`,
              narrationText: 'Bước 3: Áp dụng quy tắc tìm ma trận nghịch đảo cấp 2: đổi chỗ hai số trên đường chéo chính là 1 và 2, đổi dấu hai số trên đường chéo phụ thành âm 1 và âm 1.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch6-change-of-basis-similarity',
                  role: 'primary',
                  whyUsed: 'Tìm thừa số bên trái P⁻¹ trong công thức đồng dạng P⁻¹ A P.',
                  mappings: [
                    { symbolLatex: tex`P`, expressionLatex: tex`\begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}` },
                    { symbolLatex: tex`P^{-1}`, expressionLatex: tex`\begin{pmatrix} 2 & -1 \\ -1 & 1 \end{pmatrix}` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Ma trận vuông cấp 2 có det(P) = 1.',
                whyThisStep: 'Kiểm tra nhẩm P⁻¹ · P: dòng 1 nhân cột 1 là 2(1) + (-1)(1) = 1; dòng 1 nhân cột 2 là 2(1) + (-1)(2) = 0, đúng ma trận đơn vị I!',
                pitfallToAvoid: 'Đừng nhầm lẫn giữa "đổi chỗ" và "đổi dấu": chéo chính ĐỔI CHỖ, chéo phụ ĐỔI DẤU!'
              }
            },
            {
              stepIndex: 4,
              title: 'Thực hiện phép nhân ma trận nửa bên phải M = A · P',
              actionTag: 'Nhân A · P trước',
              latex: tex`A \cdot P = \begin{pmatrix} 3 & 1 \\ 2 & 1 \end{pmatrix} \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix} = \begin{pmatrix} \hlT{3\cdot 1 + 1\cdot 1} & \hlT{3\cdot 1 + 1\cdot 2} \\ \hlT{2\cdot 1 + 1\cdot 1} & \hlT{2\cdot 1 + 1\cdot 2} \end{pmatrix} = \begin{pmatrix} \hlR{4} & \hlR{5} \\ \hlR{3} & \hlR{4} \end{pmatrix}`,
              transitionLabel: 'Nhân dòng của A với cột của P',
              explanation: tex`Để tính $P^{-1} A P$ không nhầm, ta luôn nhân hai ma trận một lần: tính tích $A P$ trước được $\begin{pmatrix} 4 & 5 \\ 3 & 4 \end{pmatrix}$. (Chú ý hai cột $(4, 3)^T$ và $(5, 4)^T$ chính là $f(u'_1)$ và $f(u'_2)$ trong cơ sở chính tắc!).`,
              narrationText: 'Bước 4: Nhân hai ma trận bên phải A nhân P trước theo quy tắc dòng nhân cột: ta thu được ma trận trung gian gồm dòng trên là 4, 5 và dòng dưới là 3, 4.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch6-change-of-basis-similarity',
                  role: 'primary',
                  whyUsed: 'Tính tích trung gian A · P trong biểu thức P⁻¹ · (A · P).',
                  mappings: [
                    { symbolLatex: tex`A \cdot P`, expressionLatex: tex`\begin{pmatrix} 4 & 5 \\ 3 & 4 \end{pmatrix}` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Tích ba ma trận P⁻¹ · A · P.',
                whyThisStep: 'Tách thành 2 bước nhân đôi một giúp không bao giờ bị nhầm chỉ số dòng - cột.',
                pitfallToAvoid: 'Giữ đúng thứ tự A đứng trái, P đứng phải!'
              }
            },
            {
              stepIndex: 5,
              title: 'Nhân P⁻¹ vào bên trái tích (A · P) để thu được [f]_{B\'}',
              actionTag: 'Tính P⁻¹ · (AP)',
              latex: tex`[f]_{B'} = P^{-1} (A P) = \begin{pmatrix} 2 & -1 \\ -1 & 1 \end{pmatrix} \begin{pmatrix} 4 & 5 \\ 3 & 4 \end{pmatrix} = \begin{pmatrix} \hlT{2\cdot 4 - 1\cdot 3} & \hlT{2\cdot 5 - 1\cdot 4} \\ \hlT{-1\cdot 4 + 1\cdot 3} & \hlT{-1\cdot 5 + 1\cdot 4} \end{pmatrix} = \begin{pmatrix} \hlR{5} & \hlR{6} \\ \hlR{-1} & \hlR{-1} \end{pmatrix}`,
              transitionLabel: 'Nhân P⁻¹ vào bên trái ma trận trung gian',
              explanation: tex`Nhân $P^{-1}$ từ bên trái vào $(AP)$: ô $(1,1)$ là $8 - 3 = 5$; ô $(1,2)$ là $10 - 4 = 6$; ô $(2,1)$ là $-4 + 3 = -1$; ô $(2,2)$ là $-5 + 4 = -1$. Kết quả khớp $100\%$ với cách lập trực tiếp theo định nghĩa ở Công thức 3!`,
              narrationText: 'Bước 5: Nhân ma trận P nghịch đảo vào bên trái ma trận trung gian vừa tính: ta thu được ma trận của f trong cơ sở B phẩy gồm dòng trên là 5, 6 và dòng dưới là âm 1, âm 1.',
              durationMs: 5200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch6-change-of-basis-similarity',
                  role: 'primary',
                  whyUsed: 'Hoàn tất công thức đổi cơ sở [f]_{B\'} = P⁻¹ A P.',
                  mappings: [
                    { symbolLatex: tex`[f]_{B'}`, expressionLatex: tex`\begin{pmatrix} 5 & 6 \\ -1 & -1 \end{pmatrix}` }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Cộng hai số trái dấu -4 + 3 = -1 và -5 + 4 = -1.',
                  mappings: [
                    { symbolLatex: tex`-4 + 3`, expressionLatex: tex`-1` },
                    { symbolLatex: tex`-5 + 4`, expressionLatex: tex`-1` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Đã có P⁻¹ và tích (AP).',
                whyThisStep: 'Phải đặt P⁻¹ ở BÊN TRÁI (AP), tuyệt đối không đặt bên phải thành (AP)P⁻¹!',
                pitfallToAvoid: 'Phép nhân ma trận không giao hoán: nếu nhân (AP)P⁻¹ kết quả sẽ bị sai hoàn toàn!'
              }
            },
            {
              stepIndex: 6,
              title: 'Kiểm chứng hai bất biến vết (trace) và định thức (det) của hai ma trận đồng dạng',
              actionTag: 'Kiểm tra tr và det',
              latex: tex`\begin{cases} \operatorname{tr}([f]_{B'}) = 5 + (-1) = \hlR{4} = 3 + 1 = \operatorname{tr}(A) \\ \det([f]_{B'}) = 5(-1) - 6(-1) = -5 + 6 = \hlR{1} = 3\cdot 1 - 1\cdot 2 = \det(A) \end{cases}`,
              transitionLabel: 'Đối chiếu bất biến đồng dạng với A',
              explanation: tex`Cả vết ($\operatorname{tr} = 4$) lẫn định thức ($\det = 1$) của ma trận mới $[f]_{B'}$ đều bằng khít với ma trận cũ $A$, chứng minh phép tính $P^{-1} A P$ hoàn toàn không có bất kỳ sai sót nào!`,
              narrationText: 'Bước 6: Kiểm chứng các đại lượng bất biến của ma trận đồng dạng: cả hai ma trận đều có tổng đường chéo chính bằng 4 và định thức bằng 1, xác nhận đáp án chính xác tuyệt đối.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch6-change-of-basis-similarity',
                  role: 'primary',
                  whyUsed: 'Sử dụng tính bất biến tr(P⁻¹AP) = tr(A) và det(P⁻¹AP) = det(A).',
                  mappings: [
                    { symbolLatex: tex`\operatorname{tr}(B) = \operatorname{tr}(A)`, expressionLatex: tex`4 = 4` },
                    { symbolLatex: tex`\det(B) = \det(A)`, expressionLatex: tex`1 = 1` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Hoàn thành phép nhân P⁻¹ A P.',
                whyThisStep: 'Trong phòng thi, bước kiểm tra vết và định thức này là bảo hiểm vàng 100% chống trượt điểm tính toán!',
                pitfallToAvoid: 'Nếu tr(B) ≠ tr(A), hãy kiểm tra lại ngay dấu âm trong P⁻¹ hoặc thứ tự nhân ma trận.'
              }
            }
          ]
        },
        {
          id: 'tcc1-ch6-ex-similarity-invariants-2',
          difficulty: 'de',
          title: 'Ứng dụng bất biến đồng dạng (vết & định thức) kết hợp Vi-ét tìm tham số',
          problemStatement: tex`Biết rằng ma trận $A = \begin{pmatrix} 2 & 3 \\ 1 & 4 \end{pmatrix}$ đồng dạng với ma trận chéo $B = \begin{pmatrix} x & 0 \\ 0 & y \end{pmatrix}$ (trong đó $x < y$). Không cần tìm ma trận chuyển cơ sở $P$, hãy tìm nhanh $x$ và $y$.`,
          problemLatex: tex`A = \begin{pmatrix} 2 & 3 \\ 1 & 4 \end{pmatrix} \sim B = \begin{pmatrix} x & 0 \\ 0 & y \end{pmatrix} \;\; (x < y) \implies x = ?, \; y = ?`,
          goalSummary: 'Sử dụng hai bất biến tr(B) = tr(A) và det(B) = det(A) để tìm tổng x + y và tích xy, sau đó giải phương trình bậc hai theo định lý Vi-ét đảo.',
          finalAnswerLatex: tex`x = 1, \qquad y = 5`,
          steps: [
            {
              stepIndex: 1,
              title: 'Khai thác điều kiện đồng dạng A ~ B lập hệ bất biến vết và định thức',
              actionTag: 'Áp dụng bất biến đồng dạng',
              latex: tex`A \sim B \implies \begin{cases} \hlA{\operatorname{tr}(B) = \operatorname{tr}(A)} \\ \hlA{\det(B) = \det(A)} \end{cases}`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Hai ma trận đồng dạng ($B = P^{-1} A P$) luôn bảo toàn tổng các phần tử trên đường chéo chính (vết) và định thức.`,
              narrationText: 'Bước 1: Vì hai ma trận A và B đồng dạng với nhau nên vết của B phải bằng vết của A và định thức của B phải bằng định thức của A.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch6-change-of-basis-similarity',
                  role: 'primary',
                  whyUsed: 'Áp dụng tính chất bất biến của vết và định thức dưới phép biến đổi đồng dạng.',
                  mappings: [
                    { symbolLatex: tex`B \sim A`, expressionLatex: tex`\operatorname{tr}(B) = \operatorname{tr}(A), \; \det(B) = \det(A)` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Đề bài cho "A đồng dạng với B" và hỏi các phần tử chưa biết trong B.',
                whyThisStep: 'Dùng bất biến giúp giải ra ngay đáp án trong 30 giây mà không cần tính P hay P⁻¹.',
                pitfallToAvoid: 'Chỉ các phần tử trên đường chéo chính mới tham gia vào vết tr(A), đừng cộng cả 4 ô của ma trận!'
              }
            },
            {
              stepIndex: 2,
              title: 'Tính vết của A và B để tìm tổng S = x + y',
              actionTag: 'Tính tổng x + y',
              latex: tex`\operatorname{tr}(B) = \operatorname{tr}(A) \iff \hlT{x + y} = \hlT{2 + 4} \iff x + y = \hlR{6}`,
              transitionLabel: 'Cộng các phần tử trên đường chéo chính',
              explanation: tex`Vết của $B$ là $x + y$, vết của $A$ là $2 + 4 = 6$. Do đó ta có tổng $S = x + y = 6$.`,
              narrationText: 'Bước 2: Cân bằng tổng đường chéo chính của hai ma trận: x cộng y bằng 2 cộng 4 bằng 6.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch6-change-of-basis-similarity',
                  role: 'primary',
                  whyUsed: 'Vết tr(M) = m₁₁ + m₂₂.',
                  mappings: [
                    { symbolLatex: tex`\operatorname{tr}(B)`, expressionLatex: tex`x + y` },
                    { symbolLatex: tex`\operatorname{tr}(A)`, expressionLatex: tex`2 + 4 = 6` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Đường chéo chính của A là (2, 4) và của B là (x, y).',
                whyThisStep: 'Thu được tổng S = x + y = 6 phục vụ định lý Vi-ét đảo.',
                pitfallToAvoid: 'Đừng lấy nhầm đường chéo phụ 3 + 1 = 4!'
              }
            },
            {
              stepIndex: 3,
              title: 'Tính định thức của A và B để tìm tích P = x · y',
              actionTag: 'Tính tích x · y',
              latex: tex`\det(B) = \det(A) \iff \hlT{x \cdot y - 0 \cdot 0} = \hlT{2 \cdot 4 - 3 \cdot 1} \iff xy = 8 - 3 = \hlR{5}`,
              transitionLabel: 'Cân bằng hai định thức cấp 2',
              explanation: tex`Định thức của ma trận chéo $B$ bằng tích đường chéo chính $xy$; định thức của $A$ bằng $2 \cdot 4 - 3 \cdot 1 = 8 - 3 = 5$. Suy ra tích $P = xy = 5$.`,
              narrationText: 'Bước 3: Cân bằng hai định thức: x nhân y bằng 2 nhân 4 trừ 3 nhân 1, bằng 8 trừ 3 bằng 5.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch6-change-of-basis-similarity',
                  role: 'primary',
                  whyUsed: 'Sử dụng bất biến định thức det(B) = det(A).',
                  mappings: [
                    { symbolLatex: tex`\det(B)`, expressionLatex: tex`xy` },
                    { symbolLatex: tex`\det(A)`, expressionLatex: tex`2\cdot 4 - 3\cdot 1 = 5` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Ma trận B là ma trận chéo nên định thức bằng tích x·y.',
                whyThisStep: 'Kết hợp S = x + y = 6 và P = xy = 5 đưa bài toán về tìm hai số biết tổng và tích lớp 9!',
                pitfallToAvoid: 'Ở det(A), nhớ trừ đi tích đường chéo phụ 3·1 = 3 (8 - 3 = 5 chứ không phải 8).'
              }
            },
            {
              stepIndex: 4,
              title: 'Lập phương trình bậc hai theo định lý Vi-ét đảo',
              actionTag: 'Lập phương trình t² − St + P = 0',
              latex: tex`\begin{cases} x + y = 6 \\ xy = 5 \end{cases} \implies x, y \text{ là hai nghiệm của } \hlR{t^2 - 6t + 5 = 0}`,
              transitionLabel: 'Áp dụng định lý Vi-ét đảo',
              explanation: tex`Hai số có tổng $S = 6$ và tích $P = 5$ là hai nghiệm của phương trình bậc hai $t^2 - S t + P = 0$, tức $t^2 - 6t + 5 = 0$.`,
              narrationText: 'Bước 4: Theo định lý Vi-ét đảo, hai số x và y có tổng bằng 6 và tích bằng 5 là hai nghiệm của phương trình bậc hai t bình trừ 6t cộng 5 bằng 0.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-eq-quadratic-viet',
                  role: 'prerequisite',
                  whyUsed: 'Định lý Vi-ét đảo: x + y = S, xy = P ⇒ t² - St + P = 0.',
                  mappings: [
                    { symbolLatex: tex`S`, expressionLatex: tex`6` },
                    { symbolLatex: tex`P`, expressionLatex: tex`5` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Hệ đối xứng tổng và tích của hai ẩn.',
                whyThisStep: 'Thực chất phương trình t² - 6t + 5 = 0 chính là phương trình đặc trưng tìm trị riêng của A ở Chương 7!',
                pitfallToAvoid: 'Nhớ dấu trước St là DẤU TRỪ (-6t) còn trước P là DẤU CỘNG (+5)!'
              }
            },
            {
              stepIndex: 5,
              title: 'Nhẩm nghiệm đặc biệt a + b + c = 0 (hoặc tách nhân tử)',
              actionTag: 'Giải phương trình bậc hai',
              latex: tex`t^2 - 6t + 5 = 0 \iff \hlT{(t - 1)(t - 5)} = 0 \iff \hlR{t = 1 \;\text{ hoặc }\; t = 5}`,
              transitionLabel: 'Nhẩm a + b + c = 1 − 6 + 5 = 0',
              explanation: tex`Phương trình có tổng các hệ số $1 + (-6) + 5 = 0$ nên có một nghiệm $t_1 = 1$ và nghiệm kia $t_2 = \frac{c}{a} = 5$.`,
              narrationText: 'Bước 5: Phương trình bậc hai có tổng các hệ số 1 trừ 6 cộng 5 bằng 0 nên có hai nghiệm là t bằng 1 và t bằng 5.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-eq-quadratic-viet',
                  role: 'prerequisite',
                  whyUsed: 'Nhẩm nghiệm nhanh phương trình bậc hai khi a + b + c = 0: t₁ = 1, t₂ = c/a.',
                  mappings: [
                    { symbolLatex: tex`a + b + c`, expressionLatex: tex`1 - 6 + 5 = 0` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Tổng hệ số 1 - 6 + 5 = 0.',
                whyThisStep: 'Nhẩm Vi-ét ra nghiệm trong 1 giây không cần tính Δ.',
                pitfallToAvoid: 'Kiểm tra lại 1 + 5 = 6 và 1 · 5 = 5 đúng khít!'
              }
            },
            {
              stepIndex: 6,
              title: 'Đối chiếu điều kiện thứ tự x < y để kết luận đáp án',
              actionTag: 'Chọn cặp (x, y) thỏa x < y',
              latex: tex`x < y \implies \hlR{x = 1, \quad y = 5}`,
              transitionLabel: 'Áp dụng điều kiện x < y của đề bài',
              explanation: tex`Do đề bài quy định $x < y$, trong hai giá trị $\{1, 5\}$ ta chọn $x = 1$ và $y = 5$.`,
              narrationText: 'Bước 6: Đối chiếu điều kiện x nhỏ hơn y của đề bài, ta kết luận x bằng 1 và y bằng 5.',
              durationMs: 3600,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch6-change-of-basis-similarity',
                  role: 'primary',
                  whyUsed: 'Xác định hoàn tất hai phần tử trên đường chéo của ma trận đồng dạng B.',
                  mappings: [
                    { symbolLatex: tex`B`, expressionLatex: tex`\begin{pmatrix} 1 & 0 \\ 0 & 5 \end{pmatrix}` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Ràng buộc x < y trong đề bài.',
                whyThisStep: 'Loại nghiệm đảo vị trí (5, 1) để chốt một đáp án duy nhất.',
                pitfallToAvoid: 'Luôn đọc lại đề trước khi kết luận xem đề yêu cầu x < y hay x > y!'
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc1-ch6-q-sim-1',
          question: tex`Cho toán tử tuyến tính $f: V \to V$ có ma trận $A = [f]_B$ trong cơ sở cũ $B$. Nếu gọi $P = P_{B \to B'}$ là ma trận chuyển cơ sở từ $B$ sang cơ sở mới $B'$ thì ma trận $[f]_{B'}$ được tính theo công thức nào?`,
          options: [
            tex`[f]_{B'} = P A P^{-1}`,
            tex`[f]_{B'} = P^{-1} A P`,
            tex`[f]_{B'} = P^T A P`,
            tex`[f]_{B'} = A P`
          ],
          correctIndex: 1,
          explanation: tex`Công thức đổi cơ sở chuẩn của toán tử tuyến tính là $[f]_{B'} = P^{-1} [f]_B P = P^{-1} A P$ với $P = P_{B \to B'}$. Công thức $P^T A P$ chỉ đúng riêng khi $P$ là ma trận trực giao ($P^{-1} = P^T$).`
        },
        {
          id: 'tcc1-ch6-q-sim-2',
          question: tex`Nếu hai ma trận vuông $A$ và $B$ đồng dạng với nhau ($B = P^{-1} A P$) và biết $\operatorname{tr}(A) = 7$, $\det(A) = -3$, $\det(P) = 5$ thì $\operatorname{tr}(B)$ và $\det(B)$ lần lượt bằng bao nhiêu?`,
          options: [
            tex`\operatorname{tr}(B) = 7, \quad \det(B) = -3`,
            tex`\operatorname{tr}(B) = 35, \quad \det(B) = -15`,
            tex`\operatorname{tr}(B) = 7, \quad \det(B) = -75`,
            tex`\operatorname{tr}(B) = \frac{7}{5}, \quad \det(B) = -\frac{3}{5}`
          ],
          correctIndex: 0,
          explanation: tex`Con số $\det(P) = 5$ là thông tin gây nhiễu! Vì $\det(B) = \det(P^{-1})\det(A)\det(P) = \frac{1}{5} \cdot (-3) \cdot 5 = -3$ và $\operatorname{tr}(P^{-1} A P) = \operatorname{tr}(A) = 7$, cả vết và định thức đều BẤT BIẾN không phụ thuộc vào $\det(P)$!`
        }
      ]
    }
  ];

  if (typeof window !== 'undefined' && window.MathRegistry) {
    window.MathRegistry.registerFormulas(FORMULAS);
  }
})();
