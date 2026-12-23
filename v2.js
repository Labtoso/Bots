(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const ease = 'cubic-bezier(.2, .8, .2, 1)';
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
  document.addEventListener('click', (e) => {
    const b = e.target.closest('.play, [data-copy], #shareLink');
    if (!b) return;
    b.classList.remove('v2-bump'); void b.offsetWidth; b.classList.add('v2-bump');
  });
  function stagger(nodes, step = 40, max = 14) {
    nodes.forEach((n, i) => {
      if (!(n instanceof HTMLElement)) return;
      n.style.setProperty('--v2-d', `${Math.min(i, max) * step}ms`);
      n.classList.remove('v2-enter'); void n.offsetWidth; n.classList.add('v2-enter');
      n.addEventListener('animationend', () => n.classList.remove('v2-enter'), { once: true });
    });
  }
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
  function watchList(list) {
    if (!list || list.dataset.v2) return;
    list.dataset.v2 = '1';
    let seen = null;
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
  for (const v of $$('#app, .mview, #gate, #shell, #mshell')) {
    new MutationObserver(() => {
      if (!v.hidden) stagger([...v.children].filter((c) => !c.hidden), 60, 6);
    }).observe(v, { attributes: true, attributeFilter: ['hidden'] });
  }
  for (const p of $$('.settings-pop, .settings, .pop, #results')) {
    new MutationObserver(() => {
      if (!p.hidden) { p.classList.remove('v2-pop-in'); void p.offsetWidth; p.classList.add('v2-pop-in'); }
    }).observe(p, { attributes: true, attributeFilter: ['hidden'] });
  }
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

  function burst(x, y, n = 14, color) {
    for (let i = 0; i < n; i++) {
      const p = document.createElement('span');
      p.className = 'v2-burst';
      if (color) p.style.background = color;
      p.style.left = `${x}px`; p.style.top = `${y}px`;
      document.body.append(p);
      const a = (Math.PI * 2 * i) / n + Math.random() * .5;
      const d = 40 + Math.random() * 50;
      const r = Math.random() * 360;
      p.animate([
        { transform: 'translate(-50%, -50%) scale(1) rotate(0deg)', opacity: 1 },
        { transform: `translate(calc(-50% + ${Math.cos(a) * d}px), calc(-50% + ${Math.sin(a) * d + 20}px)) scale(.3) rotate(${r}deg)`, opacity: 0 },
      ], { duration: 650 + Math.random() * 300, easing: 'cubic-bezier(.15, .7, .3, 1)' }).onfinish = () => p.remove();
    }
  }
  const center = (el) => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };

  document.addEventListener('click', (e) => {
    const copy = e.target.closest('[data-copy], #shareLink');
    if (copy) burst(e.clientX, e.clientY, 16);
    const play = e.target.closest('.play');
    if (play) {
      const ring = document.createElement('span');
      ring.className = 'v2-ring';
      play.style.position = 'relative';
      play.append(ring);
      ring.addEventListener('animationend', () => ring.remove(), { once: true });
    }
    const save = e.target.closest('#save, .btn.primary');
    if (save && !copy && !e.target.closest('.hero')) burst(e.clientX, e.clientY, 10);
  });
  document.addEventListener('change', (e) => {
    const t = e.target;
    if (t.matches('.switch input[type=checkbox]') && t.checked) {
      const tr = t.parentElement.querySelector('.track') || t.parentElement;
      const [x, y] = center(tr);
      burst(x, y, 8);
    }
  });

  function tilt(el, max = 8) {
    if (el.dataset.v2tilt) return;
    el.dataset.v2tilt = '1';
    el.classList.add('v2-tilt');
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
    const shine = document.createElement('span');
    shine.className = 'v2-shine';
    el.append(shine);
    const base = getComputedStyle(el).transform === 'none' ? '' : getComputedStyle(el).transform;
    let raf = 0;
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.transition = 'transform .08s linear, box-shadow .25s';
        el.style.transform = `perspective(900px) rotateX(${(.5 - py) * max}deg) rotateY(${(px - .5) * max}deg) translateY(-4px)`;
        el.style.setProperty('--mx', `${px * 100}%`);
        el.style.setProperty('--my', `${py * 100}%`);
      });
    });
    el.addEventListener('pointerleave', () => {
      cancelAnimationFrame(raf);
      el.style.transition = 'transform .6s cubic-bezier(.34, 1.56, .64, 1), box-shadow .25s';
      el.style.transform = base;
    });
  }
  $$('.bot').forEach((b) => tilt(b, 12));
  if (page) new MutationObserver(() => $$('.mod, .stat', page).forEach((m) => tilt(m, 6))).observe(page, { childList: true });

  function magnet(el, k = .25) {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.translate = `${(e.clientX - r.left - r.width / 2) * k}px ${(e.clientY - r.top - r.height / 2) * k}px`;
    });
    el.addEventListener('pointerleave', () => {
      el.animate([{ translate: el.style.translate || '0 0' }, { translate: '0 0' }], { duration: 500, easing: 'cubic-bezier(.34, 1.56, .64, 1)' });
      el.style.translate = '0 0';
    });
  }
  $$('.hero .btn, .hero .link-hand, .gear').forEach((b) => magnet(b));

  const chars = $$('.hero h1.title .ch');
  chars.forEach((c) => c.addEventListener('animationend', () => c.classList.add('live'), { once: true }));
  const dot = $('.hero h1.title .dot');
  if (dot) dot.addEventListener('animationend', () => { const [x, y] = center(dot); burst(x, y, 18, '#fff'); }, { once: true });

  function paintIcon() {
    const acc = getComputedStyle(document.body).getPropertyValue('--accent').trim();
    const link = document.querySelector('link[rel=icon]');
    if (!acc || !link) return;
    if (!link.dataset.base) {
      fetch(link.href).then((r) => r.text()).then((svg) => { link.dataset.base = svg; paintIcon(); }).catch(() => {});
      return;
    }
    const svg = link.dataset.base.replace(/(<rect[^>]*fill=")[^"]*"/, `$1${acc}"`);
    link.href = `data:image/svg+xml,${encodeURIComponent(svg)}`;
    const meta = document.querySelector('meta[name=theme-color]');
    if (meta) meta.content = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim() || meta.content;
  }
  paintIcon();
  new MutationObserver(paintIcon).observe(document.body, { attributes: true, attributeFilter: ['data-accent', 'style'] });

  requestAnimationFrame(() => document.documentElement.classList.add('v2-ready'));
})();
