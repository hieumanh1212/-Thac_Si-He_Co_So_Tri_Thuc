/**
 * TRÌNH DEBUG CHI TIẾT QUÁ TRÌNH SUY DIỄN TRÊN ĐỒ THỊ (RPG & FPG)
 * Hiển thị từng chu kỳ: biến thiên TG (mới sinh), THOA, VET, R còn lại,
 * ngăn xếp mục tiêu con / quay lui (Suy diễn Lùi), hàm lượng giá từng ứng viên,
 * phân tích độ phân nhánh Slide 14-15 và dữ liệu JSON thô.
 */
class InferenceDebugger {
  constructor(options = {}) {
    this.container = options.container || null;
    this.graphType = (options.graphType || "rpg").toUpperCase();
    this.onJumpStep = typeof options.onJumpStep === "function" ? options.onJumpStep : null;
    this.onClose = typeof options.onClose === "function" ? options.onClose : null;
    this.opened = false;
    this.lastPayload = null;
  }

  isOpen() {
    return this.opened;
  }

  setOpen(open) {
    this.opened = !!open;
    if (this.container) {
      this.container.style.display = this.opened ? "block" : "none";
    }
    if (this.opened && this.lastPayload) {
      this.render(this.lastPayload);
    }
  }

  toggle() {
    this.setOpen(!this.opened);
    return this.opened;
  }

  _escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  _formatPills(items, options = {}) {
    const arr = Array.isArray(items) ? items : [];
    if (arr.length === 0) {
      return `<span style="color: var(--text-muted); font-family: monospace;">&empty;</span>`;
    }
    const highlightSet = options.highlightSet || new Set();
    const limit = options.limit || 0;
    const shown = limit > 0 && arr.length > limit ? arr.slice(0, limit) : arr;

    const html = shown.map(item => {
      const isHi = highlightSet.has(item);
      const borderColor = isHi ? (options.hiBorder || "#10b981") : "var(--border-color)";
      const bg = isHi ? (options.hiBg || "rgba(16, 185, 129, 0.2)") : "rgba(148, 163, 184, 0.08)";
      const color = isHi ? (options.hiColor || "#10b981") : "var(--text-primary)";
      const suffix = isHi && options.hiTag ? ` ${options.hiTag}` : "";
      const title = options.facts && options.facts[item] ? this._escapeHtml(options.facts[item].name || item) : "";
      return `<code title="${title}" style="display:inline-block; padding:1px 6px; margin:2px 3px 2px 0; border-radius:4px; border:1px solid ${borderColor}; background:${bg}; color:${color}; font-size:0.78rem; font-weight:${isHi ? "700" : "500"};">${this._escapeHtml(item)}${suffix}</code>`;
    }).join("");

    if (limit > 0 && arr.length > limit) {
      return `${html}<span style="font-size:0.75rem; color:var(--text-muted); margin-left:4px;">… (+${arr.length - limit} mục nữa)</span>`;
    }
    return html;
  }

  render(payload) {
    this.lastPayload = payload;
    if (!this.container || !this.opened) return;

    if (!payload || !payload.simulationResult || !Array.isArray(payload.simulationResult.steps) || payload.simulationResult.steps.length === 0) {
      this.container.innerHTML = `
        <div class="card" style="padding: 1rem 1.25rem; border: 1px solid rgba(168, 85, 247, 0.45);">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <strong><i class="fa-solid fa-bug" style="color:#a855f7;"></i> Debugger Suy Diễn (${this.graphType})</strong>
            <button type="button" class="btn-secondary" data-dbg-action="close" style="padding:0.25rem 0.6rem; font-size:0.78rem;">Đóng</button>
          </div>
          <p style="margin:0.6rem 0 0; font-size:0.85rem; color:var(--text-secondary);">Chưa có dữ liệu mô phỏng để debug. Hãy chọn ca bệnh hợp lệ.</p>
        </div>
      `;
      this._bindEvents(0, 0);
      return;
    }

    const {
      clinicalCase = {},
      mode = "forward",
      conflictStrategy = "heuristic",
      simulationResult,
      currentStepIndex = 0,
      directionInfo = null,
      facts = {}
    } = payload;

    const steps = simulationResult.steps;
    const safeIdx = Math.max(0, Math.min(currentStepIndex, steps.length - 1));
    const step = steps[safeIdx];
    const prevStep = safeIdx > 0 ? steps[safeIdx - 1] : null;

    const prevTgSet = new Set((prevStep && prevStep.TG) || []);
    const gtSet = new Set(clinicalCase.gt || []);
    const newlyAddedFacts = new Set((step.TG || []).filter(f => !prevTgSet.has(f)));
    const selectedIdsInStep = Array.isArray(step.selectedRules) && step.selectedRules.length > 0
      ? step.selectedRules
      : (step.selectedRule ? [step.selectedRule] : []);
    const newlySelectedRuleSet = new Set(selectedIdsInStep);
    const isBackwardSubMode = mode === "backward" || (simulationResult && simulationResult.diagnosisSubMode === "backward") || step.diagnosisSubMode === "backward";

    const modeLabelMap = {
      diagnosis: isBackwardSubMode ? "Kết quả Chẩn đoán (Lùi WHY/CF)" : "Kết quả Chẩn đoán (Tiến MYCIN CF)",
      forward: "Suy diễn Tiến (Slide lý thuyết)",
      backward: "Suy diễn Lùi (Slide lý thuyết)"
    };
    const strategyLabel = mode === "diagnosis" ? (isBackwardSubMode ? "Kiểm chứng nhánh Chẩn đoán" : "MYCIN CF theo chu kỳ") : conflictStrategy;
    const isSuccess = !!simulationResult.isGoalReached;

    const timelineHtml = steps.map((st, idx) => {
      const isCurrent = idx === safeIdx;
      const isBacktrack = st.message && st.message.includes("Quay lui");
      const stRules = Array.isArray(st.selectedRules) && st.selectedRules.length > 0
        ? st.selectedRules
        : (st.selectedRule ? [st.selectedRule] : []);
      const rulesSummary = stRules.length > 2 ? `${stRules.slice(0, 2).join(",")}…(+${stRules.length - 2})` : stRules.join(",");
      const label = st.cycle === 0 ? "KT" : `C${st.cycle}${rulesSummary ? `: ${rulesSummary}` : ""}`;
      let style = "padding: 0.25rem 0.55rem; font-size: 0.76rem; border-radius: 5px; cursor: pointer; border: 1px solid var(--border-color); background: transparent; color: var(--text-secondary); font-family: monospace;";
      if (isCurrent) {
        style = "padding: 0.25rem 0.6rem; font-size: 0.76rem; border-radius: 5px; cursor: pointer; border: 1px solid #a855f7; background: rgba(168, 85, 247, 0.24); color: #d8b4fe; font-weight: 700; font-family: monospace;";
      } else if (isBacktrack) {
        style = "padding: 0.25rem 0.55rem; font-size: 0.76rem; border-radius: 5px; cursor: pointer; border: 1px solid rgba(249, 115, 22, 0.5); background: rgba(249, 115, 22, 0.12); color: #fb923c; font-family: monospace;";
      } else if (st.isGoalReached) {
        style = "padding: 0.25rem 0.55rem; font-size: 0.76rem; border-radius: 5px; cursor: pointer; border: 1px solid rgba(16, 185, 129, 0.5); background: rgba(16, 185, 129, 0.12); color: #10b981; font-family: monospace;";
      }
      return `<button type="button" data-dbg-step="${idx}" style="${style}" title="${this._escapeHtml(st.message || label)}">${this._escapeHtml(label)}${st.isGoalReached && st.cycle > 0 ? " ✓" : ""}${isBacktrack ? " ↩" : ""}</button>`;
    }).join("");

    const evaluations = Array.isArray(step.evaluations) ? step.evaluations : [];
    const evalRowsHtml = evaluations.length > 0
      ? evaluations.map((ev, idx) => {
        const isSelected = newlySelectedRuleSet.has(ev.ruleId);
        const rObj = ev.rule || {};
        const prems = Array.isArray(rObj.premises) ? rObj.premises.join(" ∧ ") : "-";
        const conc = ev.conclusion || rObj.conclusion || "-";
        const kcVal = ev.kc === Infinity || ev.kc === undefined ? "∞" : ev.kc;
        const baseMetric = ev.formulaStr
          ? this._escapeHtml(ev.formulaStr)
          : (isBackwardSubMode ? `h = ${kcVal}` : `ĥ = ${kcVal}`);
        const cfSuffix = ev.outputCF !== undefined ? ` <span style="color:#10b981;">[CF=${Number(ev.outputCF).toFixed(4)}]</span>` : "";
        const formulaText = `${baseMetric}${ev.formulaStr && String(ev.formulaStr).includes("CF(") ? "" : cfSuffix}`;
        const missingArr = Array.isArray(ev.missingPremises) ? ev.missingPremises : [];
        let statusHtml = `<span style="color:var(--text-secondary);">Ứng viên</span>`;
        if (isSelected) {
          statusHtml = `<span style="color:#10b981; font-weight:700;">⚡ ĐƯỢC CHỌN</span>`;
        } else if (ev.hasDeadLeaf) {
          statusHtml = `<span style="color:#f97316;">⚠ Có lá chết</span>`;
        }

        return `
            <tr style="${isSelected ? "background: rgba(16, 185, 129, 0.12);" : ""}">
              <td style="text-align:center; font-family:monospace;">${idx + 1}</td>
              <td><strong style="font-family:monospace; color:${isSelected ? "#10b981" : "#38bdf8"};">${this._escapeHtml(ev.ruleId)}</strong></td>
              <td style="font-family:monospace; font-size:0.78rem;">{${this._escapeHtml(prems)}} &rarr; <strong>${this._escapeHtml(conc)}</strong></td>
              <td style="font-family:monospace; font-size:0.78rem;">
                ${formulaText}
                ${missingArr.length > 0 ? `<div style="color:#fb923c; font-size:0.72rem;">Thiếu: {${this._escapeHtml(missingArr.join(", "))}}</div>` : ""}
              </td>
              <td style="text-align:center; font-size:0.78rem;">${statusHtml}</td>
            </tr>
          `;
      }).join("")
      : `<tr><td colspan="5" style="text-align:center; color:var(--text-muted); font-size:0.8rem;">Chu kỳ khởi tạo — chưa xét xung đột tập THOA</td></tr>`;

    const directionCardHtml = directionInfo
      ? `
        <div style="padding: 0.65rem 0.85rem; border-radius: 8px; border: 1px solid var(--border-color); background: rgba(168, 85, 247, 0.06); font-size: 0.8rem; line-height: 1.55;">
          <div style="font-weight: 700; color: #c084fc; margin-bottom: 0.25rem;">
            <i class="fa-solid fa-compass"></i> Độ phân nhánh (Slide 14–15): ${this._escapeHtml(directionInfo.direction)} (${this._escapeHtml(directionInfo.ruleCode)})
          </div>
          <div>
            Tiến: <code>b_t = ${directionInfo.bt}</code> (TB: <code>${directionInfo.btAvg}</code>) •
            Lùi: <code>b_l = ${directionInfo.bl}</code> (TB: <code>${directionInfo.blAvg}</code>) •
            <code>#GT = ${directionInfo.gtCount}</code>, <code>#KL = ${directionInfo.klCount}</code>
          </div>
          <div style="color: var(--text-secondary); margin-top: 2px;">${this._escapeHtml(directionInfo.reason)}</div>
        </div>
      `
      : "";

    const backwardExtraHtml = isBackwardSubMode
      ? `
        <div style="margin-top: 0.55rem; padding: 0.6rem 0.8rem; border-radius: 8px; border: 1px solid rgba(249, 115, 22, 0.35); background: rgba(249, 115, 22, 0.07); font-size: 0.8rem;">
          <div><strong>Đích đang xét (currentGoal):</strong> <code>${this._escapeHtml(step.currentGoal || "Hoàn tất")}</code></div>
          <div style="margin-top: 4px;"><strong>Ngăn xếp đích con (Goal Stack):</strong> ${this._formatPills(step.GOALS || [])}</div>
          <div style="margin-top: 4px;"><strong>Dữ kiện thiếu / WHY (MISSING):</strong> ${this._formatPills(step.MISSING || [], { highlightSet: new Set(step.MISSING || []), hiBorder: "#f97316", hiBg: "rgba(249, 115, 22, 0.18)", hiColor: "#fb923c" })}</div>
        </div>
      `
      : "";

    const rawStepSnapshot = {
      cycle: step.cycle,
      stepName: step.stepName,
      mode: step.mode || mode,
      diagnosisSubMode: step.diagnosisSubMode || undefined,
      strategy: strategyLabel,
      currentGoal: step.currentGoal || null,
      selectedRule: step.selectedRule || null,
      selectedRules: selectedIdsInStep.length > 0 ? selectedIdsInStep : undefined,
      THOA: step.THOA || [],
      VET: step.VET || [],
      TG: step.TG || [],
      GOALS: step.GOALS || undefined,
      MISSING: step.MISSING || undefined,
      R_remaining_count: (step.R || []).length,
      isGoalReached: !!step.isGoalReached,
      message: step.message || ""
    };

    this.container.innerHTML = `
      <div class="card" style="padding: 1rem 1.25rem; border: 1.5px solid rgba(168, 85, 247, 0.55); box-shadow: 0 8px 24px rgba(15, 23, 42, 0.25);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.65rem; padding-bottom:0.7rem; border-bottom:1px solid var(--border-color);">
          <div style="display:flex; align-items:center; gap:0.6rem; flex-wrap:wrap;">
            <strong style="font-size:0.95rem; color:#c084fc;"><i class="fa-solid fa-bug"></i> DEBUGGER SUY DIỄN (${this.graphType})</strong>
            <span class="stat-pill">${this._escapeHtml(modeLabelMap[mode] || mode)}</span>
            <span class="stat-pill">Chiến lược: <code>${this._escapeHtml(strategyLabel)}</code></span>
            <span class="stat-pill ${isSuccess ? "success" : "warning"}">
              Kết quả toàn cục: ${isSuccess ? `Đúng (Đạt KL sau ${simulationResult.totalCycles ?? steps.length - 1} chu kỳ)` : `Chưa đạt KL (${simulationResult.status || "Sai"})`}
            </span>
          </div>

          <div style="display:flex; align-items:center; gap:0.35rem; flex-wrap:wrap;">
            <button type="button" class="btn-secondary" data-dbg-action="first" ${safeIdx === 0 ? "disabled" : ""} style="padding:0.28rem 0.55rem; font-size:0.78rem;" title="Về khởi tạo (KT)">|&lt;</button>
            <button type="button" class="btn-secondary" data-dbg-action="prev" ${safeIdx === 0 ? "disabled" : ""} style="padding:0.28rem 0.55rem; font-size:0.78rem;" title="Lùi 1 chu kỳ">&lt;</button>
            <span style="font-family:monospace; font-size:0.8rem; font-weight:700; padding:0 0.45rem;">Bước ${safeIdx} / ${steps.length - 1}</span>
            <button type="button" class="btn-secondary" data-dbg-action="next" ${safeIdx >= steps.length - 1 ? "disabled" : ""} style="padding:0.28rem 0.55rem; font-size:0.78rem;" title="Tiến 1 chu kỳ">&gt;</button>
            <button type="button" class="btn-secondary" data-dbg-action="last" ${safeIdx >= steps.length - 1 ? "disabled" : ""} style="padding:0.28rem 0.55rem; font-size:0.78rem;" title="Tới chu kỳ cuối">&gt;|</button>
            <button type="button" class="btn-secondary" data-dbg-action="copy" style="padding:0.28rem 0.6rem; font-size:0.78rem;" title="Sao chép JSON trace bước hiện tại"><i class="fa-regular fa-copy"></i> Copy JSON</button>
            <button type="button" class="btn-secondary" data-dbg-action="close" style="padding:0.28rem 0.6rem; font-size:0.78rem;" title="Ẩn Debug"><i class="fa-solid fa-xmark"></i></button>
          </div>
        </div>

        <div style="display:flex; align-items:center; gap:0.4rem; flex-wrap:wrap; margin:0.7rem 0;">
          <span style="font-size:0.78rem; font-weight:700; color:var(--text-secondary); margin-right:0.25rem;">Dòng thời gian:</span>
          ${timelineHtml}
        </div>

        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap:0.85rem;">
          <div>
            <div style="padding: 0.65rem 0.85rem; border-radius: 8px; border: 1px solid var(--border-color); background: rgba(56, 189, 248, 0.06); font-size: 0.82rem; line-height: 1.5; margin-bottom: 0.55rem;">
              <div style="font-weight: 700; color: #38bdf8; margin-bottom: 0.25rem;">
                <i class="fa-solid fa-terminal"></i> Diễn giải ${this._escapeHtml(step.stepName || `Chu kỳ ${step.cycle}`)}
              </div>
              <div>${this._escapeHtml(step.message || "Đang ở trạng thái khởi tạo.")}</div>
              ${step.isGoalReached ? `<div style="color:#10b981; font-weight:700; margin-top:4px;">✓ Đã đạt tập kết luận mục tiêu KL!</div>` : ""}
            </div>

            ${directionCardHtml}
            ${backwardExtraHtml}

            <div style="margin-top: 0.55rem; padding: 0.65rem 0.85rem; border-radius: 8px; border: 1px solid var(--border-color); font-size: 0.8rem; line-height: 1.6;">
              <div><strong>GT ban đầu (${gtSet.size}):</strong> ${this._formatPills(clinicalCase.gt || [], { facts })}</div>
              <div style="margin-top:4px;"><strong>Bộ nhớ TG (${(step.TG || []).length}):</strong> ${this._formatPills(step.TG || [], { highlightSet: newlyAddedFacts, hiTag: "(+mới)", facts })}</div>
              <div style="margin-top:4px;"><strong>Tập THOA (${(step.THOA || []).length}):</strong> ${this._formatPills(step.THOA || [], { highlightSet: newlySelectedRuleSet, hiBorder: "#f59e0b", hiBg: "rgba(245, 158, 11, 0.2)", hiColor: "#f59e0b" })}</div>
              <div style="margin-top:4px;"><strong>Vết luật VET (${(step.VET || []).length}):</strong> ${this._formatPills(step.VET || [], { highlightSet: newlySelectedRuleSet, hiBorder: "#38bdf8", hiBg: "rgba(56, 189, 248, 0.2)", hiColor: "#38bdf8", hiTag: "(vừa nạp)" })}</div>
              <div style="margin-top:4px;"><strong>Tập luật còn lại R (${(step.R || []).length}):</strong> ${this._formatPills(step.R || [], { limit: 12 })}</div>
            </div>
          </div>

          <div>
            <div style="font-size:0.82rem; font-weight:700; color:var(--text-primary); margin-bottom:0.4rem;">
              <i class="fa-solid fa-scale-balanced" style="color:#f59e0b;"></i> Chi tiết Đánh giá Xung đột &amp; Chọn luật (${evaluations.length} ứng viên)
            </div>
            <div class="table-responsive" style="max-height: 270px; overflow: auto; border: 1px solid var(--border-color); border-radius: 8px;">
              <table class="data-table" style="font-size:0.8rem; margin:0;">
                <thead>
                  <tr>
                    <th style="width:40px; text-align:center;">#</th>
                    <th style="width:72px;">Luật</th>
                    <th>Biểu thức NẾU &rarr; THÌ</th>
                    <th>Độ đo Heuristic / Ràng buộc</th>
                    <th style="width:115px; text-align:center;">Quyết định</th>
                  </tr>
                </thead>
                <tbody>${evalRowsHtml}</tbody>
              </table>
            </div>

            <details style="margin-top: 0.65rem; border: 1px solid var(--border-color); border-radius: 8px; padding: 0.45rem 0.7rem;">
              <summary style="cursor: pointer; font-size: 0.78rem; font-weight: 600; color: var(--text-secondary);">
                Xem Snapshot JSON của bước hiện tại (Raw State)
              </summary>
              <pre style="margin: 0.5rem 0 0; font-size: 0.74rem; line-height: 1.4; max-height: 180px; overflow: auto; white-space: pre-wrap; color: var(--text-primary);">${this._escapeHtml(JSON.stringify(rawStepSnapshot, null, 2))}</pre>
            </details>
          </div>
        </div>
      </div>
    `;

    this._bindEvents(safeIdx, steps.length - 1, rawStepSnapshot);
  }

  _bindEvents(safeIdx, maxIdx, rawStepSnapshot = null) {
    if (!this.container) return;

    this.container.querySelectorAll("[data-dbg-step]").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.getAttribute("data-dbg-step"), 10);
        if (!Number.isNaN(idx) && this.onJumpStep) {
          this.onJumpStep(idx);
        }
      });
    });

    this.container.querySelectorAll("[data-dbg-action]").forEach(btn => {
      btn.addEventListener("click", () => {
        const act = btn.getAttribute("data-dbg-action");
        if (act === "close") {
          this.setOpen(false);
          if (this.onClose) this.onClose();
          return;
        }
        if (act === "copy" && rawStepSnapshot) {
          const txt = JSON.stringify(rawStepSnapshot, null, 2);
          if (typeof navigator !== "undefined" && navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
            navigator.clipboard.writeText(txt).catch(() => { });
          }
          btn.innerHTML = '<i class="fa-solid fa-check"></i> Đã chép';
          setTimeout(() => {
            btn.innerHTML = '<i class="fa-regular fa-copy"></i> Copy JSON';
          }, 1200);
          return;
        }
        if (!this.onJumpStep) return;
        if (act === "first") this.onJumpStep(0);
        else if (act === "prev") this.onJumpStep(Math.max(0, safeIdx - 1));
        else if (act === "next") this.onJumpStep(Math.min(maxIdx, safeIdx + 1));
        else if (act === "last") this.onJumpStep(maxIdx);
      });
    });
  }
}

if (typeof window !== "undefined") {
  window.InferenceDebugger = InferenceDebugger;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { InferenceDebugger };
}
