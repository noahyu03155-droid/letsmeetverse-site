(() => {
  const tabs = [...document.querySelectorAll('.account [role="tab"]')];
  const panelFor = tab => document.getElementById(tab.getAttribute('aria-controls'));
  const status = document.getElementById('account-status');
  const signout = document.getElementById('account-signout');
  const sessionKey = 'lmv_site_session';
  const text = window.LMV.account;
  let session;
  try { session = sessionStorage.getItem(sessionKey); } catch {}
  let message = session ? 'signed' : '';
  let busy = false;
  function draw() {
    status.textContent = text[message] || '';
    signout.hidden = !session;
    for (const tab of tabs) {
      tab.disabled = busy || !!session;
      const selected = tab.id === (location.hash === '#invite' ? 'tab-invite' : 'tab-login');
      tab.tabIndex = selected ? 0 : -1;
      tab.setAttribute('aria-selected',String(selected));
      panelFor(tab).hidden = !!session || !selected;
    }
  }
  function select(tab) {
    if (busy || session) return;
    history.replaceState(null,'',tab.id === 'tab-invite' ? '#invite' : '#login');
    message = ''; draw(); tab.focus();
  }
  tabs.forEach((tab,index) => {
    tab.addEventListener('click',() => select(tab));
    tab.addEventListener('keydown',event => {
      const next = ({ ArrowRight:(index+1)%tabs.length, ArrowLeft:(index+tabs.length-1)%tabs.length, Home:0, End:tabs.length-1 })[event.key];
      if (next === undefined) return;
      event.preventDefault(); select(tabs[next]);
    });
  });
  addEventListener('hashchange',draw);
  document.addEventListener('lmv:lang',draw);
  signout.addEventListener('click',() => {
    session = null; message = '';
    try { sessionStorage.removeItem(sessionKey); } catch {}
    draw(); tabs.find(tab => tab.tabIndex === 0).focus();
  });
  let api = 'https://play.letsmeetverse.com';
  const local = new URLSearchParams(location.search).get('api') || '';
  if (['localhost','127.0.0.1'].includes(location.hostname) && /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(local)) api = local;
  for (const form of document.querySelectorAll('[data-account]')) {
    form.addEventListener('submit',async event => {
      event.preventDefault();
      if (busy || session || !window.LMV.valid(form)) return;
      const fields = new FormData(form);
      const register = form.dataset.account === 'invite';
      const details = document.getElementById('account-details');
      if (register && details.disabled) {
        details.hidden = false;
        details.disabled = false;
        details.querySelector('input').focus();
        return;
      }
      const body = {username:fields.get('username').trim(),password:fields.get('password')};
      if (register) {
        body.email = fields.get('email').trim();
        body.code = fields.get('code').trim();
        body.name = fields.get('name').trim();
        // These four indices are required by the Unity account protocol. Dating opt-in is separate.
        body.look = { skin:1, hair:0, hairColor:4, body:0 };
      }
      const button = form.querySelector('button[type=submit]');
      busy = true; button.disabled = true; message = 'busy'; draw();
      try {
        const response = await fetch(api + (register ? '/api/register' : '/api/login'), {
          method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),
          cache:'no-store',credentials:'omit',redirect:'error',referrerPolicy:'no-referrer'
        });
        const result = await response.json();
        if (!response.ok || !result.token) {
          message = response.status === 429 ? 'eawait' : Object.hasOwn(text,result.err) ? result.err : 'failed';
        } else {
          session = result.token;
          try { sessionStorage.setItem(sessionKey,session); } catch {}
          form.reset(); details.disabled = details.hidden = true; message = register ? 'created' : 'signed';
        }
      } catch { message = 'failed'; }
      finally { busy = false; button.disabled = false; draw(); if (session) signout.focus(); }
    });
  }
  draw();
})();
