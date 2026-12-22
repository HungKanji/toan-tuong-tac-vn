(function () {
  'use strict';
  const tex = String.raw;

  const FORMULAS = [
    // =========================================================================
    // 1. ĐẠO HÀM RIÊNG CẤP 1, CẤP CAO & ĐỊNH LÝ SCHWARZ
    // =========================================================================
    {
      id: 'tcc2-ch2-partial-derivatives-schwarz',
      kind: 'main',
      courseId: 'tcc2',
      chapterId: 'tcc2-ch2-partial-derivatives',
      order: 1,
      title: 'Đạo hàm riêng cấp 1, Đạo hàm riêng cấp cao và Định lý Schwarz',
      shortTitle: 'Đạo hàm riêng & Định lý Schwarz',
      universityTopic: 'Giải tích nhiều biến — Đạo hàm riêng cấp 1, cấp cao & hỗn hợp',
      level: 'co-ban',
      formulaLatex: tex`f'_x = \frac{\partial f}{\partial x} = \lim_{\Delta x \to 0} \frac{f(x+\Delta x, y) - f(x, y)}{\Delta x}; \qquad \text{Schwarz: } f''_{xy}(x, y) = f''_{yx}(x, y)`,
      conditionsLatex: tex`\text{Định lý Schwarz áp dụng khi } f''_{xy} \text{ và } f''_{yx} \text{ tồn tại và liên tục trong lân cận điểm xét}`,
      plainLanguage: tex`Bí quyết số 1 của đạo hàm riêng cực kỳ đơn giản: Đạo hàm theo biến nào thì CHỈ coi chữ đó là biến, còn TẤT CẢ các chữ khác đóng băng thành hằng số (như số $2$, số $5$)! Ví dụ khi tính $f'_x$, chữ $y$ hay $\sin y$ hay $e^{y^2}$ đều chỉ là con số đứng im: đứng một mình thì đạo hàm bằng $0$, đứng nhân với $x$ thì giữ nguyên hệ số. Còn Định lý Schwarz thưởng cho bạn đặc quyền: với mọi hàm sơ cấp thông thường, đạo hàm hỗn hợp theo $x$ trước rồi $y$ sau bằng y hệt đạo hàm theo $y$ trước rồi $x$ sau ($f''_{xy} = f''_{yx}$)!`,
      miniExampleLatex: tex`f(x,y) = x^3 y^2 + \sin y \implies f'_x = 3x^2 y^2 + 0 = 3x^2 y^2, \quad f'_y = 2x^3 y + \cos y, \quad f''_{xy} = 6x^2 y`,
      miniExampleNote: tex`Khi lấy $f'_x$, $y^2$ là hệ số nhân giữ nguyên, còn $\sin y$ là hằng số đứng riêng nên đạo hàm theo $x$ bằng $0$.`,
      variants: [
        {
          title: 'Bốn đạo hàm riêng cấp hai của hàm hai biến z = f(x, y)',
          latex: tex`f''_{xx} = \frac{\partial^2 f}{\partial x^2} = (f'_x)'_x, \quad f''_{xy} = \frac{\partial^2 f}{\partial y \partial x} = (f'_x)'_y, \quad f''_{yx} = (f'_y)'_x, \quad f''_{yy} = \frac{\partial^2 f}{\partial y^2} = (f'_y)'_y`,
          note: tex`Ký hiệu $f''_{xy}$ nghĩa là lấy đạo hàm theo $x$ trước rồi lấy đạo hàm kết quả đó theo $y$ sau.`
        },
        {
          title: 'Đạo hàm riêng của hàm mũ - lũy thừa u(x,y) = x^y',
          latex: tex`(x^y)'_x = y \cdot x^{y - 1} \text{ (hàm lũy thừa)}, \qquad (x^y)'_y = x^y \ln x \text{ (hàm mũ, } x > 0\text{)}`,
          note: tex`Cực kỳ hay thi! Khi lấy theo $x$ thì $y$ cố định nên $x^y$ là dạng $x^\alpha$; khi lấy theo $y$ thì $x$ cố định nên $x^y$ là dạng $a^y$!`
        },
        {
          title: 'Tính đạo hàm riêng cấp 1 tại điểm ghép (0, 0) bằng định nghĩa',
          latex: tex`f'_x(0, 0) = \lim_{\Delta x \to 0} \frac{f(\Delta x, 0) - f(0, 0)}{\Delta x}, \qquad f'_y(0, 0) = \lim_{\Delta y \to 0} \frac{f(0, \Delta y) - f(0, 0)}{\Delta y}`,
          note: tex`Với hàm rẽ 2 nhánh tại $(0,0)$, tuyệt đối KHÔNG đạo hàm công thức nhánh trên rồi thay $(0,0)$, mà bắt buộc phải dùng công thức giới hạn định nghĩa này!`
        }
      ],
      patternRecognition: [
        tex`Đề bài yêu cầu tính các đạo hàm riêng cấp 1 ($z'_x, z'_y$) và cấp 2 ($z''_{xx}, z''_{xy}, z''_{yy}$) của hàm hai hoặc ba biến.`,
        tex`Bài toán chứng minh đẳng thức đạo hàm riêng (ví dụ chứng minh hàm thỏa phương trình Laplace $u''_{xx} + u''_{yy} = 0$).`,
        tex`Biểu thức bất đối xứng mà tính $f''_{xy}$ theo một chiều rất dài nhưng đảo chiều tính $f''_{yx}$ nhờ Định lý Schwarz lại ra trong 1 dòng!`
      ],
      patternKeywords: [
        'dao ham rieng',
        'dao ham rieng cap 2',
        'dinh ly Schwarz',
        'dao ham hon hop',
        'f_xy = f_yx',
        'coi bien con lai la hang so'
      ],
      examTips: [
        tex`Mẹo dùng Định lý Schwarz tiết kiệm 5 phút phòng thi: Ví dụ cho $f(x,y) = x y^2 + e^{\sin(y^3 + \ln(y^2+1))}$, nếu đề bắt tính $f''_{yx}$: đừng dại đạo hàm cụm mũ khủng khiếp kia theo $y$ trước! Hãy tính $f''_{xy}$: lấy $f'_x = y^2 + 0 = y^2$ (cụm mũ toàn chữ $y$ biến mất sạch!), rồi $(y^2)'_y = 2y$. Xong trong 5 giây!`,
        tex`Nếu đề chỉ bắt tính giá trị số $f'_x(1, 2)$, bạn có thể thay luôn hằng số $y = 2$ vào hàm $g(x) = f(x, 2)$ ngay từ đầu rồi đạo hàm hàm một biến $g'(1)$ — vừa nhanh vừa không thể nhầm chữ $x, y$!`
      ],
      classicMistakes: [
        tex`Quên rằng cụm chỉ chứa biến kia có đạo hàm bằng $0$: ví dụ với $f(x,y) = x^2 + y^3$, khi tính $f'_x$ lại viết $2x + y^3$ hoặc $2x + 3y^2$ thay vì $2x + 0 = 2x$!`,
        tex`Nhầm lẫn bản chất của $z = x^y$: dùng cùng một công thức lũy thừa cho cả hai biến, viết $(x^y)'_y = x \cdot y^{x-1}$ (sai nặng, đúng phải là $x^y \ln x$).`
      ],
      prerequisiteIds: [
        'pre-deriv-rules',
        'pre-deriv-chain-basic',
        'pre-deriv-power-rad',
        'pre-deriv-exp-log',
        'pre-deriv-trig-inv-hyp'
      ],
      relatedFormulaIds: [
        'tcc2-ch2-total-differential-approx',
        'tcc2-ch3-free-extrema-hessian'
      ],
      workedExamples: [
        {
          id: 'tcc2-ch2-ex-partial-01',
          difficulty: 'de',
          title: 'Tính trọn bộ đạo hàm riêng cấp 1, cấp 2 và kiểm chứng Định lý Schwarz',
          problemStatement: 'Tính tất cả các đạo hàm riêng cấp 1 và cấp 2 (đồng thời kiểm chứng Định lý Schwarz) của hàm số:',
          problemLatex: tex`f(x, y) = x^3 y^2 - 4x e^{2y} + y^5`,
          goalSummary: 'Lần lượt cố định từng biến là hằng số để tính f_x, f_y, sau đó đạo hàm tiếp để tìm f_xx, f_yy và kiểm tra f_xy = f_yx.',
          finalAnswerLatex: tex`f'_x = 3x^2 y^2 - 4e^{2y},\; f'_y = 2x^3 y - 8xe^{2y} + 5y^4;\quad f''_{xx} = 6xy^2,\; f''_{xy} = f''_{yx} = 6x^2 y - 8e^{2y},\; f''_{yy} = 2x^3 - 16xe^{2y} + 20y^3`,
          steps: [
            {
              stepIndex: 1,
              title: 'Đóng băng biến y là hằng số để chuẩn bị tính đạo hàm riêng f\'_x',
              actionTag: 'Cố định y là hằng số',
              latex: tex`f'_x = \frac{\partial}{\partial x}\Big(\hlA{y^2} \cdot \hlT{x^3} - \hlA{4e^{2y}} \cdot \hlT{x} + \hlA{y^5}\Big)`,
              transitionLabel: 'Đề bài xuất phát (xét theo biến x)',
              explanation: tex`Để tính $f'_x$, ta coi $y$ là hằng số. Khi đó $y^2$ chỉ là hệ số đứng trước $x^3$, $4e^{2y}$ chỉ là hệ số đứng trước $x$, còn $y^5$ hoàn toàn không chứa $x$ nên là một hằng số tự do đứng lẻ loi.`,
              narrationText: 'Bước một, để tính đạo hàm riêng theo x, ta coi y là hằng số. Khi đó y bình và 4 e mũ 2 y chỉ là các hệ số nhân đi kèm biến x, còn y mũ 5 là hằng số đứng riêng.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch2-partial-derivatives-schwarz',
                  role: 'primary',
                  whyUsed: 'Quy tắc đạo hàm riêng theo x: giữ cố định biến y như hằng số.',
                  mappings: [
                    { symbolLatex: tex`f(x, y)`, expressionLatex: tex`x^3 y^2 - 4x e^{2y} + y^5`, note: 'Coi x là biến duy nhất' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tách rõ màu sắc: đâu là chữ $x$ (biến động), đâu là cụm chỉ chứa $y$ (đóng băng).`,
                whyThisStep: tex`Hình dung $y$ như con số $3$ giúp người mới học không bao giờ đạo hàm nhầm sang chữ $y$.`,
                pitfallToAvoid: tex`Nhìn thấy $y^5$ đừng quen tay hạ mũ thành $5y^4$ khi đang đạo hàm theo $x$!`
              }
            },
            {
              stepIndex: 2,
              title: 'Thực hiện đạo hàm từng hạng tử theo biến x tìm f\'_x',
              actionTag: 'Tính f\'_x',
              latex: tex`f'_x = y^2 \cdot (\hlR{3x^2}) - 4e^{2y} \cdot (\hlR{1}) + \hlC{0} = \hlR{3x^2 y^2 - 4e^{2y}}`,
              transitionLabel: '(x³)\' = 3x², (x)\' = 1, (hằng số y⁵)\' = 0',
              explanation: tex`Áp dụng bảng đạo hàm theo $x$: $(x^3)'_x = 3x^2$ (nhân hệ số $y^2$ thành $3x^2 y^2$); $(x)'_x = 1$ (nhân hệ số $-4e^{2y}$ thành $-4e^{2y}$); và hằng số $(y^5)'_x = 0$. Vậy $f'_x = 3x^2 y^2 - 4e^{2y}$.`,
              narrationText: 'Bước hai, đạo hàm x mũ 3 được 3 x bình, đạo hàm x được 1, và đạo hàm hằng số y mũ 5 theo x bằng 0. Thu gọn ta được f phẩy x bằng 3 x bình nhân y bình trừ 4 e mũ 2 y.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-power-rad',
                  role: 'prerequisite',
                  whyUsed: 'Đạo hàm hàm lũy thừa (x^3)\' = 3x^2 và (x)\' = 1.',
                  mappings: [
                    { symbolLatex: tex`(x^\alpha)'`, expressionLatex: tex`(x^3)' = 3x^2`, note: 'Với α = 3' }
                  ]
                },
                {
                  formulaId: 'pre-deriv-rules',
                  role: 'prerequisite',
                  whyUsed: 'Đạo hàm của hằng số (y^5) bằng 0 và hằng số nhân đưa ra ngoài dấu đạo hàm.',
                  mappings: [
                    { symbolLatex: tex`(c \cdot u)'`, expressionLatex: tex`y^2 (x^3)'_x = 3x^2 y^2`, note: 'c = y^2 là hằng số theo x' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hạng tử $+y^5$ biến mất thành $0$.`,
                whyThisStep: tex`Hoàn tất đạo hàm riêng cấp 1 thứ nhất $f'_x$.`,
                pitfallToAvoid: tex`Với $-4x e^{2y}$, sau khi $(x)'_x = 1$ thì vẫn phải giữ nguyên hệ số $-4e^{2y}$, đừng cho nó bằng $0$!`
              }
            },
            {
              stepIndex: 3,
              title: 'Đóng băng biến x là hằng số để tính đạo hàm riêng f\'_y',
              actionTag: 'Tính f\'_y',
              latex: tex`f'_y = \hlA{x^3} \cdot (\hlT{y^2})'_y - \hlA{4x} \cdot (\hlT{e^{2y}})'_y + (\hlT{y^5})'_y = x^3(\hlR{2y}) - 4x(\hlR{2e^{2y}}) + \hlR{5y^4} = \hlR{2x^3 y - 8xe^{2y} + 5y^4}`,
              transitionLabel: 'Cố định x, đạo hàm theo biến y',
              explanation: tex`Đổi vai: giữ $x$ cố định, lấy đạo hàm theo $y$. Ta có $(y^2)'_y = 2y$; đạo hàm hàm hợp $(e^{2y})'_y = (2y)'_y e^{2y} = 2e^{2y}$ nhân với $-4x$ thành $-8xe^{2y}$; và $(y^5)'_y = 5y^4$.`,
              narrationText: 'Bước ba, cố định x làm hằng số để đạo hàm theo y. Đạo hàm y bình được 2 y, đạo hàm e mũ 2 y theo quy tắc hàm hợp được 2 e mũ 2 y nhân với âm 4 x thành âm 8 x e mũ 2 y, cộng với đạo hàm y mũ 5 là 5 y mũ 4.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-exp-log',
                  role: 'prerequisite',
                  whyUsed: 'Đạo hàm hàm mũ cơ số e kết hợp hàm hợp (e^{2y})\' = 2e^{2y}.',
                  mappings: [
                    { symbolLatex: tex`(e^u)'`, expressionLatex: tex`u' e^u = 2e^{2y}`, note: 'Với u = 2y có u\' = 2' }
                  ]
                },
                {
                  formulaId: 'tcc2-ch2-partial-derivatives-schwarz',
                  role: 'primary',
                  whyUsed: 'Tính đạo hàm riêng cấp 1 theo biến y.',
                  mappings: [
                    { symbolLatex: tex`f'_y`, expressionLatex: tex`2x^3 y - 8xe^{2y} + 5y^4`, note: 'Đạo hàm riêng theo y' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Số mũ của $e^{2y}$ là $2y$ chứ không phải $y$ đơn thuần.`,
                whyThisStep: tex`Nhớ nhân thêm đạo hàm mũ $(2y)'_y = 2$ nên hệ số $-4$ nhân $2$ thành $-8$.`,
                pitfallToAvoid: tex`Quên nhân $2$ từ $(e^{2y})'_y = 2e^{2y}$ sẽ làm toàn bộ các đạo hàm cấp 2 phía sau sai dây chuyền!`
              }
            },
            {
              stepIndex: 4,
              title: 'Tính đạo hàm riêng cấp hai thuần nhất theo x: f\'\'_{xx}',
              actionTag: 'Tính f\'\'_{xx}',
              latex: tex`f''_{xx} = (f'_x)'_x = \frac{\partial}{\partial x}\Big(\hlT{3x^2} y^2 - \hlT{4e^{2y}}\Big) = y^2(\hlR{6x}) - \hlC{0} = \hlR{6xy^2}`,
              transitionLabel: 'Đạo hàm tiếp f\'_x theo biến x',
              explanation: tex`Lấy biểu thức $f'_x = 3x^2 y^2 - 4e^{2y}$ ở Bước 2 đem đạo hàm một lần nữa theo biến $x$: $(3x^2)'_x = 6x$ nhân với hằng số $y^2$ được $6xy^2$; còn $-4e^{2y}$ không chứa $x$ nên đạo hàm theo $x$ bằng $0$.`,
              narrationText: 'Bước bốn, lấy kết quả f phẩy x đem đạo hàm tiếp theo biến x để tìm f hai phẩy x x. Cụm âm 4 e mũ 2 y không chứa x nên bằng 0, còn 3 x bình y bình đạo hàm theo x được 6 x y bình.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch2-partial-derivatives-schwarz',
                  role: 'primary',
                  whyUsed: 'Định nghĩa đạo hàm riêng cấp 2 thuần theo x: f\'\'_{xx} = (f\'_x)\'_x.',
                  mappings: [
                    { symbolLatex: tex`f'_x`, expressionLatex: tex`3x^2 y^2 - 4e^{2y}`, note: 'Biểu thức trung gian cấp 1' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Trong $f'_x$, hạng tử thứ hai $-4e^{2y}$ đã mất chữ $x$ rồi.`,
                whyThisStep: tex`Mỗi lần lấy thêm đạo hàm theo $x$, bậc của $x$ giảm đi $1$ đơn vị ($x^3 \to x^2 \to x^1$).`,
                pitfallToAvoid: tex`Đừng nhìn nhầm sang biểu thức $f(x,y)$ ban đầu; phải lấy từ $f'_x$ để đạo hàm tiếp!`
              }
            },
            {
              stepIndex: 5,
              title: 'Tính đạo hàm riêng hỗn hợp f\'\'_{xy} = (f\'_x)\'_y',
              actionTag: 'Tính đạo hàm hỗn hợp f\'\'_{xy}',
              latex: tex`f''_{xy} = (f'_x)'_y = \frac{\partial}{\partial y}\Big(3x^2 \hlT{y^2} - 4\hlT{e^{2y}}\Big) = 3x^2(\hlR{2y}) - 4(\hlR{2e^{2y}}) = \hlR{6x^2 y - 8e^{2y}}`,
              transitionLabel: 'Đạo hàm f\'_x theo biến y',
              explanation: tex`Vẫn xuất phát từ $f'_x = 3x^2 y^2 - 4e^{2y}$, nhưng lần này ta lấy đạo hàm theo biến $y$ (coi $3x^2$ là hằng số): $3x^2 \cdot (y^2)'_y = 6x^2 y$, và $-4(e^{2y})'_y = -8e^{2y}$.`,
              narrationText: 'Bước năm, lấy f phẩy x đem đạo hàm theo biến y để tìm f hai phẩy x y. Ta được 3 x bình nhân 2 y trừ đi 4 nhân 2 e mũ 2 y, thu gọn thành 6 x bình y trừ 8 e mũ 2 y.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch2-partial-derivatives-schwarz',
                  role: 'primary',
                  whyUsed: 'Tính đạo hàm hỗn hợp theo thứ tự x trước, y sau.',
                  mappings: [
                    { symbolLatex: tex`f''_{xy}`, expressionLatex: tex`(3x^2 y^2 - 4e^{2y})'_y = 6x^2 y - 8e^{2y}`, note: 'Đạo hàm hỗn hợp thứ nhất' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Chỉ số $xy$ đọc từ trái qua phải: đã lấy theo $x$ rồi, giờ lấy tiếp theo $y$.`,
                whyThisStep: tex`Chuẩn bị vế trái để đối chiếu kiểm chứng với $f''_{yx}$.`,
                pitfallToAvoid: tex`Lúc này đang đạo hàm theo $y$ nên $-4e^{2y}$ KHÔNG bằng $0$ nữa mà ra $-8e^{2y}$!`
              }
            },
            {
              stepIndex: 6,
              title: 'Tính f\'\'_{yx} = (f\'_y)\'_x và kiểm chứng Định lý Schwarz',
              actionTag: 'Kiểm chứng Schwarz',
              latex: tex`f''_{yx} = (f'_y)'_x = \frac{\partial}{\partial x}\Big(2y \cdot \hlT{x^3} - 8e^{2y} \cdot \hlT{x} + \hlT{5y^4}\Big) = \hlR{6x^2 y - 8e^{2y}} + \hlC{0} = \hlA{f''_{xy}}`,
              transitionLabel: 'Đạo hàm f\'_y theo x và đối chiếu f\'\'_{xy}',
              explanation: tex`Lấy $f'_y = 2x^3 y - 8xe^{2y} + 5y^4$ ở Bước 3 đem đạo hàm theo biến $x$: $2y(3x^2) - 8e^{2y}(1) + 0 = 6x^2 y - 8e^{2y}$. Kết quả trùng khớp 100% với $f''_{xy}$ ở Bước 5 — Định lý Schwarz được kiểm chứng và đồng thời xác nhận ta tính cả $f'_x, f'_y$ hoàn toàn không sai dấu nào!`,
              narrationText: 'Bước sáu, lấy f phẩy y đem đạo hàm theo biến x để tìm f hai phẩy y x. Cụm 5 y mũ 4 đạo hàm theo x bằng 0, phần còn lại ra đúng 6 x bình y trừ 8 e mũ 2 y, bằng hệt với f hai phẩy x y theo định lý Schwarz.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch2-partial-derivatives-schwarz',
                  role: 'primary',
                  whyUsed: 'Kiểm chứng Định lý Schwarz: f\'\'_{xy} = f\'\'_{yx} đối với hàm sơ cấp khả vi liên tục.',
                  mappings: [
                    { symbolLatex: tex`f''_{xy} = f''_{yx}`, expressionLatex: tex`6x^2 y - 8e^{2y}`, note: 'Hai chiều đạo hàm hỗn hợp bằng nhau' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$f''_{xy}$ và $f''_{yx}$ ra hai biểu thức giống nhau từng chữ từng dấu.`,
                whyThisStep: tex`Trong phòng thi, tính thử cả 2 chiều xem có bằng nhau không là "công cụ tự soát lỗi" xịn nhất cho $f'_x$ và $f'_y$!`,
                pitfallToAvoid: tex`Nếu thấy $f''_{xy} \neq f''_{yx}$ với hàm sơ cấp, chắc chắn bạn đã tính nhầm ở $f'_x$ hoặc $f'_y$, hãy rà lại ngay!`
              }
            },
            {
              stepIndex: 7,
              title: 'Tính nốt đạo hàm riêng cấp hai thuần nhất theo y: f\'\'_{yy}',
              actionTag: 'Tính f\'\'_{yy}',
              latex: tex`f''_{yy} = (f'_y)'_y = \frac{\partial}{\partial y}\Big(2x^3 \hlT{y} - 8x\hlT{e^{2y}} + 5\hlT{y^4}\Big) = \hlR{2x^3 - 16xe^{2y} + 20y^3}`,
              transitionLabel: 'Đạo hàm tiếp f\'_y theo biến y',
              explanation: tex`Cuối cùng, đạo hàm $f'_y = 2x^3 y - 8xe^{2y} + 5y^4$ thêm một lần nữa theo biến $y$: $(2x^3 y)'_y = 2x^3$; $(-8xe^{2y})'_y = -8x \cdot 2e^{2y} = -16xe^{2y}$; và $(5y^4)'_y = 20y^3$.`,
              narrationText: 'Bước bảy, lấy f phẩy y đạo hàm tiếp một lần nữa theo biến y để tìm f hai phẩy y y, ta thu được kết quả cuối cùng là 2 x mũ 3 trừ 16 x e mũ 2 y cộng 20 y mũ 3.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch2-partial-derivatives-schwarz',
                  role: 'primary',
                  whyUsed: 'Tính đạo hàm riêng cấp hai thuần theo y: f\'\'_{yy} = (f\'_y)\'_y.',
                  mappings: [
                    { symbolLatex: tex`f''_{yy}`, expressionLatex: tex`2x^3 - 16xe^{2y} + 20y^3`, note: 'Đạo hàm cấp 2 cuối cùng' }
                  ]
                },
                {
                  formulaId: 'pre-deriv-power-rad',
                  role: 'prerequisite',
                  whyUsed: 'Đạo hàm (5y^4)\' = 5 · 4y^3 = 20y^3 và (y)\' = 1.',
                  mappings: [
                    { symbolLatex: tex`(y^4)'`, expressionLatex: tex`4y^3`, note: 'Giảm số mũ từ 4 xuống 3' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cả 3 số hạng trong $f'_y$ đều chứa biến $y$ nên không số hạng nào bị triệt tiêu.`,
                whyThisStep: tex`Hoàn thiện đủ bộ 4 đạo hàm riêng cấp 2 (chính là 4 phần tử của ma trận Hessian ở Chương 3!).`,
                pitfallToAvoid: tex`Chú ý $-8x(e^{2y})'_y$ nhân thêm một số $2$ nữa thành $-16xe^{2y}$.`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc2-ch2-q-partial-01',
          question: tex`Cho hàm số hai biến $z = x^y$ trên miền $x > 0$. Cặp đạo hàm riêng cấp một $(z'_x, z'_y)$ nào sau đây là ĐÚNG?`,
          options: [
            tex`$z'_x = y x^{y-1}$ và $z'_y = x^y \ln x$`,
            tex`$z'_x = y x^{y-1}$ và $z'_y = x y^{x-1}$`,
            tex`$z'_x = x^y \ln y$ và $z'_y = x^y \ln x$`,
            tex`$z'_x = y x^{y-1}$ và $z'_y = x^y \ln y$`
          ],
          correctIndex: 0,
          explanation: tex`Khi tính $z'_x$, coi $y$ là số mũ hằng số nên $(x^y)'_x = y x^{y-1}$ (hàm lũy thừa). Khi tính $z'_y$, coi $x > 0$ là cơ số hằng số nên $(x^y)'_y = x^y \ln x$ (hàm mũ $a^y$).`
        },
        {
          id: 'tcc2-ch2-q-partial-02',
          question: tex`Áp dụng Định lý Schwarz, hãy tính nhanh đạo hàm riêng hỗn hợp $f''_{yx}(x, y)$ của hàm số $f(x, y) = x^2 y^3 + \ln(y^4 + \cos^2 y + 5)$.`,
          options: [
            tex`$2x y^3$`,
            tex`$6x y^2$`,
            tex`$6x y^2 + \frac{4y^3 - \sin 2y}{y^4 + \cos^2 y + 5}$`,
            tex`$3x^2 y^2$`
          ],
          correctIndex: 1,
          explanation: tex`Nhờ Định lý Schwarz, $f''_{yx} = f''_{xy} = (f'_x)'_y$. Lấy đạo hàm theo $x$ trước thì toàn bộ cụm $\ln(\dots)$ chỉ chứa $y$ biến mất thành $0$, nên $f'_x = 2x y^3$. Lấy tiếp đạo hàm theo $y$ được $f''_{xy} = 2x \cdot 3y^2 = 6xy^2$.`
        }
      ]
    },

    // =========================================================================
    // 2. VI PHÂN TOÀN PHẦN CẤP 1, CẤP CAO & ỨNG DỤNG TÍNH GẦN ĐÚNG
    // =========================================================================
    {
      id: 'tcc2-ch2-total-differential-approx',
      kind: 'main',
      courseId: 'tcc2',
      chapterId: 'tcc2-ch2-partial-derivatives',
      order: 2,
      title: 'Vi phân toàn phần cấp 1, cấp cao và Ứng dụng tính gần đúng',
      shortTitle: 'Vi phân toàn phần & Tính gần đúng',
      universityTopic: 'Giải tích nhiều biến — Vi phân toàn phần & Xấp xỉ tuyến tính',
      level: 'co-ban',
      formulaLatex: tex`dz = f'_x(x,y)\,dx + f'_y(x,y)\,dy; \qquad f(x_0 + \Delta x, y_0 + \Delta y) \approx f(x_0, y_0) + f'_x(x_0, y_0)\Delta x + f'_y(x_0, y_0)\Delta y`,
      conditionsLatex: tex`f(x,y) \text{ khả vi tại } (x_0, y_0) \text{ (điều kiện đủ: } f'_x, f'_y \text{ liên tục quanh } (x_0, y_0)\text{)}; \quad |\Delta x|, |\Delta y| \text{ đủ nhỏ}`,
      plainLanguage: tex`Vi phân toàn phần $dz$ trả lời câu hỏi thực tế: "Nếu $x$ nhích nhẹ một lượng $dx$ và $y$ nhích nhẹ một lượng $dy$ cùng lúc, thì tổng độ cao $z$ thay đổi khoảng bao nhiêu?". Nó cộng gộp độ biến thiên theo hướng $x$ ($f'_x dx$) và độ biến thiên theo hướng $y$ ($f'_y dy$). Nhờ công thức này, những phép tính lẻ hóc búa như $\sqrt{(3{,}02)^2 + (3{,}97)^2}$ có thể tính nhẩm chính xác tới vài chữ số thập phân mà không cần máy tính cầm tay!`,
      miniExampleLatex: tex`z = x^2 y \implies dz = 2xy\,dx + x^2\,dy; \quad \text{tại } (1, 3): dz = 6\,dx + 1\,dy`,
      miniExampleNote: tex`Chỉ cần tính hai đạo hàm riêng $z'_x = 2xy$ gắn với $dx$, và $z'_y = x^2$ gắn với $dy$.`,
      variants: [
        {
          title: 'Vi phân toàn phần cấp hai của hàm hai biến (khi x, y là biến độc lập)',
          latex: tex`d^2 z = f''_{xx}\,dx^2 + 2 f''_{xy}\,dx\,dy + f''_{yy}\,dy^2 = \left(dx \frac{\partial}{\partial x} + dy \frac{\partial}{\partial y}\right)^2 f`,
          note: tex`Trông giống hệt hằng đẳng thức bình phương một tổng $(a + b)^2 = a^2 + 2ab + b^2$! Chú ý hệ số $2$ ở số hạng giữa $2 f''_{xy} dx dy$.`
        },
        {
          title: 'Vi phân toàn phần cấp n tổng quát (khi x, y độc lập)',
          latex: tex`d^n z = \left(dx \frac{\partial}{\partial x} + dy \frac{\partial}{\partial y}\right)^n f(x, y) = \sum_{k=0}^{n} C_n^k \frac{\partial^n f}{\partial x^{n-k} \partial y^k} dx^{n-k} dy^k`,
          note: tex`Khai triển theo Nhị thức Newton; lưu ý công thức này chỉ đúng khi $x, y$ là biến độc lập (để $d^2 x = 0, d^2 y = 0$).`
        },
        {
          title: 'Mở rộng cho hàm ba biến u = f(x, y, z)',
          latex: tex`du = f'_x\,dx + f'_y\,dy + f'_z\,dz; \quad \Delta u \approx f'_x(M_0)\Delta x + f'_y(M_0)\Delta y + f'_z(M_0)\Delta z`,
          note: tex`Bao nhiêu biến độc lập thì cộng bấy nhiêu tích (đạo hàm riêng) × (vi phân biến tương ứng).`
        }
      ],
      patternRecognition: [
        tex`Đề bài yêu cầu "Tìm vi phân toàn phần cấp 1 ($dz$) và cấp 2 ($d^2 z$) của hàm số".`,
        tex`Đề bài bắt tính gần đúng một biểu thức số lẻ kiểu $\sqrt{(1{,}02)^3 + (1{,}97)^2}$, $(1{,}03)^{2{,}98}$, $\arctan\frac{1{,}02}{0{,}99}$ bằng vi phân.`,
        tex`Các con số lẻ trong đề luôn nằm rất sát những con số nguyên đẹp như $1; 2; 3; 4; 0$.`
      ],
      patternKeywords: [
        'vi phan toan phan',
        'vi phan cap 2',
        'tinh gan dung',
        'xap xi tuyen tinh',
        'dz = f_x dx + f_y dy',
        'd^2z'
      ],
      examTips: [
        tex`Quy trình 4 bước vàng bài Tính gần đúng: (1) Gọi hàm gốc $f(x, y)$ (thay số lẻ thứ nhất bằng $x$, số lẻ thứ hai bằng $y$); (2) Chọn điểm nguyên đẹp $(x_0, y_0)$ sát bên và tính $\Delta x = x - x_0$, $\Delta y = y - y_0$ (CHÚ Ý DẤU ÂM khi số lẻ nhỏ hơn số nguyên!); (3) Tính $f(x_0, y_0), f'_x(x_0, y_0), f'_y(x_0, y_0)$; (4) Ráp vào công thức.`,
        tex`Nếu trong bài tính gần đúng có góc lẻ tính bằng ĐỘ (ví dụ $\sin 31^\circ \cos 59^\circ$), BẮT BUỘC phải đổi $\Delta x, \Delta y$ từ độ sang RADIAN ($1^\circ = \frac{\pi}{180} \approx 0{,}01745\text{ rad}$) trước khi nhân vào đạo hàm!`
      ],
      classicMistakes: [
        tex`Ngược dấu $\Delta y$: ví dụ tính tại $y = 3{,}95$ chọn $y_0 = 4$ thì $\Delta y = y - y_0 = 3{,}95 - 4 = -0{,}05$ (mang dấu ÂM!), nhiều bạn viết $+0{,}05$ làm sai bét đáp số.`,
        tex`Khi viết vi phân cấp 2 $d^2 z$, quên mất hệ số $2$ trước đạo hàm hỗn hợp $f''_{xy} dx dy$ (viết thiếu thành $f''_{xx} dx^2 + f''_{xy} dx dy + f''_{yy} dy^2$).`
      ],
      prerequisiteIds: [
        'pre-arith-sign-add',
        'pre-arith-sign-mul',
        'pre-id-square-sum',
        'pre-deriv-power-rad',
        'pre-deriv-chain-basic'
      ],
      relatedFormulaIds: [
        'tcc2-ch2-partial-derivatives-schwarz',
        'tcc2-ch2-tangent-plane-normal-line'
      ],
      workedExamples: [
        {
          id: 'tcc2-ch2-ex-diff-01',
          difficulty: 'trung-binh',
          title: 'Ứng dụng vi phân toàn phần tính gần đúng căn bậc hai của tổng bình phương lẻ',
          problemStatement: 'Sử dụng vi phân toàn phần, hãy tính giá trị gần đúng của biểu thức số sau:',
          problemLatex: tex`A = \sqrt{(3{,}04)^2 + (3{,}97)^2}`,
          goalSummary: 'Xây dựng hàm f(x, y) = √(x² + y²), chọn điểm đẹp (x₀, y₀) = (3, 4) với Δx = 0,04 và Δy = -0,03 rồi áp dụng công thức xấp xỉ vi phân.',
          finalAnswerLatex: tex`A \approx 5{,}000 \text{ (giá trị chính xác máy tính: } 5{,}00025\text{)}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Đặt hàm hai biến f(x, y) và chọn điểm gốc đẹp (x₀, y₀)',
              actionTag: 'Chọn hàm & Điểm gốc',
              latex: tex`f(x, y) = \hlR{\sqrt{x^2 + y^2}}; \qquad \text{chọn } \hlA{(x_0, y_0) = (3, 4)}`,
              transitionLabel: 'Đề bài xuất phát',
              explanation: tex`Nhìn cấu trúc $A = \sqrt{(3{,}04)^2 + (3{,}97)^2}$, ta đặt hàm hai biến $f(x, y) = \sqrt{x^2 + y^2}$. Vì $3{,}04$ rất gần $3$ và $3{,}97$ rất gần $4$ (mà bộ số Pythagore $3^2 + 4^2 = 25$ khai căn chẵn tuyệt đẹp!), ta chọn điểm gốc $(x_0, y_0) = (3, 4)$.`,
              narrationText: 'Bước một, dựa vào cấu trúc biểu thức cần tính, ta xét hàm số hai biến f x, y bằng căn bậc hai của x bình cộng y bình, và chọn điểm gốc nguyên đẹp sát bên là x 0 bằng 3, y 0 bằng 4.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch2-total-differential-approx',
                  role: 'primary',
                  whyUsed: 'Mô hình hóa biểu thức số lẻ dưới dạng f(x_0 + Δx, y_0 + Δy).',
                  mappings: [
                    { symbolLatex: tex`f(x, y)`, expressionLatex: tex`\sqrt{x^2 + y^2}`, note: 'Hàm hai biến đại diện' },
                    { symbolLatex: tex`(x_0, y_0)`, expressionLatex: tex`(3, 4)`, note: 'Điểm gốc khai căn chẵn' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$3{,}04 \approx 3$ và $3{,}97 \approx 4$, lại có $3^2 + 4^2 = 5^2$.`,
                whyThisStep: tex`Điểm $(x_0, y_0)$ phải thỏa 2 tiêu chí: sát với số lẻ ban đầu VÀ thay vào $f$ tính nhẩm ra số đẹp ngay.`,
                pitfallToAvoid: tex`Đừng đặt $f(x, y) = \sqrt{x + y}$ với $x = (3{,}04)^2$, vì lúc đó lại phải tự tính bình phương lẻ $(3{,}04)^2$ bằng tay!`
              }
            },
            {
              stepIndex: 2,
              title: 'Tính các số gia Δx và Δy (chú ý dấu âm dương!)',
              actionTag: 'Tính số gia Δx, Δy',
              latex: tex`\begin{cases} \Delta x = x - x_0 = 3{,}04 - 3 = \hlR{+0{,}04} \\ \Delta y = y - y_0 = 3{,}97 - 4 = \hlM{-0{,}03} \end{cases}`,
              transitionLabel: 'Lấy giá trị thực trừ giá trị gốc',
              explanation: tex`Số gia luôn lấy (giá trị lẻ cần tính) TRỪ ĐI (giá trị điểm gốc): $\Delta x = 3{,}04 - 3 = +0{,}04 > 0$, còn $\Delta y = 3{,}97 - 4 = -0{,}03 < 0$ (chú ý dấu âm vì $3{,}97$ hụt mất $0{,}03$ so với $4$).`,
              narrationText: 'Bước hai, tính số gia đen ta x bằng 3 phẩy 04 trừ 3 được dương 0 phẩy 04, và đen ta y bằng 3 phẩy 97 trừ 4 được âm 0 phẩy 03. Đặc biệt lưu ý dấu âm của đen ta y.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Phép trừ số nhỏ hơn cho số lớn hơn 3,97 - 4 cho kết quả mang dấu âm -0,03.',
                  mappings: [
                    { symbolLatex: tex`3{,}97 - 4`, expressionLatex: tex`-(4 - 3{,}97) = -0{,}03`, note: 'Dấu của số có trị tuyệt đối lớn hơn' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$3{,}04 > 3$ ($\Delta x$ dương) nhưng $3{,}97 < 4$ ($\Delta y$ âm).`,
                whyThisStep: tex`Nhầm dấu của $\Delta y$ là lỗi mất điểm phổ biến số 1 ở dạng bài này!`,
                pitfallToAvoid: tex`Luôn kiểm tra ngược lại: $y_0 + \Delta y = 4 + (-0{,}03) = 3{,}97$ khớp đề bài mới yên tâm đi tiếp.`
              }
            },
            {
              stepIndex: 3,
              title: 'Tính giá trị hàm gốc f(3, 4)',
              actionTag: 'Tính f(x₀, y₀)',
              latex: tex`f(3, 4) = \sqrt{\hlA{3}^2 + \hlA{4}^2} = \sqrt{9 + 16} = \sqrt{25} = \hlR{5}`,
              transitionLabel: 'Thay (x₀, y₀) = (3, 4) vào f(x, y)',
              explanation: tex`Thay $x_0 = 3, y_0 = 4$ vào $f(x, y) = \sqrt{x^2 + y^2}$, ta được $f(3, 4) = \sqrt{9 + 16} = \sqrt{25} = 5$.`,
              narrationText: 'Bước ba, tính giá trị của hàm số tại điểm gốc 3, 4 được căn bậc hai của 9 cộng 16 bằng căn 25, tức bằng 5.',
              durationMs: 3800,
              formulaRefs: [
                {
                  formulaId: 'pre-rad-nth-rules',
                  role: 'prerequisite',
                  whyUsed: 'Khai căn bậc hai số chính phương √25 = 5.',
                  mappings: [
                    { symbolLatex: tex`\sqrt{25}`, expressionLatex: tex`5`, note: 'Giá trị xuất phát tại tâm' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Bộ ba Pythagore kinh điển $(3, 4, 5)$.`,
                whyThisStep: tex`Số $5$ này cũng chính là mẫu số $\sqrt{x_0^2 + y_0^2}$ sẽ tái sử dụng ở hai đạo hàm riêng ngay sau đây!`,
                pitfallToAvoid: tex`Tính tổng $9 + 16 = 25$ xong mới khai căn (tuyệt đối không có chuyện $\sqrt{3^2 + 4^2} = 3 + 4 = 7$!).`
              }
            },
            {
              stepIndex: 4,
              title: 'Tính hai đạo hàm riêng cấp một f\'_x(x, y) và f\'_y(x, y)',
              actionTag: 'Tính đạo hàm riêng',
              latex: tex`f'_x(x, y) = \frac{(x^2 + y^2)'_x}{2\sqrt{x^2 + y^2}} = \frac{\hlC{2}x}{\hlC{2}\sqrt{x^2 + y^2}} = \hlR{\frac{x}{\sqrt{x^2 + y^2}}}; \qquad f'_y(x, y) = \hlR{\frac{y}{\sqrt{x^2 + y^2}}}`,
              transitionLabel: 'Áp dụng (√u)\' = u\' / (2√u)',
              explanation: tex`Dùng công thức đạo hàm căn bậc hai hàm hợp $(\sqrt{u})' = \frac{u'}{2\sqrt{u}}$ với $u = x^2 + y^2$: theo $x$ ta có $u'_x = 2x$, rút gọn số $2$ ở tử và mẫu còn $f'_x = \frac{x}{\sqrt{x^2 + y^2}}$. Do vai trò đối xứng giữa $x$ và $y$, đạo hàm theo $y$ có $u'_y = 2y$, rút gọn số $2$ còn $f'_y = \frac{y}{\sqrt{x^2 + y^2}}$.`,
              narrationText: 'Bước bốn, áp dụng đạo hàm căn u bằng u phẩy chia 2 căn u, ta tính và rút gọn số 2 ở tử và mẫu được f phẩy x bằng x chia căn x bình cộng y bình, và f phẩy y bằng y chia căn x bình cộng y bình.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-power-rad',
                  role: 'prerequisite',
                  whyUsed: 'Công thức đạo hàm căn bậc hai (√u)\' = u\' / (2√u).',
                  mappings: [
                    { symbolLatex: tex`u`, expressionLatex: tex`x^2 + y^2`, note: 'Biểu thức bên trong căn' }
                  ]
                },
                {
                  formulaId: 'tcc2-ch2-partial-derivatives-schwarz',
                  role: 'related',
                  whyUsed: 'Tính đạo hàm riêng cấp 1 theo từng biến x và y.',
                  mappings: [
                    { symbolLatex: tex`f'_x, f'_y`, expressionLatex: tex`\frac{x}{\sqrt{x^2+y^2}}, \frac{y}{\sqrt{x^2+y^2}}`, note: 'Hai hệ số của vi phân toàn phần' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đạo hàm $x^2$ sinh ra số $2$ trên tử triệt tiêu vừa khít với số $2$ của $2\sqrt{u}$ dưới mẫu.`,
                whyThisStep: tex`Phải tìm biểu thức đạo hàm riêng trước rồi mới thay tọa độ điểm $(3, 4)$ vào.`,
                pitfallToAvoid: tex`Đừng quên nhân $u'_x = 2x$ trên tử (nhiều bạn viết mỗi $\frac{1}{2\sqrt{x^2+y^2}}$ là quên đạo hàm hàm hợp!).`
              }
            },
            {
              stepIndex: 5,
              title: 'Thay tọa độ điểm gốc (3, 4) để tìm giá trị số của f\'_x(3, 4) và f\'_y(3, 4)',
              actionTag: 'Tính đạo hàm tại (3, 4)',
              latex: tex`f'_x(3, 4) = \frac{\hlA{3}}{\hlA{5}} = \hlR{0{,}6}; \qquad f'_y(3, 4) = \frac{\hlA{4}}{\hlA{5}} = \hlR{0{,}8}`,
              transitionLabel: 'Thay x₀ = 3, y₀ = 4 và √(3²+4²) = 5',
              explanation: tex`Thay $(x_0, y_0) = (3, 4)$ và $\sqrt{3^2 + 4^2} = 5$ (đã tính ở Bước 3) vào hai đạo hàm riêng: $f'_x(3, 4) = \frac{3}{5} = 0{,}6$ và $f'_y(3, 4) = \frac{4}{5} = 0{,}8$.`,
              narrationText: 'Bước năm, thay x 0 bằng 3, y 0 bằng 4 vào hai đạo hàm riêng vừa tìm được, ta có f phẩy x tại 3, 4 bằng 3 phần 5 tức 0 phẩy 6, và f phẩy y tại 3, 4 bằng 4 phần 5 tức 0 phẩy 8.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch2-total-differential-approx',
                  role: 'primary',
                  whyUsed: 'Xác định các hệ số độ dốc của công thức xấp xỉ tuyến tính tại điểm gốc.',
                  mappings: [
                    { symbolLatex: tex`f'_x(x_0, y_0)`, expressionLatex: tex`0{,}6`, note: 'Hệ số đi với Δx' },
                    { symbolLatex: tex`f'_y(x_0, y_0)`, expressionLatex: tex`0{,}8`, note: 'Hệ số đi với Δy' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Phân số mẫu $5$ đổi sang số thập phân cực đẹp ($\frac{3}{5} = 0{,}6$ và $\frac{4}{5} = 0{,}8$).`,
                whyThisStep: tex`Đổi ra thập phân giúp bước nhân với $\Delta x = 0{,}04$ và $\Delta y = -0{,}03$ dễ nhẩm hơn rất nhiều.`,
                pitfallToAvoid: tex`Tuyệt đối không thay số lẻ $(3{,}04; 3{,}97)$ vào đạo hàm riêng — mọi thứ đều tính tại điểm đẹp $(3, 4)$!`
              }
            },
            {
              stepIndex: 6,
              title: 'Ráp toàn bộ số liệu vào công thức xấp xỉ vi phân toàn phần',
              actionTag: 'Thay vào công thức xấp xỉ',
              latex: tex`A = f(3 + 0{,}04,\; 4 - 0{,}03) \approx \hlA{f(3, 4)} + \hlA{f'_x(3, 4)}\,\Delta x + \hlA{f'_y(3, 4)}\,\Delta y = \hlR{5 + 0{,}6 \cdot (0{,}04) + 0{,}8 \cdot (-0{,}03)}`,
              transitionLabel: 'Áp dụng f(M) ≈ f(M₀) + df(M₀)',
              explanation: tex`Áp dụng công thức tính gần đúng nhờ vi phân toàn phần: lấy giá trị gốc $5$ cộng với $0{,}6 \cdot 0{,}04$ và cộng với $0{,}8 \cdot (-0{,}03)$.`,
              narrationText: 'Bước sáu, thay tất cả các giá trị vừa tính vào công thức xấp xỉ vi phân, ta được A xấp xỉ bằng 5 cộng 0 phẩy 6 nhân 0 phẩy 04 cộng với 0 phẩy 8 nhân âm 0 phẩy 03.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch2-total-differential-approx',
                  role: 'primary',
                  whyUsed: 'Công thức xấp xỉ tuyến tính hàm hai biến bằng vi phân cấp 1.',
                  mappings: [
                    { symbolLatex: tex`f(x_0, y_0)`, expressionLatex: tex`5`, note: 'Giá trị tại tâm' },
                    { symbolLatex: tex`df(x_0, y_0)`, expressionLatex: tex`0{,}6(0{,}04) + 0{,}8(-0{,}03)`, note: 'Vi phân toàn phần tại tâm' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Ngoặc tròn bọc cẩn thận quanh $(-0{,}03)$.`,
                whyThisStep: tex`Ghép độ cao gốc $5$ với phần bù vi phân $df$.`,
                pitfallToAvoid: tex`Viết $0{,}8 - 0{,}03$ (thiếu dấu nhân hoặc thiếu ngoặc) là lỗi trình bày rất hay gặp khi vội!`
              }
            },
            {
              stepIndex: 7,
              title: 'Tính tích thập phân và kết luận giá trị gần đúng',
              actionTag: 'Thu gọn số học',
              latex: tex`A \approx 5 + \hlT{0{,}024} \hlM{- 0{,}024} = \hlR{5{,}000} \quad (\text{giá trị thực máy tính: } 5{,}00025\dots)`,
              transitionLabel: '0,6·0,04 = 0,024 và 0,8·(-0,03) = -0,024',
              explanation: tex`Thực hiện nhân số thập phân: $0{,}6 \cdot 0{,}04 = +0{,}024$ và $0{,}8 \cdot (-0{,}03) = -0{,}024$. Hai độ biến thiên theo $x$ (tăng) và theo $y$ (giảm) vừa khéo bù trừ nhau bằng $0$, cho kết quả xấp xỉ $A \approx 5$ (sai số so với giá trị chính xác $5{,}00025$ chỉ là $0{,}00025$ — tức lệch chưa tới $0{,}005\%$!).`,
              narrationText: 'Bước bảy, tính hai tích thập phân được dương 0 phẩy 024 và âm 0 phẩy 024 triệt tiêu nhau vừa khít, cho kết quả gần đúng A xấp xỉ bằng 5, chính xác tới gần 4 chữ số sau dấu phẩy.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'pre-arith-sign-mul',
                  role: 'prerequisite',
                  whyUsed: 'Nhân số dương 0,8 với số âm -0,03 cho kết quả âm -0,024.',
                  mappings: [
                    { symbolLatex: tex`(+)(-)`, expressionLatex: tex`0{,}8 \cdot (-0{,}03) = -0{,}024`, note: 'Trái dấu ra âm' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đếm chữ số sau dấu phẩy: $0{,}6$ (1 chữ số) nhân $0{,}04$ (2 chữ số) phải có $1 + 2 = 3$ chữ số sau dấu phẩy ($0{,}024$).`,
                whyThisStep: tex`Ý nghĩa hình học tuyệt đẹp: điểm $(3{,}04; 3{,}97)$ dịch chuyển gần như dọc theo tiếp tuyến của đường tròn đường mức $x^2 + y^2 = 25$ tại $(3, 4)$ nên độ cao hầu như không đổi!`,
                pitfallToAvoid: tex`Đừng nhân nhầm $0{,}6 \cdot 0{,}04 = 0{,}24$ (thiếu một số $0$ sau dấu phẩy)!`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc2-ch2-q-diff-01',
          question: tex`Vi phân toàn phần cấp một $dz$ của hàm số $z = \ln(x^2 + 2y)$ là biểu thức nào dưới đây?`,
          options: [
            tex`$dz = \frac{2x\,dx + 2\,dy}{x^2 + 2y}$`,
            tex`$dz = \frac{dx + dy}{x^2 + 2y}$`,
            tex`$dz = \frac{2x\,dx + 2y\,dy}{x^2 + 2y}$`,
            tex`$dz = 2x\,dx + 2\,dy$`
          ],
          correctIndex: 0,
          explanation: tex`Ta có $z'_x = \frac{(x^2+2y)'_x}{x^2+2y} = \frac{2x}{x^2+2y}$ và $z'_y = \frac{(x^2+2y)'_y}{x^2+2y} = \frac{2}{x^2+2y}$. Do đó $dz = z'_x dx + z'_y dy = \frac{2x\,dx + 2\,dy}{x^2 + 2y}$.`
        },
        {
          id: 'tcc2-ch2-q-diff-02',
          question: tex`Cho hàm hai biến $z = f(x, y)$ khả vi cấp hai liên tục với $x, y$ là hai biến độc lập. Công thức đúng của vi phân toàn phần cấp hai $d^2 z$ là:`,
          options: [
            tex`$d^2 z = z''_{xx}\,dx^2 + z''_{yy}\,dy^2$`,
            tex`$d^2 z = z''_{xx}\,dx^2 + z''_{xy}\,dx\,dy + z''_{yy}\,dy^2$`,
            tex`$d^2 z = z''_{xx}\,dx^2 + 2z''_{xy}\,dx\,dy + z''_{yy}\,dy^2$`,
            tex`$d^2 z = z'_x\,d^2 x + z'_y\,d^2 y$`
          ],
          correctIndex: 2,
          explanation: tex`Với $x, y$ độc lập ($d^2 x = d^2 y = 0$) và $z''_{xy} = z''_{yx}$ theo Định lý Schwarz, khai triển $(dx\frac{\partial}{\partial x} + dy\frac{\partial}{\partial y})^2 z$ cho ra $d^2 z = z''_{xx} dx^2 + 2z''_{xy} dx dy + z''_{yy} dy^2$.`
        }
      ]
    },

    // =========================================================================
    // 3. ĐẠO HÀM HÀM HỢP NHIỀU BIẾN (QUY TẮC DÂY CHUYỀN SƠ ĐỒ CÂY)
    // =========================================================================
    {
      id: 'tcc2-ch2-chain-rule-multivariable',
      kind: 'main',
      courseId: 'tcc2',
      chapterId: 'tcc2-ch2-partial-derivatives',
      order: 3,
      title: 'Đạo hàm hàm hợp nhiều biến (Quy tắc dây chuyền & Sơ đồ cây)',
      shortTitle: 'Đạo hàm hàm hợp (Sơ đồ cây)',
      universityTopic: 'Giải tích nhiều biến — Quy tắc dây chuyền (Chain Rule)',
      level: 'trung-binh',
      formulaLatex: tex`z = f(u(x,y), v(x,y)) \implies \begin{cases} \dfrac{\partial z}{\partial x} = \dfrac{\partial z}{\partial u}\dfrac{\partial u}{\partial x} + \dfrac{\partial z}{\partial v}\dfrac{\partial v}{\partial x} \\[8pt] \dfrac{\partial z}{\partial y} = \dfrac{\partial z}{\partial u}\dfrac{\partial u}{\partial y} + \dfrac{\partial z}{\partial v}\dfrac{\partial v}{\partial y} \end{cases}`,
      conditionsLatex: tex`u(x,y), v(x,y) \text{ có các đạo hàm riêng tại } (x,y) \text{ và } f(u,v) \text{ khả vi tại } (u(x,y), v(x,y))`,
      plainLanguage: tex`Đừng bao giờ học thuộc vẹt công thức hàm hợp! Hãy vẽ "Sơ đồ cây gia phả": Đỉnh trên cùng là $z$, tầng giữa là các biến trung gian $u, v$, tầng đáy là các biến độc lập $x, y$. Muốn tính đạo hàm của $z$ theo biến đáy nào (ví dụ theo $x$), bạn tìm TẤT CẢ các nhánh đường đi từ đỉnh $z$ chạy xuống tới chữ $x$: trên cùng một nhánh thì NHÂN các đạo hàm dọc đường đi lại, còn giữa các nhánh khác nhau thì CỘNG chúng lại với nhau!`,
      miniExampleLatex: tex`z = f(u, v),\; u = x(t),\, v = y(t) \implies \frac{dz}{dt} = \frac{\partial z}{\partial u}\frac{du}{dt} + \frac{\partial z}{\partial v}\frac{dv}{dt}`,
      miniExampleNote: tex`Khi tầng đáy chỉ có 1 biến duy nhất là $t$, đạo hàm của $z$ theo $t$ là đạo hàm thường $\frac{dz}{dt}$ gồm tổng của 2 nhánh qua $u$ và qua $v$.`,
      variants: [
        {
          title: 'Biến độc lập x vừa xuất hiện trực tiếp vừa nằm trong biến trung gian: z = f(x, u(x, y))',
          latex: tex`\frac{\partial z}{\partial x} = f'_1(x, u) \cdot 1 + f'_2(x, u) \cdot \frac{\partial u}{\partial x}; \qquad \frac{\partial z}{\partial y} = f'_2(x, u) \cdot \frac{\partial u}{\partial y}`,
          note: tex`Để không nhầm lẫn giữa "đạo hàm riêng theo vị trí đầu tiên của $f$" và "đạo hàm toàn bộ $z$ theo $x$", hãy ký hiệu vị trí biến của $f$ là $f'_1, f'_2$!`
        },
        {
          title: 'Hàm hợp với hàm một biến trừu tượng: z = g(u(x, y))',
          latex: tex`z'_x = g'(u) \cdot u'_x, \qquad z'_y = g'(u) \cdot u'_y`,
          note: tex`Rất hay gặp trong bài chứng minh đẳng thức đạo hàm riêng kiểu $z = x \cdot \varphi\left(\frac{y}{x}\right) \implies x z'_x + y z'_y = z$.`
        },
        {
          title: 'Đạo hàm cấp hai của hàm hợp trừu tượng z = f(u(x, y), v(x, y))',
          latex: tex`\frac{\partial}{\partial x}\big(f'_u\big) = f''_{uu}\cdot u'_x + f''_{uv}\cdot v'_x`,
          note: tex`Bẫy lớn nhất của sinh viên: Bản thân $f'_u(u, v)$ VẪN LÀ HÀM HỢP của $(u, v)$ nên khi đạo hàm lần 2 theo $x$ phải tiếp tục vẽ sơ đồ cây 2 nhánh sinh ra cả $f''_{uu}$ lẫn $f''_{uv}$!`
        }
      ],
      patternRecognition: [
        tex`Đề bài cho $z = f(u, v)$ trong đó $u = u(x, y)$ và $v = v(x, y)$ (hoặc $u = u(t), v = v(t)$).`,
        tex`Đề bài chứa hàm trừu tượng chưa biết công thức cụ thể như $z = f(x^2 - y^2, xy)$ hoặc $z = y \cdot \varphi(x^2 + y^2)$ yêu cầu tính $z'_x, z'_y$ hoặc chứng minh một hệ thức rút gọn.`,
        tex`Các bài đổi biến phương trình đạo hàm riêng sang tọa độ mới $(u, v)$ hoặc tọa độ cực $(r, \varphi)$.`
      ],
      patternKeywords: [
        'dao ham ham hop',
        'quy tac day chuyen',
        'chain rule',
        'so do cay',
        'bien trung gian u v',
        'ham truu tuong f(u,v)'
      ],
      examTips: [
        tex`Trước khi viết bất kỳ dòng nào, hãy vẽ sơ đồ cây 3 tầng ra giấy nháp: $z \to \{u, v\} \to \{x, y\}$. Đếm xem có bao nhiêu đường nối từ $z$ xuống $x$ thì công thức $\frac{\partial z}{\partial x}$ sẽ có đúng bấy nhiêu số hạng cộng lại!`,
        tex`Với bài cho công thức tường minh (không có hàm trừu tượng $f$), bạn có thể kiểm tra lại đáp án cực nhanh bằng cách thế thẳng $u, v$ vào $z$ rồi đạo hàm trực tiếp xem có khớp kết quả quy tắc dây chuyền không.`
      ],
      classicMistakes: [
        tex`Bỏ sót nhánh thứ hai trong sơ đồ cây (chỉ viết $\frac{\partial z}{\partial x} = \frac{\partial z}{\partial u}\frac{\partial u}{\partial x}$ mà quên mất $+ \frac{\partial z}{\partial v}\frac{\partial v}{\partial x}$).`,
        tex`Khi tính đạo hàm cấp 2 của $z = f(u, v)$, áp dụng quy tắc tích cho $(f'_u \cdot u'_x)'_x$ nhưng lại viết $(f'_u)'_x = f''_{uu} \cdot u'_x$ (quên mất nhánh thứ hai $+ f''_{uv} \cdot v'_x$!).`
      ],
      prerequisiteIds: [
        'pre-deriv-rules',
        'pre-deriv-chain-basic',
        'pre-deriv-exp-log',
        'pre-alg-distribute-factor'
      ],
      relatedFormulaIds: [
        'tcc2-ch2-partial-derivatives-schwarz',
        'tcc2-ch2-implicit-differentiation'
      ],
      workedExamples: [
        {
          id: 'tcc2-ch2-ex-chain-01',
          difficulty: 'trung-binh',
          title: 'Tính đạo hàm riêng hàm hợp bằng sơ đồ cây 2 nhánh trung gian (u, v)',
          problemStatement: 'Cho hàm hợp z = u² ln v, trong đó u = 2x + y và v = e^(xy). Sử dụng quy tắc đạo hàm hàm hợp để tính ∂z/∂x và ∂z/∂y.',
          problemLatex: tex`z = u^2 \ln v \quad \text{với} \quad u = 2x + y,\; v = e^{xy}. \quad \text{Tính } \frac{\partial z}{\partial x},\; \frac{\partial z}{\partial y}.`,
          goalSummary: 'Thiết lập sơ đồ cây z → (u, v) → (x, y), tính 6 đạo hàm riêng thành phần rồi lắp vào quy tắc dây chuyền và rút gọn theo x, y.',
          finalAnswerLatex: tex`\frac{\partial z}{\partial x} = y(2x + y)(6x + y), \qquad \frac{\partial z}{\partial y} = x(2x + y)(2x + 3y)`,
          steps: [
            {
              stepIndex: 1,
              title: 'Xác định sơ đồ cây phụ thuộc biến và công thức dây chuyền',
              actionTag: 'Vẽ sơ đồ cây',
              latex: tex`z(u, v) \longrightarrow \begin{cases} u(x, y) = 2x + y \\ v(x, y) = e^{xy} \end{cases} \implies \begin{cases} \hlA{z'_x = z'_u \cdot u'_x + z'_v \cdot v'_x} \\ \hlA{z'_y = z'_u \cdot u'_y + z'_v \cdot v'_y} \end{cases}`,
              transitionLabel: 'Đề bài xuất phát & Lập sơ đồ cây',
              explanation: tex`Hàm $z$ phụ thuộc vào 2 biến trung gian $u, v$; mỗi biến trung gian lại phụ thuộc vào 2 biến độc lập $x, y$. Từ $z$ đi xuống $x$ có 2 nhánh (qua $u$ và qua $v$), từ $z$ đi xuống $y$ cũng có 2 nhánh, nên ta cần chuẩn bị tổng cộng 6 đạo hàm riêng thành phần.`,
              narrationText: 'Bước một, lập sơ đồ cây ba tầng: z phụ thuộc vào u và v, còn u và v đều phụ thuộc vào x và y. Theo quy tắc dây chuyền, mỗi đạo hàm riêng theo x hoặc theo y sẽ bằng tổng của hai nhánh đi qua u và đi qua v.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch2-chain-rule-multivariable',
                  role: 'primary',
                  whyUsed: 'Thiết lập công thức đạo hàm hàm hợp hai biến trung gian u, v và hai biến độc lập x, y.',
                  mappings: [
                    { symbolLatex: tex`f(u, v)`, expressionLatex: tex`u^2 \ln v`, note: 'Hàm tầng ngoài' },
                    { symbolLatex: tex`u(x, y), v(x, y)`, expressionLatex: tex`2x + y,\; e^{xy}`, note: 'Hai hàm tầng trong' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$z$ viết theo $u, v$ còn $u, v$ viết theo $x, y$.`,
                whyThisStep: tex`Ghi sẵn bộ khung công thức ra trước giúp ta tính từng mảnh nhỏ rồi lắp vào không sót mảnh nào.`,
                pitfallToAvoid: tex`Phải dùng ký hiệu đạo hàm riêng $\frac{\partial}{\partial x}$ chứ không phải đạo hàm thường $\frac{d}{dx}$ vì ở đáy có 2 biến độc lập $x, y$.`
              }
            },
            {
              stepIndex: 2,
              title: 'Tính hai đạo hàm riêng tầng ngoài z\'_u và z\'_v',
              actionTag: 'Đạo hàm tầng ngoài',
              latex: tex`z = u^2 \ln v \implies \hlR{z'_u = 2u \ln v}, \qquad \hlR{z'_v = \frac{u^2}{v}}`,
              transitionLabel: 'Đạo hàm z theo u và theo v',
              explanation: tex`Xét $z = u^2 \ln v$: khi đạo hàm theo $u$ (coi $\ln v$ là hằng số), $(u^2)'_u = 2u$ nên $z'_u = 2u\ln v$. Khi đạo hàm theo $v$ (coi $u^2$ là hằng số), $(\ln v)'_v = \frac{1}{v}$ nên $z'_v = \frac{u^2}{v}$.`,
              narrationText: 'Bước hai, tính các đạo hàm riêng tầng ngoài của z: đạo hàm theo u được 2 u nhân ln v, và đạo hàm theo v được u bình chia v.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-exp-log',
                  role: 'prerequisite',
                  whyUsed: 'Đạo hàm logarit tự nhiên (ln v)\' = 1/v.',
                  mappings: [
                    { symbolLatex: tex`(\ln v)'`, expressionLatex: tex`\frac{1}{v}`, note: 'v = e^{xy} > 0 luôn dương' }
                  ]
                },
                {
                  formulaId: 'tcc2-ch2-partial-derivatives-schwarz',
                  role: 'related',
                  whyUsed: 'Tính đạo hàm riêng cấp 1 của hàm hai biến z(u, v).',
                  mappings: [
                    { symbolLatex: tex`z'_u, z'_v`, expressionLatex: tex`2u\ln v,\; \frac{u^2}{v}`, note: 'Hai mắt xích tầng trên của cây' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tích của hàm theo $u$ ($u^2$) với hàm theo $v$ ($\ln v$).`,
                whyThisStep: tex`Tầng trên của sơ đồ cây đã có đủ hai trọng số $z'_u$ và $z'_v$.`,
                pitfallToAvoid: tex`Đừng dùng quy tắc tích $(AB)' = A'B + AB'$ khi đang lấy đạo hàm riêng $z'_u$ vì $v$ không phụ thuộc vào $u$!`
              }
            },
            {
              stepIndex: 3,
              title: 'Tính bốn đạo hàm riêng tầng trong của u(x, y) và v(x, y)',
              actionTag: 'Đạo hàm tầng trong',
              latex: tex`\begin{cases} u = 2x + y \implies \hlR{u'_x = 2}, \quad \hlR{u'_y = 1} \\ v = e^{xy} \implies \hlR{v'_x = y e^{xy}}, \quad \hlR{v'_y = x e^{xy}} \end{cases}`,
              transitionLabel: 'Đạo hàm u, v lần lượt theo x và y',
              explanation: tex`Với $u = 2x + y$: đạo hàm theo $x$ ra $2$, theo $y$ ra $1$. Với $v = e^{xy}$: áp dụng $(e^w)' = w' e^w$, khi lấy theo $x$ thì $(xy)'_x = y$ nên $v'_x = y e^{xy}$; khi lấy theo $y$ thì $(xy)'_y = x$ nên $v'_y = x e^{xy}$.`,
              narrationText: 'Bước ba, tính các đạo hàm riêng tầng trong: u phẩy x bằng 2, u phẩy y bằng 1; v phẩy x bằng y nhân e mũ x y, và v phẩy y bằng x nhân e mũ x y.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-chain-basic',
                  role: 'prerequisite',
                  whyUsed: 'Đạo hàm hàm hợp mũ (e^{xy})\'_x = (xy)\'_x · e^{xy} = y e^{xy}.',
                  mappings: [
                    { symbolLatex: tex`u(x)`, expressionLatex: tex`xy`, note: 'Số mũ của cơ số e' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đạo hàm $(e^{xy})'_x$ bật chữ $y$ xuống trước, còn $(e^{xy})'_y$ bật chữ $x$ xuống trước.`,
                whyThisStep: tex`Hoàn thành đủ 4 mắt xích tầng dưới của sơ đồ cây.`,
                pitfallToAvoid: tex`Rất nhiều bạn nhầm $(e^{xy})'_x = x e^{xy}$ (bật nhầm chữ đang lấy đạo hàm thay vì hệ số đi kèm!).`
              }
            },
            {
              stepIndex: 4,
              title: 'Lắp các mắt xích vào công thức tính ∂z/∂x',
              actionTag: 'Ráp công thức ∂z/∂x',
              latex: tex`\frac{\partial z}{\partial x} = \hlA{(2u \ln v)} \cdot \hlA{2} + \hlA{\left(\frac{u^2}{v}\right)} \cdot \hlA{(y e^{xy})} = \hlR{4u \ln v + \frac{u^2 y e^{xy}}{v}}`,
              transitionLabel: 'Thay z\'_u, u\'_x, z\'_v, v\'_x',
              explanation: tex`Thay các kết quả ở Bước 2 và Bước 3 vào nhánh đi xuống $x$: $\frac{\partial z}{\partial x} = (2u\ln v)\cdot 2 + \frac{u^2}{v}\cdot (y e^{xy}) = 4u\ln v + \frac{u^2 y e^{xy}}{v}$.`,
              narrationText: 'Bước bốn, lắp các đạo hàm riêng tương ứng vào công thức đạo hàm của z theo x, ta được 4 u nhân ln v cộng u bình nhân y nhân e mũ x y chia cho v.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch2-chain-rule-multivariable',
                  role: 'primary',
                  whyUsed: 'Cộng hai tích dọc hai nhánh từ z xuống x trên sơ đồ cây.',
                  mappings: [
                    { symbolLatex: tex`z'_u u'_x`, expressionLatex: tex`4u\ln v`, note: 'Nhánh thứ nhất qua u' },
                    { symbolLatex: tex`z'_v v'_x`, expressionLatex: tex`\frac{u^2 y e^{xy}}{v}`, note: 'Nhánh thứ hai qua v' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Biểu thức đang pha trộn cả $u, v$ lẫn $x, y$.`,
                whyThisStep: tex`Với bài cho tường minh $u, v$, bước tiếp theo ta phải trả toàn bộ $u, v$ về biến gốc $x, y$.`,
                pitfallToAvoid: tex`Đừng dừng lại khi đáp số vẫn còn lẫn lộn cả 4 chữ $u, v, x, y$!`
              }
            },
            {
              stepIndex: 5,
              title: 'Thế u = 2x + y, v = e^(xy) và rút gọn hoàn chỉnh ∂z/∂x',
              actionTag: 'Trả biến & Rút gọn ∂z/∂x',
              latex: tex`\frac{\partial z}{\partial x} = 4(2x + y)\underbrace{\ln(e^{xy})}_{= xy} + \frac{(2x + y)^2 y \cdot \hlC{e^{xy}}}{\hlC{e^{xy}}} = (2x + y)\big[4xy + y(2x + y)\big] = \hlR{y(2x + y)(6x + y)}`,
              transitionLabel: 'Dùng ln(e^{xy}) = xy, triệt tiêu e^{xy} và đặt nhân tử chung',
              explanation: tex`Thay $u = 2x + y$ và $v = e^{xy}$: chú ý $\ln(e^{xy}) = xy$, và $\frac{e^{xy}}{e^{xy}} = 1$ triệt tiêu sạch! Đặt $(2x + y)y$ làm nhân tử chung: bên trong còn $4x + (2x + y) = 6x + y$. Vậy $\frac{\partial z}{\partial x} = y(2x + y)(6x + y)$.`,
              narrationText: 'Bước năm, trả biến u bằng 2 x cộng y và v bằng e mũ x y. Nhờ ln của e mũ x y bằng x y và triệt tiêu e mũ x y ở tử với mẫu, đặt nhân tử chung y nhân 2 x cộng y ra ngoài, ta thu gọn được đạo hàm theo x bằng y nhân 2 x cộng y nhân 6 x cộng y.',
              durationMs: 5000,
              formulaRefs: [
                {
                  formulaId: 'pre-log-def-ln',
                  role: 'prerequisite',
                  whyUsed: 'Tính chất logarit tự nhiên của lũy thừa cơ số e: ln(e^A) = A.',
                  mappings: [
                    { symbolLatex: tex`\ln(e^A)`, expressionLatex: tex`\ln(e^{xy}) = xy`, note: 'Khử cặp hàm ngược ln và e' }
                  ]
                },
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Đặt nhân tử chung y(2x + y) và cộng đơn thức đồng dạng 4x + 2x = 6x.',
                  mappings: [
                    { symbolLatex: tex`4xy + y(2x+y)`, expressionLatex: tex`y(4x + 2x + y) = y(6x + y)`, note: 'Thu gọn trong ngoặc' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Cặp $\ln(e^{xy})$ và phân số $\frac{e^{xy}}{e^{xy}}$ làm bay sạch hàm mũ $e$!`,
                whyThisStep: tex`Đưa đáp số về dạng nhân tử gọn đẹp nhất theo $x, y$.`,
                pitfallToAvoid: tex`Khi cộng $4x + (2x + y)$ nhớ ra $6x + y$ chứ đừng nhân nhầm.`
              }
            },
            {
              stepIndex: 6,
              title: 'Lắp mắt xích vào công thức ∂z/∂y và trả biến thu gọn',
              actionTag: 'Tính & Thu gọn ∂z/∂y',
              latex: tex`\frac{\partial z}{\partial y} = (2u \ln v)\cdot \hlA{1} + \frac{u^2}{\hlC{e^{xy}}} \cdot x\hlC{e^{xy}} = 2(2x + y)xy + x(2x + y)^2 = \hlR{x(2x + y)(2x + 3y)}`,
              transitionLabel: 'Ráp nhánh y và đặt x(2x + y) làm nhân tử chung',
              explanation: tex`Áp dụng công thức cho nhánh $y$: $\frac{\partial z}{\partial y} = z'_u u'_y + z'_v v'_y = (2u\ln v)\cdot 1 + \frac{u^2}{v}(x e^{xy})$. Thay $u = 2x + y, v = e^{xy}$, rút gọn $e^{xy}$ và $\ln(e^{xy}) = xy$, sau đó đặt nhân tử chung $x(2x + y)$ ra ngoài, trong ngoặc còn $2y + (2x + y) = 2x + 3y$.`,
              narrationText: 'Bước sáu, lắp tương tự các mắt xích vào công thức đạo hàm riêng của z theo y, triệt tiêu e mũ x y và đặt nhân tử chung x nhân 2 x cộng y ra ngoài, ta thu được kết quả 2 x cộng 3 y trong ngoặc.',
              durationMs: 4800,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch2-chain-rule-multivariable',
                  role: 'primary',
                  whyUsed: 'Áp dụng quy tắc dây chuyền cho biến độc lập thứ hai y.',
                  mappings: [
                    { symbolLatex: tex`z'_u u'_y + z'_v v'_y`, expressionLatex: tex`2xy(2x+y) + x(2x+y)^2`, note: 'Tổng hai nhánh đi xuống y' }
                  ]
                },
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Đặt nhân tử chung x(2x + y) ra ngoài ngoặc.',
                  mappings: [
                    { symbolLatex: tex`2y + (2x + y)`, expressionLatex: tex`2x + 3y`, note: 'Cộng 2y + y = 3y' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Có thể thử kiểm tra chéo: ngay từ đầu $z = u^2 \ln v = (2x+y)^2 \cdot xy$, lấy đạo hàm tích trực tiếp xem có khớp không!`,
                whyThisStep: tex`Kiểm tra nhẩm: $((2x+y)^2 \cdot xy)'_y = 2(2x+y)\cdot 1 \cdot xy + (2x+y)^2 \cdot x = x(2x+y)(2y + 2x + y) = x(2x+y)(2x+3y)$ — khớp 100%!`,
                pitfallToAvoid: tex`Trong bài thi yêu cầu "dùng quy tắc đạo hàm hàm hợp", bạn bắt buộc phải trình bày qua $z'_u, z'_v$ như trên, chỉ dùng cách thế trực tiếp ngoài nháp để kiểm tra kết quả thôi nhé!`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc2-ch2-q-chain-01',
          question: tex`Cho hàm khả vi $z = f(u, v)$ với $u = x^2 - y^2$ và $v = 2xy$. Biểu thức đúng của $\frac{\partial z}{\partial x}$ theo $f'_u$ và $f'_v$ là:`,
          options: [
            tex`$\frac{\partial z}{\partial x} = 2x f'_u + 2y f'_v$`,
            tex`$\frac{\partial z}{\partial x} = 2x f'_u - 2y f'_v$`,
            tex`$\frac{\partial z}{\partial x} = 2x f'_u + 2x f'_v$`,
            tex`$\frac{\partial z}{\partial x} = (2x - 2y)(f'_u + f'_v)$`
          ],
          correctIndex: 0,
          explanation: tex`Theo quy tắc dây chuyền: $\frac{\partial z}{\partial x} = f'_u \cdot u'_x + f'_v \cdot v'_x$. Vì $u'_x = (x^2 - y^2)'_x = 2x$ và $v'_x = (2xy)'_x = 2y$ nên $\frac{\partial z}{\partial x} = 2x f'_u + 2y f'_v$.`
        },
        {
          id: 'tcc2-ch2-q-chain-02',
          question: tex`Cho $z = \varphi(x^2 + y^2)$ với $\varphi(u)$ là hàm một biến khả vi bất kỳ. Giá trị của biểu thức $y \frac{\partial z}{\partial x} - x \frac{\partial z}{\partial y}$ luôn bằng bao nhiêu?`,
          options: [
            tex`$2xy\,\varphi'(x^2 + y^2)$`,
            tex`$x^2 + y^2$`,
            tex`$0$`,
            tex`$1$`
          ],
          correctIndex: 2,
          explanation: tex`Đặt $u = x^2 + y^2 \implies z'_x = \varphi'(u)\cdot 2x$ và $z'_y = \varphi'(u)\cdot 2y$. Thay vào biểu thức: $y(2x\varphi'(u)) - x(2y\varphi'(u)) = 2xy\varphi'(u) - 2xy\varphi'(u) = 0$.`
        }
      ]
    },

    // =========================================================================
    // 4. ĐẠO HÀM CỦA HÀM ẨN MỘT BIẾN VÀ HAI BIẾN
    // =========================================================================
    {
      id: 'tcc2-ch2-implicit-differentiation',
      kind: 'main',
      courseId: 'tcc2',
      chapterId: 'tcc2-ch2-partial-derivatives',
      order: 4,
      title: 'Đạo hàm của hàm ẩn xác định bởi phương trình F(x, y) = 0 và F(x, y, z) = 0',
      shortTitle: 'Đạo hàm hàm ẩn',
      universityTopic: 'Giải tích nhiều biến — Định lý Hàm ẩn & Đạo hàm riêng hàm ẩn',
      level: 'trung-binh',
      formulaLatex: tex`F(x, y) = 0 \implies y'_x = -\frac{F'_x}{F'_y}; \qquad F(x, y, z) = 0 \implies z'_x = -\frac{F'_x}{F'_z}, \quad z'_y = -\frac{F'_y}{F'_z}`,
      conditionsLatex: tex`F \text{ có các đạo hàm riêng liên tục}; \quad F'_y \neq 0 \text{ (với hàm ẩn 1 biến) hoặc } F'_z \neq 0 \text{ (với hàm ẩn 2 biến)}`,
      plainLanguage: tex`Thông thường hàm số được viết tường minh kiểu $z = x^2 + y^2$ (chữ $z$ đứng riêng một vế). Nhưng nhiều khi $x, y, z$ bị xoắn chặt vào nhau kiểu $z^3 + xyz + e^z - 1 = 0$ khiến bạn KHÔNG THỂ rút riêng chữ $z$ ra được — đó gọi là "hàm ẩn" $z = z(x, y)$. Nhờ đạo hàm riêng, bạn chẳng cần giải phương trình rút $z$: chỉ cần dồn hết sang một vế lập hàm lớn $F(x, y, z) = 0$, muốn tìm $z'_x$ thì lấy TRỪ của $\frac{F'_x}{F'_z}$ (trong đó khi tính $F'_x, F'_y, F'_z$ coi cả $x, y, z$ bình đẳng như 3 biến độc lập!).`,
      miniExampleLatex: tex`x^2 + y^2 + z^2 - 14 = 0 \implies F'_x = 2x,\; F'_z = 2z \implies z'_x = -\frac{2x}{2z} = -\frac{x}{z}`,
      miniExampleNote: tex`Luôn có dấu TRỪ đằng trước phân thức! Trên tử là đạo hàm theo biến dưới chân ($x$), dưới mẫu là đạo hàm theo hàm ẩn ($z$).`,
      variants: [
        {
          title: 'Đạo hàm cấp hai của hàm ẩn một biến y = y(x) từ F(x, y) = 0',
          latex: tex`y''_{xx} = \frac{d}{dx}\left(-\frac{F'_x(x, y(x))}{F'_y(x, y(x))}\right) \quad \text{(chú ý khi đạo hàm theo } x \text{ thì } y = y(x) \text{ sinh ra } y'_x\text{!)}`,
          note: tex`Ở bước cấp 1 tính $F'_x, F'_y$ thì coi $y$ độc lập với $x$; nhưng khi đã ra biểu thức $y'_x = g(x, y)$ rồi đem đạo hàm lần 2 theo $x$ để tìm $y''_{xx}$ thì BẮT BUỘC phải nhớ $y$ là hàm của $x$ (ví dụ $(y^2)'_x = 2y \cdot y'_x$)!`
        },
        {
          title: 'Vi phân toàn phần cấp một của hàm ẩn hai biến z = z(x, y)',
          latex: tex`dz = z'_x\,dx + z'_y\,dy = -\frac{F'_x\,dx + F'_y\,dy}{F'_z} \quad (\text{rút trực tiếp từ } dF = F'_x dx + F'_y dy + F'_z dz = 0)`,
          note: tex`Cách nhớ nguồn gốc dấu trừ siêu tự nhiên: vì $F(x, y, z) = 0$ nên $dF = F'_x dx + F'_y dy + F'_z dz = 0$, chuyển vế chia cho $F'_z$ là bật ra dấu trừ ngay!`
        }
      ],
      patternRecognition: [
        tex`Đề bài cho một phương trình ràng buộc giữa $x, y$ hoặc giữa $x, y, z$ (không rút được $y$ hay $z$ ra một vế) và yêu cầu tính $y'$, $z'_x, z'_y$ hoặc $dz$.`,
        tex`Có chữ đặc trưng: "Cho hàm ẩn $z = z(x, y)$ xác định bởi phương trình..."`,
        tex`Cần tìm hệ số góc tiếp tuyến của đường cong phẳng $F(x, y) = 0$ tại điểm $(x_0, y_0)$.`
      ],
      patternKeywords: [
        'dao ham ham an',
        'F(x,y,z) = 0',
        'z_x = -F_x / F_z',
        'dinh ly ham an',
        'vi phan ham an'
      ],
      examTips: [
        tex`Mẹo nhớ vị trí tử - mẫu không bao giờ lộn: Nhìn ký hiệu $\frac{\partial z}{\partial x}$ và $-\frac{F'_x}{F'_z}$ thì chữ $z$ và $x$ ĐẢO CHỖ trên-dưới cho nhau (chữ $x$ ở dưới mẫu của $\frac{\partial z}{\partial x}$ nhảy lên tử $F'_x$, chữ $z$ nhảy xuống mẫu $F'_z$) kèm dấu TRỪ phía trước!`,
        tex`Trước khi tính $F'_x, F'_y, F'_z$, BẮT BUỘC phải chuyển TẤT CẢ các hạng tử sang vế trái để vế phải bằng $0$: $F(x, y, z) = 0$. (Dù chuyển hằng số không ảnh hưởng đạo hàm, nhưng nếu vế phải có biến kiểu $z^3 = xy$ mà quên chuyển $xy$ sang trái thành $-xy$ thì sẽ sai dấu hoàn toàn!).`
      ],
      classicMistakes: [
        tex`Quên dấu TRỪ đằng trước công thức (viết $z'_x = \frac{F'_x}{F'_z}$ thay vì $-\frac{F'_x}{F'_z}$) — đây là lỗi chiếm tới 70% số bài mất điểm hàm ẩn!`,
        tex`Quên chuyển biến từ vế phải sang vế trái trước khi lập hàm $F(x, y, z)$, hoặc khi tính $F'_x$ lại coi $z$ là hàm của $x$ (lẫn lộn giữa hai phương pháp: nếu đã dùng công thức $-\frac{F'_x}{F'_z}$ thì khi tính $F'_x$ phải coi $z$ là HẰNG SỐ!).`
      ],
      prerequisiteIds: [
        'pre-alg-transpose',
        'pre-arith-sign-mul',
        'pre-deriv-rules',
        'pre-deriv-exp-log'
      ],
      relatedFormulaIds: [
        'tcc2-ch2-partial-derivatives-schwarz',
        'tcc2-ch2-total-differential-approx',
        'tcc2-ch2-tangent-plane-normal-line'
      ],
      workedExamples: [
        {
          id: 'tcc2-ch2-ex-implicit-01',
          difficulty: 'trung-binh',
          title: 'Tính các đạo hàm riêng cấp 1 và vi phân toàn phần của hàm ẩn z = z(x, y)',
          problemStatement: 'Cho hàm ẩn z = z(x, y) xác định bởi phương trình e^z + xyz = x² + 1. Tính z\'_x, z\'_y và dz tại điểm M₀(0, 2, 0).',
          problemLatex: tex`e^z + xyz = x^2 + 1. \quad \text{Tính } z'_x(0, 2),\; z'_y(0, 2) \text{ và } dz(0, 2) \text{ biết } z(0, 2) = 0.`,
          goalSummary: 'Chuyển toàn bộ phương trình về một vế lập F(x, y, z) = 0, tính F\'_x, F\'_y, F\'_z tại (0, 2, 0) rồi áp dụng công thức đạo hàm hàm ẩn.',
          finalAnswerLatex: tex`z'_x(0, 2) = 0, \quad z'_y(0, 2) = 0, \quad \text{và tổng quát } z'_x = \frac{2x - yz}{e^z + xy},\; z'_y = -\frac{xz}{e^z + xy}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Chuyển toàn bộ hạng tử sang vế trái lập hàm F(x, y, z) = 0',
              actionTag: 'Lập hàm F(x, y, z) = 0',
              latex: tex`e^z + xyz = \hlM{x^2 + 1} \iff \hlR{F(x, y, z) = e^z + xyz - x^2 - 1} = 0`,
              transitionLabel: 'Đề bài xuất phát → Chuyển vế phải sang trái',
              explanation: tex`Đầu tiên, chuyển tất cả các số hạng ở vế phải ($x^2 + 1$) sang vế trái và đổi dấu thành $-x^2 - 1$ để đưa phương trình về dạng chuẩn $F(x, y, z) = 0$. Kiểm tra tại $M_0(0, 2, 0)$: $F(0, 2, 0) = e^0 + 0 - 0 - 1 = 1 - 1 = 0$ (thỏa mãn!).`,
              narrationText: 'Bước một, chuyển x bình cộng 1 từ vế phải sang vế trái và đổi dấu để lập hàm lớn F của x, y, z bằng e mũ z cộng x y z trừ x bình trừ 1 bằng 0.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-transpose',
                  role: 'prerequisite',
                  whyUsed: 'Chuyển vế đổi dấu x^2 + 1 thành -x^2 - 1.',
                  mappings: [
                    { symbolLatex: tex`A = B`, expressionLatex: tex`A - B = 0`, note: 'Đưa phương trình về vế phải bằng 0' }
                  ]
                },
                {
                  formulaId: 'tcc2-ch2-implicit-differentiation',
                  role: 'primary',
                  whyUsed: 'Định nghĩa hàm ba biến độc lập F(x, y, z) đại diện cho phương trình hàm ẩn.',
                  mappings: [
                    { symbolLatex: tex`F(x, y, z)`, expressionLatex: tex`e^z + xyz - x^2 - 1`, note: 'Hàm ba biến chuẩn hóa' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Phương trình ban đầu đang có biến $x^2$ nằm ở vế phải.`,
                whyThisStep: tex`Nếu quên chuyển $x^2$ sang vế trái, bạn sẽ tính thiếu $-2x$ hoặc sai dấu của $-2x$ trong $F'_x$!`,
                pitfallToAvoid: tex`Luôn kiểm tra nhanh tọa độ điểm $M_0$ đề cho có thực sự nghiệm đúng $F(M_0) = 0$ không.`
              }
            },
            {
              stepIndex: 2,
              title: 'Tính đạo hàm riêng F\'_x (coi cả y và z là hằng số!)',
              actionTag: 'Tính F\'_x',
              latex: tex`F'_x(x, y, z) = (\hlT{e^z})'_x + (\hlT{xyz})'_x - (\hlT{x^2})'_x - (\hlT{1})'_x = \hlC{0} + \hlR{yz - 2x} - \hlC{0} = \hlR{yz - 2x}`,
              transitionLabel: 'Đạo hàm F theo x (đóng băng y, z)',
              explanation: tex`Khi tính $F'_x$ cho công thức hàm ẩn, ta coi $x, y, z$ là 3 biến độc lập (tức đóng băng cả $y$ và $z$ là hằng số!): $(e^z)'_x = 0$, $(xyz)'_x = yz \cdot 1 = yz$, $(-x^2)'_x = -2x$, $(-1)'_x = 0$. Vậy $F'_x = yz - 2x$.`,
              narrationText: 'Bước hai, coi cả y và z là hằng số để tính đạo hàm riêng của F theo x. Cụm e mũ z đạo hàm theo x bằng 0, cụm x y z đạo hàm ra y z, trừ đi đạo hàm x bình là 2 x.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch2-partial-derivatives-schwarz',
                  role: 'related',
                  whyUsed: 'Tính đạo hàm riêng của hàm ba biến F(x, y, z) theo biến thứ nhất x.',
                  mappings: [
                    { symbolLatex: tex`F'_x`, expressionLatex: tex`yz - 2x`, note: 'Coi y, z là hằng số' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Trong hàm $F(x, y, z)$, chữ $z$ được đối xử bình đẳng như hằng số khi tính $F'_x$.`,
                whyThisStep: tex`Đó chính là cái hay nhất của công thức $-\frac{F'_x}{F'_z}$: không cần nhân $z'_x$ lằng nhằng trong quá trình đạo hàm $F$!`,
                pitfallToAvoid: tex`Đừng viết $(e^z)'_x = e^z \cdot z'_x$ khi bạn đang tính $F'_x$ để lắp vào công thức $-\frac{F'_x}{F'_z}$!`
              }
            },
            {
              stepIndex: 3,
              title: 'Tính tiếp hai đạo hàm riêng F\'_y và F\'_z',
              actionTag: 'Tính F\'_y và F\'_z',
              latex: tex`F'_y(x, y, z) = (xyz)'_y = \hlR{xz}; \qquad F'_z(x, y, z) = (e^z)'_z + (xyz)'_z = \hlR{e^z + xy}`,
              transitionLabel: 'Đạo hàm F lần lượt theo y và theo z',
              explanation: tex`Tính $F'_y$ (coi $x, z$ là hằng số): chỉ có duy nhất hạng tử $xyz$ chứa $y$, đạo hàm ra $xz$. Tính $F'_z$ (coi $x, y$ là hằng số): $(e^z)'_z = e^z$ và $(xyz)'_z = xy$, các hạng tử còn lại không chứa $z$ nên bằng $0$, suy ra $F'_z = e^z + xy$.`,
              narrationText: 'Bước ba, tính tiếp đạo hàm riêng của F theo y chỉ còn lại x nhân z, và đạo hàm riêng của F theo z được e mũ z cộng x y.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-exp-log',
                  role: 'prerequisite',
                  whyUsed: 'Đạo hàm hàm mũ tự nhiên (e^z)\'_z = e^z.',
                  mappings: [
                    { symbolLatex: tex`(e^z)'`, expressionLatex: tex`e^z`, note: 'Đạo hàm theo biến z' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Kiểm tra mẫu số $F'_z = e^z + xy$ tại $M_0(0, 2, 0)$: $e^0 + 0\cdot 2 = 1 \neq 0$.`,
                whyThisStep: tex`$F'_z(M_0) = 1 \neq 0$ đảm bảo Định lý Hàm ẩn áp dụng hoàn toàn hợp lệ quanh $M_0$!`,
                pitfallToAvoid: tex`Nếu gặp điểm nào làm $F'_z = 0$ thì không chia được (điểm kỳ dị).`
              }
            },
            {
              stepIndex: 4,
              title: 'Áp dụng công thức hàm ẩn tìm biểu thức tổng quát z\'_x và z\'_y',
              actionTag: 'Lắp công thức hàm ẩn',
              latex: tex`z'_x = \hlM{-}\frac{\hlA{F'_x}}{\hlA{F'_z}} = -\frac{yz - 2x}{e^z + xy} = \hlR{\frac{2x - yz}{e^z + xy}}; \qquad z'_y = \hlM{-}\frac{\hlA{F'_y}}{\hlA{F'_z}} = \hlR{-\frac{xz}{e^z + xy}}`,
              transitionLabel: 'Áp dụng z\'_x = -F\'_x/F\'_z và z\'_y = -F\'_y/F\'_z',
              explanation: tex`Thay $F'_x, F'_y, F'_z$ vào công thức đạo hàm hàm ẩn (có dấu trừ phía trước!). Ở biểu thức $z'_x$, ta đưa dấu trừ vào tử số: $-(yz - 2x) = 2x - yz$ cho gọn đẹp.`,
              narrationText: 'Bước bốn, lắp vào công thức đạo hàm hàm ẩn có dấu trừ đằng trước. Đưa dấu trừ lên tử của z phẩy x để đổi y z trừ 2 x thành 2 x trừ y z chia cho e mũ z cộng x y, và z phẩy y bằng trừ x z chia cho e mũ z cộng x y.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch2-implicit-differentiation',
                  role: 'primary',
                  whyUsed: 'Công thức đạo hàm riêng cấp 1 của hàm ẩn hai biến z(x, y).',
                  mappings: [
                    { symbolLatex: tex`F'_x, F'_y, F'_z`, expressionLatex: tex`yz - 2x,\; xz,\; e^z + xy`, note: 'Ba đạo hàm riêng của F' }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Phá ngoặc đằng trước có dấu trừ: -(yz - 2x) = -yz + 2x = 2x - yz.',
                  mappings: [
                    { symbolLatex: tex`-(a - b)`, expressionLatex: tex`b - a = 2x - yz`, note: 'Đổi dấu mọi hạng tử trong ngoặc' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Dấu trừ màu tím $\hlM{-}$ đứng đầu phân thức!`,
                whyThisStep: tex`Khi đưa dấu trừ lên tử số, nhớ đổi dấu CẢ HAI số hạng $yz$ và $-2x$.`,
                pitfallToAvoid: tex`Đừng đưa dấu trừ vào cả tử lẫn mẫu cùng lúc (sẽ thành nhân với $+1$ mất!).`
              }
            },
            {
              stepIndex: 5,
              title: 'Xét ví dụ điểm cụ thể khác M₁(1, 0, 0) và điểm M₀(0, 2, 0) để thấy rõ cả trường hợp = 0 và ≠ 0',
              actionTag: 'Thay tọa độ M₀(0, 2, 0)',
              latex: tex`\text{Tại } M_0(0, 2, 0):\quad z'_x(0, 2) = \frac{2(\hlA{0}) - \hlA{2}\cdot \hlA{0}}{e^{\hlA{0}} + \hlA{0}\cdot \hlA{2}} = \frac{0}{1} = \hlR{0}; \qquad z'_y(0, 2) = -\frac{\hlA{0}\cdot \hlA{0}}{e^{\hlA{0}} + 0} = \hlR{0}`,
              transitionLabel: 'Thay x = 0, y = 2, z = 0 vào z\'_x và z\'_y',
              explanation: tex`Thay tọa độ $x = 0, y = 2, z = 0$ vào biểu thức vừa tìm được: nhớ $e^0 = 1$, mẫu số bằng $1 + 0 = 1$, cả hai tử số đều bằng $0$, nên $z'_x(0, 2) = 0$ và $z'_y(0, 2) = 0$ (điểm $(0, 2)$ chính là một điểm dừng của mặt ẩn $z(x,y)$!).`,
              narrationText: 'Bước năm, thay tọa độ điểm M 0 có x bằng 0, y bằng 2 và z bằng 0 vào hai công thức. Vì e mũ 0 bằng 1 nên mẫu số bằng 1, còn tử số của cả hai đạo hàm riêng đều bằng 0.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-zero-neg-frac',
                  role: 'prerequisite',
                  whyUsed: 'Tính e^0 = 1 ở dưới mẫu số.',
                  mappings: [
                    { symbolLatex: tex`e^0`, expressionLatex: tex`1`, note: 'Mẫu số khác 0' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Biểu thức đạo hàm hàm ẩn phụ thuộc vào cả 3 tọa độ $(x, y, z)$, nên khi thay điểm phải thay cả $z_0 = 0$!`,
                whyThisStep: tex`Chú ý nếu đề bài chỉ cho $(x_0, y_0) = (0, 2)$ mà chưa cho $z_0$, bạn phải tự thay $x=0, y=2$ vào phương trình đề bài $e^z + 0 = 1 \implies z_0 = 0$ để tìm $z_0$ trước!`,
                pitfallToAvoid: tex`Nhớ $e^0 = 1$ chứ không phải $e^0 = 0$ (nếu nhầm $e^0 = 0$ sẽ tưởng mẫu bằng $0$ vô nghĩa!).`
              }
            },
            {
              stepIndex: 6,
              title: 'Viết biểu thức vi phân toàn phần tổng quát dz và giá trị dz(0, 2)',
              actionTag: 'Kết luận vi phân dz',
              latex: tex`dz = z'_x\,dx + z'_y\,dy = \hlR{\frac{(2x - yz)\,dx - xz\,dy}{e^z + xy}}; \qquad \text{tại } (0, 2):\; \hlR{dz(0, 2) = 0\,dx + 0\,dy = 0}`,
              transitionLabel: 'Ráp vào dz = z\'_x dx + z\'_y dy',
              explanation: tex`Kết hợp với công thức vi phân toàn phần $dz = z'_x dx + z'_y dy$, vì hai phân thức $z'_x, z'_y$ có chung mẫu số $F'_z = e^z + xy$, ta gộp chung một mẫu duy nhất được $dz = \frac{(2x - yz)dx - xz\,dy}{e^z + xy}$, và tại $(0, 2)$ ta có $dz(0, 2) = 0$.`,
              narrationText: 'Bước sáu, lắp hai đạo hàm riêng có cùng mẫu số vào công thức vi phân toàn phần d z, ta thu được biểu thức tổng quát của d z, và tại điểm 0, 2 thì vi phân cấp một bằng 0.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch2-total-differential-approx',
                  role: 'related',
                  whyUsed: 'Kết nối đạo hàm riêng của hàm ẩn với vi phân toàn phần cấp 1: dz = z\'_x dx + z\'_y dy.',
                  mappings: [
                    { symbolLatex: tex`dz`, expressionLatex: tex`\frac{(2x - yz)\,dx - xz\,dy}{e^z + xy}`, note: 'Vi phân toàn phần của hàm ẩn' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hai đạo hàm riêng $z'_x$ và $z'_y$ của hàm ẩn LUÔN có chung mẫu số $F'_z$.`,
                whyThisStep: tex`Gộp chung một mẫu làm biểu thức $dz$ cực kỳ gọn gàng.`,
                pitfallToAvoid: tex`Ghi rõ cả biểu thức tổng quát $dz$ lẫn giá trị tại điểm $M_0$ để đảm bảo không sót ý nào của đề thi.`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc2-ch2-q-implicit-01',
          question: tex`Cho hàm ẩn một biến $y = y(x)$ xác định bởi phương trình $x^3 + y^3 - 3xy = 0$ (Lá Descartes). Công thức đạo hàm $y'_x$ tại các điểm có $y^2 - x \neq 0$ là:`,
          options: [
            tex`$y'_x = \frac{x^2 - y}{y^2 - x}$`,
            tex`$y'_x = -\frac{x^2 - y}{y^2 - x} = \frac{y - x^2}{y^2 - x}$`,
            tex`$y'_x = -\frac{y^2 - x}{x^2 - y}$`,
            tex`$y'_x = \frac{x^2}{y^2}$`
          ],
          correctIndex: 1,
          explanation: tex`Đặt $F(x, y) = x^3 + y^3 - 3xy = 0$. Ta có $F'_x = 3x^2 - 3y = 3(x^2 - y)$ và $F'_y = 3y^2 - 3x = 3(y^2 - x)$. Suy ra $y'_x = -\frac{F'_x}{F'_y} = -\frac{x^2 - y}{y^2 - x} = \frac{y - x^2}{y^2 - x}$.`
        },
        {
          id: 'tcc2-ch2-q-implicit-02',
          question: tex`Cho hàm ẩn $z = z(x, y)$ xác định bởi $z^3 + 3xz - y^2 = 0$. Giá trị của $z'_y$ tại điểm $M_0(0, 1, 1)$ bằng bao nhiêu?`,
          options: [
            tex`$-\frac{2}{3}$`,
            tex`$\frac{2}{3}$`,
            tex`$\frac{1}{3}$`,
            tex`$0$`
          ],
          correctIndex: 1,
          explanation: tex`Đặt $F(x, y, z) = z^3 + 3xz - y^2 = 0 \implies F'_y = -2y$ và $F'_z = 3z^2 + 3x$. Áp dụng công thức: $z'_y = -\frac{F'_y}{F'_z} = -\frac{-2y}{3z^2 + 3x} = \frac{2y}{3z^2 + 3x}$. Thay $(0, 1, 1)$ vào được $\frac{2\cdot 1}{3\cdot 1^2 + 0} = \frac{2}{3}$.`
        }
      ]
    },

    // =========================================================================
    // 5. VECTOR GRADIENT & ĐẠO HÀM THEO HƯỚNG
    // =========================================================================
    {
      id: 'tcc2-ch2-directional-derivative-gradient',
      kind: 'main',
      courseId: 'tcc2',
      chapterId: 'tcc2-ch2-partial-derivatives',
      order: 5,
      title: 'Vector Gradient và Đạo hàm theo hướng của trường vô hướng',
      shortTitle: 'Đạo hàm theo hướng & Gradient',
      universityTopic: 'Giải tích nhiều biến — Vector Gradient & Đạo hàm theo hướng',
      level: 'trung-binh',
      formulaLatex: tex`\nabla f(M_0) = \operatorname{grad} f(M_0) = \left(f'_x, f'_y, f'_z\right)\Big|_{M_0}; \qquad \frac{\partial f}{\partial \vec{l}}(M_0) = \nabla f(M_0) \cdot \vec{e}_l = f'_x \cos\alpha + f'_y \cos\beta + f'_z \cos\gamma`,
      conditionsLatex: tex`\vec{e}_l = \frac{\vec{l}}{\|\vec{l}\|} = (\cos\alpha, \cos\beta, \cos\gamma) \text{ BẮT BUỘC phải là vector ĐƠN VỊ } \left(\|\vec{e}_l\| = \sqrt{\cos^2\alpha + \cos^2\beta + \cos^2\gamma} = 1\right)`,
      plainLanguage: tex`Đạo hàm riêng $f'_x$ chỉ đo độ dốc sườn núi khi đi thẳng hướng Đông (trục $Ox$), $f'_y$ chỉ đo độ dốc khi đi thẳng hướng Bắc (trục $Oy$). Thế nếu bạn đi xiên theo một hướng la bàn $\vec{l}$ bất kỳ thì sườn núi dốc bao nhiêu? Đó chính là "Đạo hàm theo hướng $\vec{l}$"! Để tính nó cực nhanh, bạn gom các đạo hàm riêng thành "Vector Gradient" $\nabla f = (f'_x, f'_y, f'_z)$, rồi lấy tích vô hướng với vector ĐƠN VỊ chỉ hướng $\vec{e}_l = \frac{\vec{l}}{\|\vec{l}\|}$. Đặc biệt: chính hướng của $\nabla f$ là hướng sườn núi DỐC LÊN NHANH NHẤT (với tốc độ tăng cực đại bằng $\|\nabla f\|$), chính là nguyên lý của thuật toán Gradient Descent trong Trí tuệ nhân tạo!`,
      miniExampleLatex: tex`f(x,y)=x^2+y^2,\; M_0(1,2),\; \vec{l}=(3,4) \implies \nabla f(1,2)=(2,4),\; \vec{e}_l=\left(\frac{3}{5},\frac{4}{5}\right) \implies \frac{\partial f}{\partial \vec{l}} = 2\cdot\frac{3}{5}+4\cdot\frac{4}{5}=\frac{22}{5}`,
      miniExampleNote: tex`Luôn phải chia $\vec{l} = (3, 4)$ cho độ dài $\|\vec{l}\| = \sqrt{3^2+4^2} = 5$ để thành vector đơn vị $\vec{e}_l$ trước khi nhân vô hướng!`,
      variants: [
        {
          title: 'Trường hợp 2 chiều trên mặt phẳng Oxy với góc định hướng φ',
          latex: tex`\nabla f(x_0, y_0) = \left(f'_x(x_0, y_0),\; f'_y(x_0, y_0)\right); \qquad \frac{\partial f}{\partial \vec{l}}(M_0) = f'_x(M_0)\cos\varphi + f'_y(M_0)\sin\varphi`,
          note: tex`Nếu đề cho hướng $\vec{l}$ tạo với tia $Ox$ một góc $\varphi$, thì $\vec{e}_l = (\cos\varphi, \sin\varphi)$ đã tự động có độ dài bằng $1$!`
        },
        {
          title: 'Hướng tăng nhanh nhất và Tốc độ biến thiên lớn nhất / nhỏ nhất',
          latex: tex`\max_{\vec{l}} \frac{\partial f}{\partial \vec{l}}(M_0) = \|\nabla f(M_0)\| \text{ (khi } \vec{l} \uparrow\uparrow \nabla f\text{)}; \qquad \min_{\vec{l}} \frac{\partial f}{\partial \vec{l}}(M_0) = -\|\nabla f(M_0)\| \text{ (khi } \vec{l} \uparrow\downarrow \nabla f\text{)}`,
          note: tex`Vì $\nabla f \cdot \vec{e}_l = \|\nabla f\| \cdot 1 \cdot \cos\theta$, giá trị đạt cực đại $\|\nabla f\|$ khi góc $\theta = 0^\circ$ (đi cùng hướng $\nabla f$) và cực tiểu $-\|\nabla f\|$ khi $\theta = 180^\circ$ (đi ngược hướng $-\nabla f$).`
        },
        {
          title: 'Hướng đi từ điểm M₀ đến điểm M₁',
          latex: tex`\vec{l} = \overrightarrow{M_0 M_1} = (x_1 - x_0,\; y_1 - y_0,\; z_1 - z_0) \implies \vec{e}_l = \frac{\overrightarrow{M_0 M_1}}{\|\overrightarrow{M_0 M_1}\|}`,
          note: tex`Lấy tọa độ điểm NGỌN $M_1$ trừ tọa độ điểm GỐC $M_0$, sau đó chuẩn hóa chia cho độ dài đoạn $M_0 M_1$.`
        }
      ],
      patternRecognition: [
        tex`Đề bài yêu cầu "Tính đạo hàm của hàm số $u = f(x, y, z)$ tại điểm $M_0$ theo hướng vector $\vec{l}$ (hoặc theo hướng từ $M_0$ đến $M_1$)".`,
        tex`Đề bài hỏi "Tại điểm $M_0$, hàm số tăng nhanh nhất theo hướng nào và tốc độ tăng lớn nhất đó bằng bao nhiêu?".`,
        tex`Tìm vector $\operatorname{grad} u$ hoặc $\nabla u$ tại một điểm cho trước.`
      ],
      patternKeywords: [
        'dao ham theo huong',
        'vector gradient',
        'grad f',
        'nabla f',
        'huong tang nhanh nhat',
        'cosin chi huong'
      ],
      examTips: [
        tex`Phản xạ đầu tiên khi đọc thấy $\vec{l} = (a, b, c)$: TÍNH NGAY độ dài $\|\vec{l}\| = \sqrt{a^2 + b^2 + c^2}$ và lập $\vec{e}_l = \frac{1}{\|\vec{l}\|}(a, b, c)$! 9 trên 10 đề thi cố tình cho $\vec{l}$ có độ dài khác $1$ (như $(1, 2, 2)$ độ dài $3$, hay $(3, -4)$ độ dài $5$) để bẫy sinh viên quên chia cho độ dài!`,
        tex`Nếu đề hỏi "Tốc độ tăng lớn nhất tại $M_0$" thì đáp số là một CON SỐ DƯƠNG $\|\nabla f(M_0)\|$; còn nếu hỏi "Hướng tăng nhanh nhất tại $M_0$" thì đáp số là một VECTOR $\nabla f(M_0)$ (hoặc vector đơn vị cùng chiều $\frac{\nabla f(M_0)}{\|\nabla f(M_0)\|}$).`
      ],
      classicMistakes: [
        tex`Quên chuẩn hóa vector $\vec{l}$ về độ dài bằng $1$ — lấy thẳng $\nabla f(M_0) \cdot \vec{l}$ làm kết quả bị phóng đại gấp $\|\vec{l}\|$ lần!`,
        tex`Lấy ngược hướng $\overrightarrow{M_0 M_1}$: khi đi từ $M_0$ đến $M_1$ phải lấy $M_1 - M_0$, nhưng lại lấy nhầm $M_0 - M_1$ làm kết quả đạo hàm theo hướng bị đổi ngược dấu âm/dương.`
      ],
      prerequisiteIds: [
        'pre-rad-nth-rules',
        'pre-arith-frac-common',
        'pre-deriv-power-rad',
        'pre-deriv-exp-log'
      ],
      relatedFormulaIds: [
        'tcc2-ch2-partial-derivatives-schwarz',
        'tcc2-ch2-tangent-plane-normal-line'
      ],
      workedExamples: [
        {
          id: 'tcc2-ch2-ex-grad-01',
          difficulty: 'trung-binh',
          title: 'Tính Gradient, đạo hàm theo hướng từ A đến B và tốc độ tăng cực đại',
          problemStatement: 'Cho trường vô hướng u(x, y, z) = x²y + yz³ - 2z. Tính đạo hàm của u tại điểm A(1, 2, -1) theo hướng đi từ A đến B(3, 1, 1), đồng thời tìm tốc độ tăng lớn nhất của u tại A.',
          problemLatex: tex`u(x, y, z) = x^2 y + y z^3 - 2z; \quad A(1, 2, -1),\; B(3, 1, 1). \quad \text{Tính } \frac{\partial u}{\partial \overrightarrow{AB}}(A) \text{ và } \max_{\vec{l}} \frac{\partial u}{\partial \vec{l}}(A).`,
          goalSummary: 'Tính 3 đạo hàm riêng tại A để lập ∇u(A), tìm vector AB và chuẩn hóa thành vector đơn vị e_l, sau đó lấy tích vô hướng ∇u(A)·e_l và tính độ dài ||∇u(A)||.',
          finalAnswerLatex: tex`\nabla u(A) = (4, 0, 4); \quad \frac{\partial u}{\partial \overrightarrow{AB}}(A) = \frac{16}{3}; \quad \max_{\vec{l}} \frac{\partial u}{\partial \vec{l}}(A) = \|\nabla u(A)\| = 4\sqrt{2}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Tính ba đạo hàm riêng cấp một u\'_x, u\'_y, u\'_z của hàm ba biến',
              actionTag: 'Tính đạo hàm riêng',
              latex: tex`\begin{cases} u'_x = (x^2 y + yz^3 - 2z)'_x = \hlR{2xy} \\ u'_y = (x^2 y + yz^3 - 2z)'_y = \hlR{x^2 + z^3} \\ u'_z = (x^2 y + yz^3 - 2z)'_z = \hlR{3yz^2 - 2} \end{cases}`,
              transitionLabel: 'Đề bài xuất phát → Đạo hàm riêng theo x, y, z',
              explanation: tex`Lần lượt lấy đạo hàm riêng của $u(x, y, z) = x^2 y + yz^3 - 2z$ theo từng biến (coi hai biến còn lại là hằng số): $u'_x = 2xy$, $u'_y = x^2 + z^3$, và $u'_z = 3yz^2 - 2$.`,
              narrationText: 'Bước một, tính ba đạo hàm riêng cấp một của hàm u: u phẩy x bằng 2 x y, u phẩy y bằng x bình cộng z mũ 3, và u phẩy z bằng 3 y z bình trừ 2.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch2-partial-derivatives-schwarz',
                  role: 'related',
                  whyUsed: 'Tính các đạo hàm riêng cấp 1 của hàm ba biến.',
                  mappings: [
                    { symbolLatex: tex`u'_x, u'_y, u'_z`, expressionLatex: tex`2xy,\; x^2 + z^3,\; 3yz^2 - 2`, note: 'Ba thành phần của vector Gradient' }
                  ]
                },
                {
                  formulaId: 'pre-deriv-power-rad',
                  role: 'prerequisite',
                  whyUsed: 'Đạo hàm lũy thừa (x^2)\'=2x, (y)\'=1, (z^3)\'=3z^2.',
                  mappings: [
                    { symbolLatex: tex`(z^3)'`, expressionLatex: tex`3z^2`, note: 'Hạ mũ 3 xuống trước' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hàm 3 biến nên vector Gradient sẽ có đủ 3 tọa độ $(u'_x, u'_y, u'_z)$.`,
                whyThisStep: tex`Tìm biểu thức tổng quát của 3 thành phần Gradient trước khi thay số.`,
                pitfallToAvoid: tex`Ở $u'_z$, đừng quên hạng tử cuối cùng $-2z$ có đạo hàm theo $z$ bằng $-2$!`
              }
            },
            {
              stepIndex: 2,
              title: 'Thay tọa độ điểm A(1, 2, -1) để xác định vector Gradient ∇u(A)',
              actionTag: 'Tính Gradient tại A',
              latex: tex`\begin{cases} u'_x(A) = 2(1)(2) = \hlR{4} \\ u'_y(A) = 1^2 + (-1)^3 = 1 - 1 = \hlR{0} \\ u'_z(A) = 3(2)(-1)^2 - 2 = 6 - 2 = \hlR{4} \end{cases} \implies \hlR{\nabla u(A) = (4, 0, 4)}`,
              transitionLabel: 'Thay x = 1, y = 2, z = -1',
              explanation: tex`Thay tọa độ điểm gốc $A(1, 2, -1)$ vào ba đạo hàm riêng: chú ý $(-1)^3 = -1$ (mũ lẻ giữ dấu âm) nên $u'_y(A) = 1 - 1 = 0$, còn $(-1)^2 = +1$ (mũ chẵn thành dương) nên $u'_z(A) = 3\cdot 2 \cdot 1 - 2 = 4$. Vậy $\nabla u(A) = (4, 0, 4)$.`,
              narrationText: 'Bước hai, thay tọa độ điểm A là 1, 2, âm 1 vào ba đạo hàm riêng, ta tính được vector Gradient của u tại A có tọa độ là 4, 0, 4.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch2-directional-derivative-gradient',
                  role: 'primary',
                  whyUsed: 'Định nghĩa vector Gradient tại điểm A: ∇u(A) = (u\'_x(A), u\'_y(A), u\'_z(A)).',
                  mappings: [
                    { symbolLatex: tex`M_0`, expressionLatex: tex`A(1, 2, -1)`, note: 'Điểm xét đạo hàm theo hướng' },
                    { symbolLatex: tex`\nabla f(M_0)`, expressionLatex: tex`(4, 0, 4)`, note: 'Vector Gradient tại A' }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-mul',
                  role: 'prerequisite',
                  whyUsed: 'Tính lũy thừa số âm: (-1)^3 = -1 và (-1)^2 = +1.',
                  mappings: [
                    { symbolLatex: tex`(-1)^3,\; (-1)^2`, expressionLatex: tex`-1,\; +1`, note: 'Mũ lẻ âm, mũ chẵn dương' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Chỉ thay tọa độ điểm xuất phát $A$, KHÔNG thay tọa độ điểm $B$ vào Gradient!`,
                whyThisStep: tex`Điểm $B$ chỉ có vai trò định hướng la bàn $\overrightarrow{AB}$, còn độ dốc đang đo ngay dưới chân người đứng tại $A$.`,
                pitfallToAvoid: tex`Cẩn thận dấu của $z = -1$ khi mũ $3$ và mũ $2$.`
              }
            },
            {
              stepIndex: 3,
              title: 'Tính tọa độ vector chỉ hướng l = AB đi từ A đến B',
              actionTag: 'Tìm vector hướng AB',
              latex: tex`\vec{l} = \overrightarrow{AB} = (x_B - x_A,\; y_B - y_A,\; z_B - z_A) = (3 - 1,\; 1 - 2,\; 1 - (-1)) = \hlR{(2, -1, 2)}`,
              transitionLabel: 'Lấy tọa độ B(3, 1, 1) trừ tọa độ A(1, 2, -1)',
              explanation: tex`Hướng đi từ $A$ đến $B$ được biểu diễn bởi vector $\overrightarrow{AB}$ (lấy điểm ngọn $B$ trừ điểm gốc $A$): $3 - 1 = 2$, $1 - 2 = -1$, và $1 - (-1) = 1 + 1 = 2$. Vậy $\vec{l} = (2, -1, 2)$.`,
              narrationText: 'Bước ba, tìm tọa độ vector chỉ hướng A B bằng cách lấy tọa độ điểm cuối B trừ tọa độ điểm đầu A, ta được vector l bằng 2, âm 1, 2.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch2-directional-derivative-gradient',
                  role: 'primary',
                  whyUsed: 'Xác định vector chỉ hướng đi từ M_0 (điểm A) đến M_1 (điểm B).',
                  mappings: [
                    { symbolLatex: tex`\vec{l}`, expressionLatex: tex`\overrightarrow{AB} = (2, -1, 2)`, note: 'Vector hướng chưa chuẩn hóa' }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Trừ một số âm tương đương cộng số dương: 1 - (-1) = 1 + 1 = 2.',
                  mappings: [
                    { symbolLatex: tex`1 - (-1)`, expressionLatex: tex`1 + 1 = 2`, note: 'Phá ngoặc hai dấu trừ thành cộng' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Chỗ $z_B - z_A = 1 - (-1)$ có hai dấu trừ liên tiếp!`,
                whyThisStep: tex`Tìm ra đúng bộ 3 tỷ lệ hướng đi trong không gian.`,
                pitfallToAvoid: tex`Đừng nhẩm vội $1 - (-1) = 0$! Nếu thành $0$ thì độ dài vector sẽ thành $\sqrt{5}$ xấu hoắc thay vì số nguyên $3$ đẹp ngay bước sau.`
              }
            },
            {
              stepIndex: 4,
              title: 'Tính độ dài ||l|| và chuẩn hóa thành vector đơn vị e_l (3 cosin chỉ hướng)',
              actionTag: 'Chuẩn hóa vector đơn vị',
              latex: tex`\|\vec{l}\| = \sqrt{2^2 + (-1)^2 + 2^2} = \sqrt{4 + 1 + 4} = \sqrt{9} = \hlA{3} \implies \hlR{\vec{e}_l = \frac{\vec{l}}{\|\vec{l}\|} = \left(\frac{2}{3},\; -\frac{1}{3},\; \frac{2}{3}\right)}`,
              transitionLabel: 'Chia vector l cho độ dài ||l|| = 3',
              explanation: tex`Bước SỐNG CÒN: Tính độ dài $\|\vec{l}\| = \sqrt{2^2 + (-1)^2 + 2^2} = \sqrt{9} = 3 \neq 1$. Chia từng tọa độ của $\vec{l}$ cho $3$, ta được vector đơn vị $\vec{e}_l = (\cos\alpha, \cos\beta, \cos\gamma) = \left(\frac{2}{3}, -\frac{1}{3}, \frac{2}{3}\right)$.`,
              narrationText: 'Bước bốn, bước quan trọng nhất là tính độ dài vector l bằng căn bậc hai của 4 cộng 1 cộng 4 bằng 3. Chia từng thành phần của l cho 3, ta được vector đơn vị e l bằng 2 phần 3, âm 1 phần 3, 2 phần 3.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch2-directional-derivative-gradient',
                  role: 'primary',
                  whyUsed: 'Chuẩn hóa vector hướng về độ dài bằng 1 để tìm các cosin chỉ hướng.',
                  mappings: [
                    { symbolLatex: tex`(\cos\alpha, \cos\beta, \cos\gamma)`, expressionLatex: tex`\left(\frac{2}{3}, -\frac{1}{3}, \frac{2}{3}\right)`, note: 'Vector đơn vị chỉ hướng' }
                  ]
                },
                {
                  formulaId: 'pre-rad-nth-rules',
                  role: 'prerequisite',
                  whyUsed: 'Tính căn bậc hai √9 = 3.',
                  mappings: [
                    { symbolLatex: tex`\sqrt{9}`, expressionLatex: tex`3`, note: 'Độ dài đoạn thẳng AB' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`$\|\vec{l}\| = 3 \neq 1$, nghĩa là nếu quên bước này đáp số của bạn sẽ sai gấp 3 lần!`,
                whyThisStep: tex`Đạo hàm theo hướng chỉ được đo trên mỗi $1$ đơn vị quãng đường dịch chuyển, nên bắt buộc vector hướng phải dài đúng $1$ đơn vị.`,
                pitfallToAvoid: tex`Khi tính độ dài dưới căn, mọi bình phương đều DƯƠNG: $(-1)^2 = +1$ (đừng viết $-1$ dưới dấu căn!).`
              }
            },
            {
              stepIndex: 5,
              title: 'Lấy tích vô hướng ∇u(A) · e_l để tìm đạo hàm theo hướng AB',
              actionTag: 'Nhân vô hướng ∇u(A)·e_l',
              latex: tex`\frac{\partial u}{\partial \overrightarrow{AB}}(A) = \hlA{\nabla u(A)} \cdot \hlA{\vec{e}_l} = 4\cdot\left(\frac{2}{3}\right) + 0\cdot\left(-\frac{1}{3}\right) + 4\cdot\left(\frac{2}{3}\right) = \frac{8}{3} + 0 + \frac{8}{3} = \hlR{\frac{16}{3}}`,
              transitionLabel: 'Nhân hoành-hoành + tung-tung + cao-cao',
              explanation: tex`Áp dụng công thức tích vô hướng giữa $\nabla u(A) = (4, 0, 4)$ và $\vec{e}_l = \left(\frac{2}{3}, -\frac{1}{3}, \frac{2}{3}\right)$: nhân từng cặp tọa độ tương ứng rồi cộng lại được $\frac{8}{3} + 0 + \frac{8}{3} = \frac{16}{3} > 0$ (nghĩa là đi từ $A$ về phía $B$ thì trường $u$ đang tăng với tốc độ $\frac{16}{3}$).`,
              narrationText: 'Bước năm, lấy tích vô hướng của vector Gradient tại A với vector đơn vị e l: 4 nhân 2 phần 3 cộng 0 nhân âm 1 phần 3 cộng 4 nhân 2 phần 3, thu được đạo hàm theo hướng A B bằng 16 phần 3.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch2-directional-derivative-gradient',
                  role: 'primary',
                  whyUsed: 'Công thức đạo hàm theo hướng bằng tích vô hướng của Gradient và vector đơn vị.',
                  mappings: [
                    { symbolLatex: tex`\nabla f(M_0) \cdot \vec{e}_l`, expressionLatex: tex`(4, 0, 4) \cdot \left(\frac{2}{3}, -\frac{1}{3}, \frac{2}{3}\right) = \frac{16}{3}`, note: 'Kết quả là một số vô hướng' }
                  ]
                },
                {
                  formulaId: 'pre-arith-frac-common',
                  role: 'prerequisite',
                  whyUsed: 'Cộng hai phân số cùng mẫu 8/3 + 8/3 = 16/3.',
                  mappings: [
                    { symbolLatex: tex`\frac{8}{3} + \frac{8}{3}`, expressionLatex: tex`\frac{16}{3}`, note: 'Tổng hai phân số cùng mẫu 3' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đạo hàm theo hướng là một CON SỐ ($\frac{16}{3}$), không phải một vector!`,
                whyThisStep: tex`Tích vô hướng gộp 3 thành phần lại thành một con số tốc độ biến thiên duy nhất.`,
                pitfallToAvoid: tex`Đừng ghi đáp số đạo hàm theo hướng dưới dạng tọa độ vector $\left(\frac{8}{3}, 0, \frac{8}{3}\right)$ — phải CỘNG 3 tích đó lại!`
              }
            },
            {
              stepIndex: 6,
              title: 'Tính độ dài ||∇u(A)|| để tìm tốc độ tăng lớn nhất của u tại A',
              actionTag: 'Tính tốc độ tăng cực đại',
              latex: tex`\max_{\vec{l}} \frac{\partial u}{\partial \vec{l}}(A) = \hlA{\|\nabla u(A)\|} = \sqrt{4^2 + 0^2 + 4^2} = \sqrt{16 + 16} = \sqrt{32} = \hlR{4\sqrt{2}}`,
              transitionLabel: 'Tính chuẩn Euclid của ∇u(A) = (4, 0, 4)',
              explanation: tex`Tại điểm $A$, hàm số $u$ tăng nhanh nhất theo chính hướng của vector $\nabla u(A) = (4, 0, 4)$, và tốc độ tăng lớn nhất đó bằng độ dài của vector Gradient: $\|\nabla u(A)\| = \sqrt{4^2 + 0^2 + 4^2} = \sqrt{32} = \sqrt{16 \cdot 2} = 4\sqrt{2} \approx 5{,}66$ (thấy rõ $\frac{16}{3} \approx 5{,}33 < 4\sqrt{2}$, hoàn toàn hợp lý!).`,
              narrationText: 'Bước sáu, tốc độ tăng lớn nhất của hàm u tại điểm A chính bằng độ dài của vector Gradient tại A, tức bằng căn bậc hai của 4 bình cộng 0 bình cộng 4 bình bằng căn 32, rút gọn thành 4 căn 2.',
              durationMs: 4600,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch2-directional-derivative-gradient',
                  role: 'primary',
                  whyUsed: 'Áp dụng tính chất cực đại của đạo hàm theo hướng: max (∂u/∂l) = ||∇u||.',
                  mappings: [
                    { symbolLatex: tex`\|\nabla f(M_0)\|`, expressionLatex: tex`\sqrt{4^2 + 0^2 + 4^2} = 4\sqrt{2}`, note: 'Tốc độ tăng cực đại tại A' }
                  ]
                },
                {
                  formulaId: 'pre-rad-nth-rules',
                  role: 'prerequisite',
                  whyUsed: 'Đưa thừa số chính phương ra ngoài dấu căn: √32 = √(16·2) = 4√2.',
                  mappings: [
                    { symbolLatex: tex`\sqrt{16 \cdot 2}`, expressionLatex: tex`4\sqrt{2}`, note: 'Rút gọn căn bậc hai' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`So sánh $\frac{16}{3} \approx 5{,}33 \le 4\sqrt{2} \approx 5{,}66$: đạo hàm theo hướng bất kỳ không bao giờ vượt quá $\|\nabla u\|$!`,
                whyThisStep: tex`Đây cũng là cách tự kiểm tra: nếu đạo hàm hướng bạn tính ở Bước 5 mà lớn hơn $\|\nabla u\|$ ở Bước 6 thì 100% bạn đã quên chia cho độ dài $\|\vec{l}\|$!`,
                pitfallToAvoid: tex`Nhớ rút gọn $\sqrt{32} = 4\sqrt{2}$ cho đẹp chuẩn đáp án.`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc2-ch2-q-grad-01',
          question: tex`Cho hàm số $f(x, y) = x^2 - 3xy$ và điểm $M_0(1, 2)$. Đạo hàm của $f$ tại $M_0$ theo hướng của vector $\vec{l} = (3, -4)$ bằng bao nhiêu?`,
          options: [
            tex`$0$`,
            tex`$-\frac{24}{5}$`,
            tex`$-24$`,
            tex`$\frac{6}{5}$`
          ],
          correctIndex: 0,
          explanation: tex`Ta có $f'_x = 2x - 3y \implies f'_x(1,2) = 2 - 6 = -4$; $f'_y = -3x \implies f'_y(1,2) = -3$. Vậy $\nabla f(1,2) = (-4, -3)$. Chuẩn hóa $\vec{e}_l = \frac{1}{5}(3, -4)$. Nhân vô hướng: $(-4)\cdot\frac{3}{5} + (-3)\cdot\left(-\frac{4}{5}\right) = -\frac{12}{5} + \frac{12}{5} = 0$ (hướng $\vec{l}$ vuông góc với $\nabla f$!).`
        },
        {
          id: 'tcc2-ch2-q-grad-02',
          question: tex`Tại điểm $M_0$, giả sử vector Gradient của hàm khả vi $f(x, y, z)$ là $\nabla f(M_0) = (1, -2, 2)$. Tốc độ giảm nhanh nhất (giá trị đạo hàm theo hướng nhỏ nhất) của hàm $f$ tại $M_0$ là:`,
          options: [
            tex`$3$`,
            tex`$-3$`,
            tex`$-9$`,
            tex`$0$`
          ],
          correctIndex: 1,
          explanation: tex`Độ dài $\|\nabla f(M_0)\| = \sqrt{1^2 + (-2)^2 + 2^2} = \sqrt{9} = 3$. Giá trị đạo hàm theo hướng đạt lớn nhất bằng $+3$ (theo hướng $\nabla f$) và đạt nhỏ nhất bằng $-\|\nabla f(M_0)\| = -3$ (theo hướng ngược lại $-\nabla f$).`
        }
      ]
    },

    // =========================================================================
    // 6. MẶT PHẲNG TIẾP DIỆN & PHÁP TUYẾN CỦA MẶT CONG
    // =========================================================================
    {
      id: 'tcc2-ch2-tangent-plane-normal-line',
      kind: 'main',
      courseId: 'tcc2',
      chapterId: 'tcc2-ch2-partial-derivatives',
      order: 6,
      title: 'Phương trình Mặt phẳng tiếp diện và Pháp tuyến của mặt cong trong không gian',
      shortTitle: 'Mặt phẳng tiếp diện & Pháp tuyến',
      universityTopic: 'Giải tích nhiều biến — Ứng dụng hình học của Đạo hàm riêng & Gradient',
      level: 'trung-binh',
      formulaLatex: tex`\begin{aligned} &F(x,y,z)=0:\quad F'_x(M_0)(x-x_0) + F'_y(M_0)(y-y_0) + F'_z(M_0)(z-z_0) = 0; \quad (d): \frac{x-x_0}{F'_x(M_0)} = \frac{y-y_0}{F'_y(M_0)} = \frac{z-z_0}{F'_z(M_0)} \\ &z = f(x,y):\quad z - z_0 = f'_x(x_0,y_0)(x - x_0) + f'_y(x_0,y_0)(y - y_0) \quad \big(\vec{n} = (f'_x, f'_y, -1)\big) \end{aligned}`,
      conditionsLatex: tex`M_0(x_0, y_0, z_0) \in (S) \text{ và vector pháp tuyến } \vec{n} = \nabla F(M_0) = \left(F'_x(M_0), F'_y(M_0), F'_z(M_0)\right) \neq (0, 0, 0)`,
      plainLanguage: tex`Với đường cong phẳng $y = f(x)$, tiếp xúc tại điểm $M_0$ là một đường thẳng tiếp tuyến. Sang không gian 3 chiều, đồ thị $z = f(x,y)$ hay mặt cong $F(x,y,z) = 0$ là một mặt vòm (như vỏ quả địa cầu), nên tiếp xúc êm ái với mặt vòm tại điểm $M_0$ là cả một tấm "Mặt phẳng tiếp diện", còn cây kim cắm thẳng đứng vuông góc với mặt vòm tại $M_0$ gọi là đường thẳng "Pháp tuyến". Điều kỳ diệu nhất: chính vector Gradient $\nabla F(M_0) = (F'_x, F'_y, F'_z)$ LÀ vector pháp tuyến $\vec{n}$ vuông góc với mặt cong! Có điểm đi qua $M_0$ và có vector pháp tuyến $\vec{n}$ rồi thì lắp thẳng công thức Hình giải tích Oxyz lớp 12 là xong!`,
      miniExampleLatex: tex`x^2 + y^2 + z^2 = 14 \text{ tại } M_0(1, 2, 3) \implies \vec{n} = (2, 4, 6) \parallel (1, 2, 3) \implies (P): 1(x-1) + 2(y-2) + 3(z-3) = 0`,
      miniExampleNote: tex`$\nabla F(1,2,3) = (2x, 2y, 2z)|_{(1,2,3)} = (2, 4, 6)$, rút gọn cho $2$ còn $\vec{n} = (1, 2, 3)$ để viết mặt phẳng và pháp tuyến cực gọn.`,
      variants: [
        {
          title: 'Chuyển mặt tường minh z = f(x, y) về dạng tổng quát F(x, y, z) = 0',
          latex: tex`z = f(x, y) \iff F(x, y, z) = f(x, y) - z = 0 \implies \vec{n} = \nabla F(M_0) = \left(f'_x(x_0, y_0),\; f'_y(x_0, y_0),\; -1\right)`,
          note: tex`Bạn chỉ cần nhớ DUY NHẤT công thức của $F(x, y, z) = 0$! Khi đề cho $z = f(x, y)$, chỉ việc chuyển $z$ sang phải thành $f(x, y) - z = 0$, khi đó $F'_z = -1$ tự khắc sinh ra đúng công thức của mặt tường minh!`
        },
        {
          title: 'Phương trình tham số của pháp tuyến khi có thành phần đạo hàm riêng bằng 0',
          latex: tex`(d): \begin{cases} x = x_0 + F'_x(M_0)\,t \\ y = y_0 + F'_y(M_0)\,t \\ z = z_0 + F'_z(M_0)\,t \end{cases} \quad (t \in \mathbb{R})`,
          note: tex`Nếu chẳng may một trong ba số $F'_x(M_0), F'_y(M_0), F'_z(M_0)$ bằng $0$, viết dạng chính tắc chia cho $0$ dễ gây hiểu nhầm — hãy chuyển sang viết phương trình tham số theo $t \in \mathbb{R}$ là an toàn và chuẩn xác tuyệt đối!`
        }
      ],
      patternRecognition: [
        tex`Đề bài yêu cầu "Viết phương trình mặt phẳng tiếp diện và pháp tuyến của mặt cong $(S)$ tại điểm $M_0$".`,
        tex`Đề bài tìm điểm trên mặt cong $(S)$ sao cho mặt phẳng tiếp diện tại đó song song với mặt phẳng $(Q): Ax + By + Cz + D = 0$ cho trước (tức $\nabla F(M_0) = k \cdot (A, B, C)$).`,
        tex`Liên hệ chặt chẽ với bài xấp xỉ tuyến tính: phương trình mặt phẳng tiếp diện $z = z_0 + f'_x(x_0,y_0)(x-x_0) + f'_y(x_0,y_0)(y-y_0)$ chính là đồ thị của hàm xấp xỉ vi phân!`
      ],
      patternKeywords: [
        'mat phang tiep dien',
        'phap tuyen cua mat cong',
        'vector phap tuyen',
        'nabla F',
        'tiep dien tai M0'
      ],
      examTips: [
        tex`Nếu vector pháp tuyến $\vec{n} = \nabla F(M_0)$ có thừa số chung (ví dụ $(4, -6, 2)$), bạn ĐƯỢC PHÉP chia gọn cho $2$ thành $\vec{n}_1 = (2, -3, 1)$ để viết cả mặt phẳng tiếp diện lẫn đường pháp tuyến cho số nhỏ, đẹp!`,
        tex`Nếu đề bài cho mặt $z = f(x, y)$ và chỉ cho hoành độ, tung độ $(x_0, y_0)$ của tiếp điểm mà chưa cho $z_0$, bước đầu tiên bạn phải thay $(x_0, y_0)$ vào hàm để tự tính cao độ $z_0 = f(x_0, y_0)$!`
      ],
      classicMistakes: [
        tex`Quên thay số tọa độ $M_0(x_0, y_0, z_0)$ vào $F'_x, F'_y, F'_z$: để nguyên biến $x, y, z$ trong hệ số pháp tuyến kiểu $2x(x - 1) + 2y(y - 2) + 2z(z - 3) = 0$ làm phương trình biến thành mặt bậc hai chứ không còn là mặt phẳng bậc nhất nữa!`,
        tex`Với mặt $z = f(x, y)$, nhớ nhầm cao độ thứ ba của vector pháp tuyến thành $+1$ (viết $\vec{n} = (f'_x, f'_y, +1)$ thay vì $(f'_x, f'_y, -1)$)!`
      ],
      prerequisiteIds: [
        'pre-alg-transpose',
        'pre-alg-distribute-factor',
        'pre-arith-sign-add',
        'pre-deriv-power-rad'
      ],
      relatedFormulaIds: [
        'tcc2-ch2-directional-derivative-gradient',
        'tcc2-ch2-total-differential-approx',
        'tcc2-ch2-implicit-differentiation'
      ],
      workedExamples: [
        {
          id: 'tcc2-ch2-ex-tangent-01',
          difficulty: 'de',
          title: 'Viết phương trình mặt phẳng tiếp diện và pháp tuyến của mặt cong bậc hai F(x, y, z) = 0',
          problemStatement: 'Viết phương trình mặt phẳng tiếp diện (P) và phương trình đường thẳng pháp tuyến (d) của mặt cong (S): x² + 2y² + 3z² - xy = 23 tại điểm M₀(1, -2, 2).',
          problemLatex: tex`(S):\; x^2 + 2y^2 + 3z^2 - xy = 23 \quad \text{tại điểm } M_0(1, -2, 2).`,
          goalSummary: 'Đưa mặt cong về dạng F(x, y, z) = 0, kiểm tra M₀ ∈ (S), tính vector pháp tuyến n = ∇F(M₀), sau đó lập phương trình mặt phẳng tiếp diện và đường pháp tuyến.',
          finalAnswerLatex: tex`(P):\; 4x - 9y + 12z - 46 = 0; \qquad (d):\; \frac{x - 1}{4} = \frac{y + 2}{-9} = \frac{z - 2}{12}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Chuyển vế lập hàm F(x, y, z) = 0 và kiểm tra tiếp điểm M₀ thuộc (S)',
              actionTag: 'Lập F(x, y, z) & Kiểm tra M₀',
              latex: tex`F(x, y, z) = \hlR{x^2 + 2y^2 + 3z^2 - xy - 23} = 0; \quad F(1, -2, 2) = 1 + 8 + 12 - (-2) - 23 = \hlA{0}`,
              transitionLabel: 'Đề bài xuất phát → Chuyển 23 sang vế trái',
              explanation: tex`Chuyển hằng số $23$ sang vế trái thành $-23$ để lập hàm mặt mức $F(x, y, z) = x^2 + 2y^2 + 3z^2 - xy - 23 = 0$. Kiểm tra nhanh tại $M_0(1, -2, 2)$: $1^2 + 2(-2)^2 + 3(2)^2 - 1(-2) - 23 = 1 + 8 + 12 + 2 - 23 = 0$, khẳng định $M_0$ đúng là tiếp điểm nằm trên mặt cong $(S)$.`,
              narrationText: 'Bước một, chuyển 23 sang vế trái để lập hàm F của x, y, z bằng 0. Thay tọa độ điểm M 0 là 1, âm 2, 2 vào kiểm tra thấy F bằng 0, xác nhận M 0 nằm trên mặt cong S.',
              durationMs: 4500,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch2-tangent-plane-normal-line',
                  role: 'primary',
                  whyUsed: 'Biểu diễn mặt cong dưới dạng mặt mức F(x, y, z) = 0.',
                  mappings: [
                    { symbolLatex: tex`F(x, y, z)`, expressionLatex: tex`x^2 + 2y^2 + 3z^2 - xy - 23`, note: 'Hàm xác định mặt cong (S)' },
                    { symbolLatex: tex`M_0`, expressionLatex: tex`(1, -2, 2)`, note: 'Tiếp điểm trên mặt cong' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mặt cong cho dưới dạng ẩn chứa cả $x^2, y^2, z^2$.`,
                whyThisStep: tex`Thói quen kiểm tra $F(M_0) = 0$ giúp phát hiện ngay nếu mình chép nhầm dấu tọa độ điểm $M_0$ từ đề thi!`,
                pitfallToAvoid: tex`Chú ý $-xy$ tại $(1, -2)$ là $-1\cdot(-2) = +2$ chứ không phải $-2$.`
              }
            },
            {
              stepIndex: 2,
              title: 'Tính ba đạo hàm riêng cấp một F\'_x, F\'_y, F\'_z',
              actionTag: 'Tính các đạo hàm riêng của F',
              latex: tex`\begin{cases} F'_x = (x^2 + 2y^2 + 3z^2 - xy - 23)'_x = \hlR{2x - y} \\ F'_y = (x^2 + 2y^2 + 3z^2 - xy - 23)'_y = \hlR{4y - x} \\ F'_z = (x^2 + 2y^2 + 3z^2 - xy - 23)'_z = \hlR{6z} \end{cases}`,
              transitionLabel: 'Đạo hàm F lần lượt theo x, y, z',
              explanation: tex`Lần lượt tính đạo hàm riêng của $F$ theo từng biến: theo $x$ có $(x^2)'_x = 2x$ và $(-xy)'_x = -y$ nên $F'_x = 2x - y$; theo $y$ có $(2y^2)'_y = 4y$ và $(-xy)'_y = -x$ nên $F'_y = 4y - x$; theo $z$ chỉ có $(3z^2)'_z = 6z$.`,
              narrationText: 'Bước hai, tính ba đạo hàm riêng của F: F phẩy x bằng 2 x trừ y, F phẩy y bằng 4 y trừ x, và F phẩy z bằng 6 z.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch2-partial-derivatives-schwarz',
                  role: 'related',
                  whyUsed: 'Tính đạo hàm riêng cấp 1 của hàm ba biến F(x, y, z).',
                  mappings: [
                    { symbolLatex: tex`F'_x, F'_y, F'_z`, expressionLatex: tex`2x - y,\; 4y - x,\; 6z`, note: 'Ba thành phần của ∇F' }
                  ]
                },
                {
                  formulaId: 'pre-deriv-power-rad',
                  role: 'prerequisite',
                  whyUsed: 'Đạo hàm (x^2)\'=2x, (2y^2)\'=4y, (3z^2)\'=6z.',
                  mappings: [
                    { symbolLatex: tex`(3z^2)'`, expressionLatex: tex`6z`, note: '3 · 2z = 6z' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Hạng tử chéo $-xy$ đóng góp vào cả $F'_x$ (ra $-y$) lẫn $F'_y$ (ra $-x$).`,
                whyThisStep: tex`Tìm biểu thức tổng quát của vector Gradient $\nabla F$.`,
                pitfallToAvoid: tex`Đừng bỏ quên hạng tử $-xy$ khi tính $F'_x$ và $F'_y$!`
              }
            },
            {
              stepIndex: 3,
              title: 'Thay tọa độ M₀(1, -2, 2) tìm vector pháp tuyến n = ∇F(M₀)',
              actionTag: 'Tìm vector pháp tuyến n',
              latex: tex`\begin{cases} F'_x(M_0) = 2(1) - (-2) = \hlR{4} \\ F'_y(M_0) = 4(-2) - 1 = \hlR{-9} \\ F'_z(M_0) = 6(2) = \hlR{12} \end{cases} \implies \vec{n} = \nabla F(M_0) = \hlR{(4, -9, 12)}`,
              transitionLabel: 'Thay x₀ = 1, y₀ = -2, z₀ = 2',
              explanation: tex`Thay $x_0 = 1, y_0 = -2, z_0 = 2$ vào ba đạo hàm riêng: $F'_x(M_0) = 2 + 2 = 4$, $F'_y(M_0) = -8 - 1 = -9$, $F'_z(M_0) = 12$. Vì $\vec{n} = (4, -9, 12) \neq (0, 0, 0)$, đây chính là vector pháp tuyến của mặt phẳng tiếp diện $(P)$ và đồng thời là vector chỉ phương của pháp tuyến $(d)$.`,
              narrationText: 'Bước ba, thay tọa độ M 0 là 1, âm 2, 2 vào ba đạo hàm riêng, ta tìm được vector pháp tuyến của mặt cong tại M 0 là n bằng 4, âm 9, 12.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch2-directional-derivative-gradient',
                  role: 'related',
                  whyUsed: 'Vector Gradient ∇F(M_0) vuông góc với mặt mức F(x, y, z) = 0 tại M_0.',
                  mappings: [
                    { symbolLatex: tex`\nabla F(M_0)`, expressionLatex: tex`(4, -9, 12)`, note: 'Vector pháp tuyến của mặt cong' }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Tính 2 - (-2) = 2 + 2 = 4 và -8 - 1 = -9.',
                  mappings: [
                    { symbolLatex: tex`2 - (-2)`, expressionLatex: tex`4`, note: 'Hoành độ pháp tuyến' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Bộ ba số $(4, -9, 12)$ không có ước chung lớn hơn $1$ nên giữ nguyên.`,
                whyThisStep: tex`Một vector $\vec{n}$ dùng được cho cả 2 câu hỏi: làm vector pháp tuyến cho mặt phẳng $(P)$ và làm vector chỉ phương cho đường thẳng $(d)$!`,
                pitfallToAvoid: tex`Với đường pháp tuyến $(d)$, KHÔNG cần chia cho độ dài $\|\vec{n}\|$ như bài đạo hàm theo hướng (vì phương trình đường thẳng chỉ cần tỷ lệ chỉ phương).`
              }
            },
            {
              stepIndex: 4,
              title: 'Thiết lập phương trình mặt phẳng tiếp diện (P) qua M₀ có VTPT n',
              actionTag: 'Lập phương trình tiếp diện',
              latex: tex`(P):\; \hlA{4}(x - \hlA{1}) \hlA{- 9}(y - (\hlA{-2})) + \hlA{12}(z - \hlA{2}) = 0 \iff 4(x - 1) - 9(y + 2) + 12(z - 2) = 0`,
              transitionLabel: 'Áp dụng A(x - x₀) + B(y - y₀) + C(z - z₀) = 0',
              explanation: tex`Áp dụng phương trình mặt phẳng đi qua $M_0(1, -2, 2)$ nhận $\vec{n} = (4, -9, 12)$ làm vector pháp tuyến. Chú ý chỗ $y - y_0 = y - (-2) = y + 2$.`,
              narrationText: 'Bước bốn, lắp điểm đi qua M 0 và vector pháp tuyến 4, âm 9, 12 vào công thức mặt phẳng tiếp diện, lưu ý y trừ âm 2 đổi thành y cộng 2.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch2-tangent-plane-normal-line',
                  role: 'primary',
                  whyUsed: 'Công thức mặt phẳng tiếp diện của mặt cong F(x, y, z) = 0 tại M_0.',
                  mappings: [
                    { symbolLatex: tex`(F'_x, F'_y, F'_z)|_{M_0}`, expressionLatex: tex`(4, -9, 12)`, note: 'Hệ số A, B, C của mặt phẳng' },
                    { symbolLatex: tex`(x_0, y_0, z_0)`, expressionLatex: tex`(1, -2, 2)`, note: 'Tọa độ tiếp điểm' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Tọa độ âm $y_0 = -2$ biến $(y - y_0)$ thành $(y + 2)$.`,
                whyThisStep: tex`Viết bước trung gian có ngoặc trước khi nhân bung ra giúp tránh 99% lỗi sai dấu hằng số tự do.`,
                pitfallToAvoid: tex`Rất nhiều bạn viết nhầm $y - 2$ thay vì $y + 2$ khi thấy $y_0 = -2$!`
              }
            },
            {
              stepIndex: 5,
              title: 'Nhân phân phối và thu gọn hằng số phương trình mặt phẳng tiếp diện (P)',
              actionTag: 'Thu gọn phương trình (P)',
              latex: tex`(P):\; 4x \hlT{- 4} - 9y \hlT{- 18} + 12z \hlT{- 24} = 0 \iff \hlR{4x - 9y + 12z - 46 = 0}`,
              transitionLabel: 'Nhân bung ngoặc và gom -4 - 18 - 24 = -46',
              explanation: tex`Nhân phân phối phá ngoặc: $4(x - 1) = 4x - 4$, $-9(y + 2) = -9y - 18$, $12(z - 2) = 12z - 24$. Gom ba hằng số tự do: $-4 - 18 - 24 = -46$. Ta thu được phương trình tổng quát $(P): 4x - 9y + 12z - 46 = 0$.`,
              narrationText: 'Bước năm, nhân phân phối phá ngoặc và gom các hằng số âm 4 trừ 18 trừ 24 bằng âm 46, ta được phương trình mặt phẳng tiếp diện là 4 x trừ 9 y cộng 12 z trừ 46 bằng 0.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Nhân phân phối a(b + c) = ab + ac để phá các ngoặc đơn.',
                  mappings: [
                    { symbolLatex: tex`-9(y + 2)`, expressionLatex: tex`-9y - 18`, note: 'Nhân -9 vào cả hai hạng tử' }
                  ]
                },
                {
                  formulaId: 'pre-arith-sign-add',
                  role: 'prerequisite',
                  whyUsed: 'Cộng ba số cùng dấu âm: -4 - 18 - 24 = -(4 + 18 + 24) = -46.',
                  mappings: [
                    { symbolLatex: tex`-4 - 18 - 24`, expressionLatex: tex`-46`, note: 'Hệ số tự do D của mặt phẳng' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Kiểm tra lại bằng cách thay $M_0(1, -2, 2)$ vào $(P)$: $4(1) - 9(-2) + 12(2) - 46 = 4 + 18 + 24 - 46 = 0$ (chuẩn xác 100%!).`,
                whyThisStep: tex`Mẹo thay lại tọa độ $M_0$ vào phương trình cuối cùng chỉ mất 3 giây nhưng đảm bảo bạn không thể cộng sai hằng số $-46$!`,
                pitfallToAvoid: tex`Khi nhân $-9(y + 2)$ nhớ ra $-9y - 18$ chứ không phải $-9y + 18$.`
              }
            },
            {
              stepIndex: 6,
              title: 'Viết phương trình chính tắc (và tham số) của pháp tuyến (d)',
              actionTag: 'Lập phương trình pháp tuyến',
              latex: tex`(d):\; \hlR{\frac{x - 1}{4} = \frac{y + 2}{-9} = \frac{z - 2}{12}} \qquad \left(\text{hay dạng tham số } \begin{cases} x = 1 + 4t \\ y = -2 - 9t \\ z = 2 + 12t \end{cases},\; t \in \mathbb{R}\right)`,
              transitionLabel: 'Đường thẳng qua M₀ có VTCP u = n = (4, -9, 12)',
              explanation: tex`Đường thẳng pháp tuyến $(d)$ vuông góc với mặt phẳng tiếp diện $(P)$ tại $M_0(1, -2, 2)$ nên nhận luôn $\vec{n} = (4, -9, 12)$ làm vector chỉ phương. Do cả 3 thành phần đều khác $0$, ta viết gọn dưới dạng chính tắc $\frac{x - 1}{4} = \frac{y + 2}{-9} = \frac{z - 2}{12}$.`,
              narrationText: 'Bước sáu, đường thẳng pháp tuyến đi qua điểm M 0 và nhận vector n bằng 4, âm 9, 12 làm vector chỉ phương, nên có phương trình chính tắc là x trừ 1 chia 4 bằng y cộng 2 chia âm 9 bằng z trừ 2 chia 12.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch2-tangent-plane-normal-line',
                  role: 'primary',
                  whyUsed: 'Công thức phương trình chính tắc của đường thẳng pháp tuyến với mặt cong tại M_0.',
                  mappings: [
                    { symbolLatex: tex`\frac{x-x_0}{F'_x} = \frac{y-y_0}{F'_y} = \frac{z-z_0}{F'_z}`, expressionLatex: tex`\frac{x-1}{4} = \frac{y+2}{-9} = \frac{z-2}{12}`, note: 'Phương trình chính tắc pháp tuyến' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Ba tử số $(x - 1), (y + 2), (z - 2)$ giống hệt 3 ngoặc ở Bước 4, còn ba mẫu số $4, -9, 12$ chính là 3 hệ số đứng trước 3 ngoặc đó!`,
                whyThisStep: tex`Nhận ra sự tương ứng này giúp bạn viết xong phương trình pháp tuyến chỉ trong 2 giây sau khi đã có mặt phẳng tiếp diện.`,
                pitfallToAvoid: tex`Trên tử của phương trình chính tắc phải là dấu TRỪ tọa độ điểm $(x - x_0)$, không phải cộng!`
              }
            }
          ]
        },
        {
          id: 'tcc2-ch2-ex-tangent-02',
          difficulty: 'trung-binh',
          title: 'Viết tiếp diện và pháp tuyến của mặt tường minh z = f(x, y) khi có thành phần bằng 0',
          problemStatement: 'Viết phương trình mặt phẳng tiếp diện và đường pháp tuyến của mặt cong z = e^(x - 2y) + x² tại điểm có hoành độ x₀ = 2, tung độ y₀ = 1.',
          problemLatex: tex`(S):\; z = e^{x - 2y} + x^2 \quad \text{tại điểm } M_0(2, 1, z_0).`,
          goalSummary: 'Tự tính cao độ z₀ = f(2, 1), tính hai đạo hàm riêng z\'_x(2, 1) và z\'_y(2, 1), suy ra vector pháp tuyến n = (z\'_x, z\'_y, -1) và lập phương trình tiếp diện, pháp tuyến.',
          finalAnswerLatex: tex`M_0(2, 1, 5); \quad (P):\; 5x - 2y - z - 3 = 0; \quad (d):\; \frac{x - 2}{5} = \frac{y - 1}{-2} = \frac{z - 5}{-1}`,
          steps: [
            {
              stepIndex: 1,
              title: 'Thay (x₀, y₀) = (2, 1) vào phương trình mặt để tìm cao độ z₀',
              actionTag: 'Tính cao độ tiếp điểm z₀',
              latex: tex`z_0 = f(2, 1) = e^{\hlA{2} - 2(\hlA{1})} + \hlA{2}^2 = e^0 + 4 = 1 + 4 = \hlR{5} \implies \hlR{M_0(2, 1, 5)}`,
              transitionLabel: 'Đề bài xuất phát → Tính z₀ = f(2, 1)',
              explanation: tex`Đề bài mới cho $(x_0, y_0) = (2, 1)$ nên việc đầu tiên là thay vào $z = e^{x - 2y} + x^2$ để tìm cao độ $z_0$: số mũ $2 - 2\cdot 1 = 0$, mà $e^0 = 1$, cộng với $2^2 = 4$ được $z_0 = 5$. Vậy tiếp điểm đầy đủ là $M_0(2, 1, 5)$.`,
              narrationText: 'Bước một, thay x 0 bằng 2 và y 0 bằng 1 vào phương trình mặt cong để tìm cao độ z 0. Ta có e mũ 0 cộng 2 bình phương bằng 1 cộng 4 bằng 5, vậy tiếp điểm M 0 là 2, 1, 5.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'pre-pow-zero-neg-frac',
                  role: 'prerequisite',
                  whyUsed: 'Mọi cơ số khác 0 mũ 0 đều bằng 1: e^0 = 1.',
                  mappings: [
                    { symbolLatex: tex`e^0`, expressionLatex: tex`1`, note: 'Giá trị hàm mũ tại số mũ 0' }
                  ]
                },
                {
                  formulaId: 'tcc2-ch2-tangent-plane-normal-line',
                  role: 'primary',
                  whyUsed: 'Xác định đủ 3 tọa độ (x_0, y_0, z_0) của tiếp điểm M_0 trên mặt z = f(x, y).',
                  mappings: [
                    { symbolLatex: tex`z_0`, expressionLatex: tex`f(2, 1) = 5`, note: 'Cao độ của tiếp điểm' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Đề chỉ cho $x_0 = 2, y_0 = 1$, thiếu $z_0$.`,
                whyThisStep: tex`Không có $z_0$ thì không thể viết được cả mặt phẳng tiếp diện lẫn đường thẳng pháp tuyến trong không gian $Oxyz$.`,
                pitfallToAvoid: tex`Đừng nhầm $e^0 = 0$ làm $z_0$ thành $4$ nhé ($e^0 = 1$)!`
              }
            },
            {
              stepIndex: 2,
              title: 'Tính hai đạo hàm riêng cấp một z\'_x và z\'_y của mặt tường minh',
              actionTag: 'Tính đạo hàm riêng z\'_x, z\'_y',
              latex: tex`\begin{cases} z'_x = (e^{x - 2y} + x^2)'_x = (x - 2y)'_x e^{x - 2y} + 2x = \hlR{e^{x - 2y} + 2x} \\ z'_y = (e^{x - 2y} + x^2)'_y = (x - 2y)'_y e^{x - 2y} + 0 = \hlR{-2 e^{x - 2y}} \end{cases}`,
              transitionLabel: 'Áp dụng đạo hàm hàm hợp (e^u)\' = u\' e^u',
              explanation: tex`Áp dụng đạo hàm hàm hợp $(e^u)' = u' e^u$ với $u = x - 2y$: khi lấy theo $x$ thì $u'_x = 1$ và $(x^2)'_x = 2x$ nên $z'_x = e^{x - 2y} + 2x$. Khi lấy theo $y$ thì $u'_y = -2$ và $(x^2)'_y = 0$ nên $z'_y = -2 e^{x - 2y}$.`,
              narrationText: 'Bước hai, tính hai đạo hàm riêng của z: theo biến x được e mũ x trừ 2 y cộng 2 x; theo biến y chú ý đạo hàm số mũ x trừ 2 y ra âm 2 nên được âm 2 nhân e mũ x trừ 2 y.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-deriv-chain-basic',
                  role: 'prerequisite',
                  whyUsed: 'Đạo hàm hàm hợp mũ (e^{x - 2y})\'_y = -2 e^{x - 2y}.',
                  mappings: [
                    { symbolLatex: tex`u(y)`, expressionLatex: tex`x - 2y \implies u'_y = -2`, note: 'Hệ số -2 bật xuống trước hàm mũ' }
                  ]
                },
                {
                  formulaId: 'tcc2-ch2-partial-derivatives-schwarz',
                  role: 'related',
                  whyUsed: 'Tính đạo hàm riêng theo từng biến độc lập x, y.',
                  mappings: [
                    { symbolLatex: tex`f'_x, f'_y`, expressionLatex: tex`e^{x-2y} + 2x,\; -2e^{x-2y}`, note: 'Độ dốc mặt cong theo hai trục' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Số mũ $x - 2y$ có hệ số $-2$ đi với $y$.`,
                whyThisStep: tex`Chuẩn bị hai hệ số góc $f'_x, f'_y$ cho phương trình tiếp diện.`,
                pitfallToAvoid: tex`Khi tính $z'_y$, cụm $+x^2$ là hằng số theo $y$ nên đạo hàm bằng $0$ (đừng giữ lại $+x^2$ trong $z'_y$!).`
              }
            },
            {
              stepIndex: 3,
              title: 'Tính giá trị z\'_x(2, 1), z\'_y(2, 1) và suy ra vector pháp tuyến n',
              actionTag: 'Tính đạo hàm tại (2, 1)',
              latex: tex`\begin{cases} z'_x(2, 1) = e^{2 - 2(1)} + 2(2) = 1 + 4 = \hlR{5} \\ z'_y(2, 1) = -2 e^{2 - 2(1)} = -2 \cdot 1 = \hlR{-2} \end{cases} \implies \vec{n} = \left(z'_x, z'_y, \hlM{-1}\right) = \hlR{(5, -2, -1)}`,
              transitionLabel: 'Thay (x₀, y₀) = (2, 1) và gắn cao độ VTPT bằng -1',
              explanation: tex`Thay $x_0 = 2, y_0 = 1$ vào hai đạo hàm riêng được $z'_x(2, 1) = 5$ và $z'_y(2, 1) = -2$. Vì mặt tường minh $z = f(x, y) \iff f(x, y) - z = 0$ nên thành phần thứ ba của vector pháp tuyến luôn bằng $-1$, suy ra $\vec{n} = (5, -2, -1)$.`,
              narrationText: 'Bước ba, thay x bằng 2 và y bằng 1 vào hai đạo hàm riêng được z phẩy x bằng 5 và z phẩy y bằng âm 2. Từ đó vector pháp tuyến của mặt tường minh có tọa độ là 5, âm 2, âm 1.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch2-tangent-plane-normal-line',
                  role: 'primary',
                  whyUsed: 'Xác định vector pháp tuyến n = (f\'_x(x_0,y_0), f\'_y(x_0,y_0), -1) cho mặt cong tường minh z = f(x, y).',
                  mappings: [
                    { symbolLatex: tex`\vec{n}`, expressionLatex: tex`(5, -2, -1)`, note: 'Thành phần thứ 3 bằng -1' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Thành phần thứ ba của $\vec{n}$ là $\hlM{-1}$ (do chuyển $z$ từ vế trái sang phải thành $f(x, y) - z = 0$).`,
                whyThisStep: tex`Ghi rõ $\vec{n} = (5, -2, -1)$ giúp viết đường pháp tuyến ở bước cuối không bao giờ sai dấu.`,
                pitfallToAvoid: tex`Lỗi kinh điển: viết $\vec{n} = (5, -2, +1)$ làm đường pháp tuyến chĩa lệch hướng hoàn toàn!`
              }
            },
            {
              stepIndex: 4,
              title: 'Lập phương trình mặt phẳng tiếp diện (P) tại M₀(2, 1, 5)',
              actionTag: 'Lập mặt phẳng tiếp diện',
              latex: tex`(P):\; z - \hlA{5} = \hlA{5}(x - \hlA{2}) \hlA{- 2}(y - \hlA{1})`,
              transitionLabel: 'Áp dụng z - z₀ = f\'_x(x - x₀) + f\'_y(y - y₀)',
              explanation: tex`Áp dụng trực tiếp công thức mặt phẳng tiếp diện cho mặt tường minh $z - z_0 = f'_x(x_0, y_0)(x - x_0) + f'_y(x_0, y_0)(y - y_0)$ với $M_0(2, 1, 5)$, $f'_x = 5$ và $f'_y = -2$.`,
              narrationText: 'Bước bốn, lắp vào công thức mặt phẳng tiếp diện của mặt tường minh: z trừ 5 bằng 5 nhân x trừ 2 trừ đi 2 nhân y trừ 1.',
              durationMs: 4000,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch2-tangent-plane-normal-line',
                  role: 'primary',
                  whyUsed: 'Công thức mặt phẳng tiếp diện của mặt z = f(x, y).',
                  mappings: [
                    { symbolLatex: tex`(x_0, y_0, z_0)`, expressionLatex: tex`(2, 1, 5)`, note: 'Tiếp điểm' },
                    { symbolLatex: tex`f'_x, f'_y`, expressionLatex: tex`5, -2`, note: 'Hai hệ số góc tiếp diện' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Công thức này giống hệt công thức xấp xỉ tuyến tính $f(x, y) \approx f(x_0, y_0) + f'_x \Delta x + f'_y \Delta y$!`,
                whyThisStep: tex`Hiểu mối liên hệ này giúp bạn chỉ cần học 1 công thức mà nhớ được cả 2 bài Vi phân gần đúng lẫn Mặt tiếp diện!`,
                pitfallToAvoid: tex`Nhớ đặt đúng cặp: $5$ đi với $(x - 2)$, còn $-2$ đi với $(y - 1)$.`
              }
            },
            {
              stepIndex: 5,
              title: 'Nhân phân phối và chuyển vế đưa (P) về dạng tổng quát chuẩn',
              actionTag: 'Thu gọn phương trình (P)',
              latex: tex`z - 5 = 5x - 10 - 2y + 2 \iff \hlR{5x - 2y - z - 3 = 0}`,
              transitionLabel: 'Phá ngoặc và chuyển z - 5 sang vế phải',
              explanation: tex`Phá ngoặc vế phải: $5(x - 2) - 2(y - 1) = 5x - 10 - 2y + 2 = 5x - 2y - 8$. Chuyển $z - 5$ sang vế phải đổi dấu thành $-z + 5$, gom $-8 + 5 = -3$, ta được $(P): 5x - 2y - z - 3 = 0$. (Thử lại tại $(2, 1, 5)$: $10 - 2 - 5 - 3 = 0$, đúng!).`,
              narrationText: 'Bước năm, nhân phá ngoặc vế phải và chuyển z trừ 5 sang một vế để thu gọn, ta được phương trình tổng quát của mặt phẳng tiếp diện là 5 x trừ 2 y trừ z trừ 3 bằng 0.',
              durationMs: 4400,
              formulaRefs: [
                {
                  formulaId: 'pre-alg-distribute-factor',
                  role: 'prerequisite',
                  whyUsed: 'Phá ngoặc -2(y - 1) = -2y + 2.',
                  mappings: [
                    { symbolLatex: tex`-2(y - 1)`, expressionLatex: tex`-2y + 2`, note: 'Âm nhân âm ra dương +2' }
                  ]
                },
                {
                  formulaId: 'pre-alg-transpose',
                  role: 'prerequisite',
                  whyUsed: 'Chuyển vế z - 5 sang phải đổi dấu thành -z + 5.',
                  mappings: [
                    { symbolLatex: tex`-10 + 2 + 5`, expressionLatex: tex`-3`, note: 'Thu gọn hằng số tự do' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Các hệ số trước $x, y, z$ trong $5x - 2y - z - 3 = 0$ khớp 100% với $\vec{n} = (5, -2, -1)$ ở Bước 3!`,
                whyThisStep: tex`Đưa về dạng tổng quát $Ax + By + Cz + D = 0$ chuẩn hình học không gian.`,
                pitfallToAvoid: tex`Chú ý $-2 \cdot (-1) = +2$ khi phá ngoặc $-2(y - 1)$.`
              }
            },
            {
              stepIndex: 6,
              title: 'Viết phương trình chính tắc của đường thẳng pháp tuyến (d)',
              actionTag: 'Lập phương trình pháp tuyến',
              latex: tex`(d):\; \hlR{\frac{x - 2}{5} = \frac{y - 1}{-2} = \frac{z - 5}{-1}}`,
              transitionLabel: 'Qua M₀(2, 1, 5) với VTCP n = (5, -2, -1)',
              explanation: tex`Đường pháp tuyến $(d)$ đi qua tiếp điểm $M_0(2, 1, 5)$ và nhận vector pháp tuyến $\vec{n} = (5, -2, -1)$ làm vector chỉ phương, nên có phương trình chính tắc là $\frac{x - 2}{5} = \frac{y - 1}{-2} = \frac{z - 5}{-1}$.`,
              narrationText: 'Bước sáu, đường thẳng pháp tuyến d đi qua tiếp điểm 2, 1, 5 và nhận vector 5, âm 2, âm 1 làm vector chỉ phương nên có phương trình chính tắc là x trừ 2 chia 5 bằng y trừ 1 chia âm 2 bằng z trừ 5 chia âm 1.',
              durationMs: 4200,
              formulaRefs: [
                {
                  formulaId: 'tcc2-ch2-tangent-plane-normal-line',
                  role: 'primary',
                  whyUsed: 'Phương trình pháp tuyến của mặt z = f(x, y) tại M_0.',
                  mappings: [
                    { symbolLatex: tex`(f'_x, f'_y, -1)`, expressionLatex: tex`(5, -2, -1)`, note: 'Ba mẫu số chỉ phương của pháp tuyến' }
                  ]
                }
              ],
              intuition: {
                signToLookFor: tex`Mẫu số dưới $(z - 5)$ là $-1$.`,
                whyThisStep: tex`Hoàn chỉnh cả cặp mặt phẳng tiếp diện và đường thẳng pháp tuyến.`,
                pitfallToAvoid: tex`Đừng quên dấu âm ở mẫu số $-1$ của phân thức cuối $\frac{z - 5}{-1}$!`
              }
            }
          ]
        }
      ],
      quiz: [
        {
          id: 'tcc2-ch2-q-tangent-01',
          question: tex`Phương trình mặt phẳng tiếp diện của mặt paraboloid $z = x^2 + y^2$ tại điểm $M_0(1, -2, 5)$ là:`,
          options: [
            tex`$2x - 4y - z - 5 = 0$`,
            tex`$2x - 4y + z - 15 = 0$`,
            tex`$2x + 4y - z + 11 = 0$`,
            tex`$x - 2y - z = 0$`
          ],
          correctIndex: 0,
          explanation: tex`Ta có $z'_x = 2x \implies z'_x(1,-2) = 2$; $z'_y = 2y \implies z'_y(1,-2) = -4$. Áp dụng $z - z_0 = z'_x(M_0)(x - x_0) + z'_y(M_0)(y - y_0)$: $z - 5 = 2(x - 1) - 4(y + 2) \iff 2x - 4y - z - 5 = 0$.`
        },
        {
          id: 'tcc2-ch2-q-tangent-02',
          question: tex`Một vector pháp tuyến $\vec{n}$ của mặt cong $(S): x^2 y + yz - z^3 = 3$ tại điểm $M_0(1, 2, 1)$ là:`,
          options: [
            tex`$\vec{n} = (4, 2, -1)$`,
            tex`$\vec{n} = (2, 1, -3)$`,
            tex`$\vec{n} = (4, 2, 1)$`,
            tex`$\vec{n} = (4, 1, -1)$`
          ],
          correctIndex: 0,
          explanation: tex`Đặt $F(x,y,z) = x^2 y + yz - z^3 - 3 = 0$ (kiểm tra $F(1,2,1) = 2 + 2 - 1 - 3 = 0$). Ta có $\nabla F = (2xy,\; x^2 + z,\; y - 3z^2)$. Thay tọa độ $(1, 2, 1)$ được $\vec{n} = (4, 2, 2 - 3) = (4, 2, -1)$.`
        }
      ]
    }
  ];

  if (typeof window !== 'undefined' && window.MathRegistry) {
    window.MathRegistry.registerFormulas(FORMULAS);
  }
})();
