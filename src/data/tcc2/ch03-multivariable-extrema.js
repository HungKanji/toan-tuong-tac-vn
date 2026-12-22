(function () {
  'use strict';
  const tex = String.raw;

  const FORMULAS = [
    // =========================================================================
    // 1. CỰC TRỊ TỰ DO CỦA HÀM HAI BIẾN (HESSIAN Δ = AC - B²)
    // =========================================================================
    {
      id: 'tcc2-ch3-free-extrema-hessian',
      kind: 'main',
      courseId: 'tcc2',
      chapterId: 'tcc2-ch3-multivariable-extrema',
      order: 1,
      title: 'Cực trị tự do của hàm hai biến: Điểm dừng và Tiêu chuẩn định thức Hessian',
      shortTitle: 'Cực trị tự do (Hessian Δ = AC - B²)',
      universityTopic: 'Giải tích nhiều biến — Cực trị địa phương tự do & Ma trận Hessian',
      level: 'trung-binh',
      formulaLatex: tex`\begin{cases} f'_x(M_0) = 0 \\ f'_y(M_0) = 0 \end{cases}; \quad A = f''_{xx}(M_0),\; B = f''_{xy}(M_0),\; C = f''_{yy}(M_0),\; \Delta = \det H = AC - B^2`,
      conditionsLatex: tex`\Delta > 0 \implies \begin{cases} A > 0: \text{Cực tiểu} \\ A < 0: \text{Cực đại} \end{cases}; \qquad \Delta < 0 \implies \text{Không đạt cực trị (Điểm yên ngựa)}; \qquad \Delta = 0 \implies \text{Chưa kết luận được}`,
      plainLanguage: tex`Tìm đỉnh đồi (cực đại) hay đáy thung lũng (cực tiểu) của mặt địa hình $z = f(x, y)$ gồm đúng 2 pha: Pha 1 là tìm những chỗ mặt đất nằm ngang phẳng lặng theo cả hai chiều ($f'_x = 0$ và $f'_y = 0$, gọi là "điểm dừng"). Nhưng coi chừng! Trên núi có một chỗ cũng nằm ngang là "đèo yên ngựa" (đi hướng Bắc-Nam thì trũng xuống, đi hướng Đông-Tây lại nhô lên — không phải đỉnh cũng chẳng phải đáy!). Vì thế ta cần Pha 2: tính định thức Hessian $\Delta = AC - B^2$. Nếu $\Delta > 0$ thì mọi hướng đều cong cùng một kiểu ($A > 0$ lõm như cái bát $\to$ Cực tiểu; $A < 0$ úp như cái mũ $\to$ Cực đại); còn $\Delta < 0$ chính là đèo yên ngựa!`,
      miniExampleLatex: tex`f(x,y) = x^2 + y^2 - 2x \implies M_0(1,0);\; A=2, B=0, C=2 \implies \Delta = 4 > 0,\; A=2>0 \implies z_{\text{CT}} = f(1,0) = -1`,
      miniExampleNote: tex`$f'_x = 2x - 2 = 0 \implies x = 1$; $f'_y = 2y = 0 \implies y = 0$. Định thức $\Delta = 2\cdot 2 - 0^2 = 4 > 0$ và $A = 2 > 0$ nên đạt cực tiểu.`,
      variants: [
        {
          title: 'Quy ước giáo trình dùng D = B² - AC (Ngược dấu với Δ = AC - B²!)',
          latex: tex`D = B^2 - AC = -\Delta \implies \begin{cases} D < 0 \text{ (và } A > 0 \to \text{CT},\; A < 0 \to \text{CĐ)} \\ D > 0 \implies \text{Không đạt cực trị} \end{cases}`,
          note: tex`Một số giáo trình đặt $D = B^2 - AC$. Mẹo nhớ bất biến không bao giờ nhầm: hãy viết dưới dạng ĐỊNH THỨC ma trận Hessian $\Delta = \begin{vmatrix} A & B \\ B & C \end{vmatrix} = AC - B^2 > 0$ thì mới có cực trị!`
        },
        {
          title: 'Cách xử lý khi gặp trường hợp suy biến Δ = AC - B² = 0',
          latex: tex`\Delta = 0 \implies \text{Xét trực tiếp dấu của số gia } \Delta f = f(x_0 + \Delta x, y_0 + \Delta y) - f(x_0, y_0)`,
          note: tex`Ví dụ tại $(0,0)$: hàm $z = x^4 + y^4$ có $\Delta = 0$ nhưng $\Delta f = (\Delta x)^4 + (\Delta y)^4 > 0 \implies$ đạt cực tiểu; còn hàm $z = x^3 + y^3$ có $\Delta = 0$ nhưng đổi dấu quanh $(0,0) \implies$ không cực trị.`
        },
        {
          title: 'Tiêu chuẩn Sylvester cho cực trị tự do hàm 3 biến u = f(x, y, z)',
          latex: tex`H = \begin{pmatrix} u''_{xx} & u''_{xy} & u''_{xz} \\ u''_{yx} & u''_{yy} & u''_{yz} \\ u''_{zx} & u''_{zy} & u''_{zz} \end{pmatrix}_{M_0}: \begin{cases} \Delta_1 > 0, \Delta_2 > 0, \Delta_3 > 0 \implies \text{Cực tiểu} \\ \Delta_1 < 0, \Delta_2 > 0, \Delta_3 < 0 \implies \text{Cực đại} \end{cases}`,
          note: tex`Với $\Delta_1, \Delta_2, \Delta_3$ là 3 định thức con chính dẫn đầu của ma trận Hessian cấp $3 \times 3$.`
        }
      ],
      patternRecognition: [
        tex`Đề bài yêu cầu "Tìm cực trị (hoặc cực trị địa phương / cực trị tự do) của hàm số $z = f(x, y)$" mà KHÔNG kèm theo phương trình ràng buộc nào.`,
        tex`Hàm số thường là đa thức bậc 3, bậc 4 (như $x^3 + y^3 - 3xy$) hoặc tích đa thức với hàm mũ $e^{-(x^2+y^2)}$.`,
        tex`Bước giải hệ $\begin{cases} f'_x = 0 \\ f'_y = 0 \end{cases}$ thường dùng phép thế rút $y$ theo $x$ hoặc đặt nhân tử chung.`
      ],
      patternKeywords: [
        'cuc tri tu do',
        'diem dung',
        'ma tran Hessian',
        'AC - B^2',
        'diem yen ngua',
        'cuc dai cuc tieu ham hai bien'
      ],
      examTips: [
        tex`Khi giải hệ điểm dừng $\begin{cases} f'_x = 0 \\ f'_y = 0 \end{cases}$, TUYỆT ĐỐI KHÔNG tự ý chia hai vế cho $x$ hoặc $y$ khi chưa xét trường hợp $x = 0$ hoặc $y = 0$ — nếu chia mất biến bạn sẽ làm bay mất điểm dừng $(0, 0)$! Hãy luôn chuyển vế và ĐẶT NHÂN TỬ CHUNG!`,
        tex`Kẻ bảng tổng kết các điểm dừng gồm các cột: Điểm dừng $M_i$ | $A$ | $B$ | $C$ | $\Delta = AC - B^2$ | Kết luận & Giá trị $z(M_i)$. Vừa rõ ràng tuyệt đối, người chấm nhìn 3 giây cho tối đa điểm ngay!`
      ],
      classicMistakes: [
        tex`Nhầm lẫn dấu của $A$: thấy $A > 0$ lại kết luận "Cực đại" theo phản xạ tiếng Việt (dương = lớn)! Phải nhớ giống hệt parabol $y = ax^2$: $A > 0$ bề lõm quay lên nên đáy ở dưới là CỰC TIỂU; $A < 0$ úp xuống nên đỉnh ở trên là CỰC ĐẠI!`,
        tex`Quên kiểm tra miền xác định trước khi kết luận điểm dừng (ví dụ hàm chứa $\ln x$ đòi hỏi $x > 0$, giải hệ ra cả nghiệm $x = -1$ mà quên loại đi).`
      ],
      prerequisiteIds: [
        'pre-alg-distribute-factor',
        'pre-alg-transpose',
        'pre-eq-quadratic-viet',
        'pre-arith-sign-mul',
        'pre-deriv-power-rad'
      ],
      relatedFormulaIds: [
        'tcc2-ch2-partial-derivatives-schwarz',
        'tcc2-ch3-constrained-extrema-lagrange',
        'tcc2-ch3-global-minmax-closed-domain'
      ],
      workedExamples: [
        {
          id: 'tcc2-ch3-ex-free-01',
          difficulty: 'trung-binh',
          title: 'Tìm cực trị tự do của hàm bậc ba kinh điển z = x³ + y³ - 3xy',
          problemStatement: 'Tìm các điểm cực trị tự do (cực đại, cực tiểu) của hàm số hai biến sau trên ℝ²:',
          problemLatex: tex`z = f(x, y) = x^3 + y^3 - 3xy`,
          goalSummary: 'Giải hệ f\'_x = 0, f\'_y = 0 tìm đủ 2 điểm dừng (0, 0) và (1, 1), tính A, B, C và xét dấu Δ = AC - B² tại từng điểm để phân biệt điểm yên ngựa và điểm cực tiểu.',
          finalAnswerLatex: tex`M_1(0, 0) \text{ không là cực trị (yên ngựa)}; \quad M_2(1, 1) \text{ là điểm cực tiểu với } z_{\text{CT}} = f(1, 1) = -1`,
          steps: [
            {
              stepIndex: 1,
              title: 'Xác định miền xác định và tính các đạo hàm riêng cấp một',
              actionTag: 'Tính f\'_x và f\'_y',
              latex: tex`D = \mathbb{R}^2; \qquad \begin{cases} f'_x = (x^3 + y^3 - 3xy)'_x = \hlR{3x^2 - 3y} \\ f'_y = (x^3 + y^3 - 3xy)'_y = \hlR{3y^2 - 3x} \end{cases}`,
              transitionLabel: 'Đề bài xuất phát → Đạo hàm riêng cấp 1',
              explanation: tex`Hàm đa thức xác định trên toàn bộ $D = \mathbb{R}^2$. Lấy đạo hàm riêng cấp 1: theo $x$ (coi $y$ là hằng số) được $f'_x = 3x^2 - 3y$; theo $y$ (coi $x$ là hằng số) được $f'_y = 3y^2 - 3x$.`,
              narrationText: 'Bước một, hàm đa thức xác định trên toàn mặt phẳng R 2. Tính hai đạo hàm riêng cấp một được f phẩy x bằng 3 x bình trừ 3 y, và f phẩy y bằng 3 y bình trừ 3 x.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch2-partial-derivatives-schwarz',
                  role: 'related',
                  whyUsed: 'Tính đạo hàm riêng cấp 1 theo từng biến x và y.',
                  mappings: [
                    { symbolLatex: tex`f'_x, f'_y`, expressionLatex: tex`3x^2 - 3y,\; 3y^2 - 3x`, note: 'Hai vế trái của hệ điểm dừng' }
                  ]
                },
                {
                  formulaId: 'pre-deriv-power-rad',
                  role: 'prerequisite',
                  whyUsed: 'Đạo hàm lũy thừa (x^3)\' = 3x^2.',
                  mappings: [
                    { symbolLatex: tex`(x^3)'`, expressionLatex: tex`3x^2`, note: 'Hạ bậc từ 3 xuống 2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hàm đối xứng giữa $x$ và $y$ nên $f'_x$ và $f'_y$ cũng có cấu trúc đối xứng hoán vị chữ $x \leftrightarrow y$.`,
                whyThisStep: tex`Chuẩn bị lập hệ phương trình tìm điểm dừng.`,
                pitfallToAvoid: tex`Khi tính $f'_x$, hạng tử $+y^3$ đạo hàm bằng $0$, còn $-3xy$ đạo hàm ra $-3y$.`
              }
            },
            {
              stepIndex: 2,
              title: 'Thiết lập hệ phương trình điểm dừng và rút y theo x',
              actionTag: 'Lập hệ điểm dừng & Rút thế',
              latex: tex`\begin{cases} 3x^2 - 3y = 0 \\ 3y^2 - 3x = 0 \end{cases} \iff \begin{cases} \hlM{y = x^2} \\ y^2 - x = 0 \end{cases}`,
              transitionLabel: 'Chia hai vế cho 3 và rút y = x² từ PT đầu',
              explanation: tex`Cho $f'_x = 0$ và $f'_y = 0$, chia cả hai phương trình cho hằng số $3 \neq 0$. Từ phương trình thứ nhất $x^2 - y = 0$, ta rút gọn được $y = x^2$ cực kỳ thuận lợi để thế xuống phương trình dưới.`,
              narrationText: 'Bước hai, lập hệ phương trình hai đạo hàm riêng bằng 0 và chia gọn cho 3. Từ phương trình trên ta rút được y bằng x bình phương.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch3-free-extrema-hessian',
                  role: 'primary',
                  whyUsed: 'Điều kiện cần của cực trị tự do: điểm dừng là nghiệm của hệ f\'_x = 0, f\'_y = 0.',
                  mappings: [
                    { symbolLatex: tex`f'_x = 0, f'_y = 0`, expressionLatex: tex`y = x^2,\; y^2 - x = 0`, note: 'Hệ phương trình tìm điểm dừng' }
                  ]
                },
                {
                  formulaId: 'pre-alg-transpose',
                  role: 'prerequisite',
                  whyUsed: 'Chuyển -y sang vế phải được y = x^2.',
                  mappings: [
                    { symbolLatex: tex`x^2 - y = 0`, expressionLatex: tex`y = x^2`, note: 'Biểu diễn y theo x' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Chữ $y$ ở phương trình đầu mang bậc $1$, rút ra không vướng căn hay mẫu số.`,
                whyThisStep: tex`Phép thế đưa hệ 2 ẩn bậc hai về phương trình 1 ẩn duy nhất theo $x$.`,
                pitfallToAvoid: tex`Chỉ được chia hai vế cho HẰNG SỐ khác $0$ (như số $3$), tuyệt đối không chia cho biến $x$ hay $y$!`
              }
            },
            {
              stepIndex: 3,
              title: 'Thế y = x² vào phương trình thứ hai và đặt nhân tử chung tìm đủ 2 điểm dừng',
              actionTag: 'Đặt nhân tử chung giải hệ',
              latex: tex`(\hlA{x^2})^2 - x = 0 \iff x^4 - x = 0 \iff \hlR{x(x^3 - 1) = 0} \iff \begin{bmatrix} x = 0 \implies y = 0 \;\to\; \hlR{M_1(0, 0)} \\ x = 1 \implies y = 1 \;\to\; \hlR{M_2(1, 1)} \end{bmatrix}`,
              transitionLabel: 'Thế y = x², đặt x làm nhân tử chung',
              explanation: tex`Thế $y = x^2$ vào $y^2 - x = 0$ được $x^4 - x = 0$. Đặt $x$ làm nhân tử chung: $x(x^3 - 1) = 0 \iff x = 0$ hoặc $x^3 = 1 \iff x = 1$. Thay ngược vào $y = x^2$, ta thu được ĐỦ 2 điểm dừng là $M_1(0, 0)$ và $M_2(1, 1)$.`,
              narrationText: 'Bước ba, thế y bằng x bình vào phương trình dưới được x mũ 4 trừ x bằng 0. Đặt x làm nhân tử chung, ta giải được hai nghiệm x bằng 0 và x bằng 1, tương ứng với hai điểm dừng M 1 tại 0, 0 và M 2 tại 1, 1.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Đặt nhân tử chung x ra khỏi x^4 - x để không bỏ sót nghiệm x = 0.',
                  mappings: [
                    { symbolLatex: tex`x^4 - x`, expressionLatex: tex`x(x^3 - 1)`, note: 'Phương trình tích A·B = 0' }
                  ]
                },
                {
                  formulaId: 'pre-id-sum-diff-cubes',
                  role: 'prerequisite',
                  whyUsed: 'Hiệu hai lập phương x^3 - 1 = (x - 1)(x^2 + x + 1) chỉ có nghiệm thực duy nhất x = 1.',
                  mappings: [
                    { symbolLatex: tex`x^3 - 1 = 0`, expressionLatex: tex`x = 1`, note: 'x^2 + x + 1 > 0 vô nghiệm thực' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$x^4 - x = 0$ có $x$ ở cả hai số hạng.`,
                whyThisStep: tex`Nếu bạn chuyển vế $x^4 = x$ rồi chia hai vế cho $x$ thành $x^3 = 1$ thì sẽ MẤT NGAY điểm dừng $M_1(0, 0)$ và bị trừ nửa số điểm bài thi!`,
                pitfallToAvoid: tex`Trên tập số thực $\mathbb{R}$, $x^3 = 1$ chỉ có một nghiệm $x = 1$ (không có $x = -1$ đâu nhé, vì $(-1)^3 = -1 \neq 1$!).`
              }
            },
            {
              stepIndex: 4,
              title: 'Tính ba đạo hàm riêng cấp hai tổng quát f\'\'_{xx}, f\'\'_{xy}, f\'\'_{yy}',
              actionTag: 'Tính đạo hàm cấp 2',
              latex: tex`\begin{cases} f''_{xx} = (3x^2 - 3y)'_x = \hlR{6x} \\ f''_{xy} = (3x^2 - 3y)'_y = \hlR{-3} \\ f''_{yy} = (3y^2 - 3x)'_y = \hlR{6y} \end{cases}`,
              transitionLabel: 'Đạo hàm tiếp f\'_x và f\'_y',
              explanation: tex`Từ Bước 1 ($f'_x = 3x^2 - 3y,\; f'_y = 3y^2 - 3x$), ta tính 3 thành phần của ma trận Hessian: $f''_{xx} = 6x$, đạo hàm hỗn hợp $f''_{xy} = -3$ (hằng số!), và $f''_{yy} = 6y$.`,
              narrationText: 'Bước bốn, tính ba đạo hàm riêng cấp hai: f hai phẩy x x bằng 6 x, đạo hàm hỗn hợp f hai phẩy x y bằng âm 3, và f hai phẩy y y bằng 6 y.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch2-partial-derivatives-schwarz',
                  role: 'related',
                  whyUsed: 'Tính bộ ba đạo hàm riêng cấp hai để lập ma trận Hessian.',
                  mappings: [
                    { symbolLatex: tex`(f''_{xx}, f''_{xy}, f''_{yy})`, expressionLatex: tex`(6x, -3, 6y)`, note: 'Ba hàm hệ số cấp 2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$f''_{xy} = -3$ không phụ thuộc vào $(x, y)$, nghĩa là tại mọi điểm dừng thì $B$ luôn bằng $-3$.`,
                whyThisStep: tex`Chuẩn bị công thức tổng quát của $A, B, C$ để lần lượt kiểm tra từng điểm dừng.`,
                pitfallToAvoid: tex`Nhớ lấy dấu âm của $-3y$ nên $f''_{xy} = -3$ (dù lát nữa $B^2 = (-3)^2 = 9$ dương nhưng viết sai $B = 3$ vẫn bị trừ điểm thành phần!).`
              }
            },
            {
              stepIndex: 5,
              title: 'Kiểm tra tiêu chuẩn Hessian tại điểm dừng thứ nhất M₁(0, 0)',
              actionTag: 'Xét điểm dừng M₁(0, 0)',
              latex: tex`\text{Tại } M_1(0, 0):\; A = 6(0) = \hlA{0},\; B = \hlA{-3},\; C = 6(0) = \hlA{0} \implies \Delta = AC - B^2 = 0\cdot 0 - (-3)^2 = \hlR{-9 < 0}`,
              transitionLabel: 'Thay (0, 0) vào A, B, C và tính Δ = AC - B²',
              explanation: tex`Tại $M_1(0, 0)$: $A = 0$, $B = -3$, $C = 0$. Định thức Hessian $\Delta = AC - B^2 = 0 - 9 = -9 < 0$. Vì $\Delta < 0$, ta kết luận hàm số KHÔNG đạt cực trị tại $M_1(0, 0)$ ($M_1$ là điểm yên ngựa).`,
              narrationText: 'Bước năm, xét tại điểm dừng thứ nhất M 1 có tọa độ 0, 0: ta có A bằng 0, B bằng âm 3, C bằng 0. Suy ra đen ta bằng A C trừ B bình bằng âm 9 nhỏ hơn 0, nên M 1 là điểm yên ngựa, hàm số không đạt cực trị tại đây.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch3-free-extrema-hessian',
                  role: 'primary',
                  whyUsed: 'Tiêu chuẩn Δ = AC - B^2 < 0 khẳng định điểm dừng không phải cực trị.',
                  mappings: [
                    { symbolLatex: tex`A, B, C`, expressionLatex: tex`0, -3, 0`, note: 'Các hệ số cấp 2 tại (0,0)' },
                    { symbolLatex: tex`\Delta = AC - B^2`, expressionLatex: tex`-9 < 0`, note: 'Định thức âm → Điểm yên ngựa' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$A = 0$ và $C = 0$ nhưng $B = -3 \neq 0$ làm cho $-B^2 = -9$ kéo $\Delta$ xuống âm!`,
                whyThisStep: tex`Loại bỏ điểm dừng giả (đèo yên ngựa).`,
                pitfallToAvoid: tex`Chú ý $-(-3)^2 = -(9) = -9$ chứ không phải $+9$! Bình phương $(-3)^2 = 9$ thực hiện trước, dấu trừ của công thức $AC - B^2$ đặt ở ngoài!`
              }
            },
            {
              stepIndex: 6,
              title: 'Kiểm tra tiêu chuẩn Hessian tại điểm dừng thứ hai M₂(1, 1)',
              actionTag: 'Xét điểm dừng M₂(1, 1)',
              latex: tex`\text{Tại } M_2(1, 1):\; A = 6(1) = \hlA{6},\; B = \hlA{-3},\; C = 6(1) = \hlA{6} \implies \Delta = 6\cdot 6 - (-3)^2 = 36 - 9 = \hlR{27 > 0}`,
              transitionLabel: 'Thay (1, 1) vào A, B, C và tính Δ = AC - B²',
              explanation: tex`Tại $M_2(1, 1)$: $A = 6$, $B = -3$, $C = 6$. Tính định thức Hessian: $\Delta = AC - B^2 = 6 \cdot 6 - (-3)^2 = 36 - 9 = 27 > 0$. Vì $\Delta > 0$, chắc chắn hàm số đạt cực trị tại $M_2(1, 1)$!`,
              narrationText: 'Bước sáu, xét tại điểm dừng thứ hai M 2 có tọa độ 1, 1: ta có A bằng 6, B bằng âm 3, C bằng 6. Tính đen ta bằng 36 trừ 9 bằng 27 lớn hơn 0, khẳng định hàm số đạt cực trị tại M 2.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch3-free-extrema-hessian',
                  role: 'primary',
                  whyUsed: 'Tiêu chuẩn Δ = AC - B^2 > 0 khẳng định tồn tại cực trị địa phương tại M_2.',
                  mappings: [
                    { symbolLatex: tex`A, B, C`, expressionLatex: tex`6, -3, 6`, note: 'Các hệ số cấp 2 tại (1,1)' },
                    { symbolLatex: tex`\Delta`, expressionLatex: tex`27 > 0`, note: 'Định thức dương → Đạt cực trị' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$\Delta = 27 > 0$, giờ chỉ cần nhìn dấu của $A = 6$ để biết là cực đại hay cực tiểu.`,
                whyThisStep: tex`Tách riêng bước kiểm tra $\Delta > 0$ và bước xét dấu $A$ giúp tư duy không bao giờ bị rối.`,
                pitfallToAvoid: tex`Đừng nhìn $\Delta > 0$ rồi kết luận luôn cực tiểu; nếu bài khác có $A = -6, C = -6$ thì $\Delta = 27$ vẫn dương nhưng $A < 0$ lại là cực đại đấy!`
              }
            },
            {
              stepIndex: 7,
              title: 'Xét dấu A > 0 kết luận điểm cực tiểu và tính giá trị cực tiểu z_CT',
              actionTag: 'Kết luận Cực tiểu',
              latex: tex`\begin{cases} \Delta = 27 > 0 \\ \hlA{A = 6 > 0} \end{cases} \implies M_2(1, 1) \text{ là điểm cực tiểu, với } \hlR{z_{\text{CT}} = f(1, 1) = 1^3 + 1^3 - 3(1)(1) = -1}`,
              transitionLabel: 'Δ > 0 và A > 0 ⇒ Cực tiểu, tính f(1, 1)',
              explanation: tex`Kết hợp $\Delta = 27 > 0$ và $A = 6 > 0$ (bề lõm hướng lên trên), hàm số đạt CỰC TIỂU tại điểm $M_2(1, 1)$. Thay $(1, 1)$ vào hàm gốc $f(x, y) = x^3 + y^3 - 3xy$ để tính giá trị cực tiểu: $z_{\text{CT}} = 1 + 1 - 3 = -1$.`,
              narrationText: 'Bước bảy, vì đen ta bằng 27 dương và hệ số A bằng 6 cũng dương nên hàm số đạt cực tiểu tại điểm 1, 1. Thay x bằng 1, y bằng 1 vào hàm ban đầu, ta được giá trị cực tiểu bằng âm 1.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch3-free-extrema-hessian',
                  role: 'primary',
                  whyUsed: 'Kết hợp Δ > 0 và A > 0 kết luận điểm cực tiểu và tính giá trị cực trị.',
                  mappings: [
                    { symbolLatex: tex`A > 0`, expressionLatex: tex`6 > 0`, note: 'Dạng toàn phương xác định dương → Cực tiểu' },
                    { symbolLatex: tex`z_{\text{CT}}`, expressionLatex: tex`f(1, 1) = -1`, note: 'Giá trị cực tiểu của hàm số' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$A = 6 > 0 \implies$ Cực tiểu (nhớ hình cái bát ngửa lên $\cup$).`,
                whyThisStep: tex`Đi thi luôn phải ghi đủ cả TỌA ĐỘ điểm cực tiểu $(1, 1)$ lẫn GIÁ TRỊ cực tiểu $z_{\text{CT}} = -1$!`,
                pitfallToAvoid: tex`Khi tính $z_{\text{CT}}$, phải thay $(1, 1)$ vào hàm gốc $f(x, y)$ ở đề bài chứ đừng thay nhầm vào $f'_x$ hay $\Delta$!`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc2-ch3-q-free-01',
          question: tex`Giả sử $M_0(x_0, y_0)$ là một điểm dừng của hàm khả vi cấp hai $z = f(x, y)$, tại đó $A = f''_{xx}(M_0) = -4$, $B = f''_{xy}(M_0) = 2$ và $C = f''_{yy}(M_0) = -3$. Kết luận nào sau đây là ĐÚNG?`,
          options: [
            tex`$M_0$ là điểm cực tiểu của hàm số`,
            tex`$M_0$ là điểm cực đại của hàm số`,
            tex`Hàm số không đạt cực trị tại $M_0$ (điểm yên ngựa)`,
            tex`Chưa đủ dữ kiện để kết luận`
          ],
          correctIndex: 1,
          explanation: tex`Tính định thức Hessian: $\Delta = AC - B^2 = (-4)(-3) - 2^2 = 12 - 4 = 8 > 0$ nên hàm đạt cực trị tại $M_0$. Vì $A = -4 < 0$ (mặt vòm úp xuống) nên $M_0$ là điểm CỰC ĐẠI.`
        },
        {
          id: 'tcc2-ch3-q-free-02',
          question: tex`Hàm số $z = x^2 - y^2 + 2x$ có điểm dừng $M_0(-1, 0)$. Khẳng định nào đúng về điểm $M_0(-1, 0)$?`,
          options: [
            tex`Đạt cực tiểu với $z_{\text{CT}} = -1$`,
            tex`Đạt cực đại với $z_{\text{CĐ}} = -1$`,
            tex`Không đạt cực trị tại $M_0$ vì $\Delta = AC - B^2 = -4 < 0$`,
            tex`Tiêu chuẩn Hessian suy biến vì $\Delta = 0$`
          ],
          correctIndex: 2,
          explanation: tex`Ta có $A = z''_{xx} = 2$, $B = z''_{xy} = 0$, $C = z''_{yy} = -2$. Định thức $\Delta = AC - B^2 = 2(-2) - 0 = -4 < 0$, do đó $M_0(-1, 0)$ là điểm yên ngựa (không đạt cực trị).`
        }
      ]
    },

    // =========================================================================
    // 2. CỰC TRỊ CÓ ĐIỀU KIỆN — PHƯƠNG PHÁP NHÂN TỬ LAGRANGE
    // =========================================================================
    {
      id: 'tcc2-ch3-constrained-extrema-lagrange',
      kind: 'main',
      courseId: 'tcc2',
      chapterId: 'tcc2-ch3-multivariable-extrema',
      order: 2,
      title: 'Cực trị có điều kiện — Phương pháp Nhân tử Lagrange',
      shortTitle: 'Cực trị có điều kiện (Lagrange)',
      universityTopic: 'Giải tích nhiều biến — Bài toán tối ưu ràng buộc đẳng thức & Hàm Lagrange',
      level: 'nang-cao',
      formulaLatex: tex`\mathcal{L}(x, y, \lambda) = f(x, y) + \lambda\,\varphi(x, y); \qquad \begin{cases} \mathcal{L}'_x = f'_x + \lambda\varphi'_x = 0 \\ \mathcal{L}'_y = f'_y + \lambda\varphi'_y = 0 \\ \mathcal{L}'_\lambda = \varphi(x, y) = 0 \end{cases}`,
      conditionsLatex: tex`\nabla\varphi(M_0) \neq (0, 0); \quad d^2\mathcal{L}(M_0) = \mathcal{L}''_{xx}dx^2 + 2\mathcal{L}''_{xy}dx\,dy + \mathcal{L}''_{yy}dy^2 \text{ xét với } d\varphi = \varphi'_x dx + \varphi'_y dy = 0`,
      plainLanguage: tex`Ở bài cực trị tự do, bạn được đi lang thang tự do khắp ngọn núi để tìm đỉnh cao nhất. Còn ở bài "Cực trị có điều kiện", chân bạn bị trói buộc chỉ được đi dọc theo một con đường mòn $\varphi(x, y) = 0$ (ví dụ tối đa hóa sản lượng $f(x, y)$ khi ngân sách $\varphi(x, y) = 0$ bị khóa cứng!). Ý tưởng thiên tài của Lagrange:Tại điểm cao nhất/thấp nhất trên con đường mòn, đường đồng mức của ngọn núi phải TIẾP XÚC với con đường mòn, tức hai vector pháp tuyến $\nabla f$ và $\nabla \varphi$ phải song song ngược/cùng chiều nhau ($\nabla f + \lambda\nabla\varphi = \vec{0}$). Ta gói điều đó thành hàm Lagrange $\mathcal{L} = f + \lambda\varphi$ rồi cho đạo hàm theo cả $x, y, \lambda$ bằng $0$!`,
      miniExampleLatex: tex`f(x,y) = xy \text{ với } x + y - 4 = 0 \implies \mathcal{L} = xy + \lambda(x + y - 4) \implies \begin{cases} y + \lambda = 0 \\ x + \lambda = 0 \\ x + y - 4 = 0 \end{cases} \implies M_0(2, 2),\; \lambda = -2`,
      miniExampleNote: tex`Từ hai phương trình đầu rút ngay $x = y = -\lambda$, thế vào phương trình ràng buộc $x + x - 4 = 0 \implies x = y = 2$.`,
      variants: [
        {
          title: 'Xét điều kiện đủ bằng dấu của vi phân cấp hai d²L dưới ràng buộc dφ = 0',
          latex: tex`\text{Từ } \varphi'_x(M_0)dx + \varphi'_y(M_0)dy = 0 \text{ rút } dy \text{ theo } dx \text{ thế vào } d^2\mathcal{L}(M_0, \lambda_0): \begin{cases} d^2\mathcal{L} > 0\; (\forall dx \neq 0) \implies \text{Cực tiểu ĐK} \\ d^2\mathcal{L} < 0\; (\forall dx \neq 0) \implies \text{Cực đại ĐK} \end{cases}`,
          note: tex`Khác với cực trị tự do, ở cực trị có điều kiện $dx$ và $dy$ KHÔNG độc lập mà bị khóa với nhau bởi $d\varphi(M_0) = \varphi'_x(M_0)dx + \varphi'_y(M_0)dy = 0$! Nhờ thế $dy$ theo $dx$, $d^2\mathcal{L}$ luôn rút gọn thành $K \cdot dx^2$ siêu dễ xét dấu!`
        },
        {
          title: 'Định thức Hessian viền (Bordered Hessian) xét cực trị có điều kiện',
          latex: tex`\bar{H}(M_0, \lambda_0) = \det \begin{pmatrix} 0 & \varphi'_x & \varphi'_y \\ \varphi'_x & \mathcal{L}''_{xx} & \mathcal{L}''_{xy} \\ \varphi'_y & \mathcal{L}''_{yx} & \mathcal{L}''_{yy} \end{pmatrix}: \begin{cases} \bar{H} > 0 \implies \text{Cực đại có điều kiện} \\ \bar{H} < 0 \implies \text{Cực tiểu có điều kiện} \end{cases}`,
          note: tex`Cách thay thế vi phân cấp hai rất được ưa chuộng trong Toán Kinh tế (chú ý dấu của $\bar{H}$: dương là Cực đại, âm là Cực tiểu).`
        },
        {
          title: 'Mở rộng cho hàm 3 biến u = f(x, y, z) với 1 ràng buộc φ(x, y, z) = 0',
          latex: tex`\mathcal{L}(x, y, z, \lambda) = f(x, y, z) + \lambda\,\varphi(x, y, z) \implies \mathcal{L}'_x = \mathcal{L}'_y = \mathcal{L}'_z = \varphi = 0`,
          note: tex`Ứng dụng cực mạnh để tìm khoảng cách ngắn nhất từ một điểm tới một mặt cong hoặc tìm hình hộp có thể tích lớn nhất nội tiếp mặt cầu/elipsoid.`
        }
      ],
      patternRecognition: [
        tex`Đề bài yêu cầu "Tìm cực trị của hàm số $z = f(x, y)$ với điều kiện $\varphi(x, y) = 0$ (hoặc thỏa mãn $ax + by = c$, $x^2 + y^2 = R^2$...)".`,
        tex`Bài toán thực tế / kinh tế: cực đại hóa hàm lợi ích Cobb-Douglas $U(x, y) = x^\alpha y^\beta$ dưới ràng buộc ngân sách $p_1 x + p_2 y = I$.`,
        tex`Không dễ rút trực tiếp $y$ theo $x$ từ điều kiện (ví dụ điều kiện đối xứng bậc cao $x^2 + y^2 = 5$ chứa căn $\pm\sqrt{5 - x^2}$ nếu thế trực tiếp sẽ rất xấu).`
      ],
      patternKeywords: [
        'cuc tri co dieu kien',
        'nhan tu Lagrange',
        'ham Lagrange',
        'd^2 L',
        'd phi = 0',
        'toi uu rang buoc'
      ],
      examTips: [
        tex`Thủ thuật giải hệ Lagrange trong 30 giây: Từ hai phương trình đầu $f'_x + \lambda\varphi'_x = 0$ và $f'_y + \lambda\varphi'_y = 0$, hãy KHỬ $\lambda$ trước (bằng cách rút $\lambda = -\frac{f'_x}{\varphi'_x} = -\frac{f'_y}{\varphi'_y}$) để tìm mối quan hệ đơn giản giữa $x$ và $y$, rồi thế thẳng vào phương trình thứ 3 ($\varphi(x, y) = 0$)!`,
        tex`NHƯNG ĐỪNG VỨT BỎ GIÁ TRỊ $\lambda_0$! Sau khi tìm được điểm dừng $(x_0, y_0)$, nhớ tính luôn $\lambda_0$ tương ứng vì biểu thức vi phân cấp hai $d^2\mathcal{L}(M_0, \lambda_0)$ có chứa $\lambda_0$ (khi điều kiện $\varphi(x,y)$ là hàm phi tuyến như $x^2 + y^2 - 5 = 0$)!`
      ],
      classicMistakes: [
        tex`Quên cộng phần $\lambda\varphi''_{xx}$ khi tính $\mathcal{L}''_{xx}$: nếu điều kiện là đường tròn $\varphi = x^2 + y^2 - 5 = 0$ thì $\mathcal{L}''_{xx} = f''_{xx} + 2\lambda$ (chứ KHÔNG PHẢI chỉ có $f''_{xx}$)! Chỉ khi điều kiện $\varphi$ là bậc nhất tuyến tính thì $\varphi'' = 0$ mới làm $\mathcal{L}'' = f''$.`,
        tex`Khi xét dấu $d^2\mathcal{L}$, lại dùng $\Delta = AC - B^2$ của cực trị tự do mà quên ràng buộc $d\varphi = \varphi'_x dx + \varphi'_y dy = 0$ giữa $dx$ và $dy$!`
      ],
      prerequisiteIds: [
        'pre-alg-transpose',
        'pre-alg-distribute-factor',
        'pre-eq-quadratic-viet',
        'pre-deriv-power-rad'
      ],
      relatedFormulaIds: [
        'tcc2-ch2-total-differential-approx',
        'tcc2-ch3-free-extrema-hessian',
        'tcc2-ch3-global-minmax-closed-domain'
      ],
      workedExamples: [
        {
          id: 'tcc2-ch3-ex-lagrange-01',
          difficulty: 'kho',
          title: 'Tìm cực trị có điều kiện bằng Nhân tử Lagrange với ràng buộc đường tròn phi tuyến',
          problemStatement: 'Sử dụng phương pháp nhân tử Lagrange, tìm các điểm cực trị của hàm số f(x, y) = 2x + 4y với điều kiện x² + y² = 5.',
          problemLatex: tex`f(x, y) = 2x + 4y \quad \text{với điều kiện} \quad x^2 + y^2 = 5.`,
          goalSummary: 'Lập hàm Lagrange L(x, y, λ) = 2x + 4y + λ(x² + y² - 5), giải hệ tìm 2 cặp điểm dừng kèm λ, và xét dấu vi phân cấp hai d²L dưới ràng buộc dφ = 0.',
          finalAnswerLatex: tex`\text{Cực đại ĐK tại } M_1(1, 2) \text{ với } z_{\text{CĐ}} = 10; \qquad \text{Cực tiểu ĐK tại } M_2(-1, -2) \text{ với } z_{\text{CT}} = -10`,
          steps: [
            {
              stepIndex: 1,
              title: 'Đưa điều kiện về dạng chuẩn φ(x, y) = 0 và lập hàm Lagrange',
              actionTag: 'Lập hàm Lagrange',
              latex: tex`\varphi(x, y) = x^2 + y^2 - 5 = 0 \implies \hlR{\mathcal{L}(x, y, \lambda) = 2x + 4y + \lambda(x^2 + y^2 - 5)}`,
              transitionLabel: 'Đề bài xuất phát → Chuyển 5 sang trái và lập L',
              explanation: tex`Chuyển hằng số $5$ sang vế trái để đưa phương trình ràng buộc về dạng $\varphi(x, y) = x^2 + y^2 - 5 = 0$. Nhân với nhân tử Lagrange $\lambda$ rồi cộng vào hàm mục tiêu $f(x, y) = 2x + 4y$, ta được hàm Lagrange $\mathcal{L}(x, y, \lambda)$.`,
              narrationText: 'Bước một, đưa điều kiện về dạng phi bằng x bình cộng y bình trừ 5 bằng 0, sau đó lập hàm La-grăng L bằng 2 x cộng 4 y cộng lam-đa nhân với x bình cộng y bình trừ 5.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch3-constrained-extrema-lagrange',
                  role: 'primary',
                  whyUsed: 'Xây dựng hàm Lagrange L(x, y, λ) = f(x, y) + λ φ(x, y).',
                  mappings: [
                    { symbolLatex: tex`f(x, y)`, expressionLatex: tex`2x + 4y`, note: 'Hàm mục tiêu cần tìm cực trị' },
                    { symbolLatex: tex`\varphi(x, y)`, expressionLatex: tex`x^2 + y^2 - 5`, note: 'Hàm điều kiện ràng buộc' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Có từ khóa "với điều kiện $x^2 + y^2 = 5$".`,
                whyThisStep: tex`Gộp cả hàm mục tiêu lẫn điều kiện vào chung một hàm $\mathcal{L}$ duy nhất.`,
                pitfallToAvoid: tex`Nhớ chuyển số $5$ sang vế trái thành $-5$ trước khi nhân với $\lambda$ (nếu quên $-5$ thì đạo hàm $\mathcal{L}'_\lambda$ sẽ ra $x^2 + y^2 = 0$ sai hoàn toàn!).`
              }
            },
            {
              stepIndex: 2,
              title: 'Thiết lập hệ phương trình điểm dừng có điều kiện',
              actionTag: 'Đạo hàm L theo x, y, λ',
              latex: tex`\begin{cases} \mathcal{L}'_x = \hlR{2 + 2\lambda x = 0} & (1) \\ \mathcal{L}'_y = \hlR{4 + 2\lambda y = 0} & (2) \\ \mathcal{L}'_\lambda = \hlR{x^2 + y^2 - 5 = 0} & (3) \end{cases}`,
              transitionLabel: 'Cho L\'_x = 0, L\'_y = 0, L\'_λ = 0',
              explanation: tex`Lấy đạo hàm riêng của $\mathcal{L}$ lần lượt theo $x$, theo $y$ và theo $\lambda$ rồi cho bằng $0$: $(2x + \lambda x^2)'_x = 2 + 2\lambda x = 0$; $(4y + \lambda y^2)'_y = 4 + 2\lambda y = 0$; và đạo hàm theo $\lambda$ trả lại đúng phương trình điều kiện $x^2 + y^2 - 5 = 0$.`,
              narrationText: 'Bước hai, lấy đạo hàm riêng của hàm L theo x, theo y và theo lam-đa cho bằng 0, ta thu được hệ ba phương trình ba ẩn.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch3-constrained-extrema-lagrange',
                  role: 'primary',
                  whyUsed: 'Điều kiện cần để hàm đạt cực trị có điều kiện.',
                  mappings: [
                    { symbolLatex: tex`\mathcal{L}'_x, \mathcal{L}'_y`, expressionLatex: tex`2 + 2\lambda x,\; 4 + 2\lambda y`, note: 'Hai phương trình cân bằng Gradient' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Nhận xét từ (1): nếu $\lambda = 0$ thì $2 + 0 = 0$ (vô lý!), nên chắc chắn $\lambda \neq 0$!`,
                whyThisStep: tex`Khẳng định $\lambda \neq 0$ cho phép ta yên tâm chia hai vế cho $\lambda$ ở bước tiếp theo.`,
                pitfallToAvoid: tex`Nhớ đạo hàm của $\lambda x^2$ theo $x$ là $2\lambda x$ (đừng quên hệ số $2$!).`
              }
            },
            {
              stepIndex: 3,
              title: 'Rút x và y theo nhân tử λ từ hai phương trình đầu',
              actionTag: 'Biểu diễn x, y theo λ',
              latex: tex`\text{Do } \lambda \neq 0:\quad \begin{cases} (1) \implies 2\lambda x = -2 \implies \hlR{x = -\dfrac{1}{\lambda}} \\[6pt] (2) \implies 2\lambda y = -4 \implies \hlR{y = -\dfrac{2}{\lambda}} \end{cases}`,
              transitionLabel: 'Chia hai vế cho 2λ ≠ 0',
              explanation: tex`Vì $\lambda = 0$ thay vào (1) cho $2 = 0$ (vô nghiệm), nên $\lambda \neq 0$. Từ (1) rút ra $x = -\frac{1}{\lambda}$, từ (2) rút ra $y = -\frac{2}{\lambda}$ (thấy ngay tỷ lệ rất đẹp $y = 2x$).`,
              narrationText: 'Bước ba, nhận thấy lam-đa chắc chắn khác 0, từ phương trình một và hai ta rút được x bằng trừ 1 phần lam-đa và y bằng trừ 2 phần lam-đa.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-transpose',
                  role: 'prerequisite',
                  whyUsed: 'Chuyển hằng số sang vế phải và chia cho hệ số 2λ ≠ 0.',
                  mappings: [
                    { symbolLatex: tex`2\lambda y = -4`, expressionLatex: tex`y = -\frac{4}{2\lambda} = -\frac{2}{\lambda}`, note: 'Rút gọn phân thức cho 2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cả $x$ và $y$ đều biểu diễn cực gọn theo cùng một ẩn duy nhất là $\lambda$.`,
                whyThisStep: tex`Cách rút $x, y$ theo $\lambda$ giúp tìm ra $\lambda$ trước rồi suy ra $(x, y)$ một lượt, vừa nhanh vừa có sẵn $\lambda$ để lát tính $d^2\mathcal{L}$!`,
                pitfallToAvoid: tex`Chú ý dấu trừ ở cả $x = -\frac{1}{\lambda}$ lẫn $y = -\frac{2}{\lambda}$.`
              }
            },
            {
              stepIndex: 4,
              title: 'Thế x, y vào phương trình điều kiện (3) để giải tìm hai giá trị λ',
              actionTag: 'Giải tìm λ₁, λ₂',
              latex: tex`\left(\hlA{-\frac{1}{\lambda}}\right)^2 + \left(\hlA{-\frac{2}{\lambda}}\right)^2 - 5 = 0 \iff \frac{1}{\lambda^2} + \frac{4}{\lambda^2} = 5 \iff \frac{\hlC{5}}{\lambda^2} = \hlC{5} \iff \lambda^2 = 1 \iff \hlR{\lambda = \pm 1}`,
              transitionLabel: 'Thế vào x² + y² - 5 = 0',
              explanation: tex`Thế $x = -\frac{1}{\lambda}$ và $y = -\frac{2}{\lambda}$ vào (3): $\frac{1}{\lambda^2} + \frac{4}{\lambda^2} = \frac{5}{\lambda^2} = 5 \iff \lambda^2 = 1 \iff \lambda_1 = -1$ hoặc $\lambda_2 = +1$.`,
              narrationText: 'Bước bốn, thế x và y theo lam-đa vào phương trình điều kiện thứ ba, ta được 5 chia lam-đa bình bằng 5, suy ra lam-đa bình bằng 1, tìm được hai giá trị lam-đa bằng âm 1 và dương 1.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Cộng hai phân thức cùng mẫu 1/λ^2 + 4/λ^2 = 5/λ^2.',
                  mappings: [
                    { symbolLatex: tex`\frac{1}{\lambda^2} + \frac{4}{\lambda^2}`, expressionLatex: tex`\frac{5}{\lambda^2}`, note: 'Mẫu chung λ^2' }
                  ]
                },
                {
                  formulaId: 'pre-eq-quadratic-viet',
                  role: 'prerequisite',
                  whyUsed: 'Giải phương trình bậc hai khuyết λ^2 = 1 có đủ hai nghiệm đối nhau ±1.',
                  mappings: [
                    { symbolLatex: tex`\lambda^2 = 1`, expressionLatex: tex`\lambda = -1 \text{ hoặc } \lambda = 1`, note: 'Hai nghiệm trái dấu' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Phương trình $\lambda^2 = 1$ có HAI nghiệm $\pm 1$.`,
                whyThisStep: tex`Một nghiệm sẽ ứng với điểm cao nhất trên đường tròn (cực đại), nghiệm kia ứng với điểm thấp nhất đối diện qua tâm (cực tiểu)!`,
                pitfallToAvoid: tex`Giải $\lambda^2 = 1$ mà quên nghiệm âm $\lambda = -1$ là mất đứt một nửa bài toán (mất luôn điểm cực đại!).`
              }
            },
            {
              stepIndex: 5,
              title: 'Suy ra hai điểm dừng có điều kiện M₁(1, 2) và M₂(-1, -2)',
              actionTag: 'Tìm tọa độ 2 điểm dừng',
              latex: tex`\begin{cases} \lambda_1 = -1 \implies x = -\frac{1}{-1} = 1,\; y = -\frac{2}{-1} = 2 \;\longrightarrow\; \hlR{M_1(1, 2)} \quad (\text{ứng với } \lambda_1 = -1) \\[6pt] \lambda_2 = +1 \implies x = -\frac{1}{1} = -1,\; y = -\frac{2}{1} = -2 \;\longrightarrow\; \hlR{M_2(-1, -2)} \quad (\text{ứng với } \lambda_2 = +1) \end{cases}`,
              transitionLabel: 'Thay λ₁ = -1 và λ₂ = 1 vào x, y',
              explanation: tex`Thay từng giá trị $\lambda$ vào $x = -\frac{1}{\lambda}, y = -\frac{2}{\lambda}$ ở Bước 3: với $\lambda_1 = -1$ ta được điểm dừng $M_1(1, 2)$; với $\lambda_2 = +1$ ta được điểm dừng $M_2(-1, -2)$.`,
              narrationText: 'Bước năm, với lam-đa 1 bằng âm 1 ta tìm được điểm dừng thứ nhất M 1 tại 1, 2; với lam-đa 2 bằng dương 1 ta tìm được điểm dừng thứ hai M 2 tại âm 1, âm 2.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-mul',
                  role: 'prerequisite',
                  whyUsed: 'Chia hai số âm -1 / (-1) = +1 và -2 / (-1) = +2.',
                  mappings: [
                    { symbolLatex: tex`-\frac{2}{-1}`, expressionLatex: tex`+2`, note: 'Âm chia âm ra dương' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Kiểm tra nhanh cả $M_1(1, 2)$ và $M_2(-1, -2)$ đều có $1^2 + 2^2 = 5$ nằm đúng trên đường tròn!`,
                whyThisStep: tex`Ghi kèm cặp $(M_1, \lambda_1 = -1)$ và $(M_2, \lambda_2 = 1)$ sát nhau để bước sau không râu ông nọ cắm cằm bà kia.`,
                pitfallToAvoid: tex`Đừng trộn lẫn tọa độ $M_1$ với $\lambda_2$!`
              }
            },
            {
              stepIndex: 6,
              title: 'Lập biểu thức vi phân toàn phần cấp hai d²L(x, y, λ)',
              actionTag: 'Tính vi phân cấp 2 d²L',
              latex: tex`\mathcal{L}''_{xx} = \hlA{2\lambda},\quad \mathcal{L}''_{xy} = \hlA{0},\quad \mathcal{L}''_{yy} = \hlA{2\lambda} \implies d^2\mathcal{L} = \mathcal{L}''_{xx}dx^2 + 2\mathcal{L}''_{xy}dx\,dy + \mathcal{L}''_{yy}dy^2 = \hlR{2\lambda(dx^2 + dy^2)}`,
              transitionLabel: 'Đạo hàm tiếp L\'_x = 2 + 2λx và L\'_y = 4 + 2λy',
              explanation: tex`Từ $\mathcal{L}'_x = 2 + 2\lambda x$ và $\mathcal{L}'_y = 4 + 2\lambda y$ ở Bước 2, tính các đạo hàm cấp hai: $\mathcal{L}''_{xx} = 2\lambda$, $\mathcal{L}''_{xy} = 0$, $\mathcal{L}''_{yy} = 2\lambda$. Lắp vào vi phân cấp hai được $d^2\mathcal{L} = 2\lambda(dx^2 + dy^2)$ (với ràng buộc $d\varphi = 2x\,dx + 2y\,dy = 0$, chú ý $dx$ và $dy$ không đồng thời bằng $0$ nên $dx^2 + dy^2 > 0$!).`,
              narrationText: 'Bước sáu, tính các đạo hàm riêng cấp hai của hàm La-grăng L: L hai phẩy x x và L hai phẩy y y đều bằng 2 lam-đa, còn L hai phẩy x y bằng 0. Do đó vi phân cấp hai d 2 L bằng 2 lam-đa nhân với tổng d x bình cộng d y bình.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch2-total-differential-approx',
                  role: 'related',
                  whyUsed: 'Công thức vi phân toàn phần cấp hai d^2 L = L\'\'_{xx} dx^2 + 2 L\'\'_{xy} dx dy + L\'\'_{yy} dy^2.',
                  mappings: [
                    { symbolLatex: tex`d^2\mathcal{L}`, expressionLatex: tex`2\lambda(dx^2 + dy^2)`, note: 'Dạng toàn phương của vi phân cấp 2' }
                  ]
                },
                {
                  formulaId: 'tcc2-ch3-constrained-extrema-lagrange',
                  role: 'primary',
                  whyUsed: 'Sử dụng dấu của vi phân cấp hai d^2 L với dx^2 + dy^2 > 0 để phân loại cực đại / cực tiểu có điều kiện.',
                  mappings: [
                    { symbolLatex: tex`\mathcal{L}''_{xx}, \mathcal{L}''_{yy}`, expressionLatex: tex`2\lambda,\; 2\lambda`, note: 'Chứa nhân tử λ từ phần điều kiện bậc hai' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Thấy rõ vai trò sống còn của $\lambda\varphi$: bản thân $f(x,y) = 2x + 4y$ có $f'' = 0$, toàn bộ độ cong $2\lambda$ của $d^2\mathcal{L}$ đến từ đường tròn $\lambda(x^2 + y^2 - 5)$!`,
                whyThisStep: tex`Vì $dx^2 + dy^2 > 0$ với mọi dịch chuyển khác không $(dx, dy) \neq (0, 0)$ thỏa $d\varphi = 0$, dấu của $d^2\mathcal{L}$ phụ thuộc hoàn toàn vào dấu của $\lambda$!`,
                pitfallToAvoid: tex`Nếu bài khác mà $d^2\mathcal{L}$ chưa rõ dấu (ví dụ $dx^2 - 2dx\,dy$), bạn chỉ cần rút $dy = -\frac{x_0}{y_0}dx$ từ $d\varphi(M_0) = 2x_0 dx + 2y_0 dy = 0$ thế vào là sẽ gộp được hết về $dx^2$!`
              }
            },
            {
              stepIndex: 7,
              title: 'Xét dấu d²L tại từng điểm dừng và kết luận Cực đại / Cực tiểu có điều kiện',
              actionTag: 'Kết luận Cực đại & Cực tiểu',
              latex: tex`\begin{cases} M_1(1, 2),\; \lambda_1 = -1 \implies d^2\mathcal{L} = \hlA{-2(dx^2 + dy^2) < 0} \implies \hlR{\text{Cực đại ĐK: } z_{\text{CĐ}} = 2(1) + 4(2) = 10} \\[6pt] M_2(-1, -2),\; \lambda_2 = +1 \implies d^2\mathcal{L} = \hlA{+2(dx^2 + dy^2) > 0} \implies \hlR{\text{Cực tiểu ĐK: } z_{\text{CT}} = 2(-1) + 4(-2) = -10} \end{cases}`,
              transitionLabel: 'd²L < 0 ⇒ Cực đại; d²L > 0 ⇒ Cực tiểu',
              explanation: tex`Với mọi $(dx, dy) \neq (0, 0)$ thỏa $d\varphi = 0$ thì $dx^2 + dy^2 > 0$: (1) Tại $M_1(1, 2)$ ứng với $\lambda_1 = -1$, $d^2\mathcal{L} = -2(dx^2 + dy^2) < 0 \implies$ đạt CỰC ĐẠI có điều kiện với $z_{\text{CĐ}} = f(1, 2) = 10$. (2) Tại $M_2(-1, -2)$ ứng với $\lambda_2 = +1$, $d^2\mathcal{L} = 2(dx^2 + dy^2) > 0 \implies$ đạt CỰC TIỂU có điều kiện với $z_{\text{CT}} = f(-1, -2) = -10$.`,
              narrationText: 'Bước bảy, với mọi vi phân khác không, tổng d x bình cộng d y bình luôn dương. Tại M 1 ứng với lam-đa bằng âm 1, vi phân cấp hai âm nên hàm đạt cực đại có điều kiện bằng 10. Tại M 2 ứng với lam-đa bằng dương 1, vi phân cấp hai dương nên hàm đạt cực tiểu có điều kiện bằng âm 10.',
              durationMs: 5200,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch3-constrained-extrema-lagrange',
                  role: 'primary',
                  whyUsed: 'Tiêu chuẩn vi phân cấp hai: d^2 L < 0 là Cực đại có điều kiện, d^2 L > 0 là Cực tiểu có điều kiện.',
                  mappings: [
                    { symbolLatex: tex`d^2\mathcal{L}(M_1) < 0`, expressionLatex: tex`z_{\text{CĐ}} = f(1, 2) = 10`, note: 'Cực đại ràng buộc' },
                    { symbolLatex: tex`d^2\mathcal{L}(M_2) > 0`, expressionLatex: tex`z_{\text{CT}} = f(-1, -2) = -10`, note: 'Cực tiểu ràng buộc' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$d^2\mathcal{L} < 0 \to$ Cực đại; $d^2\mathcal{L} > 0 \to$ Cực tiểu (cùng quy luật âm = Đại, dương = Tiểu với hệ số $A$ của cực trị tự do!).`,
                whyThisStep: tex`Tính giá trị cực trị bằng cách thay tọa độ $M_1, M_2$ vào hàm gốc $f(x, y) = 2x + 4y$ (thực ra thay vào $\mathcal{L}$ cũng y hệt vì trên đường tròn thì $\varphi = 0$!).`,
                pitfallToAvoid: tex`Kiểm tra nhanh bằng bất đẳng thức Bunyakovsky (Cauchy-Schwarz): $(2x + 4y)^2 \le (2^2 + 4^2)(x^2 + y^2) = 20 \cdot 5 = 100 \implies -10 \le 2x + 4y \le 10$ — khớp tuyệt đối 100%!`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc2-ch3-q-lagrange-01',
          question: tex`Để tìm cực trị của hàm số $f(x, y) = x^2 + y^2$ với điều kiện $3x + 4y = 25$, hàm Lagrange $\mathcal{L}(x, y, \lambda)$ được lập đúng là:`,
          options: [
            tex`$\mathcal{L}(x, y, \lambda) = x^2 + y^2 + \lambda(3x + 4y - 25)$`,
            tex`$\mathcal{L}(x, y, \lambda) = 3x + 4y - 25 + \lambda(x^2 + y^2)$`,
            tex`$\mathcal{L}(x, y, \lambda) = (x^2 + y^2)(3x + 4y - 25)\lambda$`,
            tex`$\mathcal{L}(x, y, \lambda) = 2x + 2y + \lambda(3 + 4)$`
          ],
          correctIndex: 0,
          explanation: tex`Hàm mục tiêu cần tìm cực trị là $f(x, y) = x^2 + y^2$, còn phương trình ràng buộc đưa về vế phải bằng $0$ là $\varphi(x, y) = 3x + 4y - 25 = 0$. Nhân tử $\lambda$ luôn nhân với hàm điều kiện $\varphi(x, y)$: $\mathcal{L} = f + \lambda\varphi$.`
        },
        {
          id: 'tcc2-ch3-q-lagrange-02',
          question: tex`Điểm dừng có điều kiện của hàm số $f(x, y) = x^2 + y^2$ dưới ràng buộc $x + y - 2 = 0$ là điểm nào sau đây?`,
          options: [
            tex`$(0, 0)$`,
            tex`$(2, 0)$`,
            tex`$(1, 1)$`,
            tex`$(-1, -1)$`
          ],
          correctIndex: 2,
          explanation: tex`Lập $\mathcal{L} = x^2 + y^2 + \lambda(x + y - 2)$. Hệ $\begin{cases} 2x + \lambda = 0 \\ 2y + \lambda = 0 \\ x + y - 2 = 0 \end{cases} \implies x = y = -\frac{\lambda}{2}$. Thế vào $x + y = 2$ được $2x = 2 \implies x = y = 1$, tức điểm dừng là $(1, 1)$ (cực tiểu có điều kiện $z_{\text{CT}} = 2$).`
        }
      ]
    },

    // =========================================================================
    // 3. GIÁ TRỊ LỚN NHẤT & NHỎ NHẤT TRÊN MIỀN ĐÓNG BỊ CHẶN
    // =========================================================================
    {
      id: 'tcc2-ch3-global-minmax-closed-domain',
      kind: 'main',
      courseId: 'tcc2',
      chapterId: 'tcc2-ch3-multivariable-extrema',
      order: 3,
      title: 'Giá trị lớn nhất (GTLN) và Giá trị nhỏ nhất (GTNN) của hàm nhiều biến trên miền đóng bị chặn',
      shortTitle: 'GTLN & GTNN trên miền đóng',
      universityTopic: 'Giải tích nhiều biến — Định lý Weierstrass & Tối ưu toàn cục trên miền compact',
      level: 'nang-cao',
      formulaLatex: tex`\max_{(x,y)\in D} f(x,y) = \max_{M \in \mathcal{S}} f(M), \quad \min_{(x,y)\in D} f(x,y) = \min_{M \in \mathcal{S}} f(M); \quad \mathcal{S} = \{\text{Điểm dừng trong } \mathring{D}\} \cup \{\text{Điểm dừng trên các cạnh biên } \partial D\} \cup \{\text{Các đỉnh góc}\}`,
      conditionsLatex: tex`f(x, y) \text{ liên tục trên miền đóng và bị chặn (compact) } D \subset \mathbb{R}^2 \implies \text{luôn tồn tại GTLN và GTNN (Định lý Weierstrass)}`,
      plainLanguage: tex`Cực trị địa phương chỉ là cái gò đất cao hơn xung quanh nó, còn GTLN / GTNN (Max / Min toàn cục) là điểm CAO NHẤT và THẤP NHẤT trên toàn bộ một mảnh đất có hàng rào bao quanh $D$ (ví dụ hình tam giác, hình chữ nhật, hình tròn). Điểm cao nhất đó có thể nằm ở 3 chỗ: (1) Một đỉnh đồi nằm hẳn BÊN TRONG mảnh đất; (2) Một điểm nhô cao nằm dọc theo HÀNG RÀO BIÊN (mỗi đoạn hàng rào chỉ là một hàm 1 biến lớp 12!); hoặc (3) Ngay tại các CỘT MỐC GÓC (các đỉnh giao nhau của hàng rào). Vì thế bạn KHÔNG CẦN tính Hessian $\Delta = AC - B^2$ làm gì cho mệt: chỉ cần lập "Danh sách ứng cử viên" ở cả 3 vị trí trên, tính giá trị $f$ tại từng ứng viên rồi so xem số nào TO NHẤT là Max, số nào BÉ NHẤT là Min!`,
      miniExampleLatex: tex`f(x,y) = x + 2y \text{ trên } D = [0,1]\times[0,2]:\; f'_x=1\neq 0 \text{ (không có điểm dừng trong } \mathring{D}\text{)} \implies \text{xét 4 đỉnh: } \min_D f = f(0,0) = 0,\; \max_D f = f(1,2) = 5`,
      miniExampleNote: tex`Hàm bậc nhất không có điểm dừng bên trong và đơn điệu trên từng cạnh nên đạt Max, Min ngay tại các đỉnh của hình chữ nhật.`,
      variants: [
        {
          title: 'Khi biên ∂D là các đoạn thẳng (Tam giác, Hình chữ nhật)',
          latex: tex`\text{Cạnh } y = ax + b,\; x \in [\alpha, \beta] \implies \text{Xét hàm một biến } g(x) = f(x, ax + b),\; g'(x) = 0 \text{ với } x \in (\alpha, \beta)`,
          note: tex`Thế phương trình từng cạnh vào $f(x, y)$ để thu về hàm 1 biến $g(x)$ (hoặc $h(y)$), giải $g'(x) = 0$ chỉ nhận nghiệm lọt vào khoảng $(\alpha, \beta)$, cuối cùng liệt kê một thể tất cả các đỉnh góc của đa giác!`
        },
        {
          title: 'Khi biên ∂D là đường tròn x² + y² = R² (Miền hình tròn đóng x² + y² ≤ R²)',
          latex: tex`\text{Trên biên } x^2 + y^2 = R^2:\quad \text{Cách 1: Dùng nhân tử Lagrange}; \qquad \text{Cách 2: Tham số hóa } x = R\cos t,\; y = R\sin t,\; t \in [0, 2\pi]`,
          note: tex`Nếu hàm trên biên quy được về hàm lượng giác 1 biến $g(t)$ đơn giản (như $a\cos t + b\sin t$ hoặc theo $\cos^2 t$), cách tham số hóa thường nhanh gấp đôi Lagrange!`
        }
      ],
      patternRecognition: [
        tex`Đề bài yêu cầu "Tìm giá trị lớn nhất và giá trị nhỏ nhất của hàm số $z = f(x, y)$ trên miền đóng $D$ giới hạn bởi..."`,
        tex`Miền $D$ luôn có dấu $\le, \ge$ (lấy cả biên) và bị chặn trong một vùng hữu hạn: tam giác giới hạn bởi $x = 0, y = 0, x + y = a$; hình chữ nhật $[a, b] \times [c, d]$; hoặc hình tròn $x^2 + y^2 \le R^2$.`
      ],
      patternKeywords: [
        'gia tri lon nhat nho nhat',
        'GTLN GTNN ham hai bien',
        'mien dong bi chan',
        'dinh ly Weierstrass',
        'xet tren bien',
        'max min toan cuc'
      ],
      examTips: [
        tex`TUYỆT ĐỐI ĐỪNG TÍNH $A, B, C$ và $\Delta = AC - B^2$ trong bài tìm GTLN - GTNN trên miền đóng! Bạn không cần biết điểm dừng đó là cực đại, cực tiểu hay yên ngựa — cứ tống nó vào danh sách ứng cử viên (miễn là nó nằm trong miền $D$) rồi đọ giá trị $f(M)$ trực tiếp ở bước cuối cùng! Tiết kiệm nguyên 5 phút thi!`,
        tex`NHƯNG NHỚ LỌC MIỀN: Giải hệ $\begin{cases} f'_x = 0 \\ f'_y = 0 \end{cases}$ ra điểm dừng $M_0$, nếu $M_0$ nằm BÊN NGOÀI miền $D$ thì BẮT BUỘC PHẢI LOẠI NGAY (nếu giữ lại điểm ngoài $D$ đem so sánh sẽ ra Max/Min giả sai bét!).`
      ],
      classicMistakes: [
        tex`Quên kiểm tra các ĐỈNH GÓC của miền đa giác (ví dụ tam giác có 3 đỉnh $O, A, B$)! Trên một cạnh biên hàm 1 biến có thể đồng biến một mạch ($g'(x) \neq 0$) nên chẳng có điểm dừng nào ở giữa cạnh cả, lúc đó Max/Min nằm ngay ở hai đầu mút (các đỉnh)!`,
        tex`Không loại điểm dừng rơi ra ngoài miền $D$, hoặc chỉ xét các điểm dừng bên trong $\mathring{D}$ mà bỏ quên không xét trên biên $\partial D$.`
      ],
      prerequisiteIds: [
        'pre-alg-transpose',
        'pre-eq-linear-ineq',
        'pre-deriv-power-rad',
        'pre-arith-sign-add'
      ],
      relatedFormulaIds: [
        'tcc2-ch3-free-extrema-hessian',
        'tcc2-ch3-constrained-extrema-lagrange'
      ],
      workedExamples: [
        {
          id: 'tcc2-ch3-ex-minmax-01',
          difficulty: 'kho',
          title: 'Tìm GTLN và GTNN của hàm bậc hai trên miền tam giác đóng bị chặn',
          problemStatement: 'Tìm giá trị lớn nhất (GTLN) và giá trị nhỏ nhất (GTNN) của hàm số z = f(x, y) = x² + y² - xy - x - y trên miền tam giác đóng D giới hạn bởi các đường thẳng x = 0, y = 0 và x + y = 3.',
          problemLatex: tex`f(x, y) = x^2 + y^2 - xy - x - y \quad \text{trên miền } D = \left\{(x,y) \in \mathbb{R}^2 \;\middle|\; x \ge 0,\; y \ge 0,\; x + y \le 3\right\}.`,
          goalSummary: 'Tìm điểm dừng trong miền mở D, tìm điểm dừng trên 3 cạnh biên OA, OB, AB, gom cùng 3 đỉnh góc O(0,0), A(3,0), B(0,3) rồi so sánh giá trị f để kết luận GTLN và GTNN.',
          finalAnswerLatex: tex`\min_{(x,y)\in D} f(x, y) = -1 \text{ tại } M_0(1, 1); \qquad \max_{(x,y)\in D} f(x, y) = 6 \text{ tại } A(3, 0) \text{ và } B(0, 3)`,
          steps: [
            {
              stepIndex: 1,
              title: 'Xác định hình học miền tam giác D và tọa độ 3 đỉnh góc',
              actionTag: 'Xác định miền & 3 đỉnh',
              latex: tex`D = \triangle OAB \text{ đóng, bị chặn với 3 đỉnh: } \hlR{O(0, 0)},\; \hlR{A(3, 0)},\; \hlR{B(0, 3)}`,
              transitionLabel: 'Đề bài xuất phát → Giao 3 đường biên x = 0, y = 0, x + y = 3',
              explanation: tex`Ba đường biên $x = 0$ (trục $Oy$), $y = 0$ (trục $Ox$) và $x + y = 3$ đôi một cắt nhau tạo thành miền tam giác vuông cân đóng bị chặn $\triangle OAB$ với 3 đỉnh: $O(0, 0)$, $A(3, 0)$ và $B(0, 3)$. Hàm đa thức $f(x, y)$ liên tục trên $D$ nên chắc chắn đạt GTLN và GTNN trên $D$.`,
              narrationText: 'Bước một, miền D là tam giác vuông cân đóng O A B giới hạn bởi hai trục tọa độ và đường thẳng x cộng y bằng 3, có ba đỉnh là O 0, 0; A 3, 0 và B 0, 3.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch3-global-minmax-closed-domain',
                  role: 'primary',
                  whyUsed: 'Nhận diện miền compact D và thu thập trước tập các đỉnh góc của biên ∂D.',
                  mappings: [
                    { symbolLatex: tex`\text{Các đỉnh}`, expressionLatex: tex`O(0,0),\; A(3,0),\; B(0,3)`, note: '3 ứng viên đầu tiên ở góc biên' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Giao của $y = 0$ với $x + y = 3$ cho $A(3, 0)$; giao của $x = 0$ với $x + y = 3$ cho $B(0, 3)$.`,
                whyThisStep: tex`Tìm 3 đỉnh ngay đầu bài giúp ta biết luôn cận chạy của $x$ và $y$ trên từng đoạn cạnh biên ($0 \le x \le 3$, $0 \le y \le 3$).`,
                pitfallToAvoid: tex`Đừng bỏ sót bất kỳ đỉnh góc nào của tam giác!`
              }
            },
            {
              stepIndex: 2,
              title: 'Tìm điểm dừng ở phần trong của miền D (x > 0, y > 0, x + y < 3)',
              actionTag: 'Tìm điểm dừng trong miền',
              latex: tex`\begin{cases} f'_x = 2x - y - 1 = 0 \\ f'_y = 2y - x - 1 = 0 \end{cases} \iff \begin{cases} y = 2x - 1 \\ 2(2x - 1) - x - 1 = 0 \end{cases} \iff 3x = 3 \iff \hlR{M_0(1, 1) \in \mathring{D}}`,
              transitionLabel: 'Giải hệ f\'_x = 0, f\'_y = 0 và kiểm tra thuộc miền D',
              explanation: tex`Tính $f'_x = 2x - y - 1 = 0 \implies y = 2x - 1$. Thế vào $f'_y = 2y - x - 1 = 0$ được $4x - 2 - x - 1 = 0 \iff 3x = 3 \iff x = 1 \implies y = 1$. Kiểm tra điểm $M_0(1, 1)$: có $1 > 0$, $1 > 0$ và $1 + 1 = 2 < 3$ nên $M_0(1, 1)$ nằm hẳn bên trong miền $D$ (NHẬN!).`,
              narrationText: 'Bước hai, giải hệ đạo hàm riêng f phẩy x bằng 0 và f phẩy y bằng 0 tìm được điểm dừng duy nhất M 0 có tọa độ 1, 1. Kiểm tra thấy 1 dương và 1 cộng 1 bằng 2 nhỏ hơn 3 nên M 0 nằm trong miền D, ta nhận M 0.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch3-free-extrema-hessian',
                  role: 'related',
                  whyUsed: 'Giải hệ điểm dừng f\'_x = 0, f\'_y = 0 (không cần tính Δ = AC - B^2!).',
                  mappings: [
                    { symbolLatex: tex`M_0`, expressionLatex: tex`(1, 1)`, note: 'Điểm dừng nội miền' }
                  ]
                },
                {
                  formulaId: 'pre-alg-transpose',
                  role: 'prerequisite',
                  whyUsed: 'Rút y = 2x - 1 và giải phương trình bậc nhất 3x - 3 = 0.',
                  mappings: [
                    { symbolLatex: tex`3x = 3`, expressionLatex: tex`x = 1`, note: 'Hoành độ điểm dừng' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Luôn kiểm tra $M_0(1, 1)$ với cả 3 bất phương trình của miền $D$ ($x \ge 0, y \ge 0, x + y \le 3$).`,
                whyThisStep: tex`Ta thu được ứng viên nội miền $M_0(1, 1)$ mà KHÔNG CẦN tính đạo hàm cấp 2!`,
                pitfallToAvoid: tex`Nếu đề chỉ đổi biên thành $x + y \le 1$ thì $M_0(1, 1)$ có $1 + 1 = 2 > 1$ phải bị LOẠI ngay!`
              }
            },
            {
              stepIndex: 3,
              title: 'Xét trên cạnh biên thứ nhất OA (y = 0, với 0 < x < 3)',
              actionTag: 'Xét cạnh biên OA: y = 0',
              latex: tex`\text{Trên } OA \;(\hlA{y = 0},\; 0 < x < 3):\quad g_1(x) = f(x, 0) = x^2 - x \implies g'_1(x) = 2x - 1 = 0 \iff x = \frac{1}{2} \in (0, 3) \;\to\; \hlR{M_1\left(\frac{1}{2}, 0\right)}`,
              transitionLabel: 'Thay y = 0 vào f(x, y) và đạo hàm theo x',
              explanation: tex`Trên cạnh $OA$, ta có $y = 0$ và $x \in (0, 3)$ (hai đầu mút $0, 3$ chính là đỉnh $O, A$ sẽ xét chung ở cuối). Thế $y = 0$ vào $f(x, y)$ được hàm một biến $g_1(x) = x^2 - x$. Giải $g'_1(x) = 2x - 1 = 0 \iff x = \frac{1}{2} \in (0, 3)$ (thỏa mãn!), thu được ứng viên $M_1\left(\frac{1}{2}, 0\right)$.`,
              narrationText: 'Bước ba, xét trên cạnh biên O A có phương trình y bằng 0 với x từ 0 đến 3. Hàm số trở thành g 1 x bằng x bình trừ x, cho đạo hàm bằng 0 tìm được x bằng 1 phần 2 thuộc khoảng 0, 3, thu được điểm ứng viên M 1 tại 1 phần 2, 0.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch3-global-minmax-closed-domain',
                  role: 'primary',
                  whyUsed: 'Thu hẹp hàm hai biến lên đoạn biên thẳng y = 0 thành bài toán hàm một biến.',
                  mappings: [
                    { symbolLatex: tex`g(x)`, expressionLatex: tex`f(x, 0) = x^2 - x`, note: 'Hàm 1 biến trên cạnh OA' }
                  ]
                },
                {
                  formulaId: 'pre-deriv-power-rad',
                  role: 'prerequisite',
                  whyUsed: 'Đạo hàm đa thức bậc hai (x^2 - x)\' = 2x - 1.',
                  mappings: [
                    { symbolLatex: tex`2x - 1 = 0`, expressionLatex: tex`x = \frac{1}{2}`, note: 'Điểm dừng trên cạnh OA' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Khi thay $y = 0$, toàn bộ $y^2, -xy, -y$ biến mất sạch chỉ còn $x^2 - x$!`,
                whyThisStep: tex`Tìm điểm cực trị dọc theo đoạn hàng rào thứ nhất $OA$.`,
                pitfallToAvoid: tex`Nhớ đối chiếu nghiệm $x = \frac{1}{2}$ có nằm trong khoảng $(0, 3)$ của cạnh $OA$ không trước khi nhận.`
              }
            },
            {
              stepIndex: 4,
              title: 'Xét trên cạnh biên thứ hai OB (x = 0, với 0 < y < 3)',
              actionTag: 'Xét cạnh biên OB: x = 0',
              latex: tex`\text{Trên } OB \;(\hlA{x = 0},\; 0 < y < 3):\quad g_2(y) = f(0, y) = y^2 - y \implies g'_2(y) = 2y - 1 = 0 \iff y = \frac{1}{2} \in (0, 3) \;\to\; \hlR{M_2\left(0, \frac{1}{2}\right)}`,
              transitionLabel: 'Thay x = 0 vào f(x, y) và đạo hàm theo y',
              explanation: tex`Trên cạnh $OB$, ta có $x = 0$ và $y \in (0, 3)$. Thay $x = 0$ vào $f(x, y)$ được hàm một biến $g_2(y) = y^2 - y$. Cho đạo hàm $g'_2(y) = 2y - 1 = 0 \iff y = \frac{1}{2} \in (0, 3)$ (thỏa mãn!), thu được thêm ứng viên $M_2\left(0, \frac{1}{2}\right)$.`,
              narrationText: 'Bước bốn, xét trên cạnh biên thứ hai O B có phương trình x bằng 0 với y từ 0 đến 3. Hàm số trở thành y bình trừ y, cho đạo hàm bằng 0 tìm được y bằng 1 phần 2 thuộc khoảng 0, 3, thu được điểm ứng viên M 2 tại 0, 1 phần 2.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch3-global-minmax-closed-domain',
                  role: 'primary',
                  whyUsed: 'Thu hẹp hàm hai biến lên đoạn biên thẳng thứ hai x = 0.',
                  mappings: [
                    { symbolLatex: tex`g_2(y)`, expressionLatex: tex`f(0, y) = y^2 - y`, note: 'Hàm 1 biến trên cạnh OB' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tính đối xứng hoàn hảo giữa $x$ và $y$ giúp ta kiểm tra chéo kết quả cực nhanh ($M_1(\frac{1}{2}, 0)$ đối xứng với $M_2(0, \frac{1}{2})$).`,
                whyThisStep: tex`Không được viết tắt mà vẫn trình bày rõ ràng $g_2(y) = y^2 - y$ trong 1 dòng gọn đẹp.`,
                pitfallToAvoid: tex`Viết đúng thứ tự tọa độ $M_2\left(0, \frac{1}{2}\right)$ ($x = 0$ đứng trước, $y = \frac{1}{2}$ đứng sau!).`
              }
            },
            {
              stepIndex: 5,
              title: 'Xét trên cạnh huyền biên thứ ba AB (x + y = 3, tức y = 3 - x với 0 < x < 3)',
              actionTag: 'Xét cạnh biên AB: y = 3 - x',
              latex: tex`\text{Trên } AB \;(\hlA{y = 3 - x},\; 0 < x < 3):\quad g_3(x) = x^2 + (3 - x)^2 - x(3 - x) - x - (3 - x) = \hlR{3x^2 - 9x + 6}`,
              transitionLabel: 'Thế y = 3 - x vào f(x, y) và rút gọn đa thức theo x',
              explanation: tex`Trên cạnh $AB: x + y = 3 \implies y = 3 - x$ với $x \in (0, 3)$. Thế vào $f(x, y)$: chú ý $-x - y = -(x + y) = -3$; khai triển $x^2 + (9 - 6x + x^2) - (3x - x^2) - 3 = (1 + 1 + 1)x^2 + (-6 - 3)x + (9 - 3) = 3x^2 - 9x + 6$.`,
              narrationText: 'Bước năm, trên cạnh huyền A B ta rút y bằng 3 trừ x với x từ 0 đến 3 rồi thế vào hàm số. Khai triển bình phương, nhân phân phối và gom các hạng tử đồng dạng ta thu được hàm một biến g 3 x bằng 3 x bình trừ 9 x cộng 6.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'pre-id-square-diff',
                  role: 'prerequisite',
                  whyUsed: 'Khai triển hằng đẳng thức (3 - x)^2 = 9 - 6x + x^2.',
                  mappings: [
                    { symbolLatex: tex`(3 - x)^2`, expressionLatex: tex`9 - 6x + x^2`, note: 'Bình phương một hiệu' }
                  ]
                },
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Phá ngoặc -x(3 - x) = -3x + x^2 và thu gọn đơn thức đồng dạng.',
                  mappings: [
                    { symbolLatex: tex`x^2 + x^2 + x^2`, expressionLatex: tex`3x^2`, note: 'Ba hạng tử x^2 cùng dấu dương' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mẹo siêu nhanh: vì trên cạnh $AB$ có $x + y = 3$ không đổi, cụm cuối $-x - y = -(x + y) = -3$ tính trong 1 giây!`,
                whyThisStep: tex`Tách riêng bước thu gọn $g_3(x)$ giúp tránh sai dấu khi phá ngoặc $-x(3 - x) = -3x + x^2$.`,
                pitfallToAvoid: tex`Chỗ $-x(-x)$ ra $+x^2$ làm tổng bậc hai là $3x^2$ (nhiều bạn quên đổi dấu thành $x^2$ nên chỉ ra $x^2$ là sai nghiệm ngay!).`
              }
            },
            {
              stepIndex: 6,
              title: 'Giải g\'₃(x) = 0 tìm điểm dừng M₃ trên cạnh huyền AB',
              actionTag: 'Tìm điểm dừng trên AB',
              latex: tex`g'_3(x) = 6x - 9 = 0 \iff x = \frac{9}{6} = \frac{3}{2} \in (0, 3) \implies y = 3 - \frac{3}{2} = \frac{3}{2} \;\longrightarrow\; \hlR{M_3\left(\frac{3}{2}, \frac{3}{2}\right)}`,
              transitionLabel: 'Đạo hàm g₃(x) = 3x² - 9x + 6 bằng 0',
              explanation: tex`Lấy đạo hàm $g'_3(x) = 6x - 9 = 0 \iff x = \frac{3}{2}$. Vì $\frac{3}{2} = 1{,}5 \in (0, 3)$ nên thỏa mãn, suy ra $y = 3 - \frac{3}{2} = \frac{3}{2}$. Ta thu được ứng viên cuối cùng trên cạnh biên là $M_3\left(\frac{3}{2}, \frac{3}{2}\right)$.`,
              narrationText: 'Bước sáu, lấy đạo hàm g 3 phẩy bằng 6 x trừ 9 cho bằng 0, giải được x bằng 3 phần 2 thuộc khoảng 0, 3, suy ra y cũng bằng 3 phần 2. Ta có điểm ứng viên M 3 tại 3 phần 2, 3 phần 2.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch3-global-minmax-closed-domain',
                  role: 'primary',
                  whyUsed: 'Tìm điểm dừng trên cạnh biên thứ ba AB.',
                  mappings: [
                    { symbolLatex: tex`M_3`, expressionLatex: tex`\left(\frac{3}{2}, \frac{3}{2}\right)`, note: 'Trung điểm cạnh huyền AB' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Điểm $M_3\left(\frac{3}{2}, \frac{3}{2}\right)$ nằm chính giữa cạnh đối xứng $x + y = 3$ — hoàn toàn khớp trực giác đối xứng!`,
                whyThisStep: tex`Hoàn tất toàn bộ danh sách 7 điểm ứng cử viên (1 điểm trong + 3 điểm cạnh + 3 đỉnh góc).`,
                pitfallToAvoid: tex`Khi lát nữa tính $f(M_3)$, nhớ có thể thay trực tiếp $x = \frac{3}{2}$ vào $g_3(x) = 3x^2 - 9x + 6$ nhanh hơn thay vào $f(x, y)$ hai biến!`
              }
            },
            {
              stepIndex: 7,
              title: 'Tính giá trị hàm f tại toàn bộ 7 điểm ứng viên và so sánh kết luận Max, Min',
              actionTag: 'So sánh & Kết luận GTLN, GTNN',
              latex: tex`\begin{aligned} &f(M_0) = f(1, 1) = 1 + 1 - 1 - 1 - 1 = \hlR{-1 \;\text{ (GTNN)}}; \quad f(M_1) = f(M_2) = \left(\frac{1}{2}\right)^2 - \frac{1}{2} = -\frac{1}{4}; \\ &f(M_3) = g_3\left(\frac{3}{2}\right) = -\frac{3}{4}; \quad f(O) = f(0, 0) = 0; \quad f(A) = f(3, 0) = f(B) = f(0, 3) = 9 - 3 = \hlR{6 \;\text{ (GTLN)}} \end{aligned}`,
              transitionLabel: 'Đọ giá trị f tại M₀, M₁, M₂, M₃, O, A, B',
              explanation: tex`Tính giá trị của $f$ tại cả 7 điểm ứng viên: $f(1, 1) = -1$; $f\left(\frac{1}{2}, 0\right) = f\left(0, \frac{1}{2}\right) = -\frac{1}{4}$; $f\left(\frac{3}{2}, \frac{3}{2}\right) = 3\cdot\frac{9}{4} - \frac{27}{2} + 6 = -\frac{3}{4}$; tại 3 đỉnh: $f(0, 0) = 0$, $f(3, 0) = 3^2 - 3 = 6$, $f(0, 3) = 3^2 - 3 = 6$. So sánh dãy số $\left\{-1;\; -\frac{3}{4};\; -\frac{1}{4};\; 0;\; 6\right\}$, ta kết luận: GTNN bằng $-1$ đạt tại $(1, 1)$, và GTLN bằng $6$ đạt tại hai đỉnh $(3, 0)$ và $(0, 3)$.`,
              narrationText: 'Bước bảy, tính giá trị hàm số tại toàn bộ 7 điểm ứng viên gồm điểm trong M 0, ba điểm trên cạnh và ba đỉnh tam giác. So sánh các con số âm 1, âm 3 phần 4, âm 1 phần 4, 0 và 6, ta kết luận giá trị nhỏ nhất bằng âm 1 tại điểm 1, 1 và giá trị lớn nhất bằng 6 tại hai đỉnh 3, 0 và 0, 3.',
              durationMs: 5400,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch3-global-minmax-closed-domain',
                  role: 'primary',
                  whyUsed: 'Chọn số lớn nhất và số nhỏ nhất trong tập hữu hạn các giá trị ứng viên trên miền đóng bị chặn D.',
                  mappings: [
                    { symbolLatex: tex`\min_D f`, expressionLatex: tex`-1 \text{ tại } (1, 1)`, note: 'Đạt ở điểm dừng bên trong miền' },
                    { symbolLatex: tex`\max_D f`, expressionLatex: tex`6 \text{ tại } (3, 0), (0, 3)`, note: 'Đạt ở hai đỉnh góc trên biên' }
                  ]
                },
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Tính phân số (1/2)^2 - 1/2 = 1/4 - 2/4 = -1/4 và 27/4 - 54/4 + 24/4 = -3/4.',
                  mappings: [
                    { symbolLatex: tex`\frac{1}{4} - \frac{1}{2}`, expressionLatex: tex`-\frac{1}{4}`, note: 'Giá trị tại M_1 và M_2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Ví dụ này minh họa sống động nhất lý thuyết: GTNN $(-1)$ rơi vào điểm dừng BÊN TRONG miền, còn GTLN $(6)$ lại rơi vào hai ĐỈNH GÓC của biên (nếu quên xét 3 đỉnh là mất sạch GTLN!).`,
                whyThisStep: tex`Chỉ một phép so sánh các con số hữu hạn, không cần đạo hàm cấp hai rắc rối.`,
                pitfallToAvoid: tex`Khi kết luận nhớ ghi rõ cả GIÁ TRỊ Max/Min lẫn TỌA ĐỘ các điểm đạt được giá trị đó.`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc2-ch3-q-minmax-01',
          question: tex`Khi tìm giá trị lớn nhất và giá trị nhỏ nhất của hàm liên tục $f(x, y)$ trên miền hình chữ nhật đóng $D = [0, 2] \times [0, 3]$, giả sử giải hệ $\begin{cases} f'_x = 0 \\ f'_y = 0 \end{cases}$ ta được hai điểm dừng là $M_1(1, 2)$ và $M_2(-1, 1)$. Cách xử lý ĐÚNG là:`,
          options: [
            tex`Giữ cả $M_1$ và $M_2$ để so sánh giá trị hàm`,
            tex`Chỉ nhận $M_1(1, 2)$ vì thuộc $D$, loại bỏ ngay $M_2(-1, 1)$ vì $-1 \notin [0, 2]$ (nằm ngoài $D$)`,
            tex`Bắt buộc phải tính $\Delta = AC - B^2$ tại $M_1(1, 2)$ mới được phép tính $f(1, 2)$`,
            tex`Kết luận ngay $f(1, 2)$ là GTLN mà không cần xét 4 cạnh và 4 đỉnh hình chữ nhật`
          ],
          correctIndex: 1,
          explanation: tex`Bài toán tối ưu trên miền $D$ chỉ xét các điểm thuộc $D$. Vì $M_2(-1, 1)$ có $x = -1 < 0$ nằm ngoài $D = [0, 2]\times[0, 3]$ nên phải loại ngay; còn $M_1(1, 2) \in D$ được đưa thẳng vào danh sách ứng viên cùng các điểm biên và 4 đỉnh mà không cần tính $\Delta = AC - B^2$.`
        },
        {
          id: 'tcc2-ch3-q-minmax-02',
          question: tex`Giá trị lớn nhất của hàm số tuyến tính $f(x, y) = 3x - 2y + 5$ trên miền hình vuông đóng $D = [0, 2] \times [1, 4]$ bằng bao nhiêu?`,
          options: [
            tex`$9$`,
            tex`$11$`,
            tex`$3$`,
            tex`$-3$`
          ],
          correctIndex: 0,
          explanation: tex`Hàm bậc nhất có $f'_x = 3 \neq 0, f'_y = -2 \neq 0$ nên không có điểm dừng bên trong và đơn điệu trên mọi cạnh, suy ra GTLN và GTNN đạt tại 4 đỉnh $(0,1), (0,4), (2,1), (2,4)$ (hoặc nhìn trực tiếp: để $3x - 2y + 5$ lớn nhất thì cần $x$ lớn nhất $x = 2$ và $y$ nhỏ nhất $y = 1$). Thay $(2, 1)$ được $3(2) - 2(1) + 5 = 9$.`
        }
      ]
    }
  ];

  if (typeof window !== 'undefined' && window.MathRegistry) {
    window.MathRegistry.registerFormulas(FORMULAS);
  }
})();
