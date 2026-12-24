/* Frontier's End Wiki — dünya haritası görüntüleyici
   ------------------------------------------------------------
   Döşeme piramidi (assets/map/<düzey>/<x>-<y>.webp; oyundan üretilir: dustbound, node tools/wiki-map.js) ve üstünde
   iki dilli, tıklanabilir işaretler (assets/data/map.js). En küçük düzey (tek döşeme) her zaman altta durur; görünen
   düzeyin döşemeleri yalnızca ekranda kalan kısım için yüklenir. Konumlar dünya karosu cinsindendir (0..world).
   Gezinme: sürükle, tekerlek, iki parmak, çift tık, düğmeler; odaklıyken + − 0 ve ok tuşları.
   Spoiler: varsayılan olarak yalnız kasabalar görünür. Sol üstteki SPOILER düğmesi (ya da S tuşu) önemli yerleri,
   yol hikâyesi duraklarını, mezarlıkları, çiftlikleri, kampları ve mülkleri açar; tercih tarayıcıda hatırlanır.
   "Haritada göster" ile gelinen işaret spoiler kapalıyken de görünür. */
(function (root) {
  'use strict';
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const SVG = {
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    fit: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    full: '<path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/><rect x="8" y="8" width="8" height="8" rx="1"/>',
    eye: '<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    eyeOff: '<path d="M3 3l18 18M10.6 6.1A10 10 0 0 1 12 5.5c6.4 0 10 6.5 10 6.5a17 17 0 0 1-3.2 3.9M6.6 7.1C3.8 8.9 2 12 2 12s3.6 6.5 10 6.5a9.6 9.6 0 0 0 4.4-1"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
  };
  const KEY = 'fe-wiki-map-spoiler';
  const store = { get() { try { return localStorage.getItem(KEY) === '1'; } catch (x) { return false; } }, set(v) { try { localStorage.setItem(KEY, v ? '1' : '0'); } catch (x) { /* yok */ } } };
  const btn = (k, label) => `<button type="button" data-z="${k}" aria-label="${esc(label)}" title="${esc(label)}"><svg viewBox="0 0 24 24" aria-hidden="true">${SVG[k]}</svg></button>`;

  /* el: kapsayıcı; D: WIKI_MAP; o: { lang, ui: { label, zoomIn, zoomOut, fit, full, spoiler, spoilerOn, spoilerOff }, focus, base } */
  function mount(el, D, o) {
    const lang = o.lang, T = D.tiles, WN = D.world, Z = T.levels - 1, base = (o.base || '') + T.path;
    const P = (z) => T.sizes[z] / WN;                       // düzeyde karo başına piksel
    const src = (z, x, y) => `${base}/${z}/${x}-${y}.${T.ext}`;
    el.innerHTML = `<div class="wm" tabindex="0" role="application" aria-roledescription="map" aria-label="${esc(o.ui.label)}">
      <img class="wm-base" alt="" draggable="false" src="${src(0, 0, 0)}" width="${T.sizes[0]}" height="${T.sizes[0]}">
      <div class="wm-tiles"></div><div class="wm-marks"></div>
      <div class="wm-ctl">${btn('plus', o.ui.zoomIn)}${btn('minus', o.ui.zoomOut)}${btn('fit', o.ui.fit)}${document.fullscreenEnabled ? btn('full', o.ui.full) : ''}</div>
      <button type="button" class="wm-spoil" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"></svg><span class="wm-spoil-t">${esc(o.ui.spoiler || 'SPOILER')}</span><span class="wm-spoil-s"></span></button>
    </div>`;
    const box = el.querySelector('.wm'), baseImg = box.querySelector('.wm-base'), layer = box.querySelector('.wm-tiles'), marksEl = box.querySelector('.wm-marks');
    const spoilBtn = box.querySelector('.wm-spoil');

    /* işaretler */
    const icon = (k) => D.icons[k] ? `<img alt="" src="data:image/svg+xml;charset=utf-8,${encodeURIComponent(D.icons[k])}">` : '';
    const marks = D.marks.map(m => {
      const a = document.createElement('a');
      const sp = m.spoiler !== undefined ? !!m.spoiler : m.kind !== 'town';
      a.className = `wm-m wm-${m.kind === 'town' ? 'town' : 'poi'} wm-k-${m.kind}${m.sz ? ' wm-sz-' + m.sz : ''}${sp ? ' wm-sp' : ''}`;
      a.href = '#/a/' + m.link;
      a.dataset.link = m.link;
      const name = m.n[lang] || m.n.tr;
      // yol hikâyesi durağı: öykünün adı ve kaçıncı sayfa olduğu ipucunda
      const sub = m.story ? `${m.story[lang] || m.story.tr} · ${m.step}/4` : '';
      a.setAttribute('aria-label', sub ? `${name} (${sub})` : name);
      if (sub) a.title = sub;
      a.innerHTML = m.kind === 'town' ? `<span class="wm-dot"></span><span class="wm-lb">${esc(name)}</span>` : `<span class="wm-ic">${icon(m.icon)}</span><span class="wm-lb">${esc(name)}</span>`;
      marksEl.appendChild(a);
      return { m, el: a };
    });

    /* spoiler: kasaba dışındaki işaretler düğmeyle açılır */
    let spoil = false;
    function setSpoil(v, save) {
      spoil = !!v;
      box.classList.toggle('wm-nospoil', !spoil);
      spoilBtn.setAttribute('aria-pressed', spoil ? 'true' : 'false');
      spoilBtn.classList.toggle('on', spoil);
      spoilBtn.querySelector('svg').innerHTML = spoil ? SVG.eye : SVG.eyeOff;
      spoilBtn.querySelector('.wm-spoil-s').textContent = spoil ? (o.ui.spoilerOn || '') : (o.ui.spoilerOff || '');
      spoilBtn.title = spoil ? (o.ui.spoilerOn || '') : (o.ui.spoilerOff || '');
      if (save) store.set(spoil);
    }
    setSpoil(o.spoiler !== undefined ? o.spoiler : store.get(), false);
    spoilBtn.addEventListener('click', () => setSpoil(!spoil, true));

    /* görünüm: k ekran pikseli / dünya karosu, (cx, cy) ekranın ortasındaki dünya noktası */
    let road = null, W = 1, H = 1, k = 0.2, cx = WN / 2, cy = WN / 2, kFit = 0.2, raf = 0;
    const kMax = P(Z) * 2;                                   // en ayrıntılı düzeyin iki katı (pikseller büyür)
    const tiles = new Map();
    const fit = () => { kFit = Math.min(W, H) / WN * 0.98; };
    const limit = () => { k = clamp(k, kFit * 0.85, kMax); cx = clamp(cx, 0, WN); cy = clamp(cy, 0, WN); };
    const draw = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; render(); }); };

    function render() {
      if (!box.isConnected) { ro.disconnect(); return; }
      limit();
      // en az ekran kadar ayrıntılı ilk düzey
      let z = 0;
      while (z < Z && P(z) < k * 0.9) z++;
      const f = k / P(z), ts = T.size, L = T.sizes[z], n = Math.ceil(L / ts);
      const ox = W / 2 - cx * k, oy = H / 2 - cy * k;        // dünyanın sol üst köşesi ekranda
      baseImg.style.transform = `translate(${ox}px, ${oy}px) scale(${(WN * k) / T.sizes[0]})`;
      const span = ts * f;
      const x0 = Math.max(0, Math.floor(-ox / span)), x1 = Math.min(n - 1, Math.floor((W - ox) / span));
      const y0 = Math.max(0, Math.floor(-oy / span)), y1 = Math.min(n - 1, Math.floor((H - oy) / span));
      const want = new Set();
      for (let ty = y0; ty <= y1; ty++) for (let tx = x0; tx <= x1; tx++) {
        const key = `${z}/${tx}-${ty}`;
        want.add(key);
        let im = tiles.get(key);
        if (!im) {
          im = new Image();
          im.alt = ''; im.draggable = false; im.decoding = 'async';
          im.onload = () => im.classList.add('ok');
          im.src = src(z, tx, ty);
          layer.appendChild(im);
          tiles.set(key, im);
        }
        // kenarlar yuvarlanır: komşu döşemeler arasında aralık kalmaz
        const l = Math.round(ox + tx * span), t = Math.round(oy + ty * span);
        const r = Math.round(ox + Math.min(L, (tx + 1) * ts) * f), b = Math.round(oy + Math.min(L, (ty + 1) * ts) * f);
        im.style.left = l + 'px'; im.style.top = t + 'px'; im.style.width = (r - l) + 'px'; im.style.height = (b - t) + 'px';
      }
      for (const [key, im] of tiles) if (!want.has(key)) { im.remove(); tiles.delete(key); }
      box.classList.toggle('wm-px', f > 1.05);               // en ayrıntılı düzeyden de yakın: keskin pikseller
      // yakınlık basamağı: işaretlerin ve adların ne kadarının görüneceğini CSS seçer (xs: telefonda bütün dünya)
      box.dataset.lv = k < 0.16 ? 'xs' : k < 0.42 ? '0' : k < 0.85 ? '1' : k < 1.6 ? '2' : '3';
      if (road) road.firstChild.setAttribute('transform', `translate(${ox} ${oy}) scale(${k})`);
      for (const M of marks) {
        const x = ox + M.m.x * k, y = oy + M.m.y * k;
        const off = x < -160 || y < -40 || x > W + 160 || y > H + 40;
        if (M.el.hidden !== off) M.el.hidden = off;
        if (!off) M.el.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`;
      }
    }

    /* iki kasaba arasındaki yol: pts [x, y, x, y…] dünya karosu; null siler. Yol ekrana sığdırılır */
    function route(pts) {
      if (road) { road.remove(); road = null; }
      if (pts && pts.length > 3) {
        let d = 'M', a = Infinity, b = Infinity, c = -Infinity, e = -Infinity;
        for (let i = 0; i < pts.length; i += 2) { const x = pts[i], y = pts[i + 1]; d += (i ? 'L' : '') + x + ' ' + y; a = Math.min(a, x); b = Math.min(b, y); c = Math.max(c, x); e = Math.max(e, y); }
        layer.insertAdjacentHTML('afterend', `<svg class="wm-road" aria-hidden="true"><g><path class="a" d="${d}" vector-effect="non-scaling-stroke"/><path class="b" d="${d}" vector-effect="non-scaling-stroke"/></g></svg>`);
        road = box.querySelector('.wm-road');
        road.fit = () => { cx = (a + c) / 2; cy = (b + e) / 2; k = clamp(Math.min(W / (c - a + 320), H / (e - b + 260)), kFit, kMax); };
        if (W > 1) road.fit();
      }
      if (W > 1) draw();
    }
    /* ekrandaki (sx, sy) noktası yerinde kalarak yakınlaş */
    function zoomAt(sx, sy, mul) {
      const k1 = clamp(k * mul, kFit * 0.85, kMax);
      const wx = cx + (sx - W / 2) / k, wy = cy + (sy - H / 2) / k;
      k = k1; cx = wx - (sx - W / 2) / k; cy = wy - (sy - H / 2) / k;
      draw();
    }
    const local = (e) => { const r = box.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };

    /* sürükleme ve iki parmak; 4 pikselden az oynayan basış tıklamadır (işaretin bağlantısı çalışır) */
    const ptrs = new Map();
    let pan = null, pinch = null, dragged = false;
    box.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (e.target.closest('.wm-ctl, .wm-spoil')) return;
      ptrs.set(e.pointerId, local(e));
      dragged = false;
      if (ptrs.size === 1) pan = { p: local(e), cx, cy, id: e.pointerId };
      if (ptrs.size === 2) {
        const [a, b] = [...ptrs.values()];
        pinch = { d: Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, k, mid: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], cx, cy };
        for (const id of ptrs.keys()) { try { box.setPointerCapture(id); } catch (x) { /* yok */ } }
        dragged = true;
      }
    });
    box.addEventListener('pointermove', (e) => {
      if (!ptrs.has(e.pointerId)) return;
      ptrs.set(e.pointerId, local(e));
      if (pinch && ptrs.size >= 2) {
        const [a, b] = [...ptrs.values()];
        const d = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
        const k1 = clamp(pinch.k * d / pinch.d, kFit * 0.85, kMax);
        // başlangıçtaki orta noktanın altındaki dünya noktası parmakların yeni orta noktasında kalır
        const wx = pinch.cx + (pinch.mid[0] - W / 2) / pinch.k, wy = pinch.cy + (pinch.mid[1] - H / 2) / pinch.k;
        k = k1; cx = wx - (mid[0] - W / 2) / k; cy = wy - (mid[1] - H / 2) / k;
        draw();
        return;
      }
      if (!pan || pan.id !== e.pointerId) return;
      const p = local(e), dx = p[0] - pan.p[0], dy = p[1] - pan.p[1];
      if (!dragged && Math.hypot(dx, dy) < 4) return;
      if (!dragged) { dragged = true; box.classList.add('drag'); try { box.setPointerCapture(e.pointerId); } catch (x) { /* yok */ } }
      cx = pan.cx - dx / k; cy = pan.cy - dy / k;
      draw();
    });
    const up = (e) => {
      if (!ptrs.has(e.pointerId)) return;
      ptrs.delete(e.pointerId);
      if (ptrs.size < 2) pinch = null;
      if (ptrs.size === 1) { const [id, p] = [...ptrs.entries()][0]; pan = { p, cx, cy, id }; } else if (!ptrs.size) pan = null;
      box.classList.remove('drag');
    };
    box.addEventListener('pointerup', up);
    box.addEventListener('pointercancel', up);
    // sürüklemenin sonunda bırakılan işaret açılmaz
    box.addEventListener('click', (e) => { if (dragged) { e.preventDefault(); e.stopPropagation(); dragged = false; } }, true);
    box.addEventListener('wheel', (e) => {
      e.preventDefault();
      const [sx, sy] = local(e);
      zoomAt(sx, sy, Math.exp(-e.deltaY * (e.deltaMode === 1 ? 0.06 : 0.0016)));
    }, { passive: false });
    box.addEventListener('dblclick', (e) => { if (e.target.closest('.wm-ctl, .wm-m')) return; const [sx, sy] = local(e); zoomAt(sx, sy, 2); });
    box.addEventListener('keydown', (e) => {
      const step = 90;
      if (e.key === '+' || e.key === '=') zoomAt(W / 2, H / 2, 1.6);
      else if (e.key === '-' || e.key === '_') zoomAt(W / 2, H / 2, 1 / 1.6);
      else if (e.key === '0') { k = kFit; cx = cy = WN / 2; draw(); }
      else if (e.key === 'ArrowLeft') { cx -= step / k; draw(); }
      else if (e.key === 'ArrowRight') { cx += step / k; draw(); }
      else if (e.key === 'ArrowUp') { cy -= step / k; draw(); }
      else if (e.key === 'ArrowDown') { cy += step / k; draw(); }
      else if (e.key === 's' || e.key === 'S') setSpoil(!spoil, true);
      else return;
      e.preventDefault();
    });
    box.querySelector('.wm-ctl').addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      const z = b.dataset.z;
      if (z === 'plus') zoomAt(W / 2, H / 2, 1.6);
      else if (z === 'minus') zoomAt(W / 2, H / 2, 1 / 1.6);
      else if (z === 'fit') { k = kFit; cx = cy = WN / 2; draw(); }
      else if (z === 'full') { if (document.fullscreenElement) document.exitFullscreen(); else box.requestFullscreen().catch(() => {}); }
    });

    const ro = new ResizeObserver(() => {
      const r = box.getBoundingClientRect();
      const first = W === 1;
      W = Math.max(1, r.width); H = Math.max(1, r.height);
      const wasFit = Math.abs(k - kFit) < 1e-6;
      fit();
      if (first || wasFit) k = kFit;
      if (first && road) road.fit();
      if (first && o.focus) focus(o.focus); else draw();
    });
    ro.observe(box);

    /* bir işareti ortala ve vurgula (kasaba ve yer sayfalarındaki "Haritada göster"). Aynı sayfaya bağlı birden çok
       işaret varsa (yol hikâyesi durakları, mezarlıklar) hepsi vurgulanır ve hepsini içine alan görünüme geçilir.
       Vurgulanan işaret spoiler kapalıyken de görünür. */
    function focus(id) {
      const Ms = marks.filter(x => x.m.link === id);
      if (!Ms.length) { draw(); return false; }
      for (const x of marks) x.el.classList.toggle('wm-on', Ms.includes(x));
      if (Ms.length === 1) {
        const M = Ms[0];
        cx = M.m.x; cy = M.m.y; k = Math.max(k, Math.min(kMax, M.m.kind === 'town' ? 1.4 : 1.1));
      } else {
        let a = Infinity, b = Infinity, c = -Infinity, d = -Infinity;
        for (const x of Ms) { a = Math.min(a, x.m.x); b = Math.min(b, x.m.y); c = Math.max(c, x.m.x); d = Math.max(d, x.m.y); }
        cx = (a + c) / 2; cy = (b + d) / 2;
        k = clamp(Math.min(W / Math.max(40, c - a + 160), H / Math.max(40, d - b + 160)), kFit, kMax);
      }
      draw();
      return true;
    }
    return { focus, route, spoiler: (v) => (v === undefined ? spoil : setSpoil(v, false)), view: () => ({ k, cx, cy, kFit }), el: box };
  }

  root.WikiMap = { mount };
})(typeof self !== 'undefined' ? self : this);
