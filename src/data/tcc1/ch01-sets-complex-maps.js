(function () {
  'use strict';
  const tex = String.raw;

  const FORMULAS = [
    // =========================================================================
    // 1. PHÉP TOÁN TẬP HỢP, TÍCH ĐỀ-CÁC & LUẬT DE MORGAN
    // =========================================================================
    {
      id: 'tcc1-ch1-set-operations',
      kind: 'main',
      courseId: 'tcc1',
      chapterId: 'tcc1-ch1-sets-complex-maps',
      order: 1,
      title: 'Phép toán Tập hợp, Tích Đề-các & Luật De Morgan',
      shortTitle: 'Phép toán tập hợp & De Morgan',
      level: 'co-ban',
      universityTopic: 'Cơ sở Toán đại học — Lý thuyết Tập hợp & Logic',
      formulaLatex: tex`\begin{aligned}
&A \cup B = \{x \mid x \in A \text{ hoặc } x \in B\}, \quad A \cap B = \{x \mid x \in A \text{ và } x \in B\} \\
&A \setminus B = A \cap B^c, \quad (A \cup B)^c = A^c \cap B^c, \quad (A \cap B)^c = A^c \cup B^c
\end{aligned}`,
      conditionsLatex: tex`A, B \subset E \;\; (\text{với } E \text{ là tập vũ trụ và } A^c = E \setminus A \text{ là phần bù của } A)`,
      plainLanguage: tex`Hãy tưởng tượng mỗi tập hợp là một chiếc rổ đựng đồ: **Hợp ($A \cup B$)** là gom tất cả đồ của cả hai rổ lại; **Giao ($A \cap B$)** là chỉ nhặt những món xuất hiện ở cả hai rổ; **Hiệu ($A \setminus B$)** là đồ nằm trong rổ $A$ nhưng vứt bỏ những món trùng với rổ $B$. Còn **Luật De Morgan** giống như "phá ngoặc đổi chiều": khi lấy phần bù bên ngoài dấu ngoặc, phép Hợp lật thành phép Giao và phép Giao lật thành phép Hợp!`,
      miniExampleLatex: tex`[-1, 3] \setminus (1, 3) = [-1, 1] \cup \{3\}`,
      miniExampleNote: tex`Điểm $1$ và $3$ thuộc đoạn $[-1, 3]$ nhưng không thuộc khoảng mở $(1, 3)$, nên khi trừ đi $(1, 3)$ thì cả $1$ lẫn $3$ vẫn còn nguyên trong tập hiệu!`,
      variants: [
        {
          title: 'Tích Đề-các (Cartesian Product) của hai tập hợp',
          latex: tex`A \times B = \{(a, b) \mid a \in A,\; b \in B\}, \quad |A \times B| = |A| \cdot |B|`,
          note: tex`Thứ tự cặp $(a, b)$ rất quan trọng nên tổng quát $A \times B \neq B \times A$ (ví dụ $\mathbb{R} \times \mathbb{R} = \mathbb{R}^2$ là mặt phẳng tọa độ).`
        },
        {
          title: 'Luật phân phối giữa Hợp và Giao',
          latex: tex`A \cap (B \cup C) = (A \cap B) \cup (A \cap C), \quad A \cup (B \cap C) = (A \cup B) \cap (A \cup C)`,
          note: tex`Phép giao phân phối qua phép hợp y hệt phép nhân phân phối qua phép cộng; đặc biệt trong tập hợp, phép hợp cũng phân phối ngược lại qua phép giao.`
        },
        {
          title: 'Nguyên lý Bao hàm – Loại trừ cho tập hữu hạn',
          latex: tex`|A \cup B| = |A| + |B| - |A \cap B|`,
          note: tex`Khi cộng số phần tử của $A$ và $B$, phần chung $A \cap B$ bị đếm hai lần nên phải trừ bớt một lần.`
        }
      ],
      patternRecognition: [
        tex`Đề bài cho hai tập con trên trục số thực $A, B \subset \mathbb{R}$ dưới dạng bất phương trình hoặc trị tuyệt đối và yêu cầu tìm $A \cap B$, $A \cup B$, $A \setminus B$, $C_{\mathbb{R}}A$.`,
        tex`Đề bài yêu cầu rút gọn hoặc chứng minh đẳng thức tập hợp chứa nhiều dấu hiệu $\setminus$ và dấu phần bù $(\dots)^c$ hoặc $\overline{A \cup B}$.`,
        tex`Đề bài hỏi số phần tử hoặc liệt kê các cặp có thứ tự của tích Đề-các $A \times B$.`
      ],
      patternKeywords: [
        'tap hop', 'hop giao hieu', 'phan bu', 'luat De Morgan', 'tich De-cac', 'A \\ B', 'khoang doan truc so'
      ],
      examTips: [
        tex`Khi tìm $A \setminus B$ trên trục số thực, hãy nhớ quy tắc vàng đổi dấu ngoặc tại đầu mút bị cắt: đầu mút tròn $($ của $B$ khi bị loại bỏ sẽ để lại ngoặc vuông $]$ cho $A$, và ngược lại ngoặc vuông $[$ của $B$ sẽ để lại ngoặc tròn $)$!`,
        tex`Mọi bài rút gọn biểu thức tập hợp đều giải cực nhanh theo 2 bước: Bước 1 dùng $A \setminus B = A \cap B^c$ để xóa sạch dấu hiệu $\setminus$; Bước 2 dùng luật De Morgan và luật phân phối như biến đổi đại số.`
      ],
      classicMistakes: [
        tex`Quên đổi dấu ngoặc ở đầu mút khi lấy hiệu hoặc phần bù trên $\mathbb{R}$, chẳng hạn viết sai $\mathbb{R} \setminus (1, +\infty) = (-\infty, 1)$ thay vì đúng phải là $(-\infty, 1]$.`,
        tex`Áp dụng sai luật De Morgan thành $(A \cup B)^c = A^c \cup B^c$ (quên lật dấu $\cup$ thành $\cap$).`
      ],
      prerequisiteIds: [
        'pre-eq-linear-ineq',
        'pre-eq-quadratic-viet',
        'pre-alg-abs-value'
      ],
      relatedFormulaIds: [
        'tcc1-ch1-mappings-inverse'
      ],
      workedExamples: [
        {
          id: 'tcc1-ch1-ex-sets-intervals',
          difficulty: 'de',
          title: 'Tìm giao, hợp và hiệu của hai tập số thực từ bất phương trình',
          problemStatement: tex`Trên tập số thực $\mathbb{R}$, cho hai tập hợp $A = \{x \in \mathbb{R} \mid |x - 1| \le 2\}$ và $B = \{x \in \mathbb{R} \mid x^2 - 4x + 3 < 0\}$. Hãy xác định tường minh các tập hợp $A \cap B$, $A \cup B$ và $A \setminus B$.`,
          problemLatex: tex`A = \{x \in \mathbb{R} \mid |x - 1| \le 2\},\quad B = \{x \in \mathbb{R} \mid x^2 - 4x + 3 < 0\}`,
          goalSummary: 'Giải từng bất phương trình để viết A, B dưới dạng khoảng/đoạn trên trục số rồi lấy giao, hợp, hiệu cẩn thận tại các đầu mút.',
          finalAnswerLatex: tex`A \cap B = (1, 3),\quad A \cup B = [-1, 3],\quad A \setminus B = [-1, 1] \cup \{3\}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Nhận diện cấu trúc hai tập hợp đề cho',
              actionTag: 'Phân tích đề',
              latex: tex`A = \{x \in \mathbb{R} \mid \hlT{|x - 1| \le 2}\}, \quad B = \{x \in \mathbb{R} \mid \hlT{x^2 - 4x + 3 < 0}\}`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Hai tập hợp $A$ và $B$ chưa cho sẵn dưới dạng khoảng hay đoạn mà đang ẩn dưới bất phương trình trị tuyệt đối và bất phương trình bậc hai. Ta cần giải rõ từng tập trước.`,
              narrationText: 'Hai tập hợp A và B đang được mô tả bằng bất phương trình trị tuyệt đối và bất phương trình bậc hai. Trước hết ta giải từng bất phương trình để đưa chúng về dạng khoảng đoạn quen thuộc.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch1-set-operations',
                  role: 'primary',
                  whyUsed: 'Xác định các phần tử thuộc tập A và tập B theo tính chất đặc trưng.',
                  mappings: [
                    { symbolLatex: tex`A`, expressionLatex: tex`\{x \in \mathbb{R} \mid |x - 1| \le 2\}`, note: 'Tập hợp thứ nhất' },
                    { symbolLatex: tex`B`, expressionLatex: tex`\{x \in \mathbb{R} \mid x^2 - 4x + 3 < 0\}`, note: 'Tập hợp thứ hai' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Ký hiệu $\{x \in \mathbb{R} \mid P(x)\}$ nghĩa là tập nghiệm của điều kiện $P(x)$.`,
                whyThisStep: 'Không thể lấy giao hay hiệu chính xác nếu chưa biết A và B trải từ số nào đến số nào trên trục số.',
                pitfallToAvoid: tex`Đừng nhầm dấu $\le$ (ngoặc vuông) ở tập $A$ với dấu $<$ (ngoặc tròn) ở tập $B$.`
              }
            },
            {
              stepIndex: 2,
              title: 'Phá dấu giá trị tuyệt đối của tập A',
              actionTag: 'Phá trị tuyệt đối',
              latex: tex`\hlT{|x - 1| \le 2} \iff \hlR{-2} \le \hlA{x - 1} \le \hlR{2}`,
              transitionLabel: 'Áp dụng |U| <= a <=> -a <= U <= a',
              explanation: tex`Với số dương $2 > 0$, bất phương trình $|x - 1| \le 2$ tương đương với biểu thức bên trong $x - 1$ bị kẹp giữa $-2$ và $2$.`,
              narrationText: 'Áp dụng quy tắc trị tuyệt đối nhỏ hơn hoặc bằng một số dương, ta kẹp biểu thức x trừ 1 nằm giữa âm 2 và dương 2.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-abs-value',
                  role: 'prerequisite',
                  whyUsed: 'Phá bất phương trình trị tuyệt đối dạng |U| <= a.',
                  mappings: [
                    { symbolLatex: tex`A`, expressionLatex: tex`x - 1`, note: 'Biểu thức trong trị tuyệt đối' },
                    { symbolLatex: tex`k`, expressionLatex: tex`2`, note: 'Hằng số biên dương' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dạng $|U| \le k$ với $k > 0$.`,
                whyThisStep: 'Đưa bất phương trình trị tuyệt đối về bất phương trình kép bậc nhất không còn dấu gạch đứng.',
                pitfallToAvoid: tex`Nhiều bạn quên chặn dưới $-2$ mà chỉ viết $x - 1 \le 2$ làm tập $A$ bị phình ra tận $-\infty$!`
              }
            },
            {
              stepIndex: 3,
              title: 'Cô lập x để xác định đoạn A',
              actionTag: 'Cộng 1 vào ba vế',
              latex: tex`-2 \hlM{+ 1} \le x \le 2 \hlM{+ 1} \iff \hlR{-1 \le x \le 3} \implies A = \hlR{[-1, 3]}`,
              transitionLabel: 'Chuyển -1 sang hai đầu thành +1',
              explanation: tex`Cộng $1$ vào cả ba vế của bất phương trình kép: $-2 + 1 = -1$ và $2 + 1 = 3$. Vì dấu là $\le$ nên cả hai đầu mút đều lấy ngoặc vuông: $A = [-1, 3]$.`,
              narrationText: 'Cộng thêm 1 vào cả ba vế, ta thu được x lớn hơn hoặc bằng âm 1 và nhỏ hơn hoặc bằng 3. Vậy tập A là đoạn đóng từ âm 1 đến 3.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-eq-linear-ineq',
                  role: 'prerequisite',
                  whyUsed: 'Cộng cùng một số vào các vế bất phương trình thì chiều không đổi.',
                  mappings: [
                    { symbolLatex: tex`x`, expressionLatex: tex`x`, note: 'Ẩn số cần cô lập' }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Tính -2 + 1 = -1.',
                  mappings: [
                    { symbolLatex: tex`a + b`, expressionLatex: tex`-2 + 1 = -1`, note: 'Cộng số âm với số dương' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Ở giữa đang là $x - 1$, muốn còn mỗi $x$ thì phải cộng $1$.`,
                whyThisStep: 'Tìm ra biên trái và biên phải rõ ràng của tập A trên trục số.',
                pitfallToAvoid: 'Nhớ cộng 1 cho CẢ vế trái lẫn vế phải, đừng chỉ cộng mỗi vế phải!'
              }
            },
            {
              stepIndex: 4,
              title: 'Tìm nghiệm của tam thức bậc hai trong tập B',
              actionTag: 'Phân tích nhân tử',
              latex: tex`\hlT{x^2 - 4x + 3} < 0 \iff \hlR{(x - 1)(x - 3)} < 0`,
              transitionLabel: 'Nhẩm nghiệm a + b + c = 0 của bậc hai',
              explanation: tex`Tam thức $x^2 - 4x + 3$ có tổng hệ số $1 + (-4) + 3 = 0$, nên có hai nghiệm phân biệt $x_1 = 1$ và $x_2 = 3$, phân tích được thành $(x - 1)(x - 3) < 0$.`,
              narrationText: 'Xét bất phương trình bậc hai của tập B. Tổng các hệ số 1 trừ 4 cộng 3 bằng 0 nên tam thức có hai nghiệm là 1 và 3, tách thành tích của x trừ 1 nhân x trừ 3 nhỏ hơn 0.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'pre-eq-quadratic-viet',
                  role: 'prerequisite',
                  whyUsed: 'Nhẩm nghiệm Vi-ét a + b + c = 0 để tách nhân tử tam thức bậc hai.',
                  mappings: [
                    { symbolLatex: tex`a, b, c`, expressionLatex: tex`1, -4, 3`, note: 'Hệ số tam thức bậc hai' },
                    { symbolLatex: tex`x_1, x_2`, expressionLatex: tex`1, 3`, note: 'Hai nghiệm đơn' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tam thức bậc hai $ax^2 + bx + c$ có $a + b + c = 1 - 4 + 3 = 0$.`,
                whyThisStep: 'Phân tích nhân tử hoặc tìm 2 nghiệm để áp dụng quy tắc xét dấu "Trong trái, ngoài cùng".',
                pitfallToAvoid: tex`Khi viết nhân tử phải là $(x - x_1)(x - x_2) = (x - 1)(x - 3)$, không phải $(x + 1)(x + 3)$.`
              }
            },
            {
              stepIndex: 5,
              title: 'Xét dấu tam thức để xác định khoảng mở B',
              actionTag: 'Xét dấu bậc hai',
              latex: tex`(x - 1)(x - 3) < 0 \iff \hlR{1 < x < 3} \implies B = \hlR{(1, 3)}`,
              transitionLabel: 'Quy tắc Trong trái - Ngoài cùng (a = 1 > 0)',
              explanation: tex`Hệ số $a = 1 > 0$ mà bất phương trình cần dấu âm ($< 0$, trái dấu với $a$), nên $x$ nằm trong khoảng giữa hai nghiệm: $1 < x < 3$. Do dấu $<$ ngặt nên hai đầu dùng ngoặc tròn: $B = (1, 3)$.`,
              narrationText: 'Theo quy tắc trong trái ngoài cùng với hệ số a bằng 1 dương, biểu thức mang dấu âm khi x nằm giữa hai nghiệm 1 và 3. Vì dấu nhỏ hơn ngặt nên B là khoảng mở từ 1 đến 3.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-eq-quadratic-viet',
                  role: 'prerequisite',
                  whyUsed: 'Xét dấu tam thức bậc hai: trong khoảng hai nghiệm trái dấu với hệ số a.',
                  mappings: [
                    { symbolLatex: tex`a`, expressionLatex: tex`1 > 0`, note: 'Hệ số bậc hai dương' },
                    { symbolLatex: tex`(x_1, x_2)`, expressionLatex: tex`(1, 3)`, note: 'Khoảng trái dấu với a' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hệ số $a = 1 > 0$, yêu cầu tam thức $< 0$ (trái dấu $a$).`,
                whyThisStep: 'Chốt tập hợp B dưới dạng khoảng mở trên trục số.',
                pitfallToAvoid: 'Dấu < ngặt tuyệt đối không được lấy đầu mút 1 và 3 vào tập B.'
              }
            },
            {
              stepIndex: 6,
              title: 'Xác định Giao và Hợp của hai tập A và B',
              actionTag: 'Lấy Giao & Hợp',
              latex: tex`\begin{aligned}
A \cap B &= \hlA{[-1, 3]} \cap \hlA{(1, 3)} = \hlR{(1, 3)} \\
A \cup B &= \hlA{[-1, 3]} \cup \hlA{(1, 3)} = \hlR{[-1, 3]}
\end{aligned}`,
              transitionLabel: 'Nhận xét B = (1, 3) nằm trọn bên trong A = [-1, 3]',
              explanation: tex`Dễ thấy mọi số thuộc khoảng $(1, 3)$ đều nằm trong đoạn $[-1, 3]$, tức là $B \subset A$. Khi $B \subset A$ thì phần chung $A \cap B = B = (1, 3)$ và phần gộp chung $A \cup B = A = [-1, 3]$.`,
              narrationText: 'Quan sát trên trục số, toàn bộ khoảng mở từ 1 đến 3 của B nằm lọt bên trong đoạn đóng từ âm 1 đến 3 của A. Do đó giao của A và B chính là khoảng mở 1 đến 3, còn hợp của A và B chính là đoạn đóng âm 1 đến 3.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch1-set-operations',
                  role: 'primary',
                  whyUsed: 'Tính chất giao và hợp khi B là tập con của A.',
                  mappings: [
                    { symbolLatex: tex`A`, expressionLatex: tex`[-1, 3]`, note: 'Đoạn lớn chứa B' },
                    { symbolLatex: tex`B`, expressionLatex: tex`(1, 3)`, note: 'Khoảng con nằm trong A' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`So sánh các đầu mút: $-1 < 1 < 3 \le 3$, suy ra $B \subset A$.`,
                whyThisStep: 'Tìm nhanh giao và hợp bằng quan hệ bao hàm trên trục số.',
                pitfallToAvoid: tex`Ở phép giao, điểm $3$ thuộc $A$ nhưng KHÔNG thuộc $B$, nên $3 \notin A \cap B$ (phải dùng ngoặc tròn ở $3$).`
              }
            },
            {
              stepIndex: 7,
              title: 'Xác định Hiệu A \\ B (kiểm tra kỹ hai đầu mút 1 và 3)',
              actionTag: 'Lấy Hiệu tập hợp',
              latex: tex`A \setminus B = \hlA{[-1, 3]} \setminus \hlC{(1, 3)} = \hlR{[-1, 1]} \cup \hlR{\{3\}}`,
              transitionLabel: 'Loại bỏ khoảng mở (1, 3) khỏi đoạn [-1, 3]',
              explanation: tex`Từ đoạn $[-1, 3]$, ta khoét bỏ phần ruột mở $(1, 3)$. Điểm $x = 1$ thuộc $A$ và không thuộc $B$ nên được giữ lại thành ngoặc vuông $[-1, 1]$. Đặc biệt, điểm đơn lẻ $x = 3$ cũng thuộc $A$ và không thuộc $B$ nên vẫn còn sót lại tập một phần tử $\{3\}$!`,
              narrationText: 'Cuối cùng, để tìm hiệu A trừ B, ta lấy đoạn đóng từ âm 1 đến 3 bỏ đi khoảng mở từ 1 đến 3. Lưu ý cực kỳ quan trọng: cả điểm 1 và điểm 3 đều nằm trong A nhưng không nằm trong B, nên chúng không bị gạch bỏ. Kết quả thu được là đoạn đóng từ âm 1 đến 1 hợp với tập đơn tử chứa số 3.',
              durationMs: 5500,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch1-set-operations',
                  role: 'primary',
                  whyUsed: 'Định nghĩa hiệu hai tập hợp: giữ phần tử thuộc A nhưng không thuộc B.',
                  mappings: [
                    { symbolLatex: tex`A \setminus B`, expressionLatex: tex`\{x \in [-1, 3] \mid x \notin (1, 3)\}`, note: 'Giữ lại cả biên x = 1 và x = 3' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đầu mút $3$ ở $A$ là ngoặc vuông $]$ nhưng ở $B$ là ngoặc tròn $)$.`,
                whyThisStep: 'Kiểm tra từng đầu mút xem có bị tập B xóa mất hay không.',
                pitfallToAvoid: tex`90% sinh viên mất điểm câu này vì bỏ quên điểm cô lập $\{3\}$ ở đầu bên phải!`
              }
            }
          ]
        },
        {
          id: 'tcc1-ch1-ex-demorgan-simplify',
          difficulty: 'trung-binh',
          title: 'Rút gọn biểu thức tập hợp bằng Luật De Morgan',
          problemStatement: tex`Cho $A, B$ là hai tập con của tập vũ trụ $E$. Sử dụng các phép biến đổi đại số tập hợp và luật De Morgan để rút gọn biểu thức $M = (A \setminus B)^c \cap A$.`,
          problemLatex: tex`M = (A \setminus B)^c \cap A`,
          goalSummary: 'Đổi phép hiệu sang phép giao với phần bù, phá ngoặc phần bù bằng luật De Morgan rồi dùng luật phân phối để thu gọn tối đa.',
          finalAnswerLatex: tex`M = A \cap B`,
          steps: [
            {
              stepIndex: 1,
              title: 'Viết lại biểu thức tập hợp cần rút gọn',
              actionTag: 'Nhận diện biểu thức',
              latex: tex`M = (\hlT{A \setminus B})^c \cap A`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Biểu thức có phép lấy phần bù $(\dots)^c$ bọc bên ngoài phép hiệu $A \setminus B$. Luật De Morgan chỉ áp dụng trực tiếp cho hợp hoặc giao, nên ta phải đổi dấu $\setminus$ trước.`,
              narrationText: 'Ta xuất phát từ biểu thức phần bù của A trừ B tất cả đem giao với A. Vì luật De Morgan chỉ dùng cho phép hợp và phép giao, bước đầu tiên ta cần đổi phép hiệu A trừ B sang phép giao.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch1-set-operations',
                  role: 'primary',
                  whyUsed: 'Nhận diện cấu trúc hiệu và phần bù tập hợp.',
                  mappings: [
                    { symbolLatex: tex`A \setminus B`, expressionLatex: tex`A \setminus B`, note: 'Cụm hiệu bên trong dấu phần bù' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dấu hiệu $\setminus$ nằm dưới mũ phần bù $(\dots)^c$.`,
                whyThisStep: 'Chuẩn bị đưa toàn bộ biểu thức về 3 phép toán chuẩn: Hợp, Giao, Phần bù.',
                pitfallToAvoid: tex`Không tồn tại công thức $(A \setminus B)^c = A^c \setminus B^c$ đâu nhé!`
              }
            },
            {
              stepIndex: 2,
              title: 'Chuyển phép hiệu A \\ B thành giao với phần bù',
              actionTag: 'Đổi hiệu sang giao',
              latex: tex`M = \hlT{(A \cap \hlR{B^c})^c} \cap A`,
              transitionLabel: 'Thay A \\ B = A ∩ B^c',
              explanation: tex`Theo định nghĩa, "thuộc $A$ nhưng không thuộc $B$" chính là "vừa thuộc $A$, vừa thuộc phần bù $B^c$", nên $A \setminus B = A \cap B^c$.`,
              narrationText: 'Thay hiệu A trừ B bằng A giao với phần bù của B. Bây giờ bên trong dấu ngoặc đã trở thành phép giao chuẩn chỉnh.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch1-set-operations',
                  role: 'primary',
                  whyUsed: 'Hằng đẳng thức chuyển hiệu thành giao với phần bù: A \\ B = A ∩ B^c.',
                  mappings: [
                    { symbolLatex: tex`A \setminus B`, expressionLatex: tex`A \cap B^c`, note: 'Biểu diễn qua phép giao' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mọi chỗ có $X \setminus Y$ trong bài chứng minh tập hợp.`,
                whyThisStep: 'Xóa bỏ phép hiệu (vốn không giao hoán, không kết hợp) để dùng được De Morgan.',
                pitfallToAvoid: 'Chỉ lấy phần bù ở tập đứng sau (B^c), giữ nguyên tập đứng trước (A).'
              }
            },
            {
              stepIndex: 3,
              title: 'Phá ngoặc phần bù bằng Luật De Morgan',
              actionTag: 'Áp dụng De Morgan',
              latex: tex`M = \left(\hlR{A^c} \hlA{\cup} \hlT{(B^c)^c}\right) \cap A`,
              transitionLabel: 'Áp dụng (X ∩ Y)^c = X^c ∪ Y^c',
              explanation: tex`Áp dụng luật De Morgan cho phép giao: dấu phần bù đi vào từng thành phần và lật ngược dấu giao $\cap$ thành dấu hợp $\cup$, cho ta $A^c \cup (B^c)^c$.`,
              narrationText: 'Áp dụng luật De Morgan cho phần bù của một giao: ta lấy phần bù từng tập thành phần và lật ngược dấu giao ở giữa thành dấu hợp.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch1-set-operations',
                  role: 'primary',
                  whyUsed: 'Luật De Morgan: phần bù của giao bằng hợp các phần bù.',
                  mappings: [
                    { symbolLatex: tex`(X \cap Y)^c`, expressionLatex: tex`(A \cap B^c)^c`, note: 'Với X = A và Y = B^c' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cụm $(X \cap Y)^c$.`,
                whyThisStep: 'Phá bỏ mũ phần bù tổng bên ngoài ngoặc.',
                pitfallToAvoid: tex`Nhớ đổi $\cap$ thành $\cup$, nếu giữ nguyên $\cap$ là sai hoàn toàn.`
              }
            },
            {
              stepIndex: 4,
              title: 'Khử phần bù kép (B^c)^c = B',
              actionTag: 'Khử phủ định kép',
              latex: tex`M = (\hlA{A^c \cup} \hlR{B}) \hlT{\cap A}`,
              transitionLabel: 'Rút gọn (B^c)^c = B',
              explanation: tex`Phần bù của phần bù quay về chính tập ban đầu: $(B^c)^c = B$ (tương tự phủ định của phủ định trong logic).`,
              narrationText: 'Phần bù hai lần liên tiếp của B quay trở lại bằng chính tập B. Ta được mở ngoặc phần bù của A hợp với B đóng ngoặc rồi giao với A.',
              durationMs: 3600,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch1-set-operations',
                  role: 'primary',
                  whyUsed: 'Quy tắc phần bù kép (phủ định kép): (B^c)^c = B.',
                  mappings: [
                    { symbolLatex: tex`(B^c)^c`, expressionLatex: tex`B`, note: 'Lấy phần bù 2 lần hoàn nguyên tập B' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hai chữ $c$ chồng lên nhau $(B^c)^c$.`,
                whyThisStep: 'Làm gọn biểu thức trước khi nhân phân phối.',
                pitfallToAvoid: 'Không có bẫy lớn ở bước này, giống như -(-b) = b trong đại số.'
              }
            },
            {
              stepIndex: 5,
              title: 'Áp dụng luật phân phối của phép giao đối với phép hợp',
              actionTag: 'Phân phối tập hợp',
              latex: tex`M = \hlT{(A^c \cap A)} \cup \hlR{(B \cap A)}`,
              transitionLabel: 'Phân phối ∩ A vào từng hạng tử trong ngoặc',
              explanation: tex`Đưa phép $\cap A$ phân phối vào từng tập trong ngoặc $(A^c \cup B)$, dấu $\cup$ nằm ở giữa: $(A^c \cap A) \cup (B \cap A)$.`,
              narrationText: 'Áp dụng luật phân phối của phép giao đối với phép hợp, ta lấy từng thành phần trong ngoặc đem giao với A rồi nối lại bằng dấu hợp.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch1-set-operations',
                  role: 'primary',
                  whyUsed: 'Luật phân phối: (X ∪ Y) ∩ Z = (X ∩ Z) ∪ (Y ∩ Z).',
                  mappings: [
                    { symbolLatex: tex`X, Y, Z`, expressionLatex: tex`A^c,\; B,\; A`, note: 'Ba tập hợp trong luật phân phối' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Bên ngoài là $\cap A$, bên trong có $A^c$ — khi ghép $A^c \cap A$ sẽ triệt tiêu về rỗng!`,
                whyThisStep: 'Ghép A với A^c lại gần nhau để triệt tiêu.',
                pitfallToAvoid: 'Khi phân phối phải đặt đúng dấu ∩ ở trong hai ngoặc nhỏ và dấu ∪ ở chính giữa.'
              }
            },
            {
              stepIndex: 6,
              title: 'Triệt tiêu giao của một tập với phần bù của nó',
              actionTag: 'Triệt tiêu về rỗng',
              latex: tex`M = \hlC{\varnothing} \cup (B \cap A)`,
              transitionLabel: 'Thay A^c ∩ A = ∅',
              explanation: tex`Không có phần tử nào vừa nằm ngoài $A$ ($x \in A^c$) lại vừa nằm trong $A$ ($x \in A$), nên $A^c \cap A = \varnothing$.`,
              narrationText: 'Giao của phần bù tập A với chính tập A bằng tập rỗng vì không phần tử nào vừa thuộc A vừa không thuộc A.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch1-set-operations',
                  role: 'primary',
                  whyUsed: 'Tính chất phần bù: A^c ∩ A = ∅.',
                  mappings: [
                    { symbolLatex: tex`A^c \cap A`, expressionLatex: tex`\varnothing`, note: 'Hai tập rời nhau hoàn toàn' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cụm $A^c \cap A$.`,
                whyThisStep: 'Loại bỏ một nhánh của phép hợp bằng tập rỗng.',
                pitfallToAvoid: tex`Đừng nhầm giữa $A^c \cap A = \varnothing$ với $A^c \cup A = E$ (tập vũ trụ).`
              }
            },
            {
              stepIndex: 7,
              title: 'Thu gọn hợp với tập rỗng và giao hoán kết quả',
              actionTag: 'Kết luận',
              latex: tex`M = B \cap A = \hlR{A \cap B}`,
              transitionLabel: '∅ ∪ X = X và tính giao hoán B ∩ A = A ∩ B',
              explanation: tex`Hợp của tập rỗng $\varnothing$ với bất kỳ tập nào cũng bằng chính tập đó, và phép giao có tính giao hoán $B \cap A = A \cap B$. Ta hoàn tất rút gọn!`,
              narrationText: 'Tập rỗng hợp với tập nào cũng bằng chính tập đó. Đổi thứ tự giao hoán B giao A thành A giao B, ta thu được kết quả rút gọn cuối cùng là A giao B.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch1-set-operations',
                  role: 'primary',
                  whyUsed: 'Phần tử trung hòa của phép hợp (∅ ∪ X = X) và tính giao hoán của phép giao.',
                  mappings: [
                    { symbolLatex: tex`\varnothing \cup X`, expressionLatex: tex`B \cap A = A \cap B`, note: 'Kết quả tối giản' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tập rỗng $\varnothing$ đứng cạnh dấu hợp $\cup$.`,
                whyThisStep: 'Đưa kết quả về dạng chuẩn gọn đẹp nhất.',
                pitfallToAvoid: tex`Chú ý $\varnothing \cup X = X$, còn $\varnothing \cap X = \varnothing$.`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc1-ch1-q1-set-diff',
          question: tex`Trên trục số thực $\mathbb{R}$, hiệu của hai tập hợp $(-2, 5] \setminus [1, 5)$ bằng tập nào dưới đây?`,
          options: [
            tex`(-2, 1) \cup \{5\}`,
            tex`(-2, 1]`,
            tex`(-2, 1)`,
            tex`[-2, 1) \cup \{5\}`
          ],
          correctIndex: 0,
          explanation: tex`Điểm $1$ nằm trong $[1, 5)$ nên bị loại bỏ khỏi $(-2, 5]$, để lại ngoặc tròn $(-2, 1)$. Ngược lại, điểm $5$ thuộc $(-2, 5]$ nhưng KHÔNG thuộc $[1, 5)$ nên không bị loại, còn sót lại $\{5\}$. Vậy đáp án đúng là $(-2, 1) \cup \{5\}$.`
        },
        {
          id: 'tcc1-ch1-q2-demorgan',
          question: tex`Với $A, B, C$ là các tập con của tập vũ trụ $E$, theo luật De Morgan biểu thức $(A \cup B^c)^c$ tương đương với biểu thức nào?`,
          options: [
            tex`A^c \cup B`,
            tex`A^c \cap B`,
            tex`A^c \cap B^c`,
            tex`A \setminus B`
          ],
          correctIndex: 1,
          explanation: tex`Áp dụng luật De Morgan: $(A \cup B^c)^c = A^c \cap (B^c)^c = A^c \cap B$.`
        },
        {
          id: 'tcc1-ch1-q3-cartesian',
          question: tex`Cho tập $A = \{1, 2, 3\}$ và tập $B = \{a, b\}$. Số phần tử của tích Đề-các $A \times B$ là bao nhiêu?`,
          options: [
            tex`5`,
            tex`6`,
            tex`8`,
            tex`9`
          ],
          correctIndex: 1,
          explanation: tex`Theo công thức lực lượng tích Đề-các: $|A \times B| = |A| \cdot |B| = 3 \cdot 2 = 6$ cặp có thứ tự.`
        }
      ]
    },

    // =========================================================================
    // 2. SỐ PHỨC DẠNG ĐẠI SỐ, SỐ PHỨC LIÊN HỢP, MÔĐUN & PHÉP CHIA
    // =========================================================================
    {
      id: 'tcc1-ch1-complex-algebraic',
      kind: 'main',
      courseId: 'tcc1',
      chapterId: 'tcc1-ch1-sets-complex-maps',
      order: 2,
      title: 'Số phức dạng Đại số, Số phức Liên hợp, Môđun & Phép chia',
      shortTitle: 'Số phức dạng đại số & Phép chia',
      level: 'co-ban',
      universityTopic: 'Đại số cơ sở — Trường Số phức',
      formulaLatex: tex`z = a + bi \;\;(i^2 = -1), \quad \overline{z} = a - bi, \quad |z| = \sqrt{a^2 + b^2}, \quad \frac{z_1}{z_2} = \frac{z_1 \cdot \overline{z_2}}{|z_2|^2}`,
      conditionsLatex: tex`a, b \in \mathbb{R} \;\; (a = \operatorname{Re} z,\; b = \operatorname{Im} z); \quad z_2 = c + di \neq 0 \iff c^2 + d^2 > 0`,
      plainLanguage: tex`Số phức $z = a + bi$ ghép một số thực $a$ (phần thực) với $b$ lần đơn vị ảo $i$ (trong đó $i^2 = -1$). Cộng trừ nhân số phức giống hệt nhân đa thức lớp 8 rồi hễ gặp $i^2$ thì thay bằng $-1$. Riêng khi **chia số phức**, ta không chia trực tiếp mà nhân cả tử và mẫu với **số phức liên hợp của mẫu** ($\overline{c + di} = c - di$) để biến mẫu số thành số thực dương $c^2 + d^2$!`,
      miniExampleLatex: tex`\frac{1 + 3i}{1 - i} = \frac{(1 + 3i)(1 + i)}{1^2 + (-1)^2} = \frac{1 + 4i + 3i^2}{2} = \frac{-2 + 4i}{2} = -1 + 2i`,
      miniExampleNote: tex`Nhân tử và mẫu với liên hợp của $1 - i$ là $1 + i$; mẫu số thành $1^2 + (-1)^2 = 2$ (tuyệt đối không còn $i$!).`,
      variants: [
        {
          title: 'Hằng đẳng thức nhân hai số phức liên hợp',
          latex: tex`z \cdot \overline{z} = (a + bi)(a - bi) = a^2 - (bi)^2 = a^2 + b^2 = |z|^2`,
          note: tex`Khác với số thực là $a^2 - b^2$, trong số phức nhờ $-i^2 = +1$ nên tích hai số liên hợp luôn bằng tổng hai bình phương $a^2 + b^2 \ge 0$.`
        },
        {
          title: 'Chu kỳ 4 của lũy thừa đơn vị ảo i',
          latex: tex`i^{4k} = 1, \quad i^{4k+1} = i, \quad i^{4k+2} = -1, \quad i^{4k+3} = -i \quad (k \in \mathbb{Z})`,
          note: tex`Muốn tính $i^n$ với $n$ lớn (ví dụ $i^{2027}$), chỉ cần lấy $n$ chia cho $4$ lấy số dư $r \in \{0, 1, 2, 3\}$ thì $i^n = i^r$.`
        },
        {
          title: 'Tính chất bảo toàn của Liên hợp và Môđun',
          latex: tex`\overline{z_1 \pm z_2} = \overline{z_1} \pm \overline{z_2}, \quad \overline{z_1 z_2} = \overline{z_1}\cdot\overline{z_2}, \quad |z_1 z_2| = |z_1|\cdot|z_2|, \quad \left|\frac{z_1}{z_2}\right| = \frac{|z_1|}{|z_2|}`,
          note: tex`Muốn tính môđun của một tích/thương phức tạp, hãy lấy tích/thương các môđun từng thừa số thay vì nhân bung hết ra!`
        }
      ],
      patternRecognition: [
        tex`Biểu thức có $i$ ở dưới mẫu số $\frac{A + Bi}{C + Di}$ yêu cầu tìm phần thực, phần ảo, môđun hoặc điểm biểu diễn hình học $M(a, b)$.`,
        tex`Phương trình chứa đồng thời cả $z$, $\overline{z}$ và $|z|$: phương pháp vạn năng là đặt $z = x + yi$ ($x, y \in \mathbb{R}$) rồi đồng nhất phần thực và phần ảo hai vế.`,
        tex`Tính tổng hoặc rút gọn các lũy thừa bậc cao của riêng đơn vị ảo $i^n$.`
      ],
      patternKeywords: [
        'so phuc', 'a + bi', 'lien hop', 'modun so phuc', 'chia so phuc', 'phan thuc phan ao', 'i^2 = -1'
      ],
      examTips: [
        tex`Nếu đề chỉ hỏi môđun $|z|$ của biểu thức dạng $z = \frac{(2+3i)^4 (1-i)}{(3-4i)^2}$, ĐỪNG khai triển! Hãy dùng $|z| = \frac{|2+3i|^4 \cdot |1-i|}{|3-4i|^2} = \frac{(\sqrt{13})^4 \cdot \sqrt{2}}{5^2} = \frac{169\sqrt{2}}{25}$, chỉ mất 15 giây!`,
        tex`Khi đồng nhất hai số phức $a + bi = c + di$ (với $a, b, c, d \in \mathbb{R}$), ta được hệ thực $a = c$ và $b = d$ (không mang chữ $i$ vào hệ phương trình thực).`
      ],
      classicMistakes: [
        tex`Nói phần ảo của $z = 3 - 4i$ là $-4i$: SAI! Phần ảo luôn là một **số thực** $b = -4$ (không kèm chữ $i$).`,
        tex`Tính môđun $|a + bi| = \sqrt{a^2 + (bi)^2} = \sqrt{a^2 - b^2}$: SAI NGHIÊM TRỌNG! Công thức đúng là $\sqrt{a^2 + b^2}$ với $a, b \in \mathbb{R}$ (tuyệt đối không bình phương chữ $i$ bên trong căn môđun).`
      ],
      prerequisiteIds: [
        'pre-arith-sign-mul',
        'pre-alg-distribute-factor',
        'pre-id-diff-squares',
        'pre-rad-nth-rules'
      ],
      relatedFormulaIds: [
        'tcc1-ch1-complex-trig-euler-demoivre'
      ],
      workedExamples: [
        {
          id: 'tcc1-ch1-ex-complex-div-mod',
          difficulty: 'de',
          title: 'Rút gọn thương số phức về dạng đại số và tính môđun',
          problemStatement: tex`Cho số phức $z = \frac{(2 + 3i)(1 - i)}{1 + 2i}$. Hãy đưa $z$ về dạng đại số $a + bi$, xác định phần thực, phần ảo và tính môđun $|z|$.`,
          problemLatex: tex`z = \frac{(2 + 3i)(1 - i)}{1 + 2i}`,
          goalSummary: 'Nhân thu gọn tử số trước, sau đó nhân cả tử và mẫu với số phức liên hợp của mẫu để khử i ở mẫu số rồi tính môđun.',
          finalAnswerLatex: tex`z = \frac{7}{5} - \frac{9}{5}i, \quad \operatorname{Re} z = \frac{7}{5}, \quad \operatorname{Im} z = -\frac{9}{5}, \quad |z| = \frac{\sqrt{130}}{5}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Quan sát biểu thức phân thức số phức',
              actionTag: 'Phân tích đề',
              latex: tex`z = \frac{\hlT{(2 + 3i)(1 - i)}}{1 + 2i}`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Tử số đang là tích của hai số phức $(2 + 3i)(1 - i)$, còn mẫu số là $1 + 2i$. Ta nên nhân gọn tử số thành một số phức đơn giản trước khi thực hiện phép chia.`,
              narrationText: 'Biểu thức z có tử số là tích hai số phức và mẫu số là 1 cộng 2 i. Bước đầu tiên ta nhân gọn tử số trước để tránh tính toán cồng kềnh.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch1-complex-algebraic',
                  role: 'primary',
                  whyUsed: 'Thực hiện phép nhân và phép chia số phức dạng đại số.',
                  mappings: [
                    { symbolLatex: tex`z_1`, expressionLatex: tex`(2 + 3i)(1 - i)`, note: 'Tử số cần thu gọn' },
                    { symbolLatex: tex`z_2`, expressionLatex: tex`1 + 2i`, note: 'Mẫu số khác 0' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Tử số là tích hai ngoặc chứa i, mẫu số chứa i.',
                whyThisStep: 'Thu gọn tử số thành một cụm C + Di duy nhất rồi mới nhân liên hợp mẫu sẽ ít nhầm dấu hơn nhiều.',
                pitfallToAvoid: 'Đừng vội nhân liên hợp ngay khi tử số còn đang có hai ngoặc chưa nhân với nhau.'
              }
            },
            {
              stepIndex: 2,
              title: 'Nhân phân phối hai ngoặc trên tử số',
              actionTag: 'Nhân phân phối',
              latex: tex`z = \frac{\hlR{2 - 2i + 3i - 3i^2}}{1 + 2i}`,
              transitionLabel: 'Nhân từng hạng tử của (2 + 3i) với (1 - i)',
              explanation: tex`Nhân phân phối như đa thức: $2 \cdot 1 = 2$, $2 \cdot (-i) = -2i$, $3i \cdot 1 = +3i$, và $3i \cdot (-i) = -3i^2$.`,
              narrationText: 'Nhân phân phối tử số: 2 nhân 1 là 2, 2 nhân âm i là trừ 2 i, 3 i nhân 1 là cộng 3 i, và 3 i nhân âm i là trừ 3 i bình phương.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Nhân phân phối hai nhị thức (a + b)(c + d).',
                  mappings: [
                    { symbolLatex: tex`(a + b)(c + d)`, expressionLatex: tex`(2 + 3i)(1 - i)`, note: 'Nhân từng cặp hạng tử' }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-mul',
                  role: 'prerequisite',
                  whyUsed: 'Xác định dấu (+3i)(-i) = -3i^2.',
                  mappings: [
                    { symbolLatex: tex`(+)\cdot(-)`, expressionLatex: tex`(+3i)(-i) = -3i^2`, note: 'Dương nhân âm ra âm' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Tích hai nhị thức bậc nhất theo i.',
                whyThisStep: 'Phá bỏ ngoặc ở tử số.',
                pitfallToAvoid: 'Viết rõ -3i^2 trước, đừng vừa nhân vừa nhẩm đổi dấu i^2 = -1 trong đầu rất dễ nhầm thành -3!'
              }
            },
            {
              stepIndex: 3,
              title: 'Thay i^2 = -1 trên tử số',
              actionTag: 'Thay i^2 = -1',
              latex: tex`z = \frac{2 - 2i + 3i \hlT{- 3(-1)}}{1 + 2i} = \frac{2 - 2i + 3i \hlR{+ 3}}{1 + 2i}`,
              transitionLabel: 'Áp dụng định nghĩa i^2 = -1',
              explanation: tex`Thay $i^2 = -1$ vào hạng tử cuối: $-3i^2 = -3 \cdot (-1) = +3$.`,
              narrationText: 'Thay i bình phương bằng âm 1 vào hạng tử cuối cùng: âm 3 nhân âm 1 đổi dấu thành cộng 3.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch1-complex-algebraic',
                  role: 'primary',
                  whyUsed: 'Tính chất cốt lõi của đơn vị ảo: i^2 = -1.',
                  mappings: [
                    { symbolLatex: tex`i^2`, expressionLatex: tex`-1`, note: '-3i^2 = +3' }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-mul',
                  role: 'prerequisite',
                  whyUsed: 'Âm nhân âm ra dương: (-3)(-1) = +3.',
                  mappings: [
                    { symbolLatex: tex`(-)\cdot(-)`, expressionLatex: tex`(-3)(-1) = +3`, note: 'Đổi dấu thành cộng' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Xuất hiện $i^2$.`,
                whyThisStep: 'Biến hạng tử chứa i^2 về số thực thuần túy.',
                pitfallToAvoid: 'Lỗi kinh điển nhất: quên đổi dấu từ -3i^2 thành +3.'
              }
            },
            {
              stepIndex: 4,
              title: 'Gom phần thực và phần ảo trên tử số',
              actionTag: 'Thu gọn tử số',
              latex: tex`z = \frac{\hlR{(2 + 3)} + \hlR{(-2 + 3)i}}{1 + 2i} = \frac{\hlR{5 + i}}{1 + 2i}`,
              transitionLabel: 'Gom số thực riêng, hệ số của i riêng',
              explanation: tex`Cộng phần thực $2 + 3 = 5$ và cộng hệ số phần ảo $(-2 + 3)i = 1i = i$. Tử số gọn thành $5 + i$.`,
              narrationText: 'Gom các số thực 2 cộng 3 bằng 5, và các phần ảo trừ 2 i cộng 3 i bằng cộng i. Phân thức thu gọn thành 5 cộng i chia cho 1 cộng 2 i.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch1-complex-algebraic',
                  role: 'primary',
                  whyUsed: 'Cộng các thành phần thực với nhau và ảo với nhau.',
                  mappings: [
                    { symbolLatex: tex`a`, expressionLatex: tex`2 + 3 = 5`, note: 'Phần thực tử số' },
                    { symbolLatex: tex`b`, expressionLatex: tex`-2 + 3 = 1`, note: 'Phần ảo tử số' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Nhiều số hạng thực và ảo nằm xen kẽ.',
                whyThisStep: 'Đưa về chuẩn dạng chia hai số phức z_1 / z_2.',
                pitfallToAvoid: 'Chỉ cộng hệ số đứng trước i, không biến -2i + 3i thành i^2.'
              }
            },
            {
              stepIndex: 5,
              title: 'Nhân cả tử và mẫu với số phức liên hợp của mẫu',
              actionTag: 'Nhân liên hợp mẫu',
              latex: tex`z = \frac{(5 + i)\hlA{(1 - 2i)}}{(1 + 2i)\hlA{(1 - 2i)}}`,
              transitionLabel: 'Liên hợp của mẫu (1 + 2i) là (1 - 2i)',
              explanation: tex`Mẫu số là $z_2 = 1 + 2i$ có số phức liên hợp là $\overline{z_2} = 1 - 2i$. Nhân cả tử lẫn mẫu với $(1 - 2i)$ để khử đơn vị ảo $i$ ở mẫu.`,
              narrationText: 'Để thực hiện phép chia cho 1 cộng 2 i, ta nhân cả tử số và mẫu số với số phức liên hợp của mẫu là 1 trừ 2 i.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch1-complex-algebraic',
                  role: 'primary',
                  whyUsed: 'Quy tắc chia số phức: nhân tử và mẫu với liên hợp của mẫu số.',
                  mappings: [
                    { symbolLatex: tex`z_2`, expressionLatex: tex`1 + 2i`, note: 'Mẫu số ban đầu' },
                    { symbolLatex: tex`\overline{z_2}`, expressionLatex: tex`1 - 2i`, note: 'Đổi dấu phần ảo của mẫu' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đơn vị ảo $i$ nằm ở mẫu số $1 + 2i$.`,
                whyThisStep: 'Biến mẫu số thành số thực dương để tách được dạng a + bi.',
                pitfallToAvoid: 'Phải lấy liên hợp của MẪU SỐ (1 - 2i), đừng lấy nhầm liên hợp của tử số (5 - i)!'
              }
            },
            {
              stepIndex: 6,
              title: 'Khai triển tử số và dùng công thức tổng bình phương dưới mẫu',
              actionTag: 'Khai triển tử & mẫu',
              latex: tex`z = \frac{\hlR{5 - 10i + i - 2i^2}}{\hlR{1^2 + 2^2}} = \frac{5 - 9i \hlT{- 2(-1)}}{\hlR{5}}`,
              transitionLabel: 'Mẫu (1 + 2i)(1 - 2i) = 1^2 + 2^2 = 5',
              explanation: tex`Ở mẫu số: $(1 + 2i)(1 - 2i) = 1^2 + 2^2 = 1 + 4 = 5$. Ở tử số: nhân phân phối $(5 + i)(1 - 2i) = 5 - 10i + i - 2i^2$, gom $-10i + i = -9i$ và thay $i^2 = -1$.`,
              narrationText: 'Dưới mẫu số, tích của 1 cộng 2 i với liên hợp 1 trừ 2 i bằng 1 bình cộng 2 bình bằng 5. Trên tử số, nhân phân phối ta được 5 trừ 10 i cộng i trừ 2 i bình phương, thu gọn thành 5 trừ 9 i trừ 2 nhân âm 1.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch1-complex-algebraic',
                  role: 'primary',
                  whyUsed: 'Tích số phức với liên hợp z_2 * conj(z_2) = c^2 + d^2.',
                  mappings: [
                    { symbolLatex: tex`c^2 + d^2`, expressionLatex: tex`1^2 + 2^2 = 5`, note: 'Mẫu số thực dương' }
                  ]
                },
                {
                  formulaId: 'pre-id-diff-squares',
                  role: 'prerequisite',
                  whyUsed: '(1 + 2i)(1 - 2i) = 1^2 - (2i)^2 = 1 - 4(-1) = 5.',
                  mappings: [
                    { symbolLatex: tex`a, b`, expressionLatex: tex`1,\; 2i`, note: 'Hằng đẳng thức hiệu hai bình phương' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mẫu số có dạng $(c + di)(c - di)$.`,
                whyThisStep: 'Tính nhanh mẫu số bằng c^2 + d^2 không sợ nhầm dấu.',
                pitfallToAvoid: tex`Nhớ là $1^2 + 2^2 = 5$, KHÔNG PHẢI $1^2 - 2^2 = -3$!`
              }
            },
            {
              stepIndex: 7,
              title: 'Tách thành dạng đại số chuẩn a + bi',
              actionTag: 'Tách phần thực & ảo',
              latex: tex`z = \frac{\hlR{7} - 9i}{5} = \hlR{\frac{7}{5}} \hlR{- \frac{9}{5}}i \implies \operatorname{Re} z = \frac{7}{5},\;\; \operatorname{Im} z = -\frac{9}{5}`,
              transitionLabel: 'Chia từng số hạng trên tử cho mẫu thực 5',
              explanation: tex`Trên tử có $5 + 2 = 7$, ta được $\frac{7 - 9i}{5}$. Chia riêng từng hạng tử cho $5$ ta có dạng đại số chuẩn $z = \frac{7}{5} - \frac{9}{5}i$, với phần thực $a = \frac{7}{5}$ và phần ảo $b = -\frac{9}{5}$.`,
              narrationText: 'Trên tử số 5 cộng 2 bằng 7. Chia riêng từng hạng tử cho mẫu số 5, ta được dạng đại số chuẩn là 7 phần 5 trừ 9 phần 5 i. Vậy phần thực là 7 phần 5 và phần ảo là âm 9 phần 5.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch1-complex-algebraic',
                  role: 'primary',
                  whyUsed: 'Đọc phần thực a và phần ảo b từ dạng chuẩn z = a + bi.',
                  mappings: [
                    { symbolLatex: tex`a`, expressionLatex: tex`\frac{7}{5}`, note: 'Phần thực Re(z)' },
                    { symbolLatex: tex`b`, expressionLatex: tex`-\frac{9}{5}`, note: 'Phần ảo Im(z) (không kèm i)' }
                  ]
                },
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Tách phân số có mẫu chung: (A - B)/5 = A/5 - B/5.',
                  mappings: [
                    { symbolLatex: tex`\frac{A - B}{m}`, expressionLatex: tex`\frac{7}{5} - \frac{9}{5}i`, note: 'Tách đôi phân số' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dạng $\frac{A + Bi}{M}$ với $M \in \mathbb{R}$.`,
                whyThisStep: 'Viết tách rời phần thực và phần ảo để kết luận chuẩn xác.',
                pitfallToAvoid: tex`Phần ảo là $-\frac{9}{5}$ (lấy cả dấu trừ đứng trước và tuyệt đối không viết chữ $i$ vào phần ảo).`
              }
            },
            {
              stepIndex: 8,
              title: 'Tính môđun |z| từ phần thực và phần ảo',
              actionTag: 'Tính môđun',
              latex: tex`|z| = \sqrt{\hlA{\left(\frac{7}{5}\right)^2} + \hlA{\left(-\frac{9}{5}\right)^2}} = \sqrt{\frac{49 + 81}{25}} = \hlR{\frac{\sqrt{130}}{5}}`,
              transitionLabel: 'Áp dụng |z| = căn(a^2 + b^2)',
              explanation: tex`Thay $a = \frac{7}{5}$ và $b = -\frac{9}{5}$ vào công thức môđun: $|z| = \sqrt{\frac{49}{25} + \frac{81}{25}} = \sqrt{\frac{130}{25}} = \frac{\sqrt{130}}{5}$. (Kiểm tra nhanh bằng tính chất môđun tích thương: $\frac{\sqrt{13}\cdot\sqrt{2}}{\sqrt{5}} = \sqrt{\frac{26}{5}} = \frac{\sqrt{130}}{5}$, khớp 100%!).`,
              narrationText: 'Cuối cùng, áp dụng công thức môđun bằng căn bậc hai của phần thực bình phương cộng phần ảo bình phương: căn của 49 phần 25 cộng 81 phần 25 bằng căn 130 phần 5.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch1-complex-algebraic',
                  role: 'primary',
                  whyUsed: 'Công thức tính môđun số phức |a + bi| = sqrt(a^2 + b^2).',
                  mappings: [
                    { symbolLatex: tex`a`, expressionLatex: tex`\frac{7}{5}`, note: 'a^2 = 49/25' },
                    { symbolLatex: tex`b`, expressionLatex: tex`-\frac{9}{5}`, note: 'b^2 = 81/25' }
                  ]
                },
                {
                  formulaId: 'pre-rad-nth-rules',
                  role: 'prerequisite',
                  whyUsed: 'Khai căn một thương: căn(130/25) = căn(130) / 5.',
                  mappings: [
                    { symbolLatex: tex`\sqrt{\frac{A}{B}}`, expressionLatex: tex`\frac{\sqrt{130}}{\sqrt{25}} = \frac{\sqrt{130}}{5}`, note: 'Khai căn mẫu số 25' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Đề yêu cầu tính |z| khi đã có dạng a + bi.',
                whyThisStep: 'Tìm khoảng cách từ điểm biểu diễn số phức z tới gốc tọa độ O.',
                pitfallToAvoid: 'Khi bình phương b = -9/5 phải ra số DƯƠNG +81/25, không phải -81/25.'
              }
            }
          ]
        },
        {
          id: 'tcc1-ch1-ex-complex-eq-conjugate',
          difficulty: 'trung-binh',
          title: 'Giải phương trình số phức chứa cả z và số phức liên hợp',
          problemStatement: tex`Tìm số phức $z$ thỏa mãn phương trình $2z + (1 - i)\overline{z} = 9 + i$.`,
          problemLatex: tex`2z + (1 - i)\overline{z} = 9 + i`,
          goalSummary: 'Đặt z = x + yi (x, y là số thực), thay liên hợp z ngang = x - yi vào phương trình rồi đồng nhất phần thực và phần ảo hai vế.',
          finalAnswerLatex: tex`z = 5 + 6i`,
          steps: [
            {
              stepIndex: 1,
              title: 'Đặt ẩn thực z = x + yi và thế vào phương trình',
              actionTag: 'Đặt z = x + yi',
              latex: tex`2\hlR{(x + yi)} + (1 - i)\hlR{(x - yi)} = 9 + i \quad (x, y \in \mathbb{R})`,
              transitionLabel: 'Đặt z = x + yi => liên hợp là x - yi',
              explanation: tex`Vì phương trình chứa đồng thời cả $z$ lẫn $\overline{z}$, ta không thể rút $z$ trực tiếp như phương trình bậc nhất một ẩn. Ta gọi $z = x + yi$ với $x, y \in \mathbb{R}$, suy ra $\overline{z} = x - yi$ và thế vào phương trình.`,
              narrationText: 'Vì phương trình có mặt cả z lẫn liên hợp của z, ta đặt z bằng x cộng y i với x, y là hai số thực. Khi đó số phức liên hợp của z là x trừ y i, ta thay cả hai vào phương trình.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch1-complex-algebraic',
                  role: 'primary',
                  whyUsed: 'Biểu diễn đại số của z và số phức liên hợp z ngang.',
                  mappings: [
                    { symbolLatex: tex`z`, expressionLatex: tex`x + yi`, note: 'x, y thuộc R' },
                    { symbolLatex: tex`\overline{z}`, expressionLatex: tex`x - yi`, note: 'Liên hợp đổi dấu phần ảo' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Trong cùng một phương trình xuất hiện cả $z$ và $\overline{z}$ (hoặc $|z|$).`,
                whyThisStep: 'Chuyển một phương trình phức về hệ hai phương trình thực quen thuộc.',
                pitfallToAvoid: 'Bắt buộc phải ghi điều kiện x, y là số thực (x, y thuộc R) thì mới được phép đồng nhất phần thực – phần ảo ở bước sau!'
              }
            },
            {
              stepIndex: 2,
              title: 'Nhân phân phối các ngoặc ở vế trái',
              actionTag: 'Nhân phân phối',
              latex: tex`\hlR{2x + 2yi} + \hlR{x - yi - xi + yi^2} = 9 + i`,
              transitionLabel: 'Khai triển 2(x + yi) và (1 - i)(x - yi)',
              explanation: tex`Nhân phân phối cụm đầu được $2x + 2yi$. Nhân phân phối cụm hai: $1 \cdot x = x$, $1 \cdot (-yi) = -yi$, $(-i) \cdot x = -xi$, và $(-i) \cdot (-yi) = +yi^2$.`,
              narrationText: 'Nhân phân phối vế trái: 2 nhân x cộng y i được 2 x cộng 2 y i; cụm 1 trừ i nhân x trừ y i khai triển thành x trừ y i trừ x i cộng y i bình phương.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Nhân phân phối mở các dấu ngoặc.',
                  mappings: [
                    { symbolLatex: tex`(a - b)(c - d)`, expressionLatex: tex`(1 - i)(x - yi)`, note: 'Chú ý (-i)(-yi) = +yi^2' }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-mul',
                  role: 'prerequisite',
                  whyUsed: 'Quy tắc nhân hai dấu âm: (-i)(-yi) = +yi^2.',
                  mappings: [
                    { symbolLatex: tex`(-)\cdot(-)`, expressionLatex: tex`(-i)(-yi) = +yi^2`, note: 'Âm nhân âm ra cộng' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Các dấu ngoặc chứa biến thực x, y và đơn vị ảo i.',
                whyThisStep: 'Tách rời từng số hạng để chuẩn bị gom nhóm thực và ảo.',
                pitfallToAvoid: 'Cẩn thận tích cuối cùng (-i)(-yi): hai dấu trừ nhân nhau ra dấu cộng (+yi^2), sau đó bước kế tiếp i^2 = -1 mới đổi lại thành -y!'
              }
            },
            {
              stepIndex: 3,
              title: 'Thay i^2 = -1 vào hạng tử +yi^2',
              actionTag: 'Thay i^2 = -1',
              latex: tex`2x + 2yi + x - yi - xi \hlR{- y} = 9 + i`,
              transitionLabel: 'Thay +yi^2 = y(-1) = -y',
              explanation: tex`Do $i^2 = -1$ nên hạng tử $+yi^2$ trở thành $-y$ (nay đã là một số hạng thực, không còn chứa $i$).`,
              narrationText: 'Thay i bình phương bằng âm 1, hạng tử cộng y i bình phương biến thành trừ y.',
              durationMs: 3600,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch1-complex-algebraic',
                  role: 'primary',
                  whyUsed: 'Áp dụng i^2 = -1.',
                  mappings: [
                    { symbolLatex: tex`yi^2`, expressionLatex: tex`-y`, note: 'Chuyển về phần thực' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hạng tử chứa $i^2$.`,
                whyThisStep: 'Đưa mọi hạng tử về bậc tối đa là bậc 1 theo i.',
                pitfallToAvoid: 'Sau khi thay i^2 = -1 thì -y thuộc nhóm PHẦN THỰC, không còn nằm ở nhóm phần ảo.'
              }
            },
            {
              stepIndex: 4,
              title: 'Gom nhóm phần thực và phần ảo ở vế trái',
              actionTag: 'Gom thực & ảo',
              latex: tex`\hlR{(3x - y)} + \hlR{(-x + y)}i = 9 + 1i`,
              transitionLabel: 'Nhóm không có i: 2x + x - y; nhóm có i: (2y - y - x)i',
              explanation: tex`Nhóm các số hạng không chứa $i$: $2x + x - y = 3x - y$. Nhóm các số hạng chứa $i$: $(2y - y - x)i = (-x + y)i$. Vế phải viết rõ là $9 + 1i$.`,
              narrationText: 'Gom các hạng tử không chứa i lại ta được 3 x trừ y. Gom các hạng tử chứa i và đặt i làm nhân tử chung ta được trừ x cộng y tất cả nhân i.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Đặt đơn vị ảo i làm nhân tử chung cho phần ảo.',
                  mappings: [
                    { symbolLatex: tex`ai + bi + ci`, expressionLatex: tex`(2y - y - x)i = (-x + y)i`, note: 'Thu gọn hệ số của i' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Vế trái đã sạch lũy thừa của i, chỉ còn thực và bậc nhất theo i.',
                whyThisStep: 'Đưa vế trái về đúng cấu trúc chuẩn A + Bi để so sánh với 9 + 1i.',
                pitfallToAvoid: 'Ở vế phải + i có nghĩa là hệ số phần ảo bằng +1 (đừng nhìn nhầm thành 0).'
              }
            },
            {
              stepIndex: 5,
              title: 'Đồng nhất phần thực và phần ảo hai vế lập hệ phương trình',
              actionTag: 'Đồng nhất hai số phức',
              latex: tex`\begin{cases} \hlA{3x - y} = \hlA{9} \\ \hlR{-x + y} = \hlR{1} \end{cases}`,
              transitionLabel: 'Hai số phức bằng nhau <=> Thực = Thực và Ảo = Ảo',
              explanation: tex`Vì $x, y \in \mathbb{R}$ nên $3x - y$ và $-x + y$ đều là số thực. Hai số phức bằng nhau khi và chỉ khi phần thực bằng nhau ($3x - y = 9$) và phần ảo bằng nhau ($-x + y = 1$).`,
              narrationText: 'Hai số phức bằng nhau khi và chỉ khi phần thực bằng phần thực và phần ảo bằng phần ảo. Ta thu được hệ hai phương trình bậc nhất hai ẩn thực: 3 x trừ y bằng 9 và trừ x cộng y bằng 1.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch1-complex-algebraic',
                  role: 'primary',
                  whyUsed: 'Điều kiện bằng nhau của hai số phức dạng đại số.',
                  mappings: [
                    { symbolLatex: tex`\operatorname{Re}`, expressionLatex: tex`3x - y = 9`, note: 'Phần thực hai vế' },
                    { symbolLatex: tex`\operatorname{Im}`, expressionLatex: tex`-x + y = 1`, note: 'Phần ảo hai vế' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đẳng thức $A + Bi = C + Di$ với $A, B, C, D \in \mathbb{R}$.`,
                whyThisStep: 'Loại bỏ hoàn toàn đơn vị ảo i, đưa bài toán về hệ bậc nhất lớp 9.',
                pitfallToAvoid: 'Không viết chữ i vào phương trình thứ hai của hệ!'
              }
            },
            {
              stepIndex: 6,
              title: 'Cộng đại số hai phương trình để tìm x',
              actionTag: 'Giải tìm x',
              latex: tex`(3x - x) + (\hlC{-y} + \hlC{y}) = 9 + 1 \iff 2x = 10 \iff \hlR{x = 5}`,
              transitionLabel: 'Cộng vế theo vế hai phương trình của hệ',
              explanation: tex`Quan sát thấy hệ số của $y$ ở hai phương trình là $-1$ và $+1$ đối nhau, ta cộng vế theo vế: $(3x - y) + (-x + y) = 9 + 1 \iff 2x = 10 \iff x = 5$.`,
              narrationText: 'Cộng vế theo vế hai phương trình, trừ y và cộng y triệt tiêu hết, còn lại 2 x bằng 10, suy ra x bằng 5.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-eq-linear-ineq',
                  role: 'prerequisite',
                  whyUsed: 'Giải phương trình bậc nhất 2x = 10.',
                  mappings: [
                    { symbolLatex: tex`ax = b`, expressionLatex: tex`2x = 10 \implies x = 5`, note: 'Chia hai vế cho 2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Hệ số của y ở hai dòng là -1 và +1 đối dấu nhau.',
                whyThisStep: 'Khử ngay ẩn y chỉ bằng một phép cộng.',
                pitfallToAvoid: 'Nhớ cộng cả vế phải: 9 + 1 = 10.'
              }
            },
            {
              stepIndex: 7,
              title: 'Thế x = 5 để tìm y và kết luận số phức z',
              actionTag: 'Tìm y & Kết luận',
              latex: tex`-\hlA{5} + y = 1 \iff y = 1 \hlM{+ 5} = \hlR{6} \implies z = \hlR{5 + 6i}`,
              transitionLabel: 'Thế x = 5 vào phương trình -x + y = 1',
              explanation: tex`Thế $x = 5$ vào phương trình thứ hai $-x + y = 1$, chuyển $-5$ sang vế phải thành $+5$ được $y = 6$. Vậy số phức cần tìm là $z = 5 + 6i$.`,
              narrationText: 'Thay x bằng 5 vào phương trình trừ x cộng y bằng 1, chuyển âm 5 sang vế phải thành cộng 5, ta tìm được y bằng 6. Kết luận số phức cần tìm là z bằng 5 cộng 6 i.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-transpose',
                  role: 'prerequisite',
                  whyUsed: 'Chuyển vế -5 sang phải đổi dấu thành +5.',
                  mappings: [
                    { symbolLatex: tex`-5`, expressionLatex: tex`+5`, note: 'Chuyển vế đổi dấu' }
                  ]
                },
                {
                  formulaId: 'tcc1-ch1-complex-algebraic',
                  role: 'primary',
                  whyUsed: 'Ráp lại x = 5, y = 6 vào z = x + yi.',
                  mappings: [
                    { symbolLatex: tex`z`, expressionLatex: tex`5 + 6i`, note: 'Nghiệm phức duy nhất' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Đã biết cả x = 5 và y = 6.',
                whyThisStep: 'Đề hỏi tìm số phức z chứ không hỏi tìm cặp (x, y), nên phải ráp lại thành z = 5 + 6i.',
                pitfallToAvoid: 'Đừng dừng lại ở x = 5, y = 6 mà quên viết câu kết luận z = 5 + 6i!'
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc1-ch1-q1-complex-im',
          question: tex`Cho số phức $z = \frac{5 - 5i}{1 + 2i}$. Phần ảo của số phức liên hợp $\overline{z}$ bằng bao nhiêu?`,
          options: [
            tex`3`,
            tex`-3`,
            tex`3i`,
            tex`-3i`
          ],
          correctIndex: 0,
          explanation: tex`Nhân liên hợp mẫu: $z = \frac{(5 - 5i)(1 - 2i)}{1^2 + 2^2} = \frac{5 - 15i + 10i^2}{5} = \frac{-5 - 15i}{5} = -1 - 3i$. Khi đó số phức liên hợp là $\overline{z} = -1 + 3i$, nên phần ảo của $\overline{z}$ là số thực $3$ (không kèm $i$).`
        },
        {
          id: 'tcc1-ch1-q2-i-power',
          question: tex`Giá trị rút gọn của lũy thừa $i^{2027}$ (với $i$ là đơn vị ảo, $i^2 = -1$) là:`,
          options: [
            tex`1`,
            tex`-1`,
            tex`i`,
            tex`-i`
          ],
          correctIndex: 3,
          explanation: tex`Chia số mũ cho $4$: $2027 = 4 \cdot 506 + 3$ (dư $3$). Theo tính tuần hoàn chu kỳ $4$, $i^{2027} = i^3 = i^2 \cdot i = -i$.`
        }
      ]
    },

    // =========================================================================
    // 3. DẠNG LƯỢNG GIÁC, DẠNG MŨ EULER, DE MOIVRE & KHAI CĂN SỐ PHỨC
    // =========================================================================
    {
      id: 'tcc1-ch1-complex-trig-euler-demoivre',
      kind: 'main',
      courseId: 'tcc1',
      chapterId: 'tcc1-ch1-sets-complex-maps',
      order: 3,
      title: 'Dạng Lượng giác, Dạng Mũ Euler, Công thức De Moivre & Khai căn Số phức',
      shortTitle: 'Dạng lượng giác, Euler & De Moivre',
      level: 'trung-binh',
      universityTopic: 'Đại số cơ sở — Lũy thừa & Khai căn Số phức',
      formulaLatex: tex`\begin{aligned}
&z = r(\cos\varphi + i\sin\varphi) = r e^{i\varphi}, \quad z^n = r^n(\cos n\varphi + i\sin n\varphi) \\
&\sqrt[n]{z} = w_k = \sqrt[n]{r}\left(\cos\frac{\varphi + k2\pi}{n} + i\sin\frac{\varphi + k2\pi}{n}\right), \quad k \in \{0, 1, \dots, n-1\}
\end{aligned}`,
      conditionsLatex: tex`z = a + bi \neq 0 \implies r = |z| = \sqrt{a^2 + b^2} > 0, \quad \cos\varphi = \frac{a}{r}, \quad \sin\varphi = \frac{b}{r}, \quad n \in \mathbb{N}^*`,
      plainLanguage: tex`Ở dạng đại số $a + bi$, việc tính $(1 - i\sqrt{3})^{20}$ hay tìm căn bậc $5$ gần như là cực hình. Nhưng khi chuyển số phức sang **tọa độ cực** gồm bán kính $r$ (môđun) và góc quay $\varphi$ (argument): nâng lũy thừa bậc $n$ theo **De Moivre** chỉ đơn giản là mũ $n$ bán kính ($r^n$) và nhân $n$ lần góc quay ($n\varphi$)! Còn khai căn bậc $n$ luôn sinh ra **đúng $n$ nghiệm phức** xếp thành $n$ đỉnh của một đa giác đều trên đường tròn tâm $O$.`,
      miniExampleLatex: tex`(1 + i)^8 = \left(\sqrt{2} e^{i\pi/4}\right)^8 = (\sqrt{2})^8 e^{i \cdot 8 \cdot \frac{\pi}{4}} = 16 e^{i2\pi} = 16(\cos 2\pi + i\sin 2\pi) = 16`,
      miniExampleNote: tex`Chuyển $1 + i$ sang bán kính $r = \sqrt{2}$, góc $\varphi = \frac{\pi}{4}$; khi mũ $8$ góc quay thành $2\pi$ nên ra ngay số thực $16$!`,
      variants: [
        {
          title: 'Công thức Euler liên kết hàm mũ phức và lượng giác',
          latex: tex`e^{i\varphi} = \cos\varphi + i\sin\varphi, \quad e^{-i\varphi} = \cos\varphi - i\sin\varphi, \quad e^{i\pi} + 1 = 0`,
          note: tex`Nền tảng vàng để giải phương trình vi phân tuyến tính cấp 2 có nghiệm đặc trưng phức $\alpha \pm i\beta$ ở Toán cao cấp 2.`
        },
        {
          title: 'Nhân và chia hai số phức ở dạng lượng giác / mũ Euler',
          latex: tex`z_1 z_2 = r_1 r_2 e^{i(\varphi_1 + \varphi_2)}, \quad \frac{z_1}{z_2} = \frac{r_1}{r_2} e^{i(\varphi_1 - \varphi_2)}`,
          note: tex`Nhân hai số phức thì nhân bán kính và CỘNG góc; chia hai số phức thì chia bán kính và TRỪ góc.`
        },
        {
          title: 'Bốn số phức thuần thực / thuần ảo chuyển nhanh sang góc cực',
          latex: tex`1 = e^{i0}, \quad i = e^{i\pi/2}, \quad -1 = e^{i\pi}, \quad -i = e^{-i\pi/2}`,
          note: tex`Nhìn vị trí trên trục thực và trục ảo để đọc ngay góc $\varphi$ trong 1 giây không cần tính $\cos, \sin$: phải là $0$, lên là $\frac{\pi}{2}$, trái là $\pi$, xuống là $-\frac{\pi}{2}$.`
        }
      ],
      patternRecognition: [
        tex`Đề bài yêu cầu tính lũy thừa số mũ lớn $z^n$ ($n \ge 5$, ví dụ $(1 + i)^{2026}$, $(-\sqrt{3} + i)^{15}$).`,
        tex`Đề bài yêu cầu tìm tất cả các căn bậc $n$ của một số phức hoặc giải phương trình $w^n = z_0$ trên $\mathbb{C}$.`,
        tex`Đề bài cho sẵn dạng kiểu $\sin\alpha + i\cos\alpha$ hoặc $1 + \cos\alpha + i\sin\alpha$ cần biến đổi lượng giác đưa về dạng chuẩn $r(\cos\varphi + i\sin\varphi)$ với $r > 0$.`
      ],
      patternKeywords: [
        'dang luong giac', 'dang mu Euler', 'De Moivre', 'argument so phuc', 'khai can so phuc', 'luy thua bac cao so phuc', 'r(cos + i sin)'
      ],
      examTips: [
        tex`CỰC KỲ QUAN TRỌNG: Công thức De Moivre CHỈ ĐÚNG khi số phức đã ở dạng chuẩn $r(\cos\varphi + i\sin\varphi)$ với $r > 0$, phần thực là $\cos\varphi$, phần ảo là $+\sin\varphi$ (cùng góc $\varphi$, dấu $+$ ở giữa!). Nếu đề cho $\sin\alpha + i\cos\alpha$, phải dùng phụ chéo đổi về $\cos(\frac{\pi}{2}-\alpha) + i\sin(\frac{\pi}{2}-\alpha)$ trước!`,
        tex`Khi bấm máy tìm góc $\varphi$, đừng chỉ bấm $\arctan(b/a)$! Nếu phần thực $a < 0$ (góc phần tư II hoặc III), bạn phải cộng thêm $\pi$ (hoặc trừ $\pi$) vào kết quả của $\arctan(b/a)$. Hãy luôn kiểm tra lại dấu của cả $\cos\varphi = a/r$ và $\sin\varphi = b/r$!`
      ],
      classicMistakes: [
        tex`Áp dụng nhầm De Moivre cho biểu thức có dấu trừ ở giữa: $(\cos\varphi - i\sin\varphi)^n \neq \cos n\varphi - i\sin n\varphi$? May mắn trường hợp dấu trừ này viết lại được là $(\cos(-\varphi) + i\sin(-\varphi))^n = \cos(-n\varphi) + i\sin(-n\varphi) = \cos n\varphi - i\sin n\varphi$, NHƯNG với $(\sin\varphi + i\cos\varphi)^n$ mà viết $\sin n\varphi + i\cos n\varphi$ là SAI 100%!`,
        tex`Khi giải $w^3 = -8$ trên trường số phức $\mathbb{C}$ chỉ lấy mỗi nghiệm thực $w = -2$ mà bỏ sót 2 nghiệm phức liên hợp $1 \pm i\sqrt{3}$ (phương trình bậc $n$ trên $\mathbb{C}$ phải có đủ $n$ nghiệm!).`
      ],
      prerequisiteIds: [
        'tcc1-ch1-complex-algebraic',
        'pre-trig-special-angles',
        'pre-trig-associated-angles',
        'pre-pow-basic-rules',
        'pre-rad-nth-rules'
      ],
      relatedFormulaIds: [
        'tcc1-ch1-complex-algebraic'
      ],
      workedExamples: [
        {
          id: 'tcc1-ch1-ex-demoivre-power12',
          difficulty: 'trung-binh',
          title: 'Tính lũy thừa bậc cao (1 - i căn 3)^12 bằng công thức De Moivre',
          problemStatement: tex`Sử dụng dạng lượng giác của số phức và công thức De Moivre, hãy tính giá trị của biểu thức $Z = (1 - i\sqrt{3})^{12}$ ở dạng đại số.`,
          problemLatex: tex`Z = (1 - i\sqrt{3})^{12}`,
          goalSummary: 'Đưa cơ số z_0 = 1 - i căn 3 về dạng lượng giác chuẩn r(cos phi + i sin phi), sau đó áp dụng công thức De Moivre nâng mũ 12.',
          finalAnswerLatex: tex`Z = 4096`,
          steps: [
            {
              stepIndex: 1,
              title: 'Tách riêng cơ số z_0 và xác định phần thực, phần ảo',
              actionTag: 'Xác định a, b',
              latex: tex`z_0 = \hlT{1 - i\sqrt{3}} \implies \hlR{a = 1}, \quad \hlR{b = -\sqrt{3}}`,
              transitionLabel: 'Đề bài xuất phát: xét cơ số bên trong mũ 12',
              explanation: tex`Thay vì khai triển nhị thức Newton bậc $12$ cực dài, ta xét cơ số $z_0 = 1 - i\sqrt{3}$ có phần thực $a = 1$ và phần ảo $b = -\sqrt{3}$.`,
              narrationText: 'Trước hết ta tách riêng cơ số z không bằng 1 trừ i căn 3 bên trong lũy thừa bậc 12. Số phức này có phần thực a bằng 1 và phần ảo b bằng âm căn 3.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch1-complex-algebraic',
                  role: 'prerequisite',
                  whyUsed: 'Xác định phần thực a và phần ảo b của cơ số.',
                  mappings: [
                    { symbolLatex: tex`a`, expressionLatex: tex`1`, note: 'Phần thực dương' },
                    { symbolLatex: tex`b`, expressionLatex: tex`-\sqrt{3}`, note: 'Phần ảo âm' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Lũy thừa bậc cao $(a + bi)^n$ với tỷ số $b/a = -\sqrt{3}$ là tang của góc đặc biệt!`,
                whyThisStep: 'Cần a và b để tìm môđun r và góc argument phi.',
                pitfallToAvoid: tex`Lấy đủ dấu âm cho phần ảo $b = -\sqrt{3}$.`
              }
            },
            {
              stepIndex: 2,
              title: 'Tính môđun r của cơ số z_0',
              actionTag: 'Tính môđun r',
              latex: tex`r = |z_0| = \sqrt{\hlA{1^2} + \hlA{(-\sqrt{3})^2}} = \sqrt{1 + 3} = \sqrt{4} = \hlR{2}`,
              transitionLabel: 'Áp dụng r = căn(a^2 + b^2)',
              explanation: tex`Tính bán kính cực $r = \sqrt{1^2 + (-\sqrt{3})^2} = \sqrt{1 + 3} = 2 > 0$.`,
              narrationText: 'Tính môđun r của cơ số bằng căn bậc hai của 1 bình phương cộng âm căn 3 tất cả bình phương, bằng căn của 1 cộng 3, tức là bằng 2.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch1-complex-algebraic',
                  role: 'prerequisite',
                  whyUsed: 'Tính môđun r = |z_0|.',
                  mappings: [
                    { symbolLatex: tex`r`, expressionLatex: tex`\sqrt{1^2 + (-\sqrt{3})^2} = 2`, note: 'Bán kính cực dương' }
                  ]
                },
                {
                  formulaId: 'pre-rad-nth-rules',
                  role: 'prerequisite',
                  whyUsed: 'Tính (-căn 3)^2 = 3 và căn 4 = 2.',
                  mappings: [
                    { symbolLatex: tex`(\sqrt{3})^2`, expressionLatex: tex`3`, note: 'Bình phương khử căn' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Cặp hệ số quen thuộc (1, căn 3) luôn cho môđun r = 2.',
                whyThisStep: 'Đặt nhân tử chung r = 2 ra ngoài để bên trong xuất hiện cos và sin.',
                pitfallToAvoid: 'Môđun r luôn là số thực dương (r = 2).'
              }
            },
            {
              stepIndex: 3,
              title: 'Thiết lập giá trị cos(phi) và sin(phi)',
              actionTag: 'Lập hệ tìm góc',
              latex: tex`\begin{cases} \cos\varphi = \frac{a}{r} = \hlR{\frac{1}{2}} \\ \sin\varphi = \frac{b}{r} = \hlR{-\frac{\sqrt{3}}{2}} \end{cases}`,
              transitionLabel: 'Chia a và b cho môđun r = 2',
              explanation: tex`Argument $\varphi$ phải thỏa mãn đồng thời $\cos\varphi = \frac{1}{2} > 0$ và $\sin\varphi = -\frac{\sqrt{3}}{2} < 0$.`,
              narrationText: 'Chia phần thực và phần ảo cho môđun r bằng 2, ta được hệ xác định góc phi: cos phi bằng 1 phần 2 và sin phi bằng âm căn 3 phần 2.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch1-complex-trig-euler-demoivre',
                  role: 'primary',
                  whyUsed: 'Công thức xác định argument qua cả cos và sin.',
                  mappings: [
                    { symbolLatex: tex`\cos\varphi`, expressionLatex: tex`\frac{1}{2}`, note: 'Hoành độ dương' },
                    { symbolLatex: tex`\sin\varphi`, expressionLatex: tex`-\frac{\sqrt{3}}{2}`, note: 'Tung độ âm' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dấu của cặp $(\cos\varphi, \sin\varphi)$ là $(+, -)$ thuộc góc phần tư thứ IV.`,
                whyThisStep: 'Dùng cả cos và sin giúp xác định duy nhất vị trí góc trên đường tròn lượng giác (không bao giờ lệch nửa vòng như chỉ dùng tan).',
                pitfallToAvoid: 'Đừng chỉ nhìn cos(phi) = 1/2 mà vội kết luận phi = pi/3 (vì sin(pi/3) dương chứ không âm!).'
              }
            },
            {
              stepIndex: 4,
              title: 'Xác định góc đặc biệt phi và viết dạng lượng giác chuẩn của z_0',
              actionTag: 'Viết dạng lượng giác',
              latex: tex`\varphi = \hlR{-\frac{\pi}{3}} \implies z_0 = \hlA{2}\left(\cos\left(\hlR{-\frac{\pi}{3}}\right) + i\sin\left(\hlR{-\frac{\pi}{3}}\right)\right)`,
              transitionLabel: 'Tra góc đặc biệt ở góc phần tư IV (cos đối: cos(-pi/3)=1/2, sin(-pi/3)=-căn(3)/2)',
              explanation: tex`Tại góc $\frac{\pi}{3}$ có $\cos\frac{\pi}{3} = \frac{1}{2}$ và $\sin\frac{\pi}{3} = \frac{\sqrt{3}}{2}$. Nhờ quy tắc "cos đối" ($\cos(-\alpha) = \cos\alpha$, $\sin(-\alpha) = -\sin\alpha$), góc thỏa mãn chính là $\varphi = -\frac{\pi}{3}$.`,
              narrationText: 'Tra bảng góc đặc biệt kết hợp quy tắc cos đối, góc thỏa mãn cos bằng 1 phần 2 và sin bằng âm căn 3 phần 2 chính là âm pi trên 3. Ta viết được dạng lượng giác chuẩn của cơ số z không.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-special-angles',
                  role: 'prerequisite',
                  whyUsed: 'Giá trị lượng giác của góc đặc biệt pi/3.',
                  mappings: [
                    { symbolLatex: tex`\frac{\pi}{3}`, expressionLatex: tex`\cos\frac{\pi}{3}=\frac{1}{2},\;\sin\frac{\pi}{3}=\frac{\sqrt{3}}{2}`, note: 'Góc cơ sở 60 độ' }
                  ]
                },
                {
                  formulaId: 'pre-trig-associated-angles',
                  role: 'prerequisite',
                  whyUsed: 'Cung đối nhau: cos(-x) = cos(x) và sin(-x) = -sin(x).',
                  mappings: [
                    { symbolLatex: tex`-\alpha`, expressionLatex: tex`-\frac{\pi}{3}`, note: 'Đổi dấu sin, giữ dấu cos' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$\cos > 0$ và $\sin < 0 \implies$ lấy dấu trừ của góc nhọn cơ sở: $\varphi = -\alpha_0$.`,
                whyThisStep: 'Hoàn thành dạng chuẩn r(cos phi + i sin phi) để sẵn sàng dùng De Moivre.',
                pitfallToAvoid: 'Phải giữ dấu CỘNG ở trước i*sin(-pi/3) để đúng chuẩn De Moivre.'
              }
            },
            {
              stepIndex: 5,
              title: 'Áp dụng công thức De Moivre với số mũ n = 12',
              actionTag: 'Áp dụng De Moivre',
              latex: tex`Z = z_0^{12} = \hlR{2^{12}}\left(\cos\left(\hlA{12} \cdot \left(-\frac{\pi}{3}\right)\right) + i\sin\left(\hlA{12} \cdot \left(-\frac{\pi}{3}\right)\right)\right)`,
              transitionLabel: 'Môđun mũ 12, góc nhân 12',
              explanation: tex`Theo công thức De Moivre, khi nâng số phức lên lũy thừa $n = 12$, ta nâng môđun thành $2^{12}$ và nhân góc argument với $12$.`,
              narrationText: 'Áp dụng công thức De Moivre cho số mũ n bằng 12: môđun 2 được nâng lên mũ 12, còn góc âm pi trên 3 bên trong cos và sin được nhân với 12.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch1-complex-trig-euler-demoivre',
                  role: 'primary',
                  whyUsed: 'Công thức De Moivre: [r(cos phi + i sin phi)]^n = r^n (cos n*phi + i sin n*phi).',
                  mappings: [
                    { symbolLatex: tex`r`, expressionLatex: tex`2`, note: 'r^n = 2^12' },
                    { symbolLatex: tex`n`, expressionLatex: tex`12`, note: 'Số mũ nguyên dương' },
                    { symbolLatex: tex`\varphi`, expressionLatex: tex`-\frac{\pi}{3}`, note: 'Argument của cơ số' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Dạng chuẩn r(cos phi + i sin phi) tất cả mũ n.',
                whyThisStep: 'Biến phép lũy thừa bậc 12 thành một phép nhân góc cực kỳ đơn giản.',
                pitfallToAvoid: 'Đừng quên nâng lũy thừa cả môđun r = 2 lên 2^12 (nhiều bạn viết 12*2 hoặc giữ nguyên số 2 là sai!).'
              }
            },
            {
              stepIndex: 6,
              title: 'Rút gọn góc nhân 12 và tính 2^12',
              actionTag: 'Thu gọn số mũ & góc',
              latex: tex`Z = \hlR{4096}\left(\cos(\hlR{-4\pi}) + i\sin(\hlR{-4\pi})\right)`,
              transitionLabel: '2^12 = 4096 và 12 * (-pi/3) = -4*pi',
              explanation: tex`Ta có $2^{10} = 1024 \implies 2^{12} = 1024 \cdot 4 = 4096$, và góc $12 \cdot \left(-\frac{\pi}{3}\right) = -4\pi$.`,
              narrationText: 'Tính 2 mũ 12 bằng 4096, đồng thời rút gọn góc 12 nhân âm pi trên 3 bằng âm 4 pi.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: 'Tính lũy thừa 2^12 = 2^10 * 2^2 = 1024 * 4 = 4096.',
                  mappings: [
                    { symbolLatex: tex`a^{m+n}`, expressionLatex: tex`2^{10+2} = 4096`, note: 'Tách lũy thừa cơ số 2' }
                  ]
                },
                {
                  formulaId: 'pre-arith-frac-muldiv',
                  role: 'prerequisite',
                  whyUsed: 'Rút gọn 12 * (-1/3) = -4.',
                  mappings: [
                    { symbolLatex: tex`12 \cdot \frac{-1}{3}`, expressionLatex: tex`-4`, note: 'Chia 12 cho 3' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Góc sau khi nhân là bội chẵn của pi (-4*pi).',
                whyThisStep: 'Đưa góc về giá trị đặc biệt để đọc ngay cos và sin.',
                pitfallToAvoid: 'Kiểm tra kỹ 2^10 = 1024, 2^11 = 2048, 2^12 = 4096.'
              }
            },
            {
              stepIndex: 7,
              title: 'Tính giá trị lượng giác tại góc -4*pi theo chu kỳ 2*pi',
              actionTag: 'Tính cos, sin',
              latex: tex`Z = 4096\left(\hlR{1} + i \cdot \hlR{0}\right)`,
              transitionLabel: 'Bội chẵn của pi: cos(-4*pi) = cos(0) = 1, sin(-4*pi) = sin(0) = 0',
              explanation: tex`Vì $-4\pi = 0 + (-2) \cdot 2\pi$ là số nguyên lần vòng quay $2\pi$, nên $\cos(-4\pi) = \cos 0 = 1$ và $\sin(-4\pi) = \sin 0 = 0$.`,
              narrationText: 'Do âm 4 pi là bội nguyên lần chu kỳ 2 pi nên cos của âm 4 pi bằng cos 0 bằng 1, còn sin của âm 4 pi bằng sin 0 bằng 0.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-special-angles',
                  role: 'prerequisite',
                  whyUsed: 'Tính tuần hoàn chu kỳ 2*pi của sin, cos và giá trị tại góc 0.',
                  mappings: [
                    { symbolLatex: tex`\cos(k2\pi)`, expressionLatex: tex`\cos(-4\pi) = 1`, note: 'Điểm trùng góc 0' },
                    { symbolLatex: tex`\sin(k2\pi)`, expressionLatex: tex`\sin(-4\pi) = 0`, note: 'Tung độ bằng 0' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mọi góc dạng $k2\pi$ ($k \in \mathbb{Z}$) đều có $\cos = 1, \sin = 0$.`,
                whyThisStep: 'Chuyển ngược từ dạng lượng giác về dạng đại số.',
                pitfallToAvoid: tex`Phân biệt bội chẵn của $\pi$ ($\cos = 1$) với bội lẻ của $\pi$ như $-3\pi, \pi$ ($\cos = -1$).`
              }
            },
            {
              stepIndex: 8,
              title: 'Nhân thu gọn ra kết quả dạng đại số cuối cùng',
              actionTag: 'Kết luận',
              latex: tex`Z = 4096 \cdot 1 + \hlC{0i} = \hlR{4096}`,
              transitionLabel: 'Phần ảo triệt tiêu bằng 0',
              explanation: tex`Phần ảo bằng $0$, nên $(1 - i\sqrt{3})^{12} = 4096$ là một số thực dương nguyên vẹn.`,
              narrationText: 'Phần ảo nhân 0 triệt tiêu hoàn toàn, ta thu được kết quả cuối cùng là số thực dương 4096.',
              durationMs: 3600,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch1-complex-algebraic',
                  role: 'prerequisite',
                  whyUsed: 'Viết số phức có phần ảo bằng 0 dưới dạng số thực.',
                  mappings: [
                    { symbolLatex: tex`a + 0i`, expressionLatex: tex`4096`, note: 'Số thực thuần túy' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: '4096(1 + 0i).',
                whyThisStep: 'Hoàn tất đáp án gọn nhất.',
                pitfallToAvoid: 'Không cần viết 4096 + 0i trừ khi đề yêu cầu ghi rõ phần thực, phần ảo.'
              }
            }
          ]
        },
        {
          id: 'tcc1-ch1-ex-cube-roots-complex',
          difficulty: 'kho',
          title: 'Tìm tất cả các căn bậc ba của số phức -8i trên trường C',
          problemStatement: tex`Giải phương trình $w^3 = -8i$ trên trường số phức $\mathbb{C}$ (viết tất cả các nghiệm ở dạng đại số).`,
          problemLatex: tex`w^3 = -8i \quad (w \in \mathbb{C})`,
          goalSummary: 'Viết -8i sang dạng lượng giác với r = 8 và góc -pi/2, sau đó áp dụng công thức khai căn bậc 3 với k = 0, 1, 2 để tìm đủ 3 nghiệm.',
          finalAnswerLatex: tex`w_0 = \sqrt{3} - i, \quad w_1 = 2i, \quad w_2 = -\sqrt{3} - i`,
          steps: [
            {
              stepIndex: 1,
              title: 'Xác định phần thực và phần ảo của vế phải z = -8i',
              actionTag: 'Phân tích số dưới căn',
              latex: tex`z = -8i = \hlR{0} + \hlR{(-8)}i \implies a = 0, \quad b = -8`,
              transitionLabel: 'Đề bài xuất phát: tìm các căn bậc 3 của z = -8i',
              explanation: tex`Tìm nghiệm của $w^3 = -8i$ chính là tìm tất cả các căn bậc $n = 3$ của số phức $z = -8i$. Số phức thuần ảo này có $a = 0$ và $b = -8$.`,
              narrationText: 'Giải phương trình w mũ 3 bằng âm 8 i chính là tìm tất cả các căn bậc 3 của số phức z bằng âm 8 i. Số này có phần thực a bằng 0 và phần ảo b bằng âm 8.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch1-complex-algebraic',
                  role: 'prerequisite',
                  whyUsed: 'Xác định phần thực a = 0 và phần ảo b = -8.',
                  mappings: [
                    { symbolLatex: tex`a, b`, expressionLatex: tex`0,\; -8`, note: 'Số thuần ảo âm' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Phương trình $w^n = z_0$ trên $\mathbb{C}$ luôn có đúng $n$ nghiệm phân biệt khi $z_0 \neq 0$.`,
                whyThisStep: 'Đưa vế phải về dạng lượng giác để áp dụng công thức khai căn bậc n.',
                pitfallToAvoid: 'Đừng nhầm giải bằng hằng đẳng thức hay đoán mỗi một nghiệm w = 2i rồi dừng lại (sẽ mất 2/3 số điểm!).'
              }
            },
            {
              stepIndex: 2,
              title: 'Tính môđun r và lập hệ lượng giác cho z = -8i',
              actionTag: 'Tính r, cos, sin',
              latex: tex`r = \sqrt{0^2 + (-8)^2} = \hlR{8} \implies \begin{cases} \cos\varphi = \frac{0}{8} = \hlR{0} \\ \sin\varphi = \frac{-8}{8} = \hlR{-1} \end{cases}`,
              transitionLabel: 'Tính môđun r = 8 và chia a, b cho 8',
              explanation: tex`Môđun của $-8i$ bằng khoảng cách từ điểm $(0, -8)$ tới gốc $O$, tức $r = 8$. Từ đó $\cos\varphi = 0$ và $\sin\varphi = -1$.`,
              narrationText: 'Tính môđun r bằng căn của 0 bình cộng âm 8 bình bằng 8. Suy ra cos phi bằng 0 và sin phi bằng âm 1.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch1-complex-trig-euler-demoivre',
                  role: 'primary',
                  whyUsed: 'Tính môđun r và giá trị lượng giác của argument.',
                  mappings: [
                    { symbolLatex: tex`r`, expressionLatex: tex`8`, note: 'Môđun của -8i' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Số thuần ảo âm nằm thẳng đứng phía dưới gốc O trên trục tung.',
                whyThisStep: 'Xác định bán kính r = 8 và hướng góc của số phức.',
                pitfallToAvoid: 'Môđun r luôn dương (r = 8 chứ không phải -8)!'
              }
            },
            {
              stepIndex: 3,
              title: 'Chọn argument chính phi = -pi/2 và viết dạng lượng giác của z',
              actionTag: 'Viết dạng lượng giác',
              latex: tex`\varphi = \hlR{-\frac{\pi}{2}} \implies z = \hlA{8}\left(\cos\left(\hlR{-\frac{\pi}{2}}\right) + i\sin\left(\hlR{-\frac{\pi}{2}}\right)\right)`,
              transitionLabel: 'Điểm trên tia ảo âm tương ứng góc -pi/2',
              explanation: tex`Góc có $\cos\varphi = 0$ và $\sin\varphi = -1$ là $\varphi = -\frac{\pi}{2}$ (hoặc $\frac{3\pi}{2}$ cũng cho ra cùng tập 3 nghiệm, nhưng chọn $-\frac{\pi}{2}$ góc nhỏ gọn hơn).`,
              narrationText: 'Điểm có cos bằng 0 và sin bằng âm 1 nằm ở cực nam của đường tròn lượng giác, ứng với góc âm pi trên 2. Ta viết được z dưới dạng lượng giác chuẩn.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-special-angles',
                  role: 'prerequisite',
                  whyUsed: 'Góc đặc biệt -pi/2 có cos(-pi/2) = 0, sin(-pi/2) = -1.',
                  mappings: [
                    { symbolLatex: tex`\varphi`, expressionLatex: tex`-\frac{\pi}{2}`, note: 'Argument chính trong (-pi, pi]' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Tia ảo âm -i luôn có góc là -pi/2.',
                whyThisStep: 'Có r = 8 và phi = -pi/2 để lắp vào công thức khai căn.',
                pitfallToAvoid: 'Đừng quên cộng thêm k*2*pi trước khi chia cho 3 ở bước kế tiếp!'
              }
            },
            {
              stepIndex: 4,
              title: 'Thiết lập công thức tổng quát 3 căn bậc ba w_k',
              actionTag: 'Công thức khai căn',
              latex: tex`w_k = \hlR{\sqrt[3]{8}}\left(\cos\frac{\hlA{-\frac{\pi}{2} + k2\pi}}{\hlA{3}} + i\sin\frac{\hlA{-\frac{\pi}{2} + k2\pi}}{\hlA{3}}\right), \quad k \in \{0, 1, 2\}`,
              transitionLabel: 'Áp dụng công thức khai căn bậc n = 3',
              explanation: tex`Khai căn bậc $3$ của môđun thực dương $r = 8$ được $\sqrt[3]{8} = 2$. Góc được cộng thêm $k2\pi$ rồi tất cả chia cho $3$, với chỉ số $k$ chạy qua đúng $3$ giá trị $0, 1, 2$.`,
              narrationText: 'Áp dụng công thức khai căn bậc 3: môđun lấy căn bậc 3 số học của 8, còn góc lấy âm pi trên 2 cộng k 2 pi rồi tất cả chia cho 3, với k nhận ba giá trị 0, 1 và 2.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch1-complex-trig-euler-demoivre',
                  role: 'primary',
                  whyUsed: 'Công thức khai căn bậc n của số phức.',
                  mappings: [
                    { symbolLatex: tex`n`, expressionLatex: tex`3`, note: 'Căn bậc ba có 3 nghiệm' },
                    { symbolLatex: tex`\sqrt[n]{r}`, expressionLatex: tex`\sqrt[3]{8} = 2`, note: 'Căn số học thực dương' },
                    { symbolLatex: tex`k`, expressionLatex: tex`0, 1, 2`, note: '3 giá trị nguyên liên tiếp' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Căn bậc n = 3 => k chạy từ 0 đến n - 1 = 2.',
                whyThisStep: 'Công thức này sinh ra trọn vẹn cả 3 nghiệm phân biệt chỉ từ một dòng duy nhất.',
                pitfallToAvoid: 'Phải cộng k*2*pi TRƯỚC rồi mới chia toàn bộ cho 3 (tức là + k*2*pi/3, không phải + k*2*pi bên ngoài phân số!).'
              }
            },
            {
              stepIndex: 5,
              title: 'Rút gọn biểu thức góc theta_k trước khi thay k',
              actionTag: 'Rút gọn góc',
              latex: tex`w_k = \hlR{2}\left(\cos\left(\hlR{-\frac{\pi}{6} + \frac{k2\pi}{3}}\right) + i\sin\left(\hlR{-\frac{\pi}{6} + \frac{k2\pi}{3}}\right)\right), \quad k \in \{0, 1, 2\}`,
              transitionLabel: 'Chia từng số hạng trên tử cho 3: (-pi/2)/3 = -pi/6',
              explanation: tex`Ta tính $\sqrt[3]{8} = 2$ và tách phân số góc: $\frac{-\frac{\pi}{2} + k2\pi}{3} = -\frac{\pi}{6} + \frac{k2\pi}{3}$. Việc rút gọn trước giúp thay $k = 0, 1, 2$ cực nhanh!`,
              narrationText: 'Căn bậc 3 của 8 bằng 2. Tách phân số góc thành âm pi trên 6 cộng k 2 pi trên 3 để việc thế lần lượt k bằng 0, 1, 2 thật nhẹ nhàng.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-rad-nth-rules',
                  role: 'prerequisite',
                  whyUsed: 'Căn bậc ba của 8 = 2^3 là 2.',
                  mappings: [
                    { symbolLatex: tex`\sqrt[3]{2^3}`, expressionLatex: tex`2`, note: 'Môđun chung của cả 3 nghiệm' }
                  ]
                },
                {
                  formulaId: 'pre-arith-frac-muldiv',
                  role: 'prerequisite',
                  whyUsed: 'Chia phân số: (-pi/2) / 3 = -pi / (2*3) = -pi/6.',
                  mappings: [
                    { symbolLatex: tex`\frac{-\pi/2}{3}`, expressionLatex: tex`-\frac{\pi}{6}`, note: 'Nhân mẫu 2 với 3' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Phân số tầng ở trong góc lượng giác.',
                whyThisStep: 'Tránh tính phân số tầng lặp lại 3 lần dễ sai mẫu số.',
                pitfallToAvoid: 'Cẩn thận (-pi/2) chia 3 là -pi/6 chứ không phải -3*pi/2.'
              }
            },
            {
              stepIndex: 6,
              title: 'Thay k = 0 để tìm nghiệm thứ nhất w_0',
              actionTag: 'Thế k = 0',
              latex: tex`k = 0 \implies w_0 = 2\left(\cos\left(-\frac{\pi}{6}\right) + i\sin\left(-\frac{\pi}{6}\right)\right) = 2\left(\hlA{\frac{\sqrt{3}}{2}} - \hlA{\frac{1}{2}}i\right) = \hlR{\sqrt{3} - i}`,
              transitionLabel: 'Thay k = 0 => góc là -pi/6',
              explanation: tex`Với $k = 0$, góc là $-\frac{\pi}{6}$. Ta có $\cos\left(-\frac{\pi}{6}\right) = \frac{\sqrt{3}}{2}$ và $\sin\left(-\frac{\pi}{6}\right) = -\frac{1}{2}$. Nhân $2$ vào trong ngoặc được $w_0 = \sqrt{3} - i$.`,
              narrationText: 'Với k bằng 0, góc bằng âm pi trên 6. Thay cos âm pi trên 6 bằng căn 3 phần 2 và sin âm pi trên 6 bằng âm 1 phần 2, nhân 2 vào trong ngoặc ta được nghiệm thứ nhất w không bằng căn 3 trừ i.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-special-angles',
                  role: 'prerequisite',
                  whyUsed: 'Giá trị cos, sin tại góc pi/6.',
                  mappings: [
                    { symbolLatex: tex`\cos\frac{\pi}{6}, \sin\frac{\pi}{6}`, expressionLatex: tex`\frac{\sqrt{3}}{2},\; \frac{1}{2}`, note: 'Góc 30 độ' }
                  ]
                },
                {
                  formulaId: 'pre-trig-associated-angles',
                  role: 'prerequisite',
                  whyUsed: 'Góc đối -pi/6 đổi dấu sin, giữ nguyên cos.',
                  mappings: [
                    { symbolLatex: tex`-\frac{\pi}{6}`, expressionLatex: tex`\cos=\frac{\sqrt{3}}{2},\;\sin=-\frac{1}{2}`, note: 'Góc phần tư IV' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'k = 0 luôn làm mất đuôi k*2*pi/3.',
                whyThisStep: 'Tìm đỉnh đầu tiên của tam giác đều nghiệm.',
                pitfallToAvoid: 'Nhớ nhân hệ số 2 bên ngoài vào CẢ phần thực lẫn phần ảo để khử mẫu số 2.'
              }
            },
            {
              stepIndex: 7,
              title: 'Thay k = 1 để tìm nghiệm thứ hai w_1',
              actionTag: 'Thế k = 1',
              latex: tex`k = 1 \implies \theta_1 = -\frac{\pi}{6} + \frac{4\pi}{6} = \hlA{\frac{\pi}{2}} \implies w_1 = 2\left(\cos\frac{\pi}{2} + i\sin\frac{\pi}{2}\right) = 2(0 + i) = \hlR{2i}`,
              transitionLabel: 'Quy đồng góc: -pi/6 + 2*pi/3 = -pi/6 + 4*pi/6 = 3*pi/6 = pi/2',
              explanation: tex`Với $k = 1$, quy đồng góc mẫu số $6$: $-\frac{\pi}{6} + \frac{2\pi}{3} = \frac{-\pi + 4\pi}{6} = \frac{3\pi}{6} = \frac{\pi}{2}$. Tại $\frac{\pi}{2}$ có $\cos\frac{\pi}{2} = 0, \sin\frac{\pi}{2} = 1 \implies w_1 = 2i$. (Thử lại $(2i)^3 = 8i^3 = -8i$, chuẩn xác!).`,
              narrationText: 'Với k bằng 1, quy đồng mẫu số 6 cho góc: âm pi trên 6 cộng 4 pi trên 6 bằng 3 pi trên 6, rút gọn bằng pi trên 2. Thay cos pi trên 2 bằng 0 và sin pi trên 2 bằng 1, ta được nghiệm thứ hai w 1 bằng 2 i.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Quy đồng cộng phân số: -1/6 + 2/3 = -1/6 + 4/6 = 3/6 = 1/2.',
                  mappings: [
                    { symbolLatex: tex`-\frac{1}{6} + \frac{2}{3}`, expressionLatex: tex`\frac{1}{2}`, note: 'Hệ số của pi' }
                  ]
                },
                {
                  formulaId: 'pre-trig-special-angles',
                  role: 'prerequisite',
                  whyUsed: 'Giá trị cos(pi/2) = 0, sin(pi/2) = 1.',
                  mappings: [
                    { symbolLatex: tex`\frac{\pi}{2}`, expressionLatex: tex`\cos=0,\;\sin=1`, note: 'Góc 90 độ' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Nghiệm thuần ảo đẹp 2i kiểm chứng trực tiếp (2i)^3 = -8i.',
                whyThisStep: 'Tìm nghiệm thứ hai khi quay thêm góc 2*pi/3 (120 độ).',
                pitfallToAvoid: 'Quy đồng cẩn thận 2/3 = 4/6 trước khi cộng với -1/6.'
              }
            },
            {
              stepIndex: 8,
              title: 'Thay k = 2 để tìm nghiệm thứ ba w_2 và kết luận đủ 3 nghiệm',
              actionTag: 'Thế k = 2 & Kết luận',
              latex: tex`k = 2 \implies \theta_2 = -\frac{\pi}{6} + \frac{8\pi}{6} = \hlA{\frac{7\pi}{6}} \implies w_2 = 2\left(-\frac{\sqrt{3}}{2} - \frac{1}{2}i\right) = \hlR{-\sqrt{3} - i}`,
              transitionLabel: 'Góc 7*pi/6 = pi + pi/6 (khác pi: cả cos và sin đều đổi dấu âm)',
              explanation: tex`Với $k = 2$, góc là $-\frac{\pi}{6} + \frac{4\pi}{3} = \frac{7\pi}{6} = \pi + \frac{\pi}{6}$ (góc phần tư III nên $\cos\frac{7\pi}{6} = -\frac{\sqrt{3}}{2}$ và $\sin\frac{7\pi}{6} = -\frac{1}{2}$). Nhân $2$ vào được $w_2 = -\sqrt{3} - i$. Vậy phương trình có đủ $3$ nghiệm: $\sqrt{3} - i,\; 2i,\; -\sqrt{3} - i$.`,
              narrationText: 'Cuối cùng với k bằng 2, góc bằng âm pi trên 6 cộng 8 pi trên 6 bằng 7 pi trên 6, tức là pi cộng pi trên 6 nằm ở góc phần tư thứ ba nên cả cos lẫn sin đều mang dấu âm. Nhân 2 vào ta được nghiệm thứ ba w 2 bằng âm căn 3 trừ i. Phương trình có đủ 3 nghiệm phức.',
              durationMs: 5000,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-associated-angles',
                  role: 'prerequisite',
                  whyUsed: 'Góc hơn kém pi: cos(pi + pi/6) = -cos(pi/6), sin(pi + pi/6) = -sin(pi/6).',
                  mappings: [
                    { symbolLatex: tex`\pi + \alpha`, expressionLatex: tex`\pi + \frac{\pi}{6} = \frac{7\pi}{6}`, note: 'Đổi dấu cả cos lẫn sin' }
                  ]
                },
                {
                  formulaId: 'tcc1-ch1-complex-trig-euler-demoivre',
                  role: 'primary',
                  whyUsed: 'Hoàn tất trọn bộ n = 3 căn bậc ba trên C.',
                  mappings: [
                    { symbolLatex: tex`\{w_0, w_1, w_2\}`, expressionLatex: tex`\{\sqrt{3}-i,\; 2i,\; -\sqrt{3}-i\}`, note: 'Tổng 3 căn luôn bằng 0!' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Mẹo kiểm tra thần tốc: Tổng mọi căn bậc n (n >= 2) của một số phức LUÔN BẰNG 0! Thử cộng: (căn 3 - i) + 2i + (-căn 3 - i) = 0 -> Đúng 100%!',
                whyThisStep: 'Tìm nốt nghiệm cuối cùng ứng với k = 2.',
                pitfallToAvoid: 'Không thay tiếp k = 3 vì khi k = 3 góc tăng thêm 2*pi sẽ lặp lại đúng nghiệm w_0.'
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc1-ch1-q1-argument-q2',
          question: tex`Argument chính $\varphi \in (-\pi, \pi]$ của số phức $z = -\sqrt{3} + i$ là góc nào sau đây?`,
          options: [
            tex`-\frac{\pi}{6}`,
            tex`\frac{\pi}{6}`,
            tex`\frac{5\pi}{6}`,
            tex`-\frac{5\pi}{6}`
          ],
          correctIndex: 2,
          explanation: tex`Ta có $r = \sqrt{(-\sqrt{3})^2 + 1^2} = 2$, nên $\cos\varphi = -\frac{\sqrt{3}}{2} < 0$ và $\sin\varphi = \frac{1}{2} > 0$. Điểm thuộc góc phần tư thứ II ($\cos < 0, \sin > 0$), suy ra $\varphi = \pi - \frac{\pi}{6} = \frac{5\pi}{6}$. (Nếu chỉ bấm $\arctan(-1/\sqrt{3}) = -\frac{\pi}{6}$ sẽ bị rơi nhầm sang góc phần tư IV!).`
        },
        {
          id: 'tcc1-ch1-q2-demoivre-sin-cos',
          question: tex`Biểu thức $z = \sin\frac{\pi}{5} + i\cos\frac{\pi}{5}$ được viết đúng về dạng lượng giác chuẩn $r(\cos\varphi + i\sin\varphi)$ là:`,
          options: [
            tex`\cos\frac{\pi}{5} + i\sin\frac{\pi}{5}`,
            tex`\cos\frac{3\pi}{10} + i\sin\frac{3\pi}{10}`,
            tex`\cos\left(-\frac{\pi}{5}\right) + i\sin\left(-\frac{\pi}{5}\right)`,
            tex`\cos\frac{4\pi}{5} + i\sin\frac{4\pi}{5}`
          ],
          correctIndex: 1,
          explanation: tex`Dạng chuẩn bắt buộc phần thực là $\cos\varphi$ và phần ảo là $\sin\varphi$. Dùng cung phụ chéo ($\frac{\pi}{2} - \frac{\pi}{5} = \frac{3\pi}{10}$): $\sin\frac{\pi}{5} = \cos\frac{3\pi}{10}$ và $\cos\frac{\pi}{5} = \sin\frac{3\pi}{10}$. Vậy $z = \cos\frac{3\pi}{10} + i\sin\frac{3\pi}{10}$.`
        }
      ]
    },

    // =========================================================================
    // 4. ÁNH XẠ: ĐƠN ÁNH, TOÀN ÁNH, SONG ÁNH, ÁNH XẠ HỢP & ÁNH XẠ NGƯỢC
    // =========================================================================
    {
      id: 'tcc1-ch1-mappings-inverse',
      kind: 'main',
      courseId: 'tcc1',
      chapterId: 'tcc1-ch1-sets-complex-maps',
      order: 4,
      title: 'Ánh xạ: Đơn ánh, Toàn ánh, Song ánh, Ánh xạ hợp & Ánh xạ ngược',
      shortTitle: 'Đơn/Toàn/Song ánh & Ánh xạ ngược',
      level: 'trung-binh',
      universityTopic: 'Cơ sở Toán đại học — Ánh xạ & Hàm ngược',
      formulaLatex: tex`\begin{aligned}
&\text{Đơn ánh: } f(x_1) = f(x_2) \Rightarrow x_1 = x_2 \quad \Big|\quad \text{Toàn ánh: } \forall y \in Y,\; \exists x \in X: f(x) = y \\
&f \text{ song ánh} \iff \forall y \in Y,\; \exists! x \in X: f(x) = y \iff \exists f^{-1}: Y \to X,\;\; f^{-1}(y) = x
\end{aligned}`,
      conditionsLatex: tex`f: X \to Y \;\; (X \text{ là tập nguồn, } Y \text{ là tập đích}); \quad g: Y \to Z \implies (g \circ f)(x) = g(f(x))`,
      plainLanguage: tex`Hãy hình dung tập nguồn $X$ là danh sách các xạ thủ và tập đích $Y$ là các hồng tâm bia: **Ánh xạ** nghĩa là mỗi xạ thủ bắn đúng 1 mũi tên; **Đơn ánh** là không có hai xạ thủ nào bắn trùng chung một hồng tâm ("1 bia trúng tối đa 1 tên"); **Toàn ánh** là không có hồng tâm nào bị bỏ trống ("1 bia trúng ít nhất 1 tên"); và **Song ánh** là ghép đôi 1-1 hoàn hảo ("mỗi bia trúng duy nhất 1 tên"), khi đó ta mới lần ngược theo mũi tên để tìm được **ánh xạ ngược $f^{-1}$**!`,
      miniExampleLatex: tex`f(x) = 2x + 1 \;\; (\mathbb{R} \to \mathbb{R}): \quad y = 2x + 1 \iff x = \frac{y - 1}{2} \implies f^{-1}(x) = \frac{x - 1}{2}`,
      miniExampleNote: tex`Giải phương trình $f(x) = y$ rút được duy nhất $x$ theo $y$, sau đó đổi tên biến độc lập từ $y$ về $x$ để viết công thức $f^{-1}(x)$.`,
      variants: [
        {
          title: 'Ánh xạ hợp (Composite Mapping) — thực hiện từ phải sang trái',
          latex: tex`f: X \to Y,\;\; g: Y \to Z \implies (g \circ f): X \to Z, \quad (g \circ f)(x) = g\big(f(x)\big)`,
          note: tex`Phép hợp ánh xạ có tính kết hợp $h \circ (g \circ f) = (h \circ g) \circ f$ nhưng KHÔNG có tính giao hoán: tổng quát $g \circ f \neq f \circ g$.`
        },
        {
          title: 'Ánh xạ ngược của một ánh xạ hợp (Quy tắc cởi giày – cởi tất)',
          latex: tex`(g \circ f)^{-1} = f^{-1} \circ g^{-1}`,
          note: tex`Khi lấy nghịch đảo của một tích hợp thành, thứ tự BẮT BUỘC đảo ngược lại (giống hệt nghịch đảo tích hai ma trận $(AB)^{-1} = B^{-1}A^{-1}$ ở Chương 2!).`
        },
        {
          title: 'Ảnh trực tiếp f(A) và Tạo ảnh (Nghịch ảnh) f^{-1}(B)',
          latex: tex`f(A) = \{f(x) \mid x \in A\} \subset Y, \quad f^{-1}(B) = \{x \in X \mid f(x) \in B\} \subset X`,
          note: tex`Lưu ý: Ký hiệu tạo ảnh của một tập hợp $f^{-1}(B)$ luôn tồn tại với MỌI ánh xạ $f$, kể cả khi $f$ không phải song ánh!`
        }
      ],
      patternRecognition: [
        tex`Đề bài cho ánh xạ $f: X \to Y$ và yêu cầu xét xem $f$ có là đơn ánh, toàn ánh, song ánh không và tìm công thức ánh xạ ngược $f^{-1}$.`,
        tex`Đề bài cho hai hàm/ánh xạ $f, g$ và yêu cầu tìm biểu thức của ánh xạ hợp $g \circ f$ hoặc $f \circ g$.`,
        tex`Đề bài thay đổi tập nguồn $X$ hoặc tập đích $Y$ của cùng một công thức (như $f(x) = x^2$) để hỏi tính đơn ánh/toàn ánh thay đổi thế nào.`
      ],
      patternKeywords: [
        'anh xa', 'don anh', 'toan anh', 'song anh', 'anh xa nguoc', 'ham nguoc', 'anh xa hop', 'g o f'
      ],
      examTips: [
        tex`Một mẹo cực mạnh gom cả chứng minh song ánh lẫn tìm $f^{-1}$ vào 1 lượt giải duy nhất: Lấy $y \in Y$ tùy ý, giải phương trình $f(x) = y$ tìm $x$ thuộc $X$. Nếu luôn tìm được **duy nhất 1 nghiệm $x = \varphi(y) \in X$** với mọi $y \in Y$, thì kết luận ngay $f$ là song ánh và $f^{-1}(y) = \varphi(y)$!`,
        tex`Đối với hàm phân thức bậc nhất $f(x) = \frac{ax + b}{cx + d}$ ($ad - bc \neq 0$), mẹo kiểm tra nhanh đáp án trắc nghiệm ánh xạ ngược là đổi chỗ và đổi dấu đường chéo phụ $a$ và $d$: $f^{-1}(x) = \frac{-dx + b}{cx - a}$ (hay $\frac{dx - b}{-cx + a}$)!`
      ],
      classicMistakes: [
        tex`Quên kiểm tra nghiệm $x$ rút ra từ $f(x) = y$ có thực sự nằm trong **tập nguồn $X$** hay không! Ví dụ $f: \mathbb{R} \to \mathbb{R}$ với $f(x) = e^x$ không phải toàn ánh vì với $y = -1 \in \mathbb{R}$ phương trình $e^x = -1$ vô nghiệm.`,
        tex`Tính ngược thứ tự ánh xạ hợp: viết sai $(g \circ f)(x) = f(g(x))$ thay vì đúng phải là $g(f(x))$ ($f$ tác động vào $x$ trước, rồi $g$ mới tác động bên ngoài).`
      ],
      prerequisiteIds: [
        'tcc1-ch1-set-operations',
        'pre-alg-transpose',
        'pre-alg-distribute-factor',
        'pre-eq-linear-ineq'
      ],
      relatedFormulaIds: [
        'tcc1-ch1-set-operations'
      ],
      workedExamples: [
        {
          id: 'tcc1-ch1-ex-bijection-inverse-frac',
          difficulty: 'trung-binh',
          title: 'Chứng minh song ánh và tìm ánh xạ ngược của hàm phân thức bậc nhất',
          problemStatement: tex`Cho ánh xạ $f: \mathbb{R} \setminus \{2\} \to \mathbb{R} \setminus \{3\}$ xác định bởi công thức $f(x) = \frac{3x + 1}{x - 2}$. Chứng minh rằng $f$ là một song ánh và tìm ánh xạ ngược $f^{-1}$.`,
          problemLatex: tex`f: \mathbb{R} \setminus \{2\} \to \mathbb{R} \setminus \{3\}, \quad f(x) = \frac{3x + 1}{x - 2}`,
          goalSummary: 'Lấy y bất kỳ thuộc tập đích R \\ {3}, giải phương trình f(x) = y chứng minh luôn tồn tại duy nhất một nghiệm x thuộc tập nguồn R \\ {2}, từ đó suy ra f^(-1).',
          finalAnswerLatex: tex`f^{-1}: \mathbb{R} \setminus \{3\} \to \mathbb{R} \setminus \{2\}, \quad f^{-1}(x) = \frac{2x + 1}{x - 3}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Thiết lập phương trình f(x) = y trên tập nguồn và tập đích',
              actionTag: 'Thiết lập f(x) = y',
              latex: tex`\forall y \in \mathbb{R} \setminus \{3\}, \quad \hlT{\frac{3x + 1}{x - 2}} = \hlA{y} \quad (x \in \mathbb{R} \setminus \{2\})`,
              transitionLabel: 'Đề bài xuất phát: lấy y tùy ý thuộc tập đích',
              explanation: tex`Để chứng minh $f$ song ánh và tìm luôn $f^{-1}$, ta lấy một phần tử $y \in \mathbb{R} \setminus \{3\}$ bất kỳ (tức $y \neq 3$) và giải phương trình $f(x) = y$ với ẩn $x \neq 2$.`,
              narrationText: 'Lấy một giá trị y bất kỳ thuộc tập đích R trừ đi 3, tức là y khác 3. Ta xét phương trình f x bằng y, tương đương 3 x cộng 1 chia cho x trừ 2 bằng y, với điều kiện x thuộc tập nguồn tức x khác 2.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch1-mappings-inverse',
                  role: 'primary',
                  whyUsed: 'Tiêu chuẩn song ánh: phương trình f(x) = y có nghiệm duy nhất x thuộc X với mọi y thuộc Y.',
                  mappings: [
                    { symbolLatex: tex`X`, expressionLatex: tex`\mathbb{R} \setminus \{2\}`, note: 'Tập nguồn (x != 2)' },
                    { symbolLatex: tex`Y`, expressionLatex: tex`\mathbb{R} \setminus \{3\}`, note: 'Tập đích (y != 3)' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Đề yêu cầu vừa chứng minh song ánh vừa tìm ánh xạ ngược f^(-1).',
                whyThisStep: 'Giải phương trình f(x) = y một lần sẽ chứng minh được cả đơn ánh (tối đa 1 nghiệm), toàn ánh (ít nhất 1 nghiệm) và ra luôn công thức f^(-1)!',
                pitfallToAvoid: 'Luôn ghi nhớ hai điều kiện sống còn: x != 2 và y != 3.'
              }
            },
            {
              stepIndex: 2,
              title: 'Khử mẫu số bằng phép nhân chéo (vì x != 2)',
              actionTag: 'Nhân chéo mẫu số',
              latex: tex`3x + 1 = y\hlM{(x - 2)}`,
              transitionLabel: 'Nhân cả hai vế với (x - 2) != 0',
              explanation: tex`Do $x \in \mathbb{R} \setminus \{2\}$ nên mẫu số $x - 2 \neq 0$, phép nhân hai vế với $(x - 2)$ là phép biến đổi tương đương hoàn toàn.`,
              narrationText: 'Vì x khác 2 nên mẫu số x trừ 2 khác 0, ta nhân chéo mẫu số sang vế phải thành y nhân mở ngoặc x trừ 2.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-transpose',
                  role: 'prerequisite',
                  whyUsed: 'Quy tắc nhân chéo khử mẫu khi mẫu khác 0.',
                  mappings: [
                    { symbolLatex: tex`\frac{A}{B} = C`, expressionLatex: tex`3x + 1 = y(x - 2)`, note: 'Với B = x - 2 != 0' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Ẩn x đang bị kẹt ở cả tử lẫn mẫu của phân thức.',
                whyThisStep: 'Đưa phương trình phân thức về phương trình đa thức bậc nhất theo x.',
                pitfallToAvoid: 'Nhớ bọc ngoặc (x - 2) khi nhân với y, đừng viết yx - 2 (quên nhân y với -2)!'
              }
            },
            {
              stepIndex: 3,
              title: 'Nhân phân phối phá ngoặc ở vế phải',
              actionTag: 'Nhân phân phối',
              latex: tex`3x + 1 = \hlR{yx - 2y}`,
              transitionLabel: 'Phân phối y vào (x - 2)',
              explanation: tex`Nhân phân phối $y$ vào từng hạng tử trong ngoặc: $y \cdot x - y \cdot 2 = yx - 2y$.`,
              narrationText: 'Nhân phân phối y vào trong ngoặc ở vế phải, ta được 3 x cộng 1 bằng y x trừ 2 y.',
              durationMs: 3600,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Nhân phân phối y(x - 2) = yx - 2y.',
                  mappings: [
                    { symbolLatex: tex`a(b - c)`, expressionLatex: tex`y(x - 2) = yx - 2y`, note: 'Phá ngoặc vế phải' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Hạng tử chứa ẩn x là yx vẫn đang dính trong ngoặc.',
                whyThisStep: 'Tách riêng hạng tử chứa x (là yx) và hạng tử không chứa x (là -2y).',
                pitfallToAvoid: 'Lúc này y đóng vai trò là tham số đã biết, còn x mới là ẩn cần giải!'
              }
            },
            {
              stepIndex: 4,
              title: 'Chuyển tất cả hạng tử chứa x sang vế trái, phần còn lại sang vế phải',
              actionTag: 'Chuyển vế gom ẩn x',
              latex: tex`3x \hlM{- yx} = -2y \hlM{- 1}`,
              transitionLabel: 'Chuyển +yx sang trái thành -yx; chuyển +1 sang phải thành -1',
              explanation: tex`Mục tiêu là rút $x$ theo $y$, nên mọi hạng tử có mặt $x$ đưa hết về vế trái ($3x - yx$), mọi hạng tử không có $x$ chuyển sang vế phải ($-2y - 1$).`,
              narrationText: 'Để rút ẩn x theo y, ta chuyển hạng tử y x sang vế trái đổi dấu thành trừ y x, đồng thời chuyển cộng 1 sang vế phải đổi dấu thành trừ 1.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-transpose',
                  role: 'prerequisite',
                  whyUsed: 'Chuyển vế hạng tử thì phải đổi dấu hạng tử đó.',
                  mappings: [
                    { symbolLatex: tex`+yx`, expressionLatex: tex`-yx`, note: 'Chuyển từ phải sang trái' },
                    { symbolLatex: tex`+1`, expressionLatex: tex`-1`, note: 'Chuyển từ trái sang phải' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Ẩn x xuất hiện ở cả hai vế của đẳng thức (3x và yx).',
                whyThisStep: 'Gom hết x về một vế thì mới đặt được x làm nhân tử chung.',
                pitfallToAvoid: 'Nhiều bạn mất gốc hay rút kiểu x = (yx - 2y - 1)/3 — đây chưa phải là giải x vì vế phải vẫn còn dính x!'
              }
            },
            {
              stepIndex: 5,
              title: 'Đặt ẩn x làm nhân tử chung ở vế trái',
              actionTag: 'Đặt nhân tử chung',
              latex: tex`\hlR{x(3 - y)} = -2y - 1`,
              transitionLabel: 'Đặt x ra ngoài: 3x - yx = x(3 - y)',
              explanation: tex`Đặt nhân tử chung $x$ ở vế trái, phương trình có dạng chuẩn bậc nhất một ẩn $A \cdot x = B$ với hệ số $A = 3 - y$ và $B = -2y - 1$.`,
              narrationText: 'Đặt ẩn x làm nhân tử chung ở vế trái, ta được x nhân mở ngoặc 3 trừ y đóng ngoặc bằng âm 2 y trừ 1.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Đặt nhân tử chung x ra ngoài ngoặc.',
                  mappings: [
                    { symbolLatex: tex`ab - ac`, expressionLatex: tex`x(3 - y)`, note: 'Cô lập duy nhất một chữ x' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Hai số hạng cùng chứa thừa số x.',
                whyThisStep: 'Cô lập chữ x xuất hiện đúng một lần duy nhất.',
                pitfallToAvoid: 'Kiểm tra lại chiều nhân ngược x(3 - y) = 3x - yx đúng dấu.'
              }
            },
            {
              stepIndex: 6,
              title: 'Chia hai vế cho (3 - y) != 0 và rút gọn dấu âm',
              actionTag: 'Chia tìm x theo y',
              latex: tex`x = \frac{-2y - 1}{\hlA{3 - y}} = \hlR{\frac{2y + 1}{y - 3}} \quad (\text{do } y \neq 3 \implies 3 - y \neq 0)`,
              transitionLabel: 'Chia cho (3 - y) != 0 rồi nhân cả tử và mẫu với -1',
              explanation: tex`Vì $y \in \mathbb{R} \setminus \{3\}$ nên $3 - y \neq 0$, ta chia hai vế cho $3 - y$ được $x = \frac{-2y - 1}{3 - y}$. Nhân cả tử lẫn mẫu với $-1$ cho đẹp dấu ta thu được $x = \frac{2y + 1}{y - 3}$.`,
              narrationText: 'Vì y thuộc tập đích nên y khác 3, tức là 3 trừ y khác 0. Chia hai vế cho 3 trừ y rồi đổi dấu cả tử lẫn mẫu bằng cách nhân với âm 1, ta rút được duy nhất x bằng 2 y cộng 1 chia cho y trừ 3.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-eq-linear-ineq',
                  role: 'prerequisite',
                  whyUsed: 'Phương trình bậc nhất A*x = B với A != 0 có nghiệm duy nhất x = B/A.',
                  mappings: [
                    { symbolLatex: tex`A`, expressionLatex: tex`3 - y \neq 0`, note: 'Hệ số khác 0 nhờ tập đích loại bỏ 3' }
                  ]
                },
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Nhân cả tử và mẫu phân thức với -1: (-2y-1)/(3-y) = (2y+1)/(y-3).',
                  mappings: [
                    { symbolLatex: tex`\frac{-U}{-V}`, expressionLatex: tex`\frac{2y + 1}{y - 3}`, note: 'Làm gọn dấu âm' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Chính nhờ đề bài loại bỏ số 3 khỏi tập đích Y mà phép chia cho (3 - y) luôn hợp lệ!',
                whyThisStep: 'Tìm ra biểu thức tường minh duy nhất của x theo y.',
                pitfallToAvoid: 'Khi nhân -1 vào mẫu (3 - y) phải đổi dấu cả hai hạng tử thành (y - 3).'
              }
            },
            {
              stepIndex: 7,
              title: 'Kiểm tra nghiệm x vừa tìm thực sự thuộc tập nguồn R \\ {2}',
              actionTag: 'Kiểm tra x != 2',
              latex: tex`\frac{2y + 1}{y - 3} = 2 \implies 2y + 1 = 2y - 6 \implies \hlC{1 = -6 \text{ (vô lý)}} \implies \hlR{x \neq 2}`,
              transitionLabel: 'Thử bằng phản chứng xem x có bao giờ rơi vào điểm cấm 2 không',
              explanation: tex`Bước ăn điểm tuyệt đối trong bài tự luận: kiểm tra $x \in \mathbb{R} \setminus \{2\}$. Nếu $\frac{2y + 1}{y - 3} = 2$ thì $2y + 1 = 2(y - 3) = 2y - 6 \iff 1 = -6$ (vô lý). Vậy $x \neq 2$ luôn đúng với mọi $y \neq 3$!`,
              narrationText: 'Ta kiểm tra xem giá trị x vừa tìm có chắc chắn nằm trong tập nguồn, tức là khác 2 hay không. Giả sử 2 y cộng 1 chia y trừ 3 bằng 2, nhân chéo suy ra 1 bằng âm 6 vô lý. Vậy x luôn khác 2 với mọi y khác 3.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch1-mappings-inverse',
                  role: 'primary',
                  whyUsed: 'Đảm bảo nghiệm x thuộc đúng tập nguồn X = R \\ {2}.',
                  mappings: [
                    { symbolLatex: tex`x \in X`, expressionLatex: tex`\frac{2y + 1}{y - 3} \in \mathbb{R} \setminus \{2\}`, note: 'Thỏa mãn điều kiện xác định của f' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Tập nguồn có điểm bị khoét bỏ {2}.',
                whyThisStep: 'Nếu nghiệm x tìm được lại trùng đúng vào điểm cấm x = 2 thì phương trình sẽ vô nghiệm (ánh xạ mất tính toàn ánh)!',
                pitfallToAvoid: 'Rất nhiều bài thi tự luận bị trừ 0.25 điểm vì quên dòng kiểm tra x != 2 này.'
              }
            },
            {
              stepIndex: 8,
              title: 'Kết luận song ánh và viết công thức ánh xạ ngược f^(-1)',
              actionTag: 'Kết luận f^(-1)',
              latex: tex`\begin{aligned}
&f \text{ là song ánh}, \quad f^{-1}: \hlA{\mathbb{R} \setminus \{3\}} \to \hlA{\mathbb{R} \setminus \{2\}} \\
&f^{-1}(y) = \frac{2y + 1}{y - 3} \;\;\text{hay}\;\; \hlR{f^{-1}(x) = \frac{2x + 1}{x - 3}}
\end{aligned}`,
              transitionLabel: 'Đảo tập đích <-> tập nguồn và đổi tên biến hình thức y -> x',
              explanation: tex`Vì với mọi $y \in \mathbb{R} \setminus \{3\}$ tồn tại duy nhất $x \in \mathbb{R} \setminus \{2\}$ sao cho $f(x) = y$, nên $f$ là song ánh. Ánh xạ ngược $f^{-1}$ đi từ $\mathbb{R} \setminus \{3\}$ vào $\mathbb{R} \setminus \{2\}$ có công thức $f^{-1}(x) = \frac{2x + 1}{x - 3}$.`,
              narrationText: 'Kết luận: với mọi y thuộc R trừ 3 luôn tồn tại duy nhất x thuộc R trừ 2 thỏa mãn f x bằng y, nên f là một song ánh. Đổi tên biến độc lập về x, công thức ánh xạ ngược f mũ trừ 1 của x bằng 2 x cộng 1 chia cho x trừ 3.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch1-mappings-inverse',
                  role: 'primary',
                  whyUsed: 'Định nghĩa ánh xạ ngược f^(-1): Y -> X.',
                  mappings: [
                    { symbolLatex: tex`f^{-1}: Y \to X`, expressionLatex: tex`\mathbb{R} \setminus \{3\} \to \mathbb{R} \setminus \{2\}`, note: 'Đảo nguồn và đích' },
                    { symbolLatex: tex`f^{-1}(x)`, expressionLatex: tex`\frac{2x + 1}{x - 3}`, note: 'Công thức hàm ngược' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'So với f(x) = (3x + 1)/(x - 2), ở f^(-1)(x) = (2x + 1)/(x - 3) hai số 3 và -2 đã đổi chỗ và đổi dấu thành 2 và -3!',
                whyThisStep: 'Viết đầy đủ cả tập nguồn – tập đích của f^(-1) và công thức theo biến chuẩn x.',
                pitfallToAvoid: 'Khi khai báo f^(-1) nhớ đảo ngược chiều mũi tên tập hợp: từ R \\ {3} vào R \\ {2}!'
              }
            }
          ]
        },
        {
          id: 'tcc1-ch1-ex-composite-noncommutative',
          difficulty: 'de',
          title: 'Tìm hai ánh xạ hợp g o f và f o g để kiểm chứng tính không giao hoán',
          problemStatement: tex`Cho hai ánh xạ $f: \mathbb{R} \to \mathbb{R}$ với $f(x) = 2x - 3$ và $g: \mathbb{R} \to \mathbb{R}$ với $g(x) = x^2 + 1$. Hãy xác định công thức của hai ánh xạ hợp $(g \circ f)(x)$ và $(f \circ g)(x)$.`,
          problemLatex: tex`f(x) = 2x - 3, \quad g(x) = x^2 + 1`,
          goalSummary: 'Áp dụng đúng thứ tự định nghĩa (g o f)(x) = g(f(x)) và (f o g)(x) = f(g(x)) bằng cách thay cả cụm hàm trong làm biến đầu vào của hàm ngoài.',
          finalAnswerLatex: tex`(g \circ f)(x) = 4x^2 - 12x + 10, \quad (f \circ g)(x) = 2x^2 - 1`,
          steps: [
            {
              stepIndex: 1,
              title: 'Áp dụng định nghĩa cho ánh xạ hợp thứ nhất (g o f)(x)',
              actionTag: 'Thay f(x) vào trong g',
              latex: tex`(g \circ f)(x) = g\big(\hlT{f(x)}\big) = g\big(\hlR{2x - 3}\big)`,
              transitionLabel: 'Đề bài xuất phát: f đứng bên phải tác động vào x trước',
              explanation: tex`Trong ký hiệu $(g \circ f)(x)$, ánh xạ đứng bên phải là $f$ thực hiện trước, trả ra đầu ra $f(x) = 2x - 3$ làm đầu vào cho ánh xạ $g$ đứng bên trái.`,
              narrationText: 'Xét ánh xạ hợp g tròn f tác động lên x. Theo quy tắc từ phải sang trái, hàm f tác động trước biến x thành 2 x trừ 3, sau đó đưa cụm 2 x trừ 3 vào làm đầu vào cho hàm g.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch1-mappings-inverse',
                  role: 'primary',
                  whyUsed: 'Định nghĩa ánh xạ hợp: (g o f)(x) = g(f(x)).',
                  mappings: [
                    { symbolLatex: tex`f(x)`, expressionLatex: tex`2x - 3`, note: 'Đầu ra tầng trong' },
                    { symbolLatex: tex`g(u)`, expressionLatex: tex`u^2 + 1`, note: 'Hàm tầng ngoài' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dấu tròn nhỏ $\circ$ trong $(g \circ f)(x)$.`,
                whyThisStep: 'Đổi ký hiệu trừu tượng g o f thành ký hiệu lồng ngoặc quen thuộc g(f(x)).',
                pitfallToAvoid: 'Đừng đọc từ trái sang phải rồi làm g trước f sau!'
              }
            },
            {
              stepIndex: 2,
              title: 'Thay toàn bộ biến đầu vào của hàm g bởi cụm (2x - 3)',
              actionTag: 'Thế biểu thức vào g',
              latex: tex`g(\hlA{2x - 3}) = \hlR{(2x - 3)^2} + 1`,
              transitionLabel: 'Quy tắc của g là: (đầu vào)^2 + 1',
              explanation: tex`Hàm $g(u) = u^2 + 1$ lấy "đầu vào bình phương rồi cộng $1$". Nay đầu vào là cả cụm $(2x - 3)$ nên ta phải bọc ngoặc bình phương cả cụm: $(2x - 3)^2 + 1$.`,
              narrationText: 'Quy tắc của hàm g là lấy đầu vào đem bình phương rồi cộng thêm 1. Khi đầu vào là 2 x trừ 3, ta viết mở ngoặc 2 x trừ 3 đóng ngoặc tất cả bình phương cộng 1.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch1-mappings-inverse',
                  role: 'primary',
                  whyUsed: 'Thay biến độc lập của hàm ngoài bằng biểu thức của hàm trong.',
                  mappings: [
                    { symbolLatex: tex`u`, expressionLatex: tex`2x - 3`, note: 'Thay chữ x trong x^2 + 1 bởi (2x - 3)' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Chữ x trong công thức g(x) = x^2 + 1.',
                whyThisStep: 'Áp dụng quy tắc của hàm g lên kết quả của hàm f.',
                pitfallToAvoid: 'Bắt buộc phải có dấu ngoặc (2x - 3)^2! Nếu quên ngoặc viết 2x - 3^2 + 1 là sai toàn bộ.'
              }
            },
            {
              stepIndex: 3,
              title: 'Khai triển hằng đẳng thức và rút gọn (g o f)(x)',
              actionTag: 'Khai triển bình phương',
              latex: tex`(g \circ f)(x) = \hlT{4x^2 - 12x + 9} + 1 = \hlR{4x^2 - 12x + 10}`,
              transitionLabel: 'Áp dụng (a - b)^2 = a^2 - 2ab + b^2 cho (2x - 3)^2',
              explanation: tex`Khai triển $(2x - 3)^2 = (2x)^2 - 2 \cdot (2x) \cdot 3 + 3^2 = 4x^2 - 12x + 9$, cộng thêm $1$ ta được $(g \circ f)(x) = 4x^2 - 12x + 10$.`,
              narrationText: 'Khai triển hằng đẳng thức bình phương một hiệu: 2 x trừ 3 tất cả bình phương bằng 4 x bình trừ 12 x cộng 9. Cộng thêm 1 ở cuối ta thu được g tròn f bằng 4 x bình trừ 12 x cộng 10.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-id-square-diff',
                  role: 'prerequisite',
                  whyUsed: 'Hằng đẳng thức (a - b)^2 = a^2 - 2ab + b^2.',
                  mappings: [
                    { symbolLatex: tex`a`, expressionLatex: tex`2x`, note: 'a^2 = 4x^2' },
                    { symbolLatex: tex`b`, expressionLatex: tex`3`, note: '2ab = 12x, b^2 = 9' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Bình phương một hiệu (2x - 3)^2.',
                whyThisStep: 'Đưa biểu thức của (g o f)(x) về đa thức thu gọn.',
                pitfallToAvoid: 'Chú ý (2x)^2 = 4x^2 chứ không phải 2x^2.'
              }
            },
            {
              stepIndex: 4,
              title: 'Xét chiều ngược lại: ánh xạ hợp (f o g)(x)',
              actionTag: 'Thay g(x) vào trong f',
              latex: tex`(f \circ g)(x) = f\big(\hlT{g(x)}\big) = f\big(\hlR{x^2 + 1}\big)`,
              transitionLabel: 'Đảo thứ tự: nay g đứng bên phải tác động vào x trước',
              explanation: tex`Ở $(f \circ g)(x)$, ánh xạ $g$ thực hiện trước cho ra $x^2 + 1$, sau đó đưa $x^2 + 1$ vào trong ánh xạ $f$.`,
              narrationText: 'Bây giờ ta xét chiều ngược lại f tròn g tác động lên x. Lần này hàm g thực hiện trước biến x thành x bình cộng 1, rồi đưa vào bên trong hàm f.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch1-mappings-inverse',
                  role: 'primary',
                  whyUsed: 'Định nghĩa ánh xạ hợp khi đảo thứ tự: (f o g)(x) = f(g(x)).',
                  mappings: [
                    { symbolLatex: tex`g(x)`, expressionLatex: tex`x^2 + 1`, note: 'Đầu ra tầng trong' },
                    { symbolLatex: tex`f(v)`, expressionLatex: tex`2v - 3`, note: 'Hàm tầng ngoài' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Thứ tự chữ cái đảo lại thành f o g.',
                whyThisStep: 'Tính biểu thức hợp theo chiều ngược lại để đối chiếu.',
                pitfallToAvoid: 'Luôn viết bước trung gian f(g(x)) để mắt không bị lộn giữa hai hàm.'
              }
            },
            {
              stepIndex: 5,
              title: 'Thay đầu vào của hàm f bởi cụm (x^2 + 1)',
              actionTag: 'Thế biểu thức vào f',
              latex: tex`f(\hlA{x^2 + 1}) = 2\hlR{(x^2 + 1)} - 3`,
              transitionLabel: 'Quy tắc của f là: 2 * (đầu vào) - 3',
              explanation: tex`Hàm $f(v) = 2v - 3$ nhân đôi đầu vào rồi trừ $3$. Thay $v$ bằng cả cụm $(x^2 + 1)$ ta được $2(x^2 + 1) - 3$.`,
              narrationText: 'Quy tắc của hàm f là nhân 2 vào đầu vào rồi trừ đi 3. Khi đầu vào là cụm x bình cộng 1, ta có 2 nhân mở ngoặc x bình cộng 1 đóng ngoặc trừ 3.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch1-mappings-inverse',
                  role: 'primary',
                  whyUsed: 'Áp dụng quy tắc của ánh xạ f lên đầu vào (x^2 + 1).',
                  mappings: [
                    { symbolLatex: tex`v`, expressionLatex: tex`x^2 + 1`, note: 'Đầu vào của f' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Hệ số 2 nhân với toàn bộ đầu vào của f.',
                whyThisStep: 'Thay biểu thức g(x) vào vị trí của biến trong f.',
                pitfallToAvoid: 'Phải có ngoặc 2(x^2 + 1), nếu viết 2x^2 + 1 - 3 là quên nhân 2 vào số 1!'
              }
            },
            {
              stepIndex: 6,
              title: 'Nhân phân phối và thu gọn (f o g)(x)',
              actionTag: 'Thu gọn & So sánh',
              latex: tex`(f \circ g)(x) = \hlT{2x^2 + 2} - 3 = \hlR{2x^2 - 1} \quad \big(\neq 4x^2 - 12x + 10\big)`,
              transitionLabel: 'Nhân phân phối 2(x^2 + 1) = 2x^2 + 2 rồi trừ 3',
              explanation: tex`Nhân phân phối được $2x^2 + 2 - 3 = 2x^2 - 1$. Rõ ràng $4x^2 - 12x + 10 \neq 2x^2 - 1$, minh chứng trực quan rằng phép hợp ánh xạ không có tính giao hoán ($g \circ f \neq f \circ g$).`,
              narrationText: 'Nhân phân phối 2 vào ngoặc được 2 x bình cộng 2, trừ đi 3 còn lại 2 x bình trừ 1. So sánh hai kết quả, ta thấy rõ g tròn f khác hẳn f tròn g.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Nhân phân phối 2(x^2 + 1) = 2x^2 + 2.',
                  mappings: [
                    { symbolLatex: tex`a(b + c)`, expressionLatex: tex`2(x^2 + 1) = 2x^2 + 2`, note: 'Phá ngoặc' }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Thu gọn hằng số +2 - 3 = -1.',
                  mappings: [
                    { symbolLatex: tex`2 - 3`, expressionLatex: tex`-1`, note: 'Trừ số lớn hơn ra âm' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Hai đa thức kết quả có hệ số bậc hai khác hẳn nhau (4x^2 và 2x^2).',
                whyThisStep: 'Chốt đáp án cả hai câu hỏi của đề bài.',
                pitfallToAvoid: 'Trong phòng thi luôn kiểm tra kỹ đề hỏi (g o f)(x) hay (f o g)(x) trước khi khoanh đáp án!'
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc1-ch1-q1-inj-surj-domain',
          question: tex`Cho ánh xạ $f: [0, +\infty) \to \mathbb{R}$ xác định bởi $f(x) = x^2$. Khẳng định nào sau đây là ĐÚNG?`,
          options: [
            tex`$f$ là đơn ánh nhưng không là toàn ánh`,
            tex`$f$ là toàn ánh nhưng không là đơn ánh`,
            tex`$f$ là song ánh`,
            tex`$f$ không là đơn ánh và cũng không là toàn ánh`
          ],
          correctIndex: 0,
          explanation: tex`Trên tập nguồn không âm $[0, +\infty)$, $x_1^2 = x_2^2 \implies x_1 = x_2$ (do $x_1, x_2 \ge 0$), nên $f$ là **đơn ánh**. Nhưng tập đích là toàn bộ $\mathbb{R}$, với $y = -1 \in \mathbb{R}$ phương trình $x^2 = -1$ vô nghiệm thực, nên $f$ **không là toàn ánh**.`
        },
        {
          id: 'tcc1-ch1-q2-composite-eval',
          question: tex`Cho hai ánh xạ $f, g: \mathbb{R} \to \mathbb{R}$ với $f(x) = 3x + 2$ và $g(x) = \cos x$. Biểu thức của ánh xạ hợp $(f \circ g)(x)$ là:`,
          options: [
            tex`\cos(3x + 2)`,
            tex`3\cos x + 2`,
            tex`3x\cos x + 2`,
            tex`\cos(3x) + 2`
          ],
          correctIndex: 1,
          explanation: tex`Theo định nghĩa $(f \circ g)(x) = f(g(x)) = f(\cos x) = 3\cos x + 2$ ($g$ tác động vào $x$ trước, sau đó mới đến $f$). Đáp án $\cos(3x + 2)$ là của $(g \circ f)(x)$.`
        }
      ]
    }
  ];

  if (typeof window !== 'undefined' && window.MathRegistry) {
    window.MathRegistry.registerFormulas(FORMULAS);
  }
})();
