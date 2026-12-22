(function () {
  'use strict';
  const tex = String.raw;

  const FORMULAS = [
    // =========================================================================
    // 1. ĐA THỨC ĐẶC TRƯNG, TRỊ RIÊNG & KHÔNG GIAN VECTOR RIÊNG E_λ
    // =========================================================================
    {
      id: 'tcc1-ch7-characteristic-poly-eigen',
      kind: 'main',
      courseId: 'tcc1',
      chapterId: 'tcc1-ch7-eigen-diagonalization',
      order: 1,
      title: 'Đa thức đặc trưng, Trị riêng và Không gian vector riêng',
      shortTitle: 'Đa thức đặc trưng & Trị riêng',
      level: 'co-ban',
      universityTopic: 'Đại số tuyến tính — Trị riêng & Vector riêng của Ma trận / Toán tử',
      formulaLatex: tex`A v = \lambda v \; (v \neq 0); \quad P(\lambda) = \det(A - \lambda I) = 0; \quad E_\lambda = \{v \in \mathbb{R}^n \mid (A - \lambda I)v = 0\} = \operatorname{Ker}(A - \lambda I)`,
      conditionsLatex: tex`A \in M_n(\mathbb{R}), \; I \text{ là ma trận đơn vị cấp } n; \; \text{Vector riêng bắt buộc phải khác không } (v \neq 0)`,
      plainLanguage: tex`Khi nhân ma trận $A$ vào một vector bất kỳ, hầu hết các vector đều bị xoay chệch hướng đi. Nhưng có những "trục xương sống" cực kỳ đặc biệt $v \neq 0$ mà sau khi bị $A$ tác động vẫn GIỮ NGUYÊN PHƯƠNG cũ, chỉ bị co giãn (hoặc đảo chiều) đi $\lambda$ lần: $A v = \lambda v$! Hệ số co giãn $\lambda$ gọi là **trị riêng** (tìm bằng cách giải phương trình đặc trưng $\det(A - \lambda I) = 0$), còn tập hợp mọi vector trên trục đó (kèm vector $0$) tạo thành **không gian riêng** $E_\lambda$.`,
      miniExampleLatex: tex`A = \begin{pmatrix} 5 & 0 \\ 0 & -2 \end{pmatrix} \implies P(\lambda) = (5 - \lambda)(-2 - \lambda) = 0 \implies \lambda_1 = 5, \; \lambda_2 = -2`,
      miniExampleNote: tex`Với ma trận đường chéo hoặc ma trận tam giác, các trị riêng chính là các phần tử nằm ngay trên đường chéo chính!`,
      variants: [
        {
          title: 'Công thức tắt Đa thức đặc trưng ma trận cấp 2 (Dùng vết & định thức)',
          latex: tex`A \in M_2(\mathbb{R}) \implies P(\lambda) = \lambda^2 - \operatorname{tr}(A)\,\lambda + \det(A) = 0`,
          note: tex`Siêu tốc độ và chống nhầm dấu cho mọi ma trận $2 \times 2$: $\lambda^2 - (a_{11} + a_{22})\lambda + (a_{11}a_{22} - a_{12}a_{21}) = 0$!`
        },
        {
          title: 'Định lý Vi-ét tổng quát giữa Trị riêng, Vết và Định thức (Ma trận cấp n)',
          latex: tex`\lambda_1 + \lambda_2 + \dots + \lambda_n = \operatorname{tr}(A), \qquad \lambda_1 \cdot \lambda_2 \cdots \lambda_n = \det(A)`,
          note: tex`Tổng tất cả $n$ trị riêng (tính cả bội) luôn bằng tổng đường chéo chính $\operatorname{tr}(A)$; tích $n$ trị riêng luôn bằng $\det(A)$!`
        },
        {
          title: 'Ma trận tam giác trên / tam giác dưới / ma trận chéo',
          latex: tex`A \text{ là ma trận tam giác cấp } n \implies \det(A - \lambda I) = \prod_{i=1}^n (a_{ii} - \lambda) \implies \lambda_i = a_{ii}`,
          note: tex`Nhìn thấy ma trận tam giác là đọc ngay trị riêng trên đường chéo chính trong 1 giây, không cần khai triển định thức!`
        },
        {
          title: 'Bội đại số m_a(λ) và Bội hình học m_g(λ)',
          latex: tex`1 \le \underbrace{\dim E_\lambda}_{m_g(\lambda)} = n - \operatorname{rank}(A - \lambda I) \le \underbrace{\text{số bội nghiệm trong } P(\lambda)}_{m_a(\lambda)}`,
          note: tex`Mỗi trị riêng $\lambda$ luôn sinh ra ÍT NHẤT $1$ vector riêng độc lập tuyến tính ($m_g(\lambda) \ge 1$) và tối đa bằng số bội nghiệm $m_a(\lambda)$ của nó.`
        }
      ],
      patternRecognition: [
        tex`Đề bài yêu cầu tìm các trị riêng (giá trị riêng) và vector riêng (hoặc cơ sở không gian riêng) của ma trận $A$ hoặc toán tử tuyến tính $f$.`,
        tex`Bước mở màn bắt buộc của mọi bài toán Chéo hóa ma trận, Chéo hóa trực giao, Tính $A^n$ và Chính tắc hóa trực giao dạng toàn phương.`,
        tex`Câu hỏi trắc nghiệm hỏi tổng hoặc tích các trị riêng của một ma trận cấp $3, 4$.`
      ],
      patternKeywords: [
        'da thuc dac trung',
        'tri rieng',
        'gia tri rieng',
        'vector rieng',
        'khong gian rieng',
        'det(A - lambda I)',
        'boi dai so',
        'boi hinh hoc'
      ],
      examTips: [
        tex`Ngay sau khi giải xong các trị riêng $\lambda_1, \dots, \lambda_n$, DỪNG LẠI 3 GIÂY cộng chúng lại xem có bằng đúng tổng đường chéo chính $\operatorname{tr}(A)$ không! Nếu lệch dù chỉ 1 đơn vị nghĩa là bạn khai triển định thức $\det(A - \lambda I)$ bị sai dấu — cứu cả bài chéo hóa 3 điểm phía sau!`,
        tex`Với ma trận cấp 3, tuyệt đối ĐỪNG nhân bung $\det(A - \lambda I)$ ra đa thức bậc 3 dạng $-\lambda^3 + \dots$ rồi bấm máy mò nghiệm nếu có thể rút nhân tử chung $(a - \lambda)$ bằng phép cộng/trừ dòng hoặc cột trước!`
      ],
      classicMistakes: [
        tex`Trừ $\lambda$ vào TẤT CẢ các phần tử của ma trận $A$ thay vì chỉ trừ $\lambda$ trên ĐƯỜNG CHÉO CHÍNH ($A - \lambda I$, không phải $A - \lambda$!).`,
        tex`Khi giải hệ $(A - \lambda I)v = 0$ tìm vector riêng mà lại giải ra nghiệm duy nhất $v = (0, 0, 0)$: chắc chắn $100\%$ bạn đã tìm SAI trị riêng $\lambda$ hoặc khử Gauss sai, vì vector riêng BẮT BUỘC phải khác $0$ (hệ phải có ẩn tự do)!`,
        tex`Kết luận vector $0$ là một vector riêng: nhớ kỹ $0 \in E_\lambda$ (để $E_\lambda$ là không gian con), nhưng bản thân vector $0$ KHÔNG được gọi là vector riêng!`
      ],
      prerequisiteIds: [
        'pre-arith-sign-add',
        'pre-alg-distribute-factor',
        'pre-eq-quadratic-viet',
        'pre-poly-horner-division',
        'tcc1-ch6-linear-map-ker-im'
      ],
      relatedFormulaIds: [
        'tcc1-ch7-diagonalization-process',
        'tcc1-ch7-orthogonal-diagonalization',
        'tcc1-ch6-change-of-basis-similarity'
      ],
      workedExamples: [
        {
          id: 'tcc1-ch7-ex-eigen-2x2-1',
          difficulty: 'de',
          title: 'Tìm đa thức đặc trưng, trị riêng và cơ sở không gian riêng của ma trận 2×2',
          problemStatement: tex`Tìm đa thức đặc trưng, các trị riêng và cơ sở của các không gian vector riêng tương ứng của ma trận $A = \begin{pmatrix} 4 & 2 \\ 1 & 3 \end{pmatrix}$.`,
          problemLatex: tex`A = \begin{pmatrix} 4 & 2 \\ 1 & 3 \end{pmatrix} \implies P(\lambda) = ?, \quad \lambda_i = ?, \quad \text{Cơ sở } E_{\lambda_i} = ?`,
          goalSummary: 'Trừ λ dọc đường chéo chính lập định thức det(A − λI) = 0, giải phương trình bậc hai tìm hai trị riêng, kiểm tra tổng bằng vết tr(A), rồi thay từng λ vào hệ (A − λI)v = 0 tìm cơ sở không gian riêng.',
          finalAnswerLatex: tex`P(\lambda) = \lambda^2 - 7\lambda + 10; \quad \lambda_1 = 2 \Rightarrow E_2 = \operatorname{span}\{(-1, 1)\}; \quad \lambda_2 = 5 \Rightarrow E_5 = \operatorname{span}\{(2, 1)\}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Lập ma trận đặc trưng (A − λI) bằng cách trừ λ trên đường chéo chính',
              actionTag: 'Lập A − λI',
              latex: tex`A - \lambda I = \begin{pmatrix} 4 & 2 \\ 1 & 3 \end{pmatrix} - \lambda \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} \hlR{4 - \lambda} & 2 \\ 1 & \hlR{3 - \lambda} \end{pmatrix}`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Nhân $\lambda$ vào ma trận đơn vị $I = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$ rồi lấy $A$ trừ đi: chỉ có hai phần tử trên đường chéo chính $4$ và $3$ bị trừ $\lambda$, hai phần tử ngoài đường chéo $2$ và $1$ giữ nguyên!`,
              narrationText: 'Bước 1: Lập ma trận A trừ lambda I bằng cách lấy hai phần tử trên đường chéo chính là 4 và 3 trừ đi lambda, giữ nguyên hai phần tử ngoài đường chéo là 2 và 1.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch7-characteristic-poly-eigen',
                  role: 'primary',
                  whyUsed: 'Xây dựng ma trận A - λI để tính đa thức đặc trưng và giải không gian riêng.',
                  mappings: [
                    { symbolLatex: tex`a_{11} - \lambda`, expressionLatex: tex`4 - \lambda` },
                    { symbolLatex: tex`a_{22} - \lambda`, expressionLatex: tex`3 - \lambda` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Tìm trị riêng của ma trận vuông A cấp 2.',
                whyThisStep: 'Ma trận A - λI này dùng xuyên suốt cả lúc tính định thức lẫn lúc thay từng λ vào giải hệ!',
                pitfallToAvoid: 'Tuyệt đối không viết 2 - λ hay 1 - λ ở hai góc ngoài đường chéo chính!'
              }
            },
            {
              stepIndex: 2,
              title: 'Tính định thức det(A − λI) và nhân phân phối thu gọn đa thức đặc trưng',
              actionTag: 'Khai triển det(A − λI)',
              latex: tex`P(\lambda) = \begin{vmatrix} 4 - \lambda & 2 \\ 1 & 3 - \lambda \end{vmatrix} = \hlT{(4 - \lambda)(3 - \lambda) - 2 \cdot 1} = (12 - 7\lambda + \lambda^2) - 2 = \hlR{\lambda^2 - 7\lambda + 10}`,
              transitionLabel: 'Nhân tích chéo chính trừ tích chéo phụ',
              explanation: tex`Khai triển $(4 - \lambda)(3 - \lambda) = 12 - 4\lambda - 3\lambda + \lambda^2 = \lambda^2 - 7\lambda + 12$, trừ đi $2 \cdot 1 = 2$ được $P(\lambda) = \lambda^2 - 7\lambda + 10$. (Khớp công thức tắt: $\operatorname{tr}(A) = 4 + 3 = 7$ và $\det(A) = 12 - 2 = 10$!).`,
              narrationText: 'Bước 2: Tính định thức cấp 2 bằng tích chéo chính 4 trừ lambda nhân 3 trừ lambda trừ đi tích chéo phụ 2 nhân 1, khai triển và thu gọn ta được đa thức đặc trưng lambda bình trừ 7 lambda cộng 10.',
              durationMs: 5000,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch7-characteristic-poly-eigen',
                  role: 'primary',
                  whyUsed: 'Tính đa thức đặc trưng P(λ) = det(A - λI) = λ² - tr(A)λ + det(A).',
                  mappings: [
                    { symbolLatex: tex`\operatorname{tr}(A)`, expressionLatex: tex`4 + 3 = 7` },
                    { symbolLatex: tex`\det(A)`, expressionLatex: tex`4\cdot 3 - 2\cdot 1 = 10` }
                  ]
                },
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Nhân phân phối hai nhị thức (4 - λ)(3 - λ) = 12 - 7λ + λ².',
                  mappings: [
                    { symbolLatex: tex`(-\lambda)(-\lambda)`, expressionLatex: tex`+\lambda^2` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Định thức cấp 2 chứa ẩn λ.',
                whyThisStep: 'Đối chiếu ngay hệ số -7 với -tr(A) và +10 với det(A) để chắc chắn không nhân sai dấu.',
                pitfallToAvoid: 'Chú ý (-λ)(-λ) = +λ² mang dấu cộng!'
              }
            },
            {
              stepIndex: 3,
              title: 'Giải phương trình đặc trưng P(λ) = 0 tìm hai trị riêng',
              actionTag: 'Giải P(λ) = 0',
              latex: tex`\lambda^2 - 7\lambda + 10 = 0 \iff \hlT{(\lambda - 2)(\lambda - 5)} = 0 \iff \hlR{\lambda_1 = 2} \;\text{ hoặc }\; \hlR{\lambda_2 = 5}`,
              transitionLabel: 'Tách nhân tử giải phương trình bậc hai',
              explanation: tex`Hai số có tổng bằng $7$ và tích bằng $10$ chính là $2$ và $5$. Kiểm tra nhanh: $\lambda_1 + \lambda_2 = 2 + 5 = 7 = \operatorname{tr}(A)$ và $\lambda_1 \lambda_2 = 10 = \det(A)$, chuẩn xác $100\%$!`,
              narrationText: 'Bước 3: Giải phương trình đặc trưng lambda bình trừ 7 lambda cộng 10 bằng 0 bằng cách tách thành lambda trừ 2 nhân lambda trừ 5 bằng 0, ta tìm được hai trị riêng là lambda 1 bằng 2 và lambda 2 bằng 5.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-eq-quadratic-viet',
                  role: 'prerequisite',
                  whyUsed: 'Giải phương trình bậc hai theo tổng 7 và tích 10.',
                  mappings: [
                    { symbolLatex: tex`\lambda_1 + \lambda_2`, expressionLatex: tex`2 + 5 = 7` },
                    { symbolLatex: tex`\lambda_1 \lambda_2`, expressionLatex: tex`2 \cdot 5 = 10` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Phương trình bậc hai có tổng S = 7, tích P = 10.',
                whyThisStep: 'Kiểm tra Vi-ét với vết và định thức ngay lập tức khóa chặt hai trị riêng trước khi tìm vector riêng.',
                pitfallToAvoid: 'Đừng nhầm dấu nghiệm thành -2 và -5 (vì (λ - 2)(λ - 5) = 0 cho nghiệm dương 2 và 5).'
              }
            },
            {
              stepIndex: 4,
              title: 'Thay λ₁ = 2 vào hệ (A − 2I)v = 0 để giải không gian riêng E₂',
              actionTag: 'Giải hệ với λ₁ = 2',
              latex: tex`\lambda_1 = 2: \quad \begin{pmatrix} \hlT{4 - 2} & 2 \\ 1 & \hlT{3 - 2} \end{pmatrix} \begin{pmatrix} x_1 \\ x_2 \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix} \iff \begin{cases} \hlC{2x_1 + 2x_2 = 0} \\ \hlR{x_1 + x_2 = 0} \end{cases} \iff x_1 = \hlR{-x_2}`,
              transitionLabel: 'Thay λ = 2 vào ma trận A − λI',
              explanation: tex`Với $\lambda_1 = 2$, ma trận $A - 2I = \begin{pmatrix} 2 & 2 \\ 1 & 1 \end{pmatrix}$ có hai dòng tỉ lệ nhau (dòng 1 gấp đôi dòng 2) — đúng dấu hiệu trị riêng chính xác! Rút gọn còn $x_1 + x_2 = 0 \iff x_1 = -x_2$.`,
              narrationText: 'Bước 4: Thay trị riêng thứ nhất lambda 1 bằng 2 vào hệ A trừ 2I nhân v bằng 0: hai phương trình 2 x1 cộng 2 x2 bằng 0 và x1 cộng x2 bằng 0 tỉ lệ với nhau, rút gọn được x1 bằng âm x2.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch7-characteristic-poly-eigen',
                  role: 'primary',
                  whyUsed: 'Giải hệ thuần nhất (A - λ₁I)v = 0 tìm không gian riêng E₂.',
                  mappings: [
                    { symbolLatex: tex`A - 2I`, expressionLatex: tex`\begin{pmatrix} 2 & 2 \\ 1 & 1 \end{pmatrix}` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Hai dòng của A - 2I là (2, 2) và (1, 1) tỉ lệ khít với nhau!',
                whyThisStep: 'Với ma trận 2×2, khi thay đúng trị riêng λ thì hai dòng của (A - λI) LUÔN LUÔN tỉ lệ với nhau! Nếu không tỉ lệ là bạn đã tính sai λ!',
                pitfallToAvoid: 'Loại một dòng tỉ lệ đi để giữ lại 1 ẩn tự do x₂, đừng giải ra x₁ = x₂ = 0!'
              }
            },
            {
              stepIndex: 5,
              title: 'Kết luận cơ sở của không gian riêng E₂',
              actionTag: 'Chốt cơ sở E₂',
              latex: tex`v = (-t, t) = t\hlR{(-1, 1)} \;\; (t \in \mathbb{R}) \implies \text{Cơ sở của } E_2 \text{ là } \{v_1 = \hlR{(-1, 1)}\}`,
              transitionLabel: 'Đặt ẩn tự do x₂ = t',
              explanation: tex`Đặt $x_2 = t$, mọi vector thuộc $E_2$ có dạng $t(-1, 1)$, vậy $v_1 = (-1, 1)$ là một cơ sở của $E_2$ (và mọi $t(-1, 1)$ với $t \neq 0$ là vector riêng ứng với $\lambda_1 = 2$).`,
              narrationText: 'Bước 5: Đặt x2 bằng t, ta rút ra cơ sở của không gian riêng E2 gồm một vector v1 là âm 1, 1.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch7-characteristic-poly-eigen',
                  role: 'primary',
                  whyUsed: 'Trích xuất cơ sở của không gian riêng E₂ = Ker(A - 2I).',
                  mappings: [
                    { symbolLatex: tex`E_2`, expressionLatex: tex`\operatorname{span}\{(-1, 1)\}` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Quan hệ x₁ = -x₂.',
                whyThisStep: 'Thử lại bằng A·v₁: dòng 1 là 4(-1) + 2(1) = -2 = 2(-1); dòng 2 là 1(-1) + 3(1) = 2 = 2(1) → đúng A·v₁ = 2v₁!',
                pitfallToAvoid: 'Bạn chọn (1, -1) thay cho (-1, 1) cũng đúng hoàn toàn vì cùng phương.'
              }
            },
            {
              stepIndex: 6,
              title: 'Thay λ₂ = 5 vào hệ (A − 5I)v = 0 để giải không gian riêng E₅',
              actionTag: 'Giải hệ với λ₂ = 5',
              latex: tex`\lambda_2 = 5: \quad \begin{pmatrix} \hlT{4 - 5} & 2 \\ 1 & \hlT{3 - 5} \end{pmatrix} \begin{pmatrix} x_1 \\ x_2 \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix} \iff \begin{cases} \hlC{-x_1 + 2x_2 = 0} \\ \hlR{x_1 - 2x_2 = 0} \end{cases} \iff x_1 = \hlR{2x_2}`,
              transitionLabel: 'Thay λ = 5 vào ma trận A − λI',
              explanation: tex`Với $\lambda_2 = 5$, ma trận $A - 5I = \begin{pmatrix} -1 & 2 \\ 1 & -2 \end{pmatrix}$ tiếp tục có hai dòng đối dấu (tỉ lệ $-1$), rút gọn còn $x_1 - 2x_2 = 0 \iff x_1 = 2x_2$.`,
              narrationText: 'Bước 6: Thay trị riêng thứ hai lambda 2 bằng 5 vào hệ A trừ 5I nhân v bằng 0: hai dòng đối dấu nhau, rút gọn còn x1 trừ 2 x2 bằng 0, tức x1 bằng 2 x2.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch7-characteristic-poly-eigen',
                  role: 'primary',
                  whyUsed: 'Giải hệ thuần nhất (A - 5I)v = 0 tìm không gian riêng E₅.',
                  mappings: [
                    { symbolLatex: tex`A - 5I`, expressionLatex: tex`\begin{pmatrix} -1 & 2 \\ 1 & -2 \end{pmatrix}` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Hai dòng (-1, 2) và (1, -2) đối nhau khít.',
                whyThisStep: 'Lại một lần nữa tính tỉ lệ của hai dòng xác nhận λ₂ = 5 đúng 100%.',
                pitfallToAvoid: 'Chú ý 4 - 5 = -1 và 3 - 5 = -2 mang dấu âm.'
              }
            },
            {
              stepIndex: 7,
              title: 'Kết luận cơ sở của không gian riêng E₅ và kiểm tra A·v₂ = 5v₂',
              actionTag: 'Chốt cơ sở E₅',
              latex: tex`v = (2s, s) = s\hlR{(2, 1)} \;\; (s \in \mathbb{R}) \implies \text{Cơ sở của } E_5 \text{ là } \{v_2 = \hlR{(2, 1)}\}`,
              transitionLabel: 'Đặt ẩn tự do x₂ = s',
              explanation: tex`Đặt $x_2 = s$, ta được cơ sở của $E_5$ là $\{v_2 = (2, 1)\}$. Kiểm tra trực tiếp: $A v_2 = \begin{pmatrix} 4 & 2 \\ 1 & 3 \end{pmatrix} \begin{pmatrix} 2 \\ 1 \end{pmatrix} = \begin{pmatrix} 10 \\ 5 \end{pmatrix} = 5 \begin{pmatrix} 2 \\ 1 \end{pmatrix} = 5 v_2$, chuẩn không cần chỉnh!`,
              narrationText: 'Bước 7: Đặt x2 bằng s, ta tìm được cơ sở của không gian riêng E5 gồm một vector v2 là 2, 1. Nhân thử A với v2 ra 10, 5 đúng bằng 5 lần v2.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch7-characteristic-poly-eigen',
                  role: 'primary',
                  whyUsed: 'Trích xuất cơ sở của E₅ và kiểm chứng ngược bằng đẳng thức định nghĩa Av₂ = 5v₂.',
                  mappings: [
                    { symbolLatex: tex`E_5`, expressionLatex: tex`\operatorname{span}\{(2, 1)\}` },
                    { symbolLatex: tex`A v_2 = \lambda_2 v_2`, expressionLatex: tex`(10, 5)^T = 5(2, 1)^T` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Quan hệ x₁ = 2x₂.',
                whyThisStep: 'Chọn x₂ = 1 suy ra x₁ = 2 cho vector (2, 1) không dính phân số.',
                pitfallToAvoid: 'Cẩn thận đừng đảo ngược thành (1, 2) (vì x₁ = 2x₂ chứ không phải x₂ = 2x₁)!'
              }
            }
          ]
        },
        {
          id: 'tcc1-ch7-ex-eigen-3x3-mult-2',
          difficulty: 'trung-binh',
          title: 'Tìm trị riêng bội và cơ sở không gian riêng 2 chiều của ma trận cấp 3×3',
          problemStatement: tex`Cho ma trận cấp 3: $A = \begin{pmatrix} 3 & 1 & -1 \\ 1 & 3 & -1 \\ 1 & 1 & 1 \end{pmatrix}$. Hãy tìm các trị riêng (kèm bội đại số) và tìm cơ sở, số chiều (bội hình học) của từng không gian riêng.`,
          problemLatex: tex`A = \begin{pmatrix} 3 & 1 & -1 \\ 1 & 3 & -1 \\ 1 & 1 & 1 \end{pmatrix} \implies \lambda_i, \; m_a(\lambda_i), \; m_g(\lambda_i), \; \text{Cơ sở } E_{\lambda_i} = ?`,
          goalSummary: 'Dùng phép biến đổi sơ cấp dòng d₁ ← d₁ − d₂ trên det(A − λI) để đặt nhân tử chung (2 − λ) không cần bung bậc 3, sau đó giải hệ tìm cơ sở không gian riêng (đặc biệt trường hợp không gian riêng có số chiều bằng 2).',
          finalAnswerLatex: tex`\lambda_1 = 2 \; (m_a = m_g = 2), \; E_2 = \operatorname{span}\{(-1, 1, 0), (1, 0, 1)\}; \qquad \lambda_2 = 3 \; (m_a = m_g = 1), \; E_3 = \operatorname{span}\{(1, 1, 1)\}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Thiết lập định thức đặc trưng det(A − λI) cấp 3',
              actionTag: 'Lập det(A − λI)',
              latex: tex`P(\lambda) = \det(A - \lambda I) = \begin{vmatrix} \hlA{3 - \lambda} & \hlA{1} & \hlA{-1} \\ \hlT{1} & \hlT{3 - \lambda} & \hlT{-1} \\ 1 & 1 & 1 - \lambda \end{vmatrix}`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Trừ $\lambda$ dọc đường chéo chính. Quan sát tinh tế dòng 1 và dòng 2 có cột cuối cùng đều là $-1$ và hai cột đầu đối xứng $(3 - \lambda, 1)$ với $(1, 3 - \lambda)$!`,
              narrationText: 'Bước 1: Lập định thức A trừ lambda I cấp 3. Quan sát thấy dòng 1 và dòng 2 có phần tử cuối cùng đều bằng âm 1, rất thuận lợi để trừ hai dòng cho nhau tạo nhân tử chung.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch7-characteristic-poly-eigen',
                  role: 'primary',
                  whyUsed: 'Lập định thức đặc trưng P(λ) = det(A - λI).',
                  mappings: [
                    { symbolLatex: tex`\operatorname{tr}(A)`, expressionLatex: tex`3 + 3 + 1 = 7`, note: 'Ghi nhớ tổng trị riêng phải bằng 7' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Hai dòng của định thức có các phần tử giống nhau hoặc đối xứng.',
                whyThisStep: 'Lấy dòng 1 trừ dòng 2 sẽ tạo ra số 0 ở góc phải và xuất hiện ngay nhân tử chung (2 - λ)!',
                pitfallToAvoid: 'Đừng bao giờ lao vào quy tắc Sarrus nhân bung 6 tích bậc 3 ngay khi chưa nhìn xem trừ hai dòng có ra số 0 không!'
              }
            },
            {
              stepIndex: 2,
              title: 'Lấy dòng 1 trừ dòng 2 để làm xuất hiện nhân tử chung (2 − λ)',
              actionTag: 'Biến đổi dòng d₁ ← d₁ − d₂',
              latex: tex`P(\lambda) = \begin{vmatrix} \hlR{2 - \lambda} & \hlR{\lambda - 2} & \hlR{0} \\ 1 & 3 - \lambda & -1 \\ 1 & 1 & 1 - \lambda \end{vmatrix} = \hlA{(2 - \lambda)} \begin{vmatrix} \hlR{1} & \hlR{-1} & \hlR{0} \\ 1 & 3 - \lambda & -1 \\ 1 & 1 & 1 - \lambda \end{vmatrix}`,
              transitionLabel: 'Trừ dòng 2 khỏi dòng 1 và rút (2 − λ) ra ngoài',
              explanation: tex`Dòng 1 mới là $((3 - \lambda) - 1, \; 1 - (3 - \lambda), \; -1 - (-1)) = (2 - \lambda, \; -(2 - \lambda), \; 0)$. Đặt nhân tử chung $(2 - \lambda)$ của dòng 1 ra ngoài dấu định thức, dòng 1 chỉ còn $(1, -1, 0)$ siêu gọn!`,
              narrationText: 'Bước 2: Lấy dòng 1 trừ dòng 2 được 2 trừ lambda, lambda trừ 2 và 0. Đặt nhân tử chung 2 trừ lambda ra ngoài định thức, dòng 1 chỉ còn 1, âm 1, 0.',
              durationMs: 5000,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Viết λ - 2 = -(2 - λ) để đặt nhân tử chung (2 - λ) ra khỏi dòng 1.',
                  mappings: [
                    { symbolLatex: tex`\lambda - 2`, expressionLatex: tex`-1 \cdot (2 - \lambda)` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Cặp đối nhau (2 - λ) và (λ - 2) kèm số 0 trên cùng một dòng.',
                whyThisStep: 'Rút được 1 nhân tử bậc nhất (2 - λ) biến bài toán bậc 3 thành bài toán bậc 2 sơ cấp!',
                pitfallToAvoid: 'Chú ý λ - 2 chia cho (2 - λ) còn lại -1 (dấu âm!), không phải +1!'
              }
            },
            {
              stepIndex: 3,
              title: 'Cộng cột 1 vào cột 2 rồi khai triển Laplace theo dòng 1',
              actionTag: 'Cộng cột c₂ ← c₂ + c₁ & khai triển',
              latex: tex`P(\lambda) = (2 - \lambda) \begin{vmatrix} 1 & \hlR{0} & 0 \\ 1 & \hlR{4 - \lambda} & -1 \\ 1 & \hlR{2} & 1 - \lambda \end{vmatrix} = (2 - \lambda) \cdot 1 \cdot \begin{vmatrix} 4 - \lambda & -1 \\ 2 & 1 - \lambda \end{vmatrix}`,
              transitionLabel: 'Lấy cột 2 cộng cột 1 tạo hai số 0 ở dòng 1',
              explanation: tex`Lấy cột 2 cộng cột 1 để triệt tiêu nốt số $-1$ trên dòng 1 thành $(1, 0, 0)$. Khai triển định thức theo dòng 1 chỉ còn duy nhất định thức con cấp 2 ở góc dưới phải!`,
              narrationText: 'Bước 3: Cộng cột 1 vào cột 2 để dòng 1 trở thành 1, 0, 0, sau đó khai triển định thức theo dòng 1 để hạ xuống định thức cấp 2.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch7-characteristic-poly-eigen',
                  role: 'primary',
                  whyUsed: 'Thu gọn định thức đặc trưng cấp 3 về định thức cấp 2.',
                  mappings: [
                    { symbolLatex: tex`c_2 + c_1`, expressionLatex: tex`(-1+1, \; 3-\lambda+1, \; 1+1)^T = (0, \; 4-\lambda, \; 2)^T` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Dòng 1 đang là (1, -1, 0).',
                whyThisStep: 'Cộng cột 1 vào cột 2 biến dòng 1 thành (1, 0, 0), chỉ cần tính 1 định thức cấp 2 thay vì 2 cái!',
                pitfallToAvoid: 'Khi cộng cột 1 vào cột 2, nhớ cộng cho CẢ 3 PHẦN TỬ của cột 2: -1+1=0, (3-λ)+1=4-λ, 1+1=2.'
              }
            },
            {
              stepIndex: 4,
              title: 'Tính định thức cấp 2 còn lại, giải P(λ) = 0 và xác định bội đại số',
              actionTag: 'Giải trị riêng & bội đại số',
              latex: tex`P(\lambda) = (2 - \lambda)\big[(4 - \lambda)(1 - \lambda) - (-2)\big] = (2 - \lambda)(\hlT{\lambda^2 - 5\lambda + 6}) = \hlR{(2 - \lambda)(\lambda - 2)(\lambda - 3)} = 0`,
              transitionLabel: 'Phân tích tam thức bậc hai λ² − 5λ + 6',
              explanation: tex`Trong ngoặc vuông: $(4 - 5\lambda + \lambda^2) + 2 = \lambda^2 - 5\lambda + 6 = (\lambda - 2)(\lambda - 3)$. Vậy $P(\lambda) = -(\lambda - 2)^2 (\lambda - 3) = 0$ cho **trị riêng kép** $\lambda_1 = 2$ (bội đại số $m_a(2) = 2$) và **trị riêng đơn** $\lambda_2 = 3$ (bội đại số $m_a(3) = 1$). Kiểm tra vết: $2 + 2 + 3 = 7 = 3 + 3 + 1 = \operatorname{tr}(A)$, khớp $100\%$!`,
              narrationText: 'Bước 4: Khai triển định thức cấp 2 được lambda bình trừ 5 lambda cộng 6, tách tiếp thành lambda trừ 2 nhân lambda trừ 3. Vậy ma trận có trị riêng kép lambda 1 bằng 2 với bội đại số bằng 2, và trị riêng đơn lambda 2 bằng 3 với bội đại số bằng 1.',
              durationMs: 5200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch7-characteristic-poly-eigen',
                  role: 'primary',
                  whyUsed: 'Xác định nghiệm và bội đại số từ dạng nhân tử của P(λ), kiểm tra bằng tr(A) = 7.',
                  mappings: [
                    { symbolLatex: tex`\lambda_1 = 2`, expressionLatex: tex`m_a(2) = 2` },
                    { symbolLatex: tex`\lambda_2 = 3`, expressionLatex: tex`m_a(3) = 1` }
                  ]
                },
                {
                  formulaId: 'pre-eq-quadratic-viet',
                  role: 'prerequisite',
                  whyUsed: 'Phân tích λ² - 5λ + 6 = (λ - 2)(λ - 3).',
                  mappings: [
                    { symbolLatex: tex`\lambda^2 - 5\lambda + 6`, expressionLatex: tex`(\lambda - 2)(\lambda - 3)` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Xuất hiện hai thừa số (2 - λ) và (λ - 2) cùng có nghiệm λ = 2!',
                whyThisStep: 'Gom hai nhân tử nghiệm 2 lại để thấy rõ λ₁ = 2 là nghiệm BỘI 2 (m_a = 2).',
                pitfallToAvoid: 'Khi kiểm tra vết tr(A) = 7, nghiệm bội 2 phải được cộng HAI LẦN: 2 + 2 + 3 = 7 (chứ không phải 2 + 3 = 5)!'
              }
            },
            {
              stepIndex: 5,
              title: 'Giải hệ (A − 2I)v = 0 cho trị riêng kép λ₁ = 2',
              actionTag: 'Giải hệ ứng với λ₁ = 2',
              latex: tex`\lambda_1 = 2: \quad (A - 2I)v = 0 \iff \begin{pmatrix} 1 & 1 & -1 \\ 1 & 1 & -1 \\ 1 & 1 & -1 \end{pmatrix} \begin{pmatrix} x_1 \\ x_2 \\ x_3 \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \\ 0 \end{pmatrix} \iff \hlR{x_1 + x_2 - x_3 = 0}`,
              transitionLabel: 'Thay λ = 2 vào A − λI',
              explanation: tex`Cả 3 dòng của $A - 2I$ đều giống hệt nhau là $(1, 1, -1)$, nên hạng $\operatorname{rank}(A - 2I) = 1$! Hệ 3 ẩn rút gọn chỉ còn ĐÚNG 1 phương trình $x_1 + x_2 - x_3 = 0$, tức có $3 - 1 = 2$ ẩn tự do!`,
              narrationText: 'Bước 5: Thay lambda 1 bằng 2 vào hệ, cả ba dòng đều giống hệt nhau là 1, 1, âm 1 nên hệ rút gọn chỉ còn một phương trình duy nhất x1 cộng x2 trừ x3 bằng 0 với hai ẩn tự do.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch7-characteristic-poly-eigen',
                  role: 'primary',
                  whyUsed: 'Xác định không gian nghiệm E₂ = Ker(A - 2I) và bội hình học m_g(2) = 3 - 1 = 2.',
                  mappings: [
                    { symbolLatex: tex`m_g(2) = n - \operatorname{rank}(A - 2I)`, expressionLatex: tex`3 - 1 = 2` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Hệ 3 ẩn chỉ còn 1 phương trình x₁ + x₂ - x₃ = 0.',
                whyThisStep: 'Có 2 ẩn tự do (x₂, x₃) nên không gian riêng E₂ có số chiều bằng 2 (cơ sở phải có 2 vector độc lập tuyến tính!).',
                pitfallToAvoid: 'Lỗi kinh điển là chỉ viết ra 1 vector cho E₂ trong khi có tới 2 ẩn tự do!'
              }
            },
            {
              stepIndex: 6,
              title: 'Tách 2 tham số tự do tìm cơ sở 2 vector của không gian riêng E₂',
              actionTag: 'Tìm cơ sở E₂ (m_g = 2)',
              latex: tex`x_1 = -x_2 + x_3 \implies v = (-a + b, \; a, \; b) = a\hlR{(-1, 1, 0)} + b\hlR{(1, 0, 1)} \implies \text{Cơ sở } E_2: \{\hlR{(-1, 1, 0), (1, 0, 1)}\}`,
              transitionLabel: 'Đặt x₂ = a, x₃ = b và tách theo hai tham số',
              explanation: tex`Rút $x_1 = -x_2 + x_3$, đặt $x_2 = a$ và $x_3 = b$. Cho $(a, b) = (1, 0)$ được $u_1 = (-1, 1, 0)$; cho $(a, b) = (0, 1)$ được $u_2 = (1, 0, 1)$. Vậy $\dim E_2 = m_g(2) = 2$.`,
              narrationText: 'Bước 6: Rút x1 bằng âm x2 cộng x3, đặt hai ẩn tự do x2 bằng a và x3 bằng b rồi tách riêng theo a và b, ta thu được cơ sở của E2 gồm hai vector độc lập tuyến tính là âm 1, 1, 0 và 1, 0, 1.',
              durationMs: 5000,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch7-characteristic-poly-eigen',
                  role: 'primary',
                  whyUsed: 'Xây dựng hệ nghiệm cơ bản gồm 2 vector độc lập tuyến tính cho không gian riêng E₂.',
                  mappings: [
                    { symbolLatex: tex`u_1`, expressionLatex: tex`(-1, 1, 0)` },
                    { symbolLatex: tex`u_2`, expressionLatex: tex`(1, 0, 1)` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Hai tham số độc lập a và b trong nghiệm tổng quát.',
                whyThisStep: 'Gán lần lượt (a=1, b=0) và (a=0, b=1) là quy tắc chuẩn đảm bảo 2 vector thu được chắc chắn độc lập tuyến tính (nhìn vào 2 tọa độ cuối (1, 0) và (0, 1))!',
                pitfallToAvoid: 'Đừng gán (a=1, b=1) rồi (a=2, b=2) vì sẽ ra 2 vector cùng phương!'
              }
            },
            {
              stepIndex: 7,
              title: 'Giải hệ (A − 3I)v = 0 tìm cơ sở của không gian riêng E₃',
              actionTag: 'Tìm cơ sở E₃ (m_g = 1)',
              latex: tex`\lambda_2 = 3: \; \begin{pmatrix} 0 & 1 & -1 \\ 1 & 0 & -1 \\ 1 & 1 & -2 \end{pmatrix} \begin{pmatrix} x_1 \\ x_2 \\ x_3 \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \\ 0 \end{pmatrix} \iff \begin{cases} x_2 = x_3 \\ x_1 = x_3 \end{cases} \implies \text{Cơ sở } E_3: \{\hlR{(1, 1, 1)}\}`,
              transitionLabel: 'Thay λ = 3 vào A − λI và rút theo x₃',
              explanation: tex`Dòng 1 cho $x_2 - x_3 = 0 \Rightarrow x_2 = x_3$; dòng 2 cho $x_1 - x_3 = 0 \Rightarrow x_1 = x_3$; dòng 3 là $x_1 + x_2 - 2x_3 = 0$ tự thỏa mãn. Đặt $x_3 = c$ được cơ sở của $E_3$ là $\{(1, 1, 1)\}$ với bội hình học $m_g(3) = 1$.`,
              narrationText: 'Bước 7: Thay lambda 2 bằng 3 vào hệ: dòng một cho x2 bằng x3, dòng hai cho x1 bằng x3. Đặt x3 bằng 1 ta thu được cơ sở của không gian riêng E3 gồm một vector là 1, 1, 1 với số chiều bằng 1.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch7-characteristic-poly-eigen',
                  role: 'primary',
                  whyUsed: 'Giải hệ (A - 3I)v = 0 tìm cơ sở không gian riêng E₃.',
                  mappings: [
                    { symbolLatex: tex`E_3`, expressionLatex: tex`\operatorname{span}\{(1, 1, 1)\}` },
                    { symbolLatex: tex`m_g(3)`, expressionLatex: tex`1` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Ma trận gốc A có tổng mỗi dòng đều bằng 3 (3+1-1=3, 1+3-1=3, 1+1+1=3)!',
                whyThisStep: 'Mẹo phòng thi thần sầu: Hễ ma trận có tổng các phần tử trên MỖI DÒNG đều bằng hằng số k, thì chắc chắn λ = k là một trị riêng và v = (1, 1, ..., 1) chính là vector riêng của nó!',
                pitfallToAvoid: 'Kiểm tra A·(1, 1, 1)ᵀ = (3, 3, 3)ᵀ = 3(1, 1, 1)ᵀ đúng ngay lập tức!'
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc1-ch7-q-eigen-1',
          question: tex`Cho ma trận tam giác trên $A = \begin{pmatrix} -2 & 5 & 9 \\ 0 & 4 & -7 \\ 0 & 0 & 3 \end{pmatrix}$. Tập hợp tất cả các trị riêng của ma trận $A$ là tập nào sau đây?`,
          options: [
            tex`\{-2, 4, 3\}`,
            tex`\{2, -4, -3\}`,
            tex`\{0, 5, -7\}`,
            tex`\{-24, 5\}`
          ],
          correctIndex: 0,
          explanation: tex`Với ma trận tam giác (trên hoặc dưới), $\det(A - \lambda I) = (-2 - \lambda)(4 - \lambda)(3 - \lambda) = 0$, nên các trị riêng chính là các phần tử trên đường chéo chính: $\{-2, 4, 3\}$. Đáp án $\{2, -4, -3\}$ là bẫy quên đảo dấu khi giải $a_{ii} - \lambda = 0 \implies \lambda = a_{ii}$!`
        },
        {
          id: 'tcc1-ch7-q-eigen-2',
          question: tex`Cho ma trận vuông $A$ cấp $3$ có ba trị riêng là $\lambda_1 = -1$, $\lambda_2 = 3$ và $\lambda_3 = 5$. Tổng các phần tử trên đường chéo chính $\operatorname{tr}(A)$ và định thức $\det(A)$ lần lượt bằng bao nhiêu?`,
          options: [
            tex`\operatorname{tr}(A) = -15, \quad \det(A) = 7`,
            tex`\operatorname{tr}(A) = 7, \quad \det(A) = -15`,
            tex`\operatorname{tr}(A) = 9, \quad \det(A) = 15`,
            tex`\operatorname{tr}(A) = 7, \quad \det(A) = 0`
          ],
          correctIndex: 1,
          explanation: tex`Theo hệ thức Vi-ét cho đa thức đặc trưng: $\operatorname{tr}(A) = \lambda_1 + \lambda_2 + \lambda_3 = -1 + 3 + 5 = 7$, và $\det(A) = \lambda_1 \cdot \lambda_2 \cdot \lambda_3 = (-1) \cdot 3 \cdot 5 = -15$.`
        }
      ]
    },

    // =========================================================================
    // 2. ĐIỀU KIỆN CHÉO HÓA & QUY TRÌNH CHÉO HÓA MA TRẬN A = P D P⁻¹
    // =========================================================================
    {
      id: 'tcc1-ch7-diagonalization-process',
      kind: 'main',
      courseId: 'tcc1',
      chapterId: 'tcc1-ch7-eigen-diagonalization',
      order: 2,
      title: 'Điều kiện Chéo hóa và Quy trình Chéo hóa ma trận A = P D P⁻¹',
      shortTitle: 'Chéo hóa ma trận A = P D P⁻¹',
      level: 'trung-binh',
      universityTopic: 'Đại số tuyến tính — Chéo hóa ma trận & Cơ sở vector riêng',
      formulaLatex: tex`P^{-1} A P = D = \operatorname{diag}(\lambda_1, \dots, \lambda_n) \iff A = P D P^{-1}, \qquad P = \big[\, v_1 \;\big|\; v_2 \;\big|\; \dots \;\big|\; v_n \,\big]`,
      conditionsLatex: tex`A \in M_n(\mathbb{R}) \text{ chéo hóa được trên } \mathbb{R} \iff \begin{cases} P(\lambda) \text{ có đủ } n \text{ nghiệm thực (tính cả bội)} \\ m_g(\lambda_i) = \dim E_{\lambda_i} = m_a(\lambda_i), \;\; \forall \lambda_i \end{cases}`,
      plainLanguage: tex`Chéo hóa ma trận chính là đỉnh cao của bài toán đổi cơ sở ở Chương 6: thay vì dùng trục tọa độ thông thường làm ma trận $A$ chi chít số ở mọi ô, ta xoay hệ trục về đúng $n$ "trục xương sống" là các vector riêng độc lập tuyến tính $\{v_1, \dots, v_n\}$! Trong hệ trục lý tưởng này, ma trận biến đổi co gọn thành ma trận đường chéo siêu sạch $D$ chỉ chứa các trị riêng $\lambda_1, \dots, \lambda_n$ trên đường chéo chính, còn mọi ô bên ngoài đều bằng $0$!`,
      miniExampleLatex: tex`A \in M_3(\mathbb{R}) \text{ có } 3 \text{ trị riêng thực phân biệt } \lambda_1 \neq \lambda_2 \neq \lambda_3 \implies A \text{ CHẮC CHẮN chéo hóa được!}`,
      miniExampleNote: tex`Khi $n$ trị riêng thực đôi một khác nhau, mỗi trị riêng có $1 \le m_g \le m_a = 1 \implies m_g = 1$, tự động đủ $n$ vector riêng độc lập!`,
      variants: [
        {
          title: 'Điều kiện đủ siêu nhanh: n trị riêng thực đôi một phân biệt',
          latex: tex`A \in M_n(\mathbb{R}) \text{ có } n \text{ trị riêng thực phân biệt } \lambda_1, \dots, \lambda_n \implies A \text{ luôn chéo hóa được trên } \mathbb{R}`,
          note: tex`Lưu ý đây chỉ là điều kiện ĐỦ chứ không phải điều kiện cần (ma trận đơn vị $I$ có trị riêng bội $\lambda = 1$ nhưng vẫn đã là ma trận chéo sẵn!).`
        },
        {
          title: 'Dấu hiệu kết luận ma trận KHÔNG chéo hóa được trên R',
          latex: tex`\text{(1) } P(\lambda) \text{ có nghiệm phức } (\Delta < 0) \quad \text{hoặc} \quad \text{(2) Tồn tại } \lambda_0 \text{ có } \dim E_{\lambda_0} < m_a(\lambda_0)`,
          note: tex`Chỉ cần MỘT trị riêng bội $k \ge 2$ bị thiếu hụt số chiều không gian riêng ($\dim E_{\lambda_0} < k$) là ma trận KHÔNG chéo hóa được ngay!`
        },
        {
          title: 'Quy tắc tương ứng vị trí Cột của P và Đường chéo của D',
          latex: tex`P = \big[\, v_1 \mid v_2 \mid \dots \mid v_n \,\big] \implies D = \operatorname{diag}(\lambda_1, \lambda_2, \dots, \lambda_n) \;\text{ với }\; A v_j = \lambda_j v_j`,
          note: tex`Bạn có thể đổi thứ tự các trị riêng trên đường chéo của $D$ tùy ý, MIỄN LÀ cột thứ $j$ của $P$ phải đúng là vector riêng của phần tử chéo thứ $j$ của $D$!`
        }
      ],
      patternRecognition: [
        tex`Đề bài hỏi "Ma trận $A$ có chéo hóa được không? Nếu có hãy tìm ma trận khả nghịch $P$ và ma trận chéo $D$ sao cho $P^{-1} A P = D$".`,
        tex`Đề bài cho ma trận $A$ chứa tham số $m$ và yêu cầu biện luận $m$ để $A$ chéo hóa được.`,
        tex`Đề bài yêu cầu tìm một cơ sở của $\mathbb{R}^n$ để trong cơ sở đó toán tử tuyến tính $f$ có ma trận dạng đường chéo.`
      ],
      patternKeywords: [
        'cheo hoa ma tran',
        'dieu kien cheo hoa',
        'boi dai so bang boi hinh hoc',
        'P^-1 A P = D',
        'A = P D P^-1',
        'khong cheo hoa duoc'
      ],
      examTips: [
        tex`Muốn thử lại kết quả chéo hóa trong 10 giây mà KHÔNG CẦN tính $P^{-1}$: thay vì kiểm tra $P^{-1} A P = D$, hãy nhân hai vế với $P$ bên trái để kiểm tra đẳng thức tương đương cực dễ **$A P = P D$**!`,
        tex`Khi biện luận tham số $m$ để ma trận cấp 3 chéo hóa được: bước 1 tìm $P(\lambda)$; với những giá trị $m$ làm $3$ nghiệm thực phân biệt thì KẾT LUẬN NGAY chéo hóa được; chỉ tại các giá trị $m$ làm xuất hiện nghiệm kép/bội ba mới phải thay $m$ vào tính $\operatorname{rank}(A - \lambda_0 I)$ xem có bằng $n - m_a(\lambda_0)$ không!`
      ],
      classicMistakes: [
        tex`Xếp lệch thứ tự giữa $P$ và $D$: ví dụ đặt cột 1 của $P$ là vector riêng của $\lambda = 2$, nhưng ở ô $(1, 1)$ của $D$ lại ghi $\lambda = 5$ — làm đẳng thức $P^{-1} A P = D$ sai ngay lập tức!`,
        tex`Thấy ma trận có trị riêng kép (ví dụ $\lambda_1 = \lambda_2 = 2, \lambda_3 = 5$) liền vội vàng kết luận "không chéo hóa được vì không có 3 trị riêng phân biệt"! Sai lầm lớn: nếu $\dim E_2 = 2 = m_a(2)$ thì nó VẪN chéo hóa được bình thường!`,
        tex`Viết ngược chiều đẳng thức giữa $P^{-1} A P = D$ và $A = P D P^{-1}$: hãy đọc kỹ đề xem đề hỏi "$P^{-1} A P = D$" hay "$P A P^{-1} = D$" để đặt $P$ cho đúng vai trò!`
      ],
      prerequisiteIds: [
        'pre-eq-quadratic-viet',
        'pre-arith-sign-mul',
        'tcc1-ch6-change-of-basis-similarity',
        'tcc1-ch7-characteristic-poly-eigen'
      ],
      relatedFormulaIds: [
        'tcc1-ch7-characteristic-poly-eigen',
        'tcc1-ch7-orthogonal-diagonalization',
        'tcc1-ch7-matrix-power-via-diag'
      ],
      workedExamples: [
        {
          id: 'tcc1-ch7-ex-diag-full-1',
          difficulty: 'trung-binh',
          title: 'Quy trình chéo hóa trọn vẹn tìm P, D, P⁻¹ và kiểm chứng A = P D P⁻¹',
          problemStatement: tex`Xét xem ma trận $A = \begin{pmatrix} 1 & 2 \\ 4 & 3 \end{pmatrix}$ có chéo hóa được trên $\mathbb{R}$ không. Nếu có, hãy tìm ma trận khả nghịch $P$, ma trận nghịch đảo $P^{-1}$ và ma trận đường chéo $D$ sao cho $P^{-1} A P = D$ (tức $A = P D P^{-1}$).`,
          problemLatex: tex`A = \begin{pmatrix} 1 & 2 \\ 4 & 3 \end{pmatrix} \implies \text{Tìm } P, \; D, \; P^{-1} \text{ sao cho } P^{-1} A P = D`,
          goalSummary: 'Giải phương trình đặc trưng tìm 2 trị riêng thực phân biệt, tìm 2 vector riêng cơ sở, dựng tương ứng theo cột vào P và đường chéo vào D, kiểm tra AP = PD và tính P⁻¹.',
          finalAnswerLatex: tex`P = \begin{pmatrix} 1 & 1 \\ -1 & 2 \end{pmatrix}, \quad D = \begin{pmatrix} -1 & 0 \\ 0 & 5 \end{pmatrix}, \quad P^{-1} = \frac{1}{3}\begin{pmatrix} 2 & -1 \\ 1 & 1 \end{pmatrix}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Lập và giải phương trình đặc trưng của A tìm các trị riêng',
              actionTag: 'Giải P(λ) = 0',
              latex: tex`P(\lambda) = \begin{vmatrix} 1 - \lambda & 2 \\ 4 & 3 - \lambda \end{vmatrix} = (1 - \lambda)(3 - \lambda) - 8 = \hlT{\lambda^2 - 4\lambda - 5} = (\lambda + 1)(\lambda - 5) = 0 \iff \begin{bmatrix} \lambda_1 = \hlR{-1} \\ \lambda_2 = \hlR{5} \end{bmatrix}`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Ta có $\operatorname{tr}(A) = 1 + 3 = 4$, $\det(A) = 3 - 8 = -5 \implies P(\lambda) = \lambda^2 - 4\lambda - 5 = 0$. Phương trình có dạng $a - b + c = 1 - (-4) + (-5) = 0$ nên có hai nghiệm $\lambda_1 = -1$ và $\lambda_2 = 5$.`,
              narrationText: 'Bước 1: Lập phương trình đặc trưng của A được lambda bình trừ 4 lambda trừ 5 bằng 0, giải ra hai trị riêng thực phân biệt là lambda 1 bằng âm 1 và lambda 2 bằng 5.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch7-characteristic-poly-eigen',
                  role: 'prerequisite',
                  whyUsed: 'Tính đa thức đặc trưng cấp 2 và giải tìm hai trị riêng.',
                  mappings: [
                    { symbolLatex: tex`\lambda_1`, expressionLatex: tex`-1` },
                    { symbolLatex: tex`\lambda_2`, expressionLatex: tex`5` }
                  ]
                },
                {
                  formulaId: 'pre-eq-quadratic-viet',
                  role: 'prerequisite',
                  whyUsed: 'Nhẩm nghiệm a - b + c = 0 cho λ₁ = -1 và λ₂ = -c/a = 5.',
                  mappings: [
                    { symbolLatex: tex`a - b + c`, expressionLatex: tex`1 - (-4) - 5 = 0` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Ma trận vuông cấp 2 có hai nghiệm đặc trưng thực khác nhau.',
                whyThisStep: 'Kiểm tra Vi-ét: -1 + 5 = 4 = tr(A) và (-1)·5 = -5 = det(A), đúng tuyệt đối!',
                pitfallToAvoid: 'Nhớ trừ tích chéo phụ 4·2 = 8: 3 - 8 = -5 (mang dấu âm).'
              }
            },
            {
              stepIndex: 2,
              title: 'Khẳng định ma trận A chéo hóa được trên R',
              actionTag: 'Kết luận chéo hóa được',
              latex: tex`\lambda_1 = -1 \neq \lambda_2 = 5 \; (\text{đều thuộc } \mathbb{R}) \implies A \text{ có } 2 = n \text{ trị riêng thực phân biệt} \implies \hlR{A \text{ chéo hóa được}}`,
              transitionLabel: 'Áp dụng điều kiện đủ trị riêng phân biệt',
              explanation: tex`Vì ma trận $A$ cấp $2$ có đủ $2$ trị riêng thực đôi một phân biệt nên các vector riêng tương ứng chắc chắn độc lập tuyến tính, suy ra $A$ chéo hóa được trên $\mathbb{R}$.`,
              narrationText: 'Bước 2: Vì ma trận A cấp 2 có đủ 2 trị riêng thực phân biệt nên ta khẳng định ngay A chéo hóa được trên R.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch7-diagonalization-process',
                  role: 'primary',
                  whyUsed: 'Áp dụng điều kiện đủ: ma trận cấp n có n trị riêng thực phân biệt thì chéo hóa được.',
                  mappings: [
                    { symbolLatex: tex`n`, expressionLatex: tex`2` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Đề có câu hỏi "Xét xem A có chéo hóa được không".',
                whyThisStep: 'Ghi rõ câu khẳng định lý thuyết này ăn trọn điểm lập luận trước khi bắt tay tính P và D.',
                pitfallToAvoid: 'Nếu nghiệm ra số phức (Δ < 0) thì kết luận KHÔNG chéo hóa được trên R và dừng bài ngay!'
              }
            },
            {
              stepIndex: 3,
              title: 'Tìm vector riêng cơ sở v₁ ứng với trị riêng λ₁ = −1',
              actionTag: 'Tìm v₁ cho λ₁ = −1',
              latex: tex`\lambda_1 = -1: \quad (A + I)v = 0 \iff \begin{pmatrix} \hlT{1 - (-1)} & 2 \\ 4 & \hlT{3 - (-1)} \end{pmatrix} \begin{pmatrix} x_1 \\ x_2 \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix} \iff 2x_1 + 2x_2 = 0 \implies v_1 = \hlR{\begin{pmatrix} 1 \\ -1 \end{pmatrix}}`,
              transitionLabel: 'Giải hệ (A − (−1)I)v = 0',
              explanation: tex`Chú ý dấu trừ chồng dấu trừ: $A - (-1)I = A + I = \begin{pmatrix} 2 & 2 \\ 4 & 4 \end{pmatrix}$, rút gọn còn $x_1 + x_2 = 0 \iff x_2 = -x_1$. Chọn $x_1 = 1$ được $v_1 = (1, -1)^T$.`,
              narrationText: 'Bước 3: Với lambda 1 bằng âm 1, giải hệ A cộng I nhân v bằng 0 được x1 cộng x2 bằng 0. Chọn x1 bằng 1 suy ra x2 bằng âm 1, ta được vector riêng thứ nhất v1 là 1, âm 1.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch7-characteristic-poly-eigen',
                  role: 'prerequisite',
                  whyUsed: 'Tìm vector riêng khác 0 trong không gian riêng E_{-1}.',
                  mappings: [
                    { symbolLatex: tex`v_1 \in E_{-1}`, expressionLatex: tex`(1, -1)^T` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Trị riêng mang dấu âm λ₁ = -1.',
                whyThisStep: 'Viết rõ 1 - (-1) = 2 và 3 - (-1) = 4 để hai dòng (2, 2) và (4, 4) tỉ lệ khít.',
                pitfallToAvoid: 'Cực kỳ cẩn thận khi λ âm: A - λI trở thành A + |λ|I (cộng thêm 1 vào đường chéo chứ không phải trừ 1!).'
              }
            },
            {
              stepIndex: 4,
              title: 'Tìm vector riêng cơ sở v₂ ứng với trị riêng λ₂ = 5',
              actionTag: 'Tìm v₂ cho λ₂ = 5',
              latex: tex`\lambda_2 = 5: \quad (A - 5I)v = 0 \iff \begin{pmatrix} \hlT{1 - 5} & 2 \\ 4 & \hlT{3 - 5} \end{pmatrix} \begin{pmatrix} x_1 \\ x_2 \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix} \iff -4x_1 + 2x_2 = 0 \implies v_2 = \hlR{\begin{pmatrix} 1 \\ 2 \end{pmatrix}}`,
              transitionLabel: 'Giải hệ (A − 5I)v = 0',
              explanation: tex`Ta có $A - 5I = \begin{pmatrix} -4 & 2 \\ 4 & -2 \end{pmatrix}$, rút gọn được $2x_2 = 4x_1 \iff x_2 = 2x_1$. Chọn $x_1 = 1$ thu được $v_2 = (1, 2)^T$.`,
              narrationText: 'Bước 4: Với lambda 2 bằng 5, giải hệ A trừ 5I nhân v bằng 0 được âm 4 x1 cộng 2 x2 bằng 0, tức x2 bằng 2 x1. Chọn x1 bằng 1 ta được vector riêng thứ hai v2 là 1, 2.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch7-characteristic-poly-eigen',
                  role: 'prerequisite',
                  whyUsed: 'Tìm vector riêng khác 0 trong không gian riêng E₅.',
                  mappings: [
                    { symbolLatex: tex`v_2 \in E_5`, expressionLatex: tex`(1, 2)^T` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Phương trình -4x₁ + 2x₂ = 0.',
                whyThisStep: 'Rút x₂ = 2x₁ rồi cho x₁ = 1 giúp tọa độ của v₂ hoàn toàn nguyên dương.',
                pitfallToAvoid: 'Đừng viết ngược thành (2, 1)^T: thử lại -4(1) + 2(2) = 0 mới đúng!'
              }
            },
            {
              stepIndex: 5,
              title: 'Dựng ma trận chuyển cơ sở P và ma trận đường chéo D theo đúng thứ tự cột',
              actionTag: 'Lập cặp ma trận P và D',
              latex: tex`P = \Big[\, v_1 \;\Big|\; v_2 \,\Big] = \begin{pmatrix} \hlR{1} & \hlA{1} \\ \hlR{-1} & \hlA{2} \end{pmatrix}, \qquad D = \begin{pmatrix} \hlR{-1} & 0 \\ 0 & \hlA{5} \end{pmatrix}`,
              transitionLabel: 'Ghép cột 1 ↔ λ₁ = −1 và cột 2 ↔ λ₂ = 5',
              explanation: tex`Vì ta đặt $v_1 = (1, -1)^T$ ở **cột 1** của $P$ nên $\lambda_1 = -1$ bắt buộc nằm ở **ô $(1, 1)$** của $D$; đặt $v_2 = (1, 2)^T$ ở **cột 2** của $P$ nên $\lambda_2 = 5$ nằm ở **ô $(2, 2)$** của $D$.`,
              narrationText: 'Bước 5: Dựng v1 làm cột thứ nhất và v2 làm cột thứ hai của ma trận P; đồng thời đặt đúng thứ tự lambda 1 bằng âm 1 ở vị trí chéo thứ nhất và lambda 2 bằng 5 ở vị trí chéo thứ hai của ma trận chéo D.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch7-diagonalization-process',
                  role: 'primary',
                  whyUsed: 'Quy tắc ghép tương ứng cột vector riêng trong P với phần tử trị riêng trong D.',
                  mappings: [
                    { symbolLatex: tex`P`, expressionLatex: tex`\begin{pmatrix} 1 & 1 \\ -1 & 2 \end{pmatrix}` },
                    { symbolLatex: tex`D`, expressionLatex: tex`\begin{pmatrix} -1 & 0 \\ 0 & 5 \end{pmatrix}` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Đã có đủ cặp (λ₁, v₁) và (λ₂, v₂).',
                whyThisStep: 'Sự đồng bộ thứ tự cột 1 ↔ ô (1,1) và cột 2 ↔ ô (2,2) là chìa khóa của đẳng thức P⁻¹AP = D.',
                pitfallToAvoid: 'Nhớ xếp v₁, v₂ THEO CỘT, không xếp theo dòng!'
              }
            },
            {
              stepIndex: 6,
              title: 'Tìm ma trận nghịch đảo P⁻¹ và kiểm tra nhanh bằng đẳng thức A P = P D',
              actionTag: 'Tính P⁻¹ & kiểm chứng AP = PD',
              latex: tex`\det(P) = 2 - (-1) = 3 \implies P^{-1} = \hlR{\frac{1}{3}\begin{pmatrix} 2 & -1 \\ 1 & 1 \end{pmatrix}}; \quad A P = \begin{pmatrix} -1 & 5 \\ 1 & 10 \end{pmatrix} = P D`,
              transitionLabel: 'Tính P⁻¹ cấp 2 và nhân thử AP = PD',
              explanation: tex`Ta có $\det(P) = 1 \cdot 2 - 1 \cdot (-1) = 3 \neq 0$, đổi chỗ đường chéo chính và đổi dấu đường chéo phụ được $P^{-1} = \frac{1}{3}\begin{pmatrix} 2 & -1 \\ 1 & 1 \end{pmatrix}$. Kiểm tra $A P = \begin{pmatrix} -1 & 5 \\ 1 & 10 \end{pmatrix} = P D \iff P^{-1} A P = D$, chính xác tuyệt đối!`,
              narrationText: 'Bước 6: Định thức của P bằng 3, suy ra ma trận nghịch đảo P mũ trừ 1 bằng 1 phần 3 nhân ma trận dòng trên 2, âm 1, dòng dưới 1, 1. Kiểm tra tích A nhân P bằng đúng P nhân D, hoàn tất bài toán chéo hóa.',
              durationMs: 5000,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch7-diagonalization-process',
                  role: 'primary',
                  whyUsed: 'Hoàn tất phân tích A = P D P⁻¹ và kiểm chứng qua A P = P D.',
                  mappings: [
                    { symbolLatex: tex`P^{-1}`, expressionLatex: tex`\frac{1}{3}\begin{pmatrix} 2 & -1 \\ 1 & 1 \end{pmatrix}` },
                    { symbolLatex: tex`A P = P D`, expressionLatex: tex`\begin{pmatrix} -1 & 5 \\ 1 & 10 \end{pmatrix}` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Hoàn tất bộ ba ma trận P, D, P⁻¹.',
                whyThisStep: 'Nhân thử AP và PD không dính phân số 1/3 nên chỉ mất 5 giây mà chắc chắn đúng 100%!',
                pitfallToAvoid: 'Ở P⁻¹, đổi dấu phần tử -1 ở góc dưới trái thành +1.'
              }
            }
          ]
        },
        {
          id: 'tcc1-ch7-ex-diag-param-2',
          difficulty: 'kho',
          title: 'Biện luận tham số m để ma trận cấp 3 có trị riêng bội chéo hóa được',
          problemStatement: tex`Tìm tất cả các giá trị thực của tham số $m$ để ma trận cấp 3 sau đây chéo hóa được trên $\mathbb{R}$: $A = \begin{pmatrix} 2 & 0 & 0 \\ m & 2 & 0 \\ 1 & 3 & -1 \end{pmatrix}$.`,
          problemLatex: tex`A = \begin{pmatrix} 2 & 0 & 0 \\ m & 2 & 0 \\ 1 & 3 & -1 \end{pmatrix} \implies \text{Tìm } m \in \mathbb{R} \text{ để } A \text{ chéo hóa được}`,
          goalSummary: 'Nhận diện ma trận tam giác dưới để đọc ngay trị riêng kép λ₁ = 2 (m_a = 2) và trị riêng đơn λ₂ = −1 (m_a = 1), sau đó giải điều kiện bội hình học bằng bội đại số dim E₂ = 2 ⇔ rank(A − 2I) = 1.',
          finalAnswerLatex: tex`m = 0`,
          steps: [
            {
              stepIndex: 1,
              title: 'Nhận diện ma trận tam giác dưới để đọc ngay các trị riêng và bội đại số',
              actionTag: 'Đọc trị riêng trên đường chéo',
              latex: tex`A \text{ là ma trận tam giác dưới} \implies P(\lambda) = (2 - \lambda)^2(-1 - \lambda) = 0 \implies \begin{cases} \lambda_1 = \hlR{2} & (m_a(2) = \hlA{2}) \\ \lambda_2 = \hlR{-1} & (m_a(-1) = 1) \end{cases}`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Vì mọi phần tử nằm phía trên đường chéo chính của $A$ đều bằng $0$, $A$ là ma trận tam giác dưới nên các trị riêng chính là các phần tử trên đường chéo chính (không phụ thuộc vào $m$!): $\lambda_1 = 2$ có bội đại số $m_a(2) = 2$, và $\lambda_2 = -1$ có bội đại số $m_a(-1) = 1$.`,
              narrationText: 'Bước 1: Nhận thấy A là ma trận tam giác dưới nên các trị riêng nằm ngay trên đường chéo chính: trị riêng kép lambda 1 bằng 2 có bội đại số bằng 2, và trị riêng đơn lambda 2 bằng âm 1 có bội đại số bằng 1.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch7-characteristic-poly-eigen',
                  role: 'prerequisite',
                  whyUsed: 'Tính chất trị riêng của ma trận tam giác nằm ngay trên đường chéo chính.',
                  mappings: [
                    { symbolLatex: tex`\lambda_1 = 2`, expressionLatex: tex`m_a(2) = 2` },
                    { symbolLatex: tex`\lambda_2 = -1`, expressionLatex: tex`m_a(-1) = 1` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Ba số 0 tạo thành hình tam giác ở nửa trên bên phải của ma trận A.',
                whyThisStep: 'Nhận ra ma trận tam giác giúp lấy được P(λ) trong 2 giây mà không tốn một dòng khai triển định thức!',
                pitfallToAvoid: 'Đừng thấy λ không chứa m mà tưởng A chéo hóa được với mọi m — m sẽ quyết định số chiều của không gian riêng E₂!'
              }
            },
            {
              stepIndex: 2,
              title: 'Kiểm tra tự động bội hình học của trị riêng đơn λ₂ = −1',
              actionTag: 'Xét trị riêng đơn λ₂ = −1',
              latex: tex`1 \le m_g(-1) \le m_a(-1) = 1 \implies \hlR{m_g(-1) = 1 = m_a(-1)} \quad (\forall m \in \mathbb{R})`,
              transitionLabel: 'Áp dụng bất đẳng thức 1 ≤ m_g ≤ m_a',
              explanation: tex`Với bất kỳ trị riêng đơn nào ($m_a = 1$), do bội hình học luôn bị kẹp giữa $1$ và $m_a$ nên $m_g(-1) = 1$ luôn thỏa mãn với mọi $m$, ta KHÔNG CẦN giải hệ ứng với $\lambda_2 = -1$!`,
              narrationText: 'Bước 2: Với trị riêng đơn lambda 2 bằng âm 1, vì bội hình học luôn lớn hơn hoặc bằng 1 và nhỏ hơn hoặc bằng bội đại số là 1, nên bội hình học tự động bằng 1 với mọi m, không cần giải hệ.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch7-characteristic-poly-eigen',
                  role: 'prerequisite',
                  whyUsed: 'Sử dụng bất đẳng thức kẹp 1 ≤ m_g(λ) ≤ m_a(λ).',
                  mappings: [
                    { symbolLatex: tex`m_a(-1) = 1`, expressionLatex: tex`m_g(-1) = 1` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Trị riêng có bội đại số bằng 1.',
                whyThisStep: 'Bỏ qua hoàn toàn việc tính A + I giúp tiết kiệm 3 phút quý giá trong phòng thi!',
                pitfallToAvoid: 'Nhiều bạn hì hục giải cả hệ (A + I)v = 0 theo m rất dài dòng mà không đóng góp gì cho điều kiện chéo hóa.'
              }
            },
            {
              stepIndex: 3,
              title: 'Quy điều kiện chéo hóa về hạng của ma trận (A − 2I) tại trị riêng kép λ₁ = 2',
              actionTag: 'Quy về điều kiện rank(A − 2I) = 1',
              latex: tex`A \text{ chéo hóa được} \iff m_g(2) = m_a(2) = 2 \iff 3 - \operatorname{rank}(A - 2I) = 2 \iff \hlR{\operatorname{rank}(A - 2I) = 1}`,
              transitionLabel: 'Áp dụng m_g(λ) = n − rank(A − λI)',
              explanation: tex`Số nghiệm thực đã đủ $2 + 1 = 3$, trị riêng đơn $-1$ đã thỏa mãn, nên $A$ chéo hóa được khi và chỉ khi trị riêng kép $\lambda_1 = 2$ có $\dim E_2 = m_g(2) = 2 \iff 3 - \operatorname{rank}(A - 2I) = 2 \iff \operatorname{rank}(A - 2I) = 1$.`,
              narrationText: 'Bước 3: Áp dụng tiêu chuẩn chéo hóa: A chéo hóa được khi và chỉ khi bội hình học của trị riêng kép 2 bằng 2, tương đương 3 trừ hạng của A trừ 2I bằng 2, tức hạng của A trừ 2I phải bằng 1.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch7-diagonalization-process',
                  role: 'primary',
                  whyUsed: 'Tiêu chuẩn cần và đủ để ma trận thực chéo hóa được: m_g(λ) = m_a(λ) với mọi trị riêng.',
                  mappings: [
                    { symbolLatex: tex`n - \operatorname{rank}(A - 2I)`, expressionLatex: tex`3 - \operatorname{rank}(A - 2I) = 2` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Trị riêng bội k = 2 trong ma trận cấp n = 3.',
                whyThisStep: 'Chuyển điều kiện số chiều không gian riêng thành điều kiện hạng ma trận rank = n - k = 3 - 2 = 1 cực kỳ trực quan!',
                pitfallToAvoid: 'Nhớ n = 3 là cấp của ma trận A: 3 - rank = 2 ⇔ rank = 1 (không phải rank = 2!).'
              }
            },
            {
              stepIndex: 4,
              title: 'Lập tường minh ma trận (A − 2I)',
              actionTag: 'Tính ma trận A − 2I',
              latex: tex`A - 2I = \begin{pmatrix} \hlT{2 - 2} & 0 & 0 \\ m & \hlT{2 - 2} & 0 \\ 1 & 3 & \hlT{-1 - 2} \end{pmatrix} = \begin{pmatrix} \hlC{0} & \hlC{0} & \hlC{0} \\ \hlA{m} & \hlA{0} & \hlA{0} \\ \hlR{1} & \hlR{3} & \hlR{-3} \end{pmatrix}`,
              transitionLabel: 'Trừ 2 dọc đường chéo chính của A',
              explanation: tex`Trừ $2$ vào đường chéo chính: dòng 1 thành toàn số $0$: $(0, 0, 0)$; dòng 2 thành $(m, 0, 0)$; dòng 3 thành $(1, 3, -3) \neq (0, 0, 0)$.`,
              narrationText: 'Bước 4: Trừ 2 vào đường chéo chính của A, ta thu được ma trận A trừ 2I gồm dòng 1 toàn số 0, dòng 2 là m, 0, 0 và dòng 3 là 1, 3, âm 3.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch7-characteristic-poly-eigen',
                  role: 'prerequisite',
                  whyUsed: 'Tính ma trận đặc trưng A - λ₁I tại λ₁ = 2.',
                  mappings: [
                    { symbolLatex: tex`A - 2I`, expressionLatex: tex`\begin{pmatrix} 0 & 0 & 0 \\ m & 0 & 0 \\ 1 & 3 & -3 \end{pmatrix}` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Dòng 1 đã bằng (0, 0, 0), chỉ còn dòng 2 là (m, 0, 0) và dòng 3 là (1, 3, -3).',
                whyThisStep: 'Nhìn thẳng vào 2 dòng khác không tiềm năng để ép hạng của ma trận bằng đúng 1.',
                pitfallToAvoid: 'Cẩn thận ô góc dưới phải: -1 - 2 = -3 (không phải +1).'
              }
            },
            {
              stepIndex: 5,
              title: 'Biện luận hạng của (A − 2I) bằng 1 thông qua tính tỉ lệ của hai dòng cuối',
              actionTag: 'Giải điều kiện rank = 1',
              latex: tex`\operatorname{rank}(A - 2I) = 1 \iff \text{dòng } (m, 0, 0) \text{ tỉ lệ với dòng } (1, 3, -3) \iff \hlR{m = 0}`,
              transitionLabel: 'Ép dòng 2 phụ thuộc tuyến tính vào dòng 3',
              explanation: tex`Dòng 3 là $(1, 3, -3) \neq 0$ nên $\operatorname{rank}(A - 2I) \ge 1$. Để hạng bằng đúng $1$, dòng 2 là $(m, 0, 0)$ bắt buộc phải là bội của dòng 3: $(m, 0, 0) = k(1, 3, -3)$. So sánh tọa độ thứ hai: $0 = 3k \Rightarrow k = 0$, kéo theo $m = k \cdot 1 = 0$!`,
              narrationText: 'Bước 5: Vì dòng 3 là 1, 3, âm 3 đã khác không, để hạng ma trận bằng đúng 1 thì dòng 2 là m, 0, 0 phải tỉ lệ với dòng 3. Do hai tọa độ sau của dòng 2 bằng 0 trong khi của dòng 3 bằng 3 và âm 3 nên dòng 2 bắt buộc phải bằng 0, suy ra m bằng 0.',
              durationMs: 5000,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch7-diagonalization-process',
                  role: 'primary',
                  whyUsed: 'Ma trận có hạng bằng 1 khi và chỉ khi mọi dòng đều là bội vô hướng của một dòng khác không duy nhất.',
                  mappings: [
                    { symbolLatex: tex`(m, 0, 0) = k(1, 3, -3)`, expressionLatex: tex`k = 0 \implies m = 0` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Hai dòng (m, 0, 0) và (1, 3, -3) cần có hạng chung bằng 1.',
                whyThisStep: 'Bạn cũng có thể xét định thức con cấp 2 ở cột 1 và cột 2: m·3 - 0·1 = 3m = 0 ⇔ m = 0!',
                pitfallToAvoid: 'Nếu m ≠ 0 thì hai dòng (m, 0, 0) và (1, 3, -3) độc lập tuyến tính làm rank = 2 ⇒ dim E₂ = 1 < 2 (không chéo hóa được!).'
              }
            },
            {
              stepIndex: 6,
              title: 'Kiểm chứng lại tại m = 0 và kết luận',
              actionTag: 'Thử lại m = 0 & kết luận',
              latex: tex`m = 0 \implies \operatorname{rank}(A - 2I) = \operatorname{rank}\begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \\ 1 & 3 & -3 \end{pmatrix} = 1 \implies m_g(2) = 2 = m_a(2) \implies \hlR{m = 0}`,
              transitionLabel: 'Xác nhận đủ điều kiện cần và đủ tại m = 0',
              explanation: tex`Khi $m = 0$, $\operatorname{rank}(A - 2I) = 1 \Rightarrow \dim E_2 = 3 - 1 = 2 = m_a(2)$, kết hợp $m_g(-1) = 1 = m_a(-1)$ nên $A$ chéo hóa được. Vậy $m = 0$ là giá trị duy nhất cần tìm.`,
              narrationText: 'Bước 6: Thay ngược m bằng 0 kiểm tra lại thấy hạng của A trừ 2I bằng 1, bội hình học bằng 2 đúng bằng bội đại số. Kết luận m bằng 0 là giá trị duy nhất để A chéo hóa được.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch7-diagonalization-process',
                  role: 'primary',
                  whyUsed: 'Chốt điều kiện cần và đủ chéo hóa ma trận A.',
                  mappings: [
                    { symbolLatex: tex`m`, expressionLatex: tex`0` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Kết quả duy nhất m = 0.',
                whyThisStep: 'Thay m = 0 vào nhìn thấy ngay 2 dòng bằng 0 và 1 dòng khác 0 (rank = 1), yên tâm tuyệt đối!',
                pitfallToAvoid: 'Đừng quên kết luận rõ ràng "Vậy m = 0".'
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc1-ch7-q-diag-1',
          question: tex`Cho ma trận thực $A$ cấp $4$ có đa thức đặc trưng là $P(\lambda) = (\lambda - 1)^2 (\lambda - 3)^2$. Biết $\operatorname{rank}(A - I) = 2$. Để ma trận $A$ chéo hóa được trên $\mathbb{R}$, hạng $\operatorname{rank}(A - 3I)$ phải bằng bao nhiêu?`,
          options: [
            tex`1`,
            tex`2`,
            tex`3`,
            tex`0`
          ],
          correctIndex: 1,
          explanation: tex`Tại $\lambda_1 = 1$ (bội đại số $2$): $\dim E_1 = 4 - \operatorname{rank}(A - I) = 4 - 2 = 2$ (đã đủ!). Để $A$ chéo hóa được, tại $\lambda_2 = 3$ (bội đại số $2$) ta cũng phải có $\dim E_3 = 4 - \operatorname{rank}(A - 3I) = 2 \iff \operatorname{rank}(A - 3I) = 2$.`
        },
        {
          id: 'tcc1-ch7-q-diag-2',
          question: tex`Trong các ma trận cấp $2$ dưới đây, ma trận nào KHÔNG chéo hóa được trên $\mathbb{R}$?`,
          options: [
            tex`\begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix}`,
            tex`\begin{pmatrix} 1 & 3 \\ 0 & 4 \end{pmatrix}`,
            tex`\begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}`,
            tex`\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}`
          ],
          correctIndex: 2,
          explanation: tex`Ma trận khối Jordan $J = \begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}$ có trị riêng kép $\lambda = 2$ ($m_a = 2$), nhưng $J - 2I = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ có $\operatorname{rank} = 1 \implies \dim E_2 = 2 - 1 = 1 < 2$, nên KHÔNG chéo hóa được!`
        }
      ]
    },

    // =========================================================================
    // 3. CHÉO HÓA TRỰC GIAO MA TRẬN ĐỐI XỨNG THỰC A = Q D Q^T
    // =========================================================================
    {
      id: 'tcc1-ch7-orthogonal-diagonalization',
      kind: 'main',
      courseId: 'tcc1',
      chapterId: 'tcc1-ch7-eigen-diagonalization',
      order: 3,
      title: 'Chéo hóa trực giao ma trận đối xứng thực A = Q D Qᵀ',
      shortTitle: 'Chéo hóa trực giao A = Q D Qᵀ',
      level: 'nang-cao',
      universityTopic: 'Đại số tuyến tính — Định lý Phổ của Ma trận đối xứng thực & Ma trận trực giao',
      formulaLatex: tex`A^T = A \iff \exists\, Q \text{ trực giao } (Q^{-1} = Q^T \iff Q^T Q = I) \text{ sao cho } Q^T A Q = D = \operatorname{diag}(\lambda_1, \dots, \lambda_n) \iff A = Q D Q^T`,
      conditionsLatex: tex`A \in M_n(\mathbb{R}) \text{ chéo hóa TRỰC GIAO được khi và chỉ khi } A \text{ là ma trận ĐỐI XỨNG THỰC } (a_{ij} = a_{ji}, \; \forall i, j)`,
      plainLanguage: tex`Định lý Phổ (Spectral Theorem) là viên kim cương đẹp nhất của Đại số tuyến tính: bất kỳ ma trận thực nào ĐỐI XỨNG qua đường chéo chính ($A^T = A$) đều luôn có đủ $n$ trị riêng thực, luôn chéo hóa được, và tuyệt vời hơn nữa là các trục vector riêng của nó ĐÔI MỘT VUÔNG GÓC với nhau! Khi ta chuẩn hóa các trục vuông góc ấy về độ dài $1$ rồi dựng thành các cột của ma trận $Q$, ta được một **ma trận trực giao** có phép nghịch đảo "miễn phí" $Q^{-1} = Q^T$ (chỉ cần lật chuyển vị dòng thành cột, không bao giờ phải tính định thức phụ hợp để tìm nghịch đảo!).`,
      miniExampleLatex: tex`A = \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix} = A^T \implies Q = \begin{pmatrix} \frac{1}{\sqrt{2}} & \frac{1}{\sqrt{2}} \\ -\frac{1}{\sqrt{2}} & \frac{1}{\sqrt{2}} \end{pmatrix}, \quad D = \begin{pmatrix} -1 & 0 \\ 0 & 3 \end{pmatrix}, \quad Q^T A Q = D`,
      miniExampleNote: tex`Hai cột của $Q$ vuông góc với nhau ($\frac{1}{2} - \frac{1}{2} = 0$) và đều có độ dài bằng $1$.`,
      variants: [
        {
          title: 'Tính chất tự động trực giao giữa hai không gian riêng KHÁC trị riêng',
          latex: tex`A^T = A, \quad \lambda_1 \neq \lambda_2, \quad u \in E_{\lambda_1}, \; v \in E_{\lambda_2} \implies \langle u, v \rangle = 0 \; (u \perp v)`,
          note: tex`Các vector riêng thuộc hai trị riêng KHÁC NHAU của ma trận đối xứng đã tự động vuông góc sẵn! Bạn KHÔNG CẦN chạy Gram-Schmidt giữa hai không gian riêng khác nhau!`
        },
        {
          title: 'Xử lý không gian riêng của trị riêng BỘI k ≥ 2 (Kết hợp Gram-Schmidt Chương 5)',
          latex: tex`m_a(\lambda_0) = k \ge 2 \implies \dim E_{\lambda_0} = k \xrightarrow{\text{Gram-Schmidt bên trong } E_{\lambda_0}} \{e_1, \dots, e_k\} \text{ trực chuẩn}`,
          note: tex`Chỉ bên trong cùng một không gian riêng có số chiều $\ge 2$, hai vector cơ sở tìm ra ban đầu có thể chưa vuông góc, lúc đó ta dùng Gram-Schmidt cho riêng nhóm đó rồi chuẩn hóa tất cả!`
        },
        {
          title: '3 Điều kiện tương đương nhận diện Ma trận trực giao Q',
          latex: tex`Q^T Q = I \iff Q Q^T = I \iff Q^{-1} = Q^T \iff \text{Hệ cột (hoặc hệ dòng) của } Q \text{ là cơ sở trực chuẩn của } \mathbb{R}^n`,
          note: tex`Định thức của mọi ma trận trực giao chỉ có thể nhận hai giá trị: $\det(Q) = +1$ (phép quay thuần túy) hoặc $\det(Q) = -1$ (phép quay kèm đối xứng gương).`
        }
      ],
      patternRecognition: [
        tex`Đề bài yêu cầu "Chéo hóa trực giao ma trận đối xứng $A$" hoặc "Tìm ma trận trực giao $Q$ và ma trận chéo $D$ sao cho $Q^T A Q = D$".`,
        tex`Bước cốt lõi của phương pháp biến đổi trực giao đưa Dạng toàn phương về dạng chính tắc ở Chương 8 ($X = Q Y \implies X^T A X = Y^T D Y$).`,
        tex`Câu hỏi lý thuyết hỏi ma trận nào trong 4 đáp án chéo hóa trực giao được (chỉ cần nhìn ma trận nào đối xứng $A^T = A$!).`
      ],
      patternKeywords: [
        'cheo hoa truc giao',
        'ma tran doi xung thuc',
        'ma tran truc giao',
        'Q^T A Q = D',
        'A = Q D Q^T',
        'dinh ly pho',
        'Q^-1 = Q^T'
      ],
      examTips: [
        tex`Nếu trong một không gian riêng $2$ chiều $E_{\lambda_0}$, bạn rút ra vector thứ nhất $u_1$ rồi thay vì chọn bừa $u_2$ xong phải làm Gram-Schmidt, bạn có thể giải luôn phương trình $u \in E_{\lambda_0}$ KẾT HỢP thêm điều kiện $\langle u, u_1 \rangle = 0$ để tìm thẳng vector $u_2 \perp u_1$ chỉ trong 1 dòng!`,
        tex`Sau khi tìm xong các vector riêng ở các không gian riêng khác nhau của ma trận đối xứng, hãy kiểm tra nhẩm tích vô hướng giữa chúng: bắt buộc phải bằng $0$! Nếu khác $0$ nghĩa là bạn giải sai ít nhất một vector riêng!`
      ],
      classicMistakes: [
        tex`Quên bước CHUẨN HÓA (chia cho độ dài $\|v_i\|$) khi lập ma trận $Q$: nếu chỉ trực giao mà chưa chia độ dài về $1$ thì $Q^T Q \neq I$, đó chỉ là ma trận $P$ thường chứ KHÔNG PHẢI ma trận trực giao $Q$!`,
        tex`Đem tất cả $3$ vector riêng thuộc các trị riêng khác nhau ném chung vào Gram-Schmidt làm phép tính dài gấp ba lần một cách vô ích (trong khi các trị riêng khác nhau đã vuông góc sẵn rồi!).`,
        tex`Cố gắng chéo hóa trực giao một ma trận KHÔNG đối xứng ($A^T \neq A$): ma trận không đối xứng thực KHÔNG BAO GIỜ chéo hóa trực giao được!`
      ],
      prerequisiteIds: [
        'pre-rad-nth-rules',
        'pre-eq-quadratic-viet',
        'tcc1-ch5-inner-product-norm-angle',
        'tcc1-ch5-orthogonal-gram-schmidt',
        'tcc1-ch7-characteristic-poly-eigen',
        'tcc1-ch7-diagonalization-process'
      ],
      relatedFormulaIds: [
        'tcc1-ch5-orthogonal-gram-schmidt',
        'tcc1-ch8-orthogonal-transform-inertia'
      ],
      workedExamples: [
        {
          id: 'tcc1-ch7-ex-orth-diag-2x2-1',
          difficulty: 'de',
          title: 'Chéo hóa trực giao ma trận đối xứng thực 2×2',
          problemStatement: tex`Tìm ma trận trực giao $Q$ và ma trận đường chéo $D$ sao cho $Q^T A Q = D$ với ma trận đối xứng $A = \begin{pmatrix} 5 & -2 \\ -2 & 2 \end{pmatrix}$.`,
          problemLatex: tex`A = \begin{pmatrix} 5 & -2 \\ -2 & 2 \end{pmatrix} \implies \text{Tìm } Q \text{ trực giao } (Q^T Q = I) \text{ và } D \text{ chéo sao cho } Q^T A Q = D`,
          goalSummary: 'Kiểm tra A đối xứng, tìm hai trị riêng và hai vector riêng (tự động vuông góc), chuẩn hóa cả hai vector riêng về độ dài bằng 1 rồi dựng thành hai cột của ma trận trực giao Q.',
          finalAnswerLatex: tex`Q = \begin{pmatrix} \frac{1}{\sqrt{5}} & \frac{2}{\sqrt{5}} \\ \frac{2}{\sqrt{5}} & -\frac{1}{\sqrt{5}} \end{pmatrix}, \qquad D = \begin{pmatrix} 1 & 0 \\ 0 & 6 \end{pmatrix}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Kiểm tra tính đối xứng Aᵀ = A và lập phương trình đặc trưng',
              actionTag: 'Kiểm tra Aᵀ = A & lập P(λ)',
              latex: tex`A^T = A \; (a_{12} = a_{21} = -2); \quad P(\lambda) = \lambda^2 - \hlA{(5 + 2)}\lambda + \hlA{(5\cdot 2 - (-2)(-2))} = \hlR{\lambda^2 - 7\lambda + 6} = 0`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Ma trận $A$ đối xứng thực nên chắc chắn chéo hóa trực giao được. Dùng công thức cấp 2: $\operatorname{tr}(A) = 7$, $\det(A) = 10 - 4 = 6 \implies P(\lambda) = \lambda^2 - 7\lambda + 6 = 0$.`,
              narrationText: 'Bước 1: Ma trận A đối xứng qua đường chéo chính nên chắc chắn chéo hóa trực giao được. Vết bằng 7 và định thức bằng 10 trừ 4 bằng 6 nên phương trình đặc trưng là lambda bình trừ 7 lambda cộng 6 bằng 0.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch7-orthogonal-diagonalization',
                  role: 'primary',
                  whyUsed: 'Xác nhận điều kiện cần và đủ A^T = A để ma trận chéo hóa trực giao được.',
                  mappings: [
                    { symbolLatex: tex`a_{12} = a_{21}`, expressionLatex: tex`-2 = -2` }
                  ]
                },
                {
                  formulaId: 'tcc1-ch7-characteristic-poly-eigen',
                  role: 'prerequisite',
                  whyUsed: 'Lập phương trình đặc trưng λ² - tr(A)λ + det(A) = 0.',
                  mappings: [
                    { symbolLatex: tex`\operatorname{tr}(A)`, expressionLatex: tex`7` },
                    { symbolLatex: tex`\det(A)`, expressionLatex: tex`6` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Hai phần tử đối diện qua đường chéo chính đều bằng -2.',
                whyThisStep: 'Cẩn thận khi tính det(A): (-2)(-2) = +4, nên 10 - (+4) = 6 (không phải 10 + 4 = 14!).',
                pitfallToAvoid: 'Sai dấu tích chéo phụ (-2)(-2) ở bước này là hỏng toàn bộ trị riêng.'
              }
            },
            {
              stepIndex: 2,
              title: 'Giải phương trình đặc trưng tìm hai trị riêng thực',
              actionTag: 'Tìm λ₁, λ₂',
              latex: tex`\lambda^2 - 7\lambda + 6 = 0 \iff \hlT{(\lambda - 1)(\lambda - 6)} = 0 \iff \hlR{\lambda_1 = 1} \;\text{ hoặc }\; \hlR{\lambda_2 = 6}`,
              transitionLabel: 'Nhẩm nghiệm a + b + c = 1 − 7 + 6 = 0',
              explanation: tex`Tổng các hệ số $1 - 7 + 6 = 0$ nên phương trình có hai nghiệm thực phân biệt $\lambda_1 = 1$ và $\lambda_2 = 6$.`,
              narrationText: 'Bước 2: Phương trình có tổng hệ số 1 trừ 7 cộng 6 bằng 0 nên có hai trị riêng phân biệt là lambda 1 bằng 1 và lambda 2 bằng 6.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-eq-quadratic-viet',
                  role: 'prerequisite',
                  whyUsed: 'Nhẩm nghiệm a + b + c = 0: λ₁ = 1, λ₂ = c/a = 6.',
                  mappings: [
                    { symbolLatex: tex`\lambda_1, \lambda_2`, expressionLatex: tex`1, 6` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Hai trị riêng phân biệt λ₁ = 1 ≠ λ₂ = 6 của ma trận đối xứng.',
                whyThisStep: 'Vì λ₁ ≠ λ₂ và A đối xứng nên hai vector riêng sắp tìm ra bắt buộc phải vuông góc với nhau!',
                pitfallToAvoid: 'Kiểm tra 1 + 6 = 7 = tr(A) và 1 · 6 = 6 = det(A).'
              }
            },
            {
              stepIndex: 3,
              title: 'Tìm vector riêng v₁ ứng với λ₁ = 1',
              actionTag: 'Giải (A − I)v = 0',
              latex: tex`\lambda_1 = 1: \quad \begin{pmatrix} \hlT{5 - 1} & -2 \\ -2 & \hlT{2 - 1} \end{pmatrix} \begin{pmatrix} x_1 \\ x_2 \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix} \iff 4x_1 - 2x_2 = 0 \iff x_2 = 2x_1 \implies v_1 = \hlR{\begin{pmatrix} 1 \\ 2 \end{pmatrix}}`,
              transitionLabel: 'Thay λ = 1 vào A − λI',
              explanation: tex`Từ $4x_1 - 2x_2 = 0 \iff x_2 = 2x_1$, chọn $x_1 = 1$ ta được vector riêng $v_1 = (1, 2)^T$.`,
              narrationText: 'Bước 3: Với lambda 1 bằng 1, hệ A trừ I nhân v bằng 0 rút gọn thành 4 x1 trừ 2 x2 bằng 0, tức x2 bằng 2 x1. Chọn x1 bằng 1 ta được vector riêng v1 là 1, 2.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch7-characteristic-poly-eigen',
                  role: 'prerequisite',
                  whyUsed: 'Tìm vector cơ sở của không gian riêng E₁.',
                  mappings: [
                    { symbolLatex: tex`v_1`, expressionLatex: tex`(1, 2)^T` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Hai dòng (4, -2) và (-2, 1) tỉ lệ (-2 lần).',
                whyThisStep: 'Chọn x₁ = 1 cho vector nguyên gọn nhất (1, 2)^T.',
                pitfallToAvoid: 'Giữ đúng thứ tự x₁ = 1 ở trên, x₂ = 2 ở dưới.'
              }
            },
            {
              stepIndex: 4,
              title: 'Tìm vector riêng v₂ ứng với λ₂ = 6 và kiểm tra tính trực giao v₁ ⊥ v₂',
              actionTag: 'Giải (A − 6I)v = 0 & kiểm tra vuông góc',
              latex: tex`\lambda_2 = 6: \quad \begin{pmatrix} -1 & -2 \\ -2 & -4 \end{pmatrix} \begin{pmatrix} x_1 \\ x_2 \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix} \iff x_1 + 2x_2 = 0 \implies v_2 = \hlR{\begin{pmatrix} 2 \\ -1 \end{pmatrix}}, \quad \langle v_1, v_2 \rangle = \hlC{2 - 2} = \hlR{0}`,
              transitionLabel: 'Thay λ = 6 và thử tích vô hướng <v₁, v₂>',
              explanation: tex`Từ $-x_1 - 2x_2 = 0 \iff x_1 = -2x_2$, chọn $x_2 = -1$ (hoặc $x_2 = 1$) được $v_2 = (2, -1)^T$. Kiểm tra $\langle v_1, v_2 \rangle = 1 \cdot 2 + 2 \cdot (-1) = 0$: hai vector riêng đã tự động vuông góc không cần Gram-Schmidt!`,
              narrationText: 'Bước 4: Với lambda 2 bằng 6, giải hệ được x1 cộng 2 x2 bằng 0, chọn v2 là 2, âm 1. Kiểm tra tích vô hướng của v1 và v2 bằng 2 trừ 2 bằng 0, hai vector đã tự động trực giao.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch7-orthogonal-diagonalization',
                  role: 'primary',
                  whyUsed: 'Kiểm chứng tính chất hai vector riêng ứng với hai trị riêng khác nhau của ma trận đối xứng luôn trực giao.',
                  mappings: [
                    { symbolLatex: tex`\langle v_1, v_2 \rangle`, expressionLatex: tex`1(2) + 2(-1) = 0` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Ma trận đối xứng cấp 2 đã biết v₁ = (1, 2)^T.',
                whyThisStep: 'Trong R², vector vuông góc với (a, b) luôn là (-b, a) hoặc (b, -a)! Nhìn v₁ = (1, 2) biết ngay v₂ phải cùng phương với (2, -1)!',
                pitfallToAvoid: 'Nếu tính ra v₂ mà <v₁, v₂> ≠ 0 thì phải dừng lại sửa ngay vì chắc chắn giải sai hệ!'
              }
            },
            {
              stepIndex: 5,
              title: 'Chuẩn hóa v₁ và v₂ về các vector đơn vị e₁, e₂ có độ dài bằng 1',
              actionTag: 'Chuẩn hóa eᵢ = vᵢ / ||vᵢ||',
              latex: tex`\|v_1\| = \sqrt{1^2 + 2^2} = \hlA{\sqrt{5}}, \; \|v_2\| = \sqrt{2^2 + (-1)^2} = \hlA{\sqrt{5}} \implies e_1 = \hlR{\begin{pmatrix} \frac{1}{\sqrt{5}} \\ \frac{2}{\sqrt{5}} \end{pmatrix}}, \; e_2 = \hlR{\begin{pmatrix} \frac{2}{\sqrt{5}} \\ -\frac{1}{\sqrt{5}} \end{pmatrix}}`,
              transitionLabel: 'Chia từng vector riêng cho chuẩn căn 5',
              explanation: tex`Bước SỐNG CÒN phân biệt chéo hóa trực giao với chéo hóa thường: chia $v_1$ và $v_2$ cho chuẩn $\|v_1\| = \|v_2\| = \sqrt{5}$ để thu được cơ sở trực chuẩn $\{e_1, e_2\}$.`,
              narrationText: 'Bước 5: Tính độ dài của v1 và v2 đều bằng căn 5. Chia từng vector cho căn 5 để chuẩn hóa về hai vector đơn vị e1 và e2.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch5-inner-product-norm-angle',
                  role: 'prerequisite',
                  whyUsed: 'Tính chuẩn Euclid và chuẩn hóa vector eᵢ = vᵢ / ||vᵢ||.',
                  mappings: [
                    { symbolLatex: tex`\|v_1\| = \|v_2\|`, expressionLatex: tex`\sqrt{5}` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Sắp lập ma trận trực giao Q.',
                whyThisStep: 'Phải chia cho căn 5 thì các cột của Q mới có độ dài bằng 1 và thỏa mãn Qᵀ Q = I!',
                pitfallToAvoid: 'Quên chia căn 5 là mất một nửa số điểm câu chéo hóa trực giao!'
              }
            },
            {
              stepIndex: 6,
              title: 'Dựng ma trận trực giao Q và ma trận chéo D thỏa mãn Qᵀ A Q = D',
              actionTag: 'Ghép cột thành Q và lập D',
              latex: tex`Q = \Big[\, e_1 \;\Big|\; e_2 \,\Big] = \begin{pmatrix} \hlR{\frac{1}{\sqrt{5}}} & \hlA{\frac{2}{\sqrt{5}}} \\ \hlR{\frac{2}{\sqrt{5}}} & \hlA{-\frac{1}{\sqrt{5}}} \end{pmatrix}, \qquad D = \begin{pmatrix} \hlR{1} & 0 \\ 0 & \hlA{6} \end{pmatrix} \implies Q^T A Q = D`,
              transitionLabel: 'Ghép cột 1 ↔ λ₁ = 1 và cột 2 ↔ λ₂ = 6',
              explanation: tex`Ghép $e_1$ vào cột 1 (ứng với $\lambda_1 = 1$) và $e_2$ vào cột 2 (ứng với $\lambda_2 = 6$). Dễ thấy $Q^T Q = \frac{1}{5}\begin{pmatrix} 5 & 0 \\ 0 & 5 \end{pmatrix} = I$, nên $Q^{-1} = Q^T$ và $Q^T A Q = D$.`,
              narrationText: 'Bước 6: Dựng e1 làm cột 1 và e2 làm cột 2 của ma trận trực giao Q, tương ứng với ma trận chéo D có các phần tử đường chéo là 1 và 6. Ta thu được Q chuyển vị nhân A nhân Q bằng D.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch7-orthogonal-diagonalization',
                  role: 'primary',
                  whyUsed: 'Hoàn tất phân tích chéo hóa trực giao Q^T A Q = D.',
                  mappings: [
                    { symbolLatex: tex`Q`, expressionLatex: tex`\frac{1}{\sqrt{5}}\begin{pmatrix} 1 & 2 \\ 2 & -1 \end{pmatrix}` },
                    { symbolLatex: tex`D`, expressionLatex: tex`\operatorname{diag}(1, 6)` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Đã có cơ sở trực chuẩn {e₁, e₂} gồm các vector riêng.',
                whyThisStep: 'Bạn có thể rút thừa số chung 1/căn 5 ra trước ma trận Q viết cho gọn đẹp cũng hoàn toàn được phép.',
                pitfallToAvoid: 'Giữ đúng thứ tự cột 1 ứng với 1, cột 2 ứng với 6.'
              }
            }
          ]
        },
        {
          id: 'tcc1-ch7-ex-orth-diag-3x3-gs-2',
          difficulty: 'kho',
          title: 'Chéo hóa trực giao ma trận đối xứng 3×3 có trị riêng kép (kết hợp Gram-Schmidt)',
          problemStatement: tex`Chéo hóa trực giao ma trận đối xứng thực cấp 3: $A = \begin{pmatrix} 2 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 2 \end{pmatrix}$, tức tìm ma trận trực giao $Q$ và ma trận chéo $D$ sao cho $Q^T A Q = D$.`,
          problemLatex: tex`A = \begin{pmatrix} 2 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 2 \end{pmatrix} \implies \text{Tìm } Q \text{ trực giao và } D \text{ chéo sao cho } Q^T A Q = D`,
          goalSummary: 'Tìm trị riêng kép λ₁ = 1 (m_a = 2) và trị riêng đơn λ₂ = 4 (m_a = 1), dùng Gram-Schmidt trực giao hóa riêng 2 vector cơ sở trong không gian riêng 2 chiều E₁, chuẩn hóa cả 3 vector rồi ghép thành Q.',
          finalAnswerLatex: tex`Q = \begin{pmatrix} -\frac{1}{\sqrt{2}} & -\frac{1}{\sqrt{6}} & \frac{1}{\sqrt{3}} \\ \frac{1}{\sqrt{2}} & -\frac{1}{\sqrt{6}} & \frac{1}{\sqrt{3}} \\ 0 & \frac{2}{\sqrt{6}} & \frac{1}{\sqrt{3}} \end{pmatrix}, \qquad D = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 4 \end{pmatrix}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Cộng cả 3 cột về cột 1 để tính nhanh định thức đặc trưng det(A − λI)',
              actionTag: 'Biến đổi cột tính P(λ)',
              latex: tex`P(\lambda) = \begin{vmatrix} 2 - \lambda & 1 & 1 \\ 1 & 2 - \lambda & 1 \\ 1 & 1 & 2 - \lambda \end{vmatrix} \xrightarrow{c_1 \leftarrow c_1 + c_2 + c_3} \hlA{(4 - \lambda)} \begin{vmatrix} \hlR{1} & 1 & 1 \\ \hlR{1} & 2 - \lambda & 1 \\ \hlR{1} & 1 & 2 - \lambda \end{vmatrix}`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Ma trận đối xứng tuần hoàn có tổng mỗi dòng đều bằng $2 + 1 + 1 = 4$! Cộng cột 2 và cột 3 vào cột 1, cả cột 1 đều bằng $(4 - \lambda)$, đặt nhân tử chung $(4 - \lambda)$ ra ngoài ngay lập tức!`,
              narrationText: 'Bước 1: Nhận thấy tổng mỗi dòng đều bằng 4, ta cộng cột 2 và cột 3 vào cột 1 rồi rút nhân tử chung 4 trừ lambda ra ngoài dấu định thức.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch7-characteristic-poly-eigen',
                  role: 'prerequisite',
                  whyUsed: 'Mẹo chuẩn tính định thức ma trận có tổng các dòng bằng nhau.',
                  mappings: [
                    { symbolLatex: tex`(2 - \lambda) + 1 + 1`, expressionLatex: tex`4 - \lambda` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Ma trận có các phần tử trên đường chéo bằng nhau (bằng 2) và ngoài đường chéo bằng nhau (bằng 1).',
                whyThisStep: 'Kỹ thuật c₁ ← c₁ + c₂ + c₃ là chiêu kinh điển xuất hiện trong 70% đề thi cuối kỳ Đại số tuyến tính!',
                pitfallToAvoid: 'Đừng nhân Sarrus bậc 3 cho dạng ma trận đối xứng tuần hoàn này!'
              }
            },
            {
              stepIndex: 2,
              title: 'Lấy dòng 2 và dòng 3 trừ dòng 1 để đưa về tam giác trên và đọc trị riêng',
              actionTag: 'Đưa về tam giác & giải λ',
              latex: tex`P(\lambda) = (4 - \lambda) \begin{vmatrix} 1 & 1 & 1 \\ \hlR{0} & \hlR{1 - \lambda} & \hlR{0} \\ \hlR{0} & \hlR{0} & \hlR{1 - \lambda} \end{vmatrix} = (4 - \lambda)(1 - \lambda)^2 = 0 \iff \begin{cases} \lambda_1 = \hlR{1} & (m_a = 2) \\ \lambda_2 = \hlR{4} & (m_a = 1) \end{cases}`,
              transitionLabel: 'Trừ dòng 1 khỏi dòng 2 và dòng 3',
              explanation: tex`Lấy dòng 2 trừ dòng 1 và dòng 3 trừ dòng 1 được định thức tam giác trên có tích chéo chính là $(1 - \lambda)^2$. Vậy có trị riêng kép $\lambda_1 = 1$ ($m_a = 2$) và trị riêng đơn $\lambda_2 = 4$ ($m_a = 1$). Kiểm tra vết: $1 + 1 + 4 = 6 = 2 + 2 + 2$.`,
              narrationText: 'Bước 2: Lấy dòng 2 và dòng 3 trừ đi dòng 1, định thức trở thành dạng tam giác trên với tích đường chéo là 1 trừ lambda tất cả bình. Ta tìm được trị riêng kép lambda 1 bằng 1 và trị riêng đơn lambda 2 bằng 4.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch7-characteristic-poly-eigen',
                  role: 'prerequisite',
                  whyUsed: 'Tính định thức tam giác và xác định các trị riêng kèm bội đại số.',
                  mappings: [
                    { symbolLatex: tex`\lambda_1 = 1`, expressionLatex: tex`m_a(1) = 2` },
                    { symbolLatex: tex`\lambda_2 = 4`, expressionLatex: tex`m_a(4) = 1` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Cột 1 gồm toàn số 1.',
                whyThisStep: 'Trừ dòng 1 xuống dưới quét sạch các phần tử ngoài đường chéo về 0.',
                pitfallToAvoid: 'Kiểm tra tổng 1 + 1 + 4 = 6 khớp vết tr(A) = 6.'
              }
            },
            {
              stepIndex: 3,
              title: 'Giải hệ (A − I)v = 0 tìm một cơ sở ban đầu {u₁, u₂} của không gian riêng E₁',
              actionTag: 'Tìm cơ sở E₁ (2 chiều)',
              latex: tex`\lambda_1 = 1: \; (A - I)v = 0 \iff \hlA{x_1 + x_2 + x_3 = 0} \iff x_1 = -x_2 - x_3 \implies \begin{cases} u_1 = \hlR{(-1, 1, 0)} \\ u_2 = \hlR{(-1, 0, 1)} \end{cases}`,
              transitionLabel: 'Thay λ = 1 (ba dòng đều là 1, 1, 1)',
              explanation: tex`Với $\lambda_1 = 1$, cả 3 dòng của $A - I$ đều bằng $(1, 1, 1)$, rút gọn còn duy nhất $x_1 + x_2 + x_3 = 0$. Đặt $(x_2, x_3) = (1, 0)$ được $u_1 = (-1, 1, 0)$; đặt $(x_2, x_3) = (0, 1)$ được $u_2 = (-1, 0, 1)$. Chú ý $\langle u_1, u_2 \rangle = 1 + 0 + 0 = 1 \neq 0$ (CHƯA vuông góc!).`,
              narrationText: 'Bước 3: Với trị riêng kép lambda 1 bằng 1, hệ rút gọn còn một phương trình x1 cộng x2 cộng x3 bằng 0, cho hai vector cơ sở ban đầu là u1 bằng âm 1, 1, 0 và u2 bằng âm 1, 0, 1. Hai vector này có tích vô hướng bằng 1 khác 0 nên chưa vuông góc.',
              durationMs: 5200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch7-characteristic-poly-eigen',
                  role: 'prerequisite',
                  whyUsed: 'Tìm hai vector cơ sở độc lập tuyến tính của không gian riêng E₁.',
                  mappings: [
                    { symbolLatex: tex`u_1, u_2 \in E_1`, expressionLatex: tex`(-1, 1, 0), \; (-1, 0, 1)` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Hai vector cơ sở trong cùng một không gian riêng E₁ có <u₁, u₂> = 1 ≠ 0!',
                whyThisStep: 'Phát hiện u₁ và u₂ chưa vuông góc báo hiệu bắt buộc phải chạy 1 bước Gram-Schmidt bên trong E₁!',
                pitfallToAvoid: 'Nếu đem chuẩn hóa luôn u₁ và u₂ mà không Gram-Schmidt thì ma trận Q thu được KHÔNG trực giao (QᵀQ ≠ I)!'
              }
            },
            {
              stepIndex: 4,
              title: 'Áp dụng Gram-Schmidt trực giao hóa {u₁, u₂} thành {v₁, v₂} ngay trong E₁',
              actionTag: 'Gram-Schmidt trong E₁',
              latex: tex`v_1 = u_1 = \hlR{(-1, 1, 0)}; \quad \tilde{v}_2 = u_2 - \frac{\langle u_2, v_1 \rangle}{\|v_1\|^2} v_1 = (-1, 0, 1) - \frac{\hlA{1}}{\hlA{2}}(-1, 1, 0) = \left(-\frac{1}{2}, -\frac{1}{2}, 1\right) \xrightarrow{\times 2} v_2 = \hlR{(-1, -1, 2)}`,
              transitionLabel: 'Trực giao hóa u₂ theo v₁ rồi nhân 2 khử mẫu',
              explanation: tex`Giữ $v_1 = (-1, 1, 0)$ có $\|v_1\|^2 = 2$ và $\langle u_2, v_1 \rangle = (-1)(-1) + 0 + 0 = 1$. Khi đó $\tilde{v}_2 = (-1, 0, 1) - \frac{1}{2}(-1, 1, 0) = (-\frac{1}{2}, -\frac{1}{2}, 1)$. Nhân $2$ khử mẫu được $v_2 = (-1, -1, 2) \in E_1$ với $\langle v_1, v_2 \rangle = 1 - 1 + 0 = 0$!`,
              narrationText: 'Bước 4: Dùng thuật toán Gram-Schmidt trong không gian riêng E1: giữ nguyên v1 là âm 1, 1, 0; lấy u2 trừ đi 1 phần 2 v1 rồi nhân 2 khử mẫu số, ta được v2 là âm 1, âm 1, 2 vuông góc hoàn toàn với v1.',
              durationMs: 5500,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch5-orthogonal-gram-schmidt',
                  role: 'prerequisite',
                  whyUsed: 'Trực giao hóa cơ sở {u₁, u₂} của không gian riêng 2 chiều E₁.',
                  mappings: [
                    { symbolLatex: tex`\frac{\langle u_2, v_1 \rangle}{\|v_1\|^2}`, expressionLatex: tex`\frac{1}{2}` },
                    { symbolLatex: tex`v_2`, expressionLatex: tex`(-1, -1, 2)` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Tổ hợp tuyến tính của hai vector trong E₁ vẫn nằm trong E₁!',
                whyThisStep: 'Kiểm tra: v₂ = (-1, -1, 2) có tổng tọa độ -1 - 1 + 2 = 0 (vẫn thuộc E₁!) và <v₁, v₂> = 0 (đã vuông góc!).',
                pitfallToAvoid: 'Chú ý dấu hoành độ: -1 - (1/2)(-1) = -1 + 1/2 = -1/2.'
              }
            },
            {
              stepIndex: 5,
              title: 'Giải hệ (A − 4I)v = 0 tìm vector riêng v₃ của E₄ và kiểm tra trực giao đôi một',
              actionTag: 'Tìm v₃ ∈ E₄',
              latex: tex`\lambda_2 = 4: \; \begin{pmatrix} -2 & 1 & 1 \\ 1 & -2 & 1 \\ 1 & 1 & -2 \end{pmatrix} \begin{pmatrix} x_1 \\ x_2 \\ x_3 \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \\ 0 \end{pmatrix} \implies x_1 = x_2 = x_3 \implies v_3 = \hlR{(1, 1, 1)}`,
              transitionLabel: 'Thay λ = 4 vào A − λI',
              explanation: tex`Với $\lambda_2 = 4$ (bằng tổng mỗi dòng của $A$), nghiệm cơ sở của $E_4$ là $v_3 = (1, 1, 1)$. Vì $\lambda_2 = 4 \neq \lambda_1 = 1$ nên $v_3$ tự động vuông góc với cả $v_1$ lẫn $v_2$: $\langle v_3, v_1 \rangle = -1 + 1 + 0 = 0$ và $\langle v_3, v_2 \rangle = -1 - 1 + 2 = 0$!`,
              narrationText: 'Bước 5: Với trị riêng đơn lambda 2 bằng 4, giải hệ A trừ 4I nhân v bằng 0 được x1 bằng x2 bằng x3, chọn v3 là 1, 1, 1. Vì khác trị riêng nên v3 tự động vuông góc với cả v1 và v2.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch7-orthogonal-diagonalization',
                  role: 'primary',
                  whyUsed: 'Vector riêng thuộc E₄ tự động trực giao với toàn bộ E₁.',
                  mappings: [
                    { symbolLatex: tex`v_3 \in E_4`, expressionLatex: tex`(1, 1, 1)` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Trị riêng đơn λ₂ = 4 khác với λ₁ = 1.',
                whyThisStep: 'KHÔNG CẦN chạy Gram-Schmidt cho v₃ vì E₄ ⊥ E₁ theo định lý đối xứng!',
                pitfallToAvoid: 'Thử nhẩm <v₃, v₁> = 0 và <v₃, v₂> = 0 giúp kiểm tra một lượt cả 3 vector!'
              }
            },
            {
              stepIndex: 6,
              title: 'Chuẩn hóa cả ba vector trực giao v₁, v₂, v₃ về độ dài bằng 1',
              actionTag: 'Chuẩn hóa e₁, e₂, e₃',
              latex: tex`\|v_1\| = \sqrt{2}, \; \|v_2\| = \sqrt{6}, \; \|v_3\| = \sqrt{3} \implies e_1 = \hlR{\frac{1}{\sqrt{2}}(-1, 1, 0)}, \; e_2 = \hlR{\frac{1}{\sqrt{6}}(-1, -1, 2)}, \; e_3 = \hlR{\frac{1}{\sqrt{3}}(1, 1, 1)}`,
              transitionLabel: 'Chia v₁ cho √2, v₂ cho √6 và v₃ cho √3',
              explanation: tex`Ta có $\|v_1\| = \sqrt{1 + 1 + 0} = \sqrt{2}$, $\|v_2\| = \sqrt{1 + 1 + 4} = \sqrt{6}$ và $\|v_3\| = \sqrt{1 + 1 + 1} = \sqrt{3}$. Chia từng vector cho chuẩn của nó để được cơ sở trực chuẩn $\{e_1, e_2, e_3\}$.`,
              narrationText: 'Bước 6: Tính chuẩn của ba vector lần lượt là căn 2, căn 6 và căn 3, sau đó chia từng vector cho độ dài tương ứng để thu được ba vector đơn vị trực chuẩn e1, e2, e3.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch5-orthogonal-gram-schmidt',
                  role: 'prerequisite',
                  whyUsed: 'Chuẩn hóa hệ trực giao {v₁, v₂, v₃} thành cơ sở trực chuẩn {e₁, e₂, e₃}.',
                  mappings: [
                    { symbolLatex: tex`\|v_1\|, \|v_2\|, \|v_3\|`, expressionLatex: tex`\sqrt{2}, \sqrt{6}, \sqrt{3}` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Ba vector trực giao đã nguyên gọn, sẵn sàng chia độ dài.',
                whyThisStep: 'Nhờ khử phân số ở v₂ = (-1, -1, 2) nên việc tính chuẩn căn(1+1+4) = căn 6 diễn ra trong nháy mắt.',
                pitfallToAvoid: 'Cẩn thận ||v₂|| = căn(1 + 1 + 4) = căn 6 (nhớ 2² = 4!).'
              }
            },
            {
              stepIndex: 7,
              title: 'Dựng ma trận trực giao Q theo cột và ma trận chéo D tương ứng',
              actionTag: 'Kết luận Q và D',
              latex: tex`Q = \begin{pmatrix} \hlR{-\frac{1}{\sqrt{2}}} & \hlR{-\frac{1}{\sqrt{6}}} & \hlA{\frac{1}{\sqrt{3}}} \\ \hlR{\frac{1}{\sqrt{2}}} & \hlR{-\frac{1}{\sqrt{6}}} & \hlA{\frac{1}{\sqrt{3}}} \\ \hlR{0} & \hlR{\frac{2}{\sqrt{6}}} & \hlA{\frac{1}{\sqrt{3}}} \end{pmatrix}, \qquad D = \begin{pmatrix} \hlR{1} & 0 & 0 \\ 0 & \hlR{1} & 0 \\ 0 & 0 & \hlA{4} \end{pmatrix} \implies Q^T A Q = D`,
              transitionLabel: 'Ghép e₁, e₂, e₃ thành 3 cột của Q',
              explanation: tex`Hai cột đầu $e_1, e_2$ thuộc $E_1$ nên hai phần tử chéo đầu của $D$ là $1, 1$; cột thứ ba $e_3$ thuộc $E_4$ nên phần tử chéo thứ ba của $D$ là $4$. Khi đó $Q$ là ma trận trực giao ($Q^{-1} = Q^T$) và $Q^T A Q = D$.`,
              narrationText: 'Bước 7: Dựng e1, e2, e3 thành ba cột của ma trận trực giao Q, tương ứng với ma trận chéo D có đường chéo chính là 1, 1, 4. Bài toán chéo hóa trực giao hoàn tất.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch7-orthogonal-diagonalization',
                  role: 'primary',
                  whyUsed: 'Ghép cơ sở trực chuẩn các vector riêng thành Q để thỏa mãn Q^T A Q = D.',
                  mappings: [
                    { symbolLatex: tex`D`, expressionLatex: tex`\operatorname{diag}(1, 1, 4)` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Hoàn tất e₁, e₂ ∈ E₁ và e₃ ∈ E₄.',
                whyThisStep: 'Kiểm tra nhanh mỗi cột của Q có tổng bình phương bằng 1 (1/2+1/2=1; 1/6+1/6+4/6=1; 1/3+1/3+1/3=1).',
                pitfallToAvoid: 'Đặt đúng số 4 ở ô (3,3) của D vì e₃ được đặt ở cột 3 của Q!'
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc1-ch7-q-orthdiag-1',
          question: tex`Trong các ma trận thực dưới đây, ma trận nào CHÉO HÓA TRỰC GIAO được (tức tồn tại ma trận trực giao $Q$ sao cho $Q^T A Q = D$ là ma trận chéo)?`,
          options: [
            tex`\begin{pmatrix} 1 & 4 \\ 0 & 3 \end{pmatrix}`,
            tex`\begin{pmatrix} 2 & -5 \\ 5 & 2 \end{pmatrix}`,
            tex`\begin{pmatrix} 3 & -5 \\ -5 & 7 \end{pmatrix}`,
            tex`\begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}`
          ],
          correctIndex: 2,
          explanation: tex`Theo Định lý Phổ, một ma trận thực chéo hóa trực giao được KHI VÀ CHỈ KHI nó là ma trận đối xứng thực ($A^T = A$). Trong 4 phương án, chỉ có duy nhất $\begin{pmatrix} 3 & -5 \\ -5 & 7 \end{pmatrix}$ thỏa mãn $a_{12} = a_{21} = -5$.`
        },
        {
          id: 'tcc1-ch7-q-orthdiag-2',
          question: tex`Cho $A$ là ma trận đối xứng thực có hai vector riêng $u = (1, m, -2)$ ứng với trị riêng $\lambda_1 = 3$ và $v = (2, 1, 3)$ ứng với trị riêng $\lambda_2 = -5$. Giá trị của tham số $m$ bằng bao nhiêu?`,
          options: [
            tex`m = 4`,
            tex`m = -4`,
            tex`m = 8`,
            tex`m = 0`
          ],
          correctIndex: 0,
          explanation: tex`Vì $A$ là ma trận đối xứng thực và $\lambda_1 = 3 \neq \lambda_2 = -5$, hai vector riêng $u$ và $v$ bắt buộc phải trực giao với nhau: $\langle u, v \rangle = 0 \iff 1 \cdot 2 + m \cdot 1 + (-2) \cdot 3 = 0 \iff 2 + m - 6 = 0 \iff m = 4$.`
        }
      ]
    },

    // =========================================================================
    // 4. ỨNG DỤNG CHÉO HÓA ĐỂ TÍNH LŨY THỪA BẬC CAO A^n = P D^n P⁻¹
    // =========================================================================
    {
      id: 'tcc1-ch7-matrix-power-via-diag',
      kind: 'main',
      courseId: 'tcc1',
      chapterId: 'tcc1-ch7-eigen-diagonalization',
      order: 4,
      title: 'Ứng dụng Chéo hóa tính lũy thừa bậc cao của ma trận Aⁿ = P Dⁿ P⁻¹',
      shortTitle: 'Tính lũy thừa Aⁿ = P Dⁿ P⁻¹',
      level: 'meo-thi',
      universityTopic: 'Đại số tuyến tính — Lũy thừa ma trận, Dãy truy hồi & Hàm ma trận',
      formulaLatex: tex`A = P D P^{-1} \implies A^n = P D^n P^{-1} = P \begin{pmatrix} \lambda_1^n & 0 & \dots & 0 \\ 0 & \lambda_2^n & \dots & 0 \\ \vdots & \vdots & \ddots & \vdots \\ 0 & 0 & \dots & \lambda_k^n \end{pmatrix} P^{-1} \quad (\forall n \in \mathbb{N}^*)`,
      conditionsLatex: tex`A \text{ chéo hóa được } (P^{-1} A P = D); \; \text{nếu } A \text{ khả nghịch } (\lambda_i \neq 0, \forall i) \text{ thì công thức đúng với mọi } n \in \mathbb{Z}`,
      plainLanguage: tex`Nếu nhân trực tiếp $A^{100} = A \cdot A \cdots A$ một trăm lần thì cả ngày cũng không xong! Nhưng khi thay $A = P D P^{-1}$, toàn bộ các cặp $P^{-1} P = I$ đứng kẹp ở giữa tự động triệt tiêu dây chuyền như quân bài domino: $(P D \cancel{P^{-1}})(\cancel{P} D \cancel{P^{-1}})\cdots(\cancel{P} D P^{-1}) = P D^n P^{-1}$! Mà lũy thừa của ma trận đường chéo $D^n$ chỉ đơn giản là mũ $n$ từng con số riêng lẻ trên đường chéo chính, rồi nhân hai đầu với $P$ và $P^{-1}$ là ra đáp số tổng quát cho mọi mũ $n$!`,
      miniExampleLatex: tex`D = \begin{pmatrix} 2 & 0 \\ 0 & -1 \end{pmatrix} \implies D^{2026} = \begin{pmatrix} 2^{2026} & 0 \\ 0 & (-1)^{2026} \end{pmatrix} = \begin{pmatrix} 2^{2026} & 0 \\ 0 & 1 \end{pmatrix}`,
      miniExampleNote: tex`Với ma trận đường chéo thì được lũy thừa từng phần tử trên đường chéo chính (TUYỆT ĐỐI KHÔNG làm vậy cho ma trận không chéo!).`,
      variants: [
        {
          title: 'Trường hợp ma trận đối xứng thực (Không cần tìm nghịch đảo, thay P⁻¹ bằng Qᵀ)',
          latex: tex`A = Q D Q^T \implies A^n = Q D^n Q^T`,
          note: tex`Nếu $A$ đối xứng thực, chéo hóa trực giao $A = Q D Q^T$ giúp tính $A^n = Q D^n Q^T$ mà không tốn công tìm $P^{-1}$!`
        },
        {
          title: 'Mở rộng cho Đa thức ma trận p(A) và Hàm mũ ma trận e^A',
          latex: tex`A = P D P^{-1} \implies p(A) = P \, p(D) \, P^{-1} = P \operatorname{diag}\big(p(\lambda_1), \dots, p(\lambda_k)\big) P^{-1}`,
          note: tex`Áp dụng cho mọi đa thức $p(x)$ và cả chuỗi lũy thừa $e^{tA} = P \operatorname{diag}(e^{\lambda_1 t}, \dots, e^{\lambda_k t}) P^{-1}$ dùng giải hệ phương trình vi phân tuyến tính!`
        },
        {
          title: 'Kiểm tra đáp án Aⁿ bằng cách thử n = 0 và n = 1',
          latex: tex`n = 0 \implies A^0 = I; \qquad n = 1 \implies A^1 = A`,
          note: tex`Mẹo sống còn phòng thi: sau khi nhân xong biểu thức $A^n$ chứa $\lambda_1^n, \lambda_2^n$, hãy thay $n = 0$ xem có ra đúng $\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$ và thay $n = 1$ xem có ra đúng đề bài $A$ không!`
        }
      ],
      patternRecognition: [
        tex`Đề bài yêu cầu tính $A^n$ tổng quát hoặc $A^{100}, A^{2025}, A^{2026}$ của một ma trận vuông cấp $2$ hoặc cấp $3$.`,
        tex`Câu b đi ngay sau câu a "Chéo hóa ma trận $A$": hễ câu a bắt chéo hóa thì 95% câu b là "Từ đó tính $A^n$".`,
        tex`Bài toán tìm công thức số hạng tổng quát của hệ dãy số truy hồi tuyến tính dạng $\begin{pmatrix} u_{n+1} \\ v_{n+1} \end{pmatrix} = A \begin{pmatrix} u_n \\ v_n \end{pmatrix} = A^n \begin{pmatrix} u_1 \\ v_1 \end{pmatrix}$.`
      ],
      patternKeywords: [
        'luy thua ma tran',
        'tinh A^n',
        'P D^n P^-1',
        'A^2025',
        'A^2026',
        'ung dung cheo hoa',
        'day truy hoi ma tran'
      ],
      examTips: [
        tex`Thủ thuật kiểm tra kết quả $A^n$ bất bại trong 5 giây: thay $n = 0$ vào biểu thức cuối cùng bạn vừa tính ra — nó PHẢI ra ma trận đơn vị $I$! Sau đó thay $n = 1$ — nó PHẢI ra lại đúng ma trận đề bài $A$! Khớp cả hai giá trị $n = 0, 1$ thì 100% bạn đã đạt điểm tuyệt đối!`,
        tex`Khi tính $P D^n P^{-1}$ mà $P^{-1} = \frac{1}{k} \tilde{P}$ có hệ số phân số $\frac{1}{k}$, hãy kéo hằng số $\frac{1}{k}$ ra ĐẦU TIÊN bên trái cùng để chỉ nhân các ma trận nguyên! Và giữ nguyên các lũy thừa như $2^n, 5^n, (-1)^n$ chứ tuyệt đối không gộp sai quy tắc lũy thừa kiểu $2 \cdot 5^n = 10^n$!`
      ],
      classicMistakes: [
        tex`Mũ $n$ trực tiếp từng phần tử của ma trận $A$ không chéo: viết $\begin{pmatrix} a & b \\ c & d \end{pmatrix}^n = \begin{pmatrix} a^n & b^n \\ c^n & d^n \end{pmatrix}$ — lỗi sai bị trừ sạch điểm không thương tiếc!`,
        tex`Rút từ $P^{-1} A P = D$ sang $A$ bị ngược chiều: nhớ kỹ nhân $P$ bên trái, nhân $P^{-1}$ bên phải của $P^{-1} A P = D$ ta thu được $A = P D P^{-1}$ (chứ KHÔNG PHẢI $A = P^{-1} D P$!), kéo theo $A^n = P D^n P^{-1}$!`,
        tex`Nhân gộp cơ số vào trong số mũ $n$: viết $3 \cdot 2^n = 6^n$ hoặc $(-1) \cdot (-1)^n = 1^n$ (đúng phải là $(-1)^{n+1}$!).`
      ],
      prerequisiteIds: [
        'pre-pow-basic-rules',
        'pre-arith-sign-mul',
        'pre-arith-sign-add',
        'tcc1-ch6-change-of-basis-similarity',
        'tcc1-ch7-characteristic-poly-eigen',
        'tcc1-ch7-diagonalization-process'
      ],
      relatedFormulaIds: [
        'tcc1-ch7-diagonalization-process',
        'tcc1-ch7-orthogonal-diagonalization'
      ],
      workedExamples: [
        {
          id: 'tcc1-ch7-ex-power-general-1',
          difficulty: 'trung-binh',
          title: 'Tính lũy thừa tổng quát Aⁿ của ma trận cấp 2 bằng chéo hóa',
          problemStatement: tex`Cho ma trận $A = \begin{pmatrix} 4 & -3 \\ 2 & -1 \end{pmatrix}$. Hãy chéo hóa ma trận $A$, từ đó tìm công thức tổng quát của ma trận lũy thừa $A^n$ với mọi số nguyên dương $n \in \mathbb{N}^*$.`,
          problemLatex: tex`A = \begin{pmatrix} 4 & -3 \\ 2 & -1 \end{pmatrix} \implies A^n = ? \quad (\forall n \in \mathbb{N}^*)`,
          goalSummary: 'Tìm hai trị riêng và hai vector riêng của A để lập P, D, P⁻¹ sao cho A = P D P⁻¹, nâng D lên lũy thừa Dⁿ, thực hiện hai bước nhân ma trận P · Dⁿ · P⁻¹ rồi thử lại tại n = 0 và n = 1.',
          finalAnswerLatex: tex`A^n = \begin{pmatrix} 3 \cdot 2^n - 2 & 3 - 3 \cdot 2^n \\ 2 \cdot 2^n - 2 & 3 - 2 \cdot 2^n \end{pmatrix} = \begin{pmatrix} 3 \cdot 2^n - 2 & 3(1 - 2^n) \\ 2^{n+1} - 2 & 3 - 2^{n+1} \end{pmatrix}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Lập và giải phương trình đặc trưng của A tìm các trị riêng',
              actionTag: 'Tìm trị riêng λ₁, λ₂',
              latex: tex`P(\lambda) = \lambda^2 - \hlA{(4 - 1)}\lambda + \hlA{(4(-1) - (-3)\cdot 2)} = \lambda^2 - 3\lambda + 2 = 0 \iff \begin{bmatrix} \lambda_1 = \hlR{1} \\ \lambda_2 = \hlR{2} \end{bmatrix}`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Vết $\operatorname{tr}(A) = 4 + (-1) = 3$, định thức $\det(A) = -4 - (-6) = -4 + 6 = 2$. Phương trình đặc trưng $\lambda^2 - 3\lambda + 2 = (\lambda - 1)(\lambda - 2) = 0$ có hai nghiệm $\lambda_1 = 1$ và $\lambda_2 = 2$.`,
              narrationText: 'Bước 1: Ma trận A có vết bằng 3 và định thức bằng âm 4 cộng 6 bằng 2, nên phương trình đặc trưng là lambda bình trừ 3 lambda cộng 2 bằng 0, giải ra hai trị riêng lambda 1 bằng 1 và lambda 2 bằng 2.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch7-characteristic-poly-eigen',
                  role: 'prerequisite',
                  whyUsed: 'Tìm hai trị riêng thực phân biệt của A.',
                  mappings: [
                    { symbolLatex: tex`\lambda_1, \lambda_2`, expressionLatex: tex`1, 2` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Bài toán tính Aⁿ với số mũ n tổng quát.',
                whyThisStep: 'Xuất hiện trị riêng λ₁ = 1 là tín hiệu siêu đẹp vì 1ⁿ = 1 với mọi n!',
                pitfallToAvoid: 'Cẩn thận det(A) = 4(-1) - (-3)(2) = -4 + 6 = +2.'
              }
            },
            {
              stepIndex: 2,
              title: 'Tìm hai vector riêng cơ sở v₁ (ứng với λ₁ = 1) và v₂ (ứng với λ₂ = 2)',
              actionTag: 'Tìm v₁ và v₂',
              latex: tex`\begin{cases} \lambda_1 = 1 \implies (A - I)v = 0 \iff 3x_1 - 3x_2 = 0 \iff x_1 = x_2 \implies v_1 = \hlR{(1, 1)^T} \\ \lambda_2 = 2 \implies (A - 2I)v = 0 \iff 2x_1 - 3x_2 = 0 \iff 2x_1 = 3x_2 \implies v_2 = \hlR{(3, 2)^T} \end{cases}`,
              transitionLabel: 'Giải hai hệ (A − I)v = 0 và (A − 2I)v = 0',
              explanation: tex`Với $\lambda_1 = 1$: $3x_1 - 3x_2 = 0 \Rightarrow$ chọn $v_1 = (1, 1)^T$. Với $\lambda_2 = 2$: $2x_1 - 3x_2 = 0 \Rightarrow$ chọn $x_1 = 3, x_2 = 2$ được $v_2 = (3, 2)^T$ hoàn toàn không dính phân số!`,
              narrationText: 'Bước 2: Giải hệ với lambda 1 bằng 1 được x1 bằng x2, chọn v1 là 1, 1. Giải hệ với lambda 2 bằng 2 được 2 x1 bằng 3 x2, chọn x1 bằng 3, x2 bằng 2 được v2 là 3, 2.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch7-characteristic-poly-eigen',
                  role: 'prerequisite',
                  whyUsed: 'Tìm hai vector riêng độc lập tuyến tính làm các cột của P.',
                  mappings: [
                    { symbolLatex: tex`v_1 \in E_1`, expressionLatex: tex`(1, 1)^T` },
                    { symbolLatex: tex`v_2 \in E_2`, expressionLatex: tex`(3, 2)^T` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Phương trình 2x₁ = 3x₂.',
                whyThisStep: 'Mẹo đặt chéo hệ số: gặp 2x₁ = 3x₂ thì cho x₁ = 3 và x₂ = 2 là khớp ngay 2·3 = 3·2 mà không bị lẻ phân số 3/2!',
                pitfallToAvoid: 'Đừng nhầm thành x₁ = 2, x₂ = 3 (thử lại 2(2) - 3(3) = -5 ≠ 0!).'
              }
            },
            {
              stepIndex: 3,
              title: 'Lập ma trận P, D và tính ma trận nghịch đảo P⁻¹',
              actionTag: 'Lập P, D và P⁻¹',
              latex: tex`P = \begin{pmatrix} 1 & 3 \\ 1 & 2 \end{pmatrix}, \quad D = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}, \quad \det(P) = 2 - 3 = \hlA{-1} \implies P^{-1} = \frac{1}{-1}\begin{pmatrix} 2 & -3 \\ -1 & 1 \end{pmatrix} = \hlR{\begin{pmatrix} -2 & 3 \\ 1 & -1 \end{pmatrix}}`,
              transitionLabel: 'Tính P⁻¹ với det(P) = −1',
              explanation: tex`Ta có $\det(P) = 1 \cdot 2 - 3 \cdot 1 = -1$. Đổi chỗ đường chéo chính $(1 \leftrightarrow 2)$, đổi dấu đường chéo phụ thành $\begin{pmatrix} 2 & -3 \\ -1 & 1 \end{pmatrix}$ rồi nhân với $\frac{1}{-1} = -1$ (đảo dấu cả 4 ô) thu được $P^{-1} = \begin{pmatrix} -2 & 3 \\ 1 & -1 \end{pmatrix}$.`,
              narrationText: 'Bước 3: Dựng P từ hai cột v1, v2 và ma trận chéo D có đường chéo 1, 2. Định thức của P bằng âm 1 nên ta tìm được ma trận P nghịch đảo gồm dòng trên là âm 2, 3 và dòng dưới là 1, âm 1.',
              durationMs: 5000,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch7-diagonalization-process',
                  role: 'prerequisite',
                  whyUsed: 'Xác định bộ ba P, D, P⁻¹ thỏa mãn A = P D P⁻¹.',
                  mappings: [
                    { symbolLatex: tex`P`, expressionLatex: tex`\begin{pmatrix} 1 & 3 \\ 1 & 2 \end{pmatrix}` },
                    { symbolLatex: tex`P^{-1}`, expressionLatex: tex`\begin{pmatrix} -2 & 3 \\ 1 & -1 \end{pmatrix}` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'det(P) = -1 (mang dấu âm!).',
                whyThisStep: 'Nhân luôn dấu trừ của 1/(-1) vào trong 4 phần tử của P⁻¹ giúp các bước nhân phía sau không bị vướng dấu trừ đứng ngoài ma trận!',
                pitfallToAvoid: 'Kiểm tra nhanh P · P⁻¹: dòng 1 nhân cột 1 là 1(-2) + 3(1) = 1; dòng 1 nhân cột 2 là 1(3) + 3(-1) = 0, chuẩn xác!'
              }
            },
            {
              stepIndex: 4,
              title: 'Tính lũy thừa ma trận đường chéo Dⁿ và thiết lập Aⁿ = P Dⁿ P⁻¹',
              actionTag: 'Tính Dⁿ & lập P Dⁿ P⁻¹',
              latex: tex`D^n = \begin{pmatrix} \hlT{1^n} & 0 \\ 0 & \hlT{2^n} \end{pmatrix} = \begin{pmatrix} \hlR{1} & 0 \\ 0 & \hlR{2^n} \end{pmatrix} \implies A^n = P D^n P^{-1} = \begin{pmatrix} 1 & 3 \\ 1 & 2 \end{pmatrix} \begin{pmatrix} 1 & 0 \\ 0 & 2^n \end{pmatrix} \begin{pmatrix} -2 & 3 \\ 1 & -1 \end{pmatrix}`,
              transitionLabel: 'Nâng lũy thừa n từng phần tử trên đường chéo D',
              explanation: tex`Với mọi $n \in \mathbb{N}^*$, $1^n = 1$ nên $D^n = \begin{pmatrix} 1 & 0 \\ 0 & 2^n \end{pmatrix}$. Thay vào công thức triệt tiêu domino $A^n = (P D P^{-1})^n = P D^n P^{-1}$.`,
              narrationText: 'Bước 4: Nâng lũy thừa mũ n cho ma trận chéo D được đường chéo gồm 1 mũ n bằng 1 và 2 mũ n, sau đó lắp vào công thức A mũ n bằng P nhân D mũ n nhân P nghịch đảo.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch7-matrix-power-via-diag',
                  role: 'primary',
                  whyUsed: 'Áp dụng công thức cốt lõi Aⁿ = P Dⁿ P⁻¹.',
                  mappings: [
                    { symbolLatex: tex`D^n`, expressionLatex: tex`\begin{pmatrix} 1 & 0 \\ 0 & 2^n \end{pmatrix}` }
                  ]
                },
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: 'Tính chất 1ⁿ = 1 với mọi số mũ n.',
                  mappings: [
                    { symbolLatex: tex`1^n`, expressionLatex: tex`1` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Đã có P, D, P⁻¹ từ phép chéo hóa A = P D P⁻¹.',
                whyThisStep: 'Luôn kiểm tra P đứng bên TRÁI và P⁻¹ đứng bên PHẢI trong Aⁿ = P Dⁿ P⁻¹!',
                pitfallToAvoid: 'Nếu lắp nhầm thành P⁻¹ Dⁿ P thì ngay khi thử n = 1 ở bước cuối bạn sẽ phát hiện ra nó không bằng A!'
              }
            },
            {
              stepIndex: 5,
              title: 'Thực hiện phép nhân cặp ma trận đầu tiên (P · Dⁿ)',
              actionTag: 'Nhân P · Dⁿ',
              latex: tex`P \cdot D^n = \begin{pmatrix} 1 & 3 \\ 1 & 2 \end{pmatrix} \begin{pmatrix} \hlA{1} & 0 \\ 0 & \hlA{2^n} \end{pmatrix} = \begin{pmatrix} \hlR{1} & \hlR{3 \cdot 2^n} \\ \hlR{1} & \hlR{2 \cdot 2^n} \end{pmatrix}`,
              transitionLabel: 'Nhân cột 1 của P với 1, nhân cột 2 của P với 2ⁿ',
              explanation: tex`Nhân một ma trận bên phải với ma trận đường chéo $\operatorname{diag}(1, 2^n)$ cực nhanh: cột 1 nhân với $1$ giữ nguyên $(1, 1)^T$, cột 2 nhân với $2^n$ thành $(3 \cdot 2^n, \; 2 \cdot 2^n)^T$.`,
              narrationText: 'Bước 5: Nhân hai ma trận đầu P nhân D mũ n: cột thứ nhất nhân với 1 giữ nguyên là 1, 1; cột thứ hai nhân với 2 mũ n được 3 nhân 2 mũ n và 2 nhân 2 mũ n.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch7-matrix-power-via-diag',
                  role: 'primary',
                  whyUsed: 'Tính tích trung gian P · Dⁿ.',
                  mappings: [
                    { symbolLatex: tex`P D^n`, expressionLatex: tex`\begin{pmatrix} 1 & 3\cdot 2^n \\ 1 & 2\cdot 2^n \end{pmatrix}` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Nhân P với ma trận đường chéo Dⁿ.',
                whyThisStep: 'Để nguyên 2 · 2ⁿ (hoặc viết 2^{n+1}) nhưng tuyệt đối KHÔNG viết 3 · 2ⁿ thành 6ⁿ!',
                pitfallToAvoid: 'Lỗi đại số sơ cấp: 3 · 2ⁿ ≠ 6ⁿ (vì số mũ n chỉ nằm trên cơ số 2, không nằm trên số 3!).'
              }
            },
            {
              stepIndex: 6,
              title: 'Nhân tiếp với P⁻¹ ở bên phải để thu được biểu thức tổng quát của Aⁿ',
              actionTag: 'Nhân (P Dⁿ) · P⁻¹',
              latex: tex`A^n = \begin{pmatrix} 1 & 3 \cdot 2^n \\ 1 & 2 \cdot 2^n \end{pmatrix} \begin{pmatrix} -2 & 3 \\ 1 & -1 \end{pmatrix} = \begin{pmatrix} \hlR{3 \cdot 2^n - 2} & \hlR{3 - 3 \cdot 2^n} \\ \hlR{2^{n+1} - 2} & \hlR{3 - 2^{n+1}} \end{pmatrix}`,
              transitionLabel: 'Nhân dòng của (PDⁿ) với cột của P⁻¹ và dùng 2·2ⁿ = 2ⁿ⁺¹',
              explanation: tex`Dòng 1 nhân cột 1: $1(-2) + (3 \cdot 2^n)(1) = 3 \cdot 2^n - 2$; dòng 1 nhân cột 2: $1(3) + (3 \cdot 2^n)(-1) = 3 - 3 \cdot 2^n$; dòng 2 nhân cột 1: $-2 + 2 \cdot 2^n = 2^{n+1} - 2$; dòng 2 nhân cột 2: $3 - 2 \cdot 2^n = 3 - 2^{n+1}$ (áp dụng $2^1 \cdot 2^n = 2^{n+1}$).`,
              narrationText: 'Bước 6: Nhân ma trận trung gian với P nghịch đảo ở bên phải và gom 2 nhân 2 mũ n thành 2 mũ n cộng 1, ta thu được biểu thức hoàn chỉnh của ma trận A mũ n.',
              durationMs: 5200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch7-matrix-power-via-diag',
                  role: 'primary',
                  whyUsed: 'Hoàn tất tích ba ma trận Aⁿ = (P Dⁿ) P⁻¹.',
                  mappings: [
                    { symbolLatex: tex`A^n`, expressionLatex: tex`\begin{pmatrix} 3\cdot 2^n - 2 & 3 - 3\cdot 2^n \\ 2^{n+1} - 2 & 3 - 2^{n+1} \end{pmatrix}` }
                  ]
                },
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: 'Nhân hai lũy thừa cùng cơ số 2: 2¹ · 2ⁿ = 2^{n+1}.',
                  mappings: [
                    { symbolLatex: tex`a^1 \cdot a^n`, expressionLatex: tex`2 \cdot 2^n = 2^{n+1}` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Hoàn thành cả 4 ô của ma trận Aⁿ.',
                whyThisStep: 'Với cùng cơ số 2 thì 2 · 2ⁿ gộp được thành 2^{n+1} rất gọn đẹp.',
                pitfallToAvoid: 'Chưa vội nộp bài — hãy qua Bước 7 thử n = 0 và n = 1 trong 5 giây!'
              }
            },
            {
              stepIndex: 7,
              title: 'Thử lại chốt chặn an toàn tuyệt đối tại n = 0 và n = 1',
              actionTag: 'Kiểm chứng n = 0, n = 1',
              latex: tex`\begin{cases} n = 0: & \begin{pmatrix} 3\cdot 1 - 2 & 3 - 3\cdot 1 \\ 2^1 - 2 & 3 - 2^1 \end{pmatrix} = \hlR{\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = I} \\ n = 1: & \begin{pmatrix} 3\cdot 2 - 2 & 3 - 3\cdot 2 \\ 2^2 - 2 & 3 - 2^2 \end{pmatrix} = \hlR{\begin{pmatrix} 4 & -3 \\ 2 & -1 \end{pmatrix} = A} \end{cases}`,
              transitionLabel: 'Thay n = 0 ra I và thay n = 1 ra đúng A',
              explanation: tex`Thay $n = 0$ ra khít ma trận đơn vị $I$; thay $n = 1$ ra khít lại đề bài $A = \begin{pmatrix} 4 & -3 \\ 2 & -1 \end{pmatrix}$! Cả hai phép kiểm chứng đều trùng khớp $100\%$, đảm bảo đáp số không thể sai dù chỉ một dấu trừ!`,
              narrationText: 'Bước 7: Kiểm tra lại bằng cách thay n bằng 0 thu được đúng ma trận đơn vị I, và thay n bằng 1 thu được đúng ma trận A ban đầu của đề bài. Đáp án chính xác một trăm phần trăm.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch7-matrix-power-via-diag',
                  role: 'primary',
                  whyUsed: 'Phép thử đặc trị n = 0 (A⁰ = I) và n = 1 (A¹ = A) xác nhận tính đúng đắn của công thức Aⁿ.',
                  mappings: [
                    { symbolLatex: tex`A^0`, expressionLatex: tex`I_2` },
                    { symbolLatex: tex`A^1`, expressionLatex: tex`A` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Biểu thức chứa n của cả 4 phần tử ma trận.',
                whyThisStep: 'Thử n = 0 kiểm tra được P·P⁻¹ = I; thử n = 1 kiểm tra được P·D·P⁻¹ = A!',
                pitfallToAvoid: 'Nếu thay n = 1 mà bị chuyển vị hoặc sai một ô, quay lại Bước 3 kiểm tra dấu của P⁻¹ ngay!'
              }
            }
          ]
        },
        {
          id: 'tcc1-ch7-ex-power-orth-2026-2',
          difficulty: 'de',
          title: 'Dùng chéo hóa trực giao Aⁿ = Q Dⁿ Qᵀ tính nhanh A²⁰²⁶ của ma trận đối xứng',
          problemStatement: tex`Sử dụng chéo hóa trực giao $A^n = Q D^n Q^T$ (không cần tìm nghịch đảo!), hãy tính lũy thừa bậc cao $A^{2026}$ của ma trận đối xứng $A = \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$.`,
          problemLatex: tex`A = \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix} \implies A^{2026} = ?`,
          goalSummary: 'Tìm nhanh hai trị riêng λ₁ = −1, λ₂ = 3 và cơ sở trực chuẩn lập Q, dùng Q⁻¹ = Qᵀ để viết A²⁰²⁶ = Q · diag((−1)²⁰²⁶, 3²⁰²⁶) · Qᵀ và nhân thu gọn kết quả.',
          finalAnswerLatex: tex`A^{2026} = \frac{1}{2}\begin{pmatrix} 3^{2026} + 1 & 3^{2026} - 1 \\ 3^{2026} - 1 & 3^{2026} + 1 \end{pmatrix}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Giải phương trình đặc trưng của ma trận đối xứng A tìm hai trị riêng',
              actionTag: 'Tìm trị riêng λ₁, λ₂',
              latex: tex`A^T = A; \quad P(\lambda) = \lambda^2 - \hlA{2}\lambda + \hlA{(1 - 4)} = \lambda^2 - 2\lambda - 3 = (\lambda + 1)(\lambda - 3) = 0 \iff \begin{bmatrix} \lambda_1 = \hlR{-1} \\ \lambda_2 = \hlR{3} \end{bmatrix}`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Vết $\operatorname{tr}(A) = 1 + 1 = 2$, định thức $\det(A) = 1 - 4 = -3$. Giải $\lambda^2 - 2\lambda - 3 = 0$ được $\lambda_1 = -1$ và $\lambda_2 = 3$.`,
              narrationText: 'Bước 1: Ma trận A đối xứng có vết bằng 2 và định thức bằng âm 3, giải phương trình đặc trưng tìm được hai trị riêng là lambda 1 bằng âm 1 và lambda 2 bằng 3.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch7-characteristic-poly-eigen',
                  role: 'prerequisite',
                  whyUsed: 'Xác định hai trị riêng của A.',
                  mappings: [
                    { symbolLatex: tex`\lambda_1, \lambda_2`, expressionLatex: tex`-1, 3` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Ma trận đối xứng Aᵀ = A cần tính mũ 2026.',
                whyThisStep: 'Nhận ra A đối xứng giúp ta dùng Qᵀ thay cho P⁻¹, tiết kiệm toàn bộ bước tìm ma trận nghịch đảo!',
                pitfallToAvoid: 'Nhẩm Vi-ét: -1 + 3 = 2 và (-1)·3 = -3 khớp tuyệt đối.'
              }
            },
            {
              stepIndex: 2,
              title: 'Tìm hai vector riêng trực giao và chuẩn hóa để lập ma trận trực giao Q',
              actionTag: 'Lập ma trận trực giao Q',
              latex: tex`\begin{cases} \lambda_1 = -1 \implies v_1 = (1, -1)^T \implies e_1 = \frac{1}{\sqrt{2}}(1, -1)^T \\ \lambda_2 = 3 \implies v_2 = (1, 1)^T \implies e_2 = \frac{1}{\sqrt{2}}(1, 1)^T \end{cases} \implies Q = \hlR{\frac{1}{\sqrt{2}}\begin{pmatrix} 1 & 1 \\ -1 & 1 \end{pmatrix}}`,
              transitionLabel: 'Chuẩn hóa v₁, v₂ với chuẩn √2 và rút 1/√2 ra ngoài Q',
              explanation: tex`Với $\lambda_1 = -1$: $2x_1 + 2x_2 = 0 \Rightarrow v_1 = (1, -1)^T$; với $\lambda_2 = 3$: $-2x_1 + 2x_2 = 0 \Rightarrow v_2 = (1, 1)^T$. Cả hai có chuẩn $\sqrt{2}$; rút nhân tử chung $\frac{1}{\sqrt{2}}$ ra ngoài ma trận $Q$ giúp các số bên trong đều là $\pm 1$ siêu gọn!`,
              narrationText: 'Bước 2: Tìm hai vector riêng 1, âm 1 và 1, 1 có cùng độ dài căn 2. Chia cho căn 2 và đặt thừa số 1 trên căn 2 ra trước, ta thu được ma trận trực giao Q.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch7-orthogonal-diagonalization',
                  role: 'prerequisite',
                  whyUsed: 'Xây dựng ma trận trực giao Q và D = diag(-1, 3) thỏa mãn A = Q D Q^T.',
                  mappings: [
                    { symbolLatex: tex`Q`, expressionLatex: tex`\frac{1}{\sqrt{2}}\begin{pmatrix} 1 & 1 \\ -1 & 1 \end{pmatrix}` },
                    { symbolLatex: tex`Q^T`, expressionLatex: tex`\frac{1}{\sqrt{2}}\begin{pmatrix} 1 & -1 \\ 1 & 1 \end{pmatrix}` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Cả hai cột của Q đều có mẫu số căn 2.',
                whyThisStep: 'Đặt 1/căn 2 ra ngoài để khi nhân Q với Qᵀ thì (1/căn 2)·(1/căn 2) biến ngay thành 1/2 (biến mất hoàn toàn dấu căn!).',
                pitfallToAvoid: 'Khi lấy chuyển vị Qᵀ, nhớ đổi dòng thành cột: dòng 1 (1, 1) thành cột 1, dòng 2 (-1, 1) thành cột 2!'
              }
            },
            {
              stepIndex: 3,
              title: 'Tính ma trận đường chéo lũy thừa chẵn D²⁰²⁶',
              actionTag: 'Tính D²⁰²⁶',
              latex: tex`D = \begin{pmatrix} -1 & 0 \\ 0 & 3 \end{pmatrix} \implies D^{2026} = \begin{pmatrix} \hlT{(-1)^{2026}} & 0 \\ 0 & \hlT{3^{2026}} \end{pmatrix} = \begin{pmatrix} \hlR{1} & 0 \\ 0 & \hlR{3^{2026}} \end{pmatrix}`,
              transitionLabel: 'Vì 2026 là số chẵn nên (−1)²⁰²⁶ = +1',
              explanation: tex`Số $2026$ là số nguyên dương chẵn nên $(-1)^{2026} = +1$, do đó $D^{2026} = \begin{pmatrix} 1 & 0 \\ 0 & 3^{2026} \end{pmatrix}$.`,
              narrationText: 'Bước 3: Nâng ma trận đường chéo D lên mũ 2026: vì 2026 là số mũ chẵn nên âm 1 mũ 2026 bằng dương 1, phần tử thứ hai là 3 mũ 2026.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch7-matrix-power-via-diag',
                  role: 'primary',
                  whyUsed: 'Lũy thừa từng phần tử đường chéo của D.',
                  mappings: [
                    { symbolLatex: tex`\lambda_1^{2026}`, expressionLatex: tex`(-1)^{2026} = 1` },
                    { symbolLatex: tex`\lambda_2^{2026}`, expressionLatex: tex`3^{2026}` }
                  ]
                },
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: 'Số âm nâng lên lũy thừa bậc chẵn luôn bằng số dương: (-1)^{2k} = 1.',
                  mappings: [
                    { symbolLatex: tex`(-1)^{2026}`, expressionLatex: tex`1` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Cơ số -1 với số mũ lớn (2025 hay 2026).',
                whyThisStep: 'Xét tính chẵn/lẻ của số mũ: chẵn ra +1, lẻ (như 2025) ra -1!',
                pitfallToAvoid: 'Đừng viết -1^{2026} = -1 (thiếu ngoặc đơn quanh -1 làm sai dấu!).'
              }
            },
            {
              stepIndex: 4,
              title: 'Lắp vào công thức A²⁰²⁶ = Q D²⁰²⁶ Qᵀ và gộp hai thừa số 1/√2 thành 1/2',
              actionTag: 'Lập tích Q D²⁰²⁶ Qᵀ',
              latex: tex`A^{2026} = Q D^{2026} Q^T = \left(\hlT{\frac{1}{\sqrt{2}} \cdot \frac{1}{\sqrt{2}}}\right) \begin{pmatrix} 1 & 1 \\ -1 & 1 \end{pmatrix} \begin{pmatrix} 1 & 0 \\ 0 & 3^{2026} \end{pmatrix} \begin{pmatrix} 1 & -1 \\ 1 & 1 \end{pmatrix} = \hlR{\frac{1}{2}} \begin{pmatrix} 1 & 1 \\ -1 & 1 \end{pmatrix} \begin{pmatrix} 1 & 0 \\ 0 & 3^{2026} \end{pmatrix} \begin{pmatrix} 1 & -1 \\ 1 & 1 \end{pmatrix}`,
              transitionLabel: 'Đưa hai hằng số 1/√2 về đầu nhân nhau thành 1/2',
              explanation: tex`Hằng số vô hướng giao hoán với phép nhân ma trận nên $\frac{1}{\sqrt{2}} \cdot \frac{1}{\sqrt{2}} = \frac{1}{2}$ được đưa ra đầu tiên, bên trong chỉ còn tích ba ma trận nguyên!`,
              narrationText: 'Bước 4: Lắp vào công thức Q nhân D mũ 2026 nhân Q chuyển vị, gom hai hệ số 1 trên căn 2 ở hai đầu nhân nhau thành 1 phần 2 đứng ngoài tích ba ma trận.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch7-matrix-power-via-diag',
                  role: 'primary',
                  whyUsed: 'Biến thể lũy thừa cho ma trận đối xứng Aⁿ = Q Dⁿ Q^T.',
                  mappings: [
                    { symbolLatex: tex`Q^{-1}`, expressionLatex: tex`Q^T` }
                  ]
                },
                {
                  formulaId: 'pre-rad-nth-rules',
                  role: 'prerequisite',
                  whyUsed: 'Nhân hai căn bậc hai giống nhau: căn(2) · căn(2) = 2.',
                  mappings: [
                    { symbolLatex: tex`\frac{1}{\sqrt{2}} \cdot \frac{1}{\sqrt{2}}`, expressionLatex: tex`\frac{1}{2}` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Hai hệ số 1/căn 2 ở Q và Qᵀ.',
                whyThisStep: 'Triệt tiêu sạch căn thức ngay từ đầu để các phép nhân ma trận tiếp theo nhẹ như lông hồng!',
                pitfallToAvoid: 'Chú ý ma trận bên phải cùng là Qᵀ = [[1, -1], [1, 1]], đã đổi vị trí dấu trừ so với Q!'
              }
            },
            {
              stepIndex: 5,
              title: 'Nhân cặp ma trận bên trái với D²⁰²⁶',
              actionTag: 'Nhân hai ma trận đầu',
              latex: tex`A^{2026} = \frac{1}{2} \begin{pmatrix} \hlR{1} & \hlR{3^{2026}} \\ \hlR{-1} & \hlR{3^{2026}} \end{pmatrix} \begin{pmatrix} 1 & -1 \\ 1 & 1 \end{pmatrix}`,
              transitionLabel: 'Nhân cột 1 với 1 và cột 2 với 3²⁰²⁶',
              explanation: tex`Cột 1 của $\begin{pmatrix} 1 & 1 \\ -1 & 1 \end{pmatrix}$ nhân với $1$ giữ nguyên $(1, -1)^T$; cột 2 nhân với $3^{2026}$ thành $(3^{2026}, 3^{2026})^T$.`,
              narrationText: 'Bước 5: Nhân ma trận đầu với ma trận chéo: cột 1 giữ nguyên là 1, âm 1; cột 2 nhân với 3 mũ 2026.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch7-matrix-power-via-diag',
                  role: 'primary',
                  whyUsed: 'Tính tích trung gian trước khi nhân với Q^T.',
                  mappings: [
                    { symbolLatex: tex`\text{Cột } 2 \times 3^{2026}`, expressionLatex: tex`(3^{2026}, 3^{2026})^T` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Tích với ma trận đường chéo.',
                whyThisStep: 'Tách từng cặp nhân giúp không nhầm dấu trừ của ô (2, 1).',
                pitfallToAvoid: 'Giữ nguyên hệ số 1/2 ở phía trước.'
              }
            },
            {
              stepIndex: 6,
              title: 'Nhân nốt với ma trận cuối và kiểm tra tính đối xứng của A²⁰²⁶',
              actionTag: 'Nhân nốt & kết luận',
              latex: tex`A^{2026} = \frac{1}{2} \begin{pmatrix} \hlT{1 + 3^{2026}} & \hlT{-1 + 3^{2026}} \\ \hlT{-1 + 3^{2026}} & \hlT{1 + 3^{2026}} \end{pmatrix} = \hlR{\frac{1}{2} \begin{pmatrix} 3^{2026} + 1 & 3^{2026} - 1 \\ 3^{2026} - 1 & 3^{2026} + 1 \end{pmatrix}}`,
              transitionLabel: 'Nhân dòng với cột và sắp xếp gọn',
              explanation: tex`Nhân dòng với cột: ô $(1,1)$ là $1(1) + 3^{2026}(1) = 3^{2026} + 1$; ô $(1,2)$ là $1(-1) + 3^{2026}(1) = 3^{2026} - 1$; ô $(2,1)$ là $(-1)(1) + 3^{2026}(1) = 3^{2026} - 1$; ô $(2,2)$ là $(-1)(-1) + 3^{2026}(1) = 3^{2026} + 1$. Kiểm tra nhanh với mũ chẵn $n = 2$: $\frac{1}{2}\begin{pmatrix} 10 & 8 \\ 8 & 10 \end{pmatrix} = \begin{pmatrix} 5 & 4 \\ 4 & 5 \end{pmatrix} = A^2$, khớp tuyệt đối!`,
              narrationText: 'Bước 6: Thực hiện phép nhân ma trận cuối cùng, ta thu được A mũ 2026 bằng 1 phần 2 nhân với ma trận đối xứng có đường chéo chính là 3 mũ 2026 cộng 1 và đường chéo phụ là 3 mũ 2026 trừ 1.',
              durationMs: 5000,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch7-matrix-power-via-diag',
                  role: 'primary',
                  whyUsed: 'Kết luận ma trận lũy thừa bậc cao A²⁰²⁶.',
                  mappings: [
                    { symbolLatex: tex`A^{2026}`, expressionLatex: tex`\frac{1}{2}\begin{pmatrix} 3^{2026} + 1 & 3^{2026} - 1 \\ 3^{2026} - 1 & 3^{2026} + 1 \end{pmatrix}` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Ma trận gốc A đối xứng nên Aⁿ cũng BẮT BUỘC phải là ma trận đối xứng!',
                whyThisStep: 'Nhìn kết quả có đường chéo phụ bằng nhau (3²⁰²⁶ - 1) và thử mũ chẵn nhỏ n = 2 khớp A² = [[5, 4], [4, 5]] là yên tâm 100%!',
                pitfallToAvoid: 'Ở đây ta đã thay (-1)²⁰²⁶ = +1 cho số mũ chẵn nên khi thử lại phải thử với số mũ CHẴN (n = 0 hoặc n = 2)!'
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc1-ch7-q-pow-1',
          question: tex`Giả sử ma trận vuông $A$ thỏa mãn đẳng thức chéo hóa $P^{-1} A P = D$, trong đó $D$ là ma trận đường chéo. Công thức ĐÚNG để tính lũy thừa $A^n$ ($n \in \mathbb{N}^*$) là gì?`,
          options: [
            tex`A^n = P^{-1} D^n P`,
            tex`A^n = P D^n P^{-1}`,
            tex`A^n = P^n D^n (P^{-1})^n`,
            tex`A^n = D^n`
          ],
          correctIndex: 1,
          explanation: tex`Từ $P^{-1} A P = D$, nhân $P$ vào bên trái và nhân $P^{-1}$ vào bên phải hai vế ta được $A = P D P^{-1}$ (KHÔNG phải $P^{-1} D P$!). Do đó $A^n = (P D P^{-1})(P D P^{-1})\cdots(P D P^{-1}) = P D^n P^{-1}$.`
        },
        {
          id: 'tcc1-ch7-q-pow-2',
          question: tex`Cho ma trận vuông $A$ cấp $2$ có hai trị riêng là $\lambda_1 = -1$ và $\lambda_2 = 2$. Tổng các phần tử trên đường chéo chính (vết) của ma trận lũy thừa $\operatorname{tr}(A^{10})$ bằng bao nhiêu?`,
          options: [
            tex`1023`,
            tex`1025`,
            tex`1`,
            tex`10`
          ],
          correctIndex: 1,
          explanation: tex`Vì $A$ có $2$ trị riêng phân biệt nên $A = P \operatorname{diag}(-1, 2) P^{-1} \implies A^{10} = P \operatorname{diag}((-1)^{10}, 2^{10}) P^{-1} = P \operatorname{diag}(1, 1024) P^{-1}$. Do hai ma trận đồng dạng có cùng vết nên $\operatorname{tr}(A^{10}) = \operatorname{tr}(D^{10}) = 1 + 1024 = 1025$!`
        }
      ]
    }
  ];

  if (typeof window !== 'undefined' && window.MathRegistry) {
    window.MathRegistry.registerFormulas(FORMULAS);
  }
})();
