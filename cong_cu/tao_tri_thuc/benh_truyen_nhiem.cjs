/**
 * NHÓM BỆNH TRUYỀN NHIỄM
 * Mỗi luật: [ "khoá_tiền_đề cách nhau bởi dấu cách", CF, "nhãn luật (tuỳ chọn)", "khoá nguồn riêng (tuỳ chọn)" ]
 */
module.exports = [
  {
    k: "sxh", n: "Sốt xuất huyết Dengue", sci: "Dengue fever", cat: "Bệnh truyền nhiễm do vi rút lây qua muỗi Aedes",
    sev: "Trung bình; có thể diễn tiến nặng vào ngày 3-7 (giai đoạn nguy hiểm)",
    desc: "Bệnh truyền nhiễm cấp tính do vi rút Dengue (4 tuýp DEN-1 đến DEN-4) lây qua muỗi Aedes aegypti. Diễn tiến 3 giai đoạn: sốt, nguy hiểm (thoát huyết tương, xuất huyết) và hồi phục.",
    warn: "Vật vã, li bì; đau bụng vùng gan hoặc ấn đau vùng gan; nôn nhiều; xuất huyết niêm mạc; tiểu ít; Hct tăng kèm tiểu cầu giảm nhanh.",
    treat: "Hạ sốt bằng Paracetamol đơn chất, tuyệt đối không dùng Aspirin, Ibuprofen; uống nhiều nước, Oresol; theo dõi công thức máu (Hct, tiểu cầu) hằng ngày từ ngày 3; tái khám ngay khi có dấu hiệu cảnh báo.",
    src: "BYT_2760",
    r: [
      ["dich_te_vung_sxh sot_cao_dot_ngot dau_hoc_mat dau_co", 0.7, "Ca nghi ngờ: vùng dịch + sốt cao đột ngột + đau hốc mắt, đau cơ"],
      ["sot_cao_dot_ngot xuat_huyet_duoi_da tieu_cau_giam", 0.85, "Sốt cao + xuất huyết dưới da + tiểu cầu giảm"],
      ["sot_cao_dot_ngot ns1_duong_tinh", 0.95, "Ca xác định: sốt + NS1 Dengue dương tính"],
      ["hc_sot_virus xuat_huyet_duoi_da", 0.85, "Hội chứng sốt vi rút + xuất huyết dưới da"],
      ["hc_nghi_dengue bach_cau_giam", 0.8, "Ca nghi ngờ Dengue + bạch cầu giảm"]
    ]
  },
  {
    k: "sxh_canh_bao", n: "Sốt xuất huyết Dengue có dấu hiệu cảnh báo", sci: "Dengue with warning signs", cat: "Bệnh truyền nhiễm do vi rút lây qua muỗi Aedes",
    sev: "Nặng - cần nhập viện theo dõi, truyền dịch khi có chỉ định",
    desc: "Giai đoạn nguy hiểm của sốt xuất huyết Dengue (thường ngày 3-7) có một hoặc nhiều dấu hiệu cảnh báo, báo hiệu thoát huyết tương và nguy cơ sốc.",
    warn: "Chân tay lạnh, mạch nhanh nhỏ, huyết áp kẹt (hiệu áp ≤ 20 mmHg), tiểu ít - dấu hiệu chuyển sang sốc Dengue.",
    treat: "Nhập viện; truyền dịch Ringer lactat/NaCl 0,9% theo phác đồ khi có chỉ định; theo dõi mạch, huyết áp, nước tiểu, Hct mỗi 1-4 giờ.",
    src: "BYT_2760",
    r: [
      ["hc_nghi_dengue dau_bung_vung_gan", 0.85, "Ca nghi Dengue + đau bụng/ấn đau vùng gan"],
      ["hc_nghi_dengue non_nhieu", 0.8, "Ca nghi Dengue + nôn nhiều"],
      ["hc_nghi_dengue xuat_huyet_niem_mac", 0.85, "Ca nghi Dengue + xuất huyết niêm mạc"],
      ["hc_nghi_dengue li_bi_vat_va", 0.85, "Ca nghi Dengue + vật vã, li bì"],
      ["hc_nghi_dengue hct_tang_tieu_cau_giam_nhanh", 0.9, "Ca nghi Dengue + Hct tăng kèm tiểu cầu giảm nhanh"]
    ]
  },
  {
    k: "sxh_nang", n: "Sốt xuất huyết Dengue nặng", sci: "Severe dengue", cat: "Bệnh truyền nhiễm do vi rút lây qua muỗi Aedes",
    sev: "Rất nặng - cấp cứu (sốc Dengue, xuất huyết nặng, suy tạng)",
    desc: "Thể nặng của sốt xuất huyết Dengue với thoát huyết tương nặng dẫn tới sốc, xuất huyết nặng hoặc suy tạng (gan, thần kinh, tim, thận).",
    warn: "Sốc kéo dài, sốc sâu (không đo được mạch, huyết áp), xuất huyết tiêu hóa, rối loạn ý thức, AST/ALT ≥ 1000 U/L.",
    treat: "Cấp cứu hồi sức: chống sốc bằng dịch tinh thể/cao phân tử theo phác đồ, truyền máu khi xuất huyết nặng, điều trị suy tạng tại tuyến có khả năng hồi sức.",
    src: "BYT_2760",
    r: [
      ["hc_nghi_dengue hc_soc", 0.92, "Ca nghi Dengue + hội chứng sốc"],
      ["hc_nghi_dengue xuat_huyet_tieu_hoa", 0.88, "Ca nghi Dengue + xuất huyết tiêu hóa"],
      ["hc_nghi_dengue men_gan_tang_cao", 0.85, "Ca nghi Dengue + AST/ALT ≥ 1000 U/L"],
      ["hc_nghi_dengue roi_loan_y_thuc", 0.85, "Ca nghi Dengue + rối loạn ý thức"]
    ]
  },
  {
    k: "cum", n: "Cúm mùa", sci: "Seasonal influenza", cat: "Bệnh truyền nhiễm do vi rút lây qua đường hô hấp",
    sev: "Thường nhẹ, tự khỏi; nặng ở người cao tuổi, trẻ nhỏ, phụ nữ có thai, người có bệnh nền",
    desc: "Bệnh nhiễm vi rút cúm A (H1N1, H3N2) hoặc cúm B, lây qua giọt bắn, khởi phát đột ngột với sốt, đau cơ, đau đầu và triệu chứng hô hấp.",
    warn: "Khó thở, thở nhanh, SpO2 < 94%, đau ngực, lơ mơ, sốt cao kéo dài trên 3 ngày, bệnh nền nặng lên.",
    treat: "Nghỉ ngơi, cách ly, hạ sốt bằng Paracetamol, uống đủ nước; thuốc kháng vi rút (Oseltamivir) cho nhóm nguy cơ cao hoặc thể nặng theo chỉ định của bác sĩ.",
    src: "BYT_1840",
    r: [
      ["hc_giong_cum dau_co nhuc_dau", 0.75, "Hội chứng giống cúm + đau cơ + đau đầu"],
      ["sot_cao_dot_ngot on_lanh dau_co ho_khan", 0.72, "Sốt cao đột ngột, ớn lạnh, đau cơ, ho khan"],
      ["hc_giong_cum tiep_xuc_nguoi_cum", 0.78, "Hội chứng giống cúm + tiếp xúc người mắc cúm"],
      ["hc_giong_cum test_cum_duong_tinh", 0.95, "Ca xác định: test nhanh/RT-PCR cúm dương tính"],
      ["hc_sot_virus hc_ho_hap_tren", 0.7, "Hội tụ: hội chứng sốt vi rút + viêm hô hấp trên"]
    ]
  },
  {
    k: "soi", n: "Bệnh sởi", sci: "Measles (Rubeola)", cat: "Bệnh truyền nhiễm do vi rút lây qua đường hô hấp",
    sev: "Trung bình đến nặng; biến chứng viêm phổi, viêm não, tiêu chảy, loét giác mạc",
    desc: "Bệnh truyền nhiễm cấp tính do vi rút sởi (Morbillivirus), lây rất mạnh qua đường hô hấp. Đặc trưng bởi sốt, viêm long (ho, chảy mũi, mắt đỏ), hạt Koplik và ban dát sẩn mọc theo trình tự từ sau tai, mặt xuống thân, chi.",
    warn: "Thở nhanh, rút lõm lồng ngực, li bì, co giật, tiêu chảy mất nước, giảm thị lực.",
    treat: "Cách ly ít nhất 4 ngày sau phát ban; hạ sốt, bù dịch, dinh dưỡng; bổ sung Vitamin A theo phác đồ; vệ sinh mắt, mũi, miệng; phát hiện sớm biến chứng.",
    src: "BYT_1019",
    r: [
      ["sot hc_viem_long ban_dat_san_tu_mat", 0.92, "Sốt + viêm long + ban dát sẩn mọc từ mặt"],
      ["sot hat_koplik", 0.9, "Sốt + hạt Koplik ở niêm mạc má"],
      ["hc_viem_long sot chua_tiem_soi", 0.7, "Viêm long + sốt ở người chưa tiêm vắc xin sởi"],
      ["sot ban_dat_san_tu_mat igm_soi_duong_tinh", 0.97, "Ca xác định: IgM sởi dương tính"],
      ["hc_sot_virus ban_dat_san_tu_mat", 0.75, "Hội chứng sốt vi rút + ban dát sẩn từ mặt"]
    ]
  },
  {
    k: "rubella", n: "Bệnh Rubella", sci: "Rubella (German measles)", cat: "Bệnh truyền nhiễm do vi rút lây qua đường hô hấp",
    sev: "Nhẹ ở trẻ em; nguy hiểm khi mắc trong 3 tháng đầu thai kỳ (hội chứng Rubella bẩm sinh)",
    desc: "Bệnh do vi rút Rubella, biểu hiện sốt nhẹ, ban dát sẩn nhỏ lan nhanh trong 24 giờ, hạch sau tai - chẩm sưng đau, có thể đau khớp ở người lớn.",
    warn: "Phụ nữ mang thai tiếp xúc hoặc nghi mắc Rubella cần được tư vấn sản khoa ngay.",
    treat: "Điều trị triệu chứng, cách ly 7 ngày sau phát ban; tiêm vắc xin MR/MMR phòng bệnh.",
    src: "WHO_RUBELLA",
    r: [
      ["sot_nhe ban_dat_san_nho hach_sau_tai", 0.8, "Sốt nhẹ + ban dát sẩn nhỏ + hạch sau tai, chẩm"],
      ["ban_dat_san_nho hach_sau_tai dau_khop", 0.72, "Ban + hạch sau tai + đau khớp"],
      ["sot_nhe ban_dat_san_nho igm_rubella_duong_tinh", 0.95, "Ca xác định: IgM Rubella dương tính"]
    ]
  },
  {
    k: "covid", n: "COVID-19", sci: "Coronavirus disease 2019 (SARS-CoV-2)", cat: "Bệnh truyền nhiễm do vi rút lây qua đường hô hấp",
    sev: "Từ không triệu chứng đến nguy kịch; nặng ở người cao tuổi, có bệnh nền, chưa tiêm vắc xin",
    desc: "Bệnh do vi rút SARS-CoV-2 lây qua giọt bắn và khí dung. Biểu hiện sốt, ho, đau họng, mệt mỏi, mất khứu giác/vị giác; có thể viêm phổi, suy hô hấp (ARDS).",
    warn: "Khó thở, thở nhanh > 20 lần/phút, SpO2 < 96%, đau tức ngực, lơ mơ, tím tái.",
    treat: "Cách ly, theo dõi SpO2 và nhịp thở; điều trị triệu chứng; thuốc kháng vi rút cho nhóm nguy cơ theo chỉ định; nhập viện khi có dấu hiệu nặng.",
    src: "BYT_250",
    r: [
      ["ho_khan dau_hong mat_khuu_giac", 0.85, "Ho + đau họng + mất khứu giác/vị giác"],
      ["hc_giong_cum mat_khuu_giac", 0.85, "Hội chứng giống cúm + mất khứu giác"],
      ["sot ho_khan test_covid_duong_tinh", 0.97, "Ca xác định: xét nghiệm SARS-CoV-2 dương tính"],
      ["sot ho_khan tiep_xuc_ca_covid", 0.7, "Sốt + ho + tiếp xúc ca bệnh COVID-19"],
      ["hc_giong_cum kho_tho spo2_giam", 0.7, "Hội chứng giống cúm + khó thở + SpO2 giảm"]
    ]
  },
  {
    k: "tcm", n: "Bệnh tay chân miệng", sci: "Hand, foot and mouth disease (Enterovirus)", cat: "Bệnh truyền nhiễm do vi rút đường ruột",
    sev: "Đa số nhẹ; EV71 có thể gây biến chứng thần kinh, tim mạch, hô hấp nguy hiểm ở trẻ < 5 tuổi",
    desc: "Bệnh do vi rút đường ruột (Coxsackievirus A16, Enterovirus 71) lây qua đường tiêu hóa và tiếp xúc, đặc trưng bởi sốt, loét miệng và phỏng nước ở lòng bàn tay, bàn chân, gối, mông.",
    warn: "Giật mình chới với, sốt cao ≥ 39°C khó hạ, nôn nhiều, run chi, đi loạng choạng, thở nhanh, mạch nhanh, li bì.",
    treat: "Độ 1 điều trị ngoại trú: hạ sốt, dinh dưỡng, vệ sinh răng miệng, tái khám mỗi ngày; nhập viện ngay khi có giật mình hoặc dấu hiệu từ độ 2a trở lên.",
    src: "BYT_292",
    r: [
      ["loet_mieng phong_nuoc_tay_chan", 0.88, "Loét miệng + phỏng nước lòng bàn tay, bàn chân"],
      ["sot hc_phong_nuoc_tay_chan_mieng", 0.9, "Sốt + hội chứng phỏng nước tay chân miệng"],
      ["hc_phong_nuoc_tay_chan_mieng giat_minh", 0.92, "Tay chân miệng có giật mình (độ 2a trở lên)"],
      ["sot loet_mieng tre_duoi_5_tuoi", 0.55, "Trẻ < 5 tuổi sốt + loét miệng"]
    ]
  },
  {
    k: "thuy_dau", n: "Thủy đậu", sci: "Varicella (Chickenpox)", cat: "Bệnh truyền nhiễm do vi rút lây qua đường hô hấp và tiếp xúc",
    sev: "Thường lành tính ở trẻ; nặng ở người lớn, phụ nữ có thai, trẻ sơ sinh, người suy giảm miễn dịch",
    desc: "Bệnh do vi rút Varicella-zoster, biểu hiện sốt nhẹ và phát ban phỏng nước nhiều lứa tuổi khác nhau trên da và niêm mạc, ngứa.",
    warn: "Sốt cao kéo dài, ho khó thở (viêm phổi), co giật, lơ mơ, nốt phỏng hóa mủ lan rộng.",
    treat: "Cách ly đến khi các nốt đóng vảy; giữ vệ sinh da, không làm vỡ nốt phỏng; hạ sốt bằng Paracetamol; Acyclovir cho người lớn, nhóm nguy cơ theo chỉ định.",
    src: "BYT_5642",
    r: [
      ["sot_nhe phong_nuoc_nhieu_lua_tuoi ngua", 0.88, "Sốt nhẹ + phỏng nước nhiều lứa tuổi + ngứa"],
      ["phong_nuoc_nhieu_lua_tuoi phong_nuoc_niem_mac", 0.8, "Phỏng nước nhiều lứa tuổi ở da và niêm mạc"],
      ["phong_nuoc_nhieu_lua_tuoi tiep_xuc_thuy_dau", 0.85, "Phỏng nước + tiếp xúc người mắc thủy đậu/zona"]
    ]
  },
  {
    k: "quai_bi", n: "Quai bị", sci: "Mumps", cat: "Bệnh truyền nhiễm do vi rút lây qua đường hô hấp",
    sev: "Thường nhẹ; biến chứng viêm tinh hoàn, viêm tụy, viêm màng não",
    desc: "Bệnh do vi rút quai bị (Paramyxovirus), đặc trưng bởi sốt và sưng đau tuyến mang tai một hoặc hai bên.",
    warn: "Sưng đau tinh hoàn, đau bụng thượng vị dữ dội, đau đầu, nôn, cứng gáy.",
    treat: "Nghỉ ngơi, cách ly 9 ngày từ khi sưng tuyến; hạ sốt, giảm đau, ăn lỏng; theo dõi biến chứng.",
    src: "BYT_5642",
    r: [
      ["sot sung_tuyen_mang_tai", 0.88, "Sốt + sưng đau tuyến mang tai"],
      ["sung_tuyen_mang_tai sung_dau_tinh_hoan", 0.85, "Sưng tuyến mang tai + viêm tinh hoàn"],
      ["sung_tuyen_mang_tai tiep_xuc_quai_bi", 0.85, "Sưng tuyến mang tai + tiếp xúc người mắc quai bị"]
    ]
  },
  {
    k: "thuong_han", n: "Thương hàn", sci: "Typhoid fever (Salmonella Typhi)", cat: "Bệnh truyền nhiễm qua đường tiêu hóa",
    sev: "Nặng nếu biến chứng xuất huyết tiêu hóa, thủng ruột",
    desc: "Bệnh nhiễm khuẩn toàn thân do Salmonella Typhi/Paratyphi, sốt tăng dần kéo dài, mạch nhiệt phân ly, lưỡi bẩn, bụng chướng, gan lách to, đào ban.",
    warn: "Đau bụng dữ dội, đi ngoài phân đen hoặc máu, bụng cứng (thủng ruột), li bì, mê sảng.",
    treat: "Kháng sinh theo kháng sinh đồ (fluoroquinolon, cephalosporin thế hệ 3, azithromycin) theo chỉ định; bù nước, dinh dưỡng mềm; theo dõi biến chứng.",
    src: "BYT_5642",
    r: [
      ["sot_keo_dai_tang_dan hc_nhiem_trung_nhiem_doc mach_nhiet_phan_ly", 0.82, "Sốt tăng dần + nhiễm trùng nhiễm độc + mạch nhiệt phân ly"],
      ["sot_keo_dai_tang_dan gan_lach_to dao_ban", 0.8, "Sốt kéo dài + gan lách to + đào ban"],
      ["sot_keo_dai_tang_dan cay_mau_salmonella", 0.97, "Ca xác định: cấy máu/phân Salmonella Typhi"],
      ["sot_keo_dai_tang_dan tao_bon_hoac_tieu_chay an_uong_khong_ve_sinh", 0.6, "Sốt kéo dài + rối loạn tiêu hóa + ăn uống mất vệ sinh"]
    ]
  },
  {
    k: "ta", n: "Bệnh tả", sci: "Cholera (Vibrio cholerae)", cat: "Bệnh truyền nhiễm cấp tính qua đường tiêu hóa",
    sev: "Rất nguy hiểm: mất nước nặng, trụy mạch, tử vong nhanh nếu không bù dịch kịp",
    desc: "Bệnh do Vibrio cholerae, tiêu chảy cấp ồ ạt phân toàn nước như nước vo gạo, không đau bụng, không sốt, kèm nôn, dẫn đến mất nước và điện giải nhanh.",
    warn: "Mắt trũng, khát dữ dội hoặc không uống được, mạch nhanh nhỏ, tiểu ít, chuột rút, li bì.",
    treat: "Bù nước và điện giải khẩn cấp (Oresol; Ringer lactat đường tĩnh mạch khi mất nước nặng); kháng sinh (doxycyclin/azithromycin) theo chỉ định; cách ly, báo dịch.",
    src: "BYT_4178",
    r: [
      ["tieu_chay_nuoc_vo_gao non hc_mat_nuoc", 0.88, "Tiêu chảy phân nước vo gạo + nôn + mất nước"],
      ["tieu_chay_nuoc_vo_gao dich_te_vung_ta", 0.85, "Tiêu chảy nước vo gạo + yếu tố dịch tễ tả"],
      ["tieu_chay_nuoc_vo_gao cay_phan_vibrio", 0.98, "Ca xác định: cấy phân Vibrio cholerae"]
    ]
  },
  {
    k: "ly_truc_khuan", n: "Lỵ trực khuẩn", sci: "Shigellosis", cat: "Bệnh truyền nhiễm qua đường tiêu hóa",
    sev: "Trung bình; nặng ở trẻ nhỏ, người già (mất nước, nhiễm độc)",
    desc: "Bệnh nhiễm khuẩn đại tràng do Shigella: sốt, hội chứng lỵ (đau quặn, mót rặn, phân nhầy máu nhiều lần).",
    warn: "Sốt cao, li bì, co giật ở trẻ, mất nước, đi ngoài trên 10 lần/ngày.",
    treat: "Bù nước - điện giải; kháng sinh (ciprofloxacin, azithromycin, ceftriaxon) theo chỉ định; không dùng thuốc cầm tiêu chảy.",
    src: "BYT_5642",
    r: [
      ["sot hc_ly", 0.82, "Sốt + hội chứng lỵ"],
      ["hc_ly phan_nhieu_lan_it_phan", 0.72, "Hội chứng lỵ + đi ngoài nhiều lần, ít phân"],
      ["hc_ly cay_phan_shigella", 0.97, "Ca xác định: cấy phân Shigella"]
    ]
  },
  {
    k: "ly_amip", n: "Lỵ amip", sci: "Amoebic dysentery (Entamoeba histolytica)", cat: "Bệnh ký sinh trùng đường ruột",
    sev: "Trung bình; có thể áp xe gan amip",
    desc: "Bệnh do Entamoeba histolytica: hội chứng lỵ thường không sốt hoặc sốt nhẹ, phân nhầy máu như máu cá, diễn tiến bán cấp, dễ tái phát.",
    warn: "Đau hạ sườn phải, sốt, gan to đau (áp xe gan amip).",
    treat: "Metronidazol theo chỉ định, sau đó thuốc diệt kén; vệ sinh ăn uống.",
    src: "BYT_5642",
    r: [
      ["hc_ly khong_sot_hoac_sot_nhe", 0.72, "Hội chứng lỵ không sốt hoặc sốt nhẹ"],
      ["hc_ly soi_phan_amip", 0.95, "Ca xác định: soi phân thấy amip ăn hồng cầu"]
    ]
  },
  {
    k: "bach_hau", n: "Bạch hầu", sci: "Diphtheria (Corynebacterium diphtheriae)", cat: "Bệnh truyền nhiễm cấp tính do vi khuẩn lây qua đường hô hấp",
    sev: "Rất nguy hiểm: tắc nghẽn đường thở, viêm cơ tim, viêm dây thần kinh",
    desc: "Bệnh do độc tố vi khuẩn bạch hầu, tạo giả mạc trắng ngà/xám dai dính ở họng, amidan, thanh quản; có thể gây cổ bạnh.",
    warn: "Khó thở thanh quản, cổ bạnh, mạch nhanh, loạn nhịp, tụt huyết áp.",
    treat: "Cách ly; huyết thanh kháng độc tố bạch hầu (SAD) sớm; kháng sinh (Penicillin/Erythromycin); theo dõi tim mạch; điều trị dự phòng người tiếp xúc.",
    src: "BYT_2957",
    r: [
      ["dau_hong gia_mac_hong sot_nhe", 0.88, "Đau họng + giả mạc trắng xám dính ở họng + sốt nhẹ"],
      ["gia_mac_hong co_banh", 0.92, "Giả mạc họng + cổ bạnh"],
      ["gia_mac_hong chua_tiem_bach_hau", 0.85, "Giả mạc họng ở người chưa tiêm đủ vắc xin bạch hầu"],
      ["gia_mac_hong cay_bach_hau", 0.98, "Ca xác định: nuôi cấy/PCR vi khuẩn bạch hầu"]
    ]
  },
  {
    k: "ho_ga", n: "Ho gà", sci: "Pertussis (Bordetella pertussis)", cat: "Bệnh truyền nhiễm do vi khuẩn lây qua đường hô hấp",
    sev: "Nguy hiểm ở trẻ < 6 tháng (ngừng thở, viêm phổi)",
    desc: "Bệnh do Bordetella pertussis: ho kéo dài ≥ 2 tuần, ho cơn kịch phát, tiếng rít khi hít vào, nôn sau ho.",
    warn: "Trẻ nhỏ có cơn ngừng thở, tím tái, co giật, bỏ bú.",
    treat: "Kháng sinh nhóm macrolid (azithromycin, erythromycin) theo chỉ định; nhập viện với trẻ < 6 tháng; tiêm vắc xin phòng bệnh.",
    src: "CDC_PERTUSSIS",
    r: [
      ["ho_keo_dai_2_tuan ho_con_kich_phat tieng_rit_hit_vao", 0.88, "Ho ≥ 2 tuần + ho cơn kịch phát + tiếng rít hít vào"],
      ["ho_keo_dai_2_tuan non_sau_ho", 0.72, "Ho ≥ 2 tuần + nôn sau ho"],
      ["ho_con_kich_phat ngung_tho_tre_nho", 0.85, "Ho cơn + cơn ngừng thở ở trẻ nhỏ"],
      ["ho_con_kich_phat pcr_ho_ga_duong_tinh", 0.97, "Ca xác định: PCR Bordetella pertussis dương tính"]
    ]
  },
  {
    k: "mpox", n: "Đậu mùa khỉ (Mpox)", sci: "Mpox (Monkeypox virus)", cat: "Bệnh truyền nhiễm do vi rút lây qua tiếp xúc gần",
    sev: "Phần lớn tự khỏi sau 2-4 tuần; nặng ở trẻ em, phụ nữ có thai, người suy giảm miễn dịch",
    desc: "Bệnh do vi rút mpox lây qua tiếp xúc da kề da, quan hệ tình dục, dịch tiết. Biểu hiện sốt, nổi hạch, phát ban tiến triển dát → sẩn → mụn nước → mụn mủ → đóng vảy.",
    warn: "Tổn thương lan rộng, tổn thương mắt, khó nuốt, đau trực tràng nặng, nhiễm trùng thứ phát.",
    treat: "Cách ly đến khi các tổn thương lành; điều trị triệu chứng, chăm sóc da, giảm đau; theo dõi biến chứng.",
    src: "BYT_465",
    r: [
      ["ban_mun_nuoc_mun_mu sung_hach tiep_xuc_mpox", 0.85, "Ban mụn nước/mủ + sưng hạch + tiếp xúc ca mpox"],
      ["sot ban_mun_nuoc_mun_mu sung_hach", 0.68, "Sốt + ban mụn nước/mủ + sưng hạch"],
      ["ban_mun_nuoc_mun_mu pcr_mpox_duong_tinh", 0.98, "Ca xác định: PCR mpox dương tính"]
    ]
  },
  {
    k: "lao_phoi", n: "Lao phổi", sci: "Pulmonary tuberculosis", cat: "Bệnh truyền nhiễm mạn tính lây qua đường hô hấp",
    sev: "Nguy hiểm, lây nhiễm cộng đồng; có thể kháng thuốc",
    desc: "Bệnh do Mycobacterium tuberculosis: ho kéo dài trên 2 tuần, sốt nhẹ về chiều, ra mồ hôi đêm, sụt cân, có thể ho ra máu.",
    warn: "Ho ra máu nhiều, khó thở, tràn khí màng phổi.",
    treat: "Điều trị phác đồ chống lao chuẩn (giai đoạn tấn công và duy trì) theo Chương trình Chống lao Quốc gia; điều trị có kiểm soát trực tiếp (DOT).",
    src: "BYT_162",
    r: [
      ["ho_keo_dai_2_tuan sot_nhe_ve_chieu mo_hoi_dem sut_can", 0.82, "Ho > 2 tuần + sốt chiều + mồ hôi đêm + sụt cân"],
      ["ho_keo_dai_2_tuan ho_ra_mau", 0.72, "Ho > 2 tuần + ho ra máu"],
      ["ho_keo_dai_2_tuan afb_duong_tinh", 0.97, "Ca xác định: AFB/Xpert MTB đờm dương tính"],
      ["ho_keo_dai_2_tuan tiep_xuc_nguoi_lao xquang_ton_thuong_dinh_phoi", 0.85, "Ho kéo dài + tiếp xúc nguồn lao + X-quang tổn thương đỉnh phổi"]
    ]
  },
  {
    k: "vp_cong_dong", n: "Viêm phổi mắc phải cộng đồng (người lớn)", sci: "Community-acquired pneumonia", cat: "Nhiễm khuẩn đường hô hấp dưới",
    sev: "Trung bình đến nặng (suy hô hấp, nhiễm khuẩn huyết); đánh giá theo CURB-65",
    desc: "Tình trạng nhiễm khuẩn nhu mô phổi xảy ra ngoài bệnh viện: sốt, ho khạc đờm, đau ngực, khó thở, ran nổ, X-quang có đám mờ mới.",
    warn: "Lú lẫn, thở > 30 lần/phút, huyết áp < 90/60 mmHg, tuổi ≥ 65 (CURB-65 ≥ 2 cần nhập viện).",
    treat: "Kháng sinh kinh nghiệm theo mức độ nặng (CURB-65) và căn nguyên; hạ sốt, bù dịch, thở oxy khi SpO2 < 92%.",
    src: "BYT_4815",
    r: [
      ["hc_viem_phoi xquang_dam_mo_phoi", 0.92, "Hội chứng viêm phổi + X-quang có đám mờ mới"],
      ["sot ho_dom dau_nguc_kieu_mang_phoi ran_no", 0.82, "Sốt + ho đờm + đau ngực + ran nổ"],
      ["hc_viem_phoi bach_cau_tang", 0.8, "Hội chứng viêm phổi + bạch cầu tăng"]
    ]
  },
  {
    k: "sot_mo", n: "Sốt mò", sci: "Scrub typhus (Orientia tsutsugamushi)", cat: "Bệnh truyền nhiễm do ấu trùng mò truyền",
    sev: "Có thể nặng: viêm phổi, viêm cơ tim, viêm não - màng não, suy đa tạng",
    desc: "Bệnh do Orientia tsutsugamushi truyền qua ấu trùng mò đốt; sốt cao, vết loét đặc hiệu (vết loét đóng vảy đen) ở vùng da ẩm kín, hạch gần vết loét.",
    warn: "Khó thở, vàng da, rối loạn ý thức, tiểu ít, huyết áp tụt.",
    treat: "Doxycyclin (hoặc azithromycin, chloramphenicol) theo chỉ định; điều trị biến chứng.",
    src: "BYT_5642",
    r: [
      ["sot_cao_dot_ngot vet_loet_vay_den", 0.92, "Sốt + vết loét đóng vảy đen đặc hiệu"],
      ["sot vet_loet_vay_den sung_hach", 0.9, "Sốt + vết loét + sưng hạch gần vết loét"],
      ["sot_cao_dot_ngot di_rung_nuong_ray sung_hach", 0.6, "Sốt + đi rừng, nương rẫy + sưng hạch"]
    ]
  },
  {
    k: "leptospira", n: "Bệnh do Leptospira", sci: "Leptospirosis", cat: "Bệnh truyền nhiễm từ động vật (chuột, gia súc) qua nước",
    sev: "Thể nặng (Weil) gây vàng da, suy thận, xuất huyết phổi",
    desc: "Bệnh do xoắn khuẩn Leptospira lây qua da/niêm mạc tiếp xúc nước, bùn nhiễm nước tiểu chuột, gia súc: sốt cao, đau cơ dữ dội (bắp chân), xung huyết kết mạc.",
    warn: "Vàng da, tiểu ít, ho ra máu, khó thở, xuất huyết.",
    treat: "Kháng sinh (Penicillin, Doxycyclin, Ceftriaxon) theo chỉ định; điều trị suy thận, hỗ trợ hô hấp.",
    src: "BYT_5642",
    r: [
      ["sot_cao_dot_ngot dau_bap_chan xung_huyet_ket_mac", 0.8, "Sốt + đau cơ bắp chân + xung huyết kết mạc"],
      ["sot_cao_dot_ngot dau_bap_chan tiep_xuc_nuoc_lu_bun", 0.78, "Sốt + đau bắp chân + tiếp xúc nước lũ, bùn"],
      ["hc_vang_da sot_cao_dot_ngot tieu_it", 0.7, "Vàng da + sốt + tiểu ít (thể Weil)"]
    ]
  },
  {
    k: "uon_van", n: "Uốn ván", sci: "Tetanus (Clostridium tetani)", cat: "Bệnh nhiễm trùng - nhiễm độc do vi khuẩn",
    sev: "Rất nguy hiểm (co thắt thanh quản, suy hô hấp, rối loạn thần kinh thực vật)",
    desc: "Bệnh do độc tố uốn ván từ vết thương nhiễm bẩn: cứng hàm, co cứng cơ toàn thân, cơn co giật khi kích thích, ý thức tỉnh.",
    warn: "Cơn co giật toàn thân, co thắt thanh quản, khó thở, sốt cao, rối loạn nhịp tim, huyết áp.",
    treat: "Nhập viện chuyên khoa; huyết thanh kháng độc tố uốn ván, xử lý vết thương, kháng sinh (metronidazol), an thần, giãn cơ, hỗ trợ hô hấp.",
    src: "BYT_5642",
    r: [
      ["cung_ham co_cung_co vet_thuong_ban", 0.92, "Cứng hàm + co cứng cơ + có vết thương bẩn"],
      ["cung_ham con_giat_khi_kich_thich", 0.88, "Cứng hàm + cơn giật khi kích thích"],
      ["cung_ham vet_thuong_ban", 0.75, "Cứng hàm + vết thương bẩn gần đây"]
    ]
  },
  {
    k: "vmn_nhiem_khuan", n: "Viêm màng não nhiễm khuẩn", sci: "Bacterial meningitis", cat: "Bệnh nhiễm trùng hệ thần kinh trung ương",
    sev: "Cấp cứu nội khoa, tử vong và di chứng cao nếu chậm điều trị",
    desc: "Viêm màng não do vi khuẩn (phế cầu, não mô cầu, Hib, liên cầu lợn): sốt cao, hội chứng màng não, có thể rối loạn ý thức; dịch não tủy đục, tăng bạch cầu đa nhân.",
    warn: "Rối loạn ý thức, co giật, ban xuất huyết hoại tử (não mô cầu), sốc.",
    treat: "Cấp cứu: chọc dịch não tủy, cấy máu, kháng sinh tĩnh mạch sớm (ceftriaxon...), dexamethason theo chỉ định, hồi sức.",
    src: "BYT_5642",
    r: [
      ["sot_cao_dot_ngot hc_mang_nao", 0.85, "Sốt cao + hội chứng màng não"],
      ["hc_mang_nao dich_nao_tuy_duc", 0.95, "Hội chứng màng não + dịch não tủy đục, tăng bạch cầu đa nhân"],
      ["sot_cao_dot_ngot hc_mang_nao ban_xuat_huyet_hoai_tu", 0.92, "Sốt + hội chứng màng não + ban xuất huyết hoại tử"]
    ]
  },
  {
    k: "vnnb", n: "Viêm não Nhật Bản", sci: "Japanese encephalitis", cat: "Bệnh truyền nhiễm do vi rút lây qua muỗi Culex",
    sev: "Rất nguy hiểm, tỷ lệ tử vong và di chứng thần kinh cao",
    desc: "Bệnh do vi rút viêm não Nhật Bản truyền qua muỗi Culex, thường ở trẻ em mùa hè: sốt cao, đau đầu, nôn, rối loạn ý thức, co giật, dấu hiệu thần kinh khu trú.",
    warn: "Hôn mê, co giật liên tục, suy hô hấp.",
    treat: "Điều trị hồi sức, chống phù não, chống co giật, hạ sốt; không có thuốc đặc hiệu; tiêm vắc xin phòng bệnh.",
    src: "BYT_5642",
    r: [
      ["sot_cao_dot_ngot roi_loan_y_thuc co_giat", 0.75, "Sốt cao + rối loạn ý thức + co giật"],
      ["sot_cao_dot_ngot roi_loan_y_thuc mua_he_tre_em", 0.72, "Sốt + rối loạn ý thức ở trẻ em mùa hè"],
      ["roi_loan_y_thuc igm_vnnb_duong_tinh", 0.97, "Ca xác định: IgM viêm não Nhật Bản dịch não tủy dương tính"]
    ]
  },
  {
    k: "viem_nao_herpes", n: "Viêm não do vi rút Herpes simplex", sci: "Herpes simplex encephalitis", cat: "Bệnh nhiễm vi rút hệ thần kinh trung ương",
    sev: "Rất nguy hiểm, tử vong và di chứng cao nếu không điều trị sớm",
    desc: "Viêm não do HSV-1 ở thùy thái dương: sốt, đau đầu, rối loạn hành vi, rối loạn ý thức, co giật cục bộ.",
    warn: "Hôn mê, co giật kéo dài, phù não.",
    treat: "Acyclovir tĩnh mạch sớm theo chỉ định; chống co giật, chống phù não, hồi sức.",
    src: "BYT_5642",
    r: [
      ["sot roi_loan_hanh_vi co_giat", 0.72, "Sốt + rối loạn hành vi + co giật"],
      ["sot roi_loan_y_thuc pcr_hsv_dich_nao_tuy", 0.97, "Ca xác định: PCR HSV dịch não tủy dương tính"]
    ]
  },
  {
    k: "nhiem_khuan_huyet", n: "Nhiễm khuẩn huyết", sci: "Sepsis", cat: "Bệnh nhiễm trùng toàn thân",
    sev: "Rất nguy hiểm (sốc nhiễm khuẩn, suy đa tạng)",
    desc: "Rối loạn chức năng cơ quan đe dọa tính mạng do đáp ứng không kiểm soát của cơ thể với nhiễm khuẩn; sàng lọc bằng qSOFA, xác định bằng cấy máu.",
    warn: "Tụt huyết áp, lú lẫn, thở nhanh, tiểu ít, da nổi vân tím, lactat tăng.",
    treat: "Cấp cứu: cấy máu, kháng sinh tĩnh mạch trong giờ đầu, bù dịch, vận mạch khi sốc, kiểm soát ổ nhiễm khuẩn.",
    src: "BYT_5642",
    r: [
      ["sot_cao_dot_ngot on_lanh hc_qsofa", 0.82, "Sốt rét run + qSOFA ≥ 2"],
      ["hc_qsofa o_nhiem_khuan", 0.85, "qSOFA ≥ 2 + có ổ nhiễm khuẩn"],
      ["sot_cao_dot_ngot cay_mau_duong_tinh", 0.95, "Sốt + cấy máu dương tính"],
      ["hc_soc o_nhiem_khuan", 0.88, "Sốc + ổ nhiễm khuẩn (sốc nhiễm khuẩn)"]
    ]
  },
  {
    k: "lien_cau_lon", n: "Bệnh do liên cầu lợn (Streptococcus suis)", sci: "Streptococcus suis infection", cat: "Bệnh truyền nhiễm từ động vật (lợn)",
    sev: "Rất nguy hiểm: viêm màng não, nhiễm khuẩn huyết, sốc nhiễm độc; di chứng điếc",
    desc: "Bệnh do Streptococcus suis lây từ lợn bệnh/chết hoặc ăn tiết canh, thịt lợn chưa nấu chín: sốt cao, viêm màng não hoặc nhiễm khuẩn huyết với ban xuất huyết.",
    warn: "Ban xuất huyết hoại tử, sốc, rối loạn ý thức, suy đa tạng.",
    treat: "Kháng sinh tĩnh mạch (ceftriaxon/penicillin) theo chỉ định; hồi sức chống sốc; không ăn tiết canh, thịt lợn ốm chết.",
    src: "BYT_5642",
    r: [
      ["sot_cao_dot_ngot hc_mang_nao an_tiet_canh_thit_lon", 0.85, "Sốt + hội chứng màng não + ăn tiết canh/tiếp xúc lợn"],
      ["sot_cao_dot_ngot ban_xuat_huyet_hoai_tu an_tiet_canh_thit_lon", 0.85, "Sốt + ban xuất huyết hoại tử + ăn tiết canh/tiếp xúc lợn"],
      ["hc_soc an_tiet_canh_thit_lon", 0.75, "Sốc + ăn tiết canh/tiếp xúc lợn ốm"]
    ]
  },
  {
    k: "vgb", n: "Viêm gan vi rút B", sci: "Hepatitis B", cat: "Bệnh truyền nhiễm lây qua đường máu, tình dục, mẹ - con",
    sev: "Cấp: thường tự khỏi; mạn: nguy cơ xơ gan, ung thư gan",
    desc: "Bệnh do vi rút viêm gan B; viêm gan cấp có mệt mỏi, chán ăn, vàng da, nước tiểu sẫm; viêm gan mạn khi HBsAg dương tính trên 6 tháng.",
    warn: "Vàng da tăng nhanh, rối loạn ý thức, xuất huyết, cổ trướng (suy gan).",
    treat: "Viêm gan cấp điều trị hỗ trợ; viêm gan mạn đánh giá chỉ định thuốc kháng vi rút (Tenofovir, Entecavir) theo hướng dẫn; theo dõi định kỳ AFP, siêu âm gan.",
    src: "BYT_3310",
    r: [
      ["hc_vang_da met_moi_chan_an hbsag_duong_tinh", 0.92, "Vàng da + mệt, chán ăn + HBsAg dương tính"],
      ["hbsag_duong_tinh_6_thang", 0.95, "HBsAg dương tính kéo dài > 6 tháng (viêm gan B mạn)"],
      ["met_moi_chan_an men_gan_tang hbsag_duong_tinh", 0.88, "Mệt mỏi + men gan tăng + HBsAg dương tính"]
    ]
  },
  {
    k: "vgc", n: "Viêm gan vi rút C", sci: "Hepatitis C", cat: "Bệnh truyền nhiễm lây qua đường máu",
    sev: "Thường diễn tiến mạn tính thầm lặng; nguy cơ xơ gan, ung thư gan",
    desc: "Bệnh do vi rút viêm gan C lây qua đường máu (tiêm chích, truyền máu, thủ thuật không vô khuẩn); đa số không triệu chứng; chẩn đoán bằng anti-HCV và HCV RNA.",
    warn: "Dấu hiệu xơ gan mất bù: vàng da, cổ trướng, xuất huyết tiêu hóa.",
    treat: "Điều trị thuốc kháng vi rút trực tiếp (DAA) theo hướng dẫn; đánh giá xơ hóa gan; tránh rượu bia.",
    src: "BYT_2855",
    r: [
      ["anti_hcv_duong_tinh hcv_rna_duong_tinh", 0.98, "Anti-HCV + HCV RNA dương tính"],
      ["anti_hcv_duong_tinh nguy_co_lay_qua_mau", 0.75, "Anti-HCV dương tính + yếu tố nguy cơ lây qua đường máu"],
      ["met_moi_chan_an men_gan_tang nguy_co_lay_qua_mau", 0.55, "Mệt mỏi + men gan tăng + nguy cơ lây qua máu"]
    ]
  },
  {
    k: "vga", n: "Viêm gan vi rút A", sci: "Hepatitis A", cat: "Bệnh truyền nhiễm qua đường tiêu hóa",
    sev: "Thường nhẹ, tự khỏi; hiếm khi suy gan cấp",
    desc: "Bệnh do vi rút viêm gan A lây qua đường phân - miệng: sốt nhẹ, mệt mỏi, chán ăn, buồn nôn, sau đó vàng da, nước tiểu sẫm màu.",
    warn: "Vàng da tăng nhanh, lú lẫn, xuất huyết.",
    treat: "Điều trị hỗ trợ, nghỉ ngơi, dinh dưỡng; tránh thuốc độc gan; vệ sinh ăn uống, tiêm vắc xin.",
    src: "WHO_HAV",
    r: [
      ["hc_vang_da sot_nhe met_moi_chan_an an_uong_khong_ve_sinh", 0.7, "Vàng da + sốt nhẹ + chán ăn + ăn uống mất vệ sinh"],
      ["hc_vang_da igm_hav_duong_tinh", 0.97, "Ca xác định: IgM anti-HAV dương tính"]
    ]
  },
  {
    k: "hiv", n: "Nhiễm HIV/AIDS", sci: "HIV infection / AIDS", cat: "Bệnh truyền nhiễm lây qua đường máu, tình dục, mẹ - con",
    sev: "Nặng nếu không điều trị (nhiễm trùng cơ hội)",
    desc: "Nhiễm vi rút gây suy giảm miễn dịch ở người; giai đoạn muộn (AIDS) xuất hiện nhiễm trùng cơ hội: nấm miệng, lao, sụt cân, tiêu chảy kéo dài. Chẩn đoán bằng xét nghiệm khẳng định HIV.",
    warn: "Sốt kéo dài, khó thở, đau đầu dữ dội, sụt cân nhanh.",
    treat: "Điều trị thuốc kháng vi rút (ARV) sớm ngay sau chẩn đoán; dự phòng và điều trị nhiễm trùng cơ hội.",
    src: "BYT_5968",
    r: [
      ["nam_mieng sut_can hanh_vi_nguy_co_hiv", 0.75, "Nấm miệng + sụt cân + hành vi nguy cơ"],
      ["sot_keo_dai_1_thang tieu_chay_keo_dai sut_can", 0.68, "Sốt > 1 tháng + tiêu chảy kéo dài + sụt cân"],
      ["xet_nghiem_hiv_khang_dinh", 0.99, "Xét nghiệm khẳng định HIV dương tính"]
    ]
  },
  {
    k: "sot_ret", n: "Sốt rét", sci: "Malaria (Plasmodium)", cat: "Bệnh ký sinh trùng lây qua muỗi Anopheles",
    sev: "Sốt rét do P. falciparum có thể ác tính (thể não, suy thận, thiếu máu nặng)",
    desc: "Bệnh do ký sinh trùng Plasmodium truyền qua muỗi Anopheles: cơn sốt điển hình rét run - sốt nóng - vã mồ hôi, ở người sống/đến vùng sốt rét lưu hành.",
    warn: "Rối loạn ý thức, co giật, vàng da, tiểu ít, tiểu ra huyết sắc tố, thiếu máu nặng (sốt rét ác tính).",
    treat: "Thuốc sốt rét theo loài ký sinh trùng (phối hợp có Artemisinin, Primaquin...) theo hướng dẫn quốc gia; sốt rét ác tính điều trị Artesunat tiêm tại tuyến có hồi sức.",
    src: "BYT_3377",
    r: [
      ["con_sot_ret_dien_hinh dich_te_vung_sot_ret", 0.85, "Cơn sốt rét điển hình + ở/đến vùng sốt rét"],
      ["sot dich_te_vung_sot_ret lach_to", 0.72, "Sốt + vùng sốt rét + lách to"],
      ["sot ky_sinh_trung_sot_ret_duong_tinh", 0.99, "Ca xác định: lam máu/test nhanh có ký sinh trùng sốt rét"],
      ["con_sot_ret_dien_hinh roi_loan_y_thuc dich_te_vung_sot_ret", 0.85, "Cơn sốt rét + rối loạn ý thức (nghi sốt rét ác tính)"]
    ]
  },
  {
    k: "dai", n: "Bệnh dại", sci: "Rabies", cat: "Bệnh truyền nhiễm từ động vật (chó, mèo) qua vết cắn",
    sev: "Gần như 100% tử vong khi đã lên cơn; phòng được bằng tiêm vắc xin sau phơi nhiễm",
    desc: "Bệnh do vi rút dại lây qua vết cắn, cào, liếm của động vật mắc dại: sợ nước, sợ gió, sợ ánh sáng, kích động, co thắt hầu họng, tăng tiết nước bọt.",
    warn: "Mọi trường hợp bị chó, mèo cắn cần rửa vết thương ngay và đến cơ sở y tế tiêm phòng dại.",
    treat: "Dự phòng sau phơi nhiễm: rửa vết thương bằng xà phòng 15 phút, tiêm vắc xin dại ± huyết thanh kháng dại; khi đã lên cơn chỉ chăm sóc giảm nhẹ.",
    src: "WHO_RABIES",
    r: [
      ["so_nuoc_so_gio bi_dong_vat_can", 0.95, "Sợ nước, sợ gió + tiền sử bị chó/mèo cắn"],
      ["kich_dong_tang_tiet_nuoc_bot bi_dong_vat_can", 0.85, "Kích động, tăng tiết nước bọt + bị động vật cắn"],
      ["so_nuoc_so_gio kich_dong_tang_tiet_nuoc_bot", 0.82, "Sợ nước, sợ gió + kích động, tăng tiết nước bọt"]
    ]
  },
  {
    k: "zona", n: "Zona (Herpes zoster)", sci: "Herpes zoster (Shingles)", cat: "Bệnh da do vi rút",
    sev: "Nhẹ đến trung bình; nặng ở người già, suy giảm miễn dịch, zona mắt; đau sau zona",
    desc: "Bệnh do vi rút Varicella-zoster tái hoạt động: đau rát, sau đó mọc mụn nước thành chùm trên nền da đỏ, phân bố theo một khoanh da một bên cơ thể.",
    warn: "Zona vùng mắt, zona lan tỏa, người suy giảm miễn dịch.",
    treat: "Thuốc kháng vi rút (Acyclovir, Valacyclovir) trong 72 giờ đầu theo chỉ định; giảm đau; chăm sóc tổn thương da.",
    src: "BYT_75",
    r: [
      ["mun_nuoc_thanh_chum_theo_khoanh dau_rat_vung_da", 0.92, "Mụn nước thành chùm theo khoanh + đau rát vùng da"],
      ["mun_nuoc_thanh_chum_theo_khoanh tung_mac_thuy_dau", 0.82, "Mụn nước theo khoanh + từng mắc thủy đậu"]
    ]
  }
];
