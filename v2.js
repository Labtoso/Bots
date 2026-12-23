/* Labtoso Bots V2 motion. Loaded on the start page, Msik and AIO after the page's own script.
   Only adds classes and transforms; never touches data or ids. Switched off for "reduce motion". */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const ease = 'cubic-bezier(.2, .8, .2, 1)';

  /* ---------- ripple on every button ---------- */
  document.addEventListener('pointerdown', (e) => {
    const b = e.target.closest('.btn, .play, .icon-btn, .tab, .seg button, .snav button, nav.side button, .mod, .sw');
    if (!b || b.disabled) return;
    const r = b.getBoundingClientRect();
    const d = Math.max(r.width, r.height) * 2.2;
    const s = document.createElement('span');
    s.className = 'v2-ripple';
    s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
    if (getComputedStyle(b).position === 'static') b.style.position = 'relative';
    b.classList.add('v2-rip-host');
    b.append(s);
    s.addEventListener('animationend', () => s.remove(), { once: true });
  }, { passive: true });

  /* ---------- little bump on the big play button and copy buttons ---------- */
  document.addEventListener('click', (e) => {
    const b = e.target.closest('.play, [data-copy], #shareLink');
    if (!b) return;
    b.classList.remove('v2-bump'); void b.offsetWidth; b.classList.add('v2-bump');
  });

  /* ---------- staggered entrance for a group of elements ---------- */
  function stagger(nodes, step = 40, max = 14) {
    nodes.forEach((n, i) => {
      if (!(n instanceof HTMLElement)) return;
      n.style.setProperty('--v2-d', `${Math.min(i, max) * step}ms`);
      n.classList.remove('v2-enter'); void n.offsetWidth; n.classList.add('v2-enter');
      n.addEventListener('animationend', () => n.classList.remove('v2-enter'), { once: true });
    });
  }

  /* ---------- count up numbers (AIO overview tiles) ---------- */
  function countUp(el) {
    const end = Number(el.textContent.replace(/\D/g, ''));
    if (!end || !/^\s*\d[\d.,\s]*$/.test(el.textContent)) return;
    const t0 = performance.now(), dur = Math.min(900, 400 + end * 4);
    const fmt = (v) => v.toLocaleString(document.documentElement.lang || 'de');
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / dur);
      el.textContent = fmt(Math.round(end * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* ---------- lists that the apps redraw completely: animate only what is new,
                slide moved items from their old place (FLIP) ---------- */
  function watchList(list) {
    if (!list || list.dataset.v2) return;
    list.dataset.v2 = '1';
    let seen = null; // key -> last offsetTop
    const keyOf = (li) => li.dataset.id || li.textContent.slice(0, 120);
    const snap = () => {
      const m = new Map();
      for (const li of list.children) m.set(keyOf(li), li.offsetTop);
      return m;
    };
    const run = () => {
      const items = [...list.children];
      if (!seen) { stagger(items, 30); seen = snap(); return; }
      const fresh = [];
      for (const li of items) {
        const k = keyOf(li);
        if (!seen.has(k)) { fresh.push(li); continue; }
        const dy = seen.get(k) - li.offsetTop;
        if (dy) {
          li.animate([{ transform: `translateY(${dy}px)` }, { transform: 'none' }], { duration: 380, easing: ease });
        }
      }
      if (fresh.length && fresh.length < items.length + 1) stagger(fresh, 35, 8);
      seen = snap();
    };
    new MutationObserver(run).observe(list, { childList: true });
    if (list.children.length) run();
  }

  /* ---------- AIO: page switch animates the new page, tiles count up ---------- */
  const page = $('#page');
  if (page) {
    let lastTitle = '';
    new MutationObserver(() => {
      const h1 = $('.page-head h1', page);
      const title = h1?.textContent || '';
      if (!title || title === lastTitle) return;
      lastTitle = title;
      stagger([...page.children], 45, 8);
      const tiles = $$('.stat, .mod', page);
      stagger(tiles, 22, 30);
      $$('.stat b', page).forEach(countUp);
    }).observe(page, { childList: true });
  }

  /* ---------- Msik ---------- */
  ['#queueList', '#historyList', '#activityList', '#resultList', '#playlistList', '#plList', '#plTracks', '#ownPeople', '#ownServers']
    .forEach((s) => watchList($(s)));
  const cover = $('#cover');
  if (cover) cover.addEventListener('load', () => { cover.classList.remove('v2-cover'); void cover.offsetWidth; cover.classList.add('v2-cover'); });
  const title = $('#title');
  if (title) {
    let last = title.textContent;
    new MutationObserver(() => {
      if (title.textContent === last) return;
      last = title.textContent;
      for (const n of [title, $('#artist'), $('#requester')]) {
        if (!n) continue;
        n.classList.remove('v2-swap'); void n.offsetWidth; n.classList.add('v2-swap');
      }
    }).observe(title, { childList: true, characterData: true, subtree: true });
  }
  // Msik views (player, bot profile, pranks) and the gate fade in when they appear
  for (const v of $$('#app, .mview, #gate, #shell, #mshell')) {
    new MutationObserver(() => {
      if (!v.hidden) stagger([...v.children].filter((c) => !c.hidden), 60, 6);
    }).observe(v, { attributes: true, attributeFilter: ['hidden'] });
  }
  // open settings/drawer/popups with a spring
  for (const p of $$('.settings-pop, .settings, .pop, #results')) {
    new MutationObserver(() => {
      if (!p.hidden) { p.classList.remove('v2-pop-in'); void p.offsetWidth; p.classList.add('v2-pop-in'); }
    }).observe(p, { attributes: true, attributeFilter: ['hidden'] });
  }

  /* ---------- start page: reveal sections while scrolling ---------- */
  const reveal = $$('.reveal');
  if (reveal.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => {
      for (const e of es) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveal.forEach((n) => io.observe(n));
  }
  // first paint: everything on screen comes in once
  requestAnimationFrame(() => document.documentElement.classList.add('v2-ready'));
})();
