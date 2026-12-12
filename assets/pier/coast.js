(() => {
  const view = document.getElementById('view');
  const switches = document.querySelectorAll('[data-light]');
  for (const option of switches) {
    option.addEventListener('click', () => {
      view.src = '/assets/pier/' + option.dataset.light + '.webp';
      for (const item of switches) item.setAttribute('aria-pressed', String(item === option));
    });
  }

  const films = {
    pier: [
      ['Santa Monica Date Night', '圣莫尼卡约会之夜'],
      ['Walk through the arch in daylight and cross the pier as the carousel hall lights up at dusk.',
        '白天穿过拱门走向海面，黄昏时分，旋转木马大厅亮起了灯。']
    ],
    bellwater: [
      ['Bellwater · Visual study', '铃海水下乐园 · 视觉设计预览'],
      ['Glowing jellyfish and a whale glide past. The Pearl Carousel, dolphin cars and a map show the planned 703 m Finwake loop.',
        '发光的水母和鲸鱼游过。珍珠旋转木马、海豚车和路线图展示了全长约 703 米的过山车方案。']
    ],
    island: [
      ['Wonder Island · Easter egg', '奇遇岛 · 隐藏彩蛋'],
      ['Two friends land on the beach. In the rain, a forest trail leads to glowing flowers and a waterfall.',
        '两位朋友在海滩降落。沿着雨中的林间小路，找到发光的花朵和瀑布。']
    ],
    'hong-kong': [
      ['Hong Kong · Planet teaser', '香港星球 · 预告'],
      ['A walk through Mong Kok from day to night. Look for neon reflections on the pavement.',
        '从白天走到夜晚，看看旺角街头的霓虹倒影。']
    ]
  };
  const player = document.querySelector('dialog');
  const video = player.querySelector('video');
  for (const link of document.querySelectorAll('[data-film]')) {
    link.addEventListener('click', event => {
      if (!player.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const lang = window.LMV?.lang === 'zh' ? 1 : 0;
      const [title, caption] = films[link.dataset.film];
      document.getElementById('film-title').textContent = title[lang];
      document.getElementById('film-caption').textContent = caption[lang];
      video.src = link.href;
      video.poster = link.href.replace('.mp4', '.webp');
      player.showModal();
      video.play().catch(() => {}); // Native controls remain usable when playback is restricted.
    });
  }
  player.querySelector('button').addEventListener('click', () => player.close());
  player.addEventListener('click', event => {
    if (event.target === player) player.close();
  });
  player.addEventListener('close', () => {
    video.pause();
    video.removeAttribute('src');
    video.load();
  });
})();
