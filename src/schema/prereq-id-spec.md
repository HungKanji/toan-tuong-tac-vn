# Danh mục ID Chuẩn của Kho Công thức Nền tảng (`prereq`)

Mọi công thức đại học ở `tcc1`, `tcc2`, `calc1` và cả các công thức nền tảng khi tham chiếu chéo trong `prerequisiteIds` và `step.formulaRefs` **BẮT BUỘC** sử dụng đúng các ID chuẩn dưới đây (hoặc ID của công thức chính cùng/khác chương):

## Chuyên đề 0.1: `prereq-ch1-arithmetic` (Số học & Đại số sơ cấp)
- `pre-arith-sign-add`: Quy tắc cộng trừ số âm – số dương & phá ngoặc trước dấu trừ
- `pre-arith-sign-mul`: Quy tắc nhân chia dấu `(+)(+)=(+)`, `(-)(-)=(+)`, `(+)(-)=(-)`
- `pre-arith-order-ops`: Thứ tự thực hiện phép tính (Ngoặc → Lũy thừa/Căn → Nhân/Chia → Cộng/Trừ)
- `pre-arith-frac-common`: Quy đồng mẫu số, cộng trừ & rút gọn phân số
- `pre-arith-frac-muldiv`: Nhân hai phân số & Chia phân số (nhân nghịch đảo)
- `pre-alg-transpose`: Quy tắc chuyển vế đổi dấu & Nhân chéo tỷ lệ thức
- `pre-alg-distribute-factor`: Nhân phân phối `a(b+c) = ab + ac` & Đặt nhân tử chung
- `pre-alg-abs-value`: Giá trị tuyệt đối `|A|` (định nghĩa rẽ nhánh, phương trình & bất phương trình trị tuyệt đối)

## Chuyên đề 0.2: `prereq-ch2-identities` (Hằng đẳng thức đáng nhớ & Mở rộng)
- `pre-id-square-sum`: Bình phương của một tổng `(a + b)^2 = a^2 + 2ab + b^2`
- `pre-id-square-diff`: Bình phương của một hiệu `(a - b)^2 = a^2 - 2ab + b^2` & Kỹ thuật thêm bớt tạo bình phương đúng
- `pre-id-diff-squares`: Hiệu hai bình phương `a^2 - b^2 = (a - b)(a + b)`
- `pre-id-cube-sum-diff`: Lập phương của một tổng `(a + b)^3` và một hiệu `(a - b)^3`
- `pre-id-sum-diff-cubes`: Tổng hai lập phương `a^3 + b^3` và Hiệu hai lập phương `a^3 - b^3`
- `pre-id-trinomial-power-n`: Bình phương ba số hạng `(a+b+c)^2` & Hiệu bậc `n`: `a^n - b^n`
- `pre-id-newton-binomial`: Nhị thức Newton `(a + b)^n = \sum_{k=0}^n C_n^k a^{n-k} b^k`

## Chuyên đề 0.3: `prereq-ch3-powers-logs` (Lũy thừa, Căn thức & Logarit)
- `pre-pow-basic-rules`: Quy tắc lũy thừa cùng cơ số (`a^m \cdot a^n`, `a^m / a^n`, `(a^m)^n`, `(ab)^n`)
- `pre-pow-zero-neg-frac`: Số mũ `0`, số mũ âm `a^{-n} = 1/a^n` và số mũ phân số `a^{m/n} = \sqrt[n]{a^m}`
- `pre-rad-nth-rules`: Phép toán căn bậc `n` & hằng đẳng thức `\sqrt{A^2} = |A|`
- `pre-rad-conjugate`: Nhân lượng liên hợp bậc 2 (`\sqrt{A} \mp \sqrt{B}`) và bậc 3 (`\sqrt[3]{A} \mp \sqrt[3]{B}`)
- `pre-log-def-ln`: Định nghĩa Logarit `\log_a b`, số `e` & Logarit tự nhiên `\ln x` (`a^{\log_a b} = b`)
- `pre-log-product-quotient-power`: Quy tắc Logarit của tích, thương và lũy thừa (`\ln(MN)`, `\ln(M/N)`, `\ln(M^\alpha)`)
- `pre-log-change-base`: Công thức đổi cơ số `\log_a b = \frac{\ln b}{\ln a} = \frac{1}{\log_b a}`

## Chuyên đề 0.4: `prereq-ch4-trigonometry` (Lượng giác Toàn tập & Hyperbolic)
- `pre-trig-special-angles`: Đổi độ ↔ radian & Bảng giá trị lượng giác các góc đặc biệt
- `pre-trig-fundamental`: Hệ thức lượng giác cơ bản (`\sin^2 x + \cos^2 x = 1`, `1 + \tan^2 x = 1/\cos^2 x`, `\tan x \cdot \cot x = 1`)
- `pre-trig-associated-angles`: Cung liên kết ("Cos đối, sin bù, phụ chéo, khác π tan cot")
- `pre-trig-addition`: Công thức cộng `\sin(a \pm b)`, `\cos(a \pm b)`, `\tan(a \pm b)`
- `pre-trig-double-triple`: Công thức nhân đôi (`\sin 2x`, `\cos 2x`, `\tan 2x`) & Công thức nhân ba
- `pre-trig-power-reduction`: Công thức hạ bậc (`\sin^2 x = (1 - \cos 2x)/2`, `\cos^2 x = (1 + \cos 2x)/2`)
- `pre-trig-sum-product`: Công thức biến đổi Tích thành Tổng & Tổng thành Tích
- `pre-trig-half-angle-t`: Công thức chia đôi góc theo `t = \tan(x/2)`
- `pre-trig-inverse`: Hàm lượng giác ngược (`\arcsin x`, `\arccos x`, `\arctan x`, `\operatorname{arccot} x`)
- `pre-trig-hyperbolic`: Hàm Hyperbolic (`\sinh x`, `\cosh x`, `\tanh x` & `\cosh^2 x - \sinh^2 x = 1`)

## Chuyên đề 0.5: `prereq-ch5-equations-poly` (Phương trình, Bất phương trình & Đa thức)
- `pre-eq-linear-ineq`: Phương trình & Bất phương trình bậc nhất (nhân/chia số âm phải đổi chiều!)
- `pre-eq-quadratic-viet`: Phương trình bậc hai (`\Delta`, `\Delta'`), Định lý Vi-ét & Xét dấu tam thức bậc hai
- `pre-poly-horner-division`: Chia đa thức & Lược đồ Horner tách nhân tử `(x - x_0)`
- `pre-poly-partial-fractions`: Tách phân thức hữu tỉ thành phân thức đơn giản (Hệ số bất định & Che nghiệm Heaviside)

## Chuyên đề 0.6: `prereq-ch6-basic-calc` (Bảng Đạo hàm & Nguyên hàm Sơ cấp Chuẩn)
- `pre-deriv-rules`: Quy tắc đạo hàm Tổng, Hiệu, Hằng số nhân, Tích `(uv)'` và Thương `(u/v)'`
- `pre-deriv-chain-basic`: Quy tắc đạo hàm hàm hợp sơ cấp `(f(u(x)))' = f'(u) \cdot u'(x)`
- `pre-deriv-power-rad`: Đạo hàm hàm lũy thừa `(x^\alpha)' = \alpha x^{\alpha-1}` và căn thức `(\sqrt{x})' = \frac{1}{2\sqrt{x}}`
- `pre-deriv-exp-log`: Đạo hàm hàm mũ `(e^x)'`, `(a^x)'` và hàm logarit `(\ln|x|)'`, `(\log_a|x|)'`
- `pre-deriv-trig-inv-hyp`: Bảng đạo hàm Lượng giác, Lượng giác ngược & Hyperbolic
- `pre-int-basic-table`: Tính chất tuyến tính & Bảng nguyên hàm sơ cấp cơ bản (`\int x^\alpha dx`, `\int \frac{dx}{x}`, mũ, lượng giác, `\frac{1}{a^2+x^2}`, `\frac{1}{\sqrt{a^2-x^2}}`)

## Chuyên đề 0.7: `prereq-ch7-sequences-limits` (Dãy số, Cấp số & Giới hạn Sơ cấp)
- `pre-seq-arithmetic-geometric`: Cấp số cộng, Cấp số nhân & Tổng cấp số nhân lùi vô hạn `S = \frac{u_1}{1 - q}`
- `pre-seq-power-sums`: Tổng hữu hạn đặc biệt (`\sum k`, `\sum k^2`, `\sum k^3`) & Tổng sai phân rút gọn (Telescoping)
- `pre-lim-infinity-rules`: Quy tắc số học với vô cực `\pm\infty`, giới hạn `1/n^\alpha`, `q^n` & nhận diện 7 dạng vô định
- `pre-lim-infinitesimals-basic`: Bảng Vô cùng bé (VCB) tương đương sơ cấp khi `u \to 0` (`\sin u \sim u`, `e^u - 1 \sim u`, `\ln(1+u) \sim u`, `1-\cos u \sim u^2/2`, `(1+u)^\alpha - 1 \sim \alpha u`)
