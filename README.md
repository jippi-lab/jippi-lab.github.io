# jippi-lab.github.io
Jippi Lab Official Website

## App introduction video

The app card includes a responsive HTML5 player in both `/` and `/en/`.
`preload="none"`, a small JPEG poster and an explicit 16:9 size keep the MP4
out of initial page loading and prevent video-related layout shifts.
Playback requires user action; there is no autoplay.

The Japanese video is at `assets/videos/kotobagari-ja.mp4` (33 seconds).
For a future English version, add its MP4 and poster, then fill `variants.en`
in `script.js`. The English page will use it automatically; until then it
clearly identifies the Japanese fallback. Keep the static HTML source,
poster, language badge and description in `en/index.html` in sync for
visitors with JavaScript disabled. No SEO metadata needs to be regenerated.
