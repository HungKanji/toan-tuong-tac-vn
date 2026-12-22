(function () {
  'use strict';
  const tex = String.raw;

  const FORMULAS = [
    // ==================== 1. QUY TẮC ĐẠO HÀM TỔNG, HIỆU, TÍCH, THƯƠNG ====================
    {
      id: 'pre-deriv-rules',
      kind: 'prerequisite',
      courseId: 'prereq',
      chapterId: 'prereq-ch6-basic-calc',
      order: 1,
      gradeOrigin: 'Toán Lớp 11 — Các quy tắc tính đạo hàm',
      title: 'Quy tắc Đạo hàm: Tổng, Hiệu, Hằng số nhân, Tích (uv)\' và Thương (u/v)\'',
      shortTitle: 'Quy tắc đạo hàm (uv)\' & (u/v)\'',
      level: 'co-ban',
      formulaLatex: tex`(u \pm v)' = u' \pm v', \quad (k\cdot u)' = k\cdot u', \quad (u\cdot v)' = u'v + uv', \quad \left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}`,
      conditionsLatex: tex`u = u(x),\; v = v(x) \text{ khả vi}; \quad k = \text{const} \implies (k)' = 0; \quad \text{với } \left(\frac{u}{v}\right)' \text{ cần } v(x) \neq 0`,
      plainLanguage: tex`Đạo hàm đối xử cực kỳ dễ chịu với **phép cộng, phép trừ và hằng số nhân**: cứ tách rời từng cái ra đạo hàm, hằng số nhân $k$ kéo thẳng ra ngoài, còn hằng số đứng lẻ một mình $(C)' = 0$ biến mất! Nhưng với **phép nhân và phép chia chứa biến $x$**, TUYỆT ĐỐI CẤM đạo hàm riêng lẻ kiểu $(uv)' = u'v'$ hay $(\frac{u}{v})' = \frac{u'}{v'}$! Hãy đọc câu thần chú chia lượt công bằng:
- **Đạo hàm Tích $(uv)'$:** *"Anh trước đạo hàm nhân anh sau giữ nguyên, **CỘNG** anh trước giữ nguyên nhân anh sau đạo hàm"* ($u'v + uv'$).
- **Đạo hàm Thương $(\frac{u}{v})'$:** *"Tử phẩy nhân mẫu **TRỪ** tử nhân mẫu phẩy, tất cả chia **mẫu bình phương**"* ($\frac{u'v - uv'}{v^2}$ — thứ tự tử phẩy đứng trước là bất khả xâm phạm!).`,
      miniExampleLatex: tex`(5x^3 - 7)' = 5(x^3)' - (7)' = 15x^2; \qquad (x \cdot e^x)' = (x)'e^x + x(e^x)' = 1\cdot e^x + x e^x = (1 + x)e^x`,
      miniExampleNote: tex`Số $5$ nhân với $x^3$ thì giữ lại, còn số $-7$ đứng một mình không dính $x$ nên đạo hàm bằng $0$!`,
      variants: [
        {
          title: 'Hệ quả siêu nhanh cho Nghịch đảo (k / v)\' (Tử số là hằng số k!)',
          latex: tex`\left(\frac{1}{v}\right)' = -\frac{v'}{v^2}; \qquad \left(\frac{k}{v}\right)' = -\frac{k \cdot v'}{v^2} \quad (k = \text{const})`,
          note: tex`Khi tử số chỉ là hằng số (như $\frac{3}{x^2 + 1}$), đừng dùng $(\frac{u}{v})'$ cồng kềnh vì $(3)' = 0$; dùng thẳng $-\frac{3(x^2+1)'}{(x^2+1)^2} = -\frac{6x}{(x^2+1)^2}$ nhanh gấp đôi!`
        },
        {
          title: 'Đạo hàm của Tích ba hàm số (u . v . w)\'',
          latex: tex`(u \cdot v \cdot w)' = u'vw + uv'w + uvw'`,
          note: tex`Mỗi lượt chỉ có đúng 1 thừa số được lấy đạo hàm, các thừa số còn lại giữ nguyên rồi cộng tất cả các lượt lại!`
        },
        {
          title: 'Chia cho hằng số (u / k)\' — ĐỪNG dùng đạo hàm thương!',
          latex: tex`\left(\frac{u(x)}{k}\right)' = \left(\frac{1}{k}\cdot u(x)\right)' = \frac{u'(x)}{k} \quad (k = \text{const} \neq 0)`,
          note: tex`Ví dụ $\left(\frac{x^2 + 1}{5}\right)' = \frac{1}{5}(2x) = \frac{2x}{5}$. Nếu lôi $(\frac{u}{v})'$ với $v = 5$ ra tính vẫn đúng nhưng tốn gấp 4 lần thời gian!`
        }
      ],
      patternRecognition: [
        tex`Hai hàm khác họ nhân với nhau theo cùng biến $x$: $x^2 e^x$, $x \ln x$, $e^x \sin x$ $\implies$ bắt buộc dùng quy tắc Tích $(uv)'$.`,
        tex`Phân thức có biến $x$ ở cả tử và mẫu: $\frac{2x - 1}{x + 3}$, $\frac{\ln x}{x}$, $\frac{\sin x}{1 + \cos x}$ $\implies$ dùng quy tắc Thương $(\frac{u}{v})'$.`,
        tex`Tính đạo hàm riêng $\frac{\partial z}{\partial x}$ trong Toán cao cấp 2: coi biến $y$ như hằng số $k$, nếu $y$ đứng nhân thì kéo ra ngoài, nếu $y^2$ đứng cộng lẻ một mình thì đạo hàm theo $x$ bằng $0$!`
      ],
      patternKeywords: [
        'dao ham tich', 'dao ham thuong', '(uv)\'', '(u/v)\'', 'u\'v + uv\'', '(u\'v - uv\')/v^2', '(1/v)\' = -v\'/v^2'
      ],
      examTips: [
        tex`Trong công thức thương $\frac{u'v - uv'}{v^2}$, **đừng bao giờ vội nhân bung mẫu số $v^2$**! Hãy giữ nguyên dạng bình phương $(x + 3)^2$ dưới mẫu, chỉ nhân bung và thu gọn tử số thôi — vì 90% bài xét dấu $y' = 0$ hay rút gọn đều cần mẫu $(x + 3)^2 > 0$ sẵn!`,
        tex`Trước dấu trừ của $- u \cdot v'$ trên tử số đạo hàm thương, **BẮT BUỘC mở ngoặc tròn** bao quanh cả $u$ và $v'$ để không bị sai dấu khi nhân phân phối!`
      ],
      classicMistakes: [
        tex`Bịa quy tắc $(u \cdot v)' = u' \cdot v'$ hoặc $\left(\frac{u}{v}\right)' = \frac{u'}{v'}$ (lỗi tử huyệt số 1 của người mất gốc đạo hàm!).`,
        tex`Viết ngược thứ tự trên tử của đạo hàm thương thành $\frac{uv' - u'v}{v^2}$ làm kết quả bị ngược dấu hoàn toàn!`,
        tex`Thấy hằng số nhân như $(5x^2)'$ lại áp dụng $(5)' = 0$ biến cả cụm thành $0 \cdot 2x = 0$ (nhớ: hằng số **đứng cộng/trừ một mình** đạo hàm mới bằng $0$, còn hằng số **đứng nhân với hàm** thì giữ nguyên!).`
      ],
      prerequisiteIds: ['pre-arith-sign-add', 'pre-alg-distribute-factor', 'pre-pow-basic-rules'],
      relatedFormulaIds: ['pre-deriv-chain-basic', 'pre-deriv-power-rad', 'pre-deriv-exp-log'],
      workedExamples: [
        {
          id: 'ex-deriv-rules-1',
          difficulty: 'de',
          title: 'Tính và rút gọn đạo hàm phân thức bậc nhất trên bậc nhất bằng quy tắc Thương',
          problemStatement: tex`Tính đạo hàm và rút gọn tối giản hàm số $y = \frac{2x - 3}{x + 4}$ (với $x \neq -4$).`,
          problemLatex: tex`y = \frac{2x - 3}{x + 4} \quad (x \neq -4) \implies y' = ?`,
          goalSummary: 'Đặt u = 2x - 3, v = x + 4, tính riêng u\' và v\', ráp đúng thứ tự (u\'v - uv\') / v^2 có đóng ngoặc cẩn thận rồi thu gọn tử số.',
          finalAnswerLatex: tex`y' = \frac{11}{(x + 4)^2}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Nhận diện dạng thương u / v và xác định rõ tử u, mẫu v',
              actionTag: 'Nhận diện u và v',
              latex: tex`y = \frac{\hlA{2x - 3}}{\hlA{x + 4}} = \frac{u}{v} \quad \text{với } u = \hlR{2x - 3}, \quad v = \hlR{x + 4}`,
              transitionLabel: 'Đề bài xuất phát -> Đặt u là tử số, v là mẫu số',
              explanation: tex`Biểu thức có ẩn $x$ ở cả tử và mẫu nên có dạng thương $\frac{u}{v}$, trong đó tử số là $u = 2x - 3$ và mẫu số là $v = x + 4$.`,
              narrationText: 'Bước một, nhận diện hàm số có dạng một thương u chia v, ta đặt tử số u bằng 2x trừ 3 và mẫu số v bằng x cộng 4.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-rules',
                  role: 'primary',
                  whyUsed: 'Xác định hai thành phần u(x) và v(x) cho quy tắc đạo hàm thương.',
                  mappings: [
                    { symbolLatex: tex`u`, expressionLatex: tex`2x - 3`, note: 'Biểu thức tử số' },
                    { symbolLatex: tex`v`, expressionLatex: tex`x + 4`, note: 'Biểu thức mẫu số (v != 0)' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Phân thức có biến $x$ xuất hiện ở cả trên tử lẫn dưới mẫu.`,
                whyThisStep: tex`Tách riêng $u$ và $v$ ra nháp giúp bước ráp công thức không bao giờ bị nhầm vai trò.`,
                pitfallToAvoid: tex`Đừng gạch nhầm hay rút gọn $x$ trên tử với $x$ dưới mẫu vì chúng đang vướng phép cộng trừ!`
              }
            },
            {
              stepIndex: 2,
              title: 'Tính riêng đạo hàm của tử số u\' và đạo hàm của mẫu số v\'',
              actionTag: 'Tính riêng u\' và v\'',
              latex: tex`u' = (2x - 3)' = 2\cdot\hlT{(x)'} - \hlC{(3)'} = \hlR{2}; \qquad v' = (x + 4)' = \hlT{(x)'} + \hlC{(4)'} = \hlR{1}`,
              transitionLabel: 'Áp dụng (kx + c)\' = k.(1) + 0 = k',
              explanation: tex`Dùng quy tắc đạo hàm tổng/hiệu và hằng số nhân: $(x)' = 1$, còn đạo hàm hằng số tự do $(-3)' = 0$ và $(4)' = 0$. Do đó $u' = 2 \cdot 1 - 0 = 2$ và $v' = 1 + 0 = 1$.`,
              narrationText: 'Bước hai, tính riêng đạo hàm của tử và mẫu: đạo hàm của x bằng 1, đạo hàm của các hằng số lẻ âm 3 và 4 đều bằng 0, nên u phẩy bằng 2 và v phẩy bằng 1.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-rules',
                  role: 'primary',
                  whyUsed: 'Đạo hàm của hiệu/tổng và hằng số nhân: (kx + c)\' = k.',
                  mappings: [
                    { symbolLatex: tex`(2x)' - (3)'`, expressionLatex: tex`2 \cdot 1 - 0 = 2`, note: 'u\' = 2' },
                    { symbolLatex: tex`(x)' + (4)'`, expressionLatex: tex`1 + 0 = 1`, note: 'v\' = 1' }
                  ]
                },
                {
                  formulaId: 'pre-deriv-power-rad',
                  role: 'related',
                  whyUsed: 'Đạo hàm cơ bản của biến độc lập (x)\' = 1.',
                  mappings: [
                    { symbolLatex: tex`(x^1)'`, expressionLatex: tex`1 \cdot x^0 = 1`, note: '(x)\' = 1' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đạo hàm của nhị thức bậc nhất $ax + b$ luôn bằng đúng hệ số góc $a$!`,
                whyThisStep: tex`Chuẩn bị sẵn 4 mảnh ghép $(u, v, u', v') = (2x-3, \; x+4, \; 2, \; 1)$ trước khi lắp vào công thức lớn.`,
                pitfallToAvoid: tex`Với $v = x + 4 = 1\cdot x + 4$, hệ số trước $x$ là $1$ nên $v' = 1$, đừng viết nhầm $(x)' = 0$!`
              }
            },
            {
              stepIndex: 3,
              title: 'Lắp 4 mảnh ghép vào công thức đạo hàm thương (u\'v - uv\') / v^2',
              actionTag: 'Ráp công thức (u/v)\'',
              latex: tex`y' = \hlA{\frac{u'v - uv'}{v^2}} = \frac{\hlR{2}\cdot(x + 4) \hlM{-} (2x - 3)\cdot \hlR{1}}{\hlR{(x + 4)^2}}`,
              transitionLabel: 'Tử phẩy nhân mẫu TRỪ tử nhân mẫu phẩy, tất cả chia mẫu bình',
              explanation: tex`Ráp đúng thứ tự: $u' \cdot v$ đứng trước là $2(x + 4)$, dấu **trừ** ở giữa, tiếp theo là $u \cdot v' = (2x - 3)\cdot 1$ (nhớ bọc ngoặc quanh $2x - 3$!), chia cho mẫu bình phương $(x + 4)^2$.`,
              narrationText: 'Bước ba, lắp vào công thức đạo hàm thương: tử phẩy là 2 nhân mẫu mở ngoặc x cộng 4, trừ đi tử mở ngoặc 2x trừ 3 nhân mẫu phẩy là 1, tất cả chia cho mẫu bình phương x cộng 4 tất cả bình.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-rules',
                  role: 'primary',
                  whyUsed: 'Công thức đạo hàm của một thương (u/v)\' = (u\'v - uv\') / v^2.',
                  mappings: [
                    { symbolLatex: tex`u'v`, expressionLatex: tex`2(x + 4)`, note: 'Tử phẩy nhân mẫu đứng trước!' },
                    { symbolLatex: tex`uv'`, expressionLatex: tex`(2x - 3)\cdot 1`, note: 'Tử nhân mẫu phẩy đứng sau dấu trừ' },
                    { symbolLatex: tex`v^2`, expressionLatex: tex`(x + 4)^2`, note: 'Giữ nguyên bình phương dưới mẫu' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dấu ngoặc tròn bao quanh $(2x - 3)$ ngay sau dấu trừ!`,
                whyThisStep: tex`Không có cặp ngoặc quanh $(2x - 3)$ này, 80% sinh viên sẽ quên đổi dấu số $-3$ thành $+3$!`,
                pitfallToAvoid: tex`Giữ nguyên $(x + 4)^2$ dưới mẫu, tuyệt đối không khai triển thành $x^2 + 8x + 16$!`
              }
            },
            {
              stepIndex: 4,
              title: 'Nhân phân phối cụm đầu tiên 2(x + 4) trên tử số',
              actionTag: 'Nhân phân phối cụm 1',
              latex: tex`y' = \frac{\hlT{2(x + 4)} - (2x - 3)}{(x + 4)^2} = \frac{\hlR{2x + 8} - (2x - 3)}{(x + 4)^2}`,
              transitionLabel: 'Nhân 2.(x + 4) = 2x + 8 và bỏ thừa số .1',
              explanation: tex`Nhân phân phối số $2$ vào ngoặc đầu tiên: $2 \cdot x + 2 \cdot 4 = 2x + 8$. Ở ngoặc thứ hai nhân với $1$ bằng chính nó nhưng vẫn giữ ngoặc để bước sau đổi dấu rõ ràng.`,
              narrationText: 'Bước bốn, nhân phân phối 2 vào ngoặc đầu tiên trên tử số được 2x cộng 8, giữ nguyên ngoặc 2x trừ 3 phía sau dấu trừ.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Nhân phân phối a(b + c) = ab + ac.',
                  mappings: [
                    { symbolLatex: tex`2(x + 4)`, expressionLatex: tex`2x + 8`, note: '2.x + 2.4' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tách riêng bước nhân phân phối và bước phá ngoặc dấu trừ.`,
                whyThisStep: tex`Làm từng động tác nhỏ đảm bảo đúng dấu 100% không bao giờ bị rối.`,
                pitfallToAvoid: tex`Nhớ nhân $2$ với cả số $4$ ra $8$, đừng viết $2x + 4$!`
              }
            },
            {
              stepIndex: 5,
              title: 'Phá ngoặc đứng sau dấu trừ (đổi dấu toàn bộ bên trong!)',
              actionTag: 'Phá ngoặc đổi dấu',
              latex: tex`y' = \frac{2x + 8 \hlT{- (2x - 3)}}{(x + 4)^2} = \frac{2x + 8 \hlM{- 2x + 3}}{(x + 4)^2}`,
              transitionLabel: 'Đổi +2x thành -2x và -3 thành +3',
              explanation: tex`Bỏ dấu ngoặc đứng sau dấu trừ: $+2x$ đổi dấu thành $-2x$, và đặc biệt $-3$ đổi dấu thành **$+3$**!`,
              narrationText: 'Bước năm, phá ngoặc đứng sau dấu trừ trên tử số: dương 2x đổi thành trừ 2x, và âm 3 đổi dấu thành cộng 3.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Quy tắc phá ngoặc trước dấu trừ: -(a - b) = -a + b.',
                  mappings: [
                    { symbolLatex: tex`-(2x - 3)`, expressionLatex: tex`-2x + 3`, note: 'Trừ của âm 3 thành cộng 3' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cụm $-(2x - 3)$ có hai dấu trừ gặp nhau ở số $3$.`,
                whyThisStep: tex`Xuất hiện $+2x$ và $-2x$ đối nhau sẵn sàng triệt tiêu!`,
                pitfallToAvoid: tex`Nếu quên đổi dấu $-3 \to +3$, tử số sẽ ra $8 - 3 = 5$ thay vì $11$!`
              }
            },
            {
              stepIndex: 6,
              title: 'Triệt tiêu 2x - 2x trên tử và kết luận đạo hàm rút gọn',
              actionTag: 'Triệt tiêu & kết luận',
              latex: tex`y' = \frac{\hlC{2x} + 8 \hlC{- 2x} + 3}{(x + 4)^2} = \hlR{\frac{11}{(x + 4)^2}}`,
              transitionLabel: 'Khử 2x - 2x = 0 và cộng 8 + 3 = 11',
              explanation: tex`Hai hạng tử chứa ẩn $2x - 2x = 0$ triệt tiêu sạch sẽ, tử số chỉ còn hằng số $8 + 3 = 11$. Vậy $y' = \frac{11}{(x + 4)^2} > 0$ với mọi $x \neq -4$. (Mẹo kiểm tra định thức chéo: $\left(\frac{ax+b}{cx+d}\right)' = \frac{ad - bc}{(cx+d)^2} = \frac{2\cdot 4 - (-3)\cdot 1}{(x+4)^2} = \frac{11}{(x+4)^2}$, khớp 100%!).`,
              narrationText: 'Bước sáu, 2x và trừ 2x trên tử số triệt tiêu nhau bằng 0, lấy 8 cộng 3 bằng 11. Ta thu được đáp án cuối cùng y phẩy bằng 11 phần mở ngoặc x cộng 4 đóng ngoặc bình phương.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Triệt tiêu 2x - 2x = 0 và cộng 8 + 3 = 11.',
                  mappings: [
                    { symbolLatex: tex`8 + 3`, expressionLatex: tex`11`, note: 'Tử số tối giản' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đạo hàm hàm phân thức bậc nhất $\frac{ax+b}{cx+d}$ luôn triệt tiêu hết $x$ trên tử!`,
                whyThisStep: tex`Nếu làm xong đạo hàm của $\frac{ax+b}{cx+d}$ mà trên tử vẫn còn chữ $x$, chắc chắn 100% bạn đã nhầm công thức hoặc sai dấu!`,
                pitfallToAvoid: tex`Đừng bỏ quên mũ $2$ dưới mẫu $(x + 4)^2$.`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'q-deriv-rules-1',
          question: tex`Cho hai hàm số khả vi $u(x), v(x)$ với $v(x) \neq 0$. Công thức đạo hàm của thương $\left(\frac{u}{v}\right)'$ là:`,
          options: [
            tex`$\frac{u'}{v'}$`,
            tex`$\frac{u'v + uv'}{v^2}$`,
            tex`$\frac{uv' - u'v}{v^2}$`,
            tex`$\frac{u'v - uv'}{v^2}$`
          ],
          correctIndex: 3,
          explanation: tex`Quy tắc đạo hàm thương: "Tử phẩy nhân mẫu TRỪ tử nhân mẫu phẩy, tất cả chia mẫu bình phương": $\frac{u'v - uv'}{v^2}$.`
        },
        {
          id: 'q-deriv-rules-2',
          question: tex`Đạo hàm của hàm số $f(x) = \frac{5}{x^2 + 1}$ là:`,
          options: [
            tex`$\frac{5}{2x}$`,
            tex`$-\frac{10x}{(x^2 + 1)^2}$`,
            tex`$\frac{10x}{(x^2 + 1)^2}$`,
            tex`$-\frac{5}{(x^2 + 1)^2}$`
          ],
          correctIndex: 1,
          explanation: tex`Áp dụng hệ quả $\left(\frac{k}{v}\right)' = -\frac{k \cdot v'}{v^2}$: với $k = 5$ và $v = x^2 + 1 \implies v' = 2x$, ta có $f'(x) = -\frac{5 \cdot 2x}{(x^2 + 1)^2} = -\frac{10x}{(x^2 + 1)^2}$.`
        }
      ]
    },

    // ==================== 2. ĐẠO HÀM HÀM HỢP SƠ CẤP (CHAIN RULE) ====================
    {
      id: 'pre-deriv-chain-basic',
      kind: 'prerequisite',
      courseId: 'prereq',
      chapterId: 'prereq-ch6-basic-calc',
      order: 2,
      gradeOrigin: 'Toán Lớp 11 & Giải tích 1 — Quy tắc đạo hàm của hàm hợp',
      title: 'Quy tắc Đạo hàm Hàm hợp Sơ cấp (Chain Rule — Bóc vỏ củ hành từ ngoài vào trong!)',
      shortTitle: 'Đạo hàm hàm hợp f\'(u).u\'',
      level: 'trung-binh',
      formulaLatex: tex`\big(f(u(x))\big)' = f'(u(x)) \cdot u'(x) \qquad \left(\text{ký hiệu vi phân Leibniz: } \frac{dy}{dx} = \frac{dy}{du} \cdot \frac{du}{dx}\right)`,
      conditionsLatex: tex`u = u(x) \text{ khả vi tại } x \text{ và } y = f(u) \text{ khả vi tại } u = u(x)`,
      plainLanguage: tex`90% hàm số bạn gặp ở đại học đều là **hàm hợp** (một biểu thức $u(x)$ bị nhét vào bụng một hàm $f$ lớn bên ngoài, ví dụ $\sin(3x^2 + 1)$ hay $e^{-5x}$). Hãy tưởng tượng hàm hợp như **một củ hành tây nhiều lớp vỏ**:
1. **Lớp vỏ ngoài cùng $f'(\text{giữ nguyên ruột } u)$:** Đạo hàm lớp vỏ ngoài như công thức cơ bản, nhưng **TUYỆT ĐỐI GIỮ NGUYÊN phần ruột $u(x)$** bên trong!
2. **Nhân tiếp với đạo hàm phần ruột $\cdot u'(x)$:** Lột lớp vỏ ngoài xong, **BẮT BUỘC nhân nối đuôi** với đạo hàm của cái ruột bên trong! Nếu có 3 lớp vỏ $f(g(h(x)))$ thì cứ nhân nối đuôi 3 mắt xích $f'(g(h)) \cdot g'(h) \cdot h'(x)$!`,
      miniExampleLatex: tex`\big(\sin(x^2 + 1)\big)' = \cos(x^2 + 1) \cdot (x^2 + 1)' = 2x\cos(x^2 + 1)`,
      miniExampleNote: tex`Vỏ ngoài $\sin(u) \to \cos(u)$ (giữ nguyên ruột $x^2+1$), rồi nhân nối đuôi với ruột phẩy $(x^2+1)' = 2x$!`,
      variants: [
        {
          title: '5 Khuôn Hàm hợp Sơ cấp Phổ biến Nhất Đại học (Luôn có đuôi . u\' !)',
          latex: tex`(u^\alpha)' = \alpha u^{\alpha - 1}\cdot u'; \quad (\sqrt{u})' = \frac{u'}{2\sqrt{u}}; \quad (e^u)' = e^u \cdot u'; \quad (\ln|u|)' = \frac{u'}{u}; \quad (\sin u)' = u'\cos u`,
          note: tex`So với bảng đạo hàm biến đơn $x$, bảng hàm hợp theo $u$ giống hệt 100%, chỉ thêm đúng cái đuôi **nhân $u'$**!`
        },
        {
          title: 'Trường hợp đặc biệt: Ruột là bậc nhất u = ax + b -> Chỉ cần nhân thêm hệ số a!',
          latex: tex`\big(f(ax + b)\big)' = a \cdot f'(ax + b) \quad \left(\text{ví dụ: } (e^{-3x})' = -3e^{-3x}, \; (\cos 5x)' = -5\sin 5x\right)`,
          note: tex`Vì $(ax + b)' = a$, bất cứ khi nào thấy $e^{kx}, \sin(kx), \cos(kx)$, đạo hàm luôn bật hệ số $k$ ra đằng trước!`
        },
        {
          title: 'Hàm hợp 3 tầng liên tiếp f(g(h(x))) — Quy tắc mắt xích dây chuyền',
          latex: tex`\Big[\big(f(g(h(x)))\big)\Big]' = f'\big(g(h(x))\big) \cdot g'\big(h(x)\big) \cdot h'(x)`,
          note: tex`Ví dụ $\big(\sin^2(3x)\big)' = \big([\sin(3x)]^2\big)'$: tầng 1 mũ $2$ $\to 2\sin(3x)$; tầng 2 hàm $\sin \to \cos(3x)$; tầng 3 góc $3x \to 3$. Nhân lại: $6\sin(3x)\cos(3x) = 3\sin(6x)$!`
        }
      ],
      patternRecognition: [
        tex`Bên trong hàm lượng giác, hàm mũ, logarit hoặc dưới dấu căn/lũy thừa KHÔNG phải chữ $x$ đứng trơ trọi một mình mà là cụm biểu thức như $2x + 1, -x^2, \sin x, \sqrt{x^2+1}$!`,
        tex`Ký hiệu lũy thừa lượng giác kiểu $\cos^3(2x)$: luôn đọc thành $[\cos(2x)]^3$ (lớp vỏ ngoài cùng là **mũ $3$**, không phải $\cos$!).`,
        tex`Nền tảng trực tiếp để học Sơ đồ cây Đạo hàm hàm hợp nhiều biến $\frac{\partial z}{\partial t} = \frac{\partial z}{\partial x}x'_t + \frac{\partial z}{\partial y}y'_t$ ở Toán cao cấp 2!`
      ],
      patternKeywords: [
        'dao ham ham hop', 'chain rule', 'f\'(u).u\'', 'boc vo cu hanh', '(e^u)\' = u\'e^u', '(ln u)\' = u\'/u', 'sin^2(3x)'
      ],
      examTips: [
        tex`Khi gặp $\sin^n(kx)$ hay $\ln^2(x^2 + 1)$, hãy lập tức **viết lại dấu ngoặc vuông đẩy số mũ ra ngoài cùng**: $[\sin(kx)]^n$ và $[\ln(x^2 + 1)]^2$ — bạn sẽ thấy ngay lớp vỏ ngoài cùng phải bóc đầu tiên là hàm lũy thừa $u^n$!`,
        tex`Sau khi tính xong bất kỳ đạo hàm nào trong phòng thi, hãy tự hỏi câu kiểm tra 1 giây: **"Mình đã nhân $u'$ của cái ruột chưa?"** — câu hỏi này cứu ít nhất 2 điểm mỗi bài thi Giải tích!`
      ],
      classicMistakes: [
        tex`**Quên nhân $u'$:** Viết $(e^{x^2})' = e^{x^2}$ (thiếu $\cdot 2x$!) hoặc $(\sin 3x)' = \cos 3x$ (thiếu $\cdot 3$!).`,
        tex`**Đạo hàm cả vỏ lẫn ruột cùng một lúc:** Viết $\big(\sin(x^2)\big)' = \cos(2x)$ (SAI TỆ HẠI! Bên trong $\cos(\dots)$ bắt buộc phải giữ nguyên cái ruột $x^2$: $\cos(x^2) \cdot 2x$!).`
      ],
      prerequisiteIds: ['pre-alg-distribute-factor', 'pre-pow-basic-rules', 'pre-deriv-rules'],
      relatedFormulaIds: ['pre-deriv-power-rad', 'pre-deriv-exp-log', 'pre-deriv-trig-inv-hyp'],
      workedExamples: [
        {
          id: 'ex-deriv-chain-1',
          difficulty: 'trung-binh',
          title: 'Bóc 3 lớp vỏ hàm hợp liên tiếp cho y = ln(sin(x^2 + 1))',
          problemStatement: tex`Trên miền xác định thỏa mãn $\sin(x^2 + 1) > 0$, hãy tính đạo hàm của hàm hợp 3 tầng $y = \ln\big(\sin(x^2 + 1)\big)$.`,
          problemLatex: tex`y = \ln\big(\sin(x^2 + 1)\big) \quad (\sin(x^2 + 1) > 0) \implies y' = ?`,
          goalSummary: 'Viết rõ cấu trúc 3 lớp vỏ ngoài -> giữa -> trong (ln -> sin -> x^2 + 1), bóc lần lượt từng lớp vỏ kèm giữ nguyên ruột rồi thu gọn cos/sin thành cot.',
          finalAnswerLatex: tex`y' = 2x \cot(x^2 + 1)`,
          steps: [
            {
              stepIndex: 1,
              title: 'Phân tích cấu trúc 3 lớp vỏ từ ngoài vào trong như củ hành tây',
              actionTag: 'Nhận diện các tầng hàm hợp',
              latex: tex`y = \hlA{\ln}\Big(\hlT{\sin}\big(\hlM{x^2 + 1}\big)\Big): \quad \text{Ngoài: } \ln(u), \quad \text{Giữa: } u = \sin(v), \quad \text{Trong cùng: } v = x^2 + 1`,
              transitionLabel: 'Đề bài xuất phát -> Đọc từ ngoài cùng vào lõi trong cùng',
              explanation: tex`Nhìn từ ngoài vào trong: lớp vỏ thứ 1 (ngoài cùng) là hàm $\ln(u)$ với ruột lớn $u = \sin(x^2 + 1)$; bản thân $u$ lại là hàm hợp có lớp vỏ thứ 2 là $\sin(v)$ và lõi trong cùng là đa thức $v = x^2 + 1$.`,
              narrationText: 'Bước một, phân tích ba lớp vỏ từ ngoài vào trong: ngoài cùng là hàm lô-ga-rít tự nhiên ln, lớp giữa là hàm sin, và lõi trong cùng là x bình phương cộng 1.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-chain-basic',
                  role: 'primary',
                  whyUsed: 'Phân rã hàm hợp nhiều tầng y = f(g(h(x))).',
                  mappings: [
                    { symbolLatex: tex`f(u)`, expressionLatex: tex`\ln(u)`, note: 'Tầng 1 (ngoài cùng)' },
                    { symbolLatex: tex`u = g(v)`, expressionLatex: tex`\sin(v)`, note: 'Tầng 2 (ở giữa)' },
                    { symbolLatex: tex`v = h(x)`, expressionLatex: tex`x^2 + 1`, note: 'Tầng 3 (trong cùng)' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Các cặp ngoặc lồng nhau $\ln(\sin(x^2 + 1))$: khi thay một số $x$ vào để bấm máy, cái gì tính **sau cùng** thì đó là **lớp vỏ ngoài cùng**!`,
                whyThisStep: tex`Xác định đúng thứ tự bóc vỏ: bóc ngược từ cái tính sau cùng ($\ln$) lùi dần vào cái tính đầu tiên ($x^2 + 1$).`,
                pitfallToAvoid: tex`Đây là hàm **lồng nhau** $\ln(\sin(\dots))$, tuyệt đối không phải phép nhân $\ln x \cdot \sin(\dots)$ nên không dùng đạo hàm tích!`
              }
            },
            {
              stepIndex: 2,
              title: 'Bóc lớp vỏ thứ 1 (ngoài cùng): (ln u)\' = (1 / u) . u\'',
              actionTag: 'Bóc vỏ tầng 1: hàm ln',
              latex: tex`y' = \hlR{\frac{1}{\sin(x^2 + 1)}} \cdot \hlT{\big(\sin(x^2 + 1)\big)'}`,
              transitionLabel: 'Áp dụng (ln u)\' = (1/u) . u\' với u = sin(x^2 + 1)',
              explanation: tex`Đạo hàm lớp vỏ $\ln(u)$ ra $\frac{1}{u}$ (**giữ nguyên toàn bộ ruột** $u = \sin(x^2 + 1)$ dưới mẫu!), sau đó nhân nối đuôi với đạo hàm của ruột $\big(\sin(x^2 + 1)\big)'$.`,
              narrationText: 'Bước hai, bóc lớp vỏ ln ngoài cùng: đạo hàm của ln u bằng 1 phần u, giữ nguyên ruột sin của x bình cộng 1 ở dưới mẫu, rồi nhân nối đuôi với đạo hàm của sin x bình cộng 1.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-chain-basic',
                  role: 'primary',
                  whyUsed: 'Bóc tầng ngoài cùng (ln u)\' = (1/u) . u\'.',
                  mappings: [
                    { symbolLatex: tex`\frac{1}{u}`, expressionLatex: tex`\frac{1}{\sin(x^2 + 1)}`, note: 'Giữ nguyên ruột u' },
                    { symbolLatex: tex`u'`, expressionLatex: tex`\big(\sin(x^2 + 1)\big)'`, note: 'Đuôi đạo hàm ruột chờ bóc tiếp' }
                  ]
                },
                {
                  formulaId: 'pre-deriv-exp-log',
                  role: 'related',
                  whyUsed: 'Công thức đạo hàm cơ bản (ln u)\' = u\' / u.',
                  mappings: [
                    { symbolLatex: tex`(\ln x)'`, expressionLatex: tex`\frac{1}{x}`, note: 'Áp cho biến trung gian u' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Viết ký hiệu $(\dots)'$ chờ sẵn ở đuôi cho phần ruột chưa đạo hàm.`,
                whyThisStep: tex`Không ôm đồm nhẩm cả 3 tầng trong đầu cùng lúc; viết $(\sin(x^2+1))'$ ra giấy đảm bảo không bao giờ sót mắt xích!`,
                pitfallToAvoid: tex`Đừng biến mẫu số thành $\frac{1}{\cos(x^2+1)}$ — phần mẫu $\frac{1}{u}$ phải giữ nguyên chữ $\sin$ ban đầu!`
              }
            },
            {
              stepIndex: 3,
              title: 'Bóc lớp vỏ thứ 2 (ở giữa): (sin v)\' = cos(v) . v\'',
              actionTag: 'Bóc vỏ tầng 2: hàm sin',
              latex: tex`y' = \frac{1}{\sin(x^2 + 1)} \cdot \hlR{\cos(x^2 + 1)} \cdot \hlT{(x^2 + 1)'}`,
              transitionLabel: 'Áp dụng (sin v)\' = cos(v) . v\' với v = x^2 + 1',
              explanation: tex`Xử lý tiếp $\big(\sin(x^2 + 1)\big)'$: lớp vỏ $\sin(v)$ đạo hàm thành $\cos(v)$ (**vẫn giữ nguyên lõi** $v = x^2 + 1$!), rồi nhân nối đuôi với đạo hàm lõi trong cùng $(x^2 + 1)'$.`,
              narrationText: 'Bước ba, bóc lớp vỏ thứ hai là hàm sin: đạo hàm của sin v bằng cos v, giữ nguyên lõi x bình cộng 1 bên trong cos, rồi nhân tiếp với đạo hàm của lõi x bình cộng 1.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-chain-basic',
                  role: 'primary',
                  whyUsed: 'Bóc tầng giữa (sin v)\' = cos(v) . v\'.',
                  mappings: [
                    { symbolLatex: tex`\cos(v)`, expressionLatex: tex`\cos(x^2 + 1)`, note: 'Giữ nguyên lõi v = x^2 + 1' },
                    { symbolLatex: tex`v'`, expressionLatex: tex`(x^2 + 1)'`, note: 'Đạo hàm lõi trong cùng' }
                  ]
                },
                {
                  formulaId: 'pre-deriv-trig-inv-hyp',
                  role: 'related',
                  whyUsed: 'Công thức đạo hàm cơ bản (sin x)\' = cos x.',
                  mappings: [
                    { symbolLatex: tex`(\sin v)'`, expressionLatex: tex`\cos v \cdot v'`, note: 'Không có dấu trừ' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Bên trong $\sin(x^2 + 1)$ vẫn chưa phải biến đơn $x$.`,
                whyThisStep: tex`Lột tới lớp vỏ cuối cùng trước khi chạm tới đa thức thuần theo $x$.`,
                pitfallToAvoid: tex`Tuyệt đối không viết $\cos(2x)$ — góc của $\cos$ bắt buộc vẫn là $(x^2 + 1)$!`
              }
            },
            {
              stepIndex: 4,
              title: 'Tính đạo hàm lõi đa thức trong cùng (x^2 + 1)\' = 2x',
              actionTag: 'Đạo hàm lõi trong cùng',
              latex: tex`y' = \frac{1}{\sin(x^2 + 1)} \cdot \cos(x^2 + 1) \cdot (\hlR{2x} + \hlC{0}) = \frac{1}{\sin(x^2 + 1)} \cdot \cos(x^2 + 1) \cdot \hlR{2x}`,
              transitionLabel: 'Tính (x^2)\' = 2x và (1)\' = 0',
              explanation: tex`Lõi trong cùng chỉ còn đa thức cơ bản theo $x$: $(x^2)' = 2x^{2-1} = 2x$ và hằng số $(1)' = 0$. Chuỗi mắt xích đạo hàm đã kết thúc!`,
              narrationText: 'Bước bốn, tính đạo hàm lõi trong cùng: đạo hàm của x bình phương bằng 2x, đạo hàm của hằng số 1 bằng 0. Toàn bộ ký hiệu phẩy đã được giải quyết xong.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-power-rad',
                  role: 'related',
                  whyUsed: 'Đạo hàm lũy thừa (x^2)\' = 2x.',
                  mappings: [
                    { symbolLatex: tex`(x^2)'`, expressionLatex: tex`2x`, note: 'alpha = 2' }
                  ]
                },
                {
                  formulaId: 'pre-deriv-rules',
                  role: 'prerequisite',
                  whyUsed: 'Đạo hàm tổng và hằng số (1)\' = 0.',
                  mappings: [
                    { symbolLatex: tex`(1)'`, expressionLatex: tex`0`, note: 'Hằng số độc lập' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Không còn bất kỳ dấu phẩy đạo hàm $(\dots)'$ nào nữa.`,
                whyThisStep: tex`Hoàn thành đủ 3 mắt xích nhân nhau: $\frac{1}{\sin} \cdot \cos \cdot 2x$.`,
                pitfallToAvoid: tex`Đừng nhân $2x$ vào bên trong góc $(x^2 + 1)$ của $\cos(x^2 + 1)$! $2x$ là thừa số nhân ở **bên ngoài** hàm lượng giác.`
              }
            },
            {
              stepIndex: 5,
              title: 'Sắp xếp hệ số 2x lên đầu và gom thương cos / sin cùng góc',
              actionTag: 'Sắp xếp & gom phân thức',
              latex: tex`y' = \hlM{2x} \cdot \hlT{\frac{\cos(x^2 + 1)}{\sin(x^2 + 1)}}`,
              transitionLabel: 'Đưa 2x ra trước để tránh nhầm vào góc lượng giác',
              explanation: tex`Theo quy ước trình bày Toán học chuẩn, ta luôn đưa nhân tử đại số $2x$ ra đứng trước hàm lượng giác, đồng thời gộp $\frac{1}{\sin(x^2+1)} \cdot \cos(x^2+1) = \frac{\cos(x^2+1)}{\sin(x^2+1)}$.`,
              narrationText: 'Bước năm, đưa thừa số đại số 2x lên đứng đầu cho gọn và gộp cos của x bình cộng 1 chia cho sin của x bình cộng 1 thành một phân thức.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-muldiv',
                  role: 'prerequisite',
                  whyUsed: 'Nhân phân thức (1/A) . B = B/A.',
                  mappings: [
                    { symbolLatex: tex`\frac{1}{\sin u}\cdot \cos u`, expressionLatex: tex`\frac{\cos(x^2+1)}{\sin(x^2+1)}`, note: 'Cùng góc u = x^2 + 1' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$\cos u$ trên tử và $\sin u$ dưới mẫu có **cùng một góc** $u = x^2 + 1$.`,
                whyThisStep: tex`Đưa $2x$ lên đầu giúp người đọc không bao giờ hiểu nhầm là $\cos\big((x^2+1)\cdot 2x\big)$.`,
                pitfallToAvoid: tex`Phân biệt kỹ $\frac{\cos u}{\sin u}$ (là $\cot u$) với $\frac{\sin u}{\cos u}$ (là $\tan u$).`
              }
            },
            {
              stepIndex: 6,
              title: 'Thu gọn tỉ số cos / sin thành hàm cotang',
              actionTag: 'Thu gọn kết quả',
              latex: tex`y' = \hlR{2x \cot(x^2 + 1)}`,
              transitionLabel: 'Áp dụng cos(u) / sin(u) = cot(u)',
              explanation: tex`Áp dụng định nghĩa $\frac{\cos u}{\sin u} = \cot u$ với $u = x^2 + 1$, ta thu được kết quả tối giản tuyệt đẹp: $y' = 2x\cot(x^2 + 1)$.`,
              narrationText: 'Bước sáu, thay tỉ số cos chia sin cùng góc bằng hàm cô-tang, ta được đáp án cuối cùng gọn đẹp là y phẩy bằng 2x nhân cô-tang của x bình phương cộng 1.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-fundamental',
                  role: 'prerequisite',
                  whyUsed: 'Định nghĩa cot u = cos u / sin u.',
                  mappings: [
                    { symbolLatex: tex`\frac{\cos u}{\sin u}`, expressionLatex: tex`\cot(x^2 + 1)`, note: 'u = x^2 + 1' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Thương $\frac{\cos(\dots)}{\sin(\dots)}$ luôn gom gọn được thành $\cot(\dots)$.`,
                whyThisStep: tex`Trong trắc nghiệm hoặc tích phân đổi biến ngược $\int 2x\cot(x^2+1)\,dx = \ln|\sin(x^2+1)| + C$, đáp án luôn viết ở dạng $\cot$ gọn này!`,
                pitfallToAvoid: tex`Đừng ghi nhầm thành $2x\tan(x^2 + 1)$!`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'q-deriv-chain-1',
          question: tex`Đạo hàm của hàm hợp $y = e^{-3x^2 + 1}$ là:`,
          options: [
            tex`$e^{-3x^2 + 1}$`,
            tex`$-6x \cdot e^{-6x}$`,
            tex`$-6x \cdot e^{-3x^2 + 1}$`,
            tex`$(-3x^2 + 1)e^{-3x^2}$`
          ],
          correctIndex: 2,
          explanation: tex`Áp dụng $(e^u)' = e^u \cdot u'$ với $u = -3x^2 + 1 \implies u' = -6x$: giữ nguyên mũ $e^{-3x^2 + 1}$ và nhân nối đuôi $-6x$ được $-6x e^{-3x^2 + 1}$.`
        },
        {
          id: 'q-deriv-chain-2',
          question: tex`Đạo hàm của hàm số $y = \sin^2(3x)$ (tức $[\sin(3x)]^2$) bằng biểu thức nào sau đây?`,
          options: [
            tex`$2\sin(3x)$`,
            tex`$2\sin(3x)\cos(3x)$`,
            tex`$6\cos(3x)$`,
            tex`$3\sin(6x)$`
          ],
          correctIndex: 3,
          explanation: tex`Bóc 3 tầng: $\big([\sin(3x)]^2\big)' = 2\sin(3x) \cdot (\sin 3x)' = 2\sin(3x) \cdot \cos(3x) \cdot 3 = 3 \cdot [2\sin(3x)\cos(3x)] = 3\sin(6x)$.`
        }
      ]
    },

    // ==================== 3. ĐẠO HÀM HÀM LŨY THỪA & CĂN THỨC ====================
    {
      id: 'pre-deriv-power-rad',
      kind: 'prerequisite',
      courseId: 'prereq',
      chapterId: 'prereq-ch6-basic-calc',
      order: 3,
      gradeOrigin: 'Toán Lớp 11 & Lớp 12 — Đạo hàm hàm số lũy thừa và căn thức',
      title: 'Đạo hàm Hàm Lũy thừa (x^alpha)\' & Căn thức (Đổi mọi căn và mẫu về số mũ!)',
      shortTitle: 'Đạo hàm lũy thừa & căn thức',
      level: 'co-ban',
      formulaLatex: tex`(x^\alpha)' = \alpha x^{\alpha - 1}, \quad (\sqrt{x})' = \frac{1}{2\sqrt{x}}, \quad (\sqrt{u})' = \frac{u'}{2\sqrt{u}}, \quad \left(\frac{1}{x^n}\right)' = (x^{-n})' = -\frac{n}{x^{n+1}}`,
      conditionsLatex: tex`\alpha \in \mathbb{R} \; (x > 0 \text{ với } \alpha \notin \mathbb{Z}); \quad \text{với } (\sqrt{x})' \text{ cần } x > 0`,
      plainLanguage: tex`Công thức $(x^\alpha)' = \alpha x^{\alpha - 1}$ (*"Hạ mũ xuống làm hệ số, số mũ cũ giảm đi 1 đơn vị"*) mạnh gấp trăm lần bạn tưởng! Nó **không chỉ đúng cho $x^2, x^3$**, mà đúng cho **MỌI số mũ thực $\alpha$** (mũ âm, mũ phân số, mũ căn)!
Bí kíp vàng giải phóng 90% công sức tính toán:
- Gặp **căn bậc $n$** kiểu $\sqrt[3]{x^2}$? Đổi ngay thành **mũ phân số** $x^{2/3}$ rồi hạ mũ!
- Gặp **$x^n$ nằm dưới mẫu** kiểu $\frac{5}{x^3}$? Đưa ngay lên tử thành **mũ âm** $5x^{-3}$ rồi hạ mũ $(5x^{-3})' = -15x^{-4} = -\frac{15}{x^4}$ — khỏi cần đụng tới công thức đạo hàm thương!
Riêng **căn bậc hai** $(\sqrt{x})' = \frac{1}{2\sqrt{x}}$ và $(\sqrt{u})' = \frac{u'}{2\sqrt{u}}$ xuất hiện quá nhiều nên hãy thuộc nằm lòng để phang thẳng luôn!`,
      miniExampleLatex: tex`(\sqrt[3]{x})' = \left(x^{\frac{1}{3}}\right)' = \frac{1}{3}x^{\frac{1}{3} - 1} = \frac{1}{3}x^{-\frac{2}{3}} = \frac{1}{3\sqrt[3]{x^2}}; \qquad (\sqrt{x^2 + 1})' = \frac{2x}{2\sqrt{x^2+1}} = \frac{x}{\sqrt{x^2+1}}`,
      miniExampleNote: tex`Với căn bậc 2 dùng thẳng $\frac{u'}{2\sqrt{u}}$; với căn bậc 3, 4, 5 đổi sang mũ phân số $x^{m/n}$ rồi hạ mũ!`,
      variants: [
        {
          title: '3 trường hợp đặc biệt sơ cấp nhất: Hằng số, Biến x bậc 1 và Nghịch đảo 1/x',
          latex: tex`(C)' = 0, \qquad (x)' = (x^1)' = 1, \qquad \left(\frac{1}{x}\right)' = (x^{-1})' = -1\cdot x^{-2} = -\frac{1}{x^2}`,
          note: tex`Ba trường hợp này đều chỉ là hệ quả của $(x^\alpha)' = \alpha x^{\alpha - 1}$ ứng với $\alpha = 0, \alpha = 1, \alpha = -1$!`
        },
        {
          title: 'Đạo hàm hàm hợp lũy thừa & căn bậc n bất kỳ',
          latex: tex`\big([u(x)]^\alpha\big)' = \alpha [u(x)]^{\alpha - 1}\cdot u'(x); \qquad \big(\sqrt[n]{u(x)}\big)' = \frac{u'(x)}{n\sqrt[n]{[u(x)]^{n-1}}}`,
          note: tex`Ví dụ $(\sqrt[3]{u})' = \frac{u'}{3\sqrt[3]{u^2}}$; hoặc cứ viết $[u(x)]^{1/n}$ rồi áp dụng $\frac{1}{n}u^{\frac{1}{n}-1}u'$ là không cần học thuộc công thức căn bậc $n$!`
        }
      ],
      patternRecognition: [
        tex`Biểu thức chứa hỗn hợp đa thức, phân số $\frac{a}{x^k}$ và các căn $\sqrt{x}, \sqrt[3]{x^2}, x\sqrt{x}$: luôn gom tất cả về dạng $c \cdot x^\alpha$ trước khi lấy đạo hàm!`,
        tex`Tính độ dài cung đường cong $\int \sqrt{1 + [f'(x)]^2}\,dx$ hoặc đạo hàm mặt cầu $z = \sqrt{R^2 - x^2 - y^2}$: dùng ngay $(\sqrt{u})' = \frac{u'}{2\sqrt{u}}$!`,
        tex`Tìm khai triển Taylor/Maclaurin của $(1 + x)^\alpha$ hay tính đạo hàm cấp cao $(x^{-1})^{(n)}$.`
      ],
      patternKeywords: [
        'dao ham luy thua', 'x^alpha', 'dao ham can bac hai', '1/(2 can x)', 'u\'/(2 can u)', 'doi can sang mu phan so', '(1/x)\' = -1/x^2'
      ],
      examTips: [
        tex`Gặp cụm $x\sqrt{x}$ rất hay xuất hiện trong đề thi, đừng dùng đạo hàm tích $(x)'\sqrt{x} + x(\sqrt{x})'$! Hãy gộp mũ trước: $x\sqrt{x} = x^1 \cdot x^{1/2} = x^{3/2}$, sau đó đạo hàm 1 dòng ra $\frac{3}{2}x^{1/2} = \frac{3}{2}\sqrt{x}$!`,
        tex`Khi trừ $1$ cho số mũ âm, hãy cực kỳ tỉnh táo: $(-3) - 1 = \mathbf{-4}$ (bậc dưới mẫu **tăng** từ $\frac{1}{x^3}$ lên $-\frac{3}{x^4}$, tuyệt đối không giảm thành $-2$!).`
      ],
      classicMistakes: [
        tex`**Sai số mũ âm khi trừ 1:** Viết $(x^{-2})' = -2x^{-1}$ (SAI! $-2 - 1 = -3$ chứ không phải $-1$; kết quả đúng phải là $-2x^{-3} = -\frac{2}{x^3}$).`,
        tex`**Quên số $2$ dưới mẫu đạo hàm căn bậc hai:** Viết $(\sqrt{x})' = \frac{1}{\sqrt{x}}$ (thiếu số $2$ ở mẫu $\frac{1}{2\sqrt{x}}$!).`,
        tex`**Nhầm hàm lũy thừa với hàm mũ:** Áp dụng công thức lũy thừa cho $(2^x)' = x \cdot 2^{x-1}$ (SAI CHẾT NGƯỜI! Biến $x$ nằm trên mũ là hàm mũ $(2^x)' = 2^x \ln 2$, chỉ khi biến $x$ nằm ở **cơ số** như $x^2$ mới hạ mũ!).`
      ],
      prerequisiteIds: ['pre-arith-frac-common', 'pre-pow-basic-rules', 'pre-pow-zero-neg-frac', 'pre-rad-nth-rules', 'pre-deriv-rules', 'pre-deriv-chain-basic'],
      relatedFormulaIds: ['pre-deriv-exp-log', 'pre-int-basic-table'],
      workedExamples: [
        {
          id: 'ex-deriv-pow-1',
          difficulty: 'trung-binh',
          title: 'Đổi căn thức & mẫu số về số mũ để tính đạo hàm siêu gọn không dùng quy tắc tích/thương',
          problemStatement: tex`Với $x > 0$, hãy tính đạo hàm của hàm số $y = x\sqrt{x} - \frac{4}{x^2} + 3\sqrt[3]{x^2}$ và viết kết quả cuối cùng dưới dạng căn thức và phân thức dương.`,
          problemLatex: tex`y = x\sqrt{x} - \frac{4}{x^2} + 3\sqrt[3]{x^2} \quad (x > 0) \implies y' = ?`,
          goalSummary: 'Đưa cả 3 hạng tử về dạng chuẩn c . x^alpha (mũ phân số và mũ âm), áp dụng (x^alpha)\' = alpha . x^(alpha - 1) cho từng hạng tử rồi đổi ngược mũ phân số/mũ âm về căn thức.',
          finalAnswerLatex: tex`y' = \frac{3}{2}\sqrt{x} + \frac{8}{x^3} + \frac{2}{\sqrt[3]{x}}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Gộp hạng tử đầu x.căn(x) về một lũy thừa duy nhất x^(3/2)',
              actionTag: 'Đổi căn về mũ phân số (cụm 1)',
              latex: tex`\hlT{x\sqrt{x}} = x^1 \cdot \hlT{x^{\frac{1}{2}}} = x^{1 + \frac{1}{2}} = \hlR{x^{\frac{3}{2}}}`,
              transitionLabel: 'Đề bài xuất phát -> Chưa đạo hàm vội! Đổi x.căn(x) sang lũy thừa trước',
              explanation: tex`Thay vì dùng đạo hàm tích cho $x\sqrt{x}$, ta đổi $\sqrt{x} = x^{1/2}$ rồi cộng số mũ cùng cơ số: $x^1 \cdot x^{1/2} = x^{1 + 1/2} = x^{3/2}$.`,
              narrationText: 'Bước một, khoan hãy lấy đạo hàm ngay mà hãy làm gọn từng hạng tử về dạng lũy thừa: đổi căn x thành x mũ 1 phần 2, nhân với x mũ 1 được x mũ 3 phần 2.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-zero-neg-frac',
                  role: 'prerequisite',
                  whyUsed: 'Đổi căn bậc hai thành số mũ phân số: căn(x) = x^(1/2).',
                  mappings: [
                    { symbolLatex: tex`\sqrt{x}`, expressionLatex: tex`x^{\frac{1}{2}}`, note: 'x > 0' }
                  ]
                },
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: 'Nhân hai lũy thừa cùng cơ số thì cộng số mũ: 1 + 1/2 = 3/2.',
                  mappings: [
                    { symbolLatex: tex`x^1 \cdot x^{1/2}`, expressionLatex: tex`x^{\frac{3}{2}}`, note: '1 + 1/2 = 3/2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tích của các lũy thừa và căn thức của cùng một biến $x$.`,
                whyThisStep: tex`3 giây chuẩn bị đổi mũ giúp tránh toàn bộ công thức đạo hàm tích và quy đồng căn phức tạp!`,
                pitfallToAvoid: tex`Lưu ý ta vẫn đang **biến đổi đại số hàm $y$**, chưa lấy đạo hàm nên chưa viết dấu $y'$!`
              }
            },
            {
              stepIndex: 2,
              title: 'Đưa mẫu số 4/x^2 lên mũ âm và đổi căn bậc ba căn_3(x^2) sang mũ phân số',
              actionTag: 'Đổi mũ âm & mũ phân số',
              latex: tex`y = x^{\frac{3}{2}} - \hlT{\frac{4}{x^2}} + 3\hlT{\sqrt[3]{x^2}} = x^{\frac{3}{2}} - \hlR{4x^{-2}} + 3\hlR{x^{\frac{2}{3}}}`,
              transitionLabel: 'Áp dụng 1/x^2 = x^(-2) và căn_3(x^2) = x^(2/3)',
              explanation: tex`Đổi $\frac{4}{x^2} = 4x^{-2}$ (theo quy tắc mũ âm $x^{-n} = \frac{1}{x^n}$) và $\sqrt[3]{x^2} = x^{2/3}$ (*"Trong tử, ngoài mẫu"*: mũ $2$ bên trong lên tử, bậc căn $3$ bên ngoài xuống mẫu!). Bây giờ cả hàm $y$ đã hoàn toàn ở dạng chuẩn $\sum c_k x^{\alpha_k}$!`,
              narrationText: 'Bước hai, đưa 4 phần x bình lên tử thành 4 nhân x mũ âm 2, và đổi căn bậc ba của x bình thành x mũ 2 phần 3 theo quy tắc trong tử ngoài mẫu.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-zero-neg-frac',
                  role: 'prerequisite',
                  whyUsed: 'Đổi nghịch đảo sang mũ âm 1/x^n = x^(-n) và căn bậc n sang mũ m/n.',
                  mappings: [
                    { symbolLatex: tex`\frac{1}{x^2}`, expressionLatex: tex`x^{-2}`, note: 'Mũ âm n = 2' },
                    { symbolLatex: tex`\sqrt[3]{x^2}`, expressionLatex: tex`x^{\frac{2}{3}}`, note: 'Mũ trong m=2 trên tử, bậc căn n=3 dưới mẫu' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mọi căn thức và phân thức đơn thức đều biến sạch thành lũy thừa $x^\alpha$.`,
                whyThisStep: tex`Chỉ cần dùng đúng **1 công thức duy nhất** $(x^\alpha)' = \alpha x^{\alpha - 1}$ cho cả 3 hạng tử!`,
                pitfallToAvoid: tex`Đừng viết ngược $\sqrt[3]{x^2}$ thành $x^{3/2}$ (nhớ khẩu quyết: **"Mũ trong ở trên tử, bậc căn ở dưới mẫu"** $\to \frac{2}{3}$!).`
              }
            },
            {
              stepIndex: 3,
              title: 'Áp dụng quy tắc hạ mũ (x^alpha)\' = alpha . x^(alpha - 1) cho cả 3 hạng tử',
              actionTag: 'Hạ mũ lấy đạo hàm',
              latex: tex`y' = \hlR{\frac{3}{2}}x^{\hlT{\frac{3}{2} - 1}} - 4 \cdot (\hlR{-2})x^{\hlT{-2 - 1}} + 3 \cdot \hlR{\frac{2}{3}}x^{\hlT{\frac{2}{3} - 1}}`,
              transitionLabel: 'Hạ từng số mũ xuống nhân với hệ số và lấy số mũ cũ trừ đi 1',
              explanation: tex`Lấy đạo hàm từng hạng tử: $\left(x^{3/2}\right)' = \frac{3}{2}x^{3/2 - 1}$; $-4(x^{-2})' = -4(-2)x^{-2 - 1}$; và $3\left(x^{2/3}\right)' = 3 \cdot \frac{2}{3}x^{2/3 - 1}$.`,
              narrationText: 'Bước ba, bắt đầu lấy đạo hàm y phẩy bằng cách hạ từng số mũ xuống làm hệ số nhân và giảm mỗi số mũ đi 1 đơn vị.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-power-rad',
                  role: 'primary',
                  whyUsed: 'Công thức đạo hàm lũy thừa tổng quát (x^alpha)\' = alpha . x^(alpha - 1).',
                  mappings: [
                    { symbolLatex: tex`\alpha_1`, expressionLatex: tex`\frac{3}{2}`, note: 'Hạng tử thứ nhất' },
                    { symbolLatex: tex`\alpha_2`, expressionLatex: tex`-2`, note: 'Hạng tử thứ hai (mũ âm)' },
                    { symbolLatex: tex`\alpha_3`, expressionLatex: tex`\frac{2}{3}`, note: 'Hạng tử thứ ba' }
                  ]
                },
                {
                  formulaId: 'pre-deriv-rules',
                  role: 'prerequisite',
                  whyUsed: 'Đạo hàm của tổng/hiệu và đưa hằng số nhân ra ngoài.',
                  mappings: [
                    { symbolLatex: tex`(k \cdot u)'`, expressionLatex: tex`k \cdot u'`, note: 'Giữ các hệ số -4 và 3 để nhân với mũ hạ xuống' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Viết rõ phép trừ $- 1$ trên từng số mũ trước khi nhẩm.`,
                whyThisStep: tex`Tách riêng bước viết công thức và bước trừ phân số/số âm giúp không bao giờ nhầm $-2 - 1$ thành $-1$!`,
                pitfallToAvoid: tex`Chú ý dấu âm nhân âm ở hạng tử giữa: $(-4) \cdot (-2) = +8$!`
              }
            },
            {
              stepIndex: 4,
              title: 'Thu gọn các hệ số nhân phía trước mỗi lũy thừa',
              actionTag: 'Thu gọn hệ số nhân',
              latex: tex`y' = \frac{3}{2}x^{\frac{3}{2} - 1} \hlM{+ 8}x^{-2 - 1} + \frac{\hlC{3} \cdot 2}{\hlC{3}}x^{\frac{2}{3} - 1} = \frac{3}{2}x^{\frac{3}{2} - 1} + \hlR{8}x^{-2 - 1} + \hlR{2}x^{\frac{2}{3} - 1}`,
              transitionLabel: 'Tính (-4).(-2) = +8 và rút gọn 3.(2/3) = 2',
              explanation: tex`Thu gọn các hệ số đứng trước $x$: $(-4)\cdot(-2) = +8$ (đổi từ dấu trừ thành dấu cộng!), và $3 \cdot \frac{2}{3} = 2$.`,
              narrationText: 'Bước bốn, thu gọn các hệ số nhân: âm 4 nhân âm 2 thành cộng 8; ở hạng tử thứ ba thì 3 nhân 2 phần 3 giản ước số 3 chỉ còn lại hệ số 2.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-mul',
                  role: 'prerequisite',
                  whyUsed: 'Âm nhân âm ra dương: (-4)(-2) = +8.',
                  mappings: [
                    { symbolLatex: tex`(-4)(-2)`, expressionLatex: tex`+8`, note: 'Đổi thành dấu cộng' }
                  ]
                },
                {
                  formulaId: 'pre-arith-frac-muldiv',
                  role: 'prerequisite',
                  whyUsed: 'Giản ước 3 . (2/3) = 2.',
                  mappings: [
                    { symbolLatex: tex`3 \cdot \frac{2}{3}`, expressionLatex: tex`2`, note: 'Triệt tiêu thừa số 3' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đạo hàm của $-\frac{4}{x^2}$ mang dấu **dương** $+\frac{8}{x^3}$ vì bản thân $\frac{1}{x^2}$ nghịch biến (đạo hàm âm) gặp dấu trừ phía trước thành dương!`,
                whyThisStep: tex`Làm sạch toàn bộ hệ số trước khi tính các số mũ mới.`,
                pitfallToAvoid: tex`Đừng để sót dấu trừ ở $(-2)$ khi nhân với $-4$.`
              }
            },
            {
              stepIndex: 5,
              title: 'Tính chính xác các số mũ mới sau khi trừ đi 1',
              actionTag: 'Rút gọn các số mũ',
              latex: tex`y' = \frac{3}{2}x^{\hlR{\frac{1}{2}}} + 8x^{\hlR{-3}} + 2x^{\hlR{-\frac{1}{3}}}`,
              transitionLabel: 'Tính 3/2 - 1 = 1/2; -2 - 1 = -3; 2/3 - 1 = -1/3',
              explanation: tex`Tính từng số mũ: $\frac{3}{2} - 1 = \frac{3 - 2}{2} = \frac{1}{2}$; $-2 - 1 = -3$ (cùng dấu âm cộng độ lớn thành $-3$!); và $\frac{2}{3} - 1 = \frac{2 - 3}{3} = -\frac{1}{3}$.`,
              narrationText: 'Bước năm, tính các số mũ mới: 3 phần 2 trừ 1 bằng 1 phần 2; âm 2 trừ 1 bằng âm 3; và 2 phần 3 trừ 1 bằng âm 1 phần 3.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Trừ phân số cho 1: m/n - 1 = (m - n)/n.',
                  mappings: [
                    { symbolLatex: tex`\frac{3}{2} - 1`, expressionLatex: tex`\frac{1}{2}`, note: '(3-2)/2' },
                    { symbolLatex: tex`\frac{2}{3} - 1`, expressionLatex: tex`-\frac{1}{3}`, note: '(2-3)/3' }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Trừ tiếp số âm: -2 - 1 = -3.',
                  mappings: [
                    { symbolLatex: tex`-2 - 1`, expressionLatex: tex`-3`, note: 'Không phải -1!' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mẹo trừ $1$ siêu nhanh cho phân số $\frac{m}{n} - 1$: chỉ cần lấy **tử trừ mẫu**, giữ nguyên mẫu $\frac{m - n}{n}$!`,
                whyThisStep: tex`Ví dụ $\frac{2}{3} - 1 \to \frac{2 - 3}{3} = -\frac{1}{3}$ trong 1 giây không cần viết bước quy đồng!`,
                pitfallToAvoid: tex`Kiểm tra kỹ $-2 - 1 = -3$ và $\frac{2}{3} - 1 = -\frac{1}{3}$ (nhỏ hơn $1$ trừ đi $1$ phải mang dấu âm!).`
              }
            },
            {
              stepIndex: 6,
              title: 'Trả các số mũ phân số và mũ âm về dạng căn thức & mẫu dương đẹp mắt',
              actionTag: 'Đổi ngược về căn & phân thức',
              latex: tex`y' = \frac{3}{2}\hlR{\sqrt{x}} + \hlR{\frac{8}{x^3}} + \hlR{\frac{2}{\sqrt[3]{x}}}`,
              transitionLabel: 'Đổi x^(1/2) = căn(x); x^(-3) = 1/x^3; x^(-1/3) = 1/căn_3(x)',
              explanation: tex`Trả lại hình thức căn thức như đề bài: $x^{1/2} = \sqrt{x}$; mũ âm đưa xuống mẫu $8x^{-3} = \frac{8}{x^3}$; và $2x^{-1/3} = \frac{2}{x^{1/3}} = \frac{2}{\sqrt[3]{x}}$.`,
              narrationText: 'Bước sáu, trả các lũy thừa về lại dạng căn và phân thức dương: x mũ 1 phần 2 là căn x; 8 nhân x mũ âm 3 là 8 phần x mũ 3; và 2 nhân x mũ âm 1 phần 3 là 2 phần căn bậc ba của x.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-zero-neg-frac',
                  role: 'prerequisite',
                  whyUsed: 'Chuyển mũ âm xuống mẫu số và mũ 1/n về căn bậc n.',
                  mappings: [
                    { symbolLatex: tex`x^{1/2}`, expressionLatex: tex`\sqrt{x}`, note: 'Căn bậc hai' },
                    { symbolLatex: tex`8x^{-3}`, expressionLatex: tex`\frac{8}{x^3}`, note: 'Số 8 giữ nguyên trên tử!' },
                    { symbolLatex: tex`2x^{-1/3}`, expressionLatex: tex`\frac{2}{\sqrt[3]{x}}`, note: 'Số 2 giữ nguyên trên tử!' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Chỉ có chữ $x$ mang số mũ âm ($x^{-3}$ và $x^{-1/3}$), còn hệ số $8$ và $2$ mang mũ $1$ dương!`,
                whyThisStep: tex`Khi cần thay số hoặc giải phương trình $y' = 0$, dạng căn và phân thức dương dễ nhìn điều kiện và quy đồng hơn dạng mũ âm.`,
                pitfallToAvoid: tex`**Bẫy kinh điển:** Đừng kéo cả hệ số $8$ hay $2$ xuống dưới mẫu thành $\frac{1}{8x^3}$ hay $\frac{1}{2\sqrt[3]{x}}$! Số mũ âm chỉ gắn với $x$, nên $8$ và $2$ phải ở lại trên tử số!`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'q-deriv-pow-1',
          question: tex`Đạo hàm của hàm số $y = \sqrt{x^2 + 4x + 5}$ là:`,
          options: [
            tex`$\frac{1}{2\sqrt{x^2 + 4x + 5}}$`,
            tex`$\frac{2x + 4}{\sqrt{x^2 + 4x + 5}}$`,
            tex`$\frac{x + 2}{\sqrt{x^2 + 4x + 5}}$`,
            tex`$\frac{x + 4}{2\sqrt{x^2 + 4x + 5}}$`
          ],
          correctIndex: 2,
          explanation: tex`Áp dụng $(\sqrt{u})' = \frac{u'}{2\sqrt{u}}$ với $u = x^2 + 4x + 5 \implies u' = 2x + 4 = 2(x + 2)$. Rút gọn số $2$ ở tử và mẫu được $\frac{x + 2}{\sqrt{x^2 + 4x + 5}}$.`
        },
        {
          id: 'q-deriv-pow-2',
          question: tex`Với $x \neq 0$, đạo hàm của hàm số $y = -\frac{3}{x^4}$ bằng:`,
          options: [
            tex`$\frac{12}{x^5}$`,
            tex`$-\frac{12}{x^5}$`,
            tex`$\frac{12}{x^3}$`,
            tex`$-\frac{3}{4x^3}$`
          ],
          correctIndex: 0,
          explanation: tex`Viết $y = -3x^{-4} \implies y' = -3 \cdot (-4)x^{-4 - 1} = 12x^{-5} = \frac{12}{x^5}$.`
        }
      ]
    },

    // ==================== 4. ĐẠO HÀM HÀM MŨ & LOGARIT ====================
    {
      id: 'pre-deriv-exp-log',
      kind: 'prerequisite',
      courseId: 'prereq',
      chapterId: 'prereq-ch6-basic-calc',
      order: 4,
      gradeOrigin: 'Toán Lớp 11 & Lớp 12 — Đạo hàm hàm số mũ và hàm số logarit',
      title: 'Đạo hàm Hàm số Mũ (e^x, a^x) & Hàm số Logarit (ln|x|, log_a|x|)',
      shortTitle: 'Đạo hàm hàm mũ & logarit',
      level: 'co-ban',
      formulaLatex: tex`(e^x)' = e^x, \quad (a^x)' = a^x \ln a, \quad (\ln|x|)' = \frac{1}{x}, \quad (\log_a|x|)' = \frac{1}{x\ln a}`,
      conditionsLatex: tex`0 < a \neq 1; \quad \text{với } \ln|x| \text{ và } \log_a|x| \text{ cần } x \neq 0 \; (\text{nếu viết } \ln x \text{ không trị tuyệt đối thì } x > 0)`,
      plainLanguage: tex`Hàm $e^x$ là "vị vua bất tử" duy nhất của Giải tích: **đạo hàm bao nhiêu lần vẫn bằng chính nó** $(e^x)' = e^x$! Khi đổi sang cơ số $a$ bất kỳ (như $2^x, 10^x$), nó phải trả một khoản "phí đổi cơ số" là **nhân thêm $\ln a$** ở đuôi: $(a^x)' = a^x \ln a$!
Ngược lại, đạo hàm của logarit tự nhiên $(\ln|x|)' = \frac{1}{x}$ làm **biến mất hoàn toàn chữ $\ln$** chuyển thành phân thức đại số! Còn với cơ số $a$ bất kỳ $(\log_a|x|)'$, khoản "phí đổi cơ số" $\ln a$ nằm **dưới mẫu**: $\frac{1}{x\ln a}$!`,
      miniExampleLatex: tex`(2^x)' = 2^x \ln 2; \qquad (e^{5x})' = 5e^{5x}; \qquad \big(\ln(x^2 + 1)\big)' = \frac{(x^2+1)'}{x^2+1} = \frac{2x}{x^2+1}`,
      miniExampleNote: tex`Hàm mũ giữ nguyên hàm mũ; hàm $\ln u$ đạo hàm luôn ra phân thức **"Ruột phẩy chia ruột"** $\frac{u'}{u}$!`,
      variants: [
        {
          title: 'Dạng hàm hợp theo u = u(x) (Dùng trong 95% bài tập thực tế!)',
          latex: tex`(e^u)' = u' \cdot e^u, \quad (a^u)' = u' \cdot a^u \ln a, \quad (\ln|u|)' = \frac{u'}{u}, \quad (\log_a|u|)' = \frac{u'}{u\ln a}`,
          note: tex`Đặc biệt nhớ khẩu quyết vàng cho $(\ln|u|)'$: **"Đạo hàm ln u bằng u phẩy chia u"** ($\frac{u'}{u}$) — dùng ngược lại chính là nguyên hàm $\int \frac{u'}{u}\,dx = \ln|u| + C$!`
        },
        {
          title: 'Bí kíp rút gọn biểu thức ln TRƯỚC khi lấy đạo hàm!',
          latex: tex`\left(\ln\frac{A^m \cdot B^n}{C^p}\right)' = \big(m\ln A + n\ln B - p\ln C\big)' = m\frac{A'}{A} + n\frac{B'}{B} - p\frac{C'}{C}`,
          note: tex`Gặp $\ln\sqrt{\frac{x-1}{x+1}}$ mà dùng $(\ln u)' = \frac{u'}{u}$ ngay sẽ phải tính đạo hàm cả căn lẫn thương cực khổ! Hãy tách thành $\frac{1}{2}\ln(x-1) - \frac{1}{2}\ln(x+1)$ trước rồi đạo hàm trong 3 giây!`
        },
        {
          title: 'Đạo hàm hàm vừa cơ số chứa x vừa mũ chứa x: y = u(x)^v(x) (Lấy ln hai vế!)',
          latex: tex`y = u(x)^{v(x)} \; (u > 0) \implies \ln y = v(x)\ln u(x) \implies \frac{y'}{y} = v'\ln u + v\frac{u'}{u} \implies y' = u^v\left(v'\ln u + \frac{v u'}{u}\right)`,
          note: tex`Với $y = x^x$ hay $y = (\sin x)^x$, nó KHÔNG phải hàm lũy thừa $x^\alpha$ cũng KHÔNG phải hàm mũ $a^x$ — bắt buộc đổi $u^v = e^{v\ln u}$ hoặc lấy $\ln$ hai vế!`
        }
      ],
      patternRecognition: [
        tex`Biến $x$ nằm trên số mũ còn cơ số là hằng số dương ($e^{-x^2}, 3^{2x+1}, 10^{-x}$) $\implies$ dùng đạo hàm hàm mũ.`,
        tex`Biểu thức chứa $\ln(\dots)$ hoặc $\log_a(\dots)$, đặc biệt khi bên trong $\ln$ là tích, thương hoặc căn phức tạp $\implies$ dùng quy tắc logarit bung thành tổng hiệu trước rồi dùng $\frac{u'}{u}$!`,
        tex`Áp dụng quy tắc L'Hôpital khử dạng vô định $\frac{\infty}{\infty}$ hoặc $0 \cdot \infty$ chứa $\ln x$ và $e^x$, hoặc giải phương trình vi phân có nghiệm $e^{kx}$.`
      ],
      patternKeywords: [
        'dao ham ham mu', 'dao ham logarit', '(e^x)\' = e^x', '(a^x)\' = a^x ln a', '(ln x)\' = 1/x', 'u\'/u', 'lay ln hai ve'
      ],
      examTips: [
        tex`**Cách phân biệt 3 anh em dễ nhầm nhất Toán học:**
1. $x^3$ (ẩn ở đáy, số ở mũ — **Lũy thừa**): hạ mũ $(x^3)' = 3x^2$.
2. $3^x$ (số ở đáy, ẩn ở mũ — **Hàm mũ**): giữ nguyên nhân $\ln$ cơ số $(3^x)' = 3^x \ln 3$.
3. $3^3$ hay $e^2$ (cả hai đều là hằng số — **Hằng số**): đạo hàm bằng **$0$**! (Rất nhiều bạn bị đề lừa viết $(e^2)' = e^2$ hoặc $2e$!).`,
        tex`Tại sao công thức lại ghi $(\ln|x|)' = \frac{1}{x}$ cho cả $x < 0$? Vì khi $x < 0$, $|x| = -x > 0$, nên $(\ln(-x))' = \frac{(-x)'}{-x} = \frac{-1}{-x} = \frac{1}{x}$ — hai dấu trừ tự triệt tiêu!`
      ],
      classicMistakes: [
        tex`Nhầm $(a^x)'$ thành $x \cdot a^{x-1}$ (áp nhầm công thức lũy thừa cho hàm mũ!) hoặc quên nhân $\ln a$ viết $(2^x)' = 2^x$.`,
        tex`Bị lừa bởi hằng số chứa chữ $e$: viết $(e^3)' = e^3$ hoặc $3e^2$ (SAI! $e^3 \approx 20.0855$ không hề chứa biến $x$, nên $(e^3)' = \mathbf{0}$!).`,
        tex`Nhân nhầm $\ln a$ lên tử trong đạo hàm logarit: viết $(\log_2 x)' = \frac{\ln 2}{x}$ thay vì đúng phải ở dưới mẫu $\frac{1}{x\ln 2}$.`
      ],
      prerequisiteIds: ['pre-arith-frac-common', 'pre-log-def-ln', 'pre-log-product-quotient-power', 'pre-deriv-rules', 'pre-deriv-chain-basic'],
      relatedFormulaIds: ['pre-deriv-power-rad', 'pre-int-basic-table'],
      workedExamples: [
        {
          id: 'ex-deriv-explog-1',
          difficulty: 'trung-binh',
          title: 'Dùng quy tắc Logarit tách căn & thương trước khi lấy đạo hàm (Tuyệt chiêu tiết kiệm 80% thời gian!)',
          problemStatement: tex`Với $x > 1$, hãy tính và rút gọn tối giản đạo hàm của hàm số $y = \ln\sqrt{\frac{x - 1}{x + 1}} + e^2$.`,
          problemLatex: tex`y = \ln\sqrt{\frac{x - 1}{x + 1}} + e^2 \quad (x > 1) \implies y' = ?`,
          goalSummary: 'Dùng quy tắc logarit của lũy thừa (căn = mũ 1/2) và của thương tách ln phức tạp thành hiệu hai ln bậc nhất đơn giản, nhận diện e^2 là hằng số có đạo hàm bằng 0, lấy đạo hàm từng mảnh và quy đồng rút gọn.',
          finalAnswerLatex: tex`y' = \frac{1}{x^2 - 1}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Đổi căn bậc hai bên trong ln thành mũ 1/2 và hạ mũ ra trước ln',
              actionTag: 'Hạ mũ 1/2 khỏi ln',
              latex: tex`y = \ln\hlT{\left(\frac{x - 1}{x + 1}\right)^{\frac{1}{2}}} + e^2 = \hlR{\frac{1}{2}}\ln\left(\frac{x - 1}{x + 1}\right) + e^2`,
              transitionLabel: 'Đề bài xuất phát -> Chưa đạo hàm! Dùng ln(M^alpha) = alpha . ln M trước',
              explanation: tex`Với $x > 1$ thì $\frac{x - 1}{x + 1} > 0$. Thay vì lao vào đạo hàm căn thức ngay, ta đổi $\sqrt{M} = M^{1/2}$ rồi dùng tính chất logarit $\ln(M^{1/2}) = \frac{1}{2}\ln M$ đẩy $\frac{1}{2}$ xuống làm hệ số!`,
              narrationText: 'Bước một, khoan hãy lấy đạo hàm ngay! Ta đổi dấu căn bậc hai bên trong ln thành mũ 1 phần 2, rồi dùng quy tắc lô-ga-rít hạ số mũ 1 phần 2 xuống đứng trước chữ ln.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-zero-neg-frac',
                  role: 'prerequisite',
                  whyUsed: 'Đổi căn bậc hai sang mũ 1/2.',
                  mappings: [
                    { symbolLatex: tex`\sqrt{M}`, expressionLatex: tex`M^{\frac{1}{2}}`, note: 'M = (x-1)/(x+1) > 0' }
                  ]
                },
                {
                  formulaId: 'pre-log-product-quotient-power',
                  role: 'prerequisite',
                  whyUsed: 'Logarit của lũy thừa: ln(M^alpha) = alpha . ln M.',
                  mappings: [
                    { symbolLatex: tex`\alpha`, expressionLatex: tex`\frac{1}{2}`, note: 'Đưa ra trước ln' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hàm $\ln$ ôm bên trong nó căn thức, lũy thừa, tích hoặc thương!`,
                whyThisStep: tex`Dấu căn bậc hai đáng ghét đã biến mất hoàn toàn chỉ bằng một dòng logarit cơ bản!`,
                pitfallToAvoid: tex`Đừng nhầm bước hạ mũ $\frac{1}{2}$ của logarit với bước hạ mũ của đạo hàm — ở đây ta mới đang rút gọn hàm $y$ thôi!`
              }
            },
            {
              stepIndex: 2,
              title: 'Tách logarit của một thương thành hiệu hai logarit bậc nhất',
              actionTag: 'Tách ln(A/B) = ln A - ln B',
              latex: tex`y = \frac{1}{2}\Big[\hlR{\ln(x - 1) - \ln(x + 1)}\Big] + e^2 = \hlR{\frac{1}{2}\ln(x - 1) - \frac{1}{2}\ln(x + 1)} + e^2`,
              transitionLabel: 'Áp dụng ln(A/B) = ln A - ln B với x > 1 (nên x - 1 > 0, x + 1 > 0)',
              explanation: tex`Do $x > 1$ nên cả $x - 1 > 0$ và $x + 1 > 0$, ta áp dụng $\ln\left(\frac{x - 1}{x + 1}\right) = \ln(x - 1) - \ln(x + 1)$ rồi nhân phân phối $\frac{1}{2}$ vào từng hạng tử.`,
              narrationText: 'Bước hai, tiếp tục dùng quy tắc lô-ga-rít của một thương tách thành hiệu ln của x trừ 1 trừ đi ln của x cộng 1, nhân với hệ số 1 phần 2 bên ngoài.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'pre-log-product-quotient-power',
                  role: 'prerequisite',
                  whyUsed: 'Logarit của một thương bằng hiệu hai logarit: ln(M/N) = ln M - ln N.',
                  mappings: [
                    { symbolLatex: tex`M`, expressionLatex: tex`x - 1 > 0`, note: 'Tử số' },
                    { symbolLatex: tex`N`, expressionLatex: tex`x + 1 > 0`, note: 'Mẫu số' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cả căn bậc hai lẫn phân thức bên trong $\ln$ đều đã bị giải thể sạch thành hai hàm $\ln$ bậc nhất siêu đơn giản!`,
                whyThisStep: tex`Không còn phải dùng đạo hàm căn hay đạo hàm thương nữa!`,
                pitfallToAvoid: tex`Nhớ nhân hệ số $\frac{1}{2}$ cho **cả hai** hạng tử $\ln(x - 1)$ và $-\ln(x + 1)$.`
              }
            },
            {
              stepIndex: 3,
              title: 'Lấy đạo hàm từng hạng tử (Cẩn thận bẫy hằng số (e^2)\' = 0!)',
              actionTag: 'Lấy đạo hàm (ln u)\' & (e^2)\'',
              latex: tex`y' = \frac{1}{2}\cdot \hlR{\frac{(x - 1)'}{x - 1}} - \frac{1}{2}\cdot \hlR{\frac{(x + 1)'}{x + 1}} + \hlC{(e^2)'}`,
              transitionLabel: 'Áp dụng (ln u)\' = u\'/u cho hai cụm đầu và nhận diện hằng số e^2',
              explanation: tex`Áp dụng $(\ln u)' = \frac{u'}{u}$ cho $\ln(x - 1)$ và $\ln(x + 1)$. Đặc biệt chú ý cụm cuối: **$e^2$ không chứa chữ $x$ nào cả** nên nó là một hằng số thực ($\approx 7.389$), đạo hàm của hằng số bằng **$0$**!`,
              narrationText: 'Bước ba, bắt đầu lấy đạo hàm: áp dụng công thức đạo hàm ln u bằng u phẩy chia u cho hai hạng tử đầu. Đặc biệt cảnh giác ở cuối: e bình phương không chứa biến x nên là hằng số, đạo hàm của nó bằng 0!',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-exp-log',
                  role: 'primary',
                  whyUsed: 'Công thức đạo hàm hàm logarit hợp (ln u)\' = u\' / u.',
                  mappings: [
                    { symbolLatex: tex`u_1`, expressionLatex: tex`x - 1`, note: 'ln(x - 1)\' = (x - 1)\'/(x - 1)' },
                    { symbolLatex: tex`u_2`, expressionLatex: tex`x + 1`, note: 'ln(x + 1)\' = (x + 1)\'/(x + 1)' }
                  ]
                },
                {
                  formulaId: 'pre-deriv-rules',
                  role: 'prerequisite',
                  whyUsed: 'Đạo hàm của hằng số độc lập (C)\' = 0 với C = e^2.',
                  mappings: [
                    { symbolLatex: tex`(C)'`, expressionLatex: tex`(e^2)' = 0`, note: 'e^2 là hằng số, không phải e^x!' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hạng tử $+ e^2$ hay $+ \ln 5$ hay $+ \sin\frac{\pi}{3}$ đứng cộng lẻ ở cuối đề thi — đó là **bẫy hằng số** kinh điển của giảng viên đại học!`,
                whyThisStep: tex`Nhìn xem biểu thức có chứa biến $x$ không trước khi áp dụng công thức $(e^x)' = e^x$.`,
                pitfallToAvoid: tex`Ai viết $(e^2)' = e^2$ hoặc $(e^2)' = 2e$ là sập đúng cái bẫy đề bài giăng sẵn!`
              }
            },
            {
              stepIndex: 4,
              title: 'Thay (x - 1)\' = 1, (x + 1)\' = 1 và đặt thừa số chung 1/2 ra ngoài',
              actionTag: 'Tính u\' & đặt 1/2 ra ngoài',
              latex: tex`y' = \frac{1}{2}\cdot \frac{\hlR{1}}{x - 1} - \frac{1}{2}\cdot \frac{\hlR{1}}{x + 1} + 0 = \hlA{\frac{1}{2}}\left(\frac{1}{x - 1} - \frac{1}{x + 1}\right)`,
              transitionLabel: 'Tính (x - 1)\' = 1, (x + 1)\' = 1 và nhóm nhân tử chung 1/2',
              explanation: tex`Ta có $(x - 1)' = 1$ và $(x + 1)' = 1$. Đặt thừa số chung $\frac{1}{2}$ ra ngoài ngoặc để quy đồng hai phân thức gọn nhẹ bên trong.`,
              narrationText: 'Bước bốn, đạo hàm của x trừ 1 và x cộng 1 đều bằng 1. Ta đặt nhân tử chung 1 phần 2 ra ngoài ngoặc, bên trong còn 1 phần x trừ 1 trừ đi 1 phần x cộng 1.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Đặt nhân tử chung 1/2 ra ngoài hiệu hai phân thức.',
                  mappings: [
                    { symbolLatex: tex`kA - kB`, expressionLatex: tex`\frac{1}{2}\left(\frac{1}{x-1} - \frac{1}{x+1}\right)`, note: 'k = 1/2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hai phân thức có cùng hệ số $\frac{1}{2}$.`,
                whyThisStep: tex`Đặt $\frac{1}{2}$ ra ngoài giúp mẫu chung chỉ là $(x-1)(x+1)$ thay vì phải gánh thêm số $2$.`,
                pitfallToAvoid: tex`Giữ đúng dấu trừ giữa hai phân thức.`
              }
            },
            {
              stepIndex: 5,
              title: 'Quy đồng hai phân thức trong ngoặc lên mẫu chung (x - 1)(x + 1)',
              actionTag: 'Quy đồng phân thức',
              latex: tex`y' = \frac{1}{2} \cdot \frac{\hlT{(x + 1)} - \hlT{(x - 1)}}{\hlR{(x - 1)(x + 1)}} = \frac{1}{2} \cdot \frac{x + 1 \hlM{- x + 1}}{x^2 - 1}`,
              transitionLabel: 'Nhân chéo tử số (chú ý đổi dấu -(x - 1) = -x + 1!) và dùng (x-1)(x+1) = x^2 - 1',
              explanation: tex`Quy đồng trong ngoặc: tử số là $1\cdot(x + 1) - 1\cdot(x - 1) = x + 1 - x + 1$ (đổi dấu $-1$ thành $+1$ khi phá ngoặc sau dấu trừ!). Dưới mẫu áp dụng hằng đẳng thức hiệu hai bình phương $(x - 1)(x + 1) = x^2 - 1$.`,
              narrationText: 'Bước năm, quy đồng hai phân thức trong ngoặc: trên tử là x cộng 1 trừ đi mở ngoặc x trừ 1, phá ngoặc đổi dấu thành x cộng 1 trừ x cộng 1. Dưới mẫu là hằng đẳng thức x bình trừ 1.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Quy đồng 1/A - 1/B = (B - A) / (AB).',
                  mappings: [
                    { symbolLatex: tex`B - A`, expressionLatex: tex`(x + 1) - (x - 1)`, note: 'Đóng ngoặc cụm A = x - 1' }
                  ]
                },
                {
                  formulaId: 'pre-id-diff-squares',
                  role: 'prerequisite',
                  whyUsed: 'Hằng đẳng thức (x - 1)(x + 1) = x^2 - 1.',
                  mappings: [
                    { symbolLatex: tex`(a - b)(a + b)`, expressionLatex: tex`x^2 - 1`, note: 'a = x, b = 1' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dấu trừ trước $(x - 1)$ trên tử số.`,
                whyThisStep: tex`Gộp hiệu hai phân thức thành một phân thức tối giản duy nhất.`,
                pitfallToAvoid: tex`Nếu quên ngoặc quanh $(x - 1)$ viết $x + 1 - x - 1 = 0$ thì cả đạo hàm biến thành $0$ — sai thảm khốc!`
              }
            },
            {
              stepIndex: 6,
              title: 'Triệt tiêu x - x trên tử và giản ước số 2 để ra kết quả siêu gọn',
              actionTag: 'Triệt tiêu & kết luận',
              latex: tex`y' = \frac{1}{\hlC{2}} \cdot \frac{\hlC{x} + 1 \hlC{- x} + 1}{x^2 - 1} = \frac{1}{\hlC{2}} \cdot \frac{\hlC{2}}{x^2 - 1} = \hlR{\frac{1}{x^2 - 1}}`,
              transitionLabel: 'Khử x - x = 0, cộng 1 + 1 = 2 rồi giản ước 2/2 = 1',
              explanation: tex`Trên tử: $x - x = 0$ và $1 + 1 = 2$. Nhân với $\frac{1}{2}$ ở ngoài thì số $2$ ở tử và mẫu tự triệt tiêu hoàn toàn, để lại kết quả gọn đến khó tin: $y' = \frac{1}{x^2 - 1}$!`,
              narrationText: 'Bước sáu, trên tử x trừ x hết, 1 cộng 1 bằng 2. Giản ước số 2 trên tử với mẫu số 2 ở bên ngoài, ta thu được kết quả cuối cùng siêu gọn là y phẩy bằng 1 phần x bình phương trừ 1.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-muldiv',
                  role: 'prerequisite',
                  whyUsed: 'Giản ước thừa số chung 2 ở tử và mẫu.',
                  mappings: [
                    { symbolLatex: tex`\frac{1}{2}\cdot\frac{2}{x^2-1}`, expressionLatex: tex`\frac{1}{x^2 - 1}`, note: 'Triệt tiêu 2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Nhìn ngược lại từ đáp số: chính nhờ kết quả này mà nguyên hàm $\int \frac{dx}{x^2 - 1}$ bằng $\frac{1}{2}\ln\left|\frac{x - 1}{x + 1}\right| + C$!`,
                whyThisStep: tex`Bạn vừa tự tay chứng minh một trong những công thức tích phân hữu tỉ quan trọng nhất Giải tích 1!`,
                pitfallToAvoid: tex`Đừng quên kiểm tra dấu: với $x > 1$ thì $x^2 - 1 > 0 \implies y' > 0$ (hàm đồng biến).`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'q-deriv-explog-1',
          question: tex`Đạo hàm của hàm số $y = 3^x + x^3 + 3^3$ là:`,
          options: [
            tex`$x\cdot 3^{x-1} + 3x^2 + 3\cdot 3^2$`,
            tex`$3^x \ln 3 + 3x^2 + 27$`,
            tex`$3^x \ln 3 + 3x^2$`,
            tex`$\frac{3^x}{\ln 3} + 3x^2$`
          ],
          correctIndex: 2,
          explanation: tex`Phân biệt 3 loại: $3^x$ là hàm mũ $\to 3^x\ln 3$; $x^3$ là hàm lũy thừa $\to 3x^2$; còn $3^3 = 27$ là hằng số nên đạo hàm bằng $0$! Tổng lại là $3^x\ln 3 + 3x^2$.`
        },
        {
          id: 'q-deriv-explog-2',
          question: tex`Với $x > 0$, đạo hàm của hàm số $y = \log_2(5x)$ bằng:`,
          options: [
            tex`$\frac{1}{x\ln 2}$`,
            tex`$\frac{5}{x\ln 2}$`,
            tex`$\frac{1}{5x\ln 2}$`,
            tex`$\frac{\ln 2}{x}$`
          ],
          correctIndex: 0,
          explanation: tex`Áp dụng $(\log_a u)' = \frac{u'}{u\ln a}$ với $u = 5x \implies u' = 5$: $y' = \frac{5}{5x\ln 2} = \frac{1}{x\ln 2}$ (số $5$ ở tử và mẫu tự rút gọn!).`
        }
      ]
    },

    // ==================== 5. BẢNG ĐẠO HÀM LƯỢNG GIÁC, LƯỢNG GIÁC NGƯỢC & HYPERBOLIC ====================
    {
      id: 'pre-deriv-trig-inv-hyp',
      kind: 'prerequisite',
      courseId: 'prereq',
      chapterId: 'prereq-ch6-basic-calc',
      order: 5,
      gradeOrigin: 'Toán Lớp 11 & Giải tích 1 — Bảng đạo hàm hàm lượng giác, hàm ngược và hyperbolic',
      title: 'Bảng Đạo hàm Lượng giác, Lượng giác ngược (arcsin, arctan...) & Hyperbolic',
      shortTitle: 'Đạo hàm Lượng giác, Arc & Hyp',
      level: 'trung-binh',
      formulaLatex: tex`(\sin x)' = \cos x, \; (\cos x)' = -\sin x, \; (\tan x)' = \frac{1}{\cos^2 x}, \; (\cot x)' = -\frac{1}{\sin^2 x}; \quad (\arcsin x)' = \frac{1}{\sqrt{1 - x^2}}, \; (\arctan x)' = \frac{1}{1 + x^2}`,
      conditionsLatex: tex`(\arccos x)' = -\frac{1}{\sqrt{1 - x^2}} \; (|x| < 1); \quad (\operatorname{arccot} x)' = -\frac{1}{1 + x^2}; \quad (\sinh x)' = \cosh x, \; (\cosh x)' = \sinh x`,
      plainLanguage: tex`Làm sao thuộc trọn **11 công thức** này trong 1 phút mà không bao giờ lộn dấu cộng/trừ? Hãy nắm **3 quy luật đối xứng siêu việt**:
1. **Quy luật chữ "C" (Co-) trong Lượng giác & Lượng giác ngược:** Mọi hàm bắt đầu bằng tiền tố **"co-"** ($\mathbf{co}\text{s } x$, $\mathbf{co}\text{t } x$, $\text{arc}\mathbf{co}\text{s } x$, $\text{arc}\mathbf{co}\text{t } x$) khi lấy đạo hàm **ĐỀU MANG DẤU TRỪ ($-$)**! Các hàm không có "co-" ($\sin, \tan, \arcsin, \arctan$) đều mang dấu **DƯƠNG ($+$)**!
2. **Hàm lượng giác ngược biến thành Đại số:** $(\arcsin x)' = \frac{1}{\sqrt{1 - x^2}}$ (có căn bậc hai vì $|\sin| \le 1$ cần $1 - x^2 > 0$), còn $(\arctan x)' = \frac{1}{1 + x^2}$ (không có căn, xác định với mọi $x \in \mathbb{R}$!).
3. **Hàm Hyperbolic KHÔNG CÓ DẤU TRỪ cho cosh:** $(\sinh x)' = \cosh x$ và **$(\cosh x)' = +\sinh x$** (cả hai đều dương vì $\frac{1}{2}(e^x + e^{-x})' = \frac{1}{2}(e^x - e^{-x}) = +\sinh x$)!`,
      miniExampleLatex: tex`(\arctan 3x)' = \frac{(3x)'}{1 + (3x)^2} = \frac{3}{1 + 9x^2}; \qquad (\cosh 2x)' = +2\sinh 2x \quad (\text{KHÔNG có dấu trừ!})`,
      miniExampleNote: tex`Khi áp cho hàm hợp $u$, nhớ bình phương **toàn bộ $u$** dưới mẫu: $(3x)^2 = 9x^2$ chứ không phải $3x^2$!`,
      variants: [
        {
          title: 'Dạng hàm hợp theo u = u(x) cho Lượng giác thường',
          latex: tex`(\sin u)' = u'\cos u, \quad (\cos u)' = -u'\sin u, \quad (\tan u)' = \frac{u'}{\cos^2 u} = u'(1 + \tan^2 u), \quad (\cot u)' = -\frac{u'}{\sin^2 u}`,
          note: tex`Biến thể $(\tan x)' = 1 + \tan^2 x$ cực kỳ hữu ích khi tính đạo hàm cấp 2, cấp 3 khai triển Maclaurin của hàm $\tan x$!`
        },
        {
          title: 'Dạng hàm hợp theo u = u(x) cho Lượng giác ngược (Cực hay dùng cho L\'Hôpital & Tích phân từng phần!)',
          latex: tex`(\arcsin u)' = \frac{u'}{\sqrt{1 - u^2}}, \quad (\arccos u)' = -\frac{u'}{\sqrt{1 - u^2}}, \quad (\arctan u)' = \frac{u'}{1 + u^2}, \quad (\operatorname{arccot} u)' = -\frac{u'}{1 + u^2}`,
          note: tex`Khi tính tích phân từng phần $\int \arctan x\,dx$ hay $\int x\arcsin x\,dx$, ta luôn đặt $u = \arctan x$ hoặc $\arcsin x$ để lấy vi phân $du$ biến nó thành hàm đại số!`
        },
        {
          title: 'Trọn bộ Đạo hàm Hàm Hyperbolic (sinh, cosh, tanh)',
          latex: tex`(\sinh u)' = u'\cosh u, \qquad (\cosh u)' = +u'\sinh u, \qquad (\tanh u)' = \frac{u'}{\cosh^2 u} = u'(1 - \tanh^2 u)`,
          note: tex`Chỉ cần chú ý duy nhất $(\cosh u)' = +u'\sinh u$ mang dấu **cộng**, còn $(\tanh u)' = \frac{u'}{\cosh^2 u}$ giống hệt $(\tan u)'$!`
        }
      ],
      patternRecognition: [
        tex`Tính tích phân từng phần chứa $\arcsin, \arccos, \arctan$ (nhóm **I** — Inverse trig đứng đầu bảng ưu tiên **ILATE / LIATE**!) cần lấy vi phân $du$.`,
        tex`Áp dụng quy tắc L'Hôpital khử dạng vô định $\frac{0}{0}$ có chứa $\arctan u - u$, $\arcsin u$, $\tan u - \sin u$ hoặc $\cosh u - 1$.`,
        tex`Kiểm tra nghiệm phương trình vi phân $y'' - k^2 y = 0$ có nghiệm tổng quát $y = C_1\cosh(kx) + C_2\sinh(kx)$.`
      ],
      patternKeywords: [
        'dao ham luong giac', 'dao ham arcsin', 'dao ham arctan', '1/(1+x^2)', '1/can(1-x^2)', 'dao ham sinh cosh', '(cos x)\' = -sin x'
      ],
      examTips: [
        tex`Khi áp dụng $(\arctan u)' = \frac{u'}{1 + u^2}$ hoặc $(\arcsin u)' = \frac{u'}{\sqrt{1 - u^2}}$ với $u$ là tích như $u = 2x$ hay $u = \frac{x}{a}$, **bắt buộc bọc ngoặc bình phương cả cụm**: $(2x)^2 = 4x^2$! Viết $1 + 2x^2$ là mất sạch điểm!`,
        tex`Đừng nhầm dấu đạo hàm với dấu nguyên hàm của $\sin, \cos$: **Đạo hàm** của $\cos x$ ra **$-\sin x$**, nên ngược lại **Nguyên hàm** của $\cos x$ là **$+\sin x + C$**!`
      ],
      classicMistakes: [
        tex`Quên dấu trừ ở $(\cos x)' = -\sin x$, $(\cot x)' = -\frac{1}{\sin^2 x}$, $(\arccos x)' = -\frac{1}{\sqrt{1 - x^2}}$ (hãy nhớ quy luật chữ **"Co-"** luôn có dấu trừ!).`,
        tex`Ngược lại, tự thêm dấu trừ oan cho $(\cosh x)' = -\sinh x$ (SAI! Đạo hàm $\cosh x$ là **$+\sinh x$** không có dấu trừ!).`,
        tex`Quên bình phương hệ số trong $u^2$: viết $(\arcsin 3x)' = \frac{3}{\sqrt{1 - 3x^2}}$ thay vì đúng là $\frac{3}{\sqrt{1 - (3x)^2}} = \frac{3}{\sqrt{1 - 9x^2}}$.`
      ],
      prerequisiteIds: ['pre-pow-basic-rules', 'pre-rad-nth-rules', 'pre-trig-fundamental', 'pre-trig-inverse', 'pre-trig-hyperbolic', 'pre-deriv-chain-basic'],
      relatedFormulaIds: ['pre-deriv-rules', 'pre-int-basic-table'],
      workedExamples: [
        {
          id: 'ex-deriv-trig-1',
          difficulty: 'trung-binh',
          title: 'Tính và rút gọn đạo hàm tổng hợp của arctan(2x), arccos(x) và cosh(3x)',
          problemStatement: tex`Với $x \in (-1, 1)$, hãy tính đạo hàm của hàm số $y = \arctan(2x) + \arccos x - \cosh(3x)$.`,
          problemLatex: tex`y = \arctan(2x) + \arccos x - \cosh(3x) \quad (|x| < 1) \implies y' = ?`,
          goalSummary: 'Tách đạo hàm từng hạng tử, áp dụng (arctan u)\' = u\'/(1 + u^2) có đóng ngoặc (2x)^2, nhớ dấu âm của (arccos x)\' và dấu dương của (cosh u)\' = +u\' sinh u.',
          finalAnswerLatex: tex`y' = \frac{2}{1 + 4x^2} - \frac{1}{\sqrt{1 - x^2}} - 3\sinh(3x)`,
          steps: [
            {
              stepIndex: 1,
              title: 'Tách đạo hàm của tổng và hiệu thành ba đạo hàm riêng biệt',
              actionTag: 'Tách tổng hiệu đạo hàm',
              latex: tex`y' = \hlT{\big(\arctan(2x)\big)'} + \hlT{(\arccos x)'} - \hlT{\big(\cosh(3x)\big)'}`,
              transitionLabel: 'Đề bài xuất phát -> Áp dụng (A + B - C)\' = A\' + B\' - C\'',
              explanation: tex`Dùng quy tắc tuyến tính của đạo hàm để tách hàm $y$ thành 3 bài toán nhỏ độc lập, xử lý cẩn thận dấu và hệ số hàm hợp của từng cụm.`,
              narrationText: 'Bước một, tách đạo hàm của biểu thức thành tổng và hiệu của ba đạo hàm thành phần: đạo hàm arctan 2x, cộng đạo hàm arccos x, trừ đạo hàm cosh 3x.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-rules',
                  role: 'prerequisite',
                  whyUsed: 'Quy tắc đạo hàm của tổng và hiệu: (u + v - w)\' = u\' + v\' - w\'.',
                  mappings: [
                    { symbolLatex: tex`u, v, w`, expressionLatex: tex`\arctan(2x),\; \arccos x,\; \cosh(3x)`, note: '3 hạng tử độc lập' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Ba hàm thuộc 3 nhóm dễ nhầm dấu nhất: $\arctan$ (hàm hợp), $\arccos$ (có tiền tố "co-"), và $\cosh$ (hyperbolic)!`,
                whyThisStep: tex`Tách riêng từng cụm giúp ta tập trung soi bẫy của từng hàm một.`,
                pitfallToAvoid: tex`Giữ nguyên dấu trừ đứng trước $\big(\cosh(3x)\big)'$ của đề bài.`
              }
            },
            {
              stepIndex: 2,
              title: 'Tính đạo hàm cụm thứ nhất: (arctan 2x)\' = (2x)\' / [1 + (2x)^2]',
              actionTag: 'Đạo hàm arctan(2x)',
              latex: tex`\big(\arctan(2x)\big)' = \frac{\hlT{(2x)'}}{1 + \hlA{(2x)^2}}`,
              transitionLabel: 'Áp dụng (arctan u)\' = u\' / (1 + u^2) với u = 2x (bọc ngoặc quanh 2x!)',
              explanation: tex`Áp dụng công thức hàm hợp $(\arctan u)' = \frac{u'}{1 + u^2}$ với $u = 2x$ (không có chữ "co-" nên mang dấu dương, mẫu không có căn!). Đặc biệt **bắt buộc bọc ngoặc $(2x)^2$** dưới mẫu!`,
              narrationText: 'Bước hai, tính đạo hàm cụm đầu tiên arctan 2x: bằng đạo hàm của ruột 2x chia cho 1 cộng mở ngoặc 2x tất cả bình phương.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-trig-inv-hyp',
                  role: 'primary',
                  whyUsed: 'Công thức đạo hàm arctan: (arctan x)\' = 1 / (1 + x^2).',
                  mappings: [
                    { symbolLatex: tex`x \to u`, expressionLatex: tex`2x`, note: 'Mẫu số là 1 + u^2' }
                  ]
                },
                {
                  formulaId: 'pre-deriv-chain-basic',
                  role: 'prerequisite',
                  whyUsed: 'Nhân tử số với đạo hàm phần ruột u\' = (2x)\'.',
                  mappings: [
                    { symbolLatex: tex`u'`, expressionLatex: tex`(2x)'`, note: 'Đạo hàm hàm hợp' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đối số của $\arctan$ là $2x$ có hệ số $2$ đi kèm $x$.`,
                whyThisStep: tex`Viết ngoặc $(2x)^2$ tường minh đảm bảo cả số $2$ lẫn chữ $x$ đều được bình phương ở bước sau.`,
                pitfallToAvoid: tex`Hai lỗi hay gặp: quên $(2x)' = 2$ trên tử, hoặc viết mẫu thành $1 + 2x^2$ thay vì $1 + 4x^2$!`
              }
            },
            {
              stepIndex: 3,
              title: 'Rút gọn tử và mẫu của cụm arctan(2x)\' thành 2 / (1 + 4x^2)',
              actionTag: 'Bình phương (2x)^2 = 4x^2',
              latex: tex`\big(\arctan(2x)\big)' = \frac{\hlR{2}}{1 + \hlR{4x^2}}`,
              transitionLabel: 'Tính (2x)\' = 2 và (2x)^2 = 2^2 . x^2 = 4x^2',
              explanation: tex`Trên tử: $(2x)' = 2$. Dưới mẫu: áp dụng $(ab)^2 = a^2 b^2$ được $(2x)^2 = 2^2 x^2 = 4x^2$.`,
              narrationText: 'Bước ba, rút gọn cụm đầu tiên: đạo hàm của 2x bằng 2 trên tử; dưới mẫu 2x tất cả bình phương bằng 4 x bình. Ta được 2 phần 1 cộng 4 x bình.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: 'Lũy thừa của một tích: (2x)^2 = 2^2 . x^2 = 4x^2.',
                  mappings: [
                    { symbolLatex: tex`(2x)^2`, expressionLatex: tex`4x^2`, note: '2^2 = 4' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hệ số $2$ trên tử và $4$ ở hạng tử $4x^2$ dưới mẫu.`,
                whyThisStep: tex`Hoàn tất mảnh ghép thứ nhất gọn gàng.`,
                pitfallToAvoid: tex`Tuyệt đối **không rút gọn** số $2$ trên tử với số $4$ trong $1 + 4x^2$ vì dưới mẫu đang vướng phép cộng $1 + (\dots)$!`
              }
            },
            {
              stepIndex: 4,
              title: 'Tính đạo hàm cụm thứ hai: (arccos x)\' mang dấu TRỪ (quy luật chữ Co-!)',
              actionTag: 'Đạo hàm arccos x (có dấu trừ!)',
              latex: tex`(\arccos x)' = \hlM{-}\hlR{\frac{1}{\sqrt{1 - x^2}}} \quad (|x| < 1)`,
              transitionLabel: 'Hàm arc-CO-s có tiền tố "co-" => mang dấu TRỪ trước 1 / căn(1 - x^2)',
              explanation: tex`Theo quy luật chữ **"Co-"**, $(\arccos x)' = -(\arcsin x)' = -\frac{1}{\sqrt{1 - x^2}}$ với mọi $x \in (-1, 1)$.`,
              narrationText: 'Bước bốn, tính đạo hàm cụm thứ hai arccos x: vì hàm arccos có tiền tố co nên đạo hàm bắt buộc mang dấu trừ, bằng âm 1 phần căn bậc hai của 1 trừ x bình.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-trig-inv-hyp',
                  role: 'primary',
                  whyUsed: 'Công thức đạo hàm hàm arccos x = -1 / căn(1 - x^2).',
                  mappings: [
                    { symbolLatex: tex`(\arccos x)'`, expressionLatex: tex`-\frac{1}{\sqrt{1 - x^2}}`, note: 'Ngược dấu với (arcsin x)\'' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tên hàm $\arccos$ chứa tiền tố "co-".`,
                whyThisStep: tex`Quy luật chữ "Co-" giúp chốt dấu âm ngay trong nửa giây không bao giờ lăn tăn!`,
                pitfallToAvoid: tex`Đừng nhầm mẫu số của $\arccos x$ (có căn $\sqrt{1 - x^2}$, dấu trừ trong căn) với mẫu số của $\arctan x$ ($1 + x^2$, không căn, dấu cộng)!`
              }
            },
            {
              stepIndex: 5,
              title: 'Tính đạo hàm cụm thứ ba: (cosh 3x)\' = +3 sinh(3x) (KHÔNG có dấu trừ!)',
              actionTag: 'Đạo hàm cosh(3x) (dấu dương!)',
              latex: tex`\big(\cosh(3x)\big)' = \hlT{(3x)'} \cdot \hlR{+\sinh(3x)} = \hlR{3\sinh(3x)}`,
              transitionLabel: 'Áp dụng (cosh u)\' = +u\' . sinh u (Hyperbolic cosh KHÔNG đổi dấu!)',
              explanation: tex`Khác với lượng giác thường $(\cos u)' = -u'\sin u$, hàm **Hyperbolic** $(\cosh u)' = +u'\sinh u$ mang dấu **DƯƠNG**! Với $u = 3x \implies u' = 3$, ta được $\big(\cosh(3x)\big)' = +3\sinh(3x)$.`,
              narrationText: 'Bước năm, tính đạo hàm cụm thứ ba cosh 3x: nhớ kỹ đạo hàm của hàm hai-pơ-bô-lích cosh mang dấu dương chứ không có dấu trừ như cos thường! Nhân thêm đạo hàm ruột 3x bằng 3, ta được dương 3 sinh 3x.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-trig-inv-hyp',
                  role: 'primary',
                  whyUsed: 'Đạo hàm hàm hyperbolic cosh: (cosh x)\' = +sinh x.',
                  mappings: [
                    { symbolLatex: tex`(\cosh u)'`, expressionLatex: tex`+u'\sinh u`, note: 'Mang dấu dương!' }
                  ]
                },
                {
                  formulaId: 'pre-deriv-chain-basic',
                  role: 'prerequisite',
                  whyUsed: 'Nhân hệ số đạo hàm ruột (3x)\' = 3.',
                  mappings: [
                    { symbolLatex: tex`u`, expressionLatex: tex`3x \implies u' = 3`, note: 'Bật số 3 ra trước' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Chữ "h" ở cuối $\cosh$ nhắc bạn nó là hàm mũ $\frac{e^u + e^{-u}}{2}$, không phải hàm lượng giác đường tròn!`,
                whyThisStep: tex`Nếu quên dấu, nhẩm nhanh $\left(\frac{e^u + e^{-u}}{2}\right)' = \frac{e^u - e^{-u}}{2} \cdot u' = +\sinh u \cdot u'$ — thấy rõ dấu cộng ngay lập tức!`,
                pitfallToAvoid: tex`Ai theo quán tính viết $(\cosh 3x)' = -3\sinh 3x$ thì khi gặp dấu trừ của đề bài sẽ biến thành $+3\sinh 3x$ (sai dấu!).`
              }
            },
            {
              stepIndex: 6,
              title: 'Ghép cả ba kết quả theo đúng dấu của đề bài',
              actionTag: 'Ghép kết quả hoàn chỉnh',
              latex: tex`y' = \frac{2}{1 + 4x^2} + \left(\hlM{-\frac{1}{\sqrt{1 - x^2}}}\right) - \big(\hlT{3\sinh(3x)}\big) = \hlR{\frac{2}{1 + 4x^2} - \frac{1}{\sqrt{1 - x^2}} - 3\sinh(3x)}`,
              transitionLabel: 'Thay 3 đạo hàm thành phần vào y\' = A\' + B\' - C\'',
              explanation: tex`Ghép lại vào biểu thức bước 1: dấu $+$ gặp $-\frac{1}{\sqrt{1-x^2}}$ thành dấu $-$; còn dấu $-$ của đề bài trước $+3\sinh(3x)$ giữ thành $-3\sinh(3x)$.`,
              narrationText: 'Bước sáu, ghép cả ba kết quả vào biểu thức tổng hợp và làm gọn dấu, ta thu được đáp số hoàn chỉnh: 2 phần 1 cộng 4 x bình, trừ 1 phần căn của 1 trừ x bình, trừ 3 sinh 3x.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Phá ngoặc quy tắc dấu: +(-A) = -A và -(+B) = -B.',
                  mappings: [
                    { symbolLatex: tex`+ \left(-\frac{1}{\sqrt{1-x^2}}\right)`, expressionLatex: tex`-\frac{1}{\sqrt{1-x^2}}`, note: 'Cộng với số âm thành trừ' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mỗi hạng tử có một mẫu số / bản chất hàm khác nhau nên đây đã là dạng rút gọn cuối cùng.`,
                whyThisStep: tex`Kiểm tra lại một lượt 3 dấu của 3 hạng tử trước khi chốt bài.`,
                pitfallToAvoid: tex`Không cần quy đồng hai phân thức $\frac{2}{1+4x^2}$ và $\frac{1}{\sqrt{1-x^2}}$ vì một bên là đa thức, một bên là căn thức.`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'q-deriv-trig-1',
          question: tex`Trong 4 công thức đạo hàm dưới đây, công thức nào bị **SAI DẤU**?`,
          options: [
            tex`$(\cos x)' = -\sin x$`,
            tex`$(\cot x)' = -\frac{1}{\sin^2 x}$`,
            tex`$(\arccos x)' = -\frac{1}{\sqrt{1 - x^2}}$`,
            tex`$(\cosh x)' = -\sinh x$`
          ],
          correctIndex: 3,
          explanation: tex`Ba hàm lượng giác và lượng giác ngược có chữ "co-" ($\cos, \cot, \arccos$) đều có dấu trừ là ĐÚNG; riêng hàm Hyperbolic $(\cosh x)' = +\sinh x$ mang dấu **DƯƠNG**, nên đáp án D sai dấu!`
        },
        {
          id: 'q-deriv-trig-2',
          question: tex`Đạo hàm của hàm số $y = \arcsin(3x)$ (với $|x| < \frac{1}{3}$) là:`,
          options: [
            tex`$\frac{1}{\sqrt{1 - 9x^2}}$`,
            tex`$\frac{3}{\sqrt{1 - 3x^2}}$`,
            tex`$\frac{3}{\sqrt{1 - 9x^2}}$`,
            tex`$-\frac{3}{\sqrt{1 - 9x^2}}$`
          ],
          correctIndex: 2,
          explanation: tex`Áp dụng $(\arcsin u)' = \frac{u'}{\sqrt{1 - u^2}}$ với $u = 3x \implies u' = 3$ và $u^2 = (3x)^2 = 9x^2$, ta được $\frac{3}{\sqrt{1 - 9x^2}}$.`
        }
      ]
    },

    // ==================== 6. TÍNH CHẤT TUYẾN TÍNH & BẢNG NGUYÊN HÀM SƠ CẤP CƠ BẢN ====================
    {
      id: 'pre-int-basic-table',
      kind: 'prerequisite',
      courseId: 'prereq',
      chapterId: 'prereq-ch6-basic-calc',
      order: 6,
      gradeOrigin: 'Toán Lớp 12 & Giải tích 1 — Bảng nguyên hàm các hàm số sơ cấp cơ bản',
      title: 'Tính chất Tuyến tính & Bảng Nguyên hàm Sơ cấp Chuẩn Đại học (Kèm mở rộng ax + b)',
      shortTitle: 'Bảng nguyên hàm sơ cấp chuẩn',
      level: 'co-ban',
      formulaLatex: tex`\int x^\alpha\,dx = \frac{x^{\alpha + 1}}{\alpha + 1} + C \; (\alpha \neq -1), \quad \int \frac{dx}{x} = \ln|x| + C, \quad \int e^x\,dx = e^x + C, \quad \int \frac{dx}{a^2 + x^2} = \frac{1}{a}\arctan\frac{x}{a} + C`,
      conditionsLatex: tex`\int [k f(x) \pm m g(x)]\,dx = k\int f(x)\,dx \pm m\int g(x)\,dx; \quad \int \frac{dx}{\sqrt{a^2 - x^2}} = \arcsin\frac{x}{a} + C \; (a > 0,\; |x| < a)`,
      plainLanguage: tex`**Nguyên hàm là cuốn phim quay ngược của Đạo hàm!** Đạo hàm hỏi *"Cho $F(x)$, đạo hàm ra gì?"*, còn Nguyên hàm $\int f(x)\,dx$ hỏi *"Hàm $F(x)$ nào mà khi đạo hàm lại ra đúng $f(x)$?"* — và luôn phải **cộng hằng số $+ C$** ở đuôi (vì mọi hằng số đạo hàm đều bằng $0$)!
Hãy khắc cốt ghi tâm **4 cặp song sinh vàng** quyết định vận mệnh môn Giải tích 1 & Toán cao cấp 2:
1. **Lũy thừa (Tăng mũ lên 1 rồi chia cho mũ mới!):** $\int x^\alpha\,dx = \frac{x^{\alpha+1}}{\alpha+1} + C$, **TRỪ trường hợp duy nhất $\alpha = -1$** (tức $\int x^{-1}\,dx = \int \frac{dx}{x}$) không chia cho $0$ được mà nhảy sang **$\ln|x| + C$** (bắt buộc có dấu giá trị tuyệt đối $|x|$)!
2. **Đảo dấu Lượng giác so với Đạo hàm:** $\int \cos x\,dx = +\sin x + C$ (dương!), còn $\int \sin x\,dx = -\cos x + C$ (âm! — vì $(-\cos x)' = +\sin x$)!
3. **Hai viên ngọc mới của Đại học (cấp 3 không dạy trực tiếp nhưng thi đại học câu nào cũng có!):**
   - Mẫu tổng bình phương $\int \frac{dx}{a^2 + x^2} = \mathbf{\frac{1}{a}}\arctan\frac{x}{a} + C$ (**CÓ** hệ số $\frac{1}{a}$ đằng trước!).
   - Mẫu căn hiệu bình phương $\int \frac{dx}{\sqrt{a^2 - x^2}} = \arcsin\frac{x}{a} + C$ (**KHÔNG CÓ** $\frac{1}{a}$ đằng trước!).`,
      miniExampleLatex: tex`\int \frac{dx}{9 + x^2} = \int \frac{dx}{3^2 + x^2} = \frac{1}{3}\arctan\frac{x}{3} + C; \qquad \int \frac{dx}{\sqrt{9 - x^2}} = \arcsin\frac{x}{3} + C`,
      miniExampleNote: tex`Nhìn $9 = 3^2 \implies a = 3$ (không phải $a = 9$!); $\arctan$ có $\frac{1}{3}$ ở đầu, còn $\arcsin$ thì KHÔNG có $\frac{1}{3}$!`,
      variants: [
        {
          title: 'Bảng Nguyên hàm Lượng giác & Hàm mũ a^x đầy đủ',
          latex: tex`\int \sin x\,dx = -\cos x + C, \quad \int \cos x\,dx = \sin x + C, \quad \int \frac{dx}{\cos^2 x} = \tan x + C, \quad \int \frac{dx}{\sin^2 x} = -\cot x + C, \quad \int a^x\,dx = \frac{a^x}{\ln a} + C`,
          note: tex`Đạo hàm $(a^x)'$ thì **nhân** $\ln a$, nên ngược lại nguyên hàm $\int a^x\,dx$ thì **chia** cho $\ln a$!`
        },
        {
          title: 'Định lý Mở rộng Tuyến tính f(kx + b) -> CHIA cho hệ số k! (Tiết kiệm 100 bước đổi biến t = kx + b)',
          latex: tex`\int F'(x)\,dx = F(x) + C \implies \int F'(kx + b)\,dx = \frac{1}{k}F(kx + b) + C \quad (k \neq 0)`,
          note: tex`Ví dụ: $\int e^{-3x}\,dx = -\frac{1}{3}e^{-3x} + C$; $\int \cos(5x)\,dx = \frac{1}{5}\sin(5x) + C$; $\int \frac{dx}{2x - 7} = \frac{1}{2}\ln|2x - 7| + C$! (Đạo hàm nhân $k$, nguyên hàm **chia $k$**!).`
        },
        {
          title: 'Hai nguyên hàm mở rộng Hyperbolic / Logarit (Mẫu hiệu hai bình phương & Căn tổng/hiệu)',
          latex: tex`\int \frac{dx}{x^2 - a^2} = \frac{1}{2a}\ln\left|\frac{x - a}{x + a}\right| + C; \qquad \int \frac{dx}{\sqrt{x^2 \pm a^2}} = \ln\left|x + \sqrt{x^2 \pm a^2}\right| + C`,
          note: tex`Gặp $\frac{1}{x^2 - a^2}$ (có dấu trừ) ra **$\frac{1}{2a}\ln$**, còn gặp $\frac{1}{x^2 + a^2}$ (dấu cộng) ra **$\frac{1}{a}\arctan$** — phân biệt thật kỹ dấu dưới mẫu!`
        }
      ],
      patternRecognition: [
        tex`Tích phân không có quy tắc cho Tích hay Thương! Hễ thấy tích hoặc thương sơ cấp kiểu $\int \frac{(x+1)^2}{\sqrt{x}}\,dx$ hay $\int \sin^2 x\,dx$: phải **khai triển, chia từng hạng tử cho mẫu hoặc hạ bậc** để đưa về tổng các nguyên hàm trong bảng cơ bản!`,
        tex`Mẫu số có dạng $x^2 + k$ ($k > 0$, ví dụ $x^2 + 4, x^2 + 5$): viết ngay $k = (\sqrt{k})^2 = a^2$ để áp công thức $\frac{1}{a}\arctan\frac{x}{a} + C$.`,
        tex`Giải phương trình vi phân tách biến $g(y)\,dy = f(x)\,dx$, tích phân kép $\iint_D f(x,y)\,dx\,dy$ — bước kết thúc cuối cùng luôn là tra bảng nguyên hàm này!`
      ],
      patternKeywords: [
        'bang nguyen ham co ban', 'x^(alpha+1)/(alpha+1)', 'ln|x| + C', '1/(a^2 + x^2)', '(1/a) arctan(x/a)', 'arcsin(x/a)', 'chia he so a'
      ],
      examTips: [
        tex`**Vũ khí tối thượng kiểm tra nguyên hàm 100% không bao giờ sai:** Tính xong $\int f(x)\,dx = F(x) + C$, hãy nhẩm **đạo hàm ngược lại $F'(x)$** trong 3 giây! Nếu $F'(x)$ lệch dấu trừ hay thiếu thừa số $\frac{1}{3}$ so với $f(x)$ ban đầu, bạn sẽ phát hiện và sửa ngay tại chỗ!`,
        tex`Với số không chính phương như $\int \frac{dx}{x^2 + 5}$, đừng bối rối! Cứ viết $5 = (\sqrt{5})^2$ thì $a = \sqrt{5}$, kết quả là $\frac{1}{\sqrt{5}}\arctan\left(\frac{x}{\sqrt{5}}\right) + C$!`
      ],
      classicMistakes: [
        tex`**Tách tích phân của một tích thành tích hai tích phân:** Viết $\int x \cdot e^x\,dx = \left(\int x\,dx\right)\cdot\left(\int e^x\,dx\right)$ (TỘI ĐỒ SỐ 1 TRONG GIẢI TÍCH! Tích phân chỉ tách được cho cộng/trừ, còn phép nhân phải dùng tích phân từng phần hoặc đổi biến!).`,
        tex`Quên hằng số **$+ C$** trong bài tính nguyên hàm bất định (hoặc quên dấu trị tuyệt đối trong $\ln|x|$), và quên hệ số $\frac{1}{a}$ trước $\arctan\frac{x}{a}$!`,
        tex`Nhầm dấu nguyên hàm $\int \sin x\,dx = \cos x + C$ (thiếu dấu trừ! Phải là $-\cos x + C$ vì $(-\cos x)' = +\sin x$).`
      ],
      prerequisiteIds: ['pre-arith-frac-common', 'pre-pow-zero-neg-frac', 'pre-log-def-ln', 'pre-trig-inverse', 'pre-deriv-rules', 'pre-deriv-power-rad', 'pre-deriv-exp-log', 'pre-deriv-trig-inv-hyp'],
      relatedFormulaIds: ['pre-trig-power-reduction', 'pre-poly-partial-fractions'],
      workedExamples: [
        {
          id: 'ex-int-basic-1',
          difficulty: 'trung-binh',
          title: 'Biến đổi đại số đưa về tổng các nguyên hàm sơ cấp & mở rộng bậc nhất',
          problemStatement: tex`Tính nguyên hàm bất định $I = \int \left(\frac{x^3 - 2x}{x^2} + e^{-3x} + \frac{6}{x^2 + 9}\right)dx$ (với $x \neq 0$).`,
          problemLatex: tex`I = \int \left(\frac{x^3 - 2x}{x^2} + e^{-3x} + \frac{6}{x^2 + 9}\right)dx \quad (x \neq 0)`,
          goalSummary: 'Chia từng hạng tử của phân thức đầu tiên cho mẫu x^2 để khử dạng thương, tách tuyến tính thành 4 nguyên hàm cơ bản, áp dụng x^alpha, ln|x|, e^(kx) (chia hệ số -3) và 1/(a^2 + x^2) với a = 3, cuối cùng gộp hằng số + C.',
          finalAnswerLatex: tex`I = \frac{x^2}{2} - 2\ln|x| - \frac{1}{3}e^{-3x} + 2\arctan\left(\frac{x}{3}\right) + C`,
          steps: [
            {
              stepIndex: 1,
              title: 'Chia từng hạng tử trên tử cho đơn thức mẫu x^2 để phá dạng thương',
              actionTag: 'Tách phân thức chia mẫu đơn',
              latex: tex`I = \int \left(\hlT{\frac{x^3}{x^2} - \frac{2x}{x^2}} + e^{-3x} + \frac{6}{x^2 + \hlT{3^2}}\right)dx = \int \left(\hlR{x} - \hlR{\frac{2}{x}} + e^{-3x} + \frac{6}{x^2 + \hlR{3^2}}\right)dx`,
              transitionLabel: 'Đề bài xuất phát -> Tách (x^3 - 2x)/x^2 = x - 2/x và viết 9 = 3^2',
              explanation: tex`Vì nguyên hàm không có công thức cho một thương tổng quát, ta chia từng số hạng trên tử cho mẫu $x^2$: $\frac{x^3}{x^2} = x$ và $-\frac{2x}{x^2} = -\frac{2}{x}$. Đồng thời ở phân thức cuối, nhận ra $9 = 3^2$ (tức $a = 3$) để khớp khuôn $\frac{1}{x^2 + a^2}$!`,
              narrationText: 'Bước một, tách phân thức đầu tiên bằng cách lấy từng hạng tử trên tử chia cho x bình phương: x mũ 3 chia x bình bằng x, trừ 2x chia x bình rút gọn thành trừ 2 phần x. Ở phân thức cuối ta viết số 9 thành 3 bình phương.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Tách một phân thức có mẫu là đơn thức: (A - B)/M = A/M - B/M.',
                  mappings: [
                    { symbolLatex: tex`\frac{x^3 - 2x}{x^2}`, expressionLatex: tex`x - \frac{2}{x}`, note: 'Rút gọn lũy thừa cùng cơ số x' }
                  ]
                },
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: 'Chia hai lũy thừa cùng cơ số: x^3 / x^2 = x^1 và x / x^2 = 1/x.',
                  mappings: [
                    { symbolLatex: tex`\frac{x}{x^2}`, expressionLatex: tex`\frac{1}{x}`, note: 'Không viết x^(-1) vì alpha = -1 sẽ dùng công thức ln|x|!' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mẫu số của $\frac{x^3 - 2x}{x^2}$ chỉ là **một đơn thức** $x^2$ (còn mẫu $x^2 + 9$ là tổng hai số hạng nên KHÔNG tách được mà giữ nguyên cho công thức $\arctan$!).`,
                whyThisStep: tex`Chuyển biểu thức lạ về đúng 4 khuôn mẫu có sẵn trong bảng nguyên hàm sơ cấp.`,
                pitfallToAvoid: tex`Riêng $\frac{2}{x}$ ứng với số mũ $\alpha = -1$, hãy để nguyên dưới mẫu $\frac{1}{x}$ để nhìn rõ nguyên hàm là $\ln|x|$ (nếu viết $2x^{-1}$ dễ bị lỡ tay cộng 1 chia $0$!).`
              }
            },
            {
              stepIndex: 2,
              title: 'Áp dụng tính chất tuyến tính tách thành 4 nguyên hàm và đưa hằng số nhân ra ngoài',
              actionTag: 'Tách tuyến tính nguyên hàm',
              latex: tex`I = \hlT{\int x\,dx} - \hlA{2}\hlT{\int \frac{dx}{x}} + \hlT{\int e^{-3x}\,dx} + \hlA{6}\hlT{\int \frac{dx}{x^2 + 3^2}}`,
              transitionLabel: 'Tách tổng/hiệu và kéo hằng số -2, +6 ra trước dấu tích phân',
              explanation: tex`Dùng tính chất tuyến tính của nguyên hàm: tách tổng/hiệu thành 4 dấu tích phân độc lập và kéo các hằng số nhân $-2$ và $6$ ra đứng trước dấu $\int$.`,
              narrationText: 'Bước hai, áp dụng tính chất tuyến tính tách thành bốn nguyên hàm cơ bản và đưa các hệ số hằng số âm 2 và dương 6 ra ngoài dấu tích phân.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'primary',
                  whyUsed: 'Tính chất tuyến tính của nguyên hàm: tách tổng/hiệu và đưa hằng số nhân ra ngoài.',
                  mappings: [
                    { symbolLatex: tex`k_1, k_2`, expressionLatex: tex`-2,\; 6`, note: 'Các hằng số nhân kéo ra ngoài dấu tích phân' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Các hằng số nhân không chứa biến $x$ như $-2$ và $6$.`,
                whyThisStep: tex`Sau khi kéo $6$ ra ngoài, bên trong dấu tích phân thứ 4 lộ ra nguyên vẹn khuôn chuẩn $\int \frac{dx}{x^2 + 3^2}$!`,
                pitfallToAvoid: tex`Chỉ hằng số mới được kéo ra ngoài dấu $\int$, tuyệt đối không bao giờ được kéo biến $x$ ra ngoài dấu tích phân!`
              }
            },
            {
              stepIndex: 3,
              title: 'Tính hai nguyên hàm đầu tiên: x^1 (tăng mũ lên 2 chia 2) và 1/x (ra ln|x|!)',
              actionTag: 'Nguyên hàm x và 1/x',
              latex: tex`\int x^1\,dx = \frac{x^{1+1}}{1+1} = \hlR{\frac{x^2}{2}}; \qquad -2\int \frac{dx}{x} = \hlR{-2\ln|x|}`,
              transitionLabel: 'Áp dụng x^(1+1)/(1+1) = x^2/2 và nguyên hàm 1/x = ln|x| (có trị tuyệt đối!)',
              explanation: tex`Ở cụm 1 ($\alpha = 1 \neq -1$): tăng mũ lên $2$ rồi chia cho $2$ được $\frac{x^2}{2}$. Ở cụm 2 ($\alpha = -1$): áp dụng $\int \frac{dx}{x} = \ln|x|$, nhân với $-2$ được $-2\ln|x|$ (**bắt buộc có dấu giá trị tuyệt đối $|x|$** vì đề bài chỉ cho $x \neq 0$, $x$ có thể âm!).`,
              narrationText: 'Bước ba, tính hai nguyên hàm đầu tiên: nguyên hàm của x mũ 1 là x bình phương chia 2; nguyên hàm của trừ 2 phần x là trừ 2 nhân lô-ga-rít tự nhiên của trị tuyệt đối x.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'primary',
                  whyUsed: 'Công thức nguyên hàm lũy thừa (alpha = 1) và nguyên hàm nghịch đảo 1/x.',
                  mappings: [
                    { symbolLatex: tex`\int x^1\,dx`, expressionLatex: tex`\frac{x^2}{2}`, note: 'alpha = 1' },
                    { symbolLatex: tex`\int \frac{dx}{x}`, expressionLatex: tex`\ln|x|`, note: 'alpha = -1 bắt buộc có |x|' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đề bài cho $x \neq 0$ (không cho $x > 0$).`,
                whyThisStep: tex`Dấu trị tuyệt đối $|x|$ giúp hàm $\ln|x|$ xác định trên cả miền âm $(-\infty, 0)$ lẫn miền dương $(0, +\infty)$!`,
                pitfallToAvoid: tex`Viết $\ln x$ thiếu dấu trị tuyệt đối khi đề không cho $x > 0$ sẽ bị trừ điểm chặt chẽ trong bài thi tự luận Giải tích!`
              }
            },
            {
              stepIndex: 4,
              title: 'Tính nguyên hàm thứ ba e^(-3x) bằng quy tắc mở rộng bậc nhất (chia cho k = -3!)',
              actionTag: 'Nguyên hàm e^(-3x) chia -3',
              latex: tex`\int e^{\hlT{-3}x}\,dx = \frac{1}{\hlA{-3}}e^{-3x} = \hlR{-\frac{1}{3}e^{-3x}}`,
              transitionLabel: 'Áp dụng nguyên hàm e^(kx) = (1/k) . e^(kx) với k = -3',
              explanation: tex`Nguyên hàm của $e^x$ là $e^x$, nên khi mũ có hệ số bậc nhất $k = -3$, theo định lý mở rộng tuyến tính ta phải **chia cho hệ số $k = -3$**, thu được $-\frac{1}{3}e^{-3x}$. (Thử đạo hàm lại: $\left(-\frac{1}{3}e^{-3x}\right)' = -\frac{1}{3}\cdot(-3)e^{-3x} = +e^{-3x}$, chuẩn 100%!).`,
              narrationText: 'Bước bốn, tính nguyên hàm của e mũ âm 3x: vì trên mũ có hệ số bậc nhất là âm 3 nên ta lấy e mũ âm 3x chia cho âm 3, được trừ 1 phần 3 nhân e mũ âm 3x.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'primary',
                  whyUsed: 'Nguyên hàm hàm mũ mở rộng tuyến tính: int e^(kx) dx = (1/k) e^(kx).',
                  mappings: [
                    { symbolLatex: tex`k`, expressionLatex: tex`-3`, note: 'Chia cho hệ số của x là -3' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Số mũ là biểu thức bậc nhất $-3x$ (nếu số mũ là bậc hai như $e^{-x^2}$ thì KHÔNG được chia cho $-x$ đâu nhé!).`,
                whyThisStep: tex`Quy tắc chia $k$ chỉ áp dụng cho **bậc nhất $kx + b$** vì $(kx + b)' = k$ là hằng số!`,
                pitfallToAvoid: tex`Đừng nhầm với đạo hàm mà nhân $-3$ ra $-3e^{-3x}$ (nguyên hàm phải **chia** cho $-3$!).`
              }
            },
            {
              stepIndex: 5,
              title: 'Tính nguyên hàm thứ tư 6 / (x^2 + 3^2) theo công thức (1/a) arctan(x/a)',
              actionTag: 'Nguyên hàm ra arctan',
              latex: tex`6\int \frac{dx}{x^2 + \hlA{3}^2} = 6 \cdot \hlA{\frac{1}{3}}\arctan\!\left(\frac{x}{\hlA{3}}\right) = \hlR{2\arctan\!\left(\frac{x}{3}\right)}`,
              transitionLabel: 'Áp dụng (1/a) arctan(x/a) với a = 3 rồi rút gọn 6 . (1/3) = 2',
              explanation: tex`Áp dụng $\int \frac{dx}{x^2 + a^2} = \frac{1}{a}\arctan\left(\frac{x}{a}\right)$ với **$a = 3$** (vì $a^2 = 9 \implies a = 3$). Nhân với hệ số $6$ bên ngoài: $6 \cdot \frac{1}{3} = 2$, được $2\arctan\left(\frac{x}{3}\right)$.`,
              narrationText: 'Bước năm, tính cụm cuối cùng với a bình bằng 9 suy ra a bằng 3: nguyên hàm bằng 1 phần 3 nhân arctan của x phần 3. Nhân với hệ số 6 ở ngoài rút gọn 6 chia 3 được 2 nhân arctan của x phần 3.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'primary',
                  whyUsed: 'Công thức nguyên hàm 1/(a^2 + x^2) = (1/a) arctan(x/a).',
                  mappings: [
                    { symbolLatex: tex`a`, expressionLatex: tex`3`, note: 'Căn bậc hai của 9 là 3, không phải 9!' },
                    { symbolLatex: tex`\frac{1}{a}\arctan\frac{x}{a}`, expressionLatex: tex`\frac{1}{3}\arctan\frac{x}{3}`, note: 'Nhớ hệ số 1/3 ở đầu' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mẫu số dạng $x^2 + \text{hằng số dương}$.`,
                whyThisStep: tex`Nhờ viết $9 = 3^2$ từ bước 1 nên ta đọc thẳng $a = 3$ mà không bị nhầm $a = 9$!`,
                pitfallToAvoid: tex`Hai lỗi kinh điển nhất ở dòng này: (1) Quên thừa số $\frac{1}{3}$ trước $\arctan$ khiến kết quả ra $6\arctan\frac{x}{3}$; (2) Thay nhầm $a = 9$ ra $\frac{1}{9}\arctan\frac{x}{9}$!`
              }
            },
            {
              stepIndex: 6,
              title: 'Ghép 4 mảnh kết quả và cộng hằng số tích phân + C duy nhất ở cuối',
              actionTag: 'Cộng hằng số + C & chốt bài',
              latex: tex`I = \hlR{\frac{x^2}{2} - 2\ln|x| - \frac{1}{3}e^{-3x} + 2\arctan\!\left(\frac{x}{3}\right) + C}`,
              transitionLabel: 'Gộp 4 hằng số C1 + C2 + C3 + C4 thành một hằng số C duy nhất',
              explanation: tex`Ghép cả 4 kết quả từ bước 3, 4, 5 và cộng thêm hằng số tùy ý $+ C$ ($C \in \mathbb{R}$) ở cuối cùng. (Bạn có thể đạo hàm nhẩm từng hạng tử để thấy nó trả lại khớp 100% hàm dưới dấu tích phân ban đầu!).`,
              narrationText: 'Bước sáu, ghép cả bốn kết quả lại và cộng thêm hằng số tích phân C ở cuối cùng, ta thu được họ nguyên hàm hoàn chỉnh: x bình trên 2, trừ 2 ln trị tuyệt đối x, trừ 1 phần 3 e mũ âm 3x, cộng 2 arctan của x trên 3, cộng C.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'primary',
                  whyUsed: 'Mọi họ nguyên hàm bất định trên từng khoảng liên thông đều sai khác nhau hằng số + C.',
                  mappings: [
                    { symbolLatex: tex`+ C`, expressionLatex: tex`C \in \mathbb{R}`, note: 'Hằng số tích phân bắt buộc' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Bài toán yêu cầu **nguyên hàm / tích phân bất định** (dấu $\int$ không có hai cận số trên dưới).`,
                whyThisStep: tex`Không cần viết $+ C_1 + C_2 + C_3 + C_4$, chỉ cần gộp tất cả thành một chữ **$+ C$** duy nhất ở dòng chốt đáp án!`,
                pitfallToAvoid: tex`Quên $+ C$ ở dòng cuối cùng của bài tích phân bất định luôn bị trừ từ $0.25$ đến $0.5$ điểm oan uổng!`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'q-int-basic-1',
          question: tex`Họ nguyên hàm $\int \frac{dx}{x^2 + 16}$ bằng biểu thức nào sau đây?`,
          options: [
            tex`$\arctan\left(\frac{x}{4}\right) + C$`,
            tex`$\frac{1}{4}\arctan\left(\frac{x}{4}\right) + C$`,
            tex`$\frac{1}{16}\arctan\left(\frac{x}{16}\right) + C$`,
            tex`$\ln(x^2 + 16) + C$`
          ],
          correctIndex: 1,
          explanation: tex`Viết $16 = 4^2 \implies a = 4$. Áp dụng $\int \frac{dx}{x^2 + a^2} = \frac{1}{a}\arctan\frac{x}{a} + C$ thu được $\frac{1}{4}\arctan\left(\frac{x}{4}\right) + C$.`
        },
        {
          id: 'q-int-basic-2',
          question: tex`Họ nguyên hàm $\int \sin(4x)\,dx$ là:`,
          options: [
            tex`$\frac{1}{4}\cos(4x) + C$`,
            tex`$-4\cos(4x) + C$`,
            tex`$-\frac{1}{4}\cos(4x) + C$`,
            tex`$-\cos(4x) + C$`
          ],
          correctIndex: 2,
          explanation: tex`Nguyên hàm của $\sin u$ mang dấu **âm** ($-\cos u$), và mở rộng bậc nhất $u = 4x$ phải **chia cho hệ số $4$**, nên kết quả là $-\frac{1}{4}\cos(4x) + C$. (Đạo hàm thử lại: $-\frac{1}{4}(-\sin 4x)\cdot 4 = +\sin 4x$, chuẩn!).`
        }
      ]
    }
  ];

  if (typeof window !== 'undefined' && window.MathRegistry) {
    window.MathRegistry.registerFormulas(FORMULAS);
  }
})();
