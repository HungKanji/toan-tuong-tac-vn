/**
 * SpeechNarrator — Hệ thống Giọng Giảng Tiếng Việt Đa Tầng (Neural AI + Cloud Audio + Web Speech)
 * 1. Tầng 1 (Local Studio Server `/api/tts`): Giọng Neural chuẩn Microsoft Edge (Thầy Nam Minh / Cô Hoài My),
 *    lưu đệm Blob trên RAM và ổ đĩa, nạp trước (prefetch) bước kế tiếp để chuyển bước 0ms trễ!
 * 2. Tầng 2 (GitHub Pages / Static Hosting): Tự động phát qua luồng HTML5 <audio> Google Tiếng Việt
 *    (chia câu thông minh <= 175 ký tự, nối tiếp không ngắt quãng) — hoạt động kể cả khi máy người dùng
 *    KHÔNG cài gói giọng tiếng Việt trong Windows!
 * 3. Tầng 3: Dự phòng Web Speech API bản địa (vi-VN) nếu mất mạng hoàn toàn.
 */
(function (global) {
  'use strict';

  let currentVoiceId = 'vi-VN-NamMinhNeural';
  let currentRunId = 0;
  let activeAudio = null;
  let localApiAvailable = null; // null = unknown, true/false after probe
  const blobUrlCache = new Map();
  const inflightFetches = new Map();

  function sanitizeForSpeech(text) {
    if (!text) return '';
    return String(text)
      .replace(/\$/g, ' ')
      .replace(/\*\*/g, '')
      .replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, '$1 phần $2')
      .replace(/\\sqrt\{([^{}]*)\}/g, 'căn bậc hai của $1')
      .replace(/[\\{}]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function splitSentencesForCloud(text, maxLen) {
    const limit = maxLen || 175;
    const clean = sanitizeForSpeech(text);
    if (!clean) return [];
    if (clean.length <= limit) return [clean];

    // Split by punctuation first, then words if needed
    const parts = clean.split(/(?<=[.!?;,:])\s+/);
    const chunks = [];
    let cur = '';
    parts.forEach(function (part) {
      const test = cur ? (cur + ' ' + part) : part;
      if (test.length <= limit) {
        cur = test;
      } else {
        if (cur) chunks.push(cur);
        if (part.length <= limit) {
          cur = part;
        } else {
          const words = part.split(/\s+/);
          cur = '';
          words.forEach(function (w) {
            const tw = cur ? (cur + ' ' + w) : w;
            if (tw.length <= limit) cur = tw;
            else {
              if (cur) chunks.push(cur);
              cur = w;
            }
          });
        }
      }
    });
    if (cur) chunks.push(cur);
    return chunks;
  }

  async function checkLocalApi() {
    if (localApiAvailable !== null) return localApiAvailable;
    if (global.location && global.location.protocol === 'file:') {
      localApiAvailable = false;
      return false;
    }
    try {
      const ctrl = new AbortController();
      const tid = setTimeout(function () { ctrl.abort(); }, 1200);
      const res = await fetch('./api/health', { signal: ctrl.signal });
      clearTimeout(tid);
      localApiAvailable = Boolean(res && res.ok);
    } catch (e) {
      localApiAvailable = false;
    }
    return localApiAvailable;
  }

  async function fetchNeuralBlob(cleanText, voiceId) {
    const v = voiceId || currentVoiceId;
    const key = v + '::' + cleanText;
    if (blobUrlCache.has(key)) {
      return blobUrlCache.get(key);
    }
    if (inflightFetches.has(key)) {
      return inflightFetches.get(key);
    }

    const promise = (async function () {
      const hasLocal = await checkLocalApi();
      if (!hasLocal) return null;
      const url = './api/tts?voice=' + encodeURIComponent(v) + '&text=' + encodeURIComponent(cleanText);
      const res = await fetch(url);
      if (!res.ok) throw new Error('TTS HTTP ' + res.status);
      const blob = await res.blob();
      if (!blob || blob.size < 300) throw new Error('Empty TTS audio');
      const objUrl = URL.createObjectURL(blob);
      const entry = { blob: blob, url: objUrl };
      blobUrlCache.set(key, entry);
      return entry;
    })();

    inflightFetches.set(key, promise);
    try {
      return await promise;
    } catch (e) {
      return null;
    } finally {
      inflightFetches.delete(key);
    }
  }

  function prefetch(text, voiceId) {
    const clean = sanitizeForSpeech(text);
    if (!clean) return;
    fetchNeuralBlob(clean, voiceId || currentVoiceId).catch(function () {});
  }

  function cancel() {
    currentRunId++;
    if (activeAudio) {
      try {
        activeAudio.onended = null;
        activeAudio.onerror = null;
        activeAudio.pause();
        activeAudio.src = '';
      } catch (e) {}
      activeAudio = null;
    }
    if (typeof global !== 'undefined' && 'speechSynthesis' in global) {
      try {
        global.speechSynthesis.cancel();
      } catch (e) {}
    }
  }

  function playHtmlAudioElement(srcUrl, rate, runId, onBlocked, onDuration, onDone) {
    const audio = new Audio();
    audio.referrerPolicy = 'no-referrer';
    audio.preload = 'auto';
    audio.src = srcUrl;
    audio.playbackRate = Math.max(0.5, Math.min(2.0, rate || 1.0));
    activeAudio = audio;

    audio.onloadedmetadata = function () {
      if (runId !== currentRunId) return;
      if (onDuration && audio.duration && isFinite(audio.duration)) {
        onDuration((audio.duration * 1000) / audio.playbackRate);
      }
    };

    audio.onended = function () {
      if (runId !== currentRunId) return;
      activeAudio = null;
      if (onDone) onDone(true);
    };

    audio.onerror = function () {
      if (runId !== currentRunId) return;
      activeAudio = null;
      if (onDone) onDone(false);
    };

    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(function (err) {
        if (runId !== currentRunId) return;
        activeAudio = null;
        if (err && err.name === 'NotAllowedError') {
          if (onBlocked) onBlocked();
        }
        if (onDone) onDone(false);
      });
    }
  }

  /**
   * Đọc câu giải thích tiếng Việt tự nhiên cho bước hiện tại
   * opts: { rate, voice, onDurationMs, onAutoplayBlocked, onEnd }
   */
  async function speak(text, opts) {
    const options = opts || {};
    cancel();
    const runId = currentRunId;
    const rate = typeof options.rate === 'number' ? options.rate : 1.0;
    const voice = options.voice || currentVoiceId;
    const clean = sanitizeForSpeech(text);

    if (!clean) {
      if (options.onEnd) setTimeout(function () { if (runId === currentRunId) options.onEnd(); }, 300);
      return;
    }

    // Tier 1: Neural Vietnamese MP3 via local Studio Server (/api/tts)
    const neural = await fetchNeuralBlob(clean, voice);
    if (runId !== currentRunId) return;

    if (neural && neural.url) {
      playHtmlAudioElement(
        neural.url,
        rate,
        runId,
        options.onAutoplayBlocked,
        options.onDurationMs,
        function () {
          if (runId === currentRunId && options.onEnd) options.onEnd();
        }
      );
      return;
    }

    // Tier 2: Direct Cloud Vietnamese TTS Stream (Works on GitHub Pages without backend!)
    const chunks = splitSentencesForCloud(clean, 175);
    if (chunks.length > 0) {
      let idx = 0;
      function playNextChunk() {
        if (runId !== currentRunId) return;
        if (idx >= chunks.length) {
          if (options.onEnd) options.onEnd();
          return;
        }
        const chunkUrl = 'https://translate.googleapis.com/translate_tts?ie=UTF-8&client=tw-ob&tl=vi&q=' + encodeURIComponent(chunks[idx]);
        idx++;
        playHtmlAudioElement(
          chunkUrl,
          rate,
          runId,
          options.onAutoplayBlocked,
          null,
          function (ok) {
            if (runId !== currentRunId) return;
            if (ok) {
              playNextChunk();
            } else {
              // Tier 3 fallback: Web Speech API
              speakNativeFallback(clean, rate, runId, options.onEnd);
            }
          }
        );
      }
      playNextChunk();
      return;
    }

    speakNativeFallback(clean, rate, runId, options.onEnd);
  }

  function speakNativeFallback(clean, rate, runId, onEnd) {
    if (typeof global !== 'undefined' && 'speechSynthesis' in global && 'SpeechSynthesisUtterance' in global) {
      const u = new global.SpeechSynthesisUtterance(clean);
      const voices = global.speechSynthesis.getVoices() || [];
      const vi = voices.find(function (v) { return v.lang && v.lang.toLowerCase().startsWith('vi'); });
      if (vi) u.voice = vi;
      u.lang = 'vi-VN';
      u.rate = Math.max(0.6, Math.min(2.0, rate));
      u.onend = function () { if (runId === currentRunId && onEnd) onEnd(); };
      u.onerror = function () { if (runId === currentRunId && onEnd) onEnd(); };
      try {
        global.speechSynthesis.speak(u);
        return;
      } catch (e) {}
    }
    if (onEnd) setTimeout(function () { if (runId === currentRunId) onEnd(); }, 2500);
  }

  function setVoice(voiceId) {
    if (voiceId) currentVoiceId = voiceId;
  }

  function getVoice() {
    return currentVoiceId;
  }

  /**
   * Trả về Blob âm thanh MP3 của câu thuyết minh để nhúng thẳng vào file video .webm!
   */
  async function getAudioBlobForExport(text, voiceId) {
    const clean = sanitizeForSpeech(text);
    if (!clean) return null;
    const entry = await fetchNeuralBlob(clean, voiceId || currentVoiceId);
    return entry ? entry.blob : null;
  }

  global.SpeechNarrator = {
    isSupported: function () { return true; },
    hasVietnameseVoice: function () { return true; },
    setVoice: setVoice,
    getVoice: getVoice,
    prefetch: prefetch,
    speak: speak,
    cancel: cancel,
    sanitizeForSpeech: sanitizeForSpeech,
    getAudioBlobForExport: getAudioBlobForExport
  };
})(typeof window !== 'undefined' ? window : globalThis);
