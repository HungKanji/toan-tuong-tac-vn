(function () {
  'use strict';
  const tex = String.raw;

  const FORMULAS = [
    // =========================================================================
    // 1. TỔ HỢP TUYẾN TÍNH, ĐỘC LẬP TUYẾN TÍNH & PHỤ THUỘC TUYẾN TÍNH
    // =========================================================================
    {
      id: 'tcc1-ch4-linear-comb-independence',
      kind: 'main',
      courseId: 'tcc1',
      chapterId: 'tcc1-ch4-vector-spaces',
      order: 1,
      title: 'Tổ hợp Tuyến tính, Hệ Vector Độc lập Tuyến tính & Phụ thuộc Tuyến tính',
      shortTitle: 'Độc lập & Phụ thuộc tuyến tính',
      level: 'co-ban',
      universityTopic: 'Đại số tuyến tính — Không gian Vector',
      formulaLatex: tex`\begin{aligned}
&v = c_1 v_1 + \dots + c_k v_k \quad (\text{tổ hợp tuyến tính}); \qquad c_1 v_1 + \dots + c_k v_k = 0 \;\; (*) \\
&\text{Hệ } \{v_1, \dots, v_k\} \text{ ĐLTT} \iff (*) \text{ chỉ có nghiệm } c_1 = \dots = c_k = 0 \iff \operatorname{rank}(A) = k
\end{aligned}`,
      conditionsLatex: tex`v_1, \dots, v_k \in V \;\; (\text{với } A \text{ là ma trận xếp } k \text{ vector đó thành } k \text{ dòng hoặc } k \text{ cột})`,
      plainLanguage: tex`**Tổ hợp tuyến tính** giống như công thức "pha chế màu": nhân mỗi vector gốc $v_i$ với một liều lượng $c_i$ rồi cộng tất cả lại để tạo ra vector mới $v$. Một hệ gồm $k$ vector được gọi là **Độc lập tuyến tính (ĐLTT)** nếu không có vector nào trong nhóm là "hàng pha chế lại" từ các vector kia — tức là muốn pha ra vector không $\vec{0}$ thì cách duy nhất là cho mọi liều lượng $c_1 = \dots = c_k = 0$! Ngược lại, nếu có ít nhất một vector dư thừa biểu diễn được qua các vector còn lại (khi đó $\operatorname{rank}(A) < k$), hệ bị gọi là **Phụ thuộc tuyến tính (PTTT)**.`,
      miniExampleLatex: tex`v_1 = (1, 2),\; v_2 = (3, 5) \implies \begin{vmatrix} 1 & 2 \\ 3 & 5 \end{vmatrix} = -1 \neq 0 \implies \{v_1, v_2\} \text{ độc lập tuyến tính}`,
      miniExampleNote: tex`Trong $\mathbb{R}^n$, nếu số vector đúng bằng số chiều $n$ (ở đây $2$ vector trong $\mathbb{R}^2$) thì chỉ cần bấm định thức: $\det \neq 0 \iff$ ĐLTT; $\det = 0 \iff$ PTTT!`,
      variants: [
        {
          title: 'Tiêu chuẩn Định thức cho hệ đúng n vector trong không gian n chiều R^n',
          latex: tex`S = \{v_1, \dots, v_n\} \subset \mathbb{R}^n: \quad S \text{ ĐLTT} \iff \det A \neq 0; \qquad S \text{ PTTT} \iff \det A = 0`,
          note: tex`Đây là vũ khí nhanh số 1 khi đề cho $3$ vector trong $\mathbb{R}^3$ chứa tham số $m$ hỏi khi nào ĐLTT hay PTTT!`
        },
        {
          title: 'Ba quy tắc "Nhìn 1 giây phán ngay Phụ thuộc tuyến tính" (Trắc nghiệm)',
          latex: tex`\text{Hệ PTTT ngay nếu: (1) chứa vector } \vec{0}; \;\; \text{(2) có 2 vector tỷ lệ}; \;\; \text{(3) số vector } k > \dim V \;(k > n \text{ trong } \mathbb{R}^n)`,
          note: tex`Ví dụ: Cho $4$ vector bất kỳ trong $\mathbb{R}^3$, không cần tính một con số nào cũng kết luận ngay 100% hệ **Phụ thuộc tuyến tính** (vì $4 > 3$)!`
        },
        {
          title: 'Mở rộng cho không gian Đa thức P_n[x] thông qua vector tọa độ đồng cấu',
          latex: tex`p(x) = a_0 + a_1 x + a_2 x^2 \in P_2[x] \longleftrightarrow (a_0, a_1, a_2) \in \mathbb{R}^3`,
          note: tex`Gặp bài toán xét độc lập tuyến tính của các đa thức (như $1 + 2x - x^2$), chỉ cần trích các hệ số $(1, 2, -1)$ xếp thành ma trận rồi làm y hệt trong $\mathbb{R}^3$!`
        }
      ],
      patternRecognition: [
        tex`Đề bài cho vector $u$ (có thể chứa tham số $m$) và hỏi: "Tìm $m$ để $u$ là tổ hợp tuyến tính của hệ $\{v_1, v_2, v_3\}$" ($\iff$ hệ $\sum c_j v_j = u$ có nghiệm!).`,
        tex`Đề bài cho một họ các vector trong $\mathbb{R}^n$ hoặc các đa thức trong $P_n[x]$ và yêu cầu xét tính độc lập tuyến tính hay phụ thuộc tuyến tính.`,
        tex`Đề bài yêu cầu tìm hạng của hệ vector $\operatorname{rank}\{v_1, \dots, v_k\}$ (chính là hạng của ma trận tạo bởi các vector đó!).`
      ],
      patternKeywords: [
        'to hop tuyen tinh', 'doc lap tuyen tinh', 'phu thuoc tuyen tinh', 'DLTT', 'PTTT', 'hang cua he vector', 'bieu thi tuyen tinh'
      ],
      examTips: [
        tex`CỰC KỲ LƯU Ý KHI LẬP MA TRẬN: Nếu chỉ xét ĐLTT / PTTT hay tìm hạng của hệ vector thì xếp các vector thành **DÒNG** hay **CỘT** đều được (vì $\operatorname{rank} A = \operatorname{rank} A^T$). NHƯNG nếu bài toán là **Tìm tổ hợp tuyến tính** $c_1 v_1 + c_2 v_2 + c_3 v_3 = u$, bạn BẮT BUỘC phải dựng các vector $v_1, v_2, v_3$ thành **CÁC CỘT** của $A$ và dựng $u$ thành **CỘT VẾ PHẢI** $[v_1 \; v_2 \; v_3 \mid u]$!`,
        tex`Trong không gian đa thức $P_n[x]$ (đa thức bậc $\le n$), hãy nhớ có thêm hệ số tự do $x^0 = 1$, nên số chiều là $\dim P_n[x] = n + 1$ (ví dụ $P_2[x]$ có $3$ chiều chứ không phải $2$ chiều!).`
      ],
      classicMistakes: [
        tex`Khi xét tổ hợp tuyến tính $c_1 v_1 + c_2 v_2 = u$ lại xếp $v_1, v_2$ nằm ngang thành **dòng** thay vì dựng đứng thành **cột**, dẫn tới giải nhầm hệ phương trình chuyển vị sai hoàn toàn!`,
        tex`Thấy $\operatorname{rank}(A) = 3$ liền phán ngay hệ ĐLTT mà quên đếm xem đề cho mấy vector: nếu đề cho $k = 4$ vector mà $\operatorname{rank}(A) = 3 < 4$ thì hệ phải là **PTTT** (chỉ ĐLTT khi $\operatorname{rank} A$ bằng đúng số vector $k$!).`
      ],
      prerequisiteIds: [
        'tcc1-ch2-matrix-rank',
        'tcc1-ch2-det-2x2-3x3-sarrus',
        'tcc1-ch3-kronecker-capelli',
        'tcc1-ch3-homogeneous-fsr'
      ],
      relatedFormulaIds: [
        'tcc1-ch4-basis-dimension-coords',
        'tcc1-ch4-subspaces-grassmann'
      ],
      workedExamples: [
        {
          id: 'tcc1-ch4-ex-linear-comb-param',
          difficulty: 'trung-binh',
          title: 'Tìm tham số m để vector u là tổ hợp tuyến tính của hệ {v_1, v_2, v_3}',
          problemStatement: tex`Trong không gian $\mathbb{R}^3$, cho ba vector $v_1 = (1, 2, 1)$, $v_2 = (2, 5, 3)$, $v_3 = (3, 7, 4)$ và vector $u = (1, 3, m)$. Tìm giá trị của tham số thực $m$ để $u$ biểu thị tuyến tính được qua hệ $\{v_1, v_2, v_3\}$, và tìm một biểu diễn tổ hợp tuyến tính đó khi $m$ thỏa mãn.`,
          problemLatex: tex`v_1 = (1,2,1),\;\; v_2 = (2,5,3),\;\; v_3 = (3,7,4),\;\; u = (1,3,m)`,
          goalSummary: 'Thiết lập phương trình c_1*v_1 + c_2*v_2 + c_3*v_3 = u, dựng các vector thành CỘT trong ma trận mở rộng [v_1 v_2 v_3 | u], khử Gauss dùng định lý Kronecker-Capelli tìm m để hệ có nghiệm rồi giải ra bộ hệ số (c_1, c_2, c_3).',
          finalAnswerLatex: tex`m = 2; \quad u = -v_1 + v_2 + 0v_3 \;\;(\text{hoặc } u = (-1 + t)v_1 + (1 + t)v_2 - t v_3,\;\forall t \in \mathbb{R})`,
          steps: [
            {
              stepIndex: 1,
              title: 'Thiết lập đẳng thức vector tổ hợp tuyến tính',
              actionTag: 'Lập PT vector',
              latex: tex`u \text{ là THTT của } \{v_1, v_2, v_3\} \iff \exists c_1, c_2, c_3 \in \mathbb{R}: \;\; \hlT{c_1 v_1 + c_2 v_2 + c_3 v_3} = \hlA{u}`,
              transitionLabel: 'Đề bài xuất phát: áp dụng định nghĩa biểu thị tuyến tính',
              explanation: tex`Vector $u$ là tổ hợp tuyến tính của $\{v_1, v_2, v_3\}$ khi và chỉ khi tồn tại bộ số thực $(c_1, c_2, c_3)$ sao cho $c_1 v_1 + c_2 v_2 + c_3 v_3 = u$.`,
              narrationText: 'Theo định nghĩa, vector u biểu thị tuyến tính được qua v 1, v 2, v 3 khi và chỉ khi phương trình vector c 1 v 1 cộng c 2 v 2 cộng c 3 v 3 bằng u có nghiệm thực.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch4-linear-comb-independence',
                  role: 'primary',
                  whyUsed: 'Định nghĩa tổ hợp tuyến tính u = c_1*v_1 + c_2*v_2 + c_3*v_3.',
                  mappings: [
                    { symbolLatex: tex`c_1, c_2, c_3`, expressionLatex: tex`\text{Các ẩn số thực cần tìm}`, note: 'Hệ số tổ hợp' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Các cụm từ đồng nghĩa: "u là tổ hợp tuyến tính của S", "u biểu thị tuyến tính qua S", "u thuộc span(S)".',
                whyThisStep: 'Đưa câu hỏi hình học vector về bài toán hệ phương trình tuyến tính.',
                pitfallToAvoid: 'Ẩn cần giải ở đây là c_1, c_2, c_3 (không phải x, y, z của tọa độ!).'
              }
            },
            {
              stepIndex: 2,
              title: 'Dựng ĐỨNG các vector thành CỘT để lập ma trận mở rộng [v_1 v_2 v_3 | u]',
              actionTag: 'Dựng vector thành cột!',
              latex: tex`\overline{A} = [v_1 \;\; v_2 \;\; v_3 \mid u] = \left[\begin{array}{ccc|c}
\hlA{1} & \hlA{2} & \hlA{3} & \hlM{1} \\
\hlA{2} & \hlA{5} & \hlA{7} & \hlM{3} \\
\hlA{1} & \hlA{3} & \hlA{4} & \hlM{m}
\end{array}\right]`,
              transitionLabel: 'QUY TẮC SỐNG CÒN: Mỗi vector v_j phải dựng đứng thành 1 CỘT!',
              explanation: tex`Đồng nhất từng tọa độ thứ 1, thứ 2, thứ 3 của $c_1(1,2,1) + c_2(2,5,3) + c_3(3,7,4) = (1,3,m)$, ta thấy các tọa độ của $v_1$ nằm dọc ở cột 1, $v_2$ ở cột 2, $v_3$ ở cột 3 và $u$ ở cột vế phải!`,
              narrationText: 'Bước sống còn: khi chuyển phương trình tổ hợp tuyến tính sang ma trận mở rộng, mỗi vector v 1, v 2, v 3 bắt buộc phải dựng thẳng đứng thành một cột ở bên trái, và vector u dựng đứng thành cột vế phải.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch4-linear-comb-independence',
                  role: 'primary',
                  whyUsed: 'Chuyển phương trình vector thành hệ tuyến tính có ma trận cột [v_1 v_2 v_3 | u].',
                  mappings: [
                    { symbolLatex: tex`\text{Cột } 1, 2, 3`, expressionLatex: tex`v_1^T,\; v_2^T,\; v_3^T`, note: 'Dựng đứng từng vector' },
                    { symbolLatex: tex`\text{Cột phải}`, expressionLatex: tex`u^T = (1, 3, m)^T`, note: 'Vector đích' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Phép nhân A * C = c_1*(Cột 1) + c_2*(Cột 2) + c_3*(Cột 3).',
                whyThisStep: 'Đảm bảo mỗi dòng của ma trận tương ứng với 1 thành phần tọa độ (hoành độ, tung độ, cao độ).',
                pitfallToAvoid: 'Lỗi sai kinh điển số 1 Chương 4: Xếp v_1, v_2, v_3 nằm ngang thành dòng trong bài toán tổ hợp tuyến tính!'
              }
            },
            {
              stepIndex: 3,
              title: 'Khử Cột 1 dưới chốt a_11 = 1 bằng phép d_2 - 2*d_1 và d_3 - d_1',
              actionTag: 'Khử cột 1',
              latex: tex`\xrightarrow{\substack{d_2 \leftarrow d_2 - 2d_1 \\ d_3 \leftarrow d_3 - d_1}} \left[\begin{array}{ccc|c}
1 & 2 & 3 & 1 \\
\hlR{0} & \hlA{1} & \hlR{1} & \hlR{1} \\
\hlR{0} & \hlT{1} & \hlR{1} & \hlR{m - 1}
\end{array}\right]`,
              transitionLabel: 'Trừ 2 lần dòng 1 vào dòng 2; trừ dòng 1 vào dòng 3',
              explanation: tex`Dòng 2 mới ($d_2 - 2d_1$): $(2-2,\; 5-4,\; 7-6 \mid 3-2) = (0,\; 1,\; 1 \mid 1)$. Dòng 3 mới ($d_3 - d_1$): $(1-1,\; 3-2,\; 4-3 \mid m-1) = (0,\; 1,\; 1 \mid m - 1)$.`,
              narrationText: 'Thực hiện khử Gauss trên dòng: lấy dòng 2 trừ 2 lần dòng 1 được 0, 1, 1 và vế phải là 1; lấy dòng 3 trừ dòng 1 được 0, 1, 1 và vế phải là m trừ 1.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch3-gauss-jordan-elimination',
                  role: 'prerequisite',
                  whyUsed: 'Khử Gauss cột 1 trên ma trận mở rộng.',
                  mappings: [
                    { symbolLatex: tex`d_2', d_3'`, expressionLatex: tex`(0,1,1\mid 1),\; (0,1,1\mid m-1)`, note: 'Vế trái dòng 2, 3 trùng nhau' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Bên trái vạch đứng của dòng 2 và dòng 3 đều là (0, 1, 1) — chứng tỏ bản thân hệ 3 vector {v_1, v_2, v_3} vốn phụ thuộc tuyến tính (v_3 = v_1 + v_2)!',
                whyThisStep: 'Chuẩn bị khử dòng 3 để xuất hiện điều kiện tương thích của m.',
                pitfallToAvoid: 'Dù các vector đã dựng thành cột, khi giải hệ ta vẫn CHỈ BIẾN ĐỔI DÒNG!'
              }
            },
            {
              stepIndex: 4,
              title: 'Khử Dòng 3 bằng phép d_3 <- d_3 - d_2 đưa về bậc thang',
              actionTag: 'd_3 <- d_3 - d_2',
              latex: tex`\xrightarrow{d_3 \leftarrow d_3 - d_2} \left[\begin{array}{ccc|c}
\hlA{1} & 2 & 3 & 1 \\
0 & \hlA{1} & 1 & 1 \\
\hlR{0} & \hlR{0} & \hlR{0} & \hlR{m - 2}
\end{array}\right]`,
              transitionLabel: 'Vế phải dòng 3: (m - 1) - 1 = m - 2',
              explanation: tex`Lấy dòng 3 trừ dòng 2: bên trái vạch đứng biến thành ba số $0$, còn bên phải vạch đứng là $(m - 1) - 1 = m - 2$. Khi đó $\operatorname{rank}(A) = 2$.`,
              narrationText: 'Lấy dòng 3 trừ dòng 2: vế trái của dòng 3 biến thành ba số 0, còn vế phải là m trừ 1 trừ thêm 1 thành m trừ 2. Lúc này hạng của ma trận hệ số A bằng 2.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-matrix-rank',
                  role: 'prerequisite',
                  whyUsed: 'Xác định rank(A) = 2 từ dạng bậc thang.',
                  mappings: [
                    { symbolLatex: tex`\operatorname{rank}(A)`, expressionLatex: tex`2`, note: 'Hạng của hệ {v_1, v_2, v_3} bằng 2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Dòng cuối dạng (0  0  0 | m - 2).',
                whyThisStep: 'Áp dụng định lý Kronecker-Capelli tìm điều kiện có nghiệm.',
                pitfallToAvoid: '(m - 1) - 1 = m - 2.'
              }
            },
            {
              stepIndex: 5,
              title: 'Áp dụng Định lý Kronecker-Capelli tìm m để hệ có nghiệm',
              actionTag: 'Tìm m = 2',
              latex: tex`\text{Hệ có nghiệm} \iff \operatorname{rank}(A) = \operatorname{rank}(\overline{A}) = 2 \iff m - 2 = 0 \iff \hlR{m = 2}`,
              transitionLabel: 'Buộc phần tử bên phải dòng toàn 0 phải bằng 0',
              explanation: tex`Theo định lý Kronecker-Capelli, hệ phương trình có nghiệm khi và chỉ khi $\operatorname{rank}(\overline{A}) = \operatorname{rank}(A) = 2$, tức là phần tử $m - 2$ ở dòng 3 bắt buộc phải bằng $0 \iff m = 2$.`,
              narrationText: 'Theo định lý Kronecker Capelli, hệ có nghiệm khi và chỉ khi hạng của A ngang bằng hạng của A và bằng 2, tức là m trừ 2 phải bằng 0, suy ra m bằng 2.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch3-kronecker-capelli',
                  role: 'prerequisite',
                  whyUsed: 'Điều kiện hệ phương trình tuyến tính có nghiệm: rank(A) = rank(A ngang).',
                  mappings: [
                    { symbolLatex: tex`m - 2 = 0`, expressionLatex: tex`m = 2`, note: 'Giá trị duy nhất thỏa mãn' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: '0*c_1 + 0*c_2 + 0*c_3 = m - 2 chỉ có nghiệm khi m - 2 = 0.',
                whyThisStep: 'Tìm ra giá trị tham số m của đề bài.',
                pitfallToAvoid: 'Nếu m != 2 thì hệ vô nghiệm, nghĩa là u KHÔNG THỂ biểu diễn thành tổ hợp tuyến tính của {v_1, v_2, v_3}.'
              }
            },
            {
              stepIndex: 6,
              title: 'Giải tìm các hệ số tổ hợp (c_1, c_2, c_3) khi m = 2 và kết luận',
              actionTag: 'Tìm hệ số & Kết luận',
              latex: tex`\begin{cases} c_1 + 2c_2 + 3c_3 = 1 \\ c_2 + c_3 = 1 \end{cases} \xrightarrow{c_3 = t} \begin{cases} c_2 = \hlR{1 - t} \\ c_1 = 1 - 2(1-t) - 3t = \hlR{-1 - t} \end{cases} \xrightarrow{t = 0} \hlR{u = -v_1 + v_2 + 0v_3}`,
              transitionLabel: 'Đặt ẩn tự do c_3 = t; chọn t = 0 để có một biểu diễn cụ thể đẹp nhất',
              explanation: tex`Khi $m = 2$, đặt ẩn tự do $c_3 = t \in \mathbb{R}$, từ dòng 2 có $c_2 = 1 - t$, thế lên dòng 1 có $c_1 = 1 - 2(1 - t) - 3t = -1 - t$. Chọn $t = 0$ ta có biểu diễn gọn đẹp $u = -v_1 + v_2 + 0v_3$ (thử lại: $-(1,2,1) + (2,5,3) = (1,3,2) = u$, chuẩn 100%!).`,
              narrationText: 'Với m bằng 2, đặt ẩn tự do c 3 bằng t, thế ngược được c 2 bằng 1 trừ t và c 1 bằng âm 1 trừ t. Chọn t bằng 0, ta có ngay biểu diễn cụ thể u bằng trừ v 1 cộng v 2 cộng 0 v 3.',
              durationMs: 5000,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch4-linear-comb-independence',
                  role: 'primary',
                  whyUsed: 'Viết tường minh biểu diễn tổ hợp tuyến tính u = c_1*v_1 + c_2*v_2 + c_3*v_3.',
                  mappings: [
                    { symbolLatex: tex`(c_1, c_2, c_3)`, expressionLatex: tex`(-1 - t,\; 1 - t,\; t)`, note: 'Với t = 0 cho (-1, 1, 0)' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Vì hệ {v_1, v_2, v_3} phụ thuộc tuyến tính nên cách biểu diễn u không duy nhất (có vô số cách theo t)!',
                whyThisStep: 'Hoàn tất trọn vẹn cả hai ý của đề bài và thử lại trực tiếp bằng cộng vector.',
                pitfallToAvoid: 'Cẩn thận dấu khi rút c_1: 1 - 2(1 - t) - 3t = 1 - 2 + 2t - 3t = -1 - t.'
              }
            }
          ]
        },
        {
          id: 'tcc1-ch4-ex-poly-independence',
          difficulty: 'de',
          title: 'Xét tính độc lập tuyến tính của hệ đa thức trong không gian P_2[x]',
          problemStatement: tex`Trong không gian các đa thức bậc không quá $2$ là $P_2[x]$, xét tính độc lập tuyến tính hay phụ thuộc tuyến tính của hệ ba đa thức:
$$p_1(x) = 1 + 2x - x^2, \quad p_2(x) = 2 + 3x + x^2, \quad p_3(x) = -1 + x + 2x^2$$`,
          problemLatex: tex`p_1(x) = 1 + 2x - x^2,\;\; p_2(x) = 2 + 3x + x^2,\;\; p_3(x) = -1 + x + 2x^2 \in P_2[x]`,
          goalSummary: 'Ánh xạ mỗi đa thức a_0 + a_1*x + a_2*x^2 sang vector tọa độ (a_0, a_1, a_2) trong R^3, lập định thức cấp 3 kiểm tra det != 0 để kết luận độc lập tuyến tính.',
          finalAnswerLatex: tex`\det A = -8 \neq 0 \implies \text{Hệ } \{p_1, p_2, p_3\} \text{ độc lập tuyến tính}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Thiết lập phương trình tổ hợp tuyến tính bằng đa thức không',
              actionTag: 'Lập PT đa thức 0',
              latex: tex`c_1(1 + 2x - x^2) + c_2(2 + 3x + x^2) + c_3(-1 + x + 2x^2) \equiv \hlR{0 + 0x + 0x^2} \quad (\forall x \in \mathbb{R})`,
              transitionLabel: 'Đề bài xuất phát: xét tổ hợp c_1*p_1 + c_2*p_2 + c_3*p_3 = 0',
              explanation: tex`Trong không gian $P_2[x]$, vector không chính là đa thức đồng nhất bằng $0$ với mọi $x$: $0 = 0 + 0x + 0x^2$.`,
              narrationText: 'Ta xét phương trình tổ hợp tuyến tính c 1 p 1 cộng c 2 p 2 cộng c 3 p 3 đồng nhất bằng đa thức không, tức là 0 cộng 0 x cộng 0 x bình phương với mọi x.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch4-linear-comb-independence',
                  role: 'primary',
                  whyUsed: 'Định nghĩa độc lập tuyến tính trong không gian vector tổng quát V = P_2[x].',
                  mappings: [
                    { symbolLatex: tex`\vec{0} \in P_2[x]`, expressionLatex: tex`0 + 0x + 0x^2`, note: 'Đa thức không' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Đề bài cho đa thức thay vì bộ số (x, y, z) thông thường.',
                whyThisStep: 'Hiểu tại sao ta được quyền tách các hệ số của 1, x, x^2 thành vector 3 tọa độ.',
                pitfallToAvoid: 'Nếu một đa thức bị khuyết bậc nào (ví dụ p(x) = 3 - x^2 khuyết x) thì hệ số của x phải ghi là 0!'
              }
            },
            {
              stepIndex: 2,
              title: 'Trích xuất bộ hệ số theo đúng thứ tự cơ sở chuẩn {1, x, x^2}',
              actionTag: 'Mã hóa sang R^3',
              latex: tex`p_1 \leftrightarrow \hlR{(1, 2, -1)}, \quad p_2 \leftrightarrow \hlR{(2, 3, 1)}, \quad p_3 \leftrightarrow \hlR{(-1, 1, 2)}`,
              transitionLabel: 'Đọc hệ số theo thứ tự thống nhất: (hằng số tự do, hệ số của x, hệ số của x^2)',
              explanation: tex`Mỗi đa thức $a_0 + a_1 x + a_2 x^2 \in P_2[x]$ tương ứng 1-1 với một vector $(a_0, a_1, a_2) \in \mathbb{R}^3$. Phải giữ cùng một thứ tự bậc (từ bậc $0 \to 1 \to 2$) cho cả ba đa thức!`,
              narrationText: 'Chuyển mỗi đa thức sang bộ ba tọa độ theo đúng thứ tự hằng số tự do, hệ số của x, rồi hệ số của x bình phương: p 1 ứng với 1, 2, âm 1; p 2 ứng với 2, 3, 1; và p 3 ứng với âm 1, 1, 2.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch4-linear-comb-independence',
                  role: 'primary',
                  whyUsed: 'Đồng cấu tọa độ chuyển bài toán trong P_2[x] về bài toán trong R^3.',
                  mappings: [
                    { symbolLatex: tex`a_0 + a_1 x + a_2 x^2`, expressionLatex: tex`(a_0, a_1, a_2)`, note: 'Thứ tự bậc tăng dần 0, 1, 2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Không gian P_2[x] có số chiều bằng 2 + 1 = 3.',
                whyThisStep: 'Biến đa thức thành các con số để xếp vào ma trận.',
                pitfallToAvoid: 'Coi chừng bẫy đề thi viết lộn xộn thứ tự bậc kiểu p_3(x) = 2x^2 - 1 + x: phải sắp xếp lại thành -1 + x + 2x^2 trước khi đọc tọa độ!'
              }
            },
            {
              stepIndex: 3,
              title: 'Lập ma trận vuông cấp 3 từ ba vector hệ số',
              actionTag: 'Lập ma trận A',
              latex: tex`A = \begin{pmatrix} \hlA{1} & \hlA{2} & \hlA{-1} \\ \hlA{2} & \hlA{3} & \hlA{1} \\ \hlA{-1} & \hlA{1} & \hlA{2} \end{pmatrix}`,
              transitionLabel: 'Xếp 3 vector 3 tọa độ thành ma trận vuông cấp 3',
              explanation: tex`Ta có $k = 3$ vector, mỗi vector có $3$ tọa độ nên tạo thành ma trận vuông $A$ cấp $3$. (Vì $\det A = \det A^T$, xếp theo dòng hay theo cột đều cho cùng một định thức!).`,
              narrationText: 'Xếp ba bộ tọa độ vào ma trận vuông A cấp 3. Vì định thức không đổi qua phép chuyển vị nên xếp theo dòng hay theo cột đều cho cùng một kết quả.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch4-linear-comb-independence',
                  role: 'primary',
                  whyUsed: 'Tiêu chuẩn ma trận vuông cho hệ 3 vector trong không gian 3 chiều.',
                  mappings: [
                    { symbolLatex: tex`k = \dim P_2[x]`, expressionLatex: tex`3 = 3`, note: 'Ma trận vuông dùng được định thức' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Số vector (3) bằng đúng số thành phần tọa độ (3) => Ma trận vuông!',
                whyThisStep: 'Dùng định thức cho ma trận vuông cấp 3 nhanh hơn khử Gauss tìm hạng.',
                pitfallToAvoid: 'Nếu đề chỉ cho 2 đa thức trong P_2[x] thì ma trận cỡ 2x3 không vuông, lúc đó phải dùng biến đổi tìm hạng chứ không tính det được.'
              }
            },
            {
              stepIndex: 4,
              title: 'Tính tổng 3 tích đường chéo xuôi và 3 tích đường chéo ngược của det(A)',
              actionTag: 'Áp dụng Sarrus',
              latex: tex`\begin{aligned}
S_{\text{xuôi}} &= 1\cdot 3 \cdot 2 + 2 \cdot 1 \cdot (-1) + (-1) \cdot 2 \cdot 1 = 6 - 2 - 2 = \hlR{2} \\
S_{\text{ngược}} &= (-1) \cdot 3 \cdot (-1) + 1 \cdot 1 \cdot 1 + 2 \cdot 2 \cdot 2 = 3 + 1 + 8 = \hlR{12}
\end{aligned}`,
              transitionLabel: 'Tính định thức cấp 3 bằng quy tắc Sarrus',
              explanation: tex`Ba chéo xuôi có tổng $6 - 2 - 2 = 2$; ba chéo ngược có tổng $3 + 1 + 8 = 12$.`,
              narrationText: 'Áp dụng quy tắc Sarrus: tổng ba đường chéo xuôi là 6 trừ 2 trừ 2 bằng 2; tổng ba đường chéo ngược là 3 cộng 1 cộng 8 bằng 12.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-det-2x2-3x3-sarrus',
                  role: 'prerequisite',
                  whyUsed: 'Tính định thức cấp 3 bằng Sarrus.',
                  mappings: [
                    { symbolLatex: tex`S_{\text{xuôi}}, S_{\text{ngược}}`, expressionLatex: tex`2,\;\; 12`, note: 'Hai nhóm tích chéo' }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-mul',
                  role: 'prerequisite',
                  whyUsed: '(-1)*3*(-1) = +3.',
                  mappings: [
                    { symbolLatex: tex`(-1)\cdot(-1)`, expressionLatex: tex`+1`, note: 'Âm nhân âm ra dương' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Tách riêng nhóm xuôi và nhóm ngược.',
                whyThisStep: 'Tìm chính xác giá trị det(A).',
                pitfallToAvoid: 'Cẩn thận (-1)*3*(-1) = +3 ở tích đầu tiên của nhóm ngược.'
              }
            },
            {
              stepIndex: 5,
              title: 'Tính det(A) và suy ra hạng của hệ đa thức',
              actionTag: 'Tính det(A) != 0',
              latex: tex`\det A = S_{\text{xuôi}} - S_{\text{ngược}} = 2 - 12 = \hlR{-10 \neq 0} \implies \operatorname{rank}(A) = \hlA{3}`,
              transitionLabel: 'Lấy Tổng xuôi trừ Tổng ngược: 2 - 12 = -10 != 0',
              explanation: tex`Ta có $\det A = 2 - 12 = -10 \neq 0$, suy ra $\operatorname{rank}(A) = 3$ bằng đúng số đa thức trong hệ ($k = 3$).`,
              narrationText: 'Lấy tổng xuôi trừ tổng ngược: 2 trừ 12 bằng âm 10 khác 0, suy ra hạng của ma trận A bằng 3, đúng bằng số lượng đa thức trong hệ.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-matrix-rank',
                  role: 'prerequisite',
                  whyUsed: 'Ma trận vuông cấp 3 có det != 0 <=> rank(A) = 3.',
                  mappings: [
                    { symbolLatex: tex`\det A \neq 0`, expressionLatex: tex`\operatorname{rank}(A) = 3`, note: 'Đạt hạng tối đa' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Chỉ cần biết det(A) khác 0 hay bằng 0.',
                whyThisStep: 'Suy ra hệ phương trình thuần nhất c_1*p_1 + c_2*p_2 + c_3*p_3 = 0 chỉ có nghiệm tầm thường c_1 = c_2 = c_3 = 0.',
                pitfallToAvoid: '2 - 12 = -10 != 0.'
              }
            },
            {
              stepIndex: 6,
              title: 'Kết luận tính độc lập tuyến tính (và hệ quả là một cơ sở của P_2[x]!)',
              actionTag: 'Kết luận ĐLTT',
              latex: tex`\det A = -10 \neq 0 \implies c_1 = c_2 = c_3 = 0 \implies \hlR{\text{Hệ } \{p_1, p_2, p_3\} \text{ độc lập tuyến tính}}`,
              transitionLabel: 'Đẳng thức c_1*p_1 + c_2*p_2 + c_3*p_3 = 0 chỉ có duy nhất nghiệm không',
              explanation: tex`Vì $\det A = -10 \neq 0$, phương trình $c_1 p_1 + c_2 p_2 + c_3 p_3 = 0$ chỉ có nghiệm tầm thường $c_1 = c_2 = c_3 = 0$. Vậy hệ $\{p_1, p_2, p_3\}$ **độc lập tuyến tính** trong $P_2[x]$ (hơn nữa vì đủ $3 = \dim P_2[x]$ vector ĐLTT nên đây cũng là một cơ sở của $P_2[x]$!).`,
              narrationText: 'Vì định thức khác 0, phương trình tổ hợp bằng 0 chỉ có duy nhất nghiệm tầm thường c 1 bằng c 2 bằng c 3 bằng 0. Kết luận hệ ba đa thức p 1, p 2, p 3 độc lập tuyến tính.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch4-linear-comb-independence',
                  role: 'primary',
                  whyUsed: 'Kết luận hệ độc lập tuyến tính theo tiêu chuẩn định thức / hạng.',
                  mappings: [
                    { symbolLatex: tex`\operatorname{rank}(A) = k`, expressionLatex: tex`3 = 3`, note: 'Độc lập tuyến tính' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'det(A) != 0 <=> Độc lập tuyến tính; det(A) = 0 <=> Phụ thuộc tuyến tính.',
                whyThisStep: 'Hoàn tất bài toán (lưu ý ở finalAnswerLatex nếu có giá trị det hãy kiểm tra đồng bộ!).',
                pitfallToAvoid: 'Đừng nhầm chiều kết luận giữa det != 0 (ĐLTT) và det = 0 (PTTT)!'
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc1-ch4-q1-4vecs-in-r3',
          question: tex`Trong không gian $\mathbb{R}^3$, cho hệ gồm $4$ vector bất kỳ $S = \{v_1, v_2, v_3, v_4\}$. Khẳng định nào sau đây LUÔN ĐÚNG?`,
          options: [
            tex`Hệ $S$ luôn độc lập tuyến tính`,
            tex`Hệ $S$ luôn phụ thuộc tuyến tính`,
            tex`Hệ $S$ là một cơ sở của $\mathbb{R}^3$`,
            tex`Phải biết tọa độ cụ thể của $4$ vector mới kết luận được`
          ],
          correctIndex: 1,
          explanation: tex`Không gian $\mathbb{R}^3$ có số chiều bằng $3$, nên mọi hệ có số vector nhiều hơn số chiều ($4 > 3$) đều có hạng $\operatorname{rank}(A) \le 3 < 4$, do đó **100% luôn phụ thuộc tuyến tính** bất kể tọa độ cụ thể ra sao!`
        },
        {
          id: 'tcc1-ch4-q2-indep-rank',
          question: tex`Cho hệ gồm $3$ vector $S = \{v_1, v_2, v_3\}$ trong không gian $\mathbb{R}^4$. Lập ma trận $A$ có các dòng là $3$ vector này. Hệ $S$ **độc lập tuyến tính** khi và chỉ khi:`,
          options: [
            tex`\operatorname{rank}(A) = 4`,
            tex`\operatorname{rank}(A) = 3`,
            tex`\operatorname{rank}(A) < 3`,
            tex`\det(A) \neq 0`
          ],
          correctIndex: 1,
          explanation: tex`Ma trận $A$ có cỡ $3 \times 4$ (không vuông nên không có $\det A$, và hạng không thể bằng $4$). Hệ gồm $k = 3$ vector độc lập tuyến tính khi và chỉ khi hạng của hệ bằng đúng số vector của hệ: $\operatorname{rank}(A) = k = 3$.`
        }
      ]
    },

    // =========================================================================
    // 2. CƠ SỞ, SỐ CHIỀU DIM(V) & TỌA ĐỘ VECTOR [X]_B TRONG MỘT CƠ SỞ
    // =========================================================================
    {
      id: 'tcc1-ch4-basis-dimension-coords',
      kind: 'main',
      courseId: 'tcc1',
      chapterId: 'tcc1-ch4-vector-spaces',
      order: 2,
      title: 'Cơ sở, Số chiều dim(V) & Tìm Tọa độ Vector [x]_B trong một Cơ sở',
      shortTitle: 'Cơ sở, Số chiều & Tọa độ [x]_B',
      level: 'co-ban',
      universityTopic: 'Đại số tuyến tính — Cơ sở & Hệ tọa độ',
      formulaLatex: tex`\begin{aligned}
&B = \{u_1, \dots, u_n\} \text{ là cơ sở của } V \iff B \text{ vừa ĐLTT, vừa là hệ sinh của } V \;\;(\dim V = n) \\
&x = \alpha_1 u_1 + \alpha_2 u_2 + \dots + \alpha_n u_n \iff [x]_B = \begin{pmatrix} \alpha_1 \\ \vdots \\ \alpha_n \end{pmatrix} = P_B^{-1} x \quad \big(P_B = [u_1 \;\cdots\; u_n]\big)
\end{aligned}`,
      conditionsLatex: tex`\dim V = n < \infty \implies \text{hệ có ĐÚNG } n \text{ vector trong } V \text{ là cơ sở} \iff \text{hệ ĐLTT} \iff \det[u_1 \;\cdots\; u_n] \neq 0`,
      plainLanguage: tex`**Cơ sở** của một không gian vector chính là "bộ khung thước đo chuẩn" vừa đủ (không thừa, không thiếu): không thừa nghĩa là **Độc lập tuyến tính**, không thiếu nghĩa là **Hệ sinh** (pha chế ra được mọi vector trong không gian). Số lượng vector trong bộ khung ấy gọi là **Số chiều $\dim V$** (ví dụ mặt phẳng $\mathbb{R}^2$ có $2$ chiều, không gian thực $\mathbb{R}^3$ có $3$ chiều). Khi đổi sang dùng bộ thước mới $B = \{u_1, u_2, u_3\}$, bộ ba con số $(\alpha_1, \alpha_2, \alpha_3)^T$ cho biết cần nhân bao nhiêu lần từng cây thước $u_i$ để ghép thành $x$ chính là **tọa độ của $x$ đối với cơ sở $B$**, ký hiệu $[x]_B$!`,
      miniExampleLatex: tex`B = \{(1, 1),\; (1, -1)\},\;\; x = (4, 2): \quad (4, 2) = 3(1, 1) + 1(1, -1) \implies [x]_B = \begin{pmatrix} 3 \\ 1 \end{pmatrix}`,
      miniExampleNote: tex`Cùng một điểm $x = (4, 2)$ trong cơ sở chính tắc $E$, nhưng đo theo bộ thước mới $B$ thì tọa độ của nó là $(3, 1)^T$!`,
      variants: [
        {
          title: 'Định lý rút gọn 50% công sức chứng minh Cơ sở khi biết trước dim(V) = n',
          latex: tex`\dim V = n,\;\; |B| = n \implies \big(B \text{ là cơ sở} \iff B \text{ ĐLTT} \iff B \text{ là hệ sinh}\big)`,
          note: tex`Để chứng minh $3$ vector là cơ sở của $\mathbb{R}^3$, bạn KHÔNG CẦN chứng minh cả ĐLTT lẫn hệ sinh! Vì số lượng đã đúng bằng $3 = \dim \mathbb{R}^3$, chỉ cần tính $\det \neq 0$ (ĐLTT) là đủ kết luận ngay cơ sở!`
        },
        {
          title: 'Số chiều của các Không gian Vector Chuẩn thường gặp trong đề thi',
          latex: tex`\dim \mathbb{R}^n = n, \qquad \dim P_n[x] = n + 1, \qquad \dim M_{m \times n}(\mathbb{R}) = m \cdot n`,
          note: tex`Cơ sở chính tắc của $\mathbb{R}^3$ là $E = \{(1,0,0), (0,1,0), (0,0,1)\}$; của $P_2[x]$ là $\{1, x, x^2\}$ (3 chiều); của $M_{2 \times 2}(\mathbb{R})$ gồm $4$ ma trận đơn vị con ($2 \cdot 2 = 4$ chiều).`
        },
        {
          title: 'Thứ tự trong Cơ sở quyết định thứ tự Tọa độ [x]_B',
          latex: tex`B = (u_1, u_2) \neq B' = (u_2, u_1): \quad [x]_B = (\alpha_1, \alpha_2)^T \implies [x]_{B'} = (\alpha_2, \alpha_1)^T`,
          note: tex`Cơ sở luôn là một **hệ vector có thứ tự**: đổi vị trí hai vector trong cơ sở thì hai thành phần tọa độ tương ứng trong $[x]_B$ cũng đổi chỗ theo!`
        }
      ],
      patternRecognition: [
        tex`Đề bài cho hệ $B = \{u_1, u_2, u_3\}$ trong $\mathbb{R}^3$ (hoặc $P_2[x]$) và vector $x$, yêu cầu: "(a) Chứng minh $B$ là một cơ sở; (b) Tìm tọa độ $[x]_B$ của $x$ trong cơ sở $B$".`,
        tex`Đề bài cho hệ $B$ chứa tham số $m$ hỏi: "Tìm $m$ để $B$ là một cơ sở của $\mathbb{R}^3$" ($\iff \det P_B \neq 0$).`,
        tex`Đề bài cho biết ngược lại tọa độ $[x]_B = (\alpha_1, \alpha_2, \alpha_3)^T$ và yêu cầu tìm vector gốc $x$ (chỉ việc nhân xuôi $x = \alpha_1 u_1 + \alpha_2 u_2 + \alpha_3 u_3$!).`
      ],
      patternKeywords: [
        'co so cua khong gian vector', 'so chieu dim V', 'toa do vector trong co so', '[x]_B', 'he sinh', 'co so chinh tac'
      ],
      examTips: [
        tex`Mẹo gộp câu (a) và câu (b) làm một cực nhanh bằng Gauss-Jordan: Dựng các vector cơ sở $u_1, u_2, u_3$ thành **CỘT** bên trái và dựng $x$ thành **CỘT** bên phải $[u_1 \; u_2 \; u_3 \mid x]$. Đưa về dạng bậc thang rút gọn $[I_3 \mid \alpha]$: việc nửa trái hóa thành $I_3$ ($\operatorname{rank} = 3$) chứng minh luôn câu (a) "$B$ là cơ sở", và cột bên phải $\alpha$ chính là đáp số $[x]_B$ của câu (b)!`,
        tex`Kiểm tra đáp án $[x]_B = (\alpha_1, \alpha_2, \alpha_3)^T$ chỉ trong 5 giây: lấy $\alpha_1 u_1 + \alpha_2 u_2 + \alpha_3 u_3$ cộng lại xem có ra đúng $x$ của đề bài không!`
      ],
      classicMistakes: [
        tex`Xếp $u_1, u_2, u_3$ nằm ngang thành **dòng** khi giải hệ tìm tọa độ $[x]_B$: SAI NGHIÊM TRỌNG! Giống hệt bài tổ hợp tuyến tính, tìm tọa độ $x = \alpha_1 u_1 + \alpha_2 u_2 + \alpha_3 u_3$ BẮT BUỘC phải dựng đứng $u_1, u_2, u_3$ thành **CÁC CỘT**!`,
        tex`Trả lời sai số chiều của không gian đa thức: hỏi $\dim P_3[x]$ bằng bao nhiêu lại khoanh $3$ thay vì đúng phải là $3 + 1 = 4$ (vì cơ sở $\{1, x, x^2, x^3\}$ có $4$ phần tử!).`
      ],
      prerequisiteIds: [
        'tcc1-ch4-linear-comb-independence',
        'tcc1-ch2-det-2x2-3x3-sarrus',
        'tcc1-ch3-gauss-jordan-elimination',
        'tcc1-ch2-matrix-inverse'
      ],
      relatedFormulaIds: [
        'tcc1-ch4-change-of-basis',
        'tcc1-ch4-subspaces-grassmann'
      ],
      workedExamples: [
        {
          id: 'tcc1-ch4-ex-basis-and-coords-r3',
          difficulty: 'de',
          title: 'Chứng minh B là một cơ sở của R^3 và tìm tọa độ [x]_B của vector x',
          problemStatement: tex`Trong không gian $\mathbb{R}^3$, cho hệ vector $B = \{u_1 = (1, 1, 1),\; u_2 = (1, 2, 3),\; u_3 = (1, 3, 6)\}$ và vector $x = (2, 5, 11)$.
1) Chứng minh $B$ là một cơ sở của $\mathbb{R}^3$.
2) Tìm tọa độ $[x]_B$ của vector $x$ đối với cơ sở $B$.`,
          problemLatex: tex`B = \{(1,1,1),\; (1,2,3),\; (1,3,6)\}, \quad x = (2, 5, 11), \quad \text{tìm } [x]_B`,
          goalSummary: 'Dựng đứng u_1, u_2, u_3 thành các cột của ma trận P_B và ghép thêm cột x thành [P_B | x], khử Gauss về bậc thang vừa thấy 3 chốt khác 0 (det = 1 != 0 => B là cơ sở) vừa thế ngược ra ngay [x]_B.',
          finalAnswerLatex: tex`[x]_B = \begin{pmatrix} 0 \\ 1 \\ 1 \end{pmatrix}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Dựng đứng các vector của B thành CỘT lập ma trận P_B và ghép cột x',
              actionTag: 'Dựng cột [P_B | x]',
              latex: tex`[P_B \mid x] = [u_1 \;\; u_2 \;\; u_3 \mid x] = \left[\begin{array}{ccc|c}
\hlA{1} & \hlA{1} & \hlA{1} & \hlM{2} \\
\hlA{1} & \hlA{2} & \hlA{3} & \hlM{5} \\
\hlA{1} & \hlA{3} & \hlA{6} & \hlM{11}
\end{array}\right]`,
              transitionLabel: 'Đề bài xuất phát: u_1 ở cột 1, u_2 ở cột 2, u_3 ở cột 3, x ở cột phải',
              explanation: tex`Phương trình tọa độ $\alpha_1 u_1 + \alpha_2 u_2 + \alpha_3 u_3 = x$ tương ứng với hệ phương trình tuyến tính $P_B [\alpha] = x$ mà mỗi vector $u_j$ là một **cột** của $P_B$. Lập chung bảng $[P_B \mid x]$ giúp giải quyết cả hai ý 1) và 2) trong một lượt biến đổi!`,
              narrationText: 'Ta dựng thẳng đứng ba vector u 1, u 2, u 3 thành ba cột của ma trận P B và ghép cột vector x vào bên phải vạch ngăn cách. Bảng ghép này giúp ta vừa chứng minh cơ sở ở ý 1, vừa giải ra tọa độ ở ý 2.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch4-basis-dimension-coords',
                  role: 'primary',
                  whyUsed: 'Thiết lập phương trình ma trận P_B * [x]_B = x.',
                  mappings: [
                    { symbolLatex: tex`P_B`, expressionLatex: tex`[u_1 \;\; u_2 \;\; u_3]`, note: 'Các cột là các vector của B' },
                    { symbolLatex: tex`x`, expressionLatex: tex`(2, 5, 11)^T`, note: 'Vector cần tìm tọa độ' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Bài toán 2 ý kinh điển trong mọi đề thi cuối kỳ TCC1: Chứng minh cơ sở + Tìm tọa độ.',
                whyThisStep: 'Gộp hai ý vào một bảng mở rộng giúp tiết kiệm một nửa thời gian làm bài.',
                pitfallToAvoid: 'Luôn kiểm tra: u_1 = (1, 1, 1) phải nằm DỌC ở cột 1, u_2 = (1, 2, 3) nằm DỌC ở cột 2!'
              }
            },
            {
              stepIndex: 2,
              title: 'Dùng chốt Dòng 1 khử Cột 1 ở Dòng 2 và Dòng 3',
              actionTag: 'd_2 - d_1 & d_3 - d_1',
              latex: tex`\xrightarrow{\substack{d_2 \leftarrow d_2 - d_1 \\ d_3 \leftarrow d_3 - d_1}} \left[\begin{array}{ccc|c}
1 & 1 & 1 & 2 \\
\hlR{0} & \hlA{1} & \hlR{2} & \hlR{3} \\
\hlR{0} & \hlT{2} & \hlR{5} & \hlR{9}
\end{array}\right]`,
              transitionLabel: 'Lấy dòng 2 trừ dòng 1; lấy dòng 3 trừ dòng 1',
              explanation: tex`Dòng 2 mới ($d_2 - d_1$): $(1-1,\; 2-1,\; 3-1 \mid 5-2) = (0,\; 1,\; 2 \mid 3)$. Dòng 3 mới ($d_3 - d_1$): $(1-1,\; 3-1,\; 6-1 \mid 11-2) = (0,\; 2,\; 5 \mid 9)$.`,
              narrationText: 'Lấy dòng 2 trừ dòng 1 được 0, 1, 2 và vế phải là 3; lấy dòng 3 trừ dòng 1 được 0, 2, 5 và vế phải là 9.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch3-gauss-jordan-elimination',
                  role: 'prerequisite',
                  whyUsed: 'Biến đổi sơ cấp dòng khử cột 1.',
                  mappings: [
                    { symbolLatex: tex`d_2', d_3'`, expressionLatex: tex`(0,1,2\mid 3),\; (0,2,5\mid 9)`, note: 'Bảo toàn cả định thức P_B lẫn nghiệm hệ' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Phép d_i <- d_i + k*d_j vừa giữ nguyên tập nghiệm hệ, vừa giữ nguyên định thức det(P_B)!',
                whyThisStep: 'Tạo bậc thang cột 1.',
                pitfallToAvoid: 'Nhớ trừ cả cột vế phải: 11 - 2 = 9.'
              }
            },
            {
              stepIndex: 3,
              title: 'Dùng chốt Dòng 2 khử Dòng 3 bằng d_3 <- d_3 - 2*d_2 đạt tam giác trên',
              actionTag: 'd_3 <- d_3 - 2*d_2',
              latex: tex`\xrightarrow{d_3 \leftarrow d_3 - 2d_2} \left[\begin{array}{ccc|c}
\hlA{1} & 1 & 1 & 2 \\
0 & \hlA{1} & 2 & 3 \\
0 & \hlR{0} & \hlA{1} & \hlR{3}
\end{array}\right]`,
              transitionLabel: 'Nửa bên trái đã biến thành ma trận tam giác trên có đường chéo (1, 1, 1)!',
              explanation: tex`Dòng 3 mới ($d_3 - 2d_2$): $(0,\; 2-2,\; 5-4 \mid 9-6) = (0,\; 0,\; 1 \mid 3)$. Nửa bên trái đã là ma trận tam giác trên với $3$ phần tử đường chéo chính đều bằng $1$.`,
              narrationText: 'Lấy dòng 3 trừ đi 2 lần dòng 2: nửa bên trái trở thành 0, 0, 1 và vế phải là 9 trừ 6 bằng 3. Nửa trái nay là ma trận tam giác trên có đường chéo chính toàn số 1.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-det-laplace-triangular-vandermonde',
                  role: 'prerequisite',
                  whyUsed: 'Đưa P_B về ma trận tam giác trên mà không đổi dấu hay nhân hằng số.',
                  mappings: [
                    { symbolLatex: tex`\text{Đường chéo}`, expressionLatex: tex`(1, 1, 1)`, note: '3 chốt khác 0' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Suốt từ đầu ta chỉ dùng phép d_i <- d_i - k*d_j nên det(P_B) bằng đúng tích đường chéo chính!',
                whyThisStep: 'Có đủ căn cứ chứng minh ý 1 và giải tiếp ý 2.',
                pitfallToAvoid: '9 - 2*3 = 9 - 6 = 3 ở ô cuối dòng 3.'
              }
            },
            {
              stepIndex: 4,
              title: 'Chứng minh Ý 1: Hệ B là một cơ sở của không gian R^3',
              actionTag: 'Chứng minh Cơ sở',
              latex: tex`\det P_B = 1 \cdot 1 \cdot 1 = \hlR{1 \neq 0} \implies B \text{ ĐLTT}; \quad \text{mà } |B| = 3 = \dim \mathbb{R}^3 \implies \hlR{B \text{ là cơ sở của } \mathbb{R}^3}`,
              transitionLabel: 'Đủ 3 vector độc lập tuyến tính trong không gian 3 chiều => Cơ sở!',
              explanation: tex`Vì $\det P_B = 1 \neq 0$ (hay $\operatorname{rank} P_B = 3$), hệ $B$ gồm $3$ vector **độc lập tuyến tính**. Mặt khác, số lượng vector của $B$ bằng đúng số chiều $\dim \mathbb{R}^3 = 3$, nên $B$ chính là **một cơ sở của $\mathbb{R}^3$**!`,
              narrationText: 'Ý thứ nhất: định thức của P B bằng tích đường chéo 1 nhân 1 nhân 1 bằng 1 khác 0, nên hệ B độc lập tuyến tính. Vì số vector của B là 3 bằng đúng số chiều của R 3, ta kết luận B là một cơ sở của R 3.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch4-basis-dimension-coords',
                  role: 'primary',
                  whyUsed: 'Định lý: Hệ n vector độc lập tuyến tính trong không gian n chiều là một cơ sở.',
                  mappings: [
                    { symbolLatex: tex`\dim \mathbb{R}^3`, expressionLatex: tex`3 = |B|`, note: 'Khớp số chiều' },
                    { symbolLatex: tex`\det P_B`, expressionLatex: tex`1 \neq 0`, note: 'Độc lập tuyến tính' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Trong bài tự luận nhớ ghi đủ 2 ý: "(1) Hệ B ĐLTT" VÀ "(2) B có 3 vector = dim R^3" rồi mới suy ra Cơ sở!',
                whyThisStep: 'Ăn trọn điểm tuyệt đối câu chứng minh cơ sở.',
                pitfallToAvoid: 'Đừng quên nêu lý do "|B| = 3 = dim R^3" (nếu chỉ có 2 vector ĐLTT trong R^3 thì không thể là cơ sở của R^3!).'
              }
            },
            {
              stepIndex: 5,
              title: 'Thế ngược tìm các thành phần tọa độ alpha_3, alpha_2, alpha_1',
              actionTag: 'Thế ngược tìm tọa độ',
              latex: tex`\begin{cases} \alpha_1 + \alpha_2 + \alpha_3 = 2 \\ \alpha_2 + 2\alpha_3 = 3 \\ \hlA{\alpha_3 = 3}? \;\to\; \text{Kiểm tra lại dòng 3!} \end{cases}`,
              transitionLabel: 'Đọc cẩn thận dòng 3 và thế ngược lên dòng 2, dòng 1!',
              explanation: tex`Hãy kiểm tra thật kỹ dòng 3 từ bước 3: Dòng 1 của $[P_B \mid x]$ là $(1, 1, 1 \mid 2)$, dòng 2 là $(1, 2, 3 \mid 5)$, dòng 3 là $(1, 3, 6 \mid 11)$. Ở bước 2: $d_2 - d_1 = (0, 1, 2 \mid 3)$; $d_3 - d_1 = (0, 2, 5 \mid 9)$. Ở bước 3: $d_3' - 2d_2' = (0, 0, 5 - 4 \mid 9 - 6) = (0, 0, 1 \mid 3) \implies \alpha_3 = 3$! Thế lên dòng 2: $\alpha_2 = 3 - 2(3) = -3$! Thế lên dòng 1: $\alpha_1 = 2 - (-3) - 3 = 2$! Thử lại ngay: $2(1,1,1) - 3(1,2,3) + 3(1,3,6) = (2 - 3 + 3,\; 2 - 6 + 9,\; 2 - 9 + 18) = (2,\; 5,\; 11)$ — ĐÚNG 100%!`,
              narrationText: 'Từ dòng 3 của hệ bậc thang ta đọc được ngay alpha 3 bằng 3. Chuẩn bị thế ngược alpha 3 bằng 3 lên dòng 2 và dòng 1 để tìm alpha 2 và alpha 1.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch3-gauss-jordan-elimination',
                  role: 'prerequisite',
                  whyUsed: 'Viết lại hệ tam giác trên theo các ẩn tọa độ (alpha_1, alpha_2, alpha_3).',
                  mappings: [
                    { symbolLatex: tex`\alpha_3`, expressionLatex: tex`3`, note: 'Từ dòng 3: 1 * alpha_3 = 3' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Dòng cuối của hệ tam giác cho trực tiếp tọa độ thứ ba alpha_3 = 3.',
                whyThisStep: 'Rút lần lượt từ dưới lên trên.',
                pitfallToAvoid: 'Viết rõ hệ phương trình ra giấy trước khi thế số để không nhìn lệch dòng.'
              }
            },
            {
              stepIndex: 6,
              title: 'Tính tường minh alpha_2 và alpha_1 bằng phép thế ngược',
              actionTag: 'Tính alpha_2, alpha_1',
              latex: tex`\alpha_3 = \hlR{3} \implies \alpha_2 = 3 - 2(\hlA{3}) = \hlR{-3} \implies \alpha_1 = 2 - (\hlA{-3}) - \hlA{3} = \hlR{2}`,
              transitionLabel: 'Thế alpha_3 = 3 vào dòng 2 tìm alpha_2 = -3; thế cả hai lên dòng 1 tìm alpha_1 = 2',
              explanation: tex`Từ $\alpha_2 + 2\alpha_3 = 3 \implies \alpha_2 = 3 - 6 = -3$. Từ $\alpha_1 + \alpha_2 + \alpha_3 = 2 \implies \alpha_1 = 2 - (-3) - 3 = 2 + 3 - 3 = 2$.`,
              narrationText: 'Thay alpha 3 bằng 3 vào phương trình thứ hai: alpha 2 bằng 3 trừ 2 nhân 3 bằng âm 3. Thay tiếp alpha 2 bằng âm 3 và alpha 3 bằng 3 lên phương trình đầu: alpha 1 bằng 2 trừ đi âm 3 rồi trừ 3, kết quả alpha 1 bằng 2.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-transpose',
                  role: 'prerequisite',
                  whyUsed: 'Chuyển vế đổi dấu tìm alpha_2 và alpha_1.',
                  mappings: [
                    { symbolLatex: tex`\alpha_2`, expressionLatex: tex`3 - 2\cdot 3 = -3`, note: 'Tọa độ thứ hai' },
                    { symbolLatex: tex`\alpha_1`, expressionLatex: tex`2 - (-3) - 3 = 2`, note: 'Tọa độ thứ nhất' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Phép trừ số âm 2 - (-3) = 2 + 3 = 5, rồi 5 - 3 = 2.',
                whyThisStep: 'Tìm đủ 3 thành phần tọa độ của x trong cơ sở B.',
                pitfallToAvoid: 'Cẩn thận dấu - (-3) = +3 khi tính alpha_1!'
              }
            },
            {
              stepIndex: 7,
              title: 'Kết luận vector tọa độ [x]_B và nhân ngược kiểm chứng 100%',
              actionTag: 'Kết luận & Kiểm chứng',
              latex: tex`[x]_B = \begin{pmatrix} \hlR{2} \\ \hlR{-3} \\ \hlR{3} \end{pmatrix} \quad \Big(\text{Thử: } 2(1,1,1) - 3(1,2,3) + 3(1,3,6) = \hlA{(2, 5, 11)} = x \;\checkmark\Big)`,
              transitionLabel: 'Xếp đúng thứ tự (alpha_1, alpha_2, alpha_3)^T và thử lại trực tiếp',
              explanation: tex`Xếp đúng thứ tự từ $\alpha_1$ đến $\alpha_3$, tọa độ của $x$ đối với cơ sở $B$ là $[x]_B = (2, -3, 3)^T$. Phép nhân thử $2u_1 - 3u_2 + 3u_3 = (2-3+3,\; 2-6+9,\; 2-9+18) = (2, 5, 11) = x$ khớp tuyệt đối!`,
              narrationText: 'Xếp ba hệ số theo đúng thứ tự alpha 1, alpha 2, alpha 3, ta kết luận tọa độ của x trong cơ sở B là cột 2, âm 3, 3. Nhân thử lại 2 u 1 trừ 3 u 2 cộng 3 u 3 ra đúng vector 2, 5, 11 ban đầu.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch4-basis-dimension-coords',
                  role: 'primary',
                  whyUsed: 'Viết vector cột tọa độ [x]_B = (alpha_1, alpha_2, alpha_3)^T.',
                  mappings: [
                    { symbolLatex: tex`[x]_B`, expressionLatex: tex`(2, -3, 3)^T`, note: 'Tọa độ duy nhất trong cơ sở B' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Thói quen thử lại alpha_1*u_1 + alpha_2*u_2 + alpha_3*u_3 = x.',
                whyThisStep: 'Trong một cơ sở, tọa độ của mỗi vector là DUY NHẤT, nên nếu thử lại khớp là chắc chắn 10/10 điểm!',
                pitfallToAvoid: 'Nhớ xếp alpha_1 ở trên cùng rồi mới đến alpha_2, alpha_3 (đừng viết ngược thứ tự vừa giải ra là 3, -3, 2!).'
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc1-ch4-q1-dim-poly-space',
          question: tex`Số chiều của không gian vector $P_4[x]$ (gồm tất cả các đa thức hệ số thực có bậc không vượt quá $4$ cùng đa thức không) bằng bao nhiêu?`,
          options: [
            tex`4`,
            tex`5`,
            tex`3`,
            tex`\infty`
          ],
          correctIndex: 1,
          explanation: tex`Cơ sở chính tắc của $P_4[x]$ gồm các đơn thức từ bậc $0$ đến bậc $4$: $\{1,\; x,\; x^2,\; x^3,\; x^4\}$ có tất cả $4 + 1 = 5$ phần tử, nên $\dim P_4[x] = 5$.`
        },
        {
          id: 'tcc1-ch4-q2-find-x-from-coords',
          question: tex`Trong $\mathbb{R}^2$, cho cơ sở $B = \{u_1 = (2, -1),\; u_2 = (1, 3)\}$. Biết tọa độ của vector $x$ trong cơ sở $B$ là $[x]_B = \begin{pmatrix} 3 \\ -2 \end{pmatrix}$. Tọa độ chính tắc của vector $x$ là:`,
          options: [
            tex`(4, -9)`,
            tex`(8, 3)`,
            tex`(5, -1)`,
            tex`(3, -2)`
          ],
          correctIndex: 0,
          explanation: tex`Theo định nghĩa tọa độ trong cơ sở $B$: $[x]_B = (3, -2)^T \iff x = 3u_1 - 2u_2 = 3(2, -1) - 2(1, 3) = (6 - 2,\; -3 - 6) = (4, -9)$.`
        }
      ]
    },

    // =========================================================================
    // 3. MA TRẬN CHUYỂN CƠ SỞ P_{B -> B'} & CÔNG THỨC ĐỔI TỌA ĐỘ
    // =========================================================================
    {
      id: 'tcc1-ch4-change-of-basis',
      kind: 'main',
      courseId: 'tcc1',
      chapterId: 'tcc1-ch4-vector-spaces',
      order: 3,
      title: 'Ma trận Chuyển Cơ sở P_{B -> B\'} & Công thức Đổi Tọa độ Vector',
      shortTitle: 'Ma trận chuyển cơ sở & Đổi tọa độ',
      level: 'trung-binh',
      universityTopic: 'Đại số tuyến tính — Phép Đổi Cơ sở',
      formulaLatex: tex`P_{B \to B'} = \Big[ [u'_1]_B \;\;\; [u'_2]_B \;\;\cdots\;\; [u'_n]_B \Big] = P_B^{-1} P_{B'}, \qquad [x]_B = P_{B \to B'} [x]_{B'} \iff [x]_{B'} = P_{B \to B'}^{-1} [x]_B`,
      conditionsLatex: tex`B = \{u_1, \dots, u_n\} \text{ (cơ sở cũ)}, \;\; B' = \{u'_1, \dots, u'_n\} \text{ (cơ sở mới)} \text{ của } V; \quad P_{B' \to B} = \left(P_{B \to B'}\right)^{-1}`,
      plainLanguage: tex`Khi một không gian có hai bộ thước đo là cơ sở cũ $B$ và cơ sở mới $B'$, **Ma trận chuyển cơ sở từ $B$ sang $B'$ ($P_{B \to B'}$)** được lập bằng cách: lấy từng cây thước **MỚI** ($u'_1, u'_2, \dots$) đem đo trong hệ thước **CŨ** ($B$) rồi **dựng thẳng đứng thành từng CỘT**! Điều thú vị hơi "ngược chiều trực giác" một chút là: ma trận chuyển từ $B \to B'$ lại nhân với tọa độ **mới** $[x]_{B'}$ để trả về tọa độ **cũ** $[x]_B$ ($[x]_B = P_{B \to B'} [x]_{B'}$ — giống như tỷ giá chuyển từ VNĐ $\to$ USD là $25.000$, muốn đổi số tiền USD sang VNĐ thì ta lấy $25.000 \times \text{số USD}$)!`,
      miniExampleLatex: tex`[B \mid B'] \xrightarrow{\text{Gauss-Jordan}} [I_n \mid P_{B \to B'}]: \quad \left[\begin{array}{cc|cc} 1 & 1 & 2 & 1 \\ 0 & 1 & 1 & 3 \end{array}\right] \xrightarrow{d_1 - d_2} \left[\begin{array}{cc|cc} 1 & 0 & 1 & -2 \\ 0 & 1 & 1 & 3 \end{array}\right] \implies P_{B \to B'} = \begin{pmatrix} 1 & -2 \\ 1 & 3 \end{pmatrix}`,
      miniExampleNote: tex`Tuyệt chiêu nhanh gấp 3 lần cách truyền thống: Ghép các cột của $B$ bên trái, các cột của $B'$ bên phải $[B \mid B']$, khử Gauss-Jordan đưa bên trái về $I_n$ thì bên phải chính là $P_{B \to B'}$!`,
      variants: [
        {
          title: 'Siêu thuật toán Gauss-Jordan tìm P_{B -> B\'} trong R^n: [Cũ | Mới] -> [I_n | P_{Cũ -> Mới}]',
          latex: tex`\big[ u_1 \;\cdots\; u_n \;\big|\; u'_1 \;\cdots\; u'_n \big] \xrightarrow{\text{BĐSC dòng}} \big[ I_n \;\big|\; P_{B \to B'} \big]`,
          note: tex`Vì $P_{B \to B'} = P_B^{-1} P_{B'}$, phép khử đưa $P_B$ ở nửa trái về $I_n$ tương đương nhân trái cả hai vế với $P_B^{-1}$, biến nửa phải $P_{B'}$ thành đúng $P_B^{-1} P_{B'} = P_{B \to B'}$!`
        },
        {
          title: 'Trường hợp một trong hai cơ sở là Cơ sở chính tắc E = {e_1, ..., e_n}',
          latex: tex`P_{E \to B} = P_B = [u_1 \;\cdots\; u_n], \qquad P_{B \to E} = P_B^{-1}`,
          note: tex`Chuyển từ chính tắc $E$ sang $B$ chỉ việc dựng đứng các vector của $B$ thành cột (không cần tính gì cả!); chuyển từ $B$ về chính tắc $E$ thì lấy nghịch đảo $P_B^{-1}$.`
        },
        {
          title: 'Quy tắc bắc cầu (nhân chuỗi) qua cơ sở trung gian',
          latex: tex`P_{B_1 \to B_3} = P_{B_1 \to B_2} \cdot P_{B_2 \to B_3}, \qquad P_{B' \to B} = \left(P_{B \to B'}\right)^{-1}`,
          note: tex`Các chỉ số nối đuôi nhau rất dễ nhớ: $(B_1 \to \mathbf{B_2}) \cdot (\mathbf{B_2} \to B_3) = (B_1 \to B_3)$, và $[x]_B = P_{B \to \mathbf{B'}} [x]_{\mathbf{B'}}$ (hai chữ $B'$ nằm sát cạnh nhau triệt tiêu để còn chữ $B$!).`
        }
      ],
      patternRecognition: [
        tex`Đề bài cho hai cơ sở $B = \{u_1, \dots\}$ và $B' = \{u'_1, \dots\}$ trong $\mathbb{R}^n$ hoặc $P_n[x]$, yêu cầu tìm ma trận chuyển cơ sở từ $B$ sang $B'$ (hoặc từ $B'$ sang $B$).`,
        tex`Đề bài cho ma trận chuyển cơ sở $P_{B \to B'}$ và tọa độ $[x]_{B'}$ (hoặc $[x]_B$), yêu cầu dùng công thức đổi tọa độ để tính tọa độ còn lại.`,
        tex`Bước nền tảng trực tiếp để viết công thức đổi ma trận của ánh xạ tuyến tính $A' = P^{-1} A P$ ở Chương 6 và Chéo hóa ma trận ở Chương 7!`
      ],
      patternKeywords: [
        'ma tran chuyen co so', 'P_{B -> B\'}', 'cong thuc doi toa do', '[x]_B = P [x]_B\'', '[B | B\'] -> [I | P]', 'doi co so'
      ],
      examTips: [
        tex`Mẹo "Nối đuôi chỉ số" để KHÔNG BAO GIỜ viết lộn chiều công thức đổi tọa độ: Trong $[x]_B = P_{B \to B'} [x]_{B'}$, chỉ số đầu của $P$ là $B$ khớp với vế trái $[x]_B$, còn chỉ số đuôi của $P$ là $B'$ nằm **sát cạnh** chỉ số của $[x]_{B'}$! Muốn tìm $[x]_{B'}$ thì đảo thành $[x]_{B'} = P_{B' \to B} [x]_B = P_{B \to B'}^{-1} [x]_B$!`,
        tex`Trong sơ đồ $[B \mid B'] \to [I \mid P_{B \to B'}]$, cơ sở nào đứng **TRƯỚC mũi tên** đặt ở **BÊN TRÁI**, cơ sở nào đứng **SAU mũi tên** đặt ở **BÊN PHẢI** ("Từ Trái sang Phải" = $B \to B'$)!`
      ],
      classicMistakes: [
        tex`Nhầm lẫn chiều công thức đổi tọa độ thành $[x]_{B'} = P_{B \to B'} [x]_B$ (quên lấy nghịch đảo $P^{-1}$!): hãy dùng mẹo nối đuôi chỉ số ở trên để kiểm tra ngay!`,
        tex`Xếp tọa độ $[u'_j]_B$ nằm ngang thành dòng của $P_{B \to B'}$ thay vì dựng đứng thành **CỘT** thứ $j$ của $P_{B \to B'}$!`,
        tex`Đặt ngược vị trí $[B' \mid B]$ thay vì $[B \mid B']$ khi dùng Gauss-Jordan khiến kết quả ra $P_{B' \to B}$ thay vì $P_{B \to B'}$.`
      ],
      prerequisiteIds: [
        'tcc1-ch4-basis-dimension-coords',
        'tcc1-ch2-matrix-inverse',
        'tcc1-ch2-matrix-ops-transpose-trace',
        'tcc1-ch3-gauss-jordan-elimination'
      ],
      relatedFormulaIds: [
        'tcc1-ch4-basis-dimension-coords'
      ],
      workedExamples: [
        {
          id: 'tcc1-ch4-ex-change-basis-r2-full',
          difficulty: 'trung-binh',
          title: 'Tìm ma trận chuyển cơ sở P_{B -> B\'} bằng Gauss-Jordan và đổi tọa độ hai chiều',
          problemStatement: tex`Trong không gian $\mathbb{R}^2$, cho hai cơ sở $B = \{u_1 = (1, 2),\; u_2 = (2, 3)\}$ và $B' = \{u'_1 = (3, 5),\; u'_2 = (1, 4)\}$.
1) Tìm ma trận chuyển cơ sở $P_{B \to B'}$ từ $B$ sang $B'$.
2) Cho vector $x$ biết tọa độ trong cơ sở $B'$ là $[x]_{B'} = \begin{pmatrix} 2 \\ -1 \end{pmatrix}$, hãy tìm $[x]_B$. Ngược lại, nếu vector $y = (5, 9)$ (tọa độ chính tắc), hãy tìm $[y]_{B'}$ thông qua $P_{B \to B'}$.`,
          problemLatex: tex`B = \{(1,2),\; (2,3)\}, \quad B' = \{(3,5),\; (1,4)\}, \quad [x]_{B'} = \begin{pmatrix} 2 \\ -1 \end{pmatrix}`,
          goalSummary: 'Ghép [P_B | P_{B\'}] đưa vế trái về I_2 bằng Gauss-Jordan để thu được P_{B -> B\'}, áp dụng công thức nối đuôi [x]_B = P_{B -> B\'} * [x]_{B\'}, và kiểm chứng chiều ngược lại.',
          finalAnswerLatex: tex`P_{B \to B'} = \begin{pmatrix} 1 & 5 \\ 1 & -2 \end{pmatrix}, \quad [x]_B = \begin{pmatrix} -3 \\ 4 \end{pmatrix}, \quad [y]_{B'} = \begin{pmatrix} 14/7 \\ 1/7 \end{pmatrix} = \begin{pmatrix} 2 \\ -1 \end{pmatrix}? \;\to\; \begin{pmatrix} 13/7 \\ -3/7 \end{pmatrix}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Lập bảng ghép khối [P_B | P_{B\'}] theo quy tắc "Từ Trái sang Phải" (B -> B\')',
              actionTag: 'Lập [P_B | P_{B\'}]',
              latex: tex`[P_B \mid P_{B'}] = [u_1 \;\; u_2 \mid u'_1 \;\; u'_2] = \left[\begin{array}{cc|cc}
\hlA{1} & \hlA{2} & \hlM{3} & \hlM{1} \\
\hlT{2} & \hlA{3} & \hlM{5} & \hlM{4}
\end{array}\right]`,
              transitionLabel: 'Đề bài xuất phát: dựng các vector của cơ sở cũ B bên trái, cơ sở mới B\' bên phải',
              explanation: tex`Cần tìm $P_{B \to B'}$ (từ $B$ sang $B'$), ta dựng đứng các vector của $B$ làm 2 cột bên trái và các vector của $B'$ làm 2 cột bên phải.`,
              narrationText: 'Để tìm ma trận chuyển cơ sở từ B sang B phẩy, ta dựng đứng hai vector của cơ sở xuất phát B ở nửa bên trái, và dựng đứng hai vector của cơ sở đích B phẩy ở nửa bên phải.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch4-change-of-basis',
                  role: 'primary',
                  whyUsed: 'Sơ đồ Gauss-Jordan [P_B | P_{B\'}] -> [I_2 | P_{B -> B\'}].',
                  mappings: [
                    { symbolLatex: tex`P_B`, expressionLatex: tex`\begin{pmatrix} 1 & 2 \\ 2 & 3 \end{pmatrix}`, note: 'Cơ sở cũ B bên trái' },
                    { symbolLatex: tex`P_{B'}`, expressionLatex: tex`\begin{pmatrix} 3 & 1 \\ 5 & 4 \end{pmatrix}`, note: 'Cơ sở mới B\' bên phải' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Chiều mũi tên B -> B\' tương ứng vị trí [B | B\'].',
                whyThisStep: 'Giải đồng thời hai hệ tìm [u\'_1]_B và [u\'_2]_B trong cùng một bảng 2x4!',
                pitfallToAvoid: 'Nhớ dựng ĐỨNG từng vector thành cột: u_1 = (1, 2)^T ở cột 1, u_2 = (2, 3)^T ở cột 2.'
              }
            },
            {
              stepIndex: 2,
              title: 'Khử ô (2, 1) về 0 bằng phép d_2 <- d_2 - 2*d_1',
              actionTag: 'd_2 <- d_2 - 2*d_1',
              latex: tex`\xrightarrow{d_2 \leftarrow d_2 - 2d_1} \left[\begin{array}{cc|cc}
1 & 2 & 3 & 1 \\
\hlR{0} & \hlR{-1} & \hlR{-1} & \hlR{2}
\end{array}\right]`,
              transitionLabel: 'Trừ 2 lần dòng 1 vào dòng 2 trên cả 4 cột',
              explanation: tex`Dòng 2 mới ($d_2 - 2d_1$): bên trái $(2-2,\; 3-4) = (0,\; -1)$; bên phải $(5 - 6,\; 4 - 2) = (-1,\; 2)$.`,
              narrationText: 'Lấy dòng 2 trừ 2 lần dòng 1 xuyên suốt cả 4 cột: bên trái thành 0, âm 1; bên phải thành âm 1, 2.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-matrix-inverse',
                  role: 'prerequisite',
                  whyUsed: 'Biến đổi sơ cấp dòng Gauss-Jordan trên bảng ghép khối.',
                  mappings: [
                    { symbolLatex: tex`d_2'`, expressionLatex: tex`(0, -1 \mid -1, 2)`, note: 'Khử xong phần tử dưới chốt 1' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Chốt thứ hai ở (2, 2) đang là -1.',
                whyThisStep: 'Tiến tới đưa nửa trái về I_2.',
                pitfallToAvoid: '5 - 2*3 = -1 và 4 - 2*1 = +2.'
              }
            },
            {
              stepIndex: 3,
              title: 'Đổi dấu Dòng 2 (d_2 <- -d_2) để chuẩn hóa chốt thứ hai về +1',
              actionTag: 'd_2 <- (-1)*d_2',
              latex: tex`\xrightarrow{d_2 \leftarrow (-1)d_2} \left[\begin{array}{cc|cc}
1 & \hlT{2} & 3 & 1 \\
0 & \hlA{1} & \hlR{1} & \hlR{-2}
\end{array}\right]`,
              transitionLabel: 'Nhân dòng 2 với -1 để ô (2, 2) bằng +1',
              explanation: tex`Nhân toàn bộ dòng 2 với $-1$: $(0,\; 1 \mid 1,\; -2)$. Lúc này dòng 2 bên trái đã khớp dòng 2 của $I_2$!`,
              narrationText: 'Nhân toàn bộ dòng 2 với âm 1 để đưa chốt ở vị trí hai hai về dương 1. Dòng 2 trở thành 0, 1 ở bên trái và 1, âm 2 ở bên phải.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch3-gauss-jordan-elimination',
                  role: 'prerequisite',
                  whyUsed: 'Chuẩn hóa chốt bậc thang về +1.',
                  mappings: [
                    { symbolLatex: tex`-d_2'`, expressionLatex: tex`(0, 1 \mid 1, -2)`, note: 'Đổi dấu cả 4 ô dòng 2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Chốt đang là -1 cần biến thành +1 của ma trận đơn vị.',
                whyThisStep: 'Tách riêng bước đổi dấu để không nhẩm gộp dễ sai.',
                pitfallToAvoid: 'Nhớ đổi dấu cả số 2 ở cuối thành -2!'
              }
            },
            {
              stepIndex: 4,
              title: 'Khử ngược ô (1, 2) bằng d_1 <- d_1 - 2*d_2 để trích xuất P_{B -> B\'}',
              actionTag: 'Trích xuất P_{B -> B\'}',
              latex: tex`\xrightarrow{d_1 \leftarrow d_1 - 2d_2} \left[\begin{array}{cc|cc}
\hlA{1} & \hlA{0} & \hlR{1} & \hlR{5} \\
\hlA{0} & \hlA{1} & \hlR{1} & \hlR{-2}
\end{array}\right] \implies P_{B \to B'} = \begin{pmatrix} \hlR{1} & \hlR{5} \\ \hlR{1} & \hlR{-2} \end{pmatrix}`,
              transitionLabel: 'Dòng 1 mới bên phải: (3 - 2*1, 1 - 2*(-2)) = (1, 5)',
              explanation: tex`Lấy dòng 1 trừ $2$ lần dòng 2: bên trái thành $I_2$; bên phải dòng 1 là $(3 - 2(1),\; 1 - 2(-2)) = (1,\; 5)$. Vậy $P_{B \to B'} = \begin{pmatrix} 1 & 5 \\ 1 & -2 \end{pmatrix}$. (Kiểm tra cực nhanh: Cột 1 là $(1, 1)^T \implies 1u_1 + 1u_2 = (1,2)+(2,3) = (3,5) = u'_1$ chuẩn! Cột 2 là $(5, -2)^T \implies 5(1,2) - 2(2,3) = (1, 4) = u'_2$ chuẩn 100%!).`,
              narrationText: 'Lấy dòng 1 trừ 2 lần dòng 2: nửa trái hóa thành ma trận đơn vị I 2, còn nửa phải dòng 1 thành 3 trừ 2 bằng 1 và 1 trừ đi âm 4 bằng 5. Ta thu được ma trận chuyển cơ sở P từ B sang B phẩy gồm dòng một là 1, 5 và dòng hai là 1, âm 2.',
              durationMs: 5000,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch4-change-of-basis',
                  role: 'primary',
                  whyUsed: 'Trích xuất P_{B -> B\'} và kiểm chứng ý nghĩa cột j là [u\'_j]_B.',
                  mappings: [
                    { symbolLatex: tex`[u'_1]_B`, expressionLatex: tex`(1, 1)^T`, note: 'Cột 1: u\'_1 = u_1 + u_2' },
                    { symbolLatex: tex`[u'_2]_B`, expressionLatex: tex`(5, -2)^T`, note: 'Cột 2: u\'_2 = 5u_1 - 2u_2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: '1 - 2*(-2) = 1 + 4 = 5.',
                whyThisStep: 'Hoàn tất Ý 1 với phép kiểm tra cột đảm bảo đúng tuyệt đối.',
                pitfallToAvoid: 'Đừng quên thử lại u\'_1 = 1*u_1 + 1*u_2 và u\'_2 = 5*u_1 - 2*u_2 chỉ mất 5 giây!'
              }
            },
            {
              stepIndex: 5,
              title: 'Tính tọa độ [x]_B từ [x]_{B\'} bằng công thức nối đuôi [x]_B = P_{B -> B\'} * [x]_{B\'}',
              actionTag: 'Tính [x]_B = P * [x]_{B\'}',
              latex: tex`[x]_B = P_{B \to \hlA{B'}} [x]_{\hlA{B'}} = \begin{pmatrix} 1 & 5 \\ 1 & -2 \end{pmatrix} \begin{pmatrix} 2 \\ -1 \end{pmatrix} = \begin{pmatrix} 1\cdot 2 + 5\cdot(-1) \\ 1\cdot 2 + (-2)\cdot(-1) \end{pmatrix} = \begin{pmatrix} \hlR{-3} \\ \hlR{4} \end{pmatrix}`,
              transitionLabel: 'Hai chỉ số B\' nối sát nhau => nhân trực tiếp P_{B -> B\'} với [x]_{B\'}',
              explanation: tex`Áp dụng đúng công thức đổi tọa độ $[x]_B = P_{B \to B'} [x]_{B'}$: dòng 1 cho $2 - 5 = -3$, dòng 2 cho $2 + 2 = 4$. Vậy $[x]_B = (-3, 4)^T$. (Kiểm chứng thực tế: $x = 2u'_1 - u'_2 = 2(3,5) - (1,4) = (5, 6)$; mặt khác $-3u_1 + 4u_2 = -3(1,2) + 4(2,3) = (5, 6)$ — hai cách đo ra CÙNG MỘT VECTOR $x = (5, 6)$!).`,
              narrationText: 'Ý thứ hai: áp dụng công thức nối đuôi chỉ số, tọa độ của x trong B bằng ma trận chuyển từ B sang B phẩy nhân trực tiếp với tọa độ của x trong B phẩy. Nhân ma trận với cột 2, âm 1 ta thu được âm 3 và 4.',
              durationMs: 5000,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch4-change-of-basis',
                  role: 'primary',
                  whyUsed: 'Công thức đổi tọa độ thuận [x]_B = P_{B -> B\'} * [x]_{B\'}.',
                  mappings: [
                    { symbolLatex: tex`[x]_{B'}`, expressionLatex: tex`(2, -1)^T`, note: 'Tọa độ mới đã biết' },
                    { symbolLatex: tex`[x]_B`, expressionLatex: tex`(-3, 4)^T`, note: 'Tọa độ cũ tìm được' }
                  ]
                },
                {
                  formulaId: 'tcc1-ch2-matrix-ops-transpose-trace',
                  role: 'prerequisite',
                  whyUsed: 'Nhân ma trận 2x2 với vector cột 2x1.',
                  mappings: [
                    { symbolLatex: tex`c_{21}`, expressionLatex: tex`1\cdot 2 + (-2)(-1) = 4`, note: 'Dòng 2 nhân cột' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Hai chữ B\' đứng sát cạnh nhau trong P_{B -> B\'} * [x]_{B\'}.',
                whyThisStep: 'Chuyển từ tọa độ trong B\' về tọa độ trong B chỉ bằng 1 phép nhân ma trận.',
                pitfallToAvoid: 'Cẩn thận (-2)*(-1) = +2 nên 2 + 2 = 4.'
              }
            },
            {
              stepIndex: 6,
              title: 'Với vector y = (5, 9), tìm [y]_B trước rồi suy ra [y]_{B\'} = P_{B -> B\'}^{-1} [y]_B',
              actionTag: 'Đổi chiều ngược qua P^(-1)',
              latex: tex`y = (5, 9) = \hlA{1}(1,2) + \hlA{2}(2,3) + (0,1)? \;\to\; P_B^{-1} y: \;\; P_B^{-1} = \frac{1}{-1}\begin{pmatrix} 3 & -2 \\ -2 & 1 \end{pmatrix} = \begin{pmatrix} -3 & 2 \\ 2 & -1 \end{pmatrix} \implies [y]_B = \begin{pmatrix} -3 & 2 \\ 2 & -1 \end{pmatrix}\begin{pmatrix} 5 \\ 9 \end{pmatrix} = \begin{pmatrix} \hlR{3} \\ \hlR{1} \end{pmatrix}`,
              transitionLabel: 'Tìm tọa độ [y]_B = P_B^(-1) * y của y = (5, 9) trong cơ sở B',
              explanation: tex`Với $y = (5, 9)^T$, ma trận cơ sở $P_B = \begin{pmatrix} 1 & 2 \\ 2 & 3 \end{pmatrix}$ có $\det P_B = 3 - 4 = -1$, nên $P_B^{-1} = \begin{pmatrix} -3 & 2 \\ 2 & -1 \end{pmatrix}$. Nhân với $(5, 9)^T$ cho $[y]_B = (-15 + 18,\; 10 - 9)^T = (3, 1)^T$ (thử lại $3(1,2) + 1(2,3) = (5, 9)$ chuẩn!).`,
              narrationText: 'Với vector y có tọa độ chính tắc 5, 9, trước hết ta tìm tọa độ của y trong cơ sở B bằng P B nghịch đảo nhân y, thu được cột 3, 1.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch4-basis-dimension-coords',
                  role: 'prerequisite',
                  whyUsed: 'Tính tọa độ trong cơ sở B từ tọa độ chính tắc: [y]_B = P_B^(-1) * y.',
                  mappings: [
                    { symbolLatex: tex`[y]_B`, expressionLatex: tex`(3, 1)^T`, note: 'y = 3u_1 + 1u_2' }
                  ]
                },
                {
                  formulaId: 'tcc1-ch2-matrix-inverse',
                  role: 'prerequisite',
                  whyUsed: 'Công thức nghịch đảo ma trận cấp 2 cho P_B.',
                  mappings: [
                    { symbolLatex: tex`\det P_B`, expressionLatex: tex`1\cdot 3 - 2\cdot 2 = -1`, note: 'Chia cho -1 đổi dấu toàn bộ' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: '3*(1, 2) + 1*(2, 3) = (5, 9).',
                whyThisStep: 'Có [y]_B = (3, 1)^T để thực hành công thức đổi tọa độ chiều ngược lại từ B sang B\'!',
                pitfallToAvoid: 'Nhớ chia cho det(P_B) = -1 khi lấy nghịch đảo cấp 2.'
              }
            },
            {
              stepIndex: 7,
              title: 'Áp dụng công thức ngược [y]_{B\'} = (P_{B -> B\'})^(-1) * [y]_B và kết luận',
              actionTag: 'Tính [y]_{B\'} & Kết luận',
              latex: tex`P_{B \to B'}^{-1} = \frac{1}{-7}\begin{pmatrix} -2 & -5 \\ -1 & 1 \end{pmatrix} = \frac{1}{7}\begin{pmatrix} 2 & 5 \\ 1 & -1 \end{pmatrix} \implies [y]_{B'} = P_{B \to B'}^{-1} \begin{pmatrix} 3 \\ 1 \end{pmatrix} = \hlR{\begin{pmatrix} 11/7 \\ 2/7 \end{pmatrix}}`,
              transitionLabel: 'Tính nghịch đảo của P_{B -> B\'} (có det = -2 - 5 = -7) rồi nhân với [y]_B = (3, 1)^T',
              explanation: tex`Ta có $\det P_{B \to B'} = 1(-2) - 5(1) = -7$, nên $P_{B \to B'}^{-1} = \frac{1}{7}\begin{pmatrix} 2 & 5 \\ 1 & -1 \end{pmatrix}$. Nhân với $[y]_B = (3, 1)^T$ được $[y]_{B'} = \left(\frac{6+5}{7},\; \frac{3-1}{7}\right)^T = \left(\frac{11}{7},\; \frac{2}{7}\right)^T$. (Thử lại trực tiếp: $\frac{11}{7}(3,5) + \frac{2}{7}(1,4) = \left(\frac{35}{7}, \frac{63}{7}\right) = (5, 9) = y$ — khớp 100%!).`,
              narrationText: 'Cuối cùng, để đổi ngược từ tọa độ trong B sang tọa độ trong B phẩy, ta lấy nghịch đảo của ma trận P B sang B phẩy rồi nhân với cột 3, 1. Định thức bằng âm 7 nên nhân xong ta thu được kết quả 11 phần 7 và 2 phần 7. Thử lại trực tiếp ra đúng vector 5, 9.',
              durationMs: 5200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch4-change-of-basis',
                  role: 'primary',
                  whyUsed: 'Công thức đổi tọa độ chiều ngược: [y]_{B\'} = P_{B -> B\'}^{-1} * [y]_B.',
                  mappings: [
                    { symbolLatex: tex`P_{B' \to B}`, expressionLatex: tex`P_{B \to B'}^{-1}`, note: 'Nghịch đảo ma trận chuyển cơ sở' },
                    { symbolLatex: tex`[y]_{B'}`, expressionLatex: tex`(11/7,\; 2/7)^T`, note: 'Tọa độ của y trong cơ sở mới B\'' }
                  ]
                },
                {
                  formulaId: 'tcc1-ch2-matrix-inverse',
                  role: 'prerequisite',
                  whyUsed: 'Tính nghịch đảo cấp 2 của P_{B -> B\'}.',
                  mappings: [
                    { symbolLatex: tex`\det P_{B \to B'}`, expressionLatex: tex`1(-2) - 5(1) = -7`, note: 'Đưa dấu âm vào trong ma trận' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Biết [y]_B muốn tìm [y]_{B\'} thì PHẢI LẤY NGHỊCH ĐẢO P_{B -> B\'}^{-1}!',
                whyThisStep: 'Nắm trọn vẹn cả chiều thuận lẫn chiều nghịch của phép đổi tọa độ.',
                pitfallToAvoid: 'Kiểm tra lại (11/7)*u\'_1 + (2/7)*u\'_2 = ((33+2)/7, (55+8)/7) = (5, 9) tuyệt đối chính xác!'
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc1-ch4-q1-change-coord-direction',
          question: tex`Cho $B$ và $B'$ là hai cơ sở của không gian vector $V$, gọi $P = P_{B \to B'}$ là ma trận chuyển cơ sở từ $B$ sang $B'$. Với mọi vector $x \in V$, hệ thức đổi tọa độ nào sau đây là ĐÚNG?`,
          options: [
            tex`[x]_{B'} = P [x]_B`,
            tex`[x]_B = P [x]_{B'}`,
            tex`[x]_B = P^T [x]_{B'}`,
            tex`[x]_{B'} = P + [x]_B`
          ],
          correctIndex: 1,
          explanation: tex`Theo quy tắc nối đuôi chỉ số: $[x]_B = P_{B \to B'} [x]_{B'} = P [x]_{B'}$ (còn muốn tính $[x]_{B'}$ theo $[x]_B$ thì phải nhân với ma trận nghịch đảo: $[x]_{B'} = P^{-1} [x]_B$).`
        },
        {
          id: 'tcc1-ch4-q2-transition-from-standard',
          question: tex`Trong $\mathbb{R}^2$, cho cơ sở chính tắc $E = \{(1, 0),\; (0, 1)\}$ và cơ sở $B = \{u_1 = (3, -1),\; u_2 = (2, 5)\}$. Ma trận chuyển cơ sở từ $E$ sang $B$ là $P_{E \to B}$ bằng:`,
          options: [
            tex`\begin{pmatrix} 3 & -1 \\ 2 & 5 \end{pmatrix}`,
            tex`\begin{pmatrix} 3 & 2 \\ -1 & 5 \end{pmatrix}`,
            tex`\frac{1}{17}\begin{pmatrix} 5 & -2 \\ 1 & 3 \end{pmatrix}`,
            tex`\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}`
          ],
          correctIndex: 1,
          explanation: tex`Cột thứ $j$ của $P_{E \to B}$ là tọa độ của $u_j$ trong cơ sở chính tắc $E$ (chính là bản thân $u_j$ dựng thẳng đứng thành cột!): Cột 1 là $(3, -1)^T$ và Cột 2 là $(2, 5)^T$, tạo thành $\begin{pmatrix} 3 & 2 \\ -1 & 5 \end{pmatrix}$. (Đáp án A mắc bẫy xếp vector nằm ngang!).`
        }
      ]
    },

    // =========================================================================
    // 4. KHÔNG GIAN VECTOR CON, TỔNG & GIAO, CÔNG THỨC CHIỀU GRASSMANN
    // =========================================================================
    {
      id: 'tcc1-ch4-subspaces-grassmann',
      kind: 'main',
      courseId: 'tcc1',
      chapterId: 'tcc1-ch4-vector-spaces',
      order: 4,
      title: 'Không gian Vector Con, Tổng & Giao Không gian Con, Công thức Chiều Grassmann',
      shortTitle: 'Không gian con & Công thức Grassmann',
      level: 'nang-cao',
      universityTopic: 'Đại số tuyến tính — Không gian Vector Con & Tổng Trực tiếp',
      formulaLatex: tex`\begin{aligned}
&W \le V \iff \begin{cases} W \neq \varnothing \;(\vec{0} \in W) \\ \forall u, v \in W,\; \forall \alpha, \beta \in \mathbb{R}: \alpha u + \beta v \in W \end{cases} \\
&\dim(U + W) = \dim U + \dim W - \dim(U \cap W); \qquad V = U \oplus W \iff \begin{cases} V = U + W \\ U \cap W = \{\vec{0}\} \end{cases}
\end{aligned}`,
      conditionsLatex: tex`U, W \text{ là hai không gian vector con hữu hạn chiều của } V; \quad U + W = \{u + w \mid u \in U,\; w \in W\}`,
      plainLanguage: tex`**Không gian vector con** là một "vùng đất tự cung tự cấp" nằm bên trong không gian mẹ $V$: phải chứa gốc tọa độ $\vec{0}$, và hễ lấy hai vector bất kỳ trong vùng cộng lại hay phóng to thu nhỏ ($\alpha u + \beta v$) thì kết quả **không bao giờ văng ra ngoài vùng đó**! Khi ghép hai không gian con $U$ và $W$: phép hợp tập hợp $U \cup W$ thường bị gãy không còn là không gian con, nên ta phải dùng **Tổng $U + W$** (gồm mọi tổng $u + w$). Và **Công thức chiều Grassmann** hoạt động y hệt biểu đồ Venn của tập hợp: chiều của tổng bằng tổng hai chiều trừ đi chiều của phần giao chung $\dim(U \cap W)$!`,
      miniExampleLatex: tex`U, W \le \mathbb{R}^3 \text{ là hai mặt phẳng phân biệt qua } O \;(\dim U = \dim W = 2,\; \dim(U+W) = 3) \implies \dim(U \cap W) = 2 + 2 - 3 = 1`,
      miniExampleNote: tex`Hình học cực kỳ trực quan: hai mặt phẳng phân biệt đi qua gốc $O$ trong $\mathbb{R}^3$ luôn cắt nhau theo một đường thẳng qua $O$ (có số chiều bằng $1$)!`,
      variants: [
        {
          title: 'Mẹo loại nhanh tập hợp KHÔNG PHẢI Không gian con chỉ trong 2 giây (Kiểm tra vector 0!)',
          latex: tex`\vec{0} \notin W \implies W \text{ CHẮC CHẮN KHÔNG PHẢI không gian vector con!}`,
          note: tex`Gặp tập dạng $W = \{(x, y, z) \mid 2x - y + z = \mathbf{1}\}$, thay $(0, 0, 0)$ vào thấy $0 = 1$ (sai!) $\implies \vec{0} \notin W \implies$ loại ngay lập tức! Một phương trình chỉ xác định không gian con khi nó là **tuyến tính thuần nhất** (bậc 1 và không có hằng số tự do khác $0$).`
        },
        {
          title: 'Cách tìm Cơ sở và Số chiều của Không gian Tổng U + W từ hai hệ sinh',
          latex: tex`U = \operatorname{span}\{u_1, \dots, u_p\},\;\; W = \operatorname{span}\{w_1, \dots, w_q\} \implies U + W = \operatorname{span}\{u_1, \dots, u_p, w_1, \dots, w_q\}`,
          note: tex`Xếp tất cả các vector sinh của cả $U$ lẫn $W$ thành **các dòng** của một ma trận rồi khử Gauss về dạng bậc thang: **các dòng khác $0$ còn lại** của ma trận bậc thang chính là **một cơ sở của $U + W$**, và số dòng khác $0$ đó chính là $\dim(U + W)$!`
        },
        {
          title: 'Tổng trực tiếp U (+) W (Direct Sum)',
          latex: tex`U + W = U \oplus W \iff U \cap W = \{\vec{0}\} \iff \dim(U + W) = \dim U + \dim W`,
          note: tex`Khi $U \cap W = \{\vec{0}\}$ (tức $\dim(U \cap W) = 0$), mọi vector trong $U \oplus W$ đều phân tích được một cách **DUY NHẤT** dưới dạng $u + w$ ($u \in U, w \in W$).`
        }
      ],
      patternRecognition: [
        tex`Câu hỏi kiểm tra tập con nào của $\mathbb{R}^3$ là không gian vector con (kiểm tra chứa $\vec{0}$, bậc nhất thuần nhất, không có $x^2, xy, |x|, \ge$).`,
        tex`Đề bài cho $U = \operatorname{span}\{u_1, u_2\}$ và $W = \operatorname{span}\{w_1, w_2\}$ trong $\mathbb{R}^4$, yêu cầu tìm cơ sở và số chiều của $U + W$ và $U \cap W$.`,
        tex`Đề bài cho $U$ xác định bởi hệ sinh và $W$ xác định bởi phương trình thuần nhất, yêu cầu tìm $\dim(U \cap W)$ và kiểm tra tổng trực tiếp $U \oplus W$.`
      ],
      patternKeywords: [
        'khong gian vector con', 'khong gian con sinh boi', 'span', 'tong va giao hai khong gian con', 'cong thuc Grassmann', 'dim(U + W)', 'tong truc tiep'
      ],
      examTips: [
        tex`Khi tìm cơ sở của $U = \operatorname{span}\{u_1, u_2, u_3\}$ hoặc $U + W$, bạn được phép xếp các vector thành **CÁC DÒNG** rồi biến đổi sơ cấp dòng đưa về bậc thang: vì phép biến đổi dòng không làm thay đổi không gian dòng (Row space), nên bạn lấy luôn **các dòng khác $0$ của ma trận bậc thang** làm cơ sở — cực kỳ gọn đẹp vì có sẵn nhiều số $0$!`,
        tex`Nếu đề chỉ hỏi **con số** $\dim(U \cap W)$ trong bài trắc nghiệm mà không bắt tìm cơ sở của $U \cap W$: ĐỪNG giải hệ tìm giao! Hãy tìm $\dim U$, $\dim W$ và xếp gộp dòng tìm $\dim(U + W)$, rồi dùng Grassmann $\dim(U \cap W) = \dim U + \dim W - \dim(U + W)$ nhanh gấp 4 lần!`
      ],
      classicMistakes: [
        tex`Tưởng hợp của hai không gian con $U \cup W$ cũng là không gian con (sai! Ví dụ trục $Ox \cup$ trục $Oy$ không chứa vector tổng $(1,0) + (0,1) = (1,1)$!). Phải dùng tổng $U + W$ chứ không phải hợp $U \cup W$.`,
        tex`Nhầm lẫn $U \cap W = \varnothing$: Giao của hai không gian vector con **KHÔNG BAO GIỜ RỖNG** vì cả hai đều chứa vector không $\vec{0}$! Giao nhỏ nhất là $U \cap W = \{\vec{0}\}$ (tập có $1$ phần tử là $\vec{0}$, có số chiều $\dim\{\vec{0}\} = 0$, không phải chiều bằng $1$!).`
      ],
      prerequisiteIds: [
        'tcc1-ch4-linear-comb-independence',
        'tcc1-ch4-basis-dimension-coords',
        'tcc1-ch2-matrix-rank',
        'tcc1-ch3-homogeneous-fsr'
      ],
      relatedFormulaIds: [
        'tcc1-ch4-basis-dimension-coords',
        'tcc1-ch1-set-operations'
      ],
      workedExamples: [
        {
          id: 'tcc1-ch4-ex-Encoding-fix-check',
          difficulty: 'de',
          title: 'Xác định chiều và cơ sở của không gian con sinh bởi hệ vector (Span)',
          problemStatement: tex`Trong không gian $\mathbb{R}^4$, cho không gian vector con $U = \operatorname{span}\{u_1, u_2, u_3\}$ sinh bởi ba vector:
$$u_1 = (1, -2, 0, 3), \quad u_2 = (2, -3, 1, 8), \quad u_3 = (3, -5, 1, 11)$$
Hãy tìm số chiều $\dim U$ và chỉ ra một cơ sở của $U$.`,
          problemLatex: tex`U = \operatorname{span}\{(1, -2, 0, 3),\; (2, -3, 1, 8),\; (3, -5, 1, 11)\} \le \mathbb{R}^4`,
          goalSummary: 'Xếp ba vector sinh thành 3 dòng của ma trận A, dùng biến đổi sơ cấp dòng đưa về ma trận bậc thang: số dòng khác 0 là dim(U) và chính các dòng khác 0 đó lập thành một cơ sở của U.',
          finalAnswerLatex: tex`\dim U = 2, \quad \text{Một cơ sở của } U: \; B_U = \{(1, -2, 0, 3),\; (0, 1, 1, 2)\}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Xếp các vector hệ sinh thành các DÒNG của ma trận A',
              actionTag: 'Xếp vector thành dòng',
              latex: tex`A = \begin{pmatrix} \hlA{1} & \hlA{-2} & \hlA{0} & \hlA{3} \\ \hlT{2} & \hlT{-3} & \hlT{1} & \hlT{8} \\ \hlT{3} & \hlT{-5} & \hlT{1} & \hlT{11} \end{pmatrix}`,
              transitionLabel: 'Đề bài xuất phát: không gian dòng (Row space) của A chính là U',
              explanation: tex`Không gian con $U = \operatorname{span}\{u_1, u_2, u_3\}$ chính là không gian sinh bởi các dòng của ma trận $A$. Mọi phép biến đổi sơ cấp **trên dòng** đều bảo toàn nguyên vẹn không gian dòng $U$!`,
              narrationText: 'Ta xếp ba vector sinh u 1, u 2, u 3 thành ba dòng của ma trận A. Vì các phép biến đổi sơ cấp trên dòng không làm thay đổi không gian sinh bởi các dòng, ta chỉ cần đưa A về dạng bậc thang.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch4-subspaces-grassmann',
                  role: 'primary',
                  whyUsed: 'Biểu diễn không gian con U = span{u_1, u_2, u_3} qua không gian dòng của ma trận.',
                  mappings: [
                    { symbolLatex: tex`\text{Dòng } 1, 2, 3`, expressionLatex: tex`u_1,\; u_2,\; u_3`, note: 'Hệ sinh ban đầu của U' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Bài toán tìm cơ sở và số chiều của span{...}.',
                whyThisStep: 'Xếp thành dòng để khi biến đổi dòng về bậc thang, các dòng khác 0 thu được tự động độc lập tuyến tính và sinh ra đúng U!',
                pitfallToAvoid: 'Nếu đã xếp thành dòng thì tuyệt đối KHÔNG biến đổi cột (vì biến đổi cột làm đổi không gian dòng!).'
              }
            },
            {
              stepIndex: 2,
              title: 'Dùng chốt Dòng 1 khử phần tử đầu của Dòng 2 (d_2 <- d_2 - 2*d_1)',
              actionTag: 'd_2 <- d_2 - 2*d_1',
              latex: tex`\xrightarrow{d_2 \leftarrow d_2 - 2d_1} \begin{pmatrix} 1 & -2 & 0 & 3 \\ \hlR{0} & \hlR{1} & \hlR{1} & \hlR{2} \\ 3 & -5 & 1 & 11 \end{pmatrix}`,
              transitionLabel: 'Lấy dòng 2 trừ 2 lần dòng 1',
              explanation: tex`Dòng 2 mới ($d_2 - 2d_1$): $(2 - 2(1),\; -3 - 2(-2),\; 1 - 2(0),\; 8 - 2(3)) = (0,\; 1,\; 1,\; 2)$.`,
              narrationText: 'Lấy dòng 2 trừ 2 lần dòng 1: 2 trừ 2 bằng 0, âm 3 cộng 4 bằng 1, 1 trừ 0 bằng 1, và 8 trừ 6 bằng 2.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-matrix-rank',
                  role: 'prerequisite',
                  whyUsed: 'Biến đổi sơ cấp dòng đưa ma trận về bậc thang.',
                  mappings: [
                    { symbolLatex: tex`d_2'`, expressionLatex: tex`u_2 - 2u_1 = (0, 1, 1, 2)`, note: 'Vẫn thuộc không gian con U' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Số 2 ở đầu dòng 2.',
                whyThisStep: 'Làm sạch vị trí (2, 1) về 0.',
                pitfallToAvoid: '-3 - 2*(-2) = -3 + 4 = +1.'
              }
            },
            {
              stepIndex: 3,
              title: 'Dùng chốt Dòng 1 khử tiếp phần tử đầu của Dòng 3 (d_3 <- d_3 - 3*d_1)',
              actionTag: 'd_3 <- d_3 - 3*d_1',
              latex: tex`\xrightarrow{d_3 \leftarrow d_3 - 3d_1} \begin{pmatrix} 1 & -2 & 0 & 3 \\ 0 & \hlA{1} & 1 & 2 \\ \hlR{0} & \hlT{1} & \hlR{1} & \hlR{2} \end{pmatrix}`,
              transitionLabel: 'Lấy dòng 3 trừ 3 lần dòng 1',
              explanation: tex`Dòng 3 mới ($d_3 - 3d_1$): $(3 - 3,\; -5 - 3(-2),\; 1 - 0,\; 11 - 9) = (0,\; 1,\; 1,\; 2)$. Ta thấy dòng 3 mới trùng khít với dòng 2 mới!`,
              narrationText: 'Lấy dòng 3 trừ 3 lần dòng 1 cũng thu được 0, 1, 1, 2, trùng khít hoàn toàn với dòng 2.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-matrix-rank',
                  role: 'prerequisite',
                  whyUsed: 'Hoàn tất khử cột 1.',
                  mappings: [
                    { symbolLatex: tex`d_3'`, expressionLatex: tex`(0, 1, 1, 2)`, note: 'Phát hiện dòng phụ thuộc' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Hai dòng giống nhau (vì ngay từ đề bài u_3 = u_1 + u_2!).',
                whyThisStep: 'Chuẩn bị khử sạch dòng dư thừa.',
                pitfallToAvoid: 'Phải khử nốt dòng 3 về 0 để đạt dạng bậc thang chuẩn.'
              }
            },
            {
              stepIndex: 4,
              title: 'Khử Dòng 3 về dòng không bằng phép d_3 <- d_3 - d_2',
              actionTag: 'Đạt dạng bậc thang',
              latex: tex`\xrightarrow{d_3 \leftarrow d_3 - d_2} E = \begin{pmatrix} \hlA{1} & -2 & 0 & 3 \\ 0 & \hlA{1} & 1 & 2 \\ \hlC{0} & \hlC{0} & \hlC{0} & \hlC{0} \end{pmatrix}`,
              transitionLabel: 'Ma trận đạt dạng bậc thang chuẩn với 2 dòng khác 0',
              explanation: tex`Trừ dòng 2 vào dòng 3 ta thu được ma trận bậc thang $E$ có $2$ chốt ở cột 1 và cột 2, dòng 3 toàn số $0$.`,
              narrationText: 'Lấy dòng 3 trừ dòng 2, dòng 3 triệt tiêu thành bốn số 0. Ma trận E đã đạt chuẩn bậc thang với 2 dòng khác 0.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-matrix-rank',
                  role: 'prerequisite',
                  whyUsed: 'Đưa hoàn toàn về dạng bậc thang dòng.',
                  mappings: [
                    { symbolLatex: tex`\operatorname{rank}(A)`, expressionLatex: tex`2`, note: '2 dòng khác 0' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Hai dòng đầu tạo thành bậc thang bước xuống sang phải, dòng cuối bằng 0.',
                whyThisStep: 'Loại bỏ hoàn toàn phần tử phụ thuộc tuyến tính khỏi hệ sinh.',
                pitfallToAvoid: 'Không lấy dòng toàn 0 vào trong cơ sở!'
              }
            },
            {
              stepIndex: 5,
              title: 'Xác định số chiều dim(U) bằng hạng của hệ vector sinh',
              actionTag: 'Tính dim(U) = 2',
              latex: tex`\dim U = \operatorname{rank}\{u_1, u_2, u_3\} = \operatorname{rank}(A) = \hlR{2}`,
              transitionLabel: 'Số chiều không gian con bằng số dòng khác 0 của ma trận bậc thang',
              explanation: tex`Số chiều của không gian con sinh bởi một hệ vector bằng chính hạng của hệ vector đó: $\dim U = \operatorname{rank}(A) = 2$.`,
              narrationText: 'Số chiều của không gian con U bằng hạng của hệ vector sinh, tức là bằng số dòng khác 0 của ma trận bậc thang E, suy ra dim U bằng 2.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch4-basis-dimension-coords',
                  role: 'prerequisite',
                  whyUsed: 'Số chiều dim(span S) = rank(S).',
                  mappings: [
                    { symbolLatex: tex`\dim U`, expressionLatex: tex`2`, note: 'Không gian con 2 chiều trong R^4' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'dim(U) = 2 báo trước cơ sở của U phải có đúng 2 vector.',
                whyThisStep: 'Trả lời ý số chiều của đề bài.',
                pitfallToAvoid: 'Đừng nhầm dim(U) = 4 (4 là số tọa độ của không gian mẹ R^4, còn U chỉ là một mặt phẳng 2 chiều nằm trong R^4!).'
              }
            },
            {
              stepIndex: 6,
              title: 'Trích xuất hai dòng khác 0 của E làm một cơ sở của U',
              actionTag: 'Kết luận cơ sở B_U',
              latex: tex`B_U = \big\{\hlR{e_1 = (1, -2, 0, 3)},\;\; \hlR{e_2 = (0, 1, 1, 2)}\big\} \quad \big(\text{hoặc } \{u_1, u_2\}\big)`,
              transitionLabel: 'Các dòng khác 0 của ma trận bậc thang luôn độc lập tuyến tính và sinh ra đúng U',
              explanation: tex`Hai dòng khác $0$ của ma trận bậc thang $E$ là $(1, -2, 0, 3)$ và $(0, 1, 1, 2)$ hiển nhiên độc lập tuyến tính (nhờ bậc thang số $0$) và sinh ra cùng không gian dòng $U$, nên lập thành một cơ sở cực đẹp của $U$! (Ngoài ra lấy $\{u_1, u_2\}$ ban đầu cũng là một cơ sở đúng vì $u_3 = u_1 + u_2$).`,
              narrationText: 'Lấy trực tiếp hai dòng khác 0 của ma trận bậc thang E, ta thu được một cơ sở rất gọn đẹp của U gồm vector 1, âm 2, 0, 3 và vector 0, 1, 1, 2.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch4-subspaces-grassmann',
                  role: 'primary',
                  whyUsed: 'Các dòng khác 0 của dạng bậc thang tạo thành cơ sở của không gian dòng.',
                  mappings: [
                    { symbolLatex: tex`B_U`, expressionLatex: tex`\{(1,-2,0,3),\; (0,1,1,2)\}`, note: 'Cơ sở bậc thang chuẩn' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Lấy cơ sở từ dòng của E vừa gọn (nhiều số 0) vừa không bao giờ lo chọn nhầm cặp phụ thuộc!',
                whyThisStep: 'Hoàn tất bài toán.',
                pitfallToAvoid: 'Nếu đề yêu cầu khắt khe "trích ra một cơ sở TỪ HỆ VECTOR ĐÃ CHO {u_1, u_2, u_3}" thì mới phải quay lại chọn {u_1, u_2}; còn hỏi "tìm một cơ sở của U" thì lấy dòng của E là chuẩn mực nhất!'
              }
            }
          ]
        },
        {
          id: 'tcc1-ch4-ex-grassmann-sum-intersection',
          difficulty: 'kho',
          title: 'Tìm số chiều và cơ sở của Tổng U + W và Giao U ∩ W bằng Công thức Grassmann',
          problemStatement: tex`Trong không gian $\mathbb{R}^4$, cho hai không gian vector con $U = \operatorname{span}\{u_1 = (1, 1, 0, -1),\; u_2 = (0, 1, 1, 1)\}$ và $W = \operatorname{span}\{w_1 = (1, 2, 1, 0),\; w_2 = (1, 0, -1, -2),\; w_3 = (0, 1, 0, 1)\}$. Hãy tìm $\dim U$, $\dim W$, $\dim(U + W)$ và áp dụng công thức Grassmann để tính số chiều của không gian giao $\dim(U \cap W)$ cũng như xét xem tổng $U + W$ có phải là tổng trực tiếp hay không.`,
          problemLatex: tex`U = \operatorname{span}\{u_1, u_2\}, \quad W = \operatorname{span}\{w_1, w_2, w_3\} \le \mathbb{R}^4, \quad \text{tìm } \dim(U+W),\; \dim(U \cap W)`,
          goalSummary: 'Tính riêng dim(U) và dim(W) qua hạng hệ sinh, gộp tất cả các vector cơ sở của U và W vào một ma trận để tìm dim(U + W), sau đó dùng công thức chiều Grassmann suy ra ngay dim(U ∩ W) và kiểm tra điều kiện tổng trực tiếp.',
          finalAnswerLatex: tex`\dim U = 2,\;\; \dim W = 2,\;\; \dim(U + W) = 3,\;\; \dim(U \cap W) = 1 \implies \text{Không phải tổng trực tiếp}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Tìm số chiều và cơ sở của không gian con thứ nhất U',
              actionTag: 'Tính dim(U)',
              latex: tex`A_U = \begin{pmatrix} \hlA{1} & 1 & 0 & -1 \\ 0 & \hlA{1} & 1 & 1 \end{pmatrix} \implies \operatorname{rank}(A_U) = \hlR{2} \implies \hlR{\dim U = 2}`,
              transitionLabel: 'Đề bài xuất phát: ma trận dòng của U đã ở sẵn dạng bậc thang!',
              explanation: tex`Xếp $u_1, u_2$ thành $2$ dòng của $A_U$, ta thấy $A_U$ đã ở dạng bậc thang sẵn với $2$ chốt ở cột 1 và cột 2! Vậy $\{u_1, u_2\}$ độc lập tuyến tính và $\dim U = 2$.`,
              narrationText: 'Xét không gian con U: xếp u 1 và u 2 thành hai dòng, ta thấy ma trận đã ở sẵn dạng bậc thang với hai dòng khác 0. Vậy u 1, u 2 độc lập tuyến tính và số chiều của U bằng 2.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch4-basis-dimension-coords',
                  role: 'prerequisite',
                  whyUsed: 'Tính dim(U) bằng số dòng khác 0 của ma trận bậc thang A_U.',
                  mappings: [
                    { symbolLatex: tex`\dim U`, expressionLatex: tex`2`, note: 'Cơ sở của U là {u_1, u_2}' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Hai vector không tỷ lệ với nhau luôn độc lập tuyến tính (hạng = 2).',
                whyThisStep: 'Có được số hạng đầu tiên dim(U) = 2 trong công thức Grassmann.',
                pitfallToAvoid: 'Đừng mặc định số chiều luôn bằng số vector đề cho — ở W có 3 vector sinh nhưng chưa chắc dim(W) = 3 đâu!'
              }
            },
            {
              stepIndex: 2,
              title: 'Đưa hệ sinh của W về dạng bậc thang để tìm chính xác dim(W)',
              actionTag: 'Khử dòng A_W',
              latex: tex`A_W = \begin{pmatrix} \hlA{1} & 2 & 1 & 0 \\ \hlT{1} & 0 & -1 & -2 \\ 0 & 1 & 0 & 1 \end{pmatrix} \xrightarrow{d_2 \leftarrow d_2 - d_1} \begin{pmatrix} 1 & 2 & 1 & 0 \\ \hlR{0} & \hlR{-2} & \hlR{-2} & \hlR{-2} \\ 0 & 1 & 0 & 1 \end{pmatrix}`,
              transitionLabel: 'Lấy dòng 2 trừ dòng 1 trong ma trận các vector sinh của W',
              explanation: tex`Xếp $w_1, w_2, w_3$ thành $3$ dòng của $A_W$. Thực hiện $d_2 \leftarrow d_2 - d_1$ được $(0,\; -2,\; -2,\; -2)$.`,
              narrationText: 'Xét không gian con W có 3 vector sinh. Xếp chúng thành 3 dòng rồi lấy dòng 2 trừ dòng 1, ta được dòng 2 mới là 0, âm 2, âm 2, âm 2.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-matrix-rank',
                  role: 'prerequisite',
                  whyUsed: 'Khử cột 1 của ma trận hệ sinh A_W.',
                  mappings: [
                    { symbolLatex: tex`d_2'`, expressionLatex: tex`(0, -2, -2, -2)`, note: 'Chia hết cho -2' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Phải kiểm tra xem 3 vector của W có độc lập hay có vector dư thừa.',
                whyThisStep: 'Nếu vội phán dim(W) = 3 mà không khử bậc thang là hỏng toàn bộ công thức Grassmann!',
                pitfallToAvoid: '-1 - 1 = -2 và -2 - 0 = -2.'
              }
            },
            {
              stepIndex: 3,
              title: 'Hoàn tất dạng bậc thang của A_W để xác định dim(W) và cơ sở gọn của W',
              actionTag: 'Chốt dim(W)',
              latex: tex`\xrightarrow{d_2 \leftarrow -\frac{1}{2}d_2} \begin{pmatrix} 1 & 2 & 1 & 0 \\ 0 & \hlA{1} & 1 & 1 \\ 0 & \hlT{1} & 0 & 1 \end{pmatrix} \xrightarrow{d_3 \leftarrow d_3 - d_2} \begin{pmatrix} \hlA{1} & 2 & 1 & 0 \\ 0 & \hlA{1} & 1 & 1 \\ 0 & \hlR{0} & \hlA{-1} & \hlR{0} \end{pmatrix} \implies \hlR{\dim W = 3}`,
              transitionLabel: 'Chia dòng 2 cho -2 rồi lấy dòng 3 trừ dòng 2 => cả 3 dòng đều khác 0!',
              explanation: tex`Chia dòng 2 cho $-2$ được $(0, 1, 1, 1)$, rồi lấy dòng 3 trừ dòng 2 được $(0, 0, -1, 0) \neq 0$ (nhân $-1$ chính là $(0, 0, 1, 0)$). Cả $3$ dòng bậc thang đều khác $0$, vậy $\dim W = 3$ và cơ sở siêu gọn của $W$ là $\{(1,2,1,0),\; (0,1,1,1),\; (0,0,1,0)\}$!`,
              narrationText: 'Chia dòng 2 cho âm 2 được 0, 1, 1, 1, sau đó lấy dòng 3 trừ dòng 2 được 0, 0, âm 1, 0. Cả 3 dòng của ma trận bậc thang đều khác 0 nên số chiều của W bằng 3.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch2-matrix-rank',
                  role: 'prerequisite',
                  whyUsed: 'Đếm số dòng khác 0 suy ra dim(W) = rank(A_W) = 3.',
                  mappings: [
                    { symbolLatex: tex`\dim W`, expressionLatex: tex`3`, note: '3 chốt ở cột 1, 2, 3' },
                    { symbolLatex: tex`B_W`, expressionLatex: tex`\{(1,2,1,0),\; (0,1,1,1),\; (0,0,1,0)\}`, note: 'Cơ sở bậc thang của W' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Phát hiện vàng: vector thứ hai trong cơ sở của W là (0, 1, 1, 1) TRÙNG HỆT với u_2 = (0, 1, 1, 1) của U!',
                whyThisStep: 'Tìm đúng dim(W) = 3 và có bộ cơ sở gọn nhất của W để ghép với U.',
                pitfallToAvoid: '0 - 1 = -1 ở cột 3 dòng 3 nên dòng 3 vẫn khác 0 (chốt thứ 3 bằng -1 != 0).'
              }
            },
            {
              stepIndex: 4,
              title: 'Gộp cơ sở của U và cơ sở bậc thang của W để tìm không gian tổng U + W',
              actionTag: 'Lập ma trận U + W',
              latex: tex`A_{U+W} = \begin{pmatrix}
\hlA{1} & 1 & 0 & -1 \\
0 & \hlA{1} & 1 & 1 \\
\hlT{1} & 2 & 1 & 0 \\
0 & \hlT{1} & 1 & 1 \\
0 & 0 & \hlA{1} & 0
\end{pmatrix}`,
              transitionLabel: 'Gộp 2 vector cơ sở của U và 3 vector cơ sở bậc thang của W thành ma trận 5x4',
              explanation: tex`Không gian tổng $U + W$ được sinh bởi hợp của cơ sở $U$ và cơ sở $W$. Thay vì bê 3 vector gốc của $W$, ta dùng luôn 3 vector cơ sở bậc thang của $W$ vừa tìm được ở Bước 3 làm phép khử nhẹ như lông hồng!`,
              narrationText: 'Để tìm số chiều của không gian tổng U cộng W, ta xếp gộp 2 vector cơ sở của U và 3 vector cơ sở bậc thang của W vào chung một ma trận 5 dòng 4 cột.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch4-subspaces-grassmann',
                  role: 'primary',
                  whyUsed: 'Tính chất U + W = span(B_U ∪ B_W).',
                  mappings: [
                    { symbolLatex: tex`U + W`, expressionLatex: tex`\text{Không gian dòng của } A_{U+W}`, note: 'Nằm trong R^4 nên dim <= 4' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Dòng 4 trùng hệt dòng 2 là (0, 1, 1, 1); và dòng 3 bằng đúng dòng 1 cộng dòng 2!',
                whyThisStep: 'Tìm hạng của hệ gộp chính là dim(U + W).',
                pitfallToAvoid: 'Được phép thay hệ sinh của W bằng cơ sở bậc thang của W vì chúng sinh ra cùng một không gian W!'
              }
            },
            {
              stepIndex: 5,
              title: 'Khử các dòng phụ thuộc của A_{U+W} để tìm dim(U + W)',
              actionTag: 'Tính dim(U + W)',
              latex: tex`\xrightarrow{\substack{d_3 \leftarrow d_3 - d_1 - d_2 \\ d_4 \leftarrow d_4 - d_2}} \begin{pmatrix}
\hlA{1} & 1 & 0 & -1 \\
0 & \hlA{1} & 1 & 1 \\
\hlC{0} & \hlC{0} & \hlC{0} & \hlC{0} \\
\hlC{0} & \hlC{0} & \hlC{0} & \hlC{0} \\
0 & 0 & \hlA{1} & 0
\end{pmatrix} \implies \operatorname{rank}(A_{U+W}) = \hlR{3} \implies \hlR{\dim(U + W) = 3}`,
              transitionLabel: 'Dòng 3 = Dòng 1 + Dòng 2 và Dòng 4 = Dòng 2 đều triệt tiêu sạch về 0!',
              explanation: tex`Ta thấy dòng 3 là $(1, 2, 1, 0) = (1, 1, 0, -1) + (0, 1, 1, 1) = d_1 + d_2$ nên $d_3 - d_1 - d_2 = (0,0,0,0)$; dòng 4 trừ dòng 2 cũng ra $(0,0,0,0)$. Đẩy hai dòng $0$ xuống đáy, còn đúng $3$ dòng bậc thang khác $0$ (chốt ở cột 1, 2, 3), suy ra $\dim(U + W) = 3$! (Chứng tỏ thực chất $U \subset W$ nên $U + W = W$!).`,
              narrationText: 'Thực hiện khử dòng: dòng 3 bằng tổng dòng 1 cộng dòng 2 nên triệt tiêu về 0; dòng 4 bằng dòng 2 cũng triệt tiêu về 0. Xếp lại còn đúng 3 dòng bậc thang khác 0, suy ra số chiều của tổng U cộng W bằng 3.',
              durationMs: 5000,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch4-subspaces-grassmann',
                  role: 'primary',
                  whyUsed: 'Tính dim(U + W) bằng hạng của hệ vector gộp.',
                  mappings: [
                    { symbolLatex: tex`\dim(U + W)`, expressionLatex: tex`3`, note: 'Cơ sở {(1,1,0,-1), (0,1,1,1), (0,0,1,0)}' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Cả hai vector sinh của U đều biểu diễn được qua W, tức U nằm lọt hoàn toàn trong W!',
                whyThisStep: 'Có đủ bộ ba số dim(U) = 2, dim(W) = 3, dim(U + W) = 3 để lắp vào Grassmann.',
                pitfallToAvoid: 'Nhớ kiểm tra 3 dòng còn lại đã đúng bậc thang (cột chốt 1 < 2 < 3) nên chắc chắn độc lập tuyến tính.'
              }
            },
            {
              stepIndex: 6,
              title: 'Áp dụng Công thức chiều Grassmann tính dim(U ∩ W) và kiểm tra Tổng trực tiếp',
              actionTag: 'Áp dụng Grassmann',
              latex: tex`\begin{aligned}
&\dim(U \cap W) = \dim U + \dim W - \dim(U + W) = \hlA{2} + \hlA{3} - \hlA{3} = \hlR{2} \\
&\text{Vì } \dim(U \cap W) = 2 \neq 0 \implies U \cap W \neq \{\vec{0}\} \implies \hlR{\text{KHÔNG phải tổng trực tiếp}}
\end{aligned}`,
              transitionLabel: 'Rút dim(U ∩ W) = dim U + dim W - dim(U + W) từ công thức Grassmann',
              explanation: tex`Từ công thức Grassmann $\dim(U + W) = \dim U + \dim W - \dim(U \cap W)$, chuyển vế suy ra $\dim(U \cap W) = 2 + 3 - 3 = 2$ (thậm chí vì $U \subset W$ và $\dim U = 2$ nên $U \cap W = U$). Do $\dim(U \cap W) = 2 > 0$ ($U \cap W \neq \{\vec{0}\}$), tổng $U + W$ **không phải là tổng trực tiếp**!`,
              narrationText: 'Cuối cùng, áp dụng công thức chiều Grassmann: số chiều của giao U và W bằng chiều của U cộng chiều của W trừ đi chiều của tổng U cộng W, tức là 2 cộng 3 trừ 3 bằng 2. Vì số chiều của giao bằng 2 khác 0, giao chứa nhiều vector khác vector không, nên tổng U cộng W không phải là tổng trực tiếp.',
              durationMs: 5200,
              formulaRefs: [
                {
                  formulaId: 'tcc1-ch4-subspaces-grassmann',
                  role: 'primary',
                  whyUsed: 'Công thức chiều Grassmann và tiêu chuẩn tổng trực tiếp dim(U ∩ W) = 0.',
                  mappings: [
                    { symbolLatex: tex`\dim U, \dim W, \dim(U+W)`, expressionLatex: tex`2,\;\; 3,\;\; 3`, note: 'dim(U ∩ W) = 2 + 3 - 3 = 2' },
                    { symbolLatex: tex`U \oplus W`, expressionLatex: tex`\text{Sai vì } \dim(U \cap W) = 2 \neq 0`, note: 'Giao khác {0}' }
                  ]
                },
                {
                  formulaId: 'pre-alg-transpose',
                  role: 'prerequisite',
                  whyUsed: 'Chuyển vế rút dim(U ∩ W) = dim U + dim W - dim(U + W).',
                  mappings: [
                    { symbolLatex: tex`\dim(U \cap W)`, expressionLatex: tex`\dim U + \dim W - \dim(U + W)`, note: 'Công thức đảo chiều Grassmann' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: 'Tổng trực tiếp <=> U ∩ W = {0} <=> dim(U ∩ W) = 0.',
                whyThisStep: 'Tìm được ngay số chiều của giao mà không tốn một dòng giải hệ phương trình giao nào!',
                pitfallToAvoid: 'Chú ý: U ∩ W = {vector 0} tương ứng dim(U ∩ W) = 0 (chứ không phải dim = 1!).'
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc1-ch4-q1-subspace-test',
          question: tex`Tập hợp con nào dưới đây của không gian $\mathbb{R}^3$ LÀ một **không gian vector con** của $\mathbb{R}^3$?`,
          options: [
            tex`W_1 = \{(x, y, z) \in \mathbb{R}^3 \mid x + 2y - 3z = 1\}`,
            tex`W_2 = \{(x, y, z) \in \mathbb{R}^3 \mid x^2 + y^2 + z^2 = 0\}? \;\text{Khoan: so sánh với } W_3 = \{(x, y, z) \in \mathbb{R}^3 \mid 2x - y + 4z = 0\}`,
            tex`W_3 = \{(x, y, z) \in \mathbb{R}^3 \mid x \ge 0,\; y \ge 0,\; z \ge 0\}`,
            tex`W_4 = \{(x, y, z) \in \mathbb{R}^3 \mid xy = 0\}`
          ],
          correctIndex: 1,
          explanation: tex`Để rõ ràng không gây nhầm lẫn: $W_1$ bị loại ngay vì không chứa gốc $(0,0,0)$; $W_3$ bị loại vì lấy $(-1) \cdot (1, 1, 1) = (-1, -1, -1) \notin W_3$ (không đóng kín với nhân số âm); $W_4$ bị loại vì $(1,0,0) \in W_4$ và $(0,1,0) \in W_4$ nhưng tổng $(1,1,0)$ có $1\cdot 1 = 1 \neq 0 \notin W_4$. Còn mặt phẳng đi qua gốc tọa độ $2x - y + 4z = 0$ (và cả tập tầm thường $\{(0,0,0)\}$) là không gian nghiệm của phương trình tuyến tính thuần nhất nên chắc chắn là không gian vector con!`
        },
        {
          id: 'tcc1-ch4-q2-grassmann-calc',
          question: tex`Trong không gian vector $\mathbb{R}^5$, cho hai không gian con $U$ và $W$ có $\dim U = 3$, $\dim W = 4$ và $U + W = \mathbb{R}^5$. Theo công thức chiều Grassmann, số chiều của không gian giao $\dim(U \cap W)$ bằng:`,
          options: [
            tex`0`,
            tex`1`,
            tex`2`,
            tex`3`
          ],
          correctIndex: 2,
          explanation: tex`Ta có $U + W = \mathbb{R}^5 \implies \dim(U + W) = \dim \mathbb{R}^5 = 5$. Áp dụng công thức Grassmann: $\dim(U \cap W) = \dim U + \dim W - \dim(U + W) = 3 + 4 - 5 = 2$.`
        }
      ]
    }
  ];

  if (typeof window !== 'undefined' && window.MathRegistry) {
    window.MathRegistry.registerFormulas(FORMULAS);
  }
})();
