(function () {
  var D = window.DATA || {}, doc = document, html = doc.documentElement;
  function $(s, r) { return (r || doc).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); }
  function mq(q) { return !!(window.matchMedia && matchMedia(q).matches); }
  var RM = mq('(prefers-reduced-motion: reduce)'), FINE = mq('(hover:hover) and (pointer:fine)'), SMALL = mq('(max-width:900px)');
  var SAVE = !!(navigator.connection && navigator.connection.saveData);
  var ROOT = html.getAttribute('data-root') || '';
  var CDN = { three: 'https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.min.js', gltf: 'https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/loaders/GLTFLoader.js', mv: 'https://cdn.jsdelivr.net/npm/@google/model-viewer@4/dist/model-viewer.min.js' };
  function el(t, c, x) { var e = doc.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function slug(s) { return String(s).toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 72).replace(/-+$/, ''); }
  function noteURL(n) { return ROOT + 'notes/' + slug(n.title) + '.html'; }
  var loaded = {};
  function loadScript(src, module) {
    if (loaded[src]) return loaded[src];
    return (loaded[src] = new Promise(function (ok, no) { var s = doc.createElement('script'); if (module) s.type = 'module'; s.src = src; s.onload = ok; s.onerror = function () { delete loaded[src]; no(); }; doc.head.appendChild(s); }));
  }
  var notes = (D.notes || []).slice().sort(function (a, b) { return b.createdAt.localeCompare(a.createdAt); });

  /* ---------- renderers: the same code fills the page and pre-renders the HTML ---------- */
  var RENDER = {
    practice: function (box) {
      (D.practice || []).forEach(function (w, i) {
        var c = el('article', 'pcard dimmed'); c.setAttribute('data-r', ''); c.style.setProperty('--dl', (i % 3 * 0.05) + 's');
        if (w.dims) { var dl = el('span', 'dimline'); dl.setAttribute('aria-hidden', 'true'); dl.appendChild(el('i')); dl.appendChild(el('em', '', w.dims)); c.appendChild(dl); }
        var v = el('div', 'pv');
        if (w.drawing) { var im = el('img'); im.src = w.drawing; im.alt = 'Line drawing of the ' + w.title; im.loading = 'lazy'; im.width = 300; im.height = 300; v.appendChild(im); }
        else { v.classList.add('ph'); v.innerHTML = '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 6v36M6 24h36"/><circle cx="24" cy="24" r="11"/></svg>'; v.appendChild(el('span', 'mono', w.doc ? 'PDF, ' + (w.dims || '') : '3D model')); }
        c.appendChild(v);
        var m = el('div', 'pm'); m.appendChild(el('h3', '', w.title)); m.appendChild(el('p', 'mono', w.tool));
        var sk = el('p', 'skill'); sk.textContent = w.skill || ''; m.appendChild(sk);
        if (w.model) { var b = el('button', 'btn sm', 'Rotate in 3D'); b.type = 'button'; b.setAttribute('data-open-model', w.model); b.setAttribute('data-title', w.title); m.appendChild(b); }
        else if (w.doc) { var a = el('a', 'btn sm', 'Open PDF'); a.href = w.doc; a.target = '_blank'; a.rel = 'noopener'; m.appendChild(a); }
        c.appendChild(m); box.appendChild(c);
      });
    },
    certs: function (box) {
      (D.certs || []).forEach(function (c) {
        var li = el('li'), l = el('span'); l.appendChild(doc.createTextNode(c.title + ', ' + c.issuer + ' '));
        if (c.file) { var a = el('a', '', 'View'); a.href = c.file; a.target = '_blank'; a.rel = 'noopener'; a.setAttribute('aria-label', 'View certificate: ' + c.title); l.appendChild(a); }
        li.appendChild(l); li.appendChild(el('span', '', c.date)); box.appendChild(li);
      });
    },
    notes: function (box, topic) {
      var lim = +(box.getAttribute('data-limit') || 0);
      notes.filter(function (n) { return !topic || topic === 'All' || n.topic === topic; }).slice(0, lim || 99).forEach(function (n, i) {
        var a = el('a', 'ncard'); a.href = noteURL(n); a.setAttribute('data-r', ''); a.style.setProperty('--dl', (i % 3 * 0.05) + 's');
        a.appendChild(el('span', 'tp', n.topic)); a.appendChild(el('h3', '', n.title)); a.appendChild(el('p', '', n.summary));
        var f = el('div', 'ft'); f.appendChild(el('span', '', n.readTime + ' read')); f.appendChild(el('b', '', 'Read')); a.appendChild(f); box.appendChild(a);
      });
    },
    log: function (box) {
      var LBL = { done: 'Done', now: 'In progress', next: 'Next' }, L = D.roamlog || [];
      L.forEach(function (x, i) {
        var li = el('li', 'li ' + x.status); li.setAttribute('data-r', ''); li.style.setProperty('--dl', (i % 4 * 0.05) + 's');
        li.appendChild(el('span', 'st', LBL[x.status] || x.status)); var b = el('div'); b.appendChild(el('h3', '', x.title)); b.appendChild(el('p', '', x.text)); li.appendChild(b); box.appendChild(li);
      });
      box.style.setProperty('--fill', (L.filter(function (x) { return x.status === 'done'; }).length / Math.max(1, L.length) * 100) + '%');
    },
    pmilist: function (box) {
      (D.pmi || []).forEach(function (p) {
        var f = el('figure', 'cmp toggle'), off = el('img'), on = el('img', 'top'); off.src = p.off; off.alt = p.title + ', model without PMI'; on.src = p.on; on.alt = p.title + ', model with PMI'; off.loading = on.loading = 'lazy';
        f.appendChild(off); f.appendChild(on); box.appendChild(f);
        var bar = el('div', 'cmpbar'); bar.appendChild(el('p', 'mono', p.title + (p.note ? '. ' + p.note : '')));
        var b = el('button', 'btn sm', 'Hide PMI'); b.type = 'button'; b.setAttribute('aria-pressed', 'true'); b.setAttribute('data-pmi', ''); bar.appendChild(b); box.appendChild(bar);
      });
    },
    remlist: function (box) {
      (D.remaster || []).forEach(function (p) {
        var f = el('figure', 'cmp'), after = el('img'), before = el('img', 'top'); after.src = p.after; after.alt = p.title + ', rebuilt as a parametric NX model'; before.src = p.before; before.alt = p.title + ', imported STEP solid'; after.loading = before.loading = 'lazy';
        var r = el('input'); r.type = 'range'; r.min = 0; r.max = 100; r.value = 50; r.setAttribute('aria-label', 'Compare STEP import and parametric model'); r.setAttribute('data-cmp', '');
        f.appendChild(after); f.appendChild(before); f.appendChild(r); box.appendChild(f);
        var bar = el('div', 'cmpbar'); bar.appendChild(el('span', 'mono', 'STEP import')); bar.appendChild(el('p', 'mono', p.title + (p.note ? '. ' + p.note : ''))); bar.appendChild(el('span', 'mono', 'Parametric NX')); box.appendChild(bar);
      });
    },
    sheetlist: function (box) {
      (D.drawings || []).forEach(function (d, i) { var b = el('button', 'btn sm', d.title); b.type = 'button'; b.setAttribute('data-sheet', i); b.setAttribute('aria-pressed', i === 0 ? 'true' : 'false'); box.appendChild(b); });
    }
  };
  var SLOT = { pmilist: 'pmi', remlist: 'remaster', sheetlist: 'drawings' };
  function render(name, box) { box.innerHTML = ''; RENDER[name](box); }
  /* used by tools/prerender.py: returns the markup each list renders to */
  window.VB = { html: function (name) { var b = el('div'); if (name === 'notes') b.setAttribute('data-limit', '3'); if (name === 'notesAll') name = 'notes'; RENDER[name](b); return b.innerHTML; }, slug: slug, noteURL: noteURL, notes: notes, renderBody: function (t, n) { renderBody(t, n); } };

  var BOX = { practice: '#pgrid', certs: '#certs', notes: '#ngrid', log: '.log', pmilist: '#pmilist', remlist: '#remlist', sheetlist: '#sheetlist' };
  Object.keys(BOX).forEach(function (k) {
    var box = $(BOX[k]); if (!box) return;
    if (SLOT[k]) { var has = (D[SLOT[k]] || []).length; var sec = box.closest('section'); if (sec) sec.hidden = !has; if (!has) return; }
    render(k, box);
  });

  /* ---------- reveal, nav, hero drawing ---------- */
  var io = 'IntersectionObserver' in window && !RM ? new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: 0.1, rootMargin: '0px 0px -5% 0px' }) : null;
  function watch(root) { $$('[data-r]:not(.in), [data-line]:not(.in)', root).forEach(function (e) { if (io) io.observe(e); else e.classList.add('in'); }); }
  requestAnimationFrame(function () { requestAnimationFrame(function () { html.classList.add('drawn'); }); });

  var bar = $('.progress'), links = $$('.links a[href^="#"]');
  var secs = links.map(function (a) { return $(a.getAttribute('href')); });
  function onScroll() {
    var y = window.scrollY, h = doc.documentElement.scrollHeight - innerHeight;
    html.classList.toggle('scrolled', y > 20);
    if (bar) bar.style.transform = 'scaleX(' + (h > 0 ? y / h : 0) + ')';
    var cur = -1; secs.forEach(function (s, i) { if (s && !s.hidden && s.getBoundingClientRect().top < innerHeight * 0.4) cur = i; });
    links.forEach(function (a, i) { a.classList.toggle('on', i === cur); if (i === cur) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    story();
  }
  var mb = $('.menu-btn');
  function closeMenu() { html.classList.remove('menu-open'); if (mb) { mb.textContent = 'Menu'; mb.setAttribute('aria-expanded', 'false'); } }
  if (mb) {
    mb.addEventListener('click', function () { var o = html.classList.toggle('menu-open'); mb.textContent = o ? 'Close' : 'Menu'; mb.setAttribute('aria-expanded', o); });
    $$('.menu a').forEach(function (a) { a.addEventListener('click', closeMenu); });
    doc.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
  }

  /* counters: the HTML holds the real number; count up to it once it is on screen */
  function count(e) {
    var to = parseFloat(e.getAttribute('data-count')), dec = (e.getAttribute('data-count').split('.')[1] || '').length, t0 = null;
    if (RM || isNaN(to)) return;
    (function step(t) { if (!t0) t0 = t; var k = Math.min(1, (t - t0) / 400), v = to * (1 - Math.pow(1 - k, 3)); e.textContent = v.toFixed(dec); if (k < 1) requestAnimationFrame(step); else e.textContent = to.toFixed(dec); })(performance.now());
  }
  var cio = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { count(x.target); cio.unobserve(x.target); } }); }, { threshold: 0.6 }) : null;
  $$('[data-count]').forEach(function (e) { if (cio && e.getBoundingClientRect().top > innerHeight) cio.observe(e); });

  /* ---------- 3D model dialog: model-viewer loads only when someone asks for a model ---------- */
  var dlg = $('#viewer'), mv = null;
  function openModel(title, src) {
    if (!dlg) { window.open(src, '_blank'); return; }
    $('h3', dlg).textContent = title; var st = $('.status', dlg); if (st) { st.textContent = 'Loading the 3D model'; st.hidden = false; }
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', ''); requestAnimationFrame(function () { dlg.classList.add('show'); });
    loadScript(CDN.mv, true).then(function () {
      if (!mv) {
        mv = doc.createElement('model-viewer');
        [['camera-controls', ''], ['auto-rotate', ''], ['rotation-per-second', '12deg'], ['environment-image', 'neutral'], ['exposure', '1.1'], ['shadow-intensity', '1'], ['interaction-prompt', 'none']].forEach(function (a) { mv.setAttribute(a[0], a[1]); });
        mv.addEventListener('load', function () { if (st) st.hidden = true; });
        mv.addEventListener('error', function () { if (st) st.textContent = 'The model could not load. Try again on a stronger connection.'; });
        dlg.insertBefore(mv, $('.hint', dlg));
      }
      mv.setAttribute('alt', '3D model of ' + title); mv.setAttribute('src', src);
    }, function () { if (st) st.textContent = 'The 3D viewer could not load. Check your connection and try again.'; });
  }
  function closeModel() { dlg.classList.remove('show'); setTimeout(function () { if (dlg.close) dlg.close(); else dlg.removeAttribute('open'); }, 200); }
  if (dlg) { $('.close', dlg).addEventListener('click', closeModel); dlg.addEventListener('click', function (e) { if (e.target === dlg) closeModel(); }); }

  doc.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target : e.target.parentNode;
    var b = t.closest('[data-open-model]'); if (b) { openModel(b.getAttribute('data-title'), b.getAttribute('data-open-model')); return; }
    var p = t.closest('[data-pmi]'); if (p) { var f = p.parentNode.previousElementSibling, on = p.getAttribute('aria-pressed') !== 'true'; p.setAttribute('aria-pressed', on); p.textContent = on ? 'Hide PMI' : 'Show PMI'; f.style.setProperty('--on', on ? 1 : 0); return; }
    var s = t.closest('[data-sheet]'); if (s) { showSheet(+s.getAttribute('data-sheet')); return; }
  });
  doc.addEventListener('input', function (e) { if (e.target.hasAttribute && e.target.hasAttribute('data-cmp')) e.target.parentNode.style.setProperty('--k', e.target.value + '%'); });

  /* ---------- drawing sheets: pan and zoom ---------- */
  var sv = $('#sheetview'), S = { s: 1, x: 0, y: 0, img: null, fit: 1 };
  function applyS() { if (S.img) S.img.style.transform = 'translate(' + S.x + 'px,' + S.y + 'px) scale(' + S.s + ')'; }
  function fitS() { if (!S.img || !S.img.naturalWidth) return; var W = sv.clientWidth, H = sv.clientHeight, w = S.img.naturalWidth, h = S.img.naturalHeight; S.fit = S.s = Math.min(W / w, H / h); S.x = (W - w * S.s) / 2; S.y = (H - h * S.s) / 2; applyS(); }
  function zoomAt(k, cx, cy) { var ns = clamp(S.s * k, S.fit, S.fit * 12); S.x = cx - (cx - S.x) * ns / S.s; S.y = cy - (cy - S.y) * ns / S.s; S.s = ns; applyS(); }
  function showSheet(i) {
    var d = (D.drawings || [])[i]; if (!d || !sv) return;
    $$('[data-sheet]').forEach(function (b) { b.setAttribute('aria-pressed', +b.getAttribute('data-sheet') === i ? 'true' : 'false'); });
    if (S.img) S.img.remove(); S.img = el('img'); S.img.alt = d.title + (d.note ? '. ' + d.note : ''); S.img.draggable = false; S.img.onload = fitS; S.img.src = d.src; sv.appendChild(S.img);
  }
  if (sv && (D.drawings || []).length) {
    showSheet(0); window.addEventListener('resize', fitS);
    var pts = new Map(), last = null;
    sv.addEventListener('wheel', function (e) { e.preventDefault(); var r = sv.getBoundingClientRect(); zoomAt(e.deltaY < 0 ? 1.15 : 1 / 1.15, e.clientX - r.left, e.clientY - r.top); }, { passive: false });
    sv.addEventListener('pointerdown', function (e) { if (e.target.closest('button')) return; sv.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); last = null; });
    sv.addEventListener('pointermove', function (e) {
      if (!pts.has(e.pointerId)) return; var p0 = pts.get(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]);
      if (pts.size === 1) { S.x += e.clientX - p0[0]; S.y += e.clientY - p0[1]; applyS(); }
      else if (pts.size === 2) { var a = Array.from(pts.values()), d = Math.hypot(a[0][0] - a[1][0], a[0][1] - a[1][1]), r = sv.getBoundingClientRect(); if (last) zoomAt(d / last, (a[0][0] + a[1][0]) / 2 - r.left, (a[0][1] + a[1][1]) / 2 - r.top); last = d; }
    });
    ['pointerup', 'pointercancel'].forEach(function (n) { sv.addEventListener(n, function (e) { pts.delete(e.pointerId); last = null; }); });
    $$('[data-z]', sv).forEach(function (b) { b.addEventListener('click', function () { var z = +b.getAttribute('data-z'); if (!z) fitS(); else zoomAt(z > 0 ? 1.4 : 1 / 1.4, sv.clientWidth / 2, sv.clientHeight / 2); }); });
  }

  /* ---------- Hydration Puck: 3D on demand, explodes as you scroll, section cut ---------- */
  var pv = $('#puckview'), pc = $('#puck3d'), steps = $$('.cstep'), pstate = pv ? $('.state', pv) : null, cutIn = pv ? $('.cut input', pv) : null, live = false, loading = false;
  function setState(t) { if (pstate && pstate.textContent !== t) pstate.textContent = t; }
  function goLive() {
    if (live || loading || !pc) return; loading = true; setState('Loading 3D');
    loadScript(CDN.three).then(function () { return loadScript(CDN.gltf); }).then(function () { return loadScript(ROOT + 'js/puck3d.js'); }).then(function () {
      pc.addEventListener('puckready', function () { live = true; pv.classList.add('live'); story(); });
      if (!window.Puck3D || !window.Puck3D(pc)) throw 0;
    }).catch(function () { loading = false; setState('3D view unavailable here'); });
  }
  if (pv) {
    var tap = $('.tap', pv); if (tap) tap.addEventListener('click', goLive);
    if (!SMALL && !SAVE && 'IntersectionObserver' in window) { var lio = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { goLive(); lio.disconnect(); } }, { rootMargin: '500px 0px' }); lio.observe(pv); }
    if (cutIn) cutIn.addEventListener('input', function () { pc.setAttribute('data-cut', (cutIn.value / 100).toFixed(2)); story(); });
  }
  function story() {
    if (!pv || !steps.length) return;
    var top = SMALL ? pv.getBoundingClientRect().bottom : 0, mid = (top + innerHeight) / 2;
    var P = steps.map(function (s) { var r = s.getBoundingClientRect(); return { y: r.top + r.height / 2, e: +s.getAttribute('data-explode') || 0, o: s.getAttribute('data-orbit') }; });
    var e = P[0].e, near = P[0], best = 1e9;
    if (mid >= P[P.length - 1].y) e = P[P.length - 1].e;
    else for (var i = 0; i < P.length - 1; i++) if (mid >= P[i].y && mid < P[i + 1].y) { var t = (mid - P[i].y) / (P[i + 1].y - P[i].y); t = t * t * (3 - 2 * t); e = P[i].e + (P[i + 1].e - P[i].e) * t; }
    P.forEach(function (p) { var d = Math.abs(p.y - mid); if (d < best) { best = d; near = p; } });
    pc.setAttribute('data-explode', e.toFixed(3)); if (near.o) pc.setAttribute('data-orbit', near.o);
    pv.classList.toggle('exploded', e > 0.5);
    var cut = cutIn && +cutIn.value > 0;
    if (live) setState(cut ? 'Section view' : e > 0.5 ? 'Exploded view' : e > 0.05 ? 'Separating parts' : 'Assembled');
    else if (!loading) setState(e > 0.5 ? 'Exploded view' : 'Assembled');
  }

  /* ---------- copy email ---------- */
  var toast = $('.toast'), tt = 0;
  function say(m) { if (!toast) return; toast.textContent = m; toast.classList.add('on'); clearTimeout(tt); tt = setTimeout(function () { toast.classList.remove('on'); }, 2000); }
  $$('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      var v = b.getAttribute('data-copy');
      function ok() { say('Email copied'); b.classList.add('done'); setTimeout(function () { b.classList.remove('done'); }, 1600); }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(v).then(ok, function () { location.href = 'mailto:' + v; });
      else location.href = 'mailto:' + v;
    });
  });

  /* ---------- notes page tabs ---------- */
  var tabs = $('#tabs'), ng = $('#ngrid');
  if (tabs && ng) {
    var topic = 'All';
    ['All'].concat(Array.from(new Set(notes.map(function (n) { return n.topic; })))).forEach(function (t) {
      var b = el('button', '', t); b.type = 'button'; b.setAttribute('aria-pressed', t === topic);
      b.addEventListener('click', function () { topic = t; ng.innerHTML = ''; RENDER.notes(ng, topic); watch(ng); $$('button', tabs).forEach(function (x) { x.setAttribute('aria-pressed', x.textContent === topic); }); });
      tabs.appendChild(b);
    });
  }

  /* ---------- single note: old note.html#id links go to the note's own page ---------- */
  var art = $('#note');
  if (art && !art.hasAttribute('data-static')) {
    var id = location.hash.slice(1), n = notes.filter(function (x) { return x.id === id; })[0] || notes[0];
    if (n && !/prerender/.test(location.search)) location.replace(noteURL(n));
    else if (n) {
      doc.title = n.title + ' | Vikas Budda';
      $('.tp', art).textContent = n.topic; $('h1', art).textContent = n.title; $('.by', art).textContent = new Date(n.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) + ', ' + n.readTime + ' read';
      var bd = $('.body', art); bd.innerHTML = ''; renderBody(n.body, bd);
      var k = notes.indexOf(n), nx = notes[(k + 1) % notes.length], na = $('.nextn', art); na.href = noteURL(nx); $('b', na).textContent = nx.title;
    }
  }
  function fig(key) { var f = (window.FIGS || {})[key]; if (!f) return null; var e = el('figure', 'fig'), s = el('div', 'fig-scroll'); s.innerHTML = f.svg; e.appendChild(s); var c = el('figcaption'); c.appendChild(el('b', '', f.caption[0])); c.appendChild(doc.createTextNode(f.caption[1] || '')); e.appendChild(c); return e; }
  function inl(t, n) { String(t).split(/(`[^`]+`|\*\*[^*]+\*\*)/).forEach(function (p) { if (p.length > 2 && p[0] === '`' && p[p.length - 1] === '`') n.appendChild(el('code', '', p.slice(1, -1))); else if (/^\*\*[^*]+\*\*$/.test(p)) n.appendChild(el('strong', '', p.slice(2, -2))); else if (p) n.appendChild(doc.createTextNode(p)); }); }
  function renderBody(text, T) {
    String(text || '').replace(/\r\n/g, '\n').split(/\n{2,}/).forEach(function (blk) {
      var L = blk.split('\n').filter(function (l) { return l.trim(); }); if (!L.length) return;
      var fm = L.length === 1 && L[0].trim().match(/^\[fig:([a-z0-9-]+)\]$/); if (fm) { var f = fig(fm[1]); if (f) T.appendChild(f); return; }
      if (L.length > 1 && L.every(function (l) { return l.trim()[0] === '|'; })) {
        var rows = L.map(function (l) { return l.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(function (c) { return c.trim(); }); }).filter(function (c) { return !c.every(function (x) { return /^:?-{2,}:?$/.test(x); }); });
        var w = el('div', 'table-wrap'), tb = el('table', 'data-table'), th = el('thead'), hr = el('tr'); rows[0].forEach(function (c) { var h = el('th'); inl(c, h); hr.appendChild(h); }); th.appendChild(hr); tb.appendChild(th);
        var bd = el('tbody'); rows.slice(1).forEach(function (r) { var tr = el('tr'); r.forEach(function (c) { var td = el('td'); inl(c, td); tr.appendChild(td); }); bd.appendChild(tr); }); tb.appendChild(bd); w.appendChild(tb); T.appendChild(w); return;
      }
      if (L.every(function (l) { return /^\s*[-*]\s+/.test(l); })) { var ul = el('ul'); L.forEach(function (l) { var li = el('li'); inl(l.replace(/^\s*[-*]\s+/, ''), li); ul.appendChild(li); }); T.appendChild(ul); return; }
      if (/^\s*#{2,3}\s+/.test(L[0])) { T.appendChild(el('h2', '', L[0].replace(/^\s*#{2,3}\s+/, ''))); L.slice(1).forEach(function (l) { var p = el('p'); inl(l, p); T.appendChild(p); }); return; }
      var p = el('p'); inl(L.join(' '), p); T.appendChild(p);
    });
  }

  /* ---------- VIX page extras ---------- */
  $$('[data-glow]').forEach(function (c) { c.addEventListener('pointermove', function (e) { var r = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px'); }); });
  $$('[data-stagger]').forEach(function (p) { var st = Math.min(0.06, parseFloat(p.getAttribute('data-stagger')) || 0.05); Array.prototype.forEach.call(p.children, function (c, i) { if (!c.hasAttribute('data-r')) c.setAttribute('data-r', ''); c.style.setProperty('--dl', (i % 4 * st) + 's'); }); });
  var mouse = { x: innerWidth / 2, y: innerHeight / 2 };
  var ec = $('.eyecur');
  if (ec && FINE && !RM) {
    html.classList.add('eyes');
    var ex = mouse.x, ey = mouse.y, vx = 0, shown = false;
    window.addEventListener('pointermove', function (e) { mouse.x = e.clientX; mouse.y = e.clientY; if (e.pointerType !== 'mouse') return; if (!shown) { shown = true; ec.classList.add('on'); ex = e.clientX; ey = e.clientY; } var t = e.target; ec.classList.toggle('hov', !!(t.closest && t.closest('a,button,[data-open-model],.pad,.card,.hcard,summary,label'))); }, { passive: true });
    doc.addEventListener('mouseout', function (e) { if (!e.relatedTarget) { ec.classList.remove('on'); shown = false; } });
    window.addEventListener('pointerdown', function () { ec.classList.add('blink'); setTimeout(function () { ec.classList.remove('blink'); }, 160); });
    (function eloop() { var nx = ex + (mouse.x - ex) * 0.5, ny = ey + (mouse.y - ey) * 0.5; vx += ((nx - ex) - vx) * 0.25; ex = nx; ey = ny; ec.style.transform = 'translate(' + ex + 'px,' + ey + 'px) skewX(' + clamp(-vx * 1.2, -18, 18) + 'deg)'; requestAnimationFrame(eloop); })();
  }

  window.addEventListener('scroll', onScroll, { passive: true }); window.addEventListener('resize', onScroll); onScroll();
  watch(doc);
  html.classList.add('ready');
  var y = $('#year'); if (y) y.textContent = new Date().getFullYear();
})();
