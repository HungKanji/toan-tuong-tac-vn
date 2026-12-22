(function () {
  'use strict';
  const tex = String.raw;

  const FORMULAS = [
    // =========================================================================
    // 1. TÍCH VÔ HƯỚNG, CHUẨN, CAUCHY-SCHWARZ & GÓC GIỮA HAI VECTOR
    // =========================================================================
    {
      id: 'tcc1-ch5-inner-product-norm-angle',
      kind: 'main',
      courseId: 'tcc1',
      chapterId: 'tcc1-ch5-euclidean-spaces',
      order: 1,
      title: 'Tích vô hướng, Chuẩn (Độ dài), Bất đẳng thức Cauchy-Schwarz & Góc giữa hai vector',
      shortTitle: 'Tích vô hướng, Chuẩn & Góc',
      level: 'co-ban',
      universityTopic: 'Đại số tuyến tính — Không gian Euclid & Tích vô hướng',
      formulaLatex: tex`\langle u, v \rangle = \sum_{i=1}^{n} u_i v_i, \quad \|u\| = \sqrt{\langle u, u \rangle}, \quad |\langle u, v \rangle| \le \|u\| \cdot \|v\|, \quad \cos \varphi = \frac{\langle u, v \rangle}{\|u\| \cdot \|v\|}`,
      conditionsLatex: tex`u, v \in V \text{ (không gian Euclid thực)}; \text{ công thức góc } \varphi \in [0, \pi] \text{ yêu cầu } u \neq 0, v \neq 0`,
      plainLanguage: tex`Ở không gian vector tổng quát (Chương 4), ta mới chỉ biết cộng vector và nhân với một số chứ chưa biết "đo chiều dài" hay "đo góc". Tích vô hướng $\langle u, v \rangle$ chính là chiếc thước đo vạn năng biến không gian vector thành Không gian Euclid: lấy vector nhân vô hướng với chính nó rồi khai căn ra độ dài $\|u\|$; lấy tích vô hướng chia cho tích hai độ dài ra $\cos \varphi$ của góc kẹp giữa chúng (luôn nằm trong $[-1, 1]$ nhờ bất đẳng thức Cauchy-Schwarz).`,
      miniExampleLatex: tex`u = (3, -4) \implies \|u\| = \sqrt{3^2 + (-4)^2} = \sqrt{9 + 16} = 5`,
      miniExampleNote: tex`Trong $\mathbb{R}^2$ chính tắc, chuẩn $\|u\|$ chính là độ dài cạnh huyền Pytago.`,
      variants: [
        {
          title: 'Tích vô hướng có trọng số dương trong Rⁿ',
          latex: tex`\langle u, v \rangle = k_1 u_1 v_1 + k_2 u_2 v_2 + \dots + k_n u_n v_n \quad (k_i > 0)`,
          note: tex`Mọi hệ số trọng số $k_i$ bắt buộc phải dương thực sự để đảm bảo $\langle u, u \rangle > 0$ với mọi $u \neq 0$.`
        },
        {
          title: 'Tích vô hướng trên không gian hàm liên tục C[a, b]',
          latex: tex`\langle f, g \rangle = \int_{a}^{b} f(x)g(x)\,dx, \quad \|f\| = \sqrt{\int_{a}^{b} [f(x)]^2\,dx}`,
          note: tex`Hai hàm số $f, g$ gọi là trực giao trên $[a, b]$ nếu tích phân của tích $f(x)g(x)$ trên $[a, b]$ bằng $0$.`
        },
        {
          title: 'Khoảng cách Euclid & Định lý Pytago tổng quát',
          latex: tex`d(u, v) = \|u - v\| = \sqrt{\langle u - v, u - v \rangle}; \quad u \perp v \iff \langle u, v \rangle = 0 \implies \|u \pm v\|^2 = \|u\|^2 + \|v\|^2`,
          note: tex`Khi $\langle u, v \rangle = 0$, số hạng chéo $2\langle u, v \rangle$ triệt tiêu hoàn toàn.`
        },
        {
          title: 'Chuẩn hóa vector về vector đơn vị (độ dài bằng 1)',
          latex: tex`e = \frac{1}{\|u\|} u = \frac{u}{\|u\|} \implies \|e\| = 1`,
          note: tex`Chỉ thực hiện được khi $u \neq 0$; vector $e$ giữ nguyên hướng của $u$ nhưng có chuẩn bằng $1$.`
        }
      ],
      patternRecognition: [
        tex`Đề bài cho hai vector $u, v$ (hoặc hai đa thức, hai hàm số) và yêu cầu tính độ dài, khoảng cách $d(u, v)$ hoặc góc $\varphi$.`,
        tex`Đề bài định nghĩa một công thức $\langle u, v \rangle$ lạ (khác tổng $u_i v_i$ thông thường) rồi hỏi hai vector có vuông góc không.`,
        tex`Đề bài yêu cầu chứng minh bất đẳng thức dạng $(a_1 b_1 + \dots + a_n b_n)^2 \le (a_1^2 + \dots + a_n^2)(b_1^2 + \dots + b_n^2)$.`
      ],
      patternKeywords: [
        'tich vo huong',
        'chuan vector',
        'do dai vector',
        'goc giua hai vector',
        'Cauchy-Schwarz',
        'khong gian Euclid',
        'khoang cach d(u,v)'
      ],
      examTips: [
        tex`Khi đề bài cho tích vô hướng phi chính tắc (ví dụ $\langle u, v \rangle = 2u_1 v_1 + 3u_2 v_2$), MỌI công thức độ dài $\|u\|$, khoảng cách và góc đều phải tính thông qua tích vô hướng mới đó chứ tuyệt đối không dùng công thức Pytago quen thuộc!`,
        tex`Sau khi tính xong $\cos \varphi$, luôn liếc mắt kiểm tra xem giá trị có nằm trong đoạn $[-1, 1]$ không. Nếu ra lớn hơn $1$ hoặc nhỏ hơn $-1$ thì chắc chắn bạn đã tính nhầm tích vô hướng hoặc quên lấy căn ở mẫu số!`
      ],
      classicMistakes: [
        tex`Quên lấy căn bậc hai khi tính chuẩn: nhầm $\|u\|^2 = \langle u, u \rangle$ thành $\|u\|$, dẫn đến mẫu số của $\cos \varphi$ bị bình phương sai.`,
        tex`Bình phương tọa độ âm bị sai dấu: viết $-2^2 = -4$ thay vì $(-2)^2 = +4$ trong biểu thức $\|u\| = \sqrt{u_1^2 + u_2^2 + u_3^2}$.`,
        tex`Nhầm tích vô hướng $\langle u, v \rangle$ là một vector: kết quả của tích vô hướng LUÔN là một con số thực (vô hướng), không phải bộ tọa độ.`
      ],
      prerequisiteIds: [
        'pre-arith-sign-mul',
        'pre-arith-sign-add',
        'pre-rad-nth-rules',
        'pre-trig-inverse'
      ],
      relatedFormulaIds: [
        'tcc1-ch5-orthogonal-gram-schmidt',
        'tcc1-ch5-orthogonal-complement-projection'
      ],
      workedExamples: [
        {
          id: 'tcc1-ch5-ex-inner-angle-1',
          difficulty: 'de',
          title: 'Tính tích vô hướng, chuẩn và góc giữa hai vector trong R³ chính tắc',
          problemStatement: tex`Trong không gian Euclid $\mathbb{R}^3$ với tích vô hướng chính tắc, cho hai vector $u = (1, -2, 2)$ và $v = (2, 1, -2)$. Hãy tính tích vô hướng $\langle u, v \rangle$, chuẩn $\|u\|$, $\|v\|$ và góc $\varphi$ giữa hai vector đó.`,
          problemLatex: tex`u = (1, -2, 2), \quad v = (2, 1, -2) \implies \langle u, v \rangle = ?, \; \|u\| = ?, \; \|v\| = ?, \; \varphi = ?`,
          goalSummary: 'Nhân từng cặp tọa độ tương ứng rồi cộng lại để tìm tích vô hướng, tính căn tổng bình phương tọa độ để tìm hai độ dài, sau đó lập tỉ số tìm cosin góc kẹp.',
          finalAnswerLatex: tex`\langle u, v \rangle = -4, \quad \|u\| = 3, \quad \|v\| = 3, \quad \cos \varphi = -\frac{4}{9} \implies \varphi = \arccos\left(-\frac{4}{9}\right)`,
          steps: [
            {
              stepIndex: 1,
              title: 'Xác định các thành phần tọa độ tương ứng của u và v',
              actionTag: 'Ghi nhận tọa độ',
              latex: tex`u = (\hlA{1}, \hlA{-2}, \hlA{2}), \qquad v = (\hlA{2}, \hlA{1}, \hlA{-2})`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Đánh dấu đúng 3 cặp tọa độ cùng vị trí: $(u_1, v_1) = (1, 2)$, $(u_2, v_2) = (-2, 1)$ và $(u_3, v_3) = (2, -2)$.`,
              narrationText: 'Bước 1: Ghi nhận hai vector u và v, đối chiếu đúng ba cặp tọa độ đứng cùng vị trí thứ nhất, thứ hai và thứ ba.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch5-inner-product-norm-angle',
                  role: 'primary',
                  whyUsed: 'Chuẩn bị các thành phần tọa độ để thay vào công thức tích vô hướng và chuẩn chính tắc.',
                  mappings: [
                    { symbolLatex: tex`(u_1, u_2, u_3)`, expressionLatex: tex`(1, -2, 2)`, note: 'Tọa độ vector u' },
                    { symbolLatex: tex`(v_1, v_2, v_3)`, expressionLatex: tex`(2, 1, -2)`, note: 'Tọa độ vector v' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Đề bài nói "không gian Euclid R³ với tích vô hướng chính tắc".',
                whyThisStep: 'Tách rõ từng tọa độ kèm dấu âm đi trước giúp không bị nhân chéo nhầm vị trí.',
                pitfallToAvoid: 'Không được bỏ sót dấu trừ đứng trước tọa độ -2 của u và -2 của v.'
              }
            },
            {
              stepIndex: 2,
              title: 'Thay tọa độ vào công thức tích vô hướng chính tắc',
              actionTag: 'Lập biểu thức tích vô hướng',
              latex: tex`\langle u, v \rangle = \hlA{u_1 v_1 + u_2 v_2 + u_3 v_3} = \hlR{(1)(2) + (-2)(1) + (2)(-2)}`,
              transitionLabel: 'Áp dụng công thức tích vô hướng',
              explanation: tex`Trong $\mathbb{R}^3$ chính tắc, tích vô hướng bằng tổng các tích từng cặp tọa độ tương ứng: $u_1 v_1 + u_2 v_2 + u_3 v_3$.`,
              narrationText: 'Bước 2: Thay ba cặp tọa độ vào công thức tích vô hướng chính tắc: 1 nhân 2, cộng âm 2 nhân 1, cộng 2 nhân âm 2.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch5-inner-product-norm-angle',
                  role: 'primary',
                  whyUsed: 'Sử dụng định nghĩa tích vô hướng chính tắc trên không gian R³.',
                  mappings: [
                    { symbolLatex: tex`u_1 v_1`, expressionLatex: tex`(1)(2)` },
                    { symbolLatex: tex`u_2 v_2`, expressionLatex: tex`(-2)(1)` },
                    { symbolLatex: tex`u_3 v_3`, expressionLatex: tex`(2)(-2)` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Cần tìm con số <u, v> đầu tiên.',
                whyThisStep: 'Bọc các số âm trong ngoặc đơn trước khi nhân để kiểm soát dấu tuyệt đối.',
                pitfallToAvoid: 'Đừng viết thành vector (2, -2, -4); giữa các tích phải là dấu cộng!'
              }
            },
            {
              stepIndex: 3,
              title: 'Thực hiện phép nhân từng cặp và xử lý dấu',
              actionTag: 'Nhân & xét dấu',
              latex: tex`\langle u, v \rangle = \hlR{2} + (\hlR{-2}) + (\hlR{-4})`,
              transitionLabel: 'Nhân từng tích thành phần',
              explanation: tex`Ta tính từng tích: $(1)(2) = 2$; trái dấu $(-2)(1) = -2$; trái dấu $(2)(-2) = -4$.`,
              narrationText: 'Bước 3: Nhân từng cặp số hạng, nhớ quy tắc hai số trái dấu nhân nhau cho kết quả âm: được 2, cộng âm 2, cộng âm 4.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-mul',
                  role: 'prerequisite',
                  whyUsed: 'Nhân hai số trái dấu (+)(-) = (-) ở số hạng thứ hai và thứ ba.',
                  mappings: [
                    { symbolLatex: tex`(-a)\cdot b`, expressionLatex: tex`(-2)\cdot 1 = -2` },
                    { symbolLatex: tex`a \cdot (-b)`, expressionLatex: tex`2 \cdot (-2) = -4` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Có phép nhân giữa số dương và số âm.',
                whyThisStep: 'Tính gọn từng cụm nhân trước khi thực hiện phép cộng đại số.',
                pitfallToAvoid: 'Tránh nhầm 2 nhân (-2) thành 0 (nhầm phép nhân sang phép cộng).'
              }
            },
            {
              stepIndex: 4,
              title: 'Rút gọn tổng đại số để thu được tích vô hướng',
              actionTag: 'Triệt tiêu & cộng số âm',
              latex: tex`\langle u, v \rangle = \hlC{2 - 2} - 4 = \hlR{-4}`,
              transitionLabel: 'Thu gọn tổng đại số',
              explanation: tex`Hai số đối nhau $2$ và $-2$ triệt tiêu bằng $0$, còn lại $\langle u, v \rangle = -4$.`,
              narrationText: 'Bước 4: Hai trừ hai triệt tiêu bằng không, kết quả tích vô hướng của u và v bằng âm 4.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Phá ngoặc cộng số âm và rút gọn hai số đối nhau 2 + (-2) = 0.',
                  mappings: [
                    { symbolLatex: tex`a + (-a)`, expressionLatex: tex`2 + (-2) = 0` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Xuất hiện cặp số đối nhau +2 và -2.',
                whyThisStep: 'Tích vô hướng mang dấu âm báo hiệu góc giữa hai vector chắc chắn là góc tù.',
                pitfallToAvoid: 'Giữ nguyên dấu âm của -4 sau khi 2 - 2 biến mất.'
              }
            },
            {
              stepIndex: 5,
              title: 'Tính chuẩn (độ dài) của vector u',
              actionTag: 'Tính chuẩn ||u||',
              latex: tex`\|u\| = \sqrt{\langle u, u \rangle} = \sqrt{\hlT{1^2 + (-2)^2 + 2^2}} = \sqrt{\hlR{1 + 4 + 4}} = \sqrt{9} = \hlR{3}`,
              transitionLabel: 'Khai căn tổng bình phương tọa độ u',
              explanation: tex`Bình phương mọi tọa độ thực đều không âm: $1^2 = 1$, $(-2)^2 = 4$, $2^2 = 4$. Tổng bằng $9$, lấy căn bậc hai dương được $\|u\| = 3$.`,
              narrationText: 'Bước 5: Tính độ dài của u bằng căn bậc hai của 1 bình cộng âm 2 tất cả bình cộng 2 bình, bằng căn của 1 cộng 4 cộng 4, tức căn 9 bằng 3.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch5-inner-product-norm-angle',
                  role: 'primary',
                  whyUsed: 'Áp dụng công thức chuẩn ||u|| = căn bậc hai của <u, u>.',
                  mappings: [
                    { symbolLatex: tex`\langle u, u \rangle`, expressionLatex: tex`1^2 + (-2)^2 + 2^2 = 9` },
                    { symbolLatex: tex`\|u\|`, expressionLatex: tex`\sqrt{9} = 3` }
                  ]
                },
                {
                  formulaId: 'pre-rad-nth-rules',
                  role: 'prerequisite',
                  whyUsed: 'Khai căn bậc hai số chính phương dương 9 được 3.',
                  mappings: [
                    { symbolLatex: tex`\sqrt{A^2}`, expressionLatex: tex`\sqrt{3^2} = 3` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Cần tìm độ dài ||u||.',
                whyThisStep: 'Tự nhân vô hướng u với chính u sẽ biến mọi tọa độ âm thành bình phương dương.',
                pitfallToAvoid: 'Tuyệt đối không viết (-2)² = -4; bình phương của số âm luôn dương!'
              }
            },
            {
              stepIndex: 6,
              title: 'Tính chuẩn (độ dài) của vector v',
              actionTag: 'Tính chuẩn ||v||',
              latex: tex`\|v\| = \sqrt{\langle v, v \rangle} = \sqrt{\hlT{2^2 + 1^2 + (-2)^2}} = \sqrt{\hlR{4 + 1 + 4}} = \sqrt{9} = \hlR{3}`,
              transitionLabel: 'Khai căn tổng bình phương tọa độ v',
              explanation: tex`Từng bình phương tọa độ của $v$: $2^2 = 4$, $1^2 = 1$, $(-2)^2 = 4$. Tổng bằng $9$ nên $\|v\| = \sqrt{9} = 3$.`,
              narrationText: 'Bước 6: Tính độ dài của v bằng căn bậc hai của 2 bình cộng 1 bình cộng âm 2 tất cả bình, bằng căn 9 và cũng bằng 3.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch5-inner-product-norm-angle',
                  role: 'primary',
                  whyUsed: 'Áp dụng công thức chuẩn ||v|| = căn bậc hai của <v, v>.',
                  mappings: [
                    { symbolLatex: tex`\langle v, v \rangle`, expressionLatex: tex`2^2 + 1^2 + (-2)^2 = 9` },
                    { symbolLatex: tex`\|v\|`, expressionLatex: tex`\sqrt{9} = 3` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Đã có ||u||, tiếp tục tìm ||v|| ở mẫu số công thức góc.',
                whyThisStep: 'Các tọa độ của v cũng là bộ số (2, 1, -2) nên tổng bình phương bằng 9, khai căn chẵn bằng 3.',
                pitfallToAvoid: 'Đừng quên bước khai căn cuối cùng: độ dài là 3 chứ không phải 9.'
              }
            },
            {
              stepIndex: 7,
              title: 'Thay vào công thức tính cosin góc giữa hai vector',
              actionTag: 'Lập tỉ số cos φ',
              latex: tex`\cos \varphi = \frac{\hlA{\langle u, v \rangle}}{\hlA{\|u\| \cdot \|v\|}} = \frac{\hlT{-4}}{\hlT{3 \cdot 3}} = \hlR{-\frac{4}{9}}`,
              transitionLabel: 'Thay <u,v>, ||u||, ||v|| vào cos φ',
              explanation: tex`Thay tử số $\langle u, v \rangle = -4$ và mẫu số $\|u\| \cdot \|v\| = 3 \cdot 3 = 9$. Kiểm tra nhanh: $\left|-\frac{4}{9}\right| = \frac{4}{9} \le 1$ (thỏa mãn bất đẳng thức Cauchy-Schwarz).`,
              narrationText: 'Bước 7: Thay tích vô hướng âm 4 lên tử số và tích hai độ dài 3 nhân 3 xuống mẫu số, ta được cos phi bằng âm 4 phần 9.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch5-inner-product-norm-angle',
                  role: 'primary',
                  whyUsed: 'Áp dụng công thức cosin góc kẹp giữa hai vector khác không.',
                  mappings: [
                    { symbolLatex: tex`\langle u, v \rangle`, expressionLatex: tex`-4` },
                    { symbolLatex: tex`\|u\| \cdot \|v\|`, expressionLatex: tex`3 \cdot 3 = 9` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Đã đủ cả 3 đại lượng <u, v>, ||u|| và ||v||.',
                whyThisStep: 'Kiểm tra |-4/9| < 1 xác nhận kết quả hoàn toàn hợp lệ theo Cauchy-Schwarz.',
                pitfallToAvoid: 'Không lấy trị tuyệt đối trên tử số khi tính góc giữa hai vector (chỉ góc giữa hai đường thẳng mới có trị tuyệt đối)!'
              }
            },
            {
              stepIndex: 8,
              title: 'Kết luận góc φ bằng hàm lượng giác ngược arccos',
              actionTag: 'Suy ra góc φ',
              latex: tex`\cos \varphi = -\frac{4}{9} \quad (\varphi \in [0, \pi]) \implies \varphi = \hlR{\arccos\left(-\frac{4}{9}\right)}`,
              transitionLabel: 'Lấy arccos trên đoạn [0, π]',
              explanation: tex`Vì góc giữa hai vector luôn thuộc $[0, \pi]$ nơi hàm $\cos$ đơn ánh, từ $\cos \varphi = -\frac{4}{9}$ ta suy ra duy nhất $\varphi = \arccos\left(-\frac{4}{9}\right)$ (một góc tù khoảng $116{,}39^\circ$).`,
              narrationText: 'Bước 8: Vì góc giữa hai vector nằm trong đoạn từ 0 đến pi nên từ cos phi bằng âm 4 phần 9, ta kết luận góc phi bằng arccos của âm 4 phần 9.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-trig-inverse',
                  role: 'prerequisite',
                  whyUsed: 'Giải cos φ = a với a thuộc [-1, 1] và φ thuộc [0, π] bằng hàm arccos.',
                  mappings: [
                    { symbolLatex: tex`\cos \varphi = a`, expressionLatex: tex`\cos \varphi = -\frac{4}{9}` },
                    { symbolLatex: tex`\varphi = \arccos a`, expressionLatex: tex`\varphi = \arccos\left(-\frac{4}{9}\right)` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: '-4/9 không phải giá trị cos của góc đặc biệt như 1/2 hay căn 3 trên 2.',
                whyThisStep: 'Giữ nguyên ký hiệu chính xác arccos(-4/9) là chuẩn mực tuyệt đối trong bài thi đại học.',
                pitfallToAvoid: 'Không dùng arcsin hay arctan, và không viết thêm ± hoặc + k2π vì góc giữa hai vector bị khóa trong [0, π].'
              }
            }
          ]
        },
        {
          id: 'tcc1-ch5-ex-inner-weighted-2',
          difficulty: 'trung-binh',
          title: 'Tích vô hướng có trọng số, kiểm tra trực giao và tính khoảng cách',
          problemStatement: tex`Trên không gian $\mathbb{R}^2$ trang bị tích vô hướng có trọng số $\langle u, v \rangle = 2u_1 v_1 + 3u_2 v_2$, cho hai vector $u = (3, -2)$ và $v = (1, 1)$. Hãy tính $\langle u, v \rangle$, chuẩn $\|u\|$, $\|v\|$ và khoảng cách $d(u, v) = \|u - v\|$.`,
          problemLatex: tex`\langle u, v \rangle = 2u_1 v_1 + 3u_2 v_2; \quad u = (3, -2), \; v = (1, 1) \implies \langle u, v \rangle, \; \|u\|, \; \|v\|, \; d(u, v) = ?`,
          goalSummary: 'Luôn bám sát quy tắc nhân trọng số 2 ở tọa độ thứ nhất và trọng số 3 ở tọa độ thứ hai cho cả tích vô hướng, chuẩn và khoảng cách.',
          finalAnswerLatex: tex`\langle u, v \rangle = 0 \; (u \perp v), \quad \|u\| = \sqrt{30}, \quad \|v\| = \sqrt{5}, \quad d(u, v) = \sqrt{35}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Thay tọa độ u, v vào công thức tích vô hướng có trọng số',
              actionTag: 'Thay vào tích vô hướng mới',
              latex: tex`\langle u, v \rangle = \hlA{2} u_1 v_1 + \hlA{3} u_2 v_2 = \hlA{2}\cdot \hlT{(3)(1)} + \hlA{3}\cdot \hlT{(-2)(1)}`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Khác với tích vô hướng chính tắc, ở đây tích tọa độ thứ nhất phải nhân hệ số trọng số $2$, còn tích tọa độ thứ hai phải nhân hệ số trọng số $3$.`,
              narrationText: 'Bước 1: Thay tọa độ của u và v vào công thức tích vô hướng có trọng số của đề bài: 2 nhân 3 nhân 1, cộng 3 nhân âm 2 nhân 1.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch5-inner-product-norm-angle',
                  role: 'primary',
                  whyUsed: 'Áp dụng biến thể tích vô hướng có trọng số dương k₁ = 2, k₂ = 3 trên R².',
                  mappings: [
                    { symbolLatex: tex`(u_1, u_2)`, expressionLatex: tex`(3, -2)` },
                    { symbolLatex: tex`(v_1, v_2)`, expressionLatex: tex`(1, 1)` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Đề bài cho công thức riêng <u, v> = 2u₁v₁ + 3u₂v₂.',
                whyThisStep: 'Phải quên công thức u₁v₁ + u₂v₂ thông thường đi và tuân thủ tuyệt đối luật đo mới của đề.',
                pitfallToAvoid: 'Quên nhân các trọng số 2 và 3 là sai toàn bộ bài toán ngay từ dòng đầu tiên!'
              }
            },
            {
              stepIndex: 2,
              title: 'Tính gọn để phát hiện quan hệ trực giao u ⊥ v',
              actionTag: 'Thu gọn tích vô hướng',
              latex: tex`\langle u, v \rangle = \hlC{6 - 6} = \hlR{0} \implies \hlR{u \perp v}`,
              transitionLabel: 'Nhân và cộng đại số',
              explanation: tex`Ta có $2 \cdot 3 \cdot 1 = 6$ và $3 \cdot (-2) \cdot 1 = -6$, cộng lại bằng $0$. Điều thú vị là $u, v$ không vuông góc theo nghĩa thông thường ($3 \cdot 1 - 2 \cdot 1 = 1 \neq 0$), nhưng lại **trực giao** trong không gian Euclid có trọng số này!`,
              narrationText: 'Bước 2: 6 trừ 6 triệt tiêu bằng 0. Tích vô hướng bằng 0 chứng tỏ hai vector u và v trực giao với nhau theo tích vô hướng mới này.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch5-inner-product-norm-angle',
                  role: 'primary',
                  whyUsed: 'Hai vector trực giao khi và chỉ khi tích vô hướng của chúng bằng 0.',
                  mappings: [
                    { symbolLatex: tex`\langle u, v \rangle = 0`, expressionLatex: tex`6 - 6 = 0 \iff u \perp v` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Kết quả <u, v> ra đúng số 0.',
                whyThisStep: 'Nhận ra u vuông góc v sẽ giúp ta kiểm tra chéo khoảng cách ở cuối bài bằng định lý Pytago!',
                pitfallToAvoid: 'Đừng thấy hình vẽ thông thường không vuông góc mà nghi ngờ kết quả.'
              }
            },
            {
              stepIndex: 3,
              title: 'Tính bình phương chuẩn <u, u> và khai căn tìm ||u||',
              actionTag: 'Tính chuẩn ||u|| theo trọng số',
              latex: tex`\|u\|^2 = \langle u, u \rangle = \hlA{2}\cdot 3^2 + \hlA{3}\cdot (-2)^2 = 2 \cdot 9 + 3 \cdot 4 = 18 + 12 = \hlR{30} \implies \|u\| = \hlR{\sqrt{30}}`,
              transitionLabel: 'Thay v = u vào công thức tích vô hướng',
              explanation: tex`Muốn tìm $\|u\|^2 = \langle u, u \rangle$, ta thay cả $u$ lẫn $v$ bằng $(3, -2)$ vào công thức $2u_1^2 + 3u_2^2 = 2(9) + 3(4) = 30$, suy ra $\|u\| = \sqrt{30}$.`,
              narrationText: 'Bước 3: Tính bình phương chuẩn của u bằng 2 nhân 3 bình cộng 3 nhân âm 2 tất cả bình, bằng 18 cộng 12 bằng 30, suy ra chuẩn của u bằng căn 30.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch5-inner-product-norm-angle',
                  role: 'primary',
                  whyUsed: 'Chuẩn cảm sinh từ tích vô hướng luôn được định nghĩa bởi ||u|| = căn(<u, u>).',
                  mappings: [
                    { symbolLatex: tex`\langle u, u \rangle`, expressionLatex: tex`2(3)^2 + 3(-2)^2 = 30` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Cần tính ||u|| trong không gian tích vô hướng phi chính tắc.',
                whyThisStep: 'Viết công thức <u, u> = 2u₁² + 3u₂² ra trước để không theo quán tính viết căn(3² + (-2)²).',
                pitfallToAvoid: 'Lỗi kinh điển nhất phòng thi là tính <u, v> đúng trọng số nhưng đến ||u|| lại quay về Pytago thường căn(9 + 4) = căn 13!'
              }
            },
            {
              stepIndex: 4,
              title: 'Tính bình phương chuẩn <v, v> và khai căn tìm ||v||',
              actionTag: 'Tính chuẩn ||v|| theo trọng số',
              latex: tex`\|v\|^2 = \langle v, v \rangle = \hlA{2}\cdot 1^2 + \hlA{3}\cdot 1^2 = 2 + 3 = \hlR{5} \implies \|v\| = \hlR{\sqrt{5}}`,
              transitionLabel: 'Thay tọa độ v = (1, 1)',
              explanation: tex`Thay $v = (1, 1)$ vào $2v_1^2 + 3v_2^2$ được $2(1) + 3(1) = 5$, do đó $\|v\| = \sqrt{5}$.`,
              narrationText: 'Bước 4: Tính bình phương chuẩn của v bằng 2 nhân 1 bình cộng 3 nhân 1 bình bằng 5, suy ra chuẩn của v bằng căn 5.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch5-inner-product-norm-angle',
                  role: 'primary',
                  whyUsed: 'Tính chuẩn ||v|| = căn(<v, v>) theo đúng trọng số (2, 3).',
                  mappings: [
                    { symbolLatex: tex`\langle v, v \rangle`, expressionLatex: tex`2(1)^2 + 3(1)^2 = 5` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Vector v = (1, 1) có tọa độ rất gọn.',
                whyThisStep: 'Tính ||v||² = 5 vừa cho ra ||v|| = căn 5, vừa dùng để kiểm tra Pytago ở bước cuối.',
                pitfallToAvoid: 'Đừng nhầm ||v|| trong R² thường là căn 2 với chuẩn có trọng số ở đây là căn 5.'
              }
            },
            {
              stepIndex: 5,
              title: 'Tìm tọa độ vector hiệu w = u − v',
              actionTag: 'Trừ hai vector',
              latex: tex`u - v = (3, -2) - (1, 1) = (\hlT{3 - 1}, \hlT{-2 - 1}) = \hlR{(2, -3)}`,
              transitionLabel: 'Tính hiệu tọa độ u − v',
              explanation: tex`Để tính khoảng cách $d(u, v) = \|u - v\|$, trước hết ta tìm tọa độ của hiệu $u - v$ bằng cách trừ từng thành phần tương ứng: $3 - 1 = 2$ và $-2 - 1 = -3$.`,
              narrationText: 'Bước 5: Tính vector hiệu u trừ v bằng cách lấy từng tọa độ của u trừ tọa độ tương ứng của v: 3 trừ 1 được 2, âm 2 trừ 1 được âm 3.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Trừ hai số âm -2 - 1 = -(2 + 1) = -3 ở tọa độ thứ hai.',
                  mappings: [
                    { symbolLatex: tex`-a - b`, expressionLatex: tex`-2 - 1 = -3` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Công thức khoảng cách d(u, v) = ||u - v||.',
                whyThisStep: 'Phép trừ vector là phép toán của bản thân không gian vector nên vẫn trừ từng tọa độ như bình thường.',
                pitfallToAvoid: 'Đừng nhân trọng số 2 và 3 vào lúc trừ hai vector; trọng số chỉ xuất hiện khi lấy tích vô hướng/chuẩn!'
              }
            },
            {
              stepIndex: 6,
              title: 'Tính chuẩn có trọng số của (u − v) để suy ra khoảng cách d(u, v)',
              actionTag: 'Tính khoảng cách d(u, v)',
              latex: tex`d(u, v) = \|u - v\| = \sqrt{\hlA{2}\cdot 2^2 + \hlA{3}\cdot (-3)^2} = \sqrt{\hlT{2 \cdot 4 + 3 \cdot 9}} = \sqrt{8 + 27} = \hlR{\sqrt{35}}`,
              transitionLabel: 'Áp dụng chuẩn trọng số cho (2, −3)',
              explanation: tex`Áp dụng chuẩn trọng số cho vector hiệu $(2, -3)$: $\sqrt{2(2)^2 + 3(-3)^2} = \sqrt{8 + 27} = \sqrt{35}$. Kiểm chứng bằng Pytago (do $u \perp v$ ở Bước 2): $\|u\|^2 + \|v\|^2 = 30 + 5 = 35 = \|u - v\|^2$, khớp tuyệt đối!`,
              narrationText: 'Bước 6: Áp dụng công thức chuẩn có trọng số cho vector hiệu 2, âm 3: căn bậc hai của 2 nhân 4 cộng 3 nhân 9, bằng căn của 8 cộng 27, kết quả khoảng cách bằng căn 35.',
              durationMs: 5000,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch5-inner-product-norm-angle',
                  role: 'primary',
                  whyUsed: 'Khoảng cách Euclid d(u, v) = ||u - v|| = căn(<u - v, u - v>).',
                  mappings: [
                    { symbolLatex: tex`u - v`, expressionLatex: tex`(2, -3)` },
                    { symbolLatex: tex`d(u, v)`, expressionLatex: tex`\sqrt{2(4) + 3(9)} = \sqrt{35}` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Đã có tọa độ hiệu u - v = (2, -3).',
                whyThisStep: 'Dùng thêm định lý Pytago 30 + 5 = 35 giúp bạn tự tin 100% không sai một con số nào trước khi nộp bài.',
                pitfallToAvoid: 'Nhớ (-3)² = +9 rồi nhân với trọng số 3 được 27.'
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc1-ch5-q-inner-1',
          question: tex`Trong $\mathbb{R}^2$ với tích vô hướng có trọng số $\langle u, v \rangle = 4u_1 v_1 + u_2 v_2$, chuẩn $\|u\|$ của vector $u = (1, \sqrt{5})$ bằng bao nhiêu?`,
          options: [
            tex`\sqrt{6}`,
            tex`3`,
            tex`9`,
            tex`\sqrt{21}`
          ],
          correctIndex: 1,
          explanation: tex`Ta có $\|u\|^2 = \langle u, u \rangle = 4 \cdot 1^2 + 1 \cdot (\sqrt{5})^2 = 4 + 5 = 9$, suy ra $\|u\| = \sqrt{9} = 3$. Chọn $\sqrt{6}$ là lỗi quên nhân trọng số $4$, còn chọn $9$ là lỗi quên lấy căn bậc hai.`
        },
        {
          id: 'tcc1-ch5-q-inner-2',
          question: tex`Cho hai vector $u, v$ trong không gian Euclid thỏa mãn $\|u\| = 2$, $\|v\| = 5$. Theo bất đẳng thức Cauchy-Schwarz, giá trị nào dưới đây KHÔNG THỂ là giá trị của tích vô hướng $\langle u, v \rangle$?`,
          options: [
            tex`-10`,
            tex`0`,
            tex`8`,
            tex`-12`
          ],
          correctIndex: 3,
          explanation: tex`Theo bất đẳng thức Cauchy-Schwarz: $|\langle u, v \rangle| \le \|u\| \cdot \|v\| = 2 \cdot 5 = 10 \iff -10 \le \langle u, v \rangle \le 10$. Vì $|-12| = 12 > 10$ nên $\langle u, v \rangle$ không bao giờ nhận giá trị $-12$.`
        }
      ]
    },

    // =========================================================================
    // 2. HỆ TRỰC GIAO, HỆ TRỰC CHUẨN & QUÁ TRÌNH GRAM-SCHMIDT
    // =========================================================================
    {
      id: 'tcc1-ch5-orthogonal-gram-schmidt',
      kind: 'main',
      courseId: 'tcc1',
      chapterId: 'tcc1-ch5-euclidean-spaces',
      order: 2,
      title: 'Hệ trực giao, Hệ trực chuẩn & Quá trình trực giao hóa Gram-Schmidt',
      shortTitle: 'Trực giao hóa Gram-Schmidt',
      level: 'trung-binh',
      universityTopic: 'Đại số tuyến tính — Cơ sở trực chuẩn & Thuật toán Gram-Schmidt',
      formulaLatex: tex`v_1 = u_1, \quad v_k = u_k - \sum_{i=1}^{k-1} \frac{\langle u_k, v_i \rangle}{\langle v_i, v_i \rangle} v_i \;\; (k = 2, \dots, m); \qquad e_k = \frac{v_k}{\|v_k\|}`,
      conditionsLatex: tex`\{u_1, u_2, \dots, u_m\} \text{ là hệ vector độc lập tuyến tính trong không gian Euclid } V`,
      plainLanguage: tex`Giống như việc dựng lại các bức tường đang bị xiên vẹo thành các trục tọa độ vuông góc chữ thập chuẩn chỉnh: giữ nguyên vector đầu tiên $v_1 = u_1$ làm trục chuẩn thứ nhất; với mỗi vector tiếp theo $u_k$, ta "gọt bỏ" toàn bộ phần bóng chiếu của nó trên các trục vuông góc đã dựng trước đó để chỉ giữ lại phần thẳng đứng vuông góc mới $v_k$; cuối cùng chia mỗi vector $v_k$ cho độ dài của chính nó để co giãn tất cả về độ dài đơn vị $1$.`,
      miniExampleLatex: tex`u_1 = (2, 0), \; u_2 = (3, 4) \implies v_1 = (2, 0), \quad v_2 = (3, 4) - \frac{6}{4}(2, 0) = (0, 4) \implies e_1 = (1, 0), \; e_2 = (0, 1)`,
      miniExampleNote: tex`Gọt bỏ thành phần ngang $(3, 0)$ khỏi $u_2 = (3, 4)$ ta thu được ngay thành phần đứng $v_2 = (0, 4)$ vuông góc với $v_1$.`,
      variants: [
        {
          title: 'Công thức tường minh cho 3 vector (dạng thi phổ biến nhất)',
          latex: tex`v_1 = u_1; \quad v_2 = u_2 - \frac{\langle u_2, v_1 \rangle}{\|v_1\|^2} v_1; \quad v_3 = u_3 - \frac{\langle u_3, v_1 \rangle}{\|v_1\|^2} v_1 - \frac{\langle u_3, v_2 \rangle}{\|v_2\|^2} v_2`,
          note: tex`Ở công thức $v_3$, bắt buộc phải chiếu $u_3$ lên các vector ĐÃ trực giao $\{v_1, v_2\}$, tuyệt đối không chiếu lên $u_2$!`
        },
        {
          title: 'Tọa độ siêu nhanh của vector trong cơ sở trực chuẩn {e₁, ..., eₙ}',
          latex: tex`x = \langle x, e_1 \rangle e_1 + \langle x, e_2 \rangle e_2 + \dots + \langle x, e_n \rangle e_n`,
          note: tex`Khi đã có cơ sở trực chuẩn, ta tìm tọa độ của $x$ chỉ bằng phép nhân vô hướng mà không cần giải hệ phương trình tuyến tính!`
        },
        {
          title: 'Mẹo nhân hệ số khử phân số giữa chừng',
          latex: tex`\tilde{v}_k \mapsto v_k = c \cdot \tilde{v}_k \quad (c > 0)`,
          note: tex`Nếu $\tilde{v}_2$ ra tọa độ phân số kiểu $(\frac{1}{2}, -\frac{1}{2}, 1)$, ta được phép nhân $c = 2$ để dùng $v_2 = (1, -1, 2)$ tính $v_3$ siêu gọn vì hướng vuông góc không đổi và bước chuẩn hóa cuối cùng sẽ tự chia lại!`
        }
      ],
      patternRecognition: [
        tex`Đề bài yêu cầu "trực giao hóa" hoặc "trực chuẩn hóa Gram-Schmidt" một hệ vector hoặc cơ sở cho trước.`,
        tex`Đề bài yêu cầu xây dựng một cơ sở trực chuẩn của không gian con $W = \operatorname{span}\{u_1, u_2, \dots\}$.`,
        tex`Bước trung gian bắt buộc khi chéo hóa trực giao ma trận đối xứng thực có trị riêng bội $k \ge 2$ (Chương 7).`
      ],
      patternKeywords: [
        'Gram-Schmidt',
        'truc giao hoa',
        'truc chuan hoa',
        'he truc giao',
        'co so truc chuan',
        'vector don vi'
      ],
      examTips: [
        tex`Ngay sau khi tính xong mỗi $v_k$, hãy dành 5 giây tính nhẩm $\langle v_k, v_1 \rangle, \dots, \langle v_k, v_{k-1} \rangle$. Tất cả phải bằng $0$! Nếu khác $0$, sửa ngay tại chỗ trước khi tính tiếp $v_{k+1}$.`,
        tex`Đừng bao giờ chuẩn hóa (chia căn) ngay sau mỗi bước $v_1, v_2$! Hãy giữ nguyên hệ trực giao không chứa căn để tính hết $v_1, v_2, v_3$, rồi đến bước CUỐI CÙNG mới chia độ dài để ra $e_1, e_2, e_3$. Làm vậy bạn tránh được toàn bộ phép nhân căn thức rắc rối!`
      ],
      classicMistakes: [
        tex`Ở bước tìm $v_3$, viết nhầm mẫu số thành $\|v_1\|$ thay vì bình phương chuẩn $\|v_1\|^2 = \langle v_1, v_1 \rangle$.`,
        tex`Ở bước tìm $v_3$, lấy $\langle u_3, u_2 \rangle u_2$ thay vì phải chiếu lên vector trực giao mới $\langle u_3, v_2 \rangle v_2$.`,
        tex`Đề bài yêu cầu tìm "cơ sở trực chuẩn" nhưng làm xong $v_1, v_2, v_3$ đã dừng lại, quên bước cuối chia cho độ dài $\|v_i\|$ (mất 25% số điểm!).`
      ],
      prerequisiteIds: [
        'pre-arith-sign-add',
        'pre-arith-frac-common',
        'pre-arith-frac-muldiv',
        'pre-rad-nth-rules',
        'tcc1-ch5-inner-product-norm-angle'
      ],
      relatedFormulaIds: [
        'tcc1-ch5-orthogonal-complement-projection',
        'tcc1-ch7-orthogonal-diagonalization'
      ],
      workedExamples: [
        {
          id: 'tcc1-ch5-ex-gs-2d-1',
          difficulty: 'de',
          title: 'Trực chuẩn hóa Gram-Schmidt hệ 2 vector trong R²',
          problemStatement: tex`Trong không gian Euclid $\mathbb{R}^2$ với tích vô hướng chính tắc, hãy áp dụng thuật toán Gram-Schmidt để trực chuẩn hóa cơ sở $u_1 = (3, 4)$, $u_2 = (2, 11)$.`,
          problemLatex: tex`u_1 = (3, 4), \quad u_2 = (2, 11) \xrightarrow{\text{Gram-Schmidt}} \{e_1, e_2\} = ?`,
          goalSummary: 'Dựng hệ trực giao {v₁, v₂} trước bằng cách trừ hình chiếu của u₂ lên v₁, kiểm tra tích vô hướng bằng 0, sau đó chia mỗi vector cho độ dài của nó để được {e₁, e₂}.',
          finalAnswerLatex: tex`e_1 = \left(\frac{3}{5}, \frac{4}{5}\right), \qquad e_2 = \left(-\frac{4}{5}, \frac{3}{5}\right)`,
          steps: [
            {
              stepIndex: 1,
              title: 'Chọn vector trực giao đầu tiên v₁ = u₁',
              actionTag: 'Khởi tạo v₁',
              latex: tex`v_1 = u_1 = \hlR{(3, 4)}`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Bước đầu tiên của quá trình Gram-Schmidt luôn giữ nguyên vector xuất phát $u_1$ làm trục chuẩn đầu tiên $v_1 = (3, 4)$.`,
              narrationText: 'Bước 1: Chọn vector trực giao đầu tiên v1 bằng chính vector u1 là 3, 4.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch5-orthogonal-gram-schmidt',
                  role: 'primary',
                  whyUsed: 'Khởi tạo trục trực giao đầu tiên của thuật toán Gram-Schmidt.',
                  mappings: [
                    { symbolLatex: tex`u_1`, expressionLatex: tex`(3, 4)` },
                    { symbolLatex: tex`v_1`, expressionLatex: tex`(3, 4)` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Bắt đầu trực giao hóa từ cơ sở {u₁, u₂}.',
                whyThisStep: 'Chưa chia căn vội! Cứ giữ nguyên số nguyên (3, 4) để tính v₂ cho thật đẹp.',
                pitfallToAvoid: 'Nếu chuẩn hóa e₁ = (3/5, 4/5) ngay lúc này, các bước sau sẽ phải nhân nhiều phân số mẫu 25.'
              }
            },
            {
              stepIndex: 2,
              title: 'Tính tử số <u₂, v₁> của hệ số chiếu',
              actionTag: 'Tính <u₂, v₁>',
              latex: tex`\langle u_2, v_1 \rangle = \hlT{2 \cdot 3 + 11 \cdot 4} = 6 + 44 = \hlR{50}`,
              transitionLabel: 'Nhân vô hướng u₂ với v₁',
              explanation: tex`Lấy vector thứ hai $u_2 = (2, 11)$ nhân vô hướng với $v_1 = (3, 4)$: $2 \cdot 3 + 11 \cdot 4 = 6 + 44 = 50$.`,
              narrationText: 'Bước 2: Tính tử số của hệ số chiếu là tích vô hướng của u2 và v1: 2 nhân 3 cộng 11 nhân 4, bằng 6 cộng 44 bằng 50.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch5-inner-product-norm-angle',
                  role: 'prerequisite',
                  whyUsed: 'Tính tích vô hướng chính tắc <u₂, v₁> trong R².',
                  mappings: [
                    { symbolLatex: tex`u_2`, expressionLatex: tex`(2, 11)` },
                    { symbolLatex: tex`v_1`, expressionLatex: tex`(3, 4)` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Cần tìm hệ số <u₂, v₁> / <v₁, v₁>.',
                whyThisStep: 'Tách riêng bước tính tử số giúp kiểm soát số học chắc chắn.',
                pitfallToAvoid: 'Cẩn thận nhân đúng cặp hoành độ với hoành độ, tung độ với tung độ.'
              }
            },
            {
              stepIndex: 3,
              title: 'Tính mẫu số <v₁, v₁> = ||v₁||² và rút gọn hệ số chiếu',
              actionTag: 'Tính <v₁, v₁> & lập tỉ số',
              latex: tex`\langle v_1, v_1 \rangle = 3^2 + 4^2 = 9 + 16 = \hlR{25} \implies \frac{\langle u_2, v_1 \rangle}{\langle v_1, v_1 \rangle} = \frac{\hlT{50}}{\hlT{25}} = \hlR{2}`,
              transitionLabel: 'Chia tử số cho bình phương chuẩn v₁',
              explanation: tex`Mẫu số là bình phương độ dài của $v_1$ (không lấy căn!): $3^2 + 4^2 = 25$. Suy ra hệ số chiếu bằng $\frac{50}{25} = 2$.`,
              narrationText: 'Bước 3: Tính mẫu số là tích vô hướng của v1 với chính nó bằng 3 bình cộng 4 bình bằng 25. Chia 50 cho 25 ta được hệ số chiếu gọn đẹp bằng 2.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch5-orthogonal-gram-schmidt',
                  role: 'primary',
                  whyUsed: 'Xác định hệ số vô hướng đi kèm v₁ trong công thức v₂ = u₂ - k·v₁.',
                  mappings: [
                    { symbolLatex: tex`\langle u_2, v_1 \rangle`, expressionLatex: tex`50` },
                    { symbolLatex: tex`\langle v_1, v_1 \rangle`, expressionLatex: tex`25` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Mẫu số của công thức chiếu Gram-Schmidt.',
                whyThisStep: 'Mẫu số là <v₁, v₁> = ||v₁||² = 25 chứ KHÔNG phải ||v₁|| = 5!',
                pitfallToAvoid: 'Nếu lỡ lấy căn ở mẫu thành 50/5 = 10, vector v₂ thu được sẽ không vuông góc với v₁!'
              }
            },
            {
              stepIndex: 4,
              title: 'Nhân hệ số chiếu với v₁ để tìm hình chiếu của u₂ lên v₁',
              actionTag: 'Nhân vô hướng k·v₁',
              latex: tex`\frac{\langle u_2, v_1 \rangle}{\langle v_1, v_1 \rangle} v_1 = \hlA{2} \cdot (3, 4) = (\hlT{2 \cdot 3}, \hlT{2 \cdot 4}) = \hlR{(6, 8)}`,
              transitionLabel: 'Nhân số 2 vào từng tọa độ của v₁',
              explanation: tex`Nhân hệ số $2$ vào cả hai tọa độ của $v_1 = (3, 4)$ ta được thành phần song song (bóng chiếu) của $u_2$ trên phương $v_1$ là $(6, 8)$.`,
              narrationText: 'Bước 4: Nhân hệ số chiếu 2 vào từng tọa độ của vector v1 là 3, 4, ta được vector hình chiếu là 6, 8.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Nhân hằng số vào từng thành phần tọa độ của vector.',
                  mappings: [
                    { symbolLatex: tex`c(x, y)`, expressionLatex: tex`2(3, 4) = (6, 8)` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Biểu thức 2 · v₁ cần trừ khỏi u₂.',
                whyThisStep: 'Tính riêng (6, 8) trước khi đặt phép trừ với u₂ = (2, 11) giúp tránh nhầm dấu.',
                pitfallToAvoid: 'Nhớ nhân 2 cho cả tung độ 4 chứ không chỉ nhân cho hoành độ 3.'
              }
            },
            {
              stepIndex: 5,
              title: 'Trừ bỏ phần hình chiếu khỏi u₂ để thu được vector trực giao v₂',
              actionTag: 'Tính v₂ = u₂ − 2v₁',
              latex: tex`v_2 = u_2 - \frac{\langle u_2, v_1 \rangle}{\langle v_1, v_1 \rangle} v_1 = (2, 11) - (6, 8) = (\hlT{2 - 6}, \hlT{11 - 8}) = \hlR{(-4, 3)}`,
              transitionLabel: 'Trừ từng tọa độ tương ứng',
              explanation: tex`Lấy $u_2 = (2, 11)$ trừ đi $(6, 8)$ theo từng tọa độ: $2 - 6 = -4$ và $11 - 8 = 3$. Vậy $v_2 = (-4, 3)$.`,
              narrationText: 'Bước 5: Lấy u2 trừ đi phần hình chiếu: 2 trừ 6 bằng âm 4, 11 trừ 8 bằng 3. Ta thu được vector trực giao thứ hai v2 là âm 4, 3.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch5-orthogonal-gram-schmidt',
                  role: 'primary',
                  whyUsed: 'Công thức trực giao hóa bước k = 2: v₂ = u₂ - (<u₂, v₁>/<v₁, v₁>)v₁.',
                  mappings: [
                    { symbolLatex: tex`u_2`, expressionLatex: tex`(2, 11)` },
                    { symbolLatex: tex`v_2`, expressionLatex: tex`(-4, 3)` }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Trừ hai số nguyên 2 - 6 = -4.',
                  mappings: [
                    { symbolLatex: tex`a - b`, expressionLatex: tex`2 - 6 = -4` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Đã có u₂ và phần chiếu (6, 8).',
                whyThisStep: 'Gọt bỏ phần bóng song song với v₁ thì phần còn lại chắc chắn vuông góc với v₁.',
                pitfallToAvoid: 'Chú ý thứ tự là u₂ trừ phần chiếu (2 - 6 = -4), không lấy ngược 6 - 2.'
              }
            },
            {
              stepIndex: 6,
              title: 'Kiểm tra chốt chặn trực giao <v₁, v₂> = 0',
              actionTag: 'Thử lại tính vuông góc',
              latex: tex`\langle v_1, v_2 \rangle = 3 \cdot (-4) + 4 \cdot 3 = \hlC{-12 + 12} = \hlR{0} \implies \{v_1, v_2\} \text{ là hệ trực giao}`,
              transitionLabel: 'Kiểm chứng <v₁, v₂> = 0',
              explanation: tex`Kiểm tra nhanh: $\langle v_1, v_2 \rangle = -12 + 12 = 0$, xác nhận $100\%$ hệ $\{v_1 = (3, 4), v_2 = (-4, 3)\}$ đã trực giao chính xác.`,
              narrationText: 'Bước 6: Kiểm tra lại bằng cách nhân vô hướng v1 và v2: âm 12 cộng 12 bằng 0, khẳng định hệ v1, v2 đã hoàn toàn trực giao.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch5-inner-product-norm-angle',
                  role: 'related',
                  whyUsed: 'Kiểm tra điều kiện vuông góc <v₁, v₂> = 0.',
                  mappings: [
                    { symbolLatex: tex`v_1`, expressionLatex: tex`(3, 4)` },
                    { symbolLatex: tex`v_2`, expressionLatex: tex`(-4, 3)` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Vừa tìm xong vector trực giao mới v₂.',
                whyThisStep: 'Bước kiểm tra 5 giây này là chiếc phao cứu sinh trong phòng thi để phát hiện mọi sai sót cộng trừ trước đó.',
                pitfallToAvoid: 'Nếu đề chỉ hỏi "trực giao hóa" thì dừng ở đây; nhưng đề hỏi "trực chuẩn hóa" nên phải đi tiếp bước chia độ dài!'
              }
            },
            {
              stepIndex: 7,
              title: 'Tính độ dài chuẩn ||v₁|| và ||v₂||',
              actionTag: 'Tính chuẩn ||v₁||, ||v₂||',
              latex: tex`\|v_1\| = \sqrt{25} = \hlR{5}, \qquad \|v_2\| = \sqrt{(-4)^2 + 3^2} = \sqrt{16 + 9} = \sqrt{25} = \hlR{5}`,
              transitionLabel: 'Khai căn bậc hai từng bình phương chuẩn',
              explanation: tex`Ta đã có $\|v_1\|^2 = 25 \Rightarrow \|v_1\| = 5$; với $v_2 = (-4, 3)$ ta có $\|v_2\| = \sqrt{16 + 9} = 5$.`,
              narrationText: 'Bước 7: Tính độ dài của hai vector trực giao: chuẩn của v1 bằng căn 25 bằng 5, chuẩn của v2 cũng bằng căn của 16 cộng 9 bằng 5.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch5-inner-product-norm-angle',
                  role: 'prerequisite',
                  whyUsed: 'Tính độ dài từng vector trước khi chuẩn hóa.',
                  mappings: [
                    { symbolLatex: tex`\|v_1\|`, expressionLatex: tex`5` },
                    { symbolLatex: tex`\|v_2\|`, expressionLatex: tex`5` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Chuẩn bị chuyển từ hệ trực giao sang hệ trực chuẩn.',
                whyThisStep: 'Cần độ dài ||v₁|| và ||v₂|| để chia từng vector về chuẩn đơn vị bằng 1.',
                pitfallToAvoid: 'Nhớ lấy căn bậc hai: chia cho 5 chứ không phải chia cho 25!'
              }
            },
            {
              stepIndex: 8,
              title: 'Chia từng vector cho độ dài của nó để kết luận cơ sở trực chuẩn {e₁, e₂}',
              actionTag: 'Chuẩn hóa eₖ = vₖ / ||vₖ||',
              latex: tex`e_1 = \frac{v_1}{\|v_1\|} = \hlR{\left(\frac{3}{5}, \frac{4}{5}\right)}, \qquad e_2 = \frac{v_2}{\|v_2\|} = \hlR{\left(-\frac{4}{5}, \frac{3}{5}\right)}`,
              transitionLabel: 'Chia tọa độ v₁, v₂ cho 5',
              explanation: tex`Chia từng thành phần của $v_1$ và $v_2$ cho $5$, ta thu được cơ sở trực chuẩn hoàn chỉnh $\{e_1, e_2\}$ với $\|e_1\| = \|e_2\| = 1$ và $\langle e_1, e_2 \rangle = 0$.`,
              narrationText: 'Bước 8: Chia từng tọa độ của v1 và v2 cho độ dài 5, ta thu được cơ sở trực chuẩn gồm e1 là 3 phần 5, 4 phần 5 và e2 là âm 4 phần 5, 3 phần 5.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch5-orthogonal-gram-schmidt',
                  role: 'primary',
                  whyUsed: 'Bước chuẩn hóa cuối cùng eₖ = vₖ / ||vₖ|| để hoàn tất quá trình trực chuẩn hóa.',
                  mappings: [
                    { symbolLatex: tex`e_1`, expressionLatex: tex`\left(\frac{3}{5}, \frac{4}{5}\right)` },
                    { symbolLatex: tex`e_2`, expressionLatex: tex`\left(-\frac{4}{5}, \frac{3}{5}\right)` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Đã có hệ trực giao {v₁, v₂} và độ dài từng vector.',
                whyThisStep: 'Trực chuẩn = Trực giao (vuông góc đôi một) + Chuẩn hóa (mỗi vector có độ dài bằng 1).',
                pitfallToAvoid: 'Kiểm tra nhanh (3/5)² + (4/5)² = 9/25 + 16/25 = 1 để chắc chắn chuẩn đã bằng 1.'
              }
            }
          ]
        },
        {
          id: 'tcc1-ch5-ex-gs-3d-2',
          difficulty: 'kho',
          title: 'Trực chuẩn hóa Gram-Schmidt 3 vector trong R³ kèm mẹo khử phân số',
          problemStatement: tex`Trong không gian Euclid $\mathbb{R}^3$ với tích vô hướng chính tắc, hãy trực chuẩn hóa Gram-Schmidt hệ cơ sở $u_1 = (1, 1, 0)$, $u_2 = (1, 0, 1)$, $u_3 = (0, 1, 1)$.`,
          problemLatex: tex`u_1 = (1, 1, 0), \quad u_2 = (1, 0, 1), \quad u_3 = (0, 1, 1) \xrightarrow{\text{Gram-Schmidt}} \{e_1, e_2, e_3\} = ?`,
          goalSummary: 'Áp dụng Gram-Schmidt 3 bước và dùng kỹ thuật nhân hệ số dương khử mẫu số ở v₂, v₃ để tính toán hoàn toàn trên số nguyên trước khi chia căn ở bước cuối.',
          finalAnswerLatex: tex`e_1 = \left(\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}, 0\right), \quad e_2 = \left(\frac{1}{\sqrt{6}}, -\frac{1}{\sqrt{6}}, \frac{2}{\sqrt{6}}\right), \quad e_3 = \left(-\frac{1}{\sqrt{3}}, \frac{1}{\sqrt{3}}, \frac{1}{\sqrt{3}}\right)`,
          steps: [
            {
              stepIndex: 1,
              title: 'Đặt v₁ = u₁ và tính sẵn bình phương chuẩn ||v₁||²',
              actionTag: 'Khởi tạo v₁',
              latex: tex`v_1 = u_1 = \hlR{(1, 1, 0)}, \qquad \|v_1\|^2 = \langle v_1, v_1 \rangle = 1^2 + 1^2 + 0^2 = \hlR{2}`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Chọn $v_1 = (1, 1, 0)$ và tính luôn bình phương chuẩn $\|v_1\|^2 = 2$ vì con số này sẽ làm mẫu số ở cả bước tính $v_2$ lẫn bước tính $v_3$.`,
              narrationText: 'Bước 1: Đặt v1 bằng u1 là 1, 1, 0 và tính sẵn bình phương chuẩn của v1 bằng 1 bình cộng 1 bình cộng 0 bình bằng 2.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch5-orthogonal-gram-schmidt',
                  role: 'primary',
                  whyUsed: 'Khởi tạo trục trực giao thứ nhất v₁ = u₁.',
                  mappings: [
                    { symbolLatex: tex`v_1`, expressionLatex: tex`(1, 1, 0)` },
                    { symbolLatex: tex`\langle v_1, v_1 \rangle`, expressionLatex: tex`2` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Bài toán Gram-Schmidt với 3 vector trong R³.',
                whyThisStep: 'Ghi sẵn ||v₁||² = 2 đóng khung bên cạnh v₁ giúp tái sử dụng ở các bước sau không cần tính lại.',
                pitfallToAvoid: 'Giữ nguyên ||v₁||² = 2 chứ chưa khai căn vội.'
              }
            },
            {
              stepIndex: 2,
              title: 'Chiếu u₂ lên v₁ để tìm vector trực giao thứ hai dạng phân số',
              actionTag: 'Tính ṽ₂ = u₂ − (<u₂,v₁>/||v₁||²)v₁',
              latex: tex`\langle u_2, v_1 \rangle = 1\cdot 1 + 0\cdot 1 + 1\cdot 0 = \hlA{1} \implies \tilde{v}_2 = (1, 0, 1) - \frac{\hlA{1}}{\hlA{2}}(1, 1, 0) = \hlR{\left(\frac{1}{2}, -\frac{1}{2}, 1\right)}`,
              transitionLabel: 'Trừ hình chiếu của u₂ lên v₁',
              explanation: tex`Ta có $\langle u_2, v_1 \rangle = 1$, hệ số chiếu là $\frac{1}{2}$. Trừ từng tọa độ: $(1 - \frac{1}{2}, 0 - \frac{1}{2}, 1 - 0) = (\frac{1}{2}, -\frac{1}{2}, 1)$.`,
              narrationText: 'Bước 2: Tích vô hướng của u2 và v1 bằng 1, nên hệ số chiếu bằng 1 phần 2. Lấy u2 trừ 1 phần 2 v1 ta được vector 1 phần 2, âm 1 phần 2, 1.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch5-orthogonal-gram-schmidt',
                  role: 'primary',
                  whyUsed: 'Công thức trực giao hóa cho vector thứ hai.',
                  mappings: [
                    { symbolLatex: tex`u_2`, expressionLatex: tex`(1, 0, 1)` },
                    { symbolLatex: tex`\frac{\langle u_2, v_1 \rangle}{\langle v_1, v_1 \rangle}`, expressionLatex: tex`\frac{1}{2}` }
                  ]
                },
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Quy đồng trừ phân số 1 - 1/2 = 1/2 và 0 - 1/2 = -1/2.',
                  mappings: [
                    { symbolLatex: tex`1 - \frac{1}{2}`, expressionLatex: tex`\frac{1}{2}` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Kết quả ṽ₂ xuất hiện mẫu số phân số 2.',
                whyThisStep: 'Tính chính xác ṽ₂ trước, sau đó ngay bước tiếp theo ta sẽ nhân 2 để làm mất phân số!',
                pitfallToAvoid: 'Chú ý tọa độ giữa: 0 - 1/2 = -1/2 mang dấu âm.'
              }
            },
            {
              stepIndex: 3,
              title: 'Nhân hệ số dương c = 2 để khử mẫu số của v₂ và tính ||v₂||²',
              actionTag: 'Mẹo khử mẫu số v₂',
              latex: tex`v_2 = \hlM{2} \cdot \tilde{v}_2 = \hlM{2}\left(\frac{1}{2}, -\frac{1}{2}, 1\right) = \hlR{(1, -1, 2)}, \qquad \|v_2\|^2 = 1^2 + (-1)^2 + 2^2 = \hlR{6}`,
              transitionLabel: 'Nhân 2 làm đẹp tọa độ nguyên',
              explanation: tex`Nhân $\tilde{v}_2$ với số dương $2$ không hề làm thay đổi phương vuông góc ($\langle v_2, v_1 \rangle = 1 - 1 + 0 = 0$) nhưng biến $v_2 = (1, -1, 2)$ thành toàn số nguyên cực đẹp! Bình phương chuẩn mới là $\|v_2\|^2 = 1 + 1 + 4 = 6$.`,
              narrationText: 'Bước 3: Nhân vector vừa tìm được với 2 để khử toàn bộ phân số, ta chọn v2 bằng 1, âm 1, 2 và tính bình phương chuẩn của v2 bằng 1 cộng 1 cộng 4 bằng 6.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch5-orthogonal-gram-schmidt',
                  role: 'primary',
                  whyUsed: 'Mẹo nhân hằng số dương làm đẹp vector trực giao trung gian mà không làm đổi cơ sở trực chuẩn cuối cùng.',
                  mappings: [
                    { symbolLatex: tex`\tilde{v}_2`, expressionLatex: tex`(\frac{1}{2}, -\frac{1}{2}, 1)` },
                    { symbolLatex: tex`v_2 = 2\tilde{v}_2`, expressionLatex: tex`(1, -1, 2)` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Vector trực giao trung gian chứa phân số.',
                whyThisStep: 'Dùng v₂ = (1, -1, 2) thay cho (1/2, -1/2, 1) giúp bước tính v₃ nhẹ hơn gấp 3 lần!',
                pitfallToAvoid: 'Khi đã đổi sang v₂ = (1, -1, 2) thì mẫu số ở bước tiếp theo PHẢI dùng ||v₂||² = 6 của chính v₂ mới này!'
              }
            },
            {
              stepIndex: 4,
              title: 'Tính hai hệ số chiếu của u₃ lên v₁ và lên v₂',
              actionTag: 'Tính <u₃,v₁> và <u₃,v₂>',
              latex: tex`\begin{cases} \langle u_3, v_1 \rangle = 0\cdot 1 + 1\cdot 1 + 1\cdot 0 = \hlR{1} \implies \dfrac{\langle u_3, v_1 \rangle}{\|v_1\|^2} = \hlR{\dfrac{1}{2}} \\ \langle u_3, v_2 \rangle = 0\cdot 1 + 1\cdot (-1) + 1\cdot 2 = \hlR{1} \implies \dfrac{\langle u_3, v_2 \rangle}{\|v_2\|^2} = \hlR{\dfrac{1}{6}} \end{cases}`,
              transitionLabel: 'Chiếu u₃ = (0, 1, 1) lên v₁ và v₂',
              explanation: tex`Chiếu $u_3 = (0, 1, 1)$ lên $v_1 = (1, 1, 0)$ được hệ số $\frac{1}{2}$; chiếu $u_3$ lên $v_2 = (1, -1, 2)$ được $\langle u_3, v_2 \rangle = 0 - 1 + 2 = 1$, chia cho $\|v_2\|^2 = 6$ được hệ số $\frac{1}{6}$.`,
              narrationText: 'Bước 4: Tính hai hệ số chiếu của u3 lên v1 và v2: tích vô hướng của u3 với v1 bằng 1 nên hệ số thứ nhất là 1 phần 2; tích vô hướng của u3 với v2 cũng bằng 1 nên hệ số thứ hai là 1 phần 6.',
              durationMs: 5200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch5-orthogonal-gram-schmidt',
                  role: 'primary',
                  whyUsed: 'Xác định hai hệ số chiếu cho bước k = 3: chiếu u₃ lên v₁ và v₂.',
                  mappings: [
                    { symbolLatex: tex`u_3`, expressionLatex: tex`(0, 1, 1)` },
                    { symbolLatex: tex`\frac{\langle u_3, v_1 \rangle}{\|v_1\|^2}`, expressionLatex: tex`\frac{1}{2}` },
                    { symbolLatex: tex`\frac{\langle u_3, v_2 \rangle}{\|v_2\|^2}`, expressionLatex: tex`\frac{1}{6}` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Tìm vector trực giao thứ ba v₃.',
                whyThisStep: 'Phải gọt bỏ bóng chiếu của u₃ trên CẢ HAI trục vuông góc v₁ và v₂ đã dựng trước đó.',
                pitfallToAvoid: 'Cấm tuyệt đối lấy <u₃, u₂> chiếu lên u₂; phải chiếu lên v₂ = (1, -1, 2)!'
              }
            },
            {
              stepIndex: 5,
              title: 'Lập biểu thức trừ hình chiếu tìm ṽ₃',
              actionTag: 'Thay vào công thức ṽ₃',
              latex: tex`\tilde{v}_3 = u_3 - \hlA{\frac{1}{2}} v_1 - \hlA{\frac{1}{6}} v_2 = (0, 1, 1) - \left(\frac{1}{2}, \frac{1}{2}, 0\right) - \left(\frac{1}{6}, -\frac{1}{6}, \frac{2}{6}\right)`,
              transitionLabel: 'Nhân từng hệ số chiếu vào v₁ và v₂',
              explanation: tex`Nhân $\frac{1}{2}$ vào $v_1 = (1, 1, 0)$ được $(\frac{1}{2}, \frac{1}{2}, 0)$; nhân $\frac{1}{6}$ vào $v_2 = (1, -1, 2)$ được $(\frac{1}{6}, -\frac{1}{6}, \frac{2}{6})$.`,
              narrationText: 'Bước 5: Thay vào công thức tìm v3: lấy u3 là 0, 1, 1 trừ đi 1 phần 2 v1 và trừ tiếp 1 phần 6 v2.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch5-orthogonal-gram-schmidt',
                  role: 'primary',
                  whyUsed: 'Áp dụng công thức ṽ₃ = u₃ - c₁v₁ - c₂v₂.',
                  mappings: [
                    { symbolLatex: tex`c_1 v_1`, expressionLatex: tex`(\frac{1}{2}, \frac{1}{2}, 0)` },
                    { symbolLatex: tex`c_2 v_2`, expressionLatex: tex`(\frac{1}{6}, -\frac{1}{6}, \frac{2}{6})` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Biểu thức trừ ba vector có phân số mẫu 2 và 6.',
                whyThisStep: 'Để nguyên mẫu số 6 (ví dụ 2/6 chưa rút gọn vội) để bước sau quy đồng mẫu chung là 6 cực nhanh!',
                pitfallToAvoid: 'Cẩn thận dấu âm chồng dấu âm ở tọa độ thứ hai: trừ đi (-1/6) sẽ thành cộng 1/6!'
              }
            },
            {
              stepIndex: 6,
              title: 'Quy đồng mẫu số 6 tính từng tọa độ của ṽ₃ và khử mẫu ra v₃',
              actionTag: 'Quy đồng & khử mẫu v₃',
              latex: tex`\tilde{v}_3 = \left(\hlT{0 - \frac{3}{6} - \frac{1}{6}}, \; \hlT{\frac{6}{6} - \frac{3}{6} + \frac{1}{6}}, \; \hlT{\frac{6}{6} - 0 - \frac{2}{6}}\right) = \left(-\frac{2}{3}, \frac{2}{3}, \frac{2}{3}\right) \xrightarrow{\times \frac{3}{2}} v_3 = \hlR{(-1, 1, 1)}`,
              transitionLabel: 'Quy đồng mẫu 6 rồi nhân 3/2 làm đẹp',
              explanation: tex`Quy đồng mẫu $6$: hoành độ $-\frac{4}{6} = -\frac{2}{3}$; tung độ $\frac{6 - 3 + 1}{6} = \frac{4}{6} = \frac{2}{3}$; cao độ $\frac{4}{6} = \frac{2}{3}$. Nhân với $\frac{3}{2} > 0$ ta thu được $v_3 = (-1, 1, 1)$ siêu gọn!`,
              narrationText: 'Bước 6: Quy đồng mẫu số chung là 6 cho cả ba tọa độ, ta được âm 2 phần 3, 2 phần 3, 2 phần 3. Nhân với 3 phần 2 để làm đẹp, ta được v3 là âm 1, 1, 1.',
              durationMs: 5200,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Quy đồng mẫu số chung là 6 và rút gọn phân số.',
                  mappings: [
                    { symbolLatex: tex`1 - \frac{1}{2} + \frac{1}{6}`, expressionLatex: tex`\frac{6 - 3 + 1}{6} = \frac{2}{3}` }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Đổi dấu phá ngoặc -(-1/6) = +1/6 ở tung độ.',
                  mappings: [
                    { symbolLatex: tex`-(-a)`, expressionLatex: tex`-\left(-\frac{1}{6}\right) = +\frac{1}{6}` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Ba tọa độ (-2/3, 2/3, 2/3) có chung thừa số dương 2/3.',
                whyThisStep: 'Đặt 2/3 ra ngoài chỉ còn (-1, 1, 1), tính chuẩn và thử lại tích vô hướng chỉ mất 3 giây!',
                pitfallToAvoid: 'Kiểm tra ngay: <v₃, v₁> = -1 + 1 + 0 = 0 và <v₃, v₂> = -1 - 1 + 2 = 0 (đúng tuyệt đối!).'
              }
            },
            {
              stepIndex: 7,
              title: 'Tính độ dài chuẩn của cả ba vector trực giao v₁, v₂, v₃',
              actionTag: 'Tính ||v₁||, ||v₂||, ||v₃||',
              latex: tex`\|v_1\| = \hlR{\sqrt{2}}, \qquad \|v_2\| = \hlR{\sqrt{6}}, \qquad \|v_3\| = \sqrt{(-1)^2 + 1^2 + 1^2} = \hlR{\sqrt{3}}`,
              transitionLabel: 'Lấy căn bậc hai các bình phương chuẩn',
              explanation: tex`Từ Bước 1 có $\|v_1\| = \sqrt{2}$, Bước 3 có $\|v_2\| = \sqrt{6}$, và với $v_3 = (-1, 1, 1)$ ta có $\|v_3\| = \sqrt{1 + 1 + 1} = \sqrt{3}$.`,
              narrationText: 'Bước 7: Lấy căn bậc hai để tìm độ dài ba vector trực giao: chuẩn v1 bằng căn 2, chuẩn v2 bằng căn 6 và chuẩn v3 bằng căn 3.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch5-inner-product-norm-angle',
                  role: 'prerequisite',
                  whyUsed: 'Tính chuẩn Euclid của v₁, v₂, v₃ trong R³.',
                  mappings: [
                    { symbolLatex: tex`\|v_3\|`, expressionLatex: tex`\sqrt{(-1)^2 + 1^2 + 1^2} = \sqrt{3}` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Đã có trọn bộ hệ trực giao nguyên {v₁, v₂, v₃}.',
                whyThisStep: 'Gom toàn bộ phép khai căn về bước áp chót giúp toàn bộ bài giải không vướng căn thức giữa chừng.',
                pitfallToAvoid: 'Nhớ dùng chuẩn căn 3 của v₃ = (-1, 1, 1), không nhầm sang chuẩn của ṽ₃ cũ.'
              }
            },
            {
              stepIndex: 8,
              title: 'Chuẩn hóa từng vector để kết luận cơ sở trực chuẩn {e₁, e₂, e₃}',
              actionTag: 'Chuẩn hóa eᵢ = vᵢ / ||vᵢ||',
              latex: tex`e_1 = \hlR{\left(\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}, 0\right)}, \quad e_2 = \hlR{\left(\frac{1}{\sqrt{6}}, -\frac{1}{\sqrt{6}}, \frac{2}{\sqrt{6}}\right)}, \quad e_3 = \hlR{\left(-\frac{1}{\sqrt{3}}, \frac{1}{\sqrt{3}}, \frac{1}{\sqrt{3}}\right)}`,
              transitionLabel: 'Chia v₁, v₂, v₃ cho độ dài tương ứng',
              explanation: tex`Chia từng vector $v_i$ cho $\|v_i\|$ tương ứng, ta hoàn tất cơ sở trực chuẩn $\{e_1, e_2, e_3\}$ của $\mathbb{R}^3$.`,
              narrationText: 'Bước 8: Chia v1 cho căn 2, chia v2 cho căn 6 và chia v3 cho căn 3, ta thu được cơ sở trực chuẩn hoàn chỉnh gồm e1, e2 và e3.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch5-orthogonal-gram-schmidt',
                  role: 'primary',
                  whyUsed: 'Chuẩn hóa hệ trực giao {v₁, v₂, v₃} thành hệ trực chuẩn {e₁, e₂, e₃}.',
                  mappings: [
                    { symbolLatex: tex`e_1 = v_1 / \|v_1\|`, expressionLatex: tex`\frac{1}{\sqrt{2}}(1, 1, 0)` },
                    { symbolLatex: tex`e_2 = v_2 / \|v_2\|`, expressionLatex: tex`\frac{1}{\sqrt{6}}(1, -1, 2)` },
                    { symbolLatex: tex`e_3 = v_3 / \|v_3\|`, expressionLatex: tex`\frac{1}{\sqrt{3}}(-1, 1, 1)` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Hoàn thiện đáp án cơ sở trực chuẩn.',
                whyThisStep: 'Trong Đại số tuyến tính đại học, để căn ở mẫu dạng 1/căn 2 hay 1/căn 6 rất gọn và dễ ghép thành ma trận trực giao Q.',
                pitfallToAvoid: 'Đừng bỏ quên dấu trừ ở tọa độ giữa của e₂ và tọa độ đầu của e₃!'
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc1-ch5-q-gs-1',
          question: tex`Khi trực giao hóa Gram-Schmidt hệ $\{u_1, u_2, u_3\}$, sau khi đã tìm được $v_1 = u_1$ và $v_2$, công thức ĐÚNG để tìm vector trực giao thứ ba $v_3$ là gì?`,
          options: [
            tex`v_3 = u_3 - \frac{\langle u_3, u_1 \rangle}{\|u_1\|^2} u_1 - \frac{\langle u_3, u_2 \rangle}{\|u_2\|^2} u_2`,
            tex`v_3 = u_3 - \frac{\langle u_3, v_1 \rangle}{\|v_1\|^2} v_1 - \frac{\langle u_3, v_2 \rangle}{\|v_2\|^2} v_2`,
            tex`v_3 = u_3 - \frac{\langle u_3, v_1 \rangle}{\|v_1\|} v_1 - \frac{\langle u_3, v_2 \rangle}{\|v_2\|} v_2`,
            tex`v_3 = u_3 + \frac{\langle u_3, v_1 \rangle}{\|v_1\|^2} v_1 + \frac{\langle u_3, v_2 \rangle}{\|v_2\|^2} v_2`
          ],
          correctIndex: 1,
          explanation: tex`Công thức Gram-Schmidt bắt buộc phải trừ hình chiếu của $u_3$ lên các vector ĐÃ trực giao $\{v_1, v_2\}$ và dưới mẫu số phải là bình phương chuẩn $\|v_i\|^2 = \langle v_i, v_i \rangle$.`
        },
        {
          id: 'tcc1-ch5-q-gs-2',
          question: tex`Cho $\{e_1, e_2\}$ là một cơ sở trực chuẩn của không gian Euclid $V$. Nếu vector $x \in V$ thỏa mãn $\langle x, e_1 \rangle = 3$ và $\langle x, e_2 \rangle = -4$ thì chuẩn $\|x\|$ bằng bao nhiêu?`,
          options: [
            tex`1`,
            tex`7`,
            tex`5`,
            tex`25`
          ],
          correctIndex: 2,
          explanation: tex`Trong cơ sở trực chuẩn, $x = 3e_1 - 4e_2$. Theo định lý Pytago với $\|e_1\| = \|e_2\| = 1$ và $e_1 \perp e_2$, ta có $\|x\|^2 = 3^2 + (-4)^2 = 9 + 16 = 25 \implies \|x\| = 5$.`
        }
      ]
    },

    // =========================================================================
    // 3. PHẦN BÙ TRỰC GIAO, HÌNH CHIẾU TRỰC GIAO & KHOẢNG CÁCH ĐẾN KHÔNG GIAN CON
    // =========================================================================
    {
      id: 'tcc1-ch5-orthogonal-complement-projection',
      kind: 'main',
      courseId: 'tcc1',
      chapterId: 'tcc1-ch5-euclidean-spaces',
      order: 3,
      title: 'Phần bù trực giao, Hình chiếu trực giao & Khoảng cách đến không gian con',
      shortTitle: 'Phần bù & Hình chiếu trực giao',
      level: 'nang-cao',
      universityTopic: 'Đại số tuyến tính — Phân tích trực giao & Xấp xỉ bình phương tối thiểu',
      formulaLatex: tex`W^\perp = \{x \in V \mid \langle x, w \rangle = 0, \forall w \in W\}, \quad \operatorname{proj}_W(v) = \sum_{i=1}^{k} \frac{\langle v, w_i \rangle}{\|w_i\|^2} w_i, \quad d(v, W) = \|v - \operatorname{proj}_W(v)\|`,
      conditionsLatex: tex`W \text{ là không gian con của } V \text{ và } \{w_1, w_2, \dots, w_k\} \text{ PHẢI là một cơ sở TRỰC GIAO của } W`,
      plainLanguage: tex`Tưởng tượng không gian con $W$ là mặt sàn phẳng dưới chân bạn, còn vector $v$ là một mũi tên xiên trong phòng: khi chiếu đèn thẳng đứng từ trần nhà xuống sàn, chiếc bóng nằm trên sàn chính là hình chiếu trực giao $\operatorname{proj}_W(v) \in W$; đoạn dây dọi thẳng đứng từ bóng lên đầu mũi tên chính là thành phần vuông góc $v_\perp = v - \operatorname{proj}_W(v)$ nằm trong phần bù trực giao $W^\perp$; và độ dài đoạn dây dọi đó chính là khoảng cách ngắn nhất $d(v, W)$ từ $v$ xuống mặt sàn $W$!`,
      miniExampleLatex: tex`W = Oxy \subset \mathbb{R}^3, \; v = (3, 4, 12) \implies \operatorname{proj}_W(v) = (3, 4, 0), \; v_\perp = (0, 0, 12), \; d(v, W) = 12`,
      miniExampleNote: tex`Chiếu điểm $(3, 4, 12)$ thẳng đứng xuống mặt phẳng $z = 0$ cho hình chiếu $(3, 4, 0)$ và khoảng cách là $|z| = 12$.`,
      variants: [
        {
          title: 'Phân tích tổng trực tiếp trực giao V = W ⊕ W⊥',
          latex: tex`V = W \oplus W^\perp, \quad \dim W + \dim W^\perp = \dim V, \quad v = \operatorname{proj}_W(v) + \operatorname{proj}_{W^\perp}(v)`,
          note: tex`Mọi vector $v \in V$ tách được duy nhất thành $v = u + u_\perp$ với $u \in W$, $u_\perp \in W^\perp$ và $\|v\|^2 = \|u\|^2 + \|u_\perp\|^2$.`
        },
        {
          title: 'Tuyệt chiêu chiếu gián tiếp qua phần bù trực giao W⊥',
          latex: tex`\operatorname{proj}_W(v) = v - \operatorname{proj}_{W^\perp}(v)`,
          note: tex`Trong $\mathbb{R}^3$ hoặc $\mathbb{R}^4$, nếu $\dim W = n - 1$ thì $\dim W^\perp = 1$ (chỉ có 1 vector pháp tuyến $n$). Tính $\operatorname{proj}_{W^\perp}(v)$ trên 1 vector rồi lấy $v$ trừ đi nhanh gấp 5 lần việc Gram-Schmidt cả cơ sở của $W$!`
        },
        {
          title: 'Tìm W⊥ bằng hệ phương trình tuyến tính thuần nhất',
          latex: tex`W = \operatorname{span}\{u_1, \dots, u_m\} \implies \left(x \in W^\perp \iff \langle x, u_i \rangle = 0, \; \forall i = 1, \dots, m\right)`,
          note: tex`Để $x$ vuông góc với mọi vector trong $W$, chỉ cần $x$ vuông góc với hệ sinh $\{u_1, \dots, u_m\}$ của $W$.`
        }
      ],
      patternRecognition: [
        tex`Đề bài yêu cầu tìm cơ sở và số chiều của phần bù trực giao $W^\perp$.`,
        tex`Đề bài yêu cầu tìm hình chiếu trực giao của vector $v$ lên không gian con $W$ và tính khoảng cách từ $v$ đến $W$.`,
        tex`Đề bài yêu cầu tìm vector $w \in W$ sao cho $\|v - w\|$ đạt giá trị nhỏ nhất (xấp xỉ tốt nhất trong $W$ chính là $w = \operatorname{proj}_W(v)$!).`
      ],
      patternKeywords: [
        'phan bu truc giao',
        'hinh chieu truc giao',
        'proj_W',
        'khoang cach den khong gian con',
        'd(v, W)',
        'xap xi tot nhat'
      ],
      examTips: [
        tex`TRƯỚC KHI lắp công thức $\operatorname{proj}_W(v) = \sum \frac{\langle v, w_i \rangle}{\|w_i\|^2} w_i$, BẮT BUỘC kiểm tra xem cơ sở $\{w_1, \dots, w_k\}$ của $W$ đã trực giao đôi một chưa ($\langle w_i, w_j \rangle = 0$)! Nếu chưa trực giao, phải dùng Gram-Schmidt biến đổi cơ sở của $W$ thành hệ trực giao trước rồi mới được chiếu!`,
        tex`Nếu $\dim W^\perp < \dim W$ (ví dụ $\dim W = 2$ trong $\mathbb{R}^3$, suy ra $\dim W^\perp = 1$), hãy tìm 1 vector cơ sở $n$ của $W^\perp$ rồi dùng $\operatorname{proj}_W(v) = v - \frac{\langle v, n \rangle}{\|n\|^2} n$ — vừa ngắn vừa không bao giờ sai!`
      ],
      classicMistakes: [
        tex`Áp dụng thẳng công thức tổng hình chiếu $\sum \frac{\langle v, u_i \rangle}{\|u_i\|^2} u_i$ cho một cơ sở $\{u_1, u_2\}$ CHƯA vuông góc với nhau — đây là cái bẫy làm mất trắng điểm câu hình chiếu trong đề thi cuối kỳ!`,
        tex`Nhầm khoảng cách $d(v, W)$ là $\|\operatorname{proj}_W(v)\|$ thay vì phải là độ dài của hiệu $\|v - \operatorname{proj}_W(v)\| = \|v_\perp\|$.`
      ],
      prerequisiteIds: [
        'pre-arith-sign-add',
        'pre-eq-linear-ineq',
        'pre-rad-nth-rules',
        'tcc1-ch5-inner-product-norm-angle',
        'tcc1-ch5-orthogonal-gram-schmidt'
      ],
      relatedFormulaIds: [
        'tcc1-ch5-inner-product-norm-angle',
        'tcc1-ch5-orthogonal-gram-schmidt'
      ],
      workedExamples: [
        {
          id: 'tcc1-ch5-ex-proj-1',
          difficulty: 'trung-binh',
          title: 'Tìm hình chiếu trực giao, thành phần vuông góc và khoảng cách d(v, W)',
          problemStatement: tex`Trong không gian Euclid $\mathbb{R}^3$ với tích vô hướng chính tắc, cho không gian con $W = \operatorname{span}\{w_1, w_2\}$ với $w_1 = (1, 1, 0)$, $w_2 = (1, -1, 2)$ và vector $v = (2, 4, 4)$. Hãy tìm hình chiếu trực giao $\operatorname{proj}_W(v)$, thành phần trực giao $v_\perp \in W^\perp$ và khoảng cách $d(v, W)$ từ $v$ đến $W$.`,
          problemLatex: tex`W = \operatorname{span}\{(1, 1, 0), (1, -1, 2)\}, \quad v = (2, 4, 4) \implies \operatorname{proj}_W(v), \; v_\perp, \; d(v, W) = ?`,
          goalSummary: 'Kiểm tra cơ sở {w₁, w₂} của W đã trực giao chưa, áp dụng công thức tổng hình chiếu trên cơ sở trực giao để tìm proj_W(v), lấy v trừ đi để tìm v_⊥ và tính chuẩn ||v_⊥|| ra khoảng cách.',
          finalAnswerLatex: tex`\operatorname{proj}_W(v) = (4, 2, 2), \qquad v_\perp = (-2, 2, 2), \qquad d(v, W) = 2\sqrt{3}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Kiểm tra tính trực giao của hệ sinh {w₁, w₂} trước khi chiếu',
              actionTag: 'Kiểm tra w₁ ⊥ w₂',
              latex: tex`\langle w_1, w_2 \rangle = 1 \cdot 1 + 1 \cdot (-1) + 0 \cdot 2 = \hlC{1 - 1} + 0 = \hlR{0} \implies \{w_1, w_2\} \text{ là cơ sở trực giao của } W`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Luôn kiểm tra điều kiện tiên quyết: vì $\langle w_1, w_2 \rangle = 0$ và $w_1, w_2 \neq 0$ nên $\{w_1, w_2\}$ đã là một cơ sở trực giao sẵn của $W$, ta được phép dùng ngay công thức tổng hình chiếu mà không cần chạy lại Gram-Schmidt!`,
              narrationText: 'Bước 1: Kiểm tra tích vô hướng của w1 và w2: 1 trừ 1 cộng 0 bằng 0. Vậy w1 và w2 đã trực giao sẵn, ta được phép áp dụng thẳng công thức hình chiếu trực giao.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch5-orthogonal-complement-projection',
                  role: 'primary',
                  whyUsed: 'Xác nhận điều kiện áp dụng công thức proj_W(v): cơ sở của W phải trực giao.',
                  mappings: [
                    { symbolLatex: tex`w_1`, expressionLatex: tex`(1, 1, 0)` },
                    { symbolLatex: tex`w_2`, expressionLatex: tex`(1, -1, 2)` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Cho W = span{w₁, w₂} và yêu cầu tìm proj_W(v).',
                whyThisStep: 'Nếu không kiểm tra bước này, rất dễ đạp bẫy khi đề cho hai vector chưa vuông góc!',
                pitfallToAvoid: 'Nếu <w₁, w₂> khác 0, bạn bắt buộc phải Gram-Schmidt {w₁, w₂} trước.'
              }
            },
            {
              stepIndex: 2,
              title: 'Tính bình phương chuẩn ||w₁||² và ||w₂||² làm mẫu số',
              actionTag: 'Tính ||w₁||², ||w₂||²',
              latex: tex`\|w_1\|^2 = 1^2 + 1^2 + 0^2 = \hlR{2}, \qquad \|w_2\|^2 = 1^2 + (-1)^2 + 2^2 = 1 + 1 + 4 = \hlR{6}`,
              transitionLabel: 'Tính hai mẫu số của công thức chiếu',
              explanation: tex`Tính bình phương độ dài của hai vector cơ sở: $\|w_1\|^2 = 2$ và $\|w_2\|^2 = 6$.`,
              narrationText: 'Bước 2: Tính bình phương chuẩn của hai vector cơ sở làm mẫu số: bình phương chuẩn của w1 bằng 2 và bình phương chuẩn của w2 bằng 6.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch5-inner-product-norm-angle',
                  role: 'prerequisite',
                  whyUsed: 'Tính bình phương chuẩn <wᵢ, wᵢ> = ||wᵢ||².',
                  mappings: [
                    { symbolLatex: tex`\|w_1\|^2`, expressionLatex: tex`2` },
                    { symbolLatex: tex`\|w_2\|^2`, expressionLatex: tex`6` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Mẫu số ||wᵢ||² trong công thức proj_W(v).',
                whyThisStep: 'Không lấy căn vì công thức chiếu trên cơ sở trực giao chia cho ||wᵢ||².',
                pitfallToAvoid: 'Nhớ (-1)² = +1 nên ||w₂||² = 1 + 1 + 4 = 6 (không phải 1 - 1 + 4 = 4).'
              }
            },
            {
              stepIndex: 3,
              title: 'Tính hai hệ số chiếu của v = (2, 4, 4) lên w₁ và w₂',
              actionTag: 'Tính hai hệ số chiếu c₁, c₂',
              latex: tex`\begin{cases} c_1 = \dfrac{\langle v, w_1 \rangle}{\|w_1\|^2} = \dfrac{\hlT{2\cdot 1 + 4\cdot 1 + 4\cdot 0}}{2} = \dfrac{6}{2} = \hlR{3} \\ c_2 = \dfrac{\langle v, w_2 \rangle}{\|w_2\|^2} = \dfrac{\hlT{2\cdot 1 + 4\cdot (-1) + 4\cdot 2}}{6} = \dfrac{6}{6} = \hlR{1} \end{cases}`,
              transitionLabel: 'Chia từng tích vô hướng cho bình phương chuẩn',
              explanation: tex`Ta có $\langle v, w_1 \rangle = 2 + 4 + 0 = 6 \Rightarrow c_1 = \frac{6}{2} = 3$; và $\langle v, w_2 \rangle = 2 - 4 + 8 = 6 \Rightarrow c_2 = \frac{6}{6} = 1$.`,
              narrationText: 'Bước 3: Tính hai hệ số chiếu: tích vô hướng của v với w1 bằng 6, chia cho 2 được hệ số thứ nhất bằng 3; tích vô hướng của v với w2 cũng bằng 6, chia cho 6 được hệ số thứ hai bằng 1.',
              durationMs: 5000,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch5-orthogonal-complement-projection',
                  role: 'primary',
                  whyUsed: 'Tính từng hệ số tọa độ trực giao cᵢ = <v, wᵢ> / ||wᵢ||².',
                  mappings: [
                    { symbolLatex: tex`\frac{\langle v, w_1 \rangle}{\|w_1\|^2}`, expressionLatex: tex`\frac{6}{2} = 3` },
                    { symbolLatex: tex`\frac{\langle v, w_2 \rangle}{\|w_2\|^2}`, expressionLatex: tex`\frac{6}{6} = 1` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Vector v = (2, 4, 4) chiếu xuống cơ sở trực giao {w₁, w₂}.',
                whyThisStep: 'Hai hệ số chiếu c₁ = 3, c₂ = 1 chính là tọa độ của hình chiếu trong cơ sở {w₁, w₂}.',
                pitfallToAvoid: 'Cẩn thận dấu ở <v, w₂>: 2(1) + 4(-1) + 4(2) = 2 - 4 + 8 = 6.'
              }
            },
            {
              stepIndex: 4,
              title: 'Tổ hợp tuyến tính tìm hình chiếu trực giao proj_W(v)',
              actionTag: 'Tính proj_W(v) = 3w₁ + 1w₂',
              latex: tex`\operatorname{proj}_W(v) = \hlA{3} w_1 + \hlA{1} w_2 = 3(1, 1, 0) + 1(1, -1, 2) = (3, 3, 0) + (1, -1, 2) = \hlR{(4, 2, 2)}`,
              transitionLabel: 'Cộng hai thành phần chiếu dọc theo w₁ và w₂',
              explanation: tex`Nhân $3 w_1 = (3, 3, 0)$ rồi cộng với $w_2 = (1, -1, 2)$ theo từng tọa độ: $(3 + 1, 3 - 1, 0 + 2) = (4, 2, 2)$.`,
              narrationText: 'Bước 4: Ghép tổ hợp tuyến tính 3 nhân w1 cộng 1 nhân w2: lấy 3, 3, 0 cộng với 1, âm 1, 2 ta thu được hình chiếu trực giao của v lên W là 4, 2, 2.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch5-orthogonal-complement-projection',
                  role: 'primary',
                  whyUsed: 'Tổng hợp hình chiếu trực giao proj_W(v) = c₁w₁ + c₂w₂.',
                  mappings: [
                    { symbolLatex: tex`\operatorname{proj}_W(v)`, expressionLatex: tex`3(1, 1, 0) + (1, -1, 2) = (4, 2, 2)` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Đã có c₁ = 3 và c₂ = 1.',
                whyThisStep: 'Ở công thức hình chiếu ta DÙNG DẤU CỘNG các thành phần chiếu (khác Gram-Schmidt là lấy vector gốc trừ đi phần chiếu!).',
                pitfallToAvoid: 'Rất nhiều bạn nhầm lẫn viết dấu trừ giữa 3w₁ và 1w₂; hình chiếu là TỔNG các bóng chiếu thành phần!'
              }
            },
            {
              stepIndex: 5,
              title: 'Tính thành phần trực giao v_⊥ = v − proj_W(v) ∈ W⊥',
              actionTag: 'Tìm thành phần vuông góc v_⊥',
              latex: tex`v_\perp = v - \operatorname{proj}_W(v) = (2, 4, 4) - (4, 2, 2) = (\hlT{2 - 4}, \hlT{4 - 2}, \hlT{4 - 2}) = \hlR{(-2, 2, 2)}`,
              transitionLabel: 'Lấy vector gốc trừ đi hình chiếu',
              explanation: tex`Hiệu giữa vector gốc $v$ và hình chiếu của nó lên $W$ chính là thành phần vuông góc $v_\perp = (-2, 2, 2) \in W^\perp$. Kiểm tra nhanh: $\langle v_\perp, w_1 \rangle = -2 + 2 + 0 = 0$ và $\langle v_\perp, w_2 \rangle = -2 - 2 + 4 = 0$, khớp $100\%$!`,
              narrationText: 'Bước 5: Tìm thành phần trực giao bằng cách lấy v trừ đi hình chiếu vừa tìm được: 2, 4, 4 trừ 4, 2, 2 được âm 2, 2, 2.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch5-orthogonal-complement-projection',
                  role: 'primary',
                  whyUsed: 'Phân tích trực giao v = proj_W(v) + v_⊥ suy ra v_⊥ = v - proj_W(v).',
                  mappings: [
                    { symbolLatex: tex`v`, expressionLatex: tex`(2, 4, 4)` },
                    { symbolLatex: tex`\operatorname{proj}_W(v)`, expressionLatex: tex`(4, 2, 2)` },
                    { symbolLatex: tex`v_\perp`, expressionLatex: tex`(-2, 2, 2)` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Đã có hình chiếu proj_W(v) = (4, 2, 2).',
                whyThisStep: 'Kiểm tra nhẩm <v_⊥, w₁> = 0 và <v_⊥, w₂> = 0 xác nhận cả proj_W(v) lẫn v_⊥ đều đúng tuyệt đối!',
                pitfallToAvoid: 'Chú ý thứ tự v - proj_W(v): hoành độ 2 - 4 = -2.'
              }
            },
            {
              stepIndex: 6,
              title: 'Tính độ dài chuẩn ||v_⊥|| và rút gọn căn thức ra khoảng cách d(v, W)',
              actionTag: 'Tính d(v, W) = ||v_⊥||',
              latex: tex`d(v, W) = \|v_\perp\| = \sqrt{(-2)^2 + 2^2 + 2^2} = \sqrt{4 + 4 + 4} = \sqrt{\hlT{12}} = \sqrt{\hlT{4 \cdot 3}} = \hlR{2\sqrt{3}}`,
              transitionLabel: 'Tính chuẩn của (-2, 2, 2) và đưa thừa số ra ngoài dấu căn',
              explanation: tex`Khoảng cách từ $v$ đến không gian con $W$ chính là độ dài đoạn vuông góc $\|v_\perp\| = \sqrt{4 + 4 + 4} = \sqrt{12} = 2\sqrt{3}$.`,
              narrationText: 'Bước 6: Khoảng cách từ v đến không gian con W chính bằng độ dài của thành phần vuông góc: căn bậc hai của 4 cộng 4 cộng 4 bằng căn 12, rút gọn bằng 2 căn 3.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch5-orthogonal-complement-projection',
                  role: 'primary',
                  whyUsed: 'Công thức khoảng cách d(v, W) = ||v - proj_W(v)|| = ||v_⊥||.',
                  mappings: [
                    { symbolLatex: tex`d(v, W)`, expressionLatex: tex`\|(-2, 2, 2)\| = 2\sqrt{3}` }
                  ]
                },
                {
                  formulaId: 'pre-rad-nth-rules',
                  role: 'prerequisite',
                  whyUsed: 'Đưa thừa số chính phương 4 ra ngoài dấu căn bậc hai: căn(4·3) = 2·căn(3).',
                  mappings: [
                    { symbolLatex: tex`\sqrt{a^2 b}`, expressionLatex: tex`\sqrt{2^2 \cdot 3} = 2\sqrt{3}` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Yêu cầu cuối cùng: tính khoảng cách d(v, W).',
                whyThisStep: 'Tách 12 = 4 · 3 để đưa 2 ra ngoài dấu căn cho đáp án tối giản chuẩn mực.',
                pitfallToAvoid: 'Đừng nhầm tính độ dài của proj_W(v) = (4, 2, 2); khoảng cách phải là độ dài của v_⊥ = (-2, 2, 2)!'
              }
            }
          ]
        },
        {
          id: 'tcc1-ch5-ex-orth-comp-2',
          difficulty: 'de',
          title: 'Tìm cơ sở phần bù trực giao W⊥ và mẹo tính nhanh proj_W(v) qua W⊥',
          problemStatement: tex`Trong không gian Euclid $\mathbb{R}^3$ với tích vô hướng chính tắc, cho không gian con $W = \operatorname{span}\{u_1, u_2\}$ với $u_1 = (1, 2, -1)$ và $u_2 = (0, 1, 2)$. Hãy tìm một cơ sở và số chiều của phần bù trực giao $W^\perp$, từ đó tìm nhanh hình chiếu trực giao $\operatorname{proj}_W(v)$ của vector $v = (6, 2, 4)$.`,
          problemLatex: tex`W = \operatorname{span}\{(1, 2, -1), (0, 1, 2)\}, \quad v = (6, 2, 4) \implies \text{Cơ sở } W^\perp = ?, \; \operatorname{proj}_W(v) = ?`,
          goalSummary: 'Thiết lập hệ phương trình thuần nhất <x, u₁> = 0, <x, u₂> = 0 để giải cơ sở của W⊥, rồi dùng công thức tắt proj_W(v) = v − proj_{W⊥}(v) tránh hoàn toàn việc phải Gram-Schmidt {u₁, u₂}.',
          finalAnswerLatex: tex`W^\perp = \operatorname{span}\{(5, -2, 1)\}, \quad \dim W^\perp = 1, \quad \operatorname{proj}_W(v) = (1, 4, 3)`,
          steps: [
            {
              stepIndex: 1,
              title: 'Thiết lập điều kiện x = (x₁, x₂, x₃) thuộc phần bù trực giao W⊥',
              actionTag: 'Lập hệ <x, uᵢ> = 0',
              latex: tex`x = (x_1, x_2, x_3) \in W^\perp \iff \begin{cases} \langle x, u_1 \rangle = 0 \\ \langle x, u_2 \rangle = 0 \end{cases} \iff \begin{cases} \hlR{x_1 + 2x_2 - x_3 = 0} \\ \hlR{x_2 + 2x_3 = 0} \end{cases}`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Vector $x$ vuông góc với toàn bộ $W = \operatorname{span}\{u_1, u_2\}$ khi và chỉ khi $x$ vuông góc với từng vector sinh $u_1 = (1, 2, -1)$ và $u_2 = (0, 1, 2)$.`,
              narrationText: 'Bước 1: Vector x thuộc phần bù trực giao của W khi và chỉ khi tích vô hướng của x với u1 bằng 0 và với u2 bằng 0, ta thu được hệ hai phương trình tuyến tính thuần nhất.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch5-orthogonal-complement-projection',
                  role: 'primary',
                  whyUsed: 'Biểu diễn điều kiện x ∈ W⊥ thành hệ phương trình <x, u₁> = 0 và <x, u₂> = 0.',
                  mappings: [
                    { symbolLatex: tex`\langle x, u_1 \rangle = 0`, expressionLatex: tex`x_1 + 2x_2 - x_3 = 0` },
                    { symbolLatex: tex`\langle x, u_2 \rangle = 0`, expressionLatex: tex`0x_1 + 1x_2 + 2x_3 = 0` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Tìm phần bù trực giao W⊥ khi biết hệ sinh của W.',
                whyThisStep: 'Các tọa độ của u₁, u₂ biến thẳng thành các dòng hệ số của hệ phương trình thuần nhất!',
                pitfallToAvoid: 'Ở phương trình thứ hai, hoành độ của u₂ bằng 0 nên khuyết x₁, chỉ còn x₂ + 2x₃ = 0.'
              }
            },
            {
              stepIndex: 2,
              title: 'Rút x₂ theo ẩn tự do x₃ từ phương trình thứ hai',
              actionTag: 'Chuyển vế rút x₂',
              latex: tex`x_2 + \hlM{2x_3} = 0 \iff x_2 = \hlR{-2x_3}`,
              transitionLabel: 'Chuyển +2x₃ sang vế phải đổi dấu',
              explanation: tex`Hệ đã có sẵn dạng bậc thang rất đẹp! Từ phương trình dưới $x_2 + 2x_3 = 0$, chuyển $+2x_3$ sang vế phải đổi dấu thành $x_2 = -2x_3$.`,
              narrationText: 'Bước 2: Từ phương trình thứ hai x2 cộng 2 x3 bằng 0, chuyển vế đổi dấu ta rút được x2 bằng âm 2 x3.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-transpose',
                  role: 'prerequisite',
                  whyUsed: 'Chuyển số hạng +2x₃ sang vế phải đổi thành -2x₃.',
                  mappings: [
                    { symbolLatex: tex`A + B = 0`, expressionLatex: tex`x_2 = -2x_3` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Hệ 2 phương trình 3 ẩn dạng bậc thang.',
                whyThisStep: 'Có 3 ẩn mà 2 phương trình độc lập nên có 3 - 2 = 1 ẩn tự do là x₃.',
                pitfallToAvoid: 'Nhớ đổi dấu +2x₃ thành -2x₃ khi chuyển qua dấu bằng.'
              }
            },
            {
              stepIndex: 3,
              title: 'Thế x₂ = −2x₃ lên phương trình đầu để giải x₁ theo x₃',
              actionTag: 'Thế ngược tìm x₁',
              latex: tex`x_1 + 2(\hlT{-2x_3}) - x_3 = 0 \iff x_1 - 4x_3 - x_3 = 0 \iff x_1 \hlM{- 5x_3} = 0 \iff x_1 = \hlR{5x_3}`,
              transitionLabel: 'Thay x₂ = −2x₃ vào phương trình (1)',
              explanation: tex`Thay $x_2 = -2x_3$ vào $x_1 + 2x_2 - x_3 = 0$: ta có $2(-2x_3) = -4x_3$, gom $-4x_3 - x_3 = -5x_3$, chuyển vế được $x_1 = 5x_3$.`,
              narrationText: 'Bước 3: Thế x2 bằng âm 2 x3 lên phương trình đầu tiên: x1 trừ 4 x3 trừ thêm x3 bằng 0, tức x1 trừ 5 x3 bằng 0, chuyển vế được x1 bằng 5 x3.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Gom hai hạng tử đồng dạng cùng dấu âm: -4x₃ - x₃ = -5x₃.',
                  mappings: [
                    { symbolLatex: tex`-4 - 1`, expressionLatex: tex`-5` }
                  ]
                },
                {
                  formulaId: 'pre-alg-transpose',
                  role: 'prerequisite',
                  whyUsed: 'Chuyển -5x₃ sang vế phải đổi thành +5x₃.',
                  mappings: [
                    { symbolLatex: tex`x_1 - 5x_3 = 0`, expressionLatex: tex`x_1 = 5x_3` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Đã biểu diễn được x₂ theo x₃.',
                whyThisStep: 'Thế ngược từ dưới lên giúp mọi ẩn x₁, x₂ đều quy về duy nhất ẩn tự do x₃.',
                pitfallToAvoid: 'Cẩn thận -4x₃ - x₃ = -5x₃ (nhiều bạn nhầm thành -3x₃).'
              }
            },
            {
              stepIndex: 4,
              title: 'Đặt x₃ = t để rút ra cơ sở và số chiều của W⊥',
              actionTag: 'Kết luận cơ sở W⊥',
              latex: tex`x = (5t, -2t, t) = t \cdot \hlR{(5, -2, 1)} \quad (t \in \mathbb{R}) \implies \text{Cơ sở } W^\perp \text{ là } \{n = \hlR{(5, -2, 1)}\}, \; \dim W^\perp = \hlR{1}`,
              transitionLabel: 'Đặt ẩn tự do x₃ = t ra ngoài',
              explanation: tex`Đặt $x_3 = t \in \mathbb{R}$, mọi vector thuộc $W^\perp$ đều có dạng $t(5, -2, 1)$. Do $n = (5, -2, 1) \neq 0$ nên $\{n\}$ là một cơ sở của $W^\perp$ và $\dim W^\perp = 1$ (khớp $\dim W + \dim W^\perp = 2 + 1 = 3$).`,
              narrationText: 'Bước 4: Đặt ẩn tự do x3 bằng t và rút t ra ngoài, ta tìm được cơ sở của phần bù trực giao W vuông là vector n có tọa độ 5, âm 2, 1 và số chiều bằng 1.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch5-orthogonal-complement-projection',
                  role: 'primary',
                  whyUsed: 'Xác định hệ nghiệm cơ bản sinh ra phần bù trực giao W⊥ và kiểm chứng công thức số chiều.',
                  mappings: [
                    { symbolLatex: tex`n`, expressionLatex: tex`(5, -2, 1)` },
                    { symbolLatex: tex`\dim W + \dim W^\perp`, expressionLatex: tex`2 + 1 = 3 = \dim \mathbb{R}^3` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Biểu diễn nghiệm tổng quát (5t, -2t, t).',
                whyThisStep: 'Kiểm tra nhẩm <n, u₁> = 5 - 4 - 1 = 0 và <n, u₂> = 0 - 2 + 2 = 0 đảm bảo vector cơ sở n chính xác 100%!',
                pitfallToAvoid: 'Cơ sở phải là tập hợp chứa vector {(5, -2, 1)} (đã bỏ tham số t), không viết dính chữ t trong cơ sở!'
              }
            },
            {
              stepIndex: 5,
              title: 'Tính hình chiếu của v = (6, 2, 4) lên đường thẳng W⊥ = span{n}',
              actionTag: 'Chiếu v lên W⊥',
              latex: tex`\operatorname{proj}_{W^\perp}(v) = \frac{\langle v, n \rangle}{\|n\|^2} n = \frac{\hlT{6\cdot 5 + 2\cdot (-2) + 4\cdot 1}}{\hlT{5^2 + (-2)^2 + 1^2}} (5, -2, 1) = \frac{\hlA{30}}{\hlA{30}} (5, -2, 1) = \hlR{(5, -2, 1)}`,
              transitionLabel: 'Áp dụng công thức chiếu lên cơ sở 1 vector {n}',
              explanation: tex`Thay vì phải Gram-Schmidt $\{u_1, u_2\}$ (vì $\langle u_1, u_2 \rangle = 0 + 2 - 2 = 0$... thậm chí kể cả khi $u_1, u_2$ không vuông góc), chiếu $v$ lên $W^\perp$ chỉ có ĐÚNG 1 vector $n = (5, -2, 1)$: tử số $30 - 4 + 4 = 30$, mẫu số $25 + 4 + 1 = 30$, tỉ số bằng $1$ nên $\operatorname{proj}_{W^\perp}(v) = (5, -2, 1)$!`,
              narrationText: 'Bước 5: Dùng tuyệt chiêu chiếu v lên phần bù trực giao chỉ gồm một vector n: tử số tích vô hướng bằng 30, mẫu số bình phương chuẩn cũng bằng 30, tỉ số bằng 1 nên hình chiếu lên W vuông chính là 5, âm 2, 1.',
              durationMs: 5200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch5-orthogonal-complement-projection',
                  role: 'primary',
                  whyUsed: 'Chiếu v lên không gian 1 chiều W⊥ = span{n} (hệ 1 vector khác 0 luôn tự động là hệ trực giao!).',
                  mappings: [
                    { symbolLatex: tex`\langle v, n \rangle`, expressionLatex: tex`30 - 4 + 4 = 30` },
                    { symbolLatex: tex`\|n\|^2`, expressionLatex: tex`25 + 4 + 1 = 30` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'W⊥ chỉ có số chiều bằng 1 trong khi đã biết sẵn vector cơ sở n!',
                whyThisStep: 'Chiếu lên không gian 1 chiều không bao giờ cần Gram-Schmidt vì chỉ có duy nhất 1 vector!',
                pitfallToAvoid: 'Nhớ đây mới là proj_{W⊥}(v), bước cuối phải lấy v trừ đi nó mới ra proj_W(v)!'
              }
            },
            {
              stepIndex: 6,
              title: 'Suy ra hình chiếu proj_W(v) = v − proj_{W⊥}(v)',
              actionTag: 'Trừ ra proj_W(v)',
              latex: tex`\operatorname{proj}_W(v) = v - \operatorname{proj}_{W^\perp}(v) = (6, 2, 4) - (5, -2, 1) = (\hlT{6 - 5}, \hlT{2 - (-2)}, \hlT{4 - 1}) = \hlR{(1, 4, 3)}`,
              transitionLabel: 'Lấy v trừ hình chiếu trên W⊥',
              explanation: tex`Trừ từng tọa độ (chú ý $2 - (-2) = 2 + 2 = 4$), ta thu được $\operatorname{proj}_W(v) = (1, 4, 3)$. Kiểm chứng: $(1, 4, 3) = 1 \cdot u_1 + 2 \cdot u_2 \in W$ và $\langle (1, 4, 3), (5, -2, 1) \rangle = 5 - 8 + 3 = 0$, hoàn hảo!`,
              narrationText: 'Bước 6: Lấy vector v trừ đi hình chiếu trên W vuông: 6 trừ 5 bằng 1, 2 trừ âm 2 bằng 4, 4 trừ 1 bằng 3. Kết luận hình chiếu trực giao của v lên W là 1, 4, 3.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch5-orthogonal-complement-projection',
                  role: 'primary',
                  whyUsed: 'Áp dụng đẳng thức phân tích trực giao proj_W(v) = v - proj_{W⊥}(v).',
                  mappings: [
                    { symbolLatex: tex`v`, expressionLatex: tex`(6, 2, 4)` },
                    { symbolLatex: tex`\operatorname{proj}_{W^\perp}(v)`, expressionLatex: tex`(5, -2, 1)` },
                    { symbolLatex: tex`\operatorname{proj}_W(v)`, expressionLatex: tex`(1, 4, 3)` }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Phá ngoặc trừ số âm ở tung độ: 2 - (-2) = 2 + 2 = 4.',
                  mappings: [
                    { symbolLatex: tex`a - (-b)`, expressionLatex: tex`2 - (-2) = 4` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Đã có v và proj_{W⊥}(v).',
                whyThisStep: 'Tổng hai hình chiếu trên W và W⊥ luôn bằng đúng v, nên biết một cái suy ra ngay cái kia bằng một phép trừ.',
                pitfallToAvoid: 'Cẩn thận tung độ 2 - (-2) = 4 (rất dễ trừ nhầm thành 0!).'
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc1-ch5-q-proj-1',
          question: tex`Trong không gian Euclid $\mathbb{R}^5$, cho không gian con $W$ có số chiều $\dim W = 2$. Số chiều của phần bù trực giao $W^\perp$ bằng bao nhiêu?`,
          options: [
            tex`2`,
            tex`3`,
            tex`5`,
            tex`1`
          ],
          correctIndex: 1,
          explanation: tex`Vì $\mathbb{R}^5 = W \oplus W^\perp$ nên $\dim W + \dim W^\perp = \dim \mathbb{R}^5 = 5 \implies \dim W^\perp = 5 - 2 = 3$.`
        },
        {
          id: 'tcc1-ch5-q-proj-2',
          question: tex`Cho $W$ là không gian con của không gian Euclid $V$ và vector $v \in V$. Nếu hình chiếu trực giao của $v$ lên $W$ chính bằng $v$ (tức $\operatorname{proj}_W(v) = v$) thì khẳng định nào sau đây ĐÚNG?`,
          options: [
            tex`v \in W^\perp \text{ và } v \neq 0`,
            tex`v \in W \text{ và khoảng cách } d(v, W) = 0`,
            tex`d(v, W) = \|v\|`,
            tex`\langle v, w \rangle = 0 \text{ với mọi } w \in W`
          ],
          correctIndex: 1,
          explanation: tex`Khi $\operatorname{proj}_W(v) = v$, vì $\operatorname{proj}_W(v)$ luôn thuộc $W$ nên bản thân $v \in W$. Khi đó thành phần trực giao $v_\perp = v - \operatorname{proj}_W(v) = 0$, suy ra khoảng cách $d(v, W) = \|0\| = 0$.`
        }
      ]
    }
  ];

  if (typeof window !== 'undefined' && window.MathRegistry) {
    window.MathRegistry.registerFormulas(FORMULAS);
  }
})();
