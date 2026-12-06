/**
 * NỘI TIẾT - CƠ XƯƠNG KHỚP - DA LIỄU - THẬN TIẾT NIỆU - MẮT - THẦN KINH - HUYẾT HỌC - SẢN PHỤ KHOA
 */
module.exports = [
  // ===================== NỘI TIẾT - CHUYỂN HÓA =====================
  {
    k: "dtd2", n: "Đái tháo đường típ 2", sci: "Type 2 diabetes mellitus", cat: "Bệnh nội tiết - chuyển hóa mạn tính",
    sev: "Mạn tính; biến chứng tim mạch, thận, mắt, thần kinh, bàn chân",
    desc: "Rối loạn chuyển hóa do kháng insulin và suy giảm tiết insulin. Chẩn đoán khi: glucose huyết tương lúc đói ≥ 7,0 mmol/L, hoặc glucose 2 giờ sau nghiệm pháp dung nạp ≥ 11,1 mmol/L, hoặc HbA1c ≥ 6,5%, hoặc glucose bất kỳ ≥ 11,1 mmol/L kèm triệu chứng tăng đường huyết.",
    warn: "Khát nhiều, tiểu nhiều, lơ mơ, thở nhanh sâu, hơi thở mùi trái cây (tăng áp lực thẩm thấu, nhiễm toan ceton); vết loét bàn chân lâu lành.",
    treat: "Thay đổi lối sống (dinh dưỡng, vận động, giảm cân); Metformin và các thuốc hạ đường huyết khác theo hướng dẫn; kiểm soát huyết áp, lipid máu; khám biến chứng định kỳ.",
    src: "BYT_5481",
    r: [
      ["glucose_doi_tren_7", 0.88, "Glucose huyết tương lúc đói ≥ 7,0 mmol/L"],
      ["hba1c_tren_65", 0.9, "HbA1c ≥ 6,5%"],
      ["hc_tang_duong_huyet glucose_bat_ky_tren_11", 0.95, "Triệu chứng tăng đường huyết + glucose bất kỳ ≥ 11,1 mmol/L"],
      ["glucose_2h_ogtt_tren_11", 0.9, "Glucose 2 giờ sau nghiệm pháp dung nạp ≥ 11,1 mmol/L"],
      ["hc_tang_duong_huyet beo_phi tuoi_tren_40", 0.6, "Triệu chứng tăng đường huyết ở người > 40 tuổi, béo phì"]
    ]
  },
  {
    k: "toan_ceton", n: "Nhiễm toan ceton do đái tháo đường", sci: "Diabetic ketoacidosis", cat: "Cấp cứu nội tiết",
    sev: "Cấp cứu, có thể tử vong",
    desc: "Biến chứng cấp do thiếu insulin: đường huyết > 13,9 mmol/L, ceton máu/niệu dương tính, toan chuyển hóa (pH < 7,3 hoặc HCO3- < 18 mmol/L); biểu hiện khát, tiểu nhiều, nôn, đau bụng, thở nhanh sâu (Kussmaul), hơi thở mùi ceton.",
    warn: "Lơ mơ, hôn mê, tụt huyết áp, mất nước nặng.",
    treat: "Cấp cứu: bù dịch, insulin truyền tĩnh mạch, bù kali, tìm và điều trị yếu tố khởi phát (nhiễm trùng, bỏ insulin).",
    src: "ADA_2024",
    r: [
      ["duong_huyet_tren_13_9 ceton_duong_tinh toan_chuyen_hoa", 0.97, "Đường huyết > 13,9 + ceton (+) + toan chuyển hóa"],
      ["hc_tang_duong_huyet tho_kussmaul hoi_tho_mui_ceton", 0.85, "Tăng đường huyết + thở Kussmaul + hơi thở mùi ceton"],
      ["hc_tang_duong_huyet non dau_bung_lan_toa ceton_duong_tinh", 0.85, "Tăng đường huyết + nôn, đau bụng + ceton (+)"],
      ["dai_thao_duong_tien_su bo_insulin hc_tang_duong_huyet", 0.75, "Đái tháo đường bỏ insulin + triệu chứng tăng đường huyết"]
    ]
  },
  {
    k: "ha_duong_huyet", n: "Hạ đường huyết", sci: "Hypoglycemia", cat: "Cấp cứu nội tiết",
    sev: "Cấp cứu; hạ đường huyết nặng gây co giật, hôn mê",
    desc: "Glucose máu < 3,9 mmol/L (70 mg/dL) kèm triệu chứng (tam chứng Whipple): run tay, vã mồ hôi, hồi hộp, đói cồn cào, lú lẫn; triệu chứng hết khi bù glucose. Hay gặp ở người dùng insulin, sulfonylurea.",
    warn: "Lú lẫn, co giật, hôn mê.",
    treat: "Tỉnh: uống 15-20 g đường nhanh, kiểm tra lại sau 15 phút; hôn mê: tiêm glucose ưu trương tĩnh mạch hoặc glucagon; điều chỉnh thuốc.",
    src: "ADA_2024",
    r: [
      ["glucose_duoi_3_9 run_va_mo_hoi_doi", 0.95, "Glucose < 3,9 mmol/L + run, vã mồ hôi, đói"],
      ["run_va_mo_hoi_doi dung_insulin_sulfonylurea", 0.78, "Run, vã mồ hôi, đói ở người dùng insulin/sulfonylurea"],
      ["roi_loan_y_thuc dung_insulin_sulfonylurea glucose_duoi_3_9", 0.95, "Rối loạn ý thức + glucose thấp ở người dùng thuốc hạ đường huyết"],
      ["run_va_mo_hoi_doi do_khi_an_duong", 0.82, "Triệu chứng hết khi ăn đường (tam chứng Whipple)"]
    ]
  },
  {
    k: "basedow", n: "Bệnh Basedow (cường giáp)", sci: "Graves' disease", cat: "Bệnh nội tiết",
    sev: "Trung bình; cơn bão giáp nguy hiểm",
    desc: "Bệnh tự miễn gây cường chức năng tuyến giáp: hội chứng nhiễm độc giáp (hồi hộp, run tay, sụt cân, sợ nóng, ra mồ hôi), bướu giáp lan tỏa, lồi mắt; TSH giảm, FT4 tăng, TRAb dương tính.",
    warn: "Sốt cao, nhịp tim rất nhanh, kích động, nôn, tiêu chảy (cơn bão giáp).",
    treat: "Thuốc kháng giáp tổng hợp, chẹn beta theo chỉ định; iod phóng xạ hoặc phẫu thuật khi có chỉ định.",
    src: "BYT_3879",
    r: [
      ["hc_cuong_giap buou_giap_lan_toa loi_mat", 0.92, "Nhiễm độc giáp + bướu giáp lan tỏa + lồi mắt"],
      ["hc_cuong_giap tsh_giam_ft4_tang", 0.92, "Nhiễm độc giáp + TSH giảm, FT4 tăng"],
      ["tsh_giam_ft4_tang trab_duong_tinh", 0.97, "TSH giảm, FT4 tăng + TRAb dương tính"],
      ["hc_cuong_giap buou_giap_lan_toa", 0.82, "Nhiễm độc giáp + bướu giáp lan tỏa"]
    ]
  },
  {
    k: "suy_giap", n: "Suy giáp", sci: "Hypothyroidism", cat: "Bệnh nội tiết",
    sev: "Nhẹ đến trung bình; hôn mê do suy giáp rất nặng",
    desc: "Giảm hormon tuyến giáp: mệt mỏi, sợ lạnh, tăng cân, táo bón, da khô, phù niêm, nói chậm; TSH tăng, FT4 giảm (suy giáp nguyên phát).",
    warn: "Hạ thân nhiệt, lơ mơ, nhịp chậm (hôn mê phù niêm).",
    treat: "Levothyroxin liều tăng dần theo chỉ định; theo dõi TSH định kỳ.",
    src: "BYT_3879",
    r: [
      ["hc_nhuoc_giap tsh_tang_ft4_giam", 0.95, "Hội chứng suy giáp + TSH tăng, FT4 giảm"],
      ["hc_nhuoc_giap phu_niem", 0.8, "Hội chứng suy giáp + phù niêm"],
      ["tsh_tang_ft4_giam", 0.88, "TSH tăng, FT4 giảm"],
      ["hc_nhuoc_giap tien_su_phau_thuat_iod_tuyen_giap", 0.82, "Suy giáp sau phẫu thuật/iod phóng xạ tuyến giáp"]
    ]
  },
  {
    k: "cushing", n: "Hội chứng Cushing", sci: "Cushing's syndrome", cat: "Bệnh nội tiết",
    sev: "Trung bình đến nặng (tăng huyết áp, đái tháo đường, loãng xương, nhiễm trùng)",
    desc: "Cường cortisol kéo dài (thường do dùng corticoid kéo dài): mặt tròn đỏ, béo trung tâm, gù trâu, rạn da đỏ tím, yếu cơ gốc chi; xác định bằng cortisol nước bọt nửa đêm, cortisol niệu 24 giờ hoặc test ức chế dexamethason.",
    warn: "Không tự ngừng corticoid đột ngột (nguy cơ suy thượng thận cấp).",
    treat: "Giảm liều corticoid từ từ theo chỉ định nếu do thuốc; điều trị nguyên nhân (phẫu thuật u tuyến yên/thượng thận).",
    src: "ES_CUSHING",
    r: [
      ["mat_tron_beo_trung_tam ran_da_do_tim", 0.82, "Mặt tròn, béo trung tâm + rạn da đỏ tím"],
      ["mat_tron_beo_trung_tam dung_corticoid_keo_dai", 0.88, "Mặt tròn, béo trung tâm + dùng corticoid kéo dài"],
      ["mat_tron_beo_trung_tam test_uc_che_dexa_khong_uc_che", 0.95, "Test ức chế dexamethason không ức chế cortisol"],
      ["ran_da_do_tim yeu_co_goc_chi huyet_ap_tren_140_90", 0.72, "Rạn da đỏ tím + yếu cơ gốc chi + tăng huyết áp"]
    ]
  },
  {
    k: "suy_thuong_than", n: "Suy thượng thận", sci: "Adrenal insufficiency", cat: "Bệnh nội tiết",
    sev: "Trung bình; cơn suy thượng thận cấp là cấp cứu",
    desc: "Thiếu hụt cortisol: mệt mỏi, chán ăn, sụt cân, sạm da niêm mạc (nguyên phát), huyết áp thấp, hạ natri; hay gặp sau ngừng corticoid đột ngột; cortisol máu 8 giờ sáng thấp.",
    warn: "Tụt huyết áp, nôn, đau bụng, lú lẫn (cơn suy thượng thận cấp).",
    treat: "Bù hydrocortison theo chỉ định; tăng liều khi ốm, phẫu thuật; mang thẻ cảnh báo.",
    src: "ES_ADRENAL",
    r: [
      ["met_moi_chan_an sam_da_niem_mac huyet_ap_thap", 0.82, "Mệt, chán ăn + sạm da + huyết áp thấp"],
      ["met_moi_chan_an ngung_corticoid_dot_ngot huyet_ap_thap", 0.85, "Mệt + huyết áp thấp sau ngừng corticoid đột ngột"],
      ["met_moi_chan_an cortisol_sang_thap", 0.95, "Cortisol máu 8 giờ sáng thấp"]
    ]
  },

  // ===================== CƠ XƯƠNG KHỚP =====================
  {
    k: "gut", n: "Bệnh gút (Gout)", sci: "Gout", cat: "Bệnh khớp do rối loạn chuyển hóa",
    sev: "Nhẹ đến trung bình; gút mạn gây hạt tophi, biến dạng khớp, sỏi thận",
    desc: "Viêm khớp do lắng đọng tinh thể urat: cơn viêm khớp cấp sưng nóng đỏ đau dữ dội, khởi phát đột ngột về đêm, thường ở khớp bàn ngón chân cái; acid uric máu tăng; hạt tophi ở gút mạn.",
    warn: "Sốt cao, khớp sưng đỏ kèm rét run (cần loại trừ viêm khớp nhiễm khuẩn).",
    treat: "Cơn cấp: Colchicin, NSAID hoặc corticoid theo chỉ định; hạ acid uric lâu dài (Allopurinol); hạn chế rượu bia, thịt đỏ, nội tạng.",
    src: "BYT_361",
    r: [
      ["viem_khop_ban_ngon_chan_cai_cap khoi_phat_dem acid_uric_tang", 0.9, "Viêm khớp bàn ngón chân cái cấp về đêm + acid uric tăng"],
      ["hat_tophi acid_uric_tang", 0.92, "Hạt tophi + acid uric tăng"],
      ["sung_nong_do_dau_khop_cap tinh_the_urat_dich_khop", 0.98, "Tìm thấy tinh thể urat trong dịch khớp"],
      ["viem_khop_ban_ngon_chan_cai_cap uong_ruou_nhieu", 0.75, "Viêm khớp ngón chân cái cấp sau uống rượu, ăn nhiều đạm"]
    ]
  },
  {
    k: "vkdt", n: "Viêm khớp dạng thấp", sci: "Rheumatoid arthritis", cat: "Bệnh khớp tự miễn mạn tính",
    sev: "Mạn tính; dính, biến dạng khớp nếu không điều trị sớm",
    desc: "Bệnh tự miễn gây viêm màng hoạt dịch: viêm nhiều khớp nhỏ nhỡ (cổ tay, bàn ngón, ngón gần) đối xứng, cứng khớp buổi sáng > 1 giờ, kéo dài > 6 tuần; RF/anti-CCP dương tính (tiêu chuẩn ACR/EULAR 2010).",
    warn: "Biến dạng khớp, khó thở (tổn thương phổi), sốt.",
    treat: "Thuốc chống thấp khớp làm thay đổi bệnh (Methotrexat) sớm theo chỉ định; NSAID, corticoid ngắn hạn; vật lý trị liệu.",
    src: "BYT_361",
    r: [
      ["hc_viem_khop viem_khop_nho_doi_xung keo_dai_tren_6_tuan", 0.82, "Viêm nhiều khớp nhỏ đối xứng kéo dài > 6 tuần"],
      ["viem_khop_nho_doi_xung rf_anticcp_duong_tinh", 0.92, "Viêm khớp nhỏ đối xứng + RF/anti-CCP dương tính"],
      ["hc_viem_khop rf_anticcp_duong_tinh crp_vs_tang", 0.9, "Viêm khớp + RF/anti-CCP (+) + CRP/VS tăng"],
      ["viem_khop_nho_doi_xung cung_khop_buoi_sang_tren_1h", 0.78, "Viêm khớp nhỏ đối xứng + cứng khớp buổi sáng > 1 giờ"]
    ]
  },
  {
    k: "thoai_hoa_goi", n: "Thoái hóa khớp gối", sci: "Knee osteoarthritis", cat: "Bệnh khớp thoái hóa",
    sev: "Mạn tính; ảnh hưởng vận động",
    desc: "Tổn thương sụn khớp và xương dưới sụn: đau khớp gối kiểu cơ học (tăng khi vận động, giảm khi nghỉ), tiếng lục khục, cứng khớp buổi sáng < 30 phút, tuổi > 50; X-quang có gai xương (tiêu chuẩn ACR).",
    warn: "Sưng nóng đỏ khớp, sốt (cần loại trừ viêm khớp nhiễm khuẩn, gút).",
    treat: "Giảm cân, tập luyện cơ tứ đầu đùi, vật lý trị liệu; giảm đau Paracetamol, NSAID tại chỗ/toàn thân theo chỉ định; tiêm nội khớp, thay khớp khi nặng.",
    src: "BYT_361",
    r: [
      ["dau_goi_co_hoc tieng_luc_khuc tuoi_tren_50", 0.82, "Đau gối kiểu cơ học + lục khục + tuổi > 50"],
      ["dau_goi_co_hoc xquang_gai_xuong", 0.92, "Đau gối + X-quang có gai xương"],
      ["dau_goi_co_hoc cung_khop_duoi_30_phut tuoi_tren_50", 0.8, "Đau gối + cứng khớp < 30 phút + tuổi > 50"],
      ["dau_goi_co_hoc beo_phi tuoi_tren_50", 0.65, "Đau gối kiểu cơ học ở người > 50 tuổi, béo phì"]
    ]
  },
  {
    k: "loang_xuong", n: "Loãng xương", sci: "Osteoporosis", cat: "Bệnh xương chuyển hóa",
    sev: "Mạn tính, thầm lặng; gãy xương gây tàn phế",
    desc: "Giảm khối lượng và chất lượng xương làm tăng nguy cơ gãy xương; chẩn đoán khi T-score ≤ -2,5 (DXA) hoặc có gãy xương do chấn thương nhẹ (gãy cổ xương đùi, đốt sống).",
    warn: "Đau lưng cấp sau chấn thương nhẹ (xẹp đốt sống), gãy cổ xương đùi.",
    treat: "Bổ sung canxi, vitamin D; vận động, phòng ngã; thuốc chống hủy xương (Bisphosphonat) theo chỉ định.",
    src: "BYT_361",
    r: [
      ["t_score_duoi_25", 0.95, "Đo mật độ xương T-score ≤ -2,5"],
      ["gay_xuong_do_chan_thuong_nhe", 0.88, "Gãy xương do chấn thương nhẹ"],
      ["giam_chieu_cao_gu_lung man_kinh", 0.65, "Giảm chiều cao, gù lưng ở phụ nữ mãn kinh"],
      ["giam_chieu_cao_gu_lung dung_corticoid_keo_dai", 0.68, "Giảm chiều cao, gù lưng + dùng corticoid kéo dài"]
    ]
  },
  {
    k: "vcsdk", n: "Viêm cột sống dính khớp", sci: "Ankylosing spondylitis", cat: "Bệnh khớp viêm mạn tính",
    sev: "Mạn tính; dính cột sống, hạn chế vận động",
    desc: "Bệnh viêm mạn tính khớp cùng chậu và cột sống, hay gặp ở nam trẻ: đau thắt lưng kiểu viêm > 3 tháng (đau đêm, cứng buổi sáng, đỡ khi vận động), viêm khớp cùng chậu trên X-quang/MRI, HLA-B27 dương tính (tiêu chuẩn ASAS).",
    warn: "Mắt đỏ đau (viêm màng bồ đào), hạn chế giãn nở lồng ngực.",
    treat: "NSAID, tập luyện vận động cột sống; thuốc sinh học khi có chỉ định.",
    src: "BYT_361",
    r: [
      ["dau_that_lung_kieu_viem_3_thang viem_khop_cung_chau_hinh_anh", 0.92, "Đau thắt lưng kiểu viêm > 3 tháng + viêm khớp cùng chậu trên hình ảnh"],
      ["dau_that_lung_kieu_viem_3_thang hla_b27_duong_tinh nam_tre_gay_cao", 0.8, "Đau thắt lưng kiểu viêm + HLA-B27 (+) ở nam trẻ"],
      ["dau_that_lung_kieu_viem_3_thang mat_do_dau_so_anh_sang", 0.7, "Đau thắt lưng kiểu viêm + viêm màng bồ đào"]
    ]
  },
  {
    k: "lupus", n: "Lupus ban đỏ hệ thống", sci: "Systemic lupus erythematosus", cat: "Bệnh tự miễn hệ thống",
    sev: "Trung bình đến nặng (tổn thương thận, thần kinh, huyết học)",
    desc: "Bệnh tự miễn đa cơ quan, hay gặp ở nữ trẻ: ban cánh bướm, nhạy cảm ánh sáng, loét miệng, viêm khớp, tổn thương thận, huyết học; ANA dương tính, anti-dsDNA đặc hiệu.",
    warn: "Phù, tiểu bọt (viêm thận lupus), co giật, sốt cao, xuất huyết.",
    treat: "Hydroxychloroquin, corticoid, thuốc ức chế miễn dịch theo mức độ tổn thương; tránh nắng.",
    src: "BYT_361",
    r: [
      ["ban_canh_buom nhay_cam_anh_sang ana_duong_tinh", 0.88, "Ban cánh bướm + nhạy cảm ánh sáng + ANA (+)"],
      ["ana_duong_tinh anti_dsdna_duong_tinh hc_viem_khop", 0.95, "ANA (+) + anti-dsDNA (+) + viêm khớp"],
      ["ban_canh_buom loet_mieng hc_viem_khop nu_tre", 0.78, "Ban cánh bướm + loét miệng + viêm khớp ở nữ trẻ"],
      ["ana_duong_tinh protein_nieu hc_viem_khop", 0.82, "ANA (+) + protein niệu + viêm khớp"]
    ]
  },
  {
    k: "tvdd", n: "Đau thắt lưng do thoát vị đĩa đệm", sci: "Lumbar disc herniation", cat: "Bệnh cột sống",
    sev: "Nhẹ đến trung bình; nặng khi có hội chứng đuôi ngựa",
    desc: "Nhân nhầy đĩa đệm thoát ra chèn ép rễ thần kinh: đau thắt lưng lan xuống mông, chân theo rễ L5/S1, tăng khi ho, rặn; dấu hiệu Lasègue dương tính, tê bì; MRI xác định.",
    warn: "Bí tiểu, rối loạn đại tiện, tê vùng tầng sinh môn, yếu chân tiến triển (hội chứng đuôi ngựa - cấp cứu).",
    treat: "Nghỉ ngơi tương đối, giảm đau, giãn cơ, vật lý trị liệu; phẫu thuật khi có chỉ định.",
    src: "BYT_361",
    r: [
      ["dau_that_lung_lan_xuong_chan lasegue_duong_tinh", 0.85, "Đau thắt lưng lan xuống chân + Lasègue (+)"],
      ["dau_that_lung_lan_xuong_chan mri_thoat_vi_dia_dem", 0.95, "Đau thắt lưng lan chân + MRI thoát vị đĩa đệm"],
      ["dau_that_lung_lan_xuong_chan te_bi_chan mang_vac_nang", 0.75, "Đau lưng lan chân + tê bì + mang vác nặng"]
    ]
  },
  {
    k: "viem_quanh_khop_vai", n: "Viêm quanh khớp vai", sci: "Periarthritis of the shoulder", cat: "Bệnh phần mềm quanh khớp",
    sev: "Nhẹ đến trung bình",
    desc: "Tổn thương phần mềm quanh khớp vai (gân, bao hoạt dịch, bao khớp): đau vai, tăng khi vận động, hạn chế dạng và xoay khớp vai; thể đông cứng hạn chế cả chủ động và thụ động.",
    warn: "Đau vai trái kèm đau ngực, khó thở (cần loại trừ bệnh tim).",
    treat: "Giảm đau, NSAID, vật lý trị liệu và tập vận động khớp vai; tiêm corticoid tại chỗ theo chỉ định.",
    src: "BYT_361",
    r: [
      ["dau_vai han_che_van_dong_vai", 0.85, "Đau vai + hạn chế dạng, xoay khớp vai"],
      ["dau_vai han_che_van_dong_vai sieu_am_ton_thuong_gan_vai", 0.95, "Đau vai + siêu âm tổn thương gân, bao hoạt dịch vai"],
      ["dau_vai dau_tang_ve_dem tuoi_tren_50", 0.6, "Đau vai tăng về đêm ở người > 50 tuổi"]
    ]
  },

  // ===================== DA LIỄU =====================
  {
    k: "ghe", n: "Bệnh ghẻ", sci: "Scabies", cat: "Bệnh da do ký sinh trùng",
    sev: "Nhẹ; dễ bội nhiễm, lây trong gia đình, tập thể",
    desc: "Bệnh do cái ghẻ Sarcoptes scabiei: ngứa dữ dội về đêm, mụn nước, rãnh ghẻ ở kẽ ngón tay, cổ tay, nếp gấp, thắt lưng, sinh dục; nhiều người cùng sống bị ngứa.",
    warn: "Mụn mủ lan rộng, sốt (bội nhiễm); ghẻ vảy ở người suy giảm miễn dịch.",
    treat: "Thuốc bôi diệt ghẻ (Permethrin 5%, DEP) toàn thân theo hướng dẫn; điều trị cả người sống cùng; giặt luộc quần áo, chăn màn.",
    src: "BYT_75",
    r: [
      ["ngua_nhieu_ve_dem mun_nuoc_ke_ngon_tay", 0.88, "Ngứa nhiều về đêm + mụn nước kẽ ngón tay"],
      ["ngua_nhieu_ve_dem nguoi_cung_song_bi_ngua", 0.82, "Ngứa về đêm + người cùng sống cũng ngứa"],
      ["mun_nuoc_ke_ngon_tay ranh_ghe", 0.95, "Mụn nước + rãnh ghẻ"]
    ]
  },
  {
    k: "choc", n: "Chốc", sci: "Impetigo", cat: "Bệnh da nhiễm khuẩn",
    sev: "Nhẹ; có thể biến chứng viêm cầu thận cấp",
    desc: "Nhiễm khuẩn nông ở da do tụ cầu, liên cầu, hay gặp ở trẻ em: bọng nước nông dễ vỡ để lại vảy tiết màu vàng mật ong, quanh mũi, miệng, chi.",
    warn: "Phù, tiểu ít, nước tiểu đỏ sau 1-3 tuần (viêm cầu thận cấp); sốt, lan rộng.",
    treat: "Vệ sinh, làm sạch vảy; kháng sinh bôi (Mupirocin, Acid fusidic); kháng sinh uống khi lan rộng theo chỉ định.",
    src: "BYT_75",
    r: [
      ["bong_nuoc_nong_de_vo vay_tiet_vang_mat_ong", 0.92, "Bọng nước nông dễ vỡ + vảy tiết vàng mật ong"],
      ["vay_tiet_vang_mat_ong tre_duoi_5_tuoi", 0.75, "Vảy tiết vàng mật ong ở trẻ em"]
    ]
  },
  {
    k: "may_day", n: "Mày đay", sci: "Urticaria", cat: "Bệnh da dị ứng",
    sev: "Thường nhẹ; nguy hiểm khi kèm phản vệ hoặc phù thanh quản",
    desc: "Sẩn phù màu hồng hoặc đỏ, ngứa nhiều, xuất hiện và mất đi nhanh (mỗi sẩn tồn tại < 24 giờ), có thể kèm phù mạch; mày đay mạn khi kéo dài > 6 tuần.",
    warn: "Khó thở, khàn tiếng, phù môi lưỡi, choáng váng, tụt huyết áp (phản vệ).",
    treat: "Tránh yếu tố khởi phát; kháng histamin H1 thế hệ 2; xử trí phản vệ khi có dấu hiệu toàn thân.",
    src: "BYT_75",
    r: [
      ["san_phu_ngua_mat_nhanh", 0.85, "Sẩn phù ngứa, mất nhanh trong 24 giờ"],
      ["san_phu_ngua_mat_nhanh tiep_xuc_di_nguyen", 0.88, "Sẩn phù ngứa sau tiếp xúc dị nguyên"],
      ["san_phu_ngua_mat_nhanh keo_dai_tren_6_tuan", 0.88, "Sẩn phù tái diễn > 6 tuần (mày đay mạn)"]
    ]
  },
  {
    k: "vdcd", n: "Viêm da cơ địa", sci: "Atopic dermatitis", cat: "Bệnh da mạn tính",
    sev: "Nhẹ đến trung bình, mạn tính, tái phát",
    desc: "Bệnh viêm da mạn tính tái phát, liên quan cơ địa dị ứng: ngứa, da khô, tổn thương chàm ở má (trẻ nhũ nhi), nếp gấp khuỷu, khoeo (trẻ lớn, người lớn); tiền sử bản thân/gia đình hen, viêm mũi dị ứng (tiêu chuẩn Hanifin - Rajka).",
    warn: "Tổn thương rỉ dịch, mụn mủ, sốt (bội nhiễm); mụn nước lan nhanh (eczema herpeticum).",
    treat: "Dưỡng ẩm hằng ngày, tránh yếu tố kích thích; corticoid bôi, thuốc ức chế calcineurin bôi; kháng histamin giảm ngứa.",
    src: "BYT_75",
    r: [
      ["ngua_man_tinh da_kho cham_nep_gap", 0.85, "Ngứa mạn tính + da khô + chàm ở nếp gấp"],
      ["cham_nep_gap tien_su_di_ung_ca_nhan_gia_dinh", 0.82, "Chàm nếp gấp + tiền sử dị ứng bản thân/gia đình"],
      ["ngua_man_tinh cham_ma_tre_nho tre_duoi_2_tuoi", 0.8, "Trẻ nhũ nhi ngứa + chàm ở má"]
    ]
  },
  {
    k: "vay_nen", n: "Vảy nến", sci: "Psoriasis", cat: "Bệnh da mạn tính",
    sev: "Mạn tính, tái phát; thể đỏ da toàn thân, mủ, khớp nặng",
    desc: "Bệnh da viêm mạn tính: mảng đỏ ranh giới rõ, phủ vảy trắng dày dễ bong, ở vùng tì đè (khuỷu, gối, da đầu, thắt lưng); cạo vảy có dấu hiệu Auspitz (giọt sương máu); có thể tổn thương móng, khớp.",
    warn: "Đỏ da toàn thân, mụn mủ lan tỏa, sốt; đau sưng nhiều khớp.",
    treat: "Thuốc bôi (corticoid, calcipotriol), quang trị liệu; thuốc toàn thân/sinh học khi nặng theo chỉ định.",
    src: "BYT_75",
    r: [
      ["mang_do_vay_trang_day vi_tri_ti_de", 0.88, "Mảng đỏ vảy trắng dày ở vùng tì đè"],
      ["mang_do_vay_trang_day dau_hieu_auspitz", 0.92, "Mảng đỏ vảy trắng + dấu hiệu Auspitz"],
      ["mang_do_vay_trang_day mong_ro", 0.82, "Mảng đỏ vảy trắng + móng rỗ"]
    ]
  },
  {
    k: "nam_da", n: "Nấm da (hắc lào)", sci: "Tinea corporis", cat: "Bệnh da do nấm",
    sev: "Nhẹ",
    desc: "Nhiễm nấm sợi ngoài da: dát đỏ hình tròn/đa cung, bờ rõ có mụn nước nhỏ và vảy, lan ra ngoài, lành ở giữa, ngứa nhiều; soi tươi có sợi nấm.",
    warn: "Lan rộng, nhiễm khuẩn thứ phát ở người suy giảm miễn dịch, đái tháo đường.",
    treat: "Thuốc kháng nấm bôi (nhóm azol, terbinafin) 2-4 tuần; thuốc uống khi lan rộng theo chỉ định; giữ da khô thoáng.",
    src: "BYT_75",
    r: [
      ["dat_do_hinh_tron_bo_mun_nuoc ngua", 0.85, "Dát đỏ hình tròn, bờ có mụn nước + ngứa"],
      ["dat_do_hinh_tron_bo_mun_nuoc soi_nam_duong_tinh", 0.95, "Tổn thương hình tròn + soi tươi có sợi nấm"]
    ]
  },
  {
    k: "lang_ben", n: "Lang ben", sci: "Pityriasis versicolor", cat: "Bệnh da do nấm",
    sev: "Nhẹ, hay tái phát",
    desc: "Nhiễm nấm Malassezia: dát giảm hoặc tăng sắc tố, vảy mịn như phấn, ở ngực, lưng, cổ, hay gặp ở người ra nhiều mồ hôi, khí hậu nóng ẩm.",
    warn: "Không có dấu hiệu nguy hiểm; cần phân biệt bạch biến.",
    treat: "Thuốc kháng nấm bôi/gội (ketoconazol, selenium sulfid); giữ da khô.",
    src: "BYT_75",
    r: [
      ["dat_giam_sac_to_vay_min nguc_lung", 0.85, "Dát giảm/tăng sắc tố vảy mịn ở ngực, lưng"],
      ["dat_giam_sac_to_vay_min soi_nam_duong_tinh", 0.95, "Dát vảy mịn + soi tươi có nấm Malassezia"]
    ]
  },
  {
    k: "sjs", n: "Hội chứng Stevens-Johnson / hoại tử thượng bì nhiễm độc", sci: "Stevens-Johnson syndrome / Toxic epidermal necrolysis", cat: "Cấp cứu da liễu - dị ứng thuốc",
    sev: "Rất nặng, tỷ lệ tử vong cao",
    desc: "Phản ứng da niêm mạc nặng, thường do thuốc (Allopurinol, Carbamazepin, kháng sinh nhóm sulfa, NSAID...) 1-3 tuần sau dùng: sốt, ban đỏ, bọng nước, trợt da, tổn thương ≥ 2 niêm mạc (mắt, miệng, sinh dục).",
    warn: "Diện tích trợt da tăng nhanh, sốt cao, khó thở, tổn thương mắt.",
    treat: "Ngừng ngay thuốc nghi ngờ; nhập viện chuyên khoa/hồi sức; chăm sóc da như bỏng, bù dịch, chăm sóc mắt.",
    src: "BYT_75",
    r: [
      ["bong_nuoc_trot_da ton_thuong_nhieu_niem_mac dung_thuoc_moi", 0.92, "Bọng nước, trợt da + tổn thương niêm mạc + dùng thuốc mới"],
      ["sot bong_nuoc_trot_da ton_thuong_nhieu_niem_mac", 0.85, "Sốt + bọng nước, trợt da + tổn thương nhiều niêm mạc"],
      ["dung_thuoc_moi ton_thuong_nhieu_niem_mac sot", 0.7, "Dùng thuốc mới + tổn thương niêm mạc + sốt"]
    ]
  },

  // ===================== THẬN - TIẾT NIỆU =====================
  {
    k: "viem_than_be_than", n: "Viêm thận bể thận cấp", sci: "Acute pyelonephritis", cat: "Nhiễm khuẩn đường tiết niệu trên",
    sev: "Trung bình đến nặng (nhiễm khuẩn huyết, áp xe thận)",
    desc: "Nhiễm khuẩn cấp nhu mô và đài bể thận: sốt cao rét run, đau hông lưng, rung thận dương tính, kèm hoặc không hội chứng bàng quang; bạch cầu niệu, cấy nước tiểu dương tính.",
    warn: "Tụt huyết áp, lú lẫn, tiểu ít (nhiễm khuẩn huyết, tắc nghẽn).",
    treat: "Kháng sinh theo kinh nghiệm rồi theo kháng sinh đồ; nhập viện khi nặng, có thai, tắc nghẽn; uống đủ nước.",
    src: "BYT_3931",
    r: [
      ["sot on_lanh dau_hong_lung rung_than_duong_tinh", 0.88, "Sốt rét run + đau hông lưng + rung thận (+)"],
      ["sot dau_hong_lung hc_nhiem_khuan_tiet_nieu", 0.88, "Sốt + đau hông lưng + hội chứng nhiễm khuẩn tiết niệu"],
      ["sot dau_hong_lung bach_cau_nieu_nitrit", 0.88, "Sốt + đau hông lưng + bạch cầu niệu/nitrit (+)"],
      ["sot dau_hong_lung cay_nuoc_tieu_duong_tinh", 0.95, "Sốt + đau hông lưng + cấy nước tiểu dương tính"]
    ]
  },
  {
    k: "viem_bang_quang", n: "Viêm bàng quang cấp", sci: "Acute cystitis", cat: "Nhiễm khuẩn đường tiết niệu dưới",
    sev: "Nhẹ",
    desc: "Nhiễm khuẩn bàng quang, hay gặp ở nữ: tiểu buốt, tiểu rắt, tiểu gấp, đau hạ vị, nước tiểu đục hoặc có máu, thường không sốt.",
    warn: "Sốt, đau hông lưng (viêm thận bể thận), có thai, nam giới.",
    treat: "Kháng sinh ngắn ngày (Fosfomycin, Nitrofurantoin...) theo chỉ định; uống nhiều nước, không nhịn tiểu.",
    src: "BYT_3931",
    r: [
      ["hc_nhiem_khuan_tiet_nieu dau_ha_vi khong_sot_hoac_sot_nhe", 0.85, "Hội chứng bàng quang + đau hạ vị, không sốt"],
      ["hc_nhiem_khuan_tiet_nieu bach_cau_nieu_nitrit", 0.88, "Hội chứng bàng quang + bạch cầu niệu/nitrit (+)"],
      ["tieu_buot tieu_rat nu_tre", 0.7, "Tiểu buốt, tiểu rắt ở nữ trẻ"]
    ]
  },
  {
    k: "than_hu", n: "Hội chứng thận hư", sci: "Nephrotic syndrome", cat: "Bệnh cầu thận",
    sev: "Trung bình đến nặng (tắc mạch, nhiễm khuẩn, suy thận)",
    desc: "Phù toàn thân (mặt, chân, có thể tràn dịch đa màng), protein niệu ≥ 3,5 g/24 giờ (người lớn), albumin máu < 30 g/L, thường kèm tăng lipid máu, nước tiểu nhiều bọt.",
    warn: "Tiểu ít, khó thở (tràn dịch), đau bụng sốt (viêm phúc mạc), sưng đau chân (huyết khối).",
    treat: "Corticoid/ức chế miễn dịch theo chỉ định; ăn nhạt, lợi tiểu, ức chế men chuyển; điều trị biến chứng.",
    src: "BYT_3931",
    r: [
      ["hc_phu protein_nieu_tren_35 albumin_mau_duoi_30", 0.97, "Phù + protein niệu ≥ 3,5 g/24h + albumin máu < 30 g/L"],
      ["hc_phu nuoc_tieu_nhieu_bot protein_nieu", 0.78, "Phù + nước tiểu nhiều bọt + protein niệu"],
      ["protein_nieu_tren_35 albumin_mau_duoi_30 cholesterol_tang", 0.92, "Protein niệu nhiều + albumin giảm + lipid máu tăng"]
    ]
  },
  {
    k: "vct_cap", n: "Viêm cầu thận cấp sau nhiễm liên cầu", sci: "Post-streptococcal glomerulonephritis", cat: "Bệnh cầu thận",
    sev: "Trung bình; đa số hồi phục ở trẻ em",
    desc: "Viêm cầu thận xảy ra 1-3 tuần sau viêm họng hoặc nhiễm khuẩn da do liên cầu: phù, tiểu máu (nước tiểu màu nước rửa thịt), tăng huyết áp, tiểu ít.",
    warn: "Khó thở, đau đầu dữ dội, co giật (tăng huyết áp, phù phổi), vô niệu.",
    treat: "Nghỉ ngơi, ăn nhạt, hạn chế nước; lợi tiểu, hạ áp; kháng sinh diệt liên cầu theo chỉ định.",
    src: "BYT_3931",
    r: [
      ["hc_phu tieu_mau huyet_ap_tren_140_90", 0.82, "Phù + tiểu máu + tăng huyết áp"],
      ["hc_phu tieu_mau nhiem_lien_cau_1_3_tuan_truoc", 0.92, "Phù + tiểu máu sau nhiễm liên cầu 1-3 tuần"],
      ["tieu_mau tieu_it nhiem_lien_cau_1_3_tuan_truoc", 0.85, "Tiểu máu + tiểu ít sau viêm họng/chốc"]
    ]
  },
  {
    k: "soi_tiet_nieu", n: "Sỏi tiết niệu (cơn đau quặn thận)", sci: "Urolithiasis / Renal colic", cat: "Bệnh thận - tiết niệu",
    sev: "Trung bình; nặng khi tắc nghẽn kèm nhiễm khuẩn",
    desc: "Sỏi ở thận, niệu quản, bàng quang: cơn đau quặn thận dữ dội vùng hông lưng lan xuống bẹn, bộ phận sinh dục, kèm buồn nôn, tiểu máu; siêu âm/CT xác định sỏi.",
    warn: "Sốt rét run kèm đau hông lưng (viêm thận bể thận tắc nghẽn), vô niệu.",
    treat: "Giảm đau (NSAID), uống nhiều nước; thuốc hỗ trợ tống sỏi; tán sỏi/can thiệp theo kích thước và vị trí.",
    src: "BYT_3931",
    r: [
      ["con_dau_quan_than tieu_mau", 0.85, "Cơn đau quặn thận lan xuống bẹn + tiểu máu"],
      ["con_dau_quan_than sieu_am_ct_soi", 0.97, "Cơn đau quặn thận + siêu âm/CT có sỏi"],
      ["con_dau_quan_than buon_non", 0.72, "Cơn đau quặn thận + buồn nôn"]
    ]
  },
  {
    k: "aki", n: "Tổn thương thận cấp", sci: "Acute kidney injury", cat: "Bệnh thận",
    sev: "Nặng; có thể cần lọc máu",
    desc: "Theo KDIGO: creatinin máu tăng ≥ 26,5 µmol/L (0,3 mg/dL) trong 48 giờ, hoặc tăng ≥ 1,5 lần so với nền trong 7 ngày, hoặc nước tiểu < 0,5 ml/kg/giờ trong 6 giờ.",
    warn: "Vô niệu, khó thở (quá tải dịch), rối loạn nhịp (tăng kali), lơ mơ.",
    treat: "Tìm và điều trị nguyên nhân (mất nước, thuốc độc thận, tắc nghẽn); cân bằng dịch, điện giải; lọc máu khi có chỉ định.",
    src: "KDIGO_AKI",
    r: [
      ["creatinin_tang_cap", 0.95, "Creatinin tăng ≥ 26,5 µmol/L trong 48 giờ hoặc ≥ 1,5 lần nền"],
      ["tieu_it creatinin_tang_cap", 0.97, "Tiểu ít + creatinin tăng cấp"],
      ["tieu_it hc_mat_nuoc", 0.72, "Tiểu ít + mất nước (nghi tổn thương thận cấp trước thận)"],
      ["tieu_it dung_thuoc_doc_than", 0.65, "Tiểu ít + dùng thuốc độc thận"]
    ]
  },
  {
    k: "ckd", n: "Bệnh thận mạn", sci: "Chronic kidney disease", cat: "Bệnh thận mạn tính",
    sev: "Mạn tính, tiến triển; giai đoạn cuối cần lọc máu/ghép thận",
    desc: "Bất thường cấu trúc hoặc chức năng thận kéo dài > 3 tháng: eGFR < 60 ml/phút/1,73 m² hoặc albumin niệu ACR ≥ 30 mg/g; nguyên nhân hay gặp: đái tháo đường, tăng huyết áp, viêm cầu thận.",
    warn: "Phù, khó thở, buồn nôn, ngứa, tiểu ít, tăng kali máu (giai đoạn cuối).",
    treat: "Kiểm soát huyết áp, đường huyết; ức chế men chuyển/ARB, ức chế SGLT2 theo chỉ định; điều chỉnh liều thuốc theo eGFR; chuẩn bị điều trị thay thế thận.",
    src: "KDIGO_CKD",
    r: [
      ["egfr_duoi_60_3_thang", 0.95, "eGFR < 60 ml/phút/1,73 m² kéo dài > 3 tháng"],
      ["albumin_nieu_tren_30_3_thang", 0.92, "Albumin niệu ACR ≥ 30 mg/g kéo dài > 3 tháng"],
      ["thieu_mau_man phu dai_thao_duong_tien_su", 0.55, "Thiếu máu + phù ở người đái tháo đường lâu năm"],
      ["egfr_duoi_60_3_thang huyet_ap_tren_140_90", 0.95, "eGFR giảm kéo dài ở người tăng huyết áp"]
    ]
  },

  // ===================== MẮT =====================
  {
    k: "viem_ket_mac", n: "Viêm kết mạc cấp", sci: "Acute conjunctivitis", cat: "Bệnh mắt",
    sev: "Nhẹ; cần phân biệt với bệnh mắt nặng",
    desc: "Viêm cấp kết mạc do vi rút (Adenovirus), vi khuẩn hoặc dị ứng: mắt đỏ, cộm như có cát, chảy nước mắt, nhiều tiết tố (ghèn), thị lực bình thường; lây qua tiếp xúc.",
    warn: "Giảm thị lực, đau nhức mắt nhiều, sợ ánh sáng (viêm giác mạc, glôcôm, viêm màng bồ đào).",
    treat: "Vệ sinh mắt, nhỏ nước muối sinh lý; kháng sinh nhỏ mắt khi nghi vi khuẩn theo chỉ định; không dùng chung khăn; không tự nhỏ thuốc có corticoid.",
    src: "BYT_40",
    r: [
      ["mat_do com_mat nhieu_ghen thi_luc_binh_thuong", 0.88, "Mắt đỏ, cộm + nhiều ghèn + thị lực bình thường"],
      ["mat_do com_mat tiep_xuc_nguoi_dau_mat_do", 0.85, "Mắt đỏ, cộm + tiếp xúc người đau mắt đỏ"],
      ["mat_do ngua_mat tien_su_di_ung_ca_nhan_gia_dinh", 0.72, "Mắt đỏ, ngứa + cơ địa dị ứng (viêm kết mạc dị ứng)"]
    ]
  },
  {
    k: "glocom_cap", n: "Glôcôm góc đóng cơn cấp", sci: "Acute angle-closure glaucoma", cat: "Bệnh mắt cấp cứu",
    sev: "Cấp cứu nhãn khoa, nguy cơ mù vĩnh viễn",
    desc: "Nhãn áp tăng đột ngột do góc tiền phòng bị đóng: đau nhức mắt dữ dội lan lên nửa đầu, nhìn mờ, nhìn đèn thấy quầng xanh đỏ, buồn nôn, mắt đỏ, đồng tử giãn, nhãn cầu cứng.",
    warn: "Mọi trường hợp đau nhức mắt dữ dội kèm nhìn mờ cần khám chuyên khoa mắt cấp cứu.",
    treat: "Cấp cứu hạ nhãn áp (thuốc nhỏ, uống, truyền) và laser mống mắt/phẫu thuật tại chuyên khoa mắt.",
    src: "BYT_40",
    r: [
      ["hc_mat_do_giam_thi_luc dau_nhuc_mat_lan_nua_dau quang_xanh_do", 0.92, "Mắt đỏ giảm thị lực + đau nhức lan nửa đầu + quầng xanh đỏ"],
      ["hc_mat_do_giam_thi_luc nhan_ap_tang", 0.95, "Mắt đỏ giảm thị lực + nhãn áp tăng cao"],
      ["dau_nhuc_mat_lan_nua_dau buon_non dong_tu_gian", 0.82, "Đau nhức mắt lan đầu + buồn nôn + đồng tử giãn"]
    ]
  },
  {
    k: "loet_giac_mac", n: "Viêm loét giác mạc", sci: "Infectious keratitis / Corneal ulcer", cat: "Bệnh mắt cấp cứu",
    sev: "Nặng; nguy cơ thủng giác mạc, mù",
    desc: "Nhiễm trùng giác mạc (vi khuẩn, nấm, amip) thường sau chấn thương, đeo kính áp tròng: mắt đỏ, đau nhức, chói, chảy nước mắt, nhìn mờ, có ổ loét trắng đục trên giác mạc.",
    warn: "Đau tăng, mủ tiền phòng, giảm thị lực nhanh.",
    treat: "Khám chuyên khoa mắt ngay; lấy bệnh phẩm soi cấy; thuốc nhỏ kháng sinh/kháng nấm theo chỉ định; tuyệt đối không tự nhỏ corticoid.",
    src: "BYT_40",
    r: [
      ["hc_mat_do_giam_thi_luc o_loet_giac_mac", 0.95, "Mắt đỏ giảm thị lực + ổ loét giác mạc"],
      ["hc_mat_do_giam_thi_luc chan_thuong_mat_kinh_ap_trong", 0.82, "Mắt đỏ giảm thị lực sau chấn thương/đeo kính áp tròng"],
      ["mat_do mat_do_dau_so_anh_sang chan_thuong_mat_kinh_ap_trong", 0.72, "Mắt đỏ, đau, sợ ánh sáng + chấn thương/kính áp tròng"]
    ]
  },
  {
    k: "viem_mang_bo_dao", n: "Viêm màng bồ đào trước", sci: "Anterior uveitis", cat: "Bệnh mắt",
    sev: "Trung bình đến nặng; biến chứng dính mống mắt, glôcôm, đục thể thủy tinh",
    desc: "Viêm mống mắt - thể mi: mắt đỏ cương tụ rìa giác mạc, đau nhức, sợ ánh sáng, nhìn mờ, đồng tử co nhỏ, méo; liên quan bệnh tự miễn (viêm cột sống dính khớp, HLA-B27).",
    warn: "Giảm thị lực tiến triển, nhãn áp tăng.",
    treat: "Khám chuyên khoa mắt: corticoid nhỏ mắt, thuốc giãn đồng tử theo chỉ định; điều trị bệnh toàn thân liên quan.",
    src: "BYT_40",
    r: [
      ["hc_mat_do_giam_thi_luc mat_do_dau_so_anh_sang dong_tu_co_meo", 0.88, "Mắt đỏ giảm thị lực + đau, sợ ánh sáng + đồng tử co méo"],
      ["mat_do_dau_so_anh_sang hla_b27_duong_tinh", 0.75, "Mắt đỏ, đau, sợ ánh sáng + HLA-B27 (+)"],
      ["hc_mat_do_giam_thi_luc cuong_tu_ria", 0.82, "Mắt đỏ giảm thị lực + cương tụ rìa giác mạc"]
    ]
  },

  // ===================== THẦN KINH =====================
  {
    k: "dong_kinh", n: "Động kinh", sci: "Epilepsy", cat: "Bệnh thần kinh",
    sev: "Mạn tính; trạng thái động kinh là cấp cứu",
    desc: "Theo ILAE 2014: ≥ 2 cơn co giật không có yếu tố khởi phát cách nhau > 24 giờ; hoặc 1 cơn kèm nguy cơ tái phát cao (điện não đồ bất thường, tổn thương não); hoặc hội chứng động kinh.",
    warn: "Cơn co giật kéo dài > 5 phút hoặc các cơn liên tiếp không tỉnh giữa cơn (trạng thái động kinh).",
    treat: "Thuốc chống động kinh lâu dài theo chỉ định; tuân thủ điều trị; tránh yếu tố khởi phát (thiếu ngủ, rượu); sơ cứu an toàn khi lên cơn.",
    src: "ILAE",
    r: [
      ["co_giat_tai_dien_khong_yeu_to_khoi_phat", 0.9, "≥ 2 cơn co giật không có yếu tố khởi phát, cách nhau > 24 giờ"],
      ["co_giat eeg_song_dong_kinh", 0.92, "Co giật + điện não đồ có sóng động kinh"],
      ["co_giat mat_y_thuc_tam_thoi can_luoi_tieu_dam", 0.75, "Co giật + mất ý thức + cắn lưỡi, tiểu dầm"]
    ]
  },
  {
    k: "migraine", n: "Đau nửa đầu (Migraine)", sci: "Migraine", cat: "Bệnh thần kinh",
    sev: "Nhẹ đến trung bình, tái diễn; ảnh hưởng sinh hoạt",
    desc: "Theo ICHD-3: cơn đau đầu kéo dài 4-72 giờ, có ≥ 2 đặc điểm (một bên, theo nhịp mạch, mức độ vừa - nặng, tăng khi vận động) và ≥ 1 triệu chứng kèm (buồn nôn/nôn, sợ ánh sáng và tiếng động); có thể có tiền triệu thị giác.",
    warn: "Đau đầu dữ dội đột ngột 'chưa từng có', kèm sốt, cứng gáy, yếu liệt, sau chấn thương (cần loại trừ nguyên nhân thứ phát).",
    treat: "Cắt cơn: Paracetamol, NSAID, triptan theo chỉ định; dự phòng khi cơn thường xuyên; tránh yếu tố khởi phát.",
    src: "ICHD3",
    r: [
      ["dau_dau_mot_ben_theo_nhip_mach buon_non so_anh_sang_tieng_dong", 0.88, "Đau đầu một bên theo nhịp mạch + buồn nôn + sợ ánh sáng, tiếng động"],
      ["dau_dau_mot_ben_theo_nhip_mach tien_trieu_thi_giac", 0.88, "Đau nửa đầu có tiền triệu thị giác"],
      ["dau_dau_mot_ben_theo_nhip_mach tang_khi_van_dong dau_dau_tai_dien", 0.8, "Đau nửa đầu tăng khi vận động, tái diễn nhiều lần"]
    ]
  },
  {
    k: "dau_dau_cang_thang", n: "Đau đầu căng thẳng", sci: "Tension-type headache", cat: "Bệnh thần kinh",
    sev: "Nhẹ",
    desc: "Theo ICHD-3: đau đầu hai bên, cảm giác đè ép/thắt chặt như đội mũ chật, mức độ nhẹ - vừa, không tăng khi vận động, không buồn nôn; liên quan căng thẳng, thiếu ngủ.",
    warn: "Đau đầu thay đổi tính chất, kèm dấu hiệu thần kinh, sốt.",
    treat: "Thư giãn, ngủ đủ, điều chỉnh tư thế; giảm đau thông thường; tránh lạm dụng thuốc giảm đau.",
    src: "ICHD3",
    r: [
      ["dau_dau_hai_ben_de_ep khong_buon_non", 0.8, "Đau đầu hai bên kiểu đè ép, không buồn nôn"],
      ["dau_dau_hai_ben_de_ep cang_thang_thieu_ngu", 0.82, "Đau đầu đè ép hai bên + căng thẳng, thiếu ngủ"]
    ]
  },
  {
    k: "parkinson", n: "Bệnh Parkinson", sci: "Parkinson's disease", cat: "Bệnh thần kinh thoái hóa",
    sev: "Mạn tính, tiến triển",
    desc: "Theo tiêu chuẩn MDS 2015: hội chứng Parkinson gồm chậm vận động kèm run khi nghỉ và/hoặc cứng đờ; khởi phát một bên, đáp ứng tốt với Levodopa; thường ở người > 60 tuổi.",
    warn: "Ngã nhiều, nuốt sặc, ảo giác.",
    treat: "Levodopa và các thuốc dopaminergic theo chỉ định; vật lý trị liệu, phòng ngã.",
    src: "MDS_PD",
    r: [
      ["cham_van_dong run_khi_nghi", 0.85, "Chậm vận động + run khi nghỉ"],
      ["cham_van_dong cung_do", 0.82, "Chậm vận động + cứng đờ"],
      ["cham_van_dong run_khi_nghi dap_ung_levodopa", 0.95, "Hội chứng Parkinson đáp ứng tốt Levodopa"]
    ]
  },
  {
    k: "liet_bell", n: "Liệt dây thần kinh VII ngoại biên (liệt Bell)", sci: "Bell's palsy", cat: "Bệnh thần kinh",
    sev: "Nhẹ đến trung bình; đa số hồi phục",
    desc: "Liệt mặt ngoại biên một bên khởi phát đột ngột trong < 72 giờ: không nhắm kín mắt (dấu Charles Bell), mất nếp nhăn trán, méo miệng sang bên lành, không có dấu hiệu thần kinh khác.",
    warn: "Kèm yếu tay chân, nói khó, đau đầu dữ dội (cần loại trừ đột quỵ); mụn nước ở tai (zona tai).",
    treat: "Corticoid sớm trong 72 giờ theo chỉ định; bảo vệ mắt (nhỏ nước mắt nhân tạo, băng mắt khi ngủ); tập vận động cơ mặt.",
    src: "AAO_BELL",
    r: [
      ["liet_mat_mot_ben khong_nham_kin_mat mat_nep_nhan_tran", 0.9, "Liệt mặt một bên + không nhắm kín mắt + mất nếp nhăn trán"],
      ["liet_mat_mot_ben khoi_phat_dot_ngot khong_yeu_liet_chi", 0.82, "Liệt mặt đột ngột, không yếu liệt chi"]
    ]
  },
  {
    k: "sot_co_giat", n: "Co giật do sốt ở trẻ em", sci: "Febrile seizure", cat: "Bệnh thần kinh trẻ em",
    sev: "Thường lành tính; cần loại trừ viêm màng não",
    desc: "Co giật xảy ra khi sốt ở trẻ 6 tháng - 5 tuổi, không có nhiễm trùng thần kinh trung ương hay rối loạn chuyển hóa; thể đơn giản: co giật toàn thân < 15 phút, không tái phát trong 24 giờ.",
    warn: "Co giật > 15 phút, co giật cục bộ, tái phát trong 24 giờ, li bì sau cơn, cứng gáy, thóp phồng.",
    treat: "Đặt trẻ nằm nghiêng an toàn, không nhét vật vào miệng; hạ sốt; đưa đến cơ sở y tế; cắt cơn bằng Diazepam khi cơn kéo dài theo chỉ định.",
    src: "BYT_3312",
    r: [
      ["tre_6_thang_5_tuoi sot co_giat", 0.85, "Trẻ 6 tháng - 5 tuổi co giật khi sốt"],
      ["tre_6_thang_5_tuoi sot co_giat khong_dau_hieu_mang_nao", 0.9, "Trẻ co giật khi sốt, không có dấu hiệu màng não"]
    ]
  },
  {
    k: "bppv", n: "Chóng mặt tư thế kịch phát lành tính", sci: "Benign paroxysmal positional vertigo", cat: "Bệnh tiền đình",
    sev: "Lành tính",
    desc: "Rối loạn tiền đình ngoại biên do sỏi tai: cơn chóng mặt quay ngắn (< 1 phút) khởi phát khi thay đổi tư thế đầu (nằm xuống, trở mình, ngẩng đầu); nghiệm pháp Dix-Hallpike dương tính.",
    warn: "Chóng mặt kèm nói khó, nhìn đôi, yếu liệt, đi loạng choạng không đứng được (cần loại trừ đột quỵ tuần hoàn sau).",
    treat: "Nghiệm pháp tái định vị sỏi tai (Epley) tại cơ sở chuyên khoa; tập phục hồi tiền đình.",
    src: "AAO_BPPV",
    r: [
      ["chong_mat_quay_khi_doi_tu_the dix_hallpike_duong_tinh", 0.95, "Chóng mặt khi đổi tư thế + Dix-Hallpike (+)"],
      ["chong_mat_quay_khi_doi_tu_the con_ngan_duoi_1_phut", 0.82, "Chóng mặt quay khi đổi tư thế, cơn ngắn < 1 phút"]
    ]
  },

  // ===================== HUYẾT HỌC =====================
  {
    k: "thieu_mau_sat", n: "Thiếu máu thiếu sắt", sci: "Iron deficiency anemia", cat: "Bệnh huyết học",
    sev: "Nhẹ đến trung bình; cần tìm nguyên nhân mất máu",
    desc: "Thiếu máu nhược sắc hồng cầu nhỏ do thiếu sắt: da xanh, niêm mạc nhợt, mệt mỏi, chóng mặt; Hb dưới ngưỡng theo tuổi/giới (WHO), MCV giảm, ferritin thấp.",
    warn: "Đi ngoài phân đen, rong kinh nhiều, sụt cân (cần tìm nguồn mất máu); khó thở, đau ngực.",
    treat: "Bổ sung sắt đường uống theo chỉ định; điều trị nguyên nhân (giun móc, rong kinh, loét dạ dày); chế độ ăn giàu sắt.",
    src: "WHO_ANEMIA",
    r: [
      ["da_xanh_niem_mac_nhot hb_giam mcv_giam_ferritin_thap", 0.95, "Da xanh + Hb giảm + MCV giảm, ferritin thấp"],
      ["da_xanh_niem_mac_nhot met_moi_chan_an rong_kinh", 0.7, "Da xanh, mệt mỏi + rong kinh"],
      ["hb_giam mcv_giam_ferritin_thap", 0.92, "Hb giảm + MCV giảm, ferritin thấp"]
    ]
  },

  // ===================== SẢN PHỤ KHOA =====================
  {
    k: "tien_san_giat", n: "Tiền sản giật", sci: "Pre-eclampsia", cat: "Bệnh lý sản khoa",
    sev: "Nặng; nguy cơ sản giật, HELLP, tử vong mẹ và thai",
    desc: "Tăng huyết áp (≥ 140/90 mmHg) xuất hiện sau tuần 20 của thai kỳ kèm protein niệu hoặc tổn thương cơ quan đích; dấu hiệu nặng: đau đầu, nhìn mờ, đau thượng vị, huyết áp ≥ 160/110 mmHg.",
    warn: "Đau đầu dữ dội, nhìn mờ, đau thượng vị/hạ sườn phải, co giật, khó thở, tiểu ít.",
    treat: "Nhập viện sản khoa; hạ áp, Magnesi sulfat dự phòng co giật theo chỉ định; chấm dứt thai kỳ khi có chỉ định.",
    src: "BYT_315",
    r: [
      ["thai_tren_20_tuan huyet_ap_tren_140_90 protein_nieu", 0.92, "Thai > 20 tuần + huyết áp ≥ 140/90 + protein niệu"],
      ["thai_tren_20_tuan huyet_ap_tren_140_90 dau_dau_nhin_mo", 0.88, "Thai > 20 tuần + tăng huyết áp + đau đầu, nhìn mờ"],
      ["thai_tren_20_tuan huyet_ap_tren_140_90 hc_phu", 0.75, "Thai > 20 tuần + tăng huyết áp + phù"]
    ]
  },
  {
    k: "thai_ngoai_tu_cung", n: "Thai ngoài tử cung", sci: "Ectopic pregnancy", cat: "Cấp cứu sản phụ khoa",
    sev: "Cấp cứu; vỡ khối thai gây chảy máu ổ bụng, sốc",
    desc: "Thai làm tổ ngoài buồng tử cung (thường ở vòi tử cung): chậm kinh, ra huyết âm đạo bất thường, đau bụng hạ vị; hCG dương tính nhưng siêu âm không thấy túi thai trong buồng tử cung.",
    warn: "Đau bụng dữ dội, choáng, ngất, da xanh, mạch nhanh (vỡ khối thai).",
    treat: "Khám sản phụ khoa cấp cứu; điều trị nội khoa (Methotrexat) hoặc phẫu thuật nội soi theo chỉ định.",
    src: "BYT_315",
    r: [
      ["cham_kinh ra_huyet_am_dao_bat_thuong dau_bung_ha_vi", 0.75, "Chậm kinh + ra huyết bất thường + đau hạ vị"],
      ["hcg_duong_tinh sieu_am_khong_thay_tui_thai_trong_tc dau_bung_ha_vi", 0.92, "hCG (+) + siêu âm không thấy túi thai trong tử cung + đau hạ vị"],
      ["cham_kinh dau_bung_ha_vi hc_soc", 0.88, "Chậm kinh + đau hạ vị + sốc (nghi vỡ khối thai)"]
    ]
  },
  {
    k: "viem_am_dao_nam", n: "Viêm âm hộ - âm đạo do nấm Candida", sci: "Vulvovaginal candidiasis", cat: "Bệnh phụ khoa",
    sev: "Nhẹ, hay tái phát",
    desc: "Nhiễm nấm Candida: ngứa rát âm hộ, khí hư trắng đặc như bột hoặc váng sữa, không hôi, âm hộ âm đạo đỏ; hay gặp khi có thai, đái tháo đường, dùng kháng sinh.",
    warn: "Sốt, đau bụng dưới (viêm vùng chậu).",
    treat: "Thuốc kháng nấm đặt âm đạo hoặc uống theo chỉ định; vệ sinh đúng cách.",
    src: "BYT_315",
    r: [
      ["ngua_rat_am_ho khi_hu_trang_nhu_bot", 0.88, "Ngứa rát âm hộ + khí hư trắng như bột"],
      ["khi_hu_trang_nhu_bot soi_tuoi_candida", 0.95, "Khí hư trắng + soi tươi có nấm Candida"]
    ]
  },
  {
    k: "viem_am_dao_trung_roi", n: "Viêm âm đạo do trùng roi Trichomonas", sci: "Trichomoniasis", cat: "Bệnh phụ khoa - lây truyền qua đường tình dục",
    sev: "Nhẹ; cần điều trị cả bạn tình",
    desc: "Nhiễm Trichomonas vaginalis lây qua đường tình dục: khí hư nhiều, vàng xanh, có bọt, mùi hôi, ngứa, tiểu buốt; cổ tử cung có thể có hình ảnh 'trái dâu tây'.",
    warn: "Sốt, đau bụng dưới.",
    treat: "Metronidazol theo chỉ định, điều trị cả bạn tình; kiêng quan hệ trong thời gian điều trị.",
    src: "BYT_315",
    r: [
      ["khi_hu_vang_xanh_co_bot_hoi ngua_rat_am_ho", 0.85, "Khí hư vàng xanh có bọt, hôi + ngứa"],
      ["khi_hu_vang_xanh_co_bot_hoi soi_tuoi_trichomonas", 0.97, "Khí hư + soi tươi thấy Trichomonas"]
    ]
  }
];
