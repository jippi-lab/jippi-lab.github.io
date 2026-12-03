// Set the official Google Play URL here after the public release. Leave empty during testing.
const GOOGLE_PLAY_URL = '';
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
