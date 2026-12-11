/**
 * ============================================================================
 * PHỎNG ĐOÁN KHỚP MỘT PHẦN (PARTIAL MATCHING)
 * ============================================================================
 * Luật sinh chỉ KÍCH HOẠT khi đủ TẤT CẢ tiền đề. Khi người dùng mới mô tả được
 * 2-3 triệu chứng, động cơ suy diễn chưa kết luận được gì.
 *
 * Mô-đun này tìm, với mỗi bệnh, luật khớp được nhiều tiền đề nhất để đưa ra
 * "PHỎNG ĐOÁN – chưa đủ điều kiện kết luận" kèm các triệu chứng còn thiếu.
 *   - Không tạo CF mới, không thay thế kết luận của động cơ suy diễn.
 *   - "Mức khớp" = số tiền đề đã có / tổng số tiền đề của luật.
 */

const PHONG_DOAN_MAC_DINH = {
  toiDa: 3,            // số phỏng đoán tối đa
  soKhopToiThieu: 2,   // khớp từ 2 tiền đề trở lên ...
  tiLeToiThieu: 0.5    // ... hoặc khớp từ 50% tiền đề trở lên
};

function coTrieuChung(facts, ma) {
  return (Number(facts[ma]) || 0) > 0;
}

function danhGiaLuat(luat, facts) {
  const tienDe = luat.premises || [];
  const khop = tienDe.filter(ma => coTrieuChung(facts, ma));
  const thieu = tienDe.filter(ma => !coTrieuChung(facts, ma));
  return { luat, khop, thieu, tiLe: tienDe.length ? khop.length / tienDe.length : 0 };
}

// Chỉ xét luật kết luận ra BỆNH (bỏ luật ra hội chứng trung gian) và bệnh chưa được kết luận
function laLuatCanXet(luat, bangBenh, daKetLuan) {
  return bangBenh.has(luat.conclusion) && !daKetLuan.has(luat.conclusion);
}

// Đủ tiền đề thì đã là kết luận, không phải phỏng đoán; khớp quá ít thì bỏ
function laPhongDoanHopLe(danhGia, tuyChon) {
  if (danhGia.khop.length === 0 || danhGia.thieu.length === 0) return false;
  return danhGia.khop.length >= tuyChon.soKhopToiThieu || danhGia.tiLe >= tuyChon.tiLeToiThieu;
}

// Sắp xếp: tỉ lệ khớp cao hơn -> khớp nhiều tiền đề hơn -> CF luật cao hơn
function soSanhPhongDoan(a, b) {
  return (b.tiLe - a.tiLe)
    || (b.khop.length - a.khop.length)
    || ((Number(b.luat.cf) || 0) - (Number(a.luat.cf) || 0));
}

// Phỏng đoán chỉ dựa trên 1 triệu chứng (vd chỉ "sốt") dễ gây nhiễu:
// nếu đã có phỏng đoán khớp từ 2 triệu chứng trở lên thì bỏ các phỏng đoán khớp 1
function boPhongDoanYeu(danhSach) {
  const coPhongDoanManh = danhSach.some(d => d.khop.length >= 2);
  return coPhongDoanManh ? danhSach.filter(d => d.khop.length >= 2) : danhSach;
}

/**
 * @param {Object} kb tri thức hiện tại ({ rules, diseases })
 * @param {Object} facts { maTrieuChung: cf }
 * @param {Set<string>} daKetLuan mã bệnh đã được động cơ suy diễn kết luận (bỏ qua)
 * @param {Object} tuyChonRieng ghi đè PHONG_DOAN_MAC_DINH
 * @returns {Array<{benh, luat, khop: string[], thieu: string[], tiLe: number}>}
 */
function phongDoanKhopMotPhan(kb, facts, daKetLuan = new Set(), tuyChonRieng = {}) {
  const tuyChon = { ...PHONG_DOAN_MAC_DINH, ...tuyChonRieng };
  const bangBenh = new Map(((kb && kb.diseases) || []).map(d => [d.id, d]));
  const totNhatTheoBenh = new Map();

  for (const luat of (kb && kb.rules) || []) {
    if (!laLuatCanXet(luat, bangBenh, daKetLuan)) continue;
    const danhGia = danhGiaLuat(luat, facts);
    if (!laPhongDoanHopLe(danhGia, tuyChon)) continue;
    const hienCo = totNhatTheoBenh.get(luat.conclusion);
    if (!hienCo || soSanhPhongDoan(danhGia, hienCo) < 0) totNhatTheoBenh.set(luat.conclusion, danhGia);
  }

  return boPhongDoanYeu([...totNhatTheoBenh.values()])
    .sort(soSanhPhongDoan)
    .slice(0, tuyChon.toiDa)
    .map(danhGia => ({ benh: bangBenh.get(danhGia.luat.conclusion), ...danhGia }));
}

if (typeof window !== "undefined") {
  window.phongDoanKhopMotPhan = phongDoanKhopMotPhan;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = { phongDoanKhopMotPhan };
}
