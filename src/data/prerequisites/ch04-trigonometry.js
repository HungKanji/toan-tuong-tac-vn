(function () {
  'use strict';
  const tex = String.raw;

  const FORMULAS = [
    // ==================== 1. ĐỔI ĐỘ - RADIAN & BẢNG GÓC ĐẶC BIỆT ====================
    {
      id: 'pre-trig-special-angles',
      kind: 'prerequisite',
      courseId: 'prereq',
      chapterId: 'prereq-ch4-trigonometry',
      order: 1,
      gradeOrigin: 'Toán Lớp 10 & 11 — Góc lượng giác và Giá trị đặc biệt',
      title: 'Đổi Độ ↔ Radian & Bảng giá trị lượng giác các góc đặc biệt',
      shortTitle: 'Độ ↔ Radian & Góc đặc biệt',
      level: 'co-ban',
      formulaLatex: tex`\alpha_{\text{rad}} = \alpha^\circ \cdot \frac{\pi}{180}, \quad \alpha^\circ = \alpha_{\text{rad}} \cdot \frac{180}{\pi}, \quad \sin\left(0, \frac{\pi}{6}, \frac{\pi}{4}, \frac{\pi}{3}, \frac{\pi}{2}\right) = \left(\frac{\sqrt{0}}{2}, \frac{\sqrt{1}}{2}, \frac{\sqrt{2}}{2}, \frac{\sqrt{3}}{2}, \frac{\sqrt{4}}{2}\right)`,
      conditionsLatex: tex`\pi \text{ rad} \leftrightarrow 180^\circ; \quad \tan \alpha = \frac{\sin \alpha}{\cos \alpha} \; (\cos \alpha \neq 0)`,
      plainLanguage: tex`Trong Toán đại học (đạo hàm, tích phân, chuỗi Taylor), mọi góc trong $\sin x, \cos x$ **bắt buộc tính bằng Radian** chứ không dùng Độ! Chỉ cần nhớ mốc vàng $\pi \text{ rad} = 180^\circ$. Để thuộc bảng góc đặc biệt $0, \frac{\pi}{6} (30^\circ), \frac{\pi}{4} (45^\circ), \frac{\pi}{3} (60^\circ), \frac{\pi}{2} (90^\circ)$ trong 5 giây: dòng $\sin$ tăng dần theo quy luật $\frac{\sqrt{0}}{2}, \frac{\sqrt{1}}{2}, \frac{\sqrt{2}}{2}, \frac{\sqrt{3}}{2}, \frac{\sqrt{4}}{2}$, còn dòng $\cos$ viết ngược lại từ $\frac{\sqrt{4}}{2}$ về $\frac{\sqrt{0}}{2}$!`,
      miniExampleLatex: tex`60^\circ = 60 \cdot \frac{\pi}{180} = \frac{\pi}{3}\text{ rad}, \quad \sin\frac{\pi}{3} = \frac{\sqrt{3}}{2}, \quad \cos\frac{\pi}{3} = \frac{1}{2}, \quad \tan\frac{\pi}{3} = \sqrt{3}`,
      miniExampleNote: tex`Lấy $180^\circ$ chia $3$ ra $60^\circ$ nên $\frac{\pi}{3}$ chính là $60^\circ$.`,
      variants: [
        {
          title: 'Bảng quy đổi nhanh 5 góc nhọn cốt lõi',
          latex: tex`0^\circ = 0, \quad 30^\circ = \frac{\pi}{6}, \quad 45^\circ = \frac{\pi}{4}, \quad 60^\circ = \frac{\pi}{3}, \quad 90^\circ = \frac{\pi}{2}`,
          note: tex`Mẹo tránh nhầm $\frac{\pi}{6}$ và $\frac{\pi}{3}$: mẫu số $6$ đi với số $3$ ($30^\circ$), mẫu số $3$ đi với số $6$ ($60^\circ$)!`
        },
        {
          title: 'Bảng giá trị cos của 5 góc đặc biệt (đảo ngược dòng sin)',
          latex: tex`\cos 0 = 1, \quad \cos\frac{\pi}{6} = \frac{\sqrt{3}}{2}, \quad \cos\frac{\pi}{4} = \frac{\sqrt{2}}{2}, \quad \cos\frac{\pi}{3} = \frac{1}{2}, \quad \cos\frac{\pi}{2} = 0`,
          note: tex`Khi góc tăng từ $0$ đến $\frac{\pi}{2}$, $\sin$ tăng từ $0 \to 1$ còn $\cos$ giảm từ $1 \to 0$.`
        },
        {
          title: 'Bảng giá trị tan và cot của góc đặc biệt',
          latex: tex`\tan 0 = 0, \quad \tan\frac{\pi}{6} = \frac{1}{\sqrt{3}} = \frac{\sqrt{3}}{3}, \quad \tan\frac{\pi}{4} = 1, \quad \tan\frac{\pi}{3} = \sqrt{3}`,
          note: tex`Tại $\frac{\pi}{2}$ thì $\cos\frac{\pi}{2} = 0$ nên $\tan\frac{\pi}{2}$ không xác định, còn $\cot\frac{\pi}{2} = 0$.`
        },
        {
          title: 'Các mốc góc phần tư trên đường tròn đơn vị',
          latex: tex`\sin\pi = 0,\; \cos\pi = -1; \quad \sin\frac{3\pi}{2} = -1,\; \cos\frac{3\pi}{2} = 0; \quad \sin 2\pi = 0,\; \cos 2\pi = 1`,
          note: tex`Trên đường tròn bán kính $1$: hoành độ $x = \cos\alpha$, tung độ $y = \sin\alpha$.`
        }
      ],
      patternRecognition: [
        tex`Thấy cận tích phân là $0, \frac{\pi}{6}, \frac{\pi}{4}, \frac{\pi}{3}, \frac{\pi}{2}, \pi$: lập tức tra bảng góc đặc biệt để thay cận.`,
        tex`Thấy đề bài cho góc dạng độ như $\sin 30^\circ, \cos 60^\circ$ trong bài giới hạn hoặc đạo hàm: phải đổi sang radian trước khi tính.`,
        tex`Thấy số phức dạng đại số $z = 1 + i\sqrt{3}$ cần đổi sang dạng lượng giác: nhận ra tỉ số $\frac{1}{2}$ và $\frac{\sqrt{3}}{2}$ tương ứng góc $\frac{\pi}{3}$.`
      ],
      patternKeywords: [
        'doi do sang radian', 'bang goc dac biet', 'pi/6', 'pi/4', 'pi/3', 'pi/2', 'duong tron luong giac'
      ],
      examTips: [
        tex`Trước khi bấm máy tính Casio cho bất kỳ bài Giải tích đại học nào, hãy nhìn góc trên màn hình phải là chữ **R** (Radian), tuyệt đối không để chữ **D** (Degree)!`,
        tex`Muốn đổi nhanh từ Radian sang Độ để nhẩm trong đầu, chỉ cần thay thẳng chữ $\pi$ bằng $180^\circ$ (ví dụ $\frac{5\pi}{6} \to \frac{5 \cdot 180^\circ}{6} = 5 \cdot 30^\circ = 150^\circ$).`
      ],
      classicMistakes: [
        tex`Nhầm chéo $\sin\frac{\pi}{6}$ thành $\frac{\sqrt{3}}{2}$ (nhớ: $\frac{\pi}{6} = 30^\circ$ là góc nhỏ hơn nên $\sin\frac{\pi}{6} = \frac{1}{2}$ nhỏ hơn $\frac{\sqrt{3}}{2}$).`,
        tex`Viết $\sin 30 = \frac{1}{2}$ mà quên ký hiệu độ $30^\circ$ ($\sin 30$ không có dấu độ nghĩa là $\sin$ của $30\text{ radian} \approx -0.988$!).`
      ],
      prerequisiteIds: ['pre-arith-frac-muldiv', 'pre-rad-nth-rules'],
      relatedFormulaIds: ['pre-trig-fundamental', 'pre-trig-associated-angles', 'pre-trig-inverse'],
      workedExamples: [
        {
          id: 'ex-trig-special-1',
          difficulty: 'de',
          title: 'Đổi độ sang radian & Tính biểu thức góc đặc biệt',
          problemStatement: tex`Đổi góc $\alpha = 150^\circ$ sang đơn vị radian, sau đó tính chính xác giá trị biểu thức $A = 2\sin\frac{\pi}{6} + \sqrt{3}\cos\frac{\pi}{6} - \tan\frac{\pi}{4}$.`,
          problemLatex: tex`\alpha = 150^\circ \to \text{rad}; \quad A = 2\sin\frac{\pi}{6} + \sqrt{3}\cos\frac{\pi}{6} - \tan\frac{\pi}{4}`,
          goalSummary: 'Áp dụng công thức nhân pi/180 để đổi góc và tra chính xác từng giá trị góc đặc biệt để rút gọn A.',
          finalAnswerLatex: tex`\alpha = \frac{5\pi}{6}\text{ rad}, \quad A = \frac{3}{2}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Áp dụng công thức đổi Độ sang Radian cho 150 độ',
              actionTag: 'Đổi đơn vị góc',
              latex: tex`\alpha_{\text{rad}} = \hlT{150^\circ} \cdot \hlA{\frac{\pi}{180^\circ}} = \frac{150\pi}{180}`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Để chuyển từ độ sang radian, ta lấy số đo độ nhân với tỉ số $\frac{\pi}{180^\circ}$.`,
              narrationText: 'Bước một, để đổi góc 150 độ sang radian, ta lấy 150 nhân với pi phần 180.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-special-angles',
                  role: 'primary',
                  whyUsed: 'Công thức quy đổi từ độ sang radian.',
                  mappings: [
                    { symbolLatex: tex`\alpha^\circ`, expressionLatex: tex`150^\circ`, note: 'Góc ban đầu tính theo độ' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Góc có ký hiệu độ $^\circ$ cần đưa về dạng chứa $\pi$.`,
                whyThisStep: tex`Vì $180^\circ$ ứng với $\pi$ radian nên mỗi $1^\circ$ bằng $\frac{\pi}{180}$ radian.`,
                pitfallToAvoid: tex`Đừng nhân nhầm nghịch đảo $\frac{180}{\pi}$ khiến $\pi$ nhảy xuống mẫu số!`
              }
            },
            {
              stepIndex: 2,
              title: 'Rút gọn phân số tìm góc radian tối giản',
              actionTag: 'Rút gọn phân số',
              latex: tex`\alpha_{\text{rad}} = \frac{\hlC{30} \cdot 5\pi}{\hlC{30} \cdot 6} = \hlR{\frac{5\pi}{6}}`,
              transitionLabel: 'Chia cả tử và mẫu cho 30',
              explanation: tex`Cả $150$ và $180$ đều chia hết cho ước chung lớn nhất là $30$: $150 : 30 = 5$ và $180 : 30 = 6$. Vậy $150^\circ = \frac{5\pi}{6}\text{ rad}$.`,
              narrationText: 'Bước hai, chia cả tử và mẫu cho 30, ta rút gọn 150 phần 180 thành 5 pi phần 6 radian.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Chia cả tử và mẫu cho ước chung 30 để tối giản phân số.',
                  mappings: [
                    { symbolLatex: tex`\frac{a \cdot k}{b \cdot k}`, expressionLatex: tex`\frac{5 \cdot 30}{6 \cdot 30}`, note: 'Ước chung k = 30' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tử số $150$ và mẫu số $180$ đều tận cùng bằng $0$ và chia hết cho $3$.`,
                whyThisStep: tex`Góc radian trong đáp án chuẩn luôn phải viết ở dạng phân số tối giản.`,
                pitfallToAvoid: tex`Chỉ rút gọn chữ số $0$ rồi dừng lại ở $\frac{15\pi}{18}$ là chưa tối giản hết cho $3$.`
              }
            },
            {
              stepIndex: 3,
              title: 'Viết biểu thức A và đánh dấu các góc đặc biệt cần tra bảng',
              actionTag: 'Nhận diện góc đặc biệt',
              latex: tex`A = 2\hlT{\sin\frac{\pi}{6}} + \sqrt{3}\hlT{\cos\frac{\pi}{6}} - \hlT{\tan\frac{\pi}{4}}`,
              transitionLabel: 'Xét biểu thức A',
              explanation: tex`Nhận diện hai góc đặc biệt trong biểu thức: $\frac{\pi}{6}$ (tức $30^\circ$) và $\frac{\pi}{4}$ (tức $45^\circ$).`,
              narrationText: 'Bước ba, xét biểu thức A. Ta đánh dấu ba giá trị lượng giác của góc pi trên 6 và pi trên 4 cần tra bảng.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-special-angles',
                  role: 'primary',
                  whyUsed: 'Xác định góc pi/6 = 30 độ và pi/4 = 45 độ trong bảng đặc biệt.',
                  mappings: [
                    { symbolLatex: tex`\frac{\pi}{6}`, expressionLatex: tex`30^\circ`, note: 'Mẫu 6 ứng với 30 độ' },
                    { symbolLatex: tex`\frac{\pi}{4}`, expressionLatex: tex`45^\circ`, note: 'Mẫu 4 ứng với 45 độ' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Các góc có mẫu số $6, 4, 3, 2$ đi kèm $\pi$.`,
                whyThisStep: tex`Tách riêng từng giá trị lượng giác trước khi nhân hệ số giúp không bị rối mắt.`,
                pitfallToAvoid: tex`Tuyệt đối không lấy hệ số $2$ nhân vào trong góc thành $\sin\frac{2\pi}{6}$!`
              }
            },
            {
              stepIndex: 4,
              title: 'Thay giá trị lượng giác từ bảng góc đặc biệt',
              actionTag: 'Thay số từ bảng',
              latex: tex`A = 2 \cdot \hlR{\frac{1}{2}} + \sqrt{3} \cdot \hlR{\frac{\sqrt{3}}{2}} - \hlR{1}`,
              transitionLabel: 'Thay sin(pi/6)=1/2, cos(pi/6)=căn(3)/2, tan(pi/4)=1',
              explanation: tex`Theo bảng góc đặc biệt: $\sin\frac{\pi}{6} = \frac{1}{2}$, $\cos\frac{\pi}{6} = \frac{\sqrt{3}}{2}$, và tại $45^\circ$ thì $\sin = \cos$ nên $\tan\frac{\pi}{4} = 1$.`,
              narrationText: 'Bước bốn, tra bảng góc đặc biệt: thay sin của pi trên 6 bằng 1 phần 2, cos của pi trên 6 bằng căn 3 phần 2, và tan của pi trên 4 bằng 1.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-special-angles',
                  role: 'primary',
                  whyUsed: 'Tra giá trị chính xác của sin, cos tại pi/6 và tan tại pi/4.',
                  mappings: [
                    { symbolLatex: tex`\sin\frac{\pi}{6}`, expressionLatex: tex`\frac{1}{2}`, note: 'căn(1)/2' },
                    { symbolLatex: tex`\cos\frac{\pi}{6}`, expressionLatex: tex`\frac{\sqrt{3}}{2}`, note: 'căn(3)/2' },
                    { symbolLatex: tex`\tan\frac{\pi}{4}`, expressionLatex: tex`1`, note: 'sin(pi/4)/cos(pi/4) = 1' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Góc $\frac{\pi}{6}$ là góc nhọn đầu tiên sau $0$ nên $\sin$ nhỏ ($\frac{1}{2}$) còn $\cos$ lớn ($\frac{\sqrt{3}}{2}$).`,
                whyThisStep: tex`Chuyển hoàn toàn bài toán lượng giác về phép tính số học phân số và căn thức.`,
                pitfallToAvoid: tex`Tránh viết ngược $\sin\frac{\pi}{6} = \frac{\sqrt{3}}{2}$ và $\cos\frac{\pi}{6} = \frac{1}{2}$.`
              }
            },
            {
              stepIndex: 5,
              title: 'Thực hiện phép nhân ở hai hạng tử đầu',
              actionTag: 'Nhân phân số & căn',
              latex: tex`A = \hlR{1} + \frac{\hlT{\sqrt{3} \cdot \sqrt{3}}}{2} - 1 = 1 + \hlR{\frac{3}{2}} - 1`,
              transitionLabel: 'Tính 2.(1/2) = 1 và căn(3).căn(3) = 3',
              explanation: tex`Ở cụm đầu: $2 \cdot \frac{1}{2} = 1$. Ở cụm giữa: $\sqrt{3} \cdot \frac{\sqrt{3}}{2} = \frac{(\sqrt{3})^2}{2} = \frac{3}{2}$.`,
              narrationText: 'Bước năm, thực hiện phép nhân trước: 2 nhân 1 phần 2 bằng 1; căn 3 nhân căn 3 bằng 3 nên hạng tử giữa bằng 3 phần 2.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-rad-nth-rules',
                  role: 'prerequisite',
                  whyUsed: 'Nhân hai căn bậc hai giống nhau: căn(3) . căn(3) = 3.',
                  mappings: [
                    { symbolLatex: tex`\sqrt{a} \cdot \sqrt{a}`, expressionLatex: tex`\sqrt{3} \cdot \sqrt{3} = 3`, note: 'a = 3 > 0' }
                  ]
                },
                {
                  formulaId: 'pre-arith-frac-muldiv',
                  role: 'prerequisite',
                  whyUsed: 'Nhân số với phân số thì chỉ nhân lên tử số.',
                  mappings: [
                    { symbolLatex: tex`k \cdot \frac{a}{b}`, expressionLatex: tex`\sqrt{3} \cdot \frac{\sqrt{3}}{2}`, note: 'Nhân vào tử số' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cặp số nghịch đảo $2 \cdot \frac{1}{2}$ và cặp căn giống nhau $\sqrt{3} \cdot \sqrt{3}$.`,
                whyThisStep: tex`Theo thứ tự phép tính, phải hoàn thành mọi phép nhân trước khi cộng trừ.`,
                pitfallToAvoid: tex`Khi nhân $\sqrt{3}$ với $\frac{\sqrt{3}}{2}$, chỉ nhân $\sqrt{3}$ vào tử số, không nhân xuống mẫu số $2$!`
              }
            },
            {
              stepIndex: 6,
              title: 'Triệt tiêu hai số đối nhau 1 và -1',
              actionTag: 'Rút gọn kết quả',
              latex: tex`A = \hlC{1} + \frac{3}{2} \hlC{- 1} = \hlR{\frac{3}{2}}`,
              transitionLabel: 'Triệt tiêu 1 - 1 = 0',
              explanation: tex`Nhóm $1 - 1 = 0$ bị triệt tiêu hoàn toàn, không cần mất công quy đồng! Kết quả cuối cùng là $A = \frac{3}{2}$.`,
              narrationText: 'Bước sáu, số 1 dương ở đầu và trừ 1 ở cuối triệt tiêu nhau bằng 0. Kết quả cuối cùng của biểu thức A là 3 phần 2.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Tổng hai số đối nhau 1 và -1 bằng 0.',
                  mappings: [
                    { symbolLatex: tex`a + (-a)`, expressionLatex: tex`1 - 1 = 0`, note: 'Triệt tiêu hai số đối' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Xuất hiện $+1$ và $-1$ trong cùng một tổng đại số.`,
                whyThisStep: tex`Quan sát triệt tiêu trước khi quy đồng giúp tiết kiệm thời gian và tránh tính nhầm.`,
                pitfallToAvoid: tex`Không để sót dấu trừ trước số $1$ cuối cùng.`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'q-trig-special-1',
          question: tex`Góc $\frac{2\pi}{3}\text{ rad}$ khi đổi sang đơn vị Độ bằng bao nhiêu?`,
          options: [tex`$60^\circ$`, tex`$120^\circ$`, tex`$135^\circ$`, tex`$150^\circ$`],
          correctIndex: 1,
          explanation: tex`Thay $\pi \text{ rad} = 180^\circ$: $\frac{2 \cdot 180^\circ}{3} = 2 \cdot 60^\circ = 120^\circ$.`
        },
        {
          id: 'q-trig-special-2',
          question: tex`Cặp giá trị nào sau đây là **đúng** cho góc $\frac{\pi}{3}$?`,
          options: [
            tex`$\sin\frac{\pi}{3} = \frac{1}{2}$ và $\cos\frac{\pi}{3} = \frac{\sqrt{3}}{2}$`,
            tex`$\sin\frac{\pi}{3} = \frac{\sqrt{3}}{2}$ và $\cos\frac{\pi}{3} = \frac{1}{2}$`,
            tex`$\sin\frac{\pi}{3} = \frac{\sqrt{2}}{2}$ và $\cos\frac{\pi}{3} = \frac{\sqrt{2}}{2}$`,
            tex`$\sin\frac{\pi}{3} = \sqrt{3}$ và $\cos\frac{\pi}{3} = 1$`
          ],
          correctIndex: 1,
          explanation: tex`$\frac{\pi}{3} = 60^\circ$ là góc thứ tư trong dãy $(0, \frac{\pi}{6}, \frac{\pi}{4}, \frac{\pi}{3}, \frac{\pi}{2})$ nên $\sin\frac{\pi}{3} = \frac{\sqrt{3}}{2}$ và $\cos\frac{\pi}{3} = \frac{1}{2}$.`
        }
      ]
    },

    // ==================== 2. HỆ THỨC LƯỢNG GIÁC CƠ BẢN ====================
    {
      id: 'pre-trig-fundamental',
      kind: 'prerequisite',
      courseId: 'prereq',
      chapterId: 'prereq-ch4-trigonometry',
      order: 2,
      gradeOrigin: 'Toán Lớp 10 — Hệ thức lượng giác cơ bản',
      title: 'Các Hệ thức Lượng giác Cơ bản (Định lý Pythagore trên đường tròn đơn vị)',
      shortTitle: 'Hệ thức lượng giác cơ bản',
      level: 'co-ban',
      formulaLatex: tex`\sin^2 x + \cos^2 x = 1, \quad 1 + \tan^2 x = \frac{1}{\cos^2 x}, \quad 1 + \cot^2 x = \frac{1}{\sin^2 x}, \quad \tan x \cdot \cot x = 1`,
      conditionsLatex: tex`\tan x = \frac{\sin x}{\cos x} \; \left(x \neq \frac{\pi}{2} + k\pi\right); \quad \cot x = \frac{\cos x}{\sin x} \; (x \neq k\pi)`,
      plainLanguage: tex`Trên đường tròn bán kính $1$, hoành độ là $\cos x$ và tung độ là $\sin x$, nên theo định lý Pythagore tổng bình phương hai cạnh góc vuông luôn bằng cạnh huyền bình phương: $\sin^2 x + \cos^2 x = 1$ với **mọi góc $x$**! Từ công thức mẹ này, chỉ cần chia cả hai vế cho $\cos^2 x$ là ra $1 + \tan^2 x = \frac{1}{\cos^2 x}$, hoặc chia cho $\sin^2 x$ là ra $1 + \cot^2 x = \frac{1}{\sin^2 x}$.`,
      miniExampleLatex: tex`\sin^2(5x) + \cos^2(5x) = 1; \quad 1 + \tan^2\frac{\pi}{3} = 1 + (\sqrt{3})^2 = 4 = \frac{1}{\cos^2(\pi/3)}`,
      miniExampleNote: tex`Miễn là hai góc bên trong $\sin^2(\dots)$ và $\cos^2(\dots)$ giống hệt nhau thì tổng luôn bằng $1$!`,
      variants: [
        {
          title: 'Rút sin bình theo cos bình (và ngược lại)',
          latex: tex`\sin^2 x = 1 - \cos^2 x = (1 - \cos x)(1 + \cos x); \quad \cos^2 x = 1 - \sin^2 x = (1 - \sin x)(1 + \sin x)`,
          note: tex`Dùng cực nhiều để đổi biến tích phân $\int \sin^3 x\,dx = \int (1-\cos^2 x)\sin x\,dx$ hoặc khử dạng vô định $\frac{0}{0}$.`
        },
        {
          title: 'Tính cos bình từ tan (khi biết tan x)',
          latex: tex`\cos^2 x = \frac{1}{1 + \tan^2 x}, \quad \sin^2 x = \frac{\tan^2 x}{1 + \tan^2 x}`,
          note: tex`Rất lợi hại khi phương trình thuần nhất bậc hai chia cho $\cos^2 x$ hoặc đổi biến $t = \tan x$.`
        },
        {
          title: 'Quy tắc dấu theo 4 góc phần tư trên đường tròn lượng giác',
          latex: tex`\text{I }\left(0,\frac{\pi}{2}\right): (+,+); \quad \text{II }\left(\frac{\pi}{2},\pi\right): (-,+); \quad \text{III }\left(\pi,\frac{3\pi}{2}\right): (-,-); \quad \text{IV }\left(\frac{3\pi}{2},2\pi\right): (+,-) \quad (\cos x, \sin x)`,
          note: tex`Khi khai căn $\sin x = \pm\sqrt{1 - \cos^2 x}$, bắt buộc nhìn khoảng của góc $x$ để chọn dấu $+$ hay $-$!`
        }
      ],
      patternRecognition: [
        tex`Đề bài cho biết 1 giá trị lượng giác (ví dụ $\cos x = -\frac{3}{5}$) kèm khoảng góc $x$, yêu cầu tìm $\sin x, \tan x, \cot x$.`,
        tex`Trong biểu thức xuất hiện số $1$ đi cùng $\sin^2 x, \cos^2 x$ hoặc xuất hiện $\frac{1}{\cos^2 x}$ đi cùng $\tan x$ (ví dụ tích phân $\int \frac{\tan^3 x}{\cos^2 x}\,dx$).`,
        tex`Xuất hiện $1 - \cos x$ dưới mẫu: nhân liên hợp $(1 + \cos x)$ để tạo $1 - \cos^2 x = \sin^2 x$.`
      ],
      patternKeywords: [
        'sin^2 + cos^2 = 1', 'he thuc luong giac co ban', '1 + tan^2', '1/cos^2', 'goc phan tu', 'tan.cot = 1'
      ],
      examTips: [
        tex`Ký hiệu $\sin^2 x$ chính là viết tắt của $(\sin x)^2$, **không phải** là $\sin(x^2)$! Khi thay số âm vào như $\cos x = -\frac{3}{5}$, luôn bọc ngoặc $\left(-\frac{3}{5}\right)^2 = +\frac{9}{25}$.`,
        tex`Trong tích phân $\int \tan^2 x\,dx$, ta không có công thức nguyên hàm trực tiếp của $\tan^2 x$, hãy tách ngay $\tan^2 x = \frac{1}{\cos^2 x} - 1$ để lấy nguyên hàm ra $\tan x - x + C$!`
      ],
      classicMistakes: [
        tex`Quên dấu $\pm$ khi khai căn: viết thẳng $\sin x = \sqrt{1 - \cos^2 x}$ mà không kiểm tra góc phần tư của $x$ xem $\sin x$ âm hay dương.`,
        tex`Bịa công thức tuyến tính sai lầm nghiêm trọng: $\sin x + \cos x = 1$ (SAI! Phải có **bình phương** $\sin^2 x + \cos^2 x = 1$).`
      ],
      prerequisiteIds: ['pre-arith-frac-common', 'pre-rad-nth-rules', 'pre-id-diff-squares'],
      relatedFormulaIds: ['pre-trig-special-angles', 'pre-trig-power-reduction', 'pre-deriv-trig-inv-hyp'],
      workedExamples: [
        {
          id: 'ex-trig-fund-1',
          difficulty: 'trung-binh',
          title: 'Tìm sin x và tan x khi biết cos x và góc phần tư',
          problemStatement: tex`Cho $\cos x = -\frac{3}{5}$ và $\frac{\pi}{2} < x < \pi$. Hãy tính giá trị chính xác của $\sin x$ và $\tan x$.`,
          problemLatex: tex`\cos x = -\frac{3}{5}, \quad \frac{\pi}{2} < x < \pi \implies \sin x = ?, \; \tan x = ?`,
          goalSummary: 'Dùng hệ thức sin^2 x + cos^2 x = 1 tìm sin^2 x, xét dấu góc phần tư thứ II để chọn dấu sin x, rồi suy ra tan x.',
          finalAnswerLatex: tex`\sin x = \frac{4}{5}, \quad \tan x = -\frac{4}{3}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Rút sin bình phương từ hệ thức lượng giác cơ bản',
              actionTag: 'Chuyển vế công thức gốc',
              latex: tex`\sin^2 x + \hlM{\cos^2 x} = 1 \implies \hlR{\sin^2 x} = 1 \hlM{- \cos^2 x}`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Xuất phát từ hằng đẳng thức $\sin^2 x + \cos^2 x = 1$, ta chuyển $\cos^2 x$ sang vế phải và đổi dấu thành $-\cos^2 x$.`,
              narrationText: 'Bước một, xuất phát từ hệ thức sin bình x cộng cos bình x bằng 1, ta chuyển cos bình x sang vế phải đổi dấu thành 1 trừ cos bình x.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-fundamental',
                  role: 'primary',
                  whyUsed: 'Liên hệ trực tiếp giữa sin^2 x và cos^2 x.',
                  mappings: [
                    { symbolLatex: tex`\sin^2 x + \cos^2 x`, expressionLatex: tex`1`, note: 'Đúng với mọi góc x' }
                  ]
                },
                {
                  formulaId: 'pre-alg-transpose',
                  role: 'prerequisite',
                  whyUsed: 'Chuyển hạng tử +cos^2 x qua dấu bằng đổi thành -cos^2 x.',
                  mappings: [
                    { symbolLatex: tex`+ \cos^2 x`, expressionLatex: tex`- \cos^2 x`, note: 'Chuyển vế đổi dấu' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đã biết $\cos x$, cần tìm $\sin x$.`,
                whyThisStep: tex`Cô lập $\sin^2 x$ sang một vế để chuẩn bị thay số.`,
                pitfallToAvoid: tex`Nhớ chuyển vế phải đổi dấu $+$ thành $-$.`
              }
            },
            {
              stepIndex: 2,
              title: 'Thay giá trị cos x = -3/5 vào biểu thức có ngoặc',
              actionTag: 'Thay số có ngoặc',
              latex: tex`\sin^2 x = 1 - \left(\hlT{-\frac{3}{5}}\right)^2`,
              transitionLabel: 'Thay cos x = -3/5',
              explanation: tex`Vì $\cos x$ mang giá trị âm $-\frac{3}{5}$, ta **bắt buộc đóng mở ngoặc tròn** bao quanh cả dấu trừ trước khi bình phương.`,
              narrationText: 'Bước hai, thay cos x bằng âm 3 phần 5 vào công thức, nhớ bọc dấu ngoặc tròn bao quanh cả dấu âm trước khi bình phương.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-fundamental',
                  role: 'primary',
                  whyUsed: 'Hiểu đúng ký hiệu cos^2 x là (cos x)^2.',
                  mappings: [
                    { symbolLatex: tex`\cos x`, expressionLatex: tex`-\frac{3}{5}`, note: 'Thay vào trong ngoặc bình phương' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Thay một số âm vào vị trí có số mũ chẵn.`,
                whyThisStep: tex`Ngoặc tròn đảm bảo cả dấu âm cũng được bình phương, phân biệt với dấu trừ bên ngoài công thức.`,
                pitfallToAvoid: tex`Nếu không viết ngoặc mà gộp hai dấu trừ thành $1 + \frac{9}{25}$ là sai hoàn toàn!`
              }
            },
            {
              stepIndex: 3,
              title: 'Tính bình phương của phân số âm (-3/5)^2',
              actionTag: 'Tính lũy thừa',
              latex: tex`\sin^2 x = 1 - \hlR{\frac{9}{25}}`,
              transitionLabel: 'Tính (-3/5)^2 = +9/25',
              explanation: tex`Bình phương số âm cho kết quả dương: $\left(-\frac{3}{5}\right)^2 = \frac{(-3)^2}{5^2} = \frac{9}{25}$. Dấu trừ phía trước vẫn giữ nguyên của phép $1 - \cos^2 x$.`,
              narrationText: 'Bước ba, âm 3 phần 5 tất cả bình phương bằng dương 9 phần 25. Dấu trừ của công thức ở phía trước vẫn giữ nguyên, ta được 1 trừ 9 phần 25.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-mul',
                  role: 'prerequisite',
                  whyUsed: 'Âm nhân âm ra dương: (-3).(-3) = +9.',
                  mappings: [
                    { symbolLatex: tex`(-a)(-a)`, expressionLatex: tex`(-3)(-3) = 9`, note: 'Bình phương luôn không âm' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Phép bình phương $\left(-\frac{3}{5}\right)^2$ nằm sau dấu trừ.`,
                whyThisStep: tex`Theo thứ tự phép tính: Lũy thừa thực hiện trước, phép trừ thực hiện sau.`,
                pitfallToAvoid: tex`$\sin^2 x$ không bao giờ vượt quá $1$; nếu tính ra $1 + \frac{9}{25} = \frac{34}{25} > 1$ là biết ngay đã nhầm dấu!`
              }
            },
            {
              stepIndex: 4,
              title: 'Quy đồng mẫu số chung là 25 để trừ phân số',
              actionTag: 'Quy đồng phân số',
              latex: tex`\sin^2 x = \hlT{\frac{25}{25}} - \frac{9}{25} = \frac{25 - 9}{25} = \hlR{\frac{16}{25}}`,
              transitionLabel: 'Đổi 1 = 25/25 và trừ tử số',
              explanation: tex`Viết số $1 = \frac{25}{25}$ cho cùng mẫu số $25$, lấy tử trừ tử $25 - 9 = 16$, giữ nguyên mẫu $25$.`,
              narrationText: 'Bước bốn, đổi số 1 thành 25 phần 25 rồi trừ tử số 25 trừ 9 bằng 16, ta thu được sin bình x bằng 16 phần 25.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Quy đồng số nguyên 1 về phân số cùng mẫu 25.',
                  mappings: [
                    { symbolLatex: tex`1 - \frac{a}{b}`, expressionLatex: tex`\frac{25 - 9}{25}`, note: 'Mẫu chung b = 25' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Số $1$ trừ đi một phân số $\frac{9}{25}$.`,
                whyThisStep: tex`Muốn trừ phân số bắt buộc phải đưa về cùng mẫu số $25$.`,
                pitfallToAvoid: tex`Không lấy $1 - 9 = -8$ trên tử mà quên nhân quy đồng số $1$ với $25$!`
              }
            },
            {
              stepIndex: 5,
              title: 'Khai căn bậc hai hai vế lấy trị tuyệt đối',
              actionTag: 'Khai căn hai vế',
              latex: tex`|\sin x| = \sqrt{\frac{16}{25}} = \frac{\sqrt{16}}{\sqrt{25}} = \hlR{\frac{4}{5}} \implies \sin x = \hlA{\pm \frac{4}{5}}`,
              transitionLabel: 'Lấy căn bậc hai của 16/25',
              explanation: tex`Vì $\sqrt{\sin^2 x} = |\sin x|$, khai căn $\frac{16}{25}$ ta được hai khả năng là $+\frac{4}{5}$ hoặc $-\frac{4}{5}$.`,
              narrationText: 'Bước năm, lấy căn bậc hai hai vế: căn của 16 phần 25 bằng 4 phần 5, nên sin x có thể nhận giá trị cộng hoặc trừ 4 phần 5.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-rad-nth-rules',
                  role: 'prerequisite',
                  whyUsed: 'Hằng đẳng thức căn(A^2) = |A| sinh ra hai trường hợp dấu cộng trừ.',
                  mappings: [
                    { symbolLatex: tex`\sqrt{A^2}`, expressionLatex: tex`|\sin x| = \frac{4}{5}`, note: 'Chưa vội bỏ dấu trừ trước khi xét góc' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Phương trình dạng $u^2 = k$ với $k > 0$.`,
                whyThisStep: tex`Luôn liệt kê đủ $\pm$ để nhắc bản thân phải dùng dữ kiện khoảng góc của đề bài.`,
                pitfallToAvoid: tex`Bỏ qua bước xét dấu là mất 50% điểm ở những bài mà góc rơi vào góc phần tư thứ III hoặc IV!`
              }
            },
            {
              stepIndex: 6,
              title: 'Xét dấu góc phần tư thứ II để chốt giá trị sin x',
              actionTag: 'Xét dấu góc phần tư',
              latex: tex`\text{Do } \hlA{\frac{\pi}{2} < x < \pi} \; (\text{góc phần tư II}) \implies \hlA{\sin x > 0} \implies \sin x = \hlR{\frac{4}{5}}`,
              transitionLabel: 'Xét pi/2 < x < pi => sin x > 0',
              explanation: tex`Khi $\frac{\pi}{2} < x < \pi$, điểm biểu diễn nằm ở nửa trên bên trái đường tròn đơn vị (góc phần tư thứ II), tung độ $\sin x > 0$, nên ta chọn dấu dương $\sin x = \frac{4}{5}$.`,
              narrationText: 'Bước sáu, vì đề bài cho x lớn hơn pi trên 2 và nhỏ hơn pi, thuộc góc phần tư thứ hai nên tung độ sin x dương. Ta chọn sin x bằng dương 4 phần 5.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-fundamental',
                  role: 'primary',
                  whyUsed: 'Quy tắc dấu của sin x trên góc phần tư thứ II.',
                  mappings: [
                    { symbolLatex: tex`x \in \left(\frac{\pi}{2}, \pi\right)`, expressionLatex: tex`\sin x > 0`, note: 'Nửa trên đường tròn lượng giác' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Điều kiện góc $\frac{\pi}{2} < x < \pi$ (tức từ $90^\circ$ đến $180^\circ$).`,
                whyThisStep: tex`Dữ kiện khoảng góc trong đề luôn có mục đích duy nhất là giúp chốt dấu $+$ hay $-$.`,
                pitfallToAvoid: tex`Nhầm dấu của $\sin x$ theo dấu âm của $\cos x$ (ở góc phần tư II thì $\cos < 0$ nhưng $\sin > 0$).`
              }
            },
            {
              stepIndex: 7,
              title: 'Áp dụng định nghĩa tan x = sin x / cos x và rút gọn',
              actionTag: 'Tính tan x & rút gọn',
              latex: tex`\tan x = \hlA{\frac{\sin x}{\cos x}} = \frac{\frac{4}{\hlC{5}}}{-\frac{3}{\hlC{5}}} = \hlR{-\frac{4}{3}}`,
              transitionLabel: 'Lấy sin x chia cho cos x',
              explanation: tex`Thay $\sin x = \frac{4}{5}$ và $\cos x = -\frac{3}{5}$ vào $\tan x = \frac{\sin x}{\cos x}$. Hai mẫu số $5$ giống nhau tự triệt tiêu, dương chia âm ra âm, kết quả $\tan x = -\frac{4}{3}$.`,
              narrationText: 'Bước bảy, tính tan x bằng sin x chia cos x, tức 4 phần 5 chia cho âm 3 phần 5. Giản ước mẫu số 5 và đưa dấu âm ra trước, ta được kết quả tan x bằng âm 4 phần 3.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-fundamental',
                  role: 'primary',
                  whyUsed: 'Định nghĩa tan x là thương của sin x và cos x.',
                  mappings: [
                    { symbolLatex: tex`\sin x`, expressionLatex: tex`\frac{4}{5}`, note: 'Tử số' },
                    { symbolLatex: tex`\cos x`, expressionLatex: tex`-\frac{3}{5}`, note: 'Mẫu số' }
                  ]
                },
                {
                  formulaId: 'pre-arith-frac-muldiv',
                  role: 'prerequisite',
                  whyUsed: 'Chia hai phân số cùng mẫu số 5 thì rút gọn mẫu số 5.',
                  mappings: [
                    { symbolLatex: tex`\frac{a/c}{b/c}`, expressionLatex: tex`\frac{4}{-3} = -\frac{4}{3}`, note: 'Triệt tiêu mẫu 5' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đã có đủ cả $\sin x$ và $\cos x$ cùng mẫu số $5$.`,
                whyThisStep: tex`Lấy $\frac{\sin x}{\cos x}$ nhanh hơn nhiều so với dùng $1 + \tan^2 x = \frac{1}{\cos^2 x}$ vì không cần xét dấu lại một lần nữa!`,
                pitfallToAvoid: tex`Đừng để dấu trừ nằm lơ lửng dưới mẫu $\frac{4}{-3}$, hãy đưa lên trước phân số $-\frac{4}{3}$.`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'q-trig-fund-1',
          question: tex`Biểu thức rút gọn của $P = \sin^2(3x) + \cos^2(3x) + \tan^2 x - \frac{1}{\cos^2 x}$ (với $\cos x \neq 0$) bằng bao nhiêu?`,
          options: [tex`$0$`, tex`$1$`, tex`$2$`, tex`$-1$`],
          correctIndex: 0,
          explanation: tex`Ta có $\sin^2(3x) + \cos^2(3x) = 1$, và từ $1 + \tan^2 x = \frac{1}{\cos^2 x} \implies \tan^2 x - \frac{1}{\cos^2 x} = -1$. Do đó $P = 1 + (-1) = 0$.`
        },
        {
          id: 'q-trig-fund-2',
          question: tex`Cho $\sin x = -\frac{5}{13}$ và $\pi < x < \frac{3\pi}{2}$ (góc phần tư thứ III). Giá trị của $\cos x$ là:`,
          options: [tex`$\frac{12}{13}$`, tex`$-\frac{12}{13}$`, tex`$-\frac{8}{13}$`, tex`$\frac{8}{13}$`],
          correctIndex: 1,
          explanation: tex`$\cos^2 x = 1 - \left(-\frac{5}{13}\right)^2 = 1 - \frac{25}{169} = \frac{144}{169}$. Vì $x \in \left(\pi, \frac{3\pi}{2}\right)$ thuộc góc phần tư thứ III nên $\cos x < 0 \implies \cos x = -\frac{12}{13}$.`
        }
      ]
    },

    // ==================== 3. CUNG LIÊN KẾT ("COS ĐỐI SIN BÙ PHỤ CHÉO") ====================
    {
      id: 'pre-trig-associated-angles',
      kind: 'prerequisite',
      courseId: 'prereq',
      chapterId: 'prereq-ch4-trigonometry',
      order: 3,
      gradeOrigin: 'Toán Lớp 10 & 11 — Giá trị lượng giác của các góc liên kết',
      title: 'Công thức Cung liên kết ("Cos đối, Sin bù, Phụ chéo, Khác pi tan cot")',
      shortTitle: 'Cung liên kết (Cos đối sin bù...)',
      level: 'co-ban',
      formulaLatex: tex`\cos(-x) = \cos x,\; \sin(-x) = -\sin x; \quad \sin(\pi - x) = \sin x,\; \cos(\pi - x) = -\cos x; \quad \sin\!\left(\frac{\pi}{2} - x\right) = \cos x`,
      conditionsLatex: tex`\sin(x + k2\pi) = \sin x, \quad \cos(x + k2\pi) = \cos x, \quad \tan(x + k\pi) = \tan x \quad (k \in \mathbb{Z})`,
      plainLanguage: tex`Không ai học vẹt 20 dòng công thức dấu góc liên kết cả! Chỉ cần đọc đúng 4 câu thần chú bất hủ của học sinh Việt Nam — câu thần chú nhắc tên hàm nào thì **chỉ hàm đó giữ dấu dương**, các hàm còn lại phải thêm dấu trừ (hoặc đổi chéo tên hàm):
1. **Cos đối** ($-x$ và $x$): Chỉ $\cos(-x) = \cos x$ giữ nguyên, còn $\sin, \tan, \cot$ đưa dấu trừ ra ngoài!
2. **Sin bù** ($\pi - x$ và $x$): Chỉ $\sin(\pi - x) = \sin x$ dương, còn $\cos, \tan, \cot$ thêm dấu trừ!
3. **Phụ chéo** ($\frac{\pi}{2} - x$ và $x$): Không có dấu trừ nào, đổi chéo $\sin \leftrightarrow \cos$ và $\tan \leftrightarrow \cot$!
4. **Khác $\pi$ tan cot** ($\pi + x$ và $x$): Chỉ $\tan(\pi + x) = \tan x$ và $\cot$ giữ nguyên, còn $\sin(\pi + x) = -\sin x$ và $\cos(\pi + x) = -\cos x$!`,
      miniExampleLatex: tex`\cos\left(-\frac{\pi}{3}\right) = \cos\frac{\pi}{3} = \frac{1}{2}; \quad \sin\frac{5\pi}{6} = \sin\left(\pi - \frac{\pi}{6}\right) = \sin\frac{\pi}{6} = \frac{1}{2}`,
      miniExampleNote: tex`Cos đối nuốt mất dấu trừ; Sin bù giữ nguyên dấu dương khi tách $\frac{5\pi}{6} = \pi - \frac{\pi}{6}$.`,
      variants: [
        {
          title: '1. Cung đối nhau (-x và x): "Cos đối" (Tính chẵn lẻ)',
          latex: tex`\cos(-x) = \cos x, \quad \sin(-x) = -\sin x, \quad \tan(-x) = -\tan x, \quad \cot(-x) = -\cot x`,
          note: tex`$\cos x$ là **hàm chẵn** (nuốt dấu trừ), còn $\sin x, \tan x, \cot x$ là **hàm lẻ** (nhả dấu trừ ra ngoài). Dùng cực nhiều cho tích phân cận đối xứng $\int_{-a}^{a}$!`
        },
        {
          title: '2. Cung bù nhau (pi - x và x): "Sin bù"',
          latex: tex`\sin(\pi - x) = \sin x, \quad \cos(\pi - x) = -\cos x, \quad \tan(\pi - x) = -\tan x, \quad \cot(\pi - x) = -\cot x`,
          note: tex`Dùng khi góc hơi nhỏ hơn $\pi$, như $\frac{2\pi}{3} = \pi - \frac{\pi}{3}$, $\frac{3\pi}{4} = \pi - \frac{\pi}{4}$, $\frac{5\pi}{6} = \pi - \frac{\pi}{6}$.`
        },
        {
          title: '3. Cung phụ nhau (pi/2 - x và x) & Hơn kém pi/2',
          latex: tex`\sin\!\left(\frac{\pi}{2} - x\right) = \cos x, \; \cos\!\left(\frac{\pi}{2} - x\right) = \sin x; \quad \sin\!\left(\frac{\pi}{2} + x\right) = \cos x, \; \cos\!\left(\frac{\pi}{2} + x\right) = -\sin x`,
          note: tex`"Hơn kém $\frac{\pi}{2}$ chéo sin": chỉ $\sin(\frac{\pi}{2}+x) = +\cos x$ mang dấu dương, còn $\cos(\frac{\pi}{2}+x) = -\sin x$ mang dấu âm.`
        },
        {
          title: '4. Cung hơn kém pi (pi + x và x) & Chu kỳ chẵn lẻ của k.pi',
          latex: tex`\sin(x + \pi) = -\sin x, \; \cos(x + \pi) = -\cos x, \; \tan(x + \pi) = \tan x; \quad \cos(n\pi) = (-1)^n`,
          note: tex`Công thức $\cos(n\pi) = (-1)^n$ và $\sin(n\pi) = 0$ ($n \in \mathbb{Z}$) là chìa khóa số 1 khi tính hệ số chuỗi Fourier!`
        }
      ],
      patternRecognition: [
        tex`Góc có dấu trừ bên trong như $\sin(-2x), \cos(-\frac{\pi}{4})$: lập tức dùng tính chẵn lẻ ("Cos đối") để làm sạch dấu trừ.`,
        tex`Góc lớn hơn $\frac{\pi}{2}$ như $\frac{2\pi}{3}, \frac{3\pi}{4}, \frac{5\pi}{6}, \frac{7\pi}{6}, \frac{7\pi}{3}$: tách phần nguyên lần $2\pi$ hoặc $\pi$ để kéo góc về bảng góc nhọn đặc biệt.`,
        tex`Tính tích phân trên đoạn đối xứng $[-a, a]$ hoặc khai triển chuỗi Fourier chứa $\cos(n\pi), \sin(n\pi)$.`
      ],
      patternKeywords: [
        'cos doi sin bu phu cheo', 'cung lien ket', 'ham chan ham le', 'cos(-x)', 'sin(-x)', 'cos(n pi)', 'chu ky 2pi'
      ],
      examTips: [
        tex`Quy trình 3 bước hạ gục mọi góc lớn bất kỳ (ví dụ $\frac{19\pi}{6}$): (1) Khử dấu trừ bằng "Cos đối"; (2) Bỏ bội số chẵn của $\pi$ (như $2\pi, 4\pi$); (3) Tách $\pi \pm \alpha$ rồi đọc thần chú!`,
        tex`Trong chuỗi Fourier và chuỗi số đan dấu, hãy thuộc lòng: $\sin(n\pi) = 0$ và $\cos(n\pi) = (-1)^n$ với mọi số nguyên $n$.`
      ],
      classicMistakes: [
        tex`Quên rằng $\cos(-x) = +\cos x$ (nhiều bạn quen tay đưa dấu trừ ra ngoài thành $-\cos x$ giống hàm $\sin$!).`,
        tex`Khi có bình phương như $\cos^2(\pi - x) = (-\cos x)^2 = +\cos^2 x$: dấu trừ bên trong bình phương sẽ biến thành dấu cộng!`
      ],
      prerequisiteIds: ['pre-arith-sign-mul', 'pre-arith-frac-common', 'pre-trig-special-angles'],
      relatedFormulaIds: ['pre-trig-addition', 'pre-trig-inverse'],
      workedExamples: [
        {
          id: 'ex-trig-assoc-1',
          difficulty: 'trung-binh',
          title: 'Rút gọn và tính giá trị biểu thức góc lớn & góc âm bằng thần chú',
          problemStatement: tex`Không dùng máy tính, hãy tính chính xác giá trị của biểu thức $P = \cos\left(-\frac{7\pi}{3}\right) + \sin\left(\frac{5\pi}{6}\right) - \tan\left(\frac{5\pi}{4}\right)$.`,
          problemLatex: tex`P = \cos\left(-\frac{7\pi}{3}\right) + \sin\left(\frac{5\pi}{6}\right) - \tan\left(\frac{5\pi}{4}\right)`,
          goalSummary: 'Dùng "Cos đối", chu kỳ 2pi, "Sin bù" và "Khác pi tan cot" để đưa cả 3 góc về góc nhọn đặc biệt rồi tính.',
          finalAnswerLatex: tex`P = 0`,
          steps: [
            {
              stepIndex: 1,
              title: 'Khử dấu trừ trong góc cos bằng quy tắc "Cos đối"',
              actionTag: 'Cos đối (hàm chẵn)',
              latex: tex`P = \hlT{\cos\left(-\frac{7\pi}{3}\right)} + \sin\left(\frac{5\pi}{6}\right) - \tan\left(\frac{5\pi}{4}\right) = \hlR{\cos\left(\frac{7\pi}{3}\right)} + \sin\left(\frac{5\pi}{6}\right) - \tan\left(\frac{5\pi}{4}\right)`,
              transitionLabel: 'Đề bài xuất phát -> Áp dụng cos(-x) = cos x',
              explanation: tex`Theo câu thần chú **"Cos đối"**, hàm $\cos$ là hàm chẵn nên $\cos\left(-\frac{7\pi}{3}\right) = \cos\left(\frac{7\pi}{3}\right)$ (dấu trừ bên trong góc tự biến mất).`,
              narrationText: 'Bước một, xử lý dấu âm trong góc đầu tiên: theo quy tắc Cos đối, cos của âm 7 pi trên 3 bằng chính cos của dương 7 pi trên 3.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-associated-angles',
                  role: 'primary',
                  whyUsed: 'Cung đối nhau: cos(-x) = cos x.',
                  mappings: [
                    { symbolLatex: tex`x`, expressionLatex: tex`\frac{7\pi}{3}`, note: 'Cos nuốt dấu âm' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dấu trừ nằm bên trong ngoặc của $\cos(\dots)$.`,
                whyThisStep: tex`Luôn làm sạch dấu âm của góc trước rồi mới tách phần nguyên $\pi$.`,
                pitfallToAvoid: tex`Đừng đưa dấu trừ ra ngoài thành $-\cos\left(\frac{7\pi}{3}\right)$!`
              }
            },
            {
              stepIndex: 2,
              title: 'Tách từng góc lớn theo chu kỳ 2pi và mốc pi',
              actionTag: 'Tách góc theo pi',
              latex: tex`P = \cos\!\left(\hlT{2\pi + \frac{\pi}{3}}\right) + \sin\!\left(\hlT{\pi - \frac{\pi}{6}}\right) - \tan\!\left(\hlT{\pi + \frac{\pi}{4}}\right)`,
              transitionLabel: 'Tách 7pi/3 = 2pi + pi/3; 5pi/6 = pi - pi/6; 5pi/4 = pi + pi/4',
              explanation: tex`Ta tách từng phân số theo mẫu số của nó: $\frac{7\pi}{3} = \frac{6\pi + \pi}{3} = 2\pi + \frac{\pi}{3}$; $\frac{5\pi}{6} = \frac{6\pi - \pi}{6} = \pi - \frac{\pi}{6}$; và $\frac{5\pi}{4} = \frac{4\pi + \pi}{4} = \pi + \frac{\pi}{4}$.`,
              narrationText: 'Bước hai, tách các góc lớn theo mốc pi và 2 pi: 7 pi trên 3 viết thành 2 pi cộng pi trên 3; 5 pi trên 6 viết thành pi trừ pi trên 6; và 5 pi trên 4 viết thành pi cộng pi trên 4.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Tách tử số gần bội của mẫu số để xuất hiện pi hoặc 2pi.',
                  mappings: [
                    { symbolLatex: tex`\frac{7\pi}{3}`, expressionLatex: tex`2\pi + \frac{\pi}{3}`, note: '7 = 6 + 1' },
                    { symbolLatex: tex`\frac{5\pi}{6}`, expressionLatex: tex`\pi - \frac{\pi}{6}`, note: '5 = 6 - 1' },
                    { symbolLatex: tex`\frac{5\pi}{4}`, expressionLatex: tex`\pi + \frac{\pi}{4}`, note: '5 = 4 + 1' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tử số $7, 5, 5$ sát ngay cạnh bội của mẫu số ($6, 6, 4$).`,
                whyThisStep: tex`Tách theo bội nguyên của $\pi$ (chứ không phải $\frac{\pi}{2}$) giúp giữ nguyên tên hàm lượng giác không bị đổi chéo!`,
                pitfallToAvoid: tex`Kiểm tra nhẩm lại quy đồng xem $2\pi + \frac{\pi}{3}$ đã đúng bằng $\frac{7\pi}{3}$ chưa trước khi đi tiếp.`
              }
            },
            {
              stepIndex: 3,
              title: 'Bỏ chu kỳ chẵn 2pi ở hạng tử cos đầu tiên',
              actionTag: 'Tính tuần hoàn 2pi',
              latex: tex`P = \hlR{\cos\left(\frac{\pi}{3}\right)} + \sin\left(\pi - \frac{\pi}{6}\right) - \tan\left(\pi + \frac{\pi}{4}\right)`,
              transitionLabel: 'Áp dụng cos(2pi + x) = cos x',
              explanation: tex`Quay thêm đúng $1$ vòng tròn ($2\pi$) thì điểm trên đường tròn lượng giác trở về vị trí cũ, nên $\cos\left(2\pi + \frac{\pi}{3}\right) = \cos\left(\frac{\pi}{3}\right)$.`,
              narrationText: 'Bước ba, bỏ chu kỳ một vòng tròn 2 pi ở hạng tử đầu tiên, cos của 2 pi cộng pi trên 3 bằng chính cos của pi trên 3.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-associated-angles',
                  role: 'primary',
                  whyUsed: 'Chu kỳ tuần hoàn 2pi của hàm cos: cos(x + 2pi) = cos x.',
                  mappings: [
                    { symbolLatex: tex`x`, expressionLatex: tex`\frac{\pi}{3}`, note: 'k = 1 vòng 2pi' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Số hạng chẵn lần $\pi$ ($2\pi, 4\pi, -2\pi\dots$) cộng vào góc.`,
                whyThisStep: tex`Mọi bội số của $2\pi$ đều có thể xóa thẳng mà không bao giờ làm đổi dấu bất kỳ hàm lượng giác nào.`,
                pitfallToAvoid: tex`Chỉ xóa thẳng không đổi dấu với **số chẵn** lần $\pi$ ($2\pi, 4\pi$), còn lẻ lần $\pi$ ($\pi, 3\pi$) thì phải dùng cung liên kết!`
              }
            },
            {
              stepIndex: 4,
              title: 'Áp dụng "Sin bù" và "Khác pi tan cot" cho hai hạng tử sau',
              actionTag: 'Áp dụng cung liên kết',
              latex: tex`P = \cos\left(\frac{\pi}{3}\right) + \hlR{\sin\left(\frac{\pi}{6}\right)} - \hlR{\tan\left(\frac{\pi}{4}\right)}`,
              transitionLabel: 'Sin bù: sin(pi - pi/6) = sin(pi/6); Chu kỳ tan: tan(pi + pi/4) = tan(pi/4)',
              explanation: tex`Theo **"Sin bù"**: $\sin\left(\pi - \frac{\pi}{6}\right) = +\sin\left(\frac{\pi}{6}\right)$. Theo **"Khác $\pi$ tan cot"**: $\tan\left(\pi + \frac{\pi}{4}\right) = +\tan\left(\frac{\pi}{4}\right)$ (dấu trừ phía trước trong đề bài giữ nguyên).`,
              narrationText: 'Bước bốn, theo Sin bù thì sin của pi trừ pi trên 6 bằng sin của pi trên 6. Theo Khác pi tan cot thì tan của pi cộng pi trên 4 bằng tan của pi trên 4.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-associated-angles',
                  role: 'primary',
                  whyUsed: 'Cung bù sin(pi - x) = sin x và cung hơn kém pi tan(pi + x) = tan x.',
                  mappings: [
                    { symbolLatex: tex`\sin(\pi - x)`, expressionLatex: tex`\sin\left(\frac{\pi}{6}\right)`, note: 'x = pi/6' },
                    { symbolLatex: tex`\tan(\pi + x)`, expressionLatex: tex`\tan\left(\frac{\pi}{4}\right)`, note: 'x = pi/4' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dạng $\sin(\pi - \alpha)$ và $\tan(\pi + \alpha)$.`,
                whyThisStep: tex`Đưa toàn bộ biểu thức về 3 góc nhọn quen thuộc trong bảng đặc biệt: $\frac{\pi}{3}, \frac{\pi}{6}, \frac{\pi}{4}$.`,
                pitfallToAvoid: tex`Chú ý dấu trừ đứng trước $\tan$ là dấu của đề bài có sẵn, không phải dấu sinh ra từ công thức $\tan(\pi + \frac{\pi}{4})$!`
              }
            },
            {
              stepIndex: 5,
              title: 'Tra bảng giá trị lượng giác của ba góc đặc biệt',
              actionTag: 'Tra bảng góc đặc biệt',
              latex: tex`P = \hlR{\frac{1}{2}} + \hlR{\frac{1}{2}} - \hlR{1}`,
              transitionLabel: 'Thay cos(pi/3)=1/2, sin(pi/6)=1/2, tan(pi/4)=1',
              explanation: tex`Tra bảng góc đặc biệt: $\cos\frac{\pi}{3} = \frac{1}{2}$, $\sin\frac{\pi}{6} = \frac{1}{2}$, và $\tan\frac{\pi}{4} = 1$.`,
              narrationText: 'Bước năm, thay các giá trị từ bảng góc đặc biệt: cos của pi trên 3 bằng 1 phần 2, sin của pi trên 6 cũng bằng 1 phần 2, và tan của pi trên 4 bằng 1.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-special-angles',
                  role: 'prerequisite',
                  whyUsed: 'Tra giá trị chính xác tại pi/3, pi/6 và pi/4.',
                  mappings: [
                    { symbolLatex: tex`\cos\frac{\pi}{3}`, expressionLatex: tex`\frac{1}{2}`, note: '60 độ' },
                    { symbolLatex: tex`\sin\frac{\pi}{6}`, expressionLatex: tex`\frac{1}{2}`, note: '30 độ' },
                    { symbolLatex: tex`\tan\frac{\pi}{4}`, expressionLatex: tex`1`, note: '45 độ' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Các góc đều đã thuộc tập $\{0, \frac{\pi}{6}, \frac{\pi}{4}, \frac{\pi}{3}, \frac{\pi}{2}\}$.`,
                whyThisStep: tex`Thay số cụ thể để tính giá trị cuối cùng.`,
                pitfallToAvoid: tex`Lưu ý $\frac{\pi}{3}$ và $\frac{\pi}{6}$ phụ nhau nên $\cos\frac{\pi}{3} = \sin\frac{\pi}{6} = \frac{1}{2}$ hoàn toàn khớp nhau!`
              }
            },
            {
              stepIndex: 6,
              title: 'Cộng hai phân số cùng mẫu rồi trừ đi 1',
              actionTag: 'Cộng trừ số học',
              latex: tex`P = \hlT{\frac{1 + 1}{2}} - 1 = \hlC{1} \hlC{- 1} = \hlR{0}`,
              transitionLabel: 'Tính 1/2 + 1/2 = 1 rồi trừ 1',
              explanation: tex`Hai nửa cộng lại $\frac{1}{2} + \frac{1}{2} = \frac{2}{2} = 1$, sau đó lấy $1 - 1 = 0$. Vậy $P = 0$.`,
              narrationText: 'Bước sáu, cộng hai phân số cùng mẫu 1 phần 2 cộng 1 phần 2 được 1, rồi lấy 1 trừ 1 bằng 0. Vậy giá trị của biểu thức P bằng 0.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Cộng hai phân số cùng mẫu số 2.',
                  mappings: [
                    { symbolLatex: tex`\frac{1}{2} + \frac{1}{2}`, expressionLatex: tex`1`, note: '2/2 = 1' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hai phân số $\frac{1}{2} + \frac{1}{2}$ gộp tròn thành số nguyên $1$.`,
                whyThisStep: tex`Rút gọn phân số về số nguyên ngay lập tức rồi triệt tiêu với $-1$.`,
                pitfallToAvoid: tex`Không cộng nhầm mẫu với mẫu thành $\frac{1+1}{2+2} = \frac{2}{4}$!`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'q-trig-assoc-1',
          question: tex`Khẳng định nào sau đây là **SAI**?`,
          options: [
            tex`$\cos(-x) = \cos x$`,
            tex`$\sin(\pi - x) = \sin x$`,
            tex`$\cos(\pi - x) = \cos x$`,
            tex`$\sin\left(\frac{\pi}{2} - x\right) = \cos x$`
          ],
          correctIndex: 2,
          explanation: tex`Theo "Sin bù", với góc bù $\pi - x$ chỉ có $\sin$ giữ dấu dương, còn $\cos(\pi - x) = -\cos x$ phải có dấu trừ!`
        },
        {
          id: 'q-trig-assoc-2',
          question: tex`Với mọi số nguyên $n \in \mathbb{Z}$, giá trị của $\cos(n\pi)$ luôn bằng:`,
          options: [tex`$1$`, tex`$0$`, tex`$(-1)^n$`, tex`$(-1)^{n+1}$`],
          correctIndex: 2,
          explanation: tex`Khi $n$ chẵn ($0, 2, 4\dots$) thì $\cos(n\pi) = 1$; khi $n$ lẻ ($1, 3, 5\dots$) thì $\cos(n\pi) = -1$. Viết gộp lại là $\cos(n\pi) = (-1)^n$.`
        }
      ]
    },

    // ==================== 4. CÔNG THỨC CỘNG ====================
    {
      id: 'pre-trig-addition',
      kind: 'prerequisite',
      courseId: 'prereq',
      chapterId: 'prereq-ch4-trigonometry',
      order: 4,
      gradeOrigin: 'Toán Lớp 11 — Công thức lượng giác',
      title: 'Công thức Cộng Lượng giác: sin(a ± b), cos(a ± b), tan(a ± b)',
      shortTitle: 'Công thức cộng góc',
      level: 'trung-binh',
      formulaLatex: tex`\sin(a \pm b) = \sin a\cos b \pm \cos a\sin b, \quad \cos(a \pm b) = \cos a\cos b \mp \sin a\sin b, \quad \tan(a \pm b) = \frac{\tan a \pm \tan b}{1 \mp \tan a\tan b}`,
      conditionsLatex: tex`\text{Với } \tan(a \pm b): \; a, b, a \pm b \neq \frac{\pi}{2} + k\pi \; (\text{tức } \tan a \tan b \neq \pm 1)`,
      plainLanguage: tex`Không bao giờ được phân phối $\sin(a + b) = \sin a + \sin b$! Hãy nhớ câu thơ kinh điển: **"Sin thì sin cos cos sin, Cos thì cos cos sin sin dấu trừ!"** — nghĩa là với $\sin(a \pm b)$ thì hai hàm xen kẽ và **giữ nguyên dấu** $\pm$; còn với $\cos(a \pm b)$ thì cùng loại đứng cạnh nhau và **đảo ngược dấu** ($+$ thành $-$, $-$ thành $+$). Với $\tan(a \pm b)$: **"Tang tổng thì lấy tổng tang, chia một trừ với tích tang dễ ợt!"**`,
      miniExampleLatex: tex`\sin\!\left(x + \frac{\pi}{4}\right) = \sin x\cos\frac{\pi}{4} + \cos x\sin\frac{\pi}{4} = \frac{\sqrt{2}}{2}(\sin x + \cos x)`,
      miniExampleNote: tex`Kỹ thuật gom $a\sin x + b\cos x$ về một hàm $\sin$ duy nhất chính là dùng ngược công thức cộng này!`,
      variants: [
        {
          title: 'Gom tổ hợp tuyến tính sin x ± cos x (Cực kỳ hay dùng!)',
          latex: tex`\sin x + \cos x = \sqrt{2}\sin\!\left(x + \frac{\pi}{4}\right) = \sqrt{2}\cos\!\left(x - \frac{\pi}{4}\right); \quad \sin x - \cos x = \sqrt{2}\sin\!\left(x - \frac{\pi}{4}\right)`,
          note: tex`Giúp tìm GTLN/GTNN trong 1 giây hoặc tính tích phân $\int \frac{dx}{\sin x + \cos x}$ cực nhanh!`
        },
        {
          title: 'Gom tổng quát a.sin x + b.cos x (chia cho căn(a^2 + b^2))',
          latex: tex`a\sin x + b\cos x = \sqrt{a^2 + b^2}\sin(x + \varphi), \quad \text{với } \cos\varphi = \frac{a}{\sqrt{a^2+b^2}}, \; \sin\varphi = \frac{b}{\sqrt{a^2+b^2}}`,
          note: tex`Hệ quả trực tiếp: giá trị của $a\sin x + b\cos x$ luôn nằm trong đoạn $[-\sqrt{a^2+b^2}, \sqrt{a^2+b^2}]$.`
        },
        {
          title: 'Dùng chiều ngược lại để thu gọn biểu thức dài',
          latex: tex`\sin a\cos b - \cos a\sin b = \sin(a - b); \quad \cos a\cos b + \sin a\sin b = \cos(a - b)`,
          note: tex`Khi thấy cụm $\cos(\dots)\cos(\dots) + \sin(\dots)\sin(\dots)$, nhớ ngay nó gom lại thành $\cos$ của **hiệu** hai góc!`
        }
      ],
      patternRecognition: [
        tex`Cần tính giá trị lượng giác của các góc $15^\circ (\frac{\pi}{12})$, $75^\circ (\frac{5\pi}{12})$, $105^\circ (\frac{7\pi}{12})$: tách thành $45^\circ \pm 30^\circ$ hoặc $60^\circ + 45^\circ$.`,
        tex`Trong giới hạn hoặc đạo hàm theo định nghĩa xuất hiện $\sin(x + h) - \sin x$ hoặc $\cos(x + \Delta x)$: bung bằng công thức cộng.`,
        tex`Xuất hiện tổng $\sin x + \sqrt{3}\cos x$ cần đưa về một hàm $\sin$ duy nhất để giải phương trình hoặc tính tích phân.`
      ],
      patternKeywords: [
        'cong thuc cong', 'sin(a+b)', 'cos(a+b)', 'tan(a+b)', 'sin thi sin cos cos sin', 'sin x + cos x', '15 do', '75 do'
      ],
      examTips: [
        tex`Luôn kiểm tra kỹ dấu ở giữa của $\cos(a + b)$: dấu trong ngoặc là **cộng** thì ở ngoài bắt buộc là **trừ** ($\cos a\cos b - \sin a\sin b$).`,
        tex`Với $\tan\left(x + \frac{\pi}{4}\right)$, vì $\tan\frac{\pi}{4} = 1$ nên ta có công thức siêu gọn: $\tan\left(x + \frac{\pi}{4}\right) = \frac{1 + \tan x}{1 - \tan x}$.`
      ],
      classicMistakes: [
        tex`Phân phối hàm lượng giác như nhân đa thức: viết $\cos(x + y) = \cos x + \cos y$ (lỗi chết người hay gặp ở bài đạo hàm riêng hàm nhiều biến!).`,
        tex`Quên đảo dấu dưới mẫu của $\tan(a + b)$: trên tử là $\tan a + \tan b$ thì dưới mẫu phải là $1 - \tan a\tan b$.`
      ],
      prerequisiteIds: ['pre-arith-frac-common', 'pre-arith-frac-muldiv', 'pre-rad-nth-rules', 'pre-trig-special-angles'],
      relatedFormulaIds: ['pre-trig-double-triple', 'pre-trig-sum-product'],
      workedExamples: [
        {
          id: 'ex-trig-add-1',
          difficulty: 'trung-binh',
          title: 'Tính chính xác cos 75 độ (tức cos 5pi/12) bằng công thức cộng',
          problemStatement: tex`Không dùng máy tính, hãy tính giá trị chính xác dưới dạng căn thức của $\cos 75^\circ$ (tương ứng $\cos\frac{5\pi}{12}$).`,
          problemLatex: tex`C = \cos 75^\circ = \cos\left(\frac{5\pi}{12}\right)`,
          goalSummary: 'Tách 75 độ = 45 độ + 30 độ, áp dụng công thức cos(a + b) = cos a cos b - sin a sin b và rút gọn căn thức.',
          finalAnswerLatex: tex`\cos 75^\circ = \frac{\sqrt{6} - \sqrt{2}}{4}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Tách góc 75 độ thành tổng hai góc đặc biệt 45 độ và 30 độ',
              actionTag: 'Tách góc đặc biệt',
              latex: tex`C = \cos(\hlT{75^\circ}) = \cos(\hlR{45^\circ + 30^\circ})`,
              transitionLabel: 'Đề bài xuất phát -> Tách 75 = 45 + 30',
              explanation: tex`Góc $75^\circ$ không có trong bảng cơ bản, nhưng ta dễ dàng nhận ra $75^\circ = 45^\circ + 30^\circ$ — cả hai đều là góc đặc biệt quen thuộc!`,
              narrationText: 'Bước một, tách góc 75 độ thành tổng của hai góc đặc biệt quen thuộc là 45 độ cộng 30 độ.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-special-angles',
                  role: 'prerequisite',
                  whyUsed: 'Chọn các góc thành phần thuộc bảng góc đặc biệt (30 độ, 45 độ, 60 độ).',
                  mappings: [
                    { symbolLatex: tex`45^\circ, 30^\circ`, expressionLatex: tex`\frac{\pi}{4}, \frac{\pi}{6}`, note: 'Tổng bằng 75 độ = 5pi/12' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Góc có chữ số tận cùng là $5^\circ$ ($15^\circ, 75^\circ, 105^\circ$).`,
                whyThisStep: tex`Chỉ góc $45^\circ$ mới có tận cùng bằng $5$, nên mọi góc tận cùng bằng $5$ đều tách qua $45^\circ \pm 30^\circ$ hoặc $60^\circ \pm 45^\circ$!`,
                pitfallToAvoid: tex`Đừng tách thành $50^\circ + 25^\circ$ vì cả hai góc đó đều không tra bảng được.`
              }
            },
            {
              stepIndex: 2,
              title: 'Khai triển theo công thức cộng cos(a + b) (chú ý đảo dấu thành trừ!)',
              actionTag: 'Áp dụng cos(a + b)',
              latex: tex`C = \hlA{\cos 45^\circ \cos 30^\circ} \hlM{-} \hlA{\sin 45^\circ \sin 30^\circ}`,
              transitionLabel: 'Cos thì cos cos sin sin dấu trừ',
              explanation: tex`Áp dụng $\cos(a + b) = \cos a\cos b - \sin a\sin b$ với $a = 45^\circ$ và $b = 30^\circ$. Đặc biệt lưu ý dấu $+$ trong ngoặc đổi thành dấu $-$ ở giữa!`,
              narrationText: 'Bước hai, áp dụng công thức cos tổng: cos thì cos cos sin sin dấu trừ. Ta được cos 45 độ nhân cos 30 độ, trừ đi sin 45 độ nhân sin 30 độ.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-addition',
                  role: 'primary',
                  whyUsed: 'Khai triển cos của một tổng hai góc.',
                  mappings: [
                    { symbolLatex: tex`a`, expressionLatex: tex`45^\circ`, note: 'Góc thứ nhất' },
                    { symbolLatex: tex`b`, expressionLatex: tex`30^\circ`, note: 'Góc thứ hai' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Biểu thức dạng $\cos(a + b)$.`,
                whyThisStep: tex`Bung hàm $\cos$ của tổng ra thành các giá trị $\sin, \cos$ rời rạc của từng góc đặc biệt.`,
                pitfallToAvoid: tex`Lỗi phổ biến nhất là viết dấu $+$ ở giữa thành $\cos 45^\circ\cos 30^\circ + \sin 45^\circ\sin 30^\circ$ (đó là $\cos 15^\circ$ chứ không phải $\cos 75^\circ$!).`
              }
            },
            {
              stepIndex: 3,
              title: 'Tra bảng thay giá trị cho cụm cos 45 độ . cos 30 độ',
              actionTag: 'Thay số cụm cos.cos',
              latex: tex`C = \hlR{\frac{\sqrt{2}}{2}} \cdot \hlR{\frac{\sqrt{3}}{2}} - \sin 45^\circ \sin 30^\circ`,
              transitionLabel: 'Thay cos 45 = căn(2)/2 và cos 30 = căn(3)/2',
              explanation: tex`Tra bảng góc đặc biệt: $\cos 45^\circ = \frac{\sqrt{2}}{2}$ và $\cos 30^\circ = \frac{\sqrt{3}}{2}$.`,
              narrationText: 'Bước ba, thay giá trị cho tích đầu tiên: cos 45 độ bằng căn 2 phần 2, nhân với cos 30 độ bằng căn 3 phần 2.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-special-angles',
                  role: 'prerequisite',
                  whyUsed: 'Tra giá trị cos tại 45 độ và 30 độ.',
                  mappings: [
                    { symbolLatex: tex`\cos 45^\circ`, expressionLatex: tex`\frac{\sqrt{2}}{2}`, note: 'Góc pi/4' },
                    { symbolLatex: tex`\cos 30^\circ`, expressionLatex: tex`\frac{\sqrt{3}}{2}`, note: 'Góc pi/6' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hai thừa số $\cos 45^\circ$ và $\cos 30^\circ$.`,
                whyThisStep: tex`Thay lần lượt từng cặp để kiểm soát chính xác không nhầm chéo với $\sin$.`,
                pitfallToAvoid: tex`Nhớ $\cos 30^\circ = \frac{\sqrt{3}}{2}$ chứ không phải $\frac{1}{2}$.`
              }
            },
            {
              stepIndex: 4,
              title: 'Tra bảng thay giá trị cho cụm sin 45 độ . sin 30 độ',
              actionTag: 'Thay số cụm sin.sin',
              latex: tex`C = \frac{\sqrt{2}}{2} \cdot \frac{\sqrt{3}}{2} - \hlR{\frac{\sqrt{2}}{2}} \cdot \hlR{\frac{1}{2}}`,
              transitionLabel: 'Thay sin 45 = căn(2)/2 và sin 30 = 1/2',
              explanation: tex`Tiếp tục tra bảng cho tích thứ hai: $\sin 45^\circ = \frac{\sqrt{2}}{2}$ và $\sin 30^\circ = \frac{1}{2}$.`,
              narrationText: 'Bước bốn, thay giá trị cho tích thứ hai: sin 45 độ bằng căn 2 phần 2, nhân với sin 30 độ bằng 1 phần 2.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-special-angles',
                  role: 'prerequisite',
                  whyUsed: 'Tra giá trị sin tại 45 độ và 30 độ.',
                  mappings: [
                    { symbolLatex: tex`\sin 45^\circ`, expressionLatex: tex`\frac{\sqrt{2}}{2}`, note: 'Góc pi/4' },
                    { symbolLatex: tex`\sin 30^\circ`, expressionLatex: tex`\frac{1}{2}`, note: 'Góc pi/6' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hai thừa số $\sin 45^\circ$ và $\sin 30^\circ$.`,
                whyThisStep: tex`Hoàn tất việc chuyển toàn bộ biểu thức lượng giác sang số học thuần túy.`,
                pitfallToAvoid: tex`Giữ nguyên dấu trừ giữa hai tích.`
              }
            },
            {
              stepIndex: 5,
              title: 'Thực hiện phép nhân phân số và nhân hai căn bậc hai',
              actionTag: 'Nhân phân số & căn thức',
              latex: tex`C = \frac{\hlT{\sqrt{2} \cdot \sqrt{3}}}{\hlT{2 \cdot 2}} - \frac{\hlT{\sqrt{2} \cdot 1}}{\hlT{2 \cdot 2}} = \hlR{\frac{\sqrt{6}}{4}} - \hlR{\frac{\sqrt{2}}{4}}`,
              transitionLabel: 'Nhân tử với tử (căn 2 . căn 3 = căn 6), mẫu với mẫu (2 . 2 = 4)',
              explanation: tex`Nhân hai phân số: tử nhân tử $\sqrt{2}\cdot\sqrt{3} = \sqrt{2 \cdot 3} = \sqrt{6}$, mẫu nhân mẫu $2 \cdot 2 = 4$. Ở tích sau: $\frac{\sqrt{2} \cdot 1}{2 \cdot 2} = \frac{\sqrt{2}}{4}$.`,
              narrationText: 'Bước năm, nhân tử với tử và mẫu với mẫu: căn 2 nhân căn 3 bằng căn 6 trên mẫu số 4; trừ đi căn 2 nhân 1 bằng căn 2 trên mẫu số 4.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'pre-rad-nth-rules',
                  role: 'prerequisite',
                  whyUsed: 'Tích hai căn bậc hai: căn(2) . căn(3) = căn(6).',
                  mappings: [
                    { symbolLatex: tex`\sqrt{a}\sqrt{b}`, expressionLatex: tex`\sqrt{2 \cdot 3} = \sqrt{6}`, note: 'a=2, b=3 > 0' }
                  ]
                },
                {
                  formulaId: 'pre-arith-frac-muldiv',
                  role: 'prerequisite',
                  whyUsed: 'Nhân hai phân số: tử nhân tử, mẫu nhân mẫu.',
                  mappings: [
                    { symbolLatex: tex`\frac{a}{b}\cdot\frac{c}{d}`, expressionLatex: tex`\frac{\sqrt{6}}{4}`, note: 'Mẫu 2.2 = 4' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hai tích phân số đều có mẫu $2 \cdot 2 = 4$.`,
                whyThisStep: tex`Nhân xong hai phân số tự động có sẵn mẫu số chung là $4$!`,
                pitfallToAvoid: tex`Đừng giữ nguyên mẫu là $2$ khi nhân hai phân số (nhiều bạn nhầm quy tắc nhân với quy tắc cộng phân số cùng mẫu!).`
              }
            },
            {
              stepIndex: 6,
              title: 'Gộp hai phân số cùng mẫu số 4 thành kết quả tối giản',
              actionTag: 'Trừ phân số cùng mẫu',
              latex: tex`C = \hlR{\frac{\sqrt{6} - \sqrt{2}}{4}}`,
              transitionLabel: 'Gộp tử số trên mẫu chung 4',
              explanation: tex`Hai phân số đã cùng mẫu số $4$, ta viết gộp tử số $\frac{\sqrt{6} - \sqrt{2}}{4}$. Vì $\sqrt{6}$ và $\sqrt{2}$ không đồng dạng nên không trừ gộp bên trong căn được nữa!`,
              narrationText: 'Bước sáu, hai phân số đã có chung mẫu số là 4, ta gộp tử số lại thành căn 6 trừ căn 2 tất cả chia 4. Đây là kết quả chính xác tối giản.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Trừ hai phân số cùng mẫu số 4.',
                  mappings: [
                    { symbolLatex: tex`\frac{A}{4} - \frac{B}{4}`, expressionLatex: tex`\frac{\sqrt{6} - \sqrt{2}}{4}`, note: 'Giữ nguyên mẫu 4' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hai căn khác nhau $\sqrt{6} - \sqrt{2}$ trên cùng mẫu $4$.`,
                whyThisStep: tex`Đưa về một phân thức gọn gàng; đồng thời thấy $\sqrt{6} > \sqrt{2}$ nên $\cos 75^\circ > 0$ hoàn toàn hợp lý với góc nhọn $75^\circ$!`,
                pitfallToAvoid: tex`Cấm tuyệt đối lấy $\sqrt{6} - \sqrt{2} = \sqrt{4} = 2$ (căn bậc hai KHÔNG tách cộng trừ được!).`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'q-trig-add-1',
          question: tex`Biểu thức $\sin 3x \cos x - \cos 3x \sin x$ rút gọn bằng:`,
          options: [tex`$\sin 4x$`, tex`$\sin 2x$`, tex`$\cos 2x$`, tex`$\cos 4x$`],
          correctIndex: 1,
          explanation: tex`Dạng "sin cos trừ cos sin" chính là $\sin(a - b)$ với $a = 3x, b = x \implies \sin(3x - x) = \sin 2x$.`
        },
        {
          id: 'q-trig-add-2',
          question: tex`Biểu thức $\sin x + \cos x$ có thể viết gọn về một hàm lượng giác duy nhất nào sau đây?`,
          options: [
            tex`$\sin\left(x + \frac{\pi}{4}\right)$`,
            tex`$\sqrt{2}\sin\left(x + \frac{\pi}{4}\right)$`,
            tex`$\sqrt{2}\sin\left(x - \frac{\pi}{4}\right)$`,
            tex`$2\sin\left(x + \frac{\pi}{4}\right)$`
          ],
          correctIndex: 1,
          explanation: tex`Khai triển $\sqrt{2}\sin\left(x + \frac{\pi}{4}\right) = \sqrt{2}\left(\sin x \cdot \frac{\sqrt{2}}{2} + \cos x \cdot \frac{\sqrt{2}}{2}\right) = \sin x + \cos x$.`
        }
      ]
    },

    // ==================== 5. CÔNG THỨC NHÂN ĐÔI & NHÂN BA ====================
    {
      id: 'pre-trig-double-triple',
      kind: 'prerequisite',
      courseId: 'prereq',
      chapterId: 'prereq-ch4-trigonometry',
      order: 5,
      gradeOrigin: 'Toán Lớp 11 — Công thức nhân đôi & nhân ba',
      title: 'Công thức Nhân đôi (sin 2x, cos 2x, tan 2x) & Công thức Nhân ba',
      shortTitle: 'Công thức nhân đôi & nhân ba',
      level: 'trung-binh',
      formulaLatex: tex`\sin 2x = 2\sin x\cos x, \quad \cos 2x = \cos^2 x - \sin^2 x = 2\cos^2 x - 1 = 1 - 2\sin^2 x, \quad \tan 2x = \frac{2\tan x}{1 - \tan^2 x}`,
      conditionsLatex: tex`\sin 3x = 3\sin x - 4\sin^3 x, \quad \cos 3x = 4\cos^3 x - 3\cos x`,
      plainLanguage: tex`Chỉ cần cho $b = a = x$ vào công thức cộng là sinh ra ngay bộ công thức nhân đôi — một trong những vũ khí xuất hiện dày đặc nhất trong Giải tích đại học! Đặc biệt $\cos 2x$ có tới **3 khuôn mặt** tùy mục đích: dùng $2\cos^2 x - 1$ khi muốn **giết số $+1$** trong $1 + \cos 2x = 2\cos^2 x$; và dùng $1 - 2\sin^2 x$ khi muốn **giết số $1$** trong $1 - \cos 2x = 2\sin^2 x$! Với nhân ba, đọc thần chú: **"Sin ba bằng ba sin trừ bốn xỉn ($3\sin - 4\sin^3$), Cos ba bằng bốn cổ trừ ba cô ($4\cos^3 - 3\cos$)"**!`,
      miniExampleLatex: tex`\sin x \cos x = \frac{1}{2}\sin 2x; \quad 1 - \cos 2x = 2\sin^2 x; \quad 1 + \cos 2x = 2\cos^2 x`,
      miniExampleNote: tex`Ba phép biến đổi một dòng này giúp giải quyết 80% bài giới hạn lượng giác và tích phân căn thức!`,
      variants: [
        {
          title: 'Dùng cho góc bất kỳ (Góc bên trái luôn gấp đôi góc bên phải!)',
          latex: tex`\sin x = 2\sin\frac{x}{2}\cos\frac{x}{2}, \quad \sin 4x = 2\sin 2x\cos 2x, \quad 1 - \cos x = 2\sin^2\frac{x}{2}, \quad 1 + \cos x = 2\cos^2\frac{x}{2}`,
          note: tex`Bản chất công thức nhân đôi là tỉ lệ góc $2 : 1$, nên áp dụng được cho $(x \text{ và } \frac{x}{2})$, $(4x \text{ và } 2x)$, $(6x \text{ và } 3x)$!`
        },
        {
          title: 'Thu gọn tích sin x . cos x (Dùng ngược công thức sin 2x)',
          latex: tex`\sin x \cos x = \frac{1}{2}\sin 2x \implies \sin^2 x \cos^2 x = \frac{1}{4}\sin^2 2x`,
          note: tex`Thấy tích $\sin x \cos x$ trong nguyên hàm $\int \sin x \cos x\,dx$, gộp ngay thành $\frac{1}{2}\sin 2x$ để lấy nguyên hàm trong 2 giây!`
        },
        {
          title: 'Công thức nhân ba ("3 sin trừ 4 xỉn, 4 cổ trừ 3 cô")',
          latex: tex`\sin 3x = 3\sin x - 4\sin^3 x, \quad \cos 3x = 4\cos^3 x - 3\cos x`,
          note: tex`"Xỉn" gợi âm $\sin^3 x$, "Cổ" gợi âm $\cos^3 x$ — không bao giờ nhầm thứ tự số $3$ và số $4$!`
        }
      ],
      patternRecognition: [
        tex`Trong cùng một biểu thức vừa có góc $2x$ vừa có góc $x$ (hoặc vừa có $x$ vừa có $\frac{x}{2}$): dùng công thức nhân đôi để đồng bộ tất cả về cùng một góc.`,
        tex`Xuất hiện cụm $1 + \cos 2x$ hoặc $1 - \cos 2x$ dưới dấu căn $\sqrt{1 + \cos 2x}$ hoặc dưới mẫu số: thay thành $2\cos^2 x$ hoặc $2\sin^2 x$ để khử số $1$!`,
        tex`Xuất hiện hiệu bình phương $\cos^2 x - \sin^2 x$: gom ngay thành $\cos 2x$ (đừng nhầm với $\cos^2 x + \sin^2 x = 1$!).`
      ],
      patternKeywords: [
        'cong thuc nhan doi', 'sin 2x', 'cos 2x', 'tan 2x', '1 - cos 2x', '1 + cos 2x', 'sin 3x', 'cos 3x'
      ],
      examTips: [
        tex`Khi khai căn $\sqrt{1 + \cos 2x} = \sqrt{2\cos^2 x} = \sqrt{2}|\cos x|$, nhớ tuyệt đối dấu **giá trị tuyệt đối** $|\cos x|$ khi tính tích phân diện tích đường cong hoặc độ dài cung!`,
        tex`Trong bài giới hạn $\lim_{x \to 0} \frac{1 - \cos x}{x^2}$, thay $1 - \cos x = 2\sin^2\frac{x}{2}$ chính là nguồn gốc sinh ra vô cùng bé tương đương $1 - \cos x \sim \frac{x^2}{2}$!`
      ],
      classicMistakes: [
        tex`Quên hệ số $2$: viết $\sin 2x = \sin x \cos x$ (thiếu số $2$!) hoặc viết $\sin x \cos x = \sin 2x$ (thiếu $\frac{1}{2}$!).`,
        tex`Nhầm thứ tự trong $\cos 2x$: viết $\sin^2 x - \cos^2 x = \cos 2x$ (SAI dấu! Phải là **$\cos^2 x$ đứng trước**: $\cos^2 x - \sin^2 x = \cos 2x$).`
      ],
      prerequisiteIds: ['pre-alg-distribute-factor', 'pre-arith-frac-common', 'pre-trig-fundamental', 'pre-trig-addition'],
      relatedFormulaIds: ['pre-trig-power-reduction', 'pre-trig-half-angle-t', 'pre-lim-infinitesimals-basic'],
      workedExamples: [
        {
          id: 'ex-trig-double-1',
          difficulty: 'trung-binh',
          title: 'Rút gọn phân thức lượng giác kinh điển sin(2x) / (1 + cos(2x))',
          problemStatement: tex`Với điều kiện biểu thức xác định ($\cos x \neq 0$), hãy rút gọn tối giản phân thức $M = \frac{\sin 2x}{1 + \cos 2x}$.`,
          problemLatex: tex`M = \frac{\sin 2x}{1 + \cos 2x} \quad (\cos x \neq 0)`,
          goalSummary: 'Bung sin 2x và chọn đúng dạng cos 2x = 2cos^2 x - 1 để triệt tiêu số 1 dưới mẫu, sau đó giản ước nhân tử chung.',
          finalAnswerLatex: tex`M = \tan x`,
          steps: [
            {
              stepIndex: 1,
              title: 'Khai triển tử số sin 2x theo góc x',
              actionTag: 'Bung sin 2x',
              latex: tex`M = \frac{\hlT{\sin 2x}}{1 + \cos 2x} = \frac{\hlR{2\sin x\cos x}}{1 + \cos 2x}`,
              transitionLabel: 'Đề bài xuất phát -> Thay sin 2x = 2 sin x cos x',
              explanation: tex`Áp dụng công thức nhân đôi cho tử số: $\sin 2x = 2\sin x\cos x$.`,
              narrationText: 'Bước một, áp dụng công thức nhân đôi cho tử số, ta thay sin 2x bằng 2 lần sin x nhân cos x.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-double-triple',
                  role: 'primary',
                  whyUsed: 'Hạ góc từ 2x về góc đơn x trên tử số.',
                  mappings: [
                    { symbolLatex: tex`\sin 2x`, expressionLatex: tex`2\sin x\cos x`, note: 'Công thức nhân đôi của sin' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Góc $2x$ nằm trong phân thức cần rút gọn.`,
                whyThisStep: tex`Tử số $\sin 2x$ chỉ có 1 dạng khai triển duy nhất nên ta bung tử số trước để định hướng cho mẫu số.`,
                pitfallToAvoid: tex`Nhớ viết đủ hệ số $2$ trước $\sin x\cos x$.`
              }
            },
            {
              stepIndex: 2,
              title: 'Chọn đúng dạng cos 2x = 2cos^2(x) - 1 để khử số +1 dưới mẫu',
              actionTag: 'Chọn dạng cos 2x khử 1',
              latex: tex`M = \frac{2\sin x\cos x}{1 + \hlT{\cos 2x}} = \frac{2\sin x\cos x}{1 + (\hlR{2\cos^2 x - 1})}`,
              transitionLabel: 'Thay cos 2x = 2cos^2(x) - 1',
              explanation: tex`Trong 3 dạng của $\cos 2x$, vì dưới mẫu đang có số $+1$ đứng chờ, ta thông minh chọn dạng $\cos 2x = 2\cos^2 x - 1$ để xuất hiện $-1$ triệt tiêu với $+1$!`,
              narrationText: 'Bước hai, dưới mẫu đang có số dương 1 nên ta chọn dạng cos 2x bằng 2 cos bình x trừ 1 để sinh ra số trừ 1 triệt tiêu với dương 1.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-double-triple',
                  role: 'primary',
                  whyUsed: 'Chọn biến thể cos 2x theo cos^2 x để khử hằng số +1.',
                  mappings: [
                    { symbolLatex: tex`\cos 2x`, expressionLatex: tex`2\cos^2 x - 1`, note: 'Sinh ra -1 khử +1' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cụm $1 + \cos 2x$ (nếu là $1 - \cos 2x$ thì ta sẽ chọn dạng $1 - 2\sin^2 x$).`,
                whyThisStep: tex`Muốn rút gọn được phân thức thì mẫu số phải biến từ một **tổng** thành một **tích** đơn thức — do đó bắt buộc phải tiêu diệt số $1$!`,
                pitfallToAvoid: tex`Nếu chọn nhầm dạng $1 - 2\sin^2 x$ thì mẫu thành $2 - 2\sin^2 x$, vẫn rút gọn được qua $2(1-\sin^2 x)$ nhưng mất thêm 2 bước vòng vèo.`
              }
            },
            {
              stepIndex: 3,
              title: 'Phá ngoặc và triệt tiêu 1 - 1 dưới mẫu số',
              actionTag: 'Triệt tiêu hằng số',
              latex: tex`M = \frac{2\sin x\cos x}{\hlC{1} + 2\cos^2 x \hlC{- 1}} = \frac{2\sin x\cos x}{\hlR{2\cos^2 x}}`,
              transitionLabel: 'Phá ngoặc và khử 1 - 1 = 0',
              explanation: tex`Trước ngoặc là dấu cộng nên giữ nguyên dấu khi bỏ ngoặc; hai số $1$ và $-1$ triệt tiêu nhau bằng $0$, mẫu số chỉ còn gọn $2\cos^2 x$.`,
              narrationText: 'Bước ba, bỏ ngoặc và triệt tiêu 1 trừ 1 bằng 0, mẫu số bây giờ thu gọn chỉ còn lại một đơn thức là 2 cos bình x.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Phá ngoặc trước dấu cộng và triệt tiêu 1 - 1 = 0.',
                  mappings: [
                    { symbolLatex: tex`1 + (-1)`, expressionLatex: tex`0`, note: 'Triệt tiêu hằng số' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mẫu số đã sạch dấu cộng trừ, trở thành dạng tích $2\cos^2 x$.`,
                whyThisStep: tex`Chỉ khi cả tử và mẫu đều ở dạng **tích** thì ta mới được phép gạch chéo giản ước!`,
                pitfallToAvoid: tex`Ở các bước trước khi mẫu còn là $1 + \cos 2x$ (dạng tổng), tuyệt đối cấm gạch chéo rút gọn bất cứ thứ gì!`
              }
            },
            {
              stepIndex: 4,
              title: 'Tách cos^2(x) thành cos(x) . cos(x) để nhìn rõ nhân tử chung',
              actionTag: 'Tách lũy thừa thành tích',
              latex: tex`M = \frac{2\sin x\cos x}{2 \cdot \hlT{\cos^2 x}} = \frac{2\sin x\cos x}{2 \cdot \hlR{\cos x \cdot \cos x}}`,
              transitionLabel: 'Viết cos^2(x) = cos(x) . cos(x)',
              explanation: tex`Viết tường minh $\cos^2 x = \cos x \cdot \cos x$ để thấy rõ cả tử và mẫu đều chứa thừa số chung là $2$ và $\cos x$.`,
              narrationText: 'Bước bốn, viết cos bình x dưới mẫu thành cos x nhân cos x để nhìn thật rõ các thừa số chung giữa tử số và mẫu số.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: 'Định nghĩa bình phương a^2 = a . a.',
                  mappings: [
                    { symbolLatex: tex`a^2`, expressionLatex: tex`\cos x \cdot \cos x`, note: 'a = cos x' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Trên tử có $\cos x$ bậc $1$, dưới mẫu có $\cos^2 x$ bậc $2$.`,
                whyThisStep: tex`Tách bậc $2$ thành hai thừa số bậc $1$ giúp người mới học không bị nhầm xem $\cos x$ còn lại nằm ở tử hay ở mẫu.`,
                pitfallToAvoid: tex`Không gạch nhầm cả hai chữ $\cos x$ dưới mẫu khi trên tử chỉ có một chữ $\cos x$!`
              }
            },
            {
              stepIndex: 5,
              title: 'Giản ước thừa số chung 2 và cos x ở cả tử và mẫu',
              actionTag: 'Giản ước phân thức',
              latex: tex`M = \frac{\hlC{2} \cdot \sin x \cdot \hlC{\cos x}}{\hlC{2} \cdot \hlC{\cos x} \cdot \cos x} = \hlR{\frac{\sin x}{\cos x}}`,
              transitionLabel: 'Chia cả tử và mẫu cho 2 cos x (do cos x != 0)',
              explanation: tex`Vì đề bài cho $\cos x \neq 0$, ta chia cả tử và mẫu cho $2\cos x$. Tử số còn $\sin x$, mẫu số còn lại một thừa số $\cos x$.`,
              narrationText: 'Bước năm, vì cos x khác 0 nên ta giản ước số 2 và một thừa số cos x ở cả tử và mẫu, phân thức chỉ còn lại sin x trên cos x.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Rút gọn nhân tử chung khác 0 ở tử và mẫu phân thức.',
                  mappings: [
                    { symbolLatex: tex`k`, expressionLatex: tex`2\cos x \neq 0`, note: 'Nhân tử chung bị giản ước' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Thừa số $2$ và $\cos x$ xuất hiện y hệt nhau ở tử và mẫu.`,
                whyThisStep: tex`Hạ bậc phân thức lượng giác về tỉ số cơ bản nhất.`,
                pitfallToAvoid: tex`Luôn kiểm tra điều kiện mẫu khác $0$ ($\cos x \neq 0$) khi chia cả tử và mẫu cho biểu thức chứa ẩn.`
              }
            },
            {
              stepIndex: 6,
              title: 'Đổi tỉ số sin x / cos x thành tan x',
              actionTag: 'Kết luận kết quả',
              latex: tex`M = \hlT{\frac{\sin x}{\cos x}} = \hlR{\tan x}`,
              transitionLabel: 'Áp dụng định nghĩa tan x = sin x / cos x',
              explanation: tex`Theo định nghĩa hàm tang, $\frac{\sin x}{\cos x} = \tan x$. Vậy biểu thức cồng kềnh ban đầu rút gọn chỉ còn đúng $\tan x$!`,
              narrationText: 'Bước sáu, theo định nghĩa cơ bản, tỉ số sin x chia cos x chính là tan x. Ta thu được đáp án cuối cùng cực gọn là M bằng tan x.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-fundamental',
                  role: 'prerequisite',
                  whyUsed: 'Định nghĩa tan x = sin x / cos x.',
                  mappings: [
                    { symbolLatex: tex`\frac{\sin x}{\cos x}`, expressionLatex: tex`\tan x`, note: 'Với cos x != 0' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Thương $\frac{\sin x}{\cos x}$ có cùng góc $x$.`,
                whyThisStep: tex`Đưa đáp án về hàm đơn gọn nhất.`,
                pitfallToAvoid: tex`Không nhầm $\frac{\sin x}{\cos x}$ thành $\cot x$ ($\cot x$ là $\frac{\cos x}{\sin x}$).`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'q-trig-double-1',
          question: tex`Biểu thức $1 - \cos 2x$ luôn bằng biểu thức nào sau đây?`,
          options: [tex`$2\cos^2 x$`, tex`$2\sin^2 x$`, tex`$\sin^2 x$`, tex`$-2\sin^2 x$`],
          correctIndex: 1,
          explanation: tex`Từ $\cos 2x = 1 - 2\sin^2 x$, chuyển vế ta có ngay $1 - \cos 2x = 2\sin^2 x$.`
        },
        {
          id: 'q-trig-double-2',
          question: tex`Công thức nhân ba của $\cos 3x$ là:`,
          options: [
            tex`$3\cos x - 4\cos^3 x$`,
            tex`$4\cos^3 x - 3\cos x$`,
            tex`$4\cos^3 x + 3\cos x$`,
            tex`$3\cos^3 x - 4\cos x$`
          ],
          correctIndex: 1,
          explanation: tex`Nhớ câu thần chú "Cos 3 bằng 4 cổ trừ 3 cô": $\cos 3x = 4\cos^3 x - 3\cos x$.`
        }
      ]
    },

    // ==================== 6. CÔNG THỨC HẠ BẬC ====================
    {
      id: 'pre-trig-power-reduction',
      kind: 'prerequisite',
      courseId: 'prereq',
      chapterId: 'prereq-ch4-trigonometry',
      order: 6,
      gradeOrigin: 'Toán Lớp 11 — Công thức hạ bậc lượng giác',
      title: 'Công thức Hạ bậc Lượng giác (Đổi mũ chẵn về góc nhân đôi bậc nhất)',
      shortTitle: 'Công thức hạ bậc',
      level: 'trung-binh',
      formulaLatex: tex`\sin^2 x = \frac{1 - \cos 2x}{2}, \quad \cos^2 x = \frac{1 + \cos 2x}{2}, \quad \tan^2 x = \frac{1 - \cos 2x}{1 + \cos 2x}`,
      conditionsLatex: tex`\text{Với } \tan^2 x: \; \cos x \neq 0 \; (\text{tức } \cos 2x \neq -1)`,
      plainLanguage: tex`**Tại sao phải hạ bậc?** Trong Giải tích, ta KHÔNG thể lấy nguyên hàm trực tiếp của $\int \sin^2 x\,dx$ hay $\int \cos^2 x\,dx$ vì nó mang số mũ $2$! Công thức hạ bậc (rút thẳng từ $\cos 2x$) giúp **đổi chác**: số mũ giảm từ bậc $2$ xuống bậc $1$, đổi lại góc bên trong tăng gấp đôi từ $x$ lên $2x$! Mẹo nhớ dấu không bao giờ sai: **$\cos^2 x$ là anh em ruột với $\cos 2x$ nên mang dấu CỘNG ($\frac{1 + \cos 2x}{2}$), còn $\sin^2 x$ khác họ nên mang dấu TRỪ ($\frac{1 - \cos 2x}{2}$)!**`,
      miniExampleLatex: tex`\cos^2(3x) = \frac{1 + \cos(6x)}{2}; \quad \sin^2\left(\frac{x}{2}\right) = \frac{1 - \cos x}{2}`,
      miniExampleNote: tex`Khi hạ bậc, góc bên trong $\cos$ luôn nhân đôi: $3x \to 6x$, còn $\frac{x}{2} \to x$!`,
      variants: [
        {
          title: 'Hạ bậc cho góc bất kỳ alpha -> 2.alpha',
          latex: tex`\sin^2(kx) = \frac{1 - \cos(2kx)}{2}, \quad \cos^2(kx) = \frac{1 + \cos(2kx)}{2}`,
          note: tex`Dùng hai lần liên tiếp khi gặp bậc 4 như $\int \cos^4 x\,dx$: lần 1 từ góc $x \to 2x$, lần 2 từ góc $2x \to 4x$!`
        },
        {
          title: 'Hạ bậc tích sin^2(x) . cos^2(x)',
          latex: tex`\sin^2 x \cos^2 x = \frac{\sin^2 2x}{4} = \frac{1 - \cos 4x}{8}`,
          note: tex`Nhanh gấp 3 lần so với nhân trực tiếp $\frac{1-\cos 2x}{2} \cdot \frac{1+\cos 2x}{2}$!`
        },
        {
          title: 'Công thức hạ bậc ba (rút từ công thức nhân ba)',
          latex: tex`\sin^3 x = \frac{3\sin x - \sin 3x}{4}, \quad \cos^3 x = \frac{3\cos x + \cos 3x}{4}`,
          note: tex`Dùng để khai triển chuỗi Fourier hoặc tính đạo hàm cấp cao $(y)^{(n)}$ của $\sin^3 x, \cos^3 x$.`
        }
      ],
      patternRecognition: [
        tex`Tính nguyên hàm / tích phân chứa lũy thừa chẵn của $\sin$ và $\cos$: $\int \sin^2 x\,dx$, $\int \cos^2 x\,dx$, $\int \sin^4 x\,dx$, hoặc tích phân tọa độ cực $\int_0^{2\pi} r^2 \cos^2\varphi\,d\varphi$.`,
        tex`Tìm đạo hàm cấp $n$ của $y = \sin^2 x$ hoặc $y = \cos^3 x$: bắt buộc hạ bậc về bậc nhất trước khi lấy đạo hàm!`,
        tex`Tìm GTLN, GTNN hoặc chu kỳ của hàm số chứa $\sin^2 x, \cos^2 x, \sin^4 x + \cos^4 x$.`
      ],
      patternKeywords: [
        'cong thuc ha bac', 'sin^2 x', 'cos^2 x', '(1 - cos 2x)/2', '(1 + cos 2x)/2', 'nguyen ham sin^2', 'sin^4 + cos^4'
      ],
      examTips: [
        tex`Trong tích phân bội chuyển sang tọa độ cực/trụ/cầu (Toán cao cấp 2), bạn sẽ gặp $\int_0^{2\pi} \cos^2\varphi\,d\varphi$ và $\int_0^{2\pi} \sin^2\varphi\,d\varphi$ liên tục: hạ bậc ra $\frac{1 \pm \cos 2\varphi}{2}$ thì tích phân trên 1 chu kỳ bằng $\pi$!`,
        tex`Với $\sin^4 x + \cos^4 x$ và $\sin^6 x + \cos^6 x$, đừng khai triển mũ 4 ngay mà hãy dùng hằng đẳng thức $(\sin^2 x + \cos^2 x)^2 - 2\sin^2 x\cos^2 x$ trước rồi mới hạ bậc!`
      ],
      classicMistakes: [
        tex`Quên nhân đôi góc khi hạ bậc: viết $\cos^2(3x) = \frac{1 + \cos(3x)}{2}$ (SAI! Góc $3x$ nhân đôi phải thành $\cos(6x)$!).`,
        tex`Nhầm dấu giữa hai công thức: viết $\sin^2 x = \frac{1 + \cos 2x}{2}$ (kiểm tra nhanh tại $x = 0$: $\sin^2 0 = 0$, trong khi $\frac{1 + \cos 0}{2} = 1 \neq 0$, phát hiện sai ngay!).`
      ],
      prerequisiteIds: ['pre-arith-frac-common', 'pre-arith-frac-muldiv', 'pre-id-square-sum', 'pre-trig-fundamental', 'pre-trig-double-triple'],
      relatedFormulaIds: ['pre-int-basic-table', 'pre-deriv-trig-inv-hyp'],
      workedExamples: [
        {
          id: 'ex-trig-power-1',
          difficulty: 'trung-binh',
          title: 'Hạ bậc hoàn toàn biểu thức sin^4(x) + cos^4(x) về bậc nhất',
          problemStatement: tex`Hãy hạ bậc biểu thức $F = \sin^4 x + \cos^4 x$ về dạng bậc nhất theo $\cos 4x$ (bước biến đổi bắt buộc trước khi tính nguyên hàm $\int (\sin^4 x + \cos^4 x)\,dx$).`,
          problemLatex: tex`F = \sin^4 x + \cos^4 x`,
          goalSummary: 'Đưa về bình phương của tổng sin^2 x + cos^2 x = 1, gộp tích sin x cos x thành (1/2)sin 2x rồi áp dụng công thức hạ bậc cho sin^2(2x).',
          finalAnswerLatex: tex`F = \frac{3}{4} + \frac{1}{4}\cos 4x`,
          steps: [
            {
              stepIndex: 1,
              title: 'Viết mũ 4 thành bình phương của mũ 2',
              actionTag: 'Đưa về tổng hai bình phương',
              latex: tex`F = \hlT{\sin^4 x + \cos^4 x} = \hlR{(\sin^2 x)^2 + (\cos^2 x)^2}`,
              transitionLabel: 'Đề bài xuất phát -> Viết a^4 = (a^2)^2',
              explanation: tex`Ta nhìn $\sin^4 x = (\sin^2 x)^2$ và $\cos^4 x = (\cos^2 x)^2$ để xuất hiện tổng hai bình phương $A^2 + B^2$, tận dụng tổng đẹp $A + B = \sin^2 x + \cos^2 x = 1$.`,
              narrationText: 'Bước một, ta viết sin mũ 4 x cộng cos mũ 4 x thành sin bình x tất cả bình phương cộng cos bình x tất cả bình phương.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: 'Lũy thừa của lũy thừa: (a^2)^2 = a^4.',
                  mappings: [
                    { symbolLatex: tex`A`, expressionLatex: tex`\sin^2 x`, note: 'A^2 = sin^4 x' },
                    { symbolLatex: tex`B`, expressionLatex: tex`\cos^2 x`, note: 'B^2 = cos^4 x' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tổng mũ chẵn đối xứng $\sin^4 x + \cos^4 x$.`,
                whyThisStep: tex`Nếu hạ bậc riêng lẻ từng cái $(\frac{1-\cos 2x}{2})^2 + (\frac{1+\cos 2x}{2})^2$ sẽ phải khai triển hai hằng đẳng thức dài hơn; gom qua $\sin^2 x + \cos^2 x = 1$ gọn hơn rất nhiều!`,
                pitfallToAvoid: tex`Đừng nhầm $\sin^4 x + \cos^4 x = 1$ (chỉ có $\sin^2 x + \cos^2 x = 1$ thôi!).`
              }
            },
            {
              stepIndex: 2,
              title: 'Áp dụng hằng đẳng thức A^2 + B^2 = (A + B)^2 - 2AB',
              actionTag: 'Thêm bớt bình phương tổng',
              latex: tex`F = \hlR{(\sin^2 x + \cos^2 x)^2} \hlM{- 2\sin^2 x\cos^2 x}`,
              transitionLabel: 'Áp dụng A^2 + B^2 = (A + B)^2 - 2AB',
              explanation: tex`Từ $(A + B)^2 = A^2 + 2AB + B^2$, rút ra $A^2 + B^2 = (A + B)^2 - 2AB$ với $A = \sin^2 x, B = \cos^2 x$.`,
              narrationText: 'Bước hai, áp dụng biến thể hằng đẳng thức bình phương một tổng: A bình cộng B bình bằng mở ngoặc A cộng B đóng ngoặc bình phương trừ 2 AB.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'pre-id-square-sum',
                  role: 'prerequisite',
                  whyUsed: 'Biến đổi A^2 + B^2 = (A + B)^2 - 2AB.',
                  mappings: [
                    { symbolLatex: tex`A + B`, expressionLatex: tex`\sin^2 x + \cos^2 x`, note: 'Tổng bằng 1' },
                    { symbolLatex: tex`2AB`, expressionLatex: tex`2\sin^2 x\cos^2 x`, note: 'Phần bù trừ ra' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$A^2 + B^2$ mà tổng $A + B$ lại là hằng số bằng $1$.`,
                whyThisStep: tex`Biến tổng hai lũy thừa bậc 4 thành số $1$ trừ đi một tích duy nhất.`,
                pitfallToAvoid: tex`Nhớ phải trừ đi $2\sin^2 x\cos^2 x$, đừng quên hệ số $2$!`
              }
            },
            {
              stepIndex: 3,
              title: 'Thay sin^2(x) + cos^2(x) = 1 và gom tích (sin x cos x)^2',
              actionTag: 'Thay hệ thức cơ bản',
              latex: tex`F = (\hlA{1})^2 - 2\hlT{(\sin x\cos x)^2} = 1 - 2\left(\hlR{\frac{\sin 2x}{2}}\right)^2`,
              transitionLabel: 'Thay sin^2 + cos^2 = 1 và sin x cos x = (sin 2x)/2',
              explanation: tex`Thay $\sin^2 x + \cos^2 x = 1$ ($1^2 = 1$). Đồng thời viết $\sin^2 x\cos^2 x = (\sin x\cos x)^2$ và áp dụng công thức nhân đôi ngược $\sin x\cos x = \frac{\sin 2x}{2}$.`,
              narrationText: 'Bước ba, thay sin bình cộng cos bình bằng 1, đồng thời thay tích sin x nhân cos x bên trong bình phương bằng sin 2x chia 2.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-fundamental',
                  role: 'prerequisite',
                  whyUsed: 'Thay sin^2 x + cos^2 x = 1.',
                  mappings: [
                    { symbolLatex: tex`\sin^2 x + \cos^2 x`, expressionLatex: tex`1`, note: '1^2 = 1' }
                  ]
                },
                {
                  formulaId: 'pre-trig-double-triple',
                  role: 'prerequisite',
                  whyUsed: 'Gộp tích sin x cos x = (1/2) sin 2x.',
                  mappings: [
                    { symbolLatex: tex`\sin x\cos x`, expressionLatex: tex`\frac{\sin 2x}{2}`, note: 'Từ sin 2x = 2 sin x cos x' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tích $\sin^2 x \cos^2 x$ có chung số mũ $2$.`,
                whyThisStep: tex`Gộp thành $\sin 2x$ giúp chỉ cần hạ bậc đúng 1 lần duy nhất thay vì nhân hai phân thức!`,
                pitfallToAvoid: tex`Đừng quên chia $2$ dưới mẫu trong $\frac{\sin 2x}{2}$ và nhớ mẫu số $2$ này nằm **bên trong** dấu bình phương!`
              }
            },
            {
              stepIndex: 4,
              title: 'Bình phương phân thức (sin 2x / 2)^2 và rút gọn hệ số',
              actionTag: 'Bình phương & rút gọn',
              latex: tex`F = 1 - \hlC{2} \cdot \frac{\sin^2 2x}{\hlT{4}} = 1 - \hlR{\frac{1}{2}\sin^2 2x}`,
              transitionLabel: 'Tính 2^2 = 4 dưới mẫu rồi rút gọn 2/4 = 1/2',
              explanation: tex`Bình phương cả tử và mẫu: $\left(\frac{\sin 2x}{2}\right)^2 = \frac{\sin^2 2x}{4}$. Sau đó rút gọn $2 \cdot \frac{1}{4} = \frac{1}{2}$.`,
              narrationText: 'Bước bốn, bình phương phân thức được sin bình 2x phần 4, nhân với hệ số 2 bên ngoài rút gọn còn 1 trừ 1 phần 2 nhân sin bình 2x.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: 'Lũy thừa của một thương: (a/b)^2 = a^2 / b^2.',
                  mappings: [
                    { symbolLatex: tex`\left(\frac{\sin 2x}{2}\right)^2`, expressionLatex: tex`\frac{\sin^2 2x}{4}`, note: 'Mẫu 2^2 = 4' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hệ số $2$ ở tử và $4$ ở mẫu.`,
                whyThisStep: tex`Làm gọn hệ số phân số trước khi áp dụng công thức hạ bậc chính.`,
                pitfallToAvoid: tex`Khi bình phương $\sin 2x$, chỉ bình phương hàm $\sin$ thành $\sin^2 2x$, **không** bình phương góc $2x$ thành $4x^2$!`
              }
            },
            {
              stepIndex: 5,
              title: 'Áp dụng công thức hạ bậc cho sin^2(2x) (nhân đôi góc 2x -> 4x!)',
              actionTag: 'Hạ bậc sin^2(2x)',
              latex: tex`F = 1 - \frac{1}{2} \cdot \hlT{\sin^2 2x} = 1 - \frac{1}{2} \cdot \hlR{\frac{1 - \cos 4x}{2}}`,
              transitionLabel: 'Áp dụng sin^2(u) = (1 - cos 2u)/2 với u = 2x',
              explanation: tex`Áp dụng công thức hạ bậc $\sin^2 u = \frac{1 - \cos(2u)}{2}$ với góc $u = 2x$. Khi nhân đôi góc, $2u = 2 \cdot (2x) = 4x$!`,
              narrationText: 'Bước năm, áp dụng công thức hạ bậc cho sin bình của góc 2x: góc 2x nhân đôi lên thành 4x, ta thay sin bình 2x bằng 1 trừ cos 4x tất cả chia 2.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-power-reduction',
                  role: 'primary',
                  whyUsed: 'Hạ bậc mũ 2 của sin^2(2x) xuống bậc 1 theo cos(4x).',
                  mappings: [
                    { symbolLatex: tex`x`, expressionLatex: tex`2x`, note: 'Góc ban đầu trước khi hạ bậc' },
                    { symbolLatex: tex`2x`, expressionLatex: tex`4x`, note: 'Góc sau khi nhân đôi' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Còn duy nhất $\sin^2 2x$ vẫn đang mang bậc $2$.`,
                whyThisStep: tex`Đưa toàn bộ biểu thức về bậc nhất của hàm lượng giác (sẵn sàng lấy nguyên hàm được ngay!).`,
                pitfallToAvoid: tex`Hai bẫy lớn nhất: (1) Quên nhân đôi $2x \to 4x$ mà giữ nguyên $\cos 2x$; (2) Viết nhầm dấu $+$ thành $\frac{1 + \cos 4x}{2}$.`
              }
            },
            {
              stepIndex: 6,
              title: 'Nhân phân phối hệ số -1/2 và đổi dấu khi phá ngoặc',
              actionTag: 'Nhân phân phối & đổi dấu',
              latex: tex`F = 1 - \hlT{\frac{1 - \cos 4x}{4}} = 1 \hlM{- \frac{1}{4}} \hlM{+ \frac{1}{4}\cos 4x}`,
              transitionLabel: 'Nhân mẫu 2.2 = 4 và phá phân thức trước dấu trừ',
              explanation: tex`Nhân $\frac{1}{2} \cdot \frac{1 - \cos 4x}{2} = \frac{1 - \cos 4x}{4}$. Vì phía trước phân thức là **dấu trừ**, khi tách ra ta phải đổi dấu $-\cos 4x$ thành $+\frac{1}{4}\cos 4x$!`,
              narrationText: 'Bước sáu, nhân hai mẫu số 2 nhân 2 bằng 4, rồi tách phân thức phía sau dấu trừ: nhớ đổi dấu trừ nhân trừ thành cộng 1 phần 4 cos 4x.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Phá ngoặc / tách phân thức đứng sau dấu trừ phải đổi dấu mọi hạng tử.',
                  mappings: [
                    { symbolLatex: tex`-(a - b)`, expressionLatex: tex`-\frac{1}{4} + \frac{1}{4}\cos 4x`, note: 'Âm nhân âm ra dương' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dấu trừ đứng ngay trước vạch phân số $-\frac{1 - \cos 4x}{4}$.`,
                whyThisStep: tex`Vạch phân số đóng vai trò như một cặp ngoặc ngầm $-\frac{1}{4}(1 - \cos 4x)$, nên tách ra bắt buộc đổi dấu!`,
                pitfallToAvoid: tex`Viết $1 - \frac{1}{4} - \frac{1}{4}\cos 4x$ là lỗi sai dấu kinh điển nhất trong phòng thi!`
              }
            },
            {
              stepIndex: 7,
              title: 'Thu gọn hai hằng số 1 - 1/4 để hoàn tất hạ bậc',
              actionTag: 'Thu gọn hằng số',
              latex: tex`F = \hlT{\frac{4 - 1}{4}} + \frac{1}{4}\cos 4x = \hlR{\frac{3}{4} + \frac{1}{4}\cos 4x}`,
              transitionLabel: 'Quy đồng 1 - 1/4 = 3/4',
              explanation: tex`Quy đồng $1 - \frac{1}{4} = \frac{4 - 1}{4} = \frac{3}{4}$. Kết quả hoàn chỉnh: $\sin^4 x + \cos^4 x = \frac{3}{4} + \frac{1}{4}\cos 4x$. (Thử lại tại $x = 0$: VT $= 0 + 1 = 1$, VP $= \frac{3}{4} + \frac{1}{4}\cdot 1 = 1$, chuẩn 100%!).`,
              narrationText: 'Bước bảy, lấy 1 trừ 1 phần 4 được 3 phần 4. Vậy biểu thức sau khi hạ bậc hoàn toàn là 3 phần 4 cộng 1 phần 4 cos 4x.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Quy đồng 1 - 1/4 = 3/4.',
                  mappings: [
                    { symbolLatex: tex`1 - \frac{1}{4}`, expressionLatex: tex`\frac{3}{4}`, note: 'Mẫu chung 4' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hằng số tự do $1 - \frac{1}{4}$.`,
                whyThisStep: tex`Gộp gọn hằng số; và luôn tập thói quen thay thử $x = 0$ để kiểm tra dấu trong 2 giây!`,
                pitfallToAvoid: tex`Nếu ở bước 6 bạn quên đổi dấu thì tại $x = 0$ vế phải sẽ ra $\frac{3}{4} - \frac{1}{4} = \frac{1}{2} \neq 1$, mẹo thay $x=0$ sẽ cứu bạn ngay lập tức!`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'q-trig-power-1',
          question: tex`Áp dụng công thức hạ bậc cho $\cos^2(5x)$, ta thu được biểu thức nào sau đây?`,
          options: [
            tex`$\frac{1 + \cos(5x)}{2}$`,
            tex`$\frac{1 - \cos(10x)}{2}$`,
            tex`$\frac{1 + \cos(10x)}{2}$`,
            tex`$1 + \cos(10x)$`
          ],
          correctIndex: 2,
          explanation: tex`Hạ bậc $\cos^2 u = \frac{1 + \cos(2u)}{2}$ mang dấu cộng và nhân đôi góc $u = 5x \to 2u = 10x$.`
        },
        {
          id: 'q-trig-power-2',
          question: tex`Khi hạ bậc biểu thức $\sin^2\left(\frac{x}{2}\right)$, kết quả đúng là:`,
          options: [
            tex`$\frac{1 - \cos x}{2}$`,
            tex`$\frac{1 + \cos x}{2}$`,
            tex`$\frac{1 - \cos(x/4)}{2}$`,
            tex`$1 - \cos x$`
          ],
          correctIndex: 0,
          explanation: tex`Nhân đôi góc $\frac{x}{2} \cdot 2 = x$, và hạ bậc của $\sin^2$ mang dấu trừ nên được $\frac{1 - \cos x}{2}$.`
        }
      ]
    },

    // ==================== 7. BIẾN ĐỔI TÍCH <-> TỔNG ====================
    {
      id: 'pre-trig-sum-product',
      kind: 'prerequisite',
      courseId: 'prereq',
      chapterId: 'prereq-ch4-trigonometry',
      order: 7,
      gradeOrigin: 'Toán Lớp 11 — Biến đổi Tích thành Tổng & Tổng thành Tích',
      title: 'Công thức Biến đổi Tích thành Tổng & Tổng thành Tích',
      shortTitle: 'Biến đổi Tích ↔ Tổng',
      level: 'trung-binh',
      formulaLatex: tex`\cos a\cos b = \frac{1}{2}[\cos(a-b) + \cos(a+b)], \quad \sin a\sin b = \frac{1}{2}[\cos(a-b) - \cos(a+b)], \quad \sin a\cos b = \frac{1}{2}[\sin(a-b) + \sin(a+b)]`,
      conditionsLatex: tex`\cos u + \cos v = 2\cos\frac{u+v}{2}\cos\frac{u-v}{2}, \quad \cos u - \cos v = -2\sin\frac{u+v}{2}\sin\frac{u-v}{2}, \quad \sin u \pm \sin v = 2\sin\frac{u \pm v}{2}\cos\frac{u \mp v}{2}`,
      plainLanguage: tex`Hai chiều biến đổi có hai sứ mệnh hoàn toàn trái ngược nhau:
- **Tích thành Tổng** (luôn có hệ số $\frac{1}{2}$ ở đầu): dùng khi tính **nguyên hàm / tích phân** kiểu $\int \sin 5x \cos 3x\,dx$ hoặc **chuỗi Fourier** (vì tích phân không có quy tắc cho tích, nhưng tách thành tổng thì lấy nguyên hàm từng cái dễ như ăn kẹo!).
- **Tổng thành Tích** (luôn có hệ số $2$, riêng **cos trừ cos** có dấu **trừ 2**!): dùng khi **giải phương trình bằng $0$** hoặc **khử dạng vô định $\frac{0}{0}$** trong giới hạn (đưa về tích để đặt nhân tử chung và rút gọn!).`,
      miniExampleLatex: tex`\cos 4x \cos 2x = \frac{1}{2}(\cos 2x + \cos 6x); \quad \cos 3x - \cos x = -2\sin(2x)\sin(x)`,
      miniExampleNote: tex`Tích thành tổng có $\frac{1}{2}$; Tổng thành tích nhớ câu thơ: "Cos cộng cos bằng 2 cos cos, cos trừ cos bằng TRỪ 2 sin sin"!`,
      variants: [
        {
          title: 'Thần chú Tổng thành Tích cho hàm Cos',
          latex: tex`\cos u + \cos v = 2\cos\frac{u+v}{2}\cos\frac{u-v}{2}; \quad \cos u - \cos v = -2\sin\frac{u+v}{2}\sin\frac{u-v}{2}`,
          note: tex`"Cos cộng cos bằng hai cos cos; Cos trừ cos bằng **trừ hai** sin sin" — đừng bao giờ quên dấu trừ trước số $2$ của $\cos u - \cos v$!`
        },
        {
          title: 'Thần chú Tổng thành Tích cho hàm Sin',
          latex: tex`\sin u + \sin v = 2\sin\frac{u+v}{2}\cos\frac{u-v}{2}; \quad \sin u - \sin v = 2\cos\frac{u+v}{2}\sin\frac{u-v}{2}`,
          note: tex`"Sin cộng sin bằng hai sin cos; Sin trừ sin bằng hai cos sin" (góc tổng chia đôi luôn đứng trước, góc hiệu chia đôi đứng sau!).`
        },
        {
          title: 'Mẹo tránh góc âm trong Tích thành Tổng: Đặt góc lớn đứng trước!',
          latex: tex`\cos(2x)\sin(7x) = \sin(7x)\cos(2x) = \frac{1}{2}[\sin(7x - 2x) + \sin(7x + 2x)] = \frac{1}{2}(\sin 5x + \sin 9x)`,
          note: tex`Nếu đề cho $\cos 2x \sin 7x$, hãy đổi chỗ thành $\sin 7x \cos 2x$ để $a = 7x > b = 2x$, khi đó hiệu $a - b = 5x > 0$ không bao giờ lo xử lý dấu âm!`
        }
      ],
      patternRecognition: [
        tex`Tích phân hoặc nguyên hàm của tích hai hàm lượng giác khác tần số: $\int \sin(mx)\cos(nx)\,dx$, $\int \cos(3x)\cos(x)\,dx$, đặc biệt là tích phân hệ số chuỗi Fourier $a_n, b_n$!`,
        tex`Giới hạn dạng $\frac{0}{0}$ có hiệu hai hàm lượng giác như $\lim_{x \to x_0} \frac{\sin x - \sin x_0}{x - x_0}$ hoặc $\lim_{x \to 0} \frac{\cos 3x - \cos x}{x^2}$: dùng Tổng thành Tích!`,
        tex`Phương trình tìm điểm dừng / giao điểm đường cong tọa độ cực kiểu $\sin 3\varphi + \sin \varphi = 0$: dùng Tổng thành Tích đưa về $A \cdot B = 0$.`
      ],
      patternKeywords: [
        'tich thanh tong', 'tong thanh tich', 'sin a cos b', 'cos a cos b', 'sin a sin b', 'cos tru cos bang tru 2 sin sin', 'chuoi fourier'
      ],
      examTips: [
        tex`Trước khi áp dụng Tích thành Tổng cho $\sin a \cos b$, luôn giao hoán sao cho góc của $\sin$ nếu có thể hoặc góc lớn đứng trước; nếu gặp $\cos(5x)\sin(2x)$ thì $a - b = 2x - 5x = -3x$, nhớ dùng ngay $\sin(-3x) = -\sin 3x$!`,
        tex`Kiểm tra dấu của $\sin a \sin b = \frac{1}{2}[\cos(a-b) - \cos(a+b)]$: thử $a = b = x$ sẽ ra $\frac{1}{2}(\cos 0 - \cos 2x) = \frac{1 - \cos 2x}{2} = \sin^2 x$, khớp 100% với công thức hạ bậc!`
      ],
      classicMistakes: [
        tex`Quên hệ số $\frac{1}{2}$ ở đầu công thức Tích thành Tổng (mất trắng một nửa kết quả tích phân!).`,
        tex`Viết ngược thứ tự trong $\sin a \sin b$ thành $\frac{1}{2}[\cos(a+b) - \cos(a-b)]$ (phải là **hiệu góc đứng trước**: $\cos(a-b) - \cos(a+b)$!).`,
        tex`Quên dấu trừ trong $\cos u - \cos v = -2\sin\frac{u+v}{2}\sin\frac{u-v}{2}$.`
      ],
      prerequisiteIds: ['pre-arith-sign-add', 'pre-arith-frac-muldiv', 'pre-trig-associated-angles', 'pre-trig-addition'],
      relatedFormulaIds: ['pre-trig-power-reduction', 'pre-int-basic-table'],
      workedExamples: [
        {
          id: 'ex-trig-sumprod-1',
          difficulty: 'trung-binh',
          title: 'Biến đổi tích thành tổng cho tích trái góc cos(5x).sin(2x) và tính giá trị',
          problemStatement: tex`Hãy biến đổi biểu thức $g(x) = \cos 5x \sin 2x$ thành dạng tổng các hàm lượng giác góc dương, sau đó tính giá trị $g\left(\frac{\pi}{6}\right)$.`,
          problemLatex: tex`g(x) = \cos 5x \sin 2x \implies \text{dạng tổng}; \quad g\!\left(\frac{\pi}{6}\right) = ?`,
          goalSummary: 'Đưa về dạng sin a cos b, áp dụng công thức tích thành tổng, khử góc âm bằng tính lẻ của hàm sin rồi thay x = pi/6.',
          finalAnswerLatex: tex`g(x) = \frac{1}{2}(\sin 7x - \sin 3x), \quad g\!\left(\frac{\pi}{6}\right) = -\frac{3}{4}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Đổi chỗ hai thừa số về đúng khuôn chuẩn sin(a).cos(b)',
              actionTag: 'Đưa về khuôn chuẩn',
              latex: tex`g(x) = \hlT{\cos 5x \sin 2x} = \hlR{\sin 2x \cos 5x}`,
              transitionLabel: 'Đề bài xuất phát -> Giao hoán thành sin(2x)cos(5x)',
              explanation: tex`Phép nhân có tính giao hoán nên ta viết $\cos 5x \sin 2x = \sin 2x \cos 5x$ để khớp chính xác với khuôn công thức $\sin a \cos b$ (với $a = 2x$ là góc của $\sin$, $b = 5x$ là góc của $\cos$).`,
              narrationText: 'Bước một, đổi chỗ hai thừa số thành sin 2x nhân cos 5x để khớp đúng khuôn công thức chuẩn sin a nhân cos b.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-sum-product',
                  role: 'primary',
                  whyUsed: 'Xác định đúng a là góc của sin (2x) và b là góc của cos (5x).',
                  mappings: [
                    { symbolLatex: tex`a`, expressionLatex: tex`2x`, note: 'Góc đi với hàm sin' },
                    { symbolLatex: tex`b`, expressionLatex: tex`5x`, note: 'Góc đi với hàm cos' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đề bài viết $\cos$ trước $\sin$ ($\cos 5x \sin 2x$).`,
                whyThisStep: tex`Trong $\sin(a-b)$, thứ tự lấy góc của $\sin$ trừ góc của $\cos$ là cực kỳ quan trọng; viết $\sin$ đứng trước giúp không bao giờ lấy nhầm $5x - 2x$!`,
                pitfallToAvoid: tex`Nếu bạn giữ nguyên thứ tự trên đề rồi lấy đại $a = 5x, b = 2x$ thay vào $\sin(a-b)$ sẽ bị sai dấu của $\sin 3x$!`
              }
            },
            {
              stepIndex: 2,
              title: 'Áp dụng công thức Tích thành Tổng sin(a).cos(b)',
              actionTag: 'Áp dụng Tích -> Tổng',
              latex: tex`g(x) = \hlA{\frac{1}{2}}\Big[\sin(\hlT{2x - 5x}) + \sin(\hlT{2x + 5x})\Big]`,
              transitionLabel: 'Áp dụng sin a cos b = 1/2 [sin(a - b) + sin(a + b)]',
              explanation: tex`Áp dụng công thức $\sin a \cos b = \frac{1}{2}[\sin(a - b) + \sin(a + b)]$ với $a = 2x$ và $b = 5x$.`,
              narrationText: 'Bước hai, áp dụng công thức tích thành tổng: bằng 1 phần 2 nhân mở ngoặc vuông, sin của 2x trừ 5x cộng với sin của 2x cộng 5x.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-sum-product',
                  role: 'primary',
                  whyUsed: 'Chuyển tích sin . cos thành tổng hai hàm sin.',
                  mappings: [
                    { symbolLatex: tex`a - b`, expressionLatex: tex`2x - 5x`, note: 'Hiệu góc (sin - cos)' },
                    { symbolLatex: tex`a + b`, expressionLatex: tex`2x + 5x`, note: 'Tổng góc' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tích của một hàm $\sin$ và một hàm $\cos$ khác góc.`,
                whyThisStep: tex`Tách phép nhân thành phép cộng hai hàm $\sin$ độc lập.`,
                pitfallToAvoid: tex`Luôn viết hệ số $\frac{1}{2}$ kèm dấu ngoặc vuông bao trọn cả tổng!`
              }
            },
            {
              stepIndex: 3,
              title: 'Rút gọn hiệu góc 2x - 5x = -3x và tổng góc 2x + 5x = 7x',
              actionTag: 'Thu gọn góc',
              latex: tex`g(x) = \frac{1}{2}\Big[\sin(\hlR{-3x}) + \sin(\hlR{7x})\Big]`,
              transitionLabel: 'Tính 2x - 5x = -3x và 2x + 5x = 7x',
              explanation: tex`Thu gọn các đơn thức đồng dạng bên trong góc: $2x - 5x = -3x$ và $2x + 5x = 7x$.`,
              narrationText: 'Bước ba, rút gọn bên trong mỗi góc: 2x trừ 5x bằng âm 3x, và 2x cộng 5x bằng 7x.',
              durationMs: 3600,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Trừ số nhỏ cho số lớn: 2 - 5 = -3.',
                  mappings: [
                    { symbolLatex: tex`2x - 5x`, expressionLatex: tex`-3x`, note: 'Mang dấu âm của số lớn hơn 5' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Góc âm $-3x$ xuất hiện bên trong hàm $\sin$.`,
                whyThisStep: tex`Chuẩn bị dùng cung đối để đưa mọi góc về góc dương chuẩn mực.`,
                pitfallToAvoid: tex`Không tự ý bỏ dấu trừ thành $3x$ vì đây là hàm $\sin$, không phải hàm $\cos$!`
              }
            },
            {
              stepIndex: 4,
              title: 'Đưa dấu trừ ra ngoài sin(-3x) = -sin(3x) theo tính chất hàm lẻ',
              actionTag: 'Khử góc âm (cung đối)',
              latex: tex`g(x) = \frac{1}{2}\Big[\hlM{-\sin 3x} + \sin 7x\Big] = \hlR{\frac{1}{2}(\sin 7x - \sin 3x)}`,
              transitionLabel: 'Áp dụng sin(-3x) = -sin(3x) và viết số hạng dương đứng trước',
              explanation: tex`Theo quy tắc "Cos đối" (chỉ $\cos$ giữ dấu, còn $\sin$ là hàm lẻ phải đưa dấu trừ ra ngoài): $\sin(-3x) = -\sin 3x$. Sắp xếp lại thành $\frac{1}{2}(\sin 7x - \sin 3x)$.`,
              narrationText: 'Bước bốn, vì sin là hàm lẻ nên sin của âm 3x bằng trừ sin 3x. Đảo sin 7x ra trước cho đẹp mắt, ta được dạng tổng chuẩn là 1 phần 2 nhân mở ngoặc sin 7x trừ sin 3x.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-associated-angles',
                  role: 'prerequisite',
                  whyUsed: 'Cung đối nhau: sin(-u) = -sin u.',
                  mappings: [
                    { symbolLatex: tex`\sin(-u)`, expressionLatex: tex`-\sin(3x)`, note: 'u = 3x' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$\sin(-3x)$ có dấu âm bên trong góc.`,
                whyThisStep: tex`Biểu thức $\frac{1}{2}(\sin 7x - \sin 3x)$ đã sẵn sàng 100% để lấy nguyên hàm hoặc thay số tính giá trị!`,
                pitfallToAvoid: tex`Nhầm với $\cos(-3x) = +\cos 3x$ sẽ biến hiệu thành tổng $\sin 7x + \sin 3x$ (sai hoàn toàn!).`
              }
            },
            {
              stepIndex: 5,
              title: 'Thay x = pi/6 vào biểu thức tổng vừa thu được',
              actionTag: 'Thay giá trị x = pi/6',
              latex: tex`g\!\left(\frac{\pi}{6}\right) = \frac{1}{2}\left[\sin\!\left(\hlT{7 \cdot \frac{\pi}{6}}\right) - \sin\!\left(\hlT{3 \cdot \frac{\pi}{6}}\right)\right] = \frac{1}{2}\left(\sin\hlR{\frac{7\pi}{6}} - \sin\hlR{\frac{\pi}{2}}\right)`,
              transitionLabel: 'Thay x = pi/6 và rút gọn 3.(pi/6) = pi/2',
              explanation: tex`Thay $x = \frac{\pi}{6}$: góc thứ nhất là $\frac{7\pi}{6}$, góc thứ hai rút gọn $3 \cdot \frac{\pi}{6} = \frac{\pi}{2}$.`,
              narrationText: 'Bước năm, thay x bằng pi trên 6 vào biểu thức: góc đầu là 7 pi trên 6, góc sau rút gọn 3 pi trên 6 thành pi trên 2.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Rút gọn phân số 3/6 = 1/2.',
                  mappings: [
                    { symbolLatex: tex`\frac{3\pi}{6}`, expressionLatex: tex`\frac{\pi}{2}`, note: 'Chia tử và mẫu cho 3' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Góc $\frac{\pi}{2}$ đã là góc đặc biệt, còn góc $\frac{7\pi}{6}$ lớn hơn $\pi$ một chút.`,
                whyThisStep: tex`Rút gọn phân số góc trước khi tra giá trị lượng giác.`,
                pitfallToAvoid: tex`Đừng để nguyên $\frac{3\pi}{6}$ mà không rút gọn về $\frac{\pi}{2}$.`
              }
            },
            {
              stepIndex: 6,
              title: 'Tính sin(7pi/6) bằng cung hơn pi và tra bảng sin(pi/2)',
              actionTag: 'Tính góc liên kết & tra bảng',
              latex: tex`g\!\left(\frac{\pi}{6}\right) = \frac{1}{2}\left[\sin\!\left(\hlT{\pi + \frac{\pi}{6}}\right) - \hlR{1}\right] = \frac{1}{2}\left(\hlR{-\sin\frac{\pi}{6}} - 1\right) = \frac{1}{2}\left(\hlR{-\frac{1}{2}} - 1\right)`,
              transitionLabel: 'Tách 7pi/6 = pi + pi/6 -> -sin(pi/6) = -1/2; thay sin(pi/2) = 1',
              explanation: tex`Tách $\frac{7\pi}{6} = \pi + \frac{\pi}{6}$. Theo "Khác $\pi$ tan cot", hàm $\sin$ phải đổi dấu: $\sin(\pi + \frac{\pi}{6}) = -\sin\frac{\pi}{6} = -\frac{1}{2}$. Còn $\sin\frac{\pi}{2} = 1$.`,
              narrationText: 'Bước sáu, tách 7 pi trên 6 thành pi cộng pi trên 6, theo cung hơn pi thì sin đổi dấu thành âm sin của pi trên 6, tức âm 1 phần 2. Còn sin của pi trên 2 bằng 1.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-associated-angles',
                  role: 'prerequisite',
                  whyUsed: 'Cung hơn kém pi: sin(pi + u) = -sin u.',
                  mappings: [
                    { symbolLatex: tex`\sin\left(\pi + \frac{\pi}{6}\right)`, expressionLatex: tex`-\sin\frac{\pi}{6} = -\frac{1}{2}`, note: 'Đổi dấu hàm sin' }
                  ]
                },
                {
                  formulaId: 'pre-trig-special-angles',
                  role: 'prerequisite',
                  whyUsed: 'Tra sin(pi/6) = 1/2 và sin(pi/2) = 1.',
                  mappings: [
                    { symbolLatex: tex`\sin\frac{\pi}{2}`, expressionLatex: tex`1`, note: 'Góc 90 độ' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Góc $\frac{7\pi}{6}$ thuộc góc phần tư thứ III nên $\sin$ mang giá trị âm.`,
                whyThisStep: tex`Chuyển hoàn toàn về phép tính phân số cơ bản.`,
                pitfallToAvoid: tex`Nhầm $\sin(\pi + \frac{\pi}{6}) = +\sin\frac{\pi}{6}$ (nhớ: với $\pi - u$ mới là "Sin bù" giữ dấu dương, còn $\pi + u$ thì $\sin$ âm!).`
              }
            },
            {
              stepIndex: 7,
              title: 'Quy đồng trong ngoặc và nhân với 1/2 để ra đáp số',
              actionTag: 'Cộng trừ & nhân phân số',
              latex: tex`g\!\left(\frac{\pi}{6}\right) = \frac{1}{2} \cdot \left(\hlT{\frac{-1 - 2}{2}}\right) = \frac{1}{2} \cdot \left(\hlT{-\frac{3}{2}}\right) = \hlR{-\frac{3}{4}}`,
              transitionLabel: 'Tính -1/2 - 1 = -3/2 rồi nhân 1/2',
              explanation: tex`Quy đồng $-\frac{1}{2} - 1 = \frac{-1 - 2}{2} = -\frac{3}{2}$, sau đó nhân với $\frac{1}{2}$ ở ngoài thu được $-\frac{3}{4}$.`,
              narrationText: 'Bước bảy, tính trong ngoặc âm 1 phần 2 trừ 1 bằng âm 3 phần 2, nhân với 1 phần 2 bên ngoài ta được kết quả cuối cùng là âm 3 phần 4.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Quy đồng -1/2 - 2/2 = -3/2.',
                  mappings: [
                    { symbolLatex: tex`-\frac{1}{2} - 1`, expressionLatex: tex`-\frac{3}{2}`, note: 'Cộng hai số cùng dấu âm' }
                  ]
                },
                {
                  formulaId: 'pre-arith-frac-muldiv',
                  role: 'prerequisite',
                  whyUsed: 'Nhân hai phân số: (1/2) . (-3/2) = -3/4.',
                  mappings: [
                    { symbolLatex: tex`\frac{1}{2}\cdot\left(-\frac{3}{2}\right)`, expressionLatex: tex`-\frac{3}{4}`, note: 'Mẫu 2.2 = 4' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hai số cùng âm $-\frac{1}{2}$ và $-1$ bên trong ngoặc.`,
                whyThisStep: tex`Gom gọn trong ngoặc thành một phân số duy nhất rồi mới nhân $\frac{1}{2}$.`,
                pitfallToAvoid: tex`Đừng lấy $-1 - 2 = +1$ (hai số cùng âm cộng độ lớn lại và giữ dấu âm: $-3$).`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'q-trig-sumprod-1',
          question: tex`Biến đổi hiệu $\cos 5x - \cos 3x$ thành tích, kết quả nào sau đây là **đúng**?`,
          options: [
            tex`$2\sin 4x \sin x$`,
            tex`$-2\sin 4x \sin x$`,
            tex`$2\cos 4x \cos x$`,
            tex`$-2\cos 4x \sin x$`
          ],
          correctIndex: 1,
          explanation: tex`"Cos trừ cos bằng **trừ 2** sin sin": $\cos 5x - \cos 3x = -2\sin\frac{5x+3x}{2}\sin\frac{5x-3x}{2} = -2\sin 4x\sin x$.`
        },
        {
          id: 'q-trig-sumprod-2',
          question: tex`Biến đổi tích $\cos 4x \cos 2x$ thành tổng để tính nguyên hàm, ta được:`,
          options: [
            tex`$\cos 2x + \cos 6x$`,
            tex`$\frac{1}{2}(\cos 2x - \cos 6x)$`,
            tex`$\frac{1}{2}(\cos 2x + \cos 6x)$`,
            tex`$\frac{1}{2}(\sin 2x + \sin 6x)$`
          ],
          correctIndex: 2,
          explanation: tex`Áp dụng $\cos a\cos b = \frac{1}{2}[\cos(a-b) + \cos(a+b)]$ với $a=4x, b=2x$ được $\frac{1}{2}(\cos 2x + \cos 6x)$.`
        }
      ]
    },

    // ==================== 8. CÔNG THỨC CHIA ĐÔI GÓC THEO t = tan(x/2) ====================
    {
      id: 'pre-trig-half-angle-t',
      kind: 'prerequisite',
      courseId: 'prereq',
      chapterId: 'prereq-ch4-trigonometry',
      order: 8,
      gradeOrigin: 'Toán Lớp 11 & Giải tích 1 — Phép thế lượng giác vạn năng Weierstrass',
      title: 'Công thức Chia đôi góc biểu diễn theo t = tan(x/2) (Phép thế vạn năng)',
      shortTitle: 'Biểu diễn theo t = tan(x/2)',
      level: 'nang-cao',
      formulaLatex: tex`t = \tan\frac{x}{2} \implies \sin x = \frac{2t}{1 + t^2}, \quad \cos x = \frac{1 - t^2}{1 + t^2}, \quad \tan x = \frac{2t}{1 - t^2}`,
      conditionsLatex: tex`\frac{x}{2} \neq \frac{\pi}{2} + k\pi \iff x \neq \pi + k2\pi \quad (\text{khi tính tích phân thêm: } dx = \frac{2\,dt}{1 + t^2})`,
      plainLanguage: tex`Đây được mệnh danh là **"Phép thế vạn năng Weierstrass"** trong Giải tích 1! Tại sao nó lại vạn năng? Vì chỉ bằng một ẩn phụ duy nhất $t = \tan\frac{x}{2}$, **mọi hàm lượng giác** $\sin x, \cos x, \tan x$ (vốn phi đại số, ngoằn ngoèo) đều biến thành **phân thức đa thức hữu tỉ** theo $t$ siêu thân thiện! Cả $\sin x$ và $\cos x$ đều có chung mẫu số vàng là $1 + t^2$!`,
      miniExampleLatex: tex`t = \tan\frac{x}{2} = 1 \; \left(x = \frac{\pi}{2}\right) \implies \sin\frac{\pi}{2} = \frac{2\cdot 1}{1 + 1^2} = 1, \quad \cos\frac{\pi}{2} = \frac{1 - 1^2}{1 + 1^2} = 0`,
      miniExampleNote: tex`Thử với $t = 1$ giúp bạn kiểm tra công thức trong 2 giây mà không bao giờ nhầm tử số $2t$ và $1 - t^2$!`,
      variants: [
        {
          title: 'Vi phân dx theo dt khi đổi biến tích phân lượng giác',
          latex: tex`t = \tan\frac{x}{2} \implies x = 2\arctan t \implies dx = \frac{2\,dt}{1 + t^2}`,
          note: tex`Dùng giải mọi tích phân phân thức lượng giác kiểu $\int \frac{dx}{a\sin x + b\cos x + c}$ (ví dụ $\int \frac{dx}{2 + \sin x}$)!`
        },
        {
          title: 'Biểu diễn theo u = tan(x) cho góc nhân đôi 2x',
          latex: tex`u = \tan x \implies \sin 2x = \frac{2u}{1 + u^2}, \quad \cos 2x = \frac{1 - u^2}{1 + u^2}, \quad \tan 2x = \frac{2u}{1 - u^2}`,
          note: tex`Nếu trong bài chỉ xuất hiện $\sin 2x$ và $\cos 2x$ (hoặc $\sin^2 x, \cos^2 x$), đặt luôn $u = \tan x$ sẽ gọn hơn đặt $t = \tan\frac{x}{2}$!`
        }
      ],
      patternRecognition: [
        tex`Đề bài cho giá trị của $\tan\frac{x}{2}$ (hoặc $\tan x$), yêu cầu tính $\sin x, \cos x$ (hoặc $\sin 2x, \cos 2x$) mà không cần tìm góc $x$.`,
        tex`Tính nguyên hàm phân thức bậc nhất của $\sin x, \cos x$ dưới mẫu: $\int \frac{dx}{3 + 2\cos x}$, $\int \frac{dx}{1 + \sin x + \cos x}$.`,
        tex`Giải phương trình bậc nhất đối với $\sin x$ và $\cos x$: $a\sin x + b\cos x = c$ bằng phương pháp đại số hóa.`
      ],
      patternKeywords: [
        't = tan(x/2)', 'phep the weierstrass', 'phep the van nang', '2t/(1+t^2)', '(1-t^2)/(1+t^2)', 'chia doi goc'
      ],
      examTips: [
        tex`Cách phân biệt mẫu số của $\sin x$ và $\tan x$: vì $|\sin x| \le 1$ và $|\cos x| \le 1$ với mọi $t \in \mathbb{R}$ nên mẫu số của $\sin x, \cos x$ **bắt buộc không bao giờ bằng 0**, tức là **$1 + t^2$**! Còn $\tan x = \frac{\sin x}{\cos x}$ triệt tiêu $1+t^2$ nên có mẫu là **$1 - t^2$**!`,
        tex`Khi giải phương trình $a\sin x + b\cos x = c$ bằng phép thế $t = \tan\frac{x}{2}$, luôn phải xét riêng trường hợp $x = \pi + k2\pi$ (tức $\cos\frac{x}{2} = 0$, nơi $\tan\frac{x}{2}$ không xác định) kẻo sót nghiệm!`
      ],
      classicMistakes: [
        tex`Viết ngược tử số của $\cos x$ thành $\frac{t^2 - 1}{1 + t^2}$ (kiểm tra tại $x = 0 \implies t = 0$: $\cos 0$ phải bằng $+1$, nên tử số phải là $1 - t^2$ chứ không phải $t^2 - 1$!).`,
        tex`Nhầm mẫu số của $\sin x$ thành $1 - t^2$ (đó là công thức của $\tan x$ hoặc hàm hyperbolic!).`
      ],
      prerequisiteIds: ['pre-arith-frac-common', 'pre-arith-frac-muldiv', 'pre-trig-fundamental', 'pre-trig-double-triple'],
      relatedFormulaIds: ['pre-trig-inverse', 'pre-poly-partial-fractions'],
      workedExamples: [
        {
          id: 'ex-trig-halft-1',
          difficulty: 'trung-binh',
          title: 'Tính sin x, cos x và giá trị phân thức lượng giác khi biết tan(x/2) = 2',
          problemStatement: tex`Cho biết $\tan\frac{x}{2} = 2$. Không cần tìm góc $x$, hãy tính chính xác $\sin x$, $\cos x$ và giá trị biểu thức $Q = \frac{3\sin x + 5}{2 + \cos x}$.`,
          problemLatex: tex`\tan\frac{x}{2} = 2 \implies \sin x = ?, \; \cos x = ?, \; Q = \frac{3\sin x + 5}{2 + \cos x} = ?`,
          goalSummary: 'Đặt t = tan(x/2) = 2, tính t^2 = 4, thay vào công thức 2t/(1+t^2) và (1-t^2)/(1+t^2), rồi quy đồng rút gọn Q.',
          finalAnswerLatex: tex`\sin x = \frac{4}{5}, \quad \cos x = -\frac{3}{5}, \quad Q = \frac{37}{7}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Đặt t = tan(x/2) = 2 và tính sẵn các thành phần t^2 và 1 + t^2',
              actionTag: 'Chuẩn bị ẩn phụ t',
              latex: tex`t = \tan\frac{x}{2} = \hlA{2} \implies t^2 = 2^2 = \hlR{4}, \quad 1 + t^2 = 1 + 4 = \hlR{5}`,
              transitionLabel: 'Đề bài xuất phát -> Đặt t = 2',
              explanation: tex`Cả $\sin x$ và $\cos x$ đều dùng chung $t^2$ và mẫu số $1 + t^2$, nên ta tính sẵn $t^2 = 4$ và $1 + t^2 = 5$ ngay từ đầu để dùng chung!`,
              narrationText: 'Bước một, đặt t bằng tan của x trên 2 bằng 2. Ta tính sẵn t bình phương bằng 4 và mẫu số chung 1 cộng t bình phương bằng 5.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-half-angle-t',
                  role: 'primary',
                  whyUsed: 'Thiết lập ẩn phụ t = tan(x/2) và mẫu số chung 1 + t^2.',
                  mappings: [
                    { symbolLatex: tex`t`, expressionLatex: tex`2`, note: 'tan(x/2) = 2' },
                    { symbolLatex: tex`1 + t^2`, expressionLatex: tex`5`, note: 'Mẫu số chung cho cả sin x và cos x' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đề bài cho $\tan\frac{x}{2}$ nhưng lại hỏi biểu thức theo $\sin x$ và $\cos x$ (góc gấp đôi).`,
                whyThisStep: tex`Tính trước $1 + t^2 = 5$ giúp giảm một nửa thao tác lặp lại khi tính $\sin x$ và $\cos x$.`,
                pitfallToAvoid: tex`Đừng mất thời gian bấm $\arctan 2$ ra góc lẻ thập phân — công thức theo $t$ cho ra phân số chính xác tuyệt đối!`
              }
            },
            {
              stepIndex: 2,
              title: 'Tính sin x bằng công thức 2t / (1 + t^2)',
              actionTag: 'Tính sin x theo t',
              latex: tex`\sin x = \hlA{\frac{2t}{1 + t^2}} = \frac{2 \cdot \hlT{2}}{\hlT{5}} = \hlR{\frac{4}{5}}`,
              transitionLabel: 'Thay t = 2 và 1 + t^2 = 5 vào công thức sin x',
              explanation: tex`Áp dụng $\sin x = \frac{2t}{1 + t^2}$, thay $t = 2$ lên tử được $2 \cdot 2 = 4$, mẫu số là $5$, suy ra $\sin x = \frac{4}{5}$.`,
              narrationText: 'Bước hai, áp dụng công thức sin x bằng 2t trên 1 cộng t bình. Thay t bằng 2, tử số là 2 nhân 2 bằng 4 trên mẫu số 5, ta được sin x bằng 4 phần 5.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-half-angle-t',
                  role: 'primary',
                  whyUsed: 'Biểu diễn sin x hữu tỉ theo t = tan(x/2).',
                  mappings: [
                    { symbolLatex: tex`2t`, expressionLatex: tex`2 \cdot 2 = 4`, note: 'Tử số của sin x' },
                    { symbolLatex: tex`1 + t^2`, expressionLatex: tex`5`, note: 'Mẫu số của sin x' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cần tìm $\sin x$ từ $t$.`,
                whyThisStep: tex`Thu được ngay giá trị phân số $\frac{4}{5}$ (nằm gọn trong $[-1, 1]$ nên rất hợp lý!).`,
                pitfallToAvoid: tex`Đừng nhầm mẫu thành $1 - t^2 = 1 - 4 = -3$ (nếu nhầm sẽ ra $-\frac{4}{3} < -1$, vô lý với hàm $\sin$!).`
              }
            },
            {
              stepIndex: 3,
              title: 'Tính cos x bằng công thức (1 - t^2) / (1 + t^2)',
              actionTag: 'Tính cos x theo t',
              latex: tex`\cos x = \hlA{\frac{1 - t^2}{1 + t^2}} = \frac{1 - \hlT{4}}{\hlT{5}} = \hlR{-\frac{3}{5}}`,
              transitionLabel: 'Thay t^2 = 4 và 1 + t^2 = 5 vào công thức cos x',
              explanation: tex`Áp dụng $\cos x = \frac{1 - t^2}{1 + t^2}$: tử số là $1 - 4 = -3$, mẫu số là $5$, nên $\cos x = -\frac{3}{5}$. (Nhẩm nhanh $\left(\frac{4}{5}\right)^2 + \left(-\frac{3}{5}\right)^2 = \frac{16+9}{25} = 1$, chuẩn tuyệt đối!).`,
              narrationText: 'Bước ba, áp dụng công thức cos x bằng 1 trừ t bình trên 1 cộng t bình. Tử số là 1 trừ 4 bằng âm 3, trên mẫu số 5, ta được cos x bằng âm 3 phần 5.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-half-angle-t',
                  role: 'primary',
                  whyUsed: 'Biểu diễn cos x hữu tỉ theo t = tan(x/2).',
                  mappings: [
                    { symbolLatex: tex`1 - t^2`, expressionLatex: tex`1 - 4 = -3`, note: 'Tử số của cos x' },
                    { symbolLatex: tex`1 + t^2`, expressionLatex: tex`5`, note: 'Mẫu số của cos x' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Khi $|t| > 1$ thì $1 - t^2 < 0$, dẫn tới $\cos x < 0$.`,
                whyThisStep: tex`Công thức theo $t$ tự động cho ra **cả dấu âm/dương chính xác** của $\sin x$ và $\cos x$ mà không cần xét góc phần tư!`,
                pitfallToAvoid: tex`Viết nhầm tử số thành $t^2 - 1 = 4 - 1 = +3$ sẽ làm sai dấu của $\cos x$!`
              }
            },
            {
              stepIndex: 4,
              title: 'Thay giá trị sin x = 4/5 và cos x = -3/5 vào biểu thức Q',
              actionTag: 'Thay số vào Q',
              latex: tex`Q = \frac{3\hlT{\sin x} + 5}{2 + \hlT{\cos x}} = \frac{3 \cdot \hlR{\frac{4}{5}} + 5}{2 + \left(\hlR{-\frac{3}{5}}\right)}`,
              transitionLabel: 'Thay sin x = 4/5 và cos x = -3/5',
              explanation: tex`Thay $\sin x = \frac{4}{5}$ vào tử số và $\cos x = -\frac{3}{5}$ (nhớ đóng ngoặc số âm) vào mẫu số của $Q$.`,
              narrationText: 'Bước bốn, thay sin x bằng 4 phần 5 lên tử số, và thay cos x bằng âm 3 phần 5 xuống mẫu số của biểu thức Q.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-order-ops',
                  role: 'prerequisite',
                  whyUsed: 'Thay giá trị biến vào biểu thức phân thức.',
                  mappings: [
                    { symbolLatex: tex`\sin x`, expressionLatex: tex`\frac{4}{5}`, note: 'Thay vào tử' },
                    { symbolLatex: tex`\cos x`, expressionLatex: tex`-\frac{3}{5}`, note: 'Thay vào mẫu' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Phân thức tầng chứa phân số có cùng mẫu $5$ ở cả tử và mẫu.`,
                whyThisStep: tex`Đưa biểu thức lượng giác về phân số số học cơ bản.`,
                pitfallToAvoid: tex`Chú ý dấu cộng gặp số âm dưới mẫu: $2 + \left(-\frac{3}{5}\right) = 2 - \frac{3}{5}$.`
              }
            },
            {
              stepIndex: 5,
              title: 'Nhân trên tử và quy đồng mẫu số 5 riêng ở tử và ở mẫu',
              actionTag: 'Quy đồng tử & mẫu',
              latex: tex`Q = \frac{\hlT{\frac{12}{5} + \frac{25}{5}}}{\hlT{\frac{10}{5} - \frac{3}{5}}} = \frac{\hlR{\frac{37}{5}}}{\hlR{\frac{7}{5}}}`,
              transitionLabel: 'Tử: 12/5 + 25/5 = 37/5; Mẫu: 10/5 - 3/5 = 7/5',
              explanation: tex`Trên tử: $3 \cdot \frac{4}{5} + 5 = \frac{12}{5} + \frac{25}{5} = \frac{37}{5}$. Dưới mẫu: $2 - \frac{3}{5} = \frac{10}{5} - \frac{3}{5} = \frac{7}{5}$.`,
              narrationText: 'Bước năm, quy đồng mẫu số 5 ở tử và mẫu: trên tử là 12 phần 5 cộng 25 phần 5 bằng 37 phần 5; dưới mẫu là 10 phần 5 trừ 3 phần 5 bằng 7 phần 5.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Quy đồng số nguyên 5 = 25/5 trên tử và 2 = 10/5 dưới mẫu.',
                  mappings: [
                    { symbolLatex: tex`5`, expressionLatex: tex`\frac{25}{5}`, note: 'Quy đồng trên tử' },
                    { symbolLatex: tex`2`, expressionLatex: tex`\frac{10}{5}`, note: 'Quy đồng dưới mẫu' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Phân số tầng có cả tử lớn và mẫu lớn đều mang mẫu nhỏ là $5$.`,
                whyThisStep: tex`Gộp tử thành 1 phân số duy nhất và mẫu thành 1 phân số duy nhất để chuẩn bị chia phân số.`,
                pitfallToAvoid: tex`Đừng quên nhân $5 \cdot 5 = 25$ trên tử và $2 \cdot 5 = 10$ dưới mẫu khi quy đồng!`
              }
            },
            {
              stepIndex: 6,
              title: 'Chia phân số bằng cách nhân nghịch đảo và triệt tiêu mẫu 5',
              actionTag: 'Chia hai phân số',
              latex: tex`Q = \frac{37}{\hlC{5}} \cdot \frac{\hlC{5}}{7} = \hlR{\frac{37}{7}}`,
              transitionLabel: 'Nhân nghịch đảo 5/7 và triệt tiêu số 5',
              explanation: tex`Chia cho $\frac{7}{5}$ chính là nhân với nghịch đảo $\frac{5}{7}$. Triệt tiêu thừa số $5$ ở tử và mẫu, ta thu được đáp số tối giản $Q = \frac{37}{7}$.`,
              narrationText: 'Bước sáu, lấy phân số trên tử là 37 phần 5 nhân với nghịch đảo của mẫu là 5 phần 7. Triệt tiêu số 5, ta thu được kết quả cuối cùng Q bằng 37 phần 7.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-muldiv',
                  role: 'prerequisite',
                  whyUsed: 'Chia hai phân số bằng cách nhân với phân số nghịch đảo.',
                  mappings: [
                    { symbolLatex: tex`\frac{a/c}{b/c}`, expressionLatex: tex`\frac{37}{5} \cdot \frac{5}{7} = \frac{37}{7}`, note: 'Triệt tiêu 5' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hai phân số có cùng mẫu số $5$ chia cho nhau.`,
                whyThisStep: tex`Hoàn tất phép rút gọn thành phân số tối giản.`,
                pitfallToAvoid: tex`Không lấy hai mẫu số $5 \cdot 5 = 25$ nhân với nhau (vì đây là phép **chia** hai phân số, hai mẫu giống nhau phải triệt tiêu!).`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'q-trig-halft-1',
          question: tex`Đặt $t = \tan\frac{x}{2}$ (với $x \neq \pi + k2\pi$). Cặp công thức nào sau đây là **đúng**?`,
          options: [
            tex`$\sin x = \frac{2t}{1 - t^2}$ và $\cos x = \frac{1 + t^2}{1 - t^2}$`,
            tex`$\sin x = \frac{2t}{1 + t^2}$ và $\cos x = \frac{t^2 - 1}{1 + t^2}$`,
            tex`$\sin x = \frac{2t}{1 + t^2}$ và $\cos x = \frac{1 - t^2}{1 + t^2}$`,
            tex`$\sin x = \frac{1 - t^2}{1 + t^2}$ và $\cos x = \frac{2t}{1 + t^2}$`
          ],
          correctIndex: 2,
          explanation: tex`Cả $\sin x$ và $\cos x$ đều có mẫu dương $1 + t^2$; tại $t = 0$ ($x = 0$) thì $\sin 0 = 0$ (tử $2t$) và $\cos 0 = 1$ (tử $1 - t^2$).`
        },
        {
          id: 'q-trig-halft-2',
          question: tex`Nếu biết $\tan\frac{x}{2} = \frac{1}{3}$, thì giá trị của $\sin x$ bằng:`,
          options: [tex`$\frac{3}{5}$`, tex`$\frac{4}{5}$`, tex`$\frac{3}{4}$`, tex`$\frac{2}{3}$`],
          correctIndex: 0,
          explanation: tex`Với $t = \frac{1}{3}$, ta có $\sin x = \frac{2 \cdot \frac{1}{3}}{1 + \left(\frac{1}{3}\right)^2} = \frac{\frac{2}{3}}{\frac{10}{9}} = \frac{2}{3} \cdot \frac{9}{10} = \frac{3}{5}$.`
        }
      ]
    },

    // ==================== 9. HÀM LƯỢNG GIÁC NGƯỢC ====================
    {
      id: 'pre-trig-inverse',
      kind: 'prerequisite',
      courseId: 'prereq',
      chapterId: 'prereq-ch4-trigonometry',
      order: 9,
      gradeOrigin: 'Giải tích Đại học cơ sở — Hàm số sơ cấp (Hàm lượng giác ngược)',
      title: 'Hàm Lượng giác Ngược: arcsin x, arccos x, arctan x, arccot x',
      shortTitle: 'Hàm lượng giác ngược (arc...)',
      level: 'trung-binh',
      formulaLatex: tex`y = \arcsin x \iff \begin{cases}\sin y = x \\ y \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]\end{cases}; \quad y = \arccos x \iff \begin{cases}\cos y = x \\ y \in [0, \pi]\end{cases}; \quad y = \arctan x \iff \begin{cases}\tan y = x \\ y \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)\end{cases}`,
      conditionsLatex: tex`\text{TXĐ của } \arcsin x, \arccos x: \; x \in [-1, 1]; \quad \text{TXĐ của } \arctan x, \operatorname{arccot} x: \; x \in (-\infty, +\infty)`,
      plainLanguage: tex`Ở cấp 3 bạn thuận chiều: biết góc $\frac{\pi}{6} \to$ tính ra $\sin\frac{\pi}{6} = \frac{1}{2}$. Lên đại học, hàm **arc** hỏi ngược lại: **$\arcsin\left(\frac{1}{2}\right)$ là "Cái góc chuẩn nào có $\sin$ bằng $\frac{1}{2}$?"** $\to$ Trả lời: góc $\frac{\pi}{6}$! Vì hàm lượng giác lặp lại vô số vòng, Toán học quy ước khóa chặt **miền góc chuẩn**:
- Nhóm **$\arcsin x$ và $\arctan x$** chọn nửa phải đường tròn: $[-\frac{\pi}{2}, \frac{\pi}{2}]$ (và $(-\frac{\pi}{2}, \frac{\pi}{2})$) $\implies$ là **hàm lẻ**, đưa dấu trừ ra ngoài thoải mái!
- Nhóm **$\arccos x$ và $\operatorname{arccot} x$** chọn nửa trên đường tròn: $[0, \pi]$ (và $(0, \pi)$) $\implies$ khi gặp số âm phải lấy **$\pi$ trừ đi**: $\arccos(-x) = \pi - \arccos x$!`,
      miniExampleLatex: tex`\arctan(1) = \frac{\pi}{4}, \quad \arctan(0) = 0, \quad \lim_{x \to +\infty}\arctan x = \frac{\pi}{2}, \quad \lim_{x \to -\infty}\arctan x = -\frac{\pi}{2}`,
      miniExampleNote: tex`Bốn giá trị vàng của $\arctan$ xuất hiện trong 90% bài tích phân xác định và tích phân suy rộng loại 1!`,
      variants: [
        {
          title: 'Quy tắc xử lý dấu âm (Bẫy kinh điển của arccos!)',
          latex: tex`\arcsin(-x) = -\arcsin x, \quad \arctan(-x) = -\arctan x, \quad \text{NHƯNG } \arccos(-x) = \pi - \arccos x, \quad \operatorname{arccot}(-x) = \pi - \operatorname{arccot} x`,
          note: tex`Ví dụ $\arcsin(-\frac{1}{2}) = -\frac{\pi}{6}$, nhưng $\arccos(-\frac{1}{2}) = \pi - \frac{\pi}{3} = \frac{2\pi}{3}$ (không phải $-\frac{\pi}{3}$!).`
        },
        {
          title: 'Hằng đẳng thức hai góc phụ nhau tổng bằng pi/2',
          latex: tex`\arcsin x + \arccos x = \frac{\pi}{2} \; (\forall x \in [-1, 1]); \quad \arctan x + \operatorname{arccot} x = \frac{\pi}{2} \; (\forall x \in \mathbb{R})`,
          note: tex`Hệ quả tuyệt đẹp: đạo hàm của $(\arcsin x + \arccos x)' = (\frac{\pi}{2})' = 0$, nên $(\arccos x)' = -(\arcsin x)'$!`
        },
        {
          title: 'Giới hạn vô cực của arctan x và arccot x (Dùng cho tích phân suy rộng)',
          latex: tex`\lim_{x \to +\infty}\arctan x = \frac{\pi}{2}, \quad \lim_{x \to -\infty}\arctan x = -\frac{\pi}{2}; \quad \lim_{x \to +\infty}\operatorname{arccot} x = 0, \quad \lim_{x \to -\infty}\operatorname{arccot} x = \pi`,
          note: tex`Nhờ giới hạn này mà $\int_{-\infty}^{+\infty} \frac{dx}{1 + x^2} = \left.\arctan x\right|_{-\infty}^{+\infty} = \frac{\pi}{2} - \left(-\frac{\pi}{2}\right) = \pi$!`
        }
      ],
      patternRecognition: [
        tex`Thay cận tích phân xác định hoặc tích phân suy rộng sau khi lấy nguyên hàm $\int \frac{dx}{a^2 + x^2} = \frac{1}{a}\arctan\frac{x}{a}$ hoặc $\int \frac{dx}{\sqrt{a^2 - x^2}} = \arcsin\frac{x}{a}$.`,
        tex`Tìm tập xác định của hàm số chứa $\arcsin(u(x))$ hoặc $\arccos(u(x))$: đặt điều kiện $-1 \le u(x) \le 1$.`,
        tex`Chuyển đổi số phức $z = a + bi$ sang dạng lượng giác/mũ cần tìm góc argument $\varphi$ qua $\arctan\left(\frac{b}{a}\right)$.`
      ],
      patternKeywords: [
        'ham luong giac nguoc', 'arcsin', 'arccos', 'arctan', 'arccot', 'arccos(-x) = pi - arccos x', 'lim arctan'
      ],
      examTips: [
        tex`Trên máy tính Casio, phím $\sin^{-1}, \cos^{-1}, \tan^{-1}$ chính là $\arcsin, \arccos, \arctan$. Nhưng khi viết bài tự luận trên giấy thi đại học, hãy viết rõ $\arcsin x, \arctan x$ để không bao giờ bị nhầm với nghịch đảo $\frac{1}{\sin x} = (\sin x)^{-1}$!`,
        tex`Cẩn thận khi khử hàm ngược: $\sin(\arcsin x) = x$ luôn đúng với mọi $x \in [-1, 1]$, nhưng $\arcsin(\sin \alpha) = \alpha$ **chỉ đúng** khi $\alpha \in [-\frac{\pi}{2}, \frac{\pi}{2}]$ (ví dụ $\arcsin(\sin \frac{5\pi}{6}) = \arcsin(\frac{1}{2}) = \frac{\pi}{6} \neq \frac{5\pi}{6}$!).`
      ],
      classicMistakes: [
        tex`Nhầm $\arctan x$ với $\frac{1}{\tan x} = \cot x$! ($\arctan x$ là **hàm ngược** trả về số đo góc radian, hoàn toàn không phải phân số nghịch đảo!).`,
        tex`Đưa dấu trừ ra ngoài $\arccos$: viết $\arccos\left(-\frac{\sqrt{2}}{2}\right) = -\frac{\pi}{4}$ (SAI miền giá trị $[0, \pi]$! Đúng phải là $\pi - \frac{\pi}{4} = \frac{3\pi}{4}$).`
      ],
      prerequisiteIds: ['pre-arith-frac-common', 'pre-trig-special-angles', 'pre-trig-associated-angles'],
      relatedFormulaIds: ['pre-deriv-trig-inv-hyp', 'pre-int-basic-table'],
      workedExamples: [
        {
          id: 'ex-trig-inv-1',
          difficulty: 'trung-binh',
          title: 'Tính chính xác biểu thức kết hợp arcsin, arccos số âm và arctan',
          problemStatement: tex`Tính giá trị chính xác theo $\pi$ của biểu thức $K = \arcsin\left(-\frac{1}{2}\right) + \arccos\left(-\frac{\sqrt{2}}{2}\right) - \arctan(\sqrt{3})$.`,
          problemLatex: tex`K = \arcsin\left(-\frac{1}{2}\right) + \arccos\left(-\frac{\sqrt{2}}{2}\right) - \arctan(\sqrt{3})`,
          goalSummary: 'Xử lý đúng dấu âm của arcsin (hàm lẻ) và arccos (bù với pi), tra bảng góc chuẩn thuộc miền giá trị rồi quy đồng theo pi.',
          finalAnswerLatex: tex`K = \frac{\pi}{4}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Đưa dấu trừ ra ngoài arcsin(-1/2) theo tính chất hàm lẻ',
              actionTag: 'Khử dấu âm trong arcsin',
              latex: tex`K = \hlT{\arcsin\left(-\frac{1}{2}\right)} + \arccos\left(-\frac{\sqrt{2}}{2}\right) - \arctan(\sqrt{3}) = \hlM{-\arcsin\left(\frac{1}{2}\right)} + \arccos\left(-\frac{\sqrt{2}}{2}\right) - \arctan(\sqrt{3})`,
              transitionLabel: 'Đề bài xuất phát -> Áp dụng arcsin(-x) = -arcsin x',
              explanation: tex`Vì $\arcsin$ có miền giá trị đối xứng $[-\frac{\pi}{2}, \frac{\pi}{2}]$ nên nó là hàm lẻ: $\arcsin\left(-\frac{1}{2}\right) = -\arcsin\left(\frac{1}{2}\right)$.`,
              narrationText: 'Bước một, vì hàm arcsin là hàm lẻ nên ta được phép đưa dấu trừ ra ngoài: arcsin của âm 1 phần 2 bằng trừ arcsin của dương 1 phần 2.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-inverse',
                  role: 'primary',
                  whyUsed: 'Tính chất hàm lẻ của arcsin: arcsin(-x) = -arcsin x.',
                  mappings: [
                    { symbolLatex: tex`x`, expressionLatex: tex`\frac{1}{2}`, note: 'Thuộc [-1, 1]' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Số âm bên trong $\arcsin(\dots)$ hoặc $\arctan(\dots)$.`,
                whyThisStep: tex`Chuyển về đối số dương $\frac{1}{2}$ để tra thẳng bảng góc nhọn đặc biệt $[0, \frac{\pi}{2}]$.`,
                pitfallToAvoid: tex`Chỉ $\arcsin$ và $\arctan$ mới đưa dấu trừ ra thẳng như vậy!`
              }
            },
            {
              stepIndex: 2,
              title: 'Xử lý dấu âm trong arccos(-căn(2)/2) bằng quy tắc pi - arccos(x)',
              actionTag: 'Khử dấu âm trong arccos',
              latex: tex`K = -\arcsin\left(\frac{1}{2}\right) + \hlT{\arccos\left(-\frac{\sqrt{2}}{2}\right)} - \arctan(\sqrt{3}) = -\arcsin\left(\frac{1}{2}\right) + \hlR{\pi - \arccos\left(\frac{\sqrt{2}}{2}\right)} - \arctan(\sqrt{3})`,
              transitionLabel: 'Áp dụng arccos(-x) = pi - arccos x',
              explanation: tex`Miền giá trị của $\arccos$ là $[0, \pi]$ (không nhận góc âm!), nên với đối số âm ta bắt buộc dùng công thức $\arccos\left(-\frac{\sqrt{2}}{2}\right) = \pi - \arccos\left(\frac{\sqrt{2}}{2}\right)$.`,
              narrationText: 'Bước hai, xử lý bẫy quan trọng nhất bài: miền giá trị của arccos nằm từ 0 đến pi nên không nhận góc âm, ta phải thay arccos của âm căn 2 trên 2 bằng pi trừ đi arccos của dương căn 2 trên 2.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-inverse',
                  role: 'primary',
                  whyUsed: 'Công thức đối số âm của arccos: arccos(-x) = pi - arccos x.',
                  mappings: [
                    { symbolLatex: tex`x`, expressionLatex: tex`\frac{\sqrt{2}}{2}`, note: 'Góc tù thuộc [0, pi]' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dấu âm nằm bên trong $\arccos(\dots)$ hoặc $\operatorname{arccot}(\dots)$.`,
                whyThisStep: tex`Vì $\cos(\pi - \alpha) = -\cos \alpha$ ("Sin bù"), góc có $\cos$ âm trên $[0, \pi]$ phải là góc bù $\pi - \alpha$!`,
                pitfallToAvoid: tex`Tuyệt đối không viết $-\arccos(\frac{\sqrt{2}}{2})$ — đó là lỗi mất điểm số 1 khi thay cận tích phân xác định!`
              }
            },
            {
              stepIndex: 3,
              title: 'Tra góc nhọn đặc biệt cho arcsin(1/2)',
              actionTag: 'Tính arcsin(1/2)',
              latex: tex`K = -\hlR{\frac{\pi}{6}} + \pi - \arccos\left(\frac{\sqrt{2}}{2}\right) - \arctan(\sqrt{3})`,
              transitionLabel: 'Vì sin(pi/6) = 1/2 nên arcsin(1/2) = pi/6',
              explanation: tex`Trong khoảng $[0, \frac{\pi}{2}]$, góc có $\sin$ bằng $\frac{1}{2}$ chính là $\frac{\pi}{6}$ ($30^\circ$), nên $\arcsin\left(\frac{1}{2}\right) = \frac{\pi}{6}$.`,
              narrationText: 'Bước ba, tra bảng góc nhọn đặc biệt: góc có sin bằng 1 phần 2 là pi trên 6, nên trừ arcsin của 1 phần 2 trở thành trừ pi trên 6.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-special-angles',
                  role: 'prerequisite',
                  whyUsed: 'Tra ngược góc nhọn có sin bằng 1/2 là pi/6.',
                  mappings: [
                    { symbolLatex: tex`\sin\frac{\pi}{6} = \frac{1}{2}`, expressionLatex: tex`\arcsin\left(\frac{1}{2}\right) = \frac{\pi}{6}`, note: 'pi/6 thuộc [-pi/2, pi/2]' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đối số đã dương $\frac{1}{2} > 0$.`,
                whyThisStep: tex`Khi đối số $x > 0$, mọi hàm $\arcsin x, \arccos x, \arctan x$ đều cho ra góc nhọn quen thuộc trong $(0, \frac{\pi}{2})$!`,
                pitfallToAvoid: tex`Nhớ viết theo đơn vị **radian** ($\frac{\pi}{6}$), tuyệt đối không viết $30^\circ$ cộng với $\pi$!`
              }
            },
            {
              stepIndex: 4,
              title: 'Tra góc nhọn đặc biệt cho arccos(căn(2)/2) và arctan(căn(3))',
              actionTag: 'Tính arccos & arctan',
              latex: tex`K = -\frac{\pi}{6} + \pi - \hlR{\frac{\pi}{4}} - \hlR{\frac{\pi}{3}}`,
              transitionLabel: 'Thay arccos(căn(2)/2) = pi/4 và arctan(căn(3)) = pi/3',
              explanation: tex`Trong $(0, \frac{\pi}{2})$: góc có $\cos$ bằng $\frac{\sqrt{2}}{2}$ là $\frac{\pi}{4}$ ($45^\circ$); góc có $\tan$ bằng $\sqrt{3}$ là $\frac{\pi}{3}$ ($60^\circ$).`,
              narrationText: 'Bước bốn, tiếp tục tra ngược bảng góc đặc biệt: góc có cos bằng căn 2 trên 2 là pi trên 4; góc có tan bằng căn 3 là pi trên 3.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-special-angles',
                  role: 'prerequisite',
                  whyUsed: 'Tra ngược cos(pi/4) = căn(2)/2 và tan(pi/3) = căn(3).',
                  mappings: [
                    { symbolLatex: tex`\arccos\left(\frac{\sqrt{2}}{2}\right)`, expressionLatex: tex`\frac{\pi}{4}`, note: 'Góc 45 độ' },
                    { symbolLatex: tex`\arctan(\sqrt{3})`, expressionLatex: tex`\frac{\pi}{3}`, note: 'Góc 60 độ' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Giá trị $\frac{\sqrt{2}}{2}$ luôn gắn với $\frac{\pi}{4}$, còn $\sqrt{3}$ của hàm $\tan$ lớn hơn $1$ nên gắn với góc lớn $\frac{\pi}{3}$.`,
                whyThisStep: tex`Toàn bộ hàm lượng giác ngược đã được giải mã xong thành các phân số của $\pi$.`,
                pitfallToAvoid: tex`Đừng nhầm $\arctan(\sqrt{3})$ thành $\frac{\pi}{6}$ ($\tan\frac{\pi}{6} = \frac{1}{\sqrt{3}}$ nhỏ hơn $1$).`
              }
            },
            {
              stepIndex: 5,
              title: 'Quy đồng tất cả các hạng tử về mẫu số chung là 12',
              actionTag: 'Quy đồng mẫu số 12',
              latex: tex`K = \frac{\hlT{-2\pi}}{12} + \frac{\hlT{12\pi}}{12} - \frac{\hlT{3\pi}}{12} - \frac{\hlT{4\pi}}{12} = \frac{-2\pi + 12\pi - 3\pi - 4\pi}{12}`,
              transitionLabel: 'Chọn BCNN(6, 1, 4, 3) = 12',
              explanation: tex`Bội chung nhỏ nhất của các mẫu $6, 1, 4, 3$ là $12$: nhân tử và mẫu lần lượt với $2, 12, 3, 4$ rồi gộp chung trên mẫu số $12$.`,
              narrationText: 'Bước năm, chọn mẫu số chung nhỏ nhất của 6, 4 và 3 là 12. Quy đồng từng phân số ta được tử số là âm 2 pi cộng 12 pi trừ 3 pi trừ 4 pi, tất cả phần 12.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Quy đồng nhiều phân số về mẫu chung BCNN(6, 4, 3) = 12.',
                  mappings: [
                    { symbolLatex: tex`-\frac{\pi}{6}, \pi, -\frac{\pi}{4}, -\frac{\pi}{3}`, expressionLatex: tex`\frac{-2\pi + 12\pi - 3\pi - 4\pi}{12}`, note: 'Mẫu chung 12' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Các mẫu số $6, 4, 3$ đều là ước của $12$.`,
                whyThisStep: tex`Gộp một lượt tất cả về mẫu $12$ nhanh và ít nhầm dấu hơn cộng từng cặp lẻ.`,
                pitfallToAvoid: tex`Đừng quên quy đồng cả chữ $\pi$ đứng một mình thành $\frac{12\pi}{12}$!`
              }
            },
            {
              stepIndex: 6,
              title: 'Thu gọn tử số và rút gọn phân số tối giản',
              actionTag: 'Rút gọn kết quả',
              latex: tex`K = \frac{\hlT{3}\pi}{\hlT{12}} = \frac{\hlC{3} \cdot \pi}{\hlC{3} \cdot 4} = \hlR{\frac{\pi}{4}}`,
              transitionLabel: 'Tính -2 + 12 - 3 - 4 = 3 rồi rút gọn 3/12 = 1/4',
              explanation: tex`Nhẩm hệ số trên tử: $12 - (2 + 3 + 4) = 12 - 9 = 3$, được $\frac{3\pi}{12}$. Chia cả tử và mẫu cho $3$, ta thu được đáp số đẹp $K = \frac{\pi}{4}$.`,
              narrationText: 'Bước sáu, cộng trừ hệ số trên tử: 12 trừ đi tổng của 2, 3 và 4 bằng 3, ta được 3 pi phần 12. Rút gọn cả tử và mẫu cho 3, kết quả cuối cùng K bằng pi trên 4.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Gom các số âm -(2 + 3 + 4) = -9 rồi cộng với 12 được +3.',
                  mappings: [
                    { symbolLatex: tex`12 - 2 - 3 - 4`, expressionLatex: tex`3`, note: 'Hệ số của pi' }
                  ]
                },
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Rút gọn phân số 3/12 = 1/4.',
                  mappings: [
                    { symbolLatex: tex`\frac{3\pi}{12}`, expressionLatex: tex`\frac{\pi}{4}`, note: 'Chia tử và mẫu cho 3' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tử số $3$ và mẫu số $12$ cùng chia hết cho $3$.`,
                whyThisStep: tex`Luôn kiểm tra tối giản phân số ở dòng đáp số cuối cùng.`,
                pitfallToAvoid: tex`Cộng nhẩm cẩn thận các dấu âm: $-2 - 3 - 4 = -9$.`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'q-trig-inv-1',
          question: tex`Giá trị chính xác của $\arccos\left(-\frac{1}{2}\right)$ là:`,
          options: [tex`$-\frac{\pi}{3}$`, tex`$-\frac{\pi}{6}$`, tex`$\frac{2\pi}{3}$`, tex`$\frac{5\pi}{6}$`],
          correctIndex: 2,
          explanation: tex`Áp dụng $\arccos(-x) = \pi - \arccos x$: $\arccos\left(-\frac{1}{2}\right) = \pi - \arccos\left(\frac{1}{2}\right) = \pi - \frac{\pi}{3} = \frac{2\pi}{3} \in [0, \pi]$.`
        },
        {
          id: 'q-trig-inv-2',
          question: tex`Giới hạn $\lim_{x \to -\infty} \arctan x$ có giá trị bằng:`,
          options: [tex`$-\infty$`, tex`$0$`, tex`$-\frac{\pi}{2}$`, tex`$-\pi$`],
          correctIndex: 2,
          explanation: tex`Đồ thị $y = \arctan x$ nhận hai đường tiệm cận ngang $y = \frac{\pi}{2}$ (khi $x \to +\infty$) và $y = -\frac{\pi}{2}$ (khi $x \to -\infty$).`
        }
      ]
    },

    // ==================== 10. HÀM HYPERBOLIC ====================
    {
      id: 'pre-trig-hyperbolic',
      kind: 'prerequisite',
      courseId: 'prereq',
      chapterId: 'prereq-ch4-trigonometry',
      order: 10,
      gradeOrigin: 'Giải tích Đại học nhập môn — Hàm số Hyperbolic',
      title: 'Hàm Hyperbolic: sinh x, cosh x, tanh x & Hằng đẳng thức cosh^2(x) - sinh^2(x) = 1',
      shortTitle: 'Hàm Hyperbolic (sinh, cosh, tanh)',
      level: 'nang-cao',
      formulaLatex: tex`\sinh x = \frac{e^x - e^{-x}}{2}, \quad \cosh x = \frac{e^x + e^{-x}}{2}, \quad \tanh x = \frac{\sinh x}{\cosh x} = \frac{e^x - e^{-x}}{e^x + e^{-x}}, \quad \cosh^2 x - \sinh^2 x = 1`,
      conditionsLatex: tex`\forall x \in \mathbb{R}: \quad \cosh x \ge 1 > 0; \quad \sinh 0 = 0, \; \cosh 0 = 1, \; \tanh 0 = 0`,
      plainLanguage: tex`Đừng sợ cái tên "Hyperbolic"! Thực chất $\sinh x$ (đọc là *"sin-hắt"*) và $\cosh x$ (*"cốt-hắt"*) chỉ là **tên viết tắt siêu gọn của hai tổ hợp hàm mũ $e^x$ và $e^{-x}$**:
- $\cosh x = \frac{e^x + e^{-x}}{2}$ là **phần chẵn** (dấu cộng ở giữa, luôn $\ge 1$, đồ thị chính là hình sợi dây cáp võng xuống giữa hai cột điện!).
- $\sinh x = \frac{e^x - e^{-x}}{2}$ là **phần lẻ** (dấu trừ ở giữa, tại $x = 0$ thì $\sinh 0 = 0$).
Điểm khác biệt sống còn duy nhất so với lượng giác thường: trong lượng giác đường tròn là $\cos^2 x + \sin^2 x = 1$, còn trên đường **Hyperbol** ($X^2 - Y^2 = 1$) thì là dấu **TRỪ**: **$\cosh^2 x - \sinh^2 x = 1$**!`,
      miniExampleLatex: tex`\sinh 0 = \frac{e^0 - e^0}{2} = 0, \quad \cosh 0 = \frac{e^0 + e^0}{2} = 1, \quad \cosh x + \sinh x = e^x`,
      miniExampleNote: tex`Thay $x = 0$ vào định nghĩa hàm mũ giúp bạn không bao giờ nhầm giữa $\sinh$ (dấu trừ) và $\cosh$ (dấu cộng)!`,
      variants: [
        {
          title: 'Tổ hợp cộng và trừ ra hàm mũ thuần túy (Tương tự công thức Euler)',
          latex: tex`\cosh x + \sinh x = e^x, \quad \cosh x - \sinh x = e^{-x}`,
          note: tex`Nhân hai vế của hai đẳng thức này với nhau: $(\cosh x + \sinh x)(\cosh x - \sinh x) = e^x \cdot e^{-x} = e^0 = 1 \implies \cosh^2 x - \sinh^2 x = 1$ trong 1 giây!`
        },
        {
          title: 'Tính chẵn lẻ và miền giá trị của sinh, cosh, tanh',
          latex: tex`\cosh(-x) = \cosh x \; (\ge 1), \quad \sinh(-x) = -\sinh x \; (\in \mathbb{R}), \quad \tanh(-x) = -\tanh x \; (\in (-1, 1))`,
          note: tex`Trong Lập trình AI / Deep Learning, hàm kích hoạt $\tanh x$ chính là hàm Hyperbolic này, nén mọi số thực vào khoảng $(-1, 1)$!`
        },
        {
          title: 'Công thức nhân đôi & hạ bậc Hyperbolic',
          latex: tex`\sinh 2x = 2\sinh x\cosh x, \quad \cosh 2x = \cosh^2 x + \sinh^2 x = 2\cosh^2 x - 1 = 1 + 2\sinh^2 x`,
          note: tex`Chú ý $\cosh 2x = \cosh^2 x + \sinh^2 x$ mang dấu **cộng** (ngược với $\cos 2x = \cos^2 x - \sin^2 x$)!`
        }
      ],
      patternRecognition: [
        tex`Tính giới hạn, đạo hàm, khai triển Maclaurin hoặc biến đổi Laplace chứa $\sinh x, \cosh x$ (Phương trình vi phân Toán cao cấp 2).`,
        tex`Đổi biến tích phân chứa căn $\sqrt{x^2 + a^2}$ bằng cách đặt $x = a\sinh t$ để dùng $1 + \sinh^2 t = \cosh^2 t$ phá căn!`,
        tex`Biểu thức có chứa $\frac{e^x + e^{-x}}{2}$ hoặc $\sinh(\ln a), \cosh(\ln a)$: bung thẳng theo định nghĩa hàm mũ $e^x$.`
      ],
      patternKeywords: [
        'ham hyperbolic', 'sinh x', 'cosh x', 'tanh x', 'cosh^2 - sinh^2 = 1', '(e^x - e^-x)/2', '(e^x + e^-x)/2'
      ],
      examTips: [
        tex`Khi quên bất kỳ tính chất nào của $\sinh x, \cosh x$ trong phòng thi, đừng đoán mò theo lượng giác thường! Hãy thay thẳng định nghĩa $\frac{e^x \mp e^{-x}}{2}$ vào — mọi bài toán lập tức biến về đại số hàm mũ $e^x$ quen thuộc!`,
        tex`Nhớ $1 + \sinh^2 x = \cosh^2 x$ và $1 - \tanh^2 x = \frac{1}{\cosh^2 x}$ để tính đạo hàm $(\tanh x)' = \frac{1}{\cosh^2 x}$.`
      ],
      classicMistakes: [
        tex`Viết theo quán tính lượng giác thường $\sinh^2 x + \cosh^2 x = 1$ (SAI! Tổng $\cosh^2 x + \sinh^2 x = \cosh 2x \ge 1$, còn hiệu **$\cosh^2 x - \sinh^2 x = 1$** mới bằng $1$!).`,
        tex`Viết ngược hiệu $\sinh^2 x - \cosh^2 x = 1$ (vì $\cosh x > |\sinh x|$ nên $\cosh^2 x$ luôn lớn hơn, phải lấy **$\cosh^2 x$ đứng trước** trừ đi $\sinh^2 x$!).`
      ],
      prerequisiteIds: ['pre-arith-frac-common', 'pre-arith-frac-muldiv', 'pre-id-diff-squares', 'pre-pow-zero-neg-frac', 'pre-log-def-ln'],
      relatedFormulaIds: ['pre-deriv-trig-inv-hyp', 'pre-lim-infinitesimals-basic'],
      workedExamples: [
        {
          id: 'ex-trig-hyp-1',
          difficulty: 'trung-binh',
          title: 'Tính cosh(ln 3), sinh(ln 3) từ định nghĩa và kiểm chứng hằng đẳng thức Hyperbolic',
          problemStatement: tex`Dựa vào định nghĩa theo hàm mũ, hãy tính giá trị chính xác của $\cosh(\ln 3)$ và $\sinh(\ln 3)$, từ đó kiểm chứng đẳng thức $\cosh^2(\ln 3) - \sinh^2(\ln 3) = 1$.`,
          problemLatex: tex`x = \ln 3 \implies \cosh(\ln 3) = ?, \; \sinh(\ln 3) = ?, \; \cosh^2(\ln 3) - \sinh^2(\ln 3) = 1`,
          goalSummary: 'Thay x = ln 3 vào định nghĩa (e^x ± e^-x)/2, dùng tính chất e^(ln 3) = 3 và e^(-ln 3) = 1/3 để rút gọn rồi tính hiệu hai bình phương.',
          finalAnswerLatex: tex`\cosh(\ln 3) = \frac{5}{3}, \quad \sinh(\ln 3) = \frac{4}{3}, \quad \left(\frac{5}{3}\right)^2 - \left(\frac{4}{3}\right)^2 = 1`,
          steps: [
            {
              stepIndex: 1,
              title: 'Thay x = ln 3 vào định nghĩa hàm cosh x và tách số mũ âm',
              actionTag: 'Bung định nghĩa cosh',
              latex: tex`\cosh(\ln 3) = \hlA{\frac{e^{\ln 3} + e^{-\ln 3}}{2}} = \frac{e^{\ln 3} + \hlR{\frac{1}{e^{\ln 3}}}}{2}`,
              transitionLabel: 'Đề bài xuất phát -> Áp dụng cosh x = (e^x + e^-x)/2',
              explanation: tex`Thay $x = \ln 3$ vào $\cosh x = \frac{e^x + e^{-x}}{2}$, đồng thời dùng quy tắc số mũ âm $e^{-\ln 3} = \frac{1}{e^{\ln 3}}$.`,
              narrationText: 'Bước một, thay x bằng lô-ga-rít tự nhiên của 3 vào định nghĩa hàm cosh, đồng thời đổi e mũ trừ ln 3 thành nghịch đảo 1 phần e mũ ln 3.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-hyperbolic',
                  role: 'primary',
                  whyUsed: 'Định nghĩa hàm cosh x theo hàm mũ cơ số e.',
                  mappings: [
                    { symbolLatex: tex`x`, expressionLatex: tex`\ln 3`, note: 'Đối số của hàm cosh' }
                  ]
                },
                {
                  formulaId: 'pre-pow-zero-neg-frac',
                  role: 'prerequisite',
                  whyUsed: 'Quy tắc mũ âm: a^(-u) = 1 / a^u.',
                  mappings: [
                    { symbolLatex: tex`e^{-\ln 3}`, expressionLatex: tex`\frac{1}{e^{\ln 3}}`, note: 'Đưa mũ âm xuống mẫu' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hàm hyperbolic có đối số là logarit tự nhiên $\ln a$.`,
                whyThisStep: tex`Hàm mũ $e^x$ và $\ln x$ là hai hàm ngược nhau nên khi gặp nhau chúng sẽ tự khử sạch thành số hữu tỉ!`,
                pitfallToAvoid: tex`Tuyệt đối không biến $e^{-\ln 3}$ thành $-e^{\ln 3} = -3$ (dấu trừ trên số mũ là **nghịch đảo**, không phải số âm!).`
              }
            },
            {
              stepIndex: 2,
              title: 'Khử e^(ln 3) = 3 theo định nghĩa logarit tự nhiên',
              actionTag: 'Khử mũ và ln',
              latex: tex`\cosh(\ln 3) = \frac{\hlR{3} + \frac{1}{\hlR{3}}}{2}`,
              transitionLabel: 'Áp dụng e^(ln b) = b với b = 3',
              explanation: tex`Theo định nghĩa logarit tự nhiên cơ số $e$: $e^{\ln 3} = 3$, nên tử số trở thành $3 + \frac{1}{3}$.`,
              narrationText: 'Bước hai, áp dụng hằng đẳng thức cơ bản e mũ ln 3 bằng 3, tử số thu gọn thành 3 cộng 1 phần 3.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-log-def-ln',
                  role: 'prerequisite',
                  whyUsed: 'Tính chất cơ bản của logarit tự nhiên: e^(ln b) = b (b > 0).',
                  mappings: [
                    { symbolLatex: tex`e^{\ln b}`, expressionLatex: tex`e^{\ln 3} = 3`, note: 'b = 3 > 0' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cơ số mũ $e$ đội mũ đúng $\ln(\dots)$.`,
                whyThisStep: tex`Giải phóng số $3$ khỏi mũ và logarit.`,
                pitfallToAvoid: tex`Chỉ được khử thẳng $e^{\ln 3} = 3$ sau khi đã xử lý xong dấu trừ trước $\ln 3$ ở bước 1!`
              }
            },
            {
              stepIndex: 3,
              title: 'Quy đồng tử số và chia cho 2 để tìm cosh(ln 3)',
              actionTag: 'Rút gọn phân số tầng',
              latex: tex`\cosh(\ln 3) = \frac{\hlT{\frac{9 + 1}{3}}}{2} = \frac{\hlT{10}}{3 \cdot 2} = \hlR{\frac{5}{3}}`,
              transitionLabel: 'Tính 3 + 1/3 = 10/3 rồi chia cho 2',
              explanation: tex`Quy đồng trên tử: $3 + \frac{1}{3} = \frac{9 + 1}{3} = \frac{10}{3}$. Chia cho $2$ được $\frac{10}{3 \cdot 2} = \frac{5}{3}$ (lớn hơn $1$, đúng tính chất $\cosh x \ge 1$!).`,
              narrationText: 'Bước ba, quy đồng trên tử 3 cộng 1 phần 3 bằng 10 phần 3, rồi chia cho 2 ở dưới mẫu ta rút gọn được cosh của ln 3 bằng 5 phần 3.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Quy đồng 3 + 1/3 = 10/3.',
                  mappings: [
                    { symbolLatex: tex`3 + \frac{1}{3}`, expressionLatex: tex`\frac{10}{3}`, note: 'Mẫu chung 3' }
                  ]
                },
                {
                  formulaId: 'pre-arith-frac-muldiv',
                  role: 'prerequisite',
                  whyUsed: 'Chia phân số cho 2: (10/3) : 2 = 5/3.',
                  mappings: [
                    { symbolLatex: tex`\frac{10/3}{2}`, expressionLatex: tex`\frac{5}{3}`, note: 'Rút gọn 10 : 2 = 5' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Kết quả $\frac{5}{3} \approx 1.67 \ge 1$.`,
                whyThisStep: tex`Đối chiếu với điều kiện $\cosh x \ge 1$ thấy hoàn toàn hợp lý.`,
                pitfallToAvoid: tex`Khi chia $\frac{10}{3}$ cho $2$, số $2$ nhân xuống mẫu $3$ (hoặc chia vào tử $10$), đừng nhân $2$ lên tử thành $\frac{20}{3}$!`
              }
            },
            {
              stepIndex: 4,
              title: 'Thay x = ln 3 vào định nghĩa hàm sinh x',
              actionTag: 'Bung định nghĩa sinh',
              latex: tex`\sinh(\ln 3) = \hlA{\frac{e^{\ln 3} - e^{-\ln 3}}{2}} = \frac{\hlT{3 - \frac{1}{3}}}{2}`,
              transitionLabel: 'Áp dụng sinh x = (e^x - e^-x)/2 với e^(ln 3) = 3',
              explanation: tex`Thay $x = \ln 3$ vào định nghĩa $\sinh x = \frac{e^x - e^{-x}}{2}$. Với $e^{\ln 3} = 3$ và $e^{-\ln 3} = \frac{1}{3}$, tử số là hiệu $3 - \frac{1}{3}$.`,
              narrationText: 'Bước bốn, áp dụng định nghĩa hàm sinh với dấu trừ ở giữa: sinh của ln 3 bằng 3 trừ 1 phần 3 tất cả chia cho 2.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-hyperbolic',
                  role: 'primary',
                  whyUsed: 'Định nghĩa hàm sinh x theo hiệu hai hàm mũ.',
                  mappings: [
                    { symbolLatex: tex`e^x - e^{-x}`, expressionLatex: tex`3 - \frac{1}{3}`, note: 'x = ln 3' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Định nghĩa của $\sinh x$ giống hệt $\cosh x$, chỉ thay dấu $+$ giữa hai hàm mũ bằng dấu $-$.`,
                whyThisStep: tex`Tận dụng lại ngay hai giá trị $e^{\ln 3} = 3$ và $e^{-\ln 3} = \frac{1}{3}$ đã tính ở trên.`,
                pitfallToAvoid: tex`Chú ý thứ tự $e^x$ đứng trước trừ đi $e^{-x}$ đứng sau.`
              }
            },
            {
              stepIndex: 5,
              title: 'Quy đồng tử số 3 - 1/3 và chia cho 2 để tìm sinh(ln 3)',
              actionTag: 'Rút gọn sinh(ln 3)',
              latex: tex`\sinh(\ln 3) = \frac{\hlT{\frac{9 - 1}{3}}}{2} = \frac{\hlT{8}}{3 \cdot 2} = \hlR{\frac{4}{3}}`,
              transitionLabel: 'Tính 3 - 1/3 = 8/3 rồi chia cho 2',
              explanation: tex`Quy đồng trên tử: $3 - \frac{1}{3} = \frac{9 - 1}{3} = \frac{8}{3}$. Chia cho $2$ thu được $\sinh(\ln 3) = \frac{4}{3}$.`,
              narrationText: 'Bước năm, quy đồng trên tử 3 trừ 1 phần 3 bằng 8 phần 3, chia cho 2 ở mẫu ta thu được sinh của ln 3 bằng 4 phần 3.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Quy đồng 3 - 1/3 = 8/3.',
                  mappings: [
                    { symbolLatex: tex`3 - \frac{1}{3}`, expressionLatex: tex`\frac{8}{3}`, note: '9/3 - 1/3 = 8/3' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Vì $\ln 3 > \ln 1 = 0$ nên $\sinh(\ln 3) = \frac{4}{3} > 0$.`,
                whyThisStep: tex`Hoàn tất cặp giá trị $\cosh(\ln 3) = \frac{5}{3}$ và $\sinh(\ln 3) = \frac{4}{3}$.`,
                pitfallToAvoid: tex`Kiểm tra nhanh tổng $\cosh + \sinh = \frac{5}{3} + \frac{4}{3} = \frac{9}{3} = 3 = e^{\ln 3}$, khớp tuyệt đối!`
              }
            },
            {
              stepIndex: 6,
              title: 'Kiểm chứng hằng đẳng thức cosh^2(ln 3) - sinh^2(ln 3) = 1',
              actionTag: 'Kiểm chứng hệ thức cơ bản',
              latex: tex`\cosh^2(\ln 3) - \sinh^2(\ln 3) = \left(\hlT{\frac{5}{3}}\right)^2 - \left(\hlT{\frac{4}{3}}\right)^2 = \frac{25}{9} - \frac{16}{9} = \frac{9}{9} = \hlR{1}`,
              transitionLabel: 'Thay 5/3 và 4/3 vào hiệu hai bình phương',
              explanation: tex`Bình phương từng phân số: $\left(\frac{5}{3}\right)^2 - \left(\frac{4}{3}\right)^2 = \frac{25 - 16}{9} = \frac{9}{9} = 1$, nghiệm đúng hoàn hảo hằng đẳng thức $\cosh^2 x - \sinh^2 x = 1$!`,
              narrationText: 'Bước sáu, thay vào hiệu hai bình phương: 5 phần 3 bình phương trừ 4 phần 3 bình phương bằng 25 phần 9 trừ 16 phần 9, bằng 9 phần 9, tức đúng bằng 1.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-hyperbolic',
                  role: 'primary',
                  whyUsed: 'Hệ thức cơ bản của hàm Hyperbolic: cosh^2 x - sinh^2 x = 1.',
                  mappings: [
                    { symbolLatex: tex`\cosh x`, expressionLatex: tex`\frac{5}{3}`, note: 'cosh^2 = 25/9' },
                    { symbolLatex: tex`\sinh x`, expressionLatex: tex`\frac{4}{3}`, note: 'sinh^2 = 16/9' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Bộ ba Pythagore $(3, 4, 5)$ xuất hiện dưới dạng $\left(\frac{5}{3}\right)^2 - \left(\frac{4}{3}\right)^2 = 1$!`,
                whyThisStep: tex`Thấy tận mắt vì sao Hyperbolic phải là dấu **trừ** ($\frac{25}{9} - \frac{16}{9} = 1$), còn nếu cộng lại sẽ ra $\frac{41}{9} \neq 1$!`,
                pitfallToAvoid: tex`Nhớ mãi hình ảnh $\left(\frac{5}{3}\right)^2 - \left(\frac{4}{3}\right)^2 = 1$ để không bao giờ viết nhầm thành $\cosh^2 x + \sinh^2 x = 1$!`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'q-trig-hyp-1',
          question: tex`Hệ thức nào sau đây là **đúng** với mọi số thực $x \in \mathbb{R}$?`,
          options: [
            tex`$\cosh^2 x + \sinh^2 x = 1$`,
            tex`$\sinh^2 x - \cosh^2 x = 1$`,
            tex`$\cosh^2 x - \sinh^2 x = 1$`,
            tex`$\cosh x - \sinh x = 1$`
          ],
          correctIndex: 2,
          explanation: tex`Tại $x = 0$, $\cosh 0 = 1$ và $\sinh 0 = 0$, tổng quát $(\cosh x + \sinh x)(\cosh x - \sinh x) = e^x \cdot e^{-x} = 1 \implies \cosh^2 x - \sinh^2 x = 1$.`
        },
        {
          id: 'q-trig-hyp-2',
          question: tex`Tổng $\cosh x + \sinh x$ rút gọn bằng biểu thức nào sau đây?`,
          options: [tex`$e^x$`, tex`$e^{-x}$`, tex`$2e^x$`, tex`$1$`],
          correctIndex: 0,
          explanation: tex`$\cosh x + \sinh x = \frac{e^x + e^{-x}}{2} + \frac{e^x - e^{-x}}{2} = \frac{2e^x}{2} = e^x$.`
        }
      ]
    }
  ];

  if (typeof window !== 'undefined' && window.MathRegistry) {
    window.MathRegistry.registerFormulas(FORMULAS);
  }
})();
