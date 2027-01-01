// Log in, come in with a key, or set a new password. The same accounts as the game (server/pier-register.js).
(() => {
  const q = id => document.getElementById(id);
  const tabs = [q('tab-login'), q('tab-invite')], panes = { '#login': q('pane-login'), '#invite': q('pane-invite'), '#forgot': q('pane-forgot') };
  const status = q('account-status'), signout = q('account-signout'), text = window.LMV.account, sessionKey = 'lmv_site_session';
  let api = 'https://pier-production-64eccb21.up.railway.app';
  const local = new URLSearchParams(location.search).get('api') || '';
  if (['localhost', '127.0.0.1'].includes(location.hostname) && /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(local)) api = local;
  let session, message, busy = false;
  try { session = sessionStorage.getItem(sessionKey); } catch {}
  message = session ? 'signed' : '';

  function draw() {
    const at = panes[location.hash] ? location.hash : '#login';
    status.textContent = text[message] || '';
    signout.hidden = !session;
    for (const [hash, pane] of Object.entries(panes)) pane.hidden = !!session || hash !== at;
    for (const tab of tabs) {
      const selected = (tab.id === 'tab-invite') === (at === '#invite');
      tab.disabled = busy || !!session;
      tab.tabIndex = selected ? 0 : -1;
      tab.setAttribute('aria-selected', String(selected));
    }
  }
  tabs.forEach((tab, index) => {
    const select = to => { if (busy || session) return; history.replaceState(null, '', to.id === 'tab-invite' ? '#invite' : '#login'); message = ''; draw(); to.focus(); };
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', event => {
      const next = { ArrowRight: 1 - index, ArrowLeft: 1 - index, Home: 0, End: 1 }[event.key];
      if (next !== undefined) { event.preventDefault(); select(tabs[next]); }
    });
  });
  addEventListener('hashchange', () => { if (!busy && !session) { message = ''; draw(); document.querySelector('.panel div[id]:not([hidden]) input')?.focus(); } });
  signout.addEventListener('click', () => {
    session = null; message = '';
    try { sessionStorage.removeItem(sessionKey); } catch {}
    history.replaceState(null, '', '#login'); draw(); tabs[0].focus();
  });

  for (const form of document.querySelectorAll('[data-account]')) form.addEventListener('submit', async event => {
    event.preventDefault();
    if (busy || session || !window.LMV.valid(form)) return;
    const what = form.dataset.account, f = new FormData(form), name = String(f.get('name') ?? f.get('username')).trim(), password = f.get('password');
    const body = what === 'login' ? { username: name, password } : { name, password, code: f.get('code').trim(), ...(what === 'register' ? { adult: f.has('adult') } : {}) };
    const button = form.querySelector('[type=submit]');
    busy = true; button.disabled = true; message = 'busy'; draw();
    try {
      const response = await fetch(api + '/api/' + what, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
        cache: 'no-store', credentials: 'omit', redirect: 'error', referrerPolicy: 'no-referrer'
      });
      const result = await response.json();
      if (!response.ok || !result.token) message = response.status === 429 ? 'eawait' : Object.hasOwn(text, result.err) ? result.err : 'failed';
      else {
        session = result.token;
        try { sessionStorage.setItem(sessionKey, session); } catch {}
        form.reset(); message = { login: 'signed', register: 'created', reset: 'changed' }[what];
      }
    } catch { message = 'failed'; }
    busy = false; button.disabled = false; draw();
    if (session) signout.focus();
  });
  draw();
})();
