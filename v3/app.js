/* Preview variant 3. All text and project data come from ../config.js. */
(() => {
  const C = window.SiteConfig, ALL = window.PortfolioProjects.filter(p => !p.hidden).sort((a, b) => a.order - b.order);
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const src = p => /^https?:/.test(p) ? p : '../' + p;
  const small = p => p.replace(/(-sm)?\.webp$/, '-sm.webp');
  const byId = id => ALL.find(p => p.id === id);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const L = C.latest;

  /* ── selected works ── */
  const img = f => `assets/img/${f}.webp`;
  const work = [
    { id: 'gran-turismo', kicker: 'Sony Pictures · UPP', img: img('film/gran-turismo'), x: 'Hero GT-R refinement, helicopter, blue car, podium and background buildings.' },
    { id: 'elf', kicker: 'Organic · Unreal Engine 5', img: img('elf/01'), x: 'Character from a 2D concept, sculpted in ZBrush. Final frames in Unreal Engine 5 with Path Tracing.' },
    { id: 'hakkerskaldyr', kicker: 'Creature · Own design', img: img('hakkerskaldyr/01'), x: 'Creature designed to belong in the world of The Lord of the Rings.' },
    { id: 'the-rig-s2', title: 'The Rig Season 2', kicker: 'Prime Video · Alps Studios', img: img('the-rig-s2/01'), x: 'Rig interior: model, texture, lookdev and lighting, except the ice FX. Ice environment sculpting.' },
    { id: 'five-days-at-memorial', title: 'Five Days at Memorial', kicker: 'Apple TV+ · UPP', img: img('film/five-days-at-memorial'), x: 'Main hospital building and surrounding houses: modeling and UVs.' },
    { id: 'carry-on', kicker: 'Netflix · UPP', img: img('carry-on/01'), x: 'Airport baggage train, carts and part of the airport environment.' },
    { id: 'jewelry-box', kicker: 'Real-time · 2,500 tris', img: img('jewelry-box/cover-open'), video: 'assets/video/jewelry-box/beauty.mp4', x: 'One material, one texture set, rigged opening animation.' },
    { id: 'gebaur-storer', kicker: 'Hard surface · Sub-d', img: img('gebaur-storer/03'), x: 'Sub-d hard surface modeling study.' }
  ];
  const num = i => `(${String(i + 1).padStart(3, '0')})`;
  $('names').innerHTML = work.map((w, i) => {
    const p = byId(w.id); w.name = w.title || p.title;
    return `<li class="row"><button type="button" class="pic" data-i="${i}" tabindex="-1" aria-hidden="true">${w.video
      ? `<video src="${src(w.video)}" poster="${src(w.img)}" muted loop playsinline preload="none"></video>`
      : `<img src="${src(w.img)}" alt="" loading="lazy">`}</button>
      <button type="button" class="nm" data-i="${i}"><small>${num(i)}</small>${esc(w.name)}</button></li>`;
  }).join('');
  $('thumbs').innerHTML = work.map((w, i) => `<li><button type="button" data-i="${i}" aria-label="${esc(w.name)}"><img src="${src(w.img)}" alt="" loading="lazy"></button></li>`).join('');

  /* ── latest release spread ── */
  if (L) {
    $('trailer').href = `https://www.youtube.com/watch?v=${encodeURIComponent(L.youtube)}`;
    $('trailer-img').src = `https://i.ytimg.com/vi/${L.youtube}/maxresdefault.jpg`;
    $('latest-meta').textContent = L.meta; $('latest-text').textContent = L.text;
  } else $('latest').hidden = true;

  /* ── credits ── */
  const credits = [
    L && { title: L.title, network: 'AAA game', studio: 'Forge Studios', year: 2026, role: 'Four hero vehicles, secondary vehicles and props' },
    ...C.productions
  ].filter(Boolean).sort((a, b) => b.year - a.year);
  $('credit-list').innerHTML = credits.map(f => {
    const tag = f.project ? 'button' : 'div';
    return `<li><${tag} class="cr"${f.project ? ` type="button" data-open="${esc(f.project)}"` : ''}>
      <span class="y">${esc(f.year)}</span><span class="t">${esc(f.title)}</span><span class="n">${esc(f.network)} · ${esc(f.studio)}</span>
      <span class="r">${esc(f.role)}</span></${tag}></li>`;
  }).join('');

  /* ── skills, more, about, contact ── */
  $('skill-list').innerHTML = C.skills.map(s => `<li><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`).join('');
  $('tools').textContent = C.software.join(' · ');
  const tile = p => `<button type="button" class="tile" data-open="${esc(p.id)}"><span class="ph"><img src="${src(small(p.cover))}" alt="" loading="lazy" style="object-position:${esc(p.coverPos)}"></span><b>${esc(p.title)}</b><small>${esc([p.category, p.year].filter(Boolean).join(' · '))}</small></button>`;
  const shown = new Set(work.map(w => w.id));
  const rest = ALL.filter(p => !shown.has(p.id) && !p.section);
  $('rail').innerHTML = rest.map(tile).join('');
  $('beyond').innerHTML = ALL.filter(p => p.section === 'beyond').map(tile).join('');
  $('bio').innerHTML = C.bio.map(p => `<p>${p}</p>`).join('');
  $('photo-cap').textContent = C.photoCaption || '';
  $('avail').textContent = `${C.availability} · ${C.location}`;
  $('mail').textContent = C.email; $('mail').href = 'mailto:' + C.email;
  $('cv').href = src(C.cvUrl);
  $('reel-link').href = C.vimeoUrl; $('imdb-link').href = C.imdb; $('as-link').href = C.artstation;
  $('socials').innerHTML = [['LinkedIn', C.linkedin], ['ArtStation', C.artstation], ['Vimeo', C.vimeoUrl], ['IMDb', C.imdb]]
    .map(([t, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${t} ↗</a>`).join('');
  $('year').textContent = new Date().getFullYear();
  $('copy').addEventListener('click', async e => {
    try { await navigator.clipboard.writeText(C.email); e.target.textContent = 'Copied ✓'; }
    catch { e.target.textContent = C.email; }
    setTimeout(() => e.target.textContent = 'Copy email', 2500);
  });

  /* ── project sheet (hash routed, so Back closes it) ── */
  const sheet = $('sheet');
  let lastFocus = null, opened = false;
  const render = p => {
    const meta = [p.category, p.year, p.studio].filter(Boolean).join(' · ');
    const hero = p.heroVideo ? `<figure><video src="${src(p.heroVideo)}" poster="${src(p.heroPoster || '')}" autoplay muted loop playsinline controls></video></figure>` : '';
    $('s-body').innerHTML = `<p class="s-meta">${esc(meta)}</p><h2 id="s-title">${esc(p.title)}</h2>
      <div class="s-grid"><div>${(p.summary || []).map(t => `<p>${esc(t)}</p>`).join('')}
      ${p.link ? `<p><a class="link" href="${esc(p.link)}" target="_blank" rel="noopener">${esc(p.linkLabel || 'More')} ↗</a></p>` : ''}</div>
      <div class="s-facts">${p.role ? `<p><b>My role</b>${esc(p.role)}</p>` : ''}${p.software ? `<p><b>Software</b>${esc(p.software)}</p>` : ''}</div></div>
      ${hero}${(p.images || []).map(im => `<figure><img src="${src(im.src)}" alt="${esc(im.caption || p.title)}" loading="lazy">${im.caption ? `<figcaption>${esc(im.caption)}</figcaption>` : ''}</figure>`).join('')}`;
  };
  const route = () => {
    const m = location.hash.match(/^#p\/(.+)$/), p = m && byId(decodeURIComponent(m[1]));
    const page = [...document.querySelectorAll('main, .mark, .menu-btn, .menu')];
    if (p) {
      if (sheet.hidden) lastFocus = document.activeElement;
      render(p); sheet.hidden = false; sheet.scrollTop = 0; document.body.classList.add('locked');
      page.forEach(el => el.inert = true); $('s-close').focus({ preventScroll: true });
    } else if (!sheet.hidden) {
      sheet.hidden = true; $('s-body').innerHTML = ''; document.body.classList.remove('locked');
      page.forEach(el => el.inert = false); lastFocus && lastFocus.focus({ preventScroll: true });
    }
  };
  const close = () => {
    if (opened) history.back();
    else { history.replaceState(null, '', location.pathname + location.search); route(); }
  };
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-open]'); if (!b) return;
    opened = true; location.hash = 'p/' + b.dataset.open;
  });
  $('s-close').addEventListener('click', close);
  addEventListener('keydown', e => { if (e.key === 'Escape' && !sheet.hidden) close(); });
  addEventListener('hashchange', route);
  route();

  /* ── menu ── */
  const menu = $('menu'), mb = $('menu-btn');
  const setMenu = o => { menu.hidden = !o; mb.setAttribute('aria-expanded', o); };
  mb.addEventListener('click', () => setMenu(menu.hidden));
  menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  /* ── giant words fill the line ── */
  const fit = () => document.querySelectorAll('.fit').forEach(el => {
    el.style.fontSize = '100px';
    const w = el.parentElement.clientWidth - parseFloat(getComputedStyle(el.parentElement).paddingLeft) * 2;
    let size = 100 * w / el.offsetWidth;
    if (el.closest('.hero')) size = Math.min(size, innerHeight * .24);
    el.style.fontSize = Math.floor(size) + 'px';
  });

  /* ── works list: one continuous position drives names and pictures ── */
  const sec = $('work'), stick = $('works-stick'), rows = [...document.querySelectorAll('.row')], thumbs = [...$('thumbs').querySelectorAll('button')];
  const clamp = v => Math.max(0, Math.min(1, v)), ease = v => v * v * (3 - 2 * v);
  const STEP = () => innerHeight * .62; /* scroll distance per work */
  let G, active = -1;
  const measure = () => {
    const W = stick.clientWidth, H = stick.clientHeight, small = W <= 860;
    const w = small ? W - 28 : Math.min(W * .46, H * 1.05), h = small ? Math.min(H * .4, w * .82) : Math.min(H * .6, w * .66);
    const nw = small ? W - 28 : Math.min(W * .28, 420), fs = small ? Math.min(W * .082, 40) : Math.min(W * .034, 52);
    G = { W, H, w, h, nw, fs, small };
    for (const [k, v] of Object.entries({ '--w': w + 'px', '--h': h + 'px', '--nw': nw + 'px', '--fs': fs + 'px' })) stick.style.setProperty(k, v);
    sec.style.height = H + STEP() * (work.length - 1) + 'px';
  };
  const paint = () => {
    const pos = Math.max(0, Math.min(work.length - 1, -sec.getBoundingClientRect().top / STEP()));
    const { w, h, fs, small } = G;
    const box = $('names'), W = box.clientWidth, H = box.clientHeight;
    const cx = small ? W / 2 : W * .44, gap = fs * (small ? .75 : .95);
    /* stack the rows like a real list, so nothing can ever overlap: the current one is as tall as its picture */
    const items = rows.map((row, i) => {
      const a = ease(clamp(1 - Math.abs(i - pos)));
      const nm = row.lastElementChild, th = nm.offsetHeight, tw = nm.offsetWidth;
      const ih = h * a, tall = small ? ih + 12 * a + th : Math.max(ih, th);
      return { row, a, th, tw, ih, tall };
    });
    let y = 0;
    items.forEach(it => { it.top = y; y += it.tall + gap; });
    const lo = Math.floor(pos), hi = Math.min(items.length - 1, lo + 1), f = pos - lo;
    const mid = it => it.top + it.tall / 2;
    const focus = mid(items[lo]) * (1 - f) + mid(items[hi]) * f;
    items.forEach(({ row, a, th, tw, ih, tall, top }) => {
      const y0 = top - focus + H / 2;
      const picY = y0 + (small ? ih / 2 : tall / 2);
      const nx = small ? -tw / 2 : w * a / 2 + 28 * a;
      const ny = small ? ih / 2 + 12 * a : -th / 2;
      row.style.transform = `translate(${cx}px, ${picY}px)`;
      row.style.setProperty('--a', a.toFixed(4));
      row.style.setProperty('--nx', nx + 'px');
      row.style.setProperty('--ny', ny + 'px');
      row.firstElementChild.style.visibility = a > .01 ? '' : 'hidden';
      row.firstElementChild.style.pointerEvents = a > .6 ? '' : 'none';
    });
    const i = Math.round(pos);
    if (i !== active) {
      active = i;
      thumbs.forEach((t, k) => t.setAttribute('aria-current', k === i));
      $('works-info').textContent = `${work[i].kicker} — ${work[i].x}`;
      rows.forEach((r, k) => { const v = r.querySelector('video'); if (v && !still) k === i ? v.play().catch(() => {}) : v.pause(); });
    }
  };
  const goTo = i => scrollTo({ top: sec.getBoundingClientRect().top + scrollY + i * STEP(), behavior: still ? 'auto' : 'smooth' });
  sec.addEventListener('click', e => {
    const b = e.target.closest('[data-i]'); if (!b) return;
    const i = +b.dataset.i;
    if (b.closest('.thumbs') || i !== active) goTo(i);
    else { opened = true; location.hash = 'p/' + work[i].id; }
  });
  $('names').addEventListener('focusin', e => { const b = e.target.closest('.nm'); if (b && b.matches(':focus-visible') && +b.dataset.i !== active) goTo(+b.dataset.i); });

  /* ── model to final ── */
  const pairs = [
    { a: 'wipe/five-model', b: 'wipe/five-final', pos: '45% 50%', t: 'Five Days at Memorial · Apple TV+', x: 'Main hospital building and surrounding houses for the full-CG aerial shots. Modeling and UVs.' },
    { a: 'wipe/carry-model', b: 'wipe/carry-final', pos: '75% 50%', t: 'Carry-On · Netflix', x: 'Airport baggage train, carts and part of the airport environment. Modeling and texturing.' }
  ];
  const track = $('model-track'), media = $('model-media');
  let pair = -1;
  const setPair = i => {
    if (i === pair) return; pair = i; const q = pairs[i];
    $('m-model').src = `../v2/${q.a}.webp`; $('m-final').src = `../v2/${q.b}.webp`;
    $('m-model').style.objectPosition = $('m-final').style.objectPosition = q.pos;
    $('m-model').alt = q.t + ': 3D model'; $('m-final').alt = q.t + ': final frame';
    $('m-title').textContent = q.t; $('m-text').textContent = q.x;
  };
  setPair(0);

  /* ── one loop for everything tied to scroll ── */
  let ticking = false;
  const step = () => {
    ticking = false;
    paint();
    const tr = track.getBoundingClientRect();
    const k = clamp(-tr.top / (tr.height - track.firstElementChild.offsetHeight)) * pairs.length;
    const i = Math.min(pairs.length - 1, Math.floor(k));
    setPair(i);
    media.style.setProperty('--x', (still ? 50 : clamp((k - i - .15) / .7) * 100).toFixed(1) + '%');
    const sm = document.querySelector('.spread-media'), r = sm.getBoundingClientRect();
    if (!still && r.bottom > 0 && r.top < innerHeight) sm.style.setProperty('--shift', ((r.top + r.height / 2 - innerHeight / 2) / innerHeight * -5).toFixed(2) + '%');
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(step); } };
  let lastW = innerWidth;
  addEventListener('scroll', onScroll, { passive: true });
  /* phone toolbars change the height while scrolling: only re-measure on a width change there */
  addEventListener('resize', () => { if (innerWidth !== lastW || matchMedia('(hover: hover)').matches) { lastW = innerWidth; fit(); measure(); } onScroll(); });
  fit(); measure(); step();
  document.fonts.ready.then(() => { fit(); measure(); step(); });
  if (still) $('hero-video').removeAttribute('autoplay'), $('hero-video').pause(), $('hero-video').controls = true;
})();
