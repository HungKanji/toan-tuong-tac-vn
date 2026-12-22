/**
 * MathRenderer — Bộ kết xuất KaTeX tốc độ cao hỗ trợ:
 * 1. 5 Macro Mã Màu Đồng Bộ trên Bảng Phấn (\hlT, \hlR, \hlA, \hlC, \hlM) qua \htmlClass
 * 2. Kết xuất chuỗi văn bản tiếng Việt có nhúng $...$ và $$...$$
 * 3. Bóc tách phân đoạn màu cho Engine Xuất Video HTML5 Canvas (.webm)
 */
(function (global) {
  'use strict';

  const KATEX_MACROS = {
    '\\hlT': '\\htmlClass{hl-transform}{#1}',
    '\\hlR': '\\htmlClass{hl-result}{#1}',
    '\\hlA': '\\htmlClass{hl-applied}{#1}',
    '\\hlC': '\\htmlClass{hl-cancel}{#1}',
    '\\hlM': '\\htmlClass{hl-move}{#1}',
    '\\R': '\\mathbb{R}',
    '\\N': '\\mathbb{N}',
    '\\Z': '\\mathbb{Z}',
    '\\Q': '\\mathbb{Q}',
    '\\C': '\\mathbb{C}',
    '\\arccot': '\\operatorname{arccot}',
    '\\rank': '\\operatorname{rank}',
    '\\tr': '\\operatorname{tr}',
    '\\Ker': '\\operatorname{Ker}',
    '\\Im': '\\operatorname{Im}',
    '\\adj': '\\operatorname{adj}',
    '\\divg': '\\operatorname{div}',
    '\\rot': '\\operatorname{rot}'
  };

  function renderLatexToHtml(latex, displayMode) {
    if (!latex) return '';
    const str = String(latex).trim();
    if (!global.katex) {
      return '<code>' + escapeHtml(str) + '</code>';
    }
    try {
      return global.katex.renderToString(str, {
        displayMode: Boolean(displayMode),
        throwOnError: false,
        strict: false,
        trust: true,
        macros: Object.assign({}, KATEX_MACROS)
      });
    } catch (err) {
      return '<code class="math-fallback">' + escapeHtml(str) + '</code>';
    }
  }

  function escapeHtml(text) {
    return String(text || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /**
   * Kết xuất chuỗi tiếng Việt có chứa công thức inline $...$ hoặc display $$...$$
   * Hỗ trợ trọn vẹn in đậm **...** bọc bên ngoài công thức **$...$** và xuống dòng.
   */
  function renderMixedTextToHtml(text) {
    if (!text) return '';
    const raw = String(text);
    const mathBlocks = [];
    const tokenized = raw.replace(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g, function (token) {
      const idx = mathBlocks.length;
      if (token.startsWith('$$') && token.endsWith('$$')) {
        mathBlocks.push(renderLatexToHtml(token.slice(2, -2), true));
      } else {
        mathBlocks.push(renderLatexToHtml(token.slice(1, -1), false));
      }
      return '\uE000MATH' + idx + '\uE001';
    });

    let formatted = formatInlineMarkdown(escapeHtml(tokenized));
    formatted = formatted.replace(/\n/g, '<br/>');
    return formatted.replace(/\uE000MATH(\d+)\uE001/g, function (_, idxStr) {
      return mathBlocks[parseInt(idxStr, 10)] || '';
    });
  }

  function formatInlineMarkdown(escaped) {
    return escaped
      .replace(/\*\*([^*\n]+?)\*\*/g, '<strong>$1</strong>')
      .replace(/`([^`\n]+?)`/g, '<code class="inline-code">$1</code>');
  }

  /**
   * Chuyển biểu thức LaTeX kèm macro màu thành mảng các token { text, colorType }
   * dùng cho bộ vẽ HTML5 Canvas khi xuất file video .webm thật (không bị lỗi CORS SVG).
   */
  function tokenizeLatexForCanvas(latex) {
    if (!latex) return [];
    const src = String(latex);
    const tokens = [];
    let i = 0;
    const macroMap = {
      '\\hlT{': 'transform',
      '\\hlR{': 'result',
      '\\hlA{': 'applied',
      '\\hlC{': 'cancel',
      '\\hlM{': 'move'
    };

    let buf = '';
    function flushPlain() {
      if (buf) {
        const pretty = prettifyLatexReadable(buf);
        if (pretty) tokens.push({ text: pretty, type: 'normal' });
        buf = '';
      }
    }

    while (i < src.length) {
      let matchedMacro = null;
      for (const prefix in macroMap) {
        if (src.startsWith(prefix, i)) {
          matchedMacro = prefix;
          break;
        }
      }
      if (matchedMacro) {
        flushPlain();
        const ctype = macroMap[matchedMacro];
        i += matchedMacro.length;
        let depth = 1;
        let inner = '';
        while (i < src.length && depth > 0) {
          if (src[i] === '\\' && i + 1 < src.length) {
            inner += src[i] + src[i + 1];
            i += 2;
            continue;
          }
          if (src[i] === '{') depth++;
          else if (src[i] === '}') {
            depth--;
            if (depth === 0) {
              i++;
              break;
            }
          }
          inner += src[i];
          i++;
        }
        const prettyInner = prettifyLatexReadable(inner);
        if (prettyInner) {
          tokens.push({ text: prettyInner, type: ctype });
        }
      } else {
        buf += src[i];
        i++;
      }
    }
    flushPlain();
    return tokens;
  }

  /**
   * Chuyển đổi các lệnh LaTeX phổ biến sang ký hiệu Toán Unicode đẹp mắt cho Canvas 2D
   */
  function prettifyLatexReadable(tex) {
    if (!tex) return '';
    let s = String(tex);

    // Strip nested \hlX if any remained inside
    let prev = '';
    while (s !== prev) {
      prev = s;
      s = s.replace(/\\hl[TRACM]\{([^{}]*)\}/g, '$1');
    }

    // Matrix / cases environments
    s = s.replace(/\\begin\{[pbvV]?matrix\}([\s\S]*?)\\end\{[pbvV]?matrix\}/g, function (_, body) {
      const rows = body.split('\\\\').map(function (r) {
        return r.split('&').map(function (c) { return c.trim(); }).join('  ');
      });
      return '[ ' + rows.join(' ; ') + ' ]';
    });
    s = s.replace(/\\begin\{cases\}([\s\S]*?)\\end\{cases\}/g, function (_, body) {
      const rows = body.split('\\\\').map(function (r) {
        return r.replace(/&/g, ' ').trim();
      });
      return '{ ' + rows.join(' | ') + ' }';
    });

    // Fractions & roots (iterative for 2 levels)
    for (let pass = 0; pass < 3; pass++) {
      s = s.replace(/\\(?:d|t)?frac\{([^{}]*)\}\{([^{}]*)\}/g, '($1)/($2)');
      s = s.replace(/\\sqrt\[([^{}\]]*)\]\{([^{}]*)\}/g, 'ⁿ√[$1]($2)');
      s = s.replace(/\\sqrt\{([^{}]*)\}/g, '√($1)');
      s = s.replace(/\\overline\{([^{}]*)\}/g, '$1̄');
      s = s.replace(/\\vec\{([^{}]*)\}/g, '$1⃗');
      s = s.replace(/\\text\{([^{}]*)\}/g, '$1');
      s = s.replace(/\\operatorname\{([^{}]*)\}/g, '$1');
      s = s.replace(/\\mathbb\{([^{}]*)\}/g, '$1');
      s = s.replace(/\\mathcal\{([^{}]*)\}/g, '$1');
    }

    const symMap = [
      ['\\infty', '∞'], ['\\pm', '±'], ['\\mp', '∓'], ['\\cdot', '·'], ['\\times', '×'],
      ['\\div', '÷'], ['\\neq', '≠'], ['\\ne', '≠'], ['\\leq', '≤'], ['\\le', '≤'],
      ['\\geq', '≥'], ['\\ge', '≥'], ['\\approx', '≈'], ['\\sim', '~'], ['\\equiv', '≡'],
      ['\\iff', '⇔'], ['\\Leftrightarrow', '⇔'], ['\\Rightarrow', '⇒'], ['\\implies', '⇒'],
      ['\\rightarrow', '→'], ['\\to', '→'], ['\\leftarrow', '←'], ['\\mapsto', '↦'],
      ['\\forall', '∀'], ['\\exists', '∃'], ['\\in', '∈'], ['\\notin', '∉'],
      ['\\subset', '⊂'], ['\\subseteq', '⊆'], ['\\cup', '∪'], ['\\cap', '∩'],
      ['\\emptyset', '∅'], ['\\setminus', '\\'], ['\\partial', '∂'], ['\\nabla', '∇'],
      ['\\iint', '∬'], ['\\iiint', '∭'], ['\\oint', '∮'], ['\\int', '∫'], ['\\sum', '∑'], ['\\prod', '∏'],
      ['\\alpha', 'α'], ['\\beta', 'β'], ['\\gamma', 'γ'], ['\\Gamma', 'Γ'],
      ['\\delta', 'δ'], ['\\Delta', 'Δ'], ['\\epsilon', 'ε'], ['\\varepsilon', 'ε'],
      ['\\theta', 'θ'], ['\\lambda', 'λ'], ['\\mu', 'μ'], ['\\pi', 'π'], ['\\Pi', 'Π'],
      ['\\rho', 'ρ'], ['\\sigma', 'σ'], ['\\Sigma', 'Σ'], ['\\tau', 'τ'],
      ['\\varphi', 'φ'], ['\\phi', 'ϕ'], ['\\omega', 'ω'], ['\\Omega', 'Ω'],
      ['\\perp', '⊥'], ['\\parallel', '∥'], ['\\angle', '∠'], ['\\circ', '∘'],
      ['\\left', ''], ['\\right', ''], ['\\,', ' '], ['\\;', ' '], ['\\quad', '  '], ['\\qquad', '   '],
      ['\\ln', 'ln'], ['\\log', 'log'], ['\\sin', 'sin'], ['\\cos', 'cos'], ['\\tan', 'tan'], ['\\cot', 'cot'],
      ['\\arcsin', 'arcsin'], ['\\arccos', 'arccos'], ['\\arctan', 'arctan'],
      ['\\sinh', 'sinh'], ['\\cosh', 'cosh'], ['\\tanh', 'tanh'], ['\\lim', 'lim'], ['\\det', 'det']
    ];

    symMap.forEach(function (pair) {
      s = s.split(pair[0]).join(pair[1]);
    });

    // Clean simple superscripts ^2, ^3, ^n
    const supDigits = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', 'n': 'ⁿ', '+': '⁺', '-': '⁻' };
    s = s.replace(/\^\{([0-9n+-]+)\}/g, function (_, grp) {
      return grp.split('').map(function (c) { return supDigits[c] || c; }).join('');
    });
    s = s.replace(/\^([0-9n])/g, function (_, c) { return supDigits[c] || ('^' + c); });

    s = s.replace(/\{([^{}]*)\}/g, '$1');
    s = s.replace(/\s+/g, ' ');
    return s;
  }

  // React Components (Auto-fit font-size so wide equations NEVER clip or scroll horizontally!)
  function MathBlock(props) {
    const html = renderLatexToHtml(props.latex, props.display !== false);
    const isInline = Boolean(props.inline);
    const boxRef = global.React.useRef(null);

    global.React.useEffect(function () {
      if (isInline || props.autoFit === false) return;
      const el = boxRef.current;
      if (!el) return;

      function fitWidth() {
        el.style.fontSize = '';
        const kSpan = el.querySelector('.katex-html') || el.querySelector('.katex');
        if (!kSpan) return;
        const availW = el.clientWidth - 8;
        const contentW = Math.max(kSpan.scrollWidth, Math.ceil(kSpan.getBoundingClientRect().width));
        if (availW > 80 && contentW > availW) {
          const ratio = Math.max(0.54, availW / contentW);
          el.style.fontSize = (ratio * 100).toFixed(1) + '%';
        }
      }

      fitWidth();
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(fitWidth);
      }
      window.addEventListener('resize', fitWidth);
      return function () { window.removeEventListener('resize', fitWidth); };
    }, [html, isInline, props.autoFit]);

    return global.React.createElement(isInline ? 'span' : 'div', {
      ref: isInline ? undefined : boxRef,
      className: 'math-render ' + (props.className || ''),
      style: props.style || undefined,
      dangerouslySetInnerHTML: { __html: html }
    });
  }

  function MixedText(props) {
    const html = renderMixedTextToHtml(props.text);
    return global.React.createElement(props.tag || 'span', {
      className: 'mixed-text ' + (props.className || ''),
      style: props.style || undefined,
      dangerouslySetInnerHTML: { __html: html }
    });
  }

  global.MathRenderer = {
    renderLatexToHtml: renderLatexToHtml,
    renderMixedTextToHtml: renderMixedTextToHtml,
    tokenizeLatexForCanvas: tokenizeLatexForCanvas,
    prettifyLatexReadable: prettifyLatexReadable,
    MathBlock: MathBlock,
    MixedText: MixedText
  };
})(typeof window !== 'undefined' ? window : globalThis);
