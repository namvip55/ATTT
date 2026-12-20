// BỘ CHUYÊN ĐỀ TỰ LUẬN CÓ HƯỚNG DẪN TỪNG BƯỚC - AN TOÀN & BẢO MẬT THÔNG TIN (EPU)
// Gồm 6 bài Tính toán Mật mã & 6 bài Lý thuyết Trọng tâm (bám sát Bài tập trên lớp + Slide Chương 4, 5)

const ESSAY_GUIDES = [
  {
    id: 'essay_1',
    category: 'calc',
    tag: 'Tính toán • Caesar',
    title: 'Hệ mã dịch chuyển (Caesar): Mã hóa và Giải mã',
    difficulty: 'Cơ bản',
    prompt: 'Quy ước bảng chữ cái tiếng Anh A = 0, B = 1, ..., Z = 25.\n1) Cho bản rõ "center" và khóa k = 5. Hãy mã hóa theo hệ mã Caesar.\n2) Cho bản mã "HJSYJW" và khóa k = 5. Hãy giải mã để tìm bản rõ.',
    outline: [
      'Ghi lại công thức tổng quát: Mã hóa C = (P + k) mod 26; Giải mã P = (C - k) mod 26.',
      'Đổi từng chữ cái sang chỉ số 0..25 (cẩn thận nhất ở bước cộng/trừ vượt 25 hoặc ra số âm).',
      'Quy đổi kết quả số về lại chữ cái.'
    ],
    steps: [
      {
        title: 'Bước 1: Thiết lập công thức và đổi chữ sang số',
        body: 'Bảng chỉ số: c=2, e=4, n=13, t=19, r=17.\nCông thức mã hóa: C_i = (P_i + 5) mod 26.'
      },
      {
        title: 'Bước 2: Mã hóa "center" với k = 5',
        body: '• c (2) + 5 = 7 → H\n• e (4) + 5 = 9 → J\n• n (13) + 5 = 18 → S\n• t (19) + 5 = 24 → Y\n• e (4) + 5 = 9 → J\n• r (17) + 5 = 22 → W'
      },
      {
        title: 'Bước 3: Giải mã "HJSYJW" với k = 5',
        body: 'Áp dụng P_i = (C_i - 5) mod 26 (nếu âm thì cộng thêm 26):\n• H (7) - 5 = 2 → c\n• J (9) - 5 = 4 → e\n• S (18) - 5 = 13 → n\n• Y (24) - 5 = 19 → t\n• J (9) - 5 = 4 → e\n• W (22) - 5 = 17 → r'
      }
    ],
    final_answer: '1) Bản mã: HJSYJW\n2) Bản rõ: center',
    exam_tip: 'Khi trình bày tự luận, kẻ một bảng 3 dòng (Ký tự gốc / Số thứ tự / Ký tự sau mod 26) sẽ rất sạch, dễ kiểm tra lại và tránh nhầm chỉ số.'
  },
  {
    id: 'essay_2',
    category: 'calc',
    tag: 'Tính toán • Vigenère',
    title: 'Hệ mã Vigenère: Lặp khóa, Mã hóa và Giải mã',
    difficulty: 'Trung bình',
    prompt: 'Sử dụng bảng chữ cái A = 0, ..., Z = 25.\n1) Mã hóa bản rõ "viet" với khóa k = "USE".\n2) Giải mã bản mã "RXVA" với khóa k = "KP".',
    outline: [
      'Lặp tuần hoàn chuỗi khóa cho bằng đúng độ dài bản rõ/bản mã.',
      'Đổi cả bản văn và khóa sang hệ số 0..25.',
      'Mã hóa: C_i = (P_i + K_i) mod 26; Giải mã: P_i = (C_i - K_i) mod 26.'
    ],
    steps: [
      {
        title: 'Bước 1: Lặp khóa tương ứng từng vị trí',
        body: '• Câu 1: "viet" (4 ký tự) ghép với khóa lặp "USEU".\n• Câu 2: "RXVA" (4 ký tự) ghép với khóa lặp "KPKP".'
      },
      {
        title: 'Bước 2: Mã hóa "viet" với "USEU"',
        body: 'v=21, i=8, e=4, t=19 | U=20, S=18, E=4, U=20\n• (21 + 20) mod 26 = 41 mod 26 = 15 → P\n• (8 + 18) mod 26 = 26 mod 26 = 0 → A\n• (4 + 4) mod 26 = 8 → I\n• (19 + 20) mod 26 = 39 mod 26 = 13 → N'
      },
      {
        title: 'Bước 3: Giải mã "RXVA" với "KPKP"',
        body: 'R=17, X=23, V=21, A=0 | K=10, P=15\n• (17 - 10) mod 26 = 7 → h\n• (23 - 15) mod 26 = 8 → i\n• (21 - 10) mod 26 = 11 → l\n• (0 - 15) mod 26 = -15 + 26 = 11 → l'
      }
    ],
    final_answer: '1) Bản mã: PAIN\n2) Bản rõ: hill',
    exam_tip: 'Nhớ kiểm tra phép trừ âm ở bước giải mã: ví dụ 0 - 15 = -15, phải cộng 26 thành 11 (chữ l). Luôn ghi rõ chuỗi khóa đã lặp trước khi tính.'
  },
  {
    id: 'essay_3',
    category: 'calc',
    tag: 'Tính toán • Hill 2×2',
    title: 'Hệ mã Ma trận Hill 2×2: Mã hóa thuận & Giải mã bằng ma trận nghịch đảo',
    difficulty: 'Nâng cao',
    prompt: 'Cho bảng chữ cái A = 0, ..., Z = 25 và hàm mã hóa Y = K · X (mod 26).\n1) Mã hóa bản rõ "ky" với ma trận khóa K = [[8, 3], [1, 1]].\n2) Giải mã bản mã "EC" với ma trận khóa K = [[8, 3], [7, 3]].',
    outline: [
      'Câu 1 (Mã hóa): Chuyển cặp chữ cái thành vectơ cột X, nhân K · X rồi lấy mod 26.',
      'Câu 2 (Giải mã): Tính định thức det(K) mod 26, tìm nghịch đảo det(K)^(-1) mod 26, suy ra K^(-1) = det(K)^(-1) · adj(K) mod 26.',
      'Nhân X = K^(-1) · Y (mod 26) để tìm bản rõ, sau đó thử nhân ngược K · X kiểm chứng.'
    ],
    steps: [
      {
        title: 'Bước 1: Mã hóa "ky" với K = [[8, 3], [1, 1]]',
        body: 'Đổi "ky" → X = (10, 24)^T.\n• y1 = (8×10 + 3×24) mod 26 = (80 + 72) mod 26 = 152 mod 26 = 22 (W)\n• y2 = (1×10 + 1×24) mod 26 = 34 mod 26 = 8 (I)\n→ Thu được bản mã "WI".'
      },
      {
        title: 'Bước 2: Tìm ma trận nghịch đảo K^(-1) mod 26 cho câu 2',
        body: 'Với K = [[8, 3], [7, 3]]:\n• det(K) = 8×3 - 3×7 = 24 - 21 = 3.\n• Tìm nghịch đảo của 3 mod 26: 3 × 9 = 27 ≡ 1 (mod 26) ⇒ det(K)^(-1) = 9.\n• Ma trận phụ hợp adj(K) = [[3, -3], [-7, 8]] ≡ [[3, 23], [19, 8]] (mod 26).\n• K^(-1) = 9 · [[3, 23], [19, 8]] mod 26 = [[27, 207], [171, 72]] mod 26 = [[1, 25], [15, 20]].'
      },
      {
        title: 'Bước 3: Giải mã "EC" và kiểm chứng',
        body: 'Đổi "EC" → Y = (4, 2)^T.\n• x1 = (1×4 + 25×2) mod 26 = 54 mod 26 = 2 (c)\n• x2 = (15×4 + 20×2) mod 26 = 100 mod 26 = 22 (w)\nKiểm tra ngược: 8×2 + 3×22 = 82 ≡ 4 (E); 7×2 + 3×22 = 80 ≡ 2 (C) (Chính xác).'
      }
    ],
    final_answer: '1) Bản mã: WI\n2) Ma trận K^(-1) = [[1, 25], [15, 20]], bản rõ: cw',
    exam_tip: 'Trong bài tự luận bắt buộc phải trình bày bước tìm det(K)^(-1) mod 26 và ma trận phụ hợp adj(K). Điều kiện để giải mã được là gcd(det(K), 26) = 1.'
  },
  {
    id: 'essay_4',
    category: 'calc',
    tag: 'Tính toán • Playfair',
    title: 'Hệ mã Playfair 5×5: Lập bảng khóa, chia cặp và mã hóa',
    difficulty: 'Trung bình',
    prompt: 'Quy ước gộp hai chữ cái I và J vào cùng một ô trong ma trận 5×5.\n1) Cho từ khóa "PLAYFAIR" và bản rõ "HELLO". Hãy trình bày bước chia cặp chuẩn bị mã hóa.\n2) Lập bảng Playfair với từ khóa "SECRET" và mã hóa bản rõ "SANFOUNDRY".',
    outline: [
      'Loại bỏ chữ trùng trong từ khóa, điền vào bảng 5×5 trước, sau đó điền các chữ cái còn lại theo thứ tự A→Z (gộp I/J).',
      'Chia bản rõ thành từng cặp 2 chữ; nếu 2 chữ trong cặp giống nhau thì chèn ký tự đệm (thường là X) vào giữa; nếu lẻ cuối thì thêm X.',
      'Áp dụng 3 quy tắc: cùng hàng (lấy bên phải), cùng cột (lấy bên dưới), khác hàng/cột (lấy 2 góc còn lại của hình chữ nhật, giữ nguyên hàng của từng chữ).'
    ],
    steps: [
      {
        title: 'Bước 1: Chia cặp "HELLO"',
        body: 'Tách từng cặp: HE | LL | O.\nVì cặp "LL" trùng nhau nên chèn "X" vào giữa → HE | LX | LO.'
      },
      {
        title: 'Bước 2: Lập ma trận 5×5 với từ khóa "SECRET"',
        body: 'Từ khóa bỏ trùng: S, E, C, R, T.\nBảng 5×5:\nS  E  C  R  T\nA  B  D  F  G\nH I/J K  L  M\nN  O  P  Q  U\nV  W  X  Y  Z'
      },
      {
        title: 'Bước 3: Mã hóa từng cặp của "SANFOUNDRY" → SA | NF | OU | ND | RY',
        body: '• SA: cùng cột 1 → dịch xuống thành AH\n• NF: khác hàng/cột → hình chữ nhật thành QA\n• OU: cùng hàng 4 → dịch phải (quay vòng) thành PN\n• ND: khác hàng/cột → hình chữ nhật thành PA\n• RY: cùng cột 4 → dịch xuống (quay vòng) thành FR'
      }
    ],
    final_answer: '1) Chia cặp "HELLO": HE LX LO\n2) Bản mã "SANFOUNDRY": AHQAPNPAFR',
    exam_tip: 'Lỗi hay mất điểm nhất ở Playfair là quên quay vòng khi chữ nằm ở mép phải/dưới cùng, hoặc đảo ngược thứ tự 2 góc hình chữ nhật (nhớ nguyên tắc: chữ nào giữ nguyên hàng của chữ đó).'
  },
  {
    id: 'essay_5',
    category: 'calc',
    tag: 'Tính toán • RSA',
    title: 'Hệ mật mã RSA: Tạo khóa, Lũy thừa Modulo & Sơ đồ Ký/Mã kết hợp',
    difficulty: 'Trọng tâm',
    prompt: '1) Người A chọn p = 17, q = 3, e = 5. Tìm khóa công khai và khóa bí mật của A.\n2) Mã hóa bản rõ x = 22 với khóa công khai (n = 265, e = 11).\n3) Người A có (p,q,e) = (17,3,5), người B có (p,q,e) = (11,5,13). Thực hiện quy trình "mã trước, ký sau" khi A gửi bản tin m = 10 cho B: A dùng khóa nào để mã và B dùng khóa nào để ký xác nhận?',
    outline: [
      'Công thức tạo khóa: n = p·q, φ(n) = (p-1)(q-1), tìm d sao cho e·d ≡ 1 (mod φ(n)).',
      'Lũy thừa modulo lớn: tách số mũ về tổng các lũy thừa của 2 (bình phương lặp) để không tràn số.',
      'Quy tắc ký/mã: Mã hóa gửi cho ai → dùng khóa công khai của người nhận; Ký → dùng khóa bí mật của người ký.'
    ],
    steps: [
      {
        title: 'Bước 1: Tạo cặp khóa của A (p = 17, q = 3, e = 5)',
        body: '• n = 17 × 3 = 51\n• φ(51) = (17 - 1)(3 - 1) = 16 × 2 = 32\n• Tìm d: 5·d ≡ 1 (mod 32) ⇒ 5 × 13 = 65 = 2×32 + 1 ⇒ d = 13.\n→ Khóa công khai: (51, 5); Khóa bí mật: (51, 13).'
      },
      {
        title: 'Bước 2: Mã hóa x = 22 với n = 265, e = 11',
        body: 'Cần tính y = 22^11 mod 265. Tách 11 = 8 + 2 + 1:\n• 22^1 ≡ 22 (mod 265)\n• 22^2 = 484 ≡ 219 (mod 265)\n• 22^4 ≡ 219^2 = 47961 ≡ 261 ≡ -4 (mod 265)\n• 22^8 ≡ (-4)^2 = 16 (mod 265)\n⇒ y ≡ 16 × 219 × 22 = 3504 × 22 ≡ 59 × 22 = 1298 ≡ 238 (mod 265).'
      },
      {
        title: 'Bước 3: Xác định khóa trong sơ đồ A và B',
        body: '• B có n_B = 11 × 5 = 55, φ(55) = 10 × 4 = 40, e_B = 13 ⇒ 13 × 37 = 481 ≡ 1 (mod 40) ⇒ d_B = 37.\n• A mã bản tin gửi cho B: dùng khóa công khai của người nhận B là (13, 55).\n• B ký lên bức điện: dùng khóa bí mật của chính B là d_B = 37.'
      }
    ],
    final_answer: '1) Công khai (51, 5) | Bí mật (51, 13)\n2) Bản mã y = 238\n3) A mã bằng (13, 55); B ký bằng d_B = 37',
    exam_tip: 'Khi giải bài tìm d với số lớn, dùng thuật toán Euclid mở rộng hoặc thử k trong công thức d = (k·φ(n) + 1) / e cho đến khi chia hết.'
  },
  {
    id: 'essay_6',
    category: 'calc',
    tag: 'Tính toán • Brute-force',
    title: 'Đánh giá độ an toàn khóa 128 bit trước tấn công vét cạn (Brute-force)',
    difficulty: 'Cơ bản',
    prompt: 'Một hệ thống mã hóa đối xứng sử dụng khóa dài 128 bit. Nếu kẻ tấn công dùng phương pháp vét cạn (brute-force) với tốc độ thử 10^9 khóa/giây, hãy tính số phép thử trung bình và thời gian cần thiết để tìm ra khóa.',
    outline: [
      'Xác định tổng không gian khóa: 2^n.',
      'Số lần thử trung bình để tìm thấy khóa: một nửa không gian khóa = 2^(n-1).',
      'Thời gian trung bình = Số lần thử trung bình / Tốc độ thử mỗi giây, rồi quy đổi sang năm.'
    ],
    steps: [
      {
        title: 'Bước 1: Tính tổng không gian khóa và số lần thử trung bình',
        body: '• Độ dài khóa n = 128 bit ⇒ Tổng số khóa có thể là 2^128.\n• Trung bình kẻ tấn công phải thử một nửa không gian khóa:\n  N_tb = 2^128 / 2 = 2^127 ≈ 1,7014 × 10^38 phép thử.'
      },
      {
        title: 'Bước 2: Tính thời gian theo giây và quy đổi ra năm',
        body: '• Thời gian (giây): t = 2^127 / 10^9 ≈ 1,7014 × 10^29 giây.\n• 1 năm ≈ 365,25 × 24 × 3600 ≈ 3,15576 × 10^7 giây.\n• Số năm chuẩn: t ≈ (1,7014 × 10^29) / (3,15576 × 10^7) ≈ 5,39 × 10^21 năm.'
      },
      {
        title: 'Bước 3: Kết luận độ an toàn (+ lưu ý đề thi trắc nghiệm)',
        body: 'Thời gian phá khóa lớn hơn rất nhiều lần tuổi của vũ trụ (~13,8 tỷ năm), nên khóa 128 bit an toàn thực tế trước tấn công vét cạn thuần túy.\n(Lưu ý: một số tài liệu trắc nghiệm EPU ghi đáp án 5,4 × 10^18 năm do tính theo tốc độ 10^12 phép thử/giây, nhưng số phép thử trung bình luôn là 2^127).'
      }
    ],
    final_answer: 'Số lần thử trung bình: 2^127 lần; Thời gian ≈ 5,39 × 10^21 năm (hoặc 5,4 × 10^18 năm nếu tốc độ 10^12/giây)',
    exam_tip: 'Ghi rõ công thức trung bình 2^(n-1) = 2^127 trước khi bấm máy tính; tránh nhầm thành 2^128 hoặc 2^64.'
  },
  {
    id: 'essay_7',
    category: 'theory',
    tag: 'Lý thuyết • Nền tảng ATTT',
    title: 'Mô hình CIA (Bảo mật – Toàn vẹn – Khả dụng) và các mối đe dọa',
    difficulty: 'Trọng tâm',
    prompt: 'Trình bày 3 mục tiêu cơ bản của An toàn bảo mật thông tin (mô hình CIA): Tính bảo mật (Confidentiality), Tính toàn vẹn (Integrity), Tính khả dụng (Availability). Nêu định nghĩa, cơ chế bảo đảm và ví dụ nguy cơ vi phạm cho mỗi thuộc tính.',
    outline: [
      'Nêu khái quát mô hình tam giác CIA.',
      'Phân tích lần lượt 3 thuộc tính theo cấu trúc: Định nghĩa → Biện pháp/Cơ chế → Ví dụ vi phạm.',
      'Bổ sung thuộc tính mở rộng (Tính không chối bỏ - Non-repudiation) để bài làm sâu hơn.'
    ],
    steps: [
      {
        title: '1. Tính bảo mật / Bí mật (Confidentiality)',
        body: '• Định nghĩa: Đặc tính bảo đảm chỉ những người dùng/tiến trình được cấp phép mới có quyền truy xuất thông tin.\n• Cơ chế: Mã hóa dữ liệu (AES, RSA), kiểm soát truy cập (phân quyền RBAC, mật khẩu, xác thực đa yếu tố).\n• Nguy cơ: Nghe lén mạng, lộ mật khẩu, một người dùng xem trái phép dữ liệu của người khác.'
      },
      {
        title: '2. Tính toàn vẹn (Integrity)',
        body: '• Định nghĩa: Bảo đảm dữ liệu không bị sửa đổi, giả mạo hoặc xóa bỏ trái phép trong quá trình lưu trữ và truyền tải.\n• Cơ chế: Gồm cơ chế ngăn chặn (phân quyền ghi, mã hóa xác thực) và cơ chế phát hiện (hàm băm SHA-2/MD5, MAC, chữ ký số).\n• Nguy cơ: Virus xóa/sửa tệp trên đĩa cứng, tấn công SQL Injection làm sai lệch cơ sở dữ liệu, sửa gói tin trên đường truyền.'
      },
      {
        title: '3. Tính khả dụng (Availability)',
        body: '• Định nghĩa: Bảo đảm thông tin và hệ thống luôn sẵn sàng đáp ứng cho các nhu cầu truy xuất hợp lệ đúng lúc.\n• Cơ chế: Dự phòng phần cứng/mạng, sao lưu & phục hồi (Backup/Restore), tường lửa, cân bằng tải, chống DDoS.\n• Nguy cơ: Tấn công từ chối dịch vụ (DoS/DDoS), mất điện thường xuyên, hỏng phần cứng, ransomware khóa hệ thống.'
      }
    ],
    final_answer: 'Tóm tắt ngắn: Confidentiality = Giữ kín đúng người; Integrity = Đúng nguyên vẹn dữ liệu; Availability = Sẵn sàng cho truy cập hợp lệ.',
    exam_tip: 'Phân biệt nhanh trong đề thi: "Virus xóa tập tin" ảnh hưởng Toàn vẹn (hoặc Khả dụng tùy ngữ cảnh phá hủy dữ liệu), "Mất điện / DoS" ảnh hưởng Khả dụng, "Xem trộm thông tin" ảnh hưởng Bí mật.'
  },
  {
    id: 'essay_8',
    category: 'theory',
    tag: 'Lý thuyết • Mật mã học',
    title: 'So sánh Mã hóa Đối xứng (DES, AES) và Bất đối xứng (RSA)',
    difficulty: 'Trọng tâm',
    prompt: 'So sánh hệ mật mã khóa bí mật (đối xứng: DES, TDES, AES) và hệ mật mã khóa công khai (bất đối xứng: RSA). Giải thích vì sao trong thực tế (như HTTPS/SSL) người ta thường kết hợp cả hai loại?',
    outline: [
      'Lập bảng so sánh theo 5 tiêu chí: Số lượng khóa, Tốc độ, Độ phức tạp/an toàn, Thuật toán tiêu biểu, Ứng dụng chính.',
      'Giải thích cơ chế kết hợp (Hybrid Encryption): dùng bất đối xứng để trao đổi khóa phiên, dùng đối xứng để mã hóa dữ liệu lớn.'
    ],
    steps: [
      {
        title: '1. Đặc điểm Mã hóa Đối xứng (DES, TDES, AES)',
        body: '• Khóa: Dùng chung 1 khóa bí mật để mã hóa và giải mã.\n• Tốc độ: Rất nhanh, chi phí tính toán thấp, phù hợp mã hóa dữ liệu dung lượng lớn.\n• Tham số chuẩn: DES (khối 64 bit, khóa thực 56 bit, 16 vòng Feistel); TDES (3 lần DES, có thể giải mã bản mã DES); AES (khối 128 bit, khóa 128/192/256 bit, 10–14 vòng).\n• Nhược điểm: Khó phân phối và quản lý khóa bí mật an toàn khi số người dùng lớn.'
      },
      {
        title: '2. Đặc điểm Mã hóa Bất đối xứng (RSA)',
        body: '• Khóa: Dùng 1 cặp khóa khác nhau gồm Khóa công khai (Public key) và Khóa bí mật (Private key).\n• Tốc độ: Chậm hơn đáng kể so với mã hóa đối xứng ở cùng độ dài dữ liệu (vì dùng lũy thừa modulo số nguyên lớn).\n• Cơ sở toán học RSA: Độ khó phân tích tích hai số nguyên tố lớn n = p × q.\n• Ưu điểm: Giải quyết bài toán phân phối khóa và hỗ trợ chữ ký số (tính không chối bỏ).'
      },
      {
        title: '3. Vì sao phải kết hợp cả hai trong giao thức thực tế (SSL/TLS)?',
        body: '• Giai đoạn bắt tay (Handshake): Dùng RSA (hoặc ECDHE) để xác thực danh tính và trao đổi an toàn một "khóa phiên" (Session Key) đối xứng.\n• Giai đoạn truyền dữ liệu: Dùng AES (đối xứng) với khóa phiên vừa tạo để mã hóa toàn bộ luồng dữ liệu tốc độ cao.'
      }
    ],
    final_answer: 'Đối xứng = Nhanh, 1 khóa chung, khó chia sẻ khóa; Bất đối xứng = Chậm, 2 khóa (công khai/bí mật), dễ trao đổi khóa & ký số → Kết hợp để vừa an toàn vừa đạt tốc độ cao.',
    exam_tip: 'Nếu đề hỏi "Thứ tự 1 vòng AES", nhớ chuẩn: SubBytes → ShiftRows → MixColumns → AddRoundKey.'
  },
  {
    id: 'essay_9',
    category: 'theory',
    tag: 'Lý thuyết • Chữ ký số & PKI',
    title: 'Hàm băm (MD5/SHA), Chữ ký số và Hạ tầng khóa công khai (PKI)',
    difficulty: 'Trung bình',
    prompt: '1) Phân biệt Hàm băm (MD5/SHA) với Mã hóa; vì sao không dùng MD5 để mã hóa tin nhắn trao đổi giữa hai người dùng?\n2) Trình bày quy trình tạo và xác minh Chữ ký số, các thuộc tính bảo mật mà chữ ký số cung cấp, và vai trò của PKI / CA.',
    outline: [
      'Nêu 2 tính chất cốt lõi của hàm băm: một chiều (không giải mã ngược được) và tính duy nhất/kháng xung đột.',
      'Mô tả quy trình: Băm thông điệp → Ký bằng khóa bí mật người gửi → Người nhận xác minh bằng khóa công khai người gửi.',
      'Nêu vai trò của PKI và CA trong việc cấp, lưu trữ, thu hồi chứng chỉ số (Digital Certificate).'
    ],
    steps: [
      {
        title: '1. Hàm băm (Hash Function) và lý do không dùng MD5 để mã hóa tin nhắn',
        body: '• Hàm băm (MD5 - Message Digest, SHA-2, SHA-3) biến đổi dữ liệu độ dài bất kỳ thành chuỗi băm cố định.\n• Tính chất: Một chiều (one-way) và chống đụng độ.\n• Lý do không dùng MD5 mã hóa tin nhắn: MD5 là hàm băm một chiều, KHÔNG có khóa và KHÔNG thể giải mã để khôi phục lại thông điệp gốc; MD5 chỉ phù hợp lưu trữ kiểm tra mật khẩu hoặc kiểm tra toàn vẹn tệp.'
      },
      {
        title: '2. Quy trình và lợi ích của Chữ ký số (Digital Signature)',
        body: '• Tạo chữ ký: Người gửi băm thông điệp rồi mã hóa giá trị băm bằng KHÓA BÍ MẬT của chính mình.\n• Xác minh: Người nhận giải mã chữ ký bằng KHÓA CÔNG KHAI của người gửi và so sánh với giá trị băm tự tính lại.\n• Lợi ích (3 có, 1 không): Xác minh người gửi, Chứng minh tính toàn vẹn, Thực thi tính không thể từ chối (Non-repudiation). Lưu ý: chữ ký số KHÔNG dùng để xác minh người nhận.'
      },
      {
        title: '3. Hạ tầng khóa công khai (PKI) và Tổ chức chứng thực (CA)',
        body: '• PKI là hệ thống phần cứng, phần mềm, chính sách và tiêu chuẩn (như PKCS) để quản lý, cấp phát, lưu trữ và thu hồi khóa công khai/chứng chỉ số.\n• Chứng chỉ số (Digital Certificate) do CA phát hành giúp gắn kết định danh một người dùng/máy chủ với khóa công khai của họ, chống tấn công giả mạo.'
      }
    ],
    final_answer: 'Hàm băm kiểm tra toàn vẹn (không giải mã được); Chữ ký số ký bằng khóa riêng người gửi để đảm bảo xác thực + toàn vẹn + không chối bỏ; PKI/CA bảo chứng độ tin cậy của khóa công khai.',
    exam_tip: 'Mẹo nhớ câu bẫy trắc nghiệm: Chữ ký điện tử KHÔNG xác minh người nhận thông điệp, và khóa KHÔNG bao giờ được lưu trong "digest".'
  },
  {
    id: 'essay_10',
    category: 'theory',
    tag: 'Lý thuyết • Bảo mật Web',
    title: 'Các cuộc tấn công Web phổ biến (SQLi, XSS, DoS/DDoS, Directory Traversal)',
    difficulty: 'Trung bình',
    prompt: 'Trình bày bản chất, tác hại và biện pháp phòng chống đối với 4 kiểu tấn công ứng dụng Web thường gặp: SQL Injection, Cross-Site Scripting (XSS), Directory Traversal và DoS/DDoS.',
    outline: [
      'Với mỗi kiểu tấn công, trình bày đủ 3 ý: Cơ chế khai thác → Hậu quả thực tế → Cách phòng chống.',
      'Nhấn mạnh điểm khác biệt giữa SQLi (nhắm vào CSDL máy chủ) và XSS (nhắm vào trình duyệt người dùng khác).'
    ],
    steps: [
      {
        title: '1. SQL Injection (SQLi)',
        body: '• Bản chất: Chèn câu lệnh SQL độc hại vào ô nhập liệu (form, URL) chưa được kiểm tra lọc đầu vào.\n• Tác hại: Vượt qua đăng nhập, đọc trái phép dữ liệu (SĐT khách hàng, cấu trúc bảng), sửa hoặc xóa bảng CSDL (không thể trực tiếp format ổ cứng máy chủ ứng dụng web).\n• Phòng chống: Kiểm tra & làm sạch dữ liệu đầu vào (Input Validation), dùng truy vấn tham số hóa (Prepared Statements).'
      },
      {
        title: '2. Cross-Site Scripting (XSS)',
        body: '• Bản chất: Chèn tập lệnh phía máy khách (JavaScript) vào trang web để chạy trên trình duyệt của người dùng khác.\n• Điểm khác biệt: XSS yêu cầu trình duyệt thực thi, không tấn công trực tiếp vào máy chủ web để phá CSDL mà đánh cắp cookie/phiên của nạn nhân.\n• Phòng chống: Mã hóa ký tự đặc biệt đầu ra (HTML Encoding), chính sách Content Security Policy (CSP), đặt cờ HttpOnly cho cookie.'
      },
      {
        title: '3. Directory Traversal & DoS / DDoS',
        body: '• Directory Traversal: Lợi dụng chuỗi "../" để truy cập trái phép các tệp nằm ngoài thư mục gốc của web.\n• DoS / DDoS: Làm cạn kiệt tài nguyên (SYN flood, Ping flood, Smurf) khiến người dùng hợp lệ không truy cập được; có thể hạn chế bằng lập trình, giới hạn tốc độ, tường lửa và cân bằng tải.'
      }
    ],
    final_answer: 'SQLi đánh vào CSDL qua input chưa lọc; XSS đánh vào trình duyệt người dùng qua script chèn; Directory Traversal vượt thư mục gốc; DDoS đánh sập tính khả dụng.',
    exam_tip: 'Tường lửa mạng truyền thống thường khó chặn SQLi/XSS vì chúng bỏ qua nội dung lớp ứng dụng (lưu lượng HTTP hợp lệ về mặt cổng 80/443); cần WAF (Web Application Firewall) và vá mã nguồn.'
  },
  {
    id: 'essay_11',
    category: 'theory',
    tag: 'Lý thuyết • Chương 4 EPU',
    title: 'Chương 4: An toàn thiết bị, Hệ điều hành, Ứng dụng & Phòng ngừa mất dữ liệu (DLP)',
    difficulty: 'Trọng tâm',
    prompt: 'Dựa trên nội dung Chương 4 (An toàn thiết bị mạng và ứng dụng), trình bày:\n1) Các cấp độ kiểm soát an ninh và bảo mật vật lý thiết bị.\n2) Quy trình bảo mật Hệ điều hành thông qua cấu hình (Baseline & Security Template).\n3) Khái niệm và 3 trạng thái dữ liệu mà hệ thống DLP (Data Loss Prevention) kiểm tra.',
    outline: [
      'Nêu 2 cấp độ kiểm soát an ninh (Hành chính & Kỹ thuật/Hoạt động) và phòng thủ vành đai ngoài.',
      'Trình bày 4 bước bảo mật qua cấu hình và 2 cách triển khai Security Template trên Windows.',
      'Giải thích DLP cùng 3 trạng thái: Data in-use, Data in-transit, Data at-rest.'
    ],
    steps: [
      {
        title: '1. Kiểm soát an ninh & Bảo mật hiện trường/phần cứng',
        body: '• 2 cấp độ kiểm soát: Kiểm soát hành chính (chính sách, tiêu chuẩn, thủ tục vận hành) và Kiểm soát hoạt động (Activity phase controls: Preventive, Detective, Corrective, Deterrent, Compensating — lưu ý "Resource control" không phải activity phase control).\n• Bảo mật hiện trường & vành đai ngoài: Bảo vệ thiết bị khỏi truy cập vật lý trái phép (khóa cửa, camera, thiết bị phát hiện chuyển động dựa trên siêu âm/hồng ngoại/vi sóng...).\n• Bảo mật phần cứng: Bảo vệ máy chủ, laptop và thiết bị lưu trữ di động.'
      },
      {
        title: '2. Bảo mật Hệ điều hành & Ứng dụng',
        body: '• 2 cách tiếp cận: Cấu hình đúng sau khi cài đặt để củng cố (Hardening) và thắt chặt lỗ hổng.\n• 4 bước cấu hình an toàn: (1) Xây dựng chính sách bảo mật → (2) Thực hiện cơ sở phần mềm máy chủ (Baselining) → (3) Cấu hình cài đặt bảo mật HĐH (Security Templates trên Windows có thể triển khai thủ công hoặc tự động qua Group Policy/Active Directory) → (4) Triển khai & quản lý.\n• Antimalware & Antispam: Lọc Bayesian, Whitelist/Blacklist, Greylist.'
      },
      {
        title: '3. Hệ thống phòng ngừa mất dữ liệu (DLP)',
        body: '• DLP là hệ thống công cụ nhận dạng, giám sát và bảo vệ dữ liệu nhạy cảm khỏi rò rỉ trái phép.\n• 3 trạng thái DLP kiểm tra:\n  - Data in-use: Dữ liệu đang được sử dụng trên thiết bị đầu cuối.\n  - Data in-transit (in-motion): Dữ liệu đang truyền qua mạng (qua DLP network sensors giám sát email, chat, web).\n  - Data at-rest: Dữ liệu đang lưu trữ tĩnh trên ổ đĩa, máy chủ, CSDL.'
      }
    ],
    final_answer: 'Chương 4 bao phủ 3 lớp: Thiết bị/Vật lý (kiểm soát & vành đai) → Hệ điều hành/Ứng dụng (Hardening, Baseline, Template, Antimalware) → Dữ liệu (DLP ở 3 trạng thái in-use, in-transit, at-rest).',
    exam_tip: 'Nhớ kỹ tên tiếng Anh 3 trạng thái DLP và các ngoại lệ hay thi trong Chương 4: "Resource control" KHÔNG phải activity phase control.'
  },
  {
    id: 'essay_12',
    category: 'theory',
    tag: 'Lý thuyết • Chương 5 EPU',
    title: 'Chương 5: An toàn mạng, Giao thức SSLv3/TLS & Khóa phiên',
    difficulty: 'Trọng tâm',
    prompt: 'Dựa trên nội dung Chương 5 (An toàn mạng), trình bày:\n1) Mục tiêu của một giao thức bảo mật Web và 2 thành phần cơ bản của SSLv3.\n2) Cơ chế thiết lập khóa phiên bí mật (Ks) bằng mã hóa công khai và xác thực.\n3) Phân biệt khái niệm SSL Session và SSL Connection.',
    outline: [
      'Nêu 4 yếu tố giao thức bảo mật xác định (định danh, trao đổi khóa phiên, mã hóa dữ liệu, toàn vẹn).',
      'Trình bày 2 giao thức con của SSL: SSL Handshaking Protocol và SSL Record Protocol.',
      'Giải thích rõ sự khác nhau giữa SSL Session (phiên làm việc dài hạn, chứa chứng thực & khóa chủ) và SSL Connection (kết nối truyền tải ngắn hạn).'
    ],
    steps: [
      {
        title: '1. Giao thức bảo mật Web & Cấu trúc 2 phần của SSLv3',
        body: '• Mục tiêu giao thức bảo mật: (1) Định danh các cá thể trao đổi; (2) Trao đổi khóa phiên bí mật Ks; (3) Mã hóa dữ liệu truyền; (4) Đảm bảo toàn vẹn dữ liệu.\n• SSL (Secure Socket Layer) bảo mật dữ liệu qua socket (tiền thân của TLS), gồm 2 thành phần:\n  - SSL Handshaking Protocol (Giao thức bắt tay): Thực hiện trước khi truyền số liệu để thương lượng thuật toán, xác thực chứng chỉ và thiết lập khóa phiên Ks.\n  - SSL Record Protocol (Giao thức truyền số liệu): Đóng gói, nén, tính MAC toàn vẹn và mã hóa dữ liệu bằng khóa phiên.'
      },
      {
        title: '2. Thiết lập khóa phiên Ks bằng mã hóa khóa công khai',
        body: '• Máy khách (Client) tạo ngẫu nhiên khóa phiên bí mật Ks (dùng thuật toán đối xứng tốc độ cao).\n• Client dùng Khóa công khai của Máy chủ (Server) để mã hóa Ks rồi gửi sang Server.\n• Chỉ Server sở hữu Khóa bí mật tương ứng mới giải mã được Ks (mô hình chứng thực 1 phía Server — phổ biến trong HTTPS).'
      },
      {
        title: '3. Phân biệt SSL Session và SSL Connection',
        body: '• SSL Session (Phiên): Được tạo khi trình duyệt kết nối tới trang chủ một website; lưu trữ thông tin chứng thực và bí mật chung dùng lại để đỡ phải bắt tay RSA tốn kém nhiều lần.\n• SSL Connection (Kết nối): Mỗi lần click vào link hoặc tải một tài nguyên khác trên website tạo ra một kết nối truyền dữ liệu tạm thời kế thừa từ SSL Session hiện có.'
      }
    ],
    final_answer: 'SSL gồm Handshaking Protocol (bắt tay, trao đổi Ks bằng khóa công khai) và Record Protocol (mã hóa truyền dữ liệu bằng Ks). Một SSL Session có thể phục vụ nhiều SSL Connection.',
    exam_tip: 'Nhớ vị trí SSL/TLS nằm giữa tầng Ứng dụng (HTTP) và tầng Giao vận (TCP), giúp bảo mật cho HTTP tạo thành HTTPS (cổng 443).'
  }
];
