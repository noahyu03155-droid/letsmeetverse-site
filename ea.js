(() => {
  const form = document.getElementById('invite-form');
  const input = document.getElementById('ea-code');
  const submit = form.querySelector('button');
  const status = document.querySelector('[data-invite-status]');
  const reset = document.querySelector('[data-ea-reset]');
  let api = 'https://play.letsmeetverse.com';
  const local = new URLSearchParams(location.search).get('api') || '';
  if (['localhost','127.0.0.1'].includes(location.hostname) && /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(local)) api = local;
  const messages = {
    checking: ['Checking…','正在核验……'],
    verified: ['Invitation verified. Pre-register below for news of the new version.','邀请码已核验。可在下方预约新版通知。'],
    open: ['Pre-registration is open to everyone. You can also check an existing code here.','现在所有人都可以预约。也可以在这里核验已有的邀请码。'],
    expired: ['Your saved invitation expired or changed. Please enter your code again.','之前保存的邀请码已过期或已更换，请重新输入。'],
    invalid: ['That code was not recognised. Check it and try again.','未识别这个邀请码，请检查后重试。'],
    wait: ['Too many attempts. Please try again later.','尝试次数过多，请稍后再试。'],
    network: ['The invitation service could not be reached. Please try again.','暂时无法连接邀请服务，请重试。']
  };
  let state = '';
  function show(key) {
    state = key;
    status.textContent = messages[key]?.[window.LMV?.lang === 'zh' ? 1 : 0] || '';
    form.hidden = key === 'verified';
    reset.hidden = !form.hidden;
    submit.disabled = key === 'checking';
  }
  function store(value) {
    try {
      if (value) localStorage.setItem('lmv_ea', JSON.stringify({ token: value.token, exp: value.exp }));
      else localStorage.removeItem('lmv_ea');
    } catch {}
  }
  // Status checks can finish after the visitor submits a code. Only the latest operation owns the form.
  let attempt = 0;
  async function restore() {
    let saved;
    try { saved = JSON.parse(localStorage.getItem('lmv_ea')); } catch {}
    if (saved && !(saved.token && saved.exp > Date.now())) { store(null); show('expired'); return; }
    try {
      const path = saved ? '/api/ea/files?t=' + encodeURIComponent(saved.token) : '/api/ea/status';
      const res = await fetch(api + path, { cache: 'no-store', referrerPolicy: 'no-referrer' });
      const result = await res.json();
      if (attempt) return;
      if (saved && res.ok && result.ok) { store(saved); show('verified'); }
      else if (saved && res.status === 401) { store(null); show('expired'); }
      else if (!res.ok) show('network');
      else if (result.required === false) show('open');
    } catch { if (!attempt) show('network'); }
  }
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!input.value.trim()) { input.focus(); return; }
    attempt++;
    show('checking');
    try {
      const res = await fetch(api + '/api/ea/unlock', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({code:input.value.trim()}) });
      const result = await res.json();
      if (res.ok && result.ok) { store(result); input.value = ''; show('verified'); reset.focus(); }
      else { show(res.status === 429 ? 'wait' : res.status >= 500 ? 'network' : 'invalid'); input.focus(); }
    } catch { show('network'); }
  });
  reset.addEventListener('click', () => { attempt++; store(null); show(''); input.focus(); });
  document.addEventListener('lmv:lang', () => show(state));
  restore();
})();
