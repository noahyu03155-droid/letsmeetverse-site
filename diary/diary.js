// Home and diary both use the first entry in entries.json. The archive is text only.
(() => {
  const news = document.getElementById('news');
  const current = document.getElementById('entries');
  const archive = document.getElementById('archive');
  const topic = document.getElementById('topic');
  const topics = {
    all: ['All', '全部'], buildings: ['Buildings', '建筑'], interactions: ['Interactions', '互动'],
    characters: ['Characters', '角色'], audio: ['Audio', '声音'], ui: ['Interface', '界面'],
    world: ['World', '世界'], systems: ['Systems', '系统']
  };
  const lang = () => window.LMV?.lang === 'zh' ? 'zh' : 'en';
  const translate = text => text[lang()] ?? text.en;
  const el = (tag, copy) => {
    const node = document.createElement(tag);
    node.textContent = copy;
    return node;
  };
  const date = iso => {
    const node = el('time', new Date(iso + 'T00:00:00Z').toLocaleDateString(lang(), {
      timeZone: 'UTC', day: 'numeric', month: 'long', year: 'numeric'
    }));
    node.dateTime = iso;
    return node;
  };
  let entries, older;
  async function read(file) {
    const response = await fetch('/diary/' + file, { cache: 'no-cache' });
    if (!response.ok) throw Error('Diary unavailable');
    const list = await response.json();
    if (!Array.isArray(list) || !list.length) throw Error('Diary empty');
    return list;
  }
  function article(entry, historical = false) {
    const post = document.createElement('article');
    post.append(date(entry.date), el('h2', translate(entry.title)));
    for (const paragraph of translate(entry.body)) post.append(el('p', paragraph));
    if (!historical && entry.film && /^[a-z0-9-]+$/.test(entry.film)) {
      const film = document.createElement('video');
      film.controls = film.playsInline = true;
      film.preload = 'none';
      film.setAttribute('aria-label', translate(entry.title));
      film.poster = '/assets/pier/' + entry.film + '.webp';
      film.src = '/assets/pier/' + entry.film + '.mp4';
      post.append(film);
    }
    return post;
  }
  function render() {
    if (!entries) return;
    if (news) {
      const latest = entries[0];
      news.replaceChildren(date(latest.date), el('h3', translate(latest.title)), el('p', translate(latest.body)[0]));
    } else {
      current.replaceChildren(...entries.map(entry => article(entry)));
    }
  }
  function renderArchive() {
    const value = topic.value || new URLSearchParams(location.search).get('tag') || 'all';
    topic.replaceChildren(...Object.entries(topics).map(([key, label]) => new Option(label[lang() === 'zh' ? 1 : 0], key)));
    topic.value = Object.hasOwn(topics, value) ? value : 'all';
    if (!older) return;
    const filtered = older.filter(entry => topic.value === 'all' || entry.tags.includes(topic.value));
    document.getElementById('older').replaceChildren(...filtered.map(entry => article(entry, true)));
  }
  function failed(target) {
    if (target) target.replaceChildren(el('p', lang() === 'zh' ? '暂时无法加载日志，请刷新后重试。' : 'Please refresh to try loading the diary again.'));
  }
  read('entries.json').then(list => { entries = list; render(); }).catch(() => failed(current));
  document.addEventListener('lmv:lang', render);
  if (!archive) return;
  renderArchive();
  archive.addEventListener('toggle', () => {
    if (archive.open && !older) read('archive.json').then(list => {
      older = list;
      renderArchive();
    }).catch(() => failed(document.getElementById('older')));
  });
  if (topic.value !== 'all') archive.open = true;
  topic.addEventListener('change', () => {
    const url = new URL(location.href);
    if (topic.value === 'all') url.searchParams.delete('tag');
    else url.searchParams.set('tag', topic.value);
    history.replaceState(null, '', url);
    renderArchive();
  });
  document.addEventListener('lmv:lang', renderArchive);
})();
