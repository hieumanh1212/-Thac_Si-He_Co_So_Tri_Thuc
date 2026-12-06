/**
 * HÔ HẤP - TAI MŨI HỌNG - TIM MẠCH - TIÊU HÓA
 */
module.exports = [
  // ===================== HÔ HẤP =====================
  {
    k: "hen", n: "Hen phế quản", sci: "Asthma", cat: "Bệnh hô hấp mạn tính",
    sev: "Mạn tính; cơn hen nặng có thể đe dọa tính mạng",
    desc: "Bệnh viêm mạn tính đường thở với các đợt khò khè, khó thở, nặng ngực, ho tái diễn, thay đổi theo thời gian, thường về đêm/sáng sớm hoặc khi gặp yếu tố kích phát; tắc nghẽn hồi phục với thuốc giãn phế quản.",
    warn: "Nói từng từ, ngồi cúi người ra trước, vã mồ hôi, tím tái, SpO2 < 90%, phổi im lặng, lơ mơ.",
    treat: "Điều trị kiểm soát theo bậc (corticoid dạng hít ± cường beta2 tác dụng kéo dài); cắt cơn bằng thuốc giãn phế quản; tránh yếu tố kích phát; có kế hoạch hành động hen.",
    src: "BYT_1851",
    r: [
      ["kho_khe kho_tho_tung_con ho_ve_dem", 0.78, "Khò khè + khó thở từng cơn + ho về đêm"],
      ["kho_khe kho_tho_tung_con yeu_to_kich_phat", 0.8, "Khò khè, khó thở khi gặp yếu tố kích phát"],
      ["kho_tho_tung_con test_gian_phe_quan_duong_tinh", 0.92, "Khó thở + test hồi phục phế quản dương tính"],
      ["kho_khe tien_su_di_ung_ca_nhan_gia_dinh ho_ve_dem", 0.72, "Khò khè + tiền sử dị ứng + ho về đêm"]
    ]
  },
  {
    k: "copd", n: "Bệnh phổi tắc nghẽn mạn tính (COPD)", sci: "Chronic obstructive pulmonary disease", cat: "Bệnh hô hấp mạn tính",
    sev: "Mạn tính, tiến triển; đợt cấp có thể suy hô hấp",
    desc: "Bệnh hô hấp mạn tính có tắc nghẽn luồng khí không hồi phục hoàn toàn, liên quan phơi nhiễm khói thuốc, khói bụi; ho khạc đờm kéo dài, khó thở tăng dần khi gắng sức.",
    warn: "Khó thở tăng nhiều, đờm mủ, tím tái, lơ mơ, phù chân (đợt cấp nặng, tâm phế mạn).",
    treat: "Ngừng hút thuốc; thuốc giãn phế quản tác dụng kéo dài (LAMA/LABA); phục hồi chức năng hô hấp; tiêm vắc xin cúm, phế cầu.",
    src: "BYT_2767",
    r: [
      ["ho_khac_dom_man_tinh kho_tho_gang_suc hut_thuoc_la", 0.8, "Ho khạc đờm mạn + khó thở gắng sức + hút thuốc lá"],
      ["kho_tho_gang_suc fev1_fvc_duoi_070", 0.95, "Khó thở + FEV1/FVC sau giãn phế quản < 0,70"],
      ["ho_khac_dom_man_tinh tiep_xuc_khoi_bui tuoi_tren_40", 0.68, "Ho khạc đờm mạn + phơi nhiễm khói bụi + tuổi > 40"],
      ["ho_khac_dom_man_tinh kho_tho_tang dom_mu hut_thuoc_la", 0.78, "Đợt cấp: khó thở tăng + đờm mủ ở người hút thuốc"]
    ]
  },
  {
    k: "gian_phe_quan", n: "Giãn phế quản", sci: "Bronchiectasis", cat: "Bệnh hô hấp mạn tính",
    sev: "Trung bình; ho ra máu nặng có thể nguy hiểm",
    desc: "Giãn không hồi phục các phế quản: ho khạc đờm mủ nhiều kéo dài, nhất là buổi sáng, ho ra máu tái diễn, ran ẩm ran nổ cố định.",
    warn: "Ho ra máu lượng nhiều, khó thở, sốt cao.",
    treat: "Dẫn lưu đờm tư thế, vật lý trị liệu hô hấp; kháng sinh khi đợt cấp; xử trí ho ra máu; phẫu thuật trong trường hợp khu trú.",
    src: "BYT_4235",
    r: [
      ["ho_dom_mu_nhieu_buoi_sang ho_ra_mau", 0.78, "Ho đờm mủ nhiều buổi sáng + ho ra máu tái diễn"],
      ["ho_dom_mu_nhieu_buoi_sang ran_no ct_gian_phe_quan", 0.95, "Ho đờm mủ + CT ngực thấy giãn phế quản"],
      ["ho_dom_mu_nhieu_buoi_sang ngon_tay_dui_trong", 0.7, "Ho đờm mủ kéo dài + ngón tay dùi trống"]
    ]
  },
  {
    k: "tran_dich_mp", n: "Tràn dịch màng phổi", sci: "Pleural effusion", cat: "Bệnh màng phổi",
    sev: "Trung bình đến nặng tùy nguyên nhân và lượng dịch",
    desc: "Tích tụ dịch bất thường trong khoang màng phổi: đau ngực kiểu màng phổi, khó thở, khám có hội chứng ba giảm; xác định bằng X-quang, siêu âm.",
    warn: "Khó thở tăng nhanh, tím tái, sốt cao (mủ màng phổi).",
    treat: "Chọc hút/dẫn lưu dịch màng phổi khi có chỉ định; xét nghiệm dịch tìm nguyên nhân; điều trị bệnh căn nguyên.",
    src: "BYT_4235",
    r: [
      ["dau_nguc_kieu_mang_phoi hc_ba_giam", 0.85, "Đau ngực kiểu màng phổi + hội chứng ba giảm"],
      ["kho_tho hc_ba_giam sieu_am_dich_mang_phoi", 0.95, "Hội chứng ba giảm + siêu âm/X-quang có dịch màng phổi"]
    ]
  },
  {
    k: "tran_khi_mp", n: "Tràn khí màng phổi", sci: "Pneumothorax", cat: "Bệnh màng phổi",
    sev: "Có thể cấp cứu (tràn khí áp lực)",
    desc: "Có khí trong khoang màng phổi: đau ngực đột ngột như dao đâm một bên, khó thở, khám có tam chứng Galliard (gõ vang, rung thanh mất, rì rào phế nang mất).",
    warn: "Khó thở dữ dội, tím tái, tụt huyết áp, tĩnh mạch cổ nổi (tràn khí áp lực).",
    treat: "Thở oxy; chọc hút khí hoặc dẫn lưu màng phổi; giải áp cấp cứu khi tràn khí áp lực.",
    src: "BYT_4235",
    r: [
      ["dau_nguc_dot_ngot_mot_ben kho_tho_dot_ngot tam_chung_galliard", 0.92, "Đau ngực đột ngột + khó thở + tam chứng Galliard"],
      ["dau_nguc_dot_ngot_mot_ben kho_tho_dot_ngot nam_tre_gay_cao", 0.65, "Đau ngực đột ngột + khó thở ở nam trẻ, gầy cao"],
      ["kho_tho_dot_ngot xquang_tran_khi", 0.97, "X-quang có hình ảnh tràn khí màng phổi"]
    ]
  },
  {
    k: "thuyen_tac_phoi", n: "Thuyên tắc phổi", sci: "Pulmonary embolism", cat: "Bệnh tim mạch - hô hấp cấp cứu",
    sev: "Cấp cứu, có thể tử vong đột ngột",
    desc: "Tắc động mạch phổi do huyết khối (thường từ tĩnh mạch sâu chi dưới): khó thở đột ngột, đau ngực, nhịp tim nhanh, có thể ho ra máu, ngất; có yếu tố nguy cơ (bất động, phẫu thuật, ung thư).",
    warn: "Tụt huyết áp, ngất, tím tái, SpO2 giảm nặng.",
    treat: "Cấp cứu: thở oxy, thuốc chống đông; tiêu sợi huyết khi nguy cơ cao; chụp CT động mạch phổi xác định.",
    src: "ESC_PE",
    r: [
      ["kho_tho_dot_ngot dau_nguc_kieu_mang_phoi bat_dong_phau_thuat", 0.72, "Khó thở đột ngột + đau ngực + bất động/phẫu thuật gần đây"],
      ["kho_tho_dot_ngot hc_huyet_khoi_tinh_mach_sau", 0.82, "Khó thở đột ngột + dấu hiệu huyết khối tĩnh mạch sâu"],
      ["kho_tho_dot_ngot d_dimer_tang ct_tac_dong_mach_phoi", 0.97, "CT động mạch phổi thấy huyết khối"],
      ["kho_tho_dot_ngot nhip_tim_nhanh ho_ra_mau bat_dong_phau_thuat", 0.75, "Khó thở + tim nhanh + ho ra máu + yếu tố nguy cơ"]
    ]
  },
  {
    k: "viem_phe_quan_cap", n: "Viêm phế quản cấp", sci: "Acute bronchitis", cat: "Nhiễm khuẩn đường hô hấp dưới",
    sev: "Nhẹ, thường tự khỏi trong 1-3 tuần",
    desc: "Viêm cấp niêm mạc phế quản, thường do vi rút: ho (khan rồi có đờm), có thể sốt nhẹ, rát sau xương ức, nghe phổi có ran rít, ran ngáy; X-quang bình thường.",
    warn: "Sốt cao kéo dài, khó thở, đau ngực (nghi viêm phổi).",
    treat: "Điều trị triệu chứng: nghỉ ngơi, uống đủ nước, hạ sốt, giảm ho; kháng sinh chỉ khi có bằng chứng bội nhiễm vi khuẩn.",
    src: "BYT_4235",
    r: [
      ["ho_dom sot_nhe ran_rit_ran_ngay", 0.72, "Ho đờm + sốt nhẹ + ran rít, ran ngáy"],
      ["ho_khan ran_rit_ran_ngay xquang_phoi_binh_thuong", 0.75, "Ho + ran rít ngáy + X-quang phổi bình thường"],
      ["hc_ho_hap_tren ho_dom ran_rit_ran_ngay", 0.7, "Sau viêm hô hấp trên + ho đờm + ran rít ngáy"]
    ]
  },
  {
    k: "viem_tieu_phe_quan", n: "Viêm tiểu phế quản cấp (trẻ em)", sci: "Acute bronchiolitis", cat: "Bệnh hô hấp trẻ em",
    sev: "Trung bình; nặng ở trẻ < 3 tháng, sinh non, có bệnh tim phổi",
    desc: "Viêm cấp các tiểu phế quản do vi rút (thường RSV) ở trẻ < 2 tuổi: khởi đầu chảy mũi, ho, sau đó khò khè, thở nhanh, rút lõm lồng ngực.",
    warn: "Bỏ bú, tím tái, cơn ngừng thở, SpO2 < 92%, rút lõm lồng ngực nặng.",
    treat: "Thông thoáng mũi, đảm bảo bú/ăn, thở oxy khi SpO2 < 92%; không dùng kháng sinh thường quy.",
    src: "BYT_3312",
    r: [
      ["tre_duoi_2_tuoi kho_khe tho_nhanh hc_ho_hap_tren", 0.85, "Trẻ < 2 tuổi + khò khè + thở nhanh sau viêm hô hấp trên"],
      ["tre_duoi_2_tuoi kho_khe rut_lom_long_nguc", 0.8, "Trẻ < 2 tuổi + khò khè + rút lõm lồng ngực"],
      ["tre_duoi_2_tuoi kho_khe test_rsv_duong_tinh", 0.92, "Trẻ < 2 tuổi + khò khè + test RSV dương tính"]
    ]
  },
  {
    k: "viem_phoi_tre_em", n: "Viêm phổi trẻ em", sci: "Childhood pneumonia", cat: "Bệnh hô hấp trẻ em",
    sev: "Trung bình đến nặng; nguyên nhân tử vong hàng đầu ở trẻ < 5 tuổi",
    desc: "Viêm nhu mô phổi ở trẻ em; theo IMCI: ho hoặc khó thở kèm thở nhanh theo tuổi (≥ 50 lần/phút ở trẻ 2-12 tháng, ≥ 40 lần/phút ở trẻ 1-5 tuổi); rút lõm lồng ngực là viêm phổi nặng.",
    warn: "Không uống được, co giật, li bì, tím tái, rút lõm lồng ngực, thở rít.",
    treat: "Kháng sinh (Amoxicillin) theo chỉ định; viêm phổi nặng nhập viện, thở oxy, kháng sinh tiêm.",
    src: "WHO_IMCI",
    r: [
      ["tre_duoi_5_tuoi ho_khan tho_nhanh", 0.8, "Trẻ < 5 tuổi + ho + thở nhanh theo tuổi"],
      ["tre_duoi_5_tuoi sot tho_nhanh rut_lom_long_nguc", 0.88, "Trẻ < 5 tuổi + sốt + thở nhanh + rút lõm lồng ngực"],
      ["tre_duoi_5_tuoi hc_viem_phoi", 0.85, "Trẻ < 5 tuổi + hội chứng viêm phổi"]
    ]
  },

  // ===================== TAI MŨI HỌNG =====================
  {
    k: "viem_hong", n: "Viêm họng - viêm amidan cấp", sci: "Acute pharyngitis / tonsillitis", cat: "Bệnh tai mũi họng",
    sev: "Nhẹ đến trung bình; viêm họng liên cầu có thể biến chứng thấp tim, viêm cầu thận",
    desc: "Viêm cấp niêm mạc họng/amidan do vi rút hoặc vi khuẩn (liên cầu nhóm A): đau rát họng, nuốt đau, sốt, amidan sưng đỏ có thể có mủ, hạch góc hàm.",
    warn: "Khó nuốt, khó há miệng, sưng một bên họng (áp xe quanh amidan), khó thở.",
    treat: "Súc họng nước muối, giảm đau hạ sốt; kháng sinh (Penicillin/Amoxicillin) khi nghi liên cầu khuẩn theo chỉ định.",
    src: "BYT_5643",
    r: [
      ["dau_hong amidan_sung_mu sot hach_goc_ham", 0.85, "Đau họng + amidan sưng có mủ + sốt + hạch góc hàm (nghi liên cầu)"],
      ["dau_hong nuot_dau sot", 0.68, "Đau họng + nuốt đau + sốt"],
      ["dau_hong amidan_sung_mu test_lien_cau_duong_tinh", 0.95, "Test nhanh liên cầu nhóm A dương tính"]
    ]
  },
  {
    k: "viem_xoang", n: "Viêm mũi xoang cấp", sci: "Acute rhinosinusitis", cat: "Bệnh tai mũi họng",
    sev: "Nhẹ đến trung bình",
    desc: "Viêm niêm mạc mũi xoang < 12 tuần: nghẹt mũi, chảy mũi (trước/sau), đau tức vùng mặt, giảm ngửi; nghi vi khuẩn khi kéo dài > 10 ngày hoặc nặng lên sau khi đã đỡ.",
    warn: "Sưng nề quanh mắt, nhìn đôi, đau đầu dữ dội, cứng gáy (biến chứng mắt, nội sọ).",
    treat: "Rửa mũi nước muối, corticoid xịt mũi, giảm đau; kháng sinh khi nghi viêm xoang vi khuẩn theo chỉ định.",
    src: "BYT_5643",
    r: [
      ["nghet_mui chay_mui_mu dau_tuc_vung_mat", 0.82, "Nghẹt mũi + chảy mũi mủ + đau tức vùng mặt"],
      ["nghet_mui chay_mui_mu giam_ngui", 0.75, "Nghẹt mũi + chảy mũi mủ + giảm ngửi"],
      ["chay_mui_mu dau_tuc_vung_mat trieu_chung_mui_tren_10_ngay", 0.85, "Triệu chứng > 10 ngày (nghi viêm xoang vi khuẩn)"]
    ]
  },
  {
    k: "viem_mui_di_ung", n: "Viêm mũi dị ứng", sci: "Allergic rhinitis", cat: "Bệnh tai mũi họng",
    sev: "Nhẹ, mạn tính, ảnh hưởng chất lượng cuộc sống",
    desc: "Viêm niêm mạc mũi qua trung gian IgE khi tiếp xúc dị nguyên (bụi nhà, phấn hoa, lông thú): hắt hơi thành tràng, chảy mũi trong, ngứa mũi, nghẹt mũi.",
    warn: "Kèm khò khè, khó thở (hen phế quản phối hợp).",
    treat: "Tránh dị nguyên; kháng histamin H1, corticoid xịt mũi; rửa mũi; miễn dịch liệu pháp khi có chỉ định.",
    src: "BYT_5643",
    r: [
      ["hat_hoi_thanh_trang chay_mui_trong ngua_mui", 0.85, "Hắt hơi thành tràng + chảy mũi trong + ngứa mũi"],
      ["hat_hoi_thanh_trang chay_mui_trong tiep_xuc_di_nguyen", 0.85, "Hắt hơi, chảy mũi khi tiếp xúc dị nguyên"],
      ["hat_hoi_thanh_trang nghet_mui tien_su_di_ung_ca_nhan_gia_dinh", 0.72, "Hắt hơi + nghẹt mũi + tiền sử dị ứng"]
    ]
  },
  {
    k: "viem_tai_giua", n: "Viêm tai giữa cấp", sci: "Acute otitis media", cat: "Bệnh tai mũi họng",
    sev: "Nhẹ đến trung bình; biến chứng viêm xương chũm",
    desc: "Viêm cấp tai giữa, thường ở trẻ em sau viêm mũi họng: đau tai, sốt, quấy khóc, màng nhĩ đỏ phồng hoặc chảy mủ tai.",
    warn: "Sưng đau sau tai, liệt mặt, đau đầu, cứng gáy.",
    treat: "Giảm đau hạ sốt; kháng sinh (Amoxicillin) theo chỉ định; theo dõi biến chứng.",
    src: "BYT_5643",
    r: [
      ["dau_tai sot mang_nhi_do_phong", 0.88, "Đau tai + sốt + màng nhĩ đỏ, phồng"],
      ["chay_mu_tai dau_tai hc_ho_hap_tren", 0.82, "Chảy mủ tai + đau tai sau viêm hô hấp trên"],
      ["dau_tai sot tre_duoi_5_tuoi hc_ho_hap_tren", 0.6, "Trẻ nhỏ đau tai + sốt sau viêm hô hấp trên"]
    ]
  },
  {
    k: "viem_tai_ngoai", n: "Viêm tai ngoài", sci: "Otitis externa", cat: "Bệnh tai mũi họng",
    sev: "Nhẹ",
    desc: "Viêm da ống tai ngoài do vi khuẩn/nấm, hay gặp sau bơi lội, ngoáy tai: đau tai tăng khi kéo vành tai hoặc ấn bình tai, ống tai sưng nề, ngứa.",
    warn: "Người đái tháo đường có đau tai dữ dội, sốt (viêm tai ngoài ác tính).",
    treat: "Vệ sinh ống tai, thuốc nhỏ tai kháng sinh ± corticoid theo chỉ định; giữ tai khô.",
    src: "BYT_5643",
    r: [
      ["dau_tai_khi_keo_vanh_tai ong_tai_sung_ne", 0.88, "Đau khi kéo vành tai + ống tai sưng nề"],
      ["dau_tai_khi_keo_vanh_tai ngua_tai boi_loi_ngoay_tai", 0.78, "Đau, ngứa tai + bơi lội, ngoáy tai"]
    ]
  },
  {
    k: "viem_thanh_quan", n: "Viêm thanh quản cấp", sci: "Acute laryngitis", cat: "Bệnh tai mũi họng",
    sev: "Nhẹ ở người lớn; trẻ nhỏ có thể khó thở thanh quản",
    desc: "Viêm cấp niêm mạc thanh quản do vi rút, dùng giọng quá mức: khàn tiếng, ho khan, rát họng; ở trẻ nhỏ có thể ho ông ổng, thở rít (croup).",
    warn: "Thở rít khi nằm yên, rút lõm lồng ngực, tím tái (trẻ em).",
    treat: "Nghỉ giọng, uống ấm, xông hơi; trẻ có thở rít cần đến cơ sở y tế (corticoid theo chỉ định).",
    src: "BYT_5643",
    r: [
      ["khan_tieng ho_khan dau_hong", 0.78, "Khàn tiếng + ho khan + rát họng"],
      ["khan_tieng ho_ong_ong tho_rit", 0.88, "Khàn tiếng + ho ông ổng + thở rít (croup)"],
      ["khan_tieng hc_ho_hap_tren", 0.7, "Khàn tiếng sau viêm hô hấp trên"]
    ]
  },

  // ===================== TIM MẠCH =====================
  {
    k: "tha", n: "Tăng huyết áp", sci: "Hypertension", cat: "Bệnh tim mạch mạn tính",
    sev: "Mạn tính; biến chứng đột quỵ, nhồi máu cơ tim, suy tim, suy thận",
    desc: "Huyết áp tâm thu ≥ 140 mmHg và/hoặc tâm trương ≥ 90 mmHg qua nhiều lần đo đúng quy trình; thường không triệu chứng, có thể đau đầu, chóng mặt.",
    warn: "Huyết áp ≥ 180/120 mmHg kèm đau đầu dữ dội, đau ngực, khó thở, yếu liệt, nhìn mờ (tăng huyết áp cấp cứu).",
    treat: "Thay đổi lối sống (giảm muối, giảm cân, tập luyện, bỏ thuốc lá, hạn chế rượu); thuốc hạ áp theo hướng dẫn; theo dõi huyết áp tại nhà.",
    src: "BYT_3192",
    r: [
      ["huyet_ap_tren_140_90", 0.92, "Huyết áp ≥ 140/90 mmHg qua nhiều lần đo"],
      ["huyet_ap_tren_140_90 dau_dau_vung_cham chong_mat", 0.9, "Huyết áp cao + đau đầu vùng chẩm + chóng mặt"],
      ["huyet_ap_tai_nha_tren_135_85", 0.88, "Huyết áp đo tại nhà ≥ 135/85 mmHg"],
      ["dau_dau_vung_cham chong_mat tuoi_tren_40 beo_phi", 0.45, "Đau đầu chẩm + chóng mặt ở người > 40 tuổi, béo phì (gợi ý đo huyết áp)"]
    ]
  },
  {
    k: "hcvc", n: "Hội chứng mạch vành cấp (nhồi máu cơ tim)", sci: "Acute coronary syndrome", cat: "Bệnh tim mạch cấp cứu",
    sev: "Cấp cứu, tử vong cao nếu chậm tái thông mạch vành",
    desc: "Thiếu máu cơ tim cấp do tắc nghẽn động mạch vành: đau thắt ngực kiểu mạch vành (đè ép sau xương ức, lan tay trái, hàm) > 20 phút, vã mồ hôi; biến đổi điện tim, tăng troponin.",
    warn: "Đau ngực kéo dài không đỡ khi nghỉ, khó thở, ngất, tụt huyết áp, loạn nhịp.",
    treat: "Gọi cấp cứu 115; Aspirin nhai theo chỉ định; vận chuyển tới cơ sở có can thiệp mạch vành; tái thông mạch vành sớm.",
    src: "BYT_2187",
    r: [
      ["dau_that_nguc_dien_hinh_keo_dai va_mo_hoi", 0.82, "Đau thắt ngực điển hình > 20 phút + vã mồ hôi"],
      ["dau_that_nguc_dien_hinh_keo_dai ecg_st_chenh_len", 0.95, "Đau ngực + ST chênh lên trên điện tim"],
      ["dau_that_nguc_dien_hinh_keo_dai troponin_tang", 0.95, "Đau ngực + troponin tăng"],
      ["dau_that_nguc_dien_hinh_keo_dai yeu_to_nguy_co_tim_mach", 0.75, "Đau ngực điển hình + yếu tố nguy cơ tim mạch"]
    ]
  },
  {
    k: "suy_tim", n: "Suy tim mạn", sci: "Chronic heart failure", cat: "Bệnh tim mạch mạn tính",
    sev: "Mạn tính, tiến triển; đợt mất bù có thể đe dọa tính mạng",
    desc: "Hội chứng lâm sàng do bất thường cấu trúc/chức năng tim: khó thở khi gắng sức, khó thở khi nằm, phù chân, mệt mỏi; kèm tăng NT-proBNP và bất thường siêu âm tim.",
    warn: "Khó thở khi nghỉ, khó thở kịch phát về đêm, ho bọt hồng, tăng cân nhanh > 2 kg/3 ngày.",
    treat: "Hạn chế muối, nước; thuốc nền tảng (ức chế men chuyển/ARNI, chẹn beta, kháng aldosteron, ức chế SGLT2) và lợi tiểu theo chỉ định; theo dõi cân nặng hằng ngày.",
    src: "BYT_1762",
    r: [
      ["hc_suy_tim nt_probnp_tang", 0.92, "Hội chứng suy tim + NT-proBNP tăng"],
      ["hc_suy_tim sieu_am_ef_giam", 0.95, "Hội chứng suy tim + siêu âm phân suất tống máu giảm"],
      ["kho_tho_khi_nam kho_tho_kich_phat_dem phu_chan", 0.8, "Khó thở khi nằm + khó thở kịch phát đêm + phù chân"],
      ["hc_suy_tim tien_su_tim_mach", 0.78, "Hội chứng suy tim + tiền sử bệnh tim, tăng huyết áp"]
    ]
  },
  {
    k: "rung_nhi", n: "Rung nhĩ", sci: "Atrial fibrillation", cat: "Rối loạn nhịp tim",
    sev: "Trung bình; nguy cơ đột quỵ do huyết khối",
    desc: "Rối loạn nhịp nhanh trên thất phổ biến nhất: hồi hộp, đánh trống ngực, mạch không đều hoàn toàn; điện tim mất sóng P, khoảng RR không đều.",
    warn: "Yếu liệt, nói khó (đột quỵ), đau ngực, khó thở, ngất.",
    treat: "Đánh giá nguy cơ đột quỵ (CHA2DS2-VA) để dùng thuốc chống đông; kiểm soát tần số hoặc nhịp tim theo chỉ định.",
    src: "ESC_AF",
    r: [
      ["hoi_hop_danh_trong_nguc mach_khong_deu", 0.75, "Hồi hộp + mạch không đều hoàn toàn"],
      ["mach_khong_deu ecg_rung_nhi", 0.97, "Điện tim: mất sóng P, RR không đều"],
      ["hoi_hop_danh_trong_nguc mach_khong_deu tuoi_tren_65", 0.8, "Hồi hộp + mạch không đều ở người > 65 tuổi"]
    ]
  },
  {
    k: "dot_quy", n: "Đột quỵ não", sci: "Stroke", cat: "Bệnh lý mạch máu não cấp tính",
    sev: "Cấp cứu, tử vong và tàn phế cao; 'thời gian là não'",
    desc: "Thiếu hụt thần kinh khu trú xảy ra đột ngột do nhồi máu não hoặc xuất huyết não: méo miệng, yếu liệt nửa người, nói khó (FAST); xác định bằng CT/MRI sọ não.",
    warn: "Mọi dấu hiệu FAST cần gọi cấp cứu 115 ngay, ghi nhận thời điểm khởi phát.",
    treat: "Cấp cứu: chuyển tới trung tâm đột quỵ; tiêu sợi huyết (trong 4,5 giờ) hoặc lấy huyết khối theo chỉ định với nhồi máu não; kiểm soát huyết áp, đường huyết.",
    src: "BYT_5331",
    r: [
      ["hc_than_kinh_khu_tru khoi_phat_dot_ngot", 0.9, "Hội chứng thần kinh khu trú khởi phát đột ngột"],
      ["hc_than_kinh_khu_tru ct_mri_ton_thuong_nao", 0.97, "Thiếu hụt thần kinh + CT/MRI có tổn thương mạch máu não"],
      ["dau_dau_du_doi_dot_ngot non_vot roi_loan_y_thuc", 0.78, "Đau đầu dữ dội đột ngột + nôn + rối loạn ý thức (nghi xuất huyết não)"],
      ["hc_than_kinh_khu_tru huyet_ap_tren_140_90", 0.85, "Thiếu hụt thần kinh khu trú ở người tăng huyết áp"]
    ]
  },
  {
    k: "tia", n: "Cơn thiếu máu não thoáng qua (TIA)", sci: "Transient ischemic attack", cat: "Bệnh lý mạch máu não",
    sev: "Cảnh báo nguy cơ đột quỵ cao trong 48 giờ - 7 ngày",
    desc: "Đợt rối loạn chức năng thần kinh khu trú do thiếu máu não, hồi phục hoàn toàn (thường < 1 giờ), không có nhồi máu trên hình ảnh học.",
    warn: "Triệu chứng tái diễn nhiều lần hoặc kéo dài - cần xử trí như đột quỵ.",
    treat: "Đánh giá khẩn (thang điểm ABCD2), chụp hình ảnh mạch máu, thuốc chống kết tập tiểu cầu, kiểm soát yếu tố nguy cơ.",
    src: "BYT_5331",
    r: [
      ["hc_than_kinh_khu_tru hoi_phuc_hoan_toan_trong_24h", 0.88, "Thiếu hụt thần kinh khu trú hồi phục hoàn toàn < 24 giờ"],
      ["yeu_liet_nua_nguoi hoi_phuc_hoan_toan_trong_24h", 0.85, "Yếu nửa người thoáng qua, hồi phục hoàn toàn"]
    ]
  },
  {
    k: "dvt", n: "Huyết khối tĩnh mạch sâu chi dưới", sci: "Deep vein thrombosis", cat: "Bệnh mạch máu",
    sev: "Trung bình; nguy cơ thuyên tắc phổi",
    desc: "Cục máu đông trong tĩnh mạch sâu chi dưới: sưng, đau, nóng, đỏ một bên chân, có yếu tố nguy cơ (bất động, phẫu thuật, ung thư, thai kỳ); đánh giá bằng thang điểm Wells, siêu âm Doppler.",
    warn: "Khó thở đột ngột, đau ngực, ho ra máu (thuyên tắc phổi).",
    treat: "Thuốc chống đông theo chỉ định; vận động sớm; tất áp lực.",
    src: "NICE_VTE",
    r: [
      ["hc_huyet_khoi_tinh_mach_sau", 0.75, "Hội chứng huyết khối tĩnh mạch sâu"],
      ["hc_huyet_khoi_tinh_mach_sau sieu_am_doppler_huyet_khoi", 0.97, "Siêu âm Doppler thấy huyết khối tĩnh mạch sâu"],
      ["sung_dau_mot_chan d_dimer_tang bat_dong_phau_thuat", 0.75, "Sưng đau một chân + D-dimer tăng + bất động/phẫu thuật"]
    ]
  },
  {
    k: "dm_chi_duoi", n: "Bệnh động mạch chi dưới", sci: "Peripheral artery disease", cat: "Bệnh mạch máu",
    sev: "Mạn tính; thiếu máu chi trầm trọng có nguy cơ cắt cụt",
    desc: "Hẹp tắc động mạch chi dưới do xơ vữa: đau cách hồi (đau bắp chân khi đi, đỡ khi nghỉ), mạch chi yếu/mất, chỉ số ABI ≤ 0,9.",
    warn: "Đau khi nghỉ, loét hoặc hoại tử ngón chân, chân lạnh tím đột ngột (tắc mạch cấp).",
    treat: "Bỏ thuốc lá, tập đi bộ; thuốc chống kết tập tiểu cầu, statin; can thiệp tái thông mạch khi có chỉ định.",
    src: "BYT_2475",
    r: [
      ["dau_cach_hoi mach_chi_yeu_mat", 0.85, "Đau cách hồi + mạch chi yếu/mất"],
      ["dau_cach_hoi abi_duoi_09", 0.95, "Đau cách hồi + ABI ≤ 0,9"],
      ["dau_cach_hoi hut_thuoc_la dai_thao_duong_tien_su", 0.72, "Đau cách hồi + hút thuốc + đái tháo đường"]
    ]
  },
  {
    k: "viem_mang_ngoai_tim", n: "Viêm màng ngoài tim cấp", sci: "Acute pericarditis", cat: "Bệnh tim mạch",
    sev: "Thường lành tính; nguy cơ ép tim",
    desc: "Viêm màng ngoài tim: đau ngực kiểu màng ngoài tim (đau nhói, tăng khi hít sâu/nằm ngửa, giảm khi ngồi cúi ra trước), tiếng cọ màng ngoài tim, ST chênh lên lan tỏa, tràn dịch màng ngoài tim (cần ≥ 2/4 tiêu chuẩn).",
    warn: "Khó thở, tụt huyết áp, tĩnh mạch cổ nổi, mạch nghịch (ép tim).",
    treat: "Thuốc chống viêm không steroid (NSAID) + Colchicin theo chỉ định; hạn chế vận động; điều trị nguyên nhân.",
    src: "ESC_PERI",
    r: [
      ["dau_nguc_giam_khi_cui_ra_truoc tieng_co_mang_ngoai_tim", 0.88, "Đau ngực giảm khi ngồi cúi + tiếng cọ màng ngoài tim"],
      ["dau_nguc_giam_khi_cui_ra_truoc ecg_st_chenh_lan_toa", 0.88, "Đau ngực kiểu màng ngoài tim + ST chênh lên lan tỏa"],
      ["dau_nguc_giam_khi_cui_ra_truoc sieu_am_dich_mang_ngoai_tim", 0.88, "Đau ngực kiểu màng ngoài tim + tràn dịch màng ngoài tim"]
    ]
  },
  {
    k: "phan_ve", n: "Phản vệ / Sốc phản vệ", sci: "Anaphylaxis", cat: "Cấp cứu dị ứng",
    sev: "Cấp cứu, có thể tử vong trong vài phút",
    desc: "Phản ứng dị ứng toàn thân cấp tính sau tiếp xúc dị nguyên (thuốc, thức ăn, côn trùng đốt): mày đay, phù mạch, khó thở, khò khè, tụt huyết áp, đau bụng, nôn.",
    warn: "Khó thở, thở rít, tụt huyết áp, mất ý thức.",
    treat: "Ngừng ngay tiếp xúc dị nguyên; tiêm bắp Adrenalin theo phác đồ; đặt nằm, thở oxy, truyền dịch; theo dõi tối thiểu 24 giờ.",
    src: "TT_51",
    r: [
      ["hc_phan_ve", 0.88, "Hội chứng phản vệ"],
      ["hc_phan_ve tut_huyet_ap", 0.95, "Phản vệ + tụt huyết áp (sốc phản vệ)"],
      ["phu_mach kho_tho tiep_xuc_di_nguyen", 0.85, "Phù mạch + khó thở sau tiếp xúc dị nguyên"]
    ]
  },

  // ===================== TIÊU HÓA - GAN MẬT =====================
  {
    k: "ruot_thua", n: "Viêm ruột thừa cấp", sci: "Acute appendicitis", cat: "Cấp cứu ngoại khoa tiêu hóa",
    sev: "Cấp cứu ngoại khoa; nguy cơ vỡ, viêm phúc mạc",
    desc: "Viêm cấp ruột thừa: đau bụng quanh rốn rồi khu trú hố chậu phải, chán ăn, buồn nôn, sốt nhẹ, ấn đau điểm McBurney, phản ứng thành bụng; bạch cầu tăng (thang điểm Alvarado).",
    warn: "Đau lan khắp bụng, bụng cứng, sốt cao (viêm phúc mạc).",
    treat: "Nhịn ăn, đến cơ sở ngoại khoa ngay; phẫu thuật cắt ruột thừa; không tự dùng thuốc giảm đau che lấp triệu chứng.",
    src: "WSES_APP",
    r: [
      ["dau_bung_ho_chau_phai dau_chuyen_tu_quanh_ron phan_ung_ho_chau_phai", 0.88, "Đau hố chậu phải, khởi đầu quanh rốn + phản ứng hố chậu phải"],
      ["dau_bung_ho_chau_phai sot_nhe bach_cau_tang buon_non", 0.8, "Đau hố chậu phải + sốt nhẹ + bạch cầu tăng + buồn nôn"],
      ["dau_bung_ho_chau_phai sieu_am_ruot_thua_viem", 0.95, "Siêu âm/CT thấy ruột thừa viêm"]
    ]
  },
  {
    k: "loet_dd_tt", n: "Loét dạ dày - tá tràng", sci: "Peptic ulcer disease", cat: "Bệnh tiêu hóa",
    sev: "Trung bình; biến chứng xuất huyết, thủng, hẹp môn vị",
    desc: "Tổn thương loét niêm mạc dạ dày/tá tràng liên quan H. pylori, NSAID: đau thượng vị có chu kỳ, liên quan bữa ăn (đau khi đói ở loét tá tràng), ợ hơi, ợ chua.",
    warn: "Nôn ra máu, đi ngoài phân đen, đau bụng dữ dội đột ngột, bụng cứng như gỗ (thủng).",
    treat: "Thuốc ức chế bơm proton; tiệt trừ H. pylori theo phác đồ; ngừng NSAID; nội soi khi có dấu hiệu báo động.",
    src: "ACG_PUD",
    r: [
      ["dau_thuong_vi_chu_ky o_hoi_o_chua", 0.65, "Đau thượng vị có chu kỳ + ợ hơi, ợ chua"],
      ["dau_thuong_vi_chu_ky dung_nsaid", 0.72, "Đau thượng vị + dùng thuốc NSAID/Aspirin"],
      ["dau_thuong_vi_chu_ky noi_soi_o_loet", 0.97, "Nội soi thấy ổ loét dạ dày/tá tràng"],
      ["dau_thuong_vi_chu_ky test_hp_duong_tinh", 0.8, "Đau thượng vị + test H. pylori dương tính"]
    ]
  },
  {
    k: "gerd", n: "Bệnh trào ngược dạ dày - thực quản", sci: "Gastroesophageal reflux disease", cat: "Bệnh tiêu hóa",
    sev: "Nhẹ đến trung bình; biến chứng viêm thực quản, Barrett",
    desc: "Trào ngược dịch dạ dày lên thực quản gây triệu chứng: nóng rát sau xương ức, ợ chua, trớ, tăng khi nằm hoặc sau ăn no; có thể ho mạn, khàn tiếng.",
    warn: "Nuốt khó, nuốt đau, sụt cân, nôn ra máu, thiếu máu (cần nội soi).",
    treat: "Thay đổi lối sống (giảm cân, không ăn sát giờ ngủ, nâng đầu giường); thuốc ức chế bơm proton theo chỉ định.",
    src: "ACG_GERD",
    r: [
      ["nong_rat_sau_xuong_uc o_chua", 0.85, "Nóng rát sau xương ức + ợ chua"],
      ["nong_rat_sau_xuong_uc tang_khi_nam_sau_an", 0.8, "Nóng rát sau xương ức tăng khi nằm, sau ăn"],
      ["o_chua noi_soi_viem_thuc_quan", 0.95, "Nội soi thấy viêm thực quản trào ngược"]
    ]
  },
  {
    k: "xhth_tren", n: "Xuất huyết tiêu hóa trên", sci: "Upper gastrointestinal bleeding", cat: "Cấp cứu tiêu hóa",
    sev: "Cấp cứu; đánh giá nguy cơ bằng thang điểm Glasgow-Blatchford",
    desc: "Chảy máu từ thực quản, dạ dày, tá tràng: nôn ra máu, đi ngoài phân đen như bã cà phê; nguyên nhân thường gặp: loét dạ dày tá tràng, giãn vỡ tĩnh mạch thực quản.",
    warn: "Choáng váng, ngất, da xanh, mạch nhanh, tụt huyết áp.",
    treat: "Cấp cứu: nhịn ăn, bù dịch/truyền máu, thuốc ức chế bơm proton tĩnh mạch, nội soi cầm máu trong 24 giờ.",
    src: "ACG_UGIB",
    r: [
      ["hc_xuat_huyet_tieu_hoa_tren", 0.9, "Hội chứng xuất huyết tiêu hóa trên"],
      ["hc_xuat_huyet_tieu_hoa_tren tien_su_loet_hoac_nsaid", 0.92, "Xuất huyết tiêu hóa + tiền sử loét/dùng NSAID"],
      ["hc_xuat_huyet_tieu_hoa_tren hc_soc", 0.95, "Xuất huyết tiêu hóa trên có sốc mất máu"]
    ]
  },
  {
    k: "viem_tuy_cap", n: "Viêm tụy cấp", sci: "Acute pancreatitis", cat: "Cấp cứu tiêu hóa",
    sev: "Nhẹ đến rất nặng (hoại tử tụy, suy đa tạng)",
    desc: "Chẩn đoán khi có ≥ 2/3 tiêu chuẩn Atlanta: đau bụng thượng vị cấp lan ra sau lưng; amylase/lipase máu ≥ 3 lần giới hạn trên; hình ảnh viêm tụy trên CT/siêu âm. Nguyên nhân hay gặp: rượu, sỏi mật, tăng triglycerid.",
    warn: "Tụt huyết áp, khó thở, tiểu ít, bụng chướng căng, sốt cao.",
    treat: "Nhập viện: nhịn ăn ban đầu, bù dịch tích cực, giảm đau; điều trị nguyên nhân; theo dõi suy tạng.",
    src: "ATLANTA",
    r: [
      ["dau_thuong_vi_lan_sau_lung lipase_tang_3_lan", 0.95, "Đau thượng vị lan sau lưng + lipase/amylase ≥ 3 lần"],
      ["dau_thuong_vi_lan_sau_lung ct_viem_tuy", 0.95, "Đau thượng vị lan sau lưng + CT/siêu âm có viêm tụy"],
      ["dau_thuong_vi_lan_sau_lung non uong_ruou_nhieu", 0.72, "Đau thượng vị lan sau lưng + nôn + uống nhiều rượu"],
      ["lipase_tang_3_lan ct_viem_tuy", 0.95, "Lipase tăng + hình ảnh viêm tụy"]
    ]
  },
  {
    k: "viem_tui_mat", n: "Viêm túi mật cấp", sci: "Acute cholecystitis", cat: "Bệnh gan mật",
    sev: "Trung bình đến nặng (hoại tử, thủng túi mật)",
    desc: "Viêm cấp túi mật, thường do sỏi: đau hạ sườn phải, dấu hiệu Murphy dương tính, sốt, bạch cầu tăng; siêu âm thấy túi mật to, thành dày, có sỏi (Tokyo 2018).",
    warn: "Sốt cao rét run, vàng da, lú lẫn, tụt huyết áp.",
    treat: "Nhập viện: nhịn ăn, bù dịch, kháng sinh, giảm đau; cắt túi mật nội soi sớm theo chỉ định.",
    src: "TOKYO18",
    r: [
      ["dau_ha_suon_phai murphy_duong_tinh sot", 0.82, "Đau hạ sườn phải + Murphy (+) + sốt"],
      ["dau_ha_suon_phai murphy_duong_tinh sieu_am_viem_tui_mat", 0.95, "Murphy (+) + siêu âm có dấu hiệu viêm túi mật"],
      ["dau_ha_suon_phai sau_an_nhieu_mo sieu_am_soi_mat", 0.72, "Đau hạ sườn phải sau ăn nhiều mỡ + siêu âm có sỏi mật"]
    ]
  },
  {
    k: "viem_duong_mat", n: "Viêm đường mật cấp", sci: "Acute cholangitis", cat: "Bệnh gan mật",
    sev: "Nặng; có thể sốc nhiễm khuẩn đường mật",
    desc: "Nhiễm khuẩn đường mật do tắc nghẽn (sỏi, giun, u): tam chứng Charcot gồm đau hạ sườn phải, sốt rét run, vàng da; siêu âm thấy giãn đường mật.",
    warn: "Lú lẫn, tụt huyết áp (ngũ chứng Reynolds).",
    treat: "Kháng sinh tĩnh mạch, bù dịch; dẫn lưu/giải áp đường mật (ERCP) khẩn cấp theo mức độ.",
    src: "TOKYO18",
    r: [
      ["hc_tam_chung_charcot", 0.88, "Tam chứng Charcot"],
      ["hc_tam_chung_charcot sieu_am_gian_duong_mat", 0.95, "Tam chứng Charcot + siêu âm giãn đường mật"],
      ["hc_tam_chung_charcot hc_soc", 0.9, "Tam chứng Charcot + sốc (thể nặng)"]
    ]
  },
  {
    k: "xo_gan", n: "Xơ gan", sci: "Liver cirrhosis", cat: "Bệnh gan mạn tính",
    sev: "Mạn tính; mất bù gây cổ trướng, xuất huyết tiêu hóa, hôn mê gan",
    desc: "Giai đoạn cuối của bệnh gan mạn (rượu, viêm gan B, C, gan nhiễm mỡ): hội chứng suy tế bào gan (vàng da, sao mạch, bàn tay son) và tăng áp lực tĩnh mạch cửa (cổ trướng, lách to, tuần hoàn bàng hệ).",
    warn: "Nôn ra máu, đi ngoài phân đen, lú lẫn, sốt kèm đau bụng (viêm phúc mạc tự phát).",
    treat: "Điều trị nguyên nhân (cai rượu, thuốc kháng vi rút); ăn nhạt khi cổ trướng, lợi tiểu theo chỉ định; dự phòng xuất huyết do giãn tĩnh mạch thực quản.",
    src: "EASL_CIR",
    r: [
      ["co_truong sao_mach tuan_hoan_bang_he", 0.85, "Cổ trướng + sao mạch + tuần hoàn bàng hệ"],
      ["co_truong hc_vang_da uong_ruou_nhieu", 0.8, "Cổ trướng + vàng da + nghiện rượu"],
      ["co_truong hbsag_duong_tinh_6_thang", 0.82, "Cổ trướng + viêm gan B mạn"],
      ["sieu_am_gan_xo", 0.92, "Siêu âm/FibroScan có hình ảnh xơ gan"]
    ]
  },
  {
    k: "ibs", n: "Hội chứng ruột kích thích", sci: "Irritable bowel syndrome", cat: "Rối loạn tiêu hóa chức năng",
    sev: "Lành tính, mạn tính, ảnh hưởng chất lượng cuộc sống",
    desc: "Theo Rome IV: đau bụng tái diễn trung bình ≥ 1 ngày/tuần trong 3 tháng gần đây, liên quan ≥ 2: đi đại tiện, thay đổi số lần đi, thay đổi hình dạng phân; không có dấu hiệu báo động.",
    warn: "Sụt cân, đi ngoài ra máu, thiếu máu, khởi phát sau 50 tuổi, tiền sử gia đình ung thư đại tràng (cần nội soi).",
    treat: "Chế độ ăn (giảm FODMAP), quản lý stress; thuốc chống co thắt, điều chỉnh táo bón/tiêu chảy theo triệu chứng.",
    src: "ROME4",
    r: [
      ["dau_bung_tai_dien_3_thang thay_doi_tinh_chat_phan dau_giam_sau_dai_tien", 0.85, "Đau bụng tái diễn ≥ 3 tháng + thay đổi phân + liên quan đại tiện (Rome IV)"],
      ["dau_bung_tai_dien_3_thang tao_bon_hoac_tieu_chay", 0.65, "Đau bụng tái diễn + táo bón/tiêu chảy xen kẽ"]
    ]
  },
  {
    k: "tieu_chay_tre", n: "Tiêu chảy cấp ở trẻ em", sci: "Acute diarrhea in children", cat: "Bệnh tiêu hóa trẻ em",
    sev: "Nhẹ đến nặng tùy mức độ mất nước",
    desc: "Đi ngoài phân lỏng ≥ 3 lần/ngày, kéo dài < 14 ngày; nguyên nhân thường do Rotavirus, vi khuẩn; đánh giá mức độ mất nước theo IMCI.",
    warn: "Li bì, mắt trũng, không uống được, véo da mất rất chậm, đi ngoài phân máu.",
    treat: "Bù nước bằng Oresol (giảm áp lực thẩm thấu), bổ sung kẽm, tiếp tục cho ăn/bú; truyền dịch khi mất nước nặng.",
    src: "BYT_3312",
    r: [
      ["tre_duoi_5_tuoi tieu_chay_cap_3_lan", 0.8, "Trẻ đi ngoài phân lỏng ≥ 3 lần/ngày"],
      ["tre_duoi_5_tuoi tieu_chay_cap_3_lan hc_mat_nuoc", 0.9, "Tiêu chảy cấp có mất nước ở trẻ"],
      ["tre_duoi_5_tuoi tieu_chay_cap_3_lan non sot", 0.78, "Trẻ tiêu chảy + nôn + sốt (gợi ý Rotavirus)"]
    ]
  }
];
