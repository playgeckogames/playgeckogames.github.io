/* GeckoGames: shared by every page. Builds the top bar, side bar and game tiles, and starts games.
   Icons: Lucide (ISC license). */
(function () {
  'use strict';
  const D = document;
  const ICON = {
    "home": "<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\" /><path d=\"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" />",
    "new": "<path d=\"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z\" /><path d=\"M20 2v4\" /><path d=\"M22 4h-4\" /><circle cx=\"4\" cy=\"20\" r=\"2\" />",
    "popular": "<path d=\"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4\" />",
    "2-player": "<path d=\"M14 22v-1a3 3 0 0 0-3-3H5a3 3 0 0 0-3 3v1\" /><path d=\"M22 16v-1a3 3 0 0 0-3-3h-4\" /><circle cx=\"16\" cy=\"5\" r=\"3\" /><circle cx=\"8\" cy=\"11\" r=\"3\" />",
    "all": "<rect width=\"7\" height=\"7\" x=\"3\" y=\"3\" rx=\"1\" /><rect width=\"7\" height=\"7\" x=\"14\" y=\"3\" rx=\"1\" /><rect width=\"7\" height=\"7\" x=\"14\" y=\"14\" rx=\"1\" /><rect width=\"7\" height=\"7\" x=\"3\" y=\"14\" rx=\"1\" />",
    "action": "<path d=\"m13 19 6-6\" /><path d=\"M14.5 17.5 3.586 6.586A2 2 0 0 1 3 5.172V3h2.172a2 2 0 0 1 1.414.586L17.5 14.5\" /><path d=\"m14.828 6.172 2.586-2.586A2 2 0 0 1 18.828 3H21v2.172a2 2 0 0 1-.586 1.414l-2.586 2.586\" /><path d=\"m16 16 4 4\" /><path d=\"m19 21 2-2\" /><path d=\"m5 14 4 4\" /><path d=\"m5 21-2-2\" /><path d=\"M7.5 16.5 4 20\" />",
    "arcade": "<rect width=\"18\" height=\"6\" x=\"3\" y=\"15\" rx=\"2\" /><path d=\"M6 15v-2\" /><path d=\"M12 15V9\" /><circle cx=\"12\" cy=\"6\" r=\"3\" />",
    "cooking": "<path d=\"M10 11v5\" /><path d=\"M14 11v5\" /><path d=\"M6 12.65c0-.457-.316-.844-.727-1.041A4 4 0 0 1 7.52 4.034a1.53 1.53 0 0 0 1.367-.547 4 4 0 0 1 6.225 0 1.53 1.53 0 0 0 1.367.547 4 4 0 0 1 2.248 7.575c-.411.197-.727.584-.727 1.04V19a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z\" /><path d=\"M6 16h12\" />",
    "horror": "<path d=\"M15 10v1\" /><path d=\"M7.528 20.472a1.6 1.6 0 0 1 2.277 0l1.057 1.056a1.6 1.6 0 0 0 2.276 0l1.057-1.056a1.6 1.6 0 0 1 2.277 0l1.114 1.114a1.4 1.4 0 0 0 2.414-1V10a8 8 0 0 0-16 0v10.586a1.4 1.4 0 0 0 2.414 1z\" /><path d=\"M9 10v1\" />",
    "idle": "<path d=\"M5 22h14\" /><path d=\"M5 2h14\" /><path d=\"M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22\" /><path d=\"M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2\" />",
    "platformer": "<path d=\"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0\" /><path d=\"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0\" /><path d=\"M16 17h4\" /><path d=\"M4 13h4\" />",
    "puzzle": "<path d=\"M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z\" />",
    "racing": "<path d=\"M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528\" />",
    "sports": "<path d=\"M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2\" /><path d=\"M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2\" /><path d=\"M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3\" /><path d=\"M4 22h16\" /><path d=\"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z\" /><path d=\"M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3\" />",
    "other": "<path d=\"M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z\" /><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\" /><circle cx=\"17.5\" cy=\"17.5\" r=\"3.5\" />",
    "random": "<path d=\"m18 14 4 4-4 4\" /><path d=\"m18 2 4 4-4 4\" /><path d=\"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22\" /><path d=\"M2 6h1.972a4 4 0 0 1 3.6 2.2\" /><path d=\"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45\" />",
    "heart": "<path d=\"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5\" />",
    "full": "<path d=\"M8 3H5a2 2 0 0 0-2 2v3\" /><path d=\"M21 8V5a2 2 0 0 0-2-2h-3\" /><path d=\"M3 16v3a2 2 0 0 0 2 2h3\" /><path d=\"M16 21h3a2 2 0 0 0 2-2v-3\" />",
    "search": "<path d=\"m21 21-4.34-4.34\" /><circle cx=\"11\" cy=\"11\" r=\"8\" />",
    "menu": "<path d=\"M4 5h16\" /><path d=\"M4 12h16\" /><path d=\"M4 19h16\" />",
    "left": "<path d=\"m15 18-6-6 6-6\" />",
    "right": "<path d=\"m9 18 6-6-6-6\" />",
    "play": "<path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\" />"
};
  const icon = n => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${ICON[n] || ICON.other}</svg>`;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const slug = c => c.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const src = i => /^(https?:)?\/\/|^\//.test(i) ? i : '/' + i;
  const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const name = g => g.title.split(' | ')[0];
  const url = g => '/games/' + esc(g.slug || g.id) + '/';

  /* ---------- game list ---------- */
  const config = window.GECKO ? Promise.resolve() : new Promise(done => {
    const s = D.createElement('script'); s.src = '/config.js'; s.onload = s.onerror = done; D.head.append(s);
  });
  const ready = Promise.all([fetch('/games.json', { cache: 'no-cache' }).then(r => r.json()), config]).then(([all]) => {
    const two = (window.GECKO || {}).twoPlayer || [];
    const shown = all.filter(g => !g.hidden);
    return shown.map((g, i) => {
      g.new = i >= shown.length - 12;   // New = the 12 games added last (new games go at the end of games.json)
      g.tags = Array.isArray(g.tags) ? g.tags.slice() : [];
      const isTwo = g.category === '2 Player' || two.includes(g.id);
      if (g.category === '2 Player') g.category = 'Action';
      if (isTwo && !g.tags.includes('2 Player')) g.tags.push('2 Player');
      return g;
    });
  }).then(async games => {
    // Popular = the 12 games with the most players, best first, from popular.json (made from Google Analytics).
    // Games marked "popular" in games.json are only used if that list is missing or short.
    // Game of the day = the game with the most players yesterday, also from popular.json.
    const data = await fetch('/popular.json', { cache: 'no-cache' }).then(r => r.json()).catch(() => ({}));
    const ranked = (data.games || []).map(id => games.find(g => g.id === id)).filter(Boolean);
    window.Gecko.popular = [...new Set([...ranked, ...games.filter(g => g.popular)])].slice(0, 12);
    window.Gecko.ofTheDay = games.find(g => g.id === data.day) || window.Gecko.popular[0] || games[0];
    return games;
  });
  const inCat = (g, c) => g.category === c || g.tags.includes(c);

  /* ---------- favorites ---------- */
  const favs = () => read('geckoFavorites', []);
  function toggleFav(id) {
    const f = favs(), on = !f.includes(id);
    write('geckoFavorites', on ? [...f, id] : f.filter(x => x !== id));
    D.querySelectorAll(`[data-fav="${CSS.escape(id)}"]`).forEach(b => setFav(b, on));
    D.dispatchEvent(new CustomEvent('gecko:favs'));
  }
  function setFav(b, on) {
    b.setAttribute('aria-pressed', on);
    b.title = on ? 'Remove from favorites' : 'Add to favorites';
    const l = b.querySelector('.lbl'); if (l) l.textContent = on ? 'Favorited' : 'Favorite';
  }

  /* ---------- tiles ---------- */
  function tile(g, o) {
    o = o || {};
    const on = favs().includes(g.id), n = esc(name(g));
    const flag = o.flag ? `<span class="flag">${esc(o.flag)}</span>` : g.new ? '<span class="flag">New</span>' : g.tags.includes('2 Player') ? '<span class="flag two">2 Player</span>' : '';
    return `<${o.el || 'div'} class="tile${o.big ? ' big' : ''}" data-id="${esc(g.id)}"><a href="${url(g)}"><img src="${esc(src(g.img))}" alt="${n}" width="640" height="360" ${o.eager ? '' : 'loading="lazy"'} referrerpolicy="no-referrer"/><span class="name" aria-hidden="true">${n}</span>${flag}</a><button class="fav" data-fav="${esc(g.id)}" aria-pressed="${on}" aria-label="Favorite ${n}" title="${on ? 'Remove from favorites' : 'Add to favorites'}">${icon('heart')}</button></${o.el || 'div'}>`;
  }
  // A picture that is missing (or a tiny "no image" placeholder) becomes a tile with the game's name on it
  function noArt(img) {
    const t = img.closest('.tile'); if (!t || t.classList.contains('noart')) return;
    t.classList.add('noart'); img.replaceWith(D.createTextNode(img.alt));
  }
  D.addEventListener('error', e => { if (e.target.tagName === 'IMG' && e.target.closest('.tile')) noArt(e.target); }, true);
  D.addEventListener('load', e => { if (e.target.tagName === 'IMG' && e.target.closest('.tile') && e.target.naturalWidth <= 100) noArt(e.target); }, true);

  D.addEventListener('click', e => {
    const f = e.target.closest('[data-fav]');
    if (f) { e.preventDefault(); toggleFav(f.dataset.fav); }
  });

  /* ---------- top bar and side bar ---------- */
  const isHome = !!D.querySelector('main.home');
  const player = D.getElementById('player');
  if (player) D.body.classList.add('playing');
  const header = D.querySelector('body > header');
  if (header) {
    header.innerHTML = `<button class="menu-btn" aria-label="Menu" aria-expanded="false">${icon('menu')}</button>
      <a class="logo" href="/" aria-label="GeckoGames home">Gecko<span>Games</span></a>
      <form class="search" role="search" action="/">${icon('search')}<input id="searchBar" name="q" type="search" placeholder="Search games" aria-label="Search games" autocomplete="off"/></form>
      <div class="top-actions"><button class="btn" id="randomBtn" title="Play a random game">${icon('random')}<span class="lbl">Random</span></button><a class="btn" href="/#favorites" title="Your favorites">${icon('heart')}<span class="lbl">Favorites</span></a></div>`;
    const rail = D.createElement('nav');
    rail.className = 'rail'; rail.setAttribute('aria-label', 'Categories');
    header.after(rail);
    const shade = D.createElement('div'); shade.className = 'shade'; D.body.append(shade);
    const menu = header.querySelector('.menu-btn');
    const open = v => { D.body.classList.toggle('menu-open', v); menu.setAttribute('aria-expanded', v); };
    menu.onclick = () => open(!D.body.classList.contains('menu-open'));
    shade.onclick = () => open(false);
    rail.addEventListener('click', e => { if (e.target.closest('a')) open(false); });
    D.addEventListener('keydown', e => { if (e.key === 'Escape') open(false); });
    const link = (h, i, t) => `<a href="${h}" title="${esc(t)}">${icon(i)}<span>${esc(t)}</span></a>`;
    ready.then(games => {
      const cats = [...new Set(games.map(g => g.category))].sort((a, b) => (a === 'Other') - (b === 'Other') || a.localeCompare(b));
      const s = read('geckoStats', { xp: 0, played: [] }), lv = Math.floor(s.xp / 100) + 1;
      const n = s.played.length, next = [1, 5, 10, 25, 50].find(x => x > n);
      rail.innerHTML = link('/', 'home', 'Home') + link('/#new', 'new', 'New') + link('/#popular', 'popular', 'Popular') + link('/#2-player', '2-player', '2 Player') + link('/#all', 'all', 'All games') + '<hr/>' +
        cats.map(c => link('/#' + slug(c), slug(c), c)).join('') +
        `<div class="level"><b>Level ${lv}</b><div class="bar"><i style="width:${s.xp % 100}%"></i></div>${s.xp ? `${n} game${n === 1 ? '' : 's'} tried${next ? `, next badge at ${next}` : ', every badge earned'}` : 'Play a game to earn XP'}</div>`;
      mark();
    }).catch(() => {});
    const mark = () => rail.querySelectorAll('a').forEach(a => {
      const here = isHome && a.getAttribute('href') === '/' + (location.hash.length > 1 ? location.hash : '');
      here ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
    });
    addEventListener('hashchange', mark);
    D.getElementById('randomBtn').onclick = () => ready.then(games => {
      const g = games[Math.floor(Math.random() * games.length)];
      if (window.Gecko.onRandom) window.Gecko.onRandom(g); else location.href = url(g);
    });
  }

  window.Gecko = { ready, tile, icon, esc, slug, inCat, name, url, read, favs };

  /* ---------- footer ---------- */
  const foot = D.querySelector('body > footer');
  if (foot) ready.finally(() => {
    const c = window.GECKO || {}, x = (u, t) => u ? `<a href="${esc(u)}" target="_blank" rel="noopener">${t}</a>` : '';
    foot.innerHTML = '<nav aria-label="Footer">' + ['2 Player', 'Sports', 'Racing', 'Action', 'Horror', 'Idle'].map(t => `<a href="/best/${slug(t)}-games/">Best ${t.toLowerCase()} games</a>`).join('') +
      `</nav><nav aria-label="About"><a href="/contact/">Contact</a><a href="/privacy-policy/">Privacy policy</a>${x(c.requestUrl, 'Request a game')}${x(c.discordUrl, 'Discord')}<span>© 2026 GeckoGames</span></nav>`;
  });

  /* ---------- game page ---------- */
  if (player) {
    const track = () => {
      const id = player.dataset.id;
      write('geckoRecent', [id, ...read('geckoRecent', []).filter(x => x !== id)].slice(0, 12));
      const s = read('geckoStats', { xp: 0, played: [] }), first = !s.played.includes(id);
      if (first) s.played.push(id);
      s.xp += first ? 15 : 10;
      write('geckoStats', s);
    };
    const start = () => {
      if (player.querySelector('iframe') || !player.dataset.src) return;
      track();
      const f = D.createElement('iframe');
      f.id = 'gameFrame';
      f.title = player.dataset.title || 'Game';
      f.allowFullscreen = true;
      f.setAttribute('allow', 'fullscreen; autoplay; gamepad');
      if (player.dataset.sandbox !== 'none') f.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-pointer-lock allow-orientation-lock');
      if (player.dataset.scroll !== 'yes') f.setAttribute('scrolling', 'no');
      f.src = player.dataset.src;
      player.append(f);
      const o = D.getElementById('overlay'); if (o) o.remove();
      f.focus();
    };
    const btn = D.getElementById('playBtn'), overlay = D.getElementById('overlay');
    if (btn) {
      btn.innerHTML = icon('play') + 'Play';
      if (btn.tagName === 'BUTTON') overlay.addEventListener('click', start);   // anywhere on the picture starts it
      else btn.addEventListener('click', track);
    }
    const fs = D.getElementById('fsBtn'), title = D.querySelector('.game-title'), tag = D.querySelector('.game-tag');
    const bar = D.createElement('div'); bar.className = 'player-bar';
    const who = D.createElement('div'); who.className = 'who';
    if (title) { title.textContent = title.textContent.split(' | ')[0]; who.append(title); }
    if (tag) { tag.textContent = tag.textContent.replace(/\s*·\s*/g, ', '); who.append(tag); }
    const fav = D.createElement('button');
    fav.className = 'btn'; fav.dataset.fav = player.dataset.id;
    fav.innerHTML = icon('heart') + '<span class="lbl"></span>'; fav.setAttribute('aria-label', 'Favorite this game');
    setFav(fav, favs().includes(player.dataset.id));
    bar.append(who, fav);
    if (fs) {
      fs.innerHTML = icon('full') + '<span class="lbl">Fullscreen</span>'; fs.setAttribute('aria-label', 'Fullscreen');
      if (btn && btn.tagName === 'A') fs.hidden = true;
      fs.addEventListener('click', () => {
        start();
        const f = player.querySelector('iframe') || player;
        (f.requestFullscreen || f.webkitRequestFullscreen || function () {}).call(f);
      });
      bar.append(fs);
    }
    player.after(bar);
    const about = D.querySelector('.game-desc-section h2'); if (about) about.textContent = 'About this game';
    const grid = D.getElementById('moreGrid');
    ready.then(games => {
      const cur = games.find(g => g.id === player.dataset.id);
      const pic = overlay && overlay.querySelector('img');
      if (cur && pic) { pic.style.display = ''; pic.src = src(cur.img); }
      if (!grid) return;
      const mix = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(v => v[1]);
      const rest = games.filter(g => g !== cur), same = g => cur && g.category === cur.category;
      grid.innerHTML = [...mix(rest.filter(same)).slice(0, 9), ...mix(rest.filter(g => !same(g)))].slice(0, 24).map(g => tile(g)).join('');
      grid.closest('.more').querySelector('h2').textContent = 'More games';
    }).catch(() => { const m = D.querySelector('.more'); if (m) m.hidden = true; });
  }

  /* ---------- "Best ... games" pages: always the current list ---------- */
  const coll = D.getElementById('collGrid');
  if (coll) ready.then(games => {
    const list = games.filter(g => inCat(g, coll.dataset.cat));
    if (list.length) coll.innerHTML = list.map(g => `<div>${tile(g)}<h2>${esc(name(g))}</h2><p class="desc">${esc(g.desc)}</p></div>`).join('');
  }).catch(() => {});

  // Remember each ad slot's own size so it can open up once an ad arrives
  D.querySelectorAll('.ad-placeholder').forEach(a => { if (a.style.height) a.style.setProperty('--h', a.style.height); });
})();
