// English-page enhancement. The timed text always comes from the WebVTT track.
// Without JS, the native <track default> still provides English subtitles.
(() => {
  const section = document.querySelector('[data-english-captions]');
  if (!section) return;
  const video = section.querySelector('video');
  const element = video.querySelector('track[srclang="en"]');
  const band = section.querySelector('.app-video-captions');
  const text = band.querySelector('p');
  const toggle = section.querySelector('.app-video-caption-toggle');
  const track = element.track;
  let enabled = true;
  let nativeFullscreen = false;
  let lastText = '';
  band.hidden = false;
  toggle.hidden = false;

  function render() {
    const cues = Array.from(track.activeCues || []);
    if (cues.length) lastText = cues.map(cue => cue.text).join('\n');
    if (!enabled) text.textContent = 'English captions are off.';
    else if (cues.length) text.textContent = lastText;
    else if (video.ended && lastText) text.textContent = lastText;
    else text.textContent = video.currentTime === 0
      ? 'English captions appear here during playback.' : '';
  }
  function applyMode() {
    // Hidden tracks still load WebVTT and dispatch cuechange, but do not cover UI.
    const mode = enabled && nativeFullscreen ? 'showing' : 'hidden';
    if (track.mode !== mode) track.mode = mode;
    band.hidden = nativeFullscreen;
    toggle.setAttribute('aria-pressed', String(enabled));
    toggle.textContent = `English captions: ${enabled ? 'On' : 'Off'}`;
    render();
  }
  toggle.addEventListener('click', () => { enabled = !enabled; applyMode(); });
  track.addEventListener('cuechange', render);
  element.addEventListener('load', render);
  element.addEventListener('error', () => {
    text.textContent = 'Captions could not load. Use the English transcript below.';
  });
  ['loadedmetadata','timeupdate','seeked','ended','emptied'].forEach(event => video.addEventListener(event, render));
  document.addEventListener('fullscreenchange', () => {
    nativeFullscreen = document.fullscreenElement === video;
    applyMode();
  });
  video.addEventListener('webkitbeginfullscreen', () => { nativeFullscreen = true; applyMode(); });
  video.addEventListener('webkitendfullscreen', () => { nativeFullscreen = false; applyMode(); });
  video.textTracks.addEventListener('change', () => {
    if (nativeFullscreen) {
      enabled = track.mode === 'showing';
      toggle.setAttribute('aria-pressed', String(enabled));
      toggle.textContent = `English captions: ${enabled ? 'On' : 'Off'}`;
    } else if (track.mode === 'showing') {
      enabled = true;
      applyMode();
    }
  });
  applyMode();
})();
