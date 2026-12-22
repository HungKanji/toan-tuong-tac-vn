(function () {
  'use strict';
  const tex = String.raw;

  const FORMULAS = [
    // ==================== 1. TÍCH PHÂN ĐƯỜNG LOẠI 1 ====================
    {
      id: 'tcc2-ch5-line-integral-type1',
      kind: 'main',
      courseId: 'tcc2',
      chapterId: 'tcc2-ch5-line-surface-integrals',
      order: 1,
      title: 'Tích phân đường loại 1 (Tích phân theo độ dài cung)',
      shortTitle: 'TP đường loại 1 (ds)',
      universityTopic: 'Toán cao cấp 2 — Tích phân đường, mặt & Lý thuyết trường',
      level: 'co-ban',
      formulaLatex: tex`\int_C f(x,y)\,ds = \int_\alpha^\beta f\big(x(t), y(t)\big)\sqrt{\big[x'(t)\big]^2 + \big[y'(t)\big]^2}\,dt \quad (\alpha < \beta)`,
      conditionsLatex: tex`C: \begin{cases} x = x(t) \\ y = y(t) \end{cases} \text{ trơn từng khúc trên } [\alpha, \beta], \quad f(x,y) \text{ liên tục trên } C, \quad \text{cận luôn xếp } \alpha < \beta`,
      plainLanguage: tex`Hãy tưởng tượng cung đường cong $C$ như một sợi dây kim loại uốn lượn trên mặt bàn, và $f(x,y)$ là mật độ khối lượng (nặng hay nhẹ) tại từng điểm trên sợi dây đó. Tích phân đường loại 1 chính là tổng khối lượng của cả sợi dây. Vì khối lượng sợi dây không hề thay đổi dù bạn đo từ đầu A sang đầu B hay từ B về A, tích phân đường loại 1 KHÔNG phụ thuộc vào hướng đi và cận tích phân luôn đặt cận bé ở dưới, cận lớn ở trên!`,
      miniExampleLatex: tex`C: y = 2x \;(0 \le x \le 1) \implies ds = \sqrt{1 + 2^2}\,dx = \sqrt{5}\,dx \implies \int_C x\,ds = \int_0^1 x\sqrt{5}\,dx = \frac{\sqrt{5}}{2}`,
      miniExampleNote: tex`Với đường Đề-các $y = 2x$, đạo hàm $y' = 2$ nên vi phân độ dài cung $ds = \sqrt{1 + (y')^2}\,dx = \sqrt{5}\,dx$.`,
      variants: [
        {
          title: 'Đường cong cho trong tọa độ Đề-các y = y(x)',
          latex: tex`\int_C f(x,y)\,ds = \int_a^b f\big(x, y(x)\big)\sqrt{1 + \big[y'(x)\big]^2}\,dx \quad (a < b)`,
          note: tex`Dùng khi đường cong là đồ thị hàm số $y = y(x)$. Tương tự nếu $x = x(y)$ với $c \le y \le d$ thì $ds = \sqrt{1 + [x'(y)]^2}\,dy$.`
        },
        {
          title: 'Đường cong cho trong tọa độ cực r = r(φ)',
          latex: tex`\int_C f(x,y)\,ds = \int_\alpha^\beta f\big(r\cos\varphi, r\sin\varphi\big)\sqrt{\big[r(\varphi)\big]^2 + \big[r'(\varphi)\big]^2}\,d\varphi \quad (\alpha < \beta)`,
          note: tex`Rất mạnh cho đường xoắn ốc hoặc đường cardioid $r = a(1 + \cos\varphi)$. Nếu là đường tròn tâm $O$ bán kính $R$ ($r = R \implies r' = 0$) thì $ds = R\,d\varphi$.`
        },
        {
          title: 'Đường cong trong không gian 3 chiều Oxyz',
          latex: tex`\int_C f(x,y,z)\,ds = \int_\alpha^\beta f\big(x(t), y(t), z(t)\big)\sqrt{\big[x'(t)\big]^2 + \big[y'(t)\big]^2 + \big[z'(t)\big]^2}\,dt`,
          note: tex`Khi $f \equiv 1$, tích phân $\int_C 1\,ds$ chính là chiều dài của đường cong $C$.`
        }
      ],
      patternRecognition: [
        tex`Biểu thức tích phân kết thúc bằng vi phân độ dài cung $ds$ (hoặc $dl$) chứ không phải $dx, dy$.`,
        tex`Đề bài yêu cầu tính khối lượng dây mảnh không đồng chất có hàm mật độ $\rho(x,y)$ hoặc tính chiều dài cung đường cong.`,
        tex`Đề bài chỉ nói "trên đoạn thẳng AB" hoặc "trên cung tròn C" mà không nhắc tới chiều đi từ đâu đến đâu.`
      ],
      patternKeywords: ['tich phan duong loai 1', 'do dai cung ds', 'khoi luong day', 'sqrt(1 + y\'^2)', 'khong phu thuoc huong'],
      examTips: [
        tex`Luôn nhớ câu thần chú của Loại 1: **"Cận dưới BÉ, cận trên LỚN"** vì $ds > 0$ là độ dài đoạn cung vô hướng!`,
        tex`Nếu gặp đường tròn $x^2 + y^2 = R^2$, hãy tham số hóa ngay $x = R\cos t, y = R\sin t$ để có $ds = R\,dt$ cực gọn, tuyệt đối đừng rút căn $y = \sqrt{R^2 - x^2}$ gây mẫu số bằng $0$.`,
        tex`Được phép thay phương trình của đường cong $C$ trực tiếp vào hàm $f(x,y)$ trước khi tính (ví dụ trên đường tròn $x^2 + y^2 = 4$ thì thay luôn cụm $x^2 + y^2$ trong $f$ bằng $4$).`
      ],
      classicMistakes: [
        tex`Quên nhân phần căn $\sqrt{1 + [y'(x)]^2}$ mà viết nhầm $ds = dx$ (chỉ đúng khi đường đi nằm ngang $y = \text{const} \implies y' = 0$).`,
        tex`Đặt cận dưới lớn hơn cận trên khi đề bài ghi "cung nối từ $A(2,4)$ đến $O(0,0)$" — đó là quy tắc của Loại 2, còn Loại 1 bắt buộc cận chạy từ $0$ đến $2$!`,
        tex`Trong tọa độ cực viết nhầm $ds = \sqrt{1 + (r')^2}\,d\varphi$ thay vì công thức đúng $ds = \sqrt{r^2 + (r')^2}\,d\varphi$.`
      ],
      prerequisiteIds: ['pre-deriv-power-rad', 'pre-trig-fundamental', 'pre-int-basic-table'],
      relatedFormulaIds: ['tcc2-ch5-line-integral-type2', 'tcc2-ch5-surface-integral-type1'],
      workedExamples: [
        {
          id: 'tcc2-ch5-ex-line1-cartesian',
          difficulty: 'de',
          title: 'Tích phân đường loại 1 trên cung Parabol (Đề-các)',
          problemStatement: tex`Tính tích phân đường loại 1 trên cung parabol $y = x^2$ nối từ điểm $O(0,0)$ đến điểm $A(1,1)$:`,
          problemLatex: tex`I = \int_C x\,ds, \quad C: y = x^2 \;(0 \le x \le 1)`,
          goalSummary: tex`Tính vi phân độ dài cung $ds = \sqrt{1 + [y'(x)]^2}\,dx$, đưa về tích phân xác định một biến theo $x$ rồi đổi biến tính nguyên hàm căn thức.`,
          finalAnswerLatex: tex`I = \frac{5\sqrt{5} - 1}{12}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Nhận diện dạng đường cong Đề-các và cận của x',
              actionTag: 'Nhận diện dạng bài',
              latex: tex`I = \int_C \hlT{x}\,\hlA{ds}, \quad C: \hlA{y = x^2} \;\text{ với }\; \hlA{0 \le x \le 1}`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Biểu thức có vi phân $ds$ nên đây là tích phân đường loại 1. Đường cong $C$ đã cho sẵn dưới dạng hàm tường minh $y = x^2$ với hoành độ chạy từ $a = 0$ đến $b = 1$ ($0 < 1$).`,
              narrationText: 'Bước 1. Nhận diện tích phân có vi phân d s nên đây là tích phân đường loại 1. Đường cong C là đồ thị hàm y bằng x bình phương với x chạy từ 0 đến 1.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch5-line-integral-type1',
                  role: 'primary',
                  whyUsed: 'Xác định công thức chuyển tích phân đường loại 1 theo đường cong y = y(x) về tích phân xác định theo x.',
                  mappings: [
                    { symbolLatex: tex`f(x,y)`, expressionLatex: tex`x`, note: 'Hàm dưới dấu tích phân' },
                    { symbolLatex: tex`y(x)`, expressionLatex: tex`x^2`, note: 'Phương trình cung parabol' },
                    { symbolLatex: tex`[a, b]`, expressionLatex: tex`[0, 1]`, note: 'Khoảng biến thiên của x (cận bé dưới, cận lớn trên)' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Có ký hiệu $ds$ ở cuối tích phân và đường cong viết được dưới dạng $y = y(x)$.`,
                whyThisStep: tex`Chọn biến $x$ làm tham số tự nhiên giúp ta không cần đặt thêm tham số phụ $t$.`,
                pitfallToAvoid: tex`Luôn kiểm tra cận dưới phải nhỏ hơn cận trên ($0 < 1$) đối với tích phân đường loại 1.`
              }
            },
            {
              stepIndex: 2,
              title: 'Tính đạo hàm y\'(x) của phương trình đường cong',
              actionTag: 'Tính đạo hàm',
              latex: tex`y(x) = \hlT{x^2} \implies y'(x) = \hlR{2x}`,
              transitionLabel: 'Lấy đạo hàm hai vế theo x',
              explanation: tex`Để lập công thức vi phân cung $ds = \sqrt{1 + [y'(x)]^2}\,dx$, trước hết ta tính đạo hàm của $y = x^2$ theo quy tắc đạo hàm lũy thừa: $(x^2)' = 2x^{2-1} = 2x$.`,
              narrationText: 'Bước 2. Tính đạo hàm của hàm số y bằng x bình phương theo biến x, ta thu được y phẩy bằng 2 x.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-power-rad',
                  role: 'prerequisite',
                  whyUsed: 'Tính đạo hàm của hàm lũy thừa x^2.',
                  mappings: [
                    { symbolLatex: tex`x^\alpha`, expressionLatex: tex`x^2`, note: 'Hàm lũy thừa bậc 2' },
                    { symbolLatex: tex`\alpha x^{\alpha - 1}`, expressionLatex: tex`2x`, note: 'Kết quả đạo hàm' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cần hệ số góc $y'(x)$ để đo độ dốc làm giãn dài đoạn cung $ds$ so với đoạn chiếu $dx$.`,
                whyThisStep: tex`Đường càng dốc ($|y'|$ càng lớn) thì đoạn dây cong $ds$ càng dài hơn hình chiếu $dx$ của nó.`,
                pitfallToAvoid: tex`Đừng nhầm đạo hàm $(x^2)' = 2x$ với nguyên hàm $\frac{x^3}{3}$.`
              }
            },
            {
              stepIndex: 3,
              title: 'Thiết lập biểu thức vi phân độ dài cung ds',
              actionTag: 'Thế vào công thức ds',
              latex: tex`ds = \sqrt{1 + \big[\hlT{y'(x)}\big]^2}\,dx = \sqrt{1 + (\hlA{2x})^2}\,dx = \hlR{\sqrt{1 + 4x^2}\,dx}`,
              transitionLabel: 'Thay y\'(x) = 2x vào công thức ds',
              explanation: tex`Thay $y'(x) = 2x$ vào công thức vi phân cung. Chú ý bình phương cả hệ số $2$ lẫn biến $x$: $(2x)^2 = 2^2 \cdot x^2 = 4x^2$.`,
              narrationText: 'Bước 3. Thay y phẩy bằng 2 x vào công thức vi phân cung d s. Bình phương cả cụm 2 x được 4 x bình phương, suy ra d s bằng căn bậc hai của 1 cộng 4 x bình phương nhân d x.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch5-line-integral-type1',
                  role: 'primary',
                  whyUsed: 'Tính yếu tố độ dài cung ds theo biến Đề-các x.',
                  mappings: [
                    { symbolLatex: tex`y'(x)`, expressionLatex: tex`2x`, note: 'Đạo hàm vừa tính ở bước 2' }
                  ]
                },
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: 'Áp dụng quy tắc lũy thừa của một tích (2x)^2 = 4x^2.',
                  mappings: [
                    { symbolLatex: tex`(ab)^n`, expressionLatex: tex`(2x)^2 = 2^2 x^2 = 4x^2`, note: 'Bình phương cả số 2 và chữ x' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cụm $(2x)^2$ nằm dưới dấu căn bậc hai.`,
                whyThisStep: tex`Chuyển hoàn toàn yếu tố hình học $ds$ sang vi phân đại số $dx$ quen thuộc.`,
                pitfallToAvoid: tex`Lỗi kinh điển: viết $(2x)^2 = 2x^2$ (quên bình phương hệ số $2$) làm sai toàn bộ kết quả phía sau!`
              }
            },
            {
              stepIndex: 4,
              title: 'Chuyển về tích phân xác định một biến theo x',
              actionTag: 'Chuyển tích phân',
              latex: tex`I = \int_0^1 x \cdot \hlR{\sqrt{1 + 4x^2}\,dx}`,
              transitionLabel: 'Thay ds và lắp cận từ 0 đến 1',
              explanation: tex`Thay $ds = \sqrt{1 + 4x^2}\,dx$ và đặt cận từ $x = 0$ đến $x = 1$. Hàm $f(x,y) = x$ không chứa $y$ nên giữ nguyên là $x$.`,
              narrationText: 'Bước 4. Thay d s vào tích phân ban đầu và lắp cận x từ 0 đến 1, ta được tích phân xác định từ 0 đến 1 của x nhân căn bậc hai của 1 cộng 4 x bình phương d x.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch5-line-integral-type1',
                  role: 'primary',
                  whyUsed: 'Hoàn tất bước quy tích phân đường loại 1 về tích phân xác định Giải tích 1.',
                  mappings: [
                    { symbolLatex: tex`\int_a^b`, expressionLatex: tex`\int_0^1`, note: 'Tích phân xác định trên đoạn [0, 1]' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Bên ngoài căn có nhân tử $x\,dx$, bên trong căn là biểu thức bậc hai $1 + 4x^2$.`,
                whyThisStep: tex`Từ đây bài toán Toán cao cấp 2 đã biến thành một bài tích phân cơ bản lớp 12!`,
                pitfallToAvoid: tex`Nếu hàm $f(x,y)$ có chứa chữ $y$, bạn bắt buộc phải thế luôn $y = x^2$ để chỉ còn duy nhất biến $x$.`
              }
            },
            {
              stepIndex: 5,
              title: 'Đổi biến đặt u bằng biểu thức trong căn và đổi cận',
              actionTag: 'Đổi biến số',
              latex: tex`\text{Đặt } \hlM{u = 1 + 4x^2} \implies du = 8x\,dx \implies \hlT{x\,dx} = \hlR{\frac{1}{8}\,du}; \quad \begin{cases} x = 0 \implies u = \hlR{1} \\ x = 1 \implies u = \hlR{5} \end{cases}`,
              transitionLabel: 'Đặt ẩn phụ u = 1 + 4x²',
              explanation: tex`Vì đạo hàm của $1 + 4x^2$ là $8x$, xuất hiện khớp với nhân tử $x\,dx$ bên ngoài căn, ta đặt $u = 1 + 4x^2$. Chia hai vế của $du = 8x\,dx$ cho $8$ được $x\,dx = \frac{1}{8}\,du$, đồng thời đổi cận: $x=0 \implies u = 1 + 4(0)^2 = 1$; $x=1 \implies u = 1 + 4(1)^2 = 5$.`,
              narrationText: 'Bước 5. Đặt u bằng 1 cộng 4 x bình phương, suy ra d u bằng 8 x d x, hay x d x bằng 1 phần 8 d u. Đổi cận: tại x bằng 0 thì u bằng 1, tại x bằng 1 thì u bằng 5.',
              durationMs: 5000,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-power-rad',
                  role: 'prerequisite',
                  whyUsed: 'Tính vi phân du = (1 + 4x^2)\' dx = 8x dx.',
                  mappings: [
                    { symbolLatex: tex`(4x^2)'`, expressionLatex: tex`8x`, note: 'Đạo hàm bậc hai sinh ra bậc nhất' }
                  ]
                },
                {
                  formulaId: 'pre-alg-transpose',
                  role: 'prerequisite',
                  whyUsed: 'Chia hai vế cho 8 để rút cụm x dx = (1/8) du.',
                  mappings: [
                    { symbolLatex: tex`8 \cdot (x\,dx) = du`, expressionLatex: tex`x\,dx = \frac{1}{8}du`, note: 'Chia 8 sang vế phải' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex` Bậc ngoài căn ($x^1$) thấp hơn bậc trong căn ($x^2$) đúng $1$ đơn vị — dấu hiệu vàng để đặt $u$ bằng biểu thức trong căn!`,
                whyThisStep: tex`Biến căn thức phức tạp $\sqrt{1 + 4x^2}$ thành căn đơn giản $\sqrt{u} = u^{1/2}$.`,
                pitfallToAvoid: tex`Đổi biến trong tích phân xác định mà QUÊN ĐỔI CẬN (vẫn giữ cận $0$ và $1$ cho biến $u$) là lỗi mất sạch điểm câu này!`
              }
            },
            {
              stepIndex: 6,
              title: 'Thay biến u và chuyển căn bậc hai sang số mũ phân số',
              actionTag: 'Biến đổi lũy thừa',
              latex: tex`I = \int_1^5 \sqrt{\hlM{u}} \cdot \hlM{\frac{1}{8}\,du} = \frac{1}{8}\int_1^5 \hlT{\sqrt{u}}\,du = \frac{1}{8}\int_1^5 \hlR{u^{1/2}}\,du`,
              transitionLabel: 'Đưa 1/8 ra ngoài và đổi căn sang mũ 1/2',
              explanation: tex`Đưa hằng số $\frac{1}{8}$ ra ngoài dấu tích phân và viết $\sqrt{u} = u^{1/2}$ để áp dụng công thức nguyên hàm lũy thừa $\int u^\alpha\,du$.`,
              narrationText: 'Bước 6. Thay vào tích phân theo biến u với cận mới từ 1 đến 5. Đưa hệ số 1 phần 8 ra ngoài và viết căn bậc hai của u thành u mũ 1 phần 2.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-zero-neg-frac',
                  role: 'prerequisite',
                  whyUsed: 'Đổi căn bậc hai thành lũy thừa với số mũ phân số 1/2.',
                  mappings: [
                    { symbolLatex: tex`\sqrt[n]{a^m}`, expressionLatex: tex`\sqrt{u} = u^{1/2}`, note: 'Căn bậc 2 ứng với mũ 1/2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Gặp nguyên hàm chứa $\sqrt{u}$ hoặc $\sqrt[n]{u^m}$.`,
                whyThisStep: tex`Bảng nguyên hàm không cần nhớ công thức riêng cho $\sqrt{u}$, chỉ cần đổi về $u^{1/2}$ là dùng chung một công thức lũy thừa.`,
                pitfallToAvoid: tex`Nhớ $\sqrt{u} = u^{1/2}$ chứ không phải $u^2$ hay $u^{-1/2}$ (vì căn nằm trên tử số).`
              }
            },
            {
              stepIndex: 7,
              title: 'Tính nguyên hàm lũy thừa và rút gọn hệ số phân số',
              actionTag: 'Lấy nguyên hàm',
              latex: tex`I = \frac{1}{8} \cdot \left[\hlA{\frac{u^{1/2 + 1}}{\frac{1}{2} + 1}}\right]_1^5 = \frac{1}{8} \cdot \left[\frac{u^{3/2}}{\frac{3}{2}}\right]_1^5 = \frac{1}{8} \cdot \hlT{\frac{2}{3}}\left[u^{3/2}\right]_1^5 = \hlR{\frac{1}{12}}\Big[u\sqrt{u}\Big]_1^5`,
              transitionLabel: 'Cộng số mũ thêm 1 và nhân nghịch đảo 2/3',
              explanation: tex`Áp dụng $\int u^{1/2}\,du = \frac{u^{3/2}}{3/2}$. Chia cho $\frac{3}{2}$ là nhân nghịch đảo với $\frac{2}{3}$. Nhân hai phân số $\frac{1}{8} \cdot \frac{2}{3} = \frac{2}{24} = \frac{1}{12}$, và viết lại $u^{3/2} = u^1 \cdot u^{1/2} = u\sqrt{u}$ để dễ thay số.`,
              narrationText: 'Bước 7. Lấy nguyên hàm của u mũ 1 phần 2 được u mũ 3 phần 2 chia cho 3 phần 2, tức là nhân với 2 phần 3. Rút gọn 1 phần 8 nhân 2 phần 3 được 1 phần 12, và viết u mũ 3 phần 2 thành u nhân căn u.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Công thức nguyên hàm cơ bản của hàm lũy thừa u^alpha.',
                  mappings: [
                    { symbolLatex: tex`\alpha`, expressionLatex: tex`\frac{1}{2}`, note: 'Số mũ lũy thừa' },
                    { symbolLatex: tex`\frac{u^{\alpha + 1}}{\alpha + 1}`, expressionLatex: tex`\frac{u^{3/2}}{3/2}`, note: 'Tăng mũ thêm 1 rồi chia cho mũ mới' }
                  ]
                },
                {
                  formulaId: 'pre-arith-frac-muldiv',
                  role: 'prerequisite',
                  whyUsed: 'Chia cho phân số 3/2 bằng nhân nghịch đảo 2/3 và rút gọn 2/24 = 1/12.',
                  mappings: [
                    { symbolLatex: tex`\frac{1}{3/2}`, expressionLatex: tex`\frac{2}{3}`, note: 'Nghịch đảo mẫu số phân số' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Biểu thức tầng phân số $\frac{u^{3/2}}{3/2}$ và lũy thừa $u^{3/2}$.`,
                whyThisStep: tex`Đổi ngược $u^{3/2} = u\sqrt{u}$ giúp khi thay số $u=5$ ta nhẩm ra ngay $5\sqrt{5}$ không cần bấm máy tính rườm rà.`,
                pitfallToAvoid: tex`Cẩn thận khi chia cho $\frac{3}{2}$: lật ngược thành nhân $\frac{2}{3}$ chứ đừng nhân nhầm $\frac{3}{2}$!`
              }
            },
            {
              stepIndex: 8,
              title: 'Thay cận trên u = 5 và cận dưới u = 1 để ra đáp số',
              actionTag: 'Thay cận Newton-Leibniz',
              latex: tex`I = \frac{1}{12}\Big(\hlT{5\sqrt{5}} - \hlT{1\sqrt{1}}\Big) = \hlR{\frac{5\sqrt{5} - 1}{12}}`,
              transitionLabel: 'Lấy giá trị tại u = 5 trừ giá trị tại u = 1',
              explanation: tex`Thay cận trên $u = 5$ được $5\sqrt{5}$, trừ đi cận dưới $u = 1$ được $1\sqrt{1} = 1$. Kết quả chính xác cuối cùng là $\frac{5\sqrt{5} - 1}{12}$.`,
              narrationText: 'Bước 8. Thay cận trên u bằng 5 và cận dưới u bằng 1 vào biểu thức, ta được 1 phần 12 nhân mở ngoặc 5 căn 5 trừ 1 đóng ngoặc. Kết quả cuối cùng là 5 căn 5 trừ 1 tất cả chia cho 12.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-rad-nth-rules',
                  role: 'prerequisite',
                  whyUsed: 'Tính căn bậc hai tại cận dưới sqrt(1) = 1.',
                  mappings: [
                    { symbolLatex: tex`\sqrt{1}`, expressionLatex: tex`1`, note: 'Căn bậc hai của 1 bằng 1' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cận dưới là $u = 1$ (khác $0$!).`,
                whyThisStep: tex`Hoàn tất công thức Newton-Leibniz $F(5) - F(1)$.`,
                pitfallToAvoid: tex`Nhiều sinh viên quen tay thấy cận dưới tưởng bằng $0$ nên bỏ quên số $-1$ ở tử số!`
              }
            }
          ]
        },
        {
          id: 'tcc2-ch5-ex-line1-circle-param',
          difficulty: 'trung-binh',
          title: 'Tích phân đường loại 1 trên cung tròn bằng tham số hóa lượng giác',
          problemStatement: tex`Tính tích phân đường loại 1 với $C$ là phần đường tròn $x^2 + y^2 = 4$ nằm trong góc phần tư thứ nhất ($x \ge 0, y \ge 0$):`,
          problemLatex: tex`I = \int_C (x + y)\,ds, \quad C: x^2 + y^2 = 4 \;(x \ge 0,\; y \ge 0)`,
          goalSummary: tex`Tham số hóa cung tròn bán kính $R = 2$ bằng $x = 2\cos t, y = 2\sin t$ với $t \in [0, \pi/2]$, rút gọn $ds = 2\,dt$ nhờ hằng đẳng thức lượng giác rồi tính tích phân.`,
          finalAnswerLatex: tex`I = 8`,
          steps: [
            {
              stepIndex: 1,
              title: 'Tham số hóa cung tròn bán kính R = 2 trên góc phần tư thứ nhất',
              actionTag: 'Tham số hóa',
              latex: tex`C: x^2 + y^2 = \hlT{2^2} \;(x, y \ge 0) \implies \begin{cases} x(t) = \hlR{2\cos t} \\ y(t) = \hlR{2\sin t} \end{cases} \;\text{ với }\; \hlR{0 \le t \le \frac{\pi}{2}}`,
              transitionLabel: 'Đề bài xuất phát & đặt tham số lượng giác',
              explanation: tex`Phương trình $x^2 + y^2 = 4 = 2^2$ là đường tròn tâm $O(0,0)$ bán kính $R = 2$. Điều kiện $x \ge 0, y \ge 0$ giới hạn cung nằm ở góc phần tư thứ nhất, nên góc $t$ quét từ $0$ đến $\frac{\pi}{2}$.`,
              narrationText: 'Bước 1. Đường tròn x bình cộng y bình bằng 4 có tâm tại gốc tọa độ và bán kính bằng 2. Trong góc phần tư thứ nhất nơi x và y đều không âm, ta tham số hóa x bằng 2 cos t, y bằng 2 sin t với góc t chạy từ 0 đến pi chia 2.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch5-line-integral-type1',
                  role: 'primary',
                  whyUsed: 'Đưa đường cong ẩn x^2 + y^2 = 4 về dạng tham số x(t), y(t).',
                  mappings: [
                    { symbolLatex: tex`x(t), y(t)`, expressionLatex: tex`2\cos t, 2\sin t`, note: 'Tham số hóa đường tròn bán kính 2' },
                    { symbolLatex: tex`[\alpha, \beta]`, expressionLatex: tex`\left[0, \frac{\pi}{2}\right]`, note: 'Góc phần tư thứ nhất' }
                  ]
                },
                {
                  formulaId: 'pre-trig-special-angles',
                  role: 'prerequisite',
                  whyUsed: 'Xác định miền góc radian của góc phần tư thứ nhất [0, pi/2].',
                  mappings: [
                    { symbolLatex: tex`0^\circ \to 90^\circ`, expressionLatex: tex`0 \to \frac{\pi}{2}`, note: 'Đổi góc vuông sang radian' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Thấy $x^2 + y^2 = R^2$ là lập tức nghĩ ngay đến cặp tham số $x = R\cos t, y = R\sin t$.`,
                whyThisStep: tex`Tránh việc rút $y = \sqrt{4 - x^2}$ dẫn đến đạo hàm phân thức có căn ở mẫu rất phức tạp.`,
                pitfallToAvoid: tex`Đừng nhầm bán kính $R = \sqrt{4} = 2$ thành $R = 4$!`
              }
            },
            {
              stepIndex: 2,
              title: 'Tính các đạo hàm x\'(t) và y\'(t)',
              actionTag: 'Tính đạo hàm',
              latex: tex`\begin{cases} x'(t) = (2\cos t)' = \hlR{-2\sin t} \\ y'(t) = (2\sin t)' = \hlR{2\cos t} \end{cases}`,
              transitionLabel: 'Đạo hàm x(t) và y(t) theo t',
              explanation: tex`Áp dụng bảng đạo hàm lượng giác cơ bản: $(\cos t)' = -\sin t$ và $(\sin t)' = \cos t$.`,
              narrationText: 'Bước 2. Lấy đạo hàm theo biến t: đạo hàm của 2 cos t bằng âm 2 sin t, và đạo hàm của 2 sin t bằng 2 cos t.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-trig-inv-hyp',
                  role: 'prerequisite',
                  whyUsed: 'Đạo hàm của hàm cos t và sin t.',
                  mappings: [
                    { symbolLatex: tex`(\cos t)'`, expressionLatex: tex`-\sin t`, note: 'Đạo hàm của cos có dấu trừ' },
                    { symbolLatex: tex`(\sin t)'`, expressionLatex: tex`\cos t`, note: 'Đạo hàm của sin mang dấu cộng' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cần $x'(t)$ và $y'(t)$ để lắp vào tổng bình phương $[x'(t)]^2 + [y'(t)]^2$.`,
                whyThisStep: tex`Chuẩn bị hai thành phần vận tốc theo phương ngang và phương đứng.`,
                pitfallToAvoid: tex`Dù quên dấu trừ của $-\sin t$ thì khi bình phương vẫn dương, nhưng tập thói quen viết đúng dấu ngay từ đầu để sang Tích phân loại 2 không bị sai!`
              }
            },
            {
              stepIndex: 3,
              title: 'Tính tổng bình phương đạo hàm và rút gọn bằng hằng đẳng thức lượng giác',
              actionTag: 'Rút gọn lượng giác',
              latex: tex`\big[x'(t)\big]^2 + \big[y'(t)\big]^2 = (\hlT{-2\sin t})^2 + (\hlT{2\cos t})^2 = 4\sin^2 t + 4\cos^2 t = 4\big(\hlA{\sin^2 t + \cos^2 t}\big) = 4 \cdot 1 = \hlR{4}`,
              transitionLabel: 'Bình phương, đặt nhân tử chung 4 và dùng sin²t + cos²t = 1',
              explanation: tex`Ta có $(-2\sin t)^2 = 4\sin^2 t$ và $(2\cos t)^2 = 4\cos^2 t$. Đặt $4$ làm nhân tử chung, bên trong còn hằng đẳng thức lượng giác cơ bản $\sin^2 t + \cos^2 t = 1$, nên tổng gọn sạch thành $4$.`,
              narrationText: 'Bước 3. Tính tổng bình phương hai đạo hàm: âm 2 sin t tất cả bình cộng 2 cos t tất cả bình bằng 4 sin bình t cộng 4 cos bình t. Đặt 4 ra ngoài, bên trong là sin bình cộng cos bình bằng 1, kết quả rút gọn còn đúng bằng 4.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Đặt nhân tử chung 4 ra ngoài tổng.',
                  mappings: [
                    { symbolLatex: tex`ab + ac = a(b + c)`, expressionLatex: tex`4\sin^2 t + 4\cos^2 t = 4(\sin^2 t + \cos^2 t)`, note: 'Đặt 4 làm nhân tử chung' }
                  ]
                },
                {
                  formulaId: 'pre-trig-fundamental',
                  role: 'prerequisite',
                  whyUsed: 'Hằng đẳng thức lượng giác cơ bản sin^2 t + cos^2 t = 1.',
                  mappings: [
                    { symbolLatex: tex`\sin^2 x + \cos^2 x`, expressionLatex: tex`\sin^2 t + \cos^2 t = 1`, note: 'Triệt tiêu toàn bộ sin, cos' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cặp $R^2\sin^2 t + R^2\cos^2 t$ luôn gom lại thành hằng số $R^2$.`,
                whyThisStep: tex`Đây chính là phép màu của tham số hóa đường tròn: làm biến mất hoàn toàn căn thức!`,
                pitfallToAvoid: tex`Khi bình phương dấu âm: $(-2)^2 = +4$ chứ không phải $-4$.`
              }
            },
            {
              stepIndex: 4,
              title: 'Suy ra vi phân độ dài cung ds và thế vào tích phân',
              actionTag: 'Thế vào tích phân',
              latex: tex`ds = \sqrt{\hlT{4}}\,dt = \hlA{2\,dt} \implies I = \int_0^{\pi/2} \big(\hlT{2\cos t + 2\sin t}\big) \cdot \hlA{2\,dt}`,
              transitionLabel: 'Khai căn √4 = 2 và thay x, y, ds theo t',
              explanation: tex`Từ tổng bình phương bằng $4$, ta có $ds = \sqrt{4}\,dt = 2\,dt$ (đúng bằng $R\,dt$). Thay đồng thời $x = 2\cos t$, $y = 2\sin t$ và $ds = 2\,dt$ vào tích phân ban đầu với cận $t \in [0, \pi/2]$.`,
              narrationText: 'Bước 4. Khai căn bậc hai của 4 được d s bằng 2 d t. Thay x bằng 2 cos t, y bằng 2 sin t và d s bằng 2 d t vào tích phân với cận từ 0 đến pi chia 2.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch5-line-integral-type1',
                  role: 'primary',
                  whyUsed: 'Chuyển tích phân đường loại 1 tham số về tích phân xác định theo t.',
                  mappings: [
                    { symbolLatex: tex`f(x(t), y(t))`, expressionLatex: tex`2\cos t + 2\sin t`, note: 'Thế x, y vào hàm x + y' },
                    { symbolLatex: tex`ds`, expressionLatex: tex`2\,dt`, note: 'Vi phân cung tròn bán kính 2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Có hai số $2$ xuất hiện: một số $2$ từ $(x + y) = 2(\cos t + \sin t)$, và một số $2$ từ $ds = 2\,dt$.`,
                whyThisStep: tex`Gom hết các biến về duy nhất tham số góc $t$.`,
                pitfallToAvoid: tex`Rất nhiều bạn chỉ thay $x, y$ mà quên nhân thêm số $2$ của $ds = 2\,dt$, làm kết quả bị thiếu một nửa!`
              }
            },
            {
              stepIndex: 5,
              title: 'Đặt nhân tử chung và đưa hằng số 4 ra ngoài tích phân',
              actionTag: 'Rút gọn hệ số',
              latex: tex`I = \int_0^{\pi/2} \hlT{2}(\cos t + \sin t) \cdot \hlT{2}\,dt = \hlR{4}\int_0^{\pi/2} (\cos t + \sin t)\,dt`,
              transitionLabel: 'Nhân 2 × 2 = 4 đưa ra trước dấu tích phân',
              explanation: tex`Đặt nhân tử chung $2$ từ $(2\cos t + 2\sin t)$, nhân với $2$ của $2\,dt$ được $4$, rồi đưa hằng số $4$ ra ngoài dấu tích phân.`,
              narrationText: 'Bước 5. Đặt nhân tử chung 2 từ biểu thức trong ngoặc rồi nhân với 2 ở ngoài được 4, đưa hằng số 4 ra trước dấu tích phân.',
              durationMs: 3700,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Đặt nhân tử chung 2 ra khỏi tổng 2 cos t + 2 sin t.',
                  mappings: [
                    { symbolLatex: tex`2\cos t + 2\sin t`, expressionLatex: tex`2(\cos t + \sin t)`, note: 'Đặt 2 ra ngoài' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Các hệ số hằng số nhân rải rác bên trong tích phân.`,
                whyThisStep: tex`Đưa sạch hằng số ra ngoài giúp phần lấy nguyên hàm và thay cận bên trong nhẹ nhàng, ít nhầm dấu.`,
                pitfallToAvoid: tex`Nhớ nhân $2 \times 2 = 4$, đừng gộp nhầm hai số $2$ thành một số $2$ duy nhất.`
              }
            },
            {
              stepIndex: 6,
              title: 'Tính nguyên hàm của cos t và sin t',
              actionTag: 'Lấy nguyên hàm',
              latex: tex`I = 4\Big[\hlR{\sin t - \cos t}\Big]_0^{\pi/2}`,
              transitionLabel: 'Áp dụng bảng nguyên hàm lượng giác',
              explanation: tex`Nguyên hàm của $\cos t$ là $\sin t$, còn nguyên hàm của $\sin t$ là $-\cos t$ (chú ý dấu trừ!).`,
              narrationText: 'Bước 6. Lấy nguyên hàm từng số hạng: nguyên hàm của cos t là sin t, nguyên hàm của sin t là trừ cos t.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Tra bảng nguyên hàm cơ bản của hàm lượng giác.',
                  mappings: [
                    { symbolLatex: tex`\int \cos t\,dt`, expressionLatex: tex`\sin t`, note: 'Nguyên hàm của cos là +sin' },
                    { symbolLatex: tex`\int \sin t\,dt`, expressionLatex: tex`-\cos t`, note: 'Nguyên hàm của sin là -cos' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Phân biệt dấu giữa đạo hàm và nguyên hàm của $\sin, \cos$.`,
                whyThisStep: tex`Kiểm tra ngược bằng đạo hàm: $(\sin t - \cos t)' = \cos t - (-\sin t) = \cos t + \sin t$ (khớp 100%!).`,
                pitfallToAvoid: tex`Đừng nhầm dấu giữa đạo hàm và nguyên hàm mà viết thành $-\sin t + \cos t$.`
              }
            },
            {
              stepIndex: 7,
              title: 'Thay cận trên π/2 và cận dưới 0 bằng bảng góc đặc biệt',
              actionTag: 'Thay cận lượng giác',
              latex: tex`I = 4\left[\left(\hlA{\sin\frac{\pi}{2}} - \hlA{\cos\frac{\pi}{2}}\right) - \Big(\hlA{\sin 0} - \hlA{\cos 0}\Big)\right] = 4\Big[(1 - 0) - (0 - 1)\Big]`,
              transitionLabel: 'Tra giá trị lượng giác tại π/2 và 0',
              explanation: tex`Thay cận trên $t = \frac{\pi}{2}$: $\sin\frac{\pi}{2} = 1, \cos\frac{\pi}{2} = 0$. Trừ đi giá trị tại cận dưới $t = 0$: $\sin 0 = 0, \cos 0 = 1$. Bọc ngoặc tròn cẩn thận cho cả hai cụm!`,
              narrationText: 'Bước 7. Thay cận trên pi chia 2 được mở ngoặc sin pi chia 2 trừ cos pi chia 2 đóng ngoặc, bằng 1 trừ 0. Trừ đi giá trị tại cận dưới 0 là mở ngoặc sin 0 trừ cos 0 đóng ngoặc, bằng 0 trừ 1.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-special-angles',
                  role: 'prerequisite',
                  whyUsed: 'Tra giá trị sin, cos tại góc đặc biệt 0 và pi/2.',
                  mappings: [
                    { symbolLatex: tex`\sin(\pi/2), \cos(\pi/2)`, expressionLatex: tex`1, 0`, note: 'Giá trị tại 90 độ' },
                    { symbolLatex: tex`\sin 0, \cos 0`, expressionLatex: tex`0, 1`, note: 'Giá trị tại 0 độ' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hàm $\cos 0 = 1 \ne 0$ xuất hiện ở cận dưới!`,
                whyThisStep: tex`Cận dưới $t = 0$ không hề làm biểu thức triệt tiêu vì có $\cos 0 = 1$.`,
                pitfallToAvoid: tex`Sai lầm chết người: thấy cận dưới $t = 0$ liền gạch bỏ luôn cụm cận dưới, mất đi lượng $-(-1) = +1$!`
              }
            },
            {
              stepIndex: 8,
              title: 'Phá ngoặc trước dấu trừ và tính kết quả cuối cùng',
              actionTag: 'Rút gọn kết quả',
              latex: tex`I = 4\big(1 - (\hlM{-1})\big) = 4(1 \hlR{+ 1}) = 4 \cdot 2 = \hlR{8}`,
              transitionLabel: 'Đổi dấu trừ của âm 1 thành cộng 1',
              explanation: tex`Bên trong ngoặc vuông là $1 - (-1) = 1 + 1 = 2$. Nhân với $4$ bên ngoài ta thu được đáp số $I = 8$.`,
              narrationText: 'Bước 8. Phá ngoặc trước dấu trừ: 1 trừ đi âm 1 bằng 1 cộng 1 bằng 2. Nhân với 4 ở ngoài ta thu được đáp số cuối cùng I bằng 8.',
              durationMs: 3600,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Quy tắc phá ngoặc có dấu trừ đằng trước: -(-1) = +1.',
                  mappings: [
                    { symbolLatex: tex`a - (-b)`, expressionLatex: tex`1 - (-1) = 1 + 1`, note: 'Trừ số âm thành cộng số dương' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hai dấu trừ liên tiếp $1 - (-1)$.`,
                whyThisStep: tex`Kết quả $I = 8 > 0$ hoàn toàn hợp lý vì trên góc phần tư thứ nhất $x \ge 0, y \ge 0$ và $ds > 0$ nên tích phân dương.`,
                pitfallToAvoid: tex`Nếu tính ra $I = 0$ ở bài này thì chắc chắn bạn đã phá ngoặc sai dấu ở bước cuối!`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc2-ch5-q-line1-1',
          question: tex`Khi tính tích phân đường loại 1 $\int_C f(x,y)\,ds$ dọc theo đường cong $y = y(x)$ nối từ điểm $A(3, 9)$ về điểm $O(0, 0)$, ta thiết lập tích phân xác định nào sau đây?`,
          options: [
            tex`\int_0^3 f\big(x, y(x)\big)\sqrt{1 + [y'(x)]^2}\,dx`,
            tex`\int_3^0 f\big(x, y(x)\big)\sqrt{1 + [y'(x)]^2}\,dx`,
            tex`\int_0^3 f\big(x, y(x)\big)\,dx`,
            tex`-\int_0^3 f\big(x, y(x)\big)\sqrt{1 + [y'(x)]^2}\,dx`
          ],
          correctIndex: 0,
          explanation: tex`Tích phân đường loại 1 (theo $ds$) KHÔNG phụ thuộc vào hướng đi trên cung đường cong, do đó cận tích phân luôn xếp từ cận bé ($0$) ở dưới đến cận lớn ($3$) ở trên và không đổi dấu!`
        },
        {
          id: 'tcc2-ch5-q-line1-2',
          question: tex`Cho đường cong $C$ trong tọa độ cực có phương trình $r = 3\varphi$ ($0 \le \varphi \le \pi$). Vi phân độ dài cung $ds$ trên $C$ bằng:`,
          options: [
            tex`\sqrt{9\varphi^2 + 9}\,d\varphi`,
            tex`\sqrt{1 + 9}\,d\varphi`,
            tex`3\,d\varphi`,
            tex`\sqrt{3\varphi + 3}\,d\varphi`
          ],
          correctIndex: 0,
          explanation: tex`Trong tọa độ cực, $ds = \sqrt{r^2 + (r')^2}\,d\varphi$. Với $r = 3\varphi \implies r' = 3$, ta có $ds = \sqrt{(3\varphi)^2 + 3^2}\,d\varphi = \sqrt{9\varphi^2 + 9}\,d\varphi$.`
        }
      ]
    },

    // ==================== 2. TÍCH PHÂN ĐƯỜNG LOẠI 2 ====================
    {
      id: 'tcc2-ch5-line-integral-type2',
      kind: 'main',
      courseId: 'tcc2',
      chapterId: 'tcc2-ch5-line-surface-integrals',
      order: 2,
      title: 'Tích phân đường loại 2 (Tích phân theo tọa độ — Công của lực)',
      shortTitle: 'TP đường loại 2 (Pdx + Qdy)',
      universityTopic: 'Toán cao cấp 2 — Tích phân đường, mặt & Lý thuyết trường',
      level: 'co-ban',
      formulaLatex: tex`\int_{\widehat{AB}} P(x,y)\,dx + Q(x,y)\,dy = \int_{t_A}^{t_B} \Big[P\big(x(t),y(t)\big)x'(t) + Q\big(x(t),y(t)\big)y'(t)\Big]\,dt`,
      conditionsLatex: tex`\widehat{AB}: \begin{cases} x = x(t) \\ y = y(t) \end{cases} \text{ đi từ điểm đầu } A\big(x(t_A), y(t_A)\big) \text{ đến điểm cuối } B\big(x(t_B), y(t_B)\big) \text{ (cận dưới } t_A \text{ có thể lớn hơn } t_B\text{!)}`,
      plainLanguage: tex`Nếu Tích phân đường loại 1 là cân khối lượng sợi dây, thì Tích phân đường loại 2 chính là tính CÔNG CỦA LỰC GIÓ $\vec{F} = (P, Q)$ khi bạn đạp xe dọc theo con đường từ điểm $A$ đến điểm $B$. Nếu bạn đạp thuận chiều gió thì công dương, còn quay xe đạp ngược từ $B$ về $A$ thì ngược gió nên công đổi dấu thành âm! Vì vậy ở Loại 2, HƯỚNG ĐƯỜNG ĐI quyết định dấu: điểm xuất phát luôn đặt ở cận dưới, điểm đích luôn đặt ở cận trên (dù số ở dưới có lớn hơn số ở trên)!`,
      miniExampleLatex: tex`\widehat{AB}: y = x^2 \text{ từ } A(1,1) \to B(0,0) \implies \int_{\widehat{AB}} y\,dx = \int_1^0 x^2\,dx = -\frac{1}{3}`,
      miniExampleNote: tex`Đi từ $A(1,1)$ về $B(0,0)$ nên cận dưới là $x_A = 1$ và cận trên là $x_B = 0$, làm kết quả mang dấu âm.`,
      variants: [
        {
          title: 'Tính chất đổi dấu khi đảo hướng đường đi',
          latex: tex`\int_{\widehat{BA}} P\,dx + Q\,dy = -\int_{\widehat{AB}} P\,dx + Q\,dy`,
          note: tex`Đảo ngược chiều di chuyển trên cùng một cung đường cong thì tích phân đường loại 2 giữ nguyên độ lớn nhưng đổi dấu ngược lại.`
        },
        {
          title: 'Đường cong Đề-các y = y(x) đi từ x_A đến x_B',
          latex: tex`\int_{\widehat{AB}} P(x,y)\,dx + Q(x,y)\,dy = \int_{x_A}^{x_B} \Big[P\big(x, y(x)\big) + Q\big(x, y(x)\big)y'(x)\Big]\,dx`,
          note: tex`Chỉ cần thay $y = y(x)$ và $dy = y'(x)\,dx$, giữ nguyên cận dưới là hoành độ điểm đầu $x_A$, cận trên là hoành độ điểm cuối $x_B$.`
        },
        {
          title: 'Tích phân đường loại 2 trong không gian 3 chiều',
          latex: tex`\int_{\widehat{AB}} P\,dx + Q\,dy + R\,dz = \int_{t_A}^{t_B} \big(P\,x'(t) + Q\,y'(t) + R\,z'(t)\big)\,dt`,
          note: tex`Biểu diễn công của trường lực không gian $\vec{F} = (P, Q, R)$ dọc theo đường cong định hướng $\widehat{AB}$, viết gọn là $\int_{\widehat{AB}} \vec{F} \cdot d\vec{r}$.`
        }
      ],
      patternRecognition: [
        tex`Biểu thức dưới dấu tích phân có dạng tổng các vi phân tọa độ $P(x,y)\,dx + Q(x,y)\,dy$ hoặc $\vec{F} \cdot d\vec{r}$.`,
        tex`Đề bài luôn chỉ định rõ hướng đi: "đi từ điểm $A$ đến điểm $B$", "dọc theo chu tuyến ngược chiều kim đồng hồ" hoặc "cùng chiều kim đồng hồ".`,
        tex`Bài toán vật lý yêu cầu tính công của trường lực $\vec{F} = P\vec{i} + Q\vec{j}$ dịch chuyển chất điểm dọc theo quỹ đạo.`
      ],
      patternKeywords: ['tich phan duong loai 2', 'Pdx + Qdy', 'cong cua luc', 'huong duong di', 'dao huong doi dau'],
      examTips: [
        tex`Câu thần chú sống còn của Loại 2: **"Cận dưới là ĐIỂM ĐẦU, cận trên là ĐIỂM CUỐI"** (nếu cận dưới lớn hơn cận trên, ngay bước tiếp theo hãy lật lại kèm dấu trừ đằng trước để không bị lú khi trừ Newton-Leibniz!).`,
        tex`Nếu đường đi là đường gấp khúc (ví dụ đi dọc cạnh hình chữ nhật $O \to A \to B$), hãy tách thành tổng tích phân trên từng đoạn thẳng; trên đoạn nằm ngang $y = c$ thì $dy = 0$, trên đoạn thẳng đứng $x = c$ thì $dx = 0$ giúp triệt tiêu ngay một nửa biểu thức!`,
        tex`Nếu đường cong là chu tuyến kín phức tạp, hãy kiểm tra ngay xem có dùng được Công thức Green không trước khi cặm cụi tham số hóa từng đoạn.`
      ],
      classicMistakes: [
        tex`Thấy $x_A = 2, x_B = 0$ nhưng theo thói quen cấp 3 vẫn viết $\int_0^2$ làm kết quả bị ngược dấu hoàn toàn!`,
        tex`Chỉ thay $y = y(x)$ vào $P$ và $Q$ nhưng quên đổi vi phân $dy = y'(x)\,dx$ (vẫn để nguyên chữ $dy$ hoặc thay nhầm $dy = dx$).`,
        tex`Trên đoạn thẳng đứng $x = 2$, thay $x = 2$ xong lại quên rằng $x$ là hằng số nên $dx = 0$ (nhiều bạn viết nhầm $dx = 2$!).`
      ],
      prerequisiteIds: ['pre-deriv-power-rad', 'pre-alg-distribute-factor', 'pre-int-basic-table', 'pre-arith-frac-common'],
      relatedFormulaIds: ['tcc2-ch5-line-integral-type1', 'tcc2-ch5-green-potential'],
      workedExamples: [
        {
          id: 'tcc2-ch5-ex-line2-parabola-reverse',
          difficulty: 'trung-binh',
          title: 'Tích phân đường loại 2 đi ngược chiều từ phải sang trái trên Parabol',
          problemStatement: tex`Tính tích phân đường loại 2 dọc theo cung parabol $y = x^2$ đi từ điểm đầu $A(2, 4)$ về điểm cuối $B(0, 0)$:`,
          problemLatex: tex`I = \int_{\widehat{AB}} \big(y\,dx - x^2\,dy\big), \quad \widehat{AB}: y = x^2 \;\text{ từ } A(2, 4) \text{ đến } B(0, 0)`,
          goalSummary: tex`Xác định đúng cận theo hướng đi từ $x_A = 2$ về $x_B = 0$, thế $y = x^2$ và vi phân $dy = 2x\,dx$ để đưa toàn bộ về tích phân một biến $x$.`,
          finalAnswerLatex: tex`I = \frac{16}{3}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Xác định phương trình đường đi và cận xuất phát – cận kết thúc',
              actionTag: 'Xác định hướng & cận',
              latex: tex`\widehat{AB}: \hlA{y = x^2}, \quad \text{Điểm đầu } A(\hlM{2}, 4) \to \text{Điểm cuối } B(\hlM{0}, 0) \implies x \text{ chạy từ } \hlM{x_A = 2} \text{ về } \hlM{x_B = 0}`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Đây là tích phân đường loại 2 (có $dx$ và $dy$) nên phụ thuộc chặt chẽ vào hướng đi. Cung đi từ $A(2, 4)$ về $B(0, 0)$, do đó khi quy về biến $x$, cận dưới bắt buộc là $x_A = 2$ và cận trên là $x_B = 0$.`,
              narrationText: 'Bước 1. Đây là tích phân đường loại 2 nên hướng đi quyết định dấu. Vì đường đi xuất phát từ điểm A có hoành độ bằng 2 và kết thúc tại điểm B có hoành độ bằng 0, nên cận dưới của biến x là 2 và cận trên là 0.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch5-line-integral-type2',
                  role: 'primary',
                  whyUsed: 'Quy tắc xác định cận tích phân đường loại 2 theo điểm đầu và điểm cuối.',
                  mappings: [
                    { symbolLatex: tex`t_A \to t_B`, expressionLatex: tex`x_A = 2 \to x_B = 0`, note: 'Cận dưới là điểm đầu, cận trên là điểm cuối' },
                    { symbolLatex: tex`P(x,y), Q(x,y)`, expressionLatex: tex`y,\; -x^2`, note: 'Hai thành phần đi với dx và dy' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cụm từ "từ $A(2, 4)$ đến $B(0, 0)$" đi kèm vi phân $dx, dy$.`,
                whyThisStep: tex`Chốt đúng thứ tự cận ngay bước 1 sẽ cứu bạn khỏi bẫy ngược dấu phổ biến nhất phòng thi.`,
                pitfallToAvoid: tex`Tuyệt đối không tự ý xếp cận từ $0$ đến $2$ như tích phân đường loại 1!`
              }
            },
            {
              stepIndex: 2,
              title: 'Tính vi phân dy theo biến x từ phương trình đường cong',
              actionTag: 'Tính vi phân',
              latex: tex`y = \hlT{x^2} \implies dy = (x^2)'\,dx = \hlR{2x\,dx}`,
              transitionLabel: 'Vi phân hai vế phương trình y = x²',
              explanation: tex`Trên cung parabol $y = x^2$, biến $y$ phụ thuộc vào $x$ nên vi phân $dy = y'(x)\,dx = 2x\,dx$.`,
              narrationText: 'Bước 2. Từ phương trình cung parabol y bằng x bình phương, lấy vi phân hai vế ta được d y bằng 2 x nhân d x.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-power-rad',
                  role: 'prerequisite',
                  whyUsed: 'Tính đạo hàm của x^2 để suy ra vi phân dy.',
                  mappings: [
                    { symbolLatex: tex`(x^2)'`, expressionLatex: tex`2x`, note: 'Đạo hàm của x^2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Trong đề bài có chữ $dy$ cần được quy đổi sang $dx$.`,
                whyThisStep: tex`Một tích phân theo biến $x$ không thể tồn tại hai vi phân $dx$ và $dy$ cùng lúc; mọi $y$ và $dy$ đều phải đổi sạch sang $x$ và $dx$.`,
                pitfallToAvoid: tex`Nhớ ghi kèm $dx$ trong $dy = 2x\,dx$ để khi thế vào ta rút được nhân tử chung $dx$.`
              }
            },
            {
              stepIndex: 3,
              title: 'Thế y = x² và dy = 2x dx vào biểu thức dưới dấu tích phân',
              actionTag: 'Thế biểu thức',
              latex: tex`\hlT{y}\,dx - x^2\,\hlT{dy} = \hlR{x^2}\,dx - x^2 \cdot (\hlR{2x\,dx})`,
              transitionLabel: 'Thay y và dy theo x',
              explanation: tex`Tại vị trí của $y$ ta thay bằng $x^2$; tại vị trí của $dy$ ta thay bằng cả cụm $(2x\,dx)$.`,
              narrationText: 'Bước 3. Thế y bằng x bình phương và d y bằng 2 x d x vào biểu thức vi phân, ta được x bình d x trừ đi x bình nhân 2 x d x.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch5-line-integral-type2',
                  role: 'primary',
                  whyUsed: 'Thế phương trình đường đi vào dạng vi phân P dx + Q dy.',
                  mappings: [
                    { symbolLatex: tex`P(x, y(x))\,dx`, expressionLatex: tex`x^2\,dx`, note: 'Thay y = x^2 vào y dx' },
                    { symbolLatex: tex`Q(x, y(x))y'(x)\,dx`, expressionLatex: tex`-x^2(2x\,dx)`, note: 'Thay dy = 2x dx vào -x^2 dy' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Phép nhân lũy thừa cùng cơ số $-x^2 \cdot (2x\,dx)$ vừa xuất hiện.`,
                whyThisStep: tex`Tách riêng bước thế và bước nhân rút gọn giúp mắt kiểm soát chính xác dấu trừ ở giữa.`,
                pitfallToAvoid: tex`Luôn bọc ngoặc $(2x\,dx)$ khi thế sau phép nhân để tránh đọc nhầm thành $-x^2 - 2x\,dx$.`
              }
            },
            {
              stepIndex: 4,
              title: 'Nhân lũy thừa cùng cơ số và đặt nhân tử chung dx',
              actionTag: 'Rút gọn đại số',
              latex: tex`x^2\,dx - \hlT{x^2 \cdot 2x}\,dx = x^2\,dx - \hlR{2x^3}\,dx = \hlR{(x^2 - 2x^3)\,dx}`,
              transitionLabel: 'Nhân x² · 2x = 2x³ và gom dx ra ngoài',
              explanation: tex`Áp dụng quy tắc nhân lũy thừa cùng cơ số $x^2 \cdot x^1 = x^{2+1} = x^3$, rồi đặt vi phân $dx$ làm nhân tử chung ở cuối.`,
              narrationText: 'Bước 4. Nhân x bình với 2 x được 2 x mũ 3, sau đó đặt vi phân d x làm nhân tử chung ra ngoài ngoặc, ta được mở ngoặc x bình trừ 2 x mũ 3 đóng ngoặc nhân d x.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: 'Nhân hai lũy thừa cùng cơ số x^2 * x = x^3.',
                  mappings: [
                    { symbolLatex: tex`a^m \cdot a^n = a^{m+n}`, expressionLatex: tex`x^2 \cdot x^1 = x^3`, note: 'Cộng hai số mũ 2 + 1 = 3' }
                  ]
                },
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Đặt nhân tử chung dx ra ngoài.',
                  mappings: [
                    { symbolLatex: tex`A\,dx - B\,dx`, expressionLatex: tex`(x^2 - 2x^3)\,dx`, note: 'Gom chung vi phân dx' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cả hai hạng tử đều đã có chung đuôi $dx$.`,
                whyThisStep: tex`Đưa biểu thức về dạng chuẩn $g(x)\,dx$ sẵn sàng lắp vào tích phân xác định.`,
                pitfallToAvoid: tex`Chú ý $x^2 \cdot x = x^3$ chứ không phải $x^2$.`
              }
            },
            {
              stepIndex: 5,
              title: 'Lắp vào tích phân xác định từ 2 về 0 và đảo cận đổi dấu',
              actionTag: 'Đảo cận tích phân',
              latex: tex`I = \int_{\hlM{2}}^{\hlM{0}} (x^2 - 2x^3)\,dx = \hlM{-}\int_{\hlR{0}}^{\hlR{2}} (x^2 - 2x^3)\,dx = \int_0^2 \hlR{(2x^3 - x^2)}\,dx`,
              transitionLabel: 'Đảo cận 2 → 0 thành 0 → 2 và nhân dấu trừ vào trong ngoặc',
              explanation: tex`Lắp đúng cận từ $x_A = 2$ đến $x_B = 0$. Theo tính chất tích phân xác định $\int_2^0 f(x)\,dx = -\int_0^2 f(x)\,dx$, ta đảo cận thành từ $0$ đến $2$ rồi đưa dấu trừ vào trong ngoặc: $-(x^2 - 2x^3) = 2x^3 - x^2$.`,
              narrationText: 'Bước 5. Lắp tích phân với cận dưới là 2 và cận trên là 0. Để thuận tiện tính toán, ta đảo cận lại thành từ 0 đến 2 kèm dấu trừ phía trước, rồi đưa dấu trừ vào đổi dấu bên trong ngoặc thành 2 x mũ 3 trừ x bình phương.',
              durationMs: 4700,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch5-line-integral-type2',
                  role: 'primary',
                  whyUsed: 'Tính chất đảo cận làm đổi dấu tích phân định hướng.',
                  mappings: [
                    { symbolLatex: tex`\int_2^0`, expressionLatex: tex`-\int_0^2`, note: 'Đảo cận kèm đổi dấu' }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Phá ngoặc có dấu trừ đằng trước -(x^2 - 2x^3) = -x^2 + 2x^3 = 2x^3 - x^2.',
                  mappings: [
                    { symbolLatex: tex`-(a - b)`, expressionLatex: tex`-(x^2 - 2x^3) = 2x^3 - x^2`, note: 'Đổi dấu mọi hạng tử trong ngoặc' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cận dưới ($2$) đang lớn hơn cận trên ($0$).`,
                whyThisStep: tex`Đưa dấu trừ vào ngoặc ngay lúc này giúp cận về thứ tự thuận $0 \to 2$ và không sợ bỏ sót dấu trừ ở cuối bài!`,
                pitfallToAvoid: tex`Khi nhân dấu trừ vào ngoặc phải đổi dấu CẢ HAI hạng tử: $+x^2$ thành $-x^2$ và $-2x^3$ thành $+2x^3$.`
              }
            },
            {
              stepIndex: 6,
              title: 'Tìm nguyên hàm từng hạng tử đa thức và rút gọn hệ số',
              actionTag: 'Lấy nguyên hàm',
              latex: tex`I = \left[2 \cdot \hlA{\frac{x^4}{4}} - \hlA{\frac{x^3}{3}}\right]_0^2 = \left[\hlR{\frac{x^4}{2}} - \frac{x^3}{3}\right]_0^2`,
              transitionLabel: 'Áp dụng nguyên hàm lũy thừa và rút gọn 2/4 = 1/2',
              explanation: tex`Ta có $\int 2x^3\,dx = 2 \cdot \frac{x^4}{4} = \frac{x^4}{2}$ và $\int x^2\,dx = \frac{x^3}{3}$.`,
              narrationText: 'Bước 6. Tìm nguyên hàm của đa thức: nguyên hàm của 2 x mũ 3 là 2 nhân x mũ 4 chia 4, rút gọn thành x mũ 4 chia 2; nguyên hàm của x bình là x mũ 3 chia 3.',
              durationMs: 4100,
              formulaRefs: [
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Công thức nguyên hàm của x^3 và x^2.',
                  mappings: [
                    { symbolLatex: tex`\int x^3\,dx`, expressionLatex: tex`\frac{x^4}{4}`, note: 'Nguyên hàm bậc 3 lên bậc 4' },
                    { symbolLatex: tex`\int x^2\,dx`, expressionLatex: tex`\frac{x^3}{3}`, note: 'Nguyên hàm bậc 2 lên bậc 3' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Phân số $\frac{2}{4}$ rút gọn được ngay trước khi thay số.`,
                whyThisStep: tex`Rút gọn $\frac{2}{4} = \frac{1}{2}$ trước giúp số mũ $2^4 = 16$ chia nhỏ ngay ở bước sau.`,
                pitfallToAvoid: tex`Kiểm tra lại số mũ: $x^3$ lên $x^4/4$, $x^2$ lên $x^3/3$.`
              }
            },
            {
              stepIndex: 7,
              title: 'Thay cận trên x = 2 và cận dưới x = 0',
              actionTag: 'Thay cận Newton-Leibniz',
              latex: tex`I = \left(\frac{\hlT{2^4}}{2} - \frac{\hlT{2^3}}{3}\right) - \left(\frac{0^4}{2} - \frac{0^3}{3}\right) = \frac{16}{2} - \frac{8}{3} - \hlC{0} = \hlR{8 - \frac{8}{3}}`,
              transitionLabel: 'Tính 2⁴ = 16 và 2³ = 8',
              explanation: tex`Tại cận trên $x = 2$: $2^4 = 16 \implies \frac{16}{2} = 8$, và $2^3 = 8 \implies \frac{8}{3}$. Tại cận dưới $x = 0$, cả hai hạng tử đều bằng $0$.`,
              narrationText: 'Bước 7. Thay cận trên x bằng 2: 2 mũ 4 bằng 16 chia 2 được 8, trừ đi 2 mũ 3 bằng 8 phần 3. Tại cận dưới x bằng 0 biểu thức bằng 0, nên ta còn 8 trừ 8 phần 3.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: 'Tính lũy thừa số nguyên 2^4 = 16 và 2^3 = 8.',
                  mappings: [
                    { symbolLatex: tex`2^4,\; 2^3`, expressionLatex: tex`16,\; 8`, note: 'Lũy thừa cơ số 2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đa thức không có hằng số tự do nên tại $x = 0$ chắc chắn bằng $0$.`,
                whyThisStep: tex`Chuyển biểu thức chữ sang phép trừ phân số cơ bản.`,
                pitfallToAvoid: tex`Tính đúng $2^3 = 2 \cdot 2 \cdot 2 = 8$ chứ không phải $2 \cdot 3 = 6$!`
              }
            },
            {
              stepIndex: 8,
              title: 'Quy đồng mẫu số chung bằng 3 để thu được đáp số',
              actionTag: 'Quy đồng phân số',
              latex: tex`I = \frac{\hlT{8 \cdot 3} - 8}{3} = \frac{24 - 8}{3} = \hlR{\frac{16}{3}}`,
              transitionLabel: 'Quy đồng mẫu số 3: 8 = 24/3',
              explanation: tex`Viết $8 = \frac{24}{3}$, trừ đi $\frac{8}{3}$ ta được $\frac{24 - 8}{3} = \frac{16}{3}$. Phân số tối giản nên giữ nguyên!`,
              narrationText: 'Bước 8. Quy đồng mẫu số với mẫu chung là 3: lấy 8 nhân 3 được 24, trừ đi 8 còn 16. Kết quả cuối cùng của tích phân là 16 phần 3.',
              durationMs: 3600,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Quy đồng mẫu số để trừ số nguyên cho phân số.',
                  mappings: [
                    { symbolLatex: tex`a - \frac{b}{c}`, expressionLatex: tex`8 - \frac{8}{3} = \frac{24 - 8}{3}`, note: 'Quy đồng về mẫu 3' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hiệu một số nguyên và một phân số tối giản.`,
                whyThisStep: tex`Trong Toán cao cấp, luôn để đáp số dưới dạng phân số tối giản $\frac{16}{3}$ thay vì số thập phân làm tròn $5{,}33$.`,
                pitfallToAvoid: tex`Đừng rút gọn nhầm $16$ với $3$ vì $16$ không chia hết cho $3$.`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc2-ch5-q-line2-1',
          question: tex`Giả sử tích phân đường loại 2 dọc theo cung $\widehat{AB}$ có giá trị $\int_{\widehat{AB}} P\,dx + Q\,dy = -7$. Khi đó tích phân trên cùng cung đó nhưng đi theo chiều ngược lại từ $B$ về $A$ là $\int_{\widehat{BA}} P\,dx + Q\,dy$ bằng bao nhiêu?`,
          options: [
            tex`7`,
            tex`-7`,
            tex`0`,
            tex`\frac{1}{7}`
          ],
          correctIndex: 0,
          explanation: tex`Tích phân đường loại 2 đổi dấu khi đảo hướng đường đi: $\int_{\widehat{BA}} P\,dx + Q\,dy = -\int_{\widehat{AB}} P\,dx + Q\,dy = -(-7) = 7$.`
        },
        {
          id: 'tcc2-ch5-q-line2-2',
          question: tex`Khi tính $\int_{\widehat{AB}} (x^2 y\,dx + 3xy\,dy)$ trên đoạn thẳng đứng nối từ $A(2, 1)$ đến $B(2, 5)$, phép thế nào dưới đây là ĐÚNG?`,
          options: [
            tex`x = 2,\; dx = 0 \implies \int_1^5 (0 + 6y)\,dy`,
            tex`x = 2,\; dx = 2\,dy \implies \int_1^5 (8y + 6y)\,dy`,
            tex`x = 2,\; dx = dy \implies \int_1^5 (4y + 6y)\,dy`,
            tex`x = 2,\; dx = 0 \implies \int_5^1 6y\,dy`
          ],
          correctIndex: 0,
          explanation: tex`Trên đoạn thẳng đứng nối $(2,1)$ đến $(2,5)$, hoành độ không đổi $x = 2$ (hằng số) nên vi phân $dx = 0$! Ta chỉ còn phần $3xy\,dy = 3(2)y\,dy = 6y\,dy$ với cận $y$ đi từ $y_A = 1$ đến $y_B = 5$.`
        }
      ]
    },

    // ==================== 3. CÔNG THỨC GREEN & TRƯỜNG THẾ ====================
    {
      id: 'tcc2-ch5-green-potential',
      kind: 'main',
      courseId: 'tcc2',
      chapterId: 'tcc2-ch5-line-surface-integrals',
      order: 3,
      title: 'Công thức Green, Tích phân không phụ thuộc đường đi & Hàm thế vị',
      shortTitle: 'Green & Hàm thế vị U(x,y)',
      universityTopic: 'Toán cao cấp 2 — Tích phân đường, mặt & Lý thuyết trường',
      level: 'trung-binh',
      formulaLatex: tex`\oint_{C^+} P(x,y)\,dx + Q(x,y)\,dy = \iint_D \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right)dx\,dy`,
      conditionsLatex: tex`D \text{ là miền đóng bị chặn có biên } C^+ \text{ định hướng dương (đi dọc biên thấy miền } D \text{ ở bên tay trái)};\; P, Q, \frac{\partial P}{\partial y}, \frac{\partial Q}{\partial x} \text{ liên tục trên } D`,
      plainLanguage: tex`Công thức Green là chiếc cầu kỳ diệu biến một bài tích phân đường phải đi vòng quanh 4 cạnh hàng rào khép kín $C^+$ thành một bài tích phân kép gọn nhẹ trên mảnh vườn $D$ bên trong! Đặc biệt, nếu khắp nơi trên mảnh vườn đơn liên đều có $\frac{\partial Q}{\partial x} = \frac{\partial P}{\partial y}$ (độ xoáy bằng $0$), thì trường lực là "trường thế" giống như trọng lực: đi từ chân núi $A$ lên đỉnh núi $B$ theo đường thẳng hay đường ngoằn ngoèo đều tốn công như nhau, chỉ bằng hiệu thế năng $U(B) - U(A)$ (và đi vòng kín quay về chỗ cũ thì công bằng $0$)!`,
      miniExampleLatex: tex`C^+: x^2 + y^2 = 9 \implies \oint_{C^+} (-y\,dx + x\,dy) = \iint_D \big(1 - (-1)\big)dx\,dy = 2 \cdot S_{\text{tròn}} = 2 \cdot (\pi \cdot 3^2) = 18\pi`,
      miniExampleNote: tex`Ở đây $P = -y \implies P'_y = -1$ và $Q = x \implies Q'_x = 1$, hiệu $Q'_x - P'_y = 2$, nhân diện tích hình tròn bán kính $3$ ra ngay $18\pi$ trong 5 giây!`,
      variants: [
        {
          title: 'Điều kiện tích phân không phụ thuộc đường đi & Hàm thế vị U(x,y)',
          latex: tex`\frac{\partial Q}{\partial x} = \frac{\partial P}{\partial y} \text{ trên miền đơn liên } D \iff \exists\, U(x,y): dU = P\,dx + Q\,dy \implies \int_A^B P\,dx + Q\,dy = U(B) - U(A)`,
          note: tex`Cách tìm nhanh $U(x,y)$: lấy $U = \int P(x,y)\,dx + \varphi(y)$ rồi giải $U'_y = Q(x,y)$ tìm $\varphi(y)$; hoặc dùng công thức cận cố định $U(x,y) = \int_{x_0}^x P(t, y_0)\,dt + \int_{y_0}^y Q(x, t)\,dt$.`
        },
        {
          title: 'Chu tuyến kín định hướng âm (cùng chiều kim đồng hồ)',
          latex: tex`\oint_{C^-} P\,dx + Q\,dy = -\iint_D \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right)dx\,dy`,
          note: tex`Nếu đề cho biên đơn $C^-$ đi CÙNG chiều kim đồng hồ thì hướng là hướng âm, bắt buộc thêm dấu TRỪ trước tích phân kép!`
        },
        {
          title: 'Công thức tính diện tích miền phẳng D qua tích phân đường biên',
          latex: tex`S(D) = \frac{1}{2}\oint_{C^+} (x\,dy - y\,dx) = \oint_{C^+} x\,dy = -\oint_{C^+} y\,dx`,
          note: tex`Cực hữu ích để tính diện tích giới hạn bởi đường elip $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ ($S = \pi ab$) hoặc các đường cong tham số khép kín.`
        }
      ],
      patternRecognition: [
        tex`Có ký hiệu vòng tròn trên dấu tích phân $\oint_C P\,dx + Q\,dy$ hoặc đề ghi rõ "dọc theo chu tuyến kín / biên của hình chữ nhật, tam giác, đường tròn".`,
        tex`Các hàm $P(x,y), Q(x,y)$ có chứa những cụm siêu phức tạp kiểu $e^{x^2}\sin x$ đi kèm $dx$ hoặc $\ln(y^4+1)$ đi kèm $dy$ — khi lấy $P'_y$ và $Q'_x$ chúng sẽ biến mất sạch sẽ bằng $0$!`,
        tex`Tích phân trên cung mở từ $A(x_A, y_A)$ đến $B(x_B, y_B)$ nhưng không cho phương trình đường đi (hoặc đường đi cực kỳ rắc rối) $\implies$ chắc chắn $Q'_x = P'_y$!`
      ],
      patternKeywords: ['cong thuc Green', 'chu tuyen kin', 'khong phu thuoc duong di', 'ham the vi', 'truong the', 'dQ/dx - dP/dy'],
      examTips: [
        tex`Mẹo nhớ thứ tự đạo hàm trong Green không bao giờ lộn: Trong đề thứ tự là $(P, Q)$ và $(x, y)$, khi vào Green thì **chéo nhau và lấy sau trừ trước**: $\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}$!`,
        tex`Cảnh giác bẫy "lỗ thủng" (miền không đơn liên): Nếu biểu thức có mẫu số kiểu $\frac{-y\,dx + x\,dy}{x^2 + y^2}$ và đường tròn $C$ bao quanh điểm kỳ dị $(0,0)$ làm mẫu bằng $0$, TUYỆT ĐỐI KHÔNG được áp dụng Green trực tiếp trên hình tròn (dù $Q'_x = P'_y$, tích phân vẫn bằng $2\pi \ne 0$)!`,
        tex`Nếu đề cho cung KHÔNG KÍN (ví dụ nửa đường tròn trên nối $A \to B$) mà hàm quá xấu, bạn có thể tự vẽ thêm đoạn thẳng $B \to A$ để khép kín dùng Green, rồi lấy kết quả Green trừ đi tích phân trên đoạn thẳng $BA$!`
      ],
      classicMistakes: [
        tex`Lấy ngược thứ tự $\frac{\partial P}{\partial y} - \frac{\partial Q}{\partial x}$ hoặc đạo hàm sai biến $\frac{\partial P}{\partial x} - \frac{\partial Q}{\partial y}$!`,
        tex`Không đọc kỹ chiều đi của chu tuyến: đề cho "cùng chiều kim đồng hồ" (chiều âm) nhưng quên đặt dấu trừ trước tích phân kép.`,
        tex`Khi tìm hàm thế vị, lấy $\int P(x,y)\,dx + C$ với $C$ là hằng số thay vì cộng hàm $\varphi(y)$ phụ thuộc biến $y$, dẫn đến bỏ sót toàn bộ các số hạng chỉ chứa $y$ trong $Q(x,y)$!`
      ],
      prerequisiteIds: ['pre-deriv-power-rad', 'pre-arith-sign-add', 'pre-int-basic-table'],
      relatedFormulaIds: ['tcc2-ch5-line-integral-type2', 'tcc2-ch5-div-rot-stokes-gauss', 'tcc2-ch7-ode1-exact-integrating-factor'],
      workedExamples: [
        {
          id: 'tcc2-ch5-ex-green-rectangle',
          difficulty: 'trung-binh',
          title: 'Dùng công thức Green giải gọn tích phân trên biên hình chữ nhật',
          problemStatement: tex`Tính tích phân đường dọc theo biên $C^+$ của hình chữ nhật $D = [0, 1] \times [0, 2]$ lấy theo chiều ngược chiều kim đồng hồ:`,
          problemLatex: tex`I = \oint_{C^+} \big(x^2 - 2xy\big)\,dx + \big(x^2 + 3y\big)\,dy, \quad D: \begin{cases} 0 \le x \le 1 \\ 0 \le y \le 2 \end{cases}`,
          goalSummary: tex`Thay vì phải tách tính 4 tích phân đường trên 4 cạnh hình chữ nhật, ta tính $Q'_x - P'_y$ và áp dụng công thức Green để chuyển thành một tích phân kép đơn giản trên $D$.`,
          finalAnswerLatex: tex`I = 4`,
          steps: [
            {
              stepIndex: 1,
              title: 'Xác định P(x,y), Q(x,y) và kiểm tra điều kiện áp dụng Green',
              actionTag: 'Nhận diện P, Q & hướng biên',
              latex: tex`P(x,y) = \hlA{x^2 - 2xy}, \quad Q(x,y) = \hlA{x^2 + 3y}, \quad C^+ \text{ kín, ngược chiều kim đồng hồ (chiều dương)}`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Biểu thức đứng trước $dx$ là $P(x,y) = x^2 - 2xy$, biểu thức đứng trước $dy$ là $Q(x,y) = x^2 + 3y$. Cả hai là đa thức nên liên tục cùng các đạo hàm riêng trên toàn miền đóng $D = [0,1] \times [0,2]$, biên $C^+$ đi ngược chiều kim đồng hồ chính là hướng dương chuẩn của công thức Green.`,
              narrationText: 'Bước 1. Xác định P bằng x bình trừ 2 x y đứng trước d x, và Q bằng x bình cộng 3 y đứng trước d y. Các hàm đa thức này trơn trên toàn hình chữ nhật D và biên đi ngược chiều kim đồng hồ là chiều dương, đủ điều kiện áp dụng công thức Green.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch5-green-potential',
                  role: 'primary',
                  whyUsed: 'Kiểm tra tính đóng của đường cong, chiều dương và tính liên tục trên miền D.',
                  mappings: [
                    { symbolLatex: tex`P(x,y)`, expressionLatex: tex`x^2 - 2xy`, note: 'Hệ số của dx' },
                    { symbolLatex: tex`Q(x,y)`, expressionLatex: tex`x^2 + 3y`, note: 'Hệ số của dy' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Biên hình chữ nhật có tới 4 cạnh gấp khúc — nếu tính trực tiếp phải lập 4 tích phân riêng lẻ rất tốn thời gian!`,
                whyThisStep: tex`Kiểm tra miền không có lỗ thủng/điểm suy biến và xác nhận đúng hướng dương (mang dấu $+$).`,
                pitfallToAvoid: tex`Đừng xác định ngược $P$ với $Q$ nếu đề bài cố tình viết đảo thứ tự $A\,dy + B\,dx$!`
              }
            },
            {
              stepIndex: 2,
              title: 'Tính đạo hàm riêng của Q theo biến x',
              actionTag: 'Tính đạo hàm riêng Q\'_x',
              latex: tex`\frac{\partial Q}{\partial x} = \frac{\partial}{\partial x}\big(\hlT{x^2} + \hlC{3y}\big) = 2x + 0 = \hlR{2x}`,
              transitionLabel: 'Đạo hàm Q theo x (coi y là hằng số)',
              explanation: tex`Khi lấy đạo hàm riêng theo $x$, ta coi $y$ là hằng số: $(x^2)'_x = 2x$, còn cụm $3y$ là hằng số đối với $x$ nên đạo hàm bằng $0$.`,
              narrationText: 'Bước 2. Tính đạo hàm riêng của Q theo biến x bằng cách coi y là hằng số: đạo hàm của x bình là 2 x, đạo hàm của 3 y bằng 0, kết quả là 2 x.',
              durationMs: 3900,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-power-rad',
                  role: 'prerequisite',
                  whyUsed: 'Tính đạo hàm của x^2 và đạo hàm của hằng số 3y theo x.',
                  mappings: [
                    { symbolLatex: tex`(x^2)'`, expressionLatex: tex`2x`, note: 'Đạo hàm biến x' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Biến lấy đạo hàm ở mẫu là $\partial x$.`,
                whyThisStep: tex`Lấy đạo hàm chéo: $Q$ (vốn đi với $dy$) nay được đạo hàm theo $x$.`,
                pitfallToAvoid: tex`Coi chừng theo quán tính đạo hàm luôn $(3y)' = 3$ là sai, vì đang đạo hàm theo biến $x$!`
              }
            },
            {
              stepIndex: 3,
              title: 'Tính đạo hàm riêng của P theo biến y',
              actionTag: 'Tính đạo hàm riêng P\'_y',
              latex: tex`\frac{\partial P}{\partial y} = \frac{\partial}{\partial y}\big(\hlC{x^2} \hlT{- 2xy}\big) = 0 - 2x \cdot 1 = \hlR{-2x}`,
              transitionLabel: 'Đạo hàm P theo y (coi x là hằng số)',
              explanation: tex`Khi lấy đạo hàm riêng theo $y$, ta coi $x$ là hằng số: hạng tử $x^2$ không chứa $y$ nên đạo hàm bằng $0$; hạng tử $-2xy$ có hệ số hằng là $(-2x)$ nhân với $y$, đạo hàm theo $y$ còn lại $-2x$.`,
              narrationText: 'Bước 3. Tính đạo hàm riêng của P theo biến y bằng cách coi x là hằng số: đạo hàm của x bình bằng 0, đạo hàm của âm 2 x y theo y còn lại âm 2 x.',
              durationMs: 4100,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-rules',
                  role: 'prerequisite',
                  whyUsed: 'Đạo hàm của hằng số nhân biến (c * y)\' = c với c = -2x.',
                  mappings: [
                    { symbolLatex: tex`(c \cdot y)'`, expressionLatex: tex`(-2x \cdot y)'_y = -2x`, note: 'Hệ số -2x đóng vai trò hằng số' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Trước $2xy$ có dấu trừ thuộc về hạng tử $-2xy$.`,
                whyThisStep: tex`Lấy đạo hàm chéo thứ hai: $P$ (vốn đi với $dx$) được đạo hàm theo $y$.`,
                pitfallToAvoid: tex`Đừng bỏ quên dấu âm đằng trước $-2xy$! Kết quả phải là $-2x$ chứ không phải $+2x$.`
              }
            },
            {
              stepIndex: 4,
              title: 'Lập hiệu đạo hàm riêng trong công thức Green (chú ý trừ đi số âm)',
              actionTag: 'Tính hiệu Q\'_x - P\'_y',
              latex: tex`\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y} = \hlT{2x} - (\hlM{-2x}) = 2x \hlR{+ 2x} = \hlR{4x}`,
              transitionLabel: 'Lấy Q\'_x trừ đi P\'_y',
              explanation: tex`Thay $\frac{\partial Q}{\partial x} = 2x$ và $\frac{\partial P}{\partial y} = -2x$ vào hiệu. Nhớ bọc ngoặc số âm: $2x - (-2x) = 2x + 2x = 4x$ (chứ không bị triệt tiêu thành $0$!).`,
              narrationText: 'Bước 4. Tính hiệu đạo hàm riêng theo công thức Green: lấy 2 x trừ đi mở ngoặc âm 2 x đóng ngoặc, trừ của âm thành cộng, ta được 2 x cộng 2 x bằng 4 x.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch5-green-potential',
                  role: 'primary',
                  whyUsed: 'Tính biểu thức dưới dấu tích phân kép (Q\'_x - P\'_y).',
                  mappings: [
                    { symbolLatex: tex`\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}`, expressionLatex: tex`2x - (-2x) = 4x`, note: 'Hiệu hai đạo hàm riêng chéo' }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Trừ một số âm bằng cộng số đối dương.',
                  mappings: [
                    { symbolLatex: tex`a - (-b)`, expressionLatex: tex`2x - (-2x) = 4x`, note: 'Hai dấu trừ gặp nhau thành cộng' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Công thức Green có dấu trừ sẵn, mà $P'_y = -2x$ lại mang thêm một dấu trừ nữa.`,
                whyThisStep: tex`Rút gọn toàn bộ hàm phức tạp ban đầu xuống chỉ còn đơn thức cực gọn $4x$.`,
                pitfallToAvoid: tex`Nhìn vội hai số $2x$ và $-2x$ rồi kết luận hiệu bằng $0$ là bẫy mất trắng điểm nhiều nhất ở câu Green!`
              }
            },
            {
              stepIndex: 5,
              title: 'Áp dụng công thức Green chuyển về tích phân lặp trên hình chữ nhật D',
              actionTag: 'Lập tích phân lặp',
              latex: tex`I = \iint_D \hlA{4x}\,dx\,dy = \int_0^1 dx \int_0^2 \hlA{4x}\,dy`,
              transitionLabel: 'Chuyển sang tích phân kép với 0 ≤ x ≤ 1, 0 ≤ y ≤ 2',
              explanation: tex`Trên miền hình chữ nhật $D = [0,1] \times [0,2]$, các cận hoàn toàn độc lập nên ta viết thành tích phân lặp với $x$ chạy từ $0$ đến $1$ ở ngoài và $y$ chạy từ $0$ đến $2$ ở trong.`,
              narrationText: 'Bước 5. Áp dụng công thức Green, tích phân đường bằng tích phân kép trên hình chữ nhật D của 4 x d x d y. Ta viết thành tích phân lặp với x từ 0 đến 1 và y từ 0 đến 2.',
              durationMs: 4100,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch5-green-potential',
                  role: 'primary',
                  whyUsed: 'Chuyển tích phân chu tuyến kín hướng dương về tích phân kép trên miền phẳng D.',
                  mappings: [
                    { symbolLatex: tex`\iint_D`, expressionLatex: tex`\int_0^1 dx \int_0^2 dy`, note: 'Tích phân lặp trên hình chữ nhật [0,1]x[0,2]' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Miền $D$ có cận hằng số $0 \le x \le 1$ và $0 \le y \le 2$.`,
                whyThisStep: tex`Đưa bài toán về hai phép lấy nguyên hàm một biến cực kỳ cơ bản.`,
                pitfallToAvoid: tex`Chú ý lắp đúng cặp cận với đúng vi phân: $[0, 2]$ là cận của $dy$, còn $[0, 1]$ là cận của $dx$!`
              }
            },
            {
              stepIndex: 6,
              title: 'Tính tích phân lớp trong theo biến y',
              actionTag: 'Tích phân lớp trong',
              latex: tex`\int_0^2 \hlT{4x}\,dy = 4x \cdot \Big[\hlA{y}\Big]_0^2 = 4x(2 - 0) = \hlR{8x}`,
              transitionLabel: 'Lấy nguyên hàm theo y (coi 4x là hằng số)',
              explanation: tex`Trong tích phân theo $dy$, biểu thức $4x$ đóng vai trò hằng số nên đưa ra ngoài: $\int_0^2 4x\,dy = 4x \int_0^2 1\,dy = 4x(2 - 0) = 8x$.`,
              narrationText: 'Bước 6. Tính tích phân lớp trong theo biến y: coi 4 x là hằng số, nguyên hàm của 1 theo y là y, thay cận từ 0 đến 2 được 2 trừ 0 bằng 2, nhân với 4 x được 8 x.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Nguyên hàm của hằng số c theo biến y bằng c * y.',
                  mappings: [
                    { symbolLatex: tex`\int c\,dy`, expressionLatex: tex`4x \cdot y`, note: '4x là hằng số đối với biến y' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Biểu thức $4x$ không chứa chữ $y$ mà vi phân đang là $dy$.`,
                whyThisStep: tex`Giải quyết xong biến $y$, chỉ còn lại một hàm theo duy nhất biến $x$ cho lớp ngoài.`,
                pitfallToAvoid: tex`Đừng nhầm biến mà lấy nguyên hàm $\int 4x\,dy = 2x^2$ (vì đang tích phân theo $dy$ chứ không phải $dx$!).`
              }
            },
            {
              stepIndex: 7,
              title: 'Tính tích phân lớp ngoài theo biến x và kết luận',
              actionTag: 'Tích phân lớp ngoài & Thay cận',
              latex: tex`I = \int_0^1 \hlT{8x}\,dx = \left[8 \cdot \frac{x^2}{2}\right]_0^1 = \Big[\hlA{4x^2}\Big]_0^1 = 4(1^2 - 0^2) = \hlR{4}`,
              transitionLabel: 'Lấy nguyên hàm của 8x theo x và thay cận 0 → 1',
              explanation: tex`Nguyên hàm của $8x$ theo $x$ là $8 \cdot \frac{x^2}{2} = 4x^2$. Thay cận từ $0$ đến $1$ ta được $4(1 - 0) = 4$. Chỉ với vài dòng ngắn gọn, ta đã tránh được việc tính 4 đoạn thẳng biên!`,
              narrationText: 'Bước 7. Thay 8 x vào tích phân lớp ngoài theo biến x từ 0 đến 1. Nguyên hàm của 8 x là 4 x bình phương, thay cận 1 và 0 ta thu được kết quả cuối cùng I bằng 4.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Nguyên hàm của 8x theo dx bằng 4x^2.',
                  mappings: [
                    { symbolLatex: tex`\int 8x\,dx`, expressionLatex: tex`4x^2`, note: '8 * x^2 / 2 = 4x^2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tích phân đơn cuối cùng theo biến $x$.`,
                whyThisStep: tex`Chốt đáp số số thực cụ thể của tích phân đường khép kín.`,
                pitfallToAvoid: tex`Nhớ chia cho số mũ mới $2$: $\frac{8}{2} = 4$ chứ không phải giữ nguyên hệ số $8$.`
              }
            }
          ]
        },
        {
          id: 'tcc2-ch5-ex-potential-function',
          difficulty: 'trung-binh',
          title: 'Kiểm tra tích phân không phụ thuộc đường đi và tìm hàm thế vị U(x,y)',
          problemStatement: tex`Chứng minh tích phân sau không phụ thuộc đường đi trong $\mathbb{R}^2$, tìm một hàm thế vị $U(x,y)$ và tính giá trị tích phân:`,
          problemLatex: tex`I = \int_{(0, 1)}^{(2, 3)} (2xy + 1)\,dx + (x^2 - 4y)\,dy`,
          goalSummary: tex`Kiểm tra điều kiện trường thế $Q'_x = P'_y$ trên miền đơn liên $\mathbb{R}^2$, khôi phục hàm thế vị $U(x,y)$ từ $U'_x = P$ và $U'_y = Q$, sau đó tính $I = U(2,3) - U(0,1)$.`,
          finalAnswerLatex: tex`U(x,y) = x^2 y + x - 2y^2, \quad I = -2`,
          steps: [
            {
              stepIndex: 1,
              title: 'Xác định P(x,y), Q(x,y) và miền đơn liên xác định',
              actionTag: 'Xác định P, Q',
              latex: tex`P(x,y) = \hlA{2xy + 1}, \quad Q(x,y) = \hlA{x^2 - 4y} \quad \text{xác định, trơn trên miền đơn liên } D = \mathbb{R}^2`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Đề bài chỉ cho điểm đầu $A(0,1)$ và điểm cuối $B(2,3)$ mà không hề cho đường cong nối chúng — đây là dấu hiệu chắc chắn tích phân không phụ thuộc đường đi. Hai đa thức $P, Q$ liên tục cùng đạo hàm riêng trên toàn mặt phẳng $\mathbb{R}^2$ (miền đơn liên không có lỗ thủng).`,
              narrationText: 'Bước 1. Xác định P bằng 2 x y cộng 1 và Q bằng x bình trừ 4 y. Cả hai hàm đa thức này cùng các đạo hàm riêng đều liên tục trên toàn mặt phẳng R 2 là một miền đơn liên.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch5-green-potential',
                  role: 'primary',
                  whyUsed: 'Xác định các thành phần P, Q và điều kiện miền đơn liên của định lý trường thế.',
                  mappings: [
                    { symbolLatex: tex`P(x,y),\; Q(x,y)`, expressionLatex: tex`2xy + 1,\; x^2 - 4y`, note: 'Hai thành phần trường vector phẳng' },
                    { symbolLatex: tex`A,\; B`, expressionLatex: tex`(0, 1),\; (2, 3)`, note: 'Điểm đầu và điểm cuối' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tích phân đường loại 2 viết dạng $\int_{(x_A, y_A)}^{(x_B, y_B)}$ mà không chỉ định đường cong $C$.`,
                whyThisStep: tex`Trong bài tự luận, phải ghi rõ "trên miền đơn liên $\mathbb{R}^2$" mới đủ điều kiện chặt chẽ để suy ra không phụ thuộc đường đi.`,
                pitfallToAvoid: tex`Nếu $P, Q$ là phân thức có mẫu số, phải kiểm tra xem đường nối $A \to B$ có đi qua điểm làm mẫu bằng $0$ hay không.`
              }
            },
            {
              stepIndex: 2,
              title: 'Kiểm tra đẳng thức đạo hàm riêng chéo Q\'_x = P\'_y',
              actionTag: 'Kiểm tra điều kiện trường thế',
              latex: tex`\begin{cases} \dfrac{\partial Q}{\partial x} = \dfrac{\partial}{\partial x}(x^2 - 4y) = \hlR{2x} \\ \dfrac{\partial P}{\partial y} = \dfrac{\partial}{\partial y}(2xy + 1) = \hlR{2x} \end{cases} \implies \hlR{\frac{\partial Q}{\partial x} = \frac{\partial P}{\partial y}} \;\forall (x,y) \in \mathbb{R}^2`,
              transitionLabel: 'So sánh hai đạo hàm riêng chéo',
              explanation: tex`Ta có $\frac{\partial Q}{\partial x} = 2x$ và $\frac{\partial P}{\partial y} = 2x$. Hai đạo hàm riêng bằng nhau tại mọi điểm trên miền đơn liên $\mathbb{R}^2$, vậy $P\,dx + Q\,dy$ là vi phân toàn phần của một hàm thế vị $U(x,y)$ và tích phân không phụ thuộc đường đi!`,
              narrationText: 'Bước 2. Tính hai đạo hàm riêng chéo: đạo hàm của Q theo x bằng 2 x, và đạo hàm của P theo y cũng bằng 2 x. Hai biểu thức bằng nhau trên toàn mặt phẳng R 2, chứng tỏ tích phân không phụ thuộc đường đi.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch5-green-potential',
                  role: 'primary',
                  whyUsed: 'Tiêu chuẩn cần và đủ để tích phân đường loại 2 không phụ thuộc đường đi trên miền đơn liên.',
                  mappings: [
                    { symbolLatex: tex`\frac{\partial Q}{\partial x} = \frac{\partial P}{\partial y}`, expressionLatex: tex`2x = 2x`, note: 'Đẳng thức thỏa mãn đồng nhất' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hai kết quả $\frac{\partial Q}{\partial x}$ và $\frac{\partial P}{\partial y}$ khớp nhau từng ký tự một.`,
                whyThisStep: tex`Hoàn thành yêu cầu "Chứng minh không phụ thuộc đường đi" và mở khóa quyền tìm hàm thế vị $U(x,y)$.`,
                pitfallToAvoid: tex`Nếu tính ra $Q'_x \ne P'_y$ trong dạng bài này thì 99% là bạn vừa lấy đạo hàm riêng nhầm biến hoặc chép sai dấu đề bài!`
              }
            },
            {
              stepIndex: 3,
              title: 'Lấy nguyên hàm của P(x,y) theo biến x kèm hàm số φ(y)',
              actionTag: 'Nguyên hàm theo x',
              latex: tex`\frac{\partial U}{\partial x} = P(x,y) = \hlT{2xy + 1} \implies U(x,y) = \int (2xy + 1)\,dx = \hlR{x^2 y + x + \varphi(y)}`,
              transitionLabel: 'Tích phân U\'_x = 2xy + 1 theo biến x',
              explanation: tex`Hàm thế vị $U(x,y)$ phải thỏa $U'_x = P$ và $U'_y = Q$. Lấy nguyên hàm của $2xy + 1$ theo biến $x$ (coi $y$ là hằng số): $\int 2xy\,dx = 2y \cdot \frac{x^2}{2} = x^2 y$, $\int 1\,dx = x$. Vì coi $y$ là hằng số nên "hằng số tích phân" phải là một hàm khả vi $\varphi(y)$ theo biến $y$!`,
              narrationText: 'Bước 3. Từ điều kiện đạo hàm riêng của U theo x bằng P bằng 2 x y cộng 1, ta lấy nguyên hàm theo biến x khi coi y là hằng số, thu được U bằng x bình nhân y cộng x cộng với một hàm phi theo biến y.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Tính nguyên hàm của đa thức bậc nhất 2xy + 1 theo biến x.',
                  mappings: [
                    { symbolLatex: tex`\int 2y \cdot x\,dx`, expressionLatex: tex`x^2 y`, note: '2y là hệ số hằng khi tích phân theo x' },
                    { symbolLatex: tex`\int 1\,dx`, expressionLatex: tex`x`, note: 'Nguyên hàm của 1 theo x' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Thành phần $\varphi(y)$ ở cuối kết quả nguyên hàm.`,
                whyThisStep: tex`Khi đạo hàm theo $x$, mọi biểu thức chỉ chứa $y$ đều biến thành $0$; nên khi lấy nguyên hàm ngược lại theo $x$, ta phải cộng $\varphi(y)$ để khôi phục chúng!`,
                pitfallToAvoid: tex`Viết $+ C$ (hằng số) thay vì $+ \varphi(y)$ sẽ làm bạn không giải được bước đối chiếu với $Q(x,y)$!`
              }
            },
            {
              stepIndex: 4,
              title: 'Đạo hàm biểu thức U(x,y) vừa tìm theo biến y',
              actionTag: 'Đạo hàm theo y',
              latex: tex`\frac{\partial U}{\partial y} = \frac{\partial}{\partial y}\Big(\hlT{x^2 y} + \hlC{x} + \hlT{\varphi(y)}\Big) = \hlR{x^2 + \varphi'(y)}`,
              transitionLabel: 'Lấy đạo hàm hai vế theo y (coi x là hằng số)',
              explanation: tex`Đạo hàm $U(x,y) = x^2 y + x + \varphi(y)$ theo biến $y$: cụm $x^2 y$ cho ra $x^2$; cụm $+x$ không chứa $y$ nên đạo hàm theo $y$ bằng $0$; còn $\varphi(y)$ là hàm một biến $y$ nên đạo hàm là $\varphi'(y)$.`,
              narrationText: 'Bước 4. Lấy đạo hàm riêng theo biến y của biểu thức U vừa tìm được: đạo hàm của x bình nhân y theo y là x bình, đạo hàm của x theo y bằng 0, và đạo hàm của phi y là phi phẩy y.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-rules',
                  role: 'prerequisite',
                  whyUsed: 'Đạo hàm tổng theo biến y khi coi x là hằng số.',
                  mappings: [
                    { symbolLatex: tex`(x^2 \cdot y)'_y`, expressionLatex: tex`x^2`, note: 'x^2 đóng vai trò hệ số hằng' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cụm $x^2$ vừa xuất hiện khớp hoàn toàn với cụm $x^2$ nằm trong $Q(x,y) = x^2 - 4y$!`,
                whyThisStep: tex`Tạo cầu nối để đối chiếu $U'_y$ với hàm $Q(x,y)$ đề bài cho.`,
                pitfallToAvoid: tex`Nhớ $(x)'_y = 0$ chứ đừng viết nhầm $(x)' = 1$!`
              }
            },
            {
              stepIndex: 5,
              title: 'Đồng nhất U\'_y = Q(x,y) để rút gọn tìm φ\'(y)',
              actionTag: 'Đồng nhất tìm φ\'(y)',
              latex: tex`\frac{\partial U}{\partial y} = Q(x,y) \iff \hlC{x^2} + \varphi'(y) = \hlC{x^2} - 4y \implies \varphi'(y) = \hlR{-4y}`,
              transitionLabel: 'Cho U\'_y = Q(x,y) và triệt tiêu x² hai vế',
              explanation: tex`Cho $x^2 + \varphi'(y) = x^2 - 4y$. Giản ước $x^2$ ở cả hai vế, ta thu được $\varphi'(y) = -4y$ (chỉ còn phụ thuộc duy nhất biến $y$, không còn dính chữ $x$ nào!).`,
              narrationText: 'Bước 5. Cho đạo hàm của U theo y bằng Q, tức là x bình cộng phi phẩy y bằng x bình trừ 4 y. Triệt tiêu x bình ở cả hai vế, ta tìm được phi phẩy y bằng âm 4 y.',
              durationMs: 4100,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-transpose',
                  role: 'prerequisite',
                  whyUsed: 'Trừ x^2 hai vế để rút gọn phương trình tìm phi\'(y).',
                  mappings: [
                    { symbolLatex: tex`x^2 + A = x^2 + B`, expressionLatex: tex`\varphi'(y) = -4y`, note: 'Triệt tiêu x^2 hai vế' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Sau khi rút gọn, biểu thức $\varphi'(y)$ BẮT BUỘC không được chứa chữ $x$ nào!`,
                whyThisStep: tex`Đây là chốt tự kiểm tra cực hay: nếu vế phải của $\varphi'(y)$ vẫn còn dính chữ $x$, chắc chắn bạn đã tính nguyên hàm ở Bước 3 bị sai!`,
                pitfallToAvoid: tex`Giữ nguyên dấu âm của $-4y$ sau khi triệt tiêu $x^2$.`
              }
            },
            {
              stepIndex: 6,
              title: 'Lấy nguyên hàm theo y để chốt hàm thế vị U(x,y)',
              actionTag: 'Chốt hàm thế vị U(x,y)',
              latex: tex`\varphi(y) = \int (-4y)\,dy = \hlA{-2y^2} \quad (\text{chọn } C = 0) \implies U(x,y) = \hlR{x^2 y + x - 2y^2}`,
              transitionLabel: 'Tích phân φ\'(y) = -4y và thế lại vào U(x,y)',
              explanation: tex`Nguyên hàm của $-4y$ theo $y$ là $-4 \cdot \frac{y^2}{2} = -2y^2$ (vì chỉ cần tìm MỘT hàm thế vị để lấy hiệu $U(B) - U(A)$ nên ta chọn hằng số $C = 0$). Thay $\varphi(y) = -2y^2$ vào biểu thức Bước 3 được $U(x,y) = x^2 y + x - 2y^2$.`,
              narrationText: 'Bước 6. Lấy nguyên hàm của âm 4 y theo biến y với hằng số C chọn bằng 0, ta được phi y bằng âm 2 y bình phương. Thay trở lại biểu thức U, ta chốt được hàm thế vị U x y bằng x bình nhân y cộng x trừ 2 y bình phương.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Nguyên hàm của -4y theo dy bằng -2y^2.',
                  mappings: [
                    { symbolLatex: tex`\int -4y\,dy`, expressionLatex: tex`-4 \cdot \frac{y^2}{2} = -2y^2`, note: 'Rút gọn -4/2 = -2' }
                  ]
                },
                {
                  formulaId: 'tcc2-ch5-green-potential',
                  role: 'primary',
                  whyUsed: 'Hoàn chỉnh biểu thức hàm thế vị U(x,y) thỏa dU = P dx + Q dy.',
                  mappings: [
                    { symbolLatex: tex`U(x,y)`, expressionLatex: tex`x^2 y + x - 2y^2`, note: 'Hàm thế vị của trường vector' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Có thể thử lại trong 3 giây: $U'_x = 2xy + 1 = P$ và $U'_y = x^2 - 4y = Q$ — khớp tuyệt đối!`,
                whyThisStep: tex`Khi đã có $U(x,y)$, mọi con đường nối hai điểm đều quy về phép trừ hai giá trị đầu mút.`,
                pitfallToAvoid: tex`Nếu đề hỏi "họ tất cả hàm thế vị" thì ghi thêm $+ C$, còn để tính tích phân xác định thì chọn $C = 0$ là gọn nhất.`
              }
            },
            {
              stepIndex: 7,
              title: 'Tính giá trị thế năng U tại điểm cuối B(2,3) và điểm đầu A(0,1)',
              actionTag: 'Tính U(B) và U(A)',
              latex: tex`\begin{cases} U(2, 3) = \hlT{2^2 \cdot 3 + 2 - 2 \cdot 3^2} = 12 + 2 - 18 = \hlR{-4} \\ U(0, 1) = \hlT{0^2 \cdot 1 + 0 - 2 \cdot 1^2} = 0 + 0 - 2 = \hlR{-2} \end{cases}`,
              transitionLabel: 'Thay tọa độ B(2,3) và A(0,1) vào U(x,y)',
              explanation: tex`Tại điểm cuối $B(2, 3)$ (tức $x = 2, y = 3$): $U(2, 3) = 4 \cdot 3 + 2 - 2 \cdot 9 = 14 - 18 = -4$. Tại điểm đầu $A(0, 1)$ (tức $x = 0, y = 1$): $U(0, 1) = 0 + 0 - 2 \cdot 1 = -2$.`,
              narrationText: 'Bước 7. Tính giá trị hàm thế vị tại hai đầu mút: tại điểm cuối B tọa độ 2, 3 ta được 12 cộng 2 trừ 18 bằng âm 4; tại điểm đầu A tọa độ 0, 1 ta được 0 cộng 0 trừ 2 bằng âm 2.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-order-ops',
                  role: 'prerequisite',
                  whyUsed: 'Thực hiện đúng thứ tự lũy thừa trước, nhân chia rồi cộng trừ khi thay số.',
                  mappings: [
                    { symbolLatex: tex`2 \cdot 3^2`, expressionLatex: tex`2 \cdot 9 = 18`, note: 'Tính 3^2 = 9 trước rồi mới nhân 2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tọa độ điểm gồm cặp $(x, y)$ phải thay đúng chữ $x$ và đúng chữ $y$.`,
                whyThisStep: tex`Tách riêng việc tính $U(B)$ và $U(A)$ ra hai dòng giúp tránh nhầm dấu ngoặc kép khi thay trực tiếp vào một dòng dài.`,
                pitfallToAvoid: tex`Ở cụm $2 \cdot 3^2$, phải bình phương $3^2 = 9$ trước rồi nhân $2$ ra $18$, đừng lấy $(2 \cdot 3)^2 = 36$!`
              }
            },
            {
              stepIndex: 8,
              title: 'Áp dụng công thức hiệu thế vị I = U(B) - U(A)',
              actionTag: 'Kết luận tích phân',
              latex: tex`I = U(2, 3) - U(0, 1) = (\hlT{-4}) - (\hlM{-2}) = -4 \hlR{+ 2} = \hlR{-2}`,
              transitionLabel: 'Lấy U(điểm cuối) trừ U(điểm đầu)',
              explanation: tex`Theo định lý Newton-Leibniz cho tích phân đường trường thế, $I = U(2, 3) - U(0, 1) = (-4) - (-2) = -4 + 2 = -2$.`,
              narrationText: 'Bước 8. Áp dụng công thức hiệu thế vị, lấy giá trị tại điểm cuối trừ đi giá trị tại điểm đầu: âm 4 trừ đi âm 2 bằng âm 4 cộng 2, cho kết quả cuối cùng I bằng âm 2.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch5-green-potential',
                  role: 'primary',
                  whyUsed: 'Công thức Newton-Leibniz tính tích phân đường qua hiệu hàm thế vị U(B) - U(A).',
                  mappings: [
                    { symbolLatex: tex`U(B) - U(A)`, expressionLatex: tex`U(2,3) - U(0,1) = -4 - (-2)`, note: 'Hiệu thế vị tại điểm cuối và điểm đầu' }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Phá ngoặc trừ số âm: -4 - (-2) = -4 + 2 = -2.',
                  mappings: [
                    { symbolLatex: tex`-4 - (-2)`, expressionLatex: tex`-2`, note: 'Cộng trừ hai số nguyên trái dấu' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cả $U(B)$ và $U(A)$ đều là số âm.`,
                whyThisStep: tex`Chốt đáp số cuối cùng mà không cần quan tâm đường đi nối $(0,1)$ tới $(2,3)$ có hình thù gì.`,
                pitfallToAvoid: tex`Nhớ lấy **Điểm cuối trừ Điểm đầu** ($U(B) - U(A)$), lấy ngược lại sẽ bị sai dấu thành $+2$!`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc2-ch5-q-green-1',
          question: tex`Cho biểu thức vi phân $\big(3x^2 y + e^x\big)\,dx + \big(a x^3 + \cos y\big)\,dy$. Với giá trị nào của hằng số $a$ thì tích phân đường $\int_C P\,dx + Q\,dy$ không phụ thuộc vào đường đi trên toàn mặt phẳng $\mathbb{R}^2$?`,
          options: [
            tex`a = 1`,
            tex`a = 3`,
            tex`a = 0`,
            tex`a = -1`
          ],
          correctIndex: 0,
          explanation: tex`Điều kiện không phụ thuộc đường đi trên $\mathbb{R}^2$ là $\frac{\partial Q}{\partial x} = \frac{\partial P}{\partial y}$. Ta có $\frac{\partial Q}{\partial x} = 3ax^2$ và $\frac{\partial P}{\partial y} = 3x^2$. Đồng nhất $3ax^2 = 3x^2 \implies a = 1$.`
        },
        {
          id: 'tcc2-ch5-q-green-2',
          question: tex`Cho $C^-$ là đường tròn $x^2 + y^2 = 4$ đi CÙNG chiều kim đồng hồ. Áp dụng công thức Green cho tích phân $I = \oint_{C^-} (-2y\,dx + 3x\,dy)$ ta thu được giá trị nào?`,
          options: [
            tex`-20\pi`,
            tex`20\pi`,
            tex`-4\pi`,
            tex`4\pi`
          ],
          correctIndex: 0,
          explanation: tex`Ta có $P = -2y \implies P'_y = -2$ và $Q = 3x \implies Q'_x = 3$, nên $Q'_x - P'_y = 3 - (-2) = 5$. Vì $C^-$ đi CÙNG chiều kim đồng hồ (chiều âm!) trên hình tròn bán kính $R = 2$ (diện tích $S = \pi \cdot 2^2 = 4\pi$), nên $I = -\iint_D 5\,dx\,dy = -5 \cdot 4\pi = -20\pi$.`
        }
      ]
    },

    // ==================== 4. TÍCH PHÂN MẶT LOẠI 1 ====================
    {
      id: 'tcc2-ch5-surface-integral-type1',
      kind: 'main',
      courseId: 'tcc2',
      chapterId: 'tcc2-ch5-line-surface-integrals',
      order: 4,
      title: 'Tích phân mặt loại 1 (Tích phân theo diện tích mặt cong)',
      shortTitle: 'TP mặt loại 1 (dS)',
      universityTopic: 'Toán cao cấp 2 — Tích phân đường, mặt & Lý thuyết trường',
      level: 'trung-binh',
      formulaLatex: tex`\iint_S f(x,y,z)\,dS = \iint_{D_{xy}} f\big(x, y, z(x,y)\big)\sqrt{1 + \big(z'_x\big)^2 + \big(z'_y\big)^2}\,dx\,dy`,
      conditionsLatex: tex`S: z = z(x,y) \text{ trơn từng mảnh có hình chiếu vuông góc lên mặt phẳng } Oxy \text{ là miền } D_{xy};\; f(x,y,z) \text{ liên tục trên } S`,
      plainLanguage: tex`Giống hệt tích phân đường loại 1 nhưng nâng từ "sợi dây" lên "tấm vỏ mỏng cong trong không gian" (như mái vòm nhà thờ hay vỏ quả trứng)! Nếu $f(x,y,z)$ là mật độ khối lượng trên mỗi đơn vị diện tích của tấm vỏ $S$, thì tích phân mặt loại 1 chính là tổng khối lượng của cả tấm vỏ đó. Tấm vỏ càng nghiêng dốc ($z'_x, z'_y$ càng lớn) thì diện tích thật $dS$ của nó càng lớn hơn diện tích bóng chiếu $dx\,dy$ dưới sàn nhà theo hệ số căn $\sqrt{1 + (z'_x)^2 + (z'_y)^2}$. Và vì là khối lượng nên nó KHÔNG phụ thuộc vào việc bạn sơn mặt trên hay mặt dưới!`,
      miniExampleLatex: tex`S: z = x + y \text{ trên } D_{xy} = [0,1]^2 \implies dS = \sqrt{1 + 1^2 + 1^2}\,dx\,dy = \sqrt{3}\,dx\,dy \implies \iint_S 1\,dS = \sqrt{3}`,
      miniExampleNote: tex`Khi $f \equiv 1$, tích phân $\iint_S 1\,dS$ chính là diện tích của phần mặt cong $S$.`,
      variants: [
        {
          title: 'Chiếu mặt cong S: x = x(y,z) lên mặt phẳng Oyz',
          latex: tex`\iint_S f(x,y,z)\,dS = \iint_{D_{yz}} f\big(x(y,z), y, z\big)\sqrt{1 + \big(x'_y\big)^2 + \big(x'_z\big)^2}\,dy\,dz`,
          note: tex`Dùng khi mặt cong là mặt trụ song song trục $Oz$ (ví dụ $x^2 + y^2 = R^2$ không rút được $z$!) hoặc viết dạng $x = x(y,z)$ gọn hơn. Tương tự chiếu lên $Oxz$ dùng $\sqrt{1 + (y'_x)^2 + (y'_z)^2}\,dx\,dz$.`
        },
        {
          title: 'Công thức tính diện tích mặt cong S',
          latex: tex`\operatorname{Area}(S) = \iint_S 1\,dS = \iint_{D_{xy}} \sqrt{1 + \big(z'_x\big)^2 + \big(z'_y\big)^2}\,dx\,dy`,
          note: tex`Diện tích mặt cong luôn lớn hơn hoặc bằng diện tích hình chiếu $D_{xy}$ của nó.`
        },
        {
          title: 'Mặt cầu tâm O bán kính R trong tọa độ cầu',
          latex: tex`S: x^2 + y^2 + z^2 = R^2 \implies dS = R^2 \sin\theta\,d\theta\,d\varphi \quad (\theta \in [0,\pi],\; \varphi \in [0, 2\pi])`,
          note: tex`Với mặt cầu trọn vẹn, dùng tham số tọa độ cầu tránh phải tách thành hai nửa mặt cầu trên/dưới và tránh mẫu số bằng $0$ ở xích đạo.`
        }
      ],
      patternRecognition: [
        tex`Có hai dấu tích phân $\iint_S$ đi kèm vi phân diện tích mặt $dS$ (chữ $S$ viết hoa, không phải $dx\,dy$).`,
        tex`Đề bài không hề nhắc tới "phía trên / phía dưới / phía ngoài / pháp tuyến" của mặt $S$.`,
        tex`Bài toán yêu cầu tính diện tích mặt cong hoặc khối lượng mặt cong mỏng có mật độ $\rho(x,y,z)$.`
      ],
      patternKeywords: ['tich phan mat loai 1', 'dien tich mat cong dS', 'sqrt(1 + zx^2 + zy^2)', 'hinh chieu Dxy', 'khoi luong vo mong'],
      examTips: [
        tex`Trước khi lao vào tính tích phân kép, HÃY DÙNG PHƯƠNG TRÌNH MẶT $S$ để rút gọn hàm $f(x,y,z)$ trước! Ví dụ trên mặt nón $z = \sqrt{x^2 + y^2}$ hay mặt phẳng $x + y + z = 1$, thế vào $f$ thường giúp biểu thức rút gọn một nửa.`,
        tex`Cách tìm nhanh hình chiếu $D_{xy}$ của mặt nằm trong góc phần tám thứ nhất ($x \ge 0, y \ge 0, z \ge 0$): Chỉ cần cho $z = 0$ trong phương trình mặt $S$ sẽ ra ngay đường biên của $D_{xy}$ trên mặt phẳng $Oxy$!`,
        tex`Nếu mặt $S$ là mặt phẳng $Ax + By + Cz = D$ ($C \ne 0$), thì $dS = \frac{\sqrt{A^2 + B^2 + C^2}}{|C|}\,dx\,dy$ luôn là một hằng số nhân $dx\,dy$, đưa được thẳng ra ngoài dấu tích phân kép!`
      ],
      classicMistakes: [
        tex`Quên số $1$ trong căn: viết nhầm $dS = \sqrt{(z'_x)^2 + (z'_y)^2}\,dx\,dy$ thay vì $\sqrt{1 + (z'_x)^2 + (z'_y)^2}\,dx\,dy$!`,
        tex`Chỉ thay $dS$ mà quên thế $z = z(x,y)$ vào biến $z$ còn sót lại trong hàm $f(x,y,z)$.`,
        tex`Xác định sai miền chiếu $D_{xy}$: trên góc phần tám thứ nhất của $x + y + z = 1$, miền chiếu $D_{xy}$ là hình TAM GIÁC ($0 \le x \le 1, 0 \le y \le 1 - x$) chứ KHÔNG PHẢI hình vuông $[0,1] \times [0,1]$!`
      ],
      prerequisiteIds: ['pre-deriv-power-rad', 'pre-id-diff-squares', 'pre-id-square-diff', 'pre-int-basic-table'],
      relatedFormulaIds: ['tcc2-ch5-line-integral-type1', 'tcc2-ch5-surface-integral-type2'],
      workedExamples: [
        {
          id: 'tcc2-ch5-ex-surf1-plane-octant',
          difficulty: 'trung-binh',
          title: 'Tích phân mặt loại 1 trên mặt phẳng trong góc phần tám thứ nhất',
          problemStatement: tex`Tính tích phân mặt loại 1 với $S$ là phần mặt phẳng $x + y + z = 1$ nằm trong góc phần tám thứ nhất ($x \ge 0, y \ge 0, z \ge 0$):`,
          problemLatex: tex`I = \iint_S (2x + 2y + z)\,dS, \quad S: x + y + z = 1 \;(x, y, z \ge 0)`,
          goalSummary: tex`Rút $z = 1 - x - y$, tính yếu tố vi phân mặt $dS = \sqrt{3}\,dx\,dy$, xác định hình chiếu tam giác $D_{xy}$ trên $Oxy$ rồi giải tích phân lặp hai lớp.`,
          finalAnswerLatex: tex`I = \frac{5\sqrt{3}}{6}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Rút phương trình mặt z(x,y) và tìm hình chiếu tam giác D_xy',
              actionTag: 'Rút z & Tìm miền chiếu',
              latex: tex`S: \hlA{z = 1 - x - y}; \quad z \ge 0 \iff 1 - x - y \ge 0 \iff y \le 1 - x \implies D_{xy}: \begin{cases} \hlR{0 \le x \le 1} \\ \hlR{0 \le y \le 1 - x} \end{cases}`,
              transitionLabel: 'Đề bài xuất phát & chiếu mặt S xuống Oxy',
              explanation: tex`Từ $x + y + z = 1$ ta rút $z = 1 - x - y$. Vì $S$ nằm trong góc phần tám thứ nhất nên $x \ge 0, y \ge 0$ và $z = 1 - x - y \ge 0 \implies x + y \le 1$. Vậy hình chiếu $D_{xy}$ trên mặt phẳng $Oxy$ là tam giác vuông giới hạn bởi $x = 0, y = 0$ và đường thẳng $y = 1 - x$.`,
              narrationText: 'Bước 1. Từ phương trình mặt phẳng, ta rút z bằng 1 trừ x trừ y. Kết hợp điều kiện x, y, z không âm, từ 1 trừ x trừ y lớn hơn hoặc bằng 0 ta suy ra y nhỏ hơn hoặc bằng 1 trừ x. Vậy hình chiếu D x y là miền tam giác với x chạy từ 0 đến 1 và y chạy từ 0 đến 1 trừ x.',
              durationMs: 5000,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch5-surface-integral-type1',
                  role: 'primary',
                  whyUsed: 'Biểu diễn mặt cong dạng tường minh z = z(x,y) và tìm miền hình chiếu D_xy.',
                  mappings: [
                    { symbolLatex: tex`z(x,y)`, expressionLatex: tex`1 - x - y`, note: 'Hàm cao độ của mặt phẳng S' },
                    { symbolLatex: tex`D_{xy}`, expressionLatex: tex`0 \le x \le 1,\; 0 \le y \le 1 - x`, note: 'Miền tam giác chiếu trên Oxy' }
                  ]
                },
                {
                  formulaId: 'pre-eq-linear-ineq',
                  role: 'prerequisite',
                  whyUsed: 'Giải bất phương trình bậc nhất 1 - x - y >= 0 để tìm cận trên của y.',
                  mappings: [
                    { symbolLatex: tex`1 - x - y \ge 0`, expressionLatex: tex`y \le 1 - x`, note: 'Chuyển -y sang vế phải thành +y' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Điều kiện "góc phần tám thứ nhất ($x, y, z \ge 0$)" đi cùng mặt phẳng chắn $Ax + By + Cz = D$.`,
                whyThisStep: tex`Tìm đúng biên tam giác $y \le 1 - x$ là chìa khóa quyết định cận tích phân lặp.`,
                pitfallToAvoid: tex`Tuyệt đối không viết nhầm $0 \le y \le 1$ (đó là hình vuông, làm thừa hẳn một nửa diện tích!).`
              }
            },
            {
              stepIndex: 2,
              title: 'Tính hai đạo hàm riêng z\'_x và z\'_y rồi lập vi phân diện tích mặt dS',
              actionTag: 'Tính vi phân mặt dS',
              latex: tex`z'_x = \hlT{-1}, \quad z'_y = \hlT{-1} \implies dS = \sqrt{1 + (\hlT{-1})^2 + (\hlT{-1})^2}\,dx\,dy = \sqrt{1 + 1 + 1}\,dx\,dy = \hlR{\sqrt{3}\,dx\,dy}`,
              transitionLabel: 'Tính z\'_x, z\'_y và thế vào công thức căn của dS',
              explanation: tex`Đạo hàm $z = 1 - x - y$ theo $x$ được $z'_x = -1$, theo $y$ được $z'_y = -1$. Thế vào công thức vi phân mặt: $dS = \sqrt{1 + (-1)^2 + (-1)^2}\,dx\,dy = \sqrt{3}\,dx\,dy$.`,
              narrationText: 'Bước 2. Tính đạo hàm riêng của z theo x được âm 1, theo y cũng được âm 1. Thay vào công thức vi phân diện tích mặt d S bằng căn bậc hai của 1 cộng âm 1 bình cộng âm 1 bình, ta được căn 3 nhân d x d y.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch5-surface-integral-type1',
                  role: 'primary',
                  whyUsed: 'Công thức vi phân diện tích mặt cong dS khi chiếu xuống mặt phẳng Oxy.',
                  mappings: [
                    { symbolLatex: tex`\sqrt{1 + (z'_x)^2 + (z'_y)^2}`, expressionLatex: tex`\sqrt{1 + 1 + 1} = \sqrt{3}`, note: 'Hệ số độ nghiêng của mặt phẳng' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Các đạo hàm riêng của mặt phẳng luôn là hằng số.`,
                whyThisStep: tex`Nhờ $dS = \sqrt{3}\,dx\,dy$ có hệ số hằng $\sqrt{3}$, việc tính tích phân phía sau hoàn toàn không còn chứa dấu căn theo biến!`,
                pitfallToAvoid: tex`Đừng quên số $1$ đầu tiên trong căn (nếu quên sẽ ra $\sqrt{2}$ thay vì $\sqrt{3}$!).`
              }
            },
            {
              stepIndex: 3,
              title: 'Thế z = 1 - x - y vào hàm dưới dấu tích phân và rút gọn',
              actionTag: 'Thế z vào f(x,y,z)',
              latex: tex`f\big(x, y, z(x,y)\big) = 2x + 2y + \hlT{z} = 2x + 2y + (\hlA{1 - x - y}) = \hlR{x + y + 1}`,
              transitionLabel: 'Thay z = 1 - x - y và thu gọn đồng dạng',
              explanation: tex`Trên mặt $S$, tọa độ $z$ luôn bằng $1 - x - y$. Thay vào $2x + 2y + z$ và thu gọn các hạng tử đồng dạng: $(2x - x) + (2y - y) + 1 = x + y + 1$.`,
              narrationText: 'Bước 3. Thế z bằng 1 trừ x trừ y vào biểu thức 2 x cộng 2 y cộng z dưới dấu tích phân, rồi thu gọn các hạng tử đồng dạng ta được x cộng y cộng 1.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Gom các đơn thức đồng dạng 2x - x = x và 2y - y = y.',
                  mappings: [
                    { symbolLatex: tex`2x - x,\; 2y - y`, expressionLatex: tex`x,\; y`, note: 'Thu gọn biến x và y' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Biến $z$ xuất hiện trong hàm $f(x,y,z)$.`,
                whyThisStep: tex`Tích phân kép trên $D_{xy}$ chỉ chấp nhận hai biến $x$ và $y$, không được phép còn sót chữ $z$!`,
                pitfallToAvoid: tex`Nếu trước $z$ là dấu trừ hay hệ số nhân (ví dụ $-3z$), hãy nhớ bọc ngoặc $-3(1 - x - y)$ khi thế.`
              }
            },
            {
              stepIndex: 4,
              title: 'Thiết lập tích phân lặp hai lớp trên miền tam giác D_xy',
              actionTag: 'Lập tích phân lặp',
              latex: tex`I = \iint_{D_{xy}} \hlT{(x + y + 1)} \cdot \hlA{\sqrt{3}\,dx\,dy} = \hlR{\sqrt{3}}\int_0^1 dx \int_0^{1-x} (x + 1 + y)\,dy`,
              transitionLabel: 'Đưa hằng số √3 ra ngoài và viết cận tam giác',
              explanation: tex`Đưa hằng số $\sqrt{3}$ ra ngoài dấu tích phân. Sắp xếp lại $(x + y + 1) = (x + 1) + y$ để thấy rõ $(x + 1)$ là hằng số khi lấy tích phân lớp trong theo $dy$ từ $0$ đến $1 - x$.`,
              narrationText: 'Bước 4. Đưa hằng số căn 3 ra trước dấu tích phân và thiết lập tích phân lặp: lớp ngoài x chạy từ 0 đến 1, lớp trong y chạy từ 0 đến 1 trừ x của biểu thức x cộng 1 cộng y theo d y.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch5-surface-integral-type1',
                  role: 'primary',
                  whyUsed: 'Chuyển hoàn toàn tích phân mặt loại 1 về tích phân lặp trên D_xy.',
                  mappings: [
                    { symbolLatex: tex`\iint_{D_{xy}}`, expressionLatex: tex`\int_0^1 dx \int_0^{1-x} dy`, note: 'Cận ngoài hằng số, cận trong phụ thuộc x' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cận phụ thuộc biến ($1 - x$) luôn phải đặt ở tích phân LỚP TRONG, cận hằng số ($[0, 1]$) đặt ở LỚP NGOÀI.`,
                whyThisStep: tex`Nhóm $(x + 1)$ lại một cụm giúp khi lấy nguyên hàm theo $y$ không bị nhầm lẫn giữa hằng số và biến.`,
                pitfallToAvoid: tex`Không bao giờ được để cận chứa chữ $x$ ở tích phân ngoài cùng (vì kết quả cuối cùng của tích phân phải là một con số!).`
              }
            },
            {
              stepIndex: 5,
              title: 'Tính tích phân lớp trong theo biến y',
              actionTag: 'Tích phân lớp trong',
              latex: tex`J(x) = \int_0^{1-x} \big(\hlT{(x + 1)} + \hlT{y}\big)\,dy = \left[(x + 1)y + \frac{y^2}{2}\right]_0^{1-x} = \hlR{(1 + x)(1 - x) + \frac{(1 - x)^2}{2}}`,
              transitionLabel: 'Lấy nguyên hàm theo y và thay cận y = 1 - x',
              explanation: tex`Nguyên hàm của hằng số $(x + 1)$ theo $y$ là $(x + 1)y$; nguyên hàm của $y$ là $\frac{y^2}{2}$. Thay cận trên $y = 1 - x$ (tại cận dưới $y = 0$ cả hai hạng tử đều bằng $0$).`,
              narrationText: 'Bước 5. Tính tích phân lớp trong theo biến y: nguyên hàm của x cộng 1 theo y là x cộng 1 nhân y, nguyên hàm của y là y bình chia 2. Thay cận trên y bằng 1 trừ x và cận dưới bằng 0, ta được 1 cộng x nhân 1 trừ x cộng với 1 trừ x tất cả bình chia 2.',
              durationMs: 4700,
              formulaRefs: [
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Nguyên hàm của hằng số và của biến bậc nhất y.',
                  mappings: [
                    { symbolLatex: tex`\int c\,dy,\; \int y\,dy`, expressionLatex: tex`(x+1)y,\; \frac{y^2}{2}`, note: 'Coi x + 1 là hằng số khi tích phân theo y' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Xuất hiện hai hằng đẳng thức quen thuộc: $(1 + x)(1 - x)$ và $(1 - x)^2$!`,
                whyThisStep: tex`Khử hoàn toàn biến $y$, đưa biểu thức lớp trong về một đa thức bậc hai theo $x$.`,
                pitfallToAvoid: tex`Khi thay $y = 1 - x$ vào $\frac{y^2}{2}$, phải bình phương cả ngoặc $(1 - x)^2$ chứ không phải $1 - x^2$!`
              }
            },
            {
              stepIndex: 6,
              title: 'Khai triển hằng đẳng thức và quy đồng rút gọn đa thức theo x',
              actionTag: 'Khai triển & Thu gọn',
              latex: tex`J(x) = \hlA{(1 - x^2)} + \frac{\hlA{1 - 2x + x^2}}{2} = \frac{2 - 2x^2 + 1 - 2x + x^2}{2} = \hlR{\frac{3 - 2x - x^2}{2}}`,
              transitionLabel: 'Dùng hằng đẳng thức (1+x)(1-x) = 1-x² và (1-x)² = 1-2x+x²',
              explanation: tex`Áp dụng hiệu hai bình phương $(1 + x)(1 - x) = 1 - x^2$ và bình phương một hiệu $(1 - x)^2 = 1 - 2x + x^2$. Quy đồng mẫu số chung bằng $2$: $(2 + 1) - 2x + (-2x^2 + x^2) = 3 - 2x - x^2$.`,
              narrationText: 'Bước 6. Khai triển hai hằng đẳng thức: 1 cộng x nhân 1 trừ x bằng 1 trừ x bình; 1 trừ x tất cả bình bằng 1 trừ 2 x cộng x bình. Quy đồng mẫu số 2 và thu gọn, ta được 3 trừ 2 x trừ x bình tất cả chia 2.',
              durationMs: 4700,
              formulaRefs: [
                {
                  formulaId: 'pre-id-diff-squares',
                  role: 'prerequisite',
                  whyUsed: 'Khai triển tích (1 + x)(1 - x) = 1 - x^2.',
                  mappings: [
                    { symbolLatex: tex`(a + b)(a - b) = a^2 - b^2`, expressionLatex: tex`(1 + x)(1 - x) = 1 - x^2`, note: 'Hiệu hai bình phương' }
                  ]
                },
                {
                  formulaId: 'pre-id-square-diff',
                  role: 'prerequisite',
                  whyUsed: 'Khai triển bình phương một hiệu (1 - x)^2 = 1 - 2x + x^2.',
                  mappings: [
                    { symbolLatex: tex`(a - b)^2 = a^2 - 2ab + b^2`, expressionLatex: tex`(1 - x)^2 = 1 - 2x + x^2`, note: 'Bình phương một hiệu' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hai phân thức có mẫu $1$ và mẫu $2$.`,
                whyThisStep: tex`Gộp gọn thành một đa thức duy nhất $\frac{1}{2}(3 - 2x - x^2)$ giúp bước lấy nguyên hàm lớp ngoài giảm một nửa khối lượng tính toán.`,
                pitfallToAvoid: tex`Khi quy đồng $(1 - x^2) = \frac{2 - 2x^2}{2}$, nhớ nhân $2$ cho cả $-x^2$ thành $-2x^2$, cộng với $+x^2$ còn $-x^2$.`
              }
            },
            {
              stepIndex: 7,
              title: 'Tính tích phân lớp ngoài theo biến x từ 0 đến 1',
              actionTag: 'Tích phân lớp ngoài',
              latex: tex`I = \sqrt{3}\int_0^1 \hlT{\frac{3 - 2x - x^2}{2}}\,dx = \frac{\sqrt{3}}{2}\left[\hlR{3x - x^2 - \frac{x^3}{3}}\right]_0^1`,
              transitionLabel: 'Đưa 1/2 ra ngoài và lấy nguyên hàm đa thức bậc hai',
              explanation: tex`Đưa mẫu số $\frac{1}{2}$ ra ngoài ghép với $\sqrt{3}$ thành $\frac{\sqrt{3}}{2}$. Lấy nguyên hàm từng hạng tử theo $x$: $\int 3\,dx = 3x$, $\int 2x\,dx = x^2$, $\int x^2\,dx = \frac{x^3}{3}$.`,
              narrationText: 'Bước 7. Thay kết quả vào tích phân lớp ngoài, đưa hệ số 1 phần 2 ra ngoài thành căn 3 chia 2. Lấy nguyên hàm của 3 trừ 2 x trừ x bình theo x được 3 x trừ x bình trừ x mũ 3 chia 3.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Lấy nguyên hàm từng hạng tử của đa thức 3 - 2x - x^2.',
                  mappings: [
                    { symbolLatex: tex`\int (3 - 2x - x^2)\,dx`, expressionLatex: tex`3x - x^2 - \frac{x^3}{3}`, note: 'Nguyên hàm đa thức' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cận tích phân là đoạn chuẩn $[0, 1]$ siêu dễ thay số.`,
                whyThisStep: tex`Chuẩn bị áp dụng công thức Newton-Leibniz cho bước cuối.`,
                pitfallToAvoid: tex`Đừng bỏ quên hệ số $\frac{\sqrt{3}}{2}$ đang đứng chờ ở đầu dòng!`
              }
            },
            {
              stepIndex: 8,
              title: 'Thay cận x = 1, x = 0 và quy đồng phân số ra đáp số',
              actionTag: 'Thay cận & Rút gọn',
              latex: tex`I = \frac{\sqrt{3}}{2}\left(3 - 1 - \frac{1}{3} - \hlC{0}\right) = \frac{\sqrt{3}}{2}\left(\hlT{2 - \frac{1}{3}}\right) = \frac{\sqrt{3}}{2} \cdot \frac{5}{3} = \hlR{\frac{5\sqrt{3}}{6}}`,
              transitionLabel: 'Tính 3 - 1 - 1/3 = 5/3 rồi nhân với √3/2',
              explanation: tex`Thay $x = 1$ được $3 - 1 - \frac{1}{3} = 2 - \frac{1}{3} = \frac{6 - 1}{3} = \frac{5}{3}$ (tại $x = 0$ biểu thức bằng $0$). Nhân hai phân số $\frac{\sqrt{3}}{2} \cdot \frac{5}{3} = \frac{5\sqrt{3}}{6}$.`,
              narrationText: 'Bước 8. Thay cận trên x bằng 1 được 3 trừ 1 trừ 1 phần 3, bằng 2 trừ 1 phần 3 tức là 5 phần 3. Nhân với căn 3 chia 2 ở ngoài, ta thu được đáp số cuối cùng I bằng 5 căn 3 phần 6.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Quy đồng 2 - 1/3 = 5/3.',
                  mappings: [
                    { symbolLatex: tex`2 - \frac{1}{3}`, expressionLatex: tex`\frac{6 - 1}{3} = \frac{5}{3}`, note: 'Quy đồng mẫu 3' }
                  ]
                },
                {
                  formulaId: 'pre-arith-frac-muldiv',
                  role: 'prerequisite',
                  whyUsed: 'Nhân tử với tử, mẫu với mẫu: (sqrt(3)/2) * (5/3) = 5*sqrt(3)/6.',
                  mappings: [
                    { symbolLatex: tex`\frac{a}{b} \cdot \frac{c}{d}`, expressionLatex: tex`\frac{\sqrt{3} \cdot 5}{2 \cdot 3} = \frac{5\sqrt{3}}{6}`, note: 'Nhân hai phân số' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cả hàm $2x + 2y + z > 0$ lẫn $dS > 0$ trên góc phần tám thứ nhất, kết quả $\frac{5\sqrt{3}}{6} > 0$ hoàn toàn hợp lý.`,
                whyThisStep: tex`Mẹo kiểm tra nhanh phòng thi: Trọng tâm tam giác $x+y+z=1$ là $(\frac{1}{3}, \frac{1}{3}, \frac{1}{3})$, giá trị hàm bậc nhất tại trọng tâm là $\frac{2}{3} + \frac{2}{3} + \frac{1}{3} = \frac{5}{3}$, nhân diện tích tam giác $\frac{\sqrt{3}}{2}$ ra ngay $\frac{5\sqrt{3}}{6}$!`,
                pitfallToAvoid: tex`Đừng rút gọn nhầm $\sqrt{3}$ ở tử với $3$ ở mẫu thành $1$ (nếu rút gọn thì $\frac{\sqrt{3}}{3} = \frac{1}{\sqrt{3}}$ chứ không phải $1$!).`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc2-ch5-q-surf1-1',
          question: tex`Cho mặt paraboloid $S: z = x^2 + y^2$ với $x^2 + y^2 \le 1$. Yếu tố vi phân diện tích mặt $dS$ khi chiếu xuống mặt phẳng $Oxy$ bằng:`,
          options: [
            tex`\sqrt{1 + 4x^2 + 4y^2}\,dx\,dy`,
            tex`\sqrt{1 + 2x + 2y}\,dx\,dy`,
            tex`\sqrt{4x^2 + 4y^2}\,dx\,dy`,
            tex`\sqrt{1 + x^4 + y^4}\,dx\,dy`
          ],
          correctIndex: 0,
          explanation: tex`Từ $z = x^2 + y^2$ ta có $z'_x = 2x$ và $z'_y = 2y$. Do đó $dS = \sqrt{1 + (z'_x)^2 + (z'_y)^2}\,dx\,dy = \sqrt{1 + (2x)^2 + (2y)^2}\,dx\,dy = \sqrt{1 + 4x^2 + 4y^2}\,dx\,dy$.`
        },
        {
          id: 'tcc2-ch5-q-surf1-2',
          question: tex`Diện tích của phần mặt phẳng $z = 2x + 2y$ nằm phía trên hình vuông đơn vị $D_{xy} = [0, 1] \times [0, 1]$ bằng bao nhiêu?`,
          options: [
            tex`3`,
            tex`\sqrt{5}`,
            tex`9`,
            tex`1`
          ],
          correctIndex: 0,
          explanation: tex`Ta có $z'_x = 2, z'_y = 2 \implies dS = \sqrt{1 + 2^2 + 2^2}\,dx\,dy = \sqrt{9}\,dx\,dy = 3\,dx\,dy$. Diện tích mặt phẳng là $\iint_{D_{xy}} 3\,dx\,dy = 3 \cdot S(D_{xy}) = 3 \cdot 1 = 3$.`
        }
      ]
    },

    // ==================== 5. TÍCH PHÂN MẶT LOẠI 2 ====================
    {
      id: 'tcc2-ch5-surface-integral-type2',
      kind: 'main',
      courseId: 'tcc2',
      chapterId: 'tcc2-ch5-line-surface-integrals',
      order: 5,
      title: 'Tích phân mặt loại 2 (Thông lượng của trường vector qua mặt định hướng)',
      shortTitle: 'TP mặt loại 2 (Thông lượng)',
      universityTopic: 'Toán cao cấp 2 — Tích phân đường, mặt & Lý thuyết trường',
      level: 'trung-binh',
      formulaLatex: tex`\iint_S P\,dy\,dz + Q\,dz\,dx + R\,dx\,dy = \pm \iint_{D_{xy}} \Big[-P\,z'_x - Q\,z'_y + R\Big]_{z = z(x,y)} dx\,dy`,
      conditionsLatex: tex`S: z = z(x,y) \text{ định hướng bởi pháp tuyến } \vec{n}; \text{ lấy dấu } (+) \text{ nếu } \vec{n} \text{ hướng LÊN TRÊN } (\cos\gamma > 0, \text{ góc nhọn với } Oz), \text{ lấy dấu } (-) \text{ nếu } \vec{n} \text{ hướng XUỐNG DƯỚI } (\cos\gamma < 0)`,
      plainLanguage: tex`Hãy hình dung mặt cong $S$ như một tấm lưới vợt đặt giữa dòng nước đang chảy với vận tốc $\vec{F} = (P, Q, R)$. Tích phân mặt loại 2 chính là THÔNG LƯỢNG — lượng nước chảy xuyên qua tấm lưới theo chiều pháp tuyến $\vec{n}$ đã chọn trong một đơn vị thời gian! Nếu bạn lật ngược mặt lưới (đổi hướng pháp tuyến từ mặt trên sang mặt dưới) thì thông lượng giữ nguyên độ lớn nhưng ĐỔI DẤU ngược lại. Đặc biệt, nhờ công thức gộp thần tốc $\pm \iint_{D_{xy}} [-P z'_x - Q z'_y + R]\,dx\,dy$, bạn chiếu một phát cả 3 thành phần xuống duy nhất mặt phẳng $Oxy$ mà không cần chiếu lên 3 mặt tọa độ riêng lẻ!`,
      miniExampleLatex: tex`S: z = 3 \text{ trên } D_{xy} = [0,1]^2 \text{ hướng lên } (+) \implies \iint_S z^2\,dx\,dy = +\iint_{[0,1]^2} 3^2\,dx\,dy = 9`,
      miniExampleNote: tex`Với mặt nằm ngang $z = 3$ hướng lên trên ($\vec{n} = \vec{k}$, dấu $+$), $z'_x = z'_y = 0$, ta chỉ cần thay $z = 3$ và tính tích phân kép trên hình vuông.`,
      variants: [
        {
          title: 'Dạng chỉ có thành phần R(x,y,z) dx dy chiếu lên Oxy',
          latex: tex`\iint_S R(x,y,z)\,dx\,dy = \pm \iint_{D_{xy}} R\big(x, y, z(x,y)\big)\,dx\,dy \quad \big(+\text{ nếu } \cos\gamma > 0;\; -\text{ nếu } \cos\gamma < 0\big)`,
          note: tex`Tương tự: $\iint_S P\,dy\,dz = \pm \iint_{D_{yz}} P(x(y,z),y,z)\,dy\,dz$ (dấu theo góc với trục $Ox$) và $\iint_S Q\,dz\,dx = \pm \iint_{D_{xz}} Q(x,y(x,z),z)\,dx\,dz$ (dấu theo góc với trục $Oy$).`
        },
        {
          title: 'Liên hệ giữa Tích phân mặt loại 2 và Tích phân mặt loại 1',
          latex: tex`\iint_S (\vec{F} \cdot \vec{n})\,dS = \iint_S (P\cos\alpha + Q\cos\beta + R\cos\gamma)\,dS`,
          note: tex`Trong đó $\vec{n} = (\cos\alpha, \cos\beta, \cos\gamma)$ là vector pháp tuyến đơn vị định hướng của mặt $S$. Lưu ý: trong tích phân mặt loại 2 KHÔNG CÓ căn $\sqrt{1 + (z'_x)^2 + (z'_y)^2}$ vì căn của $dS$ đã tự triệt tiêu với mẫu số của $\vec{n}$!`
        },
        {
          title: 'Tính chất đổi dấu khi đổi phía của mặt định hướng',
          latex: tex`\iint_{S^-} P\,dy\,dz + Q\,dz\,dx + R\,dx\,dy = -\iint_{S^+} P\,dy\,dz + Q\,dz\,dx + R\,dx\,dy`,
          note: tex`Với mặt kín (như mặt cầu, mặt hộp), quy ước chuẩn: "phía ngoài" là hướng dương $S^+$, "phía trong" là hướng âm $S^-$.`
        }
      ],
      patternRecognition: [
        tex`Dưới dấu tích phân mặt $\iint_S$ là các cặp vi phân diện tích định hướng $dy\,dz$, $dz\,dx$, $dx\,dy$ hoặc dạng vector $\iint_S (\vec{F} \cdot \vec{n})\,dS$.`,
        tex`Đề bài luôn chỉ rõ phía của mặt $S$: "phía trên", "phía dưới", "phía ngoài", "phía trong", hoặc "pháp tuyến tạo với trục $Oz$ góc nhọn / góc tù".`,
        tex`Bài toán yêu cầu tính "thông lượng của trường vector $\vec{F}$ qua mặt định hướng $S$".`
      ],
      patternKeywords: ['tich phan mat loai 2', 'thong luong', 'mat dinh huong', 'phap tuyen huong len', '-P zx - Q zy + R', 'dy dz + dz dx + dx dy'],
      examTips: [
        tex`Đừng bao giờ tách làm 3 bài chiếu lên 3 mặt $Oyz, Oxz, Oxy$ nếu mặt $S$ rút được $z = z(x,y)$! Hãy dùng ngay công thức gộp $\pm \iint_{D_{xy}} [-P z'_x - Q z'_y + R]\,dx\,dy$ — vừa nhanh gấp 3 lần vừa chỉ phải tìm 1 hình chiếu $D_{xy}$ duy nhất!`,
        tex`Cách giải thích bản chất dấu trừ trong $[-P z'_x - Q z'_y + R]$ để không bao giờ quên: Viết mặt $z = z(x,y)$ thành $G(x,y,z) = z - z(x,y) = 0 \implies \nabla G = (-z'_x,\; -z'_y,\; +1)$ có thành phần thứ ba là $+1 > 0$ (hướng lên trên!). Nhân vô hướng $(P, Q, R) \cdot (-z'_x, -z'_y, 1)$ ra ngay $-P z'_x - Q z'_y + R$!`,
        tex`Nếu mặt $S$ là mặt trụ đứng song song trục $Oz$ (ví dụ $x^2 + y^2 = R^2$, không chứa chữ $z$ nên không rút được $z(x,y)$!), khi đó thành phần $\iint_S R\,dx\,dy = 0$ ngay lập tức vì hình chiếu mặt trụ đứng xuống $Oxy$ chỉ là đường cong có diện tích bằng $0$!`
      ],
      classicMistakes: [
        tex`Nhân thừa thêm căn $\sqrt{1 + (z'_x)^2 + (z'_y)^2}$ vào công thức tích phân mặt loại 2 (nhầm sang loại 1)! Nhớ kỹ: Loại 2 chuyển về $dx\,dy$ KHÔNG CÓ CĂN!`,
        tex`Viết sai dấu thành $+P z'_x + Q z'_y + R$ thay vì công thức đúng $-P z'_x - Q z'_y + R$.`,
        tex`Đọc sót chữ "phía dưới" hoặc "phía trong" của đề bài: với mặt paraboloid úp mở xuống dưới $z = 4 - x^2 - y^2$, "phía ngoài" là hướng LÊN TRÊN ($+$), nhưng với paraboloid ngửa $z = x^2 + y^2$ (như cái bát đặt trên bàn), "phía ngoài" của đáy bát lại hướng XUỐNG DƯỚI ($-$)! Hãy vẽ phác mũi tên pháp tuyến để nhìn xem mũi tên chĩa lên trời ($+Oz$) hay chúc xuống đất ($-Oz$)!`
      ],
      prerequisiteIds: ['pre-deriv-power-rad', 'pre-arith-sign-mul', 'pre-id-square-diff', 'pre-int-basic-table'],
      relatedFormulaIds: ['tcc2-ch5-surface-integral-type1', 'tcc2-ch5-div-rot-stokes-gauss'],
      workedExamples: [
        {
          id: 'tcc2-ch5-ex-surf2-flux-plane',
          difficulty: 'trung-binh',
          title: 'Tính thông lượng qua mặt phẳng định hướng bằng công thức chiếu gộp lên Oxy',
          problemStatement: tex`Tính tích phân mặt loại 2 (thông lượng), với $S$ là mặt phía trên của phần mặt phẳng $x + y + z = 1$ nằm trong góc phần tám thứ nhất ($x \ge 0, y \ge 0, z \ge 0$):`,
          problemLatex: tex`I = \iint_S x\,dy\,dz + 2y\,dz\,dx + 3z\,dx\,dy`,
          goalSummary: tex`Xác định hướng pháp tuyến lên trên (dấu $+$), rút $z = 1 - x - y$ và dùng công thức chiếu gộp $\iint_{D_{xy}} [-P z'_x - Q z'_y + R]\,dx\,dy$ trên miền tam giác $D_{xy}$.`,
          finalAnswerLatex: tex`I = 1`,
          steps: [
            {
              stepIndex: 1,
              title: 'Xác định P, Q, R và dấu định hướng của mặt S',
              actionTag: 'Nhận diện P, Q, R & Hướng mặt',
              latex: tex`P = \hlA{x}, \quad Q = \hlA{2y}, \quad R = \hlA{3z}; \quad S \text{ lấy phía trên } (\cos\gamma > 0) \implies \text{mang dấu } \hlR{(+)}`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Đối chiếu với dạng chuẩn $P\,dy\,dz + Q\,dz\,dx + R\,dx\,dy$, ta có $P = x, Q = 2y, R = 3z$. Đề chỉ định "mặt phía trên", nghĩa là pháp tuyến $\vec{n}$ hướng lên chiều dương trục $Oz$ ($\cos\gamma > 0$), nên công thức chiếu lên $Oxy$ mang dấu cộng $(+)$.`,
              narrationText: 'Bước 1. Xác định ba thành phần của trường vector: P bằng x, Q bằng 2 y và R bằng 3 z. Vì đề bài lấy mặt phía trên của mặt phẳng nên pháp tuyến tạo góc nhọn với trục O z, công thức chiếu lên mặt phẳng O x y mang dấu cộng.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch5-surface-integral-type2',
                  role: 'primary',
                  whyUsed: 'Xác định các thành phần P, Q, R và quy tắc dấu theo hướng pháp tuyến.',
                  mappings: [
                    { symbolLatex: tex`(P, Q, R)`, expressionLatex: tex`(x, 2y, 3z)`, note: 'Ba thành phần đi với dy dz, dz dx, dx dy' },
                    { symbolLatex: tex`\pm`, expressionLatex: tex`+`, note: 'Mặt phía trên ứng với dấu cộng' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Thứ tự vi phân vòng quanh chuẩn: $dy\,dz$ (thiếu $x \to P$), $dz\,dx$ (thiếu $y \to Q$), $dx\,dy$ (thiếu $z \to R$).`,
                whyThisStep: tex`Kiểm tra đúng thứ tự $P, Q, R$ và chốt dấu $(+)$ trước khi thay vào công thức gộp.`,
                pitfallToAvoid: tex`Chú ý $Q$ đi với $dz\,dx$; nếu đề viết $dx\,dz$ hay đảo vị trí các số hạng, hãy nhìn xem cặp vi phân thiếu chữ nào để gán đúng $P, Q, R$!`
              }
            },
            {
              stepIndex: 2,
              title: 'Rút z = z(x,y), tính đạo hàm riêng và xác định hình chiếu tam giác D_xy',
              actionTag: 'Rút z & Tìm hình chiếu',
              latex: tex`z = \hlA{1 - x - y} \implies z'_x = \hlR{-1}, \quad z'_y = \hlR{-1}; \quad D_{xy}: \begin{cases} 0 \le x \le 1 \\ 0 \le y \le 1 - x \end{cases}`,
              transitionLabel: 'Biểu diễn mặt S theo x, y trên góc phần tám thứ nhất',
              explanation: tex`Từ $x + y + z = 1$ rút ra $z = 1 - x - y$, suy ra $z'_x = -1$ và $z'_y = -1$. Với $x \ge 0, y \ge 0, z = 1 - x - y \ge 0$, hình chiếu xuống mặt phẳng $Oxy$ là tam giác $D_{xy}: 0 \le x \le 1,\; 0 \le y \le 1 - x$.`,
              narrationText: 'Bước 2. Rút z bằng 1 trừ x trừ y, tính được hai đạo hàm riêng z phẩy theo x bằng âm 1 và z phẩy theo y bằng âm 1. Hình chiếu trên mặt phẳng O x y là miền tam giác với x từ 0 đến 1 và y từ 0 đến 1 trừ x.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch5-surface-integral-type2',
                  role: 'primary',
                  whyUsed: 'Chuẩn bị hàm z(x,y), các đạo hàm riêng z\'_x, z\'_y và miền chiếu D_xy.',
                  mappings: [
                    { symbolLatex: tex`z(x,y),\; z'_x,\; z'_y`, expressionLatex: tex`1 - x - y,\; -1,\; -1`, note: 'Thông số mặt phẳng S' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Vector pháp tuyến hướng lên chưa chuẩn hóa chính là $(-z'_x, -z'_y, 1) = (1, 1, 1)$.`,
                whyThisStep: tex`Chuẩn bị đủ mọi mảnh ghép để chỉ cần 1 phép chiếu gộp duy nhất xuống $D_{xy}$.`,
                pitfallToAvoid: tex`Nhắc lại quy tắc vàng: Tích phân mặt loại 2 KHÔNG cần tính căn $\sqrt{1 + (z'_x)^2 + (z'_y)^2}$!`
              }
            },
            {
              stepIndex: 3,
              title: 'Lắp P, Q, R và z\'_x, z\'_y vào biểu thức gộp [-P z\'_x - Q z\'_y + R]',
              actionTag: 'Thế vào công thức gộp',
              latex: tex`-P\,z'_x - Q\,z'_y + R = -x(\hlM{-1}) - 2y(\hlM{-1}) + 3(\hlA{1 - x - y})`,
              transitionLabel: 'Thay P = x, Q = 2y, R = 3(1 - x - y) và z\'_x = z\'_y = -1',
              explanation: tex`Thay từng thành phần vào biểu thức dưới dấu tích phân kép, đồng thời thế luôn $z = 1 - x - y$ vào $R = 3z$ được $3(1 - x - y)$.`,
              narrationText: 'Bước 3. Lắp vào biểu thức gộp trừ P nhân z phẩy x trừ Q nhân z phẩy y cộng R: ta được âm x nhân âm 1, trừ 2 y nhân âm 1, cộng với 3 nhân mở ngoặc 1 trừ x trừ y đóng ngoặc.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch5-surface-integral-type2',
                  role: 'primary',
                  whyUsed: 'Áp dụng công thức gộp 3 thành phần thông lượng về 1 tích phân kép trên D_xy.',
                  mappings: [
                    { symbolLatex: tex`-P z'_x - Q z'_y + R`, expressionLatex: tex`-x(-1) - 2y(-1) + 3(1-x-y)`, note: 'Biểu thức dưới dấu tích phân kép' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hai phép nhân dấu âm $-x(-1)$ và $-2y(-1)$ cùng phép nhân phân phối $3(1 - x - y)$.`,
                whyThisStep: tex`Không nhảy bước: viết tường minh các dấu ngoặc âm trước khi nhân phá ngoặc để đạt độ chính xác 100%.`,
                pitfallToAvoid: tex`Đừng quên thay $z = 1 - x - y$ vào $3z$!`
              }
            },
            {
              stepIndex: 4,
              title: 'Nhân phá ngoặc và thu gọn các hạng tử đồng dạng',
              actionTag: 'Rút gọn biểu thức',
              latex: tex`-x(-1) - 2y(-1) + 3(1 - x - y) = \hlT{x + 2y + 3 - 3x - 3y} = \hlR{3 - 2x - y}`,
              transitionLabel: 'Phá ngoặc đổi dấu và gom theo x, y',
              explanation: tex`Theo quy tắc nhân dấu $(-)(-) = (+)$, ta có $-x(-1) = +x$ và $-2y(-1) = +2y$. Nhân phân phối $3(1 - x - y) = 3 - 3x - 3y$. Thu gọn đồng dạng: $3 + (x - 3x) + (2y - 3y) = 3 - 2x - y$.`,
              narrationText: 'Bước 4. Nhân phá ngoặc: âm nhân âm thành dương nên ta được x cộng 2 y cộng 3 trừ 3 x trừ 3 y. Thu gọn các hạng tử đồng dạng còn lại 3 trừ 2 x trừ y.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-mul',
                  role: 'prerequisite',
                  whyUsed: 'Quy tắc nhân hai dấu âm cho kết quả dương: (-1)*(-1) = +1.',
                  mappings: [
                    { symbolLatex: tex`(-a)(-b) = +ab`, expressionLatex: tex`-x(-1) = x,\; -2y(-1) = 2y`, note: 'Âm nhân âm ra dương' }
                  ]
                },
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Nhân phân phối 3(1 - x - y) = 3 - 3x - 3y.',
                  mappings: [
                    { symbolLatex: tex`a(b - c - d)`, expressionLatex: tex`3 - 3x - 3y`, note: 'Nhân 3 vào từng hạng tử trong ngoặc' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Biểu thức dài 3 thành phần không gian nay rút gọn chỉ còn hàm bậc nhất $3 - 2x - y$.`,
                whyThisStep: tex`Rút gọn tối đa trước khi đưa vào tích phân lặp giúp việc tính nguyên hàm cực kỳ nhẹ nhàng.`,
                pitfallToAvoid: tex`Kiểm tra kỹ dấu của từng biến: $x - 3x = -2x$ và $2y - 3y = -y$.`
              }
            },
            {
              stepIndex: 5,
              title: 'Lập tích phân lặp trên miền tam giác D_xy và tính lớp trong theo y',
              actionTag: 'Tích phân lớp trong',
              latex: tex`I = +\int_0^1 dx \int_0^{1-x} \big(\hlT{(3 - 2x)} - \hlT{y}\big)\,dy = \int_0^1 \left[(3 - 2x)y - \frac{y^2}{2}\right]_0^{1-x} dx`,
              transitionLabel: 'Lấy nguyên hàm theo biến y trên đoạn [0, 1 - x]',
              explanation: tex`Đặt cận $x \in [0, 1]$ ở ngoài và $y \in [0, 1 - x]$ ở trong. Khi tích phân theo $y$, cụm $(3 - 2x)$ là hằng số nên nguyên hàm là $(3 - 2x)y$, còn nguyên hàm của $-y$ là $-\frac{y^2}{2}$.`,
              narrationText: 'Bước 5. Lập tích phân lặp với x từ 0 đến 1 và y từ 0 đến 1 trừ x. Lấy nguyên hàm lớp trong theo biến y: cụm 3 trừ 2 x là hằng số nên nguyên hàm là 3 trừ 2 x nhân y, trừ đi y bình chia 2.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch5-surface-integral-type2',
                  role: 'primary',
                  whyUsed: 'Thiết lập tích phân lặp mang dấu (+) trên miền chiếu D_xy.',
                  mappings: [
                    { symbolLatex: tex`+\iint_{D_{xy}}`, expressionLatex: tex`\int_0^1 dx \int_0^{1-x} dy`, note: 'Tích phân kép trên tam giác D_xy' }
                  ]
                },
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Tính nguyên hàm đa thức bậc nhất theo biến y.',
                  mappings: [
                    { symbolLatex: tex`\int (c - y)\,dy`, expressionLatex: tex`cy - \frac{y^2}{2}`, note: 'c = 3 - 2x là hằng số theo y' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cận dưới $y = 0$ sẽ làm cả hai hạng tử chứa $y$ bằng $0$.`,
                whyThisStep: tex`Chuẩn bị thay cận trên $y = 1 - x$ để thu về tích phân một biến $x$.`,
                pitfallToAvoid: tex`Luôn bọc ngoặc $(3 - 2x)$ khi nhân với $y$; nếu không bọc ngoặc thành $3 - 2xy$ là sai nặng!`
              }
            },
            {
              stepIndex: 6,
              title: 'Thay cận y = 1 - x, khai triển đa thức và quy đồng mẫu số 2',
              actionTag: 'Thay cận y & Rút gọn',
              latex: tex`(3 - 2x)(1 - x) - \frac{(1 - x)^2}{2} = \hlT{(3 - 5x + 2x^2)} - \frac{\hlT{1 - 2x + x^2}}{2} = \frac{6 - 10x + 4x^2 - 1 + 2x - x^2}{2} = \hlR{\frac{5 - 8x + 3x^2}{2}}`,
              transitionLabel: 'Nhân hai nhị thức, quy đồng mẫu 2 và đổi dấu khi phá phân thức sau dấu trừ',
              explanation: tex`Nhân phân phối $(3 - 2x)(1 - x) = 3 - 3x - 2x + 2x^2 = 3 - 5x + 2x^2$, và khai triển $(1 - x)^2 = 1 - 2x + x^2$. Quy đồng mẫu số $2$, chú ý dấu trừ trước phân thức thứ hai làm đổi dấu toàn bộ tử số thành $-1 + 2x - x^2$. Thu gọn được $\frac{5 - 8x + 3x^2}{2}$.`,
              narrationText: 'Bước 6. Thay cận y bằng 1 trừ x. Nhân phá ngoặc cụm thứ nhất được 3 trừ 5 x cộng 2 x bình, khai triển cụm thứ hai được 1 trừ 2 x cộng x bình tất cả chia 2. Quy đồng mẫu số 2 và chú ý đổi dấu tử số sau dấu trừ, thu gọn ta được 5 trừ 8 x cộng 3 x bình tất cả chia 2.',
              durationMs: 5200,
              formulaRefs: [
                {
                  formulaId: 'pre-id-square-diff',
                  role: 'prerequisite',
                  whyUsed: 'Khai triển hằng đẳng thức (1 - x)^2 = 1 - 2x + x^2.',
                  mappings: [
                    { symbolLatex: tex`(1 - x)^2`, expressionLatex: tex`1 - 2x + x^2`, note: 'Bình phương một hiệu' }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Đổi dấu toàn bộ tử số khi có dấu trừ trước phân thức: -(1 - 2x + x^2) = -1 + 2x - x^2.',
                  mappings: [
                    { symbolLatex: tex`-(a - b + c)`, expressionLatex: tex`-1 + 2x - x^2`, note: 'Phá dấu trừ đứng trước vạch phân số' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dấu trừ đứng ngay trước vạch ngang phân số $-\frac{1 - 2x + x^2}{2}$ đóng vai trò như một dấu ngoặc ẩn!`,
                whyThisStep: tex`Gom trọn kết quả lớp trong về một tam thức bậc hai cực đẹp.`,
                pitfallToAvoid: tex`90% lỗi sai tính toán nằm ở việc chỉ viết $-1 - 2x + x^2$ (quên đổi dấu $-2x$ thành $+2x$ và $+x^2$ thành $-x^2$)!`
              }
            },
            {
              stepIndex: 7,
              title: 'Tính tích phân lớp ngoài theo biến x và thay cận [0, 1]',
              actionTag: 'Tích phân lớp ngoài & Kết luận',
              latex: tex`I = \frac{1}{2}\int_0^1 (5 - 8x + 3x^2)\,dx = \frac{1}{2}\Big[\hlA{5x - 4x^2 + x^3}\Big]_0^1 = \frac{1}{2}(5 - 4 + 1 - \hlC{0}) = \frac{2}{2} = \hlR{1}`,
              transitionLabel: 'Lấy nguyên hàm theo x và thay cận x = 1',
              explanation: tex`Đưa $\frac{1}{2}$ ra ngoài. Nguyên hàm của $5 - 8x + 3x^2$ là $5x - 8\cdot\frac{x^2}{2} + 3\cdot\frac{x^3}{3} = 5x - 4x^2 + x^3$. Thay cận $x = 1$ được $\frac{1}{2}(5 - 4 + 1) = \frac{2}{2} = 1$!`,
              narrationText: 'Bước 7. Đưa 1 phần 2 ra trước tích phân lớp ngoài từ 0 đến 1. Lấy nguyên hàm được 5 x trừ 4 x bình cộng x mũ 3. Thay cận x bằng 1 ta được 1 phần 2 nhân với mở ngoặc 5 trừ 4 cộng 1 đóng ngoặc, bằng 2 chia 2, cho đáp số đẹp tròn bằng 1.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Tính nguyên hàm từng số hạng đa thức bậc hai theo x.',
                  mappings: [
                    { symbolLatex: tex`\int (5 - 8x + 3x^2)\,dx`, expressionLatex: tex`5x - 4x^2 + x^3`, note: 'Các hệ số 8/2 = 4 và 3/3 = 1 rút gọn tròn' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Các hệ số $-8x$ và $+3x^2$ chia hết vừa khít cho $2$ và $3$!`,
                whyThisStep: tex`Trong đề thi đại học, khi các hệ số rút gọn tròn trĩnh như vậy, bạn có thể tự tin 99% mình đã biến đổi đúng từ đầu tới cuối!`,
                pitfallToAvoid: tex`Nhớ nhân hệ số $\frac{1}{2}$ bên ngoài: $(5 - 4 + 1) = 2$, chia $2$ còn $1$.`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc2-ch5-q-surf2-1',
          question: tex`Cho mặt cong $S: z = x^2 + y^2$ ($x^2 + y^2 \le 4$) được định hướng lấy phía DƯỚI (vector pháp tuyến tạo với trục $Oz$ một góc tù, $\cos\gamma < 0$). Khi chuyển tích phân mặt loại 2 $\iint_S P\,dy\,dz + Q\,dz\,dx + R\,dx\,dy$ về tích phân kép trên hình tròn $D_{xy}: x^2 + y^2 \le 4$, công thức nào dưới đây là ĐÚNG?`,
          options: [
            tex`-\iint_{D_{xy}} \big[-2xP - 2yQ + R\big]_{z = x^2+y^2}\,dx\,dy`,
            tex`+\iint_{D_{xy}} \big[-2xP - 2yQ + R\big]_{z = x^2+y^2}\,dx\,dy`,
            tex`-\iint_{D_{xy}} \big[-2xP - 2yQ + R\big]\sqrt{1 + 4x^2 + 4y^2}\,dx\,dy`,
            tex`-\iint_{D_{xy}} \big[2xP + 2yQ + R\big]_{z = x^2+y^2}\,dx\,dy`
          ],
          correctIndex: 0,
          explanation: tex`Ta có $z'_x = 2x, z'_y = 2y$ nên biểu thức trong ngoặc vuông luôn là $[-P z'_x - Q z'_y + R] = [-2xP - 2yQ + R]$ (KHÔNG có căn thức!). Vì mặt $S$ lấy phía DƯỚI ($\cos\gamma < 0$) nên đằng trước dấu tích phân kép phải đặt dấu TRỪ $(-)$.`
        },
        {
          id: 'tcc2-ch5-q-surf2-2',
          question: tex`Cho $S$ là mặt xung quanh của hình trụ đứng $x^2 + y^2 = 9$ giới hạn giữa $z = 0$ và $z = 5$, hướng ra ngoài. Giá trị của tích phân $\iint_S (x^2 + y^2 + z^3)\,dx\,dy$ bằng bao nhiêu?`,
          options: [
            tex`0`,
            tex`45\pi`,
            tex`9\pi`,
            tex`225\pi`
          ],
          correctIndex: 0,
          explanation: tex`Trên mặt xung quanh hình trụ đứng song song với trục $Oz$, pháp tuyến $\vec{n}$ luôn vuông góc với trục $Oz$ ($\cos\gamma = 0$), hay nói cách khác hình chiếu của mặt trụ đứng lên mặt phẳng $Oxy$ chỉ là đường tròn mảnh có diện tích bằng $0$. Do đó mọi tích phân dạng $\iint_S R(x,y,z)\,dx\,dy$ trên mặt trụ đứng đều bằng $0$ ngay lập tức!`
        }
      ]
    },

    // ==================== 6. DIV, ROT, STOKES & GAUSS-OSTROGRADSKY ====================
    {
      id: 'tcc2-ch5-div-rot-stokes-gauss',
      kind: 'main',
      courseId: 'tcc2',
      chapterId: 'tcc2-ch5-line-surface-integrals',
      order: 6,
      title: 'Toán tử Trường (div, rot), Công thức Stokes & Công thức Gauss-Ostrogradsky',
      shortTitle: 'Stokes, Gauss, div & rot',
      universityTopic: 'Toán cao cấp 2 — Tích phân đường, mặt & Lý thuyết trường',
      level: 'nang-cao',
      formulaLatex: tex`\begin{aligned} &\text{Gauss-Ostrogradsky: } \oiint_{S^+} P\,dy\,dz + Q\,dz\,dx + R\,dx\,dy = \iiint_V \operatorname{div}\vec{F}\,dx\,dy\,dz, \quad \operatorname{div}\vec{F} = \frac{\partial P}{\partial x} + \frac{\partial Q}{\partial y} + \frac{\partial R}{\partial z} \\ &\text{Stokes: } \oint_{C^+} P\,dx + Q\,dy + R\,dz = \iint_S (\operatorname{rot}\vec{F} \cdot \vec{n})\,dS, \quad \operatorname{rot}\vec{F} = \begin{vmatrix} \vec{i} & \vec{j} & \vec{k} \\ \frac{\partial}{\partial x} & \frac{\partial}{\partial y} & \frac{\partial}{\partial z} \\ P & Q & R \end{vmatrix} \end{aligned}`,
      conditionsLatex: tex`\text{Gauss: } S^+ \text{ là mặt kín định hướng RA NGOÀI bao vật thể } V.\quad \text{Stokes: } C^+ \text{ là biên của mặt mở } S \text{ tuân theo quy tắc bàn tay phải với pháp tuyến } \vec{n}`,
      plainLanguage: tex`Hai toán tử $\operatorname{div}$ và $\operatorname{rot}$ đo hai đặc tính vật lý sống động nhất của dòng chảy $\vec{F} = (P, Q, R)$:
1) **Divergen ($\operatorname{div}\vec{F}$ — Độ phát tán, là một SỐ VÔ HƯỚNG):** Đo xem tại một điểm có "vòi bơm nước ra" ($\operatorname{div} > 0$) hay "lỗ cống hút nước vào" ($\operatorname{div} < 0$). **Định lý Gauss-Ostrogradsky** nói rằng: Tổng lượng nước chảy thoát ra khỏi mặt kín $S^+$ đúng bằng tổng công suất các vòi bơm bên trong thể tích $V$!
2) **Rotor ($\operatorname{rot}\vec{F}$ — Độ xoáy, là một VECTOR):** Đo tốc độ và trục quay của xoáy nước tại mỗi điểm. **Định lý Stokes** (chính là công thức Green đặt nghiêng trong không gian 3D!) nói rằng: Lưu số đi vòng quanh vành biên $C^+$ đúng bằng tổng độ xoáy xuyên qua mặt màng xà phòng $S$ căng trên vành đó!`,
      miniExampleLatex: tex`\vec{F} = (x, y, z) \implies \operatorname{div}\vec{F} = 1 + 1 + 1 = 3 \implies \oiint_{S^+} x\,dy\,dz + y\,dz\,dx + z\,dx\,dy = 3 \cdot \operatorname{Vol}(V)`,
      miniExampleNote: tex`Với mặt cầu bán kính $R$ có thể tích $\frac{4}{3}\pi R^3$, dùng Gauss ra ngay thông lượng $= 3 \cdot \frac{4}{3}\pi R^3 = 4\pi R^3$ chỉ trong 3 giây!`,
      variants: [
        {
          title: 'Biểu thức tọa độ tường minh của Vector Xoáy rot F (curl F)',
          latex: tex`\operatorname{rot}\vec{F} = \nabla \times \vec{F} = \left(\frac{\partial R}{\partial y} - \frac{\partial Q}{\partial z}\right)\vec{i} + \left(\frac{\partial P}{\partial z} - \frac{\partial R}{\partial x}\right)\vec{j} + \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right)\vec{k}`,
          note: tex`Trường $\vec{F}$ là **trường thế** trong miền đơn liên 3D $\iff \operatorname{rot}\vec{F} = \vec{0}$ (không xoáy). Còn nếu $\operatorname{div}\vec{F} = 0$ thì gọi là **trường ống** (không nguồn), luôn có $\operatorname{div}(\operatorname{rot}\vec{F}) \equiv 0$!`
        },
        {
          title: 'Công thức Stokes viết dưới dạng Tích phân mặt loại 2',
          latex: tex`\oint_{C^+} P\,dx + Q\,dy + R\,dz = \iint_S \left(\frac{\partial R}{\partial y} - \frac{\partial Q}{\partial z}\right)dy\,dz + \left(\frac{\partial P}{\partial z} - \frac{\partial R}{\partial x}\right)dz\,dx + \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right)dx\,dy`,
          note: tex`Mẹo siêu tốc khi $C^+$ nằm trên một mặt phẳng $Ax + By + Cz = D$: hãy chọn mặt $S$ chính là phần mặt phẳng đó! Khi đó vector pháp tuyến đơn vị $\vec{n}$ là hằng số nên $(\operatorname{rot}\vec{F} \cdot \vec{n})$ tính siêu gọn!`
        },
        {
          title: 'Mặt kín hướng vào trong (S⁻) và Mặt mở khép kín bằng nắp phụ trong Gauss',
          latex: tex`\oiint_{S^-} \vec{F}\cdot d\vec{S} = -\iiint_V \operatorname{div}\vec{F}\,dV; \qquad \iint_{S_{\text{mở}}} = \oiint_{S_{\text{mở}} \cup S_{\text{nắp}}} - \iint_{S_{\text{nắp}}}`,
          note: tex`Nếu đề cho thông lượng qua mặt cầu bị cắt mất đáy hoặc hình nón không có nắp: hãy TỰ ĐẬY THÊM NẮP PHẲNG $S_{\text{nắp}}$ để dùng Gauss, rồi trừ đi thông lượng qua nắp phẳng cực dễ tính!`
        }
      ],
      patternRecognition: [
        tex`**Dùng Gauss-Ostrogradsky khi:** Đề yêu cầu tính thông lượng (tích phân mặt loại 2) qua một **MẶT KÍN** gồm nhiều mảnh ghép lại (mặt hộp chữ nhật 6 mặt, hình trụ có 2 đáy, hình nón có nắp, mặt cầu, paraboloid đậy nắp phẳng).`,
        tex`**Dùng Stokes khi:** Đề yêu cầu tính tích phân đường loại 2 $\oint_C P\,dx + Q\,dy + R\,dz$ trên một **ĐƯỜNG CONG KÍN TRONG KHÔNG GIAN 3D** (ví dụ giao tuyến của mặt trụ/mặt cầu với một mặt phẳng nghiêng, hoặc chu tuyến tam giác nối 3 đỉnh trên 3 trục tọa độ).`,
        tex`Đề hỏi trực tiếp tính $\operatorname{div}\vec{F}$, $\operatorname{rot}\vec{F}$ hoặc kiểm tra trường thế ($\operatorname{rot}\vec{F} = \vec{0}$), trường ống ($\operatorname{div}\vec{F} = 0$).`
      ],
      patternKeywords: ['Gauss-Ostrogradsky', 'cong thuc Stokes', 'divergen div F', 'rotor rot F curl', 'thong luong qua mat kin', 'luu so khong gian 3D'],
      examTips: [
        tex`**Phân biệt 1 giây không nhầm:** $\operatorname{div}\vec{F}$ là một **CON SỐ / HÀM VÔ HƯỚNG** (cộng 3 đạo hàm cùng tên $P'_x + Q'_y + R'_z$), còn $\operatorname{rot}\vec{F}$ là một **VECTOR 3 TỌA ĐỘ** (tính bằng định thức cấp 3)!`,
        tex`**Quy tắc bàn tay phải cho Stokes:** Khum 4 ngón tay phải theo chiều mũi tên chạy trên đường biên $C^+$, ngón cái choãi ra chỉ hướng nào thì phải chọn pháp tuyến $\vec{n}$ của mặt $S$ theo đúng hướng đó! (Hoặc nhìn từ trên cao trục $Oz$ xuống: nếu hình chiếu của $C^+$ lên $Oxy$ quay ngược chiều kim đồng hồ thì pháp tuyến $\vec{n}$ của mặt phẳng nghiêng phải hướng LÊN TRÊN, tức thành phần thứ ba $n_z > 0$!).`,
        tex`Khi tính định thức cấp 3 của $\operatorname{rot}\vec{F}$, hãy CỰC KỲ CHÚ Ý dấu trừ của thành phần giữa $\vec{j}$: luôn đảo lại thành $+\left(\frac{\partial P}{\partial z} - \frac{\partial R}{\partial x}\right)\vec{j}$ theo vòng hoán vị tròn $x \to y \to z \to x$ để không bị sai dấu!`
      ],
      classicMistakes: [
        tex`Áp dụng thẳng Gauss-Ostrogradsky cho một mặt CHƯA KÍN (ví dụ đề chỉ cho mặt xung quanh hình trụ hoặc chỏm paraboloid mà KHÔNG có mặt đáy $z = 0$)! Phải cộng – trừ thêm mặt nắp mới được dùng Gauss!`,
        tex`Viết $\operatorname{div}\vec{F} = (P'_x, Q'_y, R'_z)$ dưới dạng vector thay vì cộng lại $P'_x + Q'_y + R'_z$!`,
        tex`Quên đổi dấu thành phần thứ hai (đi với $\vec{j}$) khi khai triển định thức $\operatorname{rot}\vec{F}$ theo hàng 1, viết nhầm thành $(R'_x - P'_z)\vec{j}$ thay vì $(P'_z - R'_x)\vec{j}$.`
      ],
      prerequisiteIds: ['pre-deriv-power-rad', 'pre-arith-sign-add', 'pre-int-basic-table', 'pre-trig-fundamental'],
      relatedFormulaIds: ['tcc2-ch5-green-potential', 'tcc2-ch5-surface-integral-type2', 'tcc2-ch5-surface-integral-type1'],
      workedExamples: [
        {
          id: 'tcc2-ch5-ex-gauss-cylinder',
          difficulty: 'trung-binh',
          title: 'Dùng Gauss-Ostrogradsky tính thông lượng qua mặt trụ kín (tránh tính 3 mặt rời)',
          problemStatement: tex`Tính thông lượng của trường vector qua toàn bộ mặt biên kín $S^+$ hướng ra ngoài của khối trụ đặc $V: x^2 + y^2 \le 4,\; 0 \le z \le 3$:`,
          problemLatex: tex`I = \oiint_{S^+} x^3\,dy\,dz + y^3\,dz\,dx + z^2\,dx\,dy, \quad V: \begin{cases} x^2 + y^2 \le 4 \\ 0 \le z \le 3 \end{cases}`,
          goalSummary: tex`Tính $\operatorname{div}\vec{F} = 3x^2 + 3y^2 + 2z$, áp dụng định lý Gauss-Ostrogradsky đưa về tích phân bội ba trên khối trụ $V$ và giải nhanh bằng tọa độ trụ ($x = r\cos\varphi, y = r\sin\varphi, z = z$, Jacobi $= r$).`,
          finalAnswerLatex: tex`I = 108\pi`,
          steps: [
            {
              stepIndex: 1,
              title: 'Nhận diện mặt kín hướng ra ngoài và xác định trường vector F',
              actionTag: 'Nhận diện Gauss',
              latex: tex`\vec{F} = (\hlA{P}, \hlA{Q}, \hlA{R}) = (\hlA{x^3},\; \hlA{y^3},\; \hlA{z^2}), \quad S^+ \text{ là biên kín hướng ra ngoài của khối trụ } V`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Mặt biên của khối trụ đặc gồm tới 3 mảnh (mặt xung quanh + đáy dưới $z=0$ + nắp trên $z=3$). Vì $S^+$ là mặt kín hoàn chỉnh hướng ra ngoài và $P, Q, R$ là các đa thức trơn trên toàn $\mathbb{R}^3$, dùng định lý Gauss-Ostrogradsky sẽ gộp cả 3 mặt thành 1 tích phân bội ba duy nhất!`,
              narrationText: 'Bước 1. Xác định trường vector F gồm ba thành phần P bằng x mũ 3, Q bằng y mũ 3 và R bằng z bình phương. Vì S cộng là toàn bộ mặt biên kín hướng ra ngoài của khối trụ V nên ta áp dụng định lý Gauss Ostrogradsky.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch5-div-rot-stokes-gauss',
                  role: 'primary',
                  whyUsed: 'Kiểm tra điều kiện mặt kín hướng ra ngoài để áp dụng công thức Gauss-Ostrogradsky.',
                  mappings: [
                    { symbolLatex: tex`P,\; Q,\; R`, expressionLatex: tex`x^3,\; y^3,\; z^2`, note: 'Ba thành phần của trường vector F' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Ký hiệu $\oiint_{S^+}$ hoặc chữ "toàn bộ mặt biên của vật thể $V$ hướng ra ngoài".`,
                whyThisStep: tex`Nếu tính trực tiếp tích phân mặt loại 2, bạn phải tách 3 mặt rất dễ sai dấu pháp tuyến ở đáy dưới ($\vec{n} = -\vec{k}$). Gauss giải quyết gọn trong 1 lượt!`,
                pitfallToAvoid: tex`Luôn đọc kỹ xem đề cho "toàn bộ biên của hình trụ" (kín $\to$ dùng Gauss ngay) hay "chỉ mặt xung quanh hình trụ" (chưa kín!).`
              }
            },
            {
              stepIndex: 2,
              title: 'Tính độ phát tán div F = P\'_x + Q\'_y + R\'_z',
              actionTag: 'Tính div F',
              latex: tex`\operatorname{div}\vec{F} = \frac{\partial}{\partial x}(\hlT{x^3}) + \frac{\partial}{\partial y}(\hlT{y^3}) + \frac{\partial}{\partial z}(\hlT{z^2}) = \hlR{3x^2 + 3y^2 + 2z} = \hlR{3(x^2 + y^2) + 2z}`,
              transitionLabel: 'Đạo hàm P theo x, Q theo y, R theo z rồi cộng lại',
              explanation: tex`Ta có $P'_x = 3x^2$, $Q'_y = 3y^2$, $R'_z = 2z$. Cộng ba đạo hàm riêng lại và nhóm nhân tử chung $3(x^2 + y^2) + 2z$ để chuẩn bị đổi sang tọa độ trụ cực đẹp!`,
              narrationText: 'Bước 2. Tính divergen của trường F bằng tổng ba đạo hàm riêng: đạo hàm x mũ 3 theo x là 3 x bình, đạo hàm y mũ 3 theo y là 3 y bình, đạo hàm z bình theo z là 2 z. Nhóm 3 ra ngoài hai số hạng đầu được 3 nhân mở ngoặc x bình cộng y bình đóng ngoặc cộng 2 z.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch5-div-rot-stokes-gauss',
                  role: 'primary',
                  whyUsed: 'Công thức tính toán tử divergen của trường vector 3 chiều.',
                  mappings: [
                    { symbolLatex: tex`\frac{\partial P}{\partial x} + \frac{\partial Q}{\partial y} + \frac{\partial R}{\partial z}`, expressionLatex: tex`3x^2 + 3y^2 + 2z`, note: 'Tổng vô hướng của 3 đạo hàm riêng' }
                  ]
                },
                {
                  formulaId: 'pre-deriv-power-rad',
                  role: 'prerequisite',
                  whyUsed: 'Đạo hàm hàm lũy thừa (x^3)\' = 3x^2 và (z^2)\' = 2z.',
                  mappings: [
                    { symbolLatex: tex`(x^3)',\; (z^2)'`, expressionLatex: tex`3x^2,\; 2z`, note: 'Hạ bậc lũy thừa' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cụm $x^2 + y^2$ tự động xuất hiện khớp hoàn hảo với mặt trụ $x^2 + y^2 \le 4$!`,
                whyThisStep: tex`Chuyển biểu thức vi phân mặt sang hàm mật độ nguồn vô hướng bên trong thể tích $V$.`,
                pitfallToAvoid: tex`Nhớ $\operatorname{div}\vec{F}$ là PHÉP CỘNG ba số hạng ra một biểu thức vô hướng, không phải viết dấu phẩy thành vector!`
              }
            },
            {
              stepIndex: 3,
              title: 'Áp dụng công thức Gauss-Ostrogradsky đưa về tích phân bội ba',
              actionTag: 'Áp dụng Gauss',
              latex: tex`I = \iiint_V \Big[\hlA{3(x^2 + y^2) + 2z}\Big]\,dx\,dy\,dz`,
              transitionLabel: 'Chuyển thông lượng mặt kín sang tích phân thể tích trên V',
              explanation: tex`Vì mặt $S^+$ định hướng ra ngoài (chiều dương), thông lượng đúng bằng tích phân bội ba của $\operatorname{div}\vec{F}$ trên khối trụ $V$ (mang dấu $+$).`,
              narrationText: 'Bước 3. Theo định lý Gauss Ostrogradsky với mặt kín hướng ra ngoài, thông lượng I bằng tích phân bội ba trên khối trụ V của 3 nhân mở ngoặc x bình cộng y bình đóng ngoặc cộng 2 z theo d x d y d z.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch5-div-rot-stokes-gauss',
                  role: 'primary',
                  whyUsed: 'Đẳng thức Gauss-Ostrogradsky nối tích phân mặt kín và tích phân bội ba.',
                  mappings: [
                    { symbolLatex: tex`\oiint_{S^+} \vec{F}\cdot d\vec{S}`, expressionLatex: tex`\iiint_V [3(x^2+y^2) + 2z]\,dx\,dy\,dz`, note: 'Chuyển biên 2D sang miền thể tích 3D' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Miền lấy tích phân $V$ là hình trụ tròn xoay quanh trục $Oz$.`,
                whyThisStep: tex`Từ đây bài toán trở thành một bài tích phân bội ba trong tọa độ trụ quen thuộc.`,
                pitfallToAvoid: tex`Nếu đề cho mặt kín hướng VÀO TRONG ($S^-$), bước này phải đặt dấu trừ $(-)$ đằng trước tích phân bội ba.`
              }
            },
            {
              stepIndex: 4,
              title: 'Đổi sang hệ tọa độ trụ (nhớ nhân định thức Jacobi bằng r!)',
              actionTag: 'Đổi biến tọa độ trụ',
              latex: tex`\begin{cases} x = r\cos\varphi,\; y = r\sin\varphi,\; z = z \\ x^2 + y^2 = \hlA{r^2},\quad dx\,dy\,dz = \hlM{r}\,dr\,d\varphi\,dz \end{cases} \text{ với } V': \begin{cases} 0 \le \varphi \le 2\pi \\ 0 \le r \le \hlR{2} \\ 0 \le z \le 3 \end{cases}`,
              transitionLabel: 'Thiết lập cận tọa độ trụ cho hình trụ bán kính R = √4 = 2',
              explanation: tex`Đặt tọa độ trụ $x = r\cos\varphi, y = r\sin\varphi, z = z$. Khi đó $x^2 + y^2 = r^2$, yếu tố thể tích $dx\,dy\,dz = r\,dr\,d\varphi\,dz$ (định thức Jacobi là $r$!). Từ $x^2 + y^2 \le 4 \implies r^2 \le 4 \implies 0 \le r \le 2$; trọn vòng tròn nên $0 \le \varphi \le 2\pi$; chiều cao $0 \le z \le 3$.`,
              narrationText: 'Bước 4. Chuyển sang hệ tọa độ trụ: đặt x bằng r cos phi, y bằng r sin phi, giữ nguyên z, khi đó x bình cộng y bình bằng r bình và vi phân thể tích bằng r nhân d r d phi d z. Các cận biến thiên độc lập gồm góc phi từ 0 đến 2 pi, bán kính r từ 0 đến 2, và độ cao z từ 0 đến 3.',
              durationMs: 5000,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-fundamental',
                  role: 'prerequisite',
                  whyUsed: 'Rút gọn x^2 + y^2 = r^2(cos^2 phi + sin^2 phi) = r^2.',
                  mappings: [
                    { symbolLatex: tex`\cos^2\varphi + \sin^2\varphi = 1`, expressionLatex: tex`x^2 + y^2 = r^2`, note: 'Công thức bán kính cực' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Bất đẳng thức $x^2 + y^2 \le 4 = 2^2$.`,
                whyThisStep: tex`Biến miền đáy hình tròn có cận chứa căn $\pm\sqrt{4 - x^2}$ thành hộp chữ nhật cận hằng số cực đẹp cho $(r, \varphi, z)$!`,
                pitfallToAvoid: tex`Hai lỗi kinh điển nhất: (1) Quên nhân Jacobi $r$; (2) Viết cận của $r$ từ $0$ đến $4$ thay vì $\sqrt{4} = 2$!`
              }
            },
            {
              stepIndex: 5,
              title: 'Lắp tích phân lặp tọa độ trụ, nhân phân phối Jacobi r và tính lớp góc φ',
              actionTag: 'Tích phân theo φ',
              latex: tex`I = \int_0^{2\pi} \hlT{d\varphi} \int_0^2 dr \int_0^3 (3r^2 + 2z)\cdot \hlM{r}\,dz = \hlR{2\pi}\int_0^2 dr \int_0^3 (\hlR{3r^3 + 2rz})\,dz`,
              transitionLabel: 'Tính ∫₀²π dφ = 2π và nhân phân phối r vào (3r² + 2z)',
              explanation: tex`Vì hàm dưới dấu tích phân hoàn toàn không chứa góc $\varphi$ và cận hằng số, ta tách tính riêng $\int_0^{2\pi} d\varphi = 2\pi$ ngay lập tức! Đồng thời nhân phân phối nhân tử Jacobi $r$ vào trong ngoặc: $(3r^2 + 2z)r = 3r^3 + 2rz$.`,
              narrationText: 'Bước 5. Vì biểu thức không phụ thuộc góc phi nên tích phân theo d phi từ 0 đến 2 pi bằng ngay 2 pi. Bên trong, ta nhân phân phối thừa số Jacobi r vào ngoặc được 3 r mũ 3 cộng 2 r z.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Nhân phân phối r vào tổng (3r^2 + 2z).',
                  mappings: [
                    { symbolLatex: tex`(a + b)r`, expressionLatex: tex`(3r^2 + 2z)r = 3r^3 + 2rz`, note: 'Nhân r cho CẢ HAI hạng tử' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Nhân tử Jacobi $r$ nằm ngoài ngoặc $(3r^2 + 2z)$.`,
                whyThisStep: tex`Nhân $r$ vào trước giúp nhìn rõ bậc lũy thừa của từng biến khi lấy nguyên hàm.`,
                pitfallToAvoid: tex`Đừng chỉ nhân $r$ vào $3r^2$ thành $3r^3$ mà quên nhân $r$ vào $2z$ (phải là $2rz$)!`
              }
            },
            {
              stepIndex: 6,
              title: 'Tính tích phân lớp trong theo biến z từ 0 đến 3',
              actionTag: 'Tích phân theo z',
              latex: tex`\int_0^3 (\hlT{3r^3} + \hlT{2rz})\,dz = \Big[3r^3 z + r z^2\Big]_0^3 = 3r^3(\hlA{3}) + r(\hlA{3^2}) = \hlR{9r^3 + 9r}`,
              transitionLabel: 'Lấy nguyên hàm theo z (coi r là hằng số) và thay z = 3',
              explanation: tex`Khi tích phân theo $dz$, biến $r$ là hằng số: nguyên hàm của $3r^3$ là $3r^3 z$, nguyên hàm của $2rz$ là $2r \cdot \frac{z^2}{2} = rz^2$. Thay cận trên $z = 3$ (cận dưới $z = 0$ cho $0$) ta được $9r^3 + 9r$.`,
              narrationText: 'Bước 6. Tính tích phân lớp trong theo biến z khi coi r là hằng số: nguyên hàm là 3 r mũ 3 nhân z cộng r nhân z bình phương. Thay cận z bằng 3 vào ta thu được 9 r mũ 3 cộng 9 r.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Tính nguyên hàm của hằng số 3r^3 và bậc nhất 2r*z theo biến z.',
                  mappings: [
                    { symbolLatex: tex`\int (c_1 + 2c_2 z)\,dz`, expressionLatex: tex`3r^3 z + r z^2`, note: '2 chia 2 rút gọn hết ở hạng tử thứ hai' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cả hai hạng tử $9r^3 + 9r$ đều có chung hệ số $9$.`,
                whyThisStep: tex`Giải quyết xong biến $z$, đưa bài toán về tích phân một biến duy nhất theo $r$ trên $[0, 2]$.`,
                pitfallToAvoid: tex`Thay $z = 3$ vào đúng vị trí chữ $z$, giữ nguyên lũy thừa của $r$! `
              }
            },
            {
              stepIndex: 7,
              title: 'Tính tích phân cuối cùng theo bán kính r từ 0 đến 2 và kết luận',
              actionTag: 'Tích phân theo r & Kết luận',
              latex: tex`I = 2\pi \int_0^2 \hlT{9}(r^3 + r)\,dr = 18\pi\left[\hlA{\frac{r^4}{4} + \frac{r^2}{2}}\right]_0^2 = 18\pi\left(\frac{16}{4} + \frac{4}{2}\right) = 18\pi(4 + 2) = \hlR{108\pi}`,
              transitionLabel: 'Đưa hệ số 9 ra ngoài (2π · 9 = 18π), lấy nguyên hàm và thay r = 2',
              explanation: tex`Đặt nhân tử chung $9$ đưa ra ngoài nhân với $2\pi$ thành $18\pi$. Nguyên hàm của $r^3 + r$ là $\frac{r^4}{4} + \frac{r^2}{2}$. Thay $r = 2$: $\frac{2^4}{4} + \frac{2^2}{2} = \frac{16}{4} + \frac{4}{2} = 4 + 2 = 6$. Cuối cùng $18\pi \cdot 6 = 108\pi$.`,
              narrationText: 'Bước 7. Đặt thừa số 9 ra ngoài nhân với 2 pi được 18 pi. Lấy nguyên hàm của r mũ 3 cộng r được r mũ 4 chia 4 cộng r bình chia 2. Thay cận r bằng 2 vào được 16 chia 4 cộng 4 chia 2 bằng 6. Nhân 18 pi với 6 ta thu được đáp số cuối cùng I bằng 108 pi.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Nguyên hàm của r^3 + r theo dr.',
                  mappings: [
                    { symbolLatex: tex`\int (r^3 + r)\,dr`, expressionLatex: tex`\frac{r^4}{4} + \frac{r^2}{2}`, note: 'Nguyên hàm lũy thừa' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đặt hệ số $9$ ra ngoài giúp bên trong chỉ còn $r^3 + r$ cực gọn.`,
                whyThisStep: tex`Hoàn thành toàn bộ thông lượng qua 3 mảnh mặt trụ kín chỉ bằng những phép tính nhẩm số nguyên!`,
                pitfallToAvoid: tex`Đừng bỏ quên chữ $\pi$ trong kết quả cuối cùng $108\pi$!`
              }
            }
          ]
        },
        {
          id: 'tcc2-ch5-ex-stokes-space-curve',
          difficulty: 'kho',
          title: 'Dùng công thức Stokes tính lưu số trên đường giao tuyến 3D trong không gian',
          problemStatement: tex`Dùng công thức Stokes tính tích phân đường dọc theo giao tuyến $C^+$ của mặt trụ $x^2 + y^2 = 1$ và mặt phẳng $x + y + z = 2$, định hướng sao cho nhìn từ chiều dương trục $Oz$ xuống thấy $C^+$ ngược chiều kim đồng hồ:`,
          problemLatex: tex`I = \oint_{C^+} y\,dx + z\,dy + x\,dz, \quad C^+ = \big\{(x,y,z): x^2 + y^2 = 1,\; x + y + z = 2\big\}`,
          goalSummary: tex`Tính vector xoáy $\operatorname{rot}\vec{F} = (-1, -1, -1)$, chọn mặt $S$ là phần đĩa elip phẳng nằm trên mặt phẳng $x + y + z = 2$ định hướng pháp tuyến lên trên theo quy tắc bàn tay phải, rồi tính thông lượng qua hình chiếu tròn đơn vị $x^2 + y^2 \le 1$.`,
          finalAnswerLatex: tex`I = -3\pi`,
          steps: [
            {
              stepIndex: 1,
              title: 'Xác định trường vector F(P, Q, R) và chọn mặt mở S căng trên chu tuyến C⁺',
              actionTag: 'Chọn mặt S & Hướng pháp tuyến',
              latex: tex`\vec{F} = (\hlA{y},\; \hlA{z},\; \hlA{x}); \quad \text{Chọn mặt phẳng } S: \hlR{z = 2 - x - y} \text{ với hình chiếu } D_{xy}: \hlR{x^2 + y^2 \le 1}`,
              transitionLabel: 'Đề bài xuất phát & chọn mặt phẳng làm mặt căng Stokes',
              explanation: tex`Đường cong kín $C^+$ là đường elip nghiêng trong không gian 3D. Theo định lý Stokes, ta được tự do chọn mặt mở $S$ bất kỳ có biên là $C^+$: thông minh nhất là chọn $S$ chính là phần mặt phẳng $x + y + z = 2$ (hay $z = 2 - x - y$) bị cắt bởi hình trụ $x^2 + y^2 \le 1$! Vì nhìn từ $+Oz$ xuống thấy $C^+$ quay ngược chiều kim đồng hồ, theo quy tắc bàn tay phải, pháp tuyến $\vec{n}$ của $S$ phải hướng LÊN TRÊN ($\cos\gamma > 0$, mang dấu $+$).`,
              narrationText: 'Bước 1. Xác định trường vector F có P bằng y, Q bằng z và R bằng x. Ta chọn mặt mở S căng trên đường cong C cộng chính là phần mặt phẳng z bằng 2 trừ x trừ y có hình chiếu xuống mặt phẳng O x y là hình tròn đơn vị x bình cộng y bình nhỏ hơn hoặc bằng 1. Theo quy tắc bàn tay phải, pháp tuyến của S hướng lên phía trên.',
              durationMs: 5200,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch5-div-rot-stokes-gauss',
                  role: 'primary',
                  whyUsed: 'Thiết lập mặt mở S và hướng pháp tuyến tương thích với chiều đi trên biên C^+ trong định lý Stokes.',
                  mappings: [
                    { symbolLatex: tex`P,\; Q,\; R`, expressionLatex: tex`y,\; z,\; x`, note: 'Ba thành phần hoán vị vòng quanh' },
                    { symbolLatex: tex`S`, expressionLatex: tex`z = 2 - x - y \;(x^2 + y^2 \le 1)`, note: 'Mặt phẳng căng trên biên C^+' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đường cong $C^+$ cho bởi hệ giao của 1 mặt cong và 1 MẶT PHẲNG.`,
                whyThisStep: tex`Luôn chọn mặt phẳng làm mặt $S$ trong Stokes vì đạo hàm riêng của mặt phẳng là hằng số!`,
                pitfallToAvoid: tex`Đừng dại chọn mặt trụ làm mặt $S$ vì mặt trụ không bịt kín được đường cong mà phải là phần đĩa phẳng bên trong mặt trụ!`
              }
            },
            {
              stepIndex: 2,
              title: 'Thiết lập định thức cấp 3 của vector xoáy rot F',
              actionTag: 'Lập định thức rot F',
              latex: tex`\operatorname{rot}\vec{F} = \begin{vmatrix} \vec{i} & \vec{j} & \vec{k} \\ \dfrac{\partial}{\partial x} & \dfrac{\partial}{\partial y} & \dfrac{\partial}{\partial z} \\ \hlA{y} & \hlA{z} & \hlA{x} \end{vmatrix}`,
              transitionLabel: 'Đặt P = y, Q = z, R = x vào hàng 3 của định thức rotor',
              explanation: tex`Hàng 1 là ba vector cơ sở $\vec{i}, \vec{j}, \vec{k}$; hàng 2 là ba toán tử đạo hàm riêng $\frac{\partial}{\partial x}, \frac{\partial}{\partial y}, \frac{\partial}{\partial z}$; hàng 3 là $P = y, Q = z, R = x$.`,
              narrationText: 'Bước 2. Lập định thức cấp 3 để tính vector xoáy rot F: hàng một là các vector đơn vị i, j, k; hàng hai là các đạo hàm riêng theo x, y, z; hàng ba là y, z, x.',
              durationMs: 4100,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch5-div-rot-stokes-gauss',
                  role: 'primary',
                  whyUsed: 'Công thức định thức hình thức biểu diễn vector rot F.',
                  mappings: [
                    { symbolLatex: tex`(P, Q, R)`, expressionLatex: tex`(y, z, x)`, note: 'Hàng thứ ba của định thức' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Viết định thức thẳng hàng 3 cột giúp mắt nhìn chéo 2x2 cực chuẩn không bao giờ lộn biến.`,
                whyThisStep: tex`Chuẩn bị khai triển từng tọa độ của $\operatorname{rot}\vec{F}$.`,
                pitfallToAvoid: tex`Xếp đúng thứ tự cột $(x, y, z)$ tương ứng với $(P, Q, R)$, không được tráo cột!`
              }
            },
            {
              stepIndex: 3,
              title: 'Khai triển định thức tìm tọa độ cụ thể của vector rot F',
              actionTag: 'Tính từng thành phần rot F',
              latex: tex`\begin{aligned} \operatorname{rot}\vec{F} &= \left(\frac{\partial x}{\partial y} - \frac{\partial z}{\partial z}\right)\vec{i} + \left(\frac{\partial y}{\partial z} - \frac{\partial x}{\partial x}\right)\vec{j} + \left(\frac{\partial z}{\partial x} - \frac{\partial y}{\partial y}\right)\vec{k} \\ &= (\hlT{0 - 1})\vec{i} + (\hlT{0 - 1})\vec{j} + (\hlT{0 - 1})\vec{k} = \hlR{(-1,\; -1,\; -1)} \end{aligned}`,
              transitionLabel: 'Tính 6 đạo hàm riêng sơ cấp để ra tọa độ rot F',
              explanation: tex`Tính từng ngoặc:
- Thành phần $\vec{i}$: $R'_y - Q'_z = (x)'_y - (z)'_z = 0 - 1 = -1$.
- Thành phần $\vec{j}$ (đã đảo thứ tự để mang dấu $+$): $P'_z - R'_x = (y)'_z - (x)'_x = 0 - 1 = -1$.
- Thành phần $\vec{k}$: $Q'_x - P'_y = (z)'_x - (y)'_y = 0 - 1 = -1$.
Vậy $\operatorname{rot}\vec{F} = (-1, -1, -1)$ là một vector hằng!`,
              narrationText: 'Bước 3. Khai triển định thức cấp 3: thành phần thứ nhất là đạo hàm của x theo y trừ đạo hàm của z theo z, bằng 0 trừ 1 bằng âm 1. Thành phần thứ hai là đạo hàm của y theo z trừ đạo hàm của x theo x, bằng 0 trừ 1 bằng âm 1. Thành phần thứ ba là đạo hàm của z theo x trừ đạo hàm của y theo y, cũng bằng âm 1. Vậy vector rot F có tọa độ là âm 1, âm 1, âm 1.',
              durationMs: 5200,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch5-div-rot-stokes-gauss',
                  role: 'primary',
                  whyUsed: 'Công thức tọa độ chi tiết của rot F.',
                  mappings: [
                    { symbolLatex: tex`\big(R'_y - Q'_z,\; P'_z - R'_x,\; Q'_x - P'_y\big)`, expressionLatex: tex`(-1,\; -1,\; -1)`, note: 'Tọa độ vector xoáy' }
                  ]
                },
                {
                  formulaId: 'pre-deriv-power-rad',
                  role: 'prerequisite',
                  whyUsed: 'Đạo hàm của biến theo chính nó bằng 1, theo biến độc lập khác bằng 0.',
                  mappings: [
                    { symbolLatex: tex`(z)'_z = 1,\; (x)'_y = 0`, expressionLatex: tex`0 - 1 = -1`, note: 'Đạo hàm riêng bậc nhất' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tính đối xứng vòng quanh $(y, z, x)$ tạo ra kết quả đối xứng tuyệt đối $(-1, -1, -1)$.`,
                whyThisStep: tex`Nếu 3 thành phần ra $(-1, +1, -1)$ không đối xứng đối với một đề bài đối xứng vòng quanh như $(y, z, x)$, bạn sẽ phát hiện ngay mình vừa quên đổi dấu ở cột $\vec{j}$!`,
                pitfallToAvoid: tex`Luôn dùng tính đối xứng của đề để tự bắt lỗi dấu cột giữa $\vec{j}$!`
              }
            },
            {
              stepIndex: 4,
              title: 'Áp dụng công thức Stokes chuyển về Tích phân mặt loại 2 của rot F qua mặt S',
              actionTag: 'Áp dụng Stokes',
              latex: tex`I = \iint_S (\hlA{-1})\,dy\,dz + (\hlA{-1})\,dz\,dx + (\hlA{-1})\,dx\,dy`,
              transitionLabel: 'Đặt 3 thành phần của rot F làm hệ số của dy dz, dz dx, dx dy',
              explanation: tex`Theo định lý Stokes, lưu số dọc theo $C^+$ bằng thông lượng của trường vector mới $\vec{G} = \operatorname{rot}\vec{F} = (P_1, Q_1, R_1) = (-1, -1, -1)$ qua mặt phía trên của mặt phẳng $S$.`,
              narrationText: 'Bước 4. Theo công thức Stokes, tích phân đường I bằng tích phân mặt loại 2 của vector rot F qua mặt phía trên S, tức là tích phân trên mặt S của âm 1 d y d z cộng âm 1 d z d x cộng âm 1 d x d y.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch5-div-rot-stokes-gauss',
                  role: 'primary',
                  whyUsed: 'Chuyển tích phân đường kín không gian về tích phân mặt loại 2 của rot F.',
                  mappings: [
                    { symbolLatex: tex`\iint_S (\operatorname{rot}\vec{F} \cdot \vec{n})\,dS`, expressionLatex: tex`\iint_S (-1)\,dy\,dz + (-1)\,dz\,dx + (-1)\,dx\,dy`, note: 'Thông lượng của rot F qua S' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Ba thành phần mới $(P_1, Q_1, R_1) = (-1, -1, -1)$ đều là hằng số!`,
                whyThisStep: tex`Chuyển hoàn toàn bài toán Stokes sang bài toán Tích phân mặt loại 2 chuẩn mực đã học ở mục 5.`,
                pitfallToAvoid: tex`Đừng nhầm lấy $(P, Q, R) = (y, z, x)$ ban đầu lắp vào tích phân mặt — phải lắp $\operatorname{rot}\vec{F}$!`
              }
            },
            {
              stepIndex: 5,
              title: 'Chiếu tích phân mặt loại 2 xuống hình tròn đơn vị D_xy trên mặt phẳng Oxy',
              actionTag: 'Chiếu mặt loại 2 xuống D_xy',
              latex: tex`S: z = 2 - x - y \implies z'_x = \hlT{-1},\; z'_y = \hlT{-1} \implies I = +\iint_{D_{xy}} \Big[-(\hlA{-1})(\hlT{-1}) - (\hlA{-1})(\hlT{-1}) + (\hlA{-1})\Big]\,dx\,dy`,
              transitionLabel: 'Dùng công thức gộp +∬[-P₁ z\'_x - Q₁ z\'_y + R₁] dx dy',
              explanation: tex`Trên mặt phẳng $z = 2 - x - y$ lấy phía trên (dấu $+$), ta có $z'_x = -1$ và $z'_y = -1$. Áp dụng công thức chiếu gộp tích phân mặt loại 2 với $P_1 = -1, Q_1 = -1, R_1 = -1$.`,
              narrationText: 'Bước 5. Với mặt phẳng z bằng 2 trừ x trừ y lấy phía trên, ta có z phẩy theo x bằng âm 1 và z phẩy theo y bằng âm 1. Áp dụng công thức chiếu gộp tích phân mặt loại 2 xuống miền hình tròn D x y với dấu cộng phía trước.',
              durationMs: 4700,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch5-surface-integral-type2',
                  role: 'related',
                  whyUsed: 'Công thức chiếu gộp tích phân mặt loại 2 xuống mặt phẳng Oxy.',
                  mappings: [
                    { symbolLatex: tex`-P_1 z'_x - Q_1 z'_y + R_1`, expressionLatex: tex`-(-1)(-1) - (-1)(-1) + (-1)`, note: 'Thế P1 = Q1 = R1 = -1 và z\'_x = z\'_y = -1' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Ba dấu âm nhân nhau liên tiếp $-(-1)(-1)$!`,
                whyThisStep: tex`Viết rõ từng dấu ngoặc của ba dấu âm để không bị nhẩm sai dấu trong phòng thi.`,
                pitfallToAvoid: tex`Đếm dấu âm thật chậm: hai dấu âm nhân nhau ra dương, ba dấu âm nhân nhau ra ÂM! $-(-1)(-1) = -1$ chứ không phải $+1$!`
              }
            },
            {
              stepIndex: 6,
              title: 'Rút gọn biểu thức hằng số dưới dấu tích phân kép',
              actionTag: 'Rút gọn dấu âm',
              latex: tex`-(-1)(-1) - (-1)(-1) + (-1) = \hlT{(-1) + (-1) + (-1)} = \hlR{-3} \implies I = \iint_{D_{xy}} (\hlR{-3})\,dx\,dy = -3\iint_{D_{xy}} dx\,dy`,
              transitionLabel: 'Tính ba dấu âm nhân nhau (-)(-)(-) = (-) và đưa -3 ra ngoài',
              explanation: tex`Ta có $(-1)(-1) = +1$, thêm dấu trừ đằng trước thành $-1$. Cả ba số hạng đều bằng $-1$, cộng lại bằng $-3$. Đưa hằng số $-3$ ra ngoài dấu tích phân kép.`,
              narrationText: 'Bước 6. Rút gọn dấu âm: ba dấu âm nhân nhau cho kết quả âm 1, cộng ba số âm 1 lại ta được hằng số âm 3. Đưa âm 3 ra trước dấu tích phân kép trên miền D x y.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-mul',
                  role: 'prerequisite',
                  whyUsed: 'Quy tắc nhân dấu của số lẻ dấu âm cho kết quả âm.',
                  mappings: [
                    { symbolLatex: tex`-(-1)(-1)`, expressionLatex: tex`-(+1) = -1`, note: 'Ba dấu trừ nhân nhau ra dấu trừ' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tích phân $\iint_{D_{xy}} dx\,dy$ còn lại chính là DIỆN TÍCH của miền phẳng $D_{xy}$!`,
                whyThisStep: tex`Khi dưới dấu tích phân kép chỉ còn số $1$, ta không cần đổi tọa độ cực tính tích phân nữa mà dùng thẳng công thức diện tích hình học!`,
                pitfallToAvoid: tex`Kiểm tra lại bằng cách nhân vô hướng trực tiếp: vector pháp tuyến hướng lên $\vec{N} = (-z'_x, -z'_y, 1) = (1, 1, 1)$, nhân với $\operatorname{rot}\vec{F} = (-1, -1, -1)$ ra $-1 - 1 - 1 = -3$ (khớp 100%!).`
              }
            },
            {
              stepIndex: 7,
              title: 'Nhân với diện tích hình tròn đơn vị D_xy để kết luận đáp số',
              actionTag: 'Dùng diện tích hình tròn',
              latex: tex`D_{xy}: x^2 + y^2 \le \hlT{1^2} \implies \iint_{D_{xy}} dx\,dy = S_{\text{tròn}} = \pi \cdot 1^2 = \hlA{\pi} \implies I = -3 \cdot \hlA{\pi} = \hlR{-3\pi}`,
              transitionLabel: 'Thay diện tích hình tròn bán kính R = 1 bằng π',
              explanation: tex`Miền hình chiếu $D_{xy}: x^2 + y^2 \le 1$ là hình tròn bán kính $R = 1$, có diện tích $\pi R^2 = \pi \cdot 1^2 = \pi$. Vậy giá trị tích phân cần tìm là $I = -3\pi$.`,
              narrationText: 'Bước 7. Miền hình chiếu D x y là hình tròn bán kính bằng 1 nên tích phân kép d x d y chính là diện tích hình tròn bằng pi nhân 1 bình phương bằng pi. Nhân với âm 3 ta thu được đáp số cuối cùng I bằng âm 3 pi.',
              durationMs: 4100,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch5-div-rot-stokes-gauss',
                  role: 'primary',
                  whyUsed: 'Hoàn tất giá trị lưu số Stokes qua diện tích hình chiếu.',
                  mappings: [
                    { symbolLatex: tex`\iint_{D_{xy}} dx\,dy`, expressionLatex: tex`\pi \cdot 1^2 = \pi`, note: 'Diện tích hình tròn đơn vị' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mọi tích phân kép $\iint_D c\,dx\,dy$ của hằng số $c$ trên hình tròn bán kính $R$ đều bằng $c \cdot \pi R^2$ ngay lập tức.`,
                whyThisStep: tex`Tiết kiệm trọn 3 phút đổi biến cực so với việc ngồi tính $\int_0^{2\pi} d\varphi \int_0^1 r\,dr$!`,
                pitfallToAvoid: tex`Đừng nhầm diện tích hình tròn $\pi R^2$ với chu vi đường tròn $2\pi R$!`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc2-ch5-q-stokes-gauss-1',
          question: tex`Cho trường vector $\vec{F}(x,y,z) = (2xy)\vec{i} + (z^3 - y^2)\vec{j} + (5xz)\vec{k}$. Độ phát tán $\operatorname{div}\vec{F}$ tại điểm $M(1, 2, -1)$ có giá trị bằng bao nhiêu?`,
          options: [
            tex`5`,
            tex`9`,
            tex`0`,
            tex`(4, -4, 5)`
          ],
          correctIndex: 0,
          explanation: tex`Ta có $\operatorname{div}\vec{F} = \frac{\partial}{\partial x}(2xy) + \frac{\partial}{\partial y}(z^3 - y^2) + \frac{\partial}{\partial z}(5xz) = 2y - 2y + 5x = 5x$ (là một hàm vô hướng, không phải vector!). Thay tọa độ điểm $M(1, 2, -1)$ (tức $x = 1$) ta được $\operatorname{div}\vec{F}(M) = 5 \cdot 1 = 5$.`
        },
        {
          id: 'tcc2-ch5-q-stokes-gauss-2',
          question: tex`Cho $S^+$ là mặt cầu $x^2 + y^2 + z^2 = 9$ định hướng ra phía ngoài. Thông lượng $I = \oiint_{S^+} (2x + y^2)\,dy\,dz + (3y + z^2)\,dz\,dx + (z + x^2)\,dx\,dy$ bằng bao nhiêu? (Biết thể tích khối cầu bán kính $R$ là $\frac{4}{3}\pi R^3$).`,
          options: [
            tex`216\pi`,
            tex`36\pi`,
            tex`54\pi`,
            tex`108\pi`
          ],
          correctIndex: 0,
          explanation: tex`Áp dụng định lý Gauss-Ostrogradsky: $\operatorname{div}\vec{F} = (2x + y^2)'_x + (3y + z^2)'_y + (z + x^2)'_z = 2 + 3 + 1 = 6$. Khối cầu $x^2 + y^2 + z^2 \le 9 = 3^2$ có bán kính $R = 3$, thể tích $\operatorname{Vol}(V) = \frac{4}{3}\pi \cdot 3^3 = 36\pi$. Vậy $I = 6 \cdot 36\pi = 216\pi$.`
        },
        {
          id: 'tcc2-ch5-q-stokes-gauss-3',
          question: tex`Khẳng định nào sau đây về các toán tử trường vector trơn cấp hai $\vec{F}$ trên miền đơn liên $\mathbb{R}^3$ là ĐÚNG?`,
          options: [
            tex`Nếu $\operatorname{rot}\vec{F} = \vec{0}$ thì $\vec{F}$ là trường thế và mọi tích phân đường $\oint_C \vec{F}\cdot d\vec{r}$ trên đường cong kín $C$ đều bằng $0$.`,
            tex`$\operatorname{div}\vec{F}$ luôn là một vector vuông góc với $\vec{F}$.`,
            tex`Nếu $\operatorname{div}\vec{F} = 0$ thì tích phân đường $\int_A^B \vec{F}\cdot d\vec{r}$ không phụ thuộc đường đi.`,
            tex`Công thức Gauss-Ostrogradsky áp dụng trực tiếp cho mọi mặt mở không khép kín.`
          ],
          correctIndex: 0,
          explanation: tex`Trên miền đơn liên $\mathbb{R}^3$, $\operatorname{rot}\vec{F} = \vec{0}$ là điều kiện cần và đủ để $\vec{F} = \nabla U$ là trường thế (không xoáy), và theo công thức Stokes $\oint_C \vec{F}\cdot d\vec{r} = \iint_S (\operatorname{rot}\vec{F}\cdot\vec{n})\,dS = 0$ trên mọi chu tuyến kín $C$.`
        }
      ]
    }
  ];

  if (typeof window !== 'undefined' && window.MathRegistry) {
    window.MathRegistry.registerFormulas(FORMULAS);
  }
})();
