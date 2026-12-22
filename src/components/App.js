/**
 * App.js — Điều phối trung tâm của Nền tảng Học Toán Đại Học Tương Tác Tiếng Việt
 * Quản lý:
 * - 3 Chủ đề giao diện (Bảng phấn xanh cổ điển, Dark Studio hiện đại, Bảng trắng Sáng)
 * - Trạng thái học tập lưu tự động trong localStorage (Đã hiểu, Đánh dấu khó, Ghi chú, Lịch sử, Điểm Quiz)
 * - Chuyển đổi mượt giữa Bảng Giảng Vi Bước, Bản Đồ Liên Kết Công Thức và Tờ Công Thức In PDF
 * - Ngăn xếp Truy Vết Công Thức Đệ Quy Đa Tầng (FormulaTraceDrawer)
 */
(function (global) {
  'use strict';

  const React = global.React;
  const h = React.createElement;
  const useState = React.useState;
  const useEffect = React.useEffect;

  const STORAGE_KEY = 'toan_dai_hoc_tuong_tac_v1';

  const DEFAULT_STATE = {
    theme: 'chalkboard',
    beginnerMode: true,
    masteredIds: {},
    bookmarkedIds: {},
    notesById: {},
    recentIds: [],
    quizScores: {}
  };

  function loadPersistedState() {
    try {
      const raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) return DEFAULT_STATE;
      const parsed = JSON.parse(raw);
      return Object.assign({}, DEFAULT_STATE, parsed);
    } catch (e) {
      return DEFAULT_STATE;
    }
  }

  const LEVEL_META = {
    'co-ban': { label: 'Cơ bản', cls: 'lvl-basic' },
    'trung-binh': { label: 'Trung bình', cls: 'lvl-mid' },
    'nang-cao': { label: 'Nâng cao', cls: 'lvl-adv' },
    'meo-thi': { label: 'Mẹo phòng thi', cls: 'lvl-tip' }
  };

  function App() {
    const allFormulas = global.MathRegistry.getAllFormulas();
    const firstFormulaId = allFormulas.length > 0 ? allFormulas[0].id : null;

    const [userState, setUserState] = useState(loadPersistedState);
    const [activeFormulaId, setActiveFormulaId] = useState(function () {
      const saved = loadPersistedState();
      if (saved.recentIds && saved.recentIds[0] && global.MathRegistry.getFormula(saved.recentIds[0])) {
        return saved.recentIds[0];
      }
      return firstFormulaId;
    });
    const [mainView, setMainView] = useState('lesson'); // 'lesson' | 'graph' | 'cheatsheet'
    const [mp4DrawerOpen, setMp4DrawerOpen] = useState(true);
    const [levelFilter, setLevelFilter] = useState('all');
    const [practiceStepMode, setPracticeStepMode] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
    const [traceStack, setTraceStack] = useState([]); // Array<{ formulaId, refContext }>

    // Apply theme attribute to <html>
    useEffect(function () {
      document.documentElement.setAttribute('data-theme', userState.theme || 'chalkboard');
    }, [userState.theme]);

    // Persist userState changes automatically
    useEffect(function () {
      try {
        global.localStorage.setItem(STORAGE_KEY, JSON.stringify(userState));
      } catch (e) {
        // ignore quota errors
      }
    }, [userState]);

    // Record recent history when selecting a formula
    useEffect(function () {
      if (!activeFormulaId || !global.MathRegistry.getFormula(activeFormulaId)) return;
      setUserState(function (prev) {
        const filtered = (prev.recentIds || []).filter(function (id) { return id !== activeFormulaId; });
        const updated = [activeFormulaId].concat(filtered).slice(0, 25);
        return Object.assign({}, prev, { recentIds: updated });
      });
    }, [activeFormulaId]);

    function selectFormula(fid) {
      if (!global.MathRegistry.getFormula(fid)) return;
      setActiveFormulaId(fid);
      setMainView('lesson');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function setTheme(themeName) {
      setUserState(function (prev) {
        return Object.assign({}, prev, { theme: themeName });
      });
    }

    function setBeginnerMode(val) {
      setUserState(function (prev) {
        return Object.assign({}, prev, { beginnerMode: Boolean(val) });
      });
    }

    function toggleMastered(fid, explicitVal) {
      setUserState(function (prev) {
        const nextVal = typeof explicitVal === 'boolean' ? explicitVal : !prev.masteredIds[fid];
        return Object.assign({}, prev, {
          masteredIds: Object.assign({}, prev.masteredIds, { [fid]: nextVal })
        });
      });
    }

    function toggleBookmarked(fid) {
      setUserState(function (prev) {
        return Object.assign({}, prev, {
          bookmarkedIds: Object.assign({}, prev.bookmarkedIds, { [fid]: !prev.bookmarkedIds[fid] })
        });
      });
    }

    function savePersonalNote(fid, text) {
      setUserState(function (prev) {
        return Object.assign({}, prev, {
          notesById: Object.assign({}, prev.notesById, { [fid]: text })
        });
      });
    }

    function recordQuizScore(fid, score, total) {
      setUserState(function (prev) {
        return Object.assign({}, prev, {
          quizScores: Object.assign({}, prev.quizScores, {
            [fid]: { score: score, total: total, updatedAt: new Date().toISOString() }
          })
        });
      });
    }

    // Recursive Formula Trace Drawer handlers
    function openFormulaTrace(fid, refContext) {
      setTraceStack([{ formulaId: fid, refContext: refContext || null }]);
    }

    function pushFormulaTrace(fid, refContext) {
      setTraceStack(function (prev) {
        return prev.concat([{ formulaId: fid, refContext: refContext || null }]);
      });
    }

    function popFormulaTraceTo(idx) {
      setTraceStack(function (prev) {
        return prev.slice(0, idx + 1);
      });
    }

    function closeFormulaTrace() {
      setTraceStack([]);
    }

    const activeFormula = activeFormulaId ? global.MathRegistry.getFormula(activeFormulaId) : allFormulas[0];
    const activeCourse = activeFormula ? global.MathRegistry.getCourse(activeFormula.courseId) : null;
    const activeChapter = activeFormula ? global.MathRegistry.getChapter(activeFormula.chapterId) : null;

    // Neighbor formulas for Previous / Next footer navigation
    const currentIndexInAll = activeFormula
      ? allFormulas.findIndex(function (f) { return f.id === activeFormula.id; })
      : -1;
    const prevFormula = currentIndexInAll > 0 ? allFormulas[currentIndexInAll - 1] : null;
    const nextFormula = (currentIndexInAll >= 0 && currentIndexInAll < allFormulas.length - 1)
      ? allFormulas[currentIndexInAll + 1]
      : null;

    const totalMastered = allFormulas.filter(function (f) { return Boolean(userState.masteredIds[f.id]); }).length;
    const totalPct = allFormulas.length > 0 ? Math.round((totalMastered / allFormulas.length) * 100) : 0;

    return h('div', { className: 'app-root-layout' },
      // ==================== TOP NAVIGATION HEADER ====================
      h('header', { className: 'top-navbar no-print' },
        h('div', { className: 'navbar-brand-group' },
          h('button', {
            type: 'button',
            className: 'mobile-menu-toggle',
            onClick: function () { setMobileSidebarOpen(!mobileSidebarOpen); },
            'aria-label': 'Mở danh mục môn học'
          }, '☰'),
          h('div', { className: 'brand-logo-box', onClick: function () { setMainView('lesson'); } },
            h('span', { className: 'brand-symbol' }, '∑'),
            h('div', { className: 'brand-titles' },
              h('span', { className: 'brand-main-name' }, 'Toán Đại Học Tương Tác'),
              h('span', { className: 'brand-sub-tag' }, 'Từ Mất Gốc → TCC1 • TCC2 • Giải Tích')
            )
          )
        ),

        // Universal Search Trigger Bar
        h('button', {
          type: 'button',
          className: 'navbar-search-trigger',
          onClick: function () { setSearchOpen(true); }
        },
          h('span', null, '🔍 Tìm công thức, LaTeX hoặc nhận diện dạng bài (0/0, sin²x, chéo hóa...)'),
          h('kbd', { className: 'search-kbd' }, 'Ctrl + K')
        ),

        // Main View Switcher + MP4 Lectures Button + Theme Switcher + Overall Progress
        h('div', { className: 'navbar-actions-group' },
          h('button', {
            type: 'button',
            className: 'mp4-navbar-btn' + (mp4DrawerOpen ? ' active' : ''),
            onClick: function () {
              setMainView('lesson');
              setMp4DrawerOpen(!mp4DrawerOpen);
            },
            title: 'Xem 4 Tập Video MP4 Minh Họa Thực Chiến có sẵn Giọng Thầy Nam Minh giải thích từng bước'
          }, '🔥 Video MP4 Có Giọng Giảng'),

          h('nav', { className: 'view-switcher-pills' },
            h('button', {
              type: 'button',
              className: 'view-pill' + (mainView === 'lesson' ? ' active' : ''),
              onClick: function () { setMainView('lesson'); }
            }, '🎬 Bảng Phấn'),
            h('button', {
              type: 'button',
              className: 'view-pill' + (mainView === 'graph' ? ' active' : ''),
              onClick: function () { setMainView('graph'); }
            }, '🕸️ Bản đồ gốc rễ'),
            h('button', {
              type: 'button',
              className: 'view-pill' + (mainView === 'cheatsheet' ? ' active' : ''),
              onClick: function () { setMainView('cheatsheet'); }
            }, '📄 Tờ Công Thức')
          ),

          // 3 Themes Selector
          h('div', { className: 'theme-Select-group', role: 'group', 'aria-label': 'Chọn chủ đề nền' },
            [
              { id: 'chalkboard', icon: '🟩', title: 'Bảng phấn xanh cổ điển (dịu mắt)' },
              { id: 'studio-dark', icon: '🌑', title: 'Dark Studio hiện đại' },
              { id: 'whiteboard', icon: '⬜', title: 'Bảng trắng Sáng' }
            ].map(function (th) {
              return h('button', {
                key: th.id,
                type: 'button',
                className: 'theme-dot-btn' + (userState.theme === th.id ? ' active' : ''),
                title: th.title,
                onClick: function () { setTheme(th.id); }
              }, th.icon);
            })
          ),

          h('div', {
            className: 'global-progress-chip',
            title: 'Tổng tiến độ công thức bạn đã nắm vững'
          },
            h('span', null, '🏆 ' + totalMastered + '/' + allFormulas.length + ' (' + totalPct + '%)')
          )
        )
      ),

      // ==================== BODY WORKSPACE (SIDEBAR + MAIN CONTENT) ====================
      h('div', { className: 'workspace-split' },
        mobileSidebarOpen && h('div', {
          className: 'mobile-sidebar-overlay no-print',
          onClick: function () { setMobileSidebarOpen(false); }
        }),

        h('div', { className: 'no-print sidebar-holder' },
          h(global.SidebarTree, {
            activeFormulaId: activeFormula ? activeFormula.id : null,
            onSelectFormula: selectFormula,
            masteredIds: userState.masteredIds,
            bookmarkedIds: userState.bookmarkedIds,
            recentIds: userState.recentIds,
            levelFilter: levelFilter,
            onChangeLevelFilter: setLevelFilter,
            mobileOpen: mobileSidebarOpen,
            onCloseMobile: function () { setMobileSidebarOpen(false); }
          })
        ),

        h('main', { className: 'main-content-stage' },
          // VIEW A: Knowledge Graph
          mainView === 'graph' && h(global.KnowledgeGraphView, {
            activeFormulaId: activeFormula ? activeFormula.id : null,
            onSelectFormula: selectFormula,
            onOpenFormulaTrace: openFormulaTrace
          }),

          // VIEW B: Cheat Sheet & Print/PDF
          mainView === 'cheatsheet' && h(global.CheatSheetView, {
            bookmarkedIds: userState.bookmarkedIds,
            onSelectFormula: selectFormula
          }),

          // VIEW C: Interactive Formula Lesson + Step-by-Step Chalkboard Video
          mainView === 'lesson' && activeFormula && h('div', { className: 'lesson-container' },
            // 0. Studio MP4 Video Lecture Drawer (Real MP4 with embedded Vietnamese Voiceover & Step Timestamps!)
            global.MP4LectureDrawer && h(global.MP4LectureDrawer, {
              isOpen: mp4DrawerOpen,
              activeCourseId: activeFormula.courseId,
              onClose: function () { setMp4DrawerOpen(false); },
              onNavigateToFormula: selectFormula
            }),

            // 1. Breadcrumb & Mastery Actions Header
            h('div', { className: 'lesson-top-bar' },
              h('div', { className: 'lesson-breadcrumbs' },
                activeCourse && h('span', {
                  className: 'crumb-course-pill',
                  style: { borderColor: activeCourse.accentColor }
                }, activeCourse.icon + ' ' + activeCourse.shortTitle),
                activeChapter && h('span', { className: 'crumb-chapter-text' },
                  '› ' + activeChapter.code + ': ' + activeChapter.title
                ),
                h('span', {
                  className: 'crumb-level-badge ' + ((LEVEL_META[activeFormula.level] || LEVEL_META['co-ban']).cls)
                }, (LEVEL_META[activeFormula.level] || LEVEL_META['co-ban']).label)
              ),

              h('div', { className: 'lesson-action-btns' },
                h('button', {
                  type: 'button',
                  className: 'action-toggle-btn' + (userState.bookmarkedIds[activeFormula.id] ? ' bookmarked' : ''),
                  onClick: function () { toggleBookmarked(activeFormula.id); }
                }, userState.bookmarkedIds[activeFormula.id] ? '⭐ Đã đánh dấu cần ôn' : '☆ Đánh dấu cần ôn'),

                h('button', {
                  type: 'button',
                  className: 'action-toggle-btn' + (userState.masteredIds[activeFormula.id] ? ' mastered' : ''),
                  onClick: function () { toggleMastered(activeFormula.id); }
                }, userState.masteredIds[activeFormula.id] ? '✅ Đã hiểu rõ' : '☐ Đánh dấu đã hiểu'),

                h('button', {
                  type: 'button',
                  className: 'action-toggle-btn',
                  onClick: function () { setMainView('graph'); }
                }, '🕸️ Xem cây gốc rễ')
              )
            ),

            // 2. Compact Formula Header Banner (so Video Player is immediately visible above the fold!)
            h('section', { className: 'hero-formula-card compact-hero' },
              h('div', { className: 'hfc-compact-grid' },
                h('div', { className: 'hfc-compact-left' },
                  h('span', { className: 'hfc-origin-kicker' },
                    activeFormula.kind === 'prerequisite'
                      ? ('🌱 Kiến thức Nền tảng Gốc • ' + (activeFormula.gradeOrigin || 'Phổ thông'))
                      : ('🎓 Kiến thức Đại học • ' + (activeFormula.universityTopic || 'Toán cao cấp'))
                  ),
                  h('h1', { className: 'hfc-title compact-title' }, activeFormula.title)
                ),
                h('div', { className: 'hfc-equation-showcase compact-eq' },
                  h('div', { className: 'hfc-main-math' },
                    h(global.MathRenderer.MathBlock, { latex: activeFormula.formulaLatex, display: true })
                  ),
                  activeFormula.conditionsLatex && h('div', { className: 'hfc-conditions' },
                    h('strong', null, '📌 ĐK: '),
                    h(global.MathRenderer.MathBlock, { latex: activeFormula.conditionsLatex, inline: true, display: false })
                  )
                )
              )
            ),

            // 3. CORE FEATURE RIGHT AT TOP: Illustrative Video Player with Step-by-Step Voice Explanation!
            h('section', { className: 'lesson-player-section' },
              h('div', { className: 'section-heading-row' },
                h('h2', { className: 'section-heading' }, '🎬 Video Minh Họa Trực Quan & Giọng Giảng Giải Thích Từng Bước'),
                h('span', { className: 'keyboard-hint-pill' }, 'Phím tắt: Space (Phát/Dừng) • ← → (Lùi/Tiến bước) • R (Phát lại) • F (Rạp chiếu)')
              ),
              h(global.ChalkboardPlayer, {
                formula: activeFormula,
                theme: userState.theme,
                beginnerMode: userState.beginnerMode,
                onToggleBeginner: setBeginnerMode,
                practiceStepMode: practiceStepMode,
                onTogglePracticeStep: setPracticeStepMode,
                onOpenFormulaTrace: openFormulaTrace
              })
            ),

            // 4. Plain-Language Intuition, Mini Example & Prerequisite Root Chips
            h('section', { className: 'hero-formula-card' },
              h('div', { className: 'hfc-explain-grid' },
                h('div', { className: 'hfc-plain-card' },
                  h('div', { className: 'hfc-sublabel' }, '🗣️ Giải thích công thức bằng ngôn ngữ đời thường (Dành cho người mất gốc)'),
                  h('p', null, h(global.MathRenderer.MixedText, { text: activeFormula.plainLanguage }))
                ),
                h('div', { className: 'hfc-mini-card' },
                  h('div', { className: 'hfc-sublabel' }, '⚡ Ví dụ siêu ngắn 1 dòng'),
                  h('div', { className: 'hfc-mini-math' },
                    h(global.MathRenderer.MathBlock, { latex: activeFormula.miniExampleLatex, display: true })
                  ),
                  activeFormula.miniExampleNote && h('p', { className: 'hfc-mini-note' },
                    h(global.MathRenderer.MixedText, { text: activeFormula.miniExampleNote })
                  )
                )
              ),

              activeFormula.prerequisiteIds && activeFormula.prerequisiteIds.length > 0 && h('div', { className: 'hfc-prereq-strip' },
                h('span', { className: 'hfc-prereq-label' }, '🌳 Công thức gốc rễ dùng trong bài này (bấm để ôn nhanh tại chỗ):'),
                h('div', { className: 'hfc-prereq-chips' },
                  activeFormula.prerequisiteIds.map(function (pid) {
                    const pf = global.MathRegistry.getFormula(pid);
                    return h('button', {
                      key: pid,
                      type: 'button',
                      className: 'prereq-jump-chip',
                      onClick: function () { openFormulaTrace(pid, null); }
                    },
                      h('span', null, '🌱 '),
                      h('span', null, pf ? (pf.shortTitle || pf.title) : pid),
                      h('span', { className: 'chip-inspect-arrow' }, ' ↗')
                    );
                  })
                )
              )
            ),

            // 4. Deep Dive: Variants, Pattern Recognition, Exam Traps, Quiz & Personal Notes
            h(global.PracticeQuizPanel, {
              formula: activeFormula,
              personalNote: userState.notesById[activeFormula.id] || '',
              onSaveNote: savePersonalNote,
              onRecordQuizScore: recordQuizScore,
              onMarkMastered: toggleMastered
            }),

            // 5. Previous / Next Formula Navigation Footer
            h('footer', { className: 'lesson-prev-next-footer' },
              prevFormula
                ? h('button', {
                    type: 'button',
                    className: 'prev-next-card prev-card',
                    onClick: function () { selectFormula(prevFormula.id); }
                  },
                    h('span', { className: 'pn-dir' }, '← Bài trước đó'),
                    h('strong', { className: 'pn-title' }, prevFormula.title)
                  )
                : h('div', null),
              nextFormula
                ? h('button', {
                    type: 'button',
                    className: 'prev-next-card next-card',
                    onClick: function () { selectFormula(nextFormula.id); }
                  },
                    h('span', { className: 'pn-dir' }, 'Bài tiếp theo →'),
                    h('strong', { className: 'pn-title' }, nextFormula.title)
                  )
                : h('div', null)
            )
          )
        )
      ),

      // ==================== GLOBAL OVERLAYS ====================
      h(global.FormulaTraceDrawer, {
        traceStack: traceStack,
        onClose: closeFormulaTrace,
        onPushTrace: pushFormulaTrace,
        onPopTo: popFormulaTraceTo,
        onNavigateToFormula: selectFormula
      }),

      h(global.UniversalSearchModal, {
        isOpen: searchOpen,
        onOpen: function () { setSearchOpen(true); },
        onClose: function () { setSearchOpen(false); },
        onSelectFormula: selectFormula
      })
    );
  }

  global.MathApp = App;
})(typeof window !== 'undefined' ? window : globalThis);
