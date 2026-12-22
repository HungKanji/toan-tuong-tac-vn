(function () {
  'use strict';
  const tex = String.raw;

  const FORMULAS = [
    // =========================================================================
    // 1. BIỂU DIỄN MA TRẬN ĐỐI XỨNG CỦA DẠNG TOÀN PHƯƠNG Q(x) = x^T A x
    // =========================================================================
    {
      id: 'tcc1-ch8-quadratic-form-matrix',
      kind: 'main',
      courseId: 'tcc1',
      chapterId: 'tcc1-ch8-quadratic-forms',
      order: 1,
      title: 'Biểu diễn Ma trận đối xứng của Dạng toàn phương Q(x) = xᵀ A x',
      shortTitle: 'Ma trận của dạng toàn phương',
      level: 'co-ban',
      universityTopic: 'Đại số tuyến tính — Dạng toàn phương & Ma trận đối xứng liên kết',
      formulaLatex: tex`Q(x_1, \dots, x_n) = \sum_{i=1}^{n} a_{ii} x_i^2 + 2 \sum_{1 \le i < j \le n} a_{ij} x_i x_j = x^T A x, \qquad A = (a_{ij})_{n \times n} \text{ với } a_{ij} = a_{ji}`,
      conditionsLatex: tex`x = (x_1, x_2, \dots, x_n)^T \in \mathbb{R}^n; \text{ mọi hạng tử của } Q(x) \text{ đều phải thuần nhất bậc } 2`,
      plainLanguage: tex`Dạng toàn phương là một đa thức nhiều biến mà MỌI số hạng đều có tổng bậc bằng $2$ (chỉ gồm các bình phương $x_i^2$ và các tích chéo $x_i x_j$, không có bậc $1$ hay số tự do!). Để "gói" đa thức này vào một ma trận đối xứng $A$ duy nhất sao cho $Q(x) = x^T A x$, quy tắc cực kỳ dễ nhớ: hệ số của các bình phương $x_i^2$ đặt NGUYÊN VẸN lên đường chéo chính $a_{ii}$; còn hệ số của mỗi tích chéo $x_i x_j$ ($i \neq j$) phải **CHIA ĐÔI** rồi chia đều cho hai ô đối xứng $a_{ij} = a_{ji}$!`,
      miniExampleLatex: tex`Q(x_1, x_2) = 3x_1^2 - 6x_1 x_2 + 5x_2^2 = \begin{pmatrix} x_1 & x_2 \end{pmatrix} \begin{pmatrix} 3 & -3 \\ -3 & 5 \end{pmatrix} \begin{pmatrix} x_1 \\ x_2 \end{pmatrix}`,
      miniExampleNote: tex`Hệ số tích chéo $-6x_1 x_2$ được chia đôi thành $-3$ và $-3$ đặt đối xứng ở hai ô $(1, 2)$ và $(2, 1)$.`,
      variants: [
        {
          title: 'Ma trận tường minh của dạng toàn phương 3 biến (Dạng thi chuẩn)',
          latex: tex`Q = \alpha x_1^2 + \beta x_2^2 + \gamma x_3^2 + 2a x_1 x_2 + 2b x_1 x_3 + 2c x_2 x_3 \iff A = \begin{pmatrix} \alpha & a & b \\ a & \beta & c \\ b & c & \gamma \end{pmatrix}`,
          note: tex`Nếu hệ số tích chéo là số lẻ (ví dụ $+3x_1 x_3$) thì chia đôi ra phân số: $a_{13} = a_{31} = \frac{3}{2}$.`
        },
        {
          title: 'Luật biến đổi ma trận của dạng toàn phương khi đổi biến tuyến tính x = P y',
          latex: tex`x = P y \implies Q = x^T A x = (P y)^T A (P y) = y^T (\underbrace{P^T A P}_{B}) y`,
          note: tex`Khác với ánh xạ tuyến tính dùng $P^{-1} A P$ (đồng dạng), dạng toàn phương biến đổi theo công thức **$B = P^T A P$** (gọi là hai ma trận **tương hợp / congruent**)!`
        },
        {
          title: 'Hạng của dạng toàn phương rank(Q)',
          latex: tex`\operatorname{rank}(Q) = \operatorname{rank}(A) \quad (\text{bất biến qua mọi phép đổi biến khả nghịch } x = P y, \; \det P \neq 0)`,
          note: tex`Hạng của dạng toàn phương chính bằng hạng của ma trận đối xứng $A$ biểu diễn nó.`
        }
      ],
      patternRecognition: [
        tex`Đề bài cho biểu thức bậc hai $Q(x_1, x_2, x_3)$ và yêu cầu viết ma trận của dạng toàn phương trong cơ sở chính tắc (hoặc tìm hạng của dạng toàn phương).`,
        tex`Bước đầu tiên bắt buộc của bài toán Chính tắc hóa trực giao và bài toán xét xác định dương bằng Tiêu chuẩn Sylvester.`,
        tex`Bài toán ngược: cho sẵn ma trận đối xứng $A$ và yêu cầu viết đa thức dạng toàn phương $Q(x) = x^T A x$ tương ứng.`
      ],
      patternKeywords: [
        'dang toan phuong',
        'ma tran cua dang toan phuong',
        'x^T A x',
        'chia doi he so tich cheo',
        'ma tran doi xung',
        'hang cua dang toan phuong'
      ],
      examTips: [
        tex`Câu thần chú 8 chữ vàng trước khi đặt bút viết ma trận $A$: **"Bình phương giữ nguyên, tích chéo CHIA ĐÔI!"** Nếu khuyết hạng tử nào (ví dụ không thấy $x_2^2$ hay không thấy $x_1 x_3$), điền ngay số $0$ vào ô tương ứng!`,
        tex`Cẩn thận thứ tự biến đề bài cố tình xáo trộn! Ví dụ đề viết $Q = 4x_2 x_3 + 2x_1^2 - 6x_1 x_3 + x_3^2$ (khuyết $x_2^2$ và đảo lộn thứ tự), hãy gạch chân đánh số chỉ số $(i, j)$ từng hạng tử rồi mới điền vào ô $(i, j)$ của ma trận $3 \times 3$!`
      ],
      classicMistakes: [
        tex`QUÊN CHIA ĐÔI hệ số tích chéo $x_i x_j$: thấy $-6x_1 x_2$ liền điền luôn $a_{12} = a_{21} = -6$ thay vì $-3$ — lỗi sai kinh điển làm hỏng toàn bộ định thức Sylvester và trị riêng phía sau!`,
        tex`Cũng chia đôi luôn cả hệ số bình phương $x_i^2$ trên đường chéo chính (SAI: hệ số của $x_1^2, x_2^2, x_3^2$ phải GIỮ NGUYÊN 100%!).`,
        tex`Nhầm biểu thức có chứa bậc nhất hoặc hằng số (như $x_1^2 + 2x_1 x_2 + 3x_1 - 5$) là dạng toàn phương: dạng toàn phương bắt buộc MỌI hạng tử đều có bậc đúng bằng $2$!`
      ],
      prerequisiteIds: [
        'pre-arith-frac-muldiv',
        'pre-arith-sign-mul',
        'pre-alg-distribute-factor',
        'pre-id-square-sum'
      ],
      relatedFormulaIds: [
        'tcc1-ch8-lagrange-completing-squares',
        'tcc1-ch8-orthogonal-transform-inertia',
        'tcc1-ch8-sylvester-criterion-definiteness'
      ],
      workedExamples: [
        {
          id: 'tcc1-ch8-ex-qf-matrix-1',
          difficulty: 'de',
          title: 'Lập ma trận đối xứng A của dạng toàn phương 3 biến và kiểm chứng xᵀ A x',
          problemStatement: tex`Trong $\mathbb{R}^3$, cho dạng toàn phương $Q(x_1, x_2, x_3) = 2x_1^2 - x_3^2 - 4x_1 x_2 + 6x_1 x_3 - 3x_2 x_3$. Hãy lập ma trận đối xứng $A$ biểu diễn $Q$ trong cơ sở chính tắc và tính giá trị $Q(1, 2, -1)$.`,
          problemLatex: tex`Q(x_1, x_2, x_3) = 2x_1^2 - x_3^2 - 4x_1 x_2 + 6x_1 x_3 - 3x_2 x_3 \implies A = ?, \quad Q(1, 2, -1) = ?`,
          goalSummary: 'Tách riêng 3 hệ số bình phương đưa lên đường chéo chính (hạng tử khuyết ghi 0), chia đôi 3 hệ số tích chéo đặt đối xứng qua đường chéo chính, rồi thay (1, 2, −1) tính giá trị.',
          finalAnswerLatex: tex`A = \begin{pmatrix} 2 & -2 & 3 \\ -2 & 0 & -\frac{3}{2} \\ 3 & -\frac{3}{2} & -1 \end{pmatrix}, \qquad Q(1, 2, -1) = -7`,
          steps: [
            {
              stepIndex: 1,
              title: 'Xác định 3 phần tử đường chéo chính từ hệ số của x₁², x₂², x₃²',
              actionTag: 'Điền đường chéo chính aᵢᵢ',
              latex: tex`2x_1^2 + \hlA{0}x_2^2 - 1x_3^2 \implies a_{11} = \hlR{2}, \quad a_{22} = \hlR{0}, \quad a_{33} = \hlR{-1}`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Đọc hệ số các bình phương: $x_1^2$ có hệ số $2 \Rightarrow a_{11} = 2$; biểu thức **khuyết $x_2^2$** nên hệ số bằng $0 \Rightarrow a_{22} = 0$; $-x_3^2$ có hệ số $-1 \Rightarrow a_{33} = -1$.`,
              narrationText: 'Bước 1: Đọc hệ số của các số hạng bình phương để điền lên đường chéo chính: hệ số của x1 bình là 2, khuyết x2 bình nên a22 bằng 0, hệ số của x3 bình là âm 1.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch8-quadratic-form-matrix',
                  role: 'primary',
                  whyUsed: 'Hệ số của xᵢ² giữ nguyên đặt tại phần tử đường chéo aᵢᵢ.',
                  mappings: [
                    { symbolLatex: tex`a_{11}`, expressionLatex: tex`2` },
                    { symbolLatex: tex`a_{22}`, expressionLatex: tex`0`, note: 'Khuyết x₂²' },
                    { symbolLatex: tex`a_{33}`, expressionLatex: tex`-1` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Đề viết 2x₁² - x₃² (nhảy qua x₂²!).',
                whyThisStep: 'Phát hiện sớm hạng tử khuyết 0·x₂² giúp không điền nhầm -1 vào ô a₂₂!',
                pitfallToAvoid: 'Rất nhiều bạn đọc từ trái sang phải thấy 2 và -1 liền điền a₁₁ = 2, a₂₂ = -1 là sai bét!'
              }
            },
            {
              stepIndex: 2,
              title: 'Chia đôi hệ số của x₁x₂ để tìm cặp đối xứng a₁₂ = a₂₁',
              actionTag: 'Chia đôi hệ số x₁x₂',
              latex: tex`-4 x_1 x_2 \implies a_{12} = a_{21} = \frac{\hlT{-4}}{\hlA{2}} = \hlR{-2}`,
              transitionLabel: 'Chia đôi hệ số −4 của tích chéo x₁x₂',
              explanation: tex`Số hạng tích chéo $-4x_1 x_2$ có chỉ số $(1, 2)$, chia đôi hệ số $-4$ được $a_{12} = a_{21} = -2$.`,
              narrationText: 'Bước 2: Lấy hệ số âm 4 của tích chéo x1 x2 chia đôi, ta được hai phần tử đối xứng a12 bằng a21 bằng âm 2.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch8-quadratic-form-matrix',
                  role: 'primary',
                  whyUsed: 'Quy tắc aᵢⱼ = aⱼᵢ = (hệ số của xᵢxⱼ) / 2.',
                  mappings: [
                    { symbolLatex: tex`2a_{12}`, expressionLatex: tex`-4 \implies a_{12} = a_{21} = -2` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Tích hai biến khác nhau x₁x₂.',
                whyThisStep: 'Khi nhân bung xᵀ A x, hai ô a₁₂x₁x₂ và a₂₁x₂x₁ cộng dồn thành 2a₁₂x₁x₂ nên lúc lập A phải chia 2!',
                pitfallToAvoid: 'Nhớ giữ nguyên dấu âm: -4 chia 2 bằng -2.'
              }
            },
            {
              stepIndex: 3,
              title: 'Chia đôi hệ số của x₁x₃ và x₂x₃ tìm các phần tử còn lại',
              actionTag: 'Chia đôi hệ số x₁x₃, x₂x₃',
              latex: tex`+6 x_1 x_3 \implies a_{13} = a_{31} = \frac{6}{2} = \hlR{3}; \qquad -3 x_2 x_3 \implies a_{23} = a_{32} = \frac{-3}{2} = \hlR{-\frac{3}{2}}`,
              transitionLabel: 'Chia đôi +6 và −3',
              explanation: tex`Hạng tử $+6x_1 x_3$ cho $a_{13} = a_{31} = 3$; hạng tử lẻ $-3x_2 x_3$ chia đôi giữ dạng phân số tối giản $a_{23} = a_{32} = -\frac{3}{2}$.`,
              narrationText: 'Bước 3: Chia đôi hệ số 6 của x1 x3 được a13 bằng a31 bằng 3; chia đôi hệ số lẻ âm 3 của x2 x3 được a23 bằng a32 bằng âm 3 phần 2.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch8-quadratic-form-matrix',
                  role: 'primary',
                  whyUsed: 'Xác định các cặp phần tử đối xứng ở góc (1, 3) và (2, 3).',
                  mappings: [
                    { symbolLatex: tex`a_{13} = a_{31}`, expressionLatex: tex`3` },
                    { symbolLatex: tex`a_{23} = a_{32}`, expressionLatex: tex`-\frac{3}{2}` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Hệ số lẻ -3 trước x₂x₃.',
                whyThisStep: 'Luôn để phân số chính xác -3/2 trong ma trận Đại số tuyến tính, hạn chế viết số thập phân -1,5.',
                pitfallToAvoid: 'Đặt đúng chỉ số: x₁x₃ vào góc (1, 3) và (3, 1); x₂x₃ vào (2, 3) và (3, 2).'
              }
            },
            {
              stepIndex: 4,
              title: 'Ghép thành ma trận đối xứng A hoàn chỉnh cấp 3×3',
              actionTag: 'Hoàn thiện ma trận A',
              latex: tex`A = \begin{pmatrix} \hlR{2} & \hlA{-2} & \hlA{3} \\ \hlA{-2} & \hlR{0} & \hlM{-\frac{3}{2}} \\ \hlA{3} & \hlM{-\frac{3}{2}} & \hlR{-1} \end{pmatrix} = A^T`,
              transitionLabel: 'Điền đủ 9 phần tử vào bảng 3×3',
              explanation: tex`Đặt các phần tử vào đúng tọa độ dòng - cột và kiểm tra gương đối xứng qua đường chéo chính: $A^T = A$.`,
              narrationText: 'Bước 4: Lắp toàn bộ 9 phần tử vào đúng vị trí dòng và cột, ta thu được ma trận đối xứng A cấp 3 nhân 3 của dạng toàn phương.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch8-quadratic-form-matrix',
                  role: 'primary',
                  whyUsed: 'Biểu diễn ma trận đối xứng duy nhất của dạng toàn phương trong cơ sở chính tắc.',
                  mappings: [
                    { symbolLatex: tex`A`, expressionLatex: tex`\begin{pmatrix} 2 & -2 & 3 \\ -2 & 0 & -3/2 \\ 3 & -3/2 & -1 \end{pmatrix}` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Kiểm tra tính đối xứng qua đường chéo chính (2, 0, -1).',
                whyThisStep: 'Mọi cặp đối xứng (-2 với -2, 3 với 3, -3/2 với -3/2) khớp khít nhau.',
                pitfallToAvoid: 'Ma trận của dạng toàn phương BẮT BUỘC phải đối xứng!'
              }
            },
            {
              stepIndex: 5,
              title: 'Thay bộ giá trị (x₁, x₂, x₃) = (1, 2, −1) vào biểu thức Q',
              actionTag: 'Thay số vào Q(1, 2, −1)',
              latex: tex`Q(1, 2, -1) = 2(\hlT{1})^2 - (\hlT{-1})^2 - 4(\hlT{1})(\hlT{2}) + 6(\hlT{1})(\hlT{-1}) - 3(\hlT{2})(\hlT{-1})`,
              transitionLabel: 'Thay x₁ = 1, x₂ = 2, x₃ = −1',
              explanation: tex`Thay $x_1 = 1$, $x_2 = 2$, $x_3 = -1$ vào từng hạng tử, bọc ngoặc đơn cẩn thận quanh số âm $(-1)$.`,
              narrationText: 'Bước 5: Thay x1 bằng 1, x2 bằng 2 và x3 bằng âm 1 vào biểu thức của dạng toàn phương Q, đóng mở ngoặc đơn quanh mọi số âm.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch8-quadratic-form-matrix',
                  role: 'primary',
                  whyUsed: 'Tính giá trị thực của dạng toàn phương tại một vector cụ thể.',
                  mappings: [
                    { symbolLatex: tex`(x_1, x_2, x_3)`, expressionLatex: tex`(1, 2, -1)` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Số hạng -x₃² với x₃ = -1.',
                whyThisStep: 'Viết rõ -(-1)² để thấy bình phương thực hiện trước ra +1, rồi dấu trừ đằng trước làm nó thành -1!',
                pitfallToAvoid: 'Lỗi kinh điển: thấy hai dấu trừ ở -(-1)² liền đổi thành +1 là sai thứ tự lũy thừa trước nhân dấu sau!'
              }
            },
            {
              stepIndex: 6,
              title: 'Tính lũy thừa, nhân dấu từng hạng tử và thu gọn kết quả',
              actionTag: 'Thu gọn Q(1, 2, −1)',
              latex: tex`Q(1, 2, -1) = \hlT{2 - 1 - 8 - 6 + 6} = 1 - 8 + \hlC{(-6 + 6)} = \hlR{-7}`,
              transitionLabel: 'Tính từng tích và rút gọn tổng đại số',
              explanation: tex`Ta có $2(1) = 2$; $-(-1)^2 = -1$; $-4(1)(2) = -8$; $+6(1)(-1) = -6$; $-3(2)(-1) = +6$. Cặp $-6 + 6$ triệt tiêu, còn lại $2 - 1 - 8 = -7$. (Nếu nhân $x^T A x$ cũng cho đúng kết quả $-7$!).`,
              narrationText: 'Bước 6: Tính từng số hạng được 2 trừ 1 trừ 8 trừ 6 cộng 6. Hai số đối nhau âm 6 và dương 6 triệt tiêu, còn lại 2 trừ 1 trừ 8 bằng âm 7.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-order-ops',
                  role: 'prerequisite',
                  whyUsed: 'Thực hiện lũy thừa (-1)² = 1 trước rồi mới gắn dấu trừ phía trước.',
                  mappings: [
                    { symbolLatex: tex`-(-1)^2`, expressionLatex: tex`-1` }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-mul',
                  role: 'prerequisite',
                  whyUsed: 'Nhân hai số âm (-3)(-1) = +3 rồi nhân 2 bằng +6.',
                  mappings: [
                    { symbolLatex: tex`-3(2)(-1)`, expressionLatex: tex`+6` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Tổng đại số 5 số nguyên.',
                whyThisStep: 'Gạch bỏ cặp đối nhau -6 + 6 trước giúp phép nhẩm còn lại 2 - 1 - 8 = -7 không thể sai.',
                pitfallToAvoid: 'Kết quả của dạng toàn phương Q(x) luôn là một SỐ THỰC (ma trận 1×1), không phải vector!'
              }
            }
          ]
        },
        {
          id: 'tcc1-ch8-ex-qf-expand-congruent-2',
          difficulty: 'trung-binh',
          title: 'Khai triển xᵀ A x ra đa thức và tìm ma trận mới B = Pᵀ A P khi đổi biến x = Py',
          problemStatement: tex`Cho dạng toàn phương trên $\mathbb{R}^2$ có ma trận trong cơ sở chính tắc là $A = \begin{pmatrix} 1 & 3 \\ 3 & 4 \end{pmatrix}$. Hãy viết biểu thức giải tích $Q(x_1, x_2) = x^T A x$, và tìm ma trận $B$ cùng biểu thức mới của dạng toàn phương sau phép đổi biến khả nghịch $\begin{cases} x_1 = y_1 - 3y_2 \\ x_2 = y_2 \end{cases}$.`,
          problemLatex: tex`A = \begin{pmatrix} 1 & 3 \\ 3 & 4 \end{pmatrix}, \quad \begin{cases} x_1 = y_1 - 3y_2 \\ x_2 = y_2 \end{cases} \implies Q(x_1, x_2) = ?, \quad B = P^T A P = ?, \quad \tilde{Q}(y_1, y_2) = ?`,
          goalSummary: 'Đọc ngược từ ma trận A ra đa thức Q(x₁, x₂) (nhân đôi phần tử ngoài đường chéo), lập ma trận đổi biến P từ hệ x = Py, tính tích tương hợp B = Pᵀ A P để thu được ma trận đường chéo và dạng chính tắc.',
          finalAnswerLatex: tex`Q(x_1, x_2) = x_1^2 + 6x_1 x_2 + 4x_2^2; \qquad B = \begin{pmatrix} 1 & 0 \\ 0 & -5 \end{pmatrix}; \qquad \tilde{Q}(y_1, y_2) = y_1^2 - 5y_2^2`,
          steps: [
            {
              stepIndex: 1,
              title: 'Viết biểu thức đa thức Q(x₁, x₂) từ ma trận đối xứng A',
              actionTag: 'Khai triển xᵀ A x',
              latex: tex`Q(x_1, x_2) = \hlA{1}x_1^2 + 2 \cdot (\hlT{3}) x_1 x_2 + \hlA{4}x_2^2 = \hlR{x_1^2 + 6x_1 x_2 + 4x_2^2}`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Đi ngược từ ma trận ra đa thức: đường chéo chính $(1, 4)$ gắn vào $x_1^2, x_2^2$; phần tử ngoài đường chéo $a_{12} = a_{21} = 3$ cộng đôi lại thành $2 \cdot 3 = 6$ gắn vào $x_1 x_2$.`,
              narrationText: 'Bước 1: Đọc từ ma trận A sang đa thức: giữ nguyên đường chéo 1 và 4 cho x1 bình và x2 bình, nhân đôi phần tử đối xứng 3 thành 6 cho tích chéo x1 x2.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch8-quadratic-form-matrix',
                  role: 'primary',
                  whyUsed: 'Khai triển Q(x₁, x₂) = a₁₁x₁² + 2a₁₂x₁x₂ + a₂₂x₂².',
                  mappings: [
                    { symbolLatex: tex`2a_{12}`, expressionLatex: tex`2 \cdot 3 = 6` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Cho trước ma trận A, hỏi đa thức Q(x₁, x₂).',
                whyThisStep: 'Lập ma trận thì CHIA ĐÔI, nên từ ma trận bung ra đa thức thì phải NHÂN ĐÔI phần tử ngoài đường chéo!',
                pitfallToAvoid: 'Đừng viết 3x₁x₂ (quên nhân 2 vì có cả a₁₂x₁x₂ lẫn a₂₁x₂x₁)!'
              }
            },
            {
              stepIndex: 2,
              title: 'Viết hệ đổi biến dưới dạng ma trận x = P y và xác định Pᵀ',
              actionTag: 'Lập ma trận P và Pᵀ',
              latex: tex`\begin{pmatrix} x_1 \\ x_2 \end{pmatrix} = \begin{pmatrix} \hlR{1} & \hlR{-3} \\ \hlR{0} & \hlR{1} \end{pmatrix} \begin{pmatrix} y_1 \\ y_2 \end{pmatrix} \implies P = \begin{pmatrix} 1 & -3 \\ 0 & 1 \end{pmatrix}, \qquad P^T = \hlA{\begin{pmatrix} 1 & 0 \\ -3 & 1 \end{pmatrix}}`,
              transitionLabel: 'Đọc ma trận hệ số P của hệ x = P y rồi lấy chuyển vị',
              explanation: tex`Từ $x_1 = 1y_1 - 3y_2$ và $x_2 = 0y_1 + 1y_2$ ta đọc ngay ma trận $P$. Lật dòng thành cột được ma trận chuyển vị $P^T = \begin{pmatrix} 1 & 0 \\ -3 & 1 \end{pmatrix}$.`,
              narrationText: 'Bước 2: Viết phép đổi biến dưới dạng ma trận x bằng P nhân y, đọc ra ma trận P rồi lật dòng thành cột để tìm ma trận chuyển vị P T.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch8-quadratic-form-matrix',
                  role: 'primary',
                  whyUsed: 'Chuẩn bị P và P^T cho công thức biến đổi tương hợp B = P^T A P.',
                  mappings: [
                    { symbolLatex: tex`P`, expressionLatex: tex`\begin{pmatrix} 1 & -3 \\ 0 & 1 \end{pmatrix}` },
                    { symbolLatex: tex`P^T`, expressionLatex: tex`\begin{pmatrix} 1 & 0 \\ -3 & 1 \end{pmatrix}` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Phép đổi biến cho sẵn x theo y (x = P y).',
                whyThisStep: 'Với dạng toàn phương, công thức đổi ma trận dùng CHUYỂN VỊ Pᵀ A P chứ KHÔNG dùng nghịch đảo P⁻¹ A P!',
                pitfallToAvoid: 'Cấm nhầm sang P⁻¹ A P của ánh xạ tuyến tính Chương 6!'
              }
            },
            {
              stepIndex: 3,
              title: 'Tính tích trung gian (A · P)',
              actionTag: 'Nhân A · P',
              latex: tex`A \cdot P = \begin{pmatrix} 1 & 3 \\ 3 & 4 \end{pmatrix} \begin{pmatrix} 1 & -3 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} \hlT{1\cdot 1 + 3\cdot 0} & \hlT{1(-3) + 3\cdot 1} \\ \hlT{3\cdot 1 + 4\cdot 0} & \hlT{3(-3) + 4\cdot 1} \end{pmatrix} = \begin{pmatrix} \hlR{1} & \hlR{0} \\ \hlR{3} & \hlR{-5} \end{pmatrix}`,
              transitionLabel: 'Nhân dòng của A với cột của P',
              explanation: tex`Nhân $A$ với $P$: ô $(1,1) = 1$; ô $(1,2) = -3 + 3 = 0$; ô $(2,1) = 3$; ô $(2,2) = -9 + 4 = -5$.`,
              narrationText: 'Bước 3: Nhân hai ma trận bên phải A nhân P trước: ta được ma trận trung gian có dòng trên là 1, 0 và dòng dưới là 3, âm 5.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch8-quadratic-form-matrix',
                  role: 'primary',
                  whyUsed: 'Tính cụm bên phải (A P) trong B = P^T (A P).',
                  mappings: [
                    { symbolLatex: tex`A P`, expressionLatex: tex`\begin{pmatrix} 1 & 0 \\ 3 & -5 \end{pmatrix}` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Tích ba ma trận Pᵀ · A · P.',
                whyThisStep: 'Tách đôi phép nhân đảm bảo an toàn số học tuyệt đối.',
                pitfallToAvoid: 'Cẩn thận ô (2,2): 3(-3) + 4(1) = -9 + 4 = -5.'
              }
            },
            {
              stepIndex: 4,
              title: 'Nhân Pᵀ vào bên trái (A · P) để thu được ma trận mới B',
              actionTag: 'Tính B = Pᵀ (AP)',
              latex: tex`B = P^T (A P) = \begin{pmatrix} 1 & 0 \\ -3 & 1 \end{pmatrix} \begin{pmatrix} 1 & 0 \\ 3 & -5 \end{pmatrix} = \begin{pmatrix} \hlT{1\cdot 1 + 0\cdot 3} & \hlT{1\cdot 0 + 0(-5)} \\ \hlT{-3\cdot 1 + 1\cdot 3} & \hlT{-3\cdot 0 + 1(-5)} \end{pmatrix} = \begin{pmatrix} \hlR{1} & \hlR{0} \\ \hlR{0} & \hlR{-5} \end{pmatrix}`,
              transitionLabel: 'Nhân Pᵀ vào bên trái',
              explanation: tex`Kết quả tuyệt đẹp: các phần tử ngoài đường chéo đều triệt tiêu về $0$ ($-3 + 3 = 0$), biến $B = \operatorname{diag}(1, -5)$ thành ma trận đường chéo!`,
              narrationText: 'Bước 4: Nhân P chuyển vị vào bên trái ma trận trung gian, các phần tử ngoài đường chéo triệt tiêu sạch về 0, ta thu được ma trận đường chéo B gồm 1 và âm 5.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch8-quadratic-form-matrix',
                  role: 'primary',
                  whyUsed: 'Hoàn tất công thức biến đổi tương hợp B = P^T A P.',
                  mappings: [
                    { symbolLatex: tex`B`, expressionLatex: tex`\begin{pmatrix} 1 & 0 \\ 0 & -5 \end{pmatrix}` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Ma trận mới B vẫn phải là ma trận đối xứng (ở đây đối xứng dạng đường chéo!).',
                whyThisStep: 'Nếu tính Pᵀ A P mà ra ma trận KHÔNG đối xứng thì chắc chắn 100% bạn đã nhân nhầm!',
                pitfallToAvoid: 'Chú ý det(P) = 1 nên ở bài này det(B) = -5 trùng det(A) = 4 - 9 = -5 (tổng quát det(B) = (det P)² · det(A)!).'
              }
            },
            {
              stepIndex: 5,
              title: 'Viết biểu thức dạng toàn phương theo biến mới (y₁, y₂)',
              actionTag: 'Viết Q̃(y₁, y₂) = yᵀ B y',
              latex: tex`\tilde{Q}(y_1, y_2) = y^T B y = \begin{pmatrix} y_1 & y_2 \end{pmatrix} \begin{pmatrix} 1 & 0 \\ 0 & -5 \end{pmatrix} \begin{pmatrix} y_1 \\ y_2 \end{pmatrix} = \hlR{y_1^2 - 5y_2^2}`,
              transitionLabel: 'Đọc từ ma trận chéo B sang đa thức theo y',
              explanation: tex`Vì $B = \operatorname{diag}(1, -5)$ không còn phần tử ngoài đường chéo nên biểu thức theo biến mới chỉ còn thuần các bình phương độc lập $\tilde{Q}(y_1, y_2) = y_1^2 - 5y_2^2$ (đây chính là **dạng chính tắc**!).`,
              narrationText: 'Bước 5: Từ ma trận đường chéo B, ta đọc ra biểu thức dạng toàn phương theo biến mới là y1 bình trừ 5 y2 bình, không còn chứa số hạng tích chéo nào.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch8-quadratic-form-matrix',
                  role: 'primary',
                  whyUsed: 'Viết biểu thức y^T B y từ ma trận đường chéo B.',
                  mappings: [
                    { symbolLatex: tex`\tilde{Q}(y_1, y_2)`, expressionLatex: tex`y_1^2 - 5y_2^2` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Ma trận B là ma trận đường chéo.',
                whyThisStep: 'Ma trận chéo ⇔ Dạng toàn phương ở dạng chính tắc (chỉ có tổng/hiệu các bình phương)!',
                pitfallToAvoid: 'Nhớ viết theo biến mới y₁, y₂ chứ không viết lại biến cũ x₁, x₂.'
              }
            },
            {
              stepIndex: 6,
              title: 'Kiểm chứng ngược bằng phép thế đại số trực tiếp x₁ = y₁ − 3y₂, x₂ = y₂',
              actionTag: 'Thử lại bằng hằng đẳng thức',
              latex: tex`(y_1 - 3y_2)^2 + 6(y_1 - 3y_2)y_2 + 4y_2^2 = y_1^2 \hlC{- 6y_1 y_2} + 9y_2^2 \hlC{+ 6y_1 y_2} - 18y_2^2 + 4y_2^2 = \hlR{y_1^2 - 5y_2^2}`,
              transitionLabel: 'Thế trực tiếp vào Q(x₁, x₂) để kiểm chứng',
              explanation: tex`Thế $x_1 = y_1 - 3y_2, x_2 = y_2$ vào $x_1^2 + 6x_1 x_2 + 4x_2^2$: hai số hạng chéo $-6y_1 y_2 + 6y_1 y_2$ triệt tiêu sạch, còn $9 - 18 + 4 = -5$, ra đúng $y_1^2 - 5y_2^2$! Điều này hé lộ bản chất của phương pháp Lagrange ở ngay Công thức 2 tiếp theo!`,
              narrationText: 'Bước 6: Kiểm tra lại bằng cách thay trực tiếp x1 bằng y1 trừ 3 y2 và x2 bằng y2 vào đa thức ban đầu, khai triển hằng đẳng thức thấy các tích chéo triệt tiêu vừa khít còn lại y1 bình trừ 5 y2 bình.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'pre-id-square-diff',
                  role: 'prerequisite',
                  whyUsed: 'Khai triển bình phương của một hiệu (y₁ - 3y₂)² = y₁² - 6y₁y₂ + 9y₂².',
                  mappings: [
                    { symbolLatex: tex`(a - b)^2`, expressionLatex: tex`(y_1 - 3y_2)^2` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Liên kết giữa nhân ma trận Pᵀ A P và phép thế đại số.',
                whyThisStep: 'Hiểu sâu sắc rằng Pᵀ A P thành ma trận chéo chính là viết dưới dạng ma trận của kỹ thuật gom hằng đẳng thức!',
                pitfallToAvoid: 'Cẩn thận 9 - 18 + 4 = -5.'
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc1-ch8-q-mat-1',
          question: tex`Trong $\mathbb{R}^3$, ma trận đối xứng $A$ của dạng toàn phương $Q(x_1, x_2, x_3) = 4x_1^2 - 2x_2^2 + 8x_1 x_3 - 6x_2 x_3$ là ma trận nào dưới đây?`,
          options: [
            tex`\begin{pmatrix} 4 & 0 & 8 \\ 0 & -2 & -6 \\ 8 & -6 & 0 \end{pmatrix}`,
            tex`\begin{pmatrix} 4 & 0 & 4 \\ 0 & -2 & -3 \\ 4 & -3 & 0 \end{pmatrix}`,
            tex`\begin{pmatrix} 4 & 4 & 0 \\ 4 & -2 & -3 \\ 0 & -3 & 0 \end{pmatrix}`,
            tex`\begin{pmatrix} 2 & 0 & 4 \\ 0 & -1 & -3 \\ 4 & -3 & 0 \end{pmatrix}`
          ],
          correctIndex: 1,
          explanation: tex`Đường chéo chính giữ nguyên hệ số của $(x_1^2, x_2^2, x_3^2)$ là $(4, -2, 0)$ (vì khuyết $x_3^2$). Hệ số tích chéo chia đôi: khuyết $x_1 x_2 \Rightarrow a_{12} = a_{21} = 0$; $+8x_1 x_3 \Rightarrow a_{13} = a_{31} = 4$; $-6x_2 x_3 \Rightarrow a_{23} = a_{32} = -3$.`
        },
        {
          id: 'tcc1-ch8-q-mat-2',
          question: tex`Cho dạng toàn phương $Q(x) = x^T A x$. Nếu thực hiện phép đổi biến tuyến tính $x = P y$, ma trận $B$ của dạng toàn phương theo biến mới $y$ được tính theo công thức nào?`,
          options: [
            tex`B = P^{-1} A P`,
            tex`B = P A P^{-1}`,
            tex`B = P^T A P`,
            tex`B = P A P^T`
          ],
          correctIndex: 2,
          explanation: tex`Thay $x = P y$ vào $x^T A x$ và dùng tính chất chuyển vị của tích $(P y)^T = y^T P^T$, ta có $Q = y^T (P^T A P) y$, vậy $B = P^T A P$. Đừng nhầm với công thức đồng dạng $P^{-1} A P$ của toán tử tuyến tính!`
        }
      ]
    },

    // =========================================================================
    // 2. CHÍNH TẮC HÓA DẠNG TOÀN PHƯƠNG BẰNG PHƯƠNG PHÁP LAGRANGE
    // =========================================================================
    {
      id: 'tcc1-ch8-lagrange-completing-squares',
      kind: 'main',
      courseId: 'tcc1',
      chapterId: 'tcc1-ch8-quadratic-forms',
      order: 2,
      title: 'Đưa Dạng toàn phương về Dạng chính tắc bằng phương pháp phối bình phương Lagrange',
      shortTitle: 'Chính tắc hóa Lagrange',
      level: 'trung-binh',
      universityTopic: 'Đại số tuyến tính — Thuật toán phối bình phương Lagrange (2 trường hợp)',
      formulaLatex: tex`Q(x_1, \dots, x_n) \xrightarrow{\text{Lagrange}} c_1 y_1^2 + c_2 y_2^2 + \dots + c_n y_n^2; \qquad \text{Nếu thiếu } x_i^2 \text{ dùng: } x_1 = z_1 + z_2, \; x_2 = z_1 - z_2 \implies x_1 x_2 = z_1^2 - z_2^2`,
      conditionsLatex: tex`\text{Phép đổi biến } y = C x \text{ (hoặc } x = P y\text{) bắt buộc phải KHẢ NGHỊCH } (\det C \neq 0)`,
      plainLanguage: tex`Đưa về **dạng chính tắc** nghĩa là tiêu diệt sạch sẽ mọi tích chéo $x_i x_j$ ($i \neq j$), chỉ để lại tổng/hiệu các bình phương độc lập $c_1 y_1^2 + \dots + c_n y_n^2$! Thuật toán Lagrange xử lý gọn nhẹ như bóc bắp cải từng lớp: (1) Nếu có sẵn một bình phương $a_{11} x_1^2 \neq 0$, ta gom TẤT CẢ các hạng tử có dính chữ $x_1$ vào chung một rổ, thêm bớt để khóa chặt $x_1$ vào trong một hằng đẳng thức bình phương duy nhất $a_{11} y_1^2$ — thế là phần dư phía sau hoàn toàn sạch bóng $x_1$, chỉ còn biến $x_2, x_3$! (2) Nếu khuyết sạch mọi bình phương (chỉ toàn tích chéo như $x_1 x_2 + \dots$), ta tung "chiêu phá băng" đặt $x_1 = z_1 + z_2, x_2 = z_1 - z_2$ để biến tích $x_1 x_2$ thành hiệu hai bình phương $z_1^2 - z_2^2$, rồi quay lại trường hợp (1)!`,
      miniExampleLatex: tex`Q = x_1^2 + 4x_1 x_2 + 7x_2^2 = (x_1 + 2x_2)^2 + 3x_2^2 = y_1^2 + 3y_2^2 \quad (y_1 = x_1 + 2x_2, \; y_2 = x_2)`,
      miniExampleNote: tex`Gom hết $x_1^2 + 4x_1 x_2$ bằng cách cộng thêm $4x_2^2$ để tạo $(x_1 + 2x_2)^2$, phần dư còn $7x_2^2 - 4x_2^2 = 3x_2^2$.`,
      variants: [
        {
          title: 'Công thức gom bình phương tổng quát cho biến dẫn đầu x₁ (khi a₁₁ ≠ 0)',
          latex: tex`a_{11} x_1^2 + 2 x_1 (\text{Phần phụ } R) = a_{11}\left(x_1 + \frac{R}{a_{11}}\right)^2 - \frac{R^2}{a_{11}}`,
          note: tex`TẤT CẢ các hạng tử có chứa $x_1$ đều phải gom hết vào trong $R$ ngay ở bước đầu! Nếu bỏ sót một chữ $x_1$ ở ngoài thì biến mới sẽ không độc lập!`
        },
        {
          title: 'Trường hợp đặc biệt: a₁₁ = 0 nhưng vẫn còn ít nhất một aₖₖ ≠ 0 (ví dụ có x₂² hoặc x₃²)',
          latex: tex`Q = 4x_1 x_2 + x_2^2 - 2x_2 x_3 \implies \text{Chọn } x_2 \text{ làm biến dẫn đầu để gom trước: } (x_2 + 2x_1 - x_3)^2 - (2x_1 - x_3)^2`,
          note: tex`KHÔNG CẦN đặt $x_1 = z_1 + z_2$! Hễ còn BẤT KỲ bình phương $x_k^2$ nào khác $0$, cứ ưu tiên lấy biến $x_k$ đó gom bình phương trước là xong ngay!`
        },
        {
          title: 'Trường hợp "Thuần tích chéo" (Tất cả hệ số bình phương đều bằng 0: a₁₁ = a₂₂ = a₃₃ = 0)',
          latex: tex`\begin{cases} x_1 = z_1 + z_2 \\ x_2 = z_1 - z_2 \\ x_3 = z_3 \end{cases} \implies x_1 x_2 = (z_1 + z_2)(z_1 - z_2) = z_1^2 - z_2^2`,
          note: tex`Lập tức sinh ra $z_1^2$ và $-z_2^2$ khác $0$, sau đó gom tiếp bình phương theo $z_1$, rồi theo $z_2$ và cuối cùng nhân nối hai phép đổi biến $x \to z \to y$!`
        }
      ],
      patternRecognition: [
        tex`Đề bài yêu cầu "Đưa dạng toàn phương sau về dạng chính tắc bằng phương pháp Lagrange và chỉ rõ phép đổi biến".`,
        tex`Đề bài chỉ yêu cầu "Đưa về dạng chính tắc" (không bắt buộc dùng biến đổi trực giao): luôn chọn Lagrange vì nhanh gấp 4 lần tìm trị riêng & Gram-Schmidt!`,
        tex`Đề bài yêu cầu tìm chỉ số quán tính dương $p$, chỉ số quán tính âm $q$ và hạng của dạng toàn phương.`
      ],
      patternKeywords: [
        'phuong phap Lagrange',
        'phoi binh phuong',
        'dang chinh tac',
        'them bot binh phuong',
        'chi co tich cheo',
        'x1 = z1 + z2'
      ],
      examTips: [
        tex`Mẹo chọn biến gom trước giúp KHÔNG DÍNH PHÂN SỐ: trước khi gom theo $x_1$, hãy liếc mắt xem trong 3 bình phương $x_1^2, x_2^2, x_3^2$ có biến nào mang hệ số $\pm 1$ không! Nếu $Q = 3x_1^2 + x_2^2 + \dots$, hãy gom theo $x_2$ trước vì hệ số $1$ không bao giờ sinh ra mẫu số phân số!`,
        tex`Khi kết luận phép đổi biến cuối bài, KIỂM TRA SỐ BIẾN MỚI: trong $\mathbb{R}^3$ luôn phải khai báo đủ cả 3 dòng $y_1 = \dots, y_2 = \dots, y_3 = \dots$ sao cho định thức ma trận hệ số khác $0$ (ngay cả khi dạng chính tắc bị khuyết $0 \cdot y_3^2$, vẫn phải đặt $y_3 = x_3$ để phép đổi biến khả nghịch!).`
      ],
      classicMistakes: [
        tex`Gom SÓT biến dẫn đầu: ví dụ gom $(x_1 + x_2)^2$ từ $x_1^2 + 2x_1 x_2$ nhưng lại bỏ quên số hạng $-4x_1 x_3$ nằm bơ vơ ở ngoài — khiến sau khi đặt $y_1 = x_1 + x_2$ vẫn còn vướng chữ $x_1$ chưa khử được!`,
        tex`Sai dấu khi trừ phần bù bình phương của $3$ số hạng, hoặc khai triển sai hằng đẳng thức $(a + b + c)^2 = a^2 + b^2 + c^2 + 2ab + 2ac + 2bc$ (quên các số hạng $2ab$!).`,
        tex`Ở trường hợp thuần tích chéo $Q = 2x_1 x_2 + 2x_1 x_3 + 2x_2 x_3$, đặt xong $x_1 = z_1 + z_2, x_2 = z_1 - z_2$ đã dừng lại kết luận mà quên rằng vẫn còn dính các tích chéo $z_1 z_3$ cần gom Lagrange thêm một nhịp nữa!`
      ],
      prerequisiteIds: [
        'pre-id-square-sum',
        'pre-id-square-diff',
        'pre-id-diff-squares',
        'pre-id-trinomial-power-n',
        'pre-arith-sign-add',
        'tcc1-ch8-quadratic-form-matrix'
      ],
      relatedFormulaIds: [
        'tcc1-ch8-quadratic-form-matrix',
        'tcc1-ch8-orthogonal-transform-inertia'
      ],
      workedExamples: [
        {
          id: 'tcc1-ch8-ex-lagrange-standard-1',
          difficulty: 'trung-binh',
          title: 'Đưa dạng toàn phương 3 biến về dạng chính tắc bằng Lagrange (TH có bình phương)',
          problemStatement: tex`Sử dụng phương pháp phối bình phương Lagrange, hãy đưa dạng toàn phương $Q(x_1, x_2, x_3) = x_1^2 + 5x_2^2 + 14x_3^2 + 4x_1 x_2 - 2x_1 x_3 - 12x_2 x_3$ về dạng chính tắc và ghi rõ phép biến đổi tọa độ khả nghịch tương ứng.`,
          problemLatex: tex`Q = x_1^2 + 5x_2^2 + 14x_3^2 + 4x_1 x_2 - 2x_1 x_3 - 12x_2 x_3 \xrightarrow{\text{Lagrange}} c_1 y_1^2 + c_2 y_2^2 + c_3 y_3^2 = ?`,
          goalSummary: 'Gom toàn bộ các hạng tử chứa x₁ tạo bình phương hoàn chỉnh thứ nhất, khai triển hằng đẳng thức 2 biến ở phần bù và thu gọn theo (x₂, x₃), tiếp tục gom bình phương cho x₂ để ra 3 bình phương độc lập.',
          finalAnswerLatex: tex`Q = y_1^2 + y_2^2 - 3y_3^2 \quad \text{với phép đổi biến } \begin{cases} y_1 = x_1 + 2x_2 - x_3 \\ y_2 = x_2 - 4x_3 \\ y_3 = x_3 \end{cases}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Gom TẤT CẢ các hạng tử có chứa biến x₁ vào một nhóm đầu tiên',
              actionTag: 'Gom nhóm chứa x₁',
              latex: tex`Q = \big(\hlA{x_1^2 + 4x_1 x_2 - 2x_1 x_3}\big) + 5x_2^2 - 12x_2 x_3 + 14x_3^2 = \big[\hlA{x_1^2 + 2 x_1 (2x_2 - x_3)}\big] + 5x_2^2 - 12x_2 x_3 + 14x_3^2`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Hệ số của $x_1^2$ bằng $1$ cực đẹp! Ta gom hết cả $3$ hạng tử chứa $x_1$ là $x_1^2 + 4x_1 x_2 - 2x_1 x_3$, đặt $2x_1$ làm nhân tử chung cho hai tích chéo để lộ rõ phần phụ $B = (2x_2 - x_3)$.`,
              narrationText: 'Bước 1: Gom tất cả ba số hạng có chứa x1 vào một nhóm và đặt 2 x1 ra ngoài hai số hạng tích chéo, làm xuất hiện dạng A bình cộng 2 A B với B bằng 2 x2 trừ x3.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch8-lagrange-completing-squares',
                  role: 'primary',
                  whyUsed: 'Bước 1 thuật toán Lagrange: cô lập mọi hạng tử chứa biến dẫn đầu x₁.',
                  mappings: [
                    { symbolLatex: tex`A`, expressionLatex: tex`x_1` },
                    { symbolLatex: tex`B`, expressionLatex: tex`2x_2 - x_3` }
                  ]
                },
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Đặt 2x₁ ra ngoài: 4x₁x₂ - 2x₁x₃ = 2x₁(2x₂ - x₃).',
                  mappings: [
                    { symbolLatex: tex`4x_1 x_2 - 2x_1 x_3`, expressionLatex: tex`2x_1(2x_2 - x_3)` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'x₁² có hệ số bằng 1 và xuất hiện trong 4x₁x₂ cùng -2x₁x₃.',
                whyThisStep: 'Viết dưới dạng x₁² + 2·x₁·(2x₂ - x₃) giúp nhìn thấy ngay lượng cần thêm bớt là +(2x₂ - x₃)² - (2x₂ - x₃)²!',
                pitfallToAvoid: 'Kiểm tra bên ngoài ngoặc vuông tuyệt đối không còn sót bất kỳ chữ x₁ nào!'
              }
            },
            {
              stepIndex: 2,
              title: 'Thêm bớt (2x₂ − x₃)² để khóa chặt x₁ vào hằng đẳng thức bình phương đầu tiên',
              actionTag: 'Thêm bớt tạo bình phương thứ 1',
              latex: tex`Q = \big[x_1^2 + 2x_1(2x_2 - x_3) + \hlM{(2x_2 - x_3)^2}\big] \hlM{- (2x_2 - x_3)^2} + 5x_2^2 - 12x_2 x_3 + 14x_3^2 = \hlR{(x_1 + 2x_2 - x_3)^2} - (2x_2 - x_3)^2 + 5x_2^2 - 12x_2 x_3 + 14x_3^2`,
              transitionLabel: 'Cộng và trừ (2x₂ − x₃)² rồi đóng hằng đẳng thức',
              explanation: tex`Ba số hạng trong ngoặc vuông khớp hằng đẳng thức $(A + B)^2 = \big(x_1 + (2x_2 - x_3)\big)^2 = (x_1 + 2x_2 - x_3)^2$. Biến $x_1$ đã bị nhốt gọn hoàn toàn trong bình phương thứ nhất!`,
              narrationText: 'Bước 2: Cộng thêm và trừ đi bình phương của 2 x2 trừ x3, nhóm ba số hạng đầu thành hằng đẳng thức x1 cộng 2 x2 trừ x3 tất cả bình phương.',
              durationMs: 5000,
              formulaRefs: [
                {
                  formulaId: 'pre-id-square-sum',
                  role: 'prerequisite',
                  whyUsed: 'Áp dụng A² + 2AB + B² = (A + B)² với A = x₁ và B = 2x₂ - x₃.',
                  mappings: [
                    { symbolLatex: tex`(A + B)^2`, expressionLatex: tex`(x_1 + 2x_2 - x_3)^2` }
                  ]
                },
                {
                  formulaId: 'tcc1-ch8-lagrange-completing-squares',
                  role: 'primary',
                  whyUsed: 'Hoàn tất bình phương độc lập thứ nhất chứa x₁.',
                  mappings: [
                    { symbolLatex: tex`y_1`, expressionLatex: tex`x_1 + 2x_2 - x_3` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Cụm x₁² + 2x₁(2x₂ - x₃).',
                whyThisStep: 'Cộng bao nhiêu bên trong ngoặc vuông thì phải TRỪ ĐI đúng bấy nhiêu ở ngay bên ngoài để biểu thức không đổi!',
                pitfallToAvoid: 'Nhớ dấu trước phần bù (2x₂ - x₃)² ở ngoài ngoặc vuông là DẤU TRỪ!'
              }
            },
            {
              stepIndex: 3,
              title: 'Khai triển hằng đẳng thức −(2x₂ − x₃)² và phá ngoặc đổi dấu',
              actionTag: 'Khai triển & đổi dấu phần bù',
              latex: tex`Q = (x_1 + 2x_2 - x_3)^2 - \big(\hlT{4x_2^2 - 4x_2 x_3 + x_3^2}\big) + 5x_2^2 - 12x_2 x_3 + 14x_3^2 = (x_1 + 2x_2 - x_3)^2 \hlR{- 4x_2^2 + 4x_2 x_3 - x_3^2} + 5x_2^2 - 12x_2 x_3 + 14x_3^2`,
              transitionLabel: 'Bung (2x₂ − x₃)² rồi đổi dấu toàn bộ ngoặc',
              explanation: tex`Khai triển $(2x_2 - x_3)^2 = 4x_2^2 - 4x_2 x_3 + x_3^2$ trong ngoặc đơn trước, sau đó phá dấu trừ đằng trước đổi thành $-4x_2^2 + 4x_2 x_3 - x_3^2$.`,
              narrationText: 'Bước 3: Khai triển bình phương hiệu 2 x2 trừ x3 được 4 x2 bình trừ 4 x2 x3 cộng x3 bình, sau đó phá ngoặc trước dấu trừ đổi thành âm 4 x2 bình cộng 4 x2 x3 trừ x3 bình.',
              durationMs: 5000,
              formulaRefs: [
                {
                  formulaId: 'pre-id-square-diff',
                  role: 'prerequisite',
                  whyUsed: 'Khai triển (2x₂ - x₃)² = (2x₂)² - 2(2x₂)(x₃) + x₃² = 4x₂² - 4x₂x₃ + x₃².',
                  mappings: [
                    { symbolLatex: tex`(a - b)^2`, expressionLatex: tex`4x_2^2 - 4x_2 x_3 + x_3^2` }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Đổi dấu cả ba hạng tử khi phá ngoặc có dấu trừ đằng trước.',
                  mappings: [
                    { symbolLatex: tex`-(a - b + c)`, expressionLatex: tex`-4x_2^2 + 4x_2 x_3 - x_3^2` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Dấu trừ đứng ngay trước hằng đẳng thức -(2x₂ - x₃)².',
                whyThisStep: 'Tách làm 2 thao tác (khai triển trong ngoặc → mới phá dấu trừ) giúp triệt tiêu 100% lỗi sai dấu của -4x₂x₃ biến thành +4x₂x₃!',
                pitfallToAvoid: 'Nếu vừa khai triển nhẩm vừa đổi dấu một lúc, 80% sinh viên sẽ viết nhầm thành -4x₂x₃ hoặc +x₃²!'
              }
            },
            {
              stepIndex: 4,
              title: 'Thu gọn các hạng tử đồng dạng theo hai biến còn lại (x₂, x₃)',
              actionTag: 'Thu gọn phần dư 2 biến',
              latex: tex`Q = (x_1 + 2x_2 - x_3)^2 + (\hlT{5 - 4})x_2^2 + (\hlT{4 - 12})x_2 x_3 + (\hlT{14 - 1})x_3^2 = (x_1 + 2x_2 - x_3)^2 + \hlR{x_2^2 - 8x_2 x_3 + 13x_3^2}`,
              transitionLabel: 'Gom hệ số x₂², x₂x₃ và x₃²',
              explanation: tex`Cộng trừ các hạng tử đồng dạng: $(5 - 4)x_2^2 = x_2^2$; $(4 - 12)x_2 x_3 = -8x_2 x_3$; $(14 - 1)x_3^2 = 13x_3^2$. Bài toán $3$ biến nay đã rớt xuống chỉ còn một tam thức bậc hai $2$ biến $x_2^2 - 8x_2 x_3 + 13x_3^2$!`,
              narrationText: 'Bước 4: Gom các số hạng đồng dạng của x2 và x3: phần dư rút gọn cực đẹp thành x2 bình trừ 8 x2 x3 cộng 13 x3 bình.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Gom hệ số các đơn thức đồng dạng.',
                  mappings: [
                    { symbolLatex: tex`5x_2^2 - 4x_2^2`, expressionLatex: tex`x_2^2` },
                    { symbolLatex: tex`4x_2 x_3 - 12x_2 x_3`, expressionLatex: tex`-8x_2 x_3` },
                    { symbolLatex: tex`14x_3^2 - x_3^2`, expressionLatex: tex`13x_3^2` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Biểu thức phần dư chỉ còn hai biến x₂ và x₃.',
                whyThisStep: 'Mỗi vòng lặp Lagrange làm giảm số biến tự do đi 1 biến.',
                pitfallToAvoid: 'Cẩn thận 4 - 12 = -8 và 14 - 1 = 13.'
              }
            },
            {
              stepIndex: 5,
              title: 'Phối bình phương lần thứ hai cho biến x₂ trên phần dư x₂² − 8x₂x₃ + 13x₃²',
              actionTag: 'Thêm bớt 16x₃² tạo bình phương thứ 2',
              latex: tex`Q = (x_1 + 2x_2 - x_3)^2 + \big(\hlT{x_2^2 - 2\cdot x_2 \cdot 4x_3} + \hlM{16x_3^2}\big) \hlM{- 16x_3^2} + 13x_3^2 = (x_1 + 2x_2 - x_3)^2 + \hlR{(x_2 - 4x_3)^2} \hlR{- 3x_3^2}`,
              transitionLabel: 'Thêm bớt (4x₃)² = 16x₃²',
              explanation: tex`Ta có $x_2^2 - 8x_2 x_3 = x_2^2 - 2 \cdot x_2 \cdot (4x_3)$, cần cộng thêm $(4x_3)^2 = 16x_3^2$ để đóng thành $(x_2 - 4x_3)^2$ và trừ bù $-16x_3^2 + 13x_3^2 = -3x_3^2$. Toàn bộ các tích chéo đã biến mất 100%!`,
              narrationText: 'Bước 5: Phối bình phương cho x2 bằng cách tách âm 8 x2 x3 thành trừ 2 nhân x2 nhân 4 x3, thêm bớt 16 x3 bình để thu được bình phương thứ hai là x2 trừ 4 x3 tất cả bình và số hạng cuối âm 3 x3 bình.',
              durationMs: 5000,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch8-lagrange-completing-squares',
                  role: 'primary',
                  whyUsed: 'Bước lặp Lagrange thứ hai khử tích chéo cuối cùng x₂x₃.',
                  mappings: [
                    { symbolLatex: tex`y_2`, expressionLatex: tex`x_2 - 4x_3` },
                    { symbolLatex: tex`c_3 y_3^2`, expressionLatex: tex`-3x_3^2` }
                  ]
                },
                {
                  formulaId: 'pre-id-square-diff',
                  role: 'prerequisite',
                  whyUsed: 'Ghép x₂² - 8x₂x₃ + 16x₃² = (x₂ - 4x₃)².',
                  mappings: [
                    { symbolLatex: tex`a^2 - 2ab + b^2`, expressionLatex: tex`x_2^2 - 8x_2 x_3 + 16x_3^2` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Cụm x₂² - 8x₂x₃.',
                whyThisStep: 'Chia đôi hệ số 8 được 4, bình phương của 4 là 16, nên thêm +16x₃² và bớt -16x₃².',
                pitfallToAvoid: 'Chú ý -16 + 13 = -3 mang dấu âm (-3x₃²).'
              }
            },
            {
              stepIndex: 6,
              title: 'Đặt hệ biến mới (y₁, y₂, y₃), kiểm tra tính khả nghịch và kết luận dạng chính tắc',
              actionTag: 'Đặt biến mới & kết luận',
              latex: tex`\text{Đặt } \begin{cases} \hlR{y_1 = x_1 + 2x_2 - x_3} \\ \hlR{y_2 = x_2 - 4x_3} \\ \hlR{y_3 = x_3} \end{cases} \;\; \left(\det C = \begin{vmatrix} 1 & 2 & -1 \\ 0 & 1 & -4 \\ 0 & 0 & 1 \end{vmatrix} = \hlA{1 \neq 0}\right) \implies Q = \hlR{y_1^2 + y_2^2 - 3y_3^2}`,
              transitionLabel: 'Đặt y₁, y₂, y₃ tạo ma trận tam giác trên khả nghịch',
              explanation: tex`Ma trận chuyển biến $C$ luôn tự động có dạng tam giác trên với đường chéo gồm toàn số $1$ nên $\det C = 1 \neq 0$ (chắc chắn khả nghịch!). Trong hệ tọa độ mới, dạng toàn phương có dạng chính tắc $Q = y_1^2 + y_2^2 - 3y_3^2$.`,
              narrationText: 'Bước 6: Đặt y1 bằng x1 cộng 2 x2 trừ x3, y2 bằng x2 trừ 4 x3 và y3 bằng x3. Phép đổi biến có định thức tam giác bằng 1 khác 0 nên khả nghịch, đưa Q về dạng chính tắc y1 bình cộng y2 bình trừ 3 y3 bình.',
              durationMs: 5000,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch8-lagrange-completing-squares',
                  role: 'primary',
                  whyUsed: 'Khai báo tường minh phép đổi biến tuyến tính khả nghịch và kết luận dạng chính tắc.',
                  mappings: [
                    { symbolLatex: tex`c_1, c_2, c_3`, expressionLatex: tex`1, \; 1, \; -3` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Tổng của 3 bình phương độc lập vừa xuất hiện.',
                whyThisStep: 'Ma trận của y theo x có dạng bậc thang (y₁ chứa x₁,x₂,x₃; y₂ chứa x₂,x₃; y₃ chứa x₃) nên 100% độc lập tuyến tính!',
                pitfallToAvoid: 'Nếu đề yêu cầu viết ngược x theo y (x = P y), chỉ việc thế ngược từ dưới lên: x₃ = y₃, x₂ = y₂ + 4y₃, x₁ = y₁ - 2y₂ - 7y₃!'
              }
            }
          ]
        },
        {
          id: 'tcc1-ch8-ex-lagrange-cross-only-2',
          difficulty: 'kho',
          title: 'Chính tắc hóa Lagrange trường hợp KHÔNG CÓ số hạng bình phương (chỉ có tích chéo)',
          problemStatement: tex`Đưa dạng toàn phương $Q(x_1, x_2, x_3) = 2x_1 x_2 + 4x_1 x_3 - 6x_2 x_3$ (khuyết toàn bộ $x_1^2, x_2^2, x_3^2$) về dạng chính tắc bằng phương pháp Lagrange và xác định phép biến đổi tọa độ $x = P y$.`,
          problemLatex: tex`Q(x_1, x_2, x_3) = 2x_1 x_2 + 4x_1 x_3 - 6x_2 x_3 \xrightarrow{\text{Lagrange}} c_1 y_1^2 + c_2 y_2^2 + c_3 y_3^2 = ?`,
          goalSummary: 'Dùng phép đặt phá băng x₁ = z₁ + z₂, x₂ = z₁ − z₂, x₃ = z₃ để biến 2x₁x₂ thành 2z₁² − 2z₂², sau đó phối bình phương Lagrange cho z₁ rồi cho z₂, cuối cùng thế nối z theo y để rút ra x = P y.',
          finalAnswerLatex: tex`Q = 2y_1^2 - 2y_2^2 + \frac{25}{2}y_3^2 \quad \text{với } \begin{cases} x_1 = y_1 + y_2 - 3y_3 \\ x_2 = y_1 - y_2 + 2y_3 \\ x_3 = y_3 \end{cases}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Nhận diện dạng thuần tích chéo và đặt phép đổi biến phá băng x → z',
              actionTag: 'Đặt x₁ = z₁ + z₂, x₂ = z₁ − z₂',
              latex: tex`a_{11} = a_{22} = a_{33} = 0 \implies \text{Đặt } \begin{cases} \hlR{x_1 = z_1 + z_2} \\ \hlR{x_2 = z_1 - z_2} \\ \hlR{x_3 = z_3} \end{cases} \quad \left(\det = \begin{vmatrix} 1 & 1 & 0 \\ 1 & -1 & 0 \\ 0 & 0 & 1 \end{vmatrix} = -2 \neq 0\right)`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Vì cả $3$ hệ số bình phương $x_1^2, x_2^2, x_3^2$ đều bằng $0$, ta không thể gom bình phương ngay. Do hệ số của $x_1 x_2$ là $2 \neq 0$, ta áp dụng phép đặt chuẩn của Lagrange $x_1 = z_1 + z_2, \; x_2 = z_1 - z_2, \; x_3 = z_3$ (khả nghịch vì $\det = -2 \neq 0$).`,
              narrationText: 'Bước 1: Vì biểu thức khuyết sạch cả ba số hạng bình phương, ta dùng phép đặt phá băng của Lagrange: x1 bằng z1 cộng z2, x2 bằng z1 trừ z2 và x3 bằng z3.',
              durationMs: 5000,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch8-lagrange-completing-squares',
                  role: 'primary',
                  whyUsed: 'Phép đổi biến phụ Lagrange chuyên trị trường hợp thuần tích chéo.',
                  mappings: [
                    { symbolLatex: tex`x_1, x_2`, expressionLatex: tex`z_1 + z_2, \; z_1 - z_2` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Biểu thức chỉ toàn x₁x₂, x₁x₃, x₂x₃ mà không có x₁², x₂², x₃² nào cả!',
                whyThisStep: 'Tích (z₁ + z₂)(z₁ - z₂) = z₁² - z₂² sẽ lập tức tạo ra hai số hạng bình phương khác 0 mà không đẻ thêm tích chéo z₁z₂!',
                pitfallToAvoid: 'Nếu đề khuyết x₁x₂ mà có x₁x₃ ≠ 0 thì bạn đặt x₁ = z₁ + z₃, x₃ = z₁ - z₃, x₂ = z₂ tương ứng!'
              }
            },
            {
              stepIndex: 2,
              title: 'Thay phép đặt x → z vào biểu thức Q',
              actionTag: 'Thế x theo z vào Q',
              latex: tex`Q = 2\hlT{(z_1 + z_2)(z_1 - z_2)} + 4\hlT{(z_1 + z_2)}z_3 - 6\hlT{(z_1 - z_2)}z_3`,
              transitionLabel: 'Thay x₁, x₂, x₃ bằng biểu thức của z₁, z₂, z₃',
              explanation: tex`Thay $x_1 = z_1 + z_2$, $x_2 = z_1 - z_2$ và $x_3 = z_3$ vào cả ba hạng tử của $Q$.`,
              narrationText: 'Bước 2: Thay x1 bằng z1 cộng z2, x2 bằng z1 trừ z2 và x3 bằng z3 vào toàn bộ ba số hạng của dạng toàn phương Q.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch8-lagrange-completing-squares',
                  role: 'primary',
                  whyUsed: 'Chuyển dạng toàn phương sang hệ biến trung gian (z₁, z₂, z₃).',
                  mappings: [
                    { symbolLatex: tex`2x_1 x_2`, expressionLatex: tex`2(z_1 + z_2)(z_1 - z_2)` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Số hạng thứ ba có dấu trừ -6(z₁ - z₂)z₃.',
                whyThisStep: 'Giữ ngoặc đơn rõ ràng trước khi nhân bung để tránh sai dấu -6 nhân (-z₂).',
                pitfallToAvoid: 'Cẩn thận -6(z₁ - z₂)z₃ khi phá ngoặc sẽ thành -6z₁z₃ + 6z₂z₃!'
              }
            },
            {
              stepIndex: 3,
              title: 'Khai triển hiệu hai bình phương và thu gọn các tích chéo theo biến z',
              actionTag: 'Khai triển & thu gọn theo z',
              latex: tex`Q = 2(\hlA{z_1^2 - z_2^2}) + 4z_1 z_3 + 4z_2 z_3 - 6z_1 z_3 + 6z_2 z_3 = \hlR{2z_1^2 - 2z_2^2 - 2z_1 z_3 + 10z_2 z_3}`,
              transitionLabel: 'Dùng (z₁+z₂)(z₁−z₂) = z₁²−z₂² và gom hạng tử đồng dạng',
              explanation: tex`Ta có $2(z_1^2 - z_2^2) = 2z_1^2 - 2z_2^2$; gom $(4 - 6)z_1 z_3 = -2z_1 z_3$ và $(4 + 6)z_2 z_3 = +10z_2 z_3$. Đặc biệt không hề có tích chéo $z_1 z_2$!`,
              narrationText: 'Bước 3: Áp dụng hằng đẳng thức hiệu hai bình phương và thu gọn các số hạng đồng dạng: ta được 2 z1 bình trừ 2 z2 bình trừ 2 z1 z3 cộng 10 z2 z3.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'pre-id-diff-squares',
                  role: 'prerequisite',
                  whyUsed: 'Khai triển (z₁ + z₂)(z₁ - z₂) = z₁² - z₂².',
                  mappings: [
                    { symbolLatex: tex`(a + b)(a - b)`, expressionLatex: tex`z_1^2 - z_2^2` }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-mul',
                  role: 'prerequisite',
                  whyUsed: 'Nhân dấu âm -6(-z₂)z₃ = +6z₂z₃.',
                  mappings: [
                    { symbolLatex: tex`(-6)(-z_2)`, expressionLatex: tex`+6z_2` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Đã xuất hiện 2z₁² và -2z₂², đồng thời z₁ chỉ ghép cặp với z₃, z₂ cũng chỉ ghép cặp với z₃!',
                whyThisStep: 'Nhờ không có z₁z₂, việc gom bình phương cho z₁ và cho z₂ tách rời thành 2 cụm hoàn toàn độc lập!',
                pitfallToAvoid: 'Đừng dừng ở đây! Vẫn còn hai tích chéo -2z₁z₃ và +10z₂z₃ phải khử nốt!'
              }
            },
            {
              stepIndex: 4,
              title: 'Phối bình phương độc lập cho cụm chứa z₁',
              actionTag: 'Gom bình phương theo z₁',
              latex: tex`2z_1^2 - 2z_1 z_3 = 2\big(z_1^2 - z_1 z_3\big) = 2\left[\left(z_1 - \hlA{\frac{1}{2}z_3}\right)^2 - \hlM{\frac{1}{4}z_3^2}\right] = \hlR{2\left(z_1 - \frac{1}{2}z_3\right)^2 - \frac{1}{2}z_3^2}`,
              transitionLabel: 'Đặt 2 ra ngoài và thêm bớt (z₃/2)² = z₃²/4',
              explanation: tex`Đặt hệ số $2$ ra ngoài cụm $(z_1^2 - z_1 z_3) = \big(z_1^2 - 2 \cdot z_1 \cdot \frac{1}{2}z_3 + \frac{1}{4}z_3^2\big) - \frac{1}{4}z_3^2$, sau đó nhân phân phối số $2$ vào phần bù: $2 \cdot (-\frac{1}{4}z_3^2) = -\frac{1}{2}z_3^2$.`,
              narrationText: 'Bước 4: Gom bình phương cho cụm chứa z1: đặt 2 ra ngoài ngoặc, thêm bớt một phần tư z3 bình bên trong rồi nhân phân phối 2 trở lại, ta được 2 nhân z1 trừ một phần hai z3 tất cả bình, trừ đi một phần hai z3 bình.',
              durationMs: 5200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch8-lagrange-completing-squares',
                  role: 'primary',
                  whyUsed: 'Phối bình phương Lagrange khi hệ số dẫn đầu a₁₁ = 2 ≠ 1.',
                  mappings: [
                    { symbolLatex: tex`y_1`, expressionLatex: tex`z_1 - \frac{1}{2}z_3` }
                  ]
                },
                {
                  formulaId: 'pre-id-square-diff',
                  role: 'prerequisite',
                  whyUsed: 'Tạo hằng đẳng thức z₁² - z₁z₃ + (1/4)z₃² = (z₁ - (1/2)z₃)².',
                  mappings: [
                    { symbolLatex: tex`b`, expressionLatex: tex`\frac{1}{2}z_3` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Hệ số trước z₁² là số 2 (khác 1).',
                whyThisStep: 'Khi đặt số 2 ra ngoài ngoặc vuông, lúc phá ngoặc vuông PHẢI NHÂN SỐ 2 vào cả phần bù -1/4 z₃² để thành -1/2 z₃²!',
                pitfallToAvoid: 'Quên nhân hệ số 2 bên ngoài vào phần bù (để nguyên -1/4 z₃²) là lỗi làm sai 50% bài thi tự luận dạng này!'
              }
            },
            {
              stepIndex: 5,
              title: 'Phối bình phương độc lập cho cụm chứa z₂',
              actionTag: 'Gom bình phương theo z₂',
              latex: tex`-2z_2^2 + 10z_2 z_3 = -2\big(z_2^2 - 5z_2 z_3\big) = -2\left[\left(z_2 - \hlA{\frac{5}{2}z_3}\right)^2 - \hlM{\frac{25}{4}z_3^2}\right] = \hlR{-2\left(z_2 - \frac{5}{2}z_3\right)^2 + \frac{25}{2}z_3^2}`,
              transitionLabel: 'Đặt −2 ra ngoài và thêm bớt (5z₃/2)² = 25z₃²/4',
              explanation: tex`Đặt $-2$ ra ngoài đổi dấu bên trong thành $(z_2^2 - 5z_2 z_3) = (z_2 - \frac{5}{2}z_3)^2 - \frac{25}{4}z_3^2$. Nhân $-2$ vào phần bù: $(-2) \cdot (-\frac{25}{4}z_3^2) = +\frac{25}{2}z_3^2$ (mang dấu CỘNG!).`,
              narrationText: 'Bước 5: Gom bình phương cho cụm chứa z2: đặt âm 2 ra ngoài đổi dấu thành z2 bình trừ 5 z2 z3, thêm bớt 25 phần 4 z3 bình rồi nhân âm 2 vào phần bù đổi thành cộng 25 phần 2 z3 bình.',
              durationMs: 5200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch8-lagrange-completing-squares',
                  role: 'primary',
                  whyUsed: 'Phối bình phương Lagrange khi hệ số dẫn đầu âm (-2).',
                  mappings: [
                    { symbolLatex: tex`y_2`, expressionLatex: tex`z_2 - \frac{5}{2}z_3` }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-mul',
                  role: 'prerequisite',
                  whyUsed: 'Nhân hai số âm (-2) · (-25/4) = +25/2.',
                  mappings: [
                    { symbolLatex: tex`(-2)\left(-\frac{25}{4}\right)`, expressionLatex: tex`+\frac{25}{2}` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Đặt nhân tử âm (-2) ra trước ngoặc vuông.',
                whyThisStep: 'Hai lần đổi dấu liên tiếp: (+10z₂z₃ chia -2 thành -5z₂z₃) và (-2 nhân -25/4 thành +25/2)!',
                pitfallToAvoid: 'Kiểm tra ngược bằng cách bung -2(z₂ - 5/2 z₃)² + 25/2 z₃² xem có về đúng -2z₂² + 10z₂z₃ không — khớp 100%!'
              }
            },
            {
              stepIndex: 6,
              title: 'Cộng gộp hai cụm vừa gom để thu được dạng chính tắc',
              actionTag: 'Cộng gộp ra dạng chính tắc',
              latex: tex`Q = 2\left(z_1 - \frac{1}{2}z_3\right)^2 - 2\left(z_2 - \frac{5}{2}z_3\right)^2 + \left(\hlT{-\frac{1}{2} + \frac{25}{2}}\right)z_3^2 = \hlR{2y_1^2 - 2y_2^2 + 12y_3^2}`,
              transitionLabel: 'Thu gọn (−1/2 + 25/2)z₃² = 12z₃² và đặt y₁, y₂, y₃',
              explanation: tex`Cộng hai phần dư của $z_3^2$: $-\frac{1}{2}z_3^2 + \frac{25}{2}z_3^2 = \frac{24}{2}z_3^2 = 12z_3^2$ nguyên chẵn tuyệt đẹp! Đặt $y_1 = z_1 - \frac{1}{2}z_3$, $y_2 = z_2 - \frac{5}{2}z_3$, $y_3 = z_3$ ta được dạng chính tắc $Q = 2y_1^2 - 2y_2^2 + 12y_3^2$.`,
              narrationText: 'Bước 6: Cộng hai cụm lại với nhau, hai số hạng của z3 bình là âm 1 phần 2 cộng 25 phần 2 rút gọn chẵn bằng 12 z3 bình. Đặt hệ biến mới y1, y2, y3 ta thu được dạng chính tắc 2 y1 bình trừ 2 y2 bình cộng 12 y3 bình.',
              durationMs: 5000,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Cộng hai phân số cùng mẫu 2: (-1 + 25)/2 = 24/2 = 12.',
                  mappings: [
                    { symbolLatex: tex`-\frac{1}{2} + \frac{25}{2}`, expressionLatex: tex`\frac{24}{2} = 12` }
                  ]
                },
                {
                  formulaId: 'tcc1-ch8-lagrange-completing-squares',
                  role: 'primary',
                  whyUsed: 'Thu được dạng chính tắc hoàn chỉnh không còn tích chéo.',
                  mappings: [
                    { symbolLatex: tex`Q`, expressionLatex: tex`2y_1^2 - 2y_2^2 + 12y_3^2` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Tổng -1/2 + 25/2 = 24/2 = 12 rút gọn ra số nguyên đẹp.',
                whyThisStep: 'Còn bước cuối cùng: không được để phép đổi biến lửng lơ ở biến phụ z mà phải nối x trực tiếp theo y!',
                pitfallToAvoid: 'Chú ý -1/2 + 25/2 = 24/2 = 12 (đừng cộng nhầm thành 26/2 = 13!).'
              }
            },
            {
              stepIndex: 7,
              title: 'Rút z theo y rồi thế ngược vào phép đặt Bước 1 để chốt phép đổi biến x = P y',
              actionTag: 'Nối biến x → z → y',
              latex: tex`\begin{cases} z_1 = y_1 + \frac{1}{2}y_3 \\ z_2 = y_2 + \frac{5}{2}y_3 \\ z_3 = y_3 \end{cases} \implies \begin{cases} x_1 = z_1 + z_2 = \hlR{y_1 + y_2 + 3y_3} \\ x_2 = z_1 - z_2 = \hlR{y_1 - y_2 - 2y_3} \\ x_3 = \hlR{y_3} \end{cases}, \quad Q = \hlR{2y_1^2 - 2y_2^2 + 12y_3^2}`,
              transitionLabel: 'Thay z₁, z₂, z₃ theo y₁, y₂, y₃ vào x₁, x₂, x₃',
              explanation: tex`Từ Bước 6 rút $z_1 = y_1 + \frac{1}{2}y_3$, $z_2 = y_2 + \frac{5}{2}y_3$, $z_3 = y_3$. Thế vào Bước 1: $x_1 = z_1 + z_2 = y_1 + y_2 + (\frac{1}{2} + \frac{5}{2})y_3 = y_1 + y_2 + 3y_3$; $x_2 = z_1 - z_2 = y_1 - y_2 + (\frac{1}{2} - \frac{5}{2})y_3 = y_1 - y_2 - 2y_3$; $x_3 = y_3$. Toàn bộ phân số tự triệt tiêu sạch sẽ! (Thử điểm $y = (0, 0, 1) \Rightarrow x = (3, -2, 1) \Rightarrow Q = 2(-6) + 4(3) - 6(-2) = -12 + 12 + 12 = 12 = 12y_3^2$, đúng $100\%$!).`,
              narrationText: 'Bước 7: Rút z1, z2, z3 theo y1, y2, y3 rồi thay vào công thức của x1, x2, x3 ở Bước 1, mọi phân số đều cộng trừ triệt tiêu thành số nguyên: x1 bằng y1 cộng y2 cộng 3 y3, x2 bằng y1 trừ y2 trừ 2 y3 và x3 bằng y3.',
              durationMs: 5500,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch8-lagrange-completing-squares',
                  role: 'primary',
                  whyUsed: 'Hợp thành hai phép đổi biến khả nghịch x → z và z → y thành phép đổi biến trực tiếp x = P y.',
                  mappings: [
                    { symbolLatex: tex`x_1`, expressionLatex: tex`y_1 + y_2 + 3y_3` },
                    { symbolLatex: tex`x_2`, expressionLatex: tex`y_1 - y_2 - 2y_3` },
                    { symbolLatex: tex`x_3`, expressionLatex: tex`y_3` }
                  ]
                },
                {
                  formulaId: 'pre-alg-transpose',
                  role: 'prerequisite',
                  whyUsed: 'Chuyển vế đổi dấu từ y₁ = z₁ - (1/2)z₃ sang z₁ = y₁ + (1/2)y₃.',
                  mappings: [
                    { symbolLatex: tex`y_1 = z_1 - \frac{1}{2}y_3`, expressionLatex: tex`z_1 = y_1 + \frac{1}{2}y_3` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Hoàn thành cả dạng chính tắc và phép đổi biến x = P y.',
                whyThisStep: 'Mẹo thử điểm đặc trị y = (0, 0, 1) ⇒ x = (3, -2, 1) ra Q = 12 chỉ mất 5 giây giúp phát hiện mọi sai sót dấu ở cả 7 bước!',
                pitfallToAvoid: 'Chú ý khi chuyển vế y₁ = z₁ - 1/2 y₃ phải đổi dấu thành z₁ = y₁ + 1/2 y₃!'
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc1-ch8-q-lag-1',
          question: tex`Khi đưa dạng toàn phương $Q(x_1, x_2) = x_1^2 - 6x_1 x_2 + 4x_2^2$ về dạng chính tắc bằng phương pháp phối bình phương Lagrange với $y_1 = x_1 - 3x_2$ và $y_2 = x_2$, ta thu được biểu thức nào?`,
          options: [
            tex`y_1^2 + 13y_2^2`,
            tex`y_1^2 - 5y_2^2`,
            tex`y_1^2 + 4y_2^2`,
            tex`y_1^2 - 2y_2^2`
          ],
          correctIndex: 1,
          explanation: tex`Ta có $Q = (x_1^2 - 6x_1 x_2 + 9x_2^2) - 9x_2^2 + 4x_2^2 = (x_1 - 3x_2)^2 - 5x_2^2 = y_1^2 - 5y_2^2$. Đáp án $y_1^2 + 13y_2^2$ là lỗi cộng nhầm $+9x_2^2 + 4x_2^2$ thay vì trừ bù $-9x_2^2$!`
        },
        {
          id: 'tcc1-ch8-q-lag-2',
          question: tex`Cho dạng toàn phương $Q(x_1, x_2, x_3) = 4x_1 x_2 - 2x_1 x_3 + 6x_2 x_3$ không chứa bất kỳ số hạng bình phương nào. Phép đặt phụ đầu tiên nào sau đây là ĐÚNG theo thuật toán Lagrange để làm xuất hiện số hạng bình phương?`,
          options: [
            tex`x_1 = z_1 + z_2, \quad x_2 = z_1 + z_2, \quad x_3 = z_3`,
            tex`x_1 = z_1 + z_2, \quad x_2 = z_1 - z_2, \quad x_3 = z_3`,
            tex`x_1 = z_1^2, \quad x_2 = z_2^2, \quad x_3 = z_3`,
            tex`x_1 = 0, \quad x_2 = z_2, \quad x_3 = z_3`
          ],
          correctIndex: 1,
          explanation: tex`Phép đặt tuyến tính khả nghịch $x_1 = z_1 + z_2, \; x_2 = z_1 - z_2, \; x_3 = z_3$ ($\det = -2 \neq 0$) biến $4x_1 x_2 = 4(z_1^2 - z_2^2)$ sinh ra ngay hai bình phương. Đáp án đầu suy biến ($\det = 0$), đáp án thứ ba phi tuyến (bậc 4), đáp án cuối làm mất biến!`
        }
      ]
    },

    // =========================================================================
    // 3. BIẾN ĐỔI TRỰC GIAO DẠNG TOÀN PHƯƠNG & LUẬT QUÁN TÍNH SYLVESTER
    // =========================================================================
    {
      id: 'tcc1-ch8-orthogonal-transform-inertia',
      kind: 'main',
      courseId: 'tcc1',
      chapterId: 'tcc1-ch8-quadratic-forms',
      order: 3,
      title: 'Đưa Dạng toàn phương về Dạng chính tắc bằng Phép biến đổi trực giao & Luật quán tính Sylvester',
      shortTitle: 'Biến đổi trực giao & Luật quán tính',
      level: 'nang-cao',
      universityTopic: 'Đại số tuyến tính — Trục chính của Dạng toàn phương & Luật quán tính Sylvester',
      formulaLatex: tex`x = Q y \; (Q^T Q = I) \implies Q(x) = x^T A x = y^T (Q^T A Q) y = \lambda_1 y_1^2 + \lambda_2 y_2^2 + \dots + \lambda_n y_n^2`,
      conditionsLatex: tex`A \text{ là ma trận đối xứng thực của } Q(x); \; \lambda_1, \dots, \lambda_n \text{ là các trị riêng của } A; \; Q = [e_1 \mid \dots \mid e_n] \text{ là ma trận trực giao}`,
      plainLanguage: tex`Nếu phương pháp Lagrange cho phép co giãn và xiên trục tùy ý (nên các hệ số $c_i$ thay đổi tùy cách gom), thì **phép biến đổi trực giao** $x = Q y$ chỉ dùng thuần túy phép QUAY (và đối xứng) hệ trục vuông góc mà không hề làm biến dạng khoảng cách hay góc độ! Khi xoay hệ trục trùng khít với cơ sở trực chuẩn các vector riêng của ma trận đối xứng $A$ (Chương 7), dạng chính tắc thu được có các hệ số chính là **các trị riêng** $\lambda_1 y_1^2 + \dots + \lambda_n y_n^2$! Và dù bạn dùng Lagrange, dùng trực giao hay bất kỳ phép đổi biến khả nghịch nào khác, **Luật quán tính Sylvester** khẳng định: số lượng hệ số DƯƠNG ($p$) và số lượng hệ số ÂM ($q$) trong mọi dạng chính tắc luôn BẤT BIẾN TUYỆT ĐỐI!`,
      miniExampleLatex: tex`A = \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix} \text{ có } \lambda_1 = -1, \; \lambda_2 = 3 \implies \text{Dạng chính tắc trực giao: } -y_1^2 + 3y_2^2 \; (p = 1, \; q = 1)`,
      miniExampleNote: tex`Nếu chỉ hỏi biểu thức dạng chính tắc trực giao (chưa hỏi ma trận $Q$), chỉ cần tìm các trị riêng của $A$ là đọc ra đáp số ngay!`,
      variants: [
        {
          title: 'Luật Quán tính Sylvester (Bất biến của chỉ số quán tính dương p và âm q)',
          latex: tex`Q = c_1 y_1^2 + \dots + c_n y_n^2 \implies \begin{cases} p = \text{số hệ số } c_i > 0 = \text{số trị riêng } \lambda_i > 0 \text{ (bất biến!)} \\ q = \text{số hệ số } c_i < 0 = \text{số trị riêng } \lambda_i < 0 \text{ (bất biến!)} \\ \operatorname{rank}(Q) = p + q, \qquad \text{Độ lệch (Signature)} = p - q \end{cases}`,
          note: tex`Các con số cụ thể $c_i$ trong Lagrange thường KHÁC các trị riêng $\lambda_i$ trong biến đổi trực giao, nhưng số dấu cộng ($p$) và số dấu trừ ($q$) thì LUÔN BẰNG NHAU!`
        },
        {
          title: 'Đưa về Dạng Chuẩn tắc (Normal Form — hệ số chỉ gồm +1, −1, 0)',
          latex: tex`z_i = \sqrt{|c_i|}\, y_i \implies Q = z_1^2 + \dots + z_p^2 - z_{p+1}^2 - \dots - z_{p+q}^2`,
          note: tex`Hai dạng toàn phương thực $n$ biến tương đương (đổi biến khả nghịch qua nhau được) khi và chỉ khi chúng có cùng cặp chỉ số quán tính $(p, q)$!`
        },
        {
          title: 'Ứng dụng Hình học giải tích: Nhận dạng đường bậc hai (Conic) & mặt bậc hai (Quadric)',
          latex: tex`\lambda_1 y_1^2 + \lambda_2 y_2^2 = d \; (d > 0) \implies \begin{cases} \lambda_1 > 0, \lambda_2 > 0: & \text{Elip} \\ \lambda_1 \lambda_2 < 0: & \text{Hyperbol} \\ \lambda_1 = 0 \text{ hoặc } \lambda_2 = 0: & \text{Parabol / Cặp đường thẳng} \end{cases}`,
          note: tex`Phép biến đổi trực giao giữ nguyên hình dạng và kích thước thật của Elip/Hyperbol nên là công cụ duy nhất để tìm bán trục lớn, bán trục nhỏ của đường bậc hai xoay nghiêng!`
        }
      ],
      patternRecognition: [
        tex`Đề bài ghi rõ cụm từ "Đưa dạng toàn phương về dạng chính tắc BẰNG PHÉP BIẾN ĐỔI TRỰC GIAO" (bắt buộc phải chéo hóa trực giao ma trận $A$, không được dùng Lagrange!).`,
        tex`Đề bài yêu cầu tìm chỉ số quán tính dương $p$, chỉ số quán tính âm $q$, hạng và dạng chuẩn tắc của dạng toàn phương.`,
        tex`Đề bài yêu cầu rút gọn phương trình đường bậc hai có số hạng xoay $x y$ (như $5x^2 - 4xy + 2y^2 = 6$) và gọi tên hình học của đường cong.`
      ],
      patternKeywords: [
        'phep bien doi truc giao',
        'chinh tac hoa truc giao',
        'luat quan tinh Sylvester',
        'chi so quan tinh duong',
        'chi so quan tinh am',
        'dang chuan tac',
        'nhan dang duong bac hai'
      ],
      examTips: [
        tex`Phân biệt chiến thuật phòng thi: Nếu đề hỏi "Tìm chỉ số quán tính $p, q$" — HÃY DÙNG LAGRANGE (gom bình phương đếm dấu cộng, dấu trừ chỉ mất 1 phút)! Ngược lại, nếu đề ghi rõ "Bằng phép biến đổi trực giao" — BẮT BUỘC phải lập ma trận $A$, tìm trị riêng $\lambda_i$, tìm vector riêng trực chuẩn lập $Q$ và ghi $x = Q y$!`,
        tex`Ở bài trắc nghiệm hỏi "Phép biến đổi trực giao đưa $Q(x)$ về dạng chính tắc nào sau đây?", bạn CHỈ CẦN giải phương trình đặc trưng $\det(A - \lambda I) = 0$ tìm các trị riêng $\lambda_1, \lambda_2, \lambda_3$ rồi khoanh đáp án $\lambda_1 y_1^2 + \lambda_2 y_2^2 + \lambda_3 y_3^2$ — không cần mất thời gian tìm vector riêng hay ma trận $Q$!`
      ],
      classicMistakes: [
        tex`Đề bài yêu cầu "Đưa về dạng chính tắc bằng phép biến đổi trực giao" nhưng lại làm theo phương pháp phối bình phương Lagrange: phép đổi biến Lagrange không phải ma trận trực giao ($P^T P \neq I$) nên sẽ bị chấm $0$ điểm lạc đề!`,
        tex`Quên chia đôi hệ số tích chéo khi lập ma trận $A$ ở Bước 1, kéo theo toàn bộ trị riêng $\lambda_i$ và vector riêng phía sau sai sạch!`,
        tex`Tưởng rằng hệ số $c_i$ thu được từ Lagrange chính là các trị riêng $\lambda_i$ của $A$: SAI! Chỉ có DẤU (số lượng dương $p$, số lượng âm $q$) là giống nhau theo Luật quán tính, còn độ lớn giá trị tuyệt đối thì khác nhau!`
      ],
      prerequisiteIds: [
        'pre-eq-quadratic-viet',
        'pre-rad-nth-rules',
        'tcc1-ch5-inner-product-norm-angle',
        'tcc1-ch5-orthogonal-gram-schmidt',
        'tcc1-ch7-characteristic-poly-eigen',
        'tcc1-ch7-orthogonal-diagonalization',
        'tcc1-ch8-quadratic-form-matrix',
        'tcc1-ch8-lagrange-completing-squares'
      ],
      relatedFormulaIds: [
        'tcc1-ch7-orthogonal-diagonalization',
        'tcc1-ch8-lagrange-completing-squares',
        'tcc1-ch8-sylvester-criterion-definiteness'
      ],
      workedExamples: [
        {
          id: 'tcc1-ch8-ex-orth-qf-conic-1',
          difficulty: 'trung-binh',
          title: 'Đưa dạng toàn phương về chính tắc bằng biến đổi trực giao & Nhận dạng đường Elip',
          problemStatement: tex`Bằng phép biến đổi trực giao $x = Q y$, hãy đưa dạng toàn phương $Q(x_1, x_2) = 5x_1^2 - 4x_1 x_2 + 8x_2^2$ về dạng chính tắc. Từ đó xác định chỉ số quán tính $(p, q)$ và nhận dạng đường bậc hai $5x_1^2 - 4x_1 x_2 + 8x_2^2 = 36$.`,
          problemLatex: tex`Q(x_1, x_2) = 5x_1^2 - 4x_1 x_2 + 8x_2^2 \xrightarrow{x = Q y, \; Q^T Q = I} \lambda_1 y_1^2 + \lambda_2 y_2^2 = ?`,
          goalSummary: 'Lập ma trận đối xứng A (nhớ chia đôi −4 thành −2), giải phương trình đặc trưng tìm hai trị riêng λ₁, λ₂, tìm hai vector riêng và chuẩn hóa lập ma trận trực giao Q, viết phép đổi biến x = Q y và rút gọn phương trình đường bậc hai.',
          finalAnswerLatex: tex`Q = 4y_1^2 + 9y_2^2 \; (p = 2, q = 0); \quad \begin{pmatrix} x_1 \\ x_2 \end{pmatrix} = \frac{1}{\sqrt{5}}\begin{pmatrix} 2 & -1 \\ 1 & 2 \end{pmatrix}\begin{pmatrix} y_1 \\ y_2 \end{pmatrix}; \quad \frac{y_1^2}{9} + \frac{y_2^2}{4} = 1 \text{ (Elip)}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Lập ma trận đối xứng A của dạng toàn phương trong cơ sở chính tắc',
              actionTag: 'Lập ma trận A (chia đôi −4)',
              latex: tex`Q(x_1, x_2) = \hlA{5}x_1^2 + 2(\hlT{-2})x_1 x_2 + \hlA{8}x_2^2 \implies A = \begin{pmatrix} \hlR{5} & \hlR{-2} \\ \hlR{-2} & \hlR{8} \end{pmatrix}`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Giữ nguyên hệ số bình phương $5$ và $8$ trên đường chéo chính; chia đôi hệ số tích chéo $-4$ được $a_{12} = a_{21} = -2$.`,
              narrationText: 'Bước 1: Lập ma trận đối xứng A của dạng toàn phương bằng cách giữ nguyên 5 và 8 trên đường chéo chính, chia đôi hệ số âm 4 của tích chéo thành âm 2 và âm 2.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch8-quadratic-form-matrix',
                  role: 'prerequisite',
                  whyUsed: 'Chuyển đa thức dạng toàn phương về ma trận đối xứng A.',
                  mappings: [
                    { symbolLatex: tex`a_{11}, a_{22}`, expressionLatex: tex`5, \; 8` },
                    { symbolLatex: tex`a_{12} = a_{21}`, expressionLatex: tex`\frac{-4}{2} = -2` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Đề yêu cầu "Bằng phép biến đổi trực giao".',
                whyThisStep: 'Phải đi qua con đường ma trận đối xứng A → trị riêng → vector riêng trực chuẩn (không được dùng Lagrange!).',
                pitfallToAvoid: 'Chia đôi -4 thành -2 ngay từ dòng 1!'
              }
            },
            {
              stepIndex: 2,
              title: 'Giải phương trình đặc trưng của A tìm các trị riêng',
              actionTag: 'Giải P(λ) = 0',
              latex: tex`P(\lambda) = \lambda^2 - \hlA{(5 + 8)}\lambda + \hlA{(5\cdot 8 - (-2)^2)} = \lambda^2 - 13\lambda + 36 = (\lambda - 4)(\lambda - 9) = 0 \iff \begin{bmatrix} \lambda_1 = \hlR{4} \\ \lambda_2 = \hlR{9} \end{bmatrix}`,
              transitionLabel: 'Tính tr(A) = 13, det(A) = 36 và giải bậc hai',
              explanation: tex`Vết $\operatorname{tr}(A) = 5 + 8 = 13$, định thức $\det(A) = 40 - 4 = 36$. Hai số có tổng $13$ và tích $36$ chính là $\lambda_1 = 4$ và $\lambda_2 = 9$! Lúc này ta đã biết trước dạng chính tắc chắc chắn là $4y_1^2 + 9y_2^2$!`,
              narrationText: 'Bước 2: Vết của A bằng 13 và định thức bằng 40 trừ 4 bằng 36, giải phương trình đặc trưng lambda bình trừ 13 lambda cộng 36 bằng 0 tìm được hai trị riêng là lambda 1 bằng 4 và lambda 2 bằng 9.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch7-characteristic-poly-eigen',
                  role: 'prerequisite',
                  whyUsed: 'Tìm các trị riêng của ma trận đối xứng A.',
                  mappings: [
                    { symbolLatex: tex`\lambda_1, \lambda_2`, expressionLatex: tex`4, \; 9` }
                  ]
                },
                {
                  formulaId: 'pre-eq-quadratic-viet',
                  role: 'prerequisite',
                  whyUsed: 'Tách λ² - 13λ + 36 = (λ - 4)(λ - 9) nhờ 4 + 9 = 13 và 4 · 9 = 36.',
                  mappings: [
                    { symbolLatex: tex`S, P`, expressionLatex: tex`13, \; 36` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Đã tìm ra λ₁ = 4 và λ₂ = 9.',
                whyThisStep: 'Nếu làm bài trắc nghiệm chỉ hỏi dạng chính tắc trực giao thì đến đúng dòng này khoanh 4y₁² + 9y₂² là xong trong 15 giây!',
                pitfallToAvoid: 'Làm tự luận thì bắt buộc phải đi tiếp để chỉ ra tường minh ma trận trực giao Q!'
              }
            },
            {
              stepIndex: 3,
              title: 'Tìm hai vector riêng trực giao v₁ (ứng với λ₁ = 4) và v₂ (ứng với λ₂ = 9)',
              actionTag: 'Tìm vector riêng v₁, v₂',
              latex: tex`\begin{cases} \lambda_1 = 4 \implies (A - 4I)v = 0 \iff x_1 - 2x_2 = 0 \implies v_1 = \hlR{(2, 1)^T} \\ \lambda_2 = 9 \implies (A - 9I)v = 0 \iff -4x_1 - 2x_2 = 0 \iff x_2 = -2x_1 \implies v_2 = \hlR{(-1, 2)^T} \end{cases}`,
              transitionLabel: 'Giải hai hệ (A − 4I)v = 0 và (A − 9I)v = 0',
              explanation: tex`Với $\lambda_1 = 4$: $(5 - 4)x_1 - 2x_2 = 0 \Rightarrow x_1 = 2x_2$, chọn $v_1 = (2, 1)^T$. Với $\lambda_2 = 9$: $-4x_1 - 2x_2 = 0 \Rightarrow 2x_1 + x_2 = 0$, chọn $v_2 = (-1, 2)^T$ (để $\det Q > 0$ là phép quay góc nhọn đẹp mắt!). Kiểm tra $\langle v_1, v_2 \rangle = -2 + 2 = 0$.`,
              narrationText: 'Bước 3: Giải hệ với lambda 1 bằng 4 được vector riêng v1 là 2, 1; giải hệ với lambda 2 bằng 9 được vector riêng v2 là âm 1, 2 vuông góc với v1.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch7-orthogonal-diagonalization',
                  role: 'prerequisite',
                  whyUsed: 'Tìm hai vector riêng tự động trực giao của ma trận đối xứng A.',
                  mappings: [
                    { symbolLatex: tex`v_1 \perp v_2`, expressionLatex: tex`(2, 1)^T \perp (-1, 2)^T` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Hai trị riêng khác nhau 4 và 9 của ma trận đối xứng.',
                whyThisStep: 'Chọn v₂ = (-1, 2)^T (hoặc (1, -2)^T đều đúng); chọn (-1, 2)^T có lợi thế det = 2·2 - (-1)·1 = +5 > 0 biểu diễn đúng một phép quay trục thuần túy!',
                pitfallToAvoid: 'Kiểm tra x₁ = 2x₂ với v₁ = (2, 1)^T: 2 = 2(1) chuẩn xác!'
              }
            },
            {
              stepIndex: 4,
              title: 'Chuẩn hóa v₁, v₂ để lập ma trận trực giao Q và phép đổi biến x = Q y',
              actionTag: 'Chuẩn hóa & lập x = Q y',
              latex: tex`\|v_1\| = \|v_2\| = \sqrt{2^2 + 1^2} = \hlA{\sqrt{5}} \implies Q = \frac{1}{\sqrt{5}}\begin{pmatrix} 2 & -1 \\ 1 & 2 \end{pmatrix}, \quad \begin{pmatrix} x_1 \\ x_2 \end{pmatrix} = \hlR{\frac{1}{\sqrt{5}}\begin{pmatrix} 2y_1 - y_2 \\ y_1 + 2y_2 \end{pmatrix}}`,
              transitionLabel: 'Chia cho √5, ghép cột thành Q và nhân Q · y',
              explanation: tex`Chuẩn hóa $e_1 = \frac{1}{\sqrt{5}}(2, 1)^T$, $e_2 = \frac{1}{\sqrt{5}}(-1, 2)^T$ rồi dựng thành hai cột của $Q$. Khi đó phép đổi biến trực giao $x = Q y$ viết tường minh là $x_1 = \frac{2y_1 - y_2}{\sqrt{5}}$ và $x_2 = \frac{y_1 + 2y_2}{\sqrt{5}}$.`,
              narrationText: 'Bước 4: Chia cả hai vector riêng cho độ dài căn 5 rồi dựng thành hai cột của ma trận trực giao Q, ta xác định được phép biến đổi trực giao x bằng Q nhân y.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch8-orthogonal-transform-inertia',
                  role: 'primary',
                  whyUsed: 'Thiết lập phép biến đổi trực giao x = Q y với Q^T Q = I.',
                  mappings: [
                    { symbolLatex: tex`Q`, expressionLatex: tex`\frac{1}{\sqrt{5}}\begin{pmatrix} 2 & -1 \\ 1 & 2 \end{pmatrix}` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Hoàn tất ma trận trực giao Q.',
                whyThisStep: 'Viết rõ cả dạng ma trận x = Q y lẫn công thức tọa độ x₁, x₂ theo y₁, y₂ để ăn trọn điểm trình bày.',
                pitfallToAvoid: 'Cột 1 là e₁ (ứng với λ₁ = 4), cột 2 là e₂ (ứng với λ₂ = 9).'
              }
            },
            {
              stepIndex: 5,
              title: 'Kết luận dạng chính tắc và đọc các chỉ số quán tính theo Luật Sylvester',
              actionTag: 'Kết luận dạng chính tắc & (p, q)',
              latex: tex`Q = y^T (Q^T A Q) y = \hlR{4y_1^2 + 9y_2^2} \implies \text{Chỉ số dương } p = \hlR{2}, \;\; \text{chỉ số âm } q = \hlR{0}, \;\; \operatorname{rank}(Q) = p + q = \hlR{2}`,
              transitionLabel: 'Thay Qᵀ A Q = diag(4, 9) và đếm dấu hệ số',
              explanation: tex`Dạng chính tắc thu được là $4y_1^2 + 9y_2^2$. Vì cả hai hệ số $4 > 0$ và $9 > 0$ đều dương, theo Luật quán tính Sylvester dạng toàn phương có chỉ số quán tính dương $p = 2$, chỉ số quán tính âm $q = 0$ và hạng bằng $2$.`,
              narrationText: 'Bước 5: Dạng chính tắc thu được là 4 y1 bình cộng 9 y2 bình. Cả hai hệ số đều dương nên chỉ số quán tính dương p bằng 2, chỉ số quán tính âm q bằng 0 và hạng bằng 2.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch8-orthogonal-transform-inertia',
                  role: 'primary',
                  whyUsed: 'Viết dạng chính tắc λ₁y₁² + λ₂y₂² và xác định cặp bất biến quán tính (p, q).',
                  mappings: [
                    { symbolLatex: tex`\lambda_1 y_1^2 + \lambda_2 y_2^2`, expressionLatex: tex`4y_1^2 + 9y_2^2` },
                    { symbolLatex: tex`(p, q)`, expressionLatex: tex`(2, 0)` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Các dấu của hệ số trong dạng chính tắc (+4 và +9).',
                whyThisStep: 'Đếm số dấu (+) ra p = 2, không có dấu (-) nào nên q = 0.',
                pitfallToAvoid: 'Nếu bạn đổi thứ tự hai cột của Q thì dạng chính tắc thành 9y₁² + 4y₂², vẫn đúng hoàn toàn và (p, q) vẫn là (2, 0)!'
              }
            },
            {
              stepIndex: 6,
              title: 'Chia hai vế cho 36 để nhận dạng chính xác phương trình đường Elip',
              actionTag: 'Nhận dạng đường Elip',
              latex: tex`5x_1^2 - 4x_1 x_2 + 8x_2^2 = 36 \iff 4y_1^2 + 9y_2^2 = 36 \iff \frac{4y_1^2}{\hlT{36}} + \frac{9y_2^2}{\hlT{36}} = 1 \iff \hlR{\frac{y_1^2}{3^2} + \frac{y_2^2}{2^2} = 1} \;\text{ (Đường Elip)}`,
              transitionLabel: 'Chia hai vế phương trình 4y₁² + 9y₂² = 36 cho 36',
              explanation: tex`Thay dạng chính tắc vào phương trình đường bậc hai: $4y_1^2 + 9y_2^2 = 36 \iff \frac{y_1^2}{9} + \frac{y_2^2}{4} = 1$. Nhờ phép quay trực giao bảo toàn khoảng cách, ta khẳng định đây là một **đường Elip** có bán trục lớn $a = 3$ và bán trục nhỏ $b = 2$!`,
              narrationText: 'Bước 6: Thay dạng chính tắc vào phương trình đường cong bằng 36 rồi chia cả hai vế cho 36, ta thu được phương trình chính tắc y1 bình trên 9 cộng y2 bình trên 4 bằng 1. Đây là một đường Elip có bán trục lớn bằng 3 và bán trục nhỏ bằng 2.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch8-orthogonal-transform-inertia',
                  role: 'primary',
                  whyUsed: 'Ứng dụng phép biến đổi trực giao nhận dạng đường bậc hai giữ nguyên bán trục hình học.',
                  mappings: [
                    { symbolLatex: tex`\frac{y_1^2}{a^2} + \frac{y_2^2}{b^2} = 1`, expressionLatex: tex`a = 3, \; b = 2` }
                  ]
                },
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Rút gọn phân số 4/36 = 1/9 và 9/36 = 1/4.',
                  mappings: [
                    { symbolLatex: tex`\frac{4}{36}, \; \frac{9}{36}`, expressionLatex: tex`\frac{1}{9}, \; \frac{1}{4}` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Phương trình 4y₁² + 9y₂² = 36 với hai hệ số cùng dương.',
                whyThisStep: 'Lưu ý: Nếu dùng Lagrange cho bài này thì không tìm được bán trục thật a = 3, b = 2 vì Lagrange làm méo tỉ lệ độ dài! Đó là lý do hình học bắt buộc phải dùng biến đổi trực giao!',
                pitfallToAvoid: 'Nhớ lấy căn ở mẫu để đọc bán trục: a = căn 9 = 3, b = căn 4 = 2 (không phải 9 và 4).'
              }
            }
          ]
        },
        {
          id: 'tcc1-ch8-ex-inertia-normal-2',
          difficulty: 'de',
          title: 'Tìm nhanh chỉ số quán tính (p, q), hạng và dạng chuẩn tắc theo Luật Sylvester',
          problemStatement: tex`Cho dạng toàn phương trên $\mathbb{R}^3$: $Q(x_1, x_2, x_3) = x_1^2 + 2x_2^2 + 5x_3^2 - 2x_1 x_2 + 4x_1 x_3 - 2x_2 x_3$. Hãy xác định chỉ số quán tính dương $p$, chỉ số quán tính âm $q$, hạng $\operatorname{rank}(Q)$ và viết dạng chuẩn tắc của $Q$.`,
          problemLatex: tex`Q = x_1^2 + 2x_2^2 + 5x_3^2 - 2x_1 x_2 + 4x_1 x_3 - 2x_2 x_3 \implies p = ?, \; q = ?, \; \operatorname{rank}(Q) = ?, \; \text{Dạng chuẩn tắc} = ?`,
          goalSummary: 'Áp dụng Luật quán tính Sylvester (p, q không phụ thuộc cách chính tắc hóa) nên dùng Lagrange tốc độ cao để đưa về chính tắc, đếm số hệ số dương/âm/khác 0 rồi co giãn biến về dạng chuẩn tắc chỉ gồm ±1 và 0.',
          finalAnswerLatex: tex`p = 2, \quad q = 0, \quad \operatorname{rank}(Q) = 2; \qquad \text{Dạng chuẩn tắc: } Q = z_1^2 + z_2^2 \; (+ 0 \cdot z_3^2)`,
          steps: [
            {
              stepIndex: 1,
              title: 'Vận dụng Luật quán tính Sylvester chọn phương pháp Lagrange để tìm nhanh (p, q)',
              actionTag: 'Gom nhóm chứa x₁',
              latex: tex`Q = \big[\hlA{x_1^2 - 2x_1(x_2 - 2x_3)}\big] + 2x_2^2 - 2x_2 x_3 + 5x_3^2`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Theo Luật quán tính Sylvester, cặp chỉ số $(p, q)$ là bất biến qua MỌI phép đổi biến khả nghịch! Vì đề không bắt dùng biến đổi trực giao, ta chọn phối bình phương Lagrange để tránh giải phương trình bậc $3$ lẻ nghiệm. Gom các hạng tử chứa $x_1$: $x_1^2 - 2x_1 x_2 + 4x_1 x_3 = x_1^2 - 2x_1(x_2 - 2x_3)$.`,
              narrationText: 'Bước 1: Theo luật quán tính Sylvester, chỉ số quán tính không phụ thuộc cách đưa về chính tắc nên ta dùng phương pháp Lagrange cho nhanh nhất. Gom các số hạng chứa x1 và đặt âm 2 x1 ra ngoài.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch8-orthogonal-transform-inertia',
                  role: 'primary',
                  whyUsed: 'Luật quán tính Sylvester cho phép tìm (p, q) bằng bất kỳ phương pháp chính tắc hóa nào.',
                  mappings: [
                    { symbolLatex: tex`(p, q)_{\text{Lagrange}}`, expressionLatex: tex`(p, q)_{\text{Trực giao}}` }
                  ]
                },
                {
                  formulaId: 'tcc1-ch8-lagrange-completing-squares',
                  role: 'prerequisite',
                  whyUsed: 'Cô lập biến dẫn đầu x₁.',
                  mappings: [
                    { symbolLatex: tex`-2x_1 x_2 + 4x_1 x_3`, expressionLatex: tex`-2x_1(x_2 - 2x_3)` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Đề hỏi p, q, rank và dạng chuẩn tắc (không có chữ "bằng biến đổi trực giao").',
                whyThisStep: 'Dùng Lagrange giải câu này mất đúng 45 giây thay vì 8 phút giải căn bậc 3 của đa thức đặc trưng!',
                pitfallToAvoid: 'Chú ý khi đặt -2x₁ ra ngoài thì +4x₁x₃ đổi dấu bên trong thành -2x₃!'
              }
            },
            {
              stepIndex: 2,
              title: 'Thêm bớt (x₂ − 2x₃)² để đóng bình phương thứ nhất',
              actionTag: 'Đóng bình phương thứ 1',
              latex: tex`Q = \big[x_1^2 - 2x_1(x_2 - 2x_3) + \hlM{(x_2 - 2x_3)^2}\big] \hlM{- (x_2 - 2x_3)^2} + 2x_2^2 - 2x_2 x_3 + 5x_3^2 = \hlR{(x_1 - x_2 + 2x_3)^2} - (x_2 - 2x_3)^2 + 2x_2^2 - 2x_2 x_3 + 5x_3^2`,
              transitionLabel: 'Thêm bớt (x₂ − 2x₃)²',
              explanation: tex`Cụm trong ngoặc vuông trở thành $\big(x_1 - (x_2 - 2x_3)\big)^2 = (x_1 - x_2 + 2x_3)^2$ (chú ý phá dấu trừ đổi $-2x_3$ thành $+2x_3$!).`,
              narrationText: 'Bước 2: Thêm bớt bình phương của x2 trừ 2 x3, nhóm ba số hạng đầu thành bình phương của x1 trừ x2 cộng 2 x3.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-id-square-diff',
                  role: 'prerequisite',
                  whyUsed: 'Hằng đẳng thức A² - 2AB + B² = (A - B)² với A = x₁, B = x₂ - 2x₃.',
                  mappings: [
                    { symbolLatex: tex`x_1 - (x_2 - 2x_3)`, expressionLatex: tex`x_1 - x_2 + 2x_3` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Dấu trừ giữa x₁ và ngoặc (x₂ - 2x₃).',
                whyThisStep: 'Phá ngoặc x₁ - (x₂ - 2x₃) = x₁ - x₂ + 2x₃ cẩn thận từng dấu.',
                pitfallToAvoid: 'Đừng quên đổi dấu -2x₃ thành +2x₃ bên trong bình phương đầu tiên!'
              }
            },
            {
              stepIndex: 3,
              title: 'Khai triển phần bù −(x₂ − 2x₃)² và thu gọn phần dư hai biến',
              actionTag: 'Thu gọn phần dư (x₂, x₃)',
              latex: tex`Q = (x_1 - x_2 + 2x_3)^2 - (\hlT{x_2^2 - 4x_2 x_3 + 4x_3^2}) + 2x_2^2 - 2x_2 x_3 + 5x_3^2 = (x_1 - x_2 + 2x_3)^2 + \hlR{x_2^2 + 2x_2 x_3 + x_3^2}`,
              transitionLabel: 'Phá ngoặc trừ và gom hệ số x₂², x₂x₃, x₃²',
              explanation: tex`Ta có $(-1 + 2)x_2^2 = x_2^2$; $(+4 - 2)x_2 x_3 = +2x_2 x_3$; và $(-4 + 5)x_3^2 = +x_3^2$. Phần dư $x_2^2 + 2x_2 x_3 + x_3^2$ chính là một hằng đẳng thức có sẵn!`,
              narrationText: 'Bước 3: Khai triển và phá ngoặc trừ phần bù rồi gom các số hạng đồng dạng, phần dư trở thành đúng hằng đẳng thức đẹp x2 bình cộng 2 x2 x3 cộng x3 bình.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Phá ngoặc trừ -(x₂² - 4x₂x₃ + 4x₃²) = -x₂² + 4x₂x₃ - 4x₃².',
                  mappings: [
                    { symbolLatex: tex`+4x_2 x_3 - 2x_2 x_3`, expressionLatex: tex`+2x_2 x_3` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Phần dư x₂² + 2x₂x₃ + x₃² tự động khớp trọn hằng đẳng thức (x₂ + x₃)²!',
                whyThisStep: 'Điều này báo hiệu biến thứ ba sẽ triệt tiêu hoàn toàn (dạng toàn phương suy biến có hạng < 3)!',
                pitfallToAvoid: 'Đừng bất ngờ khi x₃² biến mất hết — đó chính là trường hợp p + q < n rất hay ra thi!'
              }
            },
            {
              stepIndex: 4,
              title: 'Đóng hằng đẳng thức thứ hai và thiết lập hệ biến mới đầy đủ 3 biến',
              actionTag: 'Viết dạng chính tắc suy biến',
              latex: tex`Q = (x_1 - x_2 + 2x_3)^2 + \hlR{(x_2 + x_3)^2} = \hlR{y_1^2 + y_2^2 + 0 \cdot y_3^2} \quad \text{với } \begin{cases} y_1 = x_1 - x_2 + 2x_3 \\ y_2 = x_2 + x_3 \\ \hlA{y_3 = x_3} \end{cases}`,
              transitionLabel: 'Gom (x₂ + x₃)² và bổ sung y₃ = x₃ cho đủ 3 biến',
              explanation: tex`Dạng toàn phương trên $\mathbb{R}^3$ rút về $y_1^2 + y_2^2 + 0 \cdot y_3^2$. Ta bổ sung $y_3 = x_3$ để phép đổi biến $(x_1, x_2, x_3) \leftrightarrow (y_1, y_2, y_3)$ có định thức tam giác bằng $1 \neq 0$ (khả nghịch trên $\mathbb{R}^3$).`,
              narrationText: 'Bước 4: Đóng hằng đẳng thức thứ hai thành x2 cộng x3 tất cả bình, đặt y1, y2 và bổ sung y3 bằng x3 cho đủ phép đổi biến khả nghịch trên R3, ta được dạng chính tắc y1 bình cộng y2 bình cộng 0 nhân y3 bình.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'pre-id-square-sum',
                  role: 'prerequisite',
                  whyUsed: 'Hằng đẳng thức x₂² + 2x₂x₃ + x₃² = (x₂ + x₃)².',
                  mappings: [
                    { symbolLatex: tex`a^2 + 2ab + b^2`, expressionLatex: tex`(x_2 + x_3)^2` }
                  ]
                },
                {
                  formulaId: 'tcc1-ch8-lagrange-completing-squares',
                  role: 'prerequisite',
                  whyUsed: 'Bổ sung biến tự do y₃ = x₃ khi dạng chính tắc khuyết bình phương thứ ba.',
                  mappings: [
                    { symbolLatex: tex`c_1, c_2, c_3`, expressionLatex: tex`1, \; 1, \; 0` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Không gian R³ nhưng chỉ còn 2 bình phương khác không.',
                whyThisStep: 'Ghi tường minh "+ 0 · y₃²" giúp đếm các hệ số dương, âm và bằng 0 không thể nhầm lẫn!',
                pitfallToAvoid: 'Số 0 KHÔNG phải số dương cũng KHÔNG phải số âm!'
              }
            },
            {
              stepIndex: 5,
              title: 'Đọc chỉ số quán tính dương p, chỉ số quán tính âm q và hạng rank(Q)',
              actionTag: 'Xác định p, q và rank(Q)',
              latex: tex`(c_1, c_2, c_3) = (\hlR{+1}, \hlR{+1}, \hlA{0}) \implies \begin{cases} \text{Chỉ số quán tính dương: } p = \hlR{2} \\ \text{Chỉ số quán tính âm: } q = \hlR{0} \\ \text{Hạng của dạng toàn phương: } \operatorname{rank}(Q) = p + q = \hlR{2} \end{cases}`,
              transitionLabel: 'Đếm số hệ số dương (> 0) và số hệ số âm (< 0)',
              explanation: tex`Có $2$ hệ số dương ($+1, +1$) nên $p = 2$; không có hệ số âm nào nên $q = 0$ (hệ số $0$ không tính vào $p$ hay $q$!). Tổng $p + q = 2$ chính là hạng $\operatorname{rank}(Q) = 2 < 3$ (dạng toàn phương suy biến / bán xác định dương).`,
              narrationText: 'Bước 5: Bộ ba hệ số là dương 1, dương 1 và 0 nên chỉ số quán tính dương p bằng 2, chỉ số quán tính âm q bằng 0 và hạng của dạng toàn phương bằng p cộng q bằng 2.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch8-orthogonal-transform-inertia',
                  role: 'primary',
                  whyUsed: 'Định nghĩa chỉ số quán tính dương p, âm q và công thức rank(Q) = p + q.',
                  mappings: [
                    { symbolLatex: tex`p`, expressionLatex: tex`2` },
                    { symbolLatex: tex`q`, expressionLatex: tex`0` },
                    { symbolLatex: tex`\operatorname{rank}(Q) = p + q`, expressionLatex: tex`2` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Có một hệ số bằng 0 trong bộ (1, 1, 0).',
                whyThisStep: 'Luôn kiểm tra p + q ≤ n (ở đây 2 + 0 = 2 < 3).',
                pitfallToAvoid: 'Tuyệt đối không đếm số 0 vào chỉ số dương p (nhầm p = 3)!'
              }
            },
            {
              stepIndex: 6,
              title: 'Kết luận dạng chuẩn tắc của dạng toàn phương Q',
              actionTag: 'Viết dạng chuẩn tắc',
              latex: tex`z_1 = y_1, \; z_2 = y_2, \; z_3 = y_3 \implies \text{Dạng chuẩn tắc của } Q \text{ là: } \hlR{Q = z_1^2 + z_2^2}`,
              transitionLabel: 'Chuẩn hóa các hệ số khác 0 về ±1',
              explanation: tex`Dạng chuẩn tắc là dạng chính tắc mà mọi hệ số khác $0$ đều được đưa về $+1$ hoặc $-1$ (bằng phép co giãn $z_i = \sqrt{|c_i|}\,y_i$). Ở đây các hệ số khác $0$ đã bằng $+1$ sẵn nên dạng chuẩn tắc chính là $Q = z_1^2 + z_2^2$.`,
              narrationText: 'Bước 6: Vì các hệ số khác 0 đã bằng dương 1 sẵn nên dạng chuẩn tắc của dạng toàn phương Q chính là z1 bình cộng z2 bình.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch8-orthogonal-transform-inertia',
                  role: 'primary',
                  whyUsed: 'Biểu diễn dạng chuẩn tắc hoàn toàn được quyết định bởi cặp (p, q) = (2, 0).',
                  mappings: [
                    { symbolLatex: tex`z_1^2 + \dots + z_p^2 - \dots`, expressionLatex: tex`z_1^2 + z_2^2` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Phân biệt "Dạng chính tắc" và "Dạng chuẩn tắc".',
                whyThisStep: 'Ví dụ nếu chính tắc là 4y₁² - 9y₂² thì chuẩn tắc phải đặt z₁ = 2y₁, z₂ = 3y₂ để đưa hệ số về đúng +1 và -1: z₁² - z₂²!',
                pitfallToAvoid: 'Trong dạng chuẩn tắc chỉ được phép có các hệ số +1, -1 và 0!'
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc1-ch8-q-orth-1',
          question: tex`Giả sử ma trận đối xứng $A$ cấp $3$ của dạng toàn phương $Q(x_1, x_2, x_3)$ có ba trị riêng là $\lambda_1 = -2$, $\lambda_2 = 0$ và $\lambda_3 = 5$. Chỉ số quán tính dương $p$, chỉ số quán tính âm $q$ và hạng $\operatorname{rank}(Q)$ lần lượt là bao nhiêu?`,
          options: [
            tex`p = 2, \quad q = 1, \quad \operatorname{rank}(Q) = 3`,
            tex`p = 1, \quad q = 1, \quad \operatorname{rank}(Q) = 2`,
            tex`p = 5, \quad q = -2, \quad \operatorname{rank}(Q) = 3`,
            tex`p = 1, \quad q = 2, \quad \operatorname{rank}(Q) = 3`
          ],
          correctIndex: 1,
          explanation: tex`Dạng chính tắc trực giao là $-2y_1^2 + 0y_2^2 + 5y_3^2$. Chỉ có đúng $1$ hệ số dương ($5 > 0 \Rightarrow p = 1$) và $1$ hệ số âm ($-2 < 0 \Rightarrow q = 1$); trị riêng $0$ không dương không âm! Vậy $\operatorname{rank}(Q) = p + q = 1 + 1 = 2$.`
        },
        {
          id: 'tcc1-ch8-q-orth-2',
          question: tex`Bạn Hùng dùng phương pháp Lagrange đưa dạng toàn phương $Q(x_1, x_2, x_3)$ về dạng chính tắc được $Q = 2y_1^2 - 7y_2^2 + 4y_3^2$. Nếu bạn Linh dùng phép biến đổi trực giao đưa cùng dạng toàn phương $Q$ đó về dạng chính tắc, biểu thức nào dưới đây CÓ THỂ là kết quả đúng của Linh?`,
          options: [
            tex`3z_1^2 + 5z_2^2 + z_3^2`,
            tex`6z_1^2 - 3z_2^2 - z_3^2`,
            tex`5z_1^2 + z_2^2 - 4z_3^2`,
            tex`4z_1^2 - 2z_2^2`
          ],
          correctIndex: 2,
          explanation: tex`Theo Luật quán tính Sylvester, mọi dạng chính tắc của cùng một dạng toàn phương phải có CÙNG số hệ số dương $p$ và số hệ số âm $q$. Kết quả của Hùng có $p = 2$ hệ số dương ($+2, +4$) và $q = 1$ hệ số âm ($-7$). Trong 4 đáp án, chỉ có duy nhất $5z_1^2 + z_2^2 - 4z_3^2$ có đúng $p = 2$ dương và $q = 1$ âm!`
        }
      ]
    },

    // =========================================================================
    // 4. TIÊU CHUẨN SYLVESTER XÉT TÍNH XÁC ĐỊNH DƯƠNG / XÁC ĐỊNH ÂM
    // =========================================================================
    {
      id: 'tcc1-ch8-sylvester-criterion-definiteness',
      kind: 'main',
      courseId: 'tcc1',
      chapterId: 'tcc1-ch8-quadratic-forms',
      order: 4,
      title: 'Tiêu chuẩn Sylvester (Các định thức con chính dẫn đầu Δₖ) xét tính Xác định dương / Xác định âm',
      shortTitle: 'Tiêu chuẩn Sylvester (Δₖ)',
      level: 'trung-binh',
      universityTopic: 'Đại số tuyến tính — Phân loại dấu Dạng toàn phương & Ứng dụng cực trị nhiều biến',
      formulaLatex: tex`\Delta_k = \det(A_k) = \begin{vmatrix} a_{11} & \dots & a_{1k} \\ \vdots & \ddots & \vdots \\ a_{k1} & \dots & a_{kk} \end{vmatrix}; \quad \begin{cases} Q \text{ xác định dương } \iff \Delta_1 > 0, \; \Delta_2 > 0, \; \dots, \; \Delta_n > 0 \\ Q \text{ xác định âm } \iff \Delta_1 < 0, \; \Delta_2 > 0, \; \Delta_3 < 0, \; \dots, \; (-1)^k \Delta_k > 0 \end{cases}`,
      conditionsLatex: tex`A = (a_{ij})_{n \times n} \text{ là ma trận ĐỐI XỨNG thực của dạng toàn phương } Q(x) = x^T A x`,
      plainLanguage: tex`Dạng toàn phương gọi là **xác định dương** nếu nó giống như một chiếc bát úp ngửa lên trời: chỉ chạm đáy bằng $0$ tại duy nhất tâm $x = 0$, còn mọi điểm $x \neq 0$ đều cho giá trị dương thực sự $Q(x) > 0$! Thay vì phải vất vả tìm hết các trị riêng hay gom Lagrange, **Tiêu chuẩn Sylvester** cho ta một phép thử thần tốc chỉ bằng cách cắt các hình vuông góc trên-trái kích thước $1 \times 1$, $2 \times 2$, ..., $n \times n$ của ma trận $A$ để tính định thức $\Delta_1, \Delta_2, \dots, \Delta_n$: nếu **TẤT CẢ cùng dương** thì xác định dương; nếu **ĐAN DẤU bắt đầu từ âm** ($-, +, -, +, \dots$) thì xác định âm!`,
      miniExampleLatex: tex`A = \begin{pmatrix} 2 & -1 \\ -1 & 3 \end{pmatrix} \implies \Delta_1 = 2 > 0, \;\; \Delta_2 = 2\cdot 3 - (-1)^2 = 5 > 0 \implies Q \text{ xác định dương!}`,
      miniExampleNote: tex`Cả hai định thức con chính dẫn đầu $\Delta_1 = 2$ và $\Delta_2 = 5$ đều dương thực sự.`,
      variants: [
        {
          title: 'Định nghĩa gốc và Tiêu chuẩn tương đương qua Trị riêng / Chỉ số quán tính',
          latex: tex`\begin{cases} Q \text{ xác định dương } (Q(x) > 0, \forall x \neq 0) \iff p = n, q = 0 \iff \lambda_i > 0, \; \forall i = 1, \dots, n \\ Q \text{ xác định âm } (Q(x) < 0, \forall x \neq 0) \iff p = 0, q = n \iff \lambda_i < 0, \; \forall i = 1, \dots, n \end{cases}`,
          note: tex`Đây là cầu nối trực tiếp sang **Toán cao cấp 2 (Cực trị hàm nhiều biến)**: ma trận đạo hàm riêng cấp hai Hessian xác định dương $\implies$ điểm cực tiểu; xác định âm $\implies$ điểm cực đại!`
        },
        {
          title: '3 Định thức con chính dẫn đầu cho ma trận cấp 3×3 (Dạng thi 90%)',
          latex: tex`\Delta_1 = a_{11}, \qquad \Delta_2 = \begin{vmatrix} a_{11} & a_{12} \\ a_{21} & a_{22} \end{vmatrix}, \qquad \Delta_3 = \det(A) = \begin{vmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{vmatrix}`,
          note: tex`Xác định dương trên $\mathbb{R}^3$: $(\Delta_1 > 0, \; \Delta_2 > 0, \; \Delta_3 > 0)$. Xác định âm trên $\mathbb{R}^3$: $(\Delta_1 < 0, \; \Delta_2 > 0, \; \Delta_3 < 0)$ — chú ý $\Delta_2$ VẪN DƯƠNG ở cả hai trường hợp!`
        },
        {
          title: 'Dạng Bán xác định dương / Bán xác định âm & Dạng Đổi dấu (Không xác định dấu)',
          latex: tex`\begin{cases} Q \ge 0 \; (\exists x \neq 0: Q(x) = 0) \iff q = 0, \; p < n \quad (\text{Bán xác định dương}) \\ Q \text{ đổi dấu } (\exists u, v: Q(u) > 0 > Q(v)) \iff p \ge 1 \text{ và } q \ge 1 \end{cases}`,
          note: tex`CẢNH BÁO BẪY LÝ THUYẾT: Không được thay đơn thuần dấu $>$ bằng $\ge$ trong $\Delta_1 \ge 0, \Delta_2 \ge 0, \Delta_3 \ge 0$ cho bán xác định dương! Để xét bán xác định dương phải kiểm tra **TẤT CẢ** các định thức con chính mọi cấp (không chỉ dẫn đầu) đều $\ge 0$, hoặc dùng Lagrange kiểm tra $q = 0, p < n$!`
        }
      ],
      patternRecognition: [
        tex`Đề bài cho dạng toàn phương $Q(x_1, x_2, x_3)$ chứa tham số $m$ và yêu cầu "Tìm $m$ để dạng toàn phương xác định dương (hoặc xác định âm)".`,
        tex`Đề bài cho ma trận thực $A$ chứa tham số $m$ và hỏi khi nào $A$ là ma trận xác định dương.`,
        tex`Bước xét dấu vi phân cấp hai $d^2 f(M_0)$ (ma trận Hessian) để kết luận cực đại / cực tiểu của hàm $2, 3$ biến trong Toán cao cấp 2.`
      ],
      patternKeywords: [
        'tieu chuan Sylvester',
        'xac dinh duong',
        'xac dinh am',
        'dinh thuc con chinh dan dau',
        'Delta_1 Delta_2 Delta_3',
        'ban xac dinh duong',
        'ma tran Hessian'
      ],
      examTips: [
        tex`Cách thuộc lòng dấu của **Xác định âm** không bao giờ quên: tưởng tượng ma trận chéo $\operatorname{diag}(-1, -1, -1)$ có $\Delta_1 = -1 < 0$, $\Delta_2 = (-1)(-1) = +1 > 0$, $\Delta_3 = (-1)^3 = -1 < 0$! Quy luật tự hiện ra ngay: **cấp lẻ thì âm, cấp chẵn thì DƯƠNG** ($\Delta_1 < 0, \Delta_2 > 0, \Delta_3 < 0$)!`,
        tex`Mẹo bác bỏ siêu tốc 2 giây: Nếu nhìn thấy trên đường chéo chính của $A$ có BẤT KỲ một phần tử $a_{ii} \le 0$ nào (ví dụ khuyết $x_2^2$ tức $a_{22} = 0$, hoặc $-3x_3^2$ tức $a_{33} = -3$), KẾT LUẬN NGAY $Q$ **không thể xác định dương** (vì cho các biến khác bằng $0$, giữ $x_i = 1$ thì $Q = a_{ii} \le 0$)!`
      ],
      classicMistakes: [
        tex`Sai lầm số 1 trong phòng thi: Khi xét **Xác định âm**, sinh viên viết nhầm cả ba định thức cùng âm $\Delta_1 < 0, \Delta_2 < 0, \Delta_3 < 0$! Nhớ kỹ: $\Delta_2 < 0$ chứng tỏ hai trị riêng trái dấu (dạng đổi dấu / điểm yên ngựa) chứ KHÔNG PHẢI xác định âm! Xác định âm bắt buộc phải có **$\Delta_2 > 0$**!`,
        tex`Quên chia đôi hệ số tích chéo khi lập ma trận $A$ từ đa thức $Q(x_1, x_2, x_3)$ trước khi tính $\Delta_2, \Delta_3$ — làm nghiệm tham số $m$ lệch hoàn toàn!`,
        tex`Tưởng $\Delta_1 \ge 0, \Delta_2 \ge 0$ là đủ kết luận bán xác định dương: phản ví dụ kinh điển $A = \begin{pmatrix} 0 & 0 \\ 0 & -5 \end{pmatrix}$ có $\Delta_1 = 0 \ge 0$ và $\Delta_2 = 0 \ge 0$, nhưng $Q = -5x_2^2 \le 0$ lại là bán xác định ÂM!`
      ],
      prerequisiteIds: [
        'pre-arith-sign-mul',
        'pre-eq-linear-ineq',
        'pre-eq-quadratic-viet',
        'tcc1-ch8-quadratic-form-matrix',
        'tcc1-ch8-orthogonal-transform-inertia'
      ],
      relatedFormulaIds: [
        'tcc1-ch8-quadratic-form-matrix',
        'tcc1-ch8-orthogonal-transform-inertia',
        'tcc1-ch8-lagrange-completing-squares'
      ],
      workedExamples: [
        {
          id: 'tcc1-ch8-ex-sylvester-pos-param-1',
          difficulty: 'trung-binh',
          title: 'Tìm điều kiện của tham số m để dạng toàn phương 3 biến Xác định dương',
          problemStatement: tex`Tìm tất cả các giá trị thực của tham số $m$ để dạng toàn phương trên $\mathbb{R}^3$: $Q(x_1, x_2, x_3) = x_1^2 + 2x_2^2 + m x_3^2 + 2x_1 x_2 - 4x_1 x_3 - 2x_2 x_3$ là xác định dương.`,
          problemLatex: tex`Q = x_1^2 + 2x_2^2 + m x_3^2 + 2x_1 x_2 - 4x_1 x_3 - 2x_2 x_3 \text{ xác định dương} \iff m \in ?`,
          goalSummary: 'Lập chính xác ma trận đối xứng A (chia đôi mọi hệ số tích chéo), tính lần lượt 3 định thức con chính dẫn đầu Δ₁, Δ₂, Δ₃ từ góc trên-trái và giải hệ bất phương trình Δ₁ > 0, Δ₂ > 0, Δ₃ > 0.',
          finalAnswerLatex: tex`m > 5`,
          steps: [
            {
              stepIndex: 1,
              title: 'Lập ma trận đối xứng A của dạng toàn phương (chia đôi các hệ số tích chéo)',
              actionTag: 'Lập ma trận đối xứng A',
              latex: tex`A = \begin{pmatrix} \hlR{1} & \hlA{1} & \hlA{-2} \\ \hlA{1} & \hlR{2} & \hlA{-1} \\ \hlA{-2} & \hlA{-1} & \hlR{m} \end{pmatrix}`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Đường chéo chính giữ nguyên hệ số của $(x_1^2, x_2^2, x_3^2)$ là $(1, 2, m)$. Chia đôi các hệ số tích chéo: $+2x_1 x_2 \Rightarrow a_{12} = a_{21} = 1$; $-4x_1 x_3 \Rightarrow a_{13} = a_{31} = -2$; $-2x_2 x_3 \Rightarrow a_{23} = a_{32} = -1$.`,
              narrationText: 'Bước 1: Lập ma trận đối xứng A của dạng toàn phương: giữ nguyên 1, 2, m trên đường chéo chính; chia đôi các hệ số tích chéo 2, âm 4, âm 2 thành 1, âm 2 và âm 1 đặt đối xứng qua đường chéo chính.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch8-quadratic-form-matrix',
                  role: 'prerequisite',
                  whyUsed: 'Biểu diễn dạng toàn phương về ma trận đối xứng chuẩn A trước khi xét định thức Sylvester.',
                  mappings: [
                    { symbolLatex: tex`a_{11}, a_{22}, a_{33}`, expressionLatex: tex`1, \; 2, \; m` },
                    { symbolLatex: tex`a_{12}, a_{13}, a_{23}`, expressionLatex: tex`1, \; -2, \; -1` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Bài toán tìm tham số m để dạng toàn phương xác định dương.',
                whyThisStep: 'Tiêu chuẩn Sylvester chỉ hoạt động đúng trên MA TRẬN ĐỐI XỨNG A đã chia đôi hệ số tích chéo!',
                pitfallToAvoid: 'Kiểm tra kỹ lại cả 3 cặp đối xứng trước khi tính định thức.'
              }
            },
            {
              stepIndex: 2,
              title: 'Thiết lập điều kiện cần và đủ của Tiêu chuẩn Sylvester cho tính xác định dương',
              actionTag: 'Lập hệ Δ₁ > 0, Δ₂ > 0, Δ₃ > 0',
              latex: tex`Q \text{ xác định dương} \iff \begin{cases} \hlA{\Delta_1 > 0} \\ \hlA{\Delta_2 > 0} \\ \hlA{\Delta_3 > 0} \end{cases}`,
              transitionLabel: 'Áp dụng Tiêu chuẩn Sylvester trên R³',
              explanation: tex`Theo tiêu chuẩn Sylvester, dạng toàn phương $3$ biến xác định dương khi và chỉ khi cả $3$ định thức con chính dẫn đầu tính từ góc trên-trái đều dương thực sự.`,
              narrationText: 'Bước 2: Theo tiêu chuẩn Sylvester, dạng toàn phương xác định dương khi và chỉ khi cả ba định thức con chính dẫn đầu Delta 1, Delta 2 và Delta 3 đồng thời lớn hơn 0.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch8-sylvester-criterion-definiteness',
                  role: 'primary',
                  whyUsed: 'Áp dụng tiêu chuẩn xác định dương Δₖ > 0 với mọi k = 1, 2, 3.',
                  mappings: [
                    { symbolLatex: tex`\Delta_1, \Delta_2, \Delta_3`, expressionLatex: tex`> 0` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Từ khóa "xác định dương" (lớn hơn hẳn 0 với mọi x ≠ 0).',
                whyThisStep: 'Dấu phải là lớn hơn thực sự (> 0), không có dấu bằng!',
                pitfallToAvoid: 'Đừng viết ≥ 0!'
              }
            },
            {
              stepIndex: 3,
              title: 'Tính và kiểm tra hai định thức con chính dẫn đầu cấp 1 (Δ₁) và cấp 2 (Δ₂)',
              actionTag: 'Tính Δ₁ và Δ₂',
              latex: tex`\Delta_1 = a_{11} = \hlR{1 > 0} \; (\text{thỏa}); \qquad \Delta_2 = \begin{vmatrix} 1 & 1 \\ 1 & 2 \end{vmatrix} = \hlT{1\cdot 2 - 1\cdot 1} = \hlR{1 > 0} \; (\text{thỏa})`,
              transitionLabel: 'Cắt góc trên-trái cấp 1×1 và 2×2',
              explanation: tex`Góc trên-trái $1 \times 1$ cho $\Delta_1 = 1 > 0$. Góc trên-trái $2 \times 2$ cho $\Delta_2 = 1 \cdot 2 - 1 \cdot 1 = 1 > 0$. Cả hai điều kiện đầu đã luôn đúng với mọi $m$!`,
              narrationText: 'Bước 3: Cắt góc trên bên trái cấp 1 được Delta 1 bằng 1 lớn hơn 0; cắt góc trên bên trái cấp 2 được Delta 2 bằng 1 nhân 2 trừ 1 nhân 1 cũng bằng 1 lớn hơn 0. Cả hai đều thỏa mãn.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch8-sylvester-criterion-definiteness',
                  role: 'primary',
                  whyUsed: 'Tính Δ₁ = det(A₁) và Δ₂ = det(A₂) từ góc trên bên trái.',
                  mappings: [
                    { symbolLatex: tex`\Delta_1`, expressionLatex: tex`1` },
                    { symbolLatex: tex`\Delta_2`, expressionLatex: tex`2 - 1 = 1` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Các góc trên-trái không chứa tham số m.',
                whyThisStep: 'Luôn phải tính và ghi rõ Δ₁ > 0, Δ₂ > 0 trong bài thi! (Nếu lỡ đề gài Δ₂ = -1 < 0 thì kết luận ngay KHÔNG TỒN TẠI m mà không cần tính Δ₃!).',
                pitfallToAvoid: 'Cắt định thức con dẫn đầu BẮT BUỘC phải xuất phát từ góc TRÊN-TRÁI (ô a₁₁), không được cắt ở góc dưới-phải!'
              }
            },
            {
              stepIndex: 4,
              title: 'Biến đổi sơ cấp dòng đưa Δ₃ = det(A) về dạng dễ khai triển',
              actionTag: 'Khử cột 1 của Δ₃',
              latex: tex`\Delta_3 = \begin{vmatrix} 1 & 1 & -2 \\ 1 & 2 & -1 \\ -2 & -1 & m \end{vmatrix} \xrightarrow{\substack{d_2 \leftarrow d_2 - d_1 \\ d_3 \leftarrow d_3 + 2d_1}} \begin{vmatrix} 1 & 1 & -2 \\ \hlR{0} & \hlR{1} & \hlR{1} \\ \hlR{0} & \hlR{1} & \hlR{m - 4} \end{vmatrix}`,
              transitionLabel: 'Lấy d₂ − d₁ và d₃ + 2d₁ tạo hai số 0 ở cột 1',
              explanation: tex`Dùng phần tử chốt $a_{11} = 1$: lấy dòng 2 trừ dòng 1 được $(0, 1, 1)$; lấy dòng 3 cộng $2$ lần dòng 1 được $(-2 + 2, \; -1 + 2, \; m + 2(-2)) = (0, 1, m - 4)$.`,
              narrationText: 'Bước 4: Tính định thức cấp 3 Delta 3 bằng cách khử cột 1: lấy dòng 2 trừ dòng 1 được 0, 1, 1; lấy dòng 3 cộng 2 lần dòng 1 được 0, 1, m trừ 4.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch8-sylvester-criterion-definiteness',
                  role: 'primary',
                  whyUsed: 'Tính định thức con chính cấp 3 Δ₃ = det(A).',
                  mappings: [
                    { symbolLatex: tex`d_2 - d_1`, expressionLatex: tex`(0, \; 2-1, \; -1-(-2)) = (0, 1, 1)` },
                    { symbolLatex: tex`d_3 + 2d_1`, expressionLatex: tex`(0, \; -1+2, \; m-4) = (0, 1, m-4)` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Ô góc trên trái a₁₁ = 1.',
                whyThisStep: 'Khử cột 1 về (1, 0, 0)ᵀ giúp tính det cấp 3 theo tham số m nhanh và sạch hơn Sarrus rất nhiều.',
                pitfallToAvoid: 'Ở dòng 2 vị trí cuối: -1 - (-2) = -1 + 2 = +1; ở dòng 3 vị trí cuối: m + 2(-2) = m - 4.'
              }
            },
            {
              stepIndex: 5,
              title: 'Khai triển Laplace theo cột 1 để thu gọn biểu thức Δ₃ theo m',
              actionTag: 'Thu gọn Δ₃ = m − 5',
              latex: tex`\Delta_3 = 1 \cdot \begin{vmatrix} 1 & 1 \\ 1 & m - 4 \end{vmatrix} = \hlT{1 \cdot (m - 4) - 1 \cdot 1} = \hlR{m - 5}`,
              transitionLabel: 'Khai triển theo cột 1 hạ xuống cấp 2',
              explanation: tex`Khai triển theo cột 1 còn định thức cấp 2: $1 \cdot (m - 4) - 1 \cdot 1 = m - 5$.`,
              narrationText: 'Bước 5: Khai triển theo cột 1 hạ xuống định thức cấp 2: lấy m trừ 4 trừ đi 1, ta thu được Delta 3 bằng m trừ 5.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Thu gọn hằng số -4 - 1 = -5.',
                  mappings: [
                    { symbolLatex: tex`(m - 4) - 1`, expressionLatex: tex`m - 5` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Định thức cấp 2 chứa tham số m ở góc dưới phải.',
                whyThisStep: 'Biểu thức bậc nhất m - 5 cực gọn để xét dấu.',
                pitfallToAvoid: 'Nhớ trừ đi tích chéo phụ 1 · 1 = 1 để từ m - 4 thành m - 5.'
              }
            },
            {
              stepIndex: 6,
              title: 'Giải bất phương trình Δ₃ > 0 và kết luận tập giá trị của m',
              actionTag: 'Giải Δ₃ > 0 & kết luận',
              latex: tex`\begin{cases} \Delta_1 = 1 > 0 \\ \Delta_2 = 1 > 0 \\ \Delta_3 = m - 5 > 0 \end{cases} \iff m - 5 > 0 \iff \hlR{m > 5}`,
              transitionLabel: 'Chuyển −5 sang vế phải đổi thành +5',
              explanation: tex`Kết hợp cả $3$ điều kiện: $\Delta_1 = 1 > 0$, $\Delta_2 = 1 > 0$ và $\Delta_3 = m - 5 > 0 \iff m > 5$. Vậy dạng toàn phương đã cho xác định dương khi và chỉ khi $m > 5$.`,
              narrationText: 'Bước 6: Kết hợp cả ba điều kiện Sylvester, ta giải bất phương trình m trừ 5 lớn hơn 0 được m lớn hơn 5. Vậy với mọi m lớn hơn 5 thì dạng toàn phương xác định dương.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch8-sylvester-criterion-definiteness',
                  role: 'primary',
                  whyUsed: 'Tổng hợp giao các điều kiện Δ₁ > 0, Δ₂ > 0, Δ₃ > 0.',
                  mappings: [
                    { symbolLatex: tex`\Delta_3 > 0`, expressionLatex: tex`m > 5` }
                  ]
                },
                {
                  formulaId: 'pre-eq-linear-ineq',
                  role: 'prerequisite',
                  whyUsed: 'Giải bất phương trình bậc nhất m - 5 > 0 ⇔ m > 5.',
                  mappings: [
                    { symbolLatex: tex`m - 5 > 0`, expressionLatex: tex`m > 5` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Hoàn tất điều kiện m > 5.',
                whyThisStep: 'Lưu ý mở rộng: tại m = 5 thì Δ₃ = 0 trong khi Δ₁ = 1 > 0, Δ₂ = 1 > 0 (Q = (x₁+x₂-2x₃)² + (x₂+x₃)² ≥ 0 trở thành bán xác định dương!).',
                pitfallToAvoid: 'Xác định dương bắt buộc m > 5 (không lấy dấu bằng m = 5)!'
              }
            }
          ]
        },
        {
          id: 'tcc1-ch8-ex-sylvester-neg-param-2',
          difficulty: 'kho',
          title: 'Tìm điều kiện tham số m để dạng toàn phương 3 biến Xác định âm (Quy tắc đan dấu −, +, −)',
          problemStatement: tex`Tìm tất cả các giá trị thực của tham số $m$ để dạng toàn phương trên $\mathbb{R}^3$: $Q(x_1, x_2, x_3) = -x_1^2 - 3x_2^2 + m x_3^2 + 2x_1 x_2 + 2x_1 x_3 - 4x_2 x_3$ là xác định âm.`,
          problemLatex: tex`Q = -x_1^2 - 3x_2^2 + m x_3^2 + 2x_1 x_2 + 2x_1 x_3 - 4x_2 x_3 \text{ xác định âm} \iff m \in ?`,
          goalSummary: 'Lập ma trận đối xứng A, thiết lập đúng quy tắc đan dấu của tiêu chuẩn Sylvester cho tính xác định âm (Δ₁ < 0, Δ₂ > 0, Δ₃ < 0), tính cả 3 định thức và giải bất phương trình bậc nhất đảo chiều khi chia cho số âm.',
          finalAnswerLatex: tex`m < -\frac{3}{2}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Lập ma trận đối xứng A của dạng toàn phương',
              actionTag: 'Lập ma trận A',
              latex: tex`A = \begin{pmatrix} \hlR{-1} & \hlA{1} & \hlA{1} \\ \hlA{1} & \hlR{-3} & \hlA{-2} \\ \hlA{1} & \hlA{-2} & \hlR{m} \end{pmatrix}`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Đường chéo chính là $(-1, -3, m)$. Chia đôi các hệ số tích chéo: $+2x_1 x_2 \Rightarrow 1$; $+2x_1 x_3 \Rightarrow 1$; $-4x_2 x_3 \Rightarrow -2$.`,
              narrationText: 'Bước 1: Lập ma trận đối xứng A của dạng toàn phương với đường chéo chính là âm 1, âm 3, m và các phần tử đối xứng sau khi chia đôi là 1, 1 và âm 2.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch8-quadratic-form-matrix',
                  role: 'prerequisite',
                  whyUsed: 'Xây dựng ma trận đối xứng A của dạng toàn phương.',
                  mappings: [
                    { symbolLatex: tex`a_{11}, a_{22}, a_{33}`, expressionLatex: tex`-1, \; -3, \; m` },
                    { symbolLatex: tex`a_{12}, a_{13}, a_{23}`, expressionLatex: tex`1, \; 1, \; -2` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Hai phần tử đầu trên đường chéo chính (-1 và -3) đều mang dấu âm.',
                whyThisStep: 'Để Q xác định âm thì mọi phần tử trên đường chéo chính (trong đó có m) chắc chắn phải âm (m < 0) — dùng dấu hiệu này để kiểm tra đáp số cuối cùng!',
                pitfallToAvoid: 'Chia đôi -4x₂x₃ thành -2 ở hai ô (2,3) và (3,2).'
              }
            },
            {
              stepIndex: 2,
              title: 'Thiết lập quy tắc ĐAN DẤU (−, +, −) của Tiêu chuẩn Sylvester cho tính xác định âm',
              actionTag: 'Lập hệ Δ₁ < 0, Δ₂ > 0, Δ₃ < 0',
              latex: tex`Q \text{ xác định âm} \iff (-1)^k \Delta_k > 0 \; (k = 1, 2, 3) \iff \begin{cases} \hlR{\Delta_1 < 0} & (\text{cấp } 1 \text{ lẻ: âm}) \\ \hlA{\Delta_2 > 0} & (\text{cấp } 2 \text{ chẵn: DƯƠNG!}) \\ \hlR{\Delta_3 < 0} & (\text{cấp } 3 \text{ lẻ: âm}) \end{cases}`,
              transitionLabel: 'Áp dụng Tiêu chuẩn Sylvester cho dạng xác định âm',
              explanation: tex`ĐÂY LÀ BƯỚC QUAN TRỌNG NHẤT: xác định âm yêu cầu các định thức con chính dẫn đầu ĐAN DẤU bắt đầu từ âm: $\Delta_1 < 0$, **$\Delta_2 > 0$** và $\Delta_3 < 0$!`,
              narrationText: 'Bước 2: Thiết lập điều kiện cần và đủ để dạng toàn phương xác định âm theo quy tắc đan dấu: Delta 1 âm, Delta 2 dương và Delta 3 âm.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch8-sylvester-criterion-definiteness',
                  role: 'primary',
                  whyUsed: 'Tiêu chuẩn Sylvester cho dạng toàn phương xác định âm: (-1)^k Δ_k > 0.',
                  mappings: [
                    { symbolLatex: tex`(-1)^1 \Delta_1 > 0`, expressionLatex: tex`\Delta_1 < 0` },
                    { symbolLatex: tex`(-1)^2 \Delta_2 > 0`, expressionLatex: tex`\Delta_2 > 0` },
                    { symbolLatex: tex`(-1)^3 \Delta_3 > 0`, expressionLatex: tex`\Delta_3 < 0` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Từ khóa "xác định âm" trên R³.',
                whyThisStep: 'Tích của 2 trị riêng âm là số DƯƠNG ((-)(-) = (+)) nên Δ₂ BẮT BUỘC PHẢI DƯƠNG; tích của 3 trị riêng âm là số ÂM nên Δ₃ âm!',
                pitfallToAvoid: 'Ai viết Δ₂ < 0 ở bước này là sai toàn bộ bài toán!'
              }
            },
            {
              stepIndex: 3,
              title: 'Tính và kiểm tra dấu của Δ₁ và Δ₂',
              actionTag: 'Kiểm tra Δ₁ < 0 và Δ₂ > 0',
              latex: tex`\Delta_1 = \hlR{-1 < 0} \; (\text{thỏa}); \qquad \Delta_2 = \begin{vmatrix} -1 & 1 \\ 1 & -3 \end{vmatrix} = \hlT{(-1)(-3) - 1 \cdot 1} = 3 - 1 = \hlR{2 > 0} \; (\text{thỏa})`,
              transitionLabel: 'Tính định thức góc trên-trái cấp 1 và cấp 2',
              explanation: tex`Ta có $\Delta_1 = -1 < 0$ (đúng dấu âm cấp lẻ) và $\Delta_2 = (-1)(-3) - 1 = 3 - 1 = +2 > 0$ (đúng dấu dương cấp chẵn!). Cả hai điều kiện đầu đều thỏa mãn!`,
              narrationText: 'Bước 3: Kiểm tra hai định thức đầu: Delta 1 bằng âm 1 nhỏ hơn 0 thỏa mãn; Delta 2 bằng âm 1 nhân âm 3 trừ 1 bằng dương 2 lớn hơn 0 cũng thỏa mãn hoàn toàn.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch8-sylvester-criterion-definiteness',
                  role: 'primary',
                  whyUsed: 'Kiểm tra hai điều kiện dẫn đầu Δ₁ < 0 và Δ₂ > 0.',
                  mappings: [
                    { symbolLatex: tex`\Delta_1`, expressionLatex: tex`-1 < 0` },
                    { symbolLatex: tex`\Delta_2`, expressionLatex: tex`2 > 0` }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-mul',
                  role: 'prerequisite',
                  whyUsed: 'Nhân hai số âm (-1)(-3) = +3.',
                  mappings: [
                    { symbolLatex: tex`(-1)(-3)`, expressionLatex: tex`+3` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: '(-1)(-3) = +3 > 1 nên Δ₂ = +2 > 0.',
                whyThisStep: 'Thấy Δ₂ = +2 > 0 khớp khít với lý thuyết Δ₂ > 0 giúp bạn tự tin 100% mình đang nhớ đúng công thức đan dấu!',
                pitfallToAvoid: 'Cẩn thận (-1)(-3) = +3 chứ không phải -3.'
              }
            },
            {
              stepIndex: 4,
              title: 'Biến đổi dòng khử cột 1 để tính định thức cấp 3 (Δ₃)',
              actionTag: 'Khử cột 1 của Δ₃',
              latex: tex`\Delta_3 = \begin{vmatrix} -1 & 1 & 1 \\ 1 & -3 & -2 \\ 1 & -2 & m \end{vmatrix} \xrightarrow{\substack{d_2 \leftarrow d_2 + d_1 \\ d_3 \leftarrow d_3 + d_1}} \begin{vmatrix} -1 & 1 & 1 \\ \hlR{0} & \hlR{-2} & \hlR{-1} \\ \hlR{0} & \hlR{-1} & \hlR{m + 1} \end{vmatrix}`,
              transitionLabel: 'Cộng dòng 1 vào dòng 2 và cộng dòng 1 vào dòng 3',
              explanation: tex`Vì cột 1 là $(-1, 1, 1)^T$, chỉ việc lấy dòng 2 cộng dòng 1 được $(0, -2, -1)$ và lấy dòng 3 cộng dòng 1 được $(0, -1, m + 1)$ là tạo xong hai số $0$ ở cột 1!`,
              narrationText: 'Bước 4: Tính Delta 3 bằng cách cộng dòng 1 vào dòng 2 và cộng dòng 1 vào dòng 3 để biến hai phần tử dưới của cột 1 thành số 0.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch8-sylvester-criterion-definiteness',
                  role: 'primary',
                  whyUsed: 'Thu gọn định thức cấp 3 Δ₃ = det(A).',
                  mappings: [
                    { symbolLatex: tex`d_2 + d_1`, expressionLatex: tex`(0, -2, -1)` },
                    { symbolLatex: tex`d_3 + d_1`, expressionLatex: tex`(0, -1, m + 1)` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Phần tử chốt a₁₁ = -1, bên dưới là +1 và +1.',
                whyThisStep: 'Phép cộng trực tiếp hai dòng ít sai dấu hơn phép trừ dòng rất nhiều!',
                pitfallToAvoid: 'Cộng đủ cả 3 cột: ở dòng 2 cột 3 là -2 + 1 = -1; ở dòng 3 cột 3 là m + 1.'
              }
            },
            {
              stepIndex: 5,
              title: 'Khai triển Laplace theo cột 1 (chú ý thừa số −1 ở ô a₁₁) để tìm Δ₃',
              actionTag: 'Khai triển Δ₃ theo m',
              latex: tex`\Delta_3 = \hlA{(-1)} \cdot \begin{vmatrix} -2 & -1 \\ -1 & m + 1 \end{vmatrix} = (-1)\cdot \big[\hlT{-2(m + 1) - (-1)(-1)}\big] = (-1)(-2m - 2 - 1) = \hlR{2m + 3}`,
              transitionLabel: 'Nhân a₁₁ = −1 với định thức con cấp 2',
              explanation: tex`Đừng quên nhân với phần tử chốt $a_{11} = -1$! Bên trong định thức cấp 2: $(-2)(m + 1) - (-1)(-1) = -2m - 2 - 1 = -2m - 3$. Nhân với $(-1)$ bên ngoài đổi dấu thành $\Delta_3 = 2m + 3$!`,
              narrationText: 'Bước 5: Khai triển theo cột 1, nhớ nhân hệ số âm 1 ở góc trên trái với định thức con cấp 2: bên trong là âm 2 m trừ 2 trừ 1 bằng âm 2 m trừ 3, nhân với âm 1 bên ngoài đổi thành dương 2 m cộng 3.',
              durationMs: 5200,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-mul',
                  role: 'prerequisite',
                  whyUsed: 'Xử lý chuỗi nhân dấu âm: (-1)(-1) = +1 rồi trừ đi thành -1, cuối cùng nhân (-1)(-2m - 3) = 2m + 3.',
                  mappings: [
                    { symbolLatex: tex`-(-1)(-1)`, expressionLatex: tex`-1` },
                    { symbolLatex: tex`(-1)(-2m - 3)`, expressionLatex: tex`2m + 3` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Phần tử chốt a₁₁ = -1 (mang dấu âm!) và tích chéo phụ (-1)(-1) = +1.',
                whyThisStep: 'Ở đây có tới 3 tầng dấu âm lồng nhau — viết tách từng ngoặc vuông như trên bảng giúp bạn không bao giờ bị loạn dấu!',
                pitfallToAvoid: 'Quên nhân hệ số a₁₁ = -1 ở ngoài định thức con cấp 2 sẽ làm đảo ngược toàn bộ chiều bất phương trình m!'
              }
            },
            {
              stepIndex: 6,
              title: 'Giải điều kiện Δ₃ < 0 và kiểm chứng dấu hợp lý của m',
              actionTag: 'Giải Δ₃ < 0 & kết luận',
              latex: tex`\Delta_3 < 0 \iff 2m + 3 < 0 \iff 2m < \hlM{-3} \iff \hlR{m < -\frac{3}{2}}`,
              transitionLabel: 'Chuyển +3 sang vế phải thành −3 rồi chia hai vế cho 2 > 0',
              explanation: tex`Giải $2m + 3 < 0 \iff 2m < -3 \iff m < -\frac{3}{2}$. Kiểm tra trực giác: với $m < -\frac{3}{2}$ thì $a_{33} = m < 0$ (phần tử thứ ba trên đường chéo chính âm thực sự), hoàn toàn khớp với bản chất xác định âm!`,
              narrationText: 'Bước 6: Giải điều kiện thứ ba Delta 3 nhỏ hơn 0, tức 2 m cộng 3 nhỏ hơn 0, chuyển vế chia cho 2 ta được kết quả cuối cùng là m nhỏ hơn âm 3 phần 2.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch8-sylvester-criterion-definiteness',
                  role: 'primary',
                  whyUsed: 'Hoàn tất điều kiện cấp lẻ Δ₃ < 0 của tiêu chuẩn xác định âm.',
                  mappings: [
                    { symbolLatex: tex`\Delta_3 < 0`, expressionLatex: tex`2m + 3 < 0 \iff m < -\frac{3}{2}` }
                  ]
                },
                {
                  formulaId: 'pre-eq-linear-ineq',
                  role: 'prerequisite',
                  whyUsed: 'Giải bất phương trình bậc nhất 2m + 3 < 0.',
                  mappings: [
                    { symbolLatex: tex`2m < -3`, expressionLatex: tex`m < -\frac{3}{2}` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Kết quả m < -3/2 nằm hoàn toàn trong miền âm.',
                whyThisStep: 'Kiểm tra ngược: giả sử ở Bước 5 bạn quên nhân (-1) ra -2m - 3 < 0 ⇒ m > -3/2 (cho phép m = +10 > 0!), nhìn lên đường chéo chính thấy +10x₃² dương thì làm sao xác định âm được → phát hiện lỗi sai dấu ngay lập tức!',
                pitfallToAvoid: 'Mẹo thử m = +100 hoặc m = -100 vào a₃₃x₃² là lưới bảo vệ tuyệt vời nhất cho mọi bài Sylvester chứa tham số!'
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc1-ch8-q-syl-1',
          question: tex`Cho dạng toàn phương $3$ biến $Q(x_1, x_2, x_3) = x^T A x$ với $A$ là ma trận đối xứng thực cấp $3$, có ba định thức con chính dẫn đầu là $\Delta_1, \Delta_2, \Delta_3$. Theo tiêu chuẩn Sylvester, điều kiện cần và đủ để $Q$ **XÁC ĐỊNH ÂM** là gì?`,
          options: [
            tex`\Delta_1 < 0, \quad \Delta_2 < 0, \quad \Delta_3 < 0`,
            tex`\Delta_1 < 0, \quad \Delta_2 > 0, \quad \Delta_3 < 0`,
            tex`\Delta_1 > 0, \quad \Delta_2 < 0, \quad \Delta_3 > 0`,
            tex`\Delta_1 \le 0, \quad \Delta_2 \ge 0, \quad \Delta_3 \le 0`
          ],
          correctIndex: 1,
          explanation: tex`Theo tiêu chuẩn Sylvester, dạng toàn phương xác định âm khi và chỉ khi $(-1)^k \Delta_k > 0$ với mọi $k = 1, 2, 3$, tức các định thức con chính dẫn đầu đan dấu bắt đầu từ âm: $\Delta_1 < 0$ (cấp 1 lẻ), **$\Delta_2 > 0$** (cấp 2 chẵn) và $\Delta_3 < 0$ (cấp 3 lẻ). Đáp án cả 3 cùng âm là bẫy sai kinh điển nhất!`
        },
        {
          id: 'tcc1-ch8-q-syl-2',
          question: tex`Tìm tất cả các giá trị thực của tham số $m$ để dạng toàn phương $2$ biến $Q(x_1, x_2) = x_1^2 + 2m x_1 x_2 + 9x_2^2$ là xác định dương.`,
          options: [
            tex`-3 < m < 3`,
            tex`m > 3 \text{ hoặc } m < -3`,
            tex`-9 < m < 9`,
            tex`-\frac{3}{2} < m < \frac{3}{2}`
          ],
          correctIndex: 0,
          explanation: tex`Chia đôi hệ số tích chéo $2m$ được $a_{12} = a_{21} = m$, nên ma trận đối xứng là $A = \begin{pmatrix} 1 & m \\ m & 9 \end{pmatrix}$. Áp dụng tiêu chuẩn Sylvester: $\Delta_1 = 1 > 0$ (luôn đúng) và $\Delta_2 = 1 \cdot 9 - m^2 = 9 - m^2 > 0 \iff m^2 < 9 \iff -3 < m < 3$. Đáp án $-\frac{3}{2} < m < \frac{3}{2}$ là bẫy quên chia đôi $2m$!`
        }
      ]
    }
  ];

  if (typeof window !== 'undefined' && window.MathRegistry) {
    window.MathRegistry.registerFormulas(FORMULAS);
  }
})();
