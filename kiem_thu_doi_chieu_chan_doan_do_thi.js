/**
 * ============================================================================
 * TEST CASE VALIDATE ĐỐI CHIẾU: CHẨN ĐOÁN <-> ĐỒ THỊ RPG & FPG
 * ============================================================================
 * Mục tiêu:
 *   Kiểm chứng tính đồng nhất 100% giữa:
 *     1. Kết quả & vết chu kỳ suy diễn tại chức năng Chẩn đoán
 *        (ForwardChainingEngine.infer & BackwardChainingEngine.evaluateHypothesis)
 *     2. Kết quả tái hiện & dữ liệu vẽ đồ thị trên RPGVisualizer và FPGVisualizer
 *        (MedicalGraphAlgorithms.simulateDiagnosisReplay)
 *
 * Cách chạy:
 *   node kiem_thu_doi_chieu_chan_doan_do_thi.js
 */

const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const assert = require("node:assert");

const ROOT = __dirname;

function taoMockCanvas2DContext() {
  return new Proxy({
    measureText: (t) => ({ width: String(t || "").length * 7 }),
    createLinearGradient: () => ({ addColorStop() {} }),
    createRadialGradient: () => ({ addColorStop() {} })
  }, {
    get(target, prop) {
      if (prop in target) return target[prop];
      return () => {};
    }
  });
}

function taoMockElement() {
  return {
    width: 1200,
    height: 680,
    style: {},
    className: "",
    id: "",
    innerHTML: "",
    textContent: "",
    parentElement: { clientWidth: 1200, clientHeight: 680 },
    appendChild: () => {},
    addEventListener: () => {},
    querySelector: () => null,
    querySelectorAll: () => [],
    getAttribute: () => "dark",
    setAttribute: () => {},
    getBoundingClientRect: () => ({ left: 0, top: 0, width: 1200, height: 680 }),
    getContext: () => taoMockCanvas2DContext()
  };
}

function khoiTaoMoiTruong() {
  const ctx = {
    console,
    Math, Set, Map, Array, Object, String, Number, Boolean, Date, RegExp, Error, JSON,
    Infinity, NaN, isNaN, isFinite, parseInt, parseFloat,
    devicePixelRatio: 1,
    setTimeout: () => 0,
    clearTimeout: () => {},
    window: null,
    addEventListener: () => {},
    navigator: { userAgent: "node-validator" },
    location: { origin: "http://localhost:3000", protocol: "http:", hostname: "localhost" },
    localStorage: { getItem: () => null, setItem: () => {} },
    sessionStorage: { getItem: () => null, setItem: () => {} },
    document: {
      documentElement: taoMockElement(),
      body: taoMockElement(),
      head: taoMockElement(),
      getElementById: () => taoMockElement(),
      querySelector: () => null,
      querySelectorAll: () => [],
      createElement: () => taoMockElement(),
      addEventListener: () => {}
    }
  };
  ctx.window = ctx;
  ctx.globalThis = ctx;
  vm.createContext(ctx);

  const danhSachScript = [
    "js/dong_co/he_so_tin_cay.js",
    "js/tien_ich_chung.js",
    "js/co_so_du_lieu/tri_thuc_mac_dinh.js",
    "js/dong_co/bieu_dien_frames.js",
    "js/dong_co/suy_dien_tien.js",
    "js/dong_co/suy_dien_lui.js",
    "js/dong_co/thuat_toan_rpg_fpg.js",
    "js/dong_co/go_roi_suy_dien.js",
    "chuc_nang/do_thi_rpg/ve_do_thi_rpg.js",
    "chuc_nang/do_thi_fpg/ve_do_thi_fpg.js"
  ];

  for (const rel of danhSachScript) {
    const abs = path.join(ROOT, rel);
    vm.runInContext(fs.readFileSync(abs, "utf8"), ctx, { filename: abs });
  }
  return ctx;
}

/**
 * Hàm mô phỏng đúng logic đóng gói dữ liệu LIVE_DIAGNOSIS trong chan_doan.html
 */
function taoLiveDiagnosisCaseTuChanDoan(kb, forwardEngine, backwardEngine, selectedSymptoms, targetDiseaseId, mode = "forward") {
  const inferenceResult = forwardEngine.infer(selectedSymptoms);
  const gt = Object.keys(selectedSymptoms).filter(id => Number(selectedSymptoms[id]) > 0);
  const results = inferenceResult.results || [];
  const topResult = results[0] || null;
  const targetResult = (targetDiseaseId ? results.find(r => r.diseaseId === targetDiseaseId) : null) || topResult;
  const disId = targetDiseaseId || (targetResult ? targetResult.diseaseId : (kb.diseases[0] && kb.diseases[0].id) || "D01");
  const backwardEval = backwardEngine.evaluateHypothesis(disId, selectedSymptoms);

  return {
    inferenceResult,
    backwardEval,
    liveCase: {
      id: "LIVE_DIAGNOSIS",
      mode: mode === "backward" ? "backward" : "forward",
      diagnosisOriginMode: mode === "backward" ? "backward" : "forward",
      name: `Validate [${disId}] (${mode})`,
      gt,
      kl: [disId],
      targetDiseaseId: disId,
      confidencePercent: Math.round(((targetResult ? targetResult.finalCF : (backwardEval ? backwardEval.currentCF : 0)) || 0) * 100),
      firedRuleIds: inferenceResult.firedRules.map(r => r.ruleId),
      firedRules: inferenceResult.firedRules,
      results: results.map(r => ({ diseaseId: r.diseaseId, diseaseName: r.diseaseName, finalCF: r.finalCF })),
      backwardInfo: backwardEval ? {
        targetDiseaseId: disId,
        status: backwardEval.status,
        currentCF: backwardEval.currentCF,
        involvedRuleIds: backwardEval.involvedRuleIds || [],
        firedRuleIds: backwardEval.firedRuleIds || [],
        satisfiedRules: backwardEval.satisfiedRules || [],
        missingSymptomIds: (backwardEval.missingSymptoms || []).map(m => m.symptom.id)
      } : null
    }
  };
}

/**
 * Lọc tập luật từ inferenceResult.firedRules thực sự đóng góp vào bệnh đích klId
 * (để đối chiếu chuẩn xác với đồ thị vẽ riêng cho bệnh klId)
 */
function locLuatDongGopChoDich(firedRules, allRules, klId) {
  const ruleMap = new Map(Array.from(allRules || []).map(r => [r.id, r]));
  const neededFacts = new Set([klId]);
  const kept = new Set();
  const firedList = Array.from(firedRules || []);
  let changed = true;
  while (changed) {
    changed = false;
    for (const f of firedList) {
      const r = ruleMap.get(f.ruleId);
      if (r && neededFacts.has(r.conclusion) && !kept.has(r.id)) {
        kept.add(r.id);
        (r.premises || []).forEach(p => neededFacts.add(p));
        changed = true;
      }
    }
  }
  return firedList.filter(f => kept.has(f.ruleId));
}

function validateCaBenhTienVaDoThi(ctx, kb, caTest) {
  const fwd = new ctx.ForwardChainingEngine(kb);
  const bwd = new ctx.BackwardChainingEngine(kb);
  const MGA = ctx.MedicalGraphAlgorithms;

  const { inferenceResult, liveCase } = taoLiveDiagnosisCaseTuChanDoan(
    kb, fwd, bwd, caTest.selectedSymptoms, caTest.expectedDisease, "forward"
  );

  // 1. Validate kết quả Chẩn đoán đầu ra khớp bệnh kỳ vọng
  assert(inferenceResult.results.length > 0, `${caTest.id}: Chẩn đoán không ra bệnh nào`);
  const top = inferenceResult.results[0];
  assert.strictEqual(top.diseaseId, caTest.expectedDisease, `${caTest.id}: Bệnh top 1 (${top.diseaseId}) != kỳ vọng (${caTest.expectedDisease})`);

  // 2. Tập luật đóng góp cho bệnh đích tại Chẩn đoán theo từng cycle
  const expectedFiredForKL = locLuatDongGopChoDich(inferenceResult.firedRules, kb.rules, caTest.expectedDisease);
  const expectedRuleIds = expectedFiredForKL.map(r => r.ruleId);
  const expectedCycles = Array.from(new Set(expectedFiredForKL.map(r => r.cycle))).sort((a, b) => a - b);

  // 3. Chạy tái hiện Chẩn đoán trên cả RPG và FPG + đưa vào RPGVisualizer / FPGVisualizer
  const replayRPG = MGA.simulateDiagnosisReplay(liveCase, "rpg", kb);
  const replayFPG = MGA.simulateDiagnosisReplay(liveCase, "fpg", kb);

  assert.strictEqual(replayRPG.isGoalReached, true, `${caTest.id}: RPG chưa đạt bệnh đích`);
  assert.strictEqual(replayFPG.isGoalReached, true, `${caTest.id}: FPG chưa đạt bệnh đích`);

  // Đối chiếu số chu kỳ & VET
  assert.strictEqual(replayRPG.totalCycles, expectedCycles.length, `${caTest.id}: Số chu kỳ RPG (${replayRPG.totalCycles}) != Chẩn đoán (${expectedCycles.length})`);
  assert.strictEqual(replayFPG.totalCycles, expectedCycles.length, `${caTest.id}: Số chu kỳ FPG (${replayFPG.totalCycles}) != Chẩn đoán (${expectedCycles.length})`);
  assert.deepStrictEqual(Array.from(replayRPG.finalVET).sort(), [...expectedRuleIds].sort(), `${caTest.id}: VET trên RPG lệch với luật đóng góp của Chẩn đoán`);
  assert.deepStrictEqual(Array.from(replayFPG.finalVET).sort(), [...expectedRuleIds].sort(), `${caTest.id}: VET trên FPG lệch với luật đóng góp của Chẩn đoán`);

  // Đối chiếu chi tiết từng chu kỳ (luật bắn song song + CF)
  expectedCycles.forEach((cycNum, idx) => {
    const expectedIdsInCycle = expectedFiredForKL.filter(f => f.cycle === cycNum).map(f => f.ruleId);
    const stepRpg = replayRPG.steps[idx + 1];
    const stepFpg = replayFPG.steps[idx + 1];
    assert.strictEqual(stepRpg.cycle, cycNum, `${caTest.id}: Sai số thứ tự chu kỳ RPG`);
    assert.deepStrictEqual(Array.from(stepRpg.selectedRules), expectedIdsInCycle, `${caTest.id}: Luật kích hoạt ở chu kỳ ${cycNum} trên RPG lệch Chẩn đoán`);
    assert.deepStrictEqual(Array.from(stepFpg.selectedRules), expectedIdsInCycle, `${caTest.id}: Luật kích hoạt ở chu kỳ ${cycNum} trên FPG lệch Chẩn đoán`);

    // Kiểm tra outputCF trong evaluations khớp 100% với Chẩn đoán
    expectedFiredForKL.filter(f => f.cycle === cycNum).forEach(fDiag => {
      const evRpg = stepRpg.evaluations.find(e => e.ruleId === fDiag.ruleId);
      const evFpg = stepFpg.evaluations.find(e => e.ruleId === fDiag.ruleId);
      assert(evRpg && evRpg.outputCF === fDiag.outputCF, `${caTest.id}: CF luật ${fDiag.ruleId} trên RPG (${evRpg && evRpg.outputCF}) != Chẩn đoán (${fDiag.outputCF})`);
      assert(evFpg && evFpg.outputCF === fDiag.outputCF, `${caTest.id}: CF luật ${fDiag.ruleId} trên FPG (${evFpg && evFpg.outputCF}) != Chẩn đoán (${fDiag.outputCF})`);
    });
  });

  // 4. Validate trạng thái vẽ đồ thị thực tế trên RPGVisualizer & FPGVisualizer
  const rpgVis = new ctx.RPGVisualizer("rpgCanvas");
  rpgVis.setCase(liveCase);
  const lastStepRpg = replayRPG.steps[replayRPG.steps.length - 1];
  rpgVis.setSimulationState(
    new Set(lastStepRpg.VET),
    lastStepRpg.selectedRule,
    new Set(lastStepRpg.TG),
    new Set(lastStepRpg.THOA),
    { mode: "forward", missingFacts: new Set() }
  );

  // Kiểm tra tất cả luật VET đều xuất hiện trong danh sách node vẽ của RPG và đang ở trạng thái firedRules
  const rpgNodeIds = new Set(rpgVis.nodes.map(n => n.id));
  expectedRuleIds.forEach(rId => {
    assert(rpgNodeIds.has(rId), `${caTest.id}: Node luật ${rId} bị thiếu trên Canvas RPG!`);
    assert(rpgVis.firedRules.has(rId), `${caTest.id}: Node luật ${rId} chưa sáng (fired) trên Canvas RPG!`);
  });
  // Nếu có hội chứng trung gian được kích hoạt -> RPG phải có cạnh nối tới luật đích
  if (expectedRuleIds.length > 1 && inferenceResult.intermediateResults.length > 0) {
    assert(rpgVis.edges.length > 0, `${caTest.id}: Ca đa tầng phải có cạnh nối giữa các luật trên RPG`);
  }

  const fpgVis = new ctx.FPGVisualizer("fpgCanvas");
  fpgVis.setCase(liveCase);
  const lastStepFpg = replayFPG.steps[replayFPG.steps.length - 1];
  fpgVis.setSimulationState(
    new Set(lastStepFpg.TG),
    lastStepFpg.selectedRule,
    new Set(lastStepFpg.THOA),
    new Set(lastStepFpg.VET),
    { mode: "forward", missingFacts: new Set() }
  );

  const fpgNodeIds = new Set(fpgVis.nodes.map(n => n.id));
  assert(fpgNodeIds.has(caTest.expectedDisease) && fpgVis.currentTG.has(caTest.expectedDisease), `${caTest.id}: Đỉnh bệnh đích ${caTest.expectedDisease} chưa được tô sáng trong TG của Canvas FPG`);
  liveCase.gt.forEach(sId => {
    assert(fpgNodeIds.has(sId) && fpgVis.currentTG.has(sId), `${caTest.id}: Triệu chứng GT ${sId} thiếu trên Canvas FPG`);
  });
  const expectedIntermediatesForKL = Array.from(new Set(
    expectedFiredForKL.map(f => f.conclusion).filter(c => c && c !== caTest.expectedDisease)
  ));
  expectedIntermediatesForKL.forEach(hcId => {
    assert(fpgNodeIds.has(hcId) && fpgVis.currentTG.has(hcId), `${caTest.id}: Hội chứng trung gian ${hcId} phục vụ ${caTest.expectedDisease} thiếu trên Canvas FPG`);
  });

  return {
    id: caTest.id,
    disease: `${top.diseaseId} (${Math.round(top.finalCF * 100)}%)`,
    cycles: expectedCycles.length,
    vet: expectedRuleIds,
    rpgNodes: rpgVis.nodes.length,
    rpgEdges: rpgVis.edges.length,
    fpgNodes: fpgVis.nodes.length,
    fpgEdges: fpgVis.edges.length
  };
}

function validateCaBenhLuiVaDoThi(ctx, kb, caBackward) {
  const fwd = new ctx.ForwardChainingEngine(kb);
  const bwd = new ctx.BackwardChainingEngine(kb);
  const MGA = ctx.MedicalGraphAlgorithms;

  const { backwardEval, liveCase } = taoLiveDiagnosisCaseTuChanDoan(
    kb, fwd, bwd, caBackward.selectedSymptoms, caBackward.targetDisease, "backward"
  );

  const replayRPG = MGA.simulateDiagnosisReplay(liveCase, "rpg", kb);
  const replayFPG = MGA.simulateDiagnosisReplay(liveCase, "fpg", kb);

  const expectedMissing = Array.from(backwardEval.missingSymptoms || []).map(m => m.symptom.id);
  const expectedSatisfied = Array.from(backwardEval.firedRuleIds || []);

  assert.strictEqual(replayRPG.diagnosisSubMode, "backward");
  assert.strictEqual(replayRPG.backwardStatus, backwardEval.status);
  assert.strictEqual(replayRPG.diagnosisCF, backwardEval.currentCF);
  assert.deepStrictEqual(Array.from(replayRPG.finalVET).sort(), [...expectedSatisfied].sort());
  assert.deepStrictEqual(Array.from(replayRPG.missingFacts), expectedMissing);

  assert.strictEqual(replayFPG.backwardStatus, backwardEval.status);
  assert.strictEqual(replayFPG.diagnosisCF, backwardEval.currentCF);
  assert.deepStrictEqual(Array.from(replayFPG.finalVET).sort(), [...expectedSatisfied].sort());
  assert.deepStrictEqual(Array.from(replayFPG.missingFacts), expectedMissing);

  // Kiểm tra Canvas FPG đánh dấu đúng tập MISSING (nút cam WHY)
  const fpgVis = new ctx.FPGVisualizer("fpgCanvasBwd");
  fpgVis.setCase(liveCase);
  const lastStep = replayFPG.steps[replayFPG.steps.length - 1];
  fpgVis.setSimulationState(
    new Set(lastStep.TG),
    lastStep.selectedRule,
    new Set(lastStep.THOA),
    new Set(lastStep.VET),
    { mode: "backward", missingFacts: new Set(lastStep.MISSING) }
  );
  expectedMissing.forEach(mId => {
    assert(fpgVis.missingFacts.has(mId), `FPG Canvas thiếu cảnh báo WHY cho nút ${mId}`);
  });

  return {
    id: caBackward.id,
    target: caBackward.targetDisease,
    status: backwardEval.status,
    cfPct: Math.round((backwardEval.currentCF || 0) * 100),
    satisfiedRules: expectedSatisfied,
    missingFacts: expectedMissing
  };
}

// ============================================================================
// CHẠY BỘ TEST CASE VALIDATE
// ============================================================================
function main() {
  const ctx = khoiTaoMoiTruong();
  const kb = ctx.DEFAULT_KNOWLEDGE_BASE;

  console.log("================================================================");
  console.log("VALIDATE CHẨN ĐOÁN <-> ĐỒ THỊ RPG & FPG (TIẾN CF + LÙI WHY)");
  console.log("================================================================");

  // Test Case Chẩn đoán Tiến trọng tâm: Ca đa tầng phân nhánh (khớp 2 bệnh nhưng đồ thị lọc đúng bệnh đích D03)
  // + toàn bộ 9 benchmark TC01..TC09
  const dsCaTien = [
    {
      id: "TC_VALIDATE_BRANCH_D03",
      expectedDisease: "D03",
      selectedSymptoms: { S01: 1, S04: 0.9, S05: 1, S06: 0.8, S14: 0.95 }
    },
    ...kb.testCases.map(tc => {
      const syms = {};
      (tc.selectedSymptoms || []).forEach(s => { syms[s.id] = Number(s.cf ?? 1); });
      return { id: tc.id, expectedDisease: tc.expectedDisease, selectedSymptoms: syms };
    })
  ];

  for (const tc of dsCaTien) {
    const r = validateCaBenhTienVaDoThi(ctx, kb, tc);
    console.log(`[PASS - TIẾN] ${r.id} => Đích=${r.disease} | Chu kỳ=${r.cycles} | VET=[${r.vet.join(", ")}] | RPG(${r.rpgNodes}N/${r.rpgEdges}E) | FPG(${r.fpgNodes}N/${r.fpgEdges}E)`);
  }

  // Test Case Chẩn đoán Lùi: Có hội chứng HC02 (R19 thỏa từ S08, S09, S17), còn thiếu S01 & S14 cho D03
  const caLui = {
    id: "TC_VALIDATE_BACKWARD_D03",
    targetDisease: "D03",
    selectedSymptoms: { S08: 1, S09: 1, S17: 1 }
  };
  const bwdSummary = validateCaBenhLuiVaDoThi(ctx, kb, caLui);
  console.log(`[PASS - LÙI ] ${bwdSummary.id} => Đích=${bwdSummary.target} (${bwdSummary.status}, CF=${bwdSummary.cfPct}%) | Thỏa=[${bwdSummary.satisfiedRules.join(", ")}] | Thiếu WHY=[${bwdSummary.missingFacts.join(", ")}]`);

  // Validate trên Cơ sở dữ liệu SQLite đầy đủ (56 bệnh, 202 luật) nếu tệp .db tồn tại
  const dbPath = path.join(ROOT, "co_so_du_lieu_y_te.db");
  if (fs.existsSync(dbPath)) {
    const { DatabaseSync } = require("node:sqlite");
    const db = new DatabaseSync(dbPath, { readOnly: true });
    const sqliteKB = {
      symptomGroups: db.prepare("SELECT ma_nhom as id, ten_nhom as name FROM nhom_trieu_chung").all(),
      symptoms: db.prepare("SELECT ma_trieu_chung as id, ma_nhom as groupId, ten_trieu_chung as name FROM trieu_chung").all(),
      diseases: db.prepare("SELECT ma_benh as id, ten_benh as name FROM danh_muc_benh").all(),
      rules: db.prepare("SELECT ma_luat as id, ten_luat as name, ma_benh_ket_luan as conclusion, he_so_tin_cay_luat as cf FROM tap_luat").all()
    };
    const prems = db.prepare("SELECT ma_luat as ruleId, ma_trieu_chung as symptomId FROM tien_de_luat").all();
    const premMap = new Map();
    prems.forEach(p => {
      if (!premMap.has(p.ruleId)) premMap.set(p.ruleId, []);
      premMap.get(p.ruleId).push(p.symptomId);
    });
    sqliteKB.rules = sqliteKB.rules.map(r => ({ ...r, premises: premMap.get(r.id) || [] }));
    db.close();

    // Lấy 1 luật mẫu đa tiền đề trực tiếp kết luận bệnh trong SQLite để validate xuyên suốt
    const sampleRule = sqliteKB.rules.find(r => sqliteKB.diseases.some(d => d.id === r.conclusion) && r.premises.length >= 2);
    if (sampleRule) {
      const syms = {};
      sampleRule.premises.forEach(p => { syms[p] = 1; });
      const resSql = validateCaBenhTienVaDoThi(ctx, sqliteKB, {
        id: `TC_SQLITE_${sampleRule.id}`,
        expectedDisease: sampleRule.conclusion,
        selectedSymptoms: syms
      });
      console.log(`[PASS - SQLITE KB (${sqliteKB.diseases.length} bệnh / ${sqliteKB.rules.length} luật)] ${resSql.id} => ${resSql.disease} | VET=[${resSql.vet.join(", ")}]`);
    }
  }

  console.log("----------------------------------------------------------------");
  console.log("TẤT CẢ TEST CASE ĐỐI CHIẾU CHẨN ĐOÁN <-> RPG <-> FPG ĐỀU ĐẠT!");
}

main();
