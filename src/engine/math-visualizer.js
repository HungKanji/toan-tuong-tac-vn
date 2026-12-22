/**
 * MathVisualizer — Engine Đồ Họa Toán Học Trực Quan 60fps (Phong cách 3Blue1Brown / Manim)
 * Vẽ minh họa động trực tiếp trên HTML5 Canvas 2D cho TẤT CẢ 29 chương (Kho Nền tảng, TCC1, TCC2, Giải tích 1),
 * đồng bộ theo nhịp bước giải hiện tại (stepIdx / totalSteps) và thời gian thực t (giây).
 * Dùng chung cho cả Khung Chiếu Cinema Video trên web lẫn Bộ Xuất Video .webm Offline!
 */
(function (global) {
  'use strict';

  const React = global.React;
  const h = React.createElement;
  const useEffect = React.useEffect;
  const useRef = React.useRef;

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function easeOutCubic(x) {
    const t = clamp(x, 0, 1);
    return 1 - Math.pow(1 - t, 3);
  }

  function drawStudioBackdrop(ctx, w, h, accentHex) {
    const grad = ctx.createRadialGradient(w * 0.48, h * 0.48, 12, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
    grad.addColorStop(0, '#132238');
    grad.addColorStop(0.55, '#0b1322');
    grad.addColorStop(1, '#070c16');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle blueprint coordinate grid
    ctx.save();
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.07)';
    ctx.lineWidth = 1;
    const step = 32;
    for (let x = (w / 2) % step; x < w; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = (h / 2) % step; y < h; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawAxes2D(ctx, cx, cy, w, h, xLabel, yLabel) {
    ctx.save();
    ctx.strokeStyle = 'rgba(203, 213, 225, 0.42)';
    ctx.lineWidth = 1.6;
    // X axis
    ctx.beginPath();
    ctx.moveTo(22, cy);
    ctx.lineTo(w - 22, cy);
    ctx.stroke();
    // Y axis
    ctx.beginPath();
    ctx.moveTo(cx, h - 22);
    ctx.lineTo(cx, 24);
    ctx.stroke();

    // Arrowheads
    ctx.fillStyle = 'rgba(203, 213, 225, 0.65)';
    ctx.beginPath();
    ctx.moveTo(w - 18, cy);
    ctx.lineTo(w - 26, cy - 4);
    ctx.lineTo(w - 26, cy + 4);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(cx, 20);
    ctx.lineTo(cx - 4, 28);
    ctx.lineTo(cx + 4, 28);
    ctx.fill();

    ctx.font = 'italic bold 13px "Cambria Math", Georgia, serif';
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(xLabel || 'x', w - 26, cy + 18);
    ctx.fillText(yLabel || 'y', cx + 10, 28);
    ctx.restore();
  }

  function drawArrow(ctx, x1, y1, x2, y2, color, width) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    if (len < 2) return;
    const ang = Math.atan2(dy, dx);
    const head = Math.min(11, len * 0.35);

    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = width || 2.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - head * Math.cos(ang - 0.42), y2 - head * Math.sin(ang - 0.42));
    ctx.lineTo(x2 - head * Math.cos(ang + 0.42), y2 - head * Math.sin(ang + 0.42));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawGlowDot(ctx, x, y, r, color) {
    ctx.save();
    ctx.shadowColor = color;
    ctx.shadowBlur = 12;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawCaptionPill(ctx, w, h, label) {
    ctx.save();
    ctx.font = 'bold 12px "Segoe UI", system-ui, sans-serif';
    const tw = Math.min(w - 28, ctx.measureText(label).width + 22);
    const px = 14;
    const py = 12;
    ctx.fillStyle = 'rgba(15, 23, 42, 0.82)';
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.38)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(px, py, tw, 24, 99) : ctx.rect(px, py, tw, 24);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#38bdf8';
    ctx.fillText(label, px + 11, py + 16);
    ctx.restore();
  }

  // =========================================================================
  // CÁC BỘ VẼ CHUYÊN BIỆT CHO TỪNG CHUYÊN ĐỀ TOÁN HỌC
  // =========================================================================

  // 1. Trục số & Cân biến đổi đại số (prereq-ch1)
  function sceneNumberLineBalance(ctx, w, h, t, stepRatio, writeProg) {
    drawCaptionPill(ctx, w, h, '⚖️ TRỤC SỐ ĐỘNG & QUY TẮC CHUYỂN VẾ – ĐỔI DẤU');
    const cy = h * 0.56;
    const cx = w * 0.5;
    const unit = (w - 80) / 10;

    // Number line
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(32, cy);
    ctx.lineTo(w - 32, cy);
    ctx.stroke();

    ctx.font = '11px "Segoe UI", sans-serif';
    for (let k = -4; k <= 4; k++) {
      const x = cx + k * unit;
      ctx.strokeStyle = k === 0 ? '#f8fafc' : '#475569';
      ctx.lineWidth = k === 0 ? 2.4 : 1.2;
      ctx.beginPath();
      ctx.moveTo(x, cy - (k === 0 ? 10 : 6));
      ctx.lineTo(x, cy + (k === 0 ? 10 : 6));
      ctx.stroke();
      ctx.fillStyle = k === 0 ? '#fbbf24' : '#94a3b8';
      ctx.fillText(String(k), x - 4, cy + 23);
    }

    // Animated vector jumps on number line
    const p1 = easeOutCubic(writeProg);
    const jumpA = 3 * unit;
    const jumpB = -4.2 * unit * (0.4 + 0.6 * stepRatio);

    // First positive jump
    drawArrow(ctx, cx, cy - 22, cx + jumpA * p1, cy - 22, '#34d399', 3);
    // Return / sign-flip arc
    const xStart = cx + jumpA;
    const xEnd = xStart + jumpB * p1;
    ctx.save();
    ctx.strokeStyle = '#c084fc';
    ctx.lineWidth = 2.5;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(xStart, cy - 26);
    ctx.quadraticCurveTo((xStart + xEnd) / 2, cy - 78 - 10 * Math.sin(t * 2), xEnd, cy - 26);
    ctx.stroke();
    ctx.restore();
    drawGlowDot(ctx, xEnd, cy, 6, '#fbbf24');

    // Bottom balance equation indicator
    ctx.font = 'bold 13px "Cambria Math", Georgia, serif';
    ctx.fillStyle = '#e2e8f0';
    ctx.fillText('A + B = C   ⇔   A = C − B  (qua dấu "=" thì đảo dấu)', 36, h - 26);
  }

  // 2. Mô hình diện tích hình học Hằng đẳng thức (prereq-ch2)
  function sceneGeometricIdentity(ctx, w, h, t, stepRatio, writeProg) {
    drawCaptionPill(ctx, w, h, '🧩 MÔ HÌNH DIỆN TÍCH HÌNH HỌC: (a + b)² = a² + 2ab + b²');
    const a = Math.min(w, h) * 0.34;
    const b = Math.min(w, h) * 0.17;
    const explode = (8 + 14 * stepRatio) * easeOutCubic(writeProg) + 2.5 * Math.sin(t * 2.2);
    const ox = (w - (a + b + explode)) / 2;
    const oy = (h - (a + b + explode)) / 2 + 12;

    const blocks = [
      { x: ox, y: oy, bw: a, bh: a, fill: 'rgba(56, 189, 248, 0.28)', stroke: '#38bdf8', label: 'a²' },
      { x: ox + a + explode, y: oy, bw: b, bh: a, fill: 'rgba(251, 191, 36, 0.28)', stroke: '#fbbf24', label: 'a·b' },
      { x: ox, y: oy + a + explode, bw: a, bh: b, fill: 'rgba(251, 191, 36, 0.28)', stroke: '#fbbf24', label: 'a·b' },
      { x: ox + a + explode, y: oy + a + explode, bw: b, bh: b, fill: 'rgba(52, 211, 153, 0.3)', stroke: '#34d399', label: 'b²' }
    ];

    blocks.forEach(function (bl) {
      ctx.save();
      ctx.fillStyle = bl.fill;
      ctx.strokeStyle = bl.stroke;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect ? ctx.roundRect(bl.x, bl.y, bl.bw, bl.bh, 6) : ctx.rect(bl.x, bl.y, bl.bw, bl.bh);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 16px "Cambria Math", Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText(bl.label, bl.x + bl.bw / 2, bl.y + bl.bh / 2 + 6);
      ctx.restore();
    });
  }

  // 3. Đối xứng Hàm mũ e^x & Logarit ln(x) (prereq-ch3)
  function sceneExpLogMirror(ctx, w, h, t, stepRatio) {
    drawCaptionPill(ctx, w, h, '⚡ ĐỐI XỨNG GƯƠNG QUA y = x: HÀM MŨ eˣ & LOGARIT ln(x)');
    const cx = w * 0.42;
    const cy = h * 0.62;
    const scale = 42;
    drawAxes2D(ctx, cx, cy, w, h, 'x', 'y');

    // Mirror line y = x
    ctx.save();
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
    ctx.setLineDash([6, 5]);
    ctx.beginPath();
    ctx.moveTo(cx - 120, cy + 120);
    ctx.lineTo(cx + 160, cy - 160);
    ctx.stroke();
    ctx.restore();

    // Curve y = e^x
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    for (let px = -3.2; px <= 1.55; px += 0.05) {
      const py = Math.exp(px);
      const sx = cx + px * scale;
      const sy = cy - py * scale;
      if (px === -3.2) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    }
    ctx.stroke();

    // Curve y = ln(x)
    ctx.strokeStyle = '#34d399';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    for (let px = 0.08; px <= 4.6; px += 0.05) {
      const py = Math.log(px);
      const sx = cx + px * scale;
      const sy = cy - py * scale;
      if (px === 0.08) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    }
    ctx.stroke();

    // Animated mirrored pair (u, e^u) <-> (e^u, u)
    const u = -0.6 + 1.75 * (0.5 + 0.5 * Math.sin(t * 1.3 + stepRatio * 2));
    const eu = Math.exp(u);
    const x1 = cx + u * scale, y1 = cy - eu * scale;
    const x2 = cx + eu * scale, y2 = cy - u * scale;

    ctx.save();
    ctx.strokeStyle = 'rgba(192, 132, 252, 0.65)';
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.restore();

    drawGlowDot(ctx, x1, y1, 5.5, '#fbbf24');
    drawGlowDot(ctx, x2, y2, 5.5, '#34d399');

    ctx.font = 'bold 13px "Cambria Math", serif';
    ctx.fillStyle = '#fbbf24';
    ctx.fillText('y = eˣ', cx + 38, cy - 115);
    ctx.fillStyle = '#34d399';
    ctx.fillText('y = ln x', cx + 125, cy - 58);
  }

  // 4. Đường tròn lượng giác đơn vị & Sóng Sin/Cos (prereq-ch4)
  function sceneUnitCircleWave(ctx, w, h, t, stepRatio) {
    drawCaptionPill(ctx, w, h, '🌊 ĐƯỜNG TRÒN LƯỢNG GIÁC ĐƠN VỊ & SÓNG SIN – COS');
    const r = Math.min(w * 0.21, h * 0.31);
    const cx = r + 42;
    const cy = h * 0.56;
    const theta = t * 1.15 + stepRatio * Math.PI * 0.85;

    // Circle axes
    ctx.strokeStyle = 'rgba(203, 213, 225, 0.3)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(cx - r - 16, cy);
    ctx.lineTo(w - 22, cy);
    ctx.moveTo(cx, cy - r - 18);
    ctx.lineTo(cx, cy + r + 18);
    ctx.stroke();

    // Unit circle
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.65)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();

    const px = cx + r * Math.cos(theta);
    const py = cy - r * Math.sin(theta);

    // cos projection (cyan) & sin projection (emerald)
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#38bdf8';
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(px, cy);
    ctx.stroke();

    ctx.strokeStyle = '#34d399';
    ctx.beginPath();
    ctx.moveTo(px, cy);
    ctx.lineTo(px, py);
    ctx.stroke();

    // Radius
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(px, py);
    ctx.stroke();

    // Unrolling sine wave to the right
    const waveStartX = cx + r + 32;
    const waveW = w - waveStartX - 22;
    ctx.save();
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.5)';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(waveStartX, py);
    ctx.stroke();
    ctx.restore();

    ctx.strokeStyle = '#34d399';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (let i = 0; i <= waveW; i += 3) {
      const ang = theta - (i / waveW) * Math.PI * 2.2;
      const wy = cy - r * Math.sin(ang);
      if (i === 0) ctx.moveTo(waveStartX + i, wy);
      else ctx.lineTo(waveStartX + i, wy);
    }
    ctx.stroke();

    drawGlowDot(ctx, px, py, 5.5, '#fbbf24');
    drawGlowDot(ctx, waveStartX, py, 5, '#34d399');

    ctx.font = 'bold 12.5px "Cambria Math", serif';
    ctx.fillStyle = '#38bdf8';
    ctx.fillText('cos φ', cx + (px - cx) * 0.4, cy + 16);
    ctx.fillStyle = '#34d399';
    ctx.fillText('sin φ', px + 7, (cy + py) / 2);
  }

  // 5. Parabol Tam thức bậc hai & Nghiệm Vi-ét (prereq-ch5)
  function sceneQuadraticParabola(ctx, w, h, t, stepRatio) {
    drawCaptionPill(ctx, w, h, '⚖️ TAM THỨC BẬC HAI, NGHIỆM VI-ÉT & MIỀN XÉT DẤU');
    const cx = w * 0.5;
    const cy = h * 0.58;
    const sx = 46;
    const sy = 26;
    drawAxes2D(ctx, cx, cy, w, h, 'x', 'y');

    // y = x^2 - x - 2 = (x + 1)(x - 2)
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    for (let x = -2.6; x <= 3.6; x += 0.05) {
      const y = (x + 1) * (x - 2);
      const px = cx + x * sx;
      const py = cy - y * sy;
      if (x === -2.6) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Negative region fill between roots [-1, 2]
    ctx.save();
    ctx.fillStyle = 'rgba(248, 113, 113, 0.16)';
    ctx.beginPath();
    ctx.moveTo(cx - 1 * sx, cy);
    for (let x = -1; x <= 2.02; x += 0.08) {
      ctx.lineTo(cx + x * sx, cy - (x + 1) * (x - 2) * sy);
    }
    ctx.lineTo(cx + 2 * sx, cy);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Roots & Vertex
    drawGlowDot(ctx, cx - 1 * sx, cy, 6, '#34d399');
    drawGlowDot(ctx, cx + 2 * sx, cy, 6, '#34d399');
    drawGlowDot(ctx, cx + 0.5 * sx, cy - (-2.25) * sy, 5.5, '#fbbf24');

    // Scanning point
    const scanX = -2.1 + 5.2 * ((0.5 + 0.5 * Math.sin(t * 1.1 + stepRatio)) );
    const scanY = (scanX + 1) * (scanX - 2);
    drawGlowDot(ctx, cx + scanX * sx, cy - scanY * sy, 5, '#c084fc');

    ctx.font = 'bold 12px "Segoe UI", sans-serif';
    ctx.fillStyle = '#34d399';
    ctx.fillText('x₁ = -1', cx - 1 * sx - 24, cy - 10);
    ctx.fillText('x₂ = 2', cx + 2 * sx + 8, cy - 10);
    ctx.fillStyle = '#f87171';
    ctx.fillText('Trong trái (-)', cx + 0.5 * sx - 36, cy + 22);
  }

  // 6. Cát tuyến tiến về Tiếp tuyến Đạo hàm (prereq-ch6 & calc1-ch3)
  function sceneDerivativeTangent(ctx, w, h, t, stepRatio, writeProg) {
    drawCaptionPill(ctx, w, h, '⚡ Ý NGHĨA HÌNH HỌC ĐẠO HÀM: CÁT TUYẾN → TIẾP TUYẾN f\'(x₀)');
    const cx = w * 0.24;
    const cy = h * 0.76;
    const sx = 64;
    const sy = 44;
    drawAxes2D(ctx, cx, cy, w, h, 'x', 'f(x)');

    function f(x) { return 0.38 * x * x + 0.25; }
    function df(x) { return 0.76 * x; }

    // Function curve
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    for (let x = -0.6; x <= 4.1; x += 0.05) {
      const px = cx + x * sx;
      const py = cy - f(x) * sy;
      if (x === -0.6) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    const x0 = 1.45;
    const y0 = f(x0);
    const dx = 1.9 * (1 - 0.88 * (0.5 + 0.5 * Math.sin(t * 1.25 + stepRatio * 1.8)));
    const x1 = x0 + Math.max(0.08, dx);
    const y1 = f(x1);

    const p0x = cx + x0 * sx, p0y = cy - y0 * sy;
    const p1x = cx + x1 * sx, p1y = cy - y1 * sy;

    // Exact tangent line (emerald)
    const slopeT = df(x0);
    ctx.save();
    ctx.strokeStyle = 'rgba(52, 211, 153, 0.55)';
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 4]);
    ctx.beginPath();
    ctx.moveTo(cx + (x0 - 1.3) * sx, cy - (y0 - 1.3 * slopeT) * sy);
    ctx.lineTo(cx + (x0 + 2.2) * sx, cy - (y0 + 2.2 * slopeT) * sy);
    ctx.stroke();
    ctx.restore();

    // Moving secant line (amber)
    const slopeS = (y1 - y0) / (x1 - x0);
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(cx + (x0 - 1.1) * sx, cy - (y0 - 1.1 * slopeS) * sy);
    ctx.lineTo(cx + (x0 + 2.3) * sx, cy - (y0 + 2.3 * slopeS) * sy);
    ctx.stroke();

    // Δx, Δy triangle
    ctx.strokeStyle = 'rgba(192, 132, 252, 0.75)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(p0x, p0y);
    ctx.lineTo(p1x, p0y);
    ctx.lineTo(p1x, p1y);
    ctx.stroke();

    drawGlowDot(ctx, p0x, p0y, 6, '#34d399');
    drawGlowDot(ctx, p1x, p1y, 5.5, '#fbbf24');

    ctx.font = 'bold 12.5px "Cambria Math", serif';
    ctx.fillStyle = '#fbbf24';
    ctx.fillText('Δy / Δx = ' + slopeS.toFixed(2) + '  →  f\'(x₀) = ' + slopeT.toFixed(2), cx + 24, 62);
  }

  // 7. Định lý kẹp & Hội tụ giới hạn (prereq-ch7, calc1-ch1, calc1-ch2)
  function sceneLimitSqueeze(ctx, w, h, t, stepRatio) {
    drawCaptionPill(ctx, w, h, '🎯 HỘI TỤ GIỚI HẠN & ĐỊNH LÝ KẸP: g(x) ≤ f(x) ≤ h(x) → L');
    const cx = w * 0.5;
    const cy = h * 0.55;
    const sx = (w - 72) / 8;
    const sy = h * 0.3;
    drawAxes2D(ctx, cx, cy, w, h, 'x', 'y');

    // Upper & lower envelope ±0.22*x^2 + L
    for (const sgn of [1, -1]) {
      ctx.save();
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.65)';
      ctx.setLineDash([5, 4]);
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      for (let x = -3.8; x <= 3.8; x += 0.06) {
        const env = sgn * (0.14 * x * x + 0.04 * Math.abs(x));
        const px = cx + x * sx;
        const py = cy - env * sy;
        if (x === -3.8) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();
    }

    // Squeezed oscillating curve x^2 * sin(6/x)
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let x = -3.8; x <= 3.8; x += 0.03) {
      const env = 0.14 * x * x + 0.04 * Math.abs(x);
      const val = Math.abs(x) < 0.04 ? 0 : env * Math.sin(7 / x + t * 2);
      const px = cx + x * sx;
      const py = cy - val * sy;
      if (x === -3.8) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Approaching particles from left & right
    const dist = 3.4 * (1 - ((t * 0.38 + stepRatio * 0.5) % 1));
    for (const dir of [-1, 1]) {
      const x = dir * Math.max(0.05, dist);
      const env = 0.14 * x * x + 0.04 * Math.abs(x);
      const val = env * Math.sin(7 / x + t * 2);
      drawGlowDot(ctx, cx + x * sx, cy - val * sy, 5, '#c084fc');
    }
    drawGlowDot(ctx, cx, cy, 6.5, '#34d399');
  }

  // 8. Mặt phẳng phức Argand & Căn bậc n De Moivre (tcc1-ch1)
  function sceneComplexArgand(ctx, w, h, t, stepRatio) {
    drawCaptionPill(ctx, w, h, '🔮 MẶT PHẲNG PHỨC ARGAND: z = r·e^(iφ) & CĂN BẬC n');
    const cx = w * 0.5;
    const cy = h * 0.56;
    const r = Math.min(w, h) * 0.32;
    drawAxes2D(ctx, cx, cy, w, h, 'Re', 'Im');

    ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();

    // Regular pentagon of 5th roots rotating gently
    const n = 5;
    const basePhi = t * 0.45 + stepRatio;
    const pts = [];
    for (let k = 0; k < n; k++) {
      const ang = basePhi + (k * 2 * Math.PI) / n;
      pts.push({ x: cx + r * Math.cos(ang), y: cy - r * Math.sin(ang), ang: ang });
    }

    ctx.save();
    ctx.fillStyle = 'rgba(168, 85, 247, 0.12)';
    ctx.strokeStyle = 'rgba(192, 132, 252, 0.6)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    pts.forEach(function (p, i) {
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    });
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    drawArrow(ctx, cx, cy, pts[0].x, pts[0].y, '#fbbf24', 3);
    pts.forEach(function (p, i) {
      drawGlowDot(ctx, p.x, p.y, i === 0 ? 6 : 4.5, i === 0 ? '#fbbf24' : '#34d399');
    });
  }

  // 9. Biến hình lưới tuyến tính Ma trận & Định thức det(A) (tcc1-ch2,3,4,6)
  function sceneMatrixTransform(ctx, w, h, t, stepRatio, writeProg) {
    drawCaptionPill(ctx, w, h, '🎛️ BIẾN ĐỔI TUYẾN TÍNH MA TRẬN A & DIỆN TÍCH |det(A)|');
    const cx = w * 0.46;
    const cy = h * 0.6;
    const u = 48;
    drawAxes2D(ctx, cx, cy, w, h, 'x₁', 'x₂');

    const morph = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(t * 1.0 + stepRatio * 2));
    // Interpolate Identity -> Matrix A = [[1.6, 0.7], [0.4, 1.3]]
    const a11 = 1 + 0.55 * morph, a12 = 0.75 * morph;
    const a21 = 0.35 * morph,     a22 = 1 + 0.25 * morph;

    function mapPt(x, y) {
      return {
        x: cx + (a11 * x + a12 * y) * u,
        y: cy - (a21 * x + a22 * y) * u
      };
    }

    // Transformed grid lines
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.22)';
    ctx.lineWidth = 1.2;
    for (let k = -2; k <= 2; k++) {
      const p1 = mapPt(k, -2), p2 = mapPt(k, 2);
      ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke();
      const q1 = mapPt(-2, k), q2 = mapPt(2, k);
      ctx.beginPath(); ctx.moveTo(q1.x, q1.y); ctx.lineTo(q2.x, q2.y); ctx.stroke();
    }

    // Shaded determinant parallelogram
    const o = mapPt(0, 0), e1 = mapPt(1, 0), e12 = mapPt(1, 1), e2 = mapPt(0, 1);
    ctx.fillStyle = 'rgba(52, 211, 153, 0.26)';
    ctx.strokeStyle = '#34d399';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(o.x, o.y);
    ctx.lineTo(e1.x, e1.y);
    ctx.lineTo(e12.x, e12.y);
    ctx.lineTo(e2.x, e2.y);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    drawArrow(ctx, o.x, o.y, e1.x, e1.y, '#fbbf24', 3.2);
    drawArrow(ctx, o.x, o.y, e2.x, e2.y, '#c084fc', 3.2);

    const detVal = (a11 * a22 - a12 * a21).toFixed(2);
    ctx.font = 'bold 13px "Cambria Math", serif';
    ctx.fillStyle = '#34d399';
    ctx.fillText('S = det(A) = ' + detVal, e12.x - 24, e12.y - 10);
  }

  // 10. Hình chiếu trực giao & Gram-Schmidt (tcc1-ch5)
  function sceneOrthogonalProjection(ctx, w, h, t, stepRatio) {
    drawCaptionPill(ctx, w, h, '📏 HÌNH CHIẾU TRỰC GIAO & TRỰC GIAO HÓA GRAM-SCHMIDT');
    const ox = w * 0.22;
    const oy = h * 0.72;

    const ux = w * 0.62, uy = -h * 0.1;
    const angV = -0.82 - 0.18 * Math.sin(t * 1.1 + stepRatio);
    const lenV = Math.min(w, h) * 0.52;
    const vx = lenV * Math.cos(angV);
    const vy = lenV * Math.sin(angV);

    // Subspace line W
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(ox - 40, oy - uy * (-40 / ux));
    ctx.lineTo(ox + ux * 1.12, oy + uy * 1.12);
    ctx.stroke();

    // Projection of v onto u
    const dot = (vx * ux + vy * uy) / (ux * ux + uy * uy);
    const px = dot * ux;
    const py = dot * uy;

    // Right-angle marker at projection foot
    const uLen = Math.hypot(ux, uy);
    const nuX = ux / uLen, nuY = uy / uLen;
    const nwX = (vx - px), nwY = (vy - py);
    const wLen = Math.hypot(nwX, nwY) || 1;
    const muX = nwX / wLen, muY = nwY / wLen;
    const sq = 11;
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(ox + px - nuX * sq, oy + py - nuY * sq);
    ctx.lineTo(ox + px - nuX * sq + muX * sq, oy + py - nuY * sq + muY * sq);
    ctx.lineTo(ox + px + muX * sq, oy + py + muY * sq);
    ctx.stroke();

    // Dashed drop line
    ctx.save();
    ctx.strokeStyle = 'rgba(192, 132, 252, 0.8)';
    ctx.setLineDash([5, 4]);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(ox + vx, oy + vy);
    ctx.lineTo(ox + px, oy + py);
    ctx.stroke();
    ctx.restore();

    drawArrow(ctx, ox, oy, ox + ux * 0.85, oy + uy * 0.85, '#38bdf8', 2.8);
    drawArrow(ctx, ox, oy, ox + px, oy + py, '#34d399', 3.6);
    drawArrow(ctx, ox, oy, ox + vx, oy + vy, '#fbbf24', 3.2);
    drawArrow(ctx, ox + px, oy + py, ox + vx, oy + vy, '#c084fc', 2.6);

    ctx.font = 'bold 13px "Cambria Math", serif';
    ctx.fillStyle = '#fbbf24';
    ctx.fillText('v⃗', ox + vx - 18, oy + vy - 8);
    ctx.fillStyle = '#34d399';
    ctx.fillText('proj(v⃗)', ox + px * 0.48, oy + py * 0.48 + 20);
    ctx.fillStyle = '#c084fc';
    ctx.fillText('e⃗₂ ⊥ u⃗', ox + (px + vx) / 2 + 10, oy + (py + vy) / 2);
  }

  // 11. Trị riêng, Vector riêng & Xoay trục chính Dạng toàn phương (tcc1-ch7, ch8)
  function sceneEigenConic(ctx, w, h, t, stepRatio) {
    drawCaptionPill(ctx, w, h, '💎 TRỤC CHÍNH VECTOR RIÊNG & CHÍNH TẮC HÓA ELIP');
    const cx = w * 0.5;
    const cy = h * 0.55;
    drawAxes2D(ctx, cx, cy, w, h, 'x₁', 'x₂');

    const rot = (1 - 0.85 * stepRatio) * 0.62 + 0.15 * Math.sin(t * 1.1);
    const a = Math.min(w, h) * 0.34;
    const b = Math.min(w, h) * 0.17;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-rot);

    // Rotated Ellipse x^T A x = 1
    ctx.fillStyle = 'rgba(56, 189, 248, 0.14)';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.ellipse(0, 0, a, b, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Principal Eigenvector Axes
    drawArrow(ctx, 0, 0, a + 16, 0, '#34d399', 3);
    drawArrow(ctx, 0, 0, 0, -(b + 16), '#fbbf24', 3);

    ctx.font = 'bold 12.5px "Cambria Math", serif';
    ctx.fillStyle = '#34d399';
    ctx.fillText('v⃗₁ (λ₁)', a - 28, -10);
    ctx.fillStyle = '#fbbf24';
    ctx.fillText('v⃗₂ (λ₂)', 8, -b - 6);
    ctx.restore();
  }

  // 12. Mặt cong 3D z = f(x, y), Đường mức & Gradient (tcc2-ch1,2,3)
  function scene3DSurfaceGradient(ctx, w, h, t, stepRatio) {
    drawCaptionPill(ctx, w, h, '🏔️ MẶT CONG 3D z = f(x, y), MẶT TIẾP DIỆN & GRADIENT ∇f');
    const cx = w * 0.5;
    const cy = h * 0.64;
    const yaw = 0.65 + 0.28 * Math.sin(t * 0.55 + stepRatio);
    const pitch = 0.46;
    const scale = Math.min(w, h) * 0.22;

    function proj3D(x, y, z) {
      const xr = x * Math.cos(yaw) - y * Math.sin(yaw);
      const yr = x * Math.sin(yaw) + y * Math.cos(yaw);
      return {
        x: cx + xr * scale,
        y: cy + (yr * Math.sin(pitch) - z * Math.cos(pitch)) * scale
      };
    }

    function surfZ(x, y) {
      return 1.25 - 0.42 * (x * x + y * y);
    }

    // Wireframe mesh
    const N = 10;
    ctx.lineWidth = 1.25;
    for (let i = -N; i <= N; i += 2) {
      const u = i / (N * 0.62);
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.36)';
      ctx.beginPath();
      for (let j = -N; j <= N; j++) {
        const v = j / (N * 0.62);
        const p = proj3D(u, v, surfZ(u, v));
        if (j === -N) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();

      ctx.strokeStyle = 'rgba(52, 211, 153, 0.32)';
      ctx.beginPath();
      for (let j = -N; j <= N; j++) {
        const v = j / (N * 0.62);
        const p = proj3D(v, u, surfZ(v, u));
        if (j === -N) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();
    }

    // Peak & Gradient climb particle
    const rClimb = 1.15 * (1 - 0.75 * stepRatio);
    const px = rClimb * Math.cos(t), py = rClimb * Math.sin(t);
    const pt = proj3D(px, py, surfZ(px, py));
    const peak = proj3D(0, 0, surfZ(0, 0));
    drawArrow(ctx, pt.x, pt.y, peak.x, peak.y, '#fbbf24', 2.6);
    drawGlowDot(ctx, peak.x, peak.y, 6, '#34d399');
    drawGlowDot(ctx, pt.x, pt.y, 5, '#fbbf24');
  }

  // 13. Trường Vector & Lưu số Green / Stokes / Tích phân bội (tcc2-ch4, ch5)
  function sceneVectorFieldCirculation(ctx, w, h, t, stepRatio) {
    drawCaptionPill(ctx, w, h, '🌀 TRƯỜNG VECTOR F⃗(x, y) & LƯU SỐ ĐƯỜNG CONG KÍN GREEN');
    const cx = w * 0.5;
    const cy = h * 0.56;
    drawAxes2D(ctx, cx, cy, w, h, 'x', 'y');

    // Swirling vector field F = (-y, x)
    for (let gx = -3; gx <= 3; gx++) {
      for (let gy = -2; gy <= 2; gy++) {
        if (gx === 0 && gy === 0) continue;
        const x = cx + gx * 48;
        const y = cy + gy * 44;
        const vx = gy * 9;
        const vy = -gx * 9;
        drawArrow(ctx, x, y, x + vx, y + vy, 'rgba(56, 189, 248, 0.45)', 1.5);
      }
    }

    // Closed boundary C
    const rx = Math.min(w * 0.28, 118);
    const ry = Math.min(h * 0.26, 82);
    ctx.fillStyle = 'rgba(52, 211, 153, 0.13)';
    ctx.strokeStyle = '#34d399';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Orbiting particle counterclockwise
    const ang = t * 1.5 + stepRatio * Math.PI;
    const px = cx + rx * Math.cos(ang);
    const py = cy - ry * Math.sin(ang);
    const tx = -rx * Math.sin(ang) * 0.35;
    const ty = -ry * Math.cos(ang) * 0.35;
    drawArrow(ctx, px, py, px + tx, py + ty, '#fbbf24', 3);
    drawGlowDot(ctx, px, py, 6, '#fbbf24');
  }

  // 14. Chuỗi số & Tổng hợp sóng Fourier (tcc2-ch6)
  function sceneFourierSeries(ctx, w, h, t, stepRatio) {
    const N = Math.max(1, Math.min(9, 1 + Math.floor(stepRatio * 6) * 2));
    drawCaptionPill(ctx, w, h, '♾️ TỔNG RIÊNG CHUỖI FOURIER (BẬC HÀI N = ' + N + ')');
    const cx = 42;
    const cy = h * 0.56;
    drawAxes2D(ctx, cx, cy, w, h, 'x', 'Sₙ(x)');

    const spanW = w - 76;
    const amp = h * 0.26;

    // Target square wave (dim dashed)
    ctx.save();
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.38)';
    ctx.setLineDash([5, 4]);
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    for (let i = 0; i <= spanW; i += 2) {
      const x = (i / spanW) * Math.PI * 2 + t * 0.8;
      const sq = Math.sin(x) >= 0 ? 0.78 : -0.78;
      if (i === 0) ctx.moveTo(cx + i, cy - sq * amp);
      else ctx.lineTo(cx + i, cy - sq * amp);
    }
    ctx.stroke();
    ctx.restore();

    // Fourier partial sum wave
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    for (let i = 0; i <= spanW; i += 2) {
      const x = (i / spanW) * Math.PI * 2 + t * 0.8;
      let sum = 0;
      for (let k = 1; k <= N; k += 2) {
        sum += (4 / (Math.PI * k)) * Math.sin(k * x);
      }
      const py = cy - sum * amp * 0.78;
      if (i === 0) ctx.moveTo(cx + i, py);
      else ctx.lineTo(cx + i, py);
    }
    ctx.stroke();
  }

  // 15. Trường hướng PTVP (Slope Field) & Quỹ đạo nghiệm Cauchy / Laplace (tcc2-ch7)
  function sceneSlopeFieldODE(ctx, w, h, t, stepRatio, writeProg) {
    drawCaptionPill(ctx, w, h, '⚙️ TRƯỜNG HƯỚNG VI PHÂN & ĐƯỜNG CONG NGHIỆM CAUCHY y(t)');
    const cx = 46;
    const cy = h * 0.56;
    drawAxes2D(ctx, cx, cy, w, h, 't', 'y(t)');

    const spanW = w - 80;
    const sy = h * 0.31;

    // Slope field mini-segments for y' = -0.45*y + cos(2t)
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.3)';
    ctx.lineWidth = 1.3;
    for (let gx = 16; gx < spanW; gx += 34) {
      for (let gy = -2; gy <= 2; gy++) {
        const tv = (gx / spanW) * 6;
        const yv = gy * 0.45;
        const slope = -0.5 * yv + 0.85 * Math.cos(1.8 * tv);
        const ang = Math.atan(slope * 0.5);
        const px = cx + gx;
        const py = cy - yv * sy;
        ctx.beginPath();
        ctx.moveTo(px - 8 * Math.cos(ang), py + 8 * Math.sin(ang));
        ctx.lineTo(px + 8 * Math.cos(ang), py - 8 * Math.sin(ang));
        ctx.stroke();
      }
    }

    // Glowing solution trajectory y(t) growing across domain
    const reveal = clamp(0.25 + 0.75 * ((stepRatio * 0.75 + 0.25 * writeProg)), 0.15, 1);
    const maxI = Math.floor(spanW * reveal);
    ctx.strokeStyle = '#34d399';
    ctx.lineWidth = 3;
    ctx.beginPath();
    let tipX = cx, tipY = cy;
    for (let i = 0; i <= maxI; i += 2) {
      const tv = (i / spanW) * 6;
      const yv = 0.88 * Math.exp(-0.32 * tv) * Math.cos(2.3 * tv - t * 0.7);
      tipX = cx + i;
      tipY = cy - yv * sy;
      if (i === 0) ctx.moveTo(tipX, tipY);
      else ctx.lineTo(tipX, tipY);
    }
    ctx.stroke();

    // Initial point y(0) = y_0 & live leading dot
    drawGlowDot(ctx, cx, cy - 0.88 * Math.cos(-t * 0.7) * sy, 6, '#fbbf24');
    drawGlowDot(ctx, tipX, tipY, 5.5, '#34d399');
  }

  // 16. Khảo sát đồ thị: Cực trị, Điểm uốn & Tiệm cận (calc1-ch4)
  function sceneCurveSketching(ctx, w, h, t, stepRatio) {
    drawCaptionPill(ctx, w, h, '📉 KHẢO SÁT HÀM SỐ: CỰC ĐẠI – ĐIỂM UỐN – CỰC TIỂU');
    const cx = w * 0.5;
    const cy = h * 0.55;
    const sx = 54;
    const sy = 36;
    drawAxes2D(ctx, cx, cy, w, h, 'x', 'y');

    // Cubic y = (1/3)x^3 - x
    function f(x) { return (x * x * x) / 3 - x; }

    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    for (let x = -2.45; x <= 2.45; x += 0.04) {
      const px = cx + x * sx;
      const py = cy - f(x) * sy;
      if (x === -2.45) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Horizontal tangent bars at x = -1 (Max) and x = +1 (Min)
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2.2;
    for (const xm of [-1, 1]) {
      const ym = f(xm);
      ctx.beginPath();
      ctx.moveTo(cx + xm * sx - 24, cy - ym * sy);
      ctx.lineTo(cx + xm * sx + 24, cy - ym * sy);
      ctx.stroke();
      drawGlowDot(ctx, cx + xm * sx, cy - ym * sy, 6, '#fbbf24');
    }
    // Inflection point at (0, 0)
    drawGlowDot(ctx, cx, cy, 6, '#c084fc');

    const sxScan = 2.1 * Math.sin(t * 1.1 + stepRatio);
    drawGlowDot(ctx, cx + sxScan * sx, cy - f(sxScan) * sy, 4.8, '#34d399');

    ctx.font = 'bold 12px "Segoe UI", sans-serif';
    ctx.fillStyle = '#fbbf24';
    ctx.fillText('Cực đại', cx - sx - 24, cy - f(-1) * sy - 12);
    ctx.fillText('Cực tiểu', cx + sx - 22, cy - f(1) * sy + 22);
    ctx.fillStyle = '#c084fc';
    ctx.fillText('Điểm uốn I', cx + 8, cy - 8);
  }

  // 17. Tổng Riemann mịn dần thành diện tích tích phân (calc1-ch5, ch6)
  function sceneRiemannIntegral(ctx, w, h, t, stepRatio) {
    const nRects = Math.round(5 + stepRatio * 18 + 3 * (0.5 + 0.5 * Math.sin(t)));
    drawCaptionPill(ctx, w, h, '🏛️ TỔNG RIEMANN → DIỆN TÍCH TÍCH PHÂN ∫ f(x) dx (n = ' + nRects + ')');
    const ox = 42;
    const oy = h * 0.78;
    const spanW = w - 84;
    const sy = h * 0.48;
    drawAxes2D(ctx, ox, oy, w, h, 'x', 'f(x)');

    function f(u) {
      return 0.32 + 0.52 * Math.sin(u * Math.PI * 0.95) + 0.16 * u;
    }

    const a = 0.08, b = 0.92;
    const dx = (b - a) / nRects;

    for (let i = 0; i < nRects; i++) {
      const uMid = a + (i + 0.5) * dx;
      const val = f(uMid);
      const rx = ox + (a + i * dx) * spanW;
      const rw = dx * spanW - 1;
      const rh = val * sy;
      ctx.fillStyle = 'rgba(52, 211, 153, 0.28)';
      ctx.strokeStyle = 'rgba(52, 211, 153, 0.75)';
      ctx.lineWidth = 1.2;
      ctx.fillRect(rx, oy - rh, Math.max(1, rw), rh);
      ctx.strokeRect(rx, oy - rh, Math.max(1, rw), rh);
    }

    // Smooth curve f(x) on top
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    for (let u = 0; u <= 1.0; u += 0.02) {
      const px = ox + u * spanW;
      const py = oy - f(u) * sy;
      if (u === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
  }

  // 18. Khối tròn xoay 3D quanh trục Ox (calc1-ch7)
  function sceneSolidOfRevolution(ctx, w, h, t, stepRatio) {
    drawCaptionPill(ctx, w, h, '🎡 KHỐI TRÒN XOAY 3D QUANH TRỤC Ox: V = π ∫ [f(x)]² dx');
    const ox = 52;
    const cy = h * 0.56;
    const spanW = w - 104;

    // Axis of revolution Ox
    ctx.strokeStyle = 'rgba(203, 213, 225, 0.55)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(26, cy);
    ctx.lineTo(w - 24, cy);
    ctx.stroke();

    function radiusFn(u) {
      return (h * 0.26) * (0.38 + 0.55 * Math.sin(u * Math.PI * 0.85 + 0.3));
    }

    // Draw 3D translucent washer/disk slices
    const slices = 9;
    for (let i = 0; i <= slices; i++) {
      const u = i / slices;
      const x = ox + u * spanW;
      const r = radiusFn(u);
      ctx.save();
      ctx.fillStyle = i === Math.floor(stepRatio * slices)
        ? 'rgba(251, 191, 36, 0.28)'
        : 'rgba(56, 189, 248, 0.12)';
      ctx.strokeStyle = i === Math.floor(stepRatio * slices)
        ? '#fbbf24'
        : 'rgba(56, 189, 248, 0.48)';
      ctx.lineWidth = i === Math.floor(stepRatio * slices) ? 2.2 : 1.2;
      ctx.beginPath();
      ctx.ellipse(x, cy, 13, r, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // Top and bottom profile curves
    for (const sgn of [-1, 1]) {
      ctx.strokeStyle = sgn === -1 ? '#34d399' : 'rgba(52, 211, 153, 0.5)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let u = 0; u <= 1.01; u += 0.03) {
        const x = ox + u * spanW;
        const y = cy + sgn * radiusFn(u);
        if (u === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    // Orbiting highlight dot on highlighted slice
    const uAct = clamp(stepRatio, 0.1, 0.9);
    const xAct = ox + uAct * spanW;
    const rAct = radiusFn(uAct);
    const spin = t * 2.4;
    drawGlowDot(ctx, xAct + 13 * Math.cos(spin), cy + rAct * Math.sin(spin), 5.5, '#fbbf24');
  }

  /**
   * Hàm điều phối vẽ 1 khung hình minh họa cho bất kỳ công thức nào (dùng cho cả Web & VideoExporter)
   */
  function renderVisualFrame(ctx, w, h, formula, stepIdx, totalSteps, writeProg, timeSec) {
    if (!ctx) return;
    ctx.save();
    drawStudioBackdrop(ctx, w, h);

    const chId = (formula && formula.chapterId) || '';
    const stepRatio = totalSteps > 1 ? (stepIdx / (totalSteps - 1)) : 0.5;
    const t = typeof timeSec === 'number' ? timeSec : 0;
    const wp = typeof writeProg === 'number' ? writeProg : 1;

    if (chId === 'prereq-ch1-arithmetic') {
      sceneNumberLineBalance(ctx, w, h, t, stepRatio, wp);
    } else if (chId === 'prereq-ch2-identities') {
      sceneGeometricIdentity(ctx, w, h, t, stepRatio, wp);
    } else if (chId === 'prereq-ch3-powers-logs') {
      sceneExpLogMirror(ctx, w, h, t, stepRatio);
    } else if (chId === 'prereq-ch4-trigonometry') {
      sceneUnitCircleWave(ctx, w, h, t, stepRatio);
    } else if (chId === 'prereq-ch5-equations-poly') {
      sceneQuadraticParabola(ctx, w, h, t, stepRatio);
    } else if (chId === 'prereq-ch6-basic-calc' || chId === 'calc1-ch3-derivatives-differentials') {
      sceneDerivativeTangent(ctx, w, h, t, stepRatio, wp);
    } else if (
      chId === 'prereq-ch7-sequences-limits' ||
      chId === 'calc1-ch1-functions-limits' ||
      chId === 'calc1-ch2-continuity'
    ) {
      sceneLimitSqueeze(ctx, w, h, t, stepRatio);
    } else if (chId === 'tcc1-ch1-sets-complex-maps') {
      sceneComplexArgand(ctx, w, h, t, stepRatio);
    } else if (
      chId === 'tcc1-ch2-matrices-determinants' ||
      chId === 'tcc1-ch3-linear-systems' ||
      chId === 'tcc1-ch4-vector-spaces' ||
      chId === 'tcc1-ch6-linear-maps'
    ) {
      sceneMatrixTransform(ctx, w, h, t, stepRatio, wp);
    } else if (chId === 'tcc1-ch5-euclidean-spaces') {
      sceneOrthogonalProjection(ctx, w, h, t, stepRatio);
    } else if (chId === 'tcc1-ch7-eigen-diagonalization' || chId === 'tcc1-ch8-quadratic-forms') {
      sceneEigenConic(ctx, w, h, t, stepRatio);
    } else if (
      chId === 'tcc2-ch1-multivariable-limits' ||
      chId === 'tcc2-ch2-partial-derivatives' ||
      chId === 'tcc2-ch3-multivariable-extrema'
    ) {
      scene3DSurfaceGradient(ctx, w, h, t, stepRatio);
    } else if (chId === 'tcc2-ch4-multiple-integrals' || chId === 'tcc2-ch5-line-surface-integrals') {
      sceneVectorFieldCirculation(ctx, w, h, t, stepRatio);
    } else if (chId === 'tcc2-ch6-series') {
      sceneFourierSeries(ctx, w, h, t, stepRatio);
    } else if (chId === 'tcc2-ch7-ode-laplace') {
      sceneSlopeFieldODE(ctx, w, h, t, stepRatio, wp);
    } else if (chId === 'calc1-ch4-derivative-applications') {
      sceneCurveSketching(ctx, w, h, t, stepRatio);
    } else if (chId === 'calc1-ch5-indefinite-integrals' || chId === 'calc1-ch6-definite-improper-integrals') {
      sceneRiemannIntegral(ctx, w, h, t, stepRatio);
    } else if (chId === 'calc1-ch7-integral-applications') {
      sceneSolidOfRevolution(ctx, w, h, t, stepRatio);
    } else {
      sceneDerivativeTangent(ctx, w, h, t, stepRatio, wp);
    }

    ctx.restore();
  }

  /**
   * React Component: Live 60fps Animated Mathematical Visual Stage
   */
  function MathVisualCanvas(props) {
    const canvasRef = useRef(null);
    const propsRef = useRef(props);
    propsRef.current = props;

    useEffect(function () {
      let rafId = null;
      const t0 = performance.now();

      function frame(now) {
        const canvas = canvasRef.current;
        if (canvas) {
          const ctx = canvas.getContext('2d');
          const p = propsRef.current;
          const timeSec = (now - t0) / 1000;
          renderVisualFrame(
            ctx,
            canvas.width,
            canvas.height,
            p.formula,
            p.stepIdx || 0,
            p.totalSteps || 1,
            typeof p.writeProgress === 'number' ? p.writeProgress : 1,
            timeSec
          );
        }
        rafId = requestAnimationFrame(frame);
      }

      rafId = requestAnimationFrame(frame);
      return function () {
        if (rafId) cancelAnimationFrame(rafId);
      };
    }, []);

    return h('canvas', {
      ref: canvasRef,
      width: props.width || 500,
      height: props.height || 340,
      className: 'math-visual-canvas ' + (props.className || ''),
      onClick: props.onClick || undefined
    });
  }

  global.MathVisualizer = {
    renderVisualFrame: renderVisualFrame,
    MathVisualCanvas: MathVisualCanvas
  };
})(typeof window !== 'undefined' ? window : globalThis);
