/* Preview variant. All text and project data come from ../config.js. */
(() => {
  const C = window.SiteConfig, ALL = window.PortfolioProjects.filter(p => !p.hidden).sort((a, b) => a.order - b.order);
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const src = p => /^https?:/.test(p) ? p : '../' + p;
  const small = p => p.replace(/(-sm)?\.webp$/, '-sm.webp');
  const byId = id => ALL.find(p => p.id === id);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const L = C.latest;

  /* ── selected work ── */
  const work = [
    L && { yt: L.youtube, full: 1, title: L.title, kicker: L.meta, role: L.text },
    { id: 'gran-turismo', full: 1, kicker: 'Film · Sony Pictures · UPP', img: 'assets/img/gran-turismo/07.webp', pos: '55% 50%',
      role: 'Hero GT-R refinement (tyres, brakes, back bumper), helicopter, blue car, podium and background buildings.' },
    { id: 'elf', kicker: 'Organic · Unreal Engine 5', img: 'assets/img/elf/03.webp', pos: '50% 40%',
      role: 'Character from a 2D concept. Sculpted in ZBrush; lookdev and final frames in Unreal Engine 5 with Path Tracing.' },
    { id: 'hakkerskaldyr', kicker: 'Creature · Own design', img: 'assets/img/hakkerskaldyr/01.webp', pos: '40% 30%' },
    { id: 'the-rig-s2', full: 1, title: 'The Rig · Season 2', kicker: 'Series · Prime Video · Alps Studios', img: 'assets/img/the-rig-s2/01.webp', pos: '40% 50%', lift: 1,
      role: 'Rig interior: model, texture, lookdev and lighting (everything except the ice FX), plus ice environment sculpting.' },
    { id: 'jewelry-box', kicker: 'Real-time prop · 2,500 tris', img: 'assets/img/jewelry-box/cover-open.webp', video: 'assets/video/jewelry-box/beauty.mp4', pos: '50% 50%' },
    { id: 'gebaur-storer', kicker: 'Hard surface · Sub-d', img: 'assets/img/gebaur-storer/03.webp', pos: '50% 50%' }
  ].filter(Boolean);

  $('grid').innerHTML = work.map(w => {
    const p = w.id && byId(w.id), title = w.title || p.title;
    const media = w.yt
      ? `<button type="button" data-yt="${esc(w.yt)}" aria-label="Play ${esc(title)} trailer"><img src="https://i.ytimg.com/vi/${esc(w.yt)}/maxresdefault.jpg" alt="${esc(title)} trailer" loading="lazy"><span class="playtag">Play trailer</span></button>`
      : `<button type="button" data-open="${esc(p.id)}" aria-label="${esc(title)}: view breakdown">${w.video
          ? `<video src="${src(w.video)}" poster="${src(w.img)}" muted loop playsinline preload="none" data-auto style="object-position:${w.pos}"></video>`
          : `<img src="${src(w.img)}" alt="${esc(title)}" loading="lazy" style="object-position:${w.pos}">`}</button>`;
    return `<article class="item${w.lift ? ' lift' : ''}${w.full ? ' full' : ''}${w.yt ? ' video16' : ''}"><div class="ph">${media}</div>
      <div class="meta"><div><p class="label">${esc(w.kicker)}</p><h3>${esc(title)}</h3></div>
      <div><p class="role">${esc(w.role || (p.summary || []).join(' '))}</p>
      ${p ? `<button type="button" class="link" data-open="${esc(p.id)}">View breakdown</button>`
          : `<a class="link" href="https://www.youtube.com/watch?v=${esc(w.yt)}" target="_blank" rel="noopener">Watch on YouTube ↗</a>`}</div></div>
    </article>`;
  }).join('');

  /* ── model → final ── */
  const pairs = [
    { a: 'wipe/five-model', b: 'wipe/five-final', pos: '38% 50%', t: 'Five Days at Memorial', x: 'Apple TV+ · Main hospital building and surrounding houses for the full-CG aerial shots. Modeling and UVs.' },
    { a: 'wipe/carry-model', b: 'wipe/carry-final', pos: '78% 50%', t: 'Carry-On', x: 'Netflix · Airport baggage train, carts and part of the airport environment. Modeling and texturing.' },
    { a: 'gran-turismo/08', b: 'gran-turismo/07', pos: '62% 50%', t: 'Gran Turismo', x: 'Sony Pictures · Podium and background buildings: modeling, UVs, texture and lookdev.' }
  ];
  const frameSrc = f => f.startsWith('wipe/') ? f + '.webp' : src(`assets/img/${f}.webp`);
  const wipe = $('wipe'), range = $('w-range');
  let pair = -1, dragging = false;
  const setX = v => { wipe.style.setProperty('--x', v + '%'); range.value = v; };
  const setPair = i => {
    if (i === pair) return; pair = i; const q = pairs[i];
    for (const [id, f] of [['w-model', q.a], ['w-final', q.b]]) {
      const el = $(id); el.src = frameSrc(f); el.style.objectPosition = q.pos;
    }
    $('w-model').alt = q.t + ' — 3D model'; $('w-final').alt = q.t + ' — final frame';
    $('w-title').textContent = q.t; $('w-text').textContent = q.x;
    $('wipe-dots').querySelectorAll('button').forEach((b, k) => b.setAttribute('aria-current', k === i));
  };
  $('wipe-dots').innerHTML = pairs.map((q, i) => `<li><button type="button" data-pair="${i}" aria-label="Show ${esc(q.t)}"></button></li>`).join('');
  setPair(0);
  range.addEventListener('input', () => { dragging = true; setX(range.value); });
  $('wipe-dots').addEventListener('click', e => {
    const b = e.target.closest('[data-pair]'); if (!b) return;
    dragging = false; const i = +b.dataset.pair, tr = $('wipe-track');
    if (getComputedStyle(tr.firstElementChild).position === 'sticky') {
      const top = tr.getBoundingClientRect().top + scrollY - 60, len = tr.offsetHeight - tr.firstElementChild.offsetHeight;
      scrollTo({ top: top + len * (i + .5) / pairs.length, behavior: still ? 'auto' : 'smooth' });
    } else { setPair(i); setX(50); }
  });
  /* preload the other pairs when the section gets close */
  new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { pairs.forEach(q => [q.a, q.b].forEach(f => { new Image().src = frameSrc(f); })); o.disconnect(); } }, { rootMargin: '600px' }).observe($('craft'));

  /* ── credits ── */
  const credits = [
    L && { title: L.title, network: 'AAA game', studio: 'Forge Studios', year: 2026, role: 'Four hero vehicles, secondary vehicles and props' },
    ...C.productions
  ].filter(Boolean).sort((a, b) => b.year - a.year);
  $('credit-list').innerHTML = credits.map(f => {
    const tag = f.project ? 'button' : 'div';
    return `<li class="rv"><${tag} class="cr"${f.project ? ` type="button" data-open="${esc(f.project)}"` : ''}>
      <span class="y">${esc(f.year)}</span><span class="t">${esc(f.title)}</span><span class="n">${esc(f.network)} · ${esc(f.studio)}</span>
      <span class="r">${esc(f.role)}</span><span class="go" aria-hidden="true">${f.project ? '→' : ''}</span></${tag}></li>`;
  }).join('');

  /* ── skills, more, about, contact ── */
  $('skill-list').innerHTML = C.skills.map(s => `<li class="rv"><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`).join('');
  $('tools').textContent = C.software.join(' · ');
  const tile = p => `<button type="button" class="tile" data-open="${esc(p.id)}"><span class="ph"><img src="${src(small(p.cover))}" alt="" loading="lazy" style="object-position:${esc(p.coverPos)}"></span><b>${esc(p.title)}</b><small>${esc([p.category, p.year].filter(Boolean).join(' · '))}</small></button>`;
  const shown = new Set([...work.map(w => w.id), 'gran-turismo']);
  /* the strongest pieces up front, the rest one click away */
  const best = ['portrait', 'mountain', 'mordred', 'minotaur', 'oakley-san-babila', 'acorns', 'villa-gelendzhik'];
  const list = items => [...items].sort((x, y) => best.includes(y.id) - best.includes(x.id))
    .map(p => best.includes(p.id) ? tile(p) : tile(p).replace('class="tile"', 'class="tile extra" hidden')).join('');
  $('rail').innerHTML = list(ALL.filter(p => !shown.has(p.id) && !p.section));
  $('beyond').innerHTML = list(ALL.filter(p => p.section === 'beyond'));
  $('show-all').addEventListener('click', e => {
    const open = e.target.getAttribute('aria-expanded') !== 'true';
    document.querySelectorAll('.tile.extra').forEach(t => t.hidden = !open);
    e.target.setAttribute('aria-expanded', open); e.target.textContent = open ? 'Show fewer' : 'Show all projects';
  });
  $('bio').innerHTML = C.bio.map(p => `<p class="rv">${p}</p>`).join('');
  $('photo-cap').textContent = C.photoCaption || '';
  $('avail').textContent = `${C.availability} · ${C.location}`;
  $('mail').textContent = C.email; $('mail').href = 'mailto:' + C.email;
  $('cv').href = src(C.cvUrl);
  $('vimeo-link').href = C.vimeoUrl; $('imdb-link').href = C.imdb; $('as-link').href = C.artstation;
  $('socials').innerHTML = [['LinkedIn', C.linkedin], ['ArtStation', C.artstation], ['Vimeo', C.vimeoUrl], ['IMDb', C.imdb]]
    .map(([t, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${t} ↗</a>`).join('');
  $('year').textContent = new Date().getFullYear();
  $('copy').addEventListener('click', async e => {
    try { await navigator.clipboard.writeText(C.email); e.target.textContent = 'Copied ✓'; }
    catch { e.target.textContent = C.email; }
    setTimeout(() => e.target.textContent = 'Copy email', 2500);
  });

  /* ── video players (load third parties only on click) ── */
  const frame = (url, title) => `<iframe src="${url}" title="${esc(title)}" allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowfullscreen></iframe>`;
  $('reel-play').addEventListener('click', () => { $('reel-box').innerHTML = frame(`https://player.vimeo.com/video/${C.vimeoId}?autoplay=1&dnt=1`, 'Demo reel'); });
  $('grid').addEventListener('click', e => {
    const b = e.target.closest('[data-yt]'); if (!b) return;
    b.outerHTML = frame(`https://www.youtube-nocookie.com/embed/${encodeURIComponent(b.dataset.yt)}?autoplay=1&rel=0&playsinline=1`, 'Trailer');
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
    const page = [document.querySelector('main'), document.querySelector('.top')];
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

  /* ── reveals, counters, autoplay ── */
  const rv = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; e.target.classList.add('in'); rv.unobserve(e.target);
  }), { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.rv, .item').forEach(el => rv.observe(el));
  if (!still) {
    const vo = new IntersectionObserver(es => es.forEach(e => {
      const v = e.target;
      if (e.isIntersecting) { v.dataset.on = 1; v.play().catch(() => {}); } else v.pause();
    }), { threshold: .25 });
    document.querySelectorAll('video[data-auto]').forEach(v => vo.observe(v));
  }
  /* ── the model sweeps over the final frame as you scroll ── */
  const track = $('wipe-track'), stick = track.firstElementChild;
  const clamp = v => Math.max(0, Math.min(1, v));
  let ticking = false;
  const frames = [...document.querySelectorAll('.item.full:not(.video16) .ph')];
  const step = () => {
    ticking = false;
    if (!still) for (const f of frames) {
      const r = f.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) continue;
      const k = (r.top + r.height / 2 - innerHeight / 2) / (innerHeight / 2 + r.height / 2);
      f.style.setProperty('--shift', (k * -3.5).toFixed(2) + '%');
    }
    const tr = track.getBoundingClientRect();
    if (still || getComputedStyle(stick).position !== 'sticky' || tr.top > 200 || tr.bottom < 0) return;
    const k = clamp((60 - tr.top) / (tr.height - stick.offsetHeight)) * pairs.length;
    const i = Math.min(pairs.length - 1, Math.floor(k)), t = clamp((k - i - .12) / .76);
    if (i !== pair) dragging = false;
    setPair(i);
    if (!dragging) setX(Math.round(8 + t * 84));
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(step); } }, { passive: true });
  addEventListener('resize', step);
  step();
})();
