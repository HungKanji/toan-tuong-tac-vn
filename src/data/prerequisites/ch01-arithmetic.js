(function () {
  'use strict';
  const tex = String.raw;

  const FORMULAS = [
    // =========================================================================
    // 1. pre-arith-sign-add
    // =========================================================================
    {
      id: 'pre-arith-sign-add',
      kind: 'prerequisite',
      courseId: 'prereq',
      chapterId: 'prereq-ch1-arithmetic',
      order: 1,
      title: tex`Quy tắc cộng trừ số âm – số dương & Phá ngoặc trước dấu trừ`,
      shortTitle: tex`Cộng trừ dấu & Phá ngoặc`,
      level: 'co-ban',
      gradeOrigin: tex`Toán Lớp 6 — Số nguyên & Quy tắc dấu ngoặc`,
      formulaLatex: tex`-a + b = b - a, \qquad -a - b = -(a + b), \qquad -(A - B + C) = -A + B - C`,
      conditionsLatex: tex`\forall a, b, A, B, C \in \R`,
      plainLanguage: tex`Hãy hình dung **dấu cộng $(+)$ là tiền có trong ví**, còn **dấu trừ $(-)$ là khoản nợ**: nợ thêm nợ thì gộp hai khoản nợ lại và giữ dấu âm $(-a - b = -(a+b))$; vừa nợ vừa có tiền thì lấy số lớn trừ số nhỏ rồi giữ dấu của bên nhiều hơn. Đặc biệt, khi **phá ngoặc có dấu trừ đằng trước**, phải **đổi dấu TẤT CẢ mọi hạng tử** bên trong ngoặc!`,
      miniExampleLatex: tex`5 - (2x - 7) = 5 - 2x + 7 = 12 - 2x`,
      miniExampleNote: tex`Phá ngoặc sau dấu trừ: $+2x$ đổi thành $-2x$, còn $-7$ đổi thành $+7$.`,
      variants: [
        {
          title: tex`Cộng hai số trái dấu (so sánh độ lớn)`,
          latex: tex`-a + b = \begin{cases} +(b - a) & \text{nếu } b \ge a \ge 0 \\ -(a - b) & \text{nếu } a > b \ge 0 \end{cases}`,
          note: tex`Lấy phần số lớn trừ phần số bé, rồi gắn dấu của số có phần số lớn hơn.`
        },
        {
          title: tex`Phá ngoặc có dấu cộng đằng trước`,
          latex: tex`+(A - B + C) = A - B + C`,
          note: tex`Trước ngoặc là dấu cộng $(+)$ thì bỏ ngoặc thoải mái, giữ nguyên dấu mọi số hạng bên trong.`
        },
        {
          title: tex`Đưa vào trong ngoặc đằng sau dấu trừ`,
          latex: tex`-A + B - C = -(A - B + C)`,
          note: tex`Chiều ngược lại cực kỳ hay dùng khi nhóm hạng tử để đặt nhân tử chung.`
        }
      ],
      patternRecognition: [
        tex`Biểu thức có dấu trừ đứng ngay trước dấu ngoặc tròn $-( \dots )$, ngoặc vuông $-[ \dots ]$ hoặc trước một vạch phân số.`,
        tex`Cần thu gọn nhiều số âm và số dương đan xen nhau như $-12 + 5 - 8 + 19$.`,
        tex`Tính tử số đạo hàm của một thương $(u'v - uv')$ hoặc hiệu hai tích phân, hiệu hai đa thức.`
      ],
      patternKeywords: [
        'cong tru so am', 'pha ngoac', 'dau tru truoc ngoac', 'doi dau',
        'quy tac dau ngoac', 'so nguyen am', '-(a-b)'
      ],
      examTips: [
        tex`Mỗi khi thay một biểu thức có từ 2 số hạng trở lên vào đằng sau dấu trừ, **BẮT BUỘC đóng khung ngoặc tròn** trước rồi bước sau mới phá ngoặc đổi dấu.`,
        tex`Khi giao hoán (đổi chỗ) các số hạng để gom nhóm, **dấu đứng ngay trước số nào là tài sản riêng của số đó**, phải bê đi cùng nó (ví dụ $-5 + 9 = +9 - 5$, không phải $5 - 9$).`,
        tex`Với biểu thức nhiều tầng ngoặc $\{ [ ( \dots ) ] \}$, luôn phá từ **ngoặc tròn trong cùng ra ngoài** để không bị loạn dấu.`
      ],
      classicMistakes: [
        tex`Chỉ đổi dấu số hạng đầu tiên mà quên đổi dấu các số hạng phía sau: viết sai $-(2x - 7) = -2x - 7$ (đúng phải là $-2x + 7$).`,
        tex`Nhầm lẫn quy tắc cộng trừ với quy tắc nhân dấu: thấy $-3 - 5$ lại hô "âm với âm thành dương" rồi ra $+8$ (sai nặng! Nợ 3 thêm nợ 5 phải là nợ 8, tức $-8$).`
      ],
      prerequisiteIds: [],
      relatedFormulaIds: ['pre-arith-sign-mul', 'pre-alg-distribute-factor'],
      workedExamples: [
        {
          id: 'ex-sign-add-1',
          difficulty: 'de',
          title: tex`Phá ngoặc và cộng trừ hỗn hợp số âm – số dương`,
          problemStatement: tex`Tính giá trị của biểu thức số học sau từng bước một:`,
          problemLatex: tex`P = -12 - (5 - 19) + (-8 + 3)`,
          goalSummary: tex`Phá bỏ lần lượt từng dấu ngoặc theo đúng quy tắc dấu đứng trước, sau đó gom nhóm số âm riêng, số dương riêng để tính nhẩm không sai sót.`,
          finalAnswerLatex: tex`P = -3`,
          steps: [
            {
              stepIndex: 1,
              title: tex`Nhận diện các cụm ngoặc và dấu đứng ngay trước chúng`,
              actionTag: tex`Phân tích đề`,
              latex: tex`P = -12 \hlT{- (5 - 19)} \hlA{+ (-8 + 3)}`,
              transitionLabel: tex`Đề bài xuất phát`,
              explanation: tex`Ta thấy có hai dấu ngoặc: ngoặc thứ nhất $(5 - 19)$ đứng sau **dấu trừ**, còn ngoặc thứ hai $(-8 + 3)$ đứng sau **dấu cộng**. Lưu ý số $5$ ở đầu ngoặc thứ nhất không viết dấu tức là mang dấu dương $(+5)$.`,
              narrationText: tex`Bước 1: Quan sát đề bài, ta xác định hai cụm ngoặc. Cụm 5 trừ 19 đứng sau dấu trừ sẽ phải đổi dấu, còn cụm âm 8 cộng 3 đứng sau dấu cộng sẽ giữ nguyên dấu.`,
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'primary',
                  whyUsed: tex`Xác định dấu trước ngoặc để chọn quy tắc phá ngoặc đổi dấu hay giữ dấu.`,
                  mappings: [
                    { symbolLatex: tex`-(A - B)`, expressionLatex: tex`-(5 - 19)`, note: tex`Ngoặc đứng sau dấu trừ` },
                    { symbolLatex: tex`+(-C + D)`, expressionLatex: tex`+(-8 + 3)`, note: tex`Ngoặc đứng sau dấu cộng` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Nhìn ngay ký hiệu đứng sát bên trái dấu mở ngoặc $($ là dấu $-$ hay dấu $+$.`,
                whyThisStep: tex`Khoanh vùng trước giúp ta không bỏ sót dấu của hạng tử đầu tiên bên trong ngoặc.`,
                pitfallToAvoid: tex`Quên mất rằng số $5$ trong $(5 - 19)$ thực chất là $+5$.`
              }
            },
            {
              stepIndex: 2,
              title: tex`Phá ngoặc thứ nhất đứng sau dấu trừ (đổi toàn bộ dấu)`,
              actionTag: tex`Phá ngoặc đổi dấu`,
              latex: tex`P = -12 \hlR{- 5 + 19} + (-8 + 3)`,
              transitionLabel: tex`Phá ngoặc -(5 - 19)`,
              explanation: tex`Bỏ dấu trừ và ngoặc của $-(+5 - 19)$: số $+5$ đổi dấu thành $-5$, số $-19$ đổi dấu thành $+19$.`,
              narrationText: tex`Bước 2: Phá ngoặc thứ nhất đứng sau dấu trừ, ta đổi dấu tất cả các số bên trong: dương 5 đổi thành trừ 5, và trừ 19 đổi thành cộng 19.`,
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'primary',
                  whyUsed: tex`Áp dụng quy tắc $-(A - B) = -A + B$.`,
                  mappings: [
                    { symbolLatex: tex`A`, expressionLatex: tex`5`, note: tex`$+5$ đổi thành $-5$` },
                    { symbolLatex: tex`-B`, expressionLatex: tex`-19`, note: tex`$-19$ đổi thành $+19$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cụm $-(5 - 19)$ có dấu trừ chặn trước cửa.`,
                whyThisStep: tex`Phá ngoặc giúp giải phóng các số hạng ra cùng một mặt phẳng để dễ gom nhóm.`,
                pitfallToAvoid: tex`Tuyệt đối không viết $-5 - 19$ (quên đổi dấu số $19$).`
              }
            },
            {
              stepIndex: 3,
              title: tex`Phá ngoặc thứ hai đứng sau dấu cộng (giữ nguyên dấu)`,
              actionTag: tex`Phá ngoặc giữ dấu`,
              latex: tex`P = -12 - 5 + 19 \hlR{- 8 + 3}`,
              transitionLabel: tex`Phá ngoặc +(-8 + 3)`,
              explanation: tex`Trước ngoặc $+(-8 + 3)$ là dấu cộng nên khi bỏ ngoặc, các hạng tử bên trong giữ nguyên dấu của chúng là $-8$ và $+3$.`,
              narrationText: tex`Bước 3: Phá ngoặc thứ hai đứng sau dấu cộng, ta giữ nguyên dấu của mọi số hạng bên trong là trừ 8 cộng 3.`,
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'primary',
                  whyUsed: tex`Áp dụng biến thể $+(A + B) = A + B$.`,
                  mappings: [
                    { symbolLatex: tex`A`, expressionLatex: tex`-8`, note: tex`Giữ nguyên dấu âm` },
                    { symbolLatex: tex`B`, expressionLatex: tex`+3`, note: tex`Giữ nguyên dấu dương` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cấu trúc $+(-8 \dots)$ có hai dấu $+ -$ đứng cạnh nhau.`,
                whyThisStep: tex`Cộng thêm một khoản nợ $8$ cũng chính là trừ đi $8$.`,
                pitfallToAvoid: tex`Không để nguyên hai dấu $+ - 8$ dính nhau gây rối mắt.`
              }
            },
            {
              stepIndex: 4,
              title: tex`Đổi chỗ gom các số âm về một nhóm, các số dương về một nhóm`,
              actionTag: tex`Giao hoán gom nhóm`,
              latex: tex`P = \hlM{-12 - 5 - 8} + \hlA{19 + 3}`,
              transitionLabel: tex`Gom cùng dấu`,
              explanation: tex`Mang mỗi số đi kèm với dấu đứng ngay trước nó: nhóm âm gồm $-12, -5, -8$; nhóm dương gồm $+19, +3$.`,
              narrationText: tex`Bước 4: Ta gom tất cả các số âm về phía trước gồm âm 12, âm 5, âm 8; và gom các số dương về phía sau gồm cộng 19 và cộng 3.`,
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'primary',
                  whyUsed: tex`Tính giao hoán của phép cộng số thực khi mang theo dấu đứng trước mỗi số hạng.`,
                  mappings: [
                    { symbolLatex: tex`-a - b - c`, expressionLatex: tex`-12 - 5 - 8`, note: tex`Các khoản nợ` },
                    { symbolLatex: tex`+d + e`, expressionLatex: tex`+19 + 3`, note: tex`Các khoản có` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Nhiều số âm dương đan xen dễ làm tính nhẩm bị nhầm.`,
                whyThisStep: tex`Gộp tổng nợ riêng và tổng tiền có riêng thì chỉ cần làm một phép trừ duy nhất ở cuối.`,
                pitfallToAvoid: tex`Khi dời số $8$ lên trước, phải mang theo cả dấu trừ thành $-8$.`
              }
            },
            {
              stepIndex: 5,
              title: tex`Đặt dấu trừ chung cho nhóm số âm`,
              actionTag: tex`Gộp các số âm`,
              latex: tex`P = \hlT{-(12 + 5 + 8)} + \hlT{(19 + 3)}`,
              transitionLabel: tex`Áp dụng -a - b = -(a + b)`,
              explanation: tex`Nợ $12$, nợ thêm $5$, nợ thêm $8$ chính là tổng nợ $-(12 + 5 + 8)$. Đồng thời nhóm số dương là $(19 + 3)$.`,
              narrationText: tex`Bước 5: Gộp ba số âm lại bằng cách đặt dấu trừ ra ngoài ngoặc mở ngoặc 12 cộng 5 cộng 8 đóng ngoặc, và nhóm hai số dương 19 cộng 3.`,
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'primary',
                  whyUsed: tex`Áp dụng công thức cộng các số cùng dấu âm $-a - b - c = -(a + b + c)$.`,
                  mappings: [
                    { symbolLatex: tex`a, b, c`, expressionLatex: tex`12, 5, 8`, note: tex`Cộng các phần số dương bên trong` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dãy toàn các số mang dấu trừ liên tiếp $-12 - 5 - 8$.`,
                whyThisStep: tex`Đưa về phép cộng số tự nhiên quen thuộc $12 + 5 + 8$ ở trong ngoặc.`,
                pitfallToAvoid: tex`Đừng nhầm thành dấu cộng ở ngoài ngoặc!`
              }
            },
            {
              stepIndex: 6,
              title: tex`Tính tổng bên trong từng nhóm`,
              actionTag: tex`Thu gọn từng cụm`,
              latex: tex`P = \hlR{-25} + \hlR{22}`,
              transitionLabel: tex`12+5+8=25 và 19+3=22`,
              explanation: tex`Ta tính được $12 + 5 + 8 = 25$ (gắn dấu trừ phía trước thành $-25$) và $19 + 3 = 22$.`,
              narrationText: tex`Bước 6: Tính tổng từng cụm, ta có 12 cộng 5 cộng 8 bằng 25 nên phần âm là âm 25; còn 19 cộng 3 bằng 22.`,
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'primary',
                  whyUsed: tex`Thu gọn hai tổng cùng dấu về hai số đại diện trái dấu.`,
                  mappings: [
                    { symbolLatex: tex`-a`, expressionLatex: tex`-25`, note: tex`Tổng phần âm` },
                    { symbolLatex: tex`+b`, expressionLatex: tex`+22`, note: tex`Tổng phần dương` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Bài toán dài đã co gọn lại chỉ còn hai số trái dấu $-25 + 22$.`,
                whyThisStep: tex`Giảm từ 5 số hạng xuống còn 2 số hạng giúp việc xét dấu cuối cùng cực dễ.`,
                pitfallToAvoid: tex`Kiểm tra kỹ phép cộng $12 + 5 = 17$, $17 + 8 = 25$.`
              }
            },
            {
              stepIndex: 7,
              title: tex`Cộng hai số trái dấu: so sánh độ lớn và đặt dấu của số lớn hơn`,
              actionTag: tex`Xét dấu kết quả`,
              latex: tex`P = \hlA{-(25 - 22)} = \hlR{-3}`,
              transitionLabel: tex`25 > 22 nên mang dấu âm`,
              explanation: tex`So sánh hai phần số: $25 > 22$, mà $25$ mang dấu **âm** nên kết quả chắc chắn mang dấu **âm**. Lấy số lớn trừ số bé: $25 - 22 = 3$, vậy $P = -3$.`,
              narrationText: tex`Bước 7: Cộng hai số trái dấu âm 25 và dương 22. Vì 25 lớn hơn 22 và 25 mang dấu âm, nên ta giữ dấu âm rồi lấy 25 trừ 22, thu được kết quả cuối cùng bằng âm 3.`,
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'primary',
                  whyUsed: tex`Áp dụng quy tắc $-a + b = -(a - b)$ khi $a > b > 0$.`,
                  mappings: [
                    { symbolLatex: tex`a`, expressionLatex: tex`25`, note: tex`Phần số lớn hơn (mang dấu âm)` },
                    { symbolLatex: tex`b`, expressionLatex: tex`22`, note: tex`Phần số nhỏ hơn (mang dấu dương)` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Một số âm $(-25)$ cộng với một số dương $(+22)$.`,
                whyThisStep: tex`Nợ 25 đồng mà trả được 22 đồng thì vẫn còn nợ 3 đồng $(-3)$.`,
                pitfallToAvoid: tex`Quên gắn dấu trừ ở kết quả cuối cùng (viết thành $+3$ là sai).`
              }
            }
          ]
        },
        {
          id: 'ex-sign-add-2',
          difficulty: 'trung-binh',
          title: tex`Phá ngoặc lồng nhau trong biểu thức đại số`,
          problemStatement: tex`Phá dấu ngoặc từ trong ra ngoài và thu gọn biểu thức đại số:`,
          problemLatex: tex`Q = 3x - [2x - (4x - 7) + 5]`,
          goalSummary: tex`Xử lý ngoặc tròn sâu nhất trước, thu gọn bên trong ngoặc vuông rồi mới phá ngoặc vuông để tránh nhầm dấu hai lần.`,
          finalAnswerLatex: tex`Q = 5x - 12`,
          steps: [
            {
              stepIndex: 1,
              title: tex`Khoanh vùng ngoặc tròn sâu nhất bên trong ngoặc vuông`,
              actionTag: tex`Quét từ trong ra`,
              latex: tex`Q = 3x - [2x \hlT{- (4x - 7)} + 5]`,
              transitionLabel: tex`Đề bài xuất phát`,
              explanation: tex`Khi có ngoặc vuông bọc ngoài ngoặc tròn, quy tắc an toàn nhất là giữ nguyên phần ngoài và phá ngoặc tròn $-(4x - 7)$ ở tầng sâu nhất trước.`,
              narrationText: tex`Bước 1: Biểu thức có ngoặc vuông chứa ngoặc tròn. Ta giữ nguyên mọi thứ bên ngoài và tập trung phá ngoặc tròn trừ mở ngoặc 4 x trừ 7 đóng ngoặc ở trong cùng trước.`,
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'primary',
                  whyUsed: tex`Nhận diện cấu trúc $-(A - B)$ nằm ở tầng ngoặc sâu nhất.`,
                  mappings: [
                    { symbolLatex: tex`A`, expressionLatex: tex`4x`, note: tex`Hạng tử thứ nhất trong ngoặc tròn` },
                    { symbolLatex: tex`B`, expressionLatex: tex`7`, note: tex`Hạng tử thứ hai trong ngoặc tròn` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Ngoặc tròn $(4x - 7)$ nằm lọt bên trong ngoặc vuông $[\dots]$.`,
                whyThisStep: tex`Bóc từng lớp vỏ từ trong ra giúp mỗi bước chỉ phải đổi dấu đúng một lần.`,
                pitfallToAvoid: tex`Đừng cố phá cùng lúc cả ngoặc vuông lẫn ngoặc tròn trong một dòng!`
              }
            },
            {
              stepIndex: 2,
              title: tex`Phá ngoặc tròn và đổi dấu các hạng tử bên trong`,
              actionTag: tex`Phá ngoặc tròn`,
              latex: tex`Q = 3x - [2x \hlR{- 4x + 7} + 5]`,
              transitionLabel: tex`Đổi dấu -(4x - 7)`,
              explanation: tex`Trước $(4x - 7)$ là dấu trừ nên $+4x$ đổi thành $-4x$, và $-7$ đổi thành $+7$.`,
              narrationText: tex`Bước 2: Phá ngoặc tròn sau dấu trừ, dương 4 x đổi thành trừ 4 x, và trừ 7 đổi thành cộng 7.`,
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'primary',
                  whyUsed: tex`Áp dụng $-(A - B) = -A + B$.`,
                  mappings: [
                    { symbolLatex: tex`-A`, expressionLatex: tex`-4x`, note: tex`Đổi dấu $4x$` },
                    { symbolLatex: tex`+B`, expressionLatex: tex`+7`, note: tex`Đổi dấu $-7$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dấu trừ đứng ngay trước $(4x - 7)$.`,
                whyThisStep: tex`Loại bỏ tầng ngoặc tròn để toàn bộ biểu thức trong ngoặc vuông trở thành tổng đại số phẳng.`,
                pitfallToAvoid: tex`Cẩn thận dễ viết nhầm thành $-4x - 7$.`
              }
            },
            {
              stepIndex: 3,
              title: tex`Nhóm các hạng tử đồng dạng bên trong ngoặc vuông`,
              actionTag: tex`Gom đồng dạng`,
              latex: tex`Q = 3x - [\hlT{(2x - 4x)} + \hlA{(7 + 5)}]`,
              transitionLabel: tex`Nhóm biến x và hằng số`,
              explanation: tex`Bên trong ngoặc vuông, ta gom hai hạng tử chứa biến $x$ là $2x - 4x$ với nhau, và hai số tự do $7 + 5$ với nhau.`,
              narrationText: tex`Bước 3: Trước khi phá ngoặc vuông, ta gom gọn bên trong nó trước: nhóm 2 x trừ 4 x lại với nhau, và nhóm 7 cộng 5 lại với nhau.`,
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'primary',
                  whyUsed: tex`Gom các hạng tử cùng loại để giảm số lượng hạng tử trước khi đổi dấu lần hai.`,
                  mappings: [
                    { symbolLatex: tex`a - b`, expressionLatex: tex`2x - 4x`, note: tex`Nhóm chứa $x$` },
                    { symbolLatex: tex`c + d`, expressionLatex: tex`7 + 5`, note: tex`Nhóm hằng số` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Trong ngoặc vuông có tới 4 hạng tử có thể rút gọn được ngay.`,
                whyThisStep: tex`Thu gọn còn 2 hạng tử rồi mới phá ngoặc vuông sẽ ít phải đổi dấu hơn rất nhiều.`,
                pitfallToAvoid: tex`Chỉ cộng trừ hệ số của $x$ với $x$, không lấy hệ số của $x$ cộng với hằng số $7$.`
              }
            },
            {
              stepIndex: 4,
              title: tex`Tính kết quả thu gọn bên trong ngoặc vuông`,
              actionTag: tex`Thu gọn trong ngoặc`,
              latex: tex`Q = 3x - [\hlR{-2x} + \hlR{12}]`,
              transitionLabel: tex`2x - 4x = -2x và 7 + 5 = 12`,
              explanation: tex`Ta có $2 - 4 = -(4 - 2) = -2$ nên $2x - 4x = -2x$; đồng thời $7 + 5 = 12$.`,
              narrationText: tex`Bước 4: Tính toán trong ngoặc vuông: 2 x trừ 4 x bằng âm 2 x, và 7 cộng 5 bằng 12.`,
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'primary',
                  whyUsed: tex`Lấy số nhỏ trừ số lớn $2 - 4 = -(4 - 2) = -2$.`,
                  mappings: [
                    { symbolLatex: tex`b - a`, expressionLatex: tex`2 - 4 = -2`, note: tex`Hệ số của $x$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$2x - 4x$ có hệ số dương $2$ bé hơn hệ số âm $4$.`,
                whyThisStep: tex`Đưa ngoặc vuông về dạng tối giản nhất $[-2x + 12]$.`,
                pitfallToAvoid: tex`Đừng bỏ quên dấu trừ trước số $2x$ bên trong ngoặc vuông.`
              }
            },
            {
              stepIndex: 5,
              title: tex`Phá ngoặc vuông đứng sau dấu trừ`,
              actionTag: tex`Phá ngoặc vuông`,
              latex: tex`Q = 3x \hlR{+ 2x - 12}`,
              transitionLabel: tex`Đổi dấu -[-2x + 12]`,
              explanation: tex`Trước ngoặc vuông là dấu trừ: hạng tử $-2x$ đổi dấu thành $+2x$, hạng tử $+12$ đổi dấu thành $-12$.`,
              narrationText: tex`Bước 5: Bây giờ ta phá ngoặc vuông đứng sau dấu trừ: âm 2 x đổi dấu thành cộng 2 x, và cộng 12 đổi dấu thành trừ 12.`,
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'primary',
                  whyUsed: tex`Áp dụng $-(-A + B) = +A - B$.`,
                  mappings: [
                    { symbolLatex: tex`-A`, expressionLatex: tex`-2x`, note: tex`Đổi thành $+2x$` },
                    { symbolLatex: tex`+B`, expressionLatex: tex`+12`, note: tex`Đổi thành $-12$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hai dấu trừ đối đầu qua vách ngoặc $- [ -2x \dots ]$.`,
                whyThisStep: tex`Trừ đi một khoản nợ $(-2x)$ tương đương với được cộng thêm $+2x$.`,
                pitfallToAvoid: tex`Nhớ đổi dấu cả số $+12$ thành $-12$.`
              }
            },
            {
              stepIndex: 6,
              title: tex`Cộng hai hạng tử đồng dạng chứa $x$ để hoàn tất`,
              actionTag: tex`Kết luận`,
              latex: tex`Q = \hlT{(3 + 2)x} - 12 = \hlR{5x - 12}`,
              transitionLabel: tex`3x + 2x = 5x`,
              explanation: tex`Gộp $3x + 2x = 5x$, giữ nguyên hằng số $-12$. Biểu thức tối giản cuối cùng là $Q = 5x - 12$.`,
              narrationText: tex`Bước 6: Cộng hai hạng tử chứa x là 3 x cộng 2 x bằng 5 x, giữ nguyên trừ 12. Kết quả rút gọn cuối cùng là 5 x trừ 12.`,
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'related',
                  whyUsed: tex`Cộng hệ số của các hạng tử đồng dạng $3x + 2x = (3+2)x$.`,
                  mappings: [
                    { symbolLatex: tex`ax + bx`, expressionLatex: tex`3x + 2x`, note: tex`Cùng phần biến $x$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$3x$ và $2x$ đều chứa biến $x$ bậc nhất, còn $-12$ là hằng số tự do.`,
                whyThisStep: tex`Biểu thức bậc nhất dạng $ax + b$ đã tối giản, không thể cộng gộp thêm nữa.`,
                pitfallToAvoid: tex`Tuyệt đối không lấy $5 - 12 = -7x$ vì $12$ không có chữ $x$ đi kèm!`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'q-sign-add-1',
          question: tex`Kết quả đúng khi phá dấu ngoặc của biểu thức $A = 4x - (3x - y - 2)$ là:`,
          options: [
            tex`4x - 3x - y - 2`,
            tex`4x - 3x + y + 2`,
            tex`4x - 3x + y - 2`,
            tex`4x + 3x - y + 2`
          ],
          correctIndex: 1,
          explanation: tex`Trước ngoặc $(3x - y - 2)$ là dấu trừ nên **cả 3 số hạng** trong ngoặc đều phải đổi dấu: $+3x \to -3x$, $-y \to +y$, $-2 \to +2$. Do đó $A = 4x - 3x + y + 2$.`
        },
        {
          id: 'q-sign-add-2',
          question: tex`Giá trị của biểu thức $-15 - 9 + 4$ bằng bao nhiêu?`,
          options: [
            tex`-2`,
            tex`20`,
            tex`-20`,
            tex`-28`
          ],
          correctIndex: 2,
          explanation: tex`Gộp hai số âm trước: $-15 - 9 = -(15 + 9) = -24$. Sau đó cộng với $4$: $-24 + 4 = -(24 - 4) = -20$.`
        }
      ]
    },

    // =========================================================================
    // 2. pre-arith-sign-mul
    // =========================================================================
    {
      id: 'pre-arith-sign-mul',
      kind: 'prerequisite',
      courseId: 'prereq',
      chapterId: 'prereq-ch1-arithmetic',
      order: 2,
      title: tex`Quy tắc nhân chia dấu & Dấu của lũy thừa cơ số âm`,
      shortTitle: tex`Quy tắc nhân chia dấu`,
      level: 'co-ban',
      gradeOrigin: tex`Toán Lớp 6 — Phép nhân chia số nguyên`,
      formulaLatex: tex`(+)\cdot(+) = (+), \quad (-)\cdot(-) = (+), \quad (+)\cdot(-) = (-), \quad (-a)^n = \begin{cases} +a^n & \text{nếu } n \text{ chẵn} \\ -a^n & \text{nếu } n \text{ lẻ} \end{cases}`,
      conditionsLatex: tex`\forall a \in \R,\; n \in \N^*`,
      plainLanguage: tex`Khi **nhân hoặc chia** hai số: **cùng dấu thì ra DƯƠNG $(+)$, trái dấu thì ra ÂM $(-)$**. Mở rộng cho một tích nhiều số hoặc một lũy thừa: hãy **đếm số lượng dấu trừ** — nếu có **chẵn** dấu trừ (2, 4, 6...) thì chúng bắt cặp triệt tiêu hết thành Dương $(+)$; nếu có **lẻ** dấu trừ (1, 3, 5...) thì dư ra 1 dấu trừ nên kết quả mang dấu Âm $(-)$.`,
      miniExampleLatex: tex`(-3)\cdot(-4) = +12, \qquad \frac{-15}{3} = -5, \qquad (-2)^3 = -8, \qquad (-2)^4 = +16`,
      miniExampleNote: tex`Hai dấu âm nhân nhau thành dương; mũ 3 lẻ giữ dấu âm, mũ 4 chẵn biến thành dương.`,
      variants: [
        {
          title: tex`Đổi vị trí dấu trừ trên phân số`,
          latex: tex`\frac{-a}{b} = \frac{a}{-b} = -\frac{a}{b}, \qquad \frac{-a}{-b} = +\frac{a}{b} \quad (b \neq 0)`,
          note: tex`Dấu trừ ở tử hay ở mẫu đều có thể kéo ra đứng ngang vạch phân số; cả tử và mẫu đều âm thì rút gọn thành dương.`
        },
        {
          title: tex`Phần tử đan dấu $(-1)^n$ trong Định thức & Chuỗi số`,
          latex: tex`(-1)^{2k} = 1, \qquad (-1)^{2k+1} = -1, \qquad (-1)^{i+j} = \begin{cases} +1 & (i+j \text{ chẵn}) \\ -1 & (i+j \text{ lẻ}) \end{cases}`,
          note: tex`Xuất hiện liên tục trong công thức khai triển định thức Laplace (TCC1) và chuỗi số đan dấu Leibniz (TCC2).`
        }
      ],
      patternRecognition: [
        tex`Phép nhân hoặc chia các số hạng mang dấu âm, hoặc phân thức có dấu trừ dưới mẫu cần đưa lên tử.`,
        tex`Biểu thức có lũy thừa của số âm $(-a)^n$ hoặc phần tử đan dấu $(-1)^n, (-1)^{k-1}$.`,
        tex`Nhân một số âm vào trong ngoặc hoặc chia hai vế phương trình cho hệ số âm.`
      ],
      patternKeywords: [
        'nhan chia dau', 'am nhan am', 'cung dau duong', 'trai dau am',
        '(-1)^n', 'luy thua so am', 'dau phan so'
      ],
      examTips: [
        tex`Khi tính một tích/thương dài nhiều thừa số âm dương lẫn lộn, hãy **xác định dấu chung của cả cụm trước** (đếm chẵn/lẻ dấu trừ), ghi dấu đó ra giấy rồi chỉ việc nhân chia các số dương!`,
        tex`Luôn đưa dấu trừ ở mẫu số lên tử số hoặc ra trước phân số (ví dụ đổi $\frac{5}{-2}$ thành $-\frac{5}{2}$) ngay từ đầu để quy đồng không bao giờ bị loạn.`
      ],
      classicMistakes: [
        tex`Nhầm lẫn chí mạng giữa $(-3)^2 = (-3)\cdot(-3) = +9$ (dấu trừ nằm TRONG ngoặc được bình phương) và $-3^2 = -(3\cdot 3) = -9$ (dấu trừ nằm NGOÀI, không được bình phương).`,
        tex`Rút gọn sai dấu phân thức: viết $\frac{-x + 2}{-2} = \frac{x + 2}{2}$ (sai vì chỉ đổi dấu mỗi $-x$ mà quên đổi dấu $+2$ thành $-2$; đúng phải là $\frac{x - 2}{2}$).`
      ],
      prerequisiteIds: ['pre-arith-sign-add'],
      relatedFormulaIds: ['pre-arith-order-ops', 'pre-pow-basic-rules'],
      workedExamples: [
        {
          id: 'ex-sign-mul-1',
          difficulty: 'de',
          title: tex`Tính biểu thức kết hợp lũy thừa số âm, nhân và chia dấu`,
          problemStatement: tex`Tính giá trị của biểu thức sau theo từng bước xét dấu rõ ràng:`,
          problemLatex: tex`A = \frac{(-2)^3 \cdot (-3)^2}{-6} - (-4)\cdot(-5)`,
          goalSummary: tex`Xét dấu các lũy thừa mũ lẻ và mũ chẵn trước, sau đó thực hiện nhân chia theo quy tắc cùng dấu ra dương – trái dấu ra âm.`,
          finalAnswerLatex: tex`A = -8`,
          steps: [
            {
              stepIndex: 1,
              title: tex`Khoanh vùng hai lũy thừa cơ số âm trên tử số`,
              actionTag: tex`Xét số mũ chẵn/lẻ`,
              latex: tex`A = \frac{\hlT{(-2)^3} \cdot \hlA{(-3)^2}}{-6} - (-4)\cdot(-5)`,
              transitionLabel: tex`Đề bài xuất phát`,
              explanation: tex`Trên tử số có hai lũy thừa có dấu ngoặc bọc cả dấu trừ: $(-2)^3$ có số mũ $3$ là **số lẻ**, còn $(-3)^2$ có số mũ $2$ là **số chẵn**.`,
              narrationText: tex`Bước 1: Ta xét hai lũy thừa của số âm trên tử số trước. Mở ngoặc âm 2 đóng ngoặc mũ 3 có mũ lẻ, còn mở ngoặc âm 3 đóng ngoặc mũ 2 có mũ chẵn.`,
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-mul',
                  role: 'primary',
                  whyUsed: tex`Xác định tính chẵn lẻ của số mũ $n$ trong công thức $(-a)^n$.`,
                  mappings: [
                    { symbolLatex: tex`(-a)^n \;(n \text{ lẻ})`, expressionLatex: tex`(-2)^3`, note: tex`$n = 3$ lẻ nên kết quả âm` },
                    { symbolLatex: tex`(-a)^n \;(n \text{ chẵn})`, expressionLatex: tex`(-3)^2`, note: tex`$n = 2$ chẵn nên kết quả dương` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dấu trừ nằm bên trong dấu ngoặc tròn và có số mũ ở ngoài.`,
                whyThisStep: tex`Lũy thừa có độ ưu tiên cao hơn nhân chia nên phải giải quyết trước tiên.`,
                pitfallToAvoid: tex`Phân biệt kỹ: cả dấu trừ đều nằm trong ngoặc nên chịu tác động của số mũ.`
              }
            },
            {
              stepIndex: 2,
              title: tex`Tính lũy thừa mũ lẻ $(-2)^3$`,
              actionTag: tex`Mũ lẻ giữ dấu âm`,
              latex: tex`A = \frac{\hlR{(-8)} \cdot (-3)^2}{-6} - (-4)\cdot(-5)`,
              transitionLabel: tex`(-2)^3 = -8`,
              explanation: tex`Vì $(-2)^3 = (-2)\cdot(-2)\cdot(-2)$ có 3 dấu trừ (lẻ) nên mang dấu âm, và $2^3 = 8$. Vậy $(-2)^3 = -8$.`,
              narrationText: tex`Bước 2: Tính âm 2 tất cả mũ 3. Vì mũ 3 là số lẻ nên giữ dấu âm, 2 mũ 3 bằng 8, ta được âm 8.`,
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-mul',
                  role: 'primary',
                  whyUsed: tex`Áp dụng $(-a)^n = -a^n$ với $n = 3$ lẻ.`,
                  mappings: [
                    { symbolLatex: tex`a`, expressionLatex: tex`2`, note: tex`Cơ số dương $2$` },
                    { symbolLatex: tex`-a^3`, expressionLatex: tex`-2^3 = -8`, note: tex`Kết quả âm` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Số mũ $3$ là số lẻ.`,
                whyThisStep: tex`Hai dấu trừ đầu tiên ghép cặp thành dương, còn lẻ ra dấu trừ thứ ba.`,
                pitfallToAvoid: tex`Không tính nhầm $2^3$ thành $2 \times 3 = 6$ (phải là $2 \times 2 \times 2 = 8$)!`
              }
            },
            {
              stepIndex: 3,
              title: tex`Tính lũy thừa mũ chẵn $(-3)^2$`,
              actionTag: tex`Mũ chẵn thành dương`,
              latex: tex`A = \frac{(-8) \cdot \hlR{9}}{-6} - (-4)\cdot(-5)`,
              transitionLabel: tex`(-3)^2 = +9`,
              explanation: tex`Vì $(-3)^2 = (-3)\cdot(-3)$ có 2 dấu trừ (chẵn) nên âm nhân âm thành dương: $+3^2 = 9$.`,
              narrationText: tex`Bước 3: Tính âm 3 tất cả mũ 2. Vì mũ 2 là số chẵn nên âm nhân âm thành dương, 3 bình phương bằng 9.`,
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-mul',
                  role: 'primary',
                  whyUsed: tex`Áp dụng $(-a)^n = +a^n$ với $n = 2$ chẵn.`,
                  mappings: [
                    { symbolLatex: tex`a`, expressionLatex: tex`3`, note: tex`Cơ số dương $3$` },
                    { symbolLatex: tex`+a^2`, expressionLatex: tex`+3^2 = 9`, note: tex`Kết quả dương` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Bình phương của mọi số thực khác $0$ luôn luôn dương.`,
                whyThisStep: tex`Giải phóng hết lũy thừa để chuyển sang tầng phép tính nhân chia.`,
                pitfallToAvoid: tex`Không nhầm với $-3^2 = -9$. Ở đây có ngoặc $(-3)^2$ nên phải ra $+9$.`
              }
            },
            {
              stepIndex: 4,
              title: tex`Nhân hai số trái dấu trên tử số`,
              actionTag: tex`Trái dấu ra âm`,
              latex: tex`A = \frac{\hlR{-72}}{-6} - (-4)\cdot(-5)`,
              transitionLabel: tex`(-8) . 9 = -72`,
              explanation: tex`Trên tử số là phép nhân hai số trái dấu $(-8)$ và $(+9)$: trái dấu cho kết quả âm, $8 \times 9 = 72$, vậy tử số bằng $-72$.`,
              narrationText: tex`Bước 4: Nhân hai số trái dấu trên tử là âm 8 nhân dương 9. Trái dấu ra âm, 8 nhân 9 bằng 72, ta được âm 72.`,
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-mul',
                  role: 'primary',
                  whyUsed: tex`Áp dụng $(-)\cdot(+) = (-)$.`,
                  mappings: [
                    { symbolLatex: tex`(-)`, expressionLatex: tex`-8`, note: tex`Thừa số âm` },
                    { symbolLatex: tex`(+)`, expressionLatex: tex`9`, note: tex`Thừa số dương` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Một số âm nhân với một số dương.`,
                whyThisStep: tex`Thu gọn tử số thành một số duy nhất trước khi chia cho mẫu.`,
                pitfallToAvoid: tex`Đừng bỏ quên dấu trừ của $-8$.`
              }
            },
            {
              stepIndex: 5,
              title: tex`Chia hai số cùng dấu âm ở phân số đầu`,
              actionTag: tex`Cùng dấu ra dương`,
              latex: tex`A = \hlR{12} - \hlT{(-4)\cdot(-5)}`,
              transitionLabel: tex`(-72) / (-6) = +12`,
              explanation: tex`Phân số $\frac{-72}{-6}$ là phép chia hai số **cùng dấu âm** nên kết quả mang dấu **dương**: $+\frac{72}{6} = 12$.`,
              narrationText: tex`Bước 5: Chia âm 72 cho âm 6. Hai số cùng dấu âm chia nhau cho kết quả dương, 72 chia 6 bằng 12.`,
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-mul',
                  role: 'primary',
                  whyUsed: tex`Áp dụng $\frac{-a}{-b} = +\frac{a}{b}$.`,
                  mappings: [
                    { symbolLatex: tex`-a`, expressionLatex: tex`-72`, note: tex`Tử âm` },
                    { symbolLatex: tex`-b`, expressionLatex: tex`-6`, note: tex`Mẫu âm` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cả tử số lẫn mẫu số đều có dấu trừ.`,
                whyThisStep: tex`Hai dấu trừ trên tử và dưới mẫu triệt tiêu sạch cho nhau.`,
                pitfallToAvoid: tex`Không giữ lại dấu trừ thành $-12$.`
              }
            },
            {
              stepIndex: 6,
              title: tex`Tính tích hai số âm phía sau (giữ nguyên dấu trừ phép tính ở giữa)`,
              actionTag: tex`Nhân hai số âm`,
              latex: tex`A = 12 - \hlR{(+20)} = 12 - 20`,
              transitionLabel: tex`(-4) . (-5) = +20`,
              explanation: tex`Tích $(-4)\cdot(-5)$ gồm hai số cùng dấu âm nên bằng $+20$. Chú ý dấu trừ đứng trước cụm tích này vẫn giữ nguyên, nên ta có $12 - (+20) = 12 - 20$.`,
              narrationText: tex`Bước 6: Tính riêng tích âm 4 nhân âm 5 ở phía sau bằng dương 20. Vì đằng trước cụm tích vẫn còn dấu trừ của phép tính nên biểu thức trở thành 12 trừ 20.`,
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-mul',
                  role: 'primary',
                  whyUsed: tex`Áp dụng $(-)\cdot(-) = (+)$ cho tích $(-4)(-5)$.`,
                  mappings: [
                    { symbolLatex: tex`(-)\cdot(-)`, expressionLatex: tex`(-4)\cdot(-5) = +20`, note: tex`Hai dấu âm trong tích bắt cặp` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Có tổng cộng 3 dấu trừ liên tiếp ở cụm $- (-4)\cdot(-5)$!`,
                whyThisStep: tex`Tính riêng $(-4)(-5) = 20$ trong ngoặc giúp ta không bị hoa mắt bởi 3 dấu trừ.`,
                pitfallToAvoid: tex`Sai lầm phổ biến nhất là thấy âm nhân âm thành dương rồi viết luôn $12 + 20$ (quên mất dấu trừ đứng ngoài cùng!).`
              }
            },
            {
              stepIndex: 7,
              title: tex`Thực hiện phép trừ cuối cùng`,
              actionTag: tex`Kết luận`,
              latex: tex`A = \hlA{-(20 - 12)} = \hlR{-8}`,
              transitionLabel: tex`12 - 20 = -8`,
              explanation: tex`Áp dụng quy tắc cộng trừ hai số trái dấu: $12 - 20$ có $20 > 12$ và $20$ mang dấu âm, nên $A = -(20 - 12) = -8$.`,
              narrationText: tex`Bước 7: Lấy 12 trừ 20. Vì 20 lớn hơn 12 và mang dấu âm nên ta đặt dấu trừ phía trước rồi lấy 20 trừ 12, kết quả cuối cùng bằng âm 8.`,
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: tex`Lấy số bé trừ số lớn $12 - 20 = -(20 - 12)$.`,
                  mappings: [
                    { symbolLatex: tex`b - a`, expressionLatex: tex`12 - 20`, note: tex`$a = 20 > b = 12$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Số bị trừ $12$ nhỏ hơn số trừ $20$.`,
                whyThisStep: tex`Hoàn tất phép cộng trừ sau khi đã giải quyết xong mọi phép nhân chia.`,
                pitfallToAvoid: tex`Đừng viết ngược thành $+8$.`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'q-sign-mul-1',
          question: tex`So sánh hai giá trị $M = (-4)^2$ và $N = -4^2$, khẳng định nào sau đây ĐÚNG?`,
          options: [
            tex`M = 16 \text{ và } N = 16`,
            tex`M = -16 \text{ và } N = -16`,
            tex`M = 16 \text{ và } N = -16`,
            tex`M = -8 \text{ và } N = 8`
          ],
          correctIndex: 2,
          explanation: tex`Ở $M = (-4)^2$, dấu trừ nằm trong ngoặc nên $(-4)\cdot(-4) = +16$. Ở $N = -4^2$, lũy thừa thực hiện trước dấu trừ nên $N = -(4 \cdot 4) = -16$.`
        },
        {
          id: 'q-sign-mul-2',
          question: tex`Tích của $5$ thừa số âm liên tiếp $(-1)\cdot(-2)\cdot(-1)\cdot(-3)\cdot(-2)$ mang dấu gì và bằng bao nhiêu?`,
          options: [
            tex`\text{Dấu dương, bằng } +12`,
            tex`\text{Dấu âm, bằng } -12`,
            tex`\text{Dấu âm, bằng } -9`,
            tex`\text{Dấu dương, bằng } +9`
          ],
          correctIndex: 1,
          explanation: tex`Có $5$ dấu trừ (là một số **lẻ**) nên tích chắc chắn mang **dấu âm**. Nhân phần số dương: $1 \cdot 2 \cdot 1 \cdot 3 \cdot 2 = 12$. Vậy kết quả là $-12$.`
        }
      ]
    },

    // =========================================================================
    // 3. pre-arith-order-ops
    // =========================================================================
    {
      id: 'pre-arith-order-ops',
      kind: 'prerequisite',
      courseId: 'prereq',
      chapterId: 'prereq-ch1-arithmetic',
      order: 3,
      title: tex`Thứ tự thực hiện phép tính (Ngoặc → Lũy thừa/Căn → Nhân/Chia → Cộng/Trừ)`,
      shortTitle: tex`Thứ tự thực hiện phép tính`,
      level: 'co-ban',
      gradeOrigin: tex`Toán Lớp 6 — Thứ tự thực hiện các phép tính`,
      formulaLatex: tex`(\;\;) \longrightarrow a^n, \sqrt{a} \longrightarrow \times, \div \text{ (trái} \to \text{phải)} \longrightarrow +, - \text{ (trái} \to \text{phải)}`,
      conditionsLatex: tex``,
      plainLanguage: tex`Trong một dãy tính hỗn hợp không khác gì luật giao thông có thứ tự ưu tiên: **1. Trong ngoặc đi trước** (ngoặc tròn $\to$ ngoặc vuông $\to$ ngoặc nhọn) $\to$ **2. Lũy thừa và Căn thức** $\to$ **3. Nhân và Chia** (hai phép này NGANG HÀNG nhau, gặp ai bên trái làm trước từ trái sang phải) $\to$ **4. Cộng và Trừ** (làm cuối cùng, từ trái sang phải).`,
      miniExampleLatex: tex`10 - 2 \cdot 3^2 = 10 - 2 \cdot 9 = 10 - 18 = -8`,
      miniExampleNote: tex`Tính $3^2 = 9$ trước, rồi nhân $2 \cdot 9 = 18$, cuối cùng mới lấy $10 - 18 = -8$ (tuyệt đối không lấy $10 - 2 = 8$ trước!).`,
      variants: [
        {
          title: tex`Vạch phân số và dấu căn đóng vai trò là dấu ngoặc ngầm`,
          latex: tex`\frac{A + B}{C - D} = (A + B) \div (C - D), \qquad \sqrt{A + B} = \sqrt{(A + B)}`,
          note: tex`Phải tính gọn toàn bộ tử số, toàn bộ mẫu số hoặc toàn bộ biểu thức dưới dấu căn trước khi chia hoặc khai căn.`
        },
        {
          title: tex`Nhân và Chia ngang hàng nhau (tính từ trái sang phải)`,
          latex: tex`a \div b \cdot c = \left(\frac{a}{b}\right) \cdot c = \frac{ac}{b} \neq \frac{a}{bc}`,
          note: tex`Bẫy kinh điển: gặp $24 \div 6 \cdot 2$ phải lấy $24 \div 6 = 4$ rồi nhân $2$ ra $8$, KHÔNG ĐƯỢC lấy $6 \cdot 2 = 12$ trước!`
        }
      ],
      patternRecognition: [
        tex`Biểu thức có nhiều phép toán cộng, trừ, nhân, chia, lũy thừa, căn thức đứng chung trên một dòng.`,
        tex`Thay giá trị số cụ thể $x = x_0$ vào đa thức, đạo hàm hoặc cận tích phân Newton-Leibniz $F(b) - F(a)$.`,
        tex`Biểu thức có dạng $-a^n$ không có ngoặc hoặc $k \cdot (x - a)^2$ dễ bị nhân $k$ vào trước khi bình phương.`
      ],
      patternKeywords: [
        'thu tu phep tinh', 'nhan chia truoc cong tru sau', 'pemdas',
        'ngoac truoc', 'trai sang phai', 'uu tien phep tinh'
      ],
      examTips: [
        tex`Khi thay số âm (ví dụ $x = -2$) vào biểu thức như $-x^2 + 3x$, **luôn bọc số âm trong cặp ngoặc tròn** thành $-(-2)^2 + 3(-2)$ rồi mới tính theo thứ tự lũy thừa $\to$ nhân $\to$ cộng trừ.`,
        tex`Trên giấy thi đại học, hạn chế dùng dấu chia $\div$ hoặc dấu gạch chéo $/$ trên một dòng; hãy viết hẳn thành **vạch phân số ngang** $\frac{A}{B}$ để không bao giờ nhầm thứ tự nhân chia.`
      ],
      classicMistakes: [
        tex`Nhân hệ số bên ngoài vào trước khi tính lũy thừa: tính sai $5 \cdot 2^2 = (5 \cdot 2)^2 = 100$ (đúng phải tính $2^2 = 4$ trước rồi $5 \cdot 4 = 20$).`,
        tex`Làm phép cộng/trừ trước phép nhân: thấy $7 + 3 \cdot 4$ thấy $7 + 3 = 10$ tròn chục quá nên cộng luôn ra $10 \cdot 4 = 40$ (sai! Phải là $7 + 12 = 19$).`
      ],
      prerequisiteIds: ['pre-arith-sign-add', 'pre-arith-sign-mul'],
      relatedFormulaIds: ['pre-arith-frac-muldiv'],
      workedExamples: [
        {
          id: 'ex-order-ops-1',
          difficulty: 'trung-binh',
          title: tex`Vượt qua 3 cái bẫy thứ tự phép tính trong một biểu thức`,
          problemStatement: tex`Tính chính xác giá trị của biểu thức sau bằng cách tuân thủ nghiêm ngặt thứ tự ưu tiên:`,
          problemLatex: tex`B = -3^2 + 24 \div 6 \cdot 2 - 5 \cdot (1 - 3)^2`,
          goalSummary: tex`Lần lượt xử lý: (1) Ngoặc tròn, (2) Hai lũy thừa (phân biệt rõ không ngoặc và có ngoặc), (3) Cụm chia-nhân từ trái sang phải và phép nhân, (4) Cộng trừ cuối cùng.`,
          finalAnswerLatex: tex`B = -21`,
          steps: [
            {
              stepIndex: 1,
              title: tex`Ưu tiên số 1: Tính biểu thức nằm bên trong dấu ngoặc tròn`,
              actionTag: tex`Xử lý trong ngoặc`,
              latex: tex`B = -3^2 + 24 \div 6 \cdot 2 - 5 \cdot (\hlT{1 - 3})^2`,
              transitionLabel: tex`Đề bài xuất phát`,
              explanation: tex`Quét toàn bộ biểu thức, cấp ưu tiên cao nhất là biểu thức bên trong ngoặc tròn $(1 - 3)$. Mọi thành phần khác giữ nguyên vị trí.`,
              narrationText: tex`Bước 1: Theo thứ tự ưu tiên, ta phải tính biểu thức nằm bên trong dấu ngoặc tròn 1 trừ 3 trước tiên.`,
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-order-ops',
                  role: 'primary',
                  whyUsed: tex`Dấu ngoặc tròn luôn có quyền ưu tiên số 1.`,
                  mappings: [
                    { symbolLatex: tex`(\;\;)`, expressionLatex: tex`(1 - 3)`, note: tex`Tính bên trong ngoặc trước` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cặp ngoặc tròn $(1 - 3)$ chứa phép tính chưa thu gọn.`,
                whyThisStep: tex`Chưa biết kết quả trong ngoặc bằng bao nhiêu thì chưa thể bình phương nó lên được.`,
                pitfallToAvoid: tex`Không được nhân số $5$ vào trong ngoặc $(1-3)$ vì bên ngoài ngoặc đang bị khóa bởi mũ $2$!`
              }
            },
            {
              stepIndex: 2,
              title: tex`Ghi kết quả trong ngoặc (giữ nguyên cặp ngoặc bọc số âm)`,
              actionTag: tex`Thu gọn ngoặc`,
              latex: tex`B = -3^2 + 24 \div 6 \cdot 2 - 5 \cdot \hlR{(-2)}^2`,
              transitionLabel: tex`1 - 3 = -2`,
              explanation: tex`Ta có $1 - 3 = -2$. Vì kết quả là số âm và còn mũ $2$ chờ bên ngoài nên bắt buộc giữ cặp ngoặc tròn $(-2)^2$.`,
              narrationText: tex`Bước 2: 1 trừ 3 bằng âm 2. Ta giữ nguyên cặp ngoặc tròn bọc quanh âm 2 để chuẩn bị bình phương.`,
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: tex`Trừ số bé cho số lớn: $1 - 3 = -(3 - 1) = -2$.`,
                  mappings: [
                    { symbolLatex: tex`b - a`, expressionLatex: tex`1 - 3 = -2`, note: tex`Kết quả âm trong ngoặc` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Kết quả trong ngoặc ra số âm $-2$ mà bên ngoài có lũy thừa bậc $2$.`,
                whyThisStep: tex`Giữ ngoặc để khẳng định cả dấu trừ cũng được đem đi bình phương.`,
                pitfallToAvoid: tex`Nếu tự ý bỏ ngoặc viết thành $- 5 \cdot -2^2$ sẽ vừa sai cú pháp vừa sai dấu.`
              }
            },
            {
              stepIndex: 3,
              title: tex`Ưu tiên số 2a: Tính lũy thừa không có ngoặc $-3^2$`,
              actionTag: tex`Lũy thừa trước dấu trừ`,
              latex: tex`B = \hlR{-9} + 24 \div 6 \cdot 2 - 5 \cdot \hlT{(-2)^2}`,
              transitionLabel: tex`-3^2 = -(3^2) = -9`,
              explanation: tex`Ở $-3^2$, **không có ngoặc** bọc dấu trừ. Lũy thừa ưu tiên cao hơn dấu trừ nên ta tính $3^2 = 9$ trước rồi gắn dấu trừ đứng chờ sẵn ở ngoài thành $-9$.`,
              narrationText: tex`Bước 3: Xử lý các lũy thừa. Với âm 3 bình phương ở đầu dòng, vì không có dấu ngoặc bọc dấu trừ nên ta phải tính 3 bình phương bằng 9 trước, rồi giữ dấu trừ thành âm 9.`,
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-order-ops',
                  role: 'primary',
                  whyUsed: tex`Lũy thừa $3^2$ thực hiện trước phép lấy đối dấu $-$.`,
                  mappings: [
                    { symbolLatex: tex`-a^n`, expressionLatex: tex`-(3^2) = -9`, note: tex`Chỉ số $3$ được bình phương` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Viết $-3^2$ khác hẳn với $(-3)^2$.`,
                whyThisStep: tex`Số mũ $2$ chỉ chạm tới ký tự đứng sát ngay trước nó là chữ số $3$.`,
                pitfallToAvoid: tex`Tuyệt đối không biến $-3^2$ thành $+9$!`
              }
            },
            {
              stepIndex: 4,
              title: tex`Ưu tiên số 2b: Tính lũy thừa có ngoặc $(-2)^2$`,
              actionTag: tex`Bình phương số âm`,
              latex: tex`B = -9 + 24 \div 6 \cdot 2 - 5 \cdot \hlR{4}`,
              transitionLabel: tex`(-2)^2 = +4`,
              explanation: tex`Ngược lại, ở $(-2)^2$ dấu trừ nằm trong ngoặc, mũ $2$ chẵn nên $(-2)\cdot(-2) = +4$.`,
              narrationText: tex`Bước 4: Tính mở ngoặc âm 2 đóng ngoặc bình phương. Lần này dấu trừ nằm trong ngoặc nên âm 2 nhân âm 2 bằng dương 4.`,
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-mul',
                  role: 'prerequisite',
                  whyUsed: tex`Áp dụng $(-a)^2 = +a^2$.`,
                  mappings: [
                    { symbolLatex: tex`(-a)^2`, expressionLatex: tex`(-2)^2 = 4`, note: tex`Dấu trừ nằm trong ngoặc` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đã sạch bóng mọi dấu ngoặc và mọi lũy thừa!`,
                whyThisStep: tex`Đưa biểu thức về chỉ còn nhân, chia, cộng, trừ cơ bản.`,
                pitfallToAvoid: tex`Không lấy $5 \cdot (-2) = -10$ rồi mới bình phương ra $100$ (sai thứ tự!).`
              }
            },
            {
              stepIndex: 5,
              title: tex`Ưu tiên số 3a: Chia và Nhân ngang hàng — tính từ TRÁI sang PHẢI`,
              actionTag: tex`Chia trước (bên trái)`,
              latex: tex`B = -9 + \hlR{4} \cdot 2 - \hlT{5 \cdot 4}`,
              transitionLabel: tex`Tính 24 : 6 = 4 trước`,
              explanation: tex`Trong cụm $24 \div 6 \cdot 2$, phép chia $\div$ đứng bên trái phép nhân $\cdot$ nên ta phải tính $24 \div 6 = 4$ trước!`,
              narrationText: tex`Bước 5: Tới tầng nhân và chia. Ở cụm 24 chia 6 nhân 2, phép chia và phép nhân ngang hàng nhau nên ta bắt buộc làm từ trái sang phải: lấy 24 chia 6 bằng 4 trước.`,
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-order-ops',
                  role: 'primary',
                  whyUsed: tex`Quy tắc trái sang phải cho hai phép toán ngang cấp $a \div b \cdot c = (a \div b) \cdot c$.`,
                  mappings: [
                    { symbolLatex: tex`a \div b`, expressionLatex: tex`24 \div 6 = 4`, note: tex`Phép tính nằm bên trái` },
                    { symbolLatex: tex`\cdot c`, expressionLatex: tex`\cdot 2`, note: tex`Thực hiện ngay sau đó` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Phép chia $\div$ và phép nhân $\cdot$ nối đuôi nhau liên tiếp.`,
                whyThisStep: tex`Chia cho $6$ rồi nhân với $2$ tức là $\frac{24}{6} \cdot 2$, hoàn toàn khác với $\frac{24}{6 \cdot 2}$.`,
                pitfallToAvoid: tex`Bẫy kinh điển 90% người vội vàng mắc phải: lấy $6 \cdot 2 = 12$ rồi $24 \div 12 = 2$ (sai bét!).`
              }
            },
            {
              stepIndex: 6,
              title: tex`Ưu tiên số 3b: Hoàn tất các phép nhân còn lại`,
              actionTag: tex`Thực hiện phép nhân`,
              latex: tex`B = -9 + \hlR{8} - \hlR{20}`,
              transitionLabel: tex`4 . 2 = 8 và 5 . 4 = 20`,
              explanation: tex`Thực hiện hai phép nhân độc lập: $4 \cdot 2 = 8$ và $5 \cdot 4 = 20$.`,
              narrationText: tex`Bước 6: Thực hiện nốt hai phép nhân còn lại: 4 nhân 2 bằng 8, và 5 nhân 4 bằng 20.`,
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-order-ops',
                  role: 'primary',
                  whyUsed: tex`Giải quyết dứt điểm mọi phép nhân trước khi chuyển sang cộng trừ.`,
                  mappings: [
                    { symbolLatex: tex`4 \cdot 2`, expressionLatex: tex`8`, note: tex`Tích thứ nhất` },
                    { symbolLatex: tex`5 \cdot 4`, expressionLatex: tex`20`, note: tex`Tích thứ hai` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dòng biểu thức giờ chỉ còn toàn phép cộng và phép trừ.`,
                whyThisStep: tex`Khi hết sạch nhân chia thì ta mới được phép cộng trừ các hạng tử.`,
                pitfallToAvoid: tex`Tuyệt đối không lấy $-9 + 4 = -5$ ở bước trên trước khi nhân $2$!`
              }
            },
            {
              stepIndex: 7,
              title: tex`Ưu tiên số 4: Cộng trừ lần lượt từ trái sang phải`,
              actionTag: tex`Cộng trừ trái -> phải`,
              latex: tex`B = \hlR{-1} - 20 = \hlA{-(1 + 20)} = \hlR{-21}`,
              transitionLabel: tex`-9 + 8 = -1, rồi -1 - 20 = -21`,
              explanation: tex`Tính từ trái sang phải: $-9 + 8 = -(9 - 8) = -1$. Tiếp tục lấy $-1 - 20 = -(1 + 20) = -21$.`,
              narrationText: tex`Bước 7: Cuối cùng thực hiện cộng trừ từ trái sang phải: âm 9 cộng 8 bằng âm 1, sau đó âm 1 trừ tiếp 20 bằng âm 21. Kết quả cuối cùng là âm 21.`,
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: tex`Cộng hai số trái dấu $-9 + 8 = -1$, rồi gộp hai số âm $-1 - 20 = -21$.`,
                  mappings: [
                    { symbolLatex: tex`-a + b`, expressionLatex: tex`-9 + 8 = -1`, note: tex`Bước cộng đầu` },
                    { symbolLatex: tex`-c - d`, expressionLatex: tex`-1 - 20 = -21`, note: tex`Bước gộp hai số âm` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Ba số hạng cuối cùng $-9 + 8 - 20$.`,
                whyThisStep: tex`Làm tuần tự từ trái sang phải đảm bảo chính xác tuyệt đối.`,
                pitfallToAvoid: tex`Ở cụm $+ 8 - 20$, đừng lấy $20 + 8 = 28$ (phải hiểu là $+8$ và $-20$).`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'q-order-ops-1',
          question: tex`Giá trị đúng của biểu thức $36 \div 3 \cdot 2 - 2^3$ là:`,
          options: [
            tex`-2`,
            tex`16`,
            tex`18`,
            tex`-4`
          ],
          correctIndex: 1,
          explanation: tex`Tính lũy thừa trước: $2^3 = 8$. Với cụm $36 \div 3 \cdot 2$, chia và nhân ngang hàng nên tính từ trái sang phải: $36 \div 3 = 12$, rồi $12 \cdot 2 = 24$. Cuối cùng $24 - 8 = 16$.`
        },
        {
          id: 'q-order-ops-2',
          question: tex`Thay $x = -2$ vào hàm số $f(x) = -x^2 - 3x + 1$, ta thu được $f(-2)$ bằng:`,
          options: [
            tex`11`,
            tex`-9`,
            tex`3`,
            tex`-1`
          ],
          correctIndex: 2,
          explanation: tex`Thay có đóng ngoặc: $f(-2) = -(-2)^2 - 3(-2) + 1$. Tính lũy thừa $(-2)^2 = 4 \Rightarrow -4$; tính phép nhân $-3(-2) = +6$. Vậy $f(-2) = -4 + 6 + 1 = 3$.`
        }
      ]
    },

    // =========================================================================
    // 4. pre-arith-frac-common
    // =========================================================================
    {
      id: 'pre-arith-frac-common',
      kind: 'prerequisite',
      courseId: 'prereq',
      chapterId: 'prereq-ch1-arithmetic',
      order: 4,
      title: tex`Quy đồng mẫu số, Cộng trừ & Rút gọn phân số / phân thức`,
      shortTitle: tex`Quy đồng & Cộng trừ phân số`,
      level: 'co-ban',
      gradeOrigin: tex`Toán Lớp 6 & Lớp 8 — Phân số & Phân thức đại số`,
      formulaLatex: tex`\frac{a}{m} \pm \frac{b}{m} = \frac{a \pm b}{m}, \qquad \frac{a}{b} \pm \frac{c}{d} = \frac{ad \pm bc}{bd}, \qquad \frac{k \cdot A}{k \cdot B} = \frac{A}{B}\;(k \neq 0)`,
      conditionsLatex: tex`m \neq 0,\; b \neq 0,\; d \neq 0,\; B \neq 0`,
      plainLanguage: tex`Hai phân số chỉ cộng hoặc trừ được với nhau khi **cùng chung một mẫu số** (cùng đơn vị chia). Nếu khác mẫu, ta phải **quy đồng** bằng cách nhân cả tử lẫn mẫu của mỗi phân số với phần thừa số mà mẫu của nó còn thiếu để đưa về Mẫu thức chung, rồi **chỉ cộng trừ các tử số và giữ nguyên mẫu chung**. Khi rút gọn, chỉ được gạch bỏ **nhân tử chung của cả tử và mẫu** (khi đã viết ở dạng tích)!`,
      miniExampleLatex: tex`\frac{3}{4} - \frac{1}{6} = \frac{3 \cdot 3}{12} - \frac{1 \cdot 2}{12} = \frac{9 - 2}{12} = \frac{7}{12}`,
      miniExampleNote: tex`Chọn mẫu chung nhỏ nhất của $4$ và $6$ là $12$ (nhẹ hơn lấy $4 \cdot 6 = 24$).`,
      variants: [
        {
          title: tex`Cộng hoặc trừ một số nguyên $k$ với phân số`,
          latex: tex`k \pm \frac{a}{b} = \frac{k \cdot b \pm a}{b} \quad (b \neq 0)`,
          note: tex`Hiểu $k = \frac{k}{1}$ rồi nhân lên với mẫu $b$. Ví dụ $1 - \frac{1}{x} = \frac{x - 1}{x}$ dùng suốt trong Giải tích.`
        },
        {
          title: tex`Tách một phân số có tổng trên tử thành nhiều phân số (chiều ngược lại)`,
          latex: tex`\frac{A \pm B}{M} = \frac{A}{M} \pm \frac{B}{M} \quad \left(\text{nhưng } \frac{M}{A + B} \neq \frac{M}{A} + \frac{M}{B}!\right)`,
          note: tex`Tổng nằm ở TỬ thì tách đôi được (rất hay dùng khi chia từng số hạng để lấy nguyên hàm); tổng nằm ở MẪU tuyệt đối KHÔNG tách được!`
        }
      ],
      patternRecognition: [
        tex`Tổng hoặc hiệu các phân số / phân thức đại số khác mẫu (ví dụ khử dạng vô định $\infty - \infty$ của hai phân thức).`,
        tex`Cộng một hằng số hoặc đa thức với một phân thức khi rút gọn đạo hàm, giải bất phương trình $f(x) \ge k$ (chuyển $k$ sang quy đồng, không nhân chéo!).`,
        tex`Phân thức có tử và mẫu cùng chia hết cho một số hoặc cùng chứa một nhân tử $(x - x_0)$.`
      ],
      patternKeywords: [
        'quy dong mau so', 'cong tru phan so', 'rut gon phan thuc',
        'mau thuc chung', 'tach phan so', 'ad + bc / bd'
      ],
      examTips: [
        tex`Trước khi quy đồng phân thức đại số, luôn **phân tích các mẫu thành nhân tử** trước (ví dụ thấy $x^2 - x$ phải viết thành $x(x-1)$) để lấy Mẫu thức chung nhỏ nhất, tránh nhân hai mẫu trực tiếp làm bậc tăng vọt!`,
        tex`Khi gộp tử số sau dấu trừ $-\frac{A + B}{M}$, **BẮT BUỘC viết ngoặc** $\frac{\dots - (A + B)}{M}$ ở dòng gộp mẫu, dòng sau mới phá ngoặc đổi dấu.`
      ],
      classicMistakes: [
        tex`Gạch chéo rút gọn ngang qua dấu cộng/trừ (lỗi "tội đồ" số 1 đại học): gạch chữ $x$ trong $\frac{x + 2}{x}$ để ra $2$ hoặc $3$! Nhớ kỹ: **chỉ rút gọn được THỪA SỐ của phép nhân**, không bao giờ gạch được số hạng của phép cộng/trừ.`,
        tex`Cộng tử với tử, mẫu với mẫu: viết sai $\frac{1}{2} + \frac{1}{3} = \frac{1 + 1}{2 + 3} = \frac{2}{5}$ (đúng phải quy đồng thành $\frac{3 + 2}{6} = \frac{5}{6}$).`
      ],
      prerequisiteIds: ['pre-arith-sign-add', 'pre-arith-sign-mul'],
      relatedFormulaIds: ['pre-arith-frac-muldiv', 'pre-alg-distribute-factor'],
      workedExamples: [
        {
          id: 'ex-frac-common-1',
          difficulty: 'trung-binh',
          title: tex`Quy đồng và thu gọn biểu thức phân thức đại số có dấu trừ`,
          problemStatement: tex`Với điều kiện $x \neq 0$ và $x \neq 1$, hãy quy đồng mẫu thức và rút gọn biểu thức:`,
          problemLatex: tex`M = \frac{2}{x - 1} - \frac{x + 3}{x(x - 1)} + 1`,
          goalSummary: tex`Xác định mẫu thức chung nhỏ nhất là $x(x-1)$, nhân nhân tử phụ cho từng hạng tử, đặt ngoặc cẩn thận sau dấu trừ rồi thu gọn tử thức.`,
          finalAnswerLatex: tex`M = \frac{x^2 - 3}{x(x - 1)}`,
          steps: [
            {
              stepIndex: 1,
              title: tex`Phân tích các mẫu để tìm Mẫu thức chung (MTC)`,
              actionTag: tex`Tìm Mẫu thức chung`,
              latex: tex`M = \frac{2}{\hlA{x - 1}} - \frac{x + 3}{\hlR{x(x - 1)}} + \frac{1}{\hlA{1}}`,
              transitionLabel: tex`Đề bài xuất phát (viết 1 = 1/1)`,
              explanation: tex`Ba mẫu lần lượt là $(x - 1)$, $x(x - 1)$ và $1$. Ta thấy $x(x - 1)$ chứa trọn cả $(x - 1)$ và $1$, nên chọn ngay **Mẫu thức chung là $x(x - 1)$**.`,
              narrationText: tex`Bước 1: Ta viết số 1 ở cuối thành 1 phần 1 và quan sát ba mẫu số. Mẫu x nhân mở ngoặc x trừ 1 đóng ngoặc đã chứa đủ các mẫu còn lại nên ta chọn nó làm mẫu thức chung.`,
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'primary',
                  whyUsed: tex`Xác định bội chung nhỏ nhất của các mẫu thức để quy đồng gọn nhất.`,
                  mappings: [
                    { symbolLatex: tex`m`, expressionLatex: tex`x(x - 1)`, note: tex`Mẫu thức chung (MTC)` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mẫu thứ hai $x(x - 1)$ đã có sẵn nhân tử $(x - 1)$ giống hệt mẫu thứ nhất.`,
                whyThisStep: tex`Chọn MTC là $x(x - 1)$ giúp phân thức thứ hai không cần nhân thêm gì cả!`,
                pitfallToAvoid: tex`Đừng máy móc lấy hai mẫu nhân nhau thành $(x-1) \cdot x(x-1)$ làm bậc tử số phình to vô ích.`
              }
            },
            {
              stepIndex: 2,
              title: tex`Nhân cả tử và mẫu của mỗi phân thức với nhân tử phụ còn thiếu`,
              actionTag: tex`Quy đồng từng phân thức`,
              latex: tex`M = \frac{2 \cdot \hlR{x}}{(x - 1) \cdot \hlR{x}} - \frac{x + 3}{x(x - 1)} + \frac{1 \cdot \hlR{x(x - 1)}}{1 \cdot \hlR{x(x - 1)}}`,
              transitionLabel: tex`Nhân thêm nhân tử còn thiếu`,
              explanation: tex`Phân thức đầu có mẫu $(x - 1)$ còn thiếu $x$ nên nhân cả tử và mẫu với $x$. Phân thức cuối có mẫu $1$ còn thiếu cả $x(x - 1)$ nên nhân tử và mẫu với $x(x - 1)$.`,
              narrationText: tex`Bước 2: Quy đồng từng hạng tử. Phân thức thứ nhất nhân cả tử và mẫu với x; phân thức thứ hai giữ nguyên; phân thức cuối nhân cả tử và mẫu với x nhân x trừ 1.`,
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'primary',
                  whyUsed: tex`Dùng tính chất cơ bản $\frac{A}{B} = \frac{A \cdot k}{B \cdot k}$ với $k \neq 0$.`,
                  mappings: [
                    { symbolLatex: tex`k_1`, expressionLatex: tex`x`, note: tex`Nhân tử phụ của phân thức 1` },
                    { symbolLatex: tex`k_3`, expressionLatex: tex`x(x - 1)`, note: tex`Nhân tử phụ của số 1` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`So sánh mẫu hiện tại với MTC $x(x-1)$ để biết thiếu thừa số nào.`,
                whyThisStep: tex`Đưa cả 3 hạng tử về đúng cùng một mẫu số $x(x - 1)$.`,
                pitfallToAvoid: tex`Nhân ở mẫu bao nhiêu thì bắt buộc phải nhân lên tử bấy nhiêu để giá trị không đổi.`
              }
            },
            {
              stepIndex: 3,
              title: tex`Gộp chung một vạch phân số — BẮT BUỘC đóng ngoặc tử số sau dấu trừ`,
              actionTag: tex`Gộp tử giữ mẫu`,
              latex: tex`M = \frac{2x - \hlT{(x + 3)} + \hlA{x(x - 1)}}{x(x - 1)}`,
              transitionLabel: tex`Gộp trên mẫu chung x(x - 1)`,
              explanation: tex`Khi gộp các tử số trên mẫu chung $x(x - 1)$, vì trước phân thức $\frac{x + 3}{x(x - 1)}$ là **dấu trừ**, dấu trừ này tác động lên toàn bộ tử số nên ta phải viết $-(x + 3)$.`,
              narrationText: tex`Bước 3: Gộp các tử số lại trên mẫu chung x nhân x trừ 1. Lưu ý cực kỳ quan trọng: vì đằng trước phân thức thứ hai là dấu trừ nên ta bắt buộc phải đóng ngoặc tròn quanh cụm x cộng 3.`,
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'primary',
                  whyUsed: tex`Áp dụng $\frac{a}{m} - \frac{b}{m} + \frac{c}{m} = \frac{a - b + c}{m}$ với $b = (x + 3)$.`,
                  mappings: [
                    { symbolLatex: tex`a`, expressionLatex: tex`2x`, note: tex`Tử thứ nhất` },
                    { symbolLatex: tex`b`, expressionLatex: tex`(x + 3)`, note: tex`Tử thứ hai (bọc trong ngoặc)` },
                    { symbolLatex: tex`c`, expressionLatex: tex`x(x - 1)`, note: tex`Tử thứ ba` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dấu trừ đứng trước phân thức có tử số gồm nhiều hạng tử $x + 3$.`,
                whyThisStep: tex`Vạch phân số vốn là một dấu ngoặc ngầm; khi bỏ vạch phân số riêng thì phải trả lại dấu ngoặc tròn cho tử số.`,
                pitfallToAvoid: tex`90% sinh viên mất gốc viết thẳng $2x - x + 3$ (quên đóng ngoặc nên không đổi dấu $+3$) dẫn tới sai toàn bộ bài!`
              }
            },
            {
              stepIndex: 4,
              title: tex`Phá ngoặc trước dấu trừ trên tử số`,
              actionTag: tex`Phá ngoặc đổi dấu`,
              latex: tex`M = \frac{2x \hlR{- x - 3} + \hlT{x(x - 1)}}{x(x - 1)}`,
              transitionLabel: tex`-(x + 3) = -x - 3`,
              explanation: tex`Áp dụng quy tắc phá ngoặc trước dấu trừ: $-(x + 3) = -x - 3$.`,
              narrationText: tex`Bước 4: Phá ngoặc sau dấu trừ trên tử số, cụm trừ mở ngoặc x cộng 3 đóng ngoặc đổi dấu thành trừ x trừ 3.`,
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: tex`Đổi dấu mọi hạng tử bên trong ngoặc sau dấu trừ.`,
                  mappings: [
                    { symbolLatex: tex`-(A + B)`, expressionLatex: tex`-(x + 3) = -x - 3`, note: tex`Cả $x$ và $3$ đều mang dấu trừ` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cụm $-(x + 3)$ trên tử thức.`,
                whyThisStep: tex`Tách rời từng hạng tử đơn để chuẩn bị gom các bậc đồng dạng.`,
                pitfallToAvoid: tex`Kiểm tra lại: $+3$ đã đổi thành $-3$ chưa.`
              }
            },
            {
              stepIndex: 5,
              title: tex`Nhân phân phối cụm $x(x - 1)$ trên tử số (giữ nguyên mẫu dạng tích!)`,
              actionTag: tex`Nhân phân phối tử`,
              latex: tex`M = \frac{2x - x - 3 + \hlR{x^2 - x}}{x(x - 1)}`,
              transitionLabel: tex`x(x - 1) = x^2 - x`,
              explanation: tex`Nhân phân phối trên tử: $x \cdot x - x \cdot 1 = x^2 - x$. Lưu ý ở **dưới mẫu** ta luôn để nguyên dạng tích $x(x - 1)$, không nhân bung ra để cuối bài còn xét xem có rút gọn được không.`,
              narrationText: tex`Bước 5: Nhân phân phối cụm x nhân mở ngoặc x trừ 1 đóng ngoặc ở trên tử thành x bình phương trừ x. Dưới mẫu số ta giữ nguyên dạng tích.`,
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'related',
                  whyUsed: tex`Áp dụng nhân phân phối $a(b - c) = ab - ac$ trên tử số.`,
                  mappings: [
                    { symbolLatex: tex`a`, expressionLatex: tex`x`, note: tex`Thừa số ngoài` },
                    { symbolLatex: tex`b - c`, expressionLatex: tex`x - 1`, note: tex`Biểu thức trong ngoặc` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Trên tử còn phép nhân $x(x-1)$ chưa bung ra để cộng trừ với $2x - x - 3$.`,
                whyThisStep: tex`Tử cần bung ra để thu gọn tổng hiệu; mẫu cần giữ dạng tích để dễ xét điều kiện và rút gọn.`,
                pitfallToAvoid: tex`Đừng vội gạch $x(x-1)$ trên tử với $x(x-1)$ dưới mẫu ở đây vì trên tử đang vướng phép cộng!`
              }
            },
            {
              stepIndex: 6,
              title: tex`Sắp xếp tử thức theo bậc giảm dần và nhóm các hạng tử bậc nhất`,
              actionTag: tex`Gom hạng tử đồng dạng`,
              latex: tex`M = \frac{x^2 + \hlC{(2x - x - x)} - 3}{x(x - 1)}`,
              transitionLabel: tex`Nhóm các hạng tử chứa x`,
              explanation: tex`Đưa $x^2$ lên đầu, nhóm ba hạng tử bậc nhất $(2x - x - x)$ lại với nhau, cuối cùng là hằng số $-3$. Ta thấy $2 - 1 - 1 = 0$ nên cụm bậc nhất triệt tiêu vừa khít!`,
              narrationText: tex`Bước 6: Sắp xếp tử số theo bậc giảm dần của x. Nhóm các hạng tử bậc nhất lại gồm 2 x trừ x trừ x, ta thấy chúng triệt tiêu nhau bằng 0.`,
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: tex`Thu gọn hệ số các hạng tử đồng dạng: $2 - 1 - 1 = 0$.`,
                  mappings: [
                    { symbolLatex: tex`(2 - 1 - 1)x`, expressionLatex: tex`0x = 0`, note: tex`Triệt tiêu hoàn toàn bậc nhất` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Ba hạng tử cùng bậc nhất: $+2x$, $-x$ và $-x$.`,
                whyThisStep: tex`Triệt tiêu các hạng tử đối nhau giúp tử số gọn đẹp bất ngờ.`,
                pitfallToAvoid: tex`Nhớ $-x$ có hệ số là $-1$, nên $2 - 1 - 1 = 0$.`
              }
            },
            {
              stepIndex: 7,
              title: tex`Kiểm tra tối giản và kết luận kết quả`,
              actionTag: tex`Kết luận`,
              latex: tex`M = \hlR{\frac{x^2 - 3}{x(x - 1)}}`,
              transitionLabel: tex`Tử và mẫu không còn nhân tử chung`,
              explanation: tex`Tử số $x^2 - 3$ không có nghiệm $x = 0$ hay $x = 1$ nên không chia hết cho $x$ hay $(x - 1)$. Phân thức đã hoàn toàn tối giản.`,
              narrationText: tex`Bước 7: Tử số còn lại x bình phương trừ 3, không có nhân tử chung nào với mẫu số x nhân x trừ 1. Vậy kết quả rút gọn cuối cùng là x bình phương trừ 3 chia cho x nhân mở ngoặc x trừ 1 đóng ngoặc.`,
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'primary',
                  whyUsed: tex`Kiểm tra điều kiện rút gọn $\frac{kA}{kB}$: không tồn tại nhân tử chung $k \neq 1$.`,
                  mappings: [
                    { symbolLatex: tex`A`, expressionLatex: tex`x^2 - 3`, note: tex`Tử thức tối giản` },
                    { symbolLatex: tex`B`, expressionLatex: tex`x(x - 1)`, note: tex`Mẫu thức dạng tích` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Thay thử nghiệm của mẫu ($x=0$ và $x=1$) lên tử đều khác $0$ ($-3 \neq 0, -2 \neq 0$).`,
                whyThisStep: tex`Mẹo thay nghiệm mẫu lên tử giúp biết ngay trong 1 giây phân thức còn rút gọn được nữa hay không!`,
                pitfallToAvoid: tex`Tuyệt đối không gạch $x$ của $x^2$ trên tử với $x$ ở dưới mẫu vì trên tử đang vướng phép trừ $-3$!`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'q-frac-common-1',
          question: tex`Với $x \neq 0, x \neq -2$, phép biến đổi rút gọn nào dưới đây là ĐÚNG?`,
          options: [
            tex`\frac{2x + 4}{2x} = 4`,
            tex`\frac{2x + 4}{2x} = \frac{x + 4}{x}`,
            tex`\frac{2x + 4}{2x} = \frac{2(x + 2)}{2x} = \frac{x + 2}{x}`,
            tex`\frac{2x + 4}{2x} = \frac{4}{1} = 4`
          ],
          correctIndex: 2,
          explanation: tex`Chỉ được rút gọn khi đã đặt nhân tử chung ở cả tử và mẫu: trên tử đặt $2$ ra ngoài được $2(x + 2)$, sau đó mới rút gọn thừa số $2$ với $2x$ ở mẫu để còn $\frac{x + 2}{x}$.`
        },
        {
          id: 'q-frac-common-2',
          question: tex`Rút gọn hiệu hai phân thức $\frac{3x}{x - 2} - \frac{x + 4}{x - 2}$ (với $x \neq 2$) ta được:`,
          options: [
            tex`2`,
            tex`\frac{2x + 4}{x - 2}`,
            tex`\frac{2x - 4}{2x - 4} = 1`,
            tex`\frac{4x + 4}{x - 2}`
          ],
          correctIndex: 0,
          explanation: tex`Hai phân thức đã cùng mẫu $(x - 2)$, ta gộp tử có đóng ngoặc sau dấu trừ: $\frac{3x - (x + 4)}{x - 2} = \frac{3x - x - 4}{x - 2} = \frac{2x - 4}{x - 2} = \frac{2(x - 2)}{x - 2} = 2$.`
        }
      ]
    },

    // =========================================================================
    // 5. pre-arith-frac-muldiv
    // =========================================================================
    {
      id: 'pre-arith-frac-muldiv',
      kind: 'prerequisite',
      courseId: 'prereq',
      chapterId: 'prereq-ch1-arithmetic',
      order: 5,
      title: tex`Nhân hai phân số, Chia phân số (Nhân nghịch đảo) & Phân số tầng`,
      shortTitle: tex`Nhân chia phân số & Nghịch đảo`,
      level: 'co-ban',
      gradeOrigin: tex`Toán Lớp 6 & Lớp 8 — Phép nhân chia phân số`,
      formulaLatex: tex`\frac{a}{b} \cdot \frac{c}{d} = \frac{a \cdot c}{b \cdot d}, \qquad \frac{\dfrac{a}{b}}{\dfrac{c}{d}} = \frac{a}{b} \div \frac{c}{d} = \frac{a}{b} \cdot \frac{d}{c} = \frac{ad}{bc}`,
      conditionsLatex: tex`b \neq 0,\; d \neq 0,\; c \neq 0`,
      plainLanguage: tex`**Nhân phân số** dễ hơn cộng phân số gấp 10 lần vì **KHÔNG CẦN quy đồng**: cứ lấy **tử nhân tử, mẫu nhân mẫu** (nhưng nhớ rút gọn chéo trước khi nhân cho số khỏi to!). Còn **chia cho một phân số** (hoặc gặp phân số chồng nhiều tầng) thì giữ nguyên phân số bị chia ở trên, rồi **nhân với phân số nghịch đảo** (lộn ngược mẫu lên tử, tử xuống mẫu) của phân số chia ở dưới!`,
      miniExampleLatex: tex`\frac{4}{9} \div \frac{2}{3} = \frac{4}{9} \cdot \frac{3}{2} = \frac{4 \cdot 3}{9 \cdot 2} = \frac{2}{3}`,
      miniExampleNote: tex`Đổi phép chia $\div \frac{2}{3}$ thành phép nhân nghịch đảo $\cdot \frac{3}{2}$, rồi rút gọn $4$ với $2$ và $3$ với $9$.`,
      variants: [
        {
          title: tex`Chia một phân số cho một số (hoặc biểu thức) $c$`,
          latex: tex`\frac{\dfrac{a}{b}}{c} = \frac{a}{b} \div \frac{c}{1} = \frac{a}{b} \cdot \frac{1}{c} = \frac{a}{b \cdot c} \quad (b, c \neq 0)`,
          note: tex`Chia tiếp cho $c$ thì $c$ rơi xuống nhân chung với mẫu $b$ (không phải nhảy lên tử!).`
        },
        {
          title: tex`Chia một số $a$ cho một phân số $\frac{c}{d}$`,
          latex: tex`\frac{a}{\dfrac{c}{d}} = a \cdot \frac{d}{c} = \frac{a \cdot d}{c} \quad (c, d \neq 0)`,
          note: tex`Mẫu của mẫu nhảy tót lên nhân với tử! Cực hay gặp khi tính nguyên hàm $\int x^{1/2}dx = \frac{x^{3/2}}{3/2} = \frac{2}{3}x^{3/2}$.`
        }
      ],
      patternRecognition: [
        tex`Biểu thức có phân số nhiều tầng chồng lên nhau (ví dụ xét tỉ số D'Alembert $\frac{u_{n+1}}{u_n}$ của chuỗi số hoặc định nghĩa đạo hàm).`,
        tex`Tích hoặc thương của các phân thức đại số cần phân tích nhân tử để rút gọn chéo.`,
        tex`Nguyên hàm lũy thừa $\frac{x^{\alpha+1}}{\alpha+1}$ khi số mũ là phân số (ví dụ chia cho $\frac{3}{2}$ thì nhân nghịch đảo $\frac{2}{3}$).`
      ],
      patternKeywords: [
        'nhan phan so', 'chia phan so', 'nhan nghich dao', 'phan so tang',
        'rut gon cheo', 'a/b : c/d', 'lat nguoc phan so'
      ],
      examTips: [
        tex`Gặp phân số nhiều tầng, việc đầu tiên là **vẽ vạch phân số chính dài hơn hẳn** các vạch phân số phụ và đặt dấu $=$ nằm đúng ngang vạch phân số chính đó, nếu không bạn sẽ nhầm $\frac{a/b}{c}$ với $\frac{a}{b/c}$!`,
        tex`Khi nhân hai phân số/phân thức, **đừng vội nhân bung ra ngay**: hãy tách tử và mẫu thành nhân tử để gạch chéo triệt tiêu trước, bài toán sẽ nhẹ đi 80%.`
      ],
      classicMistakes: [
        tex`Lật ngược nhầm phân số đứng TRƯỚC thay vì phân số đứng SAU dấu chia: viết sai $\frac{a}{b} \div \frac{c}{d} = \frac{b}{a} \cdot \frac{c}{d}$ (phải giữ nguyên số đứng trước $\frac{a}{b}$ và chỉ lật số chia $\frac{c}{d} \to \frac{d}{c}$!).`,
        tex`Nhầm lẫn $\frac{\frac{a}{b}}{c} = \frac{ac}{b}$: viết vạch phân số dài ngắn bằng nhau nên tưởng là $\frac{a}{\frac{b}{c}} = \frac{ac}{b}$ (thực chất $\frac{a/b}{c} = \frac{a}{bc}$).`
      ],
      prerequisiteIds: ['pre-arith-sign-mul', 'pre-arith-frac-common'],
      relatedFormulaIds: ['pre-alg-transpose', 'pre-alg-distribute-factor'],
      workedExamples: [
        {
          id: 'ex-frac-muldiv-1',
          difficulty: 'trung-binh',
          title: tex`Xử lý phân số tầng đại số bằng quy đồng & nhân nghịch đảo`,
          problemStatement: tex`Với $x \neq 1$ và $x \neq -1$, hãy rút gọn biểu thức phân số tầng sau:`,
          problemLatex: tex`K = \frac{1 - \dfrac{2}{x + 1}}{\dfrac{x - 1}{3x + 3}}`,
          goalSummary: tex`Thu gọn riêng phần Tử lớn thành một phân thức đơn trước, sau đó đổi vạch phân số chính thành phép nhân nghịch đảo và phân tích nhân tử để rút gọn chéo.`,
          finalAnswerLatex: tex`K = 3`,
          steps: [
            {
              stepIndex: 1,
              title: tex`Tách biệt rõ Tử lớn và Mẫu lớn qua vạch phân số chính`,
              actionTag: tex`Nhận diện phân số tầng`,
              latex: tex`K = \frac{\hlT{1 - \dfrac{2}{x + 1}}}{\hlA{\dfrac{x - 1}{3x + 3}}}`,
              transitionLabel: tex`Đề bài xuất phát`,
              explanation: tex`Vạch phân số dài nhất ở giữa chia biểu thức thành **Tử lớn** là $1 - \frac{2}{x+1}$ (chưa gọn, còn phép trừ) và **Mẫu lớn** là phân thức $\frac{x-1}{3x+3}$. Ta phải quy đồng Tử lớn thành một phân thức duy nhất trước khi lật nghịch đảo!`,
              narrationText: tex`Bước 1: Xác định vạch phân số chính dài nhất ở giữa. Phần tử lớn ở trên vẫn còn phép trừ 1 trừ 2 phần x cộng 1 nên ta phải quy đồng tử lớn thành một phân thức đơn trước.`,
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-order-ops',
                  role: 'prerequisite',
                  whyUsed: tex`Vạch phân số chính đóng vai trò dấu ngoặc ngầm: phải thu gọn xong toàn bộ tử lớn trước khi chia.`,
                  mappings: [
                    { symbolLatex: tex`\text{Tử lớn}`, expressionLatex: tex`1 - \frac{2}{x + 1}`, note: tex`Cần quy đồng trước` },
                    { symbolLatex: tex`\text{Mẫu lớn}`, expressionLatex: tex`\frac{x - 1}{3x + 3}`, note: tex`Đã là một phân thức đơn` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Phân số tầng mà trên tử (hoặc dưới mẫu) vẫn còn phép cộng/trừ rời rạc.`,
                whyThisStep: tex`Công thức $\frac{a/b}{c/d}$ chỉ áp dụng được khi cả trên và dưới đều đã là MỘT phân số duy nhất.`,
                pitfallToAvoid: tex`Chưa quy đồng Tử lớn mà đã vội lật nghịch đảo từng mẩu nhỏ là sai hoàn toàn!`
              }
            },
            {
              stepIndex: 2,
              title: tex`Quy đồng mẫu số riêng ở phần Tử lớn`,
              actionTag: tex`Quy đồng Tử lớn`,
              latex: tex`K = \frac{\hlR{\dfrac{x + 1}{x + 1}} - \dfrac{2}{x + 1}}{\dfrac{x - 1}{3x + 3}}`,
              transitionLabel: tex`Viết 1 = (x + 1)/(x + 1)`,
              explanation: tex`Trên Tử lớn, ta đổi số $1$ thành phân thức có mẫu $(x + 1)$ là $\frac{x + 1}{x + 1}$ (vì $x \neq -1$).`,
              narrationText: tex`Bước 2: Quy đồng trên phần tử lớn bằng cách viết số 1 thành phân thức x cộng 1 phần x cộng 1.`,
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: tex`Quy đồng $1 - \frac{2}{x+1}$ về chung mẫu $(x+1)$.`,
                  mappings: [
                    { symbolLatex: tex`1`, expressionLatex: tex`\frac{x + 1}{x + 1}`, note: tex`Đưa về mẫu $x + 1$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Số $1$ trừ đi một phân thức có mẫu $M$.`,
                whyThisStep: tex`Viết $1 = \frac{M}{M}$ là cách quy đồng nhanh và trực quan nhất.`,
                pitfallToAvoid: tex`Nhớ viết cả $(x+1)$ ở tử, không phải $\frac{1}{x+1}$.`
              }
            },
            {
              stepIndex: 3,
              title: tex`Thu gọn Tử lớn thành một phân thức đơn`,
              actionTag: tex`Trừ cùng mẫu`,
              latex: tex`K = \frac{\dfrac{\hlT{x + 1 - 2}}{x + 1}}{\dfrac{x - 1}{3x + 3}} = \frac{\hlR{\dfrac{x - 1}{x + 1}}}{\dfrac{x - 1}{3x + 3}}`,
              transitionLabel: tex`(x + 1) - 2 = x - 1`,
              explanation: tex`Gộp hai phân thức cùng mẫu ở Tử lớn: $(x + 1) - 2 = x + (1 - 2) = x - 1$. Giờ biểu thức đã có đúng dạng chuẩn $\frac{a/b}{c/d}$!`,
              narrationText: tex`Bước 3: Trừ hai tử số trên phần tử lớn: x cộng 1 trừ 2 bằng x trừ 1. Lúc này cả tử lớn và mẫu lớn đều đã là phân thức đơn.`,
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: tex`Trừ hai phân thức cùng mẫu $(x + 1)$.`,
                  mappings: [
                    { symbolLatex: tex`a - b`, expressionLatex: tex`(x + 1) - 2 = x - 1`, note: tex`Tử mới của Tử lớn` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đã xuất hiện cấu trúc 4 tầng gọn gàng $\frac{A/B}{C/D}$.`,
                whyThisStep: tex`Đủ điều kiện để bung phân số tầng thành phép chia hàng ngang.`,
                pitfallToAvoid: tex`Tính cẩn thận $+1 - 2 = -1$, không phải $+1$.`
              }
            },
            {
              stepIndex: 4,
              title: tex`Viết lại vạch phân số chính thành phép chia hai phân thức`,
              actionTag: tex`Hạ tầng phân số`,
              latex: tex`K = \frac{x - 1}{x + 1} \hlA{\div} \hlT{\frac{x - 1}{3x + 3}}`,
              transitionLabel: tex`Đổi vạch chính thành dấu chia`,
              explanation: tex`Vạch phân số chính ở giữa chính là phép chia: lấy Tử lớn $\frac{x - 1}{x + 1}$ chia cho Mẫu lớn $\frac{x - 1}{3x + 3}$.`,
              narrationText: tex`Bước 4: Ta viết lại vạch phân số chính thành phép chia hàng ngang: phân thức x trừ 1 phần x cộng 1 chia cho phân thức x trừ 1 phần 3 x cộng 3.`,
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-muldiv',
                  role: 'primary',
                  whyUsed: tex`Biểu diễn phân số tầng $\frac{a/b}{c/d} = \frac{a}{b} \div \frac{c}{d}$.`,
                  mappings: [
                    { symbolLatex: tex`\frac{a}{b}`, expressionLatex: tex`\frac{x - 1}{x + 1}`, note: tex`Phân thức bị chia (giữ nguyên)` },
                    { symbolLatex: tex`\frac{c}{d}`, expressionLatex: tex`\frac{x - 1}{3x + 3}`, note: tex`Phân thức chia (sắp lật ngược)` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Phân số 4 tầng nhìn cao và dễ lộn tử-mẫu.`,
                whyThisStep: tex`Viết ra hàng ngang với dấu $\div$ giúp người mất gốc không bao giờ lật nhầm phân số!`,
                pitfallToAvoid: tex`Phân thức ở TRÊN đặt bên trái dấu $\div$, phân thức ở DƯỚI đặt bên phải dấu $\div$.`
              }
            },
            {
              stepIndex: 5,
              title: tex`Đổi phép chia thành phép nhân với phân thức nghịch đảo`,
              actionTag: tex`Nhân nghịch đảo`,
              latex: tex`K = \frac{x - 1}{x + 1} \hlR{\cdot \frac{3x + 3}{x - 1}}`,
              transitionLabel: tex`Lật ngược phân thức đứng sau`,
              explanation: tex`Giữ nguyên phân thức đầu $\frac{x - 1}{x + 1}$, đổi dấu $\div$ thành dấu $\cdot$ và lộn ngược phân thức thứ hai thành $\frac{3x + 3}{x - 1}$ (vì $x \neq 1 \Rightarrow x - 1 \neq 0$).`,
              narrationText: tex`Bước 5: Áp dụng quy tắc chia phân số: giữ nguyên phân thức đầu và nhân với nghịch đảo của phân thức sau là 3 x cộng 3 phần x trừ 1.`,
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-muldiv',
                  role: 'primary',
                  whyUsed: tex`Áp dụng $\frac{a}{b} \div \frac{c}{d} = \frac{a}{b} \cdot \frac{d}{c}$.`,
                  mappings: [
                    { symbolLatex: tex`\frac{c}{d}`, expressionLatex: tex`\frac{x - 1}{3x + 3}`, note: tex`Trước khi nghịch đảo` },
                    { symbolLatex: tex`\frac{d}{c}`, expressionLatex: tex`\frac{3x + 3}{x - 1}`, note: tex`Sau khi nghịch đảo` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Phép chia hai phân thức $\div \frac{C}{D}$.`,
                whyThisStep: tex`Chuyển phép chia về phép nhân để có thể rút gọn chéo các nhân tử giống nhau.`,
                pitfallToAvoid: tex`Chỉ lật phân thức đứng SAU dấu chia, tuyệt đối không lật phân thức đầu!`
              }
            },
            {
              stepIndex: 6,
              title: tex`Đặt nhân tử chung ở $3x + 3$ trước khi nhân gộp`,
              actionTag: tex`Đặt nhân tử chung`,
              latex: tex`K = \frac{(x - 1) \cdot \hlR{3(x + 1)}}{(x + 1) \cdot (x - 1)}`,
              transitionLabel: tex`3x + 3 = 3(x + 1)`,
              explanation: tex`Thay vì nhân bung $(x-1)(3x+3)$, ta nhận thấy $3x + 3 = 3(x + 1)$. Viết tử nhân tử, mẫu nhân mẫu dưới dạng tích các nhân tử.`,
              narrationText: tex`Bước 6: Đặt nhân tử chung số 3 ra ngoài cụm 3 x cộng 3 được 3 nhân mở ngoặc x cộng 1 đóng ngoặc, rồi gộp tử nhân tử và mẫu nhân mẫu.`,
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-muldiv',
                  role: 'primary',
                  whyUsed: tex`Nhân tử với tử, mẫu với mẫu $\frac{A}{B} \cdot \frac{D}{C} = \frac{A \cdot D}{B \cdot C}$.`,
                  mappings: [
                    { symbolLatex: tex`a \cdot d`, expressionLatex: tex`(x - 1) \cdot 3(x + 1)`, note: tex`Tử dạng tích` },
                    { symbolLatex: tex`b \cdot c`, expressionLatex: tex`(x + 1)(x - 1)`, note: tex`Mẫu dạng tích` }
                  ]
                },
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'related',
                  whyUsed: tex`Đặt nhân tử chung $3x + 3 = 3(x + 1)$.`,
                  mappings: [
                    { symbolLatex: tex`A(B + C)`, expressionLatex: tex`3(x + 1)`, note: tex`Lộ ra nhân tử $(x+1)$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cả hai hệ số của $3x + 3$ đều chia hết cho $3$, trong khi dưới mẫu đang có $(x + 1)$ chờ sẵn!`,
                whyThisStep: tex`Phân tích hết thành tích các nhân tử giúp nhìn thấy ngay các cặp triệt tiêu.`,
                pitfallToAvoid: tex`Nếu nhân bung thành $3x^2 - 3$ ở tử và $x^2 - 1$ ở mẫu thì sẽ mất thêm nhiều bước phân tích lại.`
              }
            },
            {
              stepIndex: 7,
              title: tex`Triệt tiêu các cặp nhân tử chung trên tử và dưới mẫu`,
              actionTag: tex`Rút gọn nhân tử`,
              latex: tex`K = \frac{\hlC{(x - 1)} \cdot 3\hlC{(x + 1)}}{\hlC{(x + 1)} \cdot \hlC{(x - 1)}} = \hlR{3}`,
              transitionLabel: tex`Rút gọn (x - 1) và (x + 1)`,
              explanation: tex`Vì toàn bộ tử và mẫu đều đã là phép nhân và đề bài cho $x \neq \pm 1$ (các nhân tử khác $0$), ta gạch bỏ cặp $(x - 1)$ và cặp $(x + 1)$, thu được hằng số $K = 3$.`,
              narrationText: tex`Bước 7: Vì cả tử và mẫu đều ở dạng tích và x khác cộng trừ 1, ta rút gọn cặp nhân tử x trừ 1 và cặp nhân tử x cộng 1. Kết quả cuối cùng bằng 3.`,
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: tex`Rút gọn thừa số chung khác $0$ của tử và mẫu: $\frac{k \cdot 3}{k \cdot 1} = 3$.`,
                  mappings: [
                    { symbolLatex: tex`k`, expressionLatex: tex`(x - 1)(x + 1)`, note: tex`Nhân tử chung khác $0$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Toàn bộ tử và mẫu chỉ liên kết bằng dấu nhân $\cdot$, không còn dấu cộng trừ lẻ bên ngoài.`,
                whyThisStep: tex`Khi đã ở dạng tích thuần túy, việc gạch bỏ nhân tử chung là hợp lệ 100%.`,
                pitfallToAvoid: tex`Khi dưới mẫu gạch hết sạch các nhân tử thì mẫu còn số $1$ (tức $\frac{3}{1} = 3$), không phải mẫu bằng $0$!`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'q-frac-muldiv-1',
          question: tex`Giá trị rút gọn của phân số tầng $\dfrac{\dfrac{2}{5}}{4}$ và $\dfrac{2}{\dfrac{5}{4}}$ lần lượt là:`,
          options: [
            tex`\frac{8}{5} \text{ và } \frac{8}{5}`,
            tex`\frac{1}{10} \text{ và } \frac{8}{5}`,
            tex`\frac{8}{5} \text{ và } \frac{1}{10}`,
            tex`\frac{1}{10} \text{ và } \frac{5}{8}`
          ],
          correctIndex: 1,
          explanation: tex`Ở biểu thức đầu, vạch chính nằm trên số $4$: $\frac{2}{5} \div 4 = \frac{2}{5} \cdot \frac{1}{4} = \frac{2}{20} = \frac{1}{10}$. Ở biểu thức sau, vạch chính nằm dưới số $2$: $2 \div \frac{5}{4} = 2 \cdot \frac{4}{5} = \frac{8}{5}$.`
        },
        {
          id: 'q-frac-muldiv-2',
          question: tex`Khi tính nguyên hàm ta thu được biểu thức $\dfrac{x^{3/2}}{\dfrac{3}{2}}$. Viết gọn hệ số bằng phép nhân nghịch đảo ta được:`,
          options: [
            tex`\frac{3}{2} x^{3/2}`,
            tex`\frac{1}{6} x^{3/2}`,
            tex`\frac{2}{3} x^{3/2}`,
            tex`3 x^{3/2}`
          ],
          correctIndex: 2,
          explanation: tex`Chia cho phân số $\frac{3}{2}$ chính là nhân với nghịch đảo của nó là $\frac{2}{3}$, nên $\frac{x^{3/2}}{3/2} = \frac{2}{3} x^{3/2}$.`
        }
      ]
    },

    // =========================================================================
    // 6. pre-alg-transpose
    // =========================================================================
    {
      id: 'pre-alg-transpose',
      kind: 'prerequisite',
      courseId: 'prereq',
      chapterId: 'prereq-ch1-arithmetic',
      order: 6,
      title: tex`Quy tắc chuyển vế đổi dấu & Nhân chéo tỷ lệ thức`,
      shortTitle: tex`Chuyển vế đổi dấu & Nhân chéo`,
      level: 'co-ban',
      gradeOrigin: tex`Toán Lớp 7 & Lớp 8 — Đẳng thức, Tỷ lệ thức & Phương trình`,
      formulaLatex: tex`A + B = C \iff A = C - B, \qquad a \cdot x = b \;(a \neq 0) \iff x = \frac{b}{a}, \qquad \frac{A}{B} = \frac{C}{D} \iff A \cdot D = B \cdot C`,
      conditionsLatex: tex`B \neq 0,\; D \neq 0 \text{ trong tỷ lệ thức}`,
      plainLanguage: tex`Dấu bằng $(=)$ giống như cây cầu biên giới giữa Vế Trái và Vế Phải: một **số hạng của phép cộng/trừ** khi bước qua cầu sang vế bên kia thì **BẮT BUỘC phải đổi dấu** ($+$ thành $-$, $-$ thành $+$). Ngược lại, khi **chia hai vế cho hệ số $a$ đang nhân với $x$** ($a \cdot x = b \Rightarrow x = \frac{b}{a}$), thì $a$ mang cả dấu của nó chui xuống mẫu **KHÔNG đổi dấu**! Còn hai phân số bằng nhau thì **tích chéo bằng nhau** ($A \cdot D = B \cdot C$).`,
      miniExampleLatex: tex`-3x + 7 = 19 \iff -3x = 19 - 7 \iff -3x = 12 \iff x = \frac{12}{-3} = -4`,
      miniExampleNote: tex`Chuyển $+7$ sang phải đổi dấu thành $-7$; sau đó chia cho hệ số $-3$ thì giữ nguyên dấu của $-3$ dưới mẫu!`,
      variants: [
        {
          title: tex`Đổi chỗ chéo trong tỷ lệ thức (rút nhanh một thành phần)`,
          latex: tex`\frac{A}{B} = \frac{C}{D} \iff \frac{A}{C} = \frac{B}{D} \iff A = \frac{B \cdot C}{D}`,
          note: tex`Quy tắc tam suất ("nhân chéo chia ngang"): muốn tìm $A$ thì lấy cặp đường chéo đã biết $B \cdot C$ chia cho số đối diện $D$.`
        },
        {
          title: tex`Bỏ mẫu cho phương trình có một phân thức bằng hằng số $k$`,
          latex: tex`\frac{A}{B} = k \iff A = k \cdot B \quad (\text{với điều kiện } B \neq 0)`,
          note: tex`Hiểu $k = \frac{k}{1}$ rồi nhân chéo $A \cdot 1 = B \cdot k$.`
        }
      ],
      patternRecognition: [
        tex`Giải phương trình tìm $x$, tìm tọa độ điểm dừng $f'(x) = 0$, tìm trị riêng hoặc giải hệ tuyến tính rút một ẩn theo ẩn kia.`,
        tex`Rút $x$ theo $y$ để tìm hàm số ngược $f^{-1}(y)$ (TCC1 & Giải tích 1) hoặc rút $y'$ khi đạo hàm hàm ẩn (TCC2).`,
        tex`Phương trình có dạng hai phân thức bằng nhau $\frac{A(x)}{B(x)} = \frac{C(x)}{D(x)}$.`
      ],
      patternKeywords: [
        'chuyen ve doi dau', 'nhan cheo', 'ty le thuc', 'rut an x',
        'tim ham nguoc', 'a/b = c/d', 'ad = bc'
      ],
      examTips: [
        tex`Trước khi nhân chéo bỏ mẫu ở phương trình chứa ẩn ở mẫu, **LUÔN viết dòng Điều kiện xác định (mẫu $\neq 0$)** đầu tiên để cuối bài kiểm tra nhận/loại nghiệm.`,
        tex`Cảnh báo ĐỎ cho **Bất phương trình** ($\frac{A}{B} > \frac{C}{D}$): **CẤM TUYỆT ĐỐI nhân chéo** khi chưa biết dấu của mẫu $B$ và $D$ (vì nếu mẫu âm sẽ làm đảo chiều bất đẳng thức!). Với bất phương trình, phải chuyển vế sang một bên rồi quy đồng xét dấu.`
      ],
      classicMistakes: [
        tex`Vừa chia hệ số xuống mẫu lại vừa đổi dấu hệ số đó: gặp $-3x = 12$ lại viết $x = \frac{12}{+3} = 4$ (sai! Từ phép nhân $-3 \cdot x = 12$ chuyển sang phép chia phải giữ nguyên dấu của $-3$: $x = \frac{12}{-3} = -4$).`,
        tex`Nhân chéo thiếu ngoặc: từ $\frac{2x - 3}{x + 2} = \frac{1}{3}$ viết thành $3 \cdot 2x - 3 = x + 2$ (quên nhân $3$ cho số $-3$; phải viết $3(2x - 3) = x + 2$).`
      ],
      prerequisiteIds: ['pre-arith-sign-add', 'pre-arith-sign-mul', 'pre-arith-frac-muldiv'],
      relatedFormulaIds: ['pre-alg-distribute-factor', 'pre-eq-linear-ineq'],
      workedExamples: [
        {
          id: 'ex-transpose-1',
          difficulty: 'trung-binh',
          title: tex`Giải phương trình phân thức bằng nhân chéo và chuyển vế đổi dấu`,
          problemStatement: tex`Tìm nghiệm thực $x$ của phương trình tỷ lệ thức sau:`,
          problemLatex: tex`\frac{2x - 3}{x + 2} = \frac{1}{3}`,
          goalSummary: tex`Đặt điều kiện mẫu khác 0, nhân chéo có đóng ngoặc để khử mẫu, nhân phân phối rồi chuyển các hạng tử chứa $x$ về vế trái, hằng số sang vế phải.`,
          finalAnswerLatex: tex`x = \frac{11}{5}`,
          steps: [
            {
              stepIndex: 1,
              title: tex`Đặt Điều kiện xác định (ĐKXĐ) cho mẫu thức khác $0$`,
              actionTag: tex`Đặt điều kiện mẫu`,
              latex: tex`\text{ĐKXĐ: } \hlT{x + 2 \neq 0} \iff x \neq \hlM{-2}`,
              transitionLabel: tex`Kiểm tra mẫu thức trước khi biến đổi`,
              explanation: tex`Phân thức $\frac{2x - 3}{x + 2}$ chỉ có nghĩa khi mẫu $x + 2 \neq 0$. Chuyển $+2$ sang vế phải đổi dấu thành $-2$, ta được điều kiện $x \neq -2$.`,
              narrationText: tex`Bước 1: Trước khi khử mẫu, ta bắt buộc đặt điều kiện xác định cho mẫu số khác 0: x cộng 2 khác 0, chuyển cộng 2 sang vế phải đổi dấu thành x khác âm 2.`,
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-transpose',
                  role: 'primary',
                  whyUsed: tex`Chuyển $+2$ sang vế phải đổi dấu để tìm giá trị bị cấm của $x$.`,
                  mappings: [
                    { symbolLatex: tex`A + B \neq 0`, expressionLatex: tex`x + 2 \neq 0 \iff x \neq -2`, note: tex`Điều kiện mẫu khác 0` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Ẩn $x$ xuất hiện ở dưới mẫu số.`,
                whyThisStep: tex`Nếu quên ĐKXĐ, lỡ tìm ra nghiệm làm mẫu bằng $0$ mà nhận luôn là mất điểm oan.`,
                pitfallToAvoid: tex`Chuyển $+2$ qua dấu $\neq$ cũng phải đổi dấu thành $-2$ y hệt như qua dấu $=$.`
              }
            },
            {
              stepIndex: 2,
              title: tex`Nhân chéo tỷ lệ thức để khử mẫu (nhớ đóng ngoặc!)`,
              actionTag: tex`Nhân chéo A.D = B.C`,
              latex: tex`\hlA{3} \cdot \hlT{(2x - 3)} = \hlA{1} \cdot \hlT{(x + 2)}`,
              transitionLabel: tex`Áp dụng A/B = C/D <=> A.D = B.C`,
              explanation: tex`Với $x \neq -2$, nhân chéo tử trái với mẫu phải bằng mẫu trái với tử phải: lấy $3$ nhân với **cả cụm** $(2x - 3)$, và $1$ nhân với **cả cụm** $(x + 2)$.`,
              narrationText: tex`Bước 2: Áp dụng quy tắc nhân chéo hai phân thức bằng nhau: lấy 3 nhân với mở ngoặc 2 x trừ 3 đóng ngoặc bằng 1 nhân với mở ngoặc x cộng 2 đóng ngoặc.`,
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-transpose',
                  role: 'primary',
                  whyUsed: tex`Áp dụng công thức tỷ lệ thức $\frac{A}{B} = \frac{C}{D} \iff A \cdot D = B \cdot C$.`,
                  mappings: [
                    { symbolLatex: tex`A, B`, expressionLatex: tex`2x - 3,\; x + 2`, note: tex`Tử và mẫu vế trái` },
                    { symbolLatex: tex`C, D`, expressionLatex: tex`1,\; 3`, note: tex`Tử và mẫu vế phải` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Phương trình dạng một phân số bằng một phân số $\frac{A}{B} = \frac{C}{D}$.`,
                whyThisStep: tex`Một bước nhân chéo xóa sạch toàn bộ phân số, đưa bài toán về phương trình dòng thẳng siêu dễ.`,
                pitfallToAvoid: tex`Bắt buộc bọc ngoặc $(2x - 3)$ trước khi nhân với $3$!`
              }
            },
            {
              stepIndex: 3,
              title: tex`Nhân phân phối phá ngoặc ở cả hai vế`,
              actionTag: tex`Nhân phân phối`,
              latex: tex`\hlR{6x - 9} = \hlR{x + 2}`,
              transitionLabel: tex`3(2x - 3) = 6x - 9`,
              explanation: tex`Ở vế trái: $3 \cdot 2x - 3 \cdot 3 = 6x - 9$. Ở vế phải: $1 \cdot (x + 2) = x + 2$.`,
              narrationText: tex`Bước 3: Nhân phân phối để mở ngoặc: vế trái 3 nhân 2 x bằng 6 x, 3 nhân âm 3 bằng âm 9; vế phải bằng x cộng 2.`,
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'related',
                  whyUsed: tex`Áp dụng $a(b - c) = ab - ac$ để tách các hạng tử chứa $x$ và hằng số.`,
                  mappings: [
                    { symbolLatex: tex`a(b - c)`, expressionLatex: tex`3(2x - 3) = 6x - 9`, note: tex`Phá ngoặc vế trái` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hằng số $3$ đứng nhân bên ngoài ngoặc $(2x - 3)$.`,
                whyThisStep: tex`Phải mở ngoặc ra thì hạng tử $-9$ mới tự do để chuyển sang vế phải.`,
                pitfallToAvoid: tex`Nhớ nhân $3$ với cả $-3$ thành $-9$.`
              }
            },
            {
              stepIndex: 4,
              title: tex`Chuyển hạng tử chứa ẩn $+x$ từ vế phải sang vế trái và ĐỔI DẤU`,
              actionTag: tex`Chuyển ẩn sang trái`,
              latex: tex`6x \hlM{- x} - 9 = 2`,
              transitionLabel: tex`Chuyển +x sang trái thành -x`,
              explanation: tex`Ở vế phải, $x$ mang dấu dương $(+x)$. Khi chuyển qua dấu $=$ sang vế trái, nó bắt buộc đổi dấu thành $-x$.`,
              narrationText: tex`Bước 4: Gom ẩn về vế trái bằng cách chuyển dương x từ vế phải sang vế trái và đổi dấu thành trừ x.`,
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-transpose',
                  role: 'primary',
                  whyUsed: tex`Chuyển hạng tử qua dấu bằng phải đổi dấu.`,
                  mappings: [
                    { symbolLatex: tex`+B \text{ (phải)}`, expressionLatex: tex`+x \longrightarrow -x \text{ (trái)}`, note: tex`Đổi từ cộng sang trừ` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Ẩn $x$ đang nằm rải rác ở cả hai vế của phương trình.`,
                whyThisStep: tex`Muốn tìm $x$ thì phải tập hợp toàn bộ họ hàng nhà $x$ về chung một vế.`,
                pitfallToAvoid: tex`Chữ $x$ đứng đầu vế phải không viết dấu tức là $+x$, chuyển vế phải thành $-x$ (không phải $+x$).`
              }
            },
            {
              stepIndex: 5,
              title: tex`Chuyển hằng số $-9$ từ vế trái sang vế phải và ĐỔI DẤU`,
              actionTag: tex`Chuyển số sang phải`,
              latex: tex`6x - x = 2 \hlM{+ 9}`,
              transitionLabel: tex`Chuyển -9 sang phải thành +9`,
              explanation: tex`Hằng số tự do $-9$ ở vế trái không chứa $x$, ta chuyển nó sang vế phải và đổi dấu từ $-9$ thành $+9$.`,
              narrationText: tex`Bước 5: Chuyển hằng số âm 9 từ vế trái sang vế phải và đổi dấu thành cộng 9.`,
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-transpose',
                  role: 'primary',
                  whyUsed: tex`Áp dụng $A - B = C \iff A = C + B$.`,
                  mappings: [
                    { symbolLatex: tex`-B \text{ (trái)}`, expressionLatex: tex`-9 \longrightarrow +9 \text{ (phải)}`, note: tex`Đổi từ trừ sang cộng` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Vế trái vẫn còn vướng số tự do $-9$.`,
                whyThisStep: tex`Tách hẳn "phe chứa $x$" ở vế trái và "phe số tự do" ở vế phải.`,
                pitfallToAvoid: tex`Số $2$ vốn dĩ ở sẵn vế phải không đi qua cầu nên giữ nguyên dấu $+2$!`
              }
            },
            {
              stepIndex: 6,
              title: tex`Thu gọn riêng từng vế`,
              actionTag: tex`Thu gọn hai vế`,
              latex: tex`\hlR{5x} = \hlR{11}`,
              transitionLabel: tex`6x - x = 5x và 2 + 9 = 11`,
              explanation: tex`Vế trái: $6x - 1x = (6 - 1)x = 5x$. Vế phải: $2 + 9 = 11$. Phương trình về dạng chuẩn $a \cdot x = b$.`,
              narrationText: tex`Bước 6: Thu gọn từng vế: vế trái 6 x trừ 1 x còn 5 x; vế phải 2 cộng 9 bằng 11.`,
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: tex`Cộng trừ các hạng tử đồng dạng ở mỗi vế.`,
                  mappings: [
                    { symbolLatex: tex`6x - 1x`, expressionLatex: tex`5x`, note: tex`Vế trái` },
                    { symbolLatex: tex`2 + 9`, expressionLatex: tex`11`, note: tex`Vế phải` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dạng cơ bản nhất $a \cdot x = b$.`,
                whyThisStep: tex`Chỉ còn đúng một phép nhân giữa hệ số $5$ và ẩn $x$.`,
                pitfallToAvoid: tex`Nhớ $x$ đứng một mình có hệ số là $1$, nên $6x - x = 5x$ (không phải bằng $6$!).`
              }
            },
            {
              stepIndex: 7,
              title: tex`Chia hai vế cho hệ số của $x$ và đối chiếu ĐKXĐ`,
              actionTag: tex`Chia hệ số & Kết luận`,
              latex: tex`x = \hlR{\frac{11}{5}} \quad \hlA{(\text{thỏa mãn } x \neq -2)}`,
              transitionLabel: tex`Chia hai vế cho 5`,
              explanation: tex`Chia cả hai vế cho hệ số $5 \neq 0$, ta được $x = \frac{11}{5}$. Đối chiếu với ĐKXĐ ở Bước 1 ($x \neq -2$), thấy $\frac{11}{5} \neq -2$ hoàn toàn thỏa mãn. Vậy nghiệm của phương trình là $x = \frac{11}{5}$.`,
              narrationText: tex`Bước 7: Chia cả hai vế cho 5, ta được x bằng 11 phần 5. Đối chiếu với điều kiện xác định x khác âm 2 thấy hoàn toàn thỏa mãn. Vậy nghiệm duy nhất của phương trình là x bằng 11 phần 5.`,
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-transpose',
                  role: 'primary',
                  whyUsed: tex`Áp dụng $a \cdot x = b \iff x = \frac{b}{a}$ với $a = 5 \neq 0$.`,
                  mappings: [
                    { symbolLatex: tex`a`, expressionLatex: tex`5`, note: tex`Hệ số nhân với $x$ đưa xuống mẫu` },
                    { symbolLatex: tex`b`, expressionLatex: tex`11`, note: tex`Vế phải nằm trên tử` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$5$ đang **nhân** với $x$, không phải cộng với $x$.`,
                whyThisStep: tex`Ngược lại của phép nhân với $5$ là phép chia cho $5$ (giữ nguyên dấu dương của $5$).`,
                pitfallToAvoid: tex`Không chuyển thành $x = 11 - 5 = 6$, và cũng không viết ngược tử mẫu thành $\frac{5}{11}$!`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'q-transpose-1',
          question: tex`Từ phương trình $-4x - 5 = 7$, nghiệm $x$ tìm được bằng bao nhiêu?`,
          options: [
            tex`x = 3`,
            tex`x = -3`,
            tex`x = -\frac{1}{2}`,
            tex`x = \frac{1}{2}`
          ],
          correctIndex: 1,
          explanation: tex`Chuyển $-5$ sang phải đổi dấu thành $+5$: $-4x = 7 + 5 = 12$. Sau đó chia hai vế cho hệ số $-4$ (giữ nguyên dấu âm của $-4$): $x = \frac{12}{-4} = -3$.`
        },
        {
          id: 'q-transpose-2',
          question: tex`Cho hàm số $y = \dfrac{x + 1}{x - 2}$ (với $x \neq 2$). Khi nhân chéo và chuyển vế để rút $x$ theo $y$ (tìm hàm ngược), công thức nào sau đây ĐÚNG (với $y \neq 1$)?`,
          options: [
            tex`x = \frac{2y + 1}{y - 1}`,
            tex`x = \frac{2y - 1}{y + 1}`,
            tex`x = \frac{y - 2}{y + 1}`,
            tex`x = \frac{1 - 2y}{y - 1}`
          ],
          correctIndex: 0,
          explanation: tex`Nhân chéo: $y(x - 2) = x + 1 \iff xy - 2y = x + 1$. Chuyển hạng tử chứa $x$ sang trái, không chứa $x$ sang phải: $xy - x = 2y + 1 \iff x(y - 1) = 2y + 1 \iff x = \frac{2y + 1}{y - 1}$.`
        }
      ]
    },

    // =========================================================================
    // 7. pre-alg-distribute-factor
    // =========================================================================
    {
      id: 'pre-alg-distribute-factor',
      kind: 'prerequisite',
      courseId: 'prereq',
      chapterId: 'prereq-ch1-arithmetic',
      order: 7,
      title: tex`Nhân phân phối mở ngoặc & Đặt nhân tử chung`,
      shortTitle: tex`Nhân phân phối & Đặt nhân tử chung`,
      level: 'co-ban',
      gradeOrigin: tex`Toán Lớp 6 & Lớp 8 — Phân tích đa thức thành nhân tử`,
      formulaLatex: tex`a(b + c) = ab + ac, \qquad (a + b)(c + d) = ac + ad + bc + bd, \qquad A \cdot B + A \cdot C = A(B + C)`,
      conditionsLatex: tex`\forall a, b, c, d, A, B, C \in \R`,
      plainLanguage: tex`Hai chiều đi-về quan trọng nhất của đại số: **Chiều xuôi (Nhân phân phối)** là đem thừa số ngoài cửa "bắt tay" nhân lần lượt với **từng người một** ở trong ngoặc để phá ngoặc thành tổng. **Chiều ngược (Đặt nhân tử chung)** là nhìn thấy các cụm cộng trừ đều có chung một "gương mặt quen" $A$, ta rút $A$ ra đứng ngoài ngoặc để biến tổng thành **TÍCH** (chìa khóa vàng để rút gọn phân thức và giải phương trình $U \cdot V = 0$).`,
      miniExampleLatex: tex`2x^2 - 6x = 2x \cdot x - 2x \cdot 3 = 2x(x - 3)`,
      miniExampleNote: tex`Cả $2x^2$ và $6x$ đều chia hết cho $2$ và có chung biến $x$, nên đặt $2x$ làm nhân tử chung.`,
      variants: [
        {
          title: tex`Bẫy kinh điển khi rút hết toàn bộ một hạng tử ra ngoài (còn lại số $1$!)`,
          latex: tex`A \cdot B \pm A = A \cdot B \pm A \cdot 1 = A(B \pm 1)`,
          note: tex`Khi đặt $A$ ra ngoài khỏi chính hạng tử $\pm A$, chỗ đó **còn lại $\pm 1$**, tuyệt đối không biến mất thành $0$!`
        },
        {
          title: tex`Đổi dấu ngoặc để làm xuất hiện nhân tử chung $(a - b) = -(b - a)$`,
          latex: tex`X(a - b) + Y(b - a) = X(a - b) - Y(a - b) = (a - b)(X - Y)`,
          note: tex`Thấy $(a - b)$ và $(b - a)$ ngược nhau thì rút dấu trừ ra khỏi $(b - a) = -(a - b)$ là giống hệt nhau ngay!`
        },
        {
          title: tex`Phương trình tích $U(x) \cdot V(x) = 0$`,
          latex: tex`U(x) \cdot V(x) = 0 \iff \left[\begin{array}{l} U(x) = 0 \\ V(x) = 0 \end{array}\right.`,
          note: tex`Tích bằng $0$ khi và chỉ khi ít nhất một thừa số bằng $0$ (chỉ đúng khi vế phải bằng $0$!).`
        }
      ],
      patternRecognition: [
        tex`Cần bung các dấu ngoặc dạng $a(b + c)$ hoặc $(a + b)(c + d)$ để gom đồng dạng, tính đạo hàm hoặc tách từng hạng tử lấy nguyên hàm.`,
        tex`Giải phương trình $f'(x) = 0$ tìm cực trị (rất hay gặp dạng $x^2 e^x + 2x e^x = 0 \iff x(x + 2)e^x = 0$).`,
        tex`Phân tích tử và mẫu thành nhân tử để khử dạng vô định $\frac{0}{0}$ hoặc rút gọn định thức.`
      ],
      patternKeywords: [
        'nhan phan phoi', 'dat nhan tu chung', 'phan tich thanh nhan tu',
        'phuong trinh tich', 'a(b+c)', ' (a+b)(c+d)', 'a-b = -(b-a)'
      ],
      examTips: [
        tex`Khi giải phương trình kiểu $x^2 = 3x$ hoặc $(x - 3)(2x + 5) = (x - 3)$, **TUYỆT ĐỐI CẤM chia hai vế cho $x$ hay $(x - 3)$** vì bạn sẽ đánh rơi ngay nghiệm $x = 0$ hoặc $x = 3$! Hãy luôn chuyển hết sang vế trái cho vế phải bằng $0$, rồi đặt nhân tử chung.`,
        tex`Sau khi đặt nhân tử chung xong, hãy nhẩm **nhân phân phối ngược trở lại** trong 3 giây: nếu khớp 100% dòng trên thì chắc chắn không bị thiếu số $1$ hay sai dấu.`
      ],
      classicMistakes: [
        tex`Rút hết nhân tử chung thì bỏ trống luôn số $1$: viết sai $3x^2 + 3x = 3x(x + 0) = 3x^2$ (đúng phải là $3x(x + 1)$).`,
        tex`Nhân một số âm vào ngoặc mà quên đổi dấu hạng tử thứ hai: viết sai $-2x(x - 4) = -2x^2 - 8x$ (âm nhân âm phải thành dương: $-2x^2 + 8x$).`
      ],
      prerequisiteIds: ['pre-arith-sign-add', 'pre-arith-sign-mul'],
      relatedFormulaIds: ['pre-alg-transpose', 'pre-id-diff-squares'],
      workedExamples: [
        {
          id: 'ex-dist-factor-1',
          difficulty: 'de',
          title: tex`Nhân phân phối hai đa thức và thu gọn hạng tử đồng dạng`,
          problemStatement: tex`Khai triển các tích và rút gọn biểu thức đại số sau:`,
          problemLatex: tex`E = (2x - 3)(x + 4) - 2x(x - 1)`,
          goalSummary: tex`Tách phép nhân hai ngoặc đầu thành hai phép nhân phân phối đơn, chú ý quy tắc nhân dấu âm ở cụm $-3(x + 4)$ và $-2x(x - 1)$, sau đó thu gọn theo từng bậc của $x$.`,
          finalAnswerLatex: tex`E = 7x - 12`,
          steps: [
            {
              stepIndex: 1,
              title: tex`Tách phép nhân hai ngoặc $(2x - 3)(x + 4)$ thành hai cụm phân phối`,
              actionTag: tex`Tách nhân hai ngoặc`,
              latex: tex`E = \hlT{2x(x + 4)} \hlA{- 3(x + 4)} - 2x(x - 1)`,
              transitionLabel: tex`Đề bài xuất phát -> Tách (2x - 3)(x + 4)`,
              explanation: tex`Lấy từng hạng tử của ngoặc thứ nhất là $2x$ và $-3$ nhân lần lượt với toàn bộ ngoặc thứ hai $(x + 4)$.`,
              narrationText: tex`Bước 1: Để nhân hai ngoặc 2 x trừ 3 với x cộng 4, ta lấy từng hạng tử của ngoặc đầu là 2 x và âm 3 nhân lần lượt với cả ngoặc x cộng 4.`,
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'primary',
                  whyUsed: tex`Áp dụng $(a - b)M = aM - bM$ với $M = (x + 4)$.`,
                  mappings: [
                    { symbolLatex: tex`a`, expressionLatex: tex`2x`, note: tex`Hạng tử đầu ngoặc 1` },
                    { symbolLatex: tex`-b`, expressionLatex: tex`-3`, note: tex`Hạng tử hai ngoặc 1 (mang theo dấu trừ)` },
                    { symbolLatex: tex`M`, expressionLatex: tex`x + 4`, note: tex`Cả ngoặc thứ 2` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hai dấu ngoặc đứng sát nhau $(2x - 3)(x + 4)$ không có dấu gì ở giữa tức là phép nhân.`,
                whyThisStep: tex`Tách ra bước trung gian này giúp người mất gốc không bao giờ nhân sót cặp chéo nào trong 4 cặp $ac, ad, bc, bd$.`,
                pitfallToAvoid: tex`Nhớ mang theo dấu trừ của số $3$ thành $-3(x + 4)$.`
              }
            },
            {
              stepIndex: 2,
              title: tex`Nhân phân phối cụm thứ nhất $2x(x + 4)$`,
              actionTag: tex`Nhân cụm 1`,
              latex: tex`E = \hlR{2x^2 + 8x} - 3(x + 4) - 2x(x - 1)`,
              transitionLabel: tex`2x . x + 2x . 4 = 2x^2 + 8x`,
              explanation: tex`Đem $2x$ nhân vào từng số hạng trong $(x + 4)$: $2x \cdot x = 2x^2$ và $2x \cdot 4 = +8x$.`,
              narrationText: tex`Bước 2: Nhân phân phối cụm đầu tiên: 2 x nhân x bằng 2 x bình phương, cộng với 2 x nhân 4 bằng 8 x.`,
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'primary',
                  whyUsed: tex`Áp dụng $a(b + c) = ab + ac$.`,
                  mappings: [
                    { symbolLatex: tex`ab`, expressionLatex: tex`2x \cdot x = 2x^2`, note: tex`Tích đầu` },
                    { symbolLatex: tex`ac`, expressionLatex: tex`2x \cdot 4 = 8x`, note: tex`Tích hai` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$2x$ nhân với $(x + 4)$ toàn dấu dương.`,
                whyThisStep: tex`Mở ngoặc đầu tiên ra thành các đơn thức độc lập.`,
                pitfallToAvoid: tex`$x \cdot x = x^2$, đừng viết nhầm thành $2x$!`
              }
            },
            {
              stepIndex: 3,
              title: tex`Nhân phân phối cụm thứ hai $-3(x + 4)$`,
              actionTag: tex`Nhân cụm 2 (số âm)`,
              latex: tex`E = 2x^2 + 8x \hlR{- 3x - 12} - \hlT{2x(x - 1)}`,
              transitionLabel: tex`-3 . x + (-3) . 4 = -3x - 12`,
              explanation: tex`Đem cả **$-3$** nhân vào trong $(x + 4)$: $(-3) \cdot x = -3x$ và $(-3) \cdot (+4) = -12$.`,
              narrationText: tex`Bước 3: Nhân phân phối cụm thứ hai với hệ số âm 3: âm 3 nhân x bằng trừ 3 x, và âm 3 nhân dương 4 bằng trừ 12.`,
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'primary',
                  whyUsed: tex`Nhân số âm vào tổng: $-k(b + c) = -kb - kc$.`,
                  mappings: [
                    { symbolLatex: tex`-kb`, expressionLatex: tex`-3x`, note: tex`Trái dấu ra âm` },
                    { symbolLatex: tex`-kc`, expressionLatex: tex`-12`, note: tex`Trái dấu ra âm` }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-mul',
                  role: 'prerequisite',
                  whyUsed: tex`Áp dụng $(-)\cdot(+) = (-)$.`,
                  mappings: [
                    { symbolLatex: tex`(-3)(+4)`, expressionLatex: tex`-12`, note: tex`Đổi dấu hạng tử thứ hai` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Thừa số bên ngoài ngoặc mang dấu âm $(-3)$.`,
                whyThisStep: tex`Gộp cả dấu trừ vào thừa số $-3$ rồi nhân một mạch sẽ khỏi cần bước phá ngoặc nữa.`,
                pitfallToAvoid: tex`Đừng quên nhân $-3$ cho $+4$ (nhiều bạn viết $-3x + 4$ hoặc $-3x + 12$ là sai).`
              }
            },
            {
              stepIndex: 4,
              title: tex`Nhân phân phối cụm cuối $-2x(x - 1)$ (chú ý âm nhân âm!)`,
              actionTag: tex`Nhân cụm 3 (âm x âm)`,
              latex: tex`E = 2x^2 + 8x - 3x - 12 \hlR{- 2x^2 + 2x}`,
              transitionLabel: tex`(-2x).x = -2x^2 và (-2x).(-1) = +2x`,
              explanation: tex`Đem **$-2x$** nhân vào $(x - 1)$: $(-2x) \cdot x = -2x^2$, và đặc biệt $(-2x) \cdot (-1) = +2x$ (hai dấu âm nhân nhau thành dấu cộng!).`,
              narrationText: tex`Bước 4: Nhân phân phối cụm cuối cùng với âm 2 x: âm 2 x nhân x bằng trừ 2 x bình phương, và âm 2 x nhân âm 1 thành cộng 2 x.`,
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'primary',
                  whyUsed: tex`Nhân phân phối $-2x(x - 1) = (-2x)x + (-2x)(-1)$.`,
                  mappings: [
                    { symbolLatex: tex`(-2x) \cdot x`, expressionLatex: tex`-2x^2`, note: tex`Hạng tử bậc hai` },
                    { symbolLatex: tex`(-2x) \cdot (-1)`, expressionLatex: tex`+2x`, note: tex`Âm nhân âm ra dương` }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-mul',
                  role: 'prerequisite',
                  whyUsed: tex`Áp dụng $(-)\cdot(-) = (+)$.`,
                  mappings: [
                    { symbolLatex: tex`(-2x)(-1)`, expressionLatex: tex`+2x`, note: tex`Chỗ dễ sai dấu nhất bài` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Bên ngoài ngoặc có dấu trừ $(-2x)$ và bên trong ngoặc cũng có dấu trừ $(-1)$.`,
                whyThisStep: tex`Giải phóng nốt dấu ngoặc cuối cùng.`,
                pitfallToAvoid: tex`Viết nhầm $+2x$ thành $-2x$ là lỗi sai kinh điển nhất ở bước này!`
              }
            },
            {
              stepIndex: 5,
              title: tex`Gom nhóm các hạng tử đồng dạng theo từng bậc của $x$`,
              actionTag: tex`Nhóm đồng dạng`,
              latex: tex`E = \hlC{(2x^2 - 2x^2)} + \hlT{(8x - 3x + 2x)} - 12`,
              transitionLabel: tex`Nhóm bậc 2, bậc 1, bậc 0`,
              explanation: tex`Nhóm bậc hai: $2x^2 - 2x^2$ (hai số đối nhau triệt tiêu bằng $0$). Nhóm bậc nhất: $8x - 3x + 2x$. Hằng số tự do: $-12$.`,
              narrationText: tex`Bước 5: Gom nhóm các hạng tử cùng bậc. Nhóm bậc hai gồm 2 x bình phương trừ 2 x bình phương triệt tiêu nhau bằng 0; nhóm bậc nhất gồm 8 x trừ 3 x cộng 2 x.`,
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: tex`Giao hoán các hạng tử mang theo dấu đứng trước chúng.`,
                  mappings: [
                    { symbolLatex: tex`2x^2 - 2x^2`, expressionLatex: tex`0`, note: tex`Triệt tiêu bậc 2` },
                    { symbolLatex: tex`8x - 3x + 2x`, expressionLatex: tex`(8 - 3 + 2)x`, note: tex`Nhóm bậc 1` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Có cả $+2x^2$ và $-2x^2$ đối dấu nhau.`,
                whyThisStep: tex`Bậc hai tự triệt tiêu giúp biểu thức hạ xuống chỉ còn bậc nhất.`,
                pitfallToAvoid: tex`Kiểm tra đủ 6 hạng tử ở dòng trên đã được đưa hết xuống dòng gom nhóm chưa.`
              }
            },
            {
              stepIndex: 6,
              title: tex`Cộng trừ hệ số của $x$ và kết luận`,
              actionTag: tex`Kết luận`,
              latex: tex`E = \hlA{(8 - 3 + 2)}x - 12 = \hlR{7x - 12}`,
              transitionLabel: tex`8 - 3 + 2 = 7`,
              explanation: tex`Đặt $x$ làm nhân tử chung cho nhóm bậc nhất: $(8 - 3 + 2)x = (5 + 2)x = 7x$. Kết quả cuối cùng là $E = 7x - 12$.`,
              narrationText: tex`Bước 6: Tính hệ số của nhóm x: 8 trừ 3 bằng 5, 5 cộng 2 bằng 7, ta được 7 x. Giữ nguyên trừ 12, kết quả cuối cùng là 7 x trừ 12.`,
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'primary',
                  whyUsed: tex`Đặt biến $x$ làm nhân tử chung để cộng trừ các hệ số.`,
                  mappings: [
                    { symbolLatex: tex`(a - b + c)x`, expressionLatex: tex`(8 - 3 + 2)x = 7x`, note: tex`Thu gọn bậc nhất` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Các hạng tử đồng dạng chỉ khác nhau phần hệ số đứng trước $x$.`,
                whyThisStep: tex`Bản chất của việc cộng trừ đơn thức đồng dạng chính là đặt biến làm nhân tử chung.`,
                pitfallToAvoid: tex`$7x$ và $-12$ không đồng dạng nên dừng lại tại $7x - 12$.`
              }
            }
          ]
        },
        {
          id: 'ex-dist-factor-2',
          difficulty: 'trung-binh',
          title: tex`Đặt nhân tử chung giải phương trình tích (né bẫy mất số 1 & mất nghiệm)`,
          problemStatement: tex`Giải phương trình sau bằng phương pháp đặt nhân tử chung:`,
          problemLatex: tex`(x - 3)(2x + 5) - (x - 3) = 0`,
          goalSummary: tex`Tuyệt đối không chia hai vế cho $(x - 3)$; viết rõ $-(x - 3) = -(x - 3) \cdot 1$, đặt nhân tử chung $(x - 3)$ để đưa về phương trình tích $U \cdot V = 0$.`,
          finalAnswerLatex: tex`x = 3 \;\text{ hoặc }\; x = -2`,
          steps: [
            {
              stepIndex: 1,
              title: tex`Làm lộ rõ thừa số $1$ ẩn đằng sau cụm $-(x - 3)$`,
              actionTag: tex`Viết tường minh nhân 1`,
              latex: tex`\hlA{(x - 3)}(2x + 5) - \hlA{(x - 3)} \cdot \hlR{1} = 0`,
              transitionLabel: tex`Đề bài xuất phát -> Viết (x - 3) = (x - 3).1`,
              explanation: tex`Cả hai cụm trước và sau dấu trừ đều chứa nhân tử $(x - 3)$. Để không bị bỏ sót khi rút hết $(x - 3)$ ở cụm thứ hai, ta viết tường minh $-(x - 3)$ thành $-(x - 3) \cdot 1$.`,
              narrationText: tex`Bước 1: Ta thấy cả hai cụm đều có chung ngoặc x trừ 3. Để không bị quên mất số 1 khi rút nhân tử chung, ta viết rõ cụm trừ mở ngoặc x trừ 3 đóng ngoặc ở phía sau thành trừ mở ngoặc x trừ 3 đóng ngoặc nhân với 1.`,
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'primary',
                  whyUsed: tex`Chuẩn bị áp dụng biến thể $A \cdot B - A = A \cdot B - A \cdot 1$.`,
                  mappings: [
                    { symbolLatex: tex`A`, expressionLatex: tex`x - 3`, note: tex`Nhân tử chung là cả một ngoặc` },
                    { symbolLatex: tex`B`, expressionLatex: tex`2x + 5`, note: tex`Phần còn lại ở cụm 1` },
                    { symbolLatex: tex`1`, expressionLatex: tex`1`, note: tex`Phần còn lại ở cụm 2` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Một nhân tử chung xuất hiện đứng lẻ loi một mình ở một hạng tử: $\dots - (x - 3)$.`,
                whyThisStep: tex`Mọi biểu thức $A$ đều bằng $A \cdot 1$; viết số $1$ ra giấy giúp mắt nhìn thấy rõ phần còn lại sau khi rút $A$.`,
                pitfallToAvoid: tex`Cấm chuyển $(x-3)$ sang vế phải rồi gạch bỏ $(x-3)$ hai vế — làm thế sẽ mất ngay nghiệm $x = 3$!`
              }
            },
            {
              stepIndex: 2,
              title: tex`Đặt cả cụm $(x - 3)$ ra ngoài làm nhân tử chung`,
              actionTag: tex`Đặt nhân tử chung`,
              latex: tex`\hlR{(x - 3)} \cdot [\hlT{(2x + 5) - 1}] = 0`,
              transitionLabel: tex`Rút (x - 3) ra ngoài ngoặc vuông`,
              explanation: tex`Đặt $(x - 3)$ ra ngoài: bên trong ngoặc vuông còn lại phần thừa của cụm đầu là $(2x + 5)$ trừ đi phần thừa của cụm sau là $1$.`,
              narrationText: tex`Bước 2: Đặt cả ngoặc x trừ 3 ra ngoài làm nhân tử chung. Bên trong ngoặc vuông còn lại mở ngoặc 2 x cộng 5 đóng ngoặc trừ đi 1, tất cả bằng 0.`,
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'primary',
                  whyUsed: tex`Áp dụng $A \cdot B - A \cdot 1 = A(B - 1)$.`,
                  mappings: [
                    { symbolLatex: tex`A(B - 1)`, expressionLatex: tex`(x - 3)[(2x + 5) - 1]`, note: tex`Biến hiệu thành tích` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dấu trừ giữa hai cụm lớn đã được gom vào bên trong ngoặc vuông.`,
                whyThisStep: tex`Chuyển phương trình từ dạng Hiệu bằng $0$ sang dạng **Tích bằng $0$**.`,
                pitfallToAvoid: tex`Nhẩm kiểm tra ngược: lấy $(x-3)$ nhân vào $2x+5$ và nhân vào $-1$ thấy khớp y hệt dòng 1!`
              }
            },
            {
              stepIndex: 3,
              title: tex`Phá ngoặc tròn và thu gọn biểu thức bên trong ngoặc vuông`,
              actionTag: tex`Thu gọn ngoặc vuông`,
              latex: tex`(x - 3) \cdot (\hlR{2x + 4}) = 0`,
              transitionLabel: tex`2x + 5 - 1 = 2x + 4`,
              explanation: tex`Bên trong ngoặc vuông: bỏ ngoặc tròn $(2x + 5) - 1 = 2x + (5 - 1) = 2x + 4$.`,
              narrationText: tex`Bước 3: Thu gọn biểu thức bên trong ngoặc vuông: 2 x cộng 5 trừ 1 bằng 2 x cộng 4.`,
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: tex`Phá ngoặc dương và trừ hằng số $5 - 1 = 4$.`,
                  mappings: [
                    { symbolLatex: tex`5 - 1`, expressionLatex: tex`4`, note: tex`Hằng số sau thu gọn` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hai số tự do $+5$ và $-1$ trong ngoặc thứ hai.`,
                whyThisStep: tex`Đưa thừa số thứ hai về nhị thức bậc nhất gọn gàng.`,
                pitfallToAvoid: tex`Nếu ở Bước 1 quên số $1$ thì chỗ này sẽ ra $2x + 5$ dẫn tới sai nghiệm thứ hai!`
              }
            },
            {
              stepIndex: 4,
              title: tex`Đặt tiếp nhân tử chung $2$ từ $(2x + 4)$ cho thật gọn`,
              actionTag: tex`Rút hệ số chung`,
              latex: tex`\hlR{2}(x - 3)\hlR{(x + 2)} = 0`,
              transitionLabel: tex`2x + 4 = 2(x + 2)`,
              explanation: tex`Ta thấy $2x + 4$ có cả hai hệ số chia hết cho $2$ nên đặt tiếp $2$ ra ngoài: $2x + 4 = 2(x + 2)$.`,
              narrationText: tex`Bước 4: Nhận thấy 2 x cộng 4 có chung thừa số 2, ta đặt 2 ra đầu tích được 2 nhân mở ngoặc x trừ 3 đóng ngoặc nhân mở ngoặc x cộng 2 đóng ngoặc bằng 0.`,
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'primary',
                  whyUsed: tex`Đặt hệ số $2$ ra khỏi $2x + 4 = 2(x + 2)$.`,
                  mappings: [
                    { symbolLatex: tex`ab + ac`, expressionLatex: tex`2 \cdot x + 2 \cdot 2 = 2(x + 2)`, note: tex`Tối giản nhân tử bậc nhất` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Các hệ số $2$ và $4$ cùng chẵn.`,
                whyThisStep: tex`Rút hằng số $2 \neq 0$ ra ngoài giúp nghiệm nhìn thấy ngay bằng mắt thường.`,
                pitfallToAvoid: tex`Số $2 \neq 0$ không bao giờ sinh ra nghiệm (đừng viết $2 = 0$!).`
              }
            },
            {
              stepIndex: 5,
              title: tex`Tách phương trình tích thành hai trường hợp bằng $0$`,
              actionTag: tex`Tách phương trình tích`,
              latex: tex`\left[\begin{array}{l} \hlT{x - 3 = 0} \\ \hlT{x + 2 = 0} \end{array}\right.`,
              transitionLabel: tex`Vì 2 != 0 nên U.V = 0 <=> U = 0 hoặc V = 0`,
              explanation: tex`Vì hằng số $2 \neq 0$, tích $2(x - 3)(x + 2) = 0$ xảy ra khi và chỉ khi $x - 3 = 0$ **hoặc** $x + 2 = 0$ (ký hiệu ngoặc vuông bên trái đọc là "hoặc").`,
              narrationText: tex`Bước 5: Vì hệ số 2 khác 0 nên tích bằng 0 khi và chỉ khi một trong hai ngoặc bằng 0: hoặc x trừ 3 bằng 0, hoặc x cộng 2 bằng 0.`,
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'primary',
                  whyUsed: tex`Áp dụng quy tắc phương trình tích $U(x) \cdot V(x) = 0 \iff U(x) = 0$ hoặc $V(x) = 0$.`,
                  mappings: [
                    { symbolLatex: tex`U(x)`, expressionLatex: tex`x - 3`, note: tex`Nhánh nghiệm thứ nhất` },
                    { symbolLatex: tex`V(x)`, expressionLatex: tex`x + 2`, note: tex`Nhánh nghiệm thứ hai` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Vế trái là tích các ngoặc bậc nhất, vế phải là số **$0$**.`,
                whyThisStep: tex`Hạ một phương trình bậc hai thành hai phương trình bậc nhất siêu dễ.`,
                pitfallToAvoid: tex`Dùng ngoặc vuông "[" (HOẶC - lấy hợp các nghiệm), không dùng ngoặc nhọn "{" (VÀ - đồng thời bằng 0 là vô nghiệm!).`
              }
            },
            {
              stepIndex: 6,
              title: tex`Chuyển vế đổi dấu tìm từng nghiệm và kết luận`,
              actionTag: tex`Kết luận tập nghiệm`,
              latex: tex`\left[\begin{array}{l} x = \hlR{3} \\ x = \hlR{-2} \end{array}\right. \quad \Longrightarrow \quad S = \{-2;\; 3\}`,
              transitionLabel: tex`Chuyển -3 -> +3 và +2 -> -2`,
              explanation: tex`Ở nhánh trên: $x - 3 = 0 \iff x = 3$. Ở nhánh dưới: $x + 2 = 0 \iff x = -2$. Vậy phương trình có 2 nghiệm phân biệt $S = \{-2; 3\}$.`,
              narrationText: tex`Bước 6: Chuyển vế đổi dấu ở từng nhánh: x trừ 3 bằng 0 cho nghiệm x bằng 3; x cộng 2 bằng 0 cho nghiệm x bằng âm 2. Vậy tập nghiệm của phương trình gồm hai phần tử là âm 2 và 3.`,
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-transpose',
                  role: 'prerequisite',
                  whyUsed: tex`Chuyển vế đổi dấu giải hai phương trình bậc nhất đơn giản.`,
                  mappings: [
                    { symbolLatex: tex`x - 3 = 0`, expressionLatex: tex`x = 3`, note: tex`Nghiệm thứ nhất` },
                    { symbolLatex: tex`x + 2 = 0`, expressionLatex: tex`x = -2`, note: tex`Nghiệm thứ hai` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Nghiệm của $(x - a) = 0$ luôn trái dấu với hằng số đi kèm $x$ trong ngoặc!`,
                whyThisStep: tex`Hoàn thành tìm đầy đủ cả 2 nghiệm mà không bỏ sót nghiệm nào.`,
                pitfallToAvoid: tex`Cẩn thận nhìn $(x + 2) = 0$ lại ghi nhanh $x = 2$ (quên đổi dấu thành $-2$).`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'q-dist-factor-1',
          question: tex`Phân tích biểu thức $P = 5x(x - y) + 2(y - x)$ thành nhân tử, kết quả ĐÚNG là:`,
          options: [
            tex`(x - y)(5x + 2)`,
            tex`(x - y)(5x - 2)`,
            tex`(y - x)(5x - 2)`,
            tex`7x(x - y)`
          ],
          correctIndex: 1,
          explanation: tex`Đổi dấu ngoặc thứ hai: $(y - x) = -(x - y)$. Khi đó $P = 5x(x - y) - 2(x - y) = (x - y)(5x - 2)$.`
        },
        {
          id: 'q-dist-factor-2',
          question: tex`Tập nghiệm thực của phương trình $x^2 e^x - 3x e^x = 0$ (biết $e^x > 0$ với mọi $x \in \R$) là:`,
          options: [
            tex`S = \{3\}`,
            tex`S = \{0\}`,
            tex`S = \{0;\; 3\}`,
            tex`S = \{-3;\; 0\}`
          ],
          correctIndex: 2,
          explanation: tex`Đặt nhân tử chung $x e^x$ ra ngoài: $x e^x (x - 3) = 0$. Vì $e^x > 0, \forall x$ nên phương trình tương đương $x = 0$ hoặc $x - 3 = 0 \iff x = 3$. Vậy $S = \{0; 3\}$.`
        }
      ]
    },

    // =========================================================================
    // 8. pre-alg-abs-value
    // =========================================================================
    {
      id: 'pre-alg-abs-value',
      kind: 'prerequisite',
      courseId: 'prereq',
      chapterId: 'prereq-ch1-arithmetic',
      order: 8,
      title: tex`Giá trị tuyệt đối $|A|$ (Định nghĩa rẽ nhánh, Phương trình & Bất phương trình)`,
      shortTitle: tex`Giá trị tuyệt đối $|A|$`,
      level: 'trung-binh',
      gradeOrigin: tex`Toán Lớp 7, Lớp 8 & Lớp 10 — Giá trị tuyệt đối`,
      formulaLatex: tex`|A| = \begin{cases} A & \text{khi } A \ge 0 \\ -A & \text{khi } A < 0 \end{cases}, \qquad |A| < k \iff -k < A < k, \qquad |A| > k \iff \left[\begin{array}{l} A > k \\ A < -k \end{array}\right.`,
      conditionsLatex: tex`k > 0 \text{ đối với bất phương trình } |A| < k \text{ và } |A| > k`,
      plainLanguage: tex`**Giá trị tuyệt đối $|A|$** hiểu theo hình học là **khoảng cách từ điểm $A$ tới gốc $0$** trên trục số — mà khoảng cách thì **không bao giờ âm** ($|A| \ge 0$). Muốn tháo bỏ hai vạch đứng $|A|$: nếu bên trong $A$ đã dương hoặc bằng $0$ thì giữ nguyên là $A$; nếu bên trong $A$ bị **âm** thì phải **gắn thêm một dấu trừ đằng trước thành $-A$** (âm của số âm mới thành số dương!). Với bất phương trình: $|A| < k$ là đứng **gần gốc hơn $k$** nên bị **kẹp ở giữa $(-k; k)$**; còn $|A| > k$ là đứng **xa gốc hơn $k$** nên **dạt ra hai đầu** ngoài $k$ hoặc dưới $-k$.`,
      miniExampleLatex: tex`|-7| = -(-7) = 7, \qquad |x - 1| < 2 \iff -2 < x - 1 < 2 \iff -1 < x < 3`,
      miniExampleNote: tex`Khoảng cách từ $x$ tới điểm $1$ nhỏ hơn $2$ đơn vị tức là $x$ nằm trong khoảng mở $(-1; 3)$.`,
      variants: [
        {
          title: tex`Phương trình giá trị tuyệt đối cơ bản`,
          latex: tex`|A| = k \;(k \ge 0) \iff \left[\begin{array}{l} A = k \\ A = -k \end{array}\right., \qquad |A| = |B| \iff \left[\begin{array}{l} A = B \\ A = -B \end{array}\right.`,
          note: tex`Nếu $k < 0$ thì phương trình $|A| = k$ vô nghiệm ngay lập tức vì vế trái $|A| \ge 0$.`
        },
        {
          title: tex`Tính chất tích, thương, bình phương và bất đẳng thức tam giác`,
          latex: tex`|A \cdot B| = |A|\cdot|B|, \quad \left|\frac{A}{B}\right| = \frac{|A|}{|B|}, \quad |A|^2 = A^2, \quad |A + B| \le |A| + |B|`,
          note: tex`Nhớ kỹ: trị tuyệt đối tách được qua phép NHÂN và CHIA, nhưng KHÔNG bằng tổng qua phép cộng (chỉ có $|A + B| \le |A| + |B|$ dùng để đánh giá giới hạn kẹp!).`
        }
      ],
      patternRecognition: [
        tex`Tìm bán kính và khoảng hội tụ của chuỗi lũy thừa từ điều kiện D'Alembert/Cauchy $|x - x_0| < R$ (Toán cao cấp 2).`,
        tex`Tính giới hạn một bên tại điểm gãy kiểu $\lim_{x \to a^-} \frac{|x - a|}{x - a}$ hoặc xét tính liên tục, khả vi của hàm chứa $|f(x)|$ (Giải tích 1).`,
        tex`Tính tích phân xác định $\int_a^b |f(x)|\,dx$ (phải tìm nghiệm $f(x) = 0$ để tách cận phá dấu trị tuyệt đối) hoặc khai căn bậc chẵn $\sqrt{A^2} = |A|$.`
      ],
      patternKeywords: [
        'gia tri tuyet doi', 'tri tuyet doi', 'pha tri tuyet doi',
        '|A| < k', '|A| > k', 'bat dang thuc tam giac', '|x - x0| < R'
      ],
      examTips: [
        tex`Mẹo nhớ nhanh bất phương trình trị tuyệt đối không bao giờ nhầm: **Nhỏ hơn $(<)$ thì KẸP GIỮA** ($-k < A < k$, một khoảng liền); **Lớn hơn $(>)$ thì TÁCH HAI ĐẦU** ($A > k$ hoặc $A < -k$, hai nhánh rời).`,
        tex`Khi tính tích phân hoặc giới hạn có $|f(x)|$, bước đầu tiên luôn là **giải $f(x) = 0$ tìm "điểm gãy"** đổi dấu, sau đó xét trên miền đang tính thì $f(x)$ dương hay âm để thay $|f(x)|$ bằng $+f(x)$ hoặc $-f(x)$.`
      ],
      classicMistakes: [
        tex`Thấy dấu trừ trong $|-A|$ tưởng $-A$ luôn âm nên bỏ dấu trừ luôn: ví dụ với $x < 0$, viết sai $|-x| = x$! (Sự thật: khi $x < 0$ thì $-x > 0$ đã là số dương rồi nên $|-x| = -x$, còn $|x| = -x$!).`,
        tex`Viết gộp vô lý cho trường hợp lớn hơn: từ $|A| > 3$ lại viết $3 < A < -3$ (vô nghĩa vì không có số nào vừa lớn hơn $3$ vừa nhỏ hơn $-3$; phải tách thành 2 dòng **hoặc** $A > 3$ **hoặc** $A < -3$).`
      ],
      prerequisiteIds: ['pre-arith-sign-add', 'pre-alg-transpose'],
      relatedFormulaIds: ['pre-rad-nth-rules', 'pre-eq-linear-ineq'],
      workedExamples: [
        {
          id: 'ex-abs-val-1',
          difficulty: 'trung-binh',
          title: tex`Giải bất phương trình $|2x - 5| < 3$ (mẫu chuẩn tìm khoảng hội tụ chuỗi số)`,
          problemStatement: tex`Tìm tất cả các giá trị thực của $x$ thỏa mãn bất phương trình giá trị tuyệt đối:`,
          problemLatex: tex`|2x - 5| < 3`,
          goalSummary: tex`Áp dụng quy tắc "nhỏ hơn thì kẹp giữa" đưa về bất phương trình kép $-3 < 2x - 5 < 3$, sau đó biến đổi đồng thời cả ba vế để cô lập $x$ ở chính giữa.`,
          finalAnswerLatex: tex`x \in (1;\; 4) \quad (\text{hay } 1 < x < 4)`,
          steps: [
            {
              stepIndex: 1,
              title: tex`Kiểm tra điều kiện hằng số $k > 0$ và nhận diện dạng "kẹp giữa"`,
              actionTag: tex`Nhận diện |A| < k`,
              latex: tex`|\hlT{2x - 5}| < \hlA{3} \quad (\text{với } k = 3 > 0)`,
              transitionLabel: tex`Đề bài xuất phát`,
              explanation: tex`Vế phải là hằng số dương $k = 3 > 0$, dấu bất phương trình là dấu nhỏ hơn $(<)$ nên biểu thức $A = 2x - 5$ sẽ bị kẹp giữa $-3$ và $3$.`,
              narrationText: tex`Bước 1: Ta kiểm tra thấy vế phải bằng 3 là số dương và dấu bất phương trình là dấu nhỏ hơn, nên ta áp dụng quy tắc nhỏ hơn thì kẹp ở giữa âm 3 và dương 3.`,
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-abs-value',
                  role: 'primary',
                  whyUsed: tex`Nhận diện dạng chuẩn $|A| < k$ với $k > 0$.`,
                  mappings: [
                    { symbolLatex: tex`A`, expressionLatex: tex`2x - 5`, note: tex`Biểu thức bên trong trị tuyệt đối` },
                    { symbolLatex: tex`k`, expressionLatex: tex`3`, note: tex`Bán kính dương $k > 0$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Trị tuyệt đối nhỏ hơn một số dương $|A| < 3$.`,
                whyThisStep: tex`Kiểm tra $k > 0$ trước (vì nếu đề cho $|2x - 5| < -3$ thì kết luận vô nghiệm ngay lập tức!).`,
                pitfallToAvoid: tex`Đừng chỉ bỏ vạch trị tuyệt đối thành $2x - 5 < 3$ mà quên mất chặn dưới $-3 < 2x - 5$!`
              }
            },
            {
              stepIndex: 2,
              title: tex`Phá dấu giá trị tuyệt đối thành bất phương trình kép`,
              actionTag: tex`Phá trị tuyệt đối`,
              latex: tex`\hlR{-3} < 2x - 5 < \hlR{3}`,
              transitionLabel: tex`|A| < 3 <=> -3 < A < 3`,
              explanation: tex`Tháo bỏ hai vạch đứng, kẹp $2x - 5$ nằm nghiêm ngặt giữa $-3$ (bên trái) và $+3$ (bên phải).`,
              narrationText: tex`Bước 2: Phá dấu giá trị tuyệt đối, ta thu được bất phương trình kép: âm 3 nhỏ hơn 2 x trừ 5 nhỏ hơn 3.`,
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-abs-value',
                  role: 'primary',
                  whyUsed: tex`Áp dụng $|A| < k \iff -k < A < k$.`,
                  mappings: [
                    { symbolLatex: tex`-k`, expressionLatex: tex`-3`, note: tex`Chặn dưới` },
                    { symbolLatex: tex`+k`, expressionLatex: tex`3`, note: tex`Chặn trên` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Khoảng cách tới gốc $0$ bé hơn $3$ thì số đó phải nằm trong đoạn từ $-3$ đến $3$.`,
                whyThisStep: tex`Viết gộp trên một dòng kép giúp ta giải hai bất phương trình cùng một lúc cực nhanh.`,
                pitfallToAvoid: tex`Số âm $-3$ luôn phải viết bên trái, số dương $3$ viết bên phải theo đúng chiều $<$.`
              }
            },
            {
              stepIndex: 3,
              title: tex`Cộng thêm $+5$ đồng thời vào cả BA vế để khử $-5$ ở giữa`,
              actionTag: tex`Cộng 5 vào 3 vế`,
              latex: tex`-3 \hlM{+ 5} < 2x \hlC{- 5 + 5} < 3 \hlM{+ 5}`,
              transitionLabel: tex`Cộng +5 vào trái, giữa và phải`,
              explanation: tex`Để làm mất số $-5$ đang đi kèm $2x$ ở vế giữa, ta cộng $+5$ đồng thời vào cả vế trái, vế giữa và vế phải.`,
              narrationText: tex`Bước 3: Để cô lập 2 x ở chính giữa, ta cộng đồng thời dương 5 vào cả ba vế trái, giữa và phải.`,
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-transpose',
                  role: 'prerequisite',
                  whyUsed: tex`Tương đương chuyển $-5$ từ giữa sang cả hai đầu đều đổi dấu thành $+5$.`,
                  mappings: [
                    { symbolLatex: tex`-5 \text{ (giữa)}`, expressionLatex: tex`+5 \text{ (ở cả hai biên)}`, note: tex`Giữ cân bằng cả 3 vế` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Ở giữa đang có $2x - 5$ vướng hằng số $-5$.`,
                whyThisStep: tex`Cộng một số bất kỳ vào các vế không bao giờ làm đổi chiều bất đẳng thức.`,
                pitfallToAvoid: tex`Hay quên nhất: chỉ cộng $+5$ vào vế phải ($3 + 5$) mà quên cộng $+5$ vào vế trái ($-3 + 5$)!`
              }
            },
            {
              stepIndex: 4,
              title: tex`Thu gọn các phép cộng ở cả ba vế`,
              actionTag: tex`Thu gọn 3 vế`,
              latex: tex`\hlR{2} < \hlR{2x} < \hlR{8}`,
              transitionLabel: tex`-3 + 5 = 2 và 3 + 5 = 8`,
              explanation: tex`Ở vế trái: $-3 + 5 = 5 - 3 = 2$. Ở vế giữa: $-5 + 5 = 0$, chỉ còn $2x$. Ở vế phải: $3 + 5 = 8$.`,
              narrationText: tex`Bước 4: Thu gọn từng vế: vế trái âm 3 cộng 5 bằng 2, vế giữa còn lại 2 x, vế phải 3 cộng 5 bằng 8.`,
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: tex`Tính $-3 + 5 = 2$ và $3 + 5 = 8$.`,
                  mappings: [
                    { symbolLatex: tex`-3 + 5`, expressionLatex: tex`2`, note: tex`Biên trái mới` },
                    { symbolLatex: tex`3 + 5`, expressionLatex: tex`8`, note: tex`Biên phải mới` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Vế giữa đã gọn chỉ còn tích $2x$.`,
                whyThisStep: tex`Chỉ còn đúng một bước chia hệ số $2$ nữa là tìm được $x$.`,
                pitfallToAvoid: tex`Tính cẩn thận $-3 + 5 = +2$ (không phải $-8$ hay $-2$).`
              }
            },
            {
              stepIndex: 5,
              title: tex`Chia đồng thời cả ba vế cho hệ số dương $2$ (giữ nguyên chiều $<$)`,
              actionTag: tex`Chia 3 vế cho 2 > 0`,
              latex: tex`\frac{2}{\hlA{2}} < \frac{2x}{\hlA{2}} < \frac{8}{\hlA{2}}`,
              transitionLabel: tex`Chia cho 2 > 0 (không đổi chiều)`,
              explanation: tex`Hệ số đứng trước $x$ là $2 > 0$ (số dương), nên khi chia cả ba vế cho $2$, chiều của các dấu bất đẳng thức $<$ được **giữ nguyên**.`,
              narrationText: tex`Bước 5: Chia đồng thời cả ba vế cho hệ số dương 2. Vì 2 là số dương nên chiều của dấu nhỏ hơn được giữ nguyên.`,
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-eq-linear-ineq',
                  role: 'related',
                  whyUsed: tex`Chia bất đẳng thức cho số dương giữ nguyên chiều (nếu chia số âm phải đảo chiều!).`,
                  mappings: [
                    { symbolLatex: tex`a > 0`, expressionLatex: tex`2 > 0`, note: tex`Hệ số chia dương` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dấu của số đem chia là dương $(+2)$ hay âm.`,
                whyThisStep: tex`Làm mất hệ số $2$ trước $x$ để lộ ra $1x = x$ ở giữa.`,
                pitfallToAvoid: tex`Nếu đề bài là $|-2x + 5| < 3$ mà chia cho $-2 < 0$ thì bắt buộc phải đảo chiều $<$ thành $>$!`
              }
            },
            {
              stepIndex: 6,
              title: tex`Rút gọn phân số và viết tập nghiệm dạng khoảng`,
              actionTag: tex`Kết luận khoảng nghiệm`,
              latex: tex`\hlR{1 < x < 4} \quad \Longleftrightarrow \quad x \in \hlR{(1;\; 4)}`,
              transitionLabel: tex`2/2 = 1 và 8/2 = 4`,
              explanation: tex`Rút gọn $\frac{2}{2} = 1$, $\frac{2x}{2} = x$ và $\frac{8}{2} = 4$. Vậy nghiệm của bất phương trình là $1 < x < 4$, viết dưới dạng khoảng mở là $x \in (1; 4)$.`,
              narrationText: tex`Bước 6: Rút gọn các phân số ta được 1 nhỏ hơn x nhỏ hơn 4. Vậy tập nghiệm của bất phương trình là khoảng mở từ 1 đến 4.`,
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: tex`Rút gọn các phân số $\frac{2}{2} = 1$ và $\frac{8}{2} = 4$.`,
                  mappings: [
                    { symbolLatex: tex`(a;\; b)`, expressionLatex: tex`(1;\; 4)`, note: tex`Dấu $<$ nghiêm ngặt dùng ngoặc tròn` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dấu bất phương trình là $<$ (không có dấu bằng) nên dùng ngoặc tròn $(1; 4)$.`,
                whyThisStep: tex`Trong Toán cao cấp 2 (miền hội tụ chuỗi), đáp án luôn yêu cầu viết dưới dạng khoảng $(a; b)$.`,
                pitfallToAvoid: tex`Nếu đề cho $\le$ thì mới dùng ngoặc vuông $[1; 4]$; đề cho $<$ phải dùng ngoặc tròn $(1; 4)$.`
              }
            }
          ]
        },
        {
          id: 'ex-abs-val-2',
          difficulty: 'trung-binh',
          title: tex`Phá dấu trị tuyệt đối trên miền cho trước để rút gọn biểu thức`,
          problemStatement: tex`Trên miền $x < 3$, hãy bỏ dấu giá trị tuyệt đối và rút gọn biểu thức:`,
          problemLatex: tex`H(x) = |2x - 6| + x - 1 \quad (\text{với } x < 3)`,
          goalSummary: tex`Dùng điều kiện miền $x < 3$ để xét dấu biểu thức $2x - 6$ bên trong trị tuyệt đối, áp dụng $|A| = -A$ khi $A < 0$ (có ngoặc!) rồi thu gọn.`,
          finalAnswerLatex: tex`H(x) = 5 - x`,
          steps: [
            {
              stepIndex: 1,
              title: tex`Xác định biểu thức bên trong dấu giá trị tuyệt đối cần xét dấu`,
              actionTag: tex`Xác định lõi A`,
              latex: tex`H(x) = |\hlT{2x - 6}| + x - 1 \quad (\text{xét trên miền } \hlA{x < 3})`,
              transitionLabel: tex`Đề bài xuất phát`,
              explanation: tex`Muốn bỏ được hai vạch đứng của $|2x - 6|$, ta bắt buộc phải biết trên miền $x < 3$ thì biểu thức lõi $A = 2x - 6$ mang giá trị dương hay âm.`,
              narrationText: tex`Bước 1: Để bỏ dấu giá trị tuyệt đối của 2 x trừ 6, ta cần kiểm tra xem khi x nhỏ hơn 3 thì biểu thức 2 x trừ 6 mang dấu dương hay dấu âm.`,
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-abs-value',
                  role: 'primary',
                  whyUsed: tex`Định nghĩa rẽ nhánh của $|A|$ phụ thuộc hoàn toàn vào dấu của $A$.`,
                  mappings: [
                    { symbolLatex: tex`A`, expressionLatex: tex`2x - 6`, note: tex`Biểu thức cần xét dấu` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Biểu thức chứa $|A(x)|$ kèm theo điều kiện miền của $x$ (hoặc $x \to 3^-$ trong bài giới hạn).`,
                whyThisStep: tex`Không bao giờ được bỏ bừa dấu $| \cdot |$ khi chưa chứng minh dấu bên trong!`,
                pitfallToAvoid: tex`Các hạng tử $+ x - 1$ nằm ngoài trị tuyệt đối thì không bị đổi dấu theo $|2x - 6|$.`
              }
            },
            {
              stepIndex: 2,
              title: tex`Từ giả thiết $x < 3$, nhân hai vế với $2$ rồi chuyển vế để tạo ra $2x - 6$`,
              actionTag: tex`Chứng minh dấu của A`,
              latex: tex`x < 3 \implies \hlT{2x < 6} \implies \hlR{2x - 6 < 0}`,
              transitionLabel: tex`Nhân 2 > 0 rồi chuyển 6 sang trái`,
              explanation: tex`Từ $x < 3$, nhân cả hai vế với $2 > 0$ ta được $2x < 6$. Chuyển $+6$ sang vế trái đổi dấu thành $-6$, suy ra $2x - 6 < 0$ (tức biểu thức bên trong mang dấu **ÂM**! Mẹo kiểm tra nhanh: lấy thử một số $x = 0 < 3$ thay vào thấy $2(0) - 6 = -6 < 0$).`,
              narrationText: tex`Bước 2: Từ giả thiết x nhỏ hơn 3, nhân hai vế với 2 được 2 x nhỏ hơn 6, chuyển 6 sang vế trái ta được 2 x trừ 6 nhỏ hơn 0. Vậy biểu thức bên trong trị tuyệt đối luôn mang dấu âm.`,
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-transpose',
                  role: 'prerequisite',
                  whyUsed: tex`Chuyển $+6$ sang vế trái đổi dấu thành $-6$: $2x < 6 \iff 2x - 6 < 0$.`,
                  mappings: [
                    { symbolLatex: tex`2x < 6`, expressionLatex: tex`2x - 6 < 0`, note: tex`Khẳng định $A < 0$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Điểm nghiệm của $2x - 6 = 0$ chính là $x = 3$ trùng khít với mốc của đề bài!`,
                whyThisStep: tex`Chứng minh chặt chẽ $2x - 6 < 0$ để chọn đúng nhánh $|A| = -A$.`,
                pitfallToAvoid: tex`Khi phòng thi cần nhẩm nhanh dấu, cứ chọn đại một số thuộc miền $x < 3$ (như $x = 0$) thế vào $2x - 6$ thấy ra $-6 < 0$ là biết ngay âm!`
              }
            },
            {
              stepIndex: 3,
              title: tex`Áp dụng $|A| = -A$ khi $A < 0$ (bắt buộc bọc ngoặc!)`,
              actionTag: tex`Thay |A| = -A`,
              latex: tex`|2x - 6| = \hlR{-(2x - 6)}`,
              transitionLabel: tex`Vì 2x - 6 < 0 nên thêm dấu trừ đằng trước`,
              explanation: tex`Theo định nghĩa, vì $2x - 6 < 0$ nên khi bỏ trị tuyệt đối ta phải đặt dấu trừ đằng trước **toàn bộ cụm** $(2x - 6)$.`,
              narrationText: tex`Bước 3: Vì 2 x trừ 6 nhỏ hơn 0, nên theo định nghĩa giá trị tuyệt đối của nó bằng trừ mở ngoặc 2 x trừ 6 đóng ngoặc.`,
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-abs-value',
                  role: 'primary',
                  whyUsed: tex`Áp dụng nhánh dưới của định nghĩa: $|A| = -A$ khi $A < 0$.`,
                  mappings: [
                    { symbolLatex: tex`A`, expressionLatex: tex`2x - 6`, note: tex`Biểu thức âm` },
                    { symbolLatex: tex`-A`, expressionLatex: tex`-(2x - 6)`, note: tex`Số đối luôn dương` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Lõi bên trong trị tuyệt đối mang dấu âm.`,
                whyThisStep: tex`Bản thân $(2x - 6)$ đang âm, gắn thêm dấu $-$ ở ngoài mới biến nó thành số dương!`,
                pitfallToAvoid: tex`Tuyệt đối không quên ngoặc viết thành $-2x - 6$ (sai dấu số $6$).`
              }
            },
            {
              stepIndex: 4,
              title: tex`Thế cụm vừa phá trị tuyệt đối vào biểu thức $H(x)$`,
              actionTag: tex`Thế vào biểu thức`,
              latex: tex`H(x) = \hlT{-(2x - 6)} + x - 1`,
              transitionLabel: tex`Thay |2x - 6| = -(2x - 6)`,
              explanation: tex`Thay $|2x - 6|$ bằng $-(2x - 6)$, giữ nguyên phần đuôi $+ x - 1$.`,
              narrationText: tex`Bước 4: Thay kết quả vừa tìm được vào biểu thức H x, ta có trừ mở ngoặc 2 x trừ 6 đóng ngoặc cộng x trừ 1.`,
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-abs-value',
                  role: 'primary',
                  whyUsed: tex`Chuyển biểu thức chứa trị tuyệt đối về đa thức đại số thông thường.`,
                  mappings: [
                    { symbolLatex: tex`|2x - 6|`, expressionLatex: tex`-(2x - 6)`, note: tex`Đúng với mọi $x < 3$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Biểu thức đã sạch bóng ký hiệu $| \cdot |$.`,
                whyThisStep: tex`Đưa bài toán về bài phá ngoặc cơ bản của Công thức 1.`,
                pitfallToAvoid: tex`Giữ nguyên dấu của $+ x - 1$ phía sau.`
              }
            },
            {
              stepIndex: 5,
              title: tex`Phá ngoặc trước dấu trừ đổi dấu từng hạng tử`,
              actionTag: tex`Phá ngoặc đổi dấu`,
              latex: tex`H(x) = \hlR{-2x + 6} + x - 1`,
              transitionLabel: tex`-(2x - 6) = -2x + 6`,
              explanation: tex`Phá ngoặc sau dấu trừ: $+2x$ đổi thành $-2x$, và $-6$ đổi thành $+6$.`,
              narrationText: tex`Bước 5: Phá ngoặc sau dấu trừ: dương 2 x đổi thành trừ 2 x, và trừ 6 đổi thành cộng 6.`,
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: tex`Áp dụng $-(A - B) = -A + B$.`,
                  mappings: [
                    { symbolLatex: tex`-(2x - 6)`, expressionLatex: tex`-2x + 6`, note: tex`Đổi dấu cả hai hạng tử` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cụm $-(2x - 6)$.`,
                whyThisStep: tex`Tách rời $-2x$ và $+6$ để gom với $+x$ và $-1$.`,
                pitfallToAvoid: tex`Kiểm tra lại với $x = 0$: $-2(0) + 6 = +6 = |2(0) - 6|$, hoàn toàn chính xác!`
              }
            },
            {
              stepIndex: 6,
              title: tex`Gom các hạng tử đồng dạng và kết luận`,
              actionTag: tex`Thu gọn & Kết luận`,
              latex: tex`H(x) = \hlT{(-2x + x)} + \hlA{(6 - 1)} = -x + 5 = \hlR{5 - x}`,
              transitionLabel: tex`-2x + x = -x và 6 - 1 = 5`,
              explanation: tex`Gom nhóm biến $x$: $-2x + 1x = -x$. Gom hằng số: $6 - 1 = 5$. Viết gọn đẹp thành $H(x) = 5 - x$ (trên miền $x < 3$).`,
              narrationText: tex`Bước 6: Gom các hạng tử đồng dạng: âm 2 x cộng 1 x bằng âm x; 6 trừ 1 bằng 5. Vậy trên miền x nhỏ hơn 3, biểu thức rút gọn thành 5 trừ x.`,
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: tex`Cộng hai số trái dấu $-2 + 1 = -1$ và $6 - 1 = 5$.`,
                  mappings: [
                    { symbolLatex: tex`-a + b`, expressionLatex: tex`5 - x`, note: tex`Viết số dương lên trước cho đẹp` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$-x + 5$ viết lại thành $5 - x$ gọn hơn vì không bị dấu trừ đứng đầu dòng.`,
                whyThisStep: tex`Biểu thức bậc nhất $5 - x$ đã tối giản, sẵn sàng để lấy đạo hàm, giới hạn hoặc tích phân!`,
                pitfallToAvoid: tex`$-2x + x = (-2 + 1)x = -x$, đừng tính nhầm thành $-3x$.`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'q-abs-val-1',
          question: tex`Tập nghiệm của bất phương trình $|x + 2| > 5$ là:`,
          options: [
            tex`(-7;\; 3)`,
            tex`(-3;\; 7)`,
            tex`(-\infty;\; -7) \cup (3;\; +\infty)`,
            tex`(3;\; +\infty)`
          ],
          correctIndex: 2,
          explanation: tex`Áp dụng quy tắc "lớn hơn thì tách hai đầu": $|x + 2| > 5 \iff x + 2 > 5$ hoặc $x + 2 < -5 \iff x > 3$ hoặc $x < -7$. Tập nghiệm là $(-\infty; -7) \cup (3; +\infty)$.`
        },
        {
          id: 'q-abs-val-2',
          question: tex`Khi $x$ tiến về $2$ từ bên trái ($x < 2$), tỉ số $\dfrac{|x - 2|}{x - 2}$ rút gọn bằng bao nhiêu?`,
          options: [
            tex`1`,
            tex`-1`,
            tex`0`,
            tex`x - 2`
          ],
          correctIndex: 1,
          explanation: tex`Khi $x < 2$ thì $x - 2 < 0$ (âm), do đó $|x - 2| = -(x - 2)$. Thay vào tỉ số ta được $\frac{-(x - 2)}{x - 2} = -1$. Đây chính là lý do $\lim_{x \to 2^-} \frac{|x-2|}{x-2} = -1$ trong Giải tích 1!`
        }
      ]
    }
  ];

  if (typeof window !== 'undefined' && window.MathRegistry) {
    window.MathRegistry.registerFormulas(FORMULAS);
  }
})();
