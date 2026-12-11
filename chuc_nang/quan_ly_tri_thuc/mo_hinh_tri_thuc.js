/**
 * FEATURE MODULE: KNOWLEDGE BASE MODEL & STORAGE MANAGER
 */

class KnowledgeBaseManager {
  constructor(dbEngine = null) {
    this.STORAGE_KEY = "HE_CO_SO_TRI_THUC_KB_DATA";
    this.db = dbEngine;
    this.kb = this.loadFromStorage();
    this.listeners = [];
    if (typeof window !== "undefined") {
      window.knowledgeBaseManager = this;
    }

    if (this.db && this.db.isReady) {
      this.syncFromDatabase();
    }
  }

  setDatabaseEngine(dbEngine) {
    this.db = dbEngine;
    this.syncFromDatabase();
  }

  sanitizeKB(rawKB) {
    if (!rawKB) return rawKB;
    const kb = { ...rawKB };
    if (Array.isArray(kb.rules)) {
      const uniqueRulesMap = new Map();
      kb.rules.forEach(r => {
        if (r && r.id) {
          const cleanPremises = Array.from(new Set((r.premises || []).map(p => String(p).trim()).filter(Boolean)));
          if (!uniqueRulesMap.has(r.id)) {
            uniqueRulesMap.set(r.id, {
              ...r,
              premises: cleanPremises
            });
          }
        }
      });
      kb.rules = Array.from(uniqueRulesMap.values());
    }
    if (Array.isArray(kb.diseases)) {
      const uniqueDiseasesMap = new Map();
      kb.diseases.forEach(d => {
        if (d && d.id && !uniqueDiseasesMap.has(d.id)) {
          uniqueDiseasesMap.set(d.id, d);
        }
      });
      kb.diseases = Array.from(uniqueDiseasesMap.values());
    }
    if (Array.isArray(kb.symptoms)) {
      const uniqueSymptomsMap = new Map();
      kb.symptoms.forEach(s => {
        if (s && s.id && !uniqueSymptomsMap.has(s.id)) {
          uniqueSymptomsMap.set(s.id, s);
        }
      });
      kb.symptoms = Array.from(uniqueSymptomsMap.values());
    }
    return kb;
  }

  async syncFromDatabase() {
    if (!this.db) return;
    try {
      const dbKB = await this.db.toKnowledgeBaseObject();
      if (dbKB && dbKB.rules && dbKB.rules.length > 0) {
        const mergedKB = this._mergeWithDefaults(dbKB, window.DEFAULT_KNOWLEDGE_BASE || {});
        const currentTestCases = this.getTestCases();
        this.kb = this.sanitizeKB(mergedKB);
        if (currentTestCases && currentTestCases.length > 0) {
          this.kb.testCases = currentTestCases;
        }
        // Chỉ đồng bộ vào cache localStorage ở máy khách, không ghi ngược 200+ luật xuống SQLite mỗi lần tải trang
        try {
          localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.kb));
        } catch (storageErr) {}
        this.notifyListeners();
      }
    } catch (e) {
      console.warn("Lỗi sync từ Database, sử dụng cache:", e);
    }
  }

  /**
   * Nạp lại tri thức MỚI NHẤT từ CSDL theo kiểu CHỈ ĐỌC (không ghi ngược xuống CSDL / localStorage).
   * Dùng trước mỗi lần hỏi Trợ lý AI để AI luôn thấy bản ghi vừa thêm ở trang Quản lý tri thức.
   * @returns {Promise<Object>} Tri thức hiện hành (giữ nguyên tri thức cũ nếu đọc CSDL thất bại)
   */
  async lamMoiTuCSDL() {
    if (!this.db) return this.getKB();
    try {
      const dbKB = await this.db.toKnowledgeBaseObject();
      if (dbKB && Array.isArray(dbKB.rules) && dbKB.rules.length > 0) {
        const caKiemThu = this.getTestCases();
        this.kb = this.sanitizeKB(this._mergeWithDefaults(dbKB, window.DEFAULT_KNOWLEDGE_BASE || {}));
        this.kb.testCases = caKiemThu;
        this.notifyListeners();
      }
    } catch (e) {
      console.warn("Không nạp lại được tri thức từ CSDL, dùng tri thức hiện có:", e);
    }
    return this.getKB();
  }

  _mergeWithDefaults(parsed, def) {
    if (!parsed || !def || !Array.isArray(parsed.rules)) return parsed;

    const existingRuleIds = new Set(parsed.rules.map(r => r.id));
    (def.rules || []).forEach(r => {
      if (!existingRuleIds.has(r.id)) parsed.rules.push(r);
    });

    const existingSymIds = new Set((parsed.symptoms || []).map(s => s.id));
    (def.symptoms || []).forEach(s => {
      if (!existingSymIds.has(s.id)) (parsed.symptoms = parsed.symptoms || []).push(s);
    });

    const existingGrpIds = new Set((parsed.symptomGroups || []).map(g => g.id));
    (def.symptomGroups || []).forEach(g => {
      if (!existingGrpIds.has(g.id)) (parsed.symptomGroups = parsed.symptomGroups || []).push(g);
    });

    const defaultDiseases = new Map((def.diseases || []).map(disease => [disease.id, disease]));
    (parsed.diseases || []).forEach(disease => {
      const defaults = defaultDiseases.get(disease.id);
      if (!defaults) return;
      if (!disease.description) disease.description = defaults.description || "";
      if (!disease.reference) disease.reference = defaults.reference || "";
    });

    return parsed;
  }

  loadFromStorage() {
    try {
      const saved = localStorage.getItem(this.STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (!parsed.testCases || !Array.isArray(parsed.testCases) || parsed.testCases.length === 0) {
          const customTC = localStorage.getItem("MED_EXPERT_CUSTOM_TESTCASES");
          if (customTC) {
            try { parsed.testCases = JSON.parse(customTC); } catch (e) {}
          }
          if (!parsed.testCases || parsed.testCases.length === 0) {
            const defKB = window.DEFAULT_KNOWLEDGE_BASE || {};
            parsed.testCases = JSON.parse(JSON.stringify(defKB.testCases || []));
          }
        }
        const def = window.DEFAULT_KNOWLEDGE_BASE || {};
        const merged = this._mergeWithDefaults(parsed, def);
        const cleanKB = this.sanitizeKB(merged);
        if (parsed.testCases) {
          cleanKB.testCases = parsed.testCases;
        }
        // Tự động làm sạch localStorage nếu trước đó bị lưu trùng lặp
        try {
          localStorage.setItem(this.STORAGE_KEY, JSON.stringify(cleanKB));
        } catch (err) {}
        return cleanKB;
      }
    } catch (e) {
      console.warn("Lỗi đọc LocalStorage, sử dụng dữ liệu mặc định:", e);
    }
    const def = JSON.parse(JSON.stringify(window.DEFAULT_KNOWLEDGE_BASE || {}));
    const customTC = localStorage.getItem("MED_EXPERT_CUSTOM_TESTCASES");
    if (customTC) {
      try { def.testCases = JSON.parse(customTC); } catch (e) {}
    }
    return this.sanitizeKB(def);
  }

  async saveToStorage() {
    try {
      this.kb = this.sanitizeKB(this.kb);
      if (this.db) {
        await this.db.importFromKBObject(this.kb, "Cập nhật qua KnowledgeBaseManager");
      }
      // Chỉ cập nhật cache sau khi CSDL đã xác nhận lưu thành công.
      try {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.kb));
        if (this.kb && this.kb.testCases) {
          localStorage.setItem("MED_EXPERT_CUSTOM_TESTCASES", JSON.stringify(this.kb.testCases));
        }
      } catch (error) {
        if (!this.db) throw error;
        console.warn("Đã lưu CSDL nhưng không thể cập nhật cache:", error);
      }
      this.notifyListeners();
      return true;
    } catch (e) {
      console.error("Lỗi lưu trữ CSDL:", e);
      return false;
    }
  }

  onUpdate(callback) {
    if (typeof callback === "function") {
      this.listeners.push(callback);
    }
  }

  notifyListeners() {
    this.listeners.forEach(cb => cb(this.kb));
  }

  getKB() {
    this.kb = this.sanitizeKB(this.kb);
    return this.kb;
  }

  resetToDefault() {
    this.kb = this.sanitizeKB(JSON.parse(JSON.stringify(window.DEFAULT_KNOWLEDGE_BASE || {})));
    localStorage.removeItem("MED_EXPERT_CUSTOM_TESTCASES");
    this.saveToStorage();
    return this.kb;
  }

  // --- RULES CRUD ---
  getRules() {
    return this.kb.rules || [];
  }

  getRuleById(id) {
    return (this.kb.rules || []).find(r => r.id === id);
  }

  addRule(ruleData) {
    if (!ruleData.id || String(ruleData.id).trim() === "") {
      const existingMax = (this.kb.rules || []).reduce((max, r) => {
        const num = parseInt(String(r.id || "").replace(/[^0-9]/g, ""), 10);
        return !isNaN(num) && num > max ? num : max;
      }, 0);
      ruleData.id = `R${String(existingMax + 1).padStart(2, "0")}`;
    }

    const inputId = String(ruleData.id || "").trim();
    if (!inputId) {
      throw new Error("Mã luật không được để trống!");
    }

    // 1. Kiểm tra trùng Mã luật
    const existingRuleWithId = (this.kb.rules || []).find(r => (r.id || "").toUpperCase().trim() === inputId.toUpperCase());
    if (existingRuleWithId) {
      throw new Error(`Mã luật [${inputId}] đã tồn tại trong CSDL (${existingRuleWithId.name || existingRuleWithId.id})! Vui lòng chọn mã khác.`);
    }

    // 2. Kiểm tra định dạng CF (0.01 - 1.0)
    const cfVal = Number(ruleData.cf);
    if (isNaN(cfVal) || cfVal <= 0 || cfVal > 1.0) {
      throw new Error(`Hệ số tin cậy CF [${ruleData.cf}] không hợp lệ! Yêu cầu từ 0.01 đến 1.0.`);
    }

    // 3. Kiểm tra triệu chứng tiền đề
    const premises = (ruleData.premises || []).map(p => String(p).toUpperCase().trim()).filter(Boolean);
    if (premises.length === 0) {
      throw new Error("Phải chọn ít nhất 1 triệu chứng tiền đề (IF) cho luật!");
    }

    // 4. Kiểm tra bệnh kết luận
    const conclusion = String(ruleData.conclusion || "").toUpperCase().trim();
    if (!conclusion) {
      throw new Error("Phải chọn bệnh kết luận (THEN) cho luật!");
    }

    // 5. Kiểm tra trùng lặp Logic: Tiền đề (IF) & Kết luận (THEN)
    const sortedNewPremises = [...premises].sort().join(",");
    const duplicateLogic = (this.kb.rules || []).find(r => {
      const sortedP = (r.premises || []).map(p => String(p).toUpperCase().trim()).filter(Boolean).sort().join(",");
      const conc = String(r.conclusion || "").toUpperCase().trim();
      return sortedP === sortedNewPremises && conc === conclusion;
    });

    if (duplicateLogic) {
      throw new Error(`Trùng lặp tiền đề & kết luận với luật [${duplicateLogic.id}] (${duplicateLogic.name || duplicateLogic.id})! Đã tồn tại luật có cùng IF: [${premises.join(", ")}] -> THEN: [${conclusion}].`);
    }

    const newRule = {
      id: inputId,
      name: ruleData.name || `Luật ${inputId}`,
      premises: premises,
      conclusion: conclusion,
      cf: Number(cfVal.toFixed(4)),
      description: ruleData.description || ""
    };

    this.kb.rules.push(newRule);
    if (this.db) {
      this.db.put("tap_luat", newRule, true);
    }

    this.saveToStorage();
    return newRule;
  }

  updateRule(id, ruleData) {
    const idx = (this.kb.rules || []).findIndex(r => (r.id || "").toUpperCase().trim() === String(id).toUpperCase().trim());
    if (idx === -1) throw new Error(`Không tìm thấy luật có mã [${id}]`);

    const currentRule = this.kb.rules[idx];
    const targetId = String(ruleData.id || id).trim();

    // 1. Kiểm tra trùng mã nếu đổi mã
    if (targetId.toUpperCase() !== String(id).toUpperCase().trim()) {
      const existingRuleWithId = (this.kb.rules || []).find(r => (r.id || "").toUpperCase().trim() === targetId.toUpperCase());
      if (existingRuleWithId) {
        throw new Error(`Mã luật [${targetId}] đã tồn tại ở luật khác (${existingRuleWithId.name || existingRuleWithId.id})!`);
      }
    }

    // 2. Kiểm tra định dạng CF (0.01 - 1.0)
    const cfVal = Number(ruleData.cf);
    if (isNaN(cfVal) || cfVal <= 0 || cfVal > 1.0) {
      throw new Error(`Hệ số tin cậy CF [${ruleData.cf}] không hợp lệ! Yêu cầu từ 0.01 đến 1.0.`);
    }

    // 3. Kiểm tra triệu chứng tiền đề
    const premises = (ruleData.premises || []).map(p => String(p).toUpperCase().trim()).filter(Boolean);
    if (premises.length === 0) {
      throw new Error("Phải chọn ít nhất 1 triệu chứng tiền đề (IF) cho luật!");
    }

    // 4. Kiểm tra bệnh kết luận
    const conclusion = String(ruleData.conclusion || "").toUpperCase().trim();
    if (!conclusion) {
      throw new Error("Phải chọn bệnh kết luận (THEN) cho luật!");
    }

    // 5. Kiểm tra trùng lặp Logic: Tiền đề (IF) & Kết luận (THEN) với các luật khác
    const sortedNewPremises = [...premises].sort().join(",");
    const duplicateLogic = (this.kb.rules || []).find(r => {
      if ((r.id || "").toUpperCase().trim() === String(id).toUpperCase().trim()) return false;
      const sortedP = (r.premises || []).map(p => String(p).toUpperCase().trim()).filter(Boolean).sort().join(",");
      const conc = String(r.conclusion || "").toUpperCase().trim();
      return sortedP === sortedNewPremises && conc === conclusion;
    });

    if (duplicateLogic) {
      throw new Error(`Trùng lặp tiền đề & kết luận với luật [${duplicateLogic.id}] (${duplicateLogic.name || duplicateLogic.id})! Đã tồn tại luật có cùng IF: [${premises.join(", ")}] -> THEN: [${conclusion}].`);
    }

    this.kb.rules[idx] = {
      ...currentRule,
      id: targetId,
      name: ruleData.name || currentRule.name,
      premises: premises,
      conclusion: conclusion,
      cf: Number(cfVal.toFixed(4)),
      description: ruleData.description !== undefined ? ruleData.description : currentRule.description
    };

    if (this.db) {
      this.db.put("tap_luat", this.kb.rules[idx], true);
    }

    this.saveToStorage();
    return this.kb.rules[idx];
  }

  deleteRule(id) {
    this.kb.rules = (this.kb.rules || []).filter(r => r.id !== id);
    if (this.db) {
      this.db.delete("tap_luat", id, true);
    }
    this.saveToStorage();
  }

  // --- SYMPTOMS CRUD ---
  getSymptoms() {
    return this.kb.symptoms || [];
  }

  addSymptom(symptomData) {
    if (!symptomData.id) {
      const maxNum = (this.kb.symptoms || []).reduce((max, s) => {
        const num = parseInt(s.id.replace("S", ""), 10);
        return !isNaN(num) && num > max ? num : max;
      }, 0);
      symptomData.id = `S${String(maxNum + 1).padStart(2, "0")}`;
    }

    this.kb.symptoms.push({
      id: symptomData.id,
      name: symptomData.name,
      groupId: symptomData.groupId || "group_fever",
      question: symptomData.question || `Bạn có bị ${symptomData.name} không?`
    });

    this.saveToStorage();
    return symptomData;
  }

  // --- DISEASES CRUD ---
  getDiseases() {
    return this.kb.diseases || [];
  }

  addDisease(diseaseData) {
    if (!diseaseData.id) {
      const maxNum = (this.kb.diseases || []).reduce((max, d) => {
        const num = parseInt(d.id.replace("D", ""), 10);
        return !isNaN(num) && num > max ? num : max;
      }, 0);
      diseaseData.id = `D${String(maxNum + 1).padStart(2, "0")}`;
    }

    this.kb.diseases.push({
      id: diseaseData.id,
      name: diseaseData.name,
      severity: diseaseData.severity || "Trung bình",
      color: diseaseData.color || "#3b82f6",
      description: diseaseData.description || "",
      warningSigns: diseaseData.warningSigns || "",
      recommendation: diseaseData.recommendation || "",
      reference: diseaseData.reference || "Tài liệu Y khoa"
    });

    this.saveToStorage();
    return diseaseData;
  }

  // --- TEST CASES CRUD ---
  getTestCases() {
    if (this.kb && Array.isArray(this.kb.testCases) && this.kb.testCases.length > 0) {
      return this.kb.testCases;
    }
    try {
      const backup = localStorage.getItem("MED_EXPERT_CUSTOM_TESTCASES");
      if (backup) {
        const parsed = JSON.parse(backup);
        if (Array.isArray(parsed) && parsed.length > 0) {
          if (this.kb) this.kb.testCases = parsed;
          return parsed;
        }
      }
    } catch (e) {}
    const defaultCases = (window.DEFAULT_KNOWLEDGE_BASE && window.DEFAULT_KNOWLEDGE_BASE.testCases)
      ? window.DEFAULT_KNOWLEDGE_BASE.testCases
      : [];
    if (this.kb) this.kb.testCases = JSON.parse(JSON.stringify(defaultCases));
    return this.kb ? (this.kb.testCases || []) : [];
  }

  getTestCaseById(id) {
    return this.getTestCases().find(c => c.id === id) || null;
  }

  saveTestCases() {
    try {
      localStorage.setItem("MED_EXPERT_CUSTOM_TESTCASES", JSON.stringify(this.kb.testCases || []));
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.kb));
      this.notifyListeners();
    } catch (e) {
      console.error("Lỗi lưu trữ ca kiểm thử:", e);
    }
  }

  addTestCase(tcData) {
    if (!this.kb.testCases) this.kb.testCases = [];

    let tcId = (tcData.id || "").trim();
    if (!tcId) {
      const existingMax = this.kb.testCases.reduce((max, c) => {
        const num = parseInt(String(c.id || "").replace(/[^0-9]/g, ""), 10);
        return !isNaN(num) && num > max ? num : max;
      }, 0);
      tcId = `TC${String(existingMax + 1).padStart(2, "0")}`;
    }

    if (this.kb.testCases.some(c => c.id.toUpperCase() === tcId.toUpperCase())) {
      throw new Error(`Mã ca kiểm thử "${tcId}" đã tồn tại! Vui lòng chọn mã khác.`);
    }

    if (!tcData.name || !tcData.name.trim()) {
      throw new Error("Tên ca bệnh kiểm thử không được để trống!");
    }

    if (!tcData.selectedSymptoms || tcData.selectedSymptoms.length === 0) {
      throw new Error("Vui lòng chọn ít nhất 1 triệu chứng lâm sàng cho ca kiểm thử!");
    }

    const newCase = {
      id: tcId,
      name: tcData.name.trim(),
      patientInfo: (tcData.patientInfo || "").trim() || "Bệnh nhân ngoại trú",
      selectedSymptoms: tcData.selectedSymptoms,
      expectedDisease: tcData.expectedDisease || "",
      clinicalNote: (tcData.clinicalNote || "").trim() || "Ca bệnh kiểm chứng do chuyên gia thiết lập."
    };

    this.kb.testCases.push(newCase);
    this.saveTestCases();
    return newCase;
  }

  updateTestCase(id, tcData) {
    if (!this.kb.testCases) this.kb.testCases = [];
    const index = this.kb.testCases.findIndex(c => c.id === id);
    if (index === -1) {
      throw new Error(`Không tìm thấy ca kiểm thử có mã "${id}" để cập nhật!`);
    }

    if (!tcData.name || !tcData.name.trim()) {
      throw new Error("Tên ca bệnh kiểm thử không được để trống!");
    }

    if (!tcData.selectedSymptoms || tcData.selectedSymptoms.length === 0) {
      throw new Error("Vui lòng chọn ít nhất 1 triệu chứng lâm sàng cho ca kiểm thử!");
    }

    this.kb.testCases[index] = {
      id: id,
      name: tcData.name.trim(),
      patientInfo: (tcData.patientInfo || "").trim() || "Bệnh nhân ngoại trú",
      selectedSymptoms: tcData.selectedSymptoms,
      expectedDisease: tcData.expectedDisease || "",
      clinicalNote: (tcData.clinicalNote || "").trim() || "Ca bệnh kiểm chứng do chuyên gia thiết lập."
    };

    this.saveTestCases();
    return this.kb.testCases[index];
  }

  deleteTestCase(id) {
    if (!this.kb.testCases) this.kb.testCases = [];
    const index = this.kb.testCases.findIndex(c => c.id === id);
    if (index === -1) {
      throw new Error(`Không tìm thấy ca kiểm thử có mã "${id}" để xóa!`);
    }

    const deleted = this.kb.testCases.splice(index, 1)[0];
    this.saveTestCases();
    return deleted;
  }

  resetTestCasesToDefault() {
    const defaultCases = (window.DEFAULT_KNOWLEDGE_BASE && window.DEFAULT_KNOWLEDGE_BASE.testCases)
      ? window.DEFAULT_KNOWLEDGE_BASE.testCases
      : [];
    this.kb.testCases = JSON.parse(JSON.stringify(defaultCases));
    this.saveTestCases();
    return this.kb.testCases;
  }

  // ============================================================================
  // XUẤT / NHẬP EXCEL (.XLSX) BẰNG THƯ VIỆN SHEETJS
  // ============================================================================

  exportExcel(scope = "all", filteredRows = null) {
    if (typeof XLSX === "undefined") {
      throw new Error("Thư viện SheetJS chưa được tải. Vui lòng kiểm tra kết nối mạng!");
    }

    const kb = this.getKB();
    const wb = XLSX.utils.book_new();

    // 1. Sheet TẬP LUẬT SINH
    const rulesRows = (filteredRows || kb.rules || []).map(r => {
      const dis = (kb.diseases || []).find(d => d.id === r.conclusion);
      const premsNames = (r.premises || []).map(pId => {
        const s = (kb.symptoms || []).find(sym => sym.id === pId);
        return s ? s.name : pId;
      }).join("; ");

      return {
        "Mã Luật": r.id,
        "Tên Luật Sinh": r.name || `Luật ${r.id}`,
        "Mã Bệnh Kết Luận": r.conclusion,
        "Tên Bệnh Kết Luận": dis ? dis.name : r.conclusion,
        "Hệ Số Tin Cậy (CF)": Number(r.cf) || 0.8,
        "Danh Sách Mã Triệu Chứng (Cách nhau dấu phẩy)": (r.premises || []).join(", "),
        "Tên Triệu Chứng Tiền Đề": premsNames,
        "Mô Tả Luật": r.description || ""
      };
    });
    const wsRules = XLSX.utils.json_to_sheet(rulesRows);
    wsRules["!cols"] = [
      { wch: 10 }, { wch: 45 }, { wch: 18 }, { wch: 30 },
      { wch: 18 }, { wch: 40 }, { wch: 60 }, { wch: 50 }
    ];
    if (scope === "all" || scope === "rules") {
      XLSX.utils.book_append_sheet(wb, wsRules, "TAP_LUAT");
    }

    // 2. Sheet DANH MỤC TRIỆU CHỨNG
    const symsRows = (filteredRows || kb.symptoms || []).map(s => {
      const grp = (kb.symptomGroups || []).find(g => g.id === s.groupId);
      return {
        "Mã Triệu Chứng": s.id,
        "Tên Triệu Chứng": s.name,
        "Tên Nhóm": grp ? grp.name : "",
        "Câu Hỏi truy vấn khi suy diễn lùi (WHY)": s.question || ""
      };
    });
    const wsSyms = XLSX.utils.json_to_sheet(symsRows);
    wsSyms["!cols"] = [
      { wch: 15 }, { wch: 45 }, { wch: 30 }, { wch: 65 }
    ];
    if (scope === "all" || scope === "symptoms") {
      XLSX.utils.book_append_sheet(wb, wsSyms, "TRIEU_CHUNG");
    }

    // 3. Sheet DANH MỤC BỆNH HỌC
    const disRows = (filteredRows || kb.diseases || []).map(d => ({
      "Mã Bệnh": d.id,
      "Tên Bệnh Học": d.name,
      "Mô Tả": d.description || "",
      "Mức Độ Nguy Hiểm": d.severity || "",
      "Hướng Xử Trí & Phác Đồ": d.treatment || d.recommendation || "",
      "Dấu Hiệu Cảnh Báo Nguy Hiểm": d.warningSigns || "",
      "Nguồn Tham Khảo Y Tế": d.reference || ""
    }));
    const wsDis = XLSX.utils.json_to_sheet(disRows);
    wsDis["!cols"] = [
      { wch: 12 }, { wch: 35 }, { wch: 70 }, { wch: 30 },
      { wch: 70 }, { wch: 70 }, { wch: 45 }
    ];
    if (scope === "all" || scope === "diseases") {
      XLSX.utils.book_append_sheet(wb, wsDis, "DANH_MUC_BENH");
    }

    // 4. Sheet NHÓM TRIỆU CHỨNG
    const grpRows = (filteredRows || kb.symptomGroups || []).map(g => ({
      "Mã Nhóm": g.id,
      "Tên Nhóm Triệu Chứng": g.name,
      "Biểu Tượng FontAwesome": g.icon || "fa-notes-medical",
      "Mô Tả Phân Loại": g.description || ""
    }));
    const wsGrp = XLSX.utils.json_to_sheet(grpRows);
    wsGrp["!cols"] = [{ wch: 12 }, { wch: 35 }, { wch: 25 }, { wch: 50 }];
    if (scope === "all" || scope === "groups") {
      XLSX.utils.book_append_sheet(wb, wsGrp, "NHOM_TRIEU_CHUNG");
    }

    // Tự động tải file Excel
    const scopeNames = { rules: "Tap_Luat", symptoms: "Danh_Muc_Trieu_Chung", diseases: "Danh_Muc_Benh", groups: "Nhom_Trieu_Chung", all: "Toan_Bo_Tri_Thuc" };
    const scopeName = scopeNames[scope] || scopeNames.all;
    const filename = `Co_So_Tri_Thuc_${scopeName}_${new Date().toISOString().slice(0, 10)}.xlsx`;
    XLSX.writeFile(wb, filename);
    return filename;
  }

  downloadExcelTemplate(scope = "all") {
    if (typeof XLSX === "undefined") {
      throw new Error("Thư viện SheetJS chưa được tải!");
    }

    const supportedScopes = ["all", "rules", "symptoms", "diseases", "groups"];
    if (!supportedScopes.includes(scope)) {
      throw new Error(`Không hỗ trợ tải mẫu Excel cho phạm vi [${scope}].`);
    }

    const wb = XLSX.utils.book_new();

    // Mẫu tập luật
    const kb = this.getKB();
    const nextId = (prefix, items) => {
      const numbers = (items || []).map(item => String(item.id).match(new RegExp(`^${prefix}(\\d+)$`, "i"))).filter(Boolean);
      const next = Math.max(0, ...numbers.map(match => Number(match[1]))) + 1;
      const width = Math.max(2, ...numbers.map(match => match[1].length));
      return `${prefix}${String(next).padStart(width, "0")}`;
    };
    const sampleRuleId = nextId("R", kb.rules);
    const sampleSymptomId = nextId("S", kb.symptoms);
    const sampleDiseaseId = nextId("D", kb.diseases);
    const sampleGroupIdNew = nextId("G", kb.symptomGroups);
    const sampleDisease = (kb.diseases || [])[0];
    const samplePremises = [];
    const signature = premises => [...new Set(premises)].sort().join(",");
    // Ví dụ phải dùng mã đang tồn tại và không trùng logic với luật hiện có.
    for (const symptom of (kb.symptoms || [])) {
      samplePremises.push(symptom.id);
      if (!(kb.rules || []).some(rule => rule.conclusion === sampleDisease?.id && signature(rule.premises || []) === signature(samplePremises))) break;
    }
    const sampleRules = [
      {
        "Mã Luật": sampleRuleId,
        "Tên Luật Sinh": "Luật phát hiện ca bệnh mẫu từ Excel",
        "Mã Bệnh Kết Luận": sampleDisease?.id || "",
        "Tên Bệnh Kết Luận": sampleDisease?.name || "",
        "Hệ Số Tin Cậy (CF)": 0.90,
        "Danh Sách Mã Triệu Chứng (Cách nhau dấu phẩy)": samplePremises.join(", "),
        "Mô Tả Luật": "Ví dụ định dạng nhập Excel; hãy thay bằng luật chuyên môn đã được kiểm chứng trước khi sử dụng."
      }
    ];
    const wsRules = XLSX.utils.json_to_sheet(sampleRules);
    wsRules["!cols"] = [
      { wch: 10 }, { wch: 40 }, { wch: 18 }, { wch: 30 },
      { wch: 18 }, { wch: 45 }, { wch: 50 }
    ];
    if (scope === "all" || scope === "rules") {
      XLSX.utils.book_append_sheet(wb, wsRules, "TAP_LUAT");
    }

    // Mẫu triệu chứng
    const sampleGroupId = (this.getKB().symptomGroups || [])[0]?.id || "group_fever";
    const sampleSyms = [
      {
        "Mã Triệu Chứng": sampleSymptomId,
        "Tên Nhóm": (this.getKB().symptomGroups || []).find(group => group.id === sampleGroupId)?.name || sampleGroupId,
        "Tên Triệu Chứng": `Triệu chứng mẫu mới ${sampleSymptomId}`,
        "Câu Hỏi Truy Vấn (WHY)": "Bệnh nhân có biểu hiện triệu chứng mẫu này không?",
        "Mức Độ Cảnh Báo": "Bình thường"
      }
    ];
    const wsSyms = XLSX.utils.json_to_sheet(sampleSyms);
    if (scope === "all" || scope === "symptoms") {
      XLSX.utils.book_append_sheet(wb, wsSyms, "TRIEU_CHUNG");
    }

    const sampleDiseases = [
      {
        "Mã Bệnh": sampleDiseaseId,
        "Tên Bệnh Học": `Tên bệnh mẫu ${sampleDiseaseId}`,
        "Mô Tả": "Mô tả ngắn về bệnh",
        "Mức Độ Nguy Hiểm": "Trung bình",
        "Hướng Xử Trí & Phác Đồ": "Hướng xử trí theo hướng dẫn chuyên môn",
        "Dấu Hiệu Cảnh Báo Nguy Hiểm": "Dấu hiệu cần chuyển khám",
        "Nguồn Tham Khảo Y Tế": "Tên tài liệu hoặc hướng dẫn y tế"
      }
    ];
    const wsDiseases = XLSX.utils.json_to_sheet(sampleDiseases);
    wsDiseases["!cols"] = [
      { wch: 12 }, { wch: 35 }, { wch: 70 }, { wch: 28 }, { wch: 30 },
      { wch: 25 }, { wch: 70 }, { wch: 45 }
    ];
    if (scope === "all" || scope === "diseases") {
      XLSX.utils.book_append_sheet(wb, wsDiseases, "DANH_MUC_BENH");
    }

    const sampleGroups = [
      {
        "Mã Nhóm": sampleGroupIdNew,
        "Tên Nhóm Triệu Chứng": `Nhóm mẫu ${sampleGroupIdNew}`,
        "Biểu Tượng FontAwesome": "fa-notes-medical",
        "Mô Tả Phân Loại": "Mô tả nhóm triệu chứng"
      }
    ];
    if (scope === "all" || scope === "groups") {
      XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(sampleGroups), "NHOM_TRIEU_CHUNG");
    }

    // Mẫu hướng dẫn
    const guideRows = [
      { "Mục": "Quy tắc 1", "Nội dung": "Các sheet được nhận diện: TAP_LUAT, TRIEU_CHUNG, DANH_MUC_BENH, NHOM_TRIEU_CHUNG; giữ lại các cột mẫu để ánh xạ chính xác." },
      { "Mục": "Quy tắc 2", "Nội dung": "Mã và tên là bắt buộc cho mỗi triệu chứng, bệnh và nhóm; mã phải duy nhất trong cùng sheet." },
      { "Mục": "Quy tắc 3", "Nội dung": "Sheet DANH_MUC_BENH hỗ trợ mô tả, mức độ nguy hiểm, hướng xử trí/phác đồ, dấu hiệu cảnh báo và nguồn tham khảo." },
      { "Mục": "Quy tắc 4", "Nội dung": "Với TAP_LUAT, tiền đề là danh sách mã triệu chứng cách nhau bằng dấu phẩy và CF nằm trong khoảng 0.01 đến 1.0." },
      { "Mục": "Quy tắc 5", "Nội dung": "Chỉ nhập bản ghi mới. Mã/tên danh mục trùng trong file hoặc CSDL và luật trùng mã hoặc cùng tiền đề/kết luận sẽ bị báo lỗi. Muốn sửa bản ghi hiện có, dùng chức năng Sửa." }
    ];
    const wsGuide = XLSX.utils.json_to_sheet(guideRows);
    wsGuide["!cols"] = [{ wch: 15 }, { wch: 90 }];
    if (scope === "all") {
      XLSX.utils.book_append_sheet(wb, wsGuide, "HUONG_DAN");
    }

    const filenames = {
      rules: "Mau_Nhap_Tap_Luat.xlsx",
      symptoms: "Mau_Nhap_Danh_Muc_Trieu_Chung.xlsx",
      diseases: "Mau_Nhap_Danh_Muc_Benh_Phac_Do.xlsx",
      groups: "Mau_Nhap_Nhom_Trieu_Chung.xlsx",
      all: "Mau_Nhap_Toan_Bo_Tri_Thuc.xlsx"
    };
    XLSX.writeFile(wb, filenames[scope]);
  }

  normalizeExcelKey(value) {
    return String(value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/gi, "d").toLowerCase().replace(/[^a-z0-9]/g, "");
  }

  // Một bộ đọc dùng chung cho bảng xem trước, kiểm tra và thao tác nạp.
  parseExcelWorkbook(input, { scope = "all", includeRules = true, includeCatalog = true } = {}) {
    if (typeof XLSX === "undefined") throw new Error("Thư viện SheetJS chưa sẵn sàng!");
    const workbook = input && Array.isArray(input.SheetNames) ? input : XLSX.read(input, { type: "array", codepage: 65001 });
    if (!workbook.SheetNames?.length) throw new Error("Tệp Excel không chứa trang tính nào!");
    const normalize = value => this.normalizeExcelKey(value);
    const rules = [], catalog = [];
    const typeFor = value => {
      const key = normalize(value);
      if (key.includes("nhomtrieuchung") || key.includes("symptomgroup")) return "groups";
      if (key.includes("luat") || key.includes("rule")) return "rules";
      if (key.includes("trieuchung") || key.includes("symptom")) return "symptoms";
      if (key.includes("benh") || key.includes("disease")) return "diseases";
      return null;
    };
    for (const sheetName of workbook.SheetNames) {
      if (["huongdan", "instructions"].includes(normalize(sheetName))) continue;
      const rows = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName], { defval: "" });
      const keys = Object.keys(rows[0] || {}).map(normalize);
      // Nhận diện cột trước tên sheet để hỗ trợ Sheet1 và CSV.
      const has = predicate => keys.some(predicate);
      const type = has(key => key.includes("maluat") || key === "ruleid" || key === "premises" || key.includes("tiende")) ? "rules"
        : has(key => key.includes("matrieuchung") || key === "symptomid") ? "symptoms"
        : has(key => key.includes("mabenh") || key === "diseaseid") ? "diseases"
        : typeFor(sheetName) || (workbook.SheetNames.length === 1 && scope !== "all" ? scope : null)
        || (has(key => key.includes("manhom") || key === "groupid") ? "groups" : null);
      if (!type || (scope !== "all" && type !== scope)) continue;
      if ((type === "rules" && !includeRules) || (type !== "rules" && !includeCatalog)) continue;
      rows.forEach((row, index) => {
        const entries = Object.entries(row).map(([key, value]) => [normalize(key), String(value ?? "").trim()]);
        if (entries.every(([, value]) => !value)) return;
        const find = predicate => (entries.find(([key, value]) => value && predicate(key)) || ["", ""])[1];
        const rowNumber = (row.__rowNum__ ?? index + 1) + 1;
        const common = { rowNumber, sheetName, status: "PENDING", errors: [] };
        if (type === "rules") {
          const id = find(key => key.includes("maluat") || ["id", "ma", "ruleid", "sttluat"].includes(key));
          const rawCF = find(key => key.includes("cf") || key.includes("tincay") || key.includes("heso") || key.includes("certainty"));
          const parsed = Number(rawCF.replace("%", "").replace(",", ".").trim());
          const cf = !rawCF ? null : rawCF.includes("%") || (parsed > 1 && parsed <= 100) ? parsed / 100 : parsed;
          const premises = find(key => key.includes("matrieuchung") || key.includes("danhsach") || (key.includes("tiende") && !key.includes("ten")) || key.includes("premises") || key === "if")
            .split(/[,;\n\r\s]+/).map(value => value.trim().toUpperCase()).filter(Boolean);
          rules.push({ ...common, stt: rules.length + 1, id,
            name: find(key => key.includes("tenluat") || ["name", "rulename"].includes(key)) || `Luật ${id || rowNumber}`,
            conclusion: find(key => key.includes("mabenh") || ["conclusion", "ketluan", "then"].includes(key) || (key.includes("ketluan") && !key.includes("ten"))),
            rawCF, cf, premises,
            description: find(key => key.includes("mota") || key.includes("description") || key.includes("ghichu") || key.includes("note"))
          });
          return;
        }
        const typeName = { groups: "group", symptoms: "symptom", diseases: "disease" }[type];
        const idKey = { groups: "manhom", symptoms: "matrieuchung", diseases: "mabenh" }[type];
        const nameKey = { groups: "tennhom", symptoms: "tentrieuchung", diseases: "tenbenh" }[type];
        const id = find(key => key.includes(idKey) || ["id", "ma", `${typeName}id`].includes(key));
        const name = find(key => key.includes(nameKey) || ["name", `${typeName}name`].includes(key));
        let fields;
        if (type === "symptoms") fields = {
          groupId: find(key => key.includes("manhom") || key === "groupid"),
          groupName: find(key => key.includes("tennhom") || key === "groupname"),
          question: find(key => key.includes("cauhoi") || key.includes("question") || key.includes("why")),
          severity: find(key => key.includes("canhbao") || key.includes("mucdo") || key === "severity")
        };
        else if (type === "diseases") fields = {
          description: find(key => key.includes("mota") || key === "description"),
          severity: find(key => key.includes("nguyhiem") || key === "severity"),
          treatment: find(key => key.includes("xutri") || key.includes("treatment") || key.includes("phacdo") || key.includes("recommendation")),
          warningSigns: find(key => key.includes("canhbao") || key.includes("warning")),
          reference: find(key => key.includes("nguon") || key.includes("reference"))
        };
        else fields = {
          icon: find(key => key.includes("bieutuong") || key === "icon"),
          description: find(key => key.includes("mota") || key === "description")
        };
        catalog.push({ ...common, type: typeName,
          typeLabel: { groups: "Nhóm triệu chứng", symptoms: "Triệu chứng", diseases: "Bệnh/phác đồ" }[type],
          id, name, fields
        });
      });
    }
    if (!rules.length && !catalog.length) throw new Error("Không tìm thấy dữ liệu phù hợp. Hãy chọn đúng danh mục và giữ các cột của tệp mẫu.");
    return { workbook, rules, catalog };
  }

  validateExcelRows({ rules = [], catalog = [] }) {
    const kb = this.getKB();
    const idKey = value => String(value ?? "").trim().toUpperCase();
    const nameKey = value => String(value ?? "").normalize("NFC").trim().replace(/\s+/g, " ").toLocaleLowerCase("vi");
    const collection = { group: "symptomGroups", symptom: "symptoms", disease: "diseases" };
    const seenIds = new Map(), seenNames = new Map();
    for (const row of catalog) {
      const errors = [];
      row.id = String(row.id || "").trim();
      row.name = String(row.name || "").trim();
      const id = idKey(row.id), name = nameKey(row.name);
      const existing = kb[collection[row.type]] || [];
      const idSig = `${row.type}:${id}`, nameSig = `${row.type}:${name}`;
      if (!id) errors.push("Mã không được để trống");
      else if (!/^[A-Z0-9_-]+$/.test(id)) errors.push(`Mã [${row.id}] không đúng định dạng (chỉ gồm chữ, số, _ hoặc -)`);
      if (!name) errors.push("Tên không được để trống");
      if (id) {
        if (seenIds.has(idSig)) errors.push(`Trùng mã [${row.id}] với ${seenIds.get(idSig)} trong file`);
        if (existing.some(item => idKey(item.id) === id)) errors.push(`Trùng mã [${row.id}] đã có trong CSDL`);
        seenIds.set(idSig, `${row.sheetName}, dòng ${row.rowNumber}`);
      }
      if (name) {
        if (seenNames.has(nameSig)) errors.push(`Trùng tên [${row.name}] với ${seenNames.get(nameSig)} trong file`);
        const duplicate = existing.find(item => nameKey(item.name) === name);
        if (duplicate) errors.push(`Trùng tên [${row.name}] với [${duplicate.id}] đã có trong CSDL`);
        seenNames.set(nameSig, `${row.sheetName}, dòng ${row.rowNumber}`);
      }
      row.errors = errors;
    }
    const groups = [...(kb.symptomGroups || []), ...catalog.filter(row => row.type === "group" && !row.errors.length)];
    for (const row of catalog.filter(row => row.type === "symptom")) {
      const { groupId = "", groupName = "" } = row.fields;
      const group = groupId
        ? groups.find(item => idKey(item.id) === idKey(groupId) || this.normalizeExcelKey(item.name) === this.normalizeExcelKey(groupId))
        : groupName ? groups.find(item => this.normalizeExcelKey(item.name) === this.normalizeExcelKey(groupName)) : groups[0];
      if (!group) row.errors.push(`Nhóm triệu chứng [${groupId || groupName || "chưa chọn"}] không tồn tại`);
      else row.resolvedGroupId = group.id;
    }
    catalog.forEach(row => { row.status = row.errors.length ? "INVALID" : "VALID"; });
    const symptoms = [...(kb.symptoms || []), ...catalog.filter(row => row.type === "symptom" && row.status === "VALID")];
    const diseases = [...(kb.diseases || []), ...catalog.filter(row => row.type === "disease" && row.status === "VALID")];
    const logicKey = rule => `${[...new Set((rule.premises || []).map(idKey))].sort().join(",")}->${idKey(rule.conclusion)}`;
    const ruleIds = new Map((kb.rules || []).map(rule => [idKey(rule.id), rule]));
    const ruleLogic = new Map((kb.rules || []).map(rule => [logicKey(rule), rule]));
    const seenRuleIds = new Map(), seenLogic = new Map();
    for (const row of rules) {
      const errors = [];
      row.id = String(row.id || "").trim();
      const id = idKey(row.id);
      if (!id) errors.push("Mã luật không được để trống");
      else if (!/^[A-Z0-9_-]+$/.test(id)) errors.push(`Mã luật [${row.id}] không đúng định dạng`);
      if (id) {
        if (seenRuleIds.has(id)) errors.push(`Trùng mã luật [${row.id}] với dòng STT ${seenRuleIds.get(id)} trong file`);
        if (ruleIds.has(id)) errors.push(`Trùng mã luật [${row.id}] đã có trong CSDL`);
        seenRuleIds.set(id, row.stt);
      }
      const disease = diseases.find(item => idKey(item.id) === idKey(row.conclusion) || this.normalizeExcelKey(item.name) === this.normalizeExcelKey(row.conclusion));
      if (!row.conclusion) errors.push("Mã bệnh kết luận không được để trống");
      else if (!disease) errors.push(`Mã bệnh [${row.conclusion}] không tồn tại trong danh mục bệnh`);
      else row.conclusion = disease.id;
      if (row.cf === null || !row.rawCF) errors.push("Hệ số CF không được để trống");
      else if (!Number.isFinite(row.cf) || row.cf < 0.01 || row.cf > 1) errors.push(`Hệ số CF [${row.rawCF}] không hợp lệ (yêu cầu từ 0.01 đến 1.0)`);
      if (!row.premises.length) errors.push("Phải có ít nhất 1 triệu chứng tiền đề");
      const unknown = row.premises.filter(value => !symptoms.some(item => idKey(item.id) === idKey(value)));
      if (unknown.length) errors.push(`Mã triệu chứng [${unknown.join(", ")}] không tồn tại trong danh mục`);
      else row.premises = [...new Set(row.premises.map(value => symptoms.find(item => idKey(item.id) === idKey(value)).id))];
      if (row.premises.length && !unknown.length && disease) {
        const signature = logicKey(row);
        if (seenLogic.has(signature)) errors.push(`Trùng lặp tiền đề & kết luận với dòng STT ${seenLogic.get(signature)} trong file`);
        if (ruleLogic.has(signature)) errors.push(`Trùng lặp tiền đề & kết luận với luật [${ruleLogic.get(signature).id}] đã có trong CSDL`);
        seenLogic.set(signature, row.stt);
      }
      row.errors = errors;
      row.errorMessage = errors.join("; ");
      row.status = errors.length ? "INVALID" : "VALID";
    }
    return [...rules, ...catalog].every(row => row.status === "VALID");
  }

  async importExcel(input, options = {}) {
    const parsed = this.parseExcelWorkbook(input, options);
    if (!this.validateExcelRows(parsed)) {
      const invalid = [...parsed.rules, ...parsed.catalog].filter(row => row.status === "INVALID");
      throw new Error(invalid.map(row => `${row.sheetName}, dòng ${row.rowNumber}: ${row.errors.join("; ")}`).join("\n"));
    }
    const previousKB = this.kb;
    const nextKB = JSON.parse(JSON.stringify(previousKB));
    const imported = { importedRules: 0, importedSyms: 0, importedDiseases: 0, importedGroups: 0 };
    for (const row of parsed.catalog) {
      const item = { id: row.id, name: row.name, ...row.fields };
      if (row.type === "group") {
        item.icon ||= "fa-solid fa-notes-medical";
        (nextKB.symptomGroups ||= []).push(item);
        imported.importedGroups++;
      } else if (row.type === "symptom") {
        item.groupId = row.resolvedGroupId;
        delete item.groupName;
        item.question ||= `Bệnh nhân có bị ${row.name} không?`;
        item.severity ||= "Bình thường";
        (nextKB.symptoms ||= []).push(item);
        imported.importedSyms++;
      } else {
        item.recommendation = item.treatment;
        item.severity ||= "Trung bình";
        (nextKB.diseases ||= []).push(item);
        imported.importedDiseases++;
      }
    }
    for (const row of parsed.rules) {
      (nextKB.rules ||= []).push({ id: row.id, name: row.name, conclusion: row.conclusion,
        cf: row.cf, premises: row.premises, description: row.description });
      imported.importedRules++;
    }
    this.kb = nextKB;
    try {
      if (!await this.saveToStorage()) throw new Error("Không thể lưu dữ liệu nhập vào CSDL.");
      return imported;
    } catch (error) {
      this.kb = previousKB;
      throw error;
    }
  }
}

if (typeof window !== "undefined") {
  window.KnowledgeBaseManager = KnowledgeBaseManager;
}
