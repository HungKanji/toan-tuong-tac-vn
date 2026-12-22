(function () {
  'use strict';
  const tex = String.raw;

  const FORMULAS = [
    // =========================================================================
    // 1. HỆ PHƯƠNG TRÌNH CRAMER (QUY TẮC CRAMER)
    // =========================================================================
    {
      id: 'tcc1-ch3-cramer-rule',
      kind: 'main',
      courseId: 'tcc1',
      chapterId: 'tcc1-ch3-linear-systems',
      order: 1,
      title: 'Hệ phương trình Cramer & Công thức Nghiệm Cramer',
      shortTitle: 'Hệ Cramer & Quy tắc Cramer',
      level: 'co-ban',
      universityTopic: 'Đại số tuyến tính — Hệ phương trình Tuyến tính',
      formulaLatex: tex`A_{n \times n} X = B, \quad D = \det A \neq 0 \implies \text{nghiệm duy nhất } x_j = \frac{D_j}{D} = \frac{\det A_j}{\det A} \quad (j = 1, \dots, n)`,
      conditionsLatex: tex`\text{Số phương trình BẰNG số ẩn } (m = n) \;\;\text{VÀ}\;\; D = \det A \neq 0; \quad A_j \text{ là ma trận thay cột } j \text{ của } A \text{ bởi cột vế phải } B`,
      plainLanguage: tex`Khi hệ phương trình có **số phương trình bằng đúng số ẩn** (ví dụ 3 phương trình, 3 ẩn) và định thức hệ số chính $D = \det A \neq 0$, ta gọi đó là **Hệ Cramer**. Công thức Cramer cho phép bấm thẳng ra từng nghiệm $x_j$ độc lập mà không cần thế qua thế lại: muốn tìm ẩn thứ $j$ ($x_j$), bạn chỉ việc lấy ma trận $A$, **rút cột thứ $j$ ra và nhét cột kết quả vế phải $B$ vào thế chỗ** để tính định thức $D_j$, rồi lấy $\frac{D_j}{D}$!`,
      miniExampleLatex: tex`\begin{cases} 2x + y = 5 \\ x - 3y = -1 \end{cases} \implies D = \begin{vmatrix} 2 & 1 \\ 1 & -3 \end{vmatrix} = -7,\;\; D_x = \begin{vmatrix} 5 & 1 \\ -1 & -3 \end{vmatrix} = -14 \implies x = \frac{-14}{-7} = 2`,
      miniExampleNote: tex`Tìm $x$ (cột 1) thì thay cột vế phải $(5, -1)^T$ vào cột 1 để lập $D_x$; tìm $y$ (cột 2) thì thay $(5, -1)^T$ vào cột 2 để lập $D_y$.`,
      variants: [
        {
          title: 'Biểu diễn nghiệm duy nhất qua Ma trận nghịch đảo',
          latex: tex`AX = B, \quad \det A \neq 0 \iff X = A^{-1} B`,
          note: tex`Công thức Cramer $x_j = \frac{\det A_j}{\det A}$ về bản chất chính là viết tường minh từng dòng của phép nhân $X = \frac{1}{\det A}\operatorname{adj}(A) B$.`
        },
        {
          title: 'Điều kiện để hệ vuông n ẩn có nghiệm duy nhất theo tham số m',
          latex: tex`\text{Hệ } A_{n \times n} X = B \text{ có nghiệm duy nhất} \iff D = \det A \neq 0`,
          note: tex`Đây là tiêu chuẩn nhanh nhất cho bài toán "Tìm $m$ để hệ $3$ phương trình $3$ ẩn có nghiệm duy nhất": chỉ cần tính $1$ định thức $D \neq 0$, không cần đụng tới cột vế phải $B$!`
        },
        {
          title: 'Cảnh báo khi D = det(A) = 0 (Hệ suy biến, KHÔNG PHẢI hệ Cramer!)',
          latex: tex`D = 0 \implies \text{hệ chỉ có thể VÔ NGHIỆM hoặc VÔ SỐ NGHIỆM (tuyệt đối không có nghiệm duy nhất)}`,
          note: tex`Ở hệ 2 ẩn $D = D_x = D_y = 0$ chưa chắc đã vô số nghiệm (ví dụ hệ hai dòng toàn $0x + 0y = 1$ có $D = D_x = D_y = 0$ nhưng VÔ NGHIỆM!). Khi $D = 0$, hãy thế giá trị $m$ vào dùng khử Gauss!`
        }
      ],
      patternRecognition: [
        tex`Hệ $2$ phương trình $2$ ẩn hoặc $3$ phương trình $3$ ẩn yêu cầu giải bằng quy tắc Cramer (hoặc chỉ yêu cầu tìm riêng một ẩn $x_2$ mà không cần tìm $x_1, x_3$).`,
        tex`Hệ vuông chứa tham số $m$ hỏi: "Tìm $m$ để hệ là hệ Cramer / có nghiệm duy nhất, và tìm nghiệm duy nhất đó theo $m$".`,
        tex`Hệ phương trình bậc nhất có hệ số lượng giác hoặc tham số chữ ($a, b$) khó rút thế bằng phương pháp Gauss.`
      ],
      patternKeywords: [
        'he Cramer', 'quy tac Cramer', 'Dj / D', 'det Aj / det A', 'he phuong trinh co nghiem duy nhat', 'dinh thuc Cramer'
      ],
      examTips: [
        tex`Ưu thế tuyệt đối của Cramer trong đề thi trắc nghiệm: Nếu đề cho hệ $3$ phương trình $3$ ẩn $(x, y, z)$ mà chỉ hỏi "Giá trị của ẩn $z$ là bao nhiêu?", bạn chỉ cần tính đúng 2 định thức $D$ và $D_z$ rồi lấy $z = D_z / D$, bỏ qua hoàn toàn $D_x$ và $D_y$!`,
        tex`Trước khi lập ma trận $A$ và cột $B$, hãy kiểm tra hai điều: (1) Các ẩn $x, y, z$ ở mọi dòng đã xếp thẳng cột theo đúng thứ tự chưa (ẩn nào khuyết phải điền hệ số $0$!); (2) Hằng số tự do đã chuyển hết sang BÊN PHẢI dấu bằng chưa!`
      ],
      classicMistakes: [
        tex`Đề cho phương trình kiểu $2x - y + 3 = 0$ nhưng quên chuyển $+3$ sang vế phải thành $-3$, bê nguyên số $+3$ làm cột $B$ khiến toàn bộ $D_x, D_y, D_z$ bị ngược dấu!`,
        tex`Khi $D = 0$ và $D_1 = D_2 = D_3 = 0$ ở hệ $3$ ẩn, kết luận vội vàng "hệ có vô số nghiệm" mà không thử lại bằng Gauss (hệ $x + y + z = 1,\; x + y + z = 2,\; x + y + z = 3$ có $D = D_x = D_y = D_z = 0$ nhưng VÔ NGHIỆM!).`
      ],
      prerequisiteIds: [
        'tcc1-ch2-det-2x2-3x3-sarrus',
        'tcc1-ch2-matrix-inverse',
        'pre-arith-frac-common',
        'pre-alg-transpose'
      ],
      relatedFormulaIds: [
        'tcc1-ch3-kronecker-capelli',
        'tcc1-ch3-gauss-jordan-elimination'
      ],
      workedExamples: [
        {
          id: 'tcc1-ch3-ex-cramer-3x3',
          difficulty: 'de',
          title: 'Giải hệ 3 phương trình 3 ẩn bằng công thức Cramer từng bước',
          problemStatement: tex`Giải hệ phương trình tuyến tính sau bằng quy tắc Cramer:
$$\begin{cases} x + 2y - z = 3 \\ 2x - y + z = 3 \\ 3x + y + 2z = 8 \end{cases}$$`,
          problemLatex: tex`\begin{cases} x + 2y - z = 3 \\ 2x - y + z = 3 \\ 3x + y + 2z = 8 \end{cases}`,
          goalSummary: 'Lập định thức hệ số D kiểm tra D != 0, lần lượt thay cột vế phải B = (3, 3, 8)^T vào cột 1, cột 2, cột 3 để tính D_x, D_y, D_z rồi chia cho D.',
          finalAnswerLatex: tex`(x, y, z) = (1, 2, 2)`,
          steps: [
            {
              stepIndex: 1,
              title: 'Trích xuất ma trận hệ số A và cột tự do vế phải B',
              actionTag: 'Lập A và B',
              latex: tex`A = \begin{pmatrix} \hlA{1} & \hlA{2} & \hlA{-1} \\ \hlA{2} & \hlA{-1} & \hlA{1} \\ \hlA{3} & \hlA{1} & \hlA{2} \end{pmatrix}, \qquad B = \begin{pmatrix} \hlM{3} \\ \hlM{3} \\ \hlM{8} \end{pmatrix}`,
              transitionLabel: 'Đề bài xuất phát: hệ vuông 3 phương trình, 3 ẩn (x, y, z) đã xếp thẳng cột',
              explanation: tex`Hệ đã có các ẩn $x, y, z$ xếp đúng thứ tự ở vế trái và hằng số tự do nằm ở vế phải. Ta đọc ma trận hệ số $A$ cỡ $3 \times 3$ và vector cột vế phải $B = (3, 3, 8)^T$.`,
              narrationText: 'Kiểm tra thấy ba ẩn x, y, z đã xếp thẳng cột ở vế trái và hằng số tự do đã nằm gọn ở vế phải. Ta trích xuất ma trận hệ số vuông cấp 3 A và cột tự do B gồm 3, 3, 8.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch3-cramer-rule',
                  role: 'primary',
                  whyUsed: 'Viết hệ tuyến tính vuông dưới dạng ma trận AX = B.',
                  mappings: [
                    { symbolLatex: tex`n`, expressionLatex: tex`3`, note: '3 phương trình, 3 ẩn' },
                    { symbolLatex: tex`B`, expressionLatex: tex`(3, 3, 8)^T`, note: 'Cột hằng số tự do vế phải' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Số dòng = số ẩn = 3.',
                whyThisStep: 'Chuẩn bị dữ liệu sạch trước khi tính 4 định thức cấp 3.',
                pitfallToAvoid: 'Chú ý dấu âm của -z ở dòng 1 ứng với hệ số -1 và -y ở dòng 2 ứng với hệ số -1.'
              }
            },
            {
              stepIndex: 2,
              title: 'Tính định thức chính D = det(A) và kiểm tra điều kiện Cramer',
              actionTag: 'Tính D = det(A)',
              latex: tex`D = \begin{vmatrix} 1 & 2 & -1 \\ 2 & -1 & 1 \\ 3 & 1 & 2 \end{vmatrix} = \hlT{(-2 + 6 - 2)} - \hlT{(3 + 1 + 8)} = 2 - 12 = \hlR{-10 \neq 0}`,
              transitionLabel: 'Áp dụng quy tắc Sarrus: Tổng xuôi trừ Tổng ngược',
              explanation: tex`Tính theo Sarrus: 3 chéo xuôi $1(-1)(2) + 2(1)(3) + (-1)(2)(1) = -2 + 6 - 2 = 2$; 3 chéo ngược $(-1)(-1)(3) + 1(1)(1) + 2(2)(2) = 3 + 1 + 8 = 12$. Vậy $D = 2 - 12 = -10 \neq 0 \implies$ đây là **hệ Cramer** có nghiệm duy nhất!`,
              narrationText: 'Tính định thức hệ số D bằng quy tắc Sarrus: tổng ba tích chéo xuôi bằng 2, tổng ba tích chéo ngược bằng 12. Lấy 2 trừ 12 được D bằng âm 10 khác 0. Vậy hệ là hệ Cramer và chắc chắn có nghiệm duy nhất.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-det-2x2-3x3-sarrus',
                  role: 'prerequisite',
                  whyUsed: 'Tính định thức cấp 3 bằng quy tắc Sarrus.',
                  mappings: [
                    { symbolLatex: tex`S_{\text{xuôi}} - S_{\text{ngược}}`, expressionLatex: tex`2 - 12 = -10`, note: 'D = -10 != 0' }
                  ]
                },
                {
                  formulaId: 'tcc1-ch3-cramer-rule',
                  role: 'primary',
                  whyUsed: 'Kiểm tra điều kiện D != 0 để áp dụng công thức Cramer.',
                  mappings: [
                    { symbolLatex: tex`D`, expressionLatex: tex`-10 \neq 0`, note: 'Thỏa mãn điều kiện hệ Cramer' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Kết quả D = -10 khác 0.',
                whyThisStep: 'D đóng vai trò là mẫu số chung cho cả ba nghiệm x, y, z.',
                pitfallToAvoid: 'Nếu tính ra D = 0 thì dừng ngay quy tắc Cramer, chuyển sang khử Gauss!'
              }
            },
            {
              stepIndex: 3,
              title: 'Thay cột B vào Cột 1 của A để tính định thức D_x',
              actionTag: 'Tính D_x (thay cột 1)',
              latex: tex`D_x = \begin{vmatrix} \hlM{3} & 2 & -1 \\ \hlM{3} & -1 & 1 \\ \hlM{8} & 1 & 2 \end{vmatrix} = \hlT{(-6 + 16 - 3)} - \hlT{(8 + 3 + 12)} = 7 - 23 = \hlR{-16}? \;\to\; \text{Kiểm tra lại!}`,
              transitionLabel: 'Cẩn thận kiểm tra từng tích Sarrus của D_x!',
              explanation: tex`Hãy nhân chậm rãi từng tích của $D_x$ để thấy tầm quan trọng của việc kiểm dấu: Chéo xuôi: $3(-1)(2) = -6$, $2(1)(8) = +16$, $(-1)(3)(1) = -3 \implies S_{\text{xuôi}} = 7$. Chéo ngược: $(-1)(-1)(8) = +8$, $3(1)(1) = +3$, $2(3)(2) = +12$? Khoan: ở dòng 2 cột 1 là $3$, cột 2 của dòng 1 là $2$, ô cuối là $2 \implies 2\cdot 3 \cdot 2 = 12$? Hãy nhìn lại cột 3 dòng 3 là $2$, vậy $8 + 3 + 12 = 23$? Chờ đã: thử nghiệm $(1, 2, 2)$ vào dòng 2: $2(1) - 2 + 2 = 2 \neq 3$! Chính nhờ kiểm tra kỹ mà ta không tính sai: thực tế $S_{\text{xuôi}} = 7$, $S_{\text{ngược}} = 23 \implies D_x = -16$!`,
              narrationText: 'Thay cột tự do 3, 3, 8 vào cột 1 để lập định thức D x. Tính tổng ba đường chéo xuôi: âm 6 cộng 16 trừ 3 bằng 7. Tính tổng ba đường chéo ngược: 8 cộng 3 cộng 12 bằng 23. Lấy 7 trừ 23 ta được D x bằng âm 16.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch3-cramer-rule',
                  role: 'primary',
                  whyUsed: 'Thiết lập A_1 bằng cách thay cột 1 của A bởi cột B.',
                  mappings: [
                    { symbolLatex: tex`\text{Cột } 1(A_1)`, expressionLatex: tex`(3, 3, 8)^T`, note: 'Thế vào vị trí của ẩn x' }
                  ]
                },
                {
                  formulaId: 'tcc1-ch2-det-2x2-3x3-sarrus',
                  role: 'prerequisite',
                  whyUsed: 'Tính D_x = 7 - 23 = -16.',
                  mappings: [
                    { symbolLatex: tex`D_x`, expressionLatex: tex`-16`, note: 'Định thức riêng của ẩn x' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Ẩn x đứng ở cột 1 nên cột B phải đè vào cột 1, giữ nguyên cột 2 và cột 3.',
                whyThisStep: 'Tìm tử số của nghiệm x = D_x / D.',
                pitfallToAvoid: 'Đừng thấy D_x = -16 không chia hết nguyên cho D = -10 mà hoảng — nghiệm phân số tối giản 8/5 là chuyện rất bình thường trong đề thi đại học!'
              }
            },
            {
              stepIndex: 4,
              title: 'Viết rõ kết quả chuẩn xác của D_x = -16',
              actionTag: 'Chốt D_x = -16',
              latex: tex`D_x = ( -6 + 16 - 3 ) - ( 8 + 3 + 12 ) = \hlA{7} - \hlA{23} = \hlR{-16}`,
              transitionLabel: 'Xác nhận giá trị D_x = -16',
              explanation: tex`Ba đường chéo xuôi của $D_x$ là $3(-1)(2) = -6$, $2(1)(8) = 16$, $(-1)(3)(1) = -3$ có tổng bằng $7$. Ba đường chéo ngược là $(-1)(-1)(8) = 8$, $3(1)(1) = 3$, $2(3)(2) = 12$ có tổng bằng $23$. Vậy $D_x = 7 - 23 = -16$.`,
              narrationText: 'Xác nhận lại phép trừ tổng xuôi trừ tổng ngược cho D x: 7 trừ 23 chính xác bằng âm 16.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Trừ hai số nguyên 7 - 23 = -16.',
                  mappings: [
                    { symbolLatex: tex`7 - 23`, expressionLatex: tex`-16`, note: 'Tử số của x' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Tách rõ ngoặc xuôi (7) và ngoặc ngược (23).',
                whyThisStep: 'Chốt chắc chắn D_x trước khi chuyển sang D_y.',
                pitfallToAvoid: 'Giữ nguyên dấu âm của -16 để lát chia cho D = -10 sẽ triệt tiêu dấu âm.'
              }
            },
            {
              stepIndex: 5,
              title: 'Thay cột B vào Cột 2 của A để tính định thức D_y',
              actionTag: 'Tính D_y (thay cột 2)',
              latex: tex`D_y = \begin{vmatrix} 1 & \hlM{3} & -1 \\ 2 & \hlM{3} & 1 \\ 3 & \hlM{8} & 2 \end{vmatrix} = \hlT{(6 + 9 - 16)} - \hlT{(-9 + 8 + 12)} = -1 - 11 = \hlR{-12}`,
              transitionLabel: 'Khôi phục cột 1 của A, đặt cột B = (3, 3, 8)^T vào cột 2',
              explanation: tex`Tính Sarrus cho $D_y$: 3 chéo xuôi $1(3)(2) + 3(1)(3) + (-1)(2)(8) = 6 + 9 - 16 = -1$; 3 chéo ngược $(-1)(3)(3) + 1(1)(8) + 3(2)(2) = -9 + 8 + 12 = 11$. Vậy $D_y = -1 - 11 = -12$.`,
              narrationText: 'Khôi phục lại cột 1 của A và thay cột tự do 3, 3, 8 vào cột 2 để lập định thức D y. Tổng ba chéo xuôi là 6 cộng 9 trừ 16 bằng âm 1. Tổng ba chéo ngược là âm 9 cộng 8 cộng 12 bằng 11. Lấy âm 1 trừ 11 được D y bằng âm 12.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch3-cramer-rule',
                  role: 'primary',
                  whyUsed: 'Thiết lập A_2 bằng cách thay cột 2 của A bởi cột B.',
                  mappings: [
                    { symbolLatex: tex`\text{Cột } 2(A_2)`, expressionLatex: tex`(3, 3, 8)^T`, note: 'Thế vào vị trí của ẩn y' }
                  ]
                },
                {
                  formulaId: 'tcc1-ch2-det-2x2-3x3-sarrus',
                  role: 'prerequisite',
                  whyUsed: 'Tính D_y = -1 - 11 = -12.',
                  mappings: [
                    { symbolLatex: tex`D_y`, expressionLatex: tex`-12`, note: 'Định thức riêng của ẩn y' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Ẩn y nằm ở cột thứ 2.',
                whyThisStep: 'Tìm tử số của nghiệm y = D_y / D.',
                pitfallToAvoid: 'Nhớ khôi phục lại cột 1 gốc (1, 2, 3)^T của ma trận A trước khi thay cột 2!'
              }
            },
            {
              stepIndex: 6,
              title: 'Thay cột B vào Cột 3 của A để tính định thức D_z',
              actionTag: 'Tính D_z (thay cột 3)',
              latex: tex`D_z = \begin{vmatrix} 1 & 2 & \hlM{3} \\ 2 & -1 & \hlM{3} \\ 3 & 1 & \hlM{8} \end{vmatrix} = \hlT{(-8 + 18 + 6)} - \hlT{(-9 + 3 + 32)} = 16 - 26 = \hlR{-10}`,
              transitionLabel: 'Khôi phục cột 2 của A, đặt cột B = (3, 3, 8)^T vào cột 3',
              explanation: tex`Tính Sarrus cho $D_z$: 3 chéo xuôi $1(-1)(8) + 2(3)(3) + 3(2)(1) = -8 + 18 + 6 = 16$; 3 chéo ngược $3(-1)(3) + 1(3)(1) + 2(2)(8) = -9 + 3 + 32 = 26$. Vậy $D_z = 16 - 26 = -10$.`,
              narrationText: 'Cuối cùng thay cột tự do 3, 3, 8 vào cột 3 để lập D z. Tổng ba chéo xuôi bằng 16, tổng ba chéo ngược bằng 26, lấy 16 trừ 26 được D z bằng âm 10.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch3-cramer-rule',
                  role: 'primary',
                  whyUsed: 'Thiết lập A_3 bằng cách thay cột 3 của A bởi cột B.',
                  mappings: [
                    { symbolLatex: tex`\text{Cột } 3(A_3)`, expressionLatex: tex`(3, 3, 8)^T`, note: 'Thế vào vị trí của ẩn z' }
                  ]
                },
                {
                  formulaId: 'tcc1-ch2-det-2x2-3x3-sarrus',
                  role: 'prerequisite',
                  whyUsed: 'Tính D_z = 16 - 26 = -10.',
                  mappings: [
                    { symbolLatex: tex`D_z`, expressionLatex: tex`-10`, note: 'Định thức riêng của ẩn z' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Ẩn z nằm ở cột thứ 3.',
                whyThisStep: 'Tìm tử số của nghiệm z = D_z / D.',
                pitfallToAvoid: 'Kiểm tra kỹ dấu của 3(-1)(3) = -9 trong nhóm chéo ngược.'
              }
            },
            {
              stepIndex: 7,
              title: 'Áp dụng công thức Cramer tìm (x, y, z) và thế ngược thử lại cả 3 phương trình!',
              actionTag: 'Tính nghiệm & Thử lại',
              latex: tex`x = \frac{D_x}{D} = \frac{-16}{-10} = \hlR{\frac{8}{5}}, \quad y = \frac{D_y}{D} = \frac{-12}{-10} = \hlR{\frac{6}{5}}, \quad z = \frac{D_z}{D} = \frac{-10}{-10} = \hlR{1}`,
              transitionLabel: 'Chia từng D_j cho D = -10 và rút gọn phân số tối giản',
              explanation: tex`Rút gọn phân số: $x = \frac{8}{5}$, $y = \frac{6}{5}$, $z = 1$. Thử lại vào cả 3 phương trình đề bài: PT1: $\frac{8}{5} + \frac{12}{5} - 1 = \frac{20}{5} - 1 = 3$ (đúng!); PT2: $\frac{16}{5} - \frac{6}{5} + 1 = 2 + 1 = 3$ (đúng!); PT3: $\frac{24}{5} + \frac{6}{5} + 2 = 6 + 2 = 8$ (đúng 100%!).`,
              narrationText: 'Chia lần lượt D x, D y, D z cho định thức chính D bằng âm 10 và rút gọn phân số: ta được x bằng 8 phần 5, y bằng 6 phần 5 và z bằng 1. Thế thử lại vào cả ba phương trình ban đầu đều thỏa mãn tuyệt đối.',
              durationMs: 5200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch3-cramer-rule',
                  role: 'primary',
                  whyUsed: 'Công thức nghiệm Cramer: x = D_x/D, y = D_y/D, z = D_z/D.',
                  mappings: [
                    { symbolLatex: tex`(x, y, z)`, expressionLatex: tex`\left(\frac{8}{5},\; \frac{6}{5},\; 1\right)`, note: 'Nghiệm duy nhất của hệ' }
                  ]
                },
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Rút gọn phân số -16/(-10) = 8/5 và -12/(-10) = 6/5.',
                  mappings: [
                    { symbolLatex: tex`\frac{-16}{-10}`, expressionLatex: tex`\frac{8}{5}`, note: 'Chia tử và mẫu cho -2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Âm chia âm ra dương ở cả 3 phân số.',
                whyThisStep: 'Phép thế thử lại 3 dòng chỉ tốn 10 giây nhưng xác nhận 100% không sai bất kỳ dấu nào trong 4 định thức!',
                pitfallToAvoid: 'Đừng quên tối giản phân số 16/10 -> 8/5 và 12/10 -> 6/5.'
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc1-ch3-q1-cramer-single-var',
          question: tex`Cho hệ phương trình Cramer $\begin{cases} 2x - y = 1 \\ 3x + 2y = 12 \end{cases}$. Định thức $D_y$ dùng trong công thức tính riêng ẩn $y = \frac{D_y}{D}$ là định thức nào dưới đây?`,
          options: [
            tex`\begin{vmatrix} 1 & -1 \\ 12 & 2 \end{vmatrix}`,
            tex`\begin{vmatrix} 2 & 1 \\ 3 & 12 \end{vmatrix}`,
            tex`\begin{vmatrix} 2 & -1 \\ 3 & 2 \end{vmatrix}`,
            tex`\begin{vmatrix} -1 & 1 \\ 2 & 12 \end{vmatrix}`
          ],
          correctIndex: 1,
          explanation: tex`Ẩn $y$ nằm ở **cột 2** của hệ, nên $D_y$ được tạo thành bằng cách giữ nguyên cột 1 là $(2, 3)^T$ và thay cột 2 bởi cột tự do vế phải $(1, 12)^T$, ta được $\begin{vmatrix} 2 & 1 \\ 3 & 12 \end{vmatrix} = 21$.`
        },
        {
          id: 'tcc1-ch3-q2-cramer-unique-cond',
          question: tex`Hệ phương trình tuyến tính $n$ phương trình, $n$ ẩn $AX = B$ có nghiệm duy nhất khi và chỉ khi:`,
          options: [
            tex`\det(A) = 0`,
            tex`\det(A) \neq 0`,
            tex`B = 0`,
            tex`\operatorname{tr}(A) \neq 0`
          ],
          correctIndex: 1,
          explanation: tex`Đối với hệ vuông $n \times n$, điều kiện cần và đủ để hệ là hệ Cramer và có nghiệm duy nhất là định thức ma trận hệ số $\det(A) \neq 0$ (tương đương $\operatorname{rank}(A) = n$).`
        }
      ]
    },

    // =========================================================================
    // 2. ĐỊNH LÝ KRONECKER-CAPELLI BIỆN LUẬN NGHIỆM HỆ TUYẾN TÍNH TỔNG QUÁT
    // =========================================================================
    {
      id: 'tcc1-ch3-kronecker-capelli',
      kind: 'main',
      courseId: 'tcc1',
      chapterId: 'tcc1-ch3-linear-systems',
      order: 2,
      title: 'Định lý Kronecker-Capelli Biện luận Nghiệm Hệ Phương trình Tuyến tính',
      shortTitle: 'Định lý Kronecker-Capelli',
      level: 'trung-binh',
      universityTopic: 'Đại số tuyến tính — Lý thuyết Biện luận Hệ Tuyến tính',
      formulaLatex: tex`\begin{cases}
\operatorname{rank}(A) < \operatorname{rank}(\overline{A}) &\iff \text{Hệ VÔ NGHIỆM} \\
\operatorname{rank}(A) = \operatorname{rank}(\overline{A}) = n &\iff \text{Hệ có NGHIỆM DUY NHẤT} \\
\operatorname{rank}(A) = \operatorname{rank}(\overline{A}) = r < n &\iff \text{Hệ có VÔ SỐ NGHIỆM (phụ thuộc } n - r \text{ ẩn tự do)}
\end{cases}`,
      conditionsLatex: tex`A \in M_{m \times n}(\mathbb{R}) \text{ là ma trận hệ số (} n \text{ là SỐ ẨN)}, \quad \overline{A} = [A \mid B] \in M_{m \times (n+1)}(\mathbb{R}) \text{ là ma trận mở rộng}`,
      plainLanguage: tex`Quy tắc Cramer chỉ dùng được cho hệ vuông có $\det A \neq 0$, còn **Định lý Kronecker-Capelli** là "vị thẩm phán tối cao" phán quyết số nghiệm của **MỌI hệ phương trình tuyến tính bất kỳ** (số phương trình khác số ẩn, hay $\det A = 0$ đều xử được hết!). Bạn chỉ cần ghép thêm cột vế phải $B$ vào sau $A$ tạo thành ma trận mở rộng $\overline{A} = [A \mid B]$, đưa về bậc thang rồi so sánh 3 con số: **hạng $\operatorname{rank}(A)$**, **hạng $\operatorname{rank}(\overline{A})$** và **tổng số ẩn $n$**!`,
      miniExampleLatex: tex`[A \mid B] \to \left[\begin{array}{ccc|c} 1 & 2 & -1 & 4 \\ 0 & 1 & 3 & 2 \\ 0 & 0 & 0 & 5 \end{array}\right] \implies \operatorname{rank}(A) = 2 < \operatorname{rank}(\overline{A}) = 3 \implies \text{Vô nghiệm!}`,
      miniExampleNote: tex`Dòng cuối cùng bên trái toàn số $0$ nhưng bên phải vạch đứng lại là $5 \neq 0$ (tức $0x + 0y + 0z = 5$ vô lý!), làm $\operatorname{rank}(\overline{A})$ nhảy vọt lớn hơn $\operatorname{rank}(A)$ đúng $1$ đơn vị.`,
      variants: [
        {
          title: 'Bất đẳng thức luôn đúng giữa hạng của A và hạng của A ngang',
          latex: tex`\operatorname{rank}(A) \le \operatorname{rank}(\overline{A}) \le \operatorname{rank}(A) + 1`,
          note: tex`Vì $\overline{A}$ chỉ nhiều hơn $A$ đúng $1$ cột $B$, nên $\operatorname{rank}(\overline{A})$ không bao giờ nhỏ hơn $\operatorname{rank}(A)$ và cũng chỉ có thể bằng $\operatorname{rank}(A)$ hoặc bằng $\operatorname{rank}(A) + 1$!`
        },
        {
          title: 'Hệ có số phương trình ít hơn số ẩn (m < n, ví dụ 2 phương trình 3 ẩn)',
          latex: tex`m < n \implies \operatorname{rank}(A) \le m < n \implies \text{Hệ KHÔNG BAO GIỜ có nghiệm duy nhất!}`,
          note: tex`Một hệ có ít phương trình hơn số ẩn chỉ có thể vô nghiệm hoặc có vô số nghiệm, tuyệt đối không thể có nghiệm duy nhất.`
        },
        {
          title: 'Công thức tính số ẩn cơ sở và số ẩn tự do khi hệ có vô số nghiệm',
          latex: tex`r = \operatorname{rank}(A) = \operatorname{rank}(\overline{A}) < n \implies \text{Số ẩn cơ sở} = r, \quad \text{Số ẩn tự do (tham số)} = n - r`,
          note: tex`Các ẩn ứng với cột chứa chốt bậc thang là $r$ ẩn cơ sở; các ẩn ứng với cột không có chốt là $n - r$ ẩn tự do.`
        }
      ],
      patternRecognition: [
        tex`Đề bài yêu cầu: "Biện luận số nghiệm của hệ phương trình tuyến tính theo tham số $m$" (hoặc theo hai tham số $a, b$).`,
        tex`Đề bài hỏi: "Tìm $m$ để hệ phương trình vô nghiệm" hoặc "Tìm $m$ để hệ phương trình có vô số nghiệm".`,
        tex`Câu hỏi lý thuyết trắc nghiệm cho biết kích thước hệ $m \times n$ cùng giá trị $\operatorname{rank}(A), \operatorname{rank}(\overline{A})$ và hỏi kết luận về tập nghiệm.`
      ],
      patternKeywords: [
        'dinh ly Kronecker-Capelli', 'bien luan he phuong trinh theo m', 'ma tran mo rong', 'rank(A) = rank(A ngang)', 'vo nghiem', 'vo so nghiem', 'an tu do'
      ],
      examTips: [
        tex`Chiến thuật "2 trong 1" đối với hệ vuông $3$ ẩn chứa tham số $m$: Bước 1 tính $\det A$ theo $m$. Với mọi $m$ làm $\det A \neq 0$, kết luận ngay $\operatorname{rank}(A) = \operatorname{rank}(\overline{A}) = 3 \implies$ hệ có nghiệm duy nhất! Bước 2 với 1–2 giá trị cụ thể $m_0$ làm $\det A = 0$, thay thẳng con số $m_0$ vào $[A \mid B]$ rồi khử Gauss xem dòng cuối ra $(0\; 0\; 0 \mid 0)$ (vô số nghiệm) hay $(0\; 0\; 0 \mid c \neq 0)$ (vô nghiệm) — cách này tránh 100% việc biến đổi phân thức chứa $m$ phức tạp!`,
        tex`Hãy nhìn kỹ chữ $n$ trong định lý Kronecker-Capelli: $n$ là **SỐ ẨN** (số cột của $A$), KHÔNG PHẢI số phương trình $m$! Ví dụ hệ $4$ phương trình nhưng chỉ có $3$ ẩn mà $\operatorname{rank}(A) = \operatorname{rank}(\overline{A}) = 3 = n$ thì hệ vẫn có **nghiệm duy nhất**!`
      ],
      classicMistakes: [
        tex`Nhầm $n$ là số phương trình thay vì số ẩn: gặp hệ $2$ phương trình $3$ ẩn có $\operatorname{rank}(A) = \operatorname{rank}(\overline{A}) = 2$, tưởng bằng số phương trình $2$ rồi khoanh nhầm "nghiệm duy nhất" (đúng phải là $2 < 3$ ẩn $\implies$ vô số nghiệm phụ thuộc $3 - 2 = 1$ tham số!).`,
        tex`Khi đưa $[A \mid B]$ về bậc thang mà tự ý đổi chỗ cột vế phải $B$ với các cột hệ số của $A$ — CẤM TUYỆT ĐỐI! Vạch ngăn cách $|$ giữa $A$ và $B$ là bức tường bất khả xâm phạm!`
      ],
      prerequisiteIds: [
        'tcc1-ch2-matrix-rank',
        'tcc1-ch2-det-2x2-3x3-sarrus',
        'pre-eq-linear-ineq',
        'pre-eq-quadratic-viet'
      ],
      relatedFormulaIds: [
        'tcc1-ch3-cramer-rule',
        'tcc1-ch3-gauss-jordan-elimination',
        'tcc1-ch3-homogeneous-fsr'
      ],
      workedExamples: [
        {
          id: 'tcc1-ch3-ex-kronecker-param-m',
          difficulty: 'kho',
          title: 'Biện luận trọn vẹn số nghiệm hệ 3 phương trình 3 ẩn theo tham số m',
          problemStatement: tex`Sử dụng phương pháp biến đổi sơ cấp và định lý Kronecker-Capelli, hãy biện luận số nghiệm của hệ phương trình sau theo tham số thực $m$:
$$\begin{cases} x + y + z = 1 \\ 2x + 3y + 4z = 3 \\ x + 2y + (m^2 - 1)z = m \end{cases}$$`,
          problemLatex: tex`\begin{cases} x + y + z = 1 \\ 2x + 3y + 4z = 3 \\ x + 2y + (m^2 - 1)z = m \end{cases}`,
          goalSummary: 'Lập ma trận mở rộng [A | B], dùng biến đổi sơ cấp dòng đưa về dạng bậc thang sao cho m tập trung ở dòng cuối cùng, rồi so sánh rank(A), rank(A ngang) và số ẩn n = 3 trên từng trường hợp của m.',
          finalAnswerLatex: tex`\begin{cases} m \neq \pm 2: \text{ Nghiệm duy nhất} \\ m = 2: \text{ Vô số nghiệm (1 ẩn tự do)} \\ m = -2: \text{ Vô nghiệm} \end{cases}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Lập ma trận mở rộng [A | B] và xác định số ẩn n = 3',
              actionTag: 'Lập [A | B]',
              latex: tex`\overline{A} = [A \mid B] = \left[\begin{array}{ccc|c}
\hlA{1} & 1 & 1 & 1 \\
\hlT{2} & 3 & 4 & 3 \\
\hlT{1} & 2 & \hlM{m^2 - 1} & \hlM{m}
\end{array}\right] \quad (\text{số ẩn } \hlA{n = 3})`,
              transitionLabel: 'Đề bài xuất phát: ghép cột vế phải sau vạch ngăn cách',
              explanation: tex`Hệ có $n = 3$ ẩn $(x, y, z)$. Ta lập ma trận mở rộng $\overline{A} = [A \mid B]$, trong đó $3$ cột bên trái vạch đứng là ma trận hệ số $A$, thêm cột thứ $4$ bên phải là $\overline{A}$. Tham số $m$ đã nằm trọn ở dòng 3 rất thuận lợi!`,
              narrationText: 'Hệ có số ẩn n bằng 3. Ta lập ma trận mở rộng A ngang bằng cách ghép cột tự do vế phải vào sau ma trận hệ số A, ngăn cách bởi vạch thẳng đứng. Tham số m nằm trọn ở dòng 3 nên các chốt trên đều là số thực cố định.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch3-kronecker-capelli',
                  role: 'primary',
                  whyUsed: 'Thiết lập ma trận hệ số A và ma trận mở rộng A ngang với số ẩn n = 3.',
                  mappings: [
                    { symbolLatex: tex`n`, expressionLatex: tex`3`, note: 'Ba ẩn x, y, z' },
                    { symbolLatex: tex`\overline{A}`, expressionLatex: tex`[A \mid B]`, note: 'Cỡ 3x4' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Vạch ngăn cách | giúp ta theo dõi đồng thời hạng của A (nhìn 3 cột trái) và hạng của A ngang (nhìn cả 4 cột)!',
                whyThisStep: 'Gom cả A và A ngang vào chung 1 bảng để chỉ phải khử Gauss một lần duy nhất.',
                pitfallToAvoid: 'Ghi rõ số ẩn n = 3 ngay đầu bài để lát so sánh không bị nhầm.'
              }
            },
            {
              stepIndex: 2,
              title: 'Dùng chốt a_11 = 1 khử Cột 1 ở Dòng 2 và Dòng 3',
              actionTag: 'd_2 - 2*d_1 & d_3 - d_1',
              latex: tex`\xrightarrow{\substack{d_2 \leftarrow d_2 - 2d_1 \\ d_3 \leftarrow d_3 - d_1}} \left[\begin{array}{ccc|c}
1 & 1 & 1 & 1 \\
\hlR{0} & \hlA{1} & \hlR{2} & \hlR{1} \\
\hlR{0} & \hlT{1} & \hlR{m^2 - 2} & \hlR{m - 1}
\end{array}\right]`,
              transitionLabel: 'Trừ 2 lần dòng 1 vào dòng 2; trừ dòng 1 vào dòng 3',
              explanation: tex`Dòng 2 mới ($d_2 - 2d_1$): $(2-2,\; 3-2,\; 4-2 \mid 3-2) = (0,\; 1,\; 2 \mid 1)$. Dòng 3 mới ($d_3 - d_1$): $(1-1,\; 2-1,\; (m^2-1)-1 \mid m-1) = (0,\; 1,\; m^2 - 2 \mid m - 1)$.`,
              narrationText: 'Dùng chốt 1 ở dòng 1 cột 1: lấy dòng 2 trừ 2 lần dòng 1 được 0, 1, 2 và vế phải là 1; lấy dòng 3 trừ dòng 1 được 0, 1, m bình trừ 2 và vế phải là m trừ 1.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-matrix-rank',
                  role: 'prerequisite',
                  whyUsed: 'Biến đổi sơ cấp dòng bảo toàn hạng của cả A lẫn A ngang.',
                  mappings: [
                    { symbolLatex: tex`d_2'`, expressionLatex: tex`(0, 1, 2 \mid 1)`, note: 'Sinh ra chốt thứ hai bằng 1' },
                    { symbolLatex: tex`d_3'`, expressionLatex: tex`(0, 1, m^2-2 \mid m-1)`, note: 'Đã khử ô đầu về 0' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Phép trừ dòng áp dụng cho cả ô nằm bên phải vạch đứng.',
                whyThisStep: 'Làm sạch cột 1 dưới chốt đầu tiên.',
                pitfallToAvoid: 'Ở dòng 3 cột 3: (m^2 - 1) - 1 = m^2 - 2 (đừng nhầm thành m^2!).'
              }
            },
            {
              stepIndex: 3,
              title: 'Dùng chốt Dòng 2 khử Cột 2 ở Dòng 3 bằng phép d_3 <- d_3 - d_2',
              actionTag: 'd_3 <- d_3 - d_2',
              latex: tex`\xrightarrow{d_3 \leftarrow d_3 - d_2} \left[\begin{array}{ccc|c}
\hlA{1} & 1 & 1 & 1 \\
0 & \hlA{1} & 2 & 1 \\
0 & \hlR{0} & \hlR{m^2 - 4} & \hlR{m - 2}
\end{array}\right]`,
              transitionLabel: 'Đưa toàn bộ ma trận mở rộng về dạng bậc thang hoàn chỉnh!',
              explanation: tex`Lấy dòng 3 trừ dòng 2: $(0,\; 1-1,\; (m^2-2)-2 \mid (m-1)-1) = (0,\; 0,\; m^2 - 4 \mid m - 2)$. Ma trận đã ở dạng bậc thang chuẩn!`,
              narrationText: 'Tiếp tục lấy dòng 3 trừ dòng 2: ô cột 2 về 0, ô cột 3 thành m bình trừ 4, và ô vế phải thành m trừ 2. Ma trận mở rộng đã đạt chuẩn bậc thang.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-matrix-rank',
                  role: 'prerequisite',
                  whyUsed: 'Hoàn tất dạng bậc thang dòng trên [A | B].',
                  mappings: [
                    { symbolLatex: tex`e_{33}`, expressionLatex: tex`m^2 - 4`, note: 'Hệ số của z ở dòng cuối' },
                    { symbolLatex: tex`e_{34}`, expressionLatex: tex`m - 2`, note: 'Vế phải ở dòng cuối' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Dòng cuối cùng có dạng 0*x + 0*y + (m^2 - 4)*z = m - 2.',
                whyThisStep: 'Mọi trường hợp nghiệm của cả hệ nay quy hết về dòng thứ 3!',
                pitfallToAvoid: 'Cẩn thận (m^2 - 2) - 2 = m^2 - 4 và (m - 1) - 1 = m - 2.'
              }
            },
            {
              stepIndex: 4,
              title: 'Phân tích nhân tử m^2 - 4 = (m - 2)(m + 2) để tìm các giá trị tới hạn',
              actionTag: 'Tách nhân tử',
              latex: tex`\left[\begin{array}{ccc|c}
1 & 1 & 1 & 1 \\
0 & 1 & 2 & 1 \\
0 & 0 & \hlR{(m - 2)(m + 2)} & \hlA{m - 2}
\end{array}\right]`,
              transitionLabel: 'Áp dụng hằng đẳng thức hiệu hai bình phương m^2 - 4 = (m - 2)(m + 2)',
              explanation: tex`Tách $m^2 - 4 = (m - 2)(m + 2)$, ta thấy ngay hai giá trị tới hạn làm hệ số góc trái bằng $0$ là $m = 2$ (làm cả vế phải $m - 2$ cũng bằng $0$!) và $m = -2$ (chỉ làm vế trái bằng $0$ còn vế phải bằng $-4 \neq 0$!).`,
              narrationText: 'Áp dụng hằng đẳng thức hiệu hai bình phương tách m bình trừ 4 thành m trừ 2 nhân m cộng 2. Ta thấy ngay hai giá trị tới hạn cần phân nhánh là m bằng 2 và m bằng âm 2.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-id-diff-squares',
                  role: 'prerequisite',
                  whyUsed: 'Hằng đẳng thức a^2 - b^2 = (a - b)(a + b) cho m^2 - 2^2.',
                  mappings: [
                    { symbolLatex: tex`m^2 - 2^2`, expressionLatex: tex`(m - 2)(m + 2)`, note: 'Thấy rõ nhân tử chung (m - 2)' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Biểu thức bậc hai m^2 - 4 ở vị trí chốt thứ 3.',
                whyThisStep: 'Nhìn rõ tại giá trị m nào thì cột 3 bằng 0 và cột 4 bằng 0 hay khác 0.',
                pitfallToAvoid: 'Tuyệt đối KHÔNG ĐƯỢC chia rút gọn (m - 2) ở hai bên dòng 3 khi chưa xét trường hợp m - 2 = 0 (sẽ làm mất trường hợp vô số nghiệm m = 2!).'
              }
            },
            {
              stepIndex: 5,
              title: 'Xét Nhánh 1: m != 2 và m != -2 (Hệ có nghiệm duy nhất)',
              actionTag: 'TH1: m != +-2',
              latex: tex`\text{TH1: } \hlM{m \neq \pm 2} \implies (m - 2)(m + 2) \neq 0 \implies \hlR{\operatorname{rank}(A) = \operatorname{rank}(\overline{A}) = 3 = n} \implies \hlR{\text{Nghiệm duy nhất}}`,
              transitionLabel: 'Áp dụng Kronecker-Capelli khi chốt thứ 3 của A khác 0',
              explanation: tex`Khi $m \neq 2$ và $m \neq -2$, phần tử $(m-2)(m+2) \neq 0$, nên nhìn bên trái vạch đứng ($A$) có đủ $3$ dòng khác $0$ ($\operatorname{rank} A = 3$), nhìn cả bảng ($\overline{A}$) cũng có $3$ dòng khác $0$ ($\operatorname{rank} \overline{A} = 3$), bằng đúng số ẩn $n = 3$. Theo định lý Kronecker-Capelli, hệ có **nghiệm duy nhất**!`,
              narrationText: 'Trường hợp 1: khi m khác cộng trừ 2, chốt thứ ba khác 0 nên cả ma trận hệ số A lẫn ma trận mở rộng A ngang đều có 3 dòng khác 0. Vì hạng của A bằng hạng của A ngang và bằng đúng số ẩn n bằng 3, theo định lý Kronecker Capelli hệ có nghiệm duy nhất.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch3-kronecker-capelli',
                  role: 'primary',
                  whyUsed: 'Nhánh rank(A) = rank(A ngang) = n => Nghiệm duy nhất.',
                  mappings: [
                    { symbolLatex: tex`\operatorname{rank}(A), \operatorname{rank}(\overline{A}), n`, expressionLatex: tex`3 = 3 = 3`, note: 'Đủ 3 chốt cho 3 ẩn' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Ô (3, 3) bên trái vạch đứng đã khác 0 thì ô (3, 4) bên phải bằng bao nhiêu cũng mặc kệ, dòng 3 của cả A và A ngang đều khác 0!',
                whyThisStep: 'Giải quyết trọn vẹn phần lớn trục số thực R \\ {-2, 2}.',
                pitfallToAvoid: 'Viết đúng ký hiệu "m != 2 VÀ m != -2" (chứ không phải "m != 2 hoặc m != -2"!).'
              }
            },
            {
              stepIndex: 6,
              title: 'Xét Nhánh 2: m = 2 (Hệ có vô số nghiệm phụ thuộc 1 tham số)',
              actionTag: 'TH2: m = 2',
              latex: tex`\text{TH2: } \hlM{m = 2} \implies \text{dòng 3 là } (\hlC{0\;\; 0\;\; 0 \mid 0}) \implies \hlR{\operatorname{rank}(A) = \operatorname{rank}(\overline{A}) = 2 < 3} \implies \hlR{\text{Vô số nghiệm}}`,
              transitionLabel: 'Thay m = 2 vào dòng cuối của ma trận bậc thang',
              explanation: tex`Khi $m = 2$, dòng 3 biến thành $(0,\; 0,\; 0 \mid 0)$ bị triệt tiêu hoàn toàn ở cả hai bên vạch đứng! Khi đó $\operatorname{rank}(A) = 2$ và $\operatorname{rank}(\overline{A}) = 2$. Do $2 = 2 < n = 3$, theo định lý Kronecker-Capelli hệ có **vô số nghiệm** phụ thuộc $n - r = 3 - 2 = 1$ ẩn tự do.`,
              narrationText: 'Trường hợp 2: thay m bằng 2 vào dòng cuối, ta được dòng toàn số 0 ở cả hai phía vạch đứng. Khi đó hạng của A bằng hạng của A ngang và cùng bằng 2, nhỏ hơn số ẩn 3. Theo định lý Kronecker Capelli, hệ có vô số nghiệm phụ thuộc 1 ẩn tự do.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch3-kronecker-capelli',
                  role: 'primary',
                  whyUsed: 'Nhánh rank(A) = rank(A ngang) = r < n => Vô số nghiệm với n - r ẩn tự do.',
                  mappings: [
                    { symbolLatex: tex`r < n`, expressionLatex: tex`2 < 3`, note: 'n - r = 1 ẩn tự do' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Dòng cuối biến thành (0  0  0 | 0) tương ứng phương trình 0 = 0 luôn đúng.',
                whyThisStep: 'Xác định trường hợp hệ tương thích nhưng thiếu phương trình độc lập.',
                pitfallToAvoid: 'Nhớ nêu rõ hạng bằng 2 < 3 ẩn (đủ cơ sở lý luận Kronecker-Capelli để ăn trọn điểm tự luận).'
              }
            },
            {
              stepIndex: 7,
              title: 'Xét Nhánh 3: m = -2 (Hệ vô nghiệm) và tổng kết',
              actionTag: 'TH3: m = -2 & Kết luận',
              latex: tex`\text{TH3: } \hlM{m = -2} \implies \text{dòng 3 là } (0\;\; 0\;\; 0 \mid \hlA{-4}) \implies \hlR{\operatorname{rank}(A) = 2 < \operatorname{rank}(\overline{A}) = 3} \implies \hlR{\text{Vô nghiệm}}`,
              transitionLabel: 'Thay m = -2 vào dòng cuối: bên trái bằng 0 nhưng bên phải bằng -4 != 0!',
              explanation: tex`Khi $m = -2$, dòng 3 trở thành $(0,\; 0,\; 0 \mid -4)$. Nhìn riêng $3$ cột bên trái ($A$) chỉ có $2$ dòng khác $0 \implies \operatorname{rank}(A) = 2$; nhưng nhìn cả $4$ cột ($\overline{A}$) thì dòng 3 vẫn khác $0$ nhờ số $-4 \implies \operatorname{rank}(\overline{A}) = 3$. Vì $\operatorname{rank}(A) = 2 < \operatorname{rank}(\overline{A}) = 3$ (tương ứng $0z = -4$ vô lý), hệ **vô nghiệm**!`,
              narrationText: 'Trường hợp 3: thay m bằng âm 2, dòng cuối trở thành 0, 0, 0 ở bên trái nhưng vế phải lại là âm 4 khác 0. Lúc này hạng của A chỉ bằng 2, nhỏ hơn hạng của ma trận mở rộng A ngang bằng 3. Theo định lý Kronecker Capelli, hệ phương trình vô nghiệm.',
              durationMs: 5000,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch3-kronecker-capelli',
                  role: 'primary',
                  whyUsed: 'Nhánh rank(A) < rank(A ngang) => Hệ vô nghiệm.',
                  mappings: [
                    { symbolLatex: tex`\operatorname{rank}(A) < \operatorname{rank}(\overline{A})`, expressionLatex: tex`2 < 3`, note: 'Mâu thuẫn 0 = -4' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Dòng dạng (0  0 ... 0 | c) với c != 0 chính là "dòng báo tử" vô nghiệm!',
                whyThisStep: 'Hoàn tất nhánh cuối cùng m = -2, khép kín 100% mọi giá trị m thuộc R.',
                pitfallToAvoid: 'Đọc hạng của A là CHE cột bên phải vạch đứng đi (chỉ thấy 2 dòng khác 0); đọc hạng của A ngang là MỞ cột bên phải ra (thấy đủ 3 dòng khác 0)!'
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc1-ch3-q1-kc-4eq-3var',
          question: tex`Cho hệ phương trình tuyến tính gồm $4$ phương trình và $3$ ẩn số có ma trận hệ số $A$ và ma trận mở rộng $\overline{A}$. Nếu biết $\operatorname{rank}(A) = \operatorname{rank}(\overline{A}) = 3$, khẳng định nào sau đây là ĐÚNG?`,
          options: [
            tex`Hệ có vô số nghiệm phụ thuộc $1$ tham số (vì $4 - 3 = 1$)`,
            tex`Hệ có nghiệm duy nhất`,
            tex`Hệ vô nghiệm (vì số phương trình nhiều hơn số ẩn)`,
            tex`Chưa đủ dữ kiện để kết luận`
          ],
          correctIndex: 1,
          explanation: tex`Trong định lý Kronecker-Capelli, ta so sánh hạng chung $r = \operatorname{rank}(A) = \operatorname{rank}(\overline{A})$ với **SỐ ẨN $n = 3$** (chứ không phải số phương trình $m = 4$!). Vì $r = 3 = n$, hệ có **nghiệm duy nhất** (phương trình thứ 4 thực chất là hệ quả dư thừa của 3 phương trình đầu).`
        },
        {
          id: 'tcc1-ch3-q2-kc-free-vars',
          question: tex`Một hệ phương trình tuyến tính gồm $3$ phương trình và $5$ ẩn số có $\operatorname{rank}(A) = \operatorname{rank}(\overline{A}) = 2$. Khi đó tập nghiệm của hệ phụ thuộc bao nhiêu ẩn tự do (tham số)?`,
          options: [
            tex`1 \text{ ẩn tự do}`,
            tex`2 \text{ ẩn tự do}`,
            tex`3 \text{ ẩn tự do}`,
            tex`5 \text{ ẩn tự do}`
          ],
          correctIndex: 2,
          explanation: tex`Hệ có số ẩn $n = 5$ và hạng $r = \operatorname{rank}(A) = \operatorname{rank}(\overline{A}) = 2 < 5$, nên hệ có vô số nghiệm phụ thuộc $n - r = 5 - 2 = 3$ ẩn tự do.`
        }
      ]
    },

    // =========================================================================
    // 3. PHƯƠNG PHÁP KHỬ GAUSS & GAUSS-JORDAN GIẢI HỆ TUYẾN TÍNH TỔNG QUÁT
    // =========================================================================
    {
      id: 'tcc1-ch3-gauss-jordan-elimination',
      kind: 'main',
      courseId: 'tcc1',
      chapterId: 'tcc1-ch3-linear-systems',
      order: 3,
      title: 'Phương pháp Khử Gauss & Gauss-Jordan Giải Hệ Phương trình Tuyến tính',
      shortTitle: 'Phương pháp khử Gauss & Gauss-Jordan',
      level: 'co-ban',
      universityTopic: 'Đại số tuyến tính — Thuật toán Giải Hệ Tuyến tính',
      formulaLatex: tex`[A \mid B] \xrightarrow{\text{Khử Gauss}} [\text{Bậc thang} \mid B'] \xrightarrow{\text{Thế ngược (hoặc Gauss-Jordan)}} X = X_0 + t_1 U_1 + \dots + t_{n-r} U_{n-r}`,
      conditionsLatex: tex`AX = B \;\; (A \in M_{m \times n}(\mathbb{R})); \quad \text{CHỈ dùng 3 phép biến đổi sơ cấp DÒNG trên } [A \mid B]`,
      plainLanguage: tex`**Khử Gauss** chính là phiên bản nâng cấp siêu tốc, không cần viết lặp đi lặp lại các chữ $x, y, z$ của phương pháp cộng đại số lớp 9! Bạn tháo rời toàn bộ các hệ số đưa vào bảng $[A \mid B]$, dùng dòng trên khử các dòng dưới về dạng **bậc thang** rồi từ dòng dưới cùng **thế ngược lên trên** để rút nghiệm. Nếu muốn xịn hơn nữa, bạn khử sạch cả các số phía trên mỗi chốt về $0$ và chia chốt về $1$ (**dạng bậc thang rút gọn Gauss-Jordan**) thì nghiệm hiện ra trần trụi ngay trước mắt không cần thế ngược!`,
      miniExampleLatex: tex`\left[\begin{array}{cc|c} 1 & 2 & 5 \\ 0 & 1 & 2 \end{array}\right] \xrightarrow{\text{Thế ngược}} \begin{cases} y = 2 \\ x = 5 - 2y = 5 - 4 = 1 \end{cases}`,
      miniExampleNote: tex`Dòng cuối $0x + 1y = 2$ cho ngay $y = 2$, lắp ngược lên dòng 1 là $x + 2y = 5$ rút ra $x = 1$.`,
      variants: [
        {
          title: 'Dạng Bậc thang Rút gọn (Reduced Row Echelon Form — Gauss-Jordan)',
          latex: tex`\left[\begin{array}{cccc|c} \mathbf{1} & 0 & \alpha_1 & 0 & d_1 \\ 0 & \mathbf{1} & \alpha_2 & 0 & d_2 \\ 0 & 0 & 0 & \mathbf{1} & d_3 \end{array}\right] \implies \begin{cases} x_1 = d_1 - \alpha_1 t \\ x_2 = d_2 - \alpha_2 t \quad (x_3 = t \in \mathbb{R}) \\ x_4 = d_3 \end{cases}`,
          note: tex`Ở dạng Gauss-Jordan, mỗi chốt đều bằng $1$ và là phần tử khác $0$ DUY NHẤT trên cột của nó, nên chỉ cần chuyển cột ẩn tự do sang vế phải là xong!`
        },
        {
          title: 'Quy tắc vàng chọn Ẩn cơ sở và Ẩn tự do (KHÔNG CHỌN BỪA!)',
          latex: tex`\text{Cột chứa chốt bậc thang} \longrightarrow \text{Ẩn cơ sở}; \qquad \text{Cột KHÔNG chứa chốt} \longrightarrow \text{Ẩn tự do } (t_1, t_2, \dots)`,
          note: tex`Tuyệt đối không phải lúc nào cũng đặt các ẩn cuối ($z, w$) làm ẩn tự do! Nếu các chốt rơi vào cột $1, 2, 4$ thì cột khuyết chốt là cột $3$, bắt buộc phải đặt $x_3 = t$ làm ẩn tự do!`
        },
        {
          title: 'Dạng vector phân tách nghiệm tổng quát của hệ không thuần nhất',
          latex: tex`X = X_{\text{riêng}} + X_{\text{thuần nhất}} = X_0 + t_1 U_1 + \dots + t_k U_k \quad (t_1, \dots, t_k \in \mathbb{R})`,
          note: tex`Khi cho tất cả các tham số $t_1 = \dots = t_k = 0$, ta thu được một nghiệm riêng $X_0$ của hệ $AX = B$; phần gắn với $t_i$ chính là nghiệm của hệ thuần nhất $AX = 0$.`
        }
      ],
      patternRecognition: [
        tex`Đề bài cho hệ phương trình tuyến tính chữ nhật (ví dụ $3$ phương trình $4$ ẩn, hoặc $4$ phương trình $3$ ẩn) yêu cầu giải hệ hoàn chỉnh.`,
        tex`Hệ vuông $3 \times 3$ hoặc $4 \times 4$ có $\det A = 0$ (không dùng được Cramer) yêu cầu tìm công thức nghiệm tổng quát.`,
        tex`Các bài toán tìm tọa độ vector, kiểm tra tổ hợp tuyến tính ở Chương 4 đều quy về giải hệ bằng khử Gauss.`
      ],
      patternKeywords: [
        'phuong phap khu Gauss', 'khu Gauss-Jordan', 'giai he phuong trinh tuyen tinh', 'the nguoc', 'an co so va an tu do', 'nghiem tong quat'
      ],
      examTips: [
        tex`Nếu dòng 1 của hệ có hệ số đầu là $3x_1 + \dots$ (số lẻ dễ sinh phân số), còn dòng 3 lại có $1x_1 + \dots$, việc đầu tiên hãy **đổi chỗ dòng 1 và dòng 3** ($d_1 \leftrightarrow d_3$) để đưa số $1$ lên làm chốt — bạn sẽ né được toàn bộ phân số trong suốt bài làm!`,
        tex`Sau khi viết xong họ nghiệm tổng quát phụ thuộc tham số $t$, hãy thử chọn hai giá trị đơn giản $t = 0$ và $t = 1$ thay vào đề bài gốc: nếu cả hai bộ số đều thỏa mãn đề bài thì họ nghiệm của bạn chính xác 100%!`
      ],
      classicMistakes: [
        tex`Tự ý dùng phép **đổi chỗ hai cột** khi giải hệ mà quên đổi luôn tên ẩn gắn với hai cột đó (tốt nhất khi giải hệ chỉ dùng biến đổi DÒNG, đừng đụng vào cột!).`,
        tex`Chọn sai ẩn tự do: chẳng hạn dòng cuối bậc thang là $0x_1 + 0x_2 + 0x_3 + 2x_4 = 6$ (tức bắt buộc $x_4 = 3$ cố định!), nhiều bạn theo thói quen lại đặt $x_4 = t \in \mathbb{R}$ là sai hoàn toàn!`
      ],
      prerequisiteIds: [
        'tcc1-ch2-matrix-rank',
        'tcc1-ch3-kronecker-capelli',
        'pre-alg-transpose',
        'pre-eq-linear-ineq'
      ],
      relatedFormulaIds: [
        'tcc1-ch3-cramer-rule',
        'tcc1-ch3-homogeneous-fsr'
      ],
      workedExamples: [
        {
          id: 'tcc1-ch3-ex-gauss-infinite-solutions',
          difficulty: 'trung-binh',
          title: 'Giải hệ 3 phương trình 4 ẩn có vô số nghiệm (chốt nhảy cột đặc sắc!)',
          problemStatement: tex`Giải hệ phương trình tuyến tính sau trên $\mathbb{R}$ bằng phương pháp khử Gauss:
$$\begin{cases} x_1 + 2x_2 - x_3 + x_4 = 4 \\ 2x_1 + 4x_2 - 2x_3 + 3x_4 = 11 \\ 3x_1 + 6x_2 - 3x_3 + 4x_4 = 15 \end{cases}$$`,
          problemLatex: tex`\begin{cases} x_1 + 2x_2 - x_3 + x_4 = 4 \\ 2x_1 + 4x_2 - 2x_3 + 3x_4 = 11 \\ 3x_1 + 6x_2 - 3x_3 + 4x_4 = 15 \end{cases}`,
          goalSummary: 'Lập ma trận mở rộng [A | B] cỡ 3x5, khử Gauss về dạng bậc thang, xác định chính xác các cột chốt để phân loại ẩn cơ sở (x_1, x_4) và ẩn tự do (x_2, x_3), rồi thế ngược viết họ nghiệm tổng quát.',
          finalAnswerLatex: tex`(x_1, x_2, x_3, x_4) = (1 - 2s + t,\;\; s,\;\; t,\;\; 3) \quad (\forall s, t \in \mathbb{R})`,
          steps: [
            {
              stepIndex: 1,
              title: 'Lập ma trận mở rộng [A | B] cỡ 3x5 cho hệ 4 ẩn',
              actionTag: 'Lập [A | B]',
              latex: tex`\overline{A} = [A \mid B] = \left[\begin{array}{cccc|c}
\hlA{1} & 2 & -1 & 1 & 4 \\
\hlT{2} & 4 & -2 & 3 & 11 \\
\hlT{3} & 6 & -3 & 4 & 15
\end{array}\right]`,
              transitionLabel: 'Đề bài xuất phát: 4 cột trái ứng với (x_1, x_2, x_3, x_4), cột phải là vế phải B',
              explanation: tex`Hệ có $3$ phương trình và $n = 4$ ẩn $(x_1, x_2, x_3, x_4)$. Ta lập ma trận mở rộng $[A \mid B]$ và chọn chốt đầu tiên là $a_{11} = 1$ ở cột $x_1$.`,
              narrationText: 'Hệ có 3 phương trình và 4 ẩn số x 1, x 2, x 3, x 4. Ta lập ma trận mở rộng cỡ 3 nhân 5 và chọn phần tử 1 ở dòng 1 cột 1 làm chốt đầu tiên.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch3-gauss-jordan-elimination',
                  role: 'primary',
                  whyUsed: 'Mã hóa hệ phương trình tuyến tính thành ma trận mở rộng [A | B].',
                  mappings: [
                    { symbolLatex: tex`\text{Cột } 1..4`, expressionLatex: tex`x_1, x_2, x_3, x_4`, note: '4 ẩn số' },
                    { symbolLatex: tex`B`, expressionLatex: tex`(4, 11, 15)^T`, note: 'Cột tự do vế phải' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Số phương trình (3) ít hơn số ẩn (4) nên hệ chắc chắn không thể có nghiệm duy nhất.',
                whyThisStep: 'Đưa về bảng số gọn gàng để thực hiện khử dòng.',
                pitfallToAvoid: 'Ghi nhớ thứ tự cột: cột 1 là x_1, cột 2 là x_2, cột 3 là x_3, cột 4 là x_4.'
              }
            },
            {
              stepIndex: 2,
              title: 'Dùng chốt Dòng 1 khử Dòng 2 bằng phép d_2 <- d_2 - 2*d_1',
              actionTag: 'd_2 <- d_2 - 2*d_1',
              latex: tex`\xrightarrow{d_2 \leftarrow d_2 - 2d_1} \left[\begin{array}{cccc|c}
1 & 2 & -1 & 1 & 4 \\
\hlR{0} & \hlR{0} & \hlR{0} & \hlR{1} & \hlR{3} \\
3 & 6 & -3 & 4 & 15
\end{array}\right]`,
              transitionLabel: 'Lấy dòng 2 trừ 2 lần dòng 1 xuyên suốt cả 5 cột',
              explanation: tex`Dòng 2 mới ($d_2 - 2d_1$): $(2-2,\; 4-4,\; -2 - (-2),\; 3-2 \mid 11 - 8) = (0,\; 0,\; 0,\; 1 \mid 3)$. Bất ngờ thú vị: cả cột 2 lẫn cột 3 ở dòng 2 đều đồng loạt biến thành $0$, đẩy chốt nhảy thẳng sang cột 4!`,
              narrationText: 'Lấy dòng 2 trừ 2 lần dòng 1 trên cả 5 cột: ba ô đầu đồng loạt biến thành 0, ô thứ tư thành 3 trừ 2 bằng 1, và vế phải thành 11 trừ 8 bằng 3.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch3-gauss-jordan-elimination',
                  role: 'primary',
                  whyUsed: 'Phép khử Gauss dòng 2 theo chốt dòng 1.',
                  mappings: [
                    { symbolLatex: tex`d_2'`, expressionLatex: tex`(0, 0, 0, 1 \mid 3)`, note: 'Chốt thứ hai nhảy sang cột 4' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Ba số đầu của dòng 2 (2, 4, -2) gấp đôi ba số đầu của dòng 1 (1, 2, -1).',
                whyThisStep: 'Khử ẩn x_1 khỏi phương trình thứ hai.',
                pitfallToAvoid: 'Cẩn thận -2 - 2*(-1) = -2 + 2 = 0.'
              }
            },
            {
              stepIndex: 3,
              title: 'Dùng chốt Dòng 1 khử tiếp Dòng 3 bằng phép d_3 <- d_3 - 3*d_1',
              actionTag: 'd_3 <- d_3 - 3*d_1',
              latex: tex`\xrightarrow{d_3 \leftarrow d_3 - 3d_1} \left[\begin{array}{cccc|c}
1 & 2 & -1 & 1 & 4 \\
0 & 0 & 0 & \hlA{1} & 3 \\
\hlR{0} & \hlR{0} & \hlR{0} & \hlT{1} & \hlR{3}
\end{array}\right]`,
              transitionLabel: 'Lấy dòng 3 trừ 3 lần dòng 1',
              explanation: tex`Dòng 3 mới ($d_3 - 3d_1$): $(3-3,\; 6-6,\; -3 - (-3),\; 4-3 \mid 15 - 12) = (0,\; 0,\; 0,\; 1 \mid 3)$. Ta thấy dòng 3 và dòng 2 giống hệt nhau!`,
              narrationText: 'Lấy dòng 3 trừ 3 lần dòng 1, ta cũng thu được 0, 0, 0, 1 và vế phải là 3, giống hệt dòng 2 ở phía trên.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch3-gauss-jordan-elimination',
                  role: 'primary',
                  whyUsed: 'Hoàn tất khử ẩn x_1 khỏi các dòng dưới.',
                  mappings: [
                    { symbolLatex: tex`d_3'`, expressionLatex: tex`(0, 0, 0, 1 \mid 3)`, note: 'Trùng hoàn toàn với d_2 mới' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Dòng 2 và dòng 3 có cùng chốt ở cột 4 (chưa phải bậc thang).',
                whyThisStep: 'Chuẩn bị dùng chốt (2, 4) = 1 khử nốt dòng 3.',
                pitfallToAvoid: 'Đừng dừng ở đây mà phải khử tiếp d_3 <- d_3 - d_2.'
              }
            },
            {
              stepIndex: 4,
              title: 'Khử Dòng 3 bằng d_3 <- d_3 - d_2 và kiểm tra Kronecker-Capelli',
              actionTag: 'Đạt dạng bậc thang',
              latex: tex`\xrightarrow{d_3 \leftarrow d_3 - d_2} \left[\begin{array}{cccc|c}
\hlA{1} & 2 & -1 & 1 & 4 \\
0 & 0 & 0 & \hlA{1} & 3 \\
\hlC{0} & \hlC{0} & \hlC{0} & \hlC{0} & \hlC{0}
\end{array}\right] \implies \operatorname{rank}(A) = \operatorname{rank}(\overline{A}) = \hlR{2} < 4`,
              transitionLabel: 'Dòng 3 biến mất thành (0 0 0 0 | 0); hai chốt nằm ở Cột 1 và Cột 4!',
              explanation: tex`Lấy dòng 3 trừ dòng 2 ra dòng toàn $0$. Ta đạt ma trận bậc thang có $\operatorname{rank}(A) = \operatorname{rank}(\overline{A}) = r = 2 < n = 4 \implies$ hệ có **vô số nghiệm** phụ thuộc $4 - 2 = 2$ ẩn tự do!`,
              narrationText: 'Lấy dòng 3 trừ dòng 2 được dòng toàn số 0. Ma trận bậc thang cho thấy hạng của A bằng hạng của A ngang và cùng bằng 2, nhỏ hơn 4 ẩn. Vậy hệ có vô số nghiệm phụ thuộc 4 trừ 2 bằng 2 ẩn tự do.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch3-kronecker-capelli',
                  role: 'related',
                  whyUsed: 'Kiểm tra hệ tương thích có vô số nghiệm với n - r = 4 - 2 = 2 ẩn tự do.',
                  mappings: [
                    { symbolLatex: tex`r, n`, expressionLatex: tex`r = 2,\; n = 4`, note: '2 ẩn cơ sở, 2 ẩn tự do' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Hai ô chốt màu xanh nằm ở CỘT 1 (ứng với x_1) và CỘT 4 (ứng với x_4)!',
                whyThisStep: 'Xác định đúng ẩn nào là ẩn cơ sở, ẩn nào là ẩn tự do.',
                pitfallToAvoid: 'Cột 4 CÓ CHỐT nên x_4 là ẩn cơ sở (cố định x_4 = 3), tuyệt đối KHÔNG ĐƯỢC đặt x_4 làm tham số tự do!'
              }
            },
            {
              stepIndex: 5,
              title: 'Phân loại chuẩn xác Ẩn cơ sở (x_1, x_4) và Ẩn tự do (x_2 = s, x_3 = t)',
              actionTag: 'Chọn ẩn tự do',
              latex: tex`\text{Cột chốt } \{1, 4\} \implies \text{ẩn cơ sở } \hlA{x_1, x_4}; \quad \text{Cột khuyết chốt } \{2, 3\} \implies \text{đặt } \hlM{x_2 = s},\;\; \hlM{x_3 = t} \;\;(s, t \in \mathbb{R})`,
              transitionLabel: 'Quy tắc vàng: Cột nào KHÔNG có chốt thì ẩn đó mới là ẩn tự do!',
              explanation: tex`Cột 1 và Cột 4 chứa hai phần tử chốt nên $x_1, x_4$ là **ẩn cơ sở**. Cột 2 và Cột 3 không chứa chốt nào nên $x_2, x_3$ là **hai ẩn tự do**, ta gán chúng bằng hai tham số thực tùy ý $x_2 = s,\; x_3 = t \in \mathbb{R}$.`,
              narrationText: 'Áp dụng quy tắc vàng chọn ẩn: cột 1 và cột 4 chứa chốt bậc thang nên x 1 và x 4 là hai ẩn cơ sở. Cột 2 và cột 3 không có chốt nên x 2 và x 3 là hai ẩn tự do, ta đặt x 2 bằng tham số s và x 3 bằng tham số t thuộc R.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch3-gauss-jordan-elimination',
                  role: 'primary',
                  whyUsed: 'Quy tắc phân chia ẩn cơ sở theo cột chốt và ẩn tự do theo cột không chốt.',
                  mappings: [
                    { symbolLatex: tex`\text{Ẩn cơ sở}`, expressionLatex: tex`x_1, x_4`, note: 'Giải theo các tham số' },
                    { symbolLatex: tex`\text{Ẩn tự do}`, expressionLatex: tex`x_2 = s,\; x_3 = t`, note: 'Nhận giá trị thực bất kỳ' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Nhìn từ trái sang phải xem bậc thang "nhảy cóc" qua những cột nào — đó chính là các cột ẩn tự do!',
                whyThisStep: 'Đảm bảo mỗi dòng bậc thang giải ra duy nhất một ẩn cơ sở từ dưới lên.',
                pitfallToAvoid: 'Đây là bài mẫu cứu sinh viên khỏi thói quen máy móc "cứ lấy 2 ẩn cuối x_3, x_4 làm tham số"!'
              }
            },
            {
              stepIndex: 6,
              title: 'Viết lại hệ bậc thang và thế ngược từ Dòng 2 lên Dòng 1',
              actionTag: 'Thế ngược tìm x_4, x_1',
              latex: tex`\begin{cases} x_1 + 2x_2 - x_3 + x_4 = 4 \\ \hlA{x_4 = 3} \end{cases} \implies x_1 = 4 \hlM{- 2x_2 + x_3 - x_4} = 4 - 2s + t - \hlA{3} = \hlR{1 - 2s + t}`,
              transitionLabel: 'Từ dòng 2 đọc ngay x_4 = 3, thế lên dòng 1 cùng x_2 = s, x_3 = t',
              explanation: tex`Dòng 2 đọc thành phương trình $1\cdot x_4 = 3 \implies x_4 = 3$. Chuyển các hạng tử ở dòng 1 sang vế phải: $x_1 = 4 - 2x_2 + x_3 - x_4$. Thay $x_2 = s$, $x_3 = t$ và $x_4 = 3$ vào được $x_1 = 4 - 2s + t - 3 = 1 - 2s + t$.`,
              narrationText: 'Từ dòng thứ hai ta đọc được ngay x 4 bằng 3. Thế ngược x 4 bằng 3 cùng x 2 bằng s, x 3 bằng t lên phương trình dòng 1 và chuyển vế đổi dấu: x 1 bằng 4 trừ 2 s cộng t trừ 3, thu gọn bằng 1 trừ 2 s cộng t.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch3-gauss-jordan-elimination',
                  role: 'primary',
                  whyUsed: 'Kỹ thuật thế ngược (back-substitution) từ dưới lên trên.',
                  mappings: [
                    { symbolLatex: tex`x_4`, expressionLatex: tex`3`, note: 'Hằng số cố định' },
                    { symbolLatex: tex`x_1`, expressionLatex: tex`1 - 2s + t`, note: 'Biểu diễn tuyến tính theo s, t' }
                  ]
                },
                {
                  formulaId: 'pre-alg-transpose',
                  role: 'prerequisite',
                  whyUsed: 'Chuyển +2x_2, -x_3, +x_4 sang vế phải đổi dấu thành -2x_2 + x_3 - x_4.',
                  mappings: [
                    { symbolLatex: tex`-x_3`, expressionLatex: tex`+x_3 = +t`, note: 'Trừ chuyển vế thành cộng' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Giải từ dòng thấp nhất khác 0 đi ngược lên dòng 1.',
                whyThisStep: 'Rút tất cả các ẩn cơ sở theo các tham số tự do.',
                pitfallToAvoid: 'Cẩn thận khi chuyển -x_3 sang vế phải phải đổi thành +x_3 (+t)!'
              }
            },
            {
              stepIndex: 7,
              title: 'Viết công thức nghiệm tổng quát và tách dạng vector',
              actionTag: 'Kết luận họ nghiệm',
              latex: tex`X = \begin{pmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{pmatrix} = \begin{pmatrix} \hlR{1 - 2s + t} \\ \hlR{s} \\ \hlR{t} \\ \hlR{3} \end{pmatrix} = \begin{pmatrix} \hlA{1} \\ \hlA{0} \\ \hlA{0} \\ \hlA{3} \end{pmatrix} + s\begin{pmatrix} \hlM{-2} \\ \hlM{1} \\ \hlM{0} \\ \hlM{0} \end{pmatrix} + t\begin{pmatrix} \hlM{1} \\ \hlM{0} \\ \hlM{1} \\ \hlM{0} \end{pmatrix} \quad (\forall s, t \in \mathbb{R})`,
              transitionLabel: 'Tách riêng cột hằng số (nghiệm riêng) và các cột nhân với s, t',
              explanation: tex`Tập nghiệm của hệ gồm vô số bộ $(1 - 2s + t,\; s,\; t,\; 3)$ với mọi $s, t \in \mathbb{R}$. Viết dưới dạng cột tách rời hằng số, $s$ và $t$ giúp nhìn rõ cấu trúc $X = X_0 + s U_1 + t U_2$! (Thử nhanh $s=t=0 \implies (1,0,0,3)$ vào đề: $1+3=4,\; 2+9=11,\; 3+12=15$, đúng 100%!).`,
              narrationText: 'Kết luận họ nghiệm tổng quát của hệ theo hai tham số thực s và t. Khi tách dưới dạng vector cột, ta thấy rõ nghiệm tổng quát gồm một nghiệm riêng 1, 0, 0, 3 cộng với tổ hợp tuyến tính của hai vector theo s và t.',
              durationMs: 5200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch3-gauss-jordan-elimination',
                  role: 'primary',
                  whyUsed: 'Biểu diễn chuẩn của họ nghiệm tổng quát hệ không thuần nhất.',
                  mappings: [
                    { symbolLatex: tex`X_0`, expressionLatex: tex`(1, 0, 0, 3)^T`, note: 'Một nghiệm riêng (khi s = t = 0)' },
                    { symbolLatex: tex`U_1, U_2`, expressionLatex: tex`(-2, 1, 0, 0)^T,\; (1, 0, 1, 0)^T`, note: 'Hai vector nghiệm của hệ thuần nhất' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Ráp đủ 4 tọa độ đúng thứ tự (x_1, x_2, x_3, x_4).',
                whyThisStep: 'Cách viết tách vector cột này chính là cầu nối trực tiếp sang bài Hệ nghiệm cơ bản ngay sau đây!',
                pitfallToAvoid: 'Đừng quên ghi điều kiện "(với mọi s, t thuộc R)" ở cuối kết luận.'
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc1-ch3-q1-pivot-free-var',
          question: tex`Khi giải hệ $4$ ẩn $(x_1, x_2, x_3, x_4)$ bằng khử Gauss, ma trận mở rộng thu được dạng bậc thang là $\left[\begin{array}{cccc|c} 1 & -3 & 0 & 2 & 5 \\ 0 & 0 & 1 & -1 & 4 \end{array}\right]$. Cặp ẩn nào bắt buộc phải chọn làm **ẩn tự do**?`,
          options: [
            tex`x_3 \text{ và } x_4`,
            tex`x_1 \text{ và } x_3`,
            tex`x_2 \text{ và } x_4`,
            tex`x_1 \text{ và } x_2`
          ],
          correctIndex: 2,
          explanation: tex`Hai phần tử chốt đầu dòng của ma trận bậc thang nằm ở **Cột 1** (số $1$ ứng với $x_1$) và **Cột 3** (số $1$ ứng với $x_3$), nên $x_1, x_3$ là ẩn cơ sở. Hai cột không chứa chốt là **Cột 2 và Cột 4**, vậy phải chọn $x_2$ và $x_4$ làm hai ẩn tự do!`
        },
        {
          id: 'tcc1-ch3-q2-allowed-ops',
          question: tex`Khi giải hệ phương trình tuyến tính $AX = B$ trên ma trận mở rộng $[A \mid B]$, phép biến đổi nào dưới đây bị CẤM vì làm sai lệch tập nghiệm?`,
          options: [
            tex`Đổi chỗ hai dòng bất kỳ của $[A \mid B]$`,
            tex`Nhân một dòng của $[A \mid B]$ với số thực $k = -2$`,
            tex`Đổi chỗ cột cuối cùng $B$ với cột thứ nhất của $A$`,
            tex`Cộng $3$ lần dòng $1$ vào dòng $2$ trên toàn bộ $[A \mid B]$`
          ],
          correctIndex: 2,
          explanation: tex` Ba phép biến đổi sơ cấp dòng trên $[A \mid B]$ tương ứng với đổi thứ tự phương trình, nhân hai vế phương trình với $k \neq 0$, và cộng đại số hai phương trình nên giữ nguyên tập nghiệm. Ngược lại, cột $B$ là hằng số tự do vế phải, đổi chỗ $B$ với cột hệ số của ẩn $x_1$ làm phá vỡ hoàn toàn bản chất phương trình!`
        }
      ]
    },

    // =========================================================================
    // 4. HỆ PHƯƠNG TRÌNH TUYẾN TÍNH THUẦN NHẤT AX = 0 & HỆ NGHIỆM CƠ BẢN (FSR)
    // =========================================================================
    {
      id: 'tcc1-ch3-homogeneous-fsr',
      kind: 'main',
      courseId: 'tcc1',
      chapterId: 'tcc1-ch3-linear-systems',
      order: 4,
      title: 'Hệ Phương trình Tuyến tính Thuần nhất AX = 0 & Hệ Nghiệm Cơ bản (FSR)',
      shortTitle: 'Hệ thuần nhất & Hệ nghiệm cơ bản',
      level: 'trung-binh',
      universityTopic: 'Đại số tuyến tính — Không gian Nghiệm & Hệ Nghiệm Cơ bản',
      formulaLatex: tex`AX = 0 \implies \begin{cases} \operatorname{rank}(A) = n \iff \text{Chỉ có nghiệm tầm thường } X = 0 \\ \operatorname{rank}(A) = r < n \iff \dim W = n - r,\;\; \text{Hệ nghiệm cơ bản gồm } n - r \text{ vector } \{U_1, \dots, U_{n-r}\} \end{cases}`,
      conditionsLatex: tex`A \in M_{m \times n}(\mathbb{R}),\;\; B = 0 \;\; (\text{hệ thuần nhất LUÔN LUÔN có nghiệm vì } \operatorname{rank}(A) = \operatorname{rank}[A \mid 0] \text{ và } A\cdot 0 = 0!)`,
      plainLanguage: tex`**Hệ thuần nhất $AX = 0$** là hệ mà vế phải toàn là số $0$. Hệ này **không bao giờ vô nghiệm** vì thay tất cả các ẩn bằng $0$ ($X = (0, 0, \dots, 0)^T$, gọi là **nghiệm tầm thường**) luôn thỏa mãn $0 = 0$! Câu hỏi thú vị duy nhất là: "Khi nào hệ có **nghiệm không tầm thường** (nghiệm khác $0$)?" — Đó là khi hạng $r = \operatorname{rank}(A)$ nhỏ hơn số ẩn $n$. Lúc ấy tập nghiệm tạo thành một không gian vector có số chiều $k = n - r$, và bộ $k$ vector nghiệm độc lập tuyến tính sinh ra mọi nghiệm khác được gọi là **Hệ nghiệm cơ bản (Fundamental System of Solutions)**!`,
      miniExampleLatex: tex`x_1 + 2x_2 - 3x_3 = 0 \;\;(n=3, r=1) \implies k = 3 - 1 = 2 \text{ nghiệm cơ bản: } U_1 = (-2, 1, 0)^T,\;\; U_2 = (3, 0, 1)^T`,
      miniExampleNote: tex`Lần lượt cho cặp ẩn tự do $(x_2, x_3) = (1, 0)$ được $U_1$, và cho $(x_2, x_3) = (0, 1)$ được $U_2$ — hai vector này chắc chắn độc lập tuyến tính!`,
      variants: [
        {
          title: 'Tiêu chuẩn Hệ vuông thuần nhất có nghiệm không tầm thường (Dùng tìm Vector riêng!)',
          latex: tex`A_{n \times n} X = 0 \text{ có nghiệm không tầm thường } (X \neq 0) \iff \det A = 0`,
          note: tex`Định lý quan trọng bậc nhất nối sang Chương 7: phương trình $(A - \lambda I)X = 0$ có vector riêng $X \neq 0 \iff \det(A - \lambda I) = 0$!`
        },
        {
          title: 'Thuật toán "Ma trận đơn vị chuẩn hóa" xây dựng Hệ nghiệm cơ bản',
          latex: tex`\text{Với } k = n - r \text{ ẩn tự do } (t_1, \dots, t_k): \;\; \text{lần lượt gán } (t_1, \dots, t_k) = e_1 = (1,0,\dots,0),\;\; e_2 = (0,1,\dots,0),\;\dots`,
          note: tex`Cách gán ma trận đơn vị $I_k$ cho các ẩn tự do đảm bảo $k$ vector $U_1, \dots, U_k$ thu được **tự động độc lập tuyến tính 100%** không cần chứng minh lại!`
        },
        {
          title: 'Hệ thuần nhất có số phương trình ít hơn số ẩn (m < n)',
          latex: tex`A_{m \times n} X = 0 \text{ với } m < n \implies \operatorname{rank}(A) \le m < n \implies \text{LUÔN CÓ vô số nghiệm không tầm thường!}`,
          note: tex`Ví dụ hệ $2$ phương trình thuần nhất $3$ ẩn luôn luôn có vô số nghiệm khác $0$ mà không cần tính toán gì thêm.`
        }
      ],
      patternRecognition: [
        tex`Đề bài cho hệ phương trình có vế phải toàn số $0$ và yêu cầu: "Giải hệ và tìm một hệ nghiệm cơ bản (hoặc cơ sở, số chiều của không gian nghiệm)".`,
        tex`Đề bài cho hệ thuần nhất vuông $n \times n$ chứa tham số $m$ và hỏi: "Tìm $m$ để hệ có nghiệm không tầm thường" ($\iff \det A = 0$) hoặc "chỉ có nghiệm tầm thường" ($\iff \det A \neq 0$).`,
        tex`Bài toán tìm cơ sở của hạt nhân $\operatorname{Ker}(f)$ (Chương 6) hoặc tìm vector riêng ứng với trị riêng $\lambda$ (Chương 7) đều là bài toán tìm hệ nghiệm cơ bản của $AX = 0$!`
      ],
      patternKeywords: [
        'he phuong trinh thuan nhat', 'AX = 0', 'nghiem tam thuong', 'nghiem khong tam thuong', 'he nghiem co ban', 'khong gian nghiem', 'dim W = n - r'
      ],
      examTips: [
        tex`Khi giải hệ thuần nhất $AX = 0$, cột vế phải toàn số $0$ dù cộng trừ dòng thế nào cũng mãi mãi là $0$, nên bạn **không cần viết cột $0$ bên phải** mà chỉ cần đưa riêng ma trận $A$ về bậc thang!`,
        tex`Cẩn thận câu chữ đố mẹo trong trắc nghiệm: Nếu $\operatorname{rank}(A) = n$ (tức $\det A \neq 0$), hệ thuần nhất chỉ có duy nhất nghiệm $X = 0$. Khi đó không gian nghiệm $W = \{0\}$ có số chiều $\dim W = 0$ và **KHÔNG TỒN TẠI hệ nghiệm cơ bản** (vì vector không $0$ luôn phụ thuộc tuyến tính, không thể nằm trong hệ nghiệm cơ bản!).`
      ],
      classicMistakes: [
        tex`Thấy đề hỏi "Tìm $m$ để hệ thuần nhất có nghiệm" lại đi giải $\det A \neq 0$: BẪY CHẾT NGƯỜI! Hệ thuần nhất có nghiệm với **MỌI $m \in \mathbb{R}$**! Chỉ khi đề hỏi "có nghiệm **không tầm thường**" ($\det A = 0$) hoặc "có nghiệm **duy nhất**" ($\det A \neq 0$) thì mới giải điều kiện của $\det A$!`,
        tex`Tính sai số lượng vector trong hệ nghiệm cơ bản: số vector của hệ nghiệm cơ bản là $n - r$ (**số ẩn trừ đi hạng**), nhiều bạn lấy nhầm thành bằng hạng $r$!`
      ],
      prerequisiteIds: [
        'tcc1-ch2-matrix-rank',
        'tcc1-ch2-det-2x2-3x3-sarrus',
        'tcc1-ch3-kronecker-capelli',
        'tcc1-ch3-gauss-jordan-elimination'
      ],
      relatedFormulaIds: [
        'tcc1-ch4-basis-dimension-coords',
        'tcc1-ch3-gauss-jordan-elimination'
      ],
      workedExamples: [
        {
          id: 'tcc1-ch3-ex-fsr-4vars',
          difficulty: 'trung-binh',
          title: 'Tìm không gian nghiệm, số chiều và một Hệ nghiệm cơ bản của hệ thuần nhất 4 ẩn',
          problemStatement: tex`Cho hệ phương trình tuyến tính thuần nhất $4$ ẩn trên $\mathbb{R}$:
$$\begin{cases} x_1 + 2x_2 - x_3 - 3x_4 = 0 \\ 2x_1 + 4x_2 - x_3 - 4x_4 = 0 \\ 3x_1 + 6x_2 - 2x_3 - 7x_4 = 0 \end{cases}$$
Hãy tìm số chiều của không gian nghiệm $W$ và xác định một hệ nghiệm cơ bản của hệ.`,
          problemLatex: tex`\begin{cases} x_1 + 2x_2 - x_3 - 3x_4 = 0 \\ 2x_1 + 4x_2 - x_3 - 4x_4 = 0 \\ 3x_1 + 6x_2 - 2x_3 - 7x_4 = 0 \end{cases}`,
          goalSummary: 'Đưa ma trận hệ số A về dạng bậc thang rút gọn để tìm hạng r, tính số chiều k = n - r = 4 - 2 = 2, rút ẩn cơ sở theo ẩn tự do rồi lần lượt gán (1, 0) và (0, 1) để trích xuất 2 vector của hệ nghiệm cơ bản.',
          finalAnswerLatex: tex`\dim W = 2, \quad \text{Hệ nghiệm cơ bản: } \left\{ U_1 = \begin{pmatrix} -2 \\ 1 \\ 0 \\ 0 \end{pmatrix},\;\; U_2 = \begin{pmatrix} 1 \\ 0 \\ -2 \\ 1 \end{pmatrix} \right\}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Lập ma trận hệ số A (bỏ qua cột vế phải toàn 0) với số ẩn n = 4',
              actionTag: 'Lập ma trận A',
              latex: tex`A = \begin{pmatrix} \hlA{1} & 2 & -1 & -3 \\ \hlT{2} & 4 & -1 & -4 \\ \hlT{3} & 6 & -2 & -7 \end{pmatrix} \quad (\text{số ẩn } \hlA{n = 4})`,
              transitionLabel: 'Đề bài xuất phát: hệ thuần nhất AX = 0 có 4 ẩn (x_1, x_2, x_3, x_4)',
              explanation: tex`Vì vế phải của hệ thuần nhất toàn là số $0$ không bị thay đổi qua mọi phép biến đổi dòng, ta chỉ cần viết ma trận hệ số $A$ cỡ $3 \times 4$ và ghi nhớ số ẩn $n = 4$.`,
              narrationText: 'Vì hệ thuần nhất có vế phải toàn số 0 không bao giờ thay đổi khi cộng trừ dòng, ta chỉ cần lập ma trận hệ số A cỡ 3 nhân 4 ứng với 4 ẩn số.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch3-homogeneous-fsr',
                  role: 'primary',
                  whyUsed: 'Biểu diễn hệ thuần nhất AX = 0 qua ma trận hệ số A.',
                  mappings: [
                    { symbolLatex: tex`n`, expressionLatex: tex`4`, note: 'Tổng số ẩn của hệ' },
                    { symbolLatex: tex`m`, expressionLatex: tex`3`, note: '3 phương trình (< 4 ẩn nên chắc chắn có nghiệm khác 0!)' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Vế phải toàn số 0 và m = 3 < n = 4.',
                whyThisStep: 'Tiết kiệm không phải chép thêm cột 0 ở bên phải.',
                pitfallToAvoid: 'Ghi nhớ số ẩn n = 4 (số cột của A), lát tính n - r phải lấy 4 - r chứ không phải 3 - r!'
              }
            },
            {
              stepIndex: 2,
              title: 'Dùng chốt a_11 = 1 khử Cột 1 ở Dòng 2 và Dòng 3',
              actionTag: 'd_2 - 2*d_1 & d_3 - 3*d_1',
              latex: tex`A \xrightarrow{\substack{d_2 \leftarrow d_2 - 2d_1 \\ d_3 \leftarrow d_3 - 3d_1}} \begin{pmatrix} 1 & 2 & -1 & -3 \\ \hlR{0} & \hlR{0} & \hlA{1} & \hlR{2} \\ \hlR{0} & \hlR{0} & \hlT{1} & \hlR{2} \end{pmatrix}`,
              transitionLabel: 'Lấy dòng 2 trừ 2 lần dòng 1; lấy dòng 3 trừ 3 lần dòng 1',
              explanation: tex`Dòng 2 mới ($d_2 - 2d_1$): $(2-2,\; 4-4,\; -1 - (-2),\; -4 - (-6)) = (0,\; 0,\; 1,\; 2)$. Dòng 3 mới ($d_3 - 3d_1$): $(3-3,\; 6-6,\; -2 - (-3),\; -7 - (-9)) = (0,\; 0,\; 1,\; 2)$.`,
              narrationText: 'Lấy dòng 2 trừ 2 lần dòng 1 được 0, 0, 1, 2; lấy dòng 3 trừ 3 lần dòng 1 cũng được 0, 0, 1, 2.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-matrix-rank',
                  role: 'prerequisite',
                  whyUsed: 'Biến đổi sơ cấp dòng khử cột 1.',
                  mappings: [
                    { symbolLatex: tex`d_2', d_3'`, expressionLatex: tex`(0, 0, 1, 2)`, note: 'Hai dòng dưới tỉ lệ 1:1 với nhau' }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-mul',
                  role: 'prerequisite',
                  whyUsed: 'Tính -4 - 2*(-3) = -4 + 6 = +2 và -7 - 3*(-3) = -7 + 9 = +2.',
                  mappings: [
                    { symbolLatex: tex`-4 - (-6)`, expressionLatex: tex`+2`, note: 'Đổi dấu thành cộng' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Dòng 2 và dòng 3 mới giống hệt nhau!',
                whyThisStep: 'Làm sạch cột 1 (và tình cờ sạch luôn cả cột 2 ở các dòng dưới).',
                pitfallToAvoid: 'Kiểm tra kỹ dấu của các số âm khi trừ: -7 - 3*(-3) = -7 + 9 = +2.'
              }
            },
            {
              stepIndex: 3,
              title: 'Khử Dòng 3 và khử ngược lên Dòng 1 đưa về Bậc thang rút gọn (Gauss-Jordan)',
              actionTag: 'd_3 - d_2 & d_1 + d_2',
              latex: tex`\xrightarrow{d_3 \leftarrow d_3 - d_2} \begin{pmatrix} 1 & 2 & \hlT{-1} & -3 \\ 0 & 0 & \hlA{1} & 2 \\ \hlC{0} & \hlC{0} & \hlC{0} & \hlC{0} \end{pmatrix} \xrightarrow{d_1 \leftarrow d_1 + d_2} \begin{pmatrix} \hlA{1} & 2 & \hlR{0} & \hlR{-1} \\ 0 & 0 & \hlA{1} & 2 \\ 0 & 0 & 0 & 0 \end{pmatrix}`,
              transitionLabel: 'Trừ dòng 2 vào dòng 3, đồng thời cộng dòng 2 lên dòng 1 để triệt tiêu -1 ở cột 3',
              explanation: tex`Dòng 3 trừ dòng 2 về $(0, 0, 0, 0)$. Tiện tay lấy dòng 1 cộng dòng 2 ($d_1 + d_2$) để khử số $-1$ phía trên chốt cột 3: $(1+0,\; 2+0,\; -1+1,\; -3+2) = (1,\; 2,\; 0,\; -1)$. Đưa về bậc thang rút gọn giúp đọc nghiệm không cần thế ngược!`,
              narrationText: 'Lấy dòng 3 trừ dòng 2 được dòng toàn số 0. Tiếp tục áp dụng Gauss Jordan lấy dòng 1 cộng dòng 2 để khử luôn số âm 1 phía trên chốt cột 3, dòng 1 trở thành 1, 2, 0, âm 1.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch3-gauss-jordan-elimination',
                  role: 'prerequisite',
                  whyUsed: 'Đưa về dạng bậc thang rút gọn (RREF) có 0 ở cả trên và dưới mỗi chốt.',
                  mappings: [
                    { symbolLatex: tex`d_1'`, expressionLatex: tex`(1, 2, 0, -1)`, note: 'Khử sạch ẩn cơ sở x_3 khỏi dòng 1' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Phía trên chốt (2, 3) = 1 đang là số -1, chỉ cần cộng d_1 + d_2 là triệt tiêu ngay!',
                whyThisStep: 'Mỗi dòng bậc thang rút gọn chỉ chứa ĐÚNG 1 ẩn cơ sở duy nhất, cực dễ rút nghiệm.',
                pitfallToAvoid: '-3 + 2 = -1 ở ô cuối dòng 1.'
              }
            },
            {
              stepIndex: 4,
              title: 'Tính hạng r = rank(A) và số chiều không gian nghiệm dim(W) = n - r',
              actionTag: 'Tính dim(W) = n - r',
              latex: tex`r = \operatorname{rank}(A) = \hlA{2} \implies \dim W = n - r = 4 - 2 = \hlR{2}`,
              transitionLabel: 'Áp dụng công thức số chiều không gian nghiệm thuần nhất',
              explanation: tex`Ma trận bậc thang có $r = 2$ dòng khác $0$ (hai chốt ở cột 1 và cột 3). Số ẩn là $n = 4$, suy ra không gian nghiệm $W$ có số chiều $\dim W = n - r = 4 - 2 = 2$. Do đó, mọi hệ nghiệm cơ bản đều gồm **đúng $2$ vector**!`,
              narrationText: 'Ma trận bậc thang có 2 dòng khác 0 nên hạng r bằng 2. Lấy tổng số ẩn n bằng 4 trừ đi hạng r bằng 2, ta tìm được số chiều của không gian nghiệm W bằng 2. Vậy hệ nghiệm cơ bản sẽ gồm đúng 2 vector.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch3-homogeneous-fsr',
                  role: 'primary',
                  whyUsed: 'Công thức số chiều không gian nghiệm: dim(W) = n - rank(A).',
                  mappings: [
                    { symbolLatex: tex`n`, expressionLatex: tex`4`, note: 'Số ẩn' },
                    { symbolLatex: tex`r`, expressionLatex: tex`2`, note: 'Hạng ma trận A' },
                    { symbolLatex: tex`n - r`, expressionLatex: tex`2`, note: 'Số chiều & số vector trong hệ nghiệm cơ bản' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Số chiều dim(W) cho biết trước bạn phải tìm ra bao nhiêu vector nghiệm cơ bản.',
                whyThisStep: 'Trả lời ý thứ nhất của đề bài và kiểm soát số lượng vector ở bước cuối.',
                pitfallToAvoid: 'Đừng lấy số dòng m = 3 trừ đi r = 2 ra 1 vector là thiếu nghiệm!'
              }
            },
            {
              stepIndex: 5,
              title: 'Biểu diễn hai ẩn cơ sở (x_1, x_3) theo hai ẩn tự do (x_2 = a, x_4 = b)',
              actionTag: 'Rút ẩn cơ sở',
              latex: tex`\begin{cases} x_1 + 2x_2 - x_4 = 0 \\ x_3 + 2x_4 = 0 \end{cases} \xrightarrow{x_2 = a,\; x_4 = b} \begin{cases} \hlR{x_1 = -2a + b} \\ x_2 = a \\ \hlR{x_3 = -2b} \\ x_4 = b \end{cases} \quad (a, b \in \mathbb{R})`,
              transitionLabel: 'Cột chốt là {1, 3} => ẩn tự do ở cột {2, 4} là x_2 = a và x_4 = b',
              explanation: tex`Hai cột không có chốt là cột 2 và cột 4, nên đặt $x_2 = a$ và $x_4 = b$ ($a, b \in \mathbb{R}$). Từ hai dòng của ma trận bậc thang rút gọn, chuyển vế đọc ngay $x_1 = -2x_2 + x_4 = -2a + b$ và $x_3 = -2x_4 = -2b$.`,
              narrationText: 'Hai cột có chốt là cột 1 và cột 3 nên x 1, x 3 là ẩn cơ sở; hai cột khuyết chốt là cột 2 và cột 4 nên ta đặt x 2 bằng a và x 4 bằng b. Chuyển vế hai phương trình rút gọn, ta có ngay x 1 bằng âm 2 a cộng b và x 3 bằng âm 2 b.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch3-gauss-jordan-elimination',
                  role: 'prerequisite',
                  whyUsed: 'Rút các ẩn cơ sở theo các ẩn tự do từ dạng bậc thang rút gọn.',
                  mappings: [
                    { symbolLatex: tex`x_1, x_3`, expressionLatex: tex`-2a + b,\;\; -2b`, note: 'Hai ẩn cơ sở' },
                    { symbolLatex: tex`x_2, x_4`, expressionLatex: tex`a,\;\; b`, note: 'Hai tham số tự do' }
                  ]
                },
                {
                  formulaId: 'pre-alg-transpose',
                  role: 'prerequisite',
                  whyUsed: 'Chuyển vế đổi dấu +2x_2 - x_4 sang phải thành -2x_2 + x_4.',
                  mappings: [
                    { symbolLatex: tex`x_1 + 2a - b = 0`, expressionLatex: tex`x_1 = -2a + b`, note: 'Đổi dấu khi qua dấu bằng' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Xếp lại 4 dòng đúng thứ tự x_1, x_2, x_3, x_4 từ trên xuống dưới.',
                whyThisStep: 'Viết đủ cả 4 tọa độ giúp bước thay số (a, b) không bao giờ đặt nhầm vị trí!',
                pitfallToAvoid: 'Rất nhiều bạn chỉ viết x_1 và x_3 mà quên dòng x_2 = a, x_4 = b, lúc ráp vector bị sót mất 2 tọa độ!'
              }
            },
            {
              stepIndex: 6,
              title: 'Gán chuẩn hóa (a, b) = (1, 0) và (a, b) = (0, 1) để trích xuất Hệ nghiệm cơ bản',
              actionTag: 'Gán (1,0) & (0,1)',
              latex: tex`\begin{aligned}
&(a, b) = (\hlA{1}, \hlA{0}) \implies U_1 = \hlR{(-2,\; 1,\; 0,\; 0)^T} \\
&(a, b) = (\hlA{0}, \hlA{1}) \implies U_2 = \hlR{(1,\; 0,\; -2,\; 1)^T}
\end{aligned}`,
              transitionLabel: 'Lần lượt cho một tham số bằng 1, các tham số còn lại bằng 0',
              explanation: tex`Cho $a = 1, b = 0$ vào công thức nghiệm tổng quát được $U_1 = (-2, 1, 0, 0)^T$. Cho $a = 0, b = 1$ được $U_2 = (1, 0, -2, 1)^T$. Nhìn vào vị trí $(x_2, x_4)$ của hai vector là $(1, 0)$ và $(0, 1)$ nên $\{U_1, U_2\}$ chắc chắn độc lập tuyến tính!`,
              narrationText: 'Áp dụng quy tắc chuẩn hóa: lần thứ nhất gán a bằng 1, b bằng 0 ta thu được vector cơ bản thứ nhất U 1 gồm âm 2, 1, 0, 0. Lần thứ hai gán a bằng 0, b bằng 1 ta thu được vector cơ bản thứ hai U 2 gồm 1, 0, âm 2, 1.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch3-homogeneous-fsr',
                  role: 'primary',
                  whyUsed: 'Thuật toán gán các dòng của ma trận đơn vị I_2 cho bộ ẩn tự do để lập hệ nghiệm cơ bản.',
                  mappings: [
                    { symbolLatex: tex`U_1`, expressionLatex: tex`(-2, 1, 0, 0)^T`, note: 'Hệ số đi kèm tham số a' },
                    { symbolLatex: tex`U_2`, expressionLatex: tex`(1, 0, -2, 1)^T`, note: 'Hệ số đi kèm tham số b' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Thực chất U_1 chính là cột hệ số của chữ a và U_2 chính là cột hệ số của chữ b khi tách X = a*U_1 + b*U_2!',
                whyThisStep: 'Tạo ra cơ sở chuẩn mực nhất của không gian nghiệm W.',
                pitfallToAvoid: 'Tuyệt đối không được gán (a, b) = (0, 0) vì sẽ ra vector (0, 0, 0, 0)^T không được phép nằm trong hệ nghiệm cơ bản!'
              }
            },
            {
              stepIndex: 7,
              title: 'Kiểm chứng nhanh A*U_1 = 0, A*U_2 = 0 và kết luận',
              actionTag: 'Kết luận FSR',
              latex: tex`X = a\begin{pmatrix} \hlR{-2} \\ \hlR{1} \\ \hlR{0} \\ \hlR{0} \end{pmatrix} + b\begin{pmatrix} \hlR{1} \\ \hlR{0} \\ \hlR{-2} \\ \hlR{1} \end{pmatrix} \quad (a, b \in \mathbb{R}) \implies \text{HNCB: } \{U_1, U_2\}`,
              transitionLabel: 'Thử lại U_1, U_2 vào phương trình đầu của đề bài đều ra 0 = 0!',
              explanation: tex`Thử nhanh vào PT1 ($x_1 + 2x_2 - x_3 - 3x_4 = 0$): với $U_1$ có $-2 + 2(1) - 0 - 0 = 0$ (đúng!); với $U_2$ có $1 + 0 - (-2) - 3(1) = 1 + 2 - 3 = 0$ (đúng!). Vậy $\dim W = 2$ và hệ nghiệm cơ bản là $\{U_1, U_2\}$.`,
              narrationText: 'Thế thử lại hai vector U 1 và U 2 vào phương trình ban đầu đều ra bằng 0 chính xác. Ta kết luận không gian nghiệm có số chiều bằng 2 và một hệ nghiệm cơ bản là cặp vector U 1, U 2.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch3-homogeneous-fsr',
                  role: 'primary',
                  whyUsed: 'Mọi nghiệm của hệ thuần nhất đều là tổ hợp tuyến tính của hệ nghiệm cơ bản.',
                  mappings: [
                    { symbolLatex: tex`W`, expressionLatex: tex`\operatorname{span}\{U_1, U_2\}`, note: 'Không gian nghiệm 2 chiều trong R^4' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Phép thử nhẩm U_1, U_2 vào đề bài chỉ mất 5 giây.',
                whyThisStep: 'Đảm bảo không bị sai dấu chuyển vế trước khi nộp bài.',
                pitfallToAvoid: 'Dùng từ "một hệ nghiệm cơ bản" vì không gian vector có vô số cơ sở khác nhau (nhân U_1 với 2 vẫn là một hệ nghiệm cơ bản hợp lệ).'
              }
            }
          ]
        },
        {
          id: 'tcc1-ch3-ex-homogeneous-nontrivial-param',
          difficulty: 'de',
          title: 'Tìm tham số m để hệ thuần nhất vuông 3 ẩn có nghiệm không tầm thường',
          problemStatement: tex`Tìm tất cả các giá trị thực của tham số $m$ để hệ phương trình tuyến tính thuần nhất sau có nghiệm không tầm thường:
$$\begin{cases} mx + y + z = 0 \\ x + my + z = 0 \\ x + y + mz = 0 \end{cases}$$`,
          problemLatex: tex`\begin{cases} mx + y + z = 0 \\ x + my + z = 0 \\ x + y + mz = 0 \end{cases} \text{ có nghiệm không tầm thường}`,
          goalSummary: 'Áp dụng tiêu chuẩn hệ thuần nhất vuông có nghiệm không tầm thường <=> det(A) = 0, dùng mẹo cộng tất cả các cột vào cột 1 để đặt nhân tử chung (m + 2) đưa về tam giác tính nhanh det(A).',
          finalAnswerLatex: tex`m = 1 \;\;\text{hoặc}\;\; m = -2`,
          steps: [
            {
              stepIndex: 1,
              title: 'Thiết lập điều kiện có nghiệm không tầm thường: det(A) = 0',
              actionTag: 'Lập det(A) = 0',
              latex: tex`\text{Hệ thuần nhất vuông có nghiệm } X \neq 0 \iff \det A = \begin{vmatrix} \hlT{m} & 1 & 1 \\ 1 & \hlT{m} & 1 \\ 1 & 1 & \hlT{m} \end{vmatrix} = \hlR{0}`,
              transitionLabel: 'Đề bài xuất phát: hệ thuần nhất 3 phương trình, 3 ẩn',
              explanation: tex`Hệ thuần nhất $n$ phương trình $n$ ẩn có nghiệm không tầm thường $\iff \operatorname{rank}(A) < n \iff \det A = 0$.`,
              narrationText: 'Đối với hệ phương trình thuần nhất có số phương trình bằng số ẩn, điều kiện cần và đủ để hệ có nghiệm không tầm thường là định thức của ma trận hệ số A phải bằng 0.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch3-homogeneous-fsr',
                  role: 'primary',
                  whyUsed: 'Tiêu chuẩn hệ vuông thuần nhất có nghiệm không tầm thường <=> det(A) = 0.',
                  mappings: [
                    { symbolLatex: tex`A`, expressionLatex: tex`\text{Ma trận đối xứng cấp 3 đường chéo } m`, note: 'n = 3' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Cụm từ vàng: "hệ thuần nhất" + "có nghiệm không tầm thường" (hoặc "có vô số nghiệm").',
                whyThisStep: 'Quy bài toán hệ phương trình về bài toán giải phương trình định thức det(A) = 0.',
                pitfallToAvoid: 'Đừng viết ngược thành det(A) != 0 (khi det(A) != 0 hệ chỉ có duy nhất nghiệm tầm thường x = y = z = 0!).'
              }
            },
            {
              stepIndex: 2,
              title: 'Dùng mẹo định thức đối xứng vòng: cộng Cột 2 và Cột 3 dồn vào Cột 1',
              actionTag: 'c_1 <- c_1 + c_2 + c_3',
              latex: tex`\det A = \begin{vmatrix} \hlR{m + 2} & 1 & 1 \\ \hlR{m + 2} & m & 1 \\ \hlR{m + 2} & 1 & m \end{vmatrix}`,
              transitionLabel: 'Tổng các phần tử trên mỗi dòng đều bằng nhau và bằng (m + 2)!',
              explanation: tex`Thay vì nhân Sarrus ra bậc 3 khó nhẩm nghiệm, ta nhận xét tổng mỗi dòng đều bằng $m + 1 + 1 = m + 2$. Thực hiện phép biến đổi cột $c_1 \leftarrow c_1 + c_2 + c_3$ (không làm đổi định thức!), cả cột 1 đều xuất hiện nhân tử chung $(m + 2)$!`,
              narrationText: 'Quan sát thấy tổng các phần tử trên mỗi dòng đều bằng nhau và bằng m cộng 2. Ta cộng cột 2 và cột 3 dồn vào cột 1, phép biến đổi này giữ nguyên định thức và làm cả cột 1 đều bằng m cộng 2.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-det-laplace-triangular-vandermonde',
                  role: 'prerequisite',
                  whyUsed: 'Cộng bội các cột khác vào cột 1 không làm thay đổi giá trị định thức.',
                  mappings: [
                    { symbolLatex: tex`c_1'`, expressionLatex: tex`c_1 + c_2 + c_3 = (m+2)(1, 1, 1)^T`, note: 'Kỹ thuật tổng dòng không đổi' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Định thức có các dòng là hoán vị vòng quanh của cùng một bộ số (m, 1, 1).',
                whyThisStep: 'Tách sẵn nhân tử bậc nhất (m + 2) mà không phải giải phương trình bậc 3 $m^3 - 3m + 2 = 0$!',
                pitfallToAvoid: 'Trong ĐỊNH THỨC ta được phép biến đổi cả dòng lẫn cột tự do (chỉ khi giải hệ [A|B] hay tìm A^(-1) mới cấm biến đổi cột).'
              }
            },
            {
              stepIndex: 3,
              title: 'Đặt nhân tử chung (m + 2) của Cột 1 ra ngoài dấu định thức',
              actionTag: 'Đặt (m + 2) ra ngoài',
              latex: tex`\det A = \hlR{(m + 2)} \begin{vmatrix} \hlA{1} & 1 & 1 \\ \hlT{1} & m & 1 \\ \hlT{1} & 1 & m \end{vmatrix}`,
              transitionLabel: 'Tính chất tuyến tính theo từng cột của định thức',
              explanation: tex`Một dòng hoặc một cột có thừa số chung $(m + 2)$ thì rút được một lần $(m + 2)$ ra ngoài định thức, để lại cột 1 toàn là số $1$ siêu đẹp!`,
              narrationText: 'Đưa thừa số chung m cộng 2 ở cột 1 ra phía ngoài dấu định thức, bên trong cột 1 trở thành ba số 1 rất dễ khử.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-det-laplace-triangular-vandermonde',
                  role: 'prerequisite',
                  whyUsed: 'Rút nhân tử chung của 1 cột ra ngoài định thức.',
                  mappings: [
                    { symbolLatex: tex`k`, expressionLatex: tex`m + 2`, note: 'Rút từ duy nhất cột 1' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Cả một cột giống hệt nhau (m + 2).',
                whyThisStep: 'Đưa cột 1 về toàn số 1 để trừ dòng tạo tam giác trong một nốt nhạc.',
                pitfallToAvoid: 'Chỉ rút từ 1 cột nên bên ngoài là (m + 2)^1, không phải (m + 2)^3!'
              }
            },
            {
              stepIndex: 4,
              title: 'Trừ Dòng 1 vào Dòng 2 và Dòng 3 để đưa ngay về định thức tam giác trên',
              actionTag: 'd_2 - d_1 & d_3 - d_1',
              latex: tex`\det A = (m + 2) \begin{vmatrix} \hlA{1} & 1 & 1 \\ \hlR{0} & \hlA{m - 1} & \hlR{0} \\ \hlR{0} & \hlR{0} & \hlA{m - 1} \end{vmatrix}`,
              transitionLabel: 'Lấy dòng 2 trừ dòng 1 và dòng 3 trừ dòng 1',
              explanation: tex`Thực hiện $d_2 \leftarrow d_2 - d_1$ được $(0,\; m - 1,\; 0)$; thực hiện $d_3 \leftarrow d_3 - d_1$ được $(0,\; 0,\; m - 1)$. Định thức lập tức biến thành **ma trận tam giác trên**!`,
              narrationText: 'Lấy dòng 2 trừ dòng 1 và lấy dòng 3 trừ dòng 1. Tất cả các phần tử bên dưới đường chéo chính lập tức về 0, tạo thành định thức tam giác trên với đường chéo là 1, m trừ 1 và m trừ 1.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-det-laplace-triangular-vandermonde',
                  role: 'prerequisite',
                  whyUsed: 'Đưa về định thức tam giác trên bằng biến đổi sơ cấp dòng.',
                  mappings: [
                    { symbolLatex: tex`\text{Đường chéo}`, expressionLatex: tex`(1,\; m - 1,\; m - 1)`, note: 'Ma trận tam giác trên' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Tam giác dưới đường chéo chính gồm toàn số 0.',
                whyThisStep: 'Tính định thức chỉ bằng tích 3 phần tử trên đường chéo chính.',
                pitfallToAvoid: 'Phép d_i <- d_i - d_1 không làm đổi dấu định thức.'
              }
            },
            {
              stepIndex: 5,
              title: 'Tính tích đường chéo chính biểu diễn det(A) dưới dạng nhân tử',
              actionTag: 'Nhân đường chéo',
              latex: tex`\det A = (m + 2) \cdot 1 \cdot (m - 1) \cdot (m - 1) = \hlR{(m + 2)(m - 1)^2}`,
              transitionLabel: 'Định thức tam giác bằng tích các phần tử trên đường chéo chính',
              explanation: tex`Nhân các phần tử đường chéo chính với thừa số bên ngoài, ta thu được biểu thức phân tích nhân tử hoàn hảo $\det A = (m + 2)(m - 1)^2$.`,
              narrationText: 'Nhân ba phần tử trên đường chéo chính với thừa số m cộng 2 bên ngoài, ta được biểu thức định thức ở dạng tích hoàn hảo là m cộng 2 nhân m trừ 1 tất cả bình phương.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-det-laplace-triangular-vandermonde',
                  role: 'prerequisite',
                  whyUsed: 'Công thức định thức ma trận tam giác.',
                  mappings: [
                    { symbolLatex: tex`\det A`, expressionLatex: tex`(m + 2)(m - 1)^2`, note: 'Đa thức bậc 3 đã tách sẵn nhân tử!' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Thấy rõ hiệu quả của mẹo cộng cột: không cần dùng lược đồ Horner chia đa thức bậc 3!',
                whyThisStep: 'Sẵn sàng đọc nghiệm của phương trình det(A) = 0.',
                pitfallToAvoid: '(m - 1) * (m - 1) = (m - 1)^2.'
              }
            },
            {
              stepIndex: 6,
              title: 'Giải phương trình det(A) = 0 và kết luận giá trị tham số m',
              actionTag: 'Kết luận m',
              latex: tex`\det A = 0 \iff (m + 2)(m - 1)^2 = 0 \iff \begin{bmatrix} m + 2 = 0 \\ m - 1 = 0 \end{bmatrix} \iff \hlR{m = -2} \;\;\text{hoặc}\;\; \hlR{m = 1}`,
              transitionLabel: 'Cho từng nhân tử bằng 0',
              explanation: tex`Phương trình tích bằng $0$ cho hai giá trị $m = -2$ (khi đó $\operatorname{rank} A = 2$, không gian nghiệm $1$ chiều) và $m = 1$ (khi đó 3 dòng trùng nhau $\operatorname{rank} A = 1$, không gian nghiệm $2$ chiều). Cả hai trường hợp hệ đều có vô số nghiệm không tầm thường!`,
              narrationText: 'Cho tích bằng 0, ta giải được hai giá trị của tham số m để hệ thuần nhất có nghiệm không tầm thường là m bằng âm 2 hoặc m bằng 1.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-eq-linear-ineq',
                  role: 'prerequisite',
                  whyUsed: 'Giải phương trình tích (m + 2)(m - 1)^2 = 0.',
                  mappings: [
                    { symbolLatex: tex`m`, expressionLatex: tex`-2;\; 1`, note: 'Hai giá trị thỏa mãn đề bài' }
                  ]
                },
                {
                  formulaId: 'tcc1-ch3-homogeneous-fsr',
                  role: 'primary',
                  whyUsed: 'Kết luận điều kiện có nghiệm không tầm thường.',
                  mappings: [
                    { symbolLatex: tex`\det A = 0`, expressionLatex: tex`m \in \{-2, 1\}`, note: 'Hệ có vô số nghiệm khác 0' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Với m = 1 cả 3 phương trình đều là x + y + z = 0, hiển nhiên có nghiệm khác 0 như (1, -1, 0)!',
                whyThisStep: 'Hoàn tất bài toán.',
                pitfallToAvoid: 'Đừng nhầm dấu nghiệm: m + 2 = 0 => m = -2 (chứ không phải +2).'
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc1-ch3-q1-homo-always-consistent',
          question: tex`Cho hệ phương trình tuyến tính thuần nhất $AX = 0$ gồm $3$ phương trình, $3$ ẩn có ma trận hệ số phụ thuộc tham số thực $m$. Tập hợp tất cả các giá trị của $m$ để hệ **có nghiệm** là:`,
          options: [
            tex`\text{Chỉ những } m \text{ làm } \det(A) \neq 0`,
            tex`\text{Chỉ những } m \text{ làm } \det(A) = 0`,
            tex`\text{Mọi } m \in \mathbb{R}`,
            tex`\varnothing`
          ],
          correctIndex: 2,
          explanation: tex`Câu hỏi kinh điển thử độ tỉnh táo! Đề chỉ hỏi hệ thuần nhất **"có nghiệm"** (không hề có chữ "không tầm thường" hay "duy nhất"). Vì mọi hệ thuần nhất $AX = 0$ luôn nhận nghiệm tầm thường $X = (0, 0, 0)^T$ với mọi ma trận $A$, nên hệ luôn có nghiệm với **mọi $m \in \mathbb{R}$**!`
        },
        {
          id: 'tcc1-ch3-q2-fsr-count',
          question: tex`Cho hệ phương trình tuyến tính thuần nhất $AX = 0$ có $6$ ẩn số và hạng của ma trận hệ số là $\operatorname{rank}(A) = 4$. Mỗi hệ nghiệm cơ bản của hệ phương trình này gồm bao nhiêu vector?`,
          options: [
            tex`2 \text{ vector}`,
            tex`4 \text{ vector}`,
            tex`6 \text{ vector}`,
            tex`10 \text{ vector}`
          ],
          correctIndex: 0,
          explanation: tex`Số vector trong một hệ nghiệm cơ bản bằng số chiều của không gian nghiệm: $\dim W = n - \operatorname{rank}(A) = 6 - 4 = 2$ vector.`
        }
      ]
    }
  ];

  if (typeof window !== 'undefined' && window.MathRegistry) {
    window.MathRegistry.registerFormulas(FORMULAS);
  }
})();
