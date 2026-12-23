(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const OUT = 'cubic-bezier(.22, 1, .36, 1)';
  const replay = (n, cls) => { n.classList.remove(cls); void n.offsetWidth; n.classList.add(cls); };

  function enter(nodes, step = 35, max = 10) {
    nodes.forEach((n, i) => {
      if (!(n instanceof HTMLElement)) return;
      n.style.setProperty('--v2-d', `${Math.min(i, max) * step}ms`);
      replay(n, 'v2-enter');
      n.addEventListener('animationend', () => n.classList.remove('v2-enter'), { once: true });
    });
  }

  function countUp(el) {
    const final = el.textContent;
    if (!/^\s*\d[\d.,\s]*$/.test(final)) return;
    const end = Number(final.replace(/\D/g, ''));
    if (!end) return;
    const t0 = performance.now(), dur = Math.min(800, 300 + end * 3);
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / dur);
      if (p < 1) { el.textContent = String(Math.round(end * (1 - Math.pow(1 - p, 3)))); requestAnimationFrame(tick); }
      else el.textContent = final;
    };
    requestAnimationFrame(tick);
  }

  function watchList(list) {
    if (!list || list.dataset.v2) return;
    list.dataset.v2 = '1';
    let seen = null;
    const keys = () => {
      const count = new Map();
      return [...list.children].map((li) => {
        let k = li.dataset.id;
        if (!k) {
          const c = li.cloneNode(true);
          c.querySelectorAll('.idx, .when, .d, .acts').forEach((x) => x.remove());
          k = c.textContent.trim().slice(0, 160);
        }
        const n = (count.get(k) || 0) + 1;
        count.set(k, n);
        return [`${k}#${n}`, li];
      });
    };
    const snap = () => new Map(keys().map(([k, li]) => [k, li.offsetTop]));
    const run = () => {
      const now = keys();
      if (!seen) { seen = snap(); return; }
      const fresh = [];
      for (const [k, li] of now) {
        if (!seen.has(k)) { fresh.push(li); continue; }
        const dy = seen.get(k) - li.offsetTop;
        if (dy && Math.abs(dy) < 2000) li.animate([{ transform: `translateY(${dy}px)` }, { transform: 'none' }], { duration: 320, easing: OUT });
      }
      if (fresh.length && (fresh.length < now.length || seen.size === 0)) enter(fresh, 30, 8);
      seen = snap();
    };
    new MutationObserver(run).observe(list, { childList: true });
    run();
  }

  function slider(bar, activeSel) {
    if (!bar) return;
    const mark = document.createElement('span');
    mark.className = 'v2-mark';
    bar.classList.add('v2-has-mark');
    bar.prepend(mark);
    let first = true;
    const place = () => {
      const on = $(activeSel, bar);
      if (!on || !on.offsetWidth) { mark.style.opacity = '0'; first = true; return; }
      mark.style.transition = first ? 'none' : '';
      mark.style.opacity = '1';
      mark.style.width = `${on.offsetWidth}px`;
      mark.style.height = `${on.offsetHeight}px`;
      mark.style.transform = `translate(${on.offsetLeft}px, ${on.offsetTop}px)`;
      first = false;
    };
    new MutationObserver(place).observe(bar, { attributes: true, subtree: true, attributeFilter: ['class'] });
    new ResizeObserver(place).observe(bar);
    document.fonts?.ready.then(place);
    place();
  }
  slider($('#segBot'), 'button.on');
  slider($('#segOs'), 'button.on');
  slider($('.side .tabs'), '.tab.active');

  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-copy]');
    if (!b) return;
    replay(b, 'v2-press');
    setTimeout(() => {
      if (!/Kopiert/.test(b.textContent)) return;
      b.innerHTML = '<svg class="v2-check" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>Kopiert';
    }, 0);
  });

  const page = $('#page');
  if (page) {
    let lastTitle = '';
    new MutationObserver(() => {
      const title = $('.page-head h1', page)?.textContent || '';
      if (!title || title === lastTitle) return;
      lastTitle = title;
      enter([...page.children], 40, 8);
      $$('.stat b', page).forEach(countUp);
    }).observe(page, { childList: true });
  }

  ['#queueList', '#historyList', '#activityList', '#resultList', '#playlistList', '#plList', '#plTracks']
    .forEach((s) => watchList($(s)));

  const cover = $('#cover');
  if (cover) cover.addEventListener('load', () => replay(cover, 'v2-cover'));

  const title = $('#title');
  if (title) {
    let last = title.textContent;
    new MutationObserver(() => {
      if (title.textContent === last) return;
      last = title.textContent;
      [title, $('#artist'), $('#requester')].forEach((n) => n && replay(n, 'v2-swap'));
    }).observe(title, { childList: true, characterData: true, subtree: true });
  }

  const playBtn = $('#btnPlay');
  if (playBtn) {
    let lastIcon = playBtn.innerHTML;
    new MutationObserver(() => {
      if (playBtn.innerHTML === lastIcon) return;
      lastIcon = playBtn.innerHTML;
      const svg = $('svg', playBtn);
      if (svg) replay(svg, 'v2-icon');
    }).observe(playBtn, { childList: true });
  }

  const pos = $('#pos'), wrap = $('.cover-wrap');
  if (pos && wrap) {
    const eq = document.createElement('span');
    eq.className = 'v2-eq';
    eq.setAttribute('aria-hidden', 'true');
    eq.innerHTML = '<i></i><i></i><i></i>';
    wrap.append(eq);
    let lastPos = pos.textContent, moved = 0;
    new MutationObserver(() => {
      if (pos.textContent !== lastPos) { lastPos = pos.textContent; moved = Date.now(); }
    }).observe(pos, { childList: true, characterData: true, subtree: true });
    setInterval(() => eq.classList.toggle('on', Date.now() - moved < 1600 && !$('#coverBox').hidden), 400);
  }

  const toast = $('#toast') || $('.toast');
  if (toast) {
    let lastText = '';
    new MutationObserver(() => {
      if (toast.hidden) { lastText = ''; return; }
      if (toast.textContent === lastText && toast.classList.contains('v2-toast')) return;
      lastText = toast.textContent;
      replay(toast, 'v2-toast');
    }).observe(toast, { attributes: true, attributeFilter: ['hidden'], childList: true, characterData: true, subtree: true });
  }

  for (const v of $$('#app, .mview, #gate, #shell')) {
    new MutationObserver(() => {
      if (!v.hidden) enter([...v.children].filter((c) => !c.hidden && c.offsetParent !== null), 30, 4);
    }).observe(v, { attributes: true, attributeFilter: ['hidden'] });
  }
  for (const p of $$('.settings-pop, .settings, .pop, #results')) {
    new MutationObserver(() => { if (!p.hidden) replay(p, 'v2-pop-in'); })
      .observe(p, { attributes: true, attributeFilter: ['hidden'] });
  }

  const reveal = $$('.reveal');
  if (reveal.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => {
      for (const e of es) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveal.forEach((n) => io.observe(n));
  }

  function paintIcon() {
    const acc = getComputedStyle(document.body).getPropertyValue('--accent').trim();
    const link = $('link[rel=icon]');
    if (!acc || !link) return;
    if (!link.dataset.base) {
      if (link.href.startsWith('data:')) return;
      fetch(link.href).then((r) => r.text()).then((svg) => { link.dataset.base = svg; paintIcon(); }).catch(() => {});
      return;
    }
    link.href = `data:image/svg+xml,${encodeURIComponent(link.dataset.base.replace(/(<rect[^>]*fill=")[^"]*"/, `$1${acc}"`))}`;
  }
  paintIcon();
  new MutationObserver(paintIcon).observe(document.body, { attributes: true, attributeFilter: ['data-accent'] });
})();
