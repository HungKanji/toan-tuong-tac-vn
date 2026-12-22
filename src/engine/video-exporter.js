/**
 * VideoExporter — Engine quay & xuất video HD 1280×720 .webm THẬT KÈM GIỌNG GIẢNG TIẾNG VIỆT
 * Sử dụng HTML5 Canvas 2D + Web Audio API (MediaStreamAudioDestinationNode) + MediaRecorder:
 * - Cột trái: Đồ họa Toán học Động (MathVisualizer.renderVisualFrame)
 * - Cột phải: Từng bước biến đổi 5 mã màu + Dải nhịp + Danh sách [XONG]/[ĐANG GIẢI]
 * - Âm thanh nhúng trực tiếp trong video: Giọng thầy/cô AI giải thích chi tiết từng bước + Phụ đề dưới đáy!
 */
(function (global) {
  'use strict';

  const HIGHLIGHT_COLORS = {
    normal: null,
    transform: { fg: '#fbbf24', bg: 'rgba(245, 158, 11, 0.2)', border: '#f59e0b' },
    result:    { fg: '#34d399', bg: 'rgba(16, 185, 129, 0.2)', border: '#10b981' },
    applied:   { fg: '#38bdf8', bg: 'rgba(56, 189, 248, 0.2)', border: '#0284c7' },
    cancel:    { fg: '#f87171', bg: 'rgba(239, 68, 68, 0.18)', border: '#ef4444', strike: true },
    move:      { fg: '#c084fc', bg: 'rgba(192, 132, 252, 0.2)', border: '#a855f7' }
  };

  function pickMimeType(withAudio) {
    if (typeof MediaRecorder === 'undefined') return null;
    const candidates = withAudio
      ? ['video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm']
      : ['video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm'];
    for (let i = 0; i < candidates.length; i++) {
      if (MediaRecorder.isTypeSupported(candidates[i])) return candidates[i];
    }
    return '';
  }

  function wrapLines(ctx, text, maxWidth) {
    const words = String(text || '').split(/\s+/).filter(Boolean);
    const lines = [];
    let cur = '';
    for (let i = 0; i < words.length; i++) {
      const test = cur ? cur + ' ' + words[i] : words[i];
      if (ctx.measureText(test).width > maxWidth && cur) {
        lines.push(cur);
        cur = words[i];
      } else {
        cur = test;
      }
    }
    if (cur) lines.push(cur);
    return lines;
  }

  function roundRect(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  async function exportExampleToWebm(options) {
    const formula = options.formula;
    const example = options.example;
    const onProgress = options.onProgress || function () {};

    const steps = example.steps || [];
    const totalSteps = steps.length;

    // 1. Pre-decode real Vietnamese voiceover buffers for every step if available!
    const AudioCtx = global.AudioContext || global.webkitAudioContext;
    let audioCtx = null;
    let audioDest = null;
    const decodedBuffers = [];
    let hasAnyAudio = false;

    if (AudioCtx && global.SpeechNarrator && global.SpeechNarrator.getAudioBlobForExport) {
      try {
        audioCtx = new AudioCtx();
        if (audioCtx.state === 'suspended') await audioCtx.resume();
        audioDest = audioCtx.createMediaStreamDestination();

        for (let i = 0; i < totalSteps; i++) {
          onProgress(Math.round(((i + 1) / totalSteps) * 15), i + 1, totalSteps, 'Đang tổng hợp giọng giảng...');
          const st = steps[i];
          const blob = await global.SpeechNarrator.getAudioBlobForExport(st.narrationText || st.explanation);
          if (blob) {
            const arrBuf = await blob.arrayBuffer();
            const audioBuf = await audioCtx.decodeAudioData(arrBuf);
            decodedBuffers.push(audioBuf);
            hasAnyAudio = true;
          } else {
            decodedBuffers.push(null);
          }
        }
      } catch (e) {
        hasAnyAudio = false;
      }
    }

    const mimeType = pickMimeType(hasAnyAudio);
    if (mimeType === null) {
      throw new Error('Trình duyệt không hỗ trợ MediaRecorder để xuất video .webm.');
    }

    const W = 1280;
    const H = 720;
    const FPS = 30;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    const visCanvas = document.createElement('canvas');
    visCanvas.width = 520;
    visCanvas.height = 410;
    const visCtx = visCanvas.getContext('2d');

    const canvasStream = canvas.captureStream(FPS);
    const combinedTracks = [].concat(canvasStream.getVideoTracks());
    if (hasAnyAudio && audioDest) {
      combinedTracks.push.apply(combinedTracks, audioDest.stream.getAudioTracks());
    }
    const mixedStream = new MediaStream(combinedTracks);

    const recorder = mimeType
      ? new MediaRecorder(mixedStream, { mimeType: mimeType, videoBitsPerSecond: 5000000 })
      : new MediaRecorder(mixedStream);
    const chunks = [];

    recorder.ondataavailable = function (e) {
      if (e.data && e.data.size > 0) chunks.push(e.data);
    };

    const stopPromise = new Promise(function (resolve) {
      recorder.onstop = function () {
        resolve(new Blob(chunks, { type: mimeType || 'video/webm' }));
      };
    });

    recorder.start(200);

    function drawCinemaFrame(activeIdx, writeProgress, simTimeSec) {
      ctx.fillStyle = '#0b101b';
      ctx.fillRect(0, 0, W, H);

      ctx.fillStyle = '#111827';
      ctx.fillRect(0, 0, W, 56);
      ctx.fillStyle = '#38bdf8';
      ctx.font = 'bold 16px "Segoe UI", system-ui, sans-serif';
      ctx.fillText('TOÁN ĐẠI HỌC TƯƠNG TÁC • ' + ((formula && formula.title) || '').slice(0, 68), 26, 34);

      const totalProg = (activeIdx + writeProgress) / Math.max(1, totalSteps);
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(0, 56, W, 4);
      ctx.fillStyle = '#3b82f6';
      ctx.fillRect(0, 56, W * totalProg, 4);

      // Left Visual Stage
      const leftX = 24, leftY = 76, leftW = 524, leftH = 500;
      roundRect(ctx, leftX, leftY, leftW, leftH, 14);
      ctx.fillStyle = '#0f172a';
      ctx.fill();
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      if (global.MathVisualizer) {
        global.MathVisualizer.renderVisualFrame(
          visCtx, 520, 410, formula, activeIdx, totalSteps, writeProgress, simTimeSec
        );
        ctx.save();
        roundRect(ctx, leftX + 2, leftY + 2, 520, 410, 12);
        ctx.clip();
        ctx.drawImage(visCanvas, leftX + 2, leftY + 2);
        ctx.restore();
      }

      roundRect(ctx, leftX + 16, leftY + 428, 236, 48, 10);
      ctx.fillStyle = '#131d31';
      ctx.fill();
      ctx.strokeStyle = '#26354d';
      ctx.stroke();
      ctx.fillStyle = '#94a3b8';
      ctx.font = 'bold 12px "Segoe UI", sans-serif';
      ctx.fillText('TIẾN ĐỘ BƯỚC GIẢI:', leftX + 30, leftY + 457);
      ctx.fillStyle = '#f8fafc';
      ctx.fillText((activeIdx + 1) + ' / ' + totalSteps, leftX + 170, leftY + 457);

      roundRect(ctx, leftX + 268, leftY + 428, 240, 48, 10);
      ctx.fillStyle = '#131d31';
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('THUYẾT MINH:', leftX + 284, leftY + 457);
      ctx.fillStyle = '#34d399';
      ctx.fillText(hasAnyAudio ? '🔊 TIẾNG VIỆT AI' : 'PHỤ ĐỀ CHI TIẾT', leftX + 378, leftY + 457);

      // Right Equation & Checklist Stage
      const rx = 572, ry = 76, rw = 684;
      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 21px "Segoe UI", system-ui, sans-serif';
      ctx.fillText((example.title || 'Ví dụ minh họa').slice(0, 52), rx, ry + 26);

      const curStep = steps[activeIdx];
      const cardY = ry + 42;
      const cardH = 188;
      roundRect(ctx, rx, cardY, rw, cardH, 12);
      ctx.fillStyle = '#131c2e';
      ctx.fill();
      ctx.strokeStyle = '#2563eb';
      ctx.lineWidth = 1.8;
      ctx.stroke();

      ctx.fillStyle = '#38bdf8';
      ctx.font = 'bold 13px "Segoe UI", sans-serif';
      ctx.fillText(
        'BƯỚC ' + curStep.stepIndex + '/' + totalSteps + ': ' + String(curStep.actionTag || curStep.title).toUpperCase(),
        rx + 20, cardY + 28
      );

      if (activeIdx > 0 && curStep.transitionLabel) {
        ctx.fillStyle = '#fbbf24';
        ctx.font = 'italic 13px "Segoe UI", sans-serif';
        ctx.fillText('↳ ' + curStep.transitionLabel.slice(0, 72), rx + 20, cardY + 52);
      }

      const tokens = global.MathRenderer.tokenizeLatexForCanvas(curStep.latex);
      ctx.save();
      ctx.beginPath();
      ctx.rect(rx + 18, cardY + 62, (rw - 36) * writeProgress, 64);
      ctx.clip();

      let tx = rx + 22;
      const ty = cardY + 102;
      ctx.font = 'bold 20px "Cambria Math", "Times New Roman", serif';
      tokens.forEach(function (tk) {
        const st = HIGHLIGHT_COLORS[tk.type];
        const tw = ctx.measureText(tk.text).width;
        if (st) {
          roundRect(ctx, tx - 3, ty - 22, tw + 6, 30, 6);
          ctx.fillStyle = st.bg;
          ctx.fill();
          ctx.fillStyle = st.fg;
          ctx.fillText(tk.text, tx, ty);
          if (st.strike) {
            ctx.strokeStyle = st.border;
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            ctx.moveTo(tx - 2, ty - 2);
            ctx.lineTo(tx + tw + 2, ty - 16);
            ctx.stroke();
          }
          tx += tw + 8;
        } else {
          ctx.fillStyle = '#f8fafc';
          ctx.fillText(tk.text, tx, ty);
          tx += tw + 4;
        }
      });
      ctx.restore();

      ctx.fillStyle = '#cbd5e1';
      ctx.font = '14px "Segoe UI", sans-serif';
      const expClean = String(curStep.explanation || '').replace(/\$/g, '').replace(/\*\*/g, '');
      const expLines = wrapLines(ctx, expClean, rw - 40);
      expLines.slice(0, 2).forEach(function (ln, li) {
        ctx.fillText(ln, rx + 20, cardY + 144 + li * 20);
      });

      const rhyY = cardY + cardH + 14;
      roundRect(ctx, rx, rhyY, rw, 86, 12);
      ctx.fillStyle = '#111827';
      ctx.fill();
      ctx.strokeStyle = '#1d4ed8';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      ctx.fillStyle = '#38bdf8';
      ctx.font = 'bold 12px "Segoe UI", sans-serif';
      ctx.fillText('CÁC NHỊP BIẾN ĐỔI TRONG ĐÁP ÁN', rx + 18, rhyY + 24);
      ctx.fillStyle = '#94a3b8';
      ctx.fillText('NHỊP ' + (activeIdx + 1) + ' / ' + totalSteps, rx + rw - 104, rhyY + 24);

      steps.forEach(function (st, idx) {
        const bx = rx + 18 + idx * 54;
        const by = rhyY + 38;
        if (bx + 48 > rx + rw - 10) return;
        roundRect(ctx, bx, by, 46, 34, 8);
        if (idx < activeIdx) {
          ctx.fillStyle = 'rgba(16, 185, 129, 0.2)';
          ctx.strokeStyle = '#10b981';
        } else if (idx === activeIdx) {
          ctx.fillStyle = '#2563eb';
          ctx.strokeStyle = '#60a5fa';
        } else {
          ctx.fillStyle = '#1e293b';
          ctx.strokeStyle = '#334155';
        }
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = idx < activeIdx ? '#34d399' : '#f8fafc';
        ctx.font = 'bold 13px "Segoe UI", sans-serif';
        ctx.fillText('B' + st.stepIndex, bx + 14, by + 22);
      });

      const chkY = rhyY + 100;
      roundRect(ctx, rx, chkY, rw, 156, 12);
      ctx.fillStyle = '#111827';
      ctx.fill();
      ctx.strokeStyle = '#1e293b';
      ctx.stroke();

      const winStart = Math.max(0, Math.min(activeIdx - 2, Math.max(0, steps.length - 5)));
      steps.slice(winStart, winStart + 5).forEach(function (st, rowI) {
        const realIdx = winStart + rowI;
        const ly = chkY + 28 + rowI * 27;
        ctx.font = 'bold 13px "Segoe UI", sans-serif';
        if (realIdx < activeIdx) {
          ctx.fillStyle = '#34d399';
          ctx.fillText('[XONG] Bước ' + st.stepIndex + ': ' + st.title.slice(0, 56), rx + 18, ly);
        } else if (realIdx === activeIdx) {
          ctx.fillStyle = '#60a5fa';
          ctx.fillText('[ĐANG GIẢI] Bước ' + st.stepIndex + ': ' + st.title.slice(0, 52), rx + 18, ly);
        } else {
          ctx.fillStyle = '#94a3b8';
          ctx.fillText('• Bước ' + st.stepIndex + ': ' + st.title.slice(0, 58), rx + 18, ly);
        }
      });

      // Bottom Movie Subtitle Bar
      roundRect(ctx, 24, 594, W - 48, 102, 14);
      ctx.fillStyle = '#111827';
      ctx.fill();
      ctx.strokeStyle = '#1e293b';
      ctx.stroke();

      ctx.fillStyle = '#f8fafc';
      ctx.font = 'bold 17px "Segoe UI", system-ui, sans-serif';
      ctx.textAlign = 'center';
      const subText = String(curStep.narrationText || curStep.explanation || '').replace(/\$/g, '');
      const subLines = wrapLines(ctx, subText, W - 140);
      subLines.slice(0, 2).forEach(function (ln, idx) {
        ctx.fillText(ln, W / 2, 638 + idx * 26);
      });
      ctx.textAlign = 'left';
    }

    // 2. Record video synchronized frame-for-frame with each step's Vietnamese voice duration!
    const tStartGlobal = performance.now();
    for (let s = 0; s < totalSteps; s++) {
      const buf = decodedBuffers[s] || null;
      let stepDurationMs = 3000;

      if (buf && audioCtx && audioDest) {
        stepDurationMs = Math.max(2600, Math.round(buf.duration * 1000) + 350);
        const srcNode = audioCtx.createBufferSource();
        srcNode.buffer = buf;
        srcNode.connect(audioDest);
        // Also play softly to speakers so user hears live progress while recording
        const monitorGain = audioCtx.createGain();
        monitorGain.gain.value = 0.85;
        srcNode.connect(monitorGain);
        monitorGain.connect(audioCtx.destination);
        srcNode.start();
      }

      const writeMs = Math.min(stepDurationMs * 0.65, 3200);
      const stepT0 = performance.now();
      while (true) {
        const now = performance.now();
        const elapsed = now - stepT0;
        const wProg = Math.min(1, elapsed / Math.max(400, writeMs));
        drawCinemaFrame(s, wProg, (now - tStartGlobal) / 1000);

        const basePct = 15 + Math.round(((s + Math.min(1, elapsed / stepDurationMs)) / totalSteps) * 85);
        onProgress(Math.min(99, basePct), s + 1, totalSteps);
        if (elapsed >= stepDurationMs) break;
        await new Promise(function (r) { setTimeout(r, 1000 / FPS); });
      }
    }

    recorder.stop();
    const blob = await stopPromise;
    if (audioCtx) {
      try { await audioCtx.close(); } catch (e) {}
    }

    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = (formula.id || 'video-toan') + '-' + (example.id || 'co-giong-giang') + '.webm';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 15000);
    return blob;
  }

  global.VideoExporter = {
    isSupported: function () { return pickMimeType(false) !== null; },
    exportExampleToWebm: exportExampleToWebm
  };
})(typeof window !== 'undefined' ? window : globalThis);
