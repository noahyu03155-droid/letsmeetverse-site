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
      ['Walk past Fog Bell in daylight. At dusk, look through the arched windows to see the carousel horses inside.',
        '白天经过雾钟餐厅。黄昏时分，透过拱窗看看亮起灯的旋转木马。']
    ],
    bellwater: [
      ['Bellwater · Visual study', '铃海水下乐园 · 视觉设计预览'],
      ['Beyond the clock, bright fish swim across the ruined entrance. Look for the whale and Pearl Carousel, then trace the proposed 703 m Finwake coaster on the map.',
        '穿过钟楼下的入口废墟，发光的鱼群从眼前游过。找找鲸鱼和珍珠旋转木马，再沿着地图看看全长约 703 米的海豚过山车路线。']
    ],
    island: [
      ['Wonder Island · Easter egg', '奇遇岛 · 隐藏彩蛋'],
      ['Watch the raindrops make rings beneath a broken branch. Beyond the pool, broad leaves part to reveal trees fading into fog.',
        '断枝下的水面被雨点击出一圈圈涟漪。越过水洼，透过宽大的叶片，远处的树干渐渐隐入雾中。']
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
