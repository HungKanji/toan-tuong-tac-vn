/**
 * MP4LectureDrawer — Khung Phát Video Bài Giảng MP4 Thực Chiến (Có Giọng Thầy Nam Minh Giải Thích Từng Bước)
 * Phong cách trực quan giống hệt trình xem video 3D kèm danh sách Mốc Thời Gian Từng Bước bấm để tua ngay!
 */
(function (global) {
  'use strict';

  const React = global.React;
  const h = React.createElement;
  const useState = React.useState;
  const useRef = React.useRef;
  const useEffect = React.useEffect;

  function MP4LectureDrawer(props) {
    const isOpen = Boolean(props.isOpen);
    const activeCourseId = props.activeCourseId || 'prereq';
    const onClose = props.onClose;
    const onNavigateToFormula = props.onNavigateToFormula;

    const lectures = global.MP4_SHOWCASE_LECTURES || [];
    const [selectedIdx, setSelectedIdx] = useState(0);
    const [currentTime, setCurrentTime] = useState(0);
    const videoRef = useRef(null);

    // Sync selected episode when switching course
    useEffect(function () {
      if (!lectures.length) return;
      const found = lectures.findIndex(function (ep) { return ep.courseId === activeCourseId; });
      if (found >= 0) setSelectedIdx(found);
    }, [activeCourseId, lectures.length]);

    if (!isOpen || !lectures.length) return null;

    const ep = lectures[selectedIdx] || lectures[0];
    const chapters = ep.chapters || [];

    // Find active chapter index by currentTime
    let activeChIdx = 0;
    for (let i = 0; i < chapters.length; i++) {
      if (currentTime + 0.15 >= chapters[i][0]) {
        activeChIdx = i;
      }
    }

    function seekTo(sec) {
      const vid = videoRef.current;
      if (!vid) return;
      vid.currentTime = sec;
      vid.play().catch(function () {});
    }

    function pickEpisode(idx) {
      setSelectedIdx(idx);
      setCurrentTime(0);
      setTimeout(function () {
        if (videoRef.current) {
          videoRef.current.currentTime = 0;
          videoRef.current.play().catch(function () {});
        }
      }, 60);
    }

    return h('div', { className: 'mp4-drawer-shell no-print' },
      // Episode Selector Tabs
      h('div', { className: 'mp4-drawer-topbar' },
        h('div', { className: 'mp4-ep-tabs' },
          lectures.map(function (item, idx) {
            return h('button', {
              key: item.courseId || idx,
              type: 'button',
              className: 'mp4-ep-tab' + (idx === selectedIdx ? ' active' : ''),
              onClick: function () { pickEpisode(idx); }
            },
              h('span', { className: 'mp4-ep-badge' }, item.badge),
              h('span', { className: 'mp4-ep-dur' }, ' (' + item.durationLabel + ')')
            );
          })
        ),
        h('div', { className: 'mp4-topbar-right' },
          ep.formulaId && h('button', {
            type: 'button',
            className: 'btn-secondary-sm',
            onClick: function () {
              if (onNavigateToFormula) onNavigateToFormula(ep.formulaId);
            }
          }, '📖 Mở bài học tương ứng'),
          h('button', {
            type: 'button',
            className: 'icon-close-btn',
            onClick: onClose
          }, '✕ Thu gọn')
        )
      ),

      // 2-Column Video + Step Chapters Grid
      h('div', { className: 'mp4-drawer-grid' },
        h('div', { className: 'mp4-video-col' },
          h('video', {
            ref: videoRef,
            key: ep.src,
            src: ep.src,
            poster: ep.poster || undefined,
            controls: true,
            playsInline: true,
            preload: 'auto',
            className: 'mp4-html5-video',
            onTimeUpdate: function (e) {
              setCurrentTime(e.currentTarget.currentTime || 0);
            }
          })
        ),

        h('div', { className: 'mp4-chapters-col' },
          h('div', { className: 'mp4-ch-heading' },
            '🎙️ ' + ep.title + ' (' + ep.durationLabel + ')'
          ),
          h('div', { className: 'mp4-ch-hint' },
            'Video MP4 có sẵn giọng Thầy Nam Minh giải thích từng bước — bấm vào bước bất kỳ bên dưới để tua thẳng tới bước đó:'
          ),
          h('div', { className: 'mp4-chapters-list' },
            chapters.map(function (ch, cIdx) {
              const sec = ch[0];
              const label = ch[1];
              return h('button', {
                key: cIdx,
                type: 'button',
                className: 'mp4-chapter-btn' + (cIdx === activeChIdx ? ' active' : ''),
                onClick: function () { seekTo(sec); }
              },
                h('span', { className: 'mp4-play-dot' }, cIdx === activeChIdx ? '🔊' : '▶'),
                h(global.MathRenderer.MixedText, { text: label })
              );
            })
          )
        )
      )
    );
  }

  global.MP4LectureDrawer = MP4LectureDrawer;
})(typeof window !== 'undefined' ? window : globalThis);
