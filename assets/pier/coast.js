(() => {
  const q = selector => document.querySelector(selector);
  const data = JSON.parse(q('#words').textContent);
  window.LMV = data;
  data.valid = form => {
    for (const el of form.elements) {
      if (!el.willValidate || el.validity.valid) continue;
      let key = el.validity.valueMissing ? (el.type==='checkbox'?'checkbox':'missing') :
        el.type==='email' ? 'email' : el.name;
      const status = q('#account-status');
      status.textContent=data.validity[key] || data.validity.missing;
      el.setAttribute('aria-invalid','true');
      el.setAttribute('aria-describedby','account-status');
      el.addEventListener('input',()=>{el.removeAttribute('aria-invalid');status.textContent=''}, {once:true});
      el.focus();
      return false;
    }
    return true;
  };
  const menus=[q('#language'),q('#menu')];
  document.addEventListener('click',e=>{
    for(const menu of menus) if (!menu.contains(e.target) || e.target.closest('a')) menu.open=false;
    const link=e.target.closest('[data-lang]');
    if(link) {
      try {localStorage.setItem('lmv_lang',link.dataset.lang)} catch {}
      link.hash=location.hash;
      const topic=new URLSearchParams(location.search).get('tag');
      if(topic)link.search=new URLSearchParams({tag:topic});
    }
  });
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape') for (const m of menus) if(m.open) {m.open=false;m.querySelector('summary').focus()}
  });
  const player=q('dialog');
  if (!player) return;
  const hero=q('#view'), title=q('#film-title'), video=player.querySelector('video');
  let which=0;
  for(const step of document.querySelectorAll('[data-step]'))step.addEventListener('click',async()=>{
    const list=data.slides;
    which=(which+Number(step.dataset.step)+list.length)%list.length;
    const index=which, [file,label,alt]=list[index];
    const image=new Image();
    image.src='/assets/pier/'+file+'.webp';
    try{await image.decode()}catch{return}
    if (which!==index) return;
    hero.src=image.src;
    hero.alt=alt;
    q('.where span').textContent=label;
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches)hero.animate([{opacity:.45},{opacity:1}],{duration:380});
  });
  const choices=[...player.querySelectorAll('[data-cut]')];
  const show=(film)=>{
    const selected=choices.find(b=>b.dataset.cut===film);
    const place=selected.dataset.place;
    title.textContent=place+(place===selected.textContent?'':' · '+selected.textContent);
    q('#film-caption').textContent=selected.dataset.description;
    const related=choices.filter(b=>b.dataset.place===place);
    q('#cuts').hidden=related.length===1;
    for(const b of choices){
      b.hidden=!related.includes(b);
      b.setAttribute('aria-pressed',String(selected===b));
    }
    q('#plan').hidden=film!=='bellwater';
    video.poster='/assets/pier/'+film+'.webp';
    video.src='/assets/pier/'+film+'.mp4';
    video.setAttribute('aria-label',title.textContent);
    if(!player.open)player.showModal();
    video.play().catch(()=>{});
  };
  for(const a of document.querySelectorAll('[data-film],[data-more]'))a.addEventListener('click',e=>{
    if (!player.showModal || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const key=a.dataset.film||a.dataset.more;
    if(!choices.some(b=>b.dataset.cut===key))return;
    e.preventDefault(); show(key);
  });
  for(const b of choices) b.addEventListener('click',()=>show(b.dataset.cut));
  q('.player-head button').addEventListener('click',()=>player.close());
  player.addEventListener('click',e=>{if(e.target===player)player.close()});
  player.addEventListener('close',()=>{video.pause();video.removeAttribute('src');video.load()});
})();
