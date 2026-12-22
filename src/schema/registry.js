/**
 * MathRegistry — Kho dữ liệu chuẩn hóa & Bộ lập chỉ mục liên kết chéo hai chiều
 * Cho phép đăng ký từng phân hệ (prerequisites, courses, chapters, formulas, workedExamples)
 * tách rời thành từng module độc lập và truy vấn đồ thị tri thức đệ quy O(1).
 */
(function (global) {
  'use strict';

  function stripVietnameseTones(str) {
    if (!str) return '';
    return String(str)
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .toLowerCase()
      .trim();
  }

  function stripHighlightMacros(latex) {
    if (!latex) return '';
    let out = String(latex);
    let prev = '';
    while (out !== prev) {
      prev = out;
      out = out.replace(/\\hl[TRACM]\{([^{}]*(?:\{[^{}]*\}[^{}]*)*)\}/g, '$1');
    }
    return out;
  }

  const state = {
    courses: [],
    coursesById: {},
    chapters: [],
    chaptersById: {},
    chaptersByCourse: {},
    formulas: [],
    formulasById: {},
    formulasByChapter: {},
    formulasByCourse: {},
    dependentsById: {},
    searchIndex: [],
    isIndexed: false
  };

  function registerCourses(courses) {
    courses.forEach(function (course) {
      if (!state.coursesById[course.id]) {
        state.courses.push(course);
      }
      state.coursesById[course.id] = course;
      if (!state.chaptersByCourse[course.id]) {
        state.chaptersByCourse[course.id] = [];
      }
      if (!state.formulasByCourse[course.id]) {
        state.formulasByCourse[course.id] = [];
      }
    });
    state.courses.sort(function (a, b) { return a.order - b.order; });
    state.isIndexed = false;
  }

  function registerChapters(chapters) {
    chapters.forEach(function (ch) {
      if (!state.chaptersById[ch.id]) {
        state.chapters.push(ch);
      }
      state.chaptersById[ch.id] = ch;
      if (!state.chaptersByCourse[ch.courseId]) {
        state.chaptersByCourse[ch.courseId] = [];
      }
      if (!state.chaptersByCourse[ch.courseId].some(function (x) { return x.id === ch.id; })) {
        state.chaptersByCourse[ch.courseId].push(ch);
      }
      if (!state.formulasByChapter[ch.id]) {
        state.formulasByChapter[ch.id] = [];
      }
    });
    Object.keys(state.chaptersByCourse).forEach(function (cid) {
      state.chaptersByCourse[cid].sort(function (a, b) { return a.order - b.order; });
    });
    state.chapters.sort(function (a, b) { return a.order - b.order; });
    state.isIndexed = false;
  }

  function registerFormulas(formulas) {
    if (!Array.isArray(formulas)) return;
    formulas.forEach(function (formula) {
      if (!formula || !formula.id) return;
      if (!state.formulasById[formula.id]) {
        state.formulas.push(formula);
      } else {
        const idx = state.formulas.findIndex(function (f) { return f.id === formula.id; });
        if (idx >= 0) state.formulas[idx] = formula;
      }
      state.formulasById[formula.id] = formula;
    });
    state.isIndexed = false;
  }

  function buildIndex() {
    if (state.isIndexed) return;

    // Reset buckets
    Object.keys(state.formulasByChapter).forEach(function (k) { state.formulasByChapter[k] = []; });
    Object.keys(state.formulasByCourse).forEach(function (k) { state.formulasByCourse[k] = []; });
    state.dependentsById = {};
    state.searchIndex = [];

    state.formulas.forEach(function (f) {
      if (!state.formulasByChapter[f.chapterId]) state.formulasByChapter[f.chapterId] = [];
      state.formulasByChapter[f.chapterId].push(f);

      if (!state.formulasByCourse[f.courseId]) state.formulasByCourse[f.courseId] = [];
      state.formulasByCourse[f.courseId].push(f);

      if (!state.dependentsById[f.id]) state.dependentsById[f.id] = new Set();
    });

    Object.keys(state.formulasByChapter).forEach(function (chid) {
      state.formulasByChapter[chid].sort(function (a, b) { return (a.order || 0) - (b.order || 0); });
    });

    // Build bidirectional prerequisite <-> dependent links (both declared & step-level refs)
    state.formulas.forEach(function (f) {
      const upstream = new Set(f.prerequisiteIds || []);
      (f.workedExamples || []).forEach(function (ex) {
        (ex.steps || []).forEach(function (st) {
          if (!st.plainLatex) {
            st.plainLatex = stripHighlightMacros(st.latex);
          }
          (st.formulaRefs || []).forEach(function (ref) {
            if (ref && ref.formulaId && ref.formulaId !== f.id && ref.role === 'prerequisite') {
              upstream.add(ref.formulaId);
            }
          });
        });
      });

      upstream.forEach(function (upId) {
        if (!state.dependentsById[upId]) state.dependentsById[upId] = new Set();
        state.dependentsById[upId].add(f.id);
      });

      // Build fast search blob
      const chapter = state.chaptersById[f.chapterId];
      const course = state.coursesById[f.courseId];
      const rawTextParts = [
        f.id,
        f.title,
        f.shortTitle,
        f.plainLanguage,
        f.formulaLatex,
        f.conditionsLatex || '',
        f.gradeOrigin || '',
        f.universityTopic || '',
        chapter ? chapter.title : '',
        course ? course.title : '',
        (f.patternKeywords || []).join(' '),
        (f.patternRecognition || []).join(' '),
        (f.examTips || []).join(' '),
        (f.classicMistakes || []).join(' ')
      ];
      const joinedRaw = rawTextParts.join(' | ').toLowerCase();
      const joinedNorm = stripVietnameseTones(joinedRaw);
      const patternRaw = ((f.patternKeywords || []).join(' | ') + ' | ' + (f.patternRecognition || []).join(' | ')).toLowerCase();
      const patternNorm = stripVietnameseTones(patternRaw);

      state.searchIndex.push({
        formula: f,
        titleRaw: (f.title || '').toLowerCase(),
        titleNorm: stripVietnameseTones(f.title || ''),
        patternRaw: patternRaw,
        patternNorm: patternNorm,
        latexRaw: (f.formulaLatex || '').toLowerCase(),
        fullRaw: joinedRaw,
        fullNorm: joinedNorm
      });
    });

    state.isIndexed = true;
  }

  function getCourses() {
    buildIndex();
    return state.courses;
  }

  function getCourse(courseId) {
    buildIndex();
    return state.coursesById[courseId] || null;
  }

  function getChaptersByCourse(courseId) {
    buildIndex();
    return state.chaptersByCourse[courseId] || [];
  }

  function getChapter(chapterId) {
    buildIndex();
    return state.chaptersById[chapterId] || null;
  }

  function getFormulasByChapter(chapterId) {
    buildIndex();
    return state.formulasByChapter[chapterId] || [];
  }

  function getFormulasByCourse(courseId) {
    buildIndex();
    return state.formulasByCourse[courseId] || [];
  }

  function getAllFormulas() {
    buildIndex();
    return state.formulas;
  }

  function getFormula(formulaId) {
    buildIndex();
    return state.formulasById[formulaId] || null;
  }

  function getDependents(formulaId) {
    buildIndex();
    const set = state.dependentsById[formulaId];
    if (!set) return [];
    return Array.from(set)
      .map(function (id) { return state.formulasById[id]; })
      .filter(Boolean);
  }

  /**
   * Trả về đồ thị cây phụ thuộc đệ quy đầy đủ (upstream roots + downstream dependents)
   * Có chống chu trình (visited set) và tính tầng sâu (depth) cho Knowledge Graph SVG.
   */
  function getKnowledgeGraph(rootFormulaId, maxDepth) {
    buildIndex();
    const limit = typeof maxDepth === 'number' ? maxDepth : 6;
    const root = state.formulasById[rootFormulaId];
    if (!root) return { root: null, nodes: [], edges: [], levels: {} };

    const nodesMap = {};
    const edges = [];
    const edgeKeys = new Set();

    function addNode(f, depth, direction) {
      if (!f) return;
      if (!nodesMap[f.id]) {
        nodesMap[f.id] = {
          id: f.id,
          formula: f,
          depth: depth,
          direction: direction
        };
      } else {
        // Keep closer depth to root for cleaner layout
        if (Math.abs(depth) > Math.abs(nodesMap[f.id].depth) && direction === 'upstream' && nodesMap[f.id].direction === 'upstream') {
          nodesMap[f.id].depth = depth;
        }
      }
    }

    function addEdge(fromId, toId, relation) {
      const key = fromId + '->' + toId;
      if (edgeKeys.has(key)) return;
      edgeKeys.add(key);
      edges.push({ from: fromId, to: toId, relation: relation });
    }

    addNode(root, 0, 'root');

    // Traverse upstream prerequisites recursively
    const visitedUp = new Set([root.id]);
    function walkUpstream(current, currentDepth) {
      if (Math.abs(currentDepth) >= limit) return;
      const prereqIds = new Set(current.prerequisiteIds || []);
      (current.workedExamples || []).forEach(function (ex) {
        (ex.steps || []).forEach(function (st) {
          (st.formulaRefs || []).forEach(function (r) {
            if (r.formulaId && r.formulaId !== current.id && r.role === 'prerequisite') {
              prereqIds.add(r.formulaId);
            }
          });
        });
      });

      prereqIds.forEach(function (pid) {
        const pf = state.formulasById[pid];
        if (!pf) return;
        addNode(pf, currentDepth - 1, 'upstream');
        addEdge(pf.id, current.id, 'prerequisite');
        if (!visitedUp.has(pf.id)) {
          visitedUp.add(pf.id);
          walkUpstream(pf, currentDepth - 1);
        }
      });
    }
    walkUpstream(root, 0);

    // Direct downstream formulas unlocked by root (1-2 hops)
    const visitedDown = new Set([root.id]);
    function walkDownstream(current, currentDepth) {
      if (currentDepth >= 2) return;
      const deps = getDependents(current.id);
      deps.slice(0, 12).forEach(function (df) {
        addNode(df, currentDepth + 1, 'downstream');
        addEdge(current.id, df.id, 'unlocks');
        if (!visitedDown.has(df.id)) {
          visitedDown.add(df.id);
          walkDownstream(df, currentDepth + 1);
        }
      });
    }
    walkDownstream(root, 0);

    const nodes = Object.values(nodesMap);
    const levels = {};
    nodes.forEach(function (n) {
      if (!levels[n.depth]) levels[n.depth] = [];
      levels[n.depth].push(n);
    });

    return {
      root: root,
      nodes: nodes,
      edges: edges,
      levels: levels
    };
  }

  /**
   * Tìm kiếm vạn năng:
   * - Khớp tên có dấu & không dấu
   * - Khớp ký hiệu LaTeX (sin^2, \int, det, lim, 0/0, e^x cos x...)
   * - Khớp dấu hiệu Nhận diện dạng bài (patternKeywords & patternRecognition)
   */
  function searchFormulas(query, options) {
    buildIndex();
    const opts = options || {};
    const qRaw = (query || '').trim().toLowerCase();
    const qNorm = stripVietnameseTones(qRaw);

    let pool = state.searchIndex;
    if (opts.courseId && opts.courseId !== 'all') {
      pool = pool.filter(function (item) { return item.formula.courseId === opts.courseId; });
    }
    if (opts.level && opts.level !== 'all') {
      pool = pool.filter(function (item) { return item.formula.level === opts.level; });
    }

    if (!qRaw) {
      return pool.map(function (item) {
        return { formula: item.formula, score: 1, matchReason: 'Danh mục' };
      });
    }

    const tokensNorm = qNorm.split(/\s+/).filter(Boolean);
    const results = [];

    pool.forEach(function (item) {
      let score = 0;
      let matchReason = '';

      if (item.titleRaw.includes(qRaw) || item.titleNorm.includes(qNorm)) {
        score += 120;
        matchReason = 'Khớp tên công thức';
      }
      if (item.patternRaw.includes(qRaw) || item.patternNorm.includes(qNorm)) {
        score += 110;
        if (!matchReason) matchReason = 'Nhận diện đúng dạng bài';
      }
      if (item.latexRaw.includes(qRaw)) {
        score += 95;
        if (!matchReason) matchReason = 'Khớp biểu thức LaTeX';
      }

      let allTokensMatched = true;
      tokensNorm.forEach(function (tk) {
        if (item.fullNorm.includes(tk) || item.fullRaw.includes(tk)) {
          score += 18;
        } else {
          allTokensMatched = false;
        }
      });

      if (score > 0 && (allTokensMatched || score >= 95)) {
        results.push({
          formula: item.formula,
          score: score,
          matchReason: matchReason || 'Khớp nội dung & mẹo giải'
        });
      }
    });

    results.sort(function (a, b) { return b.score - a.score; });
    return results;
  }

  global.MathRegistry = {
    registerCourses: registerCourses,
    registerChapters: registerChapters,
    registerFormulas: registerFormulas,
    buildIndex: buildIndex,
    getCourses: getCourses,
    getCourse: getCourse,
    getChaptersByCourse: getChaptersByCourse,
    getChapter: getChapter,
    getFormulasByChapter: getFormulasByChapter,
    getFormulasByCourse: getFormulasByCourse,
    getAllFormulas: getAllFormulas,
    getFormula: getFormula,
    getDependents: getDependents,
    getKnowledgeGraph: getKnowledgeGraph,
    searchFormulas: searchFormulas,
    stripVietnameseTones: stripVietnameseTones,
    stripHighlightMacros: stripHighlightMacros
  };
})(typeof window !== 'undefined' ? window : globalThis);
