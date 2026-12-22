/**
 * ChalkboardPlayer — Trình phát "Video Minh Họa Trực Quan 16:9" & "Bảng Phấn Viết Từng Bước"
 * Hỗ trợ 2 chế độ hiển thị mượt mà:
 * 1. 🎬 Chế độ VIDEO MINH HỌA (Cinema Studio 16:9 — Mặc định):
 *    - Khung hình Video Studio 16:9 gồm: Cột trái là Đồ họa Toán học Động 60fps (MathVisualCanvas),
 *      Cột phải là Sân khấu Biến đổi Công thức Spotlight + Dải nhịp biến đổi + Danh sách tiến trình [XONG]/[ĐANG PHÁT],
 *      Phía dưới là Phụ đề Điện ảnh đồng bộ Giọng giảng Tiếng Việt AI!
 * 2. 📜 Chế độ SỔ GIẢI TOÀN BÀI (Multi-step Chalkboard Sheet):
 *    - Hiển thị nối tiếp toàn bộ các bước từ Bước 1 -> Bước N kèm mũi tên SVG Bézier nối cụm biến đổi
 *      và chế độ Tự nhẩm lật mở từng bước.
 */
(function (global) {
  'use strict';

  const React = global.React;
  const h = React.createElement;
  const useState = React.useState;
  const useEffect = React.useEffect;
  const useRef = React.useRef;
  const useCallback = React.useCallback;

  const SPEEDS = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 2];

  const DIFF_LABELS = {
    'de': { text: 'Cơ bản', cls: 'diff-easy' },
    'trung-binh': { text: 'Thực chiến', cls: 'diff-medium' },
    'kho': { text: 'Vận dụng sâu', cls: 'diff-hard' }
  };

  const ROLE_META = {
    'primary': { label: 'Công thức chính', cls: 'role-primary' },
    'related': { label: 'Công thức liên quan', cls: 'role-related' },
    'prerequisite': { label: 'Nền tảng cấp 2–3', cls: 'role-prereq' }
  };

  function formatTimeMMSS(ms) {
    const totalSec = Math.max(0, Math.round(ms / 1000));
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return (m < 10 ? '0' + m : String(m)) + ':' + (s < 10 ? '0' + s : String(s));
  }

  function ChalkboardPlayer(props) {
    const formula = props.formula;
    const theme = props.theme || 'chalkboard';
    const beginnerMode = Boolean(props.beginnerMode);
    const onToggleBeginner = props.onToggleBeginner;
    const practiceStepMode = Boolean(props.practiceStepMode);
    const onTogglePracticeStep = props.onTogglePracticeStep;
    const onOpenFormulaTrace = props.onOpenFormulaTrace;

    const examples = (formula && formula.workedExamples) || [];
    const [exampleIdx, setExampleIdx] = useState(0);
    const example = examples[exampleIdx] || examples[0] || null;
    const steps = (example && example.steps) || [];

    const [viewStyle, setViewStyle] = useState('cinema'); // 'cinema' | 'sheet'
    const [currentStepIdx, setCurrentStepIdx] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [writeProgress, setWriteProgress] = useState(1);
    const [speed, setSpeed] = useState(1);
    const [loopStep, setLoopStep] = useState(false);
    const [theaterMode, setTheaterMode] = useState(false);
    const [voiceEnabled, setVoiceEnabled] = useState(true);
    const [voiceId, setVoiceId] = useState('vi-VN-NamMinhNeural');
    const [autoplayBlocked, setAutoplayBlocked] = useState(false);
    const [showSubtitles, setShowSubtitles] = useState(true);
    const [hoveredStepIdx, setHoveredStepIdx] = useState(null);
    const [exportState, setExportState] = useState(null);
    const [arrowPaths, setArrowPaths] = useState([]);
    const [hintRevealedForNext, setHintRevealedForNext] = useState(false);

    const boardRef = useRef(null);
    const stepRowRefs = useRef({});
    const rafRef = useRef(null);
    const timerRef = useRef(null);
    const writeDoneRef = useRef(false);
    const speechDoneRef = useRef(false);
    const containerRef = useRef(null);

    useEffect(function () {
      setExampleIdx(0);
    }, [formula && formula.id]);

    // Auto-play smooth intro animation of Step 1 whenever user opens a new formula or example in Cinema Video mode!
    useEffect(function () {
      stopAllTimers();
      if (global.SpeechNarrator) global.SpeechNarrator.cancel();
      setCurrentStepIdx(0);
      setHintRevealedForNext(false);
      stepRowRefs.current = {};
      if (viewStyle === 'cinema' && !practiceStepMode) {
        setWriteProgress(0);
        setIsPlaying(true);
      } else {
        setIsPlaying(false);
        setWriteProgress(1);
      }
    }, [formula && formula.id, exampleIdx]);

    useEffect(function () {
      if (practiceStepMode) {
        setViewStyle('sheet');
        stopAllTimers();
        if (global.SpeechNarrator) global.SpeechNarrator.cancel();
        setIsPlaying(false);
        setCurrentStepIdx(0);
        setWriteProgress(1);
        setHintRevealedForNext(false);
      }
    }, [practiceStepMode]);

    function stopAllTimers() {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    }

    const handleStepFinished = useCallback(function () {
      stopAllTimers();
      if (loopStep) {
        timerRef.current = setTimeout(function () {
          setWriteProgress(0);
          startStepPlayback(currentStepIdx);
        }, 550);
        return;
      }
      if (currentStepIdx < steps.length - 1) {
        timerRef.current = setTimeout(function () {
          setCurrentStepIdx(currentStepIdx + 1);
        }, Math.max(420, 950 / speed));
      } else {
        setIsPlaying(false);
        setWriteProgress(1);
      }
    }, [loopStep, currentStepIdx, steps.length, speed]);

    const startStepPlayback = useCallback(function (idx) {
      stopAllTimers();
      const st = steps[idx];
      if (!st) return;

      writeDoneRef.current = false;
      speechDoneRef.current = !voiceEnabled;

      // Prefetch next steps so Vietnamese lecturer voice transitions with 0ms delay!
      if (voiceEnabled && global.SpeechNarrator && global.SpeechNarrator.prefetch) {
        if (steps[idx + 1]) {
          global.SpeechNarrator.prefetch(steps[idx + 1].narrationText || steps[idx + 1].explanation, voiceId);
        }
        if (steps[idx + 2]) {
          global.SpeechNarrator.prefetch(steps[idx + 2].narrationText || steps[idx + 2].explanation, voiceId);
        }
      }

      const baseDuration = st.durationMs || 4200;
      let effectiveDuration = Math.max(650, baseDuration / speed);
      const startTime = performance.now();
      setWriteProgress(0.02);

      function checkBothFinished() {
        if (writeDoneRef.current && speechDoneRef.current) {
          handleStepFinished();
        }
      }

      if (voiceEnabled && global.SpeechNarrator) {
        global.SpeechNarrator.speak(st.narrationText || st.explanation, {
          rate: Math.min(2.0, Math.max(0.6, speed)),
          voice: voiceId,
          onDurationMs: function (audioDurMs) {
            // Sync chalk handwriting pace so writing finishes right around 78% of voice explanation
            if (audioDurMs > 1200) {
              effectiveDuration = Math.max(900, audioDurMs * 0.78);
            }
          },
          onAutoplayBlocked: function () {
            // Browser blocked unmuted audio before first user click -> pause cleanly & prompt 1-click Play
            stopAllTimers();
            setAutoplayBlocked(true);
            setIsPlaying(false);
            setWriteProgress(1);
          },
          onEnd: function () {
            speechDoneRef.current = true;
            checkBothFinished();
          }
        });
      }

      function tick(now) {
        const elapsed = now - startTime;
        const p = Math.min(1, elapsed / effectiveDuration);
        setWriteProgress(p);
        if (p < 1) {
          rafRef.current = requestAnimationFrame(tick);
        } else {
          writeDoneRef.current = true;
          checkBothFinished();
        }
      }
      rafRef.current = requestAnimationFrame(tick);
    }, [steps, speed, voiceEnabled, voiceId, handleStepFinished]);

    useEffect(function () {
      if (!isPlaying) return;
      startStepPlayback(currentStepIdx);
      return function () { stopAllTimers(); };
    }, [isPlaying, currentStepIdx, startStepPlayback]);

    // Auto-scroll active step into view in Sheet mode
    useEffect(function () {
      if (viewStyle !== 'sheet') return;
      const rowEl = stepRowRefs.current[currentStepIdx];
      if (rowEl && boardRef.current) {
        const boardRect = boardRef.current.getBoundingClientRect();
        const rowRect = rowEl.getBoundingClientRect();
        if (rowRect.bottom > boardRect.bottom - 24 || rowRect.top < boardRect.top + 24) {
          rowEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      }
    }, [currentStepIdx, viewStyle]);

    // SVG Bézier arrows for Sheet mode
    const recomputeArrows = useCallback(function () {
      if (viewStyle !== 'sheet') return;
      const boardEl = boardRef.current;
      if (!boardEl) return;
      const bRect = boardEl.getBoundingClientRect();
      const scrollTop = boardEl.scrollTop;
      const scrollLeft = boardEl.scrollLeft;
      const newPaths = [];

      for (let i = 1; i <= currentStepIdx; i++) {
        const prevRow = stepRowRefs.current[i - 1];
        const currRow = stepRowRefs.current[i];
        if (!prevRow || !currRow) continue;

        const srcNode = prevRow.querySelector('.hl-transform, .hl-move, .hl-cancel') || prevRow.querySelector('.step-math-box');
        const dstNode = currRow.querySelector('.hl-result, .hl-move, .hl-applied') || currRow.querySelector('.step-math-box');
        if (!srcNode || !dstNode) continue;

        const sRect = srcNode.getBoundingClientRect();
        const dRect = dstNode.getBoundingClientRect();

        const x1 = sRect.left - bRect.left + scrollLeft + Math.min(sRect.width * 0.5, 90);
        const y1 = sRect.bottom - bRect.top + scrollTop + 2;
        const x2 = dRect.left - bRect.left + scrollLeft + Math.min(dRect.width * 0.5, 90);
        const y2 = dRect.top - bRect.top + scrollTop - 4;

        if (y2 <= y1 + 4) continue;
        const midY = (y1 + y2) / 2;
        const curveOffset = Math.abs(x2 - x1) < 20 ? -18 : 0;
        const d = 'M ' + x1.toFixed(1) + ' ' + y1.toFixed(1) +
                  ' C ' + (x1 + curveOffset).toFixed(1) + ' ' + midY.toFixed(1) + ', ' +
                  (x2 + curveOffset).toFixed(1) + ' ' + midY.toFixed(1) + ', ' +
                  x2.toFixed(1) + ' ' + y2.toFixed(1);

        newPaths.push({
          key: 'arrow-' + i,
          d: d,
          isCurrent: i === currentStepIdx
        });
      }
      setArrowPaths(newPaths);
    }, [currentStepIdx, viewStyle]);

    useEffect(function () {
      if (viewStyle !== 'sheet') return;
      const id = setTimeout(recomputeArrows, 60);
      window.addEventListener('resize', recomputeArrows);
      return function () {
        clearTimeout(id);
        window.removeEventListener('resize', recomputeArrows);
      };
    }, [recomputeArrows, currentStepIdx, beginnerMode, theaterMode, exampleIdx, viewStyle]);

    useEffect(function () {
      return function () {
        stopAllTimers();
        if (global.SpeechNarrator) global.SpeechNarrator.cancel();
      };
    }, []);

    useEffect(function () {
      function onKeyDown(e) {
        const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
        if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
        if (e.code === 'Space') {
          e.preventDefault();
          togglePlay();
        } else if (e.code === 'ArrowRight') {
          e.preventDefault();
          stepForward();
        } else if (e.code === 'ArrowLeft') {
          e.preventDefault();
          stepBackward();
        } else if (e.key === 'r' || e.key === 'R') {
          e.preventDefault();
          replayFromStart();
        } else if (e.key === 'f' || e.key === 'F') {
          e.preventDefault();
          setTheaterMode(function (v) { return !v; });
        } else if (e.key === 'Escape' && theaterMode) {
          setTheaterMode(false);
        }
      }
      window.addEventListener('keydown', onKeyDown);
      return function () { window.removeEventListener('keydown', onKeyDown); };
    });

    function togglePlay() {
      if (isPlaying) {
        stopAllTimers();
        if (global.SpeechNarrator) global.SpeechNarrator.cancel();
        setIsPlaying(false);
        setWriteProgress(1);
      } else {
        if (practiceStepMode && onTogglePracticeStep) {
          onTogglePracticeStep(false);
        }
        if (currentStepIdx >= steps.length - 1 && writeProgress >= 1) {
          setCurrentStepIdx(0);
        }
        setIsPlaying(true);
      }
    }

    function playWithVoiceFromStart() {
      stopAllTimers();
      if (global.SpeechNarrator) global.SpeechNarrator.cancel();
      if (practiceStepMode && onTogglePracticeStep) onTogglePracticeStep(false);
      setVoiceEnabled(true);
      setCurrentStepIdx(0);
      setWriteProgress(0);
      setIsPlaying(true);
    }

    function replayFromStart() {
      stopAllTimers();
      if (global.SpeechNarrator) global.SpeechNarrator.cancel();
      if (practiceStepMode && onTogglePracticeStep) {
        onTogglePracticeStep(false);
      }
      setCurrentStepIdx(0);
      setWriteProgress(0);
      setIsPlaying(true);
    }

    function jumpToStep(idx) {
      if (idx < 0 || idx >= steps.length) return;
      stopAllTimers();
      if (global.SpeechNarrator) global.SpeechNarrator.cancel();
      setIsPlaying(false);
      setCurrentStepIdx(idx);
      setWriteProgress(1);
      setHintRevealedForNext(false);
      if (voiceEnabled && global.SpeechNarrator && steps[idx]) {
        global.SpeechNarrator.speak(steps[idx].narrationText || steps[idx].explanation, {
          rate: Math.min(2.0, Math.max(0.6, speed))
        });
      }
    }

    function stepBackward() {
      if (currentStepIdx > 0) jumpToStep(currentStepIdx - 1);
    }

    function stepForward() {
      if (currentStepIdx < steps.length - 1) jumpToStep(currentStepIdx + 1);
    }

    function showAllStepsSheet() {
      setViewStyle('sheet');
      jumpToStep(steps.length - 1);
    }

    async function handleExportVideo() {
      if (!example || exportState) return;
      stopAllTimers();
      if (global.SpeechNarrator) global.SpeechNarrator.cancel();
      setIsPlaying(false);
      try {
        setExportState({ pct: 0, step: 1, total: steps.length });
        await global.VideoExporter.exportExampleToWebm({
          formula: formula,
          example: example,
          theme: theme,
          onProgress: function (pct, st, tot) {
            setExportState({ pct: pct, step: st, total: tot });
          }
        });
      } catch (err) {
        alert(err && err.message ? err.message : 'Không thể xuất video trên trình duyệt này.');
      } finally {
        setExportState(null);
      }
    }

    if (!example) {
      return h('div', { className: 'empty-player-card' }, 'Chưa có ví dụ minh họa cho công thức này.');
    }

    const activeStep = steps[currentStepIdx] || steps[0];
    const prevStep = currentStepIdx > 0 ? steps[currentStepIdx - 1] : null;
    const nextPracticeStep = (practiceStepMode && currentStepIdx < steps.length - 1)
      ? steps[currentStepIdx + 1]
      : null;

    // Compute video timecode
    let totalDurationMs = 0;
    let elapsedDurationMs = 0;
    steps.forEach(function (st, i) {
      const d = (st.durationMs || 4200) / speed;
      totalDurationMs += d;
      if (i < currentStepIdx) elapsedDurationMs += d;
      else if (i === currentStepIdx) elapsedDurationMs += d * (isPlaying ? writeProgress : 1);
    });

    const overallTimelinePct = steps.length > 0
      ? (((currentStepIdx + (isPlaying ? writeProgress : 1)) / steps.length) * 100)
      : 0;

    const expText = (activeStep && activeStep.explanation) || '';
    const activeProg = isPlaying ? writeProgress : 1;
    const visibleChars = activeProg >= 0.99 ? expText.length : Math.max(14, Math.floor(expText.length * Math.min(1, activeProg * 1.15)));
    const shownExp = activeProg >= 0.99 ? expText : expText.slice(0, visibleChars);

    return h('div', {
      ref: containerRef,
      className: 'chalkboard-player-shell' + (theaterMode ? ' theater-fullscreen' : '')
    },
      // ==================== 1. TOP VIDEO STUDIO HEADER BAR ====================
      h('div', { className: 'player-header-bar cinema-topbar' },
        h('div', { className: 'cinema-brand-and-tabs' },
          h('span', { className: 'cinema-live-badge' },
            isPlaying ? '● ĐANG CHIẾU' : '🎬 VIDEO MINH HỌA'
          ),
          h('div', { className: 'example-tabs' },
            examples.map(function (ex, idx) {
              const dMeta = DIFF_LABELS[ex.difficulty] || DIFF_LABELS['de'];
              return h('button', {
                key: ex.id || idx,
                type: 'button',
                className: 'example-tab-btn ' + dMeta.cls + (idx === exampleIdx ? ' active' : ''),
                onClick: function () { setExampleIdx(idx); }
              },
                h('span', { className: 'ex-tab-dot' }),
                h('span', null, 'VD ' + (idx + 1) + ': ' + dMeta.text)
              );
            })
          )
        ),

        h('div', { className: 'player-mode-toggles' },
          // Switch between 16:9 Cinema Video Mode and Multi-Row Sheet Mode
          h('div', { className: 'view-style-switch' },
            h('button', {
              type: 'button',
              className: 'vs-btn' + (viewStyle === 'cinema' ? ' active' : ''),
              onClick: function () {
                if (practiceStepMode && onTogglePracticeStep) onTogglePracticeStep(false);
                setViewStyle('cinema');
              }
            }, '🎬 Video Minh Họa'),
            h('button', {
              type: 'button',
              className: 'vs-btn' + (viewStyle === 'sheet' ? ' active' : ''),
              onClick: function () { setViewStyle('sheet'); }
            }, '📜 Sổ Giải Đầy Đủ')
          ),

          h('button', {
            type: 'button',
            className: 'mode-pill-btn' + (beginnerMode ? ' active-beginner' : ''),
            onClick: function () { if (onToggleBeginner) onToggleBeginner(!beginnerMode); },
            title: 'Bật/Tắt 3 ô tư duy giải thích cho người mất gốc'
          }, beginnerMode ? '🛟 Mất gốc: BẬT' : '🛟 Mất gốc: TẮT'),

          h('button', {
            type: 'button',
            className: 'mode-pill-btn' + (practiceStepMode ? ' active-practice' : ''),
            onClick: function () { if (onTogglePracticeStep) onTogglePracticeStep(!practiceStepMode); }
          }, practiceStepMode ? '🎯 Tự nhẩm: BẬT' : '🎯 Tự nhẩm'),

          h('button', {
            type: 'button',
            className: 'mode-pill-btn',
            disabled: Boolean(exportState),
            onClick: handleExportVideo,
            title: 'Quay video minh họa HD 1280×720 .webm tải về máy xem offline'
          }, exportState
            ? ('⏺ Xuất ' + exportState.pct + '% (' + exportState.step + '/' + exportState.total + ')')
            : '⬇️ Tải Video .webm'
          ),

          h('button', {
            type: 'button',
            className: 'mode-pill-btn' + (theaterMode ? ' active' : ''),
            onClick: function () { setTheaterMode(!theaterMode); }
          }, theaterMode ? '✕ Thoát (F)' : '⛶ Rạp chiếu (F)')
        )
      ),

      // Thin top glowing progress bar like a Studio Video
      h('div', { className: 'cinema-top-progress-line' },
        h('div', {
          className: 'cinema-top-progress-fill',
          style: { width: Math.min(100, Math.max(0, overallTimelinePct)) + '%' }
        })
      ),

      // ==================== 2A. CINEMA 16:9 ILLUSTRATIVE VIDEO STAGE ====================
      viewStyle === 'cinema' && h('div', { className: 'cinema-video-frame' },
        h('div', { className: 'cinema-main-split' },
          // LEFT PANE: Live 60fps 3Blue1Brown-Style Visual Diagram + Telemetry Pills
          h('div', { className: 'cinema-visual-pane' },
            h('div', { className: 'cinema-canvas-box', onClick: togglePlay },
              global.MathVisualizer && h(global.MathVisualizer.MathVisualCanvas, {
                formula: formula,
                stepIdx: currentStepIdx,
                totalSteps: steps.length,
                writeProgress: activeProg,
                width: 520,
                height: 340
              }),
              !isPlaying && h('button', {
                type: 'button',
                className: 'cinema-big-play-overlay',
                onClick: function (e) {
                  e.stopPropagation();
                  setAutoplayBlocked(false);
                  togglePlay();
                },
                title: 'Bấm để phát Video Minh Họa kèm Giọng Thầy Giảng Từng Bước (Phím Space)'
              },
                h('span', { className: 'big-play-triangle' }, '▶'),
                h('span', { className: 'big-play-text' },
                  autoplayBlocked
                    ? '🔊 Bấm Phát Video + Giọng Giảng Từng Bước'
                    : (currentStepIdx >= steps.length - 1 ? '🔊 Phát lại Video + Giọng Giảng' : '🔊 Tiếp tục Video + Giọng Giảng')
                )
              )
            ),

            // Telemetry stats row underneath visual canvas (just like Rubik 3D Video!)
            h('div', { className: 'cinema-telemetry-row' },
              h('div', { className: 'telemetry-pill' },
                h('span', { className: 'tel-label' }, 'TIẾN ĐỘ BÀI GIẢI: '),
                h('strong', null, 'Bước ' + (currentStepIdx + 1) + ' / ' + steps.length)
              ),
              h('div', { className: 'telemetry-pill' },
                h('span', { className: 'tel-label' }, 'THỜI LƯỢNG: '),
                h('strong', null, formatTimeMMSS(elapsedDurationMs) + ' / ' + formatTimeMMSS(totalDurationMs))
              )
            ),

            // Color legend compact strip
            h('div', { className: 'cinema-color-legend' },
              h('span', { className: 'legend-chip lg-transform' }, 'Cam: Sắp biến đổi'),
              h('span', { className: 'legend-chip lg-applied' }, 'Lam: Áp công thức'),
              h('span', { className: 'legend-chip lg-result' }, 'Lục: Kết quả mới'),
              h('span', { className: 'legend-chip lg-cancel' }, 'Đỏ: Triệt tiêu'),
              h('span', { className: 'legend-chip lg-move' }, 'Tím: Chuyển vế/Ẩn phụ')
            )
          ),

          // RIGHT PANE: Focused Video Scene Spotlight + Rhythm Pills + Step Checklist
          h('div', { className: 'cinema-spotlight-pane' },
            // Example Title + Inline Problem Latex
            h('div', { className: 'cinema-problem-header' },
              h('div', { className: 'cph-title-row' },
                h('h3', { className: 'cph-title' }, example.title),
                h('button', {
                  type: 'button',
                  className: 'cinema-voice-cta-btn' + (voiceEnabled && isPlaying ? ' speaking' : ''),
                  onClick: playWithVoiceFromStart
                }, '🎙️ Phát kèm Giọng giảng')
              ),
              h('div', { className: 'cph-problem-strip' },
                h('span', { className: 'problem-tag' }, 'ĐỀ BÀI'),
                h('div', { className: 'cph-problem-math' },
                  h(global.MathRenderer.MathBlock, { latex: example.problemLatex, display: false })
                )
              )
            ),

            // Active Step Spotlight Box
            activeStep && h('div', { className: 'cinema-active-step-card' },
              h('div', { className: 'casc-kicker' },
                'BƯỚC ' + activeStep.stepIndex + '/' + steps.length + ': ' + (activeStep.actionTag || activeStep.title).toUpperCase()
              ),

              // Previous step compact reference + glowing morph transition arrow
              prevStep && h('div', { className: 'cinema-prev-step-context' },
                h('div', { className: 'cpsc-line' },
                  h('span', { className: 'cpsc-tag' }, 'Bước ' + prevStep.stepIndex + ':'),
                  h('div', { className: 'cpsc-math' },
                    h(global.MathRenderer.MathBlock, { latex: prevStep.plainLatex || prevStep.latex, display: false })
                  )
                ),
                activeStep.transitionLabel && h('div', { className: 'cinema-morph-arrow' },
                  '⬇ ↳ ' + activeStep.transitionLabel
                )
              ),

              // Big Chalk-Written Current Equation
              h('div', { className: 'cinema-equation-stage' },
                h('div', {
                  className: 'step-math-box cinema-big-math',
                  style: {
                    clipPath: activeProg < 0.995
                      ? ('inset(-14px ' + ((1 - activeProg) * 100).toFixed(1) + '% -14px 0)')
                      : 'none'
                  }
                },
                  h(global.MathRenderer.MathBlock, { latex: activeStep.latex, display: true })
                ),
                isPlaying && activeProg < 0.98 && h('span', {
                  className: 'chalk-pen-cursor',
                  style: { left: Math.min(95, Math.max(3, activeProg * 93)) + '%' }
                }, '✎')
              ),

              // Progressive Explanation inside Spotlight
              h('div', { className: 'cinema-step-explain' },
                activeProg >= 0.99
                  ? h(global.MathRenderer.MixedText, { text: activeStep.explanation })
                  : h('span', null, shownExp.replace(/\$/g, ''), '▍')
              ),

              // Final Answer Badge on last step
              currentStepIdx === steps.length - 1 && activeProg >= 0.98 && h('div', { className: 'cinema-final-pill' },
                h('span', null, '✅ ĐÁP SỐ: '),
                h(global.MathRenderer.MathBlock, { latex: example.finalAnswerLatex, inline: true, display: false })
              )
            ),

            // Step-Rhythm Strip + Clickable Active Formula Badges (Just like Rubik Video Move Strip!)
            h('div', { className: 'cinema-rhythm-card' },
              h('div', { className: 'crc-header' },
                h('span', { className: 'crc-title' }, 'CÁC NHỊP BIẾN ĐỔI & CÔNG THỨC ÁP DỤNG'),
                h('span', { className: 'crc-counter' }, 'NHỊP ' + (currentStepIdx + 1) + ' / ' + steps.length)
              ),
              h('div', { className: 'crc-step-blocks' },
                steps.map(function (st, idx) {
                  const statusCls = idx < currentStepIdx ? 'done' : (idx === currentStepIdx ? 'current' : 'upcoming');
                  return h('button', {
                    key: st.stepIndex || idx,
                    type: 'button',
                    className: 'crc-step-chip ' + statusCls,
                    onClick: function () { jumpToStep(idx); },
                    title: 'Bước ' + st.stepIndex + ': ' + st.title
                  }, 'B' + st.stepIndex);
                })
              ),
              activeStep && activeStep.formulaRefs && activeStep.formulaRefs.length > 0 && h('div', { className: 'crc-formula-badges' },
                activeStep.formulaRefs.map(function (ref, rIdx) {
                  const rf = global.MathRegistry.getFormula(ref.formulaId);
                  const rMeta = ROLE_META[ref.role] || ROLE_META.prerequisite;
                  return h('button', {
                    key: ref.formulaId + '-' + rIdx,
                    type: 'button',
                    className: 'mini-ref-chip ' + rMeta.cls,
                    onClick: function () {
                      if (isPlaying) togglePlay();
                      if (onOpenFormulaTrace) onOpenFormulaTrace(ref.formulaId, ref);
                    }
                  },
                    h('span', null, '🔍 ' + rMeta.label + ': '),
                    h('strong', null, rf ? (rf.shortTitle || rf.title) : ref.formulaId),
                    h('span', null, ' ↗')
                  );
                })
              )
            ),

            // Step Checklist Card ([XONG] / [ĐANG GIẢI] / • Sắp tới)
            h('div', { className: 'cinema-checklist-card' },
              steps.map(function (st, idx) {
                const isDone = idx < currentStepIdx;
                const isCur = idx === currentStepIdx;
                return h('button', {
                  key: st.stepIndex || idx,
                  type: 'button',
                  className: 'ccl-row ' + (isDone ? 'is-done' : (isCur ? 'is-current' : 'is-pending')),
                  onClick: function () { jumpToStep(idx); }
                },
                  h('span', { className: 'ccl-status' },
                    isDone ? '[XONG]' : (isCur ? '[ĐANG CHIẾU]' : '•')
                  ),
                  h('span', { className: 'ccl-text' },
                    'Bước ' + st.stepIndex + '/' + steps.length + ': ' + st.title
                  )
                );
              })
            )
          )
        ),

        // Beginner Intuition 3-Box Strip inside Cinema Mode (when toggled ON)
        beginnerMode && activeStep && activeStep.intuition && h('div', { className: 'cinema-intuition-bar' },
          h('div', { className: 'intuition-card ic-sign' },
            h('div', { className: 'ic-label' }, '🔎 Nhìn thấy dấu hiệu gì?'),
            h('div', { className: 'ic-body' }, h(global.MathRenderer.MixedText, { text: activeStep.intuition.signToLookFor }))
          ),
          h('div', { className: 'intuition-card ic-why' },
            h('div', { className: 'ic-label' }, '💡 Tại sao nghĩ ra bước này?'),
            h('div', { className: 'ic-body' }, h(global.MathRenderer.MixedText, { text: activeStep.intuition.whyThisStep }))
          ),
          h('div', { className: 'intuition-card ic-trap' },
            h('div', { className: 'ic-label' }, '⚠️ Chỗ dễ sai cần né'),
            h('div', { className: 'ic-body' }, h(global.MathRenderer.MixedText, { text: activeStep.intuition.pitfallToAvoid }))
          )
        ),

        // Cinema Movie-Style Bottom Subtitle Box
        showSubtitles && activeStep && h('div', { className: 'cinema-movie-subtitle-box' },
          h('span', { className: 'cms-icon' }, voiceEnabled ? '🔊 ' : '💬 '),
          h('span', { className: 'cms-text' },
            activeStep.narrationText || (activeStep.explanation || '').replace(/\$/g, '')
          )
        )
      ),

      // ==================== 2B. FULL MULTI-STEP CHALKBOARD SHEET MODE ====================
      viewStyle === 'sheet' && h('div', null,
        h('div', { className: 'problem-banner' },
          h('div', { className: 'problem-banner-main' },
            h('div', { className: 'problem-label-row' },
              h('span', { className: 'problem-tag' }, 'ĐỀ BÀI'),
              h('span', { className: 'problem-statement-text' },
                h(global.MathRenderer.MixedText, { text: example.problemStatement })
              )
            ),
            h('div', { className: 'problem-equation-wrap' },
              h(global.MathRenderer.MathBlock, { latex: example.problemLatex, display: true })
            ),
            example.goalSummary && h('div', { className: 'problem-goal-row' },
              h('strong', null, '🎯 Đích đến: '),
              h(global.MathRenderer.MixedText, { text: example.goalSummary })
            )
          ),
          h('div', { className: 'color-legend-strip' },
            h('span', { className: 'legend-title' }, 'Mã màu đồng bộ:'),
            h('span', { className: 'legend-chip lg-transform' }, 'Cam: Sắp biến đổi'),
            h('span', { className: 'legend-chip lg-applied' }, 'Xanh dương: Áp công thức'),
            h('span', { className: 'legend-chip lg-result' }, 'Xanh lá: Kết quả mới'),
            h('span', { className: 'legend-chip lg-cancel' }, 'Đỏ gạch: Triệt tiêu'),
            h('span', { className: 'legend-chip lg-move' }, 'Tím: Chuyển vế / Ẩn phụ')
          )
        ),

        h('div', { className: 'player-stage-grid' },
          h('div', { className: 'chalkboard-viewport-wrap' },
            h('div', {
              ref: boardRef,
              className: 'chalkboard-surface',
              onScroll: recomputeArrows
            },
              h('svg', { className: 'transition-arrows-svg', 'aria-hidden': 'true' },
                h('defs', null,
                  h('marker', {
                    id: 'chalk-arrowhead',
                    markerWidth: '8',
                    markerHeight: '8',
                    refX: '6',
                    refY: '4',
                    orient: 'auto'
                  },
                    h('path', { d: 'M 0 0 L 8 4 L 0 8 z', fill: 'var(--accent-amber)' })
                  )
                ),
                arrowPaths.map(function (ap) {
                  return h('path', {
                    key: ap.key,
                    d: ap.d,
                    className: 'chalk-arrow-path' + (ap.isCurrent ? ' active-arrow' : ''),
                    markerEnd: 'url(#chalk-arrowhead)'
                  });
                })
              ),

              steps.slice(0, currentStepIdx + 1).map(function (st, idx) {
                const isCurrent = idx === currentStepIdx;
                const prog = isCurrent ? activeProg : 1;
                const stExp = st.explanation || '';
                const vChars = prog >= 0.99 ? stExp.length : Math.max(12, Math.floor(stExp.length * Math.min(1, prog * 1.15)));
                const sExp = prog >= 0.99 ? stExp : stExp.slice(0, vChars);

                return h('div', {
                  key: st.stepIndex || idx,
                  ref: function (el) { stepRowRefs.current[idx] = el; },
                  className: 'chalk-step-row' + (isCurrent ? ' is-active-step' : ' is-past-step'),
                  onClick: function () { if (!isPlaying) jumpToStep(idx); }
                },
                  idx > 0 && st.transitionLabel && h('div', { className: 'step-transition-pill' },
                    h('span', { className: 'transition-arrow-icon' }, '↳'),
                    h('span', null, st.transitionLabel)
                  ),

                  h('div', { className: 'step-header-line' },
                    h('span', { className: 'step-num-badge' }, 'Bước ' + st.stepIndex + '/' + steps.length),
                    h('span', { className: 'step-action-tag' }, st.actionTag || st.title),
                    h('span', { className: 'step-title-text' }, st.title)
                  ),

                  h('div', { className: 'step-math-write-shell' },
                    h('div', {
                      className: 'step-math-box',
                      style: {
                        clipPath: prog < 0.995
                          ? ('inset(-12px ' + ((1 - prog) * 100).toFixed(1) + '% -12px 0)')
                          : 'none'
                      }
                    },
                      h(global.MathRenderer.MathBlock, { latex: st.latex, display: true })
                    ),
                    isCurrent && isPlaying && prog < 0.98 && h('span', {
                      className: 'chalk-pen-cursor',
                      style: { left: Math.min(96, Math.max(2, prog * 94)) + '%' }
                    }, '✎')
                  ),

                  h('div', { className: 'step-explanation-line' },
                    prog >= 0.99
                      ? h(global.MathRenderer.MixedText, { text: st.explanation })
                      : h('span', null, sExp.replace(/\$/g, ''), '▍')
                  ),

                  h('div', { className: 'step-inline-ref-chips' },
                    (st.formulaRefs || []).map(function (ref, rIdx) {
                      const rf = global.MathRegistry.getFormula(ref.formulaId);
                      const rMeta = ROLE_META[ref.role] || ROLE_META.prerequisite;
                      return h('button', {
                        key: ref.formulaId + '-' + rIdx,
                        type: 'button',
                        className: 'mini-ref-chip ' + rMeta.cls,
                        onClick: function (ev) {
                          ev.stopPropagation();
                          if (onOpenFormulaTrace) onOpenFormulaTrace(ref.formulaId, ref);
                        }
                      },
                        h('span', { className: 'chip-dot' }),
                        h('span', null, rf ? (rf.shortTitle || rf.title) : ref.formulaId),
                        h('span', { className: 'chip-inspect-arrow' }, '↗')
                      );
                    })
                  ),

                  beginnerMode && st.intuition && h('div', { className: 'beginner-intuition-grid' },
                    h('div', { className: 'intuition-card ic-sign' },
                      h('div', { className: 'ic-label' }, '🔎 Nhìn thấy dấu hiệu gì?'),
                      h('div', { className: 'ic-body' }, h(global.MathRenderer.MixedText, { text: st.intuition.signToLookFor }))
                    ),
                    h('div', { className: 'intuition-card ic-why' },
                      h('div', { className: 'ic-label' }, '💡 Tại sao nghĩ ra bước này?'),
                      h('div', { className: 'ic-body' }, h(global.MathRenderer.MixedText, { text: st.intuition.whyThisStep }))
                    ),
                    h('div', { className: 'intuition-card ic-trap' },
                      h('div', { className: 'ic-label' }, '⚠️ Chỗ dễ sai cần né'),
                      h('div', { className: 'ic-body' }, h(global.MathRenderer.MixedText, { text: st.intuition.pitfallToAvoid }))
                    )
                  )
                );
              }),

              nextPracticeStep && h('div', { className: 'practice-next-step-card' },
                h('div', { className: 'practice-card-header' },
                  '🧠 Thử tự nhẩm Bước ' + nextPracticeStep.stepIndex + ' trước khi lật mở!'
                ),
                h('div', { className: 'practice-card-hint' },
                  'Thao tác cần thực hiện: ',
                  h('strong', null, nextPracticeStep.actionTag || nextPracticeStep.title)
                ),
                !hintRevealedForNext
                  ? h('div', { className: 'practice-card-actions' },
                      h('button', {
                        type: 'button',
                        className: 'btn-secondary-sm',
                        onClick: function () { setHintRevealedForNext(true); }
                      }, '💡 Xem gợi ý công thức cần áp dụng'),
                      h('button', {
                        type: 'button',
                        className: 'btn-primary-sm',
                        onClick: stepForward
                      }, '👁️ Lật mở Bước ' + nextPracticeStep.stepIndex + ' & Đối chiếu')
                    )
                  : h('div', { className: 'practice-hint-box' },
                      h('div', { className: 'practice-hint-title' }, 'Công thức gợi ý cho bước này:'),
                      h('div', { className: 'step-inline-ref-chips' },
                        (nextPracticeStep.formulaRefs || []).map(function (ref, i) {
                          const rf = global.MathRegistry.getFormula(ref.formulaId);
                          const rMeta = ROLE_META[ref.role] || ROLE_META.prerequisite;
                          return h('button', {
                            key: i,
                            type: 'button',
                            className: 'mini-ref-chip ' + rMeta.cls,
                            onClick: function () {
                              if (onOpenFormulaTrace) onOpenFormulaTrace(ref.formulaId, ref);
                            }
                          }, rf ? rf.title : ref.formulaId);
                        })
                      ),
                      h('div', { style: { marginTop: '10px' } },
                        h('button', {
                          type: 'button',
                          className: 'btn-primary-sm',
                          onClick: stepForward
                        }, '✅ Đã nhẩm xong — Lật mở Bước ' + nextPracticeStep.stepIndex)
                      )
                    )
              ),

              currentStepIdx === steps.length - 1 && activeProg >= 0.98 && h('div', { className: 'final-answer-chalk-box' },
                h('div', { className: 'final-answer-badge' }, '✅ KẾT QUẢ CUỐI CÙNG'),
                h(global.MathRenderer.MathBlock, { latex: example.finalAnswerLatex, display: true })
              )
            ),

            showSubtitles && activeStep && h('div', { className: 'player-subtitle-bar' },
              h('span', { className: 'subtitle-speaker-icon' }, voiceEnabled ? '🔊' : '💬'),
              h('span', { className: 'subtitle-text' },
                activeStep.narrationText || (activeStep.explanation || '').replace(/\$/g, '')
              )
            )
          ),

          h('aside', { className: 'active-formulas-sidebar' },
            h('div', { className: 'afs-header' },
              h('div', { className: 'afs-title' },
                '🔗 Công thức dùng ở Bước ' + (activeStep ? activeStep.stepIndex : 1)
              ),
              h('div', { className: 'afs-subtitle' },
                'Bấm vào bất kỳ thẻ nào để mở giải thích gốc rễ & ánh xạ từng biến số'
              )
            ),
            h('div', { className: 'afs-cards-list' },
              activeStep && (activeStep.formulaRefs || []).map(function (ref, idx) {
                const rf = global.MathRegistry.getFormula(ref.formulaId);
                const rMeta = ROLE_META[ref.role] || ROLE_META.prerequisite;
                return h('div', {
                  key: ref.formulaId + '-' + idx,
                  className: 'afs-trace-card ' + rMeta.cls,
                  onClick: function () {
                    if (onOpenFormulaTrace) onOpenFormulaTrace(ref.formulaId, ref);
                  }
                },
                  h('div', { className: 'afs-card-top' },
                    h('span', { className: 'afs-role-badge ' + rMeta.cls }, rMeta.label),
                    rf && rf.gradeOrigin && h('span', { className: 'afs-origin-tag' }, rf.gradeOrigin)
                  ),
                  h('div', { className: 'afs-formula-name' }, rf ? rf.title : ref.formulaId),
                  rf && h('div', { className: 'afs-formula-tex' },
                    h(global.MathRenderer.MathBlock, { latex: rf.formulaLatex, display: false })
                  ),
                  h('div', { className: 'afs-why-used' },
                    h(global.MathRenderer.MixedText, { text: ref.whyUsed })
                  ),
                  ref.mappings && ref.mappings.length > 0 && h('div', { className: 'afs-mappings-preview' },
                    ref.mappings.slice(0, 4).map(function (mp, mIdx) {
                      return h('span', { key: mIdx, className: 'afs-map-pill' },
                        h(global.MathRenderer.MathBlock, { latex: mp.symbolLatex + ' \\leftrightarrow ' + mp.expressionLatex, inline: true, display: false })
                      );
                    })
                  ),
                  h('div', { className: 'afs-drill-cta' }, '🔍 Bấm để xem giải thích đời thường & truy vết gốc →')
                );
              })
            )
          )
        )
      ),

      // ==================== 3. VIDEO TRANSPORT CONTROLS & SCRUBBER TIMELINE ====================
      h('div', { className: 'player-controls-dock' },
        h('div', { className: 'scrubber-timeline-wrap' },
          h('div', { className: 'scrubber-track' },
            h('div', {
              className: 'scrubber-fill',
              style: { width: Math.min(100, Math.max(0, overallTimelinePct)) + '%' }
            }),
            steps.map(function (st, idx) {
              const leftPct = steps.length === 1 ? 50 : ((idx / (steps.length - 1)) * 100);
              const reached = idx <= currentStepIdx;
              const isCur = idx === currentStepIdx;
              return h('button', {
                key: st.stepIndex || idx,
                type: 'button',
                className: 'scrubber-marker' + (reached ? ' reached' : '') + (isCur ? ' current' : ''),
                style: { left: leftPct + '%' },
                onMouseEnter: function () { setHoveredStepIdx(idx); },
                onMouseLeave: function () { setHoveredStepIdx(null); },
                onClick: function () { jumpToStep(idx); },
                'aria-label': 'Nhảy tới Bước ' + st.stepIndex
              },
                h('span', { className: 'marker-num' }, st.stepIndex),
                hoveredStepIdx === idx && h('div', { className: 'scrubber-tooltip' },
                  h('strong', null, 'Bước ' + st.stepIndex + ': ' + st.title),
                  h('span', null, st.actionTag)
                )
              );
            })
          )
        ),

        h('div', { className: 'transport-controls-row' },
          h('div', { className: 'transport-left' },
            h('button', {
              type: 'button',
              className: 'ctrl-btn ctrl-play-main',
              onClick: togglePlay,
              title: 'Phát / Tạm dừng Video (Phím Space)'
            }, isPlaying ? '⏸ Tạm dừng' : '▶ Phát Video'),
            h('button', {
              type: 'button',
              className: 'ctrl-btn',
              onClick: replayFromStart,
              title: 'Phát lại từ Bước 1 (Phím R)'
            }, '↺ Phát lại'),
            h('button', {
              type: 'button',
              className: 'ctrl-btn',
              disabled: currentStepIdx === 0,
              onClick: stepBackward,
              title: 'Lùi 1 bước (Phím ←)'
            }, '⏮ Lùi'),
            h('button', {
              type: 'button',
              className: 'ctrl-btn',
              disabled: currentStepIdx >= steps.length - 1,
              onClick: stepForward,
              title: 'Tiến 1 bước (Phím →)'
            }, 'Tiến ⏭'),
            h('button', {
              type: 'button',
              className: 'ctrl-btn',
              onClick: showAllStepsSheet,
              title: 'Mở Sổ giải đầy đủ hiển thị toàn bộ các bước cùng lúc'
            }, '📜 Hiện trọn bài')
          ),

          h('div', { className: 'transport-right' },
            h('button', {
              type: 'button',
              className: 'ctrl-btn' + (loopStep ? ' active-ctrl' : ''),
              onClick: function () { setLoopStep(!loopStep); }
            }, loopStep ? '🔁 Lặp bước: BẬT' : '🔁 Lặp bước'),

            h('label', { className: 'speed-select-wrap' },
              h('span', null, '⚡'),
              h('select', {
                value: speed,
                onChange: function (e) { setSpeed(parseFloat(e.target.value)); }
              },
                SPEEDS.map(function (sp) {
                  return h('option', { key: sp, value: sp }, sp + 'x');
                })
              )
            ),

            h('label', { className: 'voice-select-pill', title: 'Chọn giọng giảng viên AI Tiếng Việt' },
              h('span', null, '🎙️'),
              h('select', {
                value: voiceId,
                onChange: function (e) {
                  const nv = e.target.value;
                  setVoiceId(nv);
                  if (global.SpeechNarrator && global.SpeechNarrator.setVoice) {
                    global.SpeechNarrator.setVoice(nv);
                  }
                }
              },
                h('option', { value: 'vi-VN-NamMinhNeural' }, 'Thầy Nam Minh'),
                h('option', { value: 'vi-VN-HoaiMyNeural' }, 'Cô Hoài My')
              )
            ),

            h('button', {
              type: 'button',
              className: 'ctrl-btn' + (voiceEnabled ? ' active-ctrl' : ''),
              onClick: function () {
                const next = !voiceEnabled;
                setVoiceEnabled(next);
                setAutoplayBlocked(false);
                if (!next && global.SpeechNarrator) {
                  global.SpeechNarrator.cancel();
                } else if (next && activeStep && global.SpeechNarrator) {
                  global.SpeechNarrator.speak(activeStep.narrationText || activeStep.explanation, {
                    rate: Math.min(2.0, Math.max(0.6, speed)),
                    voice: voiceId
                  });
                }
              }
            }, voiceEnabled ? '🔊 Giọng giảng: BẬT' : '🔇 Giọng giảng: TẮT'),

            h('button', {
              type: 'button',
              className: 'ctrl-btn' + (showSubtitles ? ' active-ctrl' : ''),
              onClick: function () { setShowSubtitles(!showSubtitles); }
            }, 'CC')
          )
        )
      )
    );
  }

  global.ChalkboardPlayer = ChalkboardPlayer;
})(typeof window !== 'undefined' ? window : globalThis);
