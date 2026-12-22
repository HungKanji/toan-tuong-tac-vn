/**
 * CheatSheetView — Tờ Công Thức Tổng Hợp (Cheat Sheet) & Chế độ In / Xuất PDF Gọn Đẹp
 * Cho phép lọc theo Học phần, Chương, hoặc chỉ các công thức đã đánh dấu ⭐,
 * tùy chọn bật/tắt Ví dụ mini & Cảnh báo lỗi sai, tối ưu sẵn CSS @media print.
 */
(function (global) {
  'use strict';

  const React = global.React;
  const h = React.createElement;
  const useState = React.useState;

  function CheatSheetView(props) {
    const bookmarkedIds = props.bookmarkedIds || {};
    const onSelectFormula = props.onSelectFormula;

    const [courseFilter, setCourseFilter] = useState('all');
    const [chapterFilter, setChapterFilter] = useState('all');
    const [onlyBookmarked, setOnlyBookmarked] = useState(false);
    const [showMiniEx, setShowMiniEx] = useState(true);
    const [showTraps, setShowTraps] = useState(true);

    const courses = global.MathRegistry.getCourses();
    const availableChapters = courseFilter === 'all'
      ? []
      : global.MathRegistry.getChaptersByCourse(courseFilter);

    let list = courseFilter === 'all'
      ? global.MathRegistry.getAllFormulas()
      : global.MathRegistry.getFormulasByCourse(courseFilter);

    if (chapterFilter !== 'all') {
      list = list.filter(function (f) { return f.chapterId === chapterFilter; });
    }
    if (onlyBookmarked) {
      list = list.filter(function (f) { return Boolean(bookmarkedIds[f.id]); });
    }

    // Group formulas by chapter for clean academic handout layout
    const groupedByChapter = [];
    const seenChapters = {};
    list.forEach(function (f) {
      if (!seenChapters[f.chapterId]) {
        seenChapters[f.chapterId] = {
          chapter: global.MathRegistry.getChapter(f.chapterId),
          formulas: []
        };
        groupedByChapter.push(seenChapters[f.chapterId]);
      }
      seenChapters[f.chapterId].formulas.push(f);
    });

    return h('div', { className: 'cheatsheet-view-wrap' },
      // Non-printed Filter & Print Toolbar
      h('div', { className: 'cheatsheet-toolbar no-print' },
        h('div', { className: 'cs-toolbar-left' },
          h('h2', { className: 'cs-title' }, '📄 Tờ Công Thức Tổng Hợp (Cheat Sheet & In PDF)'),
          h('p', { className: 'cs-subtitle' },
            'Tổng hợp ' + list.length + ' công thức sắc nét chuẩn in A4. Bấm "In / Lưu PDF" để xuất tài liệu ôn thi.'
          )
        ),

        h('div', { className: 'cs-controls-row' },
          h('select', {
            className: 'cs-select',
            value: courseFilter,
            onChange: function (e) {
              setCourseFilter(e.target.value);
              setChapterFilter('all');
            }
          },
            h('option', { value: 'all' }, '📚 Tất cả 4 Học phần'),
            courses.map(function (c) {
              return h('option', { key: c.id, value: c.id }, c.title);
            })
          ),

          availableChapters.length > 0 && h('select', {
            className: 'cs-select',
            value: chapterFilter,
            onChange: function (e) { setChapterFilter(e.target.value); }
          },
            h('option', { value: 'all' }, 'Tất cả các chương trong môn'),
            availableChapters.map(function (ch) {
              return h('option', { key: ch.id, value: ch.id }, ch.code + ' — ' + ch.title);
            })
          ),

          h('label', { className: 'cs-checkbox-label' },
            h('input', {
              type: 'checkbox',
              checked: onlyBookmarked,
              onChange: function (e) { setOnlyBookmarked(e.target.checked); }
            }),
            ' Chỉ công thức đánh dấu ⭐'
          ),

          h('label', { className: 'cs-checkbox-label' },
            h('input', {
              type: 'checkbox',
              checked: showMiniEx,
              onChange: function (e) { setShowMiniEx(e.target.checked); }
            }),
            ' Kèm ví dụ mini'
          ),

          h('label', { className: 'cs-checkbox-label' },
            h('input', {
              type: 'checkbox',
              checked: showTraps,
              onChange: function (e) { setShowTraps(e.target.checked); }
            }),
            ' Kèm cảnh báo bẫy thi'
          ),

          h('button', {
            type: 'button',
            className: 'btn-primary-sm',
            onClick: function () { window.print(); }
          }, '🖨️ In / Lưu PDF')
        )
      ),

      // Printable Sheet Content
      h('div', { className: 'cheatsheet-document' },
        h('div', { className: 'cs-print-header only-print' },
          h('h1', null, 'SỔ TAY TỔNG HỢP CÔNG THỨC TOÁN ĐẠI HỌC & NỀN TẢNG'),
          h('p', null, 'Hệ thống Học Toán Đại Học Tương Tác Tiếng Việt — Bản in ôn tập chuẩn hóa')
        ),

        groupedByChapter.length === 0
          ? h('div', { className: 'cs-empty' }, 'Không có công thức nào trong bộ lọc hiện tại.')
          : groupedByChapter.map(function (group) {
              const ch = group.chapter;
              return h('section', { key: ch ? ch.id : 'unknown', className: 'cs-chapter-section' },
                ch && h('div', { className: 'cs-chapter-banner' },
                  h('span', { className: 'cs-ch-code' }, ch.code),
                  h('h3', { className: 'cs-ch-name' }, ch.title)
                ),
                h('div', { className: 'cs-cards-grid' },
                  group.formulas.map(function (f) {
                    return h('article', { key: f.id, className: 'cs-formula-card' },
                      h('div', { className: 'cs-card-head' },
                        h('h4', { className: 'cs-f-title' }, f.title),
                        h('button', {
                          type: 'button',
                          className: 'cs-open-btn no-print',
                          onClick: function () { if (onSelectFormula) onSelectFormula(f.id); }
                        }, '🎬 Xem bảng giảng')
                      ),
                      h('div', { className: 'cs-f-equation' },
                        h(global.MathRenderer.MathBlock, { latex: f.formulaLatex, display: true })
                      ),
                      f.conditionsLatex && h('div', { className: 'cs-f-cond' },
                        h('strong', null, 'ĐK: '),
                        h(global.MathRenderer.MathBlock, { latex: f.conditionsLatex, inline: true, display: false })
                      ),
                      h('p', { className: 'cs-f-plain' },
                        h(global.MathRenderer.MixedText, { text: f.plainLanguage })
                      ),
                      showMiniEx && f.miniExampleLatex && h('div', { className: 'cs-f-mini' },
                        h('span', { className: 'cs-mini-tag' }, 'VD: '),
                        h(global.MathRenderer.MathBlock, { latex: f.miniExampleLatex, inline: true, display: false })
                      ),
                      showTraps && f.classicMistakes && f.classicMistakes[0] && h('div', { className: 'cs-f-trap' },
                        h('strong', null, '⚠️ Tránh nhầm: '),
                        h(global.MathRenderer.MixedText, { text: f.classicMistakes[0] })
                      )
                    );
                  })
                )
              );
            })
      )
    );
  }

  global.CheatSheetView = CheatSheetView;
})(typeof window !== 'undefined' ? window : globalThis);
