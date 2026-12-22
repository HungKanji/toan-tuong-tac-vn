/**
 * KnowledgeGraphView — Bản Đồ Liên Kết Công Thức (Knowledge Graph / Prerequisite Tree)
 * Vẽ sơ đồ đồ thị có hướng SVG trực quan:
 * Bấm vào bất kỳ công thức nâng cao nào sẽ thấy toàn bộ các tầng công thức gốc rễ chảy từ
 * Số học / Đại số cấp 2 -> Lượng giác / Đạo hàm cấp 3 -> Công thức hiện tại -> Các bài Toán cao cấp mở khóa tiếp theo!
 */
(function (global) {
  'use strict';

  const React = global.React;
  const h = React.createElement;
  const useState = React.useState;
  const useEffect = React.useEffect;

  function KnowledgeGraphView(props) {
    const activeFormulaId = props.activeFormulaId;
    const onSelectFormula = props.onSelectFormula;
    const onOpenFormulaTrace = props.onOpenFormulaTrace;

    const [focusId, setFocusId] = useState(activeFormulaId);
    const [zoom, setZoom] = useState(1);

    useEffect(function () {
      if (activeFormulaId) setFocusId(activeFormulaId);
    }, [activeFormulaId]);

    const graph = global.MathRegistry.getKnowledgeGraph(focusId, 5);
    const allFormulas = global.MathRegistry.getAllFormulas();

    if (!graph.root) {
      return h('div', { className: 'kg-empty-card' }, 'Chọn một công thức để xem Bản đồ Liên kết Tri thức.');
    }

    // Compute clean left-to-right column positions by depth (upstream negative -> root 0 -> downstream positive)
    const depths = Object.keys(graph.levels)
      .map(function (k) { return parseInt(k, 10); })
      .sort(function (a, b) { return a - b; });

    const NODE_W = 224;
    const NODE_H = 84;
    const COL_GAP = 104;
    const ROW_GAP = 26;

    let maxRows = 1;
    depths.forEach(function (d) {
      if (graph.levels[d].length > maxRows) maxRows = graph.levels[d].length;
    });

    const svgW = Math.max(880, depths.length * (NODE_W + COL_GAP) + 96);
    const svgH = Math.max(460, maxRows * (NODE_H + ROW_GAP) + 120);

    const posById = {};
    depths.forEach(function (d, colIdx) {
      const colNodes = graph.levels[d];
      const totalColH = colNodes.length * NODE_H + (colNodes.length - 1) * ROW_GAP;
      const startY = Math.max(64, (svgH - totalColH) / 2);
      const x = 48 + colIdx * (NODE_W + COL_GAP);

      colNodes.forEach(function (node, rowIdx) {
        posById[node.id] = {
          x: x,
          y: startY + rowIdx * (NODE_H + ROW_GAP),
          depth: d,
          node: node
        };
      });
    });

    function depthColumnTitle(d) {
      if (d === 0) return '🎯 CÔNG THỨC TÂM ĐIỂM';
      if (d < 0) return '🌱 GỐC RỄ TẦNG ' + Math.abs(d);
      return '🚀 MỞ KHÓA TẦNG +' + d;
    }

    return h('div', { className: 'knowledge-graph-container' },
      // Top Graph Toolbar
      h('div', { className: 'kg-toolbar' },
        h('div', { className: 'kg-toolbar-left' },
          h('h3', { className: 'kg-heading' },
            '🕸️ Bản đồ Cây Phụ Thuộc Tri Thức: ',
            h('span', { className: 'kg-focus-name' }, graph.root.title)
          ),
          h('p', { className: 'kg-desc' },
            'Mũi tên chảy từ công thức nền tảng gốc rễ (bên trái) lên công thức đại học nâng cao (bên phải). Bấm vào nút bất kỳ để dịch chuyển tâm đồ thị, hoặc mở giải thích nhanh.'
          )
        ),
        h('div', { className: 'kg-toolbar-controls' },
          h('select', {
            className: 'kg-select-formula',
            value: focusId || '',
            onChange: function (e) { setFocusId(e.target.value); }
          },
            allFormulas.map(function (f) {
              const c = global.MathRegistry.getCourse(f.courseId);
              return h('option', { key: f.id, value: f.id },
                '[' + (c ? c.shortTitle : f.courseId) + '] ' + f.title
              );
            })
          ),
          h('button', {
            type: 'button',
            className: 'btn-secondary-sm',
            onClick: function () { setZoom(function (z) { return Math.max(0.65, +(z - 0.15).toFixed(2)); }); }
          }, '➖ Thu nhỏ'),
          h('button', {
            type: 'button',
            className: 'btn-secondary-sm',
            onClick: function () { setZoom(1); }
          }, Math.round(zoom * 100) + '%'),
          h('button', {
            type: 'button',
            className: 'btn-secondary-sm',
            onClick: function () { setZoom(function (z) { return Math.min(1.5, +(z + 0.15).toFixed(2)); }); }
          }, '➕ Phóng to'),
          focusId !== activeFormulaId && h('button', {
            type: 'button',
            className: 'btn-primary-sm',
            onClick: function () { if (onSelectFormula) onSelectFormula(focusId); }
          }, '🎬 Học bài tâm điểm này')
        )
      ),

      // Legend
      h('div', { className: 'kg-legend-row' },
        h('span', { className: 'kg-leg-item leg-prereq' }, '🟠 Công thức Nền tảng (Cấp 2–3)'),
        h('span', { className: 'kg-leg-item leg-root' }, '🔵 Công thức Tâm điểm đang soi'),
        h('span', { className: 'kg-leg-item leg-main' }, '🟣 Công thức Đại học liên đới / mở khóa'),
        h('span', { className: 'kg-stats-badge' },
          'Tổng cộng ' + graph.nodes.length + ' mắt xích & ' + graph.edges.length + ' luồng kế thừa'
        )
      ),

      // Scrollable Interactive SVG Canvas
      h('div', { className: 'kg-canvas-scroll' },
        h('div', {
          className: 'kg-zoom-stage',
          style: {
            width: Math.round(svgW * zoom) + 'px',
            height: Math.round(svgH * zoom) + 'px'
          }
        },
          h('svg', {
            width: svgW,
            height: svgH,
            viewBox: '0 0 ' + svgW + ' ' + svgH,
            style: {
              transform: 'scale(' + zoom + ')',
              transformOrigin: '0 0'
            },
            className: 'kg-svg'
          },
            h('defs', null,
              h('marker', {
                id: 'kg-arrow-up',
                markerWidth: '9',
                markerHeight: '9',
                refX: '8',
                refY: '4.5',
                orient: 'auto'
              },
                h('path', { d: 'M 0 0 L 9 4.5 L 0 9 z', fill: '#f59e0b' })
              ),
              h('marker', {
                id: 'kg-arrow-down',
                markerWidth: '9',
                markerHeight: '9',
                refX: '8',
                refY: '4.5',
                orient: 'auto'
              },
                h('path', { d: 'M 0 0 L 9 4.5 L 0 9 z', fill: '#a855f7' })
              )
            ),

            // Column Headers
            depths.map(function (d, colIdx) {
              const cx = 48 + colIdx * (NODE_W + COL_GAP) + NODE_W / 2;
              return h('text', {
                key: 'col-hdr-' + d,
                x: cx,
                y: 28,
                textAnchor: 'middle',
                className: 'kg-col-header-text'
              }, depthColumnTitle(d));
            }),

            // Curved Edges
            graph.edges.map(function (edge, idx) {
              const p1 = posById[edge.from];
              const p2 = posById[edge.to];
              if (!p1 || !p2) return null;
              const x1 = p1.x + NODE_W;
              const y1 = p1.y + NODE_H / 2;
              const x2 = p2.x;
              const y2 = p2.y + NODE_H / 2;
              const midX = (x1 + x2) / 2;
              const pathD = 'M ' + x1 + ' ' + y1 + ' C ' + midX + ' ' + y1 + ', ' + midX + ' ' + y2 + ', ' + x2 + ' ' + y2;
              const isUnlock = edge.relation === 'unlocks';

              return h('path', {
                key: edge.from + '-' + edge.to + '-' + idx,
                d: pathD,
                className: 'kg-edge-path ' + (isUnlock ? 'edge-unlock' : 'edge-prereq'),
                markerEnd: isUnlock ? 'url(#kg-arrow-down)' : 'url(#kg-arrow-up)'
              });
            }),

            // Nodes rendered via SVG foreignObject for crisp Vietnamese text & buttons
            graph.nodes.map(function (node) {
              const pos = posById[node.id];
              if (!pos) return null;
              const f = node.formula;
              const isRoot = node.depth === 0;
              const isPrereq = f.kind === 'prerequisite';
              const cls = isRoot ? 'kg-node-root' : (isPrereq ? 'kg-node-prereq' : 'kg-node-main');

              return h('foreignObject', {
                key: node.id,
                x: pos.x,
                y: pos.y,
                width: NODE_W,
                height: NODE_H
              },
                h('div', {
                  className: 'kg-node-card ' + cls,
                  onClick: function () { setFocusId(f.id); }
                },
                  h('div', { className: 'kgn-top' },
                    h('span', { className: 'kgn-badge' },
                      isPrereq ? (f.gradeOrigin || 'Nền tảng') : (f.courseId.toUpperCase())
                    ),
                    h('button', {
                      type: 'button',
                      className: 'kgn-inspect-btn',
                      title: 'Mở Drawer giải thích công thức này',
                      onClick: function (ev) {
                        ev.stopPropagation();
                        if (onOpenFormulaTrace) onOpenFormulaTrace(f.id, null);
                      }
                    }, '🔍')
                  ),
                  h('div', { className: 'kgn-title' }, f.shortTitle || f.title),
                  h('div', { className: 'kgn-sub' },
                    isRoot ? '★ Đang chọn' : 'Bấm để soi nhánh • 🔍 để đọc'
                  )
                )
              );
            })
          )
        )
      )
    );
  }

  global.KnowledgeGraphView = KnowledgeGraphView;
})(typeof window !== 'undefined' ? window : globalThis);
