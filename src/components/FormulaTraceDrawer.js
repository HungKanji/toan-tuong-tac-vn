/**
 * FormulaTraceDrawer — Popup / Drawer Truy Vết Công Thức Đệ Quy Đa Tầng (Không rời khỏi bài đang học!)
 * Hiển thị đầy đủ:
 * 1. Đường dẫn đệ quy (Breadcrumb Stack) cho phép đào sâu vô hạn xuống tận quy tắc dấu / phân số lớp 6
 * 2. Tên công thức & Biểu thức tổng quát đóng khung sắc nét + Điều kiện áp dụng
 * 3. Giải thích bằng ngôn ngữ đời thường siêu dễ hiểu
 * 4. Bảng Ánh Xạ Biến Số Trực Quan (a, b, u, v <-> chính xác cụm biểu thức nào trong bước đang xem)
 * 5. Ví dụ mini 1 dòng siêu dễ
 * 6. Cảnh báo lỗi sai kinh điển
 * 7. Liên kết đệ quy xuống các công thức nền tảng sâu hơn + Nút chuyển thẳng sang học bài giảng của công thức này
 */
(function (global) {
  'use strict';

  const React = global.React;
  const h = React.createElement;

  function FormulaTraceDrawer(props) {
    const stack = props.traceStack || []; // Array of { formulaId, refContext }
    const onClose = props.onClose;
    const onPushTrace = props.onPushTrace;
    const onPopTo = props.onPopTo;
    const onNavigateToFormula = props.onNavigateToFormula;

    if (!stack.length) return null;

    const currentEntry = stack[stack.length - 1];
    const formula = global.MathRegistry.getFormula(currentEntry.formulaId);
    const refContext = currentEntry.refContext || null;

    if (!formula) {
      return h('div', { className: 'trace-drawer-backdrop', onClick: onClose },
        h('aside', {
          className: 'trace-drawer-panel',
          onClick: function (e) { e.stopPropagation(); }
        },
          h('div', { className: 'trace-drawer-header' },
            h('h3', null, 'Không tìm thấy công thức: ' + currentEntry.formulaId),
            h('button', { type: 'button', className: 'icon-close-btn', onClick: onClose }, '✕')
          )
        )
      );
    }

    const deeperPrereqs = (formula.prerequisiteIds || [])
      .map(function (pid) { return global.MathRegistry.getFormula(pid); })
      .filter(Boolean);

    const dependents = global.MathRegistry.getDependents(formula.id);

    return h('div', { className: 'trace-drawer-backdrop', onClick: onClose },
      h('aside', {
        className: 'trace-drawer-panel',
        onClick: function (e) { e.stopPropagation(); }
      },
        // Top Header & Breadcrumb Stack
        h('div', { className: 'trace-drawer-header' },
          h('div', { className: 'trace-header-top' },
            h('span', {
              className: 'trace-kind-pill ' + (formula.kind === 'prerequisite' ? 'is-prereq' : 'is-main')
            }, formula.kind === 'prerequisite'
              ? ('🌱 Gốc rễ • ' + (formula.gradeOrigin || 'Nền tảng'))
              : ('🎓 Đại học • ' + (formula.universityTopic || 'Toán cao cấp'))
            ),
            h('button', {
              type: 'button',
              className: 'icon-close-btn',
              onClick: onClose,
              title: 'Đóng bảng truy vết (quay lại bảng phấn)'
            }, '✕ Đóng')
          ),

          // Recursive Breadcrumb trail
          stack.length > 1 && h('div', { className: 'trace-breadcrumbs' },
            stack.map(function (item, idx) {
              const f = global.MathRegistry.getFormula(item.formulaId);
              const isLast = idx === stack.length - 1;
              return h('span', { key: item.formulaId + '-' + idx, className: 'trace-crumb-item' },
                idx > 0 && h('span', { className: 'crumb-sep' }, ' → '),
                h('button', {
                  type: 'button',
                  className: 'crumb-btn' + (isLast ? ' active' : ''),
                  onClick: function () { if (!isLast) onPopTo(idx); }
                }, f ? (f.shortTitle || f.title) : item.formulaId)
              );
            })
          ),

          h('h3', { className: 'trace-formula-title' }, formula.title)
        ),

        // Scrollable Drawer Body
        h('div', { className: 'trace-drawer-body' },
          // 1. General Formula Box
          h('section', { className: 'trace-section' },
            h('div', { className: 'trace-sec-label' }, '📐 Biểu thức tổng quát'),
            h('div', { className: 'trace-main-equation-box' },
              h(global.MathRenderer.MathBlock, { latex: formula.formulaLatex, display: true }),
              formula.conditionsLatex && h('div', { className: 'trace-condition-note' },
                h('span', null, 'Điều kiện: '),
                h(global.MathRenderer.MathBlock, { latex: formula.conditionsLatex, inline: true, display: false })
              )
            )
          ),

          // 2. Variable Mapping Table (Exact mapping in the current step!)
          refContext && (refContext.whyUsed || (refContext.mappings && refContext.mappings.length > 0)) && h('section', { className: 'trace-section trace-mapping-highlight' },
            h('div', { className: 'trace-sec-label' }, '🎯 Áp dụng trực tiếp vào bước bạn đang xem'),
            refContext.whyUsed && h('p', { className: 'trace-why-text' },
              h(global.MathRenderer.MixedText, { text: refContext.whyUsed })
            ),
            refContext.mappings && refContext.mappings.length > 0 && h('div', { className: 'mapping-table' },
              refContext.mappings.map(function (mp, i) {
                return h('div', { key: i, className: 'mapping-row' },
                  h('div', { className: 'mapping-sym' },
                    h('span', { className: 'mapping-caption' }, 'Ký hiệu gốc'),
                    h(global.MathRenderer.MathBlock, { latex: mp.symbolLatex, inline: true, display: false })
                  ),
                  h('div', { className: 'mapping-arrow' }, '⟷'),
                  h('div', { className: 'mapping-expr' },
                    h('span', { className: 'mapping-caption' }, 'Trong bài hiện tại'),
                    h(global.MathRenderer.MathBlock, { latex: mp.expressionLatex, inline: true, display: false })
                  ),
                  mp.note && h('div', { className: 'mapping-note' },
                    h(global.MathRenderer.MixedText, { text: mp.note })
                  )
                );
              })
            )
          ),

          // 3. Plain Language Explanation ("Giải thích đời thường cho người mất gốc")
          h('section', { className: 'trace-section' },
            h('div', { className: 'trace-sec-label' }, '🗣️ Hiểu nôm na bằng ngôn ngữ đời thường'),
            h('div', { className: 'trace-plain-box' },
              h(global.MathRenderer.MixedText, { text: formula.plainLanguage })
            )
          ),

          // 4. One-Line Super Easy Mini Example
          h('section', { className: 'trace-section' },
            h('div', { className: 'trace-sec-label' }, '⚡ Ví dụ mini 1 dòng siêu dễ'),
            h('div', { className: 'trace-mini-example-box' },
              h(global.MathRenderer.MathBlock, { latex: formula.miniExampleLatex, display: true }),
              formula.miniExampleNote && h('div', { className: 'trace-mini-note' },
                h(global.MathRenderer.MixedText, { text: formula.miniExampleNote })
              )
            )
          ),

          // 5. Classic Mistakes Warning
          formula.classicMistakes && formula.classicMistakes.length > 0 && h('section', { className: 'trace-section' },
            h('div', { className: 'trace-sec-label' }, '🚨 Cảnh báo lỗi sai kinh điển'),
            h('ul', { className: 'trace-mistakes-list' },
              formula.classicMistakes.map(function (errText, idx) {
                return h('li', { key: idx },
                  h(global.MathRenderer.MixedText, { text: errText })
                );
              })
            )
          ),

          // 6. Recursive Drill-down Links to Deeper Roots!
          h('section', { className: 'trace-section' },
            h('div', { className: 'trace-sec-label' }, '🌳 Đào sâu tiếp xuống gốc rễ tạo nên công thức này'),
            deeperPrereqs.length === 0
              ? h('div', { className: 'trace-leaf-notice' },
                  '✅ Đây đã là quy tắc gốc rễ sơ cấp nhất (viên gạch nền tảng đầu tiên)!'
                )
              : h('div', { className: 'trace-recursive-grid' },
                  deeperPrereqs.map(function (pf) {
                    return h('button', {
                      key: pf.id,
                      type: 'button',
                      className: 'trace-deeper-btn',
                      onClick: function () { onPushTrace(pf.id, null); }
                    },
                      h('div', { className: 'tdb-top' },
                        h('span', { className: 'tdb-origin' }, pf.gradeOrigin || pf.universityTopic || 'Công thức gốc'),
                        h('span', { className: 'tdb-arrow' }, 'Đào sâu →')
                      ),
                      h('div', { className: 'tdb-title' }, pf.title),
                      h('div', { className: 'tdb-tex' },
                        h(global.MathRenderer.MathBlock, { latex: pf.formulaLatex, display: false })
                      )
                    );
                  })
                )
          ),

          // Downstream dependents summary
          dependents.length > 0 && h('section', { className: 'trace-section' },
            h('div', { className: 'trace-sec-label' }, '🚀 Công thức này mở khóa cho (' + dependents.length + ' bài nâng cao)'),
            h('div', { className: 'trace-dependents-pills' },
              dependents.slice(0, 8).map(function (df) {
                return h('button', {
                  key: df.id,
                  type: 'button',
                  className: 'dependent-pill-btn',
                  onClick: function () { onPushTrace(df.id, null); }
                }, df.shortTitle || df.title);
              })
            )
          )
        ),

        // Drawer Footer CTA: Jump to full interactive Chalkboard Video of this traced formula!
        h('div', { className: 'trace-drawer-footer' },
          stack.length > 1 && h('button', {
            type: 'button',
            className: 'btn-secondary-sm',
            onClick: function () { onPopTo(stack.length - 2); }
          }, '← Quay lại tầng trên'),
          h('button', {
            type: 'button',
            className: 'btn-primary-sm',
            onClick: function () {
              if (onNavigateToFormula) onNavigateToFormula(formula.id);
              onClose();
            }
          }, '🎬 Mở Video Bảng Phấn của công thức này')
        )
      )
    );
  }

  global.FormulaTraceDrawer = FormulaTraceDrawer;
})(typeof window !== 'undefined' ? window : globalThis);
