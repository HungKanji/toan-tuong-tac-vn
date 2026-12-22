/**
 * PracticeQuizPanel — Khu vực học sâu bên dưới Bảng Phấn:
 * 1. Các dạng Biến thể & Trường hợp đặc biệt
 * 2. Dấu hiệu Nhận diện Dạng bài, Mẹo phòng thi & Bẫy sai lầm kinh điển
 * 3. Trắc nghiệm Kiểm tra nhanh (Interactive Quiz) có chấm điểm & giải thích chi tiết
 * 4. Ghi chú cá nhân lưu tự động vào localStorage
 */
(function (global) {
  'use strict';

  const React = global.React;
  const h = React.createElement;
  const useState = React.useState;
  const useEffect = React.useEffect;

  function PracticeQuizPanel(props) {
    const formula = props.formula;
    const personalNote = props.personalNote || '';
    const onSaveNote = props.onSaveNote;
    const onRecordQuizScore = props.onRecordQuizScore;
    const onMarkMastered = props.onMarkMastered;

    const [activeSubTab, setActiveSubTab] = useState('deep-dive'); // 'deep-dive' | 'quiz' | 'notes'
    const [selectedAnswers, setSelectedAnswers] = useState({});
    const [submitted, setSubmitted] = useState(false);

    useEffect(function () {
      setSelectedAnswers({});
      setSubmitted(false);
    }, [formula && formula.id]);

    if (!formula) return null;

    const quizzes = formula.quiz || [];

    function chooseAnswer(qIdx, optIdx) {
      if (submitted) return;
      setSelectedAnswers(function (prev) {
        return Object.assign({}, prev, { [qIdx]: optIdx });
      });
    }

    function submitQuiz() {
      if (!quizzes.length) return;
      setSubmitted(true);
      let correct = 0;
      quizzes.forEach(function (q, idx) {
        if (selectedAnswers[idx] === q.correctIndex) correct++;
      });
      if (onRecordQuizScore) {
        onRecordQuizScore(formula.id, correct, quizzes.length);
      }
      if (correct === quizzes.length && onMarkMastered) {
        onMarkMastered(formula.id, true);
      }
    }

    function resetQuiz() {
      setSelectedAnswers({});
      setSubmitted(false);
    }

    let scoreCount = 0;
    if (submitted) {
      quizzes.forEach(function (q, idx) {
        if (selectedAnswers[idx] === q.correctIndex) scoreCount++;
      });
    }

    return h('div', { className: 'deep-study-panel' },
      // Sub-navigation Tabs
      h('div', { className: 'dsp-tabs-bar' },
        h('button', {
          type: 'button',
          className: 'dsp-tab-btn' + (activeSubTab === 'deep-dive' ? ' active' : ''),
          onClick: function () { setActiveSubTab('deep-dive'); }
        }, '🧭 Biến thể • Nhận diện • Bẫy phòng thi'),
        h('button', {
          type: 'button',
          className: 'dsp-tab-btn' + (activeSubTab === 'quiz' ? ' active' : ''),
          onClick: function () { setActiveSubTab('quiz'); }
        }, '🎯 Trắc nghiệm Tự kiểm tra (' + quizzes.length + ' câu)'),
        h('button', {
          type: 'button',
          className: 'dsp-tab-btn' + (activeSubTab === 'notes' ? ' active' : ''),
          onClick: function () { setActiveSubTab('notes'); }
        }, '📝 Ghi chú cá nhân' + (personalNote.trim() ? ' •' : ''))
      ),

      // TAB 1: Variants, Pattern Recognition, Exam Tips & Classic Traps
      activeSubTab === 'deep-dive' && h('div', { className: 'dsp-grid-layout' },
        // Variants & Special Cases
        h('div', { className: 'dsp-card' },
          h('h4', { className: 'dsp-card-title' }, '🔄 Các dạng biến thể & Trường hợp đặc biệt'),
          (!formula.variants || formula.variants.length === 0)
            ? h('p', { className: 'muted-text' }, 'Áp dụng trực tiếp dạng chuẩn.')
            : h('div', { className: 'variants-stack' },
                formula.variants.map(function (v, idx) {
                  return h('div', { key: idx, className: 'variant-item-box' },
                    h('div', { className: 'variant-item-title' }, v.title),
                    h('div', { className: 'variant-item-tex' },
                      h(global.MathRenderer.MathBlock, { latex: v.latex, display: true })
                    ),
                    v.note && h('div', { className: 'variant-item-note' },
                      h(global.MathRenderer.MixedText, { text: v.note })
                    )
                  );
                })
              )
        ),

        // Pattern Recognition & Exam Tips
        h('div', { className: 'dsp-card' },
          h('h4', { className: 'dsp-card-title' }, '🔎 Mẹo nhận diện dạng bài & Kinh nghiệm phòng thi'),
          formula.patternRecognition && formula.patternRecognition.length > 0 && h('div', { className: 'dsp-subblock' },
            h('div', { className: 'dsp-sublabel' }, 'Nhìn vào đề thấy dấu hiệu này là dùng ngay:'),
            h('ul', { className: 'dsp-bullet-list sign-bullets' },
              formula.patternRecognition.map(function (pr, i) {
                return h('li', { key: i }, h(global.MathRenderer.MixedText, { text: pr }));
              })
            )
          ),
          formula.examTips && formula.examTips.length > 0 && h('div', { className: 'dsp-subblock' },
            h('div', { className: 'dsp-sublabel' }, '⚡ Mẹo xử lý nhanh trong phòng thi:'),
            h('ul', { className: 'dsp-bullet-list tip-bullets' },
              formula.examTips.map(function (tp, i) {
                return h('li', { key: i }, h(global.MathRenderer.MixedText, { text: tp }));
              })
            )
          ),
          formula.classicMistakes && formula.classicMistakes.length > 0 && h('div', { className: 'dsp-subblock' },
            h('div', { className: 'dsp-sublabel danger-label' }, '🚨 Bẫy sai lầm chết người rất nhiều sinh viên mắc:'),
            h('ul', { className: 'dsp-bullet-list trap-bullets' },
              formula.classicMistakes.map(function (cm, i) {
                return h('li', { key: i }, h(global.MathRenderer.MixedText, { text: cm }));
              })
            )
          )
        )
      ),

      // TAB 2: Interactive Quiz
      activeSubTab === 'quiz' && h('div', { className: 'quiz-panel-wrap' },
        submitted && h('div', {
          className: 'quiz-result-banner ' + (scoreCount === quizzes.length ? 'perfect' : 'partial')
        },
          h('strong', null,
            scoreCount === quizzes.length
              ? ('🎉 Xuất sắc! Bạn trả lời đúng tuyệt đối ' + scoreCount + '/' + quizzes.length + ' câu (Đã tự động đánh dấu Đã hiểu rõ công thức này!)')
              : ('📊 Kết quả: Bạn đúng ' + scoreCount + '/' + quizzes.length + ' câu. Xem kỹ lời giải chi tiết từng câu bên dưới nhé!')
          ),
          h('button', { type: 'button', className: 'btn-secondary-sm', onClick: resetQuiz }, '↺ Làm lại trắc nghiệm')
        ),

        h('div', { className: 'quiz-questions-list' },
          quizzes.map(function (q, qIdx) {
            const picked = selectedAnswers[qIdx];
            return h('div', { key: q.id || qIdx, className: 'quiz-question-card' },
              h('div', { className: 'qq-header' },
                h('span', { className: 'qq-badge' }, 'Câu ' + (qIdx + 1)),
                h('div', { className: 'qq-text' },
                  h(global.MathRenderer.MixedText, { text: q.question })
                )
              ),
              h('div', { className: 'qq-options-grid' },
                (q.options || []).map(function (opt, oIdx) {
                  const isPicked = picked === oIdx;
                  const isCorrect = q.correctIndex === oIdx;
                  let optCls = 'qq-option-btn';
                  if (!submitted && isPicked) optCls += ' selected';
                  if (submitted && isCorrect) optCls += ' correct';
                  if (submitted && isPicked && !isCorrect) optCls += ' wrong';

                  return h('button', {
                    key: oIdx,
                    type: 'button',
                    className: optCls,
                    onClick: function () { chooseAnswer(qIdx, oIdx); }
                  },
                    h('span', { className: 'opt-letter' }, ['A', 'B', 'C', 'D'][oIdx] || (oIdx + 1)),
                    h('span', { className: 'opt-content' },
                      h(global.MathRenderer.MixedText, { text: opt })
                    )
                  );
                })
              ),
              submitted && h('div', { className: 'qq-explanation-box' },
                h('strong', null, '💡 Giải thích: '),
                h(global.MathRenderer.MixedText, { text: q.explanation })
              )
            );
          })
        ),

        !submitted && quizzes.length > 0 && h('div', { className: 'quiz-submit-row' },
          h('button', {
            type: 'button',
            className: 'btn-primary-lg',
            disabled: Object.keys(selectedAnswers).length === 0,
            onClick: submitQuiz
          }, '✅ Chấm điểm & Xem giải thích chi tiết')
        )
      ),

      // TAB 3: Personal Notes
      activeSubTab === 'notes' && h('div', { className: 'personal-notes-wrap' },
        h('div', { className: 'notes-header-row' },
          h('div', null,
            h('h4', null, '📝 Sổ tay ghi chú riêng cho: ' + formula.title),
            h('p', { className: 'muted-text' }, 'Mọi nội dung bạn gõ được tự động lưu ngay trên trình duyệt (localStorage).')
          )
        ),
        h('textarea', {
          className: 'personal-note-textarea',
          rows: 7,
          value: personalNote,
          onChange: function (e) { if (onSaveNote) onSaveNote(formula.id, e.target.value); },
          placeholder: 'Ghi lại cách hiểu riêng của bạn, câu thần chú dễ nhớ, hoặc bài tập trên lớp có liên quan tới công thức này...'
        })
      )
    );
  }

  global.PracticeQuizPanel = PracticeQuizPanel;
})(typeof window !== 'undefined' ? window : globalThis);
