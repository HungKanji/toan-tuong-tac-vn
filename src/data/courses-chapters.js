/**
 * Danh mục Học phần (Courses) & 29 Chương (Chapters) toàn diện
 * Từ Kho Công thức Nền tảng (Cấp 2 - Cấp 3) đến Toán cao cấp 1, Toán cao cấp 2 và Giải tích.
 */
(function () {
  'use strict';

  const COURSES = [
    {
      id: 'prereq',
      order: 0,
      code: 'GỐC RỄ 00',
      title: 'Kho Công Thức Nền Tảng (Cấp 2 – Cấp 3)',
      shortTitle: '0. Nền tảng gốc',
      description: 'Toàn bộ quy tắc dấu, phân số, 7 hằng đẳng thức & mở rộng, lũy thừa, căn thức, logarit, lượng giác, đa thức, bảng đạo hàm – nguyên hàm sơ cấp và dãy số cho người mất gốc hoàn toàn.',
      accentColor: '#f59e0b',
      icon: '🌱'
    },
    {
      id: 'tcc1',
      order: 1,
      code: 'ĐẠI HỌC 01',
      title: 'Toán Cao Cấp 1 (Đại Số Tuyến Tính & Cơ Sở)',
      shortTitle: '1. Toán cao cấp 1',
      description: 'Tập hợp, số phức, ánh xạ, ma trận, định thức, hệ phương trình tuyến tính, không gian vector, không gian Euclid, ánh xạ tuyến tính, trị riêng – chéo hóa và dạng toàn phương.',
      accentColor: '#38bdf8',
      icon: '📐'
    },
    {
      id: 'tcc2',
      order: 2,
      code: 'ĐẠI HỌC 02',
      title: 'Toán Cao Cấp 2 (Giải Tích Nhiều Biến, Chuỗi & PTVP)',
      shortTitle: '2. Toán cao cấp 2',
      description: 'Giới hạn hàm nhiều biến, đạo hàm riêng & vi phân, cực trị tự do & Lagrange, tích phân kép – bội ba, tích phân đường – mặt (Green, Stokes, Gauss), chuỗi số – Fourier và PTVP – Laplace.',
      accentColor: '#a855f7',
      icon: '🌐'
    },
    {
      id: 'calc1',
      order: 3,
      code: 'ĐẠI HỌC 03',
      title: 'Giải Tích (Giải Tích 1 Từ Nền Tảng Đến Nâng Cao)',
      shortTitle: '3. Giải tích 1',
      description: 'Giới hạn dãy & hàm số (7 dạng vô định, VCB/VCL, L\'Hôpital, Taylor), liên tục & gián đoạn, đạo hàm cấp cao & định lý giá trị trung bình, khảo sát hàm, mọi kỹ thuật nguyên hàm, tích phân suy rộng & ứng dụng hình học.',
      accentColor: '#10b981',
      icon: '∫'
    }
  ];

  const CHAPTERS = [
    // ==================== 0. KHO CÔNG THỨC NỀN TẢNG (7 CHUYÊN ĐỀ) ====================
    {
      id: 'prereq-ch1-arithmetic',
      courseId: 'prereq',
      order: 1,
      code: 'Nền tảng 0.1',
      title: 'Số học & Đại số sơ cấp',
      subtitle: 'Quy tắc dấu, thứ tự phép tính, phân số, chuyển vế, nhân phân phối & trị tuyệt đối',
      overview: 'Những viên gạch đầu tiên mà 90% lỗi sai tính toán đại học bắt nguồn từ đây: nhân chia dấu âm, phá ngoặc trước dấu trừ, quy đồng phân số và phá trị tuyệt đối.',
      icon: '🔢'
    },
    {
      id: 'prereq-ch2-identities',
      courseId: 'prereq',
      order: 2,
      code: 'Nền tảng 0.2',
      title: 'Hằng đẳng thức đáng nhớ & Nhị thức Newton',
      subtitle: 'Trọn bộ 7 hằng đẳng thức cơ bản, mở rộng bậc n, thêm bớt bình phương & Newton',
      overview: 'Công cụ biến đổi biểu thức cốt lõi dùng xuyên suốt khử dạng vô định, tách phân thức, đưa dạng toàn phương về chính tắc và tính tích phân.',
      icon: '🧩'
    },
    {
      id: 'prereq-ch3-powers-logs',
      courseId: 'prereq',
      order: 3,
      code: 'Nền tảng 0.3',
      title: 'Lũy thừa, Căn thức & Logarit',
      subtitle: 'Mũ âm, mũ phân số, căn bậc n, nhân liên hợp bậc 2 – bậc 3 & toàn bộ quy tắc ln, log',
      overview: 'Chuyển đổi mượt mà giữa căn thức và lũy thừa hữu tỷ để tính đạo hàm/nguyên hàm, trục căn thức bằng lượng liên hợp và làm chủ logarit tự nhiên ln.',
      icon: '⚡'
    },
    {
      id: 'prereq-ch4-trigonometry',
      courseId: 'prereq',
      order: 4,
      code: 'Nền tảng 0.4',
      title: 'Lượng giác Toàn tập & Hàm Hyperbolic',
      subtitle: 'Góc đặc biệt, hệ thức cơ bản, góc liên kết, cộng, nhân đôi, hạ bậc, tổng-tích, arcsin/arctan & sinh/cosh',
      overview: 'Từ bảng góc đặc biệt, thần chú "Cos đối sin bù phụ chéo" đến hạ bậc, thế vạn năng t = tan(x/2), hàm lượng giác ngược và hàm hyperbolic.',
      icon: '🌊'
    },
    {
      id: 'prereq-ch5-equations-poly',
      courseId: 'prereq',
      order: 5,
      code: 'Nền tảng 0.5',
      title: 'Phương trình, Bất phương trình & Đa thức',
      subtitle: 'PT bậc 1 – bậc 2, Vi-ét, xét dấu tam thức, lược đồ Horner & tách phân thức hữu tỉ',
      overview: 'Giải nhanh đa thức đặc trưng tìm trị riêng, chia đa thức bằng lược đồ Horner và tách phân thức hữu tỉ bằng hệ số bất định.',
      icon: '⚖️'
    },
    {
      id: 'prereq-ch6-basic-calc',
      courseId: 'prereq',
      order: 6,
      code: 'Nền tảng 0.6',
      title: 'Bảng Đạo hàm & Nguyên hàm Sơ cấp Chuẩn',
      subtitle: 'Quy tắc đạo hàm tổng/tích/thương/hợp & bảng đạo hàm – nguyên hàm mọi hàm sơ cấp',
      overview: 'Bảng cửu chương của Giải tích và Toán cao cấp: mọi bài đạo hàm riêng, tích phân bội hay phương trình vi phân đều quy về các công thức gốc này.',
      icon: '📊'
    },
    {
      id: 'prereq-ch7-sequences-limits',
      courseId: 'prereq',
      order: 7,
      code: 'Nền tảng 0.7',
      title: 'Dãy số, Cấp số & Giới hạn Sơ cấp',
      subtitle: 'Cấp số cộng, cấp số nhân, tổng lũy thừa hữu hạn, 7 dạng vô định & bảng VCB cơ bản',
      overview: 'Nền móng trực tiếp để học giới hạn tổng Riemann, chuỗi số vô hạn, khai triển Maclaurin và khử các dạng vô định.',
      icon: '🪜'
    },

    // ==================== 1. TOÁN CAO CẤP 1 (8 CHƯƠNG) ====================
    {
      id: 'tcc1-ch1-sets-complex-maps',
      courseId: 'tcc1',
      order: 10,
      code: 'TCC1 - Chương 1',
      title: 'Tập hợp, Số phức & Ánh xạ',
      subtitle: 'Phép toán tập hợp, số phức đại số/lượng giác/mũ, De Moivre, khai căn & đơn/toàn/song ánh',
      overview: 'Nắm vững ngôn ngữ tập hợp, ánh xạ ngược và số phức (đặc biệt phục vụ tìm trị riêng phức và giải phương trình vi phân bậc hai).',
      icon: '🔮'
    },
    {
      id: 'tcc1-ch2-matrices-determinants',
      courseId: 'tcc1',
      order: 11,
      code: 'TCC1 - Chương 2',
      title: 'Ma trận & Định thức',
      subtitle: 'Phép nhân/chuyển vị/vết, định thức Sarrus, Laplace, Vandermonde, nghịch đảo & hạng ma trận',
      overview: 'Trái tim của Đại số tuyến tính: thao tác thành thạo biến đổi sơ cấp dòng để tính định thức cấp n, tìm ma trận nghịch đảo và hạng ma trận.',
      icon: '🎛️'
    },
    {
      id: 'tcc1-ch3-linear-systems',
      courseId: 'tcc1',
      order: 12,
      code: 'TCC1 - Chương 3',
      title: 'Hệ Phương trình Tuyến tính',
      subtitle: 'Hệ Cramer, định lý Kronecker-Capelli, khử Gauss / Gauss-Jordan & hệ nghiệm cơ bản',
      overview: 'Biện luận số nghiệm và giải trọn vẹn mọi hệ phương trình tuyến tính tổng quát lẫn hệ thuần nhất.',
      icon: '🧮'
    },
    {
      id: 'tcc1-ch4-vector-spaces',
      courseId: 'tcc1',
      order: 13,
      code: 'TCC1 - Chương 4',
      title: 'Không gian Vector',
      subtitle: 'Tổ hợp tuyến tính, độc lập tuyến tính, cơ sở – số chiều, tọa độ, ma trận chuyển cơ sở & không gian con',
      overview: 'Hiểu bản chất hình học và đại số của hệ sinh, cơ sở, phép đổi tọa độ và công thức chiều của tổng – giao hai không gian con.',
      icon: '🧭'
    },
    {
      id: 'tcc1-ch5-euclidean-spaces',
      courseId: 'tcc1',
      order: 14,
      code: 'TCC1 - Chương 5',
      title: 'Không gian Euclid (Tích vô hướng)',
      subtitle: 'Tích vô hướng, chuẩn, góc, trực giao hóa Gram-Schmidt, phần bù trực giao & hình chiếu',
      overview: 'Đưa khái niệm độ dài và góc vào không gian vector tổng quát; xây dựng cơ sở trực chuẩn bằng thuật toán Gram-Schmidt từng bước.',
      icon: '📏'
    },
    {
      id: 'tcc1-ch6-linear-maps',
      courseId: 'tcc1',
      order: 15,
      code: 'TCC1 - Chương 6',
      title: 'Ánh xạ Tuyến tính & Toán tử Tuyến tính',
      subtitle: 'Nhân Ker(f), Ảnh Im(f), định lý số chiều Rank-Nullity, ma trận biểu diễn & đồng dạng',
      overview: 'Kết nối ánh xạ tuyến tính với ma trận biểu diễn trong các cặp cơ sở và sự biến đổi ma trận đồng dạng khi đổi cơ sở.',
      icon: '🔀'
    },
    {
      id: 'tcc1-ch7-eigen-diagonalization',
      courseId: 'tcc1',
      order: 16,
      code: 'TCC1 - Chương 7',
      title: 'Trị riêng, Vector riêng & Chéo hóa Ma trận',
      subtitle: 'Đa thức đặc trưng, không gian riêng, chéo hóa thường, chéo hóa trực giao & tính A^n',
      overview: 'Kỹ thuật quan trọng bậc nhất để rút gọn toán tử tuyến tính, tính lũy thừa bậc cao của ma trận và giải hệ phương trình vi phân.',
      icon: '💎'
    },
    {
      id: 'tcc1-ch8-quadratic-forms',
      courseId: 'tcc1',
      order: 17,
      code: 'TCC1 - Chương 8',
      title: 'Dạng Toàn phương',
      subtitle: 'Ma trận đối xứng, chính tắc hóa Lagrange & trực giao, luật quán tính & tiêu chuẩn Sylvester',
      overview: 'Đưa biểu thức bậc hai nhiều biến về tổng các bình phương độc lập và xét tính xác định dương/âm phục vụ cực trị nhiều biến.',
      icon: '🏔️'
    },

    // ==================== 2. TOÁN CAO CẤP 2 (7 CHƯƠNG) ====================
    {
      id: 'tcc2-ch1-multivariable-limits',
      courseId: 'tcc2',
      order: 20,
      code: 'TCC2 - Chương 1',
      title: 'Hàm Nhiều Biến: Miền xác định, Giới hạn & Liên tục',
      subtitle: 'Tìm miền xác định, chứng minh giới hạn không tồn tại theo đường cong & chứng minh tồn tại bằng kẹp/cực',
      overview: 'Khác biệt cốt lõi giữa 1 biến và nhiều biến: điểm tiến về tâm từ vô số hướng khác nhau trên mặt phẳng.',
      icon: '🗺️'
    },
    {
      id: 'tcc2-ch2-partial-derivatives',
      courseId: 'tcc2',
      order: 21,
      code: 'TCC2 - Chương 2',
      title: 'Đạo hàm riêng, Vi phân, Gradient & Mặt tiếp diện',
      subtitle: 'Đạo hàm riêng cấp cao, Schwarz, vi phân tính gần đúng, hàm hợp, hàm ẩn, đạo hàm hướng & pháp tuyến',
      overview: 'Quy tắc coi biến còn lại là hằng số, vẽ sơ đồ cây đạo hàm hàm hợp nhiều nhánh và ứng dụng hình học của vector Gradient.',
      icon: '📈'
    },
    {
      id: 'tcc2-ch3-multivariable-extrema',
      courseId: 'tcc2',
      order: 22,
      code: 'TCC2 - Chương 3',
      title: 'Cực trị Hàm Nhiều Biến',
      subtitle: 'Cực trị tự do (Hessian Δ = AC - B²), cực trị có điều kiện (Nhân tử Lagrange) & GTLN/GTNN trên miền đóng',
      overview: 'Quy trình chuẩn từng bước tìm điểm dừng, lập định thức Hessian và giải bài toán tối ưu ràng buộc bằng hàm Lagrange.',
      icon: '⛰️'
    },
    {
      id: 'tcc2-ch4-multiple-integrals',
      courseId: 'tcc2',
      order: 23,
      code: 'TCC2 - Chương 4',
      title: 'Tích phân Bội (Tích phân Kép & Bội Ba)',
      subtitle: 'Đổi thứ tự lấy tích phân, Jacobian, tọa độ cực, tọa độ trụ, tọa độ cầu & ứng dụng cơ-hình học',
      overview: 'Chiếu miền lấy tích phân, xác định cận trong/ngoài và chọn đúng hệ tọa độ cực/trụ/cầu kèm định thức Jacobi.',
      icon: '🧊'
    },
    {
      id: 'tcc2-ch5-line-surface-integrals',
      courseId: 'tcc2',
      order: 24,
      code: 'TCC2 - Chương 5',
      title: 'Tích phân Đường, Tích phân Mặt & Lý thuyết Trường',
      subtitle: 'Đường loại 1 – 2, Green, trường thế, Mặt loại 1 – 2, Stokes, Gauss-Ostrogradsky, div & rot',
      overview: 'Bộ tứ định lý vĩ đại liên kết biên và miền trong giải tích vector: Green, tích phân không phụ thuộc đường đi, Stokes và Gauss-Ostrogradsky.',
      icon: '🌀'
    },
    {
      id: 'tcc2-ch6-series',
      courseId: 'tcc2',
      order: 25,
      code: 'TCC2 - Chương 6',
      title: 'Chuỗi số, Chuỗi Lũy thừa & Chuỗi Fourier',
      subtitle: 'So sánh, D\'Alembert, Cauchy, tích phân, Leibniz, miền hội tụ chuỗi lũy thừa, Taylor & Fourier',
      overview: 'Phân biệt hội tụ/phân kỳ, tìm miền hội tụ (kiểm tra cả 2 đầu mút!) và khai triển hàm tuần hoàn thành chuỗi lượng giác Fourier.',
      icon: '♾️'
    },
    {
      id: 'tcc2-ch7-ode-laplace',
      courseId: 'tcc2',
      order: 26,
      code: 'TCC2 - Chương 7',
      title: 'Phương trình Vi phân & Biến đổi Laplace',
      subtitle: 'PTVP cấp 1 (tách biến, đẳng cấp, tuyến tính, Bernoulli, toàn phần), cấp 2, hệ PTVP & Laplace',
      overview: 'Nhận diện chính xác từng họ phương trình vi phân cấp 1, cấp 2, hệ tuyến tính và phép biến đổi Laplace giải bài toán Cauchy.',
      icon: '⚙️'
    },

    // ==================== 3. GIẢI TÍCH 1 (7 CHƯƠNG) ====================
    {
      id: 'calc1-ch1-functions-limits',
      courseId: 'calc1',
      order: 30,
      code: 'Giải tích - Chương 1',
      title: 'Hàm số thực & Giới hạn Dãy số / Hàm số',
      subtitle: 'Hàm chẵn/lẻ/ngược, giới hạn kẹp, 7 dạng vô định, VCB/VCL tương đương, L\'Hôpital & Taylor khử vô định',
      overview: 'Làm chủ trọn vẹn mọi kỹ thuật khử 7 dạng vô định mà không bao giờ mắc bẫy thay VCB trong hiệu hai số hạng triệt tiêu.',
      icon: '🎯'
    },
    {
      id: 'calc1-ch2-continuity',
      courseId: 'calc1',
      order: 31,
      code: 'Giải tích - Chương 2',
      title: 'Tính Liên tục & Phân loại Điểm Gián đoạn',
      subtitle: 'Liên tục một bên, điểm gián đoạn loại 1 (bỏ được/bước nhảy) – loại 2, Bolzano-Cauchy & Weierstrass',
      overview: 'Xét sự khớp nhau của giới hạn trái, giới hạn phải và giá trị hàm; dùng định lý Bolzano-Cauchy chứng minh phương trình có nghiệm.',
      icon: '🔗'
    },
    {
      id: 'calc1-ch3-derivatives-differentials',
      courseId: 'calc1',
      order: 32,
      code: 'Giải tích - Chương 3',
      title: 'Đạo hàm, Vi phân Cấp cao & Các Định lý Giá trị Trung bình',
      subtitle: 'Định nghĩa giới hạn, hàm ngược/ẩn/tham số, u(x)^v(x), công thức Leibniz, Rolle-Lagrange-Cauchy & Taylor',
      overview: 'Từ định nghĩa đạo hàm tại điểm ghép hàm, lấy ln hai vế, đạo hàm cấp n Leibniz đến khai triển Maclaurin có phần dư Peano & Lagrange.',
      icon: '⚡'
    },
    {
      id: 'calc1-ch4-derivative-applications',
      courseId: 'calc1',
      order: 33,
      code: 'Giải tích - Chương 4',
      title: 'Ứng dụng Đạo hàm & Khảo sát Đồ thị',
      subtitle: 'Đơn điệu, cực trị, lồi lõm – điểm uốn, 3 loại tiệm cận, khảo sát hàm & bài toán tối ưu thực tế',
      overview: 'Dùng đạo hàm cấp 1 và cấp 2 đọc trọn hình dáng đường cong, tìm tiệm cận xiên và giải quyết các bài toán tối ưu thực tiễn.',
      icon: '📉'
    },
    {
      id: 'calc1-ch5-indefinite-integrals',
      courseId: 'calc1',
      order: 34,
      code: 'Giải tích - Chương 5',
      title: 'Tích phân Bất định (Nguyên hàm Toàn diện)',
      subtitle: 'Đổi biến loại 1 – 2, từng phần LIATE & múa cột DI, hữu tỉ, lượng giác Weierstrass & vô tỉ Euler',
      overview: 'Kho vũ khí nguyên hàm đầy đủ nhất từ đổi biến vi phân, múa cột từng phần, tách phân thức đến lượng giác hóa và thế Euler.',
      icon: '🛠️'
    },
    {
      id: 'calc1-ch6-definite-improper-integrals',
      courseId: 'calc1',
      order: 35,
      code: 'Giải tích - Chương 6',
      title: 'Tích phân Xác định, Tham số & Tích phân Suy rộng',
      subtitle: 'Tổng Riemann, Newton-Leibniz, cận đối xứng, tích phân tham số, suy rộng loại 1 – 2 & hàm Gamma – Beta',
      overview: 'Tính tích phân xác định thông minh qua tính đối xứng, đạo hàm theo tham số và xét hội tụ tích phân suy rộng cùng hàm Euler Γ, B.',
      icon: '🏛️'
    },
    {
      id: 'calc1-ch7-integral-applications',
      courseId: 'calc1',
      order: 36,
      code: 'Giải tích - Chương 7',
      title: 'Ứng dụng Hình học & Vật lý của Tích phân',
      subtitle: 'Diện tích (Đề-các, tham số, cực), độ dài cung, thể tích đĩa/vòng đệm/vỏ trụ & diện tích mặt tròn xoay',
      overview: 'Trực quan hóa lát cắt hình học để thiết lập chính xác công thức diện tích, chiều dài cung, thể tích và diện tích xung quanh khối tròn xoay.',
      icon: '🎡'
    }
  ];

  if (typeof window !== 'undefined' && window.MathRegistry) {
    window.MathRegistry.registerCourses(COURSES);
    window.MathRegistry.registerChapters(CHAPTERS);
  }
})();
