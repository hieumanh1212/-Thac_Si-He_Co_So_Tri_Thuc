/**
 * CÔNG CỤ SINH BỘ TRI THỨC Y TẾ TỪ DỮ LIỆU NGUỒN
 *
 * Cách dùng (chạy tại thư mục gốc dự án):
 *   node cong_cu/tao_tri_thuc/tao_tri_thuc.cjs            -> kiểm tra dữ liệu + mô phỏng ca kiểm thử (không ghi gì)
 *   node cong_cu/tao_tri_thuc/tao_tri_thuc.cjs --write    -> sinh tri_thuc_mac_dinh.js và co_so_du_lieu_y_te.sql
 *   node cong_cu/tao_tri_thuc/tao_tri_thuc.cjs --apply    -> --write + thay 5 bảng tri thức trong co_so_du_lieu_y_te.db
 */
const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.resolve(__dirname, "..", "..");
const NGUON = require("./nguon.cjs");
const { groups, symptoms, syndromes, aliases } = require("./trieu_chung.cjs");
const DISEASES = [
  ...require("./benh_truyen_nhiem.cjs"),
  ...require("./benh_noi_khoa_1.cjs"),
  ...require("./benh_noi_khoa_2.cjs")
];
const TEST_CASES = require("./ca_kiem_thu.cjs");

const SEVERITY = { N: "Bình thường", W: "Cảnh báo", D: "Nguy hiểm" };
const SYNDROME_GROUP = "group_syndrome";
const pad = (n, w) => String(n).padStart(w, "0");
const errors = [];
const warnings = [];

// ---------- 1. Ánh xạ khoá -> mã ----------
function buildSymptomIndex() {
  const index = new Map();
  symptoms.forEach(([key, groupId, name, sev, question], i) => {
    if (index.has(key)) errors.push(`Trùng khoá triệu chứng: ${key}`);
    if (!groups.some(g => g.id === groupId)) errors.push(`Triệu chứng ${key} thuộc nhóm không tồn tại: ${groupId}`);
    if (!SEVERITY[sev]) errors.push(`Triệu chứng ${key} có mức cảnh báo không hợp lệ: ${sev}`);
    index.set(key, { id: `S${pad(i + 1, 3)}`, name, groupId, sev, question });
  });
  syndromes.forEach((s, i) => {
    if (index.has(s.k)) errors.push(`Trùng khoá hội chứng: ${s.k}`);
    index.set(s.k, { id: `HC${pad(i + 1, 2)}`, name: s.n, groupId: SYNDROME_GROUP, sev: s.sev || "W", question: s.q, isIntermediate: true });
  });
  return index;
}

function resolvePremises(premiseStr, index, owner) {
  const keys = premiseStr.trim().split(/\s+/).map(k => aliases[k] || k);
  if (new Set(keys).size !== keys.length) errors.push(`${owner}: tiền đề bị lặp (${premiseStr})`);
  return keys.map(k => {
    const s = index.get(k);
    if (!s) { errors.push(`${owner}: khoá tiền đề không tồn tại "${k}"`); return { id: `?${k}`, name: k }; }
    return s;
  });
}

function sourceOf(key, owner) {
  const src = NGUON[key];
  if (!src) errors.push(`${owner}: nguồn không tồn tại "${key}"`);
  return src || { full: key, short: key };
}

// ---------- 2. Dựng tri thức ----------
const COLOR_BY_LEVEL = [
  [/rất|cấp cứu|tử vong|nguy kịch/i, "#ef4444"],
  [/nặng|nguy hiểm/i, "#f97316"],
  [/trung bình|mạn/i, "#f59e0b"],
  [/./, "#10b981"]
];
const colorOf = sev => COLOR_BY_LEVEL.find(([re]) => re.test(sev))[1];

function defaultQuestion(s) {
  const lower = `${s.name.charAt(0).toLowerCase()}${s.name.slice(1)}`;
  if (s.groupId === "G14") return `Kết quả xét nghiệm/thăm dò: ${lower}?`;
  if (s.groupId === "G15") return `Người bệnh thuộc nhóm: ${lower}?`;
  if (s.isIntermediate) return `Người bệnh có biểu hiện ${lower} không?`;
  return `Người bệnh có ${lower} không?`;
}

function formatRule(id, name, premises, conclusion, cf, srcShort) {
  const ifPart = premises.map(p => `${p.name} (${p.id})`).join(" AND ");
  return {
    id, name, premises: premises.map(p => p.id), conclusion: conclusion.id, cf,
    description: `IF ${ifPart} THEN ${conclusion.name} (${conclusion.id}) [CF = ${cf.toFixed(2)}] | Căn cứ: ${srcShort}`
  };
}

function buildKnowledgeBase() {
  const index = buildSymptomIndex();
  const rules = [];
  const nextRuleId = () => `R${pad(rules.length + 1, 3)}`;

  syndromes.forEach(s => {
    const target = index.get(s.k);
    const src = sourceOf(s.src, s.k);
    s.r.forEach(([premStr, cf, label]) => {
      const prem = resolvePremises(premStr, index, s.k);
      rules.push(formatRule(nextRuleId(), `Xác định ${s.n}${label ? ": " + label : ""}`, prem, target, cf, src.short));
    });
  });

  const diseaseKeys = new Set();
  const diseases = DISEASES.map((d, i) => {
    if (diseaseKeys.has(d.k)) errors.push(`Trùng khoá bệnh: ${d.k}`);
    diseaseKeys.add(d.k);
    const src = sourceOf(d.src, d.k);
    const disease = {
      id: `D${pad(i + 1, 3)}`, name: d.n, scientificName: d.sci, category: d.cat, severity: d.sev,
      color: colorOf(d.sev), description: d.desc, warningSigns: d.warn,
      recommendation: d.treat, treatment: d.treat, reference: src.full
    };
    d.r.forEach(([premStr, cf, label, srcKey]) => {
      if (!(cf > 0 && cf <= 1)) errors.push(`${d.k}: CF không hợp lệ ${cf}`);
      const prem = resolvePremises(premStr, index, d.k);
      const ruleSrc = srcKey ? sourceOf(srcKey, d.k) : src;
      rules.push(formatRule(nextRuleId(), `${d.n}${label ? ": " + label : ""}`, prem, disease, cf, ruleSrc.short));
    });
    return disease;
  });

  // Luật trùng tiền đề cho cùng kết luận
  const seen = new Set();
  rules.forEach(r => {
    const sig = `${r.conclusion}|${[...r.premises].sort().join(",")}`;
    if (seen.has(sig)) warnings.push(`Luật ${r.id} trùng tập tiền đề với luật khác cùng kết luận`);
    seen.add(sig);
  });

  const symptomList = [...index.values()].map(s => ({
    id: s.id, name: s.name, groupId: s.groupId,
    question: s.question || defaultQuestion(s),
    severity: SEVERITY[s.sev] || "Cảnh báo",
    ...(s.isIntermediate ? { isIntermediate: true } : {})
  }));

  const used = new Set(rules.flatMap(r => r.premises));
  symptomList.filter(s => !s.isIntermediate && !used.has(s.id)).forEach(s => warnings.push(`Triệu chứng không được luật nào dùng: ${s.id} ${s.name}`));

  const testCases = TEST_CASES.map((tc, i) => ({
    id: `TC${pad(i + 1, 2)}`, name: tc.name, patientInfo: tc.patientInfo,
    selectedSymptoms: Object.entries(tc.sym).map(([k, cf]) => {
      const s = index.get(k);
      if (!s) errors.push(`Ca kiểm thử "${tc.name}": khoá không tồn tại ${k}`);
      return { id: s ? s.id : k, cf };
    }),
    expectedDisease: (diseases[DISEASES.findIndex(d => d.k === tc.expect)] || {}).id || (errors.push(`Ca kiểm thử "${tc.name}": bệnh mong đợi không tồn tại ${tc.expect}`), tc.expect),
    clinicalNote: tc.note,
    ...(tc.chain ? { isChainingBenchmark: true } : {})
  }));

  const usedSources = [...new Set(DISEASES.map(d => d.src).concat(syndromes.map(s => s.src)))];
  return {
    metadata: {
      title: "Hệ Tri thức Chẩn đoán Bệnh đa chuyên khoa theo Hướng dẫn của Bộ Y tế",
      version: "2.0.0",
      author: "Học viên Cao học CNTT",
      institution: "Khoa CNTT - Học phần Hệ cơ sở tri thức",
      lastUpdated: new Date().toISOString().slice(0, 10),
      sources: usedSources.map(k => ({ key: k, document: NGUON[k] ? NGUON[k].full : k }))
    },
    symptomGroups: groups.map(g => ({ id: g.id, name: g.name, icon: g.icon, description: g.description || "" })),
    symptoms: symptomList,
    diseases,
    rules,
    testCases
  };
}

// ---------- 3. Mô phỏng suy diễn tiến (giống js/dong_co/suy_dien_tien.js) ----------
function simulate(kb, tc) {
  const wm = Object.fromEntries(tc.selectedSymptoms.map(s => [s.id, s.cf]));
  const fired = new Set();
  const diseaseCF = {};
  let changed = true;
  let cycles = 0;
  while (changed && cycles < 20) {
    changed = false; cycles++;
    const snap = { ...wm };
    for (const r of kb.rules) {
      if (fired.has(r.id)) continue;
      const cfs = r.premises.map(p => snap[p]);
      if (cfs.some(v => !(v > 0))) continue;
      fired.add(r.id); changed = true;
      const out = Math.min(...cfs) * r.cf;
      wm[r.conclusion] = wm[r.conclusion] === undefined ? out : wm[r.conclusion] + out - wm[r.conclusion] * out;
      if (r.conclusion.startsWith("D")) diseaseCF[r.conclusion] = wm[r.conclusion];
    }
  }
  return Object.entries(diseaseCF).sort((a, b) => b[1] - a[1]);
}

// ---------- 4. Sinh file ----------
function sqlValue(v) {
  if (v === null || v === undefined) return "NULL";
  if (typeof v === "number") return String(v);
  return `'${String(v).replace(/'/g, "''")}'`;
}

function knowledgeRows(kb) {
  const diseaseIds = new Set(kb.diseases.map(d => d.id));
  const dbRules = kb.rules.filter(r => diseaseIds.has(r.conclusion)); // FK: kết luận phải là bệnh
  return {
    nhom_trieu_chung: kb.symptomGroups.map(g => [g.id, g.name, g.icon, g.description]),
    trieu_chung: kb.symptoms.map(s => [s.id, s.groupId, s.name, s.question, s.severity]),
    danh_muc_benh: kb.diseases.map(d => [d.id, d.name, d.scientificName, d.category, d.severity, d.treatment, d.warningSigns, d.description, d.reference]),
    tap_luat: dbRules.map(r => [r.id, r.name, r.conclusion, r.cf, r.description]),
    tien_de_luat: dbRules.flatMap(r => r.premises.map(p => [r.id, p, "AND"]))
  };
}

const COLUMNS = {
  nhom_trieu_chung: "ma_nhom, ten_nhom, bieu_tuong, mo_ta",
  trieu_chung: "ma_trieu_chung, ma_nhom, ten_trieu_chung, cau_hoi_suy_dien_lui, muc_do_canh_bao",
  danh_muc_benh: "ma_benh, ten_benh, ten_khoa_hoc, nhom_benh, muc_do_nguy_hiem, huong_xu_tri, trieu_chung_canh_bao, mo_ta, nguon_tham_khao",
  tap_luat: "ma_luat, ten_luat, ma_benh_ket_luan, he_so_tin_cay_luat, mo_ta",
  tien_de_luat: "ma_luat, ma_trieu_chung, toan_tu_logic"
};
const TABLE_ORDER = ["nhom_trieu_chung", "trieu_chung", "danh_muc_benh", "tap_luat", "tien_de_luat"];

function writeDefaultKbFile(kb) {
  const header = `/**
 * CƠ SỞ TRI THỨC Y TẾ MẶC ĐỊNH (DEFAULT KNOWLEDGE BASE) - v${kb.metadata.version}
 * FILE ĐƯỢC SINH TỰ ĐỘNG bởi cong_cu/tao_tri_thuc/tao_tri_thuc.cjs - KHÔNG SỬA TAY.
 * Muốn thay đổi tri thức: sửa dữ liệu nguồn trong cong_cu/tao_tri_thuc/ rồi chạy lại công cụ.
 *
 * Quy mô: ${kb.symptomGroups.length} nhóm, ${kb.symptoms.length} triệu chứng/hội chứng, ${kb.diseases.length} bệnh, ${kb.rules.length} luật, ${kb.testCases.length} ca kiểm thử.
 * Nguồn: văn bản hướng dẫn chẩn đoán, điều trị của Bộ Y tế Việt Nam và hướng dẫn quốc tế (xem metadata.sources
 * và trường "reference" của từng bệnh, "Căn cứ" trong mô tả từng luật).
 */
`;
  const body = `const DEFAULT_KNOWLEDGE_BASE = ${JSON.stringify(kb, null, 2)};

// Export to window for browser usage
if (typeof window !== "undefined") {
  window.DEFAULT_KNOWLEDGE_BASE = DEFAULT_KNOWLEDGE_BASE;
}
`;
  fs.writeFileSync(path.join(ROOT, "js", "co_so_du_lieu", "tri_thuc_mac_dinh.js"), header + body, "utf8");
}

const DDL = `PRAGMA foreign_keys = ON;

DROP TABLE IF EXISTS tien_de_luat;
DROP TABLE IF EXISTS tap_luat;
DROP TABLE IF EXISTS trieu_chung;
DROP TABLE IF EXISTS nhom_trieu_chung;
DROP TABLE IF EXISTS danh_muc_benh;
DROP TABLE IF EXISTS lich_su_chan_doan;
DROP TABLE IF EXISTS nhat_ky_csdl;
DROP TABLE IF EXISTS lich_su_hoi_ai;

-- 1. Nhóm phân loại triệu chứng
CREATE TABLE nhom_trieu_chung (
    ma_nhom VARCHAR(20) PRIMARY KEY,
    ten_nhom NVARCHAR(100) NOT NULL,
    bieu_tuong VARCHAR(50) DEFAULT 'fa-notes-medical',
    mo_ta NVARCHAR(255)
);

-- 2. Triệu chứng / sự kiện (kể cả hội chứng trung gian HCxx)
CREATE TABLE trieu_chung (
    ma_trieu_chung VARCHAR(10) PRIMARY KEY,
    ma_nhom VARCHAR(20) NOT NULL,
    ten_trieu_chung NVARCHAR(150) NOT NULL,
    cau_hoi_suy_dien_lui NVARCHAR(255) NOT NULL,
    muc_do_canh_bao NVARCHAR(20) DEFAULT 'Bình thường',
    FOREIGN KEY (ma_nhom) REFERENCES nhom_trieu_chung(ma_nhom) ON DELETE CASCADE
);

-- 3. Danh mục bệnh (kết luận)
CREATE TABLE danh_muc_benh (
    ma_benh VARCHAR(10) PRIMARY KEY,
    ten_benh NVARCHAR(150) NOT NULL,
    ten_khoa_hoc NVARCHAR(150),
    nhom_benh NVARCHAR(50),
    muc_do_nguy_hiem NVARCHAR(50),
    huong_xu_tri NVARCHAR(500),
    trieu_chung_canh_bao NVARCHAR(500),
    mo_ta NVARCHAR(1000),
    nguon_tham_khao NVARCHAR(500)
);

-- 4. Tập luật sinh (chỉ luật kết luận ra bệnh; luật sinh hội chứng trung gian nằm trong tri_thuc_mac_dinh.js)
CREATE TABLE tap_luat (
    ma_luat VARCHAR(10) PRIMARY KEY,
    ten_luat NVARCHAR(150) NOT NULL,
    ma_benh_ket_luan VARCHAR(10) NOT NULL,
    he_so_tin_cay_luat REAL NOT NULL CHECK (he_so_tin_cay_luat > 0 AND he_so_tin_cay_luat <= 1.0),
    mo_ta NVARCHAR(255),
    FOREIGN KEY (ma_benh_ket_luan) REFERENCES danh_muc_benh(ma_benh) ON DELETE CASCADE
);

-- 5. Tiền đề luật (quan hệ N-N)
CREATE TABLE tien_de_luat (
    ma_luat VARCHAR(10) NOT NULL,
    ma_trieu_chung VARCHAR(10) NOT NULL,
    toan_tu_logic VARCHAR(10) DEFAULT 'AND',
    PRIMARY KEY (ma_luat, ma_trieu_chung),
    FOREIGN KEY (ma_luat) REFERENCES tap_luat(ma_luat) ON DELETE CASCADE,
    FOREIGN KEY (ma_trieu_chung) REFERENCES trieu_chung(ma_trieu_chung) ON DELETE CASCADE
);

-- 6. Lịch sử chẩn đoán
CREATE TABLE lich_su_chan_doan (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ma_phien VARCHAR(50) NOT NULL,
    thoi_gian TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    cac_trieu_chung_dau_vao TEXT NOT NULL,
    benh_chinh VARCHAR(150),
    he_so_tin_cay_chinh REAL,
    chi_tiet_ket_qua_json TEXT
);

-- 7. Nhật ký thao tác CSDL
CREATE TABLE nhat_ky_csdl (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    thoi_gian TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    loai_thao_tac VARCHAR(20) NOT NULL,
    ten_bang VARCHAR(50) NOT NULL,
    chi_tiet NVARCHAR(255)
);

-- 8. Lịch sử hỏi Trợ lý AI
CREATE TABLE lich_su_hoi_ai (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    thoi_gian TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    loai VARCHAR(20) NOT NULL,
    cau_hoi TEXT NOT NULL,
    tra_loi TEXT,
    tham_chieu_json TEXT,
    thanh_cong INTEGER NOT NULL DEFAULT 1,
    nha_cung_cap VARCHAR(20),
    model VARCHAR(80)
);
`;

function writeSqlFile(kb) {
  const rows = knowledgeRows(kb);
  let sql = `-- ============================================================================
-- HỆ CƠ SỞ TRI THỨC Y TẾ (MED-EXPERT) - SCRIPT KHỞI TẠO CSDL SQLITE CHUẨN 3NF
-- FILE ĐƯỢC SINH TỰ ĐỘNG bởi cong_cu/tao_tri_thuc/tao_tri_thuc.cjs - KHÔNG SỬA TAY.
-- Tri thức v${kb.metadata.version}: ${rows.nhom_trieu_chung.length} nhóm, ${rows.trieu_chung.length} triệu chứng, ${rows.danh_muc_benh.length} bệnh, ${rows.tap_luat.length} luật bệnh, ${rows.tien_de_luat.length} tiền đề.
-- ============================================================================

${DDL}
`;
  for (const t of TABLE_ORDER) {
    sql += `\n-- Dữ liệu bảng ${t}\n`;
    rows[t].forEach(r => { sql += `INSERT INTO ${t} (${COLUMNS[t]}) VALUES (${r.map(sqlValue).join(", ")});\n`; });
  }
  sql += `\nINSERT INTO nhat_ky_csdl (loai_thao_tac, ten_bang, chi_tiet) VALUES ('KHỞI_TẠO', 'toan_bo_csdl', 'Khởi tạo CSDL từ bộ tri thức v${kb.metadata.version}');\n`;
  fs.writeFileSync(path.join(ROOT, "js", "co_so_du_lieu", "co_so_du_lieu_y_te.sql"), sql, "utf8");
}

function applyToDatabase(kb) {
  const { DatabaseSync } = require("node:sqlite");
  const db = new DatabaseSync(path.join(ROOT, "co_so_du_lieu_y_te.db"));
  db.exec("PRAGMA foreign_keys = ON;");
  const rows = knowledgeRows(kb);
  db.exec("BEGIN");
  try {
    ["tien_de_luat", "tap_luat", "trieu_chung", "danh_muc_benh", "nhom_trieu_chung"].forEach(t => db.exec(`DELETE FROM ${t};`));
    for (const t of TABLE_ORDER) {
      const placeholders = COLUMNS[t].split(",").map(() => "?").join(", ");
      const stmt = db.prepare(`INSERT INTO ${t} (${COLUMNS[t]}) VALUES (${placeholders});`);
      rows[t].forEach(r => stmt.run(...r));
    }
    db.prepare("INSERT INTO nhat_ky_csdl (loai_thao_tac, ten_bang, chi_tiet) VALUES ('NẠP_LẠI', 'danh_muc_tri_thuc', ?);")
      .run(`Thay toàn bộ tri thức bằng bộ v${kb.metadata.version}: ${rows.danh_muc_benh.length} bệnh, ${rows.trieu_chung.length} triệu chứng, ${rows.tap_luat.length} luật`);
    db.exec("COMMIT");
  } catch (e) {
    db.exec("ROLLBACK");
    throw e;
  }
  const counts = Object.fromEntries(TABLE_ORDER.map(t => [t, db.prepare(`SELECT count(*) AS c FROM ${t}`).get().c]));
  db.close();
  return counts;
}

// ---------- 5. Chạy ----------
const kb = buildKnowledgeBase();
const intermediateRules = kb.rules.filter(r => r.conclusion.startsWith("HC")).length;
console.log(`Nhóm: ${kb.symptomGroups.length} | Triệu chứng: ${kb.symptoms.filter(s => !s.isIntermediate).length} | Hội chứng trung gian: ${syndromes.length} | Bệnh: ${kb.diseases.length}`);
console.log(`Luật: ${kb.rules.length} (bệnh: ${kb.rules.length - intermediateRules}, trung gian: ${intermediateRules}) | Ca kiểm thử: ${kb.testCases.length}`);
warnings.forEach(w => console.log("CẢNH BÁO:", w));
if (errors.length) {
  errors.forEach(e => console.log("LỖI:", e));
  process.exit(1);
}

let failed = 0;
kb.testCases.forEach(tc => {
  const ranking = simulate(kb, tc);
  const top = ranking[0];
  const ok = top && top[0] === tc.expectedDisease;
  if (!ok) failed++;
  const name = id => (kb.diseases.find(d => d.id === id) || {}).name;
  console.log(`${ok ? "ĐẠT " : "SAI "} ${tc.id} ${tc.name} -> ${top ? `${name(top[0])} ${(top[1] * 100).toFixed(1)}%` : "không có kết luận"}${ok ? "" : ` (mong đợi ${name(tc.expectedDisease)})`}`);
});
if (failed) { console.log(`${failed} ca kiểm thử chưa đạt`); process.exit(1); }

if (process.argv.includes("--write") || process.argv.includes("--apply")) {
  writeDefaultKbFile(kb);
  writeSqlFile(kb);
  console.log("Đã ghi js/co_so_du_lieu/tri_thuc_mac_dinh.js và js/co_so_du_lieu/co_so_du_lieu_y_te.sql");
}
if (process.argv.includes("--apply")) {
  console.log("Đã nạp vào co_so_du_lieu_y_te.db:", applyToDatabase(kb));
}
