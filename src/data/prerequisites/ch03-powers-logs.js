(function () {
  'use strict';
  const tex = String.raw;

  const FORMULAS = [
    // =========================================================================
    // 1. pre-pow-basic-rules
    // =========================================================================
    {
      id: 'pre-pow-basic-rules',
      kind: 'prerequisite',
      courseId: 'prereq',
      chapterId: 'prereq-ch3-powers-logs',
      order: 1,
      title: tex`Các quy tắc lũy thừa cơ bản (Nhân, Chia cùng cơ số & Lũy thừa của lũy thừa, tích, thương)`,
      shortTitle: tex`Quy tắc lũy thừa cơ bản`,
      level: 'co-ban',
      gradeOrigin: tex`Toán Lớp 7 & Lớp 11 — Lũy thừa với số mũ nguyên & số mũ thực`,
      formulaLatex: tex`a^m \cdot a^n = a^{m+n}, \qquad \frac{a^m}{a^n} = a^{m-n}, \qquad (a^m)^n = a^{m \cdot n}, \qquad (a \cdot b)^n = a^n \cdot b^n, \qquad \left(\frac{a}{b}\right)^n = \frac{a^n}{b^n}`,
      conditionsLatex: tex`a > 0,\; b > 0 \text{ với số mũ thực } m, n \in \R \quad (\text{nếu } m, n \in \N^* \text{ thì } \forall a \in \R,\; b \neq 0)`,
      plainLanguage: tex`Năm quy tắc "xương sống" của mọi phép biến đổi số mũ: **1. Nhân hai lũy thừa cùng cơ số** thì giữ nguyên cơ số và **CỘNG hai số mũ** ($a^m \cdot a^n = a^{m+n}$). **2. Chia hai lũy thừa cùng cơ số** thì giữ nguyên cơ số và **TRỪ hai số mũ** (mũ tử trừ mũ mẫu: $a^{m-n}$). **3. Lũy thừa chồng lên lũy thừa** qua dấu ngoặc $(a^m)^n$ thì **NHÂN hai số mũ** ($a^{m \cdot n}$). **4 & 5. Tích hoặc Thương trong ngoặc mũ $n$** thì phát đều số mũ $n$ cho từng thừa số (nhưng nhớ: **TỔNG/HIỆU $(a \pm b)^n$ tuyệt đối KHÔNG phát mũ kiểu này được!**).`,
      miniExampleLatex: tex`x^3 \cdot x^4 = x^{3+4} = x^7, \qquad \frac{2^8}{2^5} = 2^{8-5} = 2^3 = 8, \qquad (x^2)^3 = x^{2 \cdot 3} = x^6`,
      miniExampleNote: tex`Phân biệt rõ: $x^2 \cdot x^3 = x^{2+3} = x^5$ (cộng mũ), còn $(x^2)^3 = x^{2 \cdot 3} = x^6$ (nhân mũ)!`,
      variants: [
        {
          title: tex`Tách số mũ cộng/trừ ngược lại thành tích/thương (cực hay dùng trong PTVP & Chuỗi số!)`,
          latex: tex`a^{m+n} = a^m \cdot a^n, \qquad a^{m-n} = \frac{a^m}{a^n}, \qquad e^{x + C} = e^C \cdot e^x`,
          note: tex`Khi giải phương trình vi phân ra $\ln|y| = x + C \Rightarrow |y| = e^{x+C} = e^C \cdot e^x = C_1 e^x$, hay xét tỉ số D'Alembert $3^{n+1} = 3 \cdot 3^n$ đều dùng chiều ngược này!`
        },
        {
          title: tex`Đổi các hợp số quen thuộc về lũy thừa cơ số nguyên tố ($2, 3, 5$)`,
          latex: tex`4 = 2^2,\; 8 = 2^3,\; 16 = 2^4,\; 32 = 2^5;\qquad 9 = 3^2,\; 27 = 3^3,\; 81 = 3^4;\qquad 25 = 5^2,\; 125 = 5^3`,
          note: tex`Thấy $4^x, 8^x, 9^x, 27^x$ là phản xạ ngay lập tức đưa hết về cơ số gốc $2$ hoặc $3$: $8^x = (2^3)^x = 2^{3x}$!`
        }
      ],
      patternRecognition: [
        tex`Tích và thương các biểu thức có cùng cơ số $x^\alpha, e^x, 2^n$ hoặc các cơ số là lũy thừa của nhau như $2, 4, 8, 16$ hay $3, 9, 27$.`,
        tex`Rút gọn tỉ số $\frac{u_{n+1}}{u_n}$ trong tiêu chuẩn D'Alembert xét hội tụ chuỗi số (Toán cao cấp 2 Chương 6).`,
        tex`Thu gọn biểu thức $x^p \cdot x^q / x^r$ về một lũy thừa duy nhất $x^\alpha$ trước khi lấy đạo hàm hoặc nguyên hàm.`
      ],
      patternKeywords: [
        'quy tac luy thua', 'nhan cung co so', 'chia cung co so',
        'a^m . a^n', 'a^m / a^n', '(a^m)^n', '(ab)^n', 'cong so mu'
      ],
      examTips: [
        tex`Khi trừ số mũ ở phép chia $\frac{a^m}{a^n} = a^{m - n}$ mà số mũ dưới mẫu $n$ là số âm hoặc là một biểu thức (như $2x - 1$), **BẮT BUỘC đóng ngoặc số mũ mẫu**: $a^{m - (2x - 1)}$ để không bị sai dấu trừ của trừ!`,
        tex`Gặp tổng hoặc hiệu các lũy thừa kiểu $2^{n+2} + 2^n$ (không có công thức cộng hai lũy thừa!), bí quyết duy nhất là **tách $2^{n+2} = 2^n \cdot 2^2 = 4 \cdot 2^n$ rồi đặt $2^n$ làm nhân tử chung**: $2^n(4 + 1) = 5 \cdot 2^n$!`
      ],
      classicMistakes: [
        tex`Nhân luôn cả cơ số khi nhân hai lũy thừa cùng cơ số: viết sai $2^3 \cdot 2^4 = 4^7$! (Cơ số $2$ phải **giữ nguyên**, chỉ cộng số mũ thành $2^{3+4} = 2^7$).`,
        tex`Lẫn lộn giữa $a^m \cdot a^n = a^{m+n}$ và $(a^m)^n = a^{m \cdot n}$: thấy $x^3 \cdot x^4$ lại nhân mũ ra $x^{12}$, hoặc thấy $(x^3)^4$ lại cộng mũ ra $x^7$.`
      ],
      prerequisiteIds: ['pre-arith-sign-add', 'pre-arith-sign-mul', 'pre-arith-frac-muldiv'],
      relatedFormulaIds: ['pre-pow-zero-neg-frac', 'pre-log-product-quotient-power'],
      workedExamples: [
        {
          id: 'ex-pow-basic-1',
          difficulty: 'trung-binh',
          title: tex`Đưa về cùng cơ số nguyên tố để rút gọn biểu thức lũy thừa (mẫu chuẩn chuỗi D'Alembert)`,
          problemStatement: tex`Với mọi $n \in \R$, hãy đưa về các cơ số nguyên tố và rút gọn tối giản biểu thức:`,
          problemLatex: tex`A = \frac{4^{n+1} \cdot 9^n}{6^{2n - 1}}`,
          goalSummary: tex`Đổi các hợp số $4 = 2^2$, $9 = 3^2$ và $6 = 2 \cdot 3$, áp dụng lũy thừa của lũy thừa và lũy thừa của một tích để tách hết ra cơ số $2$ và cơ số $3$, sau đó trừ số mũ tương ứng.`,
          finalAnswerLatex: tex`A = 24`,
          steps: [
            {
              stepIndex: 1,
              title: tex`Phân tích các cơ số hợp số $4, 9, 6$ ra thừa số nguyên tố $2$ và $3$`,
              actionTag: tex`Phân tích cơ số gốc`,
              latex: tex`A = \frac{\hlT{(2^2)}^{n+1} \cdot \hlA{(3^2)}^n}{\hlM{(2 \cdot 3)}^{2n - 1}}`,
              transitionLabel: tex`Đề bài A = (4^{n+1} . 9^n) / 6^{2n-1}`,
              explanation: tex`Ba cơ số $4, 9, 6$ nhìn khác nhau nhưng đều cấu tạo từ hai số nguyên tố $2$ và $3$: ta thay $4 = 2^2$, $9 = 3^2$, và $6 = 2 \cdot 3$ (nhớ bọc trong ngoặc tròn!).`,
              narrationText: tex`Bước 1: Ta phân tích tất cả các cơ số hợp số về thừa số nguyên tố 2 và 3: thay 4 bằng 2 bình phương, thay 9 bằng 3 bình phương, và thay 6 dưới mẫu bằng tích 2 nhân 3.`,
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'primary',
                  whyUsed: tex`Đưa các cơ số khác nhau về chung hệ cơ số nguyên tố $2$ và $3$.`,
                  mappings: [
                    { symbolLatex: tex`4,\; 9`, expressionLatex: tex`2^2,\; 3^2`, note: tex`Lũy thừa cơ số nguyên tố` },
                    { symbolLatex: tex`6`, expressionLatex: tex`2 \cdot 3`, note: tex`Tích hai cơ số nguyên tố` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Các cơ số $4, 9, 6$ không chia hết cho nhau trực tiếp nhưng đều có ước nguyên tố là $2$ và $3$.`,
                whyThisStep: tex`Chỉ khi đưa về cùng cơ số ($2$ đi với $2$, $3$ đi với $3$) ta mới cộng trừ số mũ để khử $n$ được!`,
                pitfallToAvoid: tex`Bắt buộc đóng ngoặc $(2^2)^{n+1}$ và $(2 \cdot 3)^{2n-1}$.`
              }
            },
            {
              stepIndex: 2,
              title: tex`Áp dụng lũy thừa của lũy thừa $(a^m)^k = a^{m \cdot k}$ trên tử số`,
              actionTag: tex`Nhân số mũ trên tử`,
              latex: tex`A = \frac{\hlR{2^{2(n + 1)}} \cdot \hlR{3^{2n}}}{(2 \cdot 3)^{2n - 1}}`,
              transitionLabel: tex`(2^2)^{n+1} = 2^{2(n+1)} và (3^2)^n = 3^{2n}`,
              explanation: tex`Lũy thừa chồng lũy thừa thì nhân hai số mũ: $(2^2)^{n+1} = 2^{2 \cdot (n + 1)}$ (nhớ đóng ngoặc $(n + 1)$!) và $(3^2)^n = 3^{2n}$.`,
              narrationText: tex`Bước 2: Áp dụng quy tắc lũy thừa của lũy thừa trên tử số: 2 mũ 2 tất cả mũ n cộng 1 bằng 2 mũ 2 nhân mở ngoặc n cộng 1 đóng ngoặc; và 3 mũ 2 tất cả mũ n bằng 3 mũ 2 n.`,
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'primary',
                  whyUsed: tex`Áp dụng $(a^m)^k = a^{m \cdot k}$.`,
                  mappings: [
                    { symbolLatex: tex`m \cdot k`, expressionLatex: tex`2(n + 1)`, note: tex`Nhân $2$ cho cả tổng $(n + 1)$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Một cơ số có hai tầng số mũ ngăn cách bởi dấu ngoặc tròn.`,
                whyThisStep: tex`Phá ngoặc trên tử để đưa về lũy thừa tầng đơn.`,
                pitfallToAvoid: tex`Bẫy kinh điển: viết $(2^2)^{n+1} = 2^{2n + 1}$ (quên nhân $2$ với số $+1$ ở mũ!).`
              }
            },
            {
              stepIndex: 3,
              title: tex`Nhân phân phối ở số mũ của $2$ trên tử và tách lũy thừa tích $(2 \cdot 3)^{2n-1}$ dưới mẫu`,
              actionTag: tex`Tách lũy thừa của tích`,
              latex: tex`A = \frac{\hlR{2^{2n + 2}} \cdot 3^{2n}}{\hlR{2^{2n - 1} \cdot 3^{2n - 1}}}`,
              transitionLabel: tex`2(n+1) = 2n+2 và (2.3)^{2n-1} = 2^{2n-1}.3^{2n-1}`,
              explanation: tex`Trên tử: nhân phân phối số mũ $2(n + 1) = 2n + 2$. Dưới mẫu: áp dụng $(a \cdot b)^k = a^k \cdot b^k$ để phát số mũ $(2n - 1)$ cho cả $2$ và $3$.`,
              narrationText: tex`Bước 3: Trên tử nhân phân phối số mũ được 2 mũ 2 n cộng 2. Dưới mẫu áp dụng lũy thừa của một tích, tách thành 2 mũ 2 n trừ 1 nhân với 3 mũ 2 n trừ 1.`,
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'primary',
                  whyUsed: tex`Áp dụng $(a \cdot b)^k = a^k \cdot b^k$ cho mẫu số.`,
                  mappings: [
                    { symbolLatex: tex`a,\; b,\; k`, expressionLatex: tex`2,\; 3,\; 2n - 1`, note: tex`Phát đều mũ cho $2$ và $3$` }
                  ]
                },
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: tex`Nhân phân phối trên số mũ $2(n + 1) = 2n + 2$.`,
                  mappings: [
                    { symbolLatex: tex`2(n + 1)`, expressionLatex: tex`2n + 2`, note: tex`Mũ của cơ số $2$ trên tử` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Toàn bộ tử và mẫu chỉ còn lại tích các lũy thừa của đúng hai cơ số $2$ và $3$!`,
                whyThisStep: tex`Giờ ta có thể tách riêng một phân số cho cơ số $2$ và một phân số cho cơ số $3$.`,
                pitfallToAvoid: tex`Phát số mũ $(2n - 1)$ cho cả $2$ lẫn $3$, đừng chỉ gắn cho mỗi số $3$.`
              }
            },
            {
              stepIndex: 4,
              title: tex`Tách thành tích hai thương cùng cơ số và áp dụng $\dfrac{a^m}{a^k} = a^{m - k}$ (có ngoặc ở mũ mẫu!)`,
              actionTag: tex`Chia cùng cơ số (trừ mũ)`,
              latex: tex`A = \frac{2^{2n + 2}}{2^{2n - 1}} \cdot \frac{3^{2n}}{3^{2n - 1}} = \hlR{2^{(2n + 2) - (2n - 1)}} \cdot \hlR{3^{2n - (2n - 1)}}`,
              transitionLabel: tex`Lấy mũ tử trừ đi (mũ mẫu)`,
              explanation: tex`Ghép cơ số $2$ với cơ số $2$, cơ số $3$ với cơ số $3$. Chia hai lũy thừa cùng cơ số thì lấy mũ tử trừ mũ mẫu — **bắt buộc đóng ngoặc tròn quanh số mũ mẫu $(2n - 1)$**!`,
              narrationText: tex`Bước 4: Chia hai lũy thừa cùng cơ số bằng cách lấy mũ ở tử trừ đi toàn bộ mũ ở mẫu có đóng ngoặc: cơ số 2 có mũ là 2 n cộng 2 trừ đi mở ngoặc 2 n trừ 1 đóng ngoặc; cơ số 3 có mũ là 2 n trừ đi mở ngoặc 2 n trừ 1 đóng ngoặc.`,
              durationMs: 5000,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'primary',
                  whyUsed: tex`Áp dụng công thức thương $\frac{a^m}{a^k} = a^{m - k}$ cho từng cơ số.`,
                  mappings: [
                    { symbolLatex: tex`m_1 - k_1`, expressionLatex: tex`(2n + 2) - (2n - 1)`, note: tex`Hiệu số mũ của cơ số $2$` },
                    { symbolLatex: tex`m_2 - k_2`, expressionLatex: tex`2n - (2n - 1)`, note: tex`Hiệu số mũ của cơ số $3$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Số mũ dưới mẫu là hiệu $(2n - 1)$ có dấu trừ bên trong.`,
                whyThisStep: tex`Đóng ngoặc $(2n - 1)$ ở số mũ giúp bảo vệ mình khỏi lỗi quên đổi dấu $-1$ thành $+1$!`,
                pitfallToAvoid: tex`Ai viết vội $3^{2n - 2n - 1} = 3^{-1}$ là dính bẫy sai dấu ngay lập tức!`
              }
            },
            {
              stepIndex: 5,
              title: tex`Phá ngoặc trước dấu trừ và thu gọn các biểu thức trên số mũ`,
              actionTag: tex`Phá ngoặc ở số mũ`,
              latex: tex`A = 2^{\hlC{2n} + 2 \hlC{- 2n} \hlR{+ 1}} \cdot 3^{\hlC{2n} \hlC{- 2n} \hlR{+ 1}} = \hlR{2^3 \cdot 3^1}`,
              transitionLabel: tex`-(2n - 1) = -2n + 1; triệt tiêu sạch 2n`,
              explanation: tex`Trên mũ của $2$: $2n + 2 - 2n + 1 = 3$. Trên mũ của $3$: $2n - 2n + 1 = 1$. Biến $n$ đã triệt tiêu hoàn toàn khỏi biểu thức!`,
              narrationText: tex`Bước 5: Phá ngoặc đổi dấu trên các số mũ: trừ mở ngoặc 2 n trừ 1 đóng ngoặc thành trừ 2 n cộng 1. Các hạng tử 2 n tự triệt tiêu hết, chỉ còn lại 2 mũ 3 nhân với 3 mũ 1.`,
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: tex`Phá ngoặc trước dấu trừ $-(2n - 1) = -2n + 1$.`,
                  mappings: [
                    { symbolLatex: tex`-(2n - 1)`, expressionLatex: tex`-2n + 1`, note: tex`$-1$ đổi thành $+1$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$2n$ và $-2n$ trên số mũ triệt tiêu sạch sẽ.`,
                whyThisStep: tex`Chứng tỏ giá trị biểu thức không hề phụ thuộc vào biến $n$.`,
                pitfallToAvoid: tex`$2 + 1 = 3$ trên mũ của cơ số $2$, tạo thành $2^3$.`
              }
            },
            {
              stepIndex: 6,
              title: tex`Tính giá trị số học của $2^3 \cdot 3^1$ và kết luận`,
              actionTag: tex`Kết luận`,
              latex: tex`A = \hlA{8 \cdot 3} = \hlR{24}`,
              transitionLabel: tex`2^3 = 8 và 8 . 3 = 24`,
              explanation: tex`Ta có $2^3 = 2 \cdot 2 \cdot 2 = 8$ và $3^1 = 3$, suy ra $A = 8 \cdot 3 = 24$. (Mẹo kiểm tra nhanh bằng $n = 1$: đề bài cho $\frac{4^2 \cdot 9^1}{6^1} = \frac{16 \cdot 9}{6} = \frac{144}{6} = 24$, khớp 100%!).`,
              narrationText: tex`Bước 6: Tính giá trị lũy thừa: 2 mũ 3 bằng 8, nhân với 3 bằng 24. Vậy kết quả rút gọn cuối cùng là 24.`,
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-order-ops',
                  role: 'prerequisite',
                  whyUsed: tex`Tính lũy thừa $2^3 = 8$ trước rồi nhân với $3$.`,
                  mappings: [
                    { symbolLatex: tex`2^3 \cdot 3`, expressionLatex: tex`8 \cdot 3 = 24`, note: tex`Đáp số cuối cùng` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đáp số là hằng số nên có thể thử $n = 0$ hoặc $n = 1$ vào đề gốc để kiểm chứng ngay!`,
                whyThisStep: tex`Hoàn tất rút gọn ra số nguyên đẹp.`,
                pitfallToAvoid: tex`Nhớ $2^3 = 8$, không phải $6$!`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'q-pow-basic-1',
          question: tex`Với $x > 0$, rút gọn biểu thức $\dfrac{(x^3)^2 \cdot x^4}{x^5}$ ta được:`,
          options: [
            tex`x^4`,
            tex`x^5`,
            tex`x^{17}`,
            tex`x^2`
          ],
          correctIndex: 1,
          explanation: tex`Trên tử: $(x^3)^2 = x^{3 \cdot 2} = x^6$, nhân tiếp với $x^4$ được $x^{6 + 4} = x^{10}$. Chia cho mẫu $x^5$: $\frac{x^{10}}{x^5} = x^{10 - 5} = x^5$.`
        },
        {
          id: 'q-pow-basic-2',
          question: tex`Rút gọn tổng hai lũy thừa $3^{n+2} - 3^n$ bằng cách tách số mũ và đặt nhân tử chung, ta được:`,
          options: [
            tex`3^2 = 9`,
            tex`2 \cdot 3^n`,
            tex`8 \cdot 3^n`,
            tex`6 \cdot 3^n`
          ],
          correctIndex: 2,
          explanation: tex`Tách $3^{n+2} = 3^n \cdot 3^2 = 9 \cdot 3^n$. Đặt $3^n$ làm nhân tử chung: $9 \cdot 3^n - 1 \cdot 3^n = (9 - 1) \cdot 3^n = 8 \cdot 3^n$.`
        }
      ]
    },

    // =========================================================================
    // 2. pre-pow-zero-neg-frac
    // =========================================================================
    {
      id: 'pre-pow-zero-neg-frac',
      kind: 'prerequisite',
      courseId: 'prereq',
      chapterId: 'prereq-ch3-powers-logs',
      order: 2,
      title: tex`Số mũ $0$, Số mũ âm $a^{-n} = \dfrac{1}{a^n}$ và Số mũ phân số $a^{m/n} = \sqrt[n]{a^m}$`,
      shortTitle: tex`Mũ 0, Mũ âm & Mũ phân số`,
      level: 'co-ban',
      gradeOrigin: tex`Toán Lớp 11 / Lớp 12 — Hàm số lũy thừa`,
      formulaLatex: tex`a^0 = 1 \;(a \neq 0), \qquad a^{-\alpha} = \frac{1}{a^\alpha}, \qquad \left(\frac{a}{b}\right)^{-\alpha} = \left(\frac{b}{a}\right)^{\alpha}, \qquad a^{\frac{m}{n}} = \sqrt[n]{a^m} = \left(\sqrt[n]{a}\right)^m`,
      conditionsLatex: tex`a \neq 0 \text{ với mũ } 0 \text{ và mũ nguyên âm}; \quad a > 0,\; n \in \N,\; n \ge 2 \text{ với số mũ phân số } \frac{m}{n}`,
      plainLanguage: tex`Ba chiếc cầu nối sống còn để học Đạo hàm và Tích phân đại học: **1. Mọi số khác $0$ mũ $0$ đều bằng $1$** ($a^0 = 1$). **2. Dấu trừ ở trên số mũ KHÔNG PHẢI làm số đó thành số âm**, mà là tấm vé **"đi thang máy đổi tầng tử $\leftrightarrow$ mẫu"** ($a^{-n} = \frac{1}{a^n}$: đang ở tử mũ âm bước xuống mẫu thành mũ dương; đang ở mẫu mũ dương bước lên tử thành mũ âm!). **3. Số mũ phân số $\frac{m}{n}$ chính là dấu căn ngụy trang**: nhớ câu thần chú bất hủ **"TỬ LÀ MŨ, MẪU LÀ BẬC CĂN"** ($a^{\text{trong}/\text{ngoài}} = \sqrt[\text{ngoài}]{a^{\text{trong}}}$, đặc biệt $\sqrt{x} = x^{1/2}$ và $\sqrt[3]{x} = x^{1/3}$)!`,
      miniExampleLatex: tex`\frac{1}{x^3} = x^{-3}, \qquad \sqrt{x} = x^{\frac{1}{2}}, \qquad \frac{1}{\sqrt[3]{x^2}} = \frac{1}{x^{2/3}} = x^{-\frac{2}{3}}`,
      miniExampleNote: tex`Biến $\frac{1}{\sqrt[3]{x^2}}$ thành $x^{-2/3}$ giúp ta tính đạo hàm/nguyên hàm trong 2 giây bằng công thức duy nhất $x^\alpha$ mà không cần quy tắc thương hay căn!`,
      variants: [
        {
          title: tex`Đổi tầng tự do giữa Tử số và Mẫu số (đổi dấu của số mũ)`,
          latex: tex`\frac{1}{a^{-\alpha}} = a^{+\alpha}, \qquad \frac{k}{x^n} = k \cdot x^{-n} \quad (\text{chỉ } x^n \text{ lên tử, hằng số } k \text{ đứng yên!})`,
          note: tex`Ví dụ: $\frac{5}{2x^3} = \frac{5}{2} \cdot x^{-3}$ (số $2$ ở mẫu không mang mũ $3$ cùng $x$ thì để nguyên $\frac{5}{2}$ cho gọn!).`
        },
        {
          title: tex`Bảng chuyển đổi nhanh các căn thức thường gặp nhất trong Giải tích`,
          latex: tex`\sqrt{x} = x^{1/2}, \qquad \frac{1}{\sqrt{x}} = x^{-1/2}, \qquad x\sqrt{x} = x^1 \cdot x^{1/2} = x^{3/2}, \qquad \sqrt[3]{x} = x^{1/3}`,
          note: tex`Bốn cụm này xuất hiện trong 80% đề thi đạo hàm và tích phân năm nhất!`
        }
      ],
      patternRecognition: [
        tex`Cần tính đạo hàm hoặc nguyên hàm của các biểu thức chứa căn và phân thức như $\int \left(x\sqrt{x} - \frac{3}{\sqrt[3]{x^2}} + \frac{4}{x^5}\right)dx$.`,
        tex`Tính giá trị số của lũy thừa phân số âm không dùng máy tính như $27^{-2/3}$ hoặc $\left(\frac{8}{125}\right)^{-1/3}$.`,
        tex`Biểu thức có $0^0$ — nhớ ngay $a^0 = 1$ chỉ đúng khi $a \neq 0$, còn **$0^0$ là một trong 7 dạng vô định** của Giải tích!`
      ],
      patternKeywords: [
        'so mu 0', 'so mu am', 'so mu phan so', 'a^-n = 1/a^n',
        'a^(m/n)', 'doi can thanh luy thua', 'x^(1/2)', '1/sqrt(x)'
      ],
      examTips: [
        tex`Trước khi tính đạo hàm hay nguyên hàm của bất kỳ tích/thương căn thức nào cùng biến $x$ (như $\frac{x^2 \sqrt{x}}{\sqrt[3]{x}}$), **TUYỆT ĐỐI ĐỪNG dùng đạo hàm thương $(u/v)'$**! Hãy đổi tất cả căn sang mũ phân số, đưa mẫu lên tử bằng mũ âm rồi cộng trừ số mũ về một cục $x^\alpha$ duy nhất — bài giải ngắn đi 5 lần!`,
        tex`Khi tính nhẩm số học $a^{m/n}$ (ví dụ $8^{4/3}$): luôn **khai căn bậc $n$ trước rồi mới mũ $m$ sau** — tức là tính $(\sqrt[3]{8})^4 = 2^4 = 16$, dễ hơn rất nhiều so với tính $\sqrt[3]{8^4} = \sqrt[3]{4096}$!`
      ],
      classicMistakes: [
        tex`Tưởng mũ âm biến kết quả thành số âm: viết sai $2^{-3} = -8$ hoặc $2^{-3} = -6$ (đúng phải là nghịch đảo dương: $2^{-3} = \frac{1}{2^3} = +\frac{1}{8}$!).`,
        tex`Lộn ngược tử và mẫu của số mũ phân số: viết sai $\sqrt[3]{x^2} = x^{3/2}$! Hãy nhẩm $\sqrt{x} = \sqrt[2]{x^1} = x^{1/2}$ (bậc căn $2$ nằm ở dưới mẫu) $\Rightarrow \sqrt[3]{x^2}$ phải có bậc căn $3$ nằm ở dưới mẫu là $x^{2/3}$!`
      ],
      prerequisiteIds: ['pre-arith-frac-common', 'pre-arith-frac-muldiv', 'pre-pow-basic-rules'],
      relatedFormulaIds: ['pre-rad-nth-rules', 'pre-deriv-power-rad', 'pre-int-basic-table'],
      workedExamples: [
        {
          id: 'ex-pow-znf-1',
          difficulty: 'trung-binh',
          title: tex`Đưa biểu thức hỗn hợp căn & mẫu về dạng lũy thừa $x^\alpha$ (bước chuẩn bị vàng cho Giải tích)`,
          problemStatement: tex`Với $x > 0$, hãy chuyển toàn bộ căn thức và phân thức sau về dạng tổng các lũy thừa $k \cdot x^\alpha$:`,
          problemLatex: tex`f(x) = \frac{x^2 \cdot \sqrt{x}}{\sqrt[3]{x}} - \frac{5}{2\sqrt[4]{x^3}} + (3x)^0`,
          goalSummary: tex`Đổi từng dấu căn sang số mũ phân số theo quy tắc "trong chia ngoài", gộp lũy thừa bằng phép cộng/trừ phân số ở số mũ, đưa biến dưới mẫu lên tử bằng mũ âm và áp dụng $(3x)^0 = 1$.`,
          finalAnswerLatex: tex`f(x) = x^{\frac{13}{6}} - \frac{5}{2} x^{-\frac{3}{4}} + 1`,
          steps: [
            {
              stepIndex: 1,
              title: tex`Làm rõ bậc căn và số mũ ẩn bên trong từng căn thức`,
              actionTag: tex`Đọc bậc căn & mũ trong`,
              latex: tex`f(x) = \frac{x^2 \cdot \hlT{\sqrt[2]{x^1}}}{\hlT{\sqrt[3]{x^1}}} - \frac{5}{2\,\hlT{\sqrt[4]{x^3}}} + \hlA{(3x)^0}`,
              transitionLabel: tex`Đề bài xuất phát (với x > 0)`,
              explanation: tex`Dấu căn bậc hai không viết chỉ số chính là căn bậc $2$ của $x^1$: $\sqrt{x} = \sqrt[2]{x^1}$. Tương tự $\sqrt[3]{x} = \sqrt[3]{x^1}$, còn $\sqrt[4]{x^3}$ có mũ trong là $3$, bậc căn ngoài là $4$.`,
              narrationText: tex`Bước 1: Ta đọc rõ mũ bên trong và bậc căn bên ngoài của từng căn thức: căn bậc hai của x là căn bậc 2 của x mũ 1; căn bậc ba của x là căn bậc 3 của x mũ 1; tiếp theo là căn bậc 4 của x mũ 3.`,
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-zero-neg-frac',
                  role: 'primary',
                  whyUsed: tex`Xác định đúng cặp $(m, n)$ trong công thức $\sqrt[n]{a^m} = a^{m/n}$.`,
                  mappings: [
                    { symbolLatex: tex`\sqrt[2]{x^1}`, expressionLatex: tex`m = 1,\; n = 2`, note: tex`Căn bậc hai ngầm hiểu $n = 2$` },
                    { symbolLatex: tex`\sqrt[3]{x^1}`, expressionLatex: tex`m = 1,\; n = 3`, note: tex`Căn bậc ba` },
                    { symbolLatex: tex`\sqrt[4]{x^3}`, expressionLatex: tex`m = 3,\; n = 4`, note: tex`Mũ trong $3$, căn ngoài $4$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Biểu thức chứa nhiều dấu căn bậc 2, 3, 4 lồng với phân thức.`,
                whyThisStep: tex`Viết rõ số $2$ và số $1$ ngầm định giúp người mất gốc không bao giờ viết lộn phân số mũ.`,
                pitfallToAvoid: tex`$\sqrt{x}$ có bậc căn là $2$ (không phải bậc $1$!).`
              }
            },
            {
              stepIndex: 2,
              title: tex`Đổi cả 3 căn thức sang lũy thừa mũ phân số và tính $(3x)^0 = 1$`,
              actionTag: tex`Đổi căn -> mũ phân số`,
              latex: tex`f(x) = \frac{x^2 \cdot \hlR{x^{\frac{1}{2}}}}{\hlR{x^{\frac{1}{3}}}} - \frac{5}{2 \cdot \hlR{x^{\frac{3}{4}}}} + \hlR{1}`,
              transitionLabel: tex`Áp dụng căn bậc n của x^m = x^{m/n} và a^0 = 1`,
              explanation: tex`Áp dụng "tử là mũ trong, mẫu là bậc căn ngoài": $\sqrt{x} = x^{1/2}$, $\sqrt[3]{x} = x^{1/3}$, và $\sqrt[4]{x^3} = x^{3/4}$. Vì $x > 0 \implies 3x \neq 0$, nên $(3x)^0 = 1$.`,
              narrationText: tex`Bước 2: Đổi tất cả căn thức sang số mũ phân số: căn x thành x mũ 1 phần 2, căn bậc ba của x thành x mũ 1 phần 3, căn bậc bốn của x mũ 3 thành x mũ 3 phần 4; còn cụm 3 x tất cả mũ 0 bằng 1.`,
              durationMs: 4700,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-zero-neg-frac',
                  role: 'primary',
                  whyUsed: tex`Áp dụng $\sqrt[n]{x^m} = x^{m/n}$ (với $x > 0$) và $a^0 = 1$ (với $a = 3x \neq 0$).`,
                  mappings: [
                    { symbolLatex: tex`x^{m/n}`, expressionLatex: tex`x^{1/2},\; x^{1/3},\; x^{3/4}`, note: tex`Sạch bóng dấu căn` },
                    { symbolLatex: tex`a^0`, expressionLatex: tex`(3x)^0 = 1`, note: tex`Vì $3x > 0 \neq 0$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cả số $3$ lẫn chữ $x$ đều nằm trong ngoặc $(3x)^0$ nên cả cụm bằng $1$!`,
                whyThisStep: tex`Xóa sổ toàn bộ ký hiệu căn phức tạp, đưa bài toán về cộng trừ phân số tiểu học ở trên số mũ.`,
                pitfallToAvoid: tex`Phân biệt $(3x)^0 = 1$ với $3x^0 = 3 \cdot 1 = 3$ (nếu không có ngoặc thì chỉ có $x$ mang mũ $0$!).`
              }
            },
            {
              stepIndex: 3,
              title: tex`Nhân hai lũy thừa trên tử thức thứ nhất: cộng số mũ $2 + \dfrac{1}{2}$`,
              actionTag: tex`Nhân cùng cơ số trên tử`,
              latex: tex`f(x) = \frac{\hlT{x^{2 + \frac{1}{2}}}}{x^{\frac{1}{3}}} - \frac{5}{2} \cdot \frac{1}{x^{\frac{3}{4}}} + 1 = \frac{\hlR{x^{\frac{5}{2}}}}{x^{\frac{1}{3}}} - \frac{5}{2} \cdot \frac{1}{x^{\frac{3}{4}}} + 1`,
              transitionLabel: tex`x^2 . x^{1/2} = x^{2 + 1/2} = x^{5/2}`,
              explanation: tex`Trên tử đầu tiên: $x^2 \cdot x^{1/2} = x^{2 + \frac{1}{2}}$. Quy đồng số mũ: $2 + \frac{1}{2} = \frac{4 + 1}{2} = \frac{5}{2}$. Ở cụm thứ hai, ta tách riêng hệ số hằng $\frac{5}{2}$ đứng trước $\frac{1}{x^{3/4}}$.`,
              narrationText: tex`Bước 3: Nhân hai lũy thừa trên tử số đầu tiên bằng cách cộng hai số mũ: 2 cộng 1 phần 2 quy đồng bằng 5 phần 2, ta được x mũ 5 phần 2. Ở hạng tử thứ hai ta tách riêng hệ số 5 phần 2 ra phía trước.`,
              durationMs: 4700,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: tex`Nhân hai lũy thừa cùng cơ số $x^m \cdot x^n = x^{m + n}$.`,
                  mappings: [
                    { symbolLatex: tex`m + n`, expressionLatex: tex`2 + \frac{1}{2} = \frac{5}{2}`, note: tex`Quy đồng cộng phân số` }
                  ]
                },
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: tex`Cộng số nguyên với phân số: $2 + \frac{1}{2} = \frac{2 \cdot 2 + 1}{2} = \frac{5}{2}$.`,
                  mappings: [
                    { symbolLatex: tex`k + \frac{a}{b}`, expressionLatex: tex`2 + \frac{1}{2} = \frac{5}{2}`, note: tex`Số mũ trên tử` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tách $\frac{5}{2 x^{3/4}} = \frac{5}{2} \cdot \frac{1}{x^{3/4}}$ giữ cho số $2$ nằm yên ở mẫu của hệ số!`,
                whyThisStep: tex`Nếu không tách $\frac{5}{2}$ ra trước, nhiều bạn hay bốc nhầm cả số $2$ dưới mẫu đưa lên tử thành $(2x)^{-3/4}$ (sai!).`,
                pitfallToAvoid: tex`$2 + \frac{1}{2} = \frac{5}{2}$, đừng nhân nhầm $2 \cdot \frac{1}{2} = 1$!`
              }
            },
            {
              stepIndex: 4,
              title: tex`Chia hai lũy thừa ở cụm đầu và đưa $x^{3/4}$ từ mẫu lên tử thành mũ âm`,
              actionTag: tex`Trừ số mũ & Đưa lên tử`,
              latex: tex`f(x) = \hlT{x^{\frac{5}{2} - \frac{1}{3}}} - \frac{5}{2} \cdot \hlR{x^{-\frac{3}{4}}} + 1`,
              transitionLabel: tex`x^{5/2} / x^{1/3} = x^{5/2 - 1/3} và 1/x^{3/4} = x^{-3/4}`,
              explanation: tex`Ở cụm đầu: chia cùng cơ số lấy mũ tử trừ mũ mẫu $x^{\frac{5}{2} - \frac{1}{3}}$. Ở cụm thứ hai: áp dụng chiều ngược $\frac{1}{a^\alpha} = a^{-\alpha}$ đưa $\frac{1}{x^{3/4}}$ lên tử thành $x^{-3/4}$.`,
              narrationText: tex`Bước 4: Ở cụm đầu, chia hai lũy thừa cùng cơ số ta lấy mũ 5 phần 2 trừ đi 1 phần 3. Ở cụm thứ hai, đưa 1 phần x mũ 3 phần 4 từ mẫu lên tử bằng cách đổi dấu số mũ thành x mũ âm 3 phần 4.`,
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-zero-neg-frac',
                  role: 'primary',
                  whyUsed: tex`Áp dụng quy tắc số mũ âm $\frac{1}{a^\alpha} = a^{-\alpha}$.`,
                  mappings: [
                    { symbolLatex: tex`\frac{1}{a^\alpha}`, expressionLatex: tex`\frac{1}{x^{3/4}} = x^{-3/4}`, note: tex`Đổi tầng đổi dấu số mũ` }
                  ]
                },
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: tex`Chia cùng cơ số $\frac{x^{5/2}}{x^{1/3}} = x^{5/2 - 1/3}$.`,
                  mappings: [
                    { symbolLatex: tex`m - n`, expressionLatex: tex`\frac{5}{2} - \frac{1}{3}`, note: tex`Cần quy đồng mẫu chung $6$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mọi biến $x$ đều đã bước hết lên trên tử số!`,
                whyThisStep: tex`Dạng $k \cdot x^\alpha$ là dạng chuẩn duy nhất dùng được trực tiếp bảng đạo hàm $(x^\alpha)' = \alpha x^{\alpha-1}$ và nguyên hàm $\int x^\alpha dx = \frac{x^{\alpha+1}}{\alpha+1}$.`,
                pitfallToAvoid: tex`Khi đưa $x^{3/4}$ lên tử thành $x^{-3/4}$, dấu trừ đằng trước hệ số $-\frac{5}{2}$ giữ nguyên không đổi!`
              }
            },
            {
              stepIndex: 5,
              title: tex`Quy đồng mẫu số chung bằng $6$ trên số mũ $\dfrac{5}{2} - \dfrac{1}{3}$`,
              actionTag: tex`Quy đồng trên số mũ`,
              latex: tex`f(x) = x^{\hlT{\frac{5 \cdot 3 - 1 \cdot 2}{6}}} - \frac{5}{2} x^{-\frac{3}{4}} + 1`,
              transitionLabel: tex`5/2 - 1/3 = (15 - 2)/6`,
              explanation: tex`Quy đồng hiệu hai phân số $\frac{5}{2} - \frac{1}{3}$ với mẫu chung $2 \cdot 3 = 6$: $\frac{5 \cdot 3 - 1 \cdot 2}{6} = \frac{15 - 2}{6}$.`,
              narrationText: tex`Bước 5: Quy đồng phép trừ phân số trên số mũ đầu tiên với mẫu số chung là 6: lấy 5 nhân 3 trừ 1 nhân 2 tất cả chia 6.`,
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: tex`Áp dụng $\frac{a}{b} - \frac{c}{d} = \frac{ad - bc}{bd}$ trên số mũ.`,
                  mappings: [
                    { symbolLatex: tex`\frac{ad - bc}{bd}`, expressionLatex: tex`\frac{15 - 2}{6}`, note: tex`Hiệu hai phân số mũ` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Phép trừ hai phân số khác mẫu nằm trên số mũ.`,
                whyThisStep: tex`Tách riêng bước quy đồng giúp không nhẩm sai tử số $15 - 2 = 13$.`,
                pitfallToAvoid: tex`Đừng lấy tử trừ tử, mẫu trừ mẫu ($\frac{5-1}{2-3}$ là sai nặng!).`
              }
            },
            {
              stepIndex: 6,
              title: tex`Hoàn tất kết quả dạng tổng lũy thừa chuẩn`,
              actionTag: tex`Kết luận`,
              latex: tex`f(x) = \hlR{x^{\frac{13}{6}} - \frac{5}{2} x^{-\frac{3}{4}} + 1}`,
              transitionLabel: tex`15 - 2 = 13 -> x^{13/6}`,
              explanation: tex`Tính $15 - 2 = 13$, ta được đáp án chuẩn chỉnh $f(x) = x^{\frac{13}{6}} - \frac{5}{2} x^{-\frac{3}{4}} + 1$. Từ dòng này nếu đề yêu cầu đạo hàm hay nguyên hàm thì chỉ mất đúng 1 dòng nữa là xong!`,
              narrationText: tex`Bước 6: Thu gọn 15 trừ 2 bằng 13, ta được biểu thức chuẩn cuối cùng là x mũ 13 phần 6, trừ 5 phần 2 nhân x mũ âm 3 phần 4, cộng 1.`,
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-zero-neg-frac',
                  role: 'primary',
                  whyUsed: tex`Biểu diễn hoàn chỉnh mọi căn thức và nghịch đảo dưới dạng lũy thừa hữu tỉ.`,
                  mappings: [
                    { symbolLatex: tex`\alpha_1,\; \alpha_2`, expressionLatex: tex`\frac{13}{6},\; -\frac{3}{4}`, note: tex`Hai số mũ hữu tỉ chuẩn` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mỗi hạng tử đều có dạng gọn $c \cdot x^\alpha$.`,
                whyThisStep: tex`Biến một biểu thức nhìn cực kỳ đáng sợ ban đầu thành đa thức lũy thừa hiền lành.`,
                pitfallToAvoid: tex`Giữ nguyên phân số tối giản $\frac{13}{6}$ trên mũ, không đổi ra số thập phân làm tròn $2.17$!`
              }
            }
          ]
        },
        {
          id: 'ex-pow-znf-2',
          difficulty: 'de',
          title: tex`Tính nhẩm giá trị số học của lũy thừa mũ phân số âm và mũ $0$`,
          problemStatement: tex`Không dùng máy tính bỏ túi, hãy tính giá trị chính xác của biểu thức số sau:`,
          problemLatex: tex`V = \left(\frac{8}{27}\right)^{-\frac{2}{3}} + 16^{\frac{3}{4}} - (-2026)^0`,
          goalSummary: tex`Lật nghịch đảo phân số $\frac{8}{27}$ để khử dấu trừ ở số mũ $-\frac{2}{3}$, đổi các cơ số $8, 27, 16$ về lũy thừa $2^3, 3^3, 2^4$ để triệt tiêu mẫu số của mũ phân số, rồi cộng trừ kết quả.`,
          finalAnswerLatex: tex`V = \frac{37}{4}`,
          steps: [
            {
              stepIndex: 1,
              title: tex`Khử dấu âm trên số mũ $-\dfrac{2}{3}$ bằng cách lộn ngược phân số cơ số`,
              actionTag: tex`Nghịch đảo khử mũ âm`,
              latex: tex`V = \hlR{\left(\frac{27}{8}\right)^{\frac{2}{3}}} + 16^{\frac{3}{4}} - \hlT{(-2026)^0}`,
              transitionLabel: tex`Đề bài -> Áp dụng (a/b)^{-k} = (b/a)^k`,
              explanation: tex`Áp dụng biến thể $\left(\frac{a}{b}\right)^{-\alpha} = \left(\frac{b}{a}\right)^{+\alpha}$: lật $\frac{8}{27}$ thành $\frac{27}{8}$ thì dấu trừ ở số mũ $-\frac{2}{3}$ biến mất ngay lập tức thành $+\frac{2}{3}$!`,
              narrationText: tex`Bước 1: Để làm mất dấu trừ trên số mũ âm 2 phần 3, ta lật nghịch đảo cơ số 8 phần 27 thành 27 phần 8 tất cả mũ dương 2 phần 3.`,
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-zero-neg-frac',
                  role: 'primary',
                  whyUsed: tex`Áp dụng $\left(\frac{a}{b}\right)^{-\alpha} = \left(\frac{b}{a}\right)^\alpha$.`,
                  mappings: [
                    { symbolLatex: tex`\frac{a}{b},\; -\alpha`, expressionLatex: tex`\frac{8}{27},\; -\frac{2}{3}`, note: tex`Lật cơ số đổi dấu mũ` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Một phân số mang số mũ âm $\left(\frac{a}{b}\right)^{-k}$.`,
                whyThisStep: tex`Lật phân số cơ số ngay bước đầu tiên giúp ta thoát khỏi phân số tầng $\frac{1}{(8/27)^{2/3}}$.`,
                pitfallToAvoid: tex`Chỉ lật cơ số $\frac{8}{27} \to \frac{27}{8}$, **TUYỆT ĐỐI KHÔNG lật số mũ** $\frac{2}{3}$ thành $\frac{3}{2}$ nhé!`
              }
            },
            {
              stepIndex: 2,
              title: tex`Xử lý lũy thừa mũ $0$: $(-2026)^0 = 1$`,
              actionTag: tex`Áp dụng a^0 = 1`,
              latex: tex`V = \left(\frac{27}{8}\right)^{\frac{2}{3}} + 16^{\frac{3}{4}} - \hlR{1}`,
              transitionLabel: tex`(-2026 != 0) => (-2026)^0 = 1`,
              explanation: tex`Vì cơ số $-2026 \neq 0$ và cả dấu âm nằm trong ngoặc có mũ $0$ ở ngoài nên $(-2026)^0 = 1$. Dấu trừ phép tính đứng trước ngoặc vẫn giữ nguyên nên thành $- 1$.`,
              narrationText: tex`Bước 2: Vì âm 2026 khác 0 nên mở ngoặc âm 2026 đóng ngoặc mũ 0 bằng dương 1. Giữ nguyên dấu trừ của phép tính phía trước ta có trừ 1.`,
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-zero-neg-frac',
                  role: 'primary',
                  whyUsed: tex`Áp dụng $a^0 = 1$ với mọi $a \neq 0$ (kể cả khi $a$ là số âm!).`,
                  mappings: [
                    { symbolLatex: tex`a`, expressionLatex: tex`-2026 \neq 0`, note: tex`$(-2026)^0 = +1$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Một số khổng lồ bất kỳ khác $0$ nhưng đội mũ $0$ trên đầu.`,
                whyThisStep: tex`Đề thi rất hay cho các số năm như $(-2026)^0$ để hù dọa; thực chất nó chỉ là số $1$!`,
                pitfallToAvoid: tex`Đừng thấy hai dấu trừ ở $-(-2026)^0$ rồi đổi thành $+1$ trước khi tính mũ $0$! Tính lũy thừa $(-2026)^0 = 1$ trước, rồi dấu trừ ngoài giữ nguyên là $-1$.`
              }
            },
            {
              stepIndex: 3,
              title: tex`Viết các cơ số $27, 8, 16$ thành lũy thừa khớp với mẫu của số mũ phân số`,
              actionTag: tex`Đổi cơ số về lũy thừa`,
              latex: tex`V = \left[\hlR{\left(\frac{3}{2}\right)^3}\right]^{\frac{2}{3}} + \hlR{(2^4)}^{\frac{3}{4}} - 1`,
              transitionLabel: tex`27/8 = (3/2)^3 và 16 = 2^4`,
              explanation: tex`Mẹo nhìn mẫu của số mũ để đoán bậc cơ số: số mũ đầu có mẫu là **$3$**, quả nhiên $27 = 3^3, 8 = 2^3 \implies \frac{27}{8} = \left(\frac{3}{2}\right)^3$! Số mũ thứ hai có mẫu là **$4$**, quả nhiên $16 = 2^4$!`,
              narrationText: tex`Bước 3: Đổi các cơ số về lũy thừa có bậc khớp với mẫu của số mũ: 27 phần 8 viết thành 3 phần 2 tất cả mũ 3; số 16 viết thành 2 mũ 4.`,
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: tex`Viết $\frac{3^3}{2^3} = \left(\frac{3}{2}\right)^3$ và $16 = 2^4$.`,
                  mappings: [
                    { symbolLatex: tex`\frac{27}{8}`, expressionLatex: tex`\left(\frac{3}{2}\right)^3`, note: tex`Mũ $3$ khớp mẫu $\frac{2}{3}$` },
                    { symbolLatex: tex`16`, expressionLatex: tex`2^4`, note: tex`Mũ $4$ khớp mẫu $\frac{3}{4}$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mẫu số của mũ phân số là $3$ và $4$ chính là "mật mã" gợi ý đổi cơ số về mũ $3$ và mũ $4$!`,
                whyThisStep: tex`Khi bậc cơ số trùng với mẫu số của mũ phân số, phép nhân hai số mũ sẽ triệt tiêu sạch phân số!`,
                pitfallToAvoid: tex`Nếu đổi $16 = 4^2$ cũng được, nhưng đổi thẳng $16 = 2^4$ sẽ gạch gọn số $4$ trong một bước.`
              }
            },
            {
              stepIndex: 4,
              title: tex`Áp dụng $(a^m)^k = a^{m \cdot k}$ để rút gọn chéo các số mũ phân số`,
              actionTag: tex`Nhân triệt tiêu số mũ`,
              latex: tex`V = \left(\frac{3}{2}\right)^{\hlC{3} \cdot \frac{2}{\hlC{3}}} + 2^{\hlC{4} \cdot \frac{3}{\hlC{4}}} - 1 = \hlR{\left(\frac{3}{2}\right)^2 + 2^3} - 1`,
              transitionLabel: tex`3 . (2/3) = 2 và 4 . (3/4) = 3`,
              explanation: tex`Nhân hai tầng số mũ: $3 \cdot \frac{2}{3} = 2$, và $4 \cdot \frac{3}{4} = 3$. Biểu thức chỉ còn lũy thừa số nguyên dương quen thuộc!`,
              narrationText: tex`Bước 4: Nhân hai tầng số mũ và rút gọn chéo: 3 nhân 2 phần 3 còn mũ 2; 4 nhân 3 phần 4 còn mũ 3. Ta thu được 3 phần 2 tất cả bình phương cộng 2 mũ 3 trừ 1.`,
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: tex`Áp dụng $(a^m)^k = a^{m \cdot k}$.`,
                  mappings: [
                    { symbolLatex: tex`3 \cdot \frac{2}{3}`, expressionLatex: tex`2`, note: tex`Mũ nguyên dương` },
                    { symbolLatex: tex`4 \cdot \frac{3}{4}`, expressionLatex: tex`3`, note: tex`Mũ nguyên dương` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mọi số mũ phân số phức tạp đã biến mất hoàn toàn.`,
                whyThisStep: tex`Không cần đụng tới dấu căn vẫn tính nhẩm siêu nhanh lũy thừa hữu tỉ.`,
                pitfallToAvoid: tex`$\left(\frac{3}{2}\right)^2$ phải bình phương cả tử $3^2$ lẫn mẫu $2^2$.`
              }
            },
            {
              stepIndex: 5,
              title: tex`Tính các lũy thừa số nguyên dương và thu gọn phần nguyên`,
              actionTag: tex`Tính lũy thừa nguyên`,
              latex: tex`V = \hlR{\frac{9}{4}} + \hlR{8} - 1 = \frac{9}{4} + \hlA{7}`,
              transitionLabel: tex`(3/2)^2 = 9/4 và 2^3 - 1 = 8 - 1 = 7`,
              explanation: tex`Ta có $\left(\frac{3}{2}\right)^2 = \frac{3^2}{2^2} = \frac{9}{4}$, và $2^3 = 8$. Thu gọn hai số nguyên trước: $8 - 1 = 7$.`,
              narrationText: tex`Bước 5: Tính các lũy thừa: 3 phần 2 bình phương bằng 9 phần 4; 2 mũ 3 bằng 8. Lấy 8 trừ 1 bằng 7 trước cho gọn.`,
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: tex`Áp dụng $\left(\frac{a}{b}\right)^2 = \frac{a^2}{b^2}$.`,
                  mappings: [
                    { symbolLatex: tex`(3/2)^2`, expressionLatex: tex`9/4`, note: tex`Phân số dương` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Có một phân số $\frac{9}{4}$ cộng với hai số nguyên $+ 8 - 1$.`,
                whyThisStep: tex`Gộp các số nguyên $8 - 1 = 7$ trước khi quy đồng với $\frac{9}{4}$ giúp đỡ tốn công quy đồng $3$ số.`,
                pitfallToAvoid: tex`Đừng quên bình phương mẫu số $2^2 = 4$ (nhiều bạn viết $\frac{9}{2}$ là sai!).`
              }
            },
            {
              stepIndex: 6,
              title: tex`Quy đồng cộng phân số với số nguyên để hoàn tất`,
              actionTag: tex`Quy đồng & Kết luận`,
              latex: tex`V = \frac{9 + \hlT{7 \cdot 4}}{4} = \frac{9 + 28}{4} = \hlR{\frac{37}{4}}`,
              transitionLabel: tex`9/4 + 7 = (9 + 28)/4 = 37/4`,
              explanation: tex`Quy đồng $\frac{9}{4} + 7 = \frac{9 + 7 \cdot 4}{4} = \frac{9 + 28}{4} = \frac{37}{4}$.`,
              narrationText: tex`Bước 6: Quy đồng 9 phần 4 cộng 7 bằng 9 cộng 28 tất cả phần 4, thu được đáp số chính xác cuối cùng là 37 phần 4.`,
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: tex`Áp dụng $\frac{a}{b} + k = \frac{a + kb}{b}$.`,
                  mappings: [
                    { symbolLatex: tex`9 + 7 \cdot 4`, expressionLatex: tex`37`, note: tex`Tử số kết quả` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$37$ là số nguyên tố không chia hết cho $2$, nên $\frac{37}{4}$ đã tối giản.`,
                whyThisStep: tex`Trong Toán đại học luôn ưu tiên để đáp số dạng phân số tối giản $\frac{37}{4}$ hơn là $9.25$.`,
                pitfallToAvoid: tex`$9 + 28 = 37$, kiểm tra phép cộng đơn vị $9 + 8 = 17$.`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'q-pow-znf-1',
          question: tex`Với $x > 0$, biểu thức $\dfrac{3}{\sqrt[5]{x^2}}$ khi chuyển sang dạng lũy thừa có số mũ âm là:`,
          options: [
            tex`3 x^{-\frac{5}{2}}`,
            tex`3 x^{-\frac{2}{5}}`,
            tex`(3x)^{-\frac{2}{5}}`,
            tex`-3 x^{\frac{2}{5}}`
          ],
          correctIndex: 1,
          explanation: tex`Theo quy tắc "tử là mũ trong, mẫu là bậc căn ngoài", ta có $\sqrt[5]{x^2} = x^{2/5}$. Đưa $x^{2/5}$ từ mẫu lên tử đổi dấu số mũ (giữ nguyên hệ số $3$ trên tử) được $3 x^{-2/5}$.`
        },
        {
          id: 'q-pow-znf-2',
          question: tex`Giá trị của biểu thức $9^{-\frac{3}{2}}$ bằng:`,
          options: [
            tex`-27`,
            tex`-\frac{1}{27}`,
            tex`\frac{1}{27}`,
            tex`\frac{1}{81}`
          ],
          correctIndex: 2,
          explanation: tex`Viết $9 = 3^2$, khi đó $9^{-3/2} = (3^2)^{-3/2} = 3^{2 \cdot (-3/2)} = 3^{-3} = \frac{1}{3^3} = \frac{1}{27}$ (mũ âm cho nghịch đảo dương, không phải số âm!).`
        }
      ]
    },

    // =========================================================================
    // 3. pre-rad-nth-rules
    // =========================================================================
    {
      id: 'pre-rad-nth-rules',
      kind: 'prerequisite',
      courseId: 'prereq',
      chapterId: 'prereq-ch3-powers-logs',
      order: 3,
      title: tex`Phép toán căn bậc $n$ & Hằng đẳng thức khai căn chẵn $\sqrt{A^2} = |A|$`,
      shortTitle: tex`Căn bậc $n$ & $\sqrt{A^2} = |A|$`,
      level: 'trung-binh',
      gradeOrigin: tex`Toán Lớp 9 & Lớp 11 — Căn bậc hai, Căn bậc ba & Căn bậc n`,
      formulaLatex: tex`\sqrt{A^2} = |A|, \qquad \sqrt[2k]{A^{2k}} = |A|, \qquad \sqrt[2k+1]{A^{2k+1}} = A, \qquad \sqrt[n]{A \cdot B} = \sqrt[n]{A}\cdot\sqrt[n]{B}, \qquad \sqrt[n]{\frac{A}{B}} = \frac{\sqrt[n]{A}}{\sqrt[n]{B}}`,
      conditionsLatex: tex`\text{Căn bậc chẵn } 2k \text{ đòi hỏi biểu thức dưới căn } \ge 0 \text{ (tách tích/thương đòi hỏi } A \ge 0, B > 0\text{)}; \text{ căn bậc lẻ } 2k+1 \text{ xác định } \forall A \in \R`,
      plainLanguage: tex`Sự khác biệt sống còn giữa **CĂN BẬC CHẴN** ($\sqrt{\cdot}, \sqrt[4]{\cdot}$) và **CĂN BẬC LẺ** ($\sqrt[3]{\cdot}, \sqrt[5]{\cdot}$): Căn bậc lẻ vô cùng dễ tính — nhận cả số âm ($\sqrt[3]{-8} = -2$) và khai căn mũ lẻ ra thẳng chính nó ($\sqrt[3]{A^3} = A$). Ngược lại, **căn bậc chẵn KHÔNG BAO GIỜ ÂM**, nên khi bạn rút một bình phương ra khỏi căn bậc hai, **BẮT BUỘC phải mặc áo giáp GIÁ TRỊ TUYỆT ĐỐI**: **$\sqrt{A^2} = |A|$** (chứ không được viết thẳng bằng $A$ khi chưa biết $A$ âm hay dương!). Đặc biệt cực kỳ hay gặp khi đưa $x^2$ ra khỏi căn ở bài tính giới hạn $x \to -\infty$: **$\sqrt{x^2} = |x| = -x$ khi $x < 0$**!`,
      miniExampleLatex: tex`\sqrt{(-5)^2} = |-5| = 5, \qquad \sqrt[3]{(-5)^3} = -5, \qquad \text{khi } x < 0:\; \sqrt{x^2(4 + \frac{1}{x})} = |x|\sqrt{4 + \frac{1}{x}} = -x\sqrt{4 + \frac{1}{x}}`,
      miniExampleNote: tex`Bẫy lớn nhất Giải tích 1: khi $x \to -\infty$ ($x < 0$), rút $x^2$ ra ngoài căn bậc hai phải thành $|x| = -x$, không phải $+x$!`,
      variants: [
        {
          title: tex`Đưa thừa số ra ngoài và vào trong dấu căn bậc hai`,
          latex: tex`\sqrt{A^2 \cdot B} = |A|\sqrt{B} = \begin{cases} A\sqrt{B} & (A \ge 0) \\ -A\sqrt{B} & (A < 0) \end{cases} \quad (B \ge 0)`,
          note: tex`Ví dụ tách số để rút gọn căn: $\sqrt{50} = \sqrt{25 \cdot 2} = 5\sqrt{2}$; $\sqrt{12} = \sqrt{4 \cdot 3} = 2\sqrt{3}$.`
        },
        {
          title: tex`Căn lồng căn $\sqrt[m]{\sqrt[n]{A}}$ và rút gọn đồng thời bậc căn với số mũ`,
          latex: tex`\sqrt[m]{\sqrt[n]{A}} = \sqrt[m \cdot n]{A}, \qquad \sqrt[n \cdot p]{A^{m \cdot p}} = \sqrt[n]{A^m} \quad (A > 0)`,
          note: tex`Ví dụ $\sqrt{\sqrt[3]{x}} = \sqrt[2 \cdot 3]{x} = \sqrt[6]{x}$ (bản chất là $(x^{1/3})^{1/2} = x^{1/6}$).`
        }
      ],
      patternRecognition: [
        tex`Tính giới hạn tại âm vô cực chứa căn bậc chẵn kiểu $\lim_{x \to -\infty} \frac{\sqrt{4x^2 + 3x}}{x - 1}$ hoặc tìm tiệm cận ngang khi $x \to -\infty$ (Giải tích 1 Chương 1 & Chương 4).`,
        tex`Dưới dấu căn bậc hai là một tam thức bậc hai thu gọn được thành hằng đẳng thức bình phương đúng $\sqrt{a^2 \pm 2ab + b^2} = \sqrt{(a \pm b)^2} = |a \pm b|$ (hay gặp khi tính độ dài cung đường cong $\int \sqrt{1 + [y'(x)]^2}\,dx$!).`,
        tex`Đổi biến lượng giác tích phân $\sqrt{a^2 - x^2}$ với $x = a\sin t \implies \sqrt{a^2\cos^2 t} = |a\cos t|$.`
      ],
      patternKeywords: [
        'can bac n', 'hang dang thuc can bac hai', 'sqrt(A^2) = |A|',
        'dua thua so ra ngoai dau can', 'x -> -vo cung', 'can bac ba', 'khai can chan'
      ],
      examTips: [
        tex`Đóng khung câu thần chú chống mất điểm giới hạn & tiệm cận ngang: **Hễ đề có $\sqrt{a x^2 + \dots}$ mà $x \to -\infty$ (tức $x < 0$), lúc đặt $x^2$ ra khỏi căn BẮT BUỘC viết 2 bước: $\sqrt{x^2(\dots)} = |x|\sqrt{\dots} = -x\sqrt{\dots}$**! Ai nhảy bước viết thẳng $x\sqrt{\dots}$ chắc chắn sai dấu đáp án!`,
        tex`Gặp căn số học lớn như $\sqrt{75}, \sqrt{48}$, hãy chia số đó cho các số chính phương $4, 9, 16, 25, 36\dots$ để đưa nhân tử ra ngoài căn: $\sqrt{75} - \sqrt{48} = \sqrt{25 \cdot 3} - \sqrt{16 \cdot 3} = 5\sqrt{3} - 4\sqrt{3} = \sqrt{3}$.`
      ],
      classicMistakes: [
        tex`Khai căn từng số hạng qua phép cộng/trừ (lỗi kinh hoàng nhất mọi thời đại): viết sai $\sqrt{a^2 + b^2} = a + b$ hoặc $\sqrt{x^2 + 9} = x + 3$! Hãy thử $a = 3, b = 4$: $\sqrt{3^2 + 4^2} = \sqrt{25} = 5 \neq 3 + 4 = 7$! **Căn thức CHỈ tách được qua phép NHÂN và CHIA, TUYỆT ĐỐI KHÔNG tách qua cộng/trừ!**`,
        tex`Bỏ quên dấu trị tuyệt đối: viết $\sqrt{(2 - \sqrt{7})^2} = 2 - \sqrt{7}$ (sai vì $\sqrt{7} > \sqrt{4} = 2$ nên $2 - \sqrt{7} < 0$ âm, trong khi căn bậc hai phải dương: $|2 - \sqrt{7}| = \sqrt{7} - 2$!).`
      ],
      prerequisiteIds: ['pre-alg-abs-value', 'pre-id-square-sum', 'pre-id-square-diff', 'pre-pow-zero-neg-frac'],
      relatedFormulaIds: ['pre-rad-conjugate', 'pre-lim-infinity-rules'],
      workedExamples: [
        {
          id: 'ex-rad-nth-1',
          difficulty: 'trung-binh',
          title: tex`Rút $x^2$ ra khỏi căn bậc hai trên miền $x < 0$ (kỹ thuật cốt lõi tính $\lim_{x \to -\infty}$)`,
          problemStatement: tex`Cho $x < 0$. Hãy đưa thừa số $x^2$ ra ngoài dấu căn bậc hai và rút gọn phân thức sau về dạng không còn trị tuyệt đối:`,
          problemLatex: tex`Q(x) = \frac{\sqrt{9x^2 - 4x}}{2x - 1} \quad (\text{với } x < 0)`,
          goalSummary: tex`Đặt $x^2$ làm nhân tử chung ở bên trong căn, tách căn của tích $\sqrt{x^2} \cdot \sqrt{9 - \frac{4}{x}}$, áp dụng $\sqrt{x^2} = |x| = -x$ (vì $x < 0$), rồi chia cả tử và mẫu cho $x$ để khử $x$ ngoài căn.`,
          finalAnswerLatex: tex`Q(x) = \frac{-\sqrt{9 - \dfrac{4}{x}}}{2 - \dfrac{1}{x}}`,
          steps: [
            {
              stepIndex: 1,
              title: tex`Đặt bậc cao nhất $x^2$ làm nhân tử chung ở BÊN TRONG dấu căn`,
              actionTag: tex`Đặt x^2 trong căn`,
              latex: tex`Q(x) = \frac{\sqrt{\hlR{x^2}\left(\hlT{9 - \frac{4x}{x^2}}\right)}}{2x - 1} = \frac{\sqrt{x^2\left(9 - \dfrac{4}{x}\right)}}{2x - 1}`,
              transitionLabel: tex`Đề bài (x < 0) -> Đặt x^2 ra ngoài ở trong căn`,
              explanation: tex`Với $x < 0 \implies x \neq 0$, bên trong căn ta đặt $x^2$ làm nhân tử chung: $9x^2 - 4x = x^2\left(9 - \frac{4x}{x^2}\right) = x^2\left(9 - \frac{4}{x}\right)$. (Lưu ý: khi $x < 0$ thì $-\frac{4}{x} > 0$ nên $9 - \frac{4}{x} > 9 > 0$ luôn dương!).`,
              narrationText: tex`Bước 1: Bên trong dấu căn bậc hai, ta đặt bậc cao nhất là x bình phương làm nhân tử chung, bên trong ngoặc còn lại 9 trừ đi 4 phần x.`,
              durationMs: 4700,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: tex`Đặt $x^2$ làm nhân tử chung: $9x^2 - 4x = x^2\left(9 - \frac{4}{x}\right)$.`,
                  mappings: [
                    { symbolLatex: tex`A`, expressionLatex: tex`x^2`, note: tex`Nhân tử bình phương cần đưa ra khỏi căn` },
                    { symbolLatex: tex`B - C`, expressionLatex: tex`9 - \frac{4}{x}`, note: tex`Luôn dương khi $x < 0$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dưới căn là tổng/hiệu $9x^2 - 4x$ không được phép khai căn từng số hạng!`,
                whyThisStep: tex`Phải đặt nhân tử chung để biến tổng/hiệu thành **PHÉP NHÂN** $x^2 \cdot (\dots)$ thì mới tách căn được.`,
                pitfallToAvoid: tex`Nhớ chia hạng tử thứ hai $-4x$ cho $x^2$ để còn $-\frac{4}{x}$.`
              }
            },
            {
              stepIndex: 2,
              title: tex`Tách căn bậc hai của một tích thành tích hai căn bậc hai`,
              actionTag: tex`Tách căn của tích`,
              latex: tex`Q(x) = \frac{\hlR{\sqrt{x^2}} \cdot \hlA{\sqrt{9 - \dfrac{4}{x}}}}{2x - 1}`,
              transitionLabel: tex`Áp dụng căn(U . V) = căn(U) . căn(V) với U, V > 0`,
              explanation: tex`Vì cả $x^2 > 0$ và $9 - \frac{4}{x} > 0$ (do $x < 0$), ta áp dụng hợp lệ $\sqrt{U \cdot V} = \sqrt{U} \cdot \sqrt{V}$ để tách riêng $\sqrt{x^2}$.`,
              narrationText: tex`Bước 2: Vì cả hai nhân tử trong căn đều dương khi x âm, ta tách căn của một tích thành tích của căn x bình phương nhân với căn của 9 trừ 4 phần x.`,
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-rad-nth-rules',
                  role: 'primary',
                  whyUsed: tex`Áp dụng $\sqrt{U \cdot V} = \sqrt{U}\cdot\sqrt{V}$ với $U = x^2 > 0, V = 9 - \frac{4}{x} > 0$.`,
                  mappings: [
                    { symbolLatex: tex`U`, expressionLatex: tex`x^2`, note: tex`Thừa số thứ nhất` },
                    { symbolLatex: tex`V`, expressionLatex: tex`9 - \frac{4}{x}`, note: tex`Thừa số thứ hai` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dưới căn đã là tích của hai biểu thức không âm.`,
                whyThisStep: tex`Tách riêng $\sqrt{x^2}$ để xử lý hằng đẳng thức trị tuyệt đối thật cẩn trọng.`,
                pitfallToAvoid: tex`Số $9$ vẫn nằm trong $\sqrt{9 - \frac{4}{x}}$, đừng vội rút $9$ ra thành $3$ khi chưa đặt $9$ làm nhân tử chung!`
              }
            },
            {
              stepIndex: 3,
              title: tex`Áp dụng hằng đẳng thức sống còn $\sqrt{x^2} = |x|$`,
              actionTag: tex`Khai căn ra |x|`,
              latex: tex`Q(x) = \frac{\hlR{|x|} \cdot \sqrt{9 - \dfrac{4}{x}}}{2x - 1}`,
              transitionLabel: tex`Áp dụng căn(x^2) = |x|`,
              explanation: tex`Căn bậc hai của một bình phương bằng **giá trị tuyệt đối**: $\sqrt{x^2} = |x|$. Tuyệt đối không nhảy qua bước viết $|x|$ này!`,
              narrationText: tex`Bước 3: Áp dụng hằng đẳng thức căn bậc hai của x bình phương bằng giá trị tuyệt đối của x.`,
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-rad-nth-rules',
                  role: 'primary',
                  whyUsed: tex`Áp dụng trực tiếp $\sqrt{A^2} = |A|$ với $A = x$.`,
                  mappings: [
                    { symbolLatex: tex`\sqrt{A^2}`, expressionLatex: tex`\sqrt{x^2} = |x|`, note: tex`Bắt buộc có trị tuyệt đối` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cấu trúc căn bậc chẵn $\sqrt{x^2}$ khi $x$ có thể âm.`,
                whyThisStep: tex`Bức tường chắn $|x|$ chính là thứ cứu bạn khỏi mất điểm 100% bài giới hạn $x \to -\infty$!`,
                pitfallToAvoid: tex`Viết thẳng $\sqrt{x^2} = x$ khi $x < 0$ là vô lý vì vế trái dương mà vế phải âm!`
              }
            },
            {
              stepIndex: 4,
              title: tex`Phá trị tuyệt đối trên miền $x < 0$: thay $|x| = -x$`,
              actionTag: tex`Phá |x| = -x (do x < 0)`,
              latex: tex`Q(x) = \frac{\hlR{(-x)} \cdot \sqrt{9 - \dfrac{4}{x}}}{2x - 1}`,
              transitionLabel: tex`Vì đề bài cho x < 0 nên |x| = -x`,
              explanation: tex`Theo định nghĩa giá trị tuyệt đối, vì đề bài xét trên miền **$x < 0$** (số âm), nên $|x| = -x$ (lúc này $-x > 0$ là số dương!).`,
              narrationText: tex`Bước 4: Vì đề bài cho x nhỏ hơn 0 là số âm, nên khi phá dấu giá trị tuyệt đối ta bắt buộc phải thêm dấu trừ: trị tuyệt đối của x bằng âm x.`,
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-abs-value',
                  role: 'prerequisite',
                  whyUsed: tex`Áp dụng $|A| = -A$ khi $A < 0$.`,
                  mappings: [
                    { symbolLatex: tex`|x| \;(x < 0)`, expressionLatex: tex`-x`, note: tex`Xuất hiện dấu trừ quyết định` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Điều kiện miền $x < 0$ (hoặc $x \to -\infty$).`,
                whyThisStep: tex`Giải phóng dấu giá trị tuyệt đối để có thể rút gọn $x$ với mẫu số.`,
                pitfallToAvoid: tex`Nếu đề cho $x > 0$ (hay $x \to +\infty$) thì $|x| = +x$; nhưng $x < 0$ thì bắt buộc là $-x$!`
              }
            },
            {
              stepIndex: 5,
              title: tex`Đặt $x$ làm nhân tử chung ở mẫu số $2x - 1$`,
              actionTag: tex`Đặt x ở mẫu số`,
              latex: tex`Q(x) = \frac{-x \sqrt{9 - \dfrac{4}{x}}}{\hlR{x\left(2 - \dfrac{1}{x}\right)}}`,
              transitionLabel: tex`2x - 1 = x(2 - 1/x)`,
              explanation: tex`Dưới mẫu $2x - 1$, ta cũng đặt $x$ ra ngoài làm nhân tử chung: $2x - 1 = x\left(2 - \frac{1}{x}\right)$ để tạo cặp nhân tử $x$ với tử số.`,
              narrationText: tex`Bước 5: Ở dưới mẫu số 2 x trừ 1, ta cũng đặt x ra ngoài làm nhân tử chung, bên trong ngoặc còn lại 2 trừ 1 phần x.`,
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: tex`Đặt $x$ ra khỏi $2x - 1 = x\left(2 - \frac{1}{x}\right)$.`,
                  mappings: [
                    { symbolLatex: tex`2x - 1`, expressionLatex: tex`x\left(2 - \frac{1}{x}\right)`, note: tex`Làm lộ thừa số $x$ dưới mẫu` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Trên tử có thừa số $-x$, dưới mẫu có đa thức bậc nhất $2x - 1$.`,
                whyThisStep: tex`Đưa cả tử và mẫu về dạng tích có chung thừa số $x$.`,
                pitfallToAvoid: tex`Nhớ chia số $-1$ cho $x$ thành $-\frac{1}{x}$ (đừng viết nhầm $x(2 - 1)$!).`
              }
            },
            {
              stepIndex: 6,
              title: tex`Triệt tiêu nhân tử chung $x \neq 0$ ở cả tử và mẫu`,
              actionTag: tex`Rút gọn x & Kết luận`,
              latex: tex`Q(x) = \frac{-\hlC{x} \sqrt{9 - \dfrac{4}{x}}}{\hlC{x}\left(2 - \dfrac{1}{x}\right)} = \hlR{\frac{-\sqrt{9 - \dfrac{4}{x}}}{2 - \dfrac{1}{x}}}`,
              transitionLabel: tex`Rút gọn x != 0 (giữ nguyên dấu trừ trên tử!)`,
              explanation: tex`Vì $x < 0 \implies x \neq 0$, ta gạch bỏ thừa số $x$ ở tử và mẫu (chú ý dấu trừ của $-x$ vẫn ở lại trên tử!), thu được $Q(x) = \frac{-\sqrt{9 - 4/x}}{2 - 1/x}$. (Nhờ vậy khi cho $x \to -\infty$, các cụm $\frac{4}{x}, \frac{1}{x} \to 0$ cho ngay giới hạn bằng $-\frac{\sqrt{9}}{2} = -\frac{3}{2}$!).`,
              narrationText: tex`Bước 6: Rút gọn nhân tử chung x khác 0 ở cả tử số và mẫu số, giữ lại dấu trừ ở trên tử. Ta được kết quả cuối cùng là trừ căn bậc hai của 9 trừ 4 phần x, tất cả chia cho 2 trừ 1 phần x.`,
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: tex`Rút gọn nhân tử chung $x \neq 0$ của tử và mẫu.`,
                  mappings: [
                    { symbolLatex: tex`k`, expressionLatex: tex`x \neq 0`, note: tex`Khử bậc gây vô định $\infty/\infty$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dấu trừ trên tử số $-\sqrt{\dots}$ chính là kết quả sống còn của bước $|x| = -x$!`,
                whyThisStep: tex`Nếu làm bài này thành thạo, bạn sẽ ăn trọn điểm mọi câu tìm tiệm cận ngang và giới hạn vô cực chứa căn ở Giải tích 1.`,
                pitfallToAvoid: tex`Khi gạch chữ $x$ trong $-x$, chỉ chữ $x$ mất đi còn dấu $-$ vẫn giữ nguyên (tức $-1 \cdot \sqrt{\dots}$).`
              }
            }
          ]
        },
        {
          id: 'ex-rad-nth-2',
          difficulty: 'de',
          title: tex`Khai căn biểu thức bình phương hằng đẳng thức & căn bậc ba số âm`,
          problemStatement: tex`Rút gọn biểu thức số chứa căn bậc hai và căn bậc ba sau mà không dùng máy tính:`,
          problemLatex: tex`M = \sqrt{(2 - \sqrt{5})^2} + \sqrt[3]{(-3)^3} + \sqrt{20}`,
          goalSummary: tex`Dùng $\sqrt{A^2} = |A|$ và so sánh $2$ với $\sqrt{5}$ để phá trị tuyệt đối đúng dấu, dùng $\sqrt[3]{B^3} = B$ cho căn bậc lẻ, và tách $20 = 4 \cdot 5$ để đưa thừa số ra ngoài dấu căn.`,
          finalAnswerLatex: tex`M = 3\sqrt{5} - 5`,
          steps: [
            {
              stepIndex: 1,
              title: tex`Áp dụng $\sqrt{A^2} = |A|$ cho căn bậc hai (chẵn) và $\sqrt[3]{B^3} = B$ cho căn bậc ba (lẻ)`,
              actionTag: tex`Phân biệt căn chẵn & lẻ`,
              latex: tex`M = \hlR{|2 - \sqrt{5}|} + \hlR{(-3)} + \hlT{\sqrt{20}}`,
              transitionLabel: tex`Đề bài -> Căn chẵn có |.|, căn lẻ giữ nguyên dấu`,
              explanation: tex`Ở hạng tử đầu: căn bậc $2$ (chẵn) nên $\sqrt{(2 - \sqrt{5})^2} = |2 - \sqrt{5}|$. Ở hạng tử thứ hai: căn bậc $3$ (lẻ) không có trị tuyệt đối nên $\sqrt[3]{(-3)^3} = -3$ giữ nguyên dấu âm!`,
              narrationText: tex`Bước 1: Khai căn hai hạng tử đầu: căn bậc hai chẵn của 2 trừ căn 5 tất cả bình phương phải ra giá trị tuyệt đối của 2 trừ căn 5; còn căn bậc ba lẻ của âm 3 mũ 3 ra thẳng âm 3.`,
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-rad-nth-rules',
                  role: 'primary',
                  whyUsed: tex`Áp dụng đồng thời $\sqrt{A^2} = |A|$ và $\sqrt[3]{B^3} = B$.`,
                  mappings: [
                    { symbolLatex: tex`\sqrt{A^2}`, expressionLatex: tex`|2 - \sqrt{5}|`, note: tex`Bậc 2 chẵn $\to$ có $| \cdot |$` },
                    { symbolLatex: tex`\sqrt[3]{B^3}`, expressionLatex: tex`-3`, note: tex`Bậc 3 lẻ $\to$ giữ nguyên dấu` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đặt cạnh nhau căn bậc $2$ và căn bậc $3$ để thấy rõ sự trái ngược chẵn - lẻ.`,
                whyThisStep: tex`Tránh hai lỗi ngược nhau: bỏ quên $| \cdot |$ ở căn bậc 2, hoặc gắn nhầm $| \cdot |$ vào căn bậc 3!`,
                pitfallToAvoid: tex`$\sqrt[3]{(-3)^3} = -3$, đừng lấy trị tuyệt đối thành $+3$!`
              }
            },
            {
              stepIndex: 2,
              title: tex`So sánh $2$ với $\sqrt{5}$ để xét dấu biểu thức trong trị tuyệt đối`,
              actionTag: tex`So sánh 2 = căn(4) < căn(5)`,
              latex: tex`\text{Vì } 2 = \hlA{\sqrt{4} < \sqrt{5}} \implies \hlT{2 - \sqrt{5} < 0}`,
              transitionLabel: tex`Đưa số 2 vào căn để so sánh với căn 5`,
              explanation: tex`Muốn biết $2 - \sqrt{5}$ dương hay âm mà không cần bấm máy, ta viết $2 = \sqrt{2^2} = \sqrt{4}$. Vì $4 < 5$ nên $\sqrt{4} < \sqrt{5}$, suy ra số bé trừ số lớn $2 - \sqrt{5} < 0$ (mang dấu **ÂM**!).`,
              narrationText: tex`Bước 2: Để xét dấu của 2 trừ căn 5, ta đổi số 2 thành căn 4. Vì căn 4 nhỏ hơn căn 5 nên 2 trừ căn 5 nhỏ hơn 0, tức là biểu thức mang dấu âm.`,
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-rad-nth-rules',
                  role: 'primary',
                  whyUsed: tex`Viết $2 = \sqrt{4}$ để so sánh hai căn bậc hai cùng bậc.`,
                  mappings: [
                    { symbolLatex: tex`2`, expressionLatex: tex`\sqrt{4}`, note: tex`$\sqrt{4} < \sqrt{5} \implies 2 - \sqrt{5} < 0$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`So sánh một số nguyên dương $k$ với $\sqrt{m}$: chỉ cần so sánh $k^2$ với $m$!`,
                whyThisStep: tex`Chứng minh chắc chắn lõi bên trong trị tuyệt đối bị âm.`,
                pitfallToAvoid: tex`Ai không so sánh mà bỏ thẳng $|2 - \sqrt{5}| = 2 - \sqrt{5}$ là sai dấu ngay!`
              }
            },
            {
              stepIndex: 3,
              title: tex`Phá dấu trị tuyệt đối $|2 - \sqrt{5}|$ bằng cách đặt dấu trừ (đảo chiều hiệu)`,
              actionTag: tex`Phá trị tuyệt đối`,
              latex: tex`M = \hlR{-(2 - \sqrt{5})} - 3 + \sqrt{20} = \hlR{\sqrt{5} - 2} - 3 + \sqrt{20}`,
              transitionLabel: tex`|2 - căn 5| = -(2 - căn 5) = căn 5 - 2`,
              explanation: tex`Vì $2 - \sqrt{5} < 0$ nên $|2 - \sqrt{5}| = -(2 - \sqrt{5}) = -2 + \sqrt{5} = \sqrt{5} - 2$ (lấy số lớn $\sqrt{5}$ trừ số bé $2$ thì luôn dương!). Đồng thời $+(-3) = -3$.`,
              narrationText: tex`Bước 3: Vì 2 trừ căn 5 âm nên trị tuyệt đối của nó bằng trừ mở ngoặc 2 trừ căn 5 đóng ngoặc, đảo lại thành căn 5 trừ 2. Cộng với âm 3 viết gọn là trừ 3.`,
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-abs-value',
                  role: 'prerequisite',
                  whyUsed: tex`Áp dụng $|a - b| = b - a$ khi $a < b$.`,
                  mappings: [
                    { symbolLatex: tex`|2 - \sqrt{5}|`, expressionLatex: tex`\sqrt{5} - 2`, note: tex`Lấy số lớn trừ số bé` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mẹo siêu nhanh cho hiệu hai số $|a - b|$: cứ lấy **(Số lớn) trừ (Số bé)** là xong!`,
                whyThisStep: tex`Tháo bỏ hoàn toàn ký hiệu trị tuyệt đối.`,
                pitfallToAvoid: tex`Nhớ đổi dấu cả hai: $2 \to -2$ và $-\sqrt{5} \to +\sqrt{5}$.`
              }
            },
            {
              stepIndex: 4,
              title: tex`Tách số $20 = 4 \cdot 5$ để đưa thừa số chính phương ra ngoài căn $\sqrt{20}$`,
              actionTag: tex`Đưa thừa số ra khỏi căn`,
              latex: tex`M = \sqrt{5} - 2 - 3 + \hlT{\sqrt{4 \cdot 5}} = \sqrt{5} - 2 - 3 + \hlR{2\sqrt{5}}`,
              transitionLabel: tex`căn(20) = căn(4 . 5) = căn(4) . căn(5) = 2 căn(5)`,
              explanation: tex`Tách $20$ thành tích có chứa số chính phương lớn nhất là $4$: $\sqrt{20} = \sqrt{4 \cdot 5} = \sqrt{4} \cdot \sqrt{5} = 2\sqrt{5}$.`,
              narrationText: tex`Bước 4: Rút gọn căn 20 bằng cách tách 20 thành 4 nhân 5. Đưa thừa số chính phương 4 ra ngoài dấu căn bậc hai được 2 căn 5.`,
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'pre-rad-nth-rules',
                  role: 'primary',
                  whyUsed: tex`Áp dụng $\sqrt{A^2 \cdot B} = |A|\sqrt{B}$ với $A = 2 > 0, B = 5$.`,
                  mappings: [
                    { symbolLatex: tex`\sqrt{2^2 \cdot 5}`, expressionLatex: tex`2\sqrt{5}`, note: tex`Đưa về căn đồng dạng $\sqrt{5}$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đằng trước đang có $\sqrt{5}$, gợi ý tách $20 = 4 \times 5$ để cùng xuất hiện $\sqrt{5}$!`,
                whyThisStep: tex`Hai căn thức chỉ cộng trừ được với nhau khi có phần căn giống hệt nhau (căn đồng dạng).`,
                pitfallToAvoid: tex`Tách $20 = 2 \cdot 10$ sẽ không khai căn được số nào; phải tách có số chính phương $4$.`
              }
            },
            {
              stepIndex: 5,
              title: tex`Gom nhóm các căn thức đồng dạng $\sqrt{5}$ và các số nguyên`,
              actionTag: tex`Gom đồng dạng`,
              latex: tex`M = \hlT{(\sqrt{5} + 2\sqrt{5})} + \hlA{(-2 - 3)}`,
              transitionLabel: tex`Nhóm căn 5 với căn 5, số với số`,
              explanation: tex`Gom hai hạng tử chứa $\sqrt{5}$ là $1\sqrt{5} + 2\sqrt{5}$ vào một nhóm, và hai số nguyên âm $-2 - 3$ vào một nhóm.`,
              narrationText: tex`Bước 5: Gom các hạng tử cùng loại: nhóm 1 căn 5 cộng 2 căn 5 lại với nhau, và nhóm âm 2 trừ 3 lại với nhau.`,
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: tex`Giao hoán các hạng tử mang theo dấu đứng trước chúng.`,
                  mappings: [
                    { symbolLatex: tex`\sqrt{5} + 2\sqrt{5}`, expressionLatex: tex`(1 + 2)\sqrt{5}`, note: tex`Nhóm vô tỉ` },
                    { symbolLatex: tex`-2 - 3`, expressionLatex: tex`-(2 + 3)`, note: tex`Nhóm nguyên` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$\sqrt{5}$ đóng vai trò y hệt như một biến $x$: $x + 2x = 3x$.`,
                whyThisStep: tex`Thu gọn phần vô tỉ riêng và phần hữu tỉ riêng.`,
                pitfallToAvoid: tex`$\sqrt{5}$ đứng một mình có hệ số là $1$ ($1\sqrt{5}$).`
              }
            },
            {
              stepIndex: 6,
              title: tex`Thu gọn từng nhóm và kết luận`,
              actionTag: tex`Kết luận`,
              latex: tex`M = (1 + 2)\sqrt{5} - (2 + 3) = \hlR{3\sqrt{5} - 5}`,
              transitionLabel: tex`1 + 2 = 3 và -2 - 3 = -5`,
              explanation: tex`Ta có $(1 + 2)\sqrt{5} = 3\sqrt{5}$ và $-2 - 3 = -5$. Vậy kết quả rút gọn chính xác là $M = 3\sqrt{5} - 5$.`,
              narrationText: tex`Bước 6: Cộng hệ số của căn 5 được 3 căn 5, và gộp âm 2 trừ 3 thành trừ 5. Kết quả rút gọn cuối cùng là 3 căn 5 trừ 5.`,
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: tex`Đặt nhân tử chung $\sqrt{5}$ ra ngoài: $(1 + 2)\sqrt{5} = 3\sqrt{5}$.`,
                  mappings: [
                    { symbolLatex: tex`(1 + 2)\sqrt{5}`, expressionLatex: tex`3\sqrt{5}`, note: tex`Cộng hệ số, giữ nguyên căn` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$3\sqrt{5}$ (số vô tỉ) và $-5$ (số hữu tỉ) không thể cộng trừ gộp thêm nữa.`,
                whyThisStep: tex`Đưa đáp số về dạng chuẩn $a\sqrt{b} + c$.`,
                pitfallToAvoid: tex`Khi cộng $\sqrt{5} + 2\sqrt{5}$ không được cộng ruột căn thành $2\sqrt{10}$!`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'q-rad-nth-1',
          question: tex`Với $x < 2$, biểu thức $\sqrt{x^2 - 4x + 4}$ rút gọn bằng:`,
          options: [
            tex`x - 2`,
            tex`2 - x`,
            tex`x + 2`,
            tex`-(x + 2)`
          ],
          correctIndex: 1,
          explanation: tex`Nhận diện hằng đẳng thức dưới căn: $\sqrt{x^2 - 4x + 4} = \sqrt{(x - 2)^2} = |x - 2|$. Vì đề cho $x < 2 \implies x - 2 < 0$ (âm), nên $|x - 2| = -(x - 2) = 2 - x$.`
        },
        {
          id: 'q-rad-nth-2',
          question: tex`Trong các phép biến đổi căn thức dưới đây (với $a > 0, b > 0$), phép biến đổi nào bị SAI?`,
          options: [
            tex`\sqrt{9a^2 b} = 3a\sqrt{b}`,
            tex`\sqrt{\frac{a}{16b^2}} = \frac{\sqrt{a}}{4b}`,
            tex`\sqrt{a^2 + 16} = a + 4`,
            tex`\sqrt[3]{-8a^3} = -2a`
          ],
          correctIndex: 2,
          explanation: tex`$\sqrt{a^2 + 16}$ là căn bậc hai của một **TỔNG**, tuyệt đối không được khai căn từng số hạng thành $a + 4$! (Ba đáp án còn lại đều là tích, thương và căn bậc ba hợp lệ).`
        }
      ]
    },

    // =========================================================================
    // 4. pre-rad-conjugate
    // =========================================================================
    {
      id: 'pre-rad-conjugate',
      kind: 'prerequisite',
      courseId: 'prereq',
      chapterId: 'prereq-ch3-powers-logs',
      order: 4,
      title: tex`Nhân lượng liên hợp bậc hai ($\sqrt{A} \mp \sqrt{B}$) và bậc ba ($\sqrt[3]{A} \mp \sqrt[3]{B}$)`,
      shortTitle: tex`Nhân lượng liên hợp căn bậc 2 & 3`,
      level: 'nang-cao',
      gradeOrigin: tex`Toán Lớp 9 & Lớp 11 — Trục căn thức & Khử dạng vô định chứa căn`,
      formulaLatex: tex`\begin{aligned} \sqrt{A} - \sqrt{B} &= \frac{A - B}{\sqrt{A} + \sqrt{B}}, \qquad & \sqrt{A} + \sqrt{B} &= \frac{A - B}{\sqrt{A} - \sqrt{B}} \\ \sqrt[3]{A} \mp \sqrt[3]{B} &= \frac{A \mp B}{\sqrt[3]{A^2} \pm \sqrt[3]{AB} + \sqrt[3]{B^2}} && \end{aligned}`,
      conditionsLatex: tex`A \ge 0,\; B \ge 0 \text{ (với căn bậc 2)}; \quad \text{mẫu thức lượng liên hợp } \neq 0`,
      plainLanguage: tex`**Nhân lượng liên hợp** là tuyệt kỹ "mượn hằng đẳng thức để phá tan dấu căn"! Khi gặp hiệu hai căn bậc hai $\sqrt{A} - \sqrt{B}$ không trừ trực tiếp được (nhất là dạng vô định $\frac{0}{0}$ hoặc $\infty - \infty$), ta **nhân cả tử và mẫu với biểu thức trái dấu $\sqrt{A} + \sqrt{B}$**: lập tức hiệu hai bình phương $(\sqrt{A})^2 - (\sqrt{B})^2$ biến nó thành **$A - B$ sạch bóng dấu căn**! Tương tự với **căn bậc ba $\sqrt[3]{A} - \sqrt[3]{B}$**, vì phải mũ $3$ mới mất căn bậc ba nên ta nhân và chia với **"bình phương thiếu" $\sqrt[3]{A^2} + \sqrt[3]{AB} + \sqrt[3]{B^2}$** để thu được $(\sqrt[3]{A})^3 - (\sqrt[3]{B})^3 = A - B$!`,
      miniExampleLatex: tex`\frac{1}{\sqrt{5} - \sqrt{3}} = \frac{\sqrt{5} + \sqrt{3}}{(\sqrt{5})^2 - (\sqrt{3})^2} = \frac{\sqrt{5} + \sqrt{3}}{5 - 3} = \frac{\sqrt{5} + \sqrt{3}}{2}`,
      miniExampleNote: tex`Nhân cả tử và mẫu với lượng liên hợp $\sqrt{5} + \sqrt{3}$ để trục sạch căn ở mẫu số thành $5 - 3 = 2$.`,
      variants: [
        {
          title: tex`Một căn bậc hai đi kèm một biểu thức không căn: $\sqrt{A} - k$ hoặc $k - \sqrt{A}$`,
          latex: tex`\sqrt{A} - k = \frac{A - k^2}{\sqrt{A} + k}, \qquad k - \sqrt{A} = \frac{k^2 - A}{k + \sqrt{A}}`,
          note: tex`Cực kỳ cẩn thận: số $k$ không có căn nên khi nhân liên hợp phải **BÌNH PHƯƠNG thành $k^2$** (ví dụ $\sqrt{x + 9} - 3 = \frac{(x + 9) - 3^2}{\sqrt{x + 9} + 3} = \frac{x}{\sqrt{x + 9} + 3}$, đừng viết nhầm $x + 9 - 3$!).`
        },
        {
          title: tex`Một căn bậc ba đi kèm một biểu thức không căn: $\sqrt[3]{A} - k$ và $\sqrt[3]{A} + k$`,
          latex: tex`\sqrt[3]{A} - k = \frac{A - k^3}{\sqrt[3]{A^2} + k\sqrt[3]{A} + k^2}, \qquad \sqrt[3]{A} + k = \frac{A + k^3}{\sqrt[3]{A^2} - k\sqrt[3]{A} + k^2}`,
          note: tex`Số $k$ không có căn bậc ba thì trên tử phải **LẬP PHƯƠNG thành $k^3$**! (Ví dụ $\sqrt[3]{x + 8} - 2 = \frac{(x + 8) - 2^3}{\sqrt[3]{(x+8)^2} + 2\sqrt[3]{x+8} + 4}$).`
        }
      ],
      patternRecognition: [
        tex`Tính giới hạn dạng vô định $\frac{0}{0}$ có chứa hiệu căn thức kiểu $\lim_{x \to 0} \frac{\sqrt{1 + 2x} - 1}{x}$ hoặc $\lim_{x \to 1} \frac{\sqrt[3]{x + 7} - 2}{x - 1}$ (Giải tích 1 Chương 1).`,
        tex`Tính giới hạn dãy số hoặc hàm số dạng vô định **$\infty - \infty$** chứa căn kiểu $\lim_{n \to \infty} (\sqrt{n^2 + 3n} - n)$ hoặc $\lim_{n \to \infty} (\sqrt[3]{n^3 + n^2} - n)$!`,
        tex`Trục căn thức ở mẫu số để rút gọn phân số hoặc tính tích phân kiểu $\int \frac{dx}{\sqrt{x + 1} + \sqrt{x}} = \int (\sqrt{x + 1} - \sqrt{x})\,dx$.`
      ],
      patternKeywords: [
        'nhan luong lien hop', 'lien hop bac 2', 'lien hop bac 3',
        'truc can thuc o mau', 'vo cung tru vo cung', '0/0 chua can', 'sqrt(A) - sqrt(B)'
      ],
      examTips: [
        tex`**Mẹo siêu tốc phòng thi cho liên hợp bậc 3 trong bài Giới hạn $\lim_{x \to x_0}$**: Khi liên hợp cho $\sqrt[3]{A} - k$ tại điểm $x \to x_0$ mà tại đó $\sqrt[3]{A(x_0)} = k$, thì cả **3 số hạng dưới mẫu bình phương thiếu $\sqrt[3]{A^2} + k\sqrt[3]{A} + k^2$ đều tiến về cùng một giá trị $k^2$**, nên mẫu liên hợp luôn tiến về đúng **$3k^2$**! (Tương tự mẫu liên hợp bậc 2 $\sqrt{A} + k$ luôn tiến về **$2k$**!).`,
        tex`Khi sau dấu trừ là cả một biểu thức $B$ có nhiều số hạng, ví dụ $\sqrt{x^2 + 4x} - \sqrt{x^2 - 2x + 1}$, trên tử sau liên hợp **BẮT BUỘC đóng ngoặc tròn quanh $B$**: $(x^2 + 4x) - (x^2 - 2x + 1)$ để không chết vì quên đổi dấu!`
      ],
      classicMistakes: [
        tex`Quên bình phương (hoặc lập phương) hạng tử không mang dấu căn: từ $\sqrt{x + 4} - 2$ nhân liên hợp viết thành $\frac{(x + 4) - 2}{\sqrt{x + 4} + 2}$ (sai nặng! Số $2$ không có căn nên bình phương phải thành $2^2 = 4$, tử số là $x + 4 - 4 = x$).`,
        tex`Chỉ nhân lượng liên hợp vào tử mà quên nhân xuống mẫu (tự ý làm thay đổi giá trị biểu thức!): nhớ nguyên tắc bất di bất dịch **nhân trên tử cụm gì thì bắt buộc phải chia dưới mẫu đúng cụm đó**!`
      ],
      prerequisiteIds: ['pre-arith-sign-add', 'pre-arith-frac-common', 'pre-id-diff-squares', 'pre-id-sum-diff-cubes', 'pre-rad-nth-rules'],
      relatedFormulaIds: ['pre-lim-infinity-rules', 'pre-lim-infinitesimals-basic'],
      workedExamples: [
        {
          id: 'ex-rad-conj-1',
          difficulty: 'trung-binh',
          title: tex`Nhân lượng liên hợp bậc hai khử nhân tử gây vô định $0/0$`,
          problemStatement: tex`Với $x \ge -3$ và $x \neq 1$, hãy trục căn thức trên tử bằng lượng liên hợp để rút gọn phân thức (dạng bài $\lim_{x \to 1}$):`,
          problemLatex: tex`L_2(x) = \frac{\sqrt{x + 3} - 2}{x^2 - 1}`,
          goalSummary: tex`Nhân cả tử và mẫu với lượng liên hợp $\sqrt{x + 3} + 2$, áp dụng $(u - v)(u + v) = u^2 - v^2$ trên tử (nhớ bình phương $2^2 = 4$!), phân tích mẫu $x^2 - 1 = (x - 1)(x + 1)$ rồi triệt tiêu nhân tử $(x - 1)$.`,
          finalAnswerLatex: tex`L_2(x) = \frac{1}{(x + 1)(\sqrt{x + 3} + 2)}`,
          steps: [
            {
              stepIndex: 1,
              title: tex`Nhận diện hiệu chứa căn bậc hai trên tử và xác định lượng liên hợp`,
              actionTag: tex`Tìm lượng liên hợp`,
              latex: tex`L_2(x) = \frac{\hlT{\sqrt{x + 3} - 2}}{x^2 - 1} \quad \longrightarrow \quad \text{Liên hợp: } \hlA{\sqrt{x + 3} + 2}`,
              transitionLabel: tex`Đề bài xuất phát (thay x = 1 ra 0/0)`,
              explanation: tex`Nếu thay $x = 1$ vào đề bài ta gặp $\frac{\sqrt{4} - 2}{1 - 1} = \frac{0}{0}$. Trên tử là hiệu $\sqrt{A} - k$ với $A = x + 3$ và $k = 2$, nên lượng liên hợp trái dấu của nó là $\sqrt{x + 3} + 2$ (luôn dương $\ge 2 > 0$ với mọi $x \ge -3$).`,
              narrationText: tex`Bước 1: Tử số có hiệu căn bậc hai của x cộng 3 trừ đi 2. Ta xác định lượng liên hợp trái dấu cần nhân thêm vào cả tử và mẫu là căn bậc hai của x cộng 3 cộng với 2.`,
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-rad-conjugate',
                  role: 'primary',
                  whyUsed: tex`Xác định lượng liên hợp $\sqrt{A} + k$ cho hiệu $\sqrt{A} - k$.`,
                  mappings: [
                    { symbolLatex: tex`\sqrt{A}`, expressionLatex: tex`\sqrt{x + 3}`, note: tex`Hạng tử chứa căn` },
                    { symbolLatex: tex`k`, expressionLatex: tex`2`, note: tex`Hạng tử không căn` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tại $x = 1$ cả tử lẫn mẫu đều bằng $0$, trên tử có $\sqrt{\dots} - 2$.`,
                whyThisStep: tex`Nhân liên hợp sẽ phá dấu căn trên tử để làm lộ ra nhân tử $(x - 1)$ đang ẩn nấp.`,
                pitfallToAvoid: tex`Kiểm tra lượng liên hợp $\sqrt{x + 3} + 2 \ge 2 \neq 0$ nên nhân cả tử và mẫu với nó hoàn toàn tương đương.`
              }
            },
            {
              stepIndex: 2,
              title: tex`Nhân đồng thời cả TỬ và MẪU với lượng liên hợp $(\sqrt{x + 3} + 2)$`,
              actionTag: tex`Nhân tử & mẫu cho liên hợp`,
              latex: tex`L_2(x) = \frac{(\sqrt{x + 3} - 2) \cdot \hlR{(\sqrt{x + 3} + 2)}}{(x^2 - 1) \cdot \hlR{(\sqrt{x + 3} + 2)}}`,
              transitionLabel: tex`Nhân cả trên và dưới cho (căn(x+3) + 2)`,
              explanation: tex`Theo tính chất cơ bản của phân thức, nhân trên tử với $(\sqrt{x + 3} + 2)$ thì dưới mẫu cũng phải nhân với đúng $(\sqrt{x + 3} + 2)$ (nhớ bọc ngoặc tròn cho cả hai!).`,
              narrationText: tex`Bước 2: Nhân đồng thời cả tử số và mẫu số với lượng liên hợp mở ngoặc căn bậc hai của x cộng 3 cộng 2 đóng ngoặc.`,
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: tex`Áp dụng $\frac{P}{Q} = \frac{P \cdot M}{Q \cdot M}$ với $M = \sqrt{x + 3} + 2 \neq 0$.`,
                  mappings: [
                    { symbolLatex: tex`M`, expressionLatex: tex`\sqrt{x + 3} + 2`, note: tex`Nhân đồng thời tử và mẫu` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tử số đã tạo thành cặp $(u - v)(u + v)$ hoàn hảo!`,
                whyThisStep: tex`Viết tường minh bước nhân này giúp bạn không bao giờ quên đặt lượng liên hợp ở dưới mẫu.`,
                pitfallToAvoid: tex`Dưới mẫu **để nguyên dạng tích**, tuyệt đối không nhân phân phối $(x^2 - 1)$ vào $(\sqrt{x+3} + 2)$!`
              }
            },
            {
              stepIndex: 3,
              title: tex`Áp dụng hiệu hai bình phương $(u - v)(u + v) = u^2 - v^2$ trên tử số`,
              actionTag: tex`Hiệu hai bình phương ở tử`,
              latex: tex`L_2(x) = \frac{\hlR{(\sqrt{x + 3})^2 - 2^2}}{(x^2 - 1)(\sqrt{x + 3} + 2)}`,
              transitionLabel: tex`(u - v)(u + v) = u^2 - v^2`,
              explanation: tex`Trên tử: $(\sqrt{x + 3} - 2)(\sqrt{x + 3} + 2) = (\sqrt{x + 3})^2 - 2^2$. Chú ý số $2$ không có căn nên bình phương lên là $2^2$!`,
              narrationText: tex`Bước 3: Áp dụng hằng đẳng thức hiệu hai bình phương trên tử số, ta được căn của x cộng 3 tất cả bình phương, trừ đi 2 bình phương.`,
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'pre-id-diff-squares',
                  role: 'prerequisite',
                  whyUsed: tex`Áp dụng $(u - v)(u + v) = u^2 - v^2$ với $u = \sqrt{x + 3}, v = 2$.`,
                  mappings: [
                    { symbolLatex: tex`u^2`, expressionLatex: tex`(\sqrt{x + 3})^2`, note: tex`Sắp mất dấu căn` },
                    { symbolLatex: tex`v^2`, expressionLatex: tex`2^2`, note: tex`Phải bình phương số $2$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dấu căn bậc hai gặp mũ $2$ sẽ bị tiêu diệt!`,
                whyThisStep: tex`Tách riêng bước viết $2^2$ để nhắc nhở não không bao giờ viết nhầm thành $- 2$.`,
                pitfallToAvoid: tex`Nhớ: $(\sqrt{A})^2 = A$ (với $A \ge 0$), còn $k$ không căn thì thành $k^2$.`
              }
            },
            {
              stepIndex: 4,
              title: tex`Phá căn trên tử và phân tích $x^2 - 1$ dưới mẫu thành nhân tử`,
              actionTag: tex`Phá căn tử & Tách mẫu`,
              latex: tex`L_2(x) = \frac{\hlR{(x + 3) - 4}}{\hlA{(x - 1)(x + 1)}(\sqrt{x + 3} + 2)}`,
              transitionLabel: tex`(căn(x+3))^2 = x + 3, 2^2 = 4 và x^2 - 1 = (x-1)(x+1)`,
              explanation: tex`Trên tử: với $x \ge -3$, $(\sqrt{x + 3})^2 = x + 3$ và $2^2 = 4$. Dưới mẫu: dùng hiệu hai bình phương tách $x^2 - 1 = x^2 - 1^2 = (x - 1)(x + 1)$.`,
              narrationText: tex`Bước 4: Trên tử số, bình phương làm mất dấu căn còn x cộng 3 trừ đi 4. Dưới mẫu số, ta tách x bình phương trừ 1 thành tích x trừ 1 nhân x cộng 1.`,
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-rad-conjugate',
                  role: 'primary',
                  whyUsed: tex`Hoàn tất khử căn trên tử $(\sqrt{A})^2 - k^2 = A - k^2$.`,
                  mappings: [
                    { symbolLatex: tex`A - k^2`, expressionLatex: tex`(x + 3) - 4`, note: tex`Sạch bóng căn ở tử` }
                  ]
                },
                {
                  formulaId: 'pre-id-diff-squares',
                  role: 'prerequisite',
                  whyUsed: tex`Phân tích mẫu $x^2 - 1^2 = (x - 1)(x + 1)$.`,
                  mappings: [
                    { symbolLatex: tex`x^2 - 1^2`, expressionLatex: tex`(x - 1)(x + 1)`, note: tex`Lộ ra nhân tử $(x - 1)$ ở mẫu` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Trên tử $(x + 3) - 4$ sắp biến thành đúng $(x - 1)$ khớp khít với mẫu số!`,
                whyThisStep: tex`Nếu sau khi liên hợp và thu gọn mà trên tử KHÔNG xuất hiện nhân tử $(x - 1)$ thì 100% bạn đã tính nhầm ở đâu đó!`,
                pitfallToAvoid: tex`Đừng quên ngoặc $(x + 1)$ đi kèm $(x - 1)$ ở dưới mẫu.`
              }
            },
            {
              stepIndex: 5,
              title: tex`Thu gọn tử số $x + 3 - 4 = x - 1$`,
              actionTag: tex`Thu gọn tử số`,
              latex: tex`L_2(x) = \frac{\hlR{x - 1}}{(x - 1)(x + 1)(\sqrt{x + 3} + 2)}`,
              transitionLabel: tex`3 - 4 = -1 -> tử bằng x - 1`,
              explanation: tex`Thu gọn hằng số trên tử: $+3 - 4 = -1$, vậy tử số bằng $x - 1$.`,
              narrationText: tex`Bước 5: Thu gọn tử số: 3 trừ 4 bằng âm 1, tử số trở thành x trừ 1.`,
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: tex`Tính $3 - 4 = -1$.`,
                  mappings: [
                    { symbolLatex: tex`x + 3 - 4`, expressionLatex: tex`x - 1`, note: tex`Lộ nguyên hình thủ phạm gây $0/0$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Nhân tử $(x - 1)$ đã hiện nguyên hình ở cả tử và mẫu.`,
                whyThisStep: tex`Sẵn sàng triệt tiêu nhân tử gây vô định.`,
                pitfallToAvoid: tex`Khi gạch hết $(x - 1)$ trên tử thì trên tử còn lại số **$1$** (vì $x - 1 = (x - 1) \cdot 1$).`
              }
            },
            {
              stepIndex: 6,
              title: tex`Triệt tiêu nhân tử chung $(x - 1)$ và kết luận`,
              actionTag: tex`Khử (x - 1) & Kết luận`,
              latex: tex`L_2(x) = \frac{\hlC{(x - 1)} \cdot 1}{\hlC{(x - 1)}(x + 1)(\sqrt{x + 3} + 2)} = \hlR{\frac{1}{(x + 1)(\sqrt{x + 3} + 2)}}`,
              transitionLabel: tex`Rút gọn (x - 1) != 0`,
              explanation: tex`Vì $x \neq 1 \implies x - 1 \neq 0$, ta gạch bỏ $(x - 1)$ ở tử và mẫu, thu được $L_2(x) = \frac{1}{(x + 1)(\sqrt{x + 3} + 2)}$. (Nếu tính $\lim_{x \to 1} L_2(x)$, giờ chỉ việc thay $x = 1$ vào ra ngay $\frac{1}{(1 + 1)(\sqrt{4} + 2)} = \frac{1}{2 \cdot 4} = \frac{1}{8}$!).`,
              narrationText: tex`Bước 6: Rút gọn nhân tử chung x trừ 1 khác 0 ở tử và mẫu, trên tử còn lại số 1. Kết quả rút gọn cuối cùng là 1 chia cho tích của x cộng 1 nhân với căn của x cộng 3 cộng 2.`,
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: tex`Rút gọn thừa số chung khác $0$: $\frac{k \cdot 1}{k \cdot B} = \frac{1}{B}$.`,
                  mappings: [
                    { symbolLatex: tex`k`, expressionLatex: tex`x - 1 \neq 0`, note: tex`Khử hoàn toàn dạng vô định $0/0$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tại sao lúc nãy căn ở TỬ bất tiện mà giờ căn chạy xuống MẪU lại tốt? Vì ở tử là $\sqrt{4} - 2 = 0$ (vô định), còn xuống mẫu thành $\sqrt{4} + 2 = 4 \neq 0$ (hằng số dương ngon lành)!`,
                whyThisStep: tex`Hiểu được ý nghĩa này bạn sẽ không bao giờ thắc mắc "sao trục căn ở tử lại đẩy căn xuống mẫu".`,
                pitfallToAvoid: tex`Trên tử gạch hết còn số $1$, đừng bỏ trống tử số hoặc đẩy mẫu nhảy lên tử!`
              }
            }
          ]
        },
        {
          id: 'ex-rad-conj-2',
          difficulty: 'kho',
          title: tex`Nhân lượng liên hợp BẬC BA khử dạng vô định (mẫu chuẩn Giải tích 1)`,
          problemStatement: tex`Với mọi $x \neq 0$, hãy dùng lượng liên hợp bậc ba để khử căn trên tử và rút gọn biểu thức (dạng bài $\lim_{x \to 0}$):`,
          problemLatex: tex`L_3(x) = \frac{\sqrt[3]{1 + 3x} - 1}{x}`,
          goalSummary: tex`Xác định $u = \sqrt[3]{1 + 3x}$ và $v = 1$, nhân cả tử và mẫu với "bình phương thiếu" $u^2 + uv + v^2$, áp dụng $(u - v)(u^2 + uv + v^2) = u^3 - v^3$ trên tử để phá căn bậc ba, rồi rút gọn $x$ với mẫu.`,
          finalAnswerLatex: tex`L_3(x) = \frac{3}{\sqrt[3]{(1 + 3x)^2} + \sqrt[3]{1 + 3x} + 1}`,
          steps: [
            {
              stepIndex: 1,
              title: tex`Đặt tên $u = \sqrt[3]{1 + 3x}$ và $v = 1$ để thiết lập lượng liên hợp bậc ba`,
              actionTag: tex`Xác định u, v bậc 3`,
              latex: tex`L_3(x) = \frac{\hlT{\sqrt[3]{1 + 3x}} - \hlA{1}}{x} \quad \left(\text{dạng } \frac{u - v}{x} \text{ với } u = \sqrt[3]{1 + 3x},\; v = 1\right)`,
              transitionLabel: tex`Đề bài xuất phát (x != 0)`,
              explanation: tex`Tử số có chứa **căn bậc ba** $\sqrt[3]{1 + 3x} - 1$. Nếu nhân với $\sqrt[3]{1 + 3x} + 1$ (bậc 2) sẽ KHÔNG mất được căn bậc ba! Ta phải dùng hằng đẳng thức hiệu hai lập phương $u^3 - v^3 = (u - v)(u^2 + uv + v^2)$.`,
              narrationText: tex`Bước 1: Tử số chứa hiệu căn bậc ba của 1 cộng 3 x trừ đi 1. Ta đặt u bằng căn bậc ba của 1 cộng 3 x và v bằng 1 để chuẩn bị dùng hằng đẳng thức hiệu hai lập phương.`,
              durationMs: 4700,
              formulaRefs: [
                {
                  formulaId: 'pre-rad-conjugate',
                  role: 'primary',
                  whyUsed: tex`Nhận diện cấu trúc căn bậc ba $\sqrt[3]{A} - k$ cần liên hợp bậc 3.`,
                  mappings: [
                    { symbolLatex: tex`u = \sqrt[3]{A}`, expressionLatex: tex`\sqrt[3]{1 + 3x}`, note: tex`Cần mũ $3$ mới mất căn` },
                    { symbolLatex: tex`v = k`, expressionLatex: tex`1`, note: tex`Hằng số đi kèm` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Chỉ số $3$ nhỏ nằm trên gờ dấu căn $\sqrt[3]{\dots}$.`,
                whyThisStep: tex`Căn bậc $3$ thì bắt buộc phải đi đôi với hằng đẳng thức bậc $3$!`,
                pitfallToAvoid: tex`Sai lầm phổ biến nhất của sinh viên mất gốc: thấy $\sqrt[3]{A} - 1$ vẫn quen tay nhân với $\sqrt[3]{A} + 1$ — nhân xong bình phương lên vẫn còn nguyên căn bậc ba!`
              }
            },
            {
              stepIndex: 2,
              title: tex`Xây dựng biểu thức liên hợp "bình phương thiếu" $u^2 + uv + v^2$`,
              actionTag: tex`Lập bình phương thiếu`,
              latex: tex`u^2 + uv + v^2 = \hlR{\sqrt[3]{(1 + 3x)^2} + \sqrt[3]{1 + 3x}\cdot 1 + 1^2}`,
              transitionLabel: tex`Ngoặc ngắn dấu (-) => Bình phương thiếu toàn dấu (+)`,
              explanation: tex`Vì tử đang là hiệu $(u - v)$, lượng liên hợp của nó là bình phương thiếu mang toàn dấu cộng ( và **không có hệ số 2** ở giữa!): $u^2 + uv + v^2 = \sqrt[3]{(1 + 3x)^2} + \sqrt[3]{1 + 3x} + 1$. (Biểu thức bình phương thiếu này luôn dương $> 0$ với mọi $x \in \R$).`,
              narrationText: tex`Bước 2: Lập lượng liên hợp bình phương thiếu u bình cộng u v cộng v bình, ta được: căn bậc ba của 1 cộng 3 x tất cả bình phương, cộng với căn bậc ba của 1 cộng 3 x, cộng với 1.`,
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'pre-id-sum-diff-cubes',
                  role: 'prerequisite',
                  whyUsed: tex`Cấu trúc bình phương thiếu $u^2 + uv + v^2$ đi kèm $(u - v)$.`,
                  mappings: [
                    { symbolLatex: tex`u^2`, expressionLatex: tex`\sqrt[3]{(1 + 3x)^2}`, note: tex`Hạng tử đầu` },
                    { symbolLatex: tex`+uv`, expressionLatex: tex`+\sqrt[3]{1 + 3x}`, note: tex`Trái dấu với $(u-v)$, không nhân $2$` },
                    { symbolLatex: tex`+v^2`, expressionLatex: tex`+1`, note: tex`$1^2 = 1$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Ngoặc ngắn dấu trừ $(u - v)$ thì bình phương thiếu toàn dấu cộng $(+ \;\; +)$.`,
                whyThisStep: tex`Chuẩn bị sẵn cụm liên hợp ở ngoài nháp giúp khi lắp vào phân thức không bị rối dòng.`,
                pitfallToAvoid: tex`Tuyệt đối không viết số $2$ ở hạng tử giữa ($+2\sqrt[3]{1+3x}$ là sai hằng đẳng thức!).`
              }
            },
            {
              stepIndex: 3,
              title: tex`Nhân cả tử và mẫu của $L_3(x)$ với lượng liên hợp bình phương thiếu`,
              actionTag: tex`Nhân tử & mẫu cho liên hợp`,
              latex: tex`L_3(x) = \frac{(\sqrt[3]{1 + 3x} - 1)\hlR{\left(\sqrt[3]{(1 + 3x)^2} + \sqrt[3]{1 + 3x} + 1\right)}}{x\hlR{\left(\sqrt[3]{(1 + 3x)^2} + \sqrt[3]{1 + 3x} + 1\right)}}`,
              transitionLabel: tex`Nhân đồng thời lên tử và xuống mẫu`,
              explanation: tex`Nhân cả tử và mẫu cho cụm bình phương thiếu vừa lập (luôn khác $0$ với mọi $x \in \R$).`,
              narrationText: tex`Bước 3: Nhân đồng thời cả tử số và mẫu số với cụm bình phương thiếu vừa thiết lập.`,
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-rad-conjugate',
                  role: 'primary',
                  whyUsed: tex`Nhân và chia cho lượng liên hợp bậc ba $\sqrt[3]{A^2} + k\sqrt[3]{A} + k^2$.`,
                  mappings: [
                    { symbolLatex: tex`(u - v)(u^2 + uv + v^2)`, expressionLatex: tex`\text{Tử số mới}`, note: tex`Khớp khít $u^3 - v^3$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tử số có đúng dạng $(u - v)(u^2 + uv + v^2)$.`,
                whyThisStep: tex`Sẵn sàng gộp cả tử số dài dằng dặc thành $u^3 - v^3$ chỉ trong một chớp mắt!`,
                pitfallToAvoid: tex`Dưới mẫu giữ nguyên $x$ đứng nhân bên ngoài ngoặc lớn, tuyệt đối không nhân $x$ vào trong ngoặc!`
              }
            },
            {
              stepIndex: 4,
              title: tex`Gộp tử số thành hiệu hai lập phương $u^3 - v^3 = (\sqrt[3]{1 + 3x})^3 - 1^3$`,
              actionTag: tex`Gộp u^3 - v^3 trên tử`,
              latex: tex`L_3(x) = \frac{\hlR{(\sqrt[3]{1 + 3x})^3 - 1^3}}{x\left(\sqrt[3]{(1 + 3x)^2} + \sqrt[3]{1 + 3x} + 1\right)}`,
              transitionLabel: tex`(u - v)(u^2 + uv + v^2) = u^3 - v^3`,
              explanation: tex`Áp dụng chiều ngược hằng đẳng thức hiệu hai lập phương, toàn bộ tích trên tử gộp gọn thành $(\sqrt[3]{1 + 3x})^3 - 1^3$.`,
              narrationText: tex`Bước 4: Gộp tích trên tử số theo hằng đẳng thức hiệu hai lập phương thành căn bậc ba của 1 cộng 3 x tất cả mũ 3, trừ đi 1 mũ 3.`,
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-id-sum-diff-cubes',
                  role: 'prerequisite',
                  whyUsed: tex`Áp dụng $(u - v)(u^2 + uv + v^2) = u^3 - v^3$.`,
                  mappings: [
                    { symbolLatex: tex`u^3`, expressionLatex: tex`(\sqrt[3]{1 + 3x})^3`, note: tex`Mũ 3 phá căn bậc 3` },
                    { symbolLatex: tex`v^3`, expressionLatex: tex`1^3`, note: tex`Lập phương của $v$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Căn bậc ba đội mũ $3$ sẽ biến mất hoàn toàn không cần điều kiện dấu!`,
                whyThisStep: tex`Giải thoát biểu thức $1 + 3x$ ra khỏi lồng căn bậc ba.`,
                pitfallToAvoid: tex`Nếu ở đề bài $v = 2$ (thay vì $1$), nhớ chỗ này phải là $- 2^3 = - 8$ nhé!`
              }
            },
            {
              stepIndex: 5,
              title: tex`Phá căn bậc ba và thu gọn hằng số trên tử số`,
              actionTag: tex`Phá căn & Thu gọn tử`,
              latex: tex`L_3(x) = \frac{(\hlC{1} + 3x) \hlC{- 1}}{x\left(\sqrt[3]{(1 + 3x)^2} + \sqrt[3]{1 + 3x} + 1\right)} = \frac{\hlR{3x}}{x\left(\sqrt[3]{(1 + 3x)^2} + \sqrt[3]{1 + 3x} + 1\right)}`,
              transitionLabel: tex`(1 + 3x) - 1 = 3x`,
              explanation: tex`Trên tử: $(\sqrt[3]{1 + 3x})^3 = 1 + 3x$ và $1^3 = 1$. Hai số $+1$ và $-1$ triệt tiêu sạch cho nhau, tử số chỉ còn đúng đơn thức $3x$!`,
              narrationText: tex`Bước 5: Trên tử số, lập phương của căn bậc ba bằng chính 1 cộng 3 x, trừ đi 1 mũ 3 là trừ 1. Số 1 trừ 1 hết, tử số chỉ còn lại 3 x.`,
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-rad-nth-rules',
                  role: 'prerequisite',
                  whyUsed: tex`Tính chất căn bậc lẻ $(\sqrt[3]{A})^3 = A, \forall A \in \R$.`,
                  mappings: [
                    { symbolLatex: tex`(\sqrt[3]{1+3x})^3 - 1`, expressionLatex: tex`3x`, note: tex`Lộ ra nhân tử $x$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hằng số $1 - 1 = 0$ biến mất, để lộ nhân tử $x$ trên tử khớp với $x$ dưới mẫu!`,
                whyThisStep: tex`Chứng tỏ phép liên hợp đã đánh trúng hồng tâm.`,
                pitfallToAvoid: tex`Giữ nguyên hệ số $3$ đi kèm với $x$.`
              }
            },
            {
              stepIndex: 6,
              title: tex`Triệt tiêu nhân tử $x \neq 0$ ở tử và mẫu để kết luận`,
              actionTag: tex`Khử x & Kết luận`,
              latex: tex`L_3(x) = \frac{3\hlC{x}}{\hlC{x}\left(\sqrt[3]{(1 + 3x)^2} + \sqrt[3]{1 + 3x} + 1\right)} = \hlR{\frac{3}{\sqrt[3]{(1 + 3x)^2} + \sqrt[3]{1 + 3x} + 1}}`,
              transitionLabel: tex`Rút gọn x != 0`,
              explanation: tex`Với $x \neq 0$, gạch bỏ thừa số $x$ trên tử và dưới mẫu, ta được $L_3(x) = \frac{3}{\sqrt[3]{(1 + 3x)^2} + \sqrt[3]{1 + 3x} + 1}$. (Nhờ vậy khi cho $x \to 0$, thay $x = 0$ vào mẫu thấy ba số hạng đều bằng $1$: $\frac{3}{1 + 1 + 1} = \frac{3}{3} = 1$ siêu đẹp!).`,
              narrationText: tex`Bước 6: Vì x khác 0, ta rút gọn nhân tử chung x ở cả tử và mẫu, thu được kết quả cuối cùng là 3 chia cho tổng của căn bậc ba của 1 cộng 3 x tất cả bình phương, cộng căn bậc ba của 1 cộng 3 x, cộng 1.`,
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: tex`Rút gọn thừa số chung $x \neq 0$ ở tử và mẫu.`,
                  mappings: [
                    { symbolLatex: tex`k`, expressionLatex: tex`x \neq 0`, note: tex`Khử hoàn toàn dạng vô định $0/0$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Kiểm chứng mẹo phòng thi: tại $x = 0$, cả 3 số hạng dưới mẫu bình phương thiếu đều bằng $k^2 = 1^2 = 1$, tổng mẫu bằng $3k^2 = 3$!`,
                whyThisStep: tex`Sau bài mẫu này, mọi giới hạn chứa căn bậc 3 trong đề thi Giải tích 1 đều nằm gọn trong lòng bàn tay bạn.`,
                pitfallToAvoid: tex`Đừng bỏ quên hệ số $3$ còn lại trên tử số!`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'q-rad-conj-1',
          question: tex`Khi trục căn thức trên tử của biểu thức $\sqrt{x^2 + 5x} - x$ (với $x > 0$) bằng cách nhân và chia lượng liên hợp, kết quả ĐÚNG là:`,
          options: [
            tex`\frac{5x}{\sqrt{x^2 + 5x} + x}`,
            tex`\frac{2x^2 + 5x}{\sqrt{x^2 + 5x} + x}`,
            tex`\frac{5x}{\sqrt{x^2 + 5x} - x}`,
            tex`\frac{x^2 + 4x}{\sqrt{x^2 + 5x} + x}`
          ],
          correctIndex: 0,
          explanation: tex`Nhân và chia cho lượng liên hợp $\sqrt{x^2 + 5x} + x$: trên tử ta được $(\sqrt{x^2 + 5x})^2 - x^2 = (x^2 + 5x) - x^2 = 5x$; dưới mẫu là $\sqrt{x^2 + 5x} + x$. (Đây là bước đầu tiên để tính $\lim_{x \to +\infty} (\sqrt{x^2+5x} - x) = \frac{5}{1 + 1} = \frac{5}{2}$!).`
        },
        {
          id: 'q-rad-conj-2',
          question: tex`Để khử căn bậc ba của tổng $\sqrt[3]{x} + 2$, lượng liên hợp ("bình phương thiếu") cần nhân vào cả tử và mẫu là:`,
          options: [
            tex`\sqrt[3]{x} - 2`,
            tex`\sqrt[3]{x^2} + 2\sqrt[3]{x} + 4`,
            tex`\sqrt[3]{x^2} - 2\sqrt[3]{x} + 4`,
            tex`\sqrt[3]{x^2} - 4\sqrt[3]{x} + 4`
          ],
          correctIndex: 2,
          explanation: tex`Áp dụng $u^3 + v^3 = (u + v)(u^2 - uv + v^2)$ với $u = \sqrt[3]{x}$ và $v = 2$: vì đề bài là dấu cộng $(u + v)$ nên bình phương thiếu phải mang dấu **TRỪ** ở giữa và **không nhân 2**: $u^2 - uv + v^2 = \sqrt[3]{x^2} - 2\sqrt[3]{x} + 4$.`
        }
      ]
    },

    // =========================================================================
    // 5. pre-log-def-ln
    // =========================================================================
    {
      id: 'pre-log-def-ln',
      kind: 'prerequisite',
      courseId: 'prereq',
      chapterId: 'prereq-ch3-powers-logs',
      order: 5,
      title: tex`Định nghĩa Logarit $\log_a b$, Hằng số Euler $e$ & Logarit tự nhiên $\ln x$`,
      shortTitle: tex`Định nghĩa $\log_a b$ & $\ln x$`,
      level: 'co-ban',
      gradeOrigin: tex`Toán Lớp 11 / Lớp 12 — Hàm số Mũ và Logarit`,
      formulaLatex: tex`\log_a b = c \iff a^c = b, \qquad \ln x = \log_e x \;(e \approx 2.71828), \qquad a^{\log_a b} = b, \qquad e^{\ln x} = x, \qquad \ln(e^\alpha) = \alpha`,
      conditionsLatex: tex`\text{Cơ số } 0 < a \neq 1; \qquad \text{Biểu thức lấy logarit BẮT BUỘC DƯƠNG NGHIÊM NGẶT: } b > 0,\; x > 0`,
      plainLanguage: tex`Đừng sợ chữ $\log$! Câu hỏi **$\log_a b$ bằng mấy?** dịch ra tiếng Việt đời thường chỉ đơn giản là: **"$a$ phải đội mũ MẤY để ra bằng $b$?"** (ví dụ $\log_2 8 = 3$ vì $2$ mũ **$3$** bằng $8$!). Ở bậc Đại học, $99\%$ thời gian bạn chỉ gặp một vị vua duy nhất là **Logarit tự nhiên $\ln x$** (đọc là *"lô-ga-rít tự nhiên"* hoặc *"len ích"*), chính là logarit có cơ số là hằng số Euler $e \approx 2.71828\dots$. Vì hàm mũ $e^{(\cdot)}$ và hàm $\ln(\cdot)$ là **hai phép toán NGƯỢC NHAU** (giống như mặc áo rồi cởi áo), nên khi chúng lồng khít vào nhau **$e^{\ln x} = x$** và **$\ln(e^\alpha) = \alpha$** thì chúng **tự triệt tiêu sạch sẽ** chỉ để lại phần ruột!`,
      miniExampleLatex: tex`\log_3 81 = 4 \text{ (vì } 3^4 = 81\text{)}, \qquad \ln 1 = 0, \qquad \ln e = 1, \qquad e^{\ln 5} = 5, \qquad \ln(e^{2x}) = 2x`,
      miniExampleNote: tex`Hai giá trị phản xạ trong 0.5 giây: $\ln 1 = 0$ (vì $e^0 = 1$) và $\ln e = 1$ (vì $e^1 = e$).`,
      variants: [
        {
          title: tex`Các giá trị đặc biệt bắt buộc thuộc nằm lòng của $\log_a$ và $\ln$`,
          latex: tex`\log_a 1 = 0, \quad \log_a a = 1, \quad \log_a(a^\alpha) = \alpha; \qquad \ln 1 = 0, \quad \ln e = 1, \quad \ln\left(\frac{1}{e}\right) = \ln(e^{-1}) = -1`,
          note: tex`Thay cận tích phân gặp $\ln 1$ là gạch thẳng bằng $0$, gặp $\ln e$ là thay ngay bằng $1$!`
        },
        {
          title: tex`"Mũ hóa cơ số $e$" cho hàm mũ lũy thừa biến $u(x)^{v(x)}$ (chiêu độc đạo của Giải tích!)`,
          latex: tex`u(x)^{v(x)} = e^{\ln\left(u(x)^{v(x)}\right)} = e^{v(x) \cdot \ln u(x)} \qquad (\text{với } u(x) > 0)`,
          note: tex`Công thức CỨU MẠNG duy nhất để tính giới hạn dạng $1^\infty, 0^0, \infty^0$ (như $\lim x^x, \lim (1+x)^{1/x}$) và tính đạo hàm của $(x^{\sin x})'$ trong Giải tích 1!`
        },
        {
          title: tex`Logarit thập phân $\log b$ (hoặc $\lg b$) cơ số $10$`,
          latex: tex`\lg b = \log_{10} b \implies \lg 10 = 1,\; \lg 100 = 2,\; \lg 0.01 = \lg(10^{-2}) = -2`,
          note: tex`Trong sách Toán Việt Nam: $\ln x$ là cơ số $e$, còn $\lg x$ (hoặc $\log x$ không ghi cơ số) là cơ số $10$.`
        }
      ],
      patternRecognition: [
        tex`Tìm miền xác định của hàm một biến hoặc nhiều biến có chứa $\ln(f(x, y))$ $\longrightarrow$ đặt ngay điều kiện ruột dương nghiêm ngặt $f(x, y) > 0$ (Toán cao cấp 2 Chương 1).`,
        tex`Giải phương trình vi phân sau khi lấy nguyên hàm ra $\ln|y| = g(x) \iff |y| = e^{g(x)}$ (Toán cao cấp 2 Chương 7).`,
        tex`Rút gọn biểu thức có dạng $e^{\dots \ln(\dots)}$ (ví dụ thừa số tích phân $I(x) = e^{\int \frac{2}{x}dx} = e^{2\ln x} = e^{\ln(x^2)} = x^2$ trong PTVP tuyến tính cấp 1!).`
      ],
      patternKeywords: [
        'dinh nghia logarit', 'log_a b', 'logarit tu nhien ln x', 'so e euler',
        'e^(ln x) = x', 'ln 1 = 0', 'ln e = 1', 'u(x)^v(x) = e^(v ln u)'
      ],
      examTips: [
        tex`**Bẫy kinh điển khi rút gọn $e^{k \ln x}$** (gặp ở 100% bài PTVP tuyến tính cấp 1!): **CẤM gạch $e$ với $\ln$ khi vẫn còn hệ số $k$ chắn ở giữa**! Bạn phải đẩy hệ số $k$ nhảy vào trong làm số mũ của $x$ trước: **$e^{k \ln x} = e^{\ln(x^k)} = x^k$** (tuyệt đối không bằng $k \cdot x$!). Ví dụ: $e^{-\ln x} = e^{\ln(x^{-1})} = x^{-1} = \frac{1}{x}$ (chứ không phải $-x$!).`,
        tex`Điều kiện tồn tại của $\ln U$ là **$U > 0$ (lớn hơn hẳn $0$, KHÔNG có dấu bằng!)** vì không có số mũ thực nào làm cho $e^c \le 0$ cả ($\lim_{x \to 0^+} \ln x = -\infty$).`
      ],
      classicMistakes: [
        tex`Rút gọn sai $e^{2 \ln x} = 2x$ hoặc $e^{-\ln x} = -x$: quên đưa hệ số $2$ hay dấu $-$ lên làm số mũ của $x$ trước khi dùng $e^{\ln A} = A$ (đúng phải là $e^{\ln(x^2)} = x^2$ và $e^{\ln(x^{-1})} = \frac{1}{x}$!).`,
        tex`Tưởng $\ln 0 = 1$ hoặc $\ln 0 = 0$: **$\ln 0$ KHÔNG XÁC ĐỊNH**! Số bằng $0$ là $\ln 1 = 0$, còn $\ln e = 1$.`
      ],
      prerequisiteIds: ['pre-pow-basic-rules', 'pre-pow-zero-neg-frac'],
      relatedFormulaIds: ['pre-log-product-quotient-power', 'pre-log-change-base', 'pre-deriv-exp-log'],
      workedExamples: [
        {
          id: 'ex-log-def-1',
          difficulty: 'trung-binh',
          title: tex`Rút gọn biểu thức mũ – logarit kết hợp $e^{k\ln x}$, $\ln(\text{căn } e)$ và $\log_a b$`,
          problemStatement: tex`Với $x > 0$, hãy rút gọn biểu thức sau về dạng đa thức / phân thức đơn giản nhất (mô phỏng bước tính thừa số tích phân PTVP):`,
          problemLatex: tex`W(x) = e^{2\ln x} + e^{-\ln x} \cdot x^3 - \ln\left(e\sqrt{e}\right) + \log_2\left(\frac{1}{8}\right)`,
          goalSummary: tex`Đưa hệ số đứng trước $\ln x$ vào làm số mũ bên trong $\ln$ (hoặc tách lũy thừa $(e^{\ln x})^k$) để khử $e^{\ln A} = A$, đổi $e\sqrt{e}$ và $\frac{1}{8}$ về lũy thừa cơ số $e$ và cơ số $2$ để đọc thẳng giá trị logarit.`,
          finalAnswerLatex: tex`W(x) = 2x^2 - \frac{9}{2}`,
          steps: [
            {
              stepIndex: 1,
              title: tex`Xử lý hai cụm $e^{2\ln x}$ và $e^{-\ln x}$ bằng quy tắc lũy thừa của lũy thừa $(a^m)^k$`,
              actionTag: tex`Đưa về dạng (e^{ln x})^k`,
              latex: tex`W(x) = \hlT{(e^{\ln x})^2} + \hlT{(e^{\ln x})^{-1}} \cdot x^3 - \ln\left(e\sqrt{e}\right) + \log_2\left(\frac{1}{8}\right)`,
              transitionLabel: tex`Đề bài -> Viết e^{2 ln x} = (e^{ln x})^2 và e^{-ln x} = (e^{ln x})^{-1}`,
              explanation: tex`Ta chưa thể gạch $e$ với $\ln$ ngay khi có số $2$ và dấu $-$ chắn ở giữa! Áp dụng chiều ngược $a^{m \cdot k} = (a^m)^k$: ta viết $e^{2 \cdot \ln x} = (e^{\ln x})^2$ và $e^{(-1) \cdot \ln x} = (e^{\ln x})^{-1}$ để cô lập khít $e^{\ln x}$ vào trong ngoặc!`,
              narrationText: tex`Bước 1: Vì có hệ số 2 và dấu trừ chắn giữa e và ln x nên chưa khử trực tiếp được. Ta dùng lũy thừa của lũy thừa viết e mũ 2 ln x thành mở ngoặc e mũ ln x đóng ngoặc bình phương, và e mũ trừ ln x thành mở ngoặc e mũ ln x đóng ngoặc mũ âm 1.`,
              durationMs: 4900,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: tex`Áp dụng chiều ngược $a^{k \cdot m} = (a^m)^k$ với $a = e, m = \ln x$.`,
                  mappings: [
                    { symbolLatex: tex`e^{2 \cdot \ln x}`, expressionLatex: tex`(e^{\ln x})^2`, note: tex`Cô lập $e^{\ln x}$` },
                    { symbolLatex: tex`e^{(-1) \cdot \ln x}`, expressionLatex: tex`(e^{\ln x})^{-1}`, note: tex`Dấu $-$ là hệ số $-1$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Số mũ của $e$ có hệ số đứng trước $\ln x$ như $e^{2\ln x}, e^{-\ln x}, e^{3\ln|x|}$.`,
                whyThisStep: tex`Cô lập $e^{\ln x}$ vào trong ngoặc giúp bạn thấy tận mắt tại sao $e^{2\ln x} = x^2$ (chứ không phải $2x$)!`,
                pitfallToAvoid: tex`Tuyệt đối không viết $e^{-\ln x} = -e^{\ln x} = -x$ (dấu trừ trên mũ là nghịch đảo, không phải dấu âm ở dưới đất!).`
              }
            },
            {
              stepIndex: 2,
              title: tex`Áp dụng đồng nhất thức khử ngược $e^{\ln x} = x$ (với $x > 0$)`,
              actionTag: tex`Khử e^{ln x} = x`,
              latex: tex`W(x) = \hlR{x^2} + \hlR{x^{-1}} \cdot x^3 - \ln\left(\hlT{e^1 \cdot e^{\frac{1}{2}}}\right) + \log_2\left(\hlT{\frac{1}{2^3}}\right)`,
              transitionLabel: tex`e^{ln x} = x; đổi căn e = e^{1/2} và 8 = 2^3`,
              explanation: tex`Thay $e^{\ln x} = x$ vào hai ngoặc đầu ta được $x^2$ và $x^{-1} \cdot x^3$. Đồng thời ở hai hạng tử sau, ta đổi $\sqrt{e} = e^{1/2}$ và $8 = 2^3$ để đưa ruột logarit về lũy thừa của chính cơ số!`,
              narrationText: tex`Bước 2: Áp dụng e mũ ln x bằng x, hai cụm đầu trở thành x bình phương cộng x mũ âm 1 nhân x mũ 3. Ở hai cụm sau, ta đổi căn e thành e mũ 1 phần 2 và đổi 8 thành 2 mũ 3.`,
              durationMs: 4700,
              formulaRefs: [
                {
                  formulaId: 'pre-log-def-ln',
                  role: 'primary',
                  whyUsed: tex`Áp dụng tính chất hàm ngược $e^{\ln x} = x$ với $x > 0$.`,
                  mappings: [
                    { symbolLatex: tex`(e^{\ln x})^2,\; (e^{\ln x})^{-1}`, expressionLatex: tex`x^2,\; x^{-1}`, note: tex`Sạch bóng hàm mũ và ln` }
                  ]
                },
                {
                  formulaId: 'pre-pow-zero-neg-frac',
                  role: 'prerequisite',
                  whyUsed: tex`Đổi căn thức $\sqrt{e} = e^{1/2}$.`,
                  mappings: [
                    { symbolLatex: tex`\sqrt{e}`, expressionLatex: tex`e^{1/2}`, note: tex`Đưa về cơ số $e$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mẹo vàng tính mọi $\log_a b$ bằng tay: **hãy biến ruột $b$ thành $a^{\text{mũ}}$**!`,
                whyThisStep: tex`Khi ruột của $\ln$ là $e^{\alpha}$ và ruột của $\log_2$ là $2^{\beta}$, kết quả chính là hai số mũ $\alpha$ và $\beta$!`,
                pitfallToAvoid: tex`$e\sqrt{e}$ có chữ $e$ đứng đầu mang mũ $1$ ($e^1 \cdot e^{1/2}$).`
              }
            },
            {
              stepIndex: 3,
              title: tex`Gộp các lũy thừa cùng cơ số ở từng cụm`,
              actionTag: tex`Gộp số mũ từng cơ số`,
              latex: tex`W(x) = x^2 + \hlR{x^{-1 + 3}} - \ln\left(\hlR{e^{\frac{3}{2}}}\right) + \log_2\left(\hlR{2^{-3}}\right)`,
              transitionLabel: tex`x^{-1}.x^3 = x^2; e^1.e^{1/2} = e^{3/2}; 1/2^3 = 2^{-3}`,
              explanation: tex`Ta có $x^{-1} \cdot x^3 = x^{-1 + 3} = x^2$; trong ruột $\ln$: $e^1 \cdot e^{1/2} = e^{1 + 1/2} = e^{3/2}$; trong ruột $\log_2$: đưa $2^3$ từ mẫu lên tử đổi thành مũ âm $\frac{1}{2^3} = 2^{-3}$.`,
              narrationText: tex`Bước 3: Gộp các số mũ: x mũ âm 1 nhân x mũ 3 bằng x mũ âm 1 cộng 3; bên trong ln có e mũ 1 nhân e mũ 1 phần 2 bằng e mũ 3 phần 2; bên trong log cơ số 2 đổi 1 phần 2 mũ 3 thành 2 mũ âm 3.`,
              durationMs: 4700,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: tex`Nhân cùng cơ số $a^m \cdot a^n = a^{m+n}$.`,
                  mappings: [
                    { symbolLatex: tex`1 + \frac{1}{2}`, expressionLatex: tex`\frac{3}{2}`, note: tex`Số mũ của $e$` },
                    { symbolLatex: tex`-1 + 3`, expressionLatex: tex`2`, note: tex`Số mũ của $x$` }
                  ]
                },
                {
                  formulaId: 'pre-pow-zero-neg-frac',
                  role: 'prerequisite',
                  whyUsed: tex`Áp dụng $\frac{1}{2^3} = 2^{-3}$.`,
                  mappings: [
                    { symbolLatex: tex`1/2^3`, expressionLatex: tex`2^{-3}`, note: tex`Đưa cơ số $2$ lên tử` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đã xuất hiện hai cấu trúc tự triệt tiêu hoàn hảo: $\ln(e^{3/2})$ và $\log_2(2^{-3})$!`,
                whyThisStep: tex`Chuẩn bị đọc thẳng kết quả logarit theo định nghĩa.`,
                pitfallToAvoid: tex`$\frac{1}{2^3} = 2^{-3}$ (mũ âm), đừng viết nhầm $2^3$!`
              }
            },
            {
              stepIndex: 4,
              title: tex`Áp dụng $\ln(e^\alpha) = \alpha$ và $\log_a(a^\beta) = \beta$`,
              actionTag: tex`Khử logarit cùng cơ số`,
              latex: tex`W(x) = x^2 + \hlA{x^2} - \hlR{\frac{3}{2}} + \hlR{(-3)}`,
              transitionLabel: tex`ln(e^{3/2}) = 3/2 và log_2(2^{-3}) = -3`,
              explanation: tex`Theo định nghĩa logarit: $\ln(e^{3/2}) = \frac{3}{2}$ (vì $e$ mũ $\frac{3}{2}$ bằng $e^{3/2}$), và $\log_2(2^{-3}) = -3$ (vì $2$ mũ $-3$ bằng $2^{-3}$).`,
              narrationText: tex`Bước 4: Áp dụng tính chất logarit của lũy thừa cùng cơ số: ln của e mũ 3 phần 2 bằng đúng 3 phần 2; log cơ số 2 của 2 mũ âm 3 bằng âm 3.`,
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-log-def-ln',
                  role: 'primary',
                  whyUsed: tex`Áp dụng $\ln(e^\alpha) = \alpha$ và $\log_a(a^\beta) = \beta$.`,
                  mappings: [
                    { symbolLatex: tex`\ln(e^{3/2})`, expressionLatex: tex`\frac{3}{2}`, note: tex`Khử cặp $\ln$ và $e$` },
                    { symbolLatex: tex`\log_2(2^{-3})`, expressionLatex: tex`-3`, note: tex`Khử cặp $\log_2$ và $2$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Ruột của logarit雖然 phải luôn dương ($2^{-3} = \frac{1}{8} > 0$), nhưng **KẾT QUẢ của logarit hoàn toàn có thể là SỐ ÂM** ($-3 < 0$)!`,
                whyThisStep: tex`Chuyển hết các hàm siêu việt mũ - logarit về đa thức và phân số sơ cấp.`,
                pitfallToAvoid: tex`Đừng ngạc nhiên khi $\log_2(1/8) = -3$ âm! Logarit của mọi số nằm trong khoảng $(0; 1)$ với cơ số $> 1$ luôn luôn mang dấu âm!`
              }
            },
            {
              stepIndex: 5,
              title: tex`Gom hai hạng tử $x^2$ và quy đồng hai hằng số âm`,
              actionTag: tex`Gom đồng dạng & Quy đồng`,
              latex: tex`W(x) = \hlR{2x^2} \hlT{- \frac{3}{2} - 3} = 2x^2 - \left(\hlA{\frac{3 + 3 \cdot 2}{2}}\right)`,
              transitionLabel: tex`x^2 + x^2 = 2x^2 và -3/2 - 3 = -(3/2 + 3)`,
              explanation: tex`Ta có $x^2 + x^2 = 2x^2$. Với hai hằng số cùng âm $-\frac{3}{2} - 3$: đặt dấu trừ chung ra ngoài rồi quy đồng $-\left(\frac{3}{2} + 3\right) = -\frac{3 + 6}{2}$.`,
              narrationText: tex`Bước 5: Cộng x bình phương với x bình phương được 2 x bình phương. Gộp hai số âm trừ 3 phần 2 trừ 3 bằng cách đặt dấu trừ ra ngoài rồi quy đồng thành trừ của 3 cộng 6 tất cả phần 2.`,
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: tex`Gộp hai số cùng dấu âm $-a - b = -(a + b)$.`,
                  mappings: [
                    { symbolLatex: tex`-\frac{3}{2} - 3`, expressionLatex: tex`-\left(\frac{3}{2} + 3\right)`, note: tex`Tránh sai dấu khi quy đồng` }
                  ]
                },
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: tex`Quy đồng $\frac{3}{2} + 3 = \frac{3 + 6}{2}$.`,
                  mappings: [
                    { symbolLatex: tex`3 + 3 \cdot 2`, expressionLatex: tex`9`, note: tex`Tử số phần hằng số` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hai số âm $-\frac{3}{2}$ và $-3$ đứng cạnh nhau.`,
                whyThisStep: tex`Mẹo đặt dấu trừ ra ngoài $-\left(\frac{3}{2} + 3\right)$ giúp bạn không bao giờ tính nhầm thành $\frac{-3 + 6}{2} = +\frac{3}{2}$!`,
                pitfallToAvoid: tex`$x^2 + x^2 = 2x^2$ (cộng hệ số), không phải $x^4$!`
              }
            },
            {
              stepIndex: 6,
              title: tex`Kết luận biểu thức thu gọn cuối cùng`,
              actionTag: tex`Kết luận`,
              latex: tex`W(x) = \hlR{2x^2 - \frac{9}{2}}`,
              transitionLabel: tex`3 + 6 = 9 -> -9/2`,
              explanation: tex`Tính $3 + 6 = 9$, vậy biểu thức mũ-logarit phức tạp ban đầu thu gọn chỉ còn tam thức bậc hai cực gọn $W(x) = 2x^2 - \frac{9}{2}$ (với $x > 0$).`,
              narrationText: tex`Bước 6: Thu gọn 3 cộng 6 bằng 9, ta được kết quả cuối cùng là 2 x bình phương trừ 9 phần 2.`,
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-log-def-ln',
                  role: 'primary',
                  whyUsed: tex`Hoàn tất rút gọn biểu thức mũ - logarit trên miền $x > 0$.`,
                  mappings: [
                    { symbolLatex: tex`W(x)`, expressionLatex: tex`2x^2 - \frac{9}{2}`, note: tex`Đúng với mọi $x > 0$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Thử kiểm chứng với $x = 1$: đề gốc cho $e^0 + e^0 \cdot 1 - \frac{3}{2} - 3 = 1 + 1 - \frac{9}{2} = -\frac{5}{2}$; đáp án cho $2(1)^2 - \frac{9}{2} = -\frac{5}{2}$, chuẩn xác 100%!`,
                whyThisStep: tex`Thử $x = 1$ là tuyệt chiêu kiểm tra mọi bài rút gọn có $\ln x$ vì $\ln 1 = 0$ làm các cụm mũ bằng $1$ ngay lập tức!`,
                pitfallToAvoid: tex`Luôn nhớ miền xác định gốc của đề bài là $x > 0$.`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'q-log-def-1',
          question: tex`Với $x > 0$, biểu thức thừa số tích phân $I(x) = e^{-3 \ln x}$ rút gọn bằng:`,
          options: [
            tex`-3x`,
            tex`\frac{1}{3x}`,
            tex`\frac{1}{x^3}`,
            tex`-x^3`
          ],
          correctIndex: 2,
          explanation: tex`Viết $e^{-3 \ln x} = (e^{\ln x})^{-3} = x^{-3} = \frac{1}{x^3}$ (hoặc đưa $-3$ vào trong logarit thành $e^{\ln(x^{-3})} = x^{-3} = \frac{1}{x^3}$). Tuyệt đối không bằng $-3x$!`
        },
        {
          id: 'q-log-def-2',
          question: tex`Tập xác định $D$ của hàm số $y = \ln(6 - 2x)$ là:`,
          options: [
            tex`D = (-\infty;\; 3]`,
            tex`D = (-\infty;\; 3)`,
            tex`D = (3;\; +\infty)`,
            tex`D = \R \setminus \{3\}`
          ],
          correctIndex: 1,
          explanation: tex`Biểu thức trong $\ln$ bắt buộc dương nghiêm ngặt (không có dấu bằng!): $6 - 2x > 0 \iff 6 > 2x \iff x < 3$. Vậy $D = (-\infty; 3)$.`
        }
      ]
    },

    // =========================================================================
    // 6. pre-log-product-quotient-power
    // =========================================================================
    {
      id: 'pre-log-product-quotient-power',
      kind: 'prerequisite',
      courseId: 'prereq',
      chapterId: 'prereq-ch3-powers-logs',
      order: 6,
      title: tex`Quy tắc Logarit của một Tích, Thương và Lũy thừa ($\ln(MN)$, $\ln(M/N)$, $\ln(M^\alpha)$)`,
      shortTitle: tex`Logarit Tích, Thương & Lũy thừa`,
      level: 'trung-binh',
      gradeOrigin: tex`Toán Lớp 11 / Lớp 12 — Các quy tắc tính Logarit`,
      formulaLatex: tex`\ln(M \cdot N) = \ln M + \ln N, \qquad \ln\left(\frac{M}{N}\right) = \ln M - \ln N, \qquad \ln(M^\alpha) = \alpha \cdot \ln M`,
      conditionsLatex: tex`M > 0,\; N > 0,\; \alpha \in \R \quad (\text{đúng tương tự cho mọi } \log_a \text{ với } 0 < a \neq 1)`,
      plainLanguage: tex`Sức mạnh thần kỳ khiến nhà toán học Napier phát minh ra Logarit chính là khả năng **"hạ một bậc phép toán"**: **1. Logarit biến phép NHÂN bên trong thành phép CỘNG bên ngoài** ($\ln(M \cdot N) = \ln M + \ln N$). **2. Logarit biến phép CHIA bên trong thành phép TRỪ bên ngoài** ($\ln\frac{M}{N} = \ln\text{Tử} - \ln\text{Mẫu}$). **3. Logarit "hạ bệ" SỐ MŨ $\alpha$ từ trên cao rớt xuống đứng làm hệ số nhân ở đằng trước** ($\ln(M^\alpha) = \alpha \ln M$)! Nhưng hãy khắc cốt ghi tâm: **$\ln(M + N)$ và $\ln(M - N)$ KHÔNG CÓ CÔNG THỨC TÁCH NÀO CẢ!**`,
      miniExampleLatex: tex`\ln(x^3 \sqrt{y}) = \ln(x^3) + \ln(y^{1/2}) = 3\ln x + \frac{1}{2}\ln y \quad (x, y > 0)`,
      miniExampleNote: tex`Tách tích thành tổng trước, rồi mới hạ các số mũ $3$ và $\frac{1}{2}$ xuống phía trước từng $\ln$!`,
      variants: [
        {
          title: tex`Hạ mũ chẵn tổng quát khi chưa biết dấu của $U \neq 0$ (BẮT BUỘC giữ trị tuyệt đối!)`,
          latex: tex`\ln(U^{2k}) = 2k \cdot \ln|U| \quad (U \neq 0), \qquad \ln\left(\frac{1}{N}\right) = -\ln N \quad (N > 0)`,
          note: tex`Ví dụ với $x = -2$: $\ln((-2)^2) = \ln 4$ có nghĩa, nếu hạ mũ viết $2\ln(-2)$ sẽ vô nghĩa ngay; phải viết $2\ln|-2| = 2\ln 2$!`
        },
        {
          title: tex`Chiều gom ngược nhiều $\ln$ thành một $\ln$ duy nhất (dùng suốt trong nghiệm PTVP!)`,
          latex: tex`\ln|A| + \ln|B| - \ln|C| = \ln\left|\frac{A \cdot B}{C}\right| \qquad (A, B, C \neq 0)`,
          note: tex`Mẹo gom siêu nhanh: hễ hạng tử nào mang dấu **$(+)$** thì tống lên **TỬ**, hạng tử nào mang dấu **$(-)$** thì tống hết xuống **MẪU** của một chữ $\ln$ duy nhất!`
        }
      ],
      patternRecognition: [
        tex`**Phương pháp lấy $\ln$ đạo hàm (Logarithmic Differentiation)** trong Giải tích 1 Chương 3: trước khi đạo hàm một phân thức chứa nhiều tích, căn và lũy thừa khủng khiếp như $y = \ln\sqrt[3]{\frac{x^2(x+1)}{(2x-1)^4}}$ hoặc $y = \frac{x^5\sqrt{x+2}}{(x-1)^3}$, chỉ cần bung $\ln$ ra thành tổng/hiệu rồi đạo hàm từng mẩu nhỏ trong 10 giây!`,
        tex`Gom nghiệm tổng quát của phương trình vi phân tách biến kiểu $\ln|y| = \ln|x| - \ln|x + 1| + \ln C \iff \ln|y| = \ln\left|\frac{Cx}{x + 1}\right| \iff y = \frac{Cx}{x + 1}$ (Toán cao cấp 2 Chương 7).`
      ],
      patternKeywords: [
        'logarit cua mot tich', 'logarit cua mot thuong', 'logarit cua luy thua',
        'ln(MN) = ln M + ln N', 'ln(M/N) = ln M - ln N', 'ha so mu logarit', 'lay ln hai ve'
      ],
      examTips: [
        tex`**Thần chú đại học số 1**: Gặp bài yêu cầu tính đạo hàm của $\ln\left(\text{phân thức / căn thức phức tạp}\right)$, **TUYỆT ĐỐI CẤM áp dụng ngay $(\ln u)' = \frac{u'}{u}$**! Hãy dùng 3 quy tắc $\ln$ bung sạch tích, thương, căn thành $a\ln(\dots) + b\ln(\dots) - c\ln(\dots)$ trước rồi mới lấy đạo hàm — bạn sẽ tiết kiệm được cả trang giấy nháp và không bao giờ tính sai!`,
        tex`Khi gom nhiều logarit về một logarit kiểu $2\ln x - \frac{1}{2}\ln(x + 1)$, **luôn phải nhét các hệ số đứng trước ($2$ và $\frac{1}{2}$) quay ngược vào làm số mũ trước** ($\ln(x^2) - \ln\sqrt{x+1}$), rồi bước sau mới gộp thành thương $\ln\frac{x^2}{\sqrt{x+1}}$!`
      ],
      classicMistakes: [
        tex`Bịa đặt công thức tách logarit của tổng hoặc thương hai logarit: **$\ln(A + B) \neq \ln A + \ln B$** và **$\frac{\ln M}{\ln N} \neq \ln M - \ln N$**! Nhớ kỹ: $\ln M - \ln N = \ln\left(\frac{M}{N}\right)$ (phép chia nằm ở BÊN TRONG một chữ $\ln$, không phải hai chữ $\ln$ chia nhau!).`,
        tex`Nhầm lẫn vị trí số mũ của $(\ln x)^2 = \ln^2 x$ với $\ln(x^2)$: chỉ khi số mũ nằm trên đầu phần ruột $\ln(x^2)$ mới hạ xuống được thành $2\ln x$; còn $(\ln x)^2 = (\ln x) \cdot (\ln x)$ là cả hàm $\ln$ bình phương nên **KHÔNG hạ số $2$ xuống được**!`
      ],
      prerequisiteIds: ['pre-arith-sign-add', 'pre-pow-zero-neg-frac', 'pre-log-def-ln'],
      relatedFormulaIds: ['pre-log-change-base', 'pre-deriv-exp-log'],
      workedExamples: [
        {
          id: 'ex-log-pqp-1',
          difficulty: 'trung-binh',
          title: tex`Khai triển biểu thức $\ln$ chứa căn và phân thức thành tổng – hiệu bậc nhất (kỹ thuật vàng trước khi lấy Đạo hàm)`,
          problemStatement: tex`Trên miền $x > 2$, hãy dùng các quy tắc logarit để tách hoàn toàn biểu thức sau thành tổ hợp tuyến tính của các logarit đơn giản:`,
          problemLatex: tex`y = \ln\left(\frac{x^3 \sqrt{x + 1}}{(x - 2)^4 \cdot e^2}\right) \quad (x > 2)`,
          goalSummary: tex`Lần lượt bóc từ ngoài vào trong: (1) Tách logarit của thương thành $\ln(\text{Tử}) - \ln(\text{Mẫu})$ (có đóng ngoặc sau dấu trừ!), (2) Tách logarit của các tích thành tổng, (3) Đổi căn thành mũ $\frac{1}{2}$ rồi hạ toàn bộ số mũ xuống làm hệ số và thay $\ln e = 1$.`,
          finalAnswerLatex: tex`y = 3\ln x + \frac{1}{2}\ln(x + 1) - 4\ln(x - 2) - 2`,
          steps: [
            {
              stepIndex: 1,
              title: tex`Kiểm tra dấu dương của các nhân tử trên miền $x > 2$ và tách $\ln(\text{Tử} / \text{Mẫu})$`,
              actionTag: tex`Tách ln(Tử) - ln(Mẫu)`,
              latex: tex`y = \hlR{\ln\left(x^3 \sqrt{x + 1}\right)} - \hlR{\ln\left[(x - 2)^4 \cdot e^2\right]}`,
              transitionLabel: tex`Đề bài (x > 2) -> Áp dụng ln(M/N) = ln M - ln N`,
              explanation: tex`Với $x > 2$: ta có $x > 0$, $x + 1 > 3 > 0$, $x - 2 > 0$ và $e^2 > 0$ (mọi thừa số đều dương nghiêm ngặt!). Phép toán bao trùm ngoài cùng bên trong $\ln$ là vạch phân số chính, nên ta tách $\ln\left(\frac{\text{Tử}}{\text{Mẫu}}\right) = \ln(\text{Tử}) - \ln(\text{Mẫu})$ trước tiên.`,
              narrationText: tex`Bước 1: Trên miền x lớn hơn 2 mọi thừa số đều dương. Ta áp dụng quy tắc logarit của một thương trước tiên: lấy ln của toàn bộ tử số trừ đi ln của toàn bộ mẫu số.`,
              durationMs: 4700,
              formulaRefs: [
                {
                  formulaId: 'pre-log-product-quotient-power',
                  role: 'primary',
                  whyUsed: tex`Áp dụng $\ln\left(\frac{M}{N}\right) = \ln M - \ln N$ với $M, N > 0$.`,
                  mappings: [
                    { symbolLatex: tex`M \text{ (Tử)}`, expressionLatex: tex`x^3 \sqrt{x + 1}`, note: tex`Tử dương khi $x > 2$` },
                    { symbolLatex: tex`N \text{ (Mẫu)}`, expressionLatex: tex`(x - 2)^4 \cdot e^2`, note: tex`Mẫu dương khi $x > 2$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Bên trong $\ln(\dots)$ là một phân thức lớn.`,
                whyThisStep: tex`Bóc lớp vỏ phân số ngoài cùng trước giúp chia bài toán lớn thành hai bài toán tích nhỏ.`,
                pitfallToAvoid: tex`Đừng vội hạ số mũ $3$ hay $4$ ra trước toàn bộ $\ln$ vì chúng chỉ là mũ của từng thừa số riêng lẻ, không phải mũ của cả phân số!`
              }
            },
            {
              stepIndex: 2,
              title: tex`Tách $\ln(A \cdot B) = \ln A + \ln B$ cho cả cụm Tử và cụm Mẫu (ĐÓNG NGOẶC sau dấu trừ!)`,
              actionTag: tex`Tách ln của tích`,
              latex: tex`y = \hlR{\ln(x^3) + \ln\left(\sqrt{x + 1}\right)} - \hlT{\left[\ln\left((x - 2)^4\right) + \ln(e^2)\right]}`,
              transitionLabel: tex`ln(A.B) = ln A + ln B (bọc ngoặc vuông cho phần mẫu!)`,
              explanation: tex`Cụm đầu tách tích thành $\ln(x^3) + \ln(\sqrt{x + 1})$. Cụm thứ hai đứng đằng sau **dấu trừ**, khi tách tích thành tổng **BẮT BUỘC phải bọc ngoặc vuông** $-\left[\ln((x - 2)^4) + \ln(e^2)\right]$!`,
              narrationText: tex`Bước 2: Tách logarit của các tích thành tổng. Cụm tử tách thành ln của x mũ 3 cộng ln của căn x cộng 1. Cụm mẫu vì đứng sau dấu trừ nên bắt buộc phải đóng ngoặc vuông bọc quanh tổng ln của x trừ 2 mũ 4 cộng ln của e bình phương.`,
              durationMs: 5000,
              formulaRefs: [
                {
                  formulaId: 'pre-log-product-quotient-power',
                  role: 'primary',
                  whyUsed: tex`Áp dụng $\ln(A \cdot B) = \ln A + \ln B$ cho cả tử và mẫu.`,
                  mappings: [
                    { symbolLatex: tex`\ln(x^3 \cdot \sqrt{x+1})`, expressionLatex: tex`\ln(x^3) + \ln(\sqrt{x+1})`, note: tex`Tách tích ở tử` },
                    { symbolLatex: tex`\ln((x-2)^4 \cdot e^2)`, expressionLatex: tex`\ln((x-2)^4) + \ln(e^2)`, note: tex`Tách tích ở mẫu (trong ngoặc)` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dưới mẫu có phép nhân của **2 thừa số** $(x - 2)^4$ và $e^2$.`,
                whyThisStep: tex`Cả hai thừa số này đều nằm ở dưới mẫu nên lát nữa phá ngoặc vuông **CẢ HAI đều phải mang dấu TRỪ**!`,
                pitfallToAvoid: tex`Lỗi sai kinh điển số 1: không đóng ngoặc vuông nên viết $-\ln((x-2)^4) + \ln(e^2)$ (biến $e^2$ dưới mẫu thành dấu cộng như thể nó nằm trên tử!).`
              }
            },
            {
              stepIndex: 3,
              title: tex`Phá ngoặc vuông sau dấu trừ và đổi căn $\sqrt{x + 1}$ sang lũy thừa mũ $\dfrac{1}{2}$`,
              actionTag: tex`Phá ngoặc & Đổi căn -> mũ`,
              latex: tex`y = \ln(x^3) + \ln\left(\hlT{(x + 1)^{\frac{1}{2}}}\right) \hlR{- \ln\left((x - 2)^4\right) - \ln(e^2)}`,
              transitionLabel: tex`Đổi dấu ngoặc vuông và viết căn(x+1) = (x+1)^{1/2}`,
              explanation: tex`Phá ngoặc vuông sau dấu trừ: cả hai hạng tử của mẫu đều mang dấu trừ! Đồng thời đổi $\sqrt{x + 1} = (x + 1)^{1/2}$ để chuẩn bị hạ số mũ.`,
              narrationText: tex`Bước 3: Phá ngoặc vuông sau dấu trừ làm cả hai hạng tử của mẫu đều mang dấu trừ. Đồng thời đổi căn bậc hai của x cộng 1 thành mở ngoặc x cộng 1 đóng ngoặc mũ 1 phần 2.`,
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: tex`Phá ngoặc trước dấu trừ $-(U + V) = -U - V$.`,
                  mappings: [
                    { symbolLatex: tex`-[U + V]`, expressionLatex: tex`-\ln((x-2)^4) - \ln(e^2)`, note: tex`Mọi nhân tử ở mẫu đều mang dấu $-$` }
                  ]
                },
                {
                  formulaId: 'pre-pow-zero-neg-frac',
                  role: 'prerequisite',
                  whyUsed: tex`Đổi căn bậc hai sang mũ phân số $\sqrt{u} = u^{1/2}$.`,
                  mappings: [
                    { symbolLatex: tex`\sqrt{x + 1}`, expressionLatex: tex`(x + 1)^{1/2}`, note: tex`Chuẩn bị hạ mũ $1/2$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mẹo kiểm tra nhanh dấu: $x^3$ và $\sqrt{x+1}$ ở trên TỬ $\to$ mang dấu $(+)$; $(x-2)^4$ và $e^2$ ở dưới MẪU $\to$ mang dấu $(-)$!`,
                whyThisStep: tex`Đưa tất cả các ruột của $\ln$ về dạng lũy thừa $U^\alpha$.`,
                pitfallToAvoid: tex`Tuyệt đối không tách tiếp $\ln(x + 1)$ hay $\ln(x - 2)$ vì bên trong đã là tổng/hiệu tối giản!`
              }
            },
            {
              stepIndex: 4,
              title: tex`Áp dụng quy tắc hạ số mũ $\ln(M^\alpha) = \alpha \ln M$ cho từng hạng tử`,
              actionTag: tex`Hạ toàn bộ số mũ`,
              latex: tex`y = \hlR{3}\ln x + \hlR{\frac{1}{2}}\ln(x + 1) - \hlR{4}\ln(x - 2) - \hlT{\ln(e^2)}`,
              transitionLabel: tex`Hạ các số mũ 3, 1/2 và 4 xuống làm hệ số`,
              explanation: tex`Vì trên miền $x > 2$ các cơ số $x > 0$, $x + 1 > 0$ và $x - 2 > 0$ đều đã dương sẵn, ta hạ thẳng các số mũ $3$, $\frac{1}{2}$ và $4$ xuống đứng làm hệ số nhân trước từng chữ $\ln$.`,
              narrationText: tex`Bước 4: Áp dụng quy tắc hạ số mũ của logarit: hạ 3 xuống được 3 ln x, hạ 1 phần 2 xuống được 1 phần 2 ln của x cộng 1, và hạ 4 xuống được trừ 4 ln của x trừ 2.`,
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-log-product-quotient-power',
                  role: 'primary',
                  whyUsed: tex`Áp dụng $\ln(M^\alpha) = \alpha \ln M$ với $M > 0$.`,
                  mappings: [
                    { symbolLatex: tex`\ln(x^3)`, expressionLatex: tex`3\ln x`, note: tex`Hạ mũ $3$` },
                    { symbolLatex: tex`\ln((x+1)^{1/2})`, expressionLatex: tex`\frac{1}{2}\ln(x + 1)`, note: tex`Hạ mũ $1/2$` },
                    { symbolLatex: tex`\ln((x-2)^4)`, expressionLatex: tex`4\ln(x - 2)`, note: tex`Hạ mũ $4$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Các bậc mũ cao và căn thức phức tạp đã biến thành các hệ số hằng $3, \frac{1}{2}, -4$ hiền lành!`,
                whyThisStep: tex`Chú ý: nếu đề chỉ cho $x \neq 2$ (có thể $x < 2$) thì ở مũ chẵn $\ln((x-2)^4)$ phải hạ thành $4\ln|x - 2|$; ở đây đề cho $x > 2 \implies x - 2 > 0$ nên viết thẳng $4\ln(x - 2)$.`,
                pitfallToAvoid: tex`Nhớ đóng ngoặc tròn $\ln(x + 1)$ và $\ln(x - 2)$ (viết $\ln x + 1$ không ngoặc người đọc sẽ hiểu là $(\ln x) + 1$!).`
              }
            },
            {
              stepIndex: 5,
              title: tex`Tính hạng tử hằng số cuối cùng $\ln(e^2) = 2\ln e = 2$`,
              actionTag: tex`Tính ln(e^2) = 2`,
              latex: tex`y = 3\ln x + \frac{1}{2}\ln(x + 1) - 4\ln(x - 2) - \hlA{2 \cdot \ln e}`,
              transitionLabel: tex`Hạ mũ 2 của ln(e^2) = 2 ln e`,
              explanation: tex`Hạ mũ $2$ của $\ln(e^2)$ xuống thành $2 \cdot \ln e$, mà ta đã biết $\ln e = 1$.`,
              narrationText: tex`Bước 5: Ở hạng tử cuối cùng, hạ số mũ 2 của ln e bình phương xuống được trừ 2 nhân ln e.`,
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-log-def-ln',
                  role: 'prerequisite',
                  whyUsed: tex`Sử dụng giá trị cơ bản $\ln e = 1$ (hoặc $\ln(e^2) = 2$ trực tiếp).`,
                  mappings: [
                    { symbolLatex: tex`\ln e`, expressionLatex: tex`1`, note: tex`Logarit của chính cơ số bằng $1$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$\ln(e^\alpha)$ luôn rút gọn sạch chữ $\ln$ và chữ $e$ thành con số $\alpha$.`,
                whyThisStep: tex`Không bao giờ để $\ln e$ tồn đọng trong đáp án cuối cùng.`,
                pitfallToAvoid: tex`Đừng quên dấu trừ phía trước: $-2 \cdot 1 = -2$.`
              }
            },
            {
              stepIndex: 6,
              title: tex`Thay $\ln e = 1$ và kết luận biểu thức khai triển hoàn chỉnh`,
              actionTag: tex`Kết luận`,
              latex: tex`y = \hlR{3\ln x + \frac{1}{2}\ln(x + 1) - 4\ln(x - 2) - 2}`,
              transitionLabel: tex`ln e = 1 => -2 . 1 = -2`,
              explanation: tex`Thay $\ln e = 1$ ta được kết quả tối giản $y = 3\ln x + \frac{1}{2}\ln(x + 1) - 4\ln(x - 2) - 2$. (Bạn thấy sức mạnh chưa: từ dòng này nếu đề bắt tính đạo hàm $y'$, chỉ cần 1 dòng $y' = \frac{3}{x} + \frac{1}{2(x+1)} - \frac{4}{x-2} - 0$ là xong ngay!).`,
              narrationText: tex`Bước 6: Thay ln e bằng 1, ta hoàn tất biểu thức khai triển: y bằng 3 ln x, cộng 1 phần 2 ln của x cộng 1, trừ 4 ln của x trừ 2, trừ 2.`,
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-log-product-quotient-power',
                  role: 'primary',
                  whyUsed: tex`Biểu diễn hoàn chỉnh logarit phức tạp thành tổng/hiệu các $\ln$ bậc nhất.`,
                  mappings: [
                    { symbolLatex: tex`y`, expressionLatex: tex`3\ln x + \frac{1}{2}\ln(x+1) - 4\ln(x-2) - 2`, note: tex`Dừng lại ở đây, không tách $\ln(x \pm a)$!` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Bên trong các dấu $\ln$ chỉ còn lại các nhị thức bậc nhất $x$, $(x+1)$, $(x-2)$.`,
                whyThisStep: tex`Đây là mức phân rã tối đa có thể của logarit.`,
                pitfallToAvoid: tex`Tuyệt đối dừng lại, đừng bao giờ tách $\ln(x + 1)$ thành $\ln x + \ln 1$ nhé!`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'q-log-pqp-1',
          question: tex`Với $a > 0, b > 0$, gom biểu thức $P = 2\ln a - \dfrac{1}{3}\ln b + \ln 5$ về một logarit tự nhiên duy nhất ta được:`,
          options: [
            tex`\ln\left(\frac{2a + 5}{\frac{1}{3}b}\right)`,
            tex`\ln\left(\frac{5a^2}{\sqrt[3]{b}}\right)`,
            tex`\ln\left(\frac{a^2}{5\sqrt[3]{b}}\right)`,
            tex`\ln\left(5a^2 - b^{1/3}\right)`
          ],
          correctIndex: 1,
          explanation: tex`Đưa các hệ số vào làm số mũ trước: $P = \ln(a^2) - \ln(b^{1/3}) + \ln 5 = \ln(a^2) - \ln(\sqrt[3]{b}) + \ln 5$. Sau đó gom về một $\ln$: các hạng tử dấu $(+)$ là $a^2$ và $5$ lên tử, hạng tử dấu $(-)$ là $\sqrt[3]{b}$ xuống mẫu $\implies P = \ln\left(\frac{5a^2}{\sqrt[3]{b}}\right)$.`
        },
        {
          id: 'q-log-pqp-2',
          question: tex`Với $x > 0, y > 0$, khẳng định nào dưới đây là ĐÚNG?`,
          options: [
            tex`\ln(x + y) = \ln x + \ln y`,
            tex`\frac{\ln x}{\ln y} = \ln x - \ln y`,
            tex`(\ln x)^3 = 3\ln x`,
            tex`\ln\left(\frac{1}{x^2}\right) = -2\ln x`
          ],
          correctIndex: 3,
          explanation: tex`Ta có $\ln\left(\frac{1}{x^2}\right) = \ln(x^{-2}) = -2\ln x$ (hoặc $\ln 1 - \ln(x^2) = 0 - 2\ln x = -2\ln x$). Ba đáp án A, B, C chính là 3 ngộ nhận sai lầm kinh điển nhất về logarit!`
        }
      ]
    },

    // =========================================================================
    // 7. pre-log-change-base
    // =========================================================================
    {
      id: 'pre-log-change-base',
      kind: 'prerequisite',
      courseId: 'prereq',
      chapterId: 'prereq-ch3-powers-logs',
      order: 7,
      title: tex`Công thức đổi cơ số Logarit ($\log_a b = \dfrac{\ln b}{\ln a} = \dfrac{1}{\log_b a}$ & Lũy thừa ở cơ số)`,
      shortTitle: tex`Đổi cơ số Logarit $\frac{\ln b}{\ln a}$`,
      level: 'trung-binh',
      gradeOrigin: tex`Toán Lớp 11 / Lớp 12 — Đổi cơ số Logarit`,
      formulaLatex: tex`\log_a b = \frac{\log_c b}{\log_c a} = \frac{\ln b}{\ln a}, \qquad \log_a b = \frac{1}{\log_b a}, \qquad \log_{a^\alpha} b = \frac{1}{\alpha}\log_a b`,
      conditionsLatex: tex`0 < a \neq 1,\; 0 < c \neq 1,\; b > 0 \quad (\text{thêm } b \neq 1 \text{ khi lật } \frac{1}{\log_b a};\; \alpha \neq 0 \text{ ở } \log_{a^\alpha} b)`,
      plainLanguage: tex`Khi trong một bài toán xuất hiện lộn xộn nhiều cơ số khác nhau (như $\log_2, \log_4, \log_x$) hoặc trong Giải tích đại học khi bảng đạo hàm/VCB chuẩn chỉ ưu tiên $\ln$, **Công thức đổi cơ số** giúp bạn chuyển **MỌI logarit cơ số $a$ bất kỳ về thương của hai hàm $\ln$**: **$\log_a b = \frac{\ln b}{\ln a}$** (cách nhớ theo đúng vị trí cao–thấp trên mặt giấy: **$b$ viết ở TRÊN cao thì vào tử $\ln b$, cơ số $a$ viết tụt ở DƯỚI thấp thì xuống mẫu $\ln a$**!). Đặc biệt, nếu số mũ $\alpha$ nằm ở **cơ số dưới chân** ($\log_{a^\alpha} b$), khi bay ra ngoài nó phải nằm ở dưới mẫu là **nghịch đảo $\frac{1}{\alpha}$**!`,
      miniExampleLatex: tex`\log_4 x = \log_{2^2} x = \frac{1}{2}\log_2 x, \qquad \log_2 5 = \frac{\ln 5}{\ln 2}, \qquad \log_2 3 \cdot \log_3 8 = \log_2 8 = 3`,
      miniExampleNote: tex`Trong tích dây chuyền $\log_2 3 \cdot \log_3 8$: viết thành $\frac{\ln 3}{\ln 2} \cdot \frac{\ln 8}{\ln 3}$ thấy $\ln 3$ tự gạch chéo ngay lập tức!`,
      variants: [
        {
          title: tex`Quy tắc nhân dây chuyền (khử chéo cơ số trung gian)`,
          latex: tex`\log_a b \cdot \log_b c = \log_a c, \qquad \log_a b \cdot \log_b a = 1 \quad (0 < a, b \neq 1,\; c > 0)`,
          note: tex`Bản chất chỉ là $\frac{\ln b}{\ln a} \cdot \frac{\ln c}{\ln b} = \frac{\ln c}{\ln a} = \log_a c$ — nhìn qua $\ln$ là không bao giờ cần học vẹt!`
        },
        {
          title: tex`Kết hợp đồng thời số mũ ở cả Cơ số ($a^\alpha$) và Biểu thức ($b^\beta$)`,
          latex: tex`\log_{a^\alpha}(b^\beta) = \frac{\beta}{\alpha} \log_a b \qquad (\alpha \neq 0,\; a, b > 0,\; a \neq 1)`,
          note: tex`Mũ $\beta$ ở trên cao bay ra nằm ở TỬ; mũ $\alpha$ ở dưới chân cơ số bay ra nằm ở MẪU $\to \frac{\beta}{\alpha}\log_a b$! (Hệ quả: $\log_{a^k}(b^k) = \log_a b$, ví dụ $\log_{\sqrt{a}}\sqrt{b} = \log_a b$).`
        },
        {
          title: tex`Đổi hoán vị cơ số trên số mũ: $a^{\log_c b} = b^{\log_c a}$`,
          latex: tex`a^{\log_c b} = b^{\log_c a} \qquad (a > 0,\; b > 0,\; 0 < c \neq 1)`,
          note: tex`Hai đầu mút $a$ (dưới đất) và $b$ (trên ngọn) được phép đổi chỗ cho nhau giữ nguyên cơ số giữa $c$! (Chứng minh 1 dòng: lấy $\ln$ hai vế đều bằng $\frac{\ln b \cdot \ln a}{\ln c}$).`
        }
      ],
      patternRecognition: [
        tex`Trong Giải tích 1, cần tính đạo hàm, nguyên hàm hoặc giới hạn của hàm có cơ số chứa biến hoặc cơ số khác $e$ như $y = \log_x 2 = \frac{\ln 2}{\ln x}$ hoặc $\lim_{x \to 0} \frac{\log_a(1 + x)}{x} = \lim_{x \to 0} \frac{\ln(1 + x)}{x \ln a} = \frac{1}{\ln a}$!`,
        tex`Phương trình hoặc biểu thức chứa nhiều logarit có cơ số là lũy thừa của nhau như $\log_2 x$, $\log_4 x$, $\log_{1/2} x$, $\log_{\sqrt{2}} x$.`,
        tex`Tích các logarit nối đuôi nhau kiểu $\log_2 3 \cdot \log_3 5 \cdot \log_5 16$ hoặc phân số nghịch đảo $\frac{1}{\log_x a} = \log_a x$.`
      ],
      patternKeywords: [
        'doi co so logarit', 'log_a b = ln b / ln a', '1 / log_b a',
        'log_(a^alpha) b', 'nhan day chuyen logarit', 'log_x a'
      ],
      examTips: [
        tex`**Chiêu tối thượng cho Giải tích Đại học**: Hễ gặp bất kỳ $\log_a(\dots)$ hay đặc biệt là **cơ số chứa biến $x$** như $\log_x(x + 1)$ trong bài Giới hạn, Đạo hàm hay Tích phân, việc đầu tiên là **đổi sạch về $\ln$ bằng $\frac{\ln(\dots)}{\ln(\dots)}$**! Ví dụ $(\log_x 2)' = \left(\frac{\ln 2}{\ln x}\right)' = -\frac{\ln 2}{x \ln^2 x}$ — giải quyết trong 3 giây mà không cần bất kỳ công thức mới nào!`,
        tex`Gặp cơ số phân số nghịch đảo $\log_{\frac{1}{a}} b$: viết ngay $\frac{1}{a} = a^{-1} \implies \log_{a^{-1}} b = \frac{1}{-1}\log_a b = -\log_a b$!`
      ],
      classicMistakes: [
        tex`Đưa số mũ $\alpha$ ở cơ số $\log_{a^\alpha} b$ ra ngoài thành phép nhân $\alpha \log_a b$ thay vì $\frac{1}{\alpha}\log_a b$: ví dụ viết sai $\log_4 x = \log_{2^2} x = 2\log_2 x$ (đúng phải là **$\frac{1}{2}\log_2 x$**!).`,
        tex`Viết lộn tử và mẫu khi đổi cơ số: viết $\log_a b = \frac{\ln a}{\ln b}$! Hãy luôn nhớ hình ảnh thị giác: chữ $b$ đứng cao hơn chữ $a$ nên $\ln b$ ở trên tử, $\ln a$ ở dưới mẫu.`
      ],
      prerequisiteIds: ['pre-arith-frac-muldiv', 'pre-pow-zero-neg-frac', 'pre-log-def-ln', 'pre-log-product-quotient-power'],
      relatedFormulaIds: ['pre-deriv-exp-log', 'pre-lim-infinitesimals-basic'],
      workedExamples: [
        {
          id: 'ex-log-cb-1',
          difficulty: 'trung-binh',
          title: tex`Đưa các cơ số lũy thừa, căn và phân số về cùng cơ số $\log_2 x$ để giải phương trình`,
          problemStatement: tex`Tìm nghiệm thực $x$ của phương trình logarit hỗn hợp nhiều cơ số sau:`,
          problemLatex: tex`\log_2 x + \log_4 x + \log_{\frac{1}{2}} x + \log_{\sqrt{2}} x = \frac{5}{2}`,
          goalSummary: tex`Đặt điều kiện $x > 0$, đổi tất cả các cơ số $4 = 2^2$, $\frac{1}{2} = 2^{-1}$ và $\sqrt{2} = 2^{1/2}$ về lũy thừa của cơ số gốc $2$, dùng $\log_{a^\alpha} x = \frac{1}{\alpha}\log_a x$ để đưa về một ẩn duy nhất $\log_2 x$ rồi giải.`,
          finalAnswerLatex: tex`x = 2`,
          steps: [
            {
              stepIndex: 1,
              title: tex`Đặt điều kiện xác định và đổi mọi cơ số về lũy thừa của cơ số gốc $2$`,
              actionTag: tex`ĐKXĐ & Chuẩn hóa cơ số 2`,
              latex: tex`\text{ĐKXĐ: } \hlA{x > 0}. \quad \text{PT} \iff \log_2 x + \log_{\hlT{2^2}} x + \log_{\hlT{2^{-1}}} x + \log_{\hlT{2^{1/2}}} x = \frac{5}{2}`,
              transitionLabel: tex`Đề bài -> 4 = 2^2, 1/2 = 2^{-1}, căn 2 = 2^{1/2}`,
              explanation: tex`Biểu thức lấy logarit là $x$ nên ĐKXĐ là $x > 0$. Bốn cơ số $2, 4, \frac{1}{2}, \sqrt{2}$ đều là họ hàng lũy thừa của số $2$: ta viết $4 = 2^2$, $\frac{1}{2} = 2^{-1}$, và $\sqrt{2} = 2^{\frac{1}{2}}$.`,
              narrationText: tex`Bước 1: Đặt điều kiện xác định x lớn hơn 0. Nhận thấy các cơ số đều là lũy thừa của 2, ta đổi 4 thành 2 bình phương, 1 phần 2 thành 2 mũ âm 1, và căn 2 thành 2 mũ 1 phần 2.`,
              durationMs: 4700,
              formulaRefs: [
                {
                  formulaId: 'pre-log-def-ln',
                  role: 'prerequisite',
                  whyUsed: tex`Điều kiện tồn tại của $\log_a x$ là $x > 0$.`,
                  mappings: [
                    { symbolLatex: tex`b > 0`, expressionLatex: tex`x > 0`, note: tex`Điều kiện xác định` }
                  ]
                },
                {
                  formulaId: 'pre-pow-zero-neg-frac',
                  role: 'prerequisite',
                  whyUsed: tex`Đổi $\frac{1}{2} = 2^{-1}$ và $\sqrt{2} = 2^{1/2}$.`,
                  mappings: [
                    { symbolLatex: tex`4,\; \frac{1}{2},\; \sqrt{2}`, expressionLatex: tex`2^2,\; 2^{-1},\; 2^{1/2}`, note: tex`Đồng bộ cơ số $2$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Các cơ số $2, 4, \frac{1}{2}, \sqrt{2}$ khác nhau nhưng cùng chung cơ số nguyên tố $2$.`,
                whyThisStep: tex`Chỉ khi đưa toàn bộ về cùng $\log_2 x$ thì ta mới cộng trừ các logarit này được!`,
                pitfallToAvoid: tex`Luôn viết dòng ĐKXĐ $x > 0$ đầu tiên cho mọi phương trình logarit.`
              }
            },
            {
              stepIndex: 2,
              title: tex`Đưa số mũ từ dưới chân cơ số ra ngoài làm NGHỊCH ĐẢO $\dfrac{1}{\alpha}$`,
              actionTag: tex`Áp dụng log_{a^k} x = (1/k) log_a x`,
              latex: tex`\log_2 x + \hlR{\frac{1}{2}}\log_2 x + \hlR{\frac{1}{-1}}\log_2 x + \hlR{\frac{1}{\frac{1}{2}}}\log_2 x = \frac{5}{2}`,
              transitionLabel: tex`Mũ ở cơ số ra ngoài thành 1/alpha`,
              explanation: tex`Áp dụng công thức $\log_{a^\alpha} b = \frac{1}{\alpha}\log_a b$ cho từng số hạng: mũ $2$ ra ngoài thành $\frac{1}{2}$; mũ $-1$ ra ngoài thành $\frac{1}{-1}$; mũ $\frac{1}{2}$ ra ngoài thành $\frac{1}{1/2}$.`,
              narrationText: tex`Bước 2: Đưa số mũ ở cơ số ra ngoài dưới dạng nghịch đảo 1 phần alpha: mũ 2 ra ngoài thành 1 phần 2; mũ âm 1 ra ngoài thành 1 phần âm 1; và mũ 1 phần 2 ra ngoài thành 1 chia cho 1 phần 2.`,
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'pre-log-change-base',
                  role: 'primary',
                  whyUsed: tex`Áp dụng trực tiếp $\log_{2^\alpha} x = \frac{1}{\alpha}\log_2 x$.`,
                  mappings: [
                    { symbolLatex: tex`\alpha = 2`, expressionLatex: tex`\frac{1}{2}\log_2 x`, note: tex`Từ $\log_4 x$` },
                    { symbolLatex: tex`\alpha = -1`, expressionLatex: tex`\frac{1}{-1}\log_2 x`, note: tex`Từ $\log_{1/2} x$` },
                    { symbolLatex: tex`\alpha = \frac{1}{2}`, expressionLatex: tex`\frac{1}{1/2}\log_2 x`, note: tex`Từ $\log_{\sqrt{2}} x$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Số mũ nằm ở **cơ số dưới thấp** thì đi ra ngoài phải chui xuống **mẫu số**!`,
                whyThisStep: tex`Viết rõ $\frac{1}{1/2}$ ở bước này giúp người mất gốc không bao giờ nhẩm nhầm $\log_{\sqrt{2}} x$ thành $\frac{1}{2}\log_2 x$!`,
                pitfallToAvoid: tex`Nhìn kỹ sự đối lập: $\log_4 x = \frac{1}{2}\log_2 x$, còn $\log_{\sqrt{2}} x$ lát nữa lật ngược $\frac{1}{1/2}$ lại ra **$2\log_2 x$**!`
              }
            },
            {
              stepIndex: 3,
              title: tex`Làm gọn các hệ số đứng trước $\log_2 x$`,
              actionTag: tex`Thu gọn từng hệ số`,
              latex: tex`\hlC{\log_2 x} + \frac{1}{2}\log_2 x \hlC{- \log_2 x} + \hlR{2}\log_2 x = \frac{5}{2}`,
              transitionLabel: tex`1/(-1) = -1 và 1/(1/2) = 2`,
              explanation: tex`Ta có $\frac{1}{-1} = -1$, và nghịch đảo của phân số $\frac{1}{1/2} = 1 \cdot \frac{2}{1} = 2$. Đáng chú ý: $+\log_2 x$ ở đầu và $-\log_2 x$ ở hạng tử thứ ba đối nhau nên **tự triệt tiêu sạch**!`,
              narrationText: tex`Bước 3: Làm gọn các hệ số: 1 chia âm 1 bằng trừ 1; 1 chia cho 1 phần 2 nhân nghịch đảo bằng 2. Ta thấy dương log cơ số 2 của x và trừ log cơ số 2 của x tự triệt tiêu nhau bằng 0.`,
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-muldiv',
                  role: 'prerequisite',
                  whyUsed: tex`Tính phân số tầng $\frac{1}{1/2} = 2$.`,
                  mappings: [
                    { symbolLatex: tex`\frac{1}{1/2}`, expressionLatex: tex`2`, note: tex`Nhân nghịch đảo` }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: tex`Triệt tiêu hai hạng tử đối nhau $\log_2 x - \log_2 x = 0$.`,
                  mappings: [
                    { symbolLatex: tex`A - A`, expressionLatex: tex`\log_2 x - \log_2 x = 0`, note: tex`Đỡ phải quy đồng 2 hạng tử` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$\log_2 x$ và $\log_{1/2} x = -\log_2 x$ cộng lại lúc nào cũng bằng $0$!`,
                whyThisStep: tex`Nhìn ra cặp triệt tiêu giúp phép cộng phân số còn lại cực nhẹ.`,
                pitfallToAvoid: tex`Đừng nhầm $\frac{1}{1/2}$ thành $\frac{1}{2}$!`
              }
            },
            {
              stepIndex: 4,
              title: tex`Đặt $\log_2 x$ làm nhân tử chung và cộng hai hệ số còn lại`,
              actionTag: tex`Gom hệ số log_2 x`,
              latex: tex`\hlT{\left(\frac{1}{2} + 2\right)}\log_2 x = \frac{5}{2} \iff \hlR{\frac{5}{2}}\log_2 x = \frac{5}{2}`,
              transitionLabel: tex`1/2 + 2 = (1 + 4)/2 = 5/2`,
              explanation: tex`Đặt $\log_2 x$ làm nhân tử chung cho hai hạng tử còn lại: $\left(\frac{1}{2} + 2\right)\log_2 x = \frac{1 + 4}{2}\log_2 x = \frac{5}{2}\log_2 x$.`,
              narrationText: tex`Bước 4: Đặt log cơ số 2 của x làm nhân tử chung, lấy 1 phần 2 cộng 2 quy đồng bằng 5 phần 2. Ta thu được 5 phần 2 nhân log cơ số 2 của x bằng 5 phần 2.`,
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: tex`Đặt $\log_2 x$ làm nhân tử chung để gộp hệ số.`,
                  mappings: [
                    { symbolLatex: tex`\frac{1}{2} + 2`, expressionLatex: tex`\frac{5}{2}`, note: tex`Khớp khít hệ số vế phải!` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cả hai vế đều xuất hiện hệ số $\frac{5}{2}$ đẹp như mơ!`,
                whyThisStep: tex`Cô lập hoàn toàn $\log_2 x$.`,
                pitfallToAvoid: tex`Quy đồng $\frac{1}{2} + 2 = \frac{1 + 2 \cdot 2}{2} = \frac{5}{2}$ (không phải $\frac{3}{2}$).`
              }
            },
            {
              stepIndex: 5,
              title: tex`Chia cả hai vế cho $\dfrac{5}{2}$ để tìm giá trị của $\log_2 x$`,
              actionTag: tex`Giải tìm log_2 x`,
              latex: tex`\log_2 x = \frac{\hlC{5/2}}{\hlC{5/2}} = \hlR{1}`,
              transitionLabel: tex`Chia hai vế cho 5/2 != 0`,
              explanation: tex`Chia cả hai vế cho hệ số $\frac{5}{2} \neq 0$, ta được phương trình logarit cơ bản nhất: $\log_2 x = 1$.`,
              narrationText: tex`Bước 5: Chia cả hai vế cho 5 phần 2, ta được log cơ số 2 của x bằng 1.`,
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-transpose',
                  role: 'prerequisite',
                  whyUsed: tex`Áp dụng $a \cdot U = a \iff U = 1$ (với $a = \frac{5}{2} \neq 0$).`,
                  mappings: [
                    { symbolLatex: tex`\log_2 x`, expressionLatex: tex`1`, note: tex`Phương trình logarit cơ bản` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hai số giống hệt nhau $\frac{5}{2}$ chia cho nhau bằng **$1$** (không phải bằng $0$!).`,
                whyThisStep: tex`Đưa về định nghĩa cơ bản $\log_a x = c$.`,
                pitfallToAvoid: tex`Cẩn thận kẻo chuyển vế nhầm thành $\frac{5}{2} - \frac{5}{2} = 0$! Ở đây $\frac{5}{2}$ đang **nhân** với $\log_2 x$ nên chia phải bằng $1$.`
              }
            },
            {
              stepIndex: 6,
              title: tex`Dùng định nghĩa $\log_a x = c \iff x = a^c$ để tìm $x$ và đối chiếu ĐKXĐ`,
              actionTag: tex`Mũ hóa & Kết luận`,
              latex: tex`x = \hlA{2^1} = \hlR{2} \quad \hlA{(\text{thỏa mãn } x > 0)}`,
              transitionLabel: tex`log_2 x = 1 <=> x = 2^1 = 2`,
              explanation: tex`Theo định nghĩa logarit: $\log_2 x = 1 \iff x = 2^1 = 2$. Đối chiếu với ĐKXĐ $x > 0$ thấy $2 > 0$ hoàn toàn thỏa mãn. Vậy phương trình có nghiệm duy nhất $x = 2$.`,
              narrationText: tex`Bước 6: Theo định nghĩa logarit, log cơ số 2 của x bằng 1 tương đương với x bằng 2 mũ 1 bằng 2. Đối chiếu điều kiện x lớn hơn 0 thấy thỏa mãn. Vậy nghiệm duy nhất của phương trình là x bằng 2.`,
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-log-def-ln',
                  role: 'prerequisite',
                  whyUsed: tex`Áp dụng định nghĩa $\log_a b = c \iff b = a^c$.`,
                  mappings: [
                    { symbolLatex: tex`a,\; c`, expressionLatex: tex`2,\; 1`, note: tex`$x = 2^1 = 2$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hoặc nhớ ngay giá trị đặc biệt $\log_a a = 1 \implies \log_2 2 = 1 \implies x = 2$!`,
                whyThisStep: tex`Thay thử ngược $x = 2$ vào đề bài: $1 + \frac{1}{2} - 1 + 2 = \frac{5}{2}$, đúng tuyệt đối!`,
                pitfallToAvoid: tex`Đừng nhầm $\log_2 x = 1 \implies x = 2^0 = 1$ (khi nào $\log_2 x = 0$ thì mới có $x = 1$!).`
              }
            }
          ]
        },
        {
          id: 'ex-log-cb-2',
          difficulty: 'de',
          title: tex`Đổi về $\ln$ để rút gọn tích dây chuyền & nghịch đảo logarit không dùng máy tính`,
          problemStatement: tex`Tính giá trị chính xác của biểu thức số sau bằng công thức đổi cơ số và nghịch đảo logarit:`,
          problemLatex: tex`K = \log_3 5 \cdot \log_5 7 \cdot \log_7 9 + \frac{1}{\log_2 10} + \frac{1}{\log_5 10}`,
          goalSummary: tex`Đổi cụm tích 3 logarit sang thương các $\ln$ để gạch chéo dây chuyền, dùng $\frac{1}{\log_b a} = \log_a b$ lật hai phân số sau về cùng cơ số $10$, rồi gộp $\log_{10} 2 + \log_{10} 5 = \log_{10}(2 \cdot 5) = 1$.`,
          finalAnswerLatex: tex`K = 3`,
          steps: [
            {
              stepIndex: 1,
              title: tex`Đổi cả 3 thừa số trong tích đầu tiên sang thương của $\ln$ bằng $\log_a b = \dfrac{\ln b}{\ln a}$`,
              actionTag: tex`Đổi tích sang ln`,
              latex: tex`K = \hlR{\frac{\ln 5}{\ln 3} \cdot \frac{\ln 7}{\ln 5} \cdot \frac{\ln 9}{\ln 7}} + \hlT{\frac{1}{\log_2 10} + \frac{1}{\log_5 10}}`,
              transitionLabel: tex`Đề bài -> Áp dụng log_a b = ln b / ln a`,
              explanation: tex`Áp dụng $\log_a b = \frac{\ln b}{\ln a}$ cho từng thừa số trong tích: $\log_3 5 = \frac{\ln 5}{\ln 3}$, $\log_5 7 = \frac{\ln 7}{\ln 5}$, và $\log_7 9 = \frac{\ln 9}{\ln 7}$.`,
              narrationText: tex`Bước 1: Đổi cả ba thừa số trong tích đầu tiên về logarit tự nhiên ln: ln 5 phần ln 3, nhân ln 7 phần ln 5, nhân ln 9 phần ln 7.`,
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-log-change-base',
                  role: 'primary',
                  whyUsed: tex`Áp dụng công thức đổi cơ số vạn năng $\log_a b = \frac{\ln b}{\ln a}$.`,
                  mappings: [
                    { symbolLatex: tex`\log_3 5,\; \log_5 7,\; \log_7 9`, expressionLatex: tex`\frac{\ln 5}{\ln 3},\; \frac{\ln 7}{\ln 5},\; \frac{\ln 9}{\ln 7}`, note: tex`Lộ rõ các cặp chéo giống nhau` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Các số $5$ và $7$ vừa xuất hiện ở trên ngọn thừa số trước, vừa xuất hiện ở dưới chân cơ số thừa số sau!`,
                whyThisStep: tex`Chuyển hết về $\ln$ biến phép nhân logarit thành phép rút gọn phân số quen thuộc.`,
                pitfallToAvoid: tex`Nhớ số ở trên vào tử, cơ số dưới chân vào mẫu!`
              }
            },
            {
              stepIndex: 2,
              title: tex`Rút gọn chéo các nhân tử $\ln 5$ và $\ln 7$ trong tích`,
              actionTag: tex`Khử chéo dây chuyền`,
              latex: tex`K = \frac{\hlC{\ln 5}}{\ln 3} \cdot \frac{\hlC{\ln 7}}{\hlC{\ln 5}} \cdot \frac{\ln 9}{\hlC{\ln 7}} + \frac{1}{\log_2 10} + \frac{1}{\log_5 10} = \hlR{\frac{\ln 9}{\ln 3}} + \frac{1}{\log_2 10} + \frac{1}{\log_5 10}`,
              transitionLabel: tex`Triệt tiêu ln 5 và ln 7`,
              explanation: tex`Vì $\ln 5 \neq 0$ và $\ln 7 \neq 0$, ta gạch chéo cặp $\ln 5$ và cặp $\ln 7$, cả tích 3 logarit co gọn lại chỉ còn $\frac{\ln 9}{\ln 3}$.`,
              narrationText: tex`Bước 2: Rút gọn chéo ln 5 trên tử với ln 5 dưới mẫu, và ln 7 trên tử với ln 7 dưới mẫu. Toàn bộ tích chỉ còn lại ln 9 chia cho ln 3.`,
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-muldiv',
                  role: 'prerequisite',
                  whyUsed: tex`Rút gọn thừa số chung khác $0$ khi nhân các phân số.`,
                  mappings: [
                    { symbolLatex: tex`\ln 5,\; \ln 7`, expressionLatex: tex`\text{Triệt tiêu}`, note: tex`Còn lại đầu $\ln 9$ và cuối $\ln 3$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dây chuyền nối đuôi từ cơ số đầu $3$ tới số cuối $9$.`,
                whyThisStep: tex`Không cần biết $\ln 5$ hay $\ln 7$ lẻ bằng bao nhiêu vì chúng đã tự hủy diệt nhau!`,
                pitfallToAvoid: tex`**CẢNH BÁO**: Tới $\frac{\ln 9}{\ln 3}$, tuyệt đối KHÔNG ĐƯỢC gạch chữ $\ln$ rồi lấy $\frac{9}{3} = 3$ đâu nhé ($\ln 9$ là một hàm, không phải $\ln \times 9$)!`
              }
            },
            {
              stepIndex: 3,
              title: tex`Viết $9 = 3^2$ để hạ số mũ và rút gọn $\dfrac{\ln 9}{\ln 3} = 2$`,
              actionTag: tex`Biến đổi ln(3^2) = 2 ln 3`,
              latex: tex`K = \frac{\ln(\hlT{3^2})}{\ln 3} + \frac{1}{\log_2 10} + \frac{1}{\log_5 10} = \frac{2\,\hlC{\ln 3}}{\hlC{\ln 3}} + \frac{1}{\log_2 10} + \frac{1}{\log_5 10} = \hlR{2} + \frac{1}{\log_2 10} + \frac{1}{\log_5 10}`,
              transitionLabel: tex`ln 9 = ln(3^2) = 2 ln 3; rút gọn ln 3`,
              explanation: tex`Để rút gọn hợp lệ $\frac{\ln 9}{\ln 3}$, ta viết $9 = 3^2 \implies \ln(3^2) = 2\ln 3$, sau đó mới gạch bỏ nhân tử $\ln 3 \neq 0$ với mẫu số để được kết quả bằng $2$.`,
              narrationText: tex`Bước 3: Đổi số 9 thành 3 bình phương và hạ số mũ 2 ra trước ln được 2 ln 3, rút gọn nhân tử chung ln 3 với mẫu số ta thu được số 2.`,
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-log-product-quotient-power',
                  role: 'prerequisite',
                  whyUsed: tex`Áp dụng $\ln(3^2) = 2\ln 3$ rồi rút gọn $\ln 3$.`,
                  mappings: [
                    { symbolLatex: tex`\frac{\ln(3^2)}{\ln 3}`, expressionLatex: tex`\frac{2\ln 3}{\ln 3} = 2`, note: tex`Tích 3 logarit đầu bằng $2$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$9 = 3^2$ là lũy thừa của $3$ nên $\frac{\ln 9}{\ln 3} = 2$ (thấy chưa: nếu lúc nãy gạch bậy chữ $\ln$ ra $\frac{9}{3} = 3$ là sai bét ngay!).`,
                whyThisStep: tex`Minh họa cực kỳ trực quan sự khác biệt giữa $\frac{\ln 9}{\ln 3} = 2$ và $\frac{9}{3} = 3$!`,
                pitfallToAvoid: tex`Khắc sâu bài học này: không bao giờ rút gọn số bên trong hai chữ $\ln$ chia nhau nếu chưa đưa về cùng cơ số mũ.`
              }
            },
            {
              stepIndex: 4,
              title: tex`Lật hai phân số nghịch đảo phía sau bằng $\dfrac{1}{\log_b a} = \log_a b$`,
              actionTag: tex`Lật nghịch đảo đổi cơ số`,
              latex: tex`K = 2 + \hlR{\log_{10} 2} + \hlR{\log_{10} 5}`,
              transitionLabel: tex`1 / log_2 10 = log_{10} 2 và 1 / log_5 10 = log_{10} 5`,
              explanation: tex`Hai phân số $\frac{1}{\log_2 10}$ và $\frac{1}{\log_5 10}$ đang bị khác cơ số ở mẫu ($2$ và $5$), nhưng lại có chung số $10$! Áp dụng $\frac{1}{\log_b a} = \log_a b$, ta lật cả hai lên tử thành **cùng cơ số $10$**: $\log_{10} 2 + \log_{10} 5$!`,
              narrationText: tex`Bước 4: Áp dụng công thức nghịch đảo logarit cho hai phân số phía sau: 1 chia log cơ số 2 của 10 lật thành log cơ số 10 của 2; và 1 chia log cơ số 5 của 10 lật thành log cơ số 10 của 5.`,
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-log-change-base',
                  role: 'primary',
                  whyUsed: tex`Áp dụng $\frac{1}{\log_b a} = \log_a b$ để đưa về chung cơ số $a = 10$.`,
                  mappings: [
                    { symbolLatex: tex`\frac{1}{\log_2 10}`, expressionLatex: tex`\log_{10} 2`, note: tex`Đổi chỗ $2$ và $10$` },
                    { symbolLatex: tex`\frac{1}{\log_5 10}`, expressionLatex: tex`\log_{10} 5`, note: tex`Đổi chỗ $5$ và $10$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dưới mẫu của các phân số $\frac{1}{\log_{b_i} A}$ đều có chung biểu thức $A = 10$!`,
                whyThisStep: tex`Một cú lật nghịch đảo vừa xóa sạch phân số, vừa biến các cơ số khác nhau ($2, 5$) thành cùng một cơ số chung ($10$)!`,
                pitfallToAvoid: tex`Khi lật $\frac{1}{\log_2 10}$ lên tử thì $2$ và $10$ phải hoán đổi vị trí cho nhau thành $\log_{10} 2$.`
              }
            },
            {
              stepIndex: 5,
              title: tex`Gộp tổng hai logarit cùng cơ số $10$ thành logarit của một tích`,
              actionTag: tex`Gộp tổng logarit`,
              latex: tex`K = 2 + \hlT{\log_{10}(2 \cdot 5)} = 2 + \hlR{\log_{10} 10}`,
              transitionLabel: tex`log_{10} 2 + log_{10} 5 = log_{10}(2 . 5) = log_{10} 10`,
              explanation: tex`Vì $\log_{10} 2$ và $\log_{10} 5$ đã cùng cơ số $10$, ta áp dụng chiều ngược $\log_a M + \log_a N = \log_a(M \cdot N)$ được $\log_{10}(2 \cdot 5) = \log_{10} 10$.`,
              narrationText: tex`Bước 5: Gộp tổng hai logarit cùng cơ số 10 thành logarit của tích: log cơ số 10 của 2 nhân 5 bằng log cơ số 10 của 10.`,
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'pre-log-product-quotient-power',
                  role: 'prerequisite',
                  whyUsed: tex`Gom tổng $\log_a M + \log_a N = \log_a(MN)$ với $a = 10$.`,
                  mappings: [
                    { symbolLatex: tex`M \cdot N`, expressionLatex: tex`2 \cdot 5 = 10`, note: tex`Trùng khít với cơ số $10$!` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tích $2 \cdot 5 = 10$ vừa khéo trùng khít với cơ số $10$!`,
                whyThisStep: tex`Tạo ra cấu trúc $\log_a a = 1$.`,
                pitfallToAvoid: tex`Tổng hai logarit gộp thành logarit của **TÍCH** $2 \cdot 5 = 10$, đừng cộng ruột thành $\log_{10}(2 + 5) = \log_{10} 7$ nhé!`
              }
            },
            {
              stepIndex: 6,
              title: tex`Áp dụng $\log_a a = 1$ và cộng ra đáp số cuối cùng`,
              actionTag: tex`Kết luận`,
              latex: tex`K = 2 + \hlA{1} = \hlR{3}`,
              transitionLabel: tex`log_{10} 10 = 1 => 2 + 1 = 3`,
              explanation: tex`Ta có $\log_{10} 10 = 1$, vậy $K = 2 + 1 = 3$.`,
              narrationText: tex`Bước 6: Vì log cơ số 10 của 10 bằng 1, ta lấy 2 cộng 1 thu được đáp số chính xác cuối cùng bằng 3.`,
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-log-def-ln',
                  role: 'prerequisite',
                  whyUsed: tex`Áp dụng giá trị đặc biệt $\log_a a = 1$ với $a = 10$.`,
                  mappings: [
                    { symbolLatex: tex`\log_{10} 10`, expressionLatex: tex`1`, note: tex`$10^1 = 10$` }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Một biểu thức toàn số vô tỉ phức tạp $\log_3 5, \log_5 7\dots$ nhưng rút gọn ra đúng số nguyên $3$!`,
                whyThisStep: tex`Hoàn tất bài toán tinh gọn không cần một phím máy tính nào.`,
                pitfallToAvoid: tex`Nhớ $\log_{10} 10 = 1$ (còn $\log_{10} 1 = 0$).`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'q-log-cb-1',
          question: tex`Giá trị rút gọn của tổng hai nghịch đảo $S = \dfrac{1}{\log_2 6} + \dfrac{1}{\log_3 6}$ bằng:`,
          options: [
            tex`6`,
            tex`5`,
            tex`1`,
            tex`\frac{1}{6}`
          ],
          correctIndex: 2,
          explanation: tex`Áp dụng $\frac{1}{\log_b a} = \log_a b$: ta lật $\frac{1}{\log_2 6} = \log_6 2$ và $\frac{1}{\log_3 6} = \log_6 3$. Khi đó cả hai đã về **cùng cơ số $6$**: $S = \log_6 2 + \log_6 3 = \log_6(2 \cdot 3) = \log_6 6 = 1$!`
        },
        {
          id: 'q-log-cb-2',
          question: tex`Với $0 < a \neq 1$ và $x > 0$, biểu thức $\log_{a^3}\left(x^2\right)$ bằng biểu thức nào sau đây?`,
          options: [
            tex`6\log_a x`,
            tex`\frac{2}{3}\log_a x`,
            tex`\frac{3}{2}\log_a x`,
            tex`(2 - 3)\log_a x`
          ],
          correctIndex: 1,
          explanation: tex`Số mũ $2$ của $x^2$ ở trên cao bay ra nằm ở TỬ, còn số mũ $3$ ở dưới chân cơ số $a^3$ bay ra nằm ở MẪU: $\log_{a^3}(x^2) = \frac{2}{3}\log_a x$.`
        }
      ]
    }
  ];

  if (typeof window !== 'undefined' && window.MathRegistry) {
    window.MathRegistry.registerFormulas(FORMULAS);
  }
})();
