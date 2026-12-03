// Set the official Google Play URL here after the public release. Leave empty during testing.
const GOOGLE_PLAY_URL = '';
// App preview variants. To add the English video, set en.src/en.poster below.
// Japanese is the explicit fallback until the English version is available.
(() => {
  const video = document.getElementById('kotobagari-video');
  if (!video) return;
  const variants = {
    ja: { src: '/assets/videos/kotobagari-ja.mp4', poster: '/assets/videos/kotobagari-ja-poster.jpg' },
    en: { src: '', poster: '' }
  };
  const language = document.documentElement.lang === 'en' ? 'en' : 'ja';
  const selectedLanguage = variants[language].src ? language : 'ja';
  const selected = variants[selectedLanguage];
  const source = video.querySelector('source');
  if (source.getAttribute('src') !== selected.src) {
    source.setAttribute('src', selected.src);
    video.poster = selected.poster || variants.ja.poster;
    document.querySelector('.app-video-file').href = selected.src;
    video.querySelector('a').href = selected.src;
    video.load(); // preload="none" remains in force; this never starts playback.
  }
  const badge = document.getElementById('app-video-language');
  if (selectedLanguage === 'en') {
    badge.textContent = language === 'en' ? 'English version · No audio' : '英語版・音声なし';
  }
})();
// Both languages are pre-rendered at stable, crawlable URLs.
// Keep the current section when switching language; ordinary links also work without JS.
document.querySelectorAll('.language-link').forEach(link => {
  link.addEventListener('click', () => {
    link.href = (link.dataset.lang === 'en' ? '/en/' : '/') + window.location.hash;
  });
});
if (GOOGLE_PLAY_URL.startsWith('https://play.google.com/store/apps/details?')) {
  const link = document.getElementById('play-store');
  link.href = GOOGLE_PLAY_URL;
  link.hidden = false;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
}

// Load the official X widget only when the lower-page news section is nearby.
(() => {
  const timeline = document.getElementById('x-timeline');
  if (!timeline) return;
  const host = timeline.querySelector('.x-feed-host');
  const status = timeline.querySelector('.x-feed-status');
  const lang = document.documentElement.lang === 'en' ? 'en' : 'ja';
  const messages = {
    ja: { loading: 'Xのタイムラインを読み込んでいます。', unavailable: 'タイムラインを表示できない場合は、下のリンクからXをご覧ください。' },
    en: { loading: 'Loading the X timeline.', unavailable: 'If the timeline is unavailable, use the link below to view our updates on X.' }
  };
  let started = false;
  function unavailable() {
    if (timeline.dataset.state === 'ready') return;
    timeline.dataset.state = 'unavailable';
    timeline.setAttribute('aria-busy', 'false');
    status.textContent = messages[lang].unavailable;
    status.hidden = false;
  }
  function loadTimeline() {
    if (started) return;
    started = true;
    timeline.dataset.state = 'loading';
    timeline.setAttribute('aria-busy', 'true');
    status.textContent = messages[lang].loading;
    const timeout = window.setTimeout(unavailable, 15000);
    function render() {
      // Render independently: a failed timeline must never hide the follow button.
      const follow = document.querySelector('.x-follow');
      if (follow && window.twttr && window.twttr.widgets) {
        window.twttr.widgets.createFollowButton('JippiLabp4s9', follow.querySelector('.x-follow-host'), {
          lang, size: 'large', showCount: false, dnt: true
        }).then(frame => {
          if (frame) {
            frame.title = lang === 'ja' ? 'Xでじっぴラボをフォロー' : 'Follow Jippi Lab on X';
            follow.querySelector('.x-follow-fallback').hidden = true;
          }
        }).catch(() => { /* The ordinary follow link stays visible on failure. */ });
      }
      if (!window.twttr || !window.twttr.widgets) {
        window.clearTimeout(timeout);
        unavailable();
        return;
      }
      window.twttr.widgets.createTimeline(
        { sourceType: 'profile', screenName: 'JippiLabp4s9' },
        host,
        { height: 500, lang, theme: 'light', dnt: true }
      ).then(frame => {
        window.clearTimeout(timeout);
        if (!frame) { unavailable(); return; }
        frame.title = lang === 'ja' ? 'じっぴラボのXタイムライン' : 'Jippi Lab X timeline';
        frame.loading = 'lazy';
        timeline.dataset.state = 'ready';
        timeline.setAttribute('aria-busy', 'false');
        status.hidden = true;
      }).catch(() => { window.clearTimeout(timeout); unavailable(); });
    }
    if (window.twttr && window.twttr.widgets) { render(); return; }
    const script = document.createElement('script');
    script.src = 'https://platform.twitter.com/widgets.js';
    script.async = true;
    script.id = 'jippi-x-widgets';
    script.onload = render;
    script.onerror = () => { window.clearTimeout(timeout); unavailable(); };
    document.head.appendChild(script);
  }
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        observer.disconnect();
        loadTimeline();
      }
    }, { rootMargin: '300px 0px' });
    observer.observe(timeline);
  } else {
    // In older browsers, defer the external request until the page has loaded.
    if (document.readyState === 'complete') loadTimeline();
    else window.addEventListener('load', loadTimeline, { once: true });
  }
})();
