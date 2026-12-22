(function () {
  'use strict';
  const tex = String.raw;

  const FORMULAS = [
    // =========================================================================
    // 1. pre-id-square-sum
    // =========================================================================
    {
      id: 'pre-id-square-sum',
      kind: 'prerequisite',
      courseId: 'prereq',
      chapterId: 'prereq-ch2-identities',
      order: 1,
      title: tex`Hằng đẳng thức số 1: Bình phương của một tổng $(a + b)^2$`,
      shortTitle: tex`Bình phương một tổng $(a + b)^2`,
      level: 'co-ban',
      gradeOrigin: tex`Toán Lớp 8 — Bảy hằng đẳng thức đáng nhớ`,
      formulaLatex: tex`(a + b)^2 = a^2 + 2ab + b^2`,
      conditionsLatex: tex`\forall a, b \in \R`,
      plainLanguage: tex`Bình phương của một tổng hai biểu thức **KHÔNG BAO GIỜ** chỉ bằng tổng hai bình phương $a^2 + b^2$, mà luôn có **3 thành phần**: **(Số thứ nhất bình phương)** cộng **(HAI LẦN tích số thứ nhất nhân số thứ hai)** cộng **(Số thứ hai bình phương)**. Hãy nhớ câu thần chú: *"Bình phương đầu, cộng hai lần tích đầu-đuôi, cộng bình phương đuôi"*.`,
      miniExampleLatex: tex`(x + 3)^2 = x^2 + 2 \cdot x \cdot 3 + 3^2 = x^2 + 6x + 9`,
      miniExampleNote: tex`Ở đây $a = x, b = 3$; số hạng ở giữa là $2 \cdot x \cdot 3 = 6x$, số hạng cuối là $3^2 = 9$.`,
      variants: [
        {
          title: tex`Chiều ngược lại: Thu gọn tam thức bậc hai thành bình phương đúng`,
          latex: tex`a^2 + 2ab + b^2 = (a + b)^2 \ge 0`,
          note: tex`Dùng để chứng minh biểu thức không âm, tìm GTNN hoặc đưa dưới dấu căn $\sqrt{(a+b)^2} = |a+b|$.`
        },
        {
          title: tex`Biểu diễn tổng hai bình phương $a^2 + b^2$ qua Tổng $S = a + b$ và Tích $P = ab$`,
          latex: tex`a^2 + b^2 = (a + b)^2 - 2ab = S^2 - 2P`,
          note: tex`Công thức vàng của Định lý Vi-ét và hạ bậc lượng giác $\sin^4 x + \cos^4 x = (\sin^2 x + \cos^2 x)^2 - 2\sin^2 x \cos^2 x = 1 - \frac{1}{2}\sin^2 2x$.`
        },
        {
          title: tex`Bình phương tổng hai số cùng âm $(-a - b)^2$`,
          latex: tex`(-a - b)^2 = [-(a + b)]^2 = (a + b)^2 = a^2 + 2ab + b^2`,
          note: tex`Khi cả hai hạng tử trong ngoặc bình phương đều mang dấu trừ, kết quả khai triển toàn dấu cộng y hệt $(a + b)^2$!`
        }
      ],
      patternRecognition: [
        tex`Biểu thức có một tổng hai số hạng được đóng ngoặc tất cả mũ $2$: $(A + B)^2$.`,
        tex`Tam thức bậc hai có đầu và cuối là hai số chính phương dương, số hạng giữa dương bằng đúng $2$ lần tích hai căn (ví dụ $x^2 + 10x + 25 = (x + 5)^2$).`,
        tex`Cần tính $x_1^2 + x_2^2$ theo Vi-ét hoặc rút gọn $\sin^4 x + \cos^4 x$ trước khi lấy nguyên hàm.`
      ],
      patternKeywords: [
        'binh phuong cua mot tong', 'hang dang thuc so 1', '(a+b)^2',
        'a^2 + 2ab + b^2', 'a^2 + b^2 = (a+b)^2 - 2ab', 'binh phuong dung'
      ],
      examTips: [
        tex`Khi hạng tử $a$ hoặc $b$ có **hệ số đi kèm biến** (như $3x$ hay $2y$), **BẮT BUỘC đóng ngoặc tròn cả hệ số lẫn biến** khi bình phương: viết $(3x)^2 = 9x^2$, đừng viết ẩu thành $3x^2$!`,
        tex`Muốn kiểm tra nhanh một biểu thức 3 số hạng có phải bình phương đúng hay không: lấy căn số đầu, lấy căn số cuối, nhân đôi tích của chúng xem có khớp khít số hạng đứng giữa không.`
      ],
      classicMistakes: [
        tex`Lỗi "bình phương kiểu học sinh tiểu học": viết $(a + b)^2 = a^2 + b^2$ (bỏ quên mất số hạng ở giữa $+2ab$!).`,
        tex`Quên bình phương hệ số đứng trước biến: khai triển $(2x + 5)^2 = 2x^2 + 20x + 25$ (sai ở $2x^2$, đúng phải là $(2x)^2 = 4x^2$).`
      ],
      prerequisiteIds: ['pre-arith-sign-mul', 'pre-alg-distribute-factor'],
      relatedFormulaIds: ['pre-id-square-diff', 'pre-id-diff-squares'],
      workedExamples: [
        {
          id: 'ex-sq-sum-1',
          difficulty: 'de',
          title: tex`Khai triển bình phương một tổng có hệ số và thu gọn biểu thức`,
          problemStatement: tex`Khai triển hằng đẳng thức và thu gọn biểu thức sau:`,
          problemLatex: tex`P = (3x + 2y)^2 - 9x^2 + 4y^2`,
          goalSummary: tex`Xác định đúng $a = 3x, b = 2y$, bọc ngoặc tròn khi bình phương từng cụm $(3x)^2$ và $(2y)^2$, tính số hạng giữa $2ab$, rồi gom các đơn thức đồng dạng.`,
          finalAnswerLatex: tex`P = 12xy + 8y^2`,
          steps: [
            {
              stepIndex: 1,
              title: tex`Nhận diện hằng đẳng thức $(a + b)^2$ với $a = 3x$ và $b = 2y$`,
              actionTag: tex`Xác định a và b`,
              latex: tex`P = (\hlT{3x} + \hlA{2y})^2 - 9x^2 + 4y^2`,
              transitionLabel: tex`Đề bài xuất phát`,
              explanation: tex`Cụm đầu tiên $(3x + 2y)^2$ có đúng dạng bình phương của một tổng $(a + b)^2$, trong đó toàn bộ $3x$ đóng vai trò là $a$, và toàn bộ $2y$ đóng vai trò là $b$.`,
              narrationText: tex`Bước 1: Nhận diện cụm mở ngoặc 3 x cộng 2 y đóng ngoặc tất cả bình phương là hằng đẳng thức bình phương của một tổng, với a bằng cả cụm 3 x và b bằng cả cụm 2 y.`,
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-id-square-sum',
                  role: 'primary',
                  whyUsed: tex`Định vị hai thành phần $a, b$ của công thức $(a + b)^2$.`,
                  mappings: [
                    { symbolLatex: tex`a`, expressionLatex: tex`3x`, note: tex`Gồm cả hệ số $3$ và biến $x$` },
                    { symbolLatex: tex`b`, expressionLatex: tex`2y`, note: tex`Gồm cả hệ số $2$ và biến $y$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Một tổng hai đơn thức nằm gọn trong ngoặc tròn có mũ $2$ ở ngoài.`,
                whyThisStep: tex`Chỉ rõ $a = 3x$ và $b = 2y$ ngay từ đầu giúp không bao giờ bỏ sót hệ số $3$ và $2$ khi bình phương.`,
                pitfallToAvoid: tex`Đừng coi $a$ chỉ là $x$ mà bỏ rơi số $3$ bên ngoài!`
              }
            },
            {
              stepIndex: 2,
              title: tex`Thay $a = 3x, b = 2y$ vào khung $a^2 + 2ab + b^2$ (có ngoặc tròn!)`,
              actionTag: tex`Lắp vào khung HĐT`,
              latex: tex`P = \hlR{(3x)^2 + 2 \cdot (3x) \cdot (2y) + (2y)^2} - 9x^2 + 4y^2`,
              transitionLabel: tex`Áp dụng (a + b)^2 = a^2 + 2ab + b^2`,
              explanation: tex`Viết đầy đủ 3 hạng tử của hằng đẳng thức: bình phương của $(3x)$, cộng $2$ lần tích $(3x)(2y)$, cộng bình phương của $(2y)$. Giữ nguyên đuôi $- 9x^2 + 4y^2$.`,
              narrationText: tex`Bước 2: Lắp a và b vào khung hằng đẳng thức có đóng ngoặc đầy đủ: mở ngoặc 3 x đóng ngoặc bình phương, cộng 2 nhân 3 x nhân 2 y, cộng mở ngoặc 2 y đóng ngoặc bình phương.`,
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-id-square-sum',
                  role: 'primary',
                  whyUsed: tex`Áp dụng trực tiếp $(a + b)^2 = a^2 + 2ab + b^2$.`,
                  mappings: [
                    { symbolLatex: tex`a^2`, expressionLatex: tex`(3x)^2`, note: tex`Bình phương hạng tử đầu` },
                    { symbolLatex: tex`2ab`, expressionLatex: tex`2 \cdot (3x) \cdot (2y)`, note: tex`Hai lần tích` },
                    { symbolLatex: tex`b^2`, expressionLatex: tex`(2y)^2`, note: tex`Bình phương hạng tử cuối` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Các biểu thức $a, b$ đều là tích của số và chữ.`,
                whyThisStep: tex`Viết bước lắp khung có ngoặc tròn giúp triệt tiêu 100% lỗi quên bình phương hệ số.`,
                pitfallToAvoid: tex`Nhớ nhân hệ số **$2$** của công thức vào số hạng giữa $2ab$!`
              }
            },
            {
              stepIndex: 3,
              title: tex`Tính bình phương các cụm đầu và cuối: $(3x)^2$ và $(2y)^2$`,
              actionTag: tex`Bình phương hệ số & biến`,
              latex: tex`P = \hlR{9x^2} + \hlT{2 \cdot 3x \cdot 2y} + \hlR{4y^2} - 9x^2 + 4y^2`,
              transitionLabel: tex`(3x)^2 = 9x^2 và (2y)^2 = 4y^2`,
              explanation: tex`Bình phương cả số lẫn chữ: $(3x)^2 = 3^2 \cdot x^2 = 9x^2$, và $(2y)^2 = 2^2 \cdot y^2 = 4y^2$.`,
              narrationText: tex`Bước 3: Bình phương cả hệ số lẫn biến: 3 x tất cả bình phương bằng 9 x bình phương; và 2 y tất cả bình phương bằng 4 y bình phương.`,
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'related',
                  whyUsed: tex`Lũy thừa của một tích $(k \cdot u)^2 = k^2 \cdot u^2$.`,
                  mappings: [
                    { symbolLatex: tex`(3x)^2`, expressionLatex: tex`3^2 x^2 = 9x^2`, note: tex`$3^2 = 9$` },
                    { symbolLatex: tex`(2y)^2`, expressionLatex: tex`2^2 y^2 = 4y^2`, note: tex`$2^2 = 4$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Lũy thừa bậc $2$ tác động lên toàn bộ tích bên trong ngoặc.`,
                whyThisStep: tex`Tách biệt việc tính mũ $2$ với việc nhân hệ số ở giữa để không nhầm lẫn.`,
                pitfallToAvoid: tex`$3^2 = 9$ chứ không phải $3 \times 2 = 6$!`
              }
            },
            {
              stepIndex: 4,
              title: tex`Nhân các hệ số ở số hạng giữa $2 \cdot 3x \cdot 2y$`,
              actionTag: tex`Thu gọn số hạng 2ab`,
              latex: tex`P = 9x^2 + \hlR{12xy} + 4y^2 - 9x^2 + 4y^2`,
              transitionLabel: tex`2 . 3 . 2 = 12 -> 12xy`,
              explanation: tex`Nhân phần hệ số với nhau và phần biến với nhau: $(2 \cdot 3 \cdot 2) \cdot (x \cdot y) = 12xy$.`,
              narrationText: tex`Bước 4: Thu gọn số hạng ở giữa bằng cách lấy các hệ số nhân với nhau: 2 nhân 3 bằng 6, 6 nhân 2 bằng 12, ghép phần biến ta được 12 x y.`,
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-order-ops',
                  role: 'prerequisite',
                  whyUsed: tex`Tính tích các thừa số $2 \cdot 3 \cdot 2 = 12$.`,
                  mappings: [
                    { symbolLatex: tex`2 \cdot 3 \cdot 2`, expressionLatex: tex`12`, note: tex`Hệ số của $xy$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Ba số $2, 3, 2$ nhân liên tiếp trong một đơn thức.`,
                whyThisStep: tex`Hoàn tất khai triển tam thức $9x^2 + 12xy + 4y^2$.`,
                pitfallToAvoid: tex`Đừng nhân sót số $2$ đầu tiên của công thức $2ab$.`
              }
            },
            {
              stepIndex: 5,
              title: tex`Gom nhóm các đơn thức đồng dạng`,
              actionTag: tex`Nhóm đồng dạng`,
              latex: tex`P = \hlC{(9x^2 - 9x^2)} + 12xy + \hlT{(4y^2 + 4y^2)}`,
              transitionLabel: tex`Nhóm x^2 với x^2, y^2 với y^2`,
              explanation: tex`Gom hai hạng tử chứa $x^2$ là $9x^2 - 9x^2$ (triệt tiêu bằng $0$), giữ $12xy$, và gom hai hạng tử chứa $y^2$ là $4y^2 + 4y^2$.`,
              narrationText: tex`Bước 5: Gom nhóm các hạng tử đồng dạng: 9 x bình phương trừ 9 x bình phương triệt tiêu nhau bằng 0; nhóm hai hạng tử 4 y bình phương cộng 4 y bình phương lại với nhau.`,
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: tex`Giao hoán các hạng tử mang theo dấu đứng trước chúng.`,
                  mappings: [
                    { symbolLatex: tex`9x^2 - 9x^2`, expressionLatex: tex`0`, note: tex`Hai hạng tử đối nhau` },
                    { symbolLatex: tex`4y^2 + 4y^2`, expressionLatex: tex`(4 + 4)y^2`, note: tex`Cùng phần biến $y^2$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$+9x^2$ và $-9x^2$ vừa khéo triệt tiêu sạch!`,
                whyThisStep: tex`Đây chính là lý do lúc ở Bước 3 nếu bạn viết sai $(3x)^2 = 3x^2$ thì sẽ không triệt tiêu được $-9x^2$ của đề bài!`,
                pitfallToAvoid: tex`Chú ý $+4y^2$ và $+4y^2$ cùng dấu dương nên cộng lại, không triệt tiêu!`
              }
            },
            {
              stepIndex: 6,
              title: tex`Cộng nhóm $y^2$ và kết luận kết quả rút gọn`,
              actionTag: tex`Kết luận`,
              latex: tex`P = \hlR{12xy + 8y^2}`,
              transitionLabel: tex`4y^2 + 4y^2 = 8y^2`,
              explanation: tex`Ta có $4y^2 + 4y^2 = (4 + 4)y^2 = 8y^2$. Vậy biểu thức rút gọn bằng $P = 12xy + 8y^2$.`,
              narrationText: tex`Bước 6: Cộng 4 y bình phương với 4 y bình phương bằng 8 y bình phương. Kết quả rút gọn cuối cùng là 12 x y cộng 8 y bình phương.`,
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: tex`Cộng hệ số hai đơn thức đồng dạng $(4 + 4)y^2 = 8y^2$.`,
                  mappings: [
                    { symbolLatex: tex`(4 + 4)y^2`, expressionLatex: tex`8y^2`, note: tex`Giữ nguyên số mũ $y^2$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$xy$ và $y^2$ khác phần biến nên không cộng gộp được nữa.`,
                whyThisStep: tex`Đưa đáp án về dạng đa thức thu gọn chuẩn.`,
                pitfallToAvoid: tex`Khi cộng $4y^2 + 4y^2$ chỉ cộng hệ số thành $8y^2$, đừng cộng số mũ thành $8y^4$!`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'q-sq-sum-1',
          question: tex`Khai triển đúng của biểu thức $(4x + 5)^2$ là:`,
          options: [
            tex`4x^2 + 40x + 25`,
            tex`16x^2 + 20x + 25`,
            tex`16x^2 + 40x + 25`,
            tex`16x^2 + 25`
          ],
          correctIndex: 2,
          explanation: tex`Áp dụng $(a + b)^2 = a^2 + 2ab + b^2$ với $a = 4x, b = 5$: ta có $(4x)^2 + 2 \cdot (4x) \cdot 5 + 5^2 = 16x^2 + 40x + 25$.`
        },
        {
          id: 'q-sq-sum-2',
          question: tex`Biết $a + b = 5$ và $ab = 4$. Giá trị của tổng hai bình phương $a^2 + b^2$ bằng:`,
          options: [
            tex`25`,
            tex`17`,
            tex`21`,
            tex`33`
          ],
          correctIndex: 1,
          explanation: tex`Dùng biến thể $a^2 + b^2 = (a + b)^2 - 2ab = 5^2 - 2 \cdot 4 = 25 - 8 = 17$.`
        }
      ]
    },

    // =========================================================================
    // 2. pre-id-square-diff
    // =========================================================================
    {
      id: 'pre-id-square-diff',
      kind: 'prerequisite',
      courseId: 'prereq',
      chapterId: 'prereq-ch2-identities',
      order: 2,
      title: tex`Hằng đẳng thức số 2: Bình phương của một hiệu $(a - b)^2$ & Kỹ thuật thêm bớt bình phương`,
      shortTitle: tex`Bình phương hiệu & Thêm bớt`,
      level: 'trung-binh',
      gradeOrigin: tex`Toán Lớp 8 & Lớp 9 — Hằng đẳng thức & Đưa về dạng chính tắc`,
      formulaLatex: tex`(a - b)^2 = a^2 - 2ab + b^2, \qquad x^2 \pm px = \left(x \pm \frac{p}{2}\right)^2 - \frac{p^2}{4}`,
      conditionsLatex: tex`\forall a, b, x, p \in \R`,
      plainLanguage: tex`Bình phương của một hiệu $(a - b)^2$ giống hệt $(a + b)^2$ ở hai đầu, chỉ khác duy nhất **dấu ở giữa là DẤU TRỪ** $(-2ab)$, còn **số hạng cuối cùng LUÔN LUÔN LÀ DẤU CỘNG $(+b^2)$** vì $(-b)^2 = +b^2$! Từ đây đẻ ra tuyệt kỹ **"Thêm bớt tạo bình phương đúng"** (Completing the Square): khi thấy $x^2 \pm px$ bị khuyết đuôi, bạn chỉ cần lấy **một nửa hệ số của $x$ đem bình phương** là $\left(\frac{p}{2}\right)^2$ cộng thêm vào rồi trừ trả lại ngay!`,
      miniExampleLatex: tex`(2x - 3)^2 = 4x^2 - 12x + 9, \qquad x^2 - 6x + 13 = (x^2 - 6x + 9) + 4 = (x - 3)^2 + 4`,
      miniExampleNote: tex`Với $x^2 - 6x$: một nửa của $6$ là $3$, bình phương lên là $9$, nên tách $13 = 9 + 4$ để gom thành $(x - 3)^2 + 4$.`,
      variants: [
        {
          title: tex`Tính đối xứng dấu bên trong bình phương chẵn`,
          latex: tex`(b - a)^2 = [-(a - b)]^2 = (a - b)^2`,
          note: tex`Bên trong mũ chẵn bạn được đảo chiều hiệu thoải mái: $(3 - x)^2 = (x - 3)^2$ mà không hề đổi dấu bên ngoài!`
        },
        {
          title: tex`Thêm bớt bình phương tổng quát cho tam thức bậc hai $ax^2 + bx + c$ ($a \neq 0$)`,
          latex: tex`ax^2 + bx + c = a\left[\left(x + \frac{b}{2a}\right)^2 - \frac{b^2 - 4ac}{4a^2}\right] = a\left(x + \frac{b}{2a}\right)^2 - \frac{\Delta}{4a}`,
          note: tex`Chìa khóa vạn năng dùng để tính nguyên hàm $\int \frac{dx}{ax^2+bx+c}$, biến đổi Laplace ngược và chính tắc hóa dạng toàn phương Lagrange (TCC1)!`
        }
      ],
      patternRecognition: [
        tex`Cần khai triển $(A - B)^2$ hoặc thu gọn biểu thức dạng $A^2 - 2AB + B^2$.`,
        tex`Tính tích phân có mẫu bậc hai vô nghiệm như $\int \frac{dx}{x^2 - 6x + 13}$ hoặc dưới căn $\int \frac{dx}{\sqrt{8 + 2x - x^2}}$ (bắt buộc phải thêm bớt đưa về $(x - x_0)^2 \pm k^2$!).`,
        tex`Đưa dạng toàn phương 2–3 biến về tổng các bình phương độc lập theo thuật toán Lagrange (TCC1 Chương 8) hoặc tìm tâm-bán kính mặt cầu (TCC2).`
      ],
      patternKeywords: [
        'binh phuong cua mot hieu', 'hang dang thuc so 2', '(a-b)^2',
        'them bot binh phuong', 'tao binh phuong dung', 'completing the square', 'lagrange'
      ],
      examTips: [
        tex`Công thức nhẩm nhanh số cần thêm bớt khi hệ số của $x^2$ đã bằng $1$ ($x^2 \pm px + q$): **Chia đôi hệ số đứng trước $x$, rồi bình phương lên!** Ví dụ gặp $x^2 - 8x$: chia đôi $8$ được $4$, bình phương được $16 \Rightarrow$ thêm $+16$ rồi trừ $-16$.`,
        tex`Nếu hệ số của $x^2$ khác $1$ (như $2x^2 - 8x + 11$ hoặc $-x^2 + 4x$), **luôn đặt hệ số của $x^2$ ra ngoài ngoặc vuông** cho nhóm chứa $x$ trước ($2(x^2 - 4x) + 11$), sau đó mới thêm bớt bên trong ngoặc vuông!`
      ],
      classicMistakes: [
        tex`Viết dấu trừ ở hạng tử cuối cùng: khai triển sai $(a - b)^2 = a^2 - 2ab - b^2$! Hãy đóng đinh vào não: **bình phương ở hai đầu $a^2$ và $b^2$ lúc nào cũng mang dấu CỘNG $(+)$**.`,
        tex`Khi thêm bớt bên trong ngoặc có hệ số $a$ ở ngoài kiểu $2(x^2 - 4x + 4 - 4) + 11$, lúc đưa $-4$ ra khỏi ngoặc lại quên nhân với $2$ (viết thành $2(x-2)^2 - 4 + 11$ là sai; đúng phải là $2(x-2)^2 - 8 + 11 = 2(x-2)^2 + 3$).`
      ],
      prerequisiteIds: ['pre-arith-sign-add', 'pre-arith-sign-mul', 'pre-id-square-sum'],
      relatedFormulaIds: ['pre-id-diff-squares', 'pre-eq-quadratic-viet'],
      workedExamples: [
        {
          id: 'ex-sq-diff-1',
          difficulty: 'trung-binh',
          title: tex`Kỹ thuật thêm bớt tạo bình phương đúng cho tam thức có hệ số $a \neq 1$`,
          problemStatement: tex`Đưa tam thức bậc hai sau về dạng chính tắc $a(x - h)^2 + k$ và tìm giá trị nhỏ nhất của nó:`,
          problemLatex: tex`F(x) = 2x^2 - 12x + 23`,
          goalSummary: tex`Đặt hệ số $2$ ra khỏi hai hạng tử chứa $x$, lấy một nửa hệ số của $x$ bình phương lên để thêm vào và bớt ra ngay trong ngoặc, gom hằng đẳng thức $(x - 3)^2$ rồi nhân phân phối đưa số dư ra ngoài.`,
          finalAnswerLatex: tex`F(x) = 2(x - 3)^2 + 5 \ge 5 \quad (\min F = 5 \text{ tại } x = 3)`,
          steps: [
            {
              stepIndex: 1,
              title: tex`Nhóm riêng hai hạng tử chứa biến $x$ và để hằng số $+23$ chờ bên ngoài`,
              actionTag: tex`Cô lập nhóm chứa x`,
              latex: tex`F(x) = \hlT{(2x^2 - 12x)} + 23`,
              transitionLabel: tex`Đề bài xuất phát`,
              explanation: tex`Kỹ thuật thêm bớt chuẩn nhất là chỉ gom hai hạng tử chứa $x^2$ và $x$ vào một nhóm, đẩy hằng số tự do $+23$ ra đứng riêng ở cuối để lát nữa chỉ việc cộng trừ số dư.`,
              narrationText: tex`Bước 1: Ta nhóm riêng hai hạng tử có chứa biến x là 2 x bình phương trừ 12 x lại với nhau, để hằng số cộng 23 đứng chờ ở phía ngoài.`,
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-id-square-diff',
                  role: 'primary',
                  whyUsed: tex`Chuẩn bị đưa nhóm $ax^2 + bx$ về dạng $a(x^2 + px)$.`,
                  mappings: [
                    { symbolLatex: tex`ax^2 + bx`, expressionLatex: tex`2x^2 - 12x`, note: tex`Nhóm chứa biến` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tam thức bậc hai $ax^2 + bx + c$ với $a = 2 \neq 1$.`,
                whyThisStep: tex`Để $+23$ đứng ngoài giúp ta không phải chia lẻ $\frac{23}{2}$ khi đặt nhân tử chung $2$!`,
                pitfallToAvoid: tex`Đừng lôi cả $23$ vào trong ngoặc rút $2$ ra thành $\frac{23}{2}$ làm xuất hiện phân số rắc rối.`
              }
            },
            {
              stepIndex: 2,
              title: tex`Đặt hệ số $2$ của $x^2$ ra ngoài ngoặc để hệ số của $x^2$ bên trong bằng $1$`,
              actionTag: tex`Rút hệ số đầu a = 2`,
              latex: tex`F(x) = \hlA{2}(\hlR{x^2 - 6x}) + 23`,
              transitionLabel: tex`2x^2 - 12x = 2(x^2 - 6x)`,
              explanation: tex`Đặt $2$ ra ngoài nhóm $(2x^2 - 12x)$, bên trong còn $x^2 - \frac{12}{2}x = x^2 - 6x$. Lúc này hệ số đứng trước $x^2$ đã là $1$ cực đẹp!`,
              narrationText: tex`Bước 2: Đặt hệ số 2 đứng trước x bình phương ra ngoài ngoặc, bên trong còn lại x bình phương trừ 6 x.`,
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: tex`Đặt nhân tử chung $2(x^2 - 6x) = 2x^2 - 12x$.`,
                  mappings: [
                    { symbolLatex: tex`A(B - C)`, expressionLatex: tex`2(x^2 - 6x)`, note: tex`Đưa hệ số của $x^2$ về $1$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hệ số của $x^2$ là $2 \neq 1$.`,
                whyThisStep: tex`Khi hệ số của $x^2$ bằng $1$, quy tắc "chia đôi hệ số của $x$ rồi bình phương" mới dùng được trực tiếp.`,
                pitfallToAvoid: tex`Nhớ chia cả $12x$ cho $2$ để thành $6x$ (nhiều bạn viết nhầm $2(x^2 - 12x)$!).`
              }
            },
            {
              stepIndex: 3,
              title: tex`Phân tích $6x = 2 \cdot x \cdot 3$ để lộ rõ hạng tử thứ hai $b = 3$`,
              actionTag: tex`Tách số hạng 2ab`,
              latex: tex`F(x) = 2(x^2 - \hlT{2 \cdot x \cdot 3}) + 23`,
              transitionLabel: tex`Viết 6x = 2 . x . 3`,
              explanation: tex`Đối chiếu $x^2 - 6x$ với $a^2 - 2ab$: ta có $a = x$, vậy $2ab = 6x \implies 2 \cdot x \cdot b = 6x \implies b = \frac{6}{2} = 3$. Như vậy ta đang thiếu đúng $b^2 = 3^2 = 9$!`,
              narrationText: tex`Bước 3: Tách 6 x thành 2 nhân x nhân 3 để khớp với dạng 2 a b. Nhìn vào đây ta biết ngay a bằng x, b bằng 3, nên ta đang còn thiếu b bình phương tức là 3 bình phương.`,
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-id-square-diff',
                  role: 'primary',
                  whyUsed: tex`So khớp $x^2 - 6x$ với hai hạng tử đầu $a^2 - 2ab$ để tìm $b$.`,
                  mappings: [
                    { symbolLatex: tex`a`, expressionLatex: tex`x`, note: tex`Hạng tử thứ nhất` },
                    { symbolLatex: tex`b`, expressionLatex: tex`\frac{6}{2} = 3`, note: tex`Một nửa hệ số của $x$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hệ số đứng trước $x$ là $p = 6$.`,
                whyThisStep: tex`Chia đôi $6$ ra $3$ chính là tìm ra mảnh ghép $b$ còn thiếu của hằng đẳng thức.`,
                pitfallToAvoid: tex`Đừng lấy nguyên số $6$ đem bình phương thành $36$ (phải chia đôi trước thành $3$ rồi mới bình phương thành $9$!).`
              }
            },
            {
              stepIndex: 4,
              title: tex`Thêm $+3^2$ và bớt ngay $-3^2$ ở BÊN TRONG ngoặc vuông`,
              actionTag: tex`Thêm bớt +9 - 9`,
              latex: tex`F(x) = 2[x^2 - 2 \cdot x \cdot 3 \hlR{+ 3^2} \hlM{- 3^2}] + 23`,
              transitionLabel: tex`Cộng 3^2 rồi trừ trả 3^2 trong ngoặc`,
              explanation: tex`Vay $+3^2$ để凑 đủ hằng đẳng thức thì phải trả lại $-3^2$ ngay lập tức bên trong ngoặc vuông (vì $3^2 - 3^2 = 0$ nên giá trị biểu thức không hề thay đổi).`,
              narrationText: tex`Bước 4: Bên trong ngoặc vuông, ta cộng thêm 3 bình phương để tạo hằng đẳng thức và lập tức trừ trả lại 3 bình phương để giá trị không đổi.`,
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-id-square-diff',
                  role: 'primary',
                  whyUsed: tex`Áp dụng kỹ thuật $x^2 - 2bx = (x^2 - 2bx + b^2) - b^2$.`,
                  mappings: [
                    { symbolLatex: tex`+b^2 - b^2`, expressionLatex: tex`+3^2 - 3^2 = +9 - 9`, note: tex`Tổng bằng $0$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Ba hạng tử đầu trong ngoặc vuông đã đủ bộ $a^2 - 2ab + b^2$.`,
                whyThisStep: tex`Đặt cả $+3^2 - 3^2$ nằm gọn trong ngoặc vuông giúp không bao giờ bị lệch hệ số $2$ ở ngoài.`,
                pitfallToAvoid: tex`Tuyệt đối không cộng $+9$ ở trong ngoặc mà lại viết $-9$ ở ngoài ngoặc!`
              }
            },
            {
              stepIndex: 5,
              title: tex`Gom 3 hạng tử đầu trong ngoặc vuông thành $(x - 3)^2$`,
              actionTag: tex`Đóng hằng đẳng thức`,
              latex: tex`F(x) = 2[\hlR{(x - 3)^2} - \hlT{9}] + 23`,
              transitionLabel: tex`x^2 - 6x + 9 = (x - 3)^2`,
              explanation: tex`Ba hạng tử $x^2 - 2 \cdot x \cdot 3 + 3^2$ gom gọn thành $(x - 3)^2$, còn phần trả nợ phía sau là $-3^2 = -9$ vẫn nằm trong ngoặc vuông.`,
              narrationText: tex`Bước 5: Gom ba hạng tử đầu trong ngoặc vuông thành hằng đẳng thức mở ngoặc x trừ 3 đóng ngoặc bình phương, phần dư trừ 3 bình phương bằng trừ 9.`,
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'pre-id-square-diff',
                  role: 'primary',
                  whyUsed: tex`Thu gọn theo chiều ngược $a^2 - 2ab + b^2 = (a - b)^2$.`,
                  mappings: [
                    { symbolLatex: tex`a^2 - 2ab + b^2`, expressionLatex: tex`x^2 - 6x + 9`, note: tex`Tam thức bình phương đúng` },
                    { symbolLatex: tex`(a - b)^2`, expressionLatex: tex`(x - 3)^2`, note: tex`Dạng bình phương gọn` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dấu trước $2ab$ là dấu trừ $(-6x)$ nên đóng ngoặc phải là $(x - 3)^2$.`,
                whyThisStep: tex`Toàn bộ biến $x$ nay đã bị nhốt gọn vào duy nhất một chỗ là $(x - 3)^2$!`,
                pitfallToAvoid: tex`Đừng bỏ quên ngoặc vuông bọc cả $(x - 3)^2 - 9$ với số $2$ đứng ngoài.`
              }
            },
            {
              stepIndex: 6,
              title: tex`Nhân phân phối hệ số $2$ để phá ngoặc vuông (chú ý nhân $2$ với $-9$!)`,
              actionTag: tex`Phá ngoặc vuông`,
              latex: tex`F(x) = \hlR{2(x - 3)^2} \hlR{- 18} + 23`,
              transitionLabel: tex`2 . (x - 3)^2 + 2 . (-9) = 2(x - 3)^2 - 18`,
              explanation: tex`Nhân hệ số $2$ vào cả hai thành phần trong ngoặc vuông: $2 \cdot (x - 3)^2 = 2(x - 3)^2$, và $2 \cdot (-9) = -18$.`,
              narrationText: tex`Bước 6: Nhân phân phối số 2 vào trong ngoặc vuông để giải phóng hằng số âm 9: ta được 2 nhân mở ngoặc x trừ 3 đóng ngoặc bình phương, trừ đi 2 nhân 9 là trừ 18, rồi cộng 23.`,
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: tex`Áp dụng $k(U - V) = kU - kV$ với $k = 2, U = (x-3)^2, V = 9$.`,
                  mappings: [
                    { symbolLatex: tex`2 \cdot (-9)`, expressionLatex: tex`-18`, note: tex`Hệ số $2$ nhân với phần dư $-9$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Số $2$ đứng ngoài ngoặc vuông tác động lên cả $-9$.`,
                whyThisStep: tex`Đưa hằng số $-18$ ra ngoài để cộng gộp với $+23$.`,
                pitfallToAvoid: tex`Đây chính là khúc "tử thần": quên nhân $2$ với $-9$ mà viết luôn $-9 + 23 = +14$ là sai ngay đáp số!`
              }
            },
            {
              stepIndex: 7,
              title: tex`Thu gọn hằng số tự do và đánh giá giá trị nhỏ nhất`,
              actionTag: tex`Đánh giá GTNN`,
              latex: tex`F(x) = \hlR{2(x - 3)^2 + 5} \ge 0 + 5 = \hlR{5}, \quad \forall x \in \R`,
              transitionLabel: tex`-18 + 23 = +5; vì (x - 3)^2 >= 0`,
              explanation: tex`Ta có $-18 + 23 = +5$, vậy dạng chính tắc là $F(x) = 2(x - 3)^2 + 5$. Vì $(x - 3)^2 \ge 0$ với mọi $x \in \R$ và $2 > 0$, nên $2(x - 3)^2 + 5 \ge 5$. Dấu $"="$ xảy ra khi $x - 3 = 0 \iff x = 3$. Vậy $\min F(x) = 5$ tại $x = 3$.`,
              narrationText: tex`Bước 7: Thu gọn âm 18 cộng 23 bằng dương 5, ta được dạng chính tắc là 2 nhân mở ngoặc x trừ 3 đóng ngoặc bình phương cộng 5. Vì bình phương luôn lớn hơn hoặc bằng 0 nên biểu thức luôn lớn hơn hoặc bằng 5. Giá trị nhỏ nhất bằng 5 đạt được tại x bằng 3.`,
              durationMs: 5000,
              formulaRefs: [
                {
                  formulaId: 'pre-id-square-diff',
                  role: 'primary',
                  whyUsed: tex`Tính chất không âm của bình phương thực $(x - 3)^2 \ge 0, \forall x \in \R$.`,
                  mappings: [
                    { symbolLatex: tex`(x - h)^2 \ge 0`, expressionLatex: tex`(x - 3)^2 \ge 0`, note: tex`Bằng $0$ khi $x = 3$` },
                    { symbolLatex: tex`k`, expressionLatex: tex`5`, note: tex`Giá trị nhỏ nhất $\min F$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tổng của một cụm bình phương không âm $2(x-3)^2 \ge 0$ với một hằng số $+5$.`,
                whyThisStep: tex`Không cần dùng tới đạo hàm vẫn đọc ra ngay đỉnh Parabol $I(3; 5)$ và khẳng định $F(x) > 0, \forall x$!`,
                pitfallToAvoid: tex`Dấu $"="$ xảy ra khi ruột bình phương bằng $0$: $x - 3 = 0 \iff x = 3$ (không phải $x = -3$).`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'q-sq-diff-1',
          question: tex`Khi đưa mẫu thức $x^2 - 8x + 25$ (trong tích phân $\int \frac{dx}{x^2 - 8x + 25}$) về dạng tổng hai bình phương bằng kỹ thuật thêm bớt, kết quả ĐÚNG là:`,
          options: [
            tex`(x - 4)^2 + 9`,
            tex`(x - 8)^2 - 39`,
            tex`(x - 4)^2 + 21`,
            tex`(x + 4)^2 + 9`
          ],
          correctIndex: 0,
          explanation: tex`Một nửa hệ số của $x$ là $\frac{8}{2} = 4$, bình phương lên là $4^2 = 16$. Tách $25 = 16 + 9$, ta được $(x^2 - 8x + 16) + 9 = (x - 4)^2 + 9 = (x - 4)^2 + 3^2$.`
        },
        {
          id: 'q-sq-diff-2',
          question: tex`Khẳng định nào sau đây là ĐÚNG với mọi số thực $a, b$?`,
          options: [
            tex`(a - b)^2 = a^2 - b^2`,
            tex`(a - b)^2 = -(b - a)^2`,
            tex`(a - b)^2 = (b - a)^2 = a^2 - 2ab + b^2`,
            tex`(a - b)^2 = a^2 - 2ab - b^2`
          ],
          correctIndex: 2,
          explanation: tex`Vì $b - a = -(a - b)$ nên khi bình phương mũ chẵn: $(b - a)^2 = [-(a - b)]^2 = (a - b)^2 = a^2 - 2ab + b^2$.`
        }
      ]
    },

    // =========================================================================
    // 3. pre-id-diff-squares
    // =========================================================================
    {
      id: 'pre-id-diff-squares',
      kind: 'prerequisite',
      courseId: 'prereq',
      chapterId: 'prereq-ch2-identities',
      order: 3,
      title: tex`Hằng đẳng thức số 3: Hiệu hai bình phương $a^2 - b^2$`,
      shortTitle: tex`Hiệu hai bình phương $a^2 - b^2$`,
      level: 'co-ban',
      gradeOrigin: tex`Toán Lớp 8 — Bảy hằng đẳng thức đáng nhớ`,
      formulaLatex: tex`a^2 - b^2 = (a - b)(a + b)`,
      conditionsLatex: tex`\forall a, b \in \R`,
      plainLanguage: tex`**Hiệu của hai bình phương** bằng tích của **(Hiệu hai số)** nhân với **(Tổng hai số)** — hoàn toàn không có số hạng $2ab$ vì $+ab$ và $-ab$ đã tự triệt tiêu sạch cho nhau! Đây là hằng đẳng thức được sử dụng **nhiều số 1 ở bậc Đại học**: từ phân tích nhân tử khử dạng vô định $\frac{0}{0}$, trục căn thức bằng lượng liên hợp $(\sqrt{A} - \sqrt{B})(\sqrt{A} + \sqrt{B}) = A - B$, cho tới tách phân thức hữu tỉ lấy nguyên hàm $\frac{1}{x^2 - a^2}$ và nhân số phức liên hợp $(x - iy)(x + iy) = x^2 + y^2$.`,
      miniExampleLatex: tex`x^2 - 9 = x^2 - 3^2 = (x - 3)(x + 3)`,
      miniExampleNote: tex`Đổi số $9$ thành $3^2$ để thấy rõ $a = x, b = 3$, rồi tách thành $(x - 3)(x + 3)$.`,
      variants: [
        {
          title: tex`Dùng căn bậc hai để tách hiệu bất kỳ với số dương $k > 0$`,
          latex: tex`x^2 - k = x^2 - (\sqrt{k})^2 = (x - \sqrt{k})(x + \sqrt{k}), \qquad x - a = (\sqrt{x} - \sqrt{a})(\sqrt{x} + \sqrt{a}) \;(x, a \ge 0)`,
          note: tex`Số $k$ không cần chính phương vẫn tách được bằng căn! Ví dụ $x^2 - 5 = (x - \sqrt{5})(x + \sqrt{5})$ hoặc $x - 4 = (\sqrt{x} - 2)(\sqrt{x} + 2)$.`
        },
        {
          title: tex`Hiệu hai lũy thừa bậc 4 (áp dụng liên hoàn 2 lần)`,
          latex: tex`a^4 - b^4 = (a^2)^2 - (b^2)^2 = (a^2 - b^2)(a^2 + b^2) = (a - b)(a + b)(a^2 + b^2)`,
          note: tex`Ví dụ kinh điển lượng giác: $\cos^4 x - \sin^4 x = (\cos^2 x - \sin^2 x)(\cos^2 x + \sin^2 x) = \cos 2x \cdot 1 = \cos 2x$!`
        }
      ],
      patternRecognition: [
        tex`Biểu thức có đúng 2 hạng tử nối với nhau bằng **dấu trừ** mà mỗi hạng tử đều viết được dưới dạng bình phương $A^2 - B^2$ (kể cả khi $A, B$ là cả một ngoặc dài như $(2x+1)^2 - (x-3)^2$).`,
        tex`Tích của hai ngoặc giống hệt nhau về số hạng nhưng ngược dấu ở giữa: $(A - B)(A + B)$ (nhân nhẩm trong 1 giây ra $A^2 - B^2$!).`,
        tex`Khử dạng vô định $\frac{0}{0}$ của phân thức kiểu $\lim_{x \to 2} \frac{x^2 - 4}{x - 2}$ hoặc tách mẫu $\int \frac{dx}{x^2 - 4}$.`
      ],
      patternKeywords: [
        'hieu hai binh phuong', 'hang dang thuc so 3', 'a^2 - b^2',
        '(a-b)(a+b)', '0/0', 'nhan lien hop', 'x^2 - a^2'
      ],
      examTips: [
        tex`Khi $A$ và $B$ bản thân chúng là các đa thức có nhiều số hạng, ví dụ $(2x + 1)^2 - (x - 3)^2$, **BẮT BUỘC dùng ngoặc vuông bọc bên ngoài ngoặc tròn** ở bước tách: $[(2x + 1) - (x - 3)] \cdot [(2x + 1) + (x - 3)]$ để không chết oan vì dấu trừ trước $(x - 3)$!`,
        tex`Trong tập số thực $\R$, chỉ có **HIỆU hai bình phương** $a^2 - b^2$ mới phân tích được thành nhân tử bậc nhất, còn **TỔNG hai bình phương** $a^2 + b^2$ (với $a, b$ không đồng thời bằng $0$) luôn dương và **tối giản** trong $\R$ (chỉ sang Số phức TCC1 mới có $a^2 + b^2 = (a - ib)(a + ib)$!).`
      ],
      classicMistakes: [
        tex`Nhầm lẫn tai hại $a^2 - b^2$ với $(a - b)^2$: viết sai $x^2 - 9 = (x - 3)^2$! Nhớ kỹ: $(x - 3)^2 = x^2 - 6x + 9$ có 3 hạng tử, còn $x^2 - 9 = (x - 3)(x + 3)$ là hai ngoặc TRÁI DẤU.`,
        tex`Quên đổi dấu khi $B$ là một biểu thức trong $(A - B)(A + B)$: từ $9x^2 - (x - 2)^2$ viết thành $(3x - x - 2)(3x + x - 2)$ (sai ở ngoặc đầu! Phải là $[3x - (x - 2)] = 3x - x + 2 = 2x + 2$).`
      ],
      prerequisiteIds: ['pre-arith-sign-add', 'pre-alg-distribute-factor'],
      relatedFormulaIds: ['pre-id-square-sum', 'pre-id-square-diff', 'pre-rad-conjugate'],
      workedExamples: [
        {
          id: 'ex-diff-sq-1',
          difficulty: 'trung-binh',
          title: tex`Phân tích hiệu hai bình phương lồng đa thức và rút gọn phân thức (dạng khử $0/0$)`,
          problemStatement: tex`Với $x \neq -2$ và $x \neq \frac{2}{3}$, hãy phân tích tử và mẫu thành nhân tử để rút gọn phân thức:`,
          problemLatex: tex`R = \frac{(2x + 1)^2 - (x - 1)^2}{9x^2 - 4}`,
          goalSummary: tex`Áp dụng $A^2 - B^2 = (A - B)(A + B)$ cho cả tử thức (dùng ngoặc vuông bảo vệ dấu trừ!) và mẫu thức (viết $9x^2 = (3x)^2, 4 = 2^2$), sau đó triệt tiêu nhân tử chung $(3x - 2)$.`,
          finalAnswerLatex: tex`R = \frac{x + 2}{3x + 2}`,
          steps: [
            {
              stepIndex: 1,
              title: tex`Nhận diện cấu trúc $A^2 - B^2$ trên tử thức và đưa mẫu thức về dạng bình phương`,
              actionTag: tex`Đưa về dạng A^2 - B^2`,
              latex: tex`R = \frac{\hlT{(2x + 1)^2 - (x - 1)^2}}{\hlA{(3x)^2 - 2^2}}`,
              transitionLabel: tex`Đề bài xuất phát -> Viết 9x^2 = (3x)^2 và 4 = 2^2`,
              explanation: tex`Trên tử đã có sẵn hiệu hai bình phương với $A = 2x + 1$ và $B = x - 1$. Dưới mẫu $9x^2 - 4$: vì $9 = 3^2$ và $4 = 2^2$, ta viết lại thành $(3x)^2 - 2^2$ để lộ rõ $a = 3x, b = 2$.`,
              narrationText: tex`Bước 1: Trên tử số đã có sẵn dạng hiệu hai bình phương của hai ngoặc. Dưới mẫu số, ta viết 9 x bình phương thành mở ngoặc 3 x đóng ngoặc bình phương, và viết 4 thành 2 bình phương.`,
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-id-diff-squares',
                  role: 'primary',
                  whyUsed: tex`Đưa cả tử và mẫu về đúng khuôn mẫu $a^2 - b^2$.`,
                  mappings: [
                    { symbolLatex: tex`A, B \text{ (tử)}`, expressionLatex: tex`2x + 1,\; x - 1`, note: tex`Hai biểu thức đa thức` },
                    { symbolLatex: tex`a, b \text{ (mẫu)}`, expressionLatex: tex`3x,\; 2`, note: tex`$9x^2 = (3x)^2$ và $4 = 2^2$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cả tử và mẫu đều là phép trừ giữa hai cụm bình phương.`,
                whyThisStep: tex`Không nên khai triển bung $(2x+1)^2$ và $(x-1)^2$ ra rồi lại phải phân tích ngược — dùng trực tiếp $A^2 - B^2$ nhanh hơn gấp đôi!`,
                pitfallToAvoid: tex`Dưới mẫu phải viết $(3x)^2$ chứ không phải $9x^2$ lấy $a = 9x$ (sai căn của $9$ là $3$!).`
              }
            },
            {
              stepIndex: 2,
              title: tex`Áp dụng $A^2 - B^2 = [A - B][A + B]$ trên tử (dùng ngoặc vuông!)`,
              actionTag: tex`Tách tử thức`,
              latex: tex`R = \frac{\hlR{[(2x + 1) - (x - 1)] \cdot [(2x + 1) + (x - 1)]}}{(3x)^2 - 2^2}`,
              transitionLabel: tex`Tách tử thành [A - B].[A + B]`,
              explanation: tex`Tách tử thức thành tích của Hiệu nhân Tổng. Vì $B = (x - 1)$ có hai hạng tử nên ta bọc ngoặc vuông bên ngoài và giữ nguyên ngoặc tròn $(x - 1)$ sau dấu trừ để không bị sai dấu!`,
              narrationText: tex`Bước 2: Áp dụng hiệu hai bình phương trên tử thành tích của ngoặc vuông Hiệu nhân ngoặc vuông Tổng. Ta giữ nguyên ngoặc tròn quanh x trừ 1 để bảo vệ dấu.`,
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-id-diff-squares',
                  role: 'primary',
                  whyUsed: tex`Áp dụng $A^2 - B^2 = (A - B)(A + B)$ cho tử thức.`,
                  mappings: [
                    { symbolLatex: tex`A - B`, expressionLatex: tex`(2x + 1) - (x - 1)`, note: tex`Nhân tử Hiệu` },
                    { symbolLatex: tex`A + B`, expressionLatex: tex`(2x + 1) + (x - 1)`, note: tex`Nhân tử Tổng` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$B = x - 1$ có dấu trừ bên trong.`,
                whyThisStep: tex`Một cặp ngoặc vuông bảo hiểm giúp tránh 100% lỗi sai dấu kinh điển ở $-(x - 1)$.`,
                pitfallToAvoid: tex`Đừng nhảy cóc bỏ ngoặc tròn ngay ở bước tách công thức này.`
              }
            },
            {
              stepIndex: 3,
              title: tex`Áp dụng $a^2 - b^2 = (a - b)(a + b)$ cho mẫu thức`,
              actionTag: tex`Tách mẫu thức`,
              latex: tex`R = \frac{[(2x + 1) - (x - 1)] \cdot [(2x + 1) + (x - 1)]}{\hlR{(3x - 2)(3x + 2)}}`,
              transitionLabel: tex`(3x)^2 - 2^2 = (3x - 2)(3x + 2)`,
              explanation: tex`Dưới mẫu, $(3x)^2 - 2^2$ tách gọn ngay thành $(3x - 2)(3x + 2)$.`,
              narrationText: tex`Bước 3: Tách mẫu thức 3 x tất cả bình phương trừ 2 bình phương thành tích 3 x trừ 2 nhân với 3 x cộng 2.`,
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-id-diff-squares',
                  role: 'primary',
                  whyUsed: tex`Áp dụng $a^2 - b^2 = (a - b)(a + b)$ với $a = 3x, b = 2$.`,
                  mappings: [
                    { symbolLatex: tex`(a - b)(a + b)`, expressionLatex: tex`(3x - 2)(3x + 2)`, note: tex`Mẫu thức dạng tích` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mẫu số đã biến hoàn toàn thành tích hai nhị thức bậc nhất.`,
                whyThisStep: tex`Nhìn vào $(3x - 2)$ và $(3x + 2)$ ở mẫu, ta dự đoán lát nữa trên tử chắc chắn sẽ xuất hiện một trong hai anh này để rút gọn!`,
                pitfallToAvoid: tex`Một ngoặc dấu $-$, một ngoặc dấu $+$, đừng viết cả hai ngoặc giống dấu nhau.`
              }
            },
            {
              stepIndex: 4,
              title: tex`Phá các ngoặc tròn bên trong hai ngoặc vuông trên tử số`,
              actionTag: tex`Phá ngoặc tròn`,
              latex: tex`R = \frac{[2x + 1 \hlR{- x + 1}] \cdot [2x + 1 \hlA{+ x - 1}]}{(3x - 2)(3x + 2)}`,
              transitionLabel: tex`Đổi dấu -(x - 1) = -x + 1`,
              explanation: tex`Ở ngoặc vuông đầu: $-(x - 1) = -x + 1$ (đổi dấu cả hai!). Ở ngoặc vuông hai: $+(x - 1) = +x - 1$ (giữ nguyên dấu).`,
              narrationText: tex`Bước 4: Phá các ngoặc tròn trên tử số. Ở ngoặc vuông thứ nhất, trừ mở ngoặc x trừ 1 đóng ngoặc đổi dấu thành trừ x cộng 1. Ở ngoặc vuông thứ hai giữ nguyên dấu là cộng x trừ 1.`,
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: tex`Quy tắc phá ngoặc đứng sau dấu trừ và dấu cộng.`,
                  mappings: [
                    { symbolLatex: tex`-(x - 1)`, expressionLatex: tex`-x + 1`, note: tex`$-1$ đổi thành $+1$` },
                    { symbolLatex: tex`+(x - 1)`, expressionLatex: tex`+x - 1`, note: tex`Giữ nguyên dấu` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dấu trừ trước $(x - 1)$ biến $-1$ thành $+1$.`,
                whyThisStep: tex`Mở ngoặc tròn để gom $x$ với $x$, số với số bên trong mỗi ngoặc vuông.`,
                pitfallToAvoid: tex`Kiểm tra kỹ dấu $+1$ ở cuối ngoặc vuông đầu tiên.`
              }
            },
            {
              stepIndex: 5,
              title: tex`Thu gọn các hạng tử đồng dạng bên trong từng ngoặc trên tử`,
              actionTag: tex`Thu gọn tử thức`,
              latex: tex`R = \frac{(\hlR{x + 2}) \cdot (\hlR{3x})}{(3x - 2)(3x + 2)} \quad \longrightarrow \quad \text{Khoan! Kiểm tra lại } +1 - 1 = 0?`,
              transitionLabel: tex`2x - x = x, 1 + 1 = 2; và 2x + x = 3x, 1 - 1 = 0`,
              explanation: tex`Ngoặc đầu: $(2x - x) + (1 + 1) = x + 2$. Ngoặc hai: $(2x + x) + (1 - 1) = 3x + 0 = 3x$. Tử thức thu gọn thành $3x(x + 2)$.`,
              narrationText: tex`Bước 5: Thu gọn từng ngoặc trên tử số: ngoặc đầu 2 x trừ x còn x, 1 cộng 1 bằng 2, được x cộng 2; ngoặc sau 2 x cộng x bằng 3 x, còn 1 trừ 1 bằng 0 triệt tiêu hết.`,
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: tex`Cộng trừ các hạng tử đồng dạng trong từng nhân tử.`,
                  mappings: [
                    { symbolLatex: tex`2x - x + 1 + 1`, expressionLatex: tex`x + 2`, note: tex`Nhân tử thứ nhất` },
                    { symbolLatex: tex`2x + x + 1 - 1`, expressionLatex: tex`3x`, note: tex`Nhân tử thứ hai` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$+1$ và $-1$ ở ngoặc thứ hai tự triệt tiêu sạch sẽ.`,
                whyThisStep: tex`Thu gọn hoàn toàn từng nhân tử để kiểm tra xem tử và mẫu có nhân tử nào giống nhau không.`,
                pitfallToAvoid: tex`Đừng nhìn nhầm $(3x)$ trên tử là rút gọn được với $3x$ trong $(3x - 2)$ dưới mẫu nhé!`
              }
            },
            {
              stepIndex: 6,
              title: tex`Viết gọn dạng tích chuẩn và kiểm tra tính tối giản`,
              actionTag: tex`Kết luận tối giản`,
              latex: tex`R = \hlR{\frac{3x(x + 2)}{(3x - 2)(3x + 2)}}`,
              transitionLabel: tex`Viết hệ số đơn thức 3x lên đầu`,
              explanation: tex`Đưa đơn thức $3x$ lên đầu tích trên tử ta được $R = \frac{3x(x + 2)}{(3x - 2)(3x + 2)}$. Ba nhân tử bậc nhất $x$, $(x + 2)$, $(3x - 2)$, $(3x + 2)$ đôi một nguyên tố cùng nhau nên phân thức đã tối giản hoàn toàn! (Lưu ý: tuyệt đối không gạch $3x$ trên tử với $3x$ trong $3x \pm 2$ dưới mẫu!).`,
              narrationText: tex`Bước 6: Đưa 3 x lên đầu tử số, ta được kết quả tối giản là 3 x nhân mở ngoặc x cộng 2 đóng ngoặc chia cho tích của 3 x trừ 2 nhân 3 x cộng 2. Lưu ý tuyệt đối không gạch 3 x trên tử với 3 x nằm trong tổng hiệu ở dưới mẫu.`,
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: tex`Kiểm tra điều kiện rút gọn phân thức: chỉ rút gọn được nhân tử chung của toàn bộ tử và mẫu.`,
                  mappings: [
                    { symbolLatex: tex`\text{Tử}`, expressionLatex: tex`3x(x + 2)`, note: tex`Nghiệm tử: $0; -2$` },
                    { symbolLatex: tex`\text{Mẫu}`, expressionLatex: tex`(3x - 2)(3x + 2)`, note: tex`Nghiệm mẫu: $\pm \frac{2}{3}$ (không trùng tử)` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Trên tử có $3x$ và $(x + 2)$, dưới mẫu có $(3x + 2)$ nhìn rất giống nhau nhưng KHÁC HẲN nhau!`,
                whyThisStep: tex`Bài tập này cố tình rèn bản lĩnh "không gạch ẩu" khi thấy các chữ hao hao giống nhau như $3x, x+2$ và $3x+2$!`,
                pitfallToAvoid: tex`$x + 2 \neq 3x + 2$ và thừa số $3x$ không thể rút gọn với số hạng $3x$ nằm trong $(3x + 2)$!`
              }
            }
          ]
        },
        {
          id: 'ex-diff-sq-2',
          difficulty: 'de',
          title: tex`Phân tích hiệu hai lũy thừa bậc 4 và rút gọn phân thức khử nhân tử chung`,
          problemStatement: tex`Với $x \neq 2$, hãy phân tích tử thức thành nhân tử để rút gọn biểu thức (dạng bài tính $\lim_{x \to 2}$):`,
          problemLatex: tex`L = \frac{x^4 - 16}{x - 2}`,
          goalSummary: tex`Dùng hiệu hai bình phương liên tiếp 2 lần để tách $x^4 - 16 = (x - 2)(x + 2)(x^2 + 4)$, sau đó triệt tiêu nhân tử $(x - 2)$ với mẫu số.`,
          finalAnswerLatex: tex`L = (x + 2)(x^2 + 4)`,
          steps: [
            {
              stepIndex: 1,
              title: tex`Viết $x^4$ và $16$ dưới dạng bình phương của bình phương`,
              actionTag: tex`Đổi về dạng A^2 - B^2`,
              latex: tex`L = \frac{\hlT{(x^2)^2 - 4^2}}{x - 2}`,
              transitionLabel: tex`Đề bài xuất phát -> x^4 = (x^2)^2 và 16 = 4^2`,
              explanation: tex`Ta nhận thấy $x^4 = (x^2)^2$ và $16 = 4^2$. Như vậy tử thức có dạng hiệu hai bình phương lần thứ nhất với $A = x^2$ và $B = 4$.`,
              narrationText: tex`Bước 1: Ta biến đổi x mũ 4 thành x bình phương tất cả bình phương, và đổi số 16 thành 4 bình phương để xuất hiện hiệu hai bình phương lần thứ nhất.`,
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-id-diff-squares',
                  role: 'primary',
                  whyUsed: tex`Định dạng $(x^2)^2 - 4^2$ khớp với $A^2 - B^2$.`,
                  mappings: [
                    { symbolLatex: tex`A`, expressionLatex: tex`x^2`, note: tex`Căn bậc hai của $x^4$` },
                    { symbolLatex: tex`B`, expressionLatex: tex`4`, note: tex`Căn bậc hai của $16$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Số mũ $4$ là số chẵn ($4 = 2 \times 2$) và $16 = 4^2$ là số chính phương.`,
                whyThisStep: tex`Hạ bậc 4 xuống bậc 2 qua cầu nối hiệu hai bình phương.`,
                pitfallToAvoid: tex`$\sqrt{16} = 4$, đừng nhầm $16 = 8^2$ hay $16 = 2^2$!`
              }
            },
            {
              stepIndex: 2,
              title: tex`Áp dụng hiệu hai bình phương lần thứ nhất trên tử số`,
              actionTag: tex`Tách bậc 4 -> bậc 2`,
              latex: tex`L = \frac{\hlR{(x^2 - 4)(x^2 + 4)}}{x - 2}`,
              transitionLabel: tex`(x^2)^2 - 4^2 = (x^2 - 4)(x^2 + 4)`,
              explanation: tex`Tách $(x^2)^2 - 4^2$ thành tích của hiệu $(x^2 - 4)$ nhân với tổng $(x^2 + 4)$.`,
              narrationText: tex`Bước 2: Áp dụng hằng đẳng thức hiệu hai bình phương lần thứ nhất, tử số tách thành mở ngoặc x bình phương trừ 4 đóng ngoặc nhân với mở ngoặc x bình phương cộng 4 đóng ngoặc.`,
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-id-diff-squares',
                  role: 'primary',
                  whyUsed: tex`Áp dụng $A^2 - B^2 = (A - B)(A + B)$ với $A = x^2, B = 4$.`,
                  mappings: [
                    { symbolLatex: tex`(A - B)(A + B)`, expressionLatex: tex`(x^2 - 4)(x^2 + 4)`, note: tex`Hạ xuống hai nhân tử bậc hai` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Trong hai nhân tử vừa sinh ra, $(x^2 - 4)$ lại là một hiệu hai bình phương nữa!`,
                whyThisStep: tex`Tiếp tục tách $(x^2 - 4)$ sẽ làm lộ ra đúng nhân tử $(x - 2)$ đang nằm chờ ở mẫu số.`,
                pitfallToAvoid: tex`Nhân tử $(x^2 + 4)$ là **tổng** hai bình phương ($x^2 + 4 \ge 4 > 0$) nên không tách được nữa, giữ nguyên nó!`
              }
            },
            {
              stepIndex: 3,
              title: tex`Viết số $4$ trong $(x^2 - 4)$ thành $2^2$`,
              actionTag: tex`Đổi số 4 = 2^2`,
              latex: tex`L = \frac{(\hlT{x^2 - 2^2})(x^2 + 4)}{x - 2}`,
              transitionLabel: tex`Viết 4 = 2^2 ở nhân tử đầu`,
              explanation: tex`Đổi $4 = 2^2$ trong ngoặc đầu tiên để chuẩn bị áp dụng hiệu hai bình phương lần thứ hai với $a = x, b = 2$.`,
              narrationText: tex`Bước 3: Ở ngoặc đầu tiên x bình phương trừ 4, ta viết số 4 thành 2 bình phương.`,
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-id-diff-squares',
                  role: 'primary',
                  whyUsed: tex`Chuẩn bị áp dụng $a^2 - b^2$ lần 2 với $a = x, b = 2$.`,
                  mappings: [
                    { symbolLatex: tex`a, b`, expressionLatex: tex`x,\; 2`, note: tex`$4 = 2^2$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$x^2 - 4$ có $4$ là số chính phương.`,
                whyThisStep: tex`Làm rõ cơ số $2$ trước khi tách.`,
                pitfallToAvoid: tex`Chỉ tách ngoặc dấu trừ $(x^2 - 2^2)$, tuyệt đối không tách $(x^2 + 4)$ thành $(x+2)^2$!`
              }
            },
            {
              stepIndex: 4,
              title: tex`Áp dụng hiệu hai bình phương lần thứ hai cho $(x^2 - 2^2)$`,
              actionTag: tex`Tách bậc 2 -> bậc 1`,
              latex: tex`L = \frac{\hlR{(x - 2)(x + 2)}(x^2 + 4)}{x - 2}`,
              transitionLabel: tex`x^2 - 2^2 = (x - 2)(x + 2)`,
              explanation: tex`Tách $x^2 - 2^2 = (x - 2)(x + 2)$. Lúc này tử số đã phân tích triệt để thành tích 3 nhân tử $(x - 2)(x + 2)(x^2 + 4)$.`,
              narrationText: tex`Bước 4: Áp dụng hiệu hai bình phương lần thứ hai, x bình phương trừ 2 bình phương tách thành x trừ 2 nhân x cộng 2.`,
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-id-diff-squares',
                  role: 'primary',
                  whyUsed: tex`Áp dụng $x^2 - 2^2 = (x - 2)(x + 2)$.`,
                  mappings: [
                    { symbolLatex: tex`(a - b)(a + b)`, expressionLatex: tex`(x - 2)(x + 2)`, note: tex`Xuất hiện nhân tử $(x - 2)$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Nhân tử $(x - 2)$ trên tử giống hệt mẫu số $(x - 2)$!`,
                whyThisStep: tex`Trong bài giới hạn $\lim_{x \to 2}$, chính $(x - 2)$ là thủ phạm gây ra dạng vô định $\frac{0}{0}$.`,
                pitfallToAvoid: tex`Kiểm tra đủ 3 ngoặc trên tử: $(x - 2)$, $(x + 2)$ và $(x^2 + 4)$.`
              }
            },
            {
              stepIndex: 5,
              title: tex`Triệt tiêu nhân tử chung $(x - 2)$ ở cả tử và mẫu`,
              actionTag: tex`Khử nhân tử chung`,
              latex: tex`L = \frac{\hlC{(x - 2)}(x + 2)(x^2 + 4)}{\hlC{x - 2}}`,
              transitionLabel: tex`Rút gọn (x - 2) != 0`,
              explanation: tex`Vì đề cho $x \neq 2$ nên $x - 2 \neq 0$, đồng thời cả tử và mẫu đều ở dạng tích, ta gạch bỏ hoàn toàn nhân tử $(x - 2)$.`,
              narrationText: tex`Bước 5: Vì x khác 2 nên x trừ 2 khác 0, ta rút gọn nhân tử chung x trừ 2 ở cả tử số và mẫu số.`,
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: tex`Rút gọn thừa số chung khác $0$: $\frac{k \cdot A}{k} = A$.`,
                  mappings: [
                    { symbolLatex: tex`k`, expressionLatex: tex`x - 2 \neq 0`, note: tex`Nhân tử bị triệt tiêu` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mẫu số đã được giải phóng hoàn toàn (còn lại mẫu bằng $1$).`,
                whyThisStep: tex`Sau bước này, nếu tính $\lim_{x \to 2}$ ta chỉ việc thay $x = 2$ vào $(2+2)(2^2+4) = 4 \cdot 8 = 32$ ngon lành!`,
                pitfallToAvoid: tex`Nhớ điều kiện $x \neq 2$ là bắt buộc để phép chia cho $(x - 2)$ hợp lệ.`
              }
            },
            {
              stepIndex: 6,
              title: tex`Ghi kết quả rút gọn cuối cùng`,
              actionTag: tex`Kết luận`,
              latex: tex`L = \hlR{(x + 2)(x^2 + 4)}`,
              transitionLabel: tex`Mẫu bằng 1, giữ nguyên tích còn lại`,
              explanation: tex`Sau khi rút gọn $(x - 2)$, biểu thức còn lại đa thức dạng tích gọn đẹp $L = (x + 2)(x^2 + 4)$ (hoặc nhân bung ra là $x^3 + 2x^2 + 4x + 8$).`,
              narrationText: tex`Bước 6: Mẫu số còn lại 1 nên kết quả rút gọn cuối cùng là tích của mở ngoặc x cộng 2 đóng ngoặc nhân với mở ngoặc x bình phương cộng 4 đóng ngoặc.`,
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-id-diff-squares',
                  role: 'primary',
                  whyUsed: tex`Kết quả hoàn chỉnh sau chuỗi phân tích hiệu hai bình phương liên hoàn.`,
                  mappings: [
                    { symbolLatex: tex`(a + b)(a^2 + b^2)`, expressionLatex: tex`(x + 2)(x^2 + 4)`, note: tex`Thương của $(x^4 - 16)/(x - 2)$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đa thức đã ở dạng tích tối giản nhất trên $\R$.`,
                whyThisStep: tex`Để nguyên dạng tích $(x + 2)(x^2 + 4)$ thường có lợi hơn nhân bung ra khi cần xét dấu hoặc thay số tính giới hạn.`,
                pitfallToAvoid: tex`Không cần tách tiếp $x^2 + 4$ vì $x^2 + 4 > 0$ vô nghiệm thực.`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'q-diff-sq-1',
          question: tex`Tích $(5x - 2y)(5x + 2y)$ bằng biểu thức nào sau đây?`,
          options: [
            tex`5x^2 - 2y^2`,
            tex`25x^2 - 4y^2`,
            tex`25x^2 - 20xy + 4y^2`,
            tex`25x^2 + 4y^2`
          ],
          correctIndex: 1,
          explanation: tex`Áp dụng chiều ngược $(a - b)(a + b) = a^2 - b^2$ với $a = 5x, b = 2y$: ta được $(5x)^2 - (2y)^2 = 25x^2 - 4y^2$.`
        },
        {
          id: 'q-diff-sq-2',
          question: tex`Với $x \ge 0, x \neq 9$, rút gọn phân thức $\dfrac{x - 9}{\sqrt{x} + 3}$ ta được:`,
          options: [
            tex`\sqrt{x} + 3`,
            tex`x - 3`,
            tex`\sqrt{x} - 3`,
            tex`3 - \sqrt{x}`
          ],
          correctIndex: 2,
          explanation: tex`Với $x \ge 0$, viết $x - 9 = (\sqrt{x})^2 - 3^2 = (\sqrt{x} - 3)(\sqrt{x} + 3)$. Rút gọn nhân tử $(\sqrt{x} + 3) > 0$ với mẫu số, ta còn lại $\sqrt{x} - 3$.`
        }
      ]
    },

    // =========================================================================
    // 4. pre-id-cube-sum-diff
    // =========================================================================
    {
      id: 'pre-id-cube-sum-diff',
      kind: 'prerequisite',
      courseId: 'prereq',
      chapterId: 'prereq-ch2-identities',
      order: 4,
      title: tex`Hằng đẳng thức số 4 & 5: Lập phương của một tổng $(a + b)^3$ và một hiệu $(a - b)^3$`,
      shortTitle: tex`Lập phương $(a \pm b)^3$`,
      level: 'trung-binh',
      gradeOrigin: tex`Toán Lớp 8 — Bảy hằng đẳng thức đáng nhớ`,
      formulaLatex: tex`(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3, \qquad (a - b)^3 = a^3 - 3a^2b + 3ab^2 - b^3`,
      conditionsLatex: tex`\forall a, b \in \R`,
      plainLanguage: tex`Khai triển mũ $3$ của một tổng hoặc hiệu luôn sinh ra **4 số hạng** với bộ hệ số đối xứng cực dễ nhớ là **$1 - 3 - 3 - 1$**. Trong khi đó, số mũ của $a$ **giảm dần** từ $3 \to 2 \to 1 \to 0$, còn số mũ của $b$ **tăng dần** từ $0 \to 1 \to 2 \to 3$. Về dấu: $(a + b)^3$ thì **toàn bộ là dấu cộng** $(+ + + +)$; còn $(a - b)^3$ thì **đan dấu xen kẽ** bắt đầu từ dương: **$(+ \;\; - \;\; + \;\; -)$**!`,
      miniExampleLatex: tex`(x - 2)^3 = x^3 - 3 \cdot x^2 \cdot 2 + 3 \cdot x \cdot 2^2 - 2^3 = x^3 - 6x^2 + 12x - 8`,
      miniExampleNote: tex`Chú ý đan dấu $+, -, +, -$ và hệ số: $-3 \cdot 2 = -6$, $+3 \cdot 4 = +12$, cuối cùng là $-2^3 = -8$.`,
      variants: [
        {
          title: tex`Dạng gom nhóm đối xứng Cauchy (cực hay dùng khi rút gọn & giải phương trình)`,
          latex: tex`(a + b)^3 = a^3 + b^3 + 3ab(a + b), \qquad (a - b)^3 = a^3 - b^3 - 3ab(a - b)`,
          note: tex`Chỉ cần đặt $3ab$ làm nhân tử chung cho hai số hạng ở giữa! Rất hay dùng trong định lý Vi-ét tính $a^3 + b^3 = (a + b)^3 - 3ab(a + b)$.`
        },
        {
          title: tex`Dấu của $(-a - b)^3$ (mũ lẻ rút dấu trừ ra ngoài)`,
          latex: tex`(-a - b)^3 = [-(a + b)]^3 = -(a + b)^3 = -a^3 - 3a^2b - 3ab^2 - b^3`,
          note: tex`Khác với mũ $2$ chẵn làm mất dấu trừ, mũ $3$ là số lẻ nên dấu trừ chung bay ra đứng đằng trước cả ngoặc!`
        }
      ],
      patternRecognition: [
        tex`Biểu thức có tổng hoặc hiệu hai hạng tử tất cả mũ $3$: $(A \pm B)^3$ (ví dụ khi tính giới hạn định nghĩa đạo hàm của $x^3$: $(x + \Delta x)^3 - x^3$, hoặc tách từng hạng tử tính $\int (2x - 1)^3 dx$).`,
        tex`Đa thức bậc 3 có 4 hạng tử theo tỷ lệ hệ số $1 : 3 : 3 : 1$ như $x^3 + 3x^2 + 3x + 1 = (x + 1)^3$ hoặc $x^3 - 6x^2 + 12x - 8 = (x - 2)^3$ (dùng tìm nghiệm bội 3 của đa thức đặc trưng ma trận TCC1!).`
      ],
      patternKeywords: [
        'lap phuong cua mot tong', 'lap phuong cua mot hieu', 'hang dang thuc 4 5',
        '(a+b)^3', '(a-b)^3', '1 3 3 1', 'a^3 + 3a^2b + 3ab^2 + b^3'
      ],
      examTips: [
        tex`Mẹo kiểm tra không bao giờ sai dấu của $(a - b)^3$: **hễ chỗ nào $b$ mang mũ LẺ ($b^1$ và $b^3$) thì mang dấu TRỪ $(-)$; chỗ nào $b$ mang mũ CHẴN ($b^0$ và $b^2$) thì mang dấu CỘNG $(+)$**! (Vì bản chất $(a - b)^3 = (a + (-b))^3$).`,
        tex`Ở mỗi hạng tử của khai triển $(a \pm b)^3$, **tổng số mũ của $a$ và $b$ cộng lại luôn bằng $3$** ($a^3 b^0$, $a^2 b^1$, $a^1 b^2$, $a^0 b^3$). Nếu thấy tổng mũ khác $3$ là biết ngay vừa viết nhầm!`
      ],
      classicMistakes: [
        tex`Quên hệ số $3$ hoặc quên bình phương $b$ ở hạng tử thứ ba $+3ab^2$: khai triển $(x - 2)^3 = x^3 - 6x^2 + 6x - 8$ (sai ở $+6x$ do tính $3 \cdot x \cdot 2$ mà quên bình phương $2^2 = 4$; đúng phải là $3 \cdot x \cdot 4 = +12x$).`,
        tex`Đặt sai dấu của hạng tử thứ ba trong $(a - b)^3$: viết $a^3 - 3a^2b - 3ab^2 - b^3$ (toàn dấu trừ là sai! Hạng tử thứ ba chứa $(-b)^2 = +b^2$ nên bắt buộc mang dấu CỘNG $+3ab^2$).`
      ],
      prerequisiteIds: ['pre-arith-sign-mul', 'pre-id-square-sum', 'pre-id-square-diff'],
      relatedFormulaIds: ['pre-id-sum-diff-cubes', 'pre-id-newton-binomial'],
      workedExamples: [
        {
          id: 'ex-cube-sd-1',
          difficulty: 'trung-binh',
          title: tex`Khai triển $(2x - 1)^3$ và khử bậc ba (mô phỏng bài giới hạn / đạo hàm)`,
          problemStatement: tex`Khai triển hằng đẳng thức lập phương và rút gọn biểu thức sau:`,
          problemLatex: tex`D = (2x - 1)^3 - 8x^3 + 1`,
          goalSummary: tex`Áp dụng $(a - b)^3 = a^3 - 3a^2b + 3ab^2 - b^3$ với $a = 2x, b = 1$ theo đúng quy tắc đan dấu $+, -, +, -$ và đóng ngoặc lũy thừa $(2x)^3, (2x)^2$, sau đó thu gọn.`,
          finalAnswerLatex: tex`D = -12x^2 + 6x`,
          steps: [
            {
              stepIndex: 1,
              title: tex`Xác định $a = 2x$ và $b = 1$ trong lập phương của một hiệu $(a - b)^3$`,
              actionTag: tex`Xác định a và b`,
              latex: tex`D = (\hlT{2x} - \hlA{1})^3 - 8x^3 + 1`,
              transitionLabel: tex`Đề bài xuất phát`,
              explanation: tex`Cụm $(2x - 1)^3$ có dạng $(a - b)^3$ với $a = 2x$ (dương) và $b = 1$ (dương; dấu trừ ở giữa đã nằm sẵn trong công thức đan dấu $(+ - + -)$!).`,
              narrationText: tex`Bước 1: Nhận diện mở ngoặc 2 x trừ 1 đóng ngoặc mũ 3 là hằng đẳng thức lập phương của một hiệu, với a bằng 2 x và b bằng 1.`,
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'pre-id-cube-sum-diff',
                  role: 'primary',
                  whyUsed: tex`Xác định hai thành phần $a, b$ cho công thức $(a - b)^3$.`,
                  mappings: [
                    { symbolLatex: tex`a`, expressionLatex: tex`2x`, note: tex`Hạng tử thứ nhất (có hệ số $2$)` },
                    { symbolLatex: tex`b`, expressionLatex: tex`1`, note: tex`Hạng tử thứ hai` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hiệu hai hạng tử nằm trong ngoặc có số mũ $3$ ở ngoài.`,
                whyThisStep: tex`Khi đã dùng công thức $(a - b)^3$ có sẵn dấu trừ, ta lấy $b = 1$ (không lấy $b = -1$ nữa kẻo đổi dấu hai lần!).`,
                pitfallToAvoid: tex`Đã dùng khung đan dấu $a^3 - 3a^2b + 3ab^2 - b^3$ thì chỉ thay $b = 1$ dương vào thôi.`
              }
            },
            {
              stepIndex: 2,
              title: tex`Lắp $a = 2x, b = 1$ vào khung $a^3 - 3a^2b + 3ab^2 - b^3$ (đóng ngoặc $(2x)$!)`,
              actionTag: tex`Lắp khung 1-3-3-1`,
              latex: tex`D = \hlR{(2x)^3 - 3 \cdot (2x)^2 \cdot 1 + 3 \cdot (2x) \cdot 1^2 - 1^3} - 8x^3 + 1`,
              transitionLabel: tex`Đan dấu (+ - + -) và hệ số 1 - 3 - 3 - 1`,
              explanation: tex`Lắp lần lượt 4 hạng tử với mũ của $(2x)$ giảm từ $3 \to 2 \to 1 \to 0$, mũ của $1$ tăng từ $0 \to 1 \to 2 \to 3$, và đan dấu $+, -, +, -$.`,
              narrationText: tex`Bước 2: Lắp vào khung 4 số hạng đan dấu cộng, trừ, cộng, trừ: mở ngoặc 2 x đóng ngoặc mũ 3, trừ 3 nhân mở ngoặc 2 x đóng ngoặc bình phương nhân 1, cộng 3 nhân 2 x nhân 1 bình phương, trừ 1 mũ 3.`,
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'pre-id-cube-sum-diff',
                  role: 'primary',
                  whyUsed: tex`Áp dụng $(a - b)^3 = a^3 - 3a^2b + 3ab^2 - b^3$.`,
                  mappings: [
                    { symbolLatex: tex`a^3`, expressionLatex: tex`(2x)^3`, note: tex`Dấu $+$ (mũ $b$ bằng $0$ chẵn)` },
                    { symbolLatex: tex`-3a^2b`, expressionLatex: tex`-3(2x)^2 \cdot 1`, note: tex`Dấu $-$ (mũ $b$ bằng $1$ lẻ)` },
                    { symbolLatex: tex`+3ab^2`, expressionLatex: tex`+3(2x) \cdot 1^2`, note: tex`Dấu $+$ (mũ $b$ bằng $2$ chẵn)` },
                    { symbolLatex: tex`-b^3`, expressionLatex: tex`-1^3`, note: tex`Dấu $-$ (mũ $b$ bằng $3$ lẻ)` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Bộ khung 4 hạng tử với dấu xen kẽ $+ \;\; - \;\; + \;\; -$.`,
                whyThisStep: tex`Viết tường minh $(2x)^3$ và $(2x)^2$ đảm bảo không bao giờ tính sai lũy thừa của hệ số $2$.`,
                pitfallToAvoid: tex`Kiểm tra dấu hạng tử thứ 3 phải là dấu CỘNG $+3(2x) \cdot 1^2$.`
              }
            },
            {
              stepIndex: 3,
              title: tex`Tính riêng các lũy thừa $(2x)^3, (2x)^2, 1^2, 1^3$ trước khi nhân hệ số`,
              actionTag: tex`Tính lũy thừa trước`,
              latex: tex`D = \hlR{8x^3} - 3 \cdot \hlR{4x^2} \cdot 1 + 3 \cdot 2x \cdot \hlR{1} - \hlR{1} - 8x^3 + 1`,
              transitionLabel: tex`(2x)^3 = 8x^3 và (2x)^2 = 4x^2`,
              explanation: tex`Theo đúng thứ tự phép tính (lũy thừa trước, nhân sau): $(2x)^3 = 2^3 x^3 = 8x^3$; $(2x)^2 = 2^2 x^2 = 4x^2$; $1^2 = 1$ và $1^3 = 1$.`,
              narrationText: tex`Bước 3: Tính các lũy thừa trước khi nhân: 2 x tất cả mũ 3 bằng 8 x mũ 3; 2 x tất cả bình phương bằng 4 x bình phương; 1 bình phương và 1 mũ 3 đều bằng 1.`,
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-order-ops',
                  role: 'prerequisite',
                  whyUsed: tex`Tính lũy thừa $(2x)^2 = 4x^2$ trước rồi mới nhân với hệ số $-3$ bên ngoài.`,
                  mappings: [
                    { symbolLatex: tex`(2x)^3`, expressionLatex: tex`8x^3`, note: tex`$2^3 = 8$` },
                    { symbolLatex: tex`(2x)^2`, expressionLatex: tex`4x^2`, note: tex`$2^2 = 4$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cụm $-3 \cdot (2x)^2$: lũy thừa khóa chặt $(2x)$ nên phải bình phương ra $4x^2$ trước.`,
                whyThisStep: tex`Nếu không tách bước này, người mới học cực dễ lấy $3 \cdot 2 = 6$ rồi bình phương ra $36x^2$ (sai nặng!).`,
                pitfallToAvoid: tex`$2^3 = 2 \cdot 2 \cdot 2 = 8$, đừng viết nhầm $2^3 = 6$!`
              }
            },
            {
              stepIndex: 4,
              title: tex`Thực hiện các phép nhân hệ số ở hai hạng tử giữa`,
              actionTag: tex`Nhân thu gọn hệ số`,
              latex: tex`D = 8x^3 \hlR{- 12x^2} \hlR{+ 6x} - 1 - 8x^3 + 1`,
              transitionLabel: tex`-3 . 4x^2 . 1 = -12x^2 và 3 . 2x . 1 = +6x`,
              explanation: tex`Nhân các hệ số: $-3 \cdot 4x^2 \cdot 1 = -12x^2$, và $+3 \cdot 2x \cdot 1 = +6x$. Vậy $(2x - 1)^3 = 8x^3 - 12x^2 + 6x - 1$.`,
              narrationText: tex`Bước 4: Nhân gọn hệ số ở hai số hạng giữa: âm 3 nhân 4 x bình phương bằng trừ 12 x bình phương; dương 3 nhân 2 x bằng cộng 6 x.`,
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-mul',
                  role: 'prerequisite',
                  whyUsed: tex`Nhân dấu $(-3)(+4) = -12$ và $(+3)(+2) = +6$.`,
                  mappings: [
                    { symbolLatex: tex`-3 \cdot 4x^2`, expressionLatex: tex`-12x^2`, note: tex`Hạng tử bậc hai` },
                    { symbolLatex: tex`+3 \cdot 2x`, expressionLatex: tex`+6x`, note: tex`Hạng tử bậc nhất` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đã hoàn chỉnh khai triển 4 hạng tử của $(2x - 1)^3$.`,
                whyThisStep: tex`Thử thay nhẩm $x = 1$: $(2(1) - 1)^3 = 1^3 = 1$, còn $8 - 12 + 6 - 1 = 1$, khớp 100%!`,
                pitfallToAvoid: tex`Mẹo thử $x = 1$ mất đúng 2 giây mà bắt sống được mọi lỗi tính nhầm hệ số!`
              }
            },
            {
              stepIndex: 5,
              title: tex`Gom nhóm các hạng tử đồng dạng với phần đuôi $-8x^3 + 1$`,
              actionTag: tex`Nhóm đồng dạng`,
              latex: tex`D = \hlC{(8x^3 - 8x^3)} - 12x^2 + 6x + \hlC{(-1 + 1)}`,
              transitionLabel: tex`Nhóm bậc 3 và nhóm hằng số`,
              explanation: tex`Gom hai hạng tử bậc ba: $8x^3 - 8x^3 = 0$. Gom hai hằng số tự do: $-1 + 1 = 0$. Cả hai đầu đều tự triệt tiêu sạch!`,
              narrationText: tex`Bước 5: Gom các hạng tử cùng bậc: 8 x mũ 3 trừ 8 x mũ 3 bằng 0; hằng số âm 1 cộng 1 cũng bằng 0.`,
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: tex`Tổng hai số đối nhau bằng $0$.`,
                  mappings: [
                    { symbolLatex: tex`8x^3 - 8x^3`, expressionLatex: tex`0`, note: tex`Triệt tiêu bậc 3` },
                    { symbolLatex: tex`-1 + 1`, expressionLatex: tex`0`, note: tex`Triệt tiêu hằng số` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hai cặp số hạng đối dấu hoàn hảo $(8x^3, -8x^3)$ và $(-1, +1)$.`,
                whyThisStep: tex`Hạ bậc biểu thức từ bậc 3 xuống bậc 2 không có hệ số tự do.`,
                pitfallToAvoid: tex`Giữ nguyên dấu trừ đứng trước $12x^2$ (vẫn là $-12x^2$!).`
              }
            },
            {
              stepIndex: 6,
              title: tex`Kết luận biểu thức thu gọn cuối cùng`,
              actionTag: tex`Kết luận`,
              latex: tex`D = \hlR{-12x^2 + 6x} \quad \text{(hoặc } \hlA{6x(1 - 2x)}\text{)}`,
              transitionLabel: tex`Còn lại bậc 2 và bậc 1`,
              explanation: tex`Biểu thức thu gọn còn lại $D = -12x^2 + 6x$ (cũng có thể đặt nhân tử chung $6x$ viết thành $6x(1 - 2x)$).`,
              narrationText: tex`Bước 6: Sau khi triệt tiêu bậc ba và hằng số, kết quả rút gọn cuối cùng là âm 12 x bình phương cộng 6 x.`,
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: tex`Biểu diễn chuẩn đa thức thu gọn hoặc dạng nhân tử $6x(1 - 2x)$.`,
                  mappings: [
                    { symbolLatex: tex`-12x^2 + 6x`, expressionLatex: tex`6x(1 - 2x)`, note: tex`Hai cách viết tương đương` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đa thức gồm hai hạng tử khác bậc ($x^2$ và $x$).`,
                whyThisStep: tex`Nếu chia biểu thức này cho $x$ rồi cho $x \to 0$, ta sẽ thu được giới hạn bằng $6$ ngay lập tức!`,
                pitfallToAvoid: tex`Không bỏ dấu trừ đầu dòng của $-12x^2$.`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'q-cube-sd-1',
          question: tex`Khai triển đúng của hằng đẳng thức $(x - 3)^3$ là:`,
          options: [
            tex`x^3 - 9x^2 + 27x - 27`,
            tex`x^3 - 9x^2 - 27x - 27`,
            tex`x^3 - 3x^2 + 9x - 27`,
            tex`x^3 - 27`
          ],
          correctIndex: 0,
          explanation: tex`Áp dụng $(a - b)^3 = a^3 - 3a^2b + 3ab^2 - b^3$ với $a = x, b = 3$: ta được $x^3 - 3 \cdot x^2 \cdot 3 + 3 \cdot x \cdot 3^2 - 3^3 = x^3 - 9x^2 + 27x - 27$.`
        },
        {
          id: 'q-cube-sd-2',
          question: tex`Đa thức $P(x) = x^3 + 6x^2 + 12x + 8$ viết gọn thành lũy thừa nào sau đây?`,
          options: [
            tex`(x + 8)^3`,
            tex`(x + 2)^3`,
            tex`(x + 4)^3`,
            tex`(x - 2)^3`
          ],
          correctIndex: 1,
          explanation: tex`Ta thấy $8 = 2^3$, kiểm tra hai số hạng giữa: $3 \cdot x^2 \cdot 2 = 6x^2$ và $3 \cdot x \cdot 2^2 = 12x$ khớp hoàn toàn! Vậy $P(x) = (x + 2)^3$.`
        }
      ]
    },

    // =========================================================================
    // 5. pre-id-sum-diff-cubes
    // =========================================================================
    {
      id: 'pre-id-sum-diff-cubes',
      kind: 'prerequisite',
      courseId: 'prereq',
      chapterId: 'prereq-ch2-identities',
      order: 5,
      title: tex`Hằng đẳng thức số 6 & 7: Tổng hai lập phương $a^3 + b^3$ và Hiệu hai lập phương $a^3 - b^3$`,
      shortTitle: tex`Tổng & Hiệu hai lập phương $a^3 \pm b^3$`,
      level: 'trung-binh',
      gradeOrigin: tex`Toán Lớp 8 — Bảy hằng đẳng thức đáng nhớ`,
      formulaLatex: tex`a^3 + b^3 = (a + b)(a^2 - ab + b^2), \qquad a^3 - b^3 = (a - b)(a^2 + ab + b^2)`,
      conditionsLatex: tex`\forall a, b \in \R`,
      plainLanguage: tex`Khác với bậc hai (chỉ tách được hiệu $a^2 - b^2$), ở **bậc ba lẻ** cả **TỔNG $a^3 + b^3$ lẫn HIỆU $a^3 - b^3$** đều phân tích được thành tích của **(Một ngoặc ngắn bậc nhất)** nhân với **(Một ngoặc dài "bình phương thiếu")**! Bí kíp nhớ không bao giờ lộn: **1. Ngoặc ngắn CÙNG DẤU với đề bài** ($a^3 + b^3 \to (a + b)$; $a^3 - b^3 \to (a - b)$). **2. Số hạng giữa của ngoặc dài TRÁI DẤU với ngoặc ngắn**, và chỉ là **$\mp ab$ (KHÔNG CÓ SỐ 2!)** — chính vì thiếu số $2$ nên nó mới được gọi là *"bình phương thiếu"*!`,
      miniExampleLatex: tex`x^3 - 8 = x^3 - 2^3 = (x - 2)(x^2 + 2x + 4), \qquad x^3 + 27 = (x + 3)(x^2 - 3x + 9)`,
      miniExampleNote: tex`Ở $x^3 - 8$: ngoặc ngắn cùng dấu trừ $(x - 2)$, ngoặc dài đổi sang dấu cộng ở giữa và không nhân $2$: $(x^2 + 2x + 4)$.`,
      variants: [
        {
          title: tex`Thần chú ghi nhớ dấu SOAP (Same – Opposite – Always Positive)`,
          latex: tex`a^3 \;\hlA{\pm}\; b^3 = (a \;\hlA{\pm}\; b)\,(a^2 \;\hlM{\mp}\; ab \;\hlR{+}\; b^2)`,
          note: tex`Dấu 1 **Cùng dấu** (Same: $\pm$) $\to$ Dấu 2 **Ngược dấu** (Opposite: $\mp$) $\to$ Dấu 3 **Luôn dương** (Always Positive: $+b^2$).`
        },
        {
          title: tex`Tính luôn dương của "Bình phương thiếu" $a^2 \mp ab + b^2$`,
          latex: tex`a^2 \mp ab + b^2 = \left(a \mp \frac{b}{2}\right)^2 + \frac{3b^2}{4} > 0 \quad (\forall (a, b) \neq (0, 0))`,
          note: tex`Cực kỳ quan trọng: phương trình $x^3 - a^3 = 0 \iff (x - a)(x^2 + ax + a^2) = 0$ chỉ có **DUY NHẤT 1 nghiệm thực $x = a$** vì ngoặc bình phương thiếu luôn vô nghiệm thực ($\Delta = -3a^2 < 0$)!`
        }
      ],
      patternRecognition: [
        tex`Tổng hoặc hiệu của hai lũy thừa bậc $3$ như $x^3 - 1$, $x^3 + 8$, $27x^3 - 64$, $\sin^3 x + \cos^3 x$ cần phân tích thành nhân tử.`,
        tex`Khử dạng vô định $\frac{0}{0}$ có bậc $3$ hoặc trục **căn thức bậc ba** bằng lượng liên hợp: $(\sqrt[3]{A} - \sqrt[3]{B})(\sqrt[3]{A^2} + \sqrt[3]{AB} + \sqrt[3]{B^2}) = A - B$.`,
        tex`Tách mẫu số bậc ba để tính tích phân hàm phân thức hữu tỉ kiểu $\int \frac{dx}{x^3 + 1}$ hoặc $\int \frac{dx}{x^3 - 8}$ (Giải tích 1 Chương 5).`
      ],
      patternKeywords: [
        'tong hai lap phuong', 'hieu hai lap phuong', 'hang dang thuc 6 7',
        'a^3 + b^3', 'a^3 - b^3', 'binh phuong thieu', 'lien hop bac 3'
      ],
      examTips: [
        tex`Thuộc lòng các số lập phương quen thuộc từ $1$ đến $6$ để nhìn phát nhận ra ngay trong phòng thi: **$1^3 = 1$, $2^3 = 8$, $3^3 = 27$, $4^3 = 64$, $5^3 = 125$, $6^3 = 216$**.`,
        tex`Khi gặp tích $(a + b)(a^2 - ab + b^2)$, đừng dại nhân phân phối $6$ lần! Nhận diện ngay ngoặc ngắn nhân bình phương thiếu trái dấu để gộp một phát thành $a^3 + b^3$.`
      ],
      classicMistakes: [
        tex`Quen tay từ hằng đẳng thức bậc 2 nên nhét thêm số **$2$** vào ngoặc dài: viết sai $x^3 - 8 = (x - 2)(x^2 + \mathbf{4x} + 4)$ (số hạng giữa chỉ là $+ab = +2x$, **tuyệt đối không có số $2$**!).`,
        tex`Đặt sai dấu giữa ngoặc ngắn và ngoặc dài: viết $a^3 + b^3 = (a + b)(a^2 \mathbf{+} ab + b^2)$ (nếu cả hai đều dấu $+$ thì nhân ra không triệt tiêu được các hạng tử giữa!).`
      ],
      prerequisiteIds: ['pre-arith-sign-mul', 'pre-alg-distribute-factor', 'pre-id-square-sum'],
      relatedFormulaIds: ['pre-id-cube-sum-diff', 'pre-id-trinomial-power-n', 'pre-rad-conjugate'],
      workedExamples: [
        {
          id: 'ex-sd-cubes-1',
          difficulty: 'trung-binh',
          title: tex`Phân tích tổng & hiệu lập phương rút gọn biểu thức phân thức (khử $0/0$)`,
          problemStatement: tex`Với $x \neq -2$ và $x \neq \frac{1}{2}$, hãy phân tích thành nhân tử và rút gọn biểu thức:`,
          problemLatex: tex`S = \frac{8x^3 - 1}{2x - 1} - \frac{x^3 + 8}{x + 2}`,
          goalSummary: tex`Đổi $8x^3 = (2x)^3, 1 = 1^3$ và $8 = 2^3$, dùng $a^3 - b^3$ cho phân thức đầu và $a^3 + b^3$ cho phân thức sau để khử sạch cả hai mẫu số, rồi phá ngoặc thu gọn.`,
          finalAnswerLatex: tex`S = 3x^2 + 4x - 3`,
          steps: [
            {
              stepIndex: 1,
              title: tex`Đưa các tử thức về đúng dạng $a^3 - b^3$ và $a^3 + b^3$`,
              actionTag: tex`Viết dạng lũy thừa bậc 3`,
              latex: tex`S = \frac{\hlT{(2x)^3 - 1^3}}{2x - 1} - \frac{\hlA{x^3 + 2^3}}{x + 2}`,
              transitionLabel: tex`Đề bài xuất phát -> 8x^3 = (2x)^3 và 8 = 2^3`,
              explanation: tex`Vì $8 = 2^3$ và $1 = 1^3$, ta viết tử thứ nhất $8x^3 - 1 = (2x)^3 - 1^3$ (hiệu hai lập phương với $a = 2x, b = 1$), và tử thứ hai $x^3 + 8 = x^3 + 2^3$ (tổng hai lập phương với $a = x, b = 2$).`,
              narrationText: tex`Bước 1: Đưa các tử số về dạng lập phương chuẩn: 8 x mũ 3 trừ 1 viết thành mở ngoặc 2 x đóng ngoặc mũ 3 trừ 1 mũ 3; còn x mũ 3 cộng 8 viết thành x mũ 3 cộng 2 mũ 3.`,
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-id-sum-diff-cubes',
                  role: 'primary',
                  whyUsed: tex`Nhận diện cơ số bậc ba của từng hạng tử trên hai tử thức.`,
                  mappings: [
                    { symbolLatex: tex`a_1, b_1`, expressionLatex: tex`2x,\; 1`, note: tex`Cho hiệu $(2x)^3 - 1^3$` },
                    { symbolLatex: tex`a_2, b_2`, expressionLatex: tex`x,\; 2`, note: tex`Cho tổng $x^3 + 2^3$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Nhìn dưới mẫu thấy $(2x - 1)$ và $(x + 2)$ chính là "gợi ý vàng" chỉ thẳng ra cơ số bậc 3 trên tử là $2x, 1$ và $x, 2$!`,
                whyThisStep: tex`Thay vì quy đồng hai mẫu số bậc nhất làm tử số lên tới bậc 4 cực khổ, ta phân tích tử để **khử sạch cả hai mẫu số**!`,
                pitfallToAvoid: tex`Nhớ đóng ngoặc $(2x)^3$ để lát nữa bình phương thiếu lấy $(2x)^2 = 4x^2$.`
              }
            },
            {
              stepIndex: 2,
              title: tex`Khai triển hiệu hai lập phương $(2x)^3 - 1^3$ ở phân thức thứ nhất`,
              actionTag: tex`Tách a^3 - b^3`,
              latex: tex`S = \frac{\hlR{(2x - 1)[(2x)^2 + (2x)\cdot 1 + 1^2]}}{2x - 1} - \frac{x^3 + 2^3}{x + 2}`,
              transitionLabel: tex`a^3 - b^3 = (a - b)(a^2 + ab + b^2)`,
              explanation: tex`Với $a = 2x, b = 1$: ngoặc ngắn cùng dấu trừ $(2x - 1)$, ngoặc dài bình phương thiếu mang dấu cộng ở giữa và **không có số 2**: $(2x)^2 + (2x)\cdot 1 + 1^2$.`,
              narrationText: tex`Bước 2: Tách hiệu hai lập phương ở tử thứ nhất thành tích của ngoặc ngắn 2 x trừ 1 nhân với bình phương thiếu: mở ngoặc 2 x đóng ngoặc bình phương, cộng 2 x nhân 1, cộng 1 bình phương.`,
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-id-sum-diff-cubes',
                  role: 'primary',
                  whyUsed: tex`Áp dụng $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$.`,
                  mappings: [
                    { symbolLatex: tex`a - b`, expressionLatex: tex`2x - 1`, note: tex`Cùng dấu trừ với đề` },
                    { symbolLatex: tex`a^2 + ab + b^2`, expressionLatex: tex`(2x)^2 + 2x \cdot 1 + 1^2`, note: tex`Trái dấu ($+$) và không có số $2$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dấu theo quy tắc SOAP: đề dấu $(-)$ $\to$ ngoặc ngắn $(-)$, giữa ngoặc dài $(+)$, cuối $(+)$.`,
                whyThisStep: tex`Tạo ra nhân tử $(2x - 1)$ khớp khít với mẫu số thứ nhất.`,
                pitfallToAvoid: tex`Kiểm tra: số hạng giữa là $+(2x)\cdot 1 = +2x$, tuyệt đối không nhân thêm $2$ thành $+4x$!`
              }
            },
            {
              stepIndex: 3,
              title: tex`Khai triển tổng hai lập phương $x^3 + 2^3$ ở phân thức thứ hai`,
              actionTag: tex`Tách a^3 + b^3`,
              latex: tex`S = \frac{(2x - 1)(4x^2 + 2x + 1)}{2x - 1} - \frac{\hlR{(x + 2)(x^2 - 2x + 2^2)}}{x + 2}`,
              transitionLabel: tex`a^3 + b^3 = (a + b)(a^2 - ab + b^2)`,
              explanation: tex`Thu gọn ngoặc dài đầu thành $4x^2 + 2x + 1$. Đồng thời tách $x^3 + 2^3$: ngoặc ngắn cùng dấu cộng $(x + 2)$, ngoặc dài đổi sang dấu trừ ở giữa: $(x^2 - x \cdot 2 + 2^2)$.`,
              narrationText: tex`Bước 3: Thu gọn ngoặc dài thứ nhất thành 4 x bình phương cộng 2 x cộng 1. Đồng thời tách tổng hai lập phương x mũ 3 cộng 2 mũ 3 ở phân thức thứ hai thành mở ngoặc x cộng 2 đóng ngoặc nhân với mở ngoặc x bình phương trừ 2 x cộng 2 bình phương đóng ngoặc.`,
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'pre-id-sum-diff-cubes',
                  role: 'primary',
                  whyUsed: tex`Áp dụng $a^3 + b^3 = (a + b)(a^2 - ab + b^2)$ với $a = x, b = 2$.`,
                  mappings: [
                    { symbolLatex: tex`a + b`, expressionLatex: tex`x + 2`, note: tex`Cùng dấu cộng với đề` },
                    { symbolLatex: tex`a^2 - ab + b^2`, expressionLatex: tex`x^2 - 2x + 4`, note: tex`Trái dấu ($-$) và không nhân $2$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đề dấu $(+)$ $\to$ ngoặc ngắn $(+)$, giữa ngoặc dài $(-)$, cuối $(+)$.`,
                whyThisStep: tex`Tạo ra nhân tử $(x + 2)$ khớp khít với mẫu số thứ hai.`,
                pitfallToAvoid: tex`Số hạng giữa là $-2x$ (không phải $-4x$!), số hạng cuối là $+2^2 = +4$.`
              }
            },
            {
              stepIndex: 4,
              title: tex`Rút gọn các cặp nhân tử chung ở từng phân thức (BẮT BUỘC giữ ngoặc sau dấu trừ!)`,
              actionTag: tex`Khử cả hai mẫu số`,
              latex: tex`S = \frac{\hlC{(2x - 1)}(4x^2 + 2x + 1)}{\hlC{2x - 1}} - \frac{\hlC{(x + 2)}(x^2 - 2x + 4)}{\hlC{x + 2}} = (4x^2 + 2x + 1) - \hlT{(x^2 - 2x + 4)}`,
              transitionLabel: tex`Rút gọn (2x - 1) và (x + 2)`,
              explanation: tex`Với $x \neq \frac{1}{2}$ và $x \neq -2$, ta gạch bỏ $(2x - 1)$ ở phân thức đầu và $(x + 2)$ ở phân thức sau. Vì trước phân thức thứ hai là **dấu trừ**, phần còn lại bắt buộc bọc trong ngoặc tròn $-(x^2 - 2x + 4)$!`,
              narrationText: tex`Bước 4: Rút gọn cặp 2 x trừ 1 ở phân thức đầu và cặp x cộng 2 ở phân thức sau, cả hai mẫu số đều biến mất. Nhớ đóng ngoặc tròn bọc quanh cụm x bình phương trừ 2 x cộng 4 vì đằng trước nó có dấu trừ.`,
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: tex`Rút gọn nhân tử chung khác $0$ ở mỗi phân thức.`,
                  mappings: [
                    { symbolLatex: tex`k_1`, expressionLatex: tex`2x - 1 \neq 0`, note: tex`Khử mẫu 1` },
                    { symbolLatex: tex`k_2`, expressionLatex: tex`x + 2 \neq 0`, note: tex`Khử mẫu 2` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Sau khi mất mẫu số, dấu trừ đứng trước phân thức giờ trở thành dấu trừ đứng trước cả đa thức!`,
                whyThisStep: tex`Giữ ngoặc tròn để không bị mất điểm oan ở phút 89 vì quên đổi dấu.`,
                pitfallToAvoid: tex`Viết thẳng $- x^2 - 2x + 4$ không ngoặc là sai sạch dấu hai hạng tử sau!`
              }
            },
            {
              stepIndex: 5,
              title: tex`Phá dấu ngoặc tròn đứng sau dấu trừ`,
              actionTag: tex`Phá ngoặc đổi dấu`,
              latex: tex`S = 4x^2 + 2x + 1 \hlR{- x^2 + 2x - 4}`,
              transitionLabel: tex`-(x^2 - 2x + 4) = -x^2 + 2x - 4`,
              explanation: tex`Đổi dấu tất cả các hạng tử trong ngoặc thứ hai: $+x^2 \to -x^2$, $-2x \to +2x$, và $+4 \to -4$.`,
              narrationText: tex`Bước 5: Phá ngoặc sau dấu trừ: dương x bình phương đổi thành trừ x bình phương, trừ 2 x đổi thành cộng 2 x, và cộng 4 đổi thành trừ 4.`,
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: tex`Áp dụng $-(A - B + C) = -A + B - C$.`,
                  mappings: [
                    { symbolLatex: tex`-(x^2 - 2x + 4)`, expressionLatex: tex`-x^2 + 2x - 4`, note: tex`Đổi dấu cả 3 hạng tử` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Ba hạng tử bên trong ngoặc sau dấu trừ.`,
                whyThisStep: tex`Đưa toàn bộ về tổng đại số phẳng để gom theo bậc.`,
                pitfallToAvoid: tex`Chú ý $-(-2x)$ trở thành $+2x$.`
              }
            },
            {
              stepIndex: 6,
              title: tex`Gom nhóm các hạng tử đồng dạng và kết luận`,
              actionTag: tex`Thu gọn & Kết luận`,
              latex: tex`S = \hlT{(4x^2 - x^2)} + \hlA{(2x + 2x)} + (1 - 4) = \hlR{3x^2 + 4x - 3}`,
              transitionLabel: tex`4 - 1 = 3; 2 + 2 = 4; 1 - 4 = -3`,
              explanation: tex`Gom bậc hai: $4x^2 - x^2 = 3x^2$. Gom bậc nhất: $2x + 2x = 4x$. Gom hằng số: $1 - 4 = -3$. Vậy $S = 3x^2 + 4x - 3$.`,
              narrationText: tex`Bước 6: Gom các hạng tử cùng bậc: 4 x bình phương trừ 1 x bình phương còn 3 x bình phương; 2 x cộng 2 x bằng 4 x; 1 trừ 4 bằng âm 3. Kết quả cuối cùng là 3 x bình phương cộng 4 x trừ 3.`,
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: tex`Thu gọn hệ số từng bậc của đa thức.`,
                  mappings: [
                    { symbolLatex: tex`4 - 1,\; 2 + 2,\; 1 - 4`, expressionLatex: tex`3,\; 4,\; -3`, note: tex`Các hệ số kết quả` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đa thức bậc hai chuẩn $ax^2 + bx + c$ đã thu gọn hoàn toàn.`,
                whyThisStep: tex`Thử kiểm tra với $x = 0$: đề bài cho $\frac{-1}{-1} - \frac{8}{2} = 1 - 4 = -3$; đáp án cho $0 + 0 - 3 = -3$, chuẩn xác tuyệt đối!`,
                pitfallToAvoid: tex`Luôn thử $x = 0$ (nếu không vi phạm ĐKXĐ) để kiểm tra đáp án rút gọn đại số trong 3 giây.`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'q-sd-cubes-1',
          question: tex`Phân tích đa thức $27x^3 + 1$ thành nhân tử, kết quả ĐÚNG là:`,
          options: [
            tex`(3x + 1)(9x^2 - 6x + 1)`,
            tex`(3x + 1)(9x^2 - 3x + 1)`,
            tex`(3x + 1)(3x^2 - 3x + 1)`,
            tex`(3x - 1)(9x^2 + 3x + 1)`
          ],
          correctIndex: 1,
          explanation: tex`Viết $27x^3 + 1 = (3x)^3 + 1^3$. Áp dụng $a^3 + b^3 = (a + b)(a^2 - ab + b^2)$ với $a = 3x, b = 1$: ngoặc ngắn là $(3x + 1)$, ngoặc dài là $(3x)^2 - (3x)\cdot 1 + 1^2 = 9x^2 - 3x + 1$ (không có số 2 ở hạng tử giữa!).`
        },
        {
          id: 'q-sd-cubes-2',
          question: tex`Rút gọn tích $(x - 5)(x^2 + 5x + 25)$ ta thu được ngay:`,
          options: [
            tex`(x - 5)^3`,
            tex`x^3 + 125`,
            tex`x^3 - 125`,
            tex`x^3 - 25`
          ],
          correctIndex: 2,
          explanation: tex`Nhận diện $(a - b)(a^2 + ab + b^2) = a^3 - b^3$ với $a = x, b = 5$ (vì $5x = x \cdot 5$ và $25 = 5^2$). Vậy tích bằng $x^3 - 5^3 = x^3 - 125$.`
        }
      ]
    },

    // =========================================================================
    // 6. pre-id-trinomial-power-n
    // =========================================================================
    {
      id: 'pre-id-trinomial-power-n',
      kind: 'prerequisite',
      courseId: 'prereq',
      chapterId: 'prereq-ch2-identities',
      order: 6,
      title: tex`Hằng đẳng thức mở rộng: Bình phương ba số hạng $(a+b+c)^2$ & Hiệu / Tổng lũy thừa bậc $n$`,
      shortTitle: tex`$(a+b+c)^2$ & Hiệu $a^n - b^n$`,
      level: 'nang-cao',
      gradeOrigin: tex`Toán Lớp 8 Nâng cao & Lớp 11 — Hằng đẳng thức mở rộng`,
      formulaLatex: tex`\begin{aligned} (a + b + c)^2 &= a^2 + b^2 + c^2 + 2ab + 2bc + 2ca \\ a^n - b^n &= (a - b)(a^{n-1} + a^{n-2}b + a^{n-3}b^2 + \dots + ab^{n-2} + b^{n-1}) \end{aligned}`,
      conditionsLatex: tex`n \in \N^* \text{ (với } a^n - b^n\text{)}; \quad n \text{ lẻ dương đối với } a^n + b^n`,
      plainLanguage: tex`Hai vũ khí mở rộng cực mạnh cho Giải tích và Đại số tuyến tính: **1. Bình phương của tổng 3 số hạng $(a + b + c)^2$** bằng tổng **3 bình phương** của từng anh cộng với **2 lần mọi cặp đôi bắt tay nhau** ($2ab + 2bc + 2ca$). Nếu anh nào mang dấu trừ thì chỉ cần gộp dấu trừ đó vào chính nó (ví dụ thay $c$ bằng $-c$)! **2. Hiệu hai lũy thừa cùng bậc bất kỳ $a^n - b^n$** LUÔN LUÔN rút được ngoặc ngắn $(a - b)$ ra ngoài; ngoặc dài bên trong toàn dấu cộng với mũ của $a$ giảm từ $n-1$ về $0$ còn mũ của $b$ tăng từ $0$ lên $n-1$ (tổng cộng đúng $n$ số hạng, không có hệ số phụ nào cả!).`,
      miniExampleLatex: tex`(x + y - 1)^2 = x^2 + y^2 + 1 + 2xy - 2x - 2y, \qquad x^4 - 1 = (x - 1)(x^3 + x^2 + x + 1)`,
      miniExampleNote: tex`Ở $x^4 - 1$: $n = 4$ nên ngoặc dài có đúng $4$ số hạng $x^3 + x^2 \cdot 1 + x \cdot 1^2 + 1^3$ toàn dấu cộng!`,
      variants: [
        {
          title: tex`Hệ quả tổng cấp số nhân hữu hạn khi chọn $b = 1$`,
          latex: tex`x^n - 1 = (x - 1)(x^{n-1} + x^{n-2} + \dots + x + 1) \implies 1 + x + x^2 + \dots + x^{n-1} = \frac{x^n - 1}{x - 1} \;(x \neq 1)`,
          note: tex`Cầu nối trực tiếp sang công thức tổng cấp số nhân và chuỗi hình học hội tụ $\sum_{k=0}^\infty x^k = \frac{1}{1 - x}$ (khi $|x| < 1$)!`
        },
        {
          title: tex`Tổng hai lũy thừa bậc LẺ $a^n + b^n$ ($n = 2k + 1$ lẻ, vd $n = 3, 5, 7\dots$)`,
          latex: tex`a^{2k+1} + b^{2k+1} = (a + b)(a^{2k} - a^{2k-1}b + a^{2k-2}b^2 - \dots - ab^{2k-1} + b^{2k})`,
          note: tex`Chỉ đúng cho số mũ **LẺ** (thay $b$ bởi $-b$ vào công thức $a^n - b^n$): ngoặc ngắn là $(a + b)$, ngoặc dài **đan dấu $+, -, +, -\dots +$**!`
        }
      ],
      patternRecognition: [
        tex`Bình phương của một biểu thức có 3 hạng tử $(u + v + w)^2$ (rất hay gặp khi tính chuẩn Euclid $\|\vec{x}\|^2$, khoảng cách không gian $Oxyz$ hoặc bình phương tam thức bậc hai $(x^2 + px + q)^2$).`,
        tex`Tính giới hạn dạng $\frac{0}{0}$ bậc cao $\lim_{x \to a} \frac{x^n - a^n}{x - a} = n a^{n-1}$ hoặc chứng minh đạo hàm $(x^n)' = n x^{n-1}$ bằng định nghĩa.`,
        tex`Rút gọn tổng lũy thừa liên tiếp $1 + q + q^2 + \dots + q^{n-1} = \frac{q^n - 1}{q - 1}$.`
      ],
      patternKeywords: [
        'binh phuong ba so hang', '(a+b+c)^2', 'hieu hai luy thua bac n',
        'a^n - b^n', 'x^n - 1', 'tong bac le a^n + b^n'
      ],
      examTips: [
        tex`Khi khai triển $(A - B - C)^2$ có dấu trừ, đừng cố học thuộc thêm công thức dấu mới! Hãy coi nó là $[A + (-B) + (-C)]^2$: **3 bình phương đầu tiên LUÔN DƯƠNG** ($A^2 + B^2 + C^2$), còn ở 3 cặp tích đôi $2xy$: **hai anh cùng dấu nhân nhau ra $(+)$, hai anh trái dấu nhân nhau ra $(-)$**!`,
        tex`Khi tính $\lim_{x \to 1} \frac{x^n - 1}{x - 1}$: tách $x^n - 1 = (x - 1)(x^{n-1} + x^{n-2} + \dots + 1)$, rút gọn $(x - 1)$, rồi thay $x = 1$ vào ngoặc dài có đúng **$n$ con số $1$ cộng lại bằng $n$**!`
      ],
      classicMistakes: [
        tex`Nhầm tưởng $a^n + b^n$ với $n$ CHẴN (như $a^4 + b^4, x^2 + 1$) cũng tách được $(a + b)(\dots)$: **SAI!** Với $n$ chẵn, thay $a = -b$ vào $a^n + b^n$ ra $2b^n \neq 0$ nên nó không bao giờ chia hết cho $(a + b)$!`,
        tex`Đếm thiếu số hạng trong ngoặc dài của $x^n - 1$: ví dụ viết $x^5 - 1 = (x - 1)(x^4 + x^3 + x^2 + 1)$ (bỏ sót mất $+x$ bậc 1! Nhớ bậc $n = 5$ thì ngoặc dài phải có đủ $5$ hạng tử từ mũ $4$ xuống mũ $0$).`
      ],
      prerequisiteIds: ['pre-arith-sign-mul', 'pre-id-square-sum', 'pre-id-diff-squares', 'pre-id-sum-diff-cubes'],
      relatedFormulaIds: ['pre-id-newton-binomial', 'pre-seq-arithmetic-geometric'],
      workedExamples: [
        {
          id: 'ex-trinom-pn-1',
          difficulty: 'trung-binh',
          title: tex`Khai triển bình phương ba số hạng có dấu âm $(2x - y - 3)^2$`,
          problemStatement: tex`Khai triển và thu gọn biểu thức bình phương của tam thức sau:`,
          problemLatex: tex`T = (2x - y - 3)^2`,
          goalSummary: tex`Gộp dấu trừ vào từng hạng tử bằng cách viết $[2x + (-y) + (-3)]^2$, áp dụng công thức $(a + b + c)^2$ cho 3 bình phương và 3 cặp tích đôi, xét dấu từng cặp nhân rõ ràng.`,
          finalAnswerLatex: tex`T = 4x^2 + y^2 + 9 - 4xy - 12x + 6y`,
          steps: [
            {
              stepIndex: 1,
              title: tex`Viết lại hiệu thành tổng đại số $[a + b + c]^2$ bằng cách gộp dấu âm vào hạng tử`,
              actionTag: tex`Chuẩn hóa dạng tổng`,
              latex: tex`T = [\hlT{2x} + \hlA{(-y)} + \hlM{(-3)}]^2`,
              transitionLabel: tex`Đề bài xuất phát -> Đưa về (a + b + c)^2`,
              explanation: tex`Để dùng duy nhất một công thức $(a + b + c)^2$ mà không bao giờ sợ nhầm dấu, ta viết $2x - y - 3$ thành tổng của ba hạng tử: $a = 2x$, $b = -y$, và $c = -3$.`,
              narrationText: tex`Bước 1: Ta viết biểu thức trong ngoặc thành tổng của ba thành phần mang theo dấu của chúng: a bằng 2 x, b bằng âm y, và c bằng âm 3.`,
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-id-trinomial-power-n',
                  role: 'primary',
                  whyUsed: tex`Đưa mọi biến thể dấu về công thức gốc $(a + b + c)^2$.`,
                  mappings: [
                    { symbolLatex: tex`a`, expressionLatex: tex`2x`, note: tex`Mang dấu dương $(+)$` },
                    { symbolLatex: tex`b`, expressionLatex: tex`-y`, note: tex`Mang dấu âm $(-)$` },
                    { symbolLatex: tex`c`, expressionLatex: tex`-3`, note: tex`Mang dấu âm $(-)$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Ba hạng tử nằm trong một ngoặc bình phương có lẫn cả dấu cộng và dấu trừ.`,
                whyThisStep: tex`Gắn chặt dấu trừ vào $-y$ và $-3$ giúp ta chỉ cần dùng quy tắc nhân dấu cơ bản cho 3 cặp đôi.`,
                pitfallToAvoid: tex`Đừng bỏ quên dấu trừ của $-3$.`
              }
            },
            {
              stepIndex: 2,
              title: tex`Viết cụm 3 bình phương đầu tiên: $a^2 + b^2 + c^2$`,
              actionTag: tex`Lắp 3 bình phương`,
              latex: tex`T = \hlR{(2x)^2 + (-y)^2 + (-3)^2} + 2ab + 2bc + 2ca`,
              transitionLabel: tex`Phần tổng các bình phương a^2 + b^2 + c^2`,
              explanation: tex`Phần thứ nhất của công thức gồm bình phương của từng hạng tử: $(2x)^2 + (-y)^2 + (-3)^2$.`,
              narrationText: tex`Bước 2: Lắp phần thứ nhất gồm tổng ba bình phương của từng hạng tử: mở ngoặc 2 x đóng ngoặc bình phương, cộng âm y tất cả bình phương, cộng âm 3 tất cả bình phương.`,
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'pre-id-trinomial-power-n',
                  role: 'primary',
                  whyUsed: tex`Ba hạng tử bình phương $a^2 + b^2 + c^2$ trong $(a+b+c)^2$.`,
                  mappings: [
                    { symbolLatex: tex`a^2 + b^2 + c^2`, expressionLatex: tex`(2x)^2 + (-y)^2 + (-3)^2`, note: tex`Đều có mũ $2$ chẵn` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mọi bình phương thực đều mang dấu cộng!`,
                whyThisStep: tex`Tách 6 hạng tử thành 2 nửa (3 bình phương + 3 cặp đôi) giúp viết không bao giờ sót hạng tử nào.`,
                pitfallToAvoid: tex`Dù là $-y$ hay $-3$, khi bình phương lên lát nữa đều ra $+y^2$ và $+9$ (tuyệt đối không có $-y^2$ hay $-9$!).`
              }
            },
            {
              stepIndex: 3,
              title: tex`Viết tiếp cụm 3 cặp tích đôi nhân hai: $2ab + 2bc + 2ca$`,
              actionTag: tex`Lắp 3 cặp tích đôi`,
              latex: tex`T = (2x)^2 + (-y)^2 + (-3)^2 + \hlR{2(2x)(-y)} + \hlR{2(-y)(-3)} + \hlR{2(-3)(2x)}`,
              transitionLabel: tex`Cộng 2 lần từng cặp (a,b), (b,c), (c,a)`,
              explanation: tex`Cho 3 anh $2x, (-y), (-3)$ bắt tay đôi một theo vòng tròn và nhân với $2$: cặp 1 là $2(2x)(-y)$, cặp 2 là $2(-y)(-3)$, cặp 3 là $2(-3)(2x)$.`,
              narrationText: tex`Bước 3: Lắp tiếp 3 cặp tích đôi nhân 2 theo vòng tròn: cộng 2 nhân 2 x nhân âm y, cộng 2 nhân âm y nhân âm 3, cộng 2 nhân âm 3 nhân 2 x.`,
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-id-trinomial-power-n',
                  role: 'primary',
                  whyUsed: tex`Đầy đủ 6 hạng tử của $(a + b + c)^2 = a^2 + b^2 + c^2 + 2ab + 2bc + 2ca$.`,
                  mappings: [
                    { symbolLatex: tex`2ab`, expressionLatex: tex`2(2x)(-y)`, note: tex`Cặp thứ nhất` },
                    { symbolLatex: tex`2bc`, expressionLatex: tex`2(-y)(-3)`, note: tex`Cặp thứ hai` },
                    { symbolLatex: tex`2ca`, expressionLatex: tex`2(-3)(2x)`, note: tex`Cặp thứ ba` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`3 người thì có đúng $3$ cái bắt tay: $(1-2)$, $(2-3)$, $(3-1)$.`,
                whyThisStep: tex`Đi theo vòng tròn $a \to b \to c \to a$ đảm bảo đủ 3 cặp không trùng, không sót.`,
                pitfallToAvoid: tex`Đừng quên nhân hệ số **$2$** đứng đầu mỗi cặp tích đôi!`
              }
            },
            {
              stepIndex: 4,
              title: tex`Tính 3 hạng tử bình phương đầu tiên`,
              actionTag: tex`Thu gọn 3 bình phương`,
              latex: tex`T = \hlR{4x^2 + y^2 + 9} + \hlT{2(2x)(-y) + 2(-y)(-3) + 2(-3)(2x)}`,
              transitionLabel: tex`(2x)^2 = 4x^2, (-y)^2 = +y^2, (-3)^2 = +9`,
              explanation: tex`Tính từng bình phương: $(2x)^2 = 4x^2$; $(-y)^2 = +y^2$ (mũ chẵn mất dấu trừ); $(-3)^2 = +9$.`,
              narrationText: tex`Bước 4: Thu gọn ba bình phương đầu tiên: 2 x tất cả bình phương bằng 4 x bình phương; âm y tất cả bình phương bằng cộng y bình phương; âm 3 tất cả bình phương bằng cộng 9.`,
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-mul',
                  role: 'prerequisite',
                  whyUsed: tex`Áp dụng $(-u)^2 = +u^2$.`,
                  mappings: [
                    { symbolLatex: tex`(-y)^2,\; (-3)^2`, expressionLatex: tex`+y^2,\; +9`, note: tex`Luôn mang dấu dương` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`3 hạng tử bình phương đầu luôn dương 100%.`,
                whyThisStep: tex`Giải quyết xong nửa đầu của biểu thức.`,
                pitfallToAvoid: tex`Nhớ $(2x)^2 = 4x^2$ chứ không phải $2x^2$.`
              }
            },
            {
              stepIndex: 5,
              title: tex`Xét dấu và nhân hệ số cho 3 cặp tích đôi (cùng dấu ra $+$, trái dấu ra $-$)`,
              actionTag: tex`Nhân dấu 3 cặp đôi`,
              latex: tex`T = 4x^2 + y^2 + 9 \hlR{- 4xy} \hlR{+ 6y} \hlR{- 12x}`,
              transitionLabel: tex`(+)(-) = (-), (-)(-) = (+), (-)(+) = (-)`,
              explanation: tex`Cặp 1: $2(2x)(-y) = -4xy$ (dương nhân âm ra âm). Cặp 2: $2(-y)(-3) = +6y$ (**âm nhân âm ra dương!**). Cặp 3: $2(-3)(2x) = -12x$ (âm nhân dương ra âm).`,
              narrationText: tex`Bước 5: Nhân dấu và hệ số cho 3 cặp tích đôi: cặp 1 dương nhân âm ra trừ 4 x y; cặp 2 âm y nhân âm 3 cùng dấu âm nên ra cộng 6 y; cặp 3 âm 3 nhân dương 2 x ra trừ 12 x.`,
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-mul',
                  role: 'prerequisite',
                  whyUsed: tex`Quy tắc nhân dấu cho từng cặp: trái dấu ra $(-)$, cùng dấu âm $(-y)(-3)$ ra $(+)$.`,
                  mappings: [
                    { symbolLatex: tex`2(2x)(-y)`, expressionLatex: tex`-4xy`, note: tex`Trái dấu $\to$ âm` },
                    { symbolLatex: tex`2(-y)(-3)`, expressionLatex: tex`+6y`, note: tex`Cùng dấu âm $\to$ dương` },
                    { symbolLatex: tex`2(-3)(2x)`, expressionLatex: tex`-12x`, note: tex`Trái dấu $\to$ âm` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cặp $(-y)$ và $(-3)$ cùng mang dấu trừ nên tích của chúng mang dấu CỘNG $(+6y)$!`,
                whyThisStep: tex`Hoàn tất khai triển đủ 6 đơn thức không đồng dạng.`,
                pitfallToAvoid: tex`Rất nhiều bạn nhìn đề thấy hai dấu trừ liền viết cả 3 cặp đôi đều mang dấu trừ (sai ở $+6y$!).`
              }
            },
            {
              stepIndex: 6,
              title: tex`Sắp xếp lại thứ tự các hạng tử đẹp mắt và kiểm tra nghiệm số`,
              actionTag: tex`Sắp xếp & Kết luận`,
              latex: tex`T = \hlR{4x^2 + y^2 + 9 - 4xy - 12x + 6y}`,
              transitionLabel: tex`Sắp xếp chuẩn bậc 2 -> bậc 1 -> hằng số`,
              explanation: tex`6 hạng tử đôi một khác phần biến nên không rút gọn thêm được nữa. Thử nhanh $x = 1, y = 1$: đề bài $(2 - 1 - 3)^2 = (-2)^2 = 4$; đáp án $4 + 1 + 9 - 4 - 12 + 6 = 4$ — chính xác 100%!`,
              narrationText: tex`Bước 6: Sắp xếp lại các số hạng ta được kết quả hoàn chỉnh: 4 x bình phương cộng y bình phương cộng 9 trừ 4 x y trừ 12 x cộng 6 y.`,
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'pre-id-trinomial-power-n',
                  role: 'primary',
                  whyUsed: tex`Đa thức khai triển chuẩn của bình phương 3 số hạng.`,
                  mappings: [
                    { symbolLatex: tex`(2x - y - 3)^2`, expressionLatex: tex`4x^2 + y^2 + 9 - 4xy - 12x + 6y`, note: tex`Kiểm chứng tại $(1,1)$ bằng $4$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đầy đủ 6 hạng tử độc lập ($x^2, y^2, \text{số}, xy, x, y$).`,
                whyThisStep: tex`Thay thử $x = 1, y = 1$ kiểm tra tổng hệ số là thói quen vàng của sinh viên giỏi Toán!`,
                pitfallToAvoid: tex`Khi đổi vị trí $-12x$ và $+6y$, nhớ mang theo đúng dấu của từng anh.`
              }
            }
          ]
        },
        {
          id: 'ex-trinom-pn-2',
          difficulty: 'trung-binh',
          title: tex`Phân tích $x^5 - 1$ khử mẫu $(x - 1)$ để tính giá trị giới hạn tại $x = 1$`,
          problemStatement: tex`Với $x \neq 1$, hãy rút gọn phân thức $G(x) = \dfrac{x^5 - 1}{x - 1}$ và tính giá trị của biểu thức rút gọn tại $x = 1$:`,
          problemLatex: tex`G(x) = \frac{x^5 - 1}{x - 1} \quad (x \neq 1)`,
          goalSummary: tex`Dùng hằng đẳng thức hiệu bậc $n = 5$ tách $x^5 - 1^5$ thành $(x - 1)$ nhân tổng 5 lũy thừa giảm dần, rút gọn $(x - 1)$ rồi thay $x = 1$ vào đa thức thương.`,
          finalAnswerLatex: tex`G(x) = x^4 + x^3 + x^2 + x + 1 \implies \lim_{x \to 1} G(x) = 5`,
          steps: [
            {
              stepIndex: 1,
              title: tex`Viết số $1$ thành $1^5$ để lộ dạng hiệu hai lũy thừa bậc $n = 5$`,
              actionTag: tex`Định dạng a^5 - b^5`,
              latex: tex`G(x) = \frac{\hlT{x^5 - 1^5}}{x - 1}`,
              transitionLabel: tex`Đề bài xuất phát -> Viết 1 = 1^5`,
              explanation: tex`Số $1$ có tính chất tuyệt vời là $1^n = 1$ với mọi $n$. Viết $1 = 1^5$ giúp tử thức khớp hoàn toàn với $a^n - b^n$ tại $n = 5, a = x, b = 1$.`,
              narrationText: tex`Bước 1: Vì 1 mũ 5 vẫn bằng 1, ta viết tử số thành x mũ 5 trừ 1 mũ 5 để khớp với hằng đẳng thức hiệu hai lũy thừa bậc 5.`,
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-id-trinomial-power-n',
                  role: 'primary',
                  whyUsed: tex`Nhận diện dạng $a^n - b^n$ với $n = 5, a = x, b = 1$.`,
                  mappings: [
                    { symbolLatex: tex`a,\; b,\; n`, expressionLatex: tex`x,\; 1,\; 5`, note: tex`Bậc $n = 5$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Nếu thay trực tiếp $x = 1$ vào đề bài sẽ gặp $\frac{1^5 - 1}{1 - 1} = \frac{0}{0}$ (vô định!).`,
                whyThisStep: tex`Tử bằng $0$ tại $x = 1$ báo hiệu chắc chắn tử số rút được nhân tử $(x - 1)$.`,
                pitfallToAvoid: tex`Bậc $5$ lẻ không tách được bằng hiệu hai bình phương bậc chẵn, nên công thức $a^n - b^n$ là con đường trực tiếp duy nhất.`
              }
            },
            {
              stepIndex: 2,
              title: tex`Khai triển $x^5 - 1^5$ theo công thức hiệu bậc $5$`,
              actionTag: tex`Khai triển a^5 - b^5`,
              latex: tex`G(x) = \frac{\hlR{(x - 1)(x^4 \cdot 1^0 + x^3 \cdot 1^1 + x^2 \cdot 1^2 + x^1 \cdot 1^3 + 1^4)}}{x - 1}`,
              transitionLabel: tex`Mũ của x giảm từ 4 về 0, toàn dấu cộng`,
              explanation: tex`Ngoặc ngắn là $(x - 1)$. Ngoặc dài gồm đúng $5$ hạng tử toàn dấu cộng, với mũ của $x$ hạ dần đều đặn: $4 \to 3 \to 2 \to 1 \to 0$.`,
              narrationText: tex`Bước 2: Áp dụng công thức hiệu hai lũy thừa bậc 5: tử số tách thành ngoặc ngắn x trừ 1 nhân với ngoặc dài gồm 5 hạng tử toàn dấu cộng có bậc của x giảm dần từ mũ 4 xuống mũ 0.`,
              durationMs: 4700,
              formulaRefs: [
                {
                  formulaId: 'pre-id-trinomial-power-n',
                  role: 'primary',
                  whyUsed: tex`Áp dụng $a^5 - b^5 = (a - b)(a^4 + a^3b + a^2b^2 + ab^3 + b^4)$.`,
                  mappings: [
                    { symbolLatex: tex`a - b`, expressionLatex: tex`x - 1`, note: tex`Ngoặc ngắn` },
                    { symbolLatex: tex`\sum_{k=0}^4 a^{4-k}b^k`, expressionLatex: tex`x^4 + x^3 + x^2 + x + 1`, note: tex`Đủ 5 số hạng` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Ngoặc dài của $a^n - b^n$ **không có bất kỳ hệ số $2, 3, 4$ nào** và **100% mang dấu cộng**!`,
                whyThisStep: tex`Làm xuất hiện nhân tử $(x - 1)$ để khử mẫu số.`,
                pitfallToAvoid: tex`Đừng nhầm với Nhị thức Newton $(x + 1)^4$ có hệ số $1-4-6-4-1$! Ở đây hệ số đều bằng $1$ hết!`
              }
            },
            {
              stepIndex: 3,
              title: tex`Làm gọn các lũy thừa của $1$ trong ngoặc dài`,
              actionTag: tex`Thu gọn lũy thừa của 1`,
              latex: tex`G(x) = \frac{(x - 1)(\hlR{x^4 + x^3 + x^2 + x + 1})}{x - 1}`,
              transitionLabel: tex`Vì 1^k = 1 với mọi k`,
              explanation: tex`Vì mọi lũy thừa của $1$ đều bằng $1$, ngoặc dài viết gọn lại cực đẹp là $x^4 + x^3 + x^2 + x + 1$ (đếm kiểm tra: đủ $5$ hạng tử).`,
              narrationText: tex`Bước 3: Thu gọn các thừa số lũy thừa của 1, ngoặc dài trở thành x mũ 4 cộng x mũ 3 cộng x bình phương cộng x cộng 1.`,
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-id-trinomial-power-n',
                  role: 'primary',
                  whyUsed: tex`Sử dụng hệ quả $x^n - 1 = (x - 1)(x^{n-1} + \dots + x + 1)$.`,
                  mappings: [
                    { symbolLatex: tex`1^k`, expressionLatex: tex`1`, note: tex`Đơn giản hóa tích` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dãy tổng cấp số nhân $1 + x + x^2 + x^3 + x^4$.`,
                whyThisStep: tex`Đếm số hạng trong ngoặc dài: mũ $4, 3, 2, 1, 0 \to$ đúng $5$ số hạng khớp với bậc $5$.`,
                pitfallToAvoid: tex`Đừng quên số $+1$ cuối cùng (ứng với $x^0 = 1$).`
              }
            },
            {
              stepIndex: 4,
              title: tex`Triệt tiêu nhân tử chung $(x - 1)$ ở tử và mẫu`,
              actionTag: tex`Khử dạng vô định 0/0`,
              latex: tex`G(x) = \frac{\hlC{(x - 1)}(x^4 + x^3 + x^2 + x + 1)}{\hlC{x - 1}} = \hlR{x^4 + x^3 + x^2 + x + 1}`,
              transitionLabel: tex`Rút gọn (x - 1) != 0`,
              explanation: tex`Với $x \neq 1 \implies x - 1 \neq 0$, ta gạch bỏ nhân tử $(x - 1)$ ở cả tử và mẫu, thu được đa thức $G(x) = x^4 + x^3 + x^2 + x + 1$.`,
              narrationText: tex`Bước 4: Vì x khác 1 nên x trừ 1 khác 0, ta rút gọn nhân tử chung x trừ 1 ở tử và mẫu, còn lại đa thức x mũ 4 cộng x mũ 3 cộng x bình phương cộng x cộng 1.`,
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: tex`Rút gọn nhân tử chung khác $0$ của tử và mẫu.`,
                  mappings: [
                    { symbolLatex: tex`k`, expressionLatex: tex`x - 1 \neq 0`, note: tex`Thủ phạm gây mẫu bằng 0 đã bị khử` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Biểu thức đã hết sạch mẫu số, không còn sợ bị chia cho $0$ tại $x = 1$ nữa!`,
                whyThisStep: tex`Đây chính là bản chất của mọi bài "khử dạng vô định $\frac{0}{0}$" trong Giải tích 1.`,
                pitfallToAvoid: tex`Biểu thức đa thức này bằng phân thức ban đầu trên miền $x \neq 1$.`
              }
            },
            {
              stepIndex: 5,
              title: tex`Thay $x = 1$ vào biểu thức đa thức vừa rút gọn`,
              actionTag: tex`Thay cận x = 1`,
              latex: tex`\lim_{x \to 1} G(x) = \hlT{1^4 + 1^3 + 1^2 + 1 + 1}`,
              transitionLabel: tex`Thế x = 1 vào đa thức rút gọn`,
              explanation: tex`Khi $x \to 1$, biểu thức đa thức liên tục nên ta thay trực tiếp $x = 1$ vào từng hạng tử: $1^4 + 1^3 + 1^2 + 1 + 1$.`,
              narrationText: tex`Bước 5: Thay x bằng 1 vào đa thức vừa rút gọn, ta được tổng 1 mũ 4 cộng 1 mũ 3 cộng 1 bình phương cộng 1 cộng 1.`,
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-order-ops',
                  role: 'prerequisite',
                  whyUsed: tex`Tính lũy thừa $1^k = 1$ trước khi cộng.`,
                  mappings: [
                    { symbolLatex: tex`x`, expressionLatex: tex`1`, note: tex`Điểm lấy giới hạn` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Có đúng $5$ hạng tử đều nhận giá trị bằng $1$.`,
                whyThisStep: tex`Thấy rõ tại sao $\lim_{x \to 1} \frac{x^n - 1}{x - 1}$ luôn bằng đúng số mũ $n$!`,
                pitfallToAvoid: tex`Nếu ở Bước 3 bạn đếm thiếu mất số $+1$ ở cuối thì bước này sẽ cộng ra $4$ (sai đáp số!).`
              }
            },
            {
              stepIndex: 6,
              title: tex`Cộng 5 số $1$ và kết luận`,
              actionTag: tex`Kết luận`,
              latex: tex`\lim_{x \to 1} \frac{x^5 - 1}{x - 1} = \hlA{1 + 1 + 1 + 1 + 1} = \hlR{5}`,
              transitionLabel: tex`Tổng 5 con số 1 bằng 5`,
              explanation: tex`Năm con số $1$ cộng lại bằng $5$. Hoàn toàn khớp với đạo hàm của $f(x) = x^5$ tại $x = 1$ là $f'(1) = 5 \cdot 1^4 = 5$!`,
              narrationText: tex`Bước 6: Cộng 5 số 1 lại với nhau, ta thu được kết quả giới hạn cuối cùng bằng 5.`,
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-id-trinomial-power-n',
                  role: 'primary',
                  whyUsed: tex`Tổng của $n = 5$ số hạng bằng $1$ cho kết quả bằng $5$.`,
                  mappings: [
                    { symbolLatex: tex`n`, expressionLatex: tex`5`, note: tex`Số lượng số hạng trong ngoặc dài` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Kết quả bằng đúng số mũ $n = 5$.`,
                whyThisStep: tex`Hiểu tận gốc rễ vì sao đạo hàm $(x^n)' = n x^{n-1}$ lại rớt số mũ $n$ xuống phía trước!`,
                pitfallToAvoid: tex`$1^4 = 1$ chứ không phải $4$ nhé!`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'q-trinom-pn-1',
          question: tex`Trong khai triển $(x - 2y + 3)^2$, hệ số của ba hạng tử tích đôi $xy, y, x$ lần lượt là:`,
          options: [
            tex`-4xy,\; -12y,\; +6x`,
            tex`-2xy,\; -6y,\; +3x`,
            tex`-4xy,\; +12y,\; +6x`,
            tex`+4xy,\; -12y,\; -6x`
          ],
          correctIndex: 0,
          explanation: tex`Viết $[x + (-2y) + 3]^2$. Ba cặp tích đôi nhân $2$ là: $2(x)(-2y) = -4xy$; $2(-2y)(3) = -12y$; và $2(3)(x) = +6x$.`
        },
        {
          id: 'q-trinom-pn-2',
          question: tex`Khẳng định phân tích nhân tử nào dưới đây là ĐÚNG trên tập số thực $\R$?`,
          options: [
            tex`x^4 + 1 = (x + 1)(x^3 - x^2 + x - 1)`,
            tex`x^5 + 1 = (x + 1)(x^4 - x^3 + x^2 - x + 1)`,
            tex`x^5 + 1 = (x + 1)(x^4 + x^3 + x^2 + x + 1)`,
            tex`x^4 - 1 = (x - 1)(x^3 - x^2 + x - 1)`
          ],
          correctIndex: 1,
          explanation: tex`Tổng hai lũy thừa chỉ tách được dạng $(a + b)(\dots)$ khi số mũ **LẺ** ($n = 5$), và ngoặc dài phải **đan dấu** $+, -, +, -, +$: $x^5 + 1 = (x + 1)(x^4 - x^3 + x^2 - x + 1)$. (Nếu nhân $(x+1)(x^3 - x^2 + x - 1)$ sẽ ra $x^4 - 1$ chứ không phải $x^4 + 1$!).`
        }
      ]
    },

    // =========================================================================
    // 7. pre-id-newton-binomial
    // =========================================================================
    {
      id: 'pre-id-newton-binomial',
      kind: 'prerequisite',
      courseId: 'prereq',
      chapterId: 'prereq-ch2-identities',
      order: 7,
      title: tex`Nhị thức Newton $(a + b)^n$, Tổ hợp $C_n^k$ & Tam giác Pascal`,
      shortTitle: tex`Nhị thức Newton $(a + b)^n$`,
      level: 'nang-cao',
      gradeOrigin: tex`Toán Lớp 10 / Lớp 11 — Tổ hợp & Nhị thức Newton`,
      formulaLatex: tex`(a + b)^n = \sum_{k=0}^{n} C_n^k \, a^{n-k} b^k, \qquad C_n^k = \binom{n}{k} = \frac{n!}{k!(n - k)!}, \qquad T_{k+1} = C_n^k \, a^{n-k} b^k`,
      conditionsLatex: tex`n \in \N,\; k \in \N,\; 0 \le k \le n \quad (\text{quy ước } 0! = 1)`,
      plainLanguage: tex`**Nhị thức Newton** là "ông tổ" tổng quát hóa $(a + b)^2$ và $(a + b)^3$ lên **mọi số mũ nguyên dương $n$ bất kỳ**! Khai triển của $(a + b)^n$ có đúng **$n + 1$ số hạng** (chạy từ $k = 0$ đến $k = n$): ở mỗi bước, mũ của $a$ giảm đi $1$ đơn vị ($a^{n-k}$), mũ của $b$ tăng lên $1$ đơn vị ($b^k$) sao cho **tổng hai số mũ luôn bằng $n$**, còn hệ số đứng trước là số tổ hợp $C_n^k$ có thể đọc ngay từ **Tam giác Pascal** (mỗi số ở hàng dưới bằng tổng 2 số đứng ngay trên vai nó: bậc 4 là $1 - 4 - 6 - 4 - 1$, bậc 5 là $1 - 5 - 10 - 10 - 5 - 1$)!`,
      miniExampleLatex: tex`(x + 1)^4 = C_4^0 x^4 + C_4^1 x^3 + C_4^2 x^2 + C_4^3 x + C_4^4 = x^4 + 4x^3 + 6x^2 + 4x + 1`,
      miniExampleNote: tex`Dòng bậc $4$ của tam giác Pascal cho ngay bộ 5 hệ số đối xứng: $1 - 4 - 6 - 4 - 1$.`,
      variants: [
        {
          title: tex`Giai thừa $n!$ và tính chất đối xứng / biên của tổ hợp $C_n^k$`,
          latex: tex`n! = 1 \cdot 2 \cdots n, \quad 0! = 1, \quad C_n^0 = C_n^n = 1, \quad C_n^1 = C_n^{n-1} = n, \quad C_n^k = C_n^{n-k}`,
          note: tex`Tính nhanh $C_n^2 = \frac{n(n-1)}{2}$ và $C_n^3 = \frac{n(n-1)(n-2)}{6}$ không cần bấm máy!`
        },
        {
          title: tex`Nhị thức hiệu $(a - b)^n$ (đan dấu bằng $(-1)^k$)`,
          latex: tex`(a - b)^n = [a + (-b)]^n = \sum_{k=0}^{n} (-1)^k C_n^k \, a^{n-k} b^k`,
          note: tex`Cứ $k$ chẵn thì mang dấu cộng $(+)$, $k$ lẻ thì mang dấu trừ $(-)$.`
        },
        {
          title: tex`Tam giác Pascal cho bậc $n = 0 \to 5$ & Tổng các hệ số nhị thức`,
          latex: tex`n=4:\; (1, 4, 6, 4, 1); \quad n=5:\; (1, 5, 10, 10, 5, 1); \qquad \sum_{k=0}^n C_n^k = 2^n`,
          note: tex`Thay $a = b = 1$ vào $(1 + 1)^n$ được ngay tổng mọi $C_n^k$ bằng $2^n$!`
        }
      ],
      patternRecognition: [
        tex`Cần khai triển lũy thừa bậc $4, 5\dots$ như $(A + B)^4$, hoặc tính lũy thừa bậc $n$ của ma trận tách được dạng $(I + N)^n = \sum_{k=0}^n C_n^k N^k$ với $N$ lũy linh ($N^2 = 0$ hoặc $N^3 = 0$) trong **Toán cao cấp 1 Chương 2 & Chương 7**!`,
        tex`Công thức đạo hàm cấp cao **Leibniz** $(u \cdot v)^{(n)} = \sum_{k=0}^n C_n^k u^{(n-k)} v^{(k)}$ trong **Giải tích 1 Chương 3** có cấu trúc giống hệt 100% Nhị thức Newton!`,
        tex`Bài toán yêu cầu tìm hệ số của $x^m$ hoặc tìm số hạng không chứa $x$ trong khai triển $\left(ax^p + \frac{b}{x^q}\right)^n$ mà không cần khai triển hết cả dãy.`
      ],
      patternKeywords: [
        'nhi thuc newton', 'tam giac pascal', 'to hop C_n^k', 'giai thua n!',
        '(a+b)^n', '1 4 6 4 1', 'so hang tong quat', 'cong thuc leibniz'
      ],
      examTips: [
        tex`Thuộc lòng 2 dòng Tam giác Pascal bậc 4 (**$1 - 4 - 6 - 4 - 1$**) và bậc 5 (**$1 - 5 - 10 - 10 - 5 - 1$**) giúp bạn khai triển $(a \pm b)^4, (a \pm b)^5$ và đạo hàm cấp 4, cấp 5 Leibniz trong 5 giây mà không cần tính giai thừa!`,
        tex`Khi tìm hệ số của $x^m$ trong $(A + B)^n$: chỉ cần viết duy nhất **Số hạng tổng quát thứ $k+1$** là $T_{k+1} = C_n^k A^{n-k} B^k$, gom hết phần hệ số số học ra phía trước và gom hết biến $x$ về một lũy thừa $x^{\text{mũ}(k)}$, rồi cho $\text{mũ}(k) = m$ để giải tìm $k$!`
      ],
      classicMistakes: [
        tex`Nhầm lẫn giữa **Hệ số** của số hạng chứa $x^m$ và **Số hạng** chứa $x^m$: Hệ số chỉ là **con số đứng trước** (ví dụ $240$), còn Số hạng phải **kèm theo cả phần biến** ($240x^2$). Đọc kỹ câu chữ đề thi hỏi cái nào!`,
        tex`Quên đưa dấu trừ của hạng tử thứ hai vào trong lũy thừa $(-b)^k$: trong $(2x - 3)^5$, số hạng tổng quát phải là $C_5^k (2x)^{5-k} \mathbf{(-3)^k}$, nếu bỏ quên dấu trừ của $-3$ sẽ sai dấu tất cả các trường hợp $k$ lẻ!`
      ],
      prerequisiteIds: ['pre-arith-sign-mul', 'pre-id-square-sum', 'pre-id-cube-sum-diff'],
      relatedFormulaIds: ['pre-id-trinomial-power-n', 'pre-pow-basic-rules'],
      workedExamples: [
        {
          id: 'ex-newton-1',
          difficulty: 'trung-binh',
          title: tex`Tìm số hạng không chứa $x$ (hệ số tự do) bằng công thức Số hạng tổng quát`,
          problemStatement: tex`Với $x \neq 0$, hãy tìm số hạng không phụ thuộc vào $x$ (số hạng không chứa $x$) trong khai triển Nhị thức Newton sau:`,
          problemLatex: tex`P(x) = \left(2x - \frac{1}{x}\right)^4`,
          goalSummary: tex`Lập số hạng tổng quát $T_{k+1} = C_4^k a^{4-k} b^k$ với $b = -\frac{1}{x}$ mang cả dấu trừ, tách riêng phần hệ số và phần lũy thừa của $x$, cho số mũ của $x$ bằng $0$ để giải ra $k$ rồi tính $C_4^k$.`,
          finalAnswerLatex: tex`T_3 = 24`,
          steps: [
            {
              stepIndex: 1,
              title: tex`Xác định $n = 4$, $a = 2x$ và $b = -\dfrac{1}{x}$ (mang theo cả dấu trừ!)`,
              actionTag: tex`Xác định n, a, b`,
              latex: tex`P(x) = \left[\hlT{2x} + \hlA{\left(-\frac{1}{x}\right)}\right]^{\hlR{4}} \quad (n = 4)`,
              transitionLabel: tex`Đề bài xuất phát -> Đưa về (a + b)^n`,
              explanation: tex`Viết biểu thức về dạng tổng chuẩn $[a + b]^n$ với bậc $n = 4$, hạng tử thứ nhất $a = 2x$ và hạng tử thứ hai mang theo cả dấu âm là $b = -\frac{1}{x}$.`,
              narrationText: tex`Bước 1: Đưa nhị thức về dạng tổng chuẩn a cộng b tất cả mũ n với bậc n bằng 4, trong đó a bằng 2 x và b mang cả dấu trừ là âm 1 phần x.`,
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-id-newton-binomial',
                  role: 'primary',
                  whyUsed: tex`Chuẩn hóa các tham số $n, a, b$ của công thức $(a + b)^n$.`,
                  mappings: [
                    { symbolLatex: tex`n`, expressionLatex: tex`4`, note: tex`Bậc khai triển` },
                    { symbolLatex: tex`a`, expressionLatex: tex`2x`, note: tex`Hạng tử thứ nhất` },
                    { symbolLatex: tex`b`, expressionLatex: tex`-\frac{1}{x}`, note: tex`Hạng tử thứ hai (kèm dấu $-$)` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dấu trừ ở giữa nhị thức $\left(2x - \frac{1}{x}\right)^4$.`,
                whyThisStep: tex`Gộp dấu trừ vào $b = -\frac{1}{x}$ giúp xuất hiện nhân tử $(-1)^k$ tự động quyết định dấu âm/dương!`,
                pitfallToAvoid: tex`Đừng bỏ quên dấu trừ của $-\frac{1}{x}$!`
              }
            },
            {
              stepIndex: 2,
              title: tex`Viết công thức Số hạng tổng quát $T_{k+1}$ (với $0 \le k \le 4, k \in \N$)`,
              actionTag: tex`Lập số hạng tổng quát`,
              latex: tex`T_{k+1} = \hlR{C_4^k \cdot (2x)^{4-k} \cdot \left(-\frac{1}{x}\right)^k} \quad (0 \le k \le 4,\; k \in \N)`,
              transitionLabel: tex`Áp dụng T_{k+1} = C_n^k . a^{n-k} . b^k`,
              explanation: tex`Thay $n = 4, a = 2x, b = -\frac{1}{x}$ vào công thức số hạng tổng quát $T_{k+1} = C_n^k a^{n-k} b^k$, với chỉ số $k$ nhận các giá trị tự nhiên $0, 1, 2, 3, 4$.`,
              narrationText: tex`Bước 2: Viết số hạng tổng quát thứ k cộng 1 bằng tổ hợp C 4 chập k, nhân mở ngoặc 2 x đóng ngoặc mũ 4 trừ k, nhân mở ngoặc âm 1 phần x đóng ngoặc mũ k.`,
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-id-newton-binomial',
                  role: 'primary',
                  whyUsed: tex`Sử dụng công thức số hạng tổng quát $T_{k+1} = C_n^k a^{n-k} b^k$.`,
                  mappings: [
                    { symbolLatex: tex`C_n^k`, expressionLatex: tex`C_4^k`, note: tex`Hệ số tổ hợp` },
                    { symbolLatex: tex`a^{n-k}`, expressionLatex: tex`(2x)^{4-k}`, note: tex`Lũy thừa của $a$` },
                    { symbolLatex: tex`b^k`, expressionLatex: tex`(-1/x)^k`, note: tex`Lũy thừa của $b$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cả $a$ và $b$ đều đang trộn lẫn phần hệ số ($2$ và $-1$) với phần biến $x$.`,
                whyThisStep: tex`Chưa thể biết số mũ của $x$ bằng bao nhiêu nếu chưa tách rời hệ số và biến $x$ ra khỏi các ngoặc $(2x)^{4-k}$ và $(-1/x)^k$!`,
                pitfallToAvoid: tex`Ghi nhớ điều kiện $k \in \{0, 1, 2, 3, 4\}$ (nếu giải ra $k$ lẻ phân số hoặc âm tức là không tồn tại số hạng đó!).`
              }
            },
            {
              stepIndex: 3,
              title: tex`Tách riêng phần hệ số số học và phần biến $x$ ra khỏi các ngoặc lũy thừa`,
              actionTag: tex`Tách hệ số & biến x`,
              latex: tex`T_{k+1} = C_4^k \cdot \hlR{2^{4-k} \cdot x^{4-k}} \cdot \hlR{(-1)^k \cdot \frac{1}{x^k}}`,
              transitionLabel: tex`(2x)^{4-k} = 2^{4-k}.x^{4-k} và (-1/x)^k = (-1)^k / x^k`,
              explanation: tex`Dùng quy tắc lũy thừa của một tích và thương: $(2x)^{4-k} = 2^{4-k} \cdot x^{4-k}$, còn $\left(-\frac{1}{x}\right)^k = \left((-1) \cdot \frac{1}{x}\right)^k = (-1)^k \cdot \frac{1}{x^k}$.`,
              narrationText: tex`Bước 3: Tách lũy thừa của một tích: 2 x tất cả mũ 4 trừ k tách thành 2 mũ 4 trừ k nhân x mũ 4 trừ k; âm 1 phần x tất cả mũ k tách thành âm 1 mũ k nhân 1 phần x mũ k.`,
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'related',
                  whyUsed: tex`Áp dụng $(u \cdot v)^m = u^m \cdot v^m$ và $(u/v)^k = u^k / v^k$.`,
                  mappings: [
                    { symbolLatex: tex`(2x)^{4-k}`, expressionLatex: tex`2^{4-k} \cdot x^{4-k}`, note: tex`Tách hệ số $2$ và biến $x$` },
                    { symbolLatex: tex`(-1/x)^k`, expressionLatex: tex`(-1)^k / x^k`, note: tex`Tách dấu $(-1)^k$ và mẫu $x^k$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Các thừa số số học $C_4^k, 2^{4-k}, (-1)^k$ đã tách rời hoàn toàn khỏi $x^{4-k}$ và $\frac{1}{x^k}$.`,
                whyThisStep: tex`Chuẩn bị gom tất cả các chữ $x$ về chung một số mũ duy nhất.`,
                pitfallToAvoid: tex`Số $2$ cũng phải mang mũ $4 - k$ thành $2^{4-k}$ (đừng bỏ quên mũ trên đầu số $2$!).`
              }
            },
            {
              stepIndex: 4,
              title: tex`Gom toàn bộ hệ số ra đằng trước và gộp lũy thừa của $x$ bằng phép chia $\dfrac{x^{4-k}}{x^k}$`,
              actionTag: tex`Gộp số mũ của x`,
              latex: tex`T_{k+1} = \hlA{C_4^k \cdot (-1)^k \cdot 2^{4-k}} \cdot \hlT{\frac{x^{4-k}}{x^k}} = C_4^k (-1)^k 2^{4-k} \cdot \hlR{x^{4 - 2k}}`,
              transitionLabel: tex`x^{4-k} / x^k = x^{(4-k) - k} = x^{4 - 2k}`,
              explanation: tex`Đưa toàn bộ phần không chứa $x$ là $C_4^k (-1)^k 2^{4-k}$ ra phía trước. Với phần biến: chia hai lũy thừa cùng cơ số $x$ thì lấy mũ tử trừ mũ mẫu: $\frac{x^{4-k}}{x^k} = x^{(4 - k) - k} = x^{4 - 2k}$.`,
              narrationText: tex`Bước 4: Đưa toàn bộ phần hệ số ra phía trước. Phần biến x mũ 4 trừ k chia cho x mũ k bằng x mũ mở ngoặc 4 trừ k trừ tiếp k đóng ngoặc, thu gọn thành x mũ 4 trừ 2 k.`,
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'related',
                  whyUsed: tex`Chia hai lũy thừa cùng cơ số: $\frac{x^m}{x^n} = x^{m - n}$.`,
                  mappings: [
                    { symbolLatex: tex`m - n`, expressionLatex: tex`(4 - k) - k = 4 - 2k`, note: tex`Số mũ cuối cùng của $x$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mọi chữ $x$ nay đã quy tụ về duy nhất một lũy thừa $x^{4 - 2k}$!`,
                whyThisStep: tex`"Số hạng không chứa $x$" chính là số hạng ứng với $x^0 = 1$, tức là số mũ của $x$ phải bằng $0$!`,
                pitfallToAvoid: tex`$(4 - k) - k = 4 - 2k$, cẩn thận đừng trừ nhầm $-k - k = 0$ thành $x^4$!`
              }
            },
            {
              stepIndex: 5,
              title: tex`Cho số mũ của $x$ bằng $0$ để giải tìm chỉ số $k$`,
              actionTag: tex`Giải mũ x bằng 0`,
              latex: tex`\hlT{4 - 2k = 0} \iff 2k = 4 \iff \hlR{k = 2} \quad \hlA{(\text{nhận vì } 0 \le 2 \le 4,\; k \in \N)}`,
              transitionLabel: tex`Số hạng không chứa x <=> mũ của x bằng 0`,
              explanation: tex`Số hạng không chứa $x$ tương đương với $x^{4 - 2k} = x^0 \iff 4 - 2k = 0$. Chuyển $-2k$ sang phải đổi dấu được $4 = 2k \iff k = \frac{4}{2} = 2$ (thỏa mãn $k \in \{0, 1, 2, 3, 4\}$).`,
              narrationText: tex`Bước 5: Số hạng không chứa x ứng với số mũ của x bằng 0. Ta cho 4 trừ 2 k bằng 0, giải được k bằng 2, hoàn toàn thỏa mãn điều kiện số tự nhiên từ 0 đến 4.`,
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-transpose',
                  role: 'prerequisite',
                  whyUsed: tex`Chuyển vế và chia hệ số giải phương trình bậc nhất $4 - 2k = 0$.`,
                  mappings: [
                    { symbolLatex: tex`4 - 2k = 0`, expressionLatex: tex`k = 2`, note: tex`Ứng với số hạng thứ $k + 1 = 3$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`"Không chứa $x$" / "Không phụ thuộc vào $x$" / "Số hạng tự do" đều dịch sang ngôn ngữ Toán là **số mũ của $x$ bằng $0$**.`,
                whyThisStep: tex`Tìm ra chính xác vị trí $k = 2$ mà không cần khai triển cả 5 số hạng.`,
                pitfallToAvoid: tex`Nếu đề hỏi "hệ số của $x^2$" thì cho $4 - 2k = 2 \Rightarrow k = 1$; hỏi "không chứa $x$" thì cho $4 - 2k = 0 \Rightarrow k = 2$.`
              }
            },
            {
              stepIndex: 6,
              title: tex`Thay $k = 2$ vào biểu thức hệ số và tính tổ hợp $C_4^2$`,
              actionTag: tex`Thay k = 2 & Tính C_4^2`,
              latex: tex`T_{2+1} = T_3 = \hlT{C_4^2} \cdot (-1)^2 \cdot 2^{4-2} \cdot x^0 = \hlR{\frac{4!}{2!(4 - 2)!}} \cdot 1 \cdot 2^2 \cdot 1`,
              transitionLabel: tex`Thế k = 2 vào T_{k+1}`,
              explanation: tex`Thay $k = 2$: ta có $(-1)^2 = +1$ (mũ chẵn), $2^{4-2} = 2^2 = 4$, $x^0 = 1$, và $C_4^2 = \frac{4!}{2! \cdot 2!}$.`,
              narrationText: tex`Bước 6: Thay k bằng 2 vào công thức số hạng tổng quát, ta được số hạng thứ 3 bằng C 4 chập 2 nhân âm 1 bình phương nhân 2 bình phương. Trong đó C 4 chập 2 bằng 4 giai thừa chia cho 2 giai thừa nhân 2 giai thừa.`,
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-id-newton-binomial',
                  role: 'primary',
                  whyUsed: tex`Áp dụng công thức tổ hợp $C_n^k = \frac{n!}{k!(n-k)!}$ tại $n = 4, k = 2$.`,
                  mappings: [
                    { symbolLatex: tex`C_4^2`, expressionLatex: tex`\frac{4!}{2! \cdot 2!}`, note: tex`Hoặc đọc số giữa dòng 4 Pascal: $1, 4, \mathbf{6}, 4, 1$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Chỉ số $k = 2$ ứng với số hạng thứ $k + 1 = 3$ ($T_3$).`,
                whyThisStep: tex`Thay $k = 2$ vào từng thừa số một để tính ra con số cụ thể.`,
                pitfallToAvoid: tex`Nhớ $(-1)^2 = +1$ dương!`
              }
            },
            {
              stepIndex: 7,
              title: tex`Tính giai thừa rút gọn và kết luận kết quả`,
              actionTag: tex`Tính giai thừa & Kết luận`,
              latex: tex`T_3 = \frac{4 \cdot 3 \cdot \hlC{2 \cdot 1}}{\hlC{(2 \cdot 1)} \cdot (2 \cdot 1)} \cdot 4 = \hlA{6} \cdot 4 = \hlR{24}`,
              transitionLabel: tex`C_4^2 = 12/2 = 6; 6 . 4 = 24`,
              explanation: tex`Khai triển $4! = 4 \cdot 3 \cdot 2 \cdot 1$, rút gọn $2 \cdot 1$ với một cụm $2!$ dưới mẫu còn $\frac{4 \cdot 3}{2} = 6$ (khớp đúng số $6$ ở giữa dòng $1 - 4 - 6 - 4 - 1$ của tam giác Pascal!). Nhân với $2^2 = 4$, ta được số hạng không chứa $x$ bằng $6 \cdot 4 = 24$.`,
              narrationText: tex`Bước 7: Khai triển giai thừa và rút gọn, C 4 chập 2 bằng 4 nhân 3 chia 2 bằng 6. Lấy 6 nhân với 4 bằng 24. Vậy số hạng không chứa x cần tìm bằng 24.`,
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-id-newton-binomial',
                  role: 'primary',
                  whyUsed: tex`Tính giá trị giai thừa $4! / (2!2!) = 6$ và nhân ra kết quả cuối.`,
                  mappings: [
                    { symbolLatex: tex`C_4^2 \cdot 2^2`, expressionLatex: tex`6 \cdot 4 = 24`, note: tex`Số hạng không chứa $x$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Giai thừa $4!$ luôn rút gọn được với giai thừa lớn hơn ở dưới mẫu!`,
                whyThisStep: tex`Mẹo tính nhẩm $C_n^2 = \frac{n(n-1)}{2} \Rightarrow C_4^2 = \frac{4 \cdot 3}{2} = 6$ cực nhanh không cần viết hết $1 \cdot 2 \cdots$.`,
                pitfallToAvoid: tex`Đừng quên nhân $C_4^2 = 6$ với thừa số $2^2 = 4$ ở phía sau!`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'q-newton-1',
          question: tex`Dựa vào dòng bậc $4$ của Tam giác Pascal ($1 - 4 - 6 - 4 - 1$), khai triển ĐÚNG của $(x - 1)^4$ là:`,
          options: [
            tex`x^4 - 4x^3 + 6x^2 - 4x + 1`,
            tex`x^4 - 4x^3 - 6x^2 - 4x + 1`,
            tex`x^4 + 4x^3 + 6x^2 + 4x + 1`,
            tex`x^4 - 4x^3 + 6x^2 - 4x - 1`
          ],
          correctIndex: 0,
          explanation: tex`Bộ hệ số của bậc $4$ là $1, 4, 6, 4, 1$ và vì là nhị thức hiệu $(x - 1)^4$ nên đan dấu xen kẽ bắt đầu từ dương $(+, -, +, -, +)$: $x^4 - 4x^3 + 6x^2 - 4x + 1$.`
        },
        {
          id: 'q-newton-2',
          question: tex`Giá trị của tổng tất cả các hệ số tổ hợp $S = C_5^0 + C_5^1 + C_5^2 + C_5^3 + C_5^4 + C_5^5$ bằng:`,
          options: [
            tex`16`,
            tex`25`,
            tex`32`,
            tex`64`
          ],
          correctIndex: 2,
          explanation: tex`Áp dụng Nhị thức Newton $(1 + 1)^5 = \sum_{k=0}^5 C_5^k \cdot 1^{5-k} \cdot 1^k = C_5^0 + C_5^1 + \dots + C_5^5$. Do đó $S = 2^5 = 32$ (kiểm tra Pascal: $1 + 5 + 10 + 10 + 5 + 1 = 32$).`
        }
      ]
    }
  ];

  if (typeof window !== 'undefined' && window.MathRegistry) {
    window.MathRegistry.registerFormulas(FORMULAS);
  }
})();
