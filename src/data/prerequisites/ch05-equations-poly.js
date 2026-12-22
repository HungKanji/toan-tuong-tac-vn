(function () {
  'use strict';
  const tex = String.raw;

  const FORMULAS = [
    // ==================== 1. PHƯƠNG TRÌNH & BẤT PHƯƠNG TRÌNH BẬC NHẤT ====================
    {
      id: 'pre-eq-linear-ineq',
      kind: 'prerequisite',
      courseId: 'prereq',
      chapterId: 'prereq-ch5-equations-poly',
      order: 1,
      gradeOrigin: 'Toán Lớp 8 & Lớp 10 — Phương trình và Bất phương trình bậc nhất một ẩn',
      title: 'Phương trình & Bất phương trình Bậc nhất (Quy tắc nhân/chia số âm đổi chiều!)',
      shortTitle: 'PT & BPT bậc nhất (đổi chiều)',
      level: 'co-ban',
      formulaLatex: tex`ax + b = 0 \iff x = -\frac{b}{a} \; (a \neq 0); \qquad ax + b > 0 \iff \begin{cases} x > -\dfrac{b}{a} & \text{nếu } a > 0 \\[6pt] x < -\dfrac{b}{a} & \text{nếu } a < 0 \;\text{(ĐỔI CHIỀU!)} \end{cases}`,
      conditionsLatex: tex`a, b \in \mathbb{R}, \quad a \neq 0 \quad (\text{tương tự với } <, \ge, \le)`,
      plainLanguage: tex`Giải phương trình $ax + b = 0$ chỉ có hai động tác: **chuyển vế đổi dấu** ($+b \to -b$) rồi **chia cho hệ số $a$**. Nhưng khi giải **bất phương trình** ($>, <, \ge, \le$), có một "luật thép" mà sinh viên đại học vẫn quên suốt ngày khi tìm miền xác định hay xét tính đồng biến/nghịch biến:
- Cộng/trừ hai vế với số bất kỳ hoặc nhân/chia với **số DƯƠNG** $\implies$ **GIỮ NGUYÊN chiều**!
- Nhân hoặc chia hai vế với một **số ÂM** $\implies$ **BẮT BUỘC ĐẢO NGƯỢC CHIỀU** ($>$ thành $<$, $\ge$ thành $\le$)!`,
      miniExampleLatex: tex`-3x + 6 \ge 0 \iff -3x \ge -6 \iff x \le \frac{-6}{-3} \iff x \le 2 \quad (\text{chia cho } -3 < 0 \text{ phải đổi } \ge \text{ thành } \le\text{!})`,
      miniExampleNote: tex`Thử lại với $x = 0 \le 2$: $-3(0) + 6 = 6 \ge 0$ (Đúng!). Nếu quên đổi chiều ra $x \ge 2$, thử $x = 3$ được $-3 \ge 0$ (Sai ngay!).`,
      variants: [
        {
          title: 'Xét dấu nhị thức bậc nhất f(x) = ax + b ("Phải cùng, trái trái")',
          latex: tex`x_0 = -\frac{b}{a}: \quad x > x_0 \implies \operatorname{sgn}(ax+b) = \operatorname{sgn}(a); \quad x < x_0 \implies \operatorname{sgn}(ax+b) = -\operatorname{sgn}(a)`,
          note: tex`Trên trục số lấy nghiệm $x_0 = -\frac{b}{a}$ làm mốc: bên **phải** nghiệm ($x > x_0$) luôn **cùng dấu** với hệ số $a$; bên **trái** nghiệm ($x < x_0$) **trái dấu** với $a$!`
        },
        {
          title: 'Biện luận phương trình tham số ax + b = 0 (khi a chứa tham số m)',
          latex: tex`a \neq 0 \implies x = -\frac{b}{a}\text{ (duy nhất)}; \quad a = 0, b = 0 \implies \forall x \in \mathbb{R}\text{ (vô số nghiệm)}; \quad a = 0, b \neq 0 \implies x \in \emptyset`,
          note: tex`Xuất hiện trực tiếp ở dòng cuối cùng khi biện luận hệ phương trình tuyến tính bằng phép khử Gauss trong Toán cao cấp 1!`
        },
        {
          title: 'Bất phương trình kép kẹp giữa hai đầu m <= ax + b <= n',
          latex: tex`m \le ax + b \le n \iff m - b \le ax \le n - b \iff \begin{cases} \dfrac{m-b}{a} \le x \le \dfrac{n-b}{a} & (a > 0) \\[6pt] \dfrac{n-b}{a} \le x \le \dfrac{m-b}{a} & (a < 0) \end{cases}`,
          note: tex`Dùng khi tìm tập xác định của hàm $\arcsin(ax + b)$ với điều kiện $-1 \le ax + b \le 1$ hoặc miền hội tụ chuỗi lũy thừa $|ax + b| < R$!`
        }
      ],
      patternRecognition: [
        tex`Tìm miền xác định của căn bậc chẵn $\sqrt{ax + b}$ (đặt $ax + b \ge 0$) hoặc logarit $\ln(ax + b)$ (đặt $ax + b > 0$).`,
        tex`Xét khoảng đồng biến ($y' > 0$), nghịch biến ($y' < 0$), lồi/lõm ($y'' > 0, y'' < 0$) trong khảo sát hàm số.`,
        tex`Biện luận hạng ma trận và hệ phương trình tuyến tính có tham số $m$ ở dòng bậc nhất $(m - 2)x_3 = m^2 - 4$.`
      ],
      patternKeywords: [
        'bat phuong trinh bac nhat', 'chia so am doi chieu', 'phai cung trai trai', 'ax + b > 0', 'xet dau nhi thuc bac nhat'
      ],
      examTips: [
        tex`**Mẹo không bao giờ quên đổi chiều:** Thay vì để $-3x \ge -6$ rồi chia cho số âm $-3$, hãy chuyển chính cụm $-3x$ sang vế bên kia thành $+3x$ ($6 \ge 3x \iff 2 \ge x \iff x \le 2$) — hệ số của $x$ luôn dương nên không bao giờ sợ quên đảo chiều!`,
        tex`Tuyệt đối **không nhân chéo mẫu số chứa ẩn $x$** trong bất phương trình kiểu $\frac{2}{x - 1} > 1$ thành $2 > x - 1$ vì chưa biết $x - 1$ âm hay dương! Phải chuyển vế quy đồng $\frac{2 - (x - 1)}{x - 1} > 0 \iff \frac{3 - x}{x - 1} > 0$ rồi lập bảng xét dấu!`
      ],
      classicMistakes: [
        tex`Chia hai vế cho hệ số âm mà quên đổi chiều bất đẳng thức: $-2x > 8 \implies x > -4$ (SAI! Đúng phải là $x < -4$).`,
        tex`Tự ý chia cho biểu thức chứa tham số $m$ (ví dụ $mx = 2 \implies x = \frac{2}{m}$) mà quên xét riêng trường hợp $m = 0$!`
      ],
      prerequisiteIds: ['pre-arith-sign-add', 'pre-arith-sign-mul', 'pre-arith-frac-common', 'pre-alg-transpose', 'pre-alg-distribute-factor'],
      relatedFormulaIds: ['pre-eq-quadratic-viet', 'pre-alg-abs-value'],
      workedExamples: [
        {
          id: 'ex-eq-linear-1',
          difficulty: 'de',
          title: 'Giải bất phương trình bậc nhất có phân số và dấu trừ trước ngoặc',
          problemStatement: tex`Giải bất phương trình bậc nhất $\frac{2x - 1}{3} - \frac{5x + 2}{2} \ge 1$ và biểu diễn tập nghiệm dưới dạng khoảng/nửa khoảng.`,
          problemLatex: tex`\frac{2x - 1}{3} - \frac{5x + 2}{2} \ge 1`,
          goalSummary: 'Quy đồng khử mẫu dương 6, phá ngoặc trước dấu trừ cẩn thận, gom ẩn x sang một vế và chia cho hệ số âm kèm đổi chiều bất phương trình.',
          finalAnswerLatex: tex`x \le -\frac{14}{11} \quad \left(\text{tức } S = \left(-\infty, -\frac{14}{11}\right]\right)`,
          steps: [
            {
              stepIndex: 1,
              title: 'Nhân cả hai vế với mẫu số chung dương 6 để khử mẫu',
              actionTag: 'Nhân số dương khử mẫu',
              latex: tex`\hlA{6} \cdot \frac{2x - 1}{3} - \hlA{6} \cdot \frac{5x + 2}{2} \ge \hlA{6} \cdot 1`,
              transitionLabel: 'Đề bài xuất phát -> Nhân hai vế với BCNN(3, 2) = 6 > 0',
              explanation: tex`Mẫu chung của $3$ và $2$ là $6$. Vì $6 > 0$ là **số dương**, khi nhân cả hai vế (nhớ nhân cả số $1$ bên vế phải!) với $6$, chiều bất phương trình $\ge$ được **giữ nguyên**.`,
              narrationText: 'Bước một, nhân cả hai vế của bất phương trình với mẫu số chung là 6. Vì 6 là số dương nên chiều lớn hơn hoặc bằng được giữ nguyên.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-eq-linear-ineq',
                  role: 'primary',
                  whyUsed: 'Nhân hai vế bất phương trình với số dương 6 > 0 thì giữ nguyên chiều.',
                  mappings: [
                    { symbolLatex: tex`k > 0`, expressionLatex: tex`6 > 0`, note: 'Giữ nguyên dấu >=' }
                  ]
                },
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Tìm mẫu số chung BCNN(3, 2) = 6.',
                  mappings: [
                    { symbolLatex: tex`\text{BCNN}(3, 2)`, expressionLatex: tex`6`, note: 'Mẫu chung dương' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Bất phương trình có mẫu số là các hằng số dương $3$ và $2$.`,
                whyThisStep: tex`Khử sạch phân số ngay ở bước đầu giúp các bước sau chỉ còn làm việc với số nguyên.`,
                pitfallToAvoid: tex`Đừng quên nhân số $6$ vào cả vế phải ($1 \cdot 6 = 6$)! Rất nhiều bạn chỉ quy đồng vế trái mà để nguyên số $1$ ở vế phải.`
              }
            },
            {
              stepIndex: 2,
              title: 'Rút gọn các mẫu số và BẮT BUỘC đặt tử số vào trong ngoặc tròn',
              actionTag: 'Rút gọn & đóng ngoặc tử số',
              latex: tex`\hlR{2}(2x - 1) - \hlR{3}(5x + 2) \ge \hlR{6}`,
              transitionLabel: 'Rút gọn 6/3 = 2 và 6/2 = 3 (giữ ngoặc quanh tử số!)',
              explanation: tex`Ta có $6 : 3 = 2$ và $6 : 2 = 3$. Cực kỳ quan trọng: phải bọc ngoặc $(2x - 1)$ và $(5x + 2)$ vì hệ số $2$ và $-3$ nhân với **toàn bộ tử số**!`,
              narrationText: 'Bước hai, rút gọn 6 chia 3 được 2 nhân mở ngoặc 2x trừ 1, trừ đi 6 chia 2 được 3 nhân mở ngoặc 5x cộng 2, lớn hơn hoặc bằng 6.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-muldiv',
                  role: 'prerequisite',
                  whyUsed: 'Rút gọn số nguyên nhân với phân thức.',
                  mappings: [
                    { symbolLatex: tex`6 \cdot \frac{A}{3}`, expressionLatex: tex`2(2x - 1)`, note: '6/3 = 2' },
                    { symbolLatex: tex`-6 \cdot \frac{B}{2}`, expressionLatex: tex`-3(5x + 2)`, note: '-6/2 = -3' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dấu trừ đứng trước phân thức thứ hai $-\frac{5x + 2}{2}$.`,
                whyThisStep: tex`Đóng ngoặc $-3(5x + 2)$ là chiếc phao cứu sinh ngăn bạn quên đổi dấu số $+2$ ở bước tiếp theo!`,
                pitfallToAvoid: tex`Nếu không đóng ngoặc mà viết thẳng $-3 \cdot 5x + 2 = -15x + 2$ là sai ngay cả dấu lẫn hệ số của hạng tử tự do!`
              }
            },
            {
              stepIndex: 3,
              title: 'Nhân phân phối phá ngoặc (đổi dấu khi nhân với -3!)',
              actionTag: 'Nhân phân phối & đổi dấu',
              latex: tex`\hlR{4x - 2} \hlM{- 15x - 6} \ge 6`,
              transitionLabel: 'Nhân 2(2x - 1) = 4x - 2 và -3(5x + 2) = -15x - 6',
              explanation: tex`Nhân phân phối: $2(2x - 1) = 4x - 2$; ở ngoặc sau nhân cả dấu trừ $-3$ vào: $(-3) \cdot (5x) = -15x$ và $(-3) \cdot (+2) = -6$.`,
              narrationText: 'Bước ba, nhân phân phối phá hai dấu ngoặc: 2 nhân vào được 4x trừ 2; âm 3 nhân vào 5x cộng 2 đổi dấu thành trừ 15x trừ 6, lớn hơn hoặc bằng 6.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Nhân phân phối a(b + c) = ab + ac.',
                  mappings: [
                    { symbolLatex: tex`-3(5x + 2)`, expressionLatex: tex`-15x - 6`, note: '(-3).(+2) = -6' }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-mul',
                  role: 'prerequisite',
                  whyUsed: 'Âm nhân dương ra âm: (-3).(+2) = -6.',
                  mappings: [
                    { symbolLatex: tex`(-)(+)`, expressionLatex: tex`-6`, note: 'Đổi dấu hạng tử thứ hai' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hệ số âm $-3$ đứng ngay trước ngoặc $(5x + 2)$.`,
                whyThisStep: tex`Bung hết ngoặc để gom các hạng tử chứa $x$ và các hằng số tự do.`,
                pitfallToAvoid: tex`Kiểm tra lại dấu của số $-6$: âm nhân dương phải ra âm!`
              }
            },
            {
              stepIndex: 4,
              title: 'Thu gọn các hạng tử đồng dạng ở vế trái',
              actionTag: 'Thu gọn vế trái',
              latex: tex`(\hlT{4x - 15x}) + (\hlT{-2 - 6}) \ge 6 \iff \hlR{-11x} \hlR{- 8} \ge 6`,
              transitionLabel: 'Gom 4x - 15x = -11x và -2 - 6 = -8',
              explanation: tex`Gom nhóm chứa ẩn: $4x - 15x = -11x$. Gom nhóm hằng số tự do: $-2 - 6 = -8$.`,
              narrationText: 'Bước bốn, thu gọn vế trái: 4x trừ 15x bằng âm 11x; âm 2 trừ 6 bằng âm 8. Bất phương trình trở thành âm 11x trừ 8 lớn hơn hoặc bằng 6.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Cộng trừ các số nguyên cùng dấu và trái dấu.',
                  mappings: [
                    { symbolLatex: tex`4 - 15`, expressionLatex: tex`-11`, note: 'Hệ số của x' },
                    { symbolLatex: tex`-2 - 6`, expressionLatex: tex`-8`, note: 'Hằng số tự do' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đã đưa về đúng dạng chuẩn bậc nhất $ax + b \ge c$.`,
                whyThisStep: tex`Thu gọn từng vế trước khi chuyển vế giúp hạn chế tối đa nhầm dấu.`,
                pitfallToAvoid: tex`Chuyển hạng tử trong cùng một vế (như gom $4x$ và $-15x$) thì **không đổi dấu**!`
              }
            },
            {
              stepIndex: 5,
              title: 'Chuyển hằng số -8 sang vế phải đổi dấu thành +8 (giữ nguyên chiều)',
              actionTag: 'Chuyển vế hằng số',
              latex: tex`-11x \ge 6 \hlM{+ 8} \iff -11x \ge \hlR{14}`,
              transitionLabel: 'Chuyển -8 sang vế phải thành +8',
              explanation: tex`Chuyển $-8$ qua dấu $\ge$ sang vế phải đổi thành $+8$, được $6 + 8 = 14$. Lưu ý: cộng/trừ (chuyển vế) **không làm đổi chiều** bất phương trình!`,
              narrationText: 'Bước năm, chuyển âm 8 sang vế phải đổi dấu thành cộng 8, giữ nguyên chiều bất phương trình, ta được âm 11x lớn hơn hoặc bằng 14.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-transpose',
                  role: 'prerequisite',
                  whyUsed: 'Chuyển vế đổi dấu -8 thành +8.',
                  mappings: [
                    { symbolLatex: tex`-8`, expressionLatex: tex`+8`, note: 'Qua dấu bất đẳng thức' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Phép chuyển vế thực chất là cộng $+8$ vào cả hai vế.`,
                whyThisStep: tex`Cô lập hoàn toàn cụm chứa ẩn $-11x$ ở vế trái.`,
                pitfallToAvoid: tex`Nhiều bạn thấy dấu âm ở $-8$ lại vội đổi chiều bất phương trình ngay ở bước chuyển vế — SAI! Chỉ khi **nhân/chia** cho số âm mới đổi chiều!`
              }
            },
            {
              stepIndex: 6,
              title: 'Chia hai vế cho hệ số ÂM (-11) và ĐỔI CHIỀU >= thành <=',
              actionTag: 'Chia số âm ĐỔI CHIỀU!',
              latex: tex`x \hlM{\le} \frac{14}{\hlT{-11}} \iff \hlR{x \le -\frac{14}{11}}`,
              transitionLabel: 'Chia hai vế cho -11 < 0 => BẮT BUỘC đảo >= thành <=',
              explanation: tex`Hệ số đứng trước $x$ là $a = -11 < 0$ (**số âm**)! Khi chia cả hai vế cho $-11$, ta **bắt buộc đảo ngược chiều** từ $\ge$ sang $\le$, thu được nghiệm $x \le -\frac{14}{11}$, tức $S = \left(-\infty, -\frac{14}{11}\right]$.`,
              narrationText: 'Bước sáu, bước quyết định: chia cả hai vế cho âm 11. Vì âm 11 là số âm nên ta bắt buộc đảo ngược chiều từ lớn hơn hoặc bằng sang nhỏ hơn hoặc bằng, thu được nghiệm x nhỏ hơn hoặc bằng âm 14 phần 11.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-eq-linear-ineq',
                  role: 'primary',
                  whyUsed: 'Chia hai vế bất phương trình cho hệ số a = -11 < 0 phải đổi chiều.',
                  mappings: [
                    { symbolLatex: tex`a < 0`, expressionLatex: tex`-11 < 0`, note: 'Đổi chiều >= thành <=' },
                    { symbolLatex: tex`-\frac{b}{a}`, expressionLatex: tex`-\frac{14}{11}`, note: 'Nghiệm biên' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hệ số nhân với $x$ mang dấu âm ($-11 < 0$).`,
                whyThisStep: tex`Hoàn tất giải ẩn $x$; có thể thử nhanh $x = -2 \le -\frac{14}{11}$: VT $= \frac{-5}{3} - \frac{-8}{2} = -\frac{5}{3} + 4 = \frac{7}{3} \ge 1$ (Đúng 100%!).`,
                pitfallToAvoid: tex`Quên đổi chiều ở dòng cuối cùng này sẽ làm đáp án ngược hoàn toàn 180 độ!`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'q-eq-linear-1',
          question: tex`Tập nghiệm của bất phương trình $4 - 2x > 10$ là:`,
          options: [
            tex`$(-3, +\infty)$`,
            tex`$(-\infty, -3)$`,
            tex`$(-\infty, 3)$`,
            tex`$(-7, +\infty)$`
          ],
          correctIndex: 1,
          explanation: tex`$4 - 2x > 10 \iff -2x > 6$. Chia hai vế cho $-2 < 0$ phải đổi chiều thành $x < \frac{6}{-2} \iff x < -3$, tức tập nghiệm $(-\infty, -3)$.`
        },
        {
          id: 'q-eq-linear-2',
          question: tex`Tập xác định của hàm số $y = \ln(6 - 3x)$ là:`,
          options: [
            tex`$(2, +\infty)$`,
            tex`$[2, +\infty)$`,
            tex`$(-\infty, 2]$`,
            tex`$(-\infty, 2)$`
          ],
          correctIndex: 3,
          explanation: tex`Điều kiện xác định của $\ln u$ là $u > 0 \iff 6 - 3x > 0 \iff -3x > -6 \iff x < 2$ (chia cho $-3 < 0$ đổi chiều!), tức $D = (-\infty, 2)$.`
        }
      ]
    },

    // ==================== 2. PHƯƠNG TRÌNH BẬC HAI, VI-ÉT & XÉT DẤU TAM THỨC ====================
    {
      id: 'pre-eq-quadratic-viet',
      kind: 'prerequisite',
      courseId: 'prereq',
      chapterId: 'prereq-ch5-equations-poly',
      order: 2,
      gradeOrigin: 'Toán Lớp 9 & Lớp 10 — Phương trình bậc hai, Định lý Vi-ét & Dấu tam thức bậc hai',
      title: 'Phương trình Bậc hai (Delta, Delta phẩy), Định lý Vi-ét & Xét dấu Tam thức bậc hai',
      shortTitle: 'PT bậc hai, Vi-ét & Xét dấu',
      level: 'co-ban',
      formulaLatex: tex`ax^2 + bx + c = 0 \; (a \neq 0): \quad \Delta = b^2 - 4ac > 0 \implies x_{1,2} = \frac{-b \pm \sqrt{\Delta}}{2a}; \qquad \begin{cases} x_1 + x_2 = -\dfrac{b}{a} \\[4pt] x_1 x_2 = \dfrac{c}{a} \end{cases}`,
      conditionsLatex: tex`\Delta < 0: \text{vô nghiệm thực (có 2 nghiệm phức liên hợp } \frac{-b \pm i\sqrt{|\Delta|}}{2a}\text{)}; \quad \Delta = 0: \text{nghiệm kép } x_0 = -\frac{b}{2a}`,
      plainLanguage: tex`Tam thức bậc hai $f(x) = ax^2 + bx + c$ xuất hiện ở **mọi ngóc ngách** của Toán đại học: giải phương trình đặc trưng tìm trị riêng ma trận, giải phương trình vi phân tuyến tính cấp 2 ($ak^2 + bk + c = 0$), tách mẫu số tích phân và xét dấu đạo hàm $y'$. Hãy nằm lòng 3 trụ cột:
1. **Nhẩm nghiệm Vi-ét siêu tốc** trước khi tính $\Delta$: nếu $a + b + c = 0 \implies x_1 = 1, x_2 = \frac{c}{a}$; nếu $a - b + c = 0 \implies x_1 = -1, x_2 = -\frac{c}{a}$!
2. **Phân tích thành nhân tử** (cực kỳ quan trọng!): đừng quên hệ số $a$ đứng đầu: **$ax^2 + bx + c = a(x - x_1)(x - x_2)$**!
3. **Xét dấu tam thức bậc hai**: khi $\Delta > 0$ có 2 nghiệm $x_1 < x_2$, đọc thần chú **"Trong trái, ngoài cùng"** — ở **trong** khoảng $(x_1, x_2)$ thì $f(x)$ **trái dấu** với $a$, ở **ngoài** khoảng thì **cùng dấu** với $a$! Khi $\Delta < 0$, $f(x)$ **luôn cùng dấu với $a$** trên toàn $\mathbb{R}$!`,
      miniExampleLatex: tex`2x^2 - 5x + 3 = 0 \; (\text{có } 2 - 5 + 3 = 0) \implies x_1 = 1,\; x_2 = \frac{3}{2} \implies 2x^2 - 5x + 3 = 2(x - 1)\!\left(x - \frac{3}{2}\right) = (x - 1)(2x - 3)`,
      miniExampleNote: tex`Nhẩm $a + b + c = 0$ mất 2 giây và nhớ nhân hệ số $a = 2$ ở đầu khi tách thành tích!`,
      variants: [
        {
          title: 'Công thức nghiệm thu gọn Delta phẩy (khi b = 2b\' chẵn)',
          latex: tex`b' = \frac{b}{2}, \quad \Delta' = b'^2 - ac \ge 0 \implies x_{1,2} = \frac{-b' \pm \sqrt{\Delta'}}{a}`,
          note: tex`Dưới mẫu chỉ chia cho **$a$** (không phải $2a$!), số nhỏ hơn 4 lần giúp tính tay không bao giờ nhầm!`
        },
        {
          title: 'Quy tắc xét dấu tam thức bậc hai f(x) = ax^2 + bx + c trong cả 3 trường hợp Delta',
          latex: tex`\begin{cases} \Delta < 0 \implies \operatorname{sgn}(f(x)) = \operatorname{sgn}(a), \; \forall x \in \mathbb{R} \\ \Delta = 0 \implies \operatorname{sgn}(f(x)) = \operatorname{sgn}(a), \; \forall x \neq -\frac{b}{2a} \\ \Delta > 0 \implies \text{"Trong khoảng } (x_1, x_2) \text{ TRÁI dấu } a,\text{ ngoài khoảng CÙNG dấu } a\text{"} \end{cases}`,
          note: tex`Điều kiện để $ax^2 + bx + c > 0, \forall x \in \mathbb{R}$ là $\begin{cases} a > 0 \\ \Delta < 0 \end{cases}$ (nếu có dấu $\ge 0$ thì thay bằng $\Delta \le 0$).`
        },
        {
          title: 'Nghiệm phức khi Delta < 0 (Dùng cho Trị riêng phức & PTVP cấp 2!)',
          latex: tex`\Delta = b^2 - 4ac < 0 \implies x_{1,2} = \frac{-b \pm i\sqrt{|\Delta|}}{2a} = \alpha \pm i\beta`,
          note: tex`Lên Toán cao cấp 1 & 2, $\Delta < 0$ không dừng lại ở "vô nghiệm" nữa mà sinh ra cặp nghiệm phức liên hợp $\alpha \pm i\beta$ (nghiệm PTVP dạng $e^{\alpha x}(C_1\cos\beta x + C_2\sin\beta x)$)!`
        }
      ],
      patternRecognition: [
        tex`Tìm trị riêng $\det(A - \lambda I) = \lambda^2 - \operatorname{tr}(A)\lambda + \det(A) = 0$ hoặc nghiệm đặc trưng phương trình vi phân $y'' + py' + qy = 0$.`,
        tex`Xét dấu đạo hàm $y' = ax^2 + bx + c \ge 0$ hoặc tìm miền xác định của $\sqrt{-x^2 + 5x - 6}$, $\ln(x^2 - 4)$.`,
        tex`Phân tích mẫu thức bậc hai $ax^2 + bx + c = a(x - x_1)(x - x_2)$ để khử dạng vô định $\frac{0}{0}$ hoặc tách phân thức hữu tỉ tính tích phân.`
      ],
      patternKeywords: [
        'phuong trinh bac hai', 'delta', 'dinh ly vi-et', 'trong trai ngoai cung', 'xet dau tam thuc bac hai', 'a+b+c=0', 'a(x-x1)(x-x2)'
      ],
      examTips: [
        tex`Khi tính $\Delta = b^2 - 4ac$ mà $b$ âm và $c$ âm (ví dụ $x^2 - 3x - 4 = 0$), hãy viết thật rõ dấu ngoặc: $\Delta = (-3)^2 - 4(1)(-4) = 9 + 16 = 25$ — hai dấu trừ nhân nhau thành dấu **CỘNG**!`,
        tex`Sau khi tìm được 2 nghiệm $x_1, x_2$, luôn bỏ ra **2 giây thử lại bằng Vi-ét**: kiểm tra xem tổng $x_1 + x_2$ có đúng bằng $-\frac{b}{a}$ và tích $x_1 x_2$ có đúng bằng $\frac{c}{a}$ không!`
      ],
      classicMistakes: [
        tex`**Lỗi mất hệ số $a$ kinh điển nhất đại học:** Giải $2x^2 - 5x + 2 = 0$ ra $x_1 = 2, x_2 = \frac{1}{2}$ rồi viết $2x^2 - 5x + 2 = (x - 2)(x - \frac{1}{2})$ — thiếu mất hệ số **$2$** ở đầu! Phải là **$2(x - 2)(x - \frac{1}{2}) = (x - 2)(2x - 1)$**!`,
        tex`Khi $b$ âm (ví dụ $b = -5$), viết $-b$ trong công thức nghiệm thành $-5$ thay vì $-(-5) = +5$!`
      ],
      prerequisiteIds: ['pre-arith-sign-mul', 'pre-arith-frac-common', 'pre-id-square-diff', 'pre-rad-nth-rules', 'pre-eq-linear-ineq'],
      relatedFormulaIds: ['pre-poly-horner-division', 'pre-poly-partial-fractions'],
      workedExamples: [
        {
          id: 'ex-eq-quad-1',
          difficulty: 'trung-binh',
          title: 'Giải phương trình bậc hai, phân tích nhân tử có hệ số a và xét dấu "Trong trái ngoài cùng"',
          problemStatement: tex`Cho tam thức bậc hai $f(x) = -2x^2 + 7x - 3$. Hãy tìm nghiệm của $f(x) = 0$, viết dạng phân tích thành nhân tử của $f(x)$ và giải bất phương trình $f(x) > 0$.`,
          problemLatex: tex`f(x) = -2x^2 + 7x - 3 \implies \begin{cases} f(x) = 0 \\ f(x) = a(x - x_1)(x - x_2) \\ -2x^2 + 7x - 3 > 0 \end{cases}`,
          goalSummary: 'Xác định đúng hệ số a, b, c kèm dấu; tính Delta; tìm hai nghiệm x1, x2 và kiểm tra bằng Vi-ét; tách nhân tử có hệ số a = -2; dùng "Trong trái ngoài cùng" chốt tập nghiệm f(x) > 0.',
          finalAnswerLatex: tex`x_1 = \frac{1}{2},\; x_2 = 3; \quad f(x) = -(2x - 1)(x - 3); \quad f(x) > 0 \iff x \in \left(\frac{1}{2}, 3\right)`,
          steps: [
            {
              stepIndex: 1,
              title: 'Xác định chính xác ba hệ số a, b, c (kèm dấu âm/dương!)',
              actionTag: 'Xác định hệ số a, b, c',
              latex: tex`f(x) = \hlA{-2}x^2 + \hlA{7}x \hlA{- 3} \implies a = \hlR{-2}, \quad b = \hlR{7}, \quad c = \hlR{-3}`,
              transitionLabel: 'Đề bài xuất phát -> Đọc hệ số kèm dấu đứng trước',
              explanation: tex`Đối chiếu với dạng chuẩn $ax^2 + bx + c$: hệ số bậc hai là $a = -2$ (âm!), hệ số bậc nhất là $b = 7$, hệ số tự do là $c = -3$.`,
              narrationText: 'Bước một, đọc chính xác ba hệ số kèm theo dấu đứng trước chúng: a bằng âm 2, b bằng dương 7, và c bằng âm 3.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-eq-quadratic-viet',
                  role: 'primary',
                  whyUsed: 'Xác định hệ số chuẩn của tam thức bậc hai ax^2 + bx + c.',
                  mappings: [
                    { symbolLatex: tex`a`, expressionLatex: tex`-2`, note: 'Hệ số của x^2 (a < 0)' },
                    { symbolLatex: tex`b`, expressionLatex: tex`7`, note: 'Hệ số của x' },
                    { symbolLatex: tex`c`, expressionLatex: tex`-3`, note: 'Hằng số tự do' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Các dấu trừ đứng trước $2x^2$ và số $3$.`,
                whyThisStep: tex`Viết rõ $a, b, c$ ra giấy mất 3 giây nhưng chặn đứng 99% lỗi sai dấu khi tính $\Delta$ và $2a$.`,
                pitfallToAvoid: tex`Đừng bỏ quên dấu trừ mà đọc $a = 2$ hay $c = 3$!`
              }
            },
            {
              stepIndex: 2,
              title: 'Tính biệt thức Delta = b^2 - 4ac và căn bậc hai của Delta',
              actionTag: 'Tính biệt thức Delta',
              latex: tex`\Delta = \hlT{7^2} - 4 \cdot (\hlT{-2}) \cdot (\hlT{-3}) = 49 - \hlT{24} = \hlR{25} > 0 \implies \sqrt{\Delta} = \hlR{5}`,
              transitionLabel: 'Áp dụng Delta = b^2 - 4ac',
              explanation: tex`Tính từng phần: $b^2 = 7^2 = 49$. Ở cụm sau có **ba dấu âm** nhân nhau: $(-4) \cdot (-2) \cdot (-3) = (+8) \cdot (-3) = -24$. Vậy $\Delta = 49 - 24 = 25 > 0$, suy ra $\sqrt{\Delta} = \sqrt{25} = 5$.`,
              narrationText: 'Bước hai, tính biệt thức Đen-ta bằng b bình trừ 4ac: 7 bình phương bằng 49; trừ 4 nhân âm 2 là dương 8, nhân tiếp với âm 3 thành trừ 24. Lấy 49 trừ 24 bằng 25 lớn hơn 0, nên căn Đen-ta bằng 5.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-eq-quadratic-viet',
                  role: 'primary',
                  whyUsed: 'Tính biệt thức Delta = b^2 - 4ac để xét số nghiệm.',
                  mappings: [
                    { symbolLatex: tex`b^2`, expressionLatex: tex`7^2 = 49`, note: 'Bình phương b' },
                    { symbolLatex: tex`-4ac`, expressionLatex: tex`-4(-2)(-3) = -24`, note: '3 dấu âm nhân nhau ra âm' }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-mul',
                  role: 'prerequisite',
                  whyUsed: 'Tích của số lẻ (3) dấu âm mang kết quả âm: (-)(-)(-) = (-).',
                  mappings: [
                    { symbolLatex: tex`(-4)(-2)(-3)`, expressionLatex: tex`-24`, note: 'Đếm số dấu âm: 3 là lẻ => âm' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$\Delta = 25$ là một số chính phương tròn đẹp ($5^2$).`,
                whyThisStep: tex`Trong 95% bài thi đại học, $\Delta$ của đa thức đặc trưng hay mẫu tích phân đều ra số chính phương đẹp; nếu tính ra số lẻ kiểu $73$ hãy kiểm tra lại dấu của $-4ac$ ngay!`,
                pitfallToAvoid: tex`Đếm kỹ số lượng dấu trừ trong $-4 \cdot (-2) \cdot (-3)$: có $3$ dấu trừ nên kết quả là $-24$ chứ không phải $+24$!`
              }
            },
            {
              stepIndex: 3,
              title: 'Tính hai nghiệm phân biệt x1, x2 (chú ý mẫu số 2a = -4!)',
              actionTag: 'Tính hai nghiệm x1, x2',
              latex: tex`x_1 = \frac{-7 - \hlT{5}}{2 \cdot (\hlT{-2})} = \frac{-12}{-4} = \hlR{3}; \qquad x_2 = \frac{-7 + \hlT{5}}{2 \cdot (\hlT{-2})} = \frac{-2}{-4} = \hlR{\frac{1}{2}}`,
              transitionLabel: 'Áp dụng x = (-b ± căn(Delta)) / (2a) với 2a = -4',
              explanation: tex`Mẫu số là $2a = 2 \cdot (-2) = -4$. Nghiệm thứ nhất: $\frac{-7 - 5}{-4} = \frac{-12}{-4} = 3$. Nghiệm thứ hai: $\frac{-7 + 5}{-4} = \frac{-2}{-4} = \frac{1}{2}$.`,
              narrationText: 'Bước ba, thay vào công thức nghiệm với mẫu số 2a bằng âm 4: nghiệm thứ nhất là âm 7 trừ 5 chia âm 4 bằng dương 3; nghiệm thứ hai là âm 7 cộng 5 chia âm 4, rút gọn bằng dương 1 phần 2.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-eq-quadratic-viet',
                  role: 'primary',
                  whyUsed: 'Công thức nghiệm phương trình bậc hai khi Delta > 0.',
                  mappings: [
                    { symbolLatex: tex`-b`, expressionLatex: tex`-7`, note: 'Đối của b = 7' },
                    { symbolLatex: tex`2a`, expressionLatex: tex`2(-2) = -4`, note: 'Mẫu số mang dấu âm' }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-mul',
                  role: 'prerequisite',
                  whyUsed: 'Âm chia âm ra dương: (-12)/(-4) = +3 và (-2)/(-4) = +1/2.',
                  mappings: [
                    { symbolLatex: tex`\frac{-2}{-4}`, expressionLatex: tex`\frac{1}{2}`, note: 'Khử dấu âm và chia cho 2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hệ số $a = -2$ âm nên mẫu số $2a = -4$ cũng âm.`,
                whyThisStep: tex`Tìm được hai mốc nghiệm sắp theo thứ tự tăng dần trên trục số là $\frac{1}{2} < 3$.`,
                pitfallToAvoid: tex`Quên nhân dấu âm dưới mẫu $2a$ (chia cho $+4$ thay vì $-4$) sẽ làm cả hai nghiệm bị ngược dấu thành $-3$ và $-\frac{1}{2}$!`
              }
            },
            {
              stepIndex: 4,
              title: 'Kiểm tra chéo hai nghiệm vừa tìm bằng Định lý Vi-ét',
              actionTag: 'Thử lại bằng Vi-ét',
              latex: tex`x_1 + x_2 = 3 + \frac{1}{2} = \hlR{\frac{7}{2}} = -\frac{7}{-2} = \hlA{-\frac{b}{a}}; \qquad x_1 \cdot x_2 = 3 \cdot \frac{1}{2} = \hlR{\frac{3}{2}} = \frac{-3}{-2} = \hlA{\frac{c}{a}}`,
              transitionLabel: 'Đối chiếu tổng -b/a = 7/2 và tích c/a = 3/2',
              explanation: tex`Kiểm tra nhanh: tổng $3 + \frac{1}{2} = \frac{7}{2}$ khớp hoàn toàn với $-\frac{b}{a} = -\frac{7}{-2} = \frac{7}{2}$; tích $3 \cdot \frac{1}{2} = \frac{3}{2}$ khớp với $\frac{c}{a} = \frac{-3}{-2} = \frac{3}{2}$. Hai nghiệm đúng 100%!`,
              narrationText: 'Bước bốn, kiểm tra chéo bằng định lý Vi-ét: tổng hai nghiệm 3 cộng 1 phần 2 bằng 7 phần 2, khớp với âm b trên a; tích hai nghiệm bằng 3 phần 2, khớp với c trên a. Chắc chắn đúng tuyệt đối!',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-eq-quadratic-viet',
                  role: 'primary',
                  whyUsed: 'Định lý Vi-ét liên hệ tổng và tích hai nghiệm với các hệ số a, b, c.',
                  mappings: [
                    { symbolLatex: tex`-\frac{b}{a}`, expressionLatex: tex`\frac{7}{2}`, note: 'Tổng hai nghiệm' },
                    { symbolLatex: tex`\frac{c}{a}`, expressionLatex: tex`\frac{3}{2}`, note: 'Tích hai nghiệm' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Sau mỗi lần giải phương trình bậc hai.`,
                whyThisStep: tex`Thói quen 3 giây này giúp bạn không bao giờ mang nghiệm sai đi làm tiếp 10 dòng tích phân hay trị riêng phía sau!`,
                pitfallToAvoid: tex`Nhớ công thức tổng có dấu trừ $-\frac{b}{a}$, còn tích giữ nguyên dấu $+\frac{c}{a}$.`
              }
            },
            {
              stepIndex: 5,
              title: 'Phân tích tam thức thành nhân tử a(x - x1)(x - x2) (giữ hệ số a = -2!)',
              actionTag: 'Phân tích thành nhân tử',
              latex: tex`f(x) = \hlA{-2}\left(x - \hlT{\frac{1}{2}}\right)(x - \hlT{3}) = -\left[\hlT{2\left(x - \frac{1}{2}\right)}\right](x - 3) = \hlR{-(2x - 1)(x - 3)}`,
              transitionLabel: 'Áp dụng ax^2 + bx + c = a(x - x1)(x - x2) và nhân số 2 vào ngoặc đầu',
              explanation: tex`Áp dụng $f(x) = a(x - x_1)(x - x_2)$ với **$a = -2$** đứng đầu! Sau đó tách $-2 = -(2)$ rồi nhân số $2$ vào ngoặc $\left(x - \frac{1}{2}\right)$ để khử phân số thành $-(2x - 1)(x - 3)$.`,
              narrationText: 'Bước năm, phân tích tam thức thành nhân tử, bắt buộc viết hệ số a bằng âm 2 ở đầu: âm 2 nhân mở ngoặc x trừ 1 phần 2 nhân x trừ 3. Đưa số 2 nhân vào ngoặc đầu tiên để mất phân số, ta được trừ mở ngoặc 2x trừ 1 nhân x trừ 3.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-eq-quadratic-viet',
                  role: 'primary',
                  whyUsed: 'Công thức phân tích tam thức bậc hai có 2 nghiệm: a(x - x1)(x - x2).',
                  mappings: [
                    { symbolLatex: tex`a`, expressionLatex: tex`-2`, note: 'Hệ số bậc cao nhất bắt buộc giữ lại' },
                    { symbolLatex: tex`x_1, x_2`, expressionLatex: tex`\frac{1}{2}, 3`, note: 'Hai nghiệm vừa tìm' }
                  ]
                },
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Nhân phân phối số 2 vào ngoặc (x - 1/2) = 2x - 1.',
                  mappings: [
                    { symbolLatex: tex`2\left(x - \frac{1}{2}\right)`, expressionLatex: tex`2x - 1`, note: 'Khử mẫu số 2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hệ số bậc cao nhất $a = -2 \neq 1$ và có một nghiệm phân số $\frac{1}{2}$.`,
                whyThisStep: tex`Nhân số $2$ vào ngoặc có phân số $\frac{1}{2}$ biến nó thành đa thức hệ số nguyên $(2x - 1)$ cực đẹp khi tách phân thức tích phân!`,
                pitfallToAvoid: tex`Khi nhân số $2$ vào ngoặc thứ nhất thì **không** nhân thêm một lần nữa vào ngoặc thứ hai $(x - 3)$!`
              }
            },
            {
              stepIndex: 6,
              title: 'Áp dụng quy tắc "Trong trái, ngoài cùng" để giải f(x) > 0',
              actionTag: 'Xét dấu Trong trái ngoài cùng',
              latex: tex`\text{Do } \hlA{a = -2 < 0} \text{ và cần } \hlA{f(x) > 0} \; (\text{TRÁI dấu với } a) \implies \text{Lấy khoảng TRONG } 2 \text{ nghiệm: } \hlR{x \in \left(\frac{1}{2}, 3\right)}`,
              transitionLabel: 'Sắp thứ tự 1/2 < 3 và áp dụng "Trong trái, ngoài cùng"',
              explanation: tex`Xếp hai nghiệm theo thứ tự từ nhỏ đến lớn: $\frac{1}{2} < 3$. Hệ số $a = -2 < 0$ mang dấu **âm**, còn bất phương trình yêu cầu $f(x) > 0$ mang dấu **dương** (tức **trái dấu** với $a$). Theo quy tắc **"Trong trái, ngoài cùng"**, miền trái dấu với $a$ chính là khoảng nằm **bên trong** hai nghiệm: $\frac{1}{2} < x < 3$!`,
              narrationText: 'Bước sáu, xếp hai nghiệm theo thứ tự tăng dần là 1 phần 2 và 3. Vì hệ số a bằng âm 2 mang dấu âm, mà ta cần f(x) lớn hơn 0 tức trái dấu với a, nên theo thần chú Trong trái ngoài cùng, ta lấy khoảng bên trong hai nghiệm là từ 1 phần 2 đến 3.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'pre-eq-quadratic-viet',
                  role: 'primary',
                  whyUsed: 'Định lý xét dấu tam thức bậc hai khi Delta > 0 ("Trong trái, ngoài cùng").',
                  mappings: [
                    { symbolLatex: tex`\operatorname{sgn}(a)`, expressionLatex: tex`-2 < 0 \; (-)` , note: 'Dấu của a là âm' },
                    { symbolLatex: tex`(x_{\min}, x_{\max})`, expressionLatex: tex`\left(\frac{1}{2}, 3\right)`, note: 'Khoảng trong mang dấu (+) trái dấu a' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`So sánh dấu của hệ số $a$ ($-$) với chiều của bất phương trình $> 0$ ($+$): hai dấu ngược nhau $\implies$ **TRÁI** $\implies$ lấy khoảng **TRONG**!`,
                whyThisStep: tex`Ra kết quả ngay lập tức trong 2 giây mà không cần vẽ bảng xét dấu dài dòng; có thể thử $x = 1 \in (\frac{1}{2}, 3)$: $f(1) = -2 + 7 - 3 = 2 > 0$ (Chuẩn!).`,
                pitfallToAvoid: tex`Phải xếp nghiệm **nhỏ đứng trước, lớn đứng sau** $\left(\frac{1}{2}, 3\right)$, tuyệt đối không viết khoảng ngược $\left(3, \frac{1}{2}\right)$! Và vì dấu là $>$ ngặt nên dùng ngoặc tròn, không dùng ngoặc vuông.`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'q-eq-quad-1',
          question: tex`Tập nghiệm của bất phương trình $x^2 - 5x + 6 \le 0$ là:`,
          options: [
            tex`$(-\infty, 2] \cup [3, +\infty)$`,
            tex`$[2, 3]$`,
            tex`$(2, 3)$`,
            tex`$[-3, -2]$`
          ],
          correctIndex: 1,
          explanation: tex`$x^2 - 5x + 6 = 0$ có hai nghiệm $x_1 = 2, x_2 = 3$. Hệ số $a = 1 > 0$, cần $\le 0$ (trái dấu $a$) nên lấy đoạn **trong** hai nghiệm (có ngoặc vuông vì có dấu $=$): $[2, 3]$.`
        },
        {
          id: 'q-eq-quad-2',
          question: tex`Tam thức $3x^2 - 7x + 4$ khi phân tích thành nhân tử có dạng nào sau đây là **đúng**?`,
          options: [
            tex`$(x - 1)\left(x - \frac{4}{3}\right)$`,
            tex`$(x + 1)(3x + 4)$`,
            tex`$(x - 1)(3x - 4)$`,
            tex`$3(x + 1)\left(x - \frac{4}{3}\right)$`
          ],
          correctIndex: 2,
          explanation: tex`Nhẩm $a + b + c = 3 - 7 + 4 = 0 \implies x_1 = 1, x_2 = \frac{4}{3}$. Giữ hệ số $a = 3$: $3(x - 1)\left(x - \frac{4}{3}\right) = (x - 1)(3x - 4)$.`
        }
      ]
    },

    // ==================== 3. CHIA ĐA THỨC & LƯỢC ĐỒ HORNER ====================
    {
      id: 'pre-poly-horner-division',
      kind: 'prerequisite',
      courseId: 'prereq',
      chapterId: 'prereq-ch5-equations-poly',
      order: 3,
      gradeOrigin: 'Toán Lớp 8 & Lớp 11 — Phép chia đa thức, Định lý Bézout & Lược đồ Horner',
      title: 'Chia Đa thức, Định lý Bézout & Lược đồ Horner tách nhân tử (x - x0)',
      shortTitle: 'Chia đa thức & Lược đồ Horner',
      level: 'trung-binh',
      formulaLatex: tex`P(x) = D(x)\cdot Q(x) + R(x) \; (\deg R < \deg D); \qquad P(x_0) = 0 \iff P(x) = (x - x_0)\cdot Q(x)`,
      conditionsLatex: tex`\text{Horner cho } P(x) = a_n x^n + \dots + a_1 x + a_0 \text{ chia } (x - x_0): \quad b_n = a_n, \quad b_{k} = x_0 \cdot b_{k+1} + a_{k}`,
      plainLanguage: tex`Khi gặp phương trình bậc 3, bậc 4 (như đa thức đặc trưng tìm trị riêng ma trận $3\times 3$) hoặc giới hạn dạng $\frac{0}{0}$ của đa thức bậc cao, làm sao hạ bậc về bậc 2?
1. **Bước 1 (Định lý Bézout — Nhẩm 1 nghiệm đẹp $x_0$):** Thử các ước nguyên của hệ số tự do $a_0$ (thường là $\pm 1, \pm 2, \pm 3$). Hễ thay $x_0$ vào mà $P(x_0) = 0$, chắc chắn $P(x)$ chia hết cho $(x - x_0)$!
2. **Bước 2 (Lược đồ Horner — "Đầu rơi, nhân ngang, cộng chéo"):** Xếp tất cả hệ số của $P(x)$ thành 1 hàng ngang (bậc nào **khuyết** bắt buộc ghi số **$0$**!). Hệ số đầu tiên **rơi thẳng** xuống; mỗi ô tiếp theo lấy **nghiệm $x_0$ nhân ngang** với ô vừa tìm được rồi **cộng chéo** với hệ số hàng trên! Ô cuối cùng ra số $0$ nghĩa là bạn đã chia đúng 100%!`,
      miniExampleLatex: tex`P(x) = x^3 - 4x^2 + x + 6: \; P(-1) = -1 - 4 - 1 + 6 = 0 \implies P(x) = (x + 1)(x^2 - 5x + 6)`,
      miniExampleNote: tex`Chú ý dấu: nghiệm là $x_0 = -1$ thì nhân tử tách ra là $(x - (-1)) = (x + 1)$!`,
      variants: [
        {
          title: 'Bảng quy tắc Lược đồ Horner ("Đầu rơi, nhân ngang, cộng chéo") cho bậc 3',
          latex: tex`\begin{array}{c|cccc} & a_3 & a_2 & a_1 & a_0 \\ \hline x_0 & b_3 = a_3 & b_2 = x_0 b_3 + a_2 & b_1 = x_0 b_2 + a_1 & r = x_0 b_1 + a_0 = 0 \end{array} \implies Q(x) = b_3 x^2 + b_2 x + b_1`,
          note: tex`Ba số $b_3, b_2, b_1$ chính là hệ số của thương bậc hai $Q(x)$, còn số cuối cùng $r = P(x_0)$ là số dư!`
        },
        {
          title: 'Chia đa thức lấy phần nguyên + phần dư trước khi tách phân thức tích phân!',
          latex: tex`\deg P(x) \ge \deg D(x) \implies \frac{P(x)}{D(x)} = Q(x) + \frac{R(x)}{D(x)} \quad (\text{với } \deg R < \deg D)`,
          note: tex`**Luật sống còn trong Tích phân hữu tỉ:** Hễ bậc Tử $\ge$ bậc Mẫu (ví dụ $\int \frac{x^3}{x - 1}\,dx$ hay $\int \frac{x^2 + 1}{x^2 - 1}\,dx$), BẮT BUỘC phải chia đa thức lấy phần nguyên $Q(x)$ trước, tuyệt đối không tách phân thức ngay!`
        },
        {
          title: 'Mẹo nhẩm nhanh nghiệm đặc biệt x0 = 1 và x0 = -1 cho đa thức bậc bất kỳ',
          latex: tex`\sum a_k = 0 \implies x_0 = 1 \text{ là nghiệm}; \qquad \sum_{\text{chẵn}} a_k = \sum_{\text{lẻ}} a_k \implies x_0 = -1 \text{ là nghiệm}`,
          note: tex`Tổng tất cả các hệ số bằng $0$ thì chắc chắn có nghiệm $x_0 = 1$ (tách nhân tử $x - 1$)!`
        }
      ],
      patternRecognition: [
        tex`Giải phương trình bậc 3 đa thức đặc trưng $-\lambda^3 + a\lambda^2 + b\lambda + c = 0$ tìm trị riêng của ma trận vuông cấp 3 (Toán cao cấp 1).`,
        tex`Khử dạng vô định $\frac{0}{0}$ khi $x \to x_0$ của phân thức đa thức bậc 3, bậc 4: cả tử và mẫu đều nhận $x_0$ làm nghiệm nên cùng tách được nhân tử $(x - x_0)$ để gạch bỏ!`,
        tex`Tính tích phân phân thức hữu tỉ không thực sự $\int \frac{P(x)}{D(x)}\,dx$ khi $\deg P \ge \deg D$.`
      ],
      patternKeywords: [
        'luoc do horner', 'dau roi nhan ngang cong cheo', 'chia da thuc', 'dinh ly bezout', 'tach nhan tu x - x0', 'phuong trinh bac 3'
      ],
      examTips: [
        tex`**Cảnh báo khuyết bậc:** Ví dụ chia $x^3 - 7x + 6$ (khuyết $x^2$!), khi kẻ bảng Horner **bắt buộc phải điền số $0$** vào cột $x^2$: hàng hệ số là $[1, \; 0, \; -7, \; 6]$. Quên số $0$ này là sai sạch cả bảng!`,
        tex`Trong bài giới hạn $\lim_{x \to 2} \frac{x^3 - 3x - 2}{x^2 - 4}$, bạn **không cần đoán nghiệm** nữa vì đề bài cho $x \to 2$ đã chỉ sẵn nghiệm chính là $x_0 = 2$ rồi! Cứ đưa thẳng $x_0 = 2$ vào bảng Horner là xong!`
      ],
      classicMistakes: [
        tex`Sai dấu nhân tử $(x - x_0)$: tìm được nghiệm $x_0 = 2$ lại viết $(x + 2)Q(x)$, hoặc nghiệm $x_0 = -2$ lại viết $(x - 2)Q(x)$ (nhớ: phải là $x$ **trừ đi** nghiệm $x_0$!).`,
        tex`Quên ghi hệ số $0$ cho các bậc bị khuyết khi lập bảng Horner hoặc đặt phép chia dọc đa thức.`
      ],
      prerequisiteIds: ['pre-arith-sign-add', 'pre-arith-sign-mul', 'pre-alg-distribute-factor', 'pre-eq-quadratic-viet'],
      relatedFormulaIds: ['pre-poly-partial-fractions'],
      workedExamples: [
        {
          id: 'ex-poly-horner-1',
          difficulty: 'trung-binh',
          title: 'Dùng Lược đồ Horner tách nhân tử và giải trọn vẹn phương trình bậc 3 khuyết bậc',
          problemStatement: tex`Phân tích đa thức $P(x) = x^3 - 7x + 6$ thành tích các nhân tử bậc nhất và tìm tất cả các nghiệm của phương trình $P(x) = 0$.`,
          problemLatex: tex`P(x) = x^3 - 7x + 6 = 0`,
          goalSummary: 'Nhẩm nghiệm đặc biệt x0 = 1 (tổng hệ số bằng 0), bổ sung hệ số 0 cho bậc x^2 bị khuyết, chạy lược đồ Horner tìm thương bậc hai rồi phân tích nốt tam thức bậc hai.',
          finalAnswerLatex: tex`P(x) = (x - 1)(x - 2)(x + 3); \quad x \in \{1,\; 2,\; -3\}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Viết đầy đủ các bậc (điền hệ số 0 cho x^2 bị khuyết!) và nhẩm nghiệm x0 = 1',
              actionTag: 'Điền bậc khuyết & nhẩm nghiệm',
              latex: tex`P(x) = \hlA{1}x^3 + \hlM{0x^2} \hlA{- 7}x + \hlA{6}; \qquad P(\hlR{1}) = 1 + 0 - 7 + 6 = \hlR{0} \implies x_0 = \hlR{1}`,
              transitionLabel: 'Đề bài xuất phát -> Chèn +0x^2 và kiểm tra tổng hệ số',
              explanation: tex`Đa thức $x^3 - 7x + 6$ bị **khuyết hạng tử $x^2$**, ta viết rõ thành $1x^3 + 0x^2 - 7x + 6$ (4 hệ số là $1, 0, -7, 6$). Nhận thấy tổng các hệ số $1 + 0 - 7 + 6 = 0$ nên $x_0 = 1$ là một nghiệm đẹp, tức $P(x)$ chia hết cho $(x - 1)$!`,
              narrationText: 'Bước một, phát hiện đa thức bị khuyết bậc hai, ta viết chèn rõ 0 x bình phương để đủ 4 hệ số 1, 0, âm 7, 6. Vì tổng các hệ số 1 cộng 0 trừ 7 cộng 6 bằng 0 nên x không bằng 1 là một nghiệm chắc chắn.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-poly-horner-division',
                  role: 'primary',
                  whyUsed: 'Định lý Bézout & mẹo tổng hệ số bằng 0 suy ra nghiệm x0 = 1.',
                  mappings: [
                    { symbolLatex: tex`(a_3, a_2, a_1, a_0)`, expressionLatex: tex`(1,\; 0,\; -7,\; 6)`, note: 'a2 = 0 (khuyết x^2)' },
                    { symbolLatex: tex`x_0`, expressionLatex: tex`1`, note: 'P(1) = 0 => chia hết cho (x - 1)' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Từ $x^3$ nhảy thẳng xuống $-7x$ mà không thấy $x^2$ đâu!`,
                whyThisStep: tex`Viết số $0x^2$ ra ngay từ dòng đầu tiên giúp bảng Horner ở các bước sau không bị lệch cột.`,
                pitfallToAvoid: tex`Nếu xếp hàng hệ số chỉ có $[1, -7, 6]$ (3 số) thì thương ra bậc 1 thay vì bậc 2 — sai toàn bộ bài toán!`
              }
            },
            {
              stepIndex: 2,
              title: 'Lược đồ Horner cột 1 & cột 2: "Đầu rơi" b3 = 1, rồi "Nhân ngang cộng chéo" tìm b2',
              actionTag: 'Horner: Đầu rơi & cột 2',
              latex: tex`b_3 = a_3 = \hlR{1}; \qquad b_2 = \hlA{x_0}\cdot b_3 + a_2 = \hlT{1 \cdot 1 + 0} = \hlR{1}`,
              transitionLabel: 'Hạ thẳng a3 = 1 xuống; tính b2 = 1.1 + 0',
              explanation: tex`Áp dụng quy tắc **"Đầu rơi, nhân ngang, cộng chéo"** với $x_0 = 1$: hệ số đầu $a_3 = 1$ rơi thẳng xuống thành $b_3 = 1$. Sang cột $x^2$: lấy nghiệm $x_0 = 1$ nhân ngang với $b_3 = 1$ rồi cộng chéo với $a_2 = 0$, được $b_2 = 1 \cdot 1 + 0 = 1$.`,
              narrationText: 'Bước hai, bắt đầu lược đồ Hóc-ne với nghiệm x không bằng 1: hệ số đầu tiên là 1 rơi thẳng xuống làm b3. Ở cột tiếp theo, lấy 1 nhân ngang với 1 rồi cộng chéo với hệ số khuyết 0 ở trên, ta được b2 bằng 1.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-poly-horner-division',
                  role: 'primary',
                  whyUsed: 'Công thức truy hồi Horner cho hệ số b3 và b2.',
                  mappings: [
                    { symbolLatex: tex`b_3 = a_3`, expressionLatex: tex`1`, note: 'Đầu rơi' },
                    { symbolLatex: tex`b_2 = x_0 b_3 + a_2`, expressionLatex: tex`1 \cdot 1 + 0 = 1`, note: 'Nhân ngang cộng chéo cột x^2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hệ số $b_3$ là hệ số của $x^2$ trong đa thức thương, còn $b_2$ là hệ số của $x$.`,
                whyThisStep: tex`Mỗi bước Horner chỉ gồm đúng 1 phép nhân và 1 phép cộng siêu nhẩm.`,
                pitfallToAvoid: tex`Thấy rõ vai trò sống còn của số $a_2 = 0$: nhờ nó mà xuất hiện hạng tử $+1x$ trong đa thức thương!`
              }
            },
            {
              stepIndex: 3,
              title: 'Lược đồ Horner cột 3 & cột 4: Tìm hệ số tự do b1 và kiểm tra số dư r = 0',
              actionTag: 'Horner: Tìm b1 & kiểm tra dư',
              latex: tex`b_1 = \hlA{1} \cdot \hlT{1} + (\hlT{-7}) = \hlR{-6}; \qquad r = \hlA{1} \cdot (\hlT{-6}) + \hlT{6} = \hlR{0} \; (\text{chia hết!})`,
              transitionLabel: 'Tính b1 = 1.1 + (-7) = -6 và số dư r = 1.(-6) + 6 = 0',
              explanation: tex`Sang cột $x$: lấy $x_0 = 1$ nhân ngang với $b_2 = 1$ cộng chéo với $a_1 = -7$, được $b_1 = 1 - 7 = -6$. Ở cột cuối cùng: lấy $1 \cdot (-6) + 6 = 0$ — số dư bằng $0$ chứng tỏ phép chia chính xác tuyệt đối!`,
              narrationText: 'Bước ba, tiếp tục nhân ngang cộng chéo: lấy 1 nhân 1 cộng với âm 7 được b1 bằng âm 6. Ở cột cuối cùng, lấy 1 nhân âm 6 cộng với 6 bằng đúng số dư 0, khẳng định phép chia chính xác 100 phần trăm.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-poly-horner-division',
                  role: 'primary',
                  whyUsed: 'Tính hệ số tự do b1 của thương và kiểm chứng số dư r = P(x0) = 0.',
                  mappings: [
                    { symbolLatex: tex`b_1 = x_0 b_2 + a_1`, expressionLatex: tex`1 \cdot 1 - 7 = -6`, note: 'Hệ số tự do của thương Q(x)' },
                    { symbolLatex: tex`r = x_0 b_1 + a_0`, expressionLatex: tex`1(-6) + 6 = 0`, note: 'Số dư bằng 0' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Ô cuối cùng của bảng Horner phải ra đúng bằng $0$.`,
                whyThisStep: tex`Ô cuối cùng chính là chốt kiểm định tự động: nếu không ra $0$ thì dừng lại soi ngay dấu cộng trừ ở cột trước!`,
                pitfallToAvoid: tex`Chú ý dấu âm của $a_1 = -7$: $1 + (-7) = -6$ chứ không phải $+8$.`
              }
            },
            {
              stepIndex: 4,
              title: 'Viết đa thức P(x) dưới dạng tích (x - 1) nhân với thương bậc hai Q(x)',
              actionTag: 'Tách nhân tử bậc nhất',
              latex: tex`P(x) = (x - \hlA{1})(\hlR{1x^2 + 1x - 6}) = \hlR{(x - 1)(x^2 + x - 6)}`,
              transitionLabel: 'Ghép nhân tử (x - x0) với Q(x) có hệ số (1, 1, -6)',
              explanation: tex`Ba hệ số vừa tìm được $(b_3, b_2, b_1) = (1, 1, -6)$ cho ta đa thức thương bậc hai $Q(x) = x^2 + x - 6$. Vì nghiệm là $x_0 = +1$, nhân tử tách ra là $(x - 1)$.`,
              narrationText: 'Bước bốn, ba số 1, 1 và âm 6 vừa tìm được chính là hệ số của thương bậc hai x bình cộng x trừ 6. Ta tách được P(x) thành tích của x trừ 1 nhân với mở ngoặc x bình cộng x trừ 6.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-poly-horner-division',
                  role: 'primary',
                  whyUsed: 'Biểu diễn P(x) = (x - x0) . (b3 x^2 + b2 x + b1).',
                  mappings: [
                    { symbolLatex: tex`x - x_0`, expressionLatex: tex`x - 1`, note: 'x0 = 1' },
                    { symbolLatex: tex`Q(x)`, expressionLatex: tex`x^2 + x - 6`, note: 'b3=1, b2=1, b1=-6' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Bài toán bậc 3 khó đã hạ xuống thành tam thức bậc 2 quen thuộc $x^2 + x - 6$!`,
                whyThisStep: tex`Đây là khoảnh khắc "phá khóa" mọi phương trình bậc cao.`,
                pitfallToAvoid: tex`Nghiệm dương $x_0 = 1$ thì nhân tử phải là dấu trừ $(x - 1)$, đừng viết nhầm thành $(x + 1)$!`
              }
            },
            {
              stepIndex: 5,
              title: 'Giải tam thức bậc hai Q(x) = x^2 + x - 6 = 0 để tách nốt thành nhân tử',
              actionTag: 'Giải thương bậc hai',
              latex: tex`x^2 + x - 6 = 0: \quad \Delta = 1^2 - 4(1)(-6) = \hlT{25} \implies x_{1,2} = \frac{-1 \pm 5}{2} \implies \hlR{x = 2} \text{ hoặc } \hlR{x = -3}`,
              transitionLabel: 'Tính Delta = 1 + 24 = 25 tìm hai nghiệm còn lại',
              explanation: tex`Xét $x^2 + x - 6 = 0$: $\Delta = 1 - 4(-6) = 1 + 24 = 25 \implies \sqrt{\Delta} = 5$. Hai nghiệm là $\frac{-1 + 5}{2} = 2$ và $\frac{-1 - 5}{2} = -3$.`,
              narrationText: 'Bước năm, giải tiếp tam thức bậc hai x bình cộng x trừ 6 bằng 0: Đen-ta bằng 1 cộng 24 bằng 25, căn Đen-ta bằng 5, cho ta hai nghiệm còn lại là x bằng 2 và x bằng âm 3.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'pre-eq-quadratic-viet',
                  role: 'prerequisite',
                  whyUsed: 'Giải phương trình bậc hai x^2 + x - 6 = 0.',
                  mappings: [
                    { symbolLatex: tex`\Delta`, expressionLatex: tex`1^2 - 4(1)(-6) = 25`, note: 'Hai nghiệm thực phân biệt' },
                    { symbolLatex: tex`x_1, x_2`, expressionLatex: tex`2, -3`, note: 'Tổng = -1, Tích = -6 (khớp Vi-ét!)' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tam thức bậc hai có hệ số $a = 1$, tổng hai nghiệm bằng $-1$ và tích bằng $-6$ ($2$ và $-3$).`,
                whyThisStep: tex`Tìm nốt hai nghiệm còn lại để tách triệt để thành 3 nhân tử bậc nhất.`,
                pitfallToAvoid: tex`Kiểm tra nhanh Vi-ét: $2 + (-3) = -1 = -b/a$ và $2 \cdot (-3) = -6 = c/a$, chuẩn!`
              }
            },
            {
              stepIndex: 6,
              title: 'Viết dạng phân tích nhân tử hoàn chỉnh và kết luận tập nghiệm',
              actionTag: 'Kết luận nhân tử & nghiệm',
              latex: tex`P(x) = \hlR{(x - 1)(x - 2)(x + 3)} = 0 \iff x \in \hlR{\{1,\; 2,\; -3\}}`,
              transitionLabel: 'Thay x^2 + x - 6 = (x - 2)(x - (-3)) = (x - 2)(x + 3)',
              explanation: tex`Với hai nghiệm $2$ và $-3$ (hệ số $a = 1$), ta có $x^2 + x - 6 = (x - 2)(x - (-3)) = (x - 2)(x + 3)$. Vậy $P(x) = (x - 1)(x - 2)(x + 3)$ và phương trình có đủ 3 nghiệm $x \in \{1, 2, -3\}$.`,
              narrationText: 'Bước sáu, nghiệm 2 cho nhân tử x trừ 2, còn nghiệm âm 3 đổi dấu thành nhân tử x cộng 3. Vậy đa thức phân tích hoàn chỉnh thành x trừ 1, nhân x trừ 2, nhân x cộng 3, với ba nghiệm là 1, 2 và âm 3.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-eq-quadratic-viet',
                  role: 'prerequisite',
                  whyUsed: 'Phân tích x^2 + x - 6 = 1(x - 2)(x - (-3)) = (x - 2)(x + 3).',
                  mappings: [
                    { symbolLatex: tex`x - (-3)`, expressionLatex: tex`x + 3`, note: 'Trừ của âm 3 thành cộng 3' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Nhân nhẩm 3 hằng số tự do ở cuối mỗi ngoặc: $(-1) \cdot (-2) \cdot (+3) = +6$, khớp đúng hệ số tự do $+6$ của đề bài!`,
                whyThisStep: tex`Mẹo nhân các số đuôi $(-1)(-2)(+3) = +6$ giúp kiểm tra dấu của cả 3 ngoặc trong 1 giây!`,
                pitfallToAvoid: tex`Chú ý nghiệm âm $x = -3$ sinh ra ngoặc dấu cộng $(x + 3)$.`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'q-poly-horner-1',
          question: tex`Khi lập bảng lược đồ Horner để chia đa thức $P(x) = 2x^3 - 5x + 3$ cho $(x - 1)$, hàng hệ số đầu tiên phải viết theo thứ tự nào?`,
          options: [
            tex`$2, \quad -5, \quad 3$`,
            tex`$2, \quad 0, \quad -5, \quad 3$`,
            tex`$2, \quad -5, \quad 0, \quad 3$`,
            tex`$2, \quad 1, \quad -5, \quad 3$`
          ],
          correctIndex: 1,
          explanation: tex`Đa thức $2x^3 - 5x + 3 = 2x^3 + 0x^2 - 5x + 3$ bị khuyết bậc $x^2$, nên bắt buộc phải điền số $0$ ở vị trí hệ số của $x^2$: $2, \; 0, \; -5, \; 3$.`
        },
        {
          id: 'q-poly-horner-2',
          question: tex`Biết đa thức $P(x) = x^3 + 2x^2 - 5x - 6$ nhận $x_0 = 2$ làm nghiệm. Thương $Q(x)$ khi chia $P(x)$ cho $(x - 2)$ là:`,
          options: [
            tex`$x^2 + 4x + 3$`,
            tex`$x^2 - 4x + 3$`,
            tex`$x^2 + 2x - 3$`,
            tex`$x^2 + 4x - 3$`
          ],
          correctIndex: 0,
          explanation: tex`Chạy Horner với $x_0 = 2$ trên $[1, 2, -5, -6]$: đầu rơi $b_3 = 1$; $b_2 = 2\cdot 1 + 2 = 4$; $b_1 = 2\cdot 4 + (-5) = 3$; dư $r = 2\cdot 3 - 6 = 0$. Vậy $Q(x) = x^2 + 4x + 3$.`
        }
      ]
    },

    // ==================== 4. TÁCH PHÂN THỨC HỮU TỈ ====================
    {
      id: 'pre-poly-partial-fractions',
      kind: 'prerequisite',
      courseId: 'prereq',
      chapterId: 'prereq-ch5-equations-poly',
      order: 4,
      gradeOrigin: 'Đại số nâng cao & Giải tích 1 — Tích phân phân thức hữu tỉ & Biến đổi Laplace ngược',
      title: 'Tách Phân thức Hữu tỉ thành Phân thức Đơn giản (Hệ số bất định & Che nghiệm Heaviside)',
      shortTitle: 'Tách phân thức hữu tỉ',
      level: 'nang-cao',
      formulaLatex: tex`\frac{P(x)}{(x - a)(x - b)} = \frac{A}{x - a} + \frac{B}{x - b} \quad (a \neq b, \; \deg P < 2) \implies A = \left.\frac{P(x)}{x - b}\right|_{x = a}, \; B = \left.\frac{P(x)}{x - a}\right|_{x = b}`,
      conditionsLatex: tex`\text{Điều kiện tiên quyết: } \deg P(x) < \deg D(x) \; (\text{nếu } \deg P \ge \deg D \text{ phải chia đa thức lấy phần nguyên trước!})`,
      plainLanguage: tex`Ở cấp 2 bạn học **quy đồng** gộp hai phân thức nhỏ $\frac{2}{x-1} + \frac{3}{x+2}$ thành một phân thức to $\frac{5x+1}{(x-1)(x+2)}$. Lên đại học, để tính nguyên hàm $\int \frac{5x+1}{(x-1)(x+2)}\,dx$, tính tổng chuỗi viễn vọng $\sum u_n$, hay tìm biến đổi Laplace ngược $\mathcal{L}^{-1}\{F(s)\}$, bạn bắt buộc phải đi **ngược chiều quy đồng**: xé phân thức mẫu phức tạp ra thành tổng các phân thức đơn giản $\frac{A}{x - a}$!
Tuyệt chiêu **"Che tay Heaviside"** cho nghiệm đơn $(x - a)$: muốn tìm nhanh hệ số $A$ trên đầu $(x - a)$ trong 3 giây, chỉ cần lấy ngón tay **che mất $(x - a)$** ở mẫu phân thức gốc rồi **thay $x = a$** vào toàn bộ phần còn lại!`,
      miniExampleLatex: tex`\frac{1}{x(x + 1)} = \frac{A}{x} + \frac{B}{x + 1}: \quad A = \left.\frac{1}{x + 1}\right|_{x=0} = 1, \quad B = \left.\frac{1}{x}\right|_{x=-1} = -1 \implies \frac{1}{x(x+1)} = \frac{1}{x} - \frac{1}{x+1}`,
      miniExampleNote: tex`Che $x$ thay $x = 0$ ra $A = 1$; che $(x + 1)$ thay $x = -1$ ra $B = -1$ — xong trong 3 giây không cần giải hệ phương trình!`,
      variants: [
        {
          title: 'Dạng 2: Mẫu có nghiệm bội (x - a)^k (Phải rải đủ bậc từ 1 lên đến k!)',
          latex: tex`\frac{P(x)}{(x - a)^2(x - b)} = \frac{A_1}{x - a} + \frac{A_2}{(x - a)^2} + \frac{B}{x - b}`,
          note: tex`Với nghiệm kép $(x - a)^2$, bắt buộc phải có **cả hai phân thức** $\frac{A_1}{x - a}$ VÀ $\frac{A_2}{(x - a)^2}$ (rất nhiều bạn quên mất hạng tử bậc nhất $\frac{A_1}{x - a}$!).`
        },
        {
          title: 'Dạng 3: Mẫu có nhân tử bậc hai vô nghiệm thực (Delta < 0) -> Tử phải là BẬC NHẤT Mx + N!',
          latex: tex`\frac{P(x)}{(x - a)(x^2 + px + q)} = \frac{A}{x - a} + \frac{Mx + N}{x^2 + px + q} \quad (\text{với } p^2 - 4q < 0)`,
          note: tex`Mẫu bậc 1 thì tử là hằng số $A$; mẫu bậc 2 vô nghiệm thực (như $x^2 + 1, x^2 + x + 1$) thì tử **bắt buộc có dạng bậc nhất $Mx + N$**!`
        },
        {
          title: 'Phương pháp Hệ số bất định tổng quát (Quy đồng khử mẫu rồi đồng nhất hệ số / thay giá trị đẹp)',
          latex: tex`P(x) \equiv A(x - b) + B(x - a), \; \forall x \in \mathbb{R}`,
          note: tex`Đẳng thức đa thức đúng với mọi $x$, nên bạn vừa có thể **thay các nghiệm $x = a, x = b$**, vừa có thể thay số đẹp $x = 0, x = 1$ hoặc so sánh hệ số của $x^k$ hai vế!`
        }
      ],
      patternRecognition: [
        tex`Tính nguyên hàm / tích phân hàm phân thức hữu tỉ $\int \frac{P(x)}{D(x)}\,dx$ trong Giải tích 1 (đưa về $\ln|x - a|$, $-\frac{1}{x - a}$ và $\arctan$).`,
        tex`Tính tổng hữu hạn hoặc chuỗi số vô hạn dạng $\sum_{n=1}^{\infty} \frac{1}{(n + 1)(n + 2)}$ (tách phân thức để triệt tiêu dây chuyền Telescoping!).`,
        tex`Tìm biến đổi Laplace ngược $\mathcal{L}^{-1}\left\{\frac{s + 3}{(s - 1)(s + 2)}\right\}$ khi giải phương trình vi phân ở Toán cao cấp 2.`
      ],
      patternKeywords: [
        'tach phan thuc huu ti', 'he so bat dinh', 'che nghiem heaviside', 'A/(x-a) + B/(x-b)', 'tich phan ham huu ti', 'laplace nguoc'
      ],
      examTips: [
        tex`**Luôn kiểm tra bậc trước tiên ($\deg\text{Tử}$ so với $\deg\text{Mẫu}$):** Ví dụ gặp $\frac{x^2}{x^2 - 1}$ mà đặt ngay $\frac{A}{x - 1} + \frac{B}{x + 1}$ là **SAI 100%** (vì vế phải quy đồng lên chỉ ra bậc 1 trên tử, không bao giờ bằng $x^2$ được!). Phải tách $1 + \frac{1}{x^2 - 1}$ trước!`,
        tex`Khi mẫu vừa có nghiệm đơn vừa có nghiệm kép hoặc bậc hai vô nghiệm như $\frac{2x+1}{(x-1)(x^2+1)} = \frac{A}{x-1} + \frac{Mx+N}{x^2+1}$: hãy **kết hợp cả 2 chiêu** — dùng Che tay tìm ngay $A = \frac{2(1)+1}{1^2+1} = \frac{3}{2}$, rồi thay $x = 0$ và so sánh hệ số $x^2$ là ra $M, N$ trong 10 giây!`
      ],
      classicMistakes: [
        tex`Quên chia đa thức khi bậc Tử bằng hoặc lớn hơn bậc Mẫu ($\deg P \ge \deg D$).`,
        tex`Đặt tử số là hằng số $\frac{B}{x^2 + 1}$ thay vì bậc nhất $\frac{Mx + N}{x^2 + 1}$ cho nhân tử bậc hai vô nghiệm thực (thiếu $Mx$ sẽ dẫn đến hệ phương trình vô nghiệm!).`,
        tex`Thiếu phân thức $\frac{A_1}{x - a}$ khi mẫu có nghiệm kép $(x - a)^2$.`
      ],
      prerequisiteIds: ['pre-arith-frac-common', 'pre-alg-distribute-factor', 'pre-eq-linear-ineq', 'pre-eq-quadratic-viet', 'pre-poly-horner-division'],
      relatedFormulaIds: ['pre-int-basic-table', 'pre-seq-power-sums'],
      workedExamples: [
        {
          id: 'ex-poly-partial-1',
          difficulty: 'trung-binh',
          title: 'Phân tích mẫu bậc hai và tách phân thức hữu tỉ bằng phương pháp Che nghiệm & Đồng nhất đa thức',
          problemStatement: tex`Hãy tách phân thức hữu tỉ $R(x) = \frac{5x - 1}{x^2 - x - 2}$ thành tổng của hai phân thức bậc nhất đơn giản (bước cốt lõi để tính nguyên hàm $\int \frac{5x - 1}{x^2 - x - 2}\,dx$).`,
          problemLatex: tex`R(x) = \frac{5x - 1}{x^2 - x - 2}`,
          goalSummary: 'Kiểm tra bậc tử < bậc mẫu, phân tích mẫu số thành tích (x - 2)(x + 1), lập dạng A/(x - 2) + B/(x + 1), quy đồng tử số và thay nghiệm đặc biệt (che nghiệm) tìm A, B rồi kiểm tra lại.',
          finalAnswerLatex: tex`\frac{5x - 1}{x^2 - x - 2} = \frac{3}{x - 2} + \frac{2}{x + 1}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Kiểm tra bậc Tử < bậc Mẫu và phân tích mẫu thức bậc hai thành nhân tử',
              actionTag: 'Kiểm tra bậc & tách mẫu',
              latex: tex`\deg(5x - 1) = 1 < \deg(x^2 - x - 2) = 2; \qquad \hlT{x^2 - x - 2} = \hlR{(x - 2)(x + 1)}`,
              transitionLabel: 'Đề bài xuất phát -> Mẫu có a - b + c = 1 - (-1) - 2 = 0 => nghiệm x = -1, x = 2',
              explanation: tex`Trước hết kiểm tra bậc: tử bậc $1$ nhỏ hơn mẫu bậc $2$ nên đây là phân thức thực sự (không cần chia đa thức). Xét mẫu $x^2 - x - 2 = 0$: có $a - b + c = 1 - (-1) - 2 = 0$ nên có 2 nghiệm đơn $x_1 = -1$ và $x_2 = -\frac{-2}{1} = 2$. Do hệ số $a = 1$, mẫu phân tích thành $(x - 2)(x + 1)$.`,
              narrationText: 'Bước một, kiểm tra thấy bậc tử bằng 1 nhỏ hơn bậc mẫu bằng 2 nên tách trực tiếp được. Nhẩm nghiệm mẫu số x bình trừ x trừ 2 bằng 0 được hai nghiệm đơn là 2 và âm 1, do đó mẫu phân tích thành x trừ 2 nhân x cộng 1.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-poly-partial-fractions',
                  role: 'primary',
                  whyUsed: 'Kiểm tra điều kiện tiên quyết bậc tử < bậc mẫu trước khi tách.',
                  mappings: [
                    { symbolLatex: tex`\deg P < \deg D`, expressionLatex: tex`1 < 2`, note: 'Phân thức hữu tỉ thực sự' }
                  ]
                },
                {
                  formulaId: 'pre-eq-quadratic-viet',
                  role: 'prerequisite',
                  whyUsed: 'Nhẩm nghiệm a - b + c = 0 và phân tích mẫu thành (x - 2)(x + 1).',
                  mappings: [
                    { symbolLatex: tex`x_1, x_2`, expressionLatex: tex`2,\; -1`, note: 'Tích = -2, Tổng = 1' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mẫu số là đa thức bậc 2 chưa ở dạng tích.`,
                whyThisStep: tex`Chỉ khi mẫu số đã phân tích triệt để thành các nhân tử bậc nhất / bậc hai vô nghiệm thì mới định dạng đúng khung tách phân thức!`,
                pitfallToAvoid: tex`Kiểm tra nhanh nhân ngược $(x - 2)(x + 1) = x^2 + x - 2x - 2 = x^2 - x - 2$, khớp dấu 100%!`
              }
            },
            {
              stepIndex: 2,
              title: 'Thiết lập khung tách phân thức với hai hệ số bất định A và B',
              actionTag: 'Lập khung hệ số bất định',
              latex: tex`\frac{5x - 1}{(x - 2)(x + 1)} = \hlA{\frac{A}{x - 2}} + \hlA{\frac{B}{x + 1}}`,
              transitionLabel: 'Mỗi nghiệm đơn ở mẫu ứng với 1 hằng số trên tử',
              explanation: tex`Vì mẫu gồm hai nhân tử bậc nhất đơn phân biệt $(x - 2)$ và $(x + 1)$, phân thức tách thành tổng $\frac{A}{x - 2} + \frac{B}{x + 1}$ với $A, B$ là hai hằng số thực cần tìm.`,
              narrationText: 'Bước hai, vì mẫu số là tích của hai nhân tử bậc nhất nghiệm đơn phân biệt, ta thiết lập khung tách bằng A phần x trừ 2 cộng với B phần x cộng 1.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-poly-partial-fractions',
                  role: 'primary',
                  whyUsed: 'Khung tách chuẩn cho hai nhân tử bậc nhất nghiệm đơn.',
                  mappings: [
                    { symbolLatex: tex`x - a`, expressionLatex: tex`x - 2`, note: 'a = 2, hệ số A' },
                    { symbolLatex: tex`x - b`, expressionLatex: tex`x + 1`, note: 'b = -1, hệ số B' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hai ngoặc bậc nhất khác nhau $(x - 2)$ và $(x + 1)$ mũ $1$.`,
                whyThisStep: tex`Sau khi tìm được $A, B$, nguyên hàm lập tức ra $A\ln|x - 2| + B\ln|x + 1| + C$!`,
                pitfallToAvoid: tex`Tử của mỗi phân thức thành phần chỉ là hằng số $A, B$ (bậc 0), không viết $Ax$!`
              }
            },
            {
              stepIndex: 3,
              title: 'Quy đồng vế phải và đồng nhất hai đa thức tử số',
              actionTag: 'Đồng nhất hai tử số',
              latex: tex`5x - 1 \equiv \hlR{A(x + 1)} + \hlR{B(x - 2)}, \quad \forall x \in \mathbb{R}`,
              transitionLabel: 'Nhân cả hai vế với mẫu chung (x - 2)(x + 1)',
              explanation: tex`Quy đồng vế phải lên mẫu chung $(x - 2)(x + 1)$ thì tử số vế phải là $A(x + 1) + B(x - 2)$. Để hai phân thức đồng nhất bằng nhau, hai đa thức tử số phải bằng nhau với mọi $x \in \mathbb{R}$.`,
              narrationText: 'Bước ba, nhân cả hai vế với mẫu chung x trừ 2 nhân x cộng 1 để đồng nhất hai đa thức tử số: 5x trừ 1 luôn bằng A nhân mở ngoặc x cộng 1, cộng B nhân mở ngoặc x trừ 2 với mọi x.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Quy đồng A/(x - 2) + B/(x + 1) về mẫu chung (x - 2)(x + 1).',
                  mappings: [
                    { symbolLatex: tex`\frac{A}{u} + \frac{B}{v}`, expressionLatex: tex`\frac{A(x+1) + B(x-2)}{(x-2)(x+1)}`, note: 'Nhân chéo tử với mẫu kia' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đồng nhất thức đa thức $5x - 1 \equiv A(x + 1) + B(x - 2)$ đúng với **mọi giá trị $x$** (kể cả tại $x = 2$ và $x = -1$ do tính liên tục của đa thức!).`,
                whyThisStep: tex`Không cần nhân bung $Ax + A + Bx - 2B$ để giải hệ 2 ẩn! Giữ nguyên dạng ngoặc này giúp thay nghiệm triệt tiêu tìm thẳng từng chữ trong 1 dòng!`,
                pitfallToAvoid: tex`Chú ý nhân chéo đúng cặp: $A$ đi với $(x + 1)$ và $B$ đi với $(x - 2)$.`
              }
            },
            {
              stepIndex: 4,
              title: 'Thay x = 2 (tương đương Che nghiệm x - 2) để triệt tiêu B, tìm ngay A',
              actionTag: 'Thay x = 2 tìm A (Heaviside)',
              latex: tex`\text{Thay } \hlA{x = 2}: \quad 5(\hlT{2}) - 1 = A(\hlT{2} + 1) + \hlC{B(2 - 2)} \implies 9 = 3A \implies A = \frac{9}{3} = \hlR{3}`,
              transitionLabel: 'Chọn x = 2 làm ngoặc (x - 2) = 0 để khử B',
              explanation: tex`Chọn thông minh $x = 2$: ngoặc $(2 - 2) = 0$ làm biến mất hoàn toàn $B$! Vế trái bằng $5(2) - 1 = 9$, vế phải bằng $A(2 + 1) = 3A$, suy ra $A = \frac{9}{3} = 3$. (Lưu ý: $\frac{5(2) - 1}{2 + 1} = \frac{9}{3} = 3$ chính là công thức **Che tay Heaviside**!).`,
              narrationText: 'Bước bốn, chọn thay x bằng 2 để ngoặc x trừ 2 bằng 0 làm triệt tiêu hoàn toàn B. Vế trái là 5 nhân 2 trừ 1 bằng 9; vế phải là A nhân 3 bằng 3A. Chia hai vế cho 3 ta tìm được ngay A bằng 3.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-poly-partial-fractions',
                  role: 'primary',
                  whyUsed: 'Kỹ thuật che nghiệm Heaviside / thay nghiệm đơn x = a = 2 để tìm trực tiếp A.',
                  mappings: [
                    { symbolLatex: tex`A = \left.\frac{P(x)}{x - b}\right|_{x=a}`, expressionLatex: tex`\frac{5(2) - 1}{2 + 1} = \frac{9}{3} = 3`, note: 'Che (x - 2) và thay x = 2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Ngoặc $(x - 2)$ đi kèm ẩn $B$ sẽ bằng $0$ khi $x = 2$.`,
                whyThisStep: tex`Biến hệ phương trình 2 ẩn thành phương trình 1 ẩn $3A = 9$ giải nhẩm trong 2 giây!`,
                pitfallToAvoid: tex`Tính cẩn thận vế trái $5 \cdot 2 - 1 = 9$ trước khi chia cho $3$.`
              }
            },
            {
              stepIndex: 5,
              title: 'Thay x = -1 (tương đương Che nghiệm x + 1) để triệt tiêu A, tìm ngay B',
              actionTag: 'Thay x = -1 tìm B (Heaviside)',
              latex: tex`\text{Thay } \hlA{x = -1}: \quad 5(\hlT{-1}) - 1 = \hlC{A(-1 + 1)} + B(\hlT{-1} - 2) \implies -6 = -3B \implies B = \frac{-6}{-3} = \hlR{2}`,
              transitionLabel: 'Chọn x = -1 làm ngoặc (x + 1) = 0 để khử A',
              explanation: tex`Chọn tiếp $x = -1$: ngoặc $(-1 + 1) = 0$ làm triệt tiêu $A$! Vế trái bằng $5(-1) - 1 = -5 - 1 = -6$; vế phải bằng $B(-1 - 2) = -3B$. Suy ra $B = \frac{-6}{-3} = 2$.`,
              narrationText: 'Bước năm, chọn thay x bằng âm 1 để ngoặc x cộng 1 bằng 0 làm triệt tiêu A. Vế trái là 5 nhân âm 1 trừ 1 bằng âm 6; vế phải là B nhân mở ngoặc âm 1 trừ 2, tức âm 3 B. Lấy âm 6 chia âm 3 ta được B bằng dương 2.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-poly-partial-fractions',
                  role: 'primary',
                  whyUsed: 'Che nghiệm (x + 1) và thay x = b = -1 để tìm trực tiếp B.',
                  mappings: [
                    { symbolLatex: tex`B = \left.\frac{P(x)}{x - a}\right|_{x=b}`, expressionLatex: tex`\frac{5(-1) - 1}{-1 - 2} = \frac{-6}{-3} = 2`, note: 'Che (x + 1) và thay x = -1' }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-mul',
                  role: 'prerequisite',
                  whyUsed: 'Âm chia âm ra dương: (-6) / (-3) = +2.',
                  mappings: [
                    { symbolLatex: tex`\frac{-6}{-3}`, expressionLatex: tex`2`, note: 'Khử hai dấu âm' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Ngoặc $(x + 1)$ bằng $0$ tại nghiệm **âm** $x = -1$ (không phải $+1$!).`,
                whyThisStep: tex`Tìm thẳng $B = 2$ mà không phụ thuộc vào giá trị của $A$ (kể cả lỡ tính sai $A$ thì $B$ vẫn đúng độc lập!).`,
                pitfallToAvoid: tex`Khi thay $x = -1$ vào $(x - 2)$ phải ra $-1 - 2 = -3$, đừng cộng nhầm thành $-1$ hay $+1$!`
              }
            },
            {
              stepIndex: 6,
              title: 'Thay A = 3, B = 2 vào khung phân thức và thử lại nhanh tại x = 0',
              actionTag: 'Kết luận & kiểm chứng',
              latex: tex`\frac{5x - 1}{x^2 - x - 2} = \hlR{\frac{3}{x - 2} + \frac{2}{x + 1}} \qquad \left(\text{Thử } x = 0: \; \frac{-1}{-2} = \frac{1}{2} = \frac{3}{-2} + \frac{2}{1}\;\checkmark\right)`,
              transitionLabel: 'Ráp A = 3, B = 2 và kiểm tra chéo tại x = 0',
              explanation: tex`Thay $A = 3$ và $B = 2$ vào khung ở bước 2, ta được $\frac{3}{x - 2} + \frac{2}{x + 1}$. Thử nhanh tại $x = 0$: vế trái $= \frac{-1}{-2} = \frac{1}{2}$; vế phải $= -\frac{3}{2} + 2 = \frac{1}{2}$ — khớp tuyệt đối 100%!`,
              narrationText: 'Bước sáu, thay A bằng 3 và B bằng 2 vào khung ban đầu, ta được kết quả hoàn chỉnh là 3 phần x trừ 2 cộng với 2 phần x cộng 1. Thử lại nhanh với x bằng 0 thấy hai vế đều bằng 1 phần 2, khớp tuyệt đối!',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-poly-partial-fractions',
                  role: 'primary',
                  whyUsed: 'Hoàn tất biểu diễn phân thức hữu tỉ thành tổng phân thức đơn giản.',
                  mappings: [
                    { symbolLatex: tex`A, B`, expressionLatex: tex`3, 2`, note: 'Hai hệ số đã kiểm chứng' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Sau khi tách xong phân thức, luôn tồn tại một giá trị siêu dễ như $x = 0$ (miễn không làm mẫu bằng $0$) để kiểm tra!`,
                whyThisStep: tex`Trong bài tích phân dài, chỉ cần sai một dấu của $A$ hoặc $B$ là sai toàn bộ kết quả $\ln$ phía sau; thử $x = 0$ mất 2 giây bảo hành điểm tuyệt đối!`,
                pitfallToAvoid: tex`Đừng gắn nhầm chỗ $A$ và $B$: $A = 3$ phải nằm trên $(x - 2)$, còn $B = 2$ phải nằm trên $(x + 1)$!`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'q-poly-partial-1',
          question: tex`Khi tách phân thức $\frac{3x^2 + 1}{(x - 1)^2(x^2 + 4)}$ thành tổng các phân thức đơn giản (chưa cần tính hệ số), dạng khung nào sau đây là **ĐÚNG**?`,
          options: [
            tex`$\frac{A}{(x - 1)^2} + \frac{B}{x^2 + 4}$`,
            tex`$\frac{A}{x - 1} + \frac{B}{(x - 1)^2} + \frac{C}{x^2 + 4}$`,
            tex`$\frac{A}{x - 1} + \frac{B}{(x - 1)^2} + \frac{Mx + N}{x^2 + 4}$`,
            tex`$\frac{Ax + B}{(x - 1)^2} + \frac{M}{x^2 + 4}$`
          ],
          correctIndex: 2,
          explanation: tex`Bậc tử ($2$) < bậc mẫu ($4$); nghiệm kép $(x - 1)^2$ cần đủ 2 phân thức $\frac{A}{x-1} + \frac{B}{(x-1)^2}$; còn nhân tử bậc hai vô nghiệm thực $(x^2 + 4)$ bắt buộc có tử bậc nhất $\frac{Mx + N}{x^2 + 4}$.`
        },
        {
          id: 'q-poly-partial-2',
          question: tex`Dùng quy tắc che nghiệm Heaviside cho $\frac{x + 5}{(x - 1)(x + 2)} = \frac{A}{x - 1} + \frac{B}{x + 2}$, cặp hệ số $(A, B)$ bằng:`,
          options: [
            tex`$A = 2, \; B = -1$`,
            tex`$A = 2, \; B = 1$`,
            tex`$A = -2, \; B = 1$`,
            tex`$A = 3, \; B = -2$`
          ],
          correctIndex: 0,
          explanation: tex`Che $(x - 1)$ thay $x = 1$: $A = \frac{1 + 5}{1 + 2} = \frac{6}{3} = 2$. Che $(x + 2)$ thay $x = -2$: $B = \frac{-2 + 5}{-2 - 1} = \frac{3}{-3} = -1$.`
        }
      ]
    }
  ];

  if (typeof window !== 'undefined' && window.MathRegistry) {
    window.MathRegistry.registerFormulas(FORMULAS);
  }
})();
