(() => {
  const tabs = [...document.querySelectorAll('.account [role="tab"]')];
  const panelFor = tab => document.getElementById(tab.getAttribute('aria-controls'));
  const status = document.getElementById('account-status');
  const signout = document.getElementById('account-signout');
  const sessionKey = 'lmv_site_session';
  const text = {
    busy: ['Please wait…','请稍候……'],
    signed: ['You’re signed in. Santa Monica Date Night is in development.','登录成功。《圣莫尼卡约会之夜》正在开发中。'],
    created: ['Account created. You’re signed in.','注册成功，你已登录。'],
    bad: ['Check your username or email and password.','请检查用户名、邮箱和密码。'],
    eacode: ['Check the invite code and try again.','请检查邀请码后重试。'],
    eawait: ['Too many attempts. Please try again later.','尝试次数过多，请稍后重试。'],
    taken: ['That username is already in use.','该用户名已被使用。'],
    emailtaken: ['That email is already in use. Use the Log in tab.','该邮箱已被使用，请切换到登录。'],
    nametaken: ['That display name is already in use.','该显示名称已被使用。'],
    username:['Use 3–16 letters, numbers or underscores for your username.','用户名请使用 3 至 16 个英文字母、数字或下划线。'],
    name:['Enter a display name of up to 12 characters.','请输入最多 12 个字符的显示名称。'],
    password:['Use a password of 6–64 characters.','密码长度为 6 至 64 个字符。'],
    failed: ['The account service is unavailable. Please try again later.','暂时无法连接账号服务，请稍后重试。']
  };
  let session;
  try { session = sessionStorage.getItem(sessionKey); } catch {}
  let message = session ? 'signed' : '';
  let busy = false;
  function draw() {
    status.textContent = text[message]?.[window.LMV?.lang === 'zh' ? 1 : 0] || '';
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
      if (busy || session || !form.reportValidity()) return;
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
