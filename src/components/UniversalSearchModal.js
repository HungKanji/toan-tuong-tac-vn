/**
 * UniversalSearchModal — Tìm kiếm vạn năng (Ctrl+K):
 * - Tìm theo tên công thức có dấu / không dấu
 * - Tìm theo ký hiệu LaTeX (\int, \det, sin^2, \nabla...)
 * - Tìm theo mục "Nhận diện dạng bài" (0/0, 1^\infty, căn trừ căn, e^x cos x, định thức 3x3, chéo hóa, PTVP...)
 */
(function (global) {
  'use strict';

  const React = global.React;
  const h = React.createElement;
  const useState = React.useState;
  const useEffect = React.useEffect;
  const useRef = React.useRef;

  const PATTERN_SUGGESTIONS = [
    { label: 'Dạng 0/0', query: '0/0' },
    { label: 'Dạng 1^∞', query: '1^\\infty' },
    { label: 'Căn trừ căn (Liên hợp)', query: 'liên hợp' },
    { label: 'sin²x, cos²x (Hạ bậc)', query: 'sin^2' },
    { label: '∫ e^x cos x (Từng phần)', query: 'tích phân từng phần' },
    { label: 'Phân thức hữu tỉ', query: 'phân thức hữu tỉ' },
    { label: 'Định thức 3×3', query: 'sarrus' },
    { label: 'Khử Gauss-Jordan', query: 'gauss' },
    { label: 'Trị riêng & Chéo hóa', query: 'chéo hóa' },
    { label: 'Cực trị Lagrange', query: 'lagrange' },
    { label: 'Tọa độ cực / Jacobian', query: 'jacobian' },
    { label: 'Công thức Green', query: 'green' },
    { label: 'Chuỗi lũy thừa', query: 'bán kính hội tụ' },
    { label: 'Biến đổi Laplace', query: 'laplace' }
  ];

  function UniversalSearchModal(props) {
    const isOpen = Boolean(props.isOpen);
    const onClose = props.onClose;
    const onSelectFormula = props.onSelectFormula;

    const [query, setQuery] = useState('');
    const [courseFilter, setCourseFilter] = useState('all');
    const inputRef = useRef(null);

    useEffect(function () {
      if (isOpen && inputRef.current) {
        setTimeout(function () {
          if (inputRef.current) inputRef.current.focus();
        }, 40);
      }
    }, [isOpen]);

    useEffect(function () {
      function onKey(e) {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
          e.preventDefault();
          if (isOpen) onClose();
          else if (props.onOpen) props.onOpen();
        } else if (e.key === 'Escape' && isOpen) {
          onClose();
        }
      }
      window.addEventListener('keydown', onKey);
      return function () { window.removeEventListener('keydown', onKey); };
    }, [isOpen, onClose, props.onOpen]);

    if (!isOpen) return null;

    const results = global.MathRegistry.searchFormulas(query, { courseId: courseFilter }).slice(0, 32);

    return h('div', { className: 'search-modal-backdrop', onClick: onClose },
      h('div', {
        className: 'search-modal-card',
        onClick: function (e) { e.stopPropagation(); }
      },
        // Input Header
        h('div', { className: 'search-input-header' },
          h('span', { className: 'search-lens-icon' }, '🔍'),
          h('input', {
            ref: inputRef,
            type: 'text',
            className: 'search-omnibox-input',
            value: query,
            onChange: function (e) { setQuery(e.target.value); },
            placeholder: 'Nhập tên công thức, từ khóa không dấu, LaTeX hoặc dấu hiệu đề bài (vd: 0/0, sin^2, e^x cos x, định thức 3x3)...'
          }),
          query && h('button', {
            type: 'button',
            className: 'btn-clear-query',
            onClick: function () { setQuery(''); inputRef.current && inputRef.current.focus(); }
          }, 'Xóa'),
          h('button', { type: 'button', className: 'icon-close-btn', onClick: onClose }, 'ESC')
        ),

        // Course Filter + Quick Pattern Recognition Chips
        h('div', { className: 'search-filters-zone' },
          h('div', { className: 'search-course-pills' },
            [
              { id: 'all', label: 'Tất cả kho' },
              { id: 'prereq', label: '🌱 Nền tảng cấp 2–3' },
              { id: 'tcc1', label: '📐 Toán cao cấp 1' },
              { id: 'tcc2', label: '🌐 Toán cao cấp 2' },
              { id: 'calc1', label: '∫ Giải tích 1' }
            ].map(function (c) {
              return h('button', {
                key: c.id,
                type: 'button',
                className: 'sc-pill' + (courseFilter === c.id ? ' active' : ''),
                onClick: function () { setCourseFilter(c.id); }
              }, c.label);
            })
          ),

          h('div', { className: 'pattern-quick-chips' },
            h('span', { className: 'pqc-label' }, '⚡ Nhận diện nhanh dạng bài:'),
            PATTERN_SUGGESTIONS.map(function (item) {
              return h('button', {
                key: item.label,
                type: 'button',
                className: 'pqc-chip',
                onClick: function () { setQuery(item.query); }
              }, item.label);
            })
          )
        ),

        // Results List
        h('div', { className: 'search-results-scroll' },
          results.length === 0
            ? h('div', { className: 'search-no-results' },
                'Không tìm thấy công thức khớp với "', query, '". Thử gõ từ khóa ngắn hơn (vd: "liên hợp", "từng phần", "cực trị", "ma trận nghịch đảo").'
              )
            : results.map(function (res) {
                const f = res.formula;
                const course = global.MathRegistry.getCourse(f.courseId);
                const chapter = global.MathRegistry.getChapter(f.chapterId);
                return h('button', {
                  key: f.id,
                  type: 'button',
                  className: 'search-result-item',
                  onClick: function () {
                    if (onSelectFormula) onSelectFormula(f.id);
                    onClose();
                  }
                },
                  h('div', { className: 'sri-top' },
                    h('span', {
                      className: 'sri-course-tag',
                      style: { borderColor: course ? course.accentColor : '#38bdf8' }
                    }, (course ? course.shortTitle : f.courseId) + (chapter ? (' • ' + chapter.code) : '')),
                    query && h('span', { className: 'sri-match-reason' }, res.matchReason)
                  ),
                  h('div', { className: 'sri-title' }, f.title),
                  h('div', { className: 'sri-tex-preview' },
                    h(global.MathRenderer.MathBlock, { latex: f.formulaLatex, display: false })
                  ),
                  h('div', { className: 'sri-plain' },
                    h(global.MathRenderer.MixedText, { text: f.plainLanguage })
                  )
                );
              })
        )
      )
    );
  }

  global.UniversalSearchModal = UniversalSearchModal;
})(typeof window !== 'undefined' ? window : globalThis);
