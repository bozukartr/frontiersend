/* Frontier's End Wiki — etkileşimli sayfalar
   ------------------------------------------------------------
   weapons  silah karşılaştırma ve "kaç isabette" çizelgesi (nişancılık yeteneğiyle)
   horses   at yarışı (oyunun hız ve dayanıklılık kurallarıyla) ve cinslerin künyesi
   animals  yaşam alanına göre hayvanlar, haritada gösterilir
   items    eşya kataloğu: tür, ad ve fiyata göre
   towns    hangi yapı hangi kasabada
   keys     dokunulan tuşun ne yaptığını söyleyen klavye ve oyun kolu
   Her sayfa mount(el, L, arg) ile kurulur; seçim adreste kalır (#/weapons/rifle+bow), bağlantı paylaşılabilir. */
(function (root) {
  'use strict';
  function create({ G, R, D, MAP, C, B, spoil }) {
    const { esc } = C, money = D.money, num = D.num;
    const T = (L, tr, en) => (L === 'tr' ? tr : en);
    const setArg = (page, a) => { try { history.replaceState(null, '', '#/' + page + (a ? '/' + a : '')); } catch (e) { /* dosyadan açıldı */ } };
    const $$ = (el, s) => [...el.querySelectorAll(s)];
    const head = (t) => `<h1 class="pg-h">${esc(t)}</h1>`;
    /* telefonda yana kayan şeritte seçili kutu görünür dursun */
    const reveal = (el) => { for (const box of $$(el, '.picks, .seg.wrap')) { const b = box.querySelector('[aria-pressed="true"]'); if (b) box.scrollLeft = b.offsetLeft - box.offsetLeft - 60; } };
    const press = (el, s, fn) => { for (const b of $$(el, s)) b.setAttribute('aria-pressed', String(!!fn(b))); };

    /* ================= silahlar ================= */
    function weapons(el, L, arg) {
      const ids = Object.keys(G.weapons), page = (id) => (G.weapons[id].item ? 'item-' + G.weapons[id].item : 'weapon-' + id);
      const guns = ids.filter(id => G.weapons[id].dmg);
      let sel = (arg || '').split('+').filter(x => guns.includes(x)).slice(0, 2);
      if (sel.length < 2) sel = sel.concat(['winchester', 'rifle'].filter(x => !sel.includes(x))).slice(0, 2);
      let an = 'bear', lvl = 1;
      const animals = Object.keys(G.animals).filter(a => !G.animals[a].owned).sort((a, b) => G.animals[a].hp - G.animals[b].hp);
      el.innerHTML = `${head(T(L, 'Silahlar', 'Weapons'))}
        <div class="picks w" role="group" aria-label="${T(L, 'Karşılaştırılacak iki silah', 'Two weapons to compare')}">${guns.map(id => `<button type="button" class="tile" data-w="${id}">${C.plate(page(id))}<span class="tl-n">${esc(G.weapons[id].n[L])}</span></button>`).join('')}</div>
        <div class="out-vs"></div>
        <h2 class="rule">${T(L, 'Kaç isabet?', 'How many hits?')}</h2>
        <div class="picks a">${animals.map(a => `<button type="button" class="tile" data-a="${a}">${C.plate('animal-' + a)}<span class="tl-n">${esc(G.animals[a].n[L])}</span></button>`).join('')}</div>
        <label class="bud-s skill"><span>${esc(G.skills.shooting.n[L])}</span><output>1</output><input type="range" min="1" max="10" value="1"></label>
        <div class="out-gal"></div>`;
      const W = (id) => G.weapons[id], tot = (id) => (W(id).dmg || 0) * (W(id).pellets || 1);
      const cell = (v, f) => (v == null ? null : f ? f(v) : num(v, L));
      const sec = (v) => num(v, L) + T(L, ' sn', ' s');
      function vs() {
        const [a, b] = sel, row = (k, g, f, low) => ({ k, v: [g(a), g(b)], t: [cell(g(a), f), cell(g(b), f)], low });
        const rows = [
          row(T(L, 'Hasar', 'Damage'), tot),
          row(T(L, 'Saniyede hasar', 'Damage per second'), id => (W(id).clip ? Math.round(B.dps(id)) : null)),
          row(T(L, 'Menzil', 'Range'), id => W(id).range || null),
          row(T(L, 'Şarjör', 'Clip'), id => W(id).clip || null),
          row(T(L, 'Doldurma', 'Reload'), id => W(id).reload || null, sec, true),
          row(T(L, 'Fiyat', 'Price'), id => (W(id).item ? G.items[W(id).item].p : W(id).p) || null, v => money(v, L), true),
        ].filter(r => r.v.some(v => v != null));
        el.querySelector('.out-vs').innerHTML = C.compare({ items: sel.map(id => ({ page: page(id), n: W(id).n[L] })), rows }, L);
        press(el, '[data-w]', x => sel.includes(x.dataset.w));
      }
      function gal() {
        const hp = G.animals[an].hp;
        const rows = guns.filter(id => !W(id).lasso).map(id => ({ page: page(id), id, n: W(id).n[L], v: B.hits(hp, id, lvl) })).sort((x, y) => x.v - y.v || tot(y.id) - tot(x.id));
        el.querySelector('.out-gal').innerHTML = C.card({ type: 'shots', animal: 'animal-' + an, hp, rows }, L);
        press(el, '[data-a]', x => x.dataset.a === an);
      }
      el.addEventListener('click', (e) => {
        const w = e.target.closest('[data-w]'), a = e.target.closest('[data-a]');
        if (w) { const id = w.dataset.w; if (!sel.includes(id)) { sel = [sel[1], id]; vs(); setArg('weapons', sel.join('+')); } }
        if (a) { an = a.dataset.a; gal(); }
      });
      const s = el.querySelector('.skill input');
      s.addEventListener('input', () => { lvl = +s.value; el.querySelector('.skill output').textContent = lvl; gal(); });
      vs(); gal();
      reveal(el);
    }

    /* ================= atlar: yarış ================= */
    /* oyundaki kurallar (js/entities.js): dörtnal 165 × hız, tırıs 95 × hız piksel/sn; dörtnalda dayanıklılık yolda saniyede
       3,4 × 0,8 azalır; biten at dayanıklılığının dörtte biri dolana kadar tırısta kalır (saniyede 6 dolar) */
    const MI = 40.68 / 19040;                                // Harlow – Saint Clement yolundan: piksel başına mil
    function ride(H, px) {
      const run = 165 * H.spd, trot = 95 * H.spd, log = [[0, 0, 1]];
      let t = 0, d = 0, sta = H.sta, blown = false;
      while (d < px && t < 9999) {
        const dt = blown ? (H.sta * 0.25 - sta) / 6 : sta / (3.4 * 0.8), v = blown ? trot : run;
        const step = Math.min(dt, (px - d) / v);
        t += step; d += step * v; sta += blown ? step * 6 : -step * 3.4 * 0.8;
        log.push([t, d, Math.max(0, sta) / H.sta]);
        blown = blown ? sta < H.sta * 0.25 - 1e-6 : sta <= 1e-6;
      }
      return log;
    }
    const at = (log, t) => {
      for (let i = 1; i < log.length; i++) if (t <= log[i][0]) { const a = log[i - 1], b = log[i], k = (t - a[0]) / (b[0] - a[0] || 1); return [a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]; }
      const z = log[log.length - 1]; return [z[1], z[2]];
    };
    function horses(el, L, arg) {
      const ids = Object.keys(G.horses).sort((a, b) => G.horses[a].p - G.horses[b].p), col = {};
      let mi = 10, raf = 0, run = null;
      const mx = (k) => Math.max(...ids.map(i => G.horses[i][k]));
      const LB = { spd: T(L, 'Hız', 'Speed'), sta: T(L, 'Dayanıklılık', 'Stamina'), hp: T(L, 'Can', 'Health') };
      el.innerHTML = `${head(T(L, 'Atlar', 'Horses'))}
        <div class="race"><div class="race-c"><div class="seg" role="group" aria-label="${T(L, 'Mesafe', 'Distance')}">${[5, 10, 40].map(m => `<button type="button" data-mi="${m}">${m} ${T(L, 'mil', 'miles')}</button>`).join('')}</div><button type="button" class="btn go-race">${T(L, 'Yarışı başlat', 'Start the race')}</button></div>
          <div class="track">${ids.map(i => `<div class="lane" data-h="${i}"><span class="ln-n">${esc(G.horses[i].n[L])}</span><span class="ln-t"></span><span class="ln-r"><i class="ln-h">${C.pic('horse-' + i)}</i></span><span class="ln-s"><i></i></span></div>`).join('')}</div>
          <p class="cap">${T(L, 'Alttaki çizgi atın soluğu; biterse toparlanana kadar tırısa düşer.', 'The line below is the horse’s breath; when it runs out the horse drops to a trot.')}</p></div>
        <div class="breeds">${ids.map(i => {
          const H = G.horses[i];
          return `<section class="breed${arg === i ? ' on' : ''}" id="at-${i}"><a href="#/a/horse-${i}">${C.plate('horse-' + i, true, 'wide')}</a><div><h2><a href="#/a/horse-${i}">${esc(H.n[L])}</a><b>${H.p ? esc(money(H.p, L)) : T(L, 'başlangıç atın', 'your first horse')}</b></h2>
            <div class="sw" role="group" aria-label="${T(L, 'Renk', 'Colour')}">${H.cols.map((c, k) => `<button type="button" data-c="${i}:${k}" style="--c:${c}" aria-pressed="${!k}" aria-label="${T(L, 'Renk', 'Colour')} ${k + 1}"></button>`).join('')}</div>
            ${['spd', 'sta', 'hp'].map(k => `<div class="hb"><span class="hb-n">${LB[k]}</span>${C.bar(H[k], mx(k), H[k] === mx(k) ? 'w' : '')}<span class="hb-v">${k === 'spd' ? Math.round(H.spd * 100) : H[k]}</span></div>`).join('')}</div></section>`;
        }).join('')}</div>`;
      const lanes = $$(el, '.lane').map(n => ({ n, id: n.dataset.h, r: n.querySelector('.ln-h'), s: n.querySelector('.ln-s i'), t: n.querySelector('.ln-t') }));
      const put = (l, f, s) => { l.r.style.left = (f * 100).toFixed(2) + '%'; l.s.style.width = (s * 100).toFixed(1) + '%'; };
      const reset = () => { cancelAnimationFrame(raf); run = null; for (const l of lanes) { put(l, 0, 1); l.t.textContent = ''; l.n.classList.remove('win', 'run', 'tired'); } press(el, '[data-mi]', b => +b.dataset.mi === mi); };
      function start() {
        reset();
        const px = mi / MI, logs = lanes.map(l => ride(G.horses[l.id], px)), end = logs.map(g => g[g.length - 1][0]), fast = Math.min(...end), t0 = performance.now();
        const order = end.map((t, i) => [t, i]).sort((a, b) => a[0] - b[0]), secs = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0.01 : mi > 20 ? 9 : 6, k = fast / secs;
        run = true;
        lanes.forEach(l => l.n.classList.add('run'));
        const tick = (now) => {
          if (!el.isConnected || !run) return;
          const t = Math.max(0, now - t0) / 1000 * k;
          let live = false;
          lanes.forEach((l, i) => {
            const [d, s] = at(logs[i], Math.min(t, end[i])), done = t >= end[i];
            put(l, d / px, s);
            l.n.classList.toggle('tired', !done && s < 0.26 && t > 1);
            if (done && !l.t.textContent) { const q = order.findIndex(o => o[1] === i); l.t.textContent = `${q + 1}. · ${num(Math.round(end[i]), L)} ${T(L, 'sn', 's')}`; l.n.classList.remove('run'); if (!q) l.n.classList.add('win'); }
            live = live || !done;
          });
          if (live) raf = requestAnimationFrame(tick); else run = null;
        };
        raf = requestAnimationFrame(tick);
      }
      el.addEventListener('click', (e) => {
        const m = e.target.closest('[data-mi]'), c = e.target.closest('[data-c]');
        if (m) { mi = +m.dataset.mi; start(); }
        if (e.target.closest('.go-race')) start();
        if (c) {
          const [i, k] = c.dataset.c.split(':'); col[i] = +k;
          for (const im of $$(el, `#at-${i} .plate img, .lane[data-h="${i}"] img`)) im.src = C.art('horse-' + i, true, k).src;
          press(el, `[data-c^="${i}:"]`, b => b === c);
        }
      });
      reset();
      if (arg && G.horses[arg]) el.querySelector('#at-' + arg).scrollIntoView({ block: 'center' });
    }

    /* ================= hayvanlar ================= */
    const BIO = { GRASS: ['Çayır', 'Grassland'], FOREST: ['Orman', 'Forest'], DRY: ['Kurak ova', 'Dry plains'], SNOW: ['Karlı dağlar', 'Snowy mountains'], ROCK: ['Kayalık', 'Rocky hills'], REDROCK: ['Kızıl kayalar', 'Red rocks'], DESERT: ['Çöl', 'Desert'], SWAMP: ['Bataklık', 'Swamp'] };
    function animals(el, L, arg) {
      let bio = BIO[arg] ? arg : 'FOREST';
      el.innerHTML = `${head(T(L, 'Hayvanlar', 'Animals'))}
        <div class="seg wrap" role="group">${Object.entries(BIO).map(([k, n]) => `<button type="button" data-b="${k}">${esc(T(L, ...n))}</button>`).join('')}</div>
        <div class="habrow"><div class="out-map"></div><div class="out-list"></div></div>
        <h2 class="rule">${T(L, 'Çiftliktekiler', 'On the farm')}</h2><div class="tiles big">${Object.entries(G.animals).filter(([, a]) => a.owned).map(([id, a]) => C.tile({ page: 'animal-' + id, n: a.n[L] })).join('')}</div>`;
      const show = () => {
        const as = Object.entries(G.animals).filter(([, a]) => (a.b || []).includes(bio)).map(([id, a]) => ({ id, a, w: a.bw[a.b.indexOf(bio)] })).sort((x, y) => y.w - x.w);
        el.querySelector('.out-map').innerHTML = C.habitat([bio], L);
        el.querySelector('.out-list').innerHTML = `<div class="tiles big">${as.map(({ id, a }) => C.tile({ page: 'animal-' + id, n: a.n[L] }, a.beh === 'hostile' ? `<span class="tl-w">${T(L, 'saldırır', 'attacks')}</span>` : a.tame ? `<span class="tl-p">${T(L, 'evcilleşir', 'can be tamed')}</span>` : ' ')).join('')}</div>`;
        press(el, '[data-b]', b => b.dataset.b === bio);
      };
      el.addEventListener('click', (e) => { const b = e.target.closest('[data-b]'); if (b) { bio = b.dataset.b; setArg('animals', bio); show(); } });
      show(); reveal(el);
    }

    /* ================= eşya kataloğu ================= */
    const fold = (s) => s.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'i');
    function items(el, L, arg) {
      const cats = Object.keys(D.ICAT).filter(c => Object.values(G.items).some(i => i.c === c));
      let cat = cats.includes(arg) ? arg : cats[0], sort = 'p', q = '';
      const sold = new Set(Object.values(G.shops).flatMap(S => S.sell || []));
      el.innerHTML = `${head(T(L, 'Eşya kataloğu', 'Item catalogue'))}
        <div class="cat-bar"><input type="search" class="cat-q" placeholder="${T(L, 'Katalogda bul', 'Find in the catalogue')}" aria-label="${T(L, 'Katalogda bul', 'Find in the catalogue')}">
        <div class="seg" role="group" aria-label="${T(L, 'Sırala', 'Sort')}"><button type="button" data-s="p">${T(L, 'Fiyat', 'Price')}</button><button type="button" data-s="n">${T(L, 'Ad', 'Name')}</button></div></div>
        <div class="seg wrap cats" role="group">${cats.map(c => `<button type="button" data-g="${c}">${esc(D.ICAT[c][L])}</button>`).join('')}</div><div class="out-items"></div>`;
      const show = () => {
        const f = fold(q);
        let l = Object.entries(G.items).filter(([, i]) => (f ? fold(i.n[L]).includes(f) && i.c !== 'heirloom' : i.c === cat));
        l = l.sort((a, b) => (sort === 'p' ? b[1].p - a[1].p : 0) || a[1].n[L].localeCompare(b[1].n[L], L));
        const html = `<div class="tiles big">${l.map(([id, i]) => C.tile({ page: 'item-' + id, n: i.n[L] }, i.p > 0 ? `<span class="tl-p${sold.has(id) ? '' : ' val'}">${esc(money(i.p, L))}</span>` : ' ')).join('')}</div>`;
        el.querySelector('.out-items').innerHTML = !l.length ? `<p class="cap">${T(L, 'Katalogda böyle bir eşya yok.', 'No such item in the catalogue.')}</p>` : cat === 'heirloom' && !f ? spoil(html) : html + (l.some(([id, i]) => i.p > 0 && !sold.has(id)) ? `<p class="cap">${T(L, 'Soluk yazılan eşyanın değeridir; dükkânda satılmaz.', 'Faded prices are an item’s worth; shops do not sell it.')}</p>` : '');
        press(el, '[data-g]', b => !f && b.dataset.g === cat); press(el, '[data-s]', b => b.dataset.s === sort);
      };
      el.addEventListener('click', (e) => {
        const g = e.target.closest('[data-g]'), s = e.target.closest('[data-s]');
        if (g) { cat = g.dataset.g; q = ''; el.querySelector('.cat-q').value = ''; setArg('items', cat); show(); }
        if (s) { sort = s.dataset.s; show(); }
      });
      el.querySelector('.cat-q').addEventListener('input', (e) => { q = e.target.value.trim(); show(); });
      show(); reveal(el);
    }

    /* ================= kasabalar ================= */
    function towns(el, L, arg) {
      const bs = Object.keys(G.buildings).filter(b => (G.buildings[b].svc || []).length && G.towns.some(t => t.b.includes(b)));
      let on = (arg || '').split('+').filter(b => bs.includes(b));
      el.innerHTML = `${head(T(L, 'Kasabalar', 'Towns'))}
        <div class="seg wrap" role="group" aria-label="${T(L, 'Aradığın yapılar', 'Buildings you need')}">${bs.map(b => `<button type="button" data-b="${b}">${esc(G.buildings[b].n[L])}</button>`).join('')}</div><div class="out-map"></div><div class="out-list"></div>`;
      const show = () => {
        const ok = G.towns.filter(t => on.every(b => t.b.includes(b)));
        el.querySelector('.out-map').innerHTML = C.mapBox(C.allBox(), { cls: 'towns', px: 1100, marks: C.townMarks(L, on.length ? ok.map(t => t.id) : null) });
        el.querySelector('.out-list').innerHTML = `<div class="tw">${ok.map(t => `<a class="tw-r" href="#/a/town-${t.id}"><b>${esc(t.n[L])}</b><span>${esc((G.townKinds[t.kind] || { n: { tr: '', en: '' } }).n[L])}</span><small>${t.b.filter(b => bs.includes(b)).length} ${T(L, 'yapı', 'buildings')}</small></a>`).join('') || `<p class="cap">${T(L, 'Hepsi bir arada hiçbir kasabada yok.', 'No town has all of these.')}</p>`}</div>`;
        press(el, '[data-b]', b => on.includes(b.dataset.b));
      };
      el.addEventListener('click', (e) => { const b = e.target.closest('[data-b]'); if (!b) return; const k = b.dataset.b; on = on.includes(k) ? on.filter(x => x !== k) : on.concat(k); setArg('towns', on.join('+')); show(); });
      show(); reveal(el);
    }

    /* ================= tuşlar ================= */
    const PAD = [['L2', 92, 26], ['L1', 92, 48], ['R2', 268, 26], ['R1', 268, 48], ['UP', 92, 86], ['LEFT', 74, 104], ['RIGHT', 110, 104], ['DOWN', 92, 122], ['TRI', 268, 84], ['SQ', 248, 104], ['O', 288, 104], ['X', 268, 124], ['L3', 136, 146], ['R3', 224, 146], ['SHARE', 128, 78], ['TP', 180, 86], ['OPT', 232, 78]];
    function padSvg(L, on) {
      const by = {};
      for (const k of G.keys) if (k.pad) (by[k.pad] = by[k.pad] || []).push(k);
      return `<svg class="pad" viewBox="0 0 360 230" role="img" aria-label="${T(L, 'Oyun kolu', 'Controller')}"><path class="pd-b" d="M84 62h192c30 0 46 18 54 52 9 38 14 76 4 92-9 14-27 12-39-6l-21-34H86l-21 34c-12 18-30 20-39 6-10-16-5-54 4-92 8-34 24-52 54-52z"/>${PAD.map(([p, x, y]) => {
        const K = by[p] || [], w = p === 'TP' ? 64 : /^[LR][12]$/.test(p) ? 44 : p === 'L3' || p === 'R3' ? 38 : /SHARE|OPT/.test(p) ? 14 : 19, h = p === 'TP' ? 34 : /^[LR][12]$/.test(p) ? 16 : p === 'L3' || p === 'R3' ? 38 : /SHARE|OPT/.test(p) ? 20 : 19;
        const lb = { X: '✕', O: '○', SQ: '□', TRI: '△', UP: '▲', DOWN: '▼', LEFT: '◀', RIGHT: '▶', TP: '', SHARE: '', OPT: '' }[p];
        return `<g class="pd${K.length ? ' has' : ''}${on === p ? ' on' : ''}" data-p="${p}"><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${/^[LR][12]$/.test(p) || p === 'TP' ? 5 : Math.min(w, h) / 2}"/><text x="${x}" y="${y + 4}">${lb === undefined ? p : lb}</text></g>`;
      }).join('')}</svg>`;
    }
    function keys(el, L, arg, embed) {   // embed: makalenin içinde; başlık yazmaz, adresi değiştirmez
      let k = G.keys.find(x => x.id === arg) || G.keys.find(x => x.id === 'interact');
      const pads = (p) => G.keys.filter(x => x.pad === p);
      el.innerHTML = `${embed ? '' : head(T(L, 'Tuşlar', 'Controls'))}<p class="k-now" aria-live="polite"></p><div class="k-top"><div class="k-kb"></div><div class="k-pad"></div></div>
        <div class="k-list">${G.keys.map(x => `<button type="button" data-id="${x.id}"><span>${esc(x.n[L])}</span><i></i><kbd>${x.kb.map(c => esc(C.kbName(c, L))).join('</kbd> <kbd>')}</kbd>${x.pad ? `<kbd class="pdk">${esc(C.padName(x.pad))}</kbd>` : ''}</button>`).join('')}</div>`;
      const show = () => {
        el.querySelector('.k-kb').innerHTML = C.keyboard(L, k.kb, true);
        el.querySelector('.k-pad').innerHTML = padSvg(L, k.pad);
        el.querySelector('.k-now').innerHTML = `<b>${esc(k.n[L])}</b> ${k.kb.map(c => `<kbd>${esc(C.kbName(c, L))}</kbd>`).join(' ')}${k.pad ? ` <span>${T(L, 'kolda', 'on a controller')}</span> <kbd>${esc(C.padName(k.pad))}</kbd>` : ''}`;
        press(el, '.k-list [data-id]', b => b.dataset.id === k.id);
      };
      const pick = (x, save) => { if (x && x !== k) { k = x; if (save && !embed) setArg('keys', k.id); show(); } };
      el.addEventListener('click', (e) => {
        const b = e.target.closest('[data-id]'), c = e.target.closest('[data-k]'), p = e.target.closest('[data-p]');
        if (b) pick(G.keys.find(x => x.id === b.dataset.id), 1);
        else if (c && c.dataset.k) pick(G.keys.find(x => x.id === c.dataset.k), 1);
        else if (p) { const l = pads(p.dataset.p); pick(l[(l.indexOf(k) + 1) % l.length], 1); }
      });
      // gerçek klavyeye basınca da ne yaptığını söyler
      const down = (e) => {
        if (!el.isConnected) { document.removeEventListener('keydown', down); return; }
        if (/INPUT|TEXTAREA/.test((document.activeElement || {}).tagName) || e.ctrlKey || e.metaKey) return;
        const x = G.keys.find(z => z.kb.includes(e.code));
        if (x && e.code !== 'Tab') { if (e.code === 'AltLeft') e.preventDefault(); pick(x); }
      };
      document.addEventListener('keydown', down);
      show();
    }

    return { weapons, horses, animals, items, towns, keys, ride, MI };
  }
  root.WikiPages = { create };
})(typeof self !== 'undefined' ? self : this);
