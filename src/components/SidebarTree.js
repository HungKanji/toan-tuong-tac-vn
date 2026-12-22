/**
 * SidebarTree — Thanh điều hướng dạng cây thông minh:
 * Học phần (Nền tảng -> TCC1 -> TCC2 -> Giải tích) -> Chương -> Bộ lọc cấp độ + Thanh % tiến độ
 */
(function (global) {
  'use strict';

  const React = global.React;
  const h = React.createElement;
  const useState = React.useState;
  const useEffect = React.useEffect;

  const LEVEL_BADGES = {
    'co-ban': { text: 'Cơ bản', cls: 'lvl-basic' },
    'trung-binh': { text: 'Trung bình', cls: 'lvl-mid' },
    'nang-cao': { text: 'Nâng cao', cls: 'lvl-adv' },
    'meo-thi': { text: 'Mẹo thi', cls: 'lvl-tip' }
  };

  function SidebarTree(props) {
    const activeFormulaId = props.activeFormulaId;
    const onSelectFormula = props.onSelectFormula;
    const masteredIds = props.masteredIds || {};
    const bookmarkedIds = props.bookmarkedIds || {};
    const recentIds = props.recentIds || [];
    const levelFilter = props.levelFilter || 'all';
    const onChangeLevelFilter = props.onChangeLevelFilter;
    const mobileOpen = Boolean(props.mobileOpen);
    const onCloseMobile = props.onCloseMobile;

    const courses = global.MathRegistry.getCourses();
    const activeFormula = activeFormulaId ? global.MathRegistry.getFormula(activeFormulaId) : null;

    const [openCourses, setOpenCourses] = useState({
      prereq: true,
      tcc1: true,
      tcc2: false,
      calc1: false
    });
    const [openChapters, setOpenChapters] = useState({});
    const [quickTab, setQuickTab] = useState('tree'); // 'tree' | 'bookmarks' | 'recent'

    // Auto-expand the course & chapter of currently selected formula
    useEffect(function () {
      if (!activeFormula) return;
      setOpenCourses(function (prev) {
        if (prev[activeFormula.courseId]) return prev;
        return Object.assign({}, prev, { [activeFormula.courseId]: true });
      });
      setOpenChapters(function (prev) {
        if (prev[activeFormula.chapterId]) return prev;
        return Object.assign({}, prev, { [activeFormula.chapterId]: true });
      });
    }, [activeFormula && activeFormula.id]);

    function toggleCourse(cid) {
      setOpenCourses(function (prev) {
        return Object.assign({}, prev, { [cid]: !prev[cid] });
      });
    }

    function toggleChapter(chid) {
      setOpenChapters(function (prev) {
        return Object.assign({}, prev, { [chid]: !prev[chid] });
      });
    }

    function handlePickFormula(fid) {
      if (onSelectFormula) onSelectFormula(fid);
      if (onCloseMobile) onCloseMobile();
    }

    const bookmarkedFormulas = Object.keys(bookmarkedIds)
      .filter(function (id) { return bookmarkedIds[id]; })
      .map(function (id) { return global.MathRegistry.getFormula(id); })
      .filter(Boolean);

    const recentFormulas = recentIds
      .map(function (id) { return global.MathRegistry.getFormula(id); })
      .filter(Boolean);

    return h('aside', { className: 'sidebar-nav' + (mobileOpen ? ' mobile-open' : '') },
      // Quick view tabs
      h('div', { className: 'sidebar-top-tabs' },
        h('button', {
          type: 'button',
          className: 'sb-tab-btn' + (quickTab === 'tree' ? ' active' : ''),
          onClick: function () { setQuickTab('tree'); }
        }, '📚 Lộ trình'),
        h('button', {
          type: 'button',
          className: 'sb-tab-btn' + (quickTab === 'bookmarks' ? ' active' : ''),
          onClick: function () { setQuickTab('bookmarks'); }
        }, '⭐ Đánh dấu (' + bookmarkedFormulas.length + ')'),
        h('button', {
          type: 'button',
          className: 'sb-tab-btn' + (quickTab === 'recent' ? ' active' : ''),
          onClick: function () { setQuickTab('recent'); }
        }, '🕒 Gần đây')
      ),

      // Level Filter Bar
      h('div', { className: 'sidebar-level-filter' },
        [
          { id: 'all', label: 'Tất cả' },
          { id: 'co-ban', label: 'Cơ bản' },
          { id: 'trung-binh', label: 'Trung bình' },
          { id: 'nang-cao', label: 'Nâng cao' },
          { id: 'meo-thi', label: 'Mẹo thi' }
        ].map(function (lv) {
          return h('button', {
            key: lv.id,
            type: 'button',
            className: 'lvl-filter-chip' + (levelFilter === lv.id ? ' active' : ''),
            onClick: function () { if (onChangeLevelFilter) onChangeLevelFilter(lv.id); }
          }, lv.label);
        })
      ),

      // Tree Body
      h('div', { className: 'sidebar-scroll-body' },
        quickTab === 'bookmarks' && (
          bookmarkedFormulas.length === 0
            ? h('div', { className: 'sidebar-empty-hint' },
                'Chưa có công thức nào được đánh dấu ⭐. Hãy bấm nút "Đánh dấu cần ôn" ở góc trên mỗi bài học!'
              )
            : h('div', { className: 'flat-formula-list' },
                bookmarkedFormulas.map(function (f) {
                  const lv = LEVEL_BADGES[f.level] || LEVEL_BADGES['co-ban'];
                  return h('button', {
                    key: f.id,
                    type: 'button',
                    className: 'tree-formula-item' + (f.id === activeFormulaId ? ' active' : ''),
                    onClick: function () { handlePickFormula(f.id); }
                  },
                    h('span', { className: 'tfi-status' }, masteredIds[f.id] ? '✅' : '⭐'),
                    h('span', { className: 'tfi-title' }, f.title),
                    h('span', { className: 'tfi-lvl ' + lv.cls }, lv.text)
                  );
                })
              )
        ),

        quickTab === 'recent' && (
          recentFormulas.length === 0
            ? h('div', { className: 'sidebar-empty-hint' }, 'Lịch sử các công thức bạn vừa xem sẽ xuất hiện tại đây.')
            : h('div', { className: 'flat-formula-list' },
                recentFormulas.map(function (f) {
                  const lv = LEVEL_BADGES[f.level] || LEVEL_BADGES['co-ban'];
                  return h('button', {
                    key: f.id,
                    type: 'button',
                    className: 'tree-formula-item' + (f.id === activeFormulaId ? ' active' : ''),
                    onClick: function () { handlePickFormula(f.id); }
                  },
                    h('span', { className: 'tfi-status' }, masteredIds[f.id] ? '✅' : '🕒'),
                    h('span', { className: 'tfi-title' }, f.title),
                    h('span', { className: 'tfi-lvl ' + lv.cls }, lv.text)
                  );
                })
              )
        ),

        quickTab === 'tree' && courses.map(function (course) {
          const chapters = global.MathRegistry.getChaptersByCourse(course.id);
          const courseFormulas = global.MathRegistry.getFormulasByCourse(course.id);
          const masteredCount = courseFormulas.filter(function (f) { return Boolean(masteredIds[f.id]); }).length;
          const pct = courseFormulas.length > 0 ? Math.round((masteredCount / courseFormulas.length) * 100) : 0;
          const isOpen = Boolean(openCourses[course.id]);

          return h('div', { key: course.id, className: 'tree-course-block' },
            h('button', {
              type: 'button',
              className: 'tree-course-header',
              onClick: function () { toggleCourse(course.id); }
            },
              h('div', { className: 'tch-top' },
                h('span', { className: 'tch-icon' }, course.icon),
                h('span', { className: 'tch-title' }, course.shortTitle),
                h('span', { className: 'tch-chevron' }, isOpen ? '▾' : '▸')
              ),
              h('div', { className: 'tch-progress-row' },
                h('div', { className: 'tch-bar-track' },
                  h('div', {
                    className: 'tch-bar-fill',
                    style: { width: pct + '%', backgroundColor: course.accentColor }
                  })
                ),
                h('span', { className: 'tch-pct-text' }, masteredCount + '/' + courseFormulas.length + ' (' + pct + '%)')
              )
            ),

            isOpen && h('div', { className: 'tree-chapters-list' },
              chapters.map(function (ch) {
                const rawFormulas = global.MathRegistry.getFormulasByChapter(ch.id);
                const visibleFormulas = levelFilter === 'all'
                  ? rawFormulas
                  : rawFormulas.filter(function (f) { return f.level === levelFilter; });

                if (levelFilter !== 'all' && visibleFormulas.length === 0) return null;

                const chMastered = rawFormulas.filter(function (f) { return Boolean(masteredIds[f.id]); }).length;
                const chOpen = Boolean(openChapters[ch.id]);

                return h('div', { key: ch.id, className: 'tree-chapter-block' },
                  h('button', {
                    type: 'button',
                    className: 'tree-chapter-header' + (chOpen ? ' open' : ''),
                    onClick: function () { toggleChapter(ch.id); }
                  },
                    h('span', { className: 'ch-icon' }, ch.icon),
                    h('div', { className: 'ch-meta' },
                      h('span', { className: 'ch-code' }, ch.code),
                      h('span', { className: 'ch-title' }, ch.title)
                    ),
                    h('span', { className: 'ch-count-badge' }, chMastered + '/' + rawFormulas.length)
                  ),

                  chOpen && h('div', { className: 'tree-formulas-list' },
                    visibleFormulas.map(function (f) {
                      const lv = LEVEL_BADGES[f.level] || LEVEL_BADGES['co-ban'];
                      const isMastered = Boolean(masteredIds[f.id]);
                      const isBookmarked = Boolean(bookmarkedIds[f.id]);
                      return h('button', {
                        key: f.id,
                        type: 'button',
                        className: 'tree-formula-item' + (f.id === activeFormulaId ? ' active' : ''),
                        onClick: function () { handlePickFormula(f.id); }
                      },
                        h('span', { className: 'tfi-status' },
                          isMastered ? '✅' : (isBookmarked ? '⭐' : '•')
                        ),
                        h('span', { className: 'tfi-title' }, f.title),
                        h('span', { className: 'tfi-lvl ' + lv.cls }, lv.text)
                      );
                    })
                  )
                );
              })
            )
          );
        })
      )
    );
  }

  global.SidebarTree = SidebarTree;
})(typeof window !== 'undefined' ? window : globalThis);
