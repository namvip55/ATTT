const CALC_CATEGORIES = {
  "dang_1": {
    "title": "Dạng 1: Hệ mã Dịch chuyển (Caesar / Shift Cipher)",
    "formula": "C = (P + k) mod 26 (Mã hóa) | P = (C - k) mod 26 (Giải mã) [Bảng mã: A=0, B=1, ..., Z=25]",
    "trick": "⚡ MẸO 3 GIÂY: Chỉ cần tính đúng chữ cái ĐẦU TIÊN của bản rõ hoặc bản mã, sau đó đối chiếu ngay với 4 đáp án để chọn, không cần dịch nguyên cả từ!",
    "shortcut_casio": "Đổi chữ ra số: A=0, B=1... Nhập (Số + k) mod 26 (hoặc trừ k khi giải mã). Nếu âm thì cộng thêm 26."
  },
  "dang_2": {
    "title": "Dạng 2: Hệ mã Vigenere",
    "formula": "Ci = (Pi + Ki) mod 26 (Mã hóa) | Pi = (Ci - Ki) mod 26 (Giải mã) [Khóa K lặp lại tuần hoàn tương ứng từng ký tự]",
    "trick": "⚡ MẸO 3 GIÂY: Lấy chữ cái ĐẦU của bản mã TRỪ đi chữ cái ĐẦU của khóa K: P1 = (C1 - K1) mod 26. Ra chữ nào nhìn ngay 4 đáp án, thường chỉ có 1 đáp án bắt đầu bằng chữ đó!",
    "shortcut_casio": "Ví dụ: C='R'(17), K='K'(10) -> P = (17 - 10) mod 26 = 7 (H) -> Chọn ngay đáp án bắt đầu bằng chữ H ('hill')."
  },
  "dang_3": {
    "title": "Dạng 3: Hệ mã Ma trận Hill",
    "formula": "Hàm mã hóa: Y = K * X (mod 26). Y là bản mã, X là bản rõ, K là ma trận khóa [[k11, k12], [k21, k22]].",
    "trick": "⚡ MẸO 5 GIÂY THAY NGƯỢC: TUYỆT ĐỐI KHÔNG tìm ma trận nghịch đảo K^-1 (rất mất thời gian)! Hãy LẤY 4 ĐÁP ÁN NHÂN VỚI DÒNG ĐẦU CỦA K: (k11*x1 + k12*x2) mod 26. Nếu ra đúng chữ cái đầu của bản mã thì đó là đáp án đúng 100%!",
    "shortcut_casio": "Ví dụ: K=[[8,3],[7,3]], bản mã 'EC' (E=4, C=2). Thử đáp án 'cw' (c=2, w=22): (8*2 + 3*22) mod 26 = 82 mod 26 = 4 ('E') -> Chọn ngay!"
  },
  "dang_4": {
    "title": "Dạng 4: Hệ mật mã RSA - Tạo cặp khóa (Public & Private Key)",
    "formula": "n = p * q | phi(n) = (p - 1)*(q - 1) | e * d ≡ 1 (mod phi(n)). Khóa công khai: (n, e) hoặc (e, n). Khóa riêng: (n, d) hoặc d.",
    "trick": "⚡ MẸO 5 GIÂY:\n1. Khóa công khai: Tính n = p * q, ghép với e đề cho. Loại ngay 3 đáp án có n sai!\n2. Khóa riêng d: Thử 4 đáp án d vào máy tính Casio: (e * d) mod phi(n) = 1 (hoặc e*d - 1 chia hết cho phi(n)) là lụm đáp án!",
    "shortcut_casio": "Ví dụ: p=17, q=3, e=5 -> n=51, phi(n)=16*2=32. Khóa công khai: (51, 5). Khóa riêng: thử d=13 -> (5*13) mod 32 = 65 mod 32 = 1 -> Chọn (51, 13)."
  },
  "dang_5": {
    "title": "Dạng 5: Hệ mật mã RSA - Mã hóa & Giải mã số lũy thừa Modulo",
    "formula": "Mã hóa: y = x^e mod n | Giải mã: x = y^d mod n",
    "trick": "⚡ MẸO BẤM MÁY TÍNH: Tách lũy thừa lớn thành các số mũ nhị phân nhỏ (2, 4, 8) rồi nhân lại và mod n từng bước để máy tính không bị tràn màn hình (Math ERROR)!",
    "shortcut_casio": "Ví dụ: x=22, e=11, n=265. Tách 11 = 8 + 2 + 1. Bấm: 22^2 mod 265 = 219. 22^4 = 219^2 mod 265 = 261. 22^8 = 261^2 mod 265 = 16. Nhân lại: 16 * 219 * 22 mod 265 = 238!"
  },
  "dang_6": {
    "title": "Dạng 6: Quy trình Ký số và Mã hóa RSA (Mã trước ký sau / Ký trước mã sau)",
    "formula": "QUY TẮC BẤT BIẾN:\n• MÃ HÓA gửi cho ai -> DÙNG KHÓA CÔNG KHAI CỦA NGƯỜI NHẬN (để chỉ người nhận có khóa bí mật mới giải mã được).\n• KÝ SỐ lên thông điệp -> DÙNG KHÓA BÍ MẬT CỦA CHÍNH NGƯỜI GỬI (để người nhận xác thực nguồn gốc bằng khóa công khai của người gửi).",
    "trick": "⚡ MẸO 2 GIÂY THUỘC LÒNG:\n1. 'B mã hóa gửi A' -> A nhận -> Chọn Khóa công khai của A (eA, nA).\n2. 'A mã hóa gửi B' -> B nhận -> Chọn Khóa công khai của B (eB, nB).\n3. 'B ký lên bức điện' -> B gửi -> Chọn Khóa riêng (bí mật) của B (dB).\n4. 'A ký lên bức điện' -> A gửi -> Chọn Khóa riêng (bí mật) của A (dA).",
    "shortcut_casio": "Đọc đề xác định đúng 2 từ khóa: [MÃ HÓA hay KÝ] + [AI GỬI CHO AI]. Nhìn 2 từ khóa là khoanh ngay đáp án trong 2 giây!"
  },
  "dang_7": {
    "title": "Dạng 7: Độ phức tạp Brute-Force & Không gian khóa",
    "formula": "Khóa độ dài n bit:\n• Tổng không gian khóa = 2^n khả năng.\n• Số lần thử trung bình vét cạn = 2^(n - 1) lần.\n• Thời gian thực hiện = (2^(n - 1)) / (Tốc độ xử lý phép thử mỗi giây).",
    "trick": "⚡ MẸO 2 GIÂY: Khóa 128 bit -> Số lần thử trung bình luôn là 2^(128 - 1) = 2^127. Thấy đáp án nào có '2^127 lần' là khoanh luôn!",
    "shortcut_casio": "Thời gian = 2^127 / 10^9 giây = 1.7014 * 10^29 giây ≈ 5.4 * 10^18 năm."
  },
  "dang_8": {
    "title": "Dạng 8: Các tham số kỹ thuật then chốt (Học thuộc lòng)",
    "formula": "• DES: Khóa thực 56 bit (khóa danh định 64 bit, có 8 bit chẵn lẻ), 16 vòng lặp Feistel, khối 64 bit.\n• AES: Kích thước khối cố định 128 bit, kích thước khóa 128 / 192 / 256 bit.\n• Cổng mạng (Port): HTTPS (443), HTTP (80), FTP (21), SSH (22), Telnet (23), SMTP (25), DNS (53), POP3 (110).",
    "trick": "⚡ MẸO NHỚ NHANH: DES = 16 vòng, khóa 56 bit | AES = khối 128 bit | HTTPS = 443 | FTP = 21 | SSH = 22.",
    "shortcut_casio": "Học thuộc các cặp số này, xuất hiện trực tiếp trong trắc nghiệm không cần tính toán!"
  }
};

const QUESTIONS_DATABASE = [
  {
    "id": "q_1",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 1,
    "question": "Giải mã là gì?",
    "options": [
      "Biến đổi thông tin không đọc được thành dạng đọc được",
      "Tấn công hệ mật mã để tìm bản rõ và khóa bí mật",
      "Biến đổi thông tin đọc được thành dạng không đọc được",
      "Biến đổi thông tin không nhìn được thành dạng nhìn được"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_2",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 2,
    "question": "Phá mã là gì?",
    "options": [
      "Quá trình tấn công hệ mật mã để tìm bản rõ hoặc khóa bí mật",
      "Quá trình thực hiện giải mã hợp lệ",
      "Biến đổi thông tin không đọc được thành dạng đọc được",
      "Biến đổi thông tin đọc được thành dạng không đọc được"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_3",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 3,
    "question": "Để bảo đảm an toàn thông tin, nên thực hiện biện pháp nào?",
    "options": [
      "Kết hợp mã hóa, tường lửa và phân quyền truy cập",
      "Chỉ sử dụng phương pháp mã hóa",
      "Chỉ sử dụng tường lửa",
      "Chỉ phân quyền truy cập thông tin"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_4",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 4,
    "question": "Trong hệ mã Vigenère, mỗi khối bản rõ được mã hóa có độ dài bao nhiêu ký tự?",
    "options": [
      "m ký tự (m là độ dài khóa)",
      "1 ký tự",
      "2 ký tự",
      "26 ký tự"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_5",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 5,
    "question": "Bản rõ “viet”, khóa “USE” (Vigenère) cho bản mã nào?",
    "options": [
      "pain",
      "viet",
      "page",
      "pail"
    ],
    "correct": 0,
    "is_calc": true,
    "calc_type": "dang_2",
    "calc_hint": "Vigenère: C_i = (P_i + K_i) mod 26 | P_i = (C_i - K_i) mod 26. Tính chữ cái đầu tiên để chọn nhanh!",
    "explanation": "Áp dụng phép cộng/trừ Vigenère theo khóa lặp (A=0..Z=25) → kết quả: pain.",
    "casio_solution": "⚡ Mẹo 3 giây (tính chữ đầu đối chiếu 4 đáp án):\n• Chữ 1 (V=21, K=U=20): bấm (21 + 20) [ALPHA][□/□] 26 [=] → R=15 ('P')\n• Chữ 2 (I=8, K=S=18): bấm (8 + 18) [ALPHA][□/□] 26 [=] → R=0 ('A')\n→ Chọn đáp án đúng là \"pain\".",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu & trùng câu khác"
  },
  {
    "id": "q_6",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 6,
    "question": "Bản rõ “hoa”, khóa “BYE” (Vigenère) cho bản mã nào?",
    "options": [
      "IME",
      "IMJ",
      "IKD",
      "IOK"
    ],
    "correct": 0,
    "is_calc": true,
    "calc_type": "dang_2",
    "calc_hint": "Vigenère: C_i = (P_i + K_i) mod 26 | P_i = (C_i - K_i) mod 26. Tính chữ cái đầu tiên để chọn nhanh!",
    "explanation": "Áp dụng phép cộng/trừ Vigenère theo khóa lặp (A=0..Z=25) → kết quả: IME.",
    "casio_solution": "⚡ Mẹo 3 giây (tính chữ đầu đối chiếu 4 đáp án):\n• Chữ 1 (H=7, K=B=1): bấm (7 + 1) [ALPHA][□/□] 26 [=] → R=8 ('I')\n• Chữ 2 (O=14, K=Y=24): bấm (14 + 24) [ALPHA][□/□] 26 [=] → R=12 ('M')\n→ Chọn đáp án đúng là \"IME\".",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu & trùng câu khác"
  },
  {
    "id": "q_7",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 7,
    "question": "Bản rõ “sach”, khóa “READ” (Vigenère) cho bản mã nào?",
    "options": [
      "JECK",
      "GHKN",
      "OPJF",
      "JEKC"
    ],
    "correct": 0,
    "is_calc": true,
    "calc_type": "dang_2",
    "calc_hint": "Vigenère: C_i = (P_i + K_i) mod 26 | P_i = (C_i - K_i) mod 26. Tính chữ cái đầu tiên để chọn nhanh!",
    "explanation": "Áp dụng phép cộng/trừ Vigenère theo khóa lặp (A=0..Z=25) → kết quả: JECK.",
    "casio_solution": "⚡ Mẹo 3 giây (tính chữ đầu đối chiếu 4 đáp án):\n• Chữ 1 (S=18, K=R=17): bấm (18 + 17) [ALPHA][□/□] 26 [=] → R=9 ('J')\n• Chữ 2 (A=0, K=E=4): bấm (0 + 4) [ALPHA][□/□] 26 [=] → R=4 ('E')\n→ Chọn đáp án đúng là \"JECK\".",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu & trùng câu khác"
  },
  {
    "id": "q_8",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 8,
    "question": "Bản rõ “nhai”, khóa “HOA” (Vigenère) cho bản mã nào?",
    "options": [
      "UVAP",
      "UVAK",
      "UVBP",
      "UVAL"
    ],
    "correct": 0,
    "is_calc": true,
    "calc_type": "dang_2",
    "calc_hint": "Vigenère: C_i = (P_i + K_i) mod 26 | P_i = (C_i - K_i) mod 26. Tính chữ cái đầu tiên để chọn nhanh!",
    "explanation": "Áp dụng phép cộng/trừ Vigenère theo khóa lặp (A=0..Z=25) → kết quả: UVAP.",
    "casio_solution": "⚡ Mẹo 3 giây (tính chữ đầu đối chiếu 4 đáp án):\n• Chữ 1 (N=13, K=H=7): bấm (13 + 7) [ALPHA][□/□] 26 [=] → R=20 ('U')\n• Chữ 2 (H=7, K=O=14): bấm (7 + 14) [ALPHA][□/□] 26 [=] → R=21 ('V')\n→ Chọn đáp án đúng là \"UVAP\".",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu & trùng câu khác"
  },
  {
    "id": "q_9",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 9,
    "question": "Khi áp dụng khóa “USE” cho bản rõ dài hơn 3 ký tự, cách ghép khóa nào đúng?",
    "options": [
      "Lặp khóa thành chuỗi USEUSEUSE… ghép lần lượt với bản rõ",
      "Dùng khóa một lần rồi bỏ các ký tự còn lại",
      "Đảo khóa thành ESU trước mỗi lần ghép",
      "Ghép toàn bộ bản rõ với duy nhất chữ U"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_10",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 10,
    "question": "Giải mã bản mã “ICVM” với khóa “GO” (Vigenère) được bản rõ nào?",
    "options": [
      "copy",
      "page",
      "pase",
      "cont"
    ],
    "correct": 0,
    "is_calc": true,
    "calc_type": "dang_2",
    "calc_hint": "Vigenère: C_i = (P_i + K_i) mod 26 | P_i = (C_i - K_i) mod 26. Tính chữ cái đầu tiên để chọn nhanh!",
    "explanation": "Áp dụng phép cộng/trừ Vigenère theo khóa lặp (A=0..Z=25) → kết quả: copy.",
    "casio_solution": "⚡ Mẹo 3 giây (tính chữ đầu đối chiếu 4 đáp án):\n• Chữ 1 (I=8, K=G=6): bấm (8 - 6) [ALPHA][□/□] 26 [=] → R=2 ('C')\n• Chữ 2 (C=2, K=O=14): bấm (2 - 14) [ALPHA][□/□] 26 [=] → R=-12 → -12+26 = 14 ('O')\n→ Chọn đáp án đúng là \"copy\".",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu & trùng câu khác"
  },
  {
    "id": "q_11",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 11,
    "question": "Giải mã bản mã “RXVA” với khóa “KP” (Vigenère) được bản rõ nào?",
    "options": [
      "hill",
      "bill",
      "sice",
      "viet"
    ],
    "correct": 0,
    "is_calc": true,
    "calc_type": "dang_2",
    "calc_hint": "Vigenère: C_i = (P_i + K_i) mod 26 | P_i = (C_i - K_i) mod 26. Tính chữ cái đầu tiên để chọn nhanh!",
    "explanation": "Áp dụng phép cộng/trừ Vigenère theo khóa lặp (A=0..Z=25) → kết quả: hill.",
    "casio_solution": "⚡ Mẹo 3 giây (tính chữ đầu đối chiếu 4 đáp án):\n• Chữ 1 (R=17, K=K=10): bấm (17 - 10) [ALPHA][□/□] 26 [=] → R=7 ('H')\n• Chữ 2 (X=23, K=P=15): bấm (23 - 15) [ALPHA][□/□] 26 [=] → R=8 ('I')\n→ Chọn đáp án đúng là \"hill\".",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu & trùng câu khác"
  },
  {
    "id": "q_12",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 12,
    "question": "Giải mã bản mã “JZOP” với khóa “CL” (Vigenère) được bản rõ nào?",
    "options": [
      "home",
      "move",
      "mail",
      "name"
    ],
    "correct": 0,
    "is_calc": true,
    "calc_type": "dang_2",
    "calc_hint": "Vigenère: C_i = (P_i + K_i) mod 26 | P_i = (C_i - K_i) mod 26. Tính chữ cái đầu tiên để chọn nhanh!",
    "explanation": "Áp dụng phép cộng/trừ Vigenère theo khóa lặp (A=0..Z=25) → kết quả: home.",
    "casio_solution": "⚡ Mẹo 3 giây (tính chữ đầu đối chiếu 4 đáp án):\n• Chữ 1 (J=9, K=C=2): bấm (9 - 2) [ALPHA][□/□] 26 [=] → R=7 ('H')\n• Chữ 2 (Z=25, K=L=11): bấm (25 - 11) [ALPHA][□/□] 26 [=] → R=14 ('O')\n→ Chọn đáp án đúng là \"home\".",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu & trùng câu khác"
  },
  {
    "id": "q_13",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 13,
    "question": "Giải mã bản mã “PMGQ” với khóa “AM” (Vigenère) được bản rõ nào?",
    "options": [
      "page",
      "sage",
      "seft",
      "stef"
    ],
    "correct": 0,
    "is_calc": true,
    "calc_type": "dang_2",
    "calc_hint": "Vigenère: C_i = (P_i + K_i) mod 26 | P_i = (C_i - K_i) mod 26. Tính chữ cái đầu tiên để chọn nhanh!",
    "explanation": "Áp dụng phép cộng/trừ Vigenère theo khóa lặp (A=0..Z=25) → kết quả: page.",
    "casio_solution": "⚡ Mẹo 3 giây (tính chữ đầu đối chiếu 4 đáp án):\n• Chữ 1 (P=15, K=A=0): bấm (15 - 0) [ALPHA][□/□] 26 [=] → R=15 ('P')\n• Chữ 2 (M=12, K=M=12): bấm (12 - 12) [ALPHA][□/□] 26 [=] → R=0 ('A')\n→ Chọn đáp án đúng là \"page\".",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu & trùng câu khác"
  },
  {
    "id": "q_14",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 14,
    "question": "Giải mã bản mã “OEUH” với khóa “HE” (Vigenère) được bản rõ nào?",
    "options": [
      "hand",
      "hend",
      "band",
      "name"
    ],
    "correct": 0,
    "is_calc": true,
    "calc_type": "dang_2",
    "calc_hint": "Vigenère: C_i = (P_i + K_i) mod 26 | P_i = (C_i - K_i) mod 26. Tính chữ cái đầu tiên để chọn nhanh!",
    "explanation": "Áp dụng phép cộng/trừ Vigenère theo khóa lặp (A=0..Z=25) → kết quả: hand.",
    "casio_solution": "⚡ Mẹo 3 giây (tính chữ đầu đối chiếu 4 đáp án):\n• Chữ 1 (O=14, K=H=7): bấm (14 - 7) [ALPHA][□/□] 26 [=] → R=7 ('H')\n• Chữ 2 (E=4, K=E=4): bấm (4 - 4) [ALPHA][□/□] 26 [=] → R=0 ('A')\n→ Chọn đáp án đúng là \"hand\".",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu & trùng câu khác"
  },
  {
    "id": "q_15",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 15,
    "question": "Mật mã Vigenère, từ khóa “HELLO”, bản mã “PROTO” ứng với bản rõ nào?",
    "options": [
      "INDIA",
      "SANFOUNDRY",
      "WORLD",
      "AMERICA"
    ],
    "correct": 0,
    "is_calc": true,
    "calc_type": "dang_2",
    "calc_hint": "Vigenère: C_i = (P_i + K_i) mod 26 | P_i = (C_i - K_i) mod 26. Tính chữ cái đầu tiên để chọn nhanh!",
    "explanation": "Áp dụng phép cộng/trừ Vigenère theo khóa lặp (A=0..Z=25) → kết quả: INDIA.",
    "casio_solution": "⚡ Mẹo 3 giây (tính chữ đầu đối chiếu 4 đáp án):\n• Chữ 1 (P=15, K=H=7): bấm (15 - 7) [ALPHA][□/□] 26 [=] → R=8 ('I')\n• Chữ 2 (R=17, K=E=4): bấm (17 - 4) [ALPHA][□/□] 26 [=] → R=13 ('N')\n→ Chọn đáp án đúng là \"INDIA\".",
    "calc_memorable": false,
    "calc_memorable_note": "Đáp án trùng với câu khác"
  },
  {
    "id": "q_16",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 16,
    "question": "Mã hóa “SANFOUNDRY” bằng Vigenère, khóa lặp “HELLO” (A=0…Z=25) ra bản mã nào?",
    "options": [
      "ZEYQCBROCM",
      "ZFYQDBROCN",
      "RANFOUNDRY",
      "HELLOSANFOU"
    ],
    "correct": 0,
    "is_calc": true,
    "calc_type": "dang_2",
    "calc_hint": "Vigenère: C_i = (P_i + K_i) mod 26 | P_i = (C_i - K_i) mod 26. Tính chữ cái đầu tiên để chọn nhanh!",
    "explanation": "Áp dụng phép cộng/trừ Vigenère theo khóa lặp (A=0..Z=25) → kết quả: ZEYQCBROCM.",
    "casio_solution": "⚡ Mẹo 3 giây (tính chữ đầu đối chiếu 4 đáp án):\n• Chữ 1 (S=18, K=H=7): bấm (18 + 7) [ALPHA][□/□] 26 [=] → R=25 ('Z')\n• Chữ 2 (A=0, K=E=4): bấm (0 + 4) [ALPHA][□/□] 26 [=] → R=4 ('E')\n→ Chọn đáp án đúng là \"ZEYQCBROCM\".",
    "calc_memorable": false,
    "calc_memorable_note": "Đáp án trùng với câu khác"
  },
  {
    "id": "q_17",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 17,
    "question": "Bảng Vigenère có cấu trúc nào?",
    "options": [
      "26 hàng và 26 cột",
      "26 hàng và 1 cột",
      "1 hàng và 26 cột",
      "27 hàng và 27 cột"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_18",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 18,
    "question": "Mã hóa trong mật mã Vigenère được thực hiện bằng phương pháp nào?",
    "options": [
      "Hình vuông Vigenère",
      "Công thức Vigenère",
      "Chu trình Vigenère",
      "Bổ sung Vigenère"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_19",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 19,
    "question": "Mã hóa trong mật mã Autokey được thực hiện bằng phương pháp nào?",
    "options": [
      "Bảng Vigenère",
      "Một bảng 5 × 5",
      "Một bảng 13 × 2",
      "Một bảng 6 × 6"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_20",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 20,
    "question": "Công thức mã hóa của hệ mã Hill (x: vectơ bản rõ, k: ma trận khóa) là?",
    "options": [
      "y = kx",
      "y = x + k",
      "y = x − k",
      "y = k + x"
    ],
    "correct": 0,
    "is_calc": true,
    "calc_type": "dang_3",
    "calc_hint": "Hệ mã Hill: Y = K × X (mod 26), thử nhân dòng đầu ma trận K với các đáp án để đối chiếu chữ đầu bản mã.",
    "explanation": "Theo công thức hệ mã Hill → đáp án đúng: y = kx.",
    "casio_solution": "📌 Ghi nhớ nhanh hệ mã Hill:\n• Công thức mã hóa: Y = K × X (mod 26) với 26 chữ cái (A=0..Z=25).\n• Khóa K kích thước m×m phải khả nghịch mod 26 mới giải mã được.\n→ Đáp án: y = kx.",
    "calc_memorable": true,
    "calc_memorable_note": "Không nhiễu • Đáp án duy nhất"
  },
  {
    "id": "q_21",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 21,
    "question": "Khi mã hóa các cặp chữ cái bằng hệ mã Hill với bảng chữ cái 26 chữ, phép tính theo môđun nào?",
    "options": [
      "Môđun 26",
      "Môđun 10",
      "Môđun 13",
      "Môđun 52"
    ],
    "correct": 0,
    "is_calc": true,
    "calc_type": "dang_3",
    "calc_hint": "Hệ mã Hill: Y = K × X (mod 26), thử nhân dòng đầu ma trận K với các đáp án để đối chiếu chữ đầu bản mã.",
    "explanation": "Theo công thức hệ mã Hill → đáp án đúng: Môđun 26.",
    "casio_solution": "📌 Ghi nhớ nhanh hệ mã Hill:\n• Công thức mã hóa: Y = K × X (mod 26) với 26 chữ cái (A=0..Z=25).\n• Khóa K kích thước m×m phải khả nghịch mod 26 mới giải mã được.\n→ Đáp án: Môđun 26.",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu na ná"
  },
  {
    "id": "q_22",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 22,
    "question": "Trong bài toán Hill 2×2, khóa k có dạng nào?",
    "options": [
      "Ma trận 2×2",
      "Ma trận 1×2",
      "Ma trận 2×1",
      "Ma trận 3×3"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_23",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 23,
    "question": "Mã hóa bản rõ hai chữ cái bằng Hill 2×2 cho kết quả dạng nào?",
    "options": [
      "Một cặp chữ cái",
      "Một chữ cái đơn",
      "Một dãy ba chữ cái",
      "Một số nguyên đơn"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_24",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 24,
    "question": "Trong hàm mã Hill y = Kx, x biểu diễn thành phần nào?",
    "options": [
      "Vectơ bản rõ",
      "Vectơ bản mã",
      "Ma trận khóa",
      "Số dư modulo"
    ],
    "correct": 0,
    "is_calc": true,
    "calc_type": "dang_3",
    "calc_hint": "Hệ mã Hill: Y = K × X (mod 26), thử nhân dòng đầu ma trận K với các đáp án để đối chiếu chữ đầu bản mã.",
    "explanation": "Theo công thức hệ mã Hill → đáp án đúng: Vectơ bản rõ.",
    "casio_solution": "📌 Ghi nhớ nhanh hệ mã Hill:\n• Công thức mã hóa: Y = K × X (mod 26) với 26 chữ cái (A=0..Z=25).\n• Khóa K kích thước m×m phải khả nghịch mod 26 mới giải mã được.\n→ Đáp án: Vectơ bản rõ.",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu na ná"
  },
  {
    "id": "q_25",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 25,
    "question": "Với A=0, B=1,…, Z=25, bản rõ “la” biểu diễn thành vectơ nào?",
    "options": [
      "(11, 0)ᵀ",
      "(0, 11)ᵀ",
      "(10, 1)ᵀ",
      "(1, 10)ᵀ"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_26",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 26,
    "question": "Nếu bản rõ là “SECRET”, ma trận khóa trong mật mã Hill có kích thước bao nhiêu?",
    "options": [
      "6 × 6",
      "1 × 6",
      "5 × 1",
      "6 × 1"
    ],
    "correct": 0,
    "is_calc": true,
    "calc_type": "dang_3",
    "calc_hint": "Hệ mã Hill: Y = K × X (mod 26), thử nhân dòng đầu ma trận K với các đáp án để đối chiếu chữ đầu bản mã.",
    "explanation": "Theo công thức hệ mã Hill → đáp án đúng: 6 × 6.",
    "casio_solution": "📌 Ghi nhớ nhanh hệ mã Hill:\n• Công thức mã hóa: Y = K × X (mod 26) với 26 chữ cái (A=0..Z=25).\n• Khóa K kích thước m×m phải khả nghịch mod 26 mới giải mã được.\n→ Đáp án: 6 × 6.",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu na ná"
  },
  {
    "id": "q_27",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 27,
    "question": "Mã hóa trong mật mã Hill được thực hiện bằng phương pháp nào?",
    "options": [
      "Phép nhân ma trận",
      "Một bảng 5 × 5",
      "Tra bảng Vigenère",
      "Nghịch đảo ma trận"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_28",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 28,
    "question": "Mật mã Hill thuộc lĩnh vực toán học nào?",
    "options": [
      "Đại số ma trận",
      "Phép toán tích phân",
      "Phép toán vi phân",
      "Phương trình vi phân"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_29",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 29,
    "question": "Để giải mã được trong mật mã Hill, ma trận khóa phải có tính chất nào?",
    "options": [
      "Là ma trận nghịch đảo được (khả nghịch)",
      "Là ma trận không thể đảo ngược",
      "Là ma trận vuông bất kỳ",
      "Là ma trận không vuông"
    ],
    "correct": 0,
    "is_calc": true,
    "calc_type": "dang_3",
    "calc_hint": "Hệ mã Hill: Y = K × X (mod 26), thử nhân dòng đầu ma trận K với các đáp án để đối chiếu chữ đầu bản mã.",
    "explanation": "Theo công thức hệ mã Hill → đáp án đúng: Là ma trận nghịch đảo được (khả nghịch).",
    "casio_solution": "📌 Ghi nhớ nhanh hệ mã Hill:\n• Công thức mã hóa: Y = K × X (mod 26) với 26 chữ cái (A=0..Z=25).\n• Khóa K kích thước m×m phải khả nghịch mod 26 mới giải mã được.\n→ Đáp án: Là ma trận nghịch đảo được (khả nghịch).",
    "calc_memorable": true,
    "calc_memorable_note": "Không nhiễu • Đáp án duy nhất"
  },
  {
    "id": "q_30",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 30,
    "question": "Mật mã Hill là một ví dụ về loại mật mã nào?",
    "options": [
      "Mật mã thay thế",
      "Mật mã đơn ký tự",
      "Mật mã chuyển vị",
      "Mật mã cộng"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_31",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 31,
    "question": "Mật mã nào không thuộc loại mật mã đa chữ cái?",
    "options": [
      "Mật mã Caesar",
      "Mật mã Hill",
      "Mật mã OTP",
      "Mật mã nhãn"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_32",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 32,
    "question": "Mật mã nào khó phá nhất bằng phân tích tần suất (Vigenère, Hill, Caesar, Affine)?",
    "options": [
      "Mật mã Hill",
      "Mật mã Vigenère",
      "Mật mã Caesar",
      "Mật mã Affine"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_33",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 33,
    "question": "Mật mã nào khó phá nhất bằng phân tích tần suất (Vigenère, Autokey, Playfair, Caesar)?",
    "options": [
      "Mật mã Playfair",
      "Mật mã Vigenère",
      "Mật mã Autokey",
      "Mật mã Caesar"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_34",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 34,
    "question": "Mật mã nào là mật mã thay thế đa ký tự (digraph) đầu tiên?",
    "options": [
      "Mật mã Playfair",
      "Mật mã Autokey",
      "Mật mã Hill",
      "Mật mã OTP"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_35",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 35,
    "question": "Mật mã Playfair là ví dụ về loại mật mã nào?",
    "options": [
      "Mật mã đa ký tự",
      "Mật mã đơn ký tự",
      "Mật mã chuyển vị",
      "Mật mã cộng"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_36",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 36,
    "question": "Mật mã thay thế đa hình (polygraphic substitution) được hiểu là gì?",
    "options": [
      "Thay thế các ký tự theo từng khối chữ cái",
      "Thay thế bằng nhiều bảng chữ cái ở các vị trí khác nhau",
      "Dùng một phép thay thế cố định cho toàn bộ bản rõ",
      "Dùng phép chuyển vị cố định cho toàn bộ bản rõ"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_37",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 37,
    "question": "Mật mã đa chữ cái (polyalphabetic) được hiểu là gì?",
    "options": [
      "Dùng nhiều phép thay thế tại các vị trí khác nhau",
      "Dùng một phép thay thế cố định cho toàn thông báo",
      "Dùng nhiều phép chuyển vị tại các vị trí khác nhau",
      "Dùng một phép chuyển vị cố định cho thông điệp"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_38",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 38,
    "question": "Mật mã nào là mật mã đa hình đầu tiên có thể hoạt động trên nhiều hơn ba chữ cái cùng lúc?",
    "options": [
      "Mật mã Hill, dùng phép biến đổi ma trận",
      "Mật mã Autokey",
      "Mật mã One-time pad",
      "Mật mã Playfair"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_39",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 39,
    "question": "Playfair: hai chữ cái của cặp không cùng hàng hoặc cột thì mã hóa thế nào?",
    "options": [
      "Dùng hai đỉnh còn lại của hình chữ nhật",
      "Thay mỗi chữ bằng chữ ngay bên dưới",
      "Thay mỗi chữ bằng chữ ngay bên phải",
      "Giữ nguyên vị trí của cả hai chữ"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_40",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 40,
    "question": "Playfair: nếu hai chữ cái trong cặp giống hệt nhau thì làm gì?",
    "options": [
      "Thêm một ký tự quy ước vào giữa cặp chữ",
      "Loại bỏ cặp chữ khỏi bản rõ",
      "Thay một chữ trong cặp bằng chữ khác",
      "Giữ nguyên cặp chữ và mã hóa bình thường"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_41",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 41,
    "question": "Playfair: hai chữ cái cùng một hàng được thay thế thế nào?",
    "options": [
      "Bằng chữ ngay bên phải trong cùng hàng",
      "Bằng chữ ngay bên dưới trong cùng cột",
      "Bằng chữ ở góc trên bên trái",
      "Bằng chữ ở góc dưới bên phải"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_42",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 42,
    "question": "Tên gọi khác của mật mã Playfair là gì?",
    "options": [
      "Mật mã Wheatstone Playfair",
      "Mật mã Wadsworth",
      "Hình chữ nhật Playfair",
      "Mật mã Wheatstone"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_43",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 43,
    "question": "Mật mã nào cho bản rõ và bản mã có cùng số lượng chữ cái?",
    "options": [
      "Mật mã Vigenère",
      "Mật mã affine",
      "Mật mã cột",
      "Mật mã cộng"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_44",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 44,
    "question": "Playfair, từ khóa “SECRET” (i/j gộp), bản mã “BPKYFS” ứng với bản rõ nào?",
    "options": [
      "DOLLAR",
      "INDIAN",
      "WORLD",
      "HELLO"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_45",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 45,
    "question": "Mã hóa “SANFOUNDRY” bằng Playfair với từ khóa “SECRET” (i/j gộp) ra bản mã nào?",
    "options": [
      "AHQAPNPAFR",
      "ZHQAPNPAFR",
      "HAQAPNPAFR",
      "QHAAPNPAFR"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_46",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 46,
    "question": "Trong hệ mật mã, bản mã là gì?",
    "options": [
      "Một mã bí mật được tạo ra",
      "Một thuật toán thực hiện mã hóa",
      "Một thuật toán tạo ra một mã bí mật",
      "Một thuật toán thực hiện mã hóa hoặc giải mã"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_47",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 47,
    "question": "Trong mật mã, khóa công khai thường được dùng để làm gì?",
    "options": [
      "Mã hóa thông tin",
      "Giải mã thông tin",
      "Tạo chữ ký số",
      "Mã hóa và tạo chữ ký số"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_48",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 48,
    "question": "Giải thuật mã hóa DES thực hiện bao nhiêu vòng lặp?",
    "options": [
      "16 vòng",
      "6 vòng",
      "10 vòng",
      "8 vòng"
    ],
    "correct": 0,
    "is_calc": true,
    "calc_type": "dang_8",
    "calc_hint": "DES: 16 vòng Feistel, khóa thực 56 bit (64 bit đầu vào). AES-128: 10 vòng (SubBytes → ShiftRows → MixColumns → AddRoundKey).",
    "explanation": "Thông số chuẩn của thuật toán: 16 vòng.",
    "casio_solution": "📌 Tham số kỹ thuật cố định (học thuộc 2 giây, không cần bấm máy):\n→ Đáp án chuẩn: \"16 vòng\".",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu na ná"
  },
  {
    "id": "q_49",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 49,
    "question": "Khóa đưa vào DES dài 64 bit nhưng thực chất sử dụng bao nhiêu bit?",
    "options": [
      "56 bit",
      "32 bit",
      "48 bit",
      "64 bit"
    ],
    "correct": 0,
    "is_calc": true,
    "calc_type": "dang_8",
    "calc_hint": "DES: 16 vòng Feistel, khóa thực 56 bit (64 bit đầu vào). AES-128: 10 vòng (SubBytes → ShiftRows → MixColumns → AddRoundKey).",
    "explanation": "Thông số chuẩn của thuật toán: 56 bit.",
    "casio_solution": "📌 Tham số kỹ thuật cố định (học thuộc 2 giây, không cần bấm máy):\n→ Đáp án chuẩn: \"56 bit\".",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu na ná"
  },
  {
    "id": "q_50",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 50,
    "question": "Thuật toán AES trải qua bao nhiêu vòng lặp (theo tài liệu)?",
    "options": [
      "10 vòng",
      "4 vòng",
      "8 vòng",
      "16 vòng"
    ],
    "correct": 0,
    "is_calc": true,
    "calc_type": "dang_8",
    "calc_hint": "DES: 16 vòng Feistel, khóa thực 56 bit (64 bit đầu vào). AES-128: 10 vòng (SubBytes → ShiftRows → MixColumns → AddRoundKey).",
    "explanation": "Thông số chuẩn của thuật toán: 10 vòng.",
    "casio_solution": "📌 Tham số kỹ thuật cố định (học thuộc 2 giây, không cần bấm máy):\n→ Đáp án chuẩn: \"10 vòng\".",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu na ná"
  },
  {
    "id": "q_51",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 51,
    "question": "Thứ tự các bước trong một vòng lặp AES là?",
    "options": [
      "Sub bytes → Shift rows → Mix columns → Add round key",
      "Add round key → Sub bytes → Mix columns → Shift rows",
      "Sub bytes → Add round key → Mix columns → Shift rows",
      "Add round key → Mix columns → Sub bytes → Shift rows"
    ],
    "correct": 0,
    "is_calc": true,
    "calc_type": "dang_8",
    "calc_hint": "DES: 16 vòng Feistel, khóa thực 56 bit (64 bit đầu vào). AES-128: 10 vòng (SubBytes → ShiftRows → MixColumns → AddRoundKey).",
    "explanation": "Thông số chuẩn của thuật toán: Sub bytes → Shift rows → Mix columns → Add round key.",
    "casio_solution": "📌 Tham số kỹ thuật cố định (học thuộc 2 giây, không cần bấm máy):\n→ Đáp án chuẩn: \"Sub bytes → Shift rows → Mix columns → Add round key\".",
    "calc_memorable": true,
    "calc_memorable_note": "Không nhiễu • Đáp án duy nhất"
  },
  {
    "id": "q_52",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 52,
    "question": "Nhận định nào đúng về số vòng lặp của DES và AES?",
    "options": [
      "DES có 16 vòng, AES có 10 vòng",
      "DES có 10 vòng, AES có 16 vòng",
      "DES có 8 vòng, AES có 10 vòng",
      "DES có 16 vòng, AES có 8 vòng"
    ],
    "correct": 0,
    "is_calc": true,
    "calc_type": "dang_8",
    "calc_hint": "DES: 16 vòng Feistel, khóa thực 56 bit (64 bit đầu vào). AES-128: 10 vòng (SubBytes → ShiftRows → MixColumns → AddRoundKey).",
    "explanation": "Thông số chuẩn của thuật toán: DES có 16 vòng, AES có 10 vòng.",
    "casio_solution": "📌 Tham số kỹ thuật cố định (học thuộc 2 giây, không cần bấm máy):\n→ Đáp án chuẩn: \"DES có 16 vòng, AES có 10 vòng\".",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu na ná"
  },
  {
    "id": "q_53",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 53,
    "question": "“MD” trong “hàm băm MD5” là viết tắt của cụm từ nào?",
    "options": [
      "Message Digest",
      "Muscular Dystrophy",
      "Missing Data",
      "Multi Dimension"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_54",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 54,
    "question": "Phát biểu nào đúng về mối quan hệ giữa DES và TDES?",
    "options": [
      "TDES có thể giải mã dữ liệu đã mã hóa bằng DES",
      "TDES không thể giải mã dữ liệu của DES",
      "TDES chỉ dùng để băm dữ liệu của DES",
      "TDES loại bỏ hoàn toàn khóa dùng trong DES"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_55",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 55,
    "question": "Phát biểu nào đúng về độ an toàn của DES?",
    "options": [
      "DES nhận khóa 64 bit nhưng thực tế dùng 56 bit",
      "DES chỉ bị tấn công bằng phương pháp brute force",
      "Mạch giải mã TDES không thể giải mã bản mã DES",
      "Cả ba phát biểu trên đều đúng"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_56",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 56,
    "question": "MD5 có thể được sử dụng phù hợp trong trường hợp nào?",
    "options": [
      "Lưu trữ mật khẩu email",
      "Mã hóa tin nhắn Facebook",
      "Mã hóa thư điện tử",
      "Mã hóa cuộc gọi trực tuyến"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_57",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 57,
    "question": "MD5 không nên được sử dụng để làm việc nào?",
    "options": [
      "Mã hóa tin nhắn Facebook",
      "Mã hóa mật khẩu email",
      "Mã hóa mật khẩu Facebook",
      "Tạo giá trị băm dữ liệu"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_58",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 58,
    "question": "Vì sao MD5 không dùng để mã hóa thông điệp trao đổi giữa hai người dùng?",
    "options": [
      "MD5 không thể giải mã để khôi phục thông điệp",
      "MD5 có chi phí triển khai cao hơn mọi thuật toán",
      "MD5 yêu cầu quá nhiều thời gian tính toán",
      "MD5 chỉ hoạt động với dữ liệu dạng hình ảnh"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_59",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 59,
    "question": "Cần gửi thông điệp bí mật và cho phép người nhận khôi phục bản rõ. Chọn gì?",
    "options": [
      "Dùng một thuật toán mã hóa như DES hoặc AES",
      "Dùng MD5 vì có thể khôi phục bản rõ",
      "Dùng MD5 vì không cần khóa giải mã",
      "Dùng hàm băm thay cho mọi thuật toán mã hóa"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_60",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 60,
    "question": "Tổ chức cần bảo vệ dữ liệu khi truyền, ngăn kết nối không phù hợp và hạn chế truy cập theo quyền hạn. Cách nào phù hợp nhất?",
    "options": [
      "Kết hợp mã hóa, tường lửa và phân quyền",
      "Chỉ mã hóa dữ liệu khi truyền",
      "Chỉ dùng tường lửa lọc kết nối",
      "Chỉ phân quyền người dùng theo nhiệm vụ"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_61",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 61,
    "question": "Mối quan hệ giữa chữ ký số và chữ ký điện tử?",
    "options": [
      "Chữ ký số là trường hợp riêng của chữ ký điện tử, dựa trên thuật toán mã công khai",
      "Chữ ký điện tử là trường hợp riêng của chữ ký số, dựa trên mã đối xứng",
      "Chữ ký số chỉ là một dãy số đặc biệt, không liên quan thuật toán mã hóa",
      "Chữ ký điện tử luôn tạo bằng khóa bí mật và xác minh bằng khóa bí mật"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_62",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 62,
    "question": "Cần chứng minh thông điệp do đúng người gửi tạo, không bị thay đổi và người gửi không thể phủ nhận. Dùng công nghệ nào?",
    "options": [
      "Chữ ký số",
      "Mã hóa đối xứng",
      "Mã hóa MD5",
      "Mã hóa khóa công khai"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_63",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 63,
    "question": "Trong sơ đồ chữ ký số, thành phần nào đặc trưng để xác nhận một người?",
    "options": [
      "Khóa bí mật",
      "Khóa công khai",
      "Bản mã",
      "Bức thư"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_64",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 64,
    "question": "Chứng minh một người dùng đã gửi một email thể hiện thuộc tính nào?",
    "options": [
      "Tính không từ chối của người gửi",
      "Tính bí mật của dữ liệu",
      "Tính toàn vẹn của dữ liệu",
      "Tính khả dụng của hệ thống"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_65",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 65,
    "question": "Thuật toán mã hóa bất đối xứng nào được xem là an toàn nhất trong các lựa chọn?",
    "options": [
      "RSA",
      "SHA-2",
      "BTC-2",
      "ME-14"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_66",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 66,
    "question": "Thuật toán bất đối xứng nào sử dụng số nguyên tố khi tạo khóa?",
    "options": [
      "RSA",
      "EFS",
      "Quantum computing",
      "ECC"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_67",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 67,
    "question": "Chữ ký điện tử có thể cung cấp các lợi ích sau, NGOẠI TRỪ?",
    "options": [
      "Xác minh người nhận thông điệp",
      "Chứng minh tính toàn vẹn của thông điệp",
      "Xác minh người gửi thông điệp",
      "Thực thi tính không thể từ chối"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_68",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 68,
    "question": "Nhận định nào đúng về tiêu chuẩn mật mã khóa công khai PKCS?",
    "options": [
      "Được chấp nhận rộng rãi trong ngành",
      "Chỉ được sử dụng để tạo khóa công khai",
      "Quy định cách các thuật toán băm được tạo ra",
      "Đã được thay thế hoàn toàn bởi PKI"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_69",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 69,
    "question": "Đâu KHÔNG phải nơi khóa có thể được lưu trữ?",
    "options": [
      "Trong digest",
      "Trong token",
      "Trên hệ thống của người dùng cục bộ",
      "Trong chứng chỉ kỹ thuật số"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_70",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 70,
    "question": "Tổ chức cần quản lý cấp, lưu trữ, xác thực chứng chỉ số cho nhiều người dùng. Thành phần nào phù hợp?",
    "options": [
      "Cơ sở hạ tầng khóa công khai (PKI)",
      "Tiêu chuẩn mật mã khóa công khai (PKCS)",
      "Hàm băm MD5",
      "Thuật toán mã hóa RSA"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_71",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 71,
    "question": "RSA là viết tắt của cụm từ nào?",
    "options": [
      "Rivest-Shamir-Adleman",
      "Random Secure Algorithm",
      "Robust Security Algorithm",
      "Ronald-Samuel-Allen"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_72",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 72,
    "question": "RSA được đặt theo tên các nhà nghiên cứu nào?",
    "options": [
      "Rivest, Shamir, Adleman",
      "River, Shamir, Adleman",
      "Rivest, Shamus, Adleman",
      "Rivest, Shamir, Adelmar"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_73",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 73,
    "question": "RSA sử dụng những phép tính nào để tạo khóa công khai và khóa bí mật?",
    "options": [
      "Phép cộng modulo và lũy thừa modulo",
      "Phép cộng, phép trừ và phép lũy thừa",
      "Công thức nhân chia trên số nguyên",
      "Phép tính ma trận và vectơ"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_74",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 74,
    "question": "Khi mã hóa bằng RSA, thông điệp gốc được chia thành các khối có kích thước thế nào?",
    "options": [
      "Nhỏ hơn kích thước khóa công khai",
      "Bằng kích thước khóa công khai",
      "Bằng kích thước khóa bí mật",
      "Phụ thuộc vào độ dài thông điệp gốc"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_75",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 75,
    "question": "Trong RSA, vì sao e phải nguyên tố cùng nhau với φ(n)?",
    "options": [
      "Để tồn tại nghịch đảo modulo tạo ra d",
      "Để làm cho p và q bằng nhau",
      "Để khóa công khai luôn ngắn hơn thông điệp",
      "Để tránh phải dùng lũy thừa modulo"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_76",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 76,
    "question": "Vì sao RSA được gọi là hệ mã hóa khóa công khai?",
    "options": [
      "Khóa công khai dùng để mã hóa thông điệp",
      "Khóa bí mật dùng để mã hóa thông điệp",
      "Cả hai khóa đều công khai cho mọi người",
      "Chỉ cần một khóa duy nhất cho mọi thao tác"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_77",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 77,
    "question": "Với hai số nguyên tố lớn p và q, hàm Euler φ(n) tính thế nào?",
    "options": [
      "(p − 1)(q − 1)",
      "p / q",
      "p × q",
      "(p + 1)(q + 1)"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_78",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 78,
    "question": "Tại sao RSA được coi là thuật toán mã hóa mạnh (theo tài liệu)?",
    "options": [
      "Vì việc giải mã thông điệp trong RSA rất phức tạp",
      "Vì RSA dùng khóa bí mật và khóa công khai",
      "Vì RSA dùng phép toán mũ để mã hóa",
      "Vì RSA dùng hai số nguyên tố lớn"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_79",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 79,
    "question": "RSA có thể dùng để thực hiện những thao tác nào?",
    "options": [
      "Cả ba: mã hóa/giải mã, ký và xác nhận chữ ký, mã hóa dữ liệu và ký số",
      "Chỉ mã hóa và giải mã dữ liệu",
      "Chỉ ký và xác nhận chữ ký số",
      "Chỉ mã hóa dữ liệu và ký số"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_80",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 80,
    "question": "RSA thuộc loại thuật toán nào?",
    "options": [
      "Thuật toán mã hóa khóa công khai",
      "Thuật toán mã hóa đối xứng",
      "Thuật toán mã hóa khóa bí mật",
      "Thuật toán băm"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_81",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 81,
    "question": "RSA được sử dụng phổ biến trong giao thức mạng nào?",
    "options": [
      "HTTPS",
      "SSH",
      "FTP",
      "Telnet"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_82",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 82,
    "question": "RSA: p = 17, q = 3, e = 5. Khóa công khai là cặp nào?",
    "options": [
      "(51, 5)",
      "(32, 5)",
      "(17, 3)",
      "(17, 3, 5)"
    ],
    "correct": 0,
    "is_calc": true,
    "calc_type": "dang_4",
    "calc_hint": "RSA tạo khóa: n = p × q, φ(n) = (p-1)(q-1), kiểm tra (e × d) mod φ(n) = 1.",
    "explanation": "Tính n = p × q và kiểm tra e·d ≡ 1 (mod φ(n)) → đáp án: (51, 5).",
    "casio_solution": "⚡ Bấm Casio tìm nhanh cặp khóa RSA:\n• Bước 1: Bấm 17 × 3 [=] → n = 51 (loại ngay các đáp án sai n)\n• Bước 2: Bấm (17-1) × (3-1) [=] → φ(n) = 32\n• Bước 3 (thử đáp án d): bấm 5 × 13 [ALPHA][□/□] 32 [=] → R = 1 ⇒ d chuẩn = 13\n⚠️ Lưu ý: Trong bộ đáp án đề gốc trường, câu này chọn \"(51, 5)\".",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu na ná"
  },
  {
    "id": "q_83",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 83,
    "question": "RSA: bản rõ x = 25, khóa công khai n = 221, e = 37. Bản mã y = xᵉ mod n là?",
    "options": [
      "77",
      "10",
      "15",
      "55"
    ],
    "correct": 0,
    "is_calc": true,
    "calc_type": "dang_4",
    "calc_hint": "RSA tạo khóa: n = p × q, φ(n) = (p-1)(q-1), kiểm tra (e × d) mod φ(n) = 1.",
    "explanation": "Tính n = p × q và kiểm tra e·d ≡ 1 (mod φ(n)) → đáp án: 77.",
    "casio_solution": "⚡ Mã hóa RSA: y = 25^37 mod 221:\n• Tính 25^2 mod 221: bấm 25 [x²] [ALPHA][□/□] 221 [=] → R = 183\n• Tính 25^4 mod 221: bấm 183 [x²] [ALPHA][□/□] 221 [=] → R = 118\n• Tính 25^8 mod 221: bấm 118 [x²] [ALPHA][□/□] 221 [=] → R = 1\n• Tính 25^16 mod 221: bấm 1 [x²] [ALPHA][□/□] 221 [=] → R = 1\n• Tính 25^32 mod 221: bấm 1 [x²] [ALPHA][□/□] 221 [=] → R = 1\n• Gộp 37 = 32+4+1: bấm (1 × 118 × 25) [ALPHA][□/□] 221 [=] → R = 77\n→ Kết quả bản mã y = 77.",
    "calc_memorable": false,
    "calc_memorable_note": "Đáp án trùng với câu khác"
  },
  {
    "id": "q_84",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 84,
    "question": "RSA: bản mã y = 77, p = 13, q = 17, e = 37. Bản rõ là?",
    "options": [
      "25",
      "13",
      "17",
      "125"
    ],
    "correct": 0,
    "is_calc": true,
    "calc_type": "dang_5",
    "calc_hint": "RSA: Mã hóa y = x^e mod n | Giải mã x = y^d mod n (tách mũ nhị phân để bấm máy không tràn).",
    "explanation": "Thực hiện lũy thừa modulo → kết quả: 25.",
    "casio_solution": "⚡ Giải mã RSA: x = 77^109 mod 221:\n• Tính n = 13×17 = 221, φ(n) = 12×16 = 192 → thử 37×109 ÷R 192 = R=1 ⇒ d = 109\n• Tính 77^2 mod 221: bấm 77 [x²] [ALPHA][□/□] 221 [=] → R = 183\n• Tính 77^4 mod 221: bấm 183 [x²] [ALPHA][□/□] 221 [=] → R = 118\n• Tính 77^8 mod 221: bấm 118 [x²] [ALPHA][□/□] 221 [=] → R = 1\n• Tính 77^16 mod 221: bấm 1 [x²] [ALPHA][□/□] 221 [=] → R = 1\n• Tính 77^32 mod 221: bấm 1 [x²] [ALPHA][□/□] 221 [=] → R = 1\n• Tính 77^64 mod 221: bấm 1 [x²] [ALPHA][□/□] 221 [=] → R = 1\n• Gộp 109 = 64+32+8+4+1: bấm (1 × 1 × 1 × 118 × 77) [ALPHA][□/□] 221 [=] → R = 25\n→ Kết quả bản rõ x = 25.",
    "calc_memorable": false,
    "calc_memorable_note": "Đáp án trùng với câu khác"
  },
  {
    "id": "q_85",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 85,
    "question": "RSA: bản mã y = 2, p = 3, q = 7, e = 5. Giải mã bằng khóa riêng được bản rõ?",
    "options": [
      "11",
      "5",
      "7",
      "14"
    ],
    "correct": 0,
    "is_calc": true,
    "calc_type": "dang_4",
    "calc_hint": "RSA tạo khóa: n = p × q, φ(n) = (p-1)(q-1), kiểm tra (e × d) mod φ(n) = 1.",
    "explanation": "Tính n = p × q và kiểm tra e·d ≡ 1 (mod φ(n)) → đáp án: 11.",
    "casio_solution": "⚡ Giải mã RSA: x = 2^5 mod 21:\n• Tính n = 3×7 = 21, φ(n) = 2×6 = 12 → thử 5×5 ÷R 12 = R=1 ⇒ d = 5\n• Bấm trực tiếp (<10 số): 2 [x^■] 5 [ALPHA][□/□] 21 [=] → R = 11\n→ Kết quả bản rõ x = 11.",
    "calc_memorable": false,
    "calc_memorable_note": "Đáp án trùng với câu khác"
  },
  {
    "id": "q_86",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 86,
    "question": "RSA: bản rõ x = 11, khóa công khai n = 21, e = 5. Bản mã là?",
    "options": [
      "2",
      "11",
      "25",
      "60"
    ],
    "correct": 0,
    "is_calc": true,
    "calc_type": "dang_4",
    "calc_hint": "RSA tạo khóa: n = p × q, φ(n) = (p-1)(q-1), kiểm tra (e × d) mod φ(n) = 1.",
    "explanation": "Tính n = p × q và kiểm tra e·d ≡ 1 (mod φ(n)) → đáp án: 2.",
    "casio_solution": "⚡ Mã hóa RSA: y = 11^5 mod 21:\n• Bấm trực tiếp (<10 số): 11 [x^■] 5 [ALPHA][□/□] 21 [=] → R = 2\n→ Kết quả bản mã y = 2.",
    "calc_memorable": false,
    "calc_memorable_note": "Đáp án trùng với câu khác"
  },
  {
    "id": "q_87",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 87,
    "question": "RSA: bản mã y = 15, p = 3, q = 7, e = 5. Bản rõ là?",
    "options": [
      "15",
      "5",
      "7",
      "25"
    ],
    "correct": 0,
    "is_calc": true,
    "calc_type": "dang_5",
    "calc_hint": "RSA: Mã hóa y = x^e mod n | Giải mã x = y^d mod n (tách mũ nhị phân để bấm máy không tràn).",
    "explanation": "Thực hiện lũy thừa modulo → kết quả: 15.",
    "casio_solution": "⚡ Giải mã RSA: x = 15^5 mod 21:\n• Tính n = 3×7 = 21, φ(n) = 2×6 = 12 → thử 5×5 ÷R 12 = R=1 ⇒ d = 5\n• Bấm trực tiếp (<10 số): 15 [x^■] 5 [ALPHA][□/□] 21 [=] → R = 15\n→ Kết quả bản rõ x = 15.",
    "calc_memorable": false,
    "calc_memorable_note": "Đáp án trùng với câu khác"
  },
  {
    "id": "q_88",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 88,
    "question": "RSA: bản rõ x = 15, khóa công khai n = 21, e = 5. Bản mã là?",
    "options": [
      "15",
      "5",
      "7",
      "25"
    ],
    "correct": 0,
    "is_calc": true,
    "calc_type": "dang_4",
    "calc_hint": "RSA tạo khóa: n = p × q, φ(n) = (p-1)(q-1), kiểm tra (e × d) mod φ(n) = 1.",
    "explanation": "Tính n = p × q và kiểm tra e·d ≡ 1 (mod φ(n)) → đáp án: 15.",
    "casio_solution": "⚡ Mã hóa RSA: y = 15^5 mod 21:\n• Bấm trực tiếp (<10 số): 15 [x^■] 5 [ALPHA][□/□] 21 [=] → R = 15\n→ Kết quả bản mã y = 15.",
    "calc_memorable": false,
    "calc_memorable_note": "Đáp án trùng với câu khác"
  },
  {
    "id": "q_89",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 89,
    "question": "RSA: bản mã y = 20, p = 3, q = 11, e = 7. Bản rõ là?",
    "options": [
      "14",
      "10",
      "20",
      "35"
    ],
    "correct": 0,
    "is_calc": true,
    "calc_type": "dang_5",
    "calc_hint": "RSA: Mã hóa y = x^e mod n | Giải mã x = y^d mod n (tách mũ nhị phân để bấm máy không tràn).",
    "explanation": "Thực hiện lũy thừa modulo → kết quả: 14.",
    "casio_solution": "⚡ Giải mã RSA: x = 20^3 mod 33:\n• Tính n = 3×11 = 33, φ(n) = 2×10 = 20 → thử 7×3 ÷R 20 = R=1 ⇒ d = 3\n• Bấm trực tiếp (<10 số): 20 [x^■] 3 [ALPHA][□/□] 33 [=] → R = 14\n→ Kết quả bản rõ x = 14.",
    "calc_memorable": false,
    "calc_memorable_note": "Đáp án trùng với câu khác"
  },
  {
    "id": "q_90",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 90,
    "question": "RSA: bản rõ x = 14, khóa công khai n = 33, e = 7. Bản mã là?",
    "options": [
      "20",
      "10",
      "14",
      "35"
    ],
    "correct": 0,
    "is_calc": true,
    "calc_type": "dang_4",
    "calc_hint": "RSA tạo khóa: n = p × q, φ(n) = (p-1)(q-1), kiểm tra (e × d) mod φ(n) = 1.",
    "explanation": "Tính n = p × q và kiểm tra e·d ≡ 1 (mod φ(n)) → đáp án: 20.",
    "casio_solution": "⚡ Mã hóa RSA: y = 14^7 mod 33:\n• Bấm trực tiếp (<10 số): 14 [x^■] 7 [ALPHA][□/□] 33 [=] → R = 20\n→ Kết quả bản mã y = 20.",
    "calc_memorable": false,
    "calc_memorable_note": "Đáp án trùng với câu khác"
  },
  {
    "id": "q_91",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 91,
    "question": "RSA: p = 41, q = 43, e = 17, φ(n) = 1680. Số mũ bí mật d (ed ≡ 1 mod φ) là?",
    "options": [
      "593",
      "977",
      "883",
      "931"
    ],
    "correct": 0,
    "is_calc": true,
    "calc_type": "dang_4",
    "calc_hint": "RSA tạo khóa: n = p × q, φ(n) = (p-1)(q-1), kiểm tra (e × d) mod φ(n) = 1.",
    "explanation": "Tính n = p × q và kiểm tra e·d ≡ 1 (mod φ(n)) → đáp án: 593.",
    "casio_solution": "⚡ Bấm Casio tìm nhanh cặp khóa RSA:\n• Bước 1: Bấm 41 × 43 [=] → n = 1763 (loại ngay các đáp án sai n)\n• Bước 2: Bấm (41-1) × (43-1) [=] → φ(n) = 1680\n• Bước 3 (thử đáp án d): bấm 17 × 593 [ALPHA][□/□] 1680 [=] → R = 1 ⇒ d chuẩn = 593\n→ Chọn đáp án \"593\".",
    "calc_memorable": true,
    "calc_memorable_note": "Không nhiễu • Đáp án duy nhất"
  },
  {
    "id": "q_92",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 92,
    "question": "RSA: p = 59, q = 61, e = 37, φ(n) = 3480. Khóa bí mật (n, d) là?",
    "options": [
      "(3599, 1693)",
      "(3599, 149)",
      "(3639, 1693)",
      "(3639, 149)"
    ],
    "correct": 0,
    "is_calc": true,
    "calc_type": "dang_4",
    "calc_hint": "RSA tạo khóa: n = p × q, φ(n) = (p-1)(q-1), kiểm tra (e × d) mod φ(n) = 1.",
    "explanation": "Tính n = p × q và kiểm tra e·d ≡ 1 (mod φ(n)) → đáp án: (3599, 1693).",
    "casio_solution": "⚡ Bấm Casio tìm nhanh cặp khóa RSA:\n• Bước 1: Bấm 59 × 61 [=] → n = 3599 (loại ngay các đáp án sai n)\n• Bước 2: Bấm (59-1) × (61-1) [=] → φ(n) = 3480\n• Bước 3 (thử đáp án d): bấm 37 × 1693 [ALPHA][□/□] 3480 [=] → R = 1 ⇒ d chuẩn = 1693\n→ Chọn đáp án \"(3599, 1693)\".",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu na ná"
  },
  {
    "id": "q_93",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 93,
    "question": "Thế nào là tính bảo mật của hệ thống thông tin?",
    "options": [
      "Là đặc tính của hệ thống trong đó tất cả thông tin được lưu trữ dưới dạng mật mã",
      "Là đặc tính của hệ thống trong đó thông tin được giữ bí mật không cho ai truy xuất",
      "Là đặc tính của hệ thống trong đó chỉ có những người dùng được cho phép mới có thể truy xuất được thông tin",
      "Tất cả đều đúng"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_94",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 94,
    "question": "Các cơ chế đảm bảo tính toàn vẹn của thông tin là gì?",
    "options": [
      "Mật mã hoá toàn bộ thông tin trong hệ thống",
      "Gồm các cơ chế ngăn chặn và cơ chế phát hiện các vi phạm về toàn vẹn thông tin",
      "Lưu toàn bộ thông tin trong hệ thống dưới dạng nén",
      "Tất cả các cơ chế trên"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_95",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 95,
    "question": "Các nguy cơ nào sau đây có thể ảnh hưởng đến tính khả dụng của hệ thống thông tin?",
    "options": [
      "Tất cả các nguy cơ trên",
      "Thiết bị không an toàn",
      "Các tấn công từ chối dịch vụ (DoS và DDoS)",
      "Virus và các loại phần mềm phá hoại khác trên máy tính"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_96",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 96,
    "question": "Hành vi nào sau đây ảnh hưởng đến tính bí mật của hệ thống thông tin?",
    "options": [
      "Một người dùng có thể xem thông tin của các người dùng khác",
      "Virus xóa mất các tập tin trên đĩa cứng",
      "Mất điện thường xuyên làm hệ thống máy tính làm việc gián đoạn",
      "Tất cả các hành vi trên"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_97",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 97,
    "question": "Hành vi nào sau đây ảnh hưởng đến tính khả dụng của hệ thống thông tin?",
    "options": [
      "Mất điện thường xuyên làm hệ thống máy tính làm việc gián đoạn",
      "Một người dùng có thể xem thông tin của các người dùng khác",
      "Virus xóa mất các tập tin trên đĩa cứng",
      "Tất cả các hành vi trên"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_98",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 98,
    "question": "Hành vi nào sau đây ảnh hưởng đến tính toàn vẹn của hệ thống thông tin?",
    "options": [
      "Virus xóa mất các tập tin trên đĩa cứng",
      "Một sinh viên sao chép bài tập của một sinh viên khác",
      "Mất điện thường xuyên làm hệ thống máy tính làm việc gián đoạn",
      "Một người dùng có thể xem thông tin của các người dùng khác"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_99",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 99,
    "question": "Thế nào là tính khả dụng của hệ thống thông tin?",
    "options": [
      "Là tính sẵn sàng của thông tin trong hệ thống cho các nhu cầu truy xuất hợp lệ",
      "Là tính sẵn sàng của thông tin trong hệ thống cho mọi nhu cầu truy xuất",
      "Là tính dễ sử dụng của thông tin trong hệ thống",
      "Tất cả đều sai"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_100",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 100,
    "question": "Để tìm bản rõ, người thám mã sử dụng cách nào?",
    "options": [
      "Kết hợp nhiều phương pháp tấn công khác nhau",
      "Chỉ sử dụng phương pháp giải bài toán ngược",
      "Sử dụng khóa bí mật",
      "Vét cạn khóa"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_101",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 101,
    "question": "Chức năng chính của Virus là gì?",
    "options": [
      "Sống ký sinh và lây nhiễm",
      "Lây nhiễm và sinh sản",
      "Tự phát triển độc lập và lây nhiễm",
      "Sống ký sinh và sinh sản"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_102",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 102,
    "question": "So sánh tốc độ mã hóa/giải mã của mật mã công khai với mật mã bí mật hiện đại (cùng độ dài bản rõ và khóa)?",
    "options": [
      "Mật mã công khai chậm hơn",
      "Tốc độ như nhau",
      "Mật mã công khai nhanh hơn",
      "Không so sánh được"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_103",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 103,
    "question": "Mã hóa là gì?",
    "options": [
      "Quá trình biến đổi thông tin từ dạng đọc được sang dạng không đọc được",
      "Quá trình tấn công hệ mật mã để tìm bản rõ và khóa bí mật",
      "Quá trình biến đổi thông tin từ dạng không đọc được sang dạng đọc được",
      "Giấu thông tin để không nhìn thấy"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_104",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 104,
    "question": "Chọn câu SAI khi nói về các nguy cơ đối với an toàn hệ thống thông tin",
    "options": [
      "Một hệ thống không kết nối vào mạng Internet thì không có các nguy cơ tấn công",
      "Những kẻ tấn công hệ thống (attacker) có thể là con người bên trong hệ thống",
      "Người sử dụng không được huấn luyện về an toàn hệ thống cũng là một nguy cơ",
      "Xâm nhập hệ thống có thể xuất phát từ bên ngoài hoặc từ bên trong hệ thống"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_105",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 105,
    "question": "Metasploit Framework vừa cài đặt xong nhưng mọi lệnh gõ vào đều không được thi hành. Nguyên nhân là do?",
    "options": [
      "Phần mềm Anti Virus trên máy tấn công đã khóa (blocked) không cho thi hành",
      "Không kết nối được tới máy nạn nhân",
      "Không cài đặt công cụ Metasploit vào ổ C:",
      "Máy nạn nhân không cho phép tấn công"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_106",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 106,
    "question": "Phòng chống tấn công từ chối dịch vụ phân bố (DDoS)?",
    "options": [
      "Có thể hạn chế bằng cách lập trình",
      "Chỉ có thể dùng tường lửa",
      "Hiện nay đã có cách phòng chống hiệu quả",
      "Cách hiệu quả duy nhất là backup và restore"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_107",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 107,
    "question": "Trojan là phương thức tấn công kiểu nào?",
    "options": [
      "Điều khiển máy tính nạn nhân từ xa thông qua phần mềm cài sẵn trong máy nạn nhân",
      "Can thiệp trực tiếp vào máy nạn nhân để lấy thông tin quan trọng",
      "Đánh cắp dữ liệu của nạn nhân truyền trên mạng",
      "Tấn công làm tê liệt hệ thống mạng của nạn nhân"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_108",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 108,
    "question": "Virus máy tính không thể lây lan qua?",
    "options": [
      "Đĩa CD",
      "Mạng máy tính",
      "Thẻ nhớ Flash",
      "Lưu trữ USB"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_109",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 109,
    "question": "SQL Injection là gì?",
    "options": [
      "Một loại khai thác bảo mật trong đó kẻ tấn công thêm mã SQL vào hộp nhập biểu mẫu của trang Web để truy cập tài nguyên hoặc thay đổi dữ liệu",
      "Một ngôn ngữ lập trình đa năng",
      "Ngôn ngữ dựa trên nguyên mẫu, chạy phía máy khách trong trình duyệt để tạo trang web động",
      "Một chương trình đố vui của Mỹ về nhiều lĩnh vực"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_110",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 110,
    "question": "Có thể ngăn chặn SQL Injection bằng cách nào?",
    "options": [
      "Bắt lỗi dữ liệu đầu vào của người dùng (đảm bảo người dùng không thể nhập gì ngoài những gì được cho phép)",
      "Không sử dụng SQL nữa",
      "Đặt mã của bạn ở chế độ công khai",
      "Tất cả những cách trên"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_111",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 111,
    "question": "Cross-site scripting (XSS) là gì?",
    "options": [
      "Lỗ hổng bảo mật thường gặp trong ứng dụng Web, cho phép kẻ tấn công chèn tập lệnh phía máy khách vào các trang Web mà người dùng khác xem",
      "Một ngôn ngữ lập trình cho phép kiểm soát một hoặc nhiều ứng dụng",
      "Một loại ngôn ngữ script chuyên dùng để điều khiển máy tính",
      "Tài liệu thông tin truy cập qua trình duyệt web"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_112",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 112,
    "question": "Social Engineering là gì?",
    "options": [
      "Kỹ thuật sai khiến mọi người thực hiện hành vi nào đó hoặc tiết lộ thông tin bí mật",
      "Môn học kỹ thuật về thiết kế, thi công và bảo trì công trình giao thông, cầu, đập",
      "Môn học kỹ thuật áp dụng vật lý và khoa học vật liệu để thiết kế hệ thống cơ khí",
      "Sự điều khiển trực tiếp của con người đối với bộ gen của sinh vật"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_113",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 113,
    "question": "Rootkit là gì?",
    "options": [
      "Công cụ được thiết kế để qua mặt các phương pháp bảo mật máy tính",
      "Bộ kit của các nhà sinh học dùng khi làm việc với thực vật",
      "Tên mặc định của thư mục gốc UNIX",
      "Máy chủ định danh cho vùng root của DNS"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_114",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 114,
    "question": "Kiến trúc TCP/IP sử dụng bao nhiêu lớp?",
    "options": [
      "Bốn",
      "Bảy",
      "Sáu",
      "Năm"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_115",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 115,
    "question": "Điều nào sau đây KHÔNG phải là tấn công tiêu đề HTTP?",
    "options": [
      "Content-length",
      "Accept-Language",
      "Referer",
      "Response splitting"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_116",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 116,
    "question": "Ngôn ngữ đánh dấu nào được thiết kế để mang dữ liệu?",
    "options": [
      "XML",
      "ICMP",
      "HTTP",
      "HTML"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_117",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 117,
    "question": "Kiểu tấn công nào liên quan đến việc truy cập các tệp trong các thư mục khác với thư mục gốc?",
    "options": [
      "Directory traversal",
      "SQL injection",
      "Command injection",
      "XML injection"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_118",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 118,
    "question": "Kiểu tấn công nào sửa đổi các trường chứa các đặc tính khác nhau của dữ liệu đang được truyền đi?",
    "options": [
      "HTTP header",
      "XML manipulation",
      "HTML packet",
      "SQL injection"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_119",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 119,
    "question": "Điều nào sau đây KHÔNG phải là tấn công DoS?",
    "options": [
      "Push flood",
      "SYN flood",
      "Ping flood",
      "Smurf"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_120",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 120,
    "question": "Cơ sở của một cuộc tấn công SQL injection là gì?",
    "options": [
      "Chèn câu lệnh SQL thông qua đầu vào người dùng chưa được lọc",
      "Để máy chủ SQL tấn công trình duyệt web máy khách",
      "Để hiển thị mã SQL để nó có thể được kiểm tra",
      "Để liên kết các máy chủ SQL thành một botnet"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_121",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 121,
    "question": "Hành động nào KHÔNG thể thực hiện thông qua tấn công SQL injection thành công?",
    "options": [
      "Định dạng lại ổ cứng của máy chủ ứng dụng web",
      "Hiển thị danh sách số điện thoại của khách hàng",
      "Khám phá tên của các trường khác nhau trong bảng",
      "Xóa bảng cơ sở dữ liệu"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_122",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 122,
    "question": "Tấn công phát lại (replay attack) là gì?",
    "options": [
      "Tạo bản sao truyền để sử dụng sau này",
      "Được coi là một loại tấn công DoS",
      "Có thể được ngăn chặn bằng cách vá trình duyệt web",
      "Replay các cuộc tấn công nhiều lần để làm lũ máy chủ"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_123",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 123,
    "question": "Tên khác của đối tượng được chia sẻ cục bộ là gì?",
    "options": [
      "Flash cookie",
      "Session cookie",
      "Ram cookie",
      "Secure cookie"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_124",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 124,
    "question": "Plug-in trình duyệt (theo tài liệu)?",
    "options": [
      "Có thể được nhúng bên trong trang web nhưng không thể thêm tiện ích",
      "Chỉ hoạt động trên máy chủ web",
      "Có chức năng bổ sung cho toàn bộ trình duyệt",
      "Đã được thay thế bằng tiện ích mở rộng của trình duyệt"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_125",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 125,
    "question": "Kẻ tấn công muốn tấn công kích thước tối đa của một loại số nguyên sẽ thực hiện kiểu tấn công nào?",
    "options": [
      "Integer overflow",
      "Buffer overflow",
      "Real number",
      "Heap size"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_126",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 126,
    "question": "Kẻ tấn công sử dụng tràn bộ đệm (buffer overflow) để làm gì?",
    "options": [
      "Trỏ đến một khu vực khác trong bộ nhớ dữ liệu chứa mã phần mềm độc hại của kẻ tấn công",
      "Xóa tập tin chữ ký tràn bộ đệm",
      "Làm hỏng nhân để máy tính không thể khởi động lại",
      "Đặt virus vào nhân (kernel)"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_127",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 127,
    "question": "Điều gì là duy nhất về tấn công XSS so với các cuộc tấn công injection khác?",
    "options": [
      "XSS không tấn công máy chủ ứng dụng web để ăn cắp hoặc làm hỏng thông tin của nó",
      "Mã SQL được sử dụng trong tấn công XSS",
      "XSS yêu cầu sử dụng trình duyệt",
      "Tấn công XSS hiếm khi được sử dụng nữa"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_128",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 128,
    "question": "Cookie không được tạo bởi trang web đang được xem là gì?",
    "options": [
      "Cookie của bên thứ ba",
      "Cookie chính chủ",
      "Cookie của bên thứ hai",
      "Cookie của bên thứ tư"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_129",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 129,
    "question": "Kẻ tấn công lợi dụng truy cập trái phép được xây dựng qua ba hệ thống tin tưởng lẫn nhau. Đó là loại tấn công nào?",
    "options": [
      "Transitive",
      "Privilege rights",
      "Heap spray",
      "Vertical escalation"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_130",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 130,
    "question": "Điều nào KHÔNG phải là lý do việc bảo mật ứng dụng web phía máy chủ là khó?",
    "options": [
      "Các bộ vi xử lý trên máy khách nhỏ hơn trên các máy chủ web nên dễ bảo vệ hơn",
      "Thiết bị bảo mật mạng truyền thống không thể luôn chặn các cuộc tấn công ứng dụng web",
      "Nhiều cuộc tấn công ứng dụng web khai thác lỗ hổng chưa biết trước đó",
      "Ứng dụng web phía máy chủ động chấp nhận đầu vào người dùng có thể chứa mã độc"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_131",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 131,
    "question": "Vì sao các thiết bị bảo mật mạng truyền thống không chặn được các cuộc tấn công ứng dụng web?",
    "options": [
      "Chúng bỏ qua nội dung lưu lượng HTTP, là phương tiện tấn công ứng dụng web",
      "Các cuộc tấn công ứng dụng web dùng trình duyệt không thể điều khiển trên máy cục bộ",
      "Chúng không thể ngăn chặn các cuộc tấn công từ tài nguyên web",
      "Tính phức tạp của TCP/IP cho phép quá nhiều lần ping bị chặn"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_132",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 132,
    "question": "Trojan Horse là gì (theo tài liệu)?",
    "options": [
      "Một chương trình độc hại lấy cắp tên người dùng và mật khẩu của bạn",
      "Gây hại như mã giả mạo hoặc thay thế mã hợp pháp",
      "Người dùng trái phép truy cập cơ sở dữ liệu người dùng và thêm mình vào",
      "Máy chủ hy sinh để ghi nhận và giám sát các hoạt động hacking"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_133",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 133,
    "question": "Khi hacker cố gắng tấn công một máy chủ qua Internet, đó là loại tấn công nào?",
    "options": [
      "Tấn công từ xa",
      "Tấn công truy cập vật lý",
      "Truy cập địa phương",
      "Tấn công nội bộ"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_134",
    "source": "Ôn tập Mật mã & ATTT",
    "num": 134,
    "question": "Kỹ thuật tấn công phổ biến trên Web là gì (theo tài liệu)?",
    "options": [
      "Từ chối dịch vụ (DoS)",
      "Chiếm hữu phiên làm việc",
      "Tràn bộ đệm",
      "Chèn câu truy vấn SQL"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ bộ đề Ôn tập An toàn thông tin & Mật mã."
  },
  {
    "id": "q_135",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 135,
    "question": "Để đảm bảo an toàn thông tin bằng cách:",
    "options": [
      "Sử dụng phương pháp mã hóa",
      "Sử dụng tường lửa",
      "Phân quyền truy cập thông tin",
      "Kết hợp các biện pháp trên"
    ],
    "correct": 3,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_136",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 136,
    "question": "Metasploit Framework là công cụ tấn công khai thác lỗ hổng để lấy Shell của máy nạn nhân. Ngay sau khi cài đặt, chạy công cụ này thì gặp sự cố: tất cả các lệnh gõ trên Metasploit không được thi hành. Nguyên nhân là do:",
    "options": [
      "Do không kết nối được tới máy nạn nhân.",
      "Do không cài đặt công cụ Metasploit vào ổ C:",
      "Do máy nạn nhân không cho phép tấn công.",
      "Do Phần mềm Anti Virus trên máy tấn công đã khóa (blocked) không cho thi hành."
    ],
    "correct": 3,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_137",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 137,
    "question": "Tuyên bố nào là chính xác về lý do tại sao các thiết bị bảo mật mạng truyền thống không thể được sử dụng để chặn các cuộc tấn công ứng dụng web?",
    "options": [
      "Các thiết bị bảo mật mạng truyền thống bỏ qua nội dung lưu lượng HTTP, là phương tiện tấn công ứng dụng web.",
      "Các cuộc tấn công ứng dụng web sử dụng các trình duyệt web không thể được điều khiển trên máy tính cục bộ.",
      "Các thiết bị bảo mật mạng không thể ngăn chặn các cuộc tấn công từ tài nguyên web.",
      "Tính chất phức tạp của TCP / IP cho phép quá nhiều lần ping bị chặn."
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Thiết bị bảo mật mạng truyền thống (firewall/router lớp mạng-giao vận) không kiểm tra sâu nội dung payload HTTP, nên kẻ tấn công ứng dụng web (SQLi, XSS...) vẫn đi qua bình thường. (Đã chuẩn hóa theo bộ đề chuẩn)"
  },
  {
    "id": "q_138",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 138,
    "question": "Trojan Horse là gì?",
    "options": [
      "Một chương trình độc hại mà lấy cắp tên người dùng và mật khẩu của bạn",
      "Gây hại như mã giả mạo hoặc thay thế mã hợp pháp",
      "Một người sử dụng trái phép những người thu truy cập vào cơ sở dữ liệu người dùng của bạn và cho biết thêm mình như một người sử dụng",
      "Một máy chủ đó là phải hy sinh cho tất cả các hacking nỗ lực để đăng nhập và giám sát các hoạt động hacking"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_139",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 139,
    "question": "Câu nào đúng về Hashed Message, Authentication Code (HMAC)",
    "options": [
      "Chỉ mã hóa khóa",
      "Mã hóa khóa và thông báo",
      "Chỉ mã hóa tin nhắn",
      "Chỉ mã hóa khóa DHE"
    ],
    "correct": 1,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_140",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 140,
    "question": "Phiên bản mới nhất của thuật toán băm bảo mật là gì?",
    "options": [
      "SHA-2",
      "SHA-3",
      "SHA-4",
      "SHA-5"
    ],
    "correct": 1,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_141",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 141,
    "question": "Hệ thống khóa công khai tạo ra các khóa công cộng ngẫu nhiên khác nhau cho mỗi phiên được gọi là",
    "options": [
      "Trao đổi khóa công khai (PKE)",
      "Elliptic Curve Diffie-Hellman (ECDH)",
      "Diffie-Hellman (DH)",
      "Perfect forward secrecy"
    ],
    "correct": 3,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_142",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 142,
    "question": "Chứng minh rằng người dùng đã gửi một email được gọi là.",
    "options": [
      "Tính từ bỏ(repudiation)",
      "Tính toàn vẹn (integrity)",
      "Tính không từ chối(non-repudiation)",
      "Tính khả dụng (availability)"
    ],
    "correct": 2,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_143",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 143,
    "question": "Nếu Bob muốn gửi một tin nhắn an toàn cho Alice bằng cách sử dụng một thuật toán mã hóa bất đối xứng, thì anh ta sử dụng khóa nào để mã hóa thông điệp",
    "options": [
      "Khoá bí mật của Alice",
      "Khoá công khai của Alice",
      "Khoá bí mật của Bob",
      "Khoá công khai của Bob"
    ],
    "correct": 1,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_144",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 144,
    "question": "Chữ ký điện tử có thể cung cấp cho từng lợi ích sau đây NGOẠI TRỪ",
    "options": [
      "chứng minh tính toàn vẹn của thông điệp",
      "xác minh người nhận",
      "xác minh người gửi",
      "thực thi không từ chối"
    ],
    "correct": 1,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_145",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 145,
    "question": "Thuật toán nào trong số này là thuật toán mật mã đối xứng mạnh nhất?",
    "options": [
      "Advanced Encryption Standard",
      "Data Encryption Standard",
      "Triple Data Encryption Standard",
      "Rivest Cipher (RC)"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_146",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 146,
    "question": "Cơ sở hạ tầng khóa công khai (PKI).",
    "options": [
      "T ạo mật mã khóa riêng",
      "Là quản lý chứng chỉ kỹ thuật số",
      "Yêu cầu sử dụng RA thay vì CA",
      "Tự động tạo khóa công khai / riêng tư"
    ],
    "correct": 1,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_147",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 147,
    "question": "Giao thức nào để truy cập an toàn vào máy tính từ xa.",
    "options": [
      "Secure Shell (SSH)",
      "Secure Sockets Layer (SSL)",
      "Secure Hypertext Transport Protocol (SHTTP)",
      "Transport Layer Security (TLS)"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_148",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 148,
    "question": "Phương thức nào trong số này được coi là giao thức truyền mật mã yếu nhất?",
    "options": [
      "SSL v2.0",
      "TLS v1.0",
      "TLS v1.1",
      "TLS v1.3"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_149",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 149,
    "question": "Chứng chỉ số liên kết",
    "options": [
      "Khóa riêng tư của người dùng bằng khóa công cộng",
      "Một khóa riêng với chữ ký số",
      "Khóa công khai của người dùng bằng khóa riêng",
      "Danh tính của người dùng bằng khóa công khai của anh ấy"
    ],
    "correct": 3,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_150",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 150,
    "question": "Để đảm bảo kết nối mật mã an toàn giữa trình duyệt web và máy chủ web, điều nào sẽ được sử dụng.",
    "options": [
      "Web digital certificate",
      "Email web certificate",
      "Server digital certificate",
      "Personal digital certificate"
    ],
    "correct": 2,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_151",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 151,
    "question": "Một thực thể cấp chứng chỉ kỹ thuật số là.",
    "options": [
      "Tổ chức phát hành chứng chỉ (Certificate Authority - CA)",
      "Cơ quan Chữ ký (Signature Authority - SA)",
      "Người ký chứng chỉ (Certificate Signatory - CS)",
      "Bộ ký số (Digital Signer - DS)"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_152",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 152,
    "question": "Điều nào là các khóa đối xứng để mã hóa và giải mã thông tin được trao đổi trong phiên và để xác minh tính toàn vẹn của nó.",
    "options": [
      "Session keys",
      "Encrypted signatures",
      "Digital digests",
      "Digital certificates"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_153",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 153,
    "question": "Thuật toán chia Euclid mở rộng dùng để",
    "options": [
      "Tính nhanh một lũy thừa với số lớn",
      "Tính phần tử nghịch đảo của một số theo module nào đó",
      "Kiểm tra nhanh một số nguyên tố lớn",
      "Tìm đồng dư của một só theo module nào đó"
    ],
    "correct": 1,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_154",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 154,
    "question": "Một hệ thống mã hoá quy ước dùng khoá dài 128 bit. Nếu dùng phương pháp tấn công brute force thì phải thử trung bình bao nhiêu lần và thời gian cần thiết để thực hiện nếu tốc độ xử lý là một tỉ lần trong một giây?",
    "options": [
      "Phải thử 2^128 lần, thời gian thử là 5,4 * 10^18 năm.",
      "Phải thử 2^64 lần, thời gian thử là 5,4 * 10^18 năm.",
      "Phải thử 2^127 lần, thời gian thử là 5,4 * 10^18 năm.",
      "Phải thử 2^128 lần, thời gian thử là 18 năm."
    ],
    "correct": 2,
    "is_calc": true,
    "calc_type": "dang_7",
    "calc_hint": "Khóa n bit → không gian 2^n, số lần thử trung bình 2^(n-1) = 2^127.",
    "explanation": "Với khóa 128 bit, trung bình cần 2^127 phép thử (≈ 5,4 × 10^18 năm với tốc độ 10^9 phép thử/giây).",
    "casio_solution": "⚡ Bấm trực tiếp trên Casio fx-580VN X:\n• Số lần thử trung bình: 2^(128 - 1) = 2^127\n• Tính thời gian (giây): bấm 2 [x^■] 127 [÷] 10 [x^■] 9 [=] → 1.701411835×10^29 giây\n• Đổi ra năm: bấm [÷] ( 365 [×] 24 [×] 3600 ) [=] → ≈ 5.4×10^18 năm ⇒ Chọn \"Phải thử 2^127 lần, thời gian thử là 5,4 * 10^18 năm.\".",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu na ná"
  },
  {
    "id": "q_155",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 155,
    "question": "Chữ ký điện tử (số) là :",
    "options": [
      "Các đặc tính của mật mã, được sử dụng để biến đổi mã hóa thông tin",
      "Họ tên người gửi được ghi ở dạng điện tử và kết nối với thông tin",
      "Biến đổi mã hóa văn bản được gắn vào văn bản cho phép người nhận khác kiểm tra tác giả và tính đích thực của thông",
      "Tất cả đều sai"
    ],
    "correct": 2,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_156",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 156,
    "question": "RSA là giải thuật",
    "options": [
      "Mã hóa công khai",
      "Là tên của một tổ chức quốc tế về mã hóa",
      "Mã hóa khóa bí mật",
      "Tất cả đều sai"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_157",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 157,
    "question": "Cho bản rõ “center” khóa k=5. Khi mã hóa bản rõ với khóa k theo hệ mã dịch chuyển ta sẽ thu được bản mã nào sau đây?",
    "options": [
      "HGRGXV",
      "GRXVCN",
      "VCMHGR",
      "XVHGGR"
    ],
    "correct": 0,
    "is_calc": true,
    "calc_type": "dang_1",
    "calc_hint": "Caesar: C = (P + k) mod 26 (mã hóa) | P = (C - k) mod 26 (giải mã). Chỉ cần tính chữ cái đầu để loại đáp án!",
    "explanation": "Dịch chuyển theo khóa k với bảng A=0..Z=25 → kết quả: HGRGXV.",
    "casio_solution": "⚡ Mẹo 3 giây (chỉ cần tính chữ cái đầu 'C' = 2):\n• Bấm: (2 + 5) [ALPHA][□/□] 26 [=] → Q=0, R=7\n• Tra bảng: 7 = 'H' → Đáp án bắt đầu bằng 'H' ⇒ HGRGXV.",
    "calc_memorable": true,
    "calc_memorable_note": "Không nhiễu • Đáp án duy nhất"
  },
  {
    "id": "q_158",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 158,
    "question": "Cho bản rõ “moday” khóa k=18. Khi mã hóa bản rõ với khóa k theo hệ mã dịch chuyển ta sẽ thu được bản mã nào sau đây?",
    "options": [
      "DAEGU",
      "EARDY",
      "YAEDR",
      "ADERU"
    ],
    "correct": 1,
    "is_calc": true,
    "calc_type": "dang_1",
    "calc_hint": "Caesar: C = (P + k) mod 26 (mã hóa) | P = (C - k) mod 26 (giải mã). Chỉ cần tính chữ cái đầu để loại đáp án!",
    "explanation": "Dịch chuyển theo khóa k với bảng A=0..Z=25 → kết quả: EARDY.",
    "casio_solution": "⚡ Mẹo 3 giây (chỉ cần tính chữ cái đầu 'M' = 12):\n• Bấm: (12 + 18) [ALPHA][□/□] 26 [=] → Q=1, R=4\n• Tra bảng: 4 = 'E' → Đáp án bắt đầu bằng 'E' ⇒ EARDY.",
    "calc_memorable": true,
    "calc_memorable_note": "Không nhiễu • Đáp án duy nhất"
  },
  {
    "id": "q_159",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 159,
    "question": "Người A chọn các thông số p =17, q = 3, e = 5. Hỏi khóa công khai của A là gì?",
    "options": [
      "(51, 5)",
      "(32, 5)",
      "(17,3)",
      "(17, 3, 5)"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_160",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 160,
    "question": "Người A và người B dùng sơ đồ kí và sơ đồ mã hóa RSA, thực hiện theo quy trình mã trước kí sau. Người A có khóa (p,q,e) = (17,3,5); Người B có khóa (p,q,e) = (11,5,13). A mã bản tin m = 10 gửi cho B. Hỏi A sử dụng khóa nào để mã?",
    "options": [
      "(5,51)",
      "(13,55)",
      "52",
      "55"
    ],
    "correct": 1,
    "is_calc": true,
    "calc_type": "dang_6",
    "calc_hint": "Quy tắc bất biến: Mã hóa gửi ai → dùng khóa công khai người nhận; Ký số → dùng khóa bí mật người gửi.",
    "explanation": "Xác định đúng thao tác (mã hóa/ký) và chủ thể gửi/nhận → đáp án: (13,55).",
    "casio_solution": "⚡ Mẹo 2 giây + Casio:\n• MÃ HÓA gửi cho B → Dùng KHÓA CÔNG KHAI (e_B, n_B) của NGƯỜI NHẬN B.\n• Bấm Casio: 11 × 5 [=] → n_B = 55; ghép với e_B = 13 ⇒ Chọn (13,55)!",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu & trùng câu khác"
  },
  {
    "id": "q_161",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 161,
    "question": "Người A và người B dùng sơ đồ kí và sơ đồ mã hóa RSA, thực hiện theo quy trình mã trước kí sau. Người A có khóa (p,q,e) = (17,3,5); Người B có khóa (p,q,e) = (11,5,13). B kí lên bức điện x =10 bằng khóa nào sau đây?",
    "options": [
      "13",
      "5",
      "37",
      "23"
    ],
    "correct": 2,
    "is_calc": true,
    "calc_type": "dang_6",
    "calc_hint": "Quy tắc bất biến: Mã hóa gửi ai → dùng khóa công khai người nhận; Ký số → dùng khóa bí mật người gửi.",
    "explanation": "Xác định đúng thao tác (mã hóa/ký) và chủ thể gửi/nhận → đáp án: 37.",
    "casio_solution": "⚡ Mẹo 2 giây + Casio:\n• KÝ lên bức điện → Dùng KHÓA BÍ MẬT (d) của chính NGƯỜI GỬI (người B).\n• B có p=11, q=5, e=13 → φ(n) = 10×4 = 40.\n• Thử d trên Casio: 13 × 37 [ALPHA][□/□] 40 [=] → Q=12, R=1 ⇒ d_B = 37!",
    "calc_memorable": true,
    "calc_memorable_note": "Không nhiễu • Đáp án duy nhất"
  },
  {
    "id": "q_162",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 162,
    "question": "Người A và người B dùng sơ đồ kí và sơ đồ mã hóa RSA, thực hiện theo quy trình mã trước kí sau. Người A có khóa (p,q,e) = (17,3,5); Người B có khóa (p,q,e) = (11,5,13). B mã hóa thông tin gửi cho A thì B sử dụng khóa nào?",
    "options": [
      "(5, 51)",
      "37",
      "(55, 13)",
      "55"
    ],
    "correct": 0,
    "is_calc": true,
    "calc_type": "dang_6",
    "calc_hint": "Quy tắc bất biến: Mã hóa gửi ai → dùng khóa công khai người nhận; Ký số → dùng khóa bí mật người gửi.",
    "explanation": "Xác định đúng thao tác (mã hóa/ký) và chủ thể gửi/nhận → đáp án: (5, 51).",
    "casio_solution": "⚡ Mẹo 2 giây + Casio:\n• MÃ HÓA gửi cho A → Dùng KHÓA CÔNG KHAI (e_A, n_A) của NGƯỜI NHẬN A.\n• Bấm Casio: 17 × 3 [=] → n_A = 51; ghép với e_A = 5 ⇒ Chọn (5, 51)!",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu na ná"
  },
  {
    "id": "q_163",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 163,
    "question": "DES là viết tắt của từ nào ?",
    "options": [
      "Data encryption system",
      "Data encryption standard",
      "Data encoding standard",
      "Data encryption signature"
    ],
    "correct": 1,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_164",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 164,
    "question": "Những gì được sử dụng để tạo ra một chữ ký điện tử?",
    "options": [
      "Khóa riêng của người nhận",
      "Khóa công khai của người gửi",
      "Khóa riêng của người gửi",
      "Khóa công khai của người nhận"
    ],
    "correct": 2,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Nguyên tắc ký số: Người gửi dùng KHÓA RIÊNG (khóa bí mật) của chính mình để tạo chữ ký điện tử; người nhận dùng khóa công khai của người gửi để kiểm tra xác thực. (Đã chuẩn hóa theo bộ đề chuẩn)"
  },
  {
    "id": "q_165",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 165,
    "question": "Phương thức nào sau đây là tốt nhất mô tả một chữ ký điện tử?",
    "options": [
      "Một phương thức chuyển giao một chữ ký viết tay vào một tài liệu điện tử",
      "Một phương pháp mã hóa thông tin bí mật",
      "Một phương pháp để cung cấp một chữ ký điện tử và mã hóa",
      "Một phương pháp để cho những người nhận của tin nhắn chứng minh nguồn gốc và sự toàn vẹn của một tin nhắn"
    ],
    "correct": 3,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_166",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 166,
    "question": "Chức năng của các hàm băm (hash function)?",
    "options": [
      "Tạo ra một khối thông tin ngắn cố định từ một khối thông tin gốc lớn hơn.",
      "Mật mã hoá thông tin.",
      "Xác thực nguồn gốc thông tin",
      "Ngăn chặn việc phủ nhận hành vi của chủ thể thông tin."
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_167",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 167,
    "question": "Trong giải thuật mã hóa DES thực hiện bao nhiêu vòng lặp?",
    "options": [
      "6",
      "8",
      "15",
      "16"
    ],
    "correct": 3,
    "is_calc": true,
    "calc_type": "dang_8",
    "calc_hint": "DES: 16 vòng Feistel, khóa thực 56 bit (64 bit đầu vào). AES-128: 10 vòng (SubBytes → ShiftRows → MixColumns → AddRoundKey).",
    "explanation": "Thông số chuẩn của thuật toán: 16.",
    "casio_solution": "📌 Tham số kỹ thuật cố định (học thuộc 2 giây, không cần bấm máy):\n→ Đáp án chuẩn: \"16\".",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu na ná"
  },
  {
    "id": "q_168",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 168,
    "question": "Điều nào sau đây KHÔNG phải là activity phase control?",
    "options": [
      "Compensating control",
      "Detective control",
      "Resource control",
      "Deterrent control"
    ],
    "correct": 2,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_169",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 169,
    "question": "Điều nào sau đây KHÔNG phải là phương pháp phát hiện chuyển động?",
    "options": [
      "Tần số vô tuyến",
      "Độ ẩm",
      "Từ tính",
      "Hồng ngoại"
    ],
    "correct": 1,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_170",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 170,
    "question": "Điều nào có thể được sử dụng để bảo mật thiết bị di động.",
    "options": [
      "Mobile connector",
      "Cable lock",
      "Mobile chain",
      "Security tab"
    ],
    "correct": 1,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_171",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 171,
    "question": "Bước đầu tiên trong việc bảo mật hệ điều hành là gì?",
    "options": [
      "Phát triển chính sách bảo mật.",
      "Triển khai quản lý bản vá.",
      "Cấu hình cài đặt và bảo mật của hệ điều hành.",
      "Thực hiện baselining phần mềm máy chủ."
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_172",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 172,
    "question": "Điều nào sau đây KHÔNG phải là cài đặt Microsoft Windows có thể được định cấu hình thông qua mẫu bảo mật?",
    "options": [
      "Chính sách tài khoản",
      "Quyền của người sử dụng",
      "Ánh xạ bàn phím(Keyboard Mapping)",
      "Dịch vụ hệ thống"
    ],
    "correct": 2,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_173",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 173,
    "question": "Điều nào cho phép thiết lập một cấu hình duy nhất và sau đó triển khai áp dụng cho nhiều hoặc tất cả người dùng.",
    "options": [
      "Thư mục hoạt động(Active Directory)",
      "Chính sách nhóm(Group Policy)",
      "Sao chép theo dõi (Snap-In Replication - SIR)",
      "Cấu hình lệnh(Command Configuration)"
    ],
    "correct": 1,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_174",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 174,
    "question": "Tuyên bố nào về phòng ngừa mất dữ liệu (data loss prevention - DLP) KHÔNG đúng?",
    "options": [
      "Nó chỉ có thể bảo vệ dữ liệu trong khi nó nằm trên máy tính cá nhân của người dùng.",
      "Nó có thể quét dữ liệu trên đĩa DVD.",
      "Nó có thể đọc bên trong các tập tin nén.",
      "Vi phạm chính sách có thể tạo báo cáo hoặc chặn dữ liệu."
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_175",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 175,
    "question": "Một typical configuration baseline sẽ bao gồm mỗi phần sau NGOẠI TRỪ .",
    "options": [
      "Thay đổi bất kỳ cài đặt mặc định nào không an toàn",
      "Loại bỏ mọi phần mềm không cần thiết",
      "Cho phép các tính năng bảo mật của hệ điều hành",
      "Thực hiện đánh giá rủi ro an ninh"
    ],
    "correct": 3,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_176",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 176,
    "question": "Cái nào sau đây là danh sách của người gửi email được chấp thuận?",
    "options": [
      "Blacklist",
      "whitelist",
      "Greylist",
      "Greenlist"
    ],
    "correct": 1,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_177",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 177,
    "question": "FTP sử dụng cổng gì ?",
    "options": [
      "21",
      "25",
      "23",
      "80"
    ],
    "correct": 0,
    "is_calc": true,
    "calc_type": "dang_8",
    "calc_hint": "Ghi nhớ cổng chuẩn: FTP = 21, SSH = 22, Telnet = 23, SMTP = 25, DNS = 53, HTTP = 80, HTTPS = 443.",
    "explanation": "Cổng chuẩn của giao thức là: 21.",
    "casio_solution": "📌 Tham số kỹ thuật cố định (học thuộc 2 giây, không cần bấm máy):\n→ Đáp án chuẩn: \"21\".",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu na ná"
  },
  {
    "id": "q_178",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 178,
    "question": "Cổng nào được sử dụng?",
    "options": [
      "53",
      "80",
      "443",
      "21"
    ],
    "correct": 2,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_179",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 179,
    "question": "Giao thức SSL dùng để",
    "options": [
      "Cung cấp bảo mật cho dữ liệu lưu thông trên dịch vụ HTTP",
      "Cung cấp bảo mật cho thư điện tử",
      "Cung cấp bảo mật cho Web",
      "Cung cấp bảo mật cho xác thực người dùng vào các hệ thống vận hành trên Flatform Window"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_180",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 180,
    "question": "Các lỗ hổng bảo mật trên hệ thống là do",
    "options": [
      "Dịch vụ cung cấp",
      "Bản thân hệ điều hành",
      "Con người tạo ra",
      "Dịch vụ cung cấp, bản thân hệ điều hành và con người tạo ra"
    ],
    "correct": 3,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_181",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 181,
    "question": "Công cụ/cơ chế bảo mật cho mạng không dây là",
    "options": [
      "SSL",
      "TSL",
      "Giao thức PGP",
      "WEP"
    ],
    "correct": 3,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_182",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 182,
    "question": "Thiết bị nào cho phép ta kết nối đến một mạng LAN của công ty qua Internet thông qua một kênh được mã hóa an toàn ?",
    "options": [
      "VPN",
      "WEP",
      "Modem",
      "Telnet"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_183",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 183,
    "question": "Tính năng bảo mật nào KHÔNG cung cấp tính năng cân bằng tải?",
    "options": [
      "Ẩn các trang HTTP lỗi",
      "Xóa tiêu đề định danh máy chủ khỏi HTTP responses",
      "Lọc các gói dựa trên cài đặt giao thức",
      "Tấn công từ chối dịch vụ (dos)"
    ],
    "correct": 2,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_184",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 184,
    "question": "Chức năng nào mà bộ lọc nội dung Internet KHÔNG thực hiện?",
    "options": [
      "Lọc URL",
      "Kiểm tra phần mềm độc hại",
      "Kiểm tra nội dung",
      "Phát hiện xâm nhập"
    ],
    "correct": 3,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_185",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 185,
    "question": "Làm thế nào để network address translation (NAT) cải thiện bảo mật?",
    "options": [
      "Nó loại bỏ các gói không mong muốn.",
      "Nó lọc dựa trên giao thức.",
      "Nó che dấu địa chỉ IP của thiết bị NAT.",
      "NAT không cải thiện an ninh"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_186",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 186,
    "question": "Làm thế nào để một mạng LAN ảo (VLAN) cho phép các thiết bị được nhóm lại?",
    "options": [
      "Dựa trên mạng con",
      "Hợp lý",
      "Trực tiếp đến trung tâm",
      "Chỉ xung quanh công tắc lõi"
    ],
    "correct": 1,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_187",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 187,
    "question": "Thiết bị nào dễ dàng nhất để kẻ tấn công tận dụng lợi thế để nắm bắt và phân tích các gói tin?",
    "options": [
      "Hub",
      "Switch",
      "Router",
      "Load balancer"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_188",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 188,
    "question": "Điều nào trong số này KHÔNG phải là một cuộc tấn công chống lại một công tắc?",
    "options": [
      "Mạo danh địa chỉ MAC",
      "ARP poisoning",
      "MAC flooding",
      "Mạo danh địa chỉ ARP"
    ],
    "correct": 3,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_189",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 189,
    "question": "Câu nào về network address translation (NAT) là đúng?",
    "options": [
      "Nó có thể là trạng thái trạng thái hoặc không trạng thái.",
      "Nó thay thế địa chỉ MAC cho địa chỉ IP.",
      "Nó loại bỏ các địa chỉ riêng khi gói rời khỏi mạng.",
      "Nó chỉ có thể được tìm thấy trên các bộ định tuyến lõi"
    ],
    "correct": 2,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_190",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 190,
    "question": "Proxy ngược.",
    "options": [
      "Chỉ xử lý các yêu cầu gửi đi",
      "Giống như một máy chủ proxy",
      "Phải được sử dụng cùng với tường lửa",
      "Định tuyến các yêu cầu đến máy chủ chính xác"
    ],
    "correct": 3,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_191",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 191,
    "question": "Vị trí thích hợp nhất để cài đặt bộ lọc spam là gì?",
    "options": [
      "Trên máy chủ POP3",
      "Với máy chủ SMTP",
      "Trên máy khách lưu trữ cục bộ",
      "Trên máy chủ proxy"
    ],
    "correct": 1,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_192",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 192,
    "question": "Một tường lửa được sử dụng làm loại tường lửa bảo mật nhất là",
    "options": [
      "Lọc trạng thái gói",
      "Hệ thống phát hiện xâm nhập mạng phát lại",
      "Lọc gói không trạng thái",
      "Phân tích proxy ngược"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_193",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 193,
    "question": "Loại nhật ký thiết bị nào chứa dữ liệu bảo mật có lợi nhất?",
    "options": [
      "Nhật ký email",
      "Nhật ký chuyển đổi",
      "Nhật tường lửa",
      "Nhật ký bộ định tuyến"
    ],
    "correct": 2,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_194",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 194,
    "question": "Loại nhật ký nào có thể cung cấp chi tiết về các yêu cầu đối với các tệp cụ thể trên hệ thống",
    "options": [
      "Event log",
      "Access log",
      "Audit log",
      "SysFile log"
    ],
    "correct": 1,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_195",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 195,
    "question": "Tấn công hệ thống tên miền (Domain Name System - DNS) nào thay thế một địa chỉ IP gian lận cho tên một biểu tượng",
    "options": [
      "DNS replay",
      "DNS masking",
      "DNS poisoning",
      "DNS forwarding"
    ],
    "correct": 2,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_196",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 196,
    "question": "Giao thức nào an toàn nhất để chuyển tệp?",
    "options": [
      "SCP",
      "SFTP",
      "FTPS",
      "FTP"
    ],
    "correct": 1,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_197",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 197,
    "question": "Nếu một nhóm người dùng phải được tách ra khỏi những người dùng khác, thiết kế mạng nào bảo mật nhất?",
    "options": [
      "Sử dụng VLAN.",
      "Kết nối chúng với các thiết bị switch và router khác.",
      "Sử dụng mặt nạ mạng con.",
      "Không thể tách người dùng trên mạng."
    ],
    "correct": 1,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_198",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 198,
    "question": "Trong một mạng bằng cách sử dụng IEEE 802.1x, một supplicant.",
    "options": [
      "phải sử dụng IEEE 802.11d để kết nối với mạng",
      "đưa ra yêu cầu cho người xác thực",
      "liên hệ trực tiếp với máy chủ xác thực",
      "chỉ có thể là một thiết bị không dây"
    ],
    "correct": 1,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_199",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 199,
    "question": "Điều nào sau đây KHÔNG phải là mối quan tâm về bảo mật của môi trường ảo hóa?",
    "options": [
      "Các máy ảo phải được bảo vệ khỏi cả thế giới bên ngoài và cũng từ các máy ảo khác trên cùng một máy tính vật lý.",
      "Các thiết bị bảo mật vật lý không phải lúc nào cũng được thiết kế để bảo vệ các hệ thống ảo.",
      "Các máy chủ ảo rẻ hơn các máy chủ vật lý của chúng.",
      "Di chuyển trực tiếp có thể di chuyển ngay lập tức một máy chủ ảo hóa sang một trình siêu giám sát khác."
    ],
    "correct": 2,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_200",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 200,
    "question": "Cái nào có thể được sử dụng để ẩn thông tin về mạng nội bộ ngoại trừ",
    "options": [
      "Protocol analyzer",
      "Subnetting",
      "Proxy server",
      "Network address translation (NAT)"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_201",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 201,
    "question": "Tấn công DDoS là gì?",
    "options": [
      "Chính là tấn công DoS",
      "Tấn công DDoS (Distributed Denial of Service) là một loại tấn công DoS đặc biệt, liên quan đến việc gây ngập lụt các máy nạn nhân với một lượng nhỏ các yêu cầu kết nối giả mạo.",
      "Tấn công DDoS (Distributed Denial of Service) là một loại tấn công DoS đặc biệt, liên quan đến việc gây ngập lụt các máy nạn nhân với một lượng rất lớn các yêu cầu kết nối giả mạo",
      "Không có ý nào đúng"
    ],
    "correct": 2,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_202",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 202,
    "question": "Các phần mềm độc hại không cần chương trình chủ, vật chủ để lây nhiễm",
    "options": [
      "Worm",
      "Rootkit",
      "Spyware",
      "Tất cả các ý trên"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Sâu máy tính (Worm) là phần mềm độc hại có khả năng tự nhân bản và lây lan độc lập qua mạng mà không cần ký sinh vào tệp/chương trình chủ. (Lưu ý: một số bản PDF cũ ghi nhầm Zombie; bản chuẩn là Worm)"
  },
  {
    "id": "q_203",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 203,
    "question": "Quy tắc đặt mật khẩu an toàn:",
    "options": [
      "Chọn mật khẩu đủ mạnh",
      "Định kỳ thay đổi mật khẩu",
      "Hạn chế trao đổi tên người dùng và mật khẩu trên kênh truyền không được mã hóa",
      "Tất cả các ý trên"
    ],
    "correct": 3,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_204",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 204,
    "question": "Các phần mềm độc hại cần chương trình chủ, vật thể (host) để ký sinh và lây nhiễm?",
    "options": [
      "Logic bomb ( Bom logic)",
      "Back door",
      "Trojan Horse",
      "Tất cả các ý trên"
    ],
    "correct": 3,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_205",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 205,
    "question": "Hãy cho biết 3 mục tiêu cơ bản của ATBMTT?",
    "options": [
      "Tính bí mật",
      "Tính toàn vẹn",
      "Tính sẵn dùng",
      "Tất cả các ý trên"
    ],
    "correct": 3,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_206",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 206,
    "question": "Tính chất cơ bản của hàm băm",
    "options": [
      "Tính một chiều",
      "Tính một chiều và Tính duy nhất",
      "Không có đáp án đúng",
      "Tính duy nhất"
    ],
    "correct": 1,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_207",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 207,
    "question": "Tấn công DoS có thể được chia thành:",
    "options": [
      "Tấn công logic",
      "Tấn công phi logic",
      "Tấn công gây ngập lụt",
      "Tấn công logic và Tấn công gât ngập lụt"
    ],
    "correct": 3,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_208",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 208,
    "question": "Ai có khả năng bị tấn công qua mạng nhiều nhất",
    "options": [
      "Người dùng internet tại nhà",
      "Các công ty",
      "Tất cả mọi người",
      "Học sinh"
    ],
    "correct": 2,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_209",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 209,
    "question": "Cho khóa \"KEYWORD\": Văn bản mã hóa là \"BQCX\". Văn bản gốc là gì theo thuật toán Playfair?",
    "options": [
      "MEAT",
      "MEET",
      "TEST",
      "HEAT"
    ],
    "correct": 1,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_210",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 210,
    "question": "Cho khóa \"KEYWORD\": Văn bản mã hóa là \" HELLO \". Văn bản gốc là gì theo thuật toán Playfair?",
    "options": [
      "GF IL LO",
      "GC IM QL",
      "GC IO KS",
      "GC IM KS"
    ],
    "correct": 3,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_211",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 211,
    "question": "[ Cho khóa \"SECRET\" và văn bản cần mã hóa \"MORNING\". Văn bản sau khi mã hóa bằng thuật toán Playfair sẽ là gì?",
    "options": [
      "NR BN HG",
      "MO RN IN G",
      "NX OZ RN",
      "MX RN JZ"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_212",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 212,
    "question": "Mật mã Viginere mã từng khối",
    "options": [
      "1 kí tự",
      "2 kí tự",
      "m kí tự",
      "26 kí tự"
    ],
    "correct": 2,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_213",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 213,
    "question": "Bản rõ tương ứng với bản mật mã “YGQ” sẽ như thế nào nếu mật mã Hill được sử dụng với từ khóa là “GYBNQKURP”?",
    "options": [
      "SECRET",
      "WORLD",
      "DOLLAR",
      "HELLO"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_214",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 214,
    "question": "Cho khóa \"PLAYFAIR\" và văn bản gốc \"HELLO\". Kết quả mã hóa đầu tiên theo thuật toán Playfair là gì?",
    "options": [
      "HE LX LO",
      "HO LX LO",
      "IL LO",
      "HI NX LO"
    ],
    "correct": 3,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_215",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 215,
    "question": "Các chương trình nào không phải chương trình diệt Virus?",
    "options": [
      "Norton AntilVirus",
      "Kaspersky",
      "Winrar",
      "BKAV"
    ],
    "correct": 2,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_216",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 216,
    "question": "Tại sao thuật toán RSA được coi là một hệ mã hoá khoá công khai?",
    "options": [
      "Vì trong thuật toán RSA chỉ có khóa công khai được dùng để mã hoá thông điệp",
      "Vì trong thuật toán RSA chỉ có khóa bí mật được dùng để giải mã thông điệp",
      "Vì trong thuật toán RSA có hai khóa khác nhau, một khóa để mã hoá và một khóa để giải mã",
      "Vì trong thuật toán RSA, việc mã hoá và giải mã đều được thực hiện bởi khóa công khai"
    ],
    "correct": 2,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_217",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 217,
    "question": "Cho bản rõ “sach” khóa k là “READ”. Khi mã hóa bản rõ với khóa k theo hệ mã Vigenere ta sẽ thu được bản mã nào sau đây?",
    "options": [
      "OPJF",
      "JECK",
      "JEKC",
      "GHKN Ceasra + Vigeneer"
    ],
    "correct": 1,
    "is_calc": true,
    "calc_type": "dang_2",
    "calc_hint": "Vigenère: C_i = (P_i + K_i) mod 26 | P_i = (C_i - K_i) mod 26. Tính chữ cái đầu tiên để chọn nhanh!",
    "explanation": "Áp dụng phép cộng/trừ Vigenère theo khóa lặp (A=0..Z=25) → kết quả: JECK.",
    "casio_solution": "⚡ Mẹo 3 giây (tính chữ đầu đối chiếu 4 đáp án):\n• Chữ 1 (S=18, K=R=17): bấm (18 + 17) [ALPHA][□/□] 26 [=] → R=9 ('J')\n• Chữ 2 (A=0, K=E=4): bấm (0 + 4) [ALPHA][□/□] 26 [=] → R=4 ('E')\n→ Chọn đáp án đúng là \"JECK\".",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu & trùng câu khác"
  },
  {
    "id": "q_218",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 218,
    "question": "Cho bản mã HJSYJW khoá k =5, hãy cho biết bản rõ:",
    "options": [
      "CENTER",
      "ANCOOK",
      "ANDAUBUOI",
      "TRUONGLON"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_219",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 219,
    "question": "Bảng Vigenere bao gồm _________",
    "options": [
      "26 hàng và 26 cột",
      "26 hàng và 1 cột",
      "1 hàng và 26 cột",
      "27 hàng và 27 cột"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_220",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 220,
    "question": "Mật mã Vigenere là một ví dụ về ______________",
    "options": [
      "Mật mã đơn ký tự",
      "Mật mã đa ký tự",
      "Mật mã chuyển vị",
      "Mật mã cộng (additive cipher)"
    ],
    "correct": 1,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_221",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 221,
    "question": "Văn bản được mã hóa sẽ là gì nếu chuỗi “SANFOUNDRY” được cung cấp làm đầu vào cho mã của mật mã vigenere với từ khóa là “HELLO”?",
    "options": [
      "UEWIIDKLL",
      "ZEYQCOCM",
      "ZEYQCBROCM",
      "ZEYQCBROCMJDH"
    ],
    "correct": 2,
    "is_calc": true,
    "calc_type": "dang_2",
    "calc_hint": "Vigenère: C_i = (P_i + K_i) mod 26 | P_i = (C_i - K_i) mod 26. Tính chữ cái đầu tiên để chọn nhanh!",
    "explanation": "Áp dụng phép cộng/trừ Vigenère theo khóa lặp (A=0..Z=25) → kết quả: ZEYQCBROCM.",
    "casio_solution": "⚡ Mẹo 3 giây (tính chữ đầu đối chiếu 4 đáp án):\n• Chữ 1 (S=18, K=H=7): bấm (18 + 7) [ALPHA][□/□] 26 [=] → R=25 ('Z')\n• Chữ 2 (A=0, K=E=4): bấm (0 + 4) [ALPHA][□/□] 26 [=] → R=4 ('E')\n→ Chọn đáp án đúng là \"ZEYQCBROCM\".",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu & trùng câu khác"
  },
  {
    "id": "q_222",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 222,
    "question": "Cho bản mã “ICVM” khóa k là “GO”: Khi giải mã bản mã với khóa k theo hệ mã Vigenere ta sẽ thu được bản rõ nào sau đây?",
    "options": [
      "page",
      "copy",
      "pase",
      "cont"
    ],
    "correct": 1,
    "is_calc": true,
    "calc_type": "dang_2",
    "calc_hint": "Vigenère: C_i = (P_i + K_i) mod 26 | P_i = (C_i - K_i) mod 26. Tính chữ cái đầu tiên để chọn nhanh!",
    "explanation": "Áp dụng phép cộng/trừ Vigenère theo khóa lặp (A=0..Z=25) → kết quả: copy.",
    "casio_solution": "⚡ Mẹo 3 giây (tính chữ đầu đối chiếu 4 đáp án):\n• Chữ 1 (I=8, K=G=6): bấm (8 - 6) [ALPHA][□/□] 26 [=] → R=2 ('C')\n• Chữ 2 (C=2, K=O=14): bấm (2 - 14) [ALPHA][□/□] 26 [=] → R=-12 → -12+26 = 14 ('O')\n→ Chọn đáp án đúng là \"copy\".",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu & trùng câu khác"
  },
  {
    "id": "q_223",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 223,
    "question": "Cho bản mã “PMGQ” khóa k là “AM”: Khi giải mã bản mã với khóa k theo hệ mã Vigenere ta sẽ thu được bản rõ nào sau đây?",
    "options": [
      "sage",
      "seft",
      "stef",
      "page"
    ],
    "correct": 3,
    "is_calc": true,
    "calc_type": "dang_2",
    "calc_hint": "Vigenère: C_i = (P_i + K_i) mod 26 | P_i = (C_i - K_i) mod 26. Tính chữ cái đầu tiên để chọn nhanh!",
    "explanation": "Áp dụng phép cộng/trừ Vigenère theo khóa lặp (A=0..Z=25) → kết quả: page.",
    "casio_solution": "⚡ Mẹo 3 giây (tính chữ đầu đối chiếu 4 đáp án):\n• Chữ 1 (P=15, K=A=0): bấm (15 - 0) [ALPHA][□/□] 26 [=] → R=15 ('P')\n• Chữ 2 (M=12, K=M=12): bấm (12 - 12) [ALPHA][□/□] 26 [=] → R=0 ('A')\n→ Chọn đáp án đúng là \"page\".",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu & trùng câu khác"
  },
  {
    "id": "q_224",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 224,
    "question": "Cho bản rõ “viet” khóa k là “USE”: Khi mã hóa bản rõ với khóa k theo hệ mã Vigenere ta sẽ thu được bản mã nào sau đây?",
    "options": [
      "viet",
      "pain",
      "page",
      "pail"
    ],
    "correct": 1,
    "is_calc": true,
    "calc_type": "dang_2",
    "calc_hint": "Vigenère: C_i = (P_i + K_i) mod 26 | P_i = (C_i - K_i) mod 26. Tính chữ cái đầu tiên để chọn nhanh!",
    "explanation": "Áp dụng phép cộng/trừ Vigenère theo khóa lặp (A=0..Z=25) → kết quả: pain.",
    "casio_solution": "⚡ Mẹo 3 giây (tính chữ đầu đối chiếu 4 đáp án):\n• Chữ 1 (V=21, K=U=20): bấm (21 + 20) [ALPHA][□/□] 26 [=] → R=15 ('P')\n• Chữ 2 (I=8, K=S=18): bấm (8 + 18) [ALPHA][□/□] 26 [=] → R=0 ('A')\n→ Chọn đáp án đúng là \"pain\".",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu & trùng câu khác"
  },
  {
    "id": "q_225",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 225,
    "question": "Cho bản rõ “hoa” khóa k là “BYE”: Khi mã hóa bản rõ với khóa k theo hệ mã Vigenere ta sẽ thu được bản mã nào sau đây?",
    "options": [
      "IMJ",
      "IKD",
      "IOK",
      "IME"
    ],
    "correct": 3,
    "is_calc": true,
    "calc_type": "dang_2",
    "calc_hint": "Vigenère: C_i = (P_i + K_i) mod 26 | P_i = (C_i - K_i) mod 26. Tính chữ cái đầu tiên để chọn nhanh!",
    "explanation": "Áp dụng phép cộng/trừ Vigenère theo khóa lặp (A=0..Z=25) → kết quả: IME.",
    "casio_solution": "⚡ Mẹo 3 giây (tính chữ đầu đối chiếu 4 đáp án):\n• Chữ 1 (H=7, K=B=1): bấm (7 + 1) [ALPHA][□/□] 26 [=] → R=8 ('I')\n• Chữ 2 (O=14, K=Y=24): bấm (14 + 24) [ALPHA][□/□] 26 [=] → R=12 ('M')\n→ Chọn đáp án đúng là \"IME\".",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu & trùng câu khác"
  },
  {
    "id": "q_226",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 226,
    "question": "Cho bản rõ “hill” khóa k là “LEO”: Khi mã hóa bản rõ với khóa k theo hệ mã Vigenere ta sẽ thu được bản mã nào sau đây?",
    "options": [
      "SMZE",
      "SGHW",
      "SMGH",
      "SMZW"
    ],
    "correct": 3,
    "is_calc": true,
    "calc_type": "dang_2",
    "calc_hint": "Vigenère: C_i = (P_i + K_i) mod 26 | P_i = (C_i - K_i) mod 26. Tính chữ cái đầu tiên để chọn nhanh!",
    "explanation": "Áp dụng phép cộng/trừ Vigenère theo khóa lặp (A=0..Z=25) → kết quả: SMZW.",
    "casio_solution": "⚡ Mẹo 3 giây (tính chữ đầu đối chiếu 4 đáp án):\n• Chữ 1 (H=7, K=L=11): bấm (7 + 11) [ALPHA][□/□] 26 [=] → R=18 ('S')\n• Chữ 2 (I=8, K=E=4): bấm (8 + 4) [ALPHA][□/□] 26 [=] → R=12 ('M')\n→ Chọn đáp án đúng là \"SMZW\".",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu na ná"
  },
  {
    "id": "q_227",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 227,
    "question": "Cho bản rõ “nhai” khóa k là “HOA”: Khi mã hóa bản rõ với khóa k theo hệ mã Vigenere ta sẽ thu được bản mã nào sau đây?",
    "options": [
      "UVAP",
      "UVAK",
      "UVBP",
      "UVAL"
    ],
    "correct": 0,
    "is_calc": true,
    "calc_type": "dang_2",
    "calc_hint": "Vigenère: C_i = (P_i + K_i) mod 26 | P_i = (C_i - K_i) mod 26. Tính chữ cái đầu tiên để chọn nhanh!",
    "explanation": "Áp dụng phép cộng/trừ Vigenère theo khóa lặp (A=0..Z=25) → kết quả: UVAP.",
    "casio_solution": "⚡ Mẹo 3 giây (tính chữ đầu đối chiếu 4 đáp án):\n• Chữ 1 (N=13, K=H=7): bấm (13 + 7) [ALPHA][□/□] 26 [=] → R=20 ('U')\n• Chữ 2 (H=7, K=O=14): bấm (7 + 14) [ALPHA][□/□] 26 [=] → R=21 ('V')\n→ Chọn đáp án đúng là \"UVAP\".",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu & trùng câu khác"
  },
  {
    "id": "q_228",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 228,
    "question": "Cho bản mã “RXVA” khóa k là “KP”: Khi giải mã bản mã với khóa k theo hệ mã Vigenere ta sẽ thu được bản rõ nào sau đây?",
    "options": [
      "bill",
      "sice",
      "viet",
      "hill"
    ],
    "correct": 3,
    "is_calc": true,
    "calc_type": "dang_2",
    "calc_hint": "Vigenère: C_i = (P_i + K_i) mod 26 | P_i = (C_i - K_i) mod 26. Tính chữ cái đầu tiên để chọn nhanh!",
    "explanation": "Áp dụng phép cộng/trừ Vigenère theo khóa lặp (A=0..Z=25) → kết quả: hill.",
    "casio_solution": "⚡ Mẹo 3 giây (tính chữ đầu đối chiếu 4 đáp án):\n• Chữ 1 (R=17, K=K=10): bấm (17 - 10) [ALPHA][□/□] 26 [=] → R=7 ('H')\n• Chữ 2 (X=23, K=P=15): bấm (23 - 15) [ALPHA][□/□] 26 [=] → R=8 ('I')\n→ Chọn đáp án đúng là \"hill\".",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu & trùng câu khác"
  },
  {
    "id": "q_229",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 229,
    "question": "Cho bản mã “JZOP” khóa k là \"CL\": Khi giải mã bản mã với khóa k theo hệ mã Vigenere ta sẽ thu được bản rõ nào sau đây?",
    "options": [
      "move",
      "home",
      "mail",
      "name"
    ],
    "correct": 1,
    "is_calc": true,
    "calc_type": "dang_2",
    "calc_hint": "Vigenère: C_i = (P_i + K_i) mod 26 | P_i = (C_i - K_i) mod 26. Tính chữ cái đầu tiên để chọn nhanh!",
    "explanation": "Áp dụng phép cộng/trừ Vigenère theo khóa lặp (A=0..Z=25) → kết quả: home.",
    "casio_solution": "⚡ Mẹo 3 giây (tính chữ đầu đối chiếu 4 đáp án):\n• Chữ 1 (J=9, K=C=2): bấm (9 - 2) [ALPHA][□/□] 26 [=] → R=7 ('H')\n• Chữ 2 (Z=25, K=L=11): bấm (25 - 11) [ALPHA][□/□] 26 [=] → R=14 ('O')\n→ Chọn đáp án đúng là \"home\".",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu & trùng câu khác"
  },
  {
    "id": "q_230",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 230,
    "question": "Cho bản mã “AGTA” khóa k là “AM”: Khi giải mã bản mã với khóa k theo hệ mã Vigenere ta sẽ thu được bản rõ nào sau đây?",
    "options": [
      "into",
      "atin",
      "auto",
      "tobe"
    ],
    "correct": 2,
    "is_calc": true,
    "calc_type": "dang_2",
    "calc_hint": "Vigenère: C_i = (P_i + K_i) mod 26 | P_i = (C_i - K_i) mod 26. Tính chữ cái đầu tiên để chọn nhanh!",
    "explanation": "Áp dụng phép cộng/trừ Vigenère theo khóa lặp (A=0..Z=25) → kết quả: auto.",
    "casio_solution": "⚡ Mẹo 3 giây (tính chữ đầu đối chiếu 4 đáp án):\n• Chữ 1 (A=0, K=A=0): bấm (0 - 0) [ALPHA][□/□] 26 [=] → R=0 ('A')\n• Chữ 2 (G=6, K=M=12): bấm (6 - 12) [ALPHA][□/□] 26 [=] → R=-6 → -6+26 = 20 ('U')\n→ Chọn đáp án đúng là \"auto\".",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu na ná"
  },
  {
    "id": "q_231",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 231,
    "question": "Cho bản mã “OEUH” khóa k là “HE”: Khi giải mã bản mã với khóa k theo hệ mã Vigenere ta sẽ thu được bản rõ nào sau đây?",
    "options": [
      "hend",
      "band",
      "hand",
      "name"
    ],
    "correct": 2,
    "is_calc": true,
    "calc_type": "dang_2",
    "calc_hint": "Vigenère: C_i = (P_i + K_i) mod 26 | P_i = (C_i - K_i) mod 26. Tính chữ cái đầu tiên để chọn nhanh!",
    "explanation": "Áp dụng phép cộng/trừ Vigenère theo khóa lặp (A=0..Z=25) → kết quả: hand.",
    "casio_solution": "⚡ Mẹo 3 giây (tính chữ đầu đối chiếu 4 đáp án):\n• Chữ 1 (O=14, K=H=7): bấm (14 - 7) [ALPHA][□/□] 26 [=] → R=7 ('H')\n• Chữ 2 (E=4, K=E=4): bấm (4 - 4) [ALPHA][□/□] 26 [=] → R=0 ('A')\n→ Chọn đáp án đúng là \"hand\".",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu & trùng câu khác"
  },
  {
    "id": "q_232",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 232,
    "question": "Văn bản rõ tương ứng với văn bản mật mã “PROTO” sẽ như thế nào nếu mật mã vigenere được sử dụng với từ khóa là “HELLO”?",
    "options": [
      "SANFOUNDRY",
      "WORLD",
      "INDIA",
      "AMERICA"
    ],
    "correct": 2,
    "is_calc": true,
    "calc_type": "dang_2",
    "calc_hint": "Vigenère: C_i = (P_i + K_i) mod 26 | P_i = (C_i - K_i) mod 26. Tính chữ cái đầu tiên để chọn nhanh!",
    "explanation": "Áp dụng phép cộng/trừ Vigenère theo khóa lặp (A=0..Z=25) → kết quả: INDIA.",
    "casio_solution": "⚡ Mẹo 3 giây (tính chữ đầu đối chiếu 4 đáp án):\n• Chữ 1 (P=15, K=H=7): bấm (15 + 7) [ALPHA][□/□] 26 [=] → R=22 ('W')\n• Chữ 2 (R=17, K=E=4): bấm (17 + 4) [ALPHA][□/□] 26 [=] → R=21 ('V')\n→ Chọn đáp án đúng là \"INDIA\".",
    "calc_memorable": false,
    "calc_memorable_note": "Đáp án trùng với câu khác"
  },
  {
    "id": "q_233",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 233,
    "question": "Cho bản rõ Hill khoá KP, bản mã thu được là:",
    "options": [
      "RXVA",
      "PLOA",
      "XVA",
      "RXAV"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_234",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 234,
    "question": "Cho bản rõ PAGE khoá AM, bản mã thu được là:",
    "options": [
      "PMGQ",
      "PMGI",
      "UYGQ",
      "TMGQ"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_235",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 235,
    "question": "Cho bản rõ COPY khoá GO, bản mã thu được là:",
    "options": [
      "ICVM",
      "CIVM",
      "VMIC",
      "VMCI"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Đáp án chuẩn từ tài liệu Nhập môn An toàn bảo mật thông tin."
  },
  {
    "id": "q_236",
    "source": "Tài liệu 1 & 2 (Đã chuẩn hóa)",
    "num": 236,
    "question": "Người A và người B dùng sơ đồ ký và sơ đồ mã hóa RSA, thực hiện theo quy trình mã trước ký sau. Người A có khóa (p, q, e) = (17, 3, 5); Người B có khóa (p, q, e) = (11, 5, 13). A mã bản tin m = 10 gửi cho B. Hỏi A sử dụng khóa nào để mã?",
    "options": [
      "(5, 51)",
      "(13, 55)",
      "52",
      "55"
    ],
    "correct": 1,
    "is_calc": true,
    "calc_type": "dang_6",
    "calc_hint": "Mã hóa gửi cho B → dùng khóa công khai (e_B, n_B) của người nhận B.",
    "explanation": "Người B có p = 11, q = 5 ⇒ n_B = 55, e_B = 13. Do đó A dùng khóa công khai (13, 55) của B để mã hóa.",
    "casio_solution": "⚡ Mẹo 2 giây + Casio:\n• MÃ HÓA gửi cho B → Dùng KHÓA CÔNG KHAI (e_B, n_B) của NGƯỜI NHẬN B.\n• Bấm Casio: 11 × 5 [=] → n_B = 55; ghép với e_B = 13 ⇒ Chọn (13, 55)!",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu & trùng câu khác"
  },
  {
    "id": "q_237",
    "source": "Tài liệu 1 & 2 (Đã chuẩn hóa)",
    "num": 237,
    "question": "Cho bản rõ x = 20, khóa công khai n = 161, e = 35. Khi mã hóa bản rõ x với khóa trên theo hệ mã RSA ta sẽ thu được bản mã nào sau đây?",
    "options": [
      "13",
      "16",
      "83",
      "186"
    ],
    "correct": 2,
    "is_calc": true,
    "calc_type": "dang_5",
    "calc_hint": "y = 20^35 mod 161. Tách 35 = 32 + 2 + 1 rồi bình phương lặp mod 161.",
    "explanation": "20^2 ≡ 78, 20^4 ≡ 127, 20^8 ≡ 29, 20^16 ≡ 36, 20^32 ≡ 8 (mod 161) ⇒ 8 × 78 × 20 mod 161 = 83.",
    "casio_solution": "⚡ Mã hóa RSA: y = 20^35 mod 161:\n• Tính 20^2 mod 161: bấm 20 [x²] [ALPHA][□/□] 161 [=] → R = 78\n• Tính 20^4 mod 161: bấm 78 [x²] [ALPHA][□/□] 161 [=] → R = 127\n• Tính 20^8 mod 161: bấm 127 [x²] [ALPHA][□/□] 161 [=] → R = 29\n• Tính 20^16 mod 161: bấm 29 [x²] [ALPHA][□/□] 161 [=] → R = 36\n• Tính 20^32 mod 161: bấm 36 [x²] [ALPHA][□/□] 161 [=] → R = 8\n• Gộp 35 = 32+2+1: bấm (8 × 78 × 20) [ALPHA][□/□] 161 [=] → R = 83\n→ Kết quả bản mã y = 83.",
    "calc_memorable": true,
    "calc_memorable_note": "Không nhiễu • Đáp án duy nhất"
  },
  {
    "id": "q_238",
    "source": "Tài liệu 1 & 2 (Đã chuẩn hóa)",
    "num": 238,
    "question": "Cho bản rõ x = 22, khóa công khai n = 265, e = 11. Khi mã hóa bản rõ x với khóa trên theo hệ mã RSA ta sẽ thu được bản mã nào sau đây?",
    "options": [
      "22",
      "28",
      "138",
      "238"
    ],
    "correct": 3,
    "is_calc": true,
    "calc_type": "dang_5",
    "calc_hint": "y = 22^11 mod 265. Tách 11 = 8 + 2 + 1 rồi bình phương lặp mod 265.",
    "explanation": "22^2 mod 265 = 219; 22^4 mod 265 = 261; 22^8 mod 265 = 16 ⇒ 16 × 219 × 22 mod 265 = 238.",
    "casio_solution": "⚡ Mã hóa RSA: y = 22^11 mod 265:\n• Tính 22^2 mod 265: bấm 22 [x²] [ALPHA][□/□] 265 [=] → R = 219\n• Tính 22^4 mod 265: bấm 219 [x²] [ALPHA][□/□] 265 [=] → R = 261\n• Tính 22^8 mod 265: bấm 261 [x²] [ALPHA][□/□] 265 [=] → R = 16\n• Gộp 11 = 8+2+1: bấm (16 × 219 × 22) [ALPHA][□/□] 265 [=] → R = 238\n→ Kết quả bản mã y = 238.",
    "calc_memorable": true,
    "calc_memorable_note": "Không nhiễu • Đáp án duy nhất"
  },
  {
    "id": "q_239",
    "source": "Tài liệu 1 & 2 (Đã chuẩn hóa)",
    "num": 239,
    "question": "Cho bản mã \"EC\", khóa k là ma trận [[8, 3], [7, 3]]. Khi giải mã bản mã với khóa k theo hệ mã Hill (y = k·x mod 26) ta thu được bản rõ nào sau đây?",
    "options": [
      "cw",
      "ko",
      "yn",
      "om"
    ],
    "correct": 0,
    "is_calc": true,
    "calc_type": "dang_3",
    "calc_hint": "Thử đáp án \"cw\" (2, 22): (8×2 + 3×22) mod 26 = 82 mod 26 = 4 (E); (7×2 + 3×22) mod 26 = 80 mod 26 = 2 (C).",
    "explanation": "K × (c, w)^T mod 26 = (E, C)^T nên bản rõ là \"cw\".",
    "casio_solution": "⚡ Mẹo 5 giây thay ngược đáp án (KHÔNG cần tìm ma trận nghịch đảo K⁻¹):\n• Thử đáp án \"cw\" (C=2, W=22) vào dòng 1 ma trận K:\n• Bấm: (8×2 + 3×22) [ALPHA][□/□] 26 [=] → Q=3, R=4 ('E')\n• Khớp đúng chữ cái đầu 'E' của bản mã \"EC\" ⇒ Chọn \"cw\"!",
    "calc_memorable": false,
    "calc_memorable_note": "Đáp án trùng với câu khác"
  },
  {
    "id": "q_240",
    "source": "Tài liệu 1 & 2 (Đã chuẩn hóa)",
    "num": 240,
    "question": "Cho bản mã \"SW\", khóa k là ma trận [[7, 2], [3, 3]]. Khi giải mã bản mã với khóa k theo hệ mã Hill (y = k·x mod 26) ta thu được bản rõ nào sau đây?",
    "options": [
      "ma",
      "mu",
      "mi",
      "sy"
    ],
    "correct": 3,
    "is_calc": true,
    "calc_type": "dang_3",
    "calc_hint": "Thử đáp án \"sy\" (18, 24): (7×18 + 2×24) mod 26 = 174 mod 26 = 18 (S); (3×18 + 3×24) mod 26 = 126 mod 26 = 22 (W).",
    "explanation": "K × (s, y)^T mod 26 = (S, W)^T nên bản rõ là \"sy\".",
    "casio_solution": "⚡ Mẹo 5 giây thay ngược đáp án (KHÔNG cần tìm ma trận nghịch đảo K⁻¹):\n• Thử đáp án \"sy\" (S=18, Y=24) vào dòng 1 ma trận K:\n• Bấm: (7×18 + 2×24) [ALPHA][□/□] 26 [=] → Q=6, R=18 ('S')\n• Khớp đúng chữ cái đầu 'S' của bản mã \"SW\" ⇒ Chọn \"sy\"!",
    "calc_memorable": false,
    "calc_memorable_note": "Đáp án trùng với câu khác"
  },
  {
    "id": "q_241",
    "source": "Tài liệu 1 & 2 (Đã chuẩn hóa)",
    "num": 241,
    "question": "Cho bản mã \"HJSYJW\", khóa k = 5. Giải mã bản mã trên theo hệ mã dịch chuyển (Caesar) thu được bản rõ nào?",
    "options": [
      "Senter",
      "Cente",
      "Enter",
      "Center"
    ],
    "correct": 3,
    "is_calc": true,
    "calc_type": "dang_1",
    "calc_hint": "P_1 = (H(7) - 5) mod 26 = 2 (C) → bắt đầu bằng chữ C.",
    "explanation": "Dịch ngược mỗi chữ cái 5 vị trí: H→C, J→E, S→N, Y→T, J→E, W→R ⇒ \"Center\".",
    "casio_solution": "⚡ Mẹo 3 giây (chỉ cần tính chữ cái đầu 'H' = 7):\n• Bấm: (7 - 5) [ALPHA][□/□] 26 [=] → Q=0, R=2\n• Tra bảng: 2 = 'C' → Đáp án bắt đầu bằng 'C' ⇒ Center.",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu na ná"
  },
  {
    "id": "q_242",
    "source": "Tài liệu 1 & 2 (Đã chuẩn hóa)",
    "num": 242,
    "question": "Cho khóa \"PLAYFAIR\" và văn bản gốc \"HELLO\". Kết quả chia cặp ban đầu theo thuật toán Playfair là gì?",
    "options": [
      "HE LX LO",
      "HO LX LO",
      "HE LL O",
      "HI NX LO"
    ],
    "correct": 0,
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null,
    "explanation": "Trong Playfair, cặp hai chữ giống nhau LL phải chèn X vào giữa thành HE LX LO."
  },
  {
    "id": "q_243",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 243,
    "question": "Chức năng chính của Virus:",
    "options": [
      "Lây nhiễm và sinh sản",
      "Sống ký sinh và lây nhiễm",
      "Tự phát triển độc lập và lây nhiễm",
      "Sống ký sinh và sinh sản"
    ],
    "correct": 1,
    "explanation": "Đáp án đúng theo bộ đề chuẩn Nhập môn ATTT là: Sống ký sinh và lây nhiễm.",
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null
  },
  {
    "id": "q_244",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 244,
    "question": "Thám mã là gì?",
    "options": [
      "Quá trình tấn công hệ mật mã để tìm bản rõ và khóa bí mật",
      "Quá trình biến đổi thông tin từ dạng đọc được sang dạng không đọc được",
      "Quá trình biến đổi thông tin từ dạng không đọc được sang dạng đọc được.",
      "Giấu thông tin để không nhìn thấy"
    ],
    "correct": 0,
    "explanation": "Đáp án đúng theo bộ đề chuẩn Nhập môn ATTT là: Quá trình tấn công hệ mật mã để tìm bản rõ và khóa bí mật.",
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null
  },
  {
    "id": "q_245",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 245,
    "question": "Điều nào trong số này không phải là tấn công tiêu đề HTTP?",
    "options": [
      "Accept-Language",
      "Referer",
      "Response splitting",
      "Content-length"
    ],
    "correct": 3,
    "explanation": "Đáp án đúng theo bộ đề chuẩn Nhập môn ATTT là: Content-length.",
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null
  },
  {
    "id": "q_246",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 246,
    "question": "Điều nào trong số này KHÔNG phải là tấn công dos?",
    "options": [
      "SYN flood",
      "Ping flood",
      "Smurf",
      "push flood"
    ],
    "correct": 3,
    "explanation": "Đáp án đúng theo bộ đề chuẩn Nhập môn ATTT là: push flood.",
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null
  },
  {
    "id": "q_247",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 247,
    "question": "Tấn công phát lại",
    "options": [
      "Được coi là một loại tấn công dos",
      "Tạo bản sao truyền để sử dụng sau này",
      "Có thể được ngăn chặn bằng cách vá trình duyệt web",
      "Replay các cuộc tấn công hơn và hơn để lũ máy chủ"
    ],
    "correct": 1,
    "explanation": "Đáp án đúng theo bộ đề chuẩn Nhập môn ATTT là: Tạo bản sao truyền để sử dụng sau này.",
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null
  },
  {
    "id": "q_248",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 248,
    "question": "Plug-in trình duyệt.",
    "options": [
      "Chỉ hoạt động trên máy chủ web",
      "Có thể được nhúng bên trong trang web nhưng không thể thêm tiện ích",
      "Có chức năng bổ sung cho toàn bộ trình duyệt",
      "Đã được thay thế bằng tiện ích mở rộng của trình duyệt"
    ],
    "correct": 1,
    "explanation": "Đáp án đúng theo bộ đề chuẩn Nhập môn ATTT là: Có thể được nhúng bên trong trang web nhưng không thể thêm tiện ích.",
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null
  },
  {
    "id": "q_249",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 249,
    "question": "Loại tấn công nào được thực hiện bởi kẻ tấn công lợi dụng sự xâm nhập và truy cập trái phép được xây dựng thông qua ba hệ thống thành công mà tất cả đều tin tưởng lẫn nhau?",
    "options": [
      "privilege rights",
      "heap spray",
      "transitive",
      "vertical escalation"
    ],
    "correct": 2,
    "explanation": "Đáp án đúng theo bộ đề chuẩn Nhập môn ATTT là: transitive.",
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null
  },
  {
    "id": "q_250",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 250,
    "question": "Kỹ thuật tấn công phổ biến trên Web là",
    "options": [
      "Chiếm hữu phiên làm việc.",
      "Tràn bộ đệm.",
      "Từ chối dịch vụ (DoS)",
      "Chèn câu truy vấn SQL"
    ],
    "correct": 2,
    "explanation": "Đáp án đúng theo bộ đề chuẩn Nhập môn ATTT là: Từ chối dịch vụ (DoS).",
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null
  },
  {
    "id": "q_251",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 251,
    "question": "Thuật toán mã hóa bất đối xứng nào sử dụng số nguyên tố?",
    "options": [
      "EFS",
      "quantum computing",
      "ECC",
      "RSA"
    ],
    "correct": 3,
    "explanation": "Đáp án đúng theo bộ đề chuẩn Nhập môn ATTT là: RSA.",
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null
  },
  {
    "id": "q_252",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 252,
    "question": "Thuật toán mã hóa bất đối xứng nào an toàn nhất?",
    "options": [
      "SHA-2",
      "BTC-2",
      "RSA",
      "ME-14"
    ],
    "correct": 2,
    "explanation": "Đáp án đúng theo bộ đề chuẩn Nhập môn ATTT là: RSA.",
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null
  },
  {
    "id": "q_253",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 253,
    "question": "Tiêu chuẩn mật mã khóa công khai (PKCS).",
    "options": [
      "Được chấp nhận rộng rãi trong ngành",
      "Chỉ được sử dụng để tạo khóa công khai",
      "Xác định các thuật toán băm được tạo ra như thế nào",
      "Đã được thay thế bởi PKI"
    ],
    "correct": 0,
    "explanation": "Đáp án đúng theo bộ đề chuẩn Nhập môn ATTT là: Được chấp nhận rộng rãi trong ngành.",
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null
  },
  {
    "id": "q_254",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 254,
    "question": "Điều nào trong số này KHÔNG phải là nơi khóa có thể được lưu trữ?",
    "options": [
      "Trong tokens",
      "Trong digests",
      "Trên hệ thống của người dùng cục bộ",
      "Nhúng trong chứng chỉ kỹ thuật số"
    ],
    "correct": 1,
    "explanation": "Đáp án đúng theo bộ đề chuẩn Nhập môn ATTT là: Trong digests.",
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null
  },
  {
    "id": "q_255",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 255,
    "question": "Trong bản mã nào sau đây, văn bản rõ và văn bản được mã hóa không có cùng một số chữ cái?",
    "options": [
      "Mật mã affine",
      "Mật mã vigenere",
      "Mật mã cột",
      "Mật mã cộng"
    ],
    "correct": 1,
    "explanation": "Đáp án đúng theo bộ đề chuẩn Nhập môn ATTT là: Mật mã vigenere.",
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null
  },
  {
    "id": "q_256",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 256,
    "question": "Cho bản rõ “ha” khóa k là:\n[ 11 8 ]\n[ 3 7 ]\nKhi mã hóa bản rõ với khóa k theo hệ mã hill ta sẽ thu được bản mã nào sau đây? Biết hàm mã là y=kx",
    "options": [
      "ZV",
      "ZX",
      "ZH",
      "ZB"
    ],
    "correct": 0,
    "explanation": "Áp dụng phép nhân ma trận Hill Y = K × X (mod 26). Kết quả: ZV.",
    "is_calc": true,
    "calc_type": "dang_3",
    "calc_hint": "Đổi chữ sang số (A=0..Z=25), nhân dòng đầu ma trận K rồi bấm Casio: ALPHA + ⌷/⌷ (÷R) 26 để kiểm tra nhanh chữ cái đầu tiên của 4 đáp án!",
    "casio_solution": "⚡ Tính nhanh dòng 1 (và dòng 2) ma trận K (đổi chữ: H=7, A=0):\n• Chữ 1: bấm (11×7 + 8×0) [ALPHA][□/□] 26 [=] → Q=2, R=25 ('Z')\n• Chữ 2: bấm (3×7 + 7×0) [ALPHA][□/□] 26 [=] → Q=0, R=21 ('V')\n→ Đối chiếu 4 đáp án ⇒ Chọn \"ZV\".",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu na ná"
  },
  {
    "id": "q_257",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 257,
    "question": "Cho bản rõ “bu” khóa k là:\n[ 7 9 ]\n[ 2 3 ]\nKhi mã hóa bản rõ với khóa k theo hệ mã hill ta sẽ thu được bản mã nào sau đây? Biết hàm mã là y=kx",
    "options": [
      "VF",
      "VG",
      "VH",
      "FK"
    ],
    "correct": 3,
    "explanation": "Áp dụng phép nhân ma trận Hill Y = K × X (mod 26). Kết quả: FK.",
    "is_calc": true,
    "calc_type": "dang_3",
    "calc_hint": "Đổi chữ sang số (A=0..Z=25), nhân dòng đầu ma trận K rồi bấm Casio: ALPHA + ⌷/⌷ (÷R) 26 để kiểm tra nhanh chữ cái đầu tiên của 4 đáp án!",
    "casio_solution": "⚡ Tính nhanh dòng 1 (và dòng 2) ma trận K (đổi chữ: B=1, U=20):\n• Chữ 1: bấm (7×1 + 9×20) [ALPHA][□/□] 26 [=] → Q=7, R=5 ('F')\n• Chữ 2: bấm (2×1 + 3×20) [ALPHA][□/□] 26 [=] → Q=2, R=10 ('K')\n→ Đối chiếu 4 đáp án ⇒ Chọn \"FK\".",
    "calc_memorable": true,
    "calc_memorable_note": "Không nhiễu • Đáp án duy nhất"
  },
  {
    "id": "q_258",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 258,
    "question": "Cho bản rõ “so” khóa k là:\n[ 7 2 ]\n[ 3 3 ]\nKhi mã hóa bản rõ với khóa k theo hệ mã hill ta sẽ thu được bản mã nào sau đây? Biết hàm mã y=kx",
    "options": [
      "MA",
      "YS",
      "MD",
      "MK"
    ],
    "correct": 1,
    "explanation": "Áp dụng phép nhân ma trận Hill Y = K × X (mod 26). Kết quả: YS.",
    "is_calc": true,
    "calc_type": "dang_3",
    "calc_hint": "Đổi chữ sang số (A=0..Z=25), nhân dòng đầu ma trận K rồi bấm Casio: ALPHA + ⌷/⌷ (÷R) 26 để kiểm tra nhanh chữ cái đầu tiên của 4 đáp án!",
    "casio_solution": "⚡ Tính nhanh dòng 1 (và dòng 2) ma trận K (đổi chữ: S=18, O=14):\n• Chữ 1: bấm (7×18 + 2×14) [ALPHA][□/□] 26 [=] → Q=5, R=24 ('Y')\n• Chữ 2: bấm (3×18 + 3×14) [ALPHA][□/□] 26 [=] → Q=3, R=18 ('S')\n→ Đối chiếu 4 đáp án ⇒ Chọn \"YS\".",
    "calc_memorable": true,
    "calc_memorable_note": "Không nhiễu • Đáp án duy nhất"
  },
  {
    "id": "q_259",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 259,
    "question": "Cho bản rõ “ve” khóa k là:\n[ 7 1 ]\n[ 2 1 ]\nKhi mã hóa bản rõ với khóa k theo hệ mã hill ta sẽ thu được bản mã nào sau đây? Biết hàm mã : y=kx",
    "options": [
      "ZA",
      "ZE",
      "ZD",
      "VU"
    ],
    "correct": 3,
    "explanation": "Áp dụng phép nhân ma trận Hill Y = K × X (mod 26). Kết quả: VU.",
    "is_calc": true,
    "calc_type": "dang_3",
    "calc_hint": "Đổi chữ sang số (A=0..Z=25), nhân dòng đầu ma trận K rồi bấm Casio: ALPHA + ⌷/⌷ (÷R) 26 để kiểm tra nhanh chữ cái đầu tiên của 4 đáp án!",
    "casio_solution": "⚡ Tính nhanh dòng 1 (và dòng 2) ma trận K (đổi chữ: V=21, E=4):\n• Chữ 1: bấm (7×21 + 1×4) [ALPHA][□/□] 26 [=] → Q=5, R=21 ('V')\n• Chữ 2: bấm (2×21 + 1×4) [ALPHA][□/□] 26 [=] → Q=1, R=20 ('U')\n→ Đối chiếu 4 đáp án ⇒ Chọn \"VU\".",
    "calc_memorable": true,
    "calc_memorable_note": "Không nhiễu • Đáp án duy nhất"
  },
  {
    "id": "q_260",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 260,
    "question": "Cho bản rõ “ry” khóa k là:\n[ 7 1 ]\n[ 2 1 ]\nKhi mã hóa bản rõ với khóa k theo hệ mã hill ta sẽ thu được bản mã nào sau đây? Biết hàm mã: y=kx",
    "options": [
      "LK",
      "NG",
      "LO",
      "LI"
    ],
    "correct": 1,
    "explanation": "Áp dụng phép nhân ma trận Hill Y = K × X (mod 26). Kết quả: NG.",
    "is_calc": true,
    "calc_type": "dang_3",
    "calc_hint": "Đổi chữ sang số (A=0..Z=25), nhân dòng đầu ma trận K rồi bấm Casio: ALPHA + ⌷/⌷ (÷R) 26 để kiểm tra nhanh chữ cái đầu tiên của 4 đáp án!",
    "casio_solution": "⚡ Tính nhanh dòng 1 (và dòng 2) ma trận K (đổi chữ: R=17, Y=24):\n• Chữ 1: bấm (7×17 + 1×24) [ALPHA][□/□] 26 [=] → Q=5, R=13 ('N')\n• Chữ 2: bấm (2×17 + 1×24) [ALPHA][□/□] 26 [=] → Q=2, R=6 ('G')\n→ Đối chiếu 4 đáp án ⇒ Chọn \"NG\".",
    "calc_memorable": true,
    "calc_memorable_note": "Không nhiễu • Đáp án duy nhất"
  },
  {
    "id": "q_261",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 261,
    "question": "Cho bản rõ “le” khóa k là:\n[ 6 5 ]\n[ 1 2 ]\nKhi mã hóa bản rõ với khóa k theo hệ mã hill ta sẽ thu được bản mã nào sau đây? Biết hàm mã y=kx",
    "options": [
      "IT",
      "SH",
      "SK",
      "SL"
    ],
    "correct": 0,
    "explanation": "Áp dụng phép nhân ma trận Hill Y = K × X (mod 26). Kết quả: IT.",
    "is_calc": true,
    "calc_type": "dang_3",
    "calc_hint": "Đổi chữ sang số (A=0..Z=25), nhân dòng đầu ma trận K rồi bấm Casio: ALPHA + ⌷/⌷ (÷R) 26 để kiểm tra nhanh chữ cái đầu tiên của 4 đáp án!",
    "casio_solution": "⚡ Tính nhanh dòng 1 (và dòng 2) ma trận K (đổi chữ: L=11, E=4):\n• Chữ 1: bấm (6×11 + 5×4) [ALPHA][□/□] 26 [=] → Q=3, R=8 ('I')\n• Chữ 2: bấm (1×11 + 2×4) [ALPHA][□/□] 26 [=] → Q=0, R=19 ('T')\n→ Đối chiếu 4 đáp án ⇒ Chọn \"IT\".",
    "calc_memorable": true,
    "calc_memorable_note": "Không nhiễu • Đáp án duy nhất"
  },
  {
    "id": "q_262",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 262,
    "question": "Cho bản rõ “la” khóa k là:\n[ 8 11 ]\n[ 1 2 ]\nKhi mã hóa bản rõ với khóa k theo hệ mã hill ta sẽ thu được bản mã nào sau đây? Biết hàm mã y=kx",
    "options": [
      "KA",
      "KO",
      "KI",
      "KL"
    ],
    "correct": 3,
    "explanation": "Áp dụng phép nhân ma trận Hill Y = K × X (mod 26). Kết quả: KL.",
    "is_calc": true,
    "calc_type": "dang_3",
    "calc_hint": "Đổi chữ sang số (A=0..Z=25), nhân dòng đầu ma trận K rồi bấm Casio: ALPHA + ⌷/⌷ (÷R) 26 để kiểm tra nhanh chữ cái đầu tiên của 4 đáp án!",
    "casio_solution": "⚡ Tính nhanh dòng 1 (và dòng 2) ma trận K (đổi chữ: L=11, A=0):\n• Chữ 1: bấm (8×11 + 11×0) [ALPHA][□/□] 26 [=] → Q=3, R=10 ('K')\n• Chữ 2: bấm (1×11 + 2×0) [ALPHA][□/□] 26 [=] → Q=0, R=11 ('L')\n→ Đối chiếu 4 đáp án ⇒ Chọn \"KL\".",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu na ná"
  },
  {
    "id": "q_263",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 263,
    "question": "Cho bản rõ “qt” khóa k là:\n[ 3 2 ]\n[ 8 7 ]\nKhi mã hóa bản rõ với khóa k theo hệ mã hill ta sẽ thu được bản mã nào sau đây? Biết hàm mã y=kx",
    "options": [
      "IB",
      "SH",
      "SJ",
      "SU"
    ],
    "correct": 0,
    "explanation": "Áp dụng phép nhân ma trận Hill Y = K × X (mod 26). Kết quả: IB.",
    "is_calc": true,
    "calc_type": "dang_3",
    "calc_hint": "Đổi chữ sang số (A=0..Z=25), nhân dòng đầu ma trận K rồi bấm Casio: ALPHA + ⌷/⌷ (÷R) 26 để kiểm tra nhanh chữ cái đầu tiên của 4 đáp án!",
    "casio_solution": "⚡ Tính nhanh dòng 1 (và dòng 2) ma trận K (đổi chữ: Q=16, T=19):\n• Chữ 1: bấm (3×16 + 2×19) [ALPHA][□/□] 26 [=] → Q=3, R=8 ('I')\n• Chữ 2: bấm (8×16 + 7×19) [ALPHA][□/□] 26 [=] → Q=10, R=1 ('B')\n→ Đối chiếu 4 đáp án ⇒ Chọn \"IB\".",
    "calc_memorable": true,
    "calc_memorable_note": "Không nhiễu • Đáp án duy nhất"
  },
  {
    "id": "q_264",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 264,
    "question": "Cho bản rõ “hy” khóa k là:\n[ 8 1 ]\n[ 11 2 ]\nKhi mã hóa bản rõ với khóa k theo hệ mã hill ta sẽ thu được bản mã nào sau đây? Biết hàm mã y=kx",
    "options": [
      "IJ",
      "IK",
      "CV",
      "IO"
    ],
    "correct": 2,
    "explanation": "Áp dụng phép nhân ma trận Hill Y = K × X (mod 26). Kết quả: CV.",
    "is_calc": true,
    "calc_type": "dang_3",
    "calc_hint": "Đổi chữ sang số (A=0..Z=25), nhân dòng đầu ma trận K rồi bấm Casio: ALPHA + ⌷/⌷ (÷R) 26 để kiểm tra nhanh chữ cái đầu tiên của 4 đáp án!",
    "casio_solution": "⚡ Tính nhanh dòng 1 (và dòng 2) ma trận K (đổi chữ: H=7, Y=24):\n• Chữ 1: bấm (8×7 + 1×24) [ALPHA][□/□] 26 [=] → Q=3, R=2 ('C')\n• Chữ 2: bấm (11×7 + 2×24) [ALPHA][□/□] 26 [=] → Q=4, R=21 ('V')\n→ Đối chiếu 4 đáp án ⇒ Chọn \"CV\".",
    "calc_memorable": true,
    "calc_memorable_note": "Không nhiễu • Đáp án duy nhất"
  },
  {
    "id": "q_265",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 265,
    "question": "Cho bản rõ “ka” khóa k là:\n[ 9 7 ]\n[ 3 4 ]\nKhi mã hóa bản rõ với khóa k theo hệ mã hill ta sẽ thu được bản mã nào sau đây? Biết hàm mã y=kx",
    "options": [
      "MI",
      "MJ",
      "ME",
      "MK"
    ],
    "correct": 2,
    "explanation": "Áp dụng phép nhân ma trận Hill Y = K × X (mod 26). Kết quả: ME.",
    "is_calc": true,
    "calc_type": "dang_3",
    "calc_hint": "Đổi chữ sang số (A=0..Z=25), nhân dòng đầu ma trận K rồi bấm Casio: ALPHA + ⌷/⌷ (÷R) 26 để kiểm tra nhanh chữ cái đầu tiên của 4 đáp án!",
    "casio_solution": "⚡ Tính nhanh dòng 1 (và dòng 2) ma trận K (đổi chữ: K=10, A=0):\n• Chữ 1: bấm (9×10 + 7×0) [ALPHA][□/□] 26 [=] → Q=3, R=12 ('M')\n• Chữ 2: bấm (3×10 + 4×0) [ALPHA][□/□] 26 [=] → Q=1, R=4 ('E')\n→ Đối chiếu 4 đáp án ⇒ Chọn \"ME\".",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu na ná"
  },
  {
    "id": "q_266",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 266,
    "question": "Cho bản rõ “hi” khóa k là:\n[ 8 1 ]\n[ 5 1 ]\nKhi mã hóa bản rõ với khóa k theo hệ mã hill ta sẽ thu được bản mã nào sau đây? Biết hàm mã: y=kx",
    "options": [
      "SJ",
      "MR",
      "SL",
      "SK"
    ],
    "correct": 1,
    "explanation": "Áp dụng phép nhân ma trận Hill Y = K × X (mod 26). Kết quả: MR.",
    "is_calc": true,
    "calc_type": "dang_3",
    "calc_hint": "Đổi chữ sang số (A=0..Z=25), nhân dòng đầu ma trận K rồi bấm Casio: ALPHA + ⌷/⌷ (÷R) 26 để kiểm tra nhanh chữ cái đầu tiên của 4 đáp án!",
    "casio_solution": "⚡ Tính nhanh dòng 1 (và dòng 2) ma trận K (đổi chữ: H=7, I=8):\n• Chữ 1: bấm (8×7 + 1×8) [ALPHA][□/□] 26 [=] → Q=2, R=12 ('M')\n• Chữ 2: bấm (5×7 + 1×8) [ALPHA][□/□] 26 [=] → Q=1, R=17 ('R')\n→ Đối chiếu 4 đáp án ⇒ Chọn \"MR\".",
    "calc_memorable": true,
    "calc_memorable_note": "Không nhiễu • Đáp án duy nhất"
  },
  {
    "id": "q_267",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 267,
    "question": "Cho bản rõ “gx” khóa k là:\n[ 8 3 ]\n[ 5 3 ]\nKhi mã hóa bản rõ với khóa k theo hệ mã hill ta sẽ thu được bản mã nào sau đây? Biết hàm mã y=kx",
    "options": [
      "JH",
      "NV",
      "HN",
      "HB"
    ],
    "correct": 1,
    "explanation": "Áp dụng phép nhân ma trận Hill Y = K × X (mod 26). Kết quả: NV.",
    "is_calc": true,
    "calc_type": "dang_3",
    "calc_hint": "Đổi chữ sang số (A=0..Z=25), nhân dòng đầu ma trận K rồi bấm Casio: ALPHA + ⌷/⌷ (÷R) 26 để kiểm tra nhanh chữ cái đầu tiên của 4 đáp án!",
    "casio_solution": "⚡ Tính nhanh dòng 1 (và dòng 2) ma trận K (đổi chữ: G=6, X=23):\n• Chữ 1: bấm (8×6 + 3×23) [ALPHA][□/□] 26 [=] → Q=4, R=13 ('N')\n• Chữ 2: bấm (5×6 + 3×23) [ALPHA][□/□] 26 [=] → Q=3, R=21 ('V')\n→ Đối chiếu 4 đáp án ⇒ Chọn \"NV\".",
    "calc_memorable": true,
    "calc_memorable_note": "Không nhiễu • Đáp án duy nhất"
  },
  {
    "id": "q_268",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 268,
    "question": "Cho bản rõ “hp” khóa k là:\n[ 8 5 ]\n[ 3 4 ]\nKhi mã hóa bản rõ với khóa k theo hệ mã hill ta sẽ thu được bản mã nào sau đây? Biết hàm mã y=kx",
    "options": [
      "XE",
      "BD",
      "XR",
      "XF"
    ],
    "correct": 1,
    "explanation": "Áp dụng phép nhân ma trận Hill Y = K × X (mod 26). Kết quả: BD.",
    "is_calc": true,
    "calc_type": "dang_3",
    "calc_hint": "Đổi chữ sang số (A=0..Z=25), nhân dòng đầu ma trận K rồi bấm Casio: ALPHA + ⌷/⌷ (÷R) 26 để kiểm tra nhanh chữ cái đầu tiên của 4 đáp án!",
    "casio_solution": "⚡ Tính nhanh dòng 1 (và dòng 2) ma trận K (đổi chữ: H=7, P=15):\n• Chữ 1: bấm (8×7 + 5×15) [ALPHA][□/□] 26 [=] → Q=5, R=1 ('B')\n• Chữ 2: bấm (3×7 + 4×15) [ALPHA][□/□] 26 [=] → Q=3, R=3 ('D')\n→ Đối chiếu 4 đáp án ⇒ Chọn \"BD\".",
    "calc_memorable": true,
    "calc_memorable_note": "Không nhiễu • Đáp án duy nhất"
  },
  {
    "id": "q_269",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 269,
    "question": "Cho bản rõ “le” khóa k là:\n[ 7 1 ]\n[ 2 1 ]\nKhi mã hóa bản rõ với khóa k theo hệ mã hill ta sẽ thu được bản mã nào sau đây? Biết hàm mã y=kx",
    "options": [
      "HY",
      "HU",
      "HI",
      "DA"
    ],
    "correct": 3,
    "explanation": "Áp dụng phép nhân ma trận Hill Y = K × X (mod 26). Kết quả: DA.",
    "is_calc": true,
    "calc_type": "dang_3",
    "calc_hint": "Đổi chữ sang số (A=0..Z=25), nhân dòng đầu ma trận K rồi bấm Casio: ALPHA + ⌷/⌷ (÷R) 26 để kiểm tra nhanh chữ cái đầu tiên của 4 đáp án!",
    "casio_solution": "⚡ Tính nhanh dòng 1 (và dòng 2) ma trận K (đổi chữ: L=11, E=4):\n• Chữ 1: bấm (7×11 + 1×4) [ALPHA][□/□] 26 [=] → Q=3, R=3 ('D')\n• Chữ 2: bấm (2×11 + 1×4) [ALPHA][□/□] 26 [=] → Q=1, R=0 ('A')\n→ Đối chiếu 4 đáp án ⇒ Chọn \"DA\".",
    "calc_memorable": true,
    "calc_memorable_note": "Không nhiễu • Đáp án duy nhất"
  },
  {
    "id": "q_270",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 270,
    "question": "Cho bản rõ “jo” khóa k là:\n[ 9 3 ]\n[ 5 2 ]\nKhi mã hóa bản rõ với khóa k theo hệ mã hill ta sẽ thu được bản mã nào sau đây? Biết hàm mã y=kx",
    "options": [
      "HH",
      "TV",
      "JJ",
      "KK"
    ],
    "correct": 1,
    "explanation": "Áp dụng phép nhân ma trận Hill Y = K × X (mod 26). Kết quả: TV.",
    "is_calc": true,
    "calc_type": "dang_3",
    "calc_hint": "Đổi chữ sang số (A=0..Z=25), nhân dòng đầu ma trận K rồi bấm Casio: ALPHA + ⌷/⌷ (÷R) 26 để kiểm tra nhanh chữ cái đầu tiên của 4 đáp án!",
    "casio_solution": "⚡ Tính nhanh dòng 1 (và dòng 2) ma trận K (đổi chữ: J=9, O=14):\n• Chữ 1: bấm (9×9 + 3×14) [ALPHA][□/□] 26 [=] → Q=4, R=19 ('T')\n• Chữ 2: bấm (5×9 + 2×14) [ALPHA][□/□] 26 [=] → Q=2, R=21 ('V')\n→ Đối chiếu 4 đáp án ⇒ Chọn \"TV\".",
    "calc_memorable": true,
    "calc_memorable_note": "Không nhiễu • Đáp án duy nhất"
  },
  {
    "id": "q_271",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 271,
    "question": "Cho bản rõ “ga” khóa k là:\n[ 8 5 ]\n[ 3 3 ]\nKhi mã hóa bản rõ với khóa k theo hệ mã hill ta sẽ thu được bản mã nào sau đây? Biết hàm mã y=kx",
    "options": [
      "WA",
      "WC",
      "WS",
      "WE"
    ],
    "correct": 2,
    "explanation": "Áp dụng phép nhân ma trận Hill Y = K × X (mod 26). Kết quả: WS.",
    "is_calc": true,
    "calc_type": "dang_3",
    "calc_hint": "Đổi chữ sang số (A=0..Z=25), nhân dòng đầu ma trận K rồi bấm Casio: ALPHA + ⌷/⌷ (÷R) 26 để kiểm tra nhanh chữ cái đầu tiên của 4 đáp án!",
    "casio_solution": "⚡ Tính nhanh dòng 1 (và dòng 2) ma trận K (đổi chữ: G=6, A=0):\n• Chữ 1: bấm (8×6 + 5×0) [ALPHA][□/□] 26 [=] → Q=1, R=22 ('W')\n• Chữ 2: bấm (3×6 + 3×0) [ALPHA][□/□] 26 [=] → Q=0, R=18 ('S')\n→ Đối chiếu 4 đáp án ⇒ Chọn \"WS\".",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu na ná"
  },
  {
    "id": "q_272",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 272,
    "question": "Cho bản rõ “ju” khóa k là:\n[ 9 3 ]\n[ 2 1 ]\nKhi mã hóa bản rõ với khóa k theo hệ mã hill ta sẽ thu được bản mã nào sau đây? Biết hàm mã y=kx",
    "options": [
      "HM",
      "LM",
      "RH",
      "RT"
    ],
    "correct": 1,
    "explanation": "Áp dụng phép nhân ma trận Hill Y = K × X (mod 26). Kết quả: LM.",
    "is_calc": true,
    "calc_type": "dang_3",
    "calc_hint": "Đổi chữ sang số (A=0..Z=25), nhân dòng đầu ma trận K rồi bấm Casio: ALPHA + ⌷/⌷ (÷R) 26 để kiểm tra nhanh chữ cái đầu tiên của 4 đáp án!",
    "casio_solution": "⚡ Tính nhanh dòng 1 (và dòng 2) ma trận K (đổi chữ: J=9, U=20):\n• Chữ 1: bấm (9×9 + 3×20) [ALPHA][□/□] 26 [=] → Q=5, R=11 ('L')\n• Chữ 2: bấm (2×9 + 1×20) [ALPHA][□/□] 26 [=] → Q=1, R=12 ('M')\n→ Đối chiếu 4 đáp án ⇒ Chọn \"LM\".",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu na ná"
  },
  {
    "id": "q_273",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 273,
    "question": "Cho bản rõ “na” khóa k là:\n[ 11 2 ]\n[ 3 1 ]\nKhi mã hóa bản rõ với khóa k theo hệ mã hill ta sẽ thu được bản mã nào sau đây? Biết hàm mã y=kx",
    "options": [
      "MM",
      "MK",
      "NN",
      "NK"
    ],
    "correct": 2,
    "explanation": "Áp dụng phép nhân ma trận Hill Y = K × X (mod 26). Kết quả: NN.",
    "is_calc": true,
    "calc_type": "dang_3",
    "calc_hint": "Đổi chữ sang số (A=0..Z=25), nhân dòng đầu ma trận K rồi bấm Casio: ALPHA + ⌷/⌷ (÷R) 26 để kiểm tra nhanh chữ cái đầu tiên của 4 đáp án!",
    "casio_solution": "⚡ Tính nhanh dòng 1 (và dòng 2) ma trận K (đổi chữ: N=13, A=0):\n• Chữ 1: bấm (11×13 + 2×0) [ALPHA][□/□] 26 [=] → Q=5, R=13 ('N')\n• Chữ 2: bấm (3×13 + 1×0) [ALPHA][□/□] 26 [=] → Q=1, R=13 ('N')\n→ Đối chiếu 4 đáp án ⇒ Chọn \"NN\".",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu na ná"
  },
  {
    "id": "q_274",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 274,
    "question": "Cho bản rõ “fi” khóa k là:\n[ 10 1 ]\n[ 3 1 ]\nKhi mã hóa bản rõ với khóa k theo hệ mã hill ta sẽ thu được bản mã nào sau đây? Biết hàm mã y=kx",
    "options": [
      "WE",
      "WR",
      "WT",
      "GX"
    ],
    "correct": 3,
    "explanation": "Áp dụng phép nhân ma trận Hill Y = K × X (mod 26). Kết quả: GX.",
    "is_calc": true,
    "calc_type": "dang_3",
    "calc_hint": "Đổi chữ sang số (A=0..Z=25), nhân dòng đầu ma trận K rồi bấm Casio: ALPHA + ⌷/⌷ (÷R) 26 để kiểm tra nhanh chữ cái đầu tiên của 4 đáp án!",
    "casio_solution": "⚡ Tính nhanh dòng 1 (và dòng 2) ma trận K (đổi chữ: F=5, I=8):\n• Chữ 1: bấm (10×5 + 1×8) [ALPHA][□/□] 26 [=] → Q=2, R=6 ('G')\n• Chữ 2: bấm (3×5 + 1×8) [ALPHA][□/□] 26 [=] → Q=0, R=23 ('X')\n→ Đối chiếu 4 đáp án ⇒ Chọn \"GX\".",
    "calc_memorable": true,
    "calc_memorable_note": "Không nhiễu • Đáp án duy nhất"
  },
  {
    "id": "q_275",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 275,
    "question": "Cho bản rõ “hd” khóa k là:\n[ 2 3 ]\n[ 3 9 ]\nKhi mã hóa bản rõ với khóa k theo hệ mã hill ta sẽ thu được bản mã nào sau đây? Biết hàm mã y=kx",
    "options": [
      "XW",
      "XC",
      "XF",
      "XG"
    ],
    "correct": 0,
    "explanation": "Áp dụng phép nhân ma trận Hill Y = K × X (mod 26). Kết quả: XW.",
    "is_calc": true,
    "calc_type": "dang_3",
    "calc_hint": "Đổi chữ sang số (A=0..Z=25), nhân dòng đầu ma trận K rồi bấm Casio: ALPHA + ⌷/⌷ (÷R) 26 để kiểm tra nhanh chữ cái đầu tiên của 4 đáp án!",
    "casio_solution": "⚡ Tính nhanh dòng 1 (và dòng 2) ma trận K (đổi chữ: H=7, D=3):\n• Chữ 1: bấm (2×7 + 3×3) [ALPHA][□/□] 26 [=] → Q=0, R=23 ('X')\n• Chữ 2: bấm (3×7 + 9×3) [ALPHA][□/□] 26 [=] → Q=1, R=22 ('W')\n→ Đối chiếu 4 đáp án ⇒ Chọn \"XW\".",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu na ná"
  },
  {
    "id": "q_276",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 276,
    "question": "Cho bản rõ “ky” khóa k là:\n[ 8 3 ]\n[ 1 1 ]\nKhi mã hóa bản rõ với khóa k theo hệ mã hill ta sẽ thu được bản mã nào sau đây? Biết hàm mã y=kx",
    "options": [
      "IQ",
      "WI",
      "YU",
      "IP"
    ],
    "correct": 1,
    "explanation": "Áp dụng phép nhân ma trận Hill Y = K × X (mod 26). Kết quả: WI.",
    "is_calc": true,
    "calc_type": "dang_3",
    "calc_hint": "Đổi chữ sang số (A=0..Z=25), nhân dòng đầu ma trận K rồi bấm Casio: ALPHA + ⌷/⌷ (÷R) 26 để kiểm tra nhanh chữ cái đầu tiên của 4 đáp án!",
    "casio_solution": "⚡ Tính nhanh dòng 1 (và dòng 2) ma trận K (đổi chữ: K=10, Y=24):\n• Chữ 1: bấm (8×10 + 3×24) [ALPHA][□/□] 26 [=] → Q=5, R=22 ('W')\n• Chữ 2: bấm (1×10 + 1×24) [ALPHA][□/□] 26 [=] → Q=1, R=8 ('I')\n→ Đối chiếu 4 đáp án ⇒ Chọn \"WI\".",
    "calc_memorable": true,
    "calc_memorable_note": "Không nhiễu • Đáp án duy nhất"
  },
  {
    "id": "q_277",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 277,
    "question": "Cho bản rõ “ie” khóa k là:\n[ 3 1 ]\n[ 1 2 ]\nKhi mã hóa bản rõ với khóa k theo hệ mã hill ta sẽ thu được bản mã nào sau đây? Biết hàm mã y=kx",
    "options": [
      "CH",
      "CQ",
      "CJ",
      "CL"
    ],
    "correct": 1,
    "explanation": "Áp dụng phép nhân ma trận Hill Y = K × X (mod 26). Kết quả: CQ.",
    "is_calc": true,
    "calc_type": "dang_3",
    "calc_hint": "Đổi chữ sang số (A=0..Z=25), nhân dòng đầu ma trận K rồi bấm Casio: ALPHA + ⌷/⌷ (÷R) 26 để kiểm tra nhanh chữ cái đầu tiên của 4 đáp án!",
    "casio_solution": "⚡ Tính nhanh dòng 1 (và dòng 2) ma trận K (đổi chữ: I=8, E=4):\n• Chữ 1: bấm (3×8 + 1×4) [ALPHA][□/□] 26 [=] → Q=1, R=2 ('C')\n• Chữ 2: bấm (1×8 + 2×4) [ALPHA][□/□] 26 [=] → Q=0, R=16 ('Q')\n→ Đối chiếu 4 đáp án ⇒ Chọn \"CQ\".",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu na ná"
  },
  {
    "id": "q_278",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 278,
    "question": "Cho bản rõ “ro” khóa k là:\n[ 8 5 ]\n[ 1 2 ]\nKhi mã hóa bản rõ với khóa k theo hệ mã hill ta sẽ thu được bản mã nào sau đây? Biết hàm mã y=kx",
    "options": [
      "YT",
      "UY",
      "IT",
      "UK"
    ],
    "correct": 0,
    "explanation": "Áp dụng phép nhân ma trận Hill Y = K × X (mod 26). Kết quả: YT.",
    "is_calc": true,
    "calc_type": "dang_3",
    "calc_hint": "Đổi chữ sang số (A=0..Z=25), nhân dòng đầu ma trận K rồi bấm Casio: ALPHA + ⌷/⌷ (÷R) 26 để kiểm tra nhanh chữ cái đầu tiên của 4 đáp án!",
    "casio_solution": "⚡ Tính nhanh dòng 1 (và dòng 2) ma trận K (đổi chữ: R=17, O=14):\n• Chữ 1: bấm (8×17 + 5×14) [ALPHA][□/□] 26 [=] → Q=7, R=24 ('Y')\n• Chữ 2: bấm (1×17 + 2×14) [ALPHA][□/□] 26 [=] → Q=1, R=19 ('T')\n→ Đối chiếu 4 đáp án ⇒ Chọn \"YT\".",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu na ná"
  },
  {
    "id": "q_279",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 279,
    "question": "Cho bản rõ “ko” khóa k là:\n[ 8 3 ]\n[ 1 1 ]\nKhi mã hóa bản rõ với khóa k theo hệ mã hill ta sẽ thu được bản mã nào sau đây? Biết hàm mã y=kx",
    "options": [
      "QE",
      "QO",
      "QI",
      "SY"
    ],
    "correct": 3,
    "explanation": "Áp dụng phép nhân ma trận Hill Y = K × X (mod 26). Kết quả: SY.",
    "is_calc": true,
    "calc_type": "dang_3",
    "calc_hint": "Đổi chữ sang số (A=0..Z=25), nhân dòng đầu ma trận K rồi bấm Casio: ALPHA + ⌷/⌷ (÷R) 26 để kiểm tra nhanh chữ cái đầu tiên của 4 đáp án!",
    "casio_solution": "⚡ Tính nhanh dòng 1 (và dòng 2) ma trận K (đổi chữ: K=10, O=14):\n• Chữ 1: bấm (8×10 + 3×14) [ALPHA][□/□] 26 [=] → Q=4, R=18 ('S')\n• Chữ 2: bấm (1×10 + 1×14) [ALPHA][□/□] 26 [=] → Q=0, R=24 ('Y')\n→ Đối chiếu 4 đáp án ⇒ Chọn \"SY\".",
    "calc_memorable": false,
    "calc_memorable_note": "Đáp án trùng với câu khác"
  },
  {
    "id": "q_280",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 280,
    "question": "Cho bản rõ “ma” khóa k là:\n[ 7 2 ]\n[ 8 3 ]\nKhi mã hóa bản rõ với khóa k theo hệ mã hill ta sẽ thu được bản mã nào sau đây? Biết hàm mã y=kx",
    "options": [
      "GH",
      "HJ",
      "GS",
      "GK"
    ],
    "correct": 2,
    "explanation": "Áp dụng phép nhân ma trận Hill Y = K × X (mod 26). Kết quả: GS.",
    "is_calc": true,
    "calc_type": "dang_3",
    "calc_hint": "Đổi chữ sang số (A=0..Z=25), nhân dòng đầu ma trận K rồi bấm Casio: ALPHA + ⌷/⌷ (÷R) 26 để kiểm tra nhanh chữ cái đầu tiên của 4 đáp án!",
    "casio_solution": "⚡ Tính nhanh dòng 1 (và dòng 2) ma trận K (đổi chữ: M=12, A=0):\n• Chữ 1: bấm (7×12 + 2×0) [ALPHA][□/□] 26 [=] → Q=3, R=6 ('G')\n• Chữ 2: bấm (8×12 + 3×0) [ALPHA][□/□] 26 [=] → Q=3, R=18 ('S')\n→ Đối chiếu 4 đáp án ⇒ Chọn \"GS\".",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu na ná"
  },
  {
    "id": "q_281",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 281,
    "question": "Cho bản rõ “zu” khóa k là:\n[ 6 3 ]\n[ 5 5 ]\nKhi mã hóa bản rõ với khóa k theo hệ mã hill ta sẽ thu được bản mã nào sau đây? Biết hàm mã y=kx",
    "options": [
      "QO",
      "QP",
      "QI",
      "CR"
    ],
    "correct": 3,
    "explanation": "Áp dụng phép nhân ma trận Hill Y = K × X (mod 26). Kết quả: CR.",
    "is_calc": true,
    "calc_type": "dang_3",
    "calc_hint": "Đổi chữ sang số (A=0..Z=25), nhân dòng đầu ma trận K rồi bấm Casio: ALPHA + ⌷/⌷ (÷R) 26 để kiểm tra nhanh chữ cái đầu tiên của 4 đáp án!",
    "casio_solution": "⚡ Tính nhanh dòng 1 (và dòng 2) ma trận K (đổi chữ: Z=25, U=20):\n• Chữ 1: bấm (6×25 + 3×20) [ALPHA][□/□] 26 [=] → Q=8, R=2 ('C')\n• Chữ 2: bấm (5×25 + 5×20) [ALPHA][□/□] 26 [=] → Q=8, R=17 ('R')\n→ Đối chiếu 4 đáp án ⇒ Chọn \"CR\".",
    "calc_memorable": true,
    "calc_memorable_note": "Không nhiễu • Đáp án duy nhất"
  },
  {
    "id": "q_282",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 282,
    "question": "Bản được mã hóa sẽ là gì nếu văn bản rõ “SAN” được mã hóa bằng mật mã đồi với từ khóa là “GYBNQKURP”?",
    "options": [
      "RAJ",
      "JAR",
      "ARJ",
      "AJR"
    ],
    "correct": 0,
    "explanation": "Áp dụng phép nhân ma trận Hill Y = K × X (mod 26). Kết quả: RAJ.",
    "is_calc": true,
    "calc_type": "dang_3",
    "calc_hint": "Đổi chữ sang số (A=0..Z=25), nhân dòng đầu ma trận K rồi bấm Casio: ALPHA + ⌷/⌷ (÷R) 26 để kiểm tra nhanh chữ cái đầu tiên của 4 đáp án!",
    "casio_solution": "⚡ Tính nhanh dòng 1 (và dòng 2) ma trận K (đổi chữ: S=18, A=0, N=13):\n• Chữ 1: bấm (6×18 + 24×0 + 1×13) [ALPHA][□/□] 26 [=] → Q=4, R=17 ('R')\n• Chữ 2: bấm (13×18 + 16×0 + 10×13) [ALPHA][□/□] 26 [=] → Q=14, R=0 ('A')\n→ Đối chiếu 4 đáp án ⇒ Chọn \"RAJ\".",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu na ná"
  },
  {
    "id": "q_283",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 283,
    "question": "Mã hóa trong mật mã Hill được thực hiện bằng ______________",
    "options": [
      "Phép nhân ma trận",
      "Một bảng 5 × 5",
      "Tra bảng vigenere",
      "Nghịch đảo ma trận"
    ],
    "correct": 0,
    "explanation": "Áp dụng phép nhân ma trận Hill Y = K × X (mod 26). Kết quả: Phép nhân ma trận.",
    "is_calc": true,
    "calc_type": "dang_3",
    "calc_hint": "Đổi chữ sang số (A=0..Z=25), nhân dòng đầu ma trận K rồi bấm Casio: ALPHA + ⌷/⌷ (÷R) 26 để kiểm tra nhanh chữ cái đầu tiên của 4 đáp án!",
    "casio_solution": "📌 Ghi nhớ nhanh hệ mã Hill:\n• Công thức mã hóa: Y = K × X (mod 26) với 26 chữ cái (A=0..Z=25).\n• Khóa K kích thước m×m phải khả nghịch mod 26 mới giải mã được.\n→ Đáp án: Phép nhân ma trận.",
    "calc_memorable": true,
    "calc_memorable_note": "Không nhiễu • Đáp án duy nhất"
  },
  {
    "id": "q_284",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 284,
    "question": "Mật mã Hill yêu cầu có kiến thức cơ bản về ?",
    "options": [
      "Phép toán tích phân",
      "Phép toán vi phân",
      "Đại số ma trận",
      "Phương trình vi phân"
    ],
    "correct": 2,
    "explanation": "Đáp án đúng theo bộ đề chuẩn Nhập môn ATTT là: Đại số ma trận.",
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null
  },
  {
    "id": "q_285",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 285,
    "question": "Mật mã nào sau đây là khó phá vỡ nhất bằng cách sử dụng phân tích tần suất ?",
    "options": [
      "Mật mã Vigenere",
      "Mật mã Hill",
      "Mật mã Ceasar",
      "Mật mã Affine"
    ],
    "correct": 1,
    "explanation": "Đáp án đúng theo bộ đề chuẩn Nhập môn ATTT là: Mật mã Hill.",
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null
  },
  {
    "id": "q_286",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 286,
    "question": "cho bản mã “EC” khóa k là:\n[ 8 3 ]\n[ 7 3 ]\nKhi giải mã bản mã với khóa k theo hệ mã hill ta sẽ thu được bản rõ nào sau đây? Biết hàm mã hóa y=kx",
    "options": [
      "cw",
      "oy",
      "yn",
      "om"
    ],
    "correct": 0,
    "explanation": "Áp dụng phép nhân ma trận Hill Y = K × X (mod 26). Kết quả: cw.",
    "is_calc": true,
    "calc_type": "dang_3",
    "calc_hint": "Đổi chữ sang số (A=0..Z=25), nhân dòng đầu ma trận K rồi bấm Casio: ALPHA + ⌷/⌷ (÷R) 26 để kiểm tra nhanh chữ cái đầu tiên của 4 đáp án!",
    "casio_solution": "⚡ Mẹo 5 giây thay ngược đáp án (KHÔNG cần tìm ma trận nghịch đảo K⁻¹):\n• Thử đáp án \"cw\" (C=2, W=22) vào dòng 1 ma trận K:\n• Bấm: (8×2 + 3×22) [ALPHA][□/□] 26 [=] → Q=3, R=4 ('E')\n• Khớp đúng chữ cái đầu 'E' của bản mã \"EC\" ⇒ Chọn \"cw\"!",
    "calc_memorable": false,
    "calc_memorable_note": "Đáp án trùng với câu khác"
  },
  {
    "id": "q_287",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 287,
    "question": "cho bản mã “SW” khóa k là:\n[ 7 2 ]\n[ 3 3 ]\nKhi giải mã bản mã với khóa k theo hệ mã hill ta sẽ thu được bản rõ nào sau đây? Biết hàm mã hóa y=kx",
    "options": [
      "ma",
      "mu",
      "mi",
      "sy"
    ],
    "correct": 3,
    "explanation": "Áp dụng phép nhân ma trận Hill Y = K × X (mod 26). Kết quả: sy.",
    "is_calc": true,
    "calc_type": "dang_3",
    "calc_hint": "Đổi chữ sang số (A=0..Z=25), nhân dòng đầu ma trận K rồi bấm Casio: ALPHA + ⌷/⌷ (÷R) 26 để kiểm tra nhanh chữ cái đầu tiên của 4 đáp án!",
    "casio_solution": "⚡ Mẹo 5 giây thay ngược đáp án (KHÔNG cần tìm ma trận nghịch đảo K⁻¹):\n• Thử đáp án \"sy\" (S=18, Y=24) vào dòng 1 ma trận K:\n• Bấm: (7×18 + 2×24) [ALPHA][□/□] 26 [=] → Q=6, R=18 ('S')\n• Khớp đúng chữ cái đầu 'S' của bản mã \"SW\" ⇒ Chọn \"sy\"!",
    "calc_memorable": false,
    "calc_memorable_note": "Đáp án trùng với câu khác"
  },
  {
    "id": "q_288",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 288,
    "question": "Điều nào sau đây là mật mã đa hình đầu tiên có thể hoạt động trên nhiều hơn 3 chữ cái cùng một lúc?",
    "options": [
      "Mật mã Autokey (Mật mã autokey còn được gọi là mật mã autoclave là một mật mã kết hợp thông điệp bản rõ vào khóa)",
      "Mật mã Hill",
      "Mật mã One time password (mã một lần)",
      "Mật mã Playfair"
    ],
    "correct": 1,
    "explanation": "Áp dụng phép nhân ma trận Hill Y = K × X (mod 26). Kết quả: Mật mã Hill.",
    "is_calc": true,
    "calc_type": "dang_3",
    "calc_hint": "Đổi chữ sang số (A=0..Z=25), nhân dòng đầu ma trận K rồi bấm Casio: ALPHA + ⌷/⌷ (÷R) 26 để kiểm tra nhanh chữ cái đầu tiên của 4 đáp án!",
    "casio_solution": "📌 Ghi nhớ nhanh hệ mã Hill:\n• Công thức mã hóa: Y = K × X (mod 26) với 26 chữ cái (A=0..Z=25).\n• Khóa K kích thước m×m phải khả nghịch mod 26 mới giải mã được.\n→ Đáp án: Mật mã Hill.",
    "calc_memorable": true,
    "calc_memorable_note": "Không nhiễu • Đáp án duy nhất"
  },
  {
    "id": "q_289",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 289,
    "question": "Cho bản mã “EPU” khóa k là\n[ 17 17 5 ]\n[ 21 18 21 ]\n[ 2 2 19 ]\nKhi giải mã bản mã với khóa k theo hệ mã hill ta sẽ thu được bản rõ nào sau đây?",
    "options": [
      "HUC",
      "Senter",
      "UCH",
      "CUD"
    ],
    "correct": 0,
    "explanation": "Áp dụng phép nhân ma trận Hill Y = K × X (mod 26). Kết quả: HUC.",
    "is_calc": true,
    "calc_type": "dang_3",
    "calc_hint": "Đổi chữ sang số (A=0..Z=25), nhân dòng đầu ma trận K rồi bấm Casio: ALPHA + ⌷/⌷ (÷R) 26 để kiểm tra nhanh chữ cái đầu tiên của 4 đáp án!",
    "casio_solution": "⚡ Mẹo 3 giây (nhân thẳng dòng 1 ma trận K với cụm \"EPU\"):\n• Đổi chữ: E=4, P=15, U=20\n• Bấm: (17×4 + 17×15 + 5×20) [ALPHA][□/□] 26 [=] → Q=16, R=7 ('H')\n• Đối chiếu 4 đáp án bắt đầu bằng 'H' ⇒ Chọn \"HUC\"!",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu na ná"
  },
  {
    "id": "q_290",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 290,
    "question": "Cho bản rõ “Sy” khóa k là:\n[ 7 2 ]\n[ 3 3 ]\nKhi giải mã bản mã với khóa k theo hệ mã hill ta sẽ thu được bản rõ nào sau đây?",
    "options": [
      "Sw",
      "Ws",
      "As",
      "Wa"
    ],
    "correct": 0,
    "explanation": "Áp dụng phép nhân ma trận Hill Y = K × X (mod 26). Kết quả: Sw.",
    "is_calc": true,
    "calc_type": "dang_3",
    "calc_hint": "Đổi chữ sang số (A=0..Z=25), nhân dòng đầu ma trận K rồi bấm Casio: ALPHA + ⌷/⌷ (÷R) 26 để kiểm tra nhanh chữ cái đầu tiên của 4 đáp án!",
    "casio_solution": "⚡ Mẹo 3 giây (nhân thẳng dòng 1 ma trận K với cụm \"SY\"):\n• Đổi chữ: S=18, Y=24\n• Bấm: (7×18 + 2×24) [ALPHA][□/□] 26 [=] → Q=6, R=18 ('S')\n• Đối chiếu 4 đáp án bắt đầu bằng 'S' ⇒ Chọn \"Sw\"!",
    "calc_memorable": true,
    "calc_memorable_note": "Không nhiễu • Đáp án duy nhất"
  },
  {
    "id": "q_291",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 291,
    "question": "Cho bản rõ “CNP” khoá k là:\n[ 17 17 5 ]\n[ 21 18 21 ]\n[ 2 2 19 ]\nKhi mã hoá bản rõ với khóa k như trên theo hệ mã hill ta sẽ thu được bản mã nào?",
    "options": [
      "Std",
      "Tds",
      "Dts",
      "Sdt"
    ],
    "correct": 0,
    "explanation": "Áp dụng phép nhân ma trận Hill Y = K × X (mod 26). Kết quả: Std.",
    "is_calc": true,
    "calc_type": "dang_3",
    "calc_hint": "Đổi chữ sang số (A=0..Z=25), nhân dòng đầu ma trận K rồi bấm Casio: ALPHA + ⌷/⌷ (÷R) 26 để kiểm tra nhanh chữ cái đầu tiên của 4 đáp án!",
    "casio_solution": "⚡ Tính nhanh dòng 1 (và dòng 2) ma trận K (đổi chữ: C=2, N=13, P=15):\n• Chữ 1: bấm (17×2 + 17×13 + 5×15) [ALPHA][□/□] 26 [=] → Q=12, R=18 ('S')\n• Chữ 2: bấm (21×2 + 18×13 + 21×15) [ALPHA][□/□] 26 [=] → Q=22, R=19 ('T')\n→ Đối chiếu 4 đáp án ⇒ Chọn \"Std\".",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu na ná"
  },
  {
    "id": "q_292",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 292,
    "question": "Cho bản rõ “CNT” khoá k là:\n[ 17 17 5 ]\n[ 21 18 21 ]\n[ 2 2 19 ]\nKhi mã hoá bản rõ với khóa k như trên theo hệ mã hill ta sẽ thu được bản mã nào?",
    "options": [
      "Mzb",
      "Zmb",
      "Bmz",
      "Mbz"
    ],
    "correct": 0,
    "explanation": "Áp dụng phép nhân ma trận Hill Y = K × X (mod 26). Kết quả: Mzb.",
    "is_calc": true,
    "calc_type": "dang_3",
    "calc_hint": "Đổi chữ sang số (A=0..Z=25), nhân dòng đầu ma trận K rồi bấm Casio: ALPHA + ⌷/⌷ (÷R) 26 để kiểm tra nhanh chữ cái đầu tiên của 4 đáp án!",
    "casio_solution": "⚡ Tính nhanh dòng 1 (và dòng 2) ma trận K (đổi chữ: C=2, N=13, T=19):\n• Chữ 1: bấm (17×2 + 17×13 + 5×19) [ALPHA][□/□] 26 [=] → Q=13, R=12 ('M')\n• Chữ 2: bấm (21×2 + 18×13 + 21×19) [ALPHA][□/□] 26 [=] → Q=25, R=25 ('Z')\n→ Đối chiếu 4 đáp án ⇒ Chọn \"Mzb\".",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu na ná"
  },
  {
    "id": "q_293",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 293,
    "question": "Cho bản rõ “COV” khoá k là:\n[ 17 17 5 ]\n[ 21 18 21 ]\n[ 2 2 19 ]\nKhi mã hoá bản rõ với khóa k như trên theo hệ mã hill ta sẽ thu được bản mã nào?",
    "options": [
      "NHP",
      "Hpn",
      "Hhp",
      "Edh"
    ],
    "correct": 0,
    "explanation": "Áp dụng phép nhân ma trận Hill Y = K × X (mod 26). Kết quả: NHP.",
    "is_calc": true,
    "calc_type": "dang_3",
    "calc_hint": "Đổi chữ sang số (A=0..Z=25), nhân dòng đầu ma trận K rồi bấm Casio: ALPHA + ⌷/⌷ (÷R) 26 để kiểm tra nhanh chữ cái đầu tiên của 4 đáp án!",
    "casio_solution": "⚡ Tính nhanh dòng 1 (và dòng 2) ma trận K (đổi chữ: C=2, O=14, V=21):\n• Chữ 1: bấm (17×2 + 17×14 + 5×21) [ALPHA][□/□] 26 [=] → Q=14, R=13 ('N')\n• Chữ 2: bấm (21×2 + 18×14 + 21×21) [ALPHA][□/□] 26 [=] → Q=28, R=7 ('H')\n→ Đối chiếu 4 đáp án ⇒ Chọn \"NHP\".",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu na ná"
  },
  {
    "id": "q_294",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 294,
    "question": "Cho bản rõ “TMD” khoá k là:\n[ 17 17 5 ]\n[ 21 18 21 ]\n[ 2 2 19 ]\nKhi mã hoá bản rõ với khóa k như trên theo hệ mã hill ta sẽ thu được bản mã nào?",
    "options": [
      "WCP",
      "CPI",
      "EPU",
      "ITU"
    ],
    "correct": 0,
    "explanation": "Áp dụng phép nhân ma trận Hill Y = K × X (mod 26). Kết quả: WCP.",
    "is_calc": true,
    "calc_type": "dang_3",
    "calc_hint": "Đổi chữ sang số (A=0..Z=25), nhân dòng đầu ma trận K rồi bấm Casio: ALPHA + ⌷/⌷ (÷R) 26 để kiểm tra nhanh chữ cái đầu tiên của 4 đáp án!",
    "casio_solution": "⚡ Tính nhanh dòng 1 (và dòng 2) ma trận K (đổi chữ: T=19, M=12, D=3):\n• Chữ 1: bấm (17×19 + 17×12 + 5×3) [ALPHA][□/□] 26 [=] → Q=20, R=22 ('W')\n• Chữ 2: bấm (21×19 + 18×12 + 21×3) [ALPHA][□/□] 26 [=] → Q=26, R=2 ('C')\n→ Đối chiếu 4 đáp án ⇒ Chọn \"WCP\".",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu na ná"
  },
  {
    "id": "q_295",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 295,
    "question": "Cho bản rõ “QTA” khoá k là:\n[ 17 17 5 ]\n[ 21 18 21 ]\n[ 2 2 19 ]\nKhi mã hoá bản rõ với khóa k như trên theo hệ mã hill ta sẽ thu được bản mã nào?",
    "options": [
      "XCS",
      "Xsc",
      "Csx",
      "Scx"
    ],
    "correct": 0,
    "explanation": "Áp dụng phép nhân ma trận Hill Y = K × X (mod 26). Kết quả: XCS.",
    "is_calc": true,
    "calc_type": "dang_3",
    "calc_hint": "Đổi chữ sang số (A=0..Z=25), nhân dòng đầu ma trận K rồi bấm Casio: ALPHA + ⌷/⌷ (÷R) 26 để kiểm tra nhanh chữ cái đầu tiên của 4 đáp án!",
    "casio_solution": "⚡ Tính nhanh dòng 1 (và dòng 2) ma trận K (đổi chữ: Q=16, T=19, A=0):\n• Chữ 1: bấm (17×16 + 17×19 + 5×0) [ALPHA][□/□] 26 [=] → Q=22, R=23 ('X')\n• Chữ 2: bấm (21×16 + 18×19 + 21×0) [ALPHA][□/□] 26 [=] → Q=26, R=2 ('C')\n→ Đối chiếu 4 đáp án ⇒ Chọn \"XCS\".",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu na ná"
  },
  {
    "id": "q_296",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 296,
    "question": "Cho bản rõ “DHD” khoá k là:\n[ 17 17 5 ]\n[ 21 18 21 ]\n[ 2 2 19 ]\nKhi mã hoá bản rõ với khóa k như trên theo hệ mã hill ta sẽ thu được bản mã nào?",
    "options": [
      "DSZ",
      "DZO",
      "DZS",
      "SZD"
    ],
    "correct": 0,
    "explanation": "Áp dụng phép nhân ma trận Hill Y = K × X (mod 26). Kết quả: DSZ.",
    "is_calc": true,
    "calc_type": "dang_3",
    "calc_hint": "Đổi chữ sang số (A=0..Z=25), nhân dòng đầu ma trận K rồi bấm Casio: ALPHA + ⌷/⌷ (÷R) 26 để kiểm tra nhanh chữ cái đầu tiên của 4 đáp án!",
    "casio_solution": "⚡ Tính nhanh dòng 1 (và dòng 2) ma trận K (đổi chữ: D=3, H=7, D=3):\n• Chữ 1: bấm (17×3 + 17×7 + 5×3) [ALPHA][□/□] 26 [=] → Q=7, R=3 ('D')\n• Chữ 2: bấm (21×3 + 18×7 + 21×3) [ALPHA][□/□] 26 [=] → Q=9, R=18 ('S')\n→ Đối chiếu 4 đáp án ⇒ Chọn \"DSZ\".",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu na ná"
  },
  {
    "id": "q_297",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 297,
    "question": "Cho bản rõ “HAS” khoá k là:\n[ 17 17 5 ]\n[ 21 18 21 ]\n[ 2 2 19 ]\nKhi mã hoá bản rõ với khóa k như trên theo hệ mã hill ta sẽ thu được bản mã nào?",
    "options": [
      "BFS",
      "BSF",
      "FSB",
      "FBS"
    ],
    "correct": 0,
    "explanation": "Áp dụng phép nhân ma trận Hill Y = K × X (mod 26). Kết quả: BFS.",
    "is_calc": true,
    "calc_type": "dang_3",
    "calc_hint": "Đổi chữ sang số (A=0..Z=25), nhân dòng đầu ma trận K rồi bấm Casio: ALPHA + ⌷/⌷ (÷R) 26 để kiểm tra nhanh chữ cái đầu tiên của 4 đáp án!",
    "casio_solution": "⚡ Tính nhanh dòng 1 (và dòng 2) ma trận K (đổi chữ: H=7, A=0, S=18):\n• Chữ 1: bấm (17×7 + 17×0 + 5×18) [ALPHA][□/□] 26 [=] → Q=8, R=1 ('B')\n• Chữ 2: bấm (21×7 + 18×0 + 21×18) [ALPHA][□/□] 26 [=] → Q=20, R=5 ('F')\n→ Đối chiếu 4 đáp án ⇒ Chọn \"BFS\".",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu na ná"
  },
  {
    "id": "q_298",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 298,
    "question": "Cho bản rõ “NIC” khoá k là:\n[ 17 17 5 ]\n[ 21 18 21 ]\n[ 2 2 19 ]\nKhi mã hoá bản rõ với khóa k như trên theo hệ mã hill ta sẽ thu được bản mã nào?",
    "options": [
      "DRC",
      "RDC",
      "DCR",
      "RCC"
    ],
    "correct": 0,
    "explanation": "Áp dụng phép nhân ma trận Hill Y = K × X (mod 26). Kết quả: DRC.",
    "is_calc": true,
    "calc_type": "dang_3",
    "calc_hint": "Đổi chữ sang số (A=0..Z=25), nhân dòng đầu ma trận K rồi bấm Casio: ALPHA + ⌷/⌷ (÷R) 26 để kiểm tra nhanh chữ cái đầu tiên của 4 đáp án!",
    "casio_solution": "⚡ Tính nhanh dòng 1 (và dòng 2) ma trận K (đổi chữ: N=13, I=8, C=2):\n• Chữ 1: bấm (17×13 + 17×8 + 5×2) [ALPHA][□/□] 26 [=] → Q=14, R=3 ('D')\n• Chữ 2: bấm (21×13 + 18×8 + 21×2) [ALPHA][□/□] 26 [=] → Q=17, R=17 ('R')\n→ Đối chiếu 4 đáp án ⇒ Chọn \"DRC\".",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu na ná"
  },
  {
    "id": "q_299",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 299,
    "question": "Cho bản rõ “SOS” khoá k là:\n[ 17 17 5 ]\n[ 21 18 21 ]\n[ 2 2 19 ]\nKhi mã hoá bản rõ với khóa k như trên theo hệ mã hill ta sẽ thu được bản mã nào?",
    "options": [
      "KUQ",
      "KQU",
      "UQK",
      "UKQ"
    ],
    "correct": 0,
    "explanation": "Áp dụng phép nhân ma trận Hill Y = K × X (mod 26). Kết quả: KUQ.",
    "is_calc": true,
    "calc_type": "dang_3",
    "calc_hint": "Đổi chữ sang số (A=0..Z=25), nhân dòng đầu ma trận K rồi bấm Casio: ALPHA + ⌷/⌷ (÷R) 26 để kiểm tra nhanh chữ cái đầu tiên của 4 đáp án!",
    "casio_solution": "⚡ Tính nhanh dòng 1 (và dòng 2) ma trận K (đổi chữ: S=18, O=14, S=18):\n• Chữ 1: bấm (17×18 + 17×14 + 5×18) [ALPHA][□/□] 26 [=] → Q=24, R=10 ('K')\n• Chữ 2: bấm (21×18 + 18×14 + 21×18) [ALPHA][□/□] 26 [=] → Q=38, R=20 ('U')\n→ Đối chiếu 4 đáp án ⇒ Chọn \"KUQ\".",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu na ná"
  },
  {
    "id": "q_300",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 300,
    "question": "Người A chọn các thông số p =17, q = 3, e = 5: Hỏi khóa riêng của A là gì?",
    "options": [
      "(51, 5)",
      "(36, 5)",
      "(51 , 13)",
      "(17, 3)"
    ],
    "correct": 2,
    "explanation": "Áp dụng công thức sinh khóa RSA: n = p×q, φ(n) = (p-1)(q-1), e×d ≡ 1 (mod φ(n)). Đáp án: (51 , 13).",
    "is_calc": true,
    "calc_type": "dang_4",
    "calc_hint": "Tính n = p×q và φ(n) = (p-1)(q-1). Kiểm tra d bằng Casio: nhập e × d → ALPHA + ⌷/⌷ (÷R) φ(n) → =, đáp án nào ra R = 1 là đúng!",
    "casio_solution": "⚡ Bấm Casio tìm nhanh cặp khóa RSA:\n• Bước 1: Bấm 17 × 3 [=] → n = 51 (loại ngay các đáp án sai n)\n• Bước 2: Bấm (17-1) × (3-1) [=] → φ(n) = 32\n• Bước 3 (thử đáp án d): bấm 5 × 13 [ALPHA][□/□] 32 [=] → R = 1 ⇒ d chuẩn = 13\n→ Chọn đáp án \"(51 , 13)\".",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu na ná"
  },
  {
    "id": "q_301",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 301,
    "question": "Cho bản mã y = 36 khóa riêng là p = 7, q = 23, e = 13: Khi giải mã bản mã y với khóa trên theo hệ RSA ta sẽ thu được bản rõ nào sau đây ?",
    "options": [
      "9",
      "19",
      "29",
      "92"
    ],
    "correct": 2,
    "explanation": "Áp dụng lũy thừa modulo trong RSA. Đáp án chuẩn: 29.",
    "is_calc": true,
    "calc_type": "dang_5",
    "calc_hint": "Dùng y = x^e mod n (mã hóa) hoặc x = y^d mod n (giải mã). Nếu mũ lớn, tách mũ thành lũy thừa của 2 rồi bấm ÷R n từng bước trên Casio 580.",
    "casio_solution": "⚡ Giải mã RSA: x = 36^61 mod 161:\n• Tính n = 7×23 = 161, φ(n) = 6×22 = 132 → thử 13×61 ÷R 132 = R=1 ⇒ d = 61\n• Tính 36^2 mod 161: bấm 36 [x²] [ALPHA][□/□] 161 [=] → R = 8\n• Tính 36^4 mod 161: bấm 8 [x²] [ALPHA][□/□] 161 [=] → R = 64\n• Tính 36^8 mod 161: bấm 64 [x²] [ALPHA][□/□] 161 [=] → R = 71\n• Tính 36^16 mod 161: bấm 71 [x²] [ALPHA][□/□] 161 [=] → R = 50\n• Tính 36^32 mod 161: bấm 50 [x²] [ALPHA][□/□] 161 [=] → R = 85\n• Gộp 61 = 32+16+8+4+1: bấm (85 × 50 × 71 × 64 × 36) [ALPHA][□/□] 161 [=] → R = 29\n→ Kết quả bản rõ x = 29.",
    "calc_memorable": true,
    "calc_memorable_note": "Không nhiễu • Đáp án duy nhất"
  },
  {
    "id": "q_302",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 302,
    "question": "Cho p = 11, q = 7, e = 17: Tính khóa công khai và khóa bí mật:",
    "options": [
      "Khóa công khai: (187, 17), Khóa bí mật: (187, 23)",
      "Khóa công khai: (77, 17), Khóa bí mật: (77, 23)",
      "Khóa công khai: (77, 23), Khóa bí mật: (77, 17)",
      "Khóa công khai: (187, 23), Khóa bí mật: (187, 17)"
    ],
    "correct": 2,
    "explanation": "⚠️ Lưu ý đề gốc có lỗi đáp án: Tính đúng theo RSA: n = 11×7 = 77, φ(n) = 10×6 = 60, 17×d ≡ 1 (mod 60) ⇒ d = 53 (khóa công khai (77, 17), bí mật (77, 53)). Trong bộ đáp án gốc của đề đánh dấu phương án C.",
    "is_calc": true,
    "calc_type": "dang_4",
    "calc_hint": "Tính n = p×q và φ(n) = (p-1)(q-1). Kiểm tra d bằng Casio: nhập e × d → ALPHA + ⌷/⌷ (÷R) φ(n) → =, đáp án nào ra R = 1 là đúng!",
    "casio_solution": "⚡ Bấm Casio tìm nhanh cặp khóa RSA:\n• Bước 1: Bấm 11 × 7 [=] → n = 77 (loại ngay các đáp án sai n)\n• Bước 2: Bấm (11-1) × (7-1) [=] → φ(n) = 60\n• Bước 3 (thử đáp án d): bấm 17 × 53 [ALPHA][□/□] 60 [=] → R = 1 ⇒ d chuẩn = 53\n⚠️ Lưu ý: Trong bộ đáp án đề gốc trường, câu này chọn \"Khóa công khai: (77, 23), Khóa bí mật: (77, 17)\".",
    "calc_memorable": true,
    "calc_memorable_note": "Không nhiễu • Đáp án duy nhất"
  },
  {
    "id": "q_303",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 303,
    "question": "Cho p = 13, q = 19, e = 7: Tính khóa công khai và khóa bí mật:",
    "options": [
      "Khóa công khai: (247, 7), Khóa bí mật: (247, 103)",
      "Khóa công khai: (247, 7), Khóa bí mật: (247, 119)",
      "Khóa công khai: (247, 19), Khóa bí mật: (247, 103)",
      "Khóa công khai: (247, 19), Khóa bí mật: (247, 119)"
    ],
    "correct": 0,
    "explanation": "⚠️ Lưu ý đề gốc có lỗi đáp án: Tính đúng theo RSA: n = 13×19 = 247, φ(n) = 12×18 = 216, 7×d ≡ 1 (mod 216) ⇒ d = 31 (bí mật (247, 31)). Trong bộ đáp án gốc của đề đánh dấu phương án A.",
    "is_calc": true,
    "calc_type": "dang_4",
    "calc_hint": "Tính n = p×q và φ(n) = (p-1)(q-1). Kiểm tra d bằng Casio: nhập e × d → ALPHA + ⌷/⌷ (÷R) φ(n) → =, đáp án nào ra R = 1 là đúng!",
    "casio_solution": "⚡ Bấm Casio tìm nhanh cặp khóa RSA:\n• Bước 1: Bấm 13 × 19 [=] → n = 247 (loại ngay các đáp án sai n)\n• Bước 2: Bấm (13-1) × (19-1) [=] → φ(n) = 216\n• Bước 3 (thử đáp án d): bấm 7 × 31 [ALPHA][□/□] 216 [=] → R = 1 ⇒ d chuẩn = 31\n⚠️ Lưu ý: Trong bộ đáp án đề gốc trường, câu này chọn \"Khóa công khai: (247, 7), Khóa bí mật: (247, 103)\".",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu na ná"
  },
  {
    "id": "q_304",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 304,
    "question": "Cho p = 31 và q = 37, tính giá trị của e trong thuật toán RSA nếu phi(n) = 1080 và e là số nguyên tố cùng nhau với phi(n)?",
    "options": [
      "23",
      "29",
      "31",
      "37"
    ],
    "correct": 0,
    "explanation": "Áp dụng công thức sinh khóa RSA: n = p×q, φ(n) = (p-1)(q-1), e×d ≡ 1 (mod φ(n)). Đáp án: 23.",
    "is_calc": true,
    "calc_type": "dang_4",
    "calc_hint": "Tính n = p×q và φ(n) = (p-1)(q-1). Kiểm tra d bằng Casio: nhập e × d → ALPHA + ⌷/⌷ (÷R) φ(n) → =, đáp án nào ra R = 1 là đúng!",
    "casio_solution": "⚡ Mẹo bấm Casio chọn nhanh e nguyên tố cùng nhau với φ(n) = 1080:\n• Bấm 31 × 37 [=] → n = 1147\n• Thử ƯCLN(e, 1080) = 1 bằng phân số Casio: nhập 23 ÷ 1080 [=], nếu phân số KHÔNG rút gọn được nữa ⇒ thỏa mãn!\n→ Chọn đáp án \"23\".",
    "calc_memorable": true,
    "calc_memorable_note": "Không nhiễu • Đáp án duy nhất"
  },
  {
    "id": "q_305",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 305,
    "question": "Cho p = 41 và q = 43, tính giá trị của d trong thuật toán RSA nếu e = 17 và phi(n)= 1680?",
    "options": [
      "977",
      "883",
      "931",
      "869"
    ],
    "correct": 0,
    "explanation": "⚠️ Lưu ý đề gốc có lỗi đáp án: Tính đúng theo RSA: 17×d ≡ 1 (mod 1680) ⇒ d = 593. Trong bộ đáp án gốc của đề đánh dấu phương án A (977).",
    "is_calc": true,
    "calc_type": "dang_4",
    "calc_hint": "Tính n = p×q và φ(n) = (p-1)(q-1). Kiểm tra d bằng Casio: nhập e × d → ALPHA + ⌷/⌷ (÷R) φ(n) → =, đáp án nào ra R = 1 là đúng!",
    "casio_solution": "⚡ Bấm Casio tìm nhanh cặp khóa RSA:\n• Bước 1: Bấm 41 × 43 [=] → n = 1763 (loại ngay các đáp án sai n)\n• Bước 2: Bấm (41-1) × (43-1) [=] → φ(n) = 1680\n• Bước 3 (thử đáp án d): bấm 17 × 593 [ALPHA][□/□] 1680 [=] → R = 1 ⇒ d chuẩn = 593\n⚠️ Lưu ý: Trong bộ đáp án đề gốc trường, câu này chọn \"977\".",
    "calc_memorable": true,
    "calc_memorable_note": "Không nhiễu • Đáp án duy nhất"
  },
  {
    "id": "q_306",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 306,
    "question": "Cho p = 47 và q = 53, tính giá trị của khóa công khai (n, e) trong thuật toán RSA nếu e là số nguyên tố cùng nhau với phi(n) và phi(n) = 2448?",
    "options": [
      "(2509, 19)",
      "(2509, 29)",
      "(2491, 19)",
      "(2491, 29)"
    ],
    "correct": 2,
    "explanation": "Áp dụng công thức sinh khóa RSA: n = p×q, φ(n) = (p-1)(q-1), e×d ≡ 1 (mod φ(n)). Đáp án: (2491, 19).",
    "is_calc": true,
    "calc_type": "dang_4",
    "calc_hint": "Tính n = p×q và φ(n) = (p-1)(q-1). Kiểm tra d bằng Casio: nhập e × d → ALPHA + ⌷/⌷ (÷R) φ(n) → =, đáp án nào ra R = 1 là đúng!",
    "casio_solution": "⚡ Mẹo bấm Casio chọn nhanh e nguyên tố cùng nhau với φ(n) = 2448:\n• Bấm 47 × 53 [=] → n = 2491\n• Thử ƯCLN(e, 2448) = 1 bằng phân số Casio: nhập 19 ÷ 2448 [=], nếu phân số KHÔNG rút gọn được nữa ⇒ thỏa mãn!\n→ Chọn đáp án \"(2491, 19)\".",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu na ná"
  },
  {
    "id": "q_307",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 307,
    "question": "Cho p = 59 và q = 61, tính giá trị của khóa bí mật (n, D) trong thuật toán RSA nếu e = 37 và phi(n) = 3480?",
    "options": [
      "(3599, 149)",
      "(3599, 221)",
      "(3639, 149)",
      "(3639, 221)"
    ],
    "correct": 1,
    "explanation": "⚠️ Lưu ý đề gốc có lỗi đáp án: Tính đúng theo RSA: n = 59×61 = 3599, 37×d ≡ 1 (mod 3480) ⇒ d = 1693. Trong bộ đáp án gốc của đề đánh dấu phương án B ((3599, 221)).",
    "is_calc": true,
    "calc_type": "dang_4",
    "calc_hint": "Tính n = p×q và φ(n) = (p-1)(q-1). Kiểm tra d bằng Casio: nhập e × d → ALPHA + ⌷/⌷ (÷R) φ(n) → =, đáp án nào ra R = 1 là đúng!",
    "casio_solution": "⚡ Bấm Casio tìm nhanh cặp khóa RSA:\n• Bước 1: Bấm 59 × 61 [=] → n = 3599 (loại ngay các đáp án sai n)\n• Bước 2: Bấm (59-1) × (61-1) [=] → φ(n) = 3480\n• Bước 3 (thử đáp án d): bấm 37 × 1693 [ALPHA][□/□] 3480 [=] → R = 1 ⇒ d chuẩn = 1693\n⚠️ Lưu ý: Trong bộ đáp án đề gốc trường, câu này chọn \"(3599, 221)\".",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu na ná"
  },
  {
    "id": "q_308",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 308,
    "question": "Khi mã hoá dữ liệu bằng thuật toán RSA, thông điệp gốc sẽ được chia thành các khối có kích thước bao nhiêu?",
    "options": [
      "Bằng kích thước khóa công khai",
      "Bằng kích thước khóa bí mật",
      "Nhỏ hơn kích thước khóa công khai",
      "Tùy thuộc vào độ dài của thông điệp gốc"
    ],
    "correct": 2,
    "explanation": "Áp dụng lũy thừa modulo trong RSA. Đáp án chuẩn: Nhỏ hơn kích thước khóa công khai.",
    "is_calc": true,
    "calc_type": "dang_5",
    "calc_hint": "Dùng y = x^e mod n (mã hóa) hoặc x = y^d mod n (giải mã). Nếu mũ lớn, tách mũ thành lũy thừa của 2 rồi bấm ÷R n từng bước trên Casio 580.",
    "casio_solution": "📌 Ghi nhớ nhanh RSA:\n• Sinh khóa: n = p×q, φ(n) = (p-1)(q-1), chọn e nguyên tố cùng nhau với φ(n), e·d ≡ 1 (mod φ(n)).\n• Mã hóa: c = mᵉ mod n (dùng khóa công khai) | Giải mã: m = cᵈ mod n (dùng khóa bí mật).\n→ Đáp án: Nhỏ hơn kích thước khóa công khai.",
    "calc_memorable": true,
    "calc_memorable_note": "Không nhiễu • Đáp án duy nhất"
  },
  {
    "id": "q_309",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 309,
    "question": "RSA là viết tắt của từ gì?",
    "options": [
      "Random Secure Algorithm",
      "Robust Security Algorithm",
      "Rivest-Shamir-Adleman",
      "Ronald-Samuel-Allen"
    ],
    "correct": 2,
    "explanation": "Đáp án đúng theo bộ đề chuẩn Nhập môn ATTT là: Rivest-Shamir-Adleman.",
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null
  },
  {
    "id": "q_310",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 310,
    "question": "RSA được đặt theo tên của các nhà nghiên cứu (_____) đã đề xuất nó:",
    "options": [
      "River, Shamir, Adleman",
      "Rivest, Shamus, Adleman",
      "Rivest, Shamir, Adleman",
      "Rivest, Shamir, Adlemar"
    ],
    "correct": 2,
    "explanation": "Đáp án đúng theo bộ đề chuẩn Nhập môn ATTT là: Rivest, Shamir, Adleman.",
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null
  },
  {
    "id": "q_311",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 311,
    "question": "Tại sao thuật toán RSA được coi là một thuật toán mã hoá mạnh?",
    "options": [
      "Vì thuật toán RSA sử dụng khóa bí mật và khóa công khai để mã hoá thông điệp",
      "Vì thuật toán RSA sử dụng phép toán mũ để mã hoá thông điệp",
      "Vì việc giải mã thông điệp trong thuật toán RSA phức tạp",
      "Vì thuật toán RSA sử dụng hai số nguyên tố lớn để tạo khóa"
    ],
    "correct": 3,
    "explanation": "Áp dụng lũy thừa modulo trong RSA. Đáp án chuẩn: Vì thuật toán RSA sử dụng hai số nguyên tố lớn để tạo khóa.",
    "is_calc": true,
    "calc_type": "dang_5",
    "calc_hint": "Dùng y = x^e mod n (mã hóa) hoặc x = y^d mod n (giải mã). Nếu mũ lớn, tách mũ thành lũy thừa của 2 rồi bấm ÷R n từng bước trên Casio 580.",
    "casio_solution": "📌 Ghi nhớ nhanh RSA:\n• Sinh khóa: n = p×q, φ(n) = (p-1)(q-1), chọn e nguyên tố cùng nhau với φ(n), e·d ≡ 1 (mod φ(n)).\n• Mã hóa: c = mᵉ mod n (dùng khóa công khai) | Giải mã: m = cᵈ mod n (dùng khóa bí mật).\n→ Đáp án: Vì thuật toán RSA sử dụng hai số nguyên tố lớn để tạo khóa.",
    "calc_memorable": true,
    "calc_memorable_note": "Không nhiễu • Đáp án duy nhất"
  },
  {
    "id": "q_312",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 312,
    "question": "Thuật toán RSA có thể được sử dụng để thực hiện các thao tác nào sau đây?",
    "options": [
      "Mã hoá và giải mã dữ liệu",
      "Ký và xác nhận chữ ký số",
      "Mã hoá dữ liệu và ký số",
      "Tất cả các phương án trên đều đúng"
    ],
    "correct": 3,
    "explanation": "Đáp án đúng theo bộ đề chuẩn Nhập môn ATTT là: Tất cả các phương án trên đều đúng.",
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null
  },
  {
    "id": "q_313",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 313,
    "question": "Thuật toán RSA là gì?",
    "options": [
      "Thuật toán mã hoá đối xứng",
      "Thuật toán mã hoá khóa bí mật",
      "Thuật toán mã hoá khoá công khai",
      "Thuật toán mã hoá dữ liệu"
    ],
    "correct": 2,
    "explanation": "Đáp án đúng theo bộ đề chuẩn Nhập môn ATTT là: Thuật toán mã hoá khoá công khai.",
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null
  },
  {
    "id": "q_314",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 314,
    "question": "Thuật toán RSA được sử dụng phổ biến trong các giao thức mạng nào?",
    "options": [
      "SSH",
      "HTTPS",
      "FTP",
      "Telnet"
    ],
    "correct": 1,
    "explanation": "Đáp án đúng theo bộ đề chuẩn Nhập môn ATTT là: HTTPS.",
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null
  },
  {
    "id": "q_315",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 315,
    "question": "Thực hiện mã hóa trên plaintext sau bằng RSA và tìm ciphertext: Với p = 11; q = 13; M = 7",
    "options": [
      "84",
      "124",
      "6",
      "76"
    ],
    "correct": 2,
    "explanation": "Áp dụng lũy thừa modulo trong RSA. Đáp án chuẩn: 6.",
    "is_calc": true,
    "calc_type": "dang_5",
    "calc_hint": "Dùng y = x^e mod n (mã hóa) hoặc x = y^d mod n (giải mã). Nếu mũ lớn, tách mũ thành lũy thừa của 2 rồi bấm ÷R n từng bước trên Casio 580.",
    "casio_solution": "⚡ Mã hóa RSA: y = 7^7 mod 143 (với n = 11×13 = 143):\n• Bấm trực tiếp (<10 số): 7 [x^■] 7 [ALPHA][□/□] 143 [=] → R = 6\n→ Kết quả bản mã y = 6.",
    "calc_memorable": true,
    "calc_memorable_note": "Không nhiễu • Đáp án duy nhất"
  },
  {
    "id": "q_316",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 316,
    "question": "Thực hiện mã hóa trên plaintext sau bằng RSA và tìm ciphertext: Với p = 17; q = 31; M = 2",
    "options": [
      "254",
      "423",
      "128",
      "523"
    ],
    "correct": 2,
    "explanation": "Áp dụng lũy thừa modulo trong RSA. Đáp án chuẩn: 128.",
    "is_calc": true,
    "calc_type": "dang_5",
    "calc_hint": "Dùng y = x^e mod n (mã hóa) hoặc x = y^d mod n (giải mã). Nếu mũ lớn, tách mũ thành lũy thừa của 2 rồi bấm ÷R n từng bước trên Casio 580.",
    "casio_solution": "⚡ Mã hóa RSA: y = 2^7 mod 527 (với n = 17×31 = 527):\n• Bấm trực tiếp (<10 số): 2 [x^■] 7 [ALPHA][□/□] 527 [=] → R = 128\n→ Kết quả bản mã y = 128.",
    "calc_memorable": true,
    "calc_memorable_note": "Không nhiễu • Đáp án duy nhất"
  },
  {
    "id": "q_317",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 317,
    "question": "Thực hiện mã hóa trên plaintext sau bằng RSA và tìm ciphertext: Với p = 3; q = 11; M = 5",
    "options": [
      "28",
      "26",
      "18",
      "12"
    ],
    "correct": 1,
    "explanation": "Áp dụng lũy thừa modulo trong RSA. Đáp án chuẩn: 26.",
    "is_calc": true,
    "calc_type": "dang_5",
    "calc_hint": "Dùng y = x^e mod n (mã hóa) hoặc x = y^d mod n (giải mã). Nếu mũ lớn, tách mũ thành lũy thừa của 2 rồi bấm ÷R n từng bước trên Casio 580.",
    "casio_solution": "⚡ Mã hóa RSA: y = 5^3 mod 33 (với n = 3×11 = 33):\n• Bấm trực tiếp (<10 số): 5 [x^■] 3 [ALPHA][□/□] 33 [=] → R = 26\n→ Kết quả bản mã y = 26.",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu na ná"
  },
  {
    "id": "q_318",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 318,
    "question": "Thực hiện mã hóa trên plaintext sau bằng RSA và tìm ciphertext: Với p = 7; q = 11; M = 8",
    "options": [
      "19",
      "57",
      "76",
      "59"
    ],
    "correct": 1,
    "explanation": "Áp dụng lũy thừa modulo trong RSA. Đáp án chuẩn: 57.",
    "is_calc": true,
    "calc_type": "dang_5",
    "calc_hint": "Dùng y = x^e mod n (mã hóa) hoặc x = y^d mod n (giải mã). Nếu mũ lớn, tách mũ thành lũy thừa của 2 rồi bấm ÷R n từng bước trên Casio 580.",
    "casio_solution": "⚡ Mã hóa RSA: y = 8^7 mod 77 (với n = 7×11 = 77):\n• Bấm trực tiếp (<10 số): 8 [x^■] 7 [ALPHA][□/□] 77 [=] → R = 57\n→ Kết quả bản mã y = 57.",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu na ná"
  },
  {
    "id": "q_319",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 319,
    "question": "Trong RSA, Ф(n) = _______ xét về p và q:",
    "options": [
      "(p)/(q)",
      "(p)(q)",
      "(p-1) (q-1)",
      "(p+1) (q+1)"
    ],
    "correct": 2,
    "explanation": "Đáp án đúng theo bộ đề chuẩn Nhập môn ATTT là: (p-1) (q-1).",
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null
  },
  {
    "id": "q_320",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 320,
    "question": "Trong thuật toán RSA, chúng ta chọn ngẫu nhiên 2 giá trị lớn là 'p' và 'q': Cái nào sau đây là đặc tính của 'p' và 'q'?",
    "options": [
      "p và q phải chia hết cho Ф(n)",
      "p và q phải nguyên tố cùng nhau",
      "p và q phải là số nguyên tố",
      "p/q sẽ không có số dư"
    ],
    "correct": 2,
    "explanation": "Đáp án đúng theo bộ đề chuẩn Nhập môn ATTT là: p và q phải là số nguyên tố.",
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null
  },
  {
    "id": "q_321",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 321,
    "question": "Trong thuật toán RSA, khóa bí mật được sử dụng để làm gì?",
    "options": [
      "Mã hoá dữ liệu",
      "Giải mã dữ liệu",
      "Ký và xác nhận chữ ký số",
      "Cả mã hoá và giải mã dữ liệu"
    ],
    "correct": 2,
    "explanation": "Áp dụng công thức sinh khóa RSA: n = p×q, φ(n) = (p-1)(q-1), e×d ≡ 1 (mod φ(n)). Đáp án: Ký và xác nhận chữ ký số.",
    "is_calc": true,
    "calc_type": "dang_4",
    "calc_hint": "Tính n = p×q và φ(n) = (p-1)(q-1). Kiểm tra d bằng Casio: nhập e × d → ALPHA + ⌷/⌷ (÷R) φ(n) → =, đáp án nào ra R = 1 là đúng!",
    "casio_solution": "📌 Ghi nhớ nhanh RSA:\n• Sinh khóa: n = p×q, φ(n) = (p-1)(q-1), chọn e nguyên tố cùng nhau với φ(n), e·d ≡ 1 (mod φ(n)).\n• Mã hóa: c = mᵉ mod n (dùng khóa công khai) | Giải mã: m = cᵈ mod n (dùng khóa bí mật).\n→ Đáp án: Ký và xác nhận chữ ký số.",
    "calc_memorable": true,
    "calc_memorable_note": "Không nhiễu • Đáp án duy nhất"
  },
  {
    "id": "q_322",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 322,
    "question": "Trong thuật toán RSA, khóa công khai của người nhận được tính bằng cách nào?",
    "options": [
      "Tính ngẫu nhiên",
      "Tính bằng công thức đặc biệt",
      "Được tạo bởi người gửi",
      "Không được sử dụng trong thuật toán RSA"
    ],
    "correct": 1,
    "explanation": "Áp dụng công thức sinh khóa RSA: n = p×q, φ(n) = (p-1)(q-1), e×d ≡ 1 (mod φ(n)). Đáp án: Tính bằng công thức đặc biệt.",
    "is_calc": true,
    "calc_type": "dang_4",
    "calc_hint": "Tính n = p×q và φ(n) = (p-1)(q-1). Kiểm tra d bằng Casio: nhập e × d → ALPHA + ⌷/⌷ (÷R) φ(n) → =, đáp án nào ra R = 1 là đúng!",
    "casio_solution": "📌 Ghi nhớ nhanh RSA:\n• Sinh khóa: n = p×q, φ(n) = (p-1)(q-1), chọn e nguyên tố cùng nhau với φ(n), e·d ≡ 1 (mod φ(n)).\n• Mã hóa: c = mᵉ mod n (dùng khóa công khai) | Giải mã: m = cᵈ mod n (dùng khóa bí mật).\n→ Đáp án: Tính bằng công thức đặc biệt.",
    "calc_memorable": true,
    "calc_memorable_note": "Không nhiễu • Đáp án duy nhất"
  },
  {
    "id": "q_323",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 323,
    "question": "Trong thuật toán RSA, khóa công khai được sử dụng để làm gì?",
    "options": [
      "Mã hoá dữ liệu",
      "Giải mã dữ liệu",
      "Ký và xác nhận chữ ký số",
      "Cả mã hoá và giải mã dữ liệu"
    ],
    "correct": 0,
    "explanation": "Áp dụng công thức sinh khóa RSA: n = p×q, φ(n) = (p-1)(q-1), e×d ≡ 1 (mod φ(n)). Đáp án: Mã hoá dữ liệu.",
    "is_calc": true,
    "calc_type": "dang_4",
    "calc_hint": "Tính n = p×q và φ(n) = (p-1)(q-1). Kiểm tra d bằng Casio: nhập e × d → ALPHA + ⌷/⌷ (÷R) φ(n) → =, đáp án nào ra R = 1 là đúng!",
    "casio_solution": "📌 Ghi nhớ nhanh RSA:\n• Sinh khóa: n = p×q, φ(n) = (p-1)(q-1), chọn e nguyên tố cùng nhau với φ(n), e·d ≡ 1 (mod φ(n)).\n• Mã hóa: c = mᵉ mod n (dùng khóa công khai) | Giải mã: m = cᵈ mod n (dùng khóa bí mật).\n→ Đáp án: Mã hoá dữ liệu.",
    "calc_memorable": true,
    "calc_memorable_note": "Không nhiễu • Đáp án duy nhất"
  },
  {
    "id": "q_324",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 324,
    "question": "Trong thuật toán RSA, kích thước khóa càng lớn thì:",
    "options": [
      "Tốc độ mã hoá và giải mã càng nhanh",
      "Tốc độ mã hoá và giải mã càng chậm",
      "Tốc độ mã hoá nhanh, giải mã chậm",
      "Tốc độ mã hoá chậm, giải mã nhanh"
    ],
    "correct": 1,
    "explanation": "Đáp án đúng theo bộ đề chuẩn Nhập môn ATTT là: Tốc độ mã hoá và giải mã càng chậm.",
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null
  },
  {
    "id": "q_325",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 325,
    "question": "Trong thuật toán RSA, kích thước khóa phải đủ lớn để đảm bảo gì?",
    "options": [
      "Khóa không bị lộ ra",
      "Khóa được dùng cho mã hoá và giải mã",
      "Tốc độ mã hoá và giải mã được cải thiện",
      "Khóa có độ bảo mật cao"
    ],
    "correct": 3,
    "explanation": "Đáp án đúng theo bộ đề chuẩn Nhập môn ATTT là: Khóa có độ bảo mật cao.",
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null
  },
  {
    "id": "q_326",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 326,
    "question": "Trong thuật toán RSA, nếu ta biết e và d, giá trị p và q có thể được tính bằng cách nào?",
    "options": [
      "Tính p = (d * e - 1) / q và q = (d * e - 1) / p",
      "Tìm giải thuật Euclid mở rộng để tính p và q",
      "Không thể tính được p và q chỉ từ e và d",
      "Tính p = (d + e) / q và q = (d + e) / p"
    ],
    "correct": 2,
    "explanation": "Đáp án đúng theo bộ đề chuẩn Nhập môn ATTT là: Không thể tính được p và q chỉ từ e và d.",
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null
  },
  {
    "id": "q_327",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 327,
    "question": "Trong thuật toán RSA, tại sao giá trị e được chọn là số nguyên tố cùng nhau với phi(n)?",
    "options": [
      "Để đảm bảo tính bảo mật của thuật toán",
      "Để đảm bảo tính hiệu quả của thuật toán",
      "Để đảm bảo tính chính xác của thuật toán",
      "Để đảm bảo tính ngẫu nhiên của thuật toán"
    ],
    "correct": 2,
    "explanation": "Áp dụng công thức sinh khóa RSA: n = p×q, φ(n) = (p-1)(q-1), e×d ≡ 1 (mod φ(n)). Đáp án: Để đảm bảo tính chính xác của thuật toán.",
    "is_calc": true,
    "calc_type": "dang_4",
    "calc_hint": "Tính n = p×q và φ(n) = (p-1)(q-1). Kiểm tra d bằng Casio: nhập e × d → ALPHA + ⌷/⌷ (÷R) φ(n) → =, đáp án nào ra R = 1 là đúng!",
    "casio_solution": "📌 Ghi nhớ nhanh RSA:\n• Sinh khóa: n = p×q, φ(n) = (p-1)(q-1), chọn e nguyên tố cùng nhau với φ(n), e·d ≡ 1 (mod φ(n)).\n• Mã hóa: c = mᵉ mod n (dùng khóa công khai) | Giải mã: m = cᵈ mod n (dùng khóa bí mật).\n→ Đáp án: Để đảm bảo tính chính xác của thuật toán.",
    "calc_memorable": true,
    "calc_memorable_note": "Không nhiễu • Đáp án duy nhất"
  },
  {
    "id": "q_328",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 328,
    "question": "Trong thuật toán RSA, tại sao giá trị p và q được chọn là hai số nguyên tố lớn?",
    "options": [
      "Để đảm bảo tính bảo mật của thuật toán",
      "Để đảm bảo tính hiệu quả của thuật toán",
      "Để đảm bảo tính chính xác của thuật toán",
      "Để đảm bảo tính ngẫu nhiên của thuật toán"
    ],
    "correct": 0,
    "explanation": "Đáp án đúng theo bộ đề chuẩn Nhập môn ATTT là: Để đảm bảo tính bảo mật của thuật toán.",
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null
  },
  {
    "id": "q_329",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 329,
    "question": "Trong thuật toán RSA, thao tác phép nhân modular được sử dụng để làm gì?",
    "options": [
      "Mã hoá dữ liệu",
      "Giải mã dữ liệu",
      "Tạo khóa",
      "Ký và xác nhận chữ ký số"
    ],
    "correct": 2,
    "explanation": "Đáp án đúng theo bộ đề chuẩn Nhập môn ATTT là: Tạo khóa.",
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null
  },
  {
    "id": "q_330",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 330,
    "question": "Trong thuật toán RSA, tốc độ mã hoá và giải mã phụ thuộc vào yếu tố nào?",
    "options": [
      "Kích thước khóa",
      "Số nguyên tố p và q",
      "Phép cộng modulo",
      "Phép nhân modulo"
    ],
    "correct": 0,
    "explanation": "Áp dụng lũy thừa modulo trong RSA. Đáp án chuẩn: Kích thước khóa.",
    "is_calc": true,
    "calc_type": "dang_5",
    "calc_hint": "Dùng y = x^e mod n (mã hóa) hoặc x = y^d mod n (giải mã). Nếu mũ lớn, tách mũ thành lũy thừa của 2 rồi bấm ÷R n từng bước trên Casio 580.",
    "casio_solution": "📌 Ghi nhớ nhanh RSA:\n• Sinh khóa: n = p×q, φ(n) = (p-1)(q-1), chọn e nguyên tố cùng nhau với φ(n), e·d ≡ 1 (mod φ(n)).\n• Mã hóa: c = mᵉ mod n (dùng khóa công khai) | Giải mã: m = cᵈ mod n (dùng khóa bí mật).\n→ Đáp án: Kích thước khóa.",
    "calc_memorable": true,
    "calc_memorable_note": "Không nhiễu • Đáp án duy nhất"
  },
  {
    "id": "q_331",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 331,
    "question": "Trong thuật toán RSA, để giải mã một thông điệp được mã hoá c, ta tính m bằng công thức:",
    "options": [
      "m = c^d mod phi(n)",
      "m = c^d mod n",
      "m = ce mod phi(n)",
      "m = ce mod n"
    ],
    "correct": 1,
    "explanation": "Áp dụng lũy thừa modulo trong RSA. Đáp án chuẩn: m = c^d mod n.",
    "is_calc": true,
    "calc_type": "dang_5",
    "calc_hint": "Dùng y = x^e mod n (mã hóa) hoặc x = y^d mod n (giải mã). Nếu mũ lớn, tách mũ thành lũy thừa của 2 rồi bấm ÷R n từng bước trên Casio 580.",
    "casio_solution": "📌 Ghi nhớ nhanh RSA:\n• Sinh khóa: n = p×q, φ(n) = (p-1)(q-1), chọn e nguyên tố cùng nhau với φ(n), e·d ≡ 1 (mod φ(n)).\n• Mã hóa: c = mᵉ mod n (dùng khóa công khai) | Giải mã: m = cᵈ mod n (dùng khóa bí mật).\n→ Đáp án: m = c^d mod n.",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu na ná"
  },
  {
    "id": "q_332",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 332,
    "question": "Trong thuật toán RSA, độ dài khóa là một yếu tố quan trọng để đảm bảo tính an toàn của hệ thống: Độ dài khóa được đo bằng đơn vị gì?",
    "options": [
      "Bit",
      "Byte",
      "Megabyte",
      "Gigabyte"
    ],
    "correct": 0,
    "explanation": "Đáp án đúng theo bộ đề chuẩn Nhập môn ATTT là: Bit.",
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null
  },
  {
    "id": "q_333",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 333,
    "question": "Trong thực tế, RSA được sử dụng để bảo mật thông tin trong các ứng dụng nào?",
    "options": [
      "Email",
      "Các giao dịch ngân hàng trực tuyến",
      "Truyền thông trực tuyến",
      "Tất cả các phương tiện truyền thông trực tuyến"
    ],
    "correct": 3,
    "explanation": "Đáp án đúng theo bộ đề chuẩn Nhập môn ATTT là: Tất cả các phương tiện truyền thông trực tuyến.",
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null
  },
  {
    "id": "q_334",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 334,
    "question": "Với n = 35; e = 5; bản mã C = 10: Bản rõ (dùng RSA) là gì?",
    "options": [
      "3",
      "7",
      "8",
      "5"
    ],
    "correct": 3,
    "explanation": "Áp dụng lũy thừa modulo trong RSA. Đáp án chuẩn: 5.",
    "is_calc": true,
    "calc_type": "dang_5",
    "calc_hint": "Dùng y = x^e mod n (mã hóa) hoặc x = y^d mod n (giải mã). Nếu mũ lớn, tách mũ thành lũy thừa của 2 rồi bấm ÷R n từng bước trên Casio 580.",
    "casio_solution": "⚡ Giải mã RSA khi đề chỉ cho n = 35:\n• Tách n bằng Casio: bấm 35 [=] → [SHIFT][°'\"] (FACT) ⇒ 35 = 5×7 → φ(n) = 4×6 = 24\n• Tìm d: 5×5 [ALPHA][□/□] 24 [=] → R=1 ⇒ d = 5\n• Bấm trực tiếp (<10 số): 10 [x^■] 5 [ALPHA][□/□] 35 [=] → R = 5\n→ Bản rõ thu được là 5.",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu na ná"
  },
  {
    "id": "q_335",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 335,
    "question": "Với p = 11 và q = 17 và chọn e=7: Áp dụng thuật toán RSA trong đó plaintext message=88 và do đó tìm ciphertext:",
    "options": [
      "23",
      "64",
      "11",
      "54"
    ],
    "correct": 2,
    "explanation": "Áp dụng công thức sinh khóa RSA: n = p×q, φ(n) = (p-1)(q-1), e×d ≡ 1 (mod φ(n)). Đáp án: 11.",
    "is_calc": true,
    "calc_type": "dang_4",
    "calc_hint": "Tính n = p×q và φ(n) = (p-1)(q-1). Kiểm tra d bằng Casio: nhập e × d → ALPHA + ⌷/⌷ (÷R) φ(n) → =, đáp án nào ra R = 1 là đúng!",
    "casio_solution": "⚡ Mã hóa RSA: y = 88^7 mod 187 (với n = 11×17 = 187):\n• Tính 88^2 mod 187: bấm 88 [x²] [ALPHA][□/□] 187 [=] → R = 77\n• Tính 88^4 mod 187: bấm 77 [x²] [ALPHA][□/□] 187 [=] → R = 132\n• Gộp 7 = 4+2+1: bấm (132 × 77 × 88) [ALPHA][□/□] 187 [=] → R = 11\n→ Kết quả bản mã y = 11.",
    "calc_memorable": false,
    "calc_memorable_note": "Đáp án trùng với câu khác"
  },
  {
    "id": "q_336",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 336,
    "question": "Với p = 11 và q = 19 và chọn d=17: Áp dụng thuật toán RSA trong đó Cipher message=80 và do đó tìm thấy văn bản rõ là bao nhiêu:",
    "options": [
      "54",
      "43",
      "5",
      "24"
    ],
    "correct": 3,
    "explanation": "⚠️ Lưu ý đề gốc có lỗi đáp án: Tính đúng theo RSA: n = 11×19 = 209, x = 80^17 mod 209 = 119. Trong bộ đáp án gốc của đề đánh dấu phương án D (24).",
    "is_calc": true,
    "calc_type": "dang_5",
    "calc_hint": "Dùng y = x^e mod n (mã hóa) hoặc x = y^d mod n (giải mã). Nếu mũ lớn, tách mũ thành lũy thừa của 2 rồi bấm ÷R n từng bước trên Casio 580.",
    "casio_solution": "⚡ Giải mã RSA: x = 80^17 mod 209:\n• Tính 80^2 mod 209: bấm 80 [x²] [ALPHA][□/□] 209 [=] → R = 130\n• Tính 80^4 mod 209: bấm 130 [x²] [ALPHA][□/□] 209 [=] → R = 180\n• Tính 80^8 mod 209: bấm 180 [x²] [ALPHA][□/□] 209 [=] → R = 5\n• Tính 80^16 mod 209: bấm 5 [x²] [ALPHA][□/□] 209 [=] → R = 25\n• Gộp 17 = 16+1: bấm (25 × 80) [ALPHA][□/□] 209 [=] → R = 119\n⚠️ Tính chuẩn cho ra 119, nhưng theo đáp án đề gốc trường đánh dấu là 24.",
    "calc_memorable": true,
    "calc_memorable_note": "Không nhiễu • Đáp án duy nhất"
  },
  {
    "id": "q_337",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 337,
    "question": "Với p = 11 và q = 19 và chọn e=17: Áp dụng thuật toán RSA trong đó message=5 và tìm văn bản mật mã:",
    "options": [
      "C=80",
      "C=92",
      "C=56",
      "C=23"
    ],
    "correct": 0,
    "explanation": "Áp dụng công thức sinh khóa RSA: n = p×q, φ(n) = (p-1)(q-1), e×d ≡ 1 (mod φ(n)). Đáp án: C=80.",
    "is_calc": true,
    "calc_type": "dang_4",
    "calc_hint": "Tính n = p×q và φ(n) = (p-1)(q-1). Kiểm tra d bằng Casio: nhập e × d → ALPHA + ⌷/⌷ (÷R) φ(n) → =, đáp án nào ra R = 1 là đúng!",
    "casio_solution": "⚡ Mã hóa RSA: y = 5^17 mod 209 (với n = 11×19 = 209):\n• Tính 5^2 mod 209: bấm 5 [x²] [ALPHA][□/□] 209 [=] → R = 25\n• Tính 5^4 mod 209: bấm 25 [x²] [ALPHA][□/□] 209 [=] → R = 207\n• Tính 5^8 mod 209: bấm 207 [x²] [ALPHA][□/□] 209 [=] → R = 4\n• Tính 5^16 mod 209: bấm 4 [x²] [ALPHA][□/□] 209 [=] → R = 16\n• Gộp 17 = 16+1: bấm (16 × 5) [ALPHA][□/□] 209 [=] → R = 80\n→ Kết quả bản mã y = C=80.",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu na ná"
  },
  {
    "id": "q_338",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 338,
    "question": "Để tạo khóa trong thuật toán RSA, ta cần làm gì?",
    "options": [
      "Chọn hai số nguyên tố lớn",
      "Chọn hai số nguyên tố nhỏ",
      "Chọn hai số chẵn lớn",
      "Chọn hai số lẻ nhỏ"
    ],
    "correct": 0,
    "explanation": "Đáp án đúng theo bộ đề chuẩn Nhập môn ATTT là: Chọn hai số nguyên tố lớn.",
    "is_calc": false,
    "calc_type": null,
    "calc_hint": null
  },
  {
    "id": "q_339",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 339,
    "question": "cho bản rõ x = 25 khóa công khai n = 221, e = 37: Khi mã hóa bản rõ x với khóa trên theo hệ mã RSA ta sẽ thu được bản mã nào sau đây?",
    "options": [
      "10",
      "15",
      "55",
      "77"
    ],
    "correct": 3,
    "explanation": "Áp dụng lũy thừa modulo trong RSA. Đáp án chuẩn: 77.",
    "is_calc": true,
    "calc_type": "dang_5",
    "calc_hint": "Dùng y = x^e mod n (mã hóa) hoặc x = y^d mod n (giải mã). Nếu mũ lớn, tách mũ thành lũy thừa của 2 rồi bấm ÷R n từng bước trên Casio 580.",
    "casio_solution": "⚡ Mã hóa RSA: y = 25^37 mod 221:\n• Tính 25^2 mod 221: bấm 25 [x²] [ALPHA][□/□] 221 [=] → R = 183\n• Tính 25^4 mod 221: bấm 183 [x²] [ALPHA][□/□] 221 [=] → R = 118\n• Tính 25^8 mod 221: bấm 118 [x²] [ALPHA][□/□] 221 [=] → R = 1\n• Tính 25^16 mod 221: bấm 1 [x²] [ALPHA][□/□] 221 [=] → R = 1\n• Tính 25^32 mod 221: bấm 1 [x²] [ALPHA][□/□] 221 [=] → R = 1\n• Gộp 37 = 32+4+1: bấm (1 × 118 × 25) [ALPHA][□/□] 221 [=] → R = 77\n→ Kết quả bản mã y = 77.",
    "calc_memorable": false,
    "calc_memorable_note": "Đáp án trùng với câu khác"
  },
  {
    "id": "q_340",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 340,
    "question": "Cho bản mã y = 77 khóa riêng là p =13, q= 17, e =37: Khi giải mã bản mã y theo hệ RSA ta sẽ thu được bản rõ nào sau đây?",
    "options": [
      "13",
      "25",
      "17",
      "125"
    ],
    "correct": 1,
    "explanation": "Áp dụng lũy thừa modulo trong RSA. Đáp án chuẩn: 25.",
    "is_calc": true,
    "calc_type": "dang_5",
    "calc_hint": "Dùng y = x^e mod n (mã hóa) hoặc x = y^d mod n (giải mã). Nếu mũ lớn, tách mũ thành lũy thừa của 2 rồi bấm ÷R n từng bước trên Casio 580.",
    "casio_solution": "⚡ Giải mã RSA: x = 77^109 mod 221:\n• Tính n = 13×17 = 221, φ(n) = 12×16 = 192 → thử 37×109 ÷R 192 = R=1 ⇒ d = 109\n• Tính 77^2 mod 221: bấm 77 [x²] [ALPHA][□/□] 221 [=] → R = 183\n• Tính 77^4 mod 221: bấm 183 [x²] [ALPHA][□/□] 221 [=] → R = 118\n• Tính 77^8 mod 221: bấm 118 [x²] [ALPHA][□/□] 221 [=] → R = 1\n• Tính 77^16 mod 221: bấm 1 [x²] [ALPHA][□/□] 221 [=] → R = 1\n• Tính 77^32 mod 221: bấm 1 [x²] [ALPHA][□/□] 221 [=] → R = 1\n• Tính 77^64 mod 221: bấm 1 [x²] [ALPHA][□/□] 221 [=] → R = 1\n• Gộp 109 = 64+32+8+4+1: bấm (1 × 1 × 1 × 118 × 77) [ALPHA][□/□] 221 [=] → R = 25\n→ Kết quả bản rõ x = 25.",
    "calc_memorable": false,
    "calc_memorable_note": "Đáp án trùng với câu khác"
  },
  {
    "id": "q_341",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 341,
    "question": "Cho bản mã y = 168 khóa riêng là p = 13, q= 17, e =7: Khi giải mã bản mã y theo hệ RSA ta sẽ thu được bản rõ nào sau đây?",
    "options": [
      "13",
      "15",
      "20",
      "25"
    ],
    "correct": 3,
    "explanation": "Áp dụng lũy thừa modulo trong RSA. Đáp án chuẩn: 25.",
    "is_calc": true,
    "calc_type": "dang_5",
    "calc_hint": "Dùng y = x^e mod n (mã hóa) hoặc x = y^d mod n (giải mã). Nếu mũ lớn, tách mũ thành lũy thừa của 2 rồi bấm ÷R n từng bước trên Casio 580.",
    "casio_solution": "⚡ Giải mã RSA: x = 168^55 mod 221:\n• Tính n = 13×17 = 221, φ(n) = 12×16 = 192 → thử 7×55 ÷R 192 = R=1 ⇒ d = 55\n• Tính 168^2 mod 221: bấm 168 [x²] [ALPHA][□/□] 221 [=] → R = 157\n• Tính 168^4 mod 221: bấm 157 [x²] [ALPHA][□/□] 221 [=] → R = 118\n• Tính 168^8 mod 221: bấm 118 [x²] [ALPHA][□/□] 221 [=] → R = 1\n• Tính 168^16 mod 221: bấm 1 [x²] [ALPHA][□/□] 221 [=] → R = 1\n• Tính 168^32 mod 221: bấm 1 [x²] [ALPHA][□/□] 221 [=] → R = 1\n• Gộp 55 = 32+16+4+2+1: bấm (1 × 1 × 118 × 157 × 168) [ALPHA][□/□] 221 [=] → R = 25\n→ Kết quả bản rõ x = 25.",
    "calc_memorable": false,
    "calc_memorable_note": "Đáp án trùng với câu khác"
  },
  {
    "id": "q_342",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 342,
    "question": "Cho bản rõ x = 12 khóa công khai n = 77, e = 7: Khi mã hóa bản rõ x với khóa trên theo hệ mã RSA ta sẽ thu được bản mã nào sau đây?",
    "options": [
      "10",
      "12",
      "70",
      "67"
    ],
    "correct": 1,
    "explanation": "Áp dụng lũy thừa modulo trong RSA. Đáp án chuẩn: 12.",
    "is_calc": true,
    "calc_type": "dang_5",
    "calc_hint": "Dùng y = x^e mod n (mã hóa) hoặc x = y^d mod n (giải mã). Nếu mũ lớn, tách mũ thành lũy thừa của 2 rồi bấm ÷R n từng bước trên Casio 580.",
    "casio_solution": "⚡ Mã hóa RSA: y = 12^7 mod 77:\n• Bấm trực tiếp (<10 số): 12 [x^■] 7 [ALPHA][□/□] 77 [=] → R = 12\n→ Kết quả bản mã y = 12.",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu & trùng câu khác"
  },
  {
    "id": "q_343",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 343,
    "question": "Cho bản mã y = 12 khóa riêng là p = 13, q= 7, e =7: Khi giải mã bản mã y với khóa trên theo hệ RSA ta sẽ thu được bản rõ nào sau đây?",
    "options": [
      "5",
      "10",
      "12",
      "72"
    ],
    "correct": 2,
    "explanation": "Áp dụng lũy thừa modulo trong RSA. Đáp án chuẩn: 12.",
    "is_calc": true,
    "calc_type": "dang_5",
    "calc_hint": "Dùng y = x^e mod n (mã hóa) hoặc x = y^d mod n (giải mã). Nếu mũ lớn, tách mũ thành lũy thừa của 2 rồi bấm ÷R n từng bước trên Casio 580.",
    "casio_solution": "⚡ Giải mã RSA: x = 12^31 mod 91:\n• Tính n = 13×7 = 91, φ(n) = 12×6 = 72 → thử 7×31 ÷R 72 = R=1 ⇒ d = 31\n• Tính 12^2 mod 91: bấm 12 [x²] [ALPHA][□/□] 91 [=] → R = 53\n• Tính 12^4 mod 91: bấm 53 [x²] [ALPHA][□/□] 91 [=] → R = 79\n• Tính 12^8 mod 91: bấm 79 [x²] [ALPHA][□/□] 91 [=] → R = 53\n• Tính 12^16 mod 91: bấm 53 [x²] [ALPHA][□/□] 91 [=] → R = 79\n• Gộp 31 = 16+8+4+2+1: bấm (79 × 53 × 79 × 53 × 12) [ALPHA][□/□] 91 [=] → R = 12\n→ Kết quả bản rõ x = 12.",
    "calc_memorable": false,
    "calc_memorable_note": "Có đáp án nhiễu & trùng câu khác"
  },
  {
    "id": "q_344",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 344,
    "question": "Cho bản mã y = 2 khóa riêng là p = 3, q = 7, e = 5: Khi giải mã bản mã y với khóa trên theo hệ RSA ta sẽ thu được bản rõ nào sau đây?",
    "options": [
      "2",
      "11",
      "15",
      "39"
    ],
    "correct": 1,
    "explanation": "Áp dụng lũy thừa modulo trong RSA. Đáp án chuẩn: 11.",
    "is_calc": true,
    "calc_type": "dang_5",
    "calc_hint": "Dùng y = x^e mod n (mã hóa) hoặc x = y^d mod n (giải mã). Nếu mũ lớn, tách mũ thành lũy thừa của 2 rồi bấm ÷R n từng bước trên Casio 580.",
    "casio_solution": "⚡ Giải mã RSA: x = 2^5 mod 21:\n• Tính n = 3×7 = 21, φ(n) = 2×6 = 12 → thử 5×5 ÷R 12 = R=1 ⇒ d = 5\n• Bấm trực tiếp (<10 số): 2 [x^■] 5 [ALPHA][□/□] 21 [=] → R = 11\n→ Kết quả bản rõ x = 11.",
    "calc_memorable": false,
    "calc_memorable_note": "Đáp án trùng với câu khác"
  },
  {
    "id": "q_345",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 345,
    "question": "Cho bản rõ x = 11 khóa công khai n = 21, e = 5: Khi mã hóa bản rõ x với khóa trên theo hệ mã RSA ta sẽ thu được bản mã nào sau đây?",
    "options": [
      "2",
      "11",
      "25",
      "60"
    ],
    "correct": 0,
    "explanation": "Áp dụng lũy thừa modulo trong RSA. Đáp án chuẩn: 2.",
    "is_calc": true,
    "calc_type": "dang_5",
    "calc_hint": "Dùng y = x^e mod n (mã hóa) hoặc x = y^d mod n (giải mã). Nếu mũ lớn, tách mũ thành lũy thừa của 2 rồi bấm ÷R n từng bước trên Casio 580.",
    "casio_solution": "⚡ Mã hóa RSA: y = 11^5 mod 21:\n• Bấm trực tiếp (<10 số): 11 [x^■] 5 [ALPHA][□/□] 21 [=] → R = 2\n→ Kết quả bản mã y = 2.",
    "calc_memorable": false,
    "calc_memorable_note": "Đáp án trùng với câu khác"
  },
  {
    "id": "q_346",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 346,
    "question": "Cho bản mã y = 15 khóa riêng là p = 3, q = 7, e = 5: Khi giải mã bản mã y với khóa trên theo hệ RSA ta sẽ thu được bản rõ nào sau đây?",
    "options": [
      "7",
      "5",
      "15",
      "25"
    ],
    "correct": 2,
    "explanation": "Áp dụng lũy thừa modulo trong RSA. Đáp án chuẩn: 15.",
    "is_calc": true,
    "calc_type": "dang_5",
    "calc_hint": "Dùng y = x^e mod n (mã hóa) hoặc x = y^d mod n (giải mã). Nếu mũ lớn, tách mũ thành lũy thừa của 2 rồi bấm ÷R n từng bước trên Casio 580.",
    "casio_solution": "⚡ Giải mã RSA: x = 15^5 mod 21:\n• Tính n = 3×7 = 21, φ(n) = 2×6 = 12 → thử 5×5 ÷R 12 = R=1 ⇒ d = 5\n• Bấm trực tiếp (<10 số): 15 [x^■] 5 [ALPHA][□/□] 21 [=] → R = 15\n→ Kết quả bản rõ x = 15.",
    "calc_memorable": false,
    "calc_memorable_note": "Đáp án trùng với câu khác"
  },
  {
    "id": "q_347",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 347,
    "question": "Cho bản rõ x = 15 khóa công khai n = 21, e = 5: Khi mã hóa bản rõ x với khóa trên theo hệ mã RSA ta sẽ thu được bản mã nào sau đây?",
    "options": [
      "5",
      "7",
      "15",
      "25"
    ],
    "correct": 2,
    "explanation": "Áp dụng lũy thừa modulo trong RSA. Đáp án chuẩn: 15.",
    "is_calc": true,
    "calc_type": "dang_5",
    "calc_hint": "Dùng y = x^e mod n (mã hóa) hoặc x = y^d mod n (giải mã). Nếu mũ lớn, tách mũ thành lũy thừa của 2 rồi bấm ÷R n từng bước trên Casio 580.",
    "casio_solution": "⚡ Mã hóa RSA: y = 15^5 mod 21:\n• Bấm trực tiếp (<10 số): 15 [x^■] 5 [ALPHA][□/□] 21 [=] → R = 15\n→ Kết quả bản mã y = 15.",
    "calc_memorable": false,
    "calc_memorable_note": "Đáp án trùng với câu khác"
  },
  {
    "id": "q_348",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 348,
    "question": "Cho bản mã y = 20 khóa riêng là p = 3, q = 11, e = 7: Khi giải mã bản mã y với khóa trên theo hệ RSA ta sẽ thu được bản rõ nào sau đây?",
    "options": [
      "10",
      "14",
      "20",
      "35"
    ],
    "correct": 1,
    "explanation": "Áp dụng lũy thừa modulo trong RSA. Đáp án chuẩn: 14.",
    "is_calc": true,
    "calc_type": "dang_5",
    "calc_hint": "Dùng y = x^e mod n (mã hóa) hoặc x = y^d mod n (giải mã). Nếu mũ lớn, tách mũ thành lũy thừa của 2 rồi bấm ÷R n từng bước trên Casio 580.",
    "casio_solution": "⚡ Giải mã RSA: x = 20^3 mod 33:\n• Tính n = 3×11 = 33, φ(n) = 2×10 = 20 → thử 7×3 ÷R 20 = R=1 ⇒ d = 3\n• Bấm trực tiếp (<10 số): 20 [x^■] 3 [ALPHA][□/□] 33 [=] → R = 14\n→ Kết quả bản rõ x = 14.",
    "calc_memorable": false,
    "calc_memorable_note": "Đáp án trùng với câu khác"
  },
  {
    "id": "q_349",
    "source": "Nhập môn ATTT (Chuẩn)",
    "num": 349,
    "question": "Cho bản rõ x = 14 khóa công khai n = 33, e = 7: Khi mã hóa bản rõ x với khóa trên theo hệ mã RSA ta sẽ thu được bản mã nào sau đây?",
    "options": [
      "10",
      "14",
      "20",
      "35"
    ],
    "correct": 2,
    "explanation": "Áp dụng lũy thừa modulo trong RSA. Đáp án chuẩn: 20.",
    "is_calc": true,
    "calc_type": "dang_5",
    "calc_hint": "Dùng y = x^e mod n (mã hóa) hoặc x = y^d mod n (giải mã). Nếu mũ lớn, tách mũ thành lũy thừa của 2 rồi bấm ÷R n từng bước trên Casio 580.",
    "casio_solution": "⚡ Mã hóa RSA: y = 14^7 mod 33:\n• Bấm trực tiếp (<10 số): 14 [x^■] 7 [ALPHA][□/□] 33 [=] → R = 20\n→ Kết quả bản mã y = 20.",
    "calc_memorable": false,
    "calc_memorable_note": "Đáp án trùng với câu khác"
  }
];
