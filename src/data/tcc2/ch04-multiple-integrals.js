(function () {
  'use strict';
  const tex = String.raw;

  const FORMULAS = [
    // =========================================================================
    // 1. TÍCH PHÂN KÉP TRONG ĐỀ-CÁC & KỸ THUẬT ĐỔI THỨ TỰ LẤY TÍCH PHÂN
    // =========================================================================
    {
      id: 'tcc2-ch4-double-integral-cartesian-order',
      kind: 'main',
      courseId: 'tcc2',
      chapterId: 'tcc2-ch4-multiple-integrals',
      order: 1,
      title: 'Tích phân kép trong tọa độ Đề-các và Kỹ thuật đổi thứ tự lấy tích phân',
      shortTitle: 'Tích phân kép Đề-các & Đổi thứ tự',
      universityTopic: 'Giải tích nhiều biến — Định lý Fubini & Đổi thứ tự lấy tích phân kép',
      level: 'trung-binh',
      formulaLatex: tex`\iint\limits_D f(x, y)\,dx\,dy = \int_a^b dx \int_{y_1(x)}^{y_2(x)} f(x, y)\,dy = \int_c^d dy \int_{x_1(y)}^{x_2(y)} f(x, y)\,dx`,
      conditionsLatex: tex`f(x, y) \text{ liên tục trên miền đóng bị chặn } D; \quad \text{Cận NGOÀI luôn là hai HẰNG SỐ, cận TRONG có thể phụ thuộc biến ngoài}`,
      plainLanguage: tex`Tích phân kép $\iint_D f(x,y)\,dx\,dy$ chính là thể tích khối trụ đứng có đáy là mảnh đất $D$ và mái vòm là mặt $z = f(x,y)$. Định lý Fubini cho phép ta cắt ổ bánh mì 3D này thành từng lát phẳng rồi tính 2 lần tích phân 1 biến liên tiếp từ TRONG ra NGOÀI (ngược với đạo hàm riêng nhưng cùng nguyên tắc: khi tính tích phân bên trong theo $y$ thì đóng băng $x$ là hằng số!). Đặc biệt, có những bài để thứ tự $dy$ trước thì nguyên hàm BẾ TẮC hoàn toàn (như $\int e^{y^2} dy$), nhưng chỉ cần vẽ lại miền $D$ rồi ĐỔI THỨ TỰ sang lấy theo $x$ trước thì nguyên hàm bung ra dễ như ăn kẹo!`,
      miniExampleLatex: tex`\int_0^1 dx \int_0^x 2xy\,dy = \int_0^1 \left[x y^2\right]_{y=0}^{y=x} dx = \int_0^1 x^3\,dx = \frac{1}{4}`,
      miniExampleNote: tex`Tính tích phân trong theo $y$ trước (coi $x$ là hằng số): $\int_0^x 2xy\,dy = x y^2 \big|_0^x = x^3$, rồi mới lấy tích phân ngoài theo $x$ từ $0$ đến $1$.`,
      variants: [
        {
          title: 'Tách tích hai tích phân một biến độc lập trên miền Hình chữ nhật D = [a, b] × [c, d]',
          latex: tex`D = [a, b] \times [c, d] \text{ và } f(x, y) = g(x)\cdot h(y) \implies \iint\limits_D g(x)h(y)\,dx\,dy = \left(\int_a^b g(x)\,dx\right) \cdot \left(\int_c^d h(y)\,dy\right)`,
          note: tex`CHỈ được tách thành tích 2 tích phân riêng rẽ khi CẢ 4 CẬN ĐỀU LÀ HẰNG SỐ (miền hình chữ nhật) VÀ hàm dưới dấu tích phân tách được thành tích $g(x)\cdot h(y)$!`
        },
        {
          title: 'Quy tắc bắn tia tìm cận trong: Quét dọc (theo y) vs Quét ngang (theo x)',
          latex: tex`\text{Bắn tia }\uparrow \text{ song song } Oy:\; y_{\text{vào}}(x) \le y \le y_{\text{ra}}(x); \qquad \text{Bắn tia }\rightarrow \text{ song song } Ox:\; x_{\text{vào}}(y) \le x \le x_{\text{ra}}(y)`,
          note: tex`Tưởng tượng bắn mũi tên xuyên qua miền $D$ theo chiều dương của trục: chạm đường biên nào TRƯỚC là cận dưới, xuyên ra khỏi đường biên nào SAU là cận trên!`
        }
      ],
      patternRecognition: [
        tex`Đề bài yêu cầu "Đổi thứ tự lấy tích phân trong tích phân lặp $\int_a^b dx \int_{y_1(x)}^{y_2(x)} f(x, y)\,dy$".`,
        tex`Tích phân bên trong chứa các hàm KHÔNG CÓ NGUYÊN HÀM SƠ CẤP như $\int e^{y^2}\,dy$, $\int \frac{\sin y}{y}\,dy$, $\int \cos(x^2)\,dx$, $\int \sqrt{1 + y^3}\,dy$ — dấu hiệu 100% BẮT BUỘC phải đổi thứ tự lấy tích phân!`,
        tex`Tính tích phân kép trên miền $D$ giới hạn bởi đường thẳng và parabol (ví dụ $y = x$ và $y = x^2$).`
      ],
      patternKeywords: [
        'tich phan kep',
        'doi thu tu lay tich phan',
        'dinh ly Fubini',
        'e^(y^2)',
        'sin y / y',
        'xac dinh can tich phan kep'
      ],
      examTips: [
        tex`Luật bất thành văn để tự bắt lỗi trong 1 giây: HAI CẬN NGOÀI CÙNG của tích phân kép BẮT BUỘC PHẢI LÀ SỐ HẰNG (tuyệt đối không bao giờ được chứa chữ $x$ hay $y$!). Nếu viết cận ngoài mà còn dính chữ biến, chắc chắn 100% bạn đã đặt ngược thứ tự trong - ngoài!`,
        tex`Khi đổi thứ tự từ $\int_0^1 dx \int_x^{\sqrt{x}} f\,dy$: hãy đọc ngược thành hệ bất phương trình $\begin{cases} 0 \le x \le 1 \\ x \le y \le \sqrt{x} \end{cases}$, vẽ 2 đường $y = x$ và $y = \sqrt{x}$ ra nháp rồi bắn tia nằm ngang từ trái sang phải để đọc cận mới của $x$ theo $y$!`
      ],
      classicMistakes: [
        tex`Đổi thứ tự lấy tích phân theo kiểu "đảo đại dấu tích phân giữ nguyên cận" ($\int_0^1 dx \int_0^x dy$ viết bừa thành $\int_0^x dy \int_0^1 dx$) — SAI NGHIÊM TRỌNG vì cận ngoài biến thành chữ $x$!`,
        tex`Khi thế cận trên và cận dưới cho tích phân bên trong $\left[F(x, y)\right]_{y = x}^{y = 1}$, thế nhầm vào chữ $x$ thay vì thế vào chữ $y$ (vì thế nên ghi rõ $y = x$ và $y = 1$ ở chân dấu gạch thẳng!).`
      ],
      prerequisiteIds: [
        'pre-int-basic-table',
        'pre-deriv-chain-basic',
        'pre-eq-linear-ineq',
        'pre-rad-nth-rules'
      ],
      relatedFormulaIds: [
        'tcc2-ch4-double-integral-jacobian-polar',
        'tcc2-ch4-triple-integral-cylindrical-spherical',
        'tcc2-ch4-multiple-integral-applications'
      ],
      workedExamples: [
        {
          id: 'tcc2-ch4-ex-order-01',
          difficulty: 'trung-binh',
          title: 'Đổi thứ tự lấy tích phân để giải cứu nguyên hàm bất khả thi e^(y²)',
          problemStatement: 'Bằng cách đổi thứ tự lấy tích phân, hãy tính giá trị của tích phân kép sau:',
          problemLatex: tex`I = \int_0^1 dx \int_x^1 e^{y^2}\,dy`,
          goalSummary: 'Khôi phục miền tam giác D từ các cận cũ, vẽ hình và bắn tia ngang đổi sang thứ tự lấy theo x trước (tạo ra thừa số y·e^(y²)), sau đó đổi biến u = y² tính ra kết quả.',
          finalAnswerLatex: tex`I = \frac{e - 1}{2}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Phát hiện nguyên hàm sơ cấp bế tắc và khôi phục hệ bất phương trình miền D',
              actionTag: 'Khôi phục miền D',
              latex: tex`I = \int_{\hlT{0}}^{\hlT{1}} dx \int_{\hlT{x}}^{\hlT{1}} \underbrace{e^{y^2}}_{\text{bế tắc theo } y!}\,dy \implies D:\; \begin{cases} \hlR{0 \le x \le 1} \\ \hlR{x \le y \le 1} \end{cases}`,
              transitionLabel: 'Đề bài xuất phát → Đọc cận ra hệ bất phương trình',
              explanation: tex`Nếu cố tính tích phân bên trong $\int_x^1 e^{y^2}\,dy$ trước, ta bế tắc ngay vì $e^{y^2}$ không có nguyên hàm sơ cấp! Do đó ta đọc ngược các cận để tìm lại miền $D$: biến ngoài $x$ chạy từ $0$ đến $1$, biến trong $y$ chạy từ đường thẳng dưới $y = x$ lên đường thẳng ngang trên $y = 1$.`,
              narrationText: 'Bước một, nhận thấy hàm e mũ y bình không có nguyên hàm sơ cấp theo y, ta bắt buộc phải đổi thứ tự lấy tích phân. Từ các cận đã cho, ta đọc được miền D xác định bởi x từ 0 đến 1 và y từ x đến 1.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch4-double-integral-cartesian-order',
                  role: 'primary',
                  whyUsed: 'Giải mã tích phân lặp thành hệ bất phương trình mô tả miền phẳng D.',
                  mappings: [
                    { symbolLatex: tex`a \le x \le b`, expressionLatex: tex`0 \le x \le 1`, note: 'Cận hằng số của biến ngoài cũ' },
                    { symbolLatex: tex`y_1(x) \le y \le y_2(x)`, expressionLatex: tex`x \le y \le 1`, note: 'Cận hàm số của biến trong cũ' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cụm $\int e^{y^2}\,dy$ xuất hiện ở tích phân bên trong.`,
                whyThisStep: tex`Không thể đổi thứ tự mù quáng nếu chưa dựng lại đúng hình học của miền $D$.`,
                pitfallToAvoid: tex`Tuyệt đối đừng viết bịa $\int e^{y^2}\,dy = \frac{e^{y^2}}{2y}$ (chia cho đạo hàm chứa biến $2y$ là sai hoàn toàn bản chất tích phân!).`
              }
            },
            {
              stepIndex: 2,
              title: 'Quét tia ngang xác định cận mới khi lấy tích phân theo x trước, y sau',
              actionTag: 'Bắn tia ngang tìm cận mới',
              latex: tex`D = \left\{(x,y)\;\middle|\; 0 \le x \le y \le 1\right\} \implies \text{Quét ngang theo } x:\; \begin{cases} \hlR{0 \le y \le 1} & (\text{cận ngoài hằng số}) \\ \hlR{0 \le x \le y} & (\text{cận trong theo } y) \end{cases}`,
              transitionLabel: 'Gộp 0 ≤ x ≤ y ≤ 1 và chiếu lên trục Oy',
              explanation: tex`Miền $D$ là tam giác vuông giới hạn bởi trục tung $x = 0$ (bên trái), đường phân giác $x = y$ (bên phải) và đường $y = 1$ (phía trên), gộp gọn là chuỗi bất đẳng thức $0 \le x \le y \le 1$. Khi chọn $y$ làm biến ngoài: độ cao $y$ trải từ $0$ đến $1$; với mỗi $y$ cố định, bắn tia ngang từ trái sang phải thấy $x$ đi vào tại trục tung $x = 0$ và đi ra tại đường $x = y$.`,
              narrationText: 'Bước hai, gộp hệ điều kiện thành chuỗi 0 nhỏ hơn hoặc bằng x nhỏ hơn hoặc bằng y nhỏ hơn hoặc bằng 1. Khi đổi y ra làm biến ngoài, y chạy từ hằng số 0 đến 1; còn bắn tia ngang theo chiều x thì x đi vào từ đường x bằng 0 và đi ra ở đường x bằng y.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch4-double-integral-cartesian-order',
                  role: 'primary',
                  whyUsed: 'Xác định bộ cận mới khi chiếu miền D lên trục Oy và bắn tia song song trục Ox.',
                  mappings: [
                    { symbolLatex: tex`c \le y \le d`, expressionLatex: tex`0 \le y \le 1`, note: 'Cận ngoài mới theo y (hằng số)' },
                    { symbolLatex: tex`x_1(y) \le x \le x_2(y)`, expressionLatex: tex`0 \le x \le y`, note: 'Cận trong mới theo x' }
                  ]
                },
                {
                  formulaId: 'pre-eq-linear-ineq',
                  role: 'prerequisite',
                  whyUsed: 'Tính chất bắc cầu của bất đẳng thức kép 0 <= x <= y <= 1.',
                  mappings: [
                    { symbolLatex: tex`0 \le x \text{ và } x \le y \le 1`, expressionLatex: tex`0 \le y \le 1,\; 0 \le x \le y`, note: 'Tách cận theo thứ tự mới' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cận dưới của $x$ mới là $x = 0$, cận trên là $x = y$ (KHÔNG PHẢI từ $y$ đến $1$!).`,
                whyThisStep: tex`Chuỗi bất đẳng thức $0 \le x \le y \le 1$ giúp bạn nhìn bằng đại số kiểm chứng hình vẽ cực chuẩn: $x$ bị kẹp giữa $0$ và $y$!`,
                pitfallToAvoid: tex`Kiểm tra quy tắc vàng: hai cận ngoài của $y$ là $0$ và $1$ (đều là hằng số — chuẩn!).`
              }
            },
            {
              stepIndex: 3,
              title: 'Viết lại tích phân kép theo thứ tự mới (dy ở ngoài, dx ở trong)',
              actionTag: 'Đổi thứ tự tích phân',
              latex: tex`I = \int_0^1 dx \int_x^1 e^{y^2}\,dy = \hlR{\int_0^1 dy \int_0^y e^{y^2}\,dx}`,
              transitionLabel: 'Áp dụng Định lý Fubini đổi thứ tự',
              explanation: tex`Thay bộ cận mới ở Bước 2 vào Định lý Fubini, ta đưa $\int_0^1 dy$ ra ngoài và đẩy $\int_0^y e^{y^2}\,dx$ vào bên trong.`,
              narrationText: 'Bước ba, viết lại tích phân theo thứ tự mới: tích phân ngoài theo d y từ 0 đến 1, tích phân trong của e mũ y bình theo d x từ 0 đến y.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch4-double-integral-cartesian-order',
                  role: 'primary',
                  whyUsed: 'Áp dụng công thức đổi thứ tự lấy tích phân lặp trên miền D.',
                  mappings: [
                    { symbolLatex: tex`\int_c^d dy \int_{x_1(y)}^{x_2(y)} f\,dx`, expressionLatex: tex`\int_0^1 dy \int_0^y e^{y^2}\,dx`, note: 'Tích phân lặp mới' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Bên trong bây giờ là $dx$ trong khi hàm $e^{y^2}$ hoàn toàn không chứa chữ $x$!`,
                whyThisStep: tex`Đối với biến $x$, cả cụm $e^{y^2}$ chỉ là một HẰNG SỐ đứng yên!`,
                pitfallToAvoid: tex`Nhớ đổi đúng cặp vi phân: cận $0 \to 1$ đi với $dy$, cận $0 \to y$ đi với $dx$.`
              }
            },
            {
              stepIndex: 4,
              title: 'Tính tích phân bên trong theo biến x (coi e^(y²) là hằng số)',
              actionTag: 'Tính tích phân trong theo x',
              latex: tex`\int_0^y \hlA{e^{y^2}}\,dx = e^{y^2} \cdot \Big[\hlR{x}\Big]_{x = 0}^{x = y} = e^{y^2}(y - 0) = \hlR{y e^{y^2}}`,
              transitionLabel: 'Đưa hằng số e^(y²) ra ngoài dấu ∫ dx',
              explanation: tex`Vì tích phân trong lấy theo $x$, ta coi $e^{y^2}$ là hằng số đưa ra ngoài: $\int_0^y dx = \left[x\right]_{x=0}^{x=y} = y - 0 = y$. Nhân lại được $y e^{y^2}$ — điều kỳ diệu đã xảy ra: chữ $y$ xuất hiện phía trước đóng vai trò vi phân của $y^2$!`,
              narrationText: 'Bước bốn, tính tích phân bên trong theo biến x bằng cách giữ nguyên hằng số e mũ y bình và nhân với nguyên hàm của 1 là x thế cận từ 0 đến y, ta thu được y nhân e mũ y bình.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Nguyên hàm của hằng số c theo biến x là c·x.',
                  mappings: [
                    { symbolLatex: tex`\int c\,dx`, expressionLatex: tex`e^{y^2} \cdot x`, note: 'c = e^{y^2} không phụ thuộc x' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Sự xuất hiện cứu tinh của thừa số $y$ đứng ngay trước $e^{y^2}$!`,
                whyThisStep: tex`Chính độ dài đoạn quét ngang $(y - 0) = y$ đã cung cấp mảnh ghép $(y^2)' = 2y$ còn thiếu để lấy nguyên hàm!`,
                pitfallToAvoid: tex`Ghi rõ $x = 0$ và $x = y$ ở cận thế để không nhầm biến.`
              }
            },
            {
              stepIndex: 5,
              title: 'Đưa vi phân d(y²) = 2y dy tính tích phân ngoài theo biến y',
              actionTag: 'Ghép vi phân u = y²',
              latex: tex`I = \int_0^1 \hlT{y} e^{y^2}\,dy = \hlM{\frac{1}{2}} \int_0^1 e^{y^2}\,\hlA{(2y\,dy)} = \frac{1}{2} \int_0^1 e^{y^2}\,d(y^2) = \hlR{\frac{1}{2} \Big[e^{y^2}\Big]_{y = 0}^{y = 1}}`,
              transitionLabel: 'Nhân chia cho 2 để tạo d(y²) = 2y dy',
              explanation: tex`Ta nhận thấy $(y^2)' = 2y \implies d(y^2) = 2y\,dy$, suy ra $y\,dy = \frac{1}{2} d(y^2)$. Áp dụng bảng nguyên hàm cơ bản $\int e^u\,du = e^u$ với $u = y^2$, ta tìm được nguyên hàm là $\frac{1}{2} e^{y^2}$ lấy cận từ $y = 0$ đến $y = 1$.`,
              narrationText: 'Bước năm, để tính tích phân ngoài của y nhân e mũ y bình từ 0 đến 1, ta thêm bớt hệ số 1 phần 2 để ghép 2 y d y thành vi phân của y bình, thu được nguyên hàm là 1 phần 2 nhân e mũ y bình thế cận từ 0 đến 1.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-chain-basic',
                  role: 'prerequisite',
                  whyUsed: 'Công thức đạo hàm hàm hợp ngược lại: (e^{y^2})\' = 2y e^{y^2}.',
                  mappings: [
                    { symbolLatex: tex`d(y^2)`, expressionLatex: tex`2y\,dy`, note: 'Đổi biến vi phân u = y^2' }
                  ]
                },
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Nguyên hàm hàm mũ cơ bản ∫ e^u du = e^u.',
                  mappings: [
                    { symbolLatex: tex`\int e^u\,du`, expressionLatex: tex`e^{y^2}`, note: 'Với u = y^2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Bên ngoài có $y$ bậc $1$, trên mũ có $y^2$ bậc $2$ (lệch nhau đúng $1$ bậc đạo hàm!).`,
                whyThisStep: tex`Thêm $2$ bên trong thì phải nhân $\frac{1}{2}$ bên ngoài để giữ nguyên giá trị.`,
                pitfallToAvoid: tex`Rất nhiều bạn quên hệ số $\frac{1}{2}$ khi nguyên hàm $y e^{y^2}$!`
              }
            },
            {
              stepIndex: 6,
              title: 'Thay cận trên y = 1, cận dưới y = 0 theo công thức Newton-Leibniz',
              actionTag: 'Thế cận kết luận',
              latex: tex`I = \frac{1}{2}\left(e^{\hlA{1}^2} - e^{\hlA{0}^2}\right) = \frac{1}{2}\left(e^1 - \hlA{e^0}\right) = \hlR{\frac{e - 1}{2}}`,
              transitionLabel: 'Thay y = 1 và y = 0 (chú ý e⁰ = 1!)',
              explanation: tex`Thay cận trên $y = 1$ được $e^{1^2} = e$, trừ đi giá trị tại cận dưới $y = 0$ là $e^{0^2} = e^0 = 1$. Vậy đáp số cuối cùng là $I = \frac{e - 1}{2}$.`,
              narrationText: 'Bước sáu, thay cận trên y bằng 1 được e mũ 1 bằng e, trừ đi cận dưới y bằng 0 là e mũ 0 bằng 1, ta thu được kết quả cuối cùng của tích phân là e trừ 1 tất cả chia 2.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-zero-neg-frac',
                  role: 'prerequisite',
                  whyUsed: 'Tính e^0 = 1 khi thay cận dưới y = 0.',
                  mappings: [
                    { symbolLatex: tex`e^0`, expressionLatex: tex`1`, note: 'Cận dưới khác 0!' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cận dưới $y = 0$ nằm trên số mũ của cơ số $e$.`,
                whyThisStep: tex`Với đa thức thì thay cận $0$ thường bằng $0$, nhưng với hàm mũ $e^y$ hay $\cos y$ thì thay cận $0$ ra $1$!`,
                pitfallToAvoid: tex`Bẫy chết người ở dòng cuối cùng: quen tay bỏ qua cận dưới $0$ viết kết quả $\frac{e}{2}$ thay vì $\frac{e - 1}{2}$!`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc2-ch4-q-order-01',
          question: tex`Khi đổi thứ tự lấy tích phân của $I = \int_0^1 dx \int_{x^2}^x f(x, y)\,dy$, biểu thức nào dưới đây là ĐÚNG?`,
          options: [
            tex`$I = \int_{x^2}^x dy \int_0^1 f(x, y)\,dx$`,
            tex`$I = \int_0^1 dy \int_y^{\sqrt{y}} f(x, y)\,dx$`,
            tex`$I = \int_0^1 dy \int_{\sqrt{y}}^y f(x, y)\,dx$`,
            tex`$I = \int_0^1 dy \int_{y^2}^y f(x, y)\,dx$`
          ],
          correctIndex: 1,
          explanation: tex`Miền $D$: $0 \le x \le 1$ và $x^2 \le y \le x$. Từ $y \ge x^2$ với $x \ge 0$ giải ra $x \le \sqrt{y}$; kết hợp $x \ge y$ ta có $y \le x \le \sqrt{y}$ (với $y \in [0, 1]$ thì $\sqrt{y} \ge y$). Vậy $I = \int_0^1 dy \int_y^{\sqrt{y}} f(x, y)\,dx$.`
        },
        {
          id: 'tcc2-ch4-q-order-02',
          question: tex`Giá trị của tích phân kép $I = \iint_D x y^2\,dx\,dy$ trên miền hình chữ nhật $D = [0, 2] \times [0, 3]$ bằng bao nhiêu?`,
          options: [
            tex`$18$`,
            tex`$12$`,
            tex`$36$`,
            tex`$9$`
          ],
          correctIndex: 0,
          explanation: tex`Vì $D = [0, 2] \times [0, 3]$ là hình chữ nhật và hàm tách biến $x \cdot y^2$, ta tách thành tích: $I = \left(\int_0^2 x\,dx\right)\left(\int_0^3 y^2\,dy\right) = \left[\frac{x^2}{2}\right]_0^2 \cdot \left[\frac{y^3}{3}\right]_0^3 = 2 \cdot 9 = 18$.`
        }
      ]
    },

    // =========================================================================
    // 2. ĐỔI BIẾN TÍCH PHÂN KÉP VỚI JACOBIAN |J| & HỆ TỌA ĐỘ CỰC
    // =========================================================================
    {
      id: 'tcc2-ch4-double-integral-jacobian-polar',
      kind: 'main',
      courseId: 'tcc2',
      chapterId: 'tcc2-ch4-multiple-integrals',
      order: 2,
      title: 'Phép đổi biến trong tích phân kép với Định thức Jacobian và Hệ tọa độ cực',
      shortTitle: 'Jacobian |J| & Tọa độ cực',
      universityTopic: 'Giải tích nhiều biến — Định thức Jacobian & Tích phân kép trong tọa độ cực',
      level: 'trung-binh',
      formulaLatex: tex`\iint\limits_D f(x,y)\,dx\,dy = \iint\limits_{D_{uv}} f\big(x(u,v), y(u,v)\big)\,|J|\,du\,dv, \quad J = \frac{\partial(x,y)}{\partial(u,v)} = \begin{vmatrix} x'_u & x'_v \\ y'_u & y'_v \end{vmatrix}; \quad \text{Cực: } dx\,dy = r\,dr\,d\varphi`,
      conditionsLatex: tex`\text{Tọa độ cực: } x = r\cos\varphi,\; y = r\sin\varphi \implies |J| = r \quad (r \ge 0); \quad \text{Ánh xạ } (u,v) \mapsto (x,y) \text{ song ánh khả vi liên tục, } J \neq 0`,
      plainLanguage: tex`Khi tính tích phân trên miền hình tròn $x^2 + y^2 \le R^2$ bằng tọa độ vuông góc Đề-các, bạn sẽ đụng ngay đám căn thức khủng khiếp $\pm\sqrt{R^2 - x^2}$! Chuyển sang Tọa độ cực ($x = r\cos\varphi, y = r\sin\varphi$) biến hình tròn cong queo thành hình chữ nhật phẳng phiu ($0 \le r \le R,\; 0 \le \varphi \le 2\pi$)! Nhưng có một "mức phí quy đổi diện tích" BẮT BUỘC PHẢI NHÂN THÊM gọi là Định thức Jacobian $|J|$: trong tọa độ cực $|J| = r$, nên $dx\,dy$ biến thành $r\,dr\,d\varphi$ (tuyệt đối không được quên chữ $r$ vàng ngọc này!).`,
      miniExampleLatex: tex`D: x^2 + y^2 \le 4 \implies \iint\limits_D (x^2+y^2)\,dx\,dy = \int_0^{2\pi} d\varphi \int_0^2 r^2 \cdot \mathbf{r}\,dr = 2\pi \cdot \left[\frac{r^4}{4}\right]_0^2 = 8\pi`,
      miniExampleNote: tex`$x^2 + y^2$ thành $r^2$, còn $dx\,dy$ thành $r\,dr\,d\varphi$, nhân lại làm hàm dưới dấu tích phân tăng lên thành $r^3$!`,
      variants: [
        {
          title: 'Tọa độ cực suy rộng cho miền hình Elip: x²/a² + y²/b² ≤ 1',
          latex: tex`\begin{cases} x = a r \cos\varphi \\ y = b r \sin\varphi \end{cases} \implies \frac{x^2}{a^2} + \frac{y^2}{b^2} = r^2 \le 1 \;(0 \le r \le 1), \quad |J| = a b r \implies dx\,dy = a b r\,dr\,d\varphi`,
          note: tex`Kéo giãn bán kính theo hai trục $a, b$ thì Jacobian nhân thêm đúng tích $a b$: $|J| = a b r$, còn cận của $r$ luôn chuẩn hóa đẹp về $[0, 1]$!`
        },
        {
          title: 'Đường tròn lệch tâm đi qua gốc tọa độ: x² + y² ≤ 2ax hoặc x² + y² ≤ 2by',
          latex: tex`\begin{aligned} &x^2 + y^2 \le 2ax \;\big((x-a)^2 + y^2 \le a^2\big) \implies 0 \le r \le 2a\cos\varphi, \quad -\frac{\pi}{2} \le \varphi \le \frac{\pi}{2} \\ &x^2 + y^2 \le 2by \;\big(x^2 + (y-b)^2 \le b^2\big) \implies 0 \le r \le 2b\sin\varphi, \quad 0 \le \varphi \le \pi \end{aligned}`,
          note: tex`Cực kỳ hay ra thi! Với đường tròn đi qua gốc $O$, vẫn đặt $x = r\cos\varphi, y = r\sin\varphi$ chuẩn (KHÔNG dịch tâm!), thế thẳng vào $r^2 \le 2ar\cos\varphi \implies r \le 2a\cos\varphi$!`
        },
        {
          title: 'Định thức Jacobian nghịch đảo khi biết u(x, y), v(x, y) tường minh',
          latex: tex`J^{-1} = \frac{\partial(u, v)}{\partial(x, y)} = \begin{vmatrix} u'_x & u'_y \\ v'_x & v'_y \end{vmatrix} \implies |J| = \frac{1}{|J^{-1}|}`,
          note: tex`Khi đề cho miền giới hạn bởi 4 đường thẳng song song cặp đôi (hình bình hành, ví dụ $1 \le x + y \le 3,\; 0 \le x - 2y \le 4$), đặt $u = x + y, v = x - 2y$: thay vì phải giải hệ rút $x, y$ theo $u, v$, bạn tính luôn $J^{-1} = u'_x v'_y - u'_y v'_x$ rồi lấy nghịch đảo $|J| = \frac{1}{|J^{-1}|}$ nhanh gấp 3 lần!`
        }
      ],
      patternRecognition: [
        tex`Miền lấy tích phân $D$ là hình tròn, hình vành khăn ($R_1^2 \le x^2 + y^2 \le R_2^2$), quạt tròn (góc phần tư thứ nhất $x \ge 0, y \ge 0$) hoặc hình elip.`,
        tex`Biểu thức dưới dấu tích phân chứa cụm $x^2 + y^2$, $\sqrt{x^2 + y^2}$, $e^{-(x^2+y^2)}$, $\ln(1 + x^2 + y^2)$.`,
        tex`Miền $D$ là hình bình hành hoặc lưới cong có các cặp biên lặp lại cùng một biểu thức $u(x,y) = c_1, c_2$ và $v(x,y) = d_1, d_2$.`
      ],
      patternKeywords: [
        'toa do cuc',
        'dinh thuc Jacobian',
        'r dr dphi',
        'tich phan kep hinh tron',
        'duong tron lech tam',
        'toa do cuc mo rong elip'
      ],
      examTips: [
        tex`Bảng góc $\varphi$ thuộc lòng trong 5 giây cho hình tròn tâm $O$: Cả hình tròn $\to [0, 2\pi]$; Nửa trên ($y \ge 0$) $\to [0, \pi]$; Nửa phải ($x \ge 0$) $\to \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$; Góc phần tư thứ nhất ($x \ge 0, y \ge 0$) $\to \left[0, \frac{\pi}{2}\right]$; Nằm giữa $y = 0$ và $y = x$ ($x \ge 0$) $\to \left[0, \frac{\pi}{4}\right]$.`,
        tex`Khi viết $dx\,dy$, hãy tập thói quen phản xạ tay viết liền một cụm nguyên khối $(r\,dr\,d\varphi)$ bằng bút đậm ngay lập tức trước cả khi thay hàm $f$ — không bao giờ bị rơi mất chữ $r$!`
      ],
      classicMistakes: [
        tex`QUÊN NHÂN JACOBIAN $r$ khi đổi sang tọa độ cực (viết $dx\,dy = dr\,d\varphi$ thay vì $r\,dr\,d\varphi$) — lỗi kinh điển mất trắng điểm cả bài tích phân kép!`,
        tex`Xác định sai góc $\varphi$ cho đường tròn lệch tâm $x^2 + y^2 \le 2x$: viết $\varphi \in [0, 2\pi]$ là SAI (vì $r = 2\cos\varphi \ge 0$ đòi hỏi $\cos\varphi \ge 0$, hình tròn chỉ nằm bên nửa mặt phẳng phải $x \ge 0$ nên góc chỉ quét từ $-\frac{\pi}{2}$ đến $\frac{\pi}{2}$!).`
      ],
      prerequisiteIds: [
        'pre-trig-fundamental',
        'pre-trig-special-angles',
        'pre-trig-power-reduction',
        'pre-int-basic-table',
        'pre-alg-abs-value'
      ],
      relatedFormulaIds: [
        'tcc2-ch1-limit-squeeze-polar',
        'tcc2-ch4-double-integral-cartesian-order',
        'tcc2-ch4-triple-integral-cylindrical-spherical',
        'tcc2-ch4-multiple-integral-applications'
      ],
      workedExamples: [
        {
          id: 'tcc2-ch4-ex-polar-01',
          difficulty: 'de',
          title: 'Tính tích phân kép chứa căn √(x² + y²) trên nửa vành khăn bằng tọa độ cực',
          problemStatement: 'Tính tích phân kép sau bằng cách đổi sang hệ tọa độ cực:',
          problemLatex: tex`I = \iint\limits_D \sqrt{x^2 + y^2}\,dx\,dy, \quad \text{với } D = \left\{(x,y) \in \mathbb{R}^2 \;\middle|\; 1 \le x^2 + y^2 \le 4,\; y \ge 0\right\}.`,
          goalSummary: 'Đặt x = r cos φ, y = r sin φ với Jacobian |J| = r, xác định miền chữ nhật mới 1 ≤ r ≤ 2 và 0 ≤ φ ≤ π, sau đó tách tích hai tích phân một biến tính kết quả.',
          finalAnswerLatex: tex`I = \frac{7\pi}{3}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Nhận diện miền nửa vành khăn D và đặt phép đổi biến tọa độ cực',
              actionTag: 'Đặt tọa độ cực & Jacobian',
              latex: tex`\begin{cases} \hlM{x = r\cos\varphi} \\ \hlM{y = r\sin\varphi} \end{cases} \implies x^2 + y^2 = r^2, \qquad |J| = \hlA{r} \implies dx\,dy = \hlR{r\,dr\,d\varphi}`,
              transitionLabel: 'Đề bài xuất phát → Đổi biến cực kèm Jacobian r',
              explanation: tex`Biểu thức dưới dấu tích phân có $\sqrt{x^2 + y^2}$ và miền $D$ giới hạn bởi hai đường tròn đồng tâm $x^2 + y^2 = 1^2$ và $x^2 + y^2 = 2^2$ ở nửa trên mặt phẳng ($y \ge 0$). Đặt $x = r\cos\varphi, y = r\sin\varphi$, định thức Jacobian là $|J| = r$, nên phần tử diện tích đổi thành $dx\,dy = r\,dr\,d\varphi$.`,
              narrationText: 'Bước một, nhận thấy miền D là nửa hình vành khăn và hàm số chứa căn x bình cộng y bình, ta đổi sang tọa độ cực x bằng r cos phi, y bằng r sin phi với định thức Ja-cô-bi bằng r, tức d x d y bằng r d r d phi.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch4-double-integral-jacobian-polar',
                  role: 'primary',
                  whyUsed: 'Công thức đổi biến sang hệ tọa độ cực kèm định thức Jacobian |J| = r.',
                  mappings: [
                    { symbolLatex: tex`x^2 + y^2`, expressionLatex: tex`r^2`, note: 'Tổng bình phương tọa độ' },
                    { symbolLatex: tex`|J|\,du\,dv`, expressionLatex: tex`r\,dr\,d\varphi`, note: 'Phần tử diện tích trong tọa độ cực' }
                  ]
                },
                {
                  formulaId: 'pre-trig-fundamental',
                  role: 'prerequisite',
                  whyUsed: 'r^2 cos^2 φ + r^2 sin^2 φ = r^2 (cos^2 φ + sin^2 φ) = r^2.',
                  mappings: [
                    { symbolLatex: tex`\cos^2\varphi + \sin^2\varphi`, expressionLatex: tex`1`, note: 'Rút gọn x^2 + y^2 = r^2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cụm $x^2 + y^2$ xuất hiện cả ở hàm lấy tích phân lẫn ở bất phương trình miền $D$.`,
                whyThisStep: tex`Ghi rõ $|J| = r$ ngay dòng đầu tiên để đóng đinh không bao giờ bỏ sót Jacobian.`,
                pitfallToAvoid: tex`Đừng bao giờ viết $dx\,dy = dr\,d\varphi$!`
              }
            },
            {
              stepIndex: 2,
              title: 'Xác định cận chạy của bán kính r và góc cực φ cho miền nửa vành khăn',
              actionTag: 'Xác định cận r và φ',
              latex: tex`\begin{cases} 1 \le r^2 \le 4 \;(r \ge 0) \implies \hlR{1 \le r \le 2} \\ y = r\sin\varphi \ge 0 \implies \sin\varphi \ge 0 \implies \hlR{0 \le \varphi \le \pi} \end{cases}`,
              transitionLabel: 'Thay x² + y² = r² và y = r sin φ ≥ 0',
              explanation: tex`Từ $1 \le x^2 + y^2 \le 4$ thay $x^2 + y^2 = r^2$ với $r \ge 0$, khai căn các vế dương được $1 \le r \le 2$. Từ điều kiện nửa mặt phẳng trên $y \ge 0 \implies r\sin\varphi \ge 0 \implies \sin\varphi \ge 0$, góc $\varphi$ quét từ tia $Ox$ dương ($\varphi = 0$) sang tia $Ox$ âm ($\varphi = \pi$).`,
              narrationText: 'Bước hai, từ 1 nhỏ hơn hoặc bằng r bình nhỏ hơn hoặc bằng 4 với r không âm, khai căn ta được r chạy từ 1 đến 2. Điều kiện y lớn hơn hoặc bằng 0 tương ứng với nửa mặt phẳng phía trên trục hoành nên góc phi chạy từ 0 đến pi.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-special-angles',
                  role: 'prerequisite',
                  whyUsed: 'Trên đường tròn lượng giác, sin φ >= 0 ứng với cung nửa trên [0, π].',
                  mappings: [
                    { symbolLatex: tex`\sin\varphi \ge 0`, expressionLatex: tex`\varphi \in [0, \pi]`, note: 'Góc phần tư I và II' }
                  ]
                },
                {
                  formulaId: 'pre-rad-nth-rules',
                  role: 'prerequisite',
                  whyUsed: 'Khai căn bất phương trình dương 1 <= r^2 <= 4 suy ra 1 <= r <= 2.',
                  mappings: [
                    { symbolLatex: tex`\sqrt{4}`, expressionLatex: tex`2`, note: 'Bán kính đường tròn ngoài' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Điều kiện phụ $y \ge 0$ cắt đôi hình vành khăn tròn thành nửa trên.`,
                whyThisStep: tex`Cả 4 cận của $r \in [1, 2]$ và $\varphi \in [0, \pi]$ đều là hằng số — miền $(r, \varphi)$ trở thành một hình chữ nhật hoàn hảo!`,
                pitfallToAvoid: tex`Đừng quen tay ghi cận bán kính từ $1$ đến $4$ (quên khai căn $R = \sqrt{4} = 2$)!`
              }
            },
            {
              stepIndex: 3,
              title: 'Thế hàm và Jacobian vào tích phân kép theo (r, φ)',
              actionTag: 'Thế biến vào tích phân',
              latex: tex`I = \int_0^\pi d\varphi \int_1^2 \underbrace{\sqrt{r^2}}_{= r} \cdot \hlA{r}\,dr = \hlR{\int_0^\pi d\varphi \int_1^2 r^2\,dr}`,
              transitionLabel: '√(x²+y²) = r nhân thêm Jacobian r thành r²',
              explanation: tex`Với $r \ge 1 > 0$, biểu thức gốc $\sqrt{x^2 + y^2} = \sqrt{r^2} = r$. Nhân với định thức Jacobian $|J| = r$ từ $dx\,dy = r\,dr\,d\varphi$, biểu thức dưới dấu tích phân trở thành $r \cdot r = r^2$ (mất hoàn toàn dấu căn!).`,
              narrationText: 'Bước ba, thay căn bậc hai của x bình cộng y bình bằng r, nhân thêm định thức Ja-cô-bi r được r bình phương. Tích phân trở thành tích phân từ 0 đến pi theo d phi của tích phân từ 1 đến 2 của r bình d r.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch4-double-integral-jacobian-polar',
                  role: 'primary',
                  whyUsed: 'Chuyển tích phân kép sang tích phân lặp trên miền chữ nhật [1, 2] × [0, π].',
                  mappings: [
                    { symbolLatex: tex`f(r\cos\varphi, r\sin\varphi)\cdot r`, expressionLatex: tex`r \cdot r = r^2`, note: 'Hàm gốc nhân Jacobian' }
                  ]
                },
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: 'Nhân r · r = r^2.',
                  mappings: [
                    { symbolLatex: tex`r^1 \cdot r^1`, expressionLatex: tex`r^2`, note: 'Cộng số mũ 1 + 1 = 2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Có HAI chữ $r$ nhân với nhau: một chữ $r$ từ đề bài $\sqrt{x^2+y^2}$, một chữ $r$ từ Jacobian!`,
                whyThisStep: tex`Nếu quên Jacobian thì bên trong chỉ có $r^1$, kết quả sẽ sai hoàn toàn.`,
                pitfallToAvoid: tex`Đừng nhìn $\sqrt{x^2+y^2}$ thành $r^2$ nhé ($\sqrt{r^2} = r$, nhân thêm Jacobian $r$ mới thành $r^2$).`
              }
            },
            {
              stepIndex: 4,
              title: 'Tách thành tích của hai tích phân một biến độc lập',
              actionTag: 'Tách tích hai tích phân',
              latex: tex`I = \left(\hlT{\int_0^\pi 1\,d\varphi}\right) \cdot \left(\hlT{\int_1^2 r^2\,dr}\right)`,
              transitionLabel: 'Cả 4 cận là hằng số và hàm tách biến 1 · r²',
              explanation: tex`Vì cận của $\varphi \in [0, \pi]$ và cận của $r \in [1, 2]$ đều là hằng số độc lập, đồng thời hàm $1 \cdot r^2$ tách rời hoàn toàn biến $\varphi$ và biến $r$, ta được phép tách thành tích của hai tích phân một biến tính song song.`,
              narrationText: 'Bước bốn, vì cả bốn cận đều là hằng số và hàm dưới dấu tích phân tách biến hoàn toàn, ta tách I thành tích của tích phân từ 0 đến pi của d phi nhân với tích phân từ 1 đến 2 của r bình d r.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch4-double-integral-cartesian-order',
                  role: 'related',
                  whyUsed: 'Quy tắc tách tích phân kép trên miền chữ nhật khi hàm tách biến g(φ)·h(r).',
                  mappings: [
                    { symbolLatex: tex`g(\varphi),\; h(r)`, expressionLatex: tex`1,\; r^2`, note: 'Hai hàm một biến độc lập' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Không có chữ $\varphi$ nào xuất hiện ở cận của $r$.`,
                whyThisStep: tex`Tính riêng từng ngoặc giúp bài giải thoáng đãng, không phải chép đi chép lại dấu tích phân ngoài.`,
                pitfallToAvoid: tex`Lưu ý nếu là đường tròn lệch tâm (cận trên của $r$ là $2\cos\varphi$ chứa chữ $\varphi$) thì KHÔNG ĐƯỢC tách tích như thế này mà phải tính từ trong ra ngoài!`
              }
            },
            {
              stepIndex: 5,
              title: 'Tìm nguyên hàm từng biến cho cả hai nhân tử',
              actionTag: 'Lấy nguyên hàm',
              latex: tex`I = \Big[\hlR{\varphi}\Big]_0^\pi \cdot \left[\hlR{\frac{r^3}{3}}\right]_1^2`,
              transitionLabel: '∫ 1 dφ = φ và ∫ r² dr = r³/3',
              explanation: tex`Áp dụng bảng nguyên hàm sơ cấp: nguyên hàm của $1$ theo $\varphi$ là $\varphi$; nguyên hàm của $r^2$ theo $r$ là $\frac{r^{2+1}}{2+1} = \frac{r^3}{3}$.`,
              narrationText: 'Bước năm, lấy nguyên hàm từng phần: nguyên hàm của 1 theo phi là phi thế cận từ 0 đến pi, nhân với nguyên hàm của r bình là r mũ 3 chia 3 thế cận từ 1 đến 2.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Nguyên hàm lũy thừa ∫ r^α dr = r^{α+1} / (α+1) với α = 2.',
                  mappings: [
                    { symbolLatex: tex`\int r^2\,dr`, expressionLatex: tex`\frac{r^3}{3}`, note: 'Tăng mũ lên 3 và chia cho 3' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cận dưới của $r$ là $1$ (khác $0$!), cần chú ý khi thay cận ở bước cuối.`,
                whyThisStep: tex`Đưa bài toán về phép trừ số học Newton-Leibniz đơn giản.`,
                pitfallToAvoid: tex`Đừng nhầm nguyên hàm của $r^2$ với đạo hàm ($2r$).`
              }
            },
            {
              stepIndex: 6,
              title: 'Thay cận số học và rút gọn kết quả cuối cùng',
              actionTag: 'Thế cận & Kết luận',
              latex: tex`I = (\pi - 0) \cdot \left(\frac{\hlA{2}^3}{3} - \frac{\hlA{1}^3}{3}\right) = \pi \cdot \left(\frac{8}{3} - \frac{1}{3}\right) = \hlR{\frac{7\pi}{3}}`,
              transitionLabel: '2³ = 8, 1³ = 1 ⇒ (8 - 1)/3 = 7/3',
              explanation: tex`Thay cận cho thừa số đầu được $\pi - 0 = \pi$. Thay cận cho thừa số thứ hai được $\frac{2^3}{3} - \frac{1^3}{3} = \frac{8 - 1}{3} = \frac{7}{3}$. Nhân hai kết quả lại ta được $I = \frac{7\pi}{3}$.`,
              narrationText: 'Bước sáu, thế cận vào hai biểu thức ta được pi nhân với hiệu của 8 phần 3 trừ 1 phần 3, thu được kết quả cuối cùng của tích phân bằng 7 pi phần 3.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Trừ hai phân số cùng mẫu 8/3 - 1/3 = 7/3.',
                  mappings: [
                    { symbolLatex: tex`\frac{8}{3} - \frac{1}{3}`, expressionLatex: tex`\frac{7}{3}`, note: 'Hiệu hai phân số cùng mẫu 3' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Vì hàm dưới dấu tích phân $\sqrt{x^2+y^2} > 0$ dương trên miền $D$ có diện tích dương nên kết quả bắt buộc phải là SỐ DƯƠNG ($\frac{7\pi}{3} > 0$, hợp lý!).`,
                whyThisStep: tex`Kiểm tra dấu của đáp số là bước chốt an toàn tuyệt vời.`,
                pitfallToAvoid: tex`Đừng quên trừ cận dưới $r = 1$ ($\frac{1^3}{3} = \frac{1}{3}$); nhiều bạn quen cận dưới bằng $0$ nên viết nhầm thành $\frac{8\pi}{3}$!`
              }
            }
          ]
        },
        {
          id: 'tcc2-ch4-ex-polar-02',
          difficulty: 'kho',
          title: 'Tích phân kép trên miền hình tròn lệch tâm đi qua gốc tọa độ x² + y² ≤ 2x',
          problemStatement: 'Tính tích phân kép I = ∬_D x dx dy, trong đó D là miền hình tròn giới hạn bởi x² + y² ≤ 2x.',
          problemLatex: tex`I = \iint\limits_D x\,dx\,dy, \quad \text{với } D = \left\{(x,y) \in \mathbb{R}^2 \;\middle|\; x^2 + y^2 \le 2x\right\}.`,
          goalSummary: 'Đưa phương trình biên về dạng chính tắc (x - 1)² + y² ≤ 1 để thấy góc φ ∈ [-π/2, π/2], đổi tọa độ cực tìm cận 0 ≤ r ≤ 2 cos φ, và hạ bậc tính tích phân cos⁴φ.',
          finalAnswerLatex: tex`I = \pi`,
          steps: [
            {
              stepIndex: 1,
              title: 'Hoàn thành bình phương nhận diện hình tròn lệch tâm và khoảng góc φ',
              actionTag: 'Nhận diện hình học miền D',
              latex: tex`x^2 - 2x + 1 + y^2 \le 1 \iff \hlT{(x - 1)^2 + y^2 \le 1^2} \implies \text{Tâm } I(1, 0),\; R = 1 \;\text{(tiếp xúc trục } Oy \implies x \ge 0\text{)}`,
              transitionLabel: 'Đề bài xuất phát → Thêm 1 vào hai vế tạo hằng đẳng thức',
              explanation: tex`Chuyển $2x$ sang trái và cộng $1$ vào hai vế: $(x - 1)^2 + y^2 \le 1$. Đây là hình tròn tâm $I(1, 0)$, bán kính $R = 1$, đi qua gốc tọa độ $O(0, 0)$ và nằm trọn bên nửa mặt phẳng phải $x \ge 0$ (tiếp xúc với trục tung $Oy$ tại gốc $O$).`,
              narrationText: 'Bước một, chuyển 2 x sang trái và cộng 1 vào hai vế để tạo hằng đẳng thức x trừ 1 tất cả bình cộng y bình nhỏ hơn hoặc bằng 1. Đây là hình tròn tâm 1, 0 bán kính 1 nằm trọn ở nửa mặt phẳng bên phải trục tung.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-id-square-diff',
                  role: 'prerequisite',
                  whyUsed: 'Kỹ thuật thêm bớt tạo bình phương một hiệu x^2 - 2x + 1 = (x - 1)^2.',
                  mappings: [
                    { symbolLatex: tex`a^2 - 2ab + b^2`, expressionLatex: tex`x^2 - 2x + 1 = (x - 1)^2`, note: 'Tìm tâm và bán kính đường tròn' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đường tròn đi qua gốc tọa độ $O(0, 0)$ (vì không có hằng số tự do trong $x^2 + y^2 \le 2x$).`,
                whyThisStep: tex`Nhìn thấy hình tròn tiếp xúc trục $Oy$ ở bên phải giúp biết chắc chắn góc $\varphi$ quét từ tia $Oy$ âm ($-\frac{\pi}{2}$) lên tia $Oy$ dương ($+\frac{\pi}{2}$)!`,
                pitfallToAvoid: tex`Khi đường tròn đi qua gốc $O$, ta dùng tọa độ cực gốc $O$ ($x = r\cos\varphi, y = r\sin\varphi$) cực đẹp; chỉ khi bài yêu cầu tính diện tích thuần túy hoặc hàm có dạng $(x-1)^2 + y^2$ mới dịch tâm $x - 1 = r\cos\varphi$!`
              }
            },
            {
              stepIndex: 2,
              title: 'Đổi sang tọa độ cực chuẩn gốc O tìm cận bán kính r(φ) và góc φ',
              actionTag: 'Tìm cận cực lệch tâm',
              latex: tex`\begin{cases} x = r\cos\varphi,\; y = r\sin\varphi \implies dx\,dy = \hlA{r}\,dr\,d\varphi \\ r^2 \le 2r\cos\varphi \implies \hlR{0 \le r \le 2\cos\varphi}, \quad \cos\varphi \ge 0 \implies \hlR{-\frac{\pi}{2} \le \varphi \le \frac{\pi}{2}} \end{cases}`,
              transitionLabel: 'Thay x² + y² = r² và x = r cos φ vào x² + y² ≤ 2x',
              explanation: tex`Thế $x^2 + y^2 = r^2$ và $x = r\cos\varphi$ vào $x^2 + y^2 \le 2x$ được $r^2 \le 2r\cos\varphi$. Với $r > 0$, chia hai vế cho $r$ được $0 \le r \le 2\cos\varphi$. Để bán kính $r \ge 0$ có nghĩa thì $2\cos\varphi \ge 0 \iff -\frac{\pi}{2} \le \varphi \le \frac{\pi}{2}$.`,
              narrationText: 'Bước hai, đặt x bằng r cos phi, y bằng r sin phi và thế vào bất phương trình miền D được r bình nhỏ hơn hoặc bằng 2 r cos phi, rút ra r chạy từ 0 đến 2 cos phi, và góc phi chạy từ trừ pi trên 2 đến pi trên 2.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch4-double-integral-jacobian-polar',
                  role: 'primary',
                  whyUsed: 'Biến thể tọa độ cực cho đường tròn lệch tâm đi qua gốc tọa độ x^2 + y^2 <= 2ax (với a = 1).',
                  mappings: [
                    { symbolLatex: tex`0 \le r \le 2a\cos\varphi`, expressionLatex: tex`0 \le r \le 2\cos\varphi`, note: 'Cận trên của r phụ thuộc góc φ' },
                    { symbolLatex: tex`\varphi`, expressionLatex: tex`\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]`, note: 'Nửa mặt phẳng phải cos φ >= 0' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cận trên của $r$ là $2\cos\varphi$ chứa chữ $\varphi$, nên BẮT BUỘC $\varphi$ phải là tích phân NGOÀI, $r$ là tích phân TRONG!`,
                whyThisStep: tex`Không bao giờ được để cận chứa biến nằm ở tích phân ngoài.`,
                pitfallToAvoid: tex`Đừng ghi cận của $\varphi$ là $[0, \frac{\pi}{2}]$ (mới được nửa trên của hình tròn; vì không có điều kiện $y \ge 0$ nên phải lấy cả nửa dưới $-\frac{\pi}{2} \to \frac{\pi}{2}$!).`
              }
            },
            {
              stepIndex: 3,
              title: 'Thiết lập tích phân lặp theo (φ, r) nhớ nhân Jacobian r',
              actionTag: 'Thiết lập tích phân lặp',
              latex: tex`I = \int_{-\pi/2}^{\pi/2} d\varphi \int_0^{2\cos\varphi} (\hlT{r\cos\varphi}) \cdot \hlA{r}\,dr = \hlR{\int_{-\pi/2}^{\pi/2} \cos\varphi\,d\varphi \int_0^{2\cos\varphi} r^2\,dr}`,
              transitionLabel: 'Thay x = r cos φ và dx dy = r dr dφ',
              explanation: tex`Thay $x = r\cos\varphi$ và $dx\,dy = r\,dr\,d\varphi$ vào tích phân: $r\cos\varphi \cdot r = r^2 \cos\varphi$. Trong tích phân bên trong lấy theo biến $r$, thừa số $\cos\varphi$ là hằng số nên đưa ra phía trước dấu tích phân trong.`,
              narrationText: 'Bước ba, thay x bằng r cos phi và d x d y bằng r d r d phi, nhân hai chữ r lại thành r bình phương, và đưa cos phi ra trước tích phân bên trong theo biến r.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch4-double-integral-jacobian-polar',
                  role: 'primary',
                  whyUsed: 'Viết tích phân lặp trong hệ tọa độ cực với cận trong phụ thuộc φ.',
                  mappings: [
                    { symbolLatex: tex`f(x,y)\cdot |J|`, expressionLatex: tex`(r\cos\varphi)\cdot r = r^2\cos\varphi`, note: 'Hàm x nhân Jacobian r' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cận trên $2\cos\varphi$ phụ thuộc $\varphi$ nên KHÔNG ĐƯỢC tách thành tích hai tích phân riêng rẽ như Ví dụ 1!`,
                whyThisStep: tex`Phải tính tuần tự tích phân trong theo $r$ xong, thế cận $2\cos\varphi$ vào rồi mới gom chung với $\cos\varphi$ ở ngoài để tính theo $\varphi$.`,
                pitfallToAvoid: tex`Nhớ có hai chữ $r$: một từ $x = r\cos\varphi$ và một từ Jacobian $r$, nhân nhau phải là $r^2$.`
              }
            },
            {
              stepIndex: 4,
              title: 'Tính tích phân bên trong theo biến r và thế cận 2 cos φ',
              actionTag: 'Tính tích phân trong theo r',
              latex: tex`\int_0^{2\cos\varphi} r^2\,dr = \left[\frac{r^3}{3}\right]_{r = 0}^{r = 2\cos\varphi} = \frac{(\hlA{2\cos\varphi})^3}{3} - 0 = \hlR{\frac{8}{3}\cos^3\varphi}`,
              transitionLabel: '∫ r² dr = r³/3 thế cận từ 0 đến 2 cos φ',
              explanation: tex`Nguyên hàm của $r^2$ là $\frac{r^3}{3}$. Thế cận trên $r = 2\cos\varphi$ được $\frac{(2\cos\varphi)^3}{3} = \frac{8\cos^3\varphi}{3}$, cận dưới $r = 0$ bằng $0$.`,
              narrationText: 'Bước bốn, lấy nguyên hàm của r bình là r mũ 3 chia 3, thế cận trên r bằng 2 cos phi được 8 phần 3 nhân cos mũ 3 phi.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Nguyên hàm lũy thừa ∫ r^2 dr = r^3 / 3.',
                  mappings: [
                    { symbolLatex: tex`r^3`, expressionLatex: tex`(2\cos\varphi)^3 = 8\cos^3\varphi`, note: 'Lập phương cả hệ số 2 lẫn cos φ' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$(2\cos\varphi)^3 = 2^3 \cos^3\varphi = 8\cos^3\varphi$.`,
                whyThisStep: tex`Chuyển hoàn toàn tích phân hai biến về một tích phân lượng giác 1 biến theo $\varphi$.`,
                pitfallToAvoid: tex`Đừng quên mũ $3$ cho số $2$ (viết nhầm $2\cos^3\varphi$ thay vì $8\cos^3\varphi$ là sai mất hệ số 4 lần!).`
              }
            },
            {
              stepIndex: 5,
              title: 'Gom tích phân ngoài cos⁴φ và dùng tính chẵn + hạ bậc lượng giác lần 1',
              actionTag: 'Dùng hàm chẵn & Hạ bậc',
              latex: tex`I = \frac{8}{3}\int_{-\pi/2}^{\pi/2} \cos^4\varphi\,d\varphi = \frac{16}{3}\int_0^{\pi/2} \left(\hlA{\frac{1 + \cos 2\varphi}{2}}\right)^2 d\varphi = \hlR{\frac{4}{3}\int_0^{\pi/2} \left(1 + 2\cos 2\varphi + \cos^2 2\varphi\right) d\varphi}`,
              transitionLabel: 'Hàm chẵn gấp đôi cận [0, π/2] và hạ bậc cos²φ = (1 + cos 2φ)/2',
              explanation: tex`Nhân $\cos\varphi \cdot \frac{8}{3}\cos^3\varphi = \frac{8}{3}\cos^4\varphi$. Vì $\cos^4\varphi$ là hàm chẵn trên đoạn đối xứng $[-\frac{\pi}{2}, \frac{\pi}{2}]$ nên tích phân bằng $2$ lần tích phân trên $[0, \frac{\pi}{2}]$ ($\frac{8}{3}\cdot 2 = \frac{16}{3}$). Dùng hạ bậc $\cos^2\varphi = \frac{1 + \cos 2\varphi}{2}$ bình phương lên: mẫu $2^2 = 4$ rút gọn với $16$ còn $\frac{4}{3}$, trên tử khai triển hằng đẳng thức $(1 + \cos 2\varphi)^2$.`,
              narrationText: 'Bước năm, nhân cos phi với 8 phần 3 cos mũ 3 phi được 8 phần 3 cos mũ 4 phi. Dùng tính chất hàm chẵn trên đoạn đối xứng để gấp đôi tích phân từ 0 đến pi trên 2, sau đó áp dụng công thức hạ bậc cos bình phi bằng 1 cộng cos 2 phi tất cả chia 2 và khai triển bình phương.',
              durationMs: 5000,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-power-reduction',
                  role: 'prerequisite',
                  whyUsed: 'Công thức hạ bậc lượng giác cos^2 φ = (1 + cos 2φ) / 2.',
                  mappings: [
                    { symbolLatex: tex`\cos^4\varphi = (\cos^2\varphi)^2`, expressionLatex: tex`\left(\frac{1 + \cos 2\varphi}{2}\right)^2`, note: 'Hạ từ bậc 4 xuống bậc 2' }
                  ]
                },
                {
                  formulaId: 'pre-id-square-sum',
                  role: 'prerequisite',
                  whyUsed: 'Khai triển (1 + cos 2φ)^2 = 1 + 2 cos 2φ + cos^2 2φ.',
                  mappings: [
                    { symbolLatex: tex`(a + b)^2`, expressionLatex: tex`1 + 2\cos 2\varphi + \cos^2 2\varphi`, note: 'Bình phương của một tổng' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mũ chẵn $\cos^4\varphi$ bắt buộc phải dùng công thức hạ bậc 2 lần liên tiếp.`,
                whyThisStep: tex`Dùng tính chất hàm chẵn đưa cận dưới về $0$ giúp việc thế cận lượng giác ở bước cuối nhanh gấp đôi và ít sai dấu!`,
                pitfallToAvoid: tex`Khi bình phương $\left(\frac{1 + \cos 2\varphi}{2}\right)^2$, nhớ bình phương cả mẫu số $2^2 = 4$!`
              }
            },
            {
              stepIndex: 6,
              title: 'Hạ bậc lần 2 cho cos²(2φ) và lấy nguyên hàm toàn bộ biểu thức',
              actionTag: 'Hạ bậc lần 2 & Nguyên hàm',
              latex: tex`I = \frac{4}{3}\int_0^{\pi/2} \left(1 + 2\cos 2\varphi + \hlA{\frac{1 + \cos 4\varphi}{2}}\right) d\varphi = \frac{4}{3}\int_0^{\pi/2}\left(\frac{3}{2} + 2\cos 2\varphi + \frac{1}{2}\cos 4\varphi\right)d\varphi = \hlR{\frac{4}{3}\left[\frac{3}{2}\varphi + \sin 2\varphi + \frac{\sin 4\varphi}{8}\right]_0^{\pi/2}}`,
              transitionLabel: 'Hạ bậc cos²2φ = (1 + cos 4φ)/2 và lấy nguyên hàm',
              explanation: tex`Hạ bậc tiếp $\cos^2 2\varphi = \frac{1 + \cos 4\varphi}{2}$ (góc nhân đôi từ $2\varphi$ lên $4\varphi$!). Gom hằng số $1 + \frac{1}{2} = \frac{3}{2}$. Lấy nguyên hàm: $\int \frac{3}{2}d\varphi = \frac{3}{2}\varphi$, $\int 2\cos 2\varphi\,d\varphi = \sin 2\varphi$, và $\int \frac{1}{2}\cos 4\varphi\,d\varphi = \frac{\sin 4\varphi}{8}$.`,
              narrationText: 'Bước sáu, hạ bậc lần thứ hai cho cos bình 2 phi thành 1 cộng cos 4 phi tất cả chia 2, gom hằng số 1 cộng 1 phần 2 thành 3 phần 2, rồi lấy nguyên hàm từng số hạng theo góc phi.',
              durationMs: 5000,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-power-reduction',
                  role: 'prerequisite',
                  whyUsed: 'Hạ bậc cos^2(2φ) = (1 + cos 4φ) / 2 (nhân đôi góc 2φ thành 4φ).',
                  mappings: [
                    { symbolLatex: tex`\cos^2 x`, expressionLatex: tex`\cos^2(2\varphi) = \frac{1 + \cos 4\varphi}{2}`, note: 'Góc tăng gấp đôi lên 4φ' }
                  ]
                },
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Nguyên hàm ∫ cos(kφ) dφ = (sin kφ) / k.',
                  mappings: [
                    { symbolLatex: tex`\int \cos 4\varphi\,d\varphi`, expressionLatex: tex`\frac{\sin 4\varphi}{4}`, note: 'Chia cho hệ số góc k = 4' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tại cả hai cận $\varphi = 0$ và $\varphi = \frac{\pi}{2}$, các hàm $\sin 2\varphi$ và $\sin 4\varphi$ đều rơi đúng vào $\sin 0, \sin \pi, \sin 2\pi = 0$!`,
                whyThisStep: tex`Mọi số hạng lượng giác dao động sẽ tự triệt tiêu sạch sẽ ở bước thế cận!`,
                pitfallToAvoid: tex`Khi hạ bậc $\cos^2(2\varphi)$, góc phải nhân đôi thành $4\varphi$ chứ đừng giữ nguyên $2\varphi$!`
              }
            },
            {
              stepIndex: 7,
              title: 'Thay cận φ = π/2 và φ = 0 rút gọn kết quả I = π',
              actionTag: 'Thế cận kết luận',
              latex: tex`I = \frac{4}{3}\left[\left(\frac{3}{2}\cdot\frac{\pi}{2} + \hlC{\sin\pi} + \frac{\hlC{\sin 2\pi}}{8}\right) - 0\right] = \frac{\hlC{4}}{\hlC{3}} \cdot \frac{\hlC{3}\pi}{\hlC{4}} = \hlR{\pi}`,
              transitionLabel: 'sin π = sin 2π = sin 0 = 0, rút gọn (4/3)·(3π/4) = π',
              explanation: tex`Tại $\varphi = \frac{\pi}{2}$: $\sin\pi = 0, \sin 2\pi = 0$, chỉ còn $\frac{3}{2}\cdot\frac{\pi}{2} = \frac{3\pi}{4}$. Tại $\varphi = 0$: toàn bộ ngoặc bằng $0$. Nhân $\frac{4}{3} \cdot \frac{3\pi}{4} = \pi$. (Kiểm chứng hình học cực hay: hoành độ trọng tâm hình tròn tâm $(1,0)$ là $x_G = 1$, diện tích hình tròn bán kính $1$ là $S = \pi \implies \iint_D x\,dx\,dy = x_G \cdot S = 1 \cdot \pi = \pi$, khớp 100%!).`,
              narrationText: 'Bước bảy, thế cận phi bằng pi trên 2 và phi bằng 0. Do sin pi, sin 2 pi và sin 0 đều bằng 0 nên chỉ còn 4 phần 3 nhân với 3 pi phần 4, triệt tiêu cả 3 và 4 ta thu được đáp số đẹp tuyệt đối là I bằng pi.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-special-angles',
                  role: 'prerequisite',
                  whyUsed: 'Giá trị lượng giác tại bội nguyên của π: sin(kπ) = 0.',
                  mappings: [
                    { symbolLatex: tex`\sin\pi,\; \sin 2\pi,\; \sin 0`, expressionLatex: tex`0`, note: 'Các số hạng sin triệt tiêu hết' }
                  ]
                },
                {
                  formulaId: 'pre-arith-frac-muldiv',
                  role: 'prerequisite',
                  whyUsed: 'Nhân hai phân số nghịch đảo hệ số (4/3) · (3π/4) = π.',
                  mappings: [
                    { symbolLatex: tex`\frac{4}{3}\cdot\frac{3\pi}{4}`, expressionLatex: tex`\pi`, note: 'Kết quả tích phân kép' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mẹo nhớ nhanh tích phân Wallis cho trắc nghiệm: $\int_0^{\pi/2} \cos^4\varphi\,d\varphi = \frac{3}{4}\cdot\frac{1}{2}\cdot\frac{\pi}{2} = \frac{3\pi}{16}$, nhân $\frac{16}{3}$ ra ngay $\pi$ trong 3 giây!`,
                whyThisStep: tex`Đối chiếu với công thức trọng tâm $x_G \cdot S = 1 \cdot \pi = \pi$ giúp bạn tin chắc 1000% mình không sai một li nào.`,
                pitfallToAvoid: tex`Khi trình bày tự luận nhớ viết rõ bước hạ bậc chứ đừng ghi tắt công thức Wallis nếu giảng viên chưa cho phép dùng trực tiếp.`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc2-ch4-q-polar-01',
          question: tex`Khi đổi biến tổng quát sang hệ tọa độ cực suy rộng $\begin{cases} x = 3r\cos\varphi \\ y = 2r\sin\varphi \end{cases}$ ($r \ge 0$) để tính tích phân trên miền elip $\frac{x^2}{9} + \frac{y^2}{4} \le 1$, giá trị tuyệt đối của định thức Jacobian $|J|$ bằng bao nhiêu?`,
          options: [
            tex`$|J| = r$`,
            tex`$|J| = 5r$`,
            tex`$|J| = 6r$`,
            tex`$|J| = 36r$`
          ],
          correctIndex: 2,
          explanation: tex`Tính định thức $J = \begin{vmatrix} x'_r & x'_\varphi \\ y'_r & y'_\varphi \end{vmatrix} = \begin{vmatrix} 3\cos\varphi & -3r\sin\varphi \\ 2\sin\varphi & 2r\cos\varphi \end{vmatrix} = 6r\cos^2\varphi - (-6r\sin^2\varphi) = 6r(\cos^2\varphi + \sin^2\varphi) = 6r$ (đúng công thức $|J| = a b r$ với $a = 3, b = 2$).`
        },
        {
          id: 'tcc2-ch4-q-polar-02',
          question: tex`Cho miền $D = \{(x, y) \in \mathbb{R}^2 \mid x^2 + y^2 \le 4y\}$. Khi chuyển sang tọa độ cực $x = r\cos\varphi, y = r\sin\varphi$, bộ cận đúng của $(r, \varphi)$ mô tả miền $D$ là:`,
          options: [
            tex`$0 \le \varphi \le \pi$ và $0 \le r \le 4\sin\varphi$`,
            tex`$-\frac{\pi}{2} \le \varphi \le \frac{\pi}{2}$ và $0 \le r \le 4\sin\varphi$`,
            tex`$0 \le \varphi \le 2\pi$ và $0 \le r \le 2$`,
            tex`$0 \le \varphi \le \pi$ và $0 \le r \le 2\sin\varphi$`
          ],
          correctIndex: 0,
          explanation: tex`Thế $x^2 + y^2 = r^2$ và $y = r\sin\varphi$ vào $x^2 + y^2 \le 4y$ được $r^2 \le 4r\sin\varphi \implies 0 \le r \le 4\sin\varphi$. Điều kiện $4\sin\varphi \ge 0 \iff \sin\varphi \ge 0$ ứng với nửa mặt phẳng trên $0 \le \varphi \le \pi$ (hình tròn tâm $(0, 2)$ bán kính $2$ tiếp xúc trục $Ox$).`
        }
      ]
    },

    // =========================================================================
    // 3. TÍCH PHÂN BỘI BA: ĐỀ-CÁC, TỌA ĐỘ TRỤ & TỌA ĐỘ CẦU
    // =========================================================================
    {
      id: 'tcc2-ch4-triple-integral-cylindrical-spherical',
      kind: 'main',
      courseId: 'tcc2',
      chapterId: 'tcc2-ch4-multiple-integrals',
      order: 3,
      title: 'Tích phân bội ba trong tọa độ Đề-các, Tọa độ trụ và Tọa độ cầu',
      shortTitle: 'Tích phân bội ba (Trụ & Cầu)',
      universityTopic: 'Giải tích nhiều biến — Tích phân bội ba, Hệ tọa độ trụ & Hệ tọa độ cầu',
      level: 'nang-cao',
      formulaLatex: tex`\begin{aligned} &\text{Đề-các: } \iiint\limits_V f(x,y,z)\,dx\,dy\,dz = \iint\limits_{D_{xy}} dx\,dy \int_{z_1(x,y)}^{z_2(x,y)} f(x,y,z)\,dz \\ &\text{Trụ } (r,\varphi,z):\; x = r\cos\varphi,\; y = r\sin\varphi,\; z = z, \quad |J| = r \implies dx\,dy\,dz = r\,dr\,d\varphi\,dz \\ &\text{Cầu } (\rho,\theta,\varphi):\; x = \rho\sin\theta\cos\varphi,\; y = \rho\sin\theta\sin\varphi,\; z = \rho\cos\theta, \quad |J| = \rho^2\sin\theta \quad (\theta \in [0,\pi],\; \varphi \in [0,2\pi]) \end{aligned}`,
      conditionsLatex: tex`\text{Trụ: } r \ge 0,\; \varphi \in [0, 2\pi]; \qquad \text{Cầu (góc thiên đỉnh } \theta \text{ tính từ tia } Oz^+ \text{ xuống): } \rho \ge 0,\; 0 \le \theta \le \pi,\; 0 \le \varphi \le 2\pi`,
      plainLanguage: tex`Tích phân bội ba $\iiint_V f(x,y,z)\,dx\,dy\,dz$ cộng dồn một đại lượng (như mật độ khối lượng) trên toàn bộ một khối vật thể 3D $V$. Cách chọn hệ tọa độ trong 3 giây: (1) Nếu vật thể là hình hộp, tứ diện phẳng $\to$ dùng Đề-các (chiếu xuống mặt sàn $Oxy$ thành miền phẳng $D_{xy}$, còn $z$ chạy từ mặt đáy lên mặt nắp); (2) Nếu vật thể tròn xoay quanh trục $Oz$ (hình trụ, hình nón $z = \sqrt{x^2+y^2}$, paraboloid $z = x^2 + y^2$) $\to$ dùng Tọa độ TRỤ (thực chất chỉ là đổi $(x,y)$ dưới sàn sang tọa độ cực và giữ nguyên chữ $z$, nên Jacobian vẫn là $|J| = r$!); (3) Nếu vật thể là quả cầu, chỏm cầu, hoặc nón giao với mặt cầu $x^2 + y^2 + z^2 \le R^2$ $\to$ dùng Tọa độ CẦU với Jacobian cực nổi tiếng $|J| = \rho^2 \sin\theta$!`,
      miniExampleLatex: tex`V: x^2 + y^2 + z^2 \le R^2 \implies \iiint\limits_V 1\,dx\,dy\,dz = \int_0^{2\pi} d\varphi \int_0^\pi \sin\theta\,d\theta \int_0^R \rho^2\,d\rho = 2\pi \cdot 2 \cdot \frac{R^3}{3} = \frac{4}{3}\pi R^3`,
      miniExampleNote: tex`Thể tích khối cầu bán kính $R$ tính bằng tọa độ cầu ra ngay công thức huyền thoại $\frac{4}{3}\pi R^3$ chỉ trong một dòng!`,
      variants: [
        {
          title: 'Quy ước góc vĩ độ ψ tính từ mặt phẳng Oxy (Một số giáo trình Việt Nam dùng thay góc θ)',
          latex: tex`\begin{cases} x = \rho\cos\psi\cos\varphi \\ y = \rho\cos\psi\sin\varphi \\ z = \rho\sin\psi \end{cases} \quad \left(-\frac{\pi}{2} \le \psi \le \frac{\pi}{2},\; 0 \le \varphi \le 2\pi\right) \implies |J| = \rho^2 \cos\psi`,
          note: tex`CỰC KỲ LƯU Ý: Hãy xem giáo trình trên lớp của bạn đo góc từ tia Bắc cực $Oz^+$ xuống ($\theta \in [0, \pi]$, $z = \rho\cos\theta$, $|J| = \rho^2\sin\theta$) hay đo từ xích đạo $Oxy$ lên ($\psi \in [-\frac{\pi}{2}, \frac{\pi}{2}]$, $z = \rho\sin\psi$, $|J| = \rho^2\cos\psi$). Cả hai cách đều ra CÙNG MỘT ĐÁP SỐ, miễn là đồng bộ giữa công thức $z$ và Jacobian!`
        },
        {
          title: 'Góc mở của mặt nón tròn xoay z = √(x² + y²) trong tọa độ cầu',
          latex: tex`z = \sqrt{x^2 + y^2} \iff \rho\cos\theta = \rho\sin\theta \iff \tan\theta = 1 \iff \theta = \frac{\pi}{4}`,
          note: tex`Phần hình nón $z \ge \sqrt{x^2 + y^2}$ nằm phía trong lòng phễu quanh tia $Oz^+$ nên góc thiên đỉnh $\theta$ quét từ đỉnh Bắc cực $\theta = 0$ mở ra tới thành nón $\theta = \frac{\pi}{4}$!`
        },
        {
          title: 'Tích phân bội ba trên tứ diện cắt bởi 3 mặt phẳng tọa độ và x/a + y/b + z/c = 1 (a,b,c > 0)',
          latex: tex`V: \begin{cases} x \ge 0,\; y \ge 0,\; z \ge 0 \\ \frac{x}{a} + \frac{y}{b} + \frac{z}{c} \le 1 \end{cases} \implies \int_0^a dx \int_0^{b\left(1 - \frac{x}{a}\right)} dy \int_0^{c\left(1 - \frac{x}{a} - \frac{y}{b}\right)} f(x, y, z)\,dz`,
          note: tex`Trên cận của $z$: rút $z$ theo cả $x, y$. Trên cận của $y$: cho $z = 0$ rút $y$ theo $x$. Trên cận ngoài cùng của $x$: cho cả $y = 0, z = 0$ được hằng số $0 \le x \le a$!`
        }
      ],
      patternRecognition: [
        tex`Có cụm $x^2 + y^2$ đi kèm $z$ bậc nhất hoặc bậc hai độc lập (như mặt trụ $x^2 + y^2 \le R^2$, paraboloid $z = x^2 + y^2$, mặt nón $z = \sqrt{x^2 + y^2}$ chặn bởi mặt phẳng $z = h$) $\implies$ chọn TỌA ĐỘ TRỤ!`,
        tex`Có cụm tổng ba bình phương $x^2 + y^2 + z^2$ (mặt cầu tâm $O$, hoặc mặt cầu lệch tâm $x^2 + y^2 + z^2 \le 2Rz$, hoặc giao của mặt cầu và mặt nón) $\implies$ chọn TỌA ĐỘ CẦU!`,
        tex`Khối giới hạn hoàn toàn bởi các mặt phẳng bậc nhất (tứ diện, lăng trụ, hình hộp) $\implies$ giữ nguyên TỌA ĐỘ ĐỀ-CÁC!`
      ],
      patternKeywords: [
        'tich phan boi ba',
        'toa do tru',
        'toa do cau',
        'rho^2 sin theta',
        'mat non giao mat cau',
        'paraboloid'
      ],
      examTips: [
        tex`Mẹo kiểm tra bạn có nhớ nhầm giữa $|J| = \rho^2\sin\theta$ và $\rho^2\cos\theta$ không: Nhìn vào $z = \rho\cos\theta$ — nếu $z$ dùng chữ $\cos\theta$ thì tổng bình phương $x^2 + y^2$ phải dùng chữ $\sin^2\theta$ và Jacobian BẮT BUỘC đi với chữ $\sin\theta$ (vì $\theta \in [0, \pi]$ thì $\sin\theta \ge 0$ luôn không âm nên bỏ trị tuyệt đối được!).`,
        tex`Khi tính tích phân trong tọa độ trụ với miền giới hạn bởi paraboloid $z = x^2 + y^2$ (đáy dưới) và mặt phẳng $z = 4$ (nắp trên): hình chiếu xuống $Oxy$ tìm được bằng cách cho ĐÁY = NẮP: $x^2 + y^2 = 4 \implies$ hình tròn bán kính $R = 2$ ($0 \le r \le 2$)!`
      ],
      classicMistakes: [
        tex`Nhầm khoảng chạy của hai góc trong tọa độ cầu: cho cả $\theta$ và $\varphi$ đều chạy từ $0$ đến $2\pi$ (nếu cả hai đều quét $2\pi$ bạn sẽ quét trùng quả địa cầu GẤP ĐÔI!). Nhớ kinh độ $\varphi \in [0, 2\pi]$ quay trọn 1 vòng xích đạo, còn góc thiên đỉnh $\theta \in [0, \pi]$ chỉ đi nửa vòng từ Bắc cực xuống Nam cực thôi!`,
        tex`Viết thiếu bình phương ở $\rho^2$ trong Jacobian tọa độ cầu (viết $\rho\sin\theta$ thay vì $\rho^2\sin\theta$) — nhớ 2D cực là $r^1$ (bậc 1), lên 3D cầu phải là $\rho^2$ (bậc 2) để khớp thứ nguyên thể tích $m^3$!`
      ],
      prerequisiteIds: [
        'pre-trig-fundamental',
        'pre-trig-special-angles',
        'pre-int-basic-table',
        'pre-pow-basic-rules',
        'pre-arith-frac-common'
      ],
      relatedFormulaIds: [
        'tcc2-ch4-double-integral-cartesian-order',
        'tcc2-ch4-double-integral-jacobian-polar',
        'tcc2-ch4-multiple-integral-applications'
      ],
      workedExamples: [
        {
          id: 'tcc2-ch4-ex-cyl-01',
          difficulty: 'trung-binh',
          title: 'Tính tích phân bội ba trên khối giới hạn bởi Paraboloid và mặt phẳng bằng Tọa độ trụ',
          problemStatement: 'Tính tích phân bội ba I = ∭_V z dx dy dz, trong đó V là khối vật thể giới hạn bởi mặt paraboloid z = x² + y² và mặt phẳng z = 4.',
          problemLatex: tex`I = \iiint\limits_V z\,dx\,dy\,dz, \quad \text{với } V:\; x^2 + y^2 \le z \le 4.`,
          goalSummary: 'Tìm hình chiếu D_xy là hình tròn x² + y² ≤ 4, đổi sang tọa độ trụ với |J| = r (0 ≤ φ ≤ 2π, 0 ≤ r ≤ 2, r² ≤ z ≤ 4) và tính lần lượt theo z, r, φ.',
          finalAnswerLatex: tex`I = \frac{64\pi}{3}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Xác định mặt đáy, mặt nắp và hình chiếu D_xy của khối V lên mặt phẳng Oxy',
              actionTag: 'Tìm hình chiếu D_xy',
              latex: tex`\text{Đáy } z_1 = x^2 + y^2 \le z \le 4 = z_2 \text{ (nắp)}; \quad \text{Giao tuyến chiếu xuống } Oxy:\; \hlR{D_{xy}: x^2 + y^2 \le 4}`,
              transitionLabel: 'Đề bài xuất phát → Cho mặt đáy cắt mặt nắp tìm bóng chiếu',
              explanation: tex`Khối $V$ giống một chiếc cốc paraboloid có đáy cong phía dưới là $z = x^2 + y^2$ và nắp đậy phẳng phía trên là $z = 4$. Cho đáy cắt nắp: $x^2 + y^2 = 4$, nên bóng chiếu thẳng đứng của khối $V$ xuống mặt sàn $Oxy$ là hình tròn $D_{xy}: x^2 + y^2 \le 4$ (tâm $O$, bán kính $R = 2$).`,
              narrationText: 'Bước một, khối V có mặt đáy dưới là paraboloid z bằng x bình cộng y bình và mặt nắp trên là mặt phẳng z bằng 4. Cho hai mặt giao nhau ta tìm được hình chiếu của khối V xuống mặt phẳng O x y là hình tròn x bình cộng y bình nhỏ hơn hoặc bằng 4.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch4-triple-integral-cylindrical-spherical',
                  role: 'primary',
                  whyUsed: 'Xác định cận cao độ z và miền hình chiếu D_xy của khối 3D tròn xoay quanh trục Oz.',
                  mappings: [
                    { symbolLatex: tex`z_1(x,y) \le z \le z_2(x,y)`, expressionLatex: tex`x^2 + y^2 \le z \le 4`, note: 'Đi từ mặt paraboloid lên mặt phẳng' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Xuất hiện cụm $x^2 + y^2$ còn biến $z$ đứng riêng bậc nhất $\implies$ bài tủ 100% của TỌA ĐỘ TRỤ!`,
                whyThisStep: tex`Tìm giao tuyến đáy = nắp là cách chuẩn nhất để biết bán kính lớn nhất $R = 2$ của khối cốc.`,
                pitfallToAvoid: tex`Đừng dùng tọa độ cầu cho mặt paraboloid $z = x^2 + y^2$ (sẽ biến thành $\rho\cos\theta = \rho^2\sin^2\theta$ rất xấu!).`
              }
            },
            {
              stepIndex: 2,
              title: 'Đổi sang hệ tọa độ trụ (r, φ, z) và thiết lập bộ cận của khối V',
              actionTag: 'Đổi sang tọa độ trụ',
              latex: tex`\begin{cases} x = r\cos\varphi,\; y = r\sin\varphi,\; z = z \\ dx\,dy\,dz = \hlA{r}\,dr\,d\varphi\,dz \end{cases} \implies V_{r\varphi z}:\; \begin{cases} \hlR{0 \le \varphi \le 2\pi} \\ \hlR{0 \le r \le 2} \\ \hlR{r^2 \le z \le 4} \end{cases}`,
              transitionLabel: 'Thay x² + y² = r² vào D_xy và vào cận dưới của z',
              explanation: tex`Đặt tọa độ trụ $x = r\cos\varphi, y = r\sin\varphi, z = z$ với Jacobian $|J| = r$. Trên hình tròn chiếu $x^2 + y^2 \le 4$, ta có $0 \le \varphi \le 2\pi$ và $0 \le r \le 2$. Thay $x^2 + y^2 = r^2$ vào cận của $z$, ta được $r^2 \le z \le 4$.`,
              narrationText: 'Bước hai, đổi sang hệ tọa độ trụ với định thức Ja-cô-bi bằng r. Từ hình tròn chiếu bán kính 2, góc phi chạy từ 0 đến 2 pi, bán kính r chạy từ 0 đến 2, còn cao độ z chạy từ mặt đáy r bình phương lên mặt nắp 4.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch4-triple-integral-cylindrical-spherical',
                  role: 'primary',
                  whyUsed: 'Công thức đổi biến sang tọa độ trụ kèm Jacobian |J| = r.',
                  mappings: [
                    { symbolLatex: tex`|J|`, expressionLatex: tex`r`, note: 'Jacobian của tọa độ trụ' },
                    { symbolLatex: tex`z_1 \le z \le z_2`, expressionLatex: tex`r^2 \le z \le 4`, note: 'Cận của z phụ thuộc r' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cận dưới của $z$ là $r^2$ (phụ thuộc $r$), nên tích phân theo $z$ PHẢI nằm bên trong tích phân theo $r$!`,
                whyThisStep: tex`Thứ tự lấy tích phân bắt buộc từ trong ra ngoài: $z$ trong cùng $\to$ đến $r$ $\to$ đến $\varphi$ (hoặc tách riêng $\varphi$).`,
                pitfallToAvoid: tex`Đừng quên đổi cận dưới $x^2 + y^2$ của $z$ thành $r^2$!`
              }
            },
            {
              stepIndex: 3,
              title: 'Viết tích phân bội ba thành tích phân lặp theo (φ, r, z)',
              actionTag: 'Thiết lập tích phân lặp',
              latex: tex`I = \int_0^{2\pi} d\varphi \int_0^2 dr \int_{r^2}^4 z \cdot \hlA{r}\,dz = \hlR{\left(\int_0^{2\pi} d\varphi\right) \cdot \int_0^2 r \left(\int_{r^2}^4 z\,dz\right) dr}`,
              transitionLabel: 'Nhân hàm z với Jacobian r và tách tích phân góc φ',
              explanation: tex`Hàm dưới dấu tích phân là $z$, nhân với Jacobian $r$ thành $z \cdot r$. Vì góc $\varphi$ hoàn toàn không xuất hiện trong hàm lẫn trong các cận còn lại, ta tách riêng $\int_0^{2\pi} d\varphi = 2\pi$ ra ngoài, đồng thời đưa thừa số $r$ (là hằng số đối với biến $z$) ra trước dấu tích phân theo $z$.`,
              narrationText: 'Bước ba, viết tích phân lặp với hàm z nhân thêm Ja-cô-bi r. Tách riêng tích phân theo góc phi từ 0 đến 2 pi ra phía trước và đưa r ra ngoài dấu tích phân trong cùng theo biến z.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch4-triple-integral-cylindrical-spherical',
                  role: 'primary',
                  whyUsed: 'Biểu diễn tích phân bội ba trong tọa độ trụ thành 3 tầng tích phân một biến.',
                  mappings: [
                    { symbolLatex: tex`f \cdot |J|`, expressionLatex: tex`z \cdot r`, note: 'Hàm gốc z nhân Jacobian r' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đưa chữ $r$ ra đứng đợi trước ngoặc $\left(\int_{r^2}^4 z\,dz\right)$ giúp lấy nguyên hàm theo $z$ siêu thoáng, không bị nhầm chữ!`,
                whyThisStep: tex`Tổ chức các biến theo từng tầng rõ ràng trước khi tính.`,
                pitfallToAvoid: tex`Tuyệt đối không được đưa chữ $r$ ra ngoài cả dấu $\int_0^2 dr$ đâu nhé!`
              }
            },
            {
              stepIndex: 4,
              title: 'Tính tích phân trong cùng theo biến z từ r² đến 4',
              actionTag: 'Tính tích phân theo z',
              latex: tex`\int_{r^2}^4 z\,dz = \left[\frac{z^2}{2}\right]_{z = r^2}^{z = 4} = \frac{\hlA{4}^2}{2} - \frac{(\hlA{r^2})^2}{2} = \frac{16 - r^4}{2} = \hlR{8 - \frac{r^4}{2}}`,
              transitionLabel: '∫ z dz = z²/2 thế cận z = 4 và z = r²',
              explanation: tex`Nguyên hàm của $z$ là $\frac{z^2}{2}$. Thế cận trên $z = 4$ được $\frac{16}{2} = 8$; trừ đi cận dưới $z = r^2$ được $\frac{(r^2)^2}{2} = \frac{r^4}{2}$. Vậy tầng trong cùng cho kết quả $8 - \frac{r^4}{2}$.`,
              narrationText: 'Bước bốn, lấy nguyên hàm của z theo d z được z bình chia 2, thế cận trên bằng 4 và cận dưới bằng r bình, ta thu được 8 trừ đi r mũ 4 chia 2.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Nguyên hàm cơ bản ∫ z dz = z^2 / 2.',
                  mappings: [
                    { symbolLatex: tex`\int z^1\,dz`, expressionLatex: tex`\frac{z^2}{2}`, note: 'Với α = 1' }
                  ]
                },
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: 'Lũy thừa của lũy thừa (r^2)^2 = r^{2·2} = r^4.',
                  mappings: [
                    { symbolLatex: tex`(r^2)^2`, expressionLatex: tex`r^4`, note: 'Cận dưới r^2 bình phương thành r^4' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cận dưới là $z = r^2$, khi thay vào $z^2$ phải bình phương một lần nữa thành $(r^2)^2 = r^4$!`,
                whyThisStep: tex`Khử xong hoàn toàn biến cao độ $z$.`,
                pitfallToAvoid: tex`Rất nhiều bạn thay $z = r^2$ vào $\frac{z^2}{2}$ lại để nguyên $\frac{r^2}{2}$ (quên bình phương cái $r^2$)!`
              }
            },
            {
              stepIndex: 5,
              title: 'Nhân phân phối Jacobian r vào biểu thức và lấy nguyên hàm theo r',
              actionTag: 'Tính tích phân theo r',
              latex: tex`I = \hlA{2\pi} \int_0^2 r\left(8 - \frac{r^4}{2}\right)dr = 2\pi \int_0^2 \left(\hlT{8r - \frac{r^5}{2}}\right)dr = \hlR{2\pi \left[4r^2 - \frac{r^6}{12}\right]_{r = 0}^{r = 2}}`,
              transitionLabel: '∫₀²π dφ = 2π, nhân r vào ngoặc và lấy nguyên hàm',
              explanation: tex`Tính $\int_0^{2\pi} d\varphi = 2\pi$. Nhân phân phối $r$ vào ngoặc: $r \cdot 8 = 8r$ và $r \cdot \frac{r^4}{2} = \frac{r^5}{2}$. Lấy nguyên hàm theo $r$: $\int 8r\,dr = 8\cdot\frac{r^2}{2} = 4r^2$, và $\int \frac{r^5}{2}dr = \frac{r^6}{2 \cdot 6} = \frac{r^6}{12}$.`,
              narrationText: 'Bước năm, tính tích phân góc phi bằng 2 pi, nhân phân phối r vào trong ngoặc thành 8 r trừ r mũ 5 chia 2. Lấy nguyên hàm theo r ta được 4 r bình trừ r mũ 6 phần 12 thế cận từ 0 đến 2.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Nhân phân phối r(8 - r^4 / 2) = 8r - r^5 / 2.',
                  mappings: [
                    { symbolLatex: tex`r \cdot r^4`, expressionLatex: tex`r^5`, note: 'Cộng số mũ 1 + 4 = 5' }
                  ]
                },
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Nguyên hàm lũy thừa ∫ r^5 dr = r^6 / 6.',
                  mappings: [
                    { symbolLatex: tex`\frac{1}{2}\int r^5\,dr`, expressionLatex: tex`\frac{r^6}{12}`, note: 'Mẫu số 2 · 6 = 12' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Phải nhân bung $r$ vào trong ngoặc thành tổng các lũy thừa rồi mới lấy nguyên hàm!`,
                whyThisStep: tex`Tích phân của một tích KHÔNG bằng tích các nguyên hàm, nên nhân phân phối ra đa thức là bắt buộc.`,
                pitfallToAvoid: tex`Chú ý mẫu số của $\frac{r^5}{2}$ khi nguyên hàm nhân thêm $6$ thành $2 \cdot 6 = 12$.`
              }
            },
            {
              stepIndex: 6,
              title: 'Thay cận r = 2, r = 0 và rút gọn phân số kết luận',
              actionTag: 'Thế cận kết luận',
              latex: tex`I = 2\pi \left[\left(4\cdot \hlA{2}^2 - \frac{\hlA{2}^6}{12}\right) - 0\right] = 2\pi \left(16 - \frac{64}{12}\right) = 2\pi \left(16 - \frac{16}{3}\right) = 2\pi \cdot \frac{32}{3} = \hlR{\frac{64\pi}{3}}`,
              transitionLabel: '2⁶ = 64, rút gọn 64/12 = 16/3 và quy đồng',
              explanation: tex`Thay $r = 2$: $4 \cdot 4 = 16$, và $\frac{2^6}{12} = \frac{64}{12} = \frac{16}{3}$ (rút gọn cho $4$ trước khi quy đồng để số nhỏ!). Tính $16 - \frac{16}{3} = \frac{48 - 16}{3} = \frac{32}{3}$. Nhân với $2\pi$ bên ngoài được đáp số $I = \frac{64\pi}{3}$.`,
              narrationText: 'Bước sáu, thế cận r bằng 2 vào được 16 trừ 64 phần 12. Rút gọn 64 phần 12 thành 16 phần 3, lấy 16 trừ 16 phần 3 được 32 phần 3, nhân với 2 pi bên ngoài ta thu được kết quả cuối cùng là 64 pi phần 3.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Rút gọn 64/12 = 16/3 và quy đồng 16 - 16/3 = 32/3.',
                  mappings: [
                    { symbolLatex: tex`16 - \frac{16}{3}`, expressionLatex: tex`\frac{48 - 16}{3} = \frac{32}{3}`, note: 'Quy đồng mẫu chung 3' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mẹo nhẩm siêu tốc: $16 - \frac{16}{3} = 16\left(1 - \frac{1}{3}\right) = 16 \cdot \frac{2}{3} = \frac{32}{3}$!`,
                whyThisStep: tex`Rút gọn phân số $\frac{64}{12}$ cho $4$ trước khi quy đồng giúp không phải nhân $16 \times 12$ cồng kềnh.`,
                pitfallToAvoid: tex`Nhớ $2^6 = 64$ (nhiều bạn nhẩm vội $2^6 = 32$ hoặc $12$).`
              }
            }
          ]
        },
        {
          id: 'tcc2-ch4-ex-sph-02',
          difficulty: 'kho',
          title: 'Tích phân bội ba trên khối "Cây kem ốc quế" (Giao của Mặt cầu và Mặt nón) bằng Tọa độ cầu',
          problemStatement: 'Sử dụng hệ tọa độ cầu, tính tích phân bội ba I = ∭_V (x² + y² + z²) dx dy dz, trong đó V là khối giới hạn bởi mặt nón z = √(x² + y²) và mặt cầu x² + y² + z² = 4 (lấy phần phía bên trong mặt nón z ≥ √(x² + y²)).',
          problemLatex: tex`I = \iiint\limits_V (x^2 + y^2 + z^2)\,dx\,dy\,dz, \quad \text{với } V:\; \begin{cases} z \ge \sqrt{x^2 + y^2} \\ x^2 + y^2 + z^2 \le 4 \end{cases}`,
          goalSummary: 'Đổi sang tọa độ cầu với Jacobian |J| = ρ² sin θ, tìm góc mở của nón θ ∈ [0, π/4], bán kính ρ ∈ [0, 2], góc φ ∈ [0, 2π] rồi tách tích 3 tích phân một biến.',
          finalAnswerLatex: tex`I = \frac{32(2 - \sqrt{2})\pi}{5}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Đặt phép đổi biến sang hệ tọa độ cầu (ρ, θ, φ) kèm Jacobian ρ² sin θ',
              actionTag: 'Đặt tọa độ cầu & Jacobian',
              latex: tex`\begin{cases} x = \rho\sin\theta\cos\varphi \\ y = \rho\sin\theta\sin\varphi \\ z = \rho\cos\theta \end{cases} \implies x^2 + y^2 + z^2 = \hlR{\rho^2}, \qquad dx\,dy\,dz = \hlA{\rho^2 \sin\theta}\,d\rho\,d\theta\,d\varphi`,
              transitionLabel: 'Đề bài xuất phát → Đổi biến tọa độ cầu',
              explanation: tex`Khối $V$ có hình dáng giống một cây kem ốc quế: phía dưới là phễu nón $z = \sqrt{x^2 + y^2}$ đỉnh $O$, phía trên là chỏm cầu $x^2 + y^2 + z^2 = 4$, và hàm lấy tích phân cũng là $x^2 + y^2 + z^2$. Đặt tọa độ cầu chuẩn (góc thiên đỉnh $\theta$ từ tia $Oz^+$) với định thức Jacobian $|J| = \rho^2 \sin\theta$.`,
              narrationText: 'Bước một, khối V có hình dạng cây kem ốc quế giới hạn bởi mặt nón và mặt cầu tâm O, hàm số lại là tổng x bình cộng y bình cộng z bình nên ta đổi sang hệ tọa độ cầu với định thức Ja-cô-bi bằng rô bình nhân sin thê-ta.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch4-triple-integral-cylindrical-spherical',
                  role: 'primary',
                  whyUsed: 'Công thức đổi biến sang hệ tọa độ cầu kèm định thức Jacobian |J| = ρ^2 sin θ.',
                  mappings: [
                    { symbolLatex: tex`x^2 + y^2 + z^2`, expressionLatex: tex`\rho^2`, note: 'Bình phương khoảng cách tới gốc O' },
                    { symbolLatex: tex`|J|`, expressionLatex: tex`\rho^2 \sin\theta`, note: 'Jacobian tọa độ cầu' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cụm $x^2 + y^2 + z^2$ xuất hiện cả ở hàm lẫn ở biên mặt cầu!`,
                whyThisStep: tex`Trong tọa độ cầu, mặt cầu $x^2 + y^2 + z^2 \le 4$ và mặt nón $z = \sqrt{x^2 + y^2}$ đều biến thành các cận HẰNG SỐ!`,
                pitfallToAvoid: tex`Viết thật rõ $|J| = \rho^2\sin\theta$ ngay bước 1 để không quên nhân vào hàm $\rho^2$.`
              }
            },
            {
              stepIndex: 2,
              title: 'Xác định cận của bán kính cầu ρ và góc kinh độ φ',
              actionTag: 'Tìm cận của ρ và φ',
              latex: tex`\begin{cases} x^2 + y^2 + z^2 \le 4 \iff \rho^2 \le 4 \;(\rho \ge 0) \implies \hlR{0 \le \rho \le 2} \\ \text{Khối tròn xoay trọn vòng quanh trục } Oz \implies \hlR{0 \le \varphi \le 2\pi} \end{cases}`,
              transitionLabel: 'Thay ρ² ≤ 4 và xét đối xứng xoay quanh Oz',
              explanation: tex`Tia bắn từ gốc $O(0,0,0)$ đi ra bên trong phễu nón luôn chạm vỏ cầu $x^2 + y^2 + z^2 = 4 \iff \rho = 2$, nên bán kính cầu $\rho$ chạy từ $0$ đến $2$. Vì không có ràng buộc nào cắt ngang mặt phẳng $Oxy$ (xoay đủ $360^\circ$ quanh trục $Oz$), góc kinh độ $\varphi$ chạy từ $0$ đến $2\pi$.`,
              narrationText: 'Bước hai, từ bất phương trình mặt cầu rô bình nhỏ hơn hoặc bằng 4 với rô không âm, suy ra bán kính rô chạy từ 0 đến 2. Vì khối vật thể xoay tròn đủ một vòng quanh trục O z nên góc phi chạy từ 0 đến 2 pi.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch4-triple-integral-cylindrical-spherical',
                  role: 'primary',
                  whyUsed: 'Xác định khoảng biến thiên của ρ và φ cho khối cầu tròn xoay tâm O.',
                  mappings: [
                    { symbolLatex: tex`\rho`, expressionLatex: tex`[0, 2]`, note: 'Bán kính mặt cầu R = √4 = 2' },
                    { symbolLatex: tex`\varphi`, expressionLatex: tex`[0, 2\pi]`, note: 'Trọn một vòng kinh độ' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tâm cầu trùng đúng đỉnh nón tại gốc tọa độ $O(0,0,0)$.`,
                whyThisStep: tex`Hai cận đầu tiên đã hoàn toàn là hằng số $[0, 2]$ và $[0, 2\pi]$.`,
                pitfallToAvoid: tex`Nhớ khai căn $\rho \le \sqrt{4} = 2$ chứ không phải $\rho \le 4$!`
              }
            },
            {
              stepIndex: 3,
              title: 'Thay tọa độ cầu vào bất phương trình mặt nón để tìm góc mở thiên đỉnh θ',
              actionTag: 'Tìm cận góc thiên đỉnh θ',
              latex: tex`z \ge \sqrt{x^2 + y^2} \iff \rho\cos\theta \ge \sqrt{\rho^2\sin^2\theta(\cos^2\varphi + \sin^2\varphi)} = \rho\sin\theta \iff \cos\theta \ge \sin\theta \implies \hlR{0 \le \theta \le \frac{\pi}{4}}`,
              transitionLabel: 'Rút gọn ρ > 0, giải cos θ ≥ sin θ trên [0, π]',
              explanation: tex`Với $\theta \in [0, \pi]$ thì $\sin\theta \ge 0$, nên $\sqrt{x^2 + y^2} = \rho\sin\theta$. Bất phương trình phần trong mặt nón $z \ge \sqrt{x^2 + y^2}$ trở thành $\rho\cos\theta \ge \rho\sin\theta$. Chia cho $\rho > 0$ được $\cos\theta \ge \sin\theta$ (và vì $z \ge 0$ nên $\cos\theta \ge 0 \implies \theta \in [0, \frac{\pi}{2}]$), chia cho $\cos\theta > 0$ được $\tan\theta \le 1 \iff 0 \le \theta \le \frac{\pi}{4}$.`,
              narrationText: 'Bước ba, thay tọa độ cầu vào điều kiện z lớn hơn hoặc bằng căn x bình cộng y bình, ta được rô cos thê-ta lớn hơn hoặc bằng rô sin thê-ta. Rút gọn rô dương, trên đoạn từ 0 đến pi trên 2 bất phương trình cos thê-ta lớn hơn hoặc bằng sin thê-ta cho ra góc thê-ta chạy từ 0 đến pi trên 4.',
              durationMs: 5000,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch4-triple-integral-cylindrical-spherical',
                  role: 'primary',
                  whyUsed: 'Áp dụng biến thể góc mở của mặt nón z = √(x^2 + y^2) trong tọa độ cầu là θ = π/4.',
                  mappings: [
                    { symbolLatex: tex`z \ge \sqrt{x^2+y^2}`, expressionLatex: tex`0 \le \theta \le \frac{\pi}{4}`, note: 'Góc mở từ tia Oz+ ra tới thành nón' }
                  ]
                },
                {
                  formulaId: 'pre-trig-special-angles',
                  role: 'prerequisite',
                  whyUsed: 'Giải tan θ <= 1 với θ >= 0 suy ra 0 <= θ <= π/4.',
                  mappings: [
                    { symbolLatex: tex`\tan(\pi/4)`, expressionLatex: tex`1`, note: 'Góc đặc biệt 45 độ' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tia $Oz^+$ ($\theta = 0$) nằm chính giữa trục cây kem nên cận dưới là $\theta = 0$, mở ra tới thành phễu nón là $\theta = \frac{\pi}{4}$!`,
                whyThisStep: tex`Nếu đề đổi thành "phần BÊN NGOÀI mặt nón nhưng vẫn có $z \ge 0$" thì góc $\theta$ sẽ chạy từ thành nón $\frac{\pi}{4}$ xuống mặt bàn xích đạo $\frac{\pi}{2}$!`,
                pitfallToAvoid: tex`Đọc thật kỹ đề lấy phần TRONG nón ($z \ge \sqrt{x^2+y^2} \to [0, \frac{\pi}{4}]$) hay phần NGOÀI nón ($z \le \sqrt{x^2+y^2}$)!`
              }
            },
            {
              stepIndex: 4,
              title: 'Thế hàm ρ² nhân Jacobian ρ² sin θ và tách thành tích 3 tích phân một biến',
              actionTag: 'Thế biến & Tách 3 tích phân',
              latex: tex`I = \int_0^{2\pi} d\varphi \int_0^{\pi/4} d\theta \int_0^2 \hlT{\rho^2} \cdot (\hlA{\rho^2 \sin\theta})\,d\rho = \hlR{\left(\int_0^{2\pi} d\varphi\right) \cdot \left(\int_0^{\pi/4} \sin\theta\,d\theta\right) \cdot \left(\int_0^2 \rho^4\,d\rho\right)}`,
              transitionLabel: 'ρ² · ρ² sin θ = ρ⁴ sin θ và tách tích 3 biến độc lập',
              explanation: tex`Hàm dưới dấu tích phân $x^2 + y^2 + z^2 = \rho^2$ nhân với định thức Jacobian $\rho^2 \sin\theta$ tạo thành $\rho^4 \sin\theta$. Vì cả 6 cận của $\varphi, \theta, \rho$ đều là hằng số độc lập và hàm là tích $1 \cdot \sin\theta \cdot \rho^4$, ta tách thẳng thành tích của 3 tích phân một biến!`,
              narrationText: 'Bước bốn, thay hàm số bằng rô bình rồi nhân với định thức Ja-cô-bi rô bình sin thê-ta được rô mũ 4 nhân sin thê-ta. Vì cả sáu cận đều là hằng số, ta tách thành tích của ba tích phân một biến độc lập theo phi, theo thê-ta và theo rô.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch4-triple-integral-cylindrical-spherical',
                  role: 'primary',
                  whyUsed: 'Chuyển tích phân bội ba sang tọa độ cầu trên hình hộp chữ nhật cầu [0,2]×[0,π/4]×[0,2π].',
                  mappings: [
                    { symbolLatex: tex`f \cdot |J|`, expressionLatex: tex`\rho^2 \cdot \rho^2\sin\theta = \rho^4\sin\theta`, note: 'Bậc của ρ tăng từ 2 lên 4' }
                  ]
                },
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: 'Nhân hai lũy thừa cùng cơ số ρ^2 · ρ^2 = ρ^4.',
                  mappings: [
                    { symbolLatex: tex`\rho^2 \cdot \rho^2`, expressionLatex: tex`\rho^4`, note: 'Cộng hai số mũ 2 + 2 = 4' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Sức mạnh khủng khiếp của tọa độ cầu: một bài tích phân 3D có cả căn mặt nón lẫn mặt cầu biến thành 3 tích phân lớp 12 siêu cơ bản!`,
                whyThisStep: tex`Nhớ kiểm tra bậc của $\rho$: hàm gốc $\rho^2$ nhân Jacobian $\rho^2$ phải ra $\rho^4$.`,
                pitfallToAvoid: tex`Nếu quên Jacobian sẽ chỉ tính $\int_0^2 \rho^2 d\rho$ và thiếu hoàn toàn $\sin\theta$!`
              }
            },
            {
              stepIndex: 5,
              title: 'Tính từng tích phân thành phần theo φ, theo θ và theo ρ',
              actionTag: 'Lấy nguyên hàm 3 tích phân',
              latex: tex`\begin{cases} \int_0^{2\pi} d\varphi = \hlR{2\pi} \\ \int_0^{\pi/4} \sin\theta\,d\theta = \Big[-\cos\theta\Big]_0^{\pi/4} = -\cos\frac{\pi}{4} - (-\cos 0) = \hlR{1 - \frac{\sqrt{2}}{2}} \\ \int_0^2 \rho^4\,d\rho = \left[\frac{\rho^5}{5}\right]_0^2 = \hlR{\frac{32}{5}} \end{cases}`,
              transitionLabel: '∫ sin θ dθ = -cos θ và ∫ ρ⁴ dρ = ρ⁵/5',
              explanation: tex`Tính riêng từng mảnh: (1) Theo $\varphi$: bằng $2\pi$. (2) Theo $\theta$: nguyên hàm của $\sin\theta$ là $-\cos\theta$ (chú ý dấu trừ!), thế cận $-\cos\frac{\pi}{4} - (-\cos 0) = -\frac{\sqrt{2}}{2} + 1 = \frac{2 - \sqrt{2}}{2}$. (3) Theo $\rho$: nguyên hàm của $\rho^4$ là $\frac{\rho^5}{5}$, thế cận $2$ được $\frac{2^5}{5} = \frac{32}{5}$.`,
              narrationText: 'Bước năm, tính ba tích phân thành phần: tích phân theo phi bằng 2 pi; tích phân của sin thê-ta có nguyên hàm là trừ cos thê-ta, thế cận từ 0 đến pi trên 4 được 1 trừ căn 2 trên 2; tích phân của rô mũ 4 được rô mũ 5 chia 5, thế cận từ 0 đến 2 được 32 phần 5.',
              durationMs: 5000,
              formulaRefs: [
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Nguyên hàm lượng giác ∫ sin θ dθ = -cos θ và nguyên hàm lũy thừa ∫ ρ^4 dρ = ρ^5 / 5.',
                  mappings: [
                    { symbolLatex: tex`\int \sin\theta\,d\theta`, expressionLatex: tex`-\cos\theta`, note: 'Chú ý dấu âm của nguyên hàm sin' },
                    { symbolLatex: tex`\int \rho^4\,d\rho`, expressionLatex: tex`\frac{\rho^5}{5}`, note: '2^5 = 32' }
                  ]
                },
                {
                  formulaId: 'pre-trig-special-angles',
                  role: 'prerequisite',
                  whyUsed: 'Giá trị cos(π/4) = √2 / 2 và cos(0) = 1.',
                  mappings: [
                    { symbolLatex: tex`\cos(\pi/4),\; \cos 0`, expressionLatex: tex`\frac{\sqrt{2}}{2},\; 1`, note: 'Hai giá trị góc đặc biệt' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Nguyên hàm của $\sin\theta$ là $-\cos\theta$ (có dấu trừ!), còn đạo hàm mới là $+\cos\theta$!`,
                whyThisStep: tex`Nhờ hai dấu trừ $- (-\cos 0) = +1$ nên kết quả $1 - \frac{\sqrt{2}}{2} > 0$ dương đẹp (nếu quên dấu trừ sẽ ra âm là biết mình sai ngay!).`,
                pitfallToAvoid: tex`Đừng bỏ quên cận dưới $\theta = 0$ vì $\cos 0 = 1 \neq 0$!`
              }
            },
            {
              stepIndex: 6,
              title: 'Nhân 3 kết quả thành phần và rút gọn phân số kết luận',
              actionTag: 'Nhân gộp & Kết luận',
              latex: tex`I = \hlC{2}\pi \cdot \left(\frac{2 - \sqrt{2}}{\hlC{2}}\right) \cdot \frac{32}{5} = \hlR{\frac{32(2 - \sqrt{2})\pi}{5}}`,
              transitionLabel: 'Quy đồng 1 - √2/2 = (2 - √2)/2 và rút gọn số 2',
              explanation: tex`Quy đồng $1 - \frac{\sqrt{2}}{2} = \frac{2 - \sqrt{2}}{2}$. Nhân ba thừa số lại, số $2$ của $2\pi$ triệt tiêu vừa khít với mẫu số $2$ của $\frac{2 - \sqrt{2}}{2}$, thu được đáp số hoàn chỉnh $I = \frac{32(2 - \sqrt{2})\pi}{5}$.`,
              narrationText: 'Bước sáu, quy đồng 1 trừ căn 2 trên 2 thành 2 trừ căn 2 tất cả chia 2, rồi nhân ba kết quả lại với nhau. Rút gọn thừa số 2 ở tử và mẫu, ta thu được đáp số cuối cùng là 32 nhân mở ngoặc 2 trừ căn 2 đóng ngoặc nhân pi tất cả chia 5.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-muldiv',
                  role: 'prerequisite',
                  whyUsed: 'Nhân và rút gọn thừa số chung 2 ở tử và mẫu của tích phân số.',
                  mappings: [
                    { symbolLatex: tex`2\pi \cdot \frac{2-\sqrt{2}}{2}`, expressionLatex: tex`(2 - \sqrt{2})\pi`, note: 'Triệt tiêu số 2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$2 > \sqrt{2} \approx 1{,}414$ nên đáp số dương hoàn toàn hợp lý (vì hàm $x^2 + y^2 + z^2 > 0$).`,
                whyThisStep: tex`Để dưới dạng nhân tử $\frac{32(2 - \sqrt{2})\pi}{5}$ gọn đẹp chuẩn đáp án đề thi đại học.`,
                pitfallToAvoid: tex`Nếu đề bài chỉ hỏi "Tính thể tích khối kem $V$" (tức hàm $f \equiv 1$ thay vì $x^2+y^2+z^2$), bạn chỉ việc thay $\int_0^2 \rho^4 d\rho$ bằng $\int_0^2 \rho^2 d\rho = \frac{8}{3}$ là ra ngay $V = \frac{8(2 - \sqrt{2})\pi}{3}$!`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc2-ch4-q-triple-01',
          question: tex`Khi đổi tích phân bội ba $\iiint_V f(x, y, z)\,dx\,dy\,dz$ sang hệ tọa độ cầu $\begin{cases} x = \rho\sin\theta\cos\varphi \\ y = \rho\sin\theta\sin\varphi \\ z = \rho\cos\theta \end{cases}$ ($\rho \ge 0,\; 0 \le \theta \le \pi,\; 0 \le \varphi \le 2\pi$), phần tử thể tích $dx\,dy\,dz$ bằng:`,
          options: [
            tex`$\rho\,d\rho\,d\theta\,d\varphi$`,
            tex`$\rho^2\,d\rho\,d\theta\,d\varphi$`,
            tex`$\rho^2 \sin\theta\,d\rho\,d\theta\,d\varphi$`,
            tex`$\rho^2 \cos\theta\,d\rho\,d\theta\,d\varphi$`
          ],
          correctIndex: 2,
          explanation: tex`Với quy ước góc thiên đỉnh $\theta \in [0, \pi]$ tính từ tia $Oz^+$ ($z = \rho\cos\theta$), định thức Jacobian có giá trị tuyệt đối $|J| = \rho^2 \sin\theta$, do đó $dx\,dy\,dz = \rho^2 \sin\theta\,d\rho\,d\theta\,d\varphi$.`
        },
        {
          id: 'tcc2-ch4-q-triple-02',
          question: tex`Để tính tích phân bội ba $\iiint_V (x^2 + y^2)\,dx\,dy\,dz$ với $V$ là khối trụ giới hạn bởi $x^2 + y^2 \le 9$ và $0 \le z \le 5$, hệ tọa độ nào tối ưu nhất và giá trị tích phân bằng bao nhiêu?`,
          options: [
            tex`Tọa độ trụ; kết quả bằng $\frac{405\pi}{2}$`,
            tex`Tọa độ cầu; kết quả bằng $45\pi$`,
            tex`Tọa độ trụ; kết quả bằng $135\pi$`,
            tex`Tọa độ Đề-các; kết quả bằng $81\pi$`
          ],
          correctIndex: 0,
          explanation: tex`Khối trụ tròn xoay quanh $Oz$ nên dùng tọa độ trụ là tối ưu nhất: $\varphi \in [0, 2\pi], r \in [0, 3], z \in [0, 5]$, hàm $(x^2+y^2)$ thành $r^2$ nhân thêm Jacobian $r$ thành $r^3$. Tích phân bằng $\left(\int_0^{2\pi} d\varphi\right)\left(\int_0^5 dz\right)\left(\int_0^3 r^3\,dr\right) = 2\pi \cdot 5 \cdot \frac{3^4}{4} = 10\pi \cdot \frac{81}{4} = \frac{405\pi}{2}$.`
        }
      ]
    },

    // =========================================================================
    // 4. ỨNG DỤNG HÌNH HỌC & CƠ HỌC CỦA TÍCH PHÂN BỘI
    // =========================================================================
    {
      id: 'tcc2-ch4-multiple-integral-applications',
      kind: 'main',
      courseId: 'tcc2',
      chapterId: 'tcc2-ch4-multiple-integrals',
      order: 4,
      title: 'Ứng dụng hình học và cơ học của tích phân bội: Diện tích, Thể tích, Khối lượng, Trọng tâm & Mô-men quán tính',
      shortTitle: 'Ứng dụng tích phân bội (S, V, m, G, I)',
      universityTopic: 'Giải tích nhiều biến — Ứng dụng hình học & Cơ học của Tích phân kép và Bội ba',
      level: 'trung-binh',
      formulaLatex: tex`\begin{aligned} &\text{Hình học: } S(D) = \iint\limits_D 1\,dx\,dy; \qquad V = \iint\limits_D \big[z_{\text{trên}}(x,y) - z_{\text{dưới}}(x,y)\big]dx\,dy = \iiint\limits_V 1\,dx\,dy\,dz \\ &\text{Cơ học bản phẳng } \rho(x,y):\quad m = \iint\limits_D \rho(x,y)\,dx\,dy, \quad x_G = \frac{1}{m}\iint\limits_D x\rho\,dx\,dy, \quad y_G = \frac{1}{m}\iint\limits_D y\rho\,dx\,dy \end{aligned}`,
      conditionsLatex: tex`z_{\text{trên}}(x, y) \ge z_{\text{dưới}}(x, y) \text{ trên } D; \quad \text{Hàm khối lượng riêng (mật độ) } \rho(x, y) \ge 0 \text{ (nếu đồng chất thì } \rho = \text{const rút gọn khỏi } x_G, y_G\text{)}`,
      plainLanguage: tex`Tích phân bội sinh ra từ chính nhu cầu đo đạc thế giới thực! Hãy nhớ quy luật cực kỳ nhất quán: (1) Lấy tích phân kép của số $1$ trên miền phẳng $D$ thì ra DIỆN TÍCH $S(D)$; (2) Lấy tích phân bội ba của số $1$ trên khối $V$ (hoặc tích phân kép của hiệu độ cao $z_{\text{trên}} - z_{\text{dưới}}$) thì ra THỂ TÍCH $V$; (3) Thay số $1$ bằng hàm mật độ nặng nhẹ $\rho$ thì ra tổng KHỐI LƯỢNG $m$; (4) Muốn tìm tọa độ TRỌNG TÂM $(x_G, y_G)$ (điểm cân bằng đặt đầu ngón tay đỡ tấm bìa không đổ), bạn chỉ việc tính trung bình có trọng số của tọa độ $x$ và $y$ theo khối lượng!`,
      miniExampleLatex: tex`D = [0, 2]\times[0, 1],\; \rho(x,y) = 3x \implies m = \int_0^2 3x\,dx \int_0^1 dy = 6 \cdot 1 = 6; \quad x_G = \frac{1}{6}\int_0^2 3x^2\,dx \int_0^1 dy = \frac{8}{6} = \frac{4}{3}`,
      miniExampleNote: tex`Vì tấm bìa càng sang bên phải ($x$ càng lớn) mật độ $\rho = 3x$ càng nặng, nên trọng tâm $x_G = \frac{4}{3} \approx 1{,}33$ lệch hẳn sang bên phải điểm giữa $x = 1$!`,
      variants: [
        {
          title: 'Mô-men quán tính của bản phẳng D đối với các trục Ox, Oy và gốc tọa độ O',
          latex: tex`I_x = \iint\limits_D y^2\,\rho(x,y)\,dx\,dy, \qquad I_y = \iint\limits_D x^2\,\rho(x,y)\,dx\,dy, \qquad I_O = I_x + I_y = \iint\limits_D (x^2 + y^2)\,\rho(x,y)\,dx\,dy`,
          note: tex`CHÚ Ý NGƯỢC CHỮ: Mô-men quán tính bằng (bình phương khoảng cách tới trục quay) × khối lượng! Khoảng cách từ điểm $(x, y)$ tới trục hoành $Ox$ là $|y|$ nên $I_x$ chứa $y^2$; khoảng cách tới trục tung $Oy$ là $|x|$ nên $I_y$ chứa $x^2$!`
        },
        {
          title: 'Khối lượng, Trọng tâm và Mô-men quán tính cho Vật thể 3D V với mật độ ρ(x, y, z)',
          latex: tex`m = \iiint\limits_V \rho\,dV;\quad x_G = \frac{1}{m}\iiint\limits_V x\rho\,dV,\; y_G = \frac{1}{m}\iiint\limits_V y\rho\,dV,\; z_G = \frac{1}{m}\iiint\limits_V z\rho\,dV;\quad I_{Oz} = \iiint\limits_V (x^2 + y^2)\rho\,dV`,
          note: tex`Bình phương khoảng cách từ điểm $(x, y, z)$ trong không gian tới trục $Oz$ chính là $x^2 + y^2$ (bằng $r^2$ trong tọa độ trụ — tính siêu nhanh!).`
        },
        {
          title: 'Trường hợp bản phẳng hoặc vật thể ĐỒNG CHẤT (ρ = hằng số không đổi)',
          latex: tex`\rho = \text{const} \implies x_G = \frac{1}{S(D)}\iint\limits_D x\,dx\,dy, \quad y_G = \frac{1}{S(D)}\iint\limits_D y\,dx\,dy`,
          note: tex`Khi đề ghi "bản phẳng đồng chất", hằng số $\rho$ ở tử và ở mẫu $m = \rho \cdot S(D)$ tự động rút gọn hết, bạn chỉ cần coi $\rho = 1$ và chia cho diện tích $S(D)$ (hoặc thể tích $V$)!`
        }
      ],
      patternRecognition: [
        tex`Đề bài yêu cầu "Tính diện tích miền phẳng $D$ giới hạn bởi các đường cong..." bằng tích phân kép.`,
        tex`Đề bài yêu cầu "Tính thể tích vật thể giới hạn bởi các mặt..." (không có chữ tích phân trong đề, bạn phải tự lập tích phân kép hoặc bội ba!).`,
        tex`Đề bài cơ học cho hàm khối lượng riêng $\rho(x,y)$ (hoặc nói "bản phẳng đồng chất") yêu cầu tìm khối lượng $m$, tọa độ trọng tâm $G(x_G, y_G)$ hoặc mô-men quán tính $I_x, I_y, I_O$.`
      ],
      patternKeywords: [
        'dien tich mien phang',
        'the tich vat the',
        'khoi luong ban phang',
        'toa do trong tam',
        'momen quan tinh',
        'ban phang dong chat'
      ],
      examTips: [
        tex`Tận dụng TÍNH ĐỐI XỨNG để khỏi phải tính 1 nửa bài toán trọng tâm! Nếu miền $D$ đối xứng qua trục $Oy$ VÀ hàm mật độ $\rho(x, y)$ chẵn theo $x$ (hoặc đồng chất), bạn được kết luận ngay lập tức $x_G = 0$ trong 1 dòng giải thích đối xứng mà không cần tính tích phân $x_G$!`,
        tex`Khi tính thể tích vật thể giới hạn bởi 2 mặt $z = f_1(x,y)$ và $z = f_2(x,y)$: để biết mặt nào là $z_{\text{trên}}$, mặt nào là $z_{\text{dưới}}$, chỉ cần chọn 1 điểm nằm bên trong miền chiếu $D_{xy}$ (ví dụ tâm $(0,0)$) thay vào cả 2 mặt xem anh nào lớn hơn là nắp trên, anh nào nhỏ hơn là đáy dưới!`
      ],
      classicMistakes: [
        tex`Lộn ngược chữ trong công thức Mô-men quán tính: viết nhầm $I_x = \iint_D x^2 \rho\,dx\,dy$ (SAI! Đối với trục $Ox$ phải là bình phương khoảng cách tới $Ox$ tức là $y^2$!).`,
        tex`Khi tính diện tích $S = \iint_D 1\,dx\,dy$ bằng tọa độ cực, thấy hàm là số $1$ rồi viết $\int d\varphi \int 1\,dr$ (quên mất Jacobian $r$! Phải là $\int d\varphi \int r\,dr$!).`,
        tex`Quên chia cho tổng khối lượng $m$ (hoặc quên chia cho diện tích $S$) khi kết luận tọa độ trọng tâm $x_G, y_G$.`
      ],
      prerequisiteIds: [
        'pre-int-basic-table',
        'pre-eq-quadratic-viet',
        'pre-arith-frac-common',
        'pre-arith-frac-muldiv'
      ],
      relatedFormulaIds: [
        'tcc2-ch4-double-integral-cartesian-order',
        'tcc2-ch4-double-integral-jacobian-polar',
        'tcc2-ch4-triple-integral-cylindrical-spherical'
      ],
      workedExamples: [
        {
          id: 'tcc2-ch4-ex-app-01',
          difficulty: 'trung-binh',
          title: 'Tính thể tích vật thể giới hạn bởi hai mặt cong bằng tích phân kép',
          problemStatement: 'Tính thể tích V của vật thể giới hạn bởi mặt paraboloid z = x² + y² và mặt phẳng nghiêng z = 2x.',
          problemLatex: tex`\text{Tính thể tích khối } V \text{ giới hạn bởi hai mặt: } z = x^2 + y^2 \text{ và } z = 2x.`,
          goalSummary: 'Cho hai mặt giao nhau tìm miền hình chiếu D là hình tròn lệch tâm x² + y² ≤ 2x, xác định mặt nắp z_trên = 2x và đáy z_dưới = x² + y², sau đó chuyển sang tọa độ cực tính thể tích.',
          finalAnswerLatex: tex`V = \frac{\pi}{2}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Tìm giao tuyến chiếu xuống Oxy để xác định miền đáy D và so sánh mặt trên - dưới',
              actionTag: 'Tìm hình chiếu D & Nắp - Đáy',
              latex: tex`x^2 + y^2 = 2x \implies D:\; \hlR{x^2 + y^2 \le 2x} \;\big((x-1)^2 + y^2 \le 1\big); \quad \text{Trên } D:\; \hlA{z_{\text{trên}} = 2x} \ge \hlA{z_{\text{dưới}} = x^2 + y^2}`,
              transitionLabel: 'Đề bài xuất phát → Cho hai phương trình z bằng nhau',
              explanation: tex`Cho hai mặt cắt nhau: $x^2 + y^2 = 2x \iff (x - 1)^2 + y^2 = 1$. Vậy hình chiếu của vật thể xuống mặt phẳng $Oxy$ là hình tròn $D: x^2 + y^2 \le 2x$ (tâm $(1, 0)$, bán kính $1$). Thử tại tâm $(1, 0) \in \mathring{D}$: mặt phẳng cho $z = 2(1) = 2$ lớn hơn mặt paraboloid $z = 1^2 + 0^2 = 1$, nên trên toàn miền $D$ mặt phẳng $z = 2x$ là NẮP TRÊN và paraboloid $z = x^2 + y^2$ là ĐÁY DƯỚI.`,
              narrationText: 'Bước một, cho hai phương trình z bằng nhau tìm được hình chiếu của vật thể xuống mặt phẳng O x y là hình tròn x bình cộng y bình nhỏ hơn hoặc bằng 2 x. Thử điểm tâm 1, 0 thấy trên miền D mặt phẳng z bằng 2 x nằm phía trên mặt paraboloid z bằng x bình cộng y bình.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch4-multiple-integral-applications',
                  role: 'primary',
                  whyUsed: 'Xác định miền chiếu D và thứ tự mặt nắp trên - mặt đáy dưới để lập công thức thể tích.',
                  mappings: [
                    { symbolLatex: tex`z_{\text{trên}} - z_{\text{dưới}}`, expressionLatex: tex`2x - (x^2 + y^2)`, note: 'Chiều cao cục bộ của vật thể' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Ngay từ bất phương trình miền $D$ ($x^2 + y^2 \le 2x$) ta đã thấy trực tiếp $2x \ge x^2 + y^2$ rồi!`,
                whyThisStep: tex`Lấy đúng $z_{\text{trên}} - z_{\text{dưới}} \ge 0$ đảm bảo thể tích tính ra là số dương.`,
                pitfallToAvoid: tex`Nếu lỡ trừ ngược $z_{\text{dưới}} - z_{\text{trên}}$ làm kết quả âm thì nhớ thể tích phải đóng trị tuyệt đối (nhưng trình bày chuẩn ngay từ đầu $2x - x^2 - y^2$ vẫn ăn điểm tối đa!).`
              }
            },
            {
              stepIndex: 2,
              title: 'Thiết lập công thức tích phân kép tính thể tích V trên miền D',
              actionTag: 'Lập tích phân thể tích',
              latex: tex`V = \iint\limits_D \left(\hlA{z_{\text{trên}}} - \hlA{z_{\text{dưới}}}\right)dx\,dy = \hlR{\iint\limits_D \left(2x - x^2 - y^2\right)dx\,dy}`,
              transitionLabel: 'Áp dụng V = ∬_D [z_trên - z_dưới] dx dy',
              explanation: tex`Áp dụng công thức thể tích khối trụ cong giới hạn giữa hai mặt: $V = \iint_D [2x - (x^2 + y^2)]\,dx\,dy$.`,
              narrationText: 'Bước hai, lắp vào công thức thể tích bằng tích phân kép trên miền D của hiệu 2 x trừ đi tổng x bình cộng y bình.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch4-multiple-integral-applications',
                  role: 'primary',
                  whyUsed: 'Công thức thể tích vật thể bằng tích phân kép.',
                  mappings: [
                    { symbolLatex: tex`V`, expressionLatex: tex`\iint_D (2x - x^2 - y^2)\,dx\,dy`, note: 'Tích phân kép trên hình tròn lệch tâm D' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cả hàm $(2x - (x^2+y^2))$ lẫn miền $D$ ($x^2 + y^2 \le 2x$) đều sinh ra để đổi tọa độ cực!`,
                whyThisStep: tex`Chuyển bài toán hình học không gian 3D về một bài tích phân kép 2D chuẩn mực.`,
                pitfallToAvoid: tex`Khi phá ngoặc $-(x^2 + y^2)$ nhớ đổi dấu cả hai thành $-x^2 - y^2$.`
              }
            },
            {
              stepIndex: 3,
              title: 'Đổi sang tọa độ cực chuẩn gốc O với Jacobian r',
              actionTag: 'Đổi sang tọa độ cực',
              latex: tex`\begin{cases} x = r\cos\varphi,\; y = r\sin\varphi,\; dx\,dy = \hlA{r}\,dr\,d\varphi \\ -\frac{\pi}{2} \le \varphi \le \frac{\pi}{2}, \quad 0 \le r \le 2\cos\varphi \end{cases} \implies V = \hlR{\int_{-\pi/2}^{\pi/2} d\varphi \int_0^{2\cos\varphi} (2r\cos\varphi - r^2)\cdot r\,dr}`,
              transitionLabel: 'Thay x = r cos φ, x² + y² = r² và nhân Jacobian r',
              explanation: tex`Trên hình tròn lệch tâm $x^2 + y^2 \le 2x$, đổi tọa độ cực ta đã quen thuộc bộ cận $-\frac{\pi}{2} \le \varphi \le \frac{\pi}{2}$ và $0 \le r \le 2\cos\varphi$. Biểu thức $(2x - (x^2 + y^2))$ biến thành $(2r\cos\varphi - r^2)$, nhân thêm định thức Jacobian $r$.`,
              narrationText: 'Bước ba, đổi sang tọa độ cực với góc phi từ trừ pi trên 2 đến pi trên 2, bán kính r từ 0 đến 2 cos phi. Hàm dưới dấu tích phân trở thành 2 r cos phi trừ r bình, tất cả nhân với định thức Ja-cô-bi r.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch4-double-integral-jacobian-polar',
                  role: 'related',
                  whyUsed: 'Đổi tích phân kép trên hình tròn lệch tâm x^2 + y^2 <= 2x sang tọa độ cực.',
                  mappings: [
                    { symbolLatex: tex`0 \le r \le 2a\cos\varphi`, expressionLatex: tex`0 \le r \le 2\cos\varphi`, note: 'Với a = 1' },
                    { symbolLatex: tex`(2x - x^2 - y^2)\cdot |J|`, expressionLatex: tex`(2r\cos\varphi - r^2)r`, note: 'Nhân thêm Jacobian r' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Ngoặc $(2r\cos\varphi - r^2)$ phải được bọc kỹ để nhân Jacobian $r$ vào CẢ HAI số hạng!`,
                whyThisStep: tex`Khử sạch căn thức của biên hình tròn.`,
                pitfallToAvoid: tex`Đừng viết $2r\cos\varphi - r^2 \cdot r$ (thiếu ngoặc sẽ chỉ nhân $r$ vào số hạng sau!).`
              }
            },
            {
              stepIndex: 4,
              title: 'Nhân phân phối r và tính tích phân bên trong theo biến r',
              actionTag: 'Tính tích phân trong theo r',
              latex: tex`\int_0^{2\cos\varphi} \left(\hlT{2r^2\cos\varphi - r^3}\right)dr = \left[\frac{2\cos\varphi}{3}r^3 - \frac{r^4}{4}\right]_{r=0}^{r=2\cos\varphi} = \frac{16}{3}\cos^4\varphi - \frac{16}{4}\cos^4\varphi = \hlR{\frac{4}{3}\cos^4\varphi}`,
              transitionLabel: 'Nguyên hàm theo r rồi thế r = 2 cos φ',
              explanation: tex`Nhân $r$ vào ngoặc được $2\cos\varphi \cdot r^2 - r^3$. Nguyên hàm theo $r$ là $\frac{2\cos\varphi}{3}r^3 - \frac{r^4}{4}$. Thế cận trên $r = 2\cos\varphi$: số hạng đầu ra $\frac{2\cos\varphi}{3}(8\cos^3\varphi) = \frac{16}{3}\cos^4\varphi$; số hạng sau ra $\frac{16\cos^4\varphi}{4} = 4\cos^4\varphi$. Trừ hai đơn thức đồng dạng: $\left(\frac{16}{3} - 4\right)\cos^4\varphi = \frac{4}{3}\cos^4\varphi$!`,
              narrationText: 'Bước bốn, nhân r vào ngoặc được 2 r bình cos phi trừ r mũ 3. Lấy nguyên hàm theo r và thế cận trên r bằng 2 cos phi, ta được 16 phần 3 cos mũ 4 phi trừ đi 4 cos mũ 4 phi, thu gọn còn 4 phần 3 nhân cos mũ 4 phi.',
              durationMs: 5000,
              formulaRefs: [
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Nguyên hàm ∫ r^2 dr = r^3 / 3 và ∫ r^3 dr = r^4 / 4.',
                  mappings: [
                    { symbolLatex: tex`\frac{16}{3} - 4`, expressionLatex: tex`\frac{16 - 12}{3} = \frac{4}{3}`, note: 'Gom hai hạng tử cos^4 φ' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cả hai số hạng sau khi thay $r = 2\cos\varphi$ đều có chung $\cos^4\varphi$ nên gộp thành một đơn thức duy nhất!`,
                whyThisStep: tex`Thu gọn ngay trước khi bước sang tích phân theo góc $\varphi$.`,
                pitfallToAvoid: tex`Tính $(2\cos\varphi)^4 = 2^4 \cos^4\varphi = 16\cos^4\varphi$, chia $4$ ra $4\cos^4\varphi$.`
              }
            },
            {
              stepIndex: 5,
              title: 'Dùng tính chẵn và hạ bậc hai lần cho tích phân cos⁴φ theo góc φ',
              actionTag: 'Hạ bậc tích phân lượng giác',
              latex: tex`V = \frac{4}{3}\int_{-\pi/2}^{\pi/2} \cos^4\varphi\,d\varphi = \frac{8}{3}\int_0^{\pi/2} \left(\frac{1 + \cos 2\varphi}{2}\right)^2 d\varphi = \hlR{\frac{2}{3}\int_0^{\pi/2}\left(\frac{3}{2} + 2\cos 2\varphi + \frac{1}{2}\cos 4\varphi\right)d\varphi}`,
              transitionLabel: 'Gấp đôi cận [0, π/2] và hạ bậc cos⁴φ về cos 2φ, cos 4φ',
              explanation: tex`Dùng tính chất hàm chẵn gấp đôi cận về $[0, \frac{\pi}{2}]$: hệ số $\frac{4}{3} \cdot 2 = \frac{8}{3}$. Hạ bậc $\cos^4\varphi = \frac{1}{4}(1 + 2\cos 2\varphi + \cos^2 2\varphi) = \frac{1}{4}\left(1 + 2\cos 2\varphi + \frac{1 + \cos 4\varphi}{2}\right)$; rút gọn $\frac{8}{3} \cdot \frac{1}{4} = \frac{2}{3}$, bên trong còn $\frac{3}{2} + 2\cos 2\varphi + \frac{1}{2}\cos 4\varphi$.`,
              narrationText: 'Bước năm, dùng tính chất hàm chẵn đưa về hai lần tích phân từ 0 đến pi trên 2, sau đó áp dụng công thức hạ bậc hai lần liên tiếp cho cos mũ 4 phi đưa về tổng của 3 phần 2 cộng 2 cos 2 phi cộng 1 phần 2 cos 4 phi.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-power-reduction',
                  role: 'prerequisite',
                  whyUsed: 'Hạ bậc hai lần cos^4 φ = 3/8 + (1/2)cos 2φ + (1/8)cos 4φ.',
                  mappings: [
                    { symbolLatex: tex`\cos^2\varphi`, expressionLatex: tex`\frac{1 + \cos 2\varphi}{2}`, note: 'Công thức hạ bậc cơ sở' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cụm $\int_{-\pi/2}^{\pi/2} \cos^4\varphi\,d\varphi = \frac{3\pi}{8}$ lặp lại ở hầu hết mọi bài đường tròn lệch tâm $x^2 + y^2 \le 2ax$!`,
                whyThisStep: tex`Làm chủ tích phân $\cos^4\varphi$ này coi như bạn nắm chắc 100% dạng bài đường tròn lệch tâm.`,
                pitfallToAvoid: tex`Chú ý hệ số $\frac{8}{3}$ chia cho mẫu $4$ còn $\frac{2}{3}$.`
              }
            },
            {
              stepIndex: 6,
              title: 'Lấy nguyên hàm, thế cận [0, π/2] và kết luận thể tích V',
              actionTag: 'Thế cận kết luận V',
              latex: tex`V = \frac{2}{3}\left[\frac{3}{2}\varphi + \sin 2\varphi + \frac{\sin 4\varphi}{8}\right]_0^{\pi/2} = \frac{2}{\hlC{3}} \cdot \left(\frac{\hlC{3}}{2} \cdot \frac{\pi}{2}\right) = \hlR{\frac{\pi}{2}}`,
              transitionLabel: 'Thế cận π/2 và 0, triệt tiêu các số hạng sin',
              explanation: tex`Lấy nguyên hàm và thế cận từ $0$ đến $\frac{\pi}{2}$: các số hạng $\sin 2\varphi$ và $\sin 4\varphi$ đều bằng $0$ tại cả hai đầu cận, chỉ còn lại $\frac{2}{3} \cdot \frac{3}{2} \cdot \frac{\pi}{2} = \frac{\pi}{2}$ (đơn vị thể tích).`,
              narrationText: 'Bước sáu, lấy nguyên hàm và thế cận từ 0 đến pi trên 2. Các số hạng sin đều bằng 0 tại hai cận, rút gọn 2 phần 3 nhân 3 phần 2 nhân pi trên 2, ta thu được thể tích vật thể V bằng pi trên 2.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-muldiv',
                  role: 'prerequisite',
                  whyUsed: 'Nhân phân số (2/3) · (3/2) · (π/2) = π/2.',
                  mappings: [
                    { symbolLatex: tex`\frac{2}{3}\cdot\frac{3}{2}`, expressionLatex: tex`1`, note: 'Hai phân số nghịch đảo nhân nhau bằng 1' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Kết quả $V = \frac{\pi}{2} > 0$ dương đẹp!`,
                whyThisStep: tex`Hoàn thành bài toán thể tích giới hạn bởi hai mặt không gian.`,
                pitfallToAvoid: tex`Lưu ý nếu bạn khéo léo dịch tâm ngay ở Bước 2 bằng cách viết $2x - x^2 - y^2 = 1 - [(x-1)^2 + y^2]$ rồi đặt $x - 1 = \tilde{r}\cos\tilde{\varphi},\; y = \tilde{r}\sin\tilde{\varphi}$ ($\tilde{r} \in [0,1], \tilde{\varphi} \in [0,2\pi]$) thì $V = \int_0^{2\pi} d\tilde{\varphi} \int_0^1 (1 - \tilde{r}^2)\tilde{r}\,d\tilde{r} = 2\pi \cdot \frac{1}{4} = \frac{\pi}{2}$ còn nhanh gấp 3 lần nữa!`
              }
            }
          ]
        },
        {
          id: 'tcc2-ch4-ex-app-02',
          difficulty: 'trung-binh',
          title: 'Tìm khối lượng, tọa độ trọng tâm và mô-men quán tính của bản phẳng tam giác không đồng chất',
          problemStatement: 'Cho bản phẳng mỏng chiếm miền tam giác D giới hạn bởi các đường y = 0, x = 1 và y = x, có hàm khối lượng riêng tại điểm (x, y) là ρ(x, y) = 6x. Tính khối lượng m, tọa độ trọng tâm G(x_G, y_G) và mô-men quán tính I_y của bản phẳng.',
          problemLatex: tex`D:\; \begin{cases} 0 \le x \le 1 \\ 0 \le y \le x \end{cases}, \qquad \rho(x, y) = 6x. \quad \text{Tính } m,\; G(x_G, y_G) \text{ và } I_y.`,
          goalSummary: 'Thiết lập cận 0 ≤ x ≤ 1 và 0 ≤ y ≤ x cho tam giác D, lần lượt tính tích phân kép tìm m = 2, sau đó tính x_G, y_G và mô-men quán tính I_y đối với trục tung Oy.',
          finalAnswerLatex: tex`m = 2; \qquad G\left(x_G, y_G\right) = \left(\frac{3}{4},\; \frac{3}{8}\right); \qquad I_y = \frac{6}{5}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Xác định cận tích phân trên miền tam giác D và lập công thức khối lượng m',
              actionTag: 'Lập công thức khối lượng m',
              latex: tex`D:\; 0 \le x \le 1,\; 0 \le y \le x \implies m = \iint\limits_D \hlA{\rho(x, y)}\,dx\,dy = \hlR{\int_0^1 dx \int_0^x 6x\,dy}`,
              transitionLabel: 'Đề bài xuất phát → Thay ρ(x, y) = 6x vào m = ∬_D ρ dx dy',
              explanation: tex`Tam giác $D$ giới hạn bởi trục hoành $y = 0$ (cận dưới), đường chéo $y = x$ (cận trên) và đường thẳng đứng $x = 1$ (giao tại gốc $O(0,0)$ nên $0 \le x \le 1$). Thay mật độ $\rho(x, y) = 6x$ vào công thức khối lượng $m = \iint_D \rho(x, y)\,dx\,dy$.`,
              narrationText: 'Bước một, miền tam giác D có x chạy từ 0 đến 1 và y chạy từ 0 đến x. Lắp hàm khối lượng riêng rô bằng 6 x vào công thức khối lượng m bằng tích phân kép của rô trên miền D.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch4-multiple-integral-applications',
                  role: 'primary',
                  whyUsed: 'Công thức tính khối lượng bản phẳng không đồng chất m = ∬_D ρ(x, y) dx dy.',
                  mappings: [
                    { symbolLatex: tex`\rho(x, y)`, expressionLatex: tex`6x`, note: 'Mật độ khối lượng mặt' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Các đường biên đều là đường thẳng bậc nhất ($y = 0, y = x, x = 1$) nên tính trực tiếp bằng tọa độ Đề-các!`,
                whyThisStep: tex`Phải tính tổng khối lượng $m$ đầu tiên vì cả $x_G$ lẫn $y_G$ đều cần chia cho $m$.`,
                pitfallToAvoid: tex`Bản phẳng KHÔNG đồng chất ($\rho = 6x$ thay đổi theo $x$), tuyệt đối không được thay $m$ bằng diện tích tam giác $S = \frac{1}{2}$!`
              }
            },
            {
              stepIndex: 2,
              title: 'Tính tích phân lặp tìm tổng khối lượng m của bản phẳng',
              actionTag: 'Tính khối lượng m',
              latex: tex`m = \int_0^1 6x \Big[\hlT{y}\Big]_{y=0}^{y=x} dx = \int_0^1 6x^2\,dx = \Big[\hlT{2x^3}\Big]_0^1 = 2(1^3 - 0^3) = \hlR{2}`,
              transitionLabel: '∫₀ˣ 6x dy = 6x² và ∫₀¹ 6x² dx = 2',
              explanation: tex`Tích phân trong theo $y$ (coi $6x$ là hằng số): $\int_0^x 6x\,dy = 6x(x - 0) = 6x^2$. Tích phân ngoài theo $x$: $\int_0^1 6x^2\,dx = \left[6 \cdot \frac{x^3}{3}\right]_0^1 = \left[2x^3\right]_0^1 = 2$. Vậy khối lượng bản phẳng là $m = 2$.`,
              narrationText: 'Bước hai, tính tích phân trong theo y được 6 x nhân x bằng 6 x bình. Lấy tiếp tích phân ngoài theo x từ 0 đến 1 được nguyên hàm 2 x mũ 3 thế cận bằng 2. Vậy khối lượng m bằng 2.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Nguyên hàm lũy thừa ∫ 6x^2 dx = 6 · (x^3 / 3) = 2x^3.',
                  mappings: [
                    { symbolLatex: tex`\int 6x^2\,dx`, expressionLatex: tex`2x^3`, note: 'Rút gọn 6/3 = 2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$m = 2 > 0$ là một số nguyên chẵn đẹp, báo hiệu các phép tính sau sẽ rất gọn!`,
                whyThisStep: tex`Có $m = 2$ rồi, hệ số phía trước trọng tâm $\frac{1}{m}$ chính là $\frac{1}{2}$.`,
                pitfallToAvoid: tex`Nếu tính nhầm $m$ ở Bước 2 thì sẽ kéo theo sai dây chuyền cả $x_G$ và $y_G$ ở Bước 3, Bước 4, nên hãy nhẩm kiểm tra kỹ bước này!`
              }
            },
            {
              stepIndex: 3,
              title: 'Tính hoành độ trọng tâm x_G của bản phẳng',
              actionTag: 'Tính hoành độ trọng tâm x_G',
              latex: tex`x_G = \frac{1}{\hlA{m}}\iint\limits_D x\,\rho(x,y)\,dx\,dy = \frac{1}{2}\int_0^1 dx \int_0^x x(\hlA{6x})\,dy = \frac{1}{2}\int_0^1 6x^2 \Big[y\Big]_0^x dx = \frac{1}{2}\int_0^1 6x^3\,dx = \frac{1}{2}\left[\frac{6x^4}{4}\right]_0^1 = \hlR{\frac{3}{4}}`,
              transitionLabel: 'Nhân thêm x vào ρ = 6x thành 6x² và chia cho m = 2',
              explanation: tex`Áp dụng $x_G = \frac{1}{m}\iint_D x\rho\,dx\,dy$ với $m = 2$ và $x\rho = x(6x) = 6x^2$. Tích phân trong theo $y$ từ $0$ đến $x$ nhân thêm $x$ thành $6x^3$. Nguyên hàm $\int_0^1 6x^3\,dx = \frac{6}{4} = \frac{3}{2}$, nhân với $\frac{1}{2}$ bên ngoài được $x_G = \frac{3}{4}$.`,
              narrationText: 'Bước ba, tính hoành độ trọng tâm x G bằng 1 phần m nhân tích phân kép của x nhân rô. Biểu thức x nhân 6 x thành 6 x bình, lấy tích phân theo y từ 0 đến x thành 6 x mũ 3, lấy tiếp tích phân theo x từ 0 đến 1 được 6 phần 4, nhân với 1 phần 2 ở ngoài thu được x G bằng 3 phần 4.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch4-multiple-integral-applications',
                  role: 'primary',
                  whyUsed: 'Công thức hoành độ trọng tâm bản phẳng x_G = (1/m) ∬_D x ρ(x,y) dx dy.',
                  mappings: [
                    { symbolLatex: tex`x\cdot\rho(x,y)`, expressionLatex: tex`x\cdot 6x = 6x^2`, note: 'Mô-men tĩnh đối với trục Oy' },
                    { symbolLatex: tex`x_G`, expressionLatex: tex`\frac{3}{4}`, note: 'Hoành độ điểm trọng tâm G' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Kiểm tra vật lý: Tam giác có $x \in [0, 1]$ (nếu đồng chất thì trọng tâm ở $\frac{0+1+1}{3} = \frac{2}{3} \approx 0{,}67$); vì mật độ $\rho = 6x$ nặng hơn về phía $x = 1$ nên $x_G = \frac{3}{4} = 0{,}75 > 0{,}67$ và vẫn nằm trong $[0, 1]$ — cực kỳ hợp lý!`,
                whyThisStep: tex`Luôn kiểm tra xem tọa độ trọng tâm tìm ra có thực sự nằm BÊN TRONG miền tam giác $D$ hay không!`,
                pitfallToAvoid: tex`Nếu bạn quên chia cho $m = 2$ sẽ ra $x_G = \frac{3}{2} = 1{,}5 > 1$ (trọng tâm bay ra ngoài tấm tam giác!) — phát hiện lỗi quên chia $m$ ngay lập tức!`
              }
            },
            {
              stepIndex: 4,
              title: 'Tính tung độ trọng tâm y_G của bản phẳng',
              actionTag: 'Tính tung độ trọng tâm y_G',
              latex: tex`y_G = \frac{1}{\hlA{m}}\iint\limits_D y\,\rho(x,y)\,dx\,dy = \frac{1}{2}\int_0^1 dx \int_0^x \hlT{6xy}\,dy = \frac{1}{2}\int_0^1 6x\left[\frac{y^2}{2}\right]_{y=0}^{y=x} dx = \frac{1}{2}\int_0^1 3x^3\,dx = \frac{1}{2}\cdot\frac{3}{4} = \hlR{\frac{3}{8}}`,
              transitionLabel: 'Nhân thêm y vào ρ = 6x thành 6xy và chia cho m = 2',
              explanation: tex`Áp dụng $y_G = \frac{1}{m}\iint_D y\rho\,dx\,dy$ với $y\rho = 6xy$. Lần này tích phân trong có chứa chữ $y$: $\int_0^x 6xy\,dy = 6x \cdot \left[\frac{y^2}{2}\right]_0^x = 3x \cdot x^2 = 3x^3$. Lấy tích phân ngoài $\int_0^1 3x^3\,dx = \frac{3}{4}$, nhân với $\frac{1}{2}$ được $y_G = \frac{3}{8}$.`,
              narrationText: 'Bước bốn, tính tung độ trọng tâm y G bằng 1 phần 2 nhân tích phân kép của y nhân 6 x. Tích phân bên trong theo y của 6 x y từ 0 đến x bằng 3 x mũ 3. Tích phân ngoài theo x từ 0 đến 1 được 3 phần 4, nhân với 1 phần 2 được y G bằng 3 phần 8.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch4-multiple-integral-applications',
                  role: 'primary',
                  whyUsed: 'Công thức tung độ trọng tâm bản phẳng y_G = (1/m) ∬_D y ρ(x,y) dx dy.',
                  mappings: [
                    { symbolLatex: tex`y\cdot\rho(x,y)`, expressionLatex: tex`6xy`, note: 'Mô-men tĩnh đối với trục Ox' },
                    { symbolLatex: tex`y_G`, expressionLatex: tex`\frac{3}{8}`, note: 'Tung độ điểm trọng tâm G' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Nhìn nhanh bằng đối xứng hình học: Với mỗi lát cắt thẳng đứng $x$ cố định, mật độ $\rho = 6x$ không phụ thuộc $y$ nên điểm cân bằng theo chiều dọc nằm chính giữa đoạn $[0, x]$, tức $y_G = \frac{1}{2} x_G = \frac{1}{2}\cdot\frac{3}{4} = \frac{3}{8}$ — khớp 100%!`,
                whyThisStep: tex`Xác định trọn vẹn tọa độ điểm trọng tâm $G\left(\frac{3}{4}, \frac{3}{8}\right) \in D$.`,
                pitfallToAvoid: tex`Khi lấy nguyên hàm $\int 6xy\,dy$ nhớ có chữ $y^1$ nên ra $6x \cdot \frac{y^2}{2} = 3xy^2$ (khác với Bước 3 không có chữ $y$).`
              }
            },
            {
              stepIndex: 5,
              title: 'Thiết lập công thức mô-men quán tính I_y đối với trục tung Oy (nhân với x²!)',
              actionTag: 'Lập công thức I_y',
              latex: tex`I_y = \iint\limits_D \hlA{x^2}\,\rho(x, y)\,dx\,dy = \int_0^1 dx \int_0^x x^2(6x)\,dy = \hlR{\int_0^1 dx \int_0^x 6x^3\,dy}`,
              transitionLabel: 'Khoảng cách từ (x, y) tới trục Oy là |x| ⇒ nhân x² với ρ',
              explanation: tex`Mô-men quán tính đối với trục tung $Oy$ bằng tích phân của (bình phương khoảng cách tới trục $Oy$) nhân với mật độ $\rho(x, y)$. Khoảng cách từ điểm $(x, y)$ đến trục $Oy$ là $|x|$, nên bình phương khoảng cách là $x^2$, nhân với $\rho = 6x$ thành $6x^3$. (Lưu ý: Mô-men quán tính KHÔNG chia cho $m$!).`,
              narrationText: 'Bước năm, lập công thức tính mô-men quán tính I y đối với trục tung O y. Vì khoảng cách từ điểm x, y đến trục tung là trị tuyệt đối của x nên ta nhân x bình phương với mật độ 6 x được 6 x mũ 3 dưới dấu tích phân.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch4-multiple-integral-applications',
                  role: 'primary',
                  whyUsed: 'Áp dụng biến thể công thức mô-men quán tính đối với trục Oy: I_y = ∬_D x^2 ρ(x,y) dx dy.',
                  mappings: [
                    { symbolLatex: tex`x^2 \cdot \rho(x,y)`, expressionLatex: tex`x^2 \cdot 6x = 6x^3`, note: 'Bình phương cánh tay đòn tới Oy nhân mật độ' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Chỉ số dưới chân là $I_y$ thì biểu thức bên trong phải nhân với $x^2$ (đảo chữ $y \leftrightarrow x$)!`,
                whyThisStep: tex`Hiểu ý nghĩa vật lý "cánh tay đòn tới trục quay $Oy$ chính là hoành độ $|x|$" giúp bạn không bao giờ viết nhầm thành $y^2$.`,
                pitfallToAvoid: tex`Phân biệt rõ: Trọng tâm $x_G$ thì CÓ chia $\frac{1}{m}$, còn Mô-men quán tính $I_y$ thì KHÔNG chia $\frac{1}{m}$!`
              }
            },
            {
              stepIndex: 6,
              title: 'Tính tích phân lặp và kết luận mô-men quán tính I_y',
              actionTag: 'Tính I_y & Kết luận',
              latex: tex`I_y = \int_0^1 6x^3 \Big[y\Big]_{y=0}^{y=x} dx = \int_0^1 6x^4\,dx = \left[\frac{6x^5}{5}\right]_0^1 = \hlR{\frac{6}{5}}`,
              transitionLabel: '∫₀ˣ 6x³ dy = 6x⁴ và ∫₀¹ 6x⁴ dx = 6/5',
              explanation: tex`Tích phân trong theo $y$ (với $6x^3$ là hằng số): $\int_0^x 6x^3\,dy = 6x^4$. Tích phân ngoài theo $x$: $\int_0^1 6x^4\,dx = \left[\frac{6x^5}{5}\right]_0^1 = \frac{6}{5}$. Vậy ta hoàn tất trọn bộ đáp số: $m = 2$, $G\left(\frac{3}{4}, \frac{3}{8}\right)$ và $I_y = \frac{6}{5}$.`,
              narrationText: 'Bước sáu, lấy tích phân bên trong theo y từ 0 đến x được 6 x mũ 4, sau đó lấy tích phân ngoài theo x từ 0 đến 1 được nguyên hàm 6 x mũ 5 chia 5, thế cận thu được mô-men quán tính I y bằng 6 phần 5.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-int-basic-table',
                  role: 'prerequisite',
                  whyUsed: 'Nguyên hàm lũy thừa ∫ 6x^4 dx = (6/5) x^5.',
                  mappings: [
                    { symbolLatex: tex`\int 6x^4\,dx`, expressionLatex: tex`\frac{6x^5}{5}`, note: 'Với α = 4' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mô-men quán tính luôn dương ($I_y = \frac{6}{5} > 0$) vì $x^2 \ge 0$ và $\rho \ge 0$.`,
                whyThisStep: tex`Hoàn tất trọn vẹn cả 3 đại lượng cơ học đặc trưng nhất của bản phẳng.`,
                pitfallToAvoid: tex`Nếu đề hỏi thêm mô-men quán tính đối với gốc tọa độ $I_O$, bạn chỉ cần tính nốt $I_x = \iint_D y^2(6x)\,dx\,dy = \int_0^1 2x^4\,dx = \frac{2}{5}$ rồi cộng $I_O = I_x + I_y = \frac{2}{5} + \frac{6}{5} = \frac{8}{5}$!`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc2-ch4-q-app-01',
          question: tex`Cho bản phẳng mỏng có miền $D$ và hàm mật độ khối lượng riêng $\rho(x, y)$. Công thức tính mô-men quán tính $I_x$ của bản phẳng đối với trục hoành $Ox$ là:`,
          options: [
            tex`$I_x = \iint_D x^2 \rho(x, y)\,dx\,dy$`,
            tex`$I_x = \iint_D y^2 \rho(x, y)\,dx\,dy$`,
            tex`$I_x = \frac{1}{m}\iint_D x \rho(x, y)\,dx\,dy$`,
            tex`$I_x = \iint_D (x^2 + y^2) \rho(x, y)\,dx\,dy$`
          ],
          correctIndex: 1,
          explanation: tex`Khoảng cách từ điểm $M(x, y)$ đến trục hoành $Ox$ là $|y|$. Mô-men quán tính đối với trục $Ox$ bằng tích phân của bình phương khoảng cách tới trục $Ox$ nhân khối lượng vi phân: $I_x = \iint_D y^2 \rho(x, y)\,dx\,dy$.`
        },
        {
          id: 'tcc2-ch4-q-app-02',
          question: tex`Diện tích miền phẳng $D$ nằm trong góc phần tư thứ nhất ($x \ge 0, y \ge 0$) và bị giới hạn bởi đường elip $\frac{x^2}{9} + \frac{y^2}{16} \le 1$ bằng bao nhiêu?`,
          options: [
            tex`$12\pi$`,
            tex`$3\pi$`,
            tex`$6\pi$`,
            tex`$36\pi$`
          ],
          correctIndex: 1,
          explanation: tex`Đổi tọa độ cực suy rộng $x = 3r\cos\varphi, y = 4r\sin\varphi$ có $|J| = 3 \cdot 4 \cdot r = 12r$, với $r \in [0, 1]$ và góc phần tư thứ nhất $\varphi \in [0, \frac{\pi}{2}]$. Diện tích $S = \iint_D 1\,dx\,dy = \int_0^{\pi/2} d\varphi \int_0^1 12r\,dr = \frac{\pi}{2} \cdot \left[6r^2\right]_0^1 = 3\pi$ (bằng $\frac{1}{4}$ diện tích cả elip $\pi a b = 12\pi$).`
        }
      ]
    }
  ];

  if (typeof window !== 'undefined' && window.MathRegistry) {
    window.MathRegistry.registerFormulas(FORMULAS);
  }
})();
