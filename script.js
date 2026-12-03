// Set the official Google Play URL here after the public release. Leave empty during testing.
const GOOGLE_PLAY_URL = '';
const buttons = document.querySelectorAll('[data-lang]');
function setLanguage(language) {
  const lang = language === 'en' ? 'en' : 'ja';
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-ja][data-en]').forEach(element => {
    element.textContent = element.dataset[lang].replace(/\\n/g, '\n');
  });
  buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.lang === lang)));
  document.title = lang === 'ja' ? 'Jippi Lab. | じっぴラボ公式サイト' : 'Jippi Lab. | Official Website';
  document.querySelector('meta[name="description"]').content = lang === 'ja' ? 'Jippi Lab（じっぴラボ）公式サイト。アプリ、ゲーム、アパレル、オリジナルキャラクターをご紹介します。' : 'The official Jippi Lab website. Explore our apps, games, apparel and original characters.';
  try { localStorage.setItem('jippi-language', lang); } catch {}
}
buttons.forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.lang)));
try { setLanguage(localStorage.getItem('jippi-language') || 'ja'); } catch { setLanguage('ja'); }
if (GOOGLE_PLAY_URL.startsWith('https://play.google.com/store/apps/details?')) {
  const link = document.getElementById('play-store');
  link.href = GOOGLE_PLAY_URL;
  link.hidden = false;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
}
