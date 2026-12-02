(() => {
  const query = new URLSearchParams(location.search).get('lang');
  let stored;
  try { stored = localStorage.getItem('lmv_lang'); } catch {}
  const supported = value => ['en', 'zh'].includes(value);
  const preferred = navigator.languages?.some(lang => /^zh/i.test(lang)) ? 'zh' : 'en';
  const buttons = document.querySelectorAll('[data-lang]');
  function apply(lang) {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    window.LMV = { lang };
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.lang === lang));
    document.dispatchEvent(new CustomEvent('lmv:lang', { detail: lang }));
  }
  apply(supported(query) ? query : supported(stored) ? stored : preferred);
  for (const button of buttons) button.addEventListener('click', () => {
    const lang = button.dataset.lang;
    try { localStorage.setItem('lmv_lang', lang); } catch {}
    apply(lang);
  });
  const oldSections = { '#ingame-title':'gallery', '#neighborhoods':'gallery', '#ways':'gallery', '#download':'signup', '#early-access':'signup' };
  if (location.pathname === '/' && oldSections[location.hash]) document.getElementById(oldSections[location.hash])?.scrollIntoView();
})();
