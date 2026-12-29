// Dữ liệu bài giảng. Sửa file này để thêm/sửa bài; không cần đụng vào giao diện.
window.LECTURES = [
  {
    "week": 1,
    "title": "Câu hỏi nghiên cứu, dữ liệu, khẳng định",
    "status": "Đã bổ sung từ slide; slide dài chỉ đọc phần đầu, slide mã và một số slide ngắn bỏ qua. Hãy ôn kèm tài liệu gốc.",
    "tldr": [
      "Bắt đầu từ câu hỏi, không từ bảng",
      "Dữ liệu là sản phẩm của quá trình tạo dữ liệu",
      "Sức mạnh khẳng định phụ thuộc thiết kế, không chỉ số hàng"
    ],
    "concepts": [
      {
        "term": "Đơn vị quan sát",
        "def": "Đối tượng mà một hàng ghi lại; chưa chắc là đơn vị độc lập (đo lặp)"
      },
      {
        "term": "Kiểu biến",
        "def": "Phân loại (danh nghĩa, thứ bậc) hoặc số (rời rạc, liên tục)"
      },
      {
        "term": "Loại khẳng định",
        "def": "Mô tả, khái quát, liên hệ, nhân quả, dự đoán"
      },
      {
        "term": "Chuỗi suy luận",
        "def": "Câu hỏi → đơn vị, biến → quá trình tạo dữ liệu → dữ liệu → phân tích → khẳng định"
      },
      {
        "term": "Tóm tắt và tổng quát hóa",
        "def": "Chỉ nói về đơn vị đã quan sát; hoặc mở rộng sang tập rộng hơn"
      },
      {
        "term": "Dự đoán",
        "def": "Đích là giá trị chưa biết của một trường hợp cụ thể, không phải đặc trưng quần thể"
      },
      {
        "term": "Khung dữ liệu",
        "def": "Hàng là quan sát, cột là biến, ô là giá trị"
      },
      {
        "term": "Cầu nối pandas",
        "def": "head: vài hàng đầu; shape: hàng × cột; columns: tên biến; dtypes: kiểu lưu trữ"
      }
    ],
    "formulas": [],
    "trap": "Cột số vẫn có thể là mã hoặc thang thứ bậc. Ô thiếu khác số 0.",
    "example": "40 người, 5 lượt ở 20 và 24 °C, 4 lượt ở 28 °C: 40×14 = 560 lượt đo.",
    "sections": [
      {
        "title": "Lưu ý",
        "items": [
          "Nhiều hàng hơn không luôn là bằng chứng mạnh hơn: 100 thiết bị × 1.000 lần đo chỉ có 100 cụm độc lập",
          "Trung bình của các trung bình chỉ khác trung bình gộp khi trọng số khác nhau, ví dụ số phép đo mỗi máy không bằng nhau",
          "Từ liên hệ sang nhân quả phải đổi thiết kế, không chỉ đổi tên cột"
        ]
      },
      {
        "title": "Ví dụ trong slide",
        "items": [
          "number (không có, nhỏ, lớn) là thứ bậc; term 60 là số tháng, rời rạc; state là danh nghĩa",
          "Bảng sinh viên–học phần–học kỳ: một hàng không phải một sinh viên",
          "40 pin × 3 cảm biến, đo 10 phút một lần: mức chi tiết pin × cảm biến × thời điểm"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mã người dùng lưu dạng số nguyên là biến gì về thống kê?",
        "answer": "Phân loại danh nghĩa",
        "wrong": [
          "Số rời rạc",
          "Số liên tục"
        ],
        "explain": "Kiểu lưu trữ không quyết định loại biến."
      },
      {
        "q": "Đoán một thư mới có phải thư rác là khẳng định loại nào?",
        "answer": "Dự đoán",
        "wrong": [
          "Tổng quát hóa",
          "Tóm tắt"
        ],
        "explain": "Đích là một trường hợp cụ thể."
      },
      {
        "q": "Cột chỉ có 1 đến 5, không có mô tả. Loại biến?",
        "answer": "Chưa đủ thông tin",
        "wrong": [
          "Số rời rạc",
          "Thứ bậc"
        ],
        "explain": "Cách lưu không cho biết ý nghĩa."
      }
    ],
    "symbols": []
  },
  {
    "week": 2,
    "title": "Tóm tắt dữ liệu",
    "status": "Đã bổ sung từ slide; slide dài chỉ đọc phần đầu, slide mã và một số slide ngắn bỏ qua. Hãy ôn kèm tài liệu gốc.",
    "tldr": [
      "Loại biến và câu hỏi quyết định cách tóm tắt",
      "Mô tả hình dạng, trung tâm, độ phân tán, giá trị bất thường",
      "Mẫu số là một phần của câu hỏi tỉ lệ"
    ],
    "concepts": [
      {
        "term": "Trung bình, SD",
        "def": "Nhạy với giá trị cực trị"
      },
      {
        "term": "Trung vị, IQR",
        "def": "Ít nhạy với cực trị hơn"
      },
      {
        "term": "Đổi đơn vị Y=aX+b",
        "def": "Vị trí đổi theo a·+b; SD, IQR nhân |a|"
      },
      {
        "term": "Phân phối biên và có điều kiện",
        "def": "Một biến không cố định biến kia; một biến trong một mức của biến kia"
      },
      {
        "term": "Liên hệ mô tả",
        "def": "Phân phối có điều kiện đổi theo mức của biến còn lại"
      },
      {
        "term": "Biểu đồ cột và histogram",
        "def": "Mức phân loại; khoảng trên thang số"
      },
      {
        "term": "Mô tả phân phối",
        "def": "Hình dạng, trung tâm, độ phân tán, quan sát bất thường"
      },
      {
        "term": "Râu biểu đồ hộp",
        "def": "Tới quan sát xa nhất còn trong 1,5 IQR, không mặc định là min, max"
      }
    ],
    "formulas": [
      "x̄ = Σxᵢ/n",
      "s² = Σ(xᵢ − x̄)²/(n−1) ; s = √s²",
      "Σ(xᵢ−c)² = Σ(xᵢ−x̄)² + n(c−x̄)²",
      "IQR = Q3 − Q1",
      "Ngoại lai: x < Q1 − 1,5·IQR hoặc x > Q3 + 1,5·IQR",
      "Y = aX+b: ȳ = a·x̄+b ; s_Y = |a|·s_X ; IQR_Y = |a|·IQR_X"
    ],
    "trap": "Tỉ lệ toàn bộ, theo hàng, theo cột khác nghĩa nhau. Cùng trung bình và SD chưa chắc cùng phân phối.",
    "example": "Sửa giá trị lớn nhất 9 thành 30: trung vị, IQR có thể giữ nguyên, trung bình tăng.",
    "sections": [
      {
        "title": "Lưu ý",
        "items": [
          "Trung bình tối thiểu tổng bình phương sai số; trung vị gắn với sai số tuyệt đối",
          "Phân phối lệch không có nghĩa luôn phải dùng trung vị: tùy mục tiêu",
          "Trung bình = trung vị chưa suy ra đối xứng: (−4, −1, 0, 2, 3)"
        ]
      },
      {
        "title": "Ví dụ trong slide",
        "items": [
          "Titanic: người lớn 654/2092 ≈ 31,3%, trẻ em 57/109 ≈ 52,3%; trong số sống sót, người lớn 654/711 ≈ 92%",
          "Dãy 8,11,7,7,8,11,9,6,10,7,9: x̄≈8,455, Med 8, s≈1,695, IQR 2,5; đổi 6 thành −200: x̄≈−10,27, s≈62,9, Med và IQR giữ nguyên",
          "Thi bù: 24 người TB 74, thêm 64 điểm: TB 73,6, s≈8,94",
          "Q1 72,5, Q3 82,5: hàng rào 57,5 và 97,5; điểm 57 là ngoại lai, râu dưới dừng ở 66"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Đại lượng nào ít bị ngoại lai kéo lệch nhất?",
        "answer": "Trung vị",
        "wrong": [
          "Trung bình",
          "Khoảng biến thiên"
        ],
        "explain": "Trung vị dựa trên vị trí."
      },
      {
        "q": "Trong số người sống sót, tỉ lệ người lớn có mẫu số là?",
        "answer": "Tổng người sống sót",
        "wrong": [
          "Tổng người lớn",
          "Tổng hành khách"
        ],
        "explain": "Điều kiện hóa trên nhóm sống sót."
      },
      {
        "q": "Y = −2X + 3 thì SD của Y bằng?",
        "answer": "2 lần SD của X",
        "wrong": [
          "−2 lần SD của X",
          "2 lần SD cộng 3"
        ],
        "explain": "SD nhân |a|, không chịu b."
      }
    ],
    "symbols": [
      [
        "n",
        "số quan sát"
      ],
      [
        "xᵢ",
        "giá trị quan sát thứ i"
      ],
      [
        "x̄",
        "trung bình mẫu"
      ],
      [
        "Σ",
        "tổng theo mọi i"
      ],
      [
        "s², s",
        "phương sai mẫu, độ lệch chuẩn mẫu (s_X, s_Y: của X, của Y)"
      ],
      [
        "c",
        "một hằng số bất kỳ"
      ],
      [
        "Q1, Q3",
        "tứ phân vị thứ nhất, thứ ba"
      ],
      [
        "IQR",
        "khoảng tứ phân vị"
      ],
      [
        "a, b",
        "hằng số đổi đơn vị trong Y = aX+b (a nhân, b cộng)"
      ],
      [
        "ȳ",
        "trung bình của Y"
      ]
    ]
  },
  {
    "week": 3,
    "title": "Biểu đồ và điều kiện hóa",
    "status": "Đã bổ sung từ slide; slide dài chỉ đọc phần đầu, slide mã và một số slide ngắn bỏ qua. Hãy ôn kèm tài liệu gốc.",
    "tldr": [
      "Biểu đồ = dữ liệu + ánh xạ + dạng hình học",
      "Lọc giữ hàng; nhóm đổi cách áp dụng phép tóm tắt",
      "Tóm tắt gộp và có điều kiện có thể kết luận khác nhau"
    ],
    "concepts": [
      {
        "term": "Ánh xạ",
        "def": "Biến điều khiển đặc trưng trực quan; khác với thiết lập giá trị cố định"
      },
      {
        "term": "Nghịch lý Simpson",
        "def": "Đảo chiều khi so sánh gộp và theo nhóm"
      },
      {
        "term": "Ngữ pháp đồ họa",
        "def": "Dữ liệu + ánh xạ + dạng hình học + nhóm hoặc ô (khi cần)"
      },
      {
        "term": "Dạng hình học",
        "def": "Điểm: từng quan sát; đường: thứ tự có ý nghĩa; cột: đếm, tỉ lệ; histogram, hộp: phân phối"
      },
      {
        "term": "Điều kiện hóa",
        "def": "Xem một biến hoặc liên hệ trong từng mức của biến khác"
      },
      {
        "term": "Lọc và nhóm",
        "def": "Lọc giảm số hàng, giữ số cột; nhóm áp phép tóm tắt cho từng mức"
      },
      {
        "term": "and, or",
        "def": "Giao: chặt hơn; hợp: rộng hơn"
      }
    ],
    "formulas": [
      "Tỉ lệ gộp = Σ (tỉ trọng nhóm × tỉ lệ trong nhóm)"
    ],
    "trap": "Cắt trục tung làm phóng đại chênh lệch. Điều kiện hóa không tự chứng minh nhân quả.",
    "example": "Cột 98 và 102, đáy 97: phần nhìn thấy cao 1 và 5.",
    "sections": [
      {
        "title": "Lưu ý",
        "items": [
          "Không nối đường giữa các cá thể khác nhau dù trục x có thứ tự",
          "Thêm nhiều lớp không luôn tốt hơn",
          "Lọc trước khi đếm khác lọc sau khi đếm",
          "Trung bình của biến True/False là tỉ lệ thỏa điều kiện",
          "Đổi nhãn trục không cần đổi tên biến",
          "Điều kiện hóa làm liên hệ rõ hơn vẫn chưa chứng minh nhân quả"
        ]
      },
      {
        "title": "Ví dụ trong slide",
        "items": [
          "Simpson: dễ A 81/90, B 19/20; khó A 1/10, B 16/80; gộp A 82%, B 35%",
          "Chim trên 4000 g: gộp 172/342 ≈ 50,3%; Adelie 23,2%, Chinstrap 22,1%, Gentoo 99,2%",
          "Độ trễ 100 lên 104 ms, trục bắt đầu 98 ms làm phóng đại"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Trục tung bắt đầu ở 97, hai cột 98 và 102 có tỉ số chiều cao nhìn thấy là?",
        "answer": "5",
        "wrong": [
          "102/98",
          "4"
        ],
        "explain": "(102−97)/(98−97) = 5."
      },
      {
        "q": "Muốn thời gian ngủ trung bình của từng chế độ ăn thì?",
        "answer": "Nhóm theo chế độ ăn",
        "wrong": [
          "Lọc một chế độ ăn",
          "Sắp xếp"
        ],
        "explain": "Cùng phép tóm tắt cho mọi mức."
      },
      {
        "q": "Tô mọi điểm cùng một màu xanh cố định là?",
        "answer": "Thiết lập",
        "wrong": [
          "Ánh xạ",
          "Điều kiện hóa"
        ],
        "explain": "Không biến nào điều khiển màu."
      }
    ],
    "symbols": [
      [
        "Tỉ trọng nhóm",
        "phần của nhóm trong toàn bộ dữ liệu"
      ],
      [
        "Tỉ lệ trong nhóm",
        "tỉ lệ kết quả đang xét, tính riêng trong nhóm đó"
      ]
    ]
  },
  {
    "week": 4,
    "title": "Tương quan và hồi quy tuyến tính",
    "status": "Đã bổ sung từ slide; slide dài chỉ đọc phần đầu, slide mã và một số slide ngắn bỏ qua. Hãy ôn kèm tài liệu gốc.",
    "tldr": [
      "Xem biểu đồ trước khi đọc con số",
      "r đo hướng và độ mạnh liên hệ tuyến tính",
      "Bình phương tối thiểu làm nhỏ nhất Σeᵢ²"
    ],
    "concepts": [
      {
        "term": "Phần dư",
        "def": "Quan sát trừ dự đoán"
      },
      {
        "term": "Biến chỉ báo",
        "def": "D = 0/1; mô hình chung cho hai đường song song"
      },
      {
        "term": "Hồi quy bội",
        "def": "Đọc mỗi hệ số khi giữ các biến khác cố định"
      },
      {
        "term": "Đọc biểu đồ phân tán",
        "def": "Hướng, dạng, độ mạnh, quan sát bất thường"
      },
      {
        "term": "Đòn bẩy cao",
        "def": "x rất xa trung tâm, có thể đảo dấu r và hệ số góc"
      },
      {
        "term": "Ngoại suy",
        "def": "Dự đoán xa ngoài phạm vi dữ liệu, không đáng tin"
      },
      {
        "term": "Biểu đồ phần dư",
        "def": "Đường cong: chưa tuyến tính; hình phễu: độ biến thiên đổi theo x"
      },
      {
        "term": "Mức tham chiếu",
        "def": "Mức ứng với D = 0"
      }
    ],
    "formulas": [
      "r = 1/(n−1) · Σ[(xᵢ−x̄)/s_x]·[(yᵢ−ȳ)/s_y]",
      "ŷ = b₀ + b₁x ; eᵢ = yᵢ − ŷᵢ",
      "b₁ = Sxy/Sxx = r·(s_y/s_x)",
      "b₀ = ȳ − b₁x̄",
      "SSE = Σ(yᵢ − ŷᵢ)²",
      "Σeᵢ = 0 ; Σxᵢeᵢ = 0",
      "ŷ = b₀ + b₁x₁ + … + b_p x_p"
    ],
    "trap": "r = 0 không có nghĩa là độc lập (y = x² đối xứng). Hệ số từ dữ liệu quan sát không tự là nhân quả.",
    "example": "x = −2..2, y = x²: r = 0 dù y xác định hoàn toàn bởi x.",
    "sections": [
      {
        "title": "Lưu ý",
        "items": [
          "Đổi x thành a+bx: b > 0 giữ r, b < 0 đổi dấu r",
          "Hệ số góc phụ thuộc đơn vị, r thì không",
          "Hệ số chặn có thể không có ý nghĩa thực tế",
          "Slide đặt D=1 cho bìa mềm, đề ôn mẫu 4.2 đặt D=1 cho bìa cứng: luôn đọc quy ước của đề"
        ]
      },
      {
        "title": "Ví dụ trong slide",
        "items": [
          "ŷ = 64,68 − 0,62x; x=81, y=10,3: ŷ=14,46, e=−4,16",
          "x̄=86,01, s_x=3,73, ȳ=11,35, s_y=3,10, r=−0,75: b₁≈−0,62",
          "Thêm điểm (10, 0): r từ 0,995 thành −0,259",
          "weight = 197,96 + 0,72·volume − 184,05·D; bìa mềm 600 cm³: 445,91 g",
          "price = −24,5 + 1,64·food + 1,88·decor; (24, 20): 52,46; giá 60 thì e = 7,54",
          "Gộp hai nhóm: hệ số x là 2,343; giữ nhóm: −1"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Nhân mọi y với 10, đại lượng nào giữ nguyên?",
        "answer": "Hệ số tương quan",
        "wrong": [
          "Hệ số góc",
          "Tổng bình phương phần dư"
        ],
        "explain": "r không có đơn vị."
      },
      {
        "q": "Phần dư âm nghĩa là điểm?",
        "answer": "Nằm dưới đường hồi quy",
        "wrong": [
          "Nằm trên đường hồi quy",
          "Là ngoại lai"
        ],
        "explain": "e = y − ŷ < 0."
      },
      {
        "q": "Thêm biến x₂, hệ số x₁ đổi nhiều vì?",
        "answer": "Hai mô hình trả lời hai câu hỏi khác nhau",
        "wrong": [
          "Phần mềm tính sai",
          "Đã chứng minh nhân quả"
        ],
        "explain": "Một bên giữ x₂ cố định."
      }
    ],
    "symbols": [
      [
        "r",
        "hệ số tương quan Pearson, từ −1 đến 1"
      ],
      [
        "x, y",
        "biến dự đoán, biến kết quả"
      ],
      [
        "x̄, ȳ",
        "trung bình của x, y"
      ],
      [
        "s_x, s_y",
        "độ lệch chuẩn mẫu của x, y"
      ],
      [
        "n",
        "số cặp quan sát"
      ],
      [
        "ŷ",
        "giá trị dự đoán"
      ],
      [
        "b₀",
        "hệ số chặn: ŷ khi các biến dự đoán bằng 0"
      ],
      [
        "b₁",
        "hệ số góc: ŷ đổi bao nhiêu khi x tăng 1 đơn vị"
      ],
      [
        "b_p, x_p",
        "hệ số và biến dự đoán thứ p"
      ],
      [
        "eᵢ",
        "phần dư: quan sát trừ dự đoán"
      ],
      [
        "Sxx",
        "Σ(xᵢ−x̄)²"
      ],
      [
        "Sxy",
        "Σ(xᵢ−x̄)(yᵢ−ȳ)"
      ],
      [
        "SSE",
        "tổng bình phương phần dư"
      ]
    ]
  },
  {
    "week": 5,
    "title": "Biến cố và xác suất có điều kiện",
    "status": "Đã bổ sung từ slide; slide dài chỉ đọc phần đầu, slide mã và một số slide ngắn bỏ qua. Hãy ôn kèm tài liệu gốc.",
    "tldr": [
      "Quy tắc cộng, nhân, phần bù",
      "Độc lập khác xung khắc",
      "Xác suất toàn phần và Bayes để suy ngược nguyên nhân"
    ],
    "concepts": [
      {
        "term": "Độc lập",
        "def": "P(A∩B) = P(A)P(B)"
      },
      {
        "term": "Xung khắc",
        "def": "P(A∩B) = 0"
      },
      {
        "term": "Phép thử, biến cố",
        "def": "Lặp lại được, biết tập kết quả, chưa biết kết quả cụ thể; biến cố là tập con của Ω"
      },
      {
        "term": "Biến cố đối",
        "def": "Xung khắc và hợp lại bằng Ω; xung khắc chưa chắc đối"
      },
      {
        "term": "Phân hoạch",
        "def": "Các biến cố đôi một xung khắc, hợp bằng Ω"
      },
      {
        "term": "Bayes",
        "def": "Cập nhật xác suất nguyên nhân sau khi thấy kết quả"
      }
    ],
    "formulas": [
      "P(A đối) = 1 − P(A)",
      "P(A∪B) = P(A)+P(B)−P(A∩B)",
      "P(A|B) = P(A∩B)/P(B)",
      "P(A∩B) = P(A)·P(B|A)",
      "Độc lập: P(A∩B) = P(A)·P(B)",
      "Xung khắc: P(A∩B) = 0",
      "P(B) = Σ P(B|Aᵢ)·P(Aᵢ)",
      "Bayes: P(Aⱼ|B) = P(B|Aⱼ)P(Aⱼ) / Σ P(B|Aᵢ)P(Aᵢ)",
      "P(ít nhất một, n lần độc lập) = 1 − (1−p)ⁿ"
    ],
    "trap": "Hai biến cố xung khắc có xác suất dương thì không độc lập. Đừng đảo P(A|B) thành P(B|A).",
    "example": "100 mối hàn, A đánh dấu 20, B 30, cả hai 6: 0,06 = 0,2×0,3 nên độc lập, không xung khắc.",
    "sections": [
      {
        "title": "Lưu ý",
        "items": [
          "Không nhân xác suất như độc lập khi chưa có cơ sở (vụ Sally Clark)",
          "Tổng n·p không bằng P(ít nhất một) và có thể vượt 1"
        ]
      },
      {
        "title": "Ví dụ giải trong slide",
        "items": [
          "Dây chuyền A 60% lỗi 2%, B 40% lỗi 5%: P(lỗi)=0,032; P(B|lỗi)=0,625",
          "Nhiễm 10%, P(dương)=0,234: P(nhiễm|dương)≈0,423",
          "De Méré: 1−(5/6)⁴≈0,518 ; 1−(35/36)²⁴≈0,491",
          "p=0,02, muốn P(ít nhất một lỗi)>0,5 cần n=35",
          "Chuyển bi: P(trắng)=5/21 ; P(chuyển trắng | lấy trắng)=4/5"
        ]
      }
    ],
    "quiz": [
      {
        "q": "A, B xung khắc, xác suất dương. Kết luận?",
        "answer": "Không độc lập",
        "wrong": [
          "Độc lập",
          "P(A∪B) = 1"
        ],
        "explain": "P(A∩B) = 0 ≠ P(A)P(B)."
      },
      {
        "q": "p = 0,02, 10 mô-đun độc lập. P(ít nhất một lỗi)?",
        "answer": "1 − 0,98¹⁰",
        "wrong": [
          "10 × 0,02",
          "0,02¹⁰"
        ],
        "explain": "Dùng phần bù."
      },
      {
        "q": "P(Internet ∪ TV) khi có 13/137 hộ không dùng gì?",
        "answer": "124/137",
        "wrong": [
          "13/137",
          "69/137"
        ],
        "explain": "1 − 13/137."
      }
    ],
    "symbols": [
      [
        "A, B",
        "các biến cố"
      ],
      [
        "A đối",
        "biến cố A không xảy ra"
      ],
      [
        "A∪B",
        "A hoặc B (ít nhất một)"
      ],
      [
        "A∩B",
        "cả A và B"
      ],
      [
        "P(A|B)",
        "xác suất của A khi biết B đã xảy ra"
      ],
      [
        "Aᵢ, Aⱼ",
        "các phần của một phân hoạch (các nguyên nhân)"
      ],
      [
        "p",
        "xác suất xảy ra trong mỗi lần"
      ],
      [
        "n",
        "số lần thử độc lập"
      ]
    ]
  },
  {
    "week": 6,
    "title": "Biến ngẫu nhiên rời rạc",
    "status": "Đã bổ sung từ slide; slide dài chỉ đọc phần đầu, slide mã và một số slide ngắn bỏ qua. Hãy ôn kèm tài liệu gốc.",
    "tldr": [
      "pmf: xác suất tại từng giá trị; cdf: không vượt quá ngưỡng",
      "Đều rời rạc, Bernoulli, nhị thức, siêu bội, Poisson",
      "Biết thêm điều kiện thì phải chuẩn hóa lại"
    ],
    "concepts": [
      {
        "term": "Nhị thức",
        "def": "n lần thử độc lập, cùng p (lấy có hoàn lại)"
      },
      {
        "term": "Siêu bội",
        "def": "Lấy không hoàn lại từ lô hữu hạn"
      },
      {
        "term": "Poisson",
        "def": "Đếm số lần xảy ra; tham số λ theo khoảng quan sát"
      },
      {
        "term": "Biến ngẫu nhiên",
        "def": "Hàm gán số thực cho mỗi kết quả của phép thử"
      },
      {
        "term": "Đều rời rạc",
        "def": "m giá trị, mỗi giá trị xác suất 1/m"
      },
      {
        "term": "Bernoulli",
        "def": "Một phép thử, X = 1 thành công, 0 thất bại"
      },
      {
        "term": "Bốn điều kiện nhị thức",
        "def": "n cố định, hai kết quả, độc lập, p không đổi"
      },
      {
        "term": "Tần suất thực nghiệm",
        "def": "n_x/m; thường gần xác suất khi m lớn, không giảm sai lệch đều đặn"
      }
    ],
    "formulas": [
      "F(x) = P(X ≤ x) ; P(a < X ≤ b) = F(b) − F(a)",
      "Đều rời rạc: P(X=x) = 1/m",
      "Bernoulli: P(X=1) = p ; P(X=0) = 1−p",
      "Nhị thức: P(X=k) = C(n,k) pᵏ(1−p)ⁿ⁻ᵏ",
      "Siêu bội: P(X=k) = C(K,k)·C(N−K,n−k)/C(N,n)",
      "Poisson: P(X=k) = e^(−λ) λᵏ/k!"
    ],
    "trap": "SciPy: sf(k) = P(X > k), nên “ít nhất k” là sf(k−1). Đổi khoảng thời gian thì đổi λ.",
    "example": "λ = 4 × số phút; 30 giây ⇒ λ = 2, P(ít nhất 1) = 1 − e⁻².",
    "sections": [
      {
        "title": "Lưu ý",
        "items": [
          "Phân biệt ≤ và <: nhiều nhất ba gồm 3, ít hơn ba không gồm 3",
          "F xác định trên mọi số thực, không giảm, liên tục phải",
          "SciPy hypergeom(M, n, N): M tổng thể, n số thành công, N cỡ mẫu (khác ký hiệu slide)"
        ]
      },
      {
        "title": "Ví dụ giải trong slide",
        "items": [
          "Binomial(12; 0,95): P(X=11)≈0,341; P(X≥11)≈0,882",
          "Siêu bội (10, 6, 3): P(X=2)=0,5",
          "Poisson(4) mỗi giây: P(0)=e⁻⁴; trong 3 giây là Poisson(12)",
          "8 cảm biến, p=0,04: P(ít nhất một)=1−0,96⁸≈0,279"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Lấy 5 sản phẩm không hoàn lại từ lô 40 có 6 lỗi. Mô hình?",
        "answer": "Siêu bội",
        "wrong": [
          "Nhị thức",
          "Poisson"
        ],
        "explain": "Tỉ lệ lỗi thay đổi sau mỗi lượt."
      },
      {
        "q": "X nguyên. P(X < 2) bằng?",
        "answer": "F(1)",
        "wrong": [
          "F(2)",
          "F(2) − F(1)"
        ],
        "explain": "X<2 nghĩa là X≤1."
      },
      {
        "q": "Poisson 4 yêu cầu mỗi giây, trong 3 giây có λ bằng?",
        "answer": "12",
        "wrong": [
          "4",
          "4/3"
        ],
        "explain": "λ tỉ lệ với độ dài khoảng."
      }
    ],
    "symbols": [
      [
        "X",
        "biến ngẫu nhiên"
      ],
      [
        "x, k",
        "giá trị cụ thể mà X nhận"
      ],
      [
        "F(x)",
        "hàm phân phối tích lũy"
      ],
      [
        "a, b",
        "hai đầu khoảng đang xét"
      ],
      [
        "m",
        "số giá trị có thể trong phân phối đều"
      ],
      [
        "p",
        "xác suất thành công"
      ],
      [
        "n",
        "số lần thử (nhị thức) hoặc cỡ mẫu (siêu bội)"
      ],
      [
        "N",
        "số phần tử của tổng thể"
      ],
      [
        "K",
        "số phần tử thành công trong tổng thể"
      ],
      [
        "C(n,k)",
        "số tổ hợp chọn k từ n"
      ],
      [
        "λ",
        "số lần xảy ra trung bình trong khoảng đang xét"
      ]
    ]
  },
  {
    "week": 7,
    "title": "Biến liên tục, luật số lớn, CLT",
    "status": "Đã bổ sung từ slide; slide dài chỉ đọc phần đầu, slide mã và một số slide ngắn bỏ qua. Hãy ôn kèm tài liệu gốc.",
    "tldr": [
      "Xác suất là diện tích dưới pdf",
      "Tổng iid có SD σ√n; trung bình có SD σ/√n",
      "Chebyshev cho cận trên; CLT cho xấp xỉ"
    ],
    "concepts": [
      {
        "term": "Luật số lớn yếu",
        "def": "Trung bình mẫu ổn định quanh kỳ vọng"
      },
      {
        "term": "CLT",
        "def": "Tổng và trung bình xấp xỉ chuẩn"
      },
      {
        "term": "Phân phối cần nhận diện",
        "def": "Đều, chuẩn, mũ, χ², t Student"
      },
      {
        "term": "Kỳ vọng",
        "def": "Trung bình có trọng số theo xác suất; không nhất thiết là giá trị có thể nhận"
      },
      {
        "term": "Phương sai",
        "def": "E[(X−μ)²]; đơn vị bình phương"
      },
      {
        "term": "Đều liên tục U(a,b)",
        "def": "Mật độ 1/(b−a)"
      },
      {
        "term": "Chuẩn N(μ,σ²)",
        "def": "Quy tắc: μ±σ khoảng 68%, μ±2σ khoảng 95%"
      },
      {
        "term": "Mũ Exp(λ)",
        "def": "Thời gian chờ, lệch phải"
      },
      {
        "term": "Luật số lớn yếu",
        "def": "Không khẳng định hội tụ đơn điệu hay bù trừ"
      }
    ],
    "formulas": [
      "F(x) = P(X ≤ x) = ∫ f(t)dt từ −∞ đến x",
      "E(X) = Σ x·p(x) hoặc ∫ x f(x) dx",
      "E(aX+bY) = a·E(X) + b·E(Y)",
      "Var(X) = E(X²) − [E(X)]²",
      "Var(aX+b) = a²·Var(X) ; SD(aX+b) = |a|·SD(X)",
      "Độc lập: Var(X±Y) = Var(X) + Var(Y)",
      "Bernoulli: E = p ; Var = p(1−p)",
      "Nhị thức: E = np ; Var = np(1−p)",
      "Poisson: E = λ ; Var = λ",
      "Siêu bội (p=K/N): E = np ; Var = np(1−p)(N−n)/(N−1)",
      "Đều U(a,b): E = (a+b)/2 ; Var = (b−a)²/12",
      "Mũ: E = 1/λ ; P(X > t) = e^(−λt)",
      "Z = (X−μ)/σ",
      "Tổng iid: E = nμ ; SD = σ√n",
      "Trung bình iid: E = μ ; SD = σ/√n",
      "Chebyshev: P(|X−μ| ≥ h) ≤ σ²/h²",
      "CLT: Z = (M̄ₙ − μ)/(σ/√n) ≈ N(0,1)"
    ],
    "trap": "Mật độ f(x) không phải xác suất; P(X = x) = 0. Phương sai cộng được nhờ độc lập.",
    "example": "f(x)=cx trên [0,2] ⇒ c = 1/2, F(x)=x²/4, trung vị √2.",
    "sections": [
      {
        "title": "Lưu ý",
        "items": [
          "Nói chung E[g(N)] ≠ g(E[N])",
          "Tung 10 lần đều sấp: lần 11 vẫn 0,5",
          "Số lần lặp mô phỏng khác cỡ mẫu n"
        ]
      },
      {
        "title": "Ví dụ giải trong slide",
        "items": [
          "X: 0,1,2 với 0,04; 0,32; 0,64: E=1,6, Var=0,32",
          "f=2x trên (0,1): E=2/3, Var=1/18",
          "Chebyshev σ=1, lệch 0,2, cận 0,01: n ≥ 2500",
          "μ=12, σ=6, n=64: P(TB>13,5)≈P(Z>2)≈0,0228",
          "Mũ TB 2 phút: P(X>3)=e^(−1,5)≈0,2231"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Cận Chebyshev cho trung bình n phép đo iid lệch ≥ h?",
        "answer": "σ²/(n h²)",
        "wrong": [
          "σ²/h²",
          "σ²/(n² h²)"
        ],
        "explain": "Var(trung bình) = σ²/n."
      },
      {
        "q": "n tăng gấp 4 thì SD của trung bình?",
        "answer": "Giảm một nửa",
        "wrong": [
          "Giảm còn 1/4",
          "Tăng gấp 2"
        ],
        "explain": "σ/√n."
      },
      {
        "q": "X, Y độc lập. Var(X − Y)?",
        "answer": "Var(X) + Var(Y)",
        "wrong": [
          "Var(X) − Var(Y)",
          "Var(X) + Var(Y) − 2"
        ],
        "explain": "Hệ số −1 được bình phương."
      }
    ],
    "symbols": [
      [
        "f(x)",
        "hàm mật độ xác suất"
      ],
      [
        "F(x)",
        "hàm phân phối tích lũy"
      ],
      [
        "t",
        "biến tích phân; trong P(X > t) là mốc thời gian"
      ],
      [
        "E, Var, SD",
        "kỳ vọng, phương sai, độ lệch chuẩn"
      ],
      [
        "a, b",
        "hằng số; với U(a,b) là hai đầu khoảng"
      ],
      [
        "p, n",
        "xác suất thành công; số lần thử, cỡ mẫu"
      ],
      [
        "λ",
        "tham số Poisson (số lần trung bình) hoặc tốc độ của phân phối mũ"
      ],
      [
        "K, N",
        "số thành công và cỡ tổng thể (siêu bội)"
      ],
      [
        "μ, σ",
        "trung bình và độ lệch chuẩn của tổng thể"
      ],
      [
        "Z",
        "biến đã chuẩn hóa"
      ],
      [
        "iid",
        "độc lập, cùng phân phối"
      ],
      [
        "h",
        "ngưỡng độ lệch khỏi trung bình"
      ],
      [
        "M̄ₙ",
        "trung bình của n quan sát"
      ],
      [
        "N(0,1)",
        "chuẩn tắc"
      ]
    ]
  },
  {
    "week": 8,
    "title": "Ôn tích hợp tuần 1–7",
    "status": "Chưa đối chiếu toàn bộ slide: hãy ôn kèm tài liệu gốc.",
    "tldr": [
      "Từ dữ liệu đến thống kê mô tả và xác suất thực nghiệm",
      "Toàn phần, Bayes và diễn giải theo bối cảnh",
      "Phân phối lợi nhuận và nhiều lần bán độc lập"
    ],
    "concepts": [
      {
        "term": "Nguồn",
        "def": "Slide tuần 7 ghi buổi 8 là kiểm tra giữa kỳ; nội dung ôn lấy từ file giới hạn ôn thi"
      }
    ],
    "formulas": [
      "Tuần ôn tích hợp: dùng công thức tuần 1–7",
      "E(aX+b) = a·E(X)+b"
    ],
    "trap": "Lỗi xuất hiện theo lô thì phải xem lại việc cộng phương sai. Tỉ lệ 8% dương tính giả khác tỉ lệ “không bệnh trong số dương tính”.",
    "example": "Tỉ lệ nền 2%, nhạy 96%, dương giả 8%: P(bệnh|+) = 0,0192/0,0976.",
    "sections": [],
    "quiz": [
      {
        "q": "Các máy lỗi phụ thuộc nhau, bước nào phải xem lại?",
        "answer": "Cộng phương sai",
        "wrong": [
          "Tính tuyến tính của kỳ vọng",
          "Công thức lãi theo số máy lỗi"
        ],
        "explain": "Kỳ vọng tuyến tính không cần độc lập."
      }
    ],
    "symbols": [
      [
        "a, b",
        "hằng số"
      ],
      [
        "E(X)",
        "kỳ vọng của X"
      ]
    ]
  },
  {
    "week": 9,
    "title": "Phân phối lấy mẫu, khoảng tin cậy",
    "status": "Đã đối chiếu với toàn bộ slide tuần này (riêng slide mã Python chỉ lướt hoặc bỏ qua).",
    "tldr": [
      "Phân phối mẫu: thống kê thay đổi qua các mẫu lặp",
      "Không chệch, vững, hiệu quả là ba tiêu chuẩn khác nhau",
      "t với n−1 bậc tự do khi chưa biết σ và giả thiết chuẩn phù hợp"
    ],
    "concepts": [
      {
        "term": "Mức tin cậy 95%",
        "def": "Tỉ lệ dài hạn các khoảng do quy trình tạo ra chứa tham số"
      },
      {
        "term": "Điều kiện cho tỉ lệ",
        "def": "Kiểm tra số thành công và số thất bại"
      },
      {
        "term": "Tổng thể, mẫu",
        "def": "Tập các đơn vị mà mẫu được chọn ra (cỡ N); tập con được quan sát (cỡ n)"
      },
      {
        "term": "Tham số, thống kê",
        "def": "Đại lượng tóm tắt tổng thể; đại lượng tính từ mẫu"
      },
      {
        "term": "Lấy mẫu ngẫu nhiên đơn",
        "def": "Mọi phần tử có xác suất được chọn như nhau"
      },
      {
        "term": "Lấy mẫu hệ thống",
        "def": "Chọn điểm đầu ngẫu nhiên rồi cách đều k = N/n"
      },
      {
        "term": "Lấy mẫu phân tầng",
        "def": "Chia tầng tương đối đồng nhất, lấy mẫu trong từng tầng"
      },
      {
        "term": "Lấy mẫu cụm",
        "def": "Chọn ngẫu nhiên một số cụm; nhiều bậc: chọn lần lượt qua nhiều cấp"
      },
      {
        "term": "Độ chệch",
        "def": "Lệch có hệ thống: chọn mẫu, đo lường, không phản hồi"
      },
      {
        "term": "Biến thiên",
        "def": "Thay đổi giữa các lần lấy mẫu hoặc đo"
      },
      {
        "term": "Sai số chuẩn",
        "def": "Độ lệch chuẩn của phân phối mẫu"
      },
      {
        "term": "Không chệch",
        "def": "E(θ̂) = θ"
      },
      {
        "term": "Vững",
        "def": "θ̂ₙ hội tụ theo xác suất về θ khi n → ∞"
      },
      {
        "term": "Hiệu quả",
        "def": "Phương sai nhỏ nhất trong lớp ước lượng không chệch đang xét"
      }
    ],
    "formulas": [
      "SE(X̄) = σ/√n ; SE(p̂) = √(p(1−p)/n)",
      "Biết σ, tổng thể chuẩn: x̄ ± z(α/2)·σ/√n",
      "Chưa biết σ, mẫu lớn: x̄ ± z(α/2)·s/√n",
      "Chưa biết σ, tổng thể chuẩn: x̄ ± t(α/2, n−1)·s/√n",
      "Tỉ lệ: p̂ ± z(α/2)·√(p̂(1−p̂)/n)",
      "Cỡ mẫu trung bình: n ≥ (z(α/2)·σ₀/E)²",
      "Cỡ mẫu tỉ lệ: n ≥ z(α/2)²·p₀(1−p₀)/E²"
    ],
    "trap": "Khoảng tin cậy không chứa “95% cá thể”. Tăng n không sửa được mẫu tự chọn. Biên sai số giảm 3 lần cần n gấp 9.",
    "example": "135/500 = 0,27; biên 95% = 1,96·√(0,27·0,73/500).",
    "sections": [
      {
        "title": "Điều kiện và lưu ý",
        "items": [
          "Lấy không hoàn lại: n ≤ 0,1N thì coi gần độc lập",
          "Xấp xỉ chuẩn cho tỉ lệ: slide 32 và 72 ghi số thành công, thất bại ≥ 10; slide 71 ghi np, n(1−p) ≥ 5. [Cần kiểm chứng lại với slide/tài liệu gốc]; khi lập khoảng tin cậy, slide dùng ngưỡng 10",
          "Chưa có thông tin về p thì lấy p₀ = 0,5; luôn làm tròn n lên",
          "z* thường dùng: 90% → 1,645; 95% → 1,96",
          "Tin cậy cao hơn hoặc dữ liệu biến thiên hơn: khoảng rộng hơn; n lớn hơn: hẹp hơn"
        ]
      },
      {
        "title": "Ví dụ giải trong slide",
        "items": [
          "Biết σ=5, n=50, x̄=160: 160 ± 1,39 = [158,61; 161,39]",
          "Mẫu nhỏ n=16, x̄=161,125, s=5,965, t*=2,131: [157,95; 164,30]",
          "σ=12, E=3: n ≥ 61,47 ⇒ 62; dự phòng 10% không hợp lệ: ⌈62/0,9⌉ = 69",
          "p̂=0,887, n=1000: [0,8674; 0,9066]",
          "E=0,04, p₀=0,5: n ≥ 600,25 ⇒ 601"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Muốn biên sai số còn 1/3 (cùng p̂, mức tin cậy) thì n phải?",
        "answer": "Gấp 9",
        "wrong": [
          "Gấp 3",
          "Gấp 6"
        ],
        "explain": "Biên tỉ lệ với 1/√n."
      },
      {
        "q": "Khoảng tin cậy 95% là [84,3; 88,2]. Diễn giải đúng?",
        "answer": "Tin cậy 95% rằng trung bình tổng thể nằm trong khoảng",
        "wrong": [
          "95% cá thể nằm trong khoảng",
          "Trung bình mẫu có xác suất 95% nằm trong khoảng"
        ],
        "explain": "Khoảng tin cậy nói về tham số."
      },
      {
        "q": "Chưa biết σ, n=16, tổng thể chuẩn. Dùng?",
        "answer": "t với 15 bậc tự do",
        "wrong": [
          "z với σ đã biết",
          "t với 16 bậc tự do"
        ],
        "explain": "Bậc tự do là n−1."
      },
      {
        "q": "Chưa có ước lượng trước cho p, tính cỡ mẫu với p₀ bằng?",
        "answer": "0,5",
        "wrong": [
          "0,1",
          "0,95"
        ],
        "explain": "p(1−p) lớn nhất tại 0,5."
      }
    ],
    "symbols": [
      [
        "SE",
        "sai số chuẩn"
      ],
      [
        "X̄, x̄",
        "trung bình mẫu (biến ngẫu nhiên, giá trị tính được)"
      ],
      [
        "σ, σ₀",
        "độ lệch chuẩn tổng thể, giá trị dự kiến của nó"
      ],
      [
        "s",
        "độ lệch chuẩn mẫu"
      ],
      [
        "n",
        "cỡ mẫu"
      ],
      [
        "p, p̂",
        "tỉ lệ tổng thể, tỉ lệ mẫu"
      ],
      [
        "p₀",
        "tỉ lệ dự kiến để tính cỡ mẫu"
      ],
      [
        "α",
        "1 − mức tin cậy (95% thì α = 0,05)"
      ],
      [
        "z(α/2), t(α/2, n−1)",
        "giá trị tới hạn chuẩn tắc; t với n−1 bậc tự do"
      ],
      [
        "E",
        "biên sai số tối đa cho phép (không phải kỳ vọng)"
      ]
    ]
  },
  {
    "week": 10,
    "title": "Bootstrap, mở đầu kiểm định",
    "status": "Đã đối chiếu với toàn bộ slide tuần này (riêng slide mã Python chỉ lướt hoặc bỏ qua).",
    "tldr": [
      "Bootstrap: lấy lại có hoàn lại từ mẫu",
      "Ước lượng sai số chuẩn và khoảng phân vị",
      "Chọn H₀, Hₐ, thống kê T và phân phối dưới H₀"
    ],
    "concepts": [
      {
        "term": "Giá trị p",
        "def": "Xác suất đuôi theo mô hình H₀; không phải xác suất H₀ đúng"
      },
      {
        "term": "Đơn vị bootstrap",
        "def": "Đơn vị độc lập (ví dụ cả máy cùng các lượt đo)"
      },
      {
        "term": "Bootstrap",
        "def": "Giữ cố định mẫu, rút n lần có hoàn lại, tính lại thống kê, lặp B lần"
      },
      {
        "term": "Sai số chuẩn bootstrap",
        "def": "Độ lệch chuẩn của các thống kê bootstrap"
      },
      {
        "term": "Phân phối dưới H₀",
        "def": "Phân phối của T khi H₀ và cơ chế lấy mẫu/gán nhóm đúng"
      },
      {
        "term": "Kiểm định ngẫu nhiên hóa",
        "def": "Giữ kết quả từng đơn vị, gán lại nhãn đúng theo thiết kế"
      },
      {
        "term": "H₀ chặt chẽ",
        "def": "Đổi A/B không đổi kết quả của bất kỳ đơn vị nào; mạnh hơn p_A = p_B"
      }
    ],
    "formulas": [
      "Tỉ lệ 0–1: K* ~ Binomial(n, p̂) ; SE* = √(p̂(1−p̂)/n)",
      "SE_boot = √( Σ(T*_b − T̄*)²/(B−1) )",
      "Khoảng phân vị 95%: [q*₀.₀₂₅ ; q*₀.₉₇₅]",
      "Dưới H₀: K ~ Binomial(n, p₀)",
      "SE theo H₀: √(p₀(1−p₀)/n) ; Z = (p̂−p₀)/SE",
      "p một phía phải = P(T ≥ t quan sát | H₀)",
      "Gán lại nhóm: P(K=k) = C(D,k)·C(N−D,n_A−k)/C(N,n_A)"
    ],
    "trap": "Bootstrap không sửa sai lệch chọn mẫu. Tăng số lần mô phỏng không tăng cỡ mẫu gốc.",
    "example": "16/20 mặt ngửa: p = (4845+1140+190+20+1)/2²⁰.",
    "sections": [
      {
        "title": "Lưu ý",
        "items": [
          "Bootstrap dùng tâm p̂; phân phối kiểm định dùng tâm p₀. Không lấy bootstrap chưa hiệu chỉnh để tính p",
          "Hồi quy: lấy lại cả cặp (x, y), không rút riêng từng cột",
          "Xấp xỉ chuẩn khi np₀ và n(1−p₀) ≥ 10; tính được thì ưu tiên nhị thức chính xác",
          "Dữ liệu quan sát không được tự ý hoán vị nhãn; dữ liệu trước–sau phải giữ cặp"
        ]
      },
      {
        "title": "Ví dụ giải trong slide",
        "items": [
          "Mẫu (1,1,0,0): K* ~ Bin(4; 0,5); P(K*=0)=1/16; P(K*≥3)=5/16; SE*=0,25",
          "62/100, p₀=0,5: P(K≥62)≈0,01049 (một phía), 0,02098 (hai phía); xấp xỉ chuẩn z=2,40 cho 0,0082",
          "12 cảm biến gán 6–6, A đạt 5, B đạt 2: p = (105+7)/924 = 4/33, không bác bỏ",
          "6 thiết bị A: 8,9,10 và B: 11,12,13: p một phía 1/20, hai phía 2/20",
          "8 bộ điều khiển gán 4–4 (8–11 và 12–15): p = 1/70",
          "Kristen Gilbert: 40/257 so với 34/1384, p≈4,3×10⁻¹⁵; nghiên cứu quan sát nên không kết luận nhân quả"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Lệnh cho p một phía khi quan sát 16 mặt ngửa?",
        "answer": "X.sf(15)",
        "wrong": [
          "X.sf(16)",
          "X.cdf(15)"
        ],
        "explain": "sf(15) = P(X > 15) = P(X ≥ 16)."
      },
      {
        "q": "Vì sao bootstrap phải rút có hoàn lại?",
        "answer": "Nếu không, rút n từ n chỉ đổi thứ tự",
        "wrong": [
          "Để tăng cỡ mẫu gốc",
          "Để sửa sai lệch chọn mẫu"
        ],
        "explain": "Thống kê không đổi khi chỉ đổi thứ tự."
      },
      {
        "q": "12 cảm biến gán 6–6 có bao nhiêu cách gán?",
        "answer": "924",
        "wrong": [
          "4096",
          "720"
        ],
        "explain": "C(12,6) = 924."
      },
      {
        "q": "Mọi phiếu khảo sát đều ghi hoàn thành. Khoảng bootstrap [1;1] nghĩa là?",
        "answer": "Không loại trừ được sai lệch chọn mẫu",
        "wrong": [
          "Tỉ lệ tổng thể chắc chắn là 1",
          "Lặp thêm sẽ sửa được"
        ],
        "explain": "Bootstrap không tạo ra nhóm chưa quan sát."
      }
    ],
    "symbols": [
      [
        "K*, K",
        "số thành công trong mẫu bootstrap; trong mẫu dưới H₀ hoặc sau khi gán lại"
      ],
      [
        "n, p̂",
        "cỡ mẫu, tỉ lệ mẫu"
      ],
      [
        "SE*, SE_boot",
        "sai số chuẩn bootstrap"
      ],
      [
        "B",
        "số lần lặp bootstrap"
      ],
      [
        "T*_b, T̄*",
        "thống kê ở lần lặp b, trung bình của chúng"
      ],
      [
        "q*₀.₀₂₅, q*₀.₉₇₅",
        "phân vị 2,5% và 97,5% của các thống kê bootstrap"
      ],
      [
        "H₀, p₀",
        "giả thuyết không, tỉ lệ theo H₀"
      ],
      [
        "Z",
        "thống kê đã chuẩn hóa"
      ],
      [
        "T, t",
        "thống kê kiểm định, giá trị quan sát được"
      ],
      [
        "N, D, n_A, k",
        "tổng số đơn vị, tổng số kết quả đạt, cỡ nhóm A, số đạt trong nhóm A"
      ]
    ]
  },
  {
    "week": 11,
    "title": "Kiểm định một tham số, sai lầm, lực",
    "status": "Đã đối chiếu với toàn bộ slide tuần này (riêng slide mã Python chỉ lướt hoặc bỏ qua).",
    "tldr": [
      "Xác định tham số, giả thuyết, điều kiện trước công thức",
      "Phân biệt sai lầm thống kê với sai lệch chọn mẫu, đo lường",
      "Cân nhắc lực và cỡ mẫu khi lập kế hoạch"
    ],
    "concepts": [
      {
        "term": "Sai lầm loại I",
        "def": "Bác bỏ H₀ khi H₀ đúng"
      },
      {
        "term": "Sai lầm loại II",
        "def": "Không bác bỏ H₀ khi H₀ sai"
      },
      {
        "term": "Lực (power)",
        "def": "Xác suất phát hiện khi có khác biệt"
      },
      {
        "term": "Ghép cặp",
        "def": "Hai phép đo trên cùng đối tượng; phân tích hiệu Dᵢ"
      },
      {
        "term": "Hai mẫu độc lập",
        "def": "Mỗi đối tượng chỉ thuộc một nhóm"
      },
      {
        "term": "Mức ý nghĩa α",
        "def": "Chọn trước; khống chế xác suất sai lầm loại I khi giả định thỏa"
      },
      {
        "term": "β và lực",
        "def": "β = P(sai lầm loại II); lực = 1−β, phụ thuộc cỡ mẫu, khác biệt thực, α, biến động"
      },
      {
        "term": "χ² độ phù hợp",
        "def": "Một biến định tính so với phân phối cho trước"
      },
      {
        "term": "χ² độc lập",
        "def": "Hai biến định tính trên cùng một mẫu"
      }
    ],
    "formulas": [
      "Một trung bình, biết σ: z = (x̄−μ₀)/(σ/√n)",
      "Một trung bình, chưa biết σ: t = (x̄−μ₀)/(s/√n), df = n−1",
      "Một tỉ lệ: z = (p̂−p₀)/√(p₀(1−p₀)/n)",
      "Hai TB, biết σ₁, σ₂: z = (x̄₁−x̄₂−Δ₀)/√(σ₁²/n₁+σ₂²/n₂)",
      "sp² = ((n₁−1)s₁²+(n₂−1)s₂²)/(n₁+n₂−2)",
      "t gộp = (x̄₁−x̄₂−Δ₀)/(sp·√(1/n₁+1/n₂)), df = n₁+n₂−2",
      "t không gộp = (x̄₁−x̄₂−Δ₀)/√(s₁²/n₁+s₂²/n₂)",
      "ν = (v₁+v₂)²/(v₁²/(n₁−1)+v₂²/(n₂−1)), vᵢ = sᵢ²/nᵢ",
      "Ghép cặp: t = (d̄−Δ₀)/(s_D/√n), df = n−1",
      "Hai tỉ lệ: z = (p̂₁−p̂₂)/√(p̂(1−p̂)(1/n₁+1/n₂)), p̂ = (x₁+x₂)/(n₁+n₂)",
      "F = s₁²/s₂², df (n₁−1, n₂−1)",
      "χ²: Q = Σ(O−E)²/E",
      "Độ phù hợp: Eᵢ = n·pᵢ₀, df = k−1",
      "Độc lập: Eᵢⱼ = (tổng hàng)(tổng cột)/n, df = (r−1)(c−1)",
      "Lực = 1 − β"
    ],
    "trap": "Không bác bỏ H₀ ≠ chứng minh H₀. Kiểm định tỉ lệ dùng p₀ trong sai số chuẩn. Chọn hướng Hₐ trước khi xem số liệu.",
    "example": "n=25, x̄=52, s=5, μ₀=50: t = 2. Một phía (1,711) bác bỏ; hai phía (2,064) không.",
    "sections": [
      {
        "title": "Quy tắc bác bỏ và giá trị p",
        "items": [
          "Hai phía: p = 2P(Z > |z|); bác bỏ khi |z| > z(α/2)",
          "Phía phải: p = P(Z > z); bác bỏ khi z > z(α)",
          "Phía trái: p = P(Z < z); bác bỏ khi z < −z(α)",
          "Kiểm định t: thay z bằng t với đúng bậc tự do; χ² luôn xét đuôi phải",
          "F hai phía: p = 2·min{P(F ≤ f), P(F ≥ f)}"
        ]
      },
      {
        "title": "Điều kiện",
        "items": [
          "t một mẫu: độc lập, tổng thể chuẩn; mẫu lớn (thường ≥ 30) có thể xấp xỉ chuẩn",
          "Không giả định hai phương sai bằng nhau: dùng t không gộp; tra bảng thì làm tròn ν xuống",
          "Hai tỉ lệ: mẫu ngẫu nhiên, độc lập, bốn số thành công/thất bại ≥ 10",
          "F (tự chọn theo slide): tổng thể chuẩn, rất nhạy khi vi phạm",
          "χ²: quan sát độc lập, mọi tần số kỳ vọng ≥ 5 (không phải quan sát)"
        ]
      },
      {
        "title": "Ví dụ giải trong slide",
        "items": [
          "Z: n=9, x̄=131,08, σ=1,5, μ₀=130: z=2,16 < 2,576, không bác bỏ ở 1%",
          "t gộp: t≈−0,35, df=14, ngưỡng 2,145: không bác bỏ",
          "t không gộp (asen): t≈−2,77, df=13, ngưỡng 2,160: bác bỏ",
          "Ghép cặp: d̄≈0,274, s_D≈0,135, n=9: t≈6,08 > 2,306: bác bỏ",
          "Hai tỉ lệ 18/200 và 32/220: z≈−1,753, p≈0,0797: không bác bỏ",
          "χ² độc lập bảng 2×3: q≈49,63, df=2, ngưỡng 5,991: bác bỏ",
          "Benford 9 nhóm: q≈28,08, df=8, ngưỡng 15,507: bác bỏ"
        ]
      },
      {
        "title": "Phạm vi ôn thi",
        "items": [
          "Đề mẫu tuần 11 chỉ nêu: một trung bình, một tỉ lệ, sai lầm và lực. Hai mẫu, F, χ² có trong slide; hỏi giảng viên nếu chưa rõ có thi không"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Lực 92% nghĩa là?",
        "answer": "Phát hiện 92% số ca lỗi thật",
        "wrong": [
          "92% báo động là lỗi thật",
          "92% mọi ca phân loại đúng"
        ],
        "explain": "Lực tính có điều kiện trên trường hợp có lỗi."
      },
      {
        "q": "Đo nhịp tim cùng 30 người trước và sau vận động. Kiểm định?",
        "answer": "t ghép cặp",
        "wrong": [
          "t hai mẫu độc lập",
          "χ² độ phù hợp"
        ],
        "explain": "Hai phép đo trên cùng người."
      },
      {
        "q": "Bảng 2×3, kiểm định độc lập có df bằng?",
        "answer": "2",
        "wrong": [
          "5",
          "6"
        ],
        "explain": "(2−1)(3−1) = 2."
      },
      {
        "q": "Tỉ lệ lỗi thực đã giảm nhưng không bác bỏ H₀. Đây là?",
        "answer": "Sai lầm loại II",
        "wrong": [
          "Sai lầm loại I",
          "Quyết định đúng"
        ],
        "explain": "Bỏ sót khác biệt có thật."
      },
      {
        "q": "Kiểm định hai tỉ lệ với H₀: p₁=p₂ dùng sai số chuẩn từ?",
        "answer": "Tỉ lệ gộp",
        "wrong": [
          "Tỉ lệ nhóm lớn hơn",
          "0,5"
        ],
        "explain": "Dưới H₀ hai nhóm có chung p."
      }
    ],
    "symbols": [
      [
        "μ₀, p₀, Δ₀",
        "giá trị của trung bình, tỉ lệ, hiệu trong H₀"
      ],
      [
        "x̄, s, n",
        "trung bình mẫu, độ lệch chuẩn mẫu, cỡ mẫu (chỉ số 1, 2: nhóm 1, 2)"
      ],
      [
        "σ",
        "độ lệch chuẩn tổng thể (đã biết)"
      ],
      [
        "z, t",
        "thống kê kiểm định theo chuẩn tắc, theo Student"
      ],
      [
        "df, ν",
        "bậc tự do"
      ],
      [
        "sp²",
        "phương sai gộp"
      ],
      [
        "vᵢ",
        "sᵢ²/nᵢ"
      ],
      [
        "d̄, s_D",
        "trung bình và độ lệch chuẩn của các hiệu ghép cặp"
      ],
      [
        "p̂, x₁, x₂",
        "tỉ lệ mẫu (gộp khi so hai nhóm), số thành công mỗi nhóm"
      ],
      [
        "F",
        "tỉ số hai phương sai mẫu"
      ],
      [
        "Q",
        "thống kê khi bình phương"
      ],
      [
        "O, E",
        "tần số quan sát, tần số kỳ vọng"
      ],
      [
        "pᵢ₀",
        "tỉ lệ của nhóm i theo H₀"
      ],
      [
        "k, r, c",
        "số nhóm; số hàng, số cột"
      ],
      [
        "β",
        "xác suất sai lầm loại II"
      ]
    ]
  },
  {
    "week": 12,
    "title": "Kết quả tiềm năng, thí nghiệm ngẫu nhiên",
    "status": "Đã đối chiếu với toàn bộ slide tuần này (riêng slide mã Python chỉ lướt hoặc bỏ qua).",
    "tldr": [
      "Tương quan không tự là nhân quả",
      "Mỗi cá thể chỉ quan sát được Y(1) hoặc Y(0)",
      "Ignorability khó kiểm chứng nhất"
    ],
    "concepts": [
      {
        "term": "SUTVA",
        "def": "Giả định xử lý ổn định: ví dụ không lan truyền giữa hai nhóm"
      },
      {
        "term": "Ignorability",
        "def": "(Y(1),Y(0)) ⟂ Z | X: không nhiễu ẩn"
      },
      {
        "term": "Positivity",
        "def": "Mọi tầng X đều có cơ hội nhận cả hai mức"
      },
      {
        "term": "Phản thực",
        "def": "Kết quả không quan sát được dưới phương án còn lại"
      },
      {
        "term": "Consistency",
        "def": "Yᵢ = Yᵢ(Zᵢ)"
      },
      {
        "term": "SUTVA hai phần",
        "def": "Không giao thoa; không có nhiều phiên bản ngầm của can thiệp"
      },
      {
        "term": "Tương quan và nhân quả",
        "def": "Tương quan đối xứng; nhân quả nói về kết quả của can thiệp"
      }
    ],
    "formulas": [
      "τᵢ = Yᵢ(1) − Yᵢ(0)",
      "ATE = E[Y(1) − Y(0)]",
      "ATT = E[Y(1)−Y(0) | Z=1] ; ATC = E[Y(1)−Y(0) | Z=0]",
      "ATE = P(Z=1)·ATT + P(Z=0)·ATC",
      "Ignorability: (Y(1), Y(0)) ⟂ Z | X",
      "Positivity: 0 < P(Z=1 | X=x) < 1",
      "ATE = Σₓ [E(Y|Z=1,X=x) − E(Y|Z=0,X=x)]·P(X=x)"
    ],
    "trap": "Ngẫu nhiên hóa không làm hai nhóm giống hệt nhau. ATE dương vẫn có cá thể bị tác động âm.",
    "example": "Có nhiễu đã đo: so sánh trong từng tầng rồi chuẩn hóa.",
    "sections": [
      {
        "title": "Lưu ý",
        "items": [
          "ATE = 0 không có nghĩa không ai bị tác động: hiệu ứng trái dấu triệt tiêu",
          "Tác động như nhau cho mọi người thì ATT = ATE dù cơ cấu nhóm lệch",
          "Không thấy ai trong một tầng nhận thuốc chưa chứng minh vi phạm positivity",
          "Chuẩn hóa cần consistency, ignorability theo X và positivity"
        ]
      },
      {
        "title": "Ví dụ giải trong slide",
        "items": [
          "τ = −10, −13, 0, −12, −7: ATE=−8,4; ATT=−17/3; ATC=−12,5",
          "Huyết áp: thô +7 nhưng từng tầng đều −5, ATE chuẩn hóa −5",
          "Tỉ lệ khỏi: thô −0,15; từng tầng +0,05 và +0,10; chuẩn hóa +0,075"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Năm nhất chỉ được học phương pháp mới vi phạm giả định nào?",
        "answer": "Positivity",
        "wrong": [
          "SUTVA",
          "Không vi phạm"
        ],
        "explain": "Xác suất nhận phương pháp cũ bằng 0."
      },
      {
        "q": "Bác sĩ chọn thuốc theo mức nặng không ghi hồ sơ. Vi phạm gì?",
        "answer": "Ignorability",
        "wrong": [
          "Consistency đơn thuần",
          "Không vi phạm"
        ],
        "explain": "Nhiễu chưa đo liên quan đến kết quả tiềm năng."
      },
      {
        "q": "Điểm của sinh viên phụ thuộc bạn cùng nhóm có dùng app. Vi phạm?",
        "answer": "SUTVA",
        "wrong": [
          "Positivity",
          "Không vi phạm"
        ],
        "explain": "Có giao thoa giữa các cá thể."
      },
      {
        "q": "Thô âm, từng tầng đều dương. Nên làm gì?",
        "answer": "Chuẩn hóa theo cơ cấu chung",
        "wrong": [
          "Tin chênh lệch thô",
          "Bỏ một tầng"
        ],
        "explain": "Cơ cấu tầng là biến gây nhiễu."
      }
    ],
    "symbols": [
      [
        "Y(1), Y(0)",
        "kết quả tiềm năng khi có, khi không can thiệp"
      ],
      [
        "i",
        "cá thể thứ i"
      ],
      [
        "τᵢ",
        "tác động lên cá thể i"
      ],
      [
        "Z",
        "nhóm được gán: 1 can thiệp, 0 đối chứng"
      ],
      [
        "ATE, ATT, ATC",
        "tác động trung bình: toàn bộ, nhóm được can thiệp, nhóm đối chứng"
      ],
      [
        "X, x",
        "biến nền, một giá trị của nó"
      ],
      [
        "⟂",
        "độc lập"
      ],
      [
        "|",
        "với điều kiện"
      ],
      [
        "E, P",
        "kỳ vọng, xác suất"
      ]
    ]
  },
  {
    "week": 13,
    "title": "Thiết kế so sánh, bằng chứng nhân quả",
    "status": "Đã đối chiếu với toàn bộ slide tuần này (riêng slide mã Python chỉ lướt hoặc bỏ qua).",
    "tldr": [
      "Gán ngẫu nhiên hỗ trợ hiệu lực nội tại; chọn mẫu xác suất hỗ trợ khái quát",
      "Đơn vị thí nghiệm có thể khác đơn vị quan sát",
      "Thuần tập tính RR/RD; bệnh–chứng dùng OR"
    ],
    "concepts": [
      {
        "term": "RCT / A/B",
        "def": "Cần đối chứng, kết quả định trước, gán đúng cấp, đo nhất quán"
      },
      {
        "term": "Phân khối",
        "def": "Ngẫu nhiên hóa trong từng khối"
      },
      {
        "term": "Chuẩn hóa",
        "def": "Cân tỉ lệ từng tầng theo cùng một cơ cấu"
      },
      {
        "term": "Hiệu lực nội tại",
        "def": "Kết quả quy cho can thiệp được đến đâu trong nhóm nghiên cứu"
      },
      {
        "term": "Hiệu lực khái quát",
        "def": "Áp dụng được ra ngoài nghiên cứu đến đâu"
      },
      {
        "term": "Đơn vị thí nghiệm, quan sát",
        "def": "Cấp được gán; cấp được đo"
      },
      {
        "term": "Khối và cụm",
        "def": "Khối: chia trước, trong khối có cả hai nghiệm thức; cụm: cả cụm cùng một nghiệm thức"
      },
      {
        "term": "Thuần tập",
        "def": "Chọn theo phơi nhiễm, người chưa bệnh, ghi mắc mới; tiến cứu hoặc hồi cứu"
      },
      {
        "term": "Bệnh–chứng",
        "def": "Chọn theo có/không bệnh rồi xác định phơi nhiễm"
      }
    ],
    "formulas": [
      "τ̂ = Ȳ₁ − Ȳ₀ ; SE = √(s₁²/n₁ + s₀²/n₀)",
      "CI 95% ≈ τ̂ ± 1,96·SE",
      "Số cách gán theo khối = Π C(nₖ, mₖ)",
      "τ̂ khối = Σ (nₖ/N)(Ȳ₁ₖ − Ȳ₀ₖ)",
      "SE cụm = √(s²c1/K₁ + s²c0/K₀)",
      "Δ̂ = p̂_B − p̂_A ; mức tăng tương đối = Δ̂/p̂_A",
      "Kiểm định A/B: z = Δ̂/√(p̂(1−p̂)(1/n_A+1/n_B))",
      "CI hai tỉ lệ: Δ̂ ± 1,96·√(p̂_A(1−p̂_A)/n_A + p̂_B(1−p̂_B)/n_B)",
      "R₁ = a/(a+b) ; R₀ = c/(c+d)",
      "RD = R₁−R₀ ; RR = R₁/R₀ ; OR = ad/(bc)"
    ],
    "trap": "Đếm sinh viên thay vì lớp (đơn vị được gán) làm thổi phồng cỡ mẫu. Bệnh–chứng không cho trực tiếp nguy cơ.",
    "example": "Nghiên cứu bệnh–chứng 24/16 và 24/56: OR = (24×56)/(16×24) = 3,5.",
    "sections": [
      {
        "title": "Lưu ý",
        "items": [
          "Chọn mẫu ngẫu nhiên hỗ trợ khái quát; gán ngẫu nhiên hỗ trợ nội tại",
          "A/B: chọn chỉ số và điểm dừng trước; đừng dừng ngay khi p < 0,05",
          "Không đọc OR thành nguy cơ; OR có thể xấp xỉ RR khi kết cục hiếm và lấy mẫu hợp lệ"
        ]
      },
      {
        "title": "Ví dụ giải trong slide",
        "items": [
          "40 và 40, TB 76 và 70, s=12: τ̂=6, SE≈2,68, CI [0,74; 11,26]",
          "Hai khối 4 và 6, chia đều: 6×20 = 120 cách gán",
          "Trọng số 0,3; 0,5; 0,2 với hiệu 6; 4; −2: 3,4",
          "A/B 80/1000 và 92/1000: +1,2 điểm %, tăng tương đối 15%",
          "Thuần tập 32/400 và 16/400: RD 4 điểm %, RR 2",
          "Bệnh–chứng 45/75 và 30/75: OR 2,25",
          "60/600 và 30/600: RR 2, OR ≈ 2,11"
        ]
      }
    ],
    "quiz": [
      {
        "q": "8 lớp × 30 sinh viên, gán theo lớp: số đơn vị phân bổ?",
        "answer": "8",
        "wrong": [
          "240",
          "2"
        ],
        "explain": "Lớp là đơn vị được gán."
      },
      {
        "q": "Gán theo 6 phòng khám, đo 240 người. Số đơn vị thí nghiệm?",
        "answer": "6",
        "wrong": [
          "240",
          "40"
        ],
        "explain": "Phòng khám là cấp được gán."
      },
      {
        "q": "Từ 8% lên 9,2% là?",
        "answer": "1,2 điểm phần trăm, 15% tương đối",
        "wrong": [
          "15 điểm phần trăm",
          "1,2% tương đối"
        ],
        "explain": "1,2/8 = 15%."
      },
      {
        "q": "Khoảng tin cậy cho p_B − p_A dùng sai số chuẩn?",
        "answer": "Không gộp",
        "wrong": [
          "Gộp",
          "Theo p = 0,5"
        ],
        "explain": "Gộp dùng cho kiểm định dưới H₀."
      }
    ],
    "symbols": [
      [
        "τ̂",
        "tác động ước lượng"
      ],
      [
        "Ȳ₁, Ȳ₀",
        "trung bình kết quả nhóm mới, nhóm đối chứng"
      ],
      [
        "s₁², s₀², n₁, n₀",
        "phương sai mẫu và cỡ của hai nhóm"
      ],
      [
        "CI",
        "khoảng tin cậy"
      ],
      [
        "nₖ, mₖ, N",
        "số đơn vị trong khối k, số được gán mới trong khối, tổng số đơn vị"
      ],
      [
        "Π",
        "tích theo mọi khối"
      ],
      [
        "s²c1, s²c0, K₁, K₀",
        "phương sai giữa các trung bình cụm và số cụm của hai nhóm"
      ],
      [
        "p̂_A, p̂_B, n_A, n_B",
        "tỉ lệ chuyển đổi và cỡ nhóm A, B"
      ],
      [
        "p̂",
        "tỉ lệ gộp của hai nhóm"
      ],
      [
        "Δ̂",
        "p̂_B − p̂_A"
      ],
      [
        "a, b",
        "phơi nhiễm: mắc bệnh, không mắc bệnh (số người)"
      ],
      [
        "c, d",
        "không phơi nhiễm: mắc bệnh, không mắc bệnh (số người)"
      ],
      [
        "R₁, R₀",
        "nguy cơ ở nhóm phơi nhiễm, không phơi nhiễm"
      ],
      [
        "RD, RR, OR",
        "hiệu nguy cơ, tỉ số nguy cơ, tỉ số chênh"
      ]
    ]
  },
  {
    "week": 14,
    "title": "Dự đoán bằng hồi quy, đánh giá mô hình",
    "status": "Đã bổ sung từ slide; slide dài chỉ đọc phần đầu, slide mã và một số slide ngắn bỏ qua. Hãy ôn kèm tài liệu gốc.",
    "tldr": [
      "Kiểm định r và β₁ cho cùng một T",
      "R², RSE chỉ đo mức khớp trong mẫu",
      "VIF, R² hiệu chỉnh, tương tác để cải thiện"
    ],
    "concepts": [
      {
        "term": "R²",
        "def": "Tỉ lệ biến thiên của y được mô hình giải thích"
      },
      {
        "term": "RSE",
        "def": "Độ phân tán điển hình quanh đường, cùng đơn vị y"
      },
      {
        "term": "VIF",
        "def": "Đo đa cộng tuyến"
      },
      {
        "term": "Bốn điều kiện",
        "def": "Tuyến tính, phần dư gần chuẩn, phương sai không đổi, quan sát độc lập"
      },
      {
        "term": "Outlier và leverage",
        "def": "Phần dư lớn; x xa trung tâm"
      },
      {
        "term": "Điểm ảnh hưởng",
        "def": "Bỏ đi làm kết quả đổi đáng kể; leverage cao chưa chắc ảnh hưởng"
      },
      {
        "term": "Loại trừ lùi",
        "def": "Bỏ biến khi R² hiệu chỉnh tăng"
      },
      {
        "term": "Tương tác",
        "def": "Giữ khi có bằng chứng độ dốc khác nhau giữa các nhóm"
      }
    ],
    "formulas": [
      "T = r√(n−2)/√(1−r²) = b₁/SE(b₁)",
      "SE(b₁) = √(σ̂²/Σ(xᵢ−x̄)²)",
      "Bác bỏ H₀: β₁ = 0 khi |T| > t*(n−2, α/2)",
      "SST = SSR + SSE ; R² = SSR/SST = 1 − RSS/TSS",
      "RSE = σ̂ = √(RSS/(n−p−1)) ; hồi quy đơn: √(RSS/(n−2))",
      "R² hiệu chỉnh = 1 − [RSS/(n−p−1)]/[TSS/(n−1)]",
      "VIFⱼ = 1/(1−Rⱼ²)"
    ],
    "trap": "Thêm biến gần như luôn làm R² tăng. Cùng R² chưa chắc cùng RSE. n là số người, không phải số hàng bảng tần số.",
    "example": "Mẫu A: n=32, RSS=120 ⇒ RSE=2 giây; mẫu B: n=12, RSS=90 ⇒ RSE=3 giây.",
    "sections": [
      {
        "title": "Lưu ý",
        "items": [
          "Đề mẫu tuần 14 tập trung: kiểm định r, R², RSE",
          "VIF dưới 5 chưa đáng lo (ngưỡng slide dùng)",
          "Chỉ loại outlier khi có bằng chứng lỗi và phải báo cáo",
          "Mọi chỉ số này tính trong mẫu; độc lập không đọc được từ biểu đồ phần dư"
        ]
      },
      {
        "title": "Ví dụ giải trong slide",
        "items": [
          "r=0,42, n=20: T≈1,96 < 2,101, không bác bỏ",
          "RSS=100, TSS=400, n=27: R²=0,75, RSE=2",
          "R² 0,812→0,818 nhưng hiệu chỉnh 0,796→0,793: không thêm biến",
          "R² 0,85→0,86, p tương tác 0,42: bỏ tương tác"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Đổi kg sang g thì?",
        "answer": "R² giữ nguyên, RSS nhân 10⁶",
        "wrong": [
          "Cả hai giữ nguyên",
          "R² nhân 1000"
        ],
        "explain": "RSS mang đơn vị bình phương."
      },
      {
        "q": "r=0,42, n=20, ngưỡng 2,101, T≈1,96. Kết luận?",
        "answer": "Chưa đủ bằng chứng có liên hệ tuyến tính",
        "wrong": [
          "Chứng minh không liên hệ",
          "Bác bỏ H₀"
        ],
        "explain": "|T| nhỏ hơn ngưỡng."
      }
    ],
    "symbols": [
      [
        "r",
        "hệ số tương quan mẫu"
      ],
      [
        "n, p",
        "số quan sát, số biến dự đoán"
      ],
      [
        "T",
        "thống kê kiểm định"
      ],
      [
        "β₁, b₁",
        "hệ số góc của tổng thể, ước lượng từ mẫu"
      ],
      [
        "SE(b₁)",
        "sai số chuẩn của b₁"
      ],
      [
        "σ̂",
        "ước lượng độ lệch chuẩn của sai số, bằng RSE"
      ],
      [
        "t*",
        "giá trị tới hạn t"
      ],
      [
        "SST, TSS",
        "tổng bình phương toàn phần (hai tên của cùng đại lượng)"
      ],
      [
        "SSR",
        "phần biến thiên do hồi quy giải thích"
      ],
      [
        "SSE, RSS",
        "tổng bình phương phần dư (RSS khác SSR)"
      ],
      [
        "R²",
        "hệ số xác định"
      ],
      [
        "VIFⱼ, Rⱼ²",
        "hệ số phóng đại phương sai của biến j; R² khi hồi quy xⱼ theo các biến còn lại"
      ]
    ]
  },
  {
    "week": 15,
    "title": "Dự đoán, quá khớp, phân loại",
    "status": "Đã đối chiếu với toàn bộ slide tuần này (riêng slide mã Python chỉ lướt hoặc bỏ qua).",
    "tldr": [
      "Mục tiêu là sai số ngoài mẫu thấp",
      "Chọn mô hình bằng validation/CV; test dùng một lần",
      "Phân loại cần precision, recall, F1 ngoài accuracy"
    ],
    "concepts": [
      {
        "term": "Quá khớp",
        "def": "Sai số trong mẫu nhỏ, ngoài mẫu lớn"
      },
      {
        "term": "k-fold CV",
        "def": "Luân phiên k phần làm validation, lấy trung bình"
      },
      {
        "term": "Rò rỉ dữ liệu",
        "def": "Tiền xử lý dùng thông tin validation/test"
      },
      {
        "term": "Calibration",
        "def": "So xác suất dự đoán với tỉ lệ thực tế"
      },
      {
        "term": "Thiếu khớp",
        "def": "Quá đơn giản, sai số cao cả trong và ngoài mẫu"
      },
      {
        "term": "Train, validation, test",
        "def": "Khớp tham số; chọn mô hình; đánh giá một lần"
      },
      {
        "term": "Chia dữ liệu",
        "def": "Chuỗi thời gian chia theo thời gian; dữ liệu nhóm giữ trọn nhóm; lớp lệch thì phân tầng"
      },
      {
        "term": "Sigmoid",
        "def": "Luôn cho giá trị trong (0,1); hệ số ước lượng bằng MLE"
      },
      {
        "term": "Ngưỡng phân loại",
        "def": "Hạ ngưỡng: Recall không giảm, Precision thường giảm"
      },
      {
        "term": "Điều kiện logistic",
        "def": "Độc lập, tuyến tính với log-odds, không tách biệt hoàn toàn"
      }
    ],
    "formulas": [
      "RMSE = √(Σ(yᵢ−ŷᵢ)²/m)",
      "p̂ = 1/(1+e^−(b₀+b₁x₁+…))",
      "odds = p̂/(1−p̂) ; log(odds) = b₀ + b₁x₁ + …",
      "OR = e^(bⱼ)",
      "Accuracy = (TP+TN)/(TP+TN+FP+FN)",
      "Precision = TP/(TP+FP)",
      "Recall = TP/(TP+FN)",
      "F1 = 2PR/(P+R)"
    ],
    "trap": "e^b nhân vào odds, không cộng vào xác suất. Lỗi 2%: luôn đoán “không lỗi” đạt accuracy 98% nhưng recall 0.",
    "example": "Mô hình A: P≈0,91, R=0,40; B: P≈0,68, R=0,84. Bỏ sót đắt thì chọn B.",
    "sections": [
      {
        "title": "Lưu ý",
        "items": [
          "RMSE chia m, RSE hiệu chỉnh bậc tự do",
          "Ưu tiên recall khi bỏ sót đắt; precision khi báo động giả đắt",
          "Calibration tốt chưa chắc phân loại tốt"
        ]
      },
      {
        "title": "Ví dụ giải trong slide",
        "items": [
          "RMSE kiểm tra bậc 1, 3, 12: 0,58; 0,30; 18,81",
          "CV 5-fold chọn bậc 3 (0,28)",
          "b₀=1, b₁=−0,5, x=2: p̂=0,5; OR≈0,61",
          "TP=TN=6, FP=FN=2: bốn thước đo đều 0,75",
          "Chi phí: B rẻ hơn A khi C_FN/C_FP > 18/22"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Hệ số logistic b = 0,08 nghĩa là?",
        "answer": "Odds nhân e^0,08 mỗi đơn vị",
        "wrong": [
          "Xác suất tăng 8 điểm %",
          "Odds cộng 0,08"
        ],
        "explain": "Hệ số tác động lên log-odds."
      },
      {
        "q": "Tập test dùng để?",
        "answer": "Đánh giá mô hình cuối một lần",
        "wrong": [
          "Chọn bậc đa thức",
          "Ước lượng hệ số"
        ],
        "explain": "Chọn mô hình bằng validation/CV."
      }
    ],
    "symbols": [
      [
        "m",
        "số quan sát của tập đang đánh giá"
      ],
      [
        "yᵢ, ŷᵢ",
        "giá trị thật, giá trị dự đoán"
      ],
      [
        "p̂",
        "xác suất dự đoán thuộc lớp 1"
      ],
      [
        "e",
        "cơ số tự nhiên, khoảng 2,718"
      ],
      [
        "b₀, b₁, bⱼ",
        "hệ số chặn, hệ số của biến x₁, của biến j (trên thang log-odds)"
      ],
      [
        "odds, OR",
        "số chênh, tỉ số chênh"
      ],
      [
        "TP, TN",
        "đoán đúng lớp 1, đoán đúng lớp 0"
      ],
      [
        "FP, FN",
        "báo động giả, bỏ sót"
      ],
      [
        "P, R",
        "precision, recall"
      ],
      [
        "F1",
        "trung bình điều hòa của P và R"
      ]
    ]
  }
];
