/**
 * VideoExporter — Engine quay & xuất video HD 1280×720 .webm KÈM GIỌNG GIẢNG & CÔNG THỨC TOÁN THẬT 100%
 * Bao gồm:
 * - Bộ vẽ Toán Học 2D Thực Thụ (CanvasMathTypesetter) vẽ trực tiếp phân số 2 tầng có gạch ngang,
 *   dấu căn bậc hai/bậc n kéo mái ngang trên biểu thức, chỉ số mũ/dưới thật, ma trận nhiều dòng nhiều cột,
 *   dấu tích phân ∫ / tổng ∑ cỡ lớn, chữ L hoa Laplace ℒ⁻¹{...} và 5 hộp mã màu đồng bộ — TUYỆT ĐỐI KHÔNG còn ký hiệu LaTeX thô!
 */
(function (global) {
  'use strict';

  const HL_STYLES = {
    transform: { fg: '#fbbf24', bg: 'rgba(245, 158, 11, 0.20)', border: '#f59e0b' },
    result:    { fg: '#34d399', bg: 'rgba(16, 185, 129, 0.20)', border: '#10b981' },
    applied:   { fg: '#38bdf8', bg: 'rgba(56, 189, 248, 0.20)', border: '#0284c7' },
    cancel:    { fg: '#f87171', bg: 'rgba(239, 68, 68, 0.18)', border: '#ef4444', strike: true },
    move:      { fg: '#c084fc', bg: 'rgba(192, 132, 252, 0.20)', border: '#a855f7' }
  };

  const CMD_SYMBOLS = {
    alpha: 'α', beta: 'β', gamma: 'γ', Gamma: 'Γ', delta: 'δ', Delta: 'Δ',
    epsilon: 'ε', varepsilon: 'ε', zeta: 'ζ', eta: 'η', theta: 'θ', Theta: 'Θ',
    lambda: 'λ', Lambda: 'Λ', mu: 'μ', nu: 'ν', xi: 'ξ', pi: 'π', Pi: 'Π',
    rho: 'ρ', sigma: 'σ', Sigma: 'Σ', tau: 'τ', phi: 'ϕ', varphi: 'φ', Phi: 'Φ',
    chi: 'χ', psi: 'ψ', omega: 'ω', Omega: 'Ω',
    infty: '∞', pm: '±', mp: '∓', cdot: '·', times: '×', div: '÷',
    neq: '≠', ne: '≠', leq: '≤', le: '≤', geq: '≥', ge: '≥', approx: '≈',
    sim: '∼', equiv: '≡', iff: ' ⇔ ', Leftrightarrow: ' ⇔ ', Rightarrow: ' ⇒ ',
    implies: ' ⇒ ', to: ' → ', rightarrow: ' → ', leftarrow: ' ← ', mapsto: ' ↦ ',
    forall: '∀', exists: '∃', nexists: '∄', in: ' ∈ ', notin: ' ∉ ',
    subset: ' ⊂ ', subseteq: ' ⊆ ', cup: ' ∪ ', cap: ' ∩ ', setminus: ' \\ ',
    emptyset: '∅', partial: '∂', nabla: '∇', perp: '⊥', parallel: '∥', circ: '∘',
    int: '∫', iint: '∬', iiint: '∭', oint: '∮', sum: '∑', prod: '∏',
    sin: 'sin ', cos: 'cos ', tan: 'tan ', cot: 'cot ',
    arcsin: 'arcsin ', arccos: 'arccos ', arctan: 'arctan ', arccot: 'arccot ',
    sinh: 'sinh ', cosh: 'cosh ', tanh: 'tanh ',
    ln: 'ln ', log: 'log ', lim: 'lim', det: 'det ', rank: 'rank ', tr: 'tr ',
    quad: '   ', qquad: '     ', ',': ' ', ';': ' ', ':': ' ', '!': '',
    '{': '{', '}': '}', '|': ' | ', mid: ' | ', dots: '…', cdots: '⋯', ldots: '…'
  };

  const SIZING_IGNORE = new Set(['left', 'right', 'big', 'Big', 'bigg', 'Bigg', 'displaystyle', 'textstyle']);
  const MATHCAL_MAP = { L: 'ℒ', F: 'ℱ', D: '𝒟', P: '𝒫', H: 'ℋ' };
  const MATHBB_MAP = { R: 'ℝ', N: 'ℕ', Z: 'ℤ', Q: 'ℚ', C: 'ℂ' };

  // ==================== LATEX AST PARSER & 2D CANVAS TYPESETTER ====================
  function parseLatexAST(src) {
    let pos = 0;
    const n = src.length;

    function readBraced() {
      while (pos < n && src[pos] === ' ') pos++;
      if (pos >= n) return [];
      if (src[pos] !== '{') {
        const single = readAtom();
        return single ? [single] : [];
      }
      pos++; // skip '{'
      const nodes = parseSeq('}');
      if (pos < n && src[pos] === '}') pos++;
      return nodes;
    }

    function readBracketOpt() {
      while (pos < n && src[pos] === ' ') pos++;
      if (pos < n && src[pos] === '[') {
        pos++;
        const nodes = parseSeq(']');
        if (pos < n && src[pos] === ']') pos++;
        return nodes;
      }
      return null;
    }

    function readRawUntilEndEnv(envName) {
      const tag = '\\end{' + envName + '}';
      const idx = src.indexOf(tag, pos);
      if (idx === -1) {
        const rest = src.slice(pos);
        pos = n;
        return rest;
      }
      const body = src.slice(pos, idx);
      pos = idx + tag.length;
      return body;
    }

    function readAtom() {
      if (pos >= n) return null;
      const ch = src[pos];
      if (ch === '{') {
        pos++;
        const grp = parseSeq('}');
        if (pos < n && src[pos] === '}') pos++;
        return { type: 'group', children: grp };
      }
      if (ch === '\\') {
        pos++;
        if (pos >= n) return null;
        if (!/[A-Za-z]/.test(src[pos])) {
          const sym = src[pos++];
          const mapped = CMD_SYMBOLS[sym];
          return { type: 'text', value: mapped !== undefined ? mapped : sym };
        }
        let cmd = '';
        while (pos < n && /[A-Za-z]/.test(src[pos])) cmd += src[pos++];

        if (SIZING_IGNORE.has(cmd)) {
          return { type: 'text', value: '' };
        }
        if (cmd === 'frac' || cmd === 'dfrac' || cmd === 'tfrac') {
          const num = readBraced();
          const den = readBraced();
          return { type: 'frac', num: num, den: den };
        }
        if (cmd === 'sqrt') {
          const deg = readBracketOpt();
          const rad = readBraced();
          return { type: 'sqrt', deg: deg, rad: rad };
        }
        if (cmd === 'hlT' || cmd === 'hlR' || cmd === 'hlA' || cmd === 'hlC' || cmd === 'hlM') {
          const mapRole = { hlT: 'transform', hlR: 'result', hlA: 'applied', hlC: 'cancel', hlM: 'move' };
          return { type: 'hl', role: mapRole[cmd], children: readBraced() };
        }
        if (cmd === 'mathcal') {
          const inner = readBraced();
          const txt = inner.map(function (x) { return x.value || ''; }).join('').trim();
          return { type: 'text', value: MATHCAL_MAP[txt] || txt };
        }
        if (cmd === 'mathbb') {
          const inner = readBraced();
          const txt = inner.map(function (x) { return x.value || ''; }).join('').trim();
          return { type: 'text', value: MATHBB_MAP[txt] || txt };
        }
        if (cmd === 'text' || cmd === 'operatorname' || cmd === 'mathbf' || cmd === 'mathrm') {
          return { type: 'group', children: readBraced() };
        }
        if (cmd === 'overline' || cmd === 'vec' || cmd === 'widetilde' || cmd === 'hat') {
          return { type: 'overline', children: readBraced() };
        }
        if (cmd === 'xrightarrow') {
          const lbl = readBraced();
          return { type: 'xarrow', label: lbl };
        }
        if (cmd === 'begin') {
          const envNodes = readBraced();
          const envName = envNodes.map(function (x) { return x.value || ''; }).join('').trim();
          if (envName === 'array') readBraced(); // skip col alignment {ccc}
          const rawBody = readRawUntilEndEnv(envName);
          const rows = rawBody.split('\\\\').map(function (r) { return r.trim(); }).filter(Boolean).map(function (rStr) {
            return rStr.split('&').map(function (cellStr) {
              return parseLatexAST(cellStr.trim());
            });
          });
          return { type: 'matrix', env: envName, rows: rows };
        }
        if (Object.prototype.hasOwnProperty.call(CMD_SYMBOLS, cmd)) {
          const isBig = cmd === 'int' || cmd === 'iint' || cmd === 'iiint' || cmd === 'oint' || cmd === 'sum' || cmd === 'prod';
          return { type: isBig ? 'bigop' : 'text', value: CMD_SYMBOLS[cmd] };
        }
        return { type: 'text', value: cmd + ' ' };
      }

      pos++;
      if (ch === '\n' || ch === '\r') return { type: 'text', value: ' ' };
      if (ch === '-') return { type: 'text', value: ' − ' };
      if (ch === '+') return { type: 'text', value: ' + ' };
      if (ch === '=') return { type: 'text', value: ' = ' };
      return { type: 'text', value: ch };
    }

    function parseSeq(stopChar) {
      const list = [];
      while (pos < n) {
        if (stopChar && src[pos] === stopChar) break;
        if (src[pos] === '^' || src[pos] === '_') {
          const kind = src[pos++];
          const scriptNodes = readBraced();
          const prev = list.length ? list[list.length - 1] : { type: 'text', value: '' };
          if (prev.type !== 'supsub') {
            const wrapped = { type: 'supsub', base: [prev], sup: null, sub: null };
            list[list.length - 1] = wrapped;
          }
          if (kind === '^') list[list.length - 1].sup = scriptNodes;
          else list[list.length - 1].sub = scriptNodes;
          continue;
        }
        const atom = readAtom();
        if (atom) list.push(atom);
      }
      return list;
    }

    return parseSeq(null);
  }

  function setMathFont(ctx, sizePx) {
    ctx.font = 'bold ' + Math.max(10, Math.round(sizePx)) + 'px "Cambria Math", "Times New Roman", Georgia, serif';
  }

  function layoutNodes(ctx, nodes, fontSize) {
    const items = nodes.map(function (nd) { return layoutNode(ctx, nd, fontSize); });
    let w = 0, asc = fontSize * 0.72, desc = fontSize * 0.25;
    items.forEach(function (it) {
      it.offsetX = w;
      w += it.w;
      if (it.asc > asc) asc = it.asc;
      if (it.desc > desc) desc = it.desc;
    });
    return { type: 'seq', items: items, w: w, asc: asc, desc: desc, fontSize: fontSize };
  }

  function layoutNode(ctx, nd, fs) {
    if (nd.type === 'text') {
      const txt = (nd.value || '').replace(/\s+/g, ' ');
      setMathFont(ctx, fs);
      const w = txt ? ctx.measureText(txt).width : 0;
      return { type: 'text', text: txt, w: w, asc: fs * 0.75, desc: fs * 0.24, fs: fs };
    }
    if (nd.type === 'bigop') {
      const bfs = fs * 1.45;
      setMathFont(ctx, bfs);
      const w = ctx.measureText(nd.value).width + 4;
      return { type: 'bigop', text: nd.value, w: w, asc: bfs * 0.76, desc: bfs * 0.34, fs: bfs };
    }
    if (nd.type === 'group') {
      return layoutNodes(ctx, nd.children, fs);
    }
    if (nd.type === 'overline') {
      const inner = layoutNodes(ctx, nd.children, fs);
      return { type: 'overline', inner: inner, w: inner.w + 2, asc: inner.asc + 5, desc: inner.desc };
    }
    if (nd.type === 'xarrow') {
      const lbl = layoutNodes(ctx, nd.label, fs * 0.68);
      const w = Math.max(32, lbl.w + 16);
      return { type: 'xarrow', lbl: lbl, w: w, asc: Math.max(fs * 0.75, lbl.asc + lbl.desc + 8), desc: fs * 0.2 };
    }
    if (nd.type === 'hl') {
      const inner = layoutNodes(ctx, nd.children, fs);
      return { type: 'hl', role: nd.role, inner: inner, w: inner.w + 10, asc: inner.asc + 4, desc: inner.desc + 4 };
    }
    if (nd.type === 'frac') {
      const sfs = Math.max(11, fs * 0.84);
      const num = layoutNodes(ctx, nd.num, sfs);
      const den = layoutNodes(ctx, nd.den, sfs);
      const w = Math.max(num.w, den.w) + 12;
      const axis = fs * 0.32;
      const asc = axis + 5 + num.asc + num.desc;
      const desc = Math.max(4, (den.asc + den.desc + 5) - axis);
      return { type: 'frac', num: num, den: den, w: w, asc: asc, desc: desc, axis: axis };
    }
    if (nd.type === 'sqrt') {
      const rad = layoutNodes(ctx, nd.rad, fs);
      const deg = nd.deg ? layoutNodes(ctx, nd.deg, Math.max(9, fs * 0.6)) : null;
      const hookW = Math.max(12, (deg ? deg.w + 6 : 12));
      return {
        type: 'sqrt', rad: rad, deg: deg, hookW: hookW,
        w: hookW + rad.w + 6, asc: rad.asc + 7, desc: rad.desc + 2
      };
    }
    if (nd.type === 'supsub') {
      const base = layoutNodes(ctx, nd.base, fs);
      const sfs = Math.max(10, fs * 0.68);
      const sup = nd.sup ? layoutNodes(ctx, nd.sup, sfs) : null;
      const sub = nd.sub ? layoutNodes(ctx, nd.sub, sfs) : null;
      const scriptW = Math.max(sup ? sup.w : 0, sub ? sub.w : 0) + 2;
      const asc = Math.max(base.asc, sup ? (base.asc * 0.55 + sup.asc + sup.desc * 0.5) : 0);
      const desc = Math.max(base.desc, sub ? (base.desc * 0.4 + sub.asc * 0.6 + sub.desc) : 0);
      return { type: 'supsub', base: base, sup: sup, sub: sub, w: base.w + scriptW, asc: asc, desc: desc };
    }
    if (nd.type === 'matrix') {
      const cfs = Math.max(11, fs * 0.8);
      const cellLayouts = nd.rows.map(function (r) {
        return r.map(function (c) { return layoutNodes(ctx, c, cfs); });
      });
      const numRows = cellLayouts.length || 1;
      let numCols = 1;
      cellLayouts.forEach(function (r) { if (r.length > numCols) numCols = r.length; });
      const colWidths = new Array(numCols).fill(0);
      const rowAsc = new Array(numRows).fill(cfs * 0.7);
      const rowDesc = new Array(numRows).fill(cfs * 0.25);

      cellLayouts.forEach(function (r, ri) {
        r.forEach(function (c, ci) {
          if (c.w > colWidths[ci]) colWidths[ci] = c.w;
          if (c.asc > rowAsc[ri]) rowAsc[ri] = c.asc;
          if (c.desc > rowDesc[ri]) rowDesc[ri] = c.desc;
        });
      });
      const innerW = colWidths.reduce(function (a, b) { return a + b; }, 0) + Math.max(0, numCols - 1) * 14;
      const totalH = rowAsc.reduce(function (a, b) { return a + b; }, 0) +
                     rowDesc.reduce(function (a, b) { return a + b; }, 0) + Math.max(0, numRows - 1) * 6 + 6;
      const axis = fs * 0.3;
      return {
        type: 'matrix', env: nd.env, cells: cellLayouts, colWidths: colWidths,
        rowAsc: rowAsc, rowDesc: rowDesc, innerW: innerW, totalH: totalH,
        w: innerW + 20, asc: totalH / 2 + axis, desc: Math.max(4, totalH / 2 - axis)
      };
    }
    return { type: 'text', text: '', w: 0, asc: fs * 0.7, desc: fs * 0.2, fs: fs };
  }

  function drawBox(ctx, box, x, baselineY, color) {
    if (box.type === 'seq') {
      box.items.forEach(function (it) {
        drawBox(ctx, it, x + it.offsetX, baselineY, color);
      });
      return;
    }
    if (box.type === 'text' || box.type === 'bigop') {
      if (!box.text) return;
      setMathFont(ctx, box.fs);
      ctx.fillStyle = color;
      ctx.fillText(box.text, x, baselineY);
      return;
    }
    if (box.type === 'overline') {
      drawBox(ctx, box.inner, x + 1, baselineY, color);
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(x, baselineY - box.inner.asc - 2);
      ctx.lineTo(x + box.inner.w + 2, baselineY - box.inner.asc - 2);
      ctx.stroke();
      return;
    }
    if (box.type === 'xarrow') {
      const ay = baselineY - 6;
      drawBox(ctx, box.lbl, x + (box.w - box.lbl.w) / 2, ay - 5, '#fbbf24');
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(x + 3, ay);
      ctx.lineTo(x + box.w - 4, ay);
      ctx.lineTo(x + box.w - 9, ay - 4);
      ctx.moveTo(x + box.w - 4, ay);
      ctx.lineTo(x + box.w - 9, ay + 4);
      ctx.stroke();
      return;
    }
    if (box.type === 'hl') {
      const st = HL_STYLES[box.role] || HL_STYLES.result;
      const top = baselineY - box.inner.asc - 3;
      const h = box.inner.asc + box.inner.desc + 6;
      ctx.save();
      roundRect(ctx, x + 1, top, box.w - 2, h, 5);
      ctx.fillStyle = st.bg;
      ctx.fill();
      ctx.strokeStyle = st.border;
      ctx.lineWidth = 1.2;
      ctx.stroke();
      drawBox(ctx, box.inner, x + 5, baselineY, st.fg);
      if (st.strike) {
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(x + 3, top + h - 4);
        ctx.lineTo(x + box.w - 3, top + 4);
        ctx.stroke();
      }
      ctx.restore();
      return;
    }
    if (box.type === 'frac') {
      const barY = baselineY - box.axis;
      const numX = x + (box.w - box.num.w) / 2;
      const denX = x + (box.w - box.den.w) / 2;
      drawBox(ctx, box.num, numX, barY - 5 - box.num.desc, color);
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(x + 3, barY);
      ctx.lineTo(x + box.w - 3, barY);
      ctx.stroke();
      drawBox(ctx, box.den, denX, barY + 5 + box.den.asc, color);
      return;
    }
    if (box.type === 'sqrt') {
      const topY = baselineY - box.rad.asc - 4;
      const botY = baselineY + box.rad.desc + 1;
      const midX = x + box.hookW * 0.45;
      const apexX = x + box.hookW;
      if (box.deg) {
        drawBox(ctx, box.deg, x + 1, (topY + botY) * 0.52, color);
      }
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(x + 2, (topY + botY) * 0.62);
      ctx.lineTo(midX, botY);
      ctx.lineTo(apexX, topY);
      ctx.lineTo(x + box.w - 2, topY);
      ctx.stroke();
      drawBox(ctx, box.rad, apexX + 3, baselineY, color);
      return;
    }
    if (box.type === 'supsub') {
      drawBox(ctx, box.base, x, baselineY, color);
      const sx = x + box.base.w + 1;
      if (box.sup) {
        drawBox(ctx, box.sup, sx, baselineY - box.base.asc * 0.55 - box.sup.desc * 0.3, color);
      }
      if (box.sub) {
        drawBox(ctx, box.sub, sx, baselineY + box.base.desc * 0.35 + box.sub.asc * 0.72, color);
      }
      return;
    }
    if (box.type === 'matrix') {
      const topY = baselineY - box.asc + 2;
      const botY = topY + box.totalH - 4;
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.8;
      if (box.env === 'cases') {
        // Left curly brace
        const midY = (topY + botY) / 2;
        ctx.beginPath();
        ctx.moveTo(x + 8, topY);
        ctx.quadraticCurveTo(x + 4, topY, x + 4, midY - 4);
        ctx.lineTo(x + 1, midY);
        ctx.lineTo(x + 4, midY + 4);
        ctx.quadraticCurveTo(x + 4, botY, x + 8, botY);
        ctx.stroke();
      } else if (box.env === 'vmatrix') {
        ctx.beginPath();
        ctx.moveTo(x + 4, topY); ctx.lineTo(x + 4, botY);
        ctx.moveTo(x + box.w - 4, topY); ctx.lineTo(x + box.w - 4, botY);
        ctx.stroke();
      } else if (box.env !== 'aligned') {
        // Parentheses / brackets
        ctx.beginPath();
        ctx.moveTo(x + 8, topY); ctx.lineTo(x + 3, topY); ctx.lineTo(x + 3, botY); ctx.lineTo(x + 8, botY);
        ctx.moveTo(x + box.w - 8, topY); ctx.lineTo(x + box.w - 3, topY); ctx.lineTo(x + box.w - 3, botY); ctx.lineTo(x + box.w - 8, botY);
        ctx.stroke();
      }

      let curY = topY + 3;
      box.cells.forEach(function (row, ri) {
        const baseR = curY + box.rowAsc[ri];
        let cx = x + 10;
        row.forEach(function (cell, ci) {
          const offset = box.env === 'cases' || box.env === 'aligned' ? 0 : (box.colWidths[ci] - cell.w) / 2;
          drawBox(ctx, cell, cx + offset, baseR, color);
          cx += box.colWidths[ci] + 14;
        });
        curY += box.rowAsc[ri] + box.rowDesc[ri] + 6;
      });
    }
  }

  function drawRealMathOnCanvas(ctx, latex, x, centerY, maxWidth, maxHeight, baseFontSize) {
    const ast = parseLatexAST(String(latex || ''));
    let fs = baseFontSize || 21;
    let layout = layoutNodes(ctx, ast, fs);
    const totalH = layout.asc + layout.desc;
    let scale = 1;
    if (layout.w > maxWidth && layout.w > 1) scale = Math.min(scale, maxWidth / layout.w);
    if (totalH > maxHeight && totalH > 1) scale = Math.min(scale, maxHeight / totalH);

    ctx.save();
    ctx.translate(x, centerY);
    if (scale < 0.995) ctx.scale(scale, scale);
    const baselineOffset = (layout.asc - layout.desc) / 2;
    drawBox(ctx, layout, 0, baselineOffset, '#f8fafc');
    ctx.restore();
  }

  function pickMimeType(withAudio) {
    if (typeof MediaRecorder === 'undefined') return null;
    const candidates = withAudio
      ? ['video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm']
      : ['video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm'];
    for (let i = 0; i < candidates.length; i++) {
      if (MediaRecorder.isTypeSupported(candidates[i])) return candidates[i];
    }
    return '';
  }

  function wrapLines(ctx, text, maxWidth) {
    const words = String(text || '').split(/\s+/).filter(Boolean);
    const lines = [];
    let cur = '';
    for (let i = 0; i < words.length; i++) {
      const test = cur ? cur + ' ' + words[i] : words[i];
      if (ctx.measureText(test).width > maxWidth && cur) {
        lines.push(cur);
        cur = words[i];
      } else {
        cur = test;
      }
    }
    if (cur) lines.push(cur);
    return lines;
  }

  function roundRect(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  async function exportExampleToWebm(options) {
    const formula = options.formula;
    const example = options.example;
    const onProgress = options.onProgress || function () {};

    const steps = example.steps || [];
    const totalSteps = steps.length;

    const AudioCtx = global.AudioContext || global.webkitAudioContext;
    let audioCtx = null;
    let audioDest = null;
    const decodedBuffers = [];
    let hasAnyAudio = false;

    if (AudioCtx && global.SpeechNarrator && global.SpeechNarrator.getAudioBlobForExport) {
      try {
        audioCtx = new AudioCtx();
        if (audioCtx.state === 'suspended') await audioCtx.resume();
        audioDest = audioCtx.createMediaStreamDestination();

        for (let i = 0; i < totalSteps; i++) {
          onProgress(Math.round(((i + 1) / totalSteps) * 15), i + 1, totalSteps);
          const st = steps[i];
          const blob = await global.SpeechNarrator.getAudioBlobForExport(st.narrationText || st.explanation);
          if (blob) {
            const arrBuf = await blob.arrayBuffer();
            const audioBuf = await audioCtx.decodeAudioData(arrBuf);
            decodedBuffers.push(audioBuf);
            hasAnyAudio = true;
          } else {
            decodedBuffers.push(null);
          }
        }
      } catch (e) {
        hasAnyAudio = false;
      }
    }

    const mimeType = pickMimeType(hasAnyAudio);
    if (mimeType === null) {
      throw new Error('Trình duyệt không hỗ trợ MediaRecorder để xuất video .webm.');
    }

    const W = 1280, H = 720, FPS = 30;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    const visCanvas = document.createElement('canvas');
    visCanvas.width = 520;
    visCanvas.height = 410;
    const visCtx = visCanvas.getContext('2d');

    const canvasStream = canvas.captureStream(FPS);
    const combinedTracks = [].concat(canvasStream.getVideoTracks());
    if (hasAnyAudio && audioDest) {
      combinedTracks.push.apply(combinedTracks, audioDest.stream.getAudioTracks());
    }
    const mixedStream = new MediaStream(combinedTracks);

    const recorder = mimeType
      ? new MediaRecorder(mixedStream, { mimeType: mimeType, videoBitsPerSecond: 5000000 })
      : new MediaRecorder(mixedStream);
    const chunks = [];
    recorder.ondataavailable = function (e) { if (e.data && e.data.size > 0) chunks.push(e.data); };
    const stopPromise = new Promise(function (resolve) {
      recorder.onstop = function () { resolve(new Blob(chunks, { type: mimeType || 'video/webm' })); };
    });

    recorder.start(200);

    function drawCinemaFrame(activeIdx, writeProgress, simTimeSec) {
      ctx.fillStyle = '#0b101b';
      ctx.fillRect(0, 0, W, H);

      ctx.fillStyle = '#111827';
      ctx.fillRect(0, 0, W, 56);
      ctx.fillStyle = '#38bdf8';
      ctx.font = 'bold 16px "Segoe UI", system-ui, sans-serif';
      ctx.fillText('TOÁN ĐẠI HỌC TƯƠNG TÁC • ' + ((formula && formula.title) || '').slice(0, 68), 26, 34);

      const totalProg = (activeIdx + writeProgress) / Math.max(1, totalSteps);
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(0, 56, W, 4);
      ctx.fillStyle = '#3b82f6';
      ctx.fillRect(0, 56, W * totalProg, 4);

      // Left Visual Stage
      const leftX = 24, leftY = 76, leftW = 524, leftH = 500;
      roundRect(ctx, leftX, leftY, leftW, leftH, 14);
      ctx.fillStyle = '#0f172a';
      ctx.fill();
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      if (global.MathVisualizer) {
        global.MathVisualizer.renderVisualFrame(visCtx, 520, 410, formula, activeIdx, totalSteps, writeProgress, simTimeSec);
        ctx.save();
        roundRect(ctx, leftX + 2, leftY + 2, 520, 410, 12);
        ctx.clip();
        ctx.drawImage(visCanvas, leftX + 2, leftY + 2);
        ctx.restore();
      }

      roundRect(ctx, leftX + 16, leftY + 428, 236, 48, 10);
      ctx.fillStyle = '#131d31'; ctx.fill(); ctx.strokeStyle = '#26354d'; ctx.stroke();
      ctx.fillStyle = '#94a3b8'; ctx.font = 'bold 12px "Segoe UI", sans-serif';
      ctx.fillText('TIẾN ĐỘ BƯỚC GIẢI:', leftX + 30, leftY + 457);
      ctx.fillStyle = '#f8fafc'; ctx.fillText((activeIdx + 1) + ' / ' + totalSteps, leftX + 170, leftY + 457);

      roundRect(ctx, leftX + 268, leftY + 428, 240, 48, 10);
      ctx.fillStyle = '#131d31'; ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#94a3b8'; ctx.fillText('THUYẾT MINH:', leftX + 284, leftY + 457);
      ctx.fillStyle = '#34d399'; ctx.fillText(hasAnyAudio ? '🔊 TIẾNG VIỆT AI' : 'PHỤ ĐỀ CHI TIẾT', leftX + 378, leftY + 457);

      // Right Stage with REAL 2D Math Typesetter!
      const rx = 572, ry = 74, rw = 684;
      roundRect(ctx, rx, ry, rw, 46, 10);
      ctx.fillStyle = '#10192d'; ctx.fill(); ctx.strokeStyle = '#263654'; ctx.stroke();
      roundRect(ctx, rx + 12, ry + 11, 60, 24, 5);
      ctx.fillStyle = '#10b981'; ctx.fill();
      ctx.fillStyle = '#041e15'; ctx.font = 'bold 11px "Segoe UI", sans-serif';
      ctx.fillText('ĐỀ BÀI', rx + 22, ry + 27);
      drawRealMathOnCanvas(ctx, example.problemLatex, rx + 84, ry + 23, rw - 100, 36, 17);

      const curStep = steps[activeIdx];
      const cardY = ry + 56, cardH = 196;
      roundRect(ctx, rx, cardY, rw, cardH, 12);
      ctx.fillStyle = '#131c2e'; ctx.fill(); ctx.strokeStyle = '#2563eb'; ctx.lineWidth = 1.8; ctx.stroke();

      ctx.fillStyle = '#38bdf8'; ctx.font = 'bold 12.5px "Segoe UI", sans-serif';
      ctx.fillText(
        'BƯỚC ' + curStep.stepIndex + '/' + totalSteps + ': ' + String(curStep.actionTag || curStep.title).toUpperCase(),
        rx + 18, cardY + 24
      );

      if (activeIdx > 0 && curStep.transitionLabel) {
        ctx.fillStyle = '#fbbf24'; ctx.font = 'bold 12px "Segoe UI", sans-serif';
        ctx.fillText('↳ ' + curStep.transitionLabel.slice(0, 74), rx + 18, cardY + 44);
      }

      // Real 2D Typeset Equation clipped left-to-right!
      ctx.save();
      ctx.beginPath();
      ctx.rect(rx + 14, cardY + 50, (rw - 28) * writeProgress, 104);
      ctx.clip();
      drawRealMathOnCanvas(ctx, curStep.latex, rx + 20, cardY + 100, rw - 40, 92, 20);
      ctx.restore();

      // Clean Vietnamese narration summary below equation (zero raw LaTeX!)
      ctx.fillStyle = '#cbd5e1'; ctx.font = '13.5px "Segoe UI", sans-serif';
      const cleanNote = String(curStep.narrationText || '').trim();
      wrapLines(ctx, cleanNote, rw - 36).slice(0, 2).forEach(function (ln, li) {
        ctx.fillText(ln, rx + 18, cardY + 164 + li * 19);
      });

      const rhyY = cardY + cardH + 10;
      roundRect(ctx, rx, rhyY, rw, 80, 12);
      ctx.fillStyle = '#111827'; ctx.fill(); ctx.strokeStyle = '#1d4ed8'; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.fillStyle = '#38bdf8'; ctx.font = 'bold 12px "Segoe UI", sans-serif';
      ctx.fillText('CÁC NHỊP BIẾN ĐỔI TRONG ĐÁP ÁN', rx + 18, rhyY + 22);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('NHỊP ' + (activeIdx + 1) + ' / ' + totalSteps, rx + rw - 104, rhyY + 22);

      steps.forEach(function (st, idx) {
        const bx = rx + 18 + idx * 54, by = rhyY + 34;
        if (bx + 48 > rx + rw - 10) return;
        roundRect(ctx, bx, by, 46, 32, 8);
        if (idx < activeIdx) { ctx.fillStyle = 'rgba(16, 185, 129, 0.2)'; ctx.strokeStyle = '#10b981'; }
        else if (idx === activeIdx) { ctx.fillStyle = '#2563eb'; ctx.strokeStyle = '#60a5fa'; }
        else { ctx.fillStyle = '#1e293b'; ctx.strokeStyle = '#334155'; }
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = idx < activeIdx ? '#34d399' : '#f8fafc';
        ctx.font = 'bold 13px "Segoe UI", sans-serif';
        ctx.fillText('B' + st.stepIndex, bx + 14, by + 21);
      });

      const chkY = rhyY + 90;
      roundRect(ctx, rx, chkY, rw, 134, 12);
      ctx.fillStyle = '#111827'; ctx.fill(); ctx.strokeStyle = '#1e293b'; ctx.stroke();
      const winStart = Math.max(0, Math.min(activeIdx - 1, Math.max(0, steps.length - 4)));
      steps.slice(winStart, winStart + 4).forEach(function (st, rowI) {
        const realIdx = winStart + rowI, ly = chkY + 26 + rowI * 27;
        ctx.font = 'bold 13px "Segoe UI", sans-serif';
        if (realIdx < activeIdx) { ctx.fillStyle = '#34d399'; ctx.fillText('[XONG] Bước ' + st.stepIndex + ': ' + st.title.slice(0, 56), rx + 18, ly); }
        else if (realIdx === activeIdx) { ctx.fillStyle = '#60a5fa'; ctx.fillText('[ĐANG GIẢI] Bước ' + st.stepIndex + ': ' + st.title.slice(0, 52), rx + 18, ly); }
        else { ctx.fillStyle = '#94a3b8'; ctx.fillText('• Bước ' + st.stepIndex + ': ' + st.title.slice(0, 58), rx + 18, ly); }
      });

      roundRect(ctx, 24, 594, W - 48, 102, 14);
      ctx.fillStyle = '#111827'; ctx.fill(); ctx.strokeStyle = '#1e293b'; ctx.stroke();
      ctx.fillStyle = '#f8fafc'; ctx.font = 'bold 17px "Segoe UI", system-ui, sans-serif';
      ctx.textAlign = 'center';
      const subText = String(curStep.narrationText || '').trim();
      wrapLines(ctx, subText, W - 140).slice(0, 2).forEach(function (ln, idx) {
        ctx.fillText(ln, W / 2, 638 + idx * 26);
      });
      ctx.textAlign = 'left';
    }

    const tStartGlobal = performance.now();
    for (let s = 0; s < totalSteps; s++) {
      const buf = decodedBuffers[s] || null;
      let stepDurationMs = 3000;
      if (buf && audioCtx && audioDest) {
        stepDurationMs = Math.max(2600, Math.round(buf.duration * 1000) + 350);
        const srcNode = audioCtx.createBufferSource();
        srcNode.buffer = buf;
        srcNode.connect(audioDest);
        const monitorGain = audioCtx.createGain();
        monitorGain.gain.value = 0.85;
        srcNode.connect(monitorGain);
        monitorGain.connect(audioCtx.destination);
        srcNode.start();
      }
      const writeMs = Math.min(stepDurationMs * 0.65, 3200);
      const stepT0 = performance.now();
      while (true) {
        const now = performance.now();
        const elapsed = now - stepT0;
        const wProg = Math.min(1, elapsed / Math.max(400, writeMs));
        drawCinemaFrame(s, wProg, (now - tStartGlobal) / 1000);
        const basePct = 15 + Math.round(((s + Math.min(1, elapsed / stepDurationMs)) / totalSteps) * 85);
        onProgress(Math.min(99, basePct), s + 1, totalSteps);
        if (elapsed >= stepDurationMs) break;
        await new Promise(function (r) { setTimeout(r, 1000 / FPS); });
      }
    }

    recorder.stop();
    const blob = await stopPromise;
    if (audioCtx) { try { await audioCtx.close(); } catch (e) {} }

    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = (formula.id || 'video-toan') + '-' + (example.id || 'co-giong-giang') + '.webm';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 15000);
    return blob;
  }

  global.VideoExporter = {
    isSupported: function () { return pickMimeType(false) !== null; },
    exportExampleToWebm: exportExampleToWebm
  };
})(typeof window !== 'undefined' ? window : globalThis);
