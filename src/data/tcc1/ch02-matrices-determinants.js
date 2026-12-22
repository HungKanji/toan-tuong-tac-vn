(function () {
  'use strict';
  const tex = String.raw;

  const FORMULAS = [
    // =========================================================================
    // 1. PHÉP TOÁN MA TRẬN: CỘNG, NHÂN, CHUYỂN VỊ & VẾT (TRACE)
    // =========================================================================
    {
      id: 'tcc1-ch2-matrix-ops-transpose-trace',
      kind: 'main',
      courseId: 'tcc1',
      chapterId: 'tcc1-ch2-matrices-determinants',
      order: 1,
      title: 'Phép toán Ma trận: Cộng, Nhân Ma trận, Chuyển vị & Vết (Trace)',
      shortTitle: 'Nhân ma trận, Chuyển vị & Vết',
      level: 'co-ban',
      universityTopic: 'Đại số tuyến tính — Đại số Ma trận',
      formulaLatex: tex`C = A_{m \times p} \cdot B_{p \times n} \implies c_{ij} = \sum_{k=1}^{p} a_{ik} b_{kj}, \quad (AB)^T = B^T A^T, \quad \operatorname{tr}(A) = \sum_{i=1}^{n} a_{ii}`,
      conditionsLatex: tex`A + B: \text{cùng cỡ } m \times n; \quad A \cdot B: \text{số cột của } A = \text{số dòng của } B \;(p); \quad \operatorname{tr}(A): A \text{ vuông cấp } n`,
      plainLanguage: tex`Cộng hai ma trận thì cứ "ô nào cộng ô nấy" (bắt buộc cùng kích thước). Nhưng **nhân hai ma trận** là phép ghép **"Dòng ngang nhân Cột dọc"**: muốn tìm phần tử ở dòng $i$, cột $j$ của tích $AB$, bạn lấy toàn bộ **dòng $i$ của ma trận trái $A$** ốp dọc xuống nhân từng cặp tương ứng rồi cộng dồn với **cột $j$ của ma trận phải $B$**. Còn **Chuyển vị ($A^T$)** là xoay dựng các dòng nằm ngang thành các cột thẳng đứng, và **Vết ($\operatorname{tr} A$)** là tổng các số nằm trên đường chéo chính!`,
      miniExampleLatex: tex`\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix} \begin{pmatrix} 5 \\ 6 \end{pmatrix} = \begin{pmatrix} 1\cdot 5 + 2\cdot 6 \\ 3\cdot 5 + 4\cdot 6 \end{pmatrix} = \begin{pmatrix} 17 \\ 39 \end{pmatrix}`,
      miniExampleNote: tex`Ma trận cỡ $2 \times 2$ nhân với ma trận cột cỡ $2 \times 1$ khớp kích thước ở số $2$ chính giữa, sinh ra kết quả cỡ $2 \times 1$.`,
      variants: [
        {
          title: 'Các ma trận vuông đặc biệt cần thuộc lòng',
          latex: tex`I_n = \operatorname{diag}(1, \dots, 1),\;\; AI_n = I_n A = A; \quad A^T = A \text{ (đối xứng)}; \quad A^T = -A \text{ (phản đối xứng)}`,
          note: tex`Ma trận đơn vị $I_n$ đóng vai trò giống hệt số $1$ trong phép nhân ma trận. Mọi ma trận phản đối xứng đều phải có đường chéo chính toàn số $0$.`
        },
        {
          title: 'Tính không giao hoán của phép nhân ma trận',
          latex: tex`AB \neq BA \text{ (nói chung)} \implies (A + B)^2 = A^2 + AB + BA + B^2 \neq A^2 + 2AB + B^2`,
          note: tex`Các hằng đẳng thức đáng nhớ lớp 8 CHỈ ĐÚNG cho ma trận khi hai ma trận đó giao hoán với nhau ($AB = BA$, ví dụ giữa $A$ và $I_n$).`
        },
        {
          title: 'Tính chất tuyến tính và hoán vị vòng của Vết (Trace)',
          latex: tex`\operatorname{tr}(\alpha A + \beta B) = \alpha\operatorname{tr}(A) + \beta\operatorname{tr}(B), \quad \operatorname{tr}(AB) = \operatorname{tr}(BA), \quad \operatorname{tr}(A^T) = \operatorname{tr}(A)`,
          note: tex`Dù $AB \neq BA$ (thậm chí khác cả kích thước như $(2\times 3)\cdot(3\times 2)$ và $(3\times 2)\cdot(2\times 3)$), vết của hai tích $\operatorname{tr}(AB)$ và $\operatorname{tr}(BA)$ luôn bằng nhau!`
        }
      ],
      patternRecognition: [
        tex`Đề bài cho hai ma trận $A, B$ yêu cầu kiểm tra tích $AB$ hay $BA$ có tồn tại không và thực hiện phép nhân, chuyển vị hoặc tính vết.`,
        tex`Đề bài cho đa thức $f(x) = a_2 x^2 + a_1 x + a_0$ và yêu cầu tính giá trị đa thức ma trận $f(A) = a_2 A^2 + a_1 A + a_0 I_n$.`,
        tex`Đề bài yêu cầu rút gọn biểu thức chuyển vị của một tích như $(A B^T C)^T = C^T B A^T$.`
      ],
      patternKeywords: [
        'nhan ma tran', 'dong nhan cot', 'chuyen vi', 'vet cua ma tran', 'trace tr(A)', 'da thuc ma tran', 'ma tran don vi'
      ],
      examTips: [
        tex`Trước khi đặt bút nhân hai ma trận, luôn viết kích thước sát nhau dạng $(m \times \mathbf{p}) \cdot (\mathbf{p} \times n)$: hai số ở giữa phải BẰNG NHAU thì mới nhân được, và hai số ở hai đầu chính là kích thước $(m \times n)$ của ma trận kết quả!`,
        tex`Khi tính đa thức ma trận $f(A)$ từ $f(x) = x^2 - 5x + 6$, hằng số tự do $+6$ BẮT BUỘC phải nhân thêm ma trận đơn vị thành $+6I_n$ (vì ma trận không thể cộng trực tiếp với một con số vô hướng $6$!).`
      ],
      classicMistakes: [
        tex`Tính lũy thừa $A^2$ bằng cách bình phương từng phần tử $a_{ij}^2$: SAI TRẦM TRỌNG! Phải viết $A^2 = A \cdot A$ rồi nhân dòng với cột (chỉ ma trận chéo mới được lũy thừa từng phần tử trên đường chéo).`,
        tex`Quên đảo ngược thứ tự khi lấy chuyển vị của một tích: viết sai $(AB)^T = A^T B^T$ thay vì đúng phải là $(AB)^T = B^T A^T$.`
      ],
      prerequisiteIds: [
        'pre-arith-sign-add',
        'pre-arith-sign-mul',
        'pre-alg-distribute-factor',
        'pre-seq-power-sums'
      ],
      relatedFormulaIds: [
        'tcc1-ch2-det-2x2-3x3-sarrus',
        'tcc1-ch2-matrix-inverse'
      ],
      workedExamples: [
        {
          id: 'tcc1-ch2-ex-matrix-mul-transpose-trace',
          difficulty: 'de',
          title: 'Nhân hai ma trận chữ nhật theo quy tắc Dòng nhân Cột, tìm chuyển vị và vết',
          problemStatement: tex`Cho hai ma trận $A = \begin{pmatrix} 1 & -2 & 3 \\ 0 & 4 & -1 \end{pmatrix}$ và $B = \begin{pmatrix} 2 & 1 \\ -1 & 3 \\ 4 & 0 \end{pmatrix}$. Hãy tính ma trận tích $C = AB$, tìm ma trận chuyển vị $C^T$ và tính vết $\operatorname{tr}(C)$.`,
          problemLatex: tex`A = \begin{pmatrix} 1 & -2 & 3 \\ 0 & 4 & -1 \end{pmatrix}, \quad B = \begin{pmatrix} 2 & 1 \\ -1 & 3 \\ 4 & 0 \end{pmatrix}`,
          goalSummary: 'Kiểm tra sự tương thích kích thước (2x3) * (3x2) = (2x2), tính từng phần tử c_ij bằng tích vô hướng dòng i của A với cột j của B, sau đó lấy chuyển vị và cộng đường chéo chính.',
          finalAnswerLatex: tex`C = \begin{pmatrix} 16 & -5 \\ -8 & 12 \end{pmatrix}, \quad C^T = \begin{pmatrix} 16 & -8 \\ -5 & 12 \end{pmatrix}, \quad \operatorname{tr}(C) = 28`,
          steps: [
            {
              stepIndex: 1,
              title: 'Kiểm tra kích thước và định hình khung ma trận tích C = AB',
              actionTag: 'Kiểm tra kích thước',
              latex: tex`A_{2 \times \hlA{3}} \cdot B_{\hlA{3} \times 2} = C_{\hlR{2 \times 2}} = \begin{pmatrix} \hlT{c_{11}} & \hlT{c_{12}} \\ \hlT{c_{21}} & \hlT{c_{22}} \end{pmatrix}`,
              transitionLabel: 'Đề bài xuất phát: A có 2 dòng 3 cột, B có 3 dòng 2 cột',
              explanation: tex`Số cột của $A$ (là $3$) bằng đúng số dòng của $B$ (là $3$) nên phép nhân $AB$ thực hiện được. Hai chỉ số ngoài cùng cho biết ma trận kết quả $C$ là ma trận vuông cấp $2 \times 2$ gồm $4$ phần tử.`,
              narrationText: 'Ma trận A có cỡ 2 nhân 3, ma trận B có cỡ 3 nhân 2. Hai chỉ số ở giữa cùng bằng 3 nên phép nhân thực hiện được, và ma trận tích C sẽ có kích thước 2 nhân 2 gồm bốn phần tử.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-matrix-ops-transpose-trace',
                  role: 'primary',
                  whyUsed: 'Quy tắc tương thích kích thước khi nhân ma trận (m x p) * (p x n) = (m x n).',
                  mappings: [
                    { symbolLatex: tex`m, p, n`, expressionLatex: tex`2,\; 3,\; 2`, note: 'p = 3 khớp giữa A và B' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Đếm số dòng trước, số cột sau ("Dòng trước - Cột sau").',
                whyThisStep: 'Vẽ sẵn khung 2x2 để không bao giờ viết thừa hay thiếu dòng/cột khi nhân.',
                pitfallToAvoid: 'Nếu đề hỏi ngược lại BA thì kích thước sẽ là (3x2)*(2x3) = (3x3), khác hẳn kích thước của AB!'
              }
            },
            {
              stepIndex: 2,
              title: 'Tính phần tử c_11: lấy Dòng 1 của A nhân Cột 1 của B',
              actionTag: 'Dòng 1 × Cột 1',
              latex: tex`c_{11} = \hlA{1}\cdot\hlA{2} + \hlA{(-2)}\cdot\hlA{(-1)} + \hlA{3}\cdot\hlA{4} = 2 + 2 + 12 = \hlR{16}`,
              transitionLabel: 'Ốp dòng 1 của A (1, -2, 3) vào cột 1 của B (2, -1, 4)^T',
              explanation: tex`Phần tử $c_{11}$ (dòng 1, cột 1) bằng tổng tích từng cặp tương ứng giữa dòng 1 của $A$ và cột 1 của $B$: $1\cdot 2 + (-2)(-1) + 3\cdot 4 = 2 + 2 + 12 = 16$.`,
              narrationText: 'Tính ô c 1 1 bằng cách lấy dòng 1 của A nhân tương ứng với cột 1 của B: 1 nhân 2 cộng âm 2 nhân âm 1 cộng 3 nhân 4, bằng 2 cộng 2 cộng 12 bằng 16.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-matrix-ops-transpose-trace',
                  role: 'primary',
                  whyUsed: 'Công thức tổng tích c_11 = a_11*b_11 + a_12*b_21 + a_13*b_31.',
                  mappings: [
                    { symbolLatex: tex`(a_{11}, a_{12}, a_{13})`, expressionLatex: tex`(1, -2, 3)`, note: 'Dòng 1 của A' },
                    { symbolLatex: tex`(b_{11}, b_{21}, b_{31})`, expressionLatex: tex`(2, -1, 4)`, note: 'Cột 1 của B' }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-mul',
                  role: 'prerequisite',
                  whyUsed: 'Nhân hai số âm (-2)(-1) = +2.',
                  mappings: [
                    { symbolLatex: tex`(-2)(-1)`, expressionLatex: tex`+2`, note: 'Âm nhân âm ra dương' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Chỉ số c_11: số 1 đầu chỉ Dòng 1 của A, số 1 sau chỉ Cột 1 của B.',
                whyThisStep: 'Tìm góc trái trên của ma trận tích.',
                pitfallToAvoid: 'Cẩn thận dấu (-2)*(-1) = +2, rất nhiều bạn vội nhẩm thành -2.'
              }
            },
            {
              stepIndex: 3,
              title: 'Tính phần tử c_12: lấy Dòng 1 của A nhân Cột 2 của B',
              actionTag: 'Dòng 1 × Cột 2',
              latex: tex`c_{12} = \hlA{1}\cdot\hlA{1} + \hlA{(-2)}\cdot\hlA{3} + \hlA{3}\cdot\hlA{0} = 1 - 6 + 0 = \hlR{-5}`,
              transitionLabel: 'Ốp dòng 1 của A (1, -2, 3) vào cột 2 của B (1, 3, 0)^T',
              explanation: tex`Giữ nguyên dòng 1 của $A$, chuyển sang nhân với cột 2 của $B$: $1\cdot 1 + (-2)\cdot 3 + 3\cdot 0 = 1 - 6 + 0 = -5$.`,
              narrationText: 'Tính ô c 1 2 bằng cách lấy dòng 1 của A nhân với cột 2 của B: 1 nhân 1 cộng âm 2 nhân 3 cộng 3 nhân 0, bằng 1 trừ 6 bằng âm 5.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-matrix-ops-transpose-trace',
                  role: 'primary',
                  whyUsed: 'Công thức c_12 với i = 1, j = 2.',
                  mappings: [
                    { symbolLatex: tex`\text{Dòng } 1(A)`, expressionLatex: tex`(1, -2, 3)`, note: 'Dòng 1 ma trận trái' },
                    { symbolLatex: tex`\text{Cột } 2(B)`, expressionLatex: tex`(1, 3, 0)`, note: 'Cột 2 ma trận phải' }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Cộng trừ số nguyên 1 - 6 = -5.',
                  mappings: [
                    { symbolLatex: tex`1 - 6`, expressionLatex: tex`-5`, note: 'Dấu của số có trị tuyệt đối lớn hơn' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Chỉ số c_12: Dòng 1 của A ghép với Cột 2 của B.',
                whyThisStep: 'Hoàn tất toàn bộ dòng 1 của ma trận tích C.',
                pitfallToAvoid: 'Số 0 ở cuối giúp triệt tiêu 3*0 = 0 (không phải 3*0 = 3!).'
              }
            },
            {
              stepIndex: 4,
              title: 'Tính phần tử c_21: lấy Dòng 2 của A nhân Cột 1 của B',
              actionTag: 'Dòng 2 × Cột 1',
              latex: tex`c_{21} = \hlA{0}\cdot\hlA{2} + \hlA{4}\cdot\hlA{(-1)} + \hlA{(-1)}\cdot\hlA{4} = 0 - 4 - 4 = \hlR{-8}`,
              transitionLabel: 'Chuyển xuống dòng 2 của A (0, 4, -1) nhân cột 1 của B (2, -1, 4)^T',
              explanation: tex`Hạ xuống dòng 2 của $A$ nhân với cột 1 của $B$: $0\cdot 2 + 4\cdot(-1) + (-1)\cdot 4 = 0 - 4 - 4 = -8$.`,
              narrationText: 'Chuyển xuống dòng 2: tính ô c 2 1 bằng dòng 2 của A nhân cột 1 của B: 0 nhân 2 cộng 4 nhân âm 1 cộng âm 1 nhân 4, bằng trừ 4 trừ 4 bằng âm 8.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-matrix-ops-transpose-trace',
                  role: 'primary',
                  whyUsed: 'Công thức c_21 với i = 2, j = 1.',
                  mappings: [
                    { symbolLatex: tex`\text{Dòng } 2(A)`, expressionLatex: tex`(0, 4, -1)`, note: 'Dòng 2 ma trận trái' },
                    { symbolLatex: tex`\text{Cột } 1(B)`, expressionLatex: tex`(2, -1, 4)`, note: 'Cột 1 ma trận phải' }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Cộng hai số âm: -4 - 4 = -8.',
                  mappings: [
                    { symbolLatex: tex`-4 - 4`, expressionLatex: tex`-8`, note: 'Cùng dấu âm cộng độ lớn giữ dấu âm' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Chỉ số c_21: Dòng 2 của A ghép Cột 1 của B.',
                whyThisStep: 'Tìm ô góc trái dưới của ma trận tích.',
                pitfallToAvoid: '-4 - 4 = -8 (nhiều bạn nhầm quy tắc nhân dấu nói "trừ với trừ thành cộng" ra 0 hoặc +8 là sai!).'
              }
            },
            {
              stepIndex: 5,
              title: 'Tính phần tử c_22 và ráp thành ma trận tích C = AB',
              actionTag: 'Dòng 2 × Cột 2',
              latex: tex`c_{22} = 0\cdot 1 + 4\cdot 3 + (-1)\cdot 0 = \hlR{12} \implies C = \begin{pmatrix} \hlR{16} & \hlR{-5} \\ \hlR{-8} & \hlR{12} \end{pmatrix}`,
              transitionLabel: 'Dòng 2 của A (0, 4, -1) nhân cột 2 của B (1, 3, 0)^T',
              explanation: tex`Tính nốt $c_{22} = 0 + 12 + 0 = 12$ và đặt 4 giá trị vừa tính vào đúng vị trí $(i, j)$ để có ma trận $C = \begin{pmatrix} 16 & -5 \\ -8 & 12 \end{pmatrix}$.`,
              narrationText: 'Tính nốt ô c 2 2 bằng dòng 2 của A nhân cột 2 của B được 12. Ráp bốn phần tử vào khung 2 nhân 2, ta thu được ma trận C.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-matrix-ops-transpose-trace',
                  role: 'primary',
                  whyUsed: 'Hoàn tất ma trận tích C = (c_ij).',
                  mappings: [
                    { symbolLatex: tex`C`, expressionLatex: tex`\begin{pmatrix} 16 & -5 \\ -8 & 12 \end{pmatrix}`, note: 'Ma trận tích cấp 2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Đủ 4 phần tử c_11, c_12, c_21, c_22.',
                whyThisStep: 'Ráp đúng chỉ số dòng i, cột j.',
                pitfallToAvoid: 'Đặt đúng c_12 = -5 ở góc phải trên và c_21 = -8 ở góc trái dưới, đừng đặt nhầm chỗ nhau!'
              }
            },
            {
              stepIndex: 6,
              title: 'Tìm ma trận chuyển vị C^T bằng cách đổi dòng thành cột',
              actionTag: 'Lấy chuyển vị C^T',
              latex: tex`C^T = \begin{pmatrix} 16 & \hlM{-5} \\ \hlM{-8} & 12 \end{pmatrix}^T = \begin{pmatrix} 16 & \hlR{-8} \\ \hlR{-5} & 12 \end{pmatrix}`,
              transitionLabel: 'Xoay dòng 1 thành cột 1, dòng 2 thành cột 2 (đối xứng qua đường chéo chính)',
              explanation: tex`Khi lấy chuyển vị của ma trận vuông, đường chéo chính $(16, 12)$ giữ nguyên vị trí, còn các cặp phần tử đối xứng qua đường chéo chính ($-5$ và $-8$) đổi chỗ cho nhau.`,
              narrationText: 'Để lập ma trận chuyển vị C T, ta xoay dòng 1 thành cột 1 và dòng 2 thành cột 2. Đường chéo chính 16 và 12 đứng yên, còn âm 5 và âm 8 đổi chỗ cho nhau.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-matrix-ops-transpose-trace',
                  role: 'primary',
                  whyUsed: 'Định nghĩa chuyển vị: phần tử (i, j) của C^T là phần tử (j, i) của C.',
                  mappings: [
                    { symbolLatex: tex`(C^T)_{ij}`, expressionLatex: tex`c_{ji}`, note: 'Đổi vai trò chỉ số dòng và cột' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Mũ chữ T in hoa phía trên ma trận.',
                whyThisStep: 'Thực hiện yêu cầu thứ hai của đề bài.',
                pitfallToAvoid: 'Chuyển vị CHỈ đổi chỗ qua đường chéo chính, KHÔNG đổi dấu các phần tử!'
              }
            },
            {
              stepIndex: 7,
              title: 'Tính vết tr(C) bằng tổng các phần tử trên đường chéo chính',
              actionTag: 'Tính vết tr(C)',
              latex: tex`\operatorname{tr}(C) = c_{11} + c_{22} = \hlA{16} + \hlA{12} = \hlR{28}`,
              transitionLabel: 'Cộng các phần tử nằm trên đường chéo từ trái-trên xuống phải-dưới',
              explanation: tex`Vết của ma trận vuông $C$ là tổng các phần tử có chỉ số dòng bằng chỉ số cột: $\operatorname{tr}(C) = c_{11} + c_{22} = 16 + 12 = 28$.`,
              narrationText: 'Cuối cùng, vết của ma trận C bằng tổng các phần tử trên đường chéo chính: 16 cộng 12 bằng 28.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-matrix-ops-transpose-trace',
                  role: 'primary',
                  whyUsed: 'Công thức vết tr(C) = sum c_ii.',
                  mappings: [
                    { symbolLatex: tex`a_{11}, a_{22}`, expressionLatex: tex`16,\; 12`, note: 'Hai phần tử chéo chính' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Ký hiệu tr(C) hoặc Tr(C) của một ma trận vuông.',
                whyThisStep: 'Hoàn tất yêu cầu cuối cùng của bài toán.',
                pitfallToAvoid: 'Đường chéo chính là từ TRÁI-TRÊN xuống PHẢI-DƯỚI (16 + 12), đừng cộng nhầm đường chéo phụ (-5 + (-8))!'
              }
            }
          ]
        },
        {
          id: 'tcc1-ch2-ex-matrix-polynomial',
          difficulty: 'trung-binh',
          title: 'Tính giá trị của đa thức ma trận f(A) = A^2 - 3A + 2I_2',
          problemStatement: tex`Cho ma trận $A = \begin{pmatrix} 2 & -1 \\ 1 & 3 \end{pmatrix}$ và đa thức $f(x) = x^2 - 3x + 2$. Hãy tính ma trận $f(A)$.`,
          problemLatex: tex`A = \begin{pmatrix} 2 & -1 \\ 1 & 3 \end{pmatrix}, \quad f(x) = x^2 - 3x + 2`,
          goalSummary: 'Viết đúng biểu thức f(A) = A^2 - 3A + 2I_2 (nhân hệ số tự do 2 với ma trận đơn vị I_2), tính A^2 = A*A bằng quy tắc dòng nhân cột rồi cộng trừ từng ô tương ứng.',
          finalAnswerLatex: tex`f(A) = \begin{pmatrix} -1 & -2 \\ 2 & 1 \end{pmatrix}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Chuyển đa thức đại số f(x) sang đa thức ma trận f(A)',
              actionTag: 'Gắn ma trận đơn vị I_2',
              latex: tex`f(x) = x^2 - 3x + \hlT{2} \implies f(A) = A^2 - 3A + \hlR{2I_2}`,
              transitionLabel: 'Đề bài xuất phát: thay x -> A và hằng số tự do 2 -> 2*I_2',
              explanation: tex`Vì $A$ là ma trận vuông cấp $2$, các hạng tử $A^2$ và $-3A$ đều là ma trận cấp $2$. Do đó hệ số tự do $+2$ bắt buộc phải đi kèm ma trận đơn vị cấp $2$ là $2I_2$ thì phép cộng mới hợp lệ!`,
              narrationText: 'Bước quan trọng đầu tiên khi chuyển từ đa thức f x sang đa thức ma trận f A: ta thay x bằng A, riêng hằng số tự do 2 bắt buộc phải nhân thêm ma trận đơn vị cấp 2 thành 2 I 2.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-matrix-ops-transpose-trace',
                  role: 'primary',
                  whyUsed: 'Định nghĩa đa thức ma trận: a_0*x^0 tương ứng với a_0 * A^0 = a_0 * I_n.',
                  mappings: [
                    { symbolLatex: tex`a_0`, expressionLatex: tex`2 \to 2I_2`, note: 'A^0 = I_2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Hằng số tự do (số không chứa x) trong đa thức f(x).',
                whyThisStep: 'Trong đại số ma trận, phép cộng "Ma trận + Số thực" là VÔ NGHĨA!',
                pitfallToAvoid: '80% sinh viên mất gốc viết A^2 - 3A + 2 rồi lấy số 2 cộng vào cả 4 ô của ma trận (sai hoàn toàn, vì 2I_2 chỉ có số 2 trên đường chéo chính!).'
              }
            },
            {
              stepIndex: 2,
              title: 'Thiết lập phép nhân A^2 = A * A',
              actionTag: 'Viết tích A * A',
              latex: tex`A^2 = A \cdot A = \begin{pmatrix} 2 & -1 \\ 1 & 3 \end{pmatrix} \begin{pmatrix} 2 & -1 \\ 1 & 3 \end{pmatrix}`,
              transitionLabel: 'Lũy thừa bậc 2 của ma trận là nhân ma trận với chính nó',
              explanation: tex`Để tính $A^2$, ta đặt hai bản sao của ma trận $A$ cạnh nhau để thực hiện phép nhân dòng với cột.`,
              narrationText: 'Để tính A bình phương, ta viết hai ma trận A đặt cạnh nhau để nhân dòng với cột, tuyệt đối không bình phương từng số bên trong.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-matrix-ops-transpose-trace',
                  role: 'primary',
                  whyUsed: 'Định nghĩa lũy thừa ma trận vuông: A^2 = A * A.',
                  mappings: [
                    { symbolLatex: tex`A^2`, expressionLatex: tex`A \cdot A`, note: 'Tích hai ma trận cấp 2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Mũ 2 trên ma trận không phải ma trận chéo.',
                whyThisStep: 'Viết rõ hai ma trận cạnh nhau giúp mắt dóng dòng – cột không bị loạn.',
                pitfallToAvoid: 'Cấm tuyệt đối bình phương từng ô kiểu (4, 1; 1, 9)!'
              }
            },
            {
              stepIndex: 3,
              title: 'Thực hiện phép nhân dòng với cột để tìm A^2',
              actionTag: 'Tính A^2',
              latex: tex`A^2 = \begin{pmatrix} \hlT{2\cdot 2 + (-1)\cdot 1} & \hlT{2\cdot(-1) + (-1)\cdot 3} \\ \hlT{1\cdot 2 + 3\cdot 1} & \hlT{1\cdot(-1) + 3\cdot 3} \end{pmatrix} = \begin{pmatrix} \hlR{3} & \hlR{-5} \\ \hlR{5} & \hlR{8} \end{pmatrix}`,
              transitionLabel: 'Dòng i của A nhân cột j của A cho cả 4 ô',
              explanation: tex`Tính 4 ô của $A^2$: ô $(1,1) = 4 - 1 = 3$; ô $(1,2) = -2 - 3 = -5$; ô $(2,1) = 2 + 3 = 5$; ô $(2,2) = -1 + 9 = 8$.`,
              narrationText: 'Thực hiện nhân dòng với cột cho bốn vị trí: ô một một bằng 4 trừ 1 bằng 3; ô một hai bằng trừ 2 trừ 3 bằng âm 5; ô hai một bằng 2 cộng 3 bằng 5; và ô hai hai bằng trừ 1 cộng 9 bằng 8.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-matrix-ops-transpose-trace',
                  role: 'primary',
                  whyUsed: 'Công thức nhân hai ma trận vuông cấp 2.',
                  mappings: [
                    { symbolLatex: tex`A^2`, expressionLatex: tex`\begin{pmatrix} 3 & -5 \\ 5 & 8 \end{pmatrix}`, note: 'Kết quả A * A' }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-mul',
                  role: 'prerequisite',
                  whyUsed: 'Nhân các số âm (-1)*1 = -1 và 2*(-1) = -2.',
                  mappings: [
                    { symbolLatex: tex`(+)\cdot(-)`, expressionLatex: tex`-\text{âm}`, note: 'Trái dấu ra âm' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Phép nhân hai ma trận 2x2.',
                whyThisStep: 'Có được hạng tử bậc hai A^2.',
                pitfallToAvoid: 'Kiểm tra kỹ dấu ở ô (1, 2): -2 + (-3) = -5.'
              }
            },
            {
              stepIndex: 4,
              title: 'Tính các phép nhân vô hướng -3A và 2I_2',
              actionTag: 'Nhân số với ma trận',
              latex: tex`-3A = \begin{pmatrix} \hlR{-6} & \hlR{3} \\ \hlR{-3} & \hlR{-9} \end{pmatrix}, \quad 2I_2 = 2\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} \hlR{2} & \hlR{0} \\ \hlR{0} & \hlR{2} \end{pmatrix}`,
              transitionLabel: 'Nhân số với ma trận: nhân số đó vào TẤT CẢ các phần tử của ma trận',
              explanation: tex`Nhân một số thực với ma trận là nhân số đó vào mọi phần tử bên trong: nhân $-3$ vào $A$ (chú ý $(-3)(-1) = +3$) và nhân $2$ vào $I_2$.`,
              narrationText: 'Tiếp theo, nhân âm 3 vào tất cả các phần tử của A ta được âm 6, 3, âm 3, âm 9. Nhân 2 vào ma trận đơn vị I 2 ta được đường chéo chính là 2, 2 và hai góc còn lại bằng 0.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-matrix-ops-transpose-trace',
                  role: 'primary',
                  whyUsed: 'Phép nhân vô hướng k*A = (k * a_ij) và cấu trúc ma trận đơn vị I_2.',
                  mappings: [
                    { symbolLatex: tex`-3A`, expressionLatex: tex`(-3 \cdot a_{ij})`, note: 'Nhân luôn dấu trừ để lát chỉ việc cộng' },
                    { symbolLatex: tex`2I_2`, expressionLatex: tex`\operatorname{diag}(2, 2)`, note: 'Hai ô ngoài đường chéo bằng 0' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Các hệ số -3 đứng trước A và +2 đứng trước I_2.',
                whyThisStep: 'Nhân luôn cả dấu -3 vào A giúp bước tiếp theo chỉ làm phép CỘNG (hạn chế tối đa sai dấu trừ hai lần!).',
                pitfallToAvoid: 'Phân biệt với định thức ở bài sau: nhân k vào MA TRẬN là nhân vào TẤT CẢ các dòng/ô!'
              }
            },
            {
              stepIndex: 5,
              title: 'Cộng từng phần tử cùng vị trí của ba ma trận',
              actionTag: 'Cộng 3 ma trận',
              latex: tex`f(A) = \begin{pmatrix} 3 & -5 \\ 5 & 8 \end{pmatrix} + \begin{pmatrix} -6 & 3 \\ -3 & -9 \end{pmatrix} + \begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix} = \begin{pmatrix} \hlT{3 - 6 + 2} & \hlT{-5 + 3 + 0} \\ \hlT{5 - 3 + 0} & \hlT{8 - 9 + 2} \end{pmatrix}`,
              transitionLabel: 'Cộng các ô tương ứng cùng dòng i, cột j',
              explanation: tex`Cả ba ma trận đều cùng kích thước $2 \times 2$, ta cộng các phần tử nằm ở cùng vị trí $(i, j)$ với nhau.`,
              narrationText: 'Bây giờ ta cộng ba ma trận cùng cỡ 2 nhân 2 theo đúng từng vị trí tương ứng.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-matrix-ops-transpose-trace',
                  role: 'primary',
                  whyUsed: 'Phép cộng ma trận cùng cấp: (A + B + C)_ij = a_ij + b_ij + c_ij.',
                  mappings: [
                    { symbolLatex: tex`f(A)`, expressionLatex: tex`A^2 + (-3A) + 2I_2`, note: 'Tổng ba ma trận 2x2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Tổng các ma trận cùng kích thước 2x2.',
                whyThisStep: 'Gộp 3 ma trận thành một ma trận kết quả duy nhất.',
                pitfallToAvoid: 'Chú ý hai ô ngoài đường chéo của 2I_2 là + 0 (chứ không phải + 2).'
              }
            },
            {
              stepIndex: 6,
              title: 'Thu gọn từng phần tử ra kết quả cuối cùng f(A)',
              actionTag: 'Kết luận',
              latex: tex`f(A) = \begin{pmatrix} \hlR{-1} & \hlR{-2} \\ \hlR{2} & \hlR{1} \end{pmatrix}`,
              transitionLabel: 'Thu gọn số học từng ô',
              explanation: tex`Tính từng ô: $3 - 6 + 2 = -1$; $-5 + 3 + 0 = -2$; $5 - 3 + 0 = 2$; $8 - 9 + 2 = 1$. Ta hoàn thành tính $f(A)$!`,
              narrationText: 'Thu gọn từng ô: 3 trừ 6 cộng 2 bằng âm 1; âm 5 cộng 3 bằng âm 2; 5 trừ 3 bằng 2; và 8 trừ 9 cộng 2 bằng 1. Ta thu được ma trận kết quả f A.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Cộng trừ số nguyên trong từng phần tử ma trận.',
                  mappings: [
                    { symbolLatex: tex`3 - 6 + 2`, expressionLatex: tex`-1`, note: 'Ô (1, 1)' },
                    { symbolLatex: tex`8 - 9 + 2`, expressionLatex: tex`1`, note: 'Ô (2, 2)' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Bốn phép cộng số nguyên độc lập.',
                whyThisStep: 'Chốt kết quả ma trận cấp 2 hoàn chỉnh.',
                pitfallToAvoid: 'Kiểm tra nhanh bằng vết: tr(f(A)) = -1 + 1 = 0; mà tr(A^2) - 3tr(A) + 2tr(I_2) = (3+8) - 3(2+3) + 2(2) = 11 - 15 + 4 = 0 -> Khớp 100%!'
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc1-ch2-q1-matrix-size',
          question: tex`Cho ma trận $A$ cỡ $3 \times 4$ và ma trận $B$ cỡ $2 \times 4$. Phép nhân nào dưới đây thực hiện được và cho ra kích thước tương ứng?`,
          options: [
            tex`$AB$ thực hiện được và có cỡ $3 \times 2$`,
            tex`$A B^T$ thực hiện được và có cỡ $3 \times 2$`,
            tex`$A^T B$ thực hiện được và có cỡ $4 \times 4$`,
            tex`$BA$ thực hiện được và có cỡ $2 \times 3$`
          ],
          correctIndex: 1,
          explanation: tex`Ta có $B$ cỡ $2 \times 4 \implies B^T$ có cỡ $4 \times 2$. Khi đó $A_{3 \times 4} \cdot (B^T)_{4 \times 2}$ có hai chỉ số giữa cùng bằng $4$ nên nhân được và cho ra ma trận cỡ $3 \times 2$.`
        },
        {
          id: 'tcc1-ch2-q2-transpose-trace',
          question: tex`Cho $A, B$ là hai ma trận vuông cùng cấp $n$. Khẳng định nào sau đây LUÔN ĐÚNG với mọi $A, B$?`,
          options: [
            tex`(A + B)^2 = A^2 + 2AB + B^2`,
            tex`(AB)^T = A^T B^T`,
            tex`\operatorname{tr}(AB) = \operatorname{tr}(BA)`,
            tex`AB = BA`
          ],
          correctIndex: 2,
          explanation: tex`Phép nhân ma trận không giao hoán nên $AB \neq BA$ và $(A+B)^2 = A^2 + AB + BA + B^2$; chuyển vị tích phải đảo thứ tự $(AB)^T = B^T A^T$. Duy nhất tính chất vết hoán vị vòng $\operatorname{tr}(AB) = \operatorname{tr}(BA)$ là luôn đúng với mọi ma trận!`
        }
      ]
    },

    // =========================================================================
    // 2. ĐỊNH THỨC CẤP 2 & ĐỊNH THỨC CẤP 3 (QUY TẮC SARRUS)
    // =========================================================================
    {
      id: 'tcc1-ch2-det-2x2-3x3-sarrus',
      kind: 'main',
      courseId: 'tcc1',
      chapterId: 'tcc1-ch2-matrices-determinants',
      order: 2,
      title: 'Định thức cấp 2 & Định thức cấp 3 (Quy tắc Sarrus)',
      shortTitle: 'Định thức cấp 2 & Quy tắc Sarrus',
      level: 'co-ban',
      universityTopic: 'Đại số tuyến tính — Định thức Ma trận vuông',
      formulaLatex: tex`\begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc, \quad \begin{vmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix} = (a_1 b_2 c_3 + b_1 c_2 a_3 + c_1 a_2 b_3) - (c_1 b_2 a_3 + a_1 c_2 b_3 + b_1 a_2 c_3)`,
      conditionsLatex: tex`A \text{ là ma trận vuông cấp } 2 \text{ hoặc cấp } 3 \;\; (\text{CẢNH BÁO: Quy tắc Sarrus TUYỆT ĐỐI KHÔNG ĐÚNG cho cấp } n \ge 4!)`,
      plainLanguage: tex`Định thức biến một bảng ma trận vuông thành **một con số thực duy nhất** đo "độ giãn thể tích" và cho biết ma trận có khả nghịch hay không ($\det A \neq 0$). Với **cấp 2**, chỉ cần nhớ thần chú **"Chéo chính trừ Chéo phụ"** ($ad - bc$). Với **cấp 3**, cách dễ nhìn nhất mà không bao giờ nhầm là **Quy tắc Sarrus 5 cột**: chép lặp lại Cột 1 và Cột 2 nối sang bên phải, rồi cộng 3 đường chéo trượt xuôi (từ trái-trên xuống phải-dưới) trừ đi 3 đường chéo trượt ngược (từ phải-trên xuống trái-dưới)!`,
      miniExampleLatex: tex`\begin{vmatrix} 3 & -2 \\ 4 & 5 \end{vmatrix} = 3 \cdot 5 - (-2) \cdot 4 = 15 - (-8) = 23`,
      miniExampleNote: tex`Tích đường chéo chính $3 \cdot 5 = 15$ trừ đi tích đường chéo phụ $(-2) \cdot 4 = -8$, hai dấu trừ gặp nhau thành cộng $15 + 8 = 23$.`,
      variants: [
        {
          title: 'Định thức của Tích, Chuyển vị và Nhân vô hướng k*A (BẪY SỐ MŨ k^n!)',
          latex: tex`\det(AB) = \det(A)\cdot\det(B), \quad \det(A^T) = \det(A), \quad \det(kA) = k^n \det(A) \;\; (A \in M_n(\mathbb{R}))`,
          note: tex`Khi nhân hằng số $k$ vào ma trận vuông cấp $n$, tất cả $n$ dòng đều bị nhân $k$, nên khi đưa ra ngoài định thức mỗi dòng đóng góp một thừa số $k$, tạo thành $k^n$!`
        },
        {
          title: 'Ba trường hợp nhìn nhanh định thức bằng 0 ngay lập tức',
          latex: tex`\det A = 0 \;\text{ nếu: (1) có 1 dòng/cột toàn } 0; \;\; \text{(2) có 2 dòng/cột bằng nhau}; \;\; \text{(3) có 2 dòng/cột tỷ lệ}`,
          note: tex`Trước khi lao vào tính Sarrus, hãy liếc 2 giây xem có hai dòng hoặc hai cột nào gấp bội nhau không — nếu có thì ghi luôn $\det A = 0$!`
        },
        {
          title: 'Định thức không bảo toàn phép cộng ma trận',
          latex: tex`\det(A + B) \neq \det(A) + \det(B) \quad (\text{nói chung})`,
          note: tex`Định thức là hàm đa tuyến tính theo từng dòng, KHÔNG PHẢI ánh xạ tuyến tính trên toàn ma trận.`
        }
      ],
      patternRecognition: [
        tex`Tính trực tiếp định thức số cấp 2 hoặc cấp 3, hoặc giải phương trình/bất phương trình chứa định thức cấp 2, cấp 3 theo tham số $m$.`,
        tex`Tìm điều kiện của tham số $m$ để ma trận cấp 3 khả nghịch ($\det A \neq 0$) hoặc suy biến / không khả nghịch ($\det A = 0$).`,
        tex`Câu hỏi trắc nghiệm lý thuyết tính $\det(2 A^T B^{-1})$ khi biết trước cấp $n$, $\det A$ và $\det B$.`
      ],
      patternKeywords: [
        'dinh thuc', 'det A', 'quy tac Sarrus', 'cheo chinh tru cheo phu', 'det(kA) = k^n det(A)', 'ma tran suy bien'
      ],
      examTips: [
        tex`Khi tính Sarrus ngoài giấy nháp, hãy viết thẳng cột 1 và cột 2 nối sang bên phải thành bảng $3 \times 5$: mọi tích đều là 3 con số nằm trên một đường thẳng chéo rất đều mắt, loại bỏ 100% lỗi nối nhầm tam giác của quy tắc sao 6 cánh!`,
        tex`Câu bẫy xuất hiện trong 90% đề thi trắc nghiệm TCC1: "Cho $A$ vuông cấp $3$ có $\det A = 5$, tính $\det(2A)$". Đáp án đúng là $2^3 \cdot 5 = 8 \cdot 5 = 40$ (tuyệt đối không khoanh $2 \cdot 5 = 10$!).`
      ],
      classicMistakes: [
        tex`Dùng quy tắc Sarrus (cộng 4 đường chéo xuôi trừ 4 đường chéo ngược) cho định thức cấp 4: SAI HOÀN TOÀN! Định thức cấp 4 có tới $4! = 24$ số hạng chứ không phải $8$ số hạng!`,
        tex`Quên đặt ngoặc bao quanh tổng 3 đường chéo ngược: $S_{\text{xuôi}} - (Q_1 + Q_2 + Q_3)$, dẫn đến chỉ đổi dấu mỗi $Q_1$ mà quên đổi dấu $Q_2, Q_3$.`
      ],
      prerequisiteIds: [
        'tcc1-ch2-matrix-ops-transpose-trace',
        'pre-arith-sign-mul',
        'pre-arith-sign-add',
        'pre-eq-quadratic-viet'
      ],
      relatedFormulaIds: [
        'tcc1-ch2-det-laplace-triangular-vandermonde',
        'tcc1-ch3-cramer-rule'
      ],
      workedExamples: [
        {
          id: 'tcc1-ch2-ex-sarrus-5cols',
          difficulty: 'de',
          title: 'Tính định thức cấp 3 không nhầm dấu bằng bảng Sarrus 5 cột',
          problemStatement: tex`Sử dụng quy tắc Sarrus, hãy tính giá trị của định thức cấp 3: $D = \begin{vmatrix} 2 & -1 & 3 \\ 1 & 4 & -2 \\ 3 & 0 & 1 \end{vmatrix}$.`,
          problemLatex: tex`D = \begin{vmatrix} 2 & -1 & 3 \\ 1 & 4 & -2 \\ 3 & 0 & 1 \end{vmatrix}`,
          goalSummary: 'Viết lặp lại cột 1 và cột 2 sang bên phải, tính riêng tổng 3 tích đường chéo xuôi, tính riêng tổng 3 tích đường chéo ngược rồi lấy Xuôi trừ Ngược.',
          finalAnswerLatex: tex`D = -21`,
          steps: [
            {
              stepIndex: 1,
              title: 'Quan sát định thức cấp 3 cần tính',
              actionTag: 'Nhận diện cấp 3',
              latex: tex`D = \begin{vmatrix} \hlA{2} & \hlA{-1} & 3 \\ \hlA{1} & \hlA{4} & -2 \\ \hlA{3} & \hlA{0} & 1 \end{vmatrix}`,
              transitionLabel: 'Đề bài xuất phát: định thức ma trận vuông cấp 3',
              explanation: tex`Đây là định thức cấp $3$ (ký hiệu bởi hai gạch thẳng đứng $|A|$), hoàn toàn phù hợp để áp dụng quy tắc Sarrus. Ta đánh dấu cột 1 và cột 2 để chuẩn bị chép nối sang phải.`,
              narrationText: 'Đây là định thức cấp 3 nên ta áp dụng được quy tắc Sarrus. Ta đánh dấu cột 1 và cột 2 để chuẩn bị chép lặp lại sang phía bên phải.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-det-2x2-3x3-sarrus',
                  role: 'primary',
                  whyUsed: 'Nhận diện định thức cấp 3 áp dụng quy tắc Sarrus.',
                  mappings: [
                    { symbolLatex: tex`\text{Cột } 1, \text{ Cột } 2`, expressionLatex: tex`(2, 1, 3)^T,\; (-1, 4, 0)^T`, note: 'Hai cột sẽ chép nối thêm' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Bảng vuông 3 dòng 3 cột kẹp giữa hai dấu gạch đứng.',
                whyThisStep: 'Chuẩn bị thiết lập sơ đồ Sarrus 5 cột thẳng hàng.',
                pitfallToAvoid: 'Phân biệt ký hiệu ngoặc tròn (A) là ma trận (một bảng số), còn gạch thẳng |A| là định thức (một con số thực).'
              }
            },
            {
              stepIndex: 2,
              title: 'Lập bảng Sarrus 5 cột bằng cách chép nối Cột 1 và Cột 2 sang phải',
              actionTag: 'Ghép thêm 2 cột đầu',
              latex: tex`\left|\begin{array}{ccc|cc}
2 & -1 & 3 & \hlR{2} & \hlR{-1} \\
1 & 4 & -2 & \hlR{1} & \hlR{4} \\
3 & 0 & 1 & \hlR{3} & \hlR{0}
\end{array}\right|`,
              transitionLabel: 'Sao chép y nguyên cột 1 và cột 2 đặt sát bên phải cột 3',
              explanation: tex`Bảng mở rộng $3 \times 5$ giúp cả 3 đường chéo xuôi lẫn 3 đường chéo ngược đều xuất hiện thành các đường thẳng song song nối đúng 3 con số.`,
              narrationText: 'Chép y nguyên cột 1 và cột 2 đặt nối tiếp sang bên phải cột 3. Nhờ bảng 5 cột này, mọi tích ba số đều xếp thành đường thẳng chéo song song rất dễ nhìn.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-det-2x2-3x3-sarrus',
                  role: 'primary',
                  whyUsed: 'Sơ đồ trực quan hóa quy tắc Sarrus bằng 5 cột.',
                  mappings: [
                    { symbolLatex: tex`\text{Cột } 4, 5`, expressionLatex: tex`\text{Cột } 1, 2`, note: 'Bản sao phụ trợ để gióng đường chéo' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Bảng 3 dòng 5 cột ngoài giấy nháp.',
                whyThisStep: 'Không phải uốn cong mắt tìm các tam giác của quy tắc sao 6 cánh.',
                pitfallToAvoid: 'Chỉ chép thêm đúng 2 cột đầu (Cột 1 rồi đến Cột 2), giữ nguyên dấu mọi phần tử!'
              }
            },
            {
              stepIndex: 3,
              title: 'Tính 3 tích dọc theo 3 đường chéo xuôi (hướng từ trái-trên xuống phải-dưới)',
              actionTag: '3 tích chéo xuôi',
              latex: tex`\begin{aligned}
P_1 &= \hlA{2 \cdot 4 \cdot 1} = \hlR{8} \\
P_2 &= \hlA{(-1) \cdot (-2) \cdot 3} = \hlR{6} \\
P_3 &= \hlA{3 \cdot 1 \cdot 0} = \hlR{0}
\end{aligned}`,
              transitionLabel: 'Xuất phát từ 3 phần tử dòng 1 (2, -1, 3) trượt chéo xuống bên phải',
              explanation: tex`Đường xuôi 1 đi qua $(2, 4, 1)$ cho tích $8$; đường xuôi 2 đi qua $(-1, -2, 3)$ có hai dấu âm nhân nhau thành dương $+6$; đường xuôi 3 đi qua $(3, 1, 0)$ có thừa số $0$ nên bằng $0$.`,
              narrationText: 'Tính ba đường chéo trượt xuôi từ trái trên xuống phải dưới: tích thứ nhất là 2 nhân 4 nhân 1 bằng 8; tích thứ hai là âm 1 nhân âm 2 nhân 3 bằng dương 6; tích thứ ba là 3 nhân 1 nhân 0 bằng 0.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-det-2x2-3x3-sarrus',
                  role: 'primary',
                  whyUsed: 'Ba hạng tử mang dấu cộng trong khai triển Sarrus.',
                  mappings: [
                    { symbolLatex: tex`a_1 b_2 c_3`, expressionLatex: tex`2 \cdot 4 \cdot 1 = 8`, note: 'Đường chéo chính' },
                    { symbolLatex: tex`b_1 c_2 a_3`, expressionLatex: tex`(-1)(-2)\cdot 3 = 6`, note: 'Chéo xuôi thứ hai' },
                    { symbolLatex: tex`c_1 a_2 b_3`, expressionLatex: tex`3 \cdot 1 \cdot 0 = 0`, note: 'Chéo xuôi thứ ba' }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-mul',
                  role: 'prerequisite',
                  whyUsed: '(-1) * (-2) * 3 = (+2) * 3 = +6.',
                  mappings: [
                    { symbolLatex: tex`(-)\cdot(-)\cdot(+)`, expressionLatex: tex`+6`, note: 'Chẵn dấu âm ra dương' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Ba đường thẳng song song với đường chéo chính.',
                whyThisStep: 'Tìm nhóm các số hạng mang dấu dương (+).',
                pitfallToAvoid: 'Hễ trên một đường chéo thấy có số 0 thì ghi ngay tích đó bằng 0 cho nhanh!'
              }
            },
            {
              stepIndex: 4,
              title: 'Cộng tổng 3 tích đường chéo xuôi',
              actionTag: 'Tổng chéo xuôi',
              latex: tex`S_{\text{xuôi}} = P_1 + P_2 + P_3 = 8 + 6 + 0 = \hlR{14}`,
              transitionLabel: 'Gom nhóm dương',
              explanation: tex`Cộng ba tích đường chéo xuôi vừa tìm được: $S_{\text{xuôi}} = 8 + 6 + 0 = 14$.`,
              narrationText: 'Cộng ba tích đường chéo xuôi lại: 8 cộng 6 cộng 0 bằng 14.',
              durationMs: 3500,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Tính tổng 8 + 6 + 0 = 14.',
                  mappings: [
                    { symbolLatex: tex`S_{\text{xuôi}}`, expressionLatex: tex`14`, note: 'Tổng nhóm xuôi' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Ba kết quả P_1, P_2, P_3.',
                whyThisStep: 'Gom gọn thành một con số duy nhất trước khi sang nhóm chéo ngược.',
                pitfallToAvoid: 'Giữ nguyên dấu của từng P_i khi cộng vào S_xuôi.'
              }
            },
            {
              stepIndex: 5,
              title: 'Tính 3 tích dọc theo 3 đường chéo ngược (hướng từ phải-trên xuống trái-dưới)',
              actionTag: '3 tích chéo ngược',
              latex: tex`\begin{aligned}
Q_1 &= \hlA{3 \cdot 4 \cdot 3} = \hlR{36} \\
Q_2 &= \hlA{2 \cdot (-2) \cdot 0} = \hlR{0} \\
Q_3 &= \hlA{(-1) \cdot 1 \cdot 1} = \hlR{-1}
\end{aligned}`,
              transitionLabel: 'Xuất phát từ 3 phần tử dòng 1 ở cột 3, 4, 5 (3, 2, -1) trượt chéo xuống bên trái',
              explanation: tex`Đường ngược 1 đi qua $(3, 4, 3)$ cho tích $36$; đường ngược 2 đi qua $(2, -2, 0)$ bằng $0$; đường ngược 3 đi qua $(-1, 1, 1)$ cho tích $-1$.`,
              narrationText: 'Tiếp theo tính ba đường chéo trượt ngược từ phải trên xuống trái dưới: tích thứ nhất là 3 nhân 4 nhân 3 bằng 36; tích thứ hai có số 0 nên bằng 0; tích thứ ba là âm 1 nhân 1 nhân 1 bằng âm 1.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-det-2x2-3x3-sarrus',
                  role: 'primary',
                  whyUsed: 'Ba tích dọc theo phương đường chéo phụ trong quy tắc Sarrus.',
                  mappings: [
                    { symbolLatex: tex`c_1 b_2 a_3`, expressionLatex: tex`3 \cdot 4 \cdot 3 = 36`, note: 'Đường chéo phụ' },
                    { symbolLatex: tex`a_1 c_2 b_3`, expressionLatex: tex`2 \cdot (-2) \cdot 0 = 0`, note: 'Chéo ngược thứ hai' },
                    { symbolLatex: tex`b_1 a_2 c_3`, expressionLatex: tex`(-1) \cdot 1 \cdot 1 = -1`, note: 'Chéo ngược thứ ba' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Ba đường thẳng song song với đường chéo phụ.',
                whyThisStep: 'Tìm riêng từng tích của nhóm ngược (chưa gắn dấu trừ vội để tránh loạn dấu!).',
                pitfallToAvoid: 'Ở bước này chỉ nhân thuần túy 3 số trên đường chéo, để dành dấu trừ chung ở bước cuối cùng!'
              }
            },
            {
              stepIndex: 6,
              title: 'Cộng tổng 3 tích đường chéo ngược',
              actionTag: 'Tổng chéo ngược',
              latex: tex`S_{\text{ngược}} = Q_1 + Q_2 + Q_3 = 36 + 0 + (-1) = \hlR{35}`,
              transitionLabel: 'Gom nhóm ngược trong ngoặc trước khi trừ',
              explanation: tex`Cộng ba tích đường chéo ngược lại với nhau: $S_{\text{ngược}} = 36 + 0 - 1 = 35$.`,
              narrationText: 'Cộng ba tích đường chéo ngược lại: 36 cộng 0 cộng âm 1 bằng 35.',
              durationMs: 3600,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Tính 36 + (-1) = 35.',
                  mappings: [
                    { symbolLatex: tex`S_{\text{ngược}}`, expressionLatex: tex`35`, note: 'Tổng nhóm ngược' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Ba kết quả Q_1, Q_2, Q_3.',
                whyThisStep: 'Gom cả nhóm ngược vào một tổng duy nhất giúp không bao giờ bị lỗi phá ngoặc thiếu dấu trừ!',
                pitfallToAvoid: '36 + (-1) = 35 (không phải 37).'
              }
            },
            {
              stepIndex: 7,
              title: 'Lấy Tổng xuôi trừ Tổng ngược để ra giá trị định thức D',
              actionTag: 'Xuôi trừ Ngược',
              latex: tex`D = S_{\text{xuôi}} - S_{\text{ngược}} = \hlA{14} - \hlA{35} = \hlR{-21}`,
              transitionLabel: 'Kết thúc quy tắc Sarrus',
              explanation: tex`Lấy tổng 3 đường chéo xuôi trừ đi tổng 3 đường chéo ngược: $D = 14 - 35 = -21 \neq 0$ (suy ra ma trận tương ứng khả nghịch).`,
              narrationText: 'Cuối cùng, lấy tổng xuôi trừ đi tổng ngược: 14 trừ 35 bằng âm 21. Vậy định thức D có giá trị bằng âm 21.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-det-2x2-3x3-sarrus',
                  role: 'primary',
                  whyUsed: 'Công thức Sarrus: D = S_xuôi - S_ngược.',
                  mappings: [
                    { symbolLatex: tex`D`, expressionLatex: tex`14 - 35 = -21`, note: 'Giá trị định thức cuối cùng' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Hai tổng S_xuôi = 14 và S_ngược = 35.',
                whyThisStep: 'Chốt đáp số cuối cùng của định thức.',
                pitfallToAvoid: 'Luôn là XUÔI trừ NGƯỢC (14 - 35 = -21), đừng lấy số lớn trừ số bé thành +21!'
              }
            }
          ]
        },
        {
          id: 'tcc1-ch2-ex-det-singular-param',
          difficulty: 'trung-binh',
          title: 'Tìm tham số m để ma trận vuông cấp 3 không khả nghịch (suy biến)',
          problemStatement: tex`Tìm tất cả các giá trị thực của tham số $m$ để ma trận $A = \begin{pmatrix} m & 1 & 2 \\ 1 & m & 1 \\ 1 & 1 & 2 \end{pmatrix}$ không khả nghịch (suy biến).`,
          problemLatex: tex`A = \begin{pmatrix} m & 1 & 2 \\ 1 & m & 1 \\ 1 & 1 & 2 \end{pmatrix} \text{ không khả nghịch}`,
          goalSummary: 'Chuyển điều kiện không khả nghịch về phương trình det(A) = 0, khai triển định thức cấp 3 theo m bằng quy tắc Sarrus rồi giải phương trình bậc hai.',
          finalAnswerLatex: tex`m = 1 \;\;\text{hoặc}\;\; m = \frac{1}{2}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Thiết lập điều kiện ma trận không khả nghịch: det(A) = 0',
              actionTag: 'Lập điều kiện det = 0',
              latex: tex`A \text{ không khả nghịch} \iff \det A = \begin{vmatrix} \hlT{m} & 1 & 2 \\ 1 & \hlT{m} & 1 \\ 1 & 1 & 2 \end{vmatrix} = \hlR{0}`,
              transitionLabel: 'Đề bài xuất phát: ma trận suy biến <=> định thức bằng 0',
              explanation: tex`Một ma trận vuông khả nghịch khi và chỉ khi $\det A \neq 0$. Vậy để $A$ **không khả nghịch** (còn gọi là ma trận suy biến), điều kiện cần và đủ là $\det A = 0$.`,
              narrationText: 'Ma trận vuông A không khả nghịch, hay còn gọi là ma trận suy biến, khi và chỉ khi định thức của A bằng 0.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-matrix-inverse',
                  role: 'related',
                  whyUsed: 'Tiêu chuẩn khả nghịch: A khả nghịch <=> det(A) != 0.',
                  mappings: [
                    { symbolLatex: tex`\det A = 0`, expressionLatex: tex`A \text{ không khả nghịch}`, note: 'Điều kiện suy biến' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Các cụm từ đồng nghĩa trong đề thi: "không khả nghịch", "suy biến", "không có ma trận nghịch đảo", "hạng nhỏ hơn 3".',
                whyThisStep: 'Chuyển câu hỏi lý thuyết ma trận thành một phương trình đại số theo ẩn m.',
                pitfallToAvoid: 'Đọc kỹ đề hỏi "khả nghịch" (det != 0) hay "KHÔNG khả nghịch" (det = 0)!'
              }
            },
            {
              stepIndex: 2,
              title: 'Tính tổng 3 tích đường chéo xuôi theo tham số m',
              actionTag: 'Tính S_xuôi(m)',
              latex: tex`S_{\text{xuôi}} = (\hlA{m \cdot m \cdot 2}) + (\hlA{1 \cdot 1 \cdot 1}) + (\hlA{2 \cdot 1 \cdot 1}) = \hlR{2m^2 + 3}`,
              transitionLabel: 'Nhân 3 đường chéo xuôi của quy tắc Sarrus',
              explanation: tex`Theo quy tắc Sarrus: đường chéo chính cho $m \cdot m \cdot 2 = 2m^2$; hai đường xuôi còn lại cho $1 \cdot 1 \cdot 1 = 1$ và $2 \cdot 1 \cdot 1 = 2$. Cộng lại được $2m^2 + 3$.`,
              narrationText: 'Áp dụng quy tắc Sarrus, tổng ba tích đường chéo xuôi là m nhân m nhân 2, cộng 1 nhân 1 nhân 1, cộng 2 nhân 1 nhân 1, thu gọn thành 2 m bình phương cộng 3.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-det-2x2-3x3-sarrus',
                  role: 'primary',
                  whyUsed: 'Tính tổng 3 đường chéo xuôi của định thức cấp 3.',
                  mappings: [
                    { symbolLatex: tex`a_1 b_2 c_3`, expressionLatex: tex`2m^2`, note: 'Tích đường chéo chính' },
                    { symbolLatex: tex`b_1 c_2 a_3 + c_1 a_2 b_3`, expressionLatex: tex`1 + 2 = 3`, note: 'Hai tích xuôi còn lại' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Hai chữ m nằm trên đường chéo chính nhân với nhau tạo thành bậc hai 2m^2.',
                whyThisStep: 'Tìm biểu thức đa thức của nhóm chéo xuôi.',
                pitfallToAvoid: 'm * m * 2 = 2m^2 (không phải 4m!).'
              }
            },
            {
              stepIndex: 3,
              title: 'Tính tổng 3 tích đường chéo ngược theo tham số m',
              actionTag: 'Tính S_ngược(m)',
              latex: tex`S_{\text{ngược}} = (\hlA{2 \cdot m \cdot 1}) + (\hlA{m \cdot 1 \cdot 1}) + (\hlA{1 \cdot 1 \cdot 2}) = 2m + m + 2 = \hlR{3m + 2}`,
              transitionLabel: 'Nhân 3 đường chéo ngược của quy tắc Sarrus',
              explanation: tex`Đường chéo phụ cho $2 \cdot m \cdot 1 = 2m$; hai đường ngược còn lại cho $m \cdot 1 \cdot 1 = m$ và $1 \cdot 1 \cdot 2 = 2$. Cộng lại được $3m + 2$.`,
              narrationText: 'Tính tổng ba tích đường chéo ngược: 2 nhân m nhân 1 là 2 m, cộng m nhân 1 nhân 1 là m, cộng 1 nhân 1 nhân 2 là 2. Thu gọn được 3 m cộng 2.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-det-2x2-3x3-sarrus',
                  role: 'primary',
                  whyUsed: 'Tính tổng 3 đường chéo ngược của định thức cấp 3.',
                  mappings: [
                    { symbolLatex: tex`c_1 b_2 a_3`, expressionLatex: tex`2m`, note: 'Đường chéo phụ' },
                    { symbolLatex: tex`a_1 c_2 b_3 + b_1 a_2 c_3`, expressionLatex: tex`m + 2`, note: 'Hai tích ngược còn lại' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Các số hạng bậc nhất theo m trong nhóm ngược.',
                whyThisStep: 'Gom gọn nhóm ngược vào một biểu thức (3m + 2) trước khi đặt dấu trừ.',
                pitfallToAvoid: 'Cộng 2m + m = 3m thật chính xác.'
              }
            },
            {
              stepIndex: 4,
              title: 'Trừ hai biểu thức để thu gọn đa thức det(A)',
              actionTag: 'Rút gọn det(A)',
              latex: tex`\det A = (2m^2 + 3) \hlM{- (3m + 2)} = 2m^2 + 3 \hlM{- 3m - 2} = \hlR{2m^2 - 3m + 1}`,
              transitionLabel: 'Phá ngoặc trước dấu trừ: đổi dấu cả +3m và +2',
              explanation: tex`Lấy $S_{\text{xuôi}} - S_{\text{ngược}} = (2m^2 + 3) - (3m + 2)$. Phá ngoặc trước dấu trừ đổi dấu cả hai hạng tử bên trong thành $-3m - 2$, thu gọn hằng số $3 - 2 = +1$.`,
              narrationText: 'Lấy tổng xuôi trừ tổng ngược: 2 m bình cộng 3 trừ mở ngoặc 3 m cộng 2. Phá ngoặc đổi dấu thành trừ 3 m trừ 2, rút gọn ta được định thức A bằng 2 m bình trừ 3 m cộng 1.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Quy tắc phá ngoặc có dấu trừ đứng trước: -(3m + 2) = -3m - 2.',
                  mappings: [
                    { symbolLatex: tex`-(a + b)`, expressionLatex: tex`-3m - 2`, note: 'Đổi dấu mọi hạng tử trong ngoặc' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Dấu trừ đứng trước ngoặc đa thức -(3m + 2).',
                whyThisStep: 'Đưa det(A) về tam thức bậc hai chuẩn theo m.',
                pitfallToAvoid: 'Nếu quên ngoặc viết 2m^2 + 3 - 3m + 2 = 2m^2 - 3m + 5 sẽ dẫn tới phương trình vô nghiệm sai hoàn toàn!'
              }
            },
            {
              stepIndex: 5,
              title: 'Phân tích nhân tử giải phương trình bậc hai det(A) = 0',
              actionTag: 'Giải PT bậc hai',
              latex: tex`2m^2 - 3m + 1 = 0 \iff \hlR{(m - 1)(2m - 1)} = 0`,
              transitionLabel: 'Nhẩm nghiệm Vi-ét: a + b + c = 2 + (-3) + 1 = 0',
              explanation: tex`Phương trình $2m^2 - 3m + 1 = 0$ có tổng các hệ số $a + b + c = 2 - 3 + 1 = 0$, nên có nghiệm $m_1 = 1$ và $m_2 = \frac{c}{a} = \frac{1}{2}$, tách thành $(m - 1)(2m - 1) = 0$.`,
              narrationText: 'Cho định thức bằng 0, ta được phương trình bậc hai 2 m bình trừ 3 m cộng 1 bằng 0. Tổng các hệ số 2 trừ 3 cộng 1 bằng 0 nên ta tách thành m trừ 1 nhân 2 m trừ 1 bằng 0.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-eq-quadratic-viet',
                  role: 'prerequisite',
                  whyUsed: 'Trường hợp đặc biệt Vi-ét: a + b + c = 0 => nghiệm m = 1 và m = c/a.',
                  mappings: [
                    { symbolLatex: tex`a, b, c`, expressionLatex: tex`2, -3, 1`, note: '2 + (-3) + 1 = 0' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Phương trình bậc hai có tổng ba hệ số bằng 0. (Hoặc nhận xét tinh tế trên ma trận ban đầu: khi m = 1 thì dòng 1 là (1, 1, 2) trùng hệt dòng 3 nên det = 0 ngay!).',
                whyThisStep: 'Tìm tất cả các nghiệm thực của m.',
                pitfallToAvoid: 'Nghiệm thứ hai là c/a = 1/2 (chứ không phải -c/a = -1/2).'
              }
            },
            {
              stepIndex: 6,
              title: 'Kết luận các giá trị của tham số m',
              actionTag: 'Kết luận',
              latex: tex`\begin{bmatrix} m - 1 = 0 \\ 2m - 1 = 0 \end{bmatrix} \iff \hlR{m = 1} \;\;\text{hoặc}\;\; \hlR{m = \frac{1}{2}}`,
              transitionLabel: 'Cho từng nhân tử bằng 0',
              explanation: tex`Vậy có hai giá trị của tham số $m$ làm ma trận $A$ không khả nghịch là $m = 1$ và $m = \frac{1}{2}$.`,
              narrationText: 'Cho từng nhân tử bằng 0, ta kết luận có hai giá trị của tham số m để ma trận A không khả nghịch là m bằng 1 hoặc m bằng 1 phần 2.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-eq-linear-ineq',
                  role: 'prerequisite',
                  whyUsed: 'Giải từng phương trình bậc nhất m - 1 = 0 và 2m - 1 = 0.',
                  mappings: [
                    { symbolLatex: tex`m`, expressionLatex: tex`1;\; \frac{1}{2}`, note: 'Hai giá trị suy biến' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Phương trình tích U * V = 0 <=> U = 0 hoặc V = 0.',
                whyThisStep: 'Chốt tập giá trị tham số m.',
                pitfallToAvoid: 'Dùng từ nối "hoặc" (hợp các giá trị), không dùng từ "và" vì m không thể vừa bằng 1 vừa bằng 1/2 cùng lúc.'
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc1-ch2-q1-det-ka',
          question: tex`Cho ma trận vuông $A$ cấp $3$ có $\det(A) = -4$. Giá trị của định thức $\det(2A^T)$ bằng bao nhiêu?`,
          options: [
            tex`-8`,
            tex`-32`,
            tex`32`,
            tex`-12`
          ],
          correctIndex: 1,
          explanation: tex`Vì $A$ (và $A^T$) là ma trận vuông cấp $n = 3$, áp dụng $\det(k M) = k^n \det(M)$ và $\det(A^T) = \det(A)$, ta có: $\det(2A^T) = 2^3 \cdot \det(A^T) = 8 \cdot (-4) = -32$.`
        },
        {
          id: 'tcc1-ch2-q2-det2x2-trig',
          question: tex`Giá trị của định thức cấp 2: $D = \begin{vmatrix} \cos\alpha & -\sin\alpha \\ \sin\alpha & \cos\alpha \end{vmatrix}$ với mọi $\alpha \in \mathbb{R}$ bằng:`,
          options: [
            tex`\cos 2\alpha`,
            tex`0`,
            tex`1`,
            tex`-1`
          ],
          correctIndex: 2,
          explanation: tex`Theo công thức chéo chính trừ chéo phụ: $D = \cos\alpha \cdot \cos\alpha - (-\sin\alpha)\cdot\sin\alpha = \cos^2\alpha + \sin^2\alpha = 1$ (đây chính là ma trận phép quay góc $\alpha$ bảo toàn diện tích!).`
        }
      ]
    },

    // =========================================================================
    // 3. ĐỊNH THỨC CẤP N: LAPLACE, ĐƯA VỀ TAM GIÁC & VANDERMONDE
    // =========================================================================
    {
      id: 'tcc1-ch2-det-laplace-triangular-vandermonde',
      kind: 'main',
      courseId: 'tcc1',
      chapterId: 'tcc1-ch2-matrices-determinants',
      order: 3,
      title: 'Định thức cấp n: Khai triển Laplace, Tam giác hóa & Định thức Vandermonde',
      shortTitle: 'Laplace, Tam giác hóa & Vandermonde',
      level: 'trung-binh',
      universityTopic: 'Đại số tuyến tính — Định thức cấp cao',
      formulaLatex: tex`\det A = \sum_{j=1}^{n} a_{ij} (-1)^{i+j} M_{ij}, \quad \det(A_{\text{tam giác}}) = \prod_{i=1}^{n} a_{ii}, \quad V_n = \prod_{1 \le i < j \le n} (x_j - x_i)`,
      conditionsLatex: tex`A \in M_n(\mathbb{R});\;\; M_{ij} \text{ là định thức con cấp } n-1 \text{ xóa dòng } i, \text{ cột } j; \quad A_{ij} = (-1)^{i+j} M_{ij} \text{ là phần bù đại số}`,
      plainLanguage: tex`Với định thức từ **cấp 4 trở lên** (quy tắc Sarrus đã vô hiệu!), ta có hai siêu vũ khí: (1) **Biến đổi sơ cấp dòng** cộng bội dòng này vào dòng khác để đục thật nhiều số $0$ ở một cột (định thức không hề thay đổi!), sau đó dùng **Khai triển Laplace** theo cột đó để hạ cấp xuống cấp 3 hoặc đưa thẳng về **ma trận tam giác** (lúc đó định thức chỉ đơn giản là tích các số trên đường chéo chính!); (2) Nếu thấy các lũy thừa tăng dần $1, x, x^2, \dots, x^{n-1}$ thì nhận diện ngay **Định thức Vandermonde** bằng tích mọi hiệu $(x_j - x_i)$!`,
      miniExampleLatex: tex`\begin{vmatrix} 2 & 9 & -5 \\ 0 & -3 & 7 \\ 0 & 0 & 4 \end{vmatrix} = 2 \cdot (-3) \cdot 4 = -24`,
      miniExampleNote: tex`Ma trận tam giác trên (toàn số $0$ dưới đường chéo chính) có định thức bằng tích trực tiếp các phần tử trên đường chéo chính, bất chấp các số phía trên lớn thế nào!`,
      variants: [
        {
          title: 'Bảng quy tắc dấu của 3 phép biến đổi sơ cấp dòng đối với Định thức',
          latex: tex`d_i \leftrightarrow d_j \implies \det' = -\det; \quad d_i \leftarrow k d_i \implies \det' = k\det; \quad d_i \leftarrow d_i + \alpha d_j \implies \det' = \det`,
          note: tex`CỰC KỲ CẨN THẬN: Phép $d_i \leftarrow d_i + \alpha d_j$ (hệ số của chính $d_i$ là $1$) giữ nguyên định thức; nhưng nếu bạn viết $d_i \leftarrow 2 d_i - 3 d_j$ tức là bạn đã nhân $2$ vào dòng $i$, nên phải chia trả lại $\frac{1}{2}$ ở ngoài định thức!`
        },
        {
          title: 'Bảng dấu bàn cờ (-1)^{i+j} của Phần bù đại số A_ij',
          latex: tex`\begin{pmatrix} + & - & + & - \\ - & + & - & + \\ + & - & + & - \\ - & + & - & + \end{pmatrix}, \quad A_{ij} = (-1)^{i+j} M_{ij}`,
          note: tex`Góc trái trên $(1,1)$ luôn mang dấu $+$ vì $(-1)^{1+1} = +1$; đi sang ngang hay đi xuống dọc một ô thì dấu đan xen đổi một lần $+ \leftrightarrow -$.`
        },
        {
          title: 'Định thức Vandermonde cấp 3 và cấp 4 mẫu chuẩn',
          latex: tex`\begin{vmatrix} 1 & 1 & 1 \\ a & b & c \\ a^2 & b^2 & c^2 \end{vmatrix} = (b - a)(c - a)(c - b)`,
          note: tex`Kể cả khi các lũy thừa xếp theo dòng thay vì theo cột, nhờ $\det(A^T) = \det(A)$ công thức tích các hiệu $(x_j - x_i)$ với $j > i$ vẫn giữ nguyên 100%!`
        }
      ],
      patternRecognition: [
        tex`Đề bài yêu cầu tính định thức cấp 4 hoặc cấp 5 bằng số cụ thể.`,
        tex`Đề bài có một dòng hoặc một cột chứa sẵn nhiều số $0$ (chỉ có 1–2 phần tử khác $0$) — gọi mời khai triển Laplace ngay theo dòng/cột đó!`,
        tex`Các dòng (hoặc các cột) là cấp số nhân bắt đầu từ $1$: $(1,\; x_i,\; x_i^2,\; \dots,\; x_i^{n-1})$ — dấu hiệu nhận diện định thức Vandermonde.`
      ],
      patternKeywords: [
        'khai trien Laplace', 'phan bu dai so', 'dinh thuc cap 4', 'dinh thuc tam giac', 'dinh thuc Vandermonde', 'bien doi so cap tinh dinh thuc'
      ],
      examTips: [
        tex`Chiến thuật nhanh và ít sai nhất cho mọi định thức cấp 4: Tìm một số $1$ (hoặc $-1$) làm chốt, dùng phép $d_i \leftarrow d_i + \alpha d_{\text{chốt}}$ biến 3 số còn lại trong cùng cột về $0$, rồi khai triển Laplace 1 phát hạ xuống cấp 3!`,
        tex`Trong khai triển Laplace, tuyệt đối ĐỪNG quên dấu đan xen $(-1)^{i+j}$! Ví dụ khai triển tại ô $(2, 1)$ có $2 + 1 = 3$ là số lẻ nên phải nhân thêm dấu TRỪ ($-a_{21} M_{21}$)!`
      ],
      classicMistakes: [
        tex`Đổi chỗ hai dòng ($d_2 \leftrightarrow d_3$) để lấy chốt đẹp hoặc xếp thành tam giác mà QUÊN đặt dấu trừ $(-)$ ra đằng trước định thức!`,
        tex`Tự ý nhân dòng đang biến đổi kiểu $d_2 \leftarrow 3d_2 - 2d_1$ (thói quen khi tìm hạng hoặc giải hệ PT) nhưng quên nhân bù $\frac{1}{3}$ ra ngoài định thức làm kết quả sai gấp 3 lần!`
      ],
      prerequisiteIds: [
        'tcc1-ch2-det-2x2-3x3-sarrus',
        'pre-pow-basic-rules',
        'pre-arith-sign-mul',
        'pre-alg-distribute-factor'
      ],
      relatedFormulaIds: [
        'tcc1-ch2-det-2x2-3x3-sarrus',
        'tcc1-ch2-matrix-inverse',
        'tcc1-ch2-matrix-rank'
      ],
      workedExamples: [
        {
          id: 'tcc1-ch2-ex-det4x4-laplace-tri',
          difficulty: 'trung-binh',
          title: 'Tính định thức cấp 4 bằng biến đổi sơ cấp dòng kết hợp khai triển Laplace',
          problemStatement: tex`Tính giá trị của định thức cấp 4 sau đây:
$$D = \begin{vmatrix} 1 & 2 & -1 & 3 \\ 2 & 5 & 0 & 4 \\ -1 & -1 & 3 & -2 \\ 3 & 6 & -2 & 11 \end{vmatrix}$$`,
          problemLatex: tex`D = \begin{vmatrix} 1 & 2 & -1 & 3 \\ 2 & 5 & 0 & 4 \\ -1 & -1 & 3 & -2 \\ 3 & 6 & -2 & 11 \end{vmatrix}`,
          goalSummary: 'Dùng chốt a_11 = 1 biến đổi sơ cấp dòng tạo 3 số 0 ở cột 1, khai triển Laplace theo cột 1 hạ xuống cấp 3 rồi đưa tiếp về định thức tam giác trên.',
          finalAnswerLatex: tex`D = -3`,
          steps: [
            {
              stepIndex: 1,
              title: 'Chọn phần tử chốt a_11 = 1 để làm sạch Cột 1',
              actionTag: 'Chọn chốt a_11 = 1',
              latex: tex`D = \begin{vmatrix} \hlA{1} & 2 & -1 & 3 \\ \hlT{2} & 5 & 0 & 4 \\ \hlT{-1} & -1 & 3 & -2 \\ \hlT{3} & 6 & -2 & 11 \end{vmatrix}`,
              transitionLabel: 'Đề bài xuất phát: định thức cấp 4 (cấm dùng Sarrus!)',
              explanation: tex`Ở góc trái trên đã có sẵn phần tử lý tưởng $a_{11} = 1$. Ta sẽ giữ nguyên dòng 1 và dùng nó để khử cả 3 phần tử bên dưới ở cột 1 ($2,\; -1,\; 3$) về $0$.`,
              narrationText: 'Đây là định thức cấp 4 nên không được dùng Sarrus. May mắn ở góc trái trên có sẵn số 1 rất đẹp, ta chọn nó làm chốt để khử ba số bên dưới cột 1 là 2, âm 1 và 3 về 0.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-det-laplace-triangular-vandermonde',
                  role: 'primary',
                  whyUsed: 'Chiến lược tạo nhiều số 0 trên một cột trước khi khai triển Laplace.',
                  mappings: [
                    { symbolLatex: tex`a_{11}`, expressionLatex: tex`1`, note: 'Phần tử chốt ở dòng 1, cột 1' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Số 1 hoặc -1 nằm ở đầu dòng/cột.',
                whyThisStep: 'Khai triển Laplace ngay lúc chưa có số 0 sẽ phải tính tới 4 định thức cấp 3; tạo 3 số 0 trước thì chỉ phải tính ĐÚNG 1 định thức cấp 3!',
                pitfallToAvoid: 'Nhắc lại: Tuyệt đối không nối cột dùng Sarrus cho định thức cấp 4.'
              }
            },
            {
              stepIndex: 2,
              title: 'Khử phần tử đầu của Dòng 2 bằng phép d_2 <- d_2 - 2*d_1',
              actionTag: 'd_2 <- d_2 - 2*d_1',
              latex: tex`D = \begin{vmatrix} 1 & 2 & -1 & 3 \\ \hlR{0} & \hlR{1} & \hlR{2} & \hlR{-2} \\ -1 & -1 & 3 & -2 \\ 3 & 6 & -2 & 11 \end{vmatrix}`,
              transitionLabel: 'Lấy dòng 2 trừ 2 lần dòng 1 (định thức giữ nguyên giá trị)',
              explanation: tex`Tính từng ô của dòng 2 mới ($d_2 - 2d_1$): $2 - 2(1) = 0$; $5 - 2(2) = 1$; $0 - 2(-1) = +2$; và $4 - 2(3) = -2$. Vì hệ số của $d_2$ là $1$, giá trị định thức $D$ không đổi!`,
              narrationText: 'Thực hiện phép biến đổi lấy dòng 2 trừ đi 2 lần dòng 1: 2 trừ 2 bằng 0, 5 trừ 4 bằng 1, 0 trừ đi âm 2 thành cộng 2, và 4 trừ 6 bằng âm 2. Phép cộng bội dòng khác không làm thay đổi định thức.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-det-laplace-triangular-vandermonde',
                  role: 'primary',
                  whyUsed: 'Tính chất định thức: d_i <- d_i + alpha * d_j giữ nguyên giá trị det.',
                  mappings: [
                    { symbolLatex: tex`\alpha`, expressionLatex: tex`-2`, note: 'Hệ số nhân vào dòng chốt d_1' }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-mul',
                  role: 'prerequisite',
                  whyUsed: 'Tính 0 - 2*(-1) = +2.',
                  mappings: [
                    { symbolLatex: tex`-2\cdot(-1)`, expressionLatex: tex`+2`, note: 'Âm nhân âm ra cộng' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Đầu dòng 2 là số 2, đầu dòng 1 là số 1 => cần trừ 2 lần dòng 1.',
                whyThisStep: 'Tạo số 0 đầu tiên ở cột 1.',
                pitfallToAvoid: 'Cẩn thận ô thứ ba: 0 - 2*(-1) = +2 (dễ nhầm thành -2).'
              }
            },
            {
              stepIndex: 3,
              title: 'Khử tiếp phần tử đầu của Dòng 3 và Dòng 4 về 0',
              actionTag: 'd_3 + d_1 & d_4 - 3*d_1',
              latex: tex`D = \begin{vmatrix} 1 & 2 & -1 & 3 \\ 0 & 1 & 2 & -2 \\ \hlR{0} & \hlR{1} & \hlR{2} & \hlR{1} \\ \hlR{0} & \hlR{0} & \hlR{1} & \hlR{2} \end{vmatrix}`,
              transitionLabel: 'Thực hiện d_3 <- d_3 + d_1 và d_4 <- d_4 - 3*d_1',
              explanation: tex`Dòng 3 mới ($d_3 + d_1$): $(-1+1,\; -1+2,\; 3-1,\; -2+3) = (0,\; 1,\; 2,\; 1)$. Dòng 4 mới ($d_4 - 3d_1$): $(3-3,\; 6-6,\; -2-(-3),\; 11-9) = (0,\; 0,\; 1,\; 2)$. Cột 1 đã có tới 3 số $0$!`,
              narrationText: 'Tiếp tục dùng dòng 1 khử dòng 3 và dòng 4: lấy dòng 3 cộng dòng 1 được 0, 1, 2, 1; lấy dòng 4 trừ 3 lần dòng 1 được 0, 0, 1, 2. Lúc này cột 1 đã sạch bóng chỉ còn đúng một số 1 ở góc trên.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-det-laplace-triangular-vandermonde',
                  role: 'primary',
                  whyUsed: 'Áp dụng liên tiếp biến đổi sơ cấp loại 3 bảo toàn định thức.',
                  mappings: [
                    { symbolLatex: tex`d_3'`, expressionLatex: tex`d_3 + d_1 = (0, 1, 2, 1)`, note: 'Khử -1 bằng +1' },
                    { symbolLatex: tex`d_4'`, expressionLatex: tex`d_4 - 3d_1 = (0, 0, 1, 2)`, note: 'Khử 3 bằng -3' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Cả hai phép biến đổi đều lấy dòng 1 cố định làm gốc nên có thể thực hiện nối tiếp an toàn.',
                whyThisStep: 'Đưa toàn bộ cột 1 bên dưới chốt về 0 để sẵn sàng khai triển Laplace.',
                pitfallToAvoid: 'Ở dòng 4 ô thứ ba: -2 - 3*(-1) = -2 + 3 = +1.'
              }
            },
            {
              stepIndex: 4,
              title: 'Khai triển Laplace theo Cột 1 để hạ từ cấp 4 xuống cấp 3',
              actionTag: 'Khai triển Laplace cột 1',
              latex: tex`D = \hlA{1} \cdot \hlA{(-1)^{1+1}} \cdot \begin{vmatrix} \hlR{1} & \hlR{2} & \hlR{-2} \\ \hlR{1} & \hlR{2} & \hlR{1} \\ \hlR{0} & \hlR{1} & \hlR{2} \end{vmatrix} + \hlC{0 + 0 + 0}`,
              transitionLabel: 'Xóa dòng 1 và cột 1 đi qua phần tử khác 0 duy nhất a_11 = 1',
              explanation: tex`Khai triển Laplace theo cột 1: ba phần tử dưới đều bằng $0$ nên tích với phần bù đại số của chúng triệt tiêu hết! Chỉ còn $a_{11} (-1)^{1+1} M_{11} = +1 \cdot M_{11}$, với $M_{11}$ là định thức cấp 3 còn lại khi gạch bỏ dòng 1 và cột 1.`,
              narrationText: 'Khai triển Laplace theo cột 1: ba phần tử bằng 0 triệt tiêu hoàn toàn, chỉ còn phần tử 1 nhân với dấu âm 1 mũ 1 cộng 1 là dấu cộng, nhân với định thức con cấp 3 thu được khi gạch bỏ dòng 1 và cột 1.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-det-laplace-triangular-vandermonde',
                  role: 'primary',
                  whyUsed: 'Công thức khai triển Laplace theo cột j = 1: D = a_11 * (-1)^(1+1) * M_11.',
                  mappings: [
                    { symbolLatex: tex`a_{11}`, expressionLatex: tex`1`, note: 'Phần tử khác 0 duy nhất ở cột 1' },
                    { symbolLatex: tex`(-1)^{1+1}`, expressionLatex: tex`(-1)^2 = +1`, note: 'Ô chẵn mang dấu dương' },
                    { symbolLatex: tex`M_{11}`, expressionLatex: tex`\text{Định thức con cấp 3 góc phải dưới}`, note: 'Hạ bậc từ 4 xuống 3' }
                  ]
                },
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: 'Tính lũy thừa (-1)^2 = +1.',
                  mappings: [
                    { symbolLatex: tex`(-1)^{2}`, expressionLatex: tex`+1`, note: 'Mũ chẵn của -1 bằng 1' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Một cột có 3 số 0 và 1 số khác 0.',
                whyThisStep: 'Hạ bài toán định thức cấp 4 về định thức cấp 3 cực gọn.',
                pitfallToAvoid: 'Luôn viết rõ (-1)^{i+j} để tập phản xạ không bao giờ quên dấu bàn cờ (ví dụ nếu chốt ở ô (2,1) thì (-1)^{2+1} = -1!).'
              }
            },
            {
              stepIndex: 5,
              title: 'Khử tiếp cột 1 của định thức cấp 3 bằng phép d_2 <- d_2 - d_1',
              actionTag: 'd_2 <- d_2 - d_1',
              latex: tex`D = \begin{vmatrix} 1 & 2 & -2 \\ \hlR{0} & \hlR{0} & \hlR{3} \\ 0 & 1 & 2 \end{vmatrix}`,
              transitionLabel: 'Lấy dòng 2 trừ dòng 1 trong định thức cấp 3',
              explanation: tex`Trong định thức cấp 3 này, lấy dòng 2 trừ dòng 1: $(1-1,\; 2-2,\; 1-(-2)) = (0,\; 0,\; 3)$.`,
              narrationText: 'Trong định thức cấp 3 vừa thu được, ta lấy dòng 2 trừ dòng 1: 1 trừ 1 bằng 0, 2 trừ 2 bằng 0, và 1 trừ đi âm 2 bằng dương 3.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-det-laplace-triangular-vandermonde',
                  role: 'primary',
                  whyUsed: 'Biến đổi sơ cấp d_2 <- d_2 - d_1 bảo toàn định thức.',
                  mappings: [
                    { symbolLatex: tex`d_2 - d_1`, expressionLatex: tex`(0, 0, 3)`, note: 'Tạo thêm hai số 0 cùng lúc' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Dòng 1 bắt đầu bằng (1, 2, ...), dòng 2 cũng bắt đầu bằng (1, 2, ...).',
                whyThisStep: 'Trừ đi phát một sinh ra tới 2 số 0 ở dòng 2, nhanh hơn Sarrus rất nhiều!',
                pitfallToAvoid: 'Ô cuối cùng là 1 - (-2) = 1 + 2 = 3 (chứ không phải -1).'
              }
            },
            {
              stepIndex: 6,
              title: 'Đổi chỗ Dòng 2 và Dòng 3 để tạo ma trận tam giác trên (NHỚ ĐỔI DẤU!)',
              actionTag: 'Đổi 2 dòng => Đổi dấu',
              latex: tex`D = \hlM{-} \begin{vmatrix} 1 & 2 & -2 \\ \hlM{0} & \hlM{1} & \hlM{2} \\ \hlM{0} & \hlM{0} & \hlM{3} \end{vmatrix}`,
              transitionLabel: 'Hoán vị d_2 <-> d_3 làm định thức ĐỔI DẤU (xuất hiện dấu - đằng trước!)',
              explanation: tex`Đổi chỗ dòng 2 $(0, 0, 3)$ và dòng 3 $(0, 1, 2)$ để ma trận về đúng chuẩn **tam giác trên**. Theo quy tắc sống còn: **đổi chỗ hai dòng thì định thức phải đổi dấu**, nên ta đặt dấu $-$ ra phía trước!`,
              narrationText: 'Quan sát thấy chỉ cần hoán vị dòng 2 và dòng 3 cho nhau là định thức sẽ biến thành dạng tam giác trên hoàn hảo. Lưu ý quy tắc sống còn: khi đổi chỗ hai dòng cho nhau, định thức bắt buộc đổi dấu nên xuất hiện dấu trừ ở đằng trước.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-det-laplace-triangular-vandermonde',
                  role: 'primary',
                  whyUsed: 'Tính chất phản đối xứng của định thức: đổi chỗ 2 dòng làm định thức đổi dấu.',
                  mappings: [
                    { symbolLatex: tex`d_2 \leftrightarrow d_3`, expressionLatex: tex`\det' = -\det`, note: 'Xuất hiện dấu trừ phía trước' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Dòng 2 có hai số 0 ở đầu, dòng 3 có một số 0 ở đầu (bị ngược thứ tự bậc thang).',
                whyThisStep: 'Xếp lại đúng dạng tam giác trên để nhân đường chéo trong 1 giây.',
                pitfallToAvoid: 'Đây chính là cái bẫy làm rụng điểm nhiều nhất: đổi chỗ 2 dòng mà QUÊN ghi dấu trừ (-) ở ngoài!'
              }
            },
            {
              stepIndex: 7,
              title: 'Kiểm tra dạng tam giác trên và xác định đường chéo chính',
              actionTag: 'Nhận diện tam giác trên',
              latex: tex`D = - \begin{vmatrix} \hlA{1} & 2 & -2 \\ 0 & \hlA{1} & 2 \\ 0 & 0 & \hlA{3} \end{vmatrix}`,
              transitionLabel: 'Mọi phần tử nằm dưới đường chéo chính đều đã bằng 0',
              explanation: tex`Tất cả các ô nằm bên dưới đường chéo chính đều bằng $0$. Định thức của ma trận tam giác trên bằng tích các phần tử nằm trên đường chéo chính $(1,\; 1,\; 3)$.`,
              narrationText: 'Bây giờ mọi phần tử nằm phía dưới đường chéo chính đều đã bằng 0. Định thức của ma trận tam giác trên bằng tích các phần tử nằm trên đường chéo chính là 1, 1 và 3.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-det-laplace-triangular-vandermonde',
                  role: 'primary',
                  whyUsed: 'Công thức định thức ma trận tam giác: det = a_11 * a_22 * a_33.',
                  mappings: [
                    { symbolLatex: tex`(a_{11}, a_{22}, a_{33})`, expressionLatex: tex`(1,\; 1,\; 3)`, note: 'Ba phần tử đường chéo chính' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Tam giác số 0 ở góc trái dưới.',
                whyThisStep: 'Áp dụng công thức tích đường chéo không cần khai triển thêm.',
                pitfallToAvoid: 'Vẫn phải giữ nguyên dấu trừ (-) phía trước định thức!'
              }
            },
            {
              stepIndex: 8,
              title: 'Nhân đường chéo chính kèm dấu trừ phía trước ra đáp số',
              actionTag: 'Kết luận',
              latex: tex`D = -(\hlA{1} \cdot \hlA{1} \cdot \hlA{3}) = \hlR{-3}`,
              transitionLabel: 'Nhân ba phần tử chéo chính',
              explanation: tex`Ta tính được $D = -(1 \cdot 1 \cdot 3) = -3$. Toàn bộ định thức cấp 4 được giải gọn không một phép tính nháp phức tạp!`,
              narrationText: 'Nhân ba phần tử trên đường chéo chính 1 nhân 1 nhân 3 bằng 3, kết hợp dấu trừ phía trước ta thu được kết quả định thức cấp 4 bằng âm 3.',
              durationMs: 3600,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-det-laplace-triangular-vandermonde',
                  role: 'primary',
                  whyUsed: 'Kết quả tích đường chéo chính nhân dấu hoán vị.',
                  mappings: [
                    { symbolLatex: tex`D`, expressionLatex: tex`-3`, note: 'Kết quả cuối cùng' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Tích các số nguyên đơn giản kèm dấu bên ngoài.',
                whyThisStep: 'Hoàn tất bài toán.',
                pitfallToAvoid: 'Rà soát lại từ đầu xem mình đã đổi chỗ dòng bao nhiêu lần: lẻ lần là dấu (-), chẵn lần là dấu (+).'
              }
            }
          ]
        },
        {
          id: 'tcc1-ch2-ex-vandermonde-4x4',
          difficulty: 'trung-binh',
          title: 'Nhận diện và tính nhanh định thức cấp 4 dạng Vandermonde',
          problemStatement: tex`Tính nhanh giá trị của định thức cấp 4 sau bằng cách nhận diện cấu trúc đặc biệt:
$$V = \begin{vmatrix} 1 & 2 & 4 & 8 \\ 1 & -1 & 1 & -1 \\ 1 & 3 & 9 & 27 \\ 1 & 5 & 25 & 125 \end{vmatrix}$$`,
          problemLatex: tex`V = \begin{vmatrix} 1 & 2 & 4 & 8 \\ 1 & -1 & 1 & -1 \\ 1 & 3 & 9 & 27 \\ 1 & 5 & 25 & 125 \end{vmatrix}`,
          goalSummary: 'Nhận ra mỗi dòng có dạng lũy thừa (1, x_i, x_i^2, x_i^3), dùng tính bất biến qua chuyển vị để áp dụng thẳng công thức tích 6 cặp hiệu Vandermonde.',
          finalAnswerLatex: tex`V = -432`,
          steps: [
            {
              stepIndex: 1,
              title: 'Quan sát quy luật lũy thừa tăng dần trên từng dòng',
              actionTag: 'Nhận diện quy luật',
              latex: tex`V = \begin{vmatrix} 1 & \hlT{2} & \hlT{2^2} & \hlT{2^3} \\ 1 & \hlT{-1} & \hlT{(-1)^2} & \hlT{(-1)^3} \\ 1 & \hlT{3} & \hlT{3^2} & \hlT{3^3} \\ 1 & \hlT{5} & \hlT{5^2} & \hlT{5^3} \end{vmatrix}`,
              transitionLabel: 'Đề bài xuất phát: cột 1 toàn số 1, cột 3 là bình phương cột 2, cột 4 là lập phương cột 2',
              explanation: tex`Đừng vội khử dòng với những số lớn như $27, 125$! Hãy nhìn ngang từng dòng: $4 = 2^2, 8 = 2^3$; $9 = 3^2, 27 = 3^3$; $25 = 5^2, 125 = 5^3$. Mỗi dòng $i$ đều có dạng $(1,\; x_i,\; x_i^2,\; x_i^3)$!`,
              narrationText: 'Quan sát quy luật rất đặc biệt trên từng dòng: cột 1 toàn số 1, cột 3 là bình phương của cột 2, và cột 4 là lập phương của cột 2. Đây chính là dấu hiệu kinh điển của định thức Vandermonde.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-det-laplace-triangular-vandermonde',
                  role: 'primary',
                  whyUsed: 'Nhận diện cấu trúc lũy thừa 1, x, x^2, x^3 của định thức Vandermonde.',
                  mappings: [
                    { symbolLatex: tex`(1, x_i, x_i^2, x_i^3)`, expressionLatex: tex`\text{Dòng thứ } i`, note: 'Cấp số nhân bắt đầu từ 1' }
                  ]
                },
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: 'Viết 4, 8; 1, -1; 9, 27; 25, 125 dưới dạng bình phương và lập phương.',
                  mappings: [
                    { symbolLatex: tex`5^2, 5^3`, expressionLatex: tex`25,\; 125`, note: 'Lũy thừa cơ số 5' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Một dòng/cột toàn số 1 đi kèm các bình phương (4, 9, 25) và lập phương (8, 27, 125).',
                whyThisStep: 'Phát hiện Vandermonde giúp giải bài toán trong 30 giây thay vì 10 phút biến đổi sơ cấp dễ sai số lớn.',
                pitfallToAvoid: 'Phải kiểm tra ĐỦ cả 4 dòng đều tuân theo đúng cơ số ở cột 2 (đặc biệt dòng 2: (-1)^2 = 1 và (-1)^3 = -1 đúng 100%).'
              }
            },
            {
              stepIndex: 2,
              title: 'Trích xuất đúng thứ tự bộ 4 cơ số (x_1, x_2, x_3, x_4)',
              actionTag: 'Xác định x_1..x_4',
              latex: tex`\hlR{x_1 = 2}, \quad \hlR{x_2 = -1}, \quad \hlR{x_3 = 3}, \quad \hlR{x_4 = 5}`,
              transitionLabel: 'Đọc cơ số ở Cột 2 theo đúng thứ tự từ Dòng 1 xuống Dòng 4',
              explanation: tex`Thứ tự chỉ số $1, 2, 3, 4$ quyết định dấu của định thức Vandermonde nên phải giữ đúng thứ tự từ trên xuống dưới: $x_1 = 2$, $x_2 = -1$, $x_3 = 3$, $x_4 = 5$.`,
              narrationText: 'Đọc bộ bốn cơ số ở cột 2 theo đúng thứ tự từ dòng 1 xuống dòng 4: x 1 bằng 2, x 2 bằng âm 1, x 3 bằng 3 và x 4 bằng 5.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-det-laplace-triangular-vandermonde',
                  role: 'primary',
                  whyUsed: 'Xác định các nút nội suy x_1, x_2, x_3, x_4.',
                  mappings: [
                    { symbolLatex: tex`(x_1, x_2, x_3, x_4)`, expressionLatex: tex`(2, -1, 3, 5)`, note: 'Giữ nguyên thứ tự xuất hiện' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Các phần tử bậc 1 nằm ở cột thứ hai.',
                whyThisStep: 'Chuẩn bị dữ liệu đầu vào cho tích các hiệu (x_j - x_i).',
                pitfallToAvoid: 'TUYỆT ĐỐI KHÔNG tự ý sắp xếp lại bộ số theo thứ tự tăng dần (-1, 2, 3, 5) vì đổi thứ tự là đổi chỗ dòng làm sai dấu định thức!'
              }
            },
            {
              stepIndex: 3,
              title: 'Sử dụng tính chất chuyển vị det(A^T) = det(A) để quy về dạng chuẩn',
              actionTag: 'Chuyển vị bảo toàn det',
              latex: tex`V = \det(A) = \det(A^T) = \begin{vmatrix} 1 & 1 & 1 & 1 \\ \hlA{2} & \hlA{-1} & \hlA{3} & \hlA{5} \\ 2^2 & (-1)^2 & 3^2 & 5^2 \\ 2^3 & (-1)^3 & 3^3 & 5^3 \end{vmatrix}`,
              transitionLabel: 'Định thức không đổi khi lấy chuyển vị dòng <-> cột',
              explanation: tex`Dù đề bài viết lũy thừa theo chiều ngang (dòng) hay chiều dọc (cột), nhờ $\det(A) = \det(A^T)$ nên giá trị định thức hoàn toàn bằng định thức Vandermonde chuẩn theo cột!`,
              narrationText: 'Vì định thức của một ma trận bằng định thức của ma trận chuyển vị của nó, nên lũy thừa viết theo dòng hay theo cột đều có cùng một công thức Vandermonde.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-det-2x2-3x3-sarrus',
                  role: 'related',
                  whyUsed: 'Tính chất det(A^T) = det(A).',
                  mappings: [
                    { symbolLatex: tex`\det(A^T)`, expressionLatex: tex`\det(A) = V`, note: 'Bảo toàn giá trị và dấu' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Nhiều giáo trình viết dòng 1 toàn số 1, nhiều đề thi lại cho cột 1 toàn số 1.',
                whyThisStep: 'Giải tỏa thắc mắc "cột 1 toàn 1 có giống dòng 1 toàn 1 không?" — Câu trả lời là giống 100%!',
                pitfallToAvoid: 'Cột 1 (hoặc Dòng 1) phải là bậc 0 (toàn số 1); nếu lũy thừa xếp ngược từ x^3 về 1 thì phải đảo cột và tính dấu hoán vị.'
              }
            },
            {
              stepIndex: 4,
              title: 'Viết công thức tích đủ 6 cặp hiệu (x_j - x_i) với 1 <= i < j <= 4',
              actionTag: 'Lập 6 cặp hiệu',
              latex: tex`V = \hlA{(x_2 - x_1)(x_3 - x_1)(x_4 - x_1)} \cdot \hlA{(x_3 - x_2)(x_4 - x_2)} \cdot \hlA{(x_4 - x_3)}`,
              transitionLabel: 'Luôn lấy chỉ số SAU trừ chỉ số TRƯỚC (j > i)',
              explanation: tex`Với $n = 4$, có $C_4^2 = 6$ cặp hiệu. Cách liệt kê không bao giờ sót: lấy các số sau trừ $x_1$ (3 cặp), rồi lấy các số sau trừ $x_2$ (2 cặp), cuối cùng lấy $x_4 - x_3$ (1 cặp).`,
              narrationText: 'Áp dụng công thức Vandermonde cấp 4 gồm tích của 6 cặp hiệu, luôn lấy chỉ số lớn trừ đi chỉ số bé: nhóm trừ x 1 có 3 cặp, nhóm trừ x 2 có 2 cặp, và cuối cùng là x 4 trừ x 3.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-det-laplace-triangular-vandermonde',
                  role: 'primary',
                  whyUsed: 'Công thức Vandermonde V_4 = prod_{1 <= i < j <= 4} (x_j - x_i).',
                  mappings: [
                    { symbolLatex: tex`x_j - x_i`, expressionLatex: tex`j > i`, note: 'Chỉ số sau trừ chỉ số trước' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Số lượng nhân tử phải đúng bằng n(n-1)/2 = 4*3/2 = 6 ngoặc.',
                whyThisStep: 'Liệt kê có hệ thống theo từng nhóm i = 1, i = 2, i = 3 để không lặp, không sót.',
                pitfallToAvoid: 'BẮT BUỘC là (x_j - x_i) với j > i (số đứng sau trừ số đứng trước)! Nếu viết ngược (x_i - x_j) có thể làm đảo dấu kết quả!'
              }
            },
            {
              stepIndex: 5,
              title: 'Thay số và tính giá trị của từng ngoặc hiệu',
              actionTag: 'Thay số vào 6 hiệu',
              latex: tex`\begin{aligned}
V &= (-1 - 2)(3 - 2)(5 - 2)\big(3 - (-1)\big)\big(5 - (-1)\big)(5 - 3) \\
&= \hlR{(-3)} \cdot \hlR{1} \cdot \hlR{3} \cdot \hlR{4} \cdot \hlR{6} \cdot \hlR{2}
\end{aligned}`,
              transitionLabel: 'Thay x_1 = 2, x_2 = -1, x_3 = 3, x_4 = 5',
              explanation: tex`Tính cẩn thận từng hiệu (chú ý khi trừ $x_2 = -1$ thành $+1$): $-1 - 2 = -3$; $3 - 2 = 1$; $5 - 2 = 3$; $3 - (-1) = 4$; $5 - (-1) = 6$; $5 - 3 = 2$.`,
              narrationText: 'Thay các giá trị vào từng ngoặc, chú ý khi trừ đi âm 1 thì đổi thành cộng 1. Sáu thừa số thu được lần lượt là âm 3, 1, 3, 4, 6 và 2.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Trừ một số âm: 3 - (-1) = 4 và 5 - (-1) = 6.',
                  mappings: [
                    { symbolLatex: tex`a - (-1)`, expressionLatex: tex`a + 1`, note: 'Phá ngoặc hai dấu trừ thành cộng' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Phép trừ số âm x_2 = -1.',
                whyThisStep: 'Đưa toàn bộ định thức cấp 4 khổng lồ về tích của 6 số nguyên nhỏ.',
                pitfallToAvoid: 'Cẩn thận 3 - (-1) = 4 chứ không phải 2!'
              }
            },
            {
              stepIndex: 6,
              title: 'Nhân 6 thừa số để ra đáp số cuối cùng',
              actionTag: 'Kết luận',
              latex: tex`V = (\hlT{-3 \cdot 1 \cdot 3}) \cdot (\hlT{4 \cdot 6 \cdot 2}) = (-9) \cdot 48 = \hlR{-432}`,
              transitionLabel: 'Nhân gom hai cụm (-9) * 48',
              explanation: tex`Nhóm 3 số đầu $(-3)\cdot 1 \cdot 3 = -9$, nhóm 3 số sau $4 \cdot 6 \cdot 2 = 48$. Nhân lại $(-9) \cdot 48 = -432$.`,
              narrationText: 'Nhân ba thừa số đầu được âm 9, nhân ba thừa số sau được 48. Lấy âm 9 nhân 48 ta thu được kết quả cuối cùng của định thức là âm 432.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-mul',
                  role: 'prerequisite',
                  whyUsed: 'Nhân số âm với số dương: (-9) * 48 = -432.',
                  mappings: [
                    { symbolLatex: tex`(-9)\cdot 48`, expressionLatex: tex`-432`, note: 'Có duy nhất 1 thừa số âm nên tích âm' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Chỉ có 1 thừa số âm (-3) trong 6 thừa số nên đáp án chắc chắn mang dấu âm.',
                whyThisStep: 'Hoàn tất phép nhân số học.',
                pitfallToAvoid: 'Nhẩm 9 * 48 = 9*(50 - 2) = 450 - 18 = 432 cực chuẩn không lo nhầm!'
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc1-ch2-q1-cofactor-sign',
          question: tex`Trong ma trận vuông $A$ cấp $4$, phần bù đại số $A_{23}$ liên hệ với định thức con $M_{23}$ (xóa dòng 2, cột 3) theo công thức nào?`,
          options: [
            tex`A_{23} = M_{23}`,
            tex`A_{23} = -M_{23}`,
            tex`A_{23} = a_{23} M_{23}`,
            tex`A_{23} = -a_{23} M_{23}`
          ],
          correctIndex: 1,
          explanation: tex`Theo định nghĩa phần bù đại số: $A_{ij} = (-1)^{i+j} M_{ij}$ (không nhân $a_{ij}$ vào trong $A_{ij}$!). Với $i = 2, j = 3$ ta có $i + j = 5$ là số lẻ nên $(-1)^5 = -1 \implies A_{23} = -M_{23}$.`
        },
        {
          id: 'tcc1-ch2-q2-row-op-det',
          question: tex`Cho định thức $D = \det(A) = 10$. Nếu ta thực hiện phép biến đổi dòng $d_2 \leftarrow 2d_2 - 5d_1$ rồi sau đó đổi chỗ dòng 1 và dòng 3 ($d_1 \leftrightarrow d_3$) thì định thức của ma trận mới bằng bao nhiêu?`,
          options: [
            tex`10`,
            tex`-10`,
            tex`-20`,
            tex`20`
          ],
          correctIndex: 2,
          explanation: tex`Phép $d_2 \leftarrow 2d_2 - 5d_1$ thực chất là nhân dòng 2 với $2$ (định thức nhân $2$ thành $20$) rồi cộng $-5d_1$ vào (định thức giữ nguyên $20$). Sau đó hoán vị $d_1 \leftrightarrow d_3$ làm định thức đổi dấu thành $-20$!`
        }
      ]
    },

    // =========================================================================
    // 4. MA TRẬN NGHỊCH ĐẢO A^(-1): MA TRẬN PHỤ HỢP & KHỬ GAUSS-JORDAN
    // =========================================================================
    {
      id: 'tcc1-ch2-matrix-inverse',
      kind: 'main',
      courseId: 'tcc1',
      chapterId: 'tcc1-ch2-matrices-determinants',
      order: 4,
      title: 'Ma trận Nghịch đảo: Ma trận Phụ hợp adj(A) & Khử Gauss-Jordan',
      shortTitle: 'Ma trận nghịch đảo A^(-1)',
      level: 'trung-binh',
      universityTopic: 'Đại số tuyến tính — Ma trận Khả nghịch',
      formulaLatex: tex`A^{-1} = \frac{1}{\det A}\operatorname{adj}(A) = \frac{1}{\det A}(A_{ij})^T, \qquad [A \mid I_n] \xrightarrow{\text{BĐSC dòng}} [I_n \mid A^{-1}]`,
      conditionsLatex: tex`A \in M_n(\mathbb{R}) \text{ khả nghịch} \iff \det A \neq 0 \;\; (\text{khi đó } A A^{-1} = A^{-1} A = I_n)`,
      plainLanguage: tex`Trong phép nhân ma trận không có "phép chia ma trận", thay vào đó ta nhân với **ma trận nghịch đảo $A^{-1}$** (giống như chia cho $5$ là nhân với $5^{-1} = \frac{1}{5}$). Có hai cách tìm $A^{-1}$: (1) **Công thức phụ hợp**: tính $\det A$ và các phần bù đại số $A_{ij}$, nhớ **XOAY CHUYỂN VỊ** thành $\operatorname{adj}(A)$ rồi chia cho $\det A$; (2) **Phương pháp khử Gauss-Jordan**: ghép $[A \mid I_n]$ rồi dùng các phép biến đổi sơ cấp **DÒNG** gọt nửa bên trái thành ma trận đơn vị $I_n$, tự khắc nửa bên phải sẽ hóa thành $A^{-1}$!`,
      miniExampleLatex: tex`\begin{pmatrix} 3 & 5 \\ 1 & 2 \end{pmatrix}^{-1} = \frac{1}{3\cdot 2 - 5\cdot 1}\begin{pmatrix} 2 & -5 \\ -1 & 3 \end{pmatrix} = \begin{pmatrix} 2 & -5 \\ -1 & 3 \end{pmatrix}`,
      miniExampleNote: tex`Mẹo cấp 2 thần tốc: chia cho $(ad - bc)$, bên trong **đổi chỗ** hai số chéo chính $(3 \leftrightarrow 2)$ và **đổi dấu** hai số chéo phụ $(5 \to -5,\; 1 \to -1)$.`,
      variants: [
        {
          title: 'Công thức nhẩm nhanh nghịch đảo ma trận cấp 2',
          latex: tex`A = \begin{pmatrix} a & b \\ c & d \end{pmatrix},\;\; ad - bc \neq 0 \implies A^{-1} = \frac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}`,
          note: tex`Bắt buộc thuộc lòng công thức này để tiết kiệm 3 phút mỗi lần gặp ma trận cấp 2 trong phòng thi!`
        },
        {
          title: 'Tính chất nghịch đảo của Tích, Chuyển vị và Định thức',
          latex: tex`(AB)^{-1} = B^{-1}A^{-1}, \quad (A^T)^{-1} = (A^{-1})^T, \quad \det(A^{-1}) = \frac{1}{\det A}, \quad (kA)^{-1} = \frac{1}{k}A^{-1}`,
          note: tex`Chú ý $(kA)^{-1} = \frac{1}{k}A^{-1}$ không có mũ $n$ ở $k$, nhưng nếu lấy định thức $\det((kA)^{-1}) = \frac{1}{k^n \det A}$ thì có mũ $n$!`
        },
        {
          title: 'Ba dạng phương trình ma trận kinh điển (Phân biệt Nhân Trái vs Nhân Phải!)',
          latex: tex`AX = B \implies X = A^{-1}B; \qquad XA = B \implies X = B A^{-1}; \qquad AXB = C \implies X = A^{-1} C B^{-1}`,
          note: tex`Vì phép nhân ma trận KHÔNG giao hoán ($A^{-1}B \neq BA^{-1}$), $A$ đang đứng ở bên nào của $X$ thì phải nhân $A^{-1}$ áp sát vào đúng bên đó để khử thành $I$!`
        }
      ],
      patternRecognition: [
        tex`Đề bài yêu cầu tìm ma trận nghịch đảo $A^{-1}$ của ma trận cấp 3 hoặc cấp 4 (hoặc tìm một phần tử cụ thể ở dòng $i$, cột $j$ của $A^{-1}$).`,
        tex`Đề bài cho phương trình ma trận dạng $AX = B$, $XA = B$, $AXB = C$ hoặc $AX + 2X = B \iff (A + 2I)X = B$.`,
        tex`Đề bài có tham số $m$ hỏi tìm $A^{-1}$ khi $m = m_0$.`
      ],
      patternKeywords: [
        'ma tran nghich dao', 'A^-1', 'ma tran phu hop', 'adj(A)', 'khu Gauss-Jordan', '[A | I]', 'phuong trinh ma tran AX = B', 'XA = B'
      ],
      examTips: [
        tex`Mẹo trắc nghiệm siêu đỉnh: Nếu đề cho ma trận cấp 3 hoặc cấp 4 mà CHỈ HỎI một phần tử duy nhất "Tìm phần tử nằm ở dòng $2$, cột $3$ của $A^{-1}$", ĐỪNG tìm cả ma trận $A^{-1}$! Vì $\operatorname{adj}(A)$ có lấy chuyển vị nên phần tử $(2, 3)$ của $A^{-1}$ chính là $\frac{A_{32}}{\det A}$ (chỉ số bị đảo thành $A_{32} = (-1)^{3+2} M_{32}$)!`,
        tex`Sau khi tìm xong $A^{-1}$, chỉ cần bỏ 10 giây lấy Dòng 1 của $A$ nhân thử với 3 cột của $A^{-1}$: nếu ra đúng $(1, 0, 0)$ thì 99% bạn đã làm đúng hoàn toàn!`
      ],
      classicMistakes: [
        tex`Khi tính $A^{-1}$ bằng phần bù đại số $A_{ij}$, tính xong bảng $(A_{ij})$ quên **LẤY CHUYỂN VỊ** sang $\operatorname{adj}(A) = (A_{ij})^T$!`,
        tex`Trong phương pháp Gauss-Jordan $[A \mid I] \to [I \mid A^{-1}]$, tuyệt đối CHỈ ĐƯỢC DÙNG biến đổi sơ cấp **DÒNG** (nếu lỡ tay trộn thêm 1 phép đổi cột là kết quả sai hoàn toàn!).`,
        tex`Giải phương trình $XA = B$ nhưng theo quán tính viết $X = A^{-1}B$ thay vì đúng phải là $X = B A^{-1}$!`
      ],
      prerequisiteIds: [
        'tcc1-ch2-matrix-ops-transpose-trace',
        'tcc1-ch2-det-2x2-3x3-sarrus',
        'tcc1-ch2-det-laplace-triangular-vandermonde',
        'pre-arith-frac-muldiv'
      ],
      relatedFormulaIds: [
        'tcc1-ch2-matrix-rank',
        'tcc1-ch3-cramer-rule'
      ],
      workedExamples: [
        {
          id: 'tcc1-ch2-ex-inverse-gauss-jordan-3x3',
          difficulty: 'trung-binh',
          title: 'Tìm ma trận nghịch đảo cấp 3 bằng thuật toán khử Gauss-Jordan [A | I_3]',
          problemStatement: tex`Sử dụng phương pháp khử Gauss-Jordan (biến đổi sơ cấp trên dòng), hãy tìm ma trận nghịch đảo $A^{-1}$ của ma trận:
$$A = \begin{pmatrix} 1 & 2 & 1 \\ 2 & 5 & 2 \\ 1 & 3 & 2 \end{pmatrix}$$`,
          problemLatex: tex`A = \begin{pmatrix} 1 & 2 & 1 \\ 2 & 5 & 2 \\ 1 & 3 & 2 \end{pmatrix}, \quad \text{tìm } A^{-1}`,
          goalSummary: 'Ghép [A | I_3], dùng biến đổi sơ cấp dòng khử xuôi từ trên xuống tạo tam giác trên có đường chéo toàn 1, sau đó khử ngược từ dưới lên để biến vế trái thành I_3, thu được vế phải là A^(-1).',
          finalAnswerLatex: tex`A^{-1} = \begin{pmatrix} 4 & -1 & -1 \\ -2 & 1 & 0 \\ 1 & -1 & 1 \end{pmatrix}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Thiết lập ma trận ghép khối mở rộng [A | I_3]',
              actionTag: 'Lập [A | I_3]',
              latex: tex`[A \mid I_3] = \left[\begin{array}{ccc|ccc}
\hlA{1} & 2 & 1 & \hlR{1} & \hlR{0} & \hlR{0} \\
\hlT{2} & 5 & 2 & \hlR{0} & \hlR{1} & \hlR{0} \\
\hlT{1} & 3 & 2 & \hlR{0} & \hlR{0} & \hlR{1}
\end{array}\right]`,
              transitionLabel: 'Đề bài xuất phát: đặt ma trận đơn vị I_3 sát bên phải A',
              explanation: tex`Ta lập bảng $3 \times 6$ ngăn cách bởi vạch đứng: nửa trái là $A$, nửa phải là $I_3$. Mọi phép biến đổi dòng thực hiện trên nửa trái đều phải áp dụng ĐỒNG THỜI lên toàn bộ dòng dài $6$ cột!`,
              narrationText: 'Bước đầu tiên, ta lập ma trận ghép khối gồm ma trận A ở bên trái và ma trận đơn vị cấp 3 ở bên phải. Lưu ý mọi phép biến đổi dòng sắp tới phải thực hiện xuyên suốt cả 6 phần tử trên dòng đó.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-matrix-inverse',
                  role: 'primary',
                  whyUsed: 'Sơ đồ Gauss-Jordan [A | I_3] -> [I_3 | A^(-1)].',
                  mappings: [
                    { symbolLatex: tex`A`, expressionLatex: tex`\text{Khối } 3\times 3 \text{ bên trái}`, note: 'Mục tiêu đưa về I_3' },
                    { symbolLatex: tex`I_3`, expressionLatex: tex`\text{Khối } 3\times 3 \text{ bên phải}`, note: 'Sẽ biến thành A^(-1)' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Ô chốt đầu tiên a_11 = 1 đã bằng 1 sẵn rất thuận lợi.',
                whyThisStep: 'Ma trận I_3 bên phải đóng vai trò "máy ghi nhật ký" lưu lại tổng hợp tất cả các phép biến đổi dòng đã tác động lên A.',
                pitfallToAvoid: 'Nhớ quy tắc sắt đá: CHỈ biến đổi DÒNG, cấm tuyệt đối biến đổi cột!'
              }
            },
            {
              stepIndex: 2,
              title: 'Dùng chốt dòng 1 khử ô (2, 1) bằng phép d_2 <- d_2 - 2*d_1',
              actionTag: 'd_2 <- d_2 - 2*d_1',
              latex: tex`\xrightarrow{d_2 \leftarrow d_2 - 2d_1} \left[\begin{array}{ccc|ccc}
1 & 2 & 1 & 1 & 0 & 0 \\
\hlR{0} & \hlR{1} & \hlR{0} & \hlR{-2} & \hlR{1} & \hlR{0} \\
1 & 3 & 2 & 0 & 0 & 1
\end{array}\right]`,
              transitionLabel: 'Trừ 2 lần dòng 1 vào dòng 2 trên cả 6 cột',
              explanation: tex`Tính dòng 2 mới trên cả 6 ô: bên trái $(2-2,\; 5-4,\; 2-2) = (0,\; 1,\; 0)$; bên phải $(0-2,\; 1-0,\; 0-0) = (-2,\; 1,\; 0)$.`,
              narrationText: 'Lấy dòng 2 trừ đi 2 lần dòng 1 xuyên suốt cả 6 cột: nửa bên trái thành 0, 1, 0; nửa bên phải thành âm 2, 1, 0.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-matrix-inverse',
                  role: 'primary',
                  whyUsed: 'Biến đổi sơ cấp dòng khử phần tử dưới chốt cột 1.',
                  mappings: [
                    { symbolLatex: tex`d_2'`, expressionLatex: tex`(0, 1, 0 \mid -2, 1, 0)`, note: 'Áp dụng cho cả vế phải' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Số 2 ở đầu dòng 2 dưới số 1 đầu dòng 1.',
                whyThisStep: 'Tạo số 0 ở vị trí (2, 1) giống cột 1 của I_3.',
                pitfallToAvoid: 'Đừng quên trừ bên vế phải: 0 - 2*(1) = -2!'
              }
            },
            {
              stepIndex: 3,
              title: 'Dùng chốt dòng 1 khử tiếp ô (3, 1) bằng phép d_3 <- d_3 - d_1',
              actionTag: 'd_3 <- d_3 - d_1',
              latex: tex`\xrightarrow{d_3 \leftarrow d_3 - d_1} \left[\begin{array}{ccc|ccc}
1 & 2 & 1 & 1 & 0 & 0 \\
0 & \hlA{1} & 0 & -2 & 1 & 0 \\
\hlR{0} & \hlR{1} & \hlR{1} & \hlR{-1} & \hlR{0} & \hlR{1}
\end{array}\right]`,
              transitionLabel: 'Lấy dòng 3 trừ dòng 1 trên cả 6 cột (hoàn tất cột 1 của I_3)',
              explanation: tex`Dòng 3 mới ($d_3 - d_1$): bên trái $(1-1,\; 3-2,\; 2-1) = (0,\; 1,\; 1)$; bên phải $(0-1,\; 0-0,\; 1-0) = (-1,\; 0,\; 1)$. Cột 1 bên trái đã chuẩn $(1, 0, 0)^T$!`,
              narrationText: 'Tiếp tục lấy dòng 3 trừ đi dòng 1 trên cả 6 cột: nửa bên trái thành 0, 1, 1; nửa bên phải thành âm 1, 0, 1. Vậy là cột 1 bên trái đã trở thành 1, 0, 0 đúng chuẩn.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-matrix-inverse',
                  role: 'primary',
                  whyUsed: 'Hoàn thành khử các phần tử dưới chốt cột 1.',
                  mappings: [
                    { symbolLatex: tex`d_3'`, expressionLatex: tex`(0, 1, 1 \mid -1, 0, 1)`, note: 'Cột 1 vế trái đạt (1, 0, 0)^T' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Chốt thứ hai ở vị trí (2, 2) đang bằng 1 sẵn!',
                whyThisStep: 'Làm sạch từng cột từ trái sang phải theo trật tự để không làm hỏng các số 0 đã tạo được.',
                pitfallToAvoid: 'Bên phải ô đầu tiên của dòng 3 là 0 - 1 = -1.'
              }
            },
            {
              stepIndex: 4,
              title: 'Dùng chốt dòng 2 khử ô (3, 2) bằng phép d_3 <- d_3 - d_2',
              actionTag: 'd_3 <- d_3 - d_2',
              latex: tex`\xrightarrow{d_3 \leftarrow d_3 - d_2} \left[\begin{array}{ccc|ccc}
1 & 2 & \hlT{1} & 1 & 0 & 0 \\
0 & 1 & 0 & -2 & 1 & 0 \\
0 & \hlR{0} & \hlA{1} & \hlR{1} & \hlR{-1} & \hlR{1}
\end{array}\right]`,
              transitionLabel: 'Pha khử xuôi hoàn tất: vế trái thành tam giác trên có đường chéo (1, 1, 1)',
              explanation: tex`Lấy dòng 3 trừ dòng 2: bên trái $(0,\; 1-1,\; 1-0) = (0,\; 0,\; 1)$; bên phải $(-1 - (-2),\; 0 - 1,\; 1 - 0) = (1,\; -1,\; 1)$. Đường chéo chính toàn số $1 \neq 0$ khẳng định chắc chắn $A$ khả nghịch!`,
              narrationText: 'Chuyển sang chốt ở dòng 2 cột 2, ta lấy dòng 3 trừ dòng 2: bên trái thành 0, 0, 1; bên phải chú ý âm 1 trừ đi âm 2 bằng dương 1, tiếp theo là âm 1 và 1. Pha khử xuôi đã hoàn tất.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-matrix-inverse',
                  role: 'primary',
                  whyUsed: 'Đưa nửa trái về tam giác trên có đường chéo chính toàn số 1.',
                  mappings: [
                    { symbolLatex: tex`d_3''`, expressionLatex: tex`(0, 0, 1 \mid 1, -1, 1)`, note: 'Dòng 3 đã đạt dòng cuối của I_3' }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Tính -1 - (-2) = -1 + 2 = +1.',
                  mappings: [
                    { symbolLatex: tex`-1 - (-2)`, expressionLatex: tex`+1`, note: 'Trừ số âm thành cộng' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Nửa trái đã là tam giác trên với 3 chốt đều bằng 1.',
                whyThisStep: 'Kết thúc pha đi xuống, chuẩn bị pha đi ngược từ chốt (3, 3) lên trên!',
                pitfallToAvoid: 'Rất dễ nhầm dấu ở ô đầu vế phải dòng 3: -1 - (-2) = +1 (không phải -3!).'
              }
            },
            {
              stepIndex: 5,
              title: 'Pha khử ngược từ dưới lên: dùng chốt (3, 3) = 1 khử ô (1, 3) bằng d_1 <- d_1 - d_3',
              actionTag: 'd_1 <- d_1 - d_3',
              latex: tex`\xrightarrow{d_1 \leftarrow d_1 - d_3} \left[\begin{array}{ccc|ccc}
1 & \hlT{2} & \hlR{0} & \hlR{0} & \hlR{1} & \hlR{-1} \\
0 & \hlA{1} & 0 & -2 & 1 & 0 \\
0 & 0 & 1 & 1 & -1 & 1
\end{array}\right]`,
              transitionLabel: 'Khử cột 3 từ dưới lên (ô (2, 3) đã bằng 0 sẵn nên chỉ cần khử dòng 1)',
              explanation: tex`Ở cột 3, ô $(2,3)$ may mắn bằng $0$ sẵn. Ta chỉ cần lấy dòng 1 trừ dòng 3: bên trái $(1-0,\; 2-0,\; 1-1) = (1,\; 2,\; 0)$; bên phải $(1-1,\; 0-(-1),\; 0-1) = (0,\; 1,\; -1)$.`,
              narrationText: 'Bắt đầu pha khử ngược từ dưới lên từ cột 3: vì ô dòng 2 cột 3 đã bằng 0 sẵn, ta chỉ cần lấy dòng 1 trừ dòng 3. Nửa trái dòng 1 thành 1, 2, 0; nửa phải thành 0, 1, âm 1.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-matrix-inverse',
                  role: 'primary',
                  whyUsed: 'Khử các phần tử phía trên chốt cột 3 mà không làm ảnh hưởng cột 1, cột 2.',
                  mappings: [
                    { symbolLatex: tex`d_1'`, expressionLatex: tex`(1, 2, 0 \mid 0, 1, -1)`, note: 'Cột 3 vế trái đạt (0, 0, 1)^T' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Vì dòng 3 có hai số 0 ở đầu (0, 0, 1), khi cộng/trừ vào dòng 1 sẽ KHÔNG làm thay đổi hai ô đầu (1, 2) của dòng 1!',
                whyThisStep: 'Đó là lý do pha khử ngược BẮT BUỘC phải đi từ cột phải cùng sang trái (Cột 3 rồi mới tới Cột 2).',
                pitfallToAvoid: 'Chú ý 0 - (-1) = +1 ở cột 5 dòng 1.'
              }
            },
            {
              stepIndex: 6,
              title: 'Dùng chốt (2, 2) = 1 khử nốt ô (1, 2) bằng phép d_1 <- d_1 - 2*d_2',
              actionTag: 'd_1 <- d_1 - 2*d_2',
              latex: tex`\xrightarrow{d_1 \leftarrow d_1 - 2d_2} \left[\begin{array}{ccc|ccc}
\hlA{1} & \hlR{0} & \hlA{0} & \hlR{4} & \hlR{-1} & \hlR{-1} \\
\hlA{0} & \hlA{1} & \hlA{0} & -2 & 1 & 0 \\
\hlA{0} & \hlA{0} & \hlA{1} & 1 & -1 & 1
\end{array}\right]`,
              transitionLabel: 'Lấy dòng 1 trừ 2 lần dòng 2 => nửa trái biến thành I_3 hoàn chỉnh!',
              explanation: tex`Dòng 1 mới ($d_1 - 2d_2$): bên trái $(1-0,\; 2-2,\; 0-0) = (1,\; 0,\; 0)$; bên phải $(0 - 2(-2),\; 1 - 2(1),\; -1 - 2(0)) = (4,\; -1,\; -1)$. Nửa bên trái đã trở thành đúng $I_3$!`,
              narrationText: 'Bước khử cuối cùng: lấy dòng 1 trừ 2 lần dòng 2. Nửa trái dòng 1 thành 1, 0, 0, hoàn tất ma trận đơn vị I 3. Nửa phải dòng 1: 0 trừ 2 nhân âm 2 bằng dương 4, 1 trừ 2 bằng âm 1, âm 1 trừ 0 bằng âm 1.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-matrix-inverse',
                  role: 'primary',
                  whyUsed: 'Hoàn tất sơ đồ [I_3 | A^(-1)].',
                  mappings: [
                    { symbolLatex: tex`d_1''`, expressionLatex: tex`(1, 0, 0 \mid 4, -1, -1)`, note: 'Dòng 1 của A^(-1)' }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-mul',
                  role: 'prerequisite',
                  whyUsed: 'Tính 0 - 2*(-2) = +4.',
                  mappings: [
                    { symbolLatex: tex`-2\cdot(-2)`, expressionLatex: tex`+4`, note: 'Âm nhân âm ra cộng' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Nửa bên trái đã y hệt ma trận đơn vị I_3.',
                whyThisStep: 'Khi nửa trái chạm đích I_3 thì nửa phải chính là A^(-1).',
                pitfallToAvoid: 'Cẩn thận 0 - 2*(-2) = +4.'
              }
            },
            {
              stepIndex: 7,
              title: 'Trích xuất A^(-1) và nhân thử kiểm chứng A * A^(-1) = I_3',
              actionTag: 'Kết luận & Thử lại',
              latex: tex`A^{-1} = \begin{pmatrix} \hlR{4} & \hlR{-1} & \hlR{-1} \\ \hlR{-2} & \hlR{1} & \hlR{0} \\ \hlR{1} & \hlR{-1} & \hlR{1} \end{pmatrix}, \quad \text{Thử: } \begin{pmatrix} 1 & 2 & 1 \\ 2 & 5 & 2 \\ 1 & 3 & 2 \end{pmatrix}\begin{pmatrix} 4 & -1 & -1 \\ -2 & 1 & 0 \\ 1 & -1 & 1 \end{pmatrix} = \hlA{I_3}`,
              transitionLabel: 'Đọc khối 3x3 bên phải và nhân kiểm chứng nhanh',
              explanation: tex`Tách khối bên phải ta được $A^{-1}$. Nhân kiểm chứng nhanh dòng 1 của $A$ với $A^{-1}$: $(4 - 4 + 1,\; -1 + 2 - 1,\; -1 + 0 + 1) = (1,\; 0,\; 0)$ — khớp hoàn hảo 100%!`,
              narrationText: 'Tách khối 3 nhân 3 bên phải ta được ma trận nghịch đảo A mũ trừ 1. Nhân kiểm chứng lại A với A mũ trừ 1 ra đúng ma trận đơn vị I 3, đảm bảo kết quả chính xác tuyệt đối.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-matrix-inverse',
                  role: 'primary',
                  whyUsed: 'Kiểm chứng định nghĩa A * A^(-1) = I_3.',
                  mappings: [
                    { symbolLatex: tex`A^{-1}`, expressionLatex: tex`\begin{pmatrix} 4 & -1 & -1 \\ -2 & 1 & 0 \\ 1 & -1 & 1 \end{pmatrix}`, note: 'Ma trận nghịch đảo duy nhất' }
                  ]
                },
                {
                  formulaId: 'tcc1-ch2-matrix-ops-transpose-trace',
                  role: 'related',
                  whyUsed: 'Nhân dòng với cột kiểm tra kết quả.',
                  mappings: [
                    { symbolLatex: tex`A \cdot A^{-1}`, expressionLatex: tex`I_3`, note: 'Kiểm tra chống sai số' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Phép nhân thử A * A^(-1) chỉ tốn 15 giây.',
                whyThisStep: 'Bảo hiểm 100% số điểm câu tự luận ma trận nghịch đảo trong phòng thi!',
                pitfallToAvoid: 'Nếu nhân thử thấy một ô bị lệch thì dò ngược lại đúng dòng đó để sửa ngay.'
              }
            }
          ]
        },
        {
          id: 'tcc1-ch2-ex-matrix-equation-xa-b',
          difficulty: 'de',
          title: 'Giải phương trình ma trận XA = B (Phân biệt nhân phải B*A^(-1))',
          problemStatement: tex`Tìm ma trận $X$ thỏa mãn phương trình ma trận:
$$X \begin{pmatrix} 3 & 5 \\ 1 & 2 \end{pmatrix} = \begin{pmatrix} 2 & -1 \\ 4 & 0 \end{pmatrix}$$`,
          problemLatex: tex`X \begin{pmatrix} 3 & 5 \\ 1 & 2 \end{pmatrix} = \begin{pmatrix} 2 & -1 \\ 4 & 0 \end{pmatrix}`,
          goalSummary: 'Đặt phương trình dạng XA = B, tìm nhanh A^(-1) cấp 2, sau đó nhân A^(-1) vào BÊN PHẢI hai vế để có X = B * A^(-1) (tuyệt đối không nhân ngược thành A^(-1) * B).',
          finalAnswerLatex: tex`X = \begin{pmatrix} 5 & -13 \\ 8 & -20 \end{pmatrix}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Đặt tên ma trận và nhận diện cấu trúc XA = B',
              actionTag: 'Nhận diện XA = B',
              latex: tex`X \cdot \hlT{A} = \hlA{B} \quad \text{với } A = \begin{pmatrix} 3 & 5 \\ 1 & 2 \end{pmatrix},\;\; B = \begin{pmatrix} 2 & -1 \\ 4 & 0 \end{pmatrix}`,
              transitionLabel: 'Đề bài xuất phát: ma trận A đang đứng BÊN PHẢI ẩn ma trận X',
              explanation: tex`Quan sát vị trí cực kỳ quan trọng: ma trận đã biết $A$ nằm ở **bên phải** ẩn $X$ ($XA = B$, không phải $AX = B$).`,
              narrationText: 'Đặt tên hai ma trận đã cho là A và B. Quan sát thật kỹ: ma trận A đang đứng ở phía bên phải của ẩn X, tạo thành phương trình X nhân A bằng B.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-matrix-inverse',
                  role: 'primary',
                  whyUsed: 'Nhận diện dạng phương trình ma trận XA = B.',
                  mappings: [
                    { symbolLatex: tex`A`, expressionLatex: tex`\begin{pmatrix} 3 & 5 \\ 1 & 2 \end{pmatrix}`, note: 'Nhân ở bên phải X' },
                    { symbolLatex: tex`B`, expressionLatex: tex`\begin{pmatrix} 2 & -1 \\ 4 & 0 \end{pmatrix}`, note: 'Vế phải' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Ẩn X đứng trước hay đứng sau ma trận hệ số A.',
                whyThisStep: 'Xác định hướng nhân nghịch đảo (trái hay phải) đúng ngay từ đầu.',
                pitfallToAvoid: 'Không bao giờ viết X = B / A (ký hiệu phân số ma trận bị cấm tuyệt đối trong Đại số tuyến tính vì không biết chia trái hay chia phải!).'
              }
            },
            {
              stepIndex: 2,
              title: 'Tính định thức det(A) để kiểm tra tính khả nghịch',
              actionTag: 'Tính det(A)',
              latex: tex`\det A = \begin{vmatrix} 3 & 5 \\ 1 & 2 \end{vmatrix} = \hlA{3 \cdot 2} - \hlA{5 \cdot 1} = 6 - 5 = \hlR{1 \neq 0}`,
              transitionLabel: 'Chéo chính trừ chéo phụ',
              explanation: tex`Tính $\det A = 3 \cdot 2 - 5 \cdot 1 = 1 \neq 0$, suy ra ma trận $A$ khả nghịch (tồn tại $A^{-1}$).`,
              narrationText: 'Tính định thức của ma trận A: 3 nhân 2 trừ 5 nhân 1 bằng 1 khác 0, nên ma trận A chắc chắn khả nghịch.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-det-2x2-3x3-sarrus',
                  role: 'prerequisite',
                  whyUsed: 'Công thức định thức cấp 2: ad - bc.',
                  mappings: [
                    { symbolLatex: tex`ad - bc`, expressionLatex: tex`3\cdot 2 - 5\cdot 1 = 1`, note: 'Định thức bằng 1 rất đẹp' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Ma trận vuông cấp 2.',
                whyThisStep: 'Phải có det(A) != 0 thì mới được phép nhân với A^(-1).',
                pitfallToAvoid: 'Nếu det(A) = 0 thì không tồn tại A^(-1), khi đó phải đặt ẩn từng phần tử của X để giải hệ phương trình.'
              }
            },
            {
              stepIndex: 3,
              title: 'Lập nhanh ma trận nghịch đảo cấp 2 của A',
              actionTag: 'Tìm A^(-1)',
              latex: tex`A^{-1} = \frac{1}{\hlA{1}} \begin{pmatrix} \hlR{2} & \hlM{-5} \\ \hlM{-1} & \hlR{3} \end{pmatrix} = \begin{pmatrix} 2 & -5 \\ -1 & 3 \end{pmatrix}`,
              transitionLabel: 'Đổi chỗ chéo chính (3 <-> 2), đổi dấu chéo phụ (5 -> -5, 1 -> -1)',
              explanation: tex`Áp dụng công thức nghịch đảo cấp 2: $\frac{1}{\det A}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix} = \begin{pmatrix} 2 & -5 \\ -1 & 3 \end{pmatrix}$.`,
              narrationText: 'Áp dụng công thức nhẩm nhanh nghịch đảo cấp 2: chia cho định thức 1, đổi chỗ hai số trên đường chéo chính 3 và 2, đồng thời đổi dấu hai số trên đường chéo phụ thành âm 5 và âm 1.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-matrix-inverse',
                  role: 'primary',
                  whyUsed: 'Công thức nhanh nghịch đảo cấp 2.',
                  mappings: [
                    { symbolLatex: tex`a, d`, expressionLatex: tex`3 \leftrightarrow 2`, note: 'Đổi chỗ đường chéo chính' },
                    { symbolLatex: tex`b, c`, expressionLatex: tex`5 \to -5,\; 1 \to -1`, note: 'Đổi dấu đường chéo phụ' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Ma trận vuông cấp 2 có det != 0.',
                whyThisStep: 'Tìm tường minh ma trận A^(-1).',
                pitfallToAvoid: 'Đừng làm ngược thành "đổi dấu chéo chính, đổi chỗ chéo phụ"! Hãy nhân nhẩm thử dòng 1: 3*2 + 5*(-1) = 1 -> Đúng!'
              }
            },
            {
              stepIndex: 4,
              title: 'Nhân A^(-1) vào BÊN PHẢI cả hai vế để cô lập ẩn X',
              actionTag: 'Nhân phải A^(-1)',
              latex: tex`X \cdot \hlC{A \cdot A^{-1}} = B \cdot \hlA{A^{-1}} \iff X \cdot I_2 = B A^{-1} \iff \hlR{X = B A^{-1}}`,
              transitionLabel: 'Vì A đứng bên phải X nên phải nhân A^(-1) áp vào bên phải hai vế',
              explanation: tex`Nhân $A^{-1}$ vào bên phải cả hai vế: $(XA)A^{-1} = B A^{-1}$. Nhờ tính kết hợp $X(A A^{-1}) = X I_2 = X$, ta rút được $X = B A^{-1}$.`,
              narrationText: 'Vì A đứng bên phải X, ta nhân A mũ trừ 1 vào phía bên phải của cả hai vế. Tích A nhân A mũ trừ 1 thành ma trận đơn vị I 2 và rút gọn, để lại X bằng B nhân A mũ trừ 1.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-matrix-inverse',
                  role: 'primary',
                  whyUsed: 'Quy tắc giải phương trình XA = B => X = B * A^(-1).',
                  mappings: [
                    { symbolLatex: tex`A A^{-1}`, expressionLatex: tex`I_2`, note: 'Triệt tiêu thành ma trận đơn vị' },
                    { symbolLatex: tex`X`, expressionLatex: tex`B A^{-1}`, note: 'B đứng trái, A^(-1) đứng phải' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'A nằm bên phải X.',
                whyThisStep: 'Nếu nhân A^(-1) vào bên trái sẽ ra A^(-1) * X * A, hai chữ A và A^(-1) bị X chắn ở giữa KHÔNG khử nhau được!',
                pitfallToAvoid: 'Nhắc lại: X = B * A^(-1), tuyệt đối không viết A^(-1) * B!'
              }
            },
            {
              stepIndex: 5,
              title: 'Đặt phép nhân ma trận X = B * A^(-1) đúng thứ tự',
              actionTag: 'Đặt tích B * A^(-1)',
              latex: tex`X = \hlA{\begin{pmatrix} 2 & -1 \\ 4 & 0 \end{pmatrix}} \hlA{\begin{pmatrix} 2 & -5 \\ -1 & 3 \end{pmatrix}}`,
              transitionLabel: 'Đặt B bên trái, A^(-1) bên phải',
              explanation: tex`Thay tường minh $B$ vào vị trí bên trái và $A^{-1}$ vào vị trí bên phải.`,
              narrationText: 'Thay ma trận B đặt ở bên trái và ma trận nghịch đảo A mũ trừ 1 đặt ở bên phải.',
              durationMs: 3600,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-matrix-ops-transpose-trace',
                  role: 'prerequisite',
                  whyUsed: 'Thiết lập tích hai ma trận vuông cấp 2.',
                  mappings: [
                    { symbolLatex: tex`B, A^{-1}`, expressionLatex: tex`\text{Trái: } B,\;\text{Phải: } A^{-1}`, note: 'Đúng thứ tự không giao hoán' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Thứ tự B trước, A^(-1) sau.',
                whyThisStep: 'Chuẩn bị nhân dòng của B với cột của A^(-1).',
                pitfallToAvoid: 'Kiểm tra lại lần cuối xem có chép nhầm vị trí hai ma trận không.'
              }
            },
            {
              stepIndex: 6,
              title: 'Tính Dòng 1 của ma trận nghiệm X',
              actionTag: 'Dòng 1(B) × Cột(A^-1)',
              latex: tex`x_{11} = 2\cdot 2 + (-1)\cdot(-1) = \hlR{5}, \quad x_{12} = 2\cdot(-5) + (-1)\cdot 3 = \hlR{-13}`,
              transitionLabel: 'Lấy dòng 1 của B (2, -1) nhân lần lượt cột 1 và cột 2 của A^(-1)',
              explanation: tex`Nhân dòng 1 của $B$ với cột 1 của $A^{-1}$: $4 + 1 = 5$; nhân dòng 1 của $B$ với cột 2 của $A^{-1}$: $-10 - 3 = -13$.`,
              narrationText: 'Lấy dòng 1 của B nhân với hai cột của A mũ trừ 1: ô một một bằng 4 cộng 1 bằng 5; ô một hai bằng âm 10 trừ 3 bằng âm 13.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-matrix-ops-transpose-trace',
                  role: 'prerequisite',
                  whyUsed: 'Quy tắc nhân dòng với cột.',
                  mappings: [
                    { symbolLatex: tex`x_{11}, x_{12}`, expressionLatex: tex`5,\; -13`, note: 'Dòng 1 của X' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: '(-1)*(-1) = +1 ở x_11.',
                whyThisStep: 'Xác định dòng trên của ma trận X.',
                pitfallToAvoid: 'Cẩn thận -10 - 3 = -13.'
              }
            },
            {
              stepIndex: 7,
              title: 'Tính Dòng 2 của X và kết luận nghiệm ma trận',
              actionTag: 'Kết luận X',
              latex: tex`x_{21} = 4\cdot 2 + 0 = \hlR{8},\;\; x_{22} = 4\cdot(-5) + 0 = \hlR{-20} \implies X = \begin{pmatrix} \hlR{5} & \hlR{-13} \\ \hlR{8} & \hlR{-20} \end{pmatrix}`,
              transitionLabel: 'Lấy dòng 2 của B (4, 0) nhân hai cột của A^(-1) và hoàn tất',
              explanation: tex`Dòng 2 của $B$ là $(4, 0)$ có số $0$ nên tính cực nhanh: $x_{21} = 8$ và $x_{22} = -20$. Vậy $X = \begin{pmatrix} 5 & -13 \\ 8 & -20 \end{pmatrix}$ (thử lại $XA$: ô $(1,1) = 15 - 13 = 2$, ô $(2,1) = 24 - 20 = 4$, khớp tuyệt đối với $B$!).`,
              narrationText: 'Lấy dòng 2 của B là 4, 0 nhân với hai cột của A mũ trừ 1 được 8 và âm 20. Kết luận ma trận X cần tìm gồm dòng một là 5, âm 13 và dòng hai là 8, âm 20.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-matrix-ops-transpose-trace',
                  role: 'prerequisite',
                  whyUsed: 'Tính dòng 2 của X và ghép kết quả.',
                  mappings: [
                    { symbolLatex: tex`X`, expressionLatex: tex`\begin{pmatrix} 5 & -13 \\ 8 & -20 \end{pmatrix}`, note: 'Nghiệm duy nhất của XA = B' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Thử lại 1 dòng của X * A xem có ra đúng B không.',
                whyThisStep: 'Hoàn tất bài toán với độ tin cậy 100%.',
                pitfallToAvoid: 'Nếu ban đầu làm sai X = A^(-1) * B thì sẽ ra (-16, -2; 10, 1) khác hoàn toàn đáp án đúng!'
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc1-ch2-q1-matrix-eq-axb',
          question: tex`Cho các ma trận vuông cấp $n$ khả nghịch $A, B$ và ma trận $C$ cùng cấp. Nghiệm $X$ của phương trình ma trận $AXB = C$ là:`,
          options: [
            tex`X = C A^{-1} B^{-1}`,
            tex`X = A^{-1} B^{-1} C`,
            tex`X = A^{-1} C B^{-1}`,
            tex`X = B^{-1} C A^{-1}`
          ],
          correctIndex: 2,
          explanation: tex`Để khử $A$ đứng bên trái $X$, ta nhân $A^{-1}$ vào **bên trái** hai vế; để khử $B$ đứng bên phải $X$, ta nhân $B^{-1}$ vào **bên phải** hai vế: $A^{-1}(AXB)B^{-1} = A^{-1} C B^{-1} \iff X = A^{-1} C B^{-1}$.`
        },
        {
          id: 'tcc1-ch2-q2-inverse-entry-trick',
          question: tex`Cho ma trận $A$ vuông cấp $3$ khả nghịch có $\det(A) = 5$. Nếu gọi $A_{ij}$ là phần bù đại số của phần tử $a_{ij}$, thì phần tử nằm ở **dòng 1, cột 3** của ma trận nghịch đảo $A^{-1}$ bằng:`,
          options: [
            tex`\frac{A_{13}}{5}`,
            tex`\frac{A_{31}}{5}`,
            tex`5 A_{31}`,
            tex`-\frac{A_{13}}{5}`
          ],
          correctIndex: 1,
          explanation: tex`Vì $A^{-1} = \frac{1}{\det A}\operatorname{adj}(A) = \frac{1}{\det A}(A_{ij})^T$ có phép lấy **chuyển vị**, nên phần tử ở vị trí $(1, 3)$ của $A^{-1}$ chính là $\frac{A_{31}}{\det A} = \frac{A_{31}}{5}$ (đảo chỉ số thành $3, 1$!).`
        }
      ]
    },

    // =========================================================================
    // 5. HẠNG CỦA MA TRẬN RANK(A) QUA BIẾN ĐỔI SƠ CẤP VỀ BẬC THANG
    // =========================================================================
    {
      id: 'tcc1-ch2-matrix-rank',
      kind: 'main',
      courseId: 'tcc1',
      chapterId: 'tcc1-ch2-matrices-determinants',
      order: 5,
      title: 'Hạng của Ma trận rank(A) & Đưa về Ma trận Bậc thang',
      shortTitle: 'Hạng của ma trận rank(A)',
      level: 'trung-binh',
      universityTopic: 'Đại số tuyến tính — Hạng của Ma trận & Biến đổi Sơ cấp',
      formulaLatex: tex`A \xrightarrow{\text{BĐSC dòng}} E_{\text{bậc thang}} \implies \operatorname{rank}(A) = r(A) = \text{số dòng khác } 0 \text{ của } E_{\text{bậc thang}}`,
      conditionsLatex: tex`A \in M_{m \times n}(\mathbb{R}) \implies 0 \le \operatorname{rank}(A) \le \min(m, n); \quad A \in M_n(\mathbb{R}) \implies \big(\operatorname{rank}(A) = n \iff \det A \neq 0\big)`,
      plainLanguage: tex`Trong một bảng dữ liệu nhiều dòng, có những dòng thực chất là "hàng nhái" (do các dòng khác cộng trừ nhân bội tạo thành). **Hạng của ma trận $\operatorname{rank}(A)$** chính là số lượng dòng "thật sự độc lập" còn trụ lại sau khi bạn dùng biến đổi sơ cấp dòng gọt bỏ hết các dòng dư thừa về $0$ để xếp thành hình **cầu thang bước xuống từ trái sang phải** (gọi là **ma trận bậc thang**). Đếm xem cầu thang có bao nhiêu bậc khác $0$ thì hạng bằng bấy nhiêu!`,
      miniExampleLatex: tex`\begin{pmatrix} 1 & 2 & 3 \\ 2 & 4 & 6 \end{pmatrix} \xrightarrow{d_2 \leftarrow d_2 - 2d_1} \begin{pmatrix} 1 & 2 & 3 \\ 0 & 0 & 0 \end{pmatrix} \implies \operatorname{rank}(A) = 1`,
      miniExampleNote: tex`Dòng 2 gấp đôi dòng 1 nên bị khử sạch về dòng $(0, 0, 0)$; chỉ còn $1$ dòng khác $0$ nên hạng bằng $1$.`,
      variants: [
        {
          title: 'Hai tiêu chuẩn nhận diện đúng Ma trận Bậc thang dòng',
          latex: tex`\text{(1) Dòng toàn } 0 \text{ nằm dưới cùng;} \quad \text{(2) Chốt đầu dòng dưới phải lệch hẳn sang PHẢI chốt dòng trên}`,
          note: tex`Nếu hai dòng liên tiếp có phần tử khác $0$ đầu tiên nằm cùng một cột, đó CHƯA PHẢI ma trận bậc thang — bạn bắt buộc phải khử tiếp trước khi đếm dòng!`
        },
        {
          title: 'Khác biệt tự do giữa Biến đổi tìm Hạng và Biến đổi tính Định thức',
          latex: tex`\operatorname{rank}(A): \text{đổi chỗ dòng hay nhân dòng với } k \neq 0 \text{ đều KHÔNG làm đổi hạng!}`,
          note: tex`Khi tìm hạng, bạn thoải mái dùng $d_2 \leftarrow 3d_2 - 2d_1$ để né phân số mà không cần ghi hệ số bù $\frac{1}{3}$ hay dấu trừ $-$ như khi tính định thức!`
        },
        {
          title: 'Tính chất cơ bản của Hạng ma trận',
          latex: tex`\operatorname{rank}(A^T) = \operatorname{rank}(A), \quad \operatorname{rank}(AB) \le \min\big(\operatorname{rank}(A), \operatorname{rank}(B)\big)`,
          note: tex`Nếu ma trận $A$ có cỡ $3 \times 5$ thì không cần tính cũng biết chắc chắn $\operatorname{rank}(A) \le \min(3, 5) = 3$!`
        }
      ],
      patternRecognition: [
        tex`Đề bài cho ma trận chữ nhật $m \times n$ (hoặc vuông) bằng số cụ thể và yêu cầu tìm hạng $\operatorname{rank}(A)$ hay $r(A)$.`,
        tex`Đề bài yêu cầu biện luận hạng của ma trận $A(m)$ theo tham số thực $m$ (hoặc tìm $m$ để hạng đạt lớn nhất / nhỏ nhất).`,
        tex`Bài toán nền tảng phục vụ biện luận nghiệm hệ phương trình tuyến tính (Chương 3) và tìm hạng của hệ vector (Chương 4).`
      ],
      patternKeywords: [
        'hang cua ma tran', 'rank(A)', 'r(A)', 'ma tran bac thang', 'bien luan hang theo m', 'phan tu co so pivot'
      ],
      examTips: [
        tex`Khi biện luận hạng theo tham số $m$, hãy cố gắng chọn phần tử chốt là **con số thực không chứa $m$** (hoặc đổi dòng/cột chứa $m$ xuống góc phải dưới cùng) để tránh phải chia trường hợp $m = 0$ ngay từ bước 1!`,
        tex`Nếu ma trận là **ma trận vuông cấp 3** chứa tham số $m$, mẹo nhanh nhất để biện luận hạng là tính $\det A$: khi $\det A \neq 0$ kết luận ngay $\operatorname{rank}(A) = 3$; còn tại vài giá trị lẻ $m_0$ làm $\det A = 0$, chỉ việc thay trực tiếp số $m_0$ vào ma trận rồi đếm hạng!`
      ],
      classicMistakes: [
        tex`Mới khử được cột 1 về $0$, thấy 3 dòng dưới vẫn còn số khác $0$ đã vội đếm $\operatorname{rank}(A) = 4$ mà quên rằng ở cột 2 các dòng dưới vẫn thẳng hàng nhau (chưa tạo bậc thang hoàn chỉnh)!`,
        tex`Khi biện luận phép nhân dòng kiểu $d_3 \leftarrow m \cdot d_3 - d_2$, quên mất phép biến đổi này CHỈ HỢP LỆ khi $m \neq 0$! Với $m = 0$ phải xét riêng, nếu không sẽ tự tay nhân $0$ xóa mất dòng 3 làm tụt hạng giả!`
      ],
      prerequisiteIds: [
        'tcc1-ch2-matrix-ops-transpose-trace',
        'tcc1-ch2-det-laplace-triangular-vandermonde',
        'pre-eq-linear-ineq'
      ],
      relatedFormulaIds: [
        'tcc1-ch3-kronecker-capelli',
        'tcc1-ch4-linear-comb-independence'
      ],
      workedExamples: [
        {
          id: 'tcc1-ch2-ex-rank-echelon-4x4',
          difficulty: 'de',
          title: 'Đưa ma trận 4x4 về dạng bậc thang chuẩn để xác định hạng rank(A)',
          problemStatement: tex`Bằng các phép biến đổi sơ cấp trên dòng, hãy đưa ma trận sau về dạng bậc thang và tìm hạng của nó:
$$A = \begin{pmatrix} 1 & -2 & 3 & 1 \\ 2 & -3 & 8 & 4 \\ 3 & -5 & 11 & 5 \\ 1 & -1 & 5 & 4 \end{pmatrix}$$`,
          problemLatex: tex`A = \begin{pmatrix} 1 & -2 & 3 & 1 \\ 2 & -3 & 8 & 4 \\ 3 & -5 & 11 & 5 \\ 1 & -1 & 5 & 4 \end{pmatrix}, \quad \text{tìm } \operatorname{rank}(A)`,
          goalSummary: 'Dùng chốt dòng 1 khử cột 1, dùng chốt dòng 2 khử tiếp các dòng dưới, hoán vị đẩy dòng toàn 0 xuống đáy để đạt chuẩn bậc thang rồi đếm số dòng khác 0.',
          finalAnswerLatex: tex`\operatorname{rank}(A) = 3`,
          steps: [
            {
              stepIndex: 1,
              title: 'Chọn phần tử chốt đầu tiên a_11 = 1 ở Dòng 1, Cột 1',
              actionTag: 'Chọn chốt cột 1',
              latex: tex`A = \begin{pmatrix} \hlA{1} & -2 & 3 & 1 \\ \hlT{2} & -3 & 8 & 4 \\ \hlT{3} & -5 & 11 & 5 \\ \hlT{1} & -1 & 5 & 4 \end{pmatrix}`,
              transitionLabel: 'Đề bài xuất phát: ma trận cỡ 4x4 => rank(A) <= 4',
              explanation: tex`Phần tử góc trái trên $a_{11} = 1 \neq 0$ là chốt bậc thang đầu tiên. Ta sẽ khử toàn bộ 3 phần tử nằm dưới nó ở cột 1 ($2,\; 3,\; 1$) về $0$.`,
              narrationText: 'Chọn phần tử 1 ở dòng 1 cột 1 làm chốt bậc thang đầu tiên. Ta sẽ khử cả ba số nằm bên dưới nó ở cột 1 là 2, 3 và 1 về 0.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-matrix-rank',
                  role: 'primary',
                  whyUsed: 'Bắt đầu thuật toán khử Gauss đưa ma trận về dạng bậc thang dòng.',
                  mappings: [
                    { symbolLatex: tex`\text{Chốt } 1`, expressionLatex: tex`a_{11} = 1`, note: 'Bậc thang ở cột 1' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Số 1 ở vị trí (1, 1).',
                whyThisStep: 'Tạo bậc thang thứ nhất: dưới chốt cột 1 phải toàn là số 0.',
                pitfallToAvoid: 'Giữ nguyên dòng 1 làm chuẩn cho cả 3 phép trừ bên dưới.'
              }
            },
            {
              stepIndex: 2,
              title: 'Khử phần tử đầu Dòng 2 bằng phép d_2 <- d_2 - 2*d_1',
              actionTag: 'd_2 <- d_2 - 2*d_1',
              latex: tex`\xrightarrow{d_2 \leftarrow d_2 - 2d_1} \begin{pmatrix} 1 & -2 & 3 & 1 \\ \hlR{0} & \hlR{1} & \hlR{2} & \hlR{2} \\ 3 & -5 & 11 & 5 \\ 1 & -1 & 5 & 4 \end{pmatrix}`,
              transitionLabel: 'Lấy dòng 2 trừ 2 lần dòng 1',
              explanation: tex`Tính dòng 2 mới ($d_2 - 2d_1$): $2 - 2(1) = 0$; $-3 - 2(-2) = -3 + 4 = 1$; $8 - 2(3) = 2$; và $4 - 2(1) = 2$.`,
              narrationText: 'Lấy dòng 2 trừ đi 2 lần dòng 1: 2 trừ 2 bằng 0, âm 3 trừ đi âm 4 bằng dương 1, 8 trừ 6 bằng 2, và 4 trừ 2 bằng 2.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-matrix-rank',
                  role: 'primary',
                  whyUsed: 'Biến đổi sơ cấp dòng bảo toàn hạng ma trận.',
                  mappings: [
                    { symbolLatex: tex`d_2'`, expressionLatex: tex`(0, 1, 2, 2)`, note: 'Hạng ma trận không đổi' }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-mul',
                  role: 'prerequisite',
                  whyUsed: '-3 - 2*(-2) = -3 + 4 = 1.',
                  mappings: [
                    { symbolLatex: tex`-2\cdot(-2)`, expressionLatex: tex`+4`, note: 'Âm nhân âm ra cộng' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Số 2 ở đầu dòng 2.',
                whyThisStep: 'Làm sạch ô (2, 1) về 0.',
                pitfallToAvoid: 'Cẩn thận dấu -3 - 2*(-2) = +1 (không phải -7).'
              }
            },
            {
              stepIndex: 3,
              title: 'Khử tiếp phần tử đầu của Dòng 3 và Dòng 4 về 0',
              actionTag: 'd_3 - 3*d_1 & d_4 - d_1',
              latex: tex`\xrightarrow{\substack{d_3 \leftarrow d_3 - 3d_1 \\ d_4 \leftarrow d_4 - d_1}} \begin{pmatrix} 1 & -2 & 3 & 1 \\ 0 & \hlA{1} & 2 & 2 \\ \hlR{0} & \hlT{1} & \hlR{2} & \hlR{2} \\ \hlR{0} & \hlT{1} & \hlR{2} & \hlR{3} \end{pmatrix}`,
              transitionLabel: 'Hoàn tất khử Cột 1; chuẩn bị xét chốt thứ hai ở ô (2, 2) = 1',
              explanation: tex`Dòng 3 mới ($d_3 - 3d_1$): $(3-3,\; -5+6,\; 11-9,\; 5-3) = (0,\; 1,\; 2,\; 2)$. Dòng 4 mới ($d_4 - d_1$): $(1-1,\; -1+2,\; 5-3,\; 4-1) = (0,\; 1,\; 2,\; 3)$. Lưu ý lúc này ở cột 2 cả ba dòng 2, 3, 4 đều bắt đầu bằng số $1$ nên CHƯA PHẢI ma trận bậc thang!`,
              narrationText: 'Tiếp tục lấy dòng 3 trừ 3 lần dòng 1 được 0, 1, 2, 2; lấy dòng 4 trừ dòng 1 được 0, 1, 2, 3. Chú ý lúc này chưa được đếm hạng vội vì ba dòng dưới đều có số khác 0 đầu tiên nằm thẳng hàng ở cột 2.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-matrix-rank',
                  role: 'primary',
                  whyUsed: 'Tiêu chuẩn bậc thang: chốt dòng dưới phải lùi sang phải so với chốt dòng trên.',
                  mappings: [
                    { symbolLatex: tex`\text{Chốt } 2`, expressionLatex: tex`a'_{22} = 1`, note: 'Dùng để khử cột 2 ở dòng 3, 4' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Ba số 1 xếp chồng thẳng đứng nhau ở cột 2 của dòng 2, 3, 4.',
                whyThisStep: 'Phải dùng chốt (2, 2) = 1 khử tiếp hai số 1 bên dưới nó về 0.',
                pitfallToAvoid: 'Tuyệt đối không dừng lại ở bước này rồi phán rank = 4!'
              }
            },
            {
              stepIndex: 4,
              title: 'Dùng chốt Dòng 2 khử Cột 2 ở Dòng 3 và Dòng 4',
              actionTag: 'd_3 - d_2 & d_4 - d_2',
              latex: tex`\xrightarrow{\substack{d_3 \leftarrow d_3 - d_2 \\ d_4 \leftarrow d_4 - d_2}} \begin{pmatrix} 1 & -2 & 3 & 1 \\ 0 & 1 & 2 & 2 \\ \hlC{0} & \hlC{0} & \hlC{0} & \hlC{0} \\ 0 & \hlR{0} & \hlR{0} & \hlR{1} \end{pmatrix}`,
              transitionLabel: 'Dòng 3 giống hệt Dòng 2 nên bị khử sạch về (0, 0, 0, 0)!',
              explanation: tex`Dòng 3 trừ dòng 2 ra toàn bộ bốn số $0$: $(0, 0, 0, 0)$ (chứng tỏ dòng 3 ban đầu là dòng dư thừa!). Dòng 4 trừ dòng 2 ra $(0,\; 0,\; 0,\; 3 - 2) = (0,\; 0,\; 0,\; 1)$.`,
              narrationText: 'Lấy dòng 3 trừ dòng 2: vì hai dòng giống hệt nhau nên dòng 3 biến thành bốn số 0 tròn trĩnh. Lấy dòng 4 trừ dòng 2 được 0, 0, 0, 1.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-matrix-rank',
                  role: 'primary',
                  whyUsed: 'Loại bỏ dòng phụ thuộc tuyến tính bằng biến đổi sơ cấp dòng.',
                  mappings: [
                    { symbolLatex: tex`d_3''`, expressionLatex: tex`(0, 0, 0, 0)`, note: 'Dòng phụ thuộc bị triệt tiêu' },
                    { symbolLatex: tex`d_4''`, expressionLatex: tex`(0, 0, 0, 1)`, note: 'Còn chốt 1 ở cột 4' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Dòng toàn 0 đang nằm kẹp ở dòng 3 (phía trên dòng 4 khác 0).',
                whyThisStep: 'Phát hiện chính xác 1 dòng phụ thuộc tuyến tính.',
                pitfallToAvoid: 'Trong bài tự luận yêu cầu "đưa về dạng bậc thang", dòng toàn 0 KHÔNG ĐƯỢC nằm ở giữa mà phải đổi xuống đáy!'
              }
            },
            {
              stepIndex: 5,
              title: 'Đổi chỗ Dòng 3 và Dòng 4 để đẩy dòng toàn 0 xuống dưới cùng',
              actionTag: 'Hoán vị d_3 <-> d_4',
              latex: tex`\xrightarrow{d_3 \leftrightarrow d_4} E = \begin{pmatrix} \hlA{1} & -2 & 3 & 1 \\ 0 & \hlA{1} & 2 & 2 \\ 0 & 0 & 0 & \hlA{1} \\ \hlR{0} & \hlR{0} & \hlR{0} & \hlR{0} \end{pmatrix}`,
              transitionLabel: 'Hoán vị dòng không làm thay đổi hạng ma trận',
              explanation: tex`Đổi chỗ dòng 3 và dòng 4 ($d_3 \leftrightarrow d_4$, không cần đổi dấu gì cả vì đang tìm hạng!). Lúc này ma trận $E$ đã đạt chuẩn **bậc thang hoàn hảo**: dòng toàn $0$ ở đáy, 3 chốt nằm lần lượt ở cột $1 \to$ cột $2 \to$ cột $4$ (bước sang phải nghiêm ngặt!).`,
              narrationText: 'Hoán vị dòng 3 và dòng 4 để đẩy dòng toàn số 0 xuống đáy ma trận. Khác với định thức, khi tìm hạng ta đổi chỗ dòng thoải mái không cần gắn dấu trừ. Ma trận E nay đã đạt chuẩn bậc thang hoàn chỉnh.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-matrix-rank',
                  role: 'primary',
                  whyUsed: 'Định nghĩa chuẩn của ma trận bậc thang dòng (Row Echelon Form).',
                  mappings: [
                    { symbolLatex: tex`\text{Các cột chốt}`, expressionLatex: tex`\text{Cột } 1 < \text{Cột } 2 < \text{Cột } 4`, note: 'Nhảy qua cột 3 vẫn hoàn toàn hợp lệ!' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Bậc thang có thể bước nhảy dài 2 ô sang phải (từ cột 2 nhảy sang cột 4), miễn là luôn tiến sang phải!',
                whyThisStep: 'Đảm bảo không còn bất kỳ dòng nào có thể khử thêm dòng nào nữa.',
                pitfallToAvoid: 'Nhiều bạn tưởng bậc thang bắt buộc chốt phải ở cột 3 nên lúng túng khi thấy ô (3, 3) = 0; nhảy sang cột 4 vẫn là bậc thang chuẩn 100%!'
              }
            },
            {
              stepIndex: 6,
              title: 'Đếm số dòng khác 0 của ma trận bậc thang E để kết luận hạng',
              actionTag: 'Đếm dòng khác 0',
              latex: tex`E \text{ có } \hlA{3 \text{ dòng khác } 0} \;\;\text{và}\;\; \hlC{1 \text{ dòng bằng } 0} \implies \hlR{\operatorname{rank}(A) = 3}`,
              transitionLabel: 'Áp dụng công thức rank(A) = rank(E) = số dòng khác 0 của E',
              explanation: tex`Ma trận bậc thang $E$ có đúng $3$ dòng khác $0$ (tương ứng $3$ phần tử chốt tô xanh) và $1$ dòng toàn $0$. Vậy $\operatorname{rank}(A) = \operatorname{rank}(E) = 3$ (đồng thời suy ra $\det A = 0$ vì hạng nhỏ hơn cấp $4$).`,
              narrationText: 'Đếm trên ma trận bậc thang E có đúng 3 dòng khác 0 và 1 dòng toàn số 0. Vậy hạng của ma trận A bằng 3.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-matrix-rank',
                  role: 'primary',
                  whyUsed: 'Hạng của ma trận bằng số dòng khác 0 của dạng bậc thang dòng.',
                  mappings: [
                    { symbolLatex: tex`\operatorname{rank}(A)`, expressionLatex: tex`3`, note: 'Số bậc của cầu thang' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Số lượng dòng có ít nhất một phần tử khác 0 trong ma trận bậc thang.',
                whyThisStep: 'Chốt đáp số cuối cùng của bài toán.',
                pitfallToAvoid: 'Không đếm dòng toàn số 0 vào hạng của ma trận!'
              }
            }
          ]
        },
        {
          id: 'tcc1-ch2-ex-rank-parameter-m',
          difficulty: 'kho',
          title: 'Biện luận hạng của ma trận chữ nhật 3x4 theo tham số thực m',
          problemStatement: tex`Biện luận theo tham số thực $m$ hạng của ma trận cỡ $3 \times 4$:
$$A = \begin{pmatrix} 1 & 2 & -1 & 3 \\ 2 & 5 & 1 & 7 \\ 1 & 3 & 2 & m \end{pmatrix}$$`,
          problemLatex: tex`A = \begin{pmatrix} 1 & 2 & -1 & 3 \\ 2 & 5 & 1 & 7 \\ 1 & 3 & 2 & m \end{pmatrix}, \quad \text{biện luận } \operatorname{rank}(A) \text{ theo } m \in \mathbb{R}`,
          goalSummary: 'Đưa ma trận chứa tham số m về dạng bậc thang mà không chia cho biểu thức chứa m, sau đó xét dấu hiệu bằng 0 hay khác 0 của phần tử chứa m ở dòng cuối cùng.',
          finalAnswerLatex: tex`\operatorname{rank}(A) = \begin{cases} 2 & \text{khi } m = 4 \\ 3 & \text{khi } m \neq 4 \end{cases}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Xác định chặn trên của hạng và chọn chốt không chứa tham số m',
              actionTag: 'Phân tích & Chọn chốt',
              latex: tex`A \in M_{3 \times 4}(\mathbb{R}) \implies \operatorname{rank}(A) \le \min(3, 4) = \hlA{3}; \quad A = \begin{pmatrix} \hlA{1} & 2 & -1 & 3 \\ \hlT{2} & 5 & 1 & 7 \\ \hlT{1} & 3 & 2 & \hlM{m} \end{pmatrix}`,
              transitionLabel: 'Đề bài xuất phát: tham số m đã nằm gọn ở góc phải dưới cùng!',
              explanation: tex`Ma trận có $3$ dòng và $4$ cột nên $\operatorname{rank}(A) \le 3$. Tham số $m$ nằm ở góc phải dưới $(3, 4)$ là vị trí thuận lợi nhất vì các chốt ở cột 1, cột 2 đều là hằng số không phụ thuộc $m$!`,
              narrationText: 'Ma trận A có 3 dòng 4 cột nên hạng tối đa không vượt quá 3. Tham số m đã nằm gọn ở góc phải dưới cùng rất thuận lợi, ta chọn chốt đầu tiên là số 1 không chứa m ở dòng 1 cột 1.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-matrix-rank',
                  role: 'primary',
                  whyUsed: 'Bất đẳng thức chặn hạng 0 <= rank(A) <= min(m, n).',
                  mappings: [
                    { symbolLatex: tex`m, n`, expressionLatex: tex`3,\; 4`, note: 'Tối đa 3 dòng khác 0' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Vị trí của tham số m: nếu m lỡ nằm ở góc trái trên (1, 1) thì ta nên đổi dòng/cột để đẩy m xuống góc phải dưới!',
                whyThisStep: 'Chọn chốt hằng số = 1 giúp mọi phép biến đổi không bị vướng điều kiện m != 0.',
                pitfallToAvoid: 'Vì A cỡ 3x4 không phải ma trận vuông nên KHÔNG THỂ tính det(A) trực tiếp của cả ma trận A!'
              }
            },
            {
              stepIndex: 2,
              title: 'Dùng chốt a_11 = 1 khử Dòng 2 bằng phép d_2 <- d_2 - 2*d_1',
              actionTag: 'd_2 <- d_2 - 2*d_1',
              latex: tex`\xrightarrow{d_2 \leftarrow d_2 - 2d_1} \begin{pmatrix} 1 & 2 & -1 & 3 \\ \hlR{0} & \hlR{1} & \hlR{3} & \hlR{1} \\ 1 & 3 & 2 & m \end{pmatrix}`,
              transitionLabel: 'Lấy dòng 2 trừ 2 lần dòng 1',
              explanation: tex`Tính dòng 2 mới ($d_2 - 2d_1$): $2 - 2(1) = 0$; $5 - 2(2) = 1$; $1 - 2(-1) = 1 + 2 = 3$; và $7 - 2(3) = 1$.`,
              narrationText: 'Lấy dòng 2 trừ đi 2 lần dòng 1, ta thu được dòng 2 mới gồm các số 0, 1, 3, 1.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-matrix-rank',
                  role: 'primary',
                  whyUsed: 'Khử phần tử (2, 1) về 0.',
                  mappings: [
                    { symbolLatex: tex`d_2'`, expressionLatex: tex`(0, 1, 3, 1)`, note: 'Xuất hiện chốt thứ hai bằng 1' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Số 2 ở đầu dòng 2.',
                whyThisStep: 'Tạo số 0 đầu tiên dưới chốt cột 1.',
                pitfallToAvoid: 'Ô thứ ba: 1 - 2*(-1) = +3 (không phải -1).'
              }
            },
            {
              stepIndex: 3,
              title: 'Dùng chốt a_11 = 1 khử tiếp Dòng 3 bằng phép d_3 <- d_3 - d_1',
              actionTag: 'd_3 <- d_3 - d_1',
              latex: tex`\xrightarrow{d_3 \leftarrow d_3 - d_1} \begin{pmatrix} 1 & 2 & -1 & 3 \\ 0 & \hlA{1} & 3 & 1 \\ \hlR{0} & \hlT{1} & \hlR{3} & \hlR{m - 3} \end{pmatrix}`,
              transitionLabel: 'Lấy dòng 3 trừ dòng 1 (cột cuối xuất hiện biểu thức m - 3)',
              explanation: tex`Dòng 3 mới ($d_3 - d_1$): $1 - 1 = 0$; $3 - 2 = 1$; $2 - (-1) = 3$; và $m - 3$.`,
              narrationText: 'Lấy dòng 3 trừ dòng 1: 1 trừ 1 bằng 0, 3 trừ 2 bằng 1, 2 trừ đi âm 1 bằng 3, và ô cuối cùng là m trừ 3.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-matrix-rank',
                  role: 'primary',
                  whyUsed: 'Hoàn tất khử cột 1.',
                  mappings: [
                    { symbolLatex: tex`d_3'`, expressionLatex: tex`(0, 1, 3, m - 3)`, note: 'Chứa biểu thức bậc nhất theo m' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Ba ô đầu của dòng 2 và dòng 3 giống hệt nhau: (0, 1, 3)!',
                whyThisStep: 'Chuẩn bị dùng chốt (2, 2) = 1 khử dòng 3.',
                pitfallToAvoid: 'Giữ nguyên biểu thức đại số m - 3 ở ô cuối.'
              }
            },
            {
              stepIndex: 4,
              title: 'Dùng chốt Dòng 2 khử Dòng 3 bằng phép d_3 <- d_3 - d_2',
              actionTag: 'd_3 <- d_3 - d_2',
              latex: tex`\xrightarrow{d_3 \leftarrow d_3 - d_2} E(m) = \begin{pmatrix} \hlA{1} & 2 & -1 & 3 \\ 0 & \hlA{1} & 3 & 1 \\ 0 & \hlR{0} & \hlR{0} & \hlR{m - 4} \end{pmatrix}`,
              transitionLabel: 'Ô cuối dòng 3: (m - 3) - 1 = m - 4 => Đạt dạng bậc thang theo m!',
              explanation: tex`Lấy dòng 3 trừ dòng 2: ba ô đầu biến sạch thành $0$, còn ô cuối là $(m - 3) - 1 = m - 4$. Ma trận $E(m)$ đã có dạng bậc thang với 2 dòng đầu chắc chắn khác $0$ (có 2 chốt hằng số $1$ và $1$), nên $\operatorname{rank}(A)$ luôn $\ge 2$!`,
              narrationText: 'Lấy dòng 3 trừ dòng 2: ba ô đầu của dòng 3 đều triệt tiêu bằng 0, chỉ còn ô cuối cùng là m trừ 3 trừ thêm 1 thành m trừ 4. Lúc này ma trận đã ở dạng bậc thang với hai dòng đầu luôn khác 0, mọi sự phụ thuộc vào biểu thức m trừ 4.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-matrix-rank',
                  role: 'primary',
                  whyUsed: 'Đưa hoàn toàn về dạng bậc thang dòng E(m).',
                  mappings: [
                    { symbolLatex: tex`e_{34}`, expressionLatex: tex`m - 4`, note: 'Phần tử quyết định dòng 3 bằng 0 hay khác 0' }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Thu gọn (m - 3) - 1 = m - 4.',
                  mappings: [
                    { symbolLatex: tex`-3 - 1`, expressionLatex: tex`-4`, note: 'Cộng hai số âm' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Dòng cuối cùng chỉ còn duy nhất một biểu thức chứa m là (m - 4).',
                whyThisStep: 'Cô lập hoàn toàn tham số m vào một ô duy nhất để rẽ nhánh biện luận.',
                pitfallToAvoid: 'Cẩn thận (m - 3) - 1 = m - 4 (nhiều bạn nhầm thành m - 2).'
              }
            },
            {
              stepIndex: 5,
              title: 'Xét Trường hợp 1: m - 4 = 0 <=> m = 4',
              actionTag: 'Trường hợp m = 4',
              latex: tex`\text{TH1: } m - 4 = 0 \iff \hlM{m = 4} \implies E(4) = \begin{pmatrix} \hlA{1} & 2 & -1 & 3 \\ 0 & \hlA{1} & 3 & 1 \\ \hlC{0} & \hlC{0} & \hlC{0} & \hlC{0} \end{pmatrix} \implies \hlR{\operatorname{rank}(A) = 2}`,
              transitionLabel: 'Khi m = 4, toàn bộ dòng 3 biến thành dòng không',
              explanation: tex`Khi $m - 4 = 0 \iff m = 4$, dòng 3 trở thành $(0, 0, 0, 0)$. Ma trận bậc thang chỉ còn đúng $2$ dòng khác $0$, suy ra $\operatorname{rank}(A) = 2$.`,
              narrationText: 'Trường hợp 1: khi m trừ 4 bằng 0, tức m bằng 4, toàn bộ dòng 3 trở thành dòng toàn số 0. Ma trận bậc thang chỉ còn 2 dòng khác 0 nên hạng của A bằng 2.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-matrix-rank',
                  role: 'primary',
                  whyUsed: 'Đếm số dòng khác 0 khi m = 4.',
                  mappings: [
                    { symbolLatex: tex`m = 4`, expressionLatex: tex`\operatorname{rank}(A) = 2`, note: '2 dòng khác 0' }
                  ]
                },
                {
                  formulaId: 'pre-eq-linear-ineq',
                  role: 'prerequisite',
                  whyUsed: 'Giải phương trình m - 4 = 0 <=> m = 4.',
                  mappings: [
                    { symbolLatex: tex`m - 4 = 0`, expressionLatex: tex`m = 4`, note: 'Giá trị tới hạn' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Cho biểu thức ở chốt cuối cùng bằng 0.',
                whyThisStep: 'Tìm giá trị đặc biệt làm dòng thứ 3 sập về 0.',
                pitfallToAvoid: 'Dù dòng 3 bằng 0 nhưng hai dòng trên vẫn khác 0 nên hạng là 2 (không phải hạng bằng 0!).'
              }
            },
            {
              stepIndex: 6,
              title: 'Xét Trường hợp 2: m - 4 != 0 <=> m != 4 và tổng hợp kết luận',
              actionTag: 'Trường hợp m != 4 & Kết luận',
              latex: tex`\text{TH2: } m - 4 \neq 0 \iff \hlM{m \neq 4} \implies \text{dòng 3 có chốt } \hlA{m - 4 \neq 0} \implies \hlR{\operatorname{rank}(A) = 3}`,
              transitionLabel: 'Khi m != 4, cả 3 dòng của ma trận bậc thang đều khác 0',
              explanation: tex`Khi $m \neq 4$, phần tử $m - 4 \neq 0$ tạo thành chốt bậc thang thứ ba ở cột 4. Cả $3$ dòng đều khác $0$ nên $\operatorname{rank}(A) = 3$. Kết luận trọn vẹn mọi $m \in \mathbb{R}$: $\operatorname{rank}(A) = 2$ nếu $m = 4$, và $\operatorname{rank}(A) = 3$ nếu $m \neq 4$.`,
              narrationText: 'Trường hợp 2: khi m khác 4, phần tử m trừ 4 khác 0 đóng vai trò chốt bậc thang thứ ba ở cột 4. Cả 3 dòng của ma trận bậc thang đều khác 0 nên hạng của A bằng 3. Ta hoàn tất biện luận trên toàn tập số thực R.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-matrix-rank',
                  role: 'primary',
                  whyUsed: 'Đếm số dòng khác 0 khi m != 4 và tổng hợp kết quả biện luận.',
                  mappings: [
                    { symbolLatex: tex`m \neq 4`, expressionLatex: tex`\operatorname{rank}(A) = 3`, note: 'Đạt hạng tối đa bằng 3' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Hai trường hợp m = 4 và m != 4 phủ kín toàn bộ trục số thực R.',
                whyThisStep: 'Bài toán "Biện luận theo m" bắt buộc kết luận phải phủ đủ mọi giá trị thực của m không bỏ sót trường hợp nào.',
                pitfallToAvoid: 'Cuối bài tự luận luôn nên tóm tắt lại bằng dấu ngoặc nhọn 2 nhánh cho giám khảo chấm điểm dễ dàng.'
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc1-ch2-q1-rank-bound',
          question: tex`Cho ma trận $A$ cỡ $4 \times 6$ và ma trận $B$ cỡ $6 \times 2$. Biết $\operatorname{rank}(A) = 3$ và $\operatorname{rank}(B) = 2$. Khẳng định nào sau đây chắc chắn ĐÚNG về hạng của ma trận tích $AB$?`,
          options: [
            tex`\operatorname{rank}(AB) = 3`,
            tex`\operatorname{rank}(AB) \le 2`,
            tex`\operatorname{rank}(AB) = 4`,
            tex`\operatorname{rank}(AB) = 6`
          ],
          correctIndex: 1,
          explanation: tex`Theo bất đẳng thức hạng của tích hai ma trận: $\operatorname{rank}(AB) \le \min\big(\operatorname{rank}(A), \operatorname{rank}(B)\big) = \min(3, 2) = 2$ (ngoài ra $AB$ có cỡ $4 \times 2$ nên hạng cũng không thể vượt quá $2$).`
        },
        {
          id: 'tcc1-ch2-q2-echelon-check',
          question: tex`Ma trận nào dưới đây ĐÃ Ở DẠNG BẬC THANG dòng chuẩn?`,
          options: [
            tex`\begin{pmatrix} 1 & 2 & 3 \\ 0 & 0 & 0 \\ 0 & 0 & 4 \end{pmatrix}`,
            tex`\begin{pmatrix} 1 & 2 & 3 \\ 0 & 2 & 1 \\ 0 & -1 & 4 \end{pmatrix}`,
            tex`\begin{pmatrix} 1 & -3 & 0 & 5 \\ 0 & 0 & 2 & -1 \\ 0 & 0 & 0 & 0 \end{pmatrix}`,
            tex`\begin{pmatrix} 0 & 2 & 1 \\ 1 & 0 & 3 \\ 0 & 0 & 5 \end{pmatrix}`
          ],
          correctIndex: 2,
          explanation: tex`Đáp án A sai vì dòng toàn $0$ nằm trên dòng khác $0$; đáp án B sai vì dòng 2 và dòng 3 có chốt cùng nằm ở cột 2 ($2$ và $-1$); đáp án D sai vì chốt dòng 2 ở cột 1 nằm bên trái chốt dòng 1 ở cột 2. Chỉ có đáp án C thỏa mãn: dòng toàn $0$ ở đáy, các chốt ở cột $1 <$ cột $3$ tiến sang phải nghiêm ngặt!`
        }
      ]
    }
  ];

  if (typeof window !== 'undefined' && window.MathRegistry) {
    window.MathRegistry.registerFormulas(FORMULAS);
  }
})();
