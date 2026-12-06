/**
 * CƠ SỞ TRI THỨC Y TẾ MẶC ĐỊNH (DEFAULT KNOWLEDGE BASE) - v2.0.0
 * FILE ĐƯỢC SINH TỰ ĐỘNG bởi cong_cu/tao_tri_thuc/tao_tri_thuc.cjs - KHÔNG SỬA TAY.
 * Muốn thay đổi tri thức: sửa dữ liệu nguồn trong cong_cu/tao_tri_thuc/ rồi chạy lại công cụ.
 *
 * Quy mô: 16 nhóm, 479 triệu chứng/hội chứng, 115 bệnh, 426 luật, 12 ca kiểm thử.
 * Nguồn: văn bản hướng dẫn chẩn đoán, điều trị của Bộ Y tế Việt Nam và hướng dẫn quốc tế (xem metadata.sources
 * và trường "reference" của từng bệnh, "Căn cứ" trong mô tả từng luật).
 */
const DEFAULT_KNOWLEDGE_BASE = {
  "metadata": {
    "title": "Hệ Tri thức Chẩn đoán Bệnh đa chuyên khoa theo Hướng dẫn của Bộ Y tế",
    "version": "2.0.0",
    "author": "Học viên Cao học CNTT",
    "institution": "Khoa CNTT - Học phần Hệ cơ sở tri thức",
    "lastUpdated": "2026-12-06",
    "sources": [
      {
        "key": "BYT_2760",
        "document": "Quyết định 2760/QĐ-BYT ngày 04/07/2023 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị bệnh sốt xuất huyết Dengue"
      },
      {
        "key": "BYT_1840",
        "document": "Quyết định 1840/QĐ-BYT ngày 03/06/2025 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị cúm mùa"
      },
      {
        "key": "BYT_1019",
        "document": "Quyết định 1019/QĐ-BYT ngày 26/03/2025 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị bệnh sởi (thay thế QĐ 1327/QĐ-BYT năm 2014)"
      },
      {
        "key": "WHO_RUBELLA",
        "document": "WHO - Vaccine-Preventable Diseases Surveillance Standards: Rubella (2018)"
      },
      {
        "key": "BYT_250",
        "document": "Quyết định 250/QĐ-BYT ngày 28/01/2022 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị COVID-19"
      },
      {
        "key": "BYT_292",
        "document": "Quyết định 292/QĐ-BYT ngày 06/02/2024 của Bộ Y tế - Hướng dẫn chẩn đoán, điều trị bệnh tay chân miệng"
      },
      {
        "key": "BYT_5642",
        "document": "Quyết định 5642/QĐ-BYT ngày 31/12/2015 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị một số bệnh truyền nhiễm"
      },
      {
        "key": "BYT_4178",
        "document": "Quyết định 4178/QĐ-BYT ngày 31/10/2007 của Bộ Y tế - Hướng dẫn chẩn đoán, điều trị bệnh tả"
      },
      {
        "key": "BYT_2957",
        "document": "Quyết định 2957/QĐ-BYT ngày 10/07/2020 của Bộ Y tế - Hướng dẫn chẩn đoán, điều trị và phòng bệnh bạch hầu"
      },
      {
        "key": "CDC_PERTUSSIS",
        "document": "CDC/CSTE - Pertussis (Whooping Cough) Case Definition 2020"
      },
      {
        "key": "BYT_465",
        "document": "Quyết định 465/QĐ-BYT ngày 29/02/2024 của Bộ Y tế - Hướng dẫn chẩn đoán, điều trị và phòng bệnh mpox ở người"
      },
      {
        "key": "BYT_162",
        "document": "Quyết định 162/QĐ-BYT ngày 19/01/2024 của Bộ Y tế - Hướng dẫn chẩn đoán, điều trị và dự phòng bệnh lao"
      },
      {
        "key": "BYT_4815",
        "document": "Quyết định 4815/QĐ-BYT ngày 20/11/2020 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị viêm phổi mắc phải cộng đồng ở người lớn"
      },
      {
        "key": "BYT_3310",
        "document": "Quyết định 3310/QĐ-BYT ngày 29/07/2019 của Bộ Y tế - Hướng dẫn chẩn đoán, điều trị bệnh viêm gan vi rút B"
      },
      {
        "key": "BYT_2855",
        "document": "Quyết định 2855/QĐ-BYT ngày 25/09/2024 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị bệnh viêm gan vi rút C"
      },
      {
        "key": "WHO_HAV",
        "document": "WHO - Hepatitis A Fact sheet & CDC Viral Hepatitis A Case Definition (2019)"
      },
      {
        "key": "BYT_5968",
        "document": "Quyết định 5968/QĐ-BYT ngày 31/12/2021 của Bộ Y tế - Hướng dẫn điều trị và chăm sóc HIV/AIDS"
      },
      {
        "key": "BYT_3377",
        "document": "Quyết định 3377/QĐ-BYT ngày 30/08/2023 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị bệnh sốt rét"
      },
      {
        "key": "WHO_RABIES",
        "document": "WHO Expert Consultation on Rabies - Third report, Technical Report Series 1012 (2018)"
      },
      {
        "key": "BYT_75",
        "document": "Quyết định 75/QĐ-BYT ngày 13/01/2015 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị các bệnh da liễu"
      },
      {
        "key": "BYT_1851",
        "document": "Quyết định 1851/QĐ-BYT ngày 24/04/2020 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị hen phế quản người lớn và trẻ em ≥ 12 tuổi"
      },
      {
        "key": "BYT_2767",
        "document": "Quyết định 2767/QĐ-BYT ngày 04/07/2023 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị bệnh phổi tắc nghẽn mạn tính"
      },
      {
        "key": "BYT_4235",
        "document": "Quyết định 4235/QĐ-BYT ngày 31/10/2012 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị các bệnh về hô hấp"
      },
      {
        "key": "ESC_PE",
        "document": "ESC 2019 Guidelines for the diagnosis and management of acute pulmonary embolism (Eur Heart J 2020;41:543-603)"
      },
      {
        "key": "BYT_3312",
        "document": "Quyết định 3312/QĐ-BYT ngày 07/08/2015 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị một số bệnh thường gặp ở trẻ em"
      },
      {
        "key": "WHO_IMCI",
        "document": "WHO - Integrated Management of Childhood Illness (IMCI) Chart Booklet (2014)"
      },
      {
        "key": "BYT_5643",
        "document": "Quyết định 5643/QĐ-BYT ngày 31/12/2015 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị một số bệnh về Tai Mũi Họng"
      },
      {
        "key": "BYT_3192",
        "document": "Quyết định 3192/QĐ-BYT ngày 31/08/2010 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị tăng huyết áp"
      },
      {
        "key": "BYT_2187",
        "document": "Quyết định 2187/QĐ-BYT ngày 03/06/2019 của Bộ Y tế - Hướng dẫn chẩn đoán và xử trí hội chứng mạch vành cấp"
      },
      {
        "key": "BYT_1762",
        "document": "Quyết định 1762/QĐ-BYT ngày 17/04/2020 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị suy tim mạn tính"
      },
      {
        "key": "ESC_AF",
        "document": "ESC 2024 Guidelines for the management of atrial fibrillation (Eur Heart J 2024;45:3314-3414)"
      },
      {
        "key": "BYT_5331",
        "document": "Quyết định 5331/QĐ-BYT ngày 23/12/2020 của Bộ Y tế - Hướng dẫn chẩn đoán và xử trí đột quỵ não"
      },
      {
        "key": "NICE_VTE",
        "document": "NICE Guideline NG158 (2020) - Venous thromboembolic diseases: diagnosis, management and thrombophilia testing (thang điểm Wells)"
      },
      {
        "key": "BYT_2475",
        "document": "Quyết định 2475/QĐ-BYT ngày 09/09/2022 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị bệnh động mạch chi dưới"
      },
      {
        "key": "ESC_PERI",
        "document": "ESC 2015 Guidelines for the diagnosis and management of pericardial diseases (Eur Heart J 2015;36:2921-2964)"
      },
      {
        "key": "TT_51",
        "document": "Thông tư 51/2017/TT-BYT ngày 29/12/2017 của Bộ Y tế - Hướng dẫn phòng, chẩn đoán và xử trí phản vệ"
      },
      {
        "key": "WSES_APP",
        "document": "WSES Jerusalem Guidelines 2020 - Diagnosis and treatment of acute appendicitis (World J Emerg Surg 2020;15:27), thang điểm Alvarado"
      },
      {
        "key": "ACG_PUD",
        "document": "ACG Clinical Guideline: Treatment of Helicobacter pylori Infection (2017) & ACG/CAG Dyspepsia Guideline (2017)"
      },
      {
        "key": "ACG_GERD",
        "document": "ACG Clinical Guideline for the Diagnosis and Management of Gastroesophageal Reflux Disease (Am J Gastroenterol 2022)"
      },
      {
        "key": "ACG_UGIB",
        "document": "ACG Clinical Guideline: Upper Gastrointestinal and Ulcer Bleeding (Am J Gastroenterol 2021), thang điểm Glasgow-Blatchford"
      },
      {
        "key": "ATLANTA",
        "document": "Phân loại Atlanta sửa đổi 2012 - Classification of acute pancreatitis (Gut 2013;62:102-111)"
      },
      {
        "key": "TOKYO18",
        "document": "Tokyo Guidelines 2018 (TG18) - Diagnostic criteria and severity grading of acute cholecystitis and acute cholangitis (J Hepatobiliary Pancreat Sci 2018)"
      },
      {
        "key": "EASL_CIR",
        "document": "EASL Clinical Practice Guidelines for the management of patients with decompensated cirrhosis (J Hepatol 2018;69:406-460)"
      },
      {
        "key": "ROME4",
        "document": "Tiêu chuẩn Rome IV - Functional Gastrointestinal Disorders (Gastroenterology 2016;150:1393-1407)"
      },
      {
        "key": "BYT_5481",
        "document": "Quyết định 5481/QĐ-BYT ngày 30/12/2020 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị đái tháo đường típ 2"
      },
      {
        "key": "ADA_2024",
        "document": "American Diabetes Association - Standards of Care in Diabetes 2024 (Diabetes Care 2024;47 Suppl 1)"
      },
      {
        "key": "BYT_3879",
        "document": "Quyết định 3879/QĐ-BYT ngày 30/09/2014 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị các bệnh nội tiết - chuyển hóa"
      },
      {
        "key": "ES_CUSHING",
        "document": "Endocrine Society Clinical Practice Guideline - The Diagnosis of Cushing's Syndrome (JCEM 2008;93:1526-1540)"
      },
      {
        "key": "ES_ADRENAL",
        "document": "Endocrine Society Clinical Practice Guideline - Diagnosis and Treatment of Primary Adrenal Insufficiency (JCEM 2016;101:364-389)"
      },
      {
        "key": "BYT_361",
        "document": "Quyết định 361/QĐ-BYT ngày 25/01/2014 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị các bệnh về cơ xương khớp"
      },
      {
        "key": "BYT_3931",
        "document": "Quyết định 3931/QĐ-BYT ngày 21/09/2015 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị một số bệnh về thận - tiết niệu"
      },
      {
        "key": "KDIGO_AKI",
        "document": "KDIGO Clinical Practice Guideline for Acute Kidney Injury (Kidney Int Suppl 2012;2:1-138)"
      },
      {
        "key": "KDIGO_CKD",
        "document": "KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of Chronic Kidney Disease (Kidney Int 2024;105:S117-S314)"
      },
      {
        "key": "BYT_40",
        "document": "Quyết định 40/QĐ-BYT ngày 12/01/2015 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị một số bệnh về mắt"
      },
      {
        "key": "ILAE",
        "document": "ILAE Official Report: A practical clinical definition of epilepsy (Epilepsia 2014;55:475-482)"
      },
      {
        "key": "ICHD3",
        "document": "International Classification of Headache Disorders, 3rd edition - ICHD-3 (Cephalalgia 2018;38:1-211)"
      },
      {
        "key": "MDS_PD",
        "document": "MDS Clinical Diagnostic Criteria for Parkinson's Disease (Mov Disord 2015;30:1591-1601)"
      },
      {
        "key": "AAO_BELL",
        "document": "AAO-HNS Clinical Practice Guideline: Bell's Palsy (Otolaryngol Head Neck Surg 2013;149:S1-S27)"
      },
      {
        "key": "AAO_BPPV",
        "document": "AAO-HNS Clinical Practice Guideline: Benign Paroxysmal Positional Vertigo (Update) (Otolaryngol Head Neck Surg 2017;156:S1-S47)"
      },
      {
        "key": "WHO_ANEMIA",
        "document": "WHO - Guideline on haemoglobin cutoffs to define anaemia in individuals and populations (2024)"
      },
      {
        "key": "BYT_315",
        "document": "Quyết định 315/QĐ-BYT năm 2015 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị các bệnh sản phụ khoa"
      },
      {
        "key": "SEPSIS3",
        "document": "The Third International Consensus Definitions for Sepsis and Septic Shock - Sepsis-3 (JAMA 2016;315:801-810), thang điểm qSOFA"
      }
    ]
  },
  "symptomGroups": [
    {
      "id": "G01",
      "name": "Toàn thân & Sốt",
      "icon": "fa-temperature-high",
      "description": "Sốt, ớn lạnh, mệt mỏi, sụt cân, sưng hạch"
    },
    {
      "id": "G02",
      "name": "Hô hấp",
      "icon": "fa-lungs",
      "description": "Ho, khó thở, khò khè, đau ngực kiểu hô hấp"
    },
    {
      "id": "G03",
      "name": "Tai Mũi Họng",
      "icon": "fa-ear-listen",
      "description": "Họng, mũi xoang, tai, thanh quản"
    },
    {
      "id": "G04",
      "name": "Tiêu hóa - Gan mật",
      "icon": "fa-utensils",
      "description": "Đau bụng, nôn, tiêu chảy, vàng da, xuất huyết tiêu hóa"
    },
    {
      "id": "G05",
      "name": "Da - Niêm mạc",
      "icon": "fa-hand-dots",
      "description": "Ban, mụn nước, bọng nước, ngứa, xuất huyết dưới da"
    },
    {
      "id": "G06",
      "name": "Thần kinh",
      "icon": "fa-brain",
      "description": "Ý thức, co giật, đau đầu, liệt, dấu hiệu màng não"
    },
    {
      "id": "G07",
      "name": "Tim mạch",
      "icon": "fa-heart-pulse",
      "description": "Đau ngực, hồi hộp, huyết áp, tuần hoàn"
    },
    {
      "id": "G08",
      "name": "Nội tiết - Chuyển hóa",
      "icon": "fa-vial",
      "description": "Tuyến giáp, đường huyết, thượng thận"
    },
    {
      "id": "G09",
      "name": "Cơ - Xương - Khớp",
      "icon": "fa-bone",
      "description": "Đau, sưng, cứng, biến dạng khớp và cột sống"
    },
    {
      "id": "G10",
      "name": "Thận - Tiết niệu",
      "icon": "fa-droplet",
      "description": "Rối loạn tiểu tiện, phù, đau hông lưng"
    },
    {
      "id": "G11",
      "name": "Mắt",
      "icon": "fa-eye",
      "description": "Mắt đỏ, đau mắt, giảm thị lực"
    },
    {
      "id": "G12",
      "name": "Sản phụ khoa",
      "icon": "fa-person-pregnant",
      "description": "Thai kỳ, kinh nguyệt, khí hư"
    },
    {
      "id": "G13",
      "name": "Dịch tễ & Tiền sử",
      "icon": "fa-map-location-dot",
      "description": "Tiếp xúc, vùng dịch, tiêm chủng, thuốc đang dùng, bệnh nền"
    },
    {
      "id": "G14",
      "name": "Xét nghiệm & Thăm dò",
      "icon": "fa-flask",
      "description": "Kết quả xét nghiệm, chẩn đoán hình ảnh, điện tim, đo chức năng"
    },
    {
      "id": "G15",
      "name": "Đặc điểm người bệnh",
      "icon": "fa-user",
      "description": "Tuổi, giới, thể trạng"
    },
    {
      "id": "group_syndrome",
      "name": "Hội chứng Lâm sàng (Sự kiện Trung gian)",
      "icon": "fas fa-network-wired",
      "description": "Sự kiện trung gian do hệ thống suy ra trong suy diễn nhiều bước"
    }
  ],
  "symptoms": [
    {
      "id": "S001",
      "name": "Sốt (≥ 38°C)",
      "groupId": "G01",
      "question": "Người bệnh có sốt (≥ 38°C) không?",
      "severity": "Bình thường"
    },
    {
      "id": "S002",
      "name": "Sốt cao đột ngột (39 - 40°C)",
      "groupId": "G01",
      "question": "Người bệnh có sốt cao đột ngột (39 - 40°C) không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S003",
      "name": "Sốt nhẹ (37,5 - 38°C)",
      "groupId": "G01",
      "question": "Người bệnh có sốt nhẹ (37,5 - 38°C) không?",
      "severity": "Bình thường"
    },
    {
      "id": "S004",
      "name": "Sốt nhẹ về chiều",
      "groupId": "G01",
      "question": "Người bệnh có sốt nhẹ về chiều không?",
      "severity": "Bình thường"
    },
    {
      "id": "S005",
      "name": "Sốt kéo dài, tăng dần theo kiểu bậc thang",
      "groupId": "G01",
      "question": "Người bệnh có sốt kéo dài, tăng dần theo kiểu bậc thang không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S006",
      "name": "Sốt kéo dài trên 1 tháng",
      "groupId": "G01",
      "question": "Người bệnh có sốt kéo dài trên 1 tháng không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S007",
      "name": "Cơn sốt điển hình: rét run - sốt nóng - vã mồ hôi",
      "groupId": "G01",
      "question": "Người bệnh có cơn sốt điển hình: rét run - sốt nóng - vã mồ hôi không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S008",
      "name": "Ớn lạnh, rét run",
      "groupId": "G01",
      "question": "Người bệnh có ớn lạnh, rét run không?",
      "severity": "Bình thường"
    },
    {
      "id": "S009",
      "name": "Không sốt hoặc chỉ sốt nhẹ",
      "groupId": "G01",
      "question": "Người bệnh có không sốt hoặc chỉ sốt nhẹ không?",
      "severity": "Bình thường"
    },
    {
      "id": "S010",
      "name": "Mệt mỏi, chán ăn",
      "groupId": "G01",
      "question": "Người bệnh có mệt mỏi, chán ăn không?",
      "severity": "Bình thường"
    },
    {
      "id": "S011",
      "name": "Sụt cân không rõ nguyên nhân",
      "groupId": "G01",
      "question": "Người bệnh có sụt cân không rõ nguyên nhân không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S012",
      "name": "Ra mồ hôi về đêm",
      "groupId": "G01",
      "question": "Người bệnh có ra mồ hôi về đêm không?",
      "severity": "Bình thường"
    },
    {
      "id": "S013",
      "name": "Sưng nổi hạch",
      "groupId": "G01",
      "question": "Người bệnh có sưng nổi hạch không?",
      "severity": "Bình thường"
    },
    {
      "id": "S014",
      "name": "Hạch sau tai, vùng chẩm sưng đau",
      "groupId": "G01",
      "question": "Người bệnh có hạch sau tai, vùng chẩm sưng đau không?",
      "severity": "Bình thường"
    },
    {
      "id": "S015",
      "name": "Đau mỏi cơ toàn thân",
      "groupId": "G01",
      "question": "Người bệnh có đau mỏi cơ toàn thân không?",
      "severity": "Bình thường"
    },
    {
      "id": "S016",
      "name": "Đau cơ bắp chân dữ dội",
      "groupId": "G01",
      "question": "Người bệnh có đau cơ bắp chân dữ dội không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S017",
      "name": "Mạch nhiệt phân ly (sốt cao nhưng mạch chậm)",
      "groupId": "G01",
      "question": "Người bệnh có mạch nhiệt phân ly (sốt cao nhưng mạch chậm) không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S018",
      "name": "Vật vã, li bì",
      "groupId": "G01",
      "question": "Người bệnh có vật vã, li bì không?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S019",
      "name": "Da xanh, niêm mạc nhợt",
      "groupId": "G01",
      "question": "Người bệnh có da xanh, niêm mạc nhợt không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S020",
      "name": "Run tay, vã mồ hôi, đói cồn cào",
      "groupId": "G01",
      "question": "Người bệnh có run tay, vã mồ hôi, đói cồn cào không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S021",
      "name": "Triệu chứng hết khi ăn/uống đường",
      "groupId": "G01",
      "question": "Người bệnh có triệu chứng hết khi ăn/uống đường không?",
      "severity": "Bình thường"
    },
    {
      "id": "S022",
      "name": "Sạm da, sạm niêm mạc",
      "groupId": "G01",
      "question": "Người bệnh có sạm da, sạm niêm mạc không?",
      "severity": "Bình thường"
    },
    {
      "id": "S023",
      "name": "Mặt tròn đỏ, béo trung tâm, gù trâu",
      "groupId": "G01",
      "question": "Người bệnh có mặt tròn đỏ, béo trung tâm, gù trâu không?",
      "severity": "Bình thường"
    },
    {
      "id": "S024",
      "name": "Ho (ho khan)",
      "groupId": "G02",
      "question": "Người bệnh có ho (ho khan) không?",
      "severity": "Bình thường"
    },
    {
      "id": "S025",
      "name": "Ho khạc đờm",
      "groupId": "G02",
      "question": "Người bệnh có ho khạc đờm không?",
      "severity": "Bình thường"
    },
    {
      "id": "S026",
      "name": "Ho kéo dài trên 2 tuần",
      "groupId": "G02",
      "question": "Người bệnh có ho kéo dài trên 2 tuần không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S027",
      "name": "Ho khạc đờm mạn tính (nhiều tháng trong năm)",
      "groupId": "G02",
      "question": "Người bệnh có ho khạc đờm mạn tính (nhiều tháng trong năm) không?",
      "severity": "Bình thường"
    },
    {
      "id": "S028",
      "name": "Ho khạc đờm mủ nhiều, nhất là buổi sáng",
      "groupId": "G02",
      "question": "Người bệnh có ho khạc đờm mủ nhiều, nhất là buổi sáng không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S029",
      "name": "Ho thành cơn kịch phát, liên tiếp",
      "groupId": "G02",
      "question": "Người bệnh có ho thành cơn kịch phát, liên tiếp không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S030",
      "name": "Tiếng rít khi hít vào sau cơn ho",
      "groupId": "G02",
      "question": "Người bệnh có tiếng rít khi hít vào sau cơn ho không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S031",
      "name": "Nôn sau cơn ho",
      "groupId": "G02",
      "question": "Người bệnh có nôn sau cơn ho không?",
      "severity": "Bình thường"
    },
    {
      "id": "S032",
      "name": "Ho ra máu",
      "groupId": "G02",
      "question": "Người bệnh có ho ra máu không?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S033",
      "name": "Ho về đêm hoặc sáng sớm",
      "groupId": "G02",
      "question": "Người bệnh có ho về đêm hoặc sáng sớm không?",
      "severity": "Bình thường"
    },
    {
      "id": "S034",
      "name": "Đờm mủ (vàng, xanh)",
      "groupId": "G02",
      "question": "Người bệnh có đờm mủ (vàng, xanh) không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S035",
      "name": "Khó thở",
      "groupId": "G02",
      "question": "Người bệnh có khó thở không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S036",
      "name": "Khó thở xuất hiện đột ngột",
      "groupId": "G02",
      "question": "Người bệnh có khó thở xuất hiện đột ngột không?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S037",
      "name": "Khó thở khi gắng sức",
      "groupId": "G02",
      "question": "Người bệnh có khó thở khi gắng sức không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S038",
      "name": "Khó thở tăng hơn bình thường",
      "groupId": "G02",
      "question": "Người bệnh có khó thở tăng hơn bình thường không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S039",
      "name": "Khó thở từng cơn",
      "groupId": "G02",
      "question": "Người bệnh có khó thở từng cơn không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S040",
      "name": "Khò khè",
      "groupId": "G02",
      "question": "Người bệnh có khò khè không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S041",
      "name": "Thở nhanh (theo tuổi; người lớn ≥ 22 lần/phút)",
      "groupId": "G02",
      "question": "Người bệnh có thở nhanh (theo tuổi; người lớn ≥ 22 lần/phút) không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S042",
      "name": "Rút lõm lồng ngực",
      "groupId": "G02",
      "question": "Người bệnh có rút lõm lồng ngực không?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S043",
      "name": "Cơn ngừng thở, tím tái ở trẻ nhỏ",
      "groupId": "G02",
      "question": "Người bệnh có cơn ngừng thở, tím tái ở trẻ nhỏ không?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S044",
      "name": "Thở rít",
      "groupId": "G02",
      "question": "Người bệnh có thở rít không?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S045",
      "name": "Nghe phổi có ran nổ",
      "groupId": "G02",
      "question": "Người bệnh có nghe phổi có ran nổ không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S046",
      "name": "Nghe phổi có ran rít, ran ngáy",
      "groupId": "G02",
      "question": "Người bệnh có nghe phổi có ran rít, ran ngáy không?",
      "severity": "Bình thường"
    },
    {
      "id": "S047",
      "name": "Đau ngực tăng khi hít sâu, khi ho",
      "groupId": "G02",
      "question": "Người bệnh có đau ngực tăng khi hít sâu, khi ho không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S048",
      "name": "Đau ngực đột ngột một bên như dao đâm",
      "groupId": "G02",
      "question": "Người bệnh có đau ngực đột ngột một bên như dao đâm không?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S049",
      "name": "Gõ vang, rung thanh mất, rì rào phế nang mất (tam chứng Galliard)",
      "groupId": "G02",
      "question": "Người bệnh có gõ vang, rung thanh mất, rì rào phế nang mất (tam chứng Galliard) không?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S050",
      "name": "Gõ đục, rung thanh giảm, rì rào phế nang giảm (hội chứng ba giảm)",
      "groupId": "G02",
      "question": "Người bệnh có gõ đục, rung thanh giảm, rì rào phế nang giảm (hội chứng ba giảm) không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S051",
      "name": "Ngón tay dùi trống",
      "groupId": "G02",
      "question": "Người bệnh có ngón tay dùi trống không?",
      "severity": "Bình thường"
    },
    {
      "id": "S052",
      "name": "Triệu chứng xuất hiện khi gặp lạnh, khói, bụi, gắng sức",
      "groupId": "G02",
      "question": "Người bệnh có triệu chứng xuất hiện khi gặp lạnh, khói, bụi, gắng sức không?",
      "severity": "Bình thường"
    },
    {
      "id": "S053",
      "name": "Đau rát họng",
      "groupId": "G03",
      "question": "Người bệnh có đau rát họng không?",
      "severity": "Bình thường"
    },
    {
      "id": "S054",
      "name": "Nuốt đau",
      "groupId": "G03",
      "question": "Người bệnh có nuốt đau không?",
      "severity": "Bình thường"
    },
    {
      "id": "S055",
      "name": "Amidan sưng đỏ, có mủ",
      "groupId": "G03",
      "question": "Người bệnh có amidan sưng đỏ, có mủ không?",
      "severity": "Bình thường"
    },
    {
      "id": "S056",
      "name": "Hạch góc hàm sưng đau",
      "groupId": "G03",
      "question": "Người bệnh có hạch góc hàm sưng đau không?",
      "severity": "Bình thường"
    },
    {
      "id": "S057",
      "name": "Giả mạc trắng ngà/xám, dai, dính ở họng, amidan",
      "groupId": "G03",
      "question": "Người bệnh có giả mạc trắng ngà/xám, dai, dính ở họng, amidan không?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S058",
      "name": "Cổ sưng to (cổ bạnh)",
      "groupId": "G03",
      "question": "Người bệnh có cổ sưng to (cổ bạnh) không?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S059",
      "name": "Nghẹt mũi",
      "groupId": "G03",
      "question": "Người bệnh có nghẹt mũi không?",
      "severity": "Bình thường"
    },
    {
      "id": "S060",
      "name": "Chảy nước mũi trong",
      "groupId": "G03",
      "question": "Người bệnh có chảy nước mũi trong không?",
      "severity": "Bình thường"
    },
    {
      "id": "S061",
      "name": "Chảy mũi mủ (trước hoặc xuống họng)",
      "groupId": "G03",
      "question": "Người bệnh có chảy mũi mủ (trước hoặc xuống họng) không?",
      "severity": "Bình thường"
    },
    {
      "id": "S062",
      "name": "Hắt hơi thành tràng",
      "groupId": "G03",
      "question": "Người bệnh có hắt hơi thành tràng không?",
      "severity": "Bình thường"
    },
    {
      "id": "S063",
      "name": "Ngứa mũi",
      "groupId": "G03",
      "question": "Người bệnh có ngứa mũi không?",
      "severity": "Bình thường"
    },
    {
      "id": "S064",
      "name": "Giảm ngửi",
      "groupId": "G03",
      "question": "Người bệnh có giảm ngửi không?",
      "severity": "Bình thường"
    },
    {
      "id": "S065",
      "name": "Mất hoặc giảm khứu giác, vị giác",
      "groupId": "G03",
      "question": "Người bệnh có mất hoặc giảm khứu giác, vị giác không?",
      "severity": "Bình thường"
    },
    {
      "id": "S066",
      "name": "Đau tức vùng mặt (má, trán)",
      "groupId": "G03",
      "question": "Người bệnh có đau tức vùng mặt (má, trán) không?",
      "severity": "Bình thường"
    },
    {
      "id": "S067",
      "name": "Triệu chứng mũi kéo dài trên 10 ngày hoặc nặng lên sau khi đã đỡ",
      "groupId": "G03",
      "question": "Người bệnh có triệu chứng mũi kéo dài trên 10 ngày hoặc nặng lên sau khi đã đỡ không?",
      "severity": "Bình thường"
    },
    {
      "id": "S068",
      "name": "Đau tai",
      "groupId": "G03",
      "question": "Người bệnh có đau tai không?",
      "severity": "Bình thường"
    },
    {
      "id": "S069",
      "name": "Chảy mủ tai",
      "groupId": "G03",
      "question": "Người bệnh có chảy mủ tai không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S070",
      "name": "Màng nhĩ đỏ, phồng",
      "groupId": "G03",
      "question": "Người bệnh có màng nhĩ đỏ, phồng không?",
      "severity": "Bình thường"
    },
    {
      "id": "S071",
      "name": "Đau tai tăng khi kéo vành tai, ấn bình tai",
      "groupId": "G03",
      "question": "Người bệnh có đau tai tăng khi kéo vành tai, ấn bình tai không?",
      "severity": "Bình thường"
    },
    {
      "id": "S072",
      "name": "Ống tai ngoài sưng nề",
      "groupId": "G03",
      "question": "Người bệnh có ống tai ngoài sưng nề không?",
      "severity": "Bình thường"
    },
    {
      "id": "S073",
      "name": "Ngứa tai",
      "groupId": "G03",
      "question": "Người bệnh có ngứa tai không?",
      "severity": "Bình thường"
    },
    {
      "id": "S074",
      "name": "Khàn tiếng",
      "groupId": "G03",
      "question": "Người bệnh có khàn tiếng không?",
      "severity": "Bình thường"
    },
    {
      "id": "S075",
      "name": "Ho ông ổng",
      "groupId": "G03",
      "question": "Người bệnh có ho ông ổng không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S076",
      "name": "Sưng đau tuyến mang tai (góc hàm, trước tai)",
      "groupId": "G03",
      "question": "Người bệnh có sưng đau tuyến mang tai (góc hàm, trước tai) không?",
      "severity": "Bình thường"
    },
    {
      "id": "S077",
      "name": "Buồn nôn",
      "groupId": "G04",
      "question": "Người bệnh có buồn nôn không?",
      "severity": "Bình thường"
    },
    {
      "id": "S078",
      "name": "Nôn",
      "groupId": "G04",
      "question": "Người bệnh có nôn không?",
      "severity": "Bình thường"
    },
    {
      "id": "S079",
      "name": "Nôn nhiều lần",
      "groupId": "G04",
      "question": "Người bệnh có nôn nhiều lần không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S080",
      "name": "Nôn vọt",
      "groupId": "G04",
      "question": "Người bệnh có nôn vọt không?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S081",
      "name": "Tiêu chảy ồ ạt, phân toàn nước như nước vo gạo",
      "groupId": "G04",
      "question": "Người bệnh có tiêu chảy ồ ạt, phân toàn nước như nước vo gạo không?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S082",
      "name": "Đi ngoài phân lỏng ≥ 3 lần/ngày",
      "groupId": "G04",
      "question": "Người bệnh có đi ngoài phân lỏng ≥ 3 lần/ngày không?",
      "severity": "Bình thường"
    },
    {
      "id": "S083",
      "name": "Tiêu chảy kéo dài trên 1 tháng",
      "groupId": "G04",
      "question": "Người bệnh có tiêu chảy kéo dài trên 1 tháng không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S084",
      "name": "Đi ngoài nhiều lần, mỗi lần ít phân",
      "groupId": "G04",
      "question": "Người bệnh có đi ngoài nhiều lần, mỗi lần ít phân không?",
      "severity": "Bình thường"
    },
    {
      "id": "S085",
      "name": "Táo bón hoặc tiêu chảy (xen kẽ)",
      "groupId": "G04",
      "question": "Người bệnh có táo bón hoặc tiêu chảy (xen kẽ) không?",
      "severity": "Bình thường"
    },
    {
      "id": "S086",
      "name": "Thay đổi số lần đi ngoài hoặc hình dạng phân",
      "groupId": "G04",
      "question": "Người bệnh có thay đổi số lần đi ngoài hoặc hình dạng phân không?",
      "severity": "Bình thường"
    },
    {
      "id": "S087",
      "name": "Đau bụng liên quan đến đại tiện",
      "groupId": "G04",
      "question": "Người bệnh có đau bụng liên quan đến đại tiện không?",
      "severity": "Bình thường"
    },
    {
      "id": "S088",
      "name": "Đau bụng tái diễn ≥ 1 ngày/tuần trong 3 tháng",
      "groupId": "G04",
      "question": "Người bệnh có đau bụng tái diễn ≥ 1 ngày/tuần trong 3 tháng không?",
      "severity": "Bình thường"
    },
    {
      "id": "S089",
      "name": "Đau bụng vùng gan / ấn đau vùng gan",
      "groupId": "G04",
      "question": "Người bệnh có đau bụng vùng gan / ấn đau vùng gan không?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S090",
      "name": "Đau bụng lan tỏa",
      "groupId": "G04",
      "question": "Người bệnh có đau bụng lan tỏa không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S091",
      "name": "Đau bụng hố chậu phải",
      "groupId": "G04",
      "question": "Người bệnh có đau bụng hố chậu phải không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S092",
      "name": "Đau khởi đầu quanh rốn rồi khu trú xuống hố chậu phải",
      "groupId": "G04",
      "question": "Người bệnh có đau khởi đầu quanh rốn rồi khu trú xuống hố chậu phải không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S093",
      "name": "Phản ứng thành bụng hố chậu phải, ấn đau điểm McBurney",
      "groupId": "G04",
      "question": "Người bệnh có phản ứng thành bụng hố chậu phải, ấn đau điểm McBurney không?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S094",
      "name": "Đau thượng vị có chu kỳ, liên quan bữa ăn",
      "groupId": "G04",
      "question": "Người bệnh có đau thượng vị có chu kỳ, liên quan bữa ăn không?",
      "severity": "Bình thường"
    },
    {
      "id": "S095",
      "name": "Đau thượng vị dữ dội lan ra sau lưng",
      "groupId": "G04",
      "question": "Người bệnh có đau thượng vị dữ dội lan ra sau lưng không?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S096",
      "name": "Đau hạ sườn phải",
      "groupId": "G04",
      "question": "Người bệnh có đau hạ sườn phải không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S097",
      "name": "Dấu hiệu Murphy dương tính",
      "groupId": "G04",
      "question": "Người bệnh có dấu hiệu Murphy dương tính không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S098",
      "name": "Đau xuất hiện sau bữa ăn nhiều mỡ",
      "groupId": "G04",
      "question": "Người bệnh có đau xuất hiện sau bữa ăn nhiều mỡ không?",
      "severity": "Bình thường"
    },
    {
      "id": "S099",
      "name": "Ợ chua, ợ hơi",
      "groupId": "G04",
      "question": "Người bệnh có ợ chua, ợ hơi không?",
      "severity": "Bình thường"
    },
    {
      "id": "S100",
      "name": "Nóng rát sau xương ức",
      "groupId": "G04",
      "question": "Người bệnh có nóng rát sau xương ức không?",
      "severity": "Bình thường"
    },
    {
      "id": "S101",
      "name": "Triệu chứng tăng khi nằm hoặc sau ăn no",
      "groupId": "G04",
      "question": "Người bệnh có triệu chứng tăng khi nằm hoặc sau ăn no không?",
      "severity": "Bình thường"
    },
    {
      "id": "S102",
      "name": "Nôn ra máu hoặc đi ngoài phân đen/máu",
      "groupId": "G04",
      "question": "Người bệnh có nôn ra máu hoặc đi ngoài phân đen/máu không?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S103",
      "name": "Nôn ra máu, đi ngoài phân đen như bã cà phê",
      "groupId": "G04",
      "question": "Người bệnh có nôn ra máu, đi ngoài phân đen như bã cà phê không?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S104",
      "name": "Gan to, lách to",
      "groupId": "G04",
      "question": "Người bệnh có gan to, lách to không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S105",
      "name": "Lách to",
      "groupId": "G04",
      "question": "Người bệnh có lách to không?",
      "severity": "Bình thường"
    },
    {
      "id": "S106",
      "name": "Vàng da, vàng mắt",
      "groupId": "G04",
      "question": "Người bệnh có vàng da, vàng mắt không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S107",
      "name": "Nước tiểu sẫm màu",
      "groupId": "G04",
      "question": "Người bệnh có nước tiểu sẫm màu không?",
      "severity": "Bình thường"
    },
    {
      "id": "S108",
      "name": "Cổ trướng (bụng báng)",
      "groupId": "G04",
      "question": "Người bệnh có cổ trướng (bụng báng) không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S109",
      "name": "Sao mạch, bàn tay son",
      "groupId": "G04",
      "question": "Người bệnh có sao mạch, bàn tay son không?",
      "severity": "Bình thường"
    },
    {
      "id": "S110",
      "name": "Tuần hoàn bàng hệ ở bụng",
      "groupId": "G04",
      "question": "Người bệnh có tuần hoàn bàng hệ ở bụng không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S111",
      "name": "Môi khô, lưỡi bẩn, hơi thở hôi",
      "groupId": "G04",
      "question": "Người bệnh có môi khô, lưỡi bẩn, hơi thở hôi không?",
      "severity": "Bình thường"
    },
    {
      "id": "S112",
      "name": "Đau quặn bụng",
      "groupId": "G04",
      "question": "Người bệnh có đau quặn bụng không?",
      "severity": "Bình thường"
    },
    {
      "id": "S113",
      "name": "Mót rặn",
      "groupId": "G04",
      "question": "Người bệnh có mót rặn không?",
      "severity": "Bình thường"
    },
    {
      "id": "S114",
      "name": "Phân nhầy máu",
      "groupId": "G04",
      "question": "Người bệnh có phân nhầy máu không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S115",
      "name": "Loét miệng, nhiệt miệng",
      "groupId": "G04",
      "question": "Người bệnh có loét miệng, nhiệt miệng không?",
      "severity": "Bình thường"
    },
    {
      "id": "S116",
      "name": "Nấm miệng (mảng trắng ở lưỡi, niêm mạc miệng)",
      "groupId": "G04",
      "question": "Người bệnh có nấm miệng (mảng trắng ở lưỡi, niêm mạc miệng) không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S117",
      "name": "Chấm/nốt xuất huyết dưới da, chảy máu cam, chảy máu chân răng",
      "groupId": "G05",
      "question": "Người bệnh có chấm/nốt xuất huyết dưới da, chảy máu cam, chảy máu chân răng không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S118",
      "name": "Xuất huyết niêm mạc (lợi, mũi, kinh nguyệt kéo dài)",
      "groupId": "G05",
      "question": "Người bệnh có xuất huyết niêm mạc (lợi, mũi, kinh nguyệt kéo dài) không?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S119",
      "name": "Ban xuất huyết hoại tử lan nhanh",
      "groupId": "G05",
      "question": "Người bệnh có ban xuất huyết hoại tử lan nhanh không?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S120",
      "name": "Ban dát sẩn đỏ mọc từ sau tai, mặt lan xuống thân, chi",
      "groupId": "G05",
      "question": "Người bệnh có ban dát sẩn đỏ mọc từ sau tai, mặt lan xuống thân, chi không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S121",
      "name": "Hạt Koplik (chấm trắng nhỏ ở niêm mạc má)",
      "groupId": "G05",
      "question": "Người bệnh có hạt Koplik (chấm trắng nhỏ ở niêm mạc má) không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S122",
      "name": "Ban dát sẩn nhỏ, lan nhanh trong 24 giờ",
      "groupId": "G05",
      "question": "Người bệnh có ban dát sẩn nhỏ, lan nhanh trong 24 giờ không?",
      "severity": "Bình thường"
    },
    {
      "id": "S123",
      "name": "Phỏng nước ở lòng bàn tay, bàn chân, gối, mông",
      "groupId": "G05",
      "question": "Người bệnh có phỏng nước ở lòng bàn tay, bàn chân, gối, mông không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S124",
      "name": "Phỏng nước nhiều lứa tuổi (mới, cũ, đóng vảy) rải rác toàn thân",
      "groupId": "G05",
      "question": "Người bệnh có phỏng nước nhiều lứa tuổi (mới, cũ, đóng vảy) rải rác toàn thân không?",
      "severity": "Bình thường"
    },
    {
      "id": "S125",
      "name": "Phỏng nước ở niêm mạc miệng, sinh dục",
      "groupId": "G05",
      "question": "Người bệnh có phỏng nước ở niêm mạc miệng, sinh dục không?",
      "severity": "Bình thường"
    },
    {
      "id": "S126",
      "name": "Ban tiến triển dát - sẩn - mụn nước - mụn mủ - đóng vảy",
      "groupId": "G05",
      "question": "Người bệnh có ban tiến triển dát - sẩn - mụn nước - mụn mủ - đóng vảy không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S127",
      "name": "Mụn nước thành chùm theo một khoanh da một bên cơ thể",
      "groupId": "G05",
      "question": "Người bệnh có mụn nước thành chùm theo một khoanh da một bên cơ thể không?",
      "severity": "Bình thường"
    },
    {
      "id": "S128",
      "name": "Đau rát, châm chích vùng da",
      "groupId": "G05",
      "question": "Người bệnh có đau rát, châm chích vùng da không?",
      "severity": "Bình thường"
    },
    {
      "id": "S129",
      "name": "Ngứa da",
      "groupId": "G05",
      "question": "Người bệnh có ngứa da không?",
      "severity": "Bình thường"
    },
    {
      "id": "S130",
      "name": "Ngứa mạn tính, tái phát",
      "groupId": "G05",
      "question": "Người bệnh có ngứa mạn tính, tái phát không?",
      "severity": "Bình thường"
    },
    {
      "id": "S131",
      "name": "Ngứa dữ dội về đêm",
      "groupId": "G05",
      "question": "Người bệnh có ngứa dữ dội về đêm không?",
      "severity": "Bình thường"
    },
    {
      "id": "S132",
      "name": "Mụn nước ở kẽ ngón tay, cổ tay, nếp gấp",
      "groupId": "G05",
      "question": "Người bệnh có mụn nước ở kẽ ngón tay, cổ tay, nếp gấp không?",
      "severity": "Bình thường"
    },
    {
      "id": "S133",
      "name": "Rãnh ghẻ (đường hầm nhỏ dưới da)",
      "groupId": "G05",
      "question": "Người bệnh có rãnh ghẻ (đường hầm nhỏ dưới da) không?",
      "severity": "Bình thường"
    },
    {
      "id": "S134",
      "name": "Bọng nước nông, dễ vỡ",
      "groupId": "G05",
      "question": "Người bệnh có bọng nước nông, dễ vỡ không?",
      "severity": "Bình thường"
    },
    {
      "id": "S135",
      "name": "Vảy tiết màu vàng mật ong",
      "groupId": "G05",
      "question": "Người bệnh có vảy tiết màu vàng mật ong không?",
      "severity": "Bình thường"
    },
    {
      "id": "S136",
      "name": "Sẩn phù ngứa, xuất hiện và mất đi trong 24 giờ",
      "groupId": "G05",
      "question": "Người bệnh có sẩn phù ngứa, xuất hiện và mất đi trong 24 giờ không?",
      "severity": "Bình thường"
    },
    {
      "id": "S137",
      "name": "Phù môi, mi mắt, lưỡi (phù mạch)",
      "groupId": "G05",
      "question": "Người bệnh có phù môi, mi mắt, lưỡi (phù mạch) không?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S138",
      "name": "Da khô",
      "groupId": "G05",
      "question": "Người bệnh có da khô không?",
      "severity": "Bình thường"
    },
    {
      "id": "S139",
      "name": "Tổn thương chàm ở nếp gấp khuỷu, khoeo",
      "groupId": "G05",
      "question": "Người bệnh có tổn thương chàm ở nếp gấp khuỷu, khoeo không?",
      "severity": "Bình thường"
    },
    {
      "id": "S140",
      "name": "Tổn thương chàm ở hai má (trẻ nhũ nhi)",
      "groupId": "G05",
      "question": "Người bệnh có tổn thương chàm ở hai má (trẻ nhũ nhi) không?",
      "severity": "Bình thường"
    },
    {
      "id": "S141",
      "name": "Mảng đỏ ranh giới rõ, phủ vảy trắng dày",
      "groupId": "G05",
      "question": "Người bệnh có mảng đỏ ranh giới rõ, phủ vảy trắng dày không?",
      "severity": "Bình thường"
    },
    {
      "id": "S142",
      "name": "Tổn thương ở vùng tì đè (khuỷu, gối, da đầu)",
      "groupId": "G05",
      "question": "Người bệnh có tổn thương ở vùng tì đè (khuỷu, gối, da đầu) không?",
      "severity": "Bình thường"
    },
    {
      "id": "S143",
      "name": "Cạo vảy thấy giọt sương máu (dấu hiệu Auspitz)",
      "groupId": "G05",
      "question": "Người bệnh có cạo vảy thấy giọt sương máu (dấu hiệu Auspitz) không?",
      "severity": "Bình thường"
    },
    {
      "id": "S144",
      "name": "Móng rỗ, dày móng",
      "groupId": "G05",
      "question": "Người bệnh có móng rỗ, dày móng không?",
      "severity": "Bình thường"
    },
    {
      "id": "S145",
      "name": "Dát đỏ hình tròn, bờ có mụn nước, lành ở giữa",
      "groupId": "G05",
      "question": "Người bệnh có dát đỏ hình tròn, bờ có mụn nước, lành ở giữa không?",
      "severity": "Bình thường"
    },
    {
      "id": "S146",
      "name": "Dát giảm/tăng sắc tố có vảy mịn như phấn",
      "groupId": "G05",
      "question": "Người bệnh có dát giảm/tăng sắc tố có vảy mịn như phấn không?",
      "severity": "Bình thường"
    },
    {
      "id": "S147",
      "name": "Tổn thương ở ngực, lưng, cổ",
      "groupId": "G05",
      "question": "Người bệnh có tổn thương ở ngực, lưng, cổ không?",
      "severity": "Bình thường"
    },
    {
      "id": "S148",
      "name": "Bọng nước, trợt da lan rộng",
      "groupId": "G05",
      "question": "Người bệnh có bọng nước, trợt da lan rộng không?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S149",
      "name": "Tổn thương ≥ 2 niêm mạc (mắt, miệng, sinh dục)",
      "groupId": "G05",
      "question": "Người bệnh có tổn thương ≥ 2 niêm mạc (mắt, miệng, sinh dục) không?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S150",
      "name": "Ban đỏ hình cánh bướm ở mặt",
      "groupId": "G05",
      "question": "Người bệnh có ban đỏ hình cánh bướm ở mặt không?",
      "severity": "Bình thường"
    },
    {
      "id": "S151",
      "name": "Nhạy cảm ánh nắng (ban xuất hiện khi ra nắng)",
      "groupId": "G05",
      "question": "Người bệnh có nhạy cảm ánh nắng (ban xuất hiện khi ra nắng) không?",
      "severity": "Bình thường"
    },
    {
      "id": "S152",
      "name": "Rạn da màu đỏ tím",
      "groupId": "G05",
      "question": "Người bệnh có rạn da màu đỏ tím không?",
      "severity": "Bình thường"
    },
    {
      "id": "S153",
      "name": "Vết loét đóng vảy đen ở vùng da ẩm kín (nách, bẹn)",
      "groupId": "G05",
      "question": "Người bệnh có vết loét đóng vảy đen ở vùng da ẩm kín (nách, bẹn) không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S154",
      "name": "Đào ban (dát hồng nhỏ ở bụng, ngực)",
      "groupId": "G05",
      "question": "Người bệnh có đào ban (dát hồng nhỏ ở bụng, ngực) không?",
      "severity": "Bình thường"
    },
    {
      "id": "S155",
      "name": "Hạt tophi quanh khớp, vành tai",
      "groupId": "G05",
      "question": "Người bệnh có hạt tophi quanh khớp, vành tai không?",
      "severity": "Bình thường"
    },
    {
      "id": "S156",
      "name": "Đau đầu",
      "groupId": "G06",
      "question": "Người bệnh có đau đầu không?",
      "severity": "Bình thường"
    },
    {
      "id": "S157",
      "name": "Đau nhức hai hốc mắt",
      "groupId": "G06",
      "question": "Người bệnh có đau nhức hai hốc mắt không?",
      "severity": "Bình thường"
    },
    {
      "id": "S158",
      "name": "Đau đầu vùng chẩm",
      "groupId": "G06",
      "question": "Người bệnh có đau đầu vùng chẩm không?",
      "severity": "Bình thường"
    },
    {
      "id": "S159",
      "name": "Đau đầu dữ dội đột ngột, chưa từng có",
      "groupId": "G06",
      "question": "Người bệnh có đau đầu dữ dội đột ngột, chưa từng có không?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S160",
      "name": "Đau nửa đầu theo nhịp mạch",
      "groupId": "G06",
      "question": "Người bệnh có đau nửa đầu theo nhịp mạch không?",
      "severity": "Bình thường"
    },
    {
      "id": "S161",
      "name": "Đau đầu hai bên kiểu đè ép, thắt chặt",
      "groupId": "G06",
      "question": "Người bệnh có đau đầu hai bên kiểu đè ép, thắt chặt không?",
      "severity": "Bình thường"
    },
    {
      "id": "S162",
      "name": "Đau đầu tái diễn nhiều lần",
      "groupId": "G06",
      "question": "Người bệnh có đau đầu tái diễn nhiều lần không?",
      "severity": "Bình thường"
    },
    {
      "id": "S163",
      "name": "Đau tăng khi vận động thông thường",
      "groupId": "G06",
      "question": "Người bệnh có đau tăng khi vận động thông thường không?",
      "severity": "Bình thường"
    },
    {
      "id": "S164",
      "name": "Sợ ánh sáng, sợ tiếng động",
      "groupId": "G06",
      "question": "Người bệnh có sợ ánh sáng, sợ tiếng động không?",
      "severity": "Bình thường"
    },
    {
      "id": "S165",
      "name": "Tiền triệu thị giác trước cơn đau (chớp sáng, ám điểm)",
      "groupId": "G06",
      "question": "Người bệnh có tiền triệu thị giác trước cơn đau (chớp sáng, ám điểm) không?",
      "severity": "Bình thường"
    },
    {
      "id": "S166",
      "name": "Không kèm buồn nôn",
      "groupId": "G06",
      "question": "Người bệnh có không kèm buồn nôn không?",
      "severity": "Bình thường"
    },
    {
      "id": "S167",
      "name": "Chóng mặt",
      "groupId": "G06",
      "question": "Người bệnh có chóng mặt không?",
      "severity": "Bình thường"
    },
    {
      "id": "S168",
      "name": "Chóng mặt quay khi thay đổi tư thế đầu",
      "groupId": "G06",
      "question": "Người bệnh có chóng mặt quay khi thay đổi tư thế đầu không?",
      "severity": "Bình thường"
    },
    {
      "id": "S169",
      "name": "Cơn chóng mặt ngắn dưới 1 phút",
      "groupId": "G06",
      "question": "Người bệnh có cơn chóng mặt ngắn dưới 1 phút không?",
      "severity": "Bình thường"
    },
    {
      "id": "S170",
      "name": "Rối loạn ý thức (lơ mơ, lú lẫn, hôn mê)",
      "groupId": "G06",
      "question": "Người bệnh có rối loạn ý thức (lơ mơ, lú lẫn, hôn mê) không?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S171",
      "name": "Rối loạn hành vi, tâm thần",
      "groupId": "G06",
      "question": "Người bệnh có rối loạn hành vi, tâm thần không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S172",
      "name": "Co giật",
      "groupId": "G06",
      "question": "Người bệnh có co giật không?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S173",
      "name": "≥ 2 cơn co giật không có yếu tố khởi phát, cách nhau > 24 giờ",
      "groupId": "G06",
      "question": "Người bệnh có ≥ 2 cơn co giật không có yếu tố khởi phát, cách nhau > 24 giờ không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S174",
      "name": "Mất ý thức tạm thời trong cơn",
      "groupId": "G06",
      "question": "Người bệnh có mất ý thức tạm thời trong cơn không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S175",
      "name": "Cắn lưỡi, tiểu dầm trong cơn",
      "groupId": "G06",
      "question": "Người bệnh có cắn lưỡi, tiểu dầm trong cơn không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S176",
      "name": "Giật mình chới với khi ngủ",
      "groupId": "G06",
      "question": "Người bệnh có giật mình chới với khi ngủ không?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S177",
      "name": "Cứng gáy",
      "groupId": "G06",
      "question": "Người bệnh có cứng gáy không?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S178",
      "name": "Dấu hiệu Kernig / Brudzinski dương tính",
      "groupId": "G06",
      "question": "Người bệnh có dấu hiệu Kernig / Brudzinski dương tính không?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S179",
      "name": "Không có dấu hiệu màng não",
      "groupId": "G06",
      "question": "Người bệnh có không có dấu hiệu màng não không?",
      "severity": "Bình thường"
    },
    {
      "id": "S180",
      "name": "Cứng hàm, khó há miệng",
      "groupId": "G06",
      "question": "Người bệnh có cứng hàm, khó há miệng không?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S181",
      "name": "Co cứng cơ toàn thân",
      "groupId": "G06",
      "question": "Người bệnh có co cứng cơ toàn thân không?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S182",
      "name": "Cơn co giật khi bị kích thích (ánh sáng, tiếng động)",
      "groupId": "G06",
      "question": "Người bệnh có cơn co giật khi bị kích thích (ánh sáng, tiếng động) không?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S183",
      "name": "Sợ nước, sợ gió, sợ ánh sáng",
      "groupId": "G06",
      "question": "Người bệnh có sợ nước, sợ gió, sợ ánh sáng không?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S184",
      "name": "Kích động, tăng tiết nước bọt",
      "groupId": "G06",
      "question": "Người bệnh có kích động, tăng tiết nước bọt không?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S185",
      "name": "Yếu, liệt nửa người",
      "groupId": "G06",
      "question": "Người bệnh có yếu, liệt nửa người không?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S186",
      "name": "Méo miệng",
      "groupId": "G06",
      "question": "Người bệnh có méo miệng không?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S187",
      "name": "Nói khó, nói ngọng",
      "groupId": "G06",
      "question": "Người bệnh có nói khó, nói ngọng không?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S188",
      "name": "Triệu chứng khởi phát đột ngột",
      "groupId": "G06",
      "question": "Người bệnh có triệu chứng khởi phát đột ngột không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S189",
      "name": "Triệu chứng hồi phục hoàn toàn trong 24 giờ",
      "groupId": "G06",
      "question": "Người bệnh có triệu chứng hồi phục hoàn toàn trong 24 giờ không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S190",
      "name": "Liệt mặt một bên",
      "groupId": "G06",
      "question": "Người bệnh có liệt mặt một bên không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S191",
      "name": "Không nhắm kín mắt bên liệt",
      "groupId": "G06",
      "question": "Người bệnh có không nhắm kín mắt bên liệt không?",
      "severity": "Bình thường"
    },
    {
      "id": "S192",
      "name": "Mất nếp nhăn trán bên liệt",
      "groupId": "G06",
      "question": "Người bệnh có mất nếp nhăn trán bên liệt không?",
      "severity": "Bình thường"
    },
    {
      "id": "S193",
      "name": "Không yếu liệt tay chân",
      "groupId": "G06",
      "question": "Người bệnh có không yếu liệt tay chân không?",
      "severity": "Bình thường"
    },
    {
      "id": "S194",
      "name": "Chậm vận động",
      "groupId": "G06",
      "question": "Người bệnh có chậm vận động không?",
      "severity": "Bình thường"
    },
    {
      "id": "S195",
      "name": "Run khi nghỉ",
      "groupId": "G06",
      "question": "Người bệnh có run khi nghỉ không?",
      "severity": "Bình thường"
    },
    {
      "id": "S196",
      "name": "Cứng đờ cơ (tăng trương lực kiểu ống chì)",
      "groupId": "G06",
      "question": "Người bệnh có cứng đờ cơ (tăng trương lực kiểu ống chì) không?",
      "severity": "Bình thường"
    },
    {
      "id": "S197",
      "name": "Tê bì chân",
      "groupId": "G06",
      "question": "Người bệnh có tê bì chân không?",
      "severity": "Bình thường"
    },
    {
      "id": "S198",
      "name": "Đau thắt ngực kiểu đè ép sau xương ức, lan tay trái/hàm, kéo dài > 20 phút",
      "groupId": "G07",
      "question": "Người bệnh có đau thắt ngực kiểu đè ép sau xương ức, lan tay trái/hàm, kéo dài > 20 phút không?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S199",
      "name": "Vã mồ hôi",
      "groupId": "G07",
      "question": "Người bệnh có vã mồ hôi không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S200",
      "name": "Hồi hộp, đánh trống ngực",
      "groupId": "G07",
      "question": "Người bệnh có hồi hộp, đánh trống ngực không?",
      "severity": "Bình thường"
    },
    {
      "id": "S201",
      "name": "Mạch không đều",
      "groupId": "G07",
      "question": "Người bệnh có mạch không đều không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S202",
      "name": "Nhịp tim nhanh",
      "groupId": "G07",
      "question": "Người bệnh có nhịp tim nhanh không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S203",
      "name": "Huyết áp ≥ 140/90 mmHg qua nhiều lần đo",
      "groupId": "G07",
      "question": "Người bệnh có huyết áp ≥ 140/90 mmHg qua nhiều lần đo không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S204",
      "name": "Huyết áp đo tại nhà ≥ 135/85 mmHg",
      "groupId": "G07",
      "question": "Người bệnh có huyết áp đo tại nhà ≥ 135/85 mmHg không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S205",
      "name": "Huyết áp thấp",
      "groupId": "G07",
      "question": "Người bệnh có huyết áp thấp không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S206",
      "name": "Tụt huyết áp (HA tâm thu < 90 mmHg)",
      "groupId": "G07",
      "question": "Người bệnh có tụt huyết áp (HA tâm thu < 90 mmHg) không?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S207",
      "name": "Huyết áp tâm thu ≤ 100 mmHg",
      "groupId": "G07",
      "question": "Người bệnh có huyết áp tâm thu ≤ 100 mmHg không?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S208",
      "name": "Huyết áp kẹt (hiệu áp ≤ 20 mmHg)",
      "groupId": "G07",
      "question": "Người bệnh có huyết áp kẹt (hiệu áp ≤ 20 mmHg) không?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S209",
      "name": "Chân tay lạnh, mạch nhanh nhỏ",
      "groupId": "G07",
      "question": "Người bệnh có chân tay lạnh, mạch nhanh nhỏ không?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S210",
      "name": "Khó thở khi nằm, phải kê cao gối",
      "groupId": "G07",
      "question": "Người bệnh có khó thở khi nằm, phải kê cao gối không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S211",
      "name": "Khó thở kịch phát về đêm",
      "groupId": "G07",
      "question": "Người bệnh có khó thở kịch phát về đêm không?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S212",
      "name": "Phù chân",
      "groupId": "G07",
      "question": "Người bệnh có phù chân không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S213",
      "name": "Tĩnh mạch cổ nổi",
      "groupId": "G07",
      "question": "Người bệnh có tĩnh mạch cổ nổi không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S214",
      "name": "Đau ngực nhói, tăng khi nằm ngửa, giảm khi ngồi cúi ra trước",
      "groupId": "G07",
      "question": "Người bệnh có đau ngực nhói, tăng khi nằm ngửa, giảm khi ngồi cúi ra trước không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S215",
      "name": "Tiếng cọ màng ngoài tim",
      "groupId": "G07",
      "question": "Người bệnh có tiếng cọ màng ngoài tim không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S216",
      "name": "Sưng, đau, nóng một bên chân",
      "groupId": "G07",
      "question": "Người bệnh có sưng, đau, nóng một bên chân không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S217",
      "name": "Đau bắp chân khi đi, đỡ khi nghỉ (đau cách hồi)",
      "groupId": "G07",
      "question": "Người bệnh có đau bắp chân khi đi, đỡ khi nghỉ (đau cách hồi) không?",
      "severity": "Bình thường"
    },
    {
      "id": "S218",
      "name": "Mạch chi dưới yếu hoặc mất",
      "groupId": "G07",
      "question": "Người bệnh có mạch chi dưới yếu hoặc mất không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S219",
      "name": "Khát nhiều, uống nhiều, tiểu nhiều",
      "groupId": "G08",
      "question": "Người bệnh có khát nhiều, uống nhiều, tiểu nhiều không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S220",
      "name": "Ăn nhiều nhưng gầy sút",
      "groupId": "G08",
      "question": "Người bệnh có ăn nhiều nhưng gầy sút không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S221",
      "name": "Thở nhanh sâu (kiểu Kussmaul)",
      "groupId": "G08",
      "question": "Người bệnh có thở nhanh sâu (kiểu Kussmaul) không?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S222",
      "name": "Hơi thở có mùi trái cây (mùi ceton)",
      "groupId": "G08",
      "question": "Người bệnh có hơi thở có mùi trái cây (mùi ceton) không?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S223",
      "name": "Bỏ hoặc giảm liều insulin",
      "groupId": "G08",
      "question": "Người bệnh có bỏ hoặc giảm liều insulin không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S224",
      "name": "Run tay",
      "groupId": "G08",
      "question": "Người bệnh có run tay không?",
      "severity": "Bình thường"
    },
    {
      "id": "S225",
      "name": "Sợ nóng, ra nhiều mồ hôi",
      "groupId": "G08",
      "question": "Người bệnh có sợ nóng, ra nhiều mồ hôi không?",
      "severity": "Bình thường"
    },
    {
      "id": "S226",
      "name": "Bướu giáp lan tỏa",
      "groupId": "G08",
      "question": "Người bệnh có bướu giáp lan tỏa không?",
      "severity": "Bình thường"
    },
    {
      "id": "S227",
      "name": "Lồi mắt",
      "groupId": "G08",
      "question": "Người bệnh có lồi mắt không?",
      "severity": "Bình thường"
    },
    {
      "id": "S228",
      "name": "Sợ lạnh",
      "groupId": "G08",
      "question": "Người bệnh có sợ lạnh không?",
      "severity": "Bình thường"
    },
    {
      "id": "S229",
      "name": "Tăng cân, táo bón",
      "groupId": "G08",
      "question": "Người bệnh có tăng cân, táo bón không?",
      "severity": "Bình thường"
    },
    {
      "id": "S230",
      "name": "Phù niêm (da khô, dày, phù cứng không ấn lõm)",
      "groupId": "G08",
      "question": "Người bệnh có phù niêm (da khô, dày, phù cứng không ấn lõm) không?",
      "severity": "Bình thường"
    },
    {
      "id": "S231",
      "name": "Yếu cơ gốc chi",
      "groupId": "G08",
      "question": "Người bệnh có yếu cơ gốc chi không?",
      "severity": "Bình thường"
    },
    {
      "id": "S232",
      "name": "Đau khớp",
      "groupId": "G09",
      "question": "Người bệnh có đau khớp không?",
      "severity": "Bình thường"
    },
    {
      "id": "S233",
      "name": "Khớp sưng nóng đỏ đau cấp tính",
      "groupId": "G09",
      "question": "Người bệnh có khớp sưng nóng đỏ đau cấp tính không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S234",
      "name": "Sưng nóng đỏ đau dữ dội khớp bàn ngón chân cái",
      "groupId": "G09",
      "question": "Người bệnh có sưng nóng đỏ đau dữ dội khớp bàn ngón chân cái không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S235",
      "name": "Cơn đau khởi phát đột ngột về đêm",
      "groupId": "G09",
      "question": "Người bệnh có cơn đau khởi phát đột ngột về đêm không?",
      "severity": "Bình thường"
    },
    {
      "id": "S236",
      "name": "Sưng đau nhiều khớp",
      "groupId": "G09",
      "question": "Người bệnh có sưng đau nhiều khớp không?",
      "severity": "Bình thường"
    },
    {
      "id": "S237",
      "name": "Viêm các khớp nhỏ bàn tay, cổ tay đối xứng hai bên",
      "groupId": "G09",
      "question": "Người bệnh có viêm các khớp nhỏ bàn tay, cổ tay đối xứng hai bên không?",
      "severity": "Bình thường"
    },
    {
      "id": "S238",
      "name": "Cứng khớp buổi sáng kéo dài trên 1 giờ",
      "groupId": "G09",
      "question": "Người bệnh có cứng khớp buổi sáng kéo dài trên 1 giờ không?",
      "severity": "Bình thường"
    },
    {
      "id": "S239",
      "name": "Cứng khớp buổi sáng dưới 30 phút",
      "groupId": "G09",
      "question": "Người bệnh có cứng khớp buổi sáng dưới 30 phút không?",
      "severity": "Bình thường"
    },
    {
      "id": "S240",
      "name": "Triệu chứng kéo dài trên 6 tuần",
      "groupId": "G09",
      "question": "Người bệnh có triệu chứng kéo dài trên 6 tuần không?",
      "severity": "Bình thường"
    },
    {
      "id": "S241",
      "name": "Đau khớp gối tăng khi vận động, giảm khi nghỉ",
      "groupId": "G09",
      "question": "Người bệnh có đau khớp gối tăng khi vận động, giảm khi nghỉ không?",
      "severity": "Bình thường"
    },
    {
      "id": "S242",
      "name": "Tiếng lục khục khi cử động khớp",
      "groupId": "G09",
      "question": "Người bệnh có tiếng lục khục khi cử động khớp không?",
      "severity": "Bình thường"
    },
    {
      "id": "S243",
      "name": "Gãy xương sau chấn thương nhẹ",
      "groupId": "G09",
      "question": "Người bệnh có gãy xương sau chấn thương nhẹ không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S244",
      "name": "Giảm chiều cao, gù lưng",
      "groupId": "G09",
      "question": "Người bệnh có giảm chiều cao, gù lưng không?",
      "severity": "Bình thường"
    },
    {
      "id": "S245",
      "name": "Đau thắt lưng kiểu viêm > 3 tháng (đau đêm, cứng sáng, đỡ khi vận động)",
      "groupId": "G09",
      "question": "Người bệnh có đau thắt lưng kiểu viêm > 3 tháng (đau đêm, cứng sáng, đỡ khi vận động) không?",
      "severity": "Bình thường"
    },
    {
      "id": "S246",
      "name": "Đau thắt lưng lan xuống mông, chân",
      "groupId": "G09",
      "question": "Người bệnh có đau thắt lưng lan xuống mông, chân không?",
      "severity": "Bình thường"
    },
    {
      "id": "S247",
      "name": "Dấu hiệu Lasègue dương tính",
      "groupId": "G09",
      "question": "Người bệnh có dấu hiệu Lasègue dương tính không?",
      "severity": "Bình thường"
    },
    {
      "id": "S248",
      "name": "Khởi phát sau mang vác nặng, sai tư thế",
      "groupId": "G09",
      "question": "Người bệnh có khởi phát sau mang vác nặng, sai tư thế không?",
      "severity": "Bình thường"
    },
    {
      "id": "S249",
      "name": "Đau vùng vai",
      "groupId": "G09",
      "question": "Người bệnh có đau vùng vai không?",
      "severity": "Bình thường"
    },
    {
      "id": "S250",
      "name": "Hạn chế dạng, xoay khớp vai",
      "groupId": "G09",
      "question": "Người bệnh có hạn chế dạng, xoay khớp vai không?",
      "severity": "Bình thường"
    },
    {
      "id": "S251",
      "name": "Đau tăng về đêm",
      "groupId": "G09",
      "question": "Người bệnh có đau tăng về đêm không?",
      "severity": "Bình thường"
    },
    {
      "id": "S252",
      "name": "Tiểu buốt",
      "groupId": "G10",
      "question": "Người bệnh có tiểu buốt không?",
      "severity": "Bình thường"
    },
    {
      "id": "S253",
      "name": "Tiểu rắt, tiểu gấp",
      "groupId": "G10",
      "question": "Người bệnh có tiểu rắt, tiểu gấp không?",
      "severity": "Bình thường"
    },
    {
      "id": "S254",
      "name": "Nước tiểu đục",
      "groupId": "G10",
      "question": "Người bệnh có nước tiểu đục không?",
      "severity": "Bình thường"
    },
    {
      "id": "S255",
      "name": "Đau vùng hông lưng",
      "groupId": "G10",
      "question": "Người bệnh có đau vùng hông lưng không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S256",
      "name": "Rung thận dương tính",
      "groupId": "G10",
      "question": "Người bệnh có rung thận dương tính không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S257",
      "name": "Cơn đau quặn dữ dội vùng thắt lưng lan xuống bẹn",
      "groupId": "G10",
      "question": "Người bệnh có cơn đau quặn dữ dội vùng thắt lưng lan xuống bẹn không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S258",
      "name": "Tiểu ra máu (nước tiểu đỏ, màu nước rửa thịt)",
      "groupId": "G10",
      "question": "Người bệnh có tiểu ra máu (nước tiểu đỏ, màu nước rửa thịt) không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S259",
      "name": "Tiểu ít",
      "groupId": "G10",
      "question": "Người bệnh có tiểu ít không?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S260",
      "name": "Nước tiểu nhiều bọt",
      "groupId": "G10",
      "question": "Người bệnh có nước tiểu nhiều bọt không?",
      "severity": "Bình thường"
    },
    {
      "id": "S261",
      "name": "Phù mặt, mi mắt (rõ buổi sáng)",
      "groupId": "G10",
      "question": "Người bệnh có phù mặt, mi mắt (rõ buổi sáng) không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S262",
      "name": "Phù toàn thân",
      "groupId": "G10",
      "question": "Người bệnh có phù toàn thân không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S263",
      "name": "Mắt đỏ",
      "groupId": "G11",
      "question": "Người bệnh có mắt đỏ không?",
      "severity": "Bình thường"
    },
    {
      "id": "S264",
      "name": "Cộm mắt như có cát",
      "groupId": "G11",
      "question": "Người bệnh có cộm mắt như có cát không?",
      "severity": "Bình thường"
    },
    {
      "id": "S265",
      "name": "Nhiều tiết tố (ghèn) ở mắt",
      "groupId": "G11",
      "question": "Người bệnh có nhiều tiết tố (ghèn) ở mắt không?",
      "severity": "Bình thường"
    },
    {
      "id": "S266",
      "name": "Ngứa mắt",
      "groupId": "G11",
      "question": "Người bệnh có ngứa mắt không?",
      "severity": "Bình thường"
    },
    {
      "id": "S267",
      "name": "Thị lực bình thường",
      "groupId": "G11",
      "question": "Người bệnh có thị lực bình thường không?",
      "severity": "Bình thường"
    },
    {
      "id": "S268",
      "name": "Nhìn mờ, giảm thị lực",
      "groupId": "G11",
      "question": "Người bệnh có nhìn mờ, giảm thị lực không?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S269",
      "name": "Đau nhức mắt",
      "groupId": "G11",
      "question": "Người bệnh có đau nhức mắt không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S270",
      "name": "Mắt đỏ, đau, sợ ánh sáng",
      "groupId": "G11",
      "question": "Người bệnh có mắt đỏ, đau, sợ ánh sáng không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S271",
      "name": "Đau nhức mắt dữ dội lan lên nửa đầu",
      "groupId": "G11",
      "question": "Người bệnh có đau nhức mắt dữ dội lan lên nửa đầu không?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S272",
      "name": "Nhìn đèn thấy quầng xanh đỏ",
      "groupId": "G11",
      "question": "Người bệnh có nhìn đèn thấy quầng xanh đỏ không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S273",
      "name": "Đồng tử giãn, mất phản xạ",
      "groupId": "G11",
      "question": "Người bệnh có đồng tử giãn, mất phản xạ không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S274",
      "name": "Đồng tử co nhỏ, méo",
      "groupId": "G11",
      "question": "Người bệnh có đồng tử co nhỏ, méo không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S275",
      "name": "Cương tụ rìa giác mạc",
      "groupId": "G11",
      "question": "Người bệnh có cương tụ rìa giác mạc không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S276",
      "name": "Ổ loét trắng đục trên giác mạc",
      "groupId": "G11",
      "question": "Người bệnh có ổ loét trắng đục trên giác mạc không?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S277",
      "name": "Xung huyết kết mạc (không có tiết tố)",
      "groupId": "G11",
      "question": "Người bệnh có xung huyết kết mạc (không có tiết tố) không?",
      "severity": "Bình thường"
    },
    {
      "id": "S278",
      "name": "Đang mang thai trên 20 tuần",
      "groupId": "G12",
      "question": "Người bệnh có đang mang thai trên 20 tuần không?",
      "severity": "Bình thường"
    },
    {
      "id": "S279",
      "name": "Đau đầu, nhìn mờ khi mang thai",
      "groupId": "G12",
      "question": "Người bệnh có đau đầu, nhìn mờ khi mang thai không?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S280",
      "name": "Chậm kinh",
      "groupId": "G12",
      "question": "Người bệnh có chậm kinh không?",
      "severity": "Bình thường"
    },
    {
      "id": "S281",
      "name": "Ra huyết âm đạo bất thường",
      "groupId": "G12",
      "question": "Người bệnh có ra huyết âm đạo bất thường không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S282",
      "name": "Đau bụng vùng hạ vị",
      "groupId": "G12",
      "question": "Người bệnh có đau bụng vùng hạ vị không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S283",
      "name": "Ngứa rát âm hộ",
      "groupId": "G12",
      "question": "Người bệnh có ngứa rát âm hộ không?",
      "severity": "Bình thường"
    },
    {
      "id": "S284",
      "name": "Khí hư trắng đặc như bột, váng sữa",
      "groupId": "G12",
      "question": "Người bệnh có khí hư trắng đặc như bột, váng sữa không?",
      "severity": "Bình thường"
    },
    {
      "id": "S285",
      "name": "Khí hư vàng xanh, có bọt, mùi hôi",
      "groupId": "G12",
      "question": "Người bệnh có khí hư vàng xanh, có bọt, mùi hôi không?",
      "severity": "Bình thường"
    },
    {
      "id": "S286",
      "name": "Rong kinh, cường kinh",
      "groupId": "G12",
      "question": "Người bệnh có rong kinh, cường kinh không?",
      "severity": "Bình thường"
    },
    {
      "id": "S287",
      "name": "Phụ nữ đã mãn kinh",
      "groupId": "G12",
      "question": "Người bệnh có phụ nữ đã mãn kinh không?",
      "severity": "Bình thường"
    },
    {
      "id": "S288",
      "name": "Sống/đến vùng có sốt xuất huyết lưu hành hoặc đang có dịch",
      "groupId": "G13",
      "question": "Người bệnh có sống/đến vùng có sốt xuất huyết lưu hành hoặc đang có dịch không?",
      "severity": "Bình thường"
    },
    {
      "id": "S289",
      "name": "Sống/đến vùng sốt rét lưu hành, ngủ rừng",
      "groupId": "G13",
      "question": "Người bệnh có sống/đến vùng sốt rét lưu hành, ngủ rừng không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S290",
      "name": "Ở/đến vùng có dịch tả, ăn hải sản sống",
      "groupId": "G13",
      "question": "Người bệnh có ở/đến vùng có dịch tả, ăn hải sản sống không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S291",
      "name": "Tiếp xúc người mắc cúm",
      "groupId": "G13",
      "question": "Người bệnh có tiếp xúc người mắc cúm không?",
      "severity": "Bình thường"
    },
    {
      "id": "S292",
      "name": "Tiếp xúc ca bệnh COVID-19",
      "groupId": "G13",
      "question": "Người bệnh có tiếp xúc ca bệnh COVID-19 không?",
      "severity": "Bình thường"
    },
    {
      "id": "S293",
      "name": "Tiếp xúc gần với người nghi mắc mpox trong 21 ngày",
      "groupId": "G13",
      "question": "Người bệnh có tiếp xúc gần với người nghi mắc mpox trong 21 ngày không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S294",
      "name": "Tiếp xúc gần với người mắc lao",
      "groupId": "G13",
      "question": "Người bệnh có tiếp xúc gần với người mắc lao không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S295",
      "name": "Tiếp xúc người mắc quai bị",
      "groupId": "G13",
      "question": "Người bệnh có tiếp xúc người mắc quai bị không?",
      "severity": "Bình thường"
    },
    {
      "id": "S296",
      "name": "Tiếp xúc người mắc thủy đậu hoặc zona",
      "groupId": "G13",
      "question": "Người bệnh có tiếp xúc người mắc thủy đậu hoặc zona không?",
      "severity": "Bình thường"
    },
    {
      "id": "S297",
      "name": "Tiếp xúc người đau mắt đỏ",
      "groupId": "G13",
      "question": "Người bệnh có tiếp xúc người đau mắt đỏ không?",
      "severity": "Bình thường"
    },
    {
      "id": "S298",
      "name": "Lội nước lũ, bùn, làm ruộng, tiếp xúc chuột",
      "groupId": "G13",
      "question": "Người bệnh có lội nước lũ, bùn, làm ruộng, tiếp xúc chuột không?",
      "severity": "Bình thường"
    },
    {
      "id": "S299",
      "name": "Vừa tiếp xúc dị nguyên (thuốc, thức ăn, côn trùng đốt, phấn hoa)",
      "groupId": "G13",
      "question": "Người bệnh có vừa tiếp xúc dị nguyên (thuốc, thức ăn, côn trùng đốt, phấn hoa) không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S300",
      "name": "Phơi nhiễm khói bếp, bụi nghề nghiệp",
      "groupId": "G13",
      "question": "Người bệnh có phơi nhiễm khói bếp, bụi nghề nghiệp không?",
      "severity": "Bình thường"
    },
    {
      "id": "S301",
      "name": "Đi rừng, làm nương rẫy, nằm ngồi bãi cỏ",
      "groupId": "G13",
      "question": "Người bệnh có đi rừng, làm nương rẫy, nằm ngồi bãi cỏ không?",
      "severity": "Bình thường"
    },
    {
      "id": "S302",
      "name": "Ăn tiết canh, thịt lợn chưa chín hoặc giết mổ lợn ốm",
      "groupId": "G13",
      "question": "Người bệnh có ăn tiết canh, thịt lợn chưa chín hoặc giết mổ lợn ốm không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S303",
      "name": "Ăn uống thực phẩm, nước không bảo đảm vệ sinh",
      "groupId": "G13",
      "question": "Người bệnh có ăn uống thực phẩm, nước không bảo đảm vệ sinh không?",
      "severity": "Bình thường"
    },
    {
      "id": "S304",
      "name": "Bị chó, mèo hoặc động vật cắn, cào",
      "groupId": "G13",
      "question": "Người bệnh có bị chó, mèo hoặc động vật cắn, cào không?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S305",
      "name": "Có vết thương bẩn, vết đâm gần đây",
      "groupId": "G13",
      "question": "Người bệnh có có vết thương bẩn, vết đâm gần đây không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S306",
      "name": "Chưa tiêm đủ vắc xin sởi",
      "groupId": "G13",
      "question": "Người bệnh có chưa tiêm đủ vắc xin sởi không?",
      "severity": "Bình thường"
    },
    {
      "id": "S307",
      "name": "Chưa tiêm đủ vắc xin bạch hầu",
      "groupId": "G13",
      "question": "Người bệnh có chưa tiêm đủ vắc xin bạch hầu không?",
      "severity": "Bình thường"
    },
    {
      "id": "S308",
      "name": "Đã từng mắc thủy đậu",
      "groupId": "G13",
      "question": "Người bệnh có đã từng mắc thủy đậu không?",
      "severity": "Bình thường"
    },
    {
      "id": "S309",
      "name": "Có hành vi nguy cơ (tiêm chích, quan hệ không an toàn)",
      "groupId": "G13",
      "question": "Người bệnh có có hành vi nguy cơ (tiêm chích, quan hệ không an toàn) không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S310",
      "name": "Yếu tố nguy cơ lây qua đường máu (tiêm chích, truyền máu, xăm)",
      "groupId": "G13",
      "question": "Người bệnh có yếu tố nguy cơ lây qua đường máu (tiêm chích, truyền máu, xăm) không?",
      "severity": "Bình thường"
    },
    {
      "id": "S311",
      "name": "Hút thuốc lá (≥ 10 bao-năm)",
      "groupId": "G13",
      "question": "Người bệnh có hút thuốc lá (≥ 10 bao-năm) không?",
      "severity": "Bình thường"
    },
    {
      "id": "S312",
      "name": "Uống rượu bia nhiều",
      "groupId": "G13",
      "question": "Người bệnh có uống rượu bia nhiều không?",
      "severity": "Bình thường"
    },
    {
      "id": "S313",
      "name": "Tiền sử dị ứng bản thân/gia đình (hen, viêm mũi dị ứng, chàm)",
      "groupId": "G13",
      "question": "Người bệnh có tiền sử dị ứng bản thân/gia đình (hen, viêm mũi dị ứng, chàm) không?",
      "severity": "Bình thường"
    },
    {
      "id": "S314",
      "name": "Bất động lâu, phẫu thuật hoặc ung thư gần đây",
      "groupId": "G13",
      "question": "Người bệnh có bất động lâu, phẫu thuật hoặc ung thư gần đây không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S315",
      "name": "Có yếu tố nguy cơ tim mạch (THA, ĐTĐ, rối loạn lipid, hút thuốc)",
      "groupId": "G13",
      "question": "Người bệnh có có yếu tố nguy cơ tim mạch (THA, ĐTĐ, rối loạn lipid, hút thuốc) không?",
      "severity": "Bình thường"
    },
    {
      "id": "S316",
      "name": "Tiền sử bệnh tim, tăng huyết áp, nhồi máu cơ tim",
      "groupId": "G13",
      "question": "Người bệnh có tiền sử bệnh tim, tăng huyết áp, nhồi máu cơ tim không?",
      "severity": "Bình thường"
    },
    {
      "id": "S317",
      "name": "Đang mắc đái tháo đường",
      "groupId": "G13",
      "question": "Người bệnh có đang mắc đái tháo đường không?",
      "severity": "Bình thường"
    },
    {
      "id": "S318",
      "name": "Đang dùng insulin hoặc sulfonylurea",
      "groupId": "G13",
      "question": "Người bệnh có đang dùng insulin hoặc sulfonylurea không?",
      "severity": "Bình thường"
    },
    {
      "id": "S319",
      "name": "Dùng corticoid kéo dài",
      "groupId": "G13",
      "question": "Người bệnh có dùng corticoid kéo dài không?",
      "severity": "Bình thường"
    },
    {
      "id": "S320",
      "name": "Ngừng corticoid đột ngột",
      "groupId": "G13",
      "question": "Người bệnh có ngừng corticoid đột ngột không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S321",
      "name": "Dùng thuốc chống viêm NSAID/Aspirin",
      "groupId": "G13",
      "question": "Người bệnh có dùng thuốc chống viêm NSAID/Aspirin không?",
      "severity": "Bình thường"
    },
    {
      "id": "S322",
      "name": "Tiền sử loét dạ dày hoặc dùng NSAID",
      "groupId": "G13",
      "question": "Người bệnh có tiền sử loét dạ dày hoặc dùng NSAID không?",
      "severity": "Bình thường"
    },
    {
      "id": "S323",
      "name": "Bắt đầu dùng thuốc mới trong 1-3 tuần",
      "groupId": "G13",
      "question": "Người bệnh có bắt đầu dùng thuốc mới trong 1-3 tuần không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S324",
      "name": "Dùng thuốc độc với thận (NSAID, aminoglycosid, thuốc cản quang)",
      "groupId": "G13",
      "question": "Người bệnh có dùng thuốc độc với thận (NSAID, aminoglycosid, thuốc cản quang) không?",
      "severity": "Bình thường"
    },
    {
      "id": "S325",
      "name": "Tiền sử phẫu thuật hoặc điều trị iod phóng xạ tuyến giáp",
      "groupId": "G13",
      "question": "Người bệnh có tiền sử phẫu thuật hoặc điều trị iod phóng xạ tuyến giáp không?",
      "severity": "Bình thường"
    },
    {
      "id": "S326",
      "name": "Viêm họng hoặc chốc 1-3 tuần trước",
      "groupId": "G13",
      "question": "Người bệnh có viêm họng hoặc chốc 1-3 tuần trước không?",
      "severity": "Bình thường"
    },
    {
      "id": "S327",
      "name": "Chấn thương mắt hoặc đeo kính áp tròng",
      "groupId": "G13",
      "question": "Người bệnh có chấn thương mắt hoặc đeo kính áp tròng không?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S328",
      "name": "Bơi lội, ngoáy tai gần đây",
      "groupId": "G13",
      "question": "Người bệnh có bơi lội, ngoáy tai gần đây không?",
      "severity": "Bình thường"
    },
    {
      "id": "S329",
      "name": "Người sống cùng cũng bị ngứa",
      "groupId": "G13",
      "question": "Người bệnh có người sống cùng cũng bị ngứa không?",
      "severity": "Bình thường"
    },
    {
      "id": "S330",
      "name": "Căng thẳng, thiếu ngủ",
      "groupId": "G13",
      "question": "Người bệnh có căng thẳng, thiếu ngủ không?",
      "severity": "Bình thường"
    },
    {
      "id": "S331",
      "name": "Trẻ em, mắc bệnh vào mùa hè",
      "groupId": "G13",
      "question": "Người bệnh có trẻ em, mắc bệnh vào mùa hè không?",
      "severity": "Bình thường"
    },
    {
      "id": "S332",
      "name": "NS1 kháng nguyên Dengue dương tính",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: nS1 kháng nguyên Dengue dương tính?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S333",
      "name": "Tiểu cầu giảm (≤ 100.000/mm³)",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: tiểu cầu giảm (≤ 100.000/mm³)?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S334",
      "name": "Bạch cầu giảm",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: bạch cầu giảm?",
      "severity": "Bình thường"
    },
    {
      "id": "S335",
      "name": "Bạch cầu máu tăng",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: bạch cầu máu tăng?",
      "severity": "Bình thường"
    },
    {
      "id": "S336",
      "name": "Hct tăng kèm tiểu cầu giảm nhanh",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: hct tăng kèm tiểu cầu giảm nhanh?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S337",
      "name": "Men gan (AST/ALT) tăng",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: men gan (AST/ALT) tăng?",
      "severity": "Bình thường"
    },
    {
      "id": "S338",
      "name": "AST hoặc ALT ≥ 1000 U/L",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: aST hoặc ALT ≥ 1000 U/L?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S339",
      "name": "Test nhanh/RT-PCR cúm dương tính",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: test nhanh/RT-PCR cúm dương tính?",
      "severity": "Bình thường"
    },
    {
      "id": "S340",
      "name": "Xét nghiệm SARS-CoV-2 dương tính",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: xét nghiệm SARS-CoV-2 dương tính?",
      "severity": "Bình thường"
    },
    {
      "id": "S341",
      "name": "IgM sởi dương tính",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: igM sởi dương tính?",
      "severity": "Bình thường"
    },
    {
      "id": "S342",
      "name": "IgM Rubella dương tính",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: igM Rubella dương tính?",
      "severity": "Bình thường"
    },
    {
      "id": "S343",
      "name": "IgM viêm não Nhật Bản dịch não tủy dương tính",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: igM viêm não Nhật Bản dịch não tủy dương tính?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S344",
      "name": "IgM anti-HAV dương tính",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: igM anti-HAV dương tính?",
      "severity": "Bình thường"
    },
    {
      "id": "S345",
      "name": "PCR mpox dương tính",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: pCR mpox dương tính?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S346",
      "name": "PCR Bordetella pertussis dương tính",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: pCR Bordetella pertussis dương tính?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S347",
      "name": "PCR HSV dịch não tủy dương tính",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: pCR HSV dịch não tủy dương tính?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S348",
      "name": "Cấy máu/phân có Salmonella Typhi",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: cấy máu/phân có Salmonella Typhi?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S349",
      "name": "Cấy phân có Vibrio cholerae",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: cấy phân có Vibrio cholerae?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S350",
      "name": "Cấy phân có Shigella",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: cấy phân có Shigella?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S351",
      "name": "Soi phân có amip ăn hồng cầu",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: soi phân có amip ăn hồng cầu?",
      "severity": "Bình thường"
    },
    {
      "id": "S352",
      "name": "Nuôi cấy/PCR vi khuẩn bạch hầu dương tính",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: nuôi cấy/PCR vi khuẩn bạch hầu dương tính?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S353",
      "name": "Cấy máu dương tính",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: cấy máu dương tính?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S354",
      "name": "Cấy nước tiểu dương tính",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: cấy nước tiểu dương tính?",
      "severity": "Bình thường"
    },
    {
      "id": "S355",
      "name": "AFB/Xpert MTB trong đờm dương tính",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: aFB/Xpert MTB trong đờm dương tính?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S356",
      "name": "X-quang tổn thương thâm nhiễm/hang ở đỉnh phổi",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: x-quang tổn thương thâm nhiễm/hang ở đỉnh phổi?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S357",
      "name": "X-quang có đám mờ mới ở phổi",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: x-quang có đám mờ mới ở phổi?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S358",
      "name": "X-quang phổi bình thường",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: x-quang phổi bình thường?",
      "severity": "Bình thường"
    },
    {
      "id": "S359",
      "name": "X-quang có hình ảnh tràn khí màng phổi",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: x-quang có hình ảnh tràn khí màng phổi?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S360",
      "name": "Siêu âm/X-quang có dịch màng phổi",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: siêu âm/X-quang có dịch màng phổi?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S361",
      "name": "CT ngực thấy giãn phế quản",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: cT ngực thấy giãn phế quản?",
      "severity": "Bình thường"
    },
    {
      "id": "S362",
      "name": "CT động mạch phổi thấy huyết khối",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: cT động mạch phổi thấy huyết khối?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S363",
      "name": "D-dimer tăng",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: d-dimer tăng?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S364",
      "name": "SpO2 < 96%",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: spO2 < 96%?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S365",
      "name": "Hô hấp ký: FEV1/FVC sau giãn phế quản < 0,70",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: hô hấp ký: FEV1/FVC sau giãn phế quản < 0,70?",
      "severity": "Bình thường"
    },
    {
      "id": "S366",
      "name": "Test hồi phục phế quản dương tính",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: test hồi phục phế quản dương tính?",
      "severity": "Bình thường"
    },
    {
      "id": "S367",
      "name": "Test RSV dương tính",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: test RSV dương tính?",
      "severity": "Bình thường"
    },
    {
      "id": "S368",
      "name": "Test nhanh liên cầu nhóm A dương tính",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: test nhanh liên cầu nhóm A dương tính?",
      "severity": "Bình thường"
    },
    {
      "id": "S369",
      "name": "HBsAg dương tính",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: hBsAg dương tính?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S370",
      "name": "HBsAg dương tính kéo dài trên 6 tháng",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: hBsAg dương tính kéo dài trên 6 tháng?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S371",
      "name": "Anti-HCV dương tính",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: anti-HCV dương tính?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S372",
      "name": "HCV RNA dương tính",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: hCV RNA dương tính?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S373",
      "name": "Xét nghiệm khẳng định HIV dương tính",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: xét nghiệm khẳng định HIV dương tính?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S374",
      "name": "Lam máu/test nhanh có ký sinh trùng sốt rét",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: lam máu/test nhanh có ký sinh trùng sốt rét?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S375",
      "name": "Dịch não tủy đục, tăng bạch cầu đa nhân",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: dịch não tủy đục, tăng bạch cầu đa nhân?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S376",
      "name": "Điện tim: ST chênh lên",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: điện tim: ST chênh lên?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S377",
      "name": "Troponin tim tăng",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: troponin tim tăng?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S378",
      "name": "Điện tim: mất sóng P, khoảng RR không đều",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: điện tim: mất sóng P, khoảng RR không đều?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S379",
      "name": "Điện tim: ST chênh lên lan tỏa",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: điện tim: ST chênh lên lan tỏa?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S380",
      "name": "Siêu âm tràn dịch màng ngoài tim",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: siêu âm tràn dịch màng ngoài tim?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S381",
      "name": "NT-proBNP tăng",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: nT-proBNP tăng?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S382",
      "name": "Siêu âm tim: phân suất tống máu giảm",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: siêu âm tim: phân suất tống máu giảm?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S383",
      "name": "CT/MRI sọ não có nhồi máu hoặc xuất huyết",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: cT/MRI sọ não có nhồi máu hoặc xuất huyết?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S384",
      "name": "Siêu âm Doppler có huyết khối tĩnh mạch sâu",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: siêu âm Doppler có huyết khối tĩnh mạch sâu?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S385",
      "name": "Chỉ số ABI ≤ 0,9",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: chỉ số ABI ≤ 0,9?",
      "severity": "Bình thường"
    },
    {
      "id": "S386",
      "name": "Siêu âm/CT thấy ruột thừa viêm",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: siêu âm/CT thấy ruột thừa viêm?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S387",
      "name": "Nội soi có ổ loét dạ dày/tá tràng",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: nội soi có ổ loét dạ dày/tá tràng?",
      "severity": "Bình thường"
    },
    {
      "id": "S388",
      "name": "Test H. pylori dương tính",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: test H. pylori dương tính?",
      "severity": "Bình thường"
    },
    {
      "id": "S389",
      "name": "Nội soi có viêm thực quản trào ngược",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: nội soi có viêm thực quản trào ngược?",
      "severity": "Bình thường"
    },
    {
      "id": "S390",
      "name": "Lipase/amylase máu tăng ≥ 3 lần giới hạn trên",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: lipase/amylase máu tăng ≥ 3 lần giới hạn trên?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S391",
      "name": "CT/siêu âm có hình ảnh viêm tụy",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: cT/siêu âm có hình ảnh viêm tụy?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S392",
      "name": "Siêu âm: túi mật to, thành dày, dịch quanh túi mật",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: siêu âm: túi mật to, thành dày, dịch quanh túi mật?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S393",
      "name": "Siêu âm có sỏi túi mật",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: siêu âm có sỏi túi mật?",
      "severity": "Bình thường"
    },
    {
      "id": "S394",
      "name": "Siêu âm có giãn đường mật",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: siêu âm có giãn đường mật?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S395",
      "name": "Siêu âm/FibroScan có hình ảnh xơ gan",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: siêu âm/FibroScan có hình ảnh xơ gan?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S396",
      "name": "Glucose huyết tương lúc đói ≥ 7,0 mmol/L",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: glucose huyết tương lúc đói ≥ 7,0 mmol/L?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S397",
      "name": "HbA1c ≥ 6,5%",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: hbA1c ≥ 6,5%?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S398",
      "name": "Glucose huyết tương bất kỳ ≥ 11,1 mmol/L",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: glucose huyết tương bất kỳ ≥ 11,1 mmol/L?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S399",
      "name": "Glucose 2 giờ sau nghiệm pháp dung nạp ≥ 11,1 mmol/L",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: glucose 2 giờ sau nghiệm pháp dung nạp ≥ 11,1 mmol/L?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S400",
      "name": "Đường huyết > 13,9 mmol/L",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: đường huyết > 13,9 mmol/L?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S401",
      "name": "Ceton máu/niệu dương tính",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: ceton máu/niệu dương tính?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S402",
      "name": "Toan chuyển hóa (pH < 7,3 hoặc HCO3- < 18 mmol/L)",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: toan chuyển hóa (pH < 7,3 hoặc HCO3- < 18 mmol/L)?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S403",
      "name": "Glucose máu < 3,9 mmol/L",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: glucose máu < 3,9 mmol/L?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S404",
      "name": "TSH giảm, FT4 tăng",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: tSH giảm, FT4 tăng?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S405",
      "name": "TRAb dương tính",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: tRAb dương tính?",
      "severity": "Bình thường"
    },
    {
      "id": "S406",
      "name": "TSH tăng, FT4 giảm",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: tSH tăng, FT4 giảm?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S407",
      "name": "Test ức chế dexamethason không ức chế được cortisol",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: test ức chế dexamethason không ức chế được cortisol?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S408",
      "name": "Cortisol máu 8 giờ sáng thấp",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: cortisol máu 8 giờ sáng thấp?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S409",
      "name": "Acid uric máu tăng (> 420 µmol/L)",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: acid uric máu tăng (> 420 µmol/L)?",
      "severity": "Bình thường"
    },
    {
      "id": "S410",
      "name": "Dịch khớp có tinh thể urat",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: dịch khớp có tinh thể urat?",
      "severity": "Bình thường"
    },
    {
      "id": "S411",
      "name": "RF hoặc anti-CCP dương tính",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: rF hoặc anti-CCP dương tính?",
      "severity": "Bình thường"
    },
    {
      "id": "S412",
      "name": "CRP hoặc tốc độ máu lắng tăng",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: cRP hoặc tốc độ máu lắng tăng?",
      "severity": "Bình thường"
    },
    {
      "id": "S413",
      "name": "X-quang khớp có gai xương",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: x-quang khớp có gai xương?",
      "severity": "Bình thường"
    },
    {
      "id": "S414",
      "name": "Đo mật độ xương T-score ≤ -2,5",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: đo mật độ xương T-score ≤ -2,5?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S415",
      "name": "X-quang/MRI viêm khớp cùng chậu",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: x-quang/MRI viêm khớp cùng chậu?",
      "severity": "Bình thường"
    },
    {
      "id": "S416",
      "name": "HLA-B27 dương tính",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: hLA-B27 dương tính?",
      "severity": "Bình thường"
    },
    {
      "id": "S417",
      "name": "Kháng thể kháng nhân ANA dương tính",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: kháng thể kháng nhân ANA dương tính?",
      "severity": "Bình thường"
    },
    {
      "id": "S418",
      "name": "Anti-dsDNA dương tính",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: anti-dsDNA dương tính?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S419",
      "name": "MRI có thoát vị đĩa đệm chèn ép rễ",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: mRI có thoát vị đĩa đệm chèn ép rễ?",
      "severity": "Bình thường"
    },
    {
      "id": "S420",
      "name": "Siêu âm tổn thương gân, bao hoạt dịch khớp vai",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: siêu âm tổn thương gân, bao hoạt dịch khớp vai?",
      "severity": "Bình thường"
    },
    {
      "id": "S421",
      "name": "Soi tươi có nấm",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: soi tươi có nấm?",
      "severity": "Bình thường"
    },
    {
      "id": "S422",
      "name": "Nước tiểu có bạch cầu và/hoặc nitrit dương tính",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: nước tiểu có bạch cầu và/hoặc nitrit dương tính?",
      "severity": "Bình thường"
    },
    {
      "id": "S423",
      "name": "Protein niệu dương tính",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: protein niệu dương tính?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S424",
      "name": "Protein niệu ≥ 3,5 g/24 giờ",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: protein niệu ≥ 3,5 g/24 giờ?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S425",
      "name": "Albumin máu < 30 g/L",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: albumin máu < 30 g/L?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S426",
      "name": "Cholesterol máu tăng",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: cholesterol máu tăng?",
      "severity": "Bình thường"
    },
    {
      "id": "S427",
      "name": "Siêu âm/CT có sỏi tiết niệu",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: siêu âm/CT có sỏi tiết niệu?",
      "severity": "Bình thường"
    },
    {
      "id": "S428",
      "name": "Creatinin tăng ≥ 26,5 µmol/L trong 48h hoặc ≥ 1,5 lần nền",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: creatinin tăng ≥ 26,5 µmol/L trong 48h hoặc ≥ 1,5 lần nền?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S429",
      "name": "eGFR < 60 ml/phút/1,73 m² kéo dài > 3 tháng",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: eGFR < 60 ml/phút/1,73 m² kéo dài > 3 tháng?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S430",
      "name": "Albumin niệu ACR ≥ 30 mg/g kéo dài > 3 tháng",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: albumin niệu ACR ≥ 30 mg/g kéo dài > 3 tháng?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S431",
      "name": "Thiếu máu mạn tính",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: thiếu máu mạn tính?",
      "severity": "Bình thường"
    },
    {
      "id": "S432",
      "name": "Nhãn áp tăng cao",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: nhãn áp tăng cao?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S433",
      "name": "Điện não đồ có sóng động kinh",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: điện não đồ có sóng động kinh?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S434",
      "name": "Đáp ứng tốt với Levodopa",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: đáp ứng tốt với Levodopa?",
      "severity": "Bình thường"
    },
    {
      "id": "S435",
      "name": "Nghiệm pháp Dix-Hallpike dương tính",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: nghiệm pháp Dix-Hallpike dương tính?",
      "severity": "Bình thường"
    },
    {
      "id": "S436",
      "name": "Hemoglobin dưới ngưỡng theo tuổi, giới (WHO)",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: hemoglobin dưới ngưỡng theo tuổi, giới (WHO)?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S437",
      "name": "MCV giảm, ferritin thấp",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: mCV giảm, ferritin thấp?",
      "severity": "Bình thường"
    },
    {
      "id": "S438",
      "name": "hCG dương tính",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: hCG dương tính?",
      "severity": "Bình thường"
    },
    {
      "id": "S439",
      "name": "Siêu âm không thấy túi thai trong buồng tử cung",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: siêu âm không thấy túi thai trong buồng tử cung?",
      "severity": "Nguy hiểm"
    },
    {
      "id": "S440",
      "name": "Soi tươi khí hư có nấm Candida",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: soi tươi khí hư có nấm Candida?",
      "severity": "Bình thường"
    },
    {
      "id": "S441",
      "name": "Soi tươi khí hư có Trichomonas",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: soi tươi khí hư có Trichomonas?",
      "severity": "Bình thường"
    },
    {
      "id": "S442",
      "name": "Có ổ nhiễm khuẩn rõ (phổi, tiết niệu, da, ổ bụng)",
      "groupId": "G14",
      "question": "Kết quả xét nghiệm/thăm dò: có ổ nhiễm khuẩn rõ (phổi, tiết niệu, da, ổ bụng)?",
      "severity": "Cảnh báo"
    },
    {
      "id": "S443",
      "name": "Trẻ dưới 2 tuổi",
      "groupId": "G15",
      "question": "Người bệnh thuộc nhóm: trẻ dưới 2 tuổi?",
      "severity": "Bình thường"
    },
    {
      "id": "S444",
      "name": "Trẻ dưới 5 tuổi",
      "groupId": "G15",
      "question": "Người bệnh thuộc nhóm: trẻ dưới 5 tuổi?",
      "severity": "Bình thường"
    },
    {
      "id": "S445",
      "name": "Trẻ từ 6 tháng đến 5 tuổi",
      "groupId": "G15",
      "question": "Người bệnh thuộc nhóm: trẻ từ 6 tháng đến 5 tuổi?",
      "severity": "Bình thường"
    },
    {
      "id": "S446",
      "name": "Tuổi trên 40",
      "groupId": "G15",
      "question": "Người bệnh thuộc nhóm: tuổi trên 40?",
      "severity": "Bình thường"
    },
    {
      "id": "S447",
      "name": "Tuổi trên 50",
      "groupId": "G15",
      "question": "Người bệnh thuộc nhóm: tuổi trên 50?",
      "severity": "Bình thường"
    },
    {
      "id": "S448",
      "name": "Tuổi trên 65",
      "groupId": "G15",
      "question": "Người bệnh thuộc nhóm: tuổi trên 65?",
      "severity": "Bình thường"
    },
    {
      "id": "S449",
      "name": "Nữ trong độ tuổi sinh đẻ",
      "groupId": "G15",
      "question": "Người bệnh thuộc nhóm: nữ trong độ tuổi sinh đẻ?",
      "severity": "Bình thường"
    },
    {
      "id": "S450",
      "name": "Nam giới trẻ, thể trạng gầy cao",
      "groupId": "G15",
      "question": "Người bệnh thuộc nhóm: nam giới trẻ, thể trạng gầy cao?",
      "severity": "Bình thường"
    },
    {
      "id": "S451",
      "name": "Thừa cân, béo phì",
      "groupId": "G15",
      "question": "Người bệnh thuộc nhóm: thừa cân, béo phì?",
      "severity": "Bình thường"
    },
    {
      "id": "S452",
      "name": "Sưng đau tinh hoàn",
      "groupId": "G15",
      "question": "Người bệnh thuộc nhóm: sưng đau tinh hoàn?",
      "severity": "Cảnh báo"
    },
    {
      "id": "HC01",
      "name": "Hội chứng sốt cấp nhiễm vi rút",
      "groupId": "group_syndrome",
      "question": "Người bệnh có biểu hiện hội chứng sốt cấp nhiễm vi rút không?",
      "severity": "Cảnh báo",
      "isIntermediate": true
    },
    {
      "id": "HC02",
      "name": "Ca nghi ngờ sốt xuất huyết Dengue",
      "groupId": "group_syndrome",
      "question": "Người bệnh có biểu hiện ca nghi ngờ sốt xuất huyết Dengue không?",
      "severity": "Cảnh báo",
      "isIntermediate": true
    },
    {
      "id": "HC03",
      "name": "Hội chứng sốc",
      "groupId": "group_syndrome",
      "question": "Người bệnh có biểu hiện hội chứng sốc không?",
      "severity": "Nguy hiểm",
      "isIntermediate": true
    },
    {
      "id": "HC04",
      "name": "Hội chứng giống cúm (ILI)",
      "groupId": "group_syndrome",
      "question": "Người bệnh có biểu hiện hội chứng giống cúm (ILI) không?",
      "severity": "Cảnh báo",
      "isIntermediate": true
    },
    {
      "id": "HC05",
      "name": "Hội chứng viêm đường hô hấp trên",
      "groupId": "group_syndrome",
      "question": "Người bệnh có biểu hiện hội chứng viêm đường hô hấp trên không?",
      "severity": "Cảnh báo",
      "isIntermediate": true
    },
    {
      "id": "HC06",
      "name": "Hội chứng viêm long (ho, chảy mũi, mắt đỏ)",
      "groupId": "group_syndrome",
      "question": "Người bệnh có biểu hiện hội chứng viêm long (ho, chảy mũi, mắt đỏ) không?",
      "severity": "Cảnh báo",
      "isIntermediate": true
    },
    {
      "id": "HC07",
      "name": "Hội chứng phỏng nước tay - chân - miệng",
      "groupId": "group_syndrome",
      "question": "Người bệnh có biểu hiện hội chứng phỏng nước tay - chân - miệng không?",
      "severity": "Cảnh báo",
      "isIntermediate": true
    },
    {
      "id": "HC08",
      "name": "Hội chứng nhiễm trùng nhiễm độc",
      "groupId": "group_syndrome",
      "question": "Người bệnh có biểu hiện hội chứng nhiễm trùng nhiễm độc không?",
      "severity": "Cảnh báo",
      "isIntermediate": true
    },
    {
      "id": "HC09",
      "name": "Hội chứng mất nước",
      "groupId": "group_syndrome",
      "question": "Người bệnh có biểu hiện hội chứng mất nước không?",
      "severity": "Nguy hiểm",
      "isIntermediate": true
    },
    {
      "id": "HC10",
      "name": "Hội chứng lỵ",
      "groupId": "group_syndrome",
      "question": "Người bệnh có biểu hiện hội chứng lỵ không?",
      "severity": "Cảnh báo",
      "isIntermediate": true
    },
    {
      "id": "HC11",
      "name": "Hội chứng viêm phổi lâm sàng",
      "groupId": "group_syndrome",
      "question": "Người bệnh có biểu hiện hội chứng viêm phổi lâm sàng không?",
      "severity": "Cảnh báo",
      "isIntermediate": true
    },
    {
      "id": "HC12",
      "name": "Hội chứng vàng da",
      "groupId": "group_syndrome",
      "question": "Người bệnh có biểu hiện hội chứng vàng da không?",
      "severity": "Cảnh báo",
      "isIntermediate": true
    },
    {
      "id": "HC13",
      "name": "Hội chứng màng não",
      "groupId": "group_syndrome",
      "question": "Người bệnh có biểu hiện hội chứng màng não không?",
      "severity": "Nguy hiểm",
      "isIntermediate": true
    },
    {
      "id": "HC14",
      "name": "Sàng lọc nhiễm khuẩn huyết: qSOFA ≥ 2",
      "groupId": "group_syndrome",
      "question": "Người bệnh có biểu hiện sàng lọc nhiễm khuẩn huyết: qSOFA ≥ 2 không?",
      "severity": "Nguy hiểm",
      "isIntermediate": true
    },
    {
      "id": "HC15",
      "name": "Hội chứng nghi huyết khối tĩnh mạch sâu (Wells)",
      "groupId": "group_syndrome",
      "question": "Người bệnh có biểu hiện hội chứng nghi huyết khối tĩnh mạch sâu (Wells) không?",
      "severity": "Cảnh báo",
      "isIntermediate": true
    },
    {
      "id": "HC16",
      "name": "Hội chứng suy tim lâm sàng",
      "groupId": "group_syndrome",
      "question": "Người bệnh có biểu hiện hội chứng suy tim lâm sàng không?",
      "severity": "Cảnh báo",
      "isIntermediate": true
    },
    {
      "id": "HC17",
      "name": "Hội chứng thần kinh khu trú (FAST)",
      "groupId": "group_syndrome",
      "question": "Người bệnh có biểu hiện hội chứng thần kinh khu trú (FAST) không?",
      "severity": "Nguy hiểm",
      "isIntermediate": true
    },
    {
      "id": "HC18",
      "name": "Hội chứng phản vệ",
      "groupId": "group_syndrome",
      "question": "Người bệnh có biểu hiện hội chứng phản vệ không?",
      "severity": "Nguy hiểm",
      "isIntermediate": true
    },
    {
      "id": "HC19",
      "name": "Hội chứng xuất huyết tiêu hóa trên",
      "groupId": "group_syndrome",
      "question": "Người bệnh có biểu hiện hội chứng xuất huyết tiêu hóa trên không?",
      "severity": "Nguy hiểm",
      "isIntermediate": true
    },
    {
      "id": "HC20",
      "name": "Tam chứng Charcot (sốt, đau hạ sườn phải, vàng da)",
      "groupId": "group_syndrome",
      "question": "Người bệnh có biểu hiện tam chứng Charcot (sốt, đau hạ sườn phải, vàng da) không?",
      "severity": "Nguy hiểm",
      "isIntermediate": true
    },
    {
      "id": "HC21",
      "name": "Hội chứng tăng đường huyết",
      "groupId": "group_syndrome",
      "question": "Người bệnh có biểu hiện hội chứng tăng đường huyết không?",
      "severity": "Cảnh báo",
      "isIntermediate": true
    },
    {
      "id": "HC22",
      "name": "Hội chứng nhiễm độc giáp",
      "groupId": "group_syndrome",
      "question": "Người bệnh có biểu hiện hội chứng nhiễm độc giáp không?",
      "severity": "Cảnh báo",
      "isIntermediate": true
    },
    {
      "id": "HC23",
      "name": "Hội chứng suy giáp",
      "groupId": "group_syndrome",
      "question": "Người bệnh có biểu hiện hội chứng suy giáp không?",
      "severity": "Cảnh báo",
      "isIntermediate": true
    },
    {
      "id": "HC24",
      "name": "Hội chứng viêm khớp",
      "groupId": "group_syndrome",
      "question": "Người bệnh có biểu hiện hội chứng viêm khớp không?",
      "severity": "Cảnh báo",
      "isIntermediate": true
    },
    {
      "id": "HC25",
      "name": "Hội chứng nhiễm khuẩn tiết niệu dưới (hội chứng bàng quang)",
      "groupId": "group_syndrome",
      "question": "Người bệnh có biểu hiện hội chứng nhiễm khuẩn tiết niệu dưới (hội chứng bàng quang) không?",
      "severity": "Cảnh báo",
      "isIntermediate": true
    },
    {
      "id": "HC26",
      "name": "Hội chứng phù",
      "groupId": "group_syndrome",
      "question": "Người bệnh có biểu hiện hội chứng phù không?",
      "severity": "Cảnh báo",
      "isIntermediate": true
    },
    {
      "id": "HC27",
      "name": "Hội chứng mắt đỏ kèm giảm thị lực (dấu hiệu nguy hiểm)",
      "groupId": "group_syndrome",
      "question": "Người bệnh có biểu hiện hội chứng mắt đỏ kèm giảm thị lực (dấu hiệu nguy hiểm) không?",
      "severity": "Nguy hiểm",
      "isIntermediate": true
    }
  ],
  "diseases": [
    {
      "id": "D001",
      "name": "Sốt xuất huyết Dengue",
      "scientificName": "Dengue fever",
      "category": "Bệnh truyền nhiễm do vi rút lây qua muỗi Aedes",
      "severity": "Trung bình; có thể diễn tiến nặng vào ngày 3-7 (giai đoạn nguy hiểm)",
      "color": "#f97316",
      "description": "Bệnh truyền nhiễm cấp tính do vi rút Dengue (4 tuýp DEN-1 đến DEN-4) lây qua muỗi Aedes aegypti. Diễn tiến 3 giai đoạn: sốt, nguy hiểm (thoát huyết tương, xuất huyết) và hồi phục.",
      "warningSigns": "Vật vã, li bì; đau bụng vùng gan hoặc ấn đau vùng gan; nôn nhiều; xuất huyết niêm mạc; tiểu ít; Hct tăng kèm tiểu cầu giảm nhanh.",
      "recommendation": "Hạ sốt bằng Paracetamol đơn chất, tuyệt đối không dùng Aspirin, Ibuprofen; uống nhiều nước, Oresol; theo dõi công thức máu (Hct, tiểu cầu) hằng ngày từ ngày 3; tái khám ngay khi có dấu hiệu cảnh báo.",
      "treatment": "Hạ sốt bằng Paracetamol đơn chất, tuyệt đối không dùng Aspirin, Ibuprofen; uống nhiều nước, Oresol; theo dõi công thức máu (Hct, tiểu cầu) hằng ngày từ ngày 3; tái khám ngay khi có dấu hiệu cảnh báo.",
      "reference": "Quyết định 2760/QĐ-BYT ngày 04/07/2023 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị bệnh sốt xuất huyết Dengue"
    },
    {
      "id": "D002",
      "name": "Sốt xuất huyết Dengue có dấu hiệu cảnh báo",
      "scientificName": "Dengue with warning signs",
      "category": "Bệnh truyền nhiễm do vi rút lây qua muỗi Aedes",
      "severity": "Nặng - cần nhập viện theo dõi, truyền dịch khi có chỉ định",
      "color": "#f97316",
      "description": "Giai đoạn nguy hiểm của sốt xuất huyết Dengue (thường ngày 3-7) có một hoặc nhiều dấu hiệu cảnh báo, báo hiệu thoát huyết tương và nguy cơ sốc.",
      "warningSigns": "Chân tay lạnh, mạch nhanh nhỏ, huyết áp kẹt (hiệu áp ≤ 20 mmHg), tiểu ít - dấu hiệu chuyển sang sốc Dengue.",
      "recommendation": "Nhập viện; truyền dịch Ringer lactat/NaCl 0,9% theo phác đồ khi có chỉ định; theo dõi mạch, huyết áp, nước tiểu, Hct mỗi 1-4 giờ.",
      "treatment": "Nhập viện; truyền dịch Ringer lactat/NaCl 0,9% theo phác đồ khi có chỉ định; theo dõi mạch, huyết áp, nước tiểu, Hct mỗi 1-4 giờ.",
      "reference": "Quyết định 2760/QĐ-BYT ngày 04/07/2023 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị bệnh sốt xuất huyết Dengue"
    },
    {
      "id": "D003",
      "name": "Sốt xuất huyết Dengue nặng",
      "scientificName": "Severe dengue",
      "category": "Bệnh truyền nhiễm do vi rút lây qua muỗi Aedes",
      "severity": "Rất nặng - cấp cứu (sốc Dengue, xuất huyết nặng, suy tạng)",
      "color": "#ef4444",
      "description": "Thể nặng của sốt xuất huyết Dengue với thoát huyết tương nặng dẫn tới sốc, xuất huyết nặng hoặc suy tạng (gan, thần kinh, tim, thận).",
      "warningSigns": "Sốc kéo dài, sốc sâu (không đo được mạch, huyết áp), xuất huyết tiêu hóa, rối loạn ý thức, AST/ALT ≥ 1000 U/L.",
      "recommendation": "Cấp cứu hồi sức: chống sốc bằng dịch tinh thể/cao phân tử theo phác đồ, truyền máu khi xuất huyết nặng, điều trị suy tạng tại tuyến có khả năng hồi sức.",
      "treatment": "Cấp cứu hồi sức: chống sốc bằng dịch tinh thể/cao phân tử theo phác đồ, truyền máu khi xuất huyết nặng, điều trị suy tạng tại tuyến có khả năng hồi sức.",
      "reference": "Quyết định 2760/QĐ-BYT ngày 04/07/2023 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị bệnh sốt xuất huyết Dengue"
    },
    {
      "id": "D004",
      "name": "Cúm mùa",
      "scientificName": "Seasonal influenza",
      "category": "Bệnh truyền nhiễm do vi rút lây qua đường hô hấp",
      "severity": "Thường nhẹ, tự khỏi; nặng ở người cao tuổi, trẻ nhỏ, phụ nữ có thai, người có bệnh nền",
      "color": "#f97316",
      "description": "Bệnh nhiễm vi rút cúm A (H1N1, H3N2) hoặc cúm B, lây qua giọt bắn, khởi phát đột ngột với sốt, đau cơ, đau đầu và triệu chứng hô hấp.",
      "warningSigns": "Khó thở, thở nhanh, SpO2 < 94%, đau ngực, lơ mơ, sốt cao kéo dài trên 3 ngày, bệnh nền nặng lên.",
      "recommendation": "Nghỉ ngơi, cách ly, hạ sốt bằng Paracetamol, uống đủ nước; thuốc kháng vi rút (Oseltamivir) cho nhóm nguy cơ cao hoặc thể nặng theo chỉ định của bác sĩ.",
      "treatment": "Nghỉ ngơi, cách ly, hạ sốt bằng Paracetamol, uống đủ nước; thuốc kháng vi rút (Oseltamivir) cho nhóm nguy cơ cao hoặc thể nặng theo chỉ định của bác sĩ.",
      "reference": "Quyết định 1840/QĐ-BYT ngày 03/06/2025 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị cúm mùa"
    },
    {
      "id": "D005",
      "name": "Bệnh sởi",
      "scientificName": "Measles (Rubeola)",
      "category": "Bệnh truyền nhiễm do vi rút lây qua đường hô hấp",
      "severity": "Trung bình đến nặng; biến chứng viêm phổi, viêm não, tiêu chảy, loét giác mạc",
      "color": "#f97316",
      "description": "Bệnh truyền nhiễm cấp tính do vi rút sởi (Morbillivirus), lây rất mạnh qua đường hô hấp. Đặc trưng bởi sốt, viêm long (ho, chảy mũi, mắt đỏ), hạt Koplik và ban dát sẩn mọc theo trình tự từ sau tai, mặt xuống thân, chi.",
      "warningSigns": "Thở nhanh, rút lõm lồng ngực, li bì, co giật, tiêu chảy mất nước, giảm thị lực.",
      "recommendation": "Cách ly ít nhất 4 ngày sau phát ban; hạ sốt, bù dịch, dinh dưỡng; bổ sung Vitamin A theo phác đồ; vệ sinh mắt, mũi, miệng; phát hiện sớm biến chứng.",
      "treatment": "Cách ly ít nhất 4 ngày sau phát ban; hạ sốt, bù dịch, dinh dưỡng; bổ sung Vitamin A theo phác đồ; vệ sinh mắt, mũi, miệng; phát hiện sớm biến chứng.",
      "reference": "Quyết định 1019/QĐ-BYT ngày 26/03/2025 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị bệnh sởi (thay thế QĐ 1327/QĐ-BYT năm 2014)"
    },
    {
      "id": "D006",
      "name": "Bệnh Rubella",
      "scientificName": "Rubella (German measles)",
      "category": "Bệnh truyền nhiễm do vi rút lây qua đường hô hấp",
      "severity": "Nhẹ ở trẻ em; nguy hiểm khi mắc trong 3 tháng đầu thai kỳ (hội chứng Rubella bẩm sinh)",
      "color": "#f97316",
      "description": "Bệnh do vi rút Rubella, biểu hiện sốt nhẹ, ban dát sẩn nhỏ lan nhanh trong 24 giờ, hạch sau tai - chẩm sưng đau, có thể đau khớp ở người lớn.",
      "warningSigns": "Phụ nữ mang thai tiếp xúc hoặc nghi mắc Rubella cần được tư vấn sản khoa ngay.",
      "recommendation": "Điều trị triệu chứng, cách ly 7 ngày sau phát ban; tiêm vắc xin MR/MMR phòng bệnh.",
      "treatment": "Điều trị triệu chứng, cách ly 7 ngày sau phát ban; tiêm vắc xin MR/MMR phòng bệnh.",
      "reference": "WHO - Vaccine-Preventable Diseases Surveillance Standards: Rubella (2018)"
    },
    {
      "id": "D007",
      "name": "COVID-19",
      "scientificName": "Coronavirus disease 2019 (SARS-CoV-2)",
      "category": "Bệnh truyền nhiễm do vi rút lây qua đường hô hấp",
      "severity": "Từ không triệu chứng đến nguy kịch; nặng ở người cao tuổi, có bệnh nền, chưa tiêm vắc xin",
      "color": "#ef4444",
      "description": "Bệnh do vi rút SARS-CoV-2 lây qua giọt bắn và khí dung. Biểu hiện sốt, ho, đau họng, mệt mỏi, mất khứu giác/vị giác; có thể viêm phổi, suy hô hấp (ARDS).",
      "warningSigns": "Khó thở, thở nhanh > 20 lần/phút, SpO2 < 96%, đau tức ngực, lơ mơ, tím tái.",
      "recommendation": "Cách ly, theo dõi SpO2 và nhịp thở; điều trị triệu chứng; thuốc kháng vi rút cho nhóm nguy cơ theo chỉ định; nhập viện khi có dấu hiệu nặng.",
      "treatment": "Cách ly, theo dõi SpO2 và nhịp thở; điều trị triệu chứng; thuốc kháng vi rút cho nhóm nguy cơ theo chỉ định; nhập viện khi có dấu hiệu nặng.",
      "reference": "Quyết định 250/QĐ-BYT ngày 28/01/2022 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị COVID-19"
    },
    {
      "id": "D008",
      "name": "Bệnh tay chân miệng",
      "scientificName": "Hand, foot and mouth disease (Enterovirus)",
      "category": "Bệnh truyền nhiễm do vi rút đường ruột",
      "severity": "Đa số nhẹ; EV71 có thể gây biến chứng thần kinh, tim mạch, hô hấp nguy hiểm ở trẻ < 5 tuổi",
      "color": "#f97316",
      "description": "Bệnh do vi rút đường ruột (Coxsackievirus A16, Enterovirus 71) lây qua đường tiêu hóa và tiếp xúc, đặc trưng bởi sốt, loét miệng và phỏng nước ở lòng bàn tay, bàn chân, gối, mông.",
      "warningSigns": "Giật mình chới với, sốt cao ≥ 39°C khó hạ, nôn nhiều, run chi, đi loạng choạng, thở nhanh, mạch nhanh, li bì.",
      "recommendation": "Độ 1 điều trị ngoại trú: hạ sốt, dinh dưỡng, vệ sinh răng miệng, tái khám mỗi ngày; nhập viện ngay khi có giật mình hoặc dấu hiệu từ độ 2a trở lên.",
      "treatment": "Độ 1 điều trị ngoại trú: hạ sốt, dinh dưỡng, vệ sinh răng miệng, tái khám mỗi ngày; nhập viện ngay khi có giật mình hoặc dấu hiệu từ độ 2a trở lên.",
      "reference": "Quyết định 292/QĐ-BYT ngày 06/02/2024 của Bộ Y tế - Hướng dẫn chẩn đoán, điều trị bệnh tay chân miệng"
    },
    {
      "id": "D009",
      "name": "Thủy đậu",
      "scientificName": "Varicella (Chickenpox)",
      "category": "Bệnh truyền nhiễm do vi rút lây qua đường hô hấp và tiếp xúc",
      "severity": "Thường lành tính ở trẻ; nặng ở người lớn, phụ nữ có thai, trẻ sơ sinh, người suy giảm miễn dịch",
      "color": "#f97316",
      "description": "Bệnh do vi rút Varicella-zoster, biểu hiện sốt nhẹ và phát ban phỏng nước nhiều lứa tuổi khác nhau trên da và niêm mạc, ngứa.",
      "warningSigns": "Sốt cao kéo dài, ho khó thở (viêm phổi), co giật, lơ mơ, nốt phỏng hóa mủ lan rộng.",
      "recommendation": "Cách ly đến khi các nốt đóng vảy; giữ vệ sinh da, không làm vỡ nốt phỏng; hạ sốt bằng Paracetamol; Acyclovir cho người lớn, nhóm nguy cơ theo chỉ định.",
      "treatment": "Cách ly đến khi các nốt đóng vảy; giữ vệ sinh da, không làm vỡ nốt phỏng; hạ sốt bằng Paracetamol; Acyclovir cho người lớn, nhóm nguy cơ theo chỉ định.",
      "reference": "Quyết định 5642/QĐ-BYT ngày 31/12/2015 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị một số bệnh truyền nhiễm"
    },
    {
      "id": "D010",
      "name": "Quai bị",
      "scientificName": "Mumps",
      "category": "Bệnh truyền nhiễm do vi rút lây qua đường hô hấp",
      "severity": "Thường nhẹ; biến chứng viêm tinh hoàn, viêm tụy, viêm màng não",
      "color": "#10b981",
      "description": "Bệnh do vi rút quai bị (Paramyxovirus), đặc trưng bởi sốt và sưng đau tuyến mang tai một hoặc hai bên.",
      "warningSigns": "Sưng đau tinh hoàn, đau bụng thượng vị dữ dội, đau đầu, nôn, cứng gáy.",
      "recommendation": "Nghỉ ngơi, cách ly 9 ngày từ khi sưng tuyến; hạ sốt, giảm đau, ăn lỏng; theo dõi biến chứng.",
      "treatment": "Nghỉ ngơi, cách ly 9 ngày từ khi sưng tuyến; hạ sốt, giảm đau, ăn lỏng; theo dõi biến chứng.",
      "reference": "Quyết định 5642/QĐ-BYT ngày 31/12/2015 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị một số bệnh truyền nhiễm"
    },
    {
      "id": "D011",
      "name": "Thương hàn",
      "scientificName": "Typhoid fever (Salmonella Typhi)",
      "category": "Bệnh truyền nhiễm qua đường tiêu hóa",
      "severity": "Nặng nếu biến chứng xuất huyết tiêu hóa, thủng ruột",
      "color": "#f97316",
      "description": "Bệnh nhiễm khuẩn toàn thân do Salmonella Typhi/Paratyphi, sốt tăng dần kéo dài, mạch nhiệt phân ly, lưỡi bẩn, bụng chướng, gan lách to, đào ban.",
      "warningSigns": "Đau bụng dữ dội, đi ngoài phân đen hoặc máu, bụng cứng (thủng ruột), li bì, mê sảng.",
      "recommendation": "Kháng sinh theo kháng sinh đồ (fluoroquinolon, cephalosporin thế hệ 3, azithromycin) theo chỉ định; bù nước, dinh dưỡng mềm; theo dõi biến chứng.",
      "treatment": "Kháng sinh theo kháng sinh đồ (fluoroquinolon, cephalosporin thế hệ 3, azithromycin) theo chỉ định; bù nước, dinh dưỡng mềm; theo dõi biến chứng.",
      "reference": "Quyết định 5642/QĐ-BYT ngày 31/12/2015 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị một số bệnh truyền nhiễm"
    },
    {
      "id": "D012",
      "name": "Bệnh tả",
      "scientificName": "Cholera (Vibrio cholerae)",
      "category": "Bệnh truyền nhiễm cấp tính qua đường tiêu hóa",
      "severity": "Rất nguy hiểm: mất nước nặng, trụy mạch, tử vong nhanh nếu không bù dịch kịp",
      "color": "#ef4444",
      "description": "Bệnh do Vibrio cholerae, tiêu chảy cấp ồ ạt phân toàn nước như nước vo gạo, không đau bụng, không sốt, kèm nôn, dẫn đến mất nước và điện giải nhanh.",
      "warningSigns": "Mắt trũng, khát dữ dội hoặc không uống được, mạch nhanh nhỏ, tiểu ít, chuột rút, li bì.",
      "recommendation": "Bù nước và điện giải khẩn cấp (Oresol; Ringer lactat đường tĩnh mạch khi mất nước nặng); kháng sinh (doxycyclin/azithromycin) theo chỉ định; cách ly, báo dịch.",
      "treatment": "Bù nước và điện giải khẩn cấp (Oresol; Ringer lactat đường tĩnh mạch khi mất nước nặng); kháng sinh (doxycyclin/azithromycin) theo chỉ định; cách ly, báo dịch.",
      "reference": "Quyết định 4178/QĐ-BYT ngày 31/10/2007 của Bộ Y tế - Hướng dẫn chẩn đoán, điều trị bệnh tả"
    },
    {
      "id": "D013",
      "name": "Lỵ trực khuẩn",
      "scientificName": "Shigellosis",
      "category": "Bệnh truyền nhiễm qua đường tiêu hóa",
      "severity": "Trung bình; nặng ở trẻ nhỏ, người già (mất nước, nhiễm độc)",
      "color": "#f97316",
      "description": "Bệnh nhiễm khuẩn đại tràng do Shigella: sốt, hội chứng lỵ (đau quặn, mót rặn, phân nhầy máu nhiều lần).",
      "warningSigns": "Sốt cao, li bì, co giật ở trẻ, mất nước, đi ngoài trên 10 lần/ngày.",
      "recommendation": "Bù nước - điện giải; kháng sinh (ciprofloxacin, azithromycin, ceftriaxon) theo chỉ định; không dùng thuốc cầm tiêu chảy.",
      "treatment": "Bù nước - điện giải; kháng sinh (ciprofloxacin, azithromycin, ceftriaxon) theo chỉ định; không dùng thuốc cầm tiêu chảy.",
      "reference": "Quyết định 5642/QĐ-BYT ngày 31/12/2015 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị một số bệnh truyền nhiễm"
    },
    {
      "id": "D014",
      "name": "Lỵ amip",
      "scientificName": "Amoebic dysentery (Entamoeba histolytica)",
      "category": "Bệnh ký sinh trùng đường ruột",
      "severity": "Trung bình; có thể áp xe gan amip",
      "color": "#f59e0b",
      "description": "Bệnh do Entamoeba histolytica: hội chứng lỵ thường không sốt hoặc sốt nhẹ, phân nhầy máu như máu cá, diễn tiến bán cấp, dễ tái phát.",
      "warningSigns": "Đau hạ sườn phải, sốt, gan to đau (áp xe gan amip).",
      "recommendation": "Metronidazol theo chỉ định, sau đó thuốc diệt kén; vệ sinh ăn uống.",
      "treatment": "Metronidazol theo chỉ định, sau đó thuốc diệt kén; vệ sinh ăn uống.",
      "reference": "Quyết định 5642/QĐ-BYT ngày 31/12/2015 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị một số bệnh truyền nhiễm"
    },
    {
      "id": "D015",
      "name": "Bạch hầu",
      "scientificName": "Diphtheria (Corynebacterium diphtheriae)",
      "category": "Bệnh truyền nhiễm cấp tính do vi khuẩn lây qua đường hô hấp",
      "severity": "Rất nguy hiểm: tắc nghẽn đường thở, viêm cơ tim, viêm dây thần kinh",
      "color": "#ef4444",
      "description": "Bệnh do độc tố vi khuẩn bạch hầu, tạo giả mạc trắng ngà/xám dai dính ở họng, amidan, thanh quản; có thể gây cổ bạnh.",
      "warningSigns": "Khó thở thanh quản, cổ bạnh, mạch nhanh, loạn nhịp, tụt huyết áp.",
      "recommendation": "Cách ly; huyết thanh kháng độc tố bạch hầu (SAD) sớm; kháng sinh (Penicillin/Erythromycin); theo dõi tim mạch; điều trị dự phòng người tiếp xúc.",
      "treatment": "Cách ly; huyết thanh kháng độc tố bạch hầu (SAD) sớm; kháng sinh (Penicillin/Erythromycin); theo dõi tim mạch; điều trị dự phòng người tiếp xúc.",
      "reference": "Quyết định 2957/QĐ-BYT ngày 10/07/2020 của Bộ Y tế - Hướng dẫn chẩn đoán, điều trị và phòng bệnh bạch hầu"
    },
    {
      "id": "D016",
      "name": "Ho gà",
      "scientificName": "Pertussis (Bordetella pertussis)",
      "category": "Bệnh truyền nhiễm do vi khuẩn lây qua đường hô hấp",
      "severity": "Nguy hiểm ở trẻ < 6 tháng (ngừng thở, viêm phổi)",
      "color": "#f97316",
      "description": "Bệnh do Bordetella pertussis: ho kéo dài ≥ 2 tuần, ho cơn kịch phát, tiếng rít khi hít vào, nôn sau ho.",
      "warningSigns": "Trẻ nhỏ có cơn ngừng thở, tím tái, co giật, bỏ bú.",
      "recommendation": "Kháng sinh nhóm macrolid (azithromycin, erythromycin) theo chỉ định; nhập viện với trẻ < 6 tháng; tiêm vắc xin phòng bệnh.",
      "treatment": "Kháng sinh nhóm macrolid (azithromycin, erythromycin) theo chỉ định; nhập viện với trẻ < 6 tháng; tiêm vắc xin phòng bệnh.",
      "reference": "CDC/CSTE - Pertussis (Whooping Cough) Case Definition 2020"
    },
    {
      "id": "D017",
      "name": "Đậu mùa khỉ (Mpox)",
      "scientificName": "Mpox (Monkeypox virus)",
      "category": "Bệnh truyền nhiễm do vi rút lây qua tiếp xúc gần",
      "severity": "Phần lớn tự khỏi sau 2-4 tuần; nặng ở trẻ em, phụ nữ có thai, người suy giảm miễn dịch",
      "color": "#f97316",
      "description": "Bệnh do vi rút mpox lây qua tiếp xúc da kề da, quan hệ tình dục, dịch tiết. Biểu hiện sốt, nổi hạch, phát ban tiến triển dát → sẩn → mụn nước → mụn mủ → đóng vảy.",
      "warningSigns": "Tổn thương lan rộng, tổn thương mắt, khó nuốt, đau trực tràng nặng, nhiễm trùng thứ phát.",
      "recommendation": "Cách ly đến khi các tổn thương lành; điều trị triệu chứng, chăm sóc da, giảm đau; theo dõi biến chứng.",
      "treatment": "Cách ly đến khi các tổn thương lành; điều trị triệu chứng, chăm sóc da, giảm đau; theo dõi biến chứng.",
      "reference": "Quyết định 465/QĐ-BYT ngày 29/02/2024 của Bộ Y tế - Hướng dẫn chẩn đoán, điều trị và phòng bệnh mpox ở người"
    },
    {
      "id": "D018",
      "name": "Lao phổi",
      "scientificName": "Pulmonary tuberculosis",
      "category": "Bệnh truyền nhiễm mạn tính lây qua đường hô hấp",
      "severity": "Nguy hiểm, lây nhiễm cộng đồng; có thể kháng thuốc",
      "color": "#f97316",
      "description": "Bệnh do Mycobacterium tuberculosis: ho kéo dài trên 2 tuần, sốt nhẹ về chiều, ra mồ hôi đêm, sụt cân, có thể ho ra máu.",
      "warningSigns": "Ho ra máu nhiều, khó thở, tràn khí màng phổi.",
      "recommendation": "Điều trị phác đồ chống lao chuẩn (giai đoạn tấn công và duy trì) theo Chương trình Chống lao Quốc gia; điều trị có kiểm soát trực tiếp (DOT).",
      "treatment": "Điều trị phác đồ chống lao chuẩn (giai đoạn tấn công và duy trì) theo Chương trình Chống lao Quốc gia; điều trị có kiểm soát trực tiếp (DOT).",
      "reference": "Quyết định 162/QĐ-BYT ngày 19/01/2024 của Bộ Y tế - Hướng dẫn chẩn đoán, điều trị và dự phòng bệnh lao"
    },
    {
      "id": "D019",
      "name": "Viêm phổi mắc phải cộng đồng (người lớn)",
      "scientificName": "Community-acquired pneumonia",
      "category": "Nhiễm khuẩn đường hô hấp dưới",
      "severity": "Trung bình đến nặng (suy hô hấp, nhiễm khuẩn huyết); đánh giá theo CURB-65",
      "color": "#f97316",
      "description": "Tình trạng nhiễm khuẩn nhu mô phổi xảy ra ngoài bệnh viện: sốt, ho khạc đờm, đau ngực, khó thở, ran nổ, X-quang có đám mờ mới.",
      "warningSigns": "Lú lẫn, thở > 30 lần/phút, huyết áp < 90/60 mmHg, tuổi ≥ 65 (CURB-65 ≥ 2 cần nhập viện).",
      "recommendation": "Kháng sinh kinh nghiệm theo mức độ nặng (CURB-65) và căn nguyên; hạ sốt, bù dịch, thở oxy khi SpO2 < 92%.",
      "treatment": "Kháng sinh kinh nghiệm theo mức độ nặng (CURB-65) và căn nguyên; hạ sốt, bù dịch, thở oxy khi SpO2 < 92%.",
      "reference": "Quyết định 4815/QĐ-BYT ngày 20/11/2020 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị viêm phổi mắc phải cộng đồng ở người lớn"
    },
    {
      "id": "D020",
      "name": "Sốt mò",
      "scientificName": "Scrub typhus (Orientia tsutsugamushi)",
      "category": "Bệnh truyền nhiễm do ấu trùng mò truyền",
      "severity": "Có thể nặng: viêm phổi, viêm cơ tim, viêm não - màng não, suy đa tạng",
      "color": "#f97316",
      "description": "Bệnh do Orientia tsutsugamushi truyền qua ấu trùng mò đốt; sốt cao, vết loét đặc hiệu (vết loét đóng vảy đen) ở vùng da ẩm kín, hạch gần vết loét.",
      "warningSigns": "Khó thở, vàng da, rối loạn ý thức, tiểu ít, huyết áp tụt.",
      "recommendation": "Doxycyclin (hoặc azithromycin, chloramphenicol) theo chỉ định; điều trị biến chứng.",
      "treatment": "Doxycyclin (hoặc azithromycin, chloramphenicol) theo chỉ định; điều trị biến chứng.",
      "reference": "Quyết định 5642/QĐ-BYT ngày 31/12/2015 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị một số bệnh truyền nhiễm"
    },
    {
      "id": "D021",
      "name": "Bệnh do Leptospira",
      "scientificName": "Leptospirosis",
      "category": "Bệnh truyền nhiễm từ động vật (chuột, gia súc) qua nước",
      "severity": "Thể nặng (Weil) gây vàng da, suy thận, xuất huyết phổi",
      "color": "#f97316",
      "description": "Bệnh do xoắn khuẩn Leptospira lây qua da/niêm mạc tiếp xúc nước, bùn nhiễm nước tiểu chuột, gia súc: sốt cao, đau cơ dữ dội (bắp chân), xung huyết kết mạc.",
      "warningSigns": "Vàng da, tiểu ít, ho ra máu, khó thở, xuất huyết.",
      "recommendation": "Kháng sinh (Penicillin, Doxycyclin, Ceftriaxon) theo chỉ định; điều trị suy thận, hỗ trợ hô hấp.",
      "treatment": "Kháng sinh (Penicillin, Doxycyclin, Ceftriaxon) theo chỉ định; điều trị suy thận, hỗ trợ hô hấp.",
      "reference": "Quyết định 5642/QĐ-BYT ngày 31/12/2015 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị một số bệnh truyền nhiễm"
    },
    {
      "id": "D022",
      "name": "Uốn ván",
      "scientificName": "Tetanus (Clostridium tetani)",
      "category": "Bệnh nhiễm trùng - nhiễm độc do vi khuẩn",
      "severity": "Rất nguy hiểm (co thắt thanh quản, suy hô hấp, rối loạn thần kinh thực vật)",
      "color": "#ef4444",
      "description": "Bệnh do độc tố uốn ván từ vết thương nhiễm bẩn: cứng hàm, co cứng cơ toàn thân, cơn co giật khi kích thích, ý thức tỉnh.",
      "warningSigns": "Cơn co giật toàn thân, co thắt thanh quản, khó thở, sốt cao, rối loạn nhịp tim, huyết áp.",
      "recommendation": "Nhập viện chuyên khoa; huyết thanh kháng độc tố uốn ván, xử lý vết thương, kháng sinh (metronidazol), an thần, giãn cơ, hỗ trợ hô hấp.",
      "treatment": "Nhập viện chuyên khoa; huyết thanh kháng độc tố uốn ván, xử lý vết thương, kháng sinh (metronidazol), an thần, giãn cơ, hỗ trợ hô hấp.",
      "reference": "Quyết định 5642/QĐ-BYT ngày 31/12/2015 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị một số bệnh truyền nhiễm"
    },
    {
      "id": "D023",
      "name": "Viêm màng não nhiễm khuẩn",
      "scientificName": "Bacterial meningitis",
      "category": "Bệnh nhiễm trùng hệ thần kinh trung ương",
      "severity": "Cấp cứu nội khoa, tử vong và di chứng cao nếu chậm điều trị",
      "color": "#ef4444",
      "description": "Viêm màng não do vi khuẩn (phế cầu, não mô cầu, Hib, liên cầu lợn): sốt cao, hội chứng màng não, có thể rối loạn ý thức; dịch não tủy đục, tăng bạch cầu đa nhân.",
      "warningSigns": "Rối loạn ý thức, co giật, ban xuất huyết hoại tử (não mô cầu), sốc.",
      "recommendation": "Cấp cứu: chọc dịch não tủy, cấy máu, kháng sinh tĩnh mạch sớm (ceftriaxon...), dexamethason theo chỉ định, hồi sức.",
      "treatment": "Cấp cứu: chọc dịch não tủy, cấy máu, kháng sinh tĩnh mạch sớm (ceftriaxon...), dexamethason theo chỉ định, hồi sức.",
      "reference": "Quyết định 5642/QĐ-BYT ngày 31/12/2015 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị một số bệnh truyền nhiễm"
    },
    {
      "id": "D024",
      "name": "Viêm não Nhật Bản",
      "scientificName": "Japanese encephalitis",
      "category": "Bệnh truyền nhiễm do vi rút lây qua muỗi Culex",
      "severity": "Rất nguy hiểm, tỷ lệ tử vong và di chứng thần kinh cao",
      "color": "#ef4444",
      "description": "Bệnh do vi rút viêm não Nhật Bản truyền qua muỗi Culex, thường ở trẻ em mùa hè: sốt cao, đau đầu, nôn, rối loạn ý thức, co giật, dấu hiệu thần kinh khu trú.",
      "warningSigns": "Hôn mê, co giật liên tục, suy hô hấp.",
      "recommendation": "Điều trị hồi sức, chống phù não, chống co giật, hạ sốt; không có thuốc đặc hiệu; tiêm vắc xin phòng bệnh.",
      "treatment": "Điều trị hồi sức, chống phù não, chống co giật, hạ sốt; không có thuốc đặc hiệu; tiêm vắc xin phòng bệnh.",
      "reference": "Quyết định 5642/QĐ-BYT ngày 31/12/2015 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị một số bệnh truyền nhiễm"
    },
    {
      "id": "D025",
      "name": "Viêm não do vi rút Herpes simplex",
      "scientificName": "Herpes simplex encephalitis",
      "category": "Bệnh nhiễm vi rút hệ thần kinh trung ương",
      "severity": "Rất nguy hiểm, tử vong và di chứng cao nếu không điều trị sớm",
      "color": "#ef4444",
      "description": "Viêm não do HSV-1 ở thùy thái dương: sốt, đau đầu, rối loạn hành vi, rối loạn ý thức, co giật cục bộ.",
      "warningSigns": "Hôn mê, co giật kéo dài, phù não.",
      "recommendation": "Acyclovir tĩnh mạch sớm theo chỉ định; chống co giật, chống phù não, hồi sức.",
      "treatment": "Acyclovir tĩnh mạch sớm theo chỉ định; chống co giật, chống phù não, hồi sức.",
      "reference": "Quyết định 5642/QĐ-BYT ngày 31/12/2015 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị một số bệnh truyền nhiễm"
    },
    {
      "id": "D026",
      "name": "Nhiễm khuẩn huyết",
      "scientificName": "Sepsis",
      "category": "Bệnh nhiễm trùng toàn thân",
      "severity": "Rất nguy hiểm (sốc nhiễm khuẩn, suy đa tạng)",
      "color": "#ef4444",
      "description": "Rối loạn chức năng cơ quan đe dọa tính mạng do đáp ứng không kiểm soát của cơ thể với nhiễm khuẩn; sàng lọc bằng qSOFA, xác định bằng cấy máu.",
      "warningSigns": "Tụt huyết áp, lú lẫn, thở nhanh, tiểu ít, da nổi vân tím, lactat tăng.",
      "recommendation": "Cấp cứu: cấy máu, kháng sinh tĩnh mạch trong giờ đầu, bù dịch, vận mạch khi sốc, kiểm soát ổ nhiễm khuẩn.",
      "treatment": "Cấp cứu: cấy máu, kháng sinh tĩnh mạch trong giờ đầu, bù dịch, vận mạch khi sốc, kiểm soát ổ nhiễm khuẩn.",
      "reference": "Quyết định 5642/QĐ-BYT ngày 31/12/2015 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị một số bệnh truyền nhiễm"
    },
    {
      "id": "D027",
      "name": "Bệnh do liên cầu lợn (Streptococcus suis)",
      "scientificName": "Streptococcus suis infection",
      "category": "Bệnh truyền nhiễm từ động vật (lợn)",
      "severity": "Rất nguy hiểm: viêm màng não, nhiễm khuẩn huyết, sốc nhiễm độc; di chứng điếc",
      "color": "#ef4444",
      "description": "Bệnh do Streptococcus suis lây từ lợn bệnh/chết hoặc ăn tiết canh, thịt lợn chưa nấu chín: sốt cao, viêm màng não hoặc nhiễm khuẩn huyết với ban xuất huyết.",
      "warningSigns": "Ban xuất huyết hoại tử, sốc, rối loạn ý thức, suy đa tạng.",
      "recommendation": "Kháng sinh tĩnh mạch (ceftriaxon/penicillin) theo chỉ định; hồi sức chống sốc; không ăn tiết canh, thịt lợn ốm chết.",
      "treatment": "Kháng sinh tĩnh mạch (ceftriaxon/penicillin) theo chỉ định; hồi sức chống sốc; không ăn tiết canh, thịt lợn ốm chết.",
      "reference": "Quyết định 5642/QĐ-BYT ngày 31/12/2015 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị một số bệnh truyền nhiễm"
    },
    {
      "id": "D028",
      "name": "Viêm gan vi rút B",
      "scientificName": "Hepatitis B",
      "category": "Bệnh truyền nhiễm lây qua đường máu, tình dục, mẹ - con",
      "severity": "Cấp: thường tự khỏi; mạn: nguy cơ xơ gan, ung thư gan",
      "color": "#f59e0b",
      "description": "Bệnh do vi rút viêm gan B; viêm gan cấp có mệt mỏi, chán ăn, vàng da, nước tiểu sẫm; viêm gan mạn khi HBsAg dương tính trên 6 tháng.",
      "warningSigns": "Vàng da tăng nhanh, rối loạn ý thức, xuất huyết, cổ trướng (suy gan).",
      "recommendation": "Viêm gan cấp điều trị hỗ trợ; viêm gan mạn đánh giá chỉ định thuốc kháng vi rút (Tenofovir, Entecavir) theo hướng dẫn; theo dõi định kỳ AFP, siêu âm gan.",
      "treatment": "Viêm gan cấp điều trị hỗ trợ; viêm gan mạn đánh giá chỉ định thuốc kháng vi rút (Tenofovir, Entecavir) theo hướng dẫn; theo dõi định kỳ AFP, siêu âm gan.",
      "reference": "Quyết định 3310/QĐ-BYT ngày 29/07/2019 của Bộ Y tế - Hướng dẫn chẩn đoán, điều trị bệnh viêm gan vi rút B"
    },
    {
      "id": "D029",
      "name": "Viêm gan vi rút C",
      "scientificName": "Hepatitis C",
      "category": "Bệnh truyền nhiễm lây qua đường máu",
      "severity": "Thường diễn tiến mạn tính thầm lặng; nguy cơ xơ gan, ung thư gan",
      "color": "#f59e0b",
      "description": "Bệnh do vi rút viêm gan C lây qua đường máu (tiêm chích, truyền máu, thủ thuật không vô khuẩn); đa số không triệu chứng; chẩn đoán bằng anti-HCV và HCV RNA.",
      "warningSigns": "Dấu hiệu xơ gan mất bù: vàng da, cổ trướng, xuất huyết tiêu hóa.",
      "recommendation": "Điều trị thuốc kháng vi rút trực tiếp (DAA) theo hướng dẫn; đánh giá xơ hóa gan; tránh rượu bia.",
      "treatment": "Điều trị thuốc kháng vi rút trực tiếp (DAA) theo hướng dẫn; đánh giá xơ hóa gan; tránh rượu bia.",
      "reference": "Quyết định 2855/QĐ-BYT ngày 25/09/2024 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị bệnh viêm gan vi rút C"
    },
    {
      "id": "D030",
      "name": "Viêm gan vi rút A",
      "scientificName": "Hepatitis A",
      "category": "Bệnh truyền nhiễm qua đường tiêu hóa",
      "severity": "Thường nhẹ, tự khỏi; hiếm khi suy gan cấp",
      "color": "#10b981",
      "description": "Bệnh do vi rút viêm gan A lây qua đường phân - miệng: sốt nhẹ, mệt mỏi, chán ăn, buồn nôn, sau đó vàng da, nước tiểu sẫm màu.",
      "warningSigns": "Vàng da tăng nhanh, lú lẫn, xuất huyết.",
      "recommendation": "Điều trị hỗ trợ, nghỉ ngơi, dinh dưỡng; tránh thuốc độc gan; vệ sinh ăn uống, tiêm vắc xin.",
      "treatment": "Điều trị hỗ trợ, nghỉ ngơi, dinh dưỡng; tránh thuốc độc gan; vệ sinh ăn uống, tiêm vắc xin.",
      "reference": "WHO - Hepatitis A Fact sheet & CDC Viral Hepatitis A Case Definition (2019)"
    },
    {
      "id": "D031",
      "name": "Nhiễm HIV/AIDS",
      "scientificName": "HIV infection / AIDS",
      "category": "Bệnh truyền nhiễm lây qua đường máu, tình dục, mẹ - con",
      "severity": "Nặng nếu không điều trị (nhiễm trùng cơ hội)",
      "color": "#f97316",
      "description": "Nhiễm vi rút gây suy giảm miễn dịch ở người; giai đoạn muộn (AIDS) xuất hiện nhiễm trùng cơ hội: nấm miệng, lao, sụt cân, tiêu chảy kéo dài. Chẩn đoán bằng xét nghiệm khẳng định HIV.",
      "warningSigns": "Sốt kéo dài, khó thở, đau đầu dữ dội, sụt cân nhanh.",
      "recommendation": "Điều trị thuốc kháng vi rút (ARV) sớm ngay sau chẩn đoán; dự phòng và điều trị nhiễm trùng cơ hội.",
      "treatment": "Điều trị thuốc kháng vi rút (ARV) sớm ngay sau chẩn đoán; dự phòng và điều trị nhiễm trùng cơ hội.",
      "reference": "Quyết định 5968/QĐ-BYT ngày 31/12/2021 của Bộ Y tế - Hướng dẫn điều trị và chăm sóc HIV/AIDS"
    },
    {
      "id": "D032",
      "name": "Sốt rét",
      "scientificName": "Malaria (Plasmodium)",
      "category": "Bệnh ký sinh trùng lây qua muỗi Anopheles",
      "severity": "Sốt rét do P. falciparum có thể ác tính (thể não, suy thận, thiếu máu nặng)",
      "color": "#f97316",
      "description": "Bệnh do ký sinh trùng Plasmodium truyền qua muỗi Anopheles: cơn sốt điển hình rét run - sốt nóng - vã mồ hôi, ở người sống/đến vùng sốt rét lưu hành.",
      "warningSigns": "Rối loạn ý thức, co giật, vàng da, tiểu ít, tiểu ra huyết sắc tố, thiếu máu nặng (sốt rét ác tính).",
      "recommendation": "Thuốc sốt rét theo loài ký sinh trùng (phối hợp có Artemisinin, Primaquin...) theo hướng dẫn quốc gia; sốt rét ác tính điều trị Artesunat tiêm tại tuyến có hồi sức.",
      "treatment": "Thuốc sốt rét theo loài ký sinh trùng (phối hợp có Artemisinin, Primaquin...) theo hướng dẫn quốc gia; sốt rét ác tính điều trị Artesunat tiêm tại tuyến có hồi sức.",
      "reference": "Quyết định 3377/QĐ-BYT ngày 30/08/2023 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị bệnh sốt rét"
    },
    {
      "id": "D033",
      "name": "Bệnh dại",
      "scientificName": "Rabies",
      "category": "Bệnh truyền nhiễm từ động vật (chó, mèo) qua vết cắn",
      "severity": "Gần như 100% tử vong khi đã lên cơn; phòng được bằng tiêm vắc xin sau phơi nhiễm",
      "color": "#ef4444",
      "description": "Bệnh do vi rút dại lây qua vết cắn, cào, liếm của động vật mắc dại: sợ nước, sợ gió, sợ ánh sáng, kích động, co thắt hầu họng, tăng tiết nước bọt.",
      "warningSigns": "Mọi trường hợp bị chó, mèo cắn cần rửa vết thương ngay và đến cơ sở y tế tiêm phòng dại.",
      "recommendation": "Dự phòng sau phơi nhiễm: rửa vết thương bằng xà phòng 15 phút, tiêm vắc xin dại ± huyết thanh kháng dại; khi đã lên cơn chỉ chăm sóc giảm nhẹ.",
      "treatment": "Dự phòng sau phơi nhiễm: rửa vết thương bằng xà phòng 15 phút, tiêm vắc xin dại ± huyết thanh kháng dại; khi đã lên cơn chỉ chăm sóc giảm nhẹ.",
      "reference": "WHO Expert Consultation on Rabies - Third report, Technical Report Series 1012 (2018)"
    },
    {
      "id": "D034",
      "name": "Zona (Herpes zoster)",
      "scientificName": "Herpes zoster (Shingles)",
      "category": "Bệnh da do vi rút",
      "severity": "Nhẹ đến trung bình; nặng ở người già, suy giảm miễn dịch, zona mắt; đau sau zona",
      "color": "#f97316",
      "description": "Bệnh do vi rút Varicella-zoster tái hoạt động: đau rát, sau đó mọc mụn nước thành chùm trên nền da đỏ, phân bố theo một khoanh da một bên cơ thể.",
      "warningSigns": "Zona vùng mắt, zona lan tỏa, người suy giảm miễn dịch.",
      "recommendation": "Thuốc kháng vi rút (Acyclovir, Valacyclovir) trong 72 giờ đầu theo chỉ định; giảm đau; chăm sóc tổn thương da.",
      "treatment": "Thuốc kháng vi rút (Acyclovir, Valacyclovir) trong 72 giờ đầu theo chỉ định; giảm đau; chăm sóc tổn thương da.",
      "reference": "Quyết định 75/QĐ-BYT ngày 13/01/2015 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị các bệnh da liễu"
    },
    {
      "id": "D035",
      "name": "Hen phế quản",
      "scientificName": "Asthma",
      "category": "Bệnh hô hấp mạn tính",
      "severity": "Mạn tính; cơn hen nặng có thể đe dọa tính mạng",
      "color": "#f97316",
      "description": "Bệnh viêm mạn tính đường thở với các đợt khò khè, khó thở, nặng ngực, ho tái diễn, thay đổi theo thời gian, thường về đêm/sáng sớm hoặc khi gặp yếu tố kích phát; tắc nghẽn hồi phục với thuốc giãn phế quản.",
      "warningSigns": "Nói từng từ, ngồi cúi người ra trước, vã mồ hôi, tím tái, SpO2 < 90%, phổi im lặng, lơ mơ.",
      "recommendation": "Điều trị kiểm soát theo bậc (corticoid dạng hít ± cường beta2 tác dụng kéo dài); cắt cơn bằng thuốc giãn phế quản; tránh yếu tố kích phát; có kế hoạch hành động hen.",
      "treatment": "Điều trị kiểm soát theo bậc (corticoid dạng hít ± cường beta2 tác dụng kéo dài); cắt cơn bằng thuốc giãn phế quản; tránh yếu tố kích phát; có kế hoạch hành động hen.",
      "reference": "Quyết định 1851/QĐ-BYT ngày 24/04/2020 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị hen phế quản người lớn và trẻ em ≥ 12 tuổi"
    },
    {
      "id": "D036",
      "name": "Bệnh phổi tắc nghẽn mạn tính (COPD)",
      "scientificName": "Chronic obstructive pulmonary disease",
      "category": "Bệnh hô hấp mạn tính",
      "severity": "Mạn tính, tiến triển; đợt cấp có thể suy hô hấp",
      "color": "#f59e0b",
      "description": "Bệnh hô hấp mạn tính có tắc nghẽn luồng khí không hồi phục hoàn toàn, liên quan phơi nhiễm khói thuốc, khói bụi; ho khạc đờm kéo dài, khó thở tăng dần khi gắng sức.",
      "warningSigns": "Khó thở tăng nhiều, đờm mủ, tím tái, lơ mơ, phù chân (đợt cấp nặng, tâm phế mạn).",
      "recommendation": "Ngừng hút thuốc; thuốc giãn phế quản tác dụng kéo dài (LAMA/LABA); phục hồi chức năng hô hấp; tiêm vắc xin cúm, phế cầu.",
      "treatment": "Ngừng hút thuốc; thuốc giãn phế quản tác dụng kéo dài (LAMA/LABA); phục hồi chức năng hô hấp; tiêm vắc xin cúm, phế cầu.",
      "reference": "Quyết định 2767/QĐ-BYT ngày 04/07/2023 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị bệnh phổi tắc nghẽn mạn tính"
    },
    {
      "id": "D037",
      "name": "Giãn phế quản",
      "scientificName": "Bronchiectasis",
      "category": "Bệnh hô hấp mạn tính",
      "severity": "Trung bình; ho ra máu nặng có thể nguy hiểm",
      "color": "#f97316",
      "description": "Giãn không hồi phục các phế quản: ho khạc đờm mủ nhiều kéo dài, nhất là buổi sáng, ho ra máu tái diễn, ran ẩm ran nổ cố định.",
      "warningSigns": "Ho ra máu lượng nhiều, khó thở, sốt cao.",
      "recommendation": "Dẫn lưu đờm tư thế, vật lý trị liệu hô hấp; kháng sinh khi đợt cấp; xử trí ho ra máu; phẫu thuật trong trường hợp khu trú.",
      "treatment": "Dẫn lưu đờm tư thế, vật lý trị liệu hô hấp; kháng sinh khi đợt cấp; xử trí ho ra máu; phẫu thuật trong trường hợp khu trú.",
      "reference": "Quyết định 4235/QĐ-BYT ngày 31/10/2012 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị các bệnh về hô hấp"
    },
    {
      "id": "D038",
      "name": "Tràn dịch màng phổi",
      "scientificName": "Pleural effusion",
      "category": "Bệnh màng phổi",
      "severity": "Trung bình đến nặng tùy nguyên nhân và lượng dịch",
      "color": "#f97316",
      "description": "Tích tụ dịch bất thường trong khoang màng phổi: đau ngực kiểu màng phổi, khó thở, khám có hội chứng ba giảm; xác định bằng X-quang, siêu âm.",
      "warningSigns": "Khó thở tăng nhanh, tím tái, sốt cao (mủ màng phổi).",
      "recommendation": "Chọc hút/dẫn lưu dịch màng phổi khi có chỉ định; xét nghiệm dịch tìm nguyên nhân; điều trị bệnh căn nguyên.",
      "treatment": "Chọc hút/dẫn lưu dịch màng phổi khi có chỉ định; xét nghiệm dịch tìm nguyên nhân; điều trị bệnh căn nguyên.",
      "reference": "Quyết định 4235/QĐ-BYT ngày 31/10/2012 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị các bệnh về hô hấp"
    },
    {
      "id": "D039",
      "name": "Tràn khí màng phổi",
      "scientificName": "Pneumothorax",
      "category": "Bệnh màng phổi",
      "severity": "Có thể cấp cứu (tràn khí áp lực)",
      "color": "#ef4444",
      "description": "Có khí trong khoang màng phổi: đau ngực đột ngột như dao đâm một bên, khó thở, khám có tam chứng Galliard (gõ vang, rung thanh mất, rì rào phế nang mất).",
      "warningSigns": "Khó thở dữ dội, tím tái, tụt huyết áp, tĩnh mạch cổ nổi (tràn khí áp lực).",
      "recommendation": "Thở oxy; chọc hút khí hoặc dẫn lưu màng phổi; giải áp cấp cứu khi tràn khí áp lực.",
      "treatment": "Thở oxy; chọc hút khí hoặc dẫn lưu màng phổi; giải áp cấp cứu khi tràn khí áp lực.",
      "reference": "Quyết định 4235/QĐ-BYT ngày 31/10/2012 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị các bệnh về hô hấp"
    },
    {
      "id": "D040",
      "name": "Thuyên tắc phổi",
      "scientificName": "Pulmonary embolism",
      "category": "Bệnh tim mạch - hô hấp cấp cứu",
      "severity": "Cấp cứu, có thể tử vong đột ngột",
      "color": "#ef4444",
      "description": "Tắc động mạch phổi do huyết khối (thường từ tĩnh mạch sâu chi dưới): khó thở đột ngột, đau ngực, nhịp tim nhanh, có thể ho ra máu, ngất; có yếu tố nguy cơ (bất động, phẫu thuật, ung thư).",
      "warningSigns": "Tụt huyết áp, ngất, tím tái, SpO2 giảm nặng.",
      "recommendation": "Cấp cứu: thở oxy, thuốc chống đông; tiêu sợi huyết khi nguy cơ cao; chụp CT động mạch phổi xác định.",
      "treatment": "Cấp cứu: thở oxy, thuốc chống đông; tiêu sợi huyết khi nguy cơ cao; chụp CT động mạch phổi xác định.",
      "reference": "ESC 2019 Guidelines for the diagnosis and management of acute pulmonary embolism (Eur Heart J 2020;41:543-603)"
    },
    {
      "id": "D041",
      "name": "Viêm phế quản cấp",
      "scientificName": "Acute bronchitis",
      "category": "Nhiễm khuẩn đường hô hấp dưới",
      "severity": "Nhẹ, thường tự khỏi trong 1-3 tuần",
      "color": "#10b981",
      "description": "Viêm cấp niêm mạc phế quản, thường do vi rút: ho (khan rồi có đờm), có thể sốt nhẹ, rát sau xương ức, nghe phổi có ran rít, ran ngáy; X-quang bình thường.",
      "warningSigns": "Sốt cao kéo dài, khó thở, đau ngực (nghi viêm phổi).",
      "recommendation": "Điều trị triệu chứng: nghỉ ngơi, uống đủ nước, hạ sốt, giảm ho; kháng sinh chỉ khi có bằng chứng bội nhiễm vi khuẩn.",
      "treatment": "Điều trị triệu chứng: nghỉ ngơi, uống đủ nước, hạ sốt, giảm ho; kháng sinh chỉ khi có bằng chứng bội nhiễm vi khuẩn.",
      "reference": "Quyết định 4235/QĐ-BYT ngày 31/10/2012 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị các bệnh về hô hấp"
    },
    {
      "id": "D042",
      "name": "Viêm tiểu phế quản cấp (trẻ em)",
      "scientificName": "Acute bronchiolitis",
      "category": "Bệnh hô hấp trẻ em",
      "severity": "Trung bình; nặng ở trẻ < 3 tháng, sinh non, có bệnh tim phổi",
      "color": "#f97316",
      "description": "Viêm cấp các tiểu phế quản do vi rút (thường RSV) ở trẻ < 2 tuổi: khởi đầu chảy mũi, ho, sau đó khò khè, thở nhanh, rút lõm lồng ngực.",
      "warningSigns": "Bỏ bú, tím tái, cơn ngừng thở, SpO2 < 92%, rút lõm lồng ngực nặng.",
      "recommendation": "Thông thoáng mũi, đảm bảo bú/ăn, thở oxy khi SpO2 < 92%; không dùng kháng sinh thường quy.",
      "treatment": "Thông thoáng mũi, đảm bảo bú/ăn, thở oxy khi SpO2 < 92%; không dùng kháng sinh thường quy.",
      "reference": "Quyết định 3312/QĐ-BYT ngày 07/08/2015 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị một số bệnh thường gặp ở trẻ em"
    },
    {
      "id": "D043",
      "name": "Viêm phổi trẻ em",
      "scientificName": "Childhood pneumonia",
      "category": "Bệnh hô hấp trẻ em",
      "severity": "Trung bình đến nặng; nguyên nhân tử vong hàng đầu ở trẻ < 5 tuổi",
      "color": "#ef4444",
      "description": "Viêm nhu mô phổi ở trẻ em; theo IMCI: ho hoặc khó thở kèm thở nhanh theo tuổi (≥ 50 lần/phút ở trẻ 2-12 tháng, ≥ 40 lần/phút ở trẻ 1-5 tuổi); rút lõm lồng ngực là viêm phổi nặng.",
      "warningSigns": "Không uống được, co giật, li bì, tím tái, rút lõm lồng ngực, thở rít.",
      "recommendation": "Kháng sinh (Amoxicillin) theo chỉ định; viêm phổi nặng nhập viện, thở oxy, kháng sinh tiêm.",
      "treatment": "Kháng sinh (Amoxicillin) theo chỉ định; viêm phổi nặng nhập viện, thở oxy, kháng sinh tiêm.",
      "reference": "WHO - Integrated Management of Childhood Illness (IMCI) Chart Booklet (2014)"
    },
    {
      "id": "D044",
      "name": "Viêm họng - viêm amidan cấp",
      "scientificName": "Acute pharyngitis / tonsillitis",
      "category": "Bệnh tai mũi họng",
      "severity": "Nhẹ đến trung bình; viêm họng liên cầu có thể biến chứng thấp tim, viêm cầu thận",
      "color": "#f59e0b",
      "description": "Viêm cấp niêm mạc họng/amidan do vi rút hoặc vi khuẩn (liên cầu nhóm A): đau rát họng, nuốt đau, sốt, amidan sưng đỏ có thể có mủ, hạch góc hàm.",
      "warningSigns": "Khó nuốt, khó há miệng, sưng một bên họng (áp xe quanh amidan), khó thở.",
      "recommendation": "Súc họng nước muối, giảm đau hạ sốt; kháng sinh (Penicillin/Amoxicillin) khi nghi liên cầu khuẩn theo chỉ định.",
      "treatment": "Súc họng nước muối, giảm đau hạ sốt; kháng sinh (Penicillin/Amoxicillin) khi nghi liên cầu khuẩn theo chỉ định.",
      "reference": "Quyết định 5643/QĐ-BYT ngày 31/12/2015 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị một số bệnh về Tai Mũi Họng"
    },
    {
      "id": "D045",
      "name": "Viêm mũi xoang cấp",
      "scientificName": "Acute rhinosinusitis",
      "category": "Bệnh tai mũi họng",
      "severity": "Nhẹ đến trung bình",
      "color": "#f59e0b",
      "description": "Viêm niêm mạc mũi xoang < 12 tuần: nghẹt mũi, chảy mũi (trước/sau), đau tức vùng mặt, giảm ngửi; nghi vi khuẩn khi kéo dài > 10 ngày hoặc nặng lên sau khi đã đỡ.",
      "warningSigns": "Sưng nề quanh mắt, nhìn đôi, đau đầu dữ dội, cứng gáy (biến chứng mắt, nội sọ).",
      "recommendation": "Rửa mũi nước muối, corticoid xịt mũi, giảm đau; kháng sinh khi nghi viêm xoang vi khuẩn theo chỉ định.",
      "treatment": "Rửa mũi nước muối, corticoid xịt mũi, giảm đau; kháng sinh khi nghi viêm xoang vi khuẩn theo chỉ định.",
      "reference": "Quyết định 5643/QĐ-BYT ngày 31/12/2015 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị một số bệnh về Tai Mũi Họng"
    },
    {
      "id": "D046",
      "name": "Viêm mũi dị ứng",
      "scientificName": "Allergic rhinitis",
      "category": "Bệnh tai mũi họng",
      "severity": "Nhẹ, mạn tính, ảnh hưởng chất lượng cuộc sống",
      "color": "#f59e0b",
      "description": "Viêm niêm mạc mũi qua trung gian IgE khi tiếp xúc dị nguyên (bụi nhà, phấn hoa, lông thú): hắt hơi thành tràng, chảy mũi trong, ngứa mũi, nghẹt mũi.",
      "warningSigns": "Kèm khò khè, khó thở (hen phế quản phối hợp).",
      "recommendation": "Tránh dị nguyên; kháng histamin H1, corticoid xịt mũi; rửa mũi; miễn dịch liệu pháp khi có chỉ định.",
      "treatment": "Tránh dị nguyên; kháng histamin H1, corticoid xịt mũi; rửa mũi; miễn dịch liệu pháp khi có chỉ định.",
      "reference": "Quyết định 5643/QĐ-BYT ngày 31/12/2015 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị một số bệnh về Tai Mũi Họng"
    },
    {
      "id": "D047",
      "name": "Viêm tai giữa cấp",
      "scientificName": "Acute otitis media",
      "category": "Bệnh tai mũi họng",
      "severity": "Nhẹ đến trung bình; biến chứng viêm xương chũm",
      "color": "#f59e0b",
      "description": "Viêm cấp tai giữa, thường ở trẻ em sau viêm mũi họng: đau tai, sốt, quấy khóc, màng nhĩ đỏ phồng hoặc chảy mủ tai.",
      "warningSigns": "Sưng đau sau tai, liệt mặt, đau đầu, cứng gáy.",
      "recommendation": "Giảm đau hạ sốt; kháng sinh (Amoxicillin) theo chỉ định; theo dõi biến chứng.",
      "treatment": "Giảm đau hạ sốt; kháng sinh (Amoxicillin) theo chỉ định; theo dõi biến chứng.",
      "reference": "Quyết định 5643/QĐ-BYT ngày 31/12/2015 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị một số bệnh về Tai Mũi Họng"
    },
    {
      "id": "D048",
      "name": "Viêm tai ngoài",
      "scientificName": "Otitis externa",
      "category": "Bệnh tai mũi họng",
      "severity": "Nhẹ",
      "color": "#10b981",
      "description": "Viêm da ống tai ngoài do vi khuẩn/nấm, hay gặp sau bơi lội, ngoáy tai: đau tai tăng khi kéo vành tai hoặc ấn bình tai, ống tai sưng nề, ngứa.",
      "warningSigns": "Người đái tháo đường có đau tai dữ dội, sốt (viêm tai ngoài ác tính).",
      "recommendation": "Vệ sinh ống tai, thuốc nhỏ tai kháng sinh ± corticoid theo chỉ định; giữ tai khô.",
      "treatment": "Vệ sinh ống tai, thuốc nhỏ tai kháng sinh ± corticoid theo chỉ định; giữ tai khô.",
      "reference": "Quyết định 5643/QĐ-BYT ngày 31/12/2015 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị một số bệnh về Tai Mũi Họng"
    },
    {
      "id": "D049",
      "name": "Viêm thanh quản cấp",
      "scientificName": "Acute laryngitis",
      "category": "Bệnh tai mũi họng",
      "severity": "Nhẹ ở người lớn; trẻ nhỏ có thể khó thở thanh quản",
      "color": "#10b981",
      "description": "Viêm cấp niêm mạc thanh quản do vi rút, dùng giọng quá mức: khàn tiếng, ho khan, rát họng; ở trẻ nhỏ có thể ho ông ổng, thở rít (croup).",
      "warningSigns": "Thở rít khi nằm yên, rút lõm lồng ngực, tím tái (trẻ em).",
      "recommendation": "Nghỉ giọng, uống ấm, xông hơi; trẻ có thở rít cần đến cơ sở y tế (corticoid theo chỉ định).",
      "treatment": "Nghỉ giọng, uống ấm, xông hơi; trẻ có thở rít cần đến cơ sở y tế (corticoid theo chỉ định).",
      "reference": "Quyết định 5643/QĐ-BYT ngày 31/12/2015 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị một số bệnh về Tai Mũi Họng"
    },
    {
      "id": "D050",
      "name": "Tăng huyết áp",
      "scientificName": "Hypertension",
      "category": "Bệnh tim mạch mạn tính",
      "severity": "Mạn tính; biến chứng đột quỵ, nhồi máu cơ tim, suy tim, suy thận",
      "color": "#f59e0b",
      "description": "Huyết áp tâm thu ≥ 140 mmHg và/hoặc tâm trương ≥ 90 mmHg qua nhiều lần đo đúng quy trình; thường không triệu chứng, có thể đau đầu, chóng mặt.",
      "warningSigns": "Huyết áp ≥ 180/120 mmHg kèm đau đầu dữ dội, đau ngực, khó thở, yếu liệt, nhìn mờ (tăng huyết áp cấp cứu).",
      "recommendation": "Thay đổi lối sống (giảm muối, giảm cân, tập luyện, bỏ thuốc lá, hạn chế rượu); thuốc hạ áp theo hướng dẫn; theo dõi huyết áp tại nhà.",
      "treatment": "Thay đổi lối sống (giảm muối, giảm cân, tập luyện, bỏ thuốc lá, hạn chế rượu); thuốc hạ áp theo hướng dẫn; theo dõi huyết áp tại nhà.",
      "reference": "Quyết định 3192/QĐ-BYT ngày 31/08/2010 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị tăng huyết áp"
    },
    {
      "id": "D051",
      "name": "Hội chứng mạch vành cấp (nhồi máu cơ tim)",
      "scientificName": "Acute coronary syndrome",
      "category": "Bệnh tim mạch cấp cứu",
      "severity": "Cấp cứu, tử vong cao nếu chậm tái thông mạch vành",
      "color": "#ef4444",
      "description": "Thiếu máu cơ tim cấp do tắc nghẽn động mạch vành: đau thắt ngực kiểu mạch vành (đè ép sau xương ức, lan tay trái, hàm) > 20 phút, vã mồ hôi; biến đổi điện tim, tăng troponin.",
      "warningSigns": "Đau ngực kéo dài không đỡ khi nghỉ, khó thở, ngất, tụt huyết áp, loạn nhịp.",
      "recommendation": "Gọi cấp cứu 115; Aspirin nhai theo chỉ định; vận chuyển tới cơ sở có can thiệp mạch vành; tái thông mạch vành sớm.",
      "treatment": "Gọi cấp cứu 115; Aspirin nhai theo chỉ định; vận chuyển tới cơ sở có can thiệp mạch vành; tái thông mạch vành sớm.",
      "reference": "Quyết định 2187/QĐ-BYT ngày 03/06/2019 của Bộ Y tế - Hướng dẫn chẩn đoán và xử trí hội chứng mạch vành cấp"
    },
    {
      "id": "D052",
      "name": "Suy tim mạn",
      "scientificName": "Chronic heart failure",
      "category": "Bệnh tim mạch mạn tính",
      "severity": "Mạn tính, tiến triển; đợt mất bù có thể đe dọa tính mạng",
      "color": "#f59e0b",
      "description": "Hội chứng lâm sàng do bất thường cấu trúc/chức năng tim: khó thở khi gắng sức, khó thở khi nằm, phù chân, mệt mỏi; kèm tăng NT-proBNP và bất thường siêu âm tim.",
      "warningSigns": "Khó thở khi nghỉ, khó thở kịch phát về đêm, ho bọt hồng, tăng cân nhanh > 2 kg/3 ngày.",
      "recommendation": "Hạn chế muối, nước; thuốc nền tảng (ức chế men chuyển/ARNI, chẹn beta, kháng aldosteron, ức chế SGLT2) và lợi tiểu theo chỉ định; theo dõi cân nặng hằng ngày.",
      "treatment": "Hạn chế muối, nước; thuốc nền tảng (ức chế men chuyển/ARNI, chẹn beta, kháng aldosteron, ức chế SGLT2) và lợi tiểu theo chỉ định; theo dõi cân nặng hằng ngày.",
      "reference": "Quyết định 1762/QĐ-BYT ngày 17/04/2020 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị suy tim mạn tính"
    },
    {
      "id": "D053",
      "name": "Rung nhĩ",
      "scientificName": "Atrial fibrillation",
      "category": "Rối loạn nhịp tim",
      "severity": "Trung bình; nguy cơ đột quỵ do huyết khối",
      "color": "#f59e0b",
      "description": "Rối loạn nhịp nhanh trên thất phổ biến nhất: hồi hộp, đánh trống ngực, mạch không đều hoàn toàn; điện tim mất sóng P, khoảng RR không đều.",
      "warningSigns": "Yếu liệt, nói khó (đột quỵ), đau ngực, khó thở, ngất.",
      "recommendation": "Đánh giá nguy cơ đột quỵ (CHA2DS2-VA) để dùng thuốc chống đông; kiểm soát tần số hoặc nhịp tim theo chỉ định.",
      "treatment": "Đánh giá nguy cơ đột quỵ (CHA2DS2-VA) để dùng thuốc chống đông; kiểm soát tần số hoặc nhịp tim theo chỉ định.",
      "reference": "ESC 2024 Guidelines for the management of atrial fibrillation (Eur Heart J 2024;45:3314-3414)"
    },
    {
      "id": "D054",
      "name": "Đột quỵ não",
      "scientificName": "Stroke",
      "category": "Bệnh lý mạch máu não cấp tính",
      "severity": "Cấp cứu, tử vong và tàn phế cao; 'thời gian là não'",
      "color": "#ef4444",
      "description": "Thiếu hụt thần kinh khu trú xảy ra đột ngột do nhồi máu não hoặc xuất huyết não: méo miệng, yếu liệt nửa người, nói khó (FAST); xác định bằng CT/MRI sọ não.",
      "warningSigns": "Mọi dấu hiệu FAST cần gọi cấp cứu 115 ngay, ghi nhận thời điểm khởi phát.",
      "recommendation": "Cấp cứu: chuyển tới trung tâm đột quỵ; tiêu sợi huyết (trong 4,5 giờ) hoặc lấy huyết khối theo chỉ định với nhồi máu não; kiểm soát huyết áp, đường huyết.",
      "treatment": "Cấp cứu: chuyển tới trung tâm đột quỵ; tiêu sợi huyết (trong 4,5 giờ) hoặc lấy huyết khối theo chỉ định với nhồi máu não; kiểm soát huyết áp, đường huyết.",
      "reference": "Quyết định 5331/QĐ-BYT ngày 23/12/2020 của Bộ Y tế - Hướng dẫn chẩn đoán và xử trí đột quỵ não"
    },
    {
      "id": "D055",
      "name": "Cơn thiếu máu não thoáng qua (TIA)",
      "scientificName": "Transient ischemic attack",
      "category": "Bệnh lý mạch máu não",
      "severity": "Cảnh báo nguy cơ đột quỵ cao trong 48 giờ - 7 ngày",
      "color": "#10b981",
      "description": "Đợt rối loạn chức năng thần kinh khu trú do thiếu máu não, hồi phục hoàn toàn (thường < 1 giờ), không có nhồi máu trên hình ảnh học.",
      "warningSigns": "Triệu chứng tái diễn nhiều lần hoặc kéo dài - cần xử trí như đột quỵ.",
      "recommendation": "Đánh giá khẩn (thang điểm ABCD2), chụp hình ảnh mạch máu, thuốc chống kết tập tiểu cầu, kiểm soát yếu tố nguy cơ.",
      "treatment": "Đánh giá khẩn (thang điểm ABCD2), chụp hình ảnh mạch máu, thuốc chống kết tập tiểu cầu, kiểm soát yếu tố nguy cơ.",
      "reference": "Quyết định 5331/QĐ-BYT ngày 23/12/2020 của Bộ Y tế - Hướng dẫn chẩn đoán và xử trí đột quỵ não"
    },
    {
      "id": "D056",
      "name": "Huyết khối tĩnh mạch sâu chi dưới",
      "scientificName": "Deep vein thrombosis",
      "category": "Bệnh mạch máu",
      "severity": "Trung bình; nguy cơ thuyên tắc phổi",
      "color": "#f59e0b",
      "description": "Cục máu đông trong tĩnh mạch sâu chi dưới: sưng, đau, nóng, đỏ một bên chân, có yếu tố nguy cơ (bất động, phẫu thuật, ung thư, thai kỳ); đánh giá bằng thang điểm Wells, siêu âm Doppler.",
      "warningSigns": "Khó thở đột ngột, đau ngực, ho ra máu (thuyên tắc phổi).",
      "recommendation": "Thuốc chống đông theo chỉ định; vận động sớm; tất áp lực.",
      "treatment": "Thuốc chống đông theo chỉ định; vận động sớm; tất áp lực.",
      "reference": "NICE Guideline NG158 (2020) - Venous thromboembolic diseases: diagnosis, management and thrombophilia testing (thang điểm Wells)"
    },
    {
      "id": "D057",
      "name": "Bệnh động mạch chi dưới",
      "scientificName": "Peripheral artery disease",
      "category": "Bệnh mạch máu",
      "severity": "Mạn tính; thiếu máu chi trầm trọng có nguy cơ cắt cụt",
      "color": "#f59e0b",
      "description": "Hẹp tắc động mạch chi dưới do xơ vữa: đau cách hồi (đau bắp chân khi đi, đỡ khi nghỉ), mạch chi yếu/mất, chỉ số ABI ≤ 0,9.",
      "warningSigns": "Đau khi nghỉ, loét hoặc hoại tử ngón chân, chân lạnh tím đột ngột (tắc mạch cấp).",
      "recommendation": "Bỏ thuốc lá, tập đi bộ; thuốc chống kết tập tiểu cầu, statin; can thiệp tái thông mạch khi có chỉ định.",
      "treatment": "Bỏ thuốc lá, tập đi bộ; thuốc chống kết tập tiểu cầu, statin; can thiệp tái thông mạch khi có chỉ định.",
      "reference": "Quyết định 2475/QĐ-BYT ngày 09/09/2022 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị bệnh động mạch chi dưới"
    },
    {
      "id": "D058",
      "name": "Viêm màng ngoài tim cấp",
      "scientificName": "Acute pericarditis",
      "category": "Bệnh tim mạch",
      "severity": "Thường lành tính; nguy cơ ép tim",
      "color": "#10b981",
      "description": "Viêm màng ngoài tim: đau ngực kiểu màng ngoài tim (đau nhói, tăng khi hít sâu/nằm ngửa, giảm khi ngồi cúi ra trước), tiếng cọ màng ngoài tim, ST chênh lên lan tỏa, tràn dịch màng ngoài tim (cần ≥ 2/4 tiêu chuẩn).",
      "warningSigns": "Khó thở, tụt huyết áp, tĩnh mạch cổ nổi, mạch nghịch (ép tim).",
      "recommendation": "Thuốc chống viêm không steroid (NSAID) + Colchicin theo chỉ định; hạn chế vận động; điều trị nguyên nhân.",
      "treatment": "Thuốc chống viêm không steroid (NSAID) + Colchicin theo chỉ định; hạn chế vận động; điều trị nguyên nhân.",
      "reference": "ESC 2015 Guidelines for the diagnosis and management of pericardial diseases (Eur Heart J 2015;36:2921-2964)"
    },
    {
      "id": "D059",
      "name": "Phản vệ / Sốc phản vệ",
      "scientificName": "Anaphylaxis",
      "category": "Cấp cứu dị ứng",
      "severity": "Cấp cứu, có thể tử vong trong vài phút",
      "color": "#ef4444",
      "description": "Phản ứng dị ứng toàn thân cấp tính sau tiếp xúc dị nguyên (thuốc, thức ăn, côn trùng đốt): mày đay, phù mạch, khó thở, khò khè, tụt huyết áp, đau bụng, nôn.",
      "warningSigns": "Khó thở, thở rít, tụt huyết áp, mất ý thức.",
      "recommendation": "Ngừng ngay tiếp xúc dị nguyên; tiêm bắp Adrenalin theo phác đồ; đặt nằm, thở oxy, truyền dịch; theo dõi tối thiểu 24 giờ.",
      "treatment": "Ngừng ngay tiếp xúc dị nguyên; tiêm bắp Adrenalin theo phác đồ; đặt nằm, thở oxy, truyền dịch; theo dõi tối thiểu 24 giờ.",
      "reference": "Thông tư 51/2017/TT-BYT ngày 29/12/2017 của Bộ Y tế - Hướng dẫn phòng, chẩn đoán và xử trí phản vệ"
    },
    {
      "id": "D060",
      "name": "Viêm ruột thừa cấp",
      "scientificName": "Acute appendicitis",
      "category": "Cấp cứu ngoại khoa tiêu hóa",
      "severity": "Cấp cứu ngoại khoa; nguy cơ vỡ, viêm phúc mạc",
      "color": "#ef4444",
      "description": "Viêm cấp ruột thừa: đau bụng quanh rốn rồi khu trú hố chậu phải, chán ăn, buồn nôn, sốt nhẹ, ấn đau điểm McBurney, phản ứng thành bụng; bạch cầu tăng (thang điểm Alvarado).",
      "warningSigns": "Đau lan khắp bụng, bụng cứng, sốt cao (viêm phúc mạc).",
      "recommendation": "Nhịn ăn, đến cơ sở ngoại khoa ngay; phẫu thuật cắt ruột thừa; không tự dùng thuốc giảm đau che lấp triệu chứng.",
      "treatment": "Nhịn ăn, đến cơ sở ngoại khoa ngay; phẫu thuật cắt ruột thừa; không tự dùng thuốc giảm đau che lấp triệu chứng.",
      "reference": "WSES Jerusalem Guidelines 2020 - Diagnosis and treatment of acute appendicitis (World J Emerg Surg 2020;15:27), thang điểm Alvarado"
    },
    {
      "id": "D061",
      "name": "Loét dạ dày - tá tràng",
      "scientificName": "Peptic ulcer disease",
      "category": "Bệnh tiêu hóa",
      "severity": "Trung bình; biến chứng xuất huyết, thủng, hẹp môn vị",
      "color": "#f59e0b",
      "description": "Tổn thương loét niêm mạc dạ dày/tá tràng liên quan H. pylori, NSAID: đau thượng vị có chu kỳ, liên quan bữa ăn (đau khi đói ở loét tá tràng), ợ hơi, ợ chua.",
      "warningSigns": "Nôn ra máu, đi ngoài phân đen, đau bụng dữ dội đột ngột, bụng cứng như gỗ (thủng).",
      "recommendation": "Thuốc ức chế bơm proton; tiệt trừ H. pylori theo phác đồ; ngừng NSAID; nội soi khi có dấu hiệu báo động.",
      "treatment": "Thuốc ức chế bơm proton; tiệt trừ H. pylori theo phác đồ; ngừng NSAID; nội soi khi có dấu hiệu báo động.",
      "reference": "ACG Clinical Guideline: Treatment of Helicobacter pylori Infection (2017) & ACG/CAG Dyspepsia Guideline (2017)"
    },
    {
      "id": "D062",
      "name": "Bệnh trào ngược dạ dày - thực quản",
      "scientificName": "Gastroesophageal reflux disease",
      "category": "Bệnh tiêu hóa",
      "severity": "Nhẹ đến trung bình; biến chứng viêm thực quản, Barrett",
      "color": "#f59e0b",
      "description": "Trào ngược dịch dạ dày lên thực quản gây triệu chứng: nóng rát sau xương ức, ợ chua, trớ, tăng khi nằm hoặc sau ăn no; có thể ho mạn, khàn tiếng.",
      "warningSigns": "Nuốt khó, nuốt đau, sụt cân, nôn ra máu, thiếu máu (cần nội soi).",
      "recommendation": "Thay đổi lối sống (giảm cân, không ăn sát giờ ngủ, nâng đầu giường); thuốc ức chế bơm proton theo chỉ định.",
      "treatment": "Thay đổi lối sống (giảm cân, không ăn sát giờ ngủ, nâng đầu giường); thuốc ức chế bơm proton theo chỉ định.",
      "reference": "ACG Clinical Guideline for the Diagnosis and Management of Gastroesophageal Reflux Disease (Am J Gastroenterol 2022)"
    },
    {
      "id": "D063",
      "name": "Xuất huyết tiêu hóa trên",
      "scientificName": "Upper gastrointestinal bleeding",
      "category": "Cấp cứu tiêu hóa",
      "severity": "Cấp cứu; đánh giá nguy cơ bằng thang điểm Glasgow-Blatchford",
      "color": "#ef4444",
      "description": "Chảy máu từ thực quản, dạ dày, tá tràng: nôn ra máu, đi ngoài phân đen như bã cà phê; nguyên nhân thường gặp: loét dạ dày tá tràng, giãn vỡ tĩnh mạch thực quản.",
      "warningSigns": "Choáng váng, ngất, da xanh, mạch nhanh, tụt huyết áp.",
      "recommendation": "Cấp cứu: nhịn ăn, bù dịch/truyền máu, thuốc ức chế bơm proton tĩnh mạch, nội soi cầm máu trong 24 giờ.",
      "treatment": "Cấp cứu: nhịn ăn, bù dịch/truyền máu, thuốc ức chế bơm proton tĩnh mạch, nội soi cầm máu trong 24 giờ.",
      "reference": "ACG Clinical Guideline: Upper Gastrointestinal and Ulcer Bleeding (Am J Gastroenterol 2021), thang điểm Glasgow-Blatchford"
    },
    {
      "id": "D064",
      "name": "Viêm tụy cấp",
      "scientificName": "Acute pancreatitis",
      "category": "Cấp cứu tiêu hóa",
      "severity": "Nhẹ đến rất nặng (hoại tử tụy, suy đa tạng)",
      "color": "#ef4444",
      "description": "Chẩn đoán khi có ≥ 2/3 tiêu chuẩn Atlanta: đau bụng thượng vị cấp lan ra sau lưng; amylase/lipase máu ≥ 3 lần giới hạn trên; hình ảnh viêm tụy trên CT/siêu âm. Nguyên nhân hay gặp: rượu, sỏi mật, tăng triglycerid.",
      "warningSigns": "Tụt huyết áp, khó thở, tiểu ít, bụng chướng căng, sốt cao.",
      "recommendation": "Nhập viện: nhịn ăn ban đầu, bù dịch tích cực, giảm đau; điều trị nguyên nhân; theo dõi suy tạng.",
      "treatment": "Nhập viện: nhịn ăn ban đầu, bù dịch tích cực, giảm đau; điều trị nguyên nhân; theo dõi suy tạng.",
      "reference": "Phân loại Atlanta sửa đổi 2012 - Classification of acute pancreatitis (Gut 2013;62:102-111)"
    },
    {
      "id": "D065",
      "name": "Viêm túi mật cấp",
      "scientificName": "Acute cholecystitis",
      "category": "Bệnh gan mật",
      "severity": "Trung bình đến nặng (hoại tử, thủng túi mật)",
      "color": "#f97316",
      "description": "Viêm cấp túi mật, thường do sỏi: đau hạ sườn phải, dấu hiệu Murphy dương tính, sốt, bạch cầu tăng; siêu âm thấy túi mật to, thành dày, có sỏi (Tokyo 2018).",
      "warningSigns": "Sốt cao rét run, vàng da, lú lẫn, tụt huyết áp.",
      "recommendation": "Nhập viện: nhịn ăn, bù dịch, kháng sinh, giảm đau; cắt túi mật nội soi sớm theo chỉ định.",
      "treatment": "Nhập viện: nhịn ăn, bù dịch, kháng sinh, giảm đau; cắt túi mật nội soi sớm theo chỉ định.",
      "reference": "Tokyo Guidelines 2018 (TG18) - Diagnostic criteria and severity grading of acute cholecystitis and acute cholangitis (J Hepatobiliary Pancreat Sci 2018)"
    },
    {
      "id": "D066",
      "name": "Viêm đường mật cấp",
      "scientificName": "Acute cholangitis",
      "category": "Bệnh gan mật",
      "severity": "Nặng; có thể sốc nhiễm khuẩn đường mật",
      "color": "#f97316",
      "description": "Nhiễm khuẩn đường mật do tắc nghẽn (sỏi, giun, u): tam chứng Charcot gồm đau hạ sườn phải, sốt rét run, vàng da; siêu âm thấy giãn đường mật.",
      "warningSigns": "Lú lẫn, tụt huyết áp (ngũ chứng Reynolds).",
      "recommendation": "Kháng sinh tĩnh mạch, bù dịch; dẫn lưu/giải áp đường mật (ERCP) khẩn cấp theo mức độ.",
      "treatment": "Kháng sinh tĩnh mạch, bù dịch; dẫn lưu/giải áp đường mật (ERCP) khẩn cấp theo mức độ.",
      "reference": "Tokyo Guidelines 2018 (TG18) - Diagnostic criteria and severity grading of acute cholecystitis and acute cholangitis (J Hepatobiliary Pancreat Sci 2018)"
    },
    {
      "id": "D067",
      "name": "Xơ gan",
      "scientificName": "Liver cirrhosis",
      "category": "Bệnh gan mạn tính",
      "severity": "Mạn tính; mất bù gây cổ trướng, xuất huyết tiêu hóa, hôn mê gan",
      "color": "#f59e0b",
      "description": "Giai đoạn cuối của bệnh gan mạn (rượu, viêm gan B, C, gan nhiễm mỡ): hội chứng suy tế bào gan (vàng da, sao mạch, bàn tay son) và tăng áp lực tĩnh mạch cửa (cổ trướng, lách to, tuần hoàn bàng hệ).",
      "warningSigns": "Nôn ra máu, đi ngoài phân đen, lú lẫn, sốt kèm đau bụng (viêm phúc mạc tự phát).",
      "recommendation": "Điều trị nguyên nhân (cai rượu, thuốc kháng vi rút); ăn nhạt khi cổ trướng, lợi tiểu theo chỉ định; dự phòng xuất huyết do giãn tĩnh mạch thực quản.",
      "treatment": "Điều trị nguyên nhân (cai rượu, thuốc kháng vi rút); ăn nhạt khi cổ trướng, lợi tiểu theo chỉ định; dự phòng xuất huyết do giãn tĩnh mạch thực quản.",
      "reference": "EASL Clinical Practice Guidelines for the management of patients with decompensated cirrhosis (J Hepatol 2018;69:406-460)"
    },
    {
      "id": "D068",
      "name": "Hội chứng ruột kích thích",
      "scientificName": "Irritable bowel syndrome",
      "category": "Rối loạn tiêu hóa chức năng",
      "severity": "Lành tính, mạn tính, ảnh hưởng chất lượng cuộc sống",
      "color": "#f59e0b",
      "description": "Theo Rome IV: đau bụng tái diễn trung bình ≥ 1 ngày/tuần trong 3 tháng gần đây, liên quan ≥ 2: đi đại tiện, thay đổi số lần đi, thay đổi hình dạng phân; không có dấu hiệu báo động.",
      "warningSigns": "Sụt cân, đi ngoài ra máu, thiếu máu, khởi phát sau 50 tuổi, tiền sử gia đình ung thư đại tràng (cần nội soi).",
      "recommendation": "Chế độ ăn (giảm FODMAP), quản lý stress; thuốc chống co thắt, điều chỉnh táo bón/tiêu chảy theo triệu chứng.",
      "treatment": "Chế độ ăn (giảm FODMAP), quản lý stress; thuốc chống co thắt, điều chỉnh táo bón/tiêu chảy theo triệu chứng.",
      "reference": "Tiêu chuẩn Rome IV - Functional Gastrointestinal Disorders (Gastroenterology 2016;150:1393-1407)"
    },
    {
      "id": "D069",
      "name": "Tiêu chảy cấp ở trẻ em",
      "scientificName": "Acute diarrhea in children",
      "category": "Bệnh tiêu hóa trẻ em",
      "severity": "Nhẹ đến nặng tùy mức độ mất nước",
      "color": "#f97316",
      "description": "Đi ngoài phân lỏng ≥ 3 lần/ngày, kéo dài < 14 ngày; nguyên nhân thường do Rotavirus, vi khuẩn; đánh giá mức độ mất nước theo IMCI.",
      "warningSigns": "Li bì, mắt trũng, không uống được, véo da mất rất chậm, đi ngoài phân máu.",
      "recommendation": "Bù nước bằng Oresol (giảm áp lực thẩm thấu), bổ sung kẽm, tiếp tục cho ăn/bú; truyền dịch khi mất nước nặng.",
      "treatment": "Bù nước bằng Oresol (giảm áp lực thẩm thấu), bổ sung kẽm, tiếp tục cho ăn/bú; truyền dịch khi mất nước nặng.",
      "reference": "Quyết định 3312/QĐ-BYT ngày 07/08/2015 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị một số bệnh thường gặp ở trẻ em"
    },
    {
      "id": "D070",
      "name": "Đái tháo đường típ 2",
      "scientificName": "Type 2 diabetes mellitus",
      "category": "Bệnh nội tiết - chuyển hóa mạn tính",
      "severity": "Mạn tính; biến chứng tim mạch, thận, mắt, thần kinh, bàn chân",
      "color": "#f59e0b",
      "description": "Rối loạn chuyển hóa do kháng insulin và suy giảm tiết insulin. Chẩn đoán khi: glucose huyết tương lúc đói ≥ 7,0 mmol/L, hoặc glucose 2 giờ sau nghiệm pháp dung nạp ≥ 11,1 mmol/L, hoặc HbA1c ≥ 6,5%, hoặc glucose bất kỳ ≥ 11,1 mmol/L kèm triệu chứng tăng đường huyết.",
      "warningSigns": "Khát nhiều, tiểu nhiều, lơ mơ, thở nhanh sâu, hơi thở mùi trái cây (tăng áp lực thẩm thấu, nhiễm toan ceton); vết loét bàn chân lâu lành.",
      "recommendation": "Thay đổi lối sống (dinh dưỡng, vận động, giảm cân); Metformin và các thuốc hạ đường huyết khác theo hướng dẫn; kiểm soát huyết áp, lipid máu; khám biến chứng định kỳ.",
      "treatment": "Thay đổi lối sống (dinh dưỡng, vận động, giảm cân); Metformin và các thuốc hạ đường huyết khác theo hướng dẫn; kiểm soát huyết áp, lipid máu; khám biến chứng định kỳ.",
      "reference": "Quyết định 5481/QĐ-BYT ngày 30/12/2020 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị đái tháo đường típ 2"
    },
    {
      "id": "D071",
      "name": "Nhiễm toan ceton do đái tháo đường",
      "scientificName": "Diabetic ketoacidosis",
      "category": "Cấp cứu nội tiết",
      "severity": "Cấp cứu, có thể tử vong",
      "color": "#ef4444",
      "description": "Biến chứng cấp do thiếu insulin: đường huyết > 13,9 mmol/L, ceton máu/niệu dương tính, toan chuyển hóa (pH < 7,3 hoặc HCO3- < 18 mmol/L); biểu hiện khát, tiểu nhiều, nôn, đau bụng, thở nhanh sâu (Kussmaul), hơi thở mùi ceton.",
      "warningSigns": "Lơ mơ, hôn mê, tụt huyết áp, mất nước nặng.",
      "recommendation": "Cấp cứu: bù dịch, insulin truyền tĩnh mạch, bù kali, tìm và điều trị yếu tố khởi phát (nhiễm trùng, bỏ insulin).",
      "treatment": "Cấp cứu: bù dịch, insulin truyền tĩnh mạch, bù kali, tìm và điều trị yếu tố khởi phát (nhiễm trùng, bỏ insulin).",
      "reference": "American Diabetes Association - Standards of Care in Diabetes 2024 (Diabetes Care 2024;47 Suppl 1)"
    },
    {
      "id": "D072",
      "name": "Hạ đường huyết",
      "scientificName": "Hypoglycemia",
      "category": "Cấp cứu nội tiết",
      "severity": "Cấp cứu; hạ đường huyết nặng gây co giật, hôn mê",
      "color": "#ef4444",
      "description": "Glucose máu < 3,9 mmol/L (70 mg/dL) kèm triệu chứng (tam chứng Whipple): run tay, vã mồ hôi, hồi hộp, đói cồn cào, lú lẫn; triệu chứng hết khi bù glucose. Hay gặp ở người dùng insulin, sulfonylurea.",
      "warningSigns": "Lú lẫn, co giật, hôn mê.",
      "recommendation": "Tỉnh: uống 15-20 g đường nhanh, kiểm tra lại sau 15 phút; hôn mê: tiêm glucose ưu trương tĩnh mạch hoặc glucagon; điều chỉnh thuốc.",
      "treatment": "Tỉnh: uống 15-20 g đường nhanh, kiểm tra lại sau 15 phút; hôn mê: tiêm glucose ưu trương tĩnh mạch hoặc glucagon; điều chỉnh thuốc.",
      "reference": "American Diabetes Association - Standards of Care in Diabetes 2024 (Diabetes Care 2024;47 Suppl 1)"
    },
    {
      "id": "D073",
      "name": "Bệnh Basedow (cường giáp)",
      "scientificName": "Graves' disease",
      "category": "Bệnh nội tiết",
      "severity": "Trung bình; cơn bão giáp nguy hiểm",
      "color": "#f97316",
      "description": "Bệnh tự miễn gây cường chức năng tuyến giáp: hội chứng nhiễm độc giáp (hồi hộp, run tay, sụt cân, sợ nóng, ra mồ hôi), bướu giáp lan tỏa, lồi mắt; TSH giảm, FT4 tăng, TRAb dương tính.",
      "warningSigns": "Sốt cao, nhịp tim rất nhanh, kích động, nôn, tiêu chảy (cơn bão giáp).",
      "recommendation": "Thuốc kháng giáp tổng hợp, chẹn beta theo chỉ định; iod phóng xạ hoặc phẫu thuật khi có chỉ định.",
      "treatment": "Thuốc kháng giáp tổng hợp, chẹn beta theo chỉ định; iod phóng xạ hoặc phẫu thuật khi có chỉ định.",
      "reference": "Quyết định 3879/QĐ-BYT ngày 30/09/2014 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị các bệnh nội tiết - chuyển hóa"
    },
    {
      "id": "D074",
      "name": "Suy giáp",
      "scientificName": "Hypothyroidism",
      "category": "Bệnh nội tiết",
      "severity": "Nhẹ đến trung bình; hôn mê do suy giáp rất nặng",
      "color": "#ef4444",
      "description": "Giảm hormon tuyến giáp: mệt mỏi, sợ lạnh, tăng cân, táo bón, da khô, phù niêm, nói chậm; TSH tăng, FT4 giảm (suy giáp nguyên phát).",
      "warningSigns": "Hạ thân nhiệt, lơ mơ, nhịp chậm (hôn mê phù niêm).",
      "recommendation": "Levothyroxin liều tăng dần theo chỉ định; theo dõi TSH định kỳ.",
      "treatment": "Levothyroxin liều tăng dần theo chỉ định; theo dõi TSH định kỳ.",
      "reference": "Quyết định 3879/QĐ-BYT ngày 30/09/2014 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị các bệnh nội tiết - chuyển hóa"
    },
    {
      "id": "D075",
      "name": "Hội chứng Cushing",
      "scientificName": "Cushing's syndrome",
      "category": "Bệnh nội tiết",
      "severity": "Trung bình đến nặng (tăng huyết áp, đái tháo đường, loãng xương, nhiễm trùng)",
      "color": "#f97316",
      "description": "Cường cortisol kéo dài (thường do dùng corticoid kéo dài): mặt tròn đỏ, béo trung tâm, gù trâu, rạn da đỏ tím, yếu cơ gốc chi; xác định bằng cortisol nước bọt nửa đêm, cortisol niệu 24 giờ hoặc test ức chế dexamethason.",
      "warningSigns": "Không tự ngừng corticoid đột ngột (nguy cơ suy thượng thận cấp).",
      "recommendation": "Giảm liều corticoid từ từ theo chỉ định nếu do thuốc; điều trị nguyên nhân (phẫu thuật u tuyến yên/thượng thận).",
      "treatment": "Giảm liều corticoid từ từ theo chỉ định nếu do thuốc; điều trị nguyên nhân (phẫu thuật u tuyến yên/thượng thận).",
      "reference": "Endocrine Society Clinical Practice Guideline - The Diagnosis of Cushing's Syndrome (JCEM 2008;93:1526-1540)"
    },
    {
      "id": "D076",
      "name": "Suy thượng thận",
      "scientificName": "Adrenal insufficiency",
      "category": "Bệnh nội tiết",
      "severity": "Trung bình; cơn suy thượng thận cấp là cấp cứu",
      "color": "#ef4444",
      "description": "Thiếu hụt cortisol: mệt mỏi, chán ăn, sụt cân, sạm da niêm mạc (nguyên phát), huyết áp thấp, hạ natri; hay gặp sau ngừng corticoid đột ngột; cortisol máu 8 giờ sáng thấp.",
      "warningSigns": "Tụt huyết áp, nôn, đau bụng, lú lẫn (cơn suy thượng thận cấp).",
      "recommendation": "Bù hydrocortison theo chỉ định; tăng liều khi ốm, phẫu thuật; mang thẻ cảnh báo.",
      "treatment": "Bù hydrocortison theo chỉ định; tăng liều khi ốm, phẫu thuật; mang thẻ cảnh báo.",
      "reference": "Endocrine Society Clinical Practice Guideline - Diagnosis and Treatment of Primary Adrenal Insufficiency (JCEM 2016;101:364-389)"
    },
    {
      "id": "D077",
      "name": "Bệnh gút (Gout)",
      "scientificName": "Gout",
      "category": "Bệnh khớp do rối loạn chuyển hóa",
      "severity": "Nhẹ đến trung bình; gút mạn gây hạt tophi, biến dạng khớp, sỏi thận",
      "color": "#f59e0b",
      "description": "Viêm khớp do lắng đọng tinh thể urat: cơn viêm khớp cấp sưng nóng đỏ đau dữ dội, khởi phát đột ngột về đêm, thường ở khớp bàn ngón chân cái; acid uric máu tăng; hạt tophi ở gút mạn.",
      "warningSigns": "Sốt cao, khớp sưng đỏ kèm rét run (cần loại trừ viêm khớp nhiễm khuẩn).",
      "recommendation": "Cơn cấp: Colchicin, NSAID hoặc corticoid theo chỉ định; hạ acid uric lâu dài (Allopurinol); hạn chế rượu bia, thịt đỏ, nội tạng.",
      "treatment": "Cơn cấp: Colchicin, NSAID hoặc corticoid theo chỉ định; hạ acid uric lâu dài (Allopurinol); hạn chế rượu bia, thịt đỏ, nội tạng.",
      "reference": "Quyết định 361/QĐ-BYT ngày 25/01/2014 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị các bệnh về cơ xương khớp"
    },
    {
      "id": "D078",
      "name": "Viêm khớp dạng thấp",
      "scientificName": "Rheumatoid arthritis",
      "category": "Bệnh khớp tự miễn mạn tính",
      "severity": "Mạn tính; dính, biến dạng khớp nếu không điều trị sớm",
      "color": "#f59e0b",
      "description": "Bệnh tự miễn gây viêm màng hoạt dịch: viêm nhiều khớp nhỏ nhỡ (cổ tay, bàn ngón, ngón gần) đối xứng, cứng khớp buổi sáng > 1 giờ, kéo dài > 6 tuần; RF/anti-CCP dương tính (tiêu chuẩn ACR/EULAR 2010).",
      "warningSigns": "Biến dạng khớp, khó thở (tổn thương phổi), sốt.",
      "recommendation": "Thuốc chống thấp khớp làm thay đổi bệnh (Methotrexat) sớm theo chỉ định; NSAID, corticoid ngắn hạn; vật lý trị liệu.",
      "treatment": "Thuốc chống thấp khớp làm thay đổi bệnh (Methotrexat) sớm theo chỉ định; NSAID, corticoid ngắn hạn; vật lý trị liệu.",
      "reference": "Quyết định 361/QĐ-BYT ngày 25/01/2014 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị các bệnh về cơ xương khớp"
    },
    {
      "id": "D079",
      "name": "Thoái hóa khớp gối",
      "scientificName": "Knee osteoarthritis",
      "category": "Bệnh khớp thoái hóa",
      "severity": "Mạn tính; ảnh hưởng vận động",
      "color": "#f59e0b",
      "description": "Tổn thương sụn khớp và xương dưới sụn: đau khớp gối kiểu cơ học (tăng khi vận động, giảm khi nghỉ), tiếng lục khục, cứng khớp buổi sáng < 30 phút, tuổi > 50; X-quang có gai xương (tiêu chuẩn ACR).",
      "warningSigns": "Sưng nóng đỏ khớp, sốt (cần loại trừ viêm khớp nhiễm khuẩn, gút).",
      "recommendation": "Giảm cân, tập luyện cơ tứ đầu đùi, vật lý trị liệu; giảm đau Paracetamol, NSAID tại chỗ/toàn thân theo chỉ định; tiêm nội khớp, thay khớp khi nặng.",
      "treatment": "Giảm cân, tập luyện cơ tứ đầu đùi, vật lý trị liệu; giảm đau Paracetamol, NSAID tại chỗ/toàn thân theo chỉ định; tiêm nội khớp, thay khớp khi nặng.",
      "reference": "Quyết định 361/QĐ-BYT ngày 25/01/2014 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị các bệnh về cơ xương khớp"
    },
    {
      "id": "D080",
      "name": "Loãng xương",
      "scientificName": "Osteoporosis",
      "category": "Bệnh xương chuyển hóa",
      "severity": "Mạn tính, thầm lặng; gãy xương gây tàn phế",
      "color": "#f59e0b",
      "description": "Giảm khối lượng và chất lượng xương làm tăng nguy cơ gãy xương; chẩn đoán khi T-score ≤ -2,5 (DXA) hoặc có gãy xương do chấn thương nhẹ (gãy cổ xương đùi, đốt sống).",
      "warningSigns": "Đau lưng cấp sau chấn thương nhẹ (xẹp đốt sống), gãy cổ xương đùi.",
      "recommendation": "Bổ sung canxi, vitamin D; vận động, phòng ngã; thuốc chống hủy xương (Bisphosphonat) theo chỉ định.",
      "treatment": "Bổ sung canxi, vitamin D; vận động, phòng ngã; thuốc chống hủy xương (Bisphosphonat) theo chỉ định.",
      "reference": "Quyết định 361/QĐ-BYT ngày 25/01/2014 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị các bệnh về cơ xương khớp"
    },
    {
      "id": "D081",
      "name": "Viêm cột sống dính khớp",
      "scientificName": "Ankylosing spondylitis",
      "category": "Bệnh khớp viêm mạn tính",
      "severity": "Mạn tính; dính cột sống, hạn chế vận động",
      "color": "#f59e0b",
      "description": "Bệnh viêm mạn tính khớp cùng chậu và cột sống, hay gặp ở nam trẻ: đau thắt lưng kiểu viêm > 3 tháng (đau đêm, cứng buổi sáng, đỡ khi vận động), viêm khớp cùng chậu trên X-quang/MRI, HLA-B27 dương tính (tiêu chuẩn ASAS).",
      "warningSigns": "Mắt đỏ đau (viêm màng bồ đào), hạn chế giãn nở lồng ngực.",
      "recommendation": "NSAID, tập luyện vận động cột sống; thuốc sinh học khi có chỉ định.",
      "treatment": "NSAID, tập luyện vận động cột sống; thuốc sinh học khi có chỉ định.",
      "reference": "Quyết định 361/QĐ-BYT ngày 25/01/2014 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị các bệnh về cơ xương khớp"
    },
    {
      "id": "D082",
      "name": "Lupus ban đỏ hệ thống",
      "scientificName": "Systemic lupus erythematosus",
      "category": "Bệnh tự miễn hệ thống",
      "severity": "Trung bình đến nặng (tổn thương thận, thần kinh, huyết học)",
      "color": "#f97316",
      "description": "Bệnh tự miễn đa cơ quan, hay gặp ở nữ trẻ: ban cánh bướm, nhạy cảm ánh sáng, loét miệng, viêm khớp, tổn thương thận, huyết học; ANA dương tính, anti-dsDNA đặc hiệu.",
      "warningSigns": "Phù, tiểu bọt (viêm thận lupus), co giật, sốt cao, xuất huyết.",
      "recommendation": "Hydroxychloroquin, corticoid, thuốc ức chế miễn dịch theo mức độ tổn thương; tránh nắng.",
      "treatment": "Hydroxychloroquin, corticoid, thuốc ức chế miễn dịch theo mức độ tổn thương; tránh nắng.",
      "reference": "Quyết định 361/QĐ-BYT ngày 25/01/2014 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị các bệnh về cơ xương khớp"
    },
    {
      "id": "D083",
      "name": "Đau thắt lưng do thoát vị đĩa đệm",
      "scientificName": "Lumbar disc herniation",
      "category": "Bệnh cột sống",
      "severity": "Nhẹ đến trung bình; nặng khi có hội chứng đuôi ngựa",
      "color": "#f97316",
      "description": "Nhân nhầy đĩa đệm thoát ra chèn ép rễ thần kinh: đau thắt lưng lan xuống mông, chân theo rễ L5/S1, tăng khi ho, rặn; dấu hiệu Lasègue dương tính, tê bì; MRI xác định.",
      "warningSigns": "Bí tiểu, rối loạn đại tiện, tê vùng tầng sinh môn, yếu chân tiến triển (hội chứng đuôi ngựa - cấp cứu).",
      "recommendation": "Nghỉ ngơi tương đối, giảm đau, giãn cơ, vật lý trị liệu; phẫu thuật khi có chỉ định.",
      "treatment": "Nghỉ ngơi tương đối, giảm đau, giãn cơ, vật lý trị liệu; phẫu thuật khi có chỉ định.",
      "reference": "Quyết định 361/QĐ-BYT ngày 25/01/2014 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị các bệnh về cơ xương khớp"
    },
    {
      "id": "D084",
      "name": "Viêm quanh khớp vai",
      "scientificName": "Periarthritis of the shoulder",
      "category": "Bệnh phần mềm quanh khớp",
      "severity": "Nhẹ đến trung bình",
      "color": "#f59e0b",
      "description": "Tổn thương phần mềm quanh khớp vai (gân, bao hoạt dịch, bao khớp): đau vai, tăng khi vận động, hạn chế dạng và xoay khớp vai; thể đông cứng hạn chế cả chủ động và thụ động.",
      "warningSigns": "Đau vai trái kèm đau ngực, khó thở (cần loại trừ bệnh tim).",
      "recommendation": "Giảm đau, NSAID, vật lý trị liệu và tập vận động khớp vai; tiêm corticoid tại chỗ theo chỉ định.",
      "treatment": "Giảm đau, NSAID, vật lý trị liệu và tập vận động khớp vai; tiêm corticoid tại chỗ theo chỉ định.",
      "reference": "Quyết định 361/QĐ-BYT ngày 25/01/2014 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị các bệnh về cơ xương khớp"
    },
    {
      "id": "D085",
      "name": "Bệnh ghẻ",
      "scientificName": "Scabies",
      "category": "Bệnh da do ký sinh trùng",
      "severity": "Nhẹ; dễ bội nhiễm, lây trong gia đình, tập thể",
      "color": "#10b981",
      "description": "Bệnh do cái ghẻ Sarcoptes scabiei: ngứa dữ dội về đêm, mụn nước, rãnh ghẻ ở kẽ ngón tay, cổ tay, nếp gấp, thắt lưng, sinh dục; nhiều người cùng sống bị ngứa.",
      "warningSigns": "Mụn mủ lan rộng, sốt (bội nhiễm); ghẻ vảy ở người suy giảm miễn dịch.",
      "recommendation": "Thuốc bôi diệt ghẻ (Permethrin 5%, DEP) toàn thân theo hướng dẫn; điều trị cả người sống cùng; giặt luộc quần áo, chăn màn.",
      "treatment": "Thuốc bôi diệt ghẻ (Permethrin 5%, DEP) toàn thân theo hướng dẫn; điều trị cả người sống cùng; giặt luộc quần áo, chăn màn.",
      "reference": "Quyết định 75/QĐ-BYT ngày 13/01/2015 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị các bệnh da liễu"
    },
    {
      "id": "D086",
      "name": "Chốc",
      "scientificName": "Impetigo",
      "category": "Bệnh da nhiễm khuẩn",
      "severity": "Nhẹ; có thể biến chứng viêm cầu thận cấp",
      "color": "#10b981",
      "description": "Nhiễm khuẩn nông ở da do tụ cầu, liên cầu, hay gặp ở trẻ em: bọng nước nông dễ vỡ để lại vảy tiết màu vàng mật ong, quanh mũi, miệng, chi.",
      "warningSigns": "Phù, tiểu ít, nước tiểu đỏ sau 1-3 tuần (viêm cầu thận cấp); sốt, lan rộng.",
      "recommendation": "Vệ sinh, làm sạch vảy; kháng sinh bôi (Mupirocin, Acid fusidic); kháng sinh uống khi lan rộng theo chỉ định.",
      "treatment": "Vệ sinh, làm sạch vảy; kháng sinh bôi (Mupirocin, Acid fusidic); kháng sinh uống khi lan rộng theo chỉ định.",
      "reference": "Quyết định 75/QĐ-BYT ngày 13/01/2015 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị các bệnh da liễu"
    },
    {
      "id": "D087",
      "name": "Mày đay",
      "scientificName": "Urticaria",
      "category": "Bệnh da dị ứng",
      "severity": "Thường nhẹ; nguy hiểm khi kèm phản vệ hoặc phù thanh quản",
      "color": "#f97316",
      "description": "Sẩn phù màu hồng hoặc đỏ, ngứa nhiều, xuất hiện và mất đi nhanh (mỗi sẩn tồn tại < 24 giờ), có thể kèm phù mạch; mày đay mạn khi kéo dài > 6 tuần.",
      "warningSigns": "Khó thở, khàn tiếng, phù môi lưỡi, choáng váng, tụt huyết áp (phản vệ).",
      "recommendation": "Tránh yếu tố khởi phát; kháng histamin H1 thế hệ 2; xử trí phản vệ khi có dấu hiệu toàn thân.",
      "treatment": "Tránh yếu tố khởi phát; kháng histamin H1 thế hệ 2; xử trí phản vệ khi có dấu hiệu toàn thân.",
      "reference": "Quyết định 75/QĐ-BYT ngày 13/01/2015 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị các bệnh da liễu"
    },
    {
      "id": "D088",
      "name": "Viêm da cơ địa",
      "scientificName": "Atopic dermatitis",
      "category": "Bệnh da mạn tính",
      "severity": "Nhẹ đến trung bình, mạn tính, tái phát",
      "color": "#f59e0b",
      "description": "Bệnh viêm da mạn tính tái phát, liên quan cơ địa dị ứng: ngứa, da khô, tổn thương chàm ở má (trẻ nhũ nhi), nếp gấp khuỷu, khoeo (trẻ lớn, người lớn); tiền sử bản thân/gia đình hen, viêm mũi dị ứng (tiêu chuẩn Hanifin - Rajka).",
      "warningSigns": "Tổn thương rỉ dịch, mụn mủ, sốt (bội nhiễm); mụn nước lan nhanh (eczema herpeticum).",
      "recommendation": "Dưỡng ẩm hằng ngày, tránh yếu tố kích thích; corticoid bôi, thuốc ức chế calcineurin bôi; kháng histamin giảm ngứa.",
      "treatment": "Dưỡng ẩm hằng ngày, tránh yếu tố kích thích; corticoid bôi, thuốc ức chế calcineurin bôi; kháng histamin giảm ngứa.",
      "reference": "Quyết định 75/QĐ-BYT ngày 13/01/2015 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị các bệnh da liễu"
    },
    {
      "id": "D089",
      "name": "Vảy nến",
      "scientificName": "Psoriasis",
      "category": "Bệnh da mạn tính",
      "severity": "Mạn tính, tái phát; thể đỏ da toàn thân, mủ, khớp nặng",
      "color": "#f97316",
      "description": "Bệnh da viêm mạn tính: mảng đỏ ranh giới rõ, phủ vảy trắng dày dễ bong, ở vùng tì đè (khuỷu, gối, da đầu, thắt lưng); cạo vảy có dấu hiệu Auspitz (giọt sương máu); có thể tổn thương móng, khớp.",
      "warningSigns": "Đỏ da toàn thân, mụn mủ lan tỏa, sốt; đau sưng nhiều khớp.",
      "recommendation": "Thuốc bôi (corticoid, calcipotriol), quang trị liệu; thuốc toàn thân/sinh học khi nặng theo chỉ định.",
      "treatment": "Thuốc bôi (corticoid, calcipotriol), quang trị liệu; thuốc toàn thân/sinh học khi nặng theo chỉ định.",
      "reference": "Quyết định 75/QĐ-BYT ngày 13/01/2015 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị các bệnh da liễu"
    },
    {
      "id": "D090",
      "name": "Nấm da (hắc lào)",
      "scientificName": "Tinea corporis",
      "category": "Bệnh da do nấm",
      "severity": "Nhẹ",
      "color": "#10b981",
      "description": "Nhiễm nấm sợi ngoài da: dát đỏ hình tròn/đa cung, bờ rõ có mụn nước nhỏ và vảy, lan ra ngoài, lành ở giữa, ngứa nhiều; soi tươi có sợi nấm.",
      "warningSigns": "Lan rộng, nhiễm khuẩn thứ phát ở người suy giảm miễn dịch, đái tháo đường.",
      "recommendation": "Thuốc kháng nấm bôi (nhóm azol, terbinafin) 2-4 tuần; thuốc uống khi lan rộng theo chỉ định; giữ da khô thoáng.",
      "treatment": "Thuốc kháng nấm bôi (nhóm azol, terbinafin) 2-4 tuần; thuốc uống khi lan rộng theo chỉ định; giữ da khô thoáng.",
      "reference": "Quyết định 75/QĐ-BYT ngày 13/01/2015 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị các bệnh da liễu"
    },
    {
      "id": "D091",
      "name": "Lang ben",
      "scientificName": "Pityriasis versicolor",
      "category": "Bệnh da do nấm",
      "severity": "Nhẹ, hay tái phát",
      "color": "#10b981",
      "description": "Nhiễm nấm Malassezia: dát giảm hoặc tăng sắc tố, vảy mịn như phấn, ở ngực, lưng, cổ, hay gặp ở người ra nhiều mồ hôi, khí hậu nóng ẩm.",
      "warningSigns": "Không có dấu hiệu nguy hiểm; cần phân biệt bạch biến.",
      "recommendation": "Thuốc kháng nấm bôi/gội (ketoconazol, selenium sulfid); giữ da khô.",
      "treatment": "Thuốc kháng nấm bôi/gội (ketoconazol, selenium sulfid); giữ da khô.",
      "reference": "Quyết định 75/QĐ-BYT ngày 13/01/2015 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị các bệnh da liễu"
    },
    {
      "id": "D092",
      "name": "Hội chứng Stevens-Johnson / hoại tử thượng bì nhiễm độc",
      "scientificName": "Stevens-Johnson syndrome / Toxic epidermal necrolysis",
      "category": "Cấp cứu da liễu - dị ứng thuốc",
      "severity": "Rất nặng, tỷ lệ tử vong cao",
      "color": "#ef4444",
      "description": "Phản ứng da niêm mạc nặng, thường do thuốc (Allopurinol, Carbamazepin, kháng sinh nhóm sulfa, NSAID...) 1-3 tuần sau dùng: sốt, ban đỏ, bọng nước, trợt da, tổn thương ≥ 2 niêm mạc (mắt, miệng, sinh dục).",
      "warningSigns": "Diện tích trợt da tăng nhanh, sốt cao, khó thở, tổn thương mắt.",
      "recommendation": "Ngừng ngay thuốc nghi ngờ; nhập viện chuyên khoa/hồi sức; chăm sóc da như bỏng, bù dịch, chăm sóc mắt.",
      "treatment": "Ngừng ngay thuốc nghi ngờ; nhập viện chuyên khoa/hồi sức; chăm sóc da như bỏng, bù dịch, chăm sóc mắt.",
      "reference": "Quyết định 75/QĐ-BYT ngày 13/01/2015 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị các bệnh da liễu"
    },
    {
      "id": "D093",
      "name": "Viêm thận bể thận cấp",
      "scientificName": "Acute pyelonephritis",
      "category": "Nhiễm khuẩn đường tiết niệu trên",
      "severity": "Trung bình đến nặng (nhiễm khuẩn huyết, áp xe thận)",
      "color": "#f97316",
      "description": "Nhiễm khuẩn cấp nhu mô và đài bể thận: sốt cao rét run, đau hông lưng, rung thận dương tính, kèm hoặc không hội chứng bàng quang; bạch cầu niệu, cấy nước tiểu dương tính.",
      "warningSigns": "Tụt huyết áp, lú lẫn, tiểu ít (nhiễm khuẩn huyết, tắc nghẽn).",
      "recommendation": "Kháng sinh theo kinh nghiệm rồi theo kháng sinh đồ; nhập viện khi nặng, có thai, tắc nghẽn; uống đủ nước.",
      "treatment": "Kháng sinh theo kinh nghiệm rồi theo kháng sinh đồ; nhập viện khi nặng, có thai, tắc nghẽn; uống đủ nước.",
      "reference": "Quyết định 3931/QĐ-BYT ngày 21/09/2015 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị một số bệnh về thận - tiết niệu"
    },
    {
      "id": "D094",
      "name": "Viêm bàng quang cấp",
      "scientificName": "Acute cystitis",
      "category": "Nhiễm khuẩn đường tiết niệu dưới",
      "severity": "Nhẹ",
      "color": "#10b981",
      "description": "Nhiễm khuẩn bàng quang, hay gặp ở nữ: tiểu buốt, tiểu rắt, tiểu gấp, đau hạ vị, nước tiểu đục hoặc có máu, thường không sốt.",
      "warningSigns": "Sốt, đau hông lưng (viêm thận bể thận), có thai, nam giới.",
      "recommendation": "Kháng sinh ngắn ngày (Fosfomycin, Nitrofurantoin...) theo chỉ định; uống nhiều nước, không nhịn tiểu.",
      "treatment": "Kháng sinh ngắn ngày (Fosfomycin, Nitrofurantoin...) theo chỉ định; uống nhiều nước, không nhịn tiểu.",
      "reference": "Quyết định 3931/QĐ-BYT ngày 21/09/2015 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị một số bệnh về thận - tiết niệu"
    },
    {
      "id": "D095",
      "name": "Hội chứng thận hư",
      "scientificName": "Nephrotic syndrome",
      "category": "Bệnh cầu thận",
      "severity": "Trung bình đến nặng (tắc mạch, nhiễm khuẩn, suy thận)",
      "color": "#f97316",
      "description": "Phù toàn thân (mặt, chân, có thể tràn dịch đa màng), protein niệu ≥ 3,5 g/24 giờ (người lớn), albumin máu < 30 g/L, thường kèm tăng lipid máu, nước tiểu nhiều bọt.",
      "warningSigns": "Tiểu ít, khó thở (tràn dịch), đau bụng sốt (viêm phúc mạc), sưng đau chân (huyết khối).",
      "recommendation": "Corticoid/ức chế miễn dịch theo chỉ định; ăn nhạt, lợi tiểu, ức chế men chuyển; điều trị biến chứng.",
      "treatment": "Corticoid/ức chế miễn dịch theo chỉ định; ăn nhạt, lợi tiểu, ức chế men chuyển; điều trị biến chứng.",
      "reference": "Quyết định 3931/QĐ-BYT ngày 21/09/2015 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị một số bệnh về thận - tiết niệu"
    },
    {
      "id": "D096",
      "name": "Viêm cầu thận cấp sau nhiễm liên cầu",
      "scientificName": "Post-streptococcal glomerulonephritis",
      "category": "Bệnh cầu thận",
      "severity": "Trung bình; đa số hồi phục ở trẻ em",
      "color": "#f59e0b",
      "description": "Viêm cầu thận xảy ra 1-3 tuần sau viêm họng hoặc nhiễm khuẩn da do liên cầu: phù, tiểu máu (nước tiểu màu nước rửa thịt), tăng huyết áp, tiểu ít.",
      "warningSigns": "Khó thở, đau đầu dữ dội, co giật (tăng huyết áp, phù phổi), vô niệu.",
      "recommendation": "Nghỉ ngơi, ăn nhạt, hạn chế nước; lợi tiểu, hạ áp; kháng sinh diệt liên cầu theo chỉ định.",
      "treatment": "Nghỉ ngơi, ăn nhạt, hạn chế nước; lợi tiểu, hạ áp; kháng sinh diệt liên cầu theo chỉ định.",
      "reference": "Quyết định 3931/QĐ-BYT ngày 21/09/2015 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị một số bệnh về thận - tiết niệu"
    },
    {
      "id": "D097",
      "name": "Sỏi tiết niệu (cơn đau quặn thận)",
      "scientificName": "Urolithiasis / Renal colic",
      "category": "Bệnh thận - tiết niệu",
      "severity": "Trung bình; nặng khi tắc nghẽn kèm nhiễm khuẩn",
      "color": "#f97316",
      "description": "Sỏi ở thận, niệu quản, bàng quang: cơn đau quặn thận dữ dội vùng hông lưng lan xuống bẹn, bộ phận sinh dục, kèm buồn nôn, tiểu máu; siêu âm/CT xác định sỏi.",
      "warningSigns": "Sốt rét run kèm đau hông lưng (viêm thận bể thận tắc nghẽn), vô niệu.",
      "recommendation": "Giảm đau (NSAID), uống nhiều nước; thuốc hỗ trợ tống sỏi; tán sỏi/can thiệp theo kích thước và vị trí.",
      "treatment": "Giảm đau (NSAID), uống nhiều nước; thuốc hỗ trợ tống sỏi; tán sỏi/can thiệp theo kích thước và vị trí.",
      "reference": "Quyết định 3931/QĐ-BYT ngày 21/09/2015 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị một số bệnh về thận - tiết niệu"
    },
    {
      "id": "D098",
      "name": "Tổn thương thận cấp",
      "scientificName": "Acute kidney injury",
      "category": "Bệnh thận",
      "severity": "Nặng; có thể cần lọc máu",
      "color": "#f97316",
      "description": "Theo KDIGO: creatinin máu tăng ≥ 26,5 µmol/L (0,3 mg/dL) trong 48 giờ, hoặc tăng ≥ 1,5 lần so với nền trong 7 ngày, hoặc nước tiểu < 0,5 ml/kg/giờ trong 6 giờ.",
      "warningSigns": "Vô niệu, khó thở (quá tải dịch), rối loạn nhịp (tăng kali), lơ mơ.",
      "recommendation": "Tìm và điều trị nguyên nhân (mất nước, thuốc độc thận, tắc nghẽn); cân bằng dịch, điện giải; lọc máu khi có chỉ định.",
      "treatment": "Tìm và điều trị nguyên nhân (mất nước, thuốc độc thận, tắc nghẽn); cân bằng dịch, điện giải; lọc máu khi có chỉ định.",
      "reference": "KDIGO Clinical Practice Guideline for Acute Kidney Injury (Kidney Int Suppl 2012;2:1-138)"
    },
    {
      "id": "D099",
      "name": "Bệnh thận mạn",
      "scientificName": "Chronic kidney disease",
      "category": "Bệnh thận mạn tính",
      "severity": "Mạn tính, tiến triển; giai đoạn cuối cần lọc máu/ghép thận",
      "color": "#f59e0b",
      "description": "Bất thường cấu trúc hoặc chức năng thận kéo dài > 3 tháng: eGFR < 60 ml/phút/1,73 m² hoặc albumin niệu ACR ≥ 30 mg/g; nguyên nhân hay gặp: đái tháo đường, tăng huyết áp, viêm cầu thận.",
      "warningSigns": "Phù, khó thở, buồn nôn, ngứa, tiểu ít, tăng kali máu (giai đoạn cuối).",
      "recommendation": "Kiểm soát huyết áp, đường huyết; ức chế men chuyển/ARB, ức chế SGLT2 theo chỉ định; điều chỉnh liều thuốc theo eGFR; chuẩn bị điều trị thay thế thận.",
      "treatment": "Kiểm soát huyết áp, đường huyết; ức chế men chuyển/ARB, ức chế SGLT2 theo chỉ định; điều chỉnh liều thuốc theo eGFR; chuẩn bị điều trị thay thế thận.",
      "reference": "KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of Chronic Kidney Disease (Kidney Int 2024;105:S117-S314)"
    },
    {
      "id": "D100",
      "name": "Viêm kết mạc cấp",
      "scientificName": "Acute conjunctivitis",
      "category": "Bệnh mắt",
      "severity": "Nhẹ; cần phân biệt với bệnh mắt nặng",
      "color": "#f97316",
      "description": "Viêm cấp kết mạc do vi rút (Adenovirus), vi khuẩn hoặc dị ứng: mắt đỏ, cộm như có cát, chảy nước mắt, nhiều tiết tố (ghèn), thị lực bình thường; lây qua tiếp xúc.",
      "warningSigns": "Giảm thị lực, đau nhức mắt nhiều, sợ ánh sáng (viêm giác mạc, glôcôm, viêm màng bồ đào).",
      "recommendation": "Vệ sinh mắt, nhỏ nước muối sinh lý; kháng sinh nhỏ mắt khi nghi vi khuẩn theo chỉ định; không dùng chung khăn; không tự nhỏ thuốc có corticoid.",
      "treatment": "Vệ sinh mắt, nhỏ nước muối sinh lý; kháng sinh nhỏ mắt khi nghi vi khuẩn theo chỉ định; không dùng chung khăn; không tự nhỏ thuốc có corticoid.",
      "reference": "Quyết định 40/QĐ-BYT ngày 12/01/2015 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị một số bệnh về mắt"
    },
    {
      "id": "D101",
      "name": "Glôcôm góc đóng cơn cấp",
      "scientificName": "Acute angle-closure glaucoma",
      "category": "Bệnh mắt cấp cứu",
      "severity": "Cấp cứu nhãn khoa, nguy cơ mù vĩnh viễn",
      "color": "#ef4444",
      "description": "Nhãn áp tăng đột ngột do góc tiền phòng bị đóng: đau nhức mắt dữ dội lan lên nửa đầu, nhìn mờ, nhìn đèn thấy quầng xanh đỏ, buồn nôn, mắt đỏ, đồng tử giãn, nhãn cầu cứng.",
      "warningSigns": "Mọi trường hợp đau nhức mắt dữ dội kèm nhìn mờ cần khám chuyên khoa mắt cấp cứu.",
      "recommendation": "Cấp cứu hạ nhãn áp (thuốc nhỏ, uống, truyền) và laser mống mắt/phẫu thuật tại chuyên khoa mắt.",
      "treatment": "Cấp cứu hạ nhãn áp (thuốc nhỏ, uống, truyền) và laser mống mắt/phẫu thuật tại chuyên khoa mắt.",
      "reference": "Quyết định 40/QĐ-BYT ngày 12/01/2015 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị một số bệnh về mắt"
    },
    {
      "id": "D102",
      "name": "Viêm loét giác mạc",
      "scientificName": "Infectious keratitis / Corneal ulcer",
      "category": "Bệnh mắt cấp cứu",
      "severity": "Nặng; nguy cơ thủng giác mạc, mù",
      "color": "#f97316",
      "description": "Nhiễm trùng giác mạc (vi khuẩn, nấm, amip) thường sau chấn thương, đeo kính áp tròng: mắt đỏ, đau nhức, chói, chảy nước mắt, nhìn mờ, có ổ loét trắng đục trên giác mạc.",
      "warningSigns": "Đau tăng, mủ tiền phòng, giảm thị lực nhanh.",
      "recommendation": "Khám chuyên khoa mắt ngay; lấy bệnh phẩm soi cấy; thuốc nhỏ kháng sinh/kháng nấm theo chỉ định; tuyệt đối không tự nhỏ corticoid.",
      "treatment": "Khám chuyên khoa mắt ngay; lấy bệnh phẩm soi cấy; thuốc nhỏ kháng sinh/kháng nấm theo chỉ định; tuyệt đối không tự nhỏ corticoid.",
      "reference": "Quyết định 40/QĐ-BYT ngày 12/01/2015 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị một số bệnh về mắt"
    },
    {
      "id": "D103",
      "name": "Viêm màng bồ đào trước",
      "scientificName": "Anterior uveitis",
      "category": "Bệnh mắt",
      "severity": "Trung bình đến nặng; biến chứng dính mống mắt, glôcôm, đục thể thủy tinh",
      "color": "#f97316",
      "description": "Viêm mống mắt - thể mi: mắt đỏ cương tụ rìa giác mạc, đau nhức, sợ ánh sáng, nhìn mờ, đồng tử co nhỏ, méo; liên quan bệnh tự miễn (viêm cột sống dính khớp, HLA-B27).",
      "warningSigns": "Giảm thị lực tiến triển, nhãn áp tăng.",
      "recommendation": "Khám chuyên khoa mắt: corticoid nhỏ mắt, thuốc giãn đồng tử theo chỉ định; điều trị bệnh toàn thân liên quan.",
      "treatment": "Khám chuyên khoa mắt: corticoid nhỏ mắt, thuốc giãn đồng tử theo chỉ định; điều trị bệnh toàn thân liên quan.",
      "reference": "Quyết định 40/QĐ-BYT ngày 12/01/2015 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị một số bệnh về mắt"
    },
    {
      "id": "D104",
      "name": "Động kinh",
      "scientificName": "Epilepsy",
      "category": "Bệnh thần kinh",
      "severity": "Mạn tính; trạng thái động kinh là cấp cứu",
      "color": "#ef4444",
      "description": "Theo ILAE 2014: ≥ 2 cơn co giật không có yếu tố khởi phát cách nhau > 24 giờ; hoặc 1 cơn kèm nguy cơ tái phát cao (điện não đồ bất thường, tổn thương não); hoặc hội chứng động kinh.",
      "warningSigns": "Cơn co giật kéo dài > 5 phút hoặc các cơn liên tiếp không tỉnh giữa cơn (trạng thái động kinh).",
      "recommendation": "Thuốc chống động kinh lâu dài theo chỉ định; tuân thủ điều trị; tránh yếu tố khởi phát (thiếu ngủ, rượu); sơ cứu an toàn khi lên cơn.",
      "treatment": "Thuốc chống động kinh lâu dài theo chỉ định; tuân thủ điều trị; tránh yếu tố khởi phát (thiếu ngủ, rượu); sơ cứu an toàn khi lên cơn.",
      "reference": "ILAE Official Report: A practical clinical definition of epilepsy (Epilepsia 2014;55:475-482)"
    },
    {
      "id": "D105",
      "name": "Đau nửa đầu (Migraine)",
      "scientificName": "Migraine",
      "category": "Bệnh thần kinh",
      "severity": "Nhẹ đến trung bình, tái diễn; ảnh hưởng sinh hoạt",
      "color": "#f59e0b",
      "description": "Theo ICHD-3: cơn đau đầu kéo dài 4-72 giờ, có ≥ 2 đặc điểm (một bên, theo nhịp mạch, mức độ vừa - nặng, tăng khi vận động) và ≥ 1 triệu chứng kèm (buồn nôn/nôn, sợ ánh sáng và tiếng động); có thể có tiền triệu thị giác.",
      "warningSigns": "Đau đầu dữ dội đột ngột 'chưa từng có', kèm sốt, cứng gáy, yếu liệt, sau chấn thương (cần loại trừ nguyên nhân thứ phát).",
      "recommendation": "Cắt cơn: Paracetamol, NSAID, triptan theo chỉ định; dự phòng khi cơn thường xuyên; tránh yếu tố khởi phát.",
      "treatment": "Cắt cơn: Paracetamol, NSAID, triptan theo chỉ định; dự phòng khi cơn thường xuyên; tránh yếu tố khởi phát.",
      "reference": "International Classification of Headache Disorders, 3rd edition - ICHD-3 (Cephalalgia 2018;38:1-211)"
    },
    {
      "id": "D106",
      "name": "Đau đầu căng thẳng",
      "scientificName": "Tension-type headache",
      "category": "Bệnh thần kinh",
      "severity": "Nhẹ",
      "color": "#10b981",
      "description": "Theo ICHD-3: đau đầu hai bên, cảm giác đè ép/thắt chặt như đội mũ chật, mức độ nhẹ - vừa, không tăng khi vận động, không buồn nôn; liên quan căng thẳng, thiếu ngủ.",
      "warningSigns": "Đau đầu thay đổi tính chất, kèm dấu hiệu thần kinh, sốt.",
      "recommendation": "Thư giãn, ngủ đủ, điều chỉnh tư thế; giảm đau thông thường; tránh lạm dụng thuốc giảm đau.",
      "treatment": "Thư giãn, ngủ đủ, điều chỉnh tư thế; giảm đau thông thường; tránh lạm dụng thuốc giảm đau.",
      "reference": "International Classification of Headache Disorders, 3rd edition - ICHD-3 (Cephalalgia 2018;38:1-211)"
    },
    {
      "id": "D107",
      "name": "Bệnh Parkinson",
      "scientificName": "Parkinson's disease",
      "category": "Bệnh thần kinh thoái hóa",
      "severity": "Mạn tính, tiến triển",
      "color": "#f59e0b",
      "description": "Theo tiêu chuẩn MDS 2015: hội chứng Parkinson gồm chậm vận động kèm run khi nghỉ và/hoặc cứng đờ; khởi phát một bên, đáp ứng tốt với Levodopa; thường ở người > 60 tuổi.",
      "warningSigns": "Ngã nhiều, nuốt sặc, ảo giác.",
      "recommendation": "Levodopa và các thuốc dopaminergic theo chỉ định; vật lý trị liệu, phòng ngã.",
      "treatment": "Levodopa và các thuốc dopaminergic theo chỉ định; vật lý trị liệu, phòng ngã.",
      "reference": "MDS Clinical Diagnostic Criteria for Parkinson's Disease (Mov Disord 2015;30:1591-1601)"
    },
    {
      "id": "D108",
      "name": "Liệt dây thần kinh VII ngoại biên (liệt Bell)",
      "scientificName": "Bell's palsy",
      "category": "Bệnh thần kinh",
      "severity": "Nhẹ đến trung bình; đa số hồi phục",
      "color": "#f59e0b",
      "description": "Liệt mặt ngoại biên một bên khởi phát đột ngột trong < 72 giờ: không nhắm kín mắt (dấu Charles Bell), mất nếp nhăn trán, méo miệng sang bên lành, không có dấu hiệu thần kinh khác.",
      "warningSigns": "Kèm yếu tay chân, nói khó, đau đầu dữ dội (cần loại trừ đột quỵ); mụn nước ở tai (zona tai).",
      "recommendation": "Corticoid sớm trong 72 giờ theo chỉ định; bảo vệ mắt (nhỏ nước mắt nhân tạo, băng mắt khi ngủ); tập vận động cơ mặt.",
      "treatment": "Corticoid sớm trong 72 giờ theo chỉ định; bảo vệ mắt (nhỏ nước mắt nhân tạo, băng mắt khi ngủ); tập vận động cơ mặt.",
      "reference": "AAO-HNS Clinical Practice Guideline: Bell's Palsy (Otolaryngol Head Neck Surg 2013;149:S1-S27)"
    },
    {
      "id": "D109",
      "name": "Co giật do sốt ở trẻ em",
      "scientificName": "Febrile seizure",
      "category": "Bệnh thần kinh trẻ em",
      "severity": "Thường lành tính; cần loại trừ viêm màng não",
      "color": "#10b981",
      "description": "Co giật xảy ra khi sốt ở trẻ 6 tháng - 5 tuổi, không có nhiễm trùng thần kinh trung ương hay rối loạn chuyển hóa; thể đơn giản: co giật toàn thân < 15 phút, không tái phát trong 24 giờ.",
      "warningSigns": "Co giật > 15 phút, co giật cục bộ, tái phát trong 24 giờ, li bì sau cơn, cứng gáy, thóp phồng.",
      "recommendation": "Đặt trẻ nằm nghiêng an toàn, không nhét vật vào miệng; hạ sốt; đưa đến cơ sở y tế; cắt cơn bằng Diazepam khi cơn kéo dài theo chỉ định.",
      "treatment": "Đặt trẻ nằm nghiêng an toàn, không nhét vật vào miệng; hạ sốt; đưa đến cơ sở y tế; cắt cơn bằng Diazepam khi cơn kéo dài theo chỉ định.",
      "reference": "Quyết định 3312/QĐ-BYT ngày 07/08/2015 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị một số bệnh thường gặp ở trẻ em"
    },
    {
      "id": "D110",
      "name": "Chóng mặt tư thế kịch phát lành tính",
      "scientificName": "Benign paroxysmal positional vertigo",
      "category": "Bệnh tiền đình",
      "severity": "Lành tính",
      "color": "#10b981",
      "description": "Rối loạn tiền đình ngoại biên do sỏi tai: cơn chóng mặt quay ngắn (< 1 phút) khởi phát khi thay đổi tư thế đầu (nằm xuống, trở mình, ngẩng đầu); nghiệm pháp Dix-Hallpike dương tính.",
      "warningSigns": "Chóng mặt kèm nói khó, nhìn đôi, yếu liệt, đi loạng choạng không đứng được (cần loại trừ đột quỵ tuần hoàn sau).",
      "recommendation": "Nghiệm pháp tái định vị sỏi tai (Epley) tại cơ sở chuyên khoa; tập phục hồi tiền đình.",
      "treatment": "Nghiệm pháp tái định vị sỏi tai (Epley) tại cơ sở chuyên khoa; tập phục hồi tiền đình.",
      "reference": "AAO-HNS Clinical Practice Guideline: Benign Paroxysmal Positional Vertigo (Update) (Otolaryngol Head Neck Surg 2017;156:S1-S47)"
    },
    {
      "id": "D111",
      "name": "Thiếu máu thiếu sắt",
      "scientificName": "Iron deficiency anemia",
      "category": "Bệnh huyết học",
      "severity": "Nhẹ đến trung bình; cần tìm nguyên nhân mất máu",
      "color": "#f59e0b",
      "description": "Thiếu máu nhược sắc hồng cầu nhỏ do thiếu sắt: da xanh, niêm mạc nhợt, mệt mỏi, chóng mặt; Hb dưới ngưỡng theo tuổi/giới (WHO), MCV giảm, ferritin thấp.",
      "warningSigns": "Đi ngoài phân đen, rong kinh nhiều, sụt cân (cần tìm nguồn mất máu); khó thở, đau ngực.",
      "recommendation": "Bổ sung sắt đường uống theo chỉ định; điều trị nguyên nhân (giun móc, rong kinh, loét dạ dày); chế độ ăn giàu sắt.",
      "treatment": "Bổ sung sắt đường uống theo chỉ định; điều trị nguyên nhân (giun móc, rong kinh, loét dạ dày); chế độ ăn giàu sắt.",
      "reference": "WHO - Guideline on haemoglobin cutoffs to define anaemia in individuals and populations (2024)"
    },
    {
      "id": "D112",
      "name": "Tiền sản giật",
      "scientificName": "Pre-eclampsia",
      "category": "Bệnh lý sản khoa",
      "severity": "Nặng; nguy cơ sản giật, HELLP, tử vong mẹ và thai",
      "color": "#ef4444",
      "description": "Tăng huyết áp (≥ 140/90 mmHg) xuất hiện sau tuần 20 của thai kỳ kèm protein niệu hoặc tổn thương cơ quan đích; dấu hiệu nặng: đau đầu, nhìn mờ, đau thượng vị, huyết áp ≥ 160/110 mmHg.",
      "warningSigns": "Đau đầu dữ dội, nhìn mờ, đau thượng vị/hạ sườn phải, co giật, khó thở, tiểu ít.",
      "recommendation": "Nhập viện sản khoa; hạ áp, Magnesi sulfat dự phòng co giật theo chỉ định; chấm dứt thai kỳ khi có chỉ định.",
      "treatment": "Nhập viện sản khoa; hạ áp, Magnesi sulfat dự phòng co giật theo chỉ định; chấm dứt thai kỳ khi có chỉ định.",
      "reference": "Quyết định 315/QĐ-BYT năm 2015 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị các bệnh sản phụ khoa"
    },
    {
      "id": "D113",
      "name": "Thai ngoài tử cung",
      "scientificName": "Ectopic pregnancy",
      "category": "Cấp cứu sản phụ khoa",
      "severity": "Cấp cứu; vỡ khối thai gây chảy máu ổ bụng, sốc",
      "color": "#ef4444",
      "description": "Thai làm tổ ngoài buồng tử cung (thường ở vòi tử cung): chậm kinh, ra huyết âm đạo bất thường, đau bụng hạ vị; hCG dương tính nhưng siêu âm không thấy túi thai trong buồng tử cung.",
      "warningSigns": "Đau bụng dữ dội, choáng, ngất, da xanh, mạch nhanh (vỡ khối thai).",
      "recommendation": "Khám sản phụ khoa cấp cứu; điều trị nội khoa (Methotrexat) hoặc phẫu thuật nội soi theo chỉ định.",
      "treatment": "Khám sản phụ khoa cấp cứu; điều trị nội khoa (Methotrexat) hoặc phẫu thuật nội soi theo chỉ định.",
      "reference": "Quyết định 315/QĐ-BYT năm 2015 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị các bệnh sản phụ khoa"
    },
    {
      "id": "D114",
      "name": "Viêm âm hộ - âm đạo do nấm Candida",
      "scientificName": "Vulvovaginal candidiasis",
      "category": "Bệnh phụ khoa",
      "severity": "Nhẹ, hay tái phát",
      "color": "#10b981",
      "description": "Nhiễm nấm Candida: ngứa rát âm hộ, khí hư trắng đặc như bột hoặc váng sữa, không hôi, âm hộ âm đạo đỏ; hay gặp khi có thai, đái tháo đường, dùng kháng sinh.",
      "warningSigns": "Sốt, đau bụng dưới (viêm vùng chậu).",
      "recommendation": "Thuốc kháng nấm đặt âm đạo hoặc uống theo chỉ định; vệ sinh đúng cách.",
      "treatment": "Thuốc kháng nấm đặt âm đạo hoặc uống theo chỉ định; vệ sinh đúng cách.",
      "reference": "Quyết định 315/QĐ-BYT năm 2015 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị các bệnh sản phụ khoa"
    },
    {
      "id": "D115",
      "name": "Viêm âm đạo do trùng roi Trichomonas",
      "scientificName": "Trichomoniasis",
      "category": "Bệnh phụ khoa - lây truyền qua đường tình dục",
      "severity": "Nhẹ; cần điều trị cả bạn tình",
      "color": "#10b981",
      "description": "Nhiễm Trichomonas vaginalis lây qua đường tình dục: khí hư nhiều, vàng xanh, có bọt, mùi hôi, ngứa, tiểu buốt; cổ tử cung có thể có hình ảnh 'trái dâu tây'.",
      "warningSigns": "Sốt, đau bụng dưới.",
      "recommendation": "Metronidazol theo chỉ định, điều trị cả bạn tình; kiêng quan hệ trong thời gian điều trị.",
      "treatment": "Metronidazol theo chỉ định, điều trị cả bạn tình; kiêng quan hệ trong thời gian điều trị.",
      "reference": "Quyết định 315/QĐ-BYT năm 2015 của Bộ Y tế - Hướng dẫn chẩn đoán và điều trị các bệnh sản phụ khoa"
    }
  ],
  "rules": [
    {
      "id": "R001",
      "name": "Xác định Hội chứng sốt cấp nhiễm vi rút",
      "premises": [
        "S002",
        "S015",
        "S156"
      ],
      "conclusion": "HC01",
      "cf": 0.85,
      "description": "IF Sốt cao đột ngột (39 - 40°C) (S002) AND Đau mỏi cơ toàn thân (S015) AND Đau đầu (S156) THEN Hội chứng sốt cấp nhiễm vi rút (HC01) [CF = 0.85] | Căn cứ: QĐ 2760/QĐ-BYT (2023)"
    },
    {
      "id": "R002",
      "name": "Xác định Hội chứng sốt cấp nhiễm vi rút",
      "premises": [
        "S002",
        "S157"
      ],
      "conclusion": "HC01",
      "cf": 0.8,
      "description": "IF Sốt cao đột ngột (39 - 40°C) (S002) AND Đau nhức hai hốc mắt (S157) THEN Hội chứng sốt cấp nhiễm vi rút (HC01) [CF = 0.80] | Căn cứ: QĐ 2760/QĐ-BYT (2023)"
    },
    {
      "id": "R003",
      "name": "Xác định Ca nghi ngờ sốt xuất huyết Dengue",
      "premises": [
        "S288",
        "HC01"
      ],
      "conclusion": "HC02",
      "cf": 0.85,
      "description": "IF Sống/đến vùng có sốt xuất huyết lưu hành hoặc đang có dịch (S288) AND Hội chứng sốt cấp nhiễm vi rút (HC01) THEN Ca nghi ngờ sốt xuất huyết Dengue (HC02) [CF = 0.85] | Căn cứ: QĐ 2760/QĐ-BYT (2023)"
    },
    {
      "id": "R004",
      "name": "Xác định Ca nghi ngờ sốt xuất huyết Dengue",
      "premises": [
        "S002",
        "S117"
      ],
      "conclusion": "HC02",
      "cf": 0.75,
      "description": "IF Sốt cao đột ngột (39 - 40°C) (S002) AND Chấm/nốt xuất huyết dưới da, chảy máu cam, chảy máu chân răng (S117) THEN Ca nghi ngờ sốt xuất huyết Dengue (HC02) [CF = 0.75] | Căn cứ: QĐ 2760/QĐ-BYT (2023)"
    },
    {
      "id": "R005",
      "name": "Xác định Ca nghi ngờ sốt xuất huyết Dengue",
      "premises": [
        "S002",
        "S332"
      ],
      "conclusion": "HC02",
      "cf": 0.95,
      "description": "IF Sốt cao đột ngột (39 - 40°C) (S002) AND NS1 kháng nguyên Dengue dương tính (S332) THEN Ca nghi ngờ sốt xuất huyết Dengue (HC02) [CF = 0.95] | Căn cứ: QĐ 2760/QĐ-BYT (2023)"
    },
    {
      "id": "R006",
      "name": "Xác định Hội chứng sốc",
      "premises": [
        "S209",
        "S208"
      ],
      "conclusion": "HC03",
      "cf": 0.9,
      "description": "IF Chân tay lạnh, mạch nhanh nhỏ (S209) AND Huyết áp kẹt (hiệu áp ≤ 20 mmHg) (S208) THEN Hội chứng sốc (HC03) [CF = 0.90] | Căn cứ: QĐ 2760/QĐ-BYT (2023)"
    },
    {
      "id": "R007",
      "name": "Xác định Hội chứng sốc",
      "premises": [
        "S206",
        "S209"
      ],
      "conclusion": "HC03",
      "cf": 0.92,
      "description": "IF Tụt huyết áp (HA tâm thu < 90 mmHg) (S206) AND Chân tay lạnh, mạch nhanh nhỏ (S209) THEN Hội chứng sốc (HC03) [CF = 0.92] | Căn cứ: QĐ 2760/QĐ-BYT (2023)"
    },
    {
      "id": "R008",
      "name": "Xác định Hội chứng giống cúm (ILI)",
      "premises": [
        "S001",
        "S024"
      ],
      "conclusion": "HC04",
      "cf": 0.75,
      "description": "IF Sốt (≥ 38°C) (S001) AND Ho (ho khan) (S024) THEN Hội chứng giống cúm (ILI) (HC04) [CF = 0.75] | Căn cứ: QĐ 1840/QĐ-BYT (2025)"
    },
    {
      "id": "R009",
      "name": "Xác định Hội chứng giống cúm (ILI)",
      "premises": [
        "S002",
        "S024"
      ],
      "conclusion": "HC04",
      "cf": 0.8,
      "description": "IF Sốt cao đột ngột (39 - 40°C) (S002) AND Ho (ho khan) (S024) THEN Hội chứng giống cúm (ILI) (HC04) [CF = 0.80] | Căn cứ: QĐ 1840/QĐ-BYT (2025)"
    },
    {
      "id": "R010",
      "name": "Xác định Hội chứng viêm đường hô hấp trên",
      "premises": [
        "S024",
        "S053"
      ],
      "conclusion": "HC05",
      "cf": 0.8,
      "description": "IF Ho (ho khan) (S024) AND Đau rát họng (S053) THEN Hội chứng viêm đường hô hấp trên (HC05) [CF = 0.80] | Căn cứ: QĐ 5643/QĐ-BYT (2015)"
    },
    {
      "id": "R011",
      "name": "Xác định Hội chứng viêm đường hô hấp trên",
      "premises": [
        "S060",
        "S053"
      ],
      "conclusion": "HC05",
      "cf": 0.75,
      "description": "IF Chảy nước mũi trong (S060) AND Đau rát họng (S053) THEN Hội chứng viêm đường hô hấp trên (HC05) [CF = 0.75] | Căn cứ: QĐ 5643/QĐ-BYT (2015)"
    },
    {
      "id": "R012",
      "name": "Xác định Hội chứng viêm long (ho, chảy mũi, mắt đỏ)",
      "premises": [
        "S024",
        "S060",
        "S263"
      ],
      "conclusion": "HC06",
      "cf": 0.9,
      "description": "IF Ho (ho khan) (S024) AND Chảy nước mũi trong (S060) AND Mắt đỏ (S263) THEN Hội chứng viêm long (ho, chảy mũi, mắt đỏ) (HC06) [CF = 0.90] | Căn cứ: QĐ 1019/QĐ-BYT (2025)"
    },
    {
      "id": "R013",
      "name": "Xác định Hội chứng phỏng nước tay - chân - miệng",
      "premises": [
        "S115",
        "S123"
      ],
      "conclusion": "HC07",
      "cf": 0.9,
      "description": "IF Loét miệng, nhiệt miệng (S115) AND Phỏng nước ở lòng bàn tay, bàn chân, gối, mông (S123) THEN Hội chứng phỏng nước tay - chân - miệng (HC07) [CF = 0.90] | Căn cứ: QĐ 292/QĐ-BYT (2024)"
    },
    {
      "id": "R014",
      "name": "Xác định Hội chứng nhiễm trùng nhiễm độc",
      "premises": [
        "S001",
        "S111"
      ],
      "conclusion": "HC08",
      "cf": 0.8,
      "description": "IF Sốt (≥ 38°C) (S001) AND Môi khô, lưỡi bẩn, hơi thở hôi (S111) THEN Hội chứng nhiễm trùng nhiễm độc (HC08) [CF = 0.80] | Căn cứ: QĐ 5642/QĐ-BYT (2015)"
    },
    {
      "id": "R015",
      "name": "Xác định Hội chứng nhiễm trùng nhiễm độc",
      "premises": [
        "S005",
        "S111"
      ],
      "conclusion": "HC08",
      "cf": 0.85,
      "description": "IF Sốt kéo dài, tăng dần theo kiểu bậc thang (S005) AND Môi khô, lưỡi bẩn, hơi thở hôi (S111) THEN Hội chứng nhiễm trùng nhiễm độc (HC08) [CF = 0.85] | Căn cứ: QĐ 5642/QĐ-BYT (2015)"
    },
    {
      "id": "R016",
      "name": "Xác định Hội chứng mất nước",
      "premises": [
        "S219",
        "S259"
      ],
      "conclusion": "HC09",
      "cf": 0.6,
      "description": "IF Khát nhiều, uống nhiều, tiểu nhiều (S219) AND Tiểu ít (S259) THEN Hội chứng mất nước (HC09) [CF = 0.60] | Căn cứ: WHO IMCI (2014)"
    },
    {
      "id": "R017",
      "name": "Xác định Hội chứng mất nước",
      "premises": [
        "S081",
        "S259"
      ],
      "conclusion": "HC09",
      "cf": 0.85,
      "description": "IF Tiêu chảy ồ ạt, phân toàn nước như nước vo gạo (S081) AND Tiểu ít (S259) THEN Hội chứng mất nước (HC09) [CF = 0.85] | Căn cứ: WHO IMCI (2014)"
    },
    {
      "id": "R018",
      "name": "Xác định Hội chứng mất nước",
      "premises": [
        "S082",
        "S018"
      ],
      "conclusion": "HC09",
      "cf": 0.8,
      "description": "IF Đi ngoài phân lỏng ≥ 3 lần/ngày (S082) AND Vật vã, li bì (S018) THEN Hội chứng mất nước (HC09) [CF = 0.80] | Căn cứ: WHO IMCI (2014)"
    },
    {
      "id": "R019",
      "name": "Xác định Hội chứng lỵ",
      "premises": [
        "S112",
        "S113",
        "S114"
      ],
      "conclusion": "HC10",
      "cf": 0.92,
      "description": "IF Đau quặn bụng (S112) AND Mót rặn (S113) AND Phân nhầy máu (S114) THEN Hội chứng lỵ (HC10) [CF = 0.92] | Căn cứ: QĐ 5642/QĐ-BYT (2015)"
    },
    {
      "id": "R020",
      "name": "Xác định Hội chứng viêm phổi lâm sàng",
      "premises": [
        "S001",
        "S025",
        "S045"
      ],
      "conclusion": "HC11",
      "cf": 0.85,
      "description": "IF Sốt (≥ 38°C) (S001) AND Ho khạc đờm (S025) AND Nghe phổi có ran nổ (S045) THEN Hội chứng viêm phổi lâm sàng (HC11) [CF = 0.85] | Căn cứ: QĐ 4815/QĐ-BYT (2020)"
    },
    {
      "id": "R021",
      "name": "Xác định Hội chứng viêm phổi lâm sàng",
      "premises": [
        "S001",
        "S041",
        "S045"
      ],
      "conclusion": "HC11",
      "cf": 0.8,
      "description": "IF Sốt (≥ 38°C) (S001) AND Thở nhanh (theo tuổi; người lớn ≥ 22 lần/phút) (S041) AND Nghe phổi có ran nổ (S045) THEN Hội chứng viêm phổi lâm sàng (HC11) [CF = 0.80] | Căn cứ: QĐ 4815/QĐ-BYT (2020)"
    },
    {
      "id": "R022",
      "name": "Xác định Hội chứng vàng da",
      "premises": [
        "S106",
        "S107"
      ],
      "conclusion": "HC12",
      "cf": 0.9,
      "description": "IF Vàng da, vàng mắt (S106) AND Nước tiểu sẫm màu (S107) THEN Hội chứng vàng da (HC12) [CF = 0.90] | Căn cứ: QĐ 3310/QĐ-BYT (2019)"
    },
    {
      "id": "R023",
      "name": "Xác định Hội chứng vàng da",
      "premises": [
        "S106"
      ],
      "conclusion": "HC12",
      "cf": 0.7,
      "description": "IF Vàng da, vàng mắt (S106) THEN Hội chứng vàng da (HC12) [CF = 0.70] | Căn cứ: QĐ 3310/QĐ-BYT (2019)"
    },
    {
      "id": "R024",
      "name": "Xác định Hội chứng màng não",
      "premises": [
        "S177",
        "S156",
        "S080"
      ],
      "conclusion": "HC13",
      "cf": 0.9,
      "description": "IF Cứng gáy (S177) AND Đau đầu (S156) AND Nôn vọt (S080) THEN Hội chứng màng não (HC13) [CF = 0.90] | Căn cứ: QĐ 5642/QĐ-BYT (2015)"
    },
    {
      "id": "R025",
      "name": "Xác định Hội chứng màng não",
      "premises": [
        "S177",
        "S178"
      ],
      "conclusion": "HC13",
      "cf": 0.92,
      "description": "IF Cứng gáy (S177) AND Dấu hiệu Kernig / Brudzinski dương tính (S178) THEN Hội chứng màng não (HC13) [CF = 0.92] | Căn cứ: QĐ 5642/QĐ-BYT (2015)"
    },
    {
      "id": "R026",
      "name": "Xác định Sàng lọc nhiễm khuẩn huyết: qSOFA ≥ 2",
      "premises": [
        "S041",
        "S170"
      ],
      "conclusion": "HC14",
      "cf": 0.85,
      "description": "IF Thở nhanh (theo tuổi; người lớn ≥ 22 lần/phút) (S041) AND Rối loạn ý thức (lơ mơ, lú lẫn, hôn mê) (S170) THEN Sàng lọc nhiễm khuẩn huyết: qSOFA ≥ 2 (HC14) [CF = 0.85] | Căn cứ: Sepsis-3 (2016)"
    },
    {
      "id": "R027",
      "name": "Xác định Sàng lọc nhiễm khuẩn huyết: qSOFA ≥ 2",
      "premises": [
        "S041",
        "S207"
      ],
      "conclusion": "HC14",
      "cf": 0.85,
      "description": "IF Thở nhanh (theo tuổi; người lớn ≥ 22 lần/phút) (S041) AND Huyết áp tâm thu ≤ 100 mmHg (S207) THEN Sàng lọc nhiễm khuẩn huyết: qSOFA ≥ 2 (HC14) [CF = 0.85] | Căn cứ: Sepsis-3 (2016)"
    },
    {
      "id": "R028",
      "name": "Xác định Sàng lọc nhiễm khuẩn huyết: qSOFA ≥ 2",
      "premises": [
        "S170",
        "S207"
      ],
      "conclusion": "HC14",
      "cf": 0.85,
      "description": "IF Rối loạn ý thức (lơ mơ, lú lẫn, hôn mê) (S170) AND Huyết áp tâm thu ≤ 100 mmHg (S207) THEN Sàng lọc nhiễm khuẩn huyết: qSOFA ≥ 2 (HC14) [CF = 0.85] | Căn cứ: Sepsis-3 (2016)"
    },
    {
      "id": "R029",
      "name": "Xác định Hội chứng nghi huyết khối tĩnh mạch sâu (Wells)",
      "premises": [
        "S216",
        "S314"
      ],
      "conclusion": "HC15",
      "cf": 0.8,
      "description": "IF Sưng, đau, nóng một bên chân (S216) AND Bất động lâu, phẫu thuật hoặc ung thư gần đây (S314) THEN Hội chứng nghi huyết khối tĩnh mạch sâu (Wells) (HC15) [CF = 0.80] | Căn cứ: NICE NG158 (2020)"
    },
    {
      "id": "R030",
      "name": "Xác định Hội chứng nghi huyết khối tĩnh mạch sâu (Wells)",
      "premises": [
        "S216",
        "S363"
      ],
      "conclusion": "HC15",
      "cf": 0.75,
      "description": "IF Sưng, đau, nóng một bên chân (S216) AND D-dimer tăng (S363) THEN Hội chứng nghi huyết khối tĩnh mạch sâu (Wells) (HC15) [CF = 0.75] | Căn cứ: NICE NG158 (2020)"
    },
    {
      "id": "R031",
      "name": "Xác định Hội chứng suy tim lâm sàng",
      "premises": [
        "S037",
        "S212",
        "S213"
      ],
      "conclusion": "HC16",
      "cf": 0.88,
      "description": "IF Khó thở khi gắng sức (S037) AND Phù chân (S212) AND Tĩnh mạch cổ nổi (S213) THEN Hội chứng suy tim lâm sàng (HC16) [CF = 0.88] | Căn cứ: QĐ 1762/QĐ-BYT (2020)"
    },
    {
      "id": "R032",
      "name": "Xác định Hội chứng suy tim lâm sàng",
      "premises": [
        "S210",
        "S212"
      ],
      "conclusion": "HC16",
      "cf": 0.8,
      "description": "IF Khó thở khi nằm, phải kê cao gối (S210) AND Phù chân (S212) THEN Hội chứng suy tim lâm sàng (HC16) [CF = 0.80] | Căn cứ: QĐ 1762/QĐ-BYT (2020)"
    },
    {
      "id": "R033",
      "name": "Xác định Hội chứng thần kinh khu trú (FAST)",
      "premises": [
        "S186",
        "S185"
      ],
      "conclusion": "HC17",
      "cf": 0.92,
      "description": "IF Méo miệng (S186) AND Yếu, liệt nửa người (S185) THEN Hội chứng thần kinh khu trú (FAST) (HC17) [CF = 0.92] | Căn cứ: QĐ 5331/QĐ-BYT (2020)"
    },
    {
      "id": "R034",
      "name": "Xác định Hội chứng thần kinh khu trú (FAST)",
      "premises": [
        "S187",
        "S185"
      ],
      "conclusion": "HC17",
      "cf": 0.9,
      "description": "IF Nói khó, nói ngọng (S187) AND Yếu, liệt nửa người (S185) THEN Hội chứng thần kinh khu trú (FAST) (HC17) [CF = 0.90] | Căn cứ: QĐ 5331/QĐ-BYT (2020)"
    },
    {
      "id": "R035",
      "name": "Xác định Hội chứng thần kinh khu trú (FAST)",
      "premises": [
        "S186",
        "S187"
      ],
      "conclusion": "HC17",
      "cf": 0.88,
      "description": "IF Méo miệng (S186) AND Nói khó, nói ngọng (S187) THEN Hội chứng thần kinh khu trú (FAST) (HC17) [CF = 0.88] | Căn cứ: QĐ 5331/QĐ-BYT (2020)"
    },
    {
      "id": "R036",
      "name": "Xác định Hội chứng phản vệ",
      "premises": [
        "S136",
        "S035",
        "S299"
      ],
      "conclusion": "HC18",
      "cf": 0.92,
      "description": "IF Sẩn phù ngứa, xuất hiện và mất đi trong 24 giờ (S136) AND Khó thở (S035) AND Vừa tiếp xúc dị nguyên (thuốc, thức ăn, côn trùng đốt, phấn hoa) (S299) THEN Hội chứng phản vệ (HC18) [CF = 0.92] | Căn cứ: TT 51/2017/TT-BYT"
    },
    {
      "id": "R037",
      "name": "Xác định Hội chứng phản vệ",
      "premises": [
        "S136",
        "S206",
        "S299"
      ],
      "conclusion": "HC18",
      "cf": 0.95,
      "description": "IF Sẩn phù ngứa, xuất hiện và mất đi trong 24 giờ (S136) AND Tụt huyết áp (HA tâm thu < 90 mmHg) (S206) AND Vừa tiếp xúc dị nguyên (thuốc, thức ăn, côn trùng đốt, phấn hoa) (S299) THEN Hội chứng phản vệ (HC18) [CF = 0.95] | Căn cứ: TT 51/2017/TT-BYT"
    },
    {
      "id": "R038",
      "name": "Xác định Hội chứng xuất huyết tiêu hóa trên",
      "premises": [
        "S103"
      ],
      "conclusion": "HC19",
      "cf": 0.9,
      "description": "IF Nôn ra máu, đi ngoài phân đen như bã cà phê (S103) THEN Hội chứng xuất huyết tiêu hóa trên (HC19) [CF = 0.90] | Căn cứ: ACG UGIB 2021"
    },
    {
      "id": "R039",
      "name": "Xác định Hội chứng xuất huyết tiêu hóa trên",
      "premises": [
        "S102",
        "S094"
      ],
      "conclusion": "HC19",
      "cf": 0.85,
      "description": "IF Nôn ra máu hoặc đi ngoài phân đen/máu (S102) AND Đau thượng vị có chu kỳ, liên quan bữa ăn (S094) THEN Hội chứng xuất huyết tiêu hóa trên (HC19) [CF = 0.85] | Căn cứ: ACG UGIB 2021"
    },
    {
      "id": "R040",
      "name": "Xác định Tam chứng Charcot (sốt, đau hạ sườn phải, vàng da)",
      "premises": [
        "S008",
        "S096",
        "S106"
      ],
      "conclusion": "HC20",
      "cf": 0.92,
      "description": "IF Ớn lạnh, rét run (S008) AND Đau hạ sườn phải (S096) AND Vàng da, vàng mắt (S106) THEN Tam chứng Charcot (sốt, đau hạ sườn phải, vàng da) (HC20) [CF = 0.92] | Căn cứ: Tokyo Guidelines 2018"
    },
    {
      "id": "R041",
      "name": "Xác định Tam chứng Charcot (sốt, đau hạ sườn phải, vàng da)",
      "premises": [
        "S001",
        "S096",
        "S106"
      ],
      "conclusion": "HC20",
      "cf": 0.9,
      "description": "IF Sốt (≥ 38°C) (S001) AND Đau hạ sườn phải (S096) AND Vàng da, vàng mắt (S106) THEN Tam chứng Charcot (sốt, đau hạ sườn phải, vàng da) (HC20) [CF = 0.90] | Căn cứ: Tokyo Guidelines 2018"
    },
    {
      "id": "R042",
      "name": "Xác định Hội chứng tăng đường huyết",
      "premises": [
        "S219",
        "S220"
      ],
      "conclusion": "HC21",
      "cf": 0.88,
      "description": "IF Khát nhiều, uống nhiều, tiểu nhiều (S219) AND Ăn nhiều nhưng gầy sút (S220) THEN Hội chứng tăng đường huyết (HC21) [CF = 0.88] | Căn cứ: QĐ 5481/QĐ-BYT (2020)"
    },
    {
      "id": "R043",
      "name": "Xác định Hội chứng tăng đường huyết",
      "premises": [
        "S219",
        "S011"
      ],
      "conclusion": "HC21",
      "cf": 0.82,
      "description": "IF Khát nhiều, uống nhiều, tiểu nhiều (S219) AND Sụt cân không rõ nguyên nhân (S011) THEN Hội chứng tăng đường huyết (HC21) [CF = 0.82] | Căn cứ: QĐ 5481/QĐ-BYT (2020)"
    },
    {
      "id": "R044",
      "name": "Xác định Hội chứng nhiễm độc giáp",
      "premises": [
        "S200",
        "S224",
        "S011"
      ],
      "conclusion": "HC22",
      "cf": 0.85,
      "description": "IF Hồi hộp, đánh trống ngực (S200) AND Run tay (S224) AND Sụt cân không rõ nguyên nhân (S011) THEN Hội chứng nhiễm độc giáp (HC22) [CF = 0.85] | Căn cứ: QĐ 3879/QĐ-BYT (2014)"
    },
    {
      "id": "R045",
      "name": "Xác định Hội chứng nhiễm độc giáp",
      "premises": [
        "S225",
        "S224",
        "S202"
      ],
      "conclusion": "HC22",
      "cf": 0.85,
      "description": "IF Sợ nóng, ra nhiều mồ hôi (S225) AND Run tay (S224) AND Nhịp tim nhanh (S202) THEN Hội chứng nhiễm độc giáp (HC22) [CF = 0.85] | Căn cứ: QĐ 3879/QĐ-BYT (2014)"
    },
    {
      "id": "R046",
      "name": "Xác định Hội chứng suy giáp",
      "premises": [
        "S010",
        "S228",
        "S229"
      ],
      "conclusion": "HC23",
      "cf": 0.82,
      "description": "IF Mệt mỏi, chán ăn (S010) AND Sợ lạnh (S228) AND Tăng cân, táo bón (S229) THEN Hội chứng suy giáp (HC23) [CF = 0.82] | Căn cứ: QĐ 3879/QĐ-BYT (2014)"
    },
    {
      "id": "R047",
      "name": "Xác định Hội chứng suy giáp",
      "premises": [
        "S228",
        "S138",
        "S229"
      ],
      "conclusion": "HC23",
      "cf": 0.8,
      "description": "IF Sợ lạnh (S228) AND Da khô (S138) AND Tăng cân, táo bón (S229) THEN Hội chứng suy giáp (HC23) [CF = 0.80] | Căn cứ: QĐ 3879/QĐ-BYT (2014)"
    },
    {
      "id": "R048",
      "name": "Xác định Hội chứng viêm khớp",
      "premises": [
        "S236",
        "S238"
      ],
      "conclusion": "HC24",
      "cf": 0.85,
      "description": "IF Sưng đau nhiều khớp (S236) AND Cứng khớp buổi sáng kéo dài trên 1 giờ (S238) THEN Hội chứng viêm khớp (HC24) [CF = 0.85] | Căn cứ: QĐ 361/QĐ-BYT (2014)"
    },
    {
      "id": "R049",
      "name": "Xác định Hội chứng viêm khớp",
      "premises": [
        "S236",
        "S412"
      ],
      "conclusion": "HC24",
      "cf": 0.85,
      "description": "IF Sưng đau nhiều khớp (S236) AND CRP hoặc tốc độ máu lắng tăng (S412) THEN Hội chứng viêm khớp (HC24) [CF = 0.85] | Căn cứ: QĐ 361/QĐ-BYT (2014)"
    },
    {
      "id": "R050",
      "name": "Xác định Hội chứng nhiễm khuẩn tiết niệu dưới (hội chứng bàng quang)",
      "premises": [
        "S252",
        "S253"
      ],
      "conclusion": "HC25",
      "cf": 0.85,
      "description": "IF Tiểu buốt (S252) AND Tiểu rắt, tiểu gấp (S253) THEN Hội chứng nhiễm khuẩn tiết niệu dưới (hội chứng bàng quang) (HC25) [CF = 0.85] | Căn cứ: QĐ 3931/QĐ-BYT (2015)"
    },
    {
      "id": "R051",
      "name": "Xác định Hội chứng nhiễm khuẩn tiết niệu dưới (hội chứng bàng quang)",
      "premises": [
        "S252",
        "S254"
      ],
      "conclusion": "HC25",
      "cf": 0.82,
      "description": "IF Tiểu buốt (S252) AND Nước tiểu đục (S254) THEN Hội chứng nhiễm khuẩn tiết niệu dưới (hội chứng bàng quang) (HC25) [CF = 0.82] | Căn cứ: QĐ 3931/QĐ-BYT (2015)"
    },
    {
      "id": "R052",
      "name": "Xác định Hội chứng phù",
      "premises": [
        "S261",
        "S212"
      ],
      "conclusion": "HC26",
      "cf": 0.85,
      "description": "IF Phù mặt, mi mắt (rõ buổi sáng) (S261) AND Phù chân (S212) THEN Hội chứng phù (HC26) [CF = 0.85] | Căn cứ: QĐ 3931/QĐ-BYT (2015)"
    },
    {
      "id": "R053",
      "name": "Xác định Hội chứng phù",
      "premises": [
        "S262"
      ],
      "conclusion": "HC26",
      "cf": 0.9,
      "description": "IF Phù toàn thân (S262) THEN Hội chứng phù (HC26) [CF = 0.90] | Căn cứ: QĐ 3931/QĐ-BYT (2015)"
    },
    {
      "id": "R054",
      "name": "Xác định Hội chứng mắt đỏ kèm giảm thị lực (dấu hiệu nguy hiểm)",
      "premises": [
        "S263",
        "S268",
        "S269"
      ],
      "conclusion": "HC27",
      "cf": 0.92,
      "description": "IF Mắt đỏ (S263) AND Nhìn mờ, giảm thị lực (S268) AND Đau nhức mắt (S269) THEN Hội chứng mắt đỏ kèm giảm thị lực (dấu hiệu nguy hiểm) (HC27) [CF = 0.92] | Căn cứ: QĐ 40/QĐ-BYT (2015)"
    },
    {
      "id": "R055",
      "name": "Xác định Hội chứng mắt đỏ kèm giảm thị lực (dấu hiệu nguy hiểm)",
      "premises": [
        "S263",
        "S268"
      ],
      "conclusion": "HC27",
      "cf": 0.8,
      "description": "IF Mắt đỏ (S263) AND Nhìn mờ, giảm thị lực (S268) THEN Hội chứng mắt đỏ kèm giảm thị lực (dấu hiệu nguy hiểm) (HC27) [CF = 0.80] | Căn cứ: QĐ 40/QĐ-BYT (2015)"
    },
    {
      "id": "R056",
      "name": "Sốt xuất huyết Dengue: Ca nghi ngờ: vùng dịch + sốt cao đột ngột + đau hốc mắt, đau cơ",
      "premises": [
        "S288",
        "S002",
        "S157",
        "S015"
      ],
      "conclusion": "D001",
      "cf": 0.7,
      "description": "IF Sống/đến vùng có sốt xuất huyết lưu hành hoặc đang có dịch (S288) AND Sốt cao đột ngột (39 - 40°C) (S002) AND Đau nhức hai hốc mắt (S157) AND Đau mỏi cơ toàn thân (S015) THEN Sốt xuất huyết Dengue (D001) [CF = 0.70] | Căn cứ: QĐ 2760/QĐ-BYT (2023)"
    },
    {
      "id": "R057",
      "name": "Sốt xuất huyết Dengue: Sốt cao + xuất huyết dưới da + tiểu cầu giảm",
      "premises": [
        "S002",
        "S117",
        "S333"
      ],
      "conclusion": "D001",
      "cf": 0.85,
      "description": "IF Sốt cao đột ngột (39 - 40°C) (S002) AND Chấm/nốt xuất huyết dưới da, chảy máu cam, chảy máu chân răng (S117) AND Tiểu cầu giảm (≤ 100.000/mm³) (S333) THEN Sốt xuất huyết Dengue (D001) [CF = 0.85] | Căn cứ: QĐ 2760/QĐ-BYT (2023)"
    },
    {
      "id": "R058",
      "name": "Sốt xuất huyết Dengue: Ca xác định: sốt + NS1 Dengue dương tính",
      "premises": [
        "S002",
        "S332"
      ],
      "conclusion": "D001",
      "cf": 0.95,
      "description": "IF Sốt cao đột ngột (39 - 40°C) (S002) AND NS1 kháng nguyên Dengue dương tính (S332) THEN Sốt xuất huyết Dengue (D001) [CF = 0.95] | Căn cứ: QĐ 2760/QĐ-BYT (2023)"
    },
    {
      "id": "R059",
      "name": "Sốt xuất huyết Dengue: Hội chứng sốt vi rút + xuất huyết dưới da",
      "premises": [
        "HC01",
        "S117"
      ],
      "conclusion": "D001",
      "cf": 0.85,
      "description": "IF Hội chứng sốt cấp nhiễm vi rút (HC01) AND Chấm/nốt xuất huyết dưới da, chảy máu cam, chảy máu chân răng (S117) THEN Sốt xuất huyết Dengue (D001) [CF = 0.85] | Căn cứ: QĐ 2760/QĐ-BYT (2023)"
    },
    {
      "id": "R060",
      "name": "Sốt xuất huyết Dengue: Ca nghi ngờ Dengue + bạch cầu giảm",
      "premises": [
        "HC02",
        "S334"
      ],
      "conclusion": "D001",
      "cf": 0.8,
      "description": "IF Ca nghi ngờ sốt xuất huyết Dengue (HC02) AND Bạch cầu giảm (S334) THEN Sốt xuất huyết Dengue (D001) [CF = 0.80] | Căn cứ: QĐ 2760/QĐ-BYT (2023)"
    },
    {
      "id": "R061",
      "name": "Sốt xuất huyết Dengue có dấu hiệu cảnh báo: Ca nghi Dengue + đau bụng/ấn đau vùng gan",
      "premises": [
        "HC02",
        "S089"
      ],
      "conclusion": "D002",
      "cf": 0.85,
      "description": "IF Ca nghi ngờ sốt xuất huyết Dengue (HC02) AND Đau bụng vùng gan / ấn đau vùng gan (S089) THEN Sốt xuất huyết Dengue có dấu hiệu cảnh báo (D002) [CF = 0.85] | Căn cứ: QĐ 2760/QĐ-BYT (2023)"
    },
    {
      "id": "R062",
      "name": "Sốt xuất huyết Dengue có dấu hiệu cảnh báo: Ca nghi Dengue + nôn nhiều",
      "premises": [
        "HC02",
        "S079"
      ],
      "conclusion": "D002",
      "cf": 0.8,
      "description": "IF Ca nghi ngờ sốt xuất huyết Dengue (HC02) AND Nôn nhiều lần (S079) THEN Sốt xuất huyết Dengue có dấu hiệu cảnh báo (D002) [CF = 0.80] | Căn cứ: QĐ 2760/QĐ-BYT (2023)"
    },
    {
      "id": "R063",
      "name": "Sốt xuất huyết Dengue có dấu hiệu cảnh báo: Ca nghi Dengue + xuất huyết niêm mạc",
      "premises": [
        "HC02",
        "S118"
      ],
      "conclusion": "D002",
      "cf": 0.85,
      "description": "IF Ca nghi ngờ sốt xuất huyết Dengue (HC02) AND Xuất huyết niêm mạc (lợi, mũi, kinh nguyệt kéo dài) (S118) THEN Sốt xuất huyết Dengue có dấu hiệu cảnh báo (D002) [CF = 0.85] | Căn cứ: QĐ 2760/QĐ-BYT (2023)"
    },
    {
      "id": "R064",
      "name": "Sốt xuất huyết Dengue có dấu hiệu cảnh báo: Ca nghi Dengue + vật vã, li bì",
      "premises": [
        "HC02",
        "S018"
      ],
      "conclusion": "D002",
      "cf": 0.85,
      "description": "IF Ca nghi ngờ sốt xuất huyết Dengue (HC02) AND Vật vã, li bì (S018) THEN Sốt xuất huyết Dengue có dấu hiệu cảnh báo (D002) [CF = 0.85] | Căn cứ: QĐ 2760/QĐ-BYT (2023)"
    },
    {
      "id": "R065",
      "name": "Sốt xuất huyết Dengue có dấu hiệu cảnh báo: Ca nghi Dengue + Hct tăng kèm tiểu cầu giảm nhanh",
      "premises": [
        "HC02",
        "S336"
      ],
      "conclusion": "D002",
      "cf": 0.9,
      "description": "IF Ca nghi ngờ sốt xuất huyết Dengue (HC02) AND Hct tăng kèm tiểu cầu giảm nhanh (S336) THEN Sốt xuất huyết Dengue có dấu hiệu cảnh báo (D002) [CF = 0.90] | Căn cứ: QĐ 2760/QĐ-BYT (2023)"
    },
    {
      "id": "R066",
      "name": "Sốt xuất huyết Dengue nặng: Ca nghi Dengue + hội chứng sốc",
      "premises": [
        "HC02",
        "HC03"
      ],
      "conclusion": "D003",
      "cf": 0.92,
      "description": "IF Ca nghi ngờ sốt xuất huyết Dengue (HC02) AND Hội chứng sốc (HC03) THEN Sốt xuất huyết Dengue nặng (D003) [CF = 0.92] | Căn cứ: QĐ 2760/QĐ-BYT (2023)"
    },
    {
      "id": "R067",
      "name": "Sốt xuất huyết Dengue nặng: Ca nghi Dengue + xuất huyết tiêu hóa",
      "premises": [
        "HC02",
        "S102"
      ],
      "conclusion": "D003",
      "cf": 0.88,
      "description": "IF Ca nghi ngờ sốt xuất huyết Dengue (HC02) AND Nôn ra máu hoặc đi ngoài phân đen/máu (S102) THEN Sốt xuất huyết Dengue nặng (D003) [CF = 0.88] | Căn cứ: QĐ 2760/QĐ-BYT (2023)"
    },
    {
      "id": "R068",
      "name": "Sốt xuất huyết Dengue nặng: Ca nghi Dengue + AST/ALT ≥ 1000 U/L",
      "premises": [
        "HC02",
        "S338"
      ],
      "conclusion": "D003",
      "cf": 0.85,
      "description": "IF Ca nghi ngờ sốt xuất huyết Dengue (HC02) AND AST hoặc ALT ≥ 1000 U/L (S338) THEN Sốt xuất huyết Dengue nặng (D003) [CF = 0.85] | Căn cứ: QĐ 2760/QĐ-BYT (2023)"
    },
    {
      "id": "R069",
      "name": "Sốt xuất huyết Dengue nặng: Ca nghi Dengue + rối loạn ý thức",
      "premises": [
        "HC02",
        "S170"
      ],
      "conclusion": "D003",
      "cf": 0.85,
      "description": "IF Ca nghi ngờ sốt xuất huyết Dengue (HC02) AND Rối loạn ý thức (lơ mơ, lú lẫn, hôn mê) (S170) THEN Sốt xuất huyết Dengue nặng (D003) [CF = 0.85] | Căn cứ: QĐ 2760/QĐ-BYT (2023)"
    },
    {
      "id": "R070",
      "name": "Cúm mùa: Hội chứng giống cúm + đau cơ + đau đầu",
      "premises": [
        "HC04",
        "S015",
        "S156"
      ],
      "conclusion": "D004",
      "cf": 0.75,
      "description": "IF Hội chứng giống cúm (ILI) (HC04) AND Đau mỏi cơ toàn thân (S015) AND Đau đầu (S156) THEN Cúm mùa (D004) [CF = 0.75] | Căn cứ: QĐ 1840/QĐ-BYT (2025)"
    },
    {
      "id": "R071",
      "name": "Cúm mùa: Sốt cao đột ngột, ớn lạnh, đau cơ, ho khan",
      "premises": [
        "S002",
        "S008",
        "S015",
        "S024"
      ],
      "conclusion": "D004",
      "cf": 0.72,
      "description": "IF Sốt cao đột ngột (39 - 40°C) (S002) AND Ớn lạnh, rét run (S008) AND Đau mỏi cơ toàn thân (S015) AND Ho (ho khan) (S024) THEN Cúm mùa (D004) [CF = 0.72] | Căn cứ: QĐ 1840/QĐ-BYT (2025)"
    },
    {
      "id": "R072",
      "name": "Cúm mùa: Hội chứng giống cúm + tiếp xúc người mắc cúm",
      "premises": [
        "HC04",
        "S291"
      ],
      "conclusion": "D004",
      "cf": 0.78,
      "description": "IF Hội chứng giống cúm (ILI) (HC04) AND Tiếp xúc người mắc cúm (S291) THEN Cúm mùa (D004) [CF = 0.78] | Căn cứ: QĐ 1840/QĐ-BYT (2025)"
    },
    {
      "id": "R073",
      "name": "Cúm mùa: Ca xác định: test nhanh/RT-PCR cúm dương tính",
      "premises": [
        "HC04",
        "S339"
      ],
      "conclusion": "D004",
      "cf": 0.95,
      "description": "IF Hội chứng giống cúm (ILI) (HC04) AND Test nhanh/RT-PCR cúm dương tính (S339) THEN Cúm mùa (D004) [CF = 0.95] | Căn cứ: QĐ 1840/QĐ-BYT (2025)"
    },
    {
      "id": "R074",
      "name": "Cúm mùa: Hội tụ: hội chứng sốt vi rút + viêm hô hấp trên",
      "premises": [
        "HC01",
        "HC05"
      ],
      "conclusion": "D004",
      "cf": 0.7,
      "description": "IF Hội chứng sốt cấp nhiễm vi rút (HC01) AND Hội chứng viêm đường hô hấp trên (HC05) THEN Cúm mùa (D004) [CF = 0.70] | Căn cứ: QĐ 1840/QĐ-BYT (2025)"
    },
    {
      "id": "R075",
      "name": "Bệnh sởi: Sốt + viêm long + ban dát sẩn mọc từ mặt",
      "premises": [
        "S001",
        "HC06",
        "S120"
      ],
      "conclusion": "D005",
      "cf": 0.92,
      "description": "IF Sốt (≥ 38°C) (S001) AND Hội chứng viêm long (ho, chảy mũi, mắt đỏ) (HC06) AND Ban dát sẩn đỏ mọc từ sau tai, mặt lan xuống thân, chi (S120) THEN Bệnh sởi (D005) [CF = 0.92] | Căn cứ: QĐ 1019/QĐ-BYT (2025)"
    },
    {
      "id": "R076",
      "name": "Bệnh sởi: Sốt + hạt Koplik ở niêm mạc má",
      "premises": [
        "S001",
        "S121"
      ],
      "conclusion": "D005",
      "cf": 0.9,
      "description": "IF Sốt (≥ 38°C) (S001) AND Hạt Koplik (chấm trắng nhỏ ở niêm mạc má) (S121) THEN Bệnh sởi (D005) [CF = 0.90] | Căn cứ: QĐ 1019/QĐ-BYT (2025)"
    },
    {
      "id": "R077",
      "name": "Bệnh sởi: Viêm long + sốt ở người chưa tiêm vắc xin sởi",
      "premises": [
        "HC06",
        "S001",
        "S306"
      ],
      "conclusion": "D005",
      "cf": 0.7,
      "description": "IF Hội chứng viêm long (ho, chảy mũi, mắt đỏ) (HC06) AND Sốt (≥ 38°C) (S001) AND Chưa tiêm đủ vắc xin sởi (S306) THEN Bệnh sởi (D005) [CF = 0.70] | Căn cứ: QĐ 1019/QĐ-BYT (2025)"
    },
    {
      "id": "R078",
      "name": "Bệnh sởi: Ca xác định: IgM sởi dương tính",
      "premises": [
        "S001",
        "S120",
        "S341"
      ],
      "conclusion": "D005",
      "cf": 0.97,
      "description": "IF Sốt (≥ 38°C) (S001) AND Ban dát sẩn đỏ mọc từ sau tai, mặt lan xuống thân, chi (S120) AND IgM sởi dương tính (S341) THEN Bệnh sởi (D005) [CF = 0.97] | Căn cứ: QĐ 1019/QĐ-BYT (2025)"
    },
    {
      "id": "R079",
      "name": "Bệnh sởi: Hội chứng sốt vi rút + ban dát sẩn từ mặt",
      "premises": [
        "HC01",
        "S120"
      ],
      "conclusion": "D005",
      "cf": 0.75,
      "description": "IF Hội chứng sốt cấp nhiễm vi rút (HC01) AND Ban dát sẩn đỏ mọc từ sau tai, mặt lan xuống thân, chi (S120) THEN Bệnh sởi (D005) [CF = 0.75] | Căn cứ: QĐ 1019/QĐ-BYT (2025)"
    },
    {
      "id": "R080",
      "name": "Bệnh Rubella: Sốt nhẹ + ban dát sẩn nhỏ + hạch sau tai, chẩm",
      "premises": [
        "S003",
        "S122",
        "S014"
      ],
      "conclusion": "D006",
      "cf": 0.8,
      "description": "IF Sốt nhẹ (37,5 - 38°C) (S003) AND Ban dát sẩn nhỏ, lan nhanh trong 24 giờ (S122) AND Hạch sau tai, vùng chẩm sưng đau (S014) THEN Bệnh Rubella (D006) [CF = 0.80] | Căn cứ: WHO VPD Surveillance Standards (2018)"
    },
    {
      "id": "R081",
      "name": "Bệnh Rubella: Ban + hạch sau tai + đau khớp",
      "premises": [
        "S122",
        "S014",
        "S232"
      ],
      "conclusion": "D006",
      "cf": 0.72,
      "description": "IF Ban dát sẩn nhỏ, lan nhanh trong 24 giờ (S122) AND Hạch sau tai, vùng chẩm sưng đau (S014) AND Đau khớp (S232) THEN Bệnh Rubella (D006) [CF = 0.72] | Căn cứ: WHO VPD Surveillance Standards (2018)"
    },
    {
      "id": "R082",
      "name": "Bệnh Rubella: Ca xác định: IgM Rubella dương tính",
      "premises": [
        "S003",
        "S122",
        "S342"
      ],
      "conclusion": "D006",
      "cf": 0.95,
      "description": "IF Sốt nhẹ (37,5 - 38°C) (S003) AND Ban dát sẩn nhỏ, lan nhanh trong 24 giờ (S122) AND IgM Rubella dương tính (S342) THEN Bệnh Rubella (D006) [CF = 0.95] | Căn cứ: WHO VPD Surveillance Standards (2018)"
    },
    {
      "id": "R083",
      "name": "COVID-19: Ho + đau họng + mất khứu giác/vị giác",
      "premises": [
        "S024",
        "S053",
        "S065"
      ],
      "conclusion": "D007",
      "cf": 0.85,
      "description": "IF Ho (ho khan) (S024) AND Đau rát họng (S053) AND Mất hoặc giảm khứu giác, vị giác (S065) THEN COVID-19 (D007) [CF = 0.85] | Căn cứ: QĐ 250/QĐ-BYT (2022)"
    },
    {
      "id": "R084",
      "name": "COVID-19: Hội chứng giống cúm + mất khứu giác",
      "premises": [
        "HC04",
        "S065"
      ],
      "conclusion": "D007",
      "cf": 0.85,
      "description": "IF Hội chứng giống cúm (ILI) (HC04) AND Mất hoặc giảm khứu giác, vị giác (S065) THEN COVID-19 (D007) [CF = 0.85] | Căn cứ: QĐ 250/QĐ-BYT (2022)"
    },
    {
      "id": "R085",
      "name": "COVID-19: Ca xác định: xét nghiệm SARS-CoV-2 dương tính",
      "premises": [
        "S001",
        "S024",
        "S340"
      ],
      "conclusion": "D007",
      "cf": 0.97,
      "description": "IF Sốt (≥ 38°C) (S001) AND Ho (ho khan) (S024) AND Xét nghiệm SARS-CoV-2 dương tính (S340) THEN COVID-19 (D007) [CF = 0.97] | Căn cứ: QĐ 250/QĐ-BYT (2022)"
    },
    {
      "id": "R086",
      "name": "COVID-19: Sốt + ho + tiếp xúc ca bệnh COVID-19",
      "premises": [
        "S001",
        "S024",
        "S292"
      ],
      "conclusion": "D007",
      "cf": 0.7,
      "description": "IF Sốt (≥ 38°C) (S001) AND Ho (ho khan) (S024) AND Tiếp xúc ca bệnh COVID-19 (S292) THEN COVID-19 (D007) [CF = 0.70] | Căn cứ: QĐ 250/QĐ-BYT (2022)"
    },
    {
      "id": "R087",
      "name": "COVID-19: Hội chứng giống cúm + khó thở + SpO2 giảm",
      "premises": [
        "HC04",
        "S035",
        "S364"
      ],
      "conclusion": "D007",
      "cf": 0.7,
      "description": "IF Hội chứng giống cúm (ILI) (HC04) AND Khó thở (S035) AND SpO2 < 96% (S364) THEN COVID-19 (D007) [CF = 0.70] | Căn cứ: QĐ 250/QĐ-BYT (2022)"
    },
    {
      "id": "R088",
      "name": "Bệnh tay chân miệng: Loét miệng + phỏng nước lòng bàn tay, bàn chân",
      "premises": [
        "S115",
        "S123"
      ],
      "conclusion": "D008",
      "cf": 0.88,
      "description": "IF Loét miệng, nhiệt miệng (S115) AND Phỏng nước ở lòng bàn tay, bàn chân, gối, mông (S123) THEN Bệnh tay chân miệng (D008) [CF = 0.88] | Căn cứ: QĐ 292/QĐ-BYT (2024)"
    },
    {
      "id": "R089",
      "name": "Bệnh tay chân miệng: Sốt + hội chứng phỏng nước tay chân miệng",
      "premises": [
        "S001",
        "HC07"
      ],
      "conclusion": "D008",
      "cf": 0.9,
      "description": "IF Sốt (≥ 38°C) (S001) AND Hội chứng phỏng nước tay - chân - miệng (HC07) THEN Bệnh tay chân miệng (D008) [CF = 0.90] | Căn cứ: QĐ 292/QĐ-BYT (2024)"
    },
    {
      "id": "R090",
      "name": "Bệnh tay chân miệng: Tay chân miệng có giật mình (độ 2a trở lên)",
      "premises": [
        "HC07",
        "S176"
      ],
      "conclusion": "D008",
      "cf": 0.92,
      "description": "IF Hội chứng phỏng nước tay - chân - miệng (HC07) AND Giật mình chới với khi ngủ (S176) THEN Bệnh tay chân miệng (D008) [CF = 0.92] | Căn cứ: QĐ 292/QĐ-BYT (2024)"
    },
    {
      "id": "R091",
      "name": "Bệnh tay chân miệng: Trẻ < 5 tuổi sốt + loét miệng",
      "premises": [
        "S001",
        "S115",
        "S444"
      ],
      "conclusion": "D008",
      "cf": 0.55,
      "description": "IF Sốt (≥ 38°C) (S001) AND Loét miệng, nhiệt miệng (S115) AND Trẻ dưới 5 tuổi (S444) THEN Bệnh tay chân miệng (D008) [CF = 0.55] | Căn cứ: QĐ 292/QĐ-BYT (2024)"
    },
    {
      "id": "R092",
      "name": "Thủy đậu: Sốt nhẹ + phỏng nước nhiều lứa tuổi + ngứa",
      "premises": [
        "S003",
        "S124",
        "S129"
      ],
      "conclusion": "D009",
      "cf": 0.88,
      "description": "IF Sốt nhẹ (37,5 - 38°C) (S003) AND Phỏng nước nhiều lứa tuổi (mới, cũ, đóng vảy) rải rác toàn thân (S124) AND Ngứa da (S129) THEN Thủy đậu (D009) [CF = 0.88] | Căn cứ: QĐ 5642/QĐ-BYT (2015)"
    },
    {
      "id": "R093",
      "name": "Thủy đậu: Phỏng nước nhiều lứa tuổi ở da và niêm mạc",
      "premises": [
        "S124",
        "S125"
      ],
      "conclusion": "D009",
      "cf": 0.8,
      "description": "IF Phỏng nước nhiều lứa tuổi (mới, cũ, đóng vảy) rải rác toàn thân (S124) AND Phỏng nước ở niêm mạc miệng, sinh dục (S125) THEN Thủy đậu (D009) [CF = 0.80] | Căn cứ: QĐ 5642/QĐ-BYT (2015)"
    },
    {
      "id": "R094",
      "name": "Thủy đậu: Phỏng nước + tiếp xúc người mắc thủy đậu/zona",
      "premises": [
        "S124",
        "S296"
      ],
      "conclusion": "D009",
      "cf": 0.85,
      "description": "IF Phỏng nước nhiều lứa tuổi (mới, cũ, đóng vảy) rải rác toàn thân (S124) AND Tiếp xúc người mắc thủy đậu hoặc zona (S296) THEN Thủy đậu (D009) [CF = 0.85] | Căn cứ: QĐ 5642/QĐ-BYT (2015)"
    },
    {
      "id": "R095",
      "name": "Quai bị: Sốt + sưng đau tuyến mang tai",
      "premises": [
        "S001",
        "S076"
      ],
      "conclusion": "D010",
      "cf": 0.88,
      "description": "IF Sốt (≥ 38°C) (S001) AND Sưng đau tuyến mang tai (góc hàm, trước tai) (S076) THEN Quai bị (D010) [CF = 0.88] | Căn cứ: QĐ 5642/QĐ-BYT (2015)"
    },
    {
      "id": "R096",
      "name": "Quai bị: Sưng tuyến mang tai + viêm tinh hoàn",
      "premises": [
        "S076",
        "S452"
      ],
      "conclusion": "D010",
      "cf": 0.85,
      "description": "IF Sưng đau tuyến mang tai (góc hàm, trước tai) (S076) AND Sưng đau tinh hoàn (S452) THEN Quai bị (D010) [CF = 0.85] | Căn cứ: QĐ 5642/QĐ-BYT (2015)"
    },
    {
      "id": "R097",
      "name": "Quai bị: Sưng tuyến mang tai + tiếp xúc người mắc quai bị",
      "premises": [
        "S076",
        "S295"
      ],
      "conclusion": "D010",
      "cf": 0.85,
      "description": "IF Sưng đau tuyến mang tai (góc hàm, trước tai) (S076) AND Tiếp xúc người mắc quai bị (S295) THEN Quai bị (D010) [CF = 0.85] | Căn cứ: QĐ 5642/QĐ-BYT (2015)"
    },
    {
      "id": "R098",
      "name": "Thương hàn: Sốt tăng dần + nhiễm trùng nhiễm độc + mạch nhiệt phân ly",
      "premises": [
        "S005",
        "HC08",
        "S017"
      ],
      "conclusion": "D011",
      "cf": 0.82,
      "description": "IF Sốt kéo dài, tăng dần theo kiểu bậc thang (S005) AND Hội chứng nhiễm trùng nhiễm độc (HC08) AND Mạch nhiệt phân ly (sốt cao nhưng mạch chậm) (S017) THEN Thương hàn (D011) [CF = 0.82] | Căn cứ: QĐ 5642/QĐ-BYT (2015)"
    },
    {
      "id": "R099",
      "name": "Thương hàn: Sốt kéo dài + gan lách to + đào ban",
      "premises": [
        "S005",
        "S104",
        "S154"
      ],
      "conclusion": "D011",
      "cf": 0.8,
      "description": "IF Sốt kéo dài, tăng dần theo kiểu bậc thang (S005) AND Gan to, lách to (S104) AND Đào ban (dát hồng nhỏ ở bụng, ngực) (S154) THEN Thương hàn (D011) [CF = 0.80] | Căn cứ: QĐ 5642/QĐ-BYT (2015)"
    },
    {
      "id": "R100",
      "name": "Thương hàn: Ca xác định: cấy máu/phân Salmonella Typhi",
      "premises": [
        "S005",
        "S348"
      ],
      "conclusion": "D011",
      "cf": 0.97,
      "description": "IF Sốt kéo dài, tăng dần theo kiểu bậc thang (S005) AND Cấy máu/phân có Salmonella Typhi (S348) THEN Thương hàn (D011) [CF = 0.97] | Căn cứ: QĐ 5642/QĐ-BYT (2015)"
    },
    {
      "id": "R101",
      "name": "Thương hàn: Sốt kéo dài + rối loạn tiêu hóa + ăn uống mất vệ sinh",
      "premises": [
        "S005",
        "S085",
        "S303"
      ],
      "conclusion": "D011",
      "cf": 0.6,
      "description": "IF Sốt kéo dài, tăng dần theo kiểu bậc thang (S005) AND Táo bón hoặc tiêu chảy (xen kẽ) (S085) AND Ăn uống thực phẩm, nước không bảo đảm vệ sinh (S303) THEN Thương hàn (D011) [CF = 0.60] | Căn cứ: QĐ 5642/QĐ-BYT (2015)"
    },
    {
      "id": "R102",
      "name": "Bệnh tả: Tiêu chảy phân nước vo gạo + nôn + mất nước",
      "premises": [
        "S081",
        "S078",
        "HC09"
      ],
      "conclusion": "D012",
      "cf": 0.88,
      "description": "IF Tiêu chảy ồ ạt, phân toàn nước như nước vo gạo (S081) AND Nôn (S078) AND Hội chứng mất nước (HC09) THEN Bệnh tả (D012) [CF = 0.88] | Căn cứ: QĐ 4178/QĐ-BYT (2007)"
    },
    {
      "id": "R103",
      "name": "Bệnh tả: Tiêu chảy nước vo gạo + yếu tố dịch tễ tả",
      "premises": [
        "S081",
        "S290"
      ],
      "conclusion": "D012",
      "cf": 0.85,
      "description": "IF Tiêu chảy ồ ạt, phân toàn nước như nước vo gạo (S081) AND Ở/đến vùng có dịch tả, ăn hải sản sống (S290) THEN Bệnh tả (D012) [CF = 0.85] | Căn cứ: QĐ 4178/QĐ-BYT (2007)"
    },
    {
      "id": "R104",
      "name": "Bệnh tả: Ca xác định: cấy phân Vibrio cholerae",
      "premises": [
        "S081",
        "S349"
      ],
      "conclusion": "D012",
      "cf": 0.98,
      "description": "IF Tiêu chảy ồ ạt, phân toàn nước như nước vo gạo (S081) AND Cấy phân có Vibrio cholerae (S349) THEN Bệnh tả (D012) [CF = 0.98] | Căn cứ: QĐ 4178/QĐ-BYT (2007)"
    },
    {
      "id": "R105",
      "name": "Lỵ trực khuẩn: Sốt + hội chứng lỵ",
      "premises": [
        "S001",
        "HC10"
      ],
      "conclusion": "D013",
      "cf": 0.82,
      "description": "IF Sốt (≥ 38°C) (S001) AND Hội chứng lỵ (HC10) THEN Lỵ trực khuẩn (D013) [CF = 0.82] | Căn cứ: QĐ 5642/QĐ-BYT (2015)"
    },
    {
      "id": "R106",
      "name": "Lỵ trực khuẩn: Hội chứng lỵ + đi ngoài nhiều lần, ít phân",
      "premises": [
        "HC10",
        "S084"
      ],
      "conclusion": "D013",
      "cf": 0.72,
      "description": "IF Hội chứng lỵ (HC10) AND Đi ngoài nhiều lần, mỗi lần ít phân (S084) THEN Lỵ trực khuẩn (D013) [CF = 0.72] | Căn cứ: QĐ 5642/QĐ-BYT (2015)"
    },
    {
      "id": "R107",
      "name": "Lỵ trực khuẩn: Ca xác định: cấy phân Shigella",
      "premises": [
        "HC10",
        "S350"
      ],
      "conclusion": "D013",
      "cf": 0.97,
      "description": "IF Hội chứng lỵ (HC10) AND Cấy phân có Shigella (S350) THEN Lỵ trực khuẩn (D013) [CF = 0.97] | Căn cứ: QĐ 5642/QĐ-BYT (2015)"
    },
    {
      "id": "R108",
      "name": "Lỵ amip: Hội chứng lỵ không sốt hoặc sốt nhẹ",
      "premises": [
        "HC10",
        "S009"
      ],
      "conclusion": "D014",
      "cf": 0.72,
      "description": "IF Hội chứng lỵ (HC10) AND Không sốt hoặc chỉ sốt nhẹ (S009) THEN Lỵ amip (D014) [CF = 0.72] | Căn cứ: QĐ 5642/QĐ-BYT (2015)"
    },
    {
      "id": "R109",
      "name": "Lỵ amip: Ca xác định: soi phân thấy amip ăn hồng cầu",
      "premises": [
        "HC10",
        "S351"
      ],
      "conclusion": "D014",
      "cf": 0.95,
      "description": "IF Hội chứng lỵ (HC10) AND Soi phân có amip ăn hồng cầu (S351) THEN Lỵ amip (D014) [CF = 0.95] | Căn cứ: QĐ 5642/QĐ-BYT (2015)"
    },
    {
      "id": "R110",
      "name": "Bạch hầu: Đau họng + giả mạc trắng xám dính ở họng + sốt nhẹ",
      "premises": [
        "S053",
        "S057",
        "S003"
      ],
      "conclusion": "D015",
      "cf": 0.88,
      "description": "IF Đau rát họng (S053) AND Giả mạc trắng ngà/xám, dai, dính ở họng, amidan (S057) AND Sốt nhẹ (37,5 - 38°C) (S003) THEN Bạch hầu (D015) [CF = 0.88] | Căn cứ: QĐ 2957/QĐ-BYT (2020)"
    },
    {
      "id": "R111",
      "name": "Bạch hầu: Giả mạc họng + cổ bạnh",
      "premises": [
        "S057",
        "S058"
      ],
      "conclusion": "D015",
      "cf": 0.92,
      "description": "IF Giả mạc trắng ngà/xám, dai, dính ở họng, amidan (S057) AND Cổ sưng to (cổ bạnh) (S058) THEN Bạch hầu (D015) [CF = 0.92] | Căn cứ: QĐ 2957/QĐ-BYT (2020)"
    },
    {
      "id": "R112",
      "name": "Bạch hầu: Giả mạc họng ở người chưa tiêm đủ vắc xin bạch hầu",
      "premises": [
        "S057",
        "S307"
      ],
      "conclusion": "D015",
      "cf": 0.85,
      "description": "IF Giả mạc trắng ngà/xám, dai, dính ở họng, amidan (S057) AND Chưa tiêm đủ vắc xin bạch hầu (S307) THEN Bạch hầu (D015) [CF = 0.85] | Căn cứ: QĐ 2957/QĐ-BYT (2020)"
    },
    {
      "id": "R113",
      "name": "Bạch hầu: Ca xác định: nuôi cấy/PCR vi khuẩn bạch hầu",
      "premises": [
        "S057",
        "S352"
      ],
      "conclusion": "D015",
      "cf": 0.98,
      "description": "IF Giả mạc trắng ngà/xám, dai, dính ở họng, amidan (S057) AND Nuôi cấy/PCR vi khuẩn bạch hầu dương tính (S352) THEN Bạch hầu (D015) [CF = 0.98] | Căn cứ: QĐ 2957/QĐ-BYT (2020)"
    },
    {
      "id": "R114",
      "name": "Ho gà: Ho ≥ 2 tuần + ho cơn kịch phát + tiếng rít hít vào",
      "premises": [
        "S026",
        "S029",
        "S030"
      ],
      "conclusion": "D016",
      "cf": 0.88,
      "description": "IF Ho kéo dài trên 2 tuần (S026) AND Ho thành cơn kịch phát, liên tiếp (S029) AND Tiếng rít khi hít vào sau cơn ho (S030) THEN Ho gà (D016) [CF = 0.88] | Căn cứ: CDC/CSTE Pertussis 2020"
    },
    {
      "id": "R115",
      "name": "Ho gà: Ho ≥ 2 tuần + nôn sau ho",
      "premises": [
        "S026",
        "S031"
      ],
      "conclusion": "D016",
      "cf": 0.72,
      "description": "IF Ho kéo dài trên 2 tuần (S026) AND Nôn sau cơn ho (S031) THEN Ho gà (D016) [CF = 0.72] | Căn cứ: CDC/CSTE Pertussis 2020"
    },
    {
      "id": "R116",
      "name": "Ho gà: Ho cơn + cơn ngừng thở ở trẻ nhỏ",
      "premises": [
        "S029",
        "S043"
      ],
      "conclusion": "D016",
      "cf": 0.85,
      "description": "IF Ho thành cơn kịch phát, liên tiếp (S029) AND Cơn ngừng thở, tím tái ở trẻ nhỏ (S043) THEN Ho gà (D016) [CF = 0.85] | Căn cứ: CDC/CSTE Pertussis 2020"
    },
    {
      "id": "R117",
      "name": "Ho gà: Ca xác định: PCR Bordetella pertussis dương tính",
      "premises": [
        "S029",
        "S346"
      ],
      "conclusion": "D016",
      "cf": 0.97,
      "description": "IF Ho thành cơn kịch phát, liên tiếp (S029) AND PCR Bordetella pertussis dương tính (S346) THEN Ho gà (D016) [CF = 0.97] | Căn cứ: CDC/CSTE Pertussis 2020"
    },
    {
      "id": "R118",
      "name": "Đậu mùa khỉ (Mpox): Ban mụn nước/mủ + sưng hạch + tiếp xúc ca mpox",
      "premises": [
        "S126",
        "S013",
        "S293"
      ],
      "conclusion": "D017",
      "cf": 0.85,
      "description": "IF Ban tiến triển dát - sẩn - mụn nước - mụn mủ - đóng vảy (S126) AND Sưng nổi hạch (S013) AND Tiếp xúc gần với người nghi mắc mpox trong 21 ngày (S293) THEN Đậu mùa khỉ (Mpox) (D017) [CF = 0.85] | Căn cứ: QĐ 465/QĐ-BYT (2024)"
    },
    {
      "id": "R119",
      "name": "Đậu mùa khỉ (Mpox): Sốt + ban mụn nước/mủ + sưng hạch",
      "premises": [
        "S001",
        "S126",
        "S013"
      ],
      "conclusion": "D017",
      "cf": 0.68,
      "description": "IF Sốt (≥ 38°C) (S001) AND Ban tiến triển dát - sẩn - mụn nước - mụn mủ - đóng vảy (S126) AND Sưng nổi hạch (S013) THEN Đậu mùa khỉ (Mpox) (D017) [CF = 0.68] | Căn cứ: QĐ 465/QĐ-BYT (2024)"
    },
    {
      "id": "R120",
      "name": "Đậu mùa khỉ (Mpox): Ca xác định: PCR mpox dương tính",
      "premises": [
        "S126",
        "S345"
      ],
      "conclusion": "D017",
      "cf": 0.98,
      "description": "IF Ban tiến triển dát - sẩn - mụn nước - mụn mủ - đóng vảy (S126) AND PCR mpox dương tính (S345) THEN Đậu mùa khỉ (Mpox) (D017) [CF = 0.98] | Căn cứ: QĐ 465/QĐ-BYT (2024)"
    },
    {
      "id": "R121",
      "name": "Lao phổi: Ho > 2 tuần + sốt chiều + mồ hôi đêm + sụt cân",
      "premises": [
        "S026",
        "S004",
        "S012",
        "S011"
      ],
      "conclusion": "D018",
      "cf": 0.82,
      "description": "IF Ho kéo dài trên 2 tuần (S026) AND Sốt nhẹ về chiều (S004) AND Ra mồ hôi về đêm (S012) AND Sụt cân không rõ nguyên nhân (S011) THEN Lao phổi (D018) [CF = 0.82] | Căn cứ: QĐ 162/QĐ-BYT (2024)"
    },
    {
      "id": "R122",
      "name": "Lao phổi: Ho > 2 tuần + ho ra máu",
      "premises": [
        "S026",
        "S032"
      ],
      "conclusion": "D018",
      "cf": 0.72,
      "description": "IF Ho kéo dài trên 2 tuần (S026) AND Ho ra máu (S032) THEN Lao phổi (D018) [CF = 0.72] | Căn cứ: QĐ 162/QĐ-BYT (2024)"
    },
    {
      "id": "R123",
      "name": "Lao phổi: Ca xác định: AFB/Xpert MTB đờm dương tính",
      "premises": [
        "S026",
        "S355"
      ],
      "conclusion": "D018",
      "cf": 0.97,
      "description": "IF Ho kéo dài trên 2 tuần (S026) AND AFB/Xpert MTB trong đờm dương tính (S355) THEN Lao phổi (D018) [CF = 0.97] | Căn cứ: QĐ 162/QĐ-BYT (2024)"
    },
    {
      "id": "R124",
      "name": "Lao phổi: Ho kéo dài + tiếp xúc nguồn lao + X-quang tổn thương đỉnh phổi",
      "premises": [
        "S026",
        "S294",
        "S356"
      ],
      "conclusion": "D018",
      "cf": 0.85,
      "description": "IF Ho kéo dài trên 2 tuần (S026) AND Tiếp xúc gần với người mắc lao (S294) AND X-quang tổn thương thâm nhiễm/hang ở đỉnh phổi (S356) THEN Lao phổi (D018) [CF = 0.85] | Căn cứ: QĐ 162/QĐ-BYT (2024)"
    },
    {
      "id": "R125",
      "name": "Viêm phổi mắc phải cộng đồng (người lớn): Hội chứng viêm phổi + X-quang có đám mờ mới",
      "premises": [
        "HC11",
        "S357"
      ],
      "conclusion": "D019",
      "cf": 0.92,
      "description": "IF Hội chứng viêm phổi lâm sàng (HC11) AND X-quang có đám mờ mới ở phổi (S357) THEN Viêm phổi mắc phải cộng đồng (người lớn) (D019) [CF = 0.92] | Căn cứ: QĐ 4815/QĐ-BYT (2020)"
    },
    {
      "id": "R126",
      "name": "Viêm phổi mắc phải cộng đồng (người lớn): Sốt + ho đờm + đau ngực + ran nổ",
      "premises": [
        "S001",
        "S025",
        "S047",
        "S045"
      ],
      "conclusion": "D019",
      "cf": 0.82,
      "description": "IF Sốt (≥ 38°C) (S001) AND Ho khạc đờm (S025) AND Đau ngực tăng khi hít sâu, khi ho (S047) AND Nghe phổi có ran nổ (S045) THEN Viêm phổi mắc phải cộng đồng (người lớn) (D019) [CF = 0.82] | Căn cứ: QĐ 4815/QĐ-BYT (2020)"
    },
    {
      "id": "R127",
      "name": "Viêm phổi mắc phải cộng đồng (người lớn): Hội chứng viêm phổi + bạch cầu tăng",
      "premises": [
        "HC11",
        "S335"
      ],
      "conclusion": "D019",
      "cf": 0.8,
      "description": "IF Hội chứng viêm phổi lâm sàng (HC11) AND Bạch cầu máu tăng (S335) THEN Viêm phổi mắc phải cộng đồng (người lớn) (D019) [CF = 0.80] | Căn cứ: QĐ 4815/QĐ-BYT (2020)"
    },
    {
      "id": "R128",
      "name": "Sốt mò: Sốt + vết loét đóng vảy đen đặc hiệu",
      "premises": [
        "S002",
        "S153"
      ],
      "conclusion": "D020",
      "cf": 0.92,
      "description": "IF Sốt cao đột ngột (39 - 40°C) (S002) AND Vết loét đóng vảy đen ở vùng da ẩm kín (nách, bẹn) (S153) THEN Sốt mò (D020) [CF = 0.92] | Căn cứ: QĐ 5642/QĐ-BYT (2015)"
    },
    {
      "id": "R129",
      "name": "Sốt mò: Sốt + vết loét + sưng hạch gần vết loét",
      "premises": [
        "S001",
        "S153",
        "S013"
      ],
      "conclusion": "D020",
      "cf": 0.9,
      "description": "IF Sốt (≥ 38°C) (S001) AND Vết loét đóng vảy đen ở vùng da ẩm kín (nách, bẹn) (S153) AND Sưng nổi hạch (S013) THEN Sốt mò (D020) [CF = 0.90] | Căn cứ: QĐ 5642/QĐ-BYT (2015)"
    },
    {
      "id": "R130",
      "name": "Sốt mò: Sốt + đi rừng, nương rẫy + sưng hạch",
      "premises": [
        "S002",
        "S301",
        "S013"
      ],
      "conclusion": "D020",
      "cf": 0.6,
      "description": "IF Sốt cao đột ngột (39 - 40°C) (S002) AND Đi rừng, làm nương rẫy, nằm ngồi bãi cỏ (S301) AND Sưng nổi hạch (S013) THEN Sốt mò (D020) [CF = 0.60] | Căn cứ: QĐ 5642/QĐ-BYT (2015)"
    },
    {
      "id": "R131",
      "name": "Bệnh do Leptospira: Sốt + đau cơ bắp chân + xung huyết kết mạc",
      "premises": [
        "S002",
        "S016",
        "S277"
      ],
      "conclusion": "D021",
      "cf": 0.8,
      "description": "IF Sốt cao đột ngột (39 - 40°C) (S002) AND Đau cơ bắp chân dữ dội (S016) AND Xung huyết kết mạc (không có tiết tố) (S277) THEN Bệnh do Leptospira (D021) [CF = 0.80] | Căn cứ: QĐ 5642/QĐ-BYT (2015)"
    },
    {
      "id": "R132",
      "name": "Bệnh do Leptospira: Sốt + đau bắp chân + tiếp xúc nước lũ, bùn",
      "premises": [
        "S002",
        "S016",
        "S298"
      ],
      "conclusion": "D021",
      "cf": 0.78,
      "description": "IF Sốt cao đột ngột (39 - 40°C) (S002) AND Đau cơ bắp chân dữ dội (S016) AND Lội nước lũ, bùn, làm ruộng, tiếp xúc chuột (S298) THEN Bệnh do Leptospira (D021) [CF = 0.78] | Căn cứ: QĐ 5642/QĐ-BYT (2015)"
    },
    {
      "id": "R133",
      "name": "Bệnh do Leptospira: Vàng da + sốt + tiểu ít (thể Weil)",
      "premises": [
        "HC12",
        "S002",
        "S259"
      ],
      "conclusion": "D021",
      "cf": 0.7,
      "description": "IF Hội chứng vàng da (HC12) AND Sốt cao đột ngột (39 - 40°C) (S002) AND Tiểu ít (S259) THEN Bệnh do Leptospira (D021) [CF = 0.70] | Căn cứ: QĐ 5642/QĐ-BYT (2015)"
    },
    {
      "id": "R134",
      "name": "Uốn ván: Cứng hàm + co cứng cơ + có vết thương bẩn",
      "premises": [
        "S180",
        "S181",
        "S305"
      ],
      "conclusion": "D022",
      "cf": 0.92,
      "description": "IF Cứng hàm, khó há miệng (S180) AND Co cứng cơ toàn thân (S181) AND Có vết thương bẩn, vết đâm gần đây (S305) THEN Uốn ván (D022) [CF = 0.92] | Căn cứ: QĐ 5642/QĐ-BYT (2015)"
    },
    {
      "id": "R135",
      "name": "Uốn ván: Cứng hàm + cơn giật khi kích thích",
      "premises": [
        "S180",
        "S182"
      ],
      "conclusion": "D022",
      "cf": 0.88,
      "description": "IF Cứng hàm, khó há miệng (S180) AND Cơn co giật khi bị kích thích (ánh sáng, tiếng động) (S182) THEN Uốn ván (D022) [CF = 0.88] | Căn cứ: QĐ 5642/QĐ-BYT (2015)"
    },
    {
      "id": "R136",
      "name": "Uốn ván: Cứng hàm + vết thương bẩn gần đây",
      "premises": [
        "S180",
        "S305"
      ],
      "conclusion": "D022",
      "cf": 0.75,
      "description": "IF Cứng hàm, khó há miệng (S180) AND Có vết thương bẩn, vết đâm gần đây (S305) THEN Uốn ván (D022) [CF = 0.75] | Căn cứ: QĐ 5642/QĐ-BYT (2015)"
    },
    {
      "id": "R137",
      "name": "Viêm màng não nhiễm khuẩn: Sốt cao + hội chứng màng não",
      "premises": [
        "S002",
        "HC13"
      ],
      "conclusion": "D023",
      "cf": 0.85,
      "description": "IF Sốt cao đột ngột (39 - 40°C) (S002) AND Hội chứng màng não (HC13) THEN Viêm màng não nhiễm khuẩn (D023) [CF = 0.85] | Căn cứ: QĐ 5642/QĐ-BYT (2015)"
    },
    {
      "id": "R138",
      "name": "Viêm màng não nhiễm khuẩn: Hội chứng màng não + dịch não tủy đục, tăng bạch cầu đa nhân",
      "premises": [
        "HC13",
        "S375"
      ],
      "conclusion": "D023",
      "cf": 0.95,
      "description": "IF Hội chứng màng não (HC13) AND Dịch não tủy đục, tăng bạch cầu đa nhân (S375) THEN Viêm màng não nhiễm khuẩn (D023) [CF = 0.95] | Căn cứ: QĐ 5642/QĐ-BYT (2015)"
    },
    {
      "id": "R139",
      "name": "Viêm màng não nhiễm khuẩn: Sốt + hội chứng màng não + ban xuất huyết hoại tử",
      "premises": [
        "S002",
        "HC13",
        "S119"
      ],
      "conclusion": "D023",
      "cf": 0.92,
      "description": "IF Sốt cao đột ngột (39 - 40°C) (S002) AND Hội chứng màng não (HC13) AND Ban xuất huyết hoại tử lan nhanh (S119) THEN Viêm màng não nhiễm khuẩn (D023) [CF = 0.92] | Căn cứ: QĐ 5642/QĐ-BYT (2015)"
    },
    {
      "id": "R140",
      "name": "Viêm não Nhật Bản: Sốt cao + rối loạn ý thức + co giật",
      "premises": [
        "S002",
        "S170",
        "S172"
      ],
      "conclusion": "D024",
      "cf": 0.75,
      "description": "IF Sốt cao đột ngột (39 - 40°C) (S002) AND Rối loạn ý thức (lơ mơ, lú lẫn, hôn mê) (S170) AND Co giật (S172) THEN Viêm não Nhật Bản (D024) [CF = 0.75] | Căn cứ: QĐ 5642/QĐ-BYT (2015)"
    },
    {
      "id": "R141",
      "name": "Viêm não Nhật Bản: Sốt + rối loạn ý thức ở trẻ em mùa hè",
      "premises": [
        "S002",
        "S170",
        "S331"
      ],
      "conclusion": "D024",
      "cf": 0.72,
      "description": "IF Sốt cao đột ngột (39 - 40°C) (S002) AND Rối loạn ý thức (lơ mơ, lú lẫn, hôn mê) (S170) AND Trẻ em, mắc bệnh vào mùa hè (S331) THEN Viêm não Nhật Bản (D024) [CF = 0.72] | Căn cứ: QĐ 5642/QĐ-BYT (2015)"
    },
    {
      "id": "R142",
      "name": "Viêm não Nhật Bản: Ca xác định: IgM viêm não Nhật Bản dịch não tủy dương tính",
      "premises": [
        "S170",
        "S343"
      ],
      "conclusion": "D024",
      "cf": 0.97,
      "description": "IF Rối loạn ý thức (lơ mơ, lú lẫn, hôn mê) (S170) AND IgM viêm não Nhật Bản dịch não tủy dương tính (S343) THEN Viêm não Nhật Bản (D024) [CF = 0.97] | Căn cứ: QĐ 5642/QĐ-BYT (2015)"
    },
    {
      "id": "R143",
      "name": "Viêm não do vi rút Herpes simplex: Sốt + rối loạn hành vi + co giật",
      "premises": [
        "S001",
        "S171",
        "S172"
      ],
      "conclusion": "D025",
      "cf": 0.72,
      "description": "IF Sốt (≥ 38°C) (S001) AND Rối loạn hành vi, tâm thần (S171) AND Co giật (S172) THEN Viêm não do vi rút Herpes simplex (D025) [CF = 0.72] | Căn cứ: QĐ 5642/QĐ-BYT (2015)"
    },
    {
      "id": "R144",
      "name": "Viêm não do vi rút Herpes simplex: Ca xác định: PCR HSV dịch não tủy dương tính",
      "premises": [
        "S001",
        "S170",
        "S347"
      ],
      "conclusion": "D025",
      "cf": 0.97,
      "description": "IF Sốt (≥ 38°C) (S001) AND Rối loạn ý thức (lơ mơ, lú lẫn, hôn mê) (S170) AND PCR HSV dịch não tủy dương tính (S347) THEN Viêm não do vi rút Herpes simplex (D025) [CF = 0.97] | Căn cứ: QĐ 5642/QĐ-BYT (2015)"
    },
    {
      "id": "R145",
      "name": "Nhiễm khuẩn huyết: Sốt rét run + qSOFA ≥ 2",
      "premises": [
        "S002",
        "S008",
        "HC14"
      ],
      "conclusion": "D026",
      "cf": 0.82,
      "description": "IF Sốt cao đột ngột (39 - 40°C) (S002) AND Ớn lạnh, rét run (S008) AND Sàng lọc nhiễm khuẩn huyết: qSOFA ≥ 2 (HC14) THEN Nhiễm khuẩn huyết (D026) [CF = 0.82] | Căn cứ: QĐ 5642/QĐ-BYT (2015)"
    },
    {
      "id": "R146",
      "name": "Nhiễm khuẩn huyết: qSOFA ≥ 2 + có ổ nhiễm khuẩn",
      "premises": [
        "HC14",
        "S442"
      ],
      "conclusion": "D026",
      "cf": 0.85,
      "description": "IF Sàng lọc nhiễm khuẩn huyết: qSOFA ≥ 2 (HC14) AND Có ổ nhiễm khuẩn rõ (phổi, tiết niệu, da, ổ bụng) (S442) THEN Nhiễm khuẩn huyết (D026) [CF = 0.85] | Căn cứ: QĐ 5642/QĐ-BYT (2015)"
    },
    {
      "id": "R147",
      "name": "Nhiễm khuẩn huyết: Sốt + cấy máu dương tính",
      "premises": [
        "S002",
        "S353"
      ],
      "conclusion": "D026",
      "cf": 0.95,
      "description": "IF Sốt cao đột ngột (39 - 40°C) (S002) AND Cấy máu dương tính (S353) THEN Nhiễm khuẩn huyết (D026) [CF = 0.95] | Căn cứ: QĐ 5642/QĐ-BYT (2015)"
    },
    {
      "id": "R148",
      "name": "Nhiễm khuẩn huyết: Sốc + ổ nhiễm khuẩn (sốc nhiễm khuẩn)",
      "premises": [
        "HC03",
        "S442"
      ],
      "conclusion": "D026",
      "cf": 0.88,
      "description": "IF Hội chứng sốc (HC03) AND Có ổ nhiễm khuẩn rõ (phổi, tiết niệu, da, ổ bụng) (S442) THEN Nhiễm khuẩn huyết (D026) [CF = 0.88] | Căn cứ: QĐ 5642/QĐ-BYT (2015)"
    },
    {
      "id": "R149",
      "name": "Bệnh do liên cầu lợn (Streptococcus suis): Sốt + hội chứng màng não + ăn tiết canh/tiếp xúc lợn",
      "premises": [
        "S002",
        "HC13",
        "S302"
      ],
      "conclusion": "D027",
      "cf": 0.85,
      "description": "IF Sốt cao đột ngột (39 - 40°C) (S002) AND Hội chứng màng não (HC13) AND Ăn tiết canh, thịt lợn chưa chín hoặc giết mổ lợn ốm (S302) THEN Bệnh do liên cầu lợn (Streptococcus suis) (D027) [CF = 0.85] | Căn cứ: QĐ 5642/QĐ-BYT (2015)"
    },
    {
      "id": "R150",
      "name": "Bệnh do liên cầu lợn (Streptococcus suis): Sốt + ban xuất huyết hoại tử + ăn tiết canh/tiếp xúc lợn",
      "premises": [
        "S002",
        "S119",
        "S302"
      ],
      "conclusion": "D027",
      "cf": 0.85,
      "description": "IF Sốt cao đột ngột (39 - 40°C) (S002) AND Ban xuất huyết hoại tử lan nhanh (S119) AND Ăn tiết canh, thịt lợn chưa chín hoặc giết mổ lợn ốm (S302) THEN Bệnh do liên cầu lợn (Streptococcus suis) (D027) [CF = 0.85] | Căn cứ: QĐ 5642/QĐ-BYT (2015)"
    },
    {
      "id": "R151",
      "name": "Bệnh do liên cầu lợn (Streptococcus suis): Sốc + ăn tiết canh/tiếp xúc lợn ốm",
      "premises": [
        "HC03",
        "S302"
      ],
      "conclusion": "D027",
      "cf": 0.75,
      "description": "IF Hội chứng sốc (HC03) AND Ăn tiết canh, thịt lợn chưa chín hoặc giết mổ lợn ốm (S302) THEN Bệnh do liên cầu lợn (Streptococcus suis) (D027) [CF = 0.75] | Căn cứ: QĐ 5642/QĐ-BYT (2015)"
    },
    {
      "id": "R152",
      "name": "Viêm gan vi rút B: Vàng da + mệt, chán ăn + HBsAg dương tính",
      "premises": [
        "HC12",
        "S010",
        "S369"
      ],
      "conclusion": "D028",
      "cf": 0.92,
      "description": "IF Hội chứng vàng da (HC12) AND Mệt mỏi, chán ăn (S010) AND HBsAg dương tính (S369) THEN Viêm gan vi rút B (D028) [CF = 0.92] | Căn cứ: QĐ 3310/QĐ-BYT (2019)"
    },
    {
      "id": "R153",
      "name": "Viêm gan vi rút B: HBsAg dương tính kéo dài > 6 tháng (viêm gan B mạn)",
      "premises": [
        "S370"
      ],
      "conclusion": "D028",
      "cf": 0.95,
      "description": "IF HBsAg dương tính kéo dài trên 6 tháng (S370) THEN Viêm gan vi rút B (D028) [CF = 0.95] | Căn cứ: QĐ 3310/QĐ-BYT (2019)"
    },
    {
      "id": "R154",
      "name": "Viêm gan vi rút B: Mệt mỏi + men gan tăng + HBsAg dương tính",
      "premises": [
        "S010",
        "S337",
        "S369"
      ],
      "conclusion": "D028",
      "cf": 0.88,
      "description": "IF Mệt mỏi, chán ăn (S010) AND Men gan (AST/ALT) tăng (S337) AND HBsAg dương tính (S369) THEN Viêm gan vi rút B (D028) [CF = 0.88] | Căn cứ: QĐ 3310/QĐ-BYT (2019)"
    },
    {
      "id": "R155",
      "name": "Viêm gan vi rút C: Anti-HCV + HCV RNA dương tính",
      "premises": [
        "S371",
        "S372"
      ],
      "conclusion": "D029",
      "cf": 0.98,
      "description": "IF Anti-HCV dương tính (S371) AND HCV RNA dương tính (S372) THEN Viêm gan vi rút C (D029) [CF = 0.98] | Căn cứ: QĐ 2855/QĐ-BYT (2024)"
    },
    {
      "id": "R156",
      "name": "Viêm gan vi rút C: Anti-HCV dương tính + yếu tố nguy cơ lây qua đường máu",
      "premises": [
        "S371",
        "S310"
      ],
      "conclusion": "D029",
      "cf": 0.75,
      "description": "IF Anti-HCV dương tính (S371) AND Yếu tố nguy cơ lây qua đường máu (tiêm chích, truyền máu, xăm) (S310) THEN Viêm gan vi rút C (D029) [CF = 0.75] | Căn cứ: QĐ 2855/QĐ-BYT (2024)"
    },
    {
      "id": "R157",
      "name": "Viêm gan vi rút C: Mệt mỏi + men gan tăng + nguy cơ lây qua máu",
      "premises": [
        "S010",
        "S337",
        "S310"
      ],
      "conclusion": "D029",
      "cf": 0.55,
      "description": "IF Mệt mỏi, chán ăn (S010) AND Men gan (AST/ALT) tăng (S337) AND Yếu tố nguy cơ lây qua đường máu (tiêm chích, truyền máu, xăm) (S310) THEN Viêm gan vi rút C (D029) [CF = 0.55] | Căn cứ: QĐ 2855/QĐ-BYT (2024)"
    },
    {
      "id": "R158",
      "name": "Viêm gan vi rút A: Vàng da + sốt nhẹ + chán ăn + ăn uống mất vệ sinh",
      "premises": [
        "HC12",
        "S003",
        "S010",
        "S303"
      ],
      "conclusion": "D030",
      "cf": 0.7,
      "description": "IF Hội chứng vàng da (HC12) AND Sốt nhẹ (37,5 - 38°C) (S003) AND Mệt mỏi, chán ăn (S010) AND Ăn uống thực phẩm, nước không bảo đảm vệ sinh (S303) THEN Viêm gan vi rút A (D030) [CF = 0.70] | Căn cứ: WHO/CDC Hepatitis A"
    },
    {
      "id": "R159",
      "name": "Viêm gan vi rút A: Ca xác định: IgM anti-HAV dương tính",
      "premises": [
        "HC12",
        "S344"
      ],
      "conclusion": "D030",
      "cf": 0.97,
      "description": "IF Hội chứng vàng da (HC12) AND IgM anti-HAV dương tính (S344) THEN Viêm gan vi rút A (D030) [CF = 0.97] | Căn cứ: WHO/CDC Hepatitis A"
    },
    {
      "id": "R160",
      "name": "Nhiễm HIV/AIDS: Nấm miệng + sụt cân + hành vi nguy cơ",
      "premises": [
        "S116",
        "S011",
        "S309"
      ],
      "conclusion": "D031",
      "cf": 0.75,
      "description": "IF Nấm miệng (mảng trắng ở lưỡi, niêm mạc miệng) (S116) AND Sụt cân không rõ nguyên nhân (S011) AND Có hành vi nguy cơ (tiêm chích, quan hệ không an toàn) (S309) THEN Nhiễm HIV/AIDS (D031) [CF = 0.75] | Căn cứ: QĐ 5968/QĐ-BYT (2021)"
    },
    {
      "id": "R161",
      "name": "Nhiễm HIV/AIDS: Sốt > 1 tháng + tiêu chảy kéo dài + sụt cân",
      "premises": [
        "S006",
        "S083",
        "S011"
      ],
      "conclusion": "D031",
      "cf": 0.68,
      "description": "IF Sốt kéo dài trên 1 tháng (S006) AND Tiêu chảy kéo dài trên 1 tháng (S083) AND Sụt cân không rõ nguyên nhân (S011) THEN Nhiễm HIV/AIDS (D031) [CF = 0.68] | Căn cứ: QĐ 5968/QĐ-BYT (2021)"
    },
    {
      "id": "R162",
      "name": "Nhiễm HIV/AIDS: Xét nghiệm khẳng định HIV dương tính",
      "premises": [
        "S373"
      ],
      "conclusion": "D031",
      "cf": 0.99,
      "description": "IF Xét nghiệm khẳng định HIV dương tính (S373) THEN Nhiễm HIV/AIDS (D031) [CF = 0.99] | Căn cứ: QĐ 5968/QĐ-BYT (2021)"
    },
    {
      "id": "R163",
      "name": "Sốt rét: Cơn sốt rét điển hình + ở/đến vùng sốt rét",
      "premises": [
        "S007",
        "S289"
      ],
      "conclusion": "D032",
      "cf": 0.85,
      "description": "IF Cơn sốt điển hình: rét run - sốt nóng - vã mồ hôi (S007) AND Sống/đến vùng sốt rét lưu hành, ngủ rừng (S289) THEN Sốt rét (D032) [CF = 0.85] | Căn cứ: QĐ 3377/QĐ-BYT (2023)"
    },
    {
      "id": "R164",
      "name": "Sốt rét: Sốt + vùng sốt rét + lách to",
      "premises": [
        "S001",
        "S289",
        "S105"
      ],
      "conclusion": "D032",
      "cf": 0.72,
      "description": "IF Sốt (≥ 38°C) (S001) AND Sống/đến vùng sốt rét lưu hành, ngủ rừng (S289) AND Lách to (S105) THEN Sốt rét (D032) [CF = 0.72] | Căn cứ: QĐ 3377/QĐ-BYT (2023)"
    },
    {
      "id": "R165",
      "name": "Sốt rét: Ca xác định: lam máu/test nhanh có ký sinh trùng sốt rét",
      "premises": [
        "S001",
        "S374"
      ],
      "conclusion": "D032",
      "cf": 0.99,
      "description": "IF Sốt (≥ 38°C) (S001) AND Lam máu/test nhanh có ký sinh trùng sốt rét (S374) THEN Sốt rét (D032) [CF = 0.99] | Căn cứ: QĐ 3377/QĐ-BYT (2023)"
    },
    {
      "id": "R166",
      "name": "Sốt rét: Cơn sốt rét + rối loạn ý thức (nghi sốt rét ác tính)",
      "premises": [
        "S007",
        "S170",
        "S289"
      ],
      "conclusion": "D032",
      "cf": 0.85,
      "description": "IF Cơn sốt điển hình: rét run - sốt nóng - vã mồ hôi (S007) AND Rối loạn ý thức (lơ mơ, lú lẫn, hôn mê) (S170) AND Sống/đến vùng sốt rét lưu hành, ngủ rừng (S289) THEN Sốt rét (D032) [CF = 0.85] | Căn cứ: QĐ 3377/QĐ-BYT (2023)"
    },
    {
      "id": "R167",
      "name": "Bệnh dại: Sợ nước, sợ gió + tiền sử bị chó/mèo cắn",
      "premises": [
        "S183",
        "S304"
      ],
      "conclusion": "D033",
      "cf": 0.95,
      "description": "IF Sợ nước, sợ gió, sợ ánh sáng (S183) AND Bị chó, mèo hoặc động vật cắn, cào (S304) THEN Bệnh dại (D033) [CF = 0.95] | Căn cứ: WHO TRS 1012 (2018)"
    },
    {
      "id": "R168",
      "name": "Bệnh dại: Kích động, tăng tiết nước bọt + bị động vật cắn",
      "premises": [
        "S184",
        "S304"
      ],
      "conclusion": "D033",
      "cf": 0.85,
      "description": "IF Kích động, tăng tiết nước bọt (S184) AND Bị chó, mèo hoặc động vật cắn, cào (S304) THEN Bệnh dại (D033) [CF = 0.85] | Căn cứ: WHO TRS 1012 (2018)"
    },
    {
      "id": "R169",
      "name": "Bệnh dại: Sợ nước, sợ gió + kích động, tăng tiết nước bọt",
      "premises": [
        "S183",
        "S184"
      ],
      "conclusion": "D033",
      "cf": 0.82,
      "description": "IF Sợ nước, sợ gió, sợ ánh sáng (S183) AND Kích động, tăng tiết nước bọt (S184) THEN Bệnh dại (D033) [CF = 0.82] | Căn cứ: WHO TRS 1012 (2018)"
    },
    {
      "id": "R170",
      "name": "Zona (Herpes zoster): Mụn nước thành chùm theo khoanh + đau rát vùng da",
      "premises": [
        "S127",
        "S128"
      ],
      "conclusion": "D034",
      "cf": 0.92,
      "description": "IF Mụn nước thành chùm theo một khoanh da một bên cơ thể (S127) AND Đau rát, châm chích vùng da (S128) THEN Zona (Herpes zoster) (D034) [CF = 0.92] | Căn cứ: QĐ 75/QĐ-BYT (2015)"
    },
    {
      "id": "R171",
      "name": "Zona (Herpes zoster): Mụn nước theo khoanh + từng mắc thủy đậu",
      "premises": [
        "S127",
        "S308"
      ],
      "conclusion": "D034",
      "cf": 0.82,
      "description": "IF Mụn nước thành chùm theo một khoanh da một bên cơ thể (S127) AND Đã từng mắc thủy đậu (S308) THEN Zona (Herpes zoster) (D034) [CF = 0.82] | Căn cứ: QĐ 75/QĐ-BYT (2015)"
    },
    {
      "id": "R172",
      "name": "Hen phế quản: Khò khè + khó thở từng cơn + ho về đêm",
      "premises": [
        "S040",
        "S039",
        "S033"
      ],
      "conclusion": "D035",
      "cf": 0.78,
      "description": "IF Khò khè (S040) AND Khó thở từng cơn (S039) AND Ho về đêm hoặc sáng sớm (S033) THEN Hen phế quản (D035) [CF = 0.78] | Căn cứ: QĐ 1851/QĐ-BYT (2020)"
    },
    {
      "id": "R173",
      "name": "Hen phế quản: Khò khè, khó thở khi gặp yếu tố kích phát",
      "premises": [
        "S040",
        "S039",
        "S052"
      ],
      "conclusion": "D035",
      "cf": 0.8,
      "description": "IF Khò khè (S040) AND Khó thở từng cơn (S039) AND Triệu chứng xuất hiện khi gặp lạnh, khói, bụi, gắng sức (S052) THEN Hen phế quản (D035) [CF = 0.80] | Căn cứ: QĐ 1851/QĐ-BYT (2020)"
    },
    {
      "id": "R174",
      "name": "Hen phế quản: Khó thở + test hồi phục phế quản dương tính",
      "premises": [
        "S039",
        "S366"
      ],
      "conclusion": "D035",
      "cf": 0.92,
      "description": "IF Khó thở từng cơn (S039) AND Test hồi phục phế quản dương tính (S366) THEN Hen phế quản (D035) [CF = 0.92] | Căn cứ: QĐ 1851/QĐ-BYT (2020)"
    },
    {
      "id": "R175",
      "name": "Hen phế quản: Khò khè + tiền sử dị ứng + ho về đêm",
      "premises": [
        "S040",
        "S313",
        "S033"
      ],
      "conclusion": "D035",
      "cf": 0.72,
      "description": "IF Khò khè (S040) AND Tiền sử dị ứng bản thân/gia đình (hen, viêm mũi dị ứng, chàm) (S313) AND Ho về đêm hoặc sáng sớm (S033) THEN Hen phế quản (D035) [CF = 0.72] | Căn cứ: QĐ 1851/QĐ-BYT (2020)"
    },
    {
      "id": "R176",
      "name": "Bệnh phổi tắc nghẽn mạn tính (COPD): Ho khạc đờm mạn + khó thở gắng sức + hút thuốc lá",
      "premises": [
        "S027",
        "S037",
        "S311"
      ],
      "conclusion": "D036",
      "cf": 0.8,
      "description": "IF Ho khạc đờm mạn tính (nhiều tháng trong năm) (S027) AND Khó thở khi gắng sức (S037) AND Hút thuốc lá (≥ 10 bao-năm) (S311) THEN Bệnh phổi tắc nghẽn mạn tính (COPD) (D036) [CF = 0.80] | Căn cứ: QĐ 2767/QĐ-BYT (2023)"
    },
    {
      "id": "R177",
      "name": "Bệnh phổi tắc nghẽn mạn tính (COPD): Khó thở + FEV1/FVC sau giãn phế quản < 0,70",
      "premises": [
        "S037",
        "S365"
      ],
      "conclusion": "D036",
      "cf": 0.95,
      "description": "IF Khó thở khi gắng sức (S037) AND Hô hấp ký: FEV1/FVC sau giãn phế quản < 0,70 (S365) THEN Bệnh phổi tắc nghẽn mạn tính (COPD) (D036) [CF = 0.95] | Căn cứ: QĐ 2767/QĐ-BYT (2023)"
    },
    {
      "id": "R178",
      "name": "Bệnh phổi tắc nghẽn mạn tính (COPD): Ho khạc đờm mạn + phơi nhiễm khói bụi + tuổi > 40",
      "premises": [
        "S027",
        "S300",
        "S446"
      ],
      "conclusion": "D036",
      "cf": 0.68,
      "description": "IF Ho khạc đờm mạn tính (nhiều tháng trong năm) (S027) AND Phơi nhiễm khói bếp, bụi nghề nghiệp (S300) AND Tuổi trên 40 (S446) THEN Bệnh phổi tắc nghẽn mạn tính (COPD) (D036) [CF = 0.68] | Căn cứ: QĐ 2767/QĐ-BYT (2023)"
    },
    {
      "id": "R179",
      "name": "Bệnh phổi tắc nghẽn mạn tính (COPD): Đợt cấp: khó thở tăng + đờm mủ ở người hút thuốc",
      "premises": [
        "S027",
        "S038",
        "S034",
        "S311"
      ],
      "conclusion": "D036",
      "cf": 0.78,
      "description": "IF Ho khạc đờm mạn tính (nhiều tháng trong năm) (S027) AND Khó thở tăng hơn bình thường (S038) AND Đờm mủ (vàng, xanh) (S034) AND Hút thuốc lá (≥ 10 bao-năm) (S311) THEN Bệnh phổi tắc nghẽn mạn tính (COPD) (D036) [CF = 0.78] | Căn cứ: QĐ 2767/QĐ-BYT (2023)"
    },
    {
      "id": "R180",
      "name": "Giãn phế quản: Ho đờm mủ nhiều buổi sáng + ho ra máu tái diễn",
      "premises": [
        "S028",
        "S032"
      ],
      "conclusion": "D037",
      "cf": 0.78,
      "description": "IF Ho khạc đờm mủ nhiều, nhất là buổi sáng (S028) AND Ho ra máu (S032) THEN Giãn phế quản (D037) [CF = 0.78] | Căn cứ: QĐ 4235/QĐ-BYT (2012)"
    },
    {
      "id": "R181",
      "name": "Giãn phế quản: Ho đờm mủ + CT ngực thấy giãn phế quản",
      "premises": [
        "S028",
        "S045",
        "S361"
      ],
      "conclusion": "D037",
      "cf": 0.95,
      "description": "IF Ho khạc đờm mủ nhiều, nhất là buổi sáng (S028) AND Nghe phổi có ran nổ (S045) AND CT ngực thấy giãn phế quản (S361) THEN Giãn phế quản (D037) [CF = 0.95] | Căn cứ: QĐ 4235/QĐ-BYT (2012)"
    },
    {
      "id": "R182",
      "name": "Giãn phế quản: Ho đờm mủ kéo dài + ngón tay dùi trống",
      "premises": [
        "S028",
        "S051"
      ],
      "conclusion": "D037",
      "cf": 0.7,
      "description": "IF Ho khạc đờm mủ nhiều, nhất là buổi sáng (S028) AND Ngón tay dùi trống (S051) THEN Giãn phế quản (D037) [CF = 0.70] | Căn cứ: QĐ 4235/QĐ-BYT (2012)"
    },
    {
      "id": "R183",
      "name": "Tràn dịch màng phổi: Đau ngực kiểu màng phổi + hội chứng ba giảm",
      "premises": [
        "S047",
        "S050"
      ],
      "conclusion": "D038",
      "cf": 0.85,
      "description": "IF Đau ngực tăng khi hít sâu, khi ho (S047) AND Gõ đục, rung thanh giảm, rì rào phế nang giảm (hội chứng ba giảm) (S050) THEN Tràn dịch màng phổi (D038) [CF = 0.85] | Căn cứ: QĐ 4235/QĐ-BYT (2012)"
    },
    {
      "id": "R184",
      "name": "Tràn dịch màng phổi: Hội chứng ba giảm + siêu âm/X-quang có dịch màng phổi",
      "premises": [
        "S035",
        "S050",
        "S360"
      ],
      "conclusion": "D038",
      "cf": 0.95,
      "description": "IF Khó thở (S035) AND Gõ đục, rung thanh giảm, rì rào phế nang giảm (hội chứng ba giảm) (S050) AND Siêu âm/X-quang có dịch màng phổi (S360) THEN Tràn dịch màng phổi (D038) [CF = 0.95] | Căn cứ: QĐ 4235/QĐ-BYT (2012)"
    },
    {
      "id": "R185",
      "name": "Tràn khí màng phổi: Đau ngực đột ngột + khó thở + tam chứng Galliard",
      "premises": [
        "S048",
        "S036",
        "S049"
      ],
      "conclusion": "D039",
      "cf": 0.92,
      "description": "IF Đau ngực đột ngột một bên như dao đâm (S048) AND Khó thở xuất hiện đột ngột (S036) AND Gõ vang, rung thanh mất, rì rào phế nang mất (tam chứng Galliard) (S049) THEN Tràn khí màng phổi (D039) [CF = 0.92] | Căn cứ: QĐ 4235/QĐ-BYT (2012)"
    },
    {
      "id": "R186",
      "name": "Tràn khí màng phổi: Đau ngực đột ngột + khó thở ở nam trẻ, gầy cao",
      "premises": [
        "S048",
        "S036",
        "S450"
      ],
      "conclusion": "D039",
      "cf": 0.65,
      "description": "IF Đau ngực đột ngột một bên như dao đâm (S048) AND Khó thở xuất hiện đột ngột (S036) AND Nam giới trẻ, thể trạng gầy cao (S450) THEN Tràn khí màng phổi (D039) [CF = 0.65] | Căn cứ: QĐ 4235/QĐ-BYT (2012)"
    },
    {
      "id": "R187",
      "name": "Tràn khí màng phổi: X-quang có hình ảnh tràn khí màng phổi",
      "premises": [
        "S036",
        "S359"
      ],
      "conclusion": "D039",
      "cf": 0.97,
      "description": "IF Khó thở xuất hiện đột ngột (S036) AND X-quang có hình ảnh tràn khí màng phổi (S359) THEN Tràn khí màng phổi (D039) [CF = 0.97] | Căn cứ: QĐ 4235/QĐ-BYT (2012)"
    },
    {
      "id": "R188",
      "name": "Thuyên tắc phổi: Khó thở đột ngột + đau ngực + bất động/phẫu thuật gần đây",
      "premises": [
        "S036",
        "S047",
        "S314"
      ],
      "conclusion": "D040",
      "cf": 0.72,
      "description": "IF Khó thở xuất hiện đột ngột (S036) AND Đau ngực tăng khi hít sâu, khi ho (S047) AND Bất động lâu, phẫu thuật hoặc ung thư gần đây (S314) THEN Thuyên tắc phổi (D040) [CF = 0.72] | Căn cứ: ESC PE Guidelines 2019"
    },
    {
      "id": "R189",
      "name": "Thuyên tắc phổi: Khó thở đột ngột + dấu hiệu huyết khối tĩnh mạch sâu",
      "premises": [
        "S036",
        "HC15"
      ],
      "conclusion": "D040",
      "cf": 0.82,
      "description": "IF Khó thở xuất hiện đột ngột (S036) AND Hội chứng nghi huyết khối tĩnh mạch sâu (Wells) (HC15) THEN Thuyên tắc phổi (D040) [CF = 0.82] | Căn cứ: ESC PE Guidelines 2019"
    },
    {
      "id": "R190",
      "name": "Thuyên tắc phổi: CT động mạch phổi thấy huyết khối",
      "premises": [
        "S036",
        "S363",
        "S362"
      ],
      "conclusion": "D040",
      "cf": 0.97,
      "description": "IF Khó thở xuất hiện đột ngột (S036) AND D-dimer tăng (S363) AND CT động mạch phổi thấy huyết khối (S362) THEN Thuyên tắc phổi (D040) [CF = 0.97] | Căn cứ: ESC PE Guidelines 2019"
    },
    {
      "id": "R191",
      "name": "Thuyên tắc phổi: Khó thở + tim nhanh + ho ra máu + yếu tố nguy cơ",
      "premises": [
        "S036",
        "S202",
        "S032",
        "S314"
      ],
      "conclusion": "D040",
      "cf": 0.75,
      "description": "IF Khó thở xuất hiện đột ngột (S036) AND Nhịp tim nhanh (S202) AND Ho ra máu (S032) AND Bất động lâu, phẫu thuật hoặc ung thư gần đây (S314) THEN Thuyên tắc phổi (D040) [CF = 0.75] | Căn cứ: ESC PE Guidelines 2019"
    },
    {
      "id": "R192",
      "name": "Viêm phế quản cấp: Ho đờm + sốt nhẹ + ran rít, ran ngáy",
      "premises": [
        "S025",
        "S003",
        "S046"
      ],
      "conclusion": "D041",
      "cf": 0.72,
      "description": "IF Ho khạc đờm (S025) AND Sốt nhẹ (37,5 - 38°C) (S003) AND Nghe phổi có ran rít, ran ngáy (S046) THEN Viêm phế quản cấp (D041) [CF = 0.72] | Căn cứ: QĐ 4235/QĐ-BYT (2012)"
    },
    {
      "id": "R193",
      "name": "Viêm phế quản cấp: Ho + ran rít ngáy + X-quang phổi bình thường",
      "premises": [
        "S024",
        "S046",
        "S358"
      ],
      "conclusion": "D041",
      "cf": 0.75,
      "description": "IF Ho (ho khan) (S024) AND Nghe phổi có ran rít, ran ngáy (S046) AND X-quang phổi bình thường (S358) THEN Viêm phế quản cấp (D041) [CF = 0.75] | Căn cứ: QĐ 4235/QĐ-BYT (2012)"
    },
    {
      "id": "R194",
      "name": "Viêm phế quản cấp: Sau viêm hô hấp trên + ho đờm + ran rít ngáy",
      "premises": [
        "HC05",
        "S025",
        "S046"
      ],
      "conclusion": "D041",
      "cf": 0.7,
      "description": "IF Hội chứng viêm đường hô hấp trên (HC05) AND Ho khạc đờm (S025) AND Nghe phổi có ran rít, ran ngáy (S046) THEN Viêm phế quản cấp (D041) [CF = 0.70] | Căn cứ: QĐ 4235/QĐ-BYT (2012)"
    },
    {
      "id": "R195",
      "name": "Viêm tiểu phế quản cấp (trẻ em): Trẻ < 2 tuổi + khò khè + thở nhanh sau viêm hô hấp trên",
      "premises": [
        "S443",
        "S040",
        "S041",
        "HC05"
      ],
      "conclusion": "D042",
      "cf": 0.85,
      "description": "IF Trẻ dưới 2 tuổi (S443) AND Khò khè (S040) AND Thở nhanh (theo tuổi; người lớn ≥ 22 lần/phút) (S041) AND Hội chứng viêm đường hô hấp trên (HC05) THEN Viêm tiểu phế quản cấp (trẻ em) (D042) [CF = 0.85] | Căn cứ: QĐ 3312/QĐ-BYT (2015)"
    },
    {
      "id": "R196",
      "name": "Viêm tiểu phế quản cấp (trẻ em): Trẻ < 2 tuổi + khò khè + rút lõm lồng ngực",
      "premises": [
        "S443",
        "S040",
        "S042"
      ],
      "conclusion": "D042",
      "cf": 0.8,
      "description": "IF Trẻ dưới 2 tuổi (S443) AND Khò khè (S040) AND Rút lõm lồng ngực (S042) THEN Viêm tiểu phế quản cấp (trẻ em) (D042) [CF = 0.80] | Căn cứ: QĐ 3312/QĐ-BYT (2015)"
    },
    {
      "id": "R197",
      "name": "Viêm tiểu phế quản cấp (trẻ em): Trẻ < 2 tuổi + khò khè + test RSV dương tính",
      "premises": [
        "S443",
        "S040",
        "S367"
      ],
      "conclusion": "D042",
      "cf": 0.92,
      "description": "IF Trẻ dưới 2 tuổi (S443) AND Khò khè (S040) AND Test RSV dương tính (S367) THEN Viêm tiểu phế quản cấp (trẻ em) (D042) [CF = 0.92] | Căn cứ: QĐ 3312/QĐ-BYT (2015)"
    },
    {
      "id": "R198",
      "name": "Viêm phổi trẻ em: Trẻ < 5 tuổi + ho + thở nhanh theo tuổi",
      "premises": [
        "S444",
        "S024",
        "S041"
      ],
      "conclusion": "D043",
      "cf": 0.8,
      "description": "IF Trẻ dưới 5 tuổi (S444) AND Ho (ho khan) (S024) AND Thở nhanh (theo tuổi; người lớn ≥ 22 lần/phút) (S041) THEN Viêm phổi trẻ em (D043) [CF = 0.80] | Căn cứ: WHO IMCI (2014)"
    },
    {
      "id": "R199",
      "name": "Viêm phổi trẻ em: Trẻ < 5 tuổi + sốt + thở nhanh + rút lõm lồng ngực",
      "premises": [
        "S444",
        "S001",
        "S041",
        "S042"
      ],
      "conclusion": "D043",
      "cf": 0.88,
      "description": "IF Trẻ dưới 5 tuổi (S444) AND Sốt (≥ 38°C) (S001) AND Thở nhanh (theo tuổi; người lớn ≥ 22 lần/phút) (S041) AND Rút lõm lồng ngực (S042) THEN Viêm phổi trẻ em (D043) [CF = 0.88] | Căn cứ: WHO IMCI (2014)"
    },
    {
      "id": "R200",
      "name": "Viêm phổi trẻ em: Trẻ < 5 tuổi + hội chứng viêm phổi",
      "premises": [
        "S444",
        "HC11"
      ],
      "conclusion": "D043",
      "cf": 0.85,
      "description": "IF Trẻ dưới 5 tuổi (S444) AND Hội chứng viêm phổi lâm sàng (HC11) THEN Viêm phổi trẻ em (D043) [CF = 0.85] | Căn cứ: WHO IMCI (2014)"
    },
    {
      "id": "R201",
      "name": "Viêm họng - viêm amidan cấp: Đau họng + amidan sưng có mủ + sốt + hạch góc hàm (nghi liên cầu)",
      "premises": [
        "S053",
        "S055",
        "S001",
        "S056"
      ],
      "conclusion": "D044",
      "cf": 0.85,
      "description": "IF Đau rát họng (S053) AND Amidan sưng đỏ, có mủ (S055) AND Sốt (≥ 38°C) (S001) AND Hạch góc hàm sưng đau (S056) THEN Viêm họng - viêm amidan cấp (D044) [CF = 0.85] | Căn cứ: QĐ 5643/QĐ-BYT (2015)"
    },
    {
      "id": "R202",
      "name": "Viêm họng - viêm amidan cấp: Đau họng + nuốt đau + sốt",
      "premises": [
        "S053",
        "S054",
        "S001"
      ],
      "conclusion": "D044",
      "cf": 0.68,
      "description": "IF Đau rát họng (S053) AND Nuốt đau (S054) AND Sốt (≥ 38°C) (S001) THEN Viêm họng - viêm amidan cấp (D044) [CF = 0.68] | Căn cứ: QĐ 5643/QĐ-BYT (2015)"
    },
    {
      "id": "R203",
      "name": "Viêm họng - viêm amidan cấp: Test nhanh liên cầu nhóm A dương tính",
      "premises": [
        "S053",
        "S055",
        "S368"
      ],
      "conclusion": "D044",
      "cf": 0.95,
      "description": "IF Đau rát họng (S053) AND Amidan sưng đỏ, có mủ (S055) AND Test nhanh liên cầu nhóm A dương tính (S368) THEN Viêm họng - viêm amidan cấp (D044) [CF = 0.95] | Căn cứ: QĐ 5643/QĐ-BYT (2015)"
    },
    {
      "id": "R204",
      "name": "Viêm mũi xoang cấp: Nghẹt mũi + chảy mũi mủ + đau tức vùng mặt",
      "premises": [
        "S059",
        "S061",
        "S066"
      ],
      "conclusion": "D045",
      "cf": 0.82,
      "description": "IF Nghẹt mũi (S059) AND Chảy mũi mủ (trước hoặc xuống họng) (S061) AND Đau tức vùng mặt (má, trán) (S066) THEN Viêm mũi xoang cấp (D045) [CF = 0.82] | Căn cứ: QĐ 5643/QĐ-BYT (2015)"
    },
    {
      "id": "R205",
      "name": "Viêm mũi xoang cấp: Nghẹt mũi + chảy mũi mủ + giảm ngửi",
      "premises": [
        "S059",
        "S061",
        "S064"
      ],
      "conclusion": "D045",
      "cf": 0.75,
      "description": "IF Nghẹt mũi (S059) AND Chảy mũi mủ (trước hoặc xuống họng) (S061) AND Giảm ngửi (S064) THEN Viêm mũi xoang cấp (D045) [CF = 0.75] | Căn cứ: QĐ 5643/QĐ-BYT (2015)"
    },
    {
      "id": "R206",
      "name": "Viêm mũi xoang cấp: Triệu chứng > 10 ngày (nghi viêm xoang vi khuẩn)",
      "premises": [
        "S061",
        "S066",
        "S067"
      ],
      "conclusion": "D045",
      "cf": 0.85,
      "description": "IF Chảy mũi mủ (trước hoặc xuống họng) (S061) AND Đau tức vùng mặt (má, trán) (S066) AND Triệu chứng mũi kéo dài trên 10 ngày hoặc nặng lên sau khi đã đỡ (S067) THEN Viêm mũi xoang cấp (D045) [CF = 0.85] | Căn cứ: QĐ 5643/QĐ-BYT (2015)"
    },
    {
      "id": "R207",
      "name": "Viêm mũi dị ứng: Hắt hơi thành tràng + chảy mũi trong + ngứa mũi",
      "premises": [
        "S062",
        "S060",
        "S063"
      ],
      "conclusion": "D046",
      "cf": 0.85,
      "description": "IF Hắt hơi thành tràng (S062) AND Chảy nước mũi trong (S060) AND Ngứa mũi (S063) THEN Viêm mũi dị ứng (D046) [CF = 0.85] | Căn cứ: QĐ 5643/QĐ-BYT (2015)"
    },
    {
      "id": "R208",
      "name": "Viêm mũi dị ứng: Hắt hơi, chảy mũi khi tiếp xúc dị nguyên",
      "premises": [
        "S062",
        "S060",
        "S299"
      ],
      "conclusion": "D046",
      "cf": 0.85,
      "description": "IF Hắt hơi thành tràng (S062) AND Chảy nước mũi trong (S060) AND Vừa tiếp xúc dị nguyên (thuốc, thức ăn, côn trùng đốt, phấn hoa) (S299) THEN Viêm mũi dị ứng (D046) [CF = 0.85] | Căn cứ: QĐ 5643/QĐ-BYT (2015)"
    },
    {
      "id": "R209",
      "name": "Viêm mũi dị ứng: Hắt hơi + nghẹt mũi + tiền sử dị ứng",
      "premises": [
        "S062",
        "S059",
        "S313"
      ],
      "conclusion": "D046",
      "cf": 0.72,
      "description": "IF Hắt hơi thành tràng (S062) AND Nghẹt mũi (S059) AND Tiền sử dị ứng bản thân/gia đình (hen, viêm mũi dị ứng, chàm) (S313) THEN Viêm mũi dị ứng (D046) [CF = 0.72] | Căn cứ: QĐ 5643/QĐ-BYT (2015)"
    },
    {
      "id": "R210",
      "name": "Viêm tai giữa cấp: Đau tai + sốt + màng nhĩ đỏ, phồng",
      "premises": [
        "S068",
        "S001",
        "S070"
      ],
      "conclusion": "D047",
      "cf": 0.88,
      "description": "IF Đau tai (S068) AND Sốt (≥ 38°C) (S001) AND Màng nhĩ đỏ, phồng (S070) THEN Viêm tai giữa cấp (D047) [CF = 0.88] | Căn cứ: QĐ 5643/QĐ-BYT (2015)"
    },
    {
      "id": "R211",
      "name": "Viêm tai giữa cấp: Chảy mủ tai + đau tai sau viêm hô hấp trên",
      "premises": [
        "S069",
        "S068",
        "HC05"
      ],
      "conclusion": "D047",
      "cf": 0.82,
      "description": "IF Chảy mủ tai (S069) AND Đau tai (S068) AND Hội chứng viêm đường hô hấp trên (HC05) THEN Viêm tai giữa cấp (D047) [CF = 0.82] | Căn cứ: QĐ 5643/QĐ-BYT (2015)"
    },
    {
      "id": "R212",
      "name": "Viêm tai giữa cấp: Trẻ nhỏ đau tai + sốt sau viêm hô hấp trên",
      "premises": [
        "S068",
        "S001",
        "S444",
        "HC05"
      ],
      "conclusion": "D047",
      "cf": 0.6,
      "description": "IF Đau tai (S068) AND Sốt (≥ 38°C) (S001) AND Trẻ dưới 5 tuổi (S444) AND Hội chứng viêm đường hô hấp trên (HC05) THEN Viêm tai giữa cấp (D047) [CF = 0.60] | Căn cứ: QĐ 5643/QĐ-BYT (2015)"
    },
    {
      "id": "R213",
      "name": "Viêm tai ngoài: Đau khi kéo vành tai + ống tai sưng nề",
      "premises": [
        "S071",
        "S072"
      ],
      "conclusion": "D048",
      "cf": 0.88,
      "description": "IF Đau tai tăng khi kéo vành tai, ấn bình tai (S071) AND Ống tai ngoài sưng nề (S072) THEN Viêm tai ngoài (D048) [CF = 0.88] | Căn cứ: QĐ 5643/QĐ-BYT (2015)"
    },
    {
      "id": "R214",
      "name": "Viêm tai ngoài: Đau, ngứa tai + bơi lội, ngoáy tai",
      "premises": [
        "S071",
        "S073",
        "S328"
      ],
      "conclusion": "D048",
      "cf": 0.78,
      "description": "IF Đau tai tăng khi kéo vành tai, ấn bình tai (S071) AND Ngứa tai (S073) AND Bơi lội, ngoáy tai gần đây (S328) THEN Viêm tai ngoài (D048) [CF = 0.78] | Căn cứ: QĐ 5643/QĐ-BYT (2015)"
    },
    {
      "id": "R215",
      "name": "Viêm thanh quản cấp: Khàn tiếng + ho khan + rát họng",
      "premises": [
        "S074",
        "S024",
        "S053"
      ],
      "conclusion": "D049",
      "cf": 0.78,
      "description": "IF Khàn tiếng (S074) AND Ho (ho khan) (S024) AND Đau rát họng (S053) THEN Viêm thanh quản cấp (D049) [CF = 0.78] | Căn cứ: QĐ 5643/QĐ-BYT (2015)"
    },
    {
      "id": "R216",
      "name": "Viêm thanh quản cấp: Khàn tiếng + ho ông ổng + thở rít (croup)",
      "premises": [
        "S074",
        "S075",
        "S044"
      ],
      "conclusion": "D049",
      "cf": 0.88,
      "description": "IF Khàn tiếng (S074) AND Ho ông ổng (S075) AND Thở rít (S044) THEN Viêm thanh quản cấp (D049) [CF = 0.88] | Căn cứ: QĐ 5643/QĐ-BYT (2015)"
    },
    {
      "id": "R217",
      "name": "Viêm thanh quản cấp: Khàn tiếng sau viêm hô hấp trên",
      "premises": [
        "S074",
        "HC05"
      ],
      "conclusion": "D049",
      "cf": 0.7,
      "description": "IF Khàn tiếng (S074) AND Hội chứng viêm đường hô hấp trên (HC05) THEN Viêm thanh quản cấp (D049) [CF = 0.70] | Căn cứ: QĐ 5643/QĐ-BYT (2015)"
    },
    {
      "id": "R218",
      "name": "Tăng huyết áp: Huyết áp ≥ 140/90 mmHg qua nhiều lần đo",
      "premises": [
        "S203"
      ],
      "conclusion": "D050",
      "cf": 0.92,
      "description": "IF Huyết áp ≥ 140/90 mmHg qua nhiều lần đo (S203) THEN Tăng huyết áp (D050) [CF = 0.92] | Căn cứ: QĐ 3192/QĐ-BYT (2010)"
    },
    {
      "id": "R219",
      "name": "Tăng huyết áp: Huyết áp cao + đau đầu vùng chẩm + chóng mặt",
      "premises": [
        "S203",
        "S158",
        "S167"
      ],
      "conclusion": "D050",
      "cf": 0.9,
      "description": "IF Huyết áp ≥ 140/90 mmHg qua nhiều lần đo (S203) AND Đau đầu vùng chẩm (S158) AND Chóng mặt (S167) THEN Tăng huyết áp (D050) [CF = 0.90] | Căn cứ: QĐ 3192/QĐ-BYT (2010)"
    },
    {
      "id": "R220",
      "name": "Tăng huyết áp: Huyết áp đo tại nhà ≥ 135/85 mmHg",
      "premises": [
        "S204"
      ],
      "conclusion": "D050",
      "cf": 0.88,
      "description": "IF Huyết áp đo tại nhà ≥ 135/85 mmHg (S204) THEN Tăng huyết áp (D050) [CF = 0.88] | Căn cứ: QĐ 3192/QĐ-BYT (2010)"
    },
    {
      "id": "R221",
      "name": "Tăng huyết áp: Đau đầu chẩm + chóng mặt ở người > 40 tuổi, béo phì (gợi ý đo huyết áp)",
      "premises": [
        "S158",
        "S167",
        "S446",
        "S451"
      ],
      "conclusion": "D050",
      "cf": 0.45,
      "description": "IF Đau đầu vùng chẩm (S158) AND Chóng mặt (S167) AND Tuổi trên 40 (S446) AND Thừa cân, béo phì (S451) THEN Tăng huyết áp (D050) [CF = 0.45] | Căn cứ: QĐ 3192/QĐ-BYT (2010)"
    },
    {
      "id": "R222",
      "name": "Hội chứng mạch vành cấp (nhồi máu cơ tim): Đau thắt ngực điển hình > 20 phút + vã mồ hôi",
      "premises": [
        "S198",
        "S199"
      ],
      "conclusion": "D051",
      "cf": 0.82,
      "description": "IF Đau thắt ngực kiểu đè ép sau xương ức, lan tay trái/hàm, kéo dài > 20 phút (S198) AND Vã mồ hôi (S199) THEN Hội chứng mạch vành cấp (nhồi máu cơ tim) (D051) [CF = 0.82] | Căn cứ: QĐ 2187/QĐ-BYT (2019)"
    },
    {
      "id": "R223",
      "name": "Hội chứng mạch vành cấp (nhồi máu cơ tim): Đau ngực + ST chênh lên trên điện tim",
      "premises": [
        "S198",
        "S376"
      ],
      "conclusion": "D051",
      "cf": 0.95,
      "description": "IF Đau thắt ngực kiểu đè ép sau xương ức, lan tay trái/hàm, kéo dài > 20 phút (S198) AND Điện tim: ST chênh lên (S376) THEN Hội chứng mạch vành cấp (nhồi máu cơ tim) (D051) [CF = 0.95] | Căn cứ: QĐ 2187/QĐ-BYT (2019)"
    },
    {
      "id": "R224",
      "name": "Hội chứng mạch vành cấp (nhồi máu cơ tim): Đau ngực + troponin tăng",
      "premises": [
        "S198",
        "S377"
      ],
      "conclusion": "D051",
      "cf": 0.95,
      "description": "IF Đau thắt ngực kiểu đè ép sau xương ức, lan tay trái/hàm, kéo dài > 20 phút (S198) AND Troponin tim tăng (S377) THEN Hội chứng mạch vành cấp (nhồi máu cơ tim) (D051) [CF = 0.95] | Căn cứ: QĐ 2187/QĐ-BYT (2019)"
    },
    {
      "id": "R225",
      "name": "Hội chứng mạch vành cấp (nhồi máu cơ tim): Đau ngực điển hình + yếu tố nguy cơ tim mạch",
      "premises": [
        "S198",
        "S315"
      ],
      "conclusion": "D051",
      "cf": 0.75,
      "description": "IF Đau thắt ngực kiểu đè ép sau xương ức, lan tay trái/hàm, kéo dài > 20 phút (S198) AND Có yếu tố nguy cơ tim mạch (THA, ĐTĐ, rối loạn lipid, hút thuốc) (S315) THEN Hội chứng mạch vành cấp (nhồi máu cơ tim) (D051) [CF = 0.75] | Căn cứ: QĐ 2187/QĐ-BYT (2019)"
    },
    {
      "id": "R226",
      "name": "Suy tim mạn: Hội chứng suy tim + NT-proBNP tăng",
      "premises": [
        "HC16",
        "S381"
      ],
      "conclusion": "D052",
      "cf": 0.92,
      "description": "IF Hội chứng suy tim lâm sàng (HC16) AND NT-proBNP tăng (S381) THEN Suy tim mạn (D052) [CF = 0.92] | Căn cứ: QĐ 1762/QĐ-BYT (2020)"
    },
    {
      "id": "R227",
      "name": "Suy tim mạn: Hội chứng suy tim + siêu âm phân suất tống máu giảm",
      "premises": [
        "HC16",
        "S382"
      ],
      "conclusion": "D052",
      "cf": 0.95,
      "description": "IF Hội chứng suy tim lâm sàng (HC16) AND Siêu âm tim: phân suất tống máu giảm (S382) THEN Suy tim mạn (D052) [CF = 0.95] | Căn cứ: QĐ 1762/QĐ-BYT (2020)"
    },
    {
      "id": "R228",
      "name": "Suy tim mạn: Khó thở khi nằm + khó thở kịch phát đêm + phù chân",
      "premises": [
        "S210",
        "S211",
        "S212"
      ],
      "conclusion": "D052",
      "cf": 0.8,
      "description": "IF Khó thở khi nằm, phải kê cao gối (S210) AND Khó thở kịch phát về đêm (S211) AND Phù chân (S212) THEN Suy tim mạn (D052) [CF = 0.80] | Căn cứ: QĐ 1762/QĐ-BYT (2020)"
    },
    {
      "id": "R229",
      "name": "Suy tim mạn: Hội chứng suy tim + tiền sử bệnh tim, tăng huyết áp",
      "premises": [
        "HC16",
        "S316"
      ],
      "conclusion": "D052",
      "cf": 0.78,
      "description": "IF Hội chứng suy tim lâm sàng (HC16) AND Tiền sử bệnh tim, tăng huyết áp, nhồi máu cơ tim (S316) THEN Suy tim mạn (D052) [CF = 0.78] | Căn cứ: QĐ 1762/QĐ-BYT (2020)"
    },
    {
      "id": "R230",
      "name": "Rung nhĩ: Hồi hộp + mạch không đều hoàn toàn",
      "premises": [
        "S200",
        "S201"
      ],
      "conclusion": "D053",
      "cf": 0.75,
      "description": "IF Hồi hộp, đánh trống ngực (S200) AND Mạch không đều (S201) THEN Rung nhĩ (D053) [CF = 0.75] | Căn cứ: ESC AF Guidelines 2024"
    },
    {
      "id": "R231",
      "name": "Rung nhĩ: Điện tim: mất sóng P, RR không đều",
      "premises": [
        "S201",
        "S378"
      ],
      "conclusion": "D053",
      "cf": 0.97,
      "description": "IF Mạch không đều (S201) AND Điện tim: mất sóng P, khoảng RR không đều (S378) THEN Rung nhĩ (D053) [CF = 0.97] | Căn cứ: ESC AF Guidelines 2024"
    },
    {
      "id": "R232",
      "name": "Rung nhĩ: Hồi hộp + mạch không đều ở người > 65 tuổi",
      "premises": [
        "S200",
        "S201",
        "S448"
      ],
      "conclusion": "D053",
      "cf": 0.8,
      "description": "IF Hồi hộp, đánh trống ngực (S200) AND Mạch không đều (S201) AND Tuổi trên 65 (S448) THEN Rung nhĩ (D053) [CF = 0.80] | Căn cứ: ESC AF Guidelines 2024"
    },
    {
      "id": "R233",
      "name": "Đột quỵ não: Hội chứng thần kinh khu trú khởi phát đột ngột",
      "premises": [
        "HC17",
        "S188"
      ],
      "conclusion": "D054",
      "cf": 0.9,
      "description": "IF Hội chứng thần kinh khu trú (FAST) (HC17) AND Triệu chứng khởi phát đột ngột (S188) THEN Đột quỵ não (D054) [CF = 0.90] | Căn cứ: QĐ 5331/QĐ-BYT (2020)"
    },
    {
      "id": "R234",
      "name": "Đột quỵ não: Thiếu hụt thần kinh + CT/MRI có tổn thương mạch máu não",
      "premises": [
        "HC17",
        "S383"
      ],
      "conclusion": "D054",
      "cf": 0.97,
      "description": "IF Hội chứng thần kinh khu trú (FAST) (HC17) AND CT/MRI sọ não có nhồi máu hoặc xuất huyết (S383) THEN Đột quỵ não (D054) [CF = 0.97] | Căn cứ: QĐ 5331/QĐ-BYT (2020)"
    },
    {
      "id": "R235",
      "name": "Đột quỵ não: Đau đầu dữ dội đột ngột + nôn + rối loạn ý thức (nghi xuất huyết não)",
      "premises": [
        "S159",
        "S080",
        "S170"
      ],
      "conclusion": "D054",
      "cf": 0.78,
      "description": "IF Đau đầu dữ dội đột ngột, chưa từng có (S159) AND Nôn vọt (S080) AND Rối loạn ý thức (lơ mơ, lú lẫn, hôn mê) (S170) THEN Đột quỵ não (D054) [CF = 0.78] | Căn cứ: QĐ 5331/QĐ-BYT (2020)"
    },
    {
      "id": "R236",
      "name": "Đột quỵ não: Thiếu hụt thần kinh khu trú ở người tăng huyết áp",
      "premises": [
        "HC17",
        "S203"
      ],
      "conclusion": "D054",
      "cf": 0.85,
      "description": "IF Hội chứng thần kinh khu trú (FAST) (HC17) AND Huyết áp ≥ 140/90 mmHg qua nhiều lần đo (S203) THEN Đột quỵ não (D054) [CF = 0.85] | Căn cứ: QĐ 5331/QĐ-BYT (2020)"
    },
    {
      "id": "R237",
      "name": "Cơn thiếu máu não thoáng qua (TIA): Thiếu hụt thần kinh khu trú hồi phục hoàn toàn < 24 giờ",
      "premises": [
        "HC17",
        "S189"
      ],
      "conclusion": "D055",
      "cf": 0.88,
      "description": "IF Hội chứng thần kinh khu trú (FAST) (HC17) AND Triệu chứng hồi phục hoàn toàn trong 24 giờ (S189) THEN Cơn thiếu máu não thoáng qua (TIA) (D055) [CF = 0.88] | Căn cứ: QĐ 5331/QĐ-BYT (2020)"
    },
    {
      "id": "R238",
      "name": "Cơn thiếu máu não thoáng qua (TIA): Yếu nửa người thoáng qua, hồi phục hoàn toàn",
      "premises": [
        "S185",
        "S189"
      ],
      "conclusion": "D055",
      "cf": 0.85,
      "description": "IF Yếu, liệt nửa người (S185) AND Triệu chứng hồi phục hoàn toàn trong 24 giờ (S189) THEN Cơn thiếu máu não thoáng qua (TIA) (D055) [CF = 0.85] | Căn cứ: QĐ 5331/QĐ-BYT (2020)"
    },
    {
      "id": "R239",
      "name": "Huyết khối tĩnh mạch sâu chi dưới: Hội chứng huyết khối tĩnh mạch sâu",
      "premises": [
        "HC15"
      ],
      "conclusion": "D056",
      "cf": 0.75,
      "description": "IF Hội chứng nghi huyết khối tĩnh mạch sâu (Wells) (HC15) THEN Huyết khối tĩnh mạch sâu chi dưới (D056) [CF = 0.75] | Căn cứ: NICE NG158 (2020)"
    },
    {
      "id": "R240",
      "name": "Huyết khối tĩnh mạch sâu chi dưới: Siêu âm Doppler thấy huyết khối tĩnh mạch sâu",
      "premises": [
        "HC15",
        "S384"
      ],
      "conclusion": "D056",
      "cf": 0.97,
      "description": "IF Hội chứng nghi huyết khối tĩnh mạch sâu (Wells) (HC15) AND Siêu âm Doppler có huyết khối tĩnh mạch sâu (S384) THEN Huyết khối tĩnh mạch sâu chi dưới (D056) [CF = 0.97] | Căn cứ: NICE NG158 (2020)"
    },
    {
      "id": "R241",
      "name": "Huyết khối tĩnh mạch sâu chi dưới: Sưng đau một chân + D-dimer tăng + bất động/phẫu thuật",
      "premises": [
        "S216",
        "S363",
        "S314"
      ],
      "conclusion": "D056",
      "cf": 0.75,
      "description": "IF Sưng, đau, nóng một bên chân (S216) AND D-dimer tăng (S363) AND Bất động lâu, phẫu thuật hoặc ung thư gần đây (S314) THEN Huyết khối tĩnh mạch sâu chi dưới (D056) [CF = 0.75] | Căn cứ: NICE NG158 (2020)"
    },
    {
      "id": "R242",
      "name": "Bệnh động mạch chi dưới: Đau cách hồi + mạch chi yếu/mất",
      "premises": [
        "S217",
        "S218"
      ],
      "conclusion": "D057",
      "cf": 0.85,
      "description": "IF Đau bắp chân khi đi, đỡ khi nghỉ (đau cách hồi) (S217) AND Mạch chi dưới yếu hoặc mất (S218) THEN Bệnh động mạch chi dưới (D057) [CF = 0.85] | Căn cứ: QĐ 2475/QĐ-BYT (2022)"
    },
    {
      "id": "R243",
      "name": "Bệnh động mạch chi dưới: Đau cách hồi + ABI ≤ 0,9",
      "premises": [
        "S217",
        "S385"
      ],
      "conclusion": "D057",
      "cf": 0.95,
      "description": "IF Đau bắp chân khi đi, đỡ khi nghỉ (đau cách hồi) (S217) AND Chỉ số ABI ≤ 0,9 (S385) THEN Bệnh động mạch chi dưới (D057) [CF = 0.95] | Căn cứ: QĐ 2475/QĐ-BYT (2022)"
    },
    {
      "id": "R244",
      "name": "Bệnh động mạch chi dưới: Đau cách hồi + hút thuốc + đái tháo đường",
      "premises": [
        "S217",
        "S311",
        "S317"
      ],
      "conclusion": "D057",
      "cf": 0.72,
      "description": "IF Đau bắp chân khi đi, đỡ khi nghỉ (đau cách hồi) (S217) AND Hút thuốc lá (≥ 10 bao-năm) (S311) AND Đang mắc đái tháo đường (S317) THEN Bệnh động mạch chi dưới (D057) [CF = 0.72] | Căn cứ: QĐ 2475/QĐ-BYT (2022)"
    },
    {
      "id": "R245",
      "name": "Viêm màng ngoài tim cấp: Đau ngực giảm khi ngồi cúi + tiếng cọ màng ngoài tim",
      "premises": [
        "S214",
        "S215"
      ],
      "conclusion": "D058",
      "cf": 0.88,
      "description": "IF Đau ngực nhói, tăng khi nằm ngửa, giảm khi ngồi cúi ra trước (S214) AND Tiếng cọ màng ngoài tim (S215) THEN Viêm màng ngoài tim cấp (D058) [CF = 0.88] | Căn cứ: ESC Pericardial 2015"
    },
    {
      "id": "R246",
      "name": "Viêm màng ngoài tim cấp: Đau ngực kiểu màng ngoài tim + ST chênh lên lan tỏa",
      "premises": [
        "S214",
        "S379"
      ],
      "conclusion": "D058",
      "cf": 0.88,
      "description": "IF Đau ngực nhói, tăng khi nằm ngửa, giảm khi ngồi cúi ra trước (S214) AND Điện tim: ST chênh lên lan tỏa (S379) THEN Viêm màng ngoài tim cấp (D058) [CF = 0.88] | Căn cứ: ESC Pericardial 2015"
    },
    {
      "id": "R247",
      "name": "Viêm màng ngoài tim cấp: Đau ngực kiểu màng ngoài tim + tràn dịch màng ngoài tim",
      "premises": [
        "S214",
        "S380"
      ],
      "conclusion": "D058",
      "cf": 0.88,
      "description": "IF Đau ngực nhói, tăng khi nằm ngửa, giảm khi ngồi cúi ra trước (S214) AND Siêu âm tràn dịch màng ngoài tim (S380) THEN Viêm màng ngoài tim cấp (D058) [CF = 0.88] | Căn cứ: ESC Pericardial 2015"
    },
    {
      "id": "R248",
      "name": "Phản vệ / Sốc phản vệ: Hội chứng phản vệ",
      "premises": [
        "HC18"
      ],
      "conclusion": "D059",
      "cf": 0.88,
      "description": "IF Hội chứng phản vệ (HC18) THEN Phản vệ / Sốc phản vệ (D059) [CF = 0.88] | Căn cứ: TT 51/2017/TT-BYT"
    },
    {
      "id": "R249",
      "name": "Phản vệ / Sốc phản vệ: Phản vệ + tụt huyết áp (sốc phản vệ)",
      "premises": [
        "HC18",
        "S206"
      ],
      "conclusion": "D059",
      "cf": 0.95,
      "description": "IF Hội chứng phản vệ (HC18) AND Tụt huyết áp (HA tâm thu < 90 mmHg) (S206) THEN Phản vệ / Sốc phản vệ (D059) [CF = 0.95] | Căn cứ: TT 51/2017/TT-BYT"
    },
    {
      "id": "R250",
      "name": "Phản vệ / Sốc phản vệ: Phù mạch + khó thở sau tiếp xúc dị nguyên",
      "premises": [
        "S137",
        "S035",
        "S299"
      ],
      "conclusion": "D059",
      "cf": 0.85,
      "description": "IF Phù môi, mi mắt, lưỡi (phù mạch) (S137) AND Khó thở (S035) AND Vừa tiếp xúc dị nguyên (thuốc, thức ăn, côn trùng đốt, phấn hoa) (S299) THEN Phản vệ / Sốc phản vệ (D059) [CF = 0.85] | Căn cứ: TT 51/2017/TT-BYT"
    },
    {
      "id": "R251",
      "name": "Viêm ruột thừa cấp: Đau hố chậu phải, khởi đầu quanh rốn + phản ứng hố chậu phải",
      "premises": [
        "S091",
        "S092",
        "S093"
      ],
      "conclusion": "D060",
      "cf": 0.88,
      "description": "IF Đau bụng hố chậu phải (S091) AND Đau khởi đầu quanh rốn rồi khu trú xuống hố chậu phải (S092) AND Phản ứng thành bụng hố chậu phải, ấn đau điểm McBurney (S093) THEN Viêm ruột thừa cấp (D060) [CF = 0.88] | Căn cứ: WSES Jerusalem 2020"
    },
    {
      "id": "R252",
      "name": "Viêm ruột thừa cấp: Đau hố chậu phải + sốt nhẹ + bạch cầu tăng + buồn nôn",
      "premises": [
        "S091",
        "S003",
        "S335",
        "S077"
      ],
      "conclusion": "D060",
      "cf": 0.8,
      "description": "IF Đau bụng hố chậu phải (S091) AND Sốt nhẹ (37,5 - 38°C) (S003) AND Bạch cầu máu tăng (S335) AND Buồn nôn (S077) THEN Viêm ruột thừa cấp (D060) [CF = 0.80] | Căn cứ: WSES Jerusalem 2020"
    },
    {
      "id": "R253",
      "name": "Viêm ruột thừa cấp: Siêu âm/CT thấy ruột thừa viêm",
      "premises": [
        "S091",
        "S386"
      ],
      "conclusion": "D060",
      "cf": 0.95,
      "description": "IF Đau bụng hố chậu phải (S091) AND Siêu âm/CT thấy ruột thừa viêm (S386) THEN Viêm ruột thừa cấp (D060) [CF = 0.95] | Căn cứ: WSES Jerusalem 2020"
    },
    {
      "id": "R254",
      "name": "Loét dạ dày - tá tràng: Đau thượng vị có chu kỳ + ợ hơi, ợ chua",
      "premises": [
        "S094",
        "S099"
      ],
      "conclusion": "D061",
      "cf": 0.65,
      "description": "IF Đau thượng vị có chu kỳ, liên quan bữa ăn (S094) AND Ợ chua, ợ hơi (S099) THEN Loét dạ dày - tá tràng (D061) [CF = 0.65] | Căn cứ: ACG H. pylori/Dyspepsia 2017"
    },
    {
      "id": "R255",
      "name": "Loét dạ dày - tá tràng: Đau thượng vị + dùng thuốc NSAID/Aspirin",
      "premises": [
        "S094",
        "S321"
      ],
      "conclusion": "D061",
      "cf": 0.72,
      "description": "IF Đau thượng vị có chu kỳ, liên quan bữa ăn (S094) AND Dùng thuốc chống viêm NSAID/Aspirin (S321) THEN Loét dạ dày - tá tràng (D061) [CF = 0.72] | Căn cứ: ACG H. pylori/Dyspepsia 2017"
    },
    {
      "id": "R256",
      "name": "Loét dạ dày - tá tràng: Nội soi thấy ổ loét dạ dày/tá tràng",
      "premises": [
        "S094",
        "S387"
      ],
      "conclusion": "D061",
      "cf": 0.97,
      "description": "IF Đau thượng vị có chu kỳ, liên quan bữa ăn (S094) AND Nội soi có ổ loét dạ dày/tá tràng (S387) THEN Loét dạ dày - tá tràng (D061) [CF = 0.97] | Căn cứ: ACG H. pylori/Dyspepsia 2017"
    },
    {
      "id": "R257",
      "name": "Loét dạ dày - tá tràng: Đau thượng vị + test H. pylori dương tính",
      "premises": [
        "S094",
        "S388"
      ],
      "conclusion": "D061",
      "cf": 0.8,
      "description": "IF Đau thượng vị có chu kỳ, liên quan bữa ăn (S094) AND Test H. pylori dương tính (S388) THEN Loét dạ dày - tá tràng (D061) [CF = 0.80] | Căn cứ: ACG H. pylori/Dyspepsia 2017"
    },
    {
      "id": "R258",
      "name": "Bệnh trào ngược dạ dày - thực quản: Nóng rát sau xương ức + ợ chua",
      "premises": [
        "S100",
        "S099"
      ],
      "conclusion": "D062",
      "cf": 0.85,
      "description": "IF Nóng rát sau xương ức (S100) AND Ợ chua, ợ hơi (S099) THEN Bệnh trào ngược dạ dày - thực quản (D062) [CF = 0.85] | Căn cứ: ACG GERD 2022"
    },
    {
      "id": "R259",
      "name": "Bệnh trào ngược dạ dày - thực quản: Nóng rát sau xương ức tăng khi nằm, sau ăn",
      "premises": [
        "S100",
        "S101"
      ],
      "conclusion": "D062",
      "cf": 0.8,
      "description": "IF Nóng rát sau xương ức (S100) AND Triệu chứng tăng khi nằm hoặc sau ăn no (S101) THEN Bệnh trào ngược dạ dày - thực quản (D062) [CF = 0.80] | Căn cứ: ACG GERD 2022"
    },
    {
      "id": "R260",
      "name": "Bệnh trào ngược dạ dày - thực quản: Nội soi thấy viêm thực quản trào ngược",
      "premises": [
        "S099",
        "S389"
      ],
      "conclusion": "D062",
      "cf": 0.95,
      "description": "IF Ợ chua, ợ hơi (S099) AND Nội soi có viêm thực quản trào ngược (S389) THEN Bệnh trào ngược dạ dày - thực quản (D062) [CF = 0.95] | Căn cứ: ACG GERD 2022"
    },
    {
      "id": "R261",
      "name": "Xuất huyết tiêu hóa trên: Hội chứng xuất huyết tiêu hóa trên",
      "premises": [
        "HC19"
      ],
      "conclusion": "D063",
      "cf": 0.9,
      "description": "IF Hội chứng xuất huyết tiêu hóa trên (HC19) THEN Xuất huyết tiêu hóa trên (D063) [CF = 0.90] | Căn cứ: ACG UGIB 2021"
    },
    {
      "id": "R262",
      "name": "Xuất huyết tiêu hóa trên: Xuất huyết tiêu hóa + tiền sử loét/dùng NSAID",
      "premises": [
        "HC19",
        "S322"
      ],
      "conclusion": "D063",
      "cf": 0.92,
      "description": "IF Hội chứng xuất huyết tiêu hóa trên (HC19) AND Tiền sử loét dạ dày hoặc dùng NSAID (S322) THEN Xuất huyết tiêu hóa trên (D063) [CF = 0.92] | Căn cứ: ACG UGIB 2021"
    },
    {
      "id": "R263",
      "name": "Xuất huyết tiêu hóa trên: Xuất huyết tiêu hóa trên có sốc mất máu",
      "premises": [
        "HC19",
        "HC03"
      ],
      "conclusion": "D063",
      "cf": 0.95,
      "description": "IF Hội chứng xuất huyết tiêu hóa trên (HC19) AND Hội chứng sốc (HC03) THEN Xuất huyết tiêu hóa trên (D063) [CF = 0.95] | Căn cứ: ACG UGIB 2021"
    },
    {
      "id": "R264",
      "name": "Viêm tụy cấp: Đau thượng vị lan sau lưng + lipase/amylase ≥ 3 lần",
      "premises": [
        "S095",
        "S390"
      ],
      "conclusion": "D064",
      "cf": 0.95,
      "description": "IF Đau thượng vị dữ dội lan ra sau lưng (S095) AND Lipase/amylase máu tăng ≥ 3 lần giới hạn trên (S390) THEN Viêm tụy cấp (D064) [CF = 0.95] | Căn cứ: Atlanta sửa đổi 2012"
    },
    {
      "id": "R265",
      "name": "Viêm tụy cấp: Đau thượng vị lan sau lưng + CT/siêu âm có viêm tụy",
      "premises": [
        "S095",
        "S391"
      ],
      "conclusion": "D064",
      "cf": 0.95,
      "description": "IF Đau thượng vị dữ dội lan ra sau lưng (S095) AND CT/siêu âm có hình ảnh viêm tụy (S391) THEN Viêm tụy cấp (D064) [CF = 0.95] | Căn cứ: Atlanta sửa đổi 2012"
    },
    {
      "id": "R266",
      "name": "Viêm tụy cấp: Đau thượng vị lan sau lưng + nôn + uống nhiều rượu",
      "premises": [
        "S095",
        "S078",
        "S312"
      ],
      "conclusion": "D064",
      "cf": 0.72,
      "description": "IF Đau thượng vị dữ dội lan ra sau lưng (S095) AND Nôn (S078) AND Uống rượu bia nhiều (S312) THEN Viêm tụy cấp (D064) [CF = 0.72] | Căn cứ: Atlanta sửa đổi 2012"
    },
    {
      "id": "R267",
      "name": "Viêm tụy cấp: Lipase tăng + hình ảnh viêm tụy",
      "premises": [
        "S390",
        "S391"
      ],
      "conclusion": "D064",
      "cf": 0.95,
      "description": "IF Lipase/amylase máu tăng ≥ 3 lần giới hạn trên (S390) AND CT/siêu âm có hình ảnh viêm tụy (S391) THEN Viêm tụy cấp (D064) [CF = 0.95] | Căn cứ: Atlanta sửa đổi 2012"
    },
    {
      "id": "R268",
      "name": "Viêm túi mật cấp: Đau hạ sườn phải + Murphy (+) + sốt",
      "premises": [
        "S096",
        "S097",
        "S001"
      ],
      "conclusion": "D065",
      "cf": 0.82,
      "description": "IF Đau hạ sườn phải (S096) AND Dấu hiệu Murphy dương tính (S097) AND Sốt (≥ 38°C) (S001) THEN Viêm túi mật cấp (D065) [CF = 0.82] | Căn cứ: Tokyo Guidelines 2018"
    },
    {
      "id": "R269",
      "name": "Viêm túi mật cấp: Murphy (+) + siêu âm có dấu hiệu viêm túi mật",
      "premises": [
        "S096",
        "S097",
        "S392"
      ],
      "conclusion": "D065",
      "cf": 0.95,
      "description": "IF Đau hạ sườn phải (S096) AND Dấu hiệu Murphy dương tính (S097) AND Siêu âm: túi mật to, thành dày, dịch quanh túi mật (S392) THEN Viêm túi mật cấp (D065) [CF = 0.95] | Căn cứ: Tokyo Guidelines 2018"
    },
    {
      "id": "R270",
      "name": "Viêm túi mật cấp: Đau hạ sườn phải sau ăn nhiều mỡ + siêu âm có sỏi mật",
      "premises": [
        "S096",
        "S098",
        "S393"
      ],
      "conclusion": "D065",
      "cf": 0.72,
      "description": "IF Đau hạ sườn phải (S096) AND Đau xuất hiện sau bữa ăn nhiều mỡ (S098) AND Siêu âm có sỏi túi mật (S393) THEN Viêm túi mật cấp (D065) [CF = 0.72] | Căn cứ: Tokyo Guidelines 2018"
    },
    {
      "id": "R271",
      "name": "Viêm đường mật cấp: Tam chứng Charcot",
      "premises": [
        "HC20"
      ],
      "conclusion": "D066",
      "cf": 0.88,
      "description": "IF Tam chứng Charcot (sốt, đau hạ sườn phải, vàng da) (HC20) THEN Viêm đường mật cấp (D066) [CF = 0.88] | Căn cứ: Tokyo Guidelines 2018"
    },
    {
      "id": "R272",
      "name": "Viêm đường mật cấp: Tam chứng Charcot + siêu âm giãn đường mật",
      "premises": [
        "HC20",
        "S394"
      ],
      "conclusion": "D066",
      "cf": 0.95,
      "description": "IF Tam chứng Charcot (sốt, đau hạ sườn phải, vàng da) (HC20) AND Siêu âm có giãn đường mật (S394) THEN Viêm đường mật cấp (D066) [CF = 0.95] | Căn cứ: Tokyo Guidelines 2018"
    },
    {
      "id": "R273",
      "name": "Viêm đường mật cấp: Tam chứng Charcot + sốc (thể nặng)",
      "premises": [
        "HC20",
        "HC03"
      ],
      "conclusion": "D066",
      "cf": 0.9,
      "description": "IF Tam chứng Charcot (sốt, đau hạ sườn phải, vàng da) (HC20) AND Hội chứng sốc (HC03) THEN Viêm đường mật cấp (D066) [CF = 0.90] | Căn cứ: Tokyo Guidelines 2018"
    },
    {
      "id": "R274",
      "name": "Xơ gan: Cổ trướng + sao mạch + tuần hoàn bàng hệ",
      "premises": [
        "S108",
        "S109",
        "S110"
      ],
      "conclusion": "D067",
      "cf": 0.85,
      "description": "IF Cổ trướng (bụng báng) (S108) AND Sao mạch, bàn tay son (S109) AND Tuần hoàn bàng hệ ở bụng (S110) THEN Xơ gan (D067) [CF = 0.85] | Căn cứ: EASL Cirrhosis 2018"
    },
    {
      "id": "R275",
      "name": "Xơ gan: Cổ trướng + vàng da + nghiện rượu",
      "premises": [
        "S108",
        "HC12",
        "S312"
      ],
      "conclusion": "D067",
      "cf": 0.8,
      "description": "IF Cổ trướng (bụng báng) (S108) AND Hội chứng vàng da (HC12) AND Uống rượu bia nhiều (S312) THEN Xơ gan (D067) [CF = 0.80] | Căn cứ: EASL Cirrhosis 2018"
    },
    {
      "id": "R276",
      "name": "Xơ gan: Cổ trướng + viêm gan B mạn",
      "premises": [
        "S108",
        "S370"
      ],
      "conclusion": "D067",
      "cf": 0.82,
      "description": "IF Cổ trướng (bụng báng) (S108) AND HBsAg dương tính kéo dài trên 6 tháng (S370) THEN Xơ gan (D067) [CF = 0.82] | Căn cứ: EASL Cirrhosis 2018"
    },
    {
      "id": "R277",
      "name": "Xơ gan: Siêu âm/FibroScan có hình ảnh xơ gan",
      "premises": [
        "S395"
      ],
      "conclusion": "D067",
      "cf": 0.92,
      "description": "IF Siêu âm/FibroScan có hình ảnh xơ gan (S395) THEN Xơ gan (D067) [CF = 0.92] | Căn cứ: EASL Cirrhosis 2018"
    },
    {
      "id": "R278",
      "name": "Hội chứng ruột kích thích: Đau bụng tái diễn ≥ 3 tháng + thay đổi phân + liên quan đại tiện (Rome IV)",
      "premises": [
        "S088",
        "S086",
        "S087"
      ],
      "conclusion": "D068",
      "cf": 0.85,
      "description": "IF Đau bụng tái diễn ≥ 1 ngày/tuần trong 3 tháng (S088) AND Thay đổi số lần đi ngoài hoặc hình dạng phân (S086) AND Đau bụng liên quan đến đại tiện (S087) THEN Hội chứng ruột kích thích (D068) [CF = 0.85] | Căn cứ: Rome IV (2016)"
    },
    {
      "id": "R279",
      "name": "Hội chứng ruột kích thích: Đau bụng tái diễn + táo bón/tiêu chảy xen kẽ",
      "premises": [
        "S088",
        "S085"
      ],
      "conclusion": "D068",
      "cf": 0.65,
      "description": "IF Đau bụng tái diễn ≥ 1 ngày/tuần trong 3 tháng (S088) AND Táo bón hoặc tiêu chảy (xen kẽ) (S085) THEN Hội chứng ruột kích thích (D068) [CF = 0.65] | Căn cứ: Rome IV (2016)"
    },
    {
      "id": "R280",
      "name": "Tiêu chảy cấp ở trẻ em: Trẻ đi ngoài phân lỏng ≥ 3 lần/ngày",
      "premises": [
        "S444",
        "S082"
      ],
      "conclusion": "D069",
      "cf": 0.8,
      "description": "IF Trẻ dưới 5 tuổi (S444) AND Đi ngoài phân lỏng ≥ 3 lần/ngày (S082) THEN Tiêu chảy cấp ở trẻ em (D069) [CF = 0.80] | Căn cứ: QĐ 3312/QĐ-BYT (2015)"
    },
    {
      "id": "R281",
      "name": "Tiêu chảy cấp ở trẻ em: Tiêu chảy cấp có mất nước ở trẻ",
      "premises": [
        "S444",
        "S082",
        "HC09"
      ],
      "conclusion": "D069",
      "cf": 0.9,
      "description": "IF Trẻ dưới 5 tuổi (S444) AND Đi ngoài phân lỏng ≥ 3 lần/ngày (S082) AND Hội chứng mất nước (HC09) THEN Tiêu chảy cấp ở trẻ em (D069) [CF = 0.90] | Căn cứ: QĐ 3312/QĐ-BYT (2015)"
    },
    {
      "id": "R282",
      "name": "Tiêu chảy cấp ở trẻ em: Trẻ tiêu chảy + nôn + sốt (gợi ý Rotavirus)",
      "premises": [
        "S444",
        "S082",
        "S078",
        "S001"
      ],
      "conclusion": "D069",
      "cf": 0.78,
      "description": "IF Trẻ dưới 5 tuổi (S444) AND Đi ngoài phân lỏng ≥ 3 lần/ngày (S082) AND Nôn (S078) AND Sốt (≥ 38°C) (S001) THEN Tiêu chảy cấp ở trẻ em (D069) [CF = 0.78] | Căn cứ: QĐ 3312/QĐ-BYT (2015)"
    },
    {
      "id": "R283",
      "name": "Đái tháo đường típ 2: Glucose huyết tương lúc đói ≥ 7,0 mmol/L",
      "premises": [
        "S396"
      ],
      "conclusion": "D070",
      "cf": 0.88,
      "description": "IF Glucose huyết tương lúc đói ≥ 7,0 mmol/L (S396) THEN Đái tháo đường típ 2 (D070) [CF = 0.88] | Căn cứ: QĐ 5481/QĐ-BYT (2020)"
    },
    {
      "id": "R284",
      "name": "Đái tháo đường típ 2: HbA1c ≥ 6,5%",
      "premises": [
        "S397"
      ],
      "conclusion": "D070",
      "cf": 0.9,
      "description": "IF HbA1c ≥ 6,5% (S397) THEN Đái tháo đường típ 2 (D070) [CF = 0.90] | Căn cứ: QĐ 5481/QĐ-BYT (2020)"
    },
    {
      "id": "R285",
      "name": "Đái tháo đường típ 2: Triệu chứng tăng đường huyết + glucose bất kỳ ≥ 11,1 mmol/L",
      "premises": [
        "HC21",
        "S398"
      ],
      "conclusion": "D070",
      "cf": 0.95,
      "description": "IF Hội chứng tăng đường huyết (HC21) AND Glucose huyết tương bất kỳ ≥ 11,1 mmol/L (S398) THEN Đái tháo đường típ 2 (D070) [CF = 0.95] | Căn cứ: QĐ 5481/QĐ-BYT (2020)"
    },
    {
      "id": "R286",
      "name": "Đái tháo đường típ 2: Glucose 2 giờ sau nghiệm pháp dung nạp ≥ 11,1 mmol/L",
      "premises": [
        "S399"
      ],
      "conclusion": "D070",
      "cf": 0.9,
      "description": "IF Glucose 2 giờ sau nghiệm pháp dung nạp ≥ 11,1 mmol/L (S399) THEN Đái tháo đường típ 2 (D070) [CF = 0.90] | Căn cứ: QĐ 5481/QĐ-BYT (2020)"
    },
    {
      "id": "R287",
      "name": "Đái tháo đường típ 2: Triệu chứng tăng đường huyết ở người > 40 tuổi, béo phì",
      "premises": [
        "HC21",
        "S451",
        "S446"
      ],
      "conclusion": "D070",
      "cf": 0.6,
      "description": "IF Hội chứng tăng đường huyết (HC21) AND Thừa cân, béo phì (S451) AND Tuổi trên 40 (S446) THEN Đái tháo đường típ 2 (D070) [CF = 0.60] | Căn cứ: QĐ 5481/QĐ-BYT (2020)"
    },
    {
      "id": "R288",
      "name": "Nhiễm toan ceton do đái tháo đường: Đường huyết > 13,9 + ceton (+) + toan chuyển hóa",
      "premises": [
        "S400",
        "S401",
        "S402"
      ],
      "conclusion": "D071",
      "cf": 0.97,
      "description": "IF Đường huyết > 13,9 mmol/L (S400) AND Ceton máu/niệu dương tính (S401) AND Toan chuyển hóa (pH < 7,3 hoặc HCO3- < 18 mmol/L) (S402) THEN Nhiễm toan ceton do đái tháo đường (D071) [CF = 0.97] | Căn cứ: ADA Standards of Care 2024"
    },
    {
      "id": "R289",
      "name": "Nhiễm toan ceton do đái tháo đường: Tăng đường huyết + thở Kussmaul + hơi thở mùi ceton",
      "premises": [
        "HC21",
        "S221",
        "S222"
      ],
      "conclusion": "D071",
      "cf": 0.85,
      "description": "IF Hội chứng tăng đường huyết (HC21) AND Thở nhanh sâu (kiểu Kussmaul) (S221) AND Hơi thở có mùi trái cây (mùi ceton) (S222) THEN Nhiễm toan ceton do đái tháo đường (D071) [CF = 0.85] | Căn cứ: ADA Standards of Care 2024"
    },
    {
      "id": "R290",
      "name": "Nhiễm toan ceton do đái tháo đường: Tăng đường huyết + nôn, đau bụng + ceton (+)",
      "premises": [
        "HC21",
        "S078",
        "S090",
        "S401"
      ],
      "conclusion": "D071",
      "cf": 0.85,
      "description": "IF Hội chứng tăng đường huyết (HC21) AND Nôn (S078) AND Đau bụng lan tỏa (S090) AND Ceton máu/niệu dương tính (S401) THEN Nhiễm toan ceton do đái tháo đường (D071) [CF = 0.85] | Căn cứ: ADA Standards of Care 2024"
    },
    {
      "id": "R291",
      "name": "Nhiễm toan ceton do đái tháo đường: Đái tháo đường bỏ insulin + triệu chứng tăng đường huyết",
      "premises": [
        "S317",
        "S223",
        "HC21"
      ],
      "conclusion": "D071",
      "cf": 0.75,
      "description": "IF Đang mắc đái tháo đường (S317) AND Bỏ hoặc giảm liều insulin (S223) AND Hội chứng tăng đường huyết (HC21) THEN Nhiễm toan ceton do đái tháo đường (D071) [CF = 0.75] | Căn cứ: ADA Standards of Care 2024"
    },
    {
      "id": "R292",
      "name": "Hạ đường huyết: Glucose < 3,9 mmol/L + run, vã mồ hôi, đói",
      "premises": [
        "S403",
        "S020"
      ],
      "conclusion": "D072",
      "cf": 0.95,
      "description": "IF Glucose máu < 3,9 mmol/L (S403) AND Run tay, vã mồ hôi, đói cồn cào (S020) THEN Hạ đường huyết (D072) [CF = 0.95] | Căn cứ: ADA Standards of Care 2024"
    },
    {
      "id": "R293",
      "name": "Hạ đường huyết: Run, vã mồ hôi, đói ở người dùng insulin/sulfonylurea",
      "premises": [
        "S020",
        "S318"
      ],
      "conclusion": "D072",
      "cf": 0.78,
      "description": "IF Run tay, vã mồ hôi, đói cồn cào (S020) AND Đang dùng insulin hoặc sulfonylurea (S318) THEN Hạ đường huyết (D072) [CF = 0.78] | Căn cứ: ADA Standards of Care 2024"
    },
    {
      "id": "R294",
      "name": "Hạ đường huyết: Rối loạn ý thức + glucose thấp ở người dùng thuốc hạ đường huyết",
      "premises": [
        "S170",
        "S318",
        "S403"
      ],
      "conclusion": "D072",
      "cf": 0.95,
      "description": "IF Rối loạn ý thức (lơ mơ, lú lẫn, hôn mê) (S170) AND Đang dùng insulin hoặc sulfonylurea (S318) AND Glucose máu < 3,9 mmol/L (S403) THEN Hạ đường huyết (D072) [CF = 0.95] | Căn cứ: ADA Standards of Care 2024"
    },
    {
      "id": "R295",
      "name": "Hạ đường huyết: Triệu chứng hết khi ăn đường (tam chứng Whipple)",
      "premises": [
        "S020",
        "S021"
      ],
      "conclusion": "D072",
      "cf": 0.82,
      "description": "IF Run tay, vã mồ hôi, đói cồn cào (S020) AND Triệu chứng hết khi ăn/uống đường (S021) THEN Hạ đường huyết (D072) [CF = 0.82] | Căn cứ: ADA Standards of Care 2024"
    },
    {
      "id": "R296",
      "name": "Bệnh Basedow (cường giáp): Nhiễm độc giáp + bướu giáp lan tỏa + lồi mắt",
      "premises": [
        "HC22",
        "S226",
        "S227"
      ],
      "conclusion": "D073",
      "cf": 0.92,
      "description": "IF Hội chứng nhiễm độc giáp (HC22) AND Bướu giáp lan tỏa (S226) AND Lồi mắt (S227) THEN Bệnh Basedow (cường giáp) (D073) [CF = 0.92] | Căn cứ: QĐ 3879/QĐ-BYT (2014)"
    },
    {
      "id": "R297",
      "name": "Bệnh Basedow (cường giáp): Nhiễm độc giáp + TSH giảm, FT4 tăng",
      "premises": [
        "HC22",
        "S404"
      ],
      "conclusion": "D073",
      "cf": 0.92,
      "description": "IF Hội chứng nhiễm độc giáp (HC22) AND TSH giảm, FT4 tăng (S404) THEN Bệnh Basedow (cường giáp) (D073) [CF = 0.92] | Căn cứ: QĐ 3879/QĐ-BYT (2014)"
    },
    {
      "id": "R298",
      "name": "Bệnh Basedow (cường giáp): TSH giảm, FT4 tăng + TRAb dương tính",
      "premises": [
        "S404",
        "S405"
      ],
      "conclusion": "D073",
      "cf": 0.97,
      "description": "IF TSH giảm, FT4 tăng (S404) AND TRAb dương tính (S405) THEN Bệnh Basedow (cường giáp) (D073) [CF = 0.97] | Căn cứ: QĐ 3879/QĐ-BYT (2014)"
    },
    {
      "id": "R299",
      "name": "Bệnh Basedow (cường giáp): Nhiễm độc giáp + bướu giáp lan tỏa",
      "premises": [
        "HC22",
        "S226"
      ],
      "conclusion": "D073",
      "cf": 0.82,
      "description": "IF Hội chứng nhiễm độc giáp (HC22) AND Bướu giáp lan tỏa (S226) THEN Bệnh Basedow (cường giáp) (D073) [CF = 0.82] | Căn cứ: QĐ 3879/QĐ-BYT (2014)"
    },
    {
      "id": "R300",
      "name": "Suy giáp: Hội chứng suy giáp + TSH tăng, FT4 giảm",
      "premises": [
        "HC23",
        "S406"
      ],
      "conclusion": "D074",
      "cf": 0.95,
      "description": "IF Hội chứng suy giáp (HC23) AND TSH tăng, FT4 giảm (S406) THEN Suy giáp (D074) [CF = 0.95] | Căn cứ: QĐ 3879/QĐ-BYT (2014)"
    },
    {
      "id": "R301",
      "name": "Suy giáp: Hội chứng suy giáp + phù niêm",
      "premises": [
        "HC23",
        "S230"
      ],
      "conclusion": "D074",
      "cf": 0.8,
      "description": "IF Hội chứng suy giáp (HC23) AND Phù niêm (da khô, dày, phù cứng không ấn lõm) (S230) THEN Suy giáp (D074) [CF = 0.80] | Căn cứ: QĐ 3879/QĐ-BYT (2014)"
    },
    {
      "id": "R302",
      "name": "Suy giáp: TSH tăng, FT4 giảm",
      "premises": [
        "S406"
      ],
      "conclusion": "D074",
      "cf": 0.88,
      "description": "IF TSH tăng, FT4 giảm (S406) THEN Suy giáp (D074) [CF = 0.88] | Căn cứ: QĐ 3879/QĐ-BYT (2014)"
    },
    {
      "id": "R303",
      "name": "Suy giáp: Suy giáp sau phẫu thuật/iod phóng xạ tuyến giáp",
      "premises": [
        "HC23",
        "S325"
      ],
      "conclusion": "D074",
      "cf": 0.82,
      "description": "IF Hội chứng suy giáp (HC23) AND Tiền sử phẫu thuật hoặc điều trị iod phóng xạ tuyến giáp (S325) THEN Suy giáp (D074) [CF = 0.82] | Căn cứ: QĐ 3879/QĐ-BYT (2014)"
    },
    {
      "id": "R304",
      "name": "Hội chứng Cushing: Mặt tròn, béo trung tâm + rạn da đỏ tím",
      "premises": [
        "S023",
        "S152"
      ],
      "conclusion": "D075",
      "cf": 0.82,
      "description": "IF Mặt tròn đỏ, béo trung tâm, gù trâu (S023) AND Rạn da màu đỏ tím (S152) THEN Hội chứng Cushing (D075) [CF = 0.82] | Căn cứ: Endocrine Society 2008"
    },
    {
      "id": "R305",
      "name": "Hội chứng Cushing: Mặt tròn, béo trung tâm + dùng corticoid kéo dài",
      "premises": [
        "S023",
        "S319"
      ],
      "conclusion": "D075",
      "cf": 0.88,
      "description": "IF Mặt tròn đỏ, béo trung tâm, gù trâu (S023) AND Dùng corticoid kéo dài (S319) THEN Hội chứng Cushing (D075) [CF = 0.88] | Căn cứ: Endocrine Society 2008"
    },
    {
      "id": "R306",
      "name": "Hội chứng Cushing: Test ức chế dexamethason không ức chế cortisol",
      "premises": [
        "S023",
        "S407"
      ],
      "conclusion": "D075",
      "cf": 0.95,
      "description": "IF Mặt tròn đỏ, béo trung tâm, gù trâu (S023) AND Test ức chế dexamethason không ức chế được cortisol (S407) THEN Hội chứng Cushing (D075) [CF = 0.95] | Căn cứ: Endocrine Society 2008"
    },
    {
      "id": "R307",
      "name": "Hội chứng Cushing: Rạn da đỏ tím + yếu cơ gốc chi + tăng huyết áp",
      "premises": [
        "S152",
        "S231",
        "S203"
      ],
      "conclusion": "D075",
      "cf": 0.72,
      "description": "IF Rạn da màu đỏ tím (S152) AND Yếu cơ gốc chi (S231) AND Huyết áp ≥ 140/90 mmHg qua nhiều lần đo (S203) THEN Hội chứng Cushing (D075) [CF = 0.72] | Căn cứ: Endocrine Society 2008"
    },
    {
      "id": "R308",
      "name": "Suy thượng thận: Mệt, chán ăn + sạm da + huyết áp thấp",
      "premises": [
        "S010",
        "S022",
        "S205"
      ],
      "conclusion": "D076",
      "cf": 0.82,
      "description": "IF Mệt mỏi, chán ăn (S010) AND Sạm da, sạm niêm mạc (S022) AND Huyết áp thấp (S205) THEN Suy thượng thận (D076) [CF = 0.82] | Căn cứ: Endocrine Society 2016"
    },
    {
      "id": "R309",
      "name": "Suy thượng thận: Mệt + huyết áp thấp sau ngừng corticoid đột ngột",
      "premises": [
        "S010",
        "S320",
        "S205"
      ],
      "conclusion": "D076",
      "cf": 0.85,
      "description": "IF Mệt mỏi, chán ăn (S010) AND Ngừng corticoid đột ngột (S320) AND Huyết áp thấp (S205) THEN Suy thượng thận (D076) [CF = 0.85] | Căn cứ: Endocrine Society 2016"
    },
    {
      "id": "R310",
      "name": "Suy thượng thận: Cortisol máu 8 giờ sáng thấp",
      "premises": [
        "S010",
        "S408"
      ],
      "conclusion": "D076",
      "cf": 0.95,
      "description": "IF Mệt mỏi, chán ăn (S010) AND Cortisol máu 8 giờ sáng thấp (S408) THEN Suy thượng thận (D076) [CF = 0.95] | Căn cứ: Endocrine Society 2016"
    },
    {
      "id": "R311",
      "name": "Bệnh gút (Gout): Viêm khớp bàn ngón chân cái cấp về đêm + acid uric tăng",
      "premises": [
        "S234",
        "S235",
        "S409"
      ],
      "conclusion": "D077",
      "cf": 0.9,
      "description": "IF Sưng nóng đỏ đau dữ dội khớp bàn ngón chân cái (S234) AND Cơn đau khởi phát đột ngột về đêm (S235) AND Acid uric máu tăng (> 420 µmol/L) (S409) THEN Bệnh gút (Gout) (D077) [CF = 0.90] | Căn cứ: QĐ 361/QĐ-BYT (2014)"
    },
    {
      "id": "R312",
      "name": "Bệnh gút (Gout): Hạt tophi + acid uric tăng",
      "premises": [
        "S155",
        "S409"
      ],
      "conclusion": "D077",
      "cf": 0.92,
      "description": "IF Hạt tophi quanh khớp, vành tai (S155) AND Acid uric máu tăng (> 420 µmol/L) (S409) THEN Bệnh gút (Gout) (D077) [CF = 0.92] | Căn cứ: QĐ 361/QĐ-BYT (2014)"
    },
    {
      "id": "R313",
      "name": "Bệnh gút (Gout): Tìm thấy tinh thể urat trong dịch khớp",
      "premises": [
        "S233",
        "S410"
      ],
      "conclusion": "D077",
      "cf": 0.98,
      "description": "IF Khớp sưng nóng đỏ đau cấp tính (S233) AND Dịch khớp có tinh thể urat (S410) THEN Bệnh gút (Gout) (D077) [CF = 0.98] | Căn cứ: QĐ 361/QĐ-BYT (2014)"
    },
    {
      "id": "R314",
      "name": "Bệnh gút (Gout): Viêm khớp ngón chân cái cấp sau uống rượu, ăn nhiều đạm",
      "premises": [
        "S234",
        "S312"
      ],
      "conclusion": "D077",
      "cf": 0.75,
      "description": "IF Sưng nóng đỏ đau dữ dội khớp bàn ngón chân cái (S234) AND Uống rượu bia nhiều (S312) THEN Bệnh gút (Gout) (D077) [CF = 0.75] | Căn cứ: QĐ 361/QĐ-BYT (2014)"
    },
    {
      "id": "R315",
      "name": "Viêm khớp dạng thấp: Viêm nhiều khớp nhỏ đối xứng kéo dài > 6 tuần",
      "premises": [
        "HC24",
        "S237",
        "S240"
      ],
      "conclusion": "D078",
      "cf": 0.82,
      "description": "IF Hội chứng viêm khớp (HC24) AND Viêm các khớp nhỏ bàn tay, cổ tay đối xứng hai bên (S237) AND Triệu chứng kéo dài trên 6 tuần (S240) THEN Viêm khớp dạng thấp (D078) [CF = 0.82] | Căn cứ: QĐ 361/QĐ-BYT (2014)"
    },
    {
      "id": "R316",
      "name": "Viêm khớp dạng thấp: Viêm khớp nhỏ đối xứng + RF/anti-CCP dương tính",
      "premises": [
        "S237",
        "S411"
      ],
      "conclusion": "D078",
      "cf": 0.92,
      "description": "IF Viêm các khớp nhỏ bàn tay, cổ tay đối xứng hai bên (S237) AND RF hoặc anti-CCP dương tính (S411) THEN Viêm khớp dạng thấp (D078) [CF = 0.92] | Căn cứ: QĐ 361/QĐ-BYT (2014)"
    },
    {
      "id": "R317",
      "name": "Viêm khớp dạng thấp: Viêm khớp + RF/anti-CCP (+) + CRP/VS tăng",
      "premises": [
        "HC24",
        "S411",
        "S412"
      ],
      "conclusion": "D078",
      "cf": 0.9,
      "description": "IF Hội chứng viêm khớp (HC24) AND RF hoặc anti-CCP dương tính (S411) AND CRP hoặc tốc độ máu lắng tăng (S412) THEN Viêm khớp dạng thấp (D078) [CF = 0.90] | Căn cứ: QĐ 361/QĐ-BYT (2014)"
    },
    {
      "id": "R318",
      "name": "Viêm khớp dạng thấp: Viêm khớp nhỏ đối xứng + cứng khớp buổi sáng > 1 giờ",
      "premises": [
        "S237",
        "S238"
      ],
      "conclusion": "D078",
      "cf": 0.78,
      "description": "IF Viêm các khớp nhỏ bàn tay, cổ tay đối xứng hai bên (S237) AND Cứng khớp buổi sáng kéo dài trên 1 giờ (S238) THEN Viêm khớp dạng thấp (D078) [CF = 0.78] | Căn cứ: QĐ 361/QĐ-BYT (2014)"
    },
    {
      "id": "R319",
      "name": "Thoái hóa khớp gối: Đau gối kiểu cơ học + lục khục + tuổi > 50",
      "premises": [
        "S241",
        "S242",
        "S447"
      ],
      "conclusion": "D079",
      "cf": 0.82,
      "description": "IF Đau khớp gối tăng khi vận động, giảm khi nghỉ (S241) AND Tiếng lục khục khi cử động khớp (S242) AND Tuổi trên 50 (S447) THEN Thoái hóa khớp gối (D079) [CF = 0.82] | Căn cứ: QĐ 361/QĐ-BYT (2014)"
    },
    {
      "id": "R320",
      "name": "Thoái hóa khớp gối: Đau gối + X-quang có gai xương",
      "premises": [
        "S241",
        "S413"
      ],
      "conclusion": "D079",
      "cf": 0.92,
      "description": "IF Đau khớp gối tăng khi vận động, giảm khi nghỉ (S241) AND X-quang khớp có gai xương (S413) THEN Thoái hóa khớp gối (D079) [CF = 0.92] | Căn cứ: QĐ 361/QĐ-BYT (2014)"
    },
    {
      "id": "R321",
      "name": "Thoái hóa khớp gối: Đau gối + cứng khớp < 30 phút + tuổi > 50",
      "premises": [
        "S241",
        "S239",
        "S447"
      ],
      "conclusion": "D079",
      "cf": 0.8,
      "description": "IF Đau khớp gối tăng khi vận động, giảm khi nghỉ (S241) AND Cứng khớp buổi sáng dưới 30 phút (S239) AND Tuổi trên 50 (S447) THEN Thoái hóa khớp gối (D079) [CF = 0.80] | Căn cứ: QĐ 361/QĐ-BYT (2014)"
    },
    {
      "id": "R322",
      "name": "Thoái hóa khớp gối: Đau gối kiểu cơ học ở người > 50 tuổi, béo phì",
      "premises": [
        "S241",
        "S451",
        "S447"
      ],
      "conclusion": "D079",
      "cf": 0.65,
      "description": "IF Đau khớp gối tăng khi vận động, giảm khi nghỉ (S241) AND Thừa cân, béo phì (S451) AND Tuổi trên 50 (S447) THEN Thoái hóa khớp gối (D079) [CF = 0.65] | Căn cứ: QĐ 361/QĐ-BYT (2014)"
    },
    {
      "id": "R323",
      "name": "Loãng xương: Đo mật độ xương T-score ≤ -2,5",
      "premises": [
        "S414"
      ],
      "conclusion": "D080",
      "cf": 0.95,
      "description": "IF Đo mật độ xương T-score ≤ -2,5 (S414) THEN Loãng xương (D080) [CF = 0.95] | Căn cứ: QĐ 361/QĐ-BYT (2014)"
    },
    {
      "id": "R324",
      "name": "Loãng xương: Gãy xương do chấn thương nhẹ",
      "premises": [
        "S243"
      ],
      "conclusion": "D080",
      "cf": 0.88,
      "description": "IF Gãy xương sau chấn thương nhẹ (S243) THEN Loãng xương (D080) [CF = 0.88] | Căn cứ: QĐ 361/QĐ-BYT (2014)"
    },
    {
      "id": "R325",
      "name": "Loãng xương: Giảm chiều cao, gù lưng ở phụ nữ mãn kinh",
      "premises": [
        "S244",
        "S287"
      ],
      "conclusion": "D080",
      "cf": 0.65,
      "description": "IF Giảm chiều cao, gù lưng (S244) AND Phụ nữ đã mãn kinh (S287) THEN Loãng xương (D080) [CF = 0.65] | Căn cứ: QĐ 361/QĐ-BYT (2014)"
    },
    {
      "id": "R326",
      "name": "Loãng xương: Giảm chiều cao, gù lưng + dùng corticoid kéo dài",
      "premises": [
        "S244",
        "S319"
      ],
      "conclusion": "D080",
      "cf": 0.68,
      "description": "IF Giảm chiều cao, gù lưng (S244) AND Dùng corticoid kéo dài (S319) THEN Loãng xương (D080) [CF = 0.68] | Căn cứ: QĐ 361/QĐ-BYT (2014)"
    },
    {
      "id": "R327",
      "name": "Viêm cột sống dính khớp: Đau thắt lưng kiểu viêm > 3 tháng + viêm khớp cùng chậu trên hình ảnh",
      "premises": [
        "S245",
        "S415"
      ],
      "conclusion": "D081",
      "cf": 0.92,
      "description": "IF Đau thắt lưng kiểu viêm > 3 tháng (đau đêm, cứng sáng, đỡ khi vận động) (S245) AND X-quang/MRI viêm khớp cùng chậu (S415) THEN Viêm cột sống dính khớp (D081) [CF = 0.92] | Căn cứ: QĐ 361/QĐ-BYT (2014)"
    },
    {
      "id": "R328",
      "name": "Viêm cột sống dính khớp: Đau thắt lưng kiểu viêm + HLA-B27 (+) ở nam trẻ",
      "premises": [
        "S245",
        "S416",
        "S450"
      ],
      "conclusion": "D081",
      "cf": 0.8,
      "description": "IF Đau thắt lưng kiểu viêm > 3 tháng (đau đêm, cứng sáng, đỡ khi vận động) (S245) AND HLA-B27 dương tính (S416) AND Nam giới trẻ, thể trạng gầy cao (S450) THEN Viêm cột sống dính khớp (D081) [CF = 0.80] | Căn cứ: QĐ 361/QĐ-BYT (2014)"
    },
    {
      "id": "R329",
      "name": "Viêm cột sống dính khớp: Đau thắt lưng kiểu viêm + viêm màng bồ đào",
      "premises": [
        "S245",
        "S270"
      ],
      "conclusion": "D081",
      "cf": 0.7,
      "description": "IF Đau thắt lưng kiểu viêm > 3 tháng (đau đêm, cứng sáng, đỡ khi vận động) (S245) AND Mắt đỏ, đau, sợ ánh sáng (S270) THEN Viêm cột sống dính khớp (D081) [CF = 0.70] | Căn cứ: QĐ 361/QĐ-BYT (2014)"
    },
    {
      "id": "R330",
      "name": "Lupus ban đỏ hệ thống: Ban cánh bướm + nhạy cảm ánh sáng + ANA (+)",
      "premises": [
        "S150",
        "S151",
        "S417"
      ],
      "conclusion": "D082",
      "cf": 0.88,
      "description": "IF Ban đỏ hình cánh bướm ở mặt (S150) AND Nhạy cảm ánh nắng (ban xuất hiện khi ra nắng) (S151) AND Kháng thể kháng nhân ANA dương tính (S417) THEN Lupus ban đỏ hệ thống (D082) [CF = 0.88] | Căn cứ: QĐ 361/QĐ-BYT (2014)"
    },
    {
      "id": "R331",
      "name": "Lupus ban đỏ hệ thống: ANA (+) + anti-dsDNA (+) + viêm khớp",
      "premises": [
        "S417",
        "S418",
        "HC24"
      ],
      "conclusion": "D082",
      "cf": 0.95,
      "description": "IF Kháng thể kháng nhân ANA dương tính (S417) AND Anti-dsDNA dương tính (S418) AND Hội chứng viêm khớp (HC24) THEN Lupus ban đỏ hệ thống (D082) [CF = 0.95] | Căn cứ: QĐ 361/QĐ-BYT (2014)"
    },
    {
      "id": "R332",
      "name": "Lupus ban đỏ hệ thống: Ban cánh bướm + loét miệng + viêm khớp ở nữ trẻ",
      "premises": [
        "S150",
        "S115",
        "HC24",
        "S449"
      ],
      "conclusion": "D082",
      "cf": 0.78,
      "description": "IF Ban đỏ hình cánh bướm ở mặt (S150) AND Loét miệng, nhiệt miệng (S115) AND Hội chứng viêm khớp (HC24) AND Nữ trong độ tuổi sinh đẻ (S449) THEN Lupus ban đỏ hệ thống (D082) [CF = 0.78] | Căn cứ: QĐ 361/QĐ-BYT (2014)"
    },
    {
      "id": "R333",
      "name": "Lupus ban đỏ hệ thống: ANA (+) + protein niệu + viêm khớp",
      "premises": [
        "S417",
        "S423",
        "HC24"
      ],
      "conclusion": "D082",
      "cf": 0.82,
      "description": "IF Kháng thể kháng nhân ANA dương tính (S417) AND Protein niệu dương tính (S423) AND Hội chứng viêm khớp (HC24) THEN Lupus ban đỏ hệ thống (D082) [CF = 0.82] | Căn cứ: QĐ 361/QĐ-BYT (2014)"
    },
    {
      "id": "R334",
      "name": "Đau thắt lưng do thoát vị đĩa đệm: Đau thắt lưng lan xuống chân + Lasègue (+)",
      "premises": [
        "S246",
        "S247"
      ],
      "conclusion": "D083",
      "cf": 0.85,
      "description": "IF Đau thắt lưng lan xuống mông, chân (S246) AND Dấu hiệu Lasègue dương tính (S247) THEN Đau thắt lưng do thoát vị đĩa đệm (D083) [CF = 0.85] | Căn cứ: QĐ 361/QĐ-BYT (2014)"
    },
    {
      "id": "R335",
      "name": "Đau thắt lưng do thoát vị đĩa đệm: Đau thắt lưng lan chân + MRI thoát vị đĩa đệm",
      "premises": [
        "S246",
        "S419"
      ],
      "conclusion": "D083",
      "cf": 0.95,
      "description": "IF Đau thắt lưng lan xuống mông, chân (S246) AND MRI có thoát vị đĩa đệm chèn ép rễ (S419) THEN Đau thắt lưng do thoát vị đĩa đệm (D083) [CF = 0.95] | Căn cứ: QĐ 361/QĐ-BYT (2014)"
    },
    {
      "id": "R336",
      "name": "Đau thắt lưng do thoát vị đĩa đệm: Đau lưng lan chân + tê bì + mang vác nặng",
      "premises": [
        "S246",
        "S197",
        "S248"
      ],
      "conclusion": "D083",
      "cf": 0.75,
      "description": "IF Đau thắt lưng lan xuống mông, chân (S246) AND Tê bì chân (S197) AND Khởi phát sau mang vác nặng, sai tư thế (S248) THEN Đau thắt lưng do thoát vị đĩa đệm (D083) [CF = 0.75] | Căn cứ: QĐ 361/QĐ-BYT (2014)"
    },
    {
      "id": "R337",
      "name": "Viêm quanh khớp vai: Đau vai + hạn chế dạng, xoay khớp vai",
      "premises": [
        "S249",
        "S250"
      ],
      "conclusion": "D084",
      "cf": 0.85,
      "description": "IF Đau vùng vai (S249) AND Hạn chế dạng, xoay khớp vai (S250) THEN Viêm quanh khớp vai (D084) [CF = 0.85] | Căn cứ: QĐ 361/QĐ-BYT (2014)"
    },
    {
      "id": "R338",
      "name": "Viêm quanh khớp vai: Đau vai + siêu âm tổn thương gân, bao hoạt dịch vai",
      "premises": [
        "S249",
        "S250",
        "S420"
      ],
      "conclusion": "D084",
      "cf": 0.95,
      "description": "IF Đau vùng vai (S249) AND Hạn chế dạng, xoay khớp vai (S250) AND Siêu âm tổn thương gân, bao hoạt dịch khớp vai (S420) THEN Viêm quanh khớp vai (D084) [CF = 0.95] | Căn cứ: QĐ 361/QĐ-BYT (2014)"
    },
    {
      "id": "R339",
      "name": "Viêm quanh khớp vai: Đau vai tăng về đêm ở người > 50 tuổi",
      "premises": [
        "S249",
        "S251",
        "S447"
      ],
      "conclusion": "D084",
      "cf": 0.6,
      "description": "IF Đau vùng vai (S249) AND Đau tăng về đêm (S251) AND Tuổi trên 50 (S447) THEN Viêm quanh khớp vai (D084) [CF = 0.60] | Căn cứ: QĐ 361/QĐ-BYT (2014)"
    },
    {
      "id": "R340",
      "name": "Bệnh ghẻ: Ngứa nhiều về đêm + mụn nước kẽ ngón tay",
      "premises": [
        "S131",
        "S132"
      ],
      "conclusion": "D085",
      "cf": 0.88,
      "description": "IF Ngứa dữ dội về đêm (S131) AND Mụn nước ở kẽ ngón tay, cổ tay, nếp gấp (S132) THEN Bệnh ghẻ (D085) [CF = 0.88] | Căn cứ: QĐ 75/QĐ-BYT (2015)"
    },
    {
      "id": "R341",
      "name": "Bệnh ghẻ: Ngứa về đêm + người cùng sống cũng ngứa",
      "premises": [
        "S131",
        "S329"
      ],
      "conclusion": "D085",
      "cf": 0.82,
      "description": "IF Ngứa dữ dội về đêm (S131) AND Người sống cùng cũng bị ngứa (S329) THEN Bệnh ghẻ (D085) [CF = 0.82] | Căn cứ: QĐ 75/QĐ-BYT (2015)"
    },
    {
      "id": "R342",
      "name": "Bệnh ghẻ: Mụn nước + rãnh ghẻ",
      "premises": [
        "S132",
        "S133"
      ],
      "conclusion": "D085",
      "cf": 0.95,
      "description": "IF Mụn nước ở kẽ ngón tay, cổ tay, nếp gấp (S132) AND Rãnh ghẻ (đường hầm nhỏ dưới da) (S133) THEN Bệnh ghẻ (D085) [CF = 0.95] | Căn cứ: QĐ 75/QĐ-BYT (2015)"
    },
    {
      "id": "R343",
      "name": "Chốc: Bọng nước nông dễ vỡ + vảy tiết vàng mật ong",
      "premises": [
        "S134",
        "S135"
      ],
      "conclusion": "D086",
      "cf": 0.92,
      "description": "IF Bọng nước nông, dễ vỡ (S134) AND Vảy tiết màu vàng mật ong (S135) THEN Chốc (D086) [CF = 0.92] | Căn cứ: QĐ 75/QĐ-BYT (2015)"
    },
    {
      "id": "R344",
      "name": "Chốc: Vảy tiết vàng mật ong ở trẻ em",
      "premises": [
        "S135",
        "S444"
      ],
      "conclusion": "D086",
      "cf": 0.75,
      "description": "IF Vảy tiết màu vàng mật ong (S135) AND Trẻ dưới 5 tuổi (S444) THEN Chốc (D086) [CF = 0.75] | Căn cứ: QĐ 75/QĐ-BYT (2015)"
    },
    {
      "id": "R345",
      "name": "Mày đay: Sẩn phù ngứa, mất nhanh trong 24 giờ",
      "premises": [
        "S136"
      ],
      "conclusion": "D087",
      "cf": 0.85,
      "description": "IF Sẩn phù ngứa, xuất hiện và mất đi trong 24 giờ (S136) THEN Mày đay (D087) [CF = 0.85] | Căn cứ: QĐ 75/QĐ-BYT (2015)"
    },
    {
      "id": "R346",
      "name": "Mày đay: Sẩn phù ngứa sau tiếp xúc dị nguyên",
      "premises": [
        "S136",
        "S299"
      ],
      "conclusion": "D087",
      "cf": 0.88,
      "description": "IF Sẩn phù ngứa, xuất hiện và mất đi trong 24 giờ (S136) AND Vừa tiếp xúc dị nguyên (thuốc, thức ăn, côn trùng đốt, phấn hoa) (S299) THEN Mày đay (D087) [CF = 0.88] | Căn cứ: QĐ 75/QĐ-BYT (2015)"
    },
    {
      "id": "R347",
      "name": "Mày đay: Sẩn phù tái diễn > 6 tuần (mày đay mạn)",
      "premises": [
        "S136",
        "S240"
      ],
      "conclusion": "D087",
      "cf": 0.88,
      "description": "IF Sẩn phù ngứa, xuất hiện và mất đi trong 24 giờ (S136) AND Triệu chứng kéo dài trên 6 tuần (S240) THEN Mày đay (D087) [CF = 0.88] | Căn cứ: QĐ 75/QĐ-BYT (2015)"
    },
    {
      "id": "R348",
      "name": "Viêm da cơ địa: Ngứa mạn tính + da khô + chàm ở nếp gấp",
      "premises": [
        "S130",
        "S138",
        "S139"
      ],
      "conclusion": "D088",
      "cf": 0.85,
      "description": "IF Ngứa mạn tính, tái phát (S130) AND Da khô (S138) AND Tổn thương chàm ở nếp gấp khuỷu, khoeo (S139) THEN Viêm da cơ địa (D088) [CF = 0.85] | Căn cứ: QĐ 75/QĐ-BYT (2015)"
    },
    {
      "id": "R349",
      "name": "Viêm da cơ địa: Chàm nếp gấp + tiền sử dị ứng bản thân/gia đình",
      "premises": [
        "S139",
        "S313"
      ],
      "conclusion": "D088",
      "cf": 0.82,
      "description": "IF Tổn thương chàm ở nếp gấp khuỷu, khoeo (S139) AND Tiền sử dị ứng bản thân/gia đình (hen, viêm mũi dị ứng, chàm) (S313) THEN Viêm da cơ địa (D088) [CF = 0.82] | Căn cứ: QĐ 75/QĐ-BYT (2015)"
    },
    {
      "id": "R350",
      "name": "Viêm da cơ địa: Trẻ nhũ nhi ngứa + chàm ở má",
      "premises": [
        "S130",
        "S140",
        "S443"
      ],
      "conclusion": "D088",
      "cf": 0.8,
      "description": "IF Ngứa mạn tính, tái phát (S130) AND Tổn thương chàm ở hai má (trẻ nhũ nhi) (S140) AND Trẻ dưới 2 tuổi (S443) THEN Viêm da cơ địa (D088) [CF = 0.80] | Căn cứ: QĐ 75/QĐ-BYT (2015)"
    },
    {
      "id": "R351",
      "name": "Vảy nến: Mảng đỏ vảy trắng dày ở vùng tì đè",
      "premises": [
        "S141",
        "S142"
      ],
      "conclusion": "D089",
      "cf": 0.88,
      "description": "IF Mảng đỏ ranh giới rõ, phủ vảy trắng dày (S141) AND Tổn thương ở vùng tì đè (khuỷu, gối, da đầu) (S142) THEN Vảy nến (D089) [CF = 0.88] | Căn cứ: QĐ 75/QĐ-BYT (2015)"
    },
    {
      "id": "R352",
      "name": "Vảy nến: Mảng đỏ vảy trắng + dấu hiệu Auspitz",
      "premises": [
        "S141",
        "S143"
      ],
      "conclusion": "D089",
      "cf": 0.92,
      "description": "IF Mảng đỏ ranh giới rõ, phủ vảy trắng dày (S141) AND Cạo vảy thấy giọt sương máu (dấu hiệu Auspitz) (S143) THEN Vảy nến (D089) [CF = 0.92] | Căn cứ: QĐ 75/QĐ-BYT (2015)"
    },
    {
      "id": "R353",
      "name": "Vảy nến: Mảng đỏ vảy trắng + móng rỗ",
      "premises": [
        "S141",
        "S144"
      ],
      "conclusion": "D089",
      "cf": 0.82,
      "description": "IF Mảng đỏ ranh giới rõ, phủ vảy trắng dày (S141) AND Móng rỗ, dày móng (S144) THEN Vảy nến (D089) [CF = 0.82] | Căn cứ: QĐ 75/QĐ-BYT (2015)"
    },
    {
      "id": "R354",
      "name": "Nấm da (hắc lào): Dát đỏ hình tròn, bờ có mụn nước + ngứa",
      "premises": [
        "S145",
        "S129"
      ],
      "conclusion": "D090",
      "cf": 0.85,
      "description": "IF Dát đỏ hình tròn, bờ có mụn nước, lành ở giữa (S145) AND Ngứa da (S129) THEN Nấm da (hắc lào) (D090) [CF = 0.85] | Căn cứ: QĐ 75/QĐ-BYT (2015)"
    },
    {
      "id": "R355",
      "name": "Nấm da (hắc lào): Tổn thương hình tròn + soi tươi có sợi nấm",
      "premises": [
        "S145",
        "S421"
      ],
      "conclusion": "D090",
      "cf": 0.95,
      "description": "IF Dát đỏ hình tròn, bờ có mụn nước, lành ở giữa (S145) AND Soi tươi có nấm (S421) THEN Nấm da (hắc lào) (D090) [CF = 0.95] | Căn cứ: QĐ 75/QĐ-BYT (2015)"
    },
    {
      "id": "R356",
      "name": "Lang ben: Dát giảm/tăng sắc tố vảy mịn ở ngực, lưng",
      "premises": [
        "S146",
        "S147"
      ],
      "conclusion": "D091",
      "cf": 0.85,
      "description": "IF Dát giảm/tăng sắc tố có vảy mịn như phấn (S146) AND Tổn thương ở ngực, lưng, cổ (S147) THEN Lang ben (D091) [CF = 0.85] | Căn cứ: QĐ 75/QĐ-BYT (2015)"
    },
    {
      "id": "R357",
      "name": "Lang ben: Dát vảy mịn + soi tươi có nấm Malassezia",
      "premises": [
        "S146",
        "S421"
      ],
      "conclusion": "D091",
      "cf": 0.95,
      "description": "IF Dát giảm/tăng sắc tố có vảy mịn như phấn (S146) AND Soi tươi có nấm (S421) THEN Lang ben (D091) [CF = 0.95] | Căn cứ: QĐ 75/QĐ-BYT (2015)"
    },
    {
      "id": "R358",
      "name": "Hội chứng Stevens-Johnson / hoại tử thượng bì nhiễm độc: Bọng nước, trợt da + tổn thương niêm mạc + dùng thuốc mới",
      "premises": [
        "S148",
        "S149",
        "S323"
      ],
      "conclusion": "D092",
      "cf": 0.92,
      "description": "IF Bọng nước, trợt da lan rộng (S148) AND Tổn thương ≥ 2 niêm mạc (mắt, miệng, sinh dục) (S149) AND Bắt đầu dùng thuốc mới trong 1-3 tuần (S323) THEN Hội chứng Stevens-Johnson / hoại tử thượng bì nhiễm độc (D092) [CF = 0.92] | Căn cứ: QĐ 75/QĐ-BYT (2015)"
    },
    {
      "id": "R359",
      "name": "Hội chứng Stevens-Johnson / hoại tử thượng bì nhiễm độc: Sốt + bọng nước, trợt da + tổn thương nhiều niêm mạc",
      "premises": [
        "S001",
        "S148",
        "S149"
      ],
      "conclusion": "D092",
      "cf": 0.85,
      "description": "IF Sốt (≥ 38°C) (S001) AND Bọng nước, trợt da lan rộng (S148) AND Tổn thương ≥ 2 niêm mạc (mắt, miệng, sinh dục) (S149) THEN Hội chứng Stevens-Johnson / hoại tử thượng bì nhiễm độc (D092) [CF = 0.85] | Căn cứ: QĐ 75/QĐ-BYT (2015)"
    },
    {
      "id": "R360",
      "name": "Hội chứng Stevens-Johnson / hoại tử thượng bì nhiễm độc: Dùng thuốc mới + tổn thương niêm mạc + sốt",
      "premises": [
        "S323",
        "S149",
        "S001"
      ],
      "conclusion": "D092",
      "cf": 0.7,
      "description": "IF Bắt đầu dùng thuốc mới trong 1-3 tuần (S323) AND Tổn thương ≥ 2 niêm mạc (mắt, miệng, sinh dục) (S149) AND Sốt (≥ 38°C) (S001) THEN Hội chứng Stevens-Johnson / hoại tử thượng bì nhiễm độc (D092) [CF = 0.70] | Căn cứ: QĐ 75/QĐ-BYT (2015)"
    },
    {
      "id": "R361",
      "name": "Viêm thận bể thận cấp: Sốt rét run + đau hông lưng + rung thận (+)",
      "premises": [
        "S001",
        "S008",
        "S255",
        "S256"
      ],
      "conclusion": "D093",
      "cf": 0.88,
      "description": "IF Sốt (≥ 38°C) (S001) AND Ớn lạnh, rét run (S008) AND Đau vùng hông lưng (S255) AND Rung thận dương tính (S256) THEN Viêm thận bể thận cấp (D093) [CF = 0.88] | Căn cứ: QĐ 3931/QĐ-BYT (2015)"
    },
    {
      "id": "R362",
      "name": "Viêm thận bể thận cấp: Sốt + đau hông lưng + hội chứng nhiễm khuẩn tiết niệu",
      "premises": [
        "S001",
        "S255",
        "HC25"
      ],
      "conclusion": "D093",
      "cf": 0.88,
      "description": "IF Sốt (≥ 38°C) (S001) AND Đau vùng hông lưng (S255) AND Hội chứng nhiễm khuẩn tiết niệu dưới (hội chứng bàng quang) (HC25) THEN Viêm thận bể thận cấp (D093) [CF = 0.88] | Căn cứ: QĐ 3931/QĐ-BYT (2015)"
    },
    {
      "id": "R363",
      "name": "Viêm thận bể thận cấp: Sốt + đau hông lưng + bạch cầu niệu/nitrit (+)",
      "premises": [
        "S001",
        "S255",
        "S422"
      ],
      "conclusion": "D093",
      "cf": 0.88,
      "description": "IF Sốt (≥ 38°C) (S001) AND Đau vùng hông lưng (S255) AND Nước tiểu có bạch cầu và/hoặc nitrit dương tính (S422) THEN Viêm thận bể thận cấp (D093) [CF = 0.88] | Căn cứ: QĐ 3931/QĐ-BYT (2015)"
    },
    {
      "id": "R364",
      "name": "Viêm thận bể thận cấp: Sốt + đau hông lưng + cấy nước tiểu dương tính",
      "premises": [
        "S001",
        "S255",
        "S354"
      ],
      "conclusion": "D093",
      "cf": 0.95,
      "description": "IF Sốt (≥ 38°C) (S001) AND Đau vùng hông lưng (S255) AND Cấy nước tiểu dương tính (S354) THEN Viêm thận bể thận cấp (D093) [CF = 0.95] | Căn cứ: QĐ 3931/QĐ-BYT (2015)"
    },
    {
      "id": "R365",
      "name": "Viêm bàng quang cấp: Hội chứng bàng quang + đau hạ vị, không sốt",
      "premises": [
        "HC25",
        "S282",
        "S009"
      ],
      "conclusion": "D094",
      "cf": 0.85,
      "description": "IF Hội chứng nhiễm khuẩn tiết niệu dưới (hội chứng bàng quang) (HC25) AND Đau bụng vùng hạ vị (S282) AND Không sốt hoặc chỉ sốt nhẹ (S009) THEN Viêm bàng quang cấp (D094) [CF = 0.85] | Căn cứ: QĐ 3931/QĐ-BYT (2015)"
    },
    {
      "id": "R366",
      "name": "Viêm bàng quang cấp: Hội chứng bàng quang + bạch cầu niệu/nitrit (+)",
      "premises": [
        "HC25",
        "S422"
      ],
      "conclusion": "D094",
      "cf": 0.88,
      "description": "IF Hội chứng nhiễm khuẩn tiết niệu dưới (hội chứng bàng quang) (HC25) AND Nước tiểu có bạch cầu và/hoặc nitrit dương tính (S422) THEN Viêm bàng quang cấp (D094) [CF = 0.88] | Căn cứ: QĐ 3931/QĐ-BYT (2015)"
    },
    {
      "id": "R367",
      "name": "Viêm bàng quang cấp: Tiểu buốt, tiểu rắt ở nữ trẻ",
      "premises": [
        "S252",
        "S253",
        "S449"
      ],
      "conclusion": "D094",
      "cf": 0.7,
      "description": "IF Tiểu buốt (S252) AND Tiểu rắt, tiểu gấp (S253) AND Nữ trong độ tuổi sinh đẻ (S449) THEN Viêm bàng quang cấp (D094) [CF = 0.70] | Căn cứ: QĐ 3931/QĐ-BYT (2015)"
    },
    {
      "id": "R368",
      "name": "Hội chứng thận hư: Phù + protein niệu ≥ 3,5 g/24h + albumin máu < 30 g/L",
      "premises": [
        "HC26",
        "S424",
        "S425"
      ],
      "conclusion": "D095",
      "cf": 0.97,
      "description": "IF Hội chứng phù (HC26) AND Protein niệu ≥ 3,5 g/24 giờ (S424) AND Albumin máu < 30 g/L (S425) THEN Hội chứng thận hư (D095) [CF = 0.97] | Căn cứ: QĐ 3931/QĐ-BYT (2015)"
    },
    {
      "id": "R369",
      "name": "Hội chứng thận hư: Phù + nước tiểu nhiều bọt + protein niệu",
      "premises": [
        "HC26",
        "S260",
        "S423"
      ],
      "conclusion": "D095",
      "cf": 0.78,
      "description": "IF Hội chứng phù (HC26) AND Nước tiểu nhiều bọt (S260) AND Protein niệu dương tính (S423) THEN Hội chứng thận hư (D095) [CF = 0.78] | Căn cứ: QĐ 3931/QĐ-BYT (2015)"
    },
    {
      "id": "R370",
      "name": "Hội chứng thận hư: Protein niệu nhiều + albumin giảm + lipid máu tăng",
      "premises": [
        "S424",
        "S425",
        "S426"
      ],
      "conclusion": "D095",
      "cf": 0.92,
      "description": "IF Protein niệu ≥ 3,5 g/24 giờ (S424) AND Albumin máu < 30 g/L (S425) AND Cholesterol máu tăng (S426) THEN Hội chứng thận hư (D095) [CF = 0.92] | Căn cứ: QĐ 3931/QĐ-BYT (2015)"
    },
    {
      "id": "R371",
      "name": "Viêm cầu thận cấp sau nhiễm liên cầu: Phù + tiểu máu + tăng huyết áp",
      "premises": [
        "HC26",
        "S258",
        "S203"
      ],
      "conclusion": "D096",
      "cf": 0.82,
      "description": "IF Hội chứng phù (HC26) AND Tiểu ra máu (nước tiểu đỏ, màu nước rửa thịt) (S258) AND Huyết áp ≥ 140/90 mmHg qua nhiều lần đo (S203) THEN Viêm cầu thận cấp sau nhiễm liên cầu (D096) [CF = 0.82] | Căn cứ: QĐ 3931/QĐ-BYT (2015)"
    },
    {
      "id": "R372",
      "name": "Viêm cầu thận cấp sau nhiễm liên cầu: Phù + tiểu máu sau nhiễm liên cầu 1-3 tuần",
      "premises": [
        "HC26",
        "S258",
        "S326"
      ],
      "conclusion": "D096",
      "cf": 0.92,
      "description": "IF Hội chứng phù (HC26) AND Tiểu ra máu (nước tiểu đỏ, màu nước rửa thịt) (S258) AND Viêm họng hoặc chốc 1-3 tuần trước (S326) THEN Viêm cầu thận cấp sau nhiễm liên cầu (D096) [CF = 0.92] | Căn cứ: QĐ 3931/QĐ-BYT (2015)"
    },
    {
      "id": "R373",
      "name": "Viêm cầu thận cấp sau nhiễm liên cầu: Tiểu máu + tiểu ít sau viêm họng/chốc",
      "premises": [
        "S258",
        "S259",
        "S326"
      ],
      "conclusion": "D096",
      "cf": 0.85,
      "description": "IF Tiểu ra máu (nước tiểu đỏ, màu nước rửa thịt) (S258) AND Tiểu ít (S259) AND Viêm họng hoặc chốc 1-3 tuần trước (S326) THEN Viêm cầu thận cấp sau nhiễm liên cầu (D096) [CF = 0.85] | Căn cứ: QĐ 3931/QĐ-BYT (2015)"
    },
    {
      "id": "R374",
      "name": "Sỏi tiết niệu (cơn đau quặn thận): Cơn đau quặn thận lan xuống bẹn + tiểu máu",
      "premises": [
        "S257",
        "S258"
      ],
      "conclusion": "D097",
      "cf": 0.85,
      "description": "IF Cơn đau quặn dữ dội vùng thắt lưng lan xuống bẹn (S257) AND Tiểu ra máu (nước tiểu đỏ, màu nước rửa thịt) (S258) THEN Sỏi tiết niệu (cơn đau quặn thận) (D097) [CF = 0.85] | Căn cứ: QĐ 3931/QĐ-BYT (2015)"
    },
    {
      "id": "R375",
      "name": "Sỏi tiết niệu (cơn đau quặn thận): Cơn đau quặn thận + siêu âm/CT có sỏi",
      "premises": [
        "S257",
        "S427"
      ],
      "conclusion": "D097",
      "cf": 0.97,
      "description": "IF Cơn đau quặn dữ dội vùng thắt lưng lan xuống bẹn (S257) AND Siêu âm/CT có sỏi tiết niệu (S427) THEN Sỏi tiết niệu (cơn đau quặn thận) (D097) [CF = 0.97] | Căn cứ: QĐ 3931/QĐ-BYT (2015)"
    },
    {
      "id": "R376",
      "name": "Sỏi tiết niệu (cơn đau quặn thận): Cơn đau quặn thận + buồn nôn",
      "premises": [
        "S257",
        "S077"
      ],
      "conclusion": "D097",
      "cf": 0.72,
      "description": "IF Cơn đau quặn dữ dội vùng thắt lưng lan xuống bẹn (S257) AND Buồn nôn (S077) THEN Sỏi tiết niệu (cơn đau quặn thận) (D097) [CF = 0.72] | Căn cứ: QĐ 3931/QĐ-BYT (2015)"
    },
    {
      "id": "R377",
      "name": "Tổn thương thận cấp: Creatinin tăng ≥ 26,5 µmol/L trong 48 giờ hoặc ≥ 1,5 lần nền",
      "premises": [
        "S428"
      ],
      "conclusion": "D098",
      "cf": 0.95,
      "description": "IF Creatinin tăng ≥ 26,5 µmol/L trong 48h hoặc ≥ 1,5 lần nền (S428) THEN Tổn thương thận cấp (D098) [CF = 0.95] | Căn cứ: KDIGO AKI 2012"
    },
    {
      "id": "R378",
      "name": "Tổn thương thận cấp: Tiểu ít + creatinin tăng cấp",
      "premises": [
        "S259",
        "S428"
      ],
      "conclusion": "D098",
      "cf": 0.97,
      "description": "IF Tiểu ít (S259) AND Creatinin tăng ≥ 26,5 µmol/L trong 48h hoặc ≥ 1,5 lần nền (S428) THEN Tổn thương thận cấp (D098) [CF = 0.97] | Căn cứ: KDIGO AKI 2012"
    },
    {
      "id": "R379",
      "name": "Tổn thương thận cấp: Tiểu ít + mất nước (nghi tổn thương thận cấp trước thận)",
      "premises": [
        "S259",
        "HC09"
      ],
      "conclusion": "D098",
      "cf": 0.72,
      "description": "IF Tiểu ít (S259) AND Hội chứng mất nước (HC09) THEN Tổn thương thận cấp (D098) [CF = 0.72] | Căn cứ: KDIGO AKI 2012"
    },
    {
      "id": "R380",
      "name": "Tổn thương thận cấp: Tiểu ít + dùng thuốc độc thận",
      "premises": [
        "S259",
        "S324"
      ],
      "conclusion": "D098",
      "cf": 0.65,
      "description": "IF Tiểu ít (S259) AND Dùng thuốc độc với thận (NSAID, aminoglycosid, thuốc cản quang) (S324) THEN Tổn thương thận cấp (D098) [CF = 0.65] | Căn cứ: KDIGO AKI 2012"
    },
    {
      "id": "R381",
      "name": "Bệnh thận mạn: eGFR < 60 ml/phút/1,73 m² kéo dài > 3 tháng",
      "premises": [
        "S429"
      ],
      "conclusion": "D099",
      "cf": 0.95,
      "description": "IF eGFR < 60 ml/phút/1,73 m² kéo dài > 3 tháng (S429) THEN Bệnh thận mạn (D099) [CF = 0.95] | Căn cứ: KDIGO CKD 2024"
    },
    {
      "id": "R382",
      "name": "Bệnh thận mạn: Albumin niệu ACR ≥ 30 mg/g kéo dài > 3 tháng",
      "premises": [
        "S430"
      ],
      "conclusion": "D099",
      "cf": 0.92,
      "description": "IF Albumin niệu ACR ≥ 30 mg/g kéo dài > 3 tháng (S430) THEN Bệnh thận mạn (D099) [CF = 0.92] | Căn cứ: KDIGO CKD 2024"
    },
    {
      "id": "R383",
      "name": "Bệnh thận mạn: Thiếu máu + phù ở người đái tháo đường lâu năm",
      "premises": [
        "S431",
        "S212",
        "S317"
      ],
      "conclusion": "D099",
      "cf": 0.55,
      "description": "IF Thiếu máu mạn tính (S431) AND Phù chân (S212) AND Đang mắc đái tháo đường (S317) THEN Bệnh thận mạn (D099) [CF = 0.55] | Căn cứ: KDIGO CKD 2024"
    },
    {
      "id": "R384",
      "name": "Bệnh thận mạn: eGFR giảm kéo dài ở người tăng huyết áp",
      "premises": [
        "S429",
        "S203"
      ],
      "conclusion": "D099",
      "cf": 0.95,
      "description": "IF eGFR < 60 ml/phút/1,73 m² kéo dài > 3 tháng (S429) AND Huyết áp ≥ 140/90 mmHg qua nhiều lần đo (S203) THEN Bệnh thận mạn (D099) [CF = 0.95] | Căn cứ: KDIGO CKD 2024"
    },
    {
      "id": "R385",
      "name": "Viêm kết mạc cấp: Mắt đỏ, cộm + nhiều ghèn + thị lực bình thường",
      "premises": [
        "S263",
        "S264",
        "S265",
        "S267"
      ],
      "conclusion": "D100",
      "cf": 0.88,
      "description": "IF Mắt đỏ (S263) AND Cộm mắt như có cát (S264) AND Nhiều tiết tố (ghèn) ở mắt (S265) AND Thị lực bình thường (S267) THEN Viêm kết mạc cấp (D100) [CF = 0.88] | Căn cứ: QĐ 40/QĐ-BYT (2015)"
    },
    {
      "id": "R386",
      "name": "Viêm kết mạc cấp: Mắt đỏ, cộm + tiếp xúc người đau mắt đỏ",
      "premises": [
        "S263",
        "S264",
        "S297"
      ],
      "conclusion": "D100",
      "cf": 0.85,
      "description": "IF Mắt đỏ (S263) AND Cộm mắt như có cát (S264) AND Tiếp xúc người đau mắt đỏ (S297) THEN Viêm kết mạc cấp (D100) [CF = 0.85] | Căn cứ: QĐ 40/QĐ-BYT (2015)"
    },
    {
      "id": "R387",
      "name": "Viêm kết mạc cấp: Mắt đỏ, ngứa + cơ địa dị ứng (viêm kết mạc dị ứng)",
      "premises": [
        "S263",
        "S266",
        "S313"
      ],
      "conclusion": "D100",
      "cf": 0.72,
      "description": "IF Mắt đỏ (S263) AND Ngứa mắt (S266) AND Tiền sử dị ứng bản thân/gia đình (hen, viêm mũi dị ứng, chàm) (S313) THEN Viêm kết mạc cấp (D100) [CF = 0.72] | Căn cứ: QĐ 40/QĐ-BYT (2015)"
    },
    {
      "id": "R388",
      "name": "Glôcôm góc đóng cơn cấp: Mắt đỏ giảm thị lực + đau nhức lan nửa đầu + quầng xanh đỏ",
      "premises": [
        "HC27",
        "S271",
        "S272"
      ],
      "conclusion": "D101",
      "cf": 0.92,
      "description": "IF Hội chứng mắt đỏ kèm giảm thị lực (dấu hiệu nguy hiểm) (HC27) AND Đau nhức mắt dữ dội lan lên nửa đầu (S271) AND Nhìn đèn thấy quầng xanh đỏ (S272) THEN Glôcôm góc đóng cơn cấp (D101) [CF = 0.92] | Căn cứ: QĐ 40/QĐ-BYT (2015)"
    },
    {
      "id": "R389",
      "name": "Glôcôm góc đóng cơn cấp: Mắt đỏ giảm thị lực + nhãn áp tăng cao",
      "premises": [
        "HC27",
        "S432"
      ],
      "conclusion": "D101",
      "cf": 0.95,
      "description": "IF Hội chứng mắt đỏ kèm giảm thị lực (dấu hiệu nguy hiểm) (HC27) AND Nhãn áp tăng cao (S432) THEN Glôcôm góc đóng cơn cấp (D101) [CF = 0.95] | Căn cứ: QĐ 40/QĐ-BYT (2015)"
    },
    {
      "id": "R390",
      "name": "Glôcôm góc đóng cơn cấp: Đau nhức mắt lan đầu + buồn nôn + đồng tử giãn",
      "premises": [
        "S271",
        "S077",
        "S273"
      ],
      "conclusion": "D101",
      "cf": 0.82,
      "description": "IF Đau nhức mắt dữ dội lan lên nửa đầu (S271) AND Buồn nôn (S077) AND Đồng tử giãn, mất phản xạ (S273) THEN Glôcôm góc đóng cơn cấp (D101) [CF = 0.82] | Căn cứ: QĐ 40/QĐ-BYT (2015)"
    },
    {
      "id": "R391",
      "name": "Viêm loét giác mạc: Mắt đỏ giảm thị lực + ổ loét giác mạc",
      "premises": [
        "HC27",
        "S276"
      ],
      "conclusion": "D102",
      "cf": 0.95,
      "description": "IF Hội chứng mắt đỏ kèm giảm thị lực (dấu hiệu nguy hiểm) (HC27) AND Ổ loét trắng đục trên giác mạc (S276) THEN Viêm loét giác mạc (D102) [CF = 0.95] | Căn cứ: QĐ 40/QĐ-BYT (2015)"
    },
    {
      "id": "R392",
      "name": "Viêm loét giác mạc: Mắt đỏ giảm thị lực sau chấn thương/đeo kính áp tròng",
      "premises": [
        "HC27",
        "S327"
      ],
      "conclusion": "D102",
      "cf": 0.82,
      "description": "IF Hội chứng mắt đỏ kèm giảm thị lực (dấu hiệu nguy hiểm) (HC27) AND Chấn thương mắt hoặc đeo kính áp tròng (S327) THEN Viêm loét giác mạc (D102) [CF = 0.82] | Căn cứ: QĐ 40/QĐ-BYT (2015)"
    },
    {
      "id": "R393",
      "name": "Viêm loét giác mạc: Mắt đỏ, đau, sợ ánh sáng + chấn thương/kính áp tròng",
      "premises": [
        "S263",
        "S270",
        "S327"
      ],
      "conclusion": "D102",
      "cf": 0.72,
      "description": "IF Mắt đỏ (S263) AND Mắt đỏ, đau, sợ ánh sáng (S270) AND Chấn thương mắt hoặc đeo kính áp tròng (S327) THEN Viêm loét giác mạc (D102) [CF = 0.72] | Căn cứ: QĐ 40/QĐ-BYT (2015)"
    },
    {
      "id": "R394",
      "name": "Viêm màng bồ đào trước: Mắt đỏ giảm thị lực + đau, sợ ánh sáng + đồng tử co méo",
      "premises": [
        "HC27",
        "S270",
        "S274"
      ],
      "conclusion": "D103",
      "cf": 0.88,
      "description": "IF Hội chứng mắt đỏ kèm giảm thị lực (dấu hiệu nguy hiểm) (HC27) AND Mắt đỏ, đau, sợ ánh sáng (S270) AND Đồng tử co nhỏ, méo (S274) THEN Viêm màng bồ đào trước (D103) [CF = 0.88] | Căn cứ: QĐ 40/QĐ-BYT (2015)"
    },
    {
      "id": "R395",
      "name": "Viêm màng bồ đào trước: Mắt đỏ, đau, sợ ánh sáng + HLA-B27 (+)",
      "premises": [
        "S270",
        "S416"
      ],
      "conclusion": "D103",
      "cf": 0.75,
      "description": "IF Mắt đỏ, đau, sợ ánh sáng (S270) AND HLA-B27 dương tính (S416) THEN Viêm màng bồ đào trước (D103) [CF = 0.75] | Căn cứ: QĐ 40/QĐ-BYT (2015)"
    },
    {
      "id": "R396",
      "name": "Viêm màng bồ đào trước: Mắt đỏ giảm thị lực + cương tụ rìa giác mạc",
      "premises": [
        "HC27",
        "S275"
      ],
      "conclusion": "D103",
      "cf": 0.82,
      "description": "IF Hội chứng mắt đỏ kèm giảm thị lực (dấu hiệu nguy hiểm) (HC27) AND Cương tụ rìa giác mạc (S275) THEN Viêm màng bồ đào trước (D103) [CF = 0.82] | Căn cứ: QĐ 40/QĐ-BYT (2015)"
    },
    {
      "id": "R397",
      "name": "Động kinh: ≥ 2 cơn co giật không có yếu tố khởi phát, cách nhau > 24 giờ",
      "premises": [
        "S173"
      ],
      "conclusion": "D104",
      "cf": 0.9,
      "description": "IF ≥ 2 cơn co giật không có yếu tố khởi phát, cách nhau > 24 giờ (S173) THEN Động kinh (D104) [CF = 0.90] | Căn cứ: ILAE 2014"
    },
    {
      "id": "R398",
      "name": "Động kinh: Co giật + điện não đồ có sóng động kinh",
      "premises": [
        "S172",
        "S433"
      ],
      "conclusion": "D104",
      "cf": 0.92,
      "description": "IF Co giật (S172) AND Điện não đồ có sóng động kinh (S433) THEN Động kinh (D104) [CF = 0.92] | Căn cứ: ILAE 2014"
    },
    {
      "id": "R399",
      "name": "Động kinh: Co giật + mất ý thức + cắn lưỡi, tiểu dầm",
      "premises": [
        "S172",
        "S174",
        "S175"
      ],
      "conclusion": "D104",
      "cf": 0.75,
      "description": "IF Co giật (S172) AND Mất ý thức tạm thời trong cơn (S174) AND Cắn lưỡi, tiểu dầm trong cơn (S175) THEN Động kinh (D104) [CF = 0.75] | Căn cứ: ILAE 2014"
    },
    {
      "id": "R400",
      "name": "Đau nửa đầu (Migraine): Đau đầu một bên theo nhịp mạch + buồn nôn + sợ ánh sáng, tiếng động",
      "premises": [
        "S160",
        "S077",
        "S164"
      ],
      "conclusion": "D105",
      "cf": 0.88,
      "description": "IF Đau nửa đầu theo nhịp mạch (S160) AND Buồn nôn (S077) AND Sợ ánh sáng, sợ tiếng động (S164) THEN Đau nửa đầu (Migraine) (D105) [CF = 0.88] | Căn cứ: ICHD-3 (2018)"
    },
    {
      "id": "R401",
      "name": "Đau nửa đầu (Migraine): Đau nửa đầu có tiền triệu thị giác",
      "premises": [
        "S160",
        "S165"
      ],
      "conclusion": "D105",
      "cf": 0.88,
      "description": "IF Đau nửa đầu theo nhịp mạch (S160) AND Tiền triệu thị giác trước cơn đau (chớp sáng, ám điểm) (S165) THEN Đau nửa đầu (Migraine) (D105) [CF = 0.88] | Căn cứ: ICHD-3 (2018)"
    },
    {
      "id": "R402",
      "name": "Đau nửa đầu (Migraine): Đau nửa đầu tăng khi vận động, tái diễn nhiều lần",
      "premises": [
        "S160",
        "S163",
        "S162"
      ],
      "conclusion": "D105",
      "cf": 0.8,
      "description": "IF Đau nửa đầu theo nhịp mạch (S160) AND Đau tăng khi vận động thông thường (S163) AND Đau đầu tái diễn nhiều lần (S162) THEN Đau nửa đầu (Migraine) (D105) [CF = 0.80] | Căn cứ: ICHD-3 (2018)"
    },
    {
      "id": "R403",
      "name": "Đau đầu căng thẳng: Đau đầu hai bên kiểu đè ép, không buồn nôn",
      "premises": [
        "S161",
        "S166"
      ],
      "conclusion": "D106",
      "cf": 0.8,
      "description": "IF Đau đầu hai bên kiểu đè ép, thắt chặt (S161) AND Không kèm buồn nôn (S166) THEN Đau đầu căng thẳng (D106) [CF = 0.80] | Căn cứ: ICHD-3 (2018)"
    },
    {
      "id": "R404",
      "name": "Đau đầu căng thẳng: Đau đầu đè ép hai bên + căng thẳng, thiếu ngủ",
      "premises": [
        "S161",
        "S330"
      ],
      "conclusion": "D106",
      "cf": 0.82,
      "description": "IF Đau đầu hai bên kiểu đè ép, thắt chặt (S161) AND Căng thẳng, thiếu ngủ (S330) THEN Đau đầu căng thẳng (D106) [CF = 0.82] | Căn cứ: ICHD-3 (2018)"
    },
    {
      "id": "R405",
      "name": "Bệnh Parkinson: Chậm vận động + run khi nghỉ",
      "premises": [
        "S194",
        "S195"
      ],
      "conclusion": "D107",
      "cf": 0.85,
      "description": "IF Chậm vận động (S194) AND Run khi nghỉ (S195) THEN Bệnh Parkinson (D107) [CF = 0.85] | Căn cứ: MDS PD Criteria 2015"
    },
    {
      "id": "R406",
      "name": "Bệnh Parkinson: Chậm vận động + cứng đờ",
      "premises": [
        "S194",
        "S196"
      ],
      "conclusion": "D107",
      "cf": 0.82,
      "description": "IF Chậm vận động (S194) AND Cứng đờ cơ (tăng trương lực kiểu ống chì) (S196) THEN Bệnh Parkinson (D107) [CF = 0.82] | Căn cứ: MDS PD Criteria 2015"
    },
    {
      "id": "R407",
      "name": "Bệnh Parkinson: Hội chứng Parkinson đáp ứng tốt Levodopa",
      "premises": [
        "S194",
        "S195",
        "S434"
      ],
      "conclusion": "D107",
      "cf": 0.95,
      "description": "IF Chậm vận động (S194) AND Run khi nghỉ (S195) AND Đáp ứng tốt với Levodopa (S434) THEN Bệnh Parkinson (D107) [CF = 0.95] | Căn cứ: MDS PD Criteria 2015"
    },
    {
      "id": "R408",
      "name": "Liệt dây thần kinh VII ngoại biên (liệt Bell): Liệt mặt một bên + không nhắm kín mắt + mất nếp nhăn trán",
      "premises": [
        "S190",
        "S191",
        "S192"
      ],
      "conclusion": "D108",
      "cf": 0.9,
      "description": "IF Liệt mặt một bên (S190) AND Không nhắm kín mắt bên liệt (S191) AND Mất nếp nhăn trán bên liệt (S192) THEN Liệt dây thần kinh VII ngoại biên (liệt Bell) (D108) [CF = 0.90] | Căn cứ: AAO-HNS Bell's Palsy 2013"
    },
    {
      "id": "R409",
      "name": "Liệt dây thần kinh VII ngoại biên (liệt Bell): Liệt mặt đột ngột, không yếu liệt chi",
      "premises": [
        "S190",
        "S188",
        "S193"
      ],
      "conclusion": "D108",
      "cf": 0.82,
      "description": "IF Liệt mặt một bên (S190) AND Triệu chứng khởi phát đột ngột (S188) AND Không yếu liệt tay chân (S193) THEN Liệt dây thần kinh VII ngoại biên (liệt Bell) (D108) [CF = 0.82] | Căn cứ: AAO-HNS Bell's Palsy 2013"
    },
    {
      "id": "R410",
      "name": "Co giật do sốt ở trẻ em: Trẻ 6 tháng - 5 tuổi co giật khi sốt",
      "premises": [
        "S445",
        "S001",
        "S172"
      ],
      "conclusion": "D109",
      "cf": 0.85,
      "description": "IF Trẻ từ 6 tháng đến 5 tuổi (S445) AND Sốt (≥ 38°C) (S001) AND Co giật (S172) THEN Co giật do sốt ở trẻ em (D109) [CF = 0.85] | Căn cứ: QĐ 3312/QĐ-BYT (2015)"
    },
    {
      "id": "R411",
      "name": "Co giật do sốt ở trẻ em: Trẻ co giật khi sốt, không có dấu hiệu màng não",
      "premises": [
        "S445",
        "S001",
        "S172",
        "S179"
      ],
      "conclusion": "D109",
      "cf": 0.9,
      "description": "IF Trẻ từ 6 tháng đến 5 tuổi (S445) AND Sốt (≥ 38°C) (S001) AND Co giật (S172) AND Không có dấu hiệu màng não (S179) THEN Co giật do sốt ở trẻ em (D109) [CF = 0.90] | Căn cứ: QĐ 3312/QĐ-BYT (2015)"
    },
    {
      "id": "R412",
      "name": "Chóng mặt tư thế kịch phát lành tính: Chóng mặt khi đổi tư thế + Dix-Hallpike (+)",
      "premises": [
        "S168",
        "S435"
      ],
      "conclusion": "D110",
      "cf": 0.95,
      "description": "IF Chóng mặt quay khi thay đổi tư thế đầu (S168) AND Nghiệm pháp Dix-Hallpike dương tính (S435) THEN Chóng mặt tư thế kịch phát lành tính (D110) [CF = 0.95] | Căn cứ: AAO-HNS BPPV 2017"
    },
    {
      "id": "R413",
      "name": "Chóng mặt tư thế kịch phát lành tính: Chóng mặt quay khi đổi tư thế, cơn ngắn < 1 phút",
      "premises": [
        "S168",
        "S169"
      ],
      "conclusion": "D110",
      "cf": 0.82,
      "description": "IF Chóng mặt quay khi thay đổi tư thế đầu (S168) AND Cơn chóng mặt ngắn dưới 1 phút (S169) THEN Chóng mặt tư thế kịch phát lành tính (D110) [CF = 0.82] | Căn cứ: AAO-HNS BPPV 2017"
    },
    {
      "id": "R414",
      "name": "Thiếu máu thiếu sắt: Da xanh + Hb giảm + MCV giảm, ferritin thấp",
      "premises": [
        "S019",
        "S436",
        "S437"
      ],
      "conclusion": "D111",
      "cf": 0.95,
      "description": "IF Da xanh, niêm mạc nhợt (S019) AND Hemoglobin dưới ngưỡng theo tuổi, giới (WHO) (S436) AND MCV giảm, ferritin thấp (S437) THEN Thiếu máu thiếu sắt (D111) [CF = 0.95] | Căn cứ: WHO Hb cutoffs 2024"
    },
    {
      "id": "R415",
      "name": "Thiếu máu thiếu sắt: Da xanh, mệt mỏi + rong kinh",
      "premises": [
        "S019",
        "S010",
        "S286"
      ],
      "conclusion": "D111",
      "cf": 0.7,
      "description": "IF Da xanh, niêm mạc nhợt (S019) AND Mệt mỏi, chán ăn (S010) AND Rong kinh, cường kinh (S286) THEN Thiếu máu thiếu sắt (D111) [CF = 0.70] | Căn cứ: WHO Hb cutoffs 2024"
    },
    {
      "id": "R416",
      "name": "Thiếu máu thiếu sắt: Hb giảm + MCV giảm, ferritin thấp",
      "premises": [
        "S436",
        "S437"
      ],
      "conclusion": "D111",
      "cf": 0.92,
      "description": "IF Hemoglobin dưới ngưỡng theo tuổi, giới (WHO) (S436) AND MCV giảm, ferritin thấp (S437) THEN Thiếu máu thiếu sắt (D111) [CF = 0.92] | Căn cứ: WHO Hb cutoffs 2024"
    },
    {
      "id": "R417",
      "name": "Tiền sản giật: Thai > 20 tuần + huyết áp ≥ 140/90 + protein niệu",
      "premises": [
        "S278",
        "S203",
        "S423"
      ],
      "conclusion": "D112",
      "cf": 0.92,
      "description": "IF Đang mang thai trên 20 tuần (S278) AND Huyết áp ≥ 140/90 mmHg qua nhiều lần đo (S203) AND Protein niệu dương tính (S423) THEN Tiền sản giật (D112) [CF = 0.92] | Căn cứ: QĐ 315/QĐ-BYT (2015)"
    },
    {
      "id": "R418",
      "name": "Tiền sản giật: Thai > 20 tuần + tăng huyết áp + đau đầu, nhìn mờ",
      "premises": [
        "S278",
        "S203",
        "S279"
      ],
      "conclusion": "D112",
      "cf": 0.88,
      "description": "IF Đang mang thai trên 20 tuần (S278) AND Huyết áp ≥ 140/90 mmHg qua nhiều lần đo (S203) AND Đau đầu, nhìn mờ khi mang thai (S279) THEN Tiền sản giật (D112) [CF = 0.88] | Căn cứ: QĐ 315/QĐ-BYT (2015)"
    },
    {
      "id": "R419",
      "name": "Tiền sản giật: Thai > 20 tuần + tăng huyết áp + phù",
      "premises": [
        "S278",
        "S203",
        "HC26"
      ],
      "conclusion": "D112",
      "cf": 0.75,
      "description": "IF Đang mang thai trên 20 tuần (S278) AND Huyết áp ≥ 140/90 mmHg qua nhiều lần đo (S203) AND Hội chứng phù (HC26) THEN Tiền sản giật (D112) [CF = 0.75] | Căn cứ: QĐ 315/QĐ-BYT (2015)"
    },
    {
      "id": "R420",
      "name": "Thai ngoài tử cung: Chậm kinh + ra huyết bất thường + đau hạ vị",
      "premises": [
        "S280",
        "S281",
        "S282"
      ],
      "conclusion": "D113",
      "cf": 0.75,
      "description": "IF Chậm kinh (S280) AND Ra huyết âm đạo bất thường (S281) AND Đau bụng vùng hạ vị (S282) THEN Thai ngoài tử cung (D113) [CF = 0.75] | Căn cứ: QĐ 315/QĐ-BYT (2015)"
    },
    {
      "id": "R421",
      "name": "Thai ngoài tử cung: hCG (+) + siêu âm không thấy túi thai trong tử cung + đau hạ vị",
      "premises": [
        "S438",
        "S439",
        "S282"
      ],
      "conclusion": "D113",
      "cf": 0.92,
      "description": "IF hCG dương tính (S438) AND Siêu âm không thấy túi thai trong buồng tử cung (S439) AND Đau bụng vùng hạ vị (S282) THEN Thai ngoài tử cung (D113) [CF = 0.92] | Căn cứ: QĐ 315/QĐ-BYT (2015)"
    },
    {
      "id": "R422",
      "name": "Thai ngoài tử cung: Chậm kinh + đau hạ vị + sốc (nghi vỡ khối thai)",
      "premises": [
        "S280",
        "S282",
        "HC03"
      ],
      "conclusion": "D113",
      "cf": 0.88,
      "description": "IF Chậm kinh (S280) AND Đau bụng vùng hạ vị (S282) AND Hội chứng sốc (HC03) THEN Thai ngoài tử cung (D113) [CF = 0.88] | Căn cứ: QĐ 315/QĐ-BYT (2015)"
    },
    {
      "id": "R423",
      "name": "Viêm âm hộ - âm đạo do nấm Candida: Ngứa rát âm hộ + khí hư trắng như bột",
      "premises": [
        "S283",
        "S284"
      ],
      "conclusion": "D114",
      "cf": 0.88,
      "description": "IF Ngứa rát âm hộ (S283) AND Khí hư trắng đặc như bột, váng sữa (S284) THEN Viêm âm hộ - âm đạo do nấm Candida (D114) [CF = 0.88] | Căn cứ: QĐ 315/QĐ-BYT (2015)"
    },
    {
      "id": "R424",
      "name": "Viêm âm hộ - âm đạo do nấm Candida: Khí hư trắng + soi tươi có nấm Candida",
      "premises": [
        "S284",
        "S440"
      ],
      "conclusion": "D114",
      "cf": 0.95,
      "description": "IF Khí hư trắng đặc như bột, váng sữa (S284) AND Soi tươi khí hư có nấm Candida (S440) THEN Viêm âm hộ - âm đạo do nấm Candida (D114) [CF = 0.95] | Căn cứ: QĐ 315/QĐ-BYT (2015)"
    },
    {
      "id": "R425",
      "name": "Viêm âm đạo do trùng roi Trichomonas: Khí hư vàng xanh có bọt, hôi + ngứa",
      "premises": [
        "S285",
        "S283"
      ],
      "conclusion": "D115",
      "cf": 0.85,
      "description": "IF Khí hư vàng xanh, có bọt, mùi hôi (S285) AND Ngứa rát âm hộ (S283) THEN Viêm âm đạo do trùng roi Trichomonas (D115) [CF = 0.85] | Căn cứ: QĐ 315/QĐ-BYT (2015)"
    },
    {
      "id": "R426",
      "name": "Viêm âm đạo do trùng roi Trichomonas: Khí hư + soi tươi thấy Trichomonas",
      "premises": [
        "S285",
        "S441"
      ],
      "conclusion": "D115",
      "cf": 0.97,
      "description": "IF Khí hư vàng xanh, có bọt, mùi hôi (S285) AND Soi tươi khí hư có Trichomonas (S441) THEN Viêm âm đạo do trùng roi Trichomonas (D115) [CF = 0.97] | Căn cứ: QĐ 315/QĐ-BYT (2015)"
    }
  ],
  "testCases": [
    {
      "id": "TC01",
      "name": "Ca 1: Sốt xuất huyết Dengue (suy diễn đa tầng)",
      "patientInfo": "Nam, 26 tuổi, sống tại vùng dịch, sốt cao ngày 3",
      "selectedSymptoms": [
        {
          "id": "S288",
          "cf": 1
        },
        {
          "id": "S002",
          "cf": 1
        },
        {
          "id": "S015",
          "cf": 0.9
        },
        {
          "id": "S156",
          "cf": 0.9
        },
        {
          "id": "S157",
          "cf": 0.9
        },
        {
          "id": "S117",
          "cf": 0.9
        }
      ],
      "expectedDisease": "D001",
      "clinicalNote": "Chu kỳ 1 sinh Hội chứng sốt vi rút; chu kỳ 2 sinh Ca nghi ngờ Dengue; kết hợp xuất huyết dưới da kết luận sốt xuất huyết Dengue (QĐ 2760/QĐ-BYT).",
      "isChainingBenchmark": true
    },
    {
      "id": "TC02",
      "name": "Ca 2: Sốt xuất huyết Dengue có dấu hiệu cảnh báo",
      "patientInfo": "Nữ, 19 tuổi, sốt ngày 5, đau bụng vùng gan, nôn nhiều",
      "selectedSymptoms": [
        {
          "id": "S288",
          "cf": 1
        },
        {
          "id": "S002",
          "cf": 1
        },
        {
          "id": "S015",
          "cf": 1
        },
        {
          "id": "S156",
          "cf": 1
        },
        {
          "id": "S089",
          "cf": 1
        },
        {
          "id": "S079",
          "cf": 0.9
        },
        {
          "id": "S336",
          "cf": 1
        }
      ],
      "expectedDisease": "D002",
      "clinicalNote": "Ca nghi ngờ Dengue kèm ≥ 1 dấu hiệu cảnh báo theo QĐ 2760/QĐ-BYT - cần nhập viện.",
      "isChainingBenchmark": true
    },
    {
      "id": "TC03",
      "name": "Ca 3: Cúm mùa",
      "patientInfo": "Nam, 35 tuổi, khởi phát đột ngột, vợ đang mắc cúm",
      "selectedSymptoms": [
        {
          "id": "S002",
          "cf": 1
        },
        {
          "id": "S024",
          "cf": 0.9
        },
        {
          "id": "S015",
          "cf": 1
        },
        {
          "id": "S156",
          "cf": 0.8
        },
        {
          "id": "S008",
          "cf": 0.9
        },
        {
          "id": "S291",
          "cf": 1
        }
      ],
      "expectedDisease": "D004",
      "clinicalNote": "Hội chứng giống cúm (ILI) + tiếp xúc người mắc cúm (QĐ 1840/QĐ-BYT).",
      "isChainingBenchmark": true
    },
    {
      "id": "TC04",
      "name": "Ca 4: Bệnh sởi ở trẻ chưa tiêm phòng",
      "patientInfo": "Bé trai, 4 tuổi, chưa tiêm vắc xin sởi mũi 2",
      "selectedSymptoms": [
        {
          "id": "S001",
          "cf": 1
        },
        {
          "id": "S024",
          "cf": 0.9
        },
        {
          "id": "S060",
          "cf": 0.9
        },
        {
          "id": "S263",
          "cf": 1
        },
        {
          "id": "S120",
          "cf": 1
        },
        {
          "id": "S306",
          "cf": 1
        }
      ],
      "expectedDisease": "D005",
      "clinicalNote": "Viêm long + ban dát sẩn mọc từ mặt (QĐ 1019/QĐ-BYT).",
      "isChainingBenchmark": true
    },
    {
      "id": "TC05",
      "name": "Ca 5: Tay chân miệng độ 2a",
      "patientInfo": "Bé gái, 3 tuổi, học mầm non",
      "selectedSymptoms": [
        {
          "id": "S001",
          "cf": 0.9
        },
        {
          "id": "S115",
          "cf": 1
        },
        {
          "id": "S123",
          "cf": 1
        },
        {
          "id": "S176",
          "cf": 1
        },
        {
          "id": "S444",
          "cf": 1
        }
      ],
      "expectedDisease": "D008",
      "clinicalNote": "Giật mình chới với là dấu hiệu độ 2a theo QĐ 292/QĐ-BYT - cần nhập viện.",
      "isChainingBenchmark": true
    },
    {
      "id": "TC06",
      "name": "Ca 6: Viêm màng não nhiễm khuẩn",
      "patientInfo": "Nam, 22 tuổi, sốt cao, đau đầu dữ dội, nôn vọt",
      "selectedSymptoms": [
        {
          "id": "S002",
          "cf": 1
        },
        {
          "id": "S177",
          "cf": 1
        },
        {
          "id": "S156",
          "cf": 1
        },
        {
          "id": "S080",
          "cf": 1
        },
        {
          "id": "S178",
          "cf": 0.9
        }
      ],
      "expectedDisease": "D023",
      "clinicalNote": "Sốt cao + hội chứng màng não (QĐ 5642/QĐ-BYT).",
      "isChainingBenchmark": true
    },
    {
      "id": "TC07",
      "name": "Ca 7: Đột quỵ não",
      "patientInfo": "Nữ, 68 tuổi, tăng huyết áp, đột ngột yếu tay chân phải",
      "selectedSymptoms": [
        {
          "id": "S186",
          "cf": 1
        },
        {
          "id": "S185",
          "cf": 1
        },
        {
          "id": "S187",
          "cf": 0.9
        },
        {
          "id": "S188",
          "cf": 1
        },
        {
          "id": "S203",
          "cf": 1
        }
      ],
      "expectedDisease": "D054",
      "clinicalNote": "Hội chứng thần kinh khu trú (FAST) khởi phát đột ngột (QĐ 5331/QĐ-BYT).",
      "isChainingBenchmark": true
    },
    {
      "id": "TC08",
      "name": "Ca 8: Đái tháo đường típ 2",
      "patientInfo": "Nam, 52 tuổi, béo phì, khát nhiều, sụt cân",
      "selectedSymptoms": [
        {
          "id": "S219",
          "cf": 1
        },
        {
          "id": "S220",
          "cf": 0.8
        },
        {
          "id": "S398",
          "cf": 1
        },
        {
          "id": "S397",
          "cf": 1
        },
        {
          "id": "S451",
          "cf": 1
        },
        {
          "id": "S446",
          "cf": 1
        }
      ],
      "expectedDisease": "D070",
      "clinicalNote": "Triệu chứng tăng đường huyết + glucose bất kỳ ≥ 11,1 mmol/L, HbA1c ≥ 6,5% (QĐ 5481/QĐ-BYT).",
      "isChainingBenchmark": true
    },
    {
      "id": "TC09",
      "name": "Ca 9: Viêm khớp dạng thấp",
      "patientInfo": "Nữ, 45 tuổi, đau sưng khớp bàn tay hai bên 3 tháng",
      "selectedSymptoms": [
        {
          "id": "S236",
          "cf": 1
        },
        {
          "id": "S238",
          "cf": 1
        },
        {
          "id": "S237",
          "cf": 1
        },
        {
          "id": "S240",
          "cf": 1
        },
        {
          "id": "S411",
          "cf": 1
        },
        {
          "id": "S412",
          "cf": 0.9
        }
      ],
      "expectedDisease": "D078",
      "clinicalNote": "Viêm khớp nhỏ đối xứng > 6 tuần + RF/anti-CCP (+) (QĐ 361/QĐ-BYT, ACR/EULAR 2010).",
      "isChainingBenchmark": true
    },
    {
      "id": "TC10",
      "name": "Ca 10: Viêm thận bể thận cấp",
      "patientInfo": "Nữ, 30 tuổi, sốt rét run, đau hông lưng phải",
      "selectedSymptoms": [
        {
          "id": "S001",
          "cf": 1
        },
        {
          "id": "S008",
          "cf": 1
        },
        {
          "id": "S255",
          "cf": 1
        },
        {
          "id": "S256",
          "cf": 1
        },
        {
          "id": "S252",
          "cf": 0.9
        },
        {
          "id": "S253",
          "cf": 0.9
        }
      ],
      "expectedDisease": "D093",
      "clinicalNote": "Sốt + đau hông lưng + hội chứng bàng quang (QĐ 3931/QĐ-BYT).",
      "isChainingBenchmark": true
    },
    {
      "id": "TC11",
      "name": "Ca 11: Gút cấp",
      "patientInfo": "Nam, 48 tuổi, sưng đau ngón chân cái sau bữa nhậu",
      "selectedSymptoms": [
        {
          "id": "S234",
          "cf": 1
        },
        {
          "id": "S235",
          "cf": 1
        },
        {
          "id": "S409",
          "cf": 1
        },
        {
          "id": "S312",
          "cf": 1
        }
      ],
      "expectedDisease": "D077",
      "clinicalNote": "Viêm khớp bàn ngón chân cái cấp về đêm + acid uric tăng (QĐ 361/QĐ-BYT)."
    },
    {
      "id": "TC12",
      "name": "Ca 12: Glôcôm góc đóng cơn cấp",
      "patientInfo": "Nữ, 62 tuổi, đau nhức mắt trái dữ dội, nhìn mờ",
      "selectedSymptoms": [
        {
          "id": "S263",
          "cf": 1
        },
        {
          "id": "S268",
          "cf": 1
        },
        {
          "id": "S269",
          "cf": 1
        },
        {
          "id": "S271",
          "cf": 1
        },
        {
          "id": "S272",
          "cf": 0.9
        },
        {
          "id": "S077",
          "cf": 0.8
        }
      ],
      "expectedDisease": "D101",
      "clinicalNote": "Mắt đỏ giảm thị lực + đau lan nửa đầu + quầng xanh đỏ (QĐ 40/QĐ-BYT) - cấp cứu nhãn khoa.",
      "isChainingBenchmark": true
    }
  ]
};

// Export to window for browser usage
if (typeof window !== "undefined") {
  window.DEFAULT_KNOWLEDGE_BASE = DEFAULT_KNOWLEDGE_BASE;
}
