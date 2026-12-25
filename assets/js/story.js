/* Frontier's End Wiki — Hikâye sayfası (#/story, #/story/<bölüm>)
   ------------------------------------------------------------
   Anlatım assets/data/articles-story.js'ten, oyunun kendi sözleri assets/data/story.js'ten gelir. Başlıklar açık,
   bölümlerin içi SPOILER düğmesinin arkasındadır. Kadın karakterde değişen sözler iki biçimiyle yazılır, üstteki
   düğme (Erkek / Kadın) hangisinin görüneceğini seçer. */
(function (root) {
  'use strict';
  function create({ C, S, X, spoil, text, ico, setArg }) {
    const { esc } = C;
    const typo = (s, L) => (L === 'en' ? String(s).replace(/(^|[\s(>])"/g, '$1“').replace(/"/g, '”').replace(/'/g, '’') : String(s));
    const T = (L, tr, en) => (L === 'tr' ? tr : en);
    /* çiftin o dildeki metni; dörtlüyse [erkek TR, erkek EN, kadın TR, kadın EN] */
    const two = (a, b) => (a === b ? a : `<span class="vm">${a}</span><span class="vf">${b}</span>`);
    const name = (h, L) => h.replace(/\{P\}/g, `<i class="me">${T(L, 'Senin adın', 'Your name')}</i>`);
    const gs = (p, L, raw) => { const i = L === 'tr' ? 0 : 1, f = (s) => name(raw ? typo(s, L) : esc(typo(s, L)), L); return p.length > 2 ? two(f(p[i]), f(p[i + 2])) : f(p[i]); };
    /* wikinin kendi cümlesi: **kalın**, [[tuş]], bağlantı ve {erkek|kadın} */
    const ws = (p, L) => { const s = typo(p[L === 'tr' ? 0 : 1], L), g = (k) => text(s.replace(/\{([^{}|]*)\|([^{}]*)\}/g, (q, a, b) => (k ? b : a)), L); return /\{[^{}|]*\|/.test(s) ? two(g(0), g(1)) : g(0); };

    /* ---------- konuşmalar ---------- */
    const IF = { knows: ['Babanın kim olduğunu biliyorsan', 'If you know who your father was'], hauler: ['Yanında çalışıyorsa', 'If he works for you'], tutanak: ['Tutanağı bulduysan', 'If you have the record'], pebble: ['Çakıl koyduysan', 'If you laid a pebble'], horse: ['Kısrağın yanındaysa', 'If your mare is with you'], harmonica: ['Armonika sendeyse', 'If you have the harmonica'] };
    const ACT = { gun: ['Tabancasını masaya koyar.', 'He lays his gun on the desk.'], shot: ['Silah patlar.', 'A shot.'], page: ['İncil’in arasından bir sayfa çıkarır.', 'He takes a page out of his Bible.'], twig: ['Ateşe bir dal atar.', 'He puts a twig on the fire.'], fire: ['Ateşe bakar.', 'He looks into the fire.'], away: ['Gözlerini kaçırır.', 'He looks away.'] };
    const tag = (n, L) => (n.alt ? `<em class="tg">${T(L, 'Kütük sayfası yoksa', 'Without the register page')}: ${gs(n.alt[1], L)}</em>` : n.if ? `<em class="tg">${esc(IF[n.if][L === 'tr' ? 0 : 1])}</em>` : n.f ? `<em class="tg">${T(L, 'Kadın karakterde', 'With a female character')}</em>` : '');
    const isEnd = (n) => n && n.ask && n.ask.some(o => o.k && JSON.stringify(o.go || []).match(/"(fate|end):/));
    let uid = 0;
    const act = (n, L) => `<p class="dir">${esc((ACT[n.act] || ['Susar.', 'Silence.'])[L === 'tr' ? 0 : 1])}</p>`;
    function lines(L, nodes) {
      return (nodes || []).map(n => {
        if (n.menu) return `<div class="qs">${n.menu.filter(o => (o.go || []).length).map(o => `<div class="qa">${tag(o, L)}<p class="mine">${gs(o.t, L)}</p>${lines(L, o.go)}</div>`).join('')}</div>`;
        if (n.ask) return ask(L, n.ask.map(o => ({ o, h: lines(L, o.go) })));
        if (n.w) return `<p class="ln">${tag(n, L)}<b>${gs(X.who[n.w], L)}</b> ${gs(n.t, L)}</p>`;
        if (n.do === 'paper:tutanak') return `<p class="dir">${T(L, 'Kaydı okursun.', 'You read the record.')}</p>`;
        return n.act || n.p >= 1.6 ? act(n, L) : '';
      }).join('');
    }
    /* seçenekler: düğmeye basınca o cevabın devamı görünür */
    function ask(L, list, cls = '') {
      const id = 'k' + (++uid);
      return `<div class="opts ${cls}" data-tabs><div class="opt-b" role="group" aria-label="${T(L, 'Cevaplar', 'Answers')}">${list.map((x, i) => `<button type="button" data-tab="${id}-${i}" aria-pressed="${!i}">${gs(x.o.t, L)}</button>`).join('')}</div>${list.map((x, i) => `<div class="opt" id="${id}-${i}"${i ? ' hidden' : ''}>${tag(x.o, L)}${x.h}</div>`).join('')}</div>`;
    }
    const talk = (k, L, open) => { const ns = X.talk[k].filter(n => !isEnd(n)); return `<details class="tk"${open ? ' open' : ''}><summary>${T(L, 'Konuşmanın tamamı', 'The whole conversation')}</summary><div class="tk-b">${lines(L, ns)}</div></details>`; };
    /* yüzleşmenin ve finalin seçimleri: oyunun sözü, cevabı ve sonucu */
    const choices = (k, out, L) => { const n = X.talk[k].find(isEnd); return ask(L, n.ask.map(o => ({ o, h: lines(L, o.go) + `<p class="out">${ws(out[o.k], L)}</p>` })), 'end'); };

    /* ---------- kâğıtlar ve notlar ---------- */
    const paper = (t, x, L) => `<figure class="ppr"><figcaption>${gs(t, L)}</figcaption><div>${gs(x, L, 1)}</div></figure>`;
    const note = (k, L) => { const n = X.notes[k]; return `<p class="nt"><span>${T(L, 'İsimler defteri', 'Book of Names')} · ${gs(n.t, L)}</span>${gs(n.x, L)}</p>`; };
    const pic = (n) => `<img class="kr" src="assets/img/hikaye/${n}.webp" width="1280" height="582" alt="" loading="lazy" decoding="async">`;
    const face = (f, cls = '') => C.pic('person-' + f, true, cls);

    /* ---------- bölümün parçaları ---------- */
    const B = {
      p: (x, L) => `<p>${ws(x, L)}</p>`,
      h: (x, L) => `<h3>${ws(x, L)}</h3>`,
      ul: (x, L) => `<ul class="tips">${x.map(y => `<li>${ws(y, L)}</li>`).join('')}</ul>`,
      im: (x) => pic(x),
      tl: (x, L) => `<ol class="tl">${x.map(([d, y]) => `<li><b>${ws(d, L)}</b><span>${ws(y, L)}</span></li>`).join('')}</ol>`,
      film: ([a, b], L) => `<details class="tk"><summary>${T(L, 'Konuşmalar', 'Dialogue')}</summary><div class="tk-b">${X.film.slice(a, b + 1).map(l => (l.w ? `<p class="ln"><b>${gs(l.w, L)}</b> ${gs(l.t, L)}</p>` : `<p class="ln far"><b>${T(L, 'Ses', 'Voice')}</b> ${gs(l.t, L)}</p>`)).join('')}</div></details>`,
      paper: (k, L) => paper(X.papers[k].t, X.papers[k].x, L),
      note: (k, L) => note(k, L),
      ruin: (x, L) => x.map(([k, w]) => `<details class="tr"><summary><b>${ws(w, L)}</b><span>${gs(X.ruins[k].t, L)}</span></summary><div class="tr-b">${paper(X.ruins[k].t, X.ruins[k].x, L)}</div></details>`).join(''),
      tr: (x, L) => x.map(y => `<details class="tr"><summary><b>${ws(y.t, L)}</b><span>${ws(y.c, L)}</span></summary><div class="tr-b"><p>${ws(y.p, L)}</p>${y.paper ? B.paper(y.paper, L) : ''}${y.talk ? talk(y.talk, L) : ''}${y.note ? note(y.note, L) : ''}</div></details>`).join(''),
      say: (g, L, b) => `<dl class="vo">${b.k.map(([k, w]) => `<div><dt>${ws(w, L)}</dt><dd>${gs(X[g][k], L)}</dd></div>`).join('')}</dl>`,
      who: (x, L) => {
        const id = 'w' + (++uid);
        return `<div class="cast" data-tabs><div class="faces" role="group" aria-label="${T(L, 'Kişiler', 'People')}">${x.map((y, i) => `<button type="button" data-tab="${id}-${i}" aria-pressed="${!i}"><span class="plate">${y.f[0] ? face(y.f[0]) : C.pic('item-wildflower', true)}</span><span>${gs(y.n, L)}</span></button>`).join('')}</div>
          ${x.map((y, i) => `<div class="who${y.f[0] ? '' : ' solo'}" id="${id}-${i}"${i ? ' hidden' : ''}>${y.f[0] ? `<div class="pr">${y.f.map((f, j) => `<figure><span class="plate">${face(f)}</span>${y.f[1] ? `<figcaption>${j ? '1876' : '1890'}</figcaption>` : ''}</figure>`).join('')}</div>` : ''}<div><h3>${gs(y.n, L)}</h3><dl class="facts">${y.d.map(([d, v]) => `<div><dt>${ws(d, L)}</dt><dd>${ws(v, L)}</dd></div>`).join('')}</dl>${y.b.map(z => `<p>${ws(z, L)}</p>`).join('')}</div></div>`).join('')}</div>`;
      },
      five: (x, L) => {
        const id = 'f' + (++uid);
        return `<div class="cast" data-tabs><div class="faces five" role="group" aria-label="${T(L, 'Beş imza', 'Five signatures')}">${x.map((y, i) => `<button type="button" data-tab="${id}-${i}" aria-pressed="${!i}"><span class="plate">${face(y.f)}</span><span>${gs(y.n, L)}</span></button>`).join('')}</div>
          ${x.map((y, i) => `<div class="fv" id="${id}-${i}"${i ? ' hidden' : ''}><h3>${gs(y.n, L)}</h3><p>${ws(y.w, L)}</p>${talk(y.talk, L)}<h4>${T(L, 'Seçimler ve sonuçları', 'Choices and what follows')}</h4>${choices(y.talk, y.o, L)}${y.end ? `<p>${ws(y.end, L)}</p>` : ''}${y.note ? note(y.note, L) : ''}</div>`).join('')}</div>`;
      },
      ends: (k, L, b) => choices(k, b.o, L),
      ach: (x, L) => `<ul class="ach">${X.ach.map(a => `<li>${ico('trophy')}<div><b>${gs(a.n, L)}</b><span>${gs(a.d, L)}</span><p>${ws(x[a.id], L)}</p></div></li>`).join('')}</ul>`,
    };
    const body = (c, L) => `<p class="ld">${ws(c.s, L)}</p>` + c.b.map(b => (b.talk ? talk(b.talk, L, b.open) : Object.keys(B).filter(k => b[k] !== undefined).map(k => B[k](b[k], L, b)).join(''))).join('');

    const shut = (h, fold) => spoil(h).replace('class="spoil blk"', `class="spoil blk${fold ? ' fold' : ''}"`).replace('class="spoil-c"', 'class="spoil-c" inert');

    /* ---------- Hikâye Filmi: tek parça video, bölümler, iki dilde altyazı ---------- */
    const clock = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`, V = 'assets/video/hikaye-filmi';
    const movie = (M, L) => `<section class="sheet mov" id="ch-movie"><h2>${ws(M.t, L)}</h2><p class="ld">${ws(M.s, L)}</p>${shut(`<video controls playsinline preload="none" width="1280" height="582" poster="assets/img/hikaye/film.webp" aria-label="${ws(M.t, L)}"><source src="${V}.mp4" type="video/mp4">${[['tr', 'Türkçe'], ['en', 'English']].map(([l, n]) => `<track kind="subtitles" srclang="${l}" label="${n}" src="${V}.${l}.vtt"${l === L ? ' default' : ''}>`).join('')}</video><p class="mv-s" aria-hidden="true"></p>
      <ol class="mv-c">${M.ch.map(([t, n]) => `<li><button type="button" data-at="${t}"><span>${clock(t)}</span>${ws(n, L)}</button></li>`).join('')}</ol>`)}</section>`;
    function player(box, M) {
      const v = box.querySelector('video'), bs = [...box.querySelectorAll('[data-at]')];
      const go = (t) => { const f = () => { v.currentTime = t; }; if (v.readyState > 0) f(); else { v.addEventListener('loadedmetadata', f, { once: true }); v.load(); } const p = v.play(); if (p) p.catch(() => {}); };
      const mark = () => { let on = -1; if (v.currentTime > 0) M.ch.forEach(([t], i) => { if (v.currentTime >= t - 0.3) on = i; }); bs.forEach((b, i) => (i === on ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'))); };
      box.addEventListener('click', (e) => { const b = e.target.closest('[data-at]'); if (b) go(+b.dataset.at); else if (e.target.closest('.spoil-b')) setTimeout(() => { if (!box.querySelector('.spoil.open')) v.pause(); }, 0); });
      for (const k of ['timeupdate', 'seeking']) v.addEventListener(k, mark);
      /* dar ekranda altyazı videonun altındaki satırda akar (tarayıcı onu küçük yazar ve yüzlerin üstüne bindirir); tam ekranda görüntünün üstündedir */
      const bar = box.querySelector('.mv-s'), mq = root.matchMedia('(max-width: 700px)'), tracks = [...v.textTracks]; let cur = null, full = false;
      const text = () => { bar.textContent = cur && cur.mode === 'hidden' ? [...(cur.activeCues || [])].map(c => c.getCueAsHTML().textContent).join('\n') : ''; };
      const place = () => {
        const below = mq.matches && !full, on = tracks.find(t => t.mode === 'showing');
        if (on) cur = on; else if (cur && cur.mode === 'disabled') cur = null;   // altyazı menüden kapatıldı
        if (cur) { const m = below ? 'hidden' : 'showing'; if (cur.mode !== m) cur.mode = m; }
        bar.classList.toggle('on', !!(below && cur && v.played.length)); text();
      };
      for (const t of tracks) t.addEventListener('cuechange', text);
      v.textTracks.addEventListener('change', place); v.addEventListener('play', place); mq.addEventListener('change', place);
      v.addEventListener('fullscreenchange', () => { full = document.fullscreenElement === v; place(); });
      v.addEventListener('webkitbeginfullscreen', () => { full = true; place(); }); v.addEventListener('webkitendfullscreen', () => { full = false; place(); });
    }

    let fem = false;
    function story(el, L, arg) {
      const N = S.chapters, all = T(L, 'Hepsini aç', 'Open all'), none = T(L, 'Hepsini kapat', 'Close all');
      el.classList.toggle('fem', fem);
      el.innerHTML = `<header class="st-h"><h1 class="pg-h">${ws(S.title, L)}</h1><p class="st-n">${ws(S.name, L)}</p></header>
        <div class="sheet st-in">
          <ul class="tips">${S.how.map(x => `<li>${ws(x, L)}</li>`).join('')}</ul>
          <ol class="toc">${N.map(c => `<li><a href="#/story/${c.k}">${ws(c.t, L)}</a></li>`).join('')}</ol>
          <div class="st-c"><span class="cap" id="st-sex">${T(L, 'Karakterin', 'Your character')}</span><div class="seg" role="group" aria-labelledby="st-sex"><button type="button" data-sex="" aria-pressed="${!fem}">${T(L, 'Erkek', 'Male')}</button><button type="button" data-sex="1" aria-pressed="${fem}">${T(L, 'Kadın', 'Female')}</button></div><button type="button" class="btn all">${esc(all)}</button></div>
        </div>
        ${S.movie.ch.length ? movie(S.movie, L) : ''}
        ${N.map((c, i) => `<section class="sheet chp" id="ch-${c.k}"><h2><i>${i + 1}</i>${ws(c.t, L)}</h2>${shut(body(c, L), 1)}</section>`).join('')}`;
      const $$ = (s) => [...el.querySelectorAll(s)], btn = el.querySelector('.all');
      el.addEventListener('click', (e) => {
        const t = e.target.closest && e.target.closest('[data-tab]');
        if (t) {
          const box = t.closest('[data-tabs]');
          for (const b of t.parentNode.children) { const on = b === t; b.setAttribute('aria-pressed', String(on)); const p = document.getElementById(b.dataset.tab); if (p && box.contains(p)) p.hidden = !on; }
          if (t.scrollIntoView && t.parentNode.scrollWidth > t.parentNode.clientWidth) t.parentNode.scrollLeft = t.offsetLeft - t.parentNode.clientWidth / 2 + t.offsetWidth / 2;
        }
        const s = e.target.closest && e.target.closest('[data-sex]');
        if (s) { fem = !!s.dataset.sex; el.classList.toggle('fem', fem); for (const b of $$('[data-sex]')) b.setAttribute('aria-pressed', String(b === s)); }
        const a = e.target.closest && e.target.closest('.toc a');
        if (a) { e.preventDefault(); const k = a.getAttribute('href').split('/').pop(); setArg('story', k); jump(k, true); }
        setTimeout(label, 0);
      });
      const mv = el.querySelector('.mov'); if (mv) player(mv, S.movie);
      const folds = () => $$('.chp > .spoil');
      const label = () => { btn.textContent = folds().every(x => x.classList.contains('open')) ? none : all; };
      btn.addEventListener('click', () => { const open = !folds().every(x => x.classList.contains('open')); for (const f of folds()) if (f.classList.contains('open') !== open) f.querySelector(':scope > .spoil-b').click(); });
      const jump = (k, smooth) => { const h = document.getElementById('ch-' + k); if (h) h.scrollIntoView({ block: 'start', behavior: smooth && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'auto' }); };
      if (arg) jump(arg);
    }
    return { story };
  }
  root.WikiStory = { create };
})(typeof self !== 'undefined' ? self : this);
