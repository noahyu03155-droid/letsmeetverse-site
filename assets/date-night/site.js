(() => {
  const query = new URLSearchParams(location.search).get('lang');
  let stored;
  try { stored = localStorage.getItem('lmv_lang'); } catch {}
  const supported = value => ['en', 'zh'].includes(value);
  const preferred = navigator.languages?.some(lang => /^zh/i.test(lang)) ? 'zh' : 'en';
  const buttons = document.querySelectorAll('[data-lang]');
  const translations = [...document.querySelectorAll('[data-zh]')].map(node => [node, node.textContent]);
  function apply(lang) {
    for (const [node, english] of translations) node.textContent = lang === 'zh' ? node.dataset.zh : english;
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
  const menu = document.querySelector('details.home-menu');
  if (menu) {
    const compact = matchMedia('(max-width: 820px)');
    const register = menu.parentElement.querySelector('.home-register');
    const toggle = menu.querySelector('summary');
    function arrangeNavigation() {
      // Keep keyboard order the same as the visible row at each width.
      if (compact.matches) register.after(menu);
      else register.before(menu);
      menu.open = !compact.matches;
    }
    arrangeNavigation();
    compact.addEventListener('change', arrangeNavigation);
    document.addEventListener('click', event => {
      if (compact.matches && menu.open && (!menu.contains(event.target) || event.target.closest('a'))) menu.open = false;
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && compact.matches && menu.open) {
        menu.open = false;
        toggle.focus();
      }
    });
    menu.addEventListener('focusout', event => {
      if (compact.matches && event.relatedTarget && !menu.contains(event.relatedTarget)) menu.open = false;
    });
  }
  const oldSections = { '#ingame-title':'gallery', '#neighborhoods':'gallery', '#ways':'gallery', '#download':'signup', '#early-access':'signup' };
  if (location.pathname === '/' && oldSections[location.hash]) document.getElementById(oldSections[location.hash])?.scrollIntoView();
})();
