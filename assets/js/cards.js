/* Frontier's End Wiki — görseller ve cevap kartları
   ------------------------------------------------------------
   Arama motorunun (assets/js/brain.js) verdiği kart verisini çizer: karşılaştırma, bütçe, hesap pusulası, atış
   çizelgesi, yol, kasaba ve yaşam alanı haritası, tarif, sıralama, katalog, tuş ve bilgi. Aynı parçaları (çizim,
   çubuk, küçük harita, klavye) etkileşimli sayfalar da (assets/js/pages.js) kullanır. Yalnız HTML dizesi üretir;
   tıklama ve sürükleme davranışı wire() ile bağlanır. */
(function (root) {
  'use strict';
  const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const T = (L, tr, en) => (L === 'tr' ? tr : en);

  /* ---------- klavye ve oyun kolu ---------- */
  const KB = [
    [['Tab', 'Tab', 1.5], 'KeyQ', 'KeyW', 'KeyE', 'KeyR', 'KeyT', 'KeyY', 'KeyU', 'KeyI', 'KeyO', 'KeyP'],
    [['CapsLock', '', 1.8], 'KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyG', 'KeyH', 'KeyJ', 'KeyK', 'KeyL'],
    [['ShiftLeft', 'Shift', 2.3], 'KeyZ', 'KeyX', 'KeyC', 'KeyV', 'KeyB', 'KeyN', 'KeyM'],
    [['ControlLeft', '', 1.5], ['AltLeft', 'Alt', 1.5], ['Space', '', 5.2], ['AltRight', '', 1.5]],
  ];
  const PADN = { X: '✕', O: '○', SQ: '□', TRI: '△', UP: '▲', DOWN: '▼', LEFT: '◀', RIGHT: '▶', TP: 'Touchpad', SHARE: 'Share', OPT: 'Options' };
  const kbName = (c, L) => (c === 'Mouse0' ? T(L, 'Sol tık', 'Left click') : c === 'Mouse2' ? T(L, 'Sağ tık', 'Right click') : c.replace(/^Key|Left$/g, ''));
  const padName = (p) => PADN[p] || p;

  function create({ G, R, D, MAP }) {
    const WN = MAP.world, townAt = new Map(MAP.marks.filter(m => m.kind === 'town').map(m => [m.id, m]));
    const townOf = new Map(G.towns.map(t => [t.id, t]));
    const money = D.money, num = D.num;

    /* ================= çizimler ================= */
    const split = (page) => { const i = page.indexOf('-'); return i < 0 ? ['', page] : [page.slice(0, i), page.slice(i + 1)]; };
    /* sayfanın çizimi; big: 256 piksellik levha, yoksa 96 piksellik küçük çizim. Kasaba ve yerlerin çizimi haritadan kesilir */
    function art(page, big, k = 0) {
      const [kind, id] = split(page), dir = big ? 'esya' : 'k';
      if (kind === 'item' && G.items[id]) return { src: `assets/img/${dir}/${id}.webp`, r: 1 };
      if (kind === 'weapon' && G.weapons[id]) return { src: `assets/img/${dir}/w_${id}.webp`, r: 2 };
      if (kind === 'animal' && G.animals[id]) return { src: `assets/img/canli/a-${id}.webp`, r: 1.45 };
      if (kind === 'person') return { src: `assets/img/canli/p-${id}.webp`, r: 1 };
      if (kind === 'horse' && G.horses[id]) return { src: `assets/img/canli/h-${id}-${k}.webp`, r: 1.35 };
      return null;
    }
    const pic = (page, big, cls = '', k = 0) => { const a = art(page, big, k); return a ? `<img class="pic ${cls}" src="${a.src}" alt="" loading="lazy" decoding="async" draggable="false">` : ''; };
    /* kâğıt levha üstünde çizim (karanlık temada da kâğıt kalır) */
    const plate = (page, big, cls = '', k = 0) => { const p = pic(page, big, '', k); return p ? `<span class="plate ${cls}">${p}</span>` : ''; };

    /* ================= küçük harita ================= */
    const mark = (page) => MAP.marks.find(m => m.link === page);
    /* görünen kutu: noktaları içine alır, en az min karo, istenen en/boy */
    function box(pts, pad, min, ratio) {
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      for (const [x, y] of pts) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
      let w = Math.max(min, x1 - x0 + pad * 2), h = Math.max(min / ratio, y1 - y0 + pad * 2);
      if (w / h > ratio) h = w / ratio; else w = h * ratio;
      if (h > WN) { h = WN; w = h * ratio; }
      if (w > WN) { w = WN; h = w / ratio; }
      const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, lim = (c, s) => (s >= WN ? WN / 2 : Math.max(s / 2, Math.min(WN - s / 2, c)));
      return { x: lim(cx, w) - w / 2, y: lim(cy, h) - h / 2, w, h };
    }
    function tiles(b, px) {
      const Z = MAP.tiles;
      let z = 0;
      while (z < Z.levels - 1 && Z.sizes[z] * (b.w / WN) < px) z++;
      const u = WN / Z.sizes[z] * Z.size, n = Math.ceil(Z.sizes[z] / Z.size);
      let s = '';
      for (let y = Math.max(0, Math.floor(b.y / u)); y <= Math.min(n - 1, Math.floor((b.y + b.h) / u)); y++)
        for (let x = Math.max(0, Math.floor(b.x / u)); x <= Math.min(n - 1, Math.floor((b.x + b.w) / u)); x++) {
          const w = Math.min(u, WN - x * u), h = Math.min(u, WN - y * u);
          s += `<image href="${Z.path}/${z}/${x}-${y}.${Z.ext}" x="${x * u}" y="${y * u}" width="${w * 1.004}" height="${h * 1.004}" preserveAspectRatio="none"/>`;
        }
      return s;
    }
    /* o: { over: svg, marks: [{x, y, n, href, on, dim}], cls, px } */
    function mapBox(b, o = {}) {
      const lab = (o.marks || []).filter(m => m.x >= b.x && m.x <= b.x + b.w && m.y >= b.y && m.y <= b.y + b.h).map(m => {
        const l = (m.x - b.x) / b.w * 100, t = (m.y - b.y) / b.h * 100, tag = m.href ? 'a' : 'span';
        return `<${tag} class="mm${m.on ? ' on' : ''}${m.dim ? ' dim' : ''}${l > 78 ? ' le' : l < 22 ? ' ri' : ''}${t < 12 ? ' dn' : ''}"${m.href ? ` href="${m.href}"` : ''}${m.id ? ` data-id="${m.id}"` : ''} style="left:${l.toFixed(2)}%;top:${t.toFixed(2)}%"><i></i>${m.n ? `<b>${esc(m.n)}</b>` : ''}</${tag}>`;
      }).join('');
      return `<div class="mapbox ${o.cls || ''}" style="aspect-ratio:${(b.w / b.h).toFixed(3)}"><svg viewBox="${b.x} ${b.y} ${b.w} ${b.h}" preserveAspectRatio="none" aria-hidden="true">${tiles(b, o.px || 760)}${o.over || ''}</svg>${lab}</div>`;
    }
    const townMarks = (L, on) => [...townAt.values()].map(m => ({ x: m.x, y: m.y, n: m.n[L], id: m.id, href: '#/a/' + m.link, on: on && on.includes(m.id), dim: on && !on.includes(m.id) }));
    const allBox = () => { const p = [...townAt.values()].map(m => [m.x, m.y]); return box(p, 240, WN, 1.25); };

    /* yaşam alanı: yer türleri 192 × 192 karoluk bir haritadan (assets/data/routes.js) okunur */
    let cells = null;
    function biomes() {
      if (cells) return cells;
      const B = R.biomes, n = B.n;
      cells = new Array(n * n);
      let i = 0;
      for (const m of B.rle.matchAll(/([a-z])(\d*)/g)) { const v = B.key[m[1]]; for (let c = m[2] ? +m[2] : 1; c > 0 && i < cells.length; c--) cells[i++] = v; }
      return cells;
    }
    const SNOWY = { SNOWCLIFF: 'SNOW', MESA: 'REDROCK' };
    const urls = {};
    function biomeUrl(list) {
      const key = list.join();
      if (urls[key]) return urls[key];
      const c = biomes(), n = R.biomes.n, cv = document.createElement('canvas'), k = 4;
      cv.width = cv.height = n * k;
      const g = cv.getContext('2d');
      g.fillStyle = 'rgba(24,14,8,.5)';
      g.fillRect(0, 0, n * k, n * k);
      // yaşadığı yer açık bırakılır, üstüne kırmızı tarama gelir
      const has = (x, y) => x >= 0 && y >= 0 && x < n && y < n && list.includes(SNOWY[c[y * n + x]] || c[y * n + x]);
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (has(x, y)) g.clearRect(x * k, y * k, k, k);
      g.strokeStyle = 'rgba(150,34,18,.62)'; g.lineWidth = 1.3;
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (has(x, y) && (x + y) % 2 === 0) { g.beginPath(); g.moveTo(x * k, y * k + k); g.lineTo(x * k + k, y * k); g.stroke(); }
      return (urls[key] = cv.toDataURL());
    }
    const habitat = (list, L, cls) => mapBox({ x: 0, y: 330, w: WN, h: WN - 660 }, { cls: 'hab ' + (cls || ''), over: `<image href="${biomeUrl(list)}" x="0" y="0" width="${WN}" height="${WN}" preserveAspectRatio="none"/>`, marks: townMarks(L).map(m => ({ ...m, on: false })) });

    /* ================= yol ================= */
    const pair = (a, b) => R.routes.find(r => (r.a === a && r.b === b) || (r.a === b && r.b === a));
    const span = (h, L) => { const m = Math.round(h * 60), H = Math.floor(m / 60), M = m % 60; return [H ? H + T(L, ' sa', ' h') : '', M ? M + T(L, ' dk', ' min') : ''].filter(Boolean).join(' '); };
    const line = (pts) => { let s = 'M'; for (let i = 0; i < pts.length; i += 2) s += (i ? 'L' : '') + pts[i] + ' ' + pts[i + 1]; return s; };
    function route(a, b, L) {
      const r = pair(a, b), A = townAt.get(a), B = townAt.get(b);
      if (!r || !A || !B) return '';
      const pts = [], P = r.a === a ? r.pts : r.pts.reduce((o, v, i) => { if (i % 2 === 0) o.unshift(v, r.pts[i + 1]); return o; }, []);
      for (let i = 0; i < P.length; i += 2) pts.push([P[i], P[i + 1]]);
      const bx = box(pts, 170, 760, 1.9), w = bx.w / 640;
      const over = `<path d="${line(P)}" fill="none" stroke="#fbf1d8" stroke-width="${7 * w}" stroke-linejoin="round" stroke-linecap="round" opacity=".85"/><path class="road" d="${line(P)}" pathLength="1" fill="none" stroke="#8f2a17" stroke-width="${3.4 * w}" stroke-linejoin="round" stroke-linecap="round"/>`;
      return mapBox(bx, { over, marks: [A, B].map(m => ({ x: m.x, y: m.y, n: m.n[L], href: '#/a/' + m.link, on: true })) }) + tickets(a, b, L);
    }
    function tickets(a, b, L) {
      const r = pair(a, b);
      if (!r) return '';
      const tick = (k, name, time, price) => `<div class="ticket"><span class="tk-n">${ICO[k]}${esc(name)}</span><b>${esc(time)}</b><span class="tk-p">${esc(price)}</span></div>`;
      return `<div class="tickets">${r.train ? tick('train', T(L, 'Tren', 'Train'), span(r.train[1] / 60, L), money(r.train[0], L)) : ''}${tick('stage', T(L, 'Posta arabası', 'Stagecoach'), span(r.stage[1], L), money(r.stage[0], L))}${tick('road', T(L, 'Kendi atınla', 'On your horse'), num(Math.round(r.mi), L) + T(L, ' mil', ' miles'), T(L, 'ücretsiz', 'free'))}</div>`;
    }
    const ICO = {
      train: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 16V9h9v7M12 16h8v-4l-3-1V8h-3M15 8V5h3M3 9V6h6v3M2 16h20"/><circle cx="6.5" cy="18" r="1.8"/><circle cx="12" cy="18" r="1.8"/><circle cx="17.5" cy="18" r="1.8"/></svg>',
      stage: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 6h12l1.5 3-1 5H7L4.5 10z"/><path d="M9 6v8M13.5 6v8M18.5 9H22"/><circle cx="7.5" cy="17" r="2.7"/><circle cx="16.5" cy="16.5" r="3.4"/></svg>',
      road: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 19v-7a5.5 5.5 0 0 1 11 0v7"/><path d="M4.5 19h4M15.5 19h4"/></svg>',
    };

    /* ================= küçük parçalar ================= */
    const name = (page, L) => {
      const [k, id] = split(page), o = { item: G.items, weapon: G.weapons, horse: G.horses, animal: G.animals }[k];
      return o && o[id] ? o[id].n[L] : k === 'town' && townOf.get(id) ? townOf.get(id).n[L] : '';
    };
    const tile = (r, extra = '') => `<a class="tile" href="#/a/${r.page}">${plate(r.page)}<span class="tl-n">${esc(r.n)}</span>${extra || (r.t ? `<span class="tl-p">${esc(r.t)}</span>` : '')}</a>`;
    const lead = (k, v, cls = '') => `<div class="dot ${cls}"><span>${k}</span><i></i><b>${v}</b></div>`;
    const holes = (n) => `<span class="holes" role="img" aria-label="${n}">${'<i></i>'.repeat(Math.min(n, 14))}</span>`;
    const bar = (v, max, cls = '') => `<span class="bar-t"><span class="bar-f ${cls}" style="width:${Math.max(1.5, v / max * 100).toFixed(1)}%"></span></span>`;

    /* tuş düzeni; on: vurgulanacak kodlar, act: kod → işlem adı */
    function keyboard(L, on, buttons) {
      const act = {};
      for (const k of G.keys) for (const c of k.kb) act[c] = k;
      const key = (c) => {
        const [code, label, w] = Array.isArray(c) ? c : [c, c.slice(3), 1], A = act[code], hot = on && on.includes(code);
        const tag = buttons && A ? 'button type="button"' : 'span';
        return `<${tag} class="kc${A ? ' has' : ''}${hot ? ' on' : ''}" style="--w:${w}"${A ? ` data-k="${A.id}" title="${esc(A.n[L])}"` : ''}><b>${esc(label)}</b></${tag.split(' ')[0]}>`;
      };
      const ms = (c, cls) => { const A = act[c], hot = on && on.includes(c), tag = buttons ? 'button type="button"' : 'span'; return `<${tag} class="ms ${cls}${hot ? ' on' : ''}" data-k="${A ? A.id : ''}" title="${A ? esc(A.n[L]) : ''}"></${tag.split(' ')[0]}>`; };
      return `<div class="kbd"><div class="kb-r">${KB.map(r => `<div>${r.map(key).join('')}</div>`).join('')}</div><div class="mouse">${ms('Mouse0', 'l')}${ms('Mouse2', 'r')}<i></i></div></div>`;
    }

    /* karşılaştırma: iki öğe karşılıklı (afişteki boksörler gibi), fazlası sıralı çubuklar */
    function compare(c, L) {
      const two = c.items.length === 2;
      const best = (r) => { const ok = r.v.filter(v => v != null); const b = r.low ? Math.min(...ok) : Math.max(...ok); return r.v.map(v => v != null && v === b && ok.some(x => x !== b)); };
      const head = c.items.map((x, i) => `<a class="vs-h" href="#/a/${x.page}">${plate(x.page, true)}<b>${esc(x.n)}</b></a>`);
      if (two) {
        return `<div class="vs"><div class="vs-top">${head[0]}<span class="vs-x">${T(L, 'ile', 'vs')}</span>${head[1]}</div>${c.rows.map(r => {
          const m = Math.max(...r.v.map(v => v || 0)) || 1, w = best(r);
          return `<div class="vs-r"><span class="vs-v${w[0] ? ' w' : ''}">${esc(r.t[0] == null ? '—' : r.t[0])}</span><span class="vs-b l">${bar(r.v[0] || 0, m, w[0] ? 'w' : '')}</span><span class="vs-k">${esc(r.k)}</span><span class="vs-b">${bar(r.v[1] || 0, m, w[1] ? 'w' : '')}</span><span class="vs-v r${w[1] ? ' w' : ''}">${esc(r.t[1] == null ? '—' : r.t[1])}</span></div>`;
        }).join('')}</div>`;
      }
      return `<div class="vsn"><div class="tiles">${c.items.map(x => tile(x)).join('')}</div>${c.rows.map(r => {
        const m = Math.max(...r.v.map(v => v || 0)) || 1, w = best(r);
        return `<div class="vsn-r"><h4>${esc(r.k)}</h4>${c.items.map((x, i) => `<div class="hb"><span class="hb-n">${esc(x.n)}</span>${bar(r.v[i] || 0, m, w[i] ? 'w' : '')}<span class="hb-v${w[i] ? ' w' : ''}">${esc(r.t[i] == null ? '—' : r.t[i])}</span></div>`).join('')}</div>`;
      }).join('')}</div>`;
    }

    /* bütçe: fiyat listesi; paranın yettiği yerde kırmızı çizgi. Sürgüyle bütçe değişir */
    function budget(c, L) {
      const max = Math.max(...c.rows.map(r => r.v)), top = Math.ceil(Math.max(max, c.budget) * 1.05);
      return `<div class="bud" data-max="${top}"><label class="bud-s"><span>${T(L, 'Cebindeki para', 'Money in hand')}</span><output>${esc(money(c.budget, L))}</output><input type="range" min="0" max="1000" value="${Math.round(Math.sqrt(c.budget / top) * 1000)}" aria-label="${T(L, 'Cebindeki para', 'Money in hand')}"></label>
        <div class="bud-l">${c.rows.map(r => `<a class="bud-r${r.v <= c.budget ? ' ok' : ''}" data-v="${r.v}" href="#/a/${r.page}">${plate(r.page)}<span class="dot"><span>${esc(r.n)}</span><i></i><b>${esc(r.t)}</b></span></a>`).join('')}</div></div>`;
    }
    function shots(c, L) {
      const head = c.type === 'shots';
      const by = new Map();
      if (!head) for (const r of c.rows) by.set(r.v, (by.get(r.v) || []).concat(r));
      return head
        ? `<div class="gal"><a class="gal-a" href="#/a/${c.animal}">${plate(c.animal, true, 'wide')}<span>${T(L, 'Can', 'Health')} <b>${num(c.hp, L)}</b></span></a><div class="gal-l">${c.rows.map(r => `<a class="gal-r${c.hl && r.id === c.hl ? ' hl' : ''}" href="#/a/${r.page}">${plate(r.page)}<span class="gal-n">${esc(r.n)}</span>${holes(r.v)}<b>${r.v}</b></a>`).join('')}</div></div>`
        : `<div class="hitl">${[...by].map(([v, rs]) => `<div class="hit"><span class="hit-n">${holes(v)}<b>${v}</b> ${T(L, 'isabet', v > 1 ? 'hits' : 'hit')}</span><div class="tiles sm">${rs.map(r => tile(r)).join('')}</div></div>`).join('')}</div>`;
    }
    function sum(c, L) {
      const has = art(c.item), tot = c.rows.length > 1 && c.n == null && !c.goal ? c.rows.reduce((a, r) => a + r.v, 0) : 0;
      return `<div class="rcpt">${has ? `<a href="#/a/${c.goal || c.item}">${plate(c.goal || c.item, true)}</a>` : ''}<div class="rcpt-l">${c.rows.map(r => lead(esc(r.k), esc(r.t))).join('')}${tot ? lead(T(L, 'Toplam', 'Total'), esc(money(tot, L)), 'tot') : ''}</div></div>`;
    }
    function rank(c, L) {
      const m = Math.max(...c.rows.map(r => r.v)) || 1;
      return `<div class="rk"><h4>${esc(c.label)}</h4>${c.rows.slice(0, 8).map((r, i) => `<a class="rk-r" href="#/a/${r.page}">${plate(r.page) || '<span></span>'}<span class="rk-n">${esc(r.n)}</span>${bar(r.v, m, i ? '' : 'w')}<b>${esc(r.t)}</b></a>`).join('')}</div>`;
    }
    const recipe = (c, L) => {
      const need = c.need.map(x => tile({ ...x, t: '' }, x.v > 1 ? `<span class="tl-p">× ${x.v}</span>` : ' ')).join('<i class="op">+</i>');
      return `<div class="rec">${need}${c.fee ? `<i class="op">+</i><span class="fee">${esc(money(c.fee, L))}</span>` : ''}<i class="op">=</i>${tile({ page: c.out, n: name(c.out, L), t: '' }, c.n > 1 ? `<span class="tl-p">× ${c.n}</span>` : ' ')}</div>`;
    };
    const towns = (c, L) => mapBox(allBox(), { cls: 'towns', marks: townMarks(L, c.ids || []) });
    const tilesOf = (rows) => `<div class="tiles">${rows.map(r => tile(r)).join('')}</div>`;

    function card(c, L) {
      if (!c) return '';
      switch (c.type) {
        case 'compare': return compare(c, L);
        case 'budget': return budget(c, L);
        case 'picks': return tilesOf(c.rows.map(r => ({ ...r, n: r.n })));
        case 'sum': return sum(c, L);
        case 'shots': case 'shotsw': return shots(c, L);
        case 'route': return route(c.a, c.b, L);
        case 'towns': return c.ids && c.ids.length ? towns(c, L) : '';
        case 'recipe': return recipe(c, L);
        case 'uses': return `<div class="uses">${c.rows.map(u => recipe({ need: u.need || [], out: u.page, n: 1 }, L)).join('')}</div>`;
        case 'rank': return rank(c, L);
        case 'list': return c.rows.some(r => art(r.page)) ? tilesOf(c.rows.slice(0, 24)) : '';
        case 'key': { const K = G.keys.find(k => k.id === c.id); return K ? keyboard(L, K.kb) : ''; }
        case 'habitat': return habitat(c.b, L);
        case 'fact': return `<div class="stats">${c.items.map(x => `<div class="st-i"><a href="#/a/${x.page}">${plate(x.page, true)}</a><div>${c.items.length > 1 ? `<h4>${esc(x.n)}</h4>` : ''}${x.rows.map(r => `<p class="stat"><b>${esc(r.v)}</b><span>${esc(r.k)}</span></p>`).join('')}</div></div>`).join('')}</div>`;
        case 'entity': return art(c.page) ? `<div class="stats"><div class="st-i"><a href="#/a/${c.page}">${plate(c.page, true)}</a><div>${(c.rows || []).map(r => lead(esc(r.k), esc(r.v))).join('')}</div></div></div>` : '';
        case 'mapmark': return spot(c.page, L);
        default: return '';
      }
    }
    /* bir yerin ya da kasabanın çevresi */
    function spot(page, L, r = 1.9, w = 460) {
      const m = mark(page);
      if (!m) return '';
      return mapBox(box([[m.x, m.y]], 0, w, r), { px: 900, marks: [{ x: m.x, y: m.y, n: m.n[L], on: true }] });
    }

    /* bütçe sürgüsü: kart sayfaya konduktan sonra */
    function wire(el, L) {
      for (const B of el.querySelectorAll('.bud')) {
        const top = +B.dataset.max, out = B.querySelector('output'), inp = B.querySelector('input');
        inp.addEventListener('input', () => {
          const raw = (inp.value / 1000) ** 2 * top, v = raw < 10 ? Math.round(raw * 2) / 2 : raw < 100 ? Math.round(raw) : Math.round(raw / 5) * 5;
          out.textContent = v ? money(v, L) : '$0';
          for (const r of B.querySelectorAll('.bud-r')) r.classList.toggle('ok', +r.dataset.v <= v);
        });
      }
    }
    return { art, pic, plate, card, wire, mapBox, townMarks, allBox, habitat, route, tickets, spot, mark, box, tile, tilesOf, lead, holes, bar, keyboard, compare, name, kbName, padName, pair, span, esc };
  }

  root.WikiCards = { create };
})(typeof self !== 'undefined' ? self : this);
