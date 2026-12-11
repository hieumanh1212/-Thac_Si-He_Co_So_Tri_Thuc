/** Chạy: node --test kiem_thu_import_tri_thuc.js
 * Dùng đúng SheetJS 0.18.5 của ứng dụng; cache thư viện trong thư mục tạm.
 * Các ca kiểm thử dùng dữ liệu riêng, không ghi vào CSDL của dự án.
 */
const { test, before } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const vm = require("node:vm");
let XLSX;
before(async () => {
  const library = path.join(os.tmpdir(), "med-expert-xlsx-0.18.5.js");
  if (!fs.existsSync(library)) {
    const response = await fetch("https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js");
    if (!response.ok) throw new Error("Không tải được SheetJS để kiểm thử");
    fs.writeFileSync(library, await response.text());
  }
  XLSX = require(library);
});
const clone = value => JSON.parse(JSON.stringify(value));
const initialKB = {
  symptomGroups: [{ id: "group_fever", name: "Nhóm sốt" }],
  symptoms: [{ id: "S01", name: "Sốt", groupId: "group_fever" }, { id: "S02", name: "Ho", groupId: "group_fever" }],
  diseases: [{ id: "D01", name: "Bệnh A" }],
  rules: [{ id: "R01", name: "Luật A", premises: ["S01", "S02"], conclusion: "D01", cf: 0.8 }],
  testCases: []
};
function setup(db = null) {
  const storage = new Map(), notices = [], readers = [];
  const context = vm.createContext({
    XLSX, console: { error() {}, warn() {} }, Uint8Array,
    localStorage: {
      getItem: key => storage.get(key) ?? null,
      setItem: (key, value) => storage.set(key, value),
      removeItem: key => storage.delete(key)
    },
    document: { querySelector: () => null, querySelectorAll: () => [], getElementById: () => null },
    FileReader: class {
      constructor() { readers.push(this); }
      readAsArrayBuffer(file) { this.onload({ target: { result: file.buffer } }); }
    },
    ThongBao: Object.fromEntries(["canhBao", "thatBai", "thanhCong"].map(type => [type, message => notices.push({ type, message })]))
  });
  context.window = context;
  for (const file of ["mo_hinh_tri_thuc.js", "dieu_khien_tri_thuc.js"]) {
    vm.runInContext(fs.readFileSync(path.join(__dirname, "chuc_nang/quan_ly_tri_thuc", file), "utf8"), context);
  }
  const manager = new context.KnowledgeBaseManager();
  manager.kb = clone(initialKB);
  manager.db = db;
  const controller = Object.create(context.KBController.prototype);
  Object.assign(controller, {
    kbManager: manager, importScope: "rules", excelScope: "rules", importedParsedRows: [], catalogImportRows: [],
    renderImportPreviewTable() {}, jumpToError() {}, renderTables() {},
    resetSearchForTabChange() { this.renderTables(); },
    btnSubmitImport: { disabled: true }, btnValidateExcel: { disabled: true }, excelFileInput: { disabled: false },
    countValid: {}, countInvalid: {}, totalRowsBadge: {}, errorNavigatorGroup: { style: {} },
    modalImportExcel: { closed: false, classList: { remove() { controller.modalImportExcel.closed = true; } } }
  });
  return { manager, controller, context, storage, notices, readers };
}
function workbook(rows, sheetName = "Sheet1") {
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(rows), sheetName);
  return wb;
}
function symptom(id = "S99", name = "Triệu chứng mới") {
  return { "Mã Triệu Chứng": id, "Tên Triệu Chứng": name, "Tên Nhóm": "Nhóm sốt" };
}
function rule(id = "R99", premises = "S01", cf = "85%") {
  return { "Mã Luật": id, "Tên Luật Sinh": "Luật mới", "Mã Bệnh Kết Luận": "D01",
    "Danh Sách Mã Triệu Chứng": premises, "Hệ Số Tin Cậy (CF)": cf };
}
function select(controller, wb, scope) {
  controller.importScope = scope;
  controller.handleExcelFileSelect({ target: { files: [{ name: "du_lieu.xlsx", size: 100,
    buffer: XLSX.write(wb, { type: "buffer", bookType: "xlsx" }) }] } });
}
for (const [scope, row, key] of [
  ["symptoms", symptom(), "symptoms"],
  ["groups", { "Mã Nhóm": "G99", "Tên Nhóm": "Nhóm mới" }, "symptomGroups"],
  ["diseases", { "Mã Bệnh": "D99", "Tên Bệnh Học": "Bệnh mới", "Hướng Xử Trí & Phác Đồ": "Phác đồ mẫu" }, "diseases"],
  ["rules", rule(), "rules"]
]) {
  test(`File XLSX Sheet1: xem trước, kiểm tra, nạp ${scope}`, async () => {
    const saved = [];
    const { controller, manager, notices } = setup({ importFromKBObject: async kb => saved.push(clone(kb)) });
    select(controller, workbook([row]), scope);
    assert.equal(controller.btnValidateExcel.disabled, false);
    assert.equal(controller.btnSubmitImport.disabled, true);
    assert.equal(controller.validateImportData(), true);
    assert.equal(controller.btnSubmitImport.disabled, false);
    await controller.submitImportData();
    assert.equal(saved.length, 1);
    assert.equal(saved[0][key].length, initialKB[key].length + 1);
    assert.equal(manager.getKB()[key].length, saved[0][key].length);
    assert.equal(controller.modalImportExcel.closed, true);
    assert.equal(notices.at(-1).type, "thanhCong");
    if (scope === "diseases") assert.equal(saved[0].diseases.at(-1).treatment, "Phác đồ mẫu");
    if (scope === "symptoms") assert.equal(saved[0].symptoms.at(-1).groupId, "group_fever");
  });
}
for (const [scope, rows, pattern] of [
  ["symptoms", [symptom("s01", "Tên khác")], /Trùng mã/],
  ["symptoms", [symptom("S99", "  SỐT  ")], /Trùng tên/],
  ["groups", [{ "Mã Nhóm": "GROUP_FEVER", "Tên Nhóm": "Tên khác" }], /Trùng mã/],
  ["groups", [{ "Mã Nhóm": "G99", "Tên Nhóm": "NHÓM   SỐT" }], /Trùng tên/],
  ["diseases", [{ "Mã Bệnh": "d01", "Tên Bệnh": "Tên khác" }], /Trùng mã/],
  ["diseases", [{ "Mã Bệnh": "D99", "Tên Bệnh": "bệnh a" }], /Trùng tên/],
  ["symptoms", [symptom(), symptom("s99", "Tên khác")], /Trùng mã/],
  ["symptoms", [symptom(), symptom("S98", "TRIỆU CHỨNG MỚI")], /Trùng tên/],
  ["rules", [rule("r01")], /Trùng mã luật/],
  ["rules", [rule("R99", "S02, S01, S01")], /Trùng lặp tiền đề/],
  ["rules", [rule(), rule("R98")], /Trùng lặp tiền đề/],
  ["rules", [rule(), rule("r99", "S02")], /Trùng mã luật/]
]) {
  test(`Chặn trùng ${scope}: ${pattern} ${JSON.stringify(rows)}`, async () => {
    let writes = 0;
    const { controller, manager } = setup({ importFromKBObject: async () => { writes++; } });
    const wb = workbook(rows);
    select(controller, wb, scope);
    assert.equal(controller.validateImportData(), false);
    assert.equal(controller.btnSubmitImport.disabled, true);
    assert.match([...controller.importedParsedRows, ...controller.catalogImportRows].flatMap(row => row.errors).join("; "), pattern);
    await assert.rejects(manager.importExcel(wb, { scope }), pattern);
    assert.equal(writes, 0);
    assert.deepEqual(clone(manager.getKB()), initialKB);
  });
}
test("CSV không cần tên sheet chuẩn", async () => {
  const { manager } = setup();
  const csv = 'Mã Triệu Chứng,Tên Triệu Chứng,Tên Nhóm\nS99,Triệu chứng mới,Nhóm sốt';
  const result = await manager.importExcel(Buffer.from(csv, "utf8"), { scope: "symptoms" });
  assert.equal(result.importedSyms, 1);
});
test("XLS cũ đọc và nạp được", async () => {
  const { manager } = setup();
  const data = XLSX.write(workbook([rule()]), { type: "buffer", bookType: "biff8" });
  assert.equal((await manager.importExcel(data, { scope: "rules" })).importedRules, 1);
});
test("Cột tiếng Anh và sheet Symptoms dùng chung bộ đọc", async () => {
  const { manager } = setup();
  const wb = workbook([{ id: "S99", name: "New symptom", groupId: "GROUP_FEVER" }], "Symptoms");
  await manager.importExcel(wb, { scope: "symptoms" });
  assert.equal(manager.kb.symptoms.at(-1).groupId, "group_fever");
});
test("Không nhập nhầm danh mục khi chọn sai tab", () => {
  const { manager } = setup();
  assert.throws(() => manager.parseExcelWorkbook(workbook([symptom()]), { scope: "diseases" }), /Không tìm thấy/);
});
test("Phát hiện trùng giữa nhiều sheet cùng danh mục", async () => {
  const { manager } = setup();
  const wb = workbook([symptom()], "TRIEU_CHUNG_1");
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet([symptom()]), "TRIEU_CHUNG_2");
  await assert.rejects(manager.importExcel(wb, { scope: "symptoms" }), /Trùng mã/);
});
test("Kiểm tra quan hệ nhóm và báo đúng dòng Excel sau dòng trống", () => {
  const { manager } = setup();
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([
    ["Mã Triệu Chứng", "Tên Triệu Chứng", "Mã Nhóm"], [], ["S99", "Mới", "KHONG_CO"]
  ]), "Sheet1");
  const parsed = manager.parseExcelWorkbook(wb, { scope: "symptoms" });
  assert.equal(manager.validateExcelRows(parsed), false);
  assert.equal(parsed.catalog[0].rowNumber, 3);
  assert.match(parsed.catalog[0].errors.join(" "), /không tồn tại/);
});
test("CF: phần trăm, dấu phẩy và giới hạn 0.01", () => {
  const { manager } = setup();
  for (const [input, expected, valid] of [["1%", 0.01, true], ["0,85", 0.85, true], ["85", 0.85, true], ["0.005", 0.005, false], ["abc", NaN, false], ["", null, false]]) {
    const parsed = manager.parseExcelWorkbook(workbook([rule("R99", "S01", input)]), { scope: "rules" });
    assert.equal(parsed.rules[0].cf, expected);
    assert.equal(manager.validateExcelRows(parsed), valid);
  }
});
test("Nạp đồng thời nhóm, triệu chứng, bệnh và luật tham chiếu mới", async () => {
  const { manager } = setup();
  const wb = workbook([{ "Mã Nhóm": "G99", "Tên Nhóm": "Nhóm mới" }], "NHOM_TRIEU_CHUNG");
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet([{ ...symptom(), "Tên Nhóm": "Nhóm mới" }]), "TRIEU_CHUNG");
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet([{ "Mã Bệnh": "D99", "Tên Bệnh": "Bệnh mới" }]), "DANH_MUC_BENH");
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet([{ ...rule("R99", "s99"), "Mã Bệnh Kết Luận": "Bệnh mới" }]), "TAP_LUAT");
  assert.deepEqual(clone(await manager.importExcel(wb)), { importedRules: 1, importedSyms: 1, importedDiseases: 1, importedGroups: 1 });
  assert.equal(manager.kb.symptoms.at(-1).groupId, "G99");
  assert.equal(manager.kb.rules.at(-1).conclusion, "D99");
});
test("Lưu thất bại: giữ modal, khôi phục dữ liệu, không ghi cache hoặc báo thành công", async () => {
  const { manager, controller, storage, notices } = setup({ importFromKBObject: async () => { throw new Error("Mất kết nối"); } });
  storage.set(manager.STORAGE_KEY, JSON.stringify(initialKB));
  select(controller, workbook([rule()]), "rules");
  controller.validateImportData();
  notices.length = 0;
  await controller.submitImportData();
  assert.deepEqual(clone(manager.kb), initialKB);
  assert.deepEqual(JSON.parse(storage.get(manager.STORAGE_KEY)), initialKB);
  assert.equal(controller.modalImportExcel.closed, false);
  assert.equal(notices.some(notice => notice.type === "thanhCong"), false);
  assert.equal(notices.at(-1).type, "thatBai");
  assert.equal(controller.btnSubmitImport.disabled, false);
});
test("Cache đầy sau khi CSDL lưu thành công vẫn ghi nhận đúng kết quả", async () => {
  let writes = 0;
  const { manager, context } = setup({ importFromKBObject: async () => { writes++; } });
  context.localStorage.setItem = () => { throw new Error("QuotaExceededError"); };
  assert.equal((await manager.importExcel(workbook([rule()]), { scope: "rules" })).importedRules, 1);
  assert.equal(writes, 1);
});
test("Chặn bản ghi trùng xuất hiện sau khi đã kiểm tra", async () => {
  let writes = 0;
  const { manager, controller } = setup({ importFromKBObject: async () => { writes++; } });
  select(controller, workbook([symptom()]), "symptoms");
  assert.equal(controller.validateImportData(), true);
  manager.kb.symptoms.push({ id: "S99", name: "Tên khác", groupId: "group_fever" });
  await controller.submitImportData();
  assert.equal(writes, 0);
  assert.equal(controller.btnSubmitImport.disabled, true);
});
test("Bấm nạp hai lần chỉ ghi một lần", async () => {
  let writes = 0, release;
  const pending = new Promise(resolve => { release = resolve; });
  const { controller } = setup({ importFromKBObject: async () => { writes++; await pending; } });
  select(controller, workbook([rule()]), "rules");
  controller.validateImportData();
  const first = controller.submitImportData();
  await controller.submitImportData();
  release();
  await first;
  assert.equal(writes, 1);
});
test("DatabaseEngine chuyển lỗi HTTP/JSON/network lên hàm gọi", async () => {
  const { context } = setup();
  vm.runInContext(fs.readFileSync(path.join(__dirname, "js/co_so_du_lieu/dong_co_csdl.js"), "utf8"), context);
  const engine = new context.DatabaseEngine();
  engine.isServerMode = true;
  engine.apiBase = "/api";
  for (const response of [{ ok: false, json: async () => ({ ok: false, error: "Lỗi SQLite" }) }, { ok: true, json: async () => ({ ok: false, error: "Lỗi SQLite" }) }]) {
    context.fetch = async () => response;
    await assert.rejects(engine.put("tap_luat", {}), /Lỗi SQLite/);
  }
  context.fetch = async () => { throw new Error("Mất mạng"); };
  await assert.rejects(engine.put("tap_luat", {}), /Mất mạng/);
  context.fetch = async () => ({ ok: true, json: async () => ({ ok: true }) });
  assert.equal(await engine.put("tap_luat", { id: "R99" }), "R99");
});

test("Tích hợp máy chủ thật: nạp, đọc lại SQLite và chặn nhập lại", async t => {
  const { spawn } = require("node:child_process");
  const net = require("node:net");
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), "med-expert-import-test-"));
  const probe = net.createServer();
  await new Promise(resolve => probe.listen(0, "127.0.0.1", resolve));
  const port = probe.address().port;
  await new Promise(resolve => probe.close(resolve));
  fs.copyFileSync(path.join(__dirname, "may_chu.js"), path.join(directory, "may_chu.js"));
  fs.cpSync(path.join(__dirname, "dich_vu_ai"), path.join(directory, "dich_vu_ai"), { recursive: true });
  fs.mkdirSync(path.join(directory, "js/co_so_du_lieu"), { recursive: true });
  fs.copyFileSync(path.join(__dirname, "js/co_so_du_lieu/co_so_du_lieu_y_te.sql"), path.join(directory, "js/co_so_du_lieu/co_so_du_lieu_y_te.sql"));
  const server = spawn(process.execPath, ["may_chu.js"], {
    cwd: directory, env: { ...process.env, PORT: String(port) }, windowsHide: true, stdio: ["ignore", "pipe", "pipe"]
  });
  t.after(async () => {
    if (server.exitCode === null) {
      const exited = new Promise(resolve => server.once("exit", resolve));
      server.kill();
      await exited;
    }
    const target = path.resolve(directory);
    if (!target.startsWith(path.resolve(os.tmpdir()) + path.sep) || !path.basename(target).startsWith("med-expert-import-test-")) {
      throw new Error("Thư mục dọn kiểm thử nằm ngoài vùng tạm");
    }
    fs.rmSync(target, { recursive: true, force: true });
  });
  await new Promise((resolve, reject) => {
    let output = "";
    const timeout = setTimeout(() => reject(new Error(`Máy chủ không khởi động: ${output}`)), 10000);
    server.stdout.on("data", data => {
      output += data.toString();
      if (output.includes(`http://localhost:${port}`)) { clearTimeout(timeout); resolve(); }
    });
    server.stderr.on("data", data => { output += data.toString(); });
    server.once("error", error => { clearTimeout(timeout); reject(error); });
    server.once("exit", code => { clearTimeout(timeout); reject(new Error(`Máy chủ dừng (${code}): ${output}`)); });
  });
  const base = `http://127.0.0.1:${port}/api`;
  const { manager, context } = setup();
  context.fetch = fetch;
  vm.runInContext(fs.readFileSync(path.join(__dirname, "js/co_so_du_lieu/dong_co_csdl.js"), "utf8"), context);
  const engine = new context.DatabaseEngine();
  engine.isServerMode = true;
  engine.apiBase = base;
  manager.db = engine;
  manager.kb = await (await fetch(`${base}/kb`)).json();
  const wb = workbook([{ "Mã Nhóm": "G_IMPORT_99", "Tên Nhóm": "Nhóm kiểm thử import" }], "NHOM_TRIEU_CHUNG");
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet([{ "Mã Triệu Chứng": "S_IMPORT_99", "Tên Triệu Chứng": "Triệu chứng kiểm thử import", "Mã Nhóm": "G_IMPORT_99" }]), "TRIEU_CHUNG");
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet([{ "Mã Bệnh": "D_IMPORT_99", "Tên Bệnh": "Bệnh kiểm thử import" }]), "DANH_MUC_BENH");
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet([{ ...rule("R_IMPORT_99", "S_IMPORT_99"), "Mã Bệnh Kết Luận": "D_IMPORT_99" }]), "TAP_LUAT");
  assert.deepEqual(clone(await manager.importExcel(wb)), { importedRules: 1, importedSyms: 1, importedDiseases: 1, importedGroups: 1 });
  const actual = await (await fetch(`${base}/kb`)).json();
  assert.equal(actual.symptomGroups.find(row => row.id === "G_IMPORT_99").name, "Nhóm kiểm thử import");
  assert.equal(actual.symptoms.find(row => row.id === "S_IMPORT_99").groupId, "G_IMPORT_99");
  const importedRule = actual.rules.find(row => row.id === "R_IMPORT_99");
  assert.equal(importedRule.conclusion, "D_IMPORT_99");
  assert.deepEqual(importedRule.premises, ["S_IMPORT_99"]);
  await assert.rejects(manager.importExcel(wb), /Trùng mã/);
  await assert.rejects(engine.put("tap_luat", { id: "R_BAD", conclusion: "D01", cf: 0 }), /không hợp lệ/);
  const after = await (await fetch(`${base}/kb`)).json();
  assert.equal(after.rules.length, actual.rules.length);
  assert.equal(after.symptoms.length, actual.symptoms.length);
});
test("Tệp mẫu ở cả bốn tab hợp lệ với bộ tri thức hiện tại (mã D001/S001)", async () => {
  const { manager, context } = setup();
  vm.runInContext(fs.readFileSync(path.join(__dirname, "js/co_so_du_lieu/tri_thuc_mac_dinh.js"), "utf8"), context);
  manager.kb = clone(context.DEFAULT_KNOWLEDGE_BASE);
  let captured;
  context.XLSX = { ...XLSX, writeFile: wb => { captured = wb; } };
  for (const scope of ["rules", "symptoms", "diseases", "groups", "all"]) {
    manager.downloadExcelTemplate(scope);
    const parsed = manager.parseExcelWorkbook(captured, { scope });
    assert.equal(manager.validateExcelRows(parsed), true, `${scope}: ${JSON.stringify([...parsed.rules, ...parsed.catalog].map(row => row.errors))}`);
  }
  manager.downloadExcelTemplate("symptoms");
  await manager.importExcel(captured, { scope: "symptoms" });
  manager.downloadExcelTemplate("symptoms");
  assert.equal(manager.validateExcelRows(manager.parseExcelWorkbook(captured, { scope: "symptoms" })), true);
});
test("Chọn hai tệp liên tiếp: kết quả tệp cũ không ghi đè tệp mới", () => {
  const { controller, context } = setup();
  const pending = [];
  context.FileReader = class { readAsArrayBuffer(file) { this.file = file; pending.push(this); } };
  select(controller, workbook([rule("R98")]), "rules");
  select(controller, workbook([rule("R99")]), "rules");
  pending[1].onload({ target: { result: pending[1].file.buffer } });
  pending[0].onload({ target: { result: pending[0].file.buffer } });
  assert.equal(controller.importedParsedRows[0].id, "R99");
});
test("Lỗi đọc tệp giữ nút nạp bị khóa và báo lỗi rõ ràng", () => {
  const { controller, context, notices } = setup();
  context.FileReader = class { readAsArrayBuffer() { this.onerror(); } };
  select(controller, workbook([rule()]), "rules");
  assert.equal(controller.btnSubmitImport.disabled, true);
  assert.equal(controller.btnValidateExcel.disabled, true);
  assert.equal(notices.at(-1).type, "thatBai");
  assert.equal(controller.importedParsedRows.length, 0);
});