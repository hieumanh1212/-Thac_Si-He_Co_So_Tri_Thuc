/**
 * THUẬT TOÁN ĐỒ THỊ FPG & RPG CHO CƠ SỞ TRI THỨC Y TẾ (MED-EXPERT)
 * Chuẩn hóa lý thuyết theo tài liệu bài giảng: "Mô tơ suy diễn" - TS. Nguyễn Quốc Tuấn (Bm. Mạng & Các HTTT)
 * Áp dụng 100% vào bài toán Chẩn đoán Bệnh truyền nhiễm & Sốt cấp tính lâm sàng
 * 
 * 1. FPG (Facts Precedence Graph - Đồ thị liên hệ trước sự kiện)
 *    - Đỉnh: Các sự kiện y tế gồm Triệu chứng lâm sàng (S), Hội chứng trung gian (I), Bệnh kết luận (D)
 *    - Cung: f -> f' khi có luật y tế R chứa f ở vế trái và kết luận f' (mang nhãn luật R)
 *    - GT: Tập các triệu chứng bệnh nhân đang mắc phải (từ ca bệnh)
 *    - KL: Bệnh mục tiêu cần chẩn đoán
 *    - Hàm lượng giá suy diễn tiến: h^(R: left -> q) = KC_FPG(q, KL) -> min
 * 
 * 2. RPG (Rules Precedence Graph - Đồ thị liên hệ trước giữa các luật)
 *    - Đỉnh: Các luật chẩn đoán y tế R in R
 *    - Cung: R_i -> R_j khi kết luận của R_i (hội chứng trung gian) nằm trong tiền đề của R_j
 *    - Nhãn cung: mang tên hội chứng trung gian cầu nối
 *    - R_GT = { R: left -> q | left ⊆ GT } (Tập luật y tế thỏa mãn ngay từ triệu chứng ban đầu)
 *    - R_KL = { R: left -> q | q ⊆ KL } (Tập luật y tế dẫn tới bệnh kết luận mục tiêu)
 *    - Hàm lượng giá: h^(R: left -> q) = KC_RPG(R, R_KL) -> min
 */

// ============================================================================
// HỆ THỐNG DỮ LIỆU ĐỒ THỊ ĐỘNG (DYNAMIC KNOWLEDGE BASE RESOLUTION)
// Tuyệt đối không fix cứng dữ liệu đồ thị hoặc các ca bệnh kiểm thử mẫu.
// Đồ thị bắt buộc nhận dữ liệu sau khi đã trải qua suy diễn tại Chẩn Đoán.
// ============================================================================

/**
 * Lấy Cơ sở tri thức đang hoạt động từ KnowledgeBaseManager hoặc DEFAULT_KNOWLEDGE_BASE
 */
function getActiveKnowledgeBase(customKB = null) {
  if (customKB && customKB.rules && customKB.rules.length > 0) return customKB;
  if (typeof window !== "undefined") {
    if (window.knowledgeBaseManager) {
      if (typeof window.knowledgeBaseManager.getKB === "function") {
        const active = window.knowledgeBaseManager.getKB();
        if (active && active.rules && active.rules.length > 0) return active;
      }
      if (typeof window.knowledgeBaseManager.getKnowledgeBase === "function") {
        const active = window.knowledgeBaseManager.getKnowledgeBase();
        if (active && active.rules && active.rules.length > 0) return active;
      }
    }
    if (window.DEFAULT_KNOWLEDGE_BASE) {
      return window.DEFAULT_KNOWLEDGE_BASE;
    }
  }
  if (typeof DEFAULT_KNOWLEDGE_BASE !== "undefined") {
    return DEFAULT_KNOWLEDGE_BASE;
  }
  return { symptoms: [], diseases: [], rules: [] };
}

/**
 * Xây dựng bản đồ các sự kiện y tế động (Triệu chứng, Hội chứng trung gian, Bệnh lý)
 */
function buildDynamicFactsMap(kb = null) {
  const activeKB = getActiveKnowledgeBase(kb);
  const facts = {};

  // 1. Danh mục triệu chứng & hội chứng trung gian từ activeKB.symptoms
  (activeKB.symptoms || []).forEach(s => {
    const isInter = Boolean(s.isIntermediate) || s.id.startsWith("I") || s.id.startsWith("HC") || s.groupId === "group_syndrome";
    facts[s.id] = {
      id: s.id,
      name: s.name,
      type: isInter ? "INTERMEDIATE" : "SYMPTOM",
      color: s.color || null,
      description: s.description || s.question || ""
    };
  });

  // 2. Danh mục bệnh kết luận từ activeKB.diseases
  (activeKB.diseases || []).forEach(d => {
    facts[d.id] = {
      id: d.id,
      name: d.name,
      type: "DISEASE",
      color: d.color || "#ef4444",
      description: d.description || ""
    };
  });

  // 3. Quét tập luật activeKB.rules để bổ sung các sự kiện trung gian hoặc mã chưa khai báo
  (activeKB.rules || []).forEach(r => {
    (r.premises || []).forEach(p => {
      if (!facts[p]) {
        const isInter = p.startsWith("I") || p.startsWith("HC");
        const isDis = p.startsWith("D");
        facts[p] = {
          id: p,
          name: p,
          type: isDis ? "DISEASE" : (isInter ? "INTERMEDIATE" : "SYMPTOM")
        };
      }
    });
    if (r.conclusion && !facts[r.conclusion]) {
      const isDis = r.conclusion.startsWith("D");
      facts[r.conclusion] = {
        id: r.conclusion,
        name: r.conclusion,
        type: isDis ? "DISEASE" : "INTERMEDIATE",
        color: isDis ? "#ef4444" : null
      };
    }
  });

  return facts;
}

/**
 * Đối tượng trung gian cung cấp dữ liệu đồ thị động
 * Không lưu dữ liệu fix cứng hay ca bệnh test mẫu
 */
const MEDICAL_KB_GRAPH_DATA = {
  get facts() {
    return buildDynamicFactsMap();
  },
  get rules() {
    return getActiveKnowledgeBase().rules || [];
  },
  cases: [] // Hoàn toàn không fix cứng ca bệnh kiểm thử mẫu
};

/**
 * LỚP GIẢI THUẬT ĐỒ THỊ FPG VÀ RPG Y TẾ
 */
class MedicalGraphAlgorithms {
  /**
   * Lấy tập luật y tế lâm sàng tương ứng (từ ca bệnh hoặc từ KB động)
   */
  static getRulesForCase(selectedCase, customKB = null) {
    if (selectedCase && selectedCase.rules && selectedCase.rules.length > 0) {
      return selectedCase.rules;
    }
    return getActiveKnowledgeBase(customKB).rules || [];
  }

  /**
   * Xây dựng Đồ thị liên hệ trước sự kiện FPG (Slide 18 & 19 TS. Nguyễn Quốc Tuấn)
   * - Đỉnh: Các sự kiện gồm Giả thiết (GT), Trung gian, Kết luận (KL)
   * - Cung: p -> q mang nhãn luật r
   */
  static buildMedicalFPG(selectedCase, customKB = null) {
    if (!selectedCase) {
      return { nodes: [], edges: [], gtSet: new Set(), klSet: new Set(), rules: [] };
    }
    const kbFacts = buildDynamicFactsMap(customKB);
    const rules = this.getRulesForCase(selectedCase, customKB);
    const gtSet = new Set(selectedCase.gt || []);
    const klSet = new Set(selectedCase.kl || []);

    const nodes = [];
    const edges = [];
    const nodeIds = new Set();

    // 1. Thu thập các sự kiện liên quan
    rules.forEach(r => {
      (r.premises || []).forEach(p => nodeIds.add(p));
      if (r.conclusion) nodeIds.add(r.conclusion);
    });
    // Bổ sung các triệu chứng và kết luận của ca bệnh thực tế nếu chưa có trong tập luật
    (selectedCase.gt || []).forEach(p => nodeIds.add(p));
    (selectedCase.kl || []).forEach(k => nodeIds.add(k));

    // 2. Tạo đỉnh
    nodeIds.forEach(id => {
      let factMeta = kbFacts[id];
      if (!factMeta) {
        const isInter = id.startsWith("I") || id.startsWith("HC");
        const isDis = id.startsWith("D");
        factMeta = { id, name: id, type: isDis ? "DISEASE" : (isInter ? "INTERMEDIATE" : "SYMPTOM") };
      }
      nodes.push({
        id,
        label: id,
        name: factMeta.name,
        type: factMeta.type,
        color: factMeta.color || null,
        isGT: gtSet.has(id),
        isKL: klSet.has(id)
      });
    });

    // 3. Tạo cung có hướng kèm nhãn mã luật: p -> q mang nhãn r
    rules.forEach(r => {
      (r.premises || []).forEach(p => {
        edges.push({
          from: p,
          to: r.conclusion,
          ruleId: r.id,
          label: r.id
        });
      });
    });

    return { nodes, edges, gtSet, klSet, rules };
  }

  /**
   * Tính khoảng cách ngắn nhất trên FPG y tế: KC_FPG(q, KL)
   * Tìm đường đi ngắn nhất (số bước) từ sự kiện q tới bất kỳ bệnh mục tiêu nào trong KL
   */
  static calculateFPGDistanceToKL(q, klSet, fpgEdges) {
    if (klSet.has(q)) return 0;

    const adj = new Map();
    fpgEdges.forEach(e => {
      if (!adj.has(e.from)) adj.set(e.from, []);
      adj.get(e.from).push(e.to);
    });

    const queue = [[q, 0]];
    const visited = new Set([q]);

    while (queue.length > 0) {
      const [current, dist] = queue.shift();
      if (klSet.has(current)) {
        return dist;
      }
      const neighbors = adj.get(current) || [];
      for (const nxt of neighbors) {
        if (!visited.has(nxt)) {
          visited.add(nxt);
          queue.push([nxt, dist + 1]);
        }
      }
    }
    return Infinity;
  }

  /**
   * Tính khoảng cách trên FPG từ tập giả thiết GT tới sự kiện f: d(f, GT) (Slide 28)
   * d(f, GT) = 0 nếu f ∈ GT; = độ dài đường đi ngắn nhất từ GT tới f nếu tồn tại; = ∞ nếu không.
   */
  static calculateFPGDistanceFromGT(targetFactId, gtSet, fpgEdges) {
    if (!gtSet || gtSet.size === 0) return Infinity;
    if (gtSet.has(targetFactId)) return 0;

    const adj = new Map();
    (fpgEdges || []).forEach(e => {
      if (!adj.has(e.from)) adj.set(e.from, []);
      adj.get(e.from).push(e.to);
    });

    const queue = [];
    const visited = new Set();
    gtSet.forEach(gtId => {
      queue.push([gtId, 0]);
      visited.add(gtId);
    });

    while (queue.length > 0) {
      const [current, dist] = queue.shift();
      if (current === targetFactId) {
        return dist;
      }
      const neighbors = adj.get(current) || [];
      for (const nxt of neighbors) {
        if (!visited.has(nxt)) {
          visited.add(nxt);
          queue.push([nxt, dist + 1]);
        }
      }
    }
    return Infinity;
  }

  /**
   * Hàm lượng giá Suy diễn Lùi trên FPG (Slide 28):
   * h(r, GT) = max_{f ∈ left} d(f, GT) -> min
   */
  static calculateFPGBackwardHeuristic(rule, gtSet, fpgEdges) {
    const premises = rule.premises || [];
    if (premises.length === 0) return { kc: Infinity, premiseDistances: [] };

    const premiseDistances = premises.map(pId => ({
      id: pId,
      dist: this.calculateFPGDistanceFromGT(pId, gtSet, fpgEdges)
    }));

    const maxDist = Math.max(...premiseDistances.map(item => item.dist));
    return {
      kc: maxDist,
      premiseDistances
    };
  }

  /**
   * Lọc tập luật liên quan (hữu ích):
   * - Chuỗi suy diễn ngược dẫn tới tập mục tiêu KL
   * - Chuỗi luật khả dĩ kích hoạt trực tiếp từ bao đóng tập giả thiết GT (giữ ổn định đồ thị qua mọi chu kỳ)
   * - Tập extraRuleIds (các luật trong VET, THOA...)
   */
  static getRelevantRuleIds(rules, klSet, extraRuleIds = new Set(), gtSet = new Set()) {
    const relevant = new Set(extraRuleIds || []);
    if (!rules || rules.length === 0) return relevant;

    // 1. Truy ngược từ KL qua các sự kiện trung gian
    const usefulFacts = new Set(klSet || []);
    let changed = true;
    while (changed) {
      changed = false;
      for (const r of rules) {
        if (usefulFacts.has(r.conclusion)) {
          if (!relevant.has(r.id)) {
            relevant.add(r.id);
            changed = true;
          }
          (r.premises || []).forEach(p => {
            if (!usefulFacts.has(p) && rules.some(other => other.conclusion === p)) {
              usefulFacts.add(p);
              changed = true;
            }
          });
        }
      }
    }

    // 2. Bao đóng xuôi từ GT để không làm ẩn các nhánh khởi phát từ GT (R_GT / nhánh rẽ)
    if (gtSet && gtSet.size > 0) {
      const closureTG = new Set(gtSet);
      let fwdChanged = true;
      while (fwdChanged) {
        fwdChanged = false;
        for (const r of rules) {
          const prems = r.premises || [];
          if (prems.length > 0 && prems.every(p => closureTG.has(p))) {
            if (!relevant.has(r.id)) {
              relevant.add(r.id);
            }
            if (r.conclusion && !closureTG.has(r.conclusion)) {
              closureTG.add(r.conclusion);
              fwdChanged = true;
            }
          }
        }
      }
    }

    return relevant;
  }

  /**
   * Xây dựng Đồ thị liên hệ trước giữa các luật RPG y tế
   * - Đỉnh: Mỗi luật chẩn đoán y tế R_i
   * - Cung: R_i -> R_j khi kết luận của R_i (hội chứng I) nằm trong vế trái của R_j
   * - R_GT: Các luật thỏa mãn ngay từ triệu chứng ban đầu (left ⊆ GT)
   * - R_KL: Các luật suy ra bệnh kết luận mục tiêu (q ⊆ KL)
   */
  static buildMedicalRPG(selectedCase, customKB = null) {
    if (!selectedCase) {
      return { nodes: [], edges: [], rGtIds: new Set(), rKlIds: new Set(), rules: [], selectedCase: null };
    }
    const kbFacts = buildDynamicFactsMap(customKB);
    const rules = this.getRulesForCase(selectedCase, customKB);
    const gtSet = new Set(selectedCase.gt || []);
    const klSet = new Set(selectedCase.kl || []);

    const nodes = [];
    const edges = [];
    const rGtIds = new Set();
    const rKlIds = new Set();

    rules.forEach(r => {
      const prems = r.premises || [];
      const isR_GT = prems.length > 0 && prems.every(p => gtSet.has(p));
      const isR_KL = klSet.has(r.conclusion);

      if (isR_GT) rGtIds.add(r.id);
      if (isR_KL) rKlIds.add(r.id);

      nodes.push({
        id: r.id,
        label: r.id,
        name: r.name,
        description: r.description,
        ruleData: r,
        premises: r.premises,
        conclusion: r.conclusion,
        isR_GT,
        isR_KL
      });
    });

    // Tạo các cung giữa các luật: R_i -> R_j (Slide 22 TS. Nguyễn Quốc Tuấn)
    // ri -> rj khi kết luận của ri là tiền đề của rj
    for (let i = 0; i < rules.length; i++) {
      for (let j = 0; j < rules.length; j++) {
        if (i === j) continue;
        const ri = rules[i];
        const rj = rules[j];
        if ((rj.premises || []).includes(ri.conclusion)) {
          edges.push({
            from: ri.id,
            to: rj.id,
            connectorFact: ri.conclusion,
            connectorName: (kbFacts[ri.conclusion] || {}).name || ri.conclusion,
            label: ri.conclusion
          });
        }
      }
    }

    return { nodes, edges, rGtIds, rKlIds, rules, selectedCase };
  }

  /**
   * Tính khoảng cách trên RPG y tế: KC(R, R_KL)
   * Khoảng cách ngắn nhất từ luật R tới tập luật dẫn đến chẩn đoán bệnh kết luận
   */
  static calculateRPGDistanceToR_KL(ruleId, rKlIds, rpgEdges) {
    if (rKlIds.has(ruleId)) return 0;

    const adj = new Map();
    rpgEdges.forEach(e => {
      if (!adj.has(e.from)) adj.set(e.from, []);
      adj.get(e.from).push(e.to);
    });

    const queue = [[ruleId, 0]];
    const visited = new Set([ruleId]);

    while (queue.length > 0) {
      const [current, dist] = queue.shift();
      if (rKlIds.has(current)) {
        return dist;
      }
      const neighbors = adj.get(current) || [];
      for (const nxt of neighbors) {
        if (!visited.has(nxt)) {
          visited.add(nxt);
          queue.push([nxt, dist + 1]);
        }
      }
    }

    return Infinity;
  }

  /**
   * Tính khoảng cách từ tập luật R_GT tới luật R trên RPG: KC_RPG(R_GT, R)
   * Dùng cho hàm lượng giá Suy diễn Lùi trên RPG.
   */
  static calculateRPGDistanceFromR_GT(ruleId, rGtIds, rpgEdges) {
    if (!rGtIds || rGtIds.size === 0) return Infinity;
    if (rGtIds.has(ruleId)) return 0;

    const adj = new Map();
    (rpgEdges || []).forEach(e => {
      if (!adj.has(e.from)) adj.set(e.from, []);
      adj.get(e.from).push(e.to);
    });

    const queue = [];
    const visited = new Set();
    rGtIds.forEach(id => {
      queue.push([id, 0]);
      visited.add(id);
    });

    while (queue.length > 0) {
      const [current, dist] = queue.shift();
      if (current === ruleId) {
        return dist;
      }
      const neighbors = adj.get(current) || [];
      for (const nxt of neighbors) {
        if (!visited.has(nxt)) {
          visited.add(nxt);
          queue.push([nxt, dist + 1]);
        }
      }
    }
    return Infinity;
  }

  /**
   * CHỌN HƯỚNG SUY DIỄN THEO ĐỘ PHÂN NHÁNH (Slide 14 & 15 - TS. Nguyễn Quốc Tuấn)
   * - Phân chia tập luật R theo các vế trái tối đại {F_1, ..., F_k}, R_j = LOC(R, F_j)
   * - Độ phân nhánh TIẾN: b_t = max #R_j,  b_t_tb = (sum #R_j) / k
   * - Độ phân nhánh LÙI : b_l = max_{f in PHAI} #{r: left -> f},  b_l_tb = (sum #{r: left -> f}) / #PHAI
   * - 5 Nguyên tắc heuristic (Slide 15):
   *     Ntắc 1: b_t < b_l => TIẾN
   *     Ntắc 2: b_t > b_l => LÙI
   *     Ntắc 3: b_t = b_l && #GT < #KL => TIẾN
   *     Ntắc 4: b_t = b_l && #GT > #KL => LÙI
   *     Ntắc 5: b_t = b_l && #GT = #KL => TÙY CHỌN
   */
  static analyzeInferenceDirection(rules, gtInput = [], klInput = []) {
    const ruleList = (rules || []).map(r => {
      if (!r) return null;
      const premises = Array.isArray(r.premises) ? r.premises : (Array.isArray(r.left) ? r.left : []);
      const conclusion = r.conclusion || r.right || "";
      return premises.length > 0 && conclusion ? { premises, conclusion } : null;
    }).filter(Boolean);
    const gtCount = gtInput instanceof Set ? gtInput.size : (Array.isArray(gtInput) ? new Set(gtInput).size : Object.keys(gtInput || {}).length);
    const klCount = klInput instanceof Set ? klInput.size : (Array.isArray(klInput) ? new Set(klInput).size : (klInput ? 1 : 0));

    if (ruleList.length === 0) {
      return { bt: 0, btAvg: 0, bl: 0, blAvg: 0, gtCount, klCount, direction: "TÙY CHỌN", ruleCode: "Ntắc 5", reason: "Chưa có tập luật." };
    }

    // Tìm các tập tiền đề tối đại {F_j} (Slide 14)
    const uniquePremSets = [];
    const seenKeys = new Set();
    ruleList.forEach(r => {
      const sorted = Array.from(new Set(r.premises)).sort();
      const key = sorted.join("|");
      if (!seenKeys.has(key)) {
        seenKeys.add(key);
        uniquePremSets.push(new Set(sorted));
      }
    });

    const maximalSets = uniquePremSets.filter((setA, idxA) =>
      !uniquePremSets.some((setB, idxB) => {
        if (idxA === idxB || setB.size <= setA.size) return false;
        for (const item of setA) {
          if (!setB.has(item)) return false;
        }
        return true;
      })
    );

    const groupSizes = maximalSets.map(F_j =>
      ruleList.filter(r => (r.premises || []).every(p => F_j.has(p))).length
    );
    const k = groupSizes.length || 1;
    const bt = Math.max(...groupSizes);
    const btAvg = Number((groupSizes.reduce((s, x) => s + x, 0) / k).toFixed(2));

    // Nhóm theo kết luận vế phải f in PHAI (Slide 15)
    const byConclusion = new Map();
    ruleList.forEach(r => {
      byConclusion.set(r.conclusion, (byConclusion.get(r.conclusion) || 0) + 1);
    });
    const backSizes = Array.from(byConclusion.values());
    const bl = Math.max(...backSizes);
    const blAvg = Number((backSizes.reduce((s, x) => s + x, 0) / (backSizes.length || 1)).toFixed(2));

    let direction = "TÙY CHỌN";
    let ruleCode = "Ntắc 5";
    let reason = "b_t = b_l và #GT = #KL → Có thể chọn TIẾN hoặc LÙI";

    if (bt < bl) {
      direction = "TIẾN";
      ruleCode = "Ntắc 1";
      reason = `b_t (${bt}) < b_l (${bl}) → Ưu tiên Suy diễn TIẾN`;
    } else if (bt > bl) {
      direction = "LÙI";
      ruleCode = "Ntắc 2";
      reason = `b_t (${bt}) > b_l (${bl}) → Ưu tiên Suy diễn LÙI`;
    } else if (gtCount < klCount) {
      direction = "TIẾN";
      ruleCode = "Ntắc 3";
      reason = `b_t = b_l (${bt}) và #GT (${gtCount}) < #KL (${klCount}) → Chọn TIẾN`;
    } else if (gtCount > klCount) {
      direction = "LÙI";
      ruleCode = "Ntắc 4";
      reason = `b_t = b_l (${bt}) và #GT (${gtCount}) > #KL (${klCount}) → Chọn LÙI`;
    }

    return { bt, btAvg, bl, blAvg, k, phaiCount: backSizes.length, gtCount, klCount, direction, ruleCode, reason };
  }

  /**
   * KẾ THỪA SUY DIỄN TIẾN & LÙI CHO ĐỒ THỊ FPG VÀ RPG
   */
  static simulateForwardChainingWithFPG(selectedCase, customKB = null, options = {}) {
    const engine = new FPGForwardChainingEngine(selectedCase, { kb: getActiveKnowledgeBase(customKB), ...options });
    return engine.simulate(selectedCase, options);
  }

  static simulateForwardChainingWithRPG(selectedCase, customKB = null, options = {}) {
    const engine = new RPGForwardChainingEngine(selectedCase, { kb: getActiveKnowledgeBase(customKB), ...options });
    return engine.simulate(selectedCase, options);
  }

  static simulateBackwardChainingWithFPG(selectedCase, customKB = null, options = {}) {
    const engine = new FPGBackwardChainingEngine(selectedCase, { kb: getActiveKnowledgeBase(customKB), ...options });
    return engine.simulate(selectedCase, options);
  }

  static simulateBackwardChainingWithRPG(selectedCase, customKB = null, options = {}) {
    const engine = new RPGBackwardChainingEngine(selectedCase, { kb: getActiveKnowledgeBase(customKB), ...options });
    return engine.simulate(selectedCase, options);
  }

  /**
   * Tái hiện đúng chuỗi luật & chu kỳ thực tế đã thực thi từ phân hệ Chẩn đoán
   * (Hỗ trợ cả ForwardChainingEngine MYCIN CF theo từng cycle lẫn BackwardChainingEngine WHY/CF)
   * Giúp đồng nhất 100% kết quả, từng chu kỳ và vết luật từ Chẩn đoán lên đồ thị RPG/FPG.
   */
  static simulateDiagnosisReplay(selectedCase, graphType = "rpg", customKB = null) {
    if (!selectedCase) return { success: false, steps: [], finalVET: [], finalTG: [], isGoalReached: false };
    const kb = getActiveKnowledgeBase(customKB);
    const rules = this.getRulesForCase(selectedCase, kb);
    const ruleMap = new Map(rules.map(r => [r.id, r]));
    const gtSet = new Set(selectedCase.gt || []);
    const klSet = new Set(selectedCase.kl || []);

    const fpgData = graphType === "fpg" ? this.buildMedicalFPG(selectedCase, kb) : null;
    const rpgData = graphType === "rpg" ? this.buildMedicalRPG(selectedCase, kb) : null;

    const evalRule = (r, extra = {}) => {
      const kc = graphType === "fpg"
        ? this.calculateFPGDistanceToKL(r.conclusion, klSet, fpgData.edges)
        : this.calculateRPGDistanceToR_KL(r.id, rpgData.rKlIds, rpgData.edges);
      return {
        rule: r,
        ruleId: r.id,
        ruleName: r.name,
        conclusion: r.conclusion,
        kc,
        ...extra
      };
    };

    const loc = (t, rList) => rList.filter(r => (r.premises || []).length > 0 && (r.premises || []).every(p => t.has(p)));

    // --- NHÁNH 1: TÁI HIỆN SUY DIỄN LÙI TỪ CHẨN ĐOÁN (BackwardChainingEngine.evaluateHypothesis) ---
    if (selectedCase.diagnosisOriginMode === "backward" && selectedCase.backwardInfo) {
      const bInfo = selectedCase.backwardInfo;
      const targetDisId = bInfo.targetDiseaseId || (selectedCase.kl && selectedCase.kl[0]) || "";
      const involvedSet = new Set(bInfo.involvedRuleIds || []);
      const satisfiedList = Array.isArray(bInfo.satisfiedRules) && bInfo.satisfiedRules.length > 0
        ? bInfo.satisfiedRules
        : (bInfo.firedRuleIds || []).map(id => ({ ruleId: id }));
      const satisfiedMap = new Map(satisfiedList.map(s => [s.ruleId, s]));
      const missingLeafIds = Array.isArray(bInfo.missingSymptomIds) ? bInfo.missingSymptomIds : [];

      const tg = new Set(gtSet);
      const vet = [];
      const steps = [];

      const goalCandidates = rules.filter(r => r.conclusion === targetDisId || involvedSet.has(r.id) || satisfiedMap.has(r.id));
      const directGoalRules = goalCandidates.filter(r => r.conclusion === targetDisId);
      const subGoalRules = goalCandidates.filter(r => r.conclusion !== targetDisId);

      steps.push({
        cycle: 0,
        mode: "diagnosis",
        diagnosisSubMode: "backward",
        currentGoal: targetDisId,
        stepName: "Khởi tạo Lùi (KT)",
        TG: Array.from(tg),
        R: goalCandidates.map(r => r.id),
        THOA: directGoalRules.map(r => r.id),
        VET: [],
        GOALS: targetDisId ? [targetDisId] : [],
        MISSING: [],
        evaluations: directGoalRules.map(r => evalRule(r)),
        selectedRule: null,
        selectedRules: [],
        isGoalReached: false,
        message: `Khởi tạo Kiểm chứng Lùi từ Chẩn đoán cho mục tiêu [${targetDisId}]. Đã có GT = {${Array.from(tg).join(", ")}}.`
      });

      const phases = [];
      if (subGoalRules.length > 0) {
        phases.push({ label: "Chu kỳ 1 (Kiểm chứng Hội chứng trung gian)", rules: subGoalRules });
      }
      if (directGoalRules.length > 0) {
        phases.push({ label: `Chu kỳ ${phases.length + 1} (Kiểm chứng Luật bệnh đích ${targetDisId})`, rules: directGoalRules });
      }

      phases.forEach((ph, idx) => {
        const newlyFired = [];
        const phaseMissing = new Set();
        const evals = ph.rules.map(r => {
          const isSat = satisfiedMap.has(r.id) || (r.premises || []).every(p => tg.has(p));
          const satMeta = satisfiedMap.get(r.id);
          const missingPrems = (r.premises || []).filter(p => !tg.has(p));
          missingPrems.forEach(p => { if (missingLeafIds.includes(p) || !rules.some(other => other.conclusion === p)) phaseMissing.add(p); });
          if (isSat) {
            newlyFired.push(r);
          }
          return evalRule(r, {
            outputCF: satMeta ? satMeta.outputCF : undefined,
            missingPremises: missingPrems,
            missingCount: missingPrems.length
          });
        });

        newlyFired.forEach(r => {
          if (!vet.includes(r.id)) vet.push(r.id);
          if (r.conclusion) tg.add(r.conclusion);
        });

        const isLast = idx === phases.length - 1;
        const stepMissing = isLast ? missingLeafIds : Array.from(phaseMissing);
        const cfPct = Math.round((bInfo.currentCF || 0) * 100);
        const isConfirmed = bInfo.status === "CONFIRMED" || (klSet.size > 0 && Array.from(klSet).every(k => tg.has(k)));
        const selectedIds = newlyFired.map(r => r.id);

        steps.push({
          cycle: idx + 1,
          mode: "diagnosis",
          diagnosisSubMode: "backward",
          currentGoal: targetDisId,
          stepName: ph.label,
          selectedRule: selectedIds[selectedIds.length - 1] || null,
          selectedRules: selectedIds,
          evaluations: evals,
          TG: Array.from(tg),
          R: goalCandidates.filter(r => !vet.includes(r.id)).map(r => r.id),
          THOA: ph.rules.map(r => r.id),
          VET: [...vet],
          GOALS: isConfirmed ? [] : [targetDisId],
          MISSING: stepMissing,
          isGoalReached: isLast ? isConfirmed : false,
          message: isLast
            ? `Chẩn đoán Lùi [${targetDisId}]: ${bInfo.status} (CF=${cfPct}%), thỏa ${newlyFired.length}/${ph.rules.length} luật${stepMissing.length > 0 ? `, còn thiếu (WHY): {${stepMissing.join(", ")}}` : ""}.`
            : `Kiểm chứng ${ph.rules.length} luật trung gian: thỏa {${selectedIds.join(", ") || "∅"}}.`
        });
      });

      const isGoalReached = bInfo.status === "CONFIRMED" || (klSet.size > 0 && Array.from(klSet).every(k => tg.has(k)));
      return {
        success: isGoalReached,
        mode: "diagnosis",
        diagnosisSubMode: "backward",
        backwardStatus: bInfo.status,
        diagnosisCF: bInfo.currentCF,
        status: bInfo.status === "CONFIRMED" ? "Đúng (CONFIRMED)" : (bInfo.status === "REFUTED" ? "REFUTED" : "Cần thêm dữ kiện (WHY)"),
        steps,
        finalVET: vet,
        finalTG: Array.from(tg),
        missingFacts: missingLeafIds,
        isGoalReached,
        totalCycles: phases.length
      };
    }

    // --- NHÁNH 2: TÁI HIỆN SUY DIỄN TIẾN CF TỪ CHẨN ĐOÁN (ForwardChainingEngine.infer) ---
    const firedEntries = [];
    const seenIds = new Set();
    if (Array.isArray(selectedCase.firedRules) && selectedCase.firedRules.length > 0) {
      selectedCase.firedRules.forEach(item => {
        const id = typeof item === "string" ? item : (item.ruleId || item.id);
        if (!id || seenIds.has(id) || !ruleMap.has(id)) return;
        seenIds.add(id);
        firedEntries.push(typeof item === "string"
          ? { ruleId: id, cycle: 0 }
          : { ...item, ruleId: id });
      });
    } else {
      (selectedCase.firedRuleIds || []).forEach(id => {
        if (!id || seenIds.has(id) || !ruleMap.has(id)) return;
        seenIds.add(id);
        firedEntries.push({ ruleId: id, cycle: 0 });
      });
    }

    // Lọc các luật đóng góp cho bệnh KL đang xem (giữ toàn bộ nếu chưa có luật nào chạm KL)
    let relevantEntries = firedEntries;
    if (klSet.size > 0 && firedEntries.length > 0) {
      const neededFacts = new Set(klSet);
      const closureIds = new Set();
      let changed = true;
      while (changed) {
        changed = false;
        firedEntries.forEach(entry => {
          const r = ruleMap.get(entry.ruleId);
          if (r && neededFacts.has(r.conclusion) && !closureIds.has(r.id)) {
            closureIds.add(r.id);
            (r.premises || []).forEach(p => neededFacts.add(p));
            changed = true;
          }
        });
      }
      if (closureIds.size > 0) {
        relevantEntries = firedEntries.filter(e => closureIds.has(e.ruleId));
      }
    }

    // Nhóm các luật theo đúng cycle thực tế của ForwardChainingEngine.infer()
    const hasRealCycles = relevantEntries.some(e => Number(e.cycle) > 0);
    const cycleBuckets = [];
    if (hasRealCycles) {
      const byCycle = new Map();
      relevantEntries.forEach(entry => {
        const c = Number(entry.cycle) > 0 ? Number(entry.cycle) : 1;
        if (!byCycle.has(c)) byCycle.set(c, []);
        byCycle.get(c).push(entry);
      });
      Array.from(byCycle.keys()).sort((a, b) => a - b).forEach(c => {
        cycleBuckets.push({ cycleNum: c, entries: byCycle.get(c) });
      });
    } else {
      // Fallback theo từng chu kỳ đồng bộ nếu dữ liệu lịch sử cũ chưa ghi trường cycle
      const simTG = new Set(gtSet);
      let remaining = [...relevantEntries];
      let c = 1;
      while (remaining.length > 0) {
        const ready = remaining.filter(e => {
          const r = ruleMap.get(e.ruleId);
          return r && (r.premises || []).every(p => simTG.has(p));
        });
        const batch = ready.length > 0 ? ready : [remaining[0]];
        cycleBuckets.push({ cycleNum: c++, entries: batch });
        const batchSet = new Set(batch.map(b => b.ruleId));
        remaining = remaining.filter(e => !batchSet.has(e.ruleId));
        batch.forEach(b => {
          const r = ruleMap.get(b.ruleId);
          if (r && r.conclusion) simTG.add(r.conclusion);
        });
      }
    }

    const tg = new Set(gtSet);
    const vet = [];
    let remRules = [...rules];

    const steps = [];
    const initThoa = loc(tg, remRules);
    steps.push({
      cycle: 0,
      mode: "diagnosis",
      diagnosisSubMode: "forward",
      stepName: "Khởi tạo (KT)",
      TG: Array.from(tg),
      R: remRules.map(r => r.id),
      THOA: initThoa.map(r => r.id),
      VET: [],
      evaluations: initThoa.map(r => evalRule(r)),
      selectedRule: null,
      selectedRules: [],
      isGoalReached: klSet.size > 0 && Array.from(klSet).every(k => tg.has(k)),
      message: `Khởi tạo ca Chẩn đoán MYCIN CF: GT = {${Array.from(tg).join(", ")}}.`
    });

    cycleBuckets.forEach((bucket, idx) => {
      const snapshotThoa = loc(tg, remRules);
      const metaById = new Map(bucket.entries.map(e => [e.ruleId, e]));
      const cycleRuleObjs = bucket.entries.map(e => ruleMap.get(e.ruleId)).filter(Boolean);
      const evalCandidates = [...snapshotThoa];
      cycleRuleObjs.forEach(r => {
        if (!evalCandidates.some(x => x.id === r.id)) evalCandidates.push(r);
      });

      const evals = evalCandidates.map(r => {
        const meta = metaById.get(r.id);
        return evalRule(r, {
          outputCF: meta ? meta.outputCF : undefined,
          formulaStr: meta ? meta.formulaStr : undefined
        });
      });

      const firedIdsInCycle = [];
      cycleRuleObjs.forEach(r => {
        firedIdsInCycle.push(r.id);
        if (!vet.includes(r.id)) vet.push(r.id);
        if (r.conclusion) tg.add(r.conclusion);
      });
      const firedSetInCycle = new Set(firedIdsInCycle);
      remRules = remRules.filter(x => !firedSetInCycle.has(x.id));

      const isGoal = klSet.size > 0 && Array.from(klSet).every(k => tg.has(k));
      const detailSummary = cycleRuleObjs.map(r => {
        const meta = metaById.get(r.id);
        const cfStr = meta && meta.outputCF !== undefined ? ` (CF=${meta.outputCF})` : "";
        return `${r.id} → ${r.conclusion}${cfStr}`;
      }).join("; ");

      const isLastBucket = idx === cycleBuckets.length - 1;
      const disMeta = isLastBucket && Array.isArray(selectedCase.results)
        ? selectedCase.results.find(res => klSet.has(res.diseaseId))
        : null;
      const combinedSuffix = disMeta && disMeta.finalCF !== undefined
        ? ` | Tổng CF(${disMeta.diseaseId}) = ${Math.round(disMeta.finalCF * 100)}% (${disMeta.finalCF}).`
        : "";

      steps.push({
        cycle: bucket.cycleNum,
        mode: "diagnosis",
        diagnosisSubMode: "forward",
        stepName: `Chu kỳ ${bucket.cycleNum}`,
        selectedRule: firedIdsInCycle[firedIdsInCycle.length - 1] || null,
        selectedRules: firedIdsInCycle,
        selectedRuleObj: cycleRuleObjs[cycleRuleObjs.length - 1] || null,
        evaluations: evals,
        TG: Array.from(tg),
        R: remRules.map(x => x.id),
        THOA: snapshotThoa.map(x => x.id),
        VET: [...vet],
        isGoalReached: isGoal,
        message: `Chu kỳ ${bucket.cycleNum} (Chẩn đoán CF): Kích hoạt [${detailSummary}]${combinedSuffix}`
      });
    });

    const isGoalReached = klSet.size > 0 && Array.from(klSet).every(k => tg.has(k));
    return {
      success: isGoalReached,
      mode: "diagnosis",
      diagnosisSubMode: "forward",
      status: isGoalReached ? "Đúng" : (vet.length > 0 ? "Chưa chạm bệnh đích (mới đạt hội chứng/trung gian)" : "Sai"),
      steps,
      finalVET: vet,
      finalTG: Array.from(tg),
      isGoalReached,
      totalCycles: cycleBuckets.length
    };
  }
}

/**
 * LỚP ĐỘNG CƠ SUY DIỄN TIẾN TRÊN ĐỒ THỊ FPG (FACTS PRECEDENCE GRAPH)
 * Kế thừa trực tiếp từ ForwardChainingEngine (Slide 18 - 21)
 * Định nghĩa hàm lượng giá Heuristic: h^(r) = KC_FPG(q, KL) -> min
 */
const BaseForwardEngine = (typeof ForwardChainingEngine !== "undefined")
  ? ForwardChainingEngine
  : (typeof window !== "undefined" && window.ForwardChainingEngine)
    ? window.ForwardChainingEngine
    : class EmptyBaseEngine {};

class FPGForwardChainingEngine extends BaseForwardEngine {
  constructor(selectedCase = null, options = {}) {
    super(options.kb || getActiveKnowledgeBase(), options);
    this.selectedCase = selectedCase;
    this.fpgGraph = null;
    if (selectedCase) {
      this.fpgGraph = MedicalGraphAlgorithms.buildMedicalFPG(selectedCase);
    }
  }

  /**
   * Ghi đè hàm lượng giá Heuristic FPG (Slide 18)
   * h^(r) = KC_FPG(q, KL) -> min
   */
  calculateHeuristic(rule, context) {
    const klSet = context.klSet || (this.selectedCase ? new Set(this.selectedCase.kl || []) : new Set());
    const edges = this.fpgGraph ? this.fpgGraph.edges : (context.fpgEdges || []);
    return MedicalGraphAlgorithms.calculateFPGDistanceToKL(rule.conclusion, klSet, edges);
  }

  /**
   * Ghi đè lượng giá tập xung đột THOA theo đồ thị FPG
   */
  evaluateConflictRules(thoa, context) {
    const klSet = context.klSet || (this.selectedCase ? new Set(this.selectedCase.kl || []) : new Set());
    const klArr = klSet ? Array.from(klSet) : [];
    const edges = this.fpgGraph ? this.fpgGraph.edges : (context.fpgEdges || []);

    return (thoa || []).map(r => {
      const kc = MedicalGraphAlgorithms.calculateFPGDistanceToKL(r.conclusion, klSet, edges);
      return {
        rule: r,
        ruleId: r.id,
        conclusion: r.conclusion,
        kc,
        formulaStr: `h^(${r.id}) = KC(${r.conclusion}, ${klArr.join(",")}) = ${kc === Infinity ? "∞" : kc}`
      };
    });
  }

  /**
   * Chọn luật tối ưu theo Heuristic FPG (Slide 18 & 20):
   * 1. h^(r) = KC_FPG(q, KL) -> min
   * 2. Tie-break: csmin (chỉ số luật nhỏ nhất) theo Slide 16 & 17
   */
  selectConflictRule(thoa, evaluations, context) {
    if (!evaluations || evaluations.length === 0) return null;
    const strategy = (context && context.strategy) || this.options.conflictStrategy || "heuristic";
    if (strategy !== "heuristic" && typeof super.selectConflictRule === "function") {
      return super.selectConflictRule(thoa, evaluations, context);
    }
    const sorted = [...evaluations].sort((a, b) => {
      const kcA = a.kc !== null && a.kc !== undefined ? a.kc : Infinity;
      const kcB = b.kc !== null && b.kc !== undefined ? b.kc : Infinity;
      if (kcA !== kcB) return kcA - kcB;
      return a.ruleId.localeCompare(b.ruleId, undefined, { numeric: true });
    });
    return sorted[0];
  }

  /**
   * Thực thi mô phỏng suy diễn tiến FPG bằng cách tái sử dụng inferStandard từ ForwardChainingEngine
   */
  simulate(selectedCase, options = {}) {
    this.selectedCase = selectedCase;
    this.fpgGraph = MedicalGraphAlgorithms.buildMedicalFPG(selectedCase, this.kb);
    const rules = MedicalGraphAlgorithms.getRulesForCase(selectedCase, this.kb);
    const strategy = options.conflictStrategy || (selectedCase && selectedCase.conflictStrategy) || this.options.conflictStrategy || "heuristic";

    return this.inferStandard(selectedCase.gt || [], selectedCase.kl || [], {
      rules,
      conflictStrategy: strategy,
      contextExtras: {
        fpgGraph: this.fpgGraph,
        fpgEdges: this.fpgGraph.edges
      }
    });
  }
}

/**
 * LỚP ĐỘNG CƠ SUY DIỄN TIẾN TRÊN ĐỒ THỊ RPG (RULES PRECEDENCE GRAPH)
 * Kế thừa trực tiếp từ ForwardChainingEngine (Slide 22 - 23)
 * Định nghĩa hàm lượng giá Heuristic: h^(r) = KC_RPG(r, R_KL) -> min
 */
class RPGForwardChainingEngine extends BaseForwardEngine {
  constructor(selectedCase = null, options = {}) {
    super(options.kb || getActiveKnowledgeBase(), options);
    this.selectedCase = selectedCase;
    this.rpgGraph = null;
    if (selectedCase) {
      this.rpgGraph = MedicalGraphAlgorithms.buildMedicalRPG(selectedCase);
    }
  }

  /**
   * Ghi đè hàm lượng giá Heuristic RPG (Slide 22)
   * h^(r) = KC_RPG(r, R_KL) -> min
   */
  calculateHeuristic(rule, context) {
    const rKlIds = this.rpgGraph ? this.rpgGraph.rKlIds : (context.rKlIds || new Set());
    const edges = this.rpgGraph ? this.rpgGraph.edges : (context.rpgEdges || []);
    return MedicalGraphAlgorithms.calculateRPGDistanceToR_KL(rule.id, rKlIds, edges);
  }

  /**
   * Ghi đè lượng giá tập xung đột THOA theo đồ thị RPG
   */
  evaluateConflictRules(thoa, context) {
    const rKlIds = this.rpgGraph ? this.rpgGraph.rKlIds : (context.rKlIds || new Set());
    const edges = this.rpgGraph ? this.rpgGraph.edges : (context.rpgEdges || []);

    return (thoa || []).map(r => {
      const kc = MedicalGraphAlgorithms.calculateRPGDistanceToR_KL(r.id, rKlIds, edges);
      return {
        rule: r,
        ruleId: r.id,
        ruleName: r.name,
        conclusion: r.conclusion,
        kc,
        formulaStr: `h^(${r.id}) = KC(${r.id}, R_KL) = ${kc === Infinity ? "∞" : kc}`
      };
    });
  }

  /**
   * Chọn luật tối ưu theo Heuristic RPG (Slide 22):
   * 1. h^(r) = KC_RPG(r, R_KL) -> min
   * 2. Tie-break: csmin (chỉ số nhỏ nhất) theo Slide 16 & 17
   */
  selectConflictRule(thoa, evaluations, context) {
    if (!evaluations || evaluations.length === 0) return null;
    const strategy = (context && context.strategy) || this.options.conflictStrategy || "heuristic";
    if (strategy !== "heuristic" && typeof super.selectConflictRule === "function") {
      return super.selectConflictRule(thoa, evaluations, context);
    }
    const sorted = [...evaluations].sort((a, b) => {
      const kcA = a.kc !== null && a.kc !== undefined ? a.kc : Infinity;
      const kcB = b.kc !== null && b.kc !== undefined ? b.kc : Infinity;
      if (kcA !== kcB) return kcA - kcB;
      return a.ruleId.localeCompare(b.ruleId, undefined, { numeric: true });
    });
    return sorted[0];
  }

  /**
   * Thực thi mô phỏng suy diễn tiến RPG bằng cách tái sử dụng inferStandard từ ForwardChainingEngine
   */
  simulate(selectedCase, options = {}) {
    this.selectedCase = selectedCase;
    this.rpgGraph = MedicalGraphAlgorithms.buildMedicalRPG(selectedCase, this.kb);
    const rules = MedicalGraphAlgorithms.getRulesForCase(selectedCase, this.kb);
    const strategy = options.conflictStrategy || (selectedCase && selectedCase.conflictStrategy) || this.options.conflictStrategy || "heuristic";

    return this.inferStandard(selectedCase.gt || [], selectedCase.kl || [], {
      rules,
      conflictStrategy: strategy,
      contextExtras: {
        rpgGraph: this.rpgGraph,
        rKlIds: this.rpgGraph.rKlIds,
        rpgEdges: this.rpgGraph.edges
      }
    });
  }
}

class BaseGraphBackwardEngine {
  constructor(selectedCase = null, options = {}) {
    this.kb = options.kb || getActiveKnowledgeBase();
    this.selectedCase = selectedCase;
    this.maxCycles = options.maxCycles || 60;
    this.conflictStrategy = options.conflictStrategy || "heuristic";
  }

  _evaluateCandidateRule(rule, provenSet, context) {
    throw new Error("Subclass must implement _evaluateCandidateRule");
  }

  _sortEvaluations(evaluations, strategy = "heuristic") {
    if (strategy === "csmin") {
      return [...evaluations].sort((a, b) => a.ruleId.localeCompare(b.ruleId, undefined, { numeric: true }));
    }
    if (strategy === "csmax") {
      return [...evaluations].sort((a, b) => b.ruleId.localeCompare(a.ruleId, undefined, { numeric: true }));
    }
    return [...evaluations].sort((a, b) => {
      const deadA = a.hasDeadLeaf ? 1 : 0;
      const deadB = b.hasDeadLeaf ? 1 : 0;
      if (deadA !== deadB) return deadA - deadB;
      const kcA = a.kc !== null && a.kc !== undefined ? a.kc : Infinity;
      const kcB = b.kc !== null && b.kc !== undefined ? b.kc : Infinity;
      if (kcA !== kcB) return kcA - kcB;
      if (a.missingCount !== b.missingCount) return a.missingCount - b.missingCount;
      return a.ruleId.localeCompare(b.ruleId, undefined, { numeric: true });
    });
  }

  _runBackwardSimulation(selectedCase, rules, context) {
    const gtSet = new Set((selectedCase && selectedCase.gt) || []);
    const klList = Array.isArray(selectedCase && selectedCase.kl)
      ? [...selectedCase.kl]
      : (selectedCase && selectedCase.kl ? [selectedCase.kl] : []);
    const klSet = new Set(klList);

    const proven = new Set(gtSet);
    // goalStack chứa các khung { goal, ancestors: Set } để hỗ trợ DAG kim cương, tránh vòng lặp và quay lui chuẩn Slide 13
    const goalStack = klList.filter(g => !proven.has(g)).map(g => ({ goal: g, ancestors: new Set([g]) }));
    const failedGoals = new Set();
    const missing = new Set();
    const vet = [];
    const usedRuleIds = new Set();
    const expandedRuleIds = new Set();
    const steps = [];

    const rulesByConclusion = new Map();
    rules.forEach(r => {
      if (!rulesByConclusion.has(r.conclusion)) rulesByConclusion.set(r.conclusion, []);
      rulesByConclusion.get(r.conclusion).push(r);
    });

    const strategy = (context && context.strategy) || this.conflictStrategy || "heuristic";
    const ruleConclusionSet = new Set(rulesByConclusion.keys());
    const evalContext = { ...context, ruleConclusionSet };

    const initialGoal = goalStack[0] ? goalStack[0].goal : (klList[0] || null);
    const initCandidates = initialGoal ? (rulesByConclusion.get(initialGoal) || []) : [];
    const initEvals = initCandidates.map(r => this._evaluateCandidateRule(r, proven, evalContext));

    steps.push({
      cycle: 0,
      mode: "backward",
      stepName: "Khởi tạo (KT)",
      currentGoal: initialGoal,
      TG: Array.from(proven),
      R: rules.map(r => r.id),
      THOA: initCandidates.map(r => r.id),
      VET: [...vet],
      GOALS: goalStack.map(f => f.goal),
      MISSING: Array.from(missing),
      evaluations: initEvals,
      selectedRule: null,
      selectedRuleObj: null,
      chosenBest: null,
      isGoalReached: klList.length > 0 && klList.every(k => proven.has(k)),
      message: `Khởi tạo Suy diễn Lùi: Mục tiêu KL = {${klList.join(", ")}}, đã biết GT = {${Array.from(gtSet).join(", ")}}.`
    });

    let cycle = 0;

    while (goalStack.length > 0 && cycle < this.maxCycles) {
      const topFrame = goalStack[0];
      const currentGoal = topFrame.goal;
      if (proven.has(currentGoal)) {
        goalStack.shift();
        continue;
      }
      if (failedGoals.has(currentGoal)) {
        goalStack.shift();
        continue;
      }

      const candidates = (rulesByConclusion.get(currentGoal) || []).filter(r => !usedRuleIds.has(r.id));
      if (candidates.length === 0) {
        failedGoals.add(currentGoal);
        goalStack.shift();
        if (!rulesByConclusion.has(currentGoal)) {
          missing.add(currentGoal);
        }
        continue;
      }

      cycle++;
      const evaluations = this._sortEvaluations(
        candidates.map(r => this._evaluateCandidateRule(r, proven, evalContext)),
        strategy
      );
      const chosen = evaluations[0];
      const chosenRule = chosen.rule;

      const missingPrems = (chosenRule.premises || []).filter(p => !proven.has(p));
      const allSatisfied = missingPrems.length === 0;
      let stepStatusNote = "";

      if (allSatisfied) {
        usedRuleIds.add(chosenRule.id);
        if (!vet.includes(chosenRule.id)) vet.push(chosenRule.id);
        proven.add(currentGoal);
        goalStack.shift();
        stepStatusNote = `Chứng minh được mục tiêu [${currentGoal}] bằng luật [${chosenRule.id}] (tiền đề đều thỏa mãn).`;
      } else {
        // Kiểm tra xem có tiền đề nào chắc chắn bất khả thi (nút lá ngoài GT hoặc sub-goal đã quay lui thất bại)
        const deadPremises = missingPrems.filter(p => !rulesByConclusion.has(p) || failedGoals.has(p) || topFrame.ancestors.has(p));
        const subGoalsToPush = [];
        if (deadPremises.length === 0) {
          missingPrems.forEach(p => {
            if (rulesByConclusion.has(p) && !failedGoals.has(p) && !topFrame.ancestors.has(p)) {
              const nextAnc = new Set(topFrame.ancestors);
              nextAnc.add(p);
              subGoalsToPush.push({ goal: p, ancestors: nextAnc });
            }
          });
        }

        if (deadPremises.length === 0 && subGoalsToPush.length > 0 && !expandedRuleIds.has(chosenRule.id)) {
          // Mở rộng đệ quy sang các mục tiêu con trước, giữ topFrame trên ngăn xếp để quay lại xác nhận
          expandedRuleIds.add(chosenRule.id);
          goalStack.unshift(...subGoalsToPush);
          stepStatusNote = `Truy lùi từ [${currentGoal}] theo [${chosenRule.id}]; tách mục tiêu con: {${subGoalsToPush.map(s => s.goal).join(", ")}}.`;
        } else {
          // Quay lui (Slide 13): luật này gặp ngõ cụt -> loại khỏi ứng viên, thử luật thay thế cho currentGoal nếu còn
          usedRuleIds.add(chosenRule.id);
          missingPrems.forEach(p => {
            if (!rulesByConclusion.has(p)) missing.add(p);
          });
          const otherCandidates = (rulesByConclusion.get(currentGoal) || []).filter(r => !usedRuleIds.has(r.id));
          if (otherCandidates.length === 0) {
            failedGoals.add(currentGoal);
            goalStack.shift();
            stepStatusNote = `Quay lui: [${chosenRule.id}] thiếu dữ kiện {${missingPrems.join(", ")}} và không còn luật thay thế cho [${currentGoal}].`;
          } else {
            stepStatusNote = `Quay lui từ [${chosenRule.id}] (thiếu {${missingPrems.join(", ")}}), chuyển sang luật ứng viên tiếp theo cho [${currentGoal}].`;
          }
        }
      }

      const remainingRules = rules.filter(r => !usedRuleIds.has(r.id));
      const isGoal = klList.length > 0 && klList.every(k => proven.has(k));
      const effectiveMissing = isGoal ? [] : Array.from(missing);

      steps.push({
        cycle,
        mode: "backward",
        stepName: `Chu kỳ ${cycle}`,
        currentGoal,
        selectedRule: chosenRule.id,
        selectedRuleObj: chosenRule,
        evaluations,
        chosenBest: chosen,
        TG: Array.from(proven),
        R: remainingRules.map(r => r.id),
        THOA: candidates.map(r => r.id),
        VET: [...vet],
        GOALS: goalStack.map(f => f.goal),
        MISSING: effectiveMissing,
        isGoalReached: isGoal,
        message: stepStatusNote
      });

      if (isGoal) break;
    }

    const success = klList.length > 0 && klList.every(k => proven.has(k));
    const finalMissing = success ? [] : Array.from(missing);
    return {
      success,
      mode: "backward",
      status: success ? "Đúng" : "Sai",
      steps,
      finalVET: vet,
      finalTG: Array.from(proven),
      missingFacts: finalMissing,
      isGoalReached: success,
      totalCycles: cycle
    };
  }
}

class FPGBackwardChainingEngine extends BaseGraphBackwardEngine {
  constructor(selectedCase = null, options = {}) {
    super(selectedCase, options);
    this.fpgGraph = selectedCase ? MedicalGraphAlgorithms.buildMedicalFPG(selectedCase, this.kb) : null;
  }

  _evaluateCandidateRule(rule, provenSet, context) {
    const gtSet = context.gtSet || new Set();
    const edges = context.fpgEdges || [];
    const { kc } = MedicalGraphAlgorithms.calculateFPGBackwardHeuristic(rule, gtSet, edges);
    const missingPrems = (rule.premises || []).filter(p => !provenSet.has(p));
    return {
      rule,
      ruleId: rule.id,
      ruleName: rule.name || rule.id,
      conclusion: rule.conclusion,
      kc,
      missingCount: missingPrems.length,
      missingPremises: missingPrems,
      formulaStr: `h(${rule.id}, GT) = max d(f, GT) = ${kc === Infinity ? "∞" : kc}`
    };
  }

  simulate(selectedCase, options = {}) {
    this.selectedCase = selectedCase;
    this.fpgGraph = MedicalGraphAlgorithms.buildMedicalFPG(selectedCase, this.kb);
    const rules = MedicalGraphAlgorithms.getRulesForCase(selectedCase, this.kb);
    const strategy = options.conflictStrategy || (selectedCase && selectedCase.conflictStrategy) || this.conflictStrategy || "heuristic";
    return this._runBackwardSimulation(selectedCase, rules, {
      gtSet: new Set((selectedCase && selectedCase.gt) || []),
      fpgEdges: this.fpgGraph.edges,
      strategy
    });
  }
}

class RPGBackwardChainingEngine extends BaseGraphBackwardEngine {
  constructor(selectedCase = null, options = {}) {
    super(selectedCase, options);
    this.rpgGraph = selectedCase ? MedicalGraphAlgorithms.buildMedicalRPG(selectedCase, this.kb) : null;
  }

  _evaluateCandidateRule(rule, provenSet, context) {
    const rGtIds = context.rGtIds || new Set();
    const edges = context.rpgEdges || [];
    const ruleConclusionSet = context.ruleConclusionSet || new Set();
    const kc = MedicalGraphAlgorithms.calculateRPGDistanceFromR_GT(rule.id, rGtIds, edges);
    const missingPrems = (rule.premises || []).filter(p => !provenSet.has(p));
    const hasDeadLeaf = missingPrems.some(p => !ruleConclusionSet.has(p));
    return {
      rule,
      ruleId: rule.id,
      ruleName: rule.name || rule.id,
      conclusion: rule.conclusion,
      kc,
      hasDeadLeaf,
      missingCount: missingPrems.length,
      missingPremises: missingPrems,
      formulaStr: `h(${rule.id}) = KC(R_GT, ${rule.id}) = ${kc === Infinity ? "∞" : kc}`
    };
  }

  simulate(selectedCase, options = {}) {
    this.selectedCase = selectedCase;
    this.rpgGraph = MedicalGraphAlgorithms.buildMedicalRPG(selectedCase, this.kb);
    const rules = MedicalGraphAlgorithms.getRulesForCase(selectedCase, this.kb);
    const strategy = options.conflictStrategy || (selectedCase && selectedCase.conflictStrategy) || this.conflictStrategy || "heuristic";
    return this._runBackwardSimulation(selectedCase, rules, {
      rGtIds: this.rpgGraph.rGtIds,
      rpgEdges: this.rpgGraph.edges,
      strategy
    });
  }
}

if (typeof window !== "undefined") {
  window.MEDICAL_KB_GRAPH_DATA = MEDICAL_KB_GRAPH_DATA;
  window.MedicalGraphAlgorithms = MedicalGraphAlgorithms;
  window.FPGForwardChainingEngine = FPGForwardChainingEngine;
  window.RPGForwardChainingEngine = RPGForwardChainingEngine;
  window.FPGBackwardChainingEngine = FPGBackwardChainingEngine;
  window.RPGBackwardChainingEngine = RPGBackwardChainingEngine;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    MEDICAL_KB_GRAPH_DATA,
    MedicalGraphAlgorithms,
    FPGForwardChainingEngine,
    RPGForwardChainingEngine,
    FPGBackwardChainingEngine,
    RPGBackwardChainingEngine
  };
}
