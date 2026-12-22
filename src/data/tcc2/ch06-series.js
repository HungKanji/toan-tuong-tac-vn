(function () {
  'use strict';
  const tex = String.raw;

  const FORMULAS = [
    // ==================== 1. ĐIỀU KIỆN CẦN, CHUỖI RIEMANN & TIÊU CHUẨN SO SÁNH ====================
    {
      id: 'tcc2-ch6-positive-comparison-riemann',
      kind: 'main',
      courseId: 'tcc2',
      chapterId: 'tcc2-ch6-series',
      order: 1,
      title: 'Điều kiện cần hội tụ, Chuỗi Riemann & Tiêu chuẩn So sánh chuỗi số dương',
      shortTitle: 'Điều kiện cần, Riemann & So sánh',
      universityTopic: 'Toán cao cấp 2 — Chuỗi số, Chuỗi lũy thừa & Chuỗi Fourier',
      level: 'co-ban',
      formulaLatex: tex`\begin{aligned} &\text{ĐK cần: } \sum_{n=1}^{\infty} u_n \text{ hội tụ } \implies \lim_{n \to \infty} u_n = 0 \quad \Big(\lim_{n \to \infty} u_n \ne 0 \implies \text{PHÂN KỲ ngay!}\Big) \\ &\text{Chuỗi Riemann: } \sum_{n=1}^{\infty} \frac{1}{n^\alpha} \begin{cases} \text{Hội tụ} & \text{khi } \alpha > 1 \\ \text{Phân kỳ} & \text{khi } \alpha \le 1 \end{cases}; \qquad \text{So sánh tương đương } (u_n, v_n > 0): u_n \sim v_n \implies \sum u_n \text{ cùng tính chất } \sum v_n \end{aligned}`,
      conditionsLatex: tex`\text{Các tiêu chuẩn so sánh (bất đẳng thức \& tương đương) BẮT BUỘC chuỗi phải là CHUỖI SỐ DƯƠNG } (u_n > 0, v_n > 0 \text{ từ chỉ số } n_0 \text{ trở đi})`,
      plainLanguage: tex`Cộng vô hạn con số $u_1 + u_2 + u_3 + \dots$ mà muốn tổng không nổ tung ra vô cực thì trước hết các số cộng thêm về cuối phải nhỏ dần về $0$ (đó là **Điều kiện cần**; nếu số hạng cuối không về $0$ thì chốt luôn **Phân kỳ** trong 1 giây!). Nhưng về $0$ thôi chưa đủ — phải về $0$ ĐỦ NHANH! Thước đo tốc độ chuẩn chính là **Chuỗi Riemann** $\sum \frac{1}{n^\alpha}$: mũ $\alpha > 1$ (như $\frac{1}{n^2}$) là về $0$ đủ nhanh nên **Hội tụ**; còn mũ $\alpha \le 1$ (như chuỗi điều hòa $\sum \frac{1}{n}$) về $0$ quá chậm nên cộng mãi vẫn tràn lên $+\infty$ (**Phân kỳ**)! Khi gặp chuỗi dương phức tạp, bạn chỉ cần gọt bỏ các bậc nhỏ hoặc dùng Vô cùng bé tương đương để đưa về so sánh với cây thước Riemann này!`,
      miniExampleLatex: tex`u_n = \sin\frac{1}{n^2} > 0 \;(n \ge 1), \quad \frac{1}{n^2} \to 0 \implies u_n \sim \frac{1}{n^2} \text{ (Riemann } \alpha = 2 > 1\text{)} \implies \sum_{n=1}^\infty \sin\frac{1}{n^2} \text{ hội tụ}`,
      miniExampleNote: tex`Khi $n \to \infty$ thì $\frac{1}{n^2} \to 0$, áp dụng VCB tương đương $\sin u \sim u$ cho chuỗi dương giúp quy ngay về chuỗi Riemann $\alpha = 2 > 1$.`,
      variants: [
        {
          title: 'Tiêu chuẩn so sánh 1 (Dùng bất đẳng thức đánh giá kẹp)',
          latex: tex`0 \le u_n \le v_n \;(\forall n \ge n_0) \implies \begin{cases} \sum v_n \text{ hội tụ } \implies \sum u_n \text{ hội tụ (anh lớn hội tụ kéo em bé hội tụ)} \\ \sum u_n \text{ phân kỳ } \implies \sum v_n \text{ phân kỳ (em bé phân kỳ đẩy anh lớn phân kỳ)} \end{cases}`,
          note: tex`Rất hay dùng khi tử số có $|\sin n| \le 1$ hoặc $|\cos n| \le 1$ (không dùng tương đương được vì $\sin n$ không tiến về $0$).`
        },
        {
          title: 'Tiêu chuẩn so sánh 2 (Dạng giới hạn tỷ số tổng quát)',
          latex: tex`u_n, v_n > 0,\quad \lim_{n \to \infty} \frac{u_n}{v_n} = K \implies \begin{cases} 0 < K < +\infty: \sum u_n \text{ và } \sum v_n \text{ cùng hội tụ hoặc cùng phân kỳ} \\ K = 0 \text{ và } \sum v_n \text{ hội tụ } \implies \sum u_n \text{ hội tụ} \\ K = +\infty \text{ và } \sum v_n \text{ phân kỳ } \implies \sum u_n \text{ phân kỳ} \end{cases}`,
          note: tex`Trường hợp $K = 1$ chính là tương đương $u_n \sim v_n$ khi $n \to \infty$.`
        },
        {
          title: 'Chuỗi cấp số nhân (Chuỗi hình học)',
          latex: tex`\sum_{n=0}^{\infty} q^n = \begin{cases} \dfrac{1}{1 - q} \text{ (Hội tụ)} & \text{khi } |q| < 1 \\ \text{Phân kỳ} & \text{khi } |q| \ge 1 \end{cases}`,
          note: tex`Cây thước chuẩn thứ hai bên cạnh chuỗi Riemann: cứ thấy lũy thừa cơ số hằng $q^n$ với $|q| < 1$ (ví dụ $(1/2)^n$) là chuỗi cấp số nhân hội tụ!`
        }
      ],
      patternRecognition: [
        tex`Luôn nhẩm $\lim_{n\to\infty} u_n$ ĐẦU TIÊN cho mọi bài chuỗi số: nếu $\lim u_n \ne 0$ (ví dụ $\frac{2n+1}{3n+5} \to \frac{2}{3} \ne 0$), kết luận ngay PHÂN KỲ không cần làm gì thêm!`,
        tex`Số hạng tổng quát $u_n > 0$ là phân thức của các đa thức hoặc căn thức theo $n$ (ví dụ $\frac{n + 1}{\sqrt{n^5 + 2}}$): giữ lại bậc cao nhất ở tử và mẫu để tương đương với $\frac{1}{n^\alpha}$.`,
        tex`Số hạng $u_n > 0$ có dạng $\sin(\dots), \ln(1 + \dots), e^{(\dots)} - 1, 1 - \cos(\dots)$ với ruột tiến về $0$ khi $n \to \infty$: dùng bảng VCB tương đương đưa về chuỗi Riemann.`
      ],
      patternKeywords: ['dieu kien can hoi tu', 'chuoi Riemann 1/n^alpha', 'chuoi dieu hoa 1/n', 'tieu chuan so sanh', 'VCB tuong duong chuoi duong'],
      examTips: [
        tex`**Bẫy kinh điển số 1 đề thi:** $\lim_{n\to\infty} u_n = 0$ CHỈ LÀ ĐIỀU KIỆN CẦN, **TUYỆT ĐỐI KHÔNG ĐƯỢC** suy ra chuỗi hội tụ! Phản ví dụ nổi tiếng nhất là chuỗi điều hòa $\sum \frac{1}{n}$ có $\frac{1}{n} \to 0$ nhưng vẫn **PHÂN KỲ** (vì $\alpha = 1 \le 1$)!`,
        tex`Mẹo nhẩm bậc Riemann trong 2 giây cho phân thức đa thức/căn thức: Lấy **(Bậc cao nhất của mẫu) trừ (Bậc cao nhất của tử)** ra ngay $\alpha$! Nếu $\alpha > 1 \implies$ Hội tụ; $\alpha \le 1 \implies$ Phân kỳ!`,
        tex`Trước khi viết dấu tương đương $u_n \sim v_n$, trong bài thi tự luận BẮT BUỘC phải ghi câu thần chú: *"Vì $u_n > 0$ và $v_n > 0$ với mọi $n \ge \dots$"* (tiêu chuẩn tương đương chỉ hợp lệ trên chuỗi cùng dấu dương, dùng cho chuỗi đan dấu là sai bản chất!).`
      ],
      classicMistakes: [
        tex`Thấy $\lim_{n\to\infty} u_n = 0$ liền vội vàng kết luận "Vậy chuỗi hội tụ" — mất sạch 100% điểm câu đó!`,
        tex`Nhớ lộn dấu của chuỗi Riemann tại mốc $\alpha = 1$: tưởng $\alpha \ge 1$ hội tụ. Hãy ghim chặt vào não: **Chuỗi điều hòa $\sum \frac{1}{n}$ ($\alpha = 1$) là PHÂN KỲ**, phải $\alpha > 1$ nghiêm ngặt mới hội tụ!`,
        tex`Đánh giá ngược chiều bất đẳng thức so sánh: chứng minh $u_n \le \frac{1}{n}$ (nhỏ hơn một chuỗi phân kỳ) hoặc $u_n \ge \frac{1}{n^2}$ (lớn hơn một chuỗi hội tụ) đều KHÔNG kết luận được gì cả!`
      ],
      prerequisiteIds: ['pre-lim-infinity-rules', 'pre-lim-infinitesimals-basic', 'pre-pow-zero-neg-frac', 'pre-seq-arithmetic-geometric'],
      relatedFormulaIds: ['tcc2-ch6-dalembert-cauchy-integral', 'tcc2-ch6-leibniz-alternating-abs'],
      workedExamples: [
        {
          id: 'tcc2-ch6-ex-comparison-vcb-riemann',
          difficulty: 'trung-binh',
          title: 'Xét sự hội tụ của chuỗi số dương bằng VCB tương đương & Chuỗi Riemann',
          problemStatement: tex`Xét sự hội tụ của chuỗi số sau:`,
          problemLatex: tex`S = \sum_{n=1}^{\infty} \ln\left(1 + \frac{2}{\sqrt{n^3 + 1}}\right)`,
          goalSummary: tex`Kiểm tra tính dương $u_n > 0$, áp dụng VCB tương đương $\ln(1 + t_n) \sim t_n$ khi $t_n \to 0$, đánh giá bậc lũy thừa ở mẫu để quy về chuỗi Riemann $\sum \frac{1}{n^{3/2}}$ ($\alpha = \frac{3}{2} > 1$).`,
          finalAnswerLatex: tex`\text{Chuỗi hội tụ (so sánh tương đương với chuỗi Riemann có } \alpha = \frac{3}{2} > 1\text{)}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Xác định số hạng tổng quát u_n và kiểm tra điều kiện chuỗi số dương',
              actionTag: 'Kiểm tra u_n > 0',
              latex: tex`u_n = \ln\left(1 + \hlT{\frac{2}{\sqrt{n^3 + 1}}}\right); \quad \forall n \ge 1:\; \frac{2}{\sqrt{n^3 + 1}} > 0 \implies 1 + \frac{2}{\sqrt{n^3 + 1}} > 1 \implies \hlR{u_n > 0}`,
              transitionLabel: 'Đề bài xuất phát & khẳng định chuỗi số dương',
              explanation: tex`Với mọi $n \ge 1$, phân thức $\frac{2}{\sqrt{n^3 + 1}} > 0$, nên biểu thức bên trong logarit lớn hơn $1$. Vì $\ln x > 0$ khi $x > 1$, nên $u_n > 0\;\forall n \ge 1$. Đây là chuỗi số dương, hoàn toàn đủ điều kiện dùng tiêu chuẩn so sánh tương đương!`,
              narrationText: 'Bước 1. Xét số hạng tổng quát u n. Với mọi n lớn hơn hoặc bằng 1, phân thức 2 chia căn bậc hai của n mũ 3 cộng 1 luôn dương, nên biểu thức trong logarit lớn hơn 1, suy ra u n luôn dương. Đây là chuỗi số dương.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch6-positive-comparison-riemann',
                  role: 'primary',
                  whyUsed: 'Kiểm tra điều kiện tiên quyết u_n > 0 trước khi dùng tiêu chuẩn so sánh chuỗi dương.',
                  mappings: [
                    { symbolLatex: tex`u_n`, expressionLatex: tex`\ln\left(1 + \frac{2}{\sqrt{n^3 + 1}}\right)`, note: 'Số hạng tổng quát của chuỗi' }
                  ]
                },
                {
                  formulaId: 'pre-log-def-ln',
                  role: 'prerequisite',
                  whyUsed: 'Tính chất hàm logarit tự nhiên: ln(1 + t) > 0 khi t > 0.',
                  mappings: [
                    { symbolLatex: tex`\ln x > 0 \;(x > 1)`, expressionLatex: tex`u_n > 0`, note: 'Khẳng định dấu dương' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hàm $\ln(1 + \text{cụm dương})$ luôn nhận giá trị dương.`,
                whyThisStep: tex`Trong chấm thi tự luận đại học, thiếu dòng khẳng định "$u_n > 0$" trước khi dùng dấu tương đương $\sim$ thường bị trừ $0{,}25$ điểm điều kiện!`,
                pitfallToAvoid: tex`Đừng bỏ qua bước kiểm tra dấu, nhất là khi có hàm $\ln$ hoặc hàm lượng giác.`
              }
            },
            {
              stepIndex: 2,
              title: 'Kiểm tra giới hạn của ruột VCB khi n tiến ra vô cực',
              actionTag: 'Kiểm tra VCB → 0',
              latex: tex`\text{Đặt } t_n = \hlT{\frac{2}{\sqrt{n^3 + 1}}} \implies \lim_{n \to \infty} t_n = \lim_{n \to \infty} \frac{2}{\sqrt{n^3 + 1}} = \hlR{0}`,
              transitionLabel: 'Chứng minh biểu thức cộng thêm sau số 1 tiến về 0',
              explanation: tex`Khi $n \to \infty$ thì $n^3 + 1 \to +\infty \implies \sqrt{n^3 + 1} \to +\infty$, hằng số $2$ chia cho $+\infty$ tiến về $0$. Như vậy $t_n$ đúng là một vô cùng bé khi $n \to \infty$.`,
              narrationText: 'Bước 2. Đặt t n bằng 2 chia căn bậc hai của n mũ 3 cộng 1. Khi n tiến ra dương vô cực thì mẫu số tiến ra dương vô cực, do đó giới hạn của t n bằng 0, tức t n là một vô cùng bé.',
              durationMs: 4100,
              formulaRefs: [
                {
                  formulaId: 'pre-lim-infinity-rules',
                  role: 'prerequisite',
                  whyUsed: 'Quy tắc hằng số chia vô cực bằng 0: c / (+infinity) = 0.',
                  mappings: [
                    { symbolLatex: tex`\frac{c}{+\infty}`, expressionLatex: tex`\frac{2}{+\infty} = 0`, note: 'Mẫu tiến ra vô cực nên phân thức về 0' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cấu trúc $\ln(1 + t_n)$ chỉ được thay tương đương $\sim t_n$ KHI VÀ CHỈ KHI $t_n \to 0$!`,
                whyThisStep: tex`Đồng thời bước này cũng xác nhận điều kiện cần $\lim u_n = \ln(1 + 0) = 0$ được thỏa mãn (chưa bị phân kỳ ngay).`,
                pitfallToAvoid: tex`Nếu đề cho $\ln(1 + \frac{2n}{\sqrt{n^2+1}})$ thì ruột tiến về $2 \ne 0$, khi đó $\lim u_n = \ln 3 \ne 0 \implies$ kết luận phân kỳ ngay theo Điều kiện cần chứ KHÔNG ĐƯỢC dùng VCB tương đương!`
              }
            },
            {
              stepIndex: 3,
              title: 'Áp dụng công thức Vô cùng bé tương đương cho hàm ln(1 + t_n)',
              actionTag: 'Thay VCB tương đương',
              latex: tex`u_n = \ln\big(1 + \hlT{t_n}\big) \sim \hlR{t_n} = \hlR{\frac{2}{\sqrt{n^3 + 1}}} \quad (n \to \infty)`,
              transitionLabel: 'Áp dụng ln(1 + t_n) ~ t_n khi t_n → 0',
              explanation: tex`Theo bảng VCB tương đương cơ bản, khi $t_n \to 0$ thì $\ln(1 + t_n) \sim t_n$, nghĩa là $\lim_{n\to\infty} \frac{\ln(1 + t_n)}{t_n} = 1$.`,
              narrationText: 'Bước 3. Vì t n tiến về 0 khi n tiến ra vô cực, áp dụng công thức vô cùng bé tương đương loga tự nhiên của 1 cộng t n tương đương với t n, ta được u n tương đương với 2 chia căn bậc hai của n mũ 3 cộng 1.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-lim-infinitesimals-basic',
                  role: 'prerequisite',
                  whyUsed: 'Công thức VCB tương đương ln(1 + u) ~ u khi u -> 0.',
                  mappings: [
                    { symbolLatex: tex`\ln(1 + u) \sim u`, expressionLatex: tex`\ln\left(1 + \frac{2}{\sqrt{n^3+1}}\right) \sim \frac{2}{\sqrt{n^3+1}}`, note: 'Khử hàm logarit về hàm đại số' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hàm siêu việt $\ln$ đã biến mất hoàn toàn, chỉ còn phân thức căn bậc hai!`,
                whyThisStep: tex`Chuyển bài toán khó chứa logarit sang phân thức đại số dễ dàng đếm bậc.`,
                pitfallToAvoid: tex`Nhớ $\ln(1 + u) \sim u$, đừng viết nhầm $\ln(u) \sim u$ (thiếu số $1 +$ là sai hoàn toàn!).`
              }
            },
            {
              stepIndex: 4,
              title: 'Ngắt bỏ hạng tử bậc thấp trong căn ở mẫu số khi n → ∞',
              actionTag: 'Tương đương bậc cao nhất',
              latex: tex`\frac{2}{\sqrt{\hlT{n^3} + \hlC{1}}} \sim \frac{2}{\hlR{\sqrt{n^3}}} \quad \left(\text{vì } \lim_{n \to \infty} \frac{\sqrt{n^3}}{\sqrt{n^3 + 1}} = \lim_{n \to \infty} \frac{1}{\sqrt{1 + 1/n^3}} = 1\right)`,
              transitionLabel: 'Giữ bậc cao nhất n³ dưới dấu căn khi n → ∞',
              explanation: tex`Khi $n \to \infty$, số $+1$ vô cùng nhỏ bé so với $n^3$, nên $\sqrt{n^3 + 1} \sim \sqrt{n^3}$.`,
              narrationText: 'Bước 4. Khi n tiến ra vô cực, hằng số 1 không đáng kể so với n mũ 3 dưới dấu căn, nên căn bậc hai của n mũ 3 cộng 1 tương đương với căn bậc hai của n mũ 3.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'pre-lim-infinity-rules',
                  role: 'prerequisite',
                  whyUsed: 'Quy tắc giữ lại số hạng bậc cao nhất của đa thức khi n -> infinity.',
                  mappings: [
                    { symbolLatex: tex`\sqrt{n^3 + 1}`, expressionLatex: tex`\sim \sqrt{n^3}`, note: '1/n^3 -> 0 khi rút n^3 ra ngoài' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tổng đa thức $n^3 + 1$ nằm trong căn bậc hai khi $n \to \infty$.`,
                whyThisStep: tex`Đưa mẫu số về một lũy thừa thuần túy duy nhất của $n$.`,
                pitfallToAvoid: tex`Chỉ được ngắt bỏ hạng tử bậc thấp trong TỔNG đa thức khi $n \to \infty$, không được tự ý bỏ trong hiệu hai căn cùng bậc chưa nhân liên hợp!`
              }
            },
            {
              stepIndex: 5,
              title: 'Đổi căn thức sang số mũ phân số để nhận diện số hạng chuẩn v_n',
              actionTag: 'Đổi sang lũy thừa phân số',
              latex: tex`u_n \sim v_n = \frac{2}{\hlT{\sqrt{n^3}}} = \hlR{\frac{2}{n^{3/2}}} \quad (v_n > 0\;\forall n \ge 1)`,
              transitionLabel: 'Viết √(n³) = n^(3/2)',
              explanation: tex`Áp dụng công thức số mũ phân số $\sqrt{n^3} = n^{3/2}$ (bậc trong chia bậc căn: $3$ chia $2$). Đặt $v_n = \frac{2}{n^{3/2}} > 0$.`,
              narrationText: 'Bước 5. Viết căn bậc hai của n mũ 3 thành n mũ 3 phần 2. Khi đó u n tương đương với v n bằng 2 chia n mũ 3 phần 2.',
              durationMs: 3900,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-zero-neg-frac',
                  role: 'prerequisite',
                  whyUsed: 'Đổi căn bậc 2 của n^3 sang lũy thừa mũ phân số n^(3/2).',
                  mappings: [
                    { symbolLatex: tex`\sqrt[m]{a^k} = a^{k/m}`, expressionLatex: tex`\sqrt[2]{n^3} = n^{3/2}`, note: 'Mũ bên trong chia chỉ số căn' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dạng chuẩn Riemann $\frac{c}{n^\alpha}$ đã lộ diện rõ ràng!`,
                whyThisStep: tex`Xác định chính xác giá trị mũ $\alpha$ để so sánh với mốc $1$.`,
                pitfallToAvoid: tex`Nhớ $\sqrt{n^3} = n^{3/2} = n^{1{,}5}$ chứ không phải $n^{2/3}$ (lộn ngược tử mẫu của số mũ sẽ biến chuỗi hội tụ thành phân kỳ ngay!).`
              }
            },
            {
              stepIndex: 6,
              title: 'Xét sự hội tụ của chuỗi Riemann chuẩn ∑ v_n với α = 3/2 > 1',
              actionTag: 'Đối chiếu chuỗi Riemann',
              latex: tex`\sum_{n=1}^{\infty} v_n = 2\sum_{n=1}^{\infty} \frac{1}{n^{\hlA{3/2}}}: \quad \text{Chuỗi Riemann có } \hlA{\alpha = \frac{3}{2} > 1} \implies \sum_{n=1}^{\infty} v_n \text{ \hlR{HỘI TỤ}}`,
              transitionLabel: 'Đưa hằng số 2 ra ngoài và so sánh α = 3/2 với 1',
              explanation: tex`Hằng số nhân $2 \ne 0$ không làm thay đổi tính hội tụ của chuỗi. Chuỗi $\sum_{n=1}^{\infty} \frac{1}{n^{3/2}}$ là chuỗi Riemann có số mũ $\alpha = \frac{3}{2} = 1{,}5 > 1$, nên hội tụ.`,
              narrationText: 'Bước 6. Xét chuỗi tổng v n bằng 2 nhân tổng của 1 chia n mũ 3 phần 2. Đây là chuỗi Riemann có số mũ alpha bằng 3 phần 2 lớn hơn 1, nên chuỗi tổng v n hội tụ.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch6-positive-comparison-riemann',
                  role: 'primary',
                  whyUsed: 'Tiêu chuẩn hội tụ của chuỗi Riemann sum 1/n^alpha khi alpha > 1.',
                  mappings: [
                    { symbolLatex: tex`\alpha`, expressionLatex: tex`\frac{3}{2} > 1`, note: 'Số mũ lớn hơn 1 nên hội tụ' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`So sánh phân số $\frac{3}{2}$ với $1$: tử ($3$) lớn hơn mẫu ($2$) nên $\frac{3}{2} > 1$.`,
                whyThisStep: tex`Chốt tính chất của chuỗi chuẩn $\sum v_n$ làm bàn đạp kết luận cho $\sum u_n$.`,
                pitfallToAvoid: tex`Số $2$ trên tử của $\frac{2}{n^{3/2}}$ chỉ là hằng số nhân, không ảnh hưởng gì đến tính hội tụ (đừng nhầm $2$ với số mũ $\alpha$!).`
              }
            },
            {
              stepIndex: 7,
              title: 'Kết luận sự hội tụ của chuỗi ban đầu theo Tiêu chuẩn so sánh tương đương',
              actionTag: 'Kết luận hội tụ',
              latex: tex`\begin{cases} u_n > 0,\; v_n > 0 \;\forall n \ge 1 \\ u_n \sim v_n \;(n \to \infty) \\ \sum v_n \text{ hội tụ} \end{cases} \implies \hlR{S = \sum_{n=1}^{\infty} \ln\left(1 + \frac{2}{\sqrt{n^3 + 1}}\right) \text{ HỘI TỤ}}`,
              transitionLabel: 'Áp dụng định lý so sánh tương đương cho hai chuỗi dương',
              explanation: tex`Tập hợp đủ 3 điều kiện: hai chuỗi cùng dương, $u_n \sim v_n$ khi $n \to \infty$, và chuỗi $\sum v_n$ hội tụ. Theo tiêu chuẩn so sánh 2 (dạng tương đương), chuỗi ban đầu hội tụ!`,
              narrationText: 'Bước 7. Kết hợp ba điều kiện: u n và v n đều dương, u n tương đương v n khi n tiến ra vô cực, và chuỗi tổng v n hội tụ. Theo tiêu chuẩn so sánh chuỗi số dương, ta kết luận chuỗi đã cho hội tụ.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch6-positive-comparison-riemann',
                  role: 'primary',
                  whyUsed: 'Kết luận hai chuỗi số dương có số hạng tương đương thì cùng hội tụ.',
                  mappings: [
                    { symbolLatex: tex`u_n \sim v_n`, expressionLatex: tex`\sum u_n \text{ hội tụ theo } \sum v_n`, note: 'Cùng tính chất hội tụ' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cách trình bày kết luận 3 dòng móc nhọn chuẩn chỉnh 10/10 điểm tự luận.`,
                whyThisStep: tex`Khép lại bài toán không một kẽ hở logic.`,
                pitfallToAvoid: tex`Đừng ghi nhầm "$S = \frac{3}{2}$" — chuỗi hội tụ có nghĩa là tổng hữu hạn, còn $\alpha = \frac{3}{2}$ chỉ là bậc Riemann chứ không phải giá trị tổng $S$!`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc2-ch6-q-comp-1',
          question: tex`Khẳng định nào sau đây là ĐÚNG khi xét sự hội tụ của chuỗi số $\sum_{n=1}^{\infty} \frac{3n + 1}{5n + 2}$?`,
          options: [
            tex`Chuỗi phân kỳ vì $\lim_{n \to \infty} u_n = \frac{3}{5} \ne 0$ (vi phạm điều kiện cần).`,
            tex`Chuỗi hội tụ vì $\lim_{n \to \infty} u_n = \frac{3}{5} < 1$.`,
            tex`Chuỗi hội tụ vì so sánh tương đương với chuỗi Riemann có $\alpha = 1$.`,
            tex`Không kết luận được, phải dùng thêm tiêu chuẩn D'Alembert.`
          ],
          correctIndex: 0,
          explanation: tex`Luôn kiểm tra điều kiện cần trước tiên! Ta có $\lim_{n \to \infty} \frac{3n + 1}{5n + 2} = \frac{3}{5} \ne 0$, nên chuỗi **PHÂN KỲ ngay lập tức** do vi phạm điều kiện cần của chuỗi hội tụ! (Nhiều sinh viên nhầm mốc $< 1$ của tiêu chuẩn D'Alembert với giới hạn của bản thân $u_n$!).`
        },
        {
          id: 'tcc2-ch6-q-comp-2',
          question: tex`Trong các chuỗi số dương dưới đây, chuỗi số nào **HỘI TỤ**?`,
          options: [
            tex`\sum_{n=1}^{\infty} \frac{n + 2}{\sqrt{n^5 + 3}}`,
            tex`\sum_{n=1}^{\infty} \frac{1}{\sqrt{n + 1}}`,
            tex`\sum_{n=1}^{\infty} \sin\frac{1}{n}`,
            tex`\sum_{n=1}^{\infty} \frac{n^2 + 1}{n^3 + 2n}`
          ],
          correctIndex: 0,
          explanation: tex`Đếm hiệu bậc (bậc mẫu trừ bậc tử):
- Ở $\frac{n + 2}{\sqrt{n^5 + 3}}$: bậc mẫu là $\frac{5}{2}$, bậc tử là $1 \implies \alpha = \frac{5}{2} - 1 = \frac{3}{2} > 1 \implies$ **Hội tụ**!
- Ba chuỗi còn lại lần lượt tương đương $\frac{1}{n^{1/2}}$ ($\alpha = \frac{1}{2} \le 1$), $\frac{1}{n}$ ($\alpha = 1 \le 1$) và $\frac{1}{n}$ ($\alpha = 1 \le 1$) nên đều **Phân kỳ**.`
        }
      ]
    },

    // ==================== 2. D'ALEMBERT, CAUCHY & TÍCH PHÂN ====================
    {
      id: 'tcc2-ch6-dalembert-cauchy-integral',
      kind: 'main',
      courseId: 'tcc2',
      chapterId: 'tcc2-ch6-series',
      order: 2,
      title: 'Chuỗi số dương: Tiêu chuẩn D\'Alembert, Căn thức Cauchy & Tích phân',
      shortTitle: 'D\'Alembert, Cauchy & Tích phân',
      universityTopic: 'Toán cao cấp 2 — Chuỗi số, Chuỗi lũy thừa & Chuỗi Fourier',
      level: 'trung-binh',
      formulaLatex: tex`\begin{aligned} &\text{D'Alembert: } \lim_{n \to \infty} \frac{u_{n+1}}{u_n} = D, \qquad \text{Cauchy: } \lim_{n \to \infty} \sqrt[n]{u_n} = C \quad \implies \begin{cases} D \text{ (hoặc } C\text{)} < 1: \text{HỘI TỤ} \\ D \text{ (hoặc } C\text{)} > 1: \text{PHÂN KỲ} \\ D \text{ (hoặc } C\text{)} = 1: \text{CHƯA KẾT LUẬN ĐƯỢC!} \end{cases} \\ &\text{Tích phân Cauchy-Maclaurin } \big(f(x) \ge 0 \text{ liên tục, giảm trên } [N, +\infty), u_n = f(n)\big): \sum_{n=N}^{\infty} u_n \text{ cùng tính chất } \int_N^{+\infty} f(x)\,dx \end{aligned}`,
      conditionsLatex: tex`u_n > 0 \;\forall n \ge n_0; \quad \text{Tiêu chuẩn Tích phân yêu cầu thêm } f(x) \text{ liên tục, không âm và ĐƠN ĐIỆU GIẢM trên } [N, +\infty)`,
      plainLanguage: tex`Ba "vũ khí hạng nặng" chuyên trị 3 cấu trúc chuỗi số dương khác hẳn nhau:
1) **D'Alembert (Lập tỷ số $\frac{u_{n+1}}{u_n}$):** Sinh ra để chém gọn **Giai thừa $n!$** và hàm mũ $a^n$, vì $\frac{(n+1)!}{n!} = n + 1$ triệt tiêu sạch dấu chấm than!
2) **Cauchy (Khai căn bậc $n$: $\sqrt[n]{u_n}$):** Sinh ra để lột vỏ các biểu thức **Tất cả mũ $n$ hoặc $n^2$** (như $\big(\frac{2n+1}{3n+2}\big)^n$ hay $\big(1 - \frac{1}{n}\big)^{n^2}$)!
Cả hai đều đo "công bội cấp số nhân ở vô cực": nhỏ hơn $1$ thì co lại (**Hội tụ**), lớn hơn $1$ thì phình ra (**Phân kỳ**), còn đúng bằng $1$ là vùng mù — phải quay về dùng So sánh hoặc Tích phân!
3) **Tiêu chuẩn Tích phân:** Chuyên trị các chuỗi có chứa **Logarit ở mẫu** kiểu $\sum \frac{1}{n \ln^\alpha n}$, nơi đổi sang tích phân $\int \frac{dx}{x \ln^\alpha x}$ đặt được ngay $t = \ln x \implies dt = \frac{dx}{x}$!`,
      miniExampleLatex: tex`u_n = \frac{2^n}{n!} \implies \lim_{n\to\infty} \frac{u_{n+1}}{u_n} = \lim_{n\to\infty} \frac{2^{n+1}}{(n+1)!} \cdot \frac{n!}{2^n} = \lim_{n\to\infty} \frac{2}{n + 1} = 0 < 1 \implies \sum_{n=1}^\infty \frac{2^n}{n!} \text{ hội tụ}`,
      miniExampleNote: tex`Giai thừa $n!$ luôn tăng nhanh hơn mọi hàm mũ $a^n$, làm giới hạn D'Alembert bằng $0 < 1$ nên chuỗi hội tụ.`,
      variants: [
        {
          title: 'Rút gọn giai thừa chuẩn trong tỷ số D\'Alembert',
          latex: tex`\frac{(n+1)!}{n!} = n + 1; \qquad \frac{\big[2(n+1)\big]!}{(2n)!} = \frac{(2n + 2)!}{(2n)!} = (2n + 1)(2n + 2)`,
          note: tex`Bẫy kinh điển: Khi thay $n$ bởi $n + 1$ vào $(2n)!$, phải bọc ngoặc $[2(n+1)]! = (2n + 2)!$ (nhảy 2 bước giai thừa!), TUYỆT ĐỐI KHÔNG viết thành $(2n + 1)!$!`
        },
        {
          title: 'Giới hạn số e kết hợp trong Tiêu chuẩn căn thức Cauchy',
          latex: tex`u_n = \left(1 + \frac{a}{n}\right)^{n^2} \implies \sqrt[n]{u_n} = \left(1 + \frac{a}{n}\right)^n \xrightarrow{n \to \infty} e^a \implies \begin{cases} a < 0 \implies e^a < 1 \text{ (Hội tụ)} \\ a \ge 0 \implies e^a \ge 1 \text{ (Phân kỳ)} \end{cases}`,
          note: tex`Khi $a = 0$ thì $u_n = 1 \not\to 0$ cũng phân kỳ; nhớ thuộc lòng giới hạn cơ bản $\lim_{n\to\infty} (1 + \frac{a}{n})^n = e^a$!`
        },
        {
          title: 'Chuỗi Bertrand (Hệ quả kinh điển của Tiêu chuẩn Tích phân)',
          latex: tex`\sum_{n=2}^{\infty} \frac{1}{n \cdot (\ln n)^\beta} \begin{cases} \text{Hội tụ} & \text{khi } \beta > 1 \\ \text{Phân kỳ} & \text{khi } \beta \le 1 \end{cases}`,
          note: tex`Chứng minh trực tiếp trong 3 dòng bằng Tiêu chuẩn tích phân với phép đặt $t = \ln x,\; dt = \frac{dx}{x}$.`
        }
      ],
      patternRecognition: [
        tex`**Thấy $n!$, $(2n)!$, hoặc tích dây chuyền $1 \cdot 3 \cdot 5 \cdots (2n-1)$:** Dùng ngay **Tiêu chuẩn D'Alembert**!`,
        tex`**Thấy toàn bộ biểu thức bọc trong lũy thừa $(\dots)^n$, $(\dots)^{2n+1}$ hoặc $(\dots)^{n^2}$:** Dùng ngay **Tiêu chuẩn căn thức Cauchy**!`,
        tex`**Thấy dạng $\frac{1}{n \ln n}$, $\frac{1}{n \ln^2 n}$, $\frac{\ln n}{n^2}$:** Dùng ngay **Tiêu chuẩn Tích phân**!`
      ],
      patternKeywords: ['tieu chuan D\'Alembert', 'tieu chuan can thuc Cauchy', 'tieu chuan tich phan', 'chuoi giai thua n!', 'chuoi Bertrand 1/(n ln^p n)'],
      examTips: [
        tex`**Tuyệt đối KHÔNG dùng D'Alembert hay Cauchy cho phân thức đa thức/căn thức thuần túy** (ví dụ $\sum \frac{n+1}{n^3+2}$)! Vì với mọi phân thức đa thức, cả $D$ lẫn $C$ đều LUÔN RA $1$ (vùng mù không kết luận được), làm bạn mất oan 5 phút tính giới hạn công cốc! Phân thức đa thức phải dùng So sánh với Riemann!`,
        tex`Khi lập tỷ số $\frac{u_{n+1}}{u_n}$ cho phân thức phức tạp, đừng viết phân số 4 tầng dễ lộn tử mẫu — hãy viết ngay thành **$u_{n+1}$ nhân nghịch đảo của $u_n$** ở ngay dòng đầu tiên!`,
        tex`Nhớ quy luật ngược chiều với Riemann để không bao giờ bị loạn não trong phòng thi:
- **Riemann ($\alpha$):** $\alpha > 1$ Hội tụ, $\alpha \le 1$ Phân kỳ.
- **D'Alembert / Cauchy ($D, C$):** $D < 1$ Hội tụ, $D > 1$ Phân kỳ!`
      ],
      classicMistakes: [
        tex`Nhầm lẫn điều kiện giữa Riemann và D'Alembert: tính ra $D = 2 > 1$ lại kết luận "Hội tụ vì $> 1$" (trong D'Alembert/Cauchy, $> 1$ là **PHÂN KỲ**!).`,
        tex`Khi thay $n \to n + 1$ vào $(2n)!$ hoặc $3^{2n}$, viết sai thành $(2n + 1)!$ và $3^{2n+1}$ thay vì $[2(n+1)]! = (2n + 2)!$ và $3^{2(n+1)} = 3^{2n+2}$!`,
        tex`Tính ra $D = 1$ rồi kết luận "Chuỗi phân kỳ vì $D = 1$" — SAI! Khi $D = 1$ (hoặc $C = 1$), tiêu chuẩn D'Alembert/Cauchy bất lực, phải đổi phương pháp khác!`
      ],
      prerequisiteIds: ['pre-arith-frac-muldiv', 'pre-pow-basic-rules', 'pre-lim-infinity-rules', 'pre-int-basic-table', 'pre-log-def-ln'],
      relatedFormulaIds: ['tcc2-ch6-positive-comparison-riemann', 'tcc2-ch6-power-series-radius-domain'],
      workedExamples: [
        {
          id: 'tcc2-ch6-ex-dalembert-factorial',
          difficulty: 'de',
          title: 'Xét sự hội tụ của chuỗi chứa giai thừa (2n)! và hàm mũ bằng Tiêu chuẩn D\'Alembert',
          problemStatement: tex`Xét sự hội tụ của chuỗi số dương chứa giai thừa kép sau:`,
          problemLatex: tex`\sum_{n=1}^{\infty} \frac{3^n \cdot (n!)^2}{(2n)!}`,
          goalSummary: tex`Lập biểu thức $u_{n+1}$ (chú ý $(2(n+1))! = (2n+2)!$), tính tỷ số $\frac{u_{n+1}}{u_n}$ để triệt tiêu toàn bộ giai thừa và mũ, rồi tính giới hạn $D$ so sánh với $1$.`,
          finalAnswerLatex: tex`D = \frac{3}{4} < 1 \implies \text{Chuỗi hội tụ theo tiêu chuẩn D'Alembert}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Nhận diện cấu trúc giai thừa và kiểm tra tính dương của u_n',
              actionTag: 'Nhận diện D\'Alembert',
              latex: tex`u_n = \frac{\hlA{3^n} \cdot \hlA{(n!)^2}}{\hlA{(2n)!}} > 0 \quad (\forall n \ge 1)`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Số hạng tổng quát $u_n$ là thương của hàm mũ $3^n$ và các giai thừa $(n!)^2, (2n)!$, hiển nhiên dương với mọi $n \ge 1$. Đây là dạng chuẩn mực để áp dụng Tiêu chuẩn tỷ số D'Alembert.`,
              narrationText: 'Bước 1. Số hạng tổng quát u n bằng 3 mũ n nhân n giai thừa tất cả bình chia cho 2 n giai thừa, luôn dương với mọi n từ 1 trở đi. Do xuất hiện giai thừa và lũy thừa mũ n nên ta chọn tiêu chuẩn D Alembert.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch6-dalembert-cauchy-integral',
                  role: 'primary',
                  whyUsed: 'Chọn tiêu chuẩn D\'Alembert khi chuỗi số dương chứa giai thừa và hàm mũ.',
                  mappings: [
                    { symbolLatex: tex`u_n`, expressionLatex: tex`\frac{3^n (n!)^2}{(2n)!}`, note: 'Số hạng thứ n dương' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dấu giai thừa $n!$ xuất hiện trong $u_n$ — không tiêu chuẩn nào khử giai thừa tốt hơn D'Alembert!`,
                whyThisStep: tex`Khẳng định $u_n > 0$ để hợp thức hóa việc áp dụng D'Alembert.`,
                pitfallToAvoid: tex`Đừng thử dùng căn thức Cauchy vì $\sqrt[n]{n!}$ không khử trực tiếp được nếu không dùng công thức xấp xỉ Stirling nâng cao.`
              }
            },
            {
              stepIndex: 2,
              title: 'Viết chính xác số hạng kế tiếp u_{n+1} (cẩn thận chỗ 2(n+1) giai thừa!)',
              actionTag: 'Thiết lập u_{n+1}',
              latex: tex`u_{n+1} = \frac{3^{\hlT{n+1}} \cdot \big[\hlT{(n+1)!}\big]^2}{\big[\hlM{2(n+1)}\big]!} = \frac{\hlR{3^{n+1} \cdot \big[(n+1)!\big]^2}}{\hlR{(2n + 2)!}}`,
              transitionLabel: 'Thay mọi chữ n bằng cả cụm (n + 1) có bọc ngoặc',
              explanation: tex`Thay chữ $n$ bằng $(n + 1)$ ở cả 3 vị trí: $3^n \to 3^{n+1}$; $(n!)^2 \to [(n+1)!]^2$; đặc biệt ở mẫu số $(2n)!$ phải thay thành $[2(n+1)]! = (2n + 2)!$ (tăng thêm 2 đơn vị!).`,
              narrationText: 'Bước 2. Viết số hạng kế tiếp u n cộng 1 bằng cách thay mọi chữ n bởi cụm mở ngoặc n cộng 1 đóng ngoặc. Đặc biệt chú ý ở mẫu số: 2 nhân mở ngoặc n cộng 1 đóng ngoặc giai thừa phải khai triển thành 2 n cộng 2 tất cả giai thừa.',
              durationMs: 4700,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Nhân phân phối 2(n + 1) = 2n + 2 bên trong dấu giai thừa.',
                  mappings: [
                    { symbolLatex: tex`2(n + 1)`, expressionLatex: tex`2n + 2`, note: 'Nhân 2 cho cả n và 1' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hệ số $2$ đứng trước biến $n$ trong $(2n)!$.`,
                whyThisStep: tex`Tách riêng bước viết $u_{n+1}$ giúp bạn tránh được cái bẫy chết người nhất của bài toán giai thừa kép.`,
                pitfallToAvoid: tex`Ai viết nhầm mẫu số thành $(2n + 1)!$ sẽ ra giới hạn $D = +\infty$ (kết luận sai hẳn từ hội tụ sang phân kỳ)!`
              }
            },
            {
              stepIndex: 3,
              title: 'Lập tỷ số u_{n+1} / u_n bằng cách nhân nghịch đảo và ghép cặp cùng loại',
              actionTag: 'Nhân nghịch đảo & Ghép cặp',
              latex: tex`\frac{u_{n+1}}{u_n} = \frac{3^{n+1}\big[(n+1)!\big]^2}{(2n+2)!} \cdot \hlT{\frac{(2n)!}{3^n (n!)^2}} = \hlR{\frac{3^{n+1}}{3^n}} \cdot \hlR{\left(\frac{(n+1)!}{n!}\right)^2} \cdot \hlR{\frac{(2n)!}{(2n+2)!}}`,
              transitionLabel: 'Chia u_n là nhân nghịch đảo, rồi gom mũ theo mũ, giai thừa theo giai thừa',
              explanation: tex`Nhân $u_{n+1}$ với phân thức nghịch đảo của $u_n$, sau đó xếp lại thành tích 3 phân số cùng họ: cặp cơ số $3$, cặp bình phương giai thừa $n$, và cặp giai thừa chẵn $2n$.`,
              narrationText: 'Bước 3. Lập tỷ số u n cộng 1 chia u n bằng cách nhân u n cộng 1 với nghịch đảo của u n, rồi gom thành ba nhóm cùng loại: 3 mũ n cộng 1 chia 3 mũ n, n cộng 1 giai thừa chia n giai thừa tất cả bình, và 2 n giai thừa chia 2 n cộng 2 giai thừa.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-muldiv',
                  role: 'prerequisite',
                  whyUsed: 'Chia hai phân thức bằng cách nhân phân thức đầu với nghịch đảo phân thức sau.',
                  mappings: [
                    { symbolLatex: tex`\frac{A}{B} : \frac{C}{D} = \frac{A}{B} \cdot \frac{D}{C}`, expressionLatex: tex`u_{n+1} \cdot \frac{1}{u_n}`, note: 'Lật ngược tử và mẫu của u_n' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Ba nhóm nhân tử độc lập hiện ra rõ mồn một để rút gọn từng nhóm một.`,
                whyThisStep: tex`Gom nhóm giúp mắt không bị hoa giữa rừng ký tự mũ và dấu chấm than.`,
                pitfallToAvoid: tex`Nhớ cụm $\frac{[(n+1)!]^2}{(n!)^2}$ có bình phương nên phải giữ số mũ $2$ bên ngoài ngoặc!`
              }
            },
            {
              stepIndex: 4,
              title: 'Khai triển lùi giai thừa lớn về giai thừa nhỏ để triệt tiêu sạch dấu giai thừa',
              actionTag: 'Triệt tiêu giai thừa',
              latex: tex`\frac{u_{n+1}}{u_n} = \frac{3\cdot\hlC{3^n}}{\hlC{3^n}} \cdot \left(\frac{(n+1)\cdot\hlC{n!}}{\hlC{n!}}\right)^2 \cdot \frac{\hlC{(2n)!}}{\hlC{(2n)!}(2n+1)(2n+2)} = \hlR{\frac{3(n + 1)^2}{(2n + 1)(2n + 2)}}`,
              transitionLabel: 'Dùng (n+1)! = (n+1)n! và (2n+2)! = (2n)!(2n+1)(2n+2)',
              explanation: tex`Áp dụng quy tắc lùi giai thừa: $3^{n+1} = 3 \cdot 3^n$; $(n+1)! = (n+1) \cdot n!$; và $(2n+2)! = (2n)! \cdot (2n+1)(2n+2)$. Giản ước hết $3^n$, $n!$ và $(2n)!$, toàn bộ biểu thức chỉ còn phân thức hữu tỉ bậc hai!`,
              narrationText: 'Bước 4. Tách 3 mũ n cộng 1 thành 3 nhân 3 mũ n; n cộng 1 giai thừa thành n cộng 1 nhân n giai thừa; và 2 n cộng 2 giai thừa thành 2 n giai thừa nhân 2 n cộng 1 nhân 2 n cộng 2. Triệt tiêu sạch các lũy thừa và giai thừa giống nhau, ta còn 3 nhân n cộng 1 tất cả bình chia cho tích của 2 n cộng 1 với 2 n cộng 2.',
              durationMs: 5200,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch6-dalembert-cauchy-integral',
                  role: 'primary',
                  whyUsed: 'Kỹ thuật tách giai thừa chuẩn để khử (n+1)!/n! và (2n)!/(2n+2)!.',
                  mappings: [
                    { symbolLatex: tex`\frac{(2n)!}{(2n+2)!}`, expressionLatex: tex`\frac{1}{(2n+1)(2n+2)}`, note: 'Còn lại 2 nhân tử liên tiếp dưới mẫu' }
                  ]
                },
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: 'Rút gọn lũy thừa cùng cơ số 3^(n+1) / 3^n = 3.',
                  mappings: [
                    { symbolLatex: tex`\frac{a^{n+1}}{a^n} = a`, expressionLatex: tex`\frac{3^{n+1}}{3^n} = 3`, note: 'Trừ số mũ (n+1) - n = 1' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Giai thừa lớn hơn luôn chứa trọn giai thừa nhỏ hơn bên trong nó!`,
                whyThisStep: tex`Sau bước rút gọn D'Alembert, dấu giai thừa BẮT BUỘC phải biến mất 100% thì mới tính giới hạn được.`,
                pitfallToAvoid: tex`Ở tử số là $(n+1)^2$ (có bình phương!), đừng bỏ quên mũ $2$ thành $3(n+1)$!`
              }
            },
            {
              stepIndex: 5,
              title: 'Rút gọn nhân tử chung (n + 1) giữa tử số và mẫu số',
              actionTag: 'Giản ước (n + 1)',
              latex: tex`\frac{u_{n+1}}{u_n} = \frac{3(n + 1)\cdot\hlC{(n + 1)}}{(2n + 1) \cdot 2\hlC{(n + 1)}} = \frac{3(n + 1)}{2(2n + 1)} = \hlR{\frac{3n + 3}{4n + 2}}`,
              transitionLabel: 'Đặt 2 ra khỏi (2n + 2) = 2(n + 1) rồi giản ước một lần (n + 1)',
              explanation: tex`Nhận thấy $2n + 2 = 2(n + 1)$, ta giản ước một nhân tử $(n + 1)$ ở tử và mẫu, đưa phân thức bậc hai hạ xuống phân thức bậc nhất $\frac{3n + 3}{4n + 2}$ siêu gọn!`,
              narrationText: 'Bước 5. Đặt nhân tử chung 2 ra khỏi 2 n cộng 2 được 2 nhân mở ngoặc n cộng 1 đóng ngoặc, rồi giản ước một lần n cộng 1 với tử số. Nhân phá ngoặc còn lại 3 n cộng 3 chia cho 4 n cộng 2.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Đặt nhân tử chung 2n + 2 = 2(n + 1) và nhân phân phối thu gọn.',
                  mappings: [
                    { symbolLatex: tex`2n + 2`, expressionLatex: tex`2(n + 1)`, note: 'Tách nhân tử (n + 1) để rút gọn' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Nhân tử $2n + 2$ luôn chia hết cho $n + 1$.`,
                whyThisStep: tex`Hạ từ bậc hai xuống bậc nhất giúp tính giới hạn ở bước tiếp theo chỉ mất 2 giây mà không cần khai triển hằng đẳng thức $(n+1)^2$.`,
                pitfallToAvoid: tex`Khi đặt $2$ ra khỏi $2n + 2$ được $2(n + 1)$, đừng bỏ quên hệ số $2$ đó dưới mẫu ($2 \cdot (2n + 1) = 4n + 2$)!`
              }
            },
            {
              stepIndex: 6,
              title: 'Tính giới hạn D của tỷ số khi n → ∞ và kết luận hội tụ',
              actionTag: 'Tính giới hạn D & Kết luận',
              latex: tex`D = \lim_{n \to \infty} \frac{u_{n+1}}{u_n} = \lim_{n \to \infty} \frac{3 + \hlC{3/n}}{4 + \hlC{2/n}} = \hlR{\frac{3}{4} < 1} \implies \text{Chuỗi đã cho \hlR{HỘI TỤ}}`,
              transitionLabel: 'Chia cả tử và mẫu cho n và so sánh D = 3/4 < 1',
              explanation: tex`Chia cả tử và mẫu cho bậc cao nhất $n$: vì $\frac{3}{n} \to 0$ và $\frac{2}{n} \to 0$ nên $D = \frac{3}{4}$. Do $D = \frac{3}{4} < 1$, theo tiêu chuẩn D'Alembert, chuỗi số đã cho hội tụ!`,
              narrationText: 'Bước 6. Tính giới hạn D khi n tiến ra vô cực bằng cách chia cả tử và mẫu cho n, ta thu được D bằng 3 phần 4. Vì 3 phần 4 nhỏ hơn 1 nên theo tiêu chuẩn D Alembert, chuỗi số đã cho hội tụ.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-lim-infinity-rules',
                  role: 'prerequisite',
                  whyUsed: 'Tính giới hạn thương hai đa thức cùng bậc bằng tỷ số hai hệ số cao nhất.',
                  mappings: [
                    { symbolLatex: tex`\lim_{n\to\infty}\frac{an+b}{cn+d}`, expressionLatex: tex`\frac{3}{4}`, note: 'Tỷ số hệ số bậc nhất 3/4' }
                  ]
                },
                {
                  formulaId: 'tcc2-ch6-dalembert-cauchy-integral',
                  role: 'primary',
                  whyUsed: 'So sánh D < 1 để kết luận chuỗi hội tụ theo D\'Alembert.',
                  mappings: [
                    { symbolLatex: tex`D < 1`, expressionLatex: tex`\frac{3}{4} < 1 \implies \text{Hội tụ}`, note: 'Nhỏ hơn 1 thì hội tụ' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Giới hạn $D = \frac{3}{4} = 0{,}75$ nhỏ hơn $1$ nghiêm ngặt.`,
                whyThisStep: tex`Chốt kết luận hoàn chỉnh theo đúng định lý D'Alembert.`,
                pitfallToAvoid: tex`Nếu đề thay $3^n$ bởi $5^n$ thì $D = \frac{5}{4} > 1 \implies$ chuỗi phân kỳ; còn nếu thay bởi $4^n$ thì $D = \frac{4}{4} = 1$ (phải dùng đánh giá khác!).`
              }
            }
          ]
        },
        {
          id: 'tcc2-ch6-ex-cauchy-root-e',
          difficulty: 'trung-binh',
          title: 'Xét sự hội tụ của chuỗi lũy thừa mũ n² bằng Tiêu chuẩn căn thức Cauchy',
          problemStatement: tex`Xét sự hội tụ của chuỗi số dương có mũ bậc hai $n^2$ sau:`,
          problemLatex: tex`\sum_{n=1}^{\infty} \left(\frac{n}{n + 1}\right)^{n^2}`,
          goalSummary: tex`Khai căn bậc $n$ của $u_n$ để hạ mũ từ $n^2$ xuống $n$, biến đổi phân thức về dạng chuẩn $\big(1 + \frac{a}{n+1}\big)^n$ để đưa về giới hạn số $e^{-1} = \frac{1}{e} < 1$.`,
          finalAnswerLatex: tex`C = \frac{1}{e} < 1 \implies \text{Chuỗi hội tụ theo tiêu chuẩn căn thức Cauchy}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Nhận diện cấu trúc lũy thừa mũ n² và kiểm tra tính dương',
              actionTag: 'Nhận diện Cauchy',
              latex: tex`u_n = \left(\hlA{\frac{n}{n + 1}}\right)^{\hlA{n^2}} > 0 \quad (\forall n \ge 1)`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Với mọi $n \ge 1$, cơ số $\frac{n}{n+1} > 0$ nên $u_n > 0$. Vì toàn bộ số hạng được nâng lên lũy thừa $n^2 = n \cdot n$, phép khai căn bậc $n$ của Tiêu chuẩn Cauchy sẽ gọt bay ngay một thừa số $n$ ở số mũ!`,
              narrationText: 'Bước 1. Số hạng tổng quát u n có cơ số dương được nâng lên số mũ n bình phương. Cấu trúc tất cả mũ n bình phương là dấu hiệu đặc trưng để dùng tiêu chuẩn căn thức Cauchy.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch6-dalembert-cauchy-integral',
                  role: 'primary',
                  whyUsed: 'Chọn tiêu chuẩn căn thức Cauchy cho biểu thức có số mũ bội của n.',
                  mappings: [
                    { symbolLatex: tex`u_n`, expressionLatex: tex`\left(\frac{n}{n+1}\right)^{n^2}`, note: 'Chuỗi số dương mũ n^2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Số mũ là $n$, $2n + 3$, hay $n^2$ bao bọc cả phân thức.`,
                whyThisStep: tex`Nếu dùng D'Alembert cho mũ $(n+1)^2$ sẽ cực kỳ khổ sở; dùng Cauchy chỉ cần 1 dòng là hạ mũ!`,
                pitfallToAvoid: tex`Đừng nhầm: cơ số $\frac{n}{n+1} \to 1$, nên bên trong giới hạn $\sqrt[n]{u_n}$ là dạng vô định $1^\infty$ (LIÊN QUAN TỚI SỐ $e$), tuyệt đối không được thay bừa $1^n = 1$!`
              }
            },
            {
              stepIndex: 2,
              title: 'Lập biểu thức căn bậc n của u_n và rút gọn số mũ n² / n = n',
              actionTag: 'Khai căn bậc n',
              latex: tex`\sqrt[n]{u_n} = \sqrt[n]{\left(\frac{n}{n + 1}\right)^{\hlT{n^2}}} = \left(\frac{n}{n + 1}\right)^{\hlT{n^2 / n}} = \hlR{\left(\frac{n}{n + 1}\right)^n}`,
              transitionLabel: 'Chia số mũ n² cho chỉ số căn n',
              explanation: tex`Áp dụng quy tắc căn bậc $n$ của lũy thừa: $\sqrt[n]{A^{n^2}} = A^{n^2 / n} = A^n$. Số mũ từ $n^2$ hạ xuống chỉ còn bậc nhất $n$.`,
              narrationText: 'Bước 2. Lấy căn bậc n của u n bằng cách lấy số mũ n bình phương chia cho n, ta rút gọn được mở ngoặc n chia n cộng 1 đóng ngoặc tất cả mũ n.',
              durationMs: 4100,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-zero-neg-frac',
                  role: 'prerequisite',
                  whyUsed: 'Công thức căn bậc n của lũy thừa A^(n^2) bằng A^(n^2 / n) = A^n.',
                  mappings: [
                    { symbolLatex: tex`\sqrt[n]{A^m} = A^{m/n}`, expressionLatex: tex`\sqrt[n]{A^{n^2}} = A^n`, note: 'Rút gọn n^2 / n = n' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Biểu thức $\left(\frac{n}{n+1}\right)^n$ khi $n \to \infty$ có cơ số tiến về $1$ và mũ tiến ra $+\infty$ (dạng vô định $1^\infty$!).`,
                whyThisStep: tex`Đưa bài toán về dạng giới hạn cơ bản của hằng số Euler $e$.`,
                pitfallToAvoid: tex`Sai lầm chí mạng nhất: thấy $\frac{n}{n+1} \to 1$ liền phán luôn $\lim \left(\frac{n}{n+1}\right)^n = 1^\infty = 1$! Dạng $1^\infty$ phải quy về số $e$!`
              }
            },
            {
              stepIndex: 3,
              title: 'Nghịch đảo phân thức bên trong để đưa về dạng chuẩn (1 + 1/n)^n của số e',
              actionTag: 'Nghịch đảo cơ số',
              latex: tex`\left(\hlT{\frac{n}{n + 1}}\right)^n = \frac{1}{\left(\hlA{\dfrac{n + 1}{n}}\right)^n} = \hlR{\frac{1}{\left(1 + \dfrac{1}{n}\right)^n}}`,
              transitionLabel: 'Viết n/(n+1) = 1 / [(n+1)/n] và tách (n+1)/n = 1 + 1/n',
              explanation: tex`Để làm xuất hiện đúng công thức sách giáo khoa $\lim_{n\to\infty}\big(1 + \frac{1}{n}\big)^n = e$ không cần nhớ mẹo mũ phức tạp, ta chỉ cần lật nghịch đảo $\frac{n}{n+1} = \frac{1}{(n+1)/n} = \frac{1}{1 + 1/n}$!`,
              narrationText: 'Bước 3. Mẹo biến đổi siêu sạch: lật nghịch đảo phân thức n chia n cộng 1 xuống mẫu thành 1 chia cho mở ngoặc n cộng 1 phần n đóng ngoặc. Tách n cộng 1 chia n thành 1 cộng 1 phần n, đưa mẫu số về đúng dạng chuẩn của số e.',
              durationMs: 4700,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-muldiv',
                  role: 'prerequisite',
                  whyUsed: 'Tính chất phân số nghịch đảo a/b = 1 / (b/a) và tách (n+1)/n = 1 + 1/n.',
                  mappings: [
                    { symbolLatex: tex`\left(\frac{a}{b}\right)^n = \frac{1}{(b/a)^n}`, expressionLatex: tex`\frac{1}{(1 + 1/n)^n}`, note: 'Đưa biểu thức chuẩn xuống mẫu' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tử số là đơn thức $n$, mẫu là tổng $n + 1$ — lật ngược lại sẽ chia từng hạng tử cho $n$ cực dễ!`,
                whyThisStep: tex`Tránh việc phải thêm bớt $\big(1 - \frac{1}{n+1}\big)^{-(n+1) \cdot \frac{-n}{n+1}}$ dài dòng dễ nhầm dấu mũ!`,
                pitfallToAvoid: tex`Khi lật $\frac{n}{n+1}$ xuống dưới mẫu số $1 / \dots$, nhớ mũ $n$ đi theo xuống mẫu thành $\big(1 + \frac{1}{n}\big)^n$.`
              }
            },
            {
              stepIndex: 4,
              title: 'Áp dụng giới hạn cơ bản của hằng số Euler e',
              actionTag: 'Tính giới hạn số e',
              latex: tex`C = \lim_{n \to \infty} \sqrt[n]{u_n} = \lim_{n \to \infty} \frac{1}{\hlT{\left(1 + \dfrac{1}{n}\right)^n}} = \hlR{\frac{1}{e}}`,
              transitionLabel: 'Thay lim (1 + 1/n)ⁿ = e khi n → ∞',
              explanation: tex`Theo định nghĩa số Euler $e = \lim_{n \to \infty} \left(1 + \frac{1}{n}\right)^n \approx 2{,}71828\dots$, giới hạn căn bậc $n$ của chuỗi bằng $C = \frac{1}{e}$.`,
              narrationText: 'Bước 4. Lấy giới hạn khi n tiến ra vô cực. Vì giới hạn của 1 cộng 1 phần n tất cả mũ n đúng bằng hằng số e, nên giới hạn Cauchy C bằng 1 phần e.',
              durationMs: 4100,
              formulaRefs: [
                {
                  formulaId: 'pre-log-def-ln',
                  role: 'prerequisite',
                  whyUsed: 'Định nghĩa hằng số tự nhiên e = lim (1 + 1/n)^n.',
                  mappings: [
                    { symbolLatex: tex`\lim_{n\to\infty}\left(1 + \frac{1}{n}\right)^n`, expressionLatex: tex`e \approx 2{,}718`, note: 'Giới hạn cơ bản định nghĩa số e' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mẫu số tiến về $e \ne 0$ nên thương tiến về $\frac{1}{e}$.`,
                whyThisStep: tex`Tìm ra giá trị chính xác của hằng số Cauchy $C$.`,
                pitfallToAvoid: tex`Nếu đề bài lật ngược thành $\left(\frac{n+1}{n}\right)^{n^2}$ thì $C = e > 1 \implies$ chuỗi phân kỳ ngay!`
              }
            },
            {
              stepIndex: 5,
              title: 'So sánh C = 1/e với 1',
              actionTag: 'So sánh với 1',
              latex: tex`\text{Vì } e \approx 2{,}718 > 1 \implies \hlR{C = \frac{1}{e} < 1}`,
              transitionLabel: 'Đánh giá 1/e < 1 do cơ số e > 1',
              explanation: tex`Vì hằng số $e \approx 2{,}718 > 1$, nên nghịch đảo của nó thỏa mãn $0 < \frac{1}{e} < 1$.`,
              narrationText: 'Bước 5. Vì hằng số e xấp xỉ 2 phẩy 718 lớn hơn 1, nên nghịch đảo C bằng 1 phần e nhỏ hơn 1.',
              durationMs: 3600,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch6-dalembert-cauchy-integral',
                  role: 'primary',
                  whyUsed: 'Đối chiếu hằng số giới hạn C với ngưỡng phân ranh 1.',
                  mappings: [
                    { symbolLatex: tex`C < 1`, expressionLatex: tex`\frac{1}{e} < 1`, note: 'Rơi vào miền hội tụ của tiêu chuẩn Cauchy' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Phân số dương có tử nhỏ hơn mẫu ($1 < e$) luôn nhỏ hơn $1$.`,
                whyThisStep: tex`Làm rõ bất đẳng thức $C < 1$ trước khi viết câu kết luận cuối.`,
                pitfallToAvoid: tex`Nhớ giá trị xấp xỉ $e \approx 2{,}72$ và $\pi \approx 3{,}14$ để luôn so sánh phân số chứa $e, \pi$ với $1$ trong nháy mắt.`
              }
            },
            {
              stepIndex: 6,
              title: 'Kết luận chuỗi hội tụ theo Tiêu chuẩn căn thức Cauchy',
              actionTag: 'Kết luận hội tụ',
              latex: tex`\begin{cases} u_n > 0 \;\forall n \ge 1 \\ \lim_{n \to \infty} \sqrt[n]{u_n} = \dfrac{1}{e} < 1 \end{cases} \implies \hlR{\sum_{n=1}^{\infty} \left(\frac{n}{n + 1}\right)^{n^2} \text{ HỘI TỤ}}`,
              transitionLabel: 'Áp dụng định lý Cauchy kết luận hội tụ',
              explanation: tex`Theo tiêu chuẩn căn thức Cauchy cho chuỗi số dương, vì $C = \frac{1}{e} < 1$ nên chuỗi số đã cho hội tụ.`,
              narrationText: 'Bước 6. Vì chuỗi là chuỗi số dương và có giới hạn căn bậc n bằng 1 phần e nhỏ hơn 1, theo tiêu chuẩn căn thức Cauchy, chuỗi đã cho hội tụ.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch6-dalembert-cauchy-integral',
                  role: 'primary',
                  whyUsed: 'Kết luận tính hội tụ của chuỗi dương khi C < 1.',
                  mappings: [
                    { symbolLatex: tex`\lim \sqrt[n]{u_n} < 1`, expressionLatex: tex`\text{Chuỗi hội tụ}`, note: 'Định lý căn thức Cauchy' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Một lời giải 6 bước gọn gàng, sạch bóng phép tính rườm rà.`,
                whyThisStep: tex`Hoàn chỉnh bài toán theo chuẩn trình bày tự luận.`,
                pitfallToAvoid: tex`Chú ý: nếu đề chỉ cho mũ $n$ (tức $\sum (\frac{n}{n+1})^n$) thay vì mũ $n^2$, thì bản thân $\lim u_n = \frac{1}{e} \ne 0 \implies$ chuỗi phân kỳ ngay theo Điều kiện cần (lúc đó khai căn $\sqrt[n]{u_n} = \frac{n}{n+1} \to 1$ sẽ rơi vào vùng mù!).`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc2-ch6-q-dalembert-1',
          question: tex`Áp dụng tiêu chuẩn căn thức Cauchy cho chuỗi số dương $\sum_{n=1}^{\infty} \left(\frac{3n + 1}{2n + 5}\right)^n$, ta tính được giới hạn $C = \lim_{n \to \infty} \sqrt[n]{u_n}$ và kết luận nào sau đây?`,
          options: [
            tex`$C = \frac{3}{2} > 1$ nên chuỗi phân kỳ.`,
            tex`$C = \frac{3}{2} > 1$ nên chuỗi hội tụ.`,
            tex`$C = \frac{2}{3} < 1$ nên chuỗi hội tụ.`,
            tex`$C = 1$ nên chưa kết luận được.`
          ],
          correctIndex: 0,
          explanation: tex`Ta có $\sqrt[n]{u_n} = \frac{3n + 1}{2n + 5} \xrightarrow{n \to \infty} \frac{3}{2}$. Vì $C = \frac{3}{2} > 1$, theo tiêu chuẩn căn thức Cauchy, chuỗi số **phân kỳ** (nhớ kỹ: trong D'Alembert và Cauchy, lớn hơn $1$ là phân kỳ!).`
        },
        {
          id: 'tcc2-ch6-q-dalembert-2',
          question: tex`Dùng tiêu chuẩn tích phân Cauchy-Maclaurin xét chuỗi $\sum_{n=2}^{\infty} \frac{1}{n \ln n}$, tích phân suy rộng tương ứng $\int_2^{+\infty} \frac{dx}{x \ln x}$ cho kết quả nào?`,
          options: [
            tex`Nguyên hàm là $\ln(\ln x)\big|_2^{+\infty} = +\infty$ nên chuỗi phân kỳ.`,
            tex`Nguyên hàm là $-\frac{1}{\ln x}\big|_2^{+\infty} = \frac{1}{\ln 2}$ nên chuỗi hội tụ.`,
            tex`Nguyên hàm là $\frac{(\ln x)^2}{2}\big|_2^{+\infty} = +\infty$ nên chuỗi phân kỳ.`,
            tex`Tích phân hội tụ nên chuỗi hội tụ.`
          ],
          correctIndex: 0,
          explanation: tex`Hàm $f(x) = \frac{1}{x \ln x}$ liên tục, dương và giảm trên $[2, +\infty)$. Đặt $t = \ln x \implies dt = \frac{dx}{x}$, ta có $\int_2^{+\infty} \frac{dx}{x \ln x} = \int_{\ln 2}^{+\infty} \frac{dt}{t} = \ln t\big|_{\ln 2}^{+\infty} = +\infty$ (phân kỳ). Theo tiêu chuẩn tích phân, chuỗi $\sum_{n=2}^{\infty} \frac{1}{n \ln n}$ **phân kỳ**!`
        }
      ]
    },

    // ==================== 3. CHUỖI ĐAN DẤU (LEIBNIZ), HỘI TỤ TUYỆT ĐỐI & BÁN HỘI TỤ ====================
    {
      id: 'tcc2-ch6-leibniz-alternating-abs',
      kind: 'main',
      courseId: 'tcc2',
      chapterId: 'tcc2-ch6-series',
      order: 3,
      title: 'Chuỗi đan dấu (Tiêu chuẩn Leibniz), Hội tụ Tuyệt đối & Bán hội tụ',
      shortTitle: 'Leibniz, HT tuyệt đối & Bán HT',
      universityTopic: 'Toán cao cấp 2 — Chuỗi số, Chuỗi lũy thừa & Chuỗi Fourier',
      level: 'trung-binh',
      formulaLatex: tex`\begin{aligned} &\text{Tiêu chuẩn Leibniz cho } \sum_{n=1}^{\infty} (-1)^{n-1} a_n \;(a_n > 0): \quad \begin{cases} (1)\; \text{Dãy } \{a_n\} \text{ ĐƠN ĐIỆU GIẢM } (a_{n+1} \le a_n) \\ (2)\; \lim_{n \to \infty} a_n = 0 \end{cases} \implies \text{Chuỗi HỘI TỤ } (|S| \le a_1) \\ &\text{Phân loại chuỗi dấu bất kỳ } \sum u_n: \quad \begin{cases} \sum |u_n| \text{ hội tụ } \implies \sum u_n \text{ HỘI TỤ TUYỆT ĐỐI (kéo theo hội tụ)} \\ \sum u_n \text{ hội tụ nhưng } \sum |u_n| \text{ phân kỳ } \implies \sum u_n \text{ BÁN HỘI TỤ (hội tụ có điều kiện)} \end{cases} \end{aligned}`,
      conditionsLatex: tex`\text{Trong tiêu chuẩn Leibniz, phần độ lớn } a_n > 0 \text{ BẮT BUỘC phải giảm dần (ít nhất từ một chỉ số } n_0 \text{ trở đi) VÀ tiến về } 0`,
      plainLanguage: tex`Với chuỗi số dương, các bước chân chỉ tiến về một phía nên rất dễ đi tuốt ra $+\infty$. Nhưng với **Chuỗi đan dấu** $a_1 - a_2 + a_3 - a_4 + \dots$, bạn bước tiến $a_1$, rồi lùi lại $a_2$, rồi tiến $a_3$, lùi $a_4$... **Định lý Leibniz** nói rằng: chỉ cần mỗi bước sau ngắn hơn bước trước ($a_n$ giảm dần) và độ dài bước chân nhỏ dần về $0$ ($a_n \to 0$), thì chắc chắn bạn sẽ chụm lại tại một điểm đích cố định (**Hội tụ**)! Nhờ sự bù trừ âm-dương này, có những chuỗi như $1 - \frac{1}{2} + \frac{1}{3} - \frac{1}{4} + \dots$ hội tụ (về $\ln 2$), dù khi bẻ hết dấu trừ thành dấu cộng ($\sum \frac{1}{n}$) thì nó lại phân kỳ — trạng thái "sống nhờ đan dấu" đó gọi là **BÁN HỘI TỤ**; còn nếu bẻ hết thành dấu cộng ($\sum |u_n|$) mà vẫn hội tụ khỏe re thì gọi là **HỘI TỤ TUYỆT ĐỐI**!`,
      miniExampleLatex: tex`\sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{n}: \quad \sum \left|\frac{(-1)^{n-1}}{n}\right| = \sum \frac{1}{n} \text{ phân kỳ, nhưng } a_n = \frac{1}{n} \searrow 0 \text{ (Leibniz)} \implies \text{Bán hội tụ!}`,
      miniExampleNote: tex`Chuỗi điều hòa đan dấu $\sum \frac{(-1)^{n-1}}{n}$ là gương mặt đại diện kinh điển nhất của chuỗi bán hội tụ.`,
      variants: [
        {
          title: 'Quy trình 2 bước chuẩn để phân loại chuỗi dấu bất kỳ ∑ u_n',
          latex: tex`\text{Bước 1: Xét chuỗi trị tuyệt đối } \sum |u_n|. \begin{cases} \text{Nếu } \sum |u_n| \text{ hội tụ } \implies \text{DỪNG NGAY: kết luận } \sum u_n \text{ Hội tụ tuyệt đối!} \\ \text{Nếu } \sum |u_n| \text{ phân kỳ } \implies \text{Qua Bước 2: dùng Leibniz / ĐK cần xét } \sum u_n \text{ để xem Bán HT hay Phân kỳ} \end{cases}`,
          note: tex`Luôn xét $\sum |u_n|$ TRƯỚC TIÊN! Nếu $\sum |u_n|$ hội tụ là xong luôn cả bài không cần chứng minh hàm giảm Leibniz nữa!`
        },
        {
          title: 'Cách chứng minh dãy a_n đơn điệu giảm nhanh bằng đạo hàm hàm f(x)',
          latex: tex`\text{Xét } f(x) \text{ với } f(n) = a_n: \quad f'(x) \le 0 \;\forall x \ge x_0 \implies a_{n+1} \le a_n \;\forall n \ge n_0`,
          note: tex`Khi $a_n$ là phân thức đơn giản kiểu $\frac{1}{2n+1}$ thì so sánh mẫu $2(n+1)+1 > 2n+1$ là xong; còn khi cả tử và mẫu đều có $n$ (như $\frac{\ln n}{n}$ hay $\frac{n}{n^2+1}$), tính đạo hàm $f'(x) < 0$ là cách nhanh và chặt chẽ nhất!`
        },
        {
          title: 'Đánh giá sai số phần dư của chuỗi Leibniz',
          latex: tex`|R_n| = |S - S_n| \le a_{n+1}`,
          note: tex`Sai số khi xấp xỉ tổng chuỗi Leibniz bằng tổng riêng $n$ số hạng đầu không vượt quá độ lớn của số hạng đầu tiên bị bỏ đi $a_{n+1}$.`
        }
      ],
      patternRecognition: [
        tex`Có nhân tử đổi dấu $(-1)^n$, $(-1)^{n-1}$, $(-1)^{n+1}$ hoặc $\cos(n\pi) = (-1)^n$ trong số hạng tổng quát.`,
        tex`Đề bài hỏi rõ: "Chuỗi đã cho hội tụ tuyệt đối, bán hội tụ hay phân kỳ?" (đặc biệt luôn xuất hiện ở bước **kiểm tra 2 đầu mút miền hội tụ chuỗi lũy thừa**!).`,
        tex`Chuỗi có $\sin n$ hoặc $\cos n$ trên tử đi kèm mẫu số bậc cao như $\sum \frac{\sin n}{n^2}$: không phải chuỗi đan dấu đều, hãy lấy trị tuyệt đối $|\frac{\sin n}{n^2}| \le \frac{1}{n^2}$ để chứng minh **Hội tụ tuyệt đối**!`
      ],
      patternKeywords: ['chuoi dan dau', 'tieu chuan Leibniz', 'hoi tu tuyet doi', 'ban hoi tu', 'hoi tu co dieu kien', '(-1)^n'],
      examTips: [
        tex`**Tuyệt chiêu tiết kiệm thời gian tại đầu mút chuỗi lũy thừa:** Khi gặp $\sum \frac{(-1)^n}{n^2}$, ĐỪNG ngồi dùng Leibniz! Chỉ cần gắn trị tuyệt đối $\sum \left|\frac{(-1)^n}{n^2}\right| = \sum \frac{1}{n^2}$ (Riemann $\alpha = 2 > 1$ hội tụ) $\implies$ chuỗi **Hội tụ tuyệt đối** (nên hiển nhiên hội tụ) trong đúng 1 dòng! Chỉ dùng Leibniz khi bậc mẫu $0 < \alpha \le 1$ (như $\sum \frac{(-1)^n}{\sqrt{n}}$)!`,
        tex`Cẩn thận khi $\sum |u_n|$ phân kỳ do D'Alembert $D > 1$ hoặc Cauchy $C > 1$: Lúc đó $\lim |u_n| = +\infty \implies \lim u_n \ne 0$, nên bản thân chuỗi $\sum u_n$ cũng **PHÂN KỲ ngay theo Điều kiện cần** (chứ không phải bán hội tụ đâu nhé!).`,
        tex`**CẤM TUYỆT ĐỐI** dùng VCB tương đương trực tiếp trên chuỗi đan dấu (ví dụ viết $\frac{(-1)^n}{\sqrt{n} + (-1)^n} \sim \frac{(-1)^n}{\sqrt{n}}$ là SAI NẶNG — chuỗi vế trái phân kỳ trong khi vế phải hội tụ!). Tương đương chỉ được dùng cho chuỗi dương $\sum |u_n|$!`
      ],
      classicMistakes: [
        tex`Kiểm tra Leibniz chỉ mới tính $\lim_{n\to\infty} a_n = 0$ mà QUÊN chứng minh dãy $\{a_n\}$ giảm ($a_{n+1} \le a_n$)! Thiếu tính giảm thì chuỗi vẫn có thể phân kỳ và bài thi bị trừ nửa số điểm!`,
        tex`Đem cả cục $(-1)^n$ bỏ vào tính $\lim \frac{u_{n+1}}{u_n}$ của D'Alembert hay xét tính giảm của Leibniz! Nhớ kỹ: trong Leibniz, $a_n = |u_n| > 0$ là **phần dương sau khi đã tách $(-1)^n$ ra riêng**!`,
        tex`Thấy $\sum |u_n|$ phân kỳ liền vội vàng kết luận "Vậy $\sum u_n$ phân kỳ" — SAI! $\sum |u_n|$ phân kỳ thì $\sum u_n$ vẫn có thể **Bán hội tụ** nhờ tiêu chuẩn Leibniz!`
      ],
      prerequisiteIds: ['pre-alg-abs-value', 'pre-deriv-rules', 'pre-lim-infinity-rules', 'pre-pow-zero-neg-frac'],
      relatedFormulaIds: ['tcc2-ch6-positive-comparison-riemann', 'tcc2-ch6-power-series-radius-domain'],
      workedExamples: [
        {
          id: 'tcc2-ch6-ex-semi-convergent-leibniz',
          difficulty: 'trung-binh',
          title: 'Phân loại Hội tụ tuyệt đối / Bán hội tụ cho chuỗi đan dấu đầy đủ 2 bước',
          problemStatement: tex`Xét xem chuỗi số đan dấu sau đây hội tụ tuyệt đối, bán hội tụ hay phân kỳ:`,
          problemLatex: tex`\sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{\sqrt{n + 2}}`,
          goalSummary: tex`Bước 1: Lấy trị tuyệt đối xét chuỗi số dương $\sum |u_n| = \sum \frac{1}{\sqrt{n+2}}$ (phân kỳ do Riemann $\alpha = \frac{1}{2} \le 1$). Bước 2: Dùng tiêu chuẩn Leibniz kiểm tra đủ 2 điều kiện ($a_n > 0$ giảm và $a_n \to 0$) để kết luận chuỗi Bán hội tụ.`,
          finalAnswerLatex: tex`\text{Chuỗi bán hội tụ (hội tụ theo Leibniz nhưng không hội tụ tuyệt đối)}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Lấy giá trị tuyệt đối của số hạng tổng quát để xét Hội tụ tuyệt đối trước',
              actionTag: 'Xét chuỗi trị tuyệt đối',
              latex: tex`u_n = \frac{(-1)^{n-1}}{\sqrt{n + 2}} \implies |u_n| = \left|\frac{\hlT{(-1)^{n-1}}}{\sqrt{n + 2}}\right| = \hlR{\frac{1}{\sqrt{n + 2}}} > 0 \quad (\forall n \ge 1)`,
              transitionLabel: 'Đề bài xuất phát & lấy |u_n| khử dấu (-1)^(n-1)',
              explanation: tex`Theo quy trình chuẩn phân loại chuỗi dấu bất kỳ, đầu tiên ta xét chuỗi các giá trị tuyệt đối $\sum_{n=1}^{\infty} |u_n|$. Vì $|(-1)^{n-1}| = 1$ và $\sqrt{n + 2} > 0$, ta có $|u_n| = \frac{1}{\sqrt{n + 2}} > 0$.`,
              narrationText: 'Bước 1. Trước hết ta xét chuỗi các giá trị tuyệt đối. Vì trị tuyệt đối của âm 1 mũ n trừ 1 luôn bằng 1 và mẫu số dương, nên trị tuyệt đối của u n bằng 1 chia căn bậc hai của n cộng 2.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch6-leibniz-alternating-abs',
                  role: 'primary',
                  whyUsed: 'Thiết lập chuỗi trị tuyệt đối sum |u_n| để kiểm tra tính hội tụ tuyệt đối.',
                  mappings: [
                    { symbolLatex: tex`|u_n|`, expressionLatex: tex`\frac{1}{\sqrt{n + 2}}`, note: 'Độ lớn dương của số hạng thứ n' }
                  ]
                },
                {
                  formulaId: 'pre-alg-abs-value',
                  role: 'prerequisite',
                  whyUsed: 'Tính chất giá trị tuyệt đối |(-1)^(n-1)| = 1.',
                  mappings: [
                    { symbolLatex: tex`|\pm 1|`, expressionLatex: tex`1`, note: 'Khử hoàn toàn dấu đan xen' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đề hỏi phân loại "hội tụ tuyệt đối / bán hội tụ / phân kỳ".`,
                whyThisStep: tex`Chuỗi $\sum |u_n|$ là chuỗi số dương nên ta được phép dùng toàn bộ kho vũ khí So sánh & Riemann của bài 1!`,
                pitfallToAvoid: tex`Khi đã lấy trị tuyệt đối $|u_n|$, dấu $(-1)^{n-1}$ phải biến mất hoàn toàn thành $+1$!`
              }
            },
            {
              stepIndex: 2,
              title: 'Dùng so sánh tương đương với chuỗi Riemann chứng minh ∑ |u_n| phân kỳ',
              actionTag: 'Xét ∑ |u_n| phân kỳ',
              latex: tex`|u_n| = \frac{1}{\sqrt{\hlT{n} + \hlC{2}}} \sim \frac{1}{\sqrt{n}} = \hlA{\frac{1}{n^{1/2}}} \;(n \to \infty); \quad \alpha = \hlA{\frac{1}{2} \le 1} \implies \sum_{n=1}^{\infty} |u_n| \text{ \hlR{PHÂN KỲ}}`,
              transitionLabel: 'So sánh tương đương với chuỗi Riemann α = 1/2 ≤ 1',
              explanation: tex`Vì $|u_n| > 0$, khi $n \to \infty$ ta có $|u_n| \sim \frac{1}{\sqrt{n}} = \frac{1}{n^{1/2}}$. Chuỗi Riemann $\sum \frac{1}{n^{1/2}}$ có $\alpha = \frac{1}{2} \le 1$ nên phân kỳ, kéo theo chuỗi $\sum |u_n|$ phân kỳ (nghĩa là chuỗi đã cho KHÔNG hội tụ tuyệt đối!).`,
              narrationText: 'Bước 2. Khi n tiến ra vô cực, chuỗi dương trị tuyệt đối u n tương đương với 1 chia căn n, tức là 1 chia n mũ 1 phần 2. Vì chuỗi Riemann có số mũ alpha bằng 1 phần 2 nhỏ hơn hoặc bằng 1 nên phân kỳ, suy ra chuỗi tổng trị tuyệt đối u n phân kỳ.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch6-positive-comparison-riemann',
                  role: 'related',
                  whyUsed: 'Dùng tiêu chuẩn so sánh tương đương với chuỗi Riemann cho chuỗi dương sum |u_n|.',
                  mappings: [
                    { symbolLatex: tex`\alpha \le 1`, expressionLatex: tex`\alpha = \frac{1}{2} \le 1 \implies \text{Phân kỳ}`, note: 'Chuỗi trị tuyệt đối phân kỳ' }
                  ]
                },
                {
                  formulaId: 'pre-pow-zero-neg-frac',
                  role: 'prerequisite',
                  whyUsed: 'Đổi căn bậc hai sqrt(n) thành n^(1/2).',
                  mappings: [
                    { symbolLatex: tex`\sqrt{n}`, expressionLatex: tex`n^{1/2}`, note: 'Xác định số mũ alpha = 1/2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Chuỗi $\sum |u_n|$ phân kỳ mới chỉ loại bỏ khả năng "Hội tụ tuyệt đối", CHƯA kết luận xong bài toán!`,
                whyThisStep: tex`Chuyển sang Bước 2 lớn: Xét trực tiếp chuỗi đan dấu $\sum u_n$ bằng tiêu chuẩn Leibniz xem nó Bán hội tụ hay Phân kỳ.`,
                pitfallToAvoid: tex`Tuyệt đối không dừng bài tại đây và phán chuỗi ban đầu phân kỳ!`
              }
            },
            {
              stepIndex: 3,
              title: 'Tách dạng chuẩn chuỗi đan dấu Leibniz và xác định dãy dương a_n',
              actionTag: 'Tách dãy dương a_n',
              latex: tex`\sum_{n=1}^{\infty} u_n = \sum_{n=1}^{\infty} (-1)^{n-1} \hlA{a_n} \quad \text{với} \quad \hlA{a_n = \frac{1}{\sqrt{n + 2}} > 0} \;\;(\forall n \ge 1)`,
              transitionLabel: 'Viết chuỗi dưới dạng đan dấu (-1)^(n-1) · a_n',
              explanation: tex`Tách riêng phần dấu $(-1)^{n-1}$ và phần độ lớn dương $a_n = \frac{1}{\sqrt{n + 2}} > 0$. Bây giờ ta kiểm tra lần lượt 2 điều kiện của định lý Leibniz trên dãy $\{a_n\}$.`,
              narrationText: 'Bước 3. Xét trực tiếp chuỗi đan dấu ban đầu với phần dương a n bằng 1 chia căn bậc hai của n cộng 2. Ta tiến hành kiểm tra hai điều kiện của tiêu chuẩn Leibniz cho dãy a n.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch6-leibniz-alternating-abs',
                  role: 'primary',
                  whyUsed: 'Đưa chuỗi về dạng chuẩn của định lý Leibniz sum (-1)^(n-1) a_n với a_n > 0.',
                  mappings: [
                    { symbolLatex: tex`a_n`, expressionLatex: tex`\frac{1}{\sqrt{n + 2}}`, note: 'Dãy số dương cần kiểm tra tính giảm và giới hạn 0' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dãy $a_n$ chính là $|u_n|$ vừa viết ở bước 1 (hoàn toàn không chứa $(-1)^{n-1}$!).`,
                whyThisStep: tex`Tách bạch rõ đối tượng $a_n$ để kiểm tra 2 điều kiện Leibniz không bị rối dấu.`,
                pitfallToAvoid: tex`Đừng gộp $(-1)^{n-1}$ vào trong $a_n$ (nếu có $(-1)^{n-1}$ thì dãy nhảy lên nhảy xuống âm dương không bao giờ đơn điệu giảm được!).`
              }
            },
            {
              stepIndex: 4,
              title: 'Kiểm tra Điều kiện Leibniz (1): Chứng minh dãy {a_n} đơn điệu giảm',
              actionTag: 'Chứng minh a_n giảm',
              latex: tex`\forall n \ge 1:\; n + 3 > n + 2 > 0 \implies \sqrt{n + 3} > \sqrt{n + 2} > 0 \implies \hlT{\frac{1}{\sqrt{n + 3}}} < \hlT{\frac{1}{\sqrt{n + 2}}} \iff \hlR{a_{n+1} < a_n}`,
              transitionLabel: 'So sánh mẫu số của a_{n+1} và a_n',
              explanation: tex`Ta có $a_{n+1} = \frac{1}{\sqrt{(n+1)+2}} = \frac{1}{\sqrt{n+3}}$. Vì $n + 3 > n + 2 > 0$, lấy căn bậc hai vẫn giữ chiều $\sqrt{n + 3} > \sqrt{n + 2} > 0$; khi lấy nghịch đảo hai số dương thì bất đẳng thức đổi chiều thành $\frac{1}{\sqrt{n + 3}} < \frac{1}{\sqrt{n + 2}}$, tức $a_{n+1} < a_n\;\forall n \ge 1$. Vậy dãy $\{a_n\}$ đơn điệu giảm!`,
              narrationText: 'Bước 4. Kiểm tra điều kiện thứ nhất của Leibniz: với mọi n lớn hơn hoặc bằng 1, vì n cộng 3 lớn hơn n cộng 2 nên căn của n cộng 3 lớn hơn căn của n cộng 2. Lấy nghịch đảo hai vế dương làm đổi chiều bất đẳng thức, suy ra a n cộng 1 nhỏ hơn a n, vậy dãy a n đơn điệu giảm.',
              durationMs: 4900,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch6-leibniz-alternating-abs',
                  role: 'primary',
                  whyUsed: 'Kiểm tra điều kiện đơn điệu giảm (1) của tiêu chuẩn Leibniz.',
                  mappings: [
                    { symbolLatex: tex`a_{n+1} \le a_n`, expressionLatex: tex`\frac{1}{\sqrt{n+3}} < \frac{1}{\sqrt{n+2}}`, note: 'Dãy a_n giảm nghiêm ngặt' }
                  ]
                },
                {
                  formulaId: 'pre-eq-linear-ineq',
                  role: 'prerequisite',
                  whyUsed: 'Tính chất nghịch đảo hai số dương: 0 < A < B suy ra 1/A > 1/B.',
                  mappings: [
                    { symbolLatex: tex`0 < A < B \implies \frac{1}{B} < \frac{1}{A}`, expressionLatex: tex`\frac{1}{\sqrt{n+3}} < \frac{1}{\sqrt{n+2}}`, note: 'Mẫu lớn hơn thì phân số dương nhỏ hơn' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tử số là hằng số $1$, biến $n$ chỉ nằm ở mẫu và tăng dần.`,
                whyThisStep: tex`Chứng minh trực tiếp bằng so sánh mẫu số trong 1 dòng, không cần đạo hàm cầu kỳ.`,
                pitfallToAvoid: tex`Nếu cả tử và mẫu đều chứa $n$ (ví dụ $a_n = \frac{\sqrt{n}}{n + 2}$), không so sánh trực tiếp mẫu được thì hãy xét hàm $f(x) = \frac{\sqrt{x}}{x + 2}$ và chỉ ra $f'(x) < 0$ với $x > 2$!`
              }
            },
            {
              stepIndex: 5,
              title: 'Kiểm tra Điều kiện Leibniz (2): Tính giới hạn lim a_n = 0',
              actionTag: 'Kiểm tra lim a_n = 0',
              latex: tex`\lim_{n \to \infty} a_n = \lim_{n \to \infty} \frac{1}{\hlT{\sqrt{n + 2}}} = \frac{1}{+\infty} = \hlR{0} \implies \sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{\sqrt{n + 2}} \text{ \hlR{HỘI TỤ theo tiêu chuẩn Leibniz}}`,
              transitionLabel: 'Tính giới hạn a_n → 0 và áp dụng định lý Leibniz',
              explanation: tex`Khi $n \to \infty$ thì $\sqrt{n + 2} \to +\infty$, nên $\lim_{n\to\infty} a_n = 0$. Thỏa mãn trọn vẹn cả 2 điều kiện (đơn điệu giảm và tiến về $0$) của tiêu chuẩn Leibniz, vậy chuỗi đan dấu $\sum u_n$ hội tụ!`,
              narrationText: 'Bước 5. Kiểm tra điều kiện thứ hai của Leibniz: khi n tiến ra vô cực thì căn của n cộng 2 tiến ra dương vô cực, do đó giới hạn của a n bằng 0. Thỏa mãn đủ cả hai điều kiện của định lý Leibniz nên chuỗi đan dấu đã cho hội tụ.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-lim-infinity-rules',
                  role: 'prerequisite',
                  whyUsed: 'Tính giới hạn 1 / sqrt(n + 2) = 0 khi n -> infinity.',
                  mappings: [
                    { symbolLatex: tex`\frac{1}{+\infty}`, expressionLatex: tex`0`, note: 'Hằng số chia vô cực bằng 0' }
                  ]
                },
                {
                  formulaId: 'tcc2-ch6-leibniz-alternating-abs',
                  role: 'primary',
                  whyUsed: 'Đủ hai điều kiện (a_n giảm và lim a_n = 0) suy ra chuỗi đan dấu hội tụ.',
                  mappings: [
                    { symbolLatex: tex`a_n \searrow 0`, expressionLatex: tex`\sum (-1)^{n-1}a_n \text{ hội tụ}`, note: 'Kết luận của tiêu chuẩn Leibniz' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cả hai dấu tick (1) giảm, (2) tiến về $0$ đều đã hoàn thành.`,
                whyThisStep: tex`Xác nhận bản thân chuỗi $\sum u_n$ hội tụ dù chuỗi trị tuyệt đối $\sum |u_n|$ phân kỳ.`,
                pitfallToAvoid: tex`Đừng dừng ở chữ "Hội tụ" chung chung khi đề bài hỏi phân loại "Hội tụ tuyệt đối hay Bán hội tụ" — cần chốt thêm bước định danh cuối cùng!`
              }
            },
            {
              stepIndex: 6,
              title: 'Tổng hợp hai kết quả để kết luận chuỗi BÁN HỘI TỤ',
              actionTag: 'Kết luận Bán hội tụ',
              latex: tex`\begin{cases} \displaystyle\sum_{n=1}^{\infty} u_n \text{ \hlA{HỘI TỤ} (theo Leibniz)} \\ \displaystyle\sum_{n=1}^{\infty} |u_n| \text{ \hlA{PHÂN KỲ} (Riemann } \alpha = \frac{1}{2} \le 1\text{)} \end{cases} \implies \text{Chuỗi đã cho \hlR{BÁN HỘI TỤ} (hội tụ có điều kiện)}`,
              transitionLabel: 'Ghép kết quả Bước 2 và Bước 5 theo định nghĩa bán hội tụ',
              explanation: tex`Theo đúng định nghĩa: bản thân chuỗi $\sum u_n$ hội tụ nhưng chuỗi các giá trị tuyệt đối $\sum |u_n|$ phân kỳ, nên chuỗi đã cho là chuỗi **bán hội tụ** (hay hội tụ có điều kiện).`,
              narrationText: 'Bước 6. Tổng hợp lại: bản thân chuỗi tổng u n hội tụ theo tiêu chuẩn Leibniz, nhưng chuỗi trị tuyệt đối tổng trị tuyệt đối u n lại phân kỳ. Theo định nghĩa, ta kết luận chuỗi đã cho bán hội tụ.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch6-leibniz-alternating-abs',
                  role: 'primary',
                  whyUsed: 'Định nghĩa chuỗi bán hội tụ (sum u_n hội tụ nhưng sum |u_n| phân kỳ).',
                  mappings: [
                    { symbolLatex: tex`\sum u_n \text{ HT},\; \sum |u_n| \text{ PK}`, expressionLatex: tex`\text{Bán hội tụ}`, note: 'Phân loại chính xác' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mối liên hệ đối lập: $\sum u_n$ Hội tụ $\leftrightarrow$ $\sum |u_n|$ Phân kỳ.`,
                whyThisStep: tex`Hoàn tất bài toán phân loại với điểm tuyệt đối.`,
                pitfallToAvoid: tex`Ghi nhớ quy luật nhanh cho họ $\sum \frac{(-1)^n}{n^\alpha}$: Nếu $\alpha > 1 \implies$ **Hội tụ tuyệt đối**; nếu $0 < \alpha \le 1 \implies$ **Bán hội tụ**; nếu $\alpha \le 0 \implies$ **Phân kỳ**!`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc2-ch6-q-leibniz-1',
          question: tex`Chuỗi số $\sum_{n=1}^{\infty} \frac{(-1)^n}{n\sqrt{n}}$ thuộc loại nào dưới đây?`,
          options: [
            tex`Hội tụ tuyệt đối`,
            tex`Bán hội tụ`,
            tex`Phân kỳ`,
            tex`Không hội tụ cũng không phân kỳ`
          ],
          correctIndex: 0,
          explanation: tex`Xét chuỗi các giá trị tuyệt đối: $\sum_{n=1}^{\infty} \left|\frac{(-1)^n}{n\sqrt{n}}\right| = \sum_{n=1}^{\infty} \frac{1}{n^{3/2}}$. Đây là chuỗi Riemann có số mũ $\alpha = \frac{3}{2} > 1$ nên hội tụ! Vì $\sum |u_n|$ hội tụ nên chuỗi đã cho **Hội tụ tuyệt đối**.`
        },
        {
          id: 'tcc2-ch6-q-leibniz-2',
          question: tex`Khẳng định nào sau đây là ĐÚNG về chuỗi số $\sum_{n=1}^{\infty} \frac{\cos n}{n^2 + 1}$?`,
          options: [
            tex`Chuỗi hội tụ tuyệt đối (và do đó hội tụ) vì $\left|\frac{\cos n}{n^2 + 1}\right| \le \frac{1}{n^2}$ mà $\sum \frac{1}{n^2}$ hội tụ.`,
            tex`Chuỗi hội tụ theo tiêu chuẩn Leibniz vì $\cos n$ đan dấu.`,
            tex`Chuỗi phân kỳ vì $\lim_{n \to \infty} \cos n$ không tồn tại.`,
            tex`Chuỗi bán hội tụ.`
          ],
          correctIndex: 0,
          explanation: tex`Chú ý $\cos n$ ($n$ radian) đổi dấu thất thường chứ KHÔNG đan dấu đều $(-1)^n$ nên không dùng Leibniz được! Tuy nhiên, lấy trị tuyệt đối ta có $0 \le \left|\frac{\cos n}{n^2 + 1}\right| \le \frac{1}{n^2 + 1} < \frac{1}{n^2}$. Vì chuỗi Riemann $\sum \frac{1}{n^2}$ ($\alpha = 2 > 1$) hội tụ, theo tiêu chuẩn so sánh bất đẳng thức thì $\sum |u_n|$ hội tụ, suy ra chuỗi đã cho **Hội tụ tuyệt đối** (và do đó hội tụ)!`
        }
      ]
    },

    // ==================== 4. CHUỖI LŨY THỪA: BÁN KÍNH & MIỀN HỘI TỤ ====================
    {
      id: 'tcc2-ch6-power-series-radius-domain',
      kind: 'main',
      courseId: 'tcc2',
      chapterId: 'tcc2-ch6-series',
      order: 4,
      title: 'Chuỗi lũy thừa: Tìm Bán kính hội tụ R và Miền hội tụ (kiểm tra 2 đầu mút!)',
      shortTitle: 'Chuỗi lũy thừa: Bán kính R & Miền HT',
      universityTopic: 'Toán cao cấp 2 — Chuỗi số, Chuỗi lũy thừa & Chuỗi Fourier',
      level: 'trung-binh',
      formulaLatex: tex`\sum_{n=0}^{\infty} a_n (x - x_0)^n: \quad \rho = \lim_{n \to \infty} \left|\frac{a_{n+1}}{a_n}\right| \text{ hoặc } \rho = \lim_{n \to \infty} \sqrt[n]{|a_n|} \implies R = \begin{cases} \dfrac{1}{\rho} & (0 < \rho < +\infty) \\ +\infty & (\rho = 0) \\ 0 & (\rho = +\infty) \end{cases}`,
      conditionsLatex: tex`\text{Khoảng hội tụ mở là } (x_0 - R,\; x_0 + R). \text{ Muốn tìm MIỀN HỘI TỤ } \mathcal{D}, \text{ BẮT BUỘC phải thay riêng } x = x_0 - R \text{ và } x = x_0 + R \text{ để xét 2 chuỗi số tại 2 đầu mút!}`,
      plainLanguage: tex`Chuỗi lũy thừa $\sum a_n (x - x_0)^n$ là một "đa thức dài vô tận" có tâm đặt tại $x_0$. **Định lý Abel** cho thấy miền sống của nó cực kỳ đối xứng và trật tự như vùng phủ sóng Wi-Fi phát ra từ tâm $x_0$ với **Bán kính phủ sóng $R$**:
- Mọi điểm nằm **bên trong** vòng tròn bán kính $R$, tức $|x - x_0| < R \iff x \in (x_0 - R, x_0 + R)$, sóng đều căng đét (**Hội tụ tuyệt đối**).
- Mọi điểm nằm **bên ngoài**, tức $|x - x_0| > R$, đều mất sóng hoàn toàn (**Phân kỳ**).
- Riêng **2 điểm biên giới** (2 đầu mút $x = x_0 - R$ và $x = x_0 + R$) là vùng chập chờn: bạn BẮT BUỘC phải xách từng giá trị đầu mút đó thay trực tiếp vào chữ $x$ trong đề bài, biến nó về 2 bài chuỗi số thường rồi dùng Riemann / Leibniz để chốt xem dùng ngoặc vuông "$[$" (lấy đầu mút) hay ngoặc tròn "$($" (bỏ đầu mút)!`,
      miniExampleLatex: tex`\sum_{n=1}^\infty \frac{x^n}{n}: \; \rho = \lim \frac{n}{n+1} = 1 \implies R = 1;\; x = 1 \to \sum \frac{1}{n} \text{ (PK)},\; x = -1 \to \sum \frac{(-1)^n}{n} \text{ (HT Leibniz)} \implies \mathcal{D} = [-1, 1)`,
      miniExampleNote: tex`Cùng bán kính $R = 1$, đầu mút trái $x = -1$ hội tụ (ngoặc vuông "$[$") còn đầu mút phải $x = 1$ phân kỳ (ngoặc tròn "$)$").`,
      variants: [
        {
          title: 'Chuỗi khuyết bậc hoặc mũ tổng quát ∑ a_n [u(x)]^n (Dùng trực tiếp D\'Alembert / Cauchy lên cả U_n(x)!) ',
          latex: tex`U_n(x) = a_n\big[u(x)\big]^n \text{ (vd } x^{2n}, (2x-1)^n\text{)} \implies \text{Giải trực tiếp } \lim_{n \to \infty} \left|\frac{U_{n+1}(x)}{U_n(x)}\right| < 1 \text{ hoặc } \lim_{n \to \infty} \sqrt[n]{|U_n(x)|} < 1`,
          note: tex`**Bí kíp phòng thi chống sai 100%:** Khi gặp $x^{2n}$ hay $(3x - 2)^n$, ĐỪNG dùng công thức $\rho = \lim |a_{n+1}/a_n|$ rất dễ tính sai bán kính $R$! Cứ gộp cả chữ $x$ vào $U_n(x)$ rồi giải thẳng bất phương trình $\lim |U_{n+1}(x)/U_n(x)| < 1$ sẽ ra ngay khoảng hội tụ chính xác tuyệt đối!`
        },
        {
          title: 'Hai trường hợp cực đoan của bán kính hội tụ (R = +∞ và R = 0)',
          latex: tex`\begin{cases} \rho = 0 \implies R = +\infty \implies \text{Miền hội tụ là toàn trục thực } \mathcal{D} = (-\infty, +\infty) = \mathbb{R} \text{ (không có đầu mút để xét!)} \\ \rho = +\infty \implies R = 0 \implies \text{Chuỗi chỉ hội tụ tại duy nhất 1 điểm tâm } \mathcal{D} = \{x_0\} \end{cases}`,
          note: tex`Ví dụ: $\sum \frac{x^n}{n!}$ có $\rho = \lim \frac{1}{n+1} = 0 \implies R = +\infty, \mathcal{D} = \mathbb{R}$; còn $\sum n!\,(x - 2)^n$ có $\rho = +\infty \implies R = 0, \mathcal{D} = \{2\}$.`
        },
        {
          title: 'Đạo hàm và Tích phân từng số hạng của chuỗi lũy thừa trên khoảng hội tụ',
          latex: tex`S(x) = \sum_{n=0}^{\infty} a_n x^n \;(|x| < R) \implies S'(x) = \sum_{n=1}^{\infty} n a_n x^{n-1}, \quad \int_0^x S(t)\,dt = \sum_{n=0}^{\infty} \frac{a_n}{n+1} x^{n+1} \text{ (cùng bán kính } R\text{!)}`,
          note: tex`Đạo hàm hoặc lấy tích phân từng số hạng giữ nguyên bán kính hội tụ $R$ (chỉ có thể thay đổi tính hội tụ tại 2 đầu mút), là tuyệt chiêu số 1 để tính tổng của chuỗi lũy thừa!`
        }
      ],
      patternRecognition: [
        tex`Chuỗi có chứa biến số $x$ nằm ở cơ số lũy thừa mũ $n$: $\sum a_n x^n$, $\sum a_n (x - x_0)^n$, $\sum a_n (ax + b)^n$ hoặc $\sum a_n x^{2n}$.`,
        tex`Đề bài yêu cầu: "Tìm bán kính hội tụ và miền hội tụ của chuỗi lũy thừa".`,
        tex`Đề bài yêu cầu tính tổng của chuỗi số/chuỗi hàm dạng $\sum n x^{n-1}$ hoặc $\sum \frac{x^{n+1}}{n+1}$ (dùng đạo hàm/tích phân từng số hạng từ chuỗi cấp số nhân $\sum x^n = \frac{1}{1-x}$).`
      ],
      patternKeywords: ['chuoi luy thua', 'ban kinh hoi tu R', 'mien hoi tu', 'kiem tra hai dau mut', 'dinh ly Abel'],
      examTips: [
        tex`**Phân biệt 2 từ khóa ăn điểm:** Nếu đề chỉ hỏi **"Khoảng hội tụ"** thì chỉ cần trả lời khoảng mở $(x_0 - R, x_0 + R)$; nhưng 95% đề thi hỏi **"Miền hội tụ"** — BẮT BUỘC phải xét riêng cả 2 đầu mút $x = x_0 - R$ và $x = x_0 + R$ (bỏ bước xét 2 đầu mút sẽ mất ngay $50\%$ số điểm của câu!).`,
        tex`**Chống lộn công thức $R$ và $\rho$:** Công thức $R = \frac{1}{\rho} = \lim_{n\to\infty} \left|\frac{a_n}{a_{n+1}}\right|$ có **$a_n$ Ở TRÊN TỬ, $a_{n+1}$ Ở DƯỚI MẪU** (ngược với D'Alembert)! Nếu sợ lộn, cứ tính $\rho = \lim \left|\frac{a_{n+1}}{a_n}\right|$ như D'Alembert quen thuộc rồi bước sau lấy nghịch đảo $R = \frac{1}{\rho}$!`,
        tex`Khi gặp hệ số kiểu $(3x - 6)^n$, hãy đặt nhân tử chung $3^n (x - 2)^n$ ngay từ đầu để thấy rõ tâm hội tụ là $x_0 = 2$ (chứ tâm không phải là $6$!), hoặc áp dụng trực tiếp D'Alembert/Cauchy lên cả cụm $|U_n(x)|$!`
      ],
      classicMistakes: [
        tex`Quên lật nghịch đảo $R = \frac{1}{\rho}$: tính ra $\rho = \lim \left|\frac{a_{n+1}}{a_n}\right| = 3$ rồi viết luôn bán kính $R = 3$ thay vì $R = \frac{1}{3}$!`,
        tex`Quên dấu giá trị tuyệt đối $|a_n|$ khi chuỗi có hệ số âm như $\sum \frac{(-1)^n}{2^n} x^n$ (bán kính $R$ luôn không âm $R \ge 0$, không bao giờ có bán kính $R = -2$!).`,
        tex`Với chuỗi $\sum \frac{x^{2n}}{4^n}$, dùng nhầm công thức $R = \frac{1}{\lim |a_{n+1}/a_n|} = 4$! Thực tế $\sqrt[n]{|U_n(x)|} = \frac{x^2}{4} < 1 \iff x^2 < 4 \iff |x| < 2$, bán kính đúng phải là $R = 2$!`
      ],
      prerequisiteIds: ['pre-alg-abs-value', 'pre-eq-linear-ineq', 'pre-pow-basic-rules', 'pre-lim-infinity-rules'],
      relatedFormulaIds: ['tcc2-ch6-dalembert-cauchy-integral', 'tcc2-ch6-leibniz-alternating-abs', 'tcc2-ch6-taylor-maclaurin'],
      workedExamples: [
        {
          id: 'tcc2-ch6-ex-power-series-full-domain',
          difficulty: 'trung-binh',
          title: 'Tìm trọn vẹn Bán kính hội tụ và Miền hội tụ (xét kỹ 2 đầu mút)',
          problemStatement: tex`Tìm bán kính hội tụ và miền hội tụ của chuỗi lũy thừa sau:`,
          problemLatex: tex`\sum_{n=1}^{\infty} \frac{(x - 3)^n}{n \cdot 2^n}`,
          goalSummary: tex`Xác định tâm $x_0 = 3$ và hệ số $a_n = \frac{1}{n \cdot 2^n}$, tính $\rho = \frac{1}{2} \implies R = 2$ để ra khoảng hội tụ mở $(1, 5)$, sau đó xét riêng hai chuỗi số tại $x = 1$ (hội tụ Leibniz) và $x = 5$ (chuỗi điều hòa phân kỳ) để chốt miền hội tụ $[1, 5)$.`,
          finalAnswerLatex: tex`R = 2, \quad \text{Miền hội tụ } \mathcal{D} = [1,\; 5)`,
          steps: [
            {
              stepIndex: 1,
              title: 'Xác định tâm hội tụ x₀ và hệ số a_n của chuỗi lũy thừa chuẩn',
              actionTag: 'Xác định x₀ và a_n',
              latex: tex`\sum_{n=1}^{\infty} \hlA{\frac{1}{n \cdot 2^n}}(x - \hlM{3})^n \implies \text{Tâm } \hlM{x_0 = 3}, \quad \text{hệ số } \hlA{a_n = \frac{1}{n \cdot 2^n}}`,
              transitionLabel: 'Đề bài xuất phát & đối chiếu dạng ∑ a_n (x - x₀)ⁿ',
              explanation: tex`Chuỗi đã ở đúng dạng chuẩn $\sum a_n (x - x_0)^n$ với tâm $x_0 = 3$ và hệ số $a_n = \frac{1}{n \cdot 2^n} > 0$.`,
              narrationText: 'Bước 1. Đối chiếu chuỗi đã cho với dạng chuẩn tổng của a n nhân mở ngoặc x trừ x không đóng ngoặc mũ n, ta xác định được tâm hội tụ x không bằng 3 và hệ số a n bằng 1 chia cho n nhân 2 mũ n.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch6-power-series-radius-domain',
                  role: 'primary',
                  whyUsed: 'Nhận diện tâm x_0 và hệ số a_n của chuỗi lũy thừa.',
                  mappings: [
                    { symbolLatex: tex`x_0`, expressionLatex: tex`3`, note: 'Tâm đối xứng của khoảng hội tụ' },
                    { symbolLatex: tex`a_n`, expressionLatex: tex`\frac{1}{n \cdot 2^n}`, note: 'Hệ số thứ n' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Số mũ của $(x - 3)$ là $n$ thuần túy và hệ số trước $x$ bên trong ngoặc bằng $1$.`,
                whyThisStep: tex`Khi đã đúng dạng chuẩn $(x - x_0)^n$, ta dùng công thức bán kính $R = \frac{1}{\rho}$ trực tiếp không sợ sai.`,
                pitfallToAvoid: tex`Chú ý dấu của tâm: $(x - 3)^n$ có tâm $x_0 = +3$; còn nếu đề cho $(x + 3)^n = (x - (-3))^n$ thì tâm là $x_0 = -3$!`
              }
            },
            {
              stepIndex: 2,
              title: 'Tính giới hạn tỷ số ρ = lim |a_{n+1} / a_n|',
              actionTag: 'Tính giới hạn ρ',
              latex: tex`\rho = \lim_{n \to \infty} \left|\frac{a_{n+1}}{a_n}\right| = \lim_{n \to \infty} \left(\frac{1}{(n + 1)\cdot 2\cdot\hlC{2^n}} \cdot \frac{n \cdot \hlC{2^n}}{1}\right) = \lim_{n \to \infty} \frac{1}{2} \cdot \hlT{\frac{n}{n + 1}} = \frac{1}{2} \cdot 1 = \hlR{\frac{1}{2}}`,
              transitionLabel: 'Lập tỷ số |a_{n+1} / a_n|, rút gọn 2ⁿ và tính giới hạn khi n → ∞',
              explanation: tex`Ta có $a_{n+1} = \frac{1}{(n+1)2^{n+1}} = \frac{1}{(n+1)\cdot 2 \cdot 2^n}$. Nhân với nghịch đảo của $a_n$ là $n \cdot 2^n$, giản ước $2^n$ còn $\frac{1}{2}\cdot\frac{n}{n+1}$. Khi $n \to \infty$ thì $\frac{n}{n+1} \to 1$, vậy $\rho = \frac{1}{2}$.`,
              narrationText: 'Bước 2. Tính giới hạn rô bằng giới hạn của trị tuyệt đối a n cộng 1 chia a n. Thay a n cộng 1 nhân với nghịch đảo của a n và giản ước 2 mũ n, ta còn 1 phần 2 nhân n chia n cộng 1. Khi n tiến ra vô cực thì n chia n cộng 1 tiến về 1, suy ra rô bằng 1 phần 2.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch6-power-series-radius-domain',
                  role: 'primary',
                  whyUsed: 'Tính hằng số giới hạn rho theo công thức tỷ số D\'Alembert.',
                  mappings: [
                    { symbolLatex: tex`\rho = \lim \left|\frac{a_{n+1}}{a_n}\right|`, expressionLatex: tex`\frac{1}{2}`, note: 'Giá trị của rho' }
                  ]
                },
                {
                  formulaId: 'pre-lim-infinity-rules',
                  role: 'prerequisite',
                  whyUsed: 'Giới hạn của n / (n + 1) bằng 1 khi n -> infinity.',
                  mappings: [
                    { symbolLatex: tex`\lim_{n\to\infty}\frac{n}{n+1}`, expressionLatex: tex`1`, note: 'Hai đa thức bậc 1 cùng hệ số 1' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Nhân tử đa thức $n$ trong $a_n$ luôn có tỷ số $\frac{n}{n+1} \to 1$, chỉ có phần hàm mũ $2^n$ mới quyết định giá trị $\rho = \frac{1}{2}$!`,
                whyThisStep: tex`Tìm ra $\rho$ để suy ra bán kính hội tụ $R$.`,
                pitfallToAvoid: tex`Nhớ đây mới là $\rho = \frac{1}{2}$, CHƯA PHẢI là bán kính $R$! Phải lật nghịch đảo ở bước sau!`
              }
            },
            {
              stepIndex: 3,
              title: 'Suy ra Bán kính hội tụ R = 1/ρ và giải bất phương trình tìm Khoảng hội tụ mở',
              actionTag: 'Tìm R & Khoảng hội tụ',
              latex: tex`R = \frac{1}{\rho} = \frac{1}{1/2} = \hlR{2} \implies |x - 3| < \hlA{2} \iff -2 < x - 3 < 2 \iff \hlR{1 < x < 5}`,
              transitionLabel: 'Nghịch đảo ρ = 1/2 được R = 2, phá trị tuyệt đối |x - 3| < 2',
              explanation: tex`Bán kính hội tụ là $R = \frac{1}{\rho} = 2$. Theo định lý Abel, chuỗi hội tụ tuyệt đối trong khoảng $|x - x_0| < R \iff |x - 3| < 2 \iff -2 < x - 3 < 2$. Cộng $3$ vào cả ba vế được khoảng hội tụ mở $(1, 5)$ và chuỗi phân kỳ khi $x < 1$ hoặc $x > 5$.`,
              narrationText: 'Bước 3. Lấy nghịch đảo của rô bằng 1 phần 2, ta tìm được bán kính hội tụ R bằng 2. Chuỗi hội tụ trong khoảng trị tuyệt đối của x trừ 3 nhỏ hơn 2, tương đương âm 2 nhỏ hơn x trừ 3 nhỏ hơn 2. Cộng 3 vào các vế ta được khoảng hội tụ mở từ 1 đến 5.',
              durationMs: 4700,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch6-power-series-radius-domain',
                  role: 'primary',
                  whyUsed: 'Tính bán kính R = 1/rho và thiết lập khoảng hội tụ (x_0 - R, x_0 + R).',
                  mappings: [
                    { symbolLatex: tex`R = \frac{1}{\rho}`, expressionLatex: tex`2`, note: 'Bán kính hội tụ' },
                    { symbolLatex: tex`(x_0 - R, x_0 + R)`, expressionLatex: tex`(3 - 2, 3 + 2) = (1, 5)`, note: 'Khoảng hội tụ mở' }
                  ]
                },
                {
                  formulaId: 'pre-alg-abs-value',
                  role: 'prerequisite',
                  whyUsed: 'Phá bất phương trình trị tuyệt đối |A| < R tương đương -R < A < R.',
                  mappings: [
                    { symbolLatex: tex`|x - 3| < 2`, expressionLatex: tex`-2 < x - 3 < 2`, note: 'Kẹp giữa -2 và +2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hai đầu mút cần kiểm tra riêng đã lộ diện: $x = 1$ và $x = 5$ (cách đều tâm $x_0 = 3$ một khoảng $R = 2$).`,
                whyThisStep: tex`Hoàn thành 50% đầu tiên của bài toán. Giờ bắt buộc phải xét riêng $x = 5$ và $x = 1$!`,
                pitfallToAvoid: tex`Khi cộng $3$ vào $-2 < x - 3 < 2$, chú ý $-2 + 3 = +1$ (nhiều bạn nhẩm vội thành $-5$!).`
              }
            },
            {
              stepIndex: 4,
              title: 'Kiểm tra đầu mút phải x = 5: Thay vào đề bài và rút gọn 2ⁿ',
              actionTag: 'Xét đầu mút x = 5',
              latex: tex`\text{Tại } \hlM{x = 5}: \quad \sum_{n=1}^{\infty} \frac{(\hlM{5} - 3)^n}{n \cdot 2^n} = \sum_{n=1}^{\infty} \frac{\hlC{2^n}}{n \cdot \hlC{2^n}} = \hlR{\sum_{n=1}^{\infty} \frac{1}{n}} \;\text{ (chuỗi điều hòa, Riemann } \alpha = 1 \le 1\text{)} \implies \text{\hlR{PHÂN KỲ}}`,
              transitionLabel: 'Thay x = 5 vào chuỗi gốc và giản ước 2ⁿ',
              explanation: tex`Thay $x = 5$ vào chuỗi ban đầu: $(5 - 3)^n = 2^n$, giản ước sạch với $2^n$ ở mẫu chỉ còn chuỗi số $\sum_{n=1}^{\infty} \frac{1}{n}$. Đây là chuỗi điều hòa (chuỗi Riemann có $\alpha = 1 \le 1$) nên **phân kỳ**! Do đó ta KHÔNG lấy điểm $x = 5$ vào miền hội tụ.`,
              narrationText: 'Bước 4. Kiểm tra đầu mút bên phải tại x bằng 5: thay x bằng 5 vào chuỗi ban đầu, tử số trở thành 5 trừ 3 tất cả mũ n bằng 2 mũ n. Triệt tiêu 2 mũ n ở tử và mẫu, ta còn lại chuỗi điều hòa tổng của 1 phần n. Đây là chuỗi Riemann có alpha bằng 1 nên phân kỳ. Vậy loại điểm x bằng 5.',
              durationMs: 4900,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch6-positive-comparison-riemann',
                  role: 'related',
                  whyUsed: 'Chuỗi điều hòa sum 1/n là chuỗi Riemann có alpha = 1 <= 1 nên phân kỳ.',
                  mappings: [
                    { symbolLatex: tex`\sum \frac{1}{n^1}`, expressionLatex: tex`\alpha = 1 \implies \text{Phân kỳ}`, note: 'Loại đầu mút x = 5' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mẹo tự kiểm tra cực hay: Khi thay đúng đầu mút $x = x_0 \pm R$ vào chuỗi lũy thừa, phần hàm mũ $2^n$ LUÔN LUÔN tự triệt tiêu sạch 100%!`,
                whyThisStep: tex`Nếu thay đầu mút vào mà thấy $2^n$ không triệt tiêu hết (ví dụ còn $3^n / 2^n$), chắc chắn bạn đã tính sai bán kính $R$ hoặc cộng trừ sai đầu mút ở Bước 3!`,
                pitfallToAvoid: tex`Đừng nhầm chuỗi điều hòa $\sum \frac{1}{n}$ là hội tụ!`
              }
            },
            {
              stepIndex: 5,
              title: 'Kiểm tra đầu mút trái x = 1: Thay vào đề bài và tách dấu (-1)ⁿ',
              actionTag: 'Xét đầu mút x = 1',
              latex: tex`\text{Tại } \hlM{x = 1}: \quad \sum_{n=1}^{\infty} \frac{(\hlM{1} - 3)^n}{n \cdot 2^n} = \sum_{n=1}^{\infty} \frac{\hlT{(-2)^n}}{n \cdot 2^n} = \sum_{n=1}^{\infty} \frac{(-1)^n \cdot \hlC{2^n}}{n \cdot \hlC{2^n}} = \hlR{\sum_{n=1}^{\infty} \frac{(-1)^n}{n}}`,
              transitionLabel: 'Tách (-2)ⁿ = (-1)ⁿ · 2ⁿ rồi giản ước 2ⁿ',
              explanation: tex`Thay $x = 1$ vào chuỗi ban đầu: $(1 - 3)^n = (-2)^n$. Cực kỳ cẩn thận tách $(-2)^n = (-1)^n \cdot 2^n$ (theo quy tắc $(ab)^n = a^n b^n$), sau đó giản ước $2^n$ ở tử và mẫu để thu được chuỗi đan dấu $\sum_{n=1}^{\infty} \frac{(-1)^n}{n}$!`,
              narrationText: 'Bước 5. Kiểm tra đầu mút bên trái tại x bằng 1: tử số là 1 trừ 3 tất cả mũ n bằng âm 2 tất cả mũ n. Tách âm 2 mũ n thành âm 1 mũ n nhân với 2 mũ n, rồi giản ước 2 mũ n với mẫu số, ta thu được chuỗi đan dấu tổng của âm 1 mũ n chia n.',
              durationMs: 4700,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: 'Tách lũy thừa của một tích (-2)^n = (-1)^n * 2^n.',
                  mappings: [
                    { symbolLatex: tex`(ab)^n = a^n b^n`, expressionLatex: tex`(-2)^n = (-1)^n \cdot 2^n`, note: 'Giữ lại phần dấu (-1)^n sau khi rút gọn 2^n' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cụm $\frac{(-2)^n}{2^n}$ rút gọn thành $(-1)^n$ chứ KHÔNG PHẢI bằng $1$ hay $-1$!`,
                whyThisStep: tex`Chính nhân tử đan dấu $(-1)^n$ còn sót lại này sẽ đảo ngược số phận của đầu mút trái từ phân kỳ thành hội tụ!`,
                pitfallToAvoid: tex`Lỗi kinh điển hủy diệt điểm đầu mút trái: rút gọn bừa $\frac{(-2)^n}{2^n} = -1$ (mất mũ $n$ của dấu âm)!`
              }
            },
            {
              stepIndex: 6,
              title: 'Áp dụng Tiêu chuẩn Leibniz chứng minh chuỗi tại x = 1 hội tụ',
              actionTag: 'Dùng Leibniz tại x = 1',
              latex: tex`\sum_{n=1}^{\infty} \frac{(-1)^n}{n} \text{ là chuỗi đan dấu có } c_n = \frac{1}{n} > 0:\; \begin{cases} c_{n+1} = \dfrac{1}{n+1} < \dfrac{1}{n} = c_n \text{ (dãy giảm)} \\ \lim_{n \to \infty} \dfrac{1}{n} = 0 \end{cases} \implies \text{\hlR{HỘI TỤ (theo Leibniz)}}`,
              transitionLabel: 'Kiểm tra 2 điều kiện Leibniz cho c_n = 1/n',
              explanation: tex`Chuỗi điều hòa đan dấu $\sum_{n=1}^{\infty} \frac{(-1)^n}{n}$ có phần dương $c_n = \frac{1}{n} > 0$ đơn điệu giảm ($\frac{1}{n+1} < \frac{1}{n}$) và $\lim_{n\to\infty} \frac{1}{n} = 0$. Theo tiêu chuẩn Leibniz, chuỗi hội tụ tại $x = 1$ (ta LẤY điểm $x = 1$ vào miền hội tụ!).`,
              narrationText: 'Bước 6. Xét chuỗi đan dấu tổng của âm 1 mũ n chia n: dãy dương 1 phần n đơn điệu giảm và có giới hạn bằng 0 khi n tiến ra vô cực. Theo tiêu chuẩn Leibniz, chuỗi hội tụ tại x bằng 1. Vậy nhận điểm x bằng 1.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch6-leibniz-alternating-abs',
                  role: 'related',
                  whyUsed: 'Chứng minh chuỗi đan dấu tại đầu mút x = 1 hội tụ bằng tiêu chuẩn Leibniz.',
                  mappings: [
                    { symbolLatex: tex`c_n = \frac{1}{n} \searrow 0`, expressionLatex: tex`\text{Hội tụ tại } x = 1`, note: 'Nhận đầu mút x = 1' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đầu mút $x = 1$ hội tụ $\implies$ dùng ngoặc vuông "$[$"; đầu mút $x = 5$ phân kỳ $\implies$ dùng ngoặc tròn "$)$".`,
                whyThisStep: tex`Hoàn thành mảnh ghép cuối cùng của miền hội tụ.`,
                pitfallToAvoid: tex`Tại đầu mút của chuỗi lũy thừa, chỉ cần chuỗi HỘI TỤ (dù là bán hội tụ như ở đây!) là đã ĐƯỢC NHẬN vào miền hội tụ rồi!`
              }
            },
            {
              stepIndex: 7,
              title: 'Hợp khoảng mở và các đầu mút hội tụ để kết luận Miền hội tụ D',
              actionTag: 'Kết luận Miền hội tụ',
              latex: tex`\begin{cases} \text{Bán kính hội tụ: } \hlR{R = 2} \\ \text{Khoảng mở } (1, 5) \text{ HT; } x = 1 \text{ HT; } x = 5 \text{ PK} \end{cases} \implies \text{Miền hội tụ: } \hlR{\mathcal{D} = [1,\; 5)}`,
              transitionLabel: 'Đóng ngoặc vuông tại 1, mở ngoặc tròn tại 5',
              explanation: tex`Kết hợp khoảng hội tụ $(1, 5)$ với điểm đầu mút hội tụ $x = 1$ (loại $x = 5$), ta kết luận bán kính hội tụ $R = 2$ và miền hội tụ là nửa khoảng $\mathcal{D} = [1, 5)$.`,
              narrationText: 'Bước 7. Kết hợp tất cả các kết quả: bán kính hội tụ R bằng 2, chuỗi hội tụ trên khoảng mở từ 1 đến 5, hội tụ tại x bằng 1 và phân kỳ tại x bằng 5. Vậy miền hội tụ của chuỗi lũy thừa là nửa khoảng đóng tại 1, mở tại 5.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch6-power-series-radius-domain',
                  role: 'primary',
                  whyUsed: 'Tổng hợp khoảng hội tụ và hai đầu mút thành miền hội tụ hoàn chỉnh.',
                  mappings: [
                    { symbolLatex: tex`\mathcal{D}`, expressionLatex: tex`[1, 5)`, note: 'Lấy 1, bỏ 5' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Ngoặc vuông "$[$" luôn đặt ở đầu mút HỘI TỤ, ngoặc tròn "$)$" luôn đặt ở đầu mút PHÂN KỲ.`,
                whyThisStep: tex`Trả lời trọn vẹn cả 2 ý đề bài yêu cầu: Bán kính hội tụ $R$ và Miền hội tụ $\mathcal{D}$.`,
                pitfallToAvoid: tex`Kiểm tra lại lần cuối xem có ghi ngược ngoặc "$(1, 5]$" hay không — ghi ngược ngoặc sau khi đã làm đúng hết là điều đáng tiếc nhất!`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc2-ch6-q-power-1',
          question: tex`Bán kính hội tụ $R$ và miền hội tụ $\mathcal{D}$ của chuỗi lũy thừa $\sum_{n=0}^{\infty} \frac{(x + 2)^n}{n!}$ là:`,
          options: [
            tex`$R = +\infty$ và $\mathcal{D} = (-\infty, +\infty) = \mathbb{R}$`,
            tex`$R = 0$ và $\mathcal{D} = \{-2\}$`,
            tex`$R = 1$ và $\mathcal{D} = (-3, -1)$`,
            tex`$R = 2$ và $\mathcal{D} = [-4, 0]$`
          ],
          correctIndex: 0,
          explanation: tex`Ta có $a_n = \frac{1}{n!} \implies \rho = \lim_{n \to \infty} \left|\frac{a_{n+1}}{a_n}\right| = \lim_{n \to \infty} \frac{n!}{(n+1)!} = \lim_{n \to \infty} \frac{1}{n + 1} = 0$. Do $\rho = 0$ nên bán kính hội tụ $R = +\infty$, suy ra chuỗi hội tụ tại mọi $x \in \mathbb{R}$, tức $\mathcal{D} = (-\infty, +\infty)$!`
        },
        {
          id: 'tcc2-ch6-q-power-2',
          question: tex`Miền hội tụ của chuỗi lũy thừa $\sum_{n=1}^{\infty} \frac{x^n}{n^2 \cdot 3^n}$ là tập hợp nào dưới đây?`,
          options: [
            tex`$[-3,\; 3]$`,
            tex`$(-3,\; 3)$`,
            tex`$[-3,\; 3)$`,
            tex`$\left[-\frac{1}{3},\; \frac{1}{3}\right]$`
          ],
          correctIndex: 0,
          explanation: tex`Ta có $a_n = \frac{1}{n^2 \cdot 3^n} \implies \rho = \lim \frac{n^2 \cdot 3^n}{(n+1)^2 \cdot 3^{n+1}} = \frac{1}{3} \implies R = \frac{1}{\rho} = 3$. Khoảng hội tụ mở là $(-3, 3)$.
- Tại $x = 3$: chuỗi trở thành $\sum \frac{1}{n^2}$ (Riemann $\alpha = 2 > 1$, **Hội tụ**).
- Tại $x = -3$: chuỗi trở thành $\sum \frac{(-1)^n}{n^2}$ (Hội tụ tuyệt đối vì $\sum \frac{1}{n^2}$ hội tụ $\implies$ **Hội tụ**).
Lấy cả hai đầu mút nên miền hội tụ là đoạn đóng $[-3, 3]$!`
        }
      ]
    },

    // ==================== 5. CHUỖI TAYLOR & CHUỖI MACLAURIN ====================
    {
      id: 'tcc2-ch6-taylor-maclaurin',
      kind: 'main',
      courseId: 'tcc2',
      chapterId: 'tcc2-ch6-series',
      order: 5,
      title: 'Chuỗi Taylor & Bảng Khai triển Chuỗi Maclaurin của các Hàm sơ cấp chuẩn',
      shortTitle: 'Chuỗi Taylor & Maclaurin',
      universityTopic: 'Toán cao cấp 2 — Chuỗi số, Chuỗi lũy thừa & Chuỗi Fourier',
      level: 'trung-binh',
      formulaLatex: tex`\begin{aligned} &\text{Taylor tại } x_0: f(x) = \sum_{n=0}^{\infty} \frac{f^{(n)}(x_0)}{n!}(x - x_0)^n; \qquad \text{Maclaurin } (x_0 = 0): f(x) = \sum_{n=0}^{\infty} \frac{f^{(n)}(0)}{n!}x^n \\ &e^x = \sum_{n=0}^{\infty} \frac{x^n}{n!} \;(\forall x \in \mathbb{R}); \quad \sin x = \sum_{n=0}^{\infty} \frac{(-1)^n x^{2n+1}}{(2n+1)!} \;(\forall x); \quad \cos x = \sum_{n=0}^{\infty} \frac{(-1)^n x^{2n}}{(2n)!} \;(\forall x) \end{aligned}`,
      conditionsLatex: tex`f(x) \text{ khả vi vô hạn lần lân cận } x_0 \text{ và phần dư Taylor } \lim_{n \to \infty} R_n(x) = 0; \quad \text{Chú ý miền hội tụ hẹp của } \frac{1}{1-x}, \ln(1+x), (1+x)^\alpha \text{ là } |x| < 1\text{!}`,
      plainLanguage: tex`Các hàm lượng giác $\sin x$, hàm mũ $e^x$ hay logarit $\ln(1+x)$ rất khó tính trực tiếp bằng cộng trừ nhân chia thông thường (máy tính cầm tay làm sao tính được $\sin(0{,}5)$?). **Chuỗi Taylor và Chuỗi Maclaurin** (Taylor tại tâm $x_0 = 0$) chính là chiếc máy dịch biến MỌI hàm số trơn thành một **chuỗi lũy thừa (đa thức vô hạn)** chỉ gồm cộng, trừ, nhân, chia! Bí mật lớn nhất để làm bài thi đại học nhanh gấp 10 lần người khác: **99% bài khai triển Taylor/Maclaurin KHÔNG BAO GIỜ đi tính đạo hàm cấp $n$ trực tiếp**, mà chỉ cần thuộc lòng **6 chuỗi Maclaurin gốc** rồi dùng kỹ thuật thay biến $u(x)$, tách phân thức, đạo hàm hoặc nguyên hàm để lắp ghép!`,
      miniExampleLatex: tex`e^u = \sum_{n=0}^{\infty} \frac{u^n}{n!} \;\xrightarrow{u = -x^2}\; e^{-x^2} = \sum_{n=0}^{\infty} \frac{(-x^2)^n}{n!} = \sum_{n=0}^{\infty} \frac{(-1)^n x^{2n}}{n!} \quad (\forall x \in \mathbb{R})`,
      miniExampleNote: tex`Chỉ một phép thế $u = -x^2$ vào chuỗi của $e^u$ cho ngay khai triển Maclaurin của hàm Gauss $e^{-x^2}$ mà không cần tính một đạo hàm nào!`,
      variants: [
        {
          title: '3 Chuỗi Maclaurin chuẩn có bán kính hội tụ R = 1 (BẮT BUỘC THUỘC LÒNG!)',
          latex: tex`\begin{aligned} \frac{1}{1 - x} &= \sum_{n=0}^{\infty} x^n \;(|x| < 1); \qquad \ln(1 + x) = \sum_{n=1}^{\infty} \frac{(-1)^{n-1} x^n}{n} \;(-1 < x \le 1) \\ (1 + x)^\alpha &= 1 + \sum_{n=1}^{\infty} \frac{\alpha(\alpha - 1)\cdots(\alpha - n + 1)}{n!} x^n \;(|x| < 1) \end{aligned}`,
          note: tex`Mẹo nhớ không nhầm: $e^x$ có giai thừa $n!$ dưới mẫu; $\ln(1+x)$ đan dấu và chỉ có $n$ (KHÔNG có giai thừa!); $\frac{1}{1-x}$ không có mẫu số nào cả! Thay $x \to -x$ vào $\ln(1+x)$ được $\ln(1-x) = -\sum_{n=1}^\infty \frac{x^n}{n}$ (toàn dấu trừ!).`
        },
        {
          title: 'Mẹo đổi trục t = x - x₀ khi đề bắt khai triển Taylor tại tâm x₀ ≠ 0',
          latex: tex`\text{Đặt } t = x - x_0 \iff x = x_0 + t \implies \text{Biến đổi } f(x_0 + t) \text{ về các chuỗi Maclaurin chuẩn theo } t, \text{ cuối cùng trả lại } t = x - x_0!`,
          note: tex`Tuyệt chiêu vàng: Khi đề bắt khai triển Taylor quanh $x_0 = 2$, đặt ngay $t = x - 2 \implies x = t + 2$ để quy 100% về bài toán Maclaurin tại $t = 0$ cực dễ!`
        },
        {
          title: 'Dùng tính duy nhất của chuỗi Taylor để tìm nhanh đạo hàm cấp cao f^(k)(x₀)',
          latex: tex`f(x) = \sum_{n=0}^{\infty} c_n (x - x_0)^n \implies c_k = \frac{f^{(k)}(x_0)}{k!} \iff f^{(k)}(x_0) = k! \cdot c_k`,
          note: tex`Khi đề hỏi tính $f^{(100)}(0)$ của hàm $f(x) = x^2 e^{3x}$ hay $\frac{1}{1 + x^2}$, đừng đi đạo hàm 100 lần! Hãy khai triển Maclaurin, nhìn hệ số $c_{100}$ đứng trước $x^{100}$ rồi nhân với $100!$ là ra đáp số trong 10 giây!`
        }
      ],
      patternRecognition: [
        tex`Đề bài yêu cầu: "Khai triển hàm số $f(x)$ thành chuỗi Maclaurin (hoặc chuỗi Taylor trong lân cận $x_0$) và tìm miền hội tụ của chuỗi đó".`,
        tex`Hàm phân thức hữu tỉ dạng $\frac{P(x)}{ax^2 + bx + c}$: tách thành phân thức đơn giản $\frac{A}{x - x_1} + \frac{B}{x - x_2}$, rút hằng số ở mẫu để đưa về dạng $\frac{1}{1 - u}$!`,
        tex`Đề bài yêu cầu tính đạo hàm cấp rất cao tại $0$ như $f^{(20)}(0), f^{(2025)}(0)$, hoặc tính xấp xỉ tích phân không có nguyên hàm sơ cấp như $\int_0^1 e^{-x^2}\,dx$, $\int_0^{0,5} \frac{\sin x}{x}\,dx$.`
      ],
      patternKeywords: ['chuoi Taylor', 'chuoi Maclaurin', 'khai trien thanh chuoi luy thua', '1/(1-x)', 'tim dao ham cap cao f^(n)(0)'],
      examTips: [
        tex`**Luôn nhớ cấu trúc của $\sin x$ và $\cos x$ qua tính Chẵn – Lẻ:** Hàm $\sin x$ là hàm LẺ nên chỉ chứa toàn mũ lẻ $x^1, x^3, x^5\dots$ chia $(2n+1)!$ đan dấu; hàm $\cos x$ là hàm CHẴN ($\cos 0 = 1$) nên chỉ chứa toàn mũ chẵn $1, x^2, x^4\dots$ chia $(2n)!$ đan dấu!`,
        tex`Khi đưa phân thức $\frac{1}{a - bx}$ về công thức gốc $\frac{1}{1 - u}$, **BẮT BUỘC phải rút hằng số $a$ ra ngoài làm nhân tử chung** để số đứng đầu dưới mẫu biến thành số $1$: $\frac{1}{a - bx} = \frac{1}{a\big(1 - \frac{b}{a}x\big)} = \frac{1}{a}\sum_{n=0}^\infty \big(\frac{b}{a}x\big)^n$ với điều kiện $\left|\frac{b}{a}x\right| < 1 \iff |x| < \left|\frac{a}{b}\right|$!`,
        tex`Khi cộng hai chuỗi có hai bán kính hội tụ khác nhau $R_1$ và $R_2$, bán kính hội tụ của chuỗi tổng bằng **số NHỎ HƠN** $R = \min(R_1, R_2)$ (giao của hai khoảng hội tụ)!`
      ],
      classicMistakes: [
        tex`Viết $\frac{1}{3 - x} = \frac{1}{1 - (x - 2)} = \sum (x - 2)^n$ khi đề yêu cầu khai triển **Maclaurin**! Chuỗi Maclaurin BẮT BUỘC phải là lũy thừa của $x^n$ (tâm tại $0$), nên phải rút $3$ ra ngoài: $\frac{1}{3(1 - x/3)} = \sum \frac{x^n}{3^{n+1}}$!`,
        tex`Quên ghi điều kiện hội tụ của chuỗi sau khi khai triển (ví dụ khai triển $\ln(1 + 2x)$ xong quên ghi điều kiện $-1 < 2x \le 1 \iff -\frac{1}{2} < x \le \frac{1}{2}$).`,
        tex`Nhầm lẫn công thức $f^{(k)}(0) = c_k$ (quên nhân $k!$): hệ số của $x^k$ là $c_k = \frac{f^{(k)}(0)}{k!}$, nên $f^{(k)}(0) = k! \cdot c_k$!`
      ],
      prerequisiteIds: ['pre-poly-partial-fractions', 'pre-pow-basic-rules', 'pre-alg-distribute-factor', 'pre-alg-abs-value'],
      relatedFormulaIds: ['tcc2-ch6-power-series-radius-domain', 'tcc2-ch6-fourier-series'],
      workedExamples: [
        {
          id: 'tcc2-ch6-ex-maclaurin-rational',
          difficulty: 'trung-binh',
          title: 'Khai triển hàm phân thức hữu tỉ thành chuỗi Maclaurin và tìm miền hội tụ',
          problemStatement: tex`Khai triển hàm số sau thành chuỗi Maclaurin (chuỗi lũy thừa của $x$) và chỉ rõ miền hội tụ của khai triển:`,
          problemLatex: tex`f(x) = \frac{5}{(1 - x)(2 + x)}`,
          goalSummary: tex`Tách phân thức hữu tỉ thành tổng hai phân thức bậc nhất $\frac{A}{1 - x} + \frac{B}{2 + x}$, biến đổi từng phân thức về dạng chuẩn $\frac{1}{1 - u}$ để áp dụng chuỗi cấp số nhân $\sum_{n=0}^\infty u^n$, rồi gộp chung hệ số của $x^n$ và lấy giao hai điều kiện hội tụ.`,
          finalAnswerLatex: tex`f(x) = \sum_{n=0}^{\infty} \left[\frac{5}{3} + \frac{5(-1)^n}{3 \cdot 2^{n+1}}\right] x^n, \quad \text{hội tụ trên } (-1,\; 1)`,
          steps: [
            {
              stepIndex: 1,
              title: 'Tách phân thức hữu tỉ thành tổng hai phân thức đơn giản',
              actionTag: 'Tách phân thức',
              latex: tex`f(x) = \frac{5}{(1 - x)(2 + x)} = \frac{\hlT{A}}{1 - x} + \frac{\hlT{B}}{2 + x}`,
              transitionLabel: 'Đề bài xuất phát & đặt dạng phân thức đơn giản',
              explanation: tex`Mẫu số có hai nghiệm thực đơn $x = 1$ và $x = -2$. Nếu để nguyên tích ở mẫu sẽ cực kỳ khó tính đạo hàm cấp $n$; tách thành hai phân thức bậc nhất giúp ta quy thẳng về chuỗi cấp số nhân chuẩn $\frac{1}{1 - u} = \sum u^n$!`,
              narrationText: 'Bước 1. Để tránh tính đạo hàm cấp cao phức tạp, ta tách phân thức hữu tỉ thành tổng hai phân thức đơn giản có dạng A chia 1 trừ x cộng với B chia 2 cộng x.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'pre-poly-partial-fractions',
                  role: 'prerequisite',
                  whyUsed: 'Phân tích phân thức hữu tỉ có hai nghiệm mẫu đơn thành tổng hai phân thức sơ cấp.',
                  mappings: [
                    { symbolLatex: tex`\frac{P(x)}{(a-x)(b+x)}`, expressionLatex: tex`\frac{A}{1 - x} + \frac{B}{2 + x}`, note: 'Dạng tách hệ số bất định' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Phân thức hữu tỉ có mẫu phân tích được thành nhân tử bậc nhất.`,
                whyThisStep: tex`Mọi phân thức $\frac{1}{\alpha + \beta x}$ đều là anh em ruột của chuỗi $\frac{1}{1 - u} = \sum_{n=0}^\infty u^n$!`,
                pitfallToAvoid: tex`Đừng nhân bung mẫu số ra $2 - x - x^2$ rồi cố đạo hàm cấp $n$ — không ai tìm được công thức tổng quát bằng cách đó cả!`
              }
            },
            {
              stepIndex: 2,
              title: 'Tìm nhanh hai hệ số A và B bằng phương pháp che nghiệm (hoặc quy đồng)',
              actionTag: 'Tìm hệ số A, B',
              latex: tex`\begin{cases} A = \left.\dfrac{5}{2 + x}\right|_{x = 1} = \hlR{\dfrac{5}{3}} \\ B = \left.\dfrac{5}{1 - x}\right|_{x = -2} = \dfrac{5}{1 - (-2)} = \hlR{\dfrac{5}{3}} \end{cases} \implies f(x) = \hlR{\frac{5}{3}\cdot\frac{1}{1 - x} + \frac{5}{3}\cdot\frac{1}{2 + x}}`,
              transitionLabel: 'Che (1 - x) thay x = 1 tìm A; che (2 + x) thay x = -2 tìm B',
              explanation: tex`Quy đồng $5 = A(2 + x) + B(1 - x)$:
- Thay $x = 1$: $5 = 3A \implies A = \frac{5}{3}$.
- Thay $x = -2$: $5 = B(1 - (-2)) = 3B \implies B = \frac{5}{3}$.
Vậy $f(x) = \frac{5}{3}\cdot\frac{1}{1 - x} + \frac{5}{3}\cdot\frac{1}{2 + x}$.`,
              narrationText: 'Bước 2. Tìm hai hệ số A và B bằng cách thay nghiệm của mẫu: tại x bằng 1 ta được A bằng 5 phần 3; tại x bằng âm 2 ta cũng được B bằng 5 phần 3. Vậy f x bằng 5 phần 3 nhân 1 chia 1 trừ x, cộng với 5 phần 3 nhân 1 chia 2 cộng x.',
              durationMs: 4700,
              formulaRefs: [
                {
                  formulaId: 'pre-poly-partial-fractions',
                  role: 'prerequisite',
                  whyUsed: 'Phương pháp che nghiệm Heaviside tìm hệ số phân thức đơn.',
                  mappings: [
                    { symbolLatex: tex`A,\; B`, expressionLatex: tex`\frac{5}{3},\; \frac{5}{3}`, note: 'Hai hệ số phân tích' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Thử lại cực nhanh: $\frac{1}{1-x} + \frac{1}{2+x} = \frac{(2+x)+(1-x)}{(1-x)(2+x)} = \frac{3}{(1-x)(2+x)}$, nhân $\frac{5}{3}$ ra đúng $\frac{5}{(1-x)(2+x)}$!`,
                whyThisStep: tex`Tách rời hoàn toàn hai phân thức độc lập để khai triển từng cái một.`,
                pitfallToAvoid: tex`Chú ý ở mẫu thứ nhất là $(1 - x)$ có hệ số của $x$ là $-1$, nên luôn thử quy đồng nhẩm lại để chắc chắn không ngược dấu $B$!`
              }
            },
            {
              stepIndex: 3,
              title: 'Khai triển phân thức thứ nhất theo chuỗi Maclaurin chuẩn 1/(1 - x)',
              actionTag: 'Khai triển cụm 1',
              latex: tex`\frac{5}{3} \cdot \hlT{\frac{1}{1 - x}} = \frac{5}{3}\sum_{n=0}^{\infty} \hlR{x^n} = \sum_{n=0}^{\infty} \hlR{\frac{5}{3}\,x^n} \quad \text{với điều kiện } \hlA{|x| < 1}`,
              transitionLabel: 'Áp dụng trực tiếp 1/(1 - x) = ∑ xⁿ khi |x| < 1',
              explanation: tex`Phân thức đầu tiên đã ở sẵn dạng chuẩn $\frac{1}{1 - x} = \sum_{n=0}^{\infty} x^n$, hội tụ khi và chỉ khi $|x| < 1$.`,
              narrationText: 'Bước 3. Phân thức thứ nhất 1 chia 1 trừ x đã ở đúng dạng chuẩn của chuỗi Maclaurin, khai triển ngay thành tổng từ n bằng 0 đến vô cực của 5 phần 3 nhân x mũ n, hội tụ với điều kiện trị tuyệt đối của x nhỏ hơn 1.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch6-taylor-maclaurin',
                  role: 'primary',
                  whyUsed: 'Công thức khai triển Maclaurin cơ bản 1 / (1 - x) = sum x^n với |x| < 1.',
                  mappings: [
                    { symbolLatex: tex`\frac{1}{1 - x}`, expressionLatex: tex`\sum_{n=0}^{\infty} x^n`, note: 'Chuỗi cấp số nhân công bội x' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Chỉ số chạy bắt đầu từ $n = 0$ (ứng với số hạng tự do $x^0 = 1$).`,
                whyThisStep: tex`Ghi kèm điều kiện $|x| < 1$ ngay bên cạnh để lát nữa lấy giao miền hội tụ.`,
                pitfallToAvoid: tex`Tại hai đầu mút $x = \pm 1$, chuỗi cấp số nhân $\sum (\pm 1)^n$ đều phân kỳ (số hạng không về $0$), nên điều kiện là dấu nhỏ hơn nghiêm ngặt $|x| < 1$!`
              }
            },
            {
              stepIndex: 4,
              title: 'Biến đổi phân thức thứ hai 1/(2 + x) về dạng chuẩn 1 / [2(1 - (-x/2))]',
              actionTag: 'Chuẩn hóa mẫu số cụm 2',
              latex: tex`\frac{1}{\hlT{2 + x}} = \frac{1}{\hlA{2}\left(1 + \dfrac{x}{2}\right)} = \hlR{\frac{1}{2} \cdot \frac{1}{1 - \left(-\dfrac{x}{2}\right)}}`,
              transitionLabel: 'Đặt thừa số 2 ra ngoài mẫu và đổi dấu + thành -(-x/2)',
              explanation: tex`Để dùng được $\frac{1}{1 - u}$ theo lũy thừa của $x$, ta bắt buộc phải biến số $2$ thành số $1$ bằng cách đặt nhân tử chung $2$ ra khỏi mẫu: $2 + x = 2\big(1 + \frac{x}{2}\big)$, rồi viết dấu $+$ thành trừ của âm: $1 - \big(-\frac{x}{2}\big)$!`,
              narrationText: 'Bước 4. Biến đổi phân thức thứ hai 1 chia 2 cộng x về dạng chuẩn: đặt thừa số 2 ra khỏi mẫu để tạo số 1 đứng đầu, rồi viết 1 cộng x phần 2 thành 1 trừ đi mở ngoặc âm x phần 2 đóng ngoặc.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Đặt hằng số 2 làm nhân tử chung dưới mẫu: 2 + x = 2(1 + x/2).',
                  mappings: [
                    { symbolLatex: tex`a + x = a\left(1 + \frac{x}{a}\right)`, expressionLatex: tex`2 + x = 2\left(1 + \frac{x}{2}\right)`, note: 'Tạo số 1 chuẩn ở đầu mẫu' }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Viết phép cộng thành trừ số đối: 1 + u = 1 - (-u).',
                  mappings: [
                    { symbolLatex: tex`1 + \frac{x}{2}`, expressionLatex: tex`1 - \left(-\frac{x}{2}\right)`, note: 'Đưa về đúng khuôn 1 - u' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mẫu số có hằng số $a \ne 1$ và dấu cộng $+x$.`,
                whyThisStep: tex`Đây là kỹ thuật cốt lõi nhất của mọi bài khai triển phân thức thành chuỗi Maclaurin!`,
                pitfallToAvoid: tex`Hai lỗi rất hay gặp: (1) Quên chia $x$ cho $2$ khi rút $2$ ra ngoài, viết nhầm $2(1 + x)$; (2) Quên dấu trừ trong $u = -\frac{x}{2}$ làm mất tính đan dấu $(-1)^n$!`
              }
            },
            {
              stepIndex: 5,
              title: 'Khai triển phân thức thứ hai với u = -x/2 và tách lũy thừa xⁿ',
              actionTag: 'Khai triển cụm 2',
              latex: tex`\frac{5}{3}\cdot\frac{1}{2}\sum_{n=0}^{\infty} \left(\hlT{-\frac{x}{2}}\right)^n = \frac{5}{6}\sum_{n=0}^{\infty} \frac{(-1)^n x^n}{2^n} = \sum_{n=0}^{\infty} \hlR{\frac{5(-1)^n}{3 \cdot 2^{n+1}}\,x^n} \quad \text{với } \left|-\frac{x}{2}\right| < 1 \iff \hlA{|x| < 2}`,
              transitionLabel: 'Thế u = -x/2 vào ∑ uⁿ, gộp 2 · 2ⁿ = 2^(n+1) và giải |u| < 1',
              explanation: tex`Áp dụng $\frac{1}{1 - u} = \sum_{n=0}^{\infty} u^n$ với $u = -\frac{x}{2}$. Tách $\left(-\frac{x}{2}\right)^n = \frac{(-1)^n x^n}{2^n}$, nhân với hệ số $\frac{5}{3} \cdot \frac{1}{2}$ ở ngoài (chú ý $2 \cdot 2^n = 2^{n+1}$). Điều kiện hội tụ là $|u| = \left|-\frac{x}{2}\right| < 1 \iff \frac{|x|}{2} < 1 \iff |x| < 2$.`,
              narrationText: 'Bước 5. Áp dụng chuỗi chuẩn cho u bằng âm x chia 2: tách âm x chia 2 tất cả mũ n thành âm 1 mũ n nhân x mũ n chia 2 mũ n. Nhân với 5 phần 3 nhân 1 phần 2 ở ngoài và gộp 2 nhân 2 mũ n thành 2 mũ n cộng 1. Điều kiện hội tụ là trị tuyệt đối của âm x phần 2 nhỏ hơn 1, tương đương trị tuyệt đối của x nhỏ hơn 2.',
              durationMs: 5100,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch6-taylor-maclaurin',
                  role: 'primary',
                  whyUsed: 'Khai triển 1 / (1 - u) = sum u^n với u = -x/2 và điều kiện |u| < 1.',
                  mappings: [
                    { symbolLatex: tex`u`, expressionLatex: tex`-\frac{x}{2}`, note: 'Biến trung gian' },
                    { symbolLatex: tex`|u| < 1`, expressionLatex: tex`|x| < 2`, note: 'Khoảng hội tụ của chuỗi thứ hai' }
                  ]
                },
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: 'Tách (-x/2)^n = (-1)^n x^n / 2^n và gộp 2^1 * 2^n = 2^(n+1).',
                  mappings: [
                    { symbolLatex: tex`2 \cdot 2^n`, expressionLatex: tex`2^{n+1}`, note: 'Cộng số mũ 1 + n' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Chỉ số tổng cũng chạy từ $n = 0$ và phần biến cũng là $x^n$, khớp hoàn toàn với chuỗi thứ nhất!`,
                whyThisStep: tex`Tách hẳn $x^n$ ra đứng riêng một mình giúp gộp hai tổng $\sum$ lại dễ dàng ở bước cuối.`,
                pitfallToAvoid: tex`Nhớ giải điều kiện $|u| < 1$ theo đúng biểu thức $u = -\frac{x}{2}$ (ra $|x| < 2$), đừng quen tay ghi $|x| < 1$ cho mọi chuỗi!`
              }
            },
            {
              stepIndex: 6,
              title: 'Cộng hai chuỗi lũy thừa cùng chỉ số n = 0..∞ và lấy giao hai miền hội tụ',
              actionTag: 'Gộp chuỗi & Tìm miền giao',
              latex: tex`f(x) = \hlR{\sum_{n=0}^{\infty} \left[\frac{5}{3} + \frac{5(-1)^n}{3 \cdot 2^{n+1}}\right] x^n}, \quad \text{hội tụ khi } \begin{cases} |x| < 1 \\ |x| < 2 \end{cases} \iff \hlR{|x| < 1 \;\text{ hay }\; x \in (-1,\; 1)}`,
              transitionLabel: 'Đặt xⁿ làm nhân tử chung và lấy giao (-1, 1) ∩ (-2, 2) = (-1, 1)',
              explanation: tex`Trên miền giao của hai khoảng hội tụ $\big\{|x| < 1\big\} \cap \big\{|x| < 2\big\} = \big\{|x| < 1\big\} = (-1, 1)$, cả hai chuỗi đều hội tụ tuyệt đối nên ta được phép cộng từng số hạng tương ứng cùng bậc $x^n$! (Tại $x = \pm 1$, chuỗi thứ nhất phân kỳ trong khi chuỗi thứ hai hội tụ nên tổng vẫn phân kỳ, do đó miền hội tụ đúng là khoảng mở $(-1, 1)$).`,
              narrationText: 'Bước 6. Cộng hai chuỗi lũy thừa lại bằng cách nhóm hệ số chung của x mũ n từ n bằng 0 đến vô cực. Lấy giao hai điều kiện hội tụ trị tuyệt đối của x nhỏ hơn 1 và trị tuyệt đối của x nhỏ hơn 2, ta thu được miền hội tụ của khai triển là khoảng mở từ âm 1 đến 1.',
              durationMs: 5000,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch6-taylor-maclaurin',
                  role: 'primary',
                  whyUsed: 'Gộp tổng hai chuỗi Maclaurin trên phần giao của hai miền hội tụ.',
                  mappings: [
                    { symbolLatex: tex`c_n`, expressionLatex: tex`\frac{5}{3} + \frac{5(-1)^n}{3 \cdot 2^{n+1}}`, note: 'Hệ số Maclaurin thứ n của f(x)' },
                    { symbolLatex: tex`R = \min(R_1, R_2)`, expressionLatex: tex`\min(1, 2) = 1`, note: 'Bán kính hội tụ bị chặn bởi điểm kỳ dị gần 0 nhất (x = 1)' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hàm gốc $f(x) = \frac{5}{(1-x)(2+x)}$ có 2 điểm làm mẫu bằng $0$ là $x = 1$ (cách tâm $0$ khoảng cách $1$) và $x = -2$ (cách tâm $0$ khoảng cách $2$).`,
                whyThisStep: tex`Ý nghĩa hình học sâu sắc: Bán kính hội tụ Maclaurin của hàm hữu tỉ luôn đúng bằng khoảng cách từ tâm $0$ tới **điểm làm mẫu bằng $0$ gần nhất** ($\min(1, 2) = 1$)! Và kiểm tra thử tại $n = 0$: hệ số $c_0 = \frac{5}{3} + \frac{5}{6} = \frac{15}{6} = \frac{5}{2}$, khớp 100% với $f(0) = \frac{5}{1 \cdot 2} = \frac{5}{2}$!`,
                pitfallToAvoid: tex`Luôn thay thử $n = 0$ vào công thức chuỗi vừa tìm được xem có bằng đúng $f(0)$ không — mẹo kiểm tra 5 giây phát hiện mọi lỗi tính toán hệ số!`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc2-ch6-q-taylor-1',
          question: tex`Khai triển chuỗi Maclaurin của hàm số $f(x) = \sin(2x)$ trên $\mathbb{R}$ là biểu thức nào dưới đây?`,
          options: [
            tex`\sum_{n=0}^{\infty} \frac{(-1)^n 2^{2n+1}}{(2n + 1)!}\,x^{2n+1}`,
            tex`\sum_{n=0}^{\infty} \frac{(-1)^n 2^{2n}}{(2n)!}\,x^{2n}`,
            tex`\sum_{n=0}^{\infty} \frac{(-1)^n 2^n}{(2n + 1)!}\,x^{2n+1}`,
            tex`\sum_{n=0}^{\infty} \frac{2^{2n+1}}{(2n + 1)!}\,x^{2n+1}`
          ],
          correctIndex: 0,
          explanation: tex`Từ công thức gốc $\sin u = \sum_{n=0}^{\infty} \frac{(-1)^n u^{2n+1}}{(2n+1)!}$ ($\forall u \in \mathbb{R}$), thay $u = 2x$ (chú ý nâng lũy thừa $(2x)^{2n+1} = 2^{2n+1} x^{2n+1}$ cho CẢ hệ số $2$ với số mũ $2n+1$!), ta được $\sum_{n=0}^{\infty} \frac{(-1)^n 2^{2n+1}}{(2n+1)!}\,x^{2n+1}$.`
        },
        {
          id: 'tcc2-ch6-q-taylor-2',
          question: tex`Cho hàm số $f(x) = x^2 e^{3x}$. Sử dụng khai triển chuỗi Maclaurin của $e^{3x}$, giá trị của đạo hàm cấp 5 tại gốc tọa độ $f^{(5)}(0)$ bằng bao nhiêu?`,
          options: [
            tex`540`,
            tex`\frac{9}{2}`,
            tex`243`,
            tex`120`
          ],
          correctIndex: 0,
          explanation: tex`Ta có $e^{3x} = \sum_{n=0}^{\infty} \frac{(3x)^n}{n!} = \sum_{n=0}^{\infty} \frac{3^n}{n!}x^n \implies f(x) = x^2 e^{3x} = \sum_{n=0}^{\infty} \frac{3^n}{n!}x^{n+2}$. Muốn tìm hệ số của $x^5$, ta cho $n + 2 = 5 \iff n = 3$, suy ra hệ số $c_5 = \frac{3^3}{3!} = \frac{27}{6} = \frac{9}{2}$. Mặt khác trong chuỗi Maclaurin $c_5 = \frac{f^{(5)}(0)}{5!}$, nên $f^{(5)}(0) = 5! \cdot c_5 = 120 \cdot \frac{9}{2} = 540$!`
        }
      ]
    },

    // ==================== 6. CHUỖI FOURIER ====================
    {
      id: 'tcc2-ch6-fourier-series',
      kind: 'main',
      courseId: 'tcc2',
      chapterId: 'tcc2-ch6-series',
      order: 6,
      title: 'Khai triển Chuỗi Fourier (Chu kỳ 2π, Chu kỳ 2L, Hàm Chẵn / Lẻ & Định lý Dirichlet)',
      shortTitle: 'Chuỗi Fourier & Định lý Dirichlet',
      universityTopic: 'Toán cao cấp 2 — Chuỗi số, Chuỗi lũy thừa & Chuỗi Fourier',
      level: 'nang-cao',
      formulaLatex: tex`\begin{aligned} &f(x) \sim \frac{a_0}{2} + \sum_{n=1}^{\infty} \left(a_n \cos\frac{n\pi x}{L} + b_n \sin\frac{n\pi x}{L}\right) \quad \text{trên } [-L, L] \;\;(\text{chu kỳ } T = 2L) \\ &a_0 = \frac{1}{L}\int_{-L}^{L} f(x)\,dx, \qquad a_n = \frac{1}{L}\int_{-L}^{L} f(x)\cos\frac{n\pi x}{L}\,dx, \qquad b_n = \frac{1}{L}\int_{-L}^{L} f(x)\sin\frac{n\pi x}{L}\,dx \end{aligned}`,
      conditionsLatex: tex`\text{Định lý hội tụ Dirichlet: Nếu } f(x) \text{ tuần hoàn chu kỳ } 2L \text{ và đơn điệu từng khúc, bị chặn thì chuỗi Fourier hội tụ về } S(x) = \frac{f(x^-) + f(x^+)}{2} \;\big(\text{tại điểm liên tục } S(x) = f(x)\big)`,
      plainLanguage: tex`Nếu Chuỗi Taylor xấp xỉ hàm số tại lân cận một điểm bằng các đa thức $1, x, x^2, x^3\dots$, thì **Chuỗi Fourier** phân tích bất kỳ một sóng tuần hoàn nào (dù gãy khúc hay đứt quãng như sóng vuông điện tử, âm thanh nhạc cụ!) thành tổng của các **sóng hình sin và cos điều hòa** $\cos\frac{n\pi x}{L}, \sin\frac{n\pi x}{L}$! Đặc biệt, tính đối xứng **Chẵn – Lẻ** trên đoạn đối xứng $[-L, L]$ giúp bạn giảm MỘT NỬA khối lượng tích phân:
- Nếu $f(x)$ là **hàm CHẴN** ($f(-x) = f(x)$, giống hàm $\cos$): toàn bộ hệ số $b_n = 0$ sạch trơn (chỉ còn chuỗi $\cos$)!
- Nếu $f(x)$ là **hàm LẺ** ($f(-x) = -f(x)$, giống hàm $\sin$): toàn bộ $a_0 = 0$ và $a_n = 0$ sạch trơn (chỉ còn chuỗi $\sin$)!
Và tại những điểm hàm bị nhảy bậc đứt quãng, **Định lý Dirichlet** khẳng định chuỗi Fourier công bằng tuyệt đối: nó hội tụ về đúng **trung bình cộng** của mép trái và mép phải $\frac{f(x^-) + f(x^+)}{2}$!`,
      miniExampleLatex: tex`T = 2\pi \implies L = \pi:\quad a_0 = \frac{1}{\pi}\int_{-\pi}^{\pi} f(x)\,dx, \quad a_n = \frac{1}{\pi}\int_{-\pi}^{\pi} f(x)\cos(nx)\,dx, \quad b_n = \frac{1}{\pi}\int_{-\pi}^{\pi} f(x)\sin(nx)\,dx`,
      miniExampleNote: tex`Trường hợp phổ biến nhất trong đề thi là trên $[-\pi, \pi]$ (tức $L = \pi$), khi đó $\frac{n\pi x}{L}$ rút gọn đẹp thành $nx$.`,
      variants: [
        {
          title: 'Rút gọn thần tốc cho Hàm Chẵn và Hàm Lẻ trên đoạn đối xứng [-L, L]',
          latex: tex`\begin{aligned} &\text{Hàm CHẴN } \big(f(-x) = f(x)\big): \; b_n = 0, \quad a_0 = \frac{2}{L}\int_0^L f(x)\,dx, \quad a_n = \frac{2}{L}\int_0^L f(x)\cos\frac{n\pi x}{L}\,dx \\ &\text{Hàm LẺ } \big(f(-x) = -f(x)\big): \; a_0 = 0,\;\; a_n = 0, \quad b_n = \frac{2}{L}\int_0^L f(x)\sin\frac{n\pi x}{L}\,dx \end{aligned}`,
          note: tex`Nhân hai hàm: $(\text{Chẵn})\cdot(\text{Chẵn}) = \text{Chẵn}$, $(\text{Lẻ})\cdot(\text{Lẻ}) = \text{Chẵn}$, còn $(\text{Chẵn})\cdot(\text{Lẻ}) = \text{Lẻ}$ (tích phân hàm lẻ trên $[-L, L]$ luôn bằng $0$!).`
        },
        {
          title: 'Khai triển nửa khoảng trên [0, L] thành chuỗi chỉ gồm Cos hoặc chỉ gồm Sin',
          latex: tex`f(x) \text{ cho trên } [0, L]: \begin{cases} \text{Khai triển theo COS: thác triển CHẴN sang } [-L, 0] \implies b_n = 0,\; a_n = \dfrac{2}{L}\displaystyle\int_0^L f(x)\cos\frac{n\pi x}{L}\,dx \\ \text{Khai triển theo SIN: thác triển LẺ sang } [-L, 0] \implies a_0 = a_n = 0,\; b_n = \dfrac{2}{L}\displaystyle\int_0^L f(x)\sin\frac{n\pi x}{L}\,dx \end{cases}`,
          note: tex`Nếu đề cho hàm trên $[0, \pi]$ và yêu cầu "khai triển thành chuỗi Fourier chỉ chứa sin", ta dùng ngay công thức hàm lẻ $b_n = \frac{2}{\pi}\int_0^\pi f(x)\sin(nx)\,dx$!`
        },
        {
          title: 'Hai giá trị lượng giác tại bội nguyên của π dùng xuyên suốt mọi bài Fourier',
          latex: tex`\sin(n\pi) = 0 \quad (\forall n \in \mathbb{Z}); \qquad \cos(n\pi) = (-1)^n = \begin{cases} +1 & (n \text{ chẵn}) \\ -1 & (n \text{ lẻ}) \end{cases}`,
          note: tex`Ghim chặt 2 đẳng thức này: Khi thay cận $\pi$ hoặc $L$, mọi cụm $\sin(n\pi)$ đều triệt tiêu bằng $0$, còn $\cos(n\pi)$ biến thành $(-1)^n$ (tuyệt đối đừng để nguyên chữ $\cos(n\pi)$ trong đáp số cuối cùng!).`
        }
      ],
      patternRecognition: [
        tex`Đề bài cho hàm tuần hoàn $f(x + 2\pi) = f(x)$ hoặc $f(x + 2L) = f(x)$ trên $[-\pi, \pi]$, $[-L, L]$ (thường là đa thức $x, x^2, |x|$ hoặc hàm cho bởi 2 công thức rẽ nhánh) và yêu cầu khai triển thành chuỗi Fourier.`,
        tex`Đề bài hỏi thêm câu phụ: "Tính tổng $S(x)$ của chuỗi Fourier tại điểm gián đoạn $x = x_1$ hoặc tại đầu mút $x = \pi$" $\implies$ dùng ngay **Định lý Dirichlet** $S(x_0) = \frac{f(x_0^-) + f(x_0^+)}{2}$ (mất đúng 10 giây, KHÔNG CẦN phải khai triển cả chuỗi Fourier ra mới tính được $S(x_0)$ đâu nhé!).`,
        tex`Sau khi khai triển chuỗi Fourier xong, đề bắt suy ra tổng của chuỗi số $\sum_{n=1}^\infty \frac{1}{n^2} = \frac{\pi^2}{6}$ hoặc $\sum_{n=0}^\infty \frac{1}{(2n+1)^2} = \frac{\pi^2}{8}$ bằng cách thay $x = 0$ hoặc $x = \pi$ vào định lý Dirichlet!`
      ],
      patternKeywords: ['chuoi Fourier', 'he so Fourier a0 an bn', 'dinh ly Dirichlet', 'khai trien nua khoang cos sin', 'cos(n pi) = (-1)^n'],
      examTips: [
        tex`**Bẫy số $\frac{a_0}{2}$ nổi tiếng nhất chương Fourier:** Trong công thức tổng chuỗi có **CHIA ĐÔI** là $\frac{a_0}{2} + \sum\dots$ (với $a_0 = \frac{1}{L}\int_{-L}^L f(x)\,dx$)! Rất nhiều bạn tính đúng $a_0 = 4$ rồi khi lắp vào chuỗi lại quên chia $2$, viết thẳng $4 + \sum\dots$ thay vì $\frac{4}{2} + \sum\dots = 2 + \sum\dots$!`,
        tex`**Tuyệt đối KHÔNG gộp tính $a_0$ chung với công thức kết quả tích phân của $a_n$!** Vì khi tích phân $\cos(nx)$ sẽ sinh ra chữ $n$ dưới mẫu số $\frac{\sin(nx)}{n}$ (chỉ hợp lệ khi $n \ge 1$, thay $n = 0$ vào bị chia cho $0$!). Phải tính riêng $a_0$ trước tiên!`,
        tex`Cách tính $S(L)$ tại đầu mút biên của đoạn $[-L, L]$ bằng Định lý Dirichlet: Vì hàm được kéo dài tuần hoàn chu kỳ $2L$, nên giới hạn bên phải biên phải $f(L^+)$ chính là giới hạn bên phải biên trái $f((-L)^+)$! Tức là tại hai đầu mút $\pm L$: $S(\pm L) = \frac{f(L^-) + f((-L)^+)}{2}$!`
      ],
      classicMistakes: [
        tex`Quên chia $2$ ở số hạng tự do $\frac{a_0}{2}$ (hoặc chia $2$ hai lần nếu nhớ lộn công thức của sách dùng $a_0 = \frac{1}{2L}\int_{-L}^L f\,dx$ rồi lại chia $2$ thêm lần nữa!). Hãy thống nhất dùng duy nhất một chuẩn: $a_0 = \frac{1}{L}\int_{-L}^L f\,dx$ và lắp vào chuỗi là $\frac{a_0}{2}$!`,
        tex`Quên dấu trừ hoặc thiếu nhân tử $\frac{1}{n}$ khi tích phân từng phần $\int x\cos(nx)\,dx$ và $\int x\sin(nx)\,dx$! Nhớ kiểm tra: nguyên hàm của $\cos(nx)$ là $+\frac{\sin(nx)}{n}$, của $\sin(nx)$ là $-\frac{\cos(nx)}{n}$!`,
        tex`Kiểm tra tính chẵn/lẻ sai trên hàm rẽ nhánh: Ví dụ $f(x) = \begin{cases} 0 & (-\pi \le x < 0) \\ x & (0 \le x \le \pi) \end{cases}$ KHÔNG chẵn cũng KHÔNG lẻ (không được áp dụng công thức gấp đôi từ $0$ đến $\pi$, mà phải tách tích phân $\int_{-\pi}^0 0\,dx + \int_0^\pi \dots dx$)!`
      ],
      prerequisiteIds: ['pre-int-basic-table', 'pre-trig-special-angles', 'pre-deriv-power-rad', 'pre-arith-sign-add'],
      relatedFormulaIds: ['tcc2-ch6-taylor-maclaurin', 'tcc2-ch6-positive-comparison-riemann'],
      workedExamples: [
        {
          id: 'tcc2-ch6-ex-fourier-even-parabola',
          difficulty: 'kho',
          title: 'Khai triển Chuỗi Fourier hàm chẵn f(x) = x² trên [-π, π] và suy ra tổng ∑ 1/n² = π²/6',
          problemStatement: tex`Khai triển hàm số tuần hoàn chu kỳ $2\pi$ xác định bởi $f(x) = x^2$ trên đoạn $[-\pi, \pi]$ thành chuỗi Fourier, từ đó áp dụng định lý Dirichlet tại $x = \pi$ để tính tổng chuỗi Riemann $\sum_{n=1}^{\infty} \frac{1}{n^2}$:`,
          problemLatex: tex`f(x) = x^2 \;\;(-\pi \le x \le \pi,\;\; T = 2\pi) \implies \text{Tìm chuỗi Fourier và tính } \sum_{n=1}^{\infty} \frac{1}{n^2}`,
          goalSummary: tex`Dùng tính chẵn của $f(x) = x^2$ để suy ra ngay $b_n = 0$, tính $a_0$ và tích phân từng phần 2 lần tìm $a_n = \frac{4(-1)^n}{n^2}$, lập chuỗi Fourier rồi thay $x = \pi$ theo định lý Dirichlet để rút ra kết quả kinh điển Euler $\sum_{n=1}^\infty \frac{1}{n^2} = \frac{\pi^2}{6}$.`,
          finalAnswerLatex: tex`x^2 = \frac{\pi^2}{3} + 4\sum_{n=1}^{\infty} \frac{(-1)^n}{n^2}\cos(nx) \;\;(\forall x \in [-\pi, \pi]), \qquad \sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{\pi^2}{6}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Xác định nửa chu kỳ L = π và tận dụng tính CHẴN để triệt tiêu toàn bộ b_n = 0',
              actionTag: 'Xét tính chẵn lẻ',
              latex: tex`L = \hlA{\pi}; \quad f(-x) = (-x)^2 = x^2 = f(x) \;\text{trên } [-\pi, \pi] \implies f \text{ là \hlA{hàm chẵn}} \implies \hlR{b_n = 0 \;\;(\forall n \ge 1)}`,
              transitionLabel: 'Đề bài xuất phát & kiểm tra f(-x) = f(x)',
              explanation: tex`Trên đoạn đối xứng $[-\pi, \pi]$ ($L = \pi$), hàm $f(x) = x^2$ là hàm chẵn. Khi nhân hàm chẵn $x^2$ với hàm lẻ $\sin(nx)$ ta được hàm lẻ $x^2\sin(nx)$, tích phân trên đoạn đối xứng $[-\pi, \pi]$ luôn bằng $0$, vậy $b_n = 0\;\forall n \ge 1$!`,
              narrationText: 'Bước 1. Xác định nửa chu kỳ L bằng pi. Trên đoạn đối xứng từ âm pi đến pi, hàm số f x bằng x bình phương là hàm chẵn vì f của âm x bằng f x. Do đó toàn bộ các hệ số của hàm sin là b n đều bằng 0 với mọi n từ 1 trở đi.',
              durationMs: 4700,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch6-fourier-series',
                  role: 'primary',
                  whyUsed: 'Tính chất chuỗi Fourier của hàm chẵn trên đoạn đối xứng [-L, L]: mọi b_n = 0.',
                  mappings: [
                    { symbolLatex: tex`L`, expressionLatex: tex`\pi`, note: 'Nửa chu kỳ của đoạn [-pi, pi]' },
                    { symbolLatex: tex`b_n`, expressionLatex: tex`0`, note: 'Triệt tiêu nhờ hàm chẵn' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đoạn khai triển đối xứng qua $0$ ($[-\pi, \pi]$ hoặc $[-L, L]$) là PHẢI kiểm tra chẵn/lẻ ngay bước 1!`,
                whyThisStep: tex`Một dòng nhận xét tính chẵn giúp bạn cắt bỏ hẳn 50% khối lượng tính toán của cả bài!`,
                pitfallToAvoid: tex`Nếu đề cho đoạn KHÔNG đối xứng như $[0, 2\pi]$ với $f(x) = x^2$ (kéo dài tuần hoàn), thì đồ thị không đối xứng qua trục tung nên $b_n \ne 0$ đâu nhé!`
              }
            },
            {
              stepIndex: 2,
              title: 'Tính hệ số tự do a₀ bằng công thức gấp đôi tích phân trên [0, π]',
              actionTag: 'Tính hệ số a₀',
              latex: tex`a_0 = \frac{2}{\pi}\int_0^\pi \hlT{x^2}\,dx = \frac{2}{\pi}\left[\hlA{\frac{x^3}{3}}\right]_0^\pi = \frac{2}{\pi} \cdot \frac{\pi^3}{3} = \hlR{\frac{2\pi^2}{3}} \implies \frac{a_0}{2} = \hlR{\frac{\pi^2}{3}}`,
              transitionLabel: 'Áp dụng a₀ = (2/π) ∫₀^π x² dx và tính sẵn luôn a₀/2',
              explanation: tex`Vì $x^2$ là hàm chẵn, $\frac{1}{\pi}\int_{-\pi}^\pi x^2\,dx = \frac{2}{\pi}\int_0^\pi x^2\,dx = \frac{2}{\pi}\cdot\frac{\pi^3}{3} = \frac{2\pi^2}{3}$. Mẹo vàng chống quên: Tính sẵn luôn $\frac{a_0}{2} = \frac{\pi^2}{3}$ đóng khung để sẵn đó!`,
              narrationText: 'Bước 2. Tính hệ số a không bằng công thức hàm chẵn: 2 chia pi nhân tích phân từ 0 đến pi của x bình phương d x. Nguyên hàm là x mũ 3 chia 3, thay cận pi được 2 pi bình chia 3. Ta chia đôi sẵn luôn được a không chia 2 bằng pi bình phương phần 3.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch6-fourier-series',
                  role: 'primary',
                  whyUsed: 'Công thức tính hệ số a_0 cho hàm chẵn trên [-pi, pi].',
                  mappings: [
                    { symbolLatex: tex`a_0 = \frac{2}{L}\int_0^L f(x)\,dx`, expressionLatex: tex`\frac{2\pi^2}{3}`, note: 'Hệ số a_0' },
                    { symbolLatex: tex`\frac{a_0}{2}`, expressionLatex: tex`\frac{\pi^2}{3}`, note: 'Số hạng hằng trong chuỗi Fourier' }
                  ]
                },
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Nguyên hàm của x^2 là x^3 / 3.',
                  mappings: [
                    { symbolLatex: tex`\int x^2\,dx`, expressionLatex: tex`\frac{x^3}{3}`, note: 'Nguyên hàm lũy thừa' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Ghi luôn $\frac{a_0}{2} = \frac{\pi^2}{3}$ ngay cuối dòng tính $a_0$.`,
                whyThisStep: tex`Thói quen viết sẵn $\frac{a_0}{2}$ ngay lúc này triệt tiêu 100% nguy cơ quên chia đôi khi ráp chuỗi ở cuối bài!`,
                pitfallToAvoid: tex`Rút gọn đúng lũy thừa của $\pi$: $\frac{\pi^3}{\pi} = \pi^2$.`
              }
            },
            {
              stepIndex: 3,
              title: 'Thiết lập tích phân hệ số a_n (n ≥ 1) và tích phân từng phần lần 1',
              actionTag: 'Từng phần lần 1',
              latex: tex`\begin{aligned} a_n &= \frac{2}{\pi}\int_0^\pi \hlT{x^2}\hlA{\cos(nx)\,dx} \quad \left(u = x^2 \Rightarrow du = 2x\,dx;\;\; dv = \cos(nx)\,dx \Rightarrow v = \frac{\sin(nx)}{n}\right) \\ &= \frac{2}{\pi}\left(\left[x^2 \cdot \hlC{\frac{\sin(nx)}{n}}\right]_0^\pi - \int_0^\pi \frac{\sin(nx)}{n} \cdot 2x\,dx\right) = \hlR{-\frac{4}{n\pi}\int_0^\pi x\sin(nx)\,dx} \end{aligned}`,
              transitionLabel: 'Đặt u = x², dv = cos(nx)dx; phần thế cận triệt tiêu vì sin(nπ) = sin(0) = 0',
              explanation: tex`Với $n \ge 1$, tích phân từng phần lần 1: $u = x^2 \implies du = 2x\,dx$; $dv = \cos(nx)\,dx \implies v = \frac{\sin(nx)}{n}$. Tại hai cận $x = \pi$ và $x = 0$, ta có $\sin(n\pi) = 0$ và $\sin 0 = 0$ nên cụm $\left[\frac{x^2\sin(nx)}{n}\right]_0^\pi = 0$ biến mất sạch! Đưa $\frac{2}{n}$ ra ngoài nhân với $-\frac{2}{\pi}$ được $-\frac{4}{n\pi}\int_0^\pi x\sin(nx)\,dx$.`,
              narrationText: 'Bước 3. Tính hệ số a n với n lớn hơn hoặc bằng 1 bằng tích phân từng phần lần thứ nhất: đặt u bằng x bình phương, d v bằng cos n x d x suy ra v bằng sin n x chia n. Phần thế cận bằng 0 vì sin của n pi và sin 0 đều bằng 0. Đưa hằng số ra ngoài ta còn âm 4 chia n pi nhân tích phân từ 0 đến pi của x nhân sin n x d x.',
              durationMs: 5300,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch6-fourier-series',
                  role: 'primary',
                  whyUsed: 'Công thức hệ số a_n của hàm chẵn và đẳng thức lượng giác sin(n*pi) = 0.',
                  mappings: [
                    { symbolLatex: tex`\sin(n\pi)`, expressionLatex: tex`0`, note: 'Triệt tiêu phần thế cận uv' }
                  ]
                },
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Nguyên hàm của cos(nx) theo x là sin(nx) / n.',
                  mappings: [
                    { symbolLatex: tex`\int \cos(nx)\,dx`, expressionLatex: tex`\frac{\sin(nx)}{n}`, note: 'Chia cho hệ số n của góc nx' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mọi cụm chứa $\sin(n\pi)$ tại cận $\pi$ và $\sin 0$ tại cận $0$ đều bằng $0$ ngay lập tức!`,
                whyThisStep: tex`Hạ bậc đa thức từ $x^2$ xuống bậc nhất $x$. Chỉ cần từng phần thêm 1 lần nữa là mất hẳn đa thức!`,
                pitfallToAvoid: tex`Đừng quên mẫu số $n$ khi lấy nguyên hàm $\int \cos(nx)\,dx = \frac{\sin(nx)}{n}$!`
              }
            },
            {
              stepIndex: 4,
              title: 'Tích phân từng phần lần 2 cho ∫₀^π x sin(nx) dx',
              actionTag: 'Từng phần lần 2',
              latex: tex`\begin{aligned} &\text{Đặt } u_2 = x \Rightarrow du_2 = dx; \quad dv_2 = \sin(nx)\,dx \Rightarrow v_2 = \hlM{-\frac{\cos(nx)}{n}} \\ &\int_0^\pi x\sin(nx)\,dx = \left[\hlT{-\frac{x\cos(nx)}{n}}\right]_0^\pi - \int_0^\pi \left(-\frac{\cos(nx)}{n}\right)dx = -\frac{\pi\cos(n\pi)}{n} + 0 + \left[\hlC{\frac{\sin(nx)}{n^2}}\right]_0^\pi = \hlR{-\frac{\pi(-1)^n}{n}} \end{aligned}`,
              transitionLabel: 'Lấy nguyên hàm sin(nx) ra -cos(nx)/n và thay cos(nπ) = (-1)ⁿ',
              explanation: tex`Tích phân từng phần lần 2: $u_2 = x \implies du_2 = dx$; $dv_2 = \sin(nx)\,dx \implies v_2 = -\frac{\cos(nx)}{n}$.
- Cụm đầu $\left[-\frac{x\cos(nx)}{n}\right]_0^\pi$: tại $x = \pi$ bằng $-\frac{\pi\cos(n\pi)}{n} = -\frac{\pi(-1)^n}{n}$; tại $x = 0$ có thừa số $x = 0$ nên bằng $0$.
- Cụm tích phân còn lại $+\frac{1}{n}\int_0^\pi \cos(nx)\,dx = \left[\frac{\sin(nx)}{n^2}\right]_0^\pi = 0$ vì $\sin(n\pi) = \sin 0 = 0$!`,
              narrationText: 'Bước 4. Tích phân từng phần lần thứ hai cho tích phân của x nhân sin n x: đặt u 2 bằng x, d v 2 bằng sin n x d x suy ra v 2 bằng trừ cos n x chia n. Thay cận từ 0 đến pi: phần tích phân của cos n x lại ra sin n x nên bằng 0 tại hai cận; phần thế cận chỉ còn âm pi nhân cos của n pi chia n. Thay cos của n pi bằng âm 1 mũ n, ta thu được trừ pi nhân âm 1 mũ n chia n.',
              durationMs: 5500,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch6-fourier-series',
                  role: 'primary',
                  whyUsed: 'Thay giá trị lượng giác chuẩn cos(n*pi) = (-1)^n và sin(n*pi) = 0.',
                  mappings: [
                    { symbolLatex: tex`\cos(n\pi)`, expressionLatex: tex`(-1)^n`, note: 'Đổi cos(n*pi) sang (-1)^n' }
                  ]
                },
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Nguyên hàm của sin(nx) là -cos(nx) / n.',
                  mappings: [
                    { symbolLatex: tex`\int \sin(nx)\,dx`, expressionLatex: tex`-\frac{\cos(nx)}{n}`, note: 'Chú ý dấu trừ của nguyên hàm sin' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tại cận dưới $x = 0$, dù $\cos 0 = 1 \ne 0$ nhưng nhờ nhân với $x = 0$ nên $-0 \cdot \cos 0 / n = 0$! (Còn nếu không có chữ $x$ nhân kèm thì $\cos 0 = 1$ KHÔNG bằng $0$ đâu nhé!).`,
                whyThisStep: tex`Tính xong trọn vẹn tích phân con để lắp lại vào $a_n$.`,
                pitfallToAvoid: tex`Luôn đổi $\cos(n\pi) = (-1)^n$ để biểu thức $a_n$ hiện rõ quy luật đan dấu chuẩn!`
              }
            },
            {
              stepIndex: 5,
              title: 'Rút gọn biểu thức hệ số a_n và viết hoàn chỉnh Chuỗi Fourier của f(x)',
              actionTag: 'Chốt a_n & Lập chuỗi',
              latex: tex`a_n = \left(-\frac{4}{n\hlC{\pi}}\right) \cdot \left(-\frac{\hlC{\pi}(-1)^n}{n}\right) = \hlR{\frac{4(-1)^n}{n^2}} \implies x^2 \sim \hlR{\frac{\pi^2}{3} + 4\sum_{n=1}^{\infty} \frac{(-1)^n}{n^2}\cos(nx)}`,
              transitionLabel: 'Nhân hai dấu âm thành dương, giản ước π và lắp a₀/2, a_n, b_n = 0 vào chuỗi',
              explanation: tex`Nhân $-\frac{4}{n\pi}$ với $-\frac{\pi(-1)^n}{n}$: hai dấu âm nhân nhau thành dương $(+)$, giản ước $\pi$ ở tử và mẫu, $n \cdot n = n^2$, ta được $a_n = \frac{4(-1)^n}{n^2}$. Lắp $\frac{a_0}{2} = \frac{\pi^2}{3}$, $a_n = \frac{4(-1)^n}{n^2}$ và $b_n = 0$ vào công thức chuỗi Fourier!`,
              narrationText: 'Bước 5. Nhân trừ 4 chia n pi với trừ pi nhân âm 1 mũ n chia n: âm nhân âm thành dương và giản ước pi, ta tìm được a n bằng 4 nhân âm 1 mũ n chia n bình phương. Lắp a không chia 2 bằng pi bình chia 3 và a n vào công thức, ta được khai triển chuỗi Fourier hoàn chỉnh của hàm x bình phương.',
              durationMs: 4900,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch6-fourier-series',
                  role: 'primary',
                  whyUsed: 'Ráp các hệ số a_0/2, a_n, b_n thành chuỗi lượng giác Fourier trên [-pi, pi].',
                  mappings: [
                    { symbolLatex: tex`\frac{a_0}{2} + \sum a_n\cos(nx)`, expressionLatex: tex`\frac{\pi^2}{3} + 4\sum_{n=1}^\infty \frac{(-1)^n}{n^2}\cos(nx)`, note: 'Chuỗi Fourier của x^2' }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-mul',
                  role: 'prerequisite',
                  whyUsed: 'Quy tắc nhân hai số âm (-)*(-) = (+).',
                  mappings: [
                    { symbolLatex: tex`(-A)(-B) = +AB`, expressionLatex: tex`\frac{4(-1)^n}{n^2}`, note: 'Hai dấu trừ triệt tiêu nhau' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mẫu số của hệ số Fourier là $n^2$ nên chuỗi hội tụ tuyệt đối và đều trên toàn $\mathbb{R}$!`,
                whyThisStep: tex`Hoàn thành yêu cầu chính thứ nhất: tìm chuỗi Fourier.`,
                pitfallToAvoid: tex`Kiểm tra lại xem số hạng đầu đã là $\frac{a_0}{2} = \frac{\pi^2}{3}$ chưa (không phải $\frac{2\pi^2}{3}$!).`
              }
            },
            {
              stepIndex: 6,
              title: 'Áp dụng Định lý Dirichlet tại đầu mút biên x = π',
              actionTag: 'Dùng Định lý Dirichlet',
              latex: tex`\text{Tại } x = \pi:\; \begin{cases} f(\pi^-) = \pi^2 \\ f(\pi^+) = f\big((-\pi)^+\big) = (-\pi)^2 = \pi^2 \end{cases} \implies S(\pi) = \frac{f(\pi^-) + f(\pi^+)}{2} = \frac{\pi^2 + \pi^2}{2} = \hlR{\pi^2}`,
              transitionLabel: 'Kiểm tra tính liên tục tuần hoàn tại biên x = π bằng Định lý Dirichlet',
              explanation: tex`Hàm $f(x) = x^2$ trên $[-\pi, \pi]$ có hai đầu mút bằng nhau: $f(-\pi) = (-\pi)^2 = \pi^2 = f(\pi)$, nên khi kéo dài tuần hoàn với chu kỳ $2\pi$, hàm số liên tục tại mọi điểm kể cả tại $x = \pi$! Theo định lý Dirichlet, tổng chuỗi Fourier tại $x = \pi$ đúng bằng $S(\pi) = \pi^2$ (và dấu $\sim$ ở Bước 5 trở thành dấu bằng $=$ trên toàn đoạn $[-\pi, \pi]$!).`,
              narrationText: 'Bước 6. Áp dụng định lý hội tụ Dirichlet tại đầu mút x bằng pi: vì giá trị hàm tại âm pi và dương pi đều bằng pi bình phương nên hàm kéo dài tuần hoàn liên tục tại x bằng pi. Do đó tổng của chuỗi Fourier tại x bằng pi đúng bằng pi bình phương.',
              durationMs: 4900,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch6-fourier-series',
                  role: 'primary',
                  whyUsed: 'Định lý Dirichlet xác định giá trị hội tụ S(pi) của chuỗi Fourier tại điểm biên.',
                  mappings: [
                    { symbolLatex: tex`\frac{f(\pi^-) + f((-\pi)^+)}{2}`, expressionLatex: tex`\frac{\pi^2 + \pi^2}{2} = \pi^2`, note: 'Liên tục tại biên tuần hoàn' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Muốn biến chuỗi đan dấu $(-1)^n\cos(nx)$ thành chuỗi toàn dấu cộng $\sum \frac{1}{n^2}$, ta cần chọn $x$ sao cho $\cos(nx) = (-1)^n$ để $(-1)^n \cdot (-1)^n = 1$ — đó chính là điểm $x = \pi$!`,
                whyThisStep: tex`Xác định vế trái của phương trình tại $x = \pi$ bằng $\pi^2$.`,
                pitfallToAvoid: tex`Nếu hàm không khớp hai đầu mút (ví dụ $f(x) = x$ có $f(-\pi) = -\pi \ne \pi = f(\pi)$), thì tại $x = \pi$ định lý Dirichlet cho $S(\pi) = \frac{\pi + (-\pi)}{2} = 0$ chứ không phải bằng $f(\pi)$ đâu nhé!`
              }
            },
            {
              stepIndex: 7,
              title: 'Thay x = π vào đẳng thức chuỗi Fourier để giải tìm tổng Euler ∑ 1/n² = π²/6',
              actionTag: 'Thay x = π & Giải phương trình',
              latex: tex`\begin{aligned} \pi^2 &= \frac{\pi^2}{3} + 4\sum_{n=1}^{\infty} \frac{(-1)^n}{n^2}\hlT{\cos(n\pi)} = \frac{\pi^2}{3} + 4\sum_{n=1}^{\infty} \frac{\hlA{(-1)^n \cdot (-1)^n}}{n^2} = \frac{\pi^2}{3} + 4\sum_{n=1}^{\infty} \frac{1}{n^2} \\ \implies 4\sum_{n=1}^{\infty} \frac{1}{n^2} &= \pi^2 - \frac{\pi^2}{3} = \hlT{\frac{2\pi^2}{3}} \implies \sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{2\pi^2}{3 \cdot 4} = \hlR{\frac{\pi^2}{6}} \end{aligned}`,
              transitionLabel: 'Thay cos(nπ) = (-1)ⁿ, dùng (-1)²ⁿ = 1 và chuyển vế chia cho 4',
              explanation: tex`Thay $x = \pi$ vào chuỗi: $\cos(n\pi) = (-1)^n$, nhân với $(-1)^n$ có sẵn thành $[(-1)^n]^2 = (-1)^{2n} = 1$! Chuyển $\frac{\pi^2}{3}$ sang vế trái: $\pi^2 - \frac{\pi^2}{3} = \frac{2\pi^2}{3}$. Chia cả hai vế cho $4$ ta chứng minh được đẳng thức Basel huyền thoại của Euler: $\sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{\pi^2}{6}$!`,
              narrationText: 'Bước 7. Thay x bằng pi vào đẳng thức chuỗi Fourier: cos của n pi bằng âm 1 mũ n, nhân với âm 1 mũ n bằng dương 1. Chuyển pi bình chia 3 sang vế trái được pi bình trừ pi bình chia 3 bằng 2 pi bình chia 3. Chia hai vế cho 4 và rút gọn, ta thu được tổng của chuỗi 1 phần n bình phương đúng bằng pi bình phương chia 6.',
              durationMs: 5300,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: 'Nhân hai lũy thừa (-1)^n * (-1)^n = (-1)^(2n) = 1.',
                  mappings: [
                    { symbolLatex: tex`(-1)^n \cdot (-1)^n`, expressionLatex: tex`(-1)^{2n} = 1`, note: 'Mũ chẵn của -1 luôn bằng +1' }
                  ]
                },
                {
                  formulaId: 'pre-alg-transpose',
                  role: 'prerequisite',
                  whyUsed: 'Chuyển vế trừ pi^2 / 3 và chia hai vế cho 4.',
                  mappings: [
                    { symbolLatex: tex`4S = \frac{2\pi^2}{3}`, expressionLatex: tex`S = \frac{\pi^2}{6}`, note: 'Rút gọn 2 / 12 = 1 / 6' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mẹo thưởng thêm: Nếu thay $x = 0$ (nơi $\cos 0 = 1$) vào chính chuỗi này, bạn sẽ tính ra luôn tổng đan dấu $\sum_{n=1}^\infty \frac{(-1)^{n-1}}{n^2} = \frac{\pi^2}{12}$!`,
                whyThisStep: tex`Thấy được sức mạnh kỳ diệu của Giải tích Fourier: dùng sóng lượng giác để tính tổng chính xác của các nghịch đảo số chính phương!`,
                pitfallToAvoid: tex`Khi chia $\frac{2\pi^2}{3}$ cho $4$, nhân $4$ xuống mẫu được $\frac{2\pi^2}{12} = \frac{\pi^2}{6}$ (đừng nhân nhầm $4$ lên tử!).`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc2-ch6-q-fourier-1',
          question: tex`Cho hàm số $f(x)$ tuần hoàn với chu kỳ $2\pi$, xác định trên $[-\pi, \pi)$ bởi $f(x) = \begin{cases} -1 & \text{khi } -\pi \le x < 0 \\ 3 & \text{khi } 0 \le x < \pi \end{cases}$. Theo định lý hội tụ Dirichlet, tại điểm gián đoạn $x = 0$, chuỗi Fourier của $f(x)$ hội tụ về giá trị $S(0)$ bằng bao nhiêu?`,
          options: [
            tex`1`,
            tex`3`,
            tex`2`,
            tex`0`
          ],
          correctIndex: 0,
          explanation: tex`Tại điểm nhảy bậc $x = 0$, giới hạn trái là $f(0^-) = -1$ và giới hạn phải là $f(0^+) = 3$. Theo định lý Dirichlet, chuỗi Fourier hội tụ về trung bình cộng $S(0) = \frac{f(0^-) + f(0^+)}{2} = \frac{-1 + 3}{2} = \frac{2}{2} = 1$ (không cần tính bất kỳ hệ số $a_n, b_n$ nào!).`
        },
        {
          id: 'tcc2-ch6-q-fourier-2',
          question: tex`Khi khai triển hàm số $f(x) = x^3 - 2\sin x$ trên đoạn đối xứng $[-2, 2]$ (chu kỳ $T = 4$) thành chuỗi Fourier, khẳng định nào dưới đây về các hệ số Fourier là ĐÚNG?`,
          options: [
            tex`$a_0 = 0$ và $a_n = 0$ với mọi $n \ge 1$ vì $f(x)$ là hàm lẻ.`,
            tex`$b_n = 0$ với mọi $n \ge 1$ vì $f(x)$ là hàm chẵn.`,
            tex`$a_0 \ne 0$, nhưng $a_n = 0$ với mọi $n \ge 1$.`,
            tex`Cả $a_n$ và $b_n$ đều khác $0$ với mọi $n \ge 1$.`
          ],
          correctIndex: 0,
          explanation: tex`Ta có $f(-x) = (-x)^3 - 2\sin(-x) = -x^3 + 2\sin x = -(x^3 - 2\sin x) = -f(x)$ với mọi $x \in [-2, 2]$. Vậy $f(x)$ là **hàm lẻ** trên đoạn đối xứng $[-2, 2]$, suy ra chuỗi Fourier của nó chỉ chứa các số hạng $\sin$, tức là $a_0 = 0$ và $a_n = 0\;\forall n \ge 1$!`
        }
      ]
    }
  ];

  if (typeof window !== 'undefined' && window.MathRegistry) {
    window.MathRegistry.registerFormulas(FORMULAS);
  }
})();
