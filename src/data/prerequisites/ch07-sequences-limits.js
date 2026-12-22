(function () {
  'use strict';
  const tex = String.raw;

  const FORMULAS = [
    // ==================== 1. CẤP SỐ CỘNG, CẤP SỐ NHÂN & TỔNG LÙI VÔ HẠN ====================
    {
      id: 'pre-seq-arithmetic-geometric',
      kind: 'prerequisite',
      courseId: 'prereq',
      chapterId: 'prereq-ch7-sequences-limits',
      order: 1,
      gradeOrigin: 'Toán Lớp 11 — Cấp số cộng, Cấp số nhân và Tổng cấp số nhân lùi vô hạn',
      title: 'Cấp số cộng (CSC), Cấp số nhân (CSN) & Tổng Cấp số nhân lùi vô hạn',
      shortTitle: 'Cấp số cộng & Cấp số nhân',
      level: 'co-ban',
      formulaLatex: tex`\text{CSC: } u_n = u_1 + (n-1)d, \; S_n = \frac{n(u_1 + u_n)}{2}; \quad \text{CSN: } u_n = u_1 q^{n-1}, \; S_n = u_1\frac{1 - q^n}{1 - q}; \quad S_\infty = \frac{u_1}{1 - q} \; (|q| < 1)`,
      conditionsLatex: tex`n \in \mathbb{N}^*; \quad \text{với tổng hữu hạn CSN cần } q \neq 1 \; (\text{nếu } q = 1 \text{ thì } S_n = n\cdot u_1); \quad \text{tổng lùi vô hạn BẮT BUỘC } |q| < 1`,
      plainLanguage: tex`Hai mô hình dãy số nền tảng nhất Toán học rất dễ phân biệt:
- **Cấp số cộng (CSC):** Bước lên cầu thang đều đặn bằng phép **CỘNG** một khoảng cố định $d$ (công sai). Từ bậc $1$ lên bậc $n$ đi qua $(n - 1)$ bước nên $u_n = u_1 + (n - 1)d$; tổng $n$ số hạng bằng *"Số đầu cộng số cuối, nhân số số hạng rồi chia đôi"*!
- **Cấp số nhân (CSN):** Sinh sôi theo hàm mũ bằng phép **NHÂN** một tỉ số cố định $q$ (công bội), nên $u_n = u_1 \cdot q^{n - 1}$. Đặc biệt khi $|q| < 1$ (như $q = \frac{1}{2}, -\frac{1}{3}$), khi $n \to +\infty$ thì $q^n \to 0$ biến mất, tổng vô hạn số hạng hội tụ về công thức thần thánh **$"S = \frac{\text{Số hạng ĐẦU TIÊN}}{1 - \text{Công bội}}" = \frac{u_1}{1 - q}$** — chính là nguồn gốc của chuỗi hình học $\sum_{n=0}^{\infty} x^n = \frac{1}{1 - x}$ trong Toán cao cấp 2!`,
      miniExampleLatex: tex`1 + \frac{1}{2} + \frac{1}{4} + \frac{1}{8} + \cdots = \frac{1}{1 - \frac{1}{2}} = 2 \qquad \left(u_1 = 1,\; q = \frac{1}{2},\; |q| < 1\right)`,
      miniExampleNote: tex`Số hạng đầu là $1$, mỗi bước nhân thêm $q = \frac{1}{2}$ nên tổng vô hạn bằng $\frac{1}{1 - 1/2} = 2$!`,
      variants: [
        {
          title: 'Hai cách viết tổng n số hạng đầu của Cấp số cộng (khi biết u_n hoặc khi chỉ biết d)',
          latex: tex`S_n = \frac{n(u_1 + u_n)}{2} = \frac{n\big[2u_1 + (n - 1)d\big]}{2}`,
          note: tex`Cách đếm số số hạng $n$ từ số đầu đến số cuối cách đều $d$: **$n = \frac{\text{Số cuối} - \text{Số đầu}}{d} + 1$** (đừng bao giờ quên $+ 1$!).`
        },
        {
          title: 'Chuỗi hình học (Chuỗi lũy thừa Maclaurin kinh điển nhất Giải tích!)',
          latex: tex`\sum_{k=0}^{\infty} x^k = 1 + x + x^2 + x^3 + \cdots = \frac{1}{1 - x} \quad (\forall x \in (-1, 1))`,
          note: tex`Thay $x$ bằng $-x^2$ ta có ngay khai triển Maclaurin $\frac{1}{1 + x^2} = 1 - x^2 + x^4 - x^6 + \cdots$ ($|x| < 1$) trong 2 giây!`
        },
        {
          title: 'Tính chất trung bình cộng (CSC) và trung bình nhân (CSN) của 3 số hạng liên tiếp',
          latex: tex`\text{CSC: } u_{k-1} + u_{k+1} = 2u_k; \qquad \text{CSN: } u_{k-1} \cdot u_{k+1} = u_k^2`,
          note: tex`Dùng để kiểm tra nhanh một dãy số cho trước có phải là cấp số cộng hay cấp số nhân hay không.`
        }
      ],
      patternRecognition: [
        tex`Tính tổng chuỗi số vô hạn có lũy thừa bậc $n$ ở tử và mẫu như $\sum_{n=1}^{\infty} \frac{2^n + (-1)^n}{5^n}$: tách thành hai cấp số nhân lùi vô hạn $\sum \left(\frac{2}{5}\right)^n + \sum \left(-\frac{1}{5}\right)^n$!`,
        tex`Khai triển hàm phân thức hữu tỉ $\frac{A}{a - bx}$ thành chuỗi lũy thừa Taylor/Maclaurin bằng cách đưa về $\frac{u_1}{1 - q}$.`,
        tex`Đổi số thập phân vô hạn tuần hoàn như $0.333\dots = \frac{3}{10} + \frac{3}{100} + \cdots$ ra phân số hữu tỉ.`
      ],
      patternKeywords: [
        'cap so cong', 'cap so nhan', 'cap so nhan lui vo han', 'u1/(1-q)', 'chuoi hinh hoc', 'cong sai d', 'cong boi q'
      ],
      examTips: [
        tex`**Cảnh báo chỉ số bắt đầu của $\sum$:** Trong công thức $S = \frac{\text{Số hạng ĐẦU}}{1 - q}$, tử số **LUÔN LÀ SỐ HẠNG ĐẦU TIÊN THỰC TẾ** của tổng! Nếu tổng chạy từ $\sum_{n=0}^{\infty} q^n$ thì số đầu là $q^0 = 1 \implies \frac{1}{1-q}$; nhưng nếu chạy từ $\sum_{n=2}^{\infty} q^n$ thì số đầu là $q^2 \implies \frac{q^2}{1-q}$!`,
        tex`Khi công bội $q$ mang dấu âm (ví dụ $q = -\frac{1}{3}$), mẫu số $1 - q$ sẽ trở thành $1 - \left(-\frac{1}{3}\right) = \mathbf{1 + \frac{1}{3}} = \frac{4}{3}$ — hết sức cẩn thận hai dấu trừ gặp nhau!`
      ],
      classicMistakes: [
        tex`Áp dụng bừa công thức $S = \frac{u_1}{1 - q}$ khi $|q| \ge 1$! Ví dụ viết $1 + 2 + 4 + 8 + \cdots = \frac{1}{1 - 2} = -1$ (VÔ LÝ TUYỆT ĐỐI! Khi $q = 2 \ge 1$, tổng phân kỳ ra $+\infty$, công thức lùi vô hạn KHÔNG tồn tại!).`,
        tex`Lấy nhầm $u_1 = 1$ cho tổng $\sum_{n=1}^{\infty} \left(\frac{1}{3}\right)^n$: khi $n$ bắt đầu từ $1$, số hạng đầu tiên phải là $\left(\frac{1}{3}\right)^1 = \frac{1}{3}$ chứ không phải $1$!`
      ],
      prerequisiteIds: ['pre-arith-frac-common', 'pre-arith-frac-muldiv', 'pre-pow-basic-rules', 'pre-alg-abs-value'],
      relatedFormulaIds: ['pre-seq-power-sums', 'pre-lim-infinity-rules'],
      workedExamples: [
        {
          id: 'ex-seq-ag-1',
          difficulty: 'trung-binh',
          title: 'Tính tổng chuỗi cấp số nhân lùi vô hạn đan dấu (Dạng bài cốt lõi của Chuỗi số TCC2)',
          problemStatement: tex`Tính giá trị chính xác của tổng vô hạn $S = \sum_{n=1}^{\infty} \frac{3 + (-2)^n}{5^n}$.`,
          problemLatex: tex`S = \sum_{n=1}^{\infty} \frac{3 + (-2)^n}{5^n}`,
          goalSummary: 'Tách phân thức thành hai chuỗi lũy thừa dạng q^n, kiểm tra điều kiện hội tụ |q| < 1 cho từng chuỗi, xác định đúng số hạng đầu tiên tại n = 1 rồi áp dụng S = u1 / (1 - q).',
          finalAnswerLatex: tex`S = \frac{13}{28}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Chia từng hạng tử trên tử cho mẫu 5^n và đưa về dạng lũy thừa q^n',
              actionTag: 'Tách thành 2 dãy cấp số nhân',
              latex: tex`\frac{3 + (-2)^n}{5^n} = \hlT{\frac{3}{5^n}} + \hlT{\frac{(-2)^n}{5^n}} = 3\cdot\hlR{\left(\frac{1}{5}\right)^n} + \hlR{\left(-\frac{2}{5}\right)^n}`,
              transitionLabel: 'Đề bài xuất phát -> Tách phân thức và dùng a^n / b^n = (a/b)^n',
              explanation: tex`Tách phân thức thành hai phần và gom chung số mũ $n$: $\frac{1}{5^n} = \left(\frac{1}{5}\right)^n$ và $\frac{(-2)^n}{5^n} = \left(-\frac{2}{5}\right)^n$. Xuất hiện rõ hai cấp số nhân với công bội $q_1 = \frac{1}{5}$ và $q_2 = -\frac{2}{5}$!`,
              narrationText: 'Bước một, chia từng hạng tử trên tử cho 5 mũ n và gom chung số mũ n: ta được 3 nhân với 1 phần 5 tất cả mũ n, cộng với âm 2 phần 5 tất cả mũ n.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: 'Gộp thương hai lũy thừa cùng số mũ: a^n / b^n = (a/b)^n.',
                  mappings: [
                    { symbolLatex: tex`\frac{(-2)^n}{5^n}`, expressionLatex: tex`\left(-\frac{2}{5}\right)^n`, note: 'Công bội q2 = -2/5' }
                  ]
                },
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Tách phân thức (A + B)/M = A/M + B/M.',
                  mappings: [
                    { symbolLatex: tex`M`, expressionLatex: tex`5^n`, note: 'Mẫu số chung' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Trên tử có tổng hai lũy thừa khác cơ số, dưới mẫu là một lũy thừa cơ số lớn nhất $5^n$.`,
                whyThisStep: tex`Đưa biểu thức tổng quát về đúng dạng $(q)^n$ để nhận diện ngay công bội $q$.`,
                pitfallToAvoid: tex`Chú ý hệ số $3$ trên tử không có mũ $n$ (là $3$, không phải $3^n$!), nên giữ số $3$ ở ngoài làm hằng số nhân, không gộp thành $\left(\frac{3}{5}\right)^n$!`
              }
            },
            {
              stepIndex: 2,
              title: 'Kiểm tra điều kiện hội tụ |q| < 1 để tách tổng vô hạn thành S1 + S2',
              actionTag: 'Kiểm tra điều kiện |q| < 1',
              latex: tex`|q_1| = \left|\frac{1}{5}\right| = \hlA{\frac{1}{5} < 1}, \quad |q_2| = \left|-\frac{2}{5}\right| = \hlA{\frac{2}{5} < 1} \implies S = 3\underbrace{\sum_{n=1}^{\infty}\left(\frac{1}{5}\right)^n}_{\hlR{S_1}} + \underbrace{\sum_{n=1}^{\infty}\left(-\frac{2}{5}\right)^n}_{\hlR{S_2}}`,
              transitionLabel: 'Cả hai chuỗi đều hội tụ vì |q1| < 1 và |q2| < 1 => Được phép tách tổng!',
              explanation: tex`Kiểm tra trị tuyệt đối của hai công bội: $|q_1| = \frac{1}{5} < 1$ và $|q_2| = \frac{2}{5} < 1$. Vì cả hai đều là cấp số nhân lùi vô hạn hội tụ nên ta được phép tách $S = 3S_1 + S_2$.`,
              narrationText: 'Bước hai, kiểm tra trị tuyệt đối của hai công bội là 1 phần 5 và 2 phần 5 đều nhỏ hơn 1, nên cả hai cấp số nhân lùi vô hạn đều hội tụ. Ta tách S thành 3 lần S1 cộng S2.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-seq-arithmetic-geometric',
                  role: 'primary',
                  whyUsed: 'Điều kiện tồn tại tổng cấp số nhân lùi vô hạn là |q| < 1.',
                  mappings: [
                    { symbolLatex: tex`|q_1| < 1`, expressionLatex: tex`\frac{1}{5} < 1`, note: 'Chuỗi S1 hội tụ' },
                    { symbolLatex: tex`|q_2| < 1`, expressionLatex: tex`\frac{2}{5} < 1`, note: 'Chuỗi S2 hội tụ' }
                  ]
                },
                {
                  formulaId: 'pre-alg-abs-value',
                  role: 'prerequisite',
                  whyUsed: 'Lấy giá trị tuyệt đối |-2/5| = 2/5.',
                  mappings: [
                    { symbolLatex: tex`|-a|`, expressionLatex: tex`\frac{2}{5}`, note: 'Khử dấu âm khi xét độ lớn' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cơ số mẫu $5$ lớn hơn các cơ số tử $1$ và $2$.`,
                whyThisStep: tex`Trong bài tự luận Toán cao cấp 2, ghi rõ dòng $|q| < 1$ là điều kiện bắt buộc để không bị trừ điểm lý thuyết!`,
                pitfallToAvoid: tex`Chỉ được tách $\sum (a_n + b_n) = \sum a_n + \sum b_n$ khi biết chắc cả hai chuỗi thành phần đều hội tụ.`
              }
            },
            {
              stepIndex: 3,
              title: 'Tính tổng S1 bằng công thức u1 / (1 - q1) với chỉ số bắt đầu n = 1',
              actionTag: 'Tính tổng lùi vô hạn S1',
              latex: tex`S_1 = \sum_{\hlA{n=1}}^{\infty}\left(\frac{1}{5}\right)^n = \frac{\hlT{\left(\frac{1}{5}\right)^1}}{1 - \hlA{\frac{1}{5}}} = \frac{\frac{1}{\hlC{5}}}{\frac{4}{\hlC{5}}} = \hlR{\frac{1}{4}}`,
              transitionLabel: 'Thay n = 1 tìm số hạng đầu u1 = 1/5 và mẫu 1 - 1/5 = 4/5',
              explanation: tex`Chú ý tổng chạy từ **$n = 1$**, nên số hạng đầu tiên của $S_1$ là $\left(\frac{1}{5}\right)^1 = \frac{1}{5}$. Áp dụng $S_1 = \frac{u_1}{1 - q_1} = \frac{1/5}{1 - 1/5} = \frac{1/5}{4/5} = \frac{1}{4}$.`,
              narrationText: 'Bước ba, tính tổng S1: vì n chạy từ 1 nên số hạng đầu tiên là 1 phần 5 mũ 1 bằng 1 phần 5. Chia cho 1 trừ công bội 1 phần 5 tức là chia cho 4 phần 5, rút gọn mẫu số 5 ta được S1 bằng 1 phần 4.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-seq-arithmetic-geometric',
                  role: 'primary',
                  whyUsed: 'Công thức tổng cấp số nhân lùi vô hạn S = u1 / (1 - q).',
                  mappings: [
                    { symbolLatex: tex`u_1`, expressionLatex: tex`\frac{1}{5}`, note: 'Số hạng đầu tại n = 1 (không phải 1!)' },
                    { symbolLatex: tex`q`, expressionLatex: tex`\frac{1}{5}`, note: 'Công bội dương' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cận dưới của tổng là $n = 1$ chứ không phải $n = 0$.`,
                whyThisStep: tex`Thay trực tiếp $n = 1$ vào biểu thức dưới dấu $\sum$ luôn cho ra chính xác $u_1$ không bao giờ nhầm!`,
                pitfallToAvoid: tex`Ai lấy máy móc $u_1 = 1$ sẽ tính ra $\frac{1}{4/5} = \frac{5}{4}$, sai ngay từ chuỗi đầu tiên!`
              }
            },
            {
              stepIndex: 4,
              title: 'Tính tổng S2 có công bội ÂM q2 = -2/5 (chú ý mẫu số 1 - (-2/5) = 1 + 2/5!)',
              actionTag: 'Tính tổng S2 (công bội âm!)',
              latex: tex`S_2 = \sum_{\hlA{n=1}}^{\infty}\left(-\frac{2}{5}\right)^n = \frac{\hlT{\left(-\frac{2}{5}\right)^1}}{1 - \left(\hlM{-\frac{2}{5}}\right)} = \frac{-\frac{2}{\hlC{5}}}{\hlT{1 + \frac{2}{5}}} = \frac{-\frac{2}{\hlC{5}}}{\frac{7}{\hlC{5}}} = \hlR{-\frac{2}{7}}`,
              transitionLabel: 'Số đầu tại n = 1 là -2/5; mẫu số 1 - (-2/5) = 1 + 2/5 = 7/5',
              explanation: tex`Tại $n = 1$, số hạng đầu của $S_2$ là $\left(-\frac{2}{5}\right)^1 = -\frac{2}{5}$. Dưới mẫu: $1 - q_2 = 1 - \left(-\frac{2}{5}\right) = 1 + \frac{2}{5} = \frac{7}{5}$! Giản ước mẫu số $5$, ta được $S_2 = -\frac{2}{7}$.`,
              narrationText: 'Bước bốn, tính tổng S2 với công bội âm 2 phần 5: số hạng đầu tại n bằng 1 là âm 2 phần 5. Dưới mẫu là 1 trừ đi âm 2 phần 5, đổi dấu thành 1 cộng 2 phần 5 bằng 7 phần 5. Rút gọn số 5 ta được S2 bằng âm 2 phần 7.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'pre-seq-arithmetic-geometric',
                  role: 'primary',
                  whyUsed: 'Tổng cấp số nhân lùi vô hạn với công bội âm q2 = -2/5.',
                  mappings: [
                    { symbolLatex: tex`u_1`, expressionLatex: tex`-\frac{2}{5}`, note: 'Số hạng đầu mang dấu âm' },
                    { symbolLatex: tex`1 - q`, expressionLatex: tex`1 - \left(-\frac{2}{5}\right) = \frac{7}{5}`, note: 'Trừ của âm thành cộng!' }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Phá ngoặc trước dấu trừ: 1 - (-2/5) = 1 + 2/5.',
                  mappings: [
                    { symbolLatex: tex`1 - (-a)`, expressionLatex: tex`1 + \frac{2}{5}`, note: 'Mẫu số bằng 7/5, không phải 3/5!' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Công bội $q_2 = -\frac{2}{5} < 0$ làm chuỗi đan dấu $-\frac{2}{5} + \frac{4}{25} - \frac{8}{125} + \cdots$.`,
                whyThisStep: tex`Nhờ đóng ngoặc $1 - \left(-\frac{2}{5}\right)$ nên không bao giờ nhầm mẫu số thành $1 - \frac{2}{5} = \frac{3}{5}$.`,
                pitfallToAvoid: tex`Đừng bỏ quên dấu âm trên tử số $u_1 = -\frac{2}{5}$!`
              }
            },
            {
              stepIndex: 5,
              title: 'Thay S1 = 1/4 và S2 = -2/7 vào biểu thức S = 3S1 + S2',
              actionTag: 'Thay giá trị S1, S2',
              latex: tex`S = 3 \cdot \hlT{\frac{1}{4}} + \left(\hlT{-\frac{2}{7}}\right) = \hlR{\frac{3}{4} - \frac{2}{7}}`,
              transitionLabel: 'Nhân 3.(1/4) = 3/4 rồi trừ đi 2/7',
              explanation: tex`Thay $S_1 = \frac{1}{4}$ (nhớ nhân hệ số $3$ đứng trước $S_1$!) và $S_2 = -\frac{2}{7}$ vào $S = 3S_1 + S_2$, thu được hiệu hai phân số $\frac{3}{4} - \frac{2}{7}$.`,
              narrationText: 'Bước năm, thay S1 bằng 1 phần 4 và S2 bằng âm 2 phần 7 vào S bằng 3 S1 cộng S2, ta được 3 phần 4 trừ đi 2 phần 7.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-muldiv',
                  role: 'prerequisite',
                  whyUsed: 'Nhân số nguyên với phân số: 3 . (1/4) = 3/4.',
                  mappings: [
                    { symbolLatex: tex`3 \cdot \frac{1}{4}`, expressionLatex: tex`\frac{3}{4}`, note: 'Nhân 3 lên tử' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hệ số $3$ đứng ngoài $S_1$ từ bước 2.`,
                whyThisStep: tex`Ráp đúng hệ số trước khi quy đồng bước cuối.`,
                pitfallToAvoid: tex`Rất nhiều bạn mải tính $S_1, S_2$ ở ngoài nháp xong quên mất số $3$ trước $S_1$, chỉ lấy $\frac{1}{4} - \frac{2}{7}$!`
              }
            },
            {
              stepIndex: 6,
              title: 'Quy đồng mẫu số chung 28 để tìm tổng chính xác cuối cùng',
              actionTag: 'Quy đồng & kết luận',
              latex: tex`S = \frac{\hlT{3 \cdot 7} - \hlT{2 \cdot 4}}{\hlT{4 \cdot 7}} = \frac{21 - 8}{28} = \hlR{\frac{13}{28}}`,
              transitionLabel: 'Quy đồng BCNN(4, 7) = 28: (21 - 8)/28 = 13/28',
              explanation: tex`Quy đồng mẫu chung $4 \cdot 7 = 28$: tử số là $3 \cdot 7 - 2 \cdot 4 = 21 - 8 = 13$. Phân số $\frac{13}{28}$ đã tối giản nên tổng chính xác là $S = \frac{13}{28}$.`,
              narrationText: 'Bước sáu, quy đồng mẫu số chung là 28: tử số là 21 trừ 8 bằng 13. Ta thu được tổng vô hạn chính xác bằng 13 phần 28.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Quy đồng trừ hai phân số khác mẫu: 3/4 - 2/7 = 13/28.',
                  mappings: [
                    { symbolLatex: tex`\frac{3}{4} - \frac{2}{7}`, expressionLatex: tex`\frac{21 - 8}{28} = \frac{13}{28}`, note: 'Mẫu chung 28' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$13$ là số nguyên tố không chia hết cho $2$ hay $7$.`,
                whyThisStep: tex`Chốt đáp số phân số tối giản.`,
                pitfallToAvoid: tex`Nhân chéo đúng thứ tự $3\cdot 7$ đứng trước trừ $2\cdot 4$ đứng sau.`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'q-seq-ag-1',
          question: tex`Giá trị của tổng cấp số nhân lùi vô hạn $S = 2 - \frac{2}{3} + \frac{2}{9} - \frac{2}{27} + \cdots$ bằng:`,
          options: [tex`$3$`, tex`$\frac{3}{2}$`, tex`$1$`, tex`$\frac{4}{3}$`],
          correctIndex: 1,
          explanation: tex`Số hạng đầu $u_1 = 2$, công bội $q = -\frac{1}{3}$ (thỏa $|q| < 1$). Tổng $S = \frac{u_1}{1 - q} = \frac{2}{1 - (-1/3)} = \frac{2}{4/3} = 2 \cdot \frac{3}{4} = \frac{3}{2}$.`
        },
        {
          id: 'q-seq-ag-2',
          question: tex`Một cấp số cộng có số hạng đầu $u_1 = 3$ và công sai $d = 4$. Tổng $10$ số hạng đầu tiên $S_{10}$ của cấp số cộng này là:`,
          options: [tex`$210$`, tex`$195$`, tex`$220$`, tex`$420$`],
          correctIndex: 0,
          explanation: tex`Số hạng thứ 10 là $u_{10} = u_1 + 9d = 3 + 9\cdot 4 = 39$. Tổng $S_{10} = \frac{10(u_1 + u_{10})}{2} = \frac{10(3 + 39)}{2} = 5 \cdot 42 = 210$.`
        }
      ]
    },

    // ==================== 2. TỔNG HỮU HẠN ĐẶC BIỆT & TỔNG SAI PHÂN TELESCOPING ====================
    {
      id: 'pre-seq-power-sums',
      kind: 'prerequisite',
      courseId: 'prereq',
      chapterId: 'prereq-ch7-sequences-limits',
      order: 2,
      gradeOrigin: 'Toán Lớp 11 & Giải tích 1 — Tổng lũy thừa tự nhiên (Tổng Riemann) & Tổng viễn vọng',
      title: 'Tổng Hữu hạn Đặc biệt (sum k, sum k^2, sum k^3) & Tổng Sai phân Khử liên tiếp (Telescoping)',
      shortTitle: 'Tổng lũy thừa & Tổng sai phân',
      level: 'trung-binh',
      formulaLatex: tex`\sum_{k=1}^{n} k = \frac{n(n+1)}{2}, \quad \sum_{k=1}^{n} k^2 = \frac{n(n+1)(2n+1)}{6}, \quad \sum_{k=1}^{n} k^3 = \left[\frac{n(n+1)}{2}\right]^2; \quad \sum_{k=1}^{n}\frac{1}{k(k+1)} = 1 - \frac{1}{n+1}`,
      conditionsLatex: tex`n \in \mathbb{N}^*; \quad \text{Tổng sai phân tổng quát: } \sum_{k=1}^{n} (a_k - a_{k+1}) = a_1 - a_{n+1}; \quad \frac{1}{k(k+d)} = \frac{1}{d}\left(\frac{1}{k} - \frac{1}{k+d}\right)`,
      plainLanguage: tex`Bộ 4 tổng hữu hạn này là chìa khóa trực tiếp của **Tổng tích phân Riemann**, **giới hạn dãy tổng** và **tổng riêng chuỗi số**:
1. **Ba tổng lũy thừa Gauss – Faulhaber:** Tổng bậc 1 là $\frac{n(n+1)}{2}$; tổng bình phương là $\frac{n(n+1)(2n+1)}{6}$ (lưu ý bậc cao nhất khi nhân bung là $\frac{2n^3}{6} = \frac{1}{3}n^3$!); còn tổng lập phương cực dễ nhớ vì nó đúng bằng **bình phương của tổng bậc 1**: $\left[\frac{n(n+1)}{2}\right]^2$!
2. **Tổng sai phân khử dây chuyền (Telescoping — Hiệu ứng ống nhòm xếp gọn):** Khi tách mỗi số hạng thành hiệu hai mắt xích kế tiếp như $\frac{1}{k(k+1)} = \frac{1}{k} - \frac{1}{k+1}$, viết bung ra sẽ thấy các số hạng ở giữa **tự đâm đầu triệt tiêu lẫn nhau sạch trơn** $\left(1 - \frac{1}{2}\right) + \left(\frac{1}{2} - \frac{1}{3}\right) + \cdots + \left(\frac{1}{n} - \frac{1}{n+1}\right)$, cuối cùng chỉ sống sót đúng **anh ĐẦU TIÊN trừ anh CUỐI CÙNG**: $1 - \frac{1}{n+1}$!`,
      miniExampleLatex: tex`1^2 + 2^2 + 3^2 + 4^2 = \frac{4\cdot 5\cdot 9}{6} = 30; \qquad \frac{1}{1\cdot 2} + \frac{1}{2\cdot 3} + \cdots + \frac{1}{99\cdot 100} = 1 - \frac{1}{100} = \frac{99}{100}`,
      miniExampleNote: tex`Thay $n = 1$ hoặc $n = 2$ vào công thức $\frac{n(n+1)(2n+1)}{6}$ giúp bạn kiểm tra xem mình nhớ đúng hệ số $2n+1$ và mẫu $6$ chưa trong 2 giây!`,
      variants: [
        {
          title: 'Tổng sai phân có khoảng cách mẫu số bằng d: 1 / [k(k + d)] (Nhớ hệ số 1/d ở đầu!)',
          latex: tex`\frac{1}{k(k + d)} = \frac{1}{d}\left(\frac{1}{k} - \frac{1}{k + d}\right) \quad \left(\text{ví dụ: } \frac{1}{(2k-1)(2k+1)} = \frac{1}{2}\left(\frac{1}{2k-1} - \frac{1}{2k+1}\right)\right)`,
          note: tex`Hai thừa số dưới mẫu cách nhau bao nhiêu đơn vị ($d$) thì khi tách thành hiệu **bắt buộc phải nhân $\frac{1}{d}$** ở đằng trước!`
        },
        {
          title: 'Tổng sai phân dạng Logarit & Căn thức liên hợp',
          latex: tex`\sum_{k=1}^{n}\ln\!\left(1 + \frac{1}{k}\right) = \sum_{k=1}^{n}\big[\ln(k+1) - \ln k\big] = \ln(n+1); \quad \sum_{k=1}^{n}\frac{1}{\sqrt{k+1}+\sqrt{k}} = \sum_{k=1}^{n}(\sqrt{k+1}-\sqrt{k}) = \sqrt{n+1}-1`,
          note: tex`Quy đồng $1 + \frac{1}{k} = \frac{k+1}{k}$ biến $\ln$ của thương thành hiệu hai $\ln$ để khử liên tiếp; trục căn thức dưới mẫu biến thành hiệu hai căn khử liên tiếp!`
        },
        {
          title: 'Tổng của hằng số c lặp lại n lần (Cực hay nhầm trong tổng Sigma!)',
          latex: tex`\sum_{k=1}^{n} c = \underbrace{c + c + \cdots + c}_{n \text{ số hạng}} = n \cdot c \qquad \left(\text{nếu chạy từ } k = 0 \text{ đến } n \text{ thì có } (n + 1) \text{ số hạng: } \sum_{k=0}^{n} c = (n+1)c\right)`,
          note: tex`Ví dụ $\sum_{k=1}^{n} 1 = n$ (chứ KHÔNG phải bằng $1$!).`
        }
      ],
      patternRecognition: [
        tex`Tính giới hạn dãy số có dấu ba chấm $\cdots$ mà **số lượng số hạng tăng lên vô hạn theo $n$** như $\lim_{n \to \infty} \frac{1^2 + 2^2 + \cdots + n^2}{n^3}$: TUYỆT ĐỐI CẤM lấy giới hạn từng mảnh rồi cộng lại! Phải **thu gọn tổng hữu hạn** thành công thức theo $n$ trước rồi mới lấy $\lim$!`,
        tex`Tính tích phân xác định bằng định nghĩa Tổng Riemann $\lim_{n \to \infty} \sum_{k=1}^{n} f\left(a + k\frac{b-a}{n}\right)\frac{b-a}{n}$ trong Giải tích 1.`,
        tex`Xét sự hội tụ và tính tổng riêng $S_n$ của chuỗi số phân thức hữu tỉ $\sum_{n=1}^{\infty} \frac{1}{n^2 + 3n + 2}$ trong Toán cao cấp 2.`
      ],
      patternKeywords: [
        'tong huu han', '1 + 2 + ... + n', '1^2 + 2^2 + ... + n^2', 'tong riemann', 'telescoping', '1/k(k+1)', 'tong sai phan'
      ],
      examTips: [
        tex`Khi tách sai phân có bước nhảy $d = 2$ như $\sum_{k=1}^{n} \frac{1}{k(k+2)} = \frac{1}{2}\sum_{k=1}^{n}\left(\frac{1}{k} - \frac{1}{k+2}\right)$: vì bước nhảy là $2$ nên nó sẽ sống sót **2 số hạng đầu** ($\frac{1}{1} + \frac{1}{2}$) trừ đi **2 số hạng cuối** ($\frac{1}{n+1} + \frac{1}{n+2}$)! Hãy viết tường minh 3 ngoặc đầu và 2 ngoặc cuối để nhìn tận mắt cái nào bị gạch!`,
        tex`Mẹo nhớ nhanh bậc hàng đầu cho trắc nghiệm giới hạn $\lim_{n \to \infty}$: $\sum_{k=1}^n k^p \sim \frac{n^{p+1}}{p + 1}$ (ví dụ $\sum k \sim \frac{n^2}{2}$, $\sum k^2 \sim \frac{n^3}{3}$, $\sum k^3 \sim \frac{n^4}{4}$ — giống hệt nguyên hàm $\int x^p\,dx$!).`
      ],
      classicMistakes: [
        tex`**Quên hệ số $\frac{1}{d}$ khi tách Telescoping:** Viết $\frac{1}{(2k-1)(2k+1)} = \frac{1}{2k-1} - \frac{1}{2k+1}$ (quy đồng thử lại thấy tử số ra $(2k+1)-(2k-1) = \mathbf{2} \neq 1$, thiếu mất $\frac{1}{2}$ ở đầu!).`,
        tex`**Sai lầm chết người khi lấy giới hạn tổng có $n$ số hạng:** Gặp $\lim_{n \to \infty}\left(\frac{1}{n^2 + 1} + \cdots + \frac{1}{n^2 + n}\right)$ thấy từng số hạng tiến về $0$ liền phán $0 + 0 + \cdots + 0 = 0$ ( hoặc bài $\frac{1}{n^2} + \frac{2}{n^2} + \cdots + \frac{n}{n^2}$ phán bằng $0$, trong khi tổng thật là $\frac{n(n+1)}{2n^2} \to \mathbf{\frac{1}{2}}$!).`
      ],
      prerequisiteIds: ['pre-arith-frac-common', 'pre-alg-distribute-factor', 'pre-poly-partial-fractions'],
      relatedFormulaIds: ['pre-seq-arithmetic-geometric', 'pre-lim-infinity-rules'],
      workedExamples: [
        {
          id: 'ex-seq-sums-1',
          difficulty: 'trung-binh',
          title: 'Rút gọn tổng sai phân khử liên tiếp (Telescoping) có bước nhảy mẫu bằng 2',
          problemStatement: tex`Hãy rút gọn tổng hữu hạn $S_n = \frac{1}{1\cdot 3} + \frac{1}{3\cdot 5} + \frac{1}{5\cdot 7} + \cdots + \frac{1}{(2n - 1)(2n + 1)}$ theo $n$, từ đó suy ra giá trị khi $n = 50$.`,
          problemLatex: tex`S_n = \sum_{k=1}^{n} \frac{1}{(2k - 1)(2k + 1)} \implies S_n = ?, \quad S_{50} = ?`,
          goalSummary: 'Tách số hạng tổng quát 1/[(2k-1)(2k+1)] có nhân hệ số 1/2, đặt 1/2 làm nhân tử chung, viết bung các ngoặc liên tiếp để khử dây chuyền Telescoping, quy đồng phần còn lại và thay n = 50.',
          finalAnswerLatex: tex`S_n = \frac{n}{2n + 1}, \quad S_{50} = \frac{50}{101}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Kiểm tra hiệu hai nhân tử dưới mẫu và tách số hạng tổng quát kèm hệ số 1/2',
              actionTag: 'Tách phân thức sai phân',
              latex: tex`(2k + 1) - (2k - 1) = \hlA{2} \implies \frac{1}{(2k - 1)(2k + 1)} = \hlA{\frac{1}{2}}\left(\hlR{\frac{1}{2k - 1} - \frac{1}{2k + 1}}\right)`,
              transitionLabel: 'Đề bài xuất phát -> Hai mẫu lẻ liên tiếp cách nhau d = 2 nên phải nhân 1/2',
              explanation: tex`Xét số hạng tổng quát $\frac{1}{(2k - 1)(2k + 1)}$: vì hiệu hai thừa số dưới mẫu là $(2k + 1) - (2k - 1) = 2$, khi tách thành hiệu $\frac{1}{2k - 1} - \frac{1}{2k + 1}$ trên tử sẽ sinh ra số $2$, nên ta **bắt buộc nhân $\frac{1}{2}$** ở ngoài để cân bằng lại bằng $1$!`,
              narrationText: 'Bước một, nhận thấy hai thừa số lẻ dưới mẫu là 2k cộng 1 và 2k trừ 1 hơn kém nhau 2 đơn vị, nên khi tách thành hiệu 1 phần 2k trừ 1 trừ đi 1 phần 2k cộng 1, ta bắt buộc phải nhân hệ số 1 phần 2 ở phía trước.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-seq-power-sums',
                  role: 'primary',
                  whyUsed: 'Công thức tách sai phân 1/[A(A + d)] = (1/d)(1/A - 1/(A + d)) với d = 2.',
                  mappings: [
                    { symbolLatex: tex`A`, expressionLatex: tex`2k - 1`, note: 'Nhân tử nhỏ hơn đặt trước' },
                    { symbolLatex: tex`d`, expressionLatex: tex`2`, note: 'Khoảng cách mẫu => hệ số 1/2' }
                  ]
                },
                {
                  formulaId: 'pre-poly-partial-fractions',
                  role: 'prerequisite',
                  whyUsed: 'Tách phân thức hữu tỉ bậc hai có hai nghiệm đơn.',
                  mappings: [
                    { symbolLatex: tex`\frac{1}{2k-1} - \frac{1}{2k+1}`, expressionLatex: tex`\frac{2}{(2k-1)(2k+1)}`, note: 'Quy đồng kiểm tra lại tử số' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mẫu số là tích hai biểu thức có dạng **số sau nối tiếp số trước**: $(1\cdot 3), (3\cdot 5), (5\cdot 7)\dots$`,
                whyThisStep: tex`Luôn quy đồng nhẩm ngược $\frac{(2k+1)-(2k-1)}{(2k-1)(2k+1)}$ trong 2 giây để chắc chắn không thiếu hệ số $\frac{1}{2}$!`,
                pitfallToAvoid: tex`Luôn đặt phân số có **mẫu nhỏ hơn** ($\frac{1}{2k-1}$) đứng trước phân số có **mẫu lớn hơn** ($\frac{1}{2k+1}$) để hiệu mang dấu dương!`
              }
            },
            {
              stepIndex: 2,
              title: 'Áp dụng công thức tách cho từng số hạng và đặt nhân tử chung 1/2 ra ngoài',
              actionTag: 'Viết bung tổng & đặt 1/2',
              latex: tex`S_n = \hlA{\frac{1}{2}}\left[\left(\hlR{1 - \frac{1}{3}}\right) + \left(\hlR{\frac{1}{3} - \frac{1}{5}}\right) + \left(\hlR{\frac{1}{5} - \frac{1}{7}}\right) + \cdots + \left(\hlR{\frac{1}{2n - 1} - \frac{1}{2n + 1}}\right)\right]`,
              transitionLabel: 'Thay lần lượt k = 1, 2, 3, ..., n và đặt 1/2 ra ngoài ngoặc vuông',
              explanation: tex`Tất cả $n$ số hạng đều có thừa số $\frac{1}{2}$, ta đặt $\frac{1}{2}$ ra ngoài ngoặc vuông: ứng với $k = 1$ là $(1 - \frac{1}{3})$, $k = 2$ là $(\frac{1}{3} - \frac{1}{5})$, $k = 3$ là $(\frac{1}{5} - \frac{1}{7})$, ..., cho tới $k = n$ là $(\frac{1}{2n-1} - \frac{1}{2n+1})$.`,
              narrationText: 'Bước hai, đặt thừa số chung 1 phần 2 ra ngoài ngoặc vuông, bên trong viết tường minh từng cặp hiệu ứng với k bằng 1, 2, 3 cho tới n.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Đặt nhân tử chung 1/2 ra ngoài tổng n số hạng.',
                  mappings: [
                    { symbolLatex: tex`\sum \frac{1}{2} u_k`, expressionLatex: tex`\frac{1}{2}\sum u_k`, note: 'Đưa hằng số 1/2 ra ngoài tổng' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Số đuôi của ngoặc trước ($-\frac{1}{3}$) giống hệt nhưng trái dấu với số đầu của ngoặc kế tiếp ($+\frac{1}{3}$)!`,
                whyThisStep: tex`Viết rõ ít nhất 3 ngoặc đầu và 1 ngoặc cuối giúp mắt nhìn thấy ngay quy luật khử dây chuyền.`,
                pitfallToAvoid: tex`Đừng bỏ quên hệ số $\frac{1}{2}$ đứng canh ở đầu ngoặc vuông!`
              }
            },
            {
              stepIndex: 3,
              title: 'Thực hiện khử dây chuyền (Telescoping) tất cả các số hạng trung gian',
              actionTag: 'Khử dây chuyền Telescoping',
              latex: tex`S_n = \frac{1}{2}\left[1 \hlC{- \frac{1}{3}} \hlC{+ \frac{1}{3}} \hlC{- \frac{1}{5}} \hlC{+ \frac{1}{5}} \hlC{- \frac{1}{7}} + \cdots + \hlC{\frac{1}{2n - 1}} - \frac{1}{2n + 1}\right] = \frac{1}{2}\left(\hlR{1 - \frac{1}{2n + 1}}\right)`,
              transitionLabel: 'Các cặp trái dấu liên tiếp triệt tiêu sạch, chỉ còn số đầu 1 và số cuối -1/(2n+1)',
              explanation: tex`Từng cặp $-\frac{1}{3} + \frac{1}{3} = 0$, $-\frac{1}{5} + \frac{1}{5} = 0$, ..., cho đến $-\frac{1}{2n-1}$ (của ngoặc thứ $n-1$) cộng với $+\frac{1}{2n-1}$ (của ngoặc thứ $n$) đều triệt tiêu bằng $0$! Trong ngoặc chỉ còn đúng số đầu tiên là $1$ trừ đi số cuối cùng $\frac{1}{2n + 1}$.`,
              narrationText: 'Bước ba, thực hiện khử dây chuyền ống nhòm: trừ 1 phần 3 cộng 1 phần 3 hết, trừ 1 phần 5 cộng 1 phần 5 hết, cứ thế triệt tiêu sạch tới 1 phần 2n trừ 1. Cả tổng dài chỉ còn sót lại số đầu là 1 trừ đi số cuối là 1 phần 2n cộng 1.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'pre-seq-power-sums',
                  role: 'primary',
                  whyUsed: 'Nguyên lý tổng sai phân Telescoping: sum (a_k - a_{k+1}) = a_1 - a_{n+1}.',
                  mappings: [
                    { symbolLatex: tex`a_1`, expressionLatex: tex`1`, note: 'Mắt xích đầu tiên (k = 1)' },
                    { symbolLatex: tex`a_{n+1}`, expressionLatex: tex`\frac{1}{2n + 1}`, note: 'Mắt xích cuối cùng (k = n)' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tại sao đây là một chuỗi $(a_k - a_{k+1})$ khít liền nhau dù mẫu cách nhau $2$? Vì $a_k = \frac{1}{2k - 1}$ thì $a_{k+1} = \frac{1}{2(k+1) - 1} = \frac{1}{2k + 1}$ — khớp ngay số hạng kế tiếp!`,
                whyThisStep: tex`Rút gọn tổng $n$ phân thức phức tạp về chỉ còn đúng 2 số hạng!`,
                pitfallToAvoid: tex`Số hạng cuối cùng sống sót mang dấu **trừ** $-\frac{1}{2n + 1}$, đừng viết nhầm thành dấu cộng!`
              }
            },
            {
              stepIndex: 4,
              title: 'Quy đồng hiệu bên trong ngoặc tròn lên mẫu số 2n + 1',
              actionTag: 'Quy đồng trong ngoặc',
              latex: tex`S_n = \frac{1}{2} \cdot \frac{\hlT{(2n + 1) - 1}}{2n + 1} = \frac{1}{2} \cdot \frac{2n \hlC{+ 1 - 1}}{2n + 1} = \frac{1}{2} \cdot \hlR{\frac{2n}{2n + 1}}`,
              transitionLabel: 'Quy đồng 1 - 1/(2n + 1) = (2n + 1 - 1)/(2n + 1)',
              explanation: tex`Quy đồng bên trong ngoặc: $1 - \frac{1}{2n + 1} = \frac{(2n + 1) - 1}{2n + 1}$. Triệt tiêu $+1 - 1 = 0$ trên tử, ta được $\frac{2n}{2n + 1}$.`,
              narrationText: 'Bước bốn, quy đồng bên trong ngoặc lên mẫu số 2n cộng 1: tử số là 2n cộng 1 trừ 1, rút gọn còn 2n trên 2n cộng 1.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Quy đồng 1 - 1/M = (M - 1)/M với M = 2n + 1.',
                  mappings: [
                    { symbolLatex: tex`M - 1`, expressionLatex: tex`(2n + 1) - 1 = 2n`, note: 'Tử số gọn thành 2n' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Xuất hiện thừa số $2$ trên tử số $2n$ vừa khéo khớp với mẫu số $\frac{1}{2}$ đang chờ bên ngoài!`,
                whyThisStep: tex`Quy đồng để gộp thành một phân thức gọn nhất theo $n$.`,
                pitfallToAvoid: tex`Nhớ đổi số $1$ thành $\frac{2n + 1}{2n + 1}$ đầy đủ cả cụm $2n + 1$.`
              }
            },
            {
              stepIndex: 5,
              title: 'Giản ước thừa số 2 để thu được công thức tổng quát S_n và kiểm tra tại n = 1',
              actionTag: 'Giản ước tìm S_n',
              latex: tex`S_n = \frac{1}{\hlC{2}} \cdot \frac{\hlC{2}n}{2n + 1} = \hlR{\frac{n}{2n + 1}} \qquad \left(\text{Thử } n = 1: \; S_1 = \frac{1}{2(1)+1} = \frac{1}{3} = \frac{1}{1\cdot 3}\;\checkmark\right)`,
              transitionLabel: 'Giản ước số 2 ở tử và mẫu, rồi thử lại với n = 1',
              explanation: tex`Giản ước thừa số $2$, ta thu được công thức tổng quát siêu đẹp $S_n = \frac{n}{2n + 1}$. Thử ngay với $n = 1$: công thức cho $\frac{1}{3}$, khớp 100% với số hạng đầu tiên $\frac{1}{1 \cdot 3}$ của đề bài!`,
              narrationText: 'Bước năm, giản ước thừa số 2 ở tử và mẫu, ta thu được công thức tổng quát S n bằng n phần 2n cộng 1. Thử nhanh với n bằng 1 ra 1 phần 3, khớp tuyệt đối với số hạng đầu của đề bài!',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-muldiv',
                  role: 'prerequisite',
                  whyUsed: 'Giản ước thừa số chung 2 ở tử và mẫu.',
                  mappings: [
                    { symbolLatex: tex`\frac{1}{2}\cdot\frac{2n}{2n+1}`, expressionLatex: tex`\frac{n}{2n + 1}`, note: 'Công thức tổng riêng thứ n' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`**Mẹo vàng thử $n = 1$:** Với mọi bài rút gọn tổng $S_n$, chỉ cần thay $n = 1$ vào công thức cuối — nó BẮT BUỘC phải bằng đúng số hạng đầu tiên $u_1$!`,
                whyThisStep: tex`Nếu ở bước 1 bạn quên nhân $\frac{1}{2}$, bước này sẽ ra $\frac{2n}{2n+1}$, thử $n = 1$ ra $\frac{2}{3} \neq \frac{1}{3}$ là phát hiện lỗi quên $\frac{1}{2}$ ngay lập tức!`,
                pitfallToAvoid: tex`Tuyệt đối không gạch chữ $n$ trên tử với chữ $n$ trong $2n + 1$ dưới mẫu!`
              }
            },
            {
              stepIndex: 6,
              title: 'Thay n = 50 vào công thức S_n để tính S_50 (và mở rộng giới hạn chuỗi)',
              actionTag: 'Thay n = 50 chốt kết quả',
              latex: tex`S_{50} = \frac{\hlT{50}}{2 \cdot \hlT{50} + 1} = \hlR{\frac{50}{101}} \qquad \left(\text{Mở rộng chuỗi vô hạn: } \lim_{n \to \infty} S_n = \lim_{n \to \infty}\frac{n}{2n+1} = \frac{1}{2}\right)`,
              transitionLabel: 'Thay n = 50 vào S_n = n / (2n + 1)',
              explanation: tex`Thay $n = 50$ (ứng với số hạng cuối $\frac{1}{99 \cdot 101}$), ta có $S_{50} = \frac{50}{2 \cdot 50 + 1} = \frac{50}{101}$. (Đồng thời trong bài Chuỗi số Toán cao cấp 2, chỉ cần lấy thêm $\lim_{n\to\infty} S_n = \frac{1}{2}$ là xong tổng chuỗi vô hạn!).`,
              narrationText: 'Bước sáu, thay n bằng 50 vào công thức vừa tìm được, mẫu số là 2 nhân 50 cộng 1 bằng 101, ta có ngay tổng 50 số hạng đầu tiên bằng 50 phần 101.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-seq-power-sums',
                  role: 'primary',
                  whyUsed: 'Tính giá trị tổng hữu hạn tại n = 50 từ công thức rút gọn.',
                  mappings: [
                    { symbolLatex: tex`n`, expressionLatex: tex`50`, note: 'S_50 = 50 / 101' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Nếu đề không cho sẵn $n = 50$ mà viết dạng $\frac{1}{1\cdot 3} + \cdots + \frac{1}{99 \cdot 101}$, bạn giải $2n - 1 = 99 \implies n = 50$!`,
                whyThisStep: tex`Thấy rõ sức mạnh kết nối trực tiếp từ tổng hữu hạn cấp 3 lên Chuỗi số vô hạn đại học ($\lim S_n$).`,
                pitfallToAvoid: tex`Tính đúng mẫu số $2 \cdot 50 + 1 = 101$.`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'q-seq-sums-1',
          question: tex`Công thức tính tổng bình phương $n$ số tự nhiên đầu tiên $1^2 + 2^2 + 3^2 + \cdots + n^2$ là:`,
          options: [
            tex`$\frac{n(n + 1)}{2}$`,
            tex`$\frac{n(n + 1)(n + 2)}{6}$`,
            tex`$\frac{n(n + 1)(2n + 1)}{6}$`,
            tex`$\left[\frac{n(n + 1)}{2}\right]^2$`
          ],
          correctIndex: 2,
          explanation: tex`Công thức chuẩn là $\sum_{k=1}^n k^2 = \frac{n(n+1)(2n+1)}{6}$. (Thử $n = 2$: VT $= 1^2 + 2^2 = 5$; đáp án C cho $\frac{2\cdot 3\cdot 5}{6} = 5$, trong khi B cho $\frac{2\cdot 3\cdot 4}{6} = 4 \neq 5$!).`
        },
        {
          id: 'q-seq-sums-2',
          question: tex`Tổng hữu hạn $S = \frac{1}{1\cdot 2} + \frac{1}{2\cdot 3} + \frac{1}{3\cdot 4} + \cdots + \frac{1}{20\cdot 21}$ có giá trị bằng:`,
          options: [
            tex`$\frac{20}{21}$`,
            tex`$\frac{19}{20}$`,
            tex`$\frac{21}{22}$`,
            tex`$1$`
          ],
          correctIndex: 0,
          explanation: tex`Tách $\frac{1}{k(k+1)} = \frac{1}{k} - \frac{1}{k+1}$, khử liên tiếp từ $k = 1$ đến $k = 20$ còn lại $1 - \frac{1}{21} = \frac{20}{21}$.`
        }
      ]
    },

    // ==================== 3. QUY TẮC VỚI VÔ CỰC & NHẬN DIỆN 7 DẠNG VÔ ĐỊNH ====================
    {
      id: 'pre-lim-infinity-rules',
      kind: 'prerequisite',
      courseId: 'prereq',
      chapterId: 'prereq-ch7-sequences-limits',
      order: 3,
      gradeOrigin: 'Toán Lớp 11 & Giải tích 1 — Giới hạn vô cực và 7 Dạng vô định',
      title: 'Quy tắc Số học với Vô cực (±infinity), Giới hạn 1/n^alpha, q^n & Nhận diện 7 Dạng vô định',
      shortTitle: 'Quy tắc vô cực & 7 Dạng vô định',
      level: 'co-ban',
      formulaLatex: tex`\lim_{n \to +\infty}\frac{1}{n^\alpha} = 0 \; (\alpha > 0), \quad \lim_{n \to +\infty} q^n = 0 \; (|q| < 1); \qquad \text{7 Dạng vô định: } \frac{0}{0},\; \frac{\infty}{\infty},\; \infty - \infty,\; 0\cdot\infty,\; 1^\infty,\; 0^0,\; \infty^0`,
      conditionsLatex: tex`\frac{c}{\pm\infty} = 0 \; (c \in \mathbb{R}); \quad \frac{c}{0^+} = \operatorname{sgn}(c)\cdot\infty \; (c \neq 0); \quad (+\infty) + (+\infty) = +\infty; \quad (+\infty)\cdot(-\infty) = -\infty`,
      plainLanguage: tex`Trước khi lao vào dùng bất kỳ kỹ thuật cao siêu nào (L'Hôpital, VCB, nhân liên hợp...), bước **ĐẦU TIÊN** của mọi bài giới hạn là **THAY THỬ cận giới hạn vào** để phân loại xem nó thuộc phe **"Đã xác định"** (ra đáp số luôn!) hay phe **"7 Dạng vô định"** (chưa biết ai thắng ai thua, phải biến đổi khử vô định!):
- **Phe ĐÃ XÁC ĐỊNH (Chốt kết quả ngay!):** Một hằng số chia cho vô cùng lớn luôn bị nghiền nát về không ($\frac{5}{+\infty} = 0$); hằng số khác $0$ chia cho vô cùng bé thì nổ tung ra vô cực ($\frac{5}{0^+} = +\infty, \frac{-5}{0^+} = -\infty$); hai vô cực cùng dấu cộng nhau càng lớn hơn ($(+\infty) + (+\infty) = +\infty$); đặc biệt **$0^{+\infty} = 0$** và **$(+\infty)^{+\infty} = +\infty$** KHÔNG PHẢI dạng vô định!
- **Phe 7 DẠNG VÔ ĐỊNH (Cấm phán bừa!):** $\frac{0}{0}$, $\frac{\infty}{\infty}$, $\infty - \infty$ (hai gã khổng lồ kéo co chưa biết ai khỏe hơn!), $0 \cdot \infty$, và 3 dạng mũ $1^\infty$ (cơ số tiến sát $1$ mới vô định, còn $2^{+\infty} = +\infty$ và $(0.5)^{+\infty} = 0$ đã xác định rõ!), $0^0$, $\infty^0$.`,
      miniExampleLatex: tex`\lim_{x \to +\infty}\frac{3x^2 - 5x + 1}{2x^2 + 7} = \lim_{x \to +\infty}\frac{x^2\left(3 - \frac{5}{x} + \frac{1}{x^2}\right)}{x^2\left(2 + \frac{7}{x^2}\right)} = \frac{3 - 0 + 0}{2 + 0} = \frac{3}{2}`,
      miniExampleNote: tex`Với phân thức đa thức khi $x \to \pm\infty$ (dạng $\frac{\infty}{\infty}$), chỉ cần rút **lũy thừa bậc cao nhất** ra ngoài để đẩy phần còn lại về $\frac{c}{\infty} = 0$!`,
      variants: [
        {
          title: 'Quy tắc so sánh bậc nhanh cho phân thức Đa thức P(x) / Q(x) khi x -> ±infinity',
          latex: tex`\lim_{x \to +\infty}\frac{a_p x^p + \cdots}{b_q x^q + \cdots} = \begin{cases} \dfrac{a_p}{b_q} & \text{nếu } p = q \text{ (cùng bậc: lấy tỉ số 2 hệ số đầu)} \\[6pt] 0 & \text{nếu } p < q \text{ (bậc tử < bậc mẫu)} \\[4pt] \pm\infty & \text{nếu } p > q \text{ (bậc tử > bậc mẫu, dấu theo } a_p/b_q\text{)} \end{cases}`,
          note: tex`Dùng nhẩm đáp án trắc nghiệm và tìm tiệm cận ngang trong 1 giây! Khi trình bày tự luận, hãy đặt $x^{\max}$ ra làm nhân tử chung ở tử và mẫu.`
        },
        {
          title: 'Bẫy SỐNG CÒN khi rút x ra khỏi Căn bậc hai khi x -> -infinity (ÂM VÔ CỰC!)',
          latex: tex`\sqrt{a x^2 + bx + c} = |x|\sqrt{a + \frac{b}{x} + \frac{c}{x^2}} = \begin{cases} +x\sqrt{a + \frac{b}{x} + \frac{c}{x^2}} & \text{khi } x \to +\infty \; (x > 0) \\[6pt] \mathbf{-x}\sqrt{a + \frac{b}{x} + \frac{c}{x^2}} & \text{khi } x \to -\infty \; (x < 0\text{!}) \end{cases}`,
          note: tex`**90% sinh viên mất điểm ở đây:** Khi $x \to -\infty$ thì $x < 0$, nên $\sqrt{x^2} = |x| = \mathbf{-x}$ (có dấu TRỪ)! Quên dấu trừ này là sai toàn bộ bài giới hạn và tiệm cận ngang bên trái!`
        },
        {
          title: 'Rút cơ số lớn nhất a^n cho phân thức Hàm mũ khi n -> +infinity',
          latex: tex`\lim_{n \to +\infty}\frac{2\cdot 5^n - 3^n}{4\cdot 5^n + 2^n} = \lim_{n \to +\infty}\frac{5^n\big[2 - (3/5)^n\big]}{5^n\big[4 + (2/5)^n\big]} = \frac{2 - 0}{4 + 0} = \frac{1}{2}`,
          note: tex`Đặt cơ số mũ lớn nhất ($5^n$) ra ngoài để tất cả các tỉ số còn lại $\left(\frac{3}{5}\right)^n, \left(\frac{2}{5}\right)^n$ đều có $|q| < 1$ nên tiến sạch về $0$!`
        }
      ],
      patternRecognition: [
        tex`Giới hạn khi $n \to +\infty$ hoặc $x \to \pm\infty$ của phân thức chứa đa thức, căn thức hoặc lũy thừa $a^n$ (dạng $\frac{\infty}{\infty}$) $\implies$ rút bậc cao nhất (chú ý $\sqrt{x^2} = |x|$!).`,
        tex`Giới hạn hiệu hai căn cùng bậc hàng đầu khi $x \to \pm\infty$, ví dụ $\lim_{x \to +\infty}(\sqrt{x^2 + 4x} - x)$ $\implies$ đây là dạng vô định **$\infty - \infty$**, KHÔNG ĐƯỢC rút $x$ ra ngoài (vì sẽ biến thành $\infty \cdot 0$ vẫn vô định!), mà **bắt buộc nhân lượng liên hợp**!`,
        tex`Bất kỳ bài giới hạn nào trước khi dùng quy tắc L'Hôpital: phải kiểm tra chắc chắn nó đúng dạng $\frac{0}{0}$ hoặc $\frac{\infty}{\infty}$ (nếu không phải vô định mà đạo hàm tử chia đạo hàm mẫu là **SAI 100%**!).`
      ],
      patternKeywords: [
        '7 dang vo dinh', '0/0', 'vo cung chia vo cung', 'vo cung tru vo cung', '1 mu vo cung', 'rut bac cao nhat', 'can(x^2) = |x| = -x'
      ],
      examTips: [
        tex`**Phân biệt khi nào Rút $x$, khi nào Nhân liên hợp cho hiệu căn $\sqrt{ax^2 + bx} - cx$ khi $x \to +\infty$:**
- Nếu hai hệ số đầu bằng nhau ($\sqrt{a} = c$, ví dụ $\sqrt{x^2 + 4x} - x$): thay vào ra $\infty - \infty$ cùng bậc triệt tiêu $\implies$ **BẮT BUỘC NHÂN LIÊN HỢP**!
- Nếu khác bậc / khác hệ số đầu (ví dụ $\sqrt{4x^2 + 1} - x$ có $2x - x = x$): chỉ cần **RÚT $x$ RA NGOÀI** $= \lim x(\sqrt{4 + 1/x^2} - 1) = (+\infty)\cdot(2 - 1) = +\infty$ xong ngay!`,
        tex`Ba dạng vô định mũ $1^\infty, 0^0, \infty^0$ của $u(x)^{v(x)}$ ở đại học đều được hạ gục chung bằng một chiêu mũ hóa: viết $u^v = e^{v \ln u}$ để đưa về dạng tích $0 \cdot \infty$ trên số mũ!`
      ],
      classicMistakes: [
        tex`**Quên $|x| = -x$ khi $x \to -\infty$:** Viết $\lim_{x \to -\infty} \frac{\sqrt{x^2 + 1}}{x} = \lim \frac{x\sqrt{1 + 1/x^2}}{x} = 1$ (SAI! Vì $x < 0$ nên $\sqrt{x^2} = -x$, kết quả đúng phải là **$-1$**!).`,
        tex`**Ngộ nhận các biểu thức xác định là vô định (hoặc ngược lại):** Tưởng $1^{+\infty} = 1$ (SAI! Ví dụ $\lim_{n\to\infty}(1 + \frac{1}{n})^n = e \approx 2.718 \neq 1$, vì cơ số chỉ *tiến tới* $1$ chứ chưa bằng $1$!); hoặc tưởng $0^{+\infty}$ là vô định (SAI! Cơ số nhỏ gần $0$ mũ vô cùng lớn càng tiến sát về **$0$**!).`,
        tex`Dùng L'Hôpital cho biểu thức KHÔNG vô định: ví dụ $\lim_{x \to 0}\frac{\cos x}{x + 1} = \frac{1}{1} = 1$, nếu nhắm mắt đạo hàm tử và mẫu ra $\frac{-\sin 0}{1} = 0$ là mất trắng điểm!`
      ],
      prerequisiteIds: ['pre-arith-sign-mul', 'pre-alg-distribute-factor', 'pre-alg-abs-value', 'pre-pow-basic-rules', 'pre-rad-nth-rules', 'pre-rad-conjugate'],
      relatedFormulaIds: ['pre-seq-arithmetic-geometric', 'pre-lim-infinitesimals-basic'],
      workedExamples: [
        {
          id: 'ex-lim-inf-1',
          difficulty: 'trung-binh',
          title: 'Khử dạng vô định infinity / infinity chứa căn thức khi x -> -infinity (Bẫy kinh điển |x| = -x!)',
          problemStatement: tex`Tính giới hạn $L = \lim_{x \to -\infty} \frac{\sqrt{4x^2 - 3x + 1} + x}{2x - 5}$.`,
          problemLatex: tex`L = \lim_{x \to -\infty} \frac{\sqrt{4x^2 - 3x + 1} + x}{2x - 5}`,
          goalSummary: 'Nhận diện dạng vô định vô cực chia vô cực khi x -> -infinity, đặt x^2 ra nhân tử chung trong căn, đưa ra ngoài căn thành |x| = -x (do x < 0!), đặt nhân tử chung x ở cả tử và mẫu, giản ước x rồi dùng c/infinity = 0.',
          finalAnswerLatex: tex`L = -\frac{1}{2}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Thay thử xu hướng x -> -infinity để nhận diện dạng vô định và dấu của x',
              actionTag: 'Nhận diện dạng vô định',
              latex: tex`x \to -\infty \; (\hlA{x < 0}): \quad \text{Tử } \sim \sqrt{4x^2} + x = 2|x| + x = -2x + x = -x \to \hlT{+\infty}, \quad \text{Mẫu } = 2x - 5 \to \hlT{-\infty} \implies \text{Dạng } \hlA{\frac{\infty}{\infty}}`,
              transitionLabel: 'Đề bài xuất phát -> Kiểm tra dạng vô định khi x -> -infinity',
              explanation: tex`Khi $x \to -\infty$ thì $x < 0$ rất lớn về độ lớn: $\sqrt{4x^2 - 3x + 1} \sim 2|x| = -2x \to +\infty$, cộng với $x \to -\infty$ vẫn còn cỡ $-x \to +\infty$ (hai hệ số độ lớn $2 \neq 1$ nên không bị triệt tiêu!), trong khi mẫu $2x - 5 \to -\infty$. Đây là dạng vô định $\frac{\infty}{\infty}$ khử bằng cách rút bậc cao nhất $x$.`,
              narrationText: 'Bước một, nhận diện dạng bài khi x tiến tới âm vô cực, tức là x mang dấu âm: tử số tiến tới dương vô cực, mẫu số tiến tới âm vô cực. Đây là dạng vô định vô cực chia vô cực, ta khử bằng cách đặt bậc cao nhất là x ra ngoài.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-lim-infinity-rules',
                  role: 'primary',
                  whyUsed: 'Nhận diện dạng vô định vô cực trên vô cực trước khi rút bậc cao nhất.',
                  mappings: [
                    { symbolLatex: tex`\frac{\infty}{\infty}`, expressionLatex: tex`\frac{+\infty}{-\infty}`, note: 'Bậc tử = bậc mẫu = bậc 1' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cận giới hạn có dấu trừ **$x \to -\infty$** đi kèm căn bậc chẵn $\sqrt{4x^2 \dots}$!`,
                whyThisStep: tex`Ghi chú thật to chữ **$(x < 0)$** ngay dòng đầu tiên để bật chuông báo động cho bước phá căn!`,
                pitfallToAvoid: tex`Đừng thấy trên tử có $\sqrt{\dots} + x$ khi $x \to -\infty$ (tức $+\infty + (-\infty)$) mà vội nhân liên hợp! Vì hệ số căn $\sqrt{4} = 2 \neq 1$, rút $x$ ra ngoài là ra ngay lập tức!`
              }
            },
            {
              stepIndex: 2,
              title: 'Đặt bậc cao nhất x^2 làm nhân tử chung ở BÊN TRONG dấu căn bậc hai',
              actionTag: 'Rút x^2 bên trong căn',
              latex: tex`L = \lim_{x \to -\infty} \frac{\sqrt{\hlR{x^2}\left(\hlR{4 - \frac{3}{x} + \frac{1}{x^2}}\right)} + x}{2x - 5}`,
              transitionLabel: 'Đặt x^2 ra ngoài ở trong căn: 4x^2 - 3x + 1 = x^2(4 - 3/x + 1/x^2)',
              explanation: tex`Bên trong căn bậc hai, bậc cao nhất là $x^2$. Ta chia từng hạng tử cho $x^2$: $\frac{4x^2}{x^2} = 4$, $\frac{-3x}{x^2} = -\frac{3}{x}$, và $\frac{1}{x^2}$.`,
              narrationText: 'Bước hai, bên trong dấu căn bậc hai, ta đặt lũy thừa cao nhất là x bình phương làm nhân tử chung, bên trong ngoặc còn 4 trừ 3 phần x cộng 1 phần x bình.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Đặt nhân tử chung x^2 bên trong biểu thức dưới dấu căn.',
                  mappings: [
                    { symbolLatex: tex`4x^2 - 3x + 1`, expressionLatex: tex`x^2\left(4 - \frac{3}{x} + \frac{1}{x^2}\right)`, note: 'Với x != 0' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Không nóng vội đưa thẳng ra ngoài căn ngay trong 1 bước!`,
                whyThisStep: tex`Tách riêng bước đặt $x^2$ trong căn và bước khai căn $\sqrt{x^2} = |x|$ giúp người mất gốc không bao giờ nhảy cóc quên trị tuyệt đối!`,
                pitfallToAvoid: tex`Kiểm tra nhân ngược $x^2 \cdot \left(-\frac{3}{x}\right) = -3x$, đúng bậc và đúng dấu.`
              }
            },
            {
              stepIndex: 3,
              title: 'Đưa x^2 ra ngoài căn bậc hai thành |x| rồi phá trị tuyệt đối |x| = -x (do x < 0!)',
              actionTag: 'Phá căn: căn(x^2) = |x| = -x',
              latex: tex`L = \lim_{x \to -\infty} \frac{\hlT{|x|}\sqrt{4 - \frac{3}{x} + \frac{1}{x^2}} + x}{2x - 5} = \lim_{x \to -\infty} \frac{\hlM{-x}\sqrt{4 - \frac{3}{x} + \frac{1}{x^2}} + x}{2x - 5}`,
              transitionLabel: 'Áp dụng căn(A^2 . B) = |A|.căn(B) và vì x -> -infinity (x < 0) nên |x| = -x!',
              explanation: tex`Theo hằng đẳng thức căn thức: $\sqrt{x^2 \cdot B} = |x|\sqrt{B}$. Vì $x \to -\infty$ nên $x$ là **số âm** ($x < 0$), do đó theo định nghĩa giá trị tuyệt đối: **$|x| = -x$** (bản thân $-x$ lúc này mới là số dương!).`,
              narrationText: 'Bước ba, bước quan trọng nhất toàn bài: đưa x bình phương ra khỏi căn bậc hai phải thành giá trị tuyệt đối của x. Vì x tiến tới âm vô cực nên x âm, phá trị tuyệt đối bắt buộc đổi thành trừ x!',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'pre-rad-nth-rules',
                  role: 'prerequisite',
                  whyUsed: 'Hằng đẳng thức khai căn bậc chẵn: căn(x^2) = |x|.',
                  mappings: [
                    { symbolLatex: tex`\sqrt{x^2}`, expressionLatex: tex`|x|`, note: 'Luôn không âm' }
                  ]
                },
                {
                  formulaId: 'pre-alg-abs-value',
                  role: 'prerequisite',
                  whyUsed: 'Định nghĩa trị tuyệt đối với số âm: khi x < 0 thì |x| = -x.',
                  mappings: [
                    { symbolLatex: tex`|x| \; (x < 0)`, expressionLatex: tex`-x`, note: 'x âm => -x dương!' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Nếu thấy thắc mắc *"Sao căn bậc hai không âm mà lại có dấu trừ $-x$?"*, hãy thử thay $x = -10$: $-x = -(-10) = +10 > 0$! Chính dấu trừ đó biến số âm $x$ thành số dương!`,
                whyThisStep: tex`Bảo toàn dấu dương của $\sqrt{4x^2 - 3x + 1}$ khi $x < 0$.`,
                pitfallToAvoid: tex`Ai bỏ qua $|x|$ mà viết thẳng $+x\sqrt{4 - \dots}$ sẽ ra tử số $(2 + 1)x = 3x \implies$ đáp án ra $+\frac{3}{2}$ sai cả dấu lẫn độ lớn!`
              }
            },
            {
              stepIndex: 4,
              title: 'Đặt nhân tử chung x ra ngoài ở cả tử số và mẫu số',
              actionTag: 'Đặt nhân tử chung x',
              latex: tex`L = \lim_{x \to -\infty} \frac{\hlR{x}\left(\hlR{-\sqrt{4 - \frac{3}{x} + \frac{1}{x^2}} + 1}\right)}{\hlR{x}\left(\hlR{2 - \frac{5}{x}}\right)}`,
              transitionLabel: 'Nhóm x trên tử và rút x ở mẫu: 2x - 5 = x(2 - 5/x)',
              explanation: tex`Trên tử cả hai cụm đều có thừa số $x$, đặt $x$ ra ngoài còn $\left(-\sqrt{4 - \frac{3}{x} + \frac{1}{x^2}} + 1\right)$. Dưới mẫu đặt $x$ ra ngoài $2x - 5 = x\left(2 - \frac{5}{x}\right)$.`,
              narrationText: 'Bước bốn, đặt nhân tử chung x ra ngoài trên tử số và đặt x ra ngoài ở dưới mẫu số.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Đặt nhân tử chung x ở cả tử và mẫu.',
                  mappings: [
                    { symbolLatex: tex`-x\sqrt{\dots} + x`, expressionLatex: tex`x\big(-\sqrt{\dots} + 1\big)`, note: 'x chia x còn +1!' },
                    { symbolLatex: tex`2x - 5`, expressionLatex: tex`x\left(2 - \frac{5}{x}\right)`, note: 'Mẫu số' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Thừa số $x$ gây ra vô cực $\frac{\infty}{\infty}$ đã lộ diện ở cả tử và mẫu!`,
                whyThisStep: tex`Cô lập thủ phạm gây vô định để chuẩn bị gạch bỏ.`,
                pitfallToAvoid: tex`Khi rút $x$ ra khỏi $+ x$ ở cuối tử số, bên trong ngoặc phải còn số **$+ 1$**, đừng rút hết rồi bỏ trống thành $0$!`
              }
            },
            {
              stepIndex: 5,
              title: 'Giản ước thừa số chung x (khử hoàn toàn dạng vô định infinity / infinity!)',
              actionTag: 'Giản ước khử vô định',
              latex: tex`L = \lim_{x \to -\infty} \frac{\hlC{x}\left(-\sqrt{4 - \frac{3}{x} + \frac{1}{x^2}} + 1\right)}{\hlC{x}\left(2 - \frac{5}{x}\right)} = \lim_{x \to -\infty} \hlR{\frac{-\sqrt{4 - \frac{3}{x} + \frac{1}{x^2}} + 1}{2 - \frac{5}{x}}}`,
              transitionLabel: 'Triệt tiêu x ở tử và mẫu (vì x -> -infinity nên x != 0)',
              explanation: tex`Vì $x \to -\infty$ nên chắc chắn $x \neq 0$, ta gạch bỏ hoàn toàn thừa số $x$ ở tử và mẫu. Dạng vô định $\frac{\infty}{\infty}$ đã bị phá vỡ hoàn toàn!`,
              narrationText: 'Bước năm, giản ước thừa số x ở cả tử và mẫu. Lúc này dạng vô định vô cực chia vô cực đã bị khử sạch hoàn toàn.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Rút gọn nhân tử chung x != 0 của phân thức.',
                  mappings: [
                    { symbolLatex: tex`\frac{x \cdot A}{x \cdot B}`, expressionLatex: tex`\frac{A}{B}`, note: 'x != 0' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mọi chữ $x$ còn lại đều đã bị nhốt dưới mẫu của các phân số $\frac{c}{x}$ và $\frac{c}{x^2}$!`,
                whyThisStep: tex`Chuyển toàn bộ các thành phần chứa $x$ về giới hạn cơ bản bằng $0$.`,
                pitfallToAvoid: tex`Giữ nguyên dấu trừ đứng trước dấu căn $-\sqrt{\dots}$ trên tử số.`
              }
            },
            {
              stepIndex: 6,
              title: 'Áp dụng quy tắc hằng số chia vô cực bằng 0 và tính giá trị cuối cùng',
              actionTag: 'Thay c/infinity = 0 & kết luận',
              latex: tex`L = \frac{-\sqrt{4 - \hlT{0} + \hlT{0}} + 1}{2 - \hlT{0}} = \frac{\hlT{-2 + 1}}{2} = \hlR{-\frac{1}{2}}`,
              transitionLabel: 'Áp dụng lim (c / x^k) = 0 khi x -> -infinity cho -3/x, 1/x^2, -5/x',
              explanation: tex`Khi $x \to -\infty$, các phân thức $\frac{3}{x} \to 0$, $\frac{1}{x^2} \to 0$ và $\frac{5}{x} \to 0$. Thay vào ta được $\frac{-\sqrt{4} + 1}{2} = \frac{-2 + 1}{2} = -\frac{1}{2}$.`,
              narrationText: 'Bước sáu, khi x tiến tới âm vô cực thì các phân thức 3 phần x, 1 phần x bình và 5 phần x đều tiến về 0. Tử số còn âm căn 4 cộng 1 tức âm 2 cộng 1 bằng âm 1, chia cho mẫu số 2, kết quả giới hạn bằng âm 1 phần 2.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-lim-infinity-rules',
                  role: 'primary',
                  whyUsed: 'Quy tắc giới hạn cơ bản: hằng số chia cho vô cực bằng 0.',
                  mappings: [
                    { symbolLatex: tex`\frac{c}{\pm\infty}`, expressionLatex: tex`-\frac{3}{x} \to 0,\; \frac{1}{x^2} \to 0,\; -\frac{5}{x} \to 0`, note: 'Các đuôi bậc thấp biến mất' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Sau khi thay giới hạn, không còn viết chữ $\lim_{x \to -\infty}$ nữa!`,
                whyThisStep: tex`Kiểm tra dấu bằng phép thử số siêu nhanh trên Casio: bấm phím CALC tại $x = -10000$ sẽ thấy máy hiện $-0.4997\dots$ sát rạt $-\frac{1}{2} = -0.5$, yên tâm 1000%!`,
                pitfallToAvoid: tex`Khi chưa thay hết tất cả các chữ $x$ thì phải giữ chữ $\lim$; khi đã thay xong ra số thì phải bỏ chữ $\lim$ đi (không thay nửa vời một nửa còn $x$, một nửa đã thay $0$!).`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'q-lim-inf-1',
          question: tex`Trong các biểu thức giới hạn dưới đây, biểu thức nào **KHÔNG PHẢI** là dạng vô định (tức đã xác định ngay kết quả)?`,
          options: [
            tex`$1^{+\infty}$`,
            tex`$0 \cdot (+\infty)$`,
            tex`$0^{+\infty}$`,
            tex`$(+\infty)^0$`
          ],
          correctIndex: 2,
          explanation: tex`$1^\infty$, $0\cdot\infty$ và $\infty^0$ đều nằm trong danh sách **7 dạng vô định**; riêng $0^{+\infty}$ có cơ số tiến về $0$ và mũ tiến ra $+\infty$ (càng nhân nhỏ lại càng sát $0$) nên **KHÔNG vô định**, kết quả luôn bằng $0$!`
        },
        {
          id: 'q-lim-inf-2',
          question: tex`Giá trị của giới hạn $\lim_{x \to -\infty} \frac{\sqrt{9x^2 + 2}}{x - 1}$ bằng:`,
          options: [tex`$3$`, tex`$-3$`, tex`$9$`, tex`$-9$`],
          correctIndex: 1,
          explanation: tex`Vì $x \to -\infty$ ($x < 0$) nên $\sqrt{9x^2 + 2} = |x|\sqrt{9 + 2/x^2} = -x\sqrt{9 + 2/x^2}$. Chia cả tử và mẫu cho $x$ được $\frac{-\sqrt{9 + 0}}{1 - 0} = -3$.`
        }
      ]
    },

    // ==================== 4. BẢNG VÔ CÙNG BÉ (VCB) TƯƠNG ĐƯƠNG SƠ CẤP ====================
    {
      id: 'pre-lim-infinitesimals-basic',
      kind: 'prerequisite',
      courseId: 'prereq',
      chapterId: 'prereq-ch7-sequences-limits',
      order: 4,
      gradeOrigin: 'Giải tích Đại học Chương 1 — Đại lượng Vô cùng bé (VCB) tương đương',
      title: 'Bảng Vô cùng bé (VCB) Tương đương Sơ cấp khi u(x) -> 0 & Quy tắc thay thế',
      shortTitle: 'Bảng VCB tương đương (u -> 0)',
      level: 'trung-binh',
      formulaLatex: tex`\text{Khi } u \to 0: \quad \sin u \sim \tan u \sim \arcsin u \sim \arctan u \sim e^u - 1 \sim \ln(1 + u) \sim u; \qquad 1 - \cos u \sim \frac{u^2}{2}; \qquad (1 + u)^\alpha - 1 \sim \alpha u`,
      conditionsLatex: tex`\text{Định nghĩa: } \alpha(x) \sim \beta(x) \iff \lim \frac{\alpha(x)}{\beta(x)} = 1; \quad \text{BẮT BUỘC } u(x) \to 0 \text{ và CHỈ thay trực tiếp trong TÍCH / THƯƠNG!}`,
      plainLanguage: tex`Một hàm $u(x)$ được gọi là **Vô cùng bé (VCB)** khi nó tiến dần về **$0$** ($u(x) \to 0$). Bảng VCB tương đương là **"vũ khí hạt nhân"** số 1 của sinh viên đại học giúp giải các bài giới hạn $\frac{0}{0}$ dài nửa trang giấy cấp 3 chỉ trong **2 dòng**!
Bản chất cực dễ hiểu: khi $u$ siêu nhỏ gần $0$, các đường cong phức tạp ($\sin u, \tan u, e^u - 1, \ln(1+u)$) đều duỗi thẳng ra xấp xỉ đúng đường thẳng **$u$**! Riêng $1 - \cos u$ cong bậc hai nên xấp xỉ **$\frac{u^2}{2}$**, và căn thức $\sqrt[n]{1 + u} - 1 = (1 + u)^{1/n} - 1$ xấp xỉ **$\frac{u}{n}$**!
**LUẬT SỐNG CÒN DUY NHẤT PHẢI KHẮC LÊN TAY:**
1. Phải kiểm tra **cái ruột $u(x)$ thực sự tiến về $0$**! (Ví dụ khi $x \to \pi$, $\sin x \to 0$ nhưng ruột $x \to \pi \neq 0$ nên CẤM viết $\sin x \sim x$!)
2. **CHỈ thay VCB tương đương trong phép NHÂN và phép CHIA**; **CẤM TUYỆT ĐỐI** thay trong phép CỘNG/TRỪ làm triệt tiêu bậc nhất (ví dụ $\tan x - \sin x$ mà thay $x - x = 0$ là 0 điểm ngay lập tức!).`,
      miniExampleLatex: tex`\lim_{x \to 0}\frac{\ln(1 + 3x)}{\sin(2x)} = \lim_{x \to 0}\frac{3x}{2x} = \frac{3}{2} \qquad (\text{do khi } x \to 0 \text{ thì } 3x \to 0,\; 2x \to 0)`,
      miniExampleNote: tex`Thay $\ln(1 + 3x) \sim 3x$ trên tử và $\sin(2x) \sim 2x$ dưới mẫu (phép chia!) — giải xong trong 3 giây không cần L'Hôpital!`,
      variants: [
        {
          title: 'Mở rộng cho Cơ số mũ a^u - 1, Căn bậc n và Hàm Hyperbolic khi u -> 0',
          latex: tex`a^u - 1 \sim u\ln a \; (a > 0), \qquad \sqrt{1 + u} - 1 \sim \frac{u}{2}, \qquad \sqrt[n]{1 + u} - 1 \sim \frac{u}{n}, \qquad \sinh u \sim u, \qquad \cosh u - 1 \sim \frac{u^2}{2}`,
          note: tex`Công thức $\sqrt[n]{1 + u} - 1 \sim \frac{u}{n}$ giúp bạn vứt bỏ hoàn toàn phép nhân lượng liên hợp bậc 2, bậc 3, bậc 5 dài lê thê ở cấp 3!`
        },
        {
          title: 'Quy tắc Ngắt bỏ VCB bậc cao trong một tổng các VCB khác bậc!',
          latex: tex`u \to 0 \text{ và } 0 < p < q \implies a u^p + b u^q \sim a u^p \quad \left(\text{ví dụ khi } x \to 0: \; 3x^2 + 5x^4 - x^5 \sim 3x^2\right)`,
          note: tex`**Cực kỳ chú ý sự trái ngược:** Khi $x \to \infty$ thì giữ lại bậc **CAO NHẤT**, nhưng khi $x \to 0$ ($x = 0.001$ thì $x^4 = 10^{-12}$ nhỏ li ti không đáng kể so với $x^2 = 10^{-6}$!) nên phải giữ lại **BẬC THẤP NHẤT**!`
        },
        {
          title: '3 VCB Bậc Ba cứu cánh khi bậc nhất bị triệt tiêu (Từ khai triển Maclaurin)',
          latex: tex`\text{Khi } u \to 0: \quad u - \sin u \sim \frac{u^3}{6}, \qquad \tan u - u \sim \frac{u^3}{3}, \qquad \tan u - \sin u = \tan u(1 - \cos u) \sim u \cdot \frac{u^2}{2} = \frac{u^3}{2}`,
          note: tex`Với $\tan u - \sin u$, không cần thuộc Maclaurin vẫn xử lý ngon lành bằng cách **đặt nhân tử chung** $\tan u(1 - \cos u)$ để biến hiệu thành **tích** rồi thay VCB hợp pháp 100%!`
        }
      ],
      patternRecognition: [
        tex`Giới hạn dạng vô định $\frac{0}{0}$ khi $x \to 0$ (hoặc đổi biến $t = x - x_0 \to 0$, $t = \frac{1}{x} \to 0$) mà tử và mẫu là tích/thương của $\sin, \tan, \arcsin, \arctan, e^u - 1, \ln(1+u), 1 - \cos u, \sqrt[n]{1+u} - 1$.`,
        tex`So sánh bậc hội tụ của chuỗi số dương $\sum u_n$ trong Toán cao cấp 2 bằng tiêu chuẩn so sánh tương đương khi $n \to +\infty$ (với $\frac{1}{n} \to 0$, ví dụ $\sin\frac{1}{n^2} \sim \frac{1}{n^2}$, $\ln\left(1 + \frac{1}{\sqrt{n}}\right) \sim \frac{1}{\sqrt{n}}$)!`,
        tex`Xét sự hội tụ của tích phân suy rộng loại 1 và loại 2 tại lân cận điểm kỳ dị trong Giải tích 1.`
      ],
      patternKeywords: [
        'vo cung be tuong duong', 'VCB', 'sin u ~ u', 'ln(1+u) ~ u', 'e^u - 1 ~ u', '1 - cos u ~ u^2/2', '(1+u)^alpha - 1 ~ alpha u'
      ],
      examTips: [
        tex`Nếu gặp $\ln(\cos x)$ khi $x \to 0$ (chưa có số $1 + \dots$ bên trong $\ln$!), hãy **thêm $1$ bớt $1$**: $\ln(\cos x) = \ln\big(1 + (\cos x - 1)\big) \sim \cos x - 1 = -(1 - \cos x) \sim -\frac{x^2}{2}$! Chiêu $\ln(A) = \ln(1 + (A - 1)) \sim A - 1$ khi $A \to 1$ là tuyệt kỹ ăn điểm câu khó!`,
        tex`Nếu gặp hiệu hai hàm mũ như $e^{3x} - e^{x}$ khi $x \to 0$, đừng thay từng cái thành $(1+3x) - (1+x)$ trong hiệu; hãy **đặt $e^x$ ra làm nhân tử chung**: $e^x(e^{2x} - 1)$, lúc này đã là **phép tích** nên thay $e^{2x} - 1 \sim 2x$ và $e^0 = 1$ hợp lệ 100% không bao giờ bị bắt bẻ!`
      ],
      classicMistakes: [
        tex`**TỘI ĐỒ SỐ 1 — Thay VCB trong hiệu triệt tiêu:** Tính $\lim_{x \to 0} \frac{\tan x - \sin x}{x^3}$ mà thay $\tan x \sim x, \sin x \sim x$ để tử ra $\frac{x - x}{x^3} = 0$ (SAI HOÀN TOÀN! Đáp án đúng là $\frac{1}{2}$!).`,
        tex`**Thay VCB khi ruột KHÔNG tiến về $0$:** Tính $\lim_{x \to \infty} x\sin x$ viết $\sin x \sim x$ hoặc $\lim_{x \to 1} \frac{\ln(1 + x)}{x}$ viết $\ln(1 + x) \sim x$ (SAI! Khi $x \to 1$ thì ruột là $x \to 1 \neq 0$, $\ln(1+1) = \ln 2 \neq 0$ không phải VCB!).`,
        tex`Quên chia $2$ hoặc quên bình phương toàn bộ $u$ trong $1 - \cos u \sim \frac{u^2}{2}$: ví dụ $1 - \cos(4x) \sim \frac{(4x)^2}{2} = \frac{16x^2}{2} = 8x^2$ (chứ không phải $\frac{4x^2}{2} = 2x^2$!).`
      ],
      prerequisiteIds: ['pre-arith-frac-muldiv', 'pre-pow-basic-rules', 'pre-pow-zero-neg-frac', 'pre-log-def-ln', 'pre-trig-double-triple', 'pre-lim-infinity-rules'],
      relatedFormulaIds: ['pre-deriv-trig-inv-hyp', 'pre-deriv-exp-log'],
      workedExamples: [
        {
          id: 'ex-lim-vcb-1',
          difficulty: 'trung-binh',
          title: 'Khử dạng vô định 0/0 phức tạp chỉ bằng Tích/Thương các VCB tương đương',
          problemStatement: tex`Tính giới hạn $I = \lim_{x \to 0} \frac{\ln(1 + 2x)\cdot\big(1 - \cos(3x)\big)}{\big(e^{4x} - 1\big)\cdot\sin^2 x}$.`,
          problemLatex: tex`I = \lim_{x \to 0} \frac{\ln(1 + 2x)\cdot\big(1 - \cos(3x)\big)}{\big(e^{4x} - 1\big)\cdot\sin^2 x}`,
          goalSummary: 'Kiểm tra dạng vô định 0/0 và cấu trúc toàn phép nhân/chia hợp lệ, kiểm tra mọi biểu thức ruột u(x) đều tiến về 0, thay lần lượt từng thừa số bằng VCB tương đương (chú ý (3x)^2/2), rút gọn x^3 và tính tỉ số hằng số.',
          finalAnswerLatex: tex`I = \frac{9}{4}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Kiểm tra dạng vô định 0/0 và xác nhận cấu trúc 100% là TÍCH & THƯƠNG',
              actionTag: 'Kiểm tra điều kiện thay VCB',
              latex: tex`x \to 0: \quad \frac{\ln(1 + 0)\cdot(1 - \cos 0)}{(e^0 - 1)\cdot\sin^2 0} \longrightarrow \text{Dạng } \hlA{\frac{0 \cdot 0}{0 \cdot 0} = \frac{0}{0}} \quad (\text{Tử và mẫu hoàn toàn là PHÉP NHÂN!})`,
              transitionLabel: 'Đề bài xuất phát -> Thay thử x = 0 và kiểm tra phép toán',
              explanation: tex`Thay $x = 0$: $\ln 1 = 0$, $1 - \cos 0 = 1 - 1 = 0$, $e^0 - 1 = 1 - 1 = 0$, $\sin 0 = 0$, nên đây là dạng vô định $\frac{0}{0}$. Quan trọng nhất: cả tử số lẫn mẫu số đều được kết nối với nhau bằng **phép nhân** (không có phép cộng/trừ giữa các cụm VCB!), nên đủ điều kiện 100% để thay VCB tương đương trực tiếp cho từng thừa số!`,
              narrationText: 'Bước một, thay thử x bằng 0 thấy cả bốn thừa số ở tử và mẫu đều tiến về 0, tạo thành dạng vô định 0 trên 0. Vì tử và mẫu đều là phép nhân và phép chia thuần túy nên ta được phép thay vô cùng bé tương đương trực tiếp cho từng thừa số.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-lim-infinity-rules',
                  role: 'prerequisite',
                  whyUsed: 'Nhận diện dạng vô định 0/0 khi thay cận x = 0.',
                  mappings: [
                    { symbolLatex: tex`\frac{0}{0}`, expressionLatex: tex`\frac{0 \cdot 0}{0 \cdot 0}`, note: 'Cần khử vô định' }
                  ]
                },
                {
                  formulaId: 'pre-lim-infinitesimals-basic',
                  role: 'primary',
                  whyUsed: 'Kiểm tra quy tắc vàng: chỉ thay thế VCB tương đương trong tích và thương.',
                  mappings: [
                    { symbolLatex: tex`\frac{\alpha_1 \cdot \alpha_2}{\beta_1 \cdot \beta_2}`, expressionLatex: tex`\frac{\tilde{\alpha}_1 \cdot \tilde{\alpha}_2}{\tilde{\beta}_1 \cdot \tilde{\beta}_2}`, note: 'Hợp lệ tuyệt đối' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Nếu bài này mà giải bằng L'Hôpital thì đạo hàm bậc 3 của tích ở tử và mẫu sẽ dài hơn 2 trang giấy!`,
                whyThisStep: tex`Nhìn thấy tích/thương của $\ln(1+u), 1-\cos u, e^u - 1, \sin u$ khi $x \to 0$ là dấu hiệu 100% phải rút VCB tương đương ra dùng!`,
                pitfallToAvoid: tex`Lưu ý dấu trừ trong $1 - \cos(3x)$ và $e^{4x} - 1$ là **bản thân cấu trúc nội bộ của 1 công thức VCB chuẩn**, không phải hiệu của hai VCB rời đem trừ nhau!`
              }
            },
            {
              stepIndex: 2,
              title: 'Thay thế hai VCB bậc nhất: ln(1 + 2x) ~ 2x và (e^(4x) - 1) ~ 4x',
              actionTag: 'Thay VCB cho ln và hàm mũ',
              latex: tex`\text{Khi } x \to 0 \implies \begin{cases} 2x \to 0 \implies \hlT{\ln(1 + 2x)} \sim \hlR{2x} \\ 4x \to 0 \implies \hlT{e^{4x} - 1} \sim \hlR{4x} \end{cases}`,
              transitionLabel: 'Áp dụng ln(1 + u) ~ u (với u = 2x) và e^u - 1 ~ u (với u = 4x)',
              explanation: tex`Khi $x \to 0$ thì các ruột $u_1 = 2x \to 0$ và $u_2 = 4x \to 0$. Theo bảng VCB cơ bản: $\ln(1 + 2x) \sim 2x$ và $e^{4x} - 1 \sim 4x$.`,
              narrationText: 'Bước hai, khi x tiến về 0 thì 2x và 4x đều tiến về 0. Áp dụng bảng vô cùng bé: ln của 1 cộng 2x tương đương với 2x; và e mũ 4x trừ 1 tương đương với 4x.',
              durationMs: 4300,
              formulaRefs: [
                {
                  formulaId: 'pre-lim-infinitesimals-basic',
                  role: 'primary',
                  whyUsed: 'Áp dụng ln(1 + u) ~ u và e^u - 1 ~ u khi u -> 0.',
                  mappings: [
                    { symbolLatex: tex`\ln(1 + u)`, expressionLatex: tex`\ln(1 + 2x) \sim 2x`, note: 'u = 2x -> 0' },
                    { symbolLatex: tex`e^u - 1`, expressionLatex: tex`e^{4x} - 1 \sim 4x`, note: 'u = 4x -> 0' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đúng khuôn có sẵn số $1 + (\dots)$ trong $\ln$ và $(\dots) - 1$ sau hàm mũ $e^u$.`,
                whyThisStep: tex`Biến hai hàm siêu việt khó nhằn thành hai đơn thức $2x$ và $4x$ trong tích tắc!`,
                pitfallToAvoid: tex`Nếu đề cho $\ln(1 - 2x)$ thì $u = -2x$ (nhớ lấy cả dấu trừ: $\sim -2x$!).`
              }
            },
            {
              stepIndex: 3,
              title: 'Thay thế hai VCB bậc hai: 1 - cos(3x) ~ (3x)^2 / 2 và sin^2(x) ~ x^2',
              actionTag: 'Thay VCB cho 1 - cos & sin^2',
              latex: tex`\text{Khi } x \to 0 \implies \begin{cases} 3x \to 0 \implies \hlT{1 - \cos(3x)} \sim \frac{\hlA{(3x)^2}}{2} = \hlR{\frac{9x^2}{2}} \\[6pt] \hlT{\sin^2 x} = (\sin x)^2 \sim \hlR{x^2} \end{cases}`,
              transitionLabel: 'Áp dụng 1 - cos u ~ u^2 / 2 với u = 3x (bọc ngoặc (3x)^2 = 9x^2!) và sin x ~ x',
              explanation: tex`Với $u_3 = 3x \to 0$: áp dụng $1 - \cos u \sim \frac{u^2}{2}$, **bắt buộc bọc ngoặc bình phương cả cụm $(3x)^2 = 9x^2$**, chia $2$ được $\frac{9x^2}{2}$! Dưới mẫu: vì $\sin x \sim x$ nên lũy thừa của tích $\sin^2 x = (\sin x)\cdot(\sin x) \sim x \cdot x = x^2$.`,
              narrationText: 'Bước ba, xử lý hai vô cùng bé bậc hai: với 1 trừ cos 3x, áp dụng u bình chia 2 với u là cả cụm 3x đóng ngoặc tất cả bình phương, được 9 x bình chia 2. Còn sin bình x tương đương với x bình.',
              durationMs: 4700,
              formulaRefs: [
                {
                  formulaId: 'pre-lim-infinitesimals-basic',
                  role: 'primary',
                  whyUsed: 'Áp dụng 1 - cos u ~ u^2 / 2 và sin u ~ u khi u -> 0.',
                  mappings: [
                    { symbolLatex: tex`1 - \cos u`, expressionLatex: tex`\frac{(3x)^2}{2} = \frac{9x^2}{2}`, note: 'u = 3x => u^2 = 9x^2' },
                    { symbolLatex: tex`(\sin x)^2`, expressionLatex: tex`x^2`, note: 'Lũy thừa của VCB là phép nhân nên thay hợp lệ!' }
                  ]
                },
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: 'Bình phương một tích: (3x)^2 = 3^2 . x^2 = 9x^2.',
                  mappings: [
                    { symbolLatex: tex`(3x)^2`, expressionLatex: tex`9x^2`, note: '3^2 = 9' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hệ số $3$ đi kèm $x$ bên trong $\cos(3x)$.`,
                whyThisStep: tex`Trình bày tách riêng dòng "Khi $x \to 0$ ta có các VCB tương đương..." trước khi thay vào $\lim$ là cách trình bày chuẩn mực ăn điểm tối đa của giảng viên Giải tích đại học!`,
                pitfallToAvoid: tex`80% người mới học viết $1 - \cos(3x) \sim \frac{3x^2}{2}$ (quên bình phương số $3$ thành $9$!) hoặc quên chia $2$ dưới mẫu!`
              }
            },
            {
              stepIndex: 4,
              title: 'Thay đồng loạt 4 VCB tương đương vào biểu thức giới hạn I',
              actionTag: 'Thay vào giới hạn I',
              latex: tex`I = \lim_{x \to 0} \frac{\hlR{2x} \cdot \hlR{\frac{9x^2}{2}}}{\hlR{4x} \cdot \hlR{x^2}}`,
              transitionLabel: 'Thay từng thừa số trong tích/thương bằng VCB tương đương của nó',
              explanation: tex`Thay cả 4 kết quả vừa tìm ở bước 2 và bước 3 vào tử số và mẫu số của $I$. Biểu thức siêu việt phức tạp biến thành phân thức đơn thức sơ cấp!`,
              narrationText: 'Bước bốn, thay đồng loạt bốn vô cùng bé tương đương vừa tìm được vào tử số và mẫu số: trên tử là 2x nhân 9 x bình chia 2; dưới mẫu là 4x nhân x bình.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-lim-infinitesimals-basic',
                  role: 'primary',
                  whyUsed: 'Định lý thay thế VCB tương đương trong giới hạn của tích và thương.',
                  mappings: [
                    { symbolLatex: tex`\text{Tử số}`, expressionLatex: tex`2x \cdot \frac{9x^2}{2}`, note: 'Bậc 1 nhân bậc 2 = bậc 3' },
                    { symbolLatex: tex`\text{Mẫu số}`, expressionLatex: tex`4x \cdot x^2`, note: 'Bậc 1 nhân bậc 2 = bậc 3' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tổng bậc của $x$ trên tử ($1 + 2 = 3$) khớp đúng tổng bậc của $x$ dưới mẫu ($1 + 2 = 3$)!`,
                whyThisStep: tex`Khi bậc tử = bậc mẫu, giới hạn chắc chắn ra một hằng số khác $0$ đẹp mắt!`,
                pitfallToAvoid: tex`Phải thay **đồng thời** và giữ chữ $\lim_{x \to 0}$ cho đến khi rút gọn hết $x$.`
              }
            },
            {
              stepIndex: 5,
              title: 'Nhân gom các lũy thừa của x và hệ số riêng ở tử số và mẫu số',
              actionTag: 'Nhân gom tử & mẫu',
              latex: tex`I = \lim_{x \to 0} \frac{\frac{\hlC{2} \cdot 9}{\hlC{2}} \cdot \hlT{x \cdot x^2}}{4 \cdot \hlT{x \cdot x^2}} = \lim_{x \to 0} \frac{\hlR{9x^3}}{\hlR{4x^3}}`,
              transitionLabel: 'Trên tử: giản ước số 2 và nhân x . x^2 = x^3; Dưới mẫu: 4x . x^2 = 4x^3',
              explanation: tex`Trên tử số: số $2$ của $2x$ giản ước vừa đẹp với mẫu số $2$ của $\frac{9x^2}{2}$, còn $x^1 \cdot x^2 = x^{1+2} = x^3$, tử gọn thành $9x^3$. Dưới mẫu số: $4x \cdot x^2 = 4x^3$.`,
              narrationText: 'Bước năm, thu gọn tử số và mẫu số: trên tử số 2 giản ước hết với mẫu 2, x nhân x bình bằng x mũ 3 nên tử là 9 x mũ 3; dưới mẫu là 4 x mũ 3.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-basic-rules',
                  role: 'prerequisite',
                  whyUsed: 'Nhân hai lũy thừa cùng cơ số: x^1 . x^2 = x^3.',
                  mappings: [
                    { symbolLatex: tex`x \cdot x^2`, expressionLatex: tex`x^3`, note: '1 + 2 = 3' }
                  ]
                },
                {
                  formulaId: 'pre-arith-frac-muldiv',
                  role: 'prerequisite',
                  whyUsed: 'Rút gọn 2 . (9/2) = 9 trên tử số.',
                  mappings: [
                    { symbolLatex: tex`2 \cdot \frac{9}{2}`, expressionLatex: tex`9`, note: 'Triệt tiêu 2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Nhân tử gây vô định $x^3$ xuất hiện giống hệt nhau ở cả tử và mẫu.`,
                whyThisStep: tex`Chuẩn bị triệt tiêu hoàn toàn $x^3$.`,
                pitfallToAvoid: tex`Đừng nhân nhầm $2$ xuống mẫu $2$ thành $\frac{9}{4}$ trên tử!`
              }
            },
            {
              stepIndex: 6,
              title: 'Triệt tiêu x^3 (với x != 0 khi x -> 0) và kết luận giới hạn',
              actionTag: 'Triệt tiêu x^3 & chốt bài',
              latex: tex`I = \lim_{x \to 0} \frac{9\hlC{x^3}}{4\hlC{x^3}} = \hlR{\frac{9}{4}}`,
              transitionLabel: 'Giản ước x^3 ở tử và mẫu (do x -> 0 nghĩa là x tiến sát 0 nhưng x != 0!)',
              explanation: tex`Khái niệm $x \to 0$ nghĩa là $x$ tiến vô hạn về gần $0$ nhưng **$x \neq 0$**, nên $x^3 \neq 0$ và được phép giản ước hoàn toàn! Hằng số $\frac{9}{4}$ không còn phụ thuộc $x$, vậy $I = \frac{9}{4}$.`,
              narrationText: 'Bước sáu, vì x tiến về 0 có nghĩa là x khác 0 nên ta giản ước hoàn toàn x mũ 3 ở cả tử và mẫu, thu được kết quả giới hạn cuối cùng bằng 9 phần 4.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Giản ước nhân tử chung x^3 != 0 ở tử và mẫu.',
                  mappings: [
                    { symbolLatex: tex`\frac{9x^3}{4x^3}`, expressionLatex: tex`\frac{9}{4}`, note: 'x != 0 trong lân cận thủng của 0' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hiểu bản chất sâu sắc nhất của Giới hạn: tại $x = 0$ hàm không xác định, nhưng vì $\lim_{x \to 0}$ chỉ xét $x \neq 0$ xung quanh $0$ nên ta luôn chia được cho $x^3$!`,
                whyThisStep: tex`Hoàn tất bài giới hạn khó chỉ bằng phép nhân chia đơn thức cơ bản!`,
                pitfallToAvoid: tex`Bấm Casio kiểm tra 2 giây tại $x = 0.0001$ sẽ thấy máy ra $2.2495\dots$ tiến sát $\frac{9}{4} = 2.25$!`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'q-lim-vcb-1',
          question: tex`Khi $x \to 0$, đại lượng vô cùng bé $1 - \cos(4x)$ tương đương với biểu thức nào sau đây?`,
          options: [
            tex`$4x$`,
            tex`$2x^2$`,
            tex`$8x^2$`,
            tex`$16x^2$`
          ],
          correctIndex: 2,
          explanation: tex`Áp dụng $1 - \cos u \sim \frac{u^2}{2}$ khi $u = 4x \to 0$: $1 - \cos(4x) \sim \frac{(4x)^2}{2} = \frac{16x^2}{2} = 8x^2$.`
        },
        {
          id: 'q-lim-vcb-2',
          question: tex`Giá trị của giới hạn $\lim_{x \to 0} \frac{\sqrt{1 + 6x} - 1}{\arctan(2x)}$ bằng:`,
          options: [
            tex`$\frac{3}{2}$`,
            tex`$3$`,
            tex`$\frac{1}{3}$`,
            tex`$1$`
          ],
          correctIndex: 0,
          explanation: tex`Khi $x \to 0$: tử số $\sqrt{1 + 6x} - 1 = (1 + 6x)^{1/2} - 1 \sim \frac{1}{2}\cdot 6x = 3x$; mẫu số $\arctan(2x) \sim 2x$. Đây là phép thương nên $\lim_{x \to 0}\frac{3x}{2x} = \frac{3}{2}$.`
        }
      ]
    }
  ];

  if (typeof window !== 'undefined' && window.MathRegistry) {
    window.MathRegistry.registerFormulas(FORMULAS);
  }
})();
