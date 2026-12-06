/**
 * FEATURE MODULE: RPG VISUALIZER (RULES PRECEDENCE GRAPH) - BÀI TOÁN Y TẾ
 * Áp dụng lý thuyết: "Mô tơ suy diễn" - TS. Nguyễn Quốc Tuấn (Slide 22 - 23)
 * Trực quan hóa Mạng liên hệ trước giữa các luật chẩn đoán Y tế
 */

class RPGVisualizer {
  constructor(canvasId, options = {}) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext("2d");

    this.selectedCase = null;
    this.rpgData = null;
    this.scale = 0.95;
    this.offsetX = 50;
    this.offsetY = 40;

    this.isDragging = false;
    this.dragStartX = 0;
    this.dragStartY = 0;
    this.hoveredNode = null;
    this.selectedNode = null;

    this.onNodeSelect = options.onNodeSelect || null;
    this.onNodeHover = options.onNodeHover || null;

    // Trạng thái mô phỏng suy diễn Tiến y tế trên mạng luật RPG
    this.firedRules = new Set();
    this.activeRuleId = null;
    this.currentTG = new Set();
    this.thoaRules = new Set();
    this.filterRelatedOnly = true;

    this.nodes = [];
    this.edges = [];

    this.initEvents();
    this.resizeCanvas();
  }

  resizeCanvas() {
    if (!this.canvas) return;
    const parent = this.canvas.parentElement;
    if (parent) {
      const dpr = window.devicePixelRatio || 1;
      const w = parent.clientWidth || 900;
      const h = parent.clientHeight || 650;

      this.canvas.width = Math.round(w * dpr);
      this.canvas.height = Math.round(h * dpr);
      this.canvas.style.width = `${w}px`;
      this.canvas.style.height = `${h}px`;
    }
    this.render();
  }

  initEvents() {
    if (!this.canvas) return;

    window.addEventListener("resize", () => {
      this.resizeCanvas();
      this.autoFit();
    });

    this.canvas.addEventListener("click", (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const mouseX = (e.clientX - rect.left - this.offsetX) / this.scale;
      const mouseY = (e.clientY - rect.top - this.offsetY) / this.scale;

      const clicked = this.findNodeAt(mouseX, mouseY);
      this.selectedNode = clicked;
      if (this.onNodeSelect) {
        this.onNodeSelect(clicked);
      }
      this.render();
    });

    this.canvas.addEventListener("mousedown", (e) => {
      this.isDragging = true;
      this.dragStartX = e.clientX - this.offsetX;
      this.dragStartY = e.clientY - this.offsetY;
    });

    window.addEventListener("mousemove", (e) => {
      if (!this.canvas) return;
      const rect = this.canvas.getBoundingClientRect();
      const mouseX = (e.clientX - rect.left - this.offsetX) / this.scale;
      const mouseY = (e.clientY - rect.top - this.offsetY) / this.scale;

      if (this.isDragging) {
        this.offsetX = e.clientX - this.dragStartX;
        this.offsetY = e.clientY - this.dragStartY;
        this.render();
      } else {
        const found = this.findNodeAt(mouseX, mouseY);
        if (this.hoveredNode !== found) {
          this.hoveredNode = found;
          this.canvas.style.cursor = found ? "pointer" : "grab";
          if (this.onNodeHover) {
            this.onNodeHover(found);
          }
          this.render();
        }
      }
    });

    this.canvas.addEventListener("mouseleave", () => {
      if (this.hoveredNode) {
        this.hoveredNode = null;
        if (this.onNodeHover) {
          this.onNodeHover(null);
        }
        this.render();
      }
    });

    window.addEventListener("mouseup", () => {
      this.isDragging = false;
    });

    this.canvas.addEventListener("wheel", (e) => {
      e.preventDefault();
      const zoomFactor = e.deltaY < 0 ? 1.12 : 0.88;
      const newScale = Math.max(0.3, Math.min(2.5, this.scale * zoomFactor));

      const rect = this.canvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      this.offsetX = mouseX - (mouseX - this.offsetX) * (newScale / this.scale);
      this.offsetY = mouseY - (mouseY - this.offsetY) * (newScale / this.scale);
      this.scale = newScale;

      this.render();
    });
  }

  findNodeAt(x, y) {
    for (const node of this.nodes) {
      const dist = Math.hypot(x - node.x, y - node.y);
      if (dist <= node.radius + 6) return node;
    }
    return null;
  }

  zoomIn() {
    this.scale = Math.min(2.5, this.scale * 1.2);
    this.render();
  }

  zoomOut() {
    this.scale = Math.max(0.3, this.scale / 1.2);
    this.render();
  }

  resetView() {
    this.autoFit();
  }

  autoFit() {
    if (!this.canvas || this.nodes.length === 0) return;

    const parent = this.canvas.parentElement;
    const viewW = parent ? parent.clientWidth : 900;
    const viewH = parent ? parent.clientHeight : 650;

    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;

    this.nodes.forEach(n => {
      minX = Math.min(minX, n.x - n.radius - 80);
      maxX = Math.max(maxX, n.x + n.radius + 80);
      minY = Math.min(minY, n.y - n.radius - 40);
      maxY = Math.max(maxY, n.y + n.radius + 40);
    });

    const graphW = Math.max(100, maxX - minX);
    const graphH = Math.max(100, maxY - minY);

    const padding = 70;
    const scaleX = (viewW - padding * 2) / graphW;
    const scaleY = (viewH - padding * 2) / graphH;

    this.scale = Math.min(1.15, Math.max(0.5, Math.min(scaleX, scaleY)));

    const scaledW = graphW * this.scale;
    const scaledH = graphH * this.scale;

    this.offsetX = (viewW - scaledW) / 2 - minX * this.scale;
    this.offsetY = (viewH - scaledH) / 2 - minY * this.scale;

    this.render();
  }

  setCase(clinicalCase) {
    this.selectedCase = clinicalCase;
    this.firedRules = new Set(clinicalCase.firedRuleIds || []);
    this.activeRuleId = null;
    this.currentTG = new Set(clinicalCase.gt || []);
    this.thoaRules = new Set();
    this.rpgData = window.MedicalGraphAlgorithms.buildMedicalRPG(clinicalCase);
    this.buildGraph();
    this.autoFit();
  }

  setSimulationState(firedRules, activeRuleId = null, tgSet = null, thoaSet = null) {
    this.firedRules = firedRules instanceof Set ? firedRules : new Set(firedRules || []);
    this.activeRuleId = activeRuleId;
    if (tgSet) {
      this.currentTG = tgSet instanceof Set ? tgSet : new Set(tgSet || []);
    }
    this.thoaRules = thoaSet instanceof Set ? thoaSet : new Set(thoaSet || []);
    this.buildGraph();
    this.render();
  }

  setFilterRelatedOnly(filterOnly) {
    this.filterRelatedOnly = !!filterOnly;
    this.buildGraph();
    this.autoFit();
  }

  buildGraph() {
    if (!this.selectedCase || !this.rpgData) return;

    this.nodes = [];
    this.edges = [];

    const nodeMap = new Map();
    const klSet = new Set(this.selectedCase.kl || []);
    const gtSet = new Set(this.selectedCase.gt || []);
    let rules = this.rpgData.rules || [];

    if (this.filterRelatedOnly) {
      const extraIds = new Set([
        ...(this.selectedCase.firedRuleIds || []),
        ...this.firedRules,
        ...this.thoaRules,
        ...(this.activeRuleId ? [this.activeRuleId] : [])
      ]);
      const relevantRuleIds = window.MedicalGraphAlgorithms.getRelevantRuleIds(rules, klSet, extraIds, gtSet);
      rules = rules.filter(r => relevantRuleIds.has(r.id));
    }

    // Phân chia luật chuẩn theo các tầng từ R_GT -> Trung gian -> R_KL
    const rKlRules = rules.filter(r => this.rpgData.rKlIds.has(r.id));
    const rGtRules = rules.filter(r => this.rpgData.rGtIds.has(r.id) && !this.rpgData.rKlIds.has(r.id));
    const rMidRules = rules.filter(r => !this.rpgData.rGtIds.has(r.id) && !this.rpgData.rKlIds.has(r.id));

    const hasGtCol = rGtRules.length > 0;
    const hasMidCol = rMidRules.length > 0;
    const hasKlCol = rKlRules.length > 0;

    const col1X = 190; // Cột 1: R_GT (Xuất phát)
    const col2X = 520; // Cột 2: Trung gian
    const col3X = hasMidCol ? 850 : (hasGtCol ? 640 : 450); // Co gọn khoảng cách khi không có tầng trung gian
    this.stageHeaderPositions = {
      gtX: hasGtCol ? col1X : null,
      midX: hasMidCol ? col2X : null,
      klX: hasKlCol ? col3X : null
    };

    const spacingY1 = this.filterRelatedOnly ? 95 : (rGtRules.length > 5 ? 75 : 95);
    const spacingY2 = this.filterRelatedOnly ? 90 : (rMidRules.length > 5 ? 70 : 90);
    const spacingY3 = this.filterRelatedOnly ? 95 : (rKlRules.length > 5 ? 75 : 95);

    const startY1 = 110;
    const startY2 = 110;
    const startY3 = 110;

    const createRuleNode = (r, idx, stage, x, spacingY, startY) => {
      const isR_GT = this.rpgData.rGtIds.has(r.id);
      const isR_KL = this.rpgData.rKlIds.has(r.id);
      const kcToR_KL = isR_KL
        ? 0
        : window.MedicalGraphAlgorithms.calculateRPGDistanceToR_KL(r.id, this.rpgData.rKlIds, this.rpgData.edges);

      const node = {
        id: r.id,
        label: r.id,
        name: r.name,
        description: r.description,
        ruleData: r,
        premises: r.premises,
        conclusion: r.conclusion,
        isR_GT,
        isR_KL,
        kcToR_KL,
        stage,
        x,
        y: startY + idx * spacingY,
        radius: 28
      };
      this.nodes.push(node);
      nodeMap.set(r.id, node);
    };

    // 1. Tạo node R_GT
    rGtRules.forEach((r, idx) => createRuleNode(r, idx, 1, col1X, spacingY1, startY1));

    // 2. Tạo node luật trung gian (phân tầng topo theo cạnh RPG để r_a -> r_b luôn chảy trái sang phải)
    const midIdSet = new Set(rMidRules.map(r => r.id));
    const midDepth = new Map(rMidRules.map(r => [r.id, 1]));
    for (let pass = 0; pass < Math.min(8, rMidRules.length); pass++) {
      let changed = false;
      this.rpgData.edges.forEach(e => {
        if (midIdSet.has(e.from) && midIdSet.has(e.to)) {
          const nextD = (midDepth.get(e.from) || 1) + 1;
          if (nextD > (midDepth.get(e.to) || 1) && nextD <= 6) {
            midDepth.set(e.to, nextD);
            changed = true;
          }
        }
      });
      if (!changed) break;
    }
    const maxMidDepth = rMidRules.length > 0 ? Math.max(...rMidRules.map(r => midDepth.get(r.id) || 1)) : 1;
    const midLayerBuckets = new Map();
    rMidRules.forEach(r => {
      const d = midDepth.get(r.id) || 1;
      if (!midLayerBuckets.has(d)) midLayerBuckets.set(d, []);
      midLayerBuckets.get(d).push(r);
    });
    midLayerBuckets.forEach((bucketRules, d) => {
      const midX = maxMidDepth <= 1
        ? col2X
        : (col1X + 120) + ((col3X - 120) - (col1X + 120)) * ((d - 1) / (maxMidDepth - 1));
      bucketRules.forEach((r, idx) => createRuleNode(r, idx, 2, midX, spacingY2, startY2));
    });

    // 3. Tạo node R_KL
    rKlRules.forEach((r, idx) => createRuleNode(r, idx, 3, col3X, spacingY3, startY3));

    // 4. Tạo các cung giữa các luật (giữ trọn mạch liên kết, tách độ cong nếu trùng cặp)
    const edgeGroups = new Map();
    this.rpgData.edges.forEach(e => {
      const fromNode = nodeMap.get(e.from);
      const toNode = nodeMap.get(e.to);
      if (!fromNode || !toNode) return;
      const key = `${fromNode.id}->${toNode.id}`;
      if (!edgeGroups.has(key)) edgeGroups.set(key, []);
      edgeGroups.get(key).push({
        from: fromNode,
        to: toNode,
        connectorFact: e.connectorFact,
        connectorName: e.connectorName,
        label: e.connectorFact
      });
    });

    edgeGroups.forEach(group => {
      const count = group.length;
      group.forEach((edge, idx) => {
        edge.parallelIndex = idx;
        edge.parallelCount = count;
        this.edges.push(edge);
      });
    });
  }

  render() {
    if (!this.canvas || !this.ctx) return;
    const ctx = this.ctx;
    const dpr = window.devicePixelRatio || 1;
    const width = this.canvas.width / dpr;
    const height = this.canvas.height / dpr;
    const isLight = document.documentElement.getAttribute("data-theme") === "light";

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    // Canvas Background
    ctx.fillStyle = isLight ? "#f8fafc" : "#0b1120";
    ctx.fillRect(0, 0, width, height);

    // Grid chấm nền
    ctx.save();
    ctx.fillStyle = isLight ? "rgba(100, 116, 139, 0.2)" : "rgba(148, 163, 184, 0.12)";
    const dotSize = 1.5;
    const dotGap = 28 * this.scale;
    const startX = (this.offsetX % dotGap);
    const startY = (this.offsetY % dotGap);

    for (let x = startX; x < width; x += dotGap) {
      for (let y = startY; y < height; y += dotGap) {
        ctx.beginPath();
        ctx.arc(x, y, dotSize, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();

    // Pan + Zoom
    ctx.save();
    ctx.translate(this.offsetX, this.offsetY);
    ctx.scale(this.scale, this.scale);

    // Vẽ nhãn phân tầng trên canvas
    this.drawStageHeaders(ctx, isLight);

    // 1. Vẽ các cung (Edges)
    this.edges.forEach(edge => {
      this.drawEdge(ctx, edge, isLight);
    });

    // 2. Vẽ các đỉnh (Nodes)
    this.nodes.forEach(node => {
      this.drawNode(ctx, node, isLight);
    });

    // 3. Tooltip khi hover
    if (this.hoveredNode) {
      this.drawTooltip(ctx, this.hoveredNode, isLight);
    }

    ctx.restore();
  }

  drawStageHeaders(ctx, isLight) {
    ctx.save();
    ctx.font = "bold 12px sans-serif";
    ctx.fillStyle = isLight ? "#475569" : "#94a3b8";
    ctx.textAlign = "center";

    const pos = this.stageHeaderPositions || { gtX: 190, midX: 520, klX: 850 };
    if (pos.gtX !== null) ctx.fillText("TẬP XUẤT PHÁT: R_GT (left ⊆ GT)", pos.gtX, 45);
    if (pos.midX !== null) ctx.fillText("CÁC LUẬT LIÊN HỆ TRƯỚC TRUNG GIAN", pos.midX, 45);
    if (pos.klX !== null) ctx.fillText("TẬP KẾT LUẬN: R_KL (q ⊆ KL)", pos.klX, 45);
    ctx.restore();
  }

  _computeEdgeCurveOffset(from, to, edge) {
    const startX = from.x + from.radius;
    const endX = to.x - to.radius - 5;
    const minSpanX = Math.min(from.x, to.x) + 18;
    const maxSpanX = Math.max(from.x, to.x) - 18;

    const parallelCount = edge.parallelCount || 1;
    const parallelIndex = edge.parallelIndex || 0;
    let curveOffset = parallelCount > 1 ? (parallelIndex - (parallelCount - 1) / 2) * 38 : 0;

    // Tránh đè qua đỉnh trung gian (vd cạnh vượt tầng từ R_GT -> R_KL đi ngang qua nút ở giữa)
    const blockingNodes = this.nodes.filter(n =>
      n.id !== from.id && n.id !== to.id && n.x > minSpanX && n.x < maxSpanX
    );
    if (blockingNodes.length > 0 && endX > startX) {
      const midX = (startX + endX) * 0.5;
      const baseMidY = (from.y + to.y) * 0.5;
      const candMidY = baseMidY + 0.75 * curveOffset;
      const collides = blockingNodes.some(n =>
        Math.abs(midX - n.x) < n.radius + 65 && Math.abs(candMidY - n.y) < n.radius + 36
      );
      if (collides) {
        const minObsY = Math.min(...blockingNodes.map(n => n.y - n.radius));
        const maxObsY = Math.max(...blockingNodes.map(n => n.y + n.radius));
        const goAbove = Math.abs(baseMidY - minObsY) <= Math.abs(maxObsY - baseMidY);
        const stagger = (parallelIndex - (parallelCount - 1) / 2) * 28;
        const targetMidY = goAbove ? (minObsY - 58 - Math.abs(stagger)) : (maxObsY + 58 + Math.abs(stagger));
        curveOffset = (targetMidY - baseMidY) / 0.75;
      }
    }
    return curveOffset;
  }

  drawEdge(ctx, edge, isLight = false) {
    const from = edge.from;
    const to = edge.to;

    const isSelectedEdge = this.selectedNode && (edge.from.id === this.selectedNode.id || edge.to.id === this.selectedNode.id);
    const isHoveredEdge = this.hoveredNode && (edge.from.id === this.hoveredNode.id || edge.to.id === this.hoveredNode.id);
    const isFromFired = this.firedRules.has(edge.from.id);
    const isEdgeActive = isFromFired && (this.activeRuleId === edge.to.id || this.firedRules.has(edge.to.id));
    const isHighlighted = isSelectedEdge || isHoveredEdge || isEdgeActive;

    ctx.save();

    const sameCol = Math.abs(from.x - to.x) < 12;
    let startX, startY, endX, endY, cp1X, cp1Y, cp2X, cp2Y;
    const parallelCount = edge.parallelCount || 1;
    const parallelIndex = edge.parallelIndex || 0;

    if (sameCol) {
      const goDown = to.y >= from.y;
      const sideSign = (parallelIndex % 2 === 0 ? 1 : -1);
      const sideSpan = 58 + Math.floor(parallelIndex / 2) * 32;
      startX = from.x + sideSign * from.radius * 0.7;
      startY = from.y + (goDown ? from.radius * 0.7 : -from.radius * 0.7);
      endX = to.x + sideSign * (to.radius + 4) * 0.7;
      endY = to.y + (goDown ? -(to.radius + 4) * 0.7 : (to.radius + 4) * 0.7);
      cp1X = from.x + sideSign * sideSpan;
      cp1Y = startY;
      cp2X = to.x + sideSign * sideSpan;
      cp2Y = endY;
    } else if (from.x > to.x) {
      startX = from.x - from.radius;
      startY = from.y;
      endX = to.x + to.radius + 5;
      endY = to.y;
      const curveOffset = (parallelIndex - (parallelCount - 1) / 2) * 38 || -45;
      cp1X = startX - (startX - endX) * 0.5;
      cp1Y = startY + curveOffset;
      cp2X = startX - (startX - endX) * 0.5;
      cp2Y = endY + curveOffset;
    } else {
      startX = from.x + from.radius;
      startY = from.y;
      endX = to.x - to.radius - 5;
      endY = to.y;
      const curveOffset = this._computeEdgeCurveOffset(from, to, edge);
      cp1X = startX + (endX - startX) * 0.5;
      cp1Y = startY + curveOffset;
      cp2X = startX + (endX - startX) * 0.5;
      cp2Y = endY + curveOffset;
    }

    ctx.beginPath();
    ctx.moveTo(startX, startY);
    ctx.bezierCurveTo(cp1X, cp1Y, cp2X, cp2Y, endX, endY);

    if (isEdgeActive) {
      ctx.strokeStyle = "#10b981";
      ctx.lineWidth = 3.2;
      ctx.shadowColor = "rgba(16, 185, 129, 0.85)";
      ctx.shadowBlur = 10;
    } else if (isHighlighted) {
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 3.2;
      ctx.shadowColor = "rgba(56, 189, 248, 0.75)";
      ctx.shadowBlur = 10;
    } else {
      ctx.strokeStyle = isLight ? "rgba(100, 116, 139, 0.65)" : "rgba(148, 163, 184, 0.45)";
      ctx.lineWidth = 1.8;
      ctx.shadowBlur = 0;
    }

    ctx.stroke();

    // Mũi tên
    const arrowAngle = Math.atan2(endY - cp2Y, endX - cp2X);
    const arrowColor = isEdgeActive ? "#10b981" : (isHighlighted ? "#38bdf8" : (isLight ? "#475569" : "#94a3b8"));
    this.drawArrowHeadAt(ctx, endX, endY, arrowAngle, arrowColor);

    // Nhãn hội chứng cầu nối tại điểm giữa Bezier B(0.5)
    if (edge.connectorFact) {
      const midX = 0.125 * startX + 0.375 * cp1X + 0.375 * cp2X + 0.125 * endX;
      const midY = 0.125 * startY + 0.375 * cp1Y + 0.375 * cp2Y + 0.125 * endY;
      this.drawEdgeLabel(ctx, edge.connectorFact, midX, midY, isLight, isHighlighted, isEdgeActive);
    }

    ctx.restore();
  }

  drawArrowHeadAt(ctx, x, y, angle, color) {
    const headLen = 10;
    ctx.save();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(
      x - headLen * Math.cos(angle - Math.PI / 7),
      y - headLen * Math.sin(angle - Math.PI / 7)
    );
    ctx.lineTo(
      x - headLen * Math.cos(angle + Math.PI / 7),
      y - headLen * Math.sin(angle + Math.PI / 7)
    );
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  drawEdgeLabel(ctx, text, x, y, isLight, isHighlighted, isEdgeActive = false) {
    ctx.save();
    ctx.font = "bold 11px 'JetBrains Mono', Consolas, monospace";
    const textWidth = ctx.measureText(text).width;
    const padX = 5;
    const padY = 3;

    ctx.fillStyle = isLight ? "#ffffff" : "#1e293b";
    ctx.strokeStyle = isEdgeActive ? "#10b981" : (isHighlighted ? "#38bdf8" : (isLight ? "#cbd5e1" : "#475569"));
    ctx.lineWidth = 1;

    ctx.beginPath();
    ctx.roundRect(x - textWidth / 2 - padX, y - 8 - padY, textWidth + padX * 2, 16 + padY, 4);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isEdgeActive ? "#10b981" : (isHighlighted ? "#0284c7" : (isLight ? "#334155" : "#cbd5e1"));
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, x, y);

    ctx.restore();
  }

  drawNode(ctx, node, isLight = false) {
    const isSelected = this.selectedNode && this.selectedNode.id === node.id;
    const isHovered = this.hoveredNode && this.hoveredNode.id === node.id;
    const isFired = this.firedRules.has(node.id);
    const isActive = this.activeRuleId === node.id;
    const isInThoa = this.thoaRules && this.thoaRules.has(node.id);

    ctx.save();

    // 1. Nền vòng tròn
    ctx.beginPath();
    ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);

    if (isFired) {
      // Luật đã kích hoạt trong tiến trình suy diễn
      ctx.fillStyle = isLight ? "#ecfdf5" : "#064e3b";
    } else if (node.isR_GT) {
      // Luật thỏa mãn ngay từ triệu chứng ban đầu (Slide 23: Sọc ngang vàng)
      ctx.fillStyle = isLight ? "#fef3c7" : "#3b2a0c";
    } else if (node.isR_KL) {
      // Luật đạt kết luận chẩn đoán bệnh mục tiêu (Slide 23: Sọc chéo đỏ)
      ctx.fillStyle = isLight ? "#ffe4e6" : "#43141d";
    } else {
      ctx.fillStyle = isLight ? "#ffffff" : "#1e293b";
    }
    ctx.fill();

    // 2. Vẽ HATCHING PATTERN chuẩn Slide 23 TS. Nguyễn Quốc Tuấn
    if (!isFired) {
      if (node.isR_GT) {
        this.drawHatchLines(ctx, node, "HORIZONTAL", isLight ? "#d97706" : "#f59e0b");
      }
      if (node.isR_KL) {
        this.drawHatchLines(ctx, node, "DIAGONAL", isLight ? "#e11d48" : "#f43f5e");
      }
    }

    // 3. Viền
    ctx.beginPath();
    ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);

    if (isActive) {
      ctx.strokeStyle = "#10b981";
      ctx.lineWidth = 4;
      ctx.shadowColor = "rgba(16, 185, 129, 0.95)";
      ctx.shadowBlur = 18;
    } else if (isFired) {
      ctx.strokeStyle = "#10b981";
      ctx.lineWidth = 3;
      ctx.shadowColor = "rgba(16, 185, 129, 0.65)";
      ctx.shadowBlur = 10;
    } else if (isInThoa) {
      ctx.strokeStyle = "#f59e0b";
      ctx.lineWidth = 3.5;
      ctx.shadowColor = "rgba(245, 158, 11, 0.85)";
      ctx.shadowBlur = 12;
    } else if (isSelected || isHovered) {
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 3.5;
      ctx.shadowColor = "rgba(56, 189, 248, 0.8)";
      ctx.shadowBlur = 12;
    } else if (node.isR_GT) {
      ctx.strokeStyle = "#f59e0b";
      ctx.lineWidth = 2.5;
    } else if (node.isR_KL) {
      ctx.strokeStyle = "#f43f5e";
      ctx.lineWidth = 2.5;
    } else {
      ctx.strokeStyle = isLight ? "#64748b" : "#94a3b8";
      ctx.lineWidth = 2;
    }
    ctx.stroke();

    // 4. Nhãn tên luật: R01, R02...
    ctx.font = "bold 15px 'JetBrains Mono', Consolas, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    if (isFired) {
      ctx.fillStyle = "#10b981";
      ctx.fillText(node.label, node.x, node.y);
    } else if (node.isR_GT || node.isR_KL) {
      ctx.strokeStyle = isLight ? "#ffffff" : "#000000";
      ctx.lineWidth = 3.5;
      ctx.strokeText(node.label, node.x, node.y);
      ctx.fillStyle = isLight ? "#0f172a" : "#ffffff";
      ctx.fillText(node.label, node.x, node.y);
    } else {
      ctx.fillStyle = isLight ? "#1e293b" : "#f8fafc";
      ctx.fillText(node.label, node.x, node.y);
    }

    // 5. Badge khoảng cách heuristic Suy diễn Tiến: KC_RPG(R, R_KL)
    const kcVal = node.kcToR_KL;
    const kcText = kcVal === Infinity ? "h^ = ∞" : `h^ = ${kcVal}`;
    ctx.font = "bold 10px 'Segoe UI Symbol', 'Segoe UI', Arial, sans-serif";
    ctx.fillStyle = isFired ? "#10b981" : (kcVal === 0 ? "#10b981" : (kcVal === Infinity ? "#94a3b8" : "#38bdf8"));
    ctx.textAlign = "center";
    ctx.fillText(kcText, node.x, node.y + node.radius + 15);

    // Badge trạng thái suy diễn tiến (Slide 8, 20, 23)
    if (isActive) {
      this.drawBadgeText(ctx, "⚡ Đang chọn", node.x, node.y - node.radius - 8, "#10b981", isLight);
    } else if (isFired) {
      this.drawBadgeText(ctx, "✓ VET", node.x, node.y - node.radius - 8, "#10b981", isLight);
    } else if (isInThoa) {
      this.drawBadgeText(ctx, "⚡ THOA", node.x, node.y - node.radius - 8, "#f59e0b", isLight);
    } else if (node.isR_GT && node.isR_KL) {
      this.drawBadgeText(ctx, "R ∈ R_GT, R_KL", node.x, node.y - node.radius - 8, "#a855f7", isLight);
    } else if (node.isR_GT) {
      this.drawBadgeText(ctx, "R ∈ R_GT", node.x, node.y - node.radius - 8, "#f59e0b", isLight);
    } else if (node.isR_KL) {
      this.drawBadgeText(ctx, "R ∈ R_KL", node.x, node.y - node.radius - 8, "#f43f5e", isLight);
    }

    ctx.restore();
  }

  drawHatchLines(ctx, node, type, color) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
    ctx.clip();

    ctx.strokeStyle = color;
    ctx.lineWidth = 1.4;
    ctx.globalAlpha = 0.65;

    const gap = 6;
    const r = node.radius;

    if (type === "HORIZONTAL") {
      for (let y = node.y - r; y <= node.y + r; y += gap) {
        ctx.beginPath();
        ctx.moveTo(node.x - r, y);
        ctx.lineTo(node.x + r, y);
        ctx.stroke();
      }
    } else if (type === "DIAGONAL") {
      for (let offset = -r * 2; offset <= r * 2; offset += gap) {
        ctx.beginPath();
        ctx.moveTo(node.x - r + offset, node.y - r);
        ctx.lineTo(node.x + r + offset, node.y + r);
        ctx.stroke();
      }
    }

    ctx.restore();
  }

  drawBadgeText(ctx, text, x, y, color, isLight) {
    ctx.save();
    ctx.font = "bold 9px 'Segoe UI Symbol', 'Segoe UI', Arial, sans-serif";
    const w = ctx.measureText(text).width + 8;
    ctx.fillStyle = isLight ? "#ffffff" : "#1e293b";
    ctx.strokeStyle = color;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(x - w / 2, y - 6, w, 13, 3);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = color;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, x, y);
    ctx.restore();
  }

  drawTooltip(ctx, node, isLight = false) {
    ctx.save();
    const line1 = `Luật Y tế: [${node.id}] - ${node.name}`;
    const line2 = `Nội dung: ${(node.premises || []).join(" ∧ ")} → ${node.conclusion}`;
    const line3 = `Heuristic Tiến: h^(${node.id}) = KC(${node.id}, R_KL) = ${node.kcToR_KL === Infinity ? "∞" : node.kcToR_KL} bước tới R_KL`;

    ctx.font = "12px sans-serif";
    const maxW = Math.max(
      ctx.measureText(line1).width,
      ctx.measureText(line2).width,
      ctx.measureText(line3).width
    );
    const boxW = maxW + 20;
    const boxH = 68;
    const boxX = node.x - boxW / 2;
    const boxY = node.y - node.radius - boxH - 14;

    ctx.fillStyle = isLight ? "rgba(255, 255, 255, 0.96)" : "rgba(15, 23, 42, 0.95)";
    ctx.strokeStyle = isLight ? "#94a3b8" : "#38bdf8";
    ctx.lineWidth = 1.5;
    ctx.shadowColor = "rgba(0,0,0,0.3)";
    ctx.shadowBlur = 8;

    ctx.beginPath();
    ctx.roundRect(boxX, boxY, boxW, boxH, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isLight ? "#0f172a" : "#f8fafc";
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.font = "bold 12px sans-serif";
    ctx.fillText(line1, boxX + 10, boxY + 8);

    ctx.font = "11px sans-serif";
    ctx.fillStyle = isLight ? "#475569" : "#94a3b8";
    ctx.fillText(line2, boxX + 10, boxY + 28);

    ctx.font = "bold 11px 'JetBrains Mono', monospace";
    ctx.fillStyle = node.kcToR_KL === 0 ? "#10b981" : "#0284c7";
    ctx.fillText(line3, boxX + 10, boxY + 46);

    ctx.restore();
  }
}

if (typeof window !== "undefined") {
  window.RPGVisualizer = RPGVisualizer;
}
