(function () {
  'use strict';
  const tex = String.raw;

  const FORMULAS = [
    // =========================================================================
    // 1. BẢNG NGUYÊN HÀM MỞ RỘNG & KỸ THUẬT ĐƯA BIỂU THỨC VÀO VI PHÂN
    // =========================================================================
    {
      id: 'calc1-ch5-differential-table',
      kind: 'main',
      courseId: 'calc1',
      chapterId: 'calc1-ch5-indefinite-integrals',
      order: 1,
      universityTopic: 'Giải tích 1 — Tích phân bất định & Biến đổi vi phân',
      title: 'Bảng nguyên hàm mở rộng & Kỹ thuật đưa biểu thức vào vi phân',
      shortTitle: 'Đưa vào vi phân & Bảng mở rộng',
      level: 'co-ban',
      formulaLatex: tex`\int f(u(x))\cdot u'(x)\,dx = \int f(u)\,d(u(x)) = F(u(x)) + C`,
      conditionsLatex: tex`u(x) \text{ khả vi liên tục}, \quad F'(u) = f(u)`,
      plainLanguage: tex`Nếu bên cạnh hàm hợp $f(u(x))$ xuất hiện sẵn đạo hàm $u'(x)$ (hoặc chỉ sai khác một hằng số nhân), ta gói gọn cụm $u'(x)\,dx$ thành vi phân $d(u(x))$ để biến cả cụm phức tạp thành một "biến lớn" $u$ duy nhất mà không cần viết dòng đặt ẩn phụ dài dòng.`,
      miniExampleLatex: tex`\int \cos(3x + 1)\,dx = \frac{1}{3}\int \cos(3x + 1)\,d(3x + 1) = \frac{1}{3}\sin(3x + 1) + C`,
      miniExampleNote: tex`Vì $(3x+1)' = 3$, ta nhân và chia cho $3$ để ghép $3\,dx = d(3x+1)$.`,
      variants: [
        {
          title: 'Trường hợp bậc nhất u = ax + b (Chia hệ số góc a)',
          latex: tex`\int f(ax + b)\,dx = \frac{1}{a}F(ax + b) + C \quad (a \neq 0)`,
          note: tex`Mọi công thức nguyên hàm cơ bản khi thay $x$ bởi $ax+b$ chỉ cần nhân thêm $\frac{1}{a}$ ở phía trước.`
        },
        {
          title: 'Dạng tử số là đạo hàm của mẫu số',
          latex: tex`\int \frac{u'(x)}{u(x)}\,dx = \int \frac{d(u(x))}{u(x)} = \ln|u(x)| + C \quad (u(x) \neq 0)`,
          note: tex`Công thức xuất hiện dày đặc nhất trong mọi đề thi Giải tích: thấy mẫu số, hãy nhẩm ngay đạo hàm của mẫu xem có giống tử số không.`
        },
        {
          title: 'Nguyên hàm mở rộng chứa căn bậc hai tổng / hiệu bình phương',
          latex: tex`\int \frac{du}{\sqrt{u^2 \pm a^2}} = \ln\left|u + \sqrt{u^2 \pm a^2}\right| + C \quad (a > 0)`,
          note: tex`Còn được gọi là logarit dài; giúp giải nhanh tích phân căn thức mà không phải lượng giác hóa dài dòng.`
        },
        {
          title: 'Nguyên hàm mở rộng hiệu hai bình phương dưới mẫu',
          latex: tex`\int \frac{du}{u^2 - a^2} = \frac{1}{2a}\ln\left|\frac{u - a}{u + a}\right| + C, \qquad \int \frac{du}{a^2 - u^2} = \frac{1}{2a}\ln\left|\frac{a + u}{a - u}\right| + C \quad (a \neq 0)`,
          note: tex`Chú ý thứ tự dấu trong trị tuyệt đối: mẫu bắt đầu bằng $u^2 - a^2$ thì tử logarit là $u - a$; mẫu là $a^2 - u^2$ thì tử logarit là $a + u$.`
        }
      ],
      patternRecognition: [
        tex`Trong biểu thức dưới dấu tích phân có một cụm $u(x)$ nằm trong căn, dưới mẫu, trong mũ hoặc trong hàm lượng giác, đồng thời bên ngoài có nhân với biểu thức cùng bậc với $u'(x)$.`,
        tex`Phân thức mà bậc của tử thấp hơn bậc của mẫu đúng $1$ đơn vị (ví dụ $\frac{x}{x^2+5}$, $\frac{x^2}{x^3-1}$) hoặc tử có $\cos x$ còn mẫu chứa $\sin x$.`,
        tex`Biểu thức có dạng $\frac{1}{\sqrt{u^2 \pm a^2}}$ hoặc $\frac{1}{u^2 - a^2}$ sau khi gom hằng số.`
      ],
      patternKeywords: [
        'dua vao vi phan',
        'bang nguyen ham mo rong',
        'u phay chia u',
        'ln tri tuyet doi',
        'logarit dai',
        'd(u(x))'
      ],
      examTips: [
        tex`Chỉ được tự nhân – chia thêm **hằng số** để tạo vi phân (như thiếu $2$ thì nhân $\frac{1}{2}\cdot 2$); TUYỆT ĐỐI không được nhân chia thêm biến $x$ rồi đưa $\frac{1}{x}$ ra ngoài dấu tích phân!`,
        tex`Khi kết quả chứa $\ln|A(x)|$ mà biểu thức $A(x)$ luôn dương (ví dụ $x^2 + 5 > 0$ hoặc $e^x + \sqrt{e^{2x}+9} > 0$), hãy đổi dấu $| \cdot |$ thành ngoặc tròn $( \cdot )$ để bài làm đạt điểm tối đa về sự chặt chẽ.`,
        tex`Luôn kiểm tra ngược kết quả trong 5 giây bằng cách lấy đạo hàm hàm vừa tìm được xem có trả về đúng hàm dưới dấu tích phân ban đầu hay không.`
      ],
      classicMistakes: [
        tex`Quên chia cho hệ số $a$ khi lấy nguyên hàm hàm bậc nhất: viết sai $\int e^{3x}\,dx = e^{3x} + C$ thay vì $\frac{1}{3}e^{3x} + C$.`,
        tex`Nhầm lẫn công thức $\int \frac{du}{u^2 + a^2} = \frac{1}{a}\arctan\frac{u}{a} + C$ (dấu cộng ở mẫu ra $\arctan$) với $\int \frac{du}{u^2 - a^2} = \frac{1}{2a}\ln\left|\frac{u-a}{u+a}\right| + C$ (dấu trừ ở mẫu ra $\ln$ có hệ số $\frac{1}{2a}$!).`,
        tex`Bỏ quên dấu giá trị tuyệt đối trong $\ln|u(x)| + C$ khi $u(x)$ vẫn có thể nhận giá trị âm.`
      ],
      prerequisiteIds: [
        'pre-int-basic-table',
        'pre-deriv-chain-basic',
        'pre-deriv-power-rad',
        'pre-deriv-exp-log',
        'pre-pow-basic-rules'
      ],
      relatedFormulaIds: [
        'calc1-ch5-sub-type1',
        'calc1-ch5-rational-fractions'
      ],
      workedExamples: [
        {
          id: 'calc1-ch5-ex1-diff-ln',
          difficulty: 'de',
          title: 'Đưa biểu thức bậc nhất vào vi phân dạng u\'/u',
          problemStatement: tex`Tính tích phân bất định $I = \int \frac{x}{x^2 + 5}\,dx$.`,
          problemLatex: tex`I = \int \frac{x}{x^2 + 5}\,dx`,
          goalSummary: tex`Tạo đạo hàm của mẫu $(x^2+5)' = 2x$ trên tử số để đưa về dạng chuẩn $\int \frac{du}{u} = \ln|u| + C$.`,
          finalAnswerLatex: tex`I = \frac{1}{2}\ln(x^2 + 5) + C`,
          steps: [
            {
              stepIndex: 1,
              title: 'Quan sát mối liên hệ giữa tử số và mẫu số',
              actionTag: 'Nhận diện cấu trúc',
              latex: tex`I = \int \frac{\hlT{x}}{\hlA{x^2 + 5}}\,\hlT{dx}`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Ta thấy mẫu số là đa thức bậc hai $x^2 + 5$, còn tử số là $x$ (thấp hơn đúng $1$ bậc), gợi ý ngay tới dạng $\int \frac{u'(x)}{u(x)}\,dx$.`,
              narrationText: 'Quan sát đề bài, mẫu số là x bình phương cộng 5 có bậc hai, còn tử số là x có bậc nhất, nên ta nghĩ ngay tới kỹ thuật đưa tử số vào vi phân của mẫu.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-differential-table',
                  role: 'primary',
                  whyUsed: 'Định hướng ghép tử số với dx thành vi phân của mẫu số.',
                  mappings: [
                    { symbolLatex: tex`u(x)`, expressionLatex: tex`x^2 + 5`, note: 'Biểu thức dưới mẫu chọn làm biến lớn u' },
                    { symbolLatex: tex`f(u)`, expressionLatex: tex`\frac{1}{u}`, note: 'Hàm nghịch đảo theo u' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Phân thức có bậc tử nhỏ hơn bậc mẫu đúng $1$ đơn vị ($x$ so với $x^2 + 5$).`,
                whyThisStep: tex`Đạo hàm của $x^2$ sinh ra $2x$, chỉ lệch với tử số $x$ một hằng số nhân $2$.`,
                pitfallToAvoid: tex`Đừng vội tách mẫu hay lượng giác hóa $x = \sqrt{5}\tan t$ khi tử số đã có sẵn $x$!`
              }
            },
            {
              stepIndex: 2,
              title: 'Tính vi phân của mẫu số u(x) = x² + 5',
              actionTag: 'Tính vi phân',
              latex: tex`d(\hlA{x^2 + 5}) = (\hlA{x^2 + 5})'\,dx = \hlR{2x\,dx}`,
              transitionLabel: 'Lấy đạo hàm mẫu số',
              explanation: tex`Đạo hàm của $x^2$ là $2x$, đạo hàm của hằng số $5$ bằng $0$. Do đó vi phân của $x^2 + 5$ là $2x\,dx$.`,
              narrationText: 'Ta tính vi phân của x bình phương cộng 5. Đạo hàm của x bình là 2 x, đạo hàm của 5 bằng 0, nên vi phân bằng 2 x nhân d x.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-power-rad',
                  role: 'prerequisite',
                  whyUsed: 'Tính đạo hàm của lũy thừa x² và hằng số 5.',
                  mappings: [
                    { symbolLatex: tex`x^\alpha`, expressionLatex: tex`x^2`, note: 'Số mũ α = 2' },
                    { symbolLatex: tex`\alpha x^{\alpha-1}`, expressionLatex: tex`2x`, note: 'Kết quả đạo hàm' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Ta đang có $x\,dx$ nhưng vi phân chuẩn đòi hỏi $2x\,dx$.`,
                whyThisStep: tex`Biết chính xác phần hằng số còn thiếu (thiếu thừa số $2$) để bù trừ ở bước tiếp theo.`,
                pitfallToAvoid: tex`Không quên đuôi $dx$ khi viết biểu thức vi phân.`
              }
            },
            {
              stepIndex: 3,
              title: 'Nhân và chia cho 2 để bù đủ hệ số vi phân',
              actionTag: 'Thêm bớt hệ số nhân',
              latex: tex`I = \int \frac{\hlM{\frac{1}{2}} \cdot \hlR{2x}}{x^2 + 5}\,dx`,
              transitionLabel: 'Nhân 1/2 · 2 = 1 trên tử',
              explanation: tex`Ta thay $x = \frac{1}{2}\cdot 2x$ để xuất hiện đúng cụm $2x$ mà không làm thay đổi giá trị của biểu thức tích phân.`,
              narrationText: 'Để tạo ra 2 x mà không làm đổi giá trị bài toán, ta nhân thêm 2 và đồng thời nhân với một phần hai ở trên tử số.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-muldiv',
                  role: 'prerequisite',
                  whyUsed: 'Nhân một biểu thức với 1/2 rồi nhân với 2 thì giá trị không đổi.',
                  mappings: [
                    { symbolLatex: tex`\frac{1}{k}\cdot k`, expressionLatex: tex`\frac{1}{2}\cdot 2`, note: 'Hệ số bù trừ k = 2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Thiếu hằng số $k = 2$ trước $x\,dx$.`,
                whyThisStep: tex`Tạo ra cụm $2x\,dx$ khớp 100% với $d(x^2 + 5)$.`,
                pitfallToAvoid: tex`Rất nhiều bạn nhân $2$ ở trong nhưng lại nhân $2$ ở ngoài (thay vì $\frac{1}{2}$), làm kết quả gấp $4$ lần đáp án đúng!`
              }
            },
            {
              stepIndex: 4,
              title: 'Đưa hằng số 1/2 ra ngoài dấu tích phân',
              actionTag: 'Tính chất tuyến tính',
              latex: tex`I = \hlM{\frac{1}{2}} \int \frac{\hlT{2x\,dx}}{x^2 + 5}`,
              transitionLabel: 'Đưa hằng số 1/2 ra ngoài',
              explanation: tex`Theo tính chất tuyến tính của nguyên hàm, thừa số hằng số $\frac{1}{2}$ được phép đưa ra phía trước dấu $\int$.`,
              narrationText: 'Áp dụng tính chất tuyến tính của tích phân, ta đưa hằng số một phần hai ra phía trước dấu tích phân.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Áp dụng tính chất đưa hằng số nhân ra ngoài tích phân.',
                  mappings: [
                    { symbolLatex: tex`k`, expressionLatex: tex`\frac{1}{2}`, note: 'Hằng số độc lập với biến x' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hằng số $\frac{1}{2}$ không phụ thuộc vào biến $x$.`,
                whyThisStep: tex`Dọn sạch phần bên trong dấu tích phân để chỉ còn lại đúng khuôn mẫu $\frac{u'\,dx}{u}$.`,
                pitfallToAvoid: tex`Chỉ hằng số mới được đưa ra ngoài dấu tích phân; biến $x$ tuyệt đối không được đưa ra ngoài.`
              }
            },
            {
              stepIndex: 5,
              title: 'Gộp 2x dx thành vi phân d(x² + 5)',
              actionTag: 'Đưa vào vi phân',
              latex: tex`I = \frac{1}{2} \int \frac{\hlR{d(x^2 + 5)}}{\hlA{x^2 + 5}}`,
              transitionLabel: 'Thay 2x dx = d(x² + 5)',
              explanation: tex`Thay cụm $2x\,dx$ bằng $d(x^2 + 5)$. Lúc này nếu coi $u = x^2 + 5$, tích phân có dạng cực gọn $\frac{1}{2}\int \frac{du}{u}$.`,
              narrationText: 'Bây giờ ta gộp trọn cụm 2 x nhân d x thành vi phân d của x bình phương cộng 5. Tích phân đã về đúng dạng d u chia u.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-differential-table',
                  role: 'primary',
                  whyUsed: 'Chuyển u\'(x)dx thành d(u(x)) để áp dụng bảng nguyên hàm theo biến hợp u.',
                  mappings: [
                    { symbolLatex: tex`u'(x)\,dx`, expressionLatex: tex`2x\,dx`, note: 'Cụm trước khi gộp' },
                    { symbolLatex: tex`d(u(x))`, expressionLatex: tex`d(x^2 + 5)`, note: 'Vi phân của biến lớn u' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Biểu thức bên trong $d(\dots)$ trên tử giống hệt biểu thức dưới mẫu.`,
                whyThisStep: tex`Giúp áp dụng trực tiếp bảng nguyên hàm mà không tốn thời gian đổi biến rồi trả biến.`,
                pitfallToAvoid: tex`Khi đã viết $d(x^2+5)$ thì không còn viết thêm $dx$ ở cuối nữa!`
              }
            },
            {
              stepIndex: 6,
              title: 'Áp dụng công thức nguyên hàm ln|u|',
              actionTag: 'Lấy nguyên hàm',
              latex: tex`I = \frac{1}{2}\hlR{\ln\left|x^2 + 5\right|} + \hlR{C}`,
              transitionLabel: 'Áp dụng ∫ du/u = ln|u| + C',
              explanation: tex`Áp dụng công thức $\int \frac{du}{u} = \ln|u| + C$ với $u = x^2 + 5$, đừng quên cộng hằng số tích phân $C$.`,
              narrationText: 'Áp dụng công thức nguyên hàm của một trên u bằng lô-ga-rít tự nhiên trị tuyệt đối của u cộng C, ta được một phần hai ln trị tuyệt đối của x bình cộng 5, cộng hằng số C.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-differential-table',
                  role: 'primary',
                  whyUsed: 'Áp dụng dạng biến thể ∫ du/u = ln|u| + C.',
                  mappings: [
                    { symbolLatex: tex`u`, expressionLatex: tex`x^2 + 5`, note: 'Biểu thức bên trong logarit tự nhiên' }
                  ]
                },
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Công thức gốc ∫ (1/x)dx = ln|x| + C.',
                  mappings: [
                    { symbolLatex: tex`x`, expressionLatex: tex`x^2 + 5`, note: 'Mở rộng từ biến đơn sang hàm hợp' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dạng chuẩn $\int \frac{du}{u}$ với bậc của $u$ dưới mẫu là bậc $1$.`,
                whyThisStep: tex`Mũ $-1$ là trường hợp đặc biệt duy nhất không dùng công thức $\frac{u^{\alpha+1}}{\alpha+1}$ mà sinh ra $\ln|u|$.`,
                pitfallToAvoid: tex`Quên cộng hằng số $C$ ở ngay bước dấu $\int$ biến mất sẽ bị trừ điểm trình bày.`
              }
            },
            {
              stepIndex: 7,
              title: 'Khử dấu trị tuyệt đối vì x² + 5 > 0 với mọi x',
              actionTag: 'Rút gọn kết quả',
              latex: tex`I = \hlR{\frac{1}{2}\ln(x^2 + 5) + C}`,
              transitionLabel: 'Vì x² + 5 > 0, ∀x ∈ ℝ',
              explanation: tex`Vì $x^2 \ge 0$ nên $x^2 + 5 \ge 5 > 0$ với mọi $x \in \mathbb{R}$. Do đó $|x^2 + 5| = x^2 + 5$, ta viết ngoặc tròn cho gọn đẹp.`,
              narrationText: 'Vì x bình phương luôn không âm nên x bình phương cộng 5 luôn lớn hơn 0 với mọi x. Ta bỏ dấu giá trị tuyệt đối và thu được đáp án cuối cùng là một phần hai ln của x bình cộng 5, cộng C.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-abs-value',
                  role: 'prerequisite',
                  whyUsed: 'Phá dấu giá trị tuyệt đối |A| = A khi A > 0.',
                  mappings: [
                    { symbolLatex: tex`A`, expressionLatex: tex`x^2 + 5`, note: 'Biểu thức luôn dương trên ℝ' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Bên trong trị tuyệt đối là tổng của một bình phương và một số dương.`,
                whyThisStep: tex`Làm đáp số chuẩn mực như đáp án chính thức của giảng viên đại học.`,
                pitfallToAvoid: tex`Nếu trong trị tuyệt đối là $x^2 - 5$ (có thể âm khi $|x| < \sqrt{5}$) thì TUYỆT ĐỐI không được bỏ dấu trị tuyệt đối!`
              }
            }
          ]
        },
        {
          id: 'calc1-ch5-ex2-diff-ext-rad',
          difficulty: 'trung-binh',
          title: 'Kết hợp đưa hàm mũ vào vi phân và nguyên hàm mở rộng logarit dài',
          problemStatement: tex`Tính tích phân bất định $I = \int \frac{e^x}{\sqrt{e^{2x} + 9}}\,dx$.`,
          problemLatex: tex`I = \int \frac{e^x}{\sqrt{e^{2x} + 9}}\,dx`,
          goalSummary: tex`Viết $e^{2x} = (e^x)^2$, đưa $e^x\,dx = d(e^x)$ vào vi phân rồi áp dụng công thức nguyên hàm mở rộng $\int \frac{du}{\sqrt{u^2 + a^2}}$.`,
          finalAnswerLatex: tex`I = \ln\left(e^x + \sqrt{e^{2x} + 9}\right) + C`,
          steps: [
            {
              stepIndex: 1,
              title: 'Phân tích cấu trúc hàm mũ trên tử và trong căn',
              actionTag: 'Phân tích đề bài',
              latex: tex`I = \int \frac{\hlT{e^x}}{\sqrt{\hlT{e^{2x}} + \hlT{9}}}\,dx`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Tử số có $e^x$, còn dưới căn có $e^{2x}$ và hằng số $9$. Ta nhận thấy $e^{2x}$ chính là bình phương của $e^x$.`,
              narrationText: 'Quan sát đề bài, trên tử có e mũ x, còn trong căn có e mũ 2 x cộng 9. Ta nhận ra e mũ 2 x chính là bình phương của e mũ x.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-differential-table',
                  role: 'primary',
                  whyUsed: 'Nhận diện cấu trúc f(u(x))·u\'(x)dx với u(x) = e^x.',
                  mappings: [
                    { symbolLatex: tex`u(x)`, expressionLatex: tex`e^x`, note: 'Hàm mũ đóng vai trò biến hợp u' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Sự xuất hiện đồng thời của $e^x$ và $e^{2x}$ trong cùng một tích phân.`,
                whyThisStep: tex`Mọi bài toán có $e^{kx}$ và $e^{2kx}$ đều quy được về biến lớn $u = e^{kx}$.`,
                pitfallToAvoid: tex`Đừng nhầm $e^{2x}$ với $e^{(x^2)}$! Ở đây $e^{2x} = (e^x)^2$.`
              }
            },
            {
              stepIndex: 2,
              title: 'Viết các hạng tử dưới căn về dạng tổng hai bình phương',
              actionTag: 'Biến đổi lũy thừa',
              latex: tex`I = \int \frac{e^x}{\sqrt{\hlR{(e^x)^2} + \hlR{3^2}}}\,dx`,
              transitionLabel: 'Đổi e^(2x) = (e^x)² và 9 = 3²',
              explanation: tex`Áp dụng quy tắc lũy thừa $(a^m)^n = a^{mn}$, ta viết $e^{2x} = (e^x)^2$ và đổi $9 = 3^2$ để lộ rõ hằng số $a = 3$.`,
              narrationText: 'Áp dụng quy tắc lũy thừa của lũy thừa, ta viết e mũ 2 x thành e mũ x tất cả bình phương, và viết số 9 thành 3 bình phương.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: 'Biến đổi e^(2x) = (e^x)² theo quy tắc lũy thừa tầng.',
                  mappings: [
                    { symbolLatex: tex`a^{mn}`, expressionLatex: tex`e^{2x}`, note: 'Cơ số e, tích số mũ 2x' },
                    { symbolLatex: tex`(a^m)^n`, expressionLatex: tex`(e^x)^2`, note: 'Bình phương của e^x' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hằng số $9$ là số chính phương ($3^2$).`,
                whyThisStep: tex`Đưa biểu thức dưới căn khớp hoàn toàn với khuôn mẫu $\sqrt{u^2 + a^2}$.`,
                pitfallToAvoid: tex`Quên lấy căn hằng số (ghi nhầm $a = 9$ thay vì $a = 3$).`
              }
            },
            {
              stepIndex: 3,
              title: 'Tính vi phân của hàm mũ e^x',
              actionTag: 'Tính vi phân',
              latex: tex`d(\hlA{e^x}) = (\hlA{e^x})'\,dx = \hlR{e^x\,dx}`,
              transitionLabel: 'Kiểm tra vi phân d(e^x)',
              explanation: tex`Hàm số mũ tự nhiên $e^x$ có đạo hàm bằng chính nó, nên $e^x\,dx$ trên tử khớp sẵn với $d(e^x)$ mà không thiếu hệ số nào.`,
              narrationText: 'Ta kiểm tra vi phân của e mũ x. Vì đạo hàm của e mũ x bằng chính e mũ x nên cụm e mũ x nhân d x trên tử bằng đúng vi phân d của e mũ x.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-exp-log',
                  role: 'prerequisite',
                  whyUsed: 'Áp dụng công thức đạo hàm (e^x)\' = e^x.',
                  mappings: [
                    { symbolLatex: tex`(e^x)'`, expressionLatex: tex`e^x`, note: 'Đạo hàm hàm mũ tự nhiên' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cụm $e^x\,dx$ nằm độc lập ở tử số.`,
                whyThisStep: tex`Xác nhận không cần nhân chia thêm bất kỳ hằng số bù trừ nào.`,
                pitfallToAvoid: tex`Nếu đề bài là $e^{3x}$ trên tử và $e^{6x}$ dưới căn thì phải nhớ $(e^{3x})' = 3e^{3x}$ để chia cho $3$.`
              }
            },
            {
              stepIndex: 4,
              title: 'Đưa e^x dx vào dấu vi phân',
              actionTag: 'Đưa vào vi phân',
              latex: tex`I = \int \frac{\hlR{d(e^x)}}{\sqrt{\hlA{(e^x)^2 + 3^2}}}`,
              transitionLabel: 'Gộp e^x dx = d(e^x)',
              explanation: tex`Thay $e^x\,dx$ bằng $d(e^x)$, tích phân chuyển hẳn về dạng chuẩn $\int \frac{du}{\sqrt{u^2 + a^2}}$ với $u = e^x$ và $a = 3$.`,
              narrationText: 'Ta thay e mũ x nhân d x trên tử bằng d của e mũ x. Tích phân giờ có dạng chuẩn d u chia căn bậc hai của u bình cộng a bình, với u là e mũ x và a bằng 3.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-differential-table',
                  role: 'primary',
                  whyUsed: 'Đưa e^x dx vào vi phân để quy về biến hợp u = e^x.',
                  mappings: [
                    { symbolLatex: tex`u`, expressionLatex: tex`e^x`, note: 'Biến hợp u' },
                    { symbolLatex: tex`a`, expressionLatex: tex`3`, note: 'Hằng số dương a' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Khuôn mẫu $\int \frac{du}{\sqrt{u^2 + a^2}}$ hiện ra rõ ràng.`,
                whyThisStep: tex`Tránh phải đặt thêm bước trung gian $t = e^x$ rồi lại đổi biến lượng giác $t = 3\tan\varphi$.`,
                pitfallToAvoid: tex`Không nhầm với dạng không có căn $\int \frac{du}{u^2 + a^2}$ (dạng không căn mới ra $\frac{1}{a}\arctan\frac{u}{a}$!).`
              }
            },
            {
              stepIndex: 5,
              title: 'Áp dụng công thức nguyên hàm mở rộng (logarit dài)',
              actionTag: 'Áp dụng bảng mở rộng',
              latex: tex`I = \hlR{\ln\left|e^x + \sqrt{(e^x)^2 + 3^2}\right|} + \hlR{C}`,
              transitionLabel: 'Áp dụng ∫ du/√(u²+a²) = ln|u + √(u²+a²)| + C',
              explanation: tex`Theo bảng nguyên hàm mở rộng, $\int \frac{du}{\sqrt{u^2 + a^2}} = \ln\left|u + \sqrt{u^2 + a^2}\right| + C$. Thay $u = e^x$ và $a = 3$.`,
              narrationText: 'Áp dụng công thức nguyên hàm mở rộng lô-ga-rít dài, ta thu được ln trị tuyệt đối của e mũ x cộng căn bậc hai của e mũ x bình phương cộng 3 bình phương, cộng hằng số C.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-differential-table',
                  role: 'primary',
                  whyUsed: 'Sử dụng biến thể nguyên hàm mở rộng chứa căn √(u² + a²).',
                  mappings: [
                    { symbolLatex: tex`u`, expressionLatex: tex`e^x`, note: 'Số hạng đứng trước dấu cộng trong ln' },
                    { symbolLatex: tex`\sqrt{u^2 + a^2}`, expressionLatex: tex`\sqrt{(e^x)^2 + 3^2}`, note: 'Căn thức giữ nguyên cấu trúc đề bài' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mẫu số là căn bậc hai $\sqrt{u^2 \pm a^2}$ (hệ số của $u^2$ dương).`,
                whyThisStep: tex`Trong công thức logarit dài không hề có hệ số $\frac{1}{a}$ đứng trước $\ln$, rất dễ nhớ: phần căn dưới mẫu chép y nguyên vào sau $u + \dots$.`,
                pitfallToAvoid: tex`Đừng tự bịa thêm hệ số $\frac{1}{3}$ ở trước $\ln$ (chỉ $\arctan$ hoặc $\frac{1}{u^2-a^2}$ mới có chia cho $a$ hoặc $2a$).`
              }
            },
            {
              stepIndex: 6,
              title: 'Thu gọn lại lũy thừa bên trong căn thức',
              actionTag: 'Thu gọn biểu thức',
              latex: tex`I = \ln\left|e^x + \sqrt{\hlR{e^{2x} + 9}}\right| + C`,
              transitionLabel: 'Viết lại (e^x)² + 3² = e^(2x) + 9',
              explanation: tex`Trả $(e^x)^2$ về $e^{2x}$ và $3^2$ về $9$ cho đồng bộ với cách viết của đề bài ban đầu.`,
              narrationText: 'Ta viết gọn lại biểu thức dưới dấu căn thành e mũ 2 x cộng 9 giống như đề bài ban đầu.',
              durationMs: 3600,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: 'Thu gọn (e^x)² = e^(2x) và 3² = 9.',
                  mappings: [
                    { symbolLatex: tex`(a^m)^n`, expressionLatex: tex`(e^x)^2`, note: 'Trả về e^(2x)' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Biểu thức $(e^x)^2 + 3^2$ có thể viết gọn hơn.`,
                whyThisStep: tex`Đưa biểu thức trong căn về dạng chuẩn tối giản.`,
                pitfallToAvoid: tex`Giữ nguyên cả cụm trong logarit, không được tách $\ln(A + B)$ thành $\ln A + \ln B$!`
              }
            },
            {
              stepIndex: 7,
              title: 'Bỏ dấu giá trị tuyệt đối do biểu thức luôn dương',
              actionTag: 'Hoàn tất đáp án',
              latex: tex`I = \hlR{\ln\left(e^x + \sqrt{e^{2x} + 9}\right) + C}`,
              transitionLabel: 'Vì e^x > 0 và √(e^(2x) + 9) > 0',
              explanation: tex`Với mọi $x \in \mathbb{R}$, ta luôn có $e^x > 0$ và $\sqrt{e^{2x} + 9} \ge 3 > 0$, nên tổng của chúng dương tuyệt đối. Ta thay dấu trị tuyệt đối bằng ngoặc tròn.`,
              narrationText: 'Vì e mũ x luôn dương và căn bậc hai của e mũ 2 x cộng 9 cũng luôn dương với mọi x, ta bỏ dấu giá trị tuyệt đối để có kết quả cuối cùng đẹp nhất.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-abs-value',
                  role: 'prerequisite',
                  whyUsed: 'Khử trị tuyệt đối của tổng hai số hạng dương.',
                  mappings: [
                    { symbolLatex: tex`|A|`, expressionLatex: tex`\left|e^x + \sqrt{e^{2x} + 9}\right|`, note: 'A > 3 > 0 với mọi x ∈ ℝ' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tổng của hai đại lượng dương $e^x$ và $\sqrt{e^{2x}+9}$.`,
                whyThisStep: tex`Hoàn thiện đáp số chặt chẽ nhất.`,
                pitfallToAvoid: tex`Ngay cả với $\ln|u + \sqrt{u^2 + a^2}|$, thực tế $\sqrt{u^2+a^2} > |u| \ge -u$ nên $u + \sqrt{u^2+a^2} > 0$ luôn đúng với mọi $u \in \mathbb{R}$!`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'calc1-ch5-q1-diff',
          question: tex`Nguyên hàm $\int \frac{\cos x}{\sin x + 2}\,dx$ bằng biểu thức nào sau đây?`,
          options: [
            tex`\ln(\sin x + 2) + C`,
            tex`-\ln|\sin x + 2| + C`,
            tex`\ln|\cos x + 2| + C`,
            tex`\frac{1}{\sin x + 2} + C`
          ],
          correctIndex: 0,
          explanation: tex`Ta có $(\sin x + 2)' = \cos x \implies \cos x\,dx = d(\sin x + 2)$. Vậy $\int \frac{d(\sin x + 2)}{\sin x + 2} = \ln|\sin x + 2| + C$. Vì $\sin x \ge -1$ nên $\sin x + 2 \ge 1 > 0$, bỏ trị tuyệt đối được $\ln(\sin x + 2) + C$.`
        },
        {
          id: 'calc1-ch5-q2-ext-table',
          question: tex`Công thức nào sau đây là ĐÚNG theo bảng nguyên hàm mở rộng (với $a > 0$)?`,
          options: [
            tex`\int \frac{dx}{x^2 - a^2} = \frac{1}{a}\arctan\frac{x}{a} + C`,
            tex`\int \frac{dx}{x^2 - a^2} = \frac{1}{2a}\ln\left|\frac{x - a}{x + a}\right| + C`,
            tex`\int \frac{dx}{x^2 - a^2} = \ln\left|x + \sqrt{x^2 - a^2}\right| + C`,
            tex`\int \frac{dx}{x^2 - a^2} = \frac{1}{2a}\ln\left|\frac{x + a}{x - a}\right| + C`
          ],
          correctIndex: 1,
          explanation: tex`Với mẫu không căn dạng hiệu hai bình phương $x^2 - a^2$, nguyên hàm là $\frac{1}{2a}\ln\left|\frac{x - a}{x + a}\right| + C$ (tử là $x - a$, mẫu là $x + a$, hệ số $\frac{1}{2a}$).`
        }
      ]
    },

    // =========================================================================
    // 2. ĐỔI BIẾN SỐ LOẠI 1: t = φ(x)
    // =========================================================================
    {
      id: 'calc1-ch5-sub-type1',
      kind: 'main',
      courseId: 'calc1',
      chapterId: 'calc1-ch5-indefinite-integrals',
      order: 2,
      universityTopic: 'Giải tích 1 — Phương pháp đổi biến số loại 1',
      title: 'Phương pháp Đổi biến số Loại 1 (Đặt ẩn phụ t = φ(x))',
      shortTitle: 'Đổi biến loại 1: t = φ(x)',
      level: 'co-ban',
      formulaLatex: tex`\int f(\varphi(x))\cdot \varphi'(x)\,dx = \int f(t)\,dt = F(t) + C = F(\varphi(x)) + C`,
      conditionsLatex: tex`t = \varphi(x) \text{ có đạo hàm liên tục}; \quad f(t) \text{ liên tục}`,
      plainLanguage: tex`Khi trong tích phân có một cụm "gây vướng mắt" (như cả một cái căn $\sqrt[n]{ax+b}$, $\ln x$, $e^x$ hay biểu thức trong ngoặc bậc cao), ta đặt tên mới $t$ cho cụm đó, tính $dt$ theo $dx$ để chuyển toàn bộ tích phân sang biến $t$ dễ tính hơn, tính xong nhớ trả lại tên $x$ ban đầu!`,
      miniExampleLatex: tex`\int \frac{\ln x}{x}\,dx \xrightarrow{t = \ln x,\, dt = \frac{dx}{x}} \int t\,dt = \frac{t^2}{2} + C = \frac{\ln^2 x}{2} + C`,
      miniExampleNote: tex`Thấy $\ln x$ đi kèm $\frac{1}{x}\,dx$ là dấu hiệu vàng để đặt $t = \ln x$.`,
      variants: [
        {
          title: 'Đặt cả căn thức làm ẩn phụ (Bình phương / Lũy thừa trước khi vi phân)',
          latex: tex`t = \sqrt[n]{ax + b} \iff t^n = ax + b \implies n t^{n-1}\,dt = a\,dx`,
          note: tex`Mẹo sống còn: Đừng lấy đạo hàm trực tiếp của căn mà hãy mũ $n$ hai vế thành $t^n = ax + b$ rồi mới lấy vi phân hai vế để không dính mẫu số chứa căn!`
        },
        {
          title: 'Đổi biến khử biến x còn sót bên ngoài căn',
          latex: tex`\int x^k \sqrt{ax + b}\,dx \xrightarrow{t = \sqrt{ax+b}} x = \frac{t^2 - b}{a}, \quad dx = \frac{2t}{a}\,dt`,
          note: tex`Khi bên ngoài vẫn còn thừa $x$, ta rút ngược $x$ theo $t$ từ phương trình $t^2 = ax + b$ để thay sạch $100\%$ biến $x$ sang $t$.`
        },
        {
          title: 'Các cặp đặt ẩn phụ kinh điển gặp là đặt ngay',
          latex: tex`\begin{cases} f(\ln x)\frac{dx}{x} \to t = \ln x \\ f(e^x)e^x\,dx \to t = e^x \end{cases}, \qquad \begin{cases} f(\arctan x)\frac{dx}{1+x^2} \to t = \arctan x \\ f(\arcsin x)\frac{dx}{\sqrt{1-x^2}} \to t = \arcsin x \end{cases}`,
          note: tex`Hễ thấy hàm nào đi kèm đúng đạo hàm của nó nhân $dx$ thì đặt $t$ bằng chính hàm đó.`
        }
      ],
      patternRecognition: [
        tex`Biểu thức chứa căn bậc $n$ của nhị thức bậc nhất $\sqrt[n]{ax + b}$ hoặc căn của biểu thức mà bên ngoài có đạo hàm tương ứng (như $x\sqrt{x^2 + 1}$).`,
        tex`Biểu thức là hàm theo $\ln x$ và có mẫu số là $x$ (vì $d(\ln x) = \frac{1}{x}dx$).`,
        tex`Biểu thức là hàm hữu tỉ theo $e^x$: nếu đặt $t = e^x$ thì $dt = e^x\,dx \implies dx = \frac{dt}{t}$.`
      ],
      patternKeywords: [
        'doi bien loai 1',
        'dat an phu t',
        'dat t bang can',
        'ln x chia x',
        'tra bien x',
        'lay vi phan hai ve'
      ],
      examTips: [
        tex`Với bài $\int x^3\sqrt{x^2 + 1}\,dx$, tách $x^3\,dx = x^2 \cdot (x\,dx)$, đặt $t = \sqrt{x^2 + 1} \Rightarrow t^2 = x^2 + 1 \Rightarrow t\,dt = x\,dx$ và $x^2 = t^2 - 1$: mọi dấu căn biến mất chỉ sau 2 dòng!`,
        tex`Tuyệt đối không bao giờ để trong cùng một dấu tích phân vừa còn biến $x$ vừa có biến $t$ — phải thế sạch sành sanh cả hàm lẫn $dx$ sang $t$ rồi mới lấy nguyên hàm.`,
        tex`Ở dòng cuối cùng của tích phân bất định, BẮT BUỘC phải trả $t$ về biểu thức theo $x$; nếu để nguyên kết quả theo $t$ sẽ bị mất $25\%$–$50\%$ số điểm câu đó.`
      ],
      classicMistakes: [
        tex`Đặt $t = \varphi(x)$ nhưng quên đổi $dx$ sang $dt$ (viết sai $\int f(t)\,dx$ rồi tính như $dt$).`,
        tex`Khi đặt $t = \sqrt{x + 1} \Rightarrow t^2 = x + 1$, lấy vi phân vế trái quên đạo hàm $t^2$ (viết sai $dt = dx$ thay vì $2t\,dt = dx$).`,
        tex`Làm xong nguyên hàm theo $t$ mừng quá đóng khung đáp án luôn, quên trả lại biến gốc $x$!`
      ],
      prerequisiteIds: [
        'pre-int-basic-table',
        'pre-deriv-chain-basic',
        'pre-deriv-power-rad',
        'pre-alg-transpose',
        'pre-alg-distribute-factor'
      ],
      relatedFormulaIds: [
        'calc1-ch5-differential-table',
        'calc1-ch5-sub-type2-trig',
        'calc1-ch6-sub-ibp-definite'
      ],
      workedExamples: [
        {
          id: 'calc1-ch5-ex3-sub1-rad',
          difficulty: 'de',
          title: 'Đặt ẩn phụ t bằng căn bậc hai khi bên ngoài còn thừa biến x',
          problemStatement: tex`Tính tích phân bất định $I = \int x\sqrt{x + 1}\,dx$ ($x \ge -1$).`,
          problemLatex: tex`I = \int x\sqrt{x + 1}\,dx`,
          goalSummary: tex`Đặt $t = \sqrt{x + 1}$, bình phương hai vế để rút $x$ và $dx$ theo $t$, đưa tích phân căn thức về tích phân đa thức đơn giản.`,
          finalAnswerLatex: tex`I = \frac{2}{5}(x + 1)^{5/2} - \frac{2}{3}(x + 1)^{3/2} + C`,
          steps: [
            {
              stepIndex: 1,
              title: 'Nhận diện phần căn thức gây khó khăn',
              actionTag: 'Nhận diện ẩn phụ',
              latex: tex`I = \int x \cdot \hlT{\sqrt{x + 1}}\,dx \quad (x \ge -1)`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Dấu căn $\sqrt{x + 1}$ không thể tách trực tiếp thành $\sqrt{x} + 1$, nên ta chọn đặt ẩn phụ $t$ bằng toàn bộ căn thức này để khử căn.`,
              narrationText: 'Quan sát đề bài, cụm căn bậc hai của x cộng 1 không thể nhân phân phối trực tiếp với x, vì vậy ta sẽ đặt ẩn phụ t bằng toàn bộ căn thức này.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-sub-type1',
                  role: 'primary',
                  whyUsed: 'Chọn hàm ẩn phụ t = φ(x) là căn thức bậc hai để hữu tỉ hóa biểu thức.',
                  mappings: [
                    { symbolLatex: tex`\varphi(x)`, expressionLatex: tex`\sqrt{x + 1}`, note: 'Cụm căn thức cần khử' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đa thức $x$ nhân với căn bậc $n$ của nhị thức bậc nhất $\sqrt{x + 1}$.`,
                whyThisStep: tex`Khi cả cái căn trở thành một chữ $t$ duy nhất, việc nhân phá ngoặc sẽ dễ như toán lớp 8.`,
                pitfallToAvoid: tex`Cấm tuyệt đối khai căn kiểu sai lầm $\sqrt{x + 1} = \sqrt{x} + 1$!`
              }
            },
            {
              stepIndex: 2,
              title: 'Đặt ẩn phụ t = √(x + 1)',
              actionTag: 'Đặt ẩn phụ',
              latex: tex`\text{Đặt } \hlM{t} = \hlT{\sqrt{x + 1}} \quad (t \ge 0)`,
              transitionLabel: 'Đặt t bằng cả căn',
              explanation: tex`Ta đặt $t = \sqrt{x + 1}$. Vì căn bậc hai số học luôn không âm nên $t \ge 0$.`,
              narrationText: 'Ta đặt t bằng căn bậc hai của x cộng 1, với điều kiện t lớn hơn hoặc bằng 0.',
              durationMs: 3600,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-sub-type1',
                  role: 'primary',
                  whyUsed: 'Thiết lập phép đổi biến loại 1.',
                  mappings: [
                    { symbolLatex: tex`t`, expressionLatex: tex`\sqrt{x + 1}`, note: 'Ẩn phụ mới không âm' }
                  ]
                },
                {
                  formulaId: 'pre-rad-nth-rules',
                  role: 'prerequisite',
                  whyUsed: 'Căn bậc hai số học xác định và không âm khi x + 1 ≥ 0.',
                  mappings: [
                    { symbolLatex: tex`\sqrt{A}`, expressionLatex: tex`\sqrt{x + 1}`, note: 'A = x + 1 ≥ 0' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Căn bậc $2$ của biểu thức bậc nhất.`,
                whyThisStep: tex`Đặt cả căn giúp ta không còn nhìn thấy dấu căn trong bước tính tích phân.`,
                pitfallToAvoid: tex`Đặt $t = x + 1$ vẫn làm được nhưng vẫn còn $\sqrt{t}$, trong khi đặt $t = \sqrt{x + 1}$ khử sạch căn ngay lập tức.`
              }
            },
            {
              stepIndex: 3,
              title: 'Bình phương hai vế và rút x theo t',
              actionTag: 'Biến đổi đại số',
              latex: tex`t^2 = x + 1 \iff \hlR{x = t^2 - 1}`,
              transitionLabel: 'Bình phương hai vế & chuyển vế',
              explanation: tex`Bình phương hai vế được $t^2 = x + 1$. Chuyển $+1$ sang vế trái đổi dấu thành $-1$, ta rút được $x = t^2 - 1$ để chuẩn bị thế cho chữ $x$ thừa ở ngoài căn.`,
              narrationText: 'Bình phương hai vế ta được t bình phương bằng x cộng 1. Chuyển số 1 sang vế trái đổi dấu, ta rút được x bằng t bình phương trừ 1.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-transpose',
                  role: 'prerequisite',
                  whyUsed: 'Chuyển hạng tử +1 sang vế bên kia phải đổi dấu thành -1.',
                  mappings: [
                    { symbolLatex: tex`x + b = c`, expressionLatex: tex`x + 1 = t^2`, note: 'Rút x = t² - 1' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Ngoài dấu căn trong đề bài vẫn còn thừa một chữ $x$.`,
                whyThisStep: tex`Cần biểu diễn $x$ theo $t$ đồng thời làm mất căn trước khi lấy vi phân.`,
                pitfallToAvoid: tex`Chuyển vế quên đổi dấu (viết sai $x = t^2 + 1$).`
              }
            },
            {
              stepIndex: 4,
              title: 'Lấy vi phân hai vế để đổi dx sang dt',
              actionTag: 'Lấy vi phân hai vế',
              latex: tex`d(x) = d(t^2 - 1) \implies \hlR{dx = 2t\,dt}`,
              transitionLabel: 'Vi phân hai vế x = t² - 1',
              explanation: tex`Lấy đạo hàm theo biến tương ứng ở mỗi vế: vế trái là $1\cdot dx = dx$, vế phải là $(t^2 - 1)'\,dt = 2t\,dt$.`,
              narrationText: 'Lấy vi phân hai vế của đẳng thức x bằng t bình phương trừ 1, ta thu được d x bằng 2 t nhân d t.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-sub-type1',
                  role: 'primary',
                  whyUsed: 'Chuyển đổi vi phân dx sang dt theo biến mới.',
                  mappings: [
                    { symbolLatex: tex`dx`, expressionLatex: tex`2t\,dt`, note: 'Biểu thức thay thế cho dx' }
                  ]
                },
                {
                  formulaId: 'pre-deriv-power-rad',
                  role: 'prerequisite',
                  whyUsed: 'Đạo hàm (t² - 1)\' = 2t.',
                  mappings: [
                    { symbolLatex: tex`(t^2)'`, expressionLatex: tex`2t`, note: 'Đạo hàm bậc hai' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đã có phương trình không chứa căn $x = t^2 - 1$.`,
                whyThisStep: tex`Lấy vi phân từ $x = t^2 - 1$ nhẹ nhàng hơn gấp bội so với đạo hàm trực tiếp $dt = \frac{1}{2\sqrt{x+1}}\,dx$.`,
                pitfallToAvoid: tex`Rất dễ quên hệ số $2t$ mà viết nhầm $dx = dt$!`
              }
            },
            {
              stepIndex: 5,
              title: 'Thế toàn bộ x, căn thức và dx theo biến t vào tích phân',
              actionTag: 'Thế biến mới',
              latex: tex`I = \int \hlA{(t^2 - 1)} \cdot \hlA{t} \cdot \hlA{2t\,dt} = \int \hlR{2t^2(t^2 - 1)}\,dt`,
              transitionLabel: 'Thế x = t²-1, √(x+1) = t, dx = 2t dt',
              explanation: tex`Thay $x = t^2 - 1$, $\sqrt{x + 1} = t$ và $dx = 2t\,dt$. Nhân gom $t \cdot 2t = 2t^2$ ở ngoài ngoặc.`,
              narrationText: 'Ta thế đồng thời x bằng t bình trừ 1, căn bậc hai của x cộng 1 bằng t, và d x bằng 2 t d t vào tích phân. Gom t nhân 2 t ta được 2 t bình phương nhân với t bình trừ 1.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-sub-type1',
                  role: 'primary',
                  whyUsed: 'Hoàn tất chuyển đổi toàn bộ tích phân từ biến x sang biến t.',
                  mappings: [
                    { symbolLatex: tex`x`, expressionLatex: tex`t^2 - 1`, note: 'Thừa số thứ nhất' },
                    { symbolLatex: tex`\sqrt{x+1}`, expressionLatex: tex`t`, note: 'Thừa số thứ hai' },
                    { symbolLatex: tex`dx`, expressionLatex: tex`2t\,dt`, note: 'Phần tử vi phân' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Kiểm tra trong dấu $\int$ đã sạch bóng chữ $x$ chưa.`,
                whyThisStep: tex`Biến bài toán chứa căn thành bài toán đa thức thuần túy theo $t$.`,
                pitfallToAvoid: tex`Quên mất chữ $t$ của $\sqrt{x+1}$ hoặc quên chữ $t$ trong $2t\,dt$ (làm bậc của $t$ bị hụt đi $1$ đơn vị!).`
              }
            },
            {
              stepIndex: 6,
              title: 'Nhân phân phối đa thức theo t',
              actionTag: 'Nhân phân phối',
              latex: tex`I = \int \left(\hlR{2t^4 - 2t^2}\right)dt`,
              transitionLabel: 'Nhân phân phối 2t² vào (t² - 1)',
              explanation: tex`Nhân $2t^2 \cdot t^2 = 2t^4$ và $2t^2 \cdot (-1) = -2t^2$ để tách thành hiệu các lũy thừa cơ bản.`,
              narrationText: 'Nhân phân phối 2 t bình phương vào trong ngoặc, ta được tích phân của 2 t mũ 4 trừ 2 t bình phương.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Nhân đơn thức với đa thức a(b - c) = ab - ac.',
                  mappings: [
                    { symbolLatex: tex`a(b - c)`, expressionLatex: tex`2t^2(t^2 - 1)`, note: 'Khai triển ngoặc' }
                  ]
                },
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: 'Nhân hai lũy thừa cùng cơ số t² · t² = t⁴.',
                  mappings: [
                    { symbolLatex: tex`a^m \cdot a^n`, expressionLatex: tex`t^2 \cdot t^2 = t^4`, note: 'Cộng số mũ 2 + 2 = 4' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tích của các đa thức dưới dấu tích phân.`,
                whyThisStep: tex`Tích phân không có quy tắc lấy nguyên hàm từng thừa số trong một tích, nên phải nhân bung ra thành tổng – hiệu!`,
                pitfallToAvoid: tex`Tuyệt đối không lấy nguyên hàm của $2t^2$ nhân với nguyên hàm của $(t^2 - 1)$!`
              }
            },
            {
              stepIndex: 7,
              title: 'Lấy nguyên hàm từng lũy thừa theo biến t',
              actionTag: 'Lấy nguyên hàm',
              latex: tex`I = 2 \cdot \hlR{\frac{t^5}{5}} - 2 \cdot \hlR{\frac{t^3}{3}} + C = \hlR{\frac{2}{5}t^5 - \frac{2}{3}t^3 + C}`,
              transitionLabel: 'Áp dụng ∫ t^α dt = t^(α+1)/(α+1)',
              explanation: tex`Nguyên hàm của $t^4$ là $\frac{t^5}{5}$ và nguyên hàm của $t^2$ là $\frac{t^3}{3}$. Nhân với hệ số $2$ ở từng hạng tử.`,
              narrationText: 'Lấy nguyên hàm từng hạng tử theo công thức lũy thừa, ta được hai phần năm t mũ 5 trừ hai phần ba t mũ 3, cộng hằng số C.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Áp dụng công thức nguyên hàm lũy thừa cho t⁴ và t².',
                  mappings: [
                    { symbolLatex: tex`\int t^4\,dt`, expressionLatex: tex`\frac{t^5}{5}`, note: 'Số mũ tăng từ 4 lên 5' },
                    { symbolLatex: tex`\int t^2\,dt`, expressionLatex: tex`\frac{t^3}{3}`, note: 'Số mũ tăng từ 2 lên 3' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đa thức dạng $\sum a_k t^k$ sẵn sàng lấy nguyên hàm.`,
                whyThisStep: tex`Tăng mỗi số mũ thêm $1$ và chia cho chính số mũ mới đó.`,
                pitfallToAvoid: tex`Đừng dừng lại ở đây! Đây mới là biểu thức theo ẩn phụ $t$, chưa phải biến $x$ của đề bài.`
              }
            },
            {
              stepIndex: 8,
              title: 'Trả lại biến gốc x từ t = (x + 1)^(1/2)',
              actionTag: 'Trả biến gốc',
              latex: tex`I = \hlR{\frac{2}{5}(x + 1)^{5/2} - \frac{2}{3}(x + 1)^{3/2} + C}`,
              transitionLabel: 'Thay t = (x + 1)^(1/2)',
              explanation: tex`Vì $t = \sqrt{x + 1} = (x + 1)^{1/2}$ nên $t^5 = (x + 1)^{5/2}$ và $t^3 = (x + 1)^{3/2}$ (cũng có thể viết $\frac{2}{5}(x+1)^2\sqrt{x+1} - \frac{2}{3}(x+1)\sqrt{x+1} + C$).`,
              narrationText: 'Cuối cùng, ta trả lại biến x bằng cách thay t bằng x cộng 1 mũ một phần hai, thu được kết quả hai phần năm nhân x cộng 1 mũ năm phần hai, trừ hai phần ba nhân x cộng 1 mũ ba phần hai, cộng C.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-sub-type1',
                  role: 'primary',
                  whyUsed: 'Bước bắt buộc cuối cùng của tích phân bất định: thay t = φ(x).',
                  mappings: [
                    { symbolLatex: tex`t`, expressionLatex: tex`(x + 1)^{1/2}`, note: 'Trả ẩn phụ về biến gốc x' }
                  ]
                },
                {
                  formulaId: 'pre-pow-zero-neg-frac',
                  role: 'prerequisite',
                  whyUsed: 'Đổi căn bậc hai thành mũ phân số 1/2 nên t⁵ = (x+1)^(5/2).',
                  mappings: [
                    { symbolLatex: tex`(\sqrt{A})^m`, expressionLatex: tex`A^{m/2}`, note: 'Biểu diễn gọn dưới dạng mũ phân số' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đề bài hỏi tích phân theo $dx$ nên đáp số phải chứa $x$.`,
                whyThisStep: tex`Hoàn trả biến ban đầu để kết thúc bài toán nguyên hàm.`,
                pitfallToAvoid: tex`Nhầm lẫn giữa $(x + 1)^{5/2}$ (nghĩa là $\sqrt{(x+1)^5}$) với $(x + 1)^{2/5}$ (căn bậc 5)!`
              }
            }
          ]
        },
        {
          id: 'calc1-ch5-ex4-sub1-ln',
          difficulty: 'de',
          title: 'Đặt ẩn phụ t = ln x khi xuất hiện cụm dx / x',
          problemStatement: tex`Tính tích phân bất định $I = \int \frac{\ln^2 x + 3\ln x}{x}\,dx$ ($x > 0$).`,
          problemLatex: tex`I = \int \frac{\ln^2 x + 3\ln x}{x}\,dx`,
          goalSummary: tex`Tách $\frac{1}{x}\,dx$, đặt $t = \ln x \implies dt = \frac{1}{x}\,dx$ để đưa về tích phân đa thức bậc hai theo $t$.`,
          finalAnswerLatex: tex`I = \frac{\ln^3 x}{3} + \frac{3\ln^2 x}{2} + C`,
          steps: [
            {
              stepIndex: 1,
              title: 'Tách riêng cụm (1/x)dx bên cạnh biểu thức chứa ln x',
              actionTag: 'Tách cấu trúc',
              latex: tex`I = \int \left(\hlT{\ln^2 x} + 3\hlT{\ln x}\right) \cdot \hlA{\frac{1}{x}\,dx}`,
              transitionLabel: 'Đề bài xuất phát (x > 0)',
              explanation: tex`Viết lại phân thức thành tích của đa thức theo $\ln x$ với $\frac{1}{x}\,dx$ để nhìn rõ đạo hàm của $\ln x$.`,
              narrationText: 'Ta tách mẫu số x ra thành một trên x nhân d x đứng cạnh biểu thức chứa ln bình phương x cộng 3 ln x.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-sub-type1',
                  role: 'primary',
                  whyUsed: 'Tách đúng cấu trúc f(φ(x))·φ\'(x)dx với φ(x) = ln x.',
                  mappings: [
                    { symbolLatex: tex`f(\varphi(x))`, expressionLatex: tex`\ln^2 x + 3\ln x`, note: 'Hàm đa thức theo ln x' },
                    { symbolLatex: tex`\varphi'(x)\,dx`, expressionLatex: tex`\frac{1}{x}\,dx`, note: 'Vi phân của ln x' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mọi bài toán vừa có $\ln x$ trên tử vừa có $x$ đứng đơn độc dưới mẫu.`,
                whyThisStep: tex`Thấy $\frac{dx}{x}$ chính là "chìa khóa mở khóa" cho hàm $\ln x$.`,
                pitfallToAvoid: tex`Đừng dùng tích phân từng phần ở đây — đổi biến $t = \ln x$ giải xong nhanh gấp 3 lần!`
              }
            },
            {
              stepIndex: 2,
              title: 'Đặt ẩn phụ t = ln x',
              actionTag: 'Đặt ẩn phụ',
              latex: tex`\text{Đặt } \hlM{t} = \hlT{\ln x}`,
              transitionLabel: 'Chọn t = ln x',
              explanation: tex`Đặt $t = \ln x$ (chỉ đặt đúng $\ln x$, không đặt cả $\ln^2 x + 3\ln x$ vì đạo hàm của cả cụm đó sẽ phức tạp hơn).`,
              narrationText: 'Ta đặt ẩn phụ t bằng lô-ga-rít tự nhiên của x.',
              durationMs: 3500,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-sub-type1',
                  role: 'primary',
                  whyUsed: 'Chọn thành phần cơ sở φ(x) = ln x làm biến mới.',
                  mappings: [
                    { symbolLatex: tex`t`, expressionLatex: tex`\ln x`, note: 'Ẩn phụ logarit' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cả $\ln^2 x$ lẫn $3\ln x$ đều là lũy thừa của cùng một gốc $\ln x$.`,
                whyThisStep: tex`Đặt $t = \ln x$ biến cả cụm tử số thành đa thức $t^2 + 3t$ cực đẹp.`,
                pitfallToAvoid: tex`Đừng nhầm ký hiệu $\ln^2 x = (\ln x)^2$ với $\ln(x^2) = 2\ln x$!`
              }
            },
            {
              stepIndex: 3,
              title: 'Tính vi phân dt theo dx',
              actionTag: 'Lấy vi phân',
              latex: tex`\hlR{dt} = (\ln x)'\,dx = \hlR{\frac{1}{x}\,dx}`,
              transitionLabel: 'Lấy đạo hàm (ln x)\' = 1/x',
              explanation: tex`Vì $(\ln x)' = \frac{1}{x}$ (với $x > 0$), vi phân $dt$ khớp chính xác với cụm $\frac{1}{x}\,dx$ đã tách ở Bước 1.`,
              narrationText: 'Lấy vi phân hai vế, vì đạo hàm của ln x bằng một trên x nên d t bằng một trên x nhân d x.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-exp-log',
                  role: 'prerequisite',
                  whyUsed: 'Áp dụng công thức đạo hàm của logarit tự nhiên.',
                  mappings: [
                    { symbolLatex: tex`(\ln x)'`, expressionLatex: tex`\frac{1}{x}`, note: 'Với x > 0' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cụm $\frac{1}{x}\,dx$ ở Bước 1 khớp nguyên vẹn với $dt$.`,
                whyThisStep: tex`Thay thế toàn bộ phần phân số chứa $x$ chỉ bằng một ký hiệu $dt$.`,
                pitfallToAvoid: tex`Không viết ngược thành $dx = \frac{1}{x}dt$ (nếu rút $dx$ thì phải là $dx = x\,dt$).`
              }
            },
            {
              stepIndex: 4,
              title: 'Thế t và dt vào tích phân',
              actionTag: 'Thế biến mới',
              latex: tex`I = \int \left(\hlR{t^2 + 3t}\right)\hlR{dt}`,
              transitionLabel: 'Thay ln x = t và (1/x)dx = dt',
              explanation: tex`Thay $\ln^2 x = t^2$, $3\ln x = 3t$ và $\frac{1}{x}\,dx = dt$, ta thu được tích phân đa thức bậc hai cơ bản.`,
              narrationText: 'Thay ln x bằng t và một trên x nhân d x bằng d t, tích phân rút gọn thành tích phân của t bình phương cộng 3 t theo biến t.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-sub-type1',
                  role: 'primary',
                  whyUsed: 'Hoàn tất phép thế sang biến t.',
                  mappings: [
                    { symbolLatex: tex`\ln^2 x + 3\ln x`, expressionLatex: tex`t^2 + 3t`, note: 'Đa thức theo t' },
                    { symbolLatex: tex`\frac{1}{x}\,dx`, expressionLatex: tex`dt`, note: 'Vi phân mới' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Biểu thức tích phân chỉ còn chứa duy nhất biến $t$.`,
                whyThisStep: tex`Đã loại bỏ hoàn toàn hàm siêu việt $\ln x$ và mẫu số $x$.`,
                pitfallToAvoid: tex`Đừng để sót mẫu số $x$ dưới mẫu sau khi đã thay $\frac{1}{x}dx = dt$!`
              }
            },
            {
              stepIndex: 5,
              title: 'Tách tích phân tổng và đưa hệ số ra ngoài',
              actionTag: 'Tính chất tuyến tính',
              latex: tex`I = \int \hlT{t^2}\,dt + \hlM{3}\int \hlT{t}\,dt`,
              transitionLabel: 'Tách tổng hai nguyên hàm',
              explanation: tex`Tách nguyên hàm của tổng thành tổng hai nguyên hàm và đưa hệ số $3$ ra trước dấu tích phân thứ hai.`,
              narrationText: 'Áp dụng tính chất tuyến tính, ta tách thành tích phân của t bình phương cộng với 3 lần tích phân của t.',
              durationMs: 3600,
              formulaRefs: [
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Áp dụng tính tuyến tính ∫[f(t) + k·g(t)]dt = ∫f(t)dt + k∫g(t)dt.',
                  mappings: [
                    { symbolLatex: tex`f(t)`, expressionLatex: tex`t^2`, note: 'Hạng tử bậc hai' },
                    { symbolLatex: tex`k\cdot g(t)`, expressionLatex: tex`3t`, note: 'Hạng tử bậc nhất với k = 3' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tổng hai đơn thức độc lập $t^2$ và $3t$.`,
                whyThisStep: tex`Chia nhỏ để áp dụng công thức nguyên hàm lũy thừa thật chắc chắn, không nhầm hệ số.`,
                pitfallToAvoid: tex`Chú ý $t$ có số mũ ngầm hiểu là $t^1$.`
              }
            },
            {
              stepIndex: 6,
              title: 'Tính nguyên hàm lũy thừa theo biến t',
              actionTag: 'Lấy nguyên hàm',
              latex: tex`I = \hlR{\frac{t^3}{3}} + 3 \cdot \hlR{\frac{t^2}{2}} + \hlR{C} = \frac{t^3}{3} + \frac{3t^2}{2} + C`,
              transitionLabel: 'Lấy nguyên hàm t² và t¹',
              explanation: tex`Áp dụng $\int t^\alpha\,dt = \frac{t^{\alpha+1}}{\alpha+1}$ cho $\alpha = 2$ (ra $\frac{t^3}{3}$) và $\alpha = 1$ (ra $\frac{t^2}{2}$), cộng hằng số $C$.`,
              narrationText: 'Lấy nguyên hàm từng số hạng, ta được t mũ 3 chia 3 cộng với 3 phần 2 t bình phương, cộng hằng số C.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Bảng nguyên hàm lũy thừa cơ bản.',
                  mappings: [
                    { symbolLatex: tex`\int t^2\,dt`, expressionLatex: tex`\frac{t^3}{3}`, note: 'α = 2' },
                    { symbolLatex: tex`\int t\,dt`, expressionLatex: tex`\frac{t^2}{2}`, note: 'α = 1' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Các dấu $\int$ đã được tính xong.`,
                whyThisStep: tex`Thu được hàm nguyên hàm tường minh theo $t$.`,
                pitfallToAvoid: tex`Chỉ cần cộng một hằng số $C$ chung ở cuối, không cần viết $+ C_1 + C_2$.`
              }
            },
            {
              stepIndex: 7,
              title: 'Trả lại biến gốc t = ln x',
              actionTag: 'Trả biến gốc',
              latex: tex`I = \hlR{\frac{\ln^3 x}{3} + \frac{3\ln^2 x}{2} + C}`,
              transitionLabel: 'Thay t = ln x',
              explanation: tex`Thay ngược $t = \ln x$ vào biểu thức vừa tìm được, với ký hiệu chuẩn $\ln^3 x = (\ln x)^3$ và $\ln^2 x = (\ln x)^2$.`,
              narrationText: 'Bước cuối cùng, ta thay t bằng ln x trở lại và thu được kết quả là ln mũ 3 của x chia 3, cộng 3 ln bình phương x chia 2, cộng C.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-sub-type1',
                  role: 'primary',
                  whyUsed: 'Trả ẩn phụ t = ln x về biến x ban đầu.',
                  mappings: [
                    { symbolLatex: tex`t^3`, expressionLatex: tex`\ln^3 x`, note: 'Lập phương của ln x' },
                    { symbolLatex: tex`t^2`, expressionLatex: tex`\ln^2 x`, note: 'Bình phương của ln x' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Biểu thức vẫn đang chứa chữ $t$.`,
                whyThisStep: tex`Trả lại đúng biến $x$ của đề bài để hoàn chỉnh lời giải.`,
                pitfallToAvoid: tex`Không được hạ số mũ $3$ trong $\ln^3 x$ xuống thành $3\ln x$! Công thức hạ mũ chỉ đúng cho $\ln(x^3) = 3\ln x$, hoàn toàn khác với $(\ln x)^3$!`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'calc1-ch5-q3-sub1-rad',
          question: tex`Khi tính tích phân $I = \int \frac{x}{\sqrt[3]{2x + 1}}\,dx$ bằng phép đặt ẩn phụ $t = \sqrt[3]{2x + 1}$, biểu thức vi phân $dx$ theo $dt$ là gì?`,
          options: [
            tex`dx = 3t^2\,dt`,
            tex`dx = \frac{3}{2}t^2\,dt`,
            tex`dx = \frac{1}{3}t^2\,dt`,
            tex`dx = 2t^3\,dt`
          ],
          correctIndex: 1,
          explanation: tex`Từ $t = \sqrt[3]{2x + 1}$, lập phương hai vế được $t^3 = 2x + 1$. Lấy vi phân hai vế: $3t^2\,dt = 2\,dx \implies dx = \frac{3}{2}t^2\,dt$.`
        },
        {
          id: 'calc1-ch5-q4-sub1-exp',
          question: tex`Để tính $I = \int \frac{e^x}{e^{2x} + 1}\,dx$, phép đổi biến $t = e^x$ đưa tích phân về dạng nào?`,
          options: [
            tex`\int \frac{dt}{t^2 + 1} = \arctan(e^x) + C`,
            tex`\int \frac{t\,dt}{t^2 + 1} = \frac{1}{2}\ln(e^{2x} + 1) + C`,
            tex`\int \frac{dt}{2t + 1} = \frac{1}{2}\ln(2e^x + 1) + C`,
            tex`\int \frac{dt}{t(t^2 + 1)}`
          ],
          correctIndex: 0,
          explanation: tex`Đặt $t = e^x \implies dt = e^x\,dx$ và $e^{2x} = (e^x)^2 = t^2$. Thế vào được $\int \frac{dt}{t^2 + 1} = \arctan t + C = \arctan(e^x) + C$.`
        }
      ]
    },

    // =========================================================================
    // 3. ĐỔI BIẾN SỐ LOẠI 2: LƯỢNG GIÁC HÓA & HYPERBOLIC
    // =========================================================================
    {
      id: 'calc1-ch5-sub-type2-trig',
      kind: 'main',
      courseId: 'calc1',
      chapterId: 'calc1-ch5-indefinite-integrals',
      order: 3,
      universityTopic: 'Giải tích 1 — Đổi biến số loại 2 (Lượng giác hóa & Hyperbolic)',
      title: 'Đổi biến số Loại 2: Lượng giác hóa & Đổi biến Hyperbolic',
      shortTitle: 'Đổi biến loại 2 (Lượng giác hóa)',
      level: 'trung-binh',
      formulaLatex: tex`\int f(x)\,dx = \int f(\psi(t))\cdot \psi'(t)\,dt \qquad \big(x = \psi(t) \text{ đơn điệu, khả vi}\big)`,
      conditionsLatex: tex`a > 0; \quad \psi(t) \text{ có hàm ngược } t = \psi^{-1}(x) \text{ trên miền đang xét}`,
      plainLanguage: tex`Ngược lại với loại 1 (đặt $t$ theo $x$), ở loại 2 ta chủ động đặt $x$ bằng một hàm lượng giác hoặc hyperbolic theo $t$ (như $x = a\sin t$, $x = a\tan t$, $x = \frac{a}{\cos t}$). Mục đích duy nhất là dùng hằng đẳng thức lượng giác biến tổng/hiệu dưới dấu căn $\sqrt{a^2 \pm x^2}$ thành bình phương đúng để khai căn sạch sẽ!`,
      miniExampleLatex: tex`\sqrt{a^2 - x^2} \xrightarrow{x = a\sin t,\; t \in [-\frac{\pi}{2}, \frac{\pi}{2}]} \sqrt{a^2(1 - \sin^2 t)} = a\cos t`,
      miniExampleNote: tex`Chọn miền $t \in [-\frac{\pi}{2}, \frac{\pi}{2}]$ để $\cos t \ge 0$ (khai căn không vướng trị tuyệt đối) và tồn tại hàm ngược $t = \arcsin\frac{x}{a}$.`,
      variants: [
        {
          title: 'Dạng 1: Biểu thức chứa √(a² - x²) → Đặt x = a sin t',
          latex: tex`x = a\sin t, \quad t \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right] \implies dx = a\cos t\,dt, \quad \sqrt{a^2 - x^2} = a\cos t`,
          note: tex`Dựa trên $1 - \sin^2 t = \cos^2 t$. Khi trả biến: $t = \arcsin\frac{x}{a}$, $\sin t = \frac{x}{a}$ và $\cos t = \frac{\sqrt{a^2 - x^2}}{a}$.`
        },
        {
          title: 'Dạng 2: Biểu thức chứa √(a² + x²) hoặc (a² + x²)^k → Đặt x = a tan t',
          latex: tex`x = a\tan t, \quad t \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right) \implies dx = \frac{a}{\cos^2 t}\,dt, \quad \sqrt{a^2 + x^2} = \frac{a}{\cos t}`,
          note: tex`Dựa trên $1 + \tan^2 t = \frac{1}{\cos^2 t}$. Ngoài ra có thể đổi biến Hyperbolic $x = a\sinh t \implies dx = a\cosh t\,dt$ và $\sqrt{a^2 + x^2} = a\cosh t$ (cực nhanh vì $\cosh^2 t - \sinh^2 t = 1$!).`
        },
        {
          title: 'Dạng 3: Biểu thức chứa √(x² - a²) → Đặt x = a / cos t hoặc x = a cosh t',
          latex: tex`x = \frac{a}{\cos t} \implies dx = \frac{a\sin t}{\cos^2 t}\,dt, \quad \sqrt{x^2 - a^2} = a|\tan t| \quad \big(\text{hoặc } x = a\cosh t \text{ khi } x \ge a\big)`,
          note: tex`Dựa trên $\frac{1}{\cos^2 t} - 1 = \tan^2 t$, hoặc dùng hàm hyperbolic $x = a\cosh t$ ($t \ge 0$) cho $\sqrt{a^2\cosh^2 t - a^2} = a\sinh t$.`
        }
      ],
      patternRecognition: [
        tex`Tích phân chứa căn bậc hai dạng $\sqrt{a^2 - x^2}$, $\sqrt{a^2 + x^2}$, $\sqrt{x^2 - a^2}$ mà BÊN NGOÀI căn KHÔNG có thừa số $x$ bậc lẻ để đưa vào vi phân $d(x^2)$.`,
        tex`Mẫu số chứa lũy thừa bậc cao của tổng bình phương như $\frac{1}{(x^2 + a^2)^2}$ hoặc $\frac{1}{(x^2 + a^2)^{3/2}}$.`,
        tex`Tam thức bậc hai dưới căn $\sqrt{Ax^2 + Bx + C}$ sau khi hoàn thành bình phương đưa được về một trong 3 dạng chuẩn trên.`
      ],
      patternKeywords: [
        'doi bien loai 2',
        'luong giac hoa',
        'x = a sin t',
        'x = a tan t',
        'x = a sinh t',
        'can a binh tru x binh'
      ],
      examTips: [
        tex`Mẹo dựng **Tam giác vuông phụ** để trả biến $t$ về $x$ không bao giờ sai: Ví dụ $x = a\tan t \iff \tan t = \frac{x}{a} = \frac{\text{đối}}{\text{kề}}$, suy ra cạnh huyền là $\sqrt{x^2 + a^2}$, từ đó đọc ngay $\sin t = \frac{x}{\sqrt{x^2+a^2}}$ và $\cos t = \frac{a}{\sqrt{x^2+a^2}}$!`,
        tex`Trước khi vội đặt $x = a\sin t$, hãy liếc xem trên tử có chữ $x$ đi lẻ không: $\int x\sqrt{4 - x^2}\,dx$ chỉ cần đưa $x\,dx = -\frac{1}{2}d(4-x^2)$ giải trong 2 dòng, còn $\int \sqrt{4 - x^2}\,dx$ (không có $x$ ở ngoài) mới bắt buộc phải đặt $x = 2\sin t$!`,
        tex`Khi gặp $\sin 2t$ ở bước trả biến (từ nguyên hàm của $\cos^2 t$), nhớ bung $\sin 2t = 2\sin t\cos t$ (hoặc $\frac{2\tan t}{1+\tan^2 t}$) rồi mới thế $x$ vào.`
      ],
      classicMistakes: [
        tex`Đặt $x = a\sin t$ nhưng quên nhân $dx = a\cos t\,dt$ (bỏ sót cả cụm $a\cos t$ làm sai hoàn toàn bậc của $\cos t$).`,
        tex`Không ghi miền giới hạn $t \in [-\frac{\pi}{2}, \frac{\pi}{2}]$ (hoặc $(-\frac{\pi}{2}, \frac{\pi}{2})$) dẫn tới việc bỏ trị tuyệt đối $\sqrt{\cos^2 t} = \cos t$ bị thiếu căn cứ và không lấy được hàm ngược $\arcsin, \arctan$.`,
        tex`Viết sai $t = \arcsin x$ thay vì $t = \arcsin\frac{x}{a}$ khi hệ số $a \neq 1$ (ví dụ $x = 2\sin t \implies t = \arcsin\frac{x}{2}$, không phải $\arcsin x$!).`
      ],
      prerequisiteIds: [
        'pre-trig-fundamental',
        'pre-trig-power-reduction',
        'pre-trig-double-triple',
        'pre-trig-inverse',
        'pre-trig-hyperbolic',
        'pre-rad-nth-rules'
      ],
      relatedFormulaIds: [
        'calc1-ch5-sub-type1',
        'calc1-ch5-trig-integrals-weierstrass',
        'calc1-ch5-irrational-euler'
      ],
      workedExamples: [
        {
          id: 'calc1-ch5-ex5-sub2-circle',
          difficulty: 'trung-binh',
          title: 'Lượng giác hóa x = 2 sin t cho tích phân căn √(4 - x²)',
          problemStatement: tex`Tính tích phân bất định $I = \int \sqrt{4 - x^2}\,dx$ (với $|x| \le 2$).`,
          problemLatex: tex`I = \int \sqrt{4 - x^2}\,dx`,
          goalSummary: tex`Đặt $x = 2\sin t$ ($t \in [-\frac{\pi}{2}, \frac{\pi}{2}]$) để khử căn, dùng công thức hạ bậc tính $\int \cos^2 t\,dt$ rồi trả về biến $x$.`,
          finalAnswerLatex: tex`I = 2\arcsin\left(\frac{x}{2}\right) + \frac{x\sqrt{4 - x^2}}{2} + C`,
          steps: [
            {
              stepIndex: 1,
              title: 'Nhận diện cấu trúc căn √(a² - x²) với a = 2',
              actionTag: 'Nhận diện dạng chuẩn',
              latex: tex`I = \int \sqrt{\hlA{2^2} - \hlT{x^2}}\,dx \quad (|x| \le 2)`,
              transitionLabel: 'Đề bài xuất phát (4 = 2²)',
              explanation: tex`Biểu thức chứa $\sqrt{2^2 - x^2}$ và không có thừa số $x$ ở bên ngoài, đây là dấu hiệu chuẩn mực của phép lượng giác hóa $x = a\sin t$ với $a = 2$.`,
              narrationText: 'Ta viết số 4 thành 2 bình phương để nhận diện rõ dạng căn của a bình trừ x bình với a bằng 2. Vì bên ngoài căn không có chữ x nào nên ta dùng phép đổi biến lượng giác loại 2.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-sub-type2-trig',
                  role: 'primary',
                  whyUsed: 'Nhận diện Dạng 1: căn √(a² - x²) dùng phép thế x = a sin t.',
                  mappings: [
                    { symbolLatex: tex`a`, expressionLatex: tex`2`, note: 'Căn bậc hai của 4' },
                    { symbolLatex: tex`\sqrt{a^2 - x^2}`, expressionLatex: tex`\sqrt{2^2 - x^2}`, note: 'Căn thức cần khử' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Căn bậc hai của hằng số dương trừ đi $x^2$, đứng một mình.`,
                whyThisStep: tex`Chỉ có $1 - \sin^2 t = \cos^2 t$ (hoặc $1 - \cos^2 t = \sin^2 t$) mới gom được hiệu dưới dấu căn thành một bình phương đơn lẻ.`,
                pitfallToAvoid: tex`Xác định đúng $a = \sqrt{4} = 2$ chứ không phải $a = 4$!`
              }
            },
            {
              stepIndex: 2,
              title: 'Đặt x = 2 sin t kèm miền xác định của t',
              actionTag: 'Đặt biến lượng giác',
              latex: tex`\text{Đặt } \hlM{x = 2\sin t}, \quad t \in \hlA{\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]}`,
              transitionLabel: 'Chọn x = 2 sin t',
              explanation: tex`Trên đoạn $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, hàm $2\sin t$ tăng nghiêm ngặt quét hết $[-2, 2]$, đảm bảo $\cos t \ge 0$ và tồn tại hàm ngược $t = \arcsin\frac{x}{2}$.`,
              narrationText: 'Ta đặt x bằng 2 sin t với t thuộc đoạn từ trừ pi chia 2 đến pi chia 2, để đảm bảo cos t luôn không âm và phép đổi biến có hàm ngược arcsin.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-sub-type2-trig',
                  role: 'primary',
                  whyUsed: 'Thiết lập phép thế x = a sin t cùng miền đơn điệu chuẩn.',
                  mappings: [
                    { symbolLatex: tex`\psi(t)`, expressionLatex: tex`2\sin t`, note: 'Hàm đổi biến loại 2' }
                  ]
                },
                {
                  formulaId: 'pre-trig-inverse',
                  role: 'prerequisite',
                  whyUsed: 'Miền [-π/2, π/2] là tập giá trị chuẩn của hàm ngược arcsin.',
                  mappings: [
                    { symbolLatex: tex`\sin t = \frac{x}{2}`, expressionLatex: tex`t = \arcsin\frac{x}{2}`, note: 'Song ánh trên [-π/2, π/2]' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Điều kiện $|x| \le 2 \iff \left|\frac{x}{2}\right| \le 1$.`,
                whyThisStep: tex`Khóa chặt miền của $t$ ngay từ đầu giúp bước khai căn kế tiếp không bị vướng dấu giá trị tuyệt đối.`,
                pitfallToAvoid: tex`Đừng quên hệ số $2$ trước $\sin t$: nếu chỉ đặt $x = \sin t$ thì $4 - \sin^2 t$ không rút được nhân tử chung $4$!`
              }
            },
            {
              stepIndex: 3,
              title: 'Tính vi phân dx theo dt',
              actionTag: 'Lấy vi phân',
              latex: tex`\hlR{dx} = (2\sin t)'\,dt = \hlR{2\cos t\,dt}`,
              transitionLabel: 'Đạo hàm (2 sin t)\' = 2 cos t',
              explanation: tex`Đạo hàm của $\sin t$ là $\cos t$, do đó $dx = 2\cos t\,dt$.`,
              narrationText: 'Lấy vi phân hai vế, đạo hàm của 2 sin t là 2 cos t, vậy d x bằng 2 cos t nhân d t.',
              durationMs: 3600,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-trig-inv-hyp',
                  role: 'prerequisite',
                  whyUsed: 'Áp dụng công thức đạo hàm (sin t)\' = cos t.',
                  mappings: [
                    { symbolLatex: tex`(\sin t)'`, expressionLatex: tex`\cos t`, note: 'Đạo hàm hàm sin' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cần thay thế $dx$ trong tích phân gốc.`,
                whyThisStep: tex`Mỗi lần đổi biến là một lần bắt buộc phải đổi vi phân.`,
                pitfallToAvoid: tex`Nhầm dấu đạo hàm $(\sin t)' = +\cos t$ với nguyên hàm $\int \sin t\,dt = -\cos t$!`
              }
            },
            {
              stepIndex: 4,
              title: 'Rút gọn căn thức √(4 - x²) theo cos t',
              actionTag: 'Khai căn lượng giác',
              latex: tex`\sqrt{4 - x^2} = \sqrt{4 - 4\sin^2 t} = 2\sqrt{\hlA{1 - \sin^2 t}} = 2|\cos t| = \hlR{2\cos t}`,
              transitionLabel: 'Dùng 1 - sin²t = cos²t và cos t ≥ 0',
              explanation: tex`Đặt nhân tử chung $4$ ra ngoài căn thành $2$. Thay $1 - \sin^2 t = \cos^2 t$. Vì $t \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ nên $\cos t \ge 0$, suy ra $|\cos t| = \cos t$.`,
              narrationText: 'Thay x vào căn thức và rút số 4 ra ngoài căn thành 2. Nhờ hệ thức 1 trừ sin bình bằng cos bình và cos t không âm trên miền đã chọn, cả căn thức rút gọn đẹp thành 2 cos t.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-fundamental',
                  role: 'prerequisite',
                  whyUsed: 'Dùng hệ thức sin²t + cos²t = 1 ⇒ 1 - sin²t = cos²t.',
                  mappings: [
                    { symbolLatex: tex`1 - \sin^2 t`, expressionLatex: tex`\cos^2 t`, note: 'Đưa về bình phương đúng' }
                  ]
                },
                {
                  formulaId: 'pre-rad-nth-rules',
                  role: 'prerequisite',
                  whyUsed: 'Khai căn bậc hai √(A²) = |A| = A khi A ≥ 0.',
                  mappings: [
                    { symbolLatex: tex`\sqrt{\cos^2 t}`, expressionLatex: tex`|\cos t| = \cos t`, note: 'Do t ∈ [-π/2, π/2]' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hiệu hai số hạng dưới căn đã biến thành đơn thức $4\cos^2 t$.`,
                whyThisStep: tex`Đây chính là trái tim của phương pháp lượng giác hóa: đánh bay hoàn toàn dấu căn!`,
                pitfallToAvoid: tex`Quên khai căn hệ số $4$ (viết nhầm $4\cos t$ thay vì $2\cos t$).`
              }
            },
            {
              stepIndex: 5,
              title: 'Thế căn thức và dx vào tích phân',
              actionTag: 'Thế vào tích phân',
              latex: tex`I = \int (\hlA{2\cos t}) \cdot (\hlA{2\cos t\,dt}) = \hlR{4\int \cos^2 t\,dt}`,
              transitionLabel: 'Nhân (2 cos t)·(2 cos t dt)',
              explanation: tex`Nhân hai thừa số $2\cos t$ (từ căn thức) và $2\cos t\,dt$ (từ $dx$), ta được $4\int \cos^2 t\,dt$.`,
              narrationText: 'Thay cả căn thức bằng 2 cos t và d x bằng 2 cos t d t vào tích phân, nhân hai hệ số 2 lại ta được 4 nhân tích phân của cos bình phương t.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-sub-type2-trig',
                  role: 'primary',
                  whyUsed: 'Hoàn tất thế f(ψ(t))·ψ\'(t)dt vào tích phân.',
                  mappings: [
                    { symbolLatex: tex`f(\psi(t))`, expressionLatex: tex`2\cos t`, note: 'Giá trị của căn thức' },
                    { symbolLatex: tex`\psi'(t)\,dt`, expressionLatex: tex`2\cos t\,dt`, note: 'Vi phân dx' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Xuất hiện $\cos^2 t$ (lũy thừa bậc chẵn của hàm lượng giác).`,
                whyThisStep: tex`Đưa bài toán chứa căn vô tỉ về tích phân lượng giác bậc hai quen thuộc.`,
                pitfallToAvoid: tex`Hệ số trước tích phân là $2 \times 2 = 4$, rất nhiều bạn quên một số $2$ nên chỉ còn $2\int \cos^2 t\,dt$!`
              }
            },
            {
              stepIndex: 6,
              title: 'Hạ bậc cos²t bằng công thức góc nhân đôi',
              actionTag: 'Hạ bậc lượng giác',
              latex: tex`I = 4\int \hlR{\frac{1 + \cos 2t}{2}}\,dt = \hlR{2\int (1 + \cos 2t)\,dt}`,
              transitionLabel: 'Áp dụng cos²t = (1 + cos 2t)/2',
              explanation: tex`Áp dụng công thức hạ bậc $\cos^2 t = \frac{1 + \cos 2t}{2}$, rút gọn hệ số $\frac{4}{2} = 2$.`,
              narrationText: 'Để tính nguyên hàm của cos bình phương t, ta dùng công thức hạ bậc một cộng cos 2 t tất cả chia 2. Rút gọn 4 chia 2 bên ngoài còn 2.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-power-reduction',
                  role: 'prerequisite',
                  whyUsed: 'Hạ bậc lũy thừa chẵn cos²t về bậc nhất của cos 2t.',
                  mappings: [
                    { symbolLatex: tex`\cos^2 t`, expressionLatex: tex`\frac{1 + \cos 2t}{2}`, note: 'Cos hạ bậc mang dấu cộng' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$\cos^2 t$ hoặc $\sin^2 t$ đứng dưới dấu tích phân.`,
                whyThisStep: tex`Bảng nguyên hàm chỉ có nguyên hàm của $\cos(kt)$ bậc nhất, không có công thức trực tiếp cho $\cos^2 t$.`,
                pitfallToAvoid: tex`Nhầm dấu công thức hạ bậc: nhớ khẩu quyết "Cos cộng, Sin trừ" ($\cos^2 t = \frac{1+\cos 2t}{2}$, còn $\sin^2 t = \frac{1-\cos 2t}{2}$).`
              }
            },
            {
              stepIndex: 7,
              title: 'Lấy nguyên hàm theo biến t',
              actionTag: 'Lấy nguyên hàm',
              latex: tex`I = 2\left(\hlR{t} + \hlR{\frac{\sin 2t}{2}}\right) + C = \hlR{2t + \sin 2t + C}`,
              transitionLabel: 'Tính ∫ 1 dt = t và ∫ cos 2t dt = (sin 2t)/2',
              explanation: tex`Nguyên hàm của $1$ theo $t$ là $t$, nguyên hàm của $\cos 2t$ là $\frac{1}{2}\sin 2t$. Nhân phân phối số $2$ vào trong ngoặc được $2t + \sin 2t + C$.`,
              narrationText: 'Lấy nguyên hàm theo biến t, nguyên hàm của 1 là t, nguyên hàm của cos 2 t là sin 2 t chia 2. Nhân 2 vào trong ngoặc ta được 2 t cộng sin 2 t cộng C.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-differential-table',
                  role: 'related',
                  whyUsed: 'Nguyên hàm hàm bậc nhất ∫ cos(2t)dt = (1/2)sin(2t).',
                  mappings: [
                    { symbolLatex: tex`a`, expressionLatex: tex`2`, note: 'Chia cho hệ số góc 2 trước t' }
                  ]
                },
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Nguyên hàm của hằng số 1 và hàm cos.',
                  mappings: [
                    { symbolLatex: tex`\int 1\,dt`, expressionLatex: tex`t`, note: 'Theo biến t' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Góc trong $\cos(2t)$ có hệ số $2$.`,
                whyThisStep: tex`Nhớ chia cho $2$ khi lấy nguyên hàm của $\cos 2t$, nhờ đó khi nhân với $2$ ở ngoài thì vừa khéo triệt tiêu.`,
                pitfallToAvoid: tex`Rất nhiều bạn viết nhầm $\int 1\,dt = x$ (đang tích phân theo $dt$ thì nguyên hàm của $1$ phải là $t$!).`
              }
            },
            {
              stepIndex: 8,
              title: 'Bung sin 2t = 2 sin t cos t để chuẩn bị trả về biến x',
              actionTag: 'Biến đổi góc nhân đôi',
              latex: tex`I = 2t + \hlR{2\sin t\cos t} + C`,
              transitionLabel: 'Áp dụng sin 2t = 2 sin t cos t',
              explanation: tex`Đề bài cho thông tin về góc đơn $t$ ($\sin t = \frac{x}{2}$), nên ta tách $\sin 2t = 2\sin t\cos t$ để thế trực tiếp $\sin t$ và $\cos t$ theo $x$.`,
              narrationText: 'Để trả biến dễ dàng, ta dùng công thức nhân đôi tách sin 2 t thành 2 sin t nhân cos t.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-double-triple',
                  role: 'prerequisite',
                  whyUsed: 'Đưa góc 2t về góc đơn t bằng công thức sin 2t = 2 sin t cos t.',
                  mappings: [
                    { symbolLatex: tex`\sin 2t`, expressionLatex: tex`2\sin t\cos t`, note: 'Hạ góc từ 2t xuống t' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Trong kết quả có góc bội $2t$, còn phép đặt ban đầu ở góc đơn $t$.`,
                whyThisStep: tex`Nếu thay thẳng $t = \arcsin\frac{x}{2}$ vào $\sin 2t$ sẽ ra $\sin(2\arcsin\frac{x}{2})$ chưa rút gọn đại số!`,
                pitfallToAvoid: tex`Đừng để nguyên $\sin(2\arcsin\frac{x}{2})$ trong bài thi tự luận vì chưa tối giản.`
              }
            },
            {
              stepIndex: 9,
              title: 'Trả lại biến gốc x từ sin t = x/2 và cos t = √(4 - x²)/2',
              actionTag: 'Trả biến gốc',
              latex: tex`I = 2\hlA{\arcsin\left(\frac{x}{2}\right)} + 2 \cdot \hlA{\frac{x}{2}} \cdot \hlA{\frac{\sqrt{4 - x^2}}{2}} + C = \hlR{2\arcsin\left(\frac{x}{2}\right) + \frac{x\sqrt{4 - x^2}}{2} + C}`,
              transitionLabel: 'Thay t = arcsin(x/2), sin t = x/2, cos t = √(4-x²)/2',
              explanation: tex`Từ $x = 2\sin t$ ($t \in [-\frac{\pi}{2}, \frac{\pi}{2}]$) suy ra $\sin t = \frac{x}{2} \implies t = \arcsin\frac{x}{2}$, và từ Bước 4 có $2\cos t = \sqrt{4 - x^2} \implies \cos t = \frac{\sqrt{4 - x^2}}{2}$. Thay vào và rút gọn thừa số $2$.`,
              narrationText: 'Cuối cùng, từ x bằng 2 sin t ta suy ra sin t bằng x chia 2, t bằng arcsin của x chia 2, và cos t bằng căn bậc hai của 4 trừ x bình chia 2. Thế tất cả vào và rút gọn số 2, ta có đáp án hoàn chỉnh.',
              durationMs: 5000,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-sub-type2-trig',
                  role: 'primary',
                  whyUsed: 'Trả biến t ngược về x qua hàm lượng giác ngược và căn thức.',
                  mappings: [
                    { symbolLatex: tex`t`, expressionLatex: tex`\arcsin\left(\frac{x}{2}\right)`, note: 'Từ sin t = x/2' },
                    { symbolLatex: tex`\sin t`, expressionLatex: tex`\frac{x}{2}`, note: 'Từ phép đặt ban đầu' },
                    { symbolLatex: tex`\cos t`, expressionLatex: tex`\frac{\sqrt{4 - x^2}}{2}`, note: 'Từ hệ thức Bước 4' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mọi thành phần $t, \sin t, \cos t$ đều đã có biểu thức tương ứng theo $x$.`,
                whyThisStep: tex`Đây là công thức vàng xuất hiện lặp lại khi tính diện tích hình tròn bằng tích phân ở Chương 7!`,
                pitfallToAvoid: tex`Kiểm tra kỹ mẫu số: $2 \cdot \frac{x}{2} \cdot \frac{\sqrt{4-x^2}}{2} = \frac{x\sqrt{4-x^2}}{2}$ (một số $2$ bị triệt tiêu, còn lại một số $2$ dưới mẫu).`
              }
            }
          ]
        },
        {
          id: 'calc1-ch5-ex6-sub2-tan',
          difficulty: 'kho',
          title: 'Lượng giác hóa x = tan t cho mẫu bậc cao (x² + 1)²',
          problemStatement: tex`Tính tích phân bất định $I = \int \frac{dx}{(x^2 + 1)^2}$.`,
          problemLatex: tex`I = \int \frac{dx}{(x^2 + 1)^2}`,
          goalSummary: tex`Đặt $x = \tan t$ ($t \in (-\frac{\pi}{2}, \frac{\pi}{2})$), dùng $1 + \tan^2 t = \frac{1}{\cos^2 t}$ để khử mẫu bậc $4$, đưa về $\int \cos^2 t\,dt$ rồi trả biến.`,
          finalAnswerLatex: tex`I = \frac{1}{2}\arctan x + \frac{x}{2(x^2 + 1)} + C`,
          steps: [
            {
              stepIndex: 1,
              title: 'Nhận diện mẫu số dạng (x² + a²)² với a = 1',
              actionTag: 'Nhận diện dạng bài',
              latex: tex`I = \int \frac{dx}{(\hlT{x^2 + 1})^2}`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Mẫu số là bình phương của $x^2 + 1$ (vô nghiệm thực), tử số không có $x$. Phép thế $x = \tan t$ sẽ biến $x^2 + 1$ thành $\frac{1}{\cos^2 t}$ cực gọn.`,
              narrationText: 'Mẫu số của tích phân là bình phương của x bình cộng 1 và trên tử chỉ có hằng số 1. Đây là dạng kinh điển để dùng phép đổi biến lượng giác x bằng tan t.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-sub-type2-trig',
                  role: 'primary',
                  whyUsed: 'Nhận diện Dạng 2: biểu thức chứa (x² + a²)^k với a = 1 dùng x = tan t.',
                  mappings: [
                    { symbolLatex: tex`a`, expressionLatex: tex`1`, note: 'Hằng số a = 1' },
                    { symbolLatex: tex`a^2 + x^2`, expressionLatex: tex`1 + x^2`, note: 'Tổng hai bình phương' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mẫu số $(x^2 + a^2)^n$ với $n \ge 2$.`,
                whyThisStep: tex`Nếu $n = 1$ thì ra ngay $\arctan x$, nhưng khi $n = 2$ bảng nguyên hàm sơ cấp không có sẵn nên lượng giác hóa là con đường ngắn nhất.`,
                pitfallToAvoid: tex`Đừng cố tách phân thức $\frac{A}{x^2+1} + \frac{B}{(x^2+1)^2}$ vì bản thân $\frac{1}{(x^2+1)^2}$ đã là phân thức tối giản rồi!`
              }
            },
            {
              stepIndex: 2,
              title: 'Đặt x = tan t và tính vi phân dx',
              actionTag: 'Đặt ẩn phụ & Vi phân',
              latex: tex`\text{Đặt } \hlM{x = \tan t}, \; t \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right) \implies \hlR{dx = \frac{1}{\cos^2 t}\,dt}`,
              transitionLabel: 'Đặt x = tan t ⇒ dx = dt / cos²t',
              explanation: tex`Với $t \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$, hàm $\tan t$ quét toàn bộ $\mathbb{R}$ và có đạo hàm $(\tan t)' = \frac{1}{\cos^2 t}$.`,
              narrationText: 'Ta đặt x bằng tan t với t chạy trong khoảng mở từ trừ pi chia 2 đến pi chia 2. Lấy vi phân hai vế được d x bằng một trên cos bình phương t nhân d t.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-trig-inv-hyp',
                  role: 'prerequisite',
                  whyUsed: 'Áp dụng công thức đạo hàm (tan t)\' = 1 / cos²t.',
                  mappings: [
                    { symbolLatex: tex`(\tan t)'`, expressionLatex: tex`\frac{1}{\cos^2 t}`, note: 'Với cos t ≠ 0' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Khoảng mở $(-\frac{\pi}{2}, \frac{\pi}{2})$ (không lấy hai đầu mút vì tại đó $\cos t = 0$).`,
                whyThisStep: tex`Bảo đảm $t = \arctan x$ xác định duy nhất với mọi $x \in \mathbb{R}$.`,
                pitfallToAvoid: tex`Không dùng ngoặc vuông $[-\frac{\pi}{2}, \frac{\pi}{2}]$ cho $\tan t$ vì $\tan(\pm\frac{\pi}{2})$ không xác định!`
              }
            },
            {
              stepIndex: 3,
              title: 'Biến đổi mẫu số (x² + 1)² theo cos t',
              actionTag: 'Áp dụng hệ thức lượng giác',
              latex: tex`(x^2 + 1)^2 = (\hlA{\tan^2 t + 1})^2 = \left(\frac{1}{\cos^2 t}\right)^2 = \hlR{\frac{1}{\cos^4 t}}`,
              transitionLabel: 'Dùng 1 + tan²t = 1/cos²t',
              explanation: tex`Nhờ hệ thức $1 + \tan^2 t = \frac{1}{\cos^2 t}$, bình phương lên ta được mẫu số bằng $\frac{1}{\cos^4 t}$.`,
              narrationText: 'Thay x bằng tan t vào mẫu số, áp dụng hệ thức 1 cộng tan bình bằng một trên cos bình, bình phương lên ta thu được một trên cos mũ 4 của t.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-fundamental',
                  role: 'prerequisite',
                  whyUsed: 'Hệ thức lượng giác cơ bản 1 + tan²t = 1/cos²t.',
                  mappings: [
                    { symbolLatex: tex`1 + \tan^2 t`, expressionLatex: tex`\frac{1}{\cos^2 t}`, note: 'Rút gọn tổng thành đơn thức' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cả $dx$ lẫn mẫu số đều có dạng $\frac{1}{\cos^k t}$.`,
                whyThisStep: tex`Chuẩn bị triệt tiêu phân số tầng để đưa $\cos^2 t$ lên tử số.`,
                pitfallToAvoid: tex`Nhớ bình phương cả mẫu số: $(\cos^2 t)^2 = \cos^4 t$.`
              }
            },
            {
              stepIndex: 4,
              title: 'Thế vào tích phân và rút gọn phân thức tầng',
              actionTag: 'Thế & Triệt tiêu',
              latex: tex`I = \int \frac{\hlC{\frac{1}{\cos^2 t}}\,dt}{\frac{1}{\cos^4 t}} = \int \frac{\cos^4 t}{\cos^2 t}\,dt = \int \hlR{\cos^2 t}\,dt`,
              transitionLabel: 'Chia phân số = nhân nghịch đảo cos⁴t',
              explanation: tex`Chia cho $\frac{1}{\cos^4 t}$ tức là nhân với $\cos^4 t$. Triệt tiêu $\cos^2 t$, cả tích phân cồng kềnh biến thành $\int \cos^2 t\,dt$!`,
              narrationText: 'Thế d x và mẫu số vào tích phân, chia cho một trên cos mũ 4 tức là nhân với cos mũ 4. Triệt tiêu cos bình phương, tích phân rút gọn bất ngờ chỉ còn tích phân của cos bình phương t.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-muldiv',
                  role: 'prerequisite',
                  whyUsed: 'Chia hai phân số bằng cách nhân với phân số nghịch đảo.',
                  mappings: [
                    { symbolLatex: tex`\frac{A/B}{C/D}`, expressionLatex: tex`\frac{1}{\cos^2 t} \cdot \cos^4 t = \cos^2 t`, note: 'Rút gọn lũy thừa cos t' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Sự triệt tiêu ngoạn mục giữa $dx = \frac{dt}{\cos^2 t}$ và mẫu $\frac{1}{\cos^4 t}$.`,
                whyThisStep: tex`Biến phân thức bậc $4$ dưới mẫu thành hàm lượng giác không mẫu số.`,
                pitfallToAvoid: tex`Nếu quên thay $dx = \frac{dt}{\cos^2 t}$ thì sẽ ra nhầm $\int \cos^4 t\,dt$ vất vả hơn rất nhiều!`
              }
            },
            {
              stepIndex: 5,
              title: 'Hạ bậc cos²t',
              actionTag: 'Hạ bậc lượng giác',
              latex: tex`I = \int \hlR{\frac{1 + \cos 2t}{2}}\,dt = \frac{1}{2}\int (1 + \cos 2t)\,dt`,
              transitionLabel: 'Áp dụng cos²t = (1 + cos 2t)/2',
              explanation: tex`Dùng công thức hạ bậc $\cos^2 t = \frac{1 + \cos 2t}{2}$ và đưa hằng số $\frac{1}{2}$ ra ngoài dấu tích phân.`,
              narrationText: 'Tiếp tục dùng công thức hạ bậc quen thuộc, ta thay cos bình phương t bằng một cộng cos 2 t chia 2 và đưa một phần hai ra trước dấu tích phân.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-power-reduction',
                  role: 'prerequisite',
                  whyUsed: 'Hạ bậc cos²t xuống bậc nhất theo cos 2t.',
                  mappings: [
                    { symbolLatex: tex`\cos^2 t`, expressionLatex: tex`\frac{1 + \cos 2t}{2}`, note: 'Công thức hạ bậc' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tích phân $\int \cos^2 t\,dt$.`,
                whyThisStep: tex`Đưa về dạng tổng hai nguyên hàm sơ cấp.`,
                pitfallToAvoid: tex`Đừng quên thừa số $\frac{1}{2}$ của công thức hạ bậc.`
              }
            },
            {
              stepIndex: 6,
              title: 'Lấy nguyên hàm theo biến t',
              actionTag: 'Lấy nguyên hàm',
              latex: tex`I = \frac{1}{2}\left(\hlR{t + \frac{\sin 2t}{2}}\right) + C = \hlR{\frac{t}{2} + \frac{\sin 2t}{4} + C}`,
              transitionLabel: 'Lấy nguyên hàm từng hạng tử',
              explanation: tex`Lấy nguyên hàm được $\frac{1}{2}\left(t + \frac{\sin 2t}{2}\right) + C$, nhân $\frac{1}{2}$ vào được $\frac{t}{2} + \frac{\sin 2t}{4} + C$.`,
              narrationText: 'Lấy nguyên hàm theo biến t và nhân phân phối một phần hai vào trong ngoặc, ta được t chia 2 cộng sin 2 t chia 4 cộng C.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Nguyên hàm của 1 và cos 2t.',
                  mappings: [
                    { symbolLatex: tex`\int \cos 2t\,dt`, expressionLatex: tex`\frac{\sin 2t}{2}`, note: 'Chia hệ số góc 2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cần đổi $\sin 2t$ về $\tan t$ vì phép đặt ban đầu là $x = \tan t$.`,
                whyThisStep: tex`Hoàn thành phần tích phân theo $t$ trước khi biến đổi lượng giác trả biến.`,
                pitfallToAvoid: tex`Chú ý mẫu số của $\sin 2t$ là $2 \times 2 = 4$.`
              }
            },
            {
              stepIndex: 7,
              title: 'Biểu diễn sin 2t trực tiếp theo tan t',
              actionTag: 'Biến đổi lượng giác',
              latex: tex`I = \frac{t}{2} + \frac{1}{4} \cdot \hlR{\frac{2\tan t}{1 + \tan^2 t}} + C = \frac{t}{2} + \hlR{\frac{\tan t}{2(1 + \tan^2 t)}} + C`,
              transitionLabel: 'Dùng sin 2t = 2 tan t / (1 + tan²t)',
              explanation: tex`Ta có $\sin 2t = 2\sin t\cos t = \frac{2\sin t\cos t}{\sin^2 t + \cos^2 t} = \frac{2\tan t}{1 + \tan^2 t}$. Rút gọn $\frac{2}{4} = \frac{1}{2}$.`,
              narrationText: 'Vì ta đặt x bằng tan t nên ta biểu diễn sin 2 t theo tan t bằng công thức 2 tan t chia cho 1 cộng tan bình phương t, rồi rút gọn 2 phần 4 thành 1 phần 2.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-half-angle-t',
                  role: 'prerequisite',
                  whyUsed: 'Công thức biểu diễn sin của góc gấp đôi qua tan của nửa góc đó: sin 2t = 2 tan t / (1 + tan²t).',
                  mappings: [
                    { symbolLatex: tex`\sin 2t`, expressionLatex: tex`\frac{2\tan t}{1 + \tan^2 t}`, note: 'Áp dụng với nửa góc là t' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đang biết $\tan t = x$ và cần tính $\sin 2t$.`,
                whyThisStep: tex`Công thức $\sin 2t = \frac{2\tan t}{1 + \tan^2 t}$ giúp thế trực tiếp $\tan t = x$ trong 1 giây mà không phải qua trung gian căn thức!`,
                pitfallToAvoid: tex`Nhầm mẫu số $1 + \tan^2 t$ thành $1 - \tan^2 t$ (mẫu $1 - \tan^2 t$ là của $\tan 2t$, còn $\sin 2t$ và $\cos 2t$ luôn có mẫu $1 + \tan^2 t$!).`
              }
            },
            {
              stepIndex: 8,
              title: 'Trả lại biến gốc x từ t = arctan x và tan t = x',
              actionTag: 'Trả biến gốc',
              latex: tex`I = \hlR{\frac{1}{2}\arctan x + \frac{x}{2(x^2 + 1)} + C}`,
              transitionLabel: 'Thay t = arctan x và tan t = x',
              explanation: tex`Từ $x = \tan t$ với $t \in (-\frac{\pi}{2}, \frac{\pi}{2})$ suy ra $t = \arctan x$. Thay vào biểu thức ta được kết quả cuối cùng gọn đẹp.`,
              narrationText: 'Cuối cùng, thay t bằng arctan x và tan t bằng x, ta thu được kết quả một phần hai arctan x cộng với x chia cho 2 lần x bình cộng 1, cộng hằng số C.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-sub-type2-trig',
                  role: 'primary',
                  whyUsed: 'Trả biến lượng giác t về biến đại số x.',
                  mappings: [
                    { symbolLatex: tex`t`, expressionLatex: tex`\arctan x`, note: 'Hàm ngược của x = tan t' },
                    { symbolLatex: tex`\tan t`, expressionLatex: tex`x`, note: 'Biến gốc x' }
                  ]
                },
                {
                  formulaId: 'pre-trig-inverse',
                  role: 'prerequisite',
                  whyUsed: 'Định nghĩa hàm ngược arctan x trên (-π/2, π/2).',
                  mappings: [
                    { symbolLatex: tex`\tan t = x`, expressionLatex: tex`t = \arctan x`, note: 'Đảo hàm tan' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mọi chữ $t$ đã được thay sạch bằng $x$.`,
                whyThisStep: tex`Đây đồng thời là công thức truy hồi nền tảng dùng để tính mọi tích phân phân thức mẫu vô nghiệm bội cao $\int \frac{dx}{(x^2+a^2)^n}$.`,
                pitfallToAvoid: tex`Kiểm tra nhanh bằng đạo hàm: $\frac{1}{2(x^2+1)} + \frac{(x^2+1)-2x^2}{2(x^2+1)^2} = \frac{1}{(x^2+1)^2}$ — chuẩn xác 100%!`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'calc1-ch5-q5-sub2-choice',
          question: tex`Để khử căn trong tích phân $I = \int \frac{\sqrt{x^2 - 9}}{x}\,dx$ (với $x \ge 3$), phép đổi biến lượng giác hoặc hyperbolic nào sau đây là PHÙ HỢP NHẤT?`,
          options: [
            tex`x = 3\sin t`,
            tex`x = 3\tan t`,
            tex`x = \frac{3}{\cos t} \text{ (hoặc } x = 3\cosh t\text{)}`,
            tex`x = 9\sin t`
          ],
          correctIndex: 2,
          explanation: tex`Căn có dạng $\sqrt{x^2 - a^2}$ với $a = 3$. Nếu đặt $x = 3\sin t$ thì $x^2 - 9 = 9(\sin^2 t - 1) \le 0$ (âm trong căn!). Phải đặt $x = \frac{3}{\cos t}$ để $\frac{9}{\cos^2 t} - 9 = 9\tan^2 t$, hoặc đặt $x = 3\cosh t$ ($t \ge 0$) để $9\cosh^2 t - 9 = 9\sinh^2 t$.`
        },
        {
          id: 'calc1-ch5-q6-sub2-dx',
          question: tex`Khi đổi biến $x = 5\tan t$ với $t \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ cho tích phân chứa $\sqrt{25 + x^2}$, cặp biểu thức $(dx,\; \sqrt{25 + x^2})$ bằng gì?`,
          options: [
            tex`dx = \frac{5}{\cos^2 t}\,dt \text{ và } \sqrt{25 + x^2} = \frac{5}{\cos t}`,
            tex`dx = 5\cos t\,dt \text{ và } \sqrt{25 + x^2} = 5\cos t`,
            tex`dx = \frac{1}{\cos^2 t}\,dt \text{ và } \sqrt{25 + x^2} = \frac{25}{\cos t}`,
            tex`dx = \frac{5}{\cos^2 t}\,dt \text{ và } \sqrt{25 + x^2} = \frac{5}{\cos^2 t}`
          ],
          correctIndex: 0,
          explanation: tex`Từ $x = 5\tan t \implies dx = \frac{5}{\cos^2 t}\,dt$. Đồng thời $\sqrt{25 + 25\tan^2 t} = 5\sqrt{1 + \tan^2 t} = 5\sqrt{\frac{1}{\cos^2 t}} = \frac{5}{\cos t}$ vì $\cos t > 0$ trên $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$.`
        }
      ]
    },

    // =========================================================================
    // 4. TÍCH PHÂN TỪNG PHẦN: LIATE, MÚA CỘT DI & LẶP VÒNG
    // =========================================================================
    {
      id: 'calc1-ch5-ibp-liate-di',
      kind: 'main',
      courseId: 'calc1',
      chapterId: 'calc1-ch5-indefinite-integrals',
      order: 4,
      universityTopic: 'Giải tích 1 — Tích phân từng phần (LIATE, Bảng DI & Lặp vòng)',
      title: 'Tích phân từng phần: Quy tắc LIATE, Bảng Múa cột (DI) & Lặp vòng',
      shortTitle: 'Từng phần (LIATE & Múa cột DI)',
      level: 'trung-binh',
      formulaLatex: tex`\int u\,dv = u\cdot v - \int v\,du`,
      conditionsLatex: tex`u = u(x),\; v = v(x) \text{ có đạo hàm liên tục}`,
      plainLanguage: tex`Khi dưới dấu tích phân là tích của hai họ hàm "khác dòng máu" không liên quan đạo hàm của nhau (như đa thức nhân mũ $x^2 e^x$, đa thức nhân lượng giác $x\sin x$, hoặc logarit $\ln x$), ta chia đôi biểu thức thành $u$ (đem lấy đạo hàm cho đơn giản đi) và $dv$ (đem lấy nguyên hàm thành $v$). Thứ tự chọn $u$ luôn tuân theo thần chú **LIATE** (Nhất Lô – Nhì Ngược – Tam Đa – Tứ Lượng – Ngũ Mũ)!`,
      miniExampleLatex: tex`\int \ln x\,dx \xrightarrow{u = \ln x,\; dv = dx} x\ln x - \int x\cdot\frac{1}{x}\,dx = x\ln x - x + C`,
      miniExampleNote: tex`Dù $\ln x$ đứng một mình, ta coi $dv = 1\,dx$ để từng phần khử sạch $\ln x$ nhờ $(\ln x)' = \frac{1}{x}$.`,
      variants: [
        {
          title: 'Quy tắc ưu tiên chọn u theo thần chú LIATE ("Nhất Lô, Nhì Ngược, Tam Đa, Tứ Lượng, Ngũ Mũ")',
          latex: tex`\underbrace{\mathbf{L}\text{og}}_{\ln x,\;\log_a x} \succ \underbrace{\mathbf{I}\text{nverse trig}}_{\arcsin x,\;\arctan x} \succ \underbrace{\mathbf{A}\text{lgebraic}}_{P_n(x)} \succ \underbrace{\mathbf{T}\text{rig}}_{\sin kx,\;\cos kx} \succ \underbrace{\mathbf{E}\text{xponential}}_{e^{kx},\;a^x}`,
          note: tex`Hàm nào xuất hiện TRƯỚC trong dãy LIATE thì chọn làm $u$; phần toàn bộ còn lại kèm $dx$ chính là $dv$.`
        },
        {
          title: 'Phương pháp Bảng Múa cột (DI / Tabular Method) cho Đa thức × (Mũ hoặc Lượng giác)',
          latex: tex`\int P_n(x) g(x)\,dx = +P_n(x)G_1(x) - P_n'(x)G_2(x) + P_n''(x)G_3(x) - \cdots + C`,
          note: tex`Kẻ 2 cột: Cột D lấy đạo hàm liên tiếp $P_n(x)$ tới $0$; Cột I lấy nguyên hàm liên tiếp $g(x)$ thành $G_1, G_2, \dots$; gán dấu đan xen $+, -, +, -$ rồi nhân chéo hàng $k$ của D với hàng $k+1$ của I!`
        },
        {
          title: 'Tích phân từng phần lặp vòng (Hàm mũ × Lượng giác)',
          latex: tex`I = \int e^{ax}\cos(bx)\,dx = \frac{e^{ax}\big(a\cos bx + b\sin bx\big)}{a^2 + b^2} + C`,
          note: tex`Từng phần 2 lần liên tiếp (giữ nguyên cách chọn $u$ ở cả 2 lần!) sẽ làm xuất hiện lại $- \frac{b^2}{a^2}I$ ở vế phải; chuyển vế giải phương trình bậc nhất tìm $I$.`
        }
      ],
      patternRecognition: [
        tex`Tích của đa thức $P(x)$ với hàm mũ $e^{ax}$ hoặc hàm lượng giác $\sin(bx), \cos(bx)$ (dùng ngay bảng múa cột DI nếu bậc đa thức $\ge 2$).`,
        tex`Tích của đa thức $P(x)$ với hàm logarit $\ln x$ hoặc hàm lượng giác ngược $\arcsin x, \arctan x$ (chọn $u = \ln x$ hoặc $\arctan x$, $dv = P(x)\,dx$ — KHÔNG dùng múa cột đến $0$ vì $\ln x$ đạo hàm không về $0$).`,
        tex`Tích của hàm mũ $e^{ax}$ với hàm lượng giác $\sin(bx)$ hoặc $\cos(bx)$ (dạng lặp vòng kinh điển).`
      ],
      patternKeywords: [
        'tich phan tung phan',
        'quy tac LIATE',
        'nhat lo nhi da tam luong tu mu',
        'mua cot DI',
        'tabular method',
        'tung phan lap vong'
      ],
      examTips: [
        tex`Trong phòng thi tự luận, bạn có thể nháp bảng múa cột DI ngoài giấy nháp trong 10 giây để biết chắc chắn đáp số, hoặc trình bày trực tiếp công thức từng phần lặp mà không sợ sai dấu trừ lồng nhau!`,
        tex`Mẹo chọn hằng số thông minh khi tính $v = \int dv$: Ví dụ gặp $\int x\arctan x\,dx$, chọn $u = \arctan x \Rightarrow du = \frac{dx}{1+x^2}$, còn $dv = x\,dx$ thay vì chọn $v = \frac{x^2}{2}$, ta có thể chọn nguyên hàm $v = \frac{x^2 + 1}{2}$ để $\int v\,du = \frac{1}{2}\int \frac{x^2+1}{1+x^2}\,dx = \frac{1}{2}\int 1\,dx$ rút gọn trong chớp mắt!`,
        tex`Ở bài tích phân lặp vòng $\int e^{ax}\cos(bx)\,dx$, đã chọn $u = e^{ax}$ ở lần 1 thì lần 2 BẮT BUỘC vẫn phải chọn $u = e^{ax}$ (nếu lần 2 đảo ngược chọn $u = \sin(bx)$ thì hai vế sẽ rút gọn ra $I = I \iff 0 = 0$ công cốc!).`
      ],
      classicMistakes: [
        tex`Chọn ngược thứ tự LIATE trong bài $\int x\ln x\,dx$: chọn sai $u = x, dv = \ln x\,dx$ làm bài toán ngày càng phình to thay vì chọn $u = \ln x, dv = x\,dx$.`,
        tex`Trong phương pháp múa cột DI, nhân ngang cùng hàng thay vì **nhân chéo xuống 1 hàng** (hàng $0$ của cột D phải nhân với hàng $1$ của cột I là nguyên hàm lần thứ nhất!), hoặc quên đan dấu $+, -, +, -$.`,
        tex`Ở bài lặp vòng $I = \dots - (\dots + I)$, khi phá ngoặc trước dấu trừ quên đổi $+I$ thành $-I$, dẫn tới $I - I = 0$ vô lý!`
      ],
      prerequisiteIds: [
        'pre-deriv-rules',
        'pre-int-basic-table',
        'pre-arith-sign-add',
        'pre-alg-distribute-factor',
        'pre-alg-transpose'
      ],
      relatedFormulaIds: [
        'calc1-ch5-differential-table',
        'calc1-ch6-sub-ibp-definite'
      ],
      workedExamples: [
        {
          id: 'calc1-ch5-ex7-ibp-di',
          difficulty: 'trung-binh',
          title: 'Phương pháp Bảng Múa cột (DI) cho Đa thức bậc hai nhân Hàm mũ',
          problemStatement: tex`Tính tích phân bất định $I = \int (x^2 + 2x)e^x\,dx$.`,
          problemLatex: tex`I = \int (x^2 + 2x)e^x\,dx`,
          goalSummary: tex`Áp dụng thứ tự LIATE chọn cột đạo hàm $D$ là $x^2 + 2x$ và cột nguyên hàm $I$ là $e^x$, dùng quy tắc nhân chéo đan dấu của phương pháp múa cột DI.`,
          finalAnswerLatex: tex`I = x^2 e^x + C`,
          steps: [
            {
              stepIndex: 1,
              title: 'Phân loại hai hàm theo quy tắc ưu tiên LIATE',
              actionTag: 'Phân tích LIATE',
              latex: tex`I = \int \underbrace{\hlT{(x^2 + 2x)}}_{\mathbf{A}\text{ (Đa thức)}} \cdot \underbrace{\hlA{e^x\,dx}}_{\mathbf{E}\text{ (Hàm mũ)}}`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Trong dãy **LIATE**, hàm đại số/đa thức (**A**: $x^2 + 2x$) đứng trước hàm mũ (**E**: $e^x$). Hơn nữa đa thức bậc $2$ đạo hàm $3$ lần sẽ về $0$, rất lý tưởng để dùng bảng múa cột DI.`,
              narrationText: 'Theo quy tắc LIATE, đa thức x bình phương cộng 2 x đứng trước hàm mũ e mũ x. Vì đa thức bậc hai lấy đạo hàm liên tiếp sẽ về 0, ta dùng phương pháp bảng múa cột D I.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-ibp-liate-di',
                  role: 'primary',
                  whyUsed: 'Chọn u theo thứ tự ưu tiên LIATE (A đứng trước E) và kích hoạt bảng DI.',
                  mappings: [
                    { symbolLatex: tex`u = P_n(x)`, expressionLatex: tex`x^2 + 2x`, note: 'Cột đạo hàm D' },
                    { symbolLatex: tex`dv = g(x)\,dx`, expressionLatex: tex`e^x\,dx`, note: 'Cột nguyên hàm I' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đa thức bậc $n \ge 2$ nhân với $e^{kx}$, $\sin(kx)$ hoặc $\cos(kx)$.`,
                whyThisStep: tex`Nếu viết từng phần truyền thống sẽ phải làm lặp 2 lần rất dễ nhầm dấu trừ lồng nhau; bảng DI giải gọn trong 1 lượt.`,
                pitfallToAvoid: tex`Không dùng múa cột đến $0$ cho $x^2 \ln x$ vì $(\ln x)' = \frac{1}{x}$ không bao giờ đạo hàm về $0$!`
              }
            },
            {
              stepIndex: 2,
              title: 'Lập cột Đạo hàm (D) liên tiếp của x² + 2x cho đến 0',
              actionTag: 'Lập cột D (Đạo hàm)',
              latex: tex`D_0 = \hlA{x^2 + 2x} \xrightarrow{d/dx} D_1 = \hlR{2x + 2} \xrightarrow{d/dx} D_2 = \hlR{2} \xrightarrow{d/dx} D_3 = \hlR{0}`,
              transitionLabel: 'Lấy đạo hàm liên tiếp tới 0',
              explanation: tex`Ta lấy đạo hàm lần lượt: $(x^2 + 2x)' = 2x + 2$; $(2x + 2)' = 2$; và $(2)' = 0$ (dừng bảng tại số $0$).`,
              narrationText: 'Ở cột đạo hàm D, xuất phát từ x bình cộng 2 x, đạo hàm lần một được 2 x cộng 2, đạo hàm lần hai được 2, và đạo hàm lần ba bằng 0 thì dừng lại.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-power-rad',
                  role: 'prerequisite',
                  whyUsed: 'Tính đạo hàm liên tiếp của đa thức bậc hai.',
                  mappings: [
                    { symbolLatex: tex`(x^2 + 2x)'`, expressionLatex: tex`2x + 2`, note: 'Hàng D₁' },
                    { symbolLatex: tex`(2x + 2)'`, expressionLatex: tex`2`, note: 'Hàng D₂' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Bậc của đa thức giảm dần $2 \to 1 \to 0 \to \text{số } 0$.`,
                whyThisStep: tex`Khi dòng cuối cùng của cột D bằng $0$, tích phân dư cuối cùng $\int 0\cdot e^x\,dx = 0$ tự động triệt tiêu!`,
                pitfallToAvoid: tex`Đạo hàm cẩn thận hệ số tự do: $(2x + 2)' = 2$, đừng viết nhầm thành $2x$!`
              }
            },
            {
              stepIndex: 3,
              title: 'Lập cột Nguyên hàm (I) liên tiếp của e^x tương ứng',
              actionTag: 'Lập cột I (Nguyên hàm)',
              latex: tex`I_0 = e^x \xrightarrow{\int} I_1 = \hlR{e^x} \xrightarrow{\int} I_2 = \hlR{e^x} \xrightarrow{\int} I_3 = \hlR{e^x}`,
              transitionLabel: 'Lấy nguyên hàm 3 lần tương ứng',
              explanation: tex`Cột D có 4 dòng ($D_0 \to D_3$) thì cột I cũng lấy nguyên hàm đủ 3 bước tới $I_3$. Vì $\int e^x\,dx = e^x$ nên mọi dòng của cột I đều là $e^x$.`,
              narrationText: 'Ở cột nguyên hàm I, tương ứng với 3 bước đạo hàm, ta lấy nguyên hàm 3 lần liên tiếp của e mũ x. Vì nguyên hàm của e mũ x vẫn là e mũ x nên cả 4 dòng đều là e mũ x.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Nguyên hàm cơ bản ∫ e^x dx = e^x.',
                  mappings: [
                    { symbolLatex: tex`\int e^x\,dx`, expressionLatex: tex`e^x`, note: 'Bất biến qua phép nguyên hàm' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Số lần lấy nguyên hàm bằng đúng số lần lấy đạo hàm ở cột D.`,
                whyThisStep: tex`Chuẩn bị đủ các cặp $I_1, I_2, I_3$ để ghép chéo với $D_0, D_1, D_2$.`,
                pitfallToAvoid: tex`Nếu hàm mũ là $e^{2x}$, nhớ mỗi lần xuống dòng ở cột I phải chia thêm cho $2$ ($\frac{1}{2}e^{2x} \to \frac{1}{4}e^{2x} \to \frac{1}{8}e^{2x}$)!`
              }
            },
            {
              stepIndex: 4,
              title: 'Ghép tích đường chéo kèm dấu đan xen (+, -, +)',
              actionTag: 'Nhân chéo bảng DI',
              latex: tex`I = \hlR{+(x^2 + 2x)e^x} \hlM{- (2x + 2)e^x} + \hlR{2e^x} + C`,
              transitionLabel: '+D₀·I₁ - D₁·I₂ + D₂·I₃',
              explanation: tex`Gán dấu $+, -, +$ cho $D_0, D_1, D_2$ rồi nhân chéo xuống 1 dòng của cột I: $+D_0 I_1 - D_1 I_2 + D_2 I_3 + C$.`,
              narrationText: 'Áp dụng quy tắc nhân chéo đan dấu cộng, trừ, cộng: lấy dòng 0 cột D nhân dòng 1 cột I mang dấu cộng, trừ đi dòng 1 cột D nhân dòng 2 cột I, rồi cộng với dòng 2 cột D nhân dòng 3 cột I, cộng C.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-ibp-liate-di',
                  role: 'primary',
                  whyUsed: 'Công thức khai triển bảng múa cột DI: +P·G₁ - P\'·G₂ + P\'\'·G₃ + C.',
                  mappings: [
                    { symbolLatex: tex`+P_n G_1`, expressionLatex: tex`+(x^2 + 2x)e^x`, note: 'Đường chéo thứ nhất (+)' },
                    { symbolLatex: tex`-P_n' G_2`, expressionLatex: tex`-(2x + 2)e^x`, note: 'Đường chéo thứ hai (-)' },
                    { symbolLatex: tex`+P_n'' G_3`, expressionLatex: tex`+2e^x`, note: 'Đường chéo thứ ba (+)' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Luôn bắt đầu bằng dấu $+$ ở dòng đầu tiên $D_0$, sau đó đổi dấu luân phiên.`,
                whyThisStep: tex`Dấu trừ ở dòng thứ hai xuất phát chính xác từ dấu trừ trong công thức $uv - \int v\,du$!`,
                pitfallToAvoid: tex`Phải đóng mở ngoặc tròn cho $(2x + 2)$ đứng sau dấu trừ: viết sai $-2x + 2e^x$ không ngoặc là sai dấu số hạng cuối!`
              }
            },
            {
              stepIndex: 5,
              title: 'Đặt nhân tử chung e^x ra ngoài ngoặc vuông',
              actionTag: 'Đặt nhân tử chung',
              latex: tex`I = \hlA{e^x}\Big[(x^2 + 2x) \hlT{- (2x + 2)} + 2\Big] + C`,
              transitionLabel: 'Nhóm nhân tử chung e^x',
              explanation: tex`Cả ba hạng tử đều chứa thừa số $e^x$, ta đặt $e^x$ ra ngoài để gom phần đa thức vào chung một ngoặc vuông.`,
              narrationText: 'Ta đặt thừa số chung e mũ x ra ngoài ngoặc vuông để thu gọn các đa thức bên trong.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Đặt nhân tử chung A·e^x - B·e^x + D·e^x = e^x(A - B + D).',
                  mappings: [
                    { symbolLatex: tex`e^x`, expressionLatex: tex`e^x`, note: 'Nhân tử chung của 3 số hạng' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mọi số hạng sau từng phần với hàm mũ đều có chung $e^x$.`,
                whyThisStep: tex`Giúp thu gọn các hạng tử đồng dạng theo lũy thừa của $x$ không bị rối mắt.`,
                pitfallToAvoid: tex`Hằng số $+ C$ đứng tách biệt ở cuối, KHÔNG nằm bên trong ngoặc nhân với $e^x$!`
              }
            },
            {
              stepIndex: 6,
              title: 'Phá ngoặc tròn trước dấu trừ và đối chiếu các số hạng',
              actionTag: 'Phá ngoặc đổi dấu',
              latex: tex`I = e^x\Big[x^2 + \hlC{2x} \hlC{- 2x} \hlC{- 2} + \hlC{2}\Big] + C`,
              transitionLabel: 'Phá -(2x + 2) = -2x - 2',
              explanation: tex`Phá ngoặc trước dấu trừ: $-(2x + 2) = -2x - 2$. Ta thấy $+2x - 2x = 0$ và $-2 + 2 = 0$ triệt tiêu hoàn toàn!`,
              narrationText: 'Phá ngoặc tròn có dấu trừ đằng trước, trừ của 2 x cộng 2 thành trừ 2 x trừ 2. Khi đó cộng 2 x với trừ 2 x triệt tiêu, trừ 2 với cộng 2 cũng triệt tiêu sạch sẽ.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Quy tắc phá ngoặc có dấu trừ đằng trước: phải đổi dấu mọi số hạng bên trong.',
                  mappings: [
                    { symbolLatex: tex`-(a + b)`, expressionLatex: tex`-(2x + 2) = -2x - 2`, note: 'Đổi cả hai dấu + thành -' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dấu trừ đứng ngay trước ngoặc tròn $(2x + 2)$.`,
                whyThisStep: tex`Bước nhỏ này cứu 90% lỗi sai dấu đáng tiếc khi rút gọn kết quả từng phần.`,
                pitfallToAvoid: tex`Nếu quên đổi dấu số $+2$ thành $-2$, bạn sẽ ra nhầm $(x^2 + 4)e^x + C$!`
              }
            },
            {
              stepIndex: 7,
              title: 'Viết kết quả tối giản cuối cùng',
              actionTag: 'Hoàn tất đáp án',
              latex: tex`I = \hlR{x^2 e^x + C}`,
              transitionLabel: 'Thu gọn biểu thức trong ngoặc',
              explanation: tex`Trong ngoặc vuông chỉ còn duy nhất $x^2$, nên $I = x^2 e^x + C$. Thử lại bằng đạo hàm tích: $(x^2 e^x)' = 2x e^x + x^2 e^x = (x^2 + 2x)e^x$ khớp tuyệt đối!`,
              narrationText: 'Thu gọn biểu thức trong ngoặc vuông chỉ còn x bình phương, ta nhận được đáp án vô cùng gọn đẹp là x bình phương nhân e mũ x cộng C.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-rules',
                  role: 'prerequisite',
                  whyUsed: 'Kiểm chứng ngược bằng đạo hàm của tích (u·v)\' = u\'v + uv\'.',
                  mappings: [
                    { symbolLatex: tex`(x^2 e^x)'`, expressionLatex: tex`2x e^x + x^2 e^x = (x^2 + 2x)e^x`, note: 'Khớp đề bài 100%' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Biểu thức đã tối giản không còn hạng tử đồng dạng.`,
                whyThisStep: tex`Chốt kết quả và kiểm tra ngược bằng đạo hàm tích trong 3 giây.`,
                pitfallToAvoid: tex`Luôn nhớ $+ C$ ở dòng kết luận cuối cùng.`
              }
            }
          ]
        },
        {
          id: 'calc1-ch5-ex8-ibp-cyclic',
          difficulty: 'kho',
          title: 'Tích phân từng phần lặp vòng cho tích Hàm mũ × Lượng giác',
          problemStatement: tex`Tính tích phân bất định $I = \int e^x \cos x\,dx$.`,
          problemLatex: tex`I = \int e^x \cos x\,dx`,
          goalSummary: tex`Tích phân từng phần 2 lần liên tiếp với cùng cách chọn $u = e^x$ để tạo phương trình bậc nhất theo chính $I$, từ đó giải tìm $I$.`,
          finalAnswerLatex: tex`I = \frac{e^x(\sin x + \cos x)}{2} + C`,
          steps: [
            {
              stepIndex: 1,
              title: 'Nhận diện dạng tích phân lặp vòng Hàm mũ × Lượng giác',
              actionTag: 'Nhận diện lặp vòng',
              latex: tex`I = \int \hlT{e^x} \cdot \hlA{\cos x\,dx}`,
              transitionLabel: 'Đặt tên tích phân cần tìm là I',
              explanation: tex`Cả $e^x$ lẫn $\cos x$ khi lấy đạo hàm hay nguyên hàm mãi mãi cũng không về $0$, nhưng sau $2$ lần đạo hàm thì $\cos x \to -\sin x \to -\cos x$ quay trở lại chính nó! Vì vậy ta đặt tên tích phân là $I$ để lập phương trình tìm $I$.`,
              narrationText: 'Cả e mũ x lẫn cos x khi đạo hàm nhiều lần đều không về 0, nhưng cos x sau 2 lần biến đổi sẽ quay lại chính cos x. Do đó ta đặt tên tích phân là I để dùng kỹ thuật từng phần lặp vòng.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-ibp-liate-di',
                  role: 'primary',
                  whyUsed: 'Nhận diện biến thể tích phân từng phần lặp vòng ∫ e^(ax) cos(bx) dx.',
                  mappings: [
                    { symbolLatex: tex`a`, expressionLatex: tex`1`, note: 'Hệ số mũ của e^x' },
                    { symbolLatex: tex`b`, expressionLatex: tex`1`, note: 'Hệ số góc trong cos x' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tích $e^{ax}\cos(bx)$ hoặc $e^{ax}\sin(bx)$.`,
                whyThisStep: tex`Phải đặt ký hiệu $I = \int \dots$ ngay từ đầu để lát nữa chuyển vế giải phương trình theo $I$.`,
                pitfallToAvoid: tex`Riêng cặp **T** (Lượng giác) và **E** (Hàm mũ), chọn $u = e^x$ hay $u = \cos x$ đều giải được, miễn là lần 1 chọn họ nào làm $u$ thì lần 2 phải trung thành chọn đúng họ đó làm $u$!`
              }
            },
            {
              stepIndex: 2,
              title: 'Tích phân từng phần lần 1: Chọn u₁ = e^x, dv₁ = cos x dx',
              actionTag: 'Từng phần lần 1',
              latex: tex`\begin{cases} u_1 = \hlT{e^x} \\ dv_1 = \hlA{\cos x\,dx} \end{cases} \implies \begin{cases} \hlR{du_1 = e^x\,dx} \\ \hlR{v_1 = \sin x} \end{cases}`,
              transitionLabel: 'Đạo hàm u₁ và nguyên hàm dv₁',
              explanation: tex`Chọn $u_1 = e^x \implies du_1 = e^x\,dx$. Phần còn lại $dv_1 = \cos x\,dx \implies v_1 = \int \cos x\,dx = \sin x$.`,
              narrationText: 'Ở lần từng phần thứ nhất, ta chọn u 1 bằng e mũ x, suy ra d u 1 bằng e mũ x d x; và chọn d v 1 bằng cos x d x, lấy nguyên hàm được v 1 bằng sin x.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-ibp-liate-di',
                  role: 'primary',
                  whyUsed: 'Thiết lập cặp (u₁, dv₁) cho lần từng phần thứ nhất.',
                  mappings: [
                    { symbolLatex: tex`u`, expressionLatex: tex`e^x`, note: 'Lấy đạo hàm' },
                    { symbolLatex: tex`dv`, expressionLatex: tex`\cos x\,dx`, note: 'Lấy nguyên hàm ra sin x' }
                  ]
                },
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Nguyên hàm ∫ cos x dx = +sin x.',
                  mappings: [
                    { symbolLatex: tex`\int \cos x\,dx`, expressionLatex: tex`\sin x`, note: 'Dấu dương' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Chọn $u_1 = e^x$ rất dễ nhớ vì đạo hàm $e^x$ không bao giờ đẻ ra dấu trừ.`,
                whyThisStep: tex`Chuyển $\cos x$ thành $\sin x$ sau bước từng phần đầu tiên.`,
                pitfallToAvoid: tex`Cẩn thận dấu: nguyên hàm của $\cos x$ là $+\sin x$ (đạo hàm của $\cos x$ mới là $-\sin x$).`
              }
            },
            {
              stepIndex: 3,
              title: 'Ráp công thức từng phần lần 1',
              actionTag: 'Ráp công thức uv - ∫v du',
              latex: tex`I = \hlR{e^x \sin x} - \int \hlT{e^x \sin x\,dx}`,
              transitionLabel: 'Áp dụng I = u₁v₁ - ∫ v₁ du₁',
              explanation: tex`Áp dụng $\int u_1\,dv_1 = u_1 v_1 - \int v_1\,du_1$, ta được $I = e^x \sin x - \int e^x \sin x\,dx$. Đặt tích phân còn lại là $J = \int e^x \sin x\,dx$.`,
              narrationText: 'Ráp vào công thức u nhân v trừ tích phân v d u, ta được I bằng e mũ x nhân sin x trừ đi tích phân của e mũ x nhân sin x d x.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-ibp-liate-di',
                  role: 'primary',
                  whyUsed: 'Áp dụng công thức tích phân từng phần lần 1.',
                  mappings: [
                    { symbolLatex: tex`u_1 v_1`, expressionLatex: tex`e^x \sin x`, note: 'Phần đã thoát khỏi dấu tích phân' },
                    { symbolLatex: tex`\int v_1\,du_1`, expressionLatex: tex`\int e^x \sin x\,dx`, note: 'Tích phân phụ J cần từng phần lần 2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tích phân mới $\int e^x \sin x\,dx$ có độ phức tạp ngang với $I$ nhưng đã đổi từ $\cos x$ sang $\sin x$.`,
                whyThisStep: tex`Chỉ cần từng phần thêm đúng 1 lần nữa là $\sin x$ sẽ quay trở về $\cos x$!`,
                pitfallToAvoid: tex`Đừng nản lòng khi thấy tích phân chưa mất đi — đó chính là kịch bản đúng của dạng lặp vòng.`
              }
            },
            {
              stepIndex: 4,
              title: 'Tích phân từng phần lần 2 cho J = ∫ e^x sin x dx',
              actionTag: 'Từng phần lần 2',
              latex: tex`\begin{cases} u_2 = \hlT{e^x} \\ dv_2 = \hlA{\sin x\,dx} \end{cases} \implies \begin{cases} \hlR{du_2 = e^x\,dx} \\ \hlR{v_2 = -\cos x} \end{cases}`,
              transitionLabel: 'Giữ nguyên vai trò u₂ = e^x',
              explanation: tex`Bắt buộc giữ nguyên cách chọn $u_2 = e^x \implies du_2 = e^x\,dx$, và $dv_2 = \sin x\,dx \implies v_2 = \int \sin x\,dx = -\cos x$.`,
              narrationText: 'Thực hiện từng phần lần hai cho tích phân e mũ x sin x, ta bắt buộc giữ nguyên cách chọn u 2 bằng e mũ x, còn d v 2 bằng sin x d x có nguyên hàm v 2 bằng trừ cos x.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-ibp-liate-di',
                  role: 'primary',
                  whyUsed: 'Thiết lập cặp (u₂, dv₂) nhất quán với lần 1.',
                  mappings: [
                    { symbolLatex: tex`u_2`, expressionLatex: tex`e^x`, note: 'Cùng họ hàm mũ như u₁' },
                    { symbolLatex: tex`v_2`, expressionLatex: tex`-\cos x`, note: 'Nguyên hàm của sin x mang dấu âm' }
                  ]
                },
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Nguyên hàm ∫ sin x dx = -cos x.',
                  mappings: [
                    { symbolLatex: tex`\int \sin x\,dx`, expressionLatex: tex`-\cos x`, note: 'Xuất hiện dấu trừ sống còn' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dấu trừ trong $v_2 = -\cos x$.`,
                whyThisStep: tex`Chính dấu trừ này sẽ tạo ra $-I$ ở bước cuối để chuyển sang vế trái cộng thành $2I$!`,
                pitfallToAvoid: tex`Nếu ở đây chọn ngược $u_2 = \sin x, dv_2 = e^x\,dx$ thì bạn đang đi lùi lại đúng Bước 2 và sẽ thu được $I = I$ vô ích!`
              }
            },
            {
              stepIndex: 5,
              title: 'Biểu diễn tích phân phụ J = ∫ e^x sin x dx',
              actionTag: 'Tính tích phân phụ J',
              latex: tex`J = u_2 v_2 - \int v_2\,du_2 = \hlR{-e^x \cos x} - \int (\hlM{-\cos x})e^x\,dx = -e^x \cos x \hlR{+} \int e^x \cos x\,dx`,
              transitionLabel: 'Trừ của (-cos x) thành dấu cộng',
              explanation: tex`Áp dụng từng phần cho $J$: chú ý $-\int (-\cos x)e^x\,dx$ có hai dấu trừ nhân nhau thành dấu cộng $+\int e^x \cos x\,dx$.`,
              narrationText: 'Tính riêng tích phân phụ J bằng u 2 nhân v 2 trừ tích phân v 2 d u 2. Hai dấu trừ nhân với nhau đổi thành dấu cộng trước tích phân e mũ x cos x d x.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-mul',
                  role: 'prerequisite',
                  whyUsed: 'Quy tắc nhân dấu (-)(-) = (+).',
                  mappings: [
                    { symbolLatex: tex`-(-A)`, expressionLatex: tex`-\int (-\cos x)e^x\,dx = +\int e^x \cos x\,dx`, note: 'Đổi thành dấu cộng' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cụm $\int e^x \cos x\,dx$ vừa hiện ra ở cuối biểu thức $J$.`,
                whyThisStep: tex`Tách riêng việc tính $J$ ra một dòng giúp không bị loạn 3 tầng dấu trừ cùng lúc.`,
                pitfallToAvoid: tex`Đếm thật kỹ số lượng dấu trừ: công thức có $1$ dấu trừ, $v_2 = -\cos x$ có $1$ dấu trừ $\implies$ trong $J$ thành dấu $+$.`
              }
            },
            {
              stepIndex: 6,
              title: 'Nhận diện lại tích phân gốc I bên trong J',
              actionTag: 'Khép vòng lặp',
              latex: tex`J = -e^x \cos x + \hlA{I}`,
              transitionLabel: 'Thay ∫ e^x cos x dx = I',
              explanation: tex`Cụm $\int e^x \cos x\,dx$ chính là tích phân gốc $I$ mà đề bài yêu cầu tính, nên $J = -e^x \cos x + I$.`,
              narrationText: 'Nhìn vào số hạng cuối cùng của J, tích phân của e mũ x nhân cos x chính là tích phân I ban đầu, nên ta viết gọn J bằng trừ e mũ x cos x cộng I.',
              durationMs: 3600,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-ibp-liate-di',
                  role: 'primary',
                  whyUsed: 'Khép kín chu trình lặp vòng bằng cách thay lại ký hiệu I.',
                  mappings: [
                    { symbolLatex: tex`\int e^x \cos x\,dx`, expressionLatex: tex`I`, note: 'Ẩn tích phân cần giải' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Biểu thức tích phân trùng khớp 100% với đề bài.`,
                whyThisStep: tex`Không cần lấy tích phân lần thứ 3 nữa — bài toán giải tích từ giây phút này biến thành phương trình đại số lớp 7!`,
                pitfallToAvoid: tex`Kiểm tra hệ số của $I$ trong $J$ đang là $+I$.`
              }
            },
            {
              stepIndex: 7,
              title: 'Thế J trở lại biểu thức Bước 3 và phá ngoặc đổi dấu',
              actionTag: 'Thế & Phá ngoặc trừ',
              latex: tex`I = e^x \sin x - \big(\hlT{-e^x \cos x + I}\big) = e^x \sin x \hlR{+ e^x \cos x} \hlM{- I}`,
              transitionLabel: 'Thay J vào I = e^x sin x - J',
              explanation: tex`Thay $J = -e^x \cos x + I$ vào sau dấu trừ ở Bước 3: phá ngoặc đổi dấu $-(-e^x \cos x) = +e^x \cos x$ và $-(+I) = -I$.`,
              narrationText: 'Thay J vào công thức ở Bước 3 với dấu trừ đứng trước ngoặc, ta phá ngoặc đổi dấu thành e mũ x sin x cộng e mũ x cos x trừ I.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Phá ngoặc tròn có dấu trừ phía trước: -(-A + B) = +A - B.',
                  mappings: [
                    { symbolLatex: tex`-(-e^x\cos x + I)`, expressionLatex: tex`+e^x\cos x - I`, note: 'Đổi dấu cả hai hạng tử' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Vế phải có $-I$, vế trái có $+I$ (ngược dấu nhau!).`,
                whyThisStep: tex`Nhờ hai vế ngược dấu nhau ($I$ và $-I$), khi chuyển vế chúng cộng lại thành $2I \neq 0$.`,
                pitfallToAvoid: tex`Nếu ra $+I$ ở cả hai vế ($I = \dots + I$) thì chắc chắn bạn đã nhầm một dấu trừ ở bước trước!`
              }
            },
            {
              stepIndex: 8,
              title: 'Chuyển -I sang vế trái và đặt nhân tử chung e^x',
              actionTag: 'Chuyển vế phương trình',
              latex: tex`I \hlM{+ I} = e^x \sin x + e^x \cos x \iff \hlR{2I} = \hlA{e^x}(\sin x + \cos x)`,
              transitionLabel: 'Chuyển -I sang trái thành +I',
              explanation: tex`Chuyển $-I$ từ vế phải sang vế trái đổi dấu thành $+I$, cộng với $I$ có sẵn được $2I$. Vế phải đặt nhân tử chung $e^x$.`,
              narrationText: 'Chuyển trừ I từ vế phải sang vế trái thành cộng I, ta được 2 I bằng e mũ x nhân mở ngoặc sin x cộng cos x.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-transpose',
                  role: 'prerequisite',
                  whyUsed: 'Quy tắc chuyển vế đổi dấu giải phương trình bậc nhất theo I.',
                  mappings: [
                    { symbolLatex: tex`-I`, expressionLatex: tex`+I`, note: 'Chuyển sang vế trái' }
                  ]
                },
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Đặt nhân tử chung e^x ở vế phải.',
                  mappings: [
                    { symbolLatex: tex`e^x\sin x + e^x\cos x`, expressionLatex: tex`e^x(\sin x + \cos x)`, note: 'Nhóm e^x' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Phương trình bậc nhất $2I = \text{biểu thức tường minh}$.`,
                whyThisStep: tex`Cô lập đại lượng cần tìm $I$ về một vế.`,
                pitfallToAvoid: tex`Với bài tổng quát $\int e^{ax}\cos(bx)\,dx$, hệ số bên vế trái sẽ là $\left(1 + \frac{b^2}{a^2}\right)I$.`
              }
            },
            {
              stepIndex: 9,
              title: 'Chia hai vế cho 2 và bổ sung hằng số tích phân C',
              actionTag: 'Hoàn tất đáp án',
              latex: tex`I = \hlR{\frac{e^x(\sin x + \cos x)}{2} + C}`,
              transitionLabel: 'Chia 2 và cộng hằng số C',
              explanation: tex`Chia hai vế cho $2$. Vì $I$ là họ tất cả các nguyên hàm (tích phân bất định), ta cộng thêm hằng số tùy ý $C$ ở bước cuối cùng.`,
              narrationText: 'Chia cả hai vế cho 2 và bổ sung hằng số tích phân C, ta thu được kết quả cuối cùng: e mũ x nhân mở ngoặc sin x cộng cos x tất cả chia 2, cộng C.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-ibp-liate-di',
                  role: 'primary',
                  whyUsed: 'Hoàn tất giải tích phân từng phần lặp vòng (khớp công thức tổng quát với a = 1, b = 1).',
                  mappings: [
                    { symbolLatex: tex`a^2 + b^2`, expressionLatex: tex`1^2 + 1^2 = 2`, note: 'Mẫu số bằng 2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Khi mọi dấu tích phân đã biến mất hoàn toàn, phải nhớ xuất hiện $+ C$!`,
                whyThisStep: tex`Hai nguyên hàm ở hai vế có thể sai khác nhau một hằng số tùy ý $C$.`,
                pitfallToAvoid: tex`Rất nhiều sinh viên giải phương trình $2I = e^x(\sin x + \cos x) \implies I = \frac{e^x(\sin x+\cos x)}{2}$ rồi QUÊN cộng $+ C$ vì tưởng đang giải phương trình đại số thuần túy!`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'calc1-ch5-q7-liate',
          question: tex`Theo quy tắc ưu tiên **LIATE**, khi tính tích phân $I = \int x^3 \arctan x\,dx$ bằng phương pháp từng phần, cách chọn $(u,\; dv)$ nào sau đây là ĐÚNG?`,
          options: [
            tex`u = x^3, \quad dv = \arctan x\,dx`,
            tex`u = \arctan x, \quad dv = x^3\,dx`,
            tex`u = x^3 \arctan x, \quad dv = dx`,
            tex`u = x, \quad dv = x^2 \arctan x\,dx`
          ],
          correctIndex: 1,
          explanation: tex`Trong thứ tự **L** (Logarit) $\to$ **I** (Inverse trig: hàm lượng giác ngược $\arctan x$) $\to$ **A** (Algebraic: đa thức $x^3$), chữ **I** đứng trước chữ **A** nên bắt buộc chọn $u = \arctan x \implies du = \frac{dx}{1+x^2}$ (biến hàm siêu việt thành hàm hữu tỉ!) và $dv = x^3\,dx$.`
        },
        {
          id: 'calc1-ch5-q8-di-sign',
          question: tex`Khi dùng bảng múa cột DI để tính $\int x^2 \sin x\,dx$, kết quả nhân chéo đan dấu đúng là biểu thức nào?`,
          options: [
            tex`-x^2 \cos x + 2x \sin x + 2\cos x + C`,
            tex`x^2 \cos x - 2x \sin x + 2\cos x + C`,
            tex`-x^2 \cos x - 2x \sin x - 2\cos x + C`,
            tex`x^2 \sin x + 2x \cos x - 2\sin x + C`
          ],
          correctIndex: 0,
          explanation: tex`Cột D: $x^2 \to 2x \to 2 \to 0$ (dấu $+, -, +$). Cột I: $\sin x \to -\cos x \to -\sin x \to \cos x$. Nhân chéo: $+(x^2)(-\cos x) - (2x)(-\sin x) + (2)(\cos x) + C = -x^2\cos x + 2x\sin x + 2\cos x + C$.`
        }
      ]
    },

    // =========================================================================
    // 5. TÍCH PHÂN PHÂN THỨC HỮU TỈ
    // =========================================================================
    {
      id: 'calc1-ch5-rational-fractions',
      kind: 'main',
      courseId: 'calc1',
      chapterId: 'calc1-ch5-indefinite-integrals',
      order: 5,
      universityTopic: 'Giải tích 1 — Tích phân hàm phân thức hữu tỉ',
      title: 'Tích phân Phân thức Hữu tỉ: Chia đa thức, Hệ số bất định & Tam thức Δ < 0',
      shortTitle: 'Phân thức hữu tỉ P(x)/Q(x)',
      level: 'trung-binh',
      formulaLatex: tex`\int \frac{P(x)}{Q(x)}\,dx = \int T(x)\,dx + \int \left(\sum \frac{A_k}{(x - x_0)^k} + \sum \frac{M x + N}{a x^2 + b x + c}\right)dx`,
      conditionsLatex: tex`P(x),\; Q(x) \text{ là đa thức hệ số thực}, \quad Q(x) \not\equiv 0`,
      plainLanguage: tex`Mọi phân thức đa thức chia đa thức $\frac{P(x)}{Q(x)}$ đều giải được 100% theo dây chuyền 3 bước cố định: **(1)** Nếu bậc tử $\ge$ bậc mẫu thì chia đa thức lấy phần nguyên $T(x)$; **(2)** Phân tích mẫu thành nhân tử bậc nhất và bậc hai vô nghiệm ($\Delta < 0$); **(3)** Tách thành các phân thức sơ cấp rồi lấy nguyên hàm ra $\ln$, lũy thừa âm và $\arctan$!`,
      miniExampleLatex: tex`\int \frac{1}{x(x + 1)}\,dx = \int \left(\frac{1}{x} - \frac{1}{x + 1}\right)dx = \ln\left|\frac{x}{x + 1}\right| + C`,
      miniExampleNote: tex`Tách $\frac{1}{x(x+1)} = \frac{1}{x} - \frac{1}{x+1}$ giúp biến tích dưới mẫu thành hiệu hai nguyên hàm $\ln$.`,
      variants: [
        {
          title: 'Loại 1 & 2: Mẫu bậc nhất đơn và bội (x - x₀)^k',
          latex: tex`\int \frac{A}{x - x_0}\,dx = A\ln|x - x_0| + C, \qquad \int \frac{A}{(x - x_0)^k}\,dx = \frac{-A}{(k - 1)(x - x_0)^{k-1}} + C \quad (k \ge 2)`,
          note: tex`Cực kỳ chú ý: chỉ mũ $k = 1$ mới ra $\ln|x - x_0|$; từ mũ $k \ge 2$ trở lên phải dùng nguyên hàm lũy thừa mũ âm $(x - x_0)^{-k}$!`
        },
        {
          title: 'Loại 3: Mẫu bậc hai vô nghiệm thực (Δ = b² - 4ac < 0) — Kỹ thuật tách đạo hàm mẫu',
          latex: tex`\int \frac{Mx + N}{ax^2 + bx + c}\,dx = \frac{M}{2a}\int \frac{2ax + b}{ax^2 + bx + c}\,dx + \left(N - \frac{Mb}{2a}\right)\int \frac{dx}{a\left(x + \frac{b}{2a}\right)^2 + d^2}`,
          note: tex`Tách tử số $Mx + N$ thành hằng số nhân đạo hàm mẫu $(2ax + b)$ (để ra $\ln(ax^2+bx+c)$) cộng với hằng số dư (hoàn thành bình phương mẫu để ra $\arctan$).`
        },
        {
          title: 'Mẹo Che nghiệm Heaviside tìm cực nhanh hệ số A_i cho nghiệm đơn',
          latex: tex`\frac{R(x)}{(x - x_1)(x - x_2)} = \frac{A_1}{x - x_1} + \frac{A_2}{x - x_2} \implies A_1 = \left.\frac{R(x)}{x - x_2}\right|_{x = x_1}, \quad A_2 = \left.\frac{R(x)}{x - x_1}\right|_{x = x_2}`,
          note: tex`Muốn tìm hệ số trên mẫu $(x - x_1)$, lấy ngón tay che $(x - x_1)$ ở vế trái rồi thay $x = x_1$ vào phần còn lại — tính nhẩm ra ngay trong 2 giây!`
        }
      ],
      patternRecognition: [
        tex`Biểu thức dưới dấu tích phân là thương của hai đa thức $\frac{P(x)}{Q(x)}$ không chứa căn thức hay hàm siêu việt.`,
        tex`Nếu $\deg P \ge \deg Q$ (kể cả hai đa thức CÙNG BẬC như $\frac{x^2 + 2}{x^2 - 1}$): bắt buộc phải chia đa thức hoặc thêm bớt tử giống mẫu trước tiên!`,
        tex`Mẫu số là tam thức bậc hai $ax^2 + bx + c$ có $\Delta < 0$: không thể tách thành nhân tử bậc nhất thực, phải hoàn thành bình phương $(x + p)^2 + q^2$.`
      ],
      patternKeywords: [
        'phan thuc huu ti',
        'chia da thuc',
        'he so bat dinh',
        'che nghiem Heaviside',
        'tam thuc bac hai vo nghiem',
        'tach dao ham mau'
      ],
      examTips: [
        tex`Trước khi đặt bút lập hệ phương trình hệ số bất định, LUÔN kiểm tra $\deg P < \deg Q$ chưa! Nếu $\deg P \ge \deg Q$ mà nhảy thẳng vào đặt $\frac{A}{x-1} + \frac{B}{x+1}$ thì hệ phương trình sẽ vô nghiệm hoặc sai hoàn toàn!`,
        tex`Khi mẫu có nhân tử bậc hai vô nghiệm như $(x - 1)(x^2 + 4)$, tử số tương ứng trên mẫu bậc hai phải đặt là bậc nhất $Bx + C$ (tức $\frac{A}{x-1} + \frac{Bx + C}{x^2 + 4}$), tuyệt đối không đặt mỗi hằng số $\frac{B}{x^2 + 4}$!`,
        tex`Với mẫu có nghiệm bội $(x - 1)^3$, phải tách đủ 3 tầng bậc tăng dần: $\frac{A}{x - 1} + \frac{B}{(x - 1)^2} + \frac{C}{(x - 1)^3}$.`
      ],
      classicMistakes: [
        tex`Viết sai $\int \frac{dx}{(x - 1)^2} = \ln|(x - 1)^2| + C$! Đáp án đúng phải là $\int (x - 1)^{-2}\,dx = -\frac{1}{x - 1} + C$.`,
        tex`Quên chia đa thức khi bậc tử BẰNG bậc mẫu (ví dụ $\frac{x^2}{x^2 + 1}$ cùng bậc $2$ vẫn phải tách thành $1 - \frac{1}{x^2 + 1}$!).`,
        tex`Quên hệ số $\frac{1}{a}$ ở trước $\arctan$: $\int \frac{du}{u^2 + 4} = \frac{1}{2}\arctan\frac{u}{2} + C$ (nhiều bạn quên $\frac{1}{2}$ hoặc chia nhầm cho $4$).`
      ],
      prerequisiteIds: [
        'pre-poly-horner-division',
        'pre-poly-partial-fractions',
        'pre-id-diff-squares',
        'pre-id-square-sum',
        'pre-eq-quadratic-viet',
        'pre-log-product-quotient-power',
        'pre-int-basic-table'
      ],
      relatedFormulaIds: [
        'calc1-ch5-differential-table',
        'calc1-ch5-trig-integrals-weierstrass',
        'calc1-ch5-irrational-euler'
      ],
      workedExamples: [
        {
          id: 'calc1-ch5-ex9-rat-div-linear',
          difficulty: 'trung-binh',
          title: 'Phân thức cùng bậc: Chia đa thức kết hợp tách nghiệm đơn Heaviside',
          problemStatement: tex`Tính tích phân bất định $I = \int \frac{x^2 + 2}{x^2 - 1}\,dx$.`,
          problemLatex: tex`I = \int \frac{x^2 + 2}{x^2 - 1}\,dx`,
          goalSummary: tex`Chia tử cho mẫu (do cùng bậc 2), phân tích mẫu $x^2 - 1 = (x - 1)(x + 1)$ rồi tách phân thức đơn giản để lấy nguyên hàm.`,
          finalAnswerLatex: tex`I = x + \frac{3}{2}\ln\left|\frac{x - 1}{x + 1}\right| + C`,
          steps: [
            {
              stepIndex: 1,
              title: 'Kiểm tra bậc tử số và bậc mẫu số',
              actionTag: 'So sánh bậc đa thức',
              latex: tex`I = \int \frac{\hlT{x^2 + 2}}{\hlA{x^2 - 1}}\,dx \qquad (\deg P = 2 = \deg Q)`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Tử số $P(x) = x^2 + 2$ có bậc $2$, bằng đúng bậc $2$ của mẫu số $Q(x) = x^2 - 1$. Vì $\deg P \ge \deg Q$, bước bắt buộc đầu tiên là tách phần nguyên (chia đa thức).`,
              narrationText: 'Đầu tiên ta kiểm tra bậc: tử số và mẫu số cùng có bậc hai. Khi bậc tử lớn hơn hoặc bằng bậc mẫu, ta bắt buộc phải chia đa thức để tách phần nguyên trước.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-rational-fractions',
                  role: 'primary',
                  whyUsed: 'Bước 1 của quy trình tích phân hữu tỉ: kiểm tra deg P ≥ deg Q để chia đa thức.',
                  mappings: [
                    { symbolLatex: tex`P(x)`, expressionLatex: tex`x^2 + 2`, note: 'Đa thức tử bậc 2' },
                    { symbolLatex: tex`Q(x)`, expressionLatex: tex`x^2 - 1`, note: 'Đa thức mẫu bậc 2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Bậc cao nhất của $x$ trên tử bằng (hoặc lớn hơn) bậc cao nhất dưới mẫu.`,
                whyThisStep: tex`Phép tách phân thức $\frac{A}{x-1} + \frac{B}{x+1}$ quy đồng lên chỉ tạo ra tử bậc $1$, không bao giờ bằng được tử bậc $2$ nếu chưa tách phần nguyên!`,
                pitfallToAvoid: tex`Đừng nhảy thẳng vào đặt $\frac{x^2+2}{x^2-1} = \frac{A}{x-1} + \frac{B}{x+1}$ — đó là lỗi kinh điển nhất phòng thi!`
              }
            },
            {
              stepIndex: 2,
              title: 'Thêm bớt trên tử để tách phần nguyên nhanh',
              actionTag: 'Chia đa thức nhanh',
              latex: tex`\frac{x^2 + 2}{x^2 - 1} = \frac{\hlA{(x^2 - 1)} + \hlR{3}}{x^2 - 1} = \hlR{1 + \frac{3}{x^2 - 1}}`,
              transitionLabel: 'Tách x² + 2 = (x² - 1) + 3',
              explanation: tex`Thay vì đặt phép chia cột dọc, ta viết khéo $x^2 + 2 = (x^2 - 1) + 3$, rồi chia từng cụm cho $x^2 - 1$ được phần nguyên $1$ và phần dư thực sự $\frac{3}{x^2 - 1}$.`,
              narrationText: 'Ta tách nhanh tử số x bình cộng 2 thành x bình trừ 1 rồi cộng thêm 3. Chia cho mẫu số ta được phần nguyên là 1 cộng với phân thức thật sự 3 chia cho x bình trừ 1.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-poly-horner-division',
                  role: 'prerequisite',
                  whyUsed: 'Phép chia đa thức có dư P(x) = T(x)·Q(x) + R(x) với deg R < deg Q.',
                  mappings: [
                    { symbolLatex: tex`T(x)`, expressionLatex: tex`1`, note: 'Thương số (phần nguyên)' },
                    { symbolLatex: tex`R(x)`, expressionLatex: tex`3`, note: 'Phần dư bậc 0 < bậc 2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tử và mẫu giống hệt phần $x^2$, chỉ khác hằng số tự do.`,
                whyThisStep: tex`Mẹo thêm bớt theo mẫu số giúp chia đa thức trong 3 giây không sợ nhầm dấu.`,
                pitfallToAvoid: tex`Kiểm tra lại phép cộng: $-1 + 3 = +2$ (đúng bằng hằng số $+2$ ban đầu trên tử!).`
              }
            },
            {
              stepIndex: 3,
              title: 'Phân tích mẫu số x² - 1 thành nhân tử bậc nhất',
              actionTag: 'Phân tích nhân tử',
              latex: tex`x^2 - 1 = x^2 - 1^2 = \hlR{(x - 1)(x + 1)}`,
              transitionLabel: 'Hằng đẳng thức a² - b²',
              explanation: tex`Áp dụng hằng đẳng thức hiệu hai bình phương $x^2 - 1 = (x - 1)(x + 1)$, mẫu có hai nghiệm thực đơn $x_1 = 1$ và $x_2 = -1$.`,
              narrationText: 'Áp dụng hằng đẳng thức hiệu hai bình phương, mẫu số x bình trừ 1 tách thành tích của x trừ 1 nhân với x cộng 1.',
              durationMs: 3600,
              formulaRefs: [
                {
                  formulaId: 'pre-id-diff-squares',
                  role: 'prerequisite',
                  whyUsed: 'Hằng đẳng thức a² - b² = (a - b)(a + b).',
                  mappings: [
                    { symbolLatex: tex`a`, expressionLatex: tex`x`, note: 'Biến x' },
                    { symbolLatex: tex`b`, expressionLatex: tex`1`, note: 'Hằng số 1' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mẫu bậc hai có $\Delta > 0$ phân tích được thành hai nghiệm đơn.`,
                whyThisStep: tex`Xác định cấu trúc tách phân thức dạng $\frac{A}{x - 1} + \frac{B}{x + 1}$.`,
                pitfallToAvoid: tex`Thực ra từ $\int \frac{3}{x^2-1}\,dx$ bạn cũng có thể dùng thẳng bảng nguyên hàm mở rộng, nhưng tách hệ số bất định là kỹ năng tổng quát dùng cho mọi mẫu bậc bất kỳ.`
              }
            },
            {
              stepIndex: 4,
              title: 'Tìm hệ số A, B bằng quy tắc che nghiệm Heaviside',
              actionTag: 'Tách phân thức (Heaviside)',
              latex: tex`\frac{3}{(x - 1)(x + 1)} = \frac{A}{x - 1} + \frac{B}{x + 1} \implies \begin{cases} A = \left.\frac{3}{x + 1}\right|_{x = 1} = \hlR{\frac{3}{2}} \\ B = \left.\frac{3}{x - 1}\right|_{x = -1} = \hlR{-\frac{3}{2}} \end{cases}`,
              transitionLabel: 'Che (x-1) thay x=1; che (x+1) thay x=-1',
              explanation: tex`Để tìm $A$ (trên mẫu $x - 1$), che $(x - 1)$ ở vế trái rồi thay $x = 1$: $A = \frac{3}{1 + 1} = \frac{3}{2}$. Để tìm $B$ (trên mẫu $x + 1$), che $(x + 1)$ rồi thay $x = -1$: $B = \frac{3}{-1 - 1} = -\frac{3}{2}$.`,
              narrationText: 'Dùng mẹo che nghiệm Heaviside: che x trừ 1 rồi thay x bằng 1 ta được A bằng 3 phần 2; che x cộng 1 rồi thay x bằng âm 1 ta được B bằng âm 3 phần 2.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-poly-partial-fractions',
                  role: 'prerequisite',
                  whyUsed: 'Tách phân thức hữu tỉ có mẫu gồm các nghiệm đơn bằng phương pháp che nghiệm Heaviside.',
                  mappings: [
                    { symbolLatex: tex`A`, expressionLatex: tex`\frac{3}{2}`, note: 'Hệ số ứng với nghiệm x = 1' },
                    { symbolLatex: tex`B`, expressionLatex: tex`-\frac{3}{2}`, note: 'Hệ số ứng với nghiệm x = -1' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mẫu số là tích các nhân tử bậc nhất nghiệm đơn phân biệt.`,
                whyThisStep: tex`Nhanh gấp 5 lần việc quy đồng rồi giải hệ phương trình hai ẩn $A, B$.`,
                pitfallToAvoid: tex`Khi thay $x = -1$ vào $x - 1$, chú ý $-1 - 1 = -2$ (đừng tính nhầm thành $0$!).`
              }
            },
            {
              stepIndex: 5,
              title: 'Viết lại tích phân dưới dạng tổng ba số hạng sơ cấp',
              actionTag: 'Viết lại biểu thức',
              latex: tex`I = \int \left(\hlA{1} + \hlR{\frac{3}{2(x - 1)}} - \hlR{\frac{3}{2(x + 1)}}\right)dx`,
              transitionLabel: 'Gộp phần nguyên và các phân thức đơn',
              explanation: tex`Kết hợp phần nguyên $1$ ở Bước 2 với hai phân thức đơn ở Bước 4 vào dưới dấu tích phân.`,
              narrationText: 'Thay toàn bộ kết quả vừa tách vào tích phân, ta được tích phân của 1 cộng 3 phần 2 nhân một trên x trừ 1, trừ đi 3 phần 2 nhân một trên x cộng 1.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-rational-fractions',
                  role: 'primary',
                  whyUsed: 'Biểu diễn hoàn chỉnh P(x)/Q(x) thành đa thức thương cộng các phân thức sơ cấp.',
                  mappings: [
                    { symbolLatex: tex`T(x)`, expressionLatex: tex`1`, note: 'Đa thức phần nguyên' },
                    { symbolLatex: tex`\sum \frac{A_i}{x - x_i}`, expressionLatex: tex`\frac{3/2}{x-1} - \frac{3/2}{x+1}`, note: 'Tổng phân thức đơn' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đừng bỏ quên số $1$ (phần nguyên) ở đầu!`,
                whyThisStep: tex`Mọi số hạng trong ngoặc đều đã nằm trong bảng nguyên hàm sơ cấp.`,
                pitfallToAvoid: tex`Rất nhiều bạn mải tách phân thức phụ ở ngoài nháp xong quên cộng lại phần nguyên $1$ vào bài chính.`
              }
            },
            {
              stepIndex: 6,
              title: 'Tách thành ba tích phân cơ bản độc lập',
              actionTag: 'Tính chất tuyến tính',
              latex: tex`I = \int \hlT{1\,dx} + \frac{3}{2}\int \hlT{\frac{dx}{x - 1}} - \frac{3}{2}\int \hlT{\frac{dx}{x + 1}}`,
              transitionLabel: 'Tách tổng/hiệu và đưa hệ số 3/2 ra ngoài',
              explanation: tex`Dùng tính chất tuyến tính tách thành 3 tích phân riêng rẽ và đưa thừa số $\frac{3}{2}$ ra trước hai tích phân sau.`,
              narrationText: 'Tách thành ba tích phân riêng biệt và đưa hệ số ba phần hai ra trước hai dấu tích phân phân thức.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Tính chất tuyến tính của tích phân bất định.',
                  mappings: [
                    { symbolLatex: tex`k`, expressionLatex: tex`\frac{3}{2}`, note: 'Hằng số nhân đưa ra ngoài' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Ba nguyên hàm chuẩn $\int dx$ và $\int \frac{dx}{x \pm a}$.`,
                whyThisStep: tex`Làm rõ hệ số và dấu trước khi viết hàm $\ln$.`,
                pitfallToAvoid: tex`Giữ đúng dấu trừ trước phân thức thứ ba.`
              }
            },
            {
              stepIndex: 7,
              title: 'Lấy nguyên hàm từng hạng tử',
              actionTag: 'Lấy nguyên hàm',
              latex: tex`I = \hlR{x} + \frac{3}{2}\hlR{\ln|x - 1|} - \frac{3}{2}\hlR{\ln|x + 1|} + \hlR{C}`,
              transitionLabel: 'Áp dụng ∫ dx/(x - x₀) = ln|x - x₀|',
              explanation: tex`Nguyên hàm của $1$ là $x$; nguyên hàm của $\frac{1}{x - 1}$ là $\ln|x - 1|$ và của $\frac{1}{x + 1}$ là $\ln|x + 1|$.`,
              narrationText: 'Lấy nguyên hàm từng phần tử, ta thu được x cộng ba phần hai ln trị tuyệt đối của x trừ 1, trừ ba phần hai ln trị tuyệt đối của x cộng 1, cộng C.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-rational-fractions',
                  role: 'primary',
                  whyUsed: 'Nguyên hàm phân thức hữu tỉ sơ cấp Loại 1.',
                  mappings: [
                    { symbolLatex: tex`\int \frac{dx}{x - 1}`, expressionLatex: tex`\ln|x - 1|`, note: 'Nghiệm x₀ = 1' },
                    { symbolLatex: tex`\int \frac{dx}{x + 1}`, expressionLatex: tex`\ln|x + 1|`, note: 'Nghiệm x₀ = -1' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hệ số của $x$ dưới cả hai mẫu đều bằng $1$ nên không cần chia thêm hệ số góc.`,
                whyThisStep: tex`Thu được toàn bộ nguyên hàm tường minh.`,
                pitfallToAvoid: tex`Bắt buộc phải có dấu giá trị tuyệt đối $|x - 1|$ và $|x + 1|$ vì các nhị thức bậc nhất có thể âm!`
              }
            },
            {
              stepIndex: 8,
              title: 'Gộp hiệu hai logarit thành logarit của một thương',
              actionTag: 'Thu gọn logarit',
              latex: tex`I = \hlR{x + \frac{3}{2}\ln\left|\frac{x - 1}{x + 1}\right| + C}`,
              transitionLabel: 'Dùng ln|M| - ln|N| = ln|M/N|',
              explanation: tex`Đặt nhân tử chung $\frac{3}{2}$ và áp dụng quy tắc hiệu hai logarit $\ln|x - 1| - \ln|x + 1| = \ln\left|\frac{x - 1}{x + 1}\right|$ để viết đáp án ở dạng chuẩn gọn nhất.`,
              narrationText: 'Cuối cùng, đặt ba phần hai ra chung và gộp hiệu hai lô-ga-rít thành lô-ga-rít của một thương, ta được đáp án x cộng ba phần hai ln trị tuyệt đối của x trừ 1 trên x cộng 1, cộng C.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-log-product-quotient-power',
                  role: 'prerequisite',
                  whyUsed: 'Quy tắc logarit của một thương: ln|M| - ln|N| = ln|M/N|.',
                  mappings: [
                    { symbolLatex: tex`M`, expressionLatex: tex`x - 1`, note: 'Tử số trong logarit' },
                    { symbolLatex: tex`N`, expressionLatex: tex`x + 1`, note: 'Mẫu số trong logarit' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hai logarit có cùng hệ số $\frac{3}{2}$ mang dấu trái nhau.`,
                whyThisStep: tex`Giúp biểu thức gọn đẹp và thuận lợi hơn hẳn nếu bài toán có thêm bước thế cận xác định.`,
                pitfallToAvoid: tex`Hạng tử mang dấu $+$ ($\ln|x - 1|$) nằm ở trên tử, hạng tử mang dấu $-$ ($\ln|x + 1|$) nằm ở dưới mẫu.`
              }
            }
          ]
        },
        {
          id: 'calc1-ch5-ex10-rat-irreducible',
          difficulty: 'kho',
          title: 'Mẫu bậc hai vô nghiệm thực (Δ < 0): Kỹ thuật tách tử thành đạo hàm mẫu + hằng số',
          problemStatement: tex`Tính tích phân bất định $I = \int \frac{2x + 5}{x^2 + 2x + 5}\,dx$.`,
          problemLatex: tex`I = \int \frac{2x + 5}{x^2 + 2x + 5}\,dx`,
          goalSummary: tex`Tách tử số $2x + 5$ thành đạo hàm của mẫu $(2x + 2)$ cộng với hằng số $3$, đưa về tổng một hàm $\ln$ và một hàm $\arctan$.`,
          finalAnswerLatex: tex`I = \ln(x^2 + 2x + 5) + \frac{3}{2}\arctan\left(\frac{x + 1}{2}\right) + C`,
          steps: [
            {
              stepIndex: 1,
              title: 'Kiểm tra biệt thức Δ\' của mẫu số bậc hai',
              actionTag: 'Xét nghiệm mẫu số',
              latex: tex`I = \int \frac{\hlT{2x + 5}}{\hlA{x^2 + 2x + 5}}\,dx \qquad (\Delta' = 1^2 - 5 = \hlR{-4 < 0})`,
              transitionLabel: 'Đề bài xuất phát (deg tử = 1 < deg mẫu = 2)',
              explanation: tex`Bậc tử ($1$) đã nhỏ hơn bậc mẫu ($2$). Xét mẫu $x^2 + 2x + 5$ có $\Delta' = 1 - 5 = -4 < 0$ nên mẫu vô nghiệm thực và luôn dương với mọi $x \in \mathbb{R}$.`,
              narrationText: 'Kiểm tra mẫu số x bình cộng 2 x cộng 5, ta thấy delta phẩy bằng 1 trừ 5 bằng âm 4 nhỏ hơn 0, nghĩa là mẫu số vô nghiệm thực và không thể tách thành nhân tử bậc nhất.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-rational-fractions',
                  role: 'primary',
                  whyUsed: 'Nhận diện phân thức sơ cấp Loại 3 có mẫu bậc hai vô nghiệm thực (Δ < 0).',
                  mappings: [
                    { symbolLatex: tex`Mx + N`, expressionLatex: tex`2x + 5`, note: 'Nhị thức bậc nhất ở tử' },
                    { symbolLatex: tex`ax^2 + bx + c`, expressionLatex: tex`x^2 + 2x + 5`, note: 'Tam thức bậc hai Δ < 0' }
                  ]
                },
                {
                  formulaId: 'pre-eq-quadratic-viet',
                  role: 'prerequisite',
                  whyUsed: 'Tính Δ\' = b\'² - ac để kiểm tra sự tồn tại nghiệm thực và dấu tam thức.',
                  mappings: [
                    { symbolLatex: tex`\Delta'`, expressionLatex: tex`1^2 - 1\cdot 5 = -4 < 0`, note: 'Tam thức luôn cùng dấu hệ số a = 1 > 0' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mẫu bậc hai có $\Delta < 0$ và tử số là bậc nhất $Mx + N$ ($M \neq 0$).`,
                whyThisStep: tex`Khi $\Delta < 0$, đừng mất công bấm máy tìm nghiệm tách nhân tử mà chuyển thẳng sang chiến thuật "Đạo hàm mẫu + Hoàn thành bình phương"!`,
                pitfallToAvoid: tex`Đừng hoàn thành bình phương ngay khi trên tử vẫn còn $2x$: tách phần đạo hàm mẫu ra trước sẽ dễ tính hơn nhiều.`
              }
            },
            {
              stepIndex: 2,
              title: 'Tính đạo hàm của mẫu số để làm khuôn tách tử',
              actionTag: 'Tính đạo hàm mẫu',
              latex: tex`\big(\hlA{x^2 + 2x + 5}\big)' = \hlR{2x + 2}`,
              transitionLabel: 'Lấy đạo hàm mẫu số',
              explanation: tex`Đạo hàm của $x^2 + 2x + 5$ là $2x + 2$. Đây chính là cụm bậc nhất ta cần tạo ra ở trên tử số.`,
              narrationText: 'Ta tính nhẩm đạo hàm của mẫu số x bình cộng 2 x cộng 5 được 2 x cộng 2, dùng cụm này làm khuôn mẫu để tách tử số.',
              durationMs: 3600,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-power-rad',
                  role: 'prerequisite',
                  whyUsed: 'Tính đạo hàm đa thức bậc hai (x² + 2x + 5)\' = 2x + 2.',
                  mappings: [
                    { symbolLatex: tex`(ax^2 + bx + c)'`, expressionLatex: tex`2x + 2`, note: 'Khuôn đạo hàm mẫu' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tử số đang có $2x + 5$, mà đạo hàm mẫu là $2x + 2$.`,
                whyThisStep: tex`May mắn hệ số của $x$ đều là $2$, ta chỉ cần tách số $5 = 2 + 3$ là khớp ngay!`,
                pitfallToAvoid: tex`Nếu tử số là $3x + 5$, ta sẽ nhân hệ số $\frac{3}{2}(2x + 2)$ rồi bù trừ hằng số sau.`
              }
            },
            {
              stepIndex: 3,
              title: 'Tách tử số 2x + 5 thành (2x + 2) + 3',
              actionTag: 'Tách tử số',
              latex: tex`I = \int \frac{\hlR{(2x + 2)} + \hlR{3}}{x^2 + 2x + 5}\,dx`,
              transitionLabel: 'Viết 5 = 2 + 3 trên tử',
              explanation: tex`Viết $2x + 5 = (2x + 2) + 3$ để phần thứ nhất khớp hoàn toàn với đạo hàm của mẫu, còn phần thứ hai chỉ là hằng số $3$.`,
              narrationText: 'Ta tách tử số 2 x cộng 5 thành mở ngoặc 2 x cộng 2 đóng ngoặc rồi cộng với 3.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-rational-fractions',
                  role: 'primary',
                  whyUsed: 'Phân tách Mx + N = k·(2ax + b) + hằng số dư.',
                  mappings: [
                    { symbolLatex: tex`\frac{M}{2a}(2ax + b)`, expressionLatex: tex`1\cdot(2x + 2)`, note: 'Phần đạo hàm mẫu' },
                    { symbolLatex: tex`N - \frac{Mb}{2a}`, expressionLatex: tex`5 - 2 = 3`, note: 'Phần hằng số dư' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tử số đã tách thành (Bậc nhất đạo hàm mẫu) + (Hằng số).`,
                whyThisStep: tex`Mỗi nửa bây giờ giải bằng một công thức chuẩn riêng biệt: nửa đầu ra $\ln$, nửa sau ra $\arctan$.`,
                pitfallToAvoid: tex`Luôn cộng nhẩm lại $(2x + 2) + 3 = 2x + 5$ để chắc chắn không thêm bớt sai dấu.`
              }
            },
            {
              stepIndex: 4,
              title: 'Tách thành tổng của hai tích phân I₁ và I₂',
              actionTag: 'Tách hai tích phân',
              latex: tex`I = \underbrace{\int \frac{\hlA{2x + 2}}{x^2 + 2x + 5}\,dx}_{I_1} + \underbrace{\int \frac{\hlT{3}}{x^2 + 2x + 5}\,dx}_{I_2}`,
              transitionLabel: 'Tách phân thức A+B trên mẫu C',
              explanation: tex`Chia đôi thành $I = I_1 + I_2$, trong đó $I_1$ có tử là đạo hàm mẫu, còn $I_2$ có tử là hằng số $3$.`,
              narrationText: 'Tách tích phân ban đầu thành tổng của hai tích phân I 1 và I 2 để xử lý từng phần một cách mạch lạc.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Tách phân số cùng mẫu (A + B)/C = A/C + B/C.',
                  mappings: [
                    { symbolLatex: tex`\frac{A}{C}`, expressionLatex: tex`\frac{2x+2}{x^2+2x+5}`, note: 'Biểu thức của I₁' },
                    { symbolLatex: tex`\frac{B}{C}`, expressionLatex: tex`\frac{3}{x^2+2x+5}`, note: 'Biểu thức của I₂' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hai dạng tích phân kinh điển đứng cạnh nhau.`,
                whyThisStep: tex`Đặt tên $I_1, I_2$ giúp bài trình bày tự luận sáng sủa, giám khảo chấm rất thiện cảm.`,
                pitfallToAvoid: tex`Chỉ được tách ở trên tử, tuyệt đối không được tách ở dưới mẫu!`
              }
            },
            {
              stepIndex: 5,
              title: 'Tính tích phân thứ nhất I₁ bằng cách đưa vào vi phân',
              actionTag: 'Tính I₁ (dạng du/u)',
              latex: tex`I_1 = \int \frac{\hlA{d(x^2 + 2x + 5)}}{x^2 + 2x + 5} = \hlR{\ln(x^2 + 2x + 5)}`,
              transitionLabel: 'Thay (2x + 2)dx = d(x² + 2x + 5)',
              explanation: tex`Gộp $(2x + 2)\,dx = d(x^2 + 2x + 5)$, ta được $\ln|x^2 + 2x + 5|$. Vì $\Delta' < 0$ và hệ số $a = 1 > 0$ nên $x^2 + 2x + 5 > 0$ với mọi $x$, ta bỏ luôn trị tuyệt đối (hằng số $C$ sẽ gộp chung ở bước cuối).`,
              narrationText: 'Với tích phân thứ nhất I 1, gộp 2 x cộng 2 nhân d x thành vi phân của mẫu số, ta thu được ngay ln của x bình cộng 2 x cộng 5. Không cần trị tuyệt đối vì mẫu số luôn dương.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-differential-table',
                  role: 'related',
                  whyUsed: 'Áp dụng công thức ∫ u\'(x)/u(x) dx = ln|u(x)|.',
                  mappings: [
                    { symbolLatex: tex`u(x)`, expressionLatex: tex`x^2 + 2x + 5`, note: 'Luôn dương trên ℝ' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tử số bằng y hệt đạo hàm mẫu số.`,
                whyThisStep: tex`Giải quyết xong gọn một nửa bài toán chỉ trong 1 dòng.`,
                pitfallToAvoid: tex`Kiểm tra kỹ hệ số trước $\ln$: ở đây $(x^2+2x+5)' = 2x+2$ khớp nguyên vẹn nên hệ số là $1$ (không có $\frac{1}{2}$!).`
              }
            },
            {
              stepIndex: 6,
              title: 'Hoàn thành bình phương mẫu số cho tích phân thứ hai I₂',
              actionTag: 'Thêm bớt bình phương',
              latex: tex`x^2 + 2x + 5 = (\hlA{x^2 + 2x + 1}) + 4 = \hlR{(x + 1)^2 + 2^2}`,
              transitionLabel: 'Tách 5 = 1 + 4 tạo hằng đẳng thức',
              explanation: tex`Nhóm $x^2 + 2x + 1 = (x + 1)^2$, phần dư $5 - 1 = 4 = 2^2$. Mẫu số trở thành tổng hai bình phương $u^2 + a^2$ với $u = x + 1$ và $a = 2$.`,
              narrationText: 'Để tính I 2, ta hoàn thành bình phương mẫu số: tách 5 thành 1 cộng 4, nhóm x bình cộng 2 x cộng 1 thành x cộng 1 tất cả bình phương, cộng với 2 bình phương.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-id-square-sum',
                  role: 'prerequisite',
                  whyUsed: 'Hằng đẳng thức bình phương một tổng x² + 2x + 1 = (x + 1)².',
                  mappings: [
                    { symbolLatex: tex`a^2 + 2ab + b^2`, expressionLatex: tex`x^2 + 2\cdot x\cdot 1 + 1^2`, note: 'Tạo (x + 1)²' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tam thức bậc hai $x^2 + bx + c$ có $\Delta < 0$.`,
                whyThisStep: tex`Mọi tam thức bậc hai vô nghiệm thực đều viết được thành $(x + p)^2 + a^2$ để khớp công thức $\arctan$.`,
                pitfallToAvoid: tex`Nhớ viết $4 = 2^2$ để thấy rõ $a = 2$ (tránh nhầm $a = 4$!).`
              }
            },
            {
              stepIndex: 7,
              title: 'Tính tích phân thứ hai I₂ ra hàm arctan',
              actionTag: 'Tính I₂ (dạng arctan)',
              latex: tex`I_2 = 3\int \frac{d(x + 1)}{\hlA{(x + 1)^2 + 2^2}} = 3 \cdot \hlR{\frac{1}{2}\arctan\left(\frac{x + 1}{2}\right)} = \hlR{\frac{3}{2}\arctan\left(\frac{x + 1}{2}\right)}`,
              transitionLabel: 'Áp dụng ∫ du/(u² + a²) = (1/a)arctan(u/a)',
              explanation: tex`Vì $dx = d(x + 1)$, áp dụng công thức $\int \frac{du}{u^2 + a^2} = \frac{1}{a}\arctan\frac{u}{a}$ với $u = x + 1$ và $a = 2$, nhân với hệ số $3$ ở ngoài được $\frac{3}{2}\arctan\left(\frac{x + 1}{2}\right)$.`,
              narrationText: 'Thay mẫu số đã gom bình phương vào I 2, vì d x bằng d của x cộng 1 nên áp dụng công thức nguyên hàm arctan với a bằng 2, ta được 3 nhân một phần hai arctan của x cộng 1 chia 2.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Công thức nguyên hàm ∫ du/(u² + a²) = (1/a)arctan(u/a).',
                  mappings: [
                    { symbolLatex: tex`u`, expressionLatex: tex`x + 1`, note: 'Biến dịch chuyển' },
                    { symbolLatex: tex`a`, expressionLatex: tex`2`, note: 'Hằng số a = 2' }
                  ]
                },
                {
                  formulaId: 'calc1-ch5-differential-table',
                  role: 'related',
                  whyUsed: 'Đưa dx = d(x + 1) vào vi phân.',
                  mappings: [
                    { symbolLatex: tex`dx`, expressionLatex: tex`d(x + 1)`, note: 'Hệ số góc bằng 1' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dạng chuẩn $\int \frac{du}{u^2 + a^2}$.`,
                whyThisStep: tex`Ra ngay kết quả hàm lượng giác ngược mà không cần đổi biến phụ.`,
                pitfallToAvoid: tex`Tuyệt đối không quên hệ số $\frac{1}{a} = \frac{1}{2}$ đứng trước $\arctan$!`
              }
            },
            {
              stepIndex: 8,
              title: 'Cộng hai kết quả I₁ + I₂ và thêm hằng số C',
              actionTag: 'Tổng hợp kết quả',
              latex: tex`I = I_1 + I_2 + C = \hlR{\ln(x^2 + 2x + 5) + \frac{3}{2}\arctan\left(\frac{x + 1}{2}\right) + C}`,
              transitionLabel: 'Gộp I = I₁ + I₂ + C',
              explanation: tex`Ghép hai kết quả từ Bước 5 và Bước 7 rồi cộng hằng số tích phân $C$, ta hoàn tất bài toán.`,
              narrationText: 'Ghép hai kết quả I 1 và I 2 lại rồi cộng hằng số tích phân C, ta thu được đáp án cuối cùng là ln của x bình cộng 2 x cộng 5, cộng ba phần hai arctan của x cộng 1 tất cả chia 2, cộng C.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-rational-fractions',
                  role: 'primary',
                  whyUsed: 'Tổng hợp nguyên hàm phân thức Loại 3 gồm thành phần logarit và thành phần arctan.',
                  mappings: [
                    { symbolLatex: tex`I_1`, expressionLatex: tex`\ln(x^2 + 2x + 5)`, note: 'Thành phần logarit' },
                    { symbolLatex: tex`I_2`, expressionLatex: tex`\frac{3}{2}\arctan\left(\frac{x + 1}{2}\right)`, note: 'Thành phần arctan' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Một số hạng $\ln(\text{mẫu bậc 2})$ đi kèm một số hạng $\arctan$.`,
                whyThisStep: tex`Mọi bài $\int \frac{Mx+N}{ax^2+bx+c}\,dx$ với $\Delta < 0, M \neq 0$ đều có cấu trúc đáp án gồm cặp đôi $(\ln + \arctan)$ này!`,
                pitfallToAvoid: tex`Đừng quên đóng mở ngoặc đầy đủ cho đối số $\left(\frac{x + 1}{2}\right)$ của $\arctan$.`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'calc1-ch5-q9-partial-form',
          question: tex`Dạng tách hệ số bất định ĐÚNG cho phân thức $\frac{2x - 1}{(x - 1)^2(x^2 + 4)}$ là dạng nào sau đây?`,
          options: [
            tex`\frac{A}{x - 1} + \frac{B}{(x - 1)^2} + \frac{Cx + D}{x^2 + 4}`,
            tex`\frac{A}{(x - 1)^2} + \frac{Bx + C}{x^2 + 4}`,
            tex`\frac{A}{x - 1} + \frac{B}{(x - 1)^2} + \frac{C}{x^2 + 4}`,
            tex`\frac{Ax + B}{(x - 1)^2} + \frac{C}{x^2 + 4}`
          ],
          correctIndex: 0,
          explanation: tex`Nghiệm bội hai $(x - 1)^2$ cần đủ 2 phân thức bậc tăng dần $\frac{A}{x - 1} + \frac{B}{(x - 1)^2}$ (tử hằng số); nhân tử bậc hai vô nghiệm thực $x^2 + 4$ cần tử bậc nhất $\frac{Cx + D}{x^2 + 4}$.`
        },
        {
          id: 'calc1-ch5-q10-repeated-root',
          question: tex`Nguyên hàm $\int \frac{3}{(x - 2)^3}\,dx$ bằng biểu thức nào?`,
          options: [
            tex`3\ln|x - 2|^3 + C`,
            tex`-\frac{3}{2(x - 2)^2} + C`,
            tex`-\frac{3}{(x - 2)^2} + C`,
            tex`\frac{3}{2(x - 2)^2} + C`
          ],
          correctIndex: 1,
          explanation: tex`Viết $\frac{3}{(x - 2)^3} = 3(x - 2)^{-3}$. Áp dụng nguyên hàm lũy thừa với $\alpha = -3 \neq -1$: $3\frac{(x - 2)^{-3 + 1}}{-3 + 1} + C = 3\frac{(x - 2)^{-2}}{-2} + C = -\frac{3}{2(x - 2)^2} + C$.`
        }
      ]
    },

    // =========================================================================
    // 6. TÍCH PHÂN HÀM LƯỢNG GIÁC & PHÉP THẾ VẠN NĂNG WEIERSTRASS
    // =========================================================================
    {
      id: 'calc1-ch5-trig-integrals-weierstrass',
      kind: 'main',
      courseId: 'calc1',
      chapterId: 'calc1-ch5-indefinite-integrals',
      order: 6,
      universityTopic: 'Giải tích 1 — Tích phân hàm lượng giác & Phép thế Weierstrass',
      title: 'Tích phân Hàm lượng giác & Phép thế Vạn năng Weierstrass t = tan(x/2)',
      shortTitle: 'Tích phân lượng giác & Weierstrass',
      level: 'nang-cao',
      formulaLatex: tex`t = \tan\frac{x}{2} \implies dx = \frac{2\,dt}{1 + t^2}, \quad \sin x = \frac{2t}{1 + t^2}, \quad \cos x = \frac{1 - t^2}{1 + t^2}`,
      conditionsLatex: tex`x \neq \pi + 2k\pi \quad (k \in \mathbb{Z})`,
      plainLanguage: tex`Tích phân lượng giác chia làm 3 tầng vũ khí từ nhanh đến "hạng nặng": **(1)** Dạng $\sin^m x \cos^n x$: hễ anh nào mũ lẻ thì bứt 1 thừa số nhét vào vi phân, cả hai cùng mũ chẵn thì hạ bậc; **(2)** Tích các góc khác nhau $\sin(ax)\cos(bx)$: đổi tích thành tổng; **(3)** Phân thức lượng giác bất kỳ $R(\sin x, \cos x)$: dùng **Phép thế vạn năng Weierstrass** $t = \tan\frac{x}{2}$ biến mọi hàm lượng giác thành phân thức hữu tỉ theo $t$!`,
      miniExampleLatex: tex`\int \sin^2 x \cos x\,dx = \int \sin^2 x\,d(\sin x) = \frac{\sin^3 x}{3} + C`,
      miniExampleNote: tex`$\cos x$ có mũ $1$ (lẻ) nên đưa ngay $\cos x\,dx = d(\sin x)$ vào vi phân trong 1 dòng!`,
      variants: [
        {
          title: 'Dạng lũy thừa ∫ sin^m x cos^n x dx (Mũ lẻ tách 1 — Mũ chẵn hạ bậc)',
          latex: tex`\begin{cases} m = 2k + 1 \text{ (lẻ)} \implies \sin x\,dx = -d(\cos x),\; \text{đặt } u = \cos x \\ n = 2k + 1 \text{ (lẻ)} \implies \cos x\,dx = d(\sin x),\; \text{đặt } u = \sin x \\ m,\; n \text{ cùng chẵn} \implies \sin^2 x = \frac{1 - \cos 2x}{2},\; \cos^2 x = \frac{1 + \cos 2x}{2},\; \sin x\cos x = \frac{\sin 2x}{2} \end{cases}`,
          note: tex`Nếu cả $m$ và $n$ cùng lẻ, hãy ưu tiên tách hàm nào có **số mũ lẻ nhỏ hơn** để không phải khai triển nhị thức bậc cao!`
        },
        {
          title: 'Dạng tích hai góc khác nhau ∫ sin(ax)cos(bx) dx (Tích thành Tổng)',
          latex: tex`\sin A\cos B = \frac{1}{2}[\sin(A + B) + \sin(A - B)], \qquad \cos A\cos B = \frac{1}{2}[\cos(A - B) + \cos(A + B)]`,
          note: tex`Cùng với $\sin A\sin B = \frac{1}{2}[\cos(A - B) - \cos(A + B)]$ giúp tách tích thành tổng các hàm lượng giác bậc nhất lấy nguyên hàm tức thì.`
        },
        {
          title: 'Trường hợp đặc biệt rút gọn (Không cần dùng tới tan(x/2) bậc cao!)',
          latex: tex`R(-\sin x, -\cos x) = R(\sin x, \cos x) \implies t = \tan x, \quad dx = \frac{dt}{1 + t^2}, \quad \sin^2 x = \frac{t^2}{1 + t^2}, \quad \cos^2 x = \frac{1}{1 + t^2}`,
          note: tex`Khi hàm dưới tích phân không đổi nếu thay đồng thời $(\sin x, \cos x) \to (-\sin x, -\cos x)$ (ví dụ $\int \frac{dx}{a\sin^2 x + b\cos^2 x + c}$), đặt $t = \tan x$ bậc mẫu thấp hơn hẳn so với $t = \tan\frac{x}{2}$!`
        }
      ],
      patternRecognition: [
        tex`Tích lũy thừa $\int \sin^m x \cos^n x\,dx$ hoặc $\int \tan^m x \sec^n x\,dx$.`,
        tex`Phân thức bậc nhất của $\sin x, \cos x$ dưới mẫu dạng $\int \frac{dx}{a + b\cos x + c\sin x}$ $\longrightarrow$ dùng ngay phép thế vạn năng Weierstrass $t = \tan\frac{x}{2}$.`,
        tex`Phân thức chỉ chứa $\sin^2 x$, $\cos^2 x$, $\sin x\cos x$, $\tan x$ $\longrightarrow$ chia tử và mẫu cho $\cos^2 x$ rồi đặt $t = \tan x$.`
      ],
      patternKeywords: [
        'tich phan luong giac',
        'phep the van nang Weierstrass',
        't = tan(x/2)',
        'mu le tach 1',
        'mu chan ha bac',
        'tich thanh tong'
      ],
      examTips: [
        tex`Quy tắc kiểm tra **3 trường hợp đặc biệt của $R(\sin x, \cos x)$** trước khi dùng Weierstrass: (1) Lẻ đối với $\sin x$ ($R(-\sin x, \cos x) = -R$) $\to u = \cos x$; (2) Lẻ đối với $\cos x$ ($R(\sin x, -\cos x) = -R$) $\to u = \sin x$; (3) Chẵn đối với cả hai ($R(-\sin x, -\cos x) = R$) $\to u = \tan x$. Chỉ khi cả 3 đều trượt mới rút "đại bác" $t = \tan\frac{x}{2}$!`,
        tex`Khi dùng $t = \tan\frac{x}{2}$, cả $dx$, $\sin x$ và $\cos x$ đều có chung mẫu số $1 + t^2$, nên với bài $\int \frac{dx}{a + b\cos x + c\sin x}$, mẫu $1 + t^2$ ở tử và mẫu LUÔN triệt tiêu sạch sẽ ở ngay bước quy đồng đầu tiên!`,
        tex`Gặp $\int \frac{dx}{\sin x}$ hoặc $\int \frac{dx}{\cos x}$: có thể dùng $t = \tan\frac{x}{2}$ (ra ngay $\int \frac{dt}{t} = \ln\left|\tan\frac{x}{2}\right| + C$) cực nhanh trong 2 dòng.`
      ],
      classicMistakes: [
        tex`Quên dấu trừ khi đưa $\sin x\,dx$ vào vi phân: viết sai $\sin x\,dx = d(\cos x)$ thay vì $\sin x\,dx = -d(\cos x)$!`,
        tex`Quên số $2$ trên tử của $dx$ trong phép thế Weierstrass: viết sai $dx = \frac{dt}{1 + t^2}$ thay vì $dx = \frac{2\,dt}{1 + t^2}$ (số $2$ xuất phát từ nửa góc $\frac{x}{2}$!).`,
        tex`Viết ngược tử số của $\cos x$ trong phép thế Weierstrass thành $\frac{t^2 - 1}{1 + t^2}$ thay vì $\frac{1 - t^2}{1 + t^2}$ (nhớ kiểm tra tại $x = 0 \Rightarrow t = 0$ thì $\cos 0 = +1$, nên tử phải là $1 - t^2$!).`
      ],
      prerequisiteIds: [
        'pre-trig-fundamental',
        'pre-trig-power-reduction',
        'pre-trig-sum-product',
        'pre-trig-half-angle-t',
        'pre-int-basic-table',
        'pre-arith-frac-common'
      ],
      relatedFormulaIds: [
        'calc1-ch5-sub-type1',
        'calc1-ch5-rational-fractions',
        'calc1-ch5-differential-table'
      ],
      workedExamples: [
        {
          id: 'calc1-ch5-ex11-trig-odd-power',
          difficulty: 'de',
          title: 'Dạng sin^m x cos^n x có mũ lẻ: Kỹ thuật bứt 1 thừa số đưa vào vi phân',
          problemStatement: tex`Tính tích phân bất định $I = \int \sin^3 x \cos^2 x\,dx$.`,
          problemLatex: tex`I = \int \sin^3 x \cos^2 x\,dx`,
          goalSummary: tex`Tách $\sin^3 x = \sin^2 x \cdot \sin x$, đổi $\sin^2 x = 1 - \cos^2 x$ và ghép $\sin x\,dx = -d(\cos x)$ để đưa về tích phân đa thức theo $u = \cos x$.`,
          finalAnswerLatex: tex`I = \frac{\cos^5 x}{5} - \frac{\cos^3 x}{3} + C`,
          steps: [
            {
              stepIndex: 1,
              title: 'Nhận diện số mũ lẻ của sin x và tách 1 thừa số sin x',
              actionTag: 'Tách thừa số mũ lẻ',
              latex: tex`I = \int \hlT{\sin^3 x} \cos^2 x\,dx = \int \hlR{\sin^2 x} \cdot \cos^2 x \cdot \hlM{\sin x\,dx}`,
              transitionLabel: 'Đề bài xuất phát (m = 3 lẻ, n = 2 chẵn)',
              explanation: tex`Số mũ của $\sin x$ là $m = 3$ (lẻ), nên ta tách $\sin^3 x = \sin^2 x \cdot \sin x$, đưa thừa số lẻ $\sin x$ ra đứng sát $dx$ làm mồi vi phân.`,
              narrationText: 'Quan sát tích phân, số mũ của sin x là 3 là một số lẻ. Theo khẩu quyết mũ lẻ tách 1, ta tách sin mũ 3 thành sin bình phương nhân với sin x đứng cạnh d x.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-trig-integrals-weierstrass',
                  role: 'primary',
                  whyUsed: 'Quy tắc giải ∫ sin^m x cos^n x dx khi m là số lẻ.',
                  mappings: [
                    { symbolLatex: tex`m`, expressionLatex: tex`3`, note: 'Số mũ lẻ của sin x' },
                    { symbolLatex: tex`n`, expressionLatex: tex`2`, note: 'Số mũ của cos x' }
                  ]
                },
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: 'Tách lũy thừa a³ = a² · a.',
                  mappings: [
                    { symbolLatex: tex`\sin^3 x`, expressionLatex: tex`\sin^2 x \cdot \sin x`, note: 'Chừa lại mũ chẵn sin²x' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Ít nhất một trong hai hàm $\sin x, \cos x$ mang số mũ lẻ.`,
                whyThisStep: tex`Sau khi bứt đi $1$ bậc, phần còn lại $\sin^2 x$ mang mũ chẵn nên dễ dàng đổi sạch sang $\cos^2 x$!`,
                pitfallToAvoid: tex`Đừng hạ bậc $\cos^2 x$ khi bên cạnh đã có $\sin^3 x$ mũ lẻ — tách mũ lẻ giải nhanh gấp ba lần hạ bậc.`
              }
            },
            {
              stepIndex: 2,
              title: 'Đổi sin²x sang cos²x nhờ hệ thức lượng giác cơ bản',
              actionTag: 'Đổi sin²x = 1 - cos²x',
              latex: tex`I = \int (\hlR{1 - \cos^2 x})\cos^2 x \cdot \sin x\,dx`,
              transitionLabel: 'Thay sin²x = 1 - cos²x',
              explanation: tex`Từ $\sin^2 x + \cos^2 x = 1 \implies \sin^2 x = 1 - \cos^2 x$. Lúc này toàn bộ phần đứng trước $\sin x\,dx$ chỉ còn phụ thuộc vào $\cos x$.`,
              narrationText: 'Áp dụng hệ thức lượng giác cơ bản, ta thay sin bình phương x bằng 1 trừ cos bình phương x để đồng nhất biểu thức theo cos x.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-fundamental',
                  role: 'prerequisite',
                  whyUsed: 'Hệ thức sin²x + cos²x = 1 ⇒ sin²x = 1 - cos²x.',
                  mappings: [
                    { symbolLatex: tex`\sin^2 x`, expressionLatex: tex`1 - \cos^2 x`, note: 'Chuyển hoàn toàn sang cos x' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cụm vi phân ở đuôi là $\sin x\,dx$ (đạo hàm của $\cos x$), nên phần thân phải viết toàn bộ theo $\cos x$.`,
                whyThisStep: tex`Chuẩn bị sẵn cấu trúc $f(\cos x)\cdot \sin x\,dx$.`,
                pitfallToAvoid: tex`Nhớ đóng ngoặc cho $(1 - \cos^2 x)$ vì cả cụm này nhân với $\cos^2 x$.`
              }
            },
            {
              stepIndex: 3,
              title: 'Đưa sin x dx vào vi phân của cos x (Chú ý dấu trừ!)',
              actionTag: 'Đưa vào vi phân',
              latex: tex`I = \int (1 - \cos^2 x)\cos^2 x \cdot \big(\hlM{-d(\cos x)}\big)`,
              transitionLabel: 'Vì (cos x)\' = -sin x ⇒ sin x dx = -d(cos x)',
              explanation: tex`Vì $d(\cos x) = -\sin x\,dx$ nên $\sin x\,dx = -d(\cos x)$. Đây là chỗ phải tập trung cao độ để không sót dấu trừ!`,
              narrationText: 'Vì đạo hàm của cos x bằng trừ sin x nên cụm sin x nhân d x bằng trừ d của cos x. Hãy đặc biệt chú ý dấu trừ vừa xuất hiện này.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-differential-table',
                  role: 'related',
                  whyUsed: 'Đưa thừa số sin x vào dấu vi phân d(cos x).',
                  mappings: [
                    { symbolLatex: tex`\sin x\,dx`, expressionLatex: tex`-d(\cos x)`, note: 'Đổi dấu do đạo hàm cos' }
                  ]
                },
                {
                  formulaId: 'pre-deriv-trig-inv-hyp',
                  role: 'prerequisite',
                  whyUsed: 'Đạo hàm (cos x)\' = -sin x.',
                  mappings: [
                    { symbolLatex: tex`(\cos x)'`, expressionLatex: tex`-\sin x`, note: 'Nguồn gốc của dấu âm' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đưa $\sin x\,dx$ vào $d(\cos x)$ LUÔN sinh ra dấu trừ.`,
                whyThisStep: tex`Đưa cả tích phân về biến hợp duy nhất $u = \cos x$.`,
                pitfallToAvoid: tex`Sai dấu trừ ở bước này sẽ làm hai hạng tử cuối bài bị đảo dấu ngược hoàn toàn!`
              }
            },
            {
              stepIndex: 4,
              title: 'Đặt u = cos x và nhân dấu trừ vào trong ngoặc (1 - u²)',
              actionTag: 'Đặt u = cos x & Đổi dấu ngoặc',
              latex: tex`\text{Đặt } \hlM{u = \cos x} \implies I = \int -(1 - u^2)u^2\,du = \int \hlR{(u^2 - 1)u^2}\,du`,
              transitionLabel: 'Đưa dấu trừ vào -(1 - u²) = u² - 1',
              explanation: tex`Đặt $u = \cos x$ và dùng dấu trừ nhân thẳng vào $(1 - u^2)$ để đảo thứ tự thành $(u^2 - 1)$, vừa đẹp mắt vừa không sợ rớt dấu trừ ở ngoài dấu tích phân!`,
              narrationText: 'Đặt u bằng cos x, đồng thời lấy dấu trừ nhân vào trong ngoặc 1 trừ u bình để đảo thành u bình trừ 1 nhân với u bình d u.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-sub-type1',
                  role: 'related',
                  whyUsed: 'Đổi biến u = cos x làm gọn biểu thức đa thức.',
                  mappings: [
                    { symbolLatex: tex`u`, expressionLatex: tex`\cos x`, note: 'Ẩn phụ u' }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Đảo dấu hiệu số: -(a - b) = b - a.',
                  mappings: [
                    { symbolLatex: tex`-(1 - u^2)`, expressionLatex: tex`u^2 - 1`, note: 'Khử dấu trừ ngoài tích phân' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tích $-(1 - u^2)$ có dấu trừ bên ngoài ngoặc.`,
                whyThisStep: tex`Mẹo nhét dấu trừ vào đảo hiệu $-(1 - u^2) = u^2 - 1$ giúp triệt tiêu nguy cơ bỏ quên dấu trừ ở đầu dòng các bước sau.`,
                pitfallToAvoid: tex`Đổi dấu phải đổi cả hai: $-1$ và $+u^2$, viết thành $u^2 - 1$.`
              }
            },
            {
              stepIndex: 5,
              title: 'Nhân phân phối đa thức theo u',
              actionTag: 'Nhân phân phối',
              latex: tex`I = \int \left(\hlR{u^4 - u^2}\right)du`,
              transitionLabel: 'Nhân u² vào (u² - 1)',
              explanation: tex`Nhân phân phối $(u^2 - 1)u^2 = u^4 - u^2$.`,
              narrationText: 'Nhân phân phối u bình phương vào trong ngoặc, ta được tích phân của u mũ 4 trừ u bình phương.',
              durationMs: 3600,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Nhân đơn thức với đa thức.',
                  mappings: [
                    { symbolLatex: tex`(u^2 - 1)u^2`, expressionLatex: tex`u^4 - u^2`, note: 'Đa thức dạng chuẩn' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hiệu hai lũy thừa cơ bản $u^4$ và $u^2$.`,
                whyThisStep: tex`Sẵn sàng áp dụng bảng nguyên hàm lũy thừa.`,
                pitfallToAvoid: tex`Cộng số mũ chính xác: $u^2 \cdot u^2 = u^{2+2} = u^4$.`
              }
            },
            {
              stepIndex: 6,
              title: 'Lấy nguyên hàm từng hạng tử theo biến u',
              actionTag: 'Lấy nguyên hàm',
              latex: tex`I = \hlR{\frac{u^5}{5} - \frac{u^3}{3}} + C`,
              transitionLabel: 'Áp dụng nguyên hàm lũy thừa',
              explanation: tex`Nguyên hàm của $u^4$ là $\frac{u^5}{5}$, nguyên hàm của $u^2$ là $\frac{u^3}{3}$, cộng hằng số tích phân $C$.`,
              narrationText: 'Lấy nguyên hàm theo biến u, ta được u mũ 5 chia 5 trừ đi u mũ 3 chia 3, cộng hằng số C.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Công thức nguyên hàm ∫ u^α du = u^(α+1)/(α+1).',
                  mappings: [
                    { symbolLatex: tex`\int u^4\,du`, expressionLatex: tex`\frac{u^5}{5}`, note: 'α = 4' },
                    { symbolLatex: tex`\int u^2\,du`, expressionLatex: tex`\frac{u^3}{3}`, note: 'α = 2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Biểu thức nguyên hàm theo ẩn phụ $u$.`,
                whyThisStep: tex`Hoàn thành phép lấy nguyên hàm đại số.`,
                pitfallToAvoid: tex`Nhớ còn bước cuối trả $u$ về $\cos x$.`
              }
            },
            {
              stepIndex: 7,
              title: 'Trả lại biến gốc u = cos x',
              actionTag: 'Trả biến gốc',
              latex: tex`I = \hlR{\frac{\cos^5 x}{5} - \frac{\cos^3 x}{3} + C}`,
              transitionLabel: 'Thay u = cos x',
              explanation: tex`Thay $u = \cos x$ trở lại, ta thu được kết quả cuối cùng $\frac{\cos^5 x}{5} - \frac{\cos^3 x}{3} + C$.`,
              narrationText: 'Cuối cùng, thay u bằng cos x trở lại, ta có kết quả cos mũ 5 của x chia 5 trừ đi cos mũ 3 của x chia 3, cộng C.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-trig-integrals-weierstrass',
                  role: 'primary',
                  whyUsed: 'Hoàn trả biến lượng giác ban đầu u = cos x.',
                  mappings: [
                    { symbolLatex: tex`u^5`, expressionLatex: tex`\cos^5 x`, note: 'Lũy thừa bậc 5 của cos x' },
                    { symbolLatex: tex`u^3`, expressionLatex: tex`\cos^3 x`, note: 'Lũy thừa bậc 3 của cos x' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đạo hàm thử: $\cos^4 x(-\sin x) - \cos^2 x(-\sin x) = \cos^2 x\sin x(1 - \cos^2 x) = \sin^3 x\cos^2 x$!`,
                whyThisStep: tex`Kiểm tra đạo hàm khớp đề bài 100% đảm bảo không hề sai dấu trừ.`,
                pitfallToAvoid: tex`Ký hiệu chuẩn là $\cos^5 x$ (nghĩa là $(\cos x)^5$), không viết $\cos x^5$ dễ gây hiểu nhầm với $\cos(x^5)$.`
              }
            }
          ]
        },
        {
          id: 'calc1-ch5-ex12-weierstrass',
          difficulty: 'kho',
          title: 'Phép thế vạn năng Weierstrass t = tan(x/2) cho phân thức lượng giác',
          problemStatement: tex`Tính tích phân bất định $I = \int \frac{dx}{3 + 5\cos x}$.`,
          problemLatex: tex`I = \int \frac{dx}{3 + 5\cos x}`,
          goalSummary: tex`Dùng phép thế vạn năng Weierstrass $t = \tan\frac{x}{2}$ để chuyển phân thức lượng giác về tích phân hữu tỉ $\int \frac{dt}{4 - t^2}$.`,
          finalAnswerLatex: tex`I = \frac{1}{4}\ln\left|\frac{2 + \tan\frac{x}{2}}{2 - \tan\frac{x}{2}}\right| + C`,
          steps: [
            {
              stepIndex: 1,
              title: 'Nhận diện phân thức hữu tỉ theo cos x bậc nhất dưới mẫu',
              actionTag: 'Nhận diện Weierstrass',
              latex: tex`I = \int \frac{\hlT{dx}}{3 + 5\hlT{\cos x}}`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Biểu thức $R(\sin x, \cos x) = \frac{1}{3 + 5\cos x}$ không lẻ theo $\cos x$, trên tử cũng không có $\sin x$ để đặt $u = \cos x$, và không chẵn với cả cặp $(-\sin x, -\cos x)$. Đây là bài toán chuẩn mực dùng phép thế vạn năng Weierstrass $t = \tan\frac{x}{2}$.`,
              narrationText: 'Mẫu số là 3 cộng 5 cos x còn trên tử không có sin x, các phép đặt thông thường đều không áp dụng được. Ta kích hoạt phép thế vạn năng Weierstrass t bằng tan của x chia 2.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-trig-integrals-weierstrass',
                  role: 'primary',
                  whyUsed: 'Nhận diện dạng ∫ dx / (a + b cos x) cần dùng phép thế vạn năng t = tan(x/2).',
                  mappings: [
                    { symbolLatex: tex`R(\sin x, \cos x)`, expressionLatex: tex`\frac{1}{3 + 5\cos x}`, note: 'Phân thức lượng giác tổng quát' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mẫu số dạng $a + b\cos x + c\sin x$ với hằng số $a \neq 0$.`,
                whyThisStep: tex`Phép thế Weierstrass biến 100% biểu thức lượng giác thành đa thức hữu tỉ bậc hai theo $t$.`,
                pitfallToAvoid: tex`Đừng nhân liên hợp $3 - 5\cos x$ vì $9 - 25\cos^2 x$ không bằng $\sin^2 x$ (do $3 \neq 5$)!`
              }
            },
            {
              stepIndex: 2,
              title: 'Thiết lập bộ ba công thức thế Weierstrass theo t = tan(x/2)',
              actionTag: 'Đặt t = tan(x/2)',
              latex: tex`\text{Đặt } \hlM{t = \tan\frac{x}{2}} \implies \hlR{dx = \frac{2\,dt}{1 + t^2}}, \qquad \hlR{\cos x = \frac{1 - t^2}{1 + t^2}}`,
              transitionLabel: 'Viết dx và cos x theo t',
              explanation: tex`Với $t = \tan\frac{x}{2}$ ($x \neq \pi + 2k\pi$), ta có công thức chia đôi góc $\cos x = \frac{1 - t^2}{1 + t^2}$ và vi phân $dx = \frac{2\,dt}{1 + t^2}$.`,
              narrationText: 'Đặt t bằng tan của x chia 2, ta viết bộ công thức chuẩn: d x bằng 2 d t chia 1 cộng t bình phương, và cos x bằng 1 trừ t bình chia 1 cộng t bình.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-trig-integrals-weierstrass',
                  role: 'primary',
                  whyUsed: 'Công thức đổi vi phân dx và hàm cos x theo ẩn phụ Weierstrass.',
                  mappings: [
                    { symbolLatex: tex`dx`, expressionLatex: tex`\frac{2\,dt}{1 + t^2}`, note: 'Có thừa số 2 trên tử' },
                    { symbolLatex: tex`\cos x`, expressionLatex: tex`\frac{1 - t^2}{1 + t^2}`, note: 'Tử là 1 - t²' }
                  ]
                },
                {
                  formulaId: 'pre-trig-half-angle-t',
                  role: 'prerequisite',
                  whyUsed: 'Công thức lượng giác biểu diễn cos x qua t = tan(x/2).',
                  mappings: [
                    { symbolLatex: tex`\tan\frac{x}{2}`, expressionLatex: tex`t`, note: 'Ẩn phụ nửa góc' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cả $dx$ và $\cos x$ đều có chung mẫu số $(1 + t^2)$.`,
                whyThisStep: tex`Viết rõ cả hai đại lượng ra trước khi thế vào phân số tầng để tránh nhầm lẫn.`,
                pitfallToAvoid: tex`Kiểm tra nhanh: có số $2$ trong $2\,dt$ chưa? Tử của $\cos x$ đúng là $1 - t^2$ (chứ không phải $t^2 - 1$) chưa?`
              }
            },
            {
              stepIndex: 3,
              title: 'Thế dx và cos x vào tích phân ban đầu',
              actionTag: 'Thế vào tích phân',
              latex: tex`I = \int \frac{\hlA{\frac{2\,dt}{1 + t^2}}}{3 + 5 \cdot \hlA{\frac{1 - t^2}{1 + t^2}}}`,
              transitionLabel: 'Thay dx và cos x theo t',
              explanation: tex`Thay trực tiếp hai biểu thức theo $t$ vào tử số và mẫu số của tích phân.`,
              narrationText: 'Thay d x và cos x vừa lập vào tử số và mẫu số của tích phân I.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-trig-integrals-weierstrass',
                  role: 'primary',
                  whyUsed: 'Chuyển tích phân lượng giác sang tích phân phân thức hữu tỉ theo t.',
                  mappings: [
                    { symbolLatex: tex`3 + 5\cos x`, expressionLatex: tex`3 + 5\cdot\frac{1 - t^2}{1 + t^2}`, note: 'Mẫu số mới theo t' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Phân thức hai tầng có cùng mẫu phụ $(1 + t^2)$.`,
                whyThisStep: tex`Bước tiếp theo chỉ cần nhân cả tử và mẫu với $(1 + t^2)$ là phân thức hai tầng biến mất ngay!`,
                pitfallToAvoid: tex`Số $3$ dưới mẫu đứng riêng lẻ, lát quy đồng nhớ phải nhân $3$ với $(1 + t^2)$!`
              }
            },
            {
              stepIndex: 4,
              title: 'Quy đồng mẫu số 1 + t² và triệt tiêu phân số tầng',
              actionTag: 'Quy đồng & Triệt tiêu',
              latex: tex`I = \int \frac{\frac{2\,dt}{\hlC{1 + t^2}}}{\frac{3(1 + t^2) + 5(1 - t^2)}{\hlC{1 + t^2}}} = \int \frac{2\,dt}{\hlR{3(1 + t^2) + 5(1 - t^2)}}`,
              transitionLabel: 'Quy đồng mẫu dưới và khử (1 + t²)',
              explanation: tex`Quy đồng mẫu dưới được $\frac{3(1 + t^2) + 5(1 - t^2)}{1 + t^2}$, sau đó triệt tiêu mẫu chung $1 + t^2$ của tử lớn và mẫu lớn.`,
              narrationText: 'Quy đồng mẫu số ở tầng dưới bằng cách nhân 3 với 1 cộng t bình, sau đó triệt tiêu mẫu chung 1 cộng t bình ở cả trên và dưới.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Quy đồng mẫu thức a + b/c = (ac + b)/c.',
                  mappings: [
                    { symbolLatex: tex`3 + \frac{5(1-t^2)}{1+t^2}`, expressionLatex: tex`\frac{3(1+t^2) + 5(1-t^2)}{1+t^2}`, note: 'Mẫu chung 1 + t²' }
                  ]
                },
                {
                  formulaId: 'pre-arith-frac-muldiv',
                  role: 'prerequisite',
                  whyUsed: 'Rút gọn hai phân số có cùng mẫu số (A/M) / (B/M) = A/B.',
                  mappings: [
                    { symbolLatex: tex`M`, expressionLatex: tex`1 + t^2`, note: 'Luôn dương nên khác 0 với mọi t' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mẫu $(1 + t^2)$ biến mất hoàn toàn, chỉ còn lại đa thức bậc hai đơn giản dưới mẫu.`,
                whyThisStep: tex`Đây là phép màu cố định của Weierstrass cho mọi mẫu bậc nhất theo $\sin x, \cos x$.`,
                pitfallToAvoid: tex`Quên nhân $3$ với $(1 + t^2)$ (viết sai $3 + 5(1 - t^2)$) là lỗi sai phổ biến số 1 ở bước này!`
              }
            },
            {
              stepIndex: 5,
              title: 'Nhân phá ngoặc và thu gọn đa thức mẫu số',
              actionTag: 'Thu gọn mẫu số',
              latex: tex`3(1 + t^2) + 5(1 - t^2) = 3 + 3t^2 + 5 - 5t^2 = \hlR{8 - 2t^2} = \hlR{2(4 - t^2)}`,
              transitionLabel: 'Gom (3 + 5) và (3t² - 5t²)',
              explanation: tex`Nhân phân phối: $3 + 3t^2 + 5 - 5t^2 = 8 - 2t^2$. Đặt nhân tử chung $2$ ra ngoài được $2(4 - t^2)$.`,
              narrationText: 'Nhân phá ngoặc dưới mẫu: 3 cộng 5 bằng 8, 3 t bình trừ 5 t bình bằng trừ 2 t bình. Đặt nhân tử chung 2 ra ngoài ta được 2 nhân mở ngoặc 4 trừ t bình.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Nhân phân phối và đặt nhân tử chung 2.',
                  mappings: [
                    { symbolLatex: tex`8 - 2t^2`, expressionLatex: tex`2(4 - t^2)`, note: 'Tách thừa số 2 để rút gọn với tử' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hệ số $3 - 5 = -2 < 0$ làm xuất hiện hiệu hai bình phương $4 - t^2$.`,
                whyThisStep: tex`Nếu đề là $\frac{dx}{5 + 3\cos x}$ thì mẫu sẽ ra $8 + 2t^2$ (dạng $\arctan$); còn ở đây $\frac{dx}{3 + 5\cos x}$ ($3 < 5$) nên mẫu ra hiệu bình phương $4 - t^2$ (dạng $\ln$)!`,
                pitfallToAvoid: tex`Tính cẩn thận dấu của $3t^2 - 5t^2 = -2t^2$ (dấu âm trước $t^2$).`
              }
            },
            {
              stepIndex: 6,
              title: 'Rút gọn thừa số 2 ở tử số và mẫu số',
              actionTag: 'Rút gọn phân thức',
              latex: tex`I = \int \frac{\hlC{2}\,dt}{\hlC{2}(4 - t^2)} = \int \frac{dt}{\hlR{2^2 - t^2}}`,
              transitionLabel: 'Chia cả tử và mẫu cho 2; viết 4 = 2²',
              explanation: tex`Triệt tiêu số $2$ trên tử và dưới mẫu, đồng thời viết $4 = 2^2$ để khớp đúng dạng bảng nguyên hàm mở rộng $\int \frac{dt}{a^2 - t^2}$ với $a = 2$.`,
              narrationText: 'Triệt tiêu thừa số 2 ở cả tử và mẫu, viết số 4 thành 2 bình phương, tích phân đưa về dạng chuẩn d t chia cho 2 bình phương trừ t bình phương.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-differential-table',
                  role: 'related',
                  whyUsed: 'Đưa về dạng chuẩn bảng nguyên hàm mở rộng ∫ du / (a² - u²).',
                  mappings: [
                    { symbolLatex: tex`a`, expressionLatex: tex`2`, note: 'Hằng số a = 2' },
                    { symbolLatex: tex`u`, expressionLatex: tex`t`, note: 'Biến t' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mẫu số là $a^2 - t^2$ ($a^2$ đứng trước, $t^2$ đứng sau).`,
                whyThisStep: tex`Dùng ngay bảng nguyên hàm mở rộng giúp tiết kiệm 3 dòng tách hệ số bất định.`,
                pitfallToAvoid: tex`Phân biệt kỹ $\frac{1}{a^2 - t^2} = \frac{1}{2a}\ln\left|\frac{a + t}{a - t}\right|$ với $\frac{1}{t^2 - a^2} = \frac{1}{2a}\ln\left|\frac{t - a}{t + a}\right|$ (ngược tử và mẫu trong $\ln$!).`
              }
            },
            {
              stepIndex: 7,
              title: 'Áp dụng công thức nguyên hàm hiệu hai bình phương a² - t²',
              actionTag: 'Lấy nguyên hàm',
              latex: tex`I = \frac{1}{2 \cdot 2}\hlR{\ln\left|\frac{2 + t}{2 - t}\right|} + C = \hlR{\frac{1}{4}\ln\left|\frac{2 + t}{2 - t}\right| + C}`,
              transitionLabel: 'Áp dụng ∫ dt/(a²-t²) = (1/2a)ln|(a+t)/(a-t)| + C',
              explanation: tex`Với $a = 2$, hệ số trước logarit là $\frac{1}{2a} = \frac{1}{2 \cdot 2} = \frac{1}{4}$, bên trong logarit là $\left|\frac{2 + t}{2 - t}\right|$.`,
              narrationText: 'Áp dụng công thức nguyên hàm mở rộng với a bằng 2, hệ số một trên hai a bằng một phần tư, nhân với ln trị tuyệt đối của 2 cộng t chia cho 2 trừ t, cộng C.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-differential-table',
                  role: 'related',
                  whyUsed: 'Công thức ∫ du/(a² - u²) = (1/(2a)) ln|(a + u)/(a - u)| + C.',
                  mappings: [
                    { symbolLatex: tex`\frac{1}{2a}`, expressionLatex: tex`\frac{1}{4}`, note: 'Với a = 2' },
                    { symbolLatex: tex`\frac{a + u}{a - u}`, expressionLatex: tex`\frac{2 + t}{2 - t}`, note: 'Dấu + ở trên tử vì mẫu là a² - t²' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tại sao tử là $2 + t$ mà không phải $2 - t$?`,
                whyThisStep: tex`Mẹo kiểm tra dấu siêu tốc: Đạo hàm $\ln(2 + t) - \ln(2 - t)$ ra $\frac{1}{2 + t} - \frac{-1}{2 - t} = \frac{1}{2+t} + \frac{1}{2-t} = \frac{4}{4 - t^2} > 0$ (cùng dấu dương với $\frac{1}{4 - t^2}$ khi $|t| < 2$)!`,
                pitfallToAvoid: tex`Nếu viết ngược $\frac{2 - t}{2 + t}$ thì đạo hàm sẽ bị ngược dấu âm $-\frac{1}{4 - t^2}$!`
              }
            },
            {
              stepIndex: 8,
              title: 'Trả lại biến gốc t = tan(x/2)',
              actionTag: 'Trả biến gốc',
              latex: tex`I = \hlR{\frac{1}{4}\ln\left|\frac{2 + \tan\frac{x}{2}}{2 - \tan\frac{x}{2}}\right| + C}`,
              transitionLabel: 'Thay t = tan(x/2)',
              explanation: tex`Thay ngược $t = \tan\frac{x}{2}$ vào biểu thức logarit, ta thu được họ nguyên hàm hoàn chỉnh.`,
              narrationText: 'Cuối cùng, thay t bằng tan của x chia 2 trở lại biểu thức, ta có đáp án hoàn chỉnh là một phần tư ln trị tuyệt đối của 2 cộng tan x chia 2 trên 2 trừ tan x chia 2, cộng C.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-trig-integrals-weierstrass',
                  role: 'primary',
                  whyUsed: 'Hoàn trả ẩn phụ Weierstrass t = tan(x/2) về biến x.',
                  mappings: [
                    { symbolLatex: tex`t`, expressionLatex: tex`\tan\frac{x}{2}`, note: 'Biểu thức theo biến gốc x' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đáp án chứa $\tan\frac{x}{2}$ kèm dấu trị tuyệt đối bắt buộc.`,
                whyThisStep: tex`Hoàn tất lời giải tích phân bất định.`,
                pitfallToAvoid: tex`Không được bỏ dấu giá trị tuyệt đối vì $\tan\frac{x}{2}$ có thể nhận mọi giá trị thực từ $-\infty$ đến $+\infty$, khiến $2 - \tan\frac{x}{2}$ có thể âm!`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'calc1-ch5-q11-weierstrass-sub',
          question: tex`Trong phép thế vạn năng Weierstrass $t = \tan\frac{x}{2}$, bộ ba biểu thức $(dx,\; \sin x,\; \cos x)$ theo $t$ là bộ nào sau đây?`,
          options: [
            tex`dx = \frac{2\,dt}{1 + t^2}, \quad \sin x = \frac{2t}{1 + t^2}, \quad \cos x = \frac{1 - t^2}{1 + t^2}`,
            tex`dx = \frac{dt}{1 + t^2}, \quad \sin x = \frac{2t}{1 + t^2}, \quad \cos x = \frac{1 - t^2}{1 + t^2}`,
            tex`dx = \frac{2\,dt}{1 + t^2}, \quad \sin x = \frac{2t}{1 - t^2}, \quad \cos x = \frac{t^2 - 1}{1 + t^2}`,
            tex`dx = \frac{2\,dt}{1 - t^2}, \quad \sin x = \frac{t}{1 + t^2}, \quad \cos x = \frac{1 - t^2}{1 + t^2}`
          ],
          correctIndex: 0,
          explanation: tex`Với $t = \tan\frac{x}{2}$, cả ba đại lượng đều có chung mẫu số $1 + t^2$: $dx = \frac{2\,dt}{1 + t^2}$ (có số $2$), $\sin x = \frac{2t}{1 + t^2}$ và $\cos x = \frac{1 - t^2}{1 + t^2}$ (còn $\tan x = \frac{2t}{1 - t^2}$ mới có mẫu $1 - t^2$).`
        },
        {
          id: 'calc1-ch5-q12-even-trig',
          question: tex`Để tính tích phân $I = \int \frac{dx}{\sin^2 x + 4\cos^2 x}$ nhanh và gọn nhất, ta nên chọn phép đổi biến nào?`,
          options: [
            tex`t = \sin x`,
            tex`t = \cos x`,
            tex`t = \tan x \quad \left(\text{chia tử và mẫu cho } \cos^2 x\right)`,
            tex`t = \tan\frac{x}{2}`
          ],
          correctIndex: 2,
          explanation: tex`Biểu thức $R(\sin x, \cos x) = \frac{1}{\sin^2 x + 4\cos^2 x}$ không đổi khi thay $(\sin x, \cos x) \to (-\sin x, -\cos x)$. Chia cả tử và mẫu cho $\cos^2 x$ được $\int \frac{dx / \cos^2 x}{\tan^2 x + 4}$, đặt $t = \tan x \implies dt = \frac{dx}{\cos^2 x}$ đưa ngay về $\int \frac{dt}{t^2 + 4} = \frac{1}{2}\arctan\left(\frac{\tan x}{2}\right) + C$ trong 2 dòng!`
        }
      ]
    },

    // =========================================================================
    // 7. TÍCH PHÂN HÀM VÔ TỈ & 3 PHÉP THẾ EULER
    // =========================================================================
    {
      id: 'calc1-ch5-irrational-euler',
      kind: 'main',
      courseId: 'calc1',
      chapterId: 'calc1-ch5-indefinite-integrals',
      order: 7,
      universityTopic: 'Giải tích 1 — Tích phân hàm vô tỉ & Ba phép thế Euler',
      title: 'Tích phân Hàm vô tỉ: Căn Phân tuyến tính, Căn Bậc hai & 3 Phép thế Euler',
      shortTitle: 'Hàm vô tỉ & 3 Phép thế Euler',
      level: 'nang-cao',
      formulaLatex: tex`t = \sqrt[n]{\frac{ax + b}{cx + d}}, \qquad \text{Euler 1 } (a > 0): \sqrt{ax^2 + bx + c} = t \pm x\sqrt{a}`,
      conditionsLatex: tex`ad - bc \neq 0; \quad ax^2 + bx + c \ge 0 \text{ trên miền lấy tích phân}`,
      plainLanguage: tex`Mục tiêu tối thượng của mọi tích phân hàm vô tỉ (chứa căn) là **hữu tỉ hóa** — tức tìm một phép đổi biến thông minh làm biến mất toàn bộ dấu căn để đưa về phân thức hữu tỉ $\frac{P(t)}{Q(t)}$! Với căn bậc $n$ của phân thức bậc nhất thì đặt $t$ bằng cả căn; với nhiều căn khác bậc $\sqrt[m]{x}, \sqrt[n]{x}$ thì đặt $x = t^{\operatorname{BCNN}(m,n)}$; còn với căn tam thức bậc hai phức tạp $\int R(x, \sqrt{ax^2+bx+c})\,dx$ thì **3 Phép thế Euler** chính là chìa khóa vạn năng khử $x^2$ để rút $x$ hữu tỉ theo $t$!`,
      miniExampleLatex: tex`\int \frac{dx}{1 + \sqrt{x}} \xrightarrow{x = t^2,\; dx = 2t\,dt} \int \frac{2t}{1 + t}\,dt = 2\big(t - \ln|1 + t|\big) + C = 2\sqrt{x} - 2\ln(1 + \sqrt{x}) + C`,
      miniExampleNote: tex`Đặt $x = t^2$ ($t = \sqrt{x} \ge 0$) khử căn ngay lập tức và biến thành phân thức hữu tỉ bậc nhất.`,
      variants: [
        {
          title: 'Dạng 1: Căn phân tuyến tính & Nhiều căn khác bậc (Quy đồng mẫu số mũ BCNN)',
          latex: tex`\int R\left(x,\; \sqrt[n]{\frac{ax + b}{cx + d}}\right)dx \xrightarrow{t^n = \frac{ax+b}{cx+d}} \int \tilde{R}(t)\,dt; \qquad \int R\big(x, x^{p_1/q_1}, x^{p_2/q_2}\big)dx \xrightarrow{x = t^{\operatorname{BCNN}(q_1, q_2)}} \int \tilde{R}(t)\,dt`,
          note: tex`Ví dụ bài toán vừa có $\sqrt{x}$ (mẫu $2$) vừa có $\sqrt[3]{x}$ (mẫu $3$) thì lấy $k = \operatorname{BCNN}(2, 3) = 6$, đặt $x = t^6$ sẽ làm $\sqrt{x} = t^3$ và $\sqrt[3]{x} = t^2$ mất sạch căn!`
        },
        {
          title: 'Dạng 2: Căn tam thức bậc hai cơ bản ∫ (Mx + N) / √(ax² + bx + c) dx',
          latex: tex`\int \frac{Mx + N}{\sqrt{ax^2 + bx + c}}\,dx = \frac{M}{2a}\int \frac{d(ax^2 + bx + c)}{\sqrt{ax^2 + bx + c}} + \left(N - \frac{Mb}{2a}\right)\int \frac{dx}{\sqrt{ax^2 + bx + c}}`,
          note: tex`Tương tự phân thức hữu tỉ: tách tử thành đạo hàm trong căn (nguyên hàm của $\frac{du}{\sqrt{u}}$ là $2\sqrt{u}$) cộng với hằng số (hoàn thành bình phương đưa về $\arcsin$ nếu $a < 0$, hoặc logarit dài $\ln|u + \sqrt{u^2 \pm k^2}|$ nếu $a > 0$).`
        },
        {
          title: 'Dạng 3: Ba Phép thế Euler hữu tỉ hóa ∫ R(x, √(ax² + bx + c)) dx',
          latex: tex`\begin{cases} \text{Euler 1 } (a > 0): & \sqrt{ax^2 + bx + c} = t \pm x\sqrt{a} \\ \text{Euler 2 } (c > 0): & \sqrt{ax^2 + bx + c} = xt \pm \sqrt{c} \\ \text{Euler 3 } (\Delta > 0,\; \text{nghiệm } x_1, x_2): & \sqrt{a(x - x_1)(x - x_2)} = t(x - x_1) \end{cases}`,
          note: tex`Cơ chế chung của cả 3 phép thế Euler: sau khi bình phương hai vế, hạng tử bậc hai ($ax^2$ ở Euler 1, hằng số $c$ ở Euler 2, nhân tử $(x - x_1)$ ở Euler 3) tự triệt tiêu/rút gọn, cho phép rút $x$ là hàm phân thức hữu tỉ theo $t$!`
        }
      ],
      patternRecognition: [
        tex`Biểu thức chứa các căn bậc khác nhau của cùng một nhị thức $(ax + b)$ như $\sqrt{x} + \sqrt[3]{x}$ hoặc $\sqrt[4]{x + 1} - \sqrt{x + 1}$.`,
        tex`Biểu thức có dạng $\frac{dx}{(x - \alpha)\sqrt{ax^2 + bx + c}}$ (ngoài phép thế nghịch đảo $x - \alpha = \frac{1}{u}$, phép thế Euler xử lý trọn gói mọi hàm hữu tỉ chứa $x$ và $\sqrt{ax^2+bx+c}$).`,
        tex`Tam thức trong căn $\sqrt{ax^2 + bx + c}$ có $a = 1$ (rất đẹp cho Euler 1: $\sqrt{x^2 + bx + c} = t - x$) hoặc có $c = 1$ (rất đẹp cho Euler 2: $\sqrt{ax^2 + bx + 1} = xt \pm 1$).`
      ],
      patternKeywords: [
        'tich phan ham vo ti',
        '3 phep the Euler',
        'phep the Euler thu nhat',
        'BCNN cac bac can',
        'can phan tuyen tinh',
        'huu ti hoa tich phan'
      ],
      examTips: [
        tex`Với Phép thế Euler 1 khi $a = 1$ (dạng $\sqrt{x^2 + bx + c}$), hãy ưu tiên đặt dấu trừ $\sqrt{x^2 + bx + c} = t - x$: khi đó $t = x + \sqrt{x^2 + bx + c}$ toàn dấu cộng, lúc trả biến ở dòng cuối cùng cực kỳ đẹp và ít nhầm dấu!`,
        tex`Với tích phân dạng đặc biệt $\int \frac{dx}{(x - x_0)\sqrt{ax^2 + bx + c}}$, ngoài phép thế Euler bạn còn có mẹo đặt nghịch đảo $x - x_0 = \frac{1}{t} \implies dx = -\frac{dt}{t^2}$ đưa thẳng về $\int \frac{dt}{\sqrt{At^2 + Bt + C}}$ cực gọn!`,
        tex`Khi tính $dx$ và $\sqrt{ax^2 + bx + c}$ trong phép thế Euler 1 ($\sqrt{x^2+bx+c} = t - x$), hãy thay $x(t)$ vào $t - x$ để tìm căn theo $t$ (tử số của căn và tử số của $dx$ luôn giống hệt nhau một nhân tử bậc hai, giúp triệt tiêu thần tốc!).`
      ],
      classicMistakes: [
        tex`Gặp $\sqrt{x} + \sqrt[3]{x}$ lại đặt $t = \sqrt{x}$ (chỉ mất căn bậc 2 nhưng vẫn còn kẹt $\sqrt[3]{t^2}$!) thay vì lấy $\operatorname{BCNN}(2, 3) = 6$ và đặt $x = t^6$.`,
        tex`Đặt $x = t^6$ nhưng quên đổi vi phân $dx = 6t^5\,dt$ (bỏ sót $6t^5$ làm bài toán sai từ dòng thứ hai).`,
        tex`Dùng Phép thế Euler 1 cho căn $\sqrt{-x^2 + 2x + 3}$ có hệ số $a = -1 < 0$ (Euler 1 bắt buộc $a > 0$ vì cần $\sqrt{a} \in \mathbb{R}$; khi $a < 0$ mà $\Delta > 0$ phải dùng Euler 3 hoặc hoàn thành bình phương đặt $\sin t$!).`
      ],
      prerequisiteIds: [
        'pre-pow-zero-neg-frac',
        'pre-rad-nth-rules',
        'pre-id-sum-diff-cubes',
        'pre-poly-partial-fractions',
        'pre-alg-transpose',
        'pre-deriv-rules'
      ],
      relatedFormulaIds: [
        'calc1-ch5-sub-type1',
        'calc1-ch5-sub-type2-trig',
        'calc1-ch5-rational-fractions'
      ],
      workedExamples: [
        {
          id: 'calc1-ch5-ex13-irrat-lcm',
          difficulty: 'trung-binh',
          title: 'Khử đồng thời nhiều căn khác bậc bằng BCNN của các chỉ số căn',
          problemStatement: tex`Tính tích phân bất định $I = \int \frac{dx}{\sqrt{x} + \sqrt[3]{x}}$ (với $x > 0$).`,
          problemLatex: tex`I = \int \frac{dx}{\sqrt{x} + \sqrt[3]{x}}`,
          goalSummary: tex`Lấy $\operatorname{BCNN}(2, 3) = 6$, đặt $x = t^6$ ($t = \sqrt[6]{x} > 0$) để khử sạch cả căn bậc hai và căn bậc ba, đưa về phân thức hữu tỉ theo $t$.`,
          finalAnswerLatex: tex`I = 2\sqrt{x} - 3\sqrt[3]{x} + 6\sqrt[6]{x} - 6\ln\left(\sqrt[6]{x} + 1\right) + C`,
          steps: [
            {
              stepIndex: 1,
              title: 'Đổi căn thức sang mũ phân số và tìm BCNN của các mẫu số mũ',
              actionTag: 'Tìm BCNN bậc căn',
              latex: tex`I = \int \frac{dx}{\hlT{x^{1/2}} + \hlT{x^{1/3}}} \qquad \big(\operatorname{BCNN}(2, 3) = \hlR{6}\big)`,
              transitionLabel: 'Đề bài xuất phát (x > 0)',
              explanation: tex`Viết $\sqrt{x} = x^{1/2}$ (mẫu số mũ là $2$) và $\sqrt[3]{x} = x^{1/3}$ (mẫu số mũ là $3$). Bội chung nhỏ nhất của $2$ và $3$ là $6$.`,
              narrationText: 'Ta đổi căn bậc hai của x thành x mũ một phần hai, căn bậc ba của x thành x mũ một phần ba. Bội chung nhỏ nhất của hai mẫu số mũ 2 và 3 là 6.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-irrational-euler',
                  role: 'primary',
                  whyUsed: 'Nhận diện Dạng 1: hàm vô tỉ chứa nhiều lũy thừa phân số của x, chọn số mũ k = BCNN(2, 3) = 6.',
                  mappings: [
                    { symbolLatex: tex`q_1,\; q_2`, expressionLatex: tex`2,\; 3`, note: 'Các bậc căn xuất hiện trong bài' },
                    { symbolLatex: tex`\operatorname{BCNN}(q_1, q_2)`, expressionLatex: tex`6`, note: 'Số mũ giúp khử đồng thời cả hai căn' }
                  ]
                },
                {
                  formulaId: 'pre-pow-zero-neg-frac',
                  role: 'prerequisite',
                  whyUsed: 'Biểu diễn căn bậc n dưới dạng lũy thừa mũ phân số 1/n.',
                  mappings: [
                    { symbolLatex: tex`\sqrt{x}`, expressionLatex: tex`x^{1/2}`, note: 'Căn bậc 2' },
                    { symbolLatex: tex`\sqrt[3]{x}`, expressionLatex: tex`x^{1/3}`, note: 'Căn bậc 3' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cùng một biểu thức $x$ nhưng nằm dưới hai dấu căn khác bậc ($\sqrt{x}$ và $\sqrt[3]{x}$).`,
                whyThisStep: tex`Chỉ khi đặt $x = t^6$ thì cả $(t^6)^{1/2} = t^3$ lẫn $(t^6)^{1/3} = t^2$ mới đồng thời trở thành lũy thừa số nguyên!`,
                pitfallToAvoid: tex`Đừng chọn số mũ quá lớn như $x = t^{12}$ (vẫn đúng nhưng làm bậc đa thức tăng gấp đôi rất cực công chia đa thức).`
              }
            },
            {
              stepIndex: 2,
              title: 'Đặt x = t⁶ (tức t = ⁶√x > 0) và tính vi phân dx',
              actionTag: 'Đặt biến & Lấy vi phân',
              latex: tex`\text{Đặt } \hlM{x = t^6} \; (t = \sqrt[6]{x} > 0) \implies \hlR{dx = 6t^5\,dt}`,
              transitionLabel: 'Đạo hàm (t⁶)\' = 6t⁵',
              explanation: tex`Với $x > 0$, tồn tại duy nhất $t = \sqrt[6]{x} > 0$ sao cho $x = t^6$. Lấy vi phân hai vế được $dx = 6t^5\,dt$.`,
              narrationText: 'Ta đặt x bằng t mũ 6 với t bằng căn bậc 6 của x lớn hơn 0. Lấy vi phân hai vế ta thu được d x bằng 6 t mũ 5 nhân d t.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-irrational-euler',
                  role: 'primary',
                  whyUsed: 'Thực hiện phép thế hữu tỉ hóa x = t⁶.',
                  mappings: [
                    { symbolLatex: tex`x`, expressionLatex: tex`t^6`, note: 'Phép thế lũy thừa' },
                    { symbolLatex: tex`dx`, expressionLatex: tex`6t^5\,dt`, note: 'Vi phân theo t' }
                  ]
                },
                {
                  formulaId: 'pre-deriv-power-rad',
                  role: 'prerequisite',
                  whyUsed: 'Đạo hàm (t⁶)\' = 6t⁵.',
                  mappings: [
                    { symbolLatex: tex`(t^6)'`, expressionLatex: tex`6t^5`, note: 'Hạ mũ 6 xuống' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Điều kiện $t > 0$ đi kèm $x > 0$.`,
                whyThisStep: tex`Nhờ $t > 0$ nên $t + 1 > 1 > 0$, lát nữa lấy logarit không phải lo dấu âm.`,
                pitfallToAvoid: tex`Đừng quên cụm $6t^5$ của $dx$ — rất nhiều bạn thay mẫu thành $t^3 + t^2$ nhưng trên tử vẫn viết mỗi $dt$!`
              }
            },
            {
              stepIndex: 3,
              title: 'Thế các căn thức và dx theo biến t vào tích phân',
              actionTag: 'Thế vào tích phân',
              latex: tex`I = \int \frac{\hlA{6t^5\,dt}}{\hlA{t^3 + t^2}}`,
              transitionLabel: 'Thay √x = t³, ³√x = t², dx = 6t⁵ dt',
              explanation: tex`Ta có $\sqrt{x} = (t^6)^{1/2} = t^3$ và $\sqrt[3]{x} = (t^6)^{1/3} = t^2$. Toàn bộ dấu căn đã biến mất, chỉ còn phân thức hữu tỉ theo $t$.`,
              narrationText: 'Thay căn bậc hai của x bằng t mũ 3, căn bậc ba của x bằng t bình phương, và d x bằng 6 t mũ 5 d t vào tích phân. Mọi dấu căn đã biến mất hoàn toàn.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: 'Quy tắc lũy thừa tầng (t⁶)^(1/2) = t³ và (t⁶)^(1/3) = t².',
                  mappings: [
                    { symbolLatex: tex`(t^6)^{1/2}`, expressionLatex: tex`t^3`, note: '6 / 2 = 3' },
                    { symbolLatex: tex`(t^6)^{1/3}`, expressionLatex: tex`t^2`, note: '6 / 3 = 2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Phân thức hữu tỉ $\frac{6t^5}{t^3 + t^2}$ có thể rút gọn $t^2$ ngay lập tức.`,
                whyThisStep: tex`Bài toán vô tỉ đã hạ cấp thành bài toán phân thức hữu tỉ Chương 5 Mục 5.`,
                pitfallToAvoid: tex`Luôn rút gọn nhân tử chung $t^2$ ở tử và mẫu trước khi chia đa thức!`
              }
            },
            {
              stepIndex: 4,
              title: 'Đặt nhân tử chung t² ở mẫu và rút gọn với tử số',
              actionTag: 'Rút gọn nhân tử t²',
              latex: tex`I = 6\int \frac{\hlC{t^2} \cdot \hlR{t^3}}{\hlC{t^2}(t + 1)}\,dt = 6\int \frac{\hlT{t^3}}{t + 1}\,dt`,
              transitionLabel: 'Chia cả tử và mẫu cho t² (t > 0)',
              explanation: tex`Đưa hệ số $6$ ra ngoài, đặt $t^2$ chung dưới mẫu $t^3 + t^2 = t^2(t + 1)$ rồi triệt tiêu với $t^5 = t^2 \cdot t^3$ trên tử.`,
              narrationText: 'Đưa hệ số 6 ra ngoài dấu tích phân, đặt t bình phương làm nhân tử chung dưới mẫu và triệt tiêu với t mũ 5 trên tử, ta còn lại 6 nhân tích phân của t mũ 3 chia cho t cộng 1.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Đặt nhân tử chung t³ + t² = t²(t + 1).',
                  mappings: [
                    { symbolLatex: tex`t^3 + t^2`, expressionLatex: tex`t^2(t + 1)`, note: 'Nhân tử chung t²' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Phân thức $\frac{t^3}{t + 1}$ có bậc tử ($3$) lớn hơn bậc mẫu ($1$).`,
                whyThisStep: tex`Cần chia đa thức $t^3$ cho $t + 1$ bằng mẹo hằng đẳng thức tổng hai lập phương $t^3 + 1$!`,
                pitfallToAvoid: tex`Đừng quên thừa số $6$ đang chờ ở ngoài dấu tích phân.`
              }
            },
            {
              stepIndex: 5,
              title: 'Chia đa thức t³ cho (t + 1) bằng hằng đẳng thức t³ + 1',
              actionTag: 'Thêm bớt chia đa thức',
              latex: tex`\frac{t^3}{t + 1} = \frac{(t^3 + 1) - 1}{t + 1} = \frac{\hlC{(t + 1)}\hlR{(t^2 - t + 1)}}{\hlC{t + 1}} - \frac{1}{t + 1} = \hlR{t^2 - t + 1 - \frac{1}{t + 1}}`,
              transitionLabel: 'Thêm bớt +1 - 1 và dùng a³ + b³',
              explanation: tex`Thêm bớt $+1 - 1$ trên tử: $t^3 + 1 = (t + 1)(t^2 - t + 1)$ chia hết cho $t + 1$ ra $t^2 - t + 1$, phần dư còn lại $-\frac{1}{t + 1}$.`,
              narrationText: 'Để chia nhanh t mũ 3 cho t cộng 1, ta thêm bớt cộng 1 trừ 1 trên tử. Dùng hằng đẳng thức tổng hai lập phương, t mũ 3 cộng 1 chia cho t cộng 1 được t bình trừ t cộng 1, còn dư trừ một trên t cộng 1.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-id-sum-diff-cubes',
                  role: 'prerequisite',
                  whyUsed: 'Hằng đẳng thức tổng hai lập phương: t³ + 1 = (t + 1)(t² - t + 1).',
                  mappings: [
                    { symbolLatex: tex`a^3 + b^3`, expressionLatex: tex`t^3 + 1^3`, note: 'a = t, b = 1' },
                    { symbolLatex: tex`a^2 - ab + b^2`, expressionLatex: tex`t^2 - t + 1`, note: 'Bình phương thiếu của hiệu' }
                  ]
                },
                {
                  formulaId: 'calc1-ch5-rational-fractions',
                  role: 'related',
                  whyUsed: 'Chia đa thức khi bậc tử lớn hơn bậc mẫu.',
                  mappings: [
                    { symbolLatex: tex`T(t)`, expressionLatex: tex`t^2 - t + 1`, note: 'Đa thức thương' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tử là $t^3$, mẫu là $t + 1$.`,
                whyThisStep: tex`Dùng hằng đẳng thức $t^3 + 1$ giúp chia nhẩm chính xác tuyệt đối trong 1 dòng không cần kẻ cột chia.`,
                pitfallToAvoid: tex`Chú ý dấu trong hằng đẳng thức $t^3 + 1 = (t + 1)(t^2 \mathbf{-} t + 1)$ (ở giữa là dấu trừ $-t$!) và phần dư ở cuối là $-\frac{1}{t + 1}$.`
              }
            },
            {
              stepIndex: 6,
              title: 'Thay kết quả chia đa thức vào dưới dấu tích phân',
              actionTag: 'Viết lại tích phân',
              latex: tex`I = 6\int \left(\hlT{t^2} - \hlT{t} + \hlT{1} - \hlT{\frac{1}{t + 1}}\right)dt`,
              transitionLabel: 'Đưa về 4 hạng tử sơ cấp',
              explanation: tex`Tích phân đã chuyển thành tổng – hiệu của bốn nguyên hàm cơ bản theo biến $t$.`,
              narrationText: 'Thay kết quả chia đa thức vào tích phân, ta có 6 nhân với tích phân của t bình trừ t cộng 1 trừ đi một trên t cộng 1.',
              durationMs: 3600,
              formulaRefs: [
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Chuẩn bị lấy nguyên hàm từng số hạng trong tổng đại số.',
                  mappings: [
                    { symbolLatex: tex`f(t)`, expressionLatex: tex`t^2 - t + 1 - \frac{1}{t+1}`, note: '4 hạng tử cơ bản' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Ba số hạng đầu là lũy thừa, số hạng cuối là dạng $\frac{1}{t+1}$.`,
                whyThisStep: tex`Kiểm tra dấu của từng số hạng ($+, -, +, -$) trước khi lấy nguyên hàm.`,
                pitfallToAvoid: tex`Ngoặc tròn bọc cả 4 số hạng vì tất cả đều được nhân với hệ số $6$ ở ngoài!`
              }
            },
            {
              stepIndex: 7,
              title: 'Lấy nguyên hàm theo biến t và nhân phân phối hệ số 6',
              actionTag: 'Lấy nguyên hàm & Nhân hệ số',
              latex: tex`I = 6\left(\frac{t^3}{3} - \frac{t^2}{2} + t - \ln(t + 1)\right) + C = \hlR{2t^3 - 3t^2 + 6t - 6\ln(t + 1) + C}`,
              transitionLabel: 'Nhân 6 vào từng nguyên hàm (t + 1 > 0)',
              explanation: tex`Lấy nguyên hàm được $\frac{t^3}{3} - \frac{t^2}{2} + t - \ln(t + 1)$ (vì $t > 0$ nên $t + 1 > 0$). Nhân $6$ vào: $\frac{6}{3} = 2$, $\frac{6}{2} = 3$, được $2t^3 - 3t^2 + 6t - 6\ln(t + 1) + C$.`,
              narrationText: 'Lấy nguyên hàm từng số hạng rồi nhân phân phối số 6 vào trong ngoặc: 6 chia 3 được 2 t mũ 3, trừ 6 chia 2 được trừ 3 t bình, cộng 6 t, trừ 6 ln của t cộng 1, cộng C.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Bảng nguyên hàm lũy thừa và phân thức 1/(t + 1).',
                  mappings: [
                    { symbolLatex: tex`6\cdot\frac{t^3}{3}`, expressionLatex: tex`2t^3`, note: 'Rút gọn hệ số 6/3 = 2' },
                    { symbolLatex: tex`6\cdot\frac{t^2}{2}`, expressionLatex: tex`3t^2`, note: 'Rút gọn hệ số 6/2 = 3' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Các mẫu số $3$ và $2$ chia hết cho $6$ tạo ra toàn hệ số nguyên đẹp ($2, -3, 6, -6$)!`,
                whyThisStep: tex`Thu gọn hết phân số trước khi thay trả căn thức của $x$.`,
                pitfallToAvoid: tex`Nhân $6$ phải nhân cho đủ cả 4 hạng tử, đặc biệt hay quên nhân $6$ cho $-\ln(t + 1)$ ở cuối!`
              }
            },
            {
              stepIndex: 8,
              title: 'Trả lại biến gốc x từ t = ⁶√x, t² = ³√x, t³ = √x',
              actionTag: 'Trả biến gốc',
              latex: tex`I = \hlR{2\sqrt{x} - 3\sqrt[3]{x} + 6\sqrt[6]{x} - 6\ln\left(\sqrt[6]{x} + 1\right) + C}`,
              transitionLabel: 'Thay t³ = √x, t² = ³√x, t = ⁶√x',
              explanation: tex`Từ $t = x^{1/6} = \sqrt[6]{x}$, ta có $t^2 = x^{2/6} = x^{1/3} = \sqrt[3]{x}$ và $t^3 = x^{3/6} = x^{1/2} = \sqrt{x}$. Thay vào ta thu được đáp án chuẩn xác.`,
              narrationText: 'Cuối cùng, trả biến t về x: t mũ 3 là căn bậc hai của x, t bình là căn bậc ba của x, còn t là căn bậc sáu của x. Ta thu được đáp án hoàn chỉnh.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-irrational-euler',
                  role: 'primary',
                  whyUsed: 'Hoàn trả ẩn phụ căn thức về biến gốc x.',
                  mappings: [
                    { symbolLatex: tex`t^3`, expressionLatex: tex`\sqrt{x}`, note: 'x^(3/6) = x^(1/2)' },
                    { symbolLatex: tex`t^2`, expressionLatex: tex`\sqrt[3]{x}`, note: 'x^(2/6) = x^(1/3)' },
                    { symbolLatex: tex`t`, expressionLatex: tex`\sqrt[6]{x}`, note: 'x^(1/6)' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Rút gọn bậc căn tối giản: $\sqrt[6]{x^3} = \sqrt{x}$ và $\sqrt[6]{x^2} = \sqrt[3]{x}$.`,
                whyThisStep: tex`Viết đáp số dưới dạng căn tối giản đồng bộ với đề bài.`,
                pitfallToAvoid: tex`Đừng để nguyên $\sqrt[6]{x^3}$ hay $\sqrt[6]{x^2}$ chưa rút gọn chỉ số căn.`
              }
            }
          ]
        },
        {
          id: 'calc1-ch5-ex14-euler-first',
          difficulty: 'kho',
          title: 'Phép thế Euler thứ nhất hữu tỉ hóa tích phân căn tam thức bậc hai',
          problemStatement: tex`Tính tích phân bất định $I = \int \frac{dx}{(x + 1)\sqrt{x^2 + x + 1}}$.`,
          problemLatex: tex`I = \int \frac{dx}{(x + 1)\sqrt{x^2 + x + 1}}`,
          goalSummary: tex`Dùng Phép thế Euler thứ nhất $\sqrt{x^2 + x + 1} = t - x$ (do $a = 1 > 0$) để triệt tiêu $x^2$, biểu diễn hữu tỉ mọi thành phần theo $t$ và rút gọn về $\int \frac{2\,dt}{t(t + 2)}$.`,
          finalAnswerLatex: tex`I = \ln\left|\frac{x + \sqrt{x^2 + x + 1}}{x + 2 + \sqrt{x^2 + x + 1}}\right| + C`,
          steps: [
            {
              stepIndex: 1,
              title: 'Nhận diện hệ số a = 1 > 0 trong căn √(x² + x + 1)',
              actionTag: 'Chọn Phép thế Euler 1',
              latex: tex`I = \int \frac{dx}{(x + 1)\sqrt{\hlA{1}\cdot x^2 + x + 1}} \qquad (a = \hlA{1 > 0})`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Biểu thức có dạng $\int R(x, \sqrt{ax^2 + bx + c})\,dx$ với hệ số bậc hai $a = 1 > 0$ ($\sqrt{a} = 1$ cực đẹp!), kích hoạt ngay Phép thế Euler thứ nhất.`,
              narrationText: 'Trong căn thức bậc hai, hệ số của x bình phương là a bằng 1 lớn hơn 0, khai căn ra đúng bằng 1, nên đây là ứng cử viên hoàn hảo cho Phép thế Euler thứ nhất.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-irrational-euler',
                  role: 'primary',
                  whyUsed: 'Chọn Phép thế Euler 1 khi hệ số a của x² trong căn dương (đặc biệt khi a là số chính phương).',
                  mappings: [
                    { symbolLatex: tex`a`, expressionLatex: tex`1`, note: 'Hệ số của x² dương và √a = 1' },
                    { symbolLatex: tex`ax^2 + bx + c`, expressionLatex: tex`x^2 + x + 1`, note: 'Tam thức bậc hai luôn dương (Δ = -3 < 0)' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Căn $\sqrt{x^2 + bx + c}$ nhân thêm nhị thức $(x + 1)$ ở ngoài mẫu số.`,
                whyThisStep: tex`Nếu hoàn thành bình phương $\left(x + \frac{1}{2}\right)^2 + \frac{3}{4}$ rồi lượng giác hóa sẽ cực kỳ rắc rối vì vướng $(x + 1)$ dưới mẫu; Euler 1 giải gọn trong tích tắc!`,
                pitfallToAvoid: tex`Lưu ý bài này cũng có $c = 1 > 0$ nên Euler 2 cũng dùng được, nhưng Euler 1 có bậc rút gọn thấp và đối xứng hơn.`
              }
            },
            {
              stepIndex: 2,
              title: 'Đặt ẩn phụ Euler thứ nhất: √(x² + x + 1) = t - x',
              actionTag: 'Đặt ẩn phụ Euler 1',
              latex: tex`\text{Đặt } \hlT{\sqrt{x^2 + x + 1}} = \hlM{t - x} \iff \hlR{t = x + \sqrt{x^2 + x + 1}}`,
              transitionLabel: 'Đặt căn = t - x√a (với √a = 1)',
              explanation: tex`Đặt $\sqrt{x^2 + x + 1} = t - x$, suy ra biểu thức trả biến sau này cực gọn là $t = x + \sqrt{x^2 + x + 1}$ (hơn nữa vì $\sqrt{x^2+x+1} > |x|$ với nhiều giá trị và thực tế $(x+\frac{1}{2})^2 + \frac{3}{4} > x^2$ với $x > -\frac{1}{2}$, ta vẫn giữ trị tuyệt đối tổng quát khi lấy $\ln$).`,
              narrationText: 'Ta đặt căn bậc hai của x bình cộng x cộng 1 bằng t trừ x, từ đó rút sẵn biểu thức trả biến là t bằng x cộng căn bậc hai của x bình cộng x cộng 1.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-irrational-euler',
                  role: 'primary',
                  whyUsed: 'Áp dụng công thức Phép thế Euler thứ nhất với dấu trừ: √(x² + bx + c) = t - x.',
                  mappings: [
                    { symbolLatex: tex`t - x\sqrt{a}`, expressionLatex: tex`t - x`, note: 'Chọn dấu - để t = x + căn toàn dấu +' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tại sao chọn $t - x$ chứ không chọn $t + x$?`,
                whyThisStep: tex`Chọn $t - x$ giúp khi rút $t$ ngược lại được $t = x + \sqrt{\dots}$ không có dấu trừ phía trước chữ $x$, hạn chế tối đa nhầm dấu lúc trả biến!`,
                pitfallToAvoid: tex`Viết sẵn đóng khung $t = x + \sqrt{x^2 + x + 1}$ ở đầu bài để bước cuối chỉ việc chép xuống.`
              }
            },
            {
              stepIndex: 3,
              title: 'Bình phương hai vế, triệt tiêu x² và rút x hữu tỉ theo t',
              actionTag: 'Bình phương & Rút x(t)',
              latex: tex`\hlC{x^2} + x + 1 = t^2 - 2tx + \hlC{x^2} \iff x(2t + 1) = t^2 - 1 \iff \hlR{x = \frac{t^2 - 1}{2t + 1}}`,
              transitionLabel: 'Bình phương khử x² rồi gom x về vế trái',
              explanation: tex`Bình phương hai vế: $(t - x)^2 = t^2 - 2tx + x^2$. Hạng tử $x^2$ ở hai vế triệt tiêu sạch! Chuyển $-2tx$ sang trái thành $x + 2tx = t^2 - 1 \implies x = \frac{t^2 - 1}{2t + 1}$.`,
              narrationText: 'Bình phương hai vế, hạng tử x bình phương ở cả hai vế triệt tiêu nhau hoàn toàn. Chuyển trừ 2 t x sang vế trái, đặt x chung ta rút được x bằng t bình trừ 1 chia cho 2 t cộng 1.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-id-square-diff',
                  role: 'prerequisite',
                  whyUsed: 'Khai triển bình phương của một hiệu (t - x)² = t² - 2tx + x².',
                  mappings: [
                    { symbolLatex: tex`(a - b)^2`, expressionLatex: tex`t^2 - 2tx + x^2`, note: 'Sinh ra +x² để triệt tiêu với vế trái' }
                  ]
                },
                {
                  formulaId: 'pre-alg-transpose',
                  role: 'prerequisite',
                  whyUsed: 'Chuyển vế -2tx sang trái và +1 sang phải để giải phương trình bậc nhất theo x.',
                  mappings: [
                    { symbolLatex: tex`x + 2tx`, expressionLatex: tex`x(2t + 1) = t^2 - 1`, note: 'Cô lập biến x' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Sự biến mất kỳ diệu của $x^2$ ở cả hai vế sau khi bình phương!`,
                whyThisStep: tex`Chính nhờ $x^2$ biến mất nên phương trình đối với $x$ chỉ còn là **bậc nhất**, cho phép giải ra $x$ không chứa bất kỳ dấu căn nào!`,
                pitfallToAvoid: tex`Khai triển $(t - x)^2$ cẩn thận dấu $-2tx$ ở giữa để khi chuyển sang vế trái thành $+2tx$.`
              }
            },
            {
              stepIndex: 4,
              title: 'Tính đồng bộ ba mảnh ghép: căn thức, (x + 1) và vi phân dx theo t',
              actionTag: 'Tính dx, căn và (x + 1)',
              latex: tex`\sqrt{x^2 + x + 1} = t - \frac{t^2 - 1}{2t + 1} = \hlR{\frac{t^2 + t + 1}{2t + 1}}, \quad x + 1 = \hlR{\frac{t(t + 2)}{2t + 1}}, \quad dx = \hlR{\frac{2(t^2 + t + 1)}{(2t + 1)^2}\,dt}`,
              transitionLabel: 'Quy đồng và lấy đạo hàm thương cho x(t)',
              explanation: tex`Thay $x = \frac{t^2 - 1}{2t + 1}$ vào: (1) Căn $= t - x = \frac{2t^2 + t - t^2 + 1}{2t + 1} = \frac{t^2 + t + 1}{2t + 1}$; (2) $x + 1 = \frac{t^2 - 1 + 2t + 1}{2t + 1} = \frac{t^2 + 2t}{2t + 1} = \frac{t(t + 2)}{2t + 1}$; (3) Đạo hàm thương $dx = \frac{2t(2t + 1) - 2(t^2 - 1)}{(2t + 1)^2}\,dt = \frac{2(t^2 + t + 1)}{(2t + 1)^2}\,dt$.`,
              narrationText: 'Từ biểu thức của x theo t, ta tính ba mảnh ghép: căn thức bằng t trừ x quy đồng ra t bình cộng t cộng 1 trên 2 t cộng 1; x cộng 1 ra t nhân t cộng 2 trên 2 t cộng 1; và đạo hàm thương cho d x bằng 2 lần t bình cộng t cộng 1 trên 2 t cộng 1 tất cả bình phương d t.',
              durationMs: 5200,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-rules',
                  role: 'prerequisite',
                  whyUsed: 'Quy tắc đạo hàm một thương (u/v)\' = (u\'v - uv\') / v² để tính dx.',
                  mappings: [
                    { symbolLatex: tex`u,\; v`, expressionLatex: tex`t^2 - 1,\; 2t + 1`, note: 'Tử đạo hàm ra 2t² + 2t + 2' }
                  ]
                },
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Quy đồng mẫu thức 2t + 1 khi tính t - x và x + 1.',
                  mappings: [
                    { symbolLatex: tex`t - \frac{t^2 - 1}{2t + 1}`, expressionLatex: tex`\frac{t^2 + t + 1}{2t + 1}`, note: 'Đổi dấu -(t² - 1) = -t² + 1' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Nhìn tử số của căn thức $(t^2 + t + 1)$ và tử số của $dx$ là $2(t^2 + t + 1)$ — GIỐNG HỆT NHAU!`,
                whyThisStep: tex`Đây là tính chất bất biến của phép thế Euler 1: $\frac{dx}{\sqrt{x^2 + bx + c}}$ LUÔN rút gọn thẳng về $\frac{2\,dt}{2t + b}$!`,
                pitfallToAvoid: tex`Khi quy đồng $t - \frac{t^2 - 1}{2t + 1}$, nhớ đổi dấu $-(-1) = +1$ trên tử để ra $t^2 + t + 1$.`
              }
            },
            {
              stepIndex: 5,
              title: 'Thế cả ba mảnh ghép vào tích phân và triệt tiêu ngoạn mục',
              actionTag: 'Thế & Triệt tiêu lớn',
              latex: tex`I = \int \frac{\frac{2\hlC{(t^2 + t + 1)}}{\hlC{(2t + 1)^2}}\,dt}{\frac{t(t + 2)}{2t + 1} \cdot \frac{\hlC{t^2 + t + 1}}{2t + 1}} = \int \hlR{\frac{2}{t(t + 2)}}\,dt`,
              transitionLabel: 'Khử cả (t² + t + 1) và (2t + 1)²',
              explanation: tex`Dưới mẫu tích hai mẫu con $(2t + 1)(2t + 1) = (2t + 1)^2$ triệt tiêu sạch với $(2t + 1)^2$ của $dx$; đồng thời $(t^2 + t + 1)$ ở tử và mẫu cũng triệt tiêu sạch! Cả tích phân khổng lồ co lại chỉ còn $\int \frac{2}{t(t + 2)}\,dt$!`,
              narrationText: 'Thay cả ba biểu thức vào tích phân, điều tuyệt vời xảy ra: cả cụm t bình cộng t cộng 1 lẫn bình phương của 2 t cộng 1 đồng loạt triệt tiêu sạch sẽ, chỉ còn lại tích phân cực gọn của 2 chia cho t nhân t cộng 2!',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-irrational-euler',
                  role: 'primary',
                  whyUsed: 'Hoàn tất hữu tỉ hóa tích phân vô tỉ sang phân thức bậc hai đơn giản.',
                  mappings: [
                    { symbolLatex: tex`\tilde{R}(t)`, expressionLatex: tex`\frac{2}{t(t + 2)}`, note: 'Phân thức hữu tỉ tối giản' }
                  ]
                },
                {
                  formulaId: 'pre-arith-frac-muldiv',
                  role: 'prerequisite',
                  whyUsed: 'Triệt tiêu tử và mẫu đồng dạng của phân thức hai tầng.',
                  mappings: [
                    { symbolLatex: tex`(2t + 1)^2`, expressionLatex: tex`1`, note: 'Triệt tiêu mẫu phụ' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Sự sụp đổ của mọi đa thức phức tạp chỉ còn lại hai nhân tử bậc nhất $t(t + 2)$.`,
                whyThisStep: tex`Nếu ở bước này mà $(t^2 + t + 1)$ không tự triệt tiêu thì chắc chắn bạn đã tính nhầm đạo hàm $dx$ ở Bước 4 — một chốt tự kiểm tra cực kỳ lợi hại!`,
                pitfallToAvoid: tex`Đừng bỏ sót thừa số $2$ trên tử của $dx$.`
              }
            },
            {
              stepIndex: 6,
              title: 'Tách phân thức đơn giản 2 / [t(t + 2)]',
              actionTag: 'Tách phân thức đơn',
              latex: tex`\frac{2}{t(t + 2)} = \frac{(t + 2) - t}{t(t + 2)} = \hlR{\frac{1}{t} - \frac{1}{t + 2}} \implies I = \int \left(\hlR{\frac{1}{t} - \frac{1}{t + 2}}\right)dt`,
              transitionLabel: 'Tách 2 = (t + 2) - t trên tử',
              explanation: tex`Vì hiệu hai mẫu $(t + 2) - t = 2$ đúng bằng tử số $2$, ta tách ngay $\frac{2}{t(t + 2)} = \frac{1}{t} - \frac{1}{t + 2}$.`,
              narrationText: 'Nhận thấy hiệu giữa t cộng 2 và t đúng bằng số 2 ở trên tử, ta tách nhanh phân thức thành một trên t trừ đi một trên t cộng 2.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-poly-partial-fractions',
                  role: 'prerequisite',
                  whyUsed: 'Công thức tách sai phân kinh điển k / [t(t + k)] = 1/t - 1/(t + k).',
                  mappings: [
                    { symbolLatex: tex`k`, expressionLatex: tex`2`, note: 'Khoảng cách giữa hai nghiệm 0 và -2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Phân thức $\frac{k}{t(t + k)}$ có tử số bằng đúng khoảng cách hai nghiệm dưới mẫu.`,
                whyThisStep: tex`Tách nhẩm trong 1 giây không cần hệ số bất định.`,
                pitfallToAvoid: tex`Mẫu nhỏ hơn ($t$) đứng trước mang dấu $+$, mẫu lớn hơn ($t + 2$) đứng sau mang dấu $-$.`
              }
            },
            {
              stepIndex: 7,
              title: 'Lấy nguyên hàm và gộp hiệu hai logarit',
              actionTag: 'Lấy nguyên hàm',
              latex: tex`I = \ln|t| - \ln|t + 2| + C = \hlR{\ln\left|\frac{t}{t + 2}\right| + C}`,
              transitionLabel: 'Áp dụng ∫ dt/t = ln|t| và gộp thương',
              explanation: tex`Lấy nguyên hàm được $\ln|t| - \ln|t + 2| + C$ rồi gộp thành $\ln\left|\frac{t}{t + 2}\right| + C$.`,
              narrationText: 'Lấy nguyên hàm từng phần tử được ln trị tuyệt đối của t trừ ln trị tuyệt đối của t cộng 2, rồi gộp lại thành ln trị tuyệt đối của t chia cho t cộng 2, cộng C.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Nguyên hàm cơ bản ∫ (1/u)du = ln|u|.',
                  mappings: [
                    { symbolLatex: tex`\int \frac{dt}{t}`, expressionLatex: tex`\ln|t|`, note: 'Số hạng thứ nhất' }
                  ]
                },
                {
                  formulaId: 'pre-log-product-quotient-power',
                  role: 'prerequisite',
                  whyUsed: 'Gộp hiệu hai logarit thành logarit của thương.',
                  mappings: [
                    { symbolLatex: tex`\ln|t| - \ln|t + 2|`, expressionLatex: tex`\ln\left|\frac{t}{t + 2}\right|`, note: 'Gộp gọn' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Biểu thức theo $t$ đã gọn đến mức tối đa.`,
                whyThisStep: tex`Gộp logarit trước khi thay $t$ giúp ta chỉ phải chép cụm căn $x + \sqrt{x^2+x+1}$ gọn trong một phân số duy nhất.`,
                pitfallToAvoid: tex`Giữ dấu trị tuyệt đối để biểu thức đúng trên mọi khoảng xác định ($x \neq -1$).`
              }
            },
            {
              stepIndex: 8,
              title: 'Trả lại biến gốc t = x + √(x² + x + 1)',
              actionTag: 'Trả biến gốc',
              latex: tex`I = \hlR{\ln\left|\frac{x + \sqrt{x^2 + x + 1}}{x + 2 + \sqrt{x^2 + x + 1}}\right| + C}`,
              transitionLabel: 'Thay t = x + √(x² + x + 1)',
              explanation: tex`Thay $t = x + \sqrt{x^2 + x + 1}$ đã chuẩn bị sẵn ở Bước 2 vào tử và mẫu trong logarit, hoàn tất trọn vẹn lời giải!`,
              narrationText: 'Cuối cùng, thay t bằng x cộng căn bậc hai của x bình cộng x cộng 1 vào tử và mẫu bên trong lô-ga-rít, ta thu được đáp án hoàn chỉnh của bài toán.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'calc1-ch5-irrational-euler',
                  role: 'primary',
                  whyUsed: 'Trả ẩn phụ Euler thứ nhất t về biến gốc x.',
                  mappings: [
                    { symbolLatex: tex`t`, expressionLatex: tex`x + \sqrt{x^2 + x + 1}`, note: 'Tử số trong ln' },
                    { symbolLatex: tex`t + 2`, expressionLatex: tex`x + 2 + \sqrt{x^2 + x + 1}`, note: 'Mẫu số trong ln' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tử và mẫu chỉ khác nhau đúng hằng số $+2$ ở phần ngoài căn.`,
                whyThisStep: tex`Trả lại biến $x$ của đề bài ban đầu.`,
                pitfallToAvoid: tex`Số $+2$ cộng ở bên ngoài căn ($x + 2 + \sqrt{\dots}$), đừng cộng nhầm vào bên trong dấu căn!`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'calc1-ch5-q13-lcm-rad',
          question: tex`Để khử đồng thời tất cả các dấu căn trong tích phân $I = \int \frac{\sqrt{x + 1} - \sqrt[4]{x + 1}}{\sqrt[3]{x + 1} + 1}\,dx$, ta nên đặt ẩn phụ nào sau đây?`,
          options: [
            tex`x + 1 = t^6`,
            tex`x + 1 = t^{12}`,
            tex`x + 1 = t^{24}`,
            tex`x + 1 = t^4`
          ],
          correctIndex: 1,
          explanation: tex`Các bậc căn xuất hiện là bậc $2$, bậc $4$ và bậc $3$. Bội chung nhỏ nhất $\operatorname{BCNN}(2, 4, 3) = 12$, nên phép đặt tối ưu nhất là $x + 1 = t^{12}$ (tức $t = \sqrt[12]{x + 1}$).`
        },
        {
          id: 'calc1-ch5-q14-euler-choice',
          question: tex`Cho tích phân $I = \int R\left(x,\; \sqrt{-x^2 + 3x - 2}\right)dx$. Phép thế Euler nào sau đây có thể áp dụng trực tiếp trên tập số thực?`,
          options: [
            tex`Phép thế Euler thứ nhất ($a > 0$)`,
            tex`Phép thế Euler thứ hai ($c > 0$)`,
            tex`Phép thế Euler thứ ba ($\Delta > 0$): đặt $\sqrt{(x - 1)(2 - x)} = t(x - 1)$`,
            tex`Cả 3 phép thế Euler đều áp dụng được`
          ],
          correctIndex: 2,
          explanation: tex`Tam thức $-x^2 + 3x - 2$ có $a = -1 < 0$ (loại Euler 1) và $c = -2 < 0$ (loại Euler 2), nhưng có $\Delta = 9 - 8 = 1 > 0$ với hai nghiệm thực $x_1 = 1, x_2 = 2$, nên áp dụng được **Phép thế Euler thứ ba**: $\sqrt{-(x - 1)(x - 2)} = t(x - 1)$.`
        }
      ]
    }
  ];

  if (typeof window !== 'undefined' && window.MathRegistry) {
    window.MathRegistry.registerFormulas(FORMULAS);
  }
})();
