/* Frontier's End Wiki — arayüz
   ------------------------------------------------------------
   Adresler: #/ · #/q/<soru> · #/a/<sayfa> · #/topics[/kategori] · #/map[/<sayfa> | /<kasaba>..<kasaba>]
             #/weapons #/horses #/animals #/items #/towns #/keys (assets/js/pages.js) · #/story[/bölüm] (assets/js/story.js)
   Soruyu assets/js/brain.js anlar ve cevaplar; cevabın kartını assets/js/cards.js çizer. */
(function () {
  'use strict';
  const { CATS, FAQ, DEPTS, UI } = window.WIKI_APP;
  const G = window.WIKI_GAME, DATA = window.WikiData, MAP = window.WIKI_MAP, WS = window.WikiSearch;
  const BASE = window.WIKI_ARTICLES || [];
  // makalelerdeki sayılar ve veri sayfaları oyunun verisinden (assets/data/game.js) gelir
  const errs = DATA.fill(BASE, G);
  if (errs.length) console.warn('Wiki: çözülemeyen yer tutucular', errs);
  const ENT = DATA.entities(G);
  const ARTICLES = BASE.concat(ENT);
  const ENGINE = WS.create(ARTICLES, window.WIKI_CONCEPTS || {});
  const BRAIN = window.WikiBrain.create({ G, routes: window.WIKI_ROUTES, articles: ARTICLES, concepts: window.WIKI_CONCEPTS || {}, search: ENGINE, S: WS, D: DATA, words: window.WIKI_WORDS, phrases: window.WIKI_PHRASES, facts: window.WIKI_FACTS });
  const byId = new Map(ARTICLES.map(a => [a.id, a]));
  const NAMES = DATA.nameIndex(ENT, WS.fold);
  const onMap = new Set(MAP.marks.map(m => m.link));
  const CARDS = window.WikiCards.create({ G, R: window.WIKI_ROUTES, D: DATA, MAP });

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = CARDS.esc;
  const enc = encodeURIComponent;
  const upFirst = (s, L) => s.replace(/^[a-zçğıöşü]/, c => c.toLocaleUpperCase(L === 'tr' ? 'tr' : 'en'));

  /* ---------- simgeler (24×24, çizgi) ---------- */
  const P = {
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
    flame: '<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/>',
    horseshoe: '<path d="M6.5 19v-7a5.5 5.5 0 0 1 11 0v7"/><path d="M4.5 19h4M15.5 19h4"/>',
    paw: '<circle cx="6.8" cy="10.5" r="1.7"/><circle cx="10.2" cy="6.8" r="1.7"/><circle cx="14.2" cy="6.8" r="1.7"/><circle cx="17.5" cy="10.5" r="1.7"/><path d="M12.2 11.5c-2.8 0-4.8 3.3-4.8 5.3 0 1.7 1.4 2.4 2.9 2.1.9-.2 1.3-.6 1.9-.6s1 .4 1.9.6c1.5.3 2.9-.4 2.9-2.1 0-2-2-5.3-4.8-5.3z"/>',
    coin: '<circle cx="12" cy="12" r="9"/><path d="M14.5 9.5c-.5-1-1.5-1.5-2.5-1.5-1.4 0-2.5.8-2.5 2s1 1.7 2.5 2 2.5.8 2.5 2-1.1 2-2.5 2c-1 0-2-.5-2.5-1.5M12 6.5V8M12 16v1.5"/>',
    store: '<path d="M4 10h16l-1.5-5h-13z"/><path d="M5.5 10v10h13V10"/><path d="M10 20v-5h4v5"/>',
    star: '<path d="m12 3.5 2.5 5.2 5.7.8-4.1 4 1 5.6L12 16.4l-5.1 2.7 1-5.6-4.1-4 5.7-.8z"/>',
    town: '<path d="M3 20h18"/><path d="M5 20v-9l4-3 4 3v9"/><path d="M13 20v-7h6v7"/><path d="M9 20v-4"/>',
    house: '<path d="M4 11 12 4l8 7"/><path d="M6 10v10h12V10"/><path d="M10 20v-6h4v6"/>',
    gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v3M12 18.2v3M4.5 4.5l2.1 2.1M17.4 17.4l2.1 2.1M2.8 12h3M18.2 12h3M4.5 19.5l2.1-2.1M17.4 6.6l2.1-2.1"/>',
    bag: '<path d="M5.5 8.5h13l-1.2 11.5H6.7z"/><path d="M9 8.5V7a3 3 0 0 1 6 0v1.5"/>',
    gun: '<path d="M3 8h17v3.2h-9.5L9 18.5H5.2l1.6-7.3H3z"/><path d="M10.5 11.2c0 1.6 1 2.3 2.6 2.3"/>',
    pin: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
    trophy: '<path d="M8 4h8v5.5a4 4 0 0 1-8 0z"/><path d="M8 6H5.2c0 2.4 1.2 4 2.9 4.3M16 6h2.8c0 2.4-1.2 4-2.9 4.3"/><path d="M12 13.5V17M8.5 20h7"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    back: '<path d="M19 12H5M11 18l-6-6 6-6"/>',
    book: '<path d="M12 6.5C10 5 7 4.5 4 4.8v13c3-.3 6 .2 8 1.7 2-1.5 5-2 8-1.7v-13c-3-.3-6 .2-8 1.7zM12 6.5v13"/>',
    link: '<path d="M10 13.5a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1.2 1.2"/><path d="M14 10.5a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1.2-1.2"/>',
    ask: '<path d="M7 17 17 7M9 7h8v8"/>',
    eye: '<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    eyeOff: '<path d="M3 3l18 18M10.6 6.1A10 10 0 0 1 12 5.5c6.4 0 10 6.5 10 6.5a17 17 0 0 1-3.2 3.9M6.6 7.1C3.8 8.9 2 12 2 12s3.6 6.5 10 6.5a9.6 9.6 0 0 0 4.4-1"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
  };
  /* çizimi olmayan konuların küçük işareti: tuş, gösterge, telefon */
  const GLYPH = { controls: 'key', keybinds: 'key', hud: 'dial', touch: 'phone' };
  Object.assign(P, {
    key: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M4 16.5h16M10 8h4M10 11h4M10 8v5.5"/>',
    dial: '<circle cx="12" cy="12" r="8.5"/><path d="M12 12l4-4M12 3.5v2M20.5 12h-2M12 20.5v-2M3.5 12h2"/>',
    phone: '<rect x="2.5" y="6.5" width="19" height="11" rx="2"/><circle cx="7" cy="12" r="1.8"/><circle cx="17" cy="12" r="1.2"/>',
  });
  const ico = (k, cls = '') => `<svg class="ico ${cls}" viewBox="0 0 24 24" aria-hidden="true">${P[k] || ''}</svg>`;

  /* makalelerin başındaki çizimler */
  const ART = {
    hunger: 'stew', consumables: 'bread', thirst: 'canteen', sleep: 'bedroll', camp: 'bedroll firewood', cooking: 'cooked_big stew', health: 'bandage', temperature: 'coat_fur', poison: 'antidote', sickness: 'quinine',
    faint: 'smelling_salts', death: 'hl_ring', doctor: 'fe_med_case', medicine: 'herbal_tonic bandage', drunk: 'whiskey', clean: 'soap_bar', aging: 'pocket_watch', swimming: 'fish_trout',
    'horse-buy': 'horse:morgan', 'horse-tame': 'animal:whorse', 'horse-bond': 'horse_brush', 'horse-call': 'horse:mustang', 'horse-ride': 'horse:standardbred', 'horse-down': 'horse_reviver', wagon: 'hay', train: 'fe_rail_key', carriage: 'horseshoe',
    hunting: 'weapon:bow', pelts: 'bear_pelt', predators: 'animal:wolf', fishing: 'fishing_rod', legends: 'coat_lg_ghost', gold: 'gold_pan', ore: 'pickaxe', herbs: 'yarrow ginseng', treasure: 'treasure_map', explore: 'fe_survey_chain', binoculars: 'binoculars', trails: 'region_map',
    controls: '', keybinds: '', aim: 'weapon:schofield', weapons: 'weapon:winchester', wheel: 'weapon:cattleman', focus: 'fe_falcon_hood', time: 'pocket_watch', save: 'fe_dry_plate', satchel: 'fe_med_case', journal: 'region_map', hud: '', map: 'region_map', worldmap: 'treasure_map', start: 'weapon:cattleman', newgame: 'hat_cowboy', unlocks: 'fe_rail_key', skills: 'fe_deputy_star', achievements: 'fe_deputy_star', touch: '',
    wanted: 'fe_bail_receipt', surrender: 'fe_deputy_star', bountyhunters: 'fe_deputy_star', mask: 'mask_bandana', lockpick: 'lockpick', robbery: 'dynamite', evidence: 'fe_bail_receipt', brawl: 'weapon:knife', lasso: 'weapon:lasso', carry: 'deer_hide', honor: 'fe_deputy_star', roadevents: 'fe_bronze_spur', stealth: 'mask_sack', highground: 'weapon:rifle',
    business: 'gold_bar', supply: 'firewood', build: 'land_deed', monopoly: 'fe_ivory_rook', ownbank: 'gold_bar', oil: 'lantern', influence: 'cigar', bribery: 'cognac', payroll: 'fe_bail_receipt', guards: 'weapon:repeater',
    property: 'land_deed', homestead: 'stakes axe', mansion: 'hl_deed', money: 'gold_nugget', jobs: 'pickaxe', bank: 'gold_bar', trade: 'coffee', gambling: 'fe_red_chip', duel: 'weapon:cattleman', bounty: 'weapon:lasso',
    social: 'wildflower', romance: 'gold_ring', hotel: 'soap_bar', services: 'fe_brass_bell', clothes: 'hat_bowler coat_duster', crafting: 'coat_buck', towns: 'hat_bowler', club: 'cigar cognac', memorials: 'wildflower', townlife: 'fe_music_roll', graphics: 'fe_black_lens', settings: 'fe_glass_eye',
  };
  const artOf = (A) => (A.entity ? (CARDS.art(A.id) ? [A.id] : []) : (ART[A.id] || '').split(' ').filter(Boolean).map(x => (/:/.test(x) ? x.replace(':', '-') : 'item-' + x)).filter(p => CARDS.art(p)));
  /* makaleden etkileşimli sayfaya kapı */
  const DOOR = { weapons: 'weapons', aim: 'weapons', guards: 'weapons', 'horse-buy': 'horses', 'horse-ride': 'horses', hunting: 'animals', predators: 'animals', towns: 'towns', services: 'towns', consumables: 'items/food', medicine: 'items/med', herbs: 'items/herb', clothes: 'items/clothing', pelts: 'items/animal', train: 'map', carriage: 'map', keybinds: 'keys', newgame: 'story', 'place-ghost': 'story/rock' };

  /* ---------- dil ---------- */
  const LS = 'fe-wiki-lang';
  let lang = (() => {
    const u = new URLSearchParams(location.search).get('lang');
    if (u === 'tr' || u === 'en') return u;
    try { const s = localStorage.getItem(LS); if (s === 'tr' || s === 'en') return s; } catch (e) { /* özel pencere */ }
    return /^tr\b/i.test(navigator.language || '') ? 'tr' : 'en';
  })();
  const T = () => UI[lang];

  /* ---------- öğeler ---------- */
  const body = document.body;
  const form = $('.search'), input = $('#q'), clearBtn = $('.clear', form), goBtn = $('.go', form), list = $('#suggest');
  const view = $('#view'), faqBox = $('.faq'), deptBox = $('.depts'), navBox = $('.nav'), toastEl = $('.toast');
  let lastQuery = '', faqAt = Math.floor(Math.random() * FAQ.length);

  const deptArt = (d) => (d.img ? `<img class="pic still" src="assets/img/hikaye/${d.img}.webp" alt="" decoding="async">` : d.map ? CARDS.spot(d.map, lang, 1.5, d.w || 200) : d.keys ? `<span class="caps">${d.keys.map(k => `<kbd>${k.slice(3)}</kbd>`).join('')}</span>` : CARDS.pic(d.art, true) || CARDS.pic('item-region_map', true));
  function drawFaq() {
    const four = [0, 1, 2, 3].map(i => FAQ[(faqAt + i) % FAQ.length]);
    faqBox.innerHTML = four.map(f => `<a class="chip" href="#/q/${enc(f[lang])}">${esc(f[lang])}</a>`).join('') + `<button type="button" class="again">${esc(T().more)}</button>`;
  }
  faqBox.addEventListener('click', (e) => { if (e.target.closest('.again')) { faqAt = (faqAt + 4) % FAQ.length; drawFaq(); } });
  function applyLang() {
    const t = T();
    document.documentElement.lang = lang;
    input.placeholder = t.placeholder;
    input.setAttribute('aria-label', t.placeholder);
    goBtn.textContent = lang === 'tr' ? 'Sor' : 'Ask';
    clearBtn.setAttribute('aria-label', t.clear);
    for (const n of $$('[data-t]')) n.textContent = t[n.dataset.t];
    for (const b of $$('.lang button')) { const on = b.dataset.lang === lang; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }
    $('.foot-topics').textContent = t.topics(ARTICLES.length);
    $('.foot-v').textContent = t.dbNote(G.meta.version).replace(/\.$/, '');
    navBox.innerHTML = DEPTS.map(d => `<a href="#/${d.k}" data-k="${d.k}">${esc(d[lang])}</a>`).join('');
    deptBox.innerHTML = DEPTS.map(d => `<a class="dept d-${d.k}" href="#/${d.k}"><span class="dept-a">${deptArt(d)}</span><b>${esc(d[lang])}</b></a>`).join('').replace(/<a class="mm/g, '<span class="mm');
    drawFaq();
  }

  /* ---------- parçalar ---------- */
  const catLabel = (A, L = lang) => { const C = CATS[A.cat]; return `<a class="cat" href="#/topics/${A.cat}">${esc(C[L])}</a>`; };
  /* makalelerde kalın yazılan adlar (**Kinin**) o adın veri sayfasına bağlanır; başarım adları yalnız
     "başarım" geçen cümlede bağlanır (Kanun Kaçağı hem başlangıç hem başarım adıdır) */
  let here = '';
  const linkName = (name, L, text) => {
    const A = NAMES && NAMES[L].get(WS.fold(name));
    if (!A || A.id === here) return null;
    if (A.entity === 'ach' && here !== 'achievements' && !/başarım|achievement/i.test(text)) return null;
    return A.id;
  };
  const r = (text, q, L = lang) => ENGINE.render(text, q, L, linkName);
  /* SPOILER: oyunun sürprizini açan bilgi kapalı gelir. Satır içi ||…|| (assets/js/search.js render) ya da bölüm:
     makalenin spoil alanında adı geçen bölüm (lead, steps, tips, facts) ya da Tüm Konular'daki bir liste. Düğmeye basınca
     açılır, yeniden basınca kapanır (yalnız o sayfada; sayfa yenilenince yine kapalı) */
  const spoilBlock = (html) => { const S = T().spoil; return `<div class="spoil blk"><button type="button" class="spoil-b" aria-expanded="false">${ico('eyeOff', 'off')}${ico('eye', 'on')}<b>SPOILER</b><span class="spoil-s">${esc(S.show)}</span></button><div class="spoil-c" aria-hidden="true">${html}</div></div>`; };
  const spoilSec = (A, sec, html) => (html && Array.isArray(A.spoil) && A.spoil.includes(sec) ? spoilBlock(html) : html);
  const stepsHtml = (A, L, hot) => spoilSec(A, 'steps', `<ol class="steps">${A.steps[L].map(s => `<li${hot === s ? ' class="hot"' : ''}>${r(s, '', L)}</li>`).join('')}</ol>`);
  /* çubuk, harita ya da çizimle zaten gösterilen satırlar tabloda yinelenmez */
  const SHOWN = { weapon: ['dmg', 'clip'], horse: ['speed', 'stamina', 'health'], animal: ['habitat', 'pelt', 'meat', 'extra'] };
  const factsHtml = (A, L, page) => (A.facts[L].length ? spoilSec(A, 'facts', `<dl class="facts">${A.facts[L].filter(([l]) => !page || !(SHOWN[A.entity] || []).some(k => DATA.LBL[k][L] === l)).map(([l, v]) => `<div><dt>${esc(l)}</dt><dd>${r(v, '', L)}</dd></div>`).join('')}</dl>`) : '');
  const tipsHtml = (A, L, hot) => spoilSec(A, 'tips', `<ul class="tips">${A.tips[L].map(s => `<li${hot === s ? ' class="hot"' : ''}>${r(s, '', L)}</li>`).join('')}</ul>`);
  const leadHtml = (A, L, hl) => {
    const t = A.a[L], i = hl ? t.indexOf(hl) : -1;
    return spoilSec(A, 'lead', `<p class="lead">${i < 0 ? r(t, '', L) : r(t.slice(0, i), '', L) + `<mark class="hl">${r(hl, '', L)}</mark>` + r(t.slice(i + hl.length), '', L)}</p>`);
  };
  const plates = (A, big = true) => { const a = artOf(A); return a.length ? `<div class="arts${a.length > 1 ? ' two' : ''}">${a.map(p => CARDS.plate(p, big, /^(animal|horse|weapon)/.test(p) ? 'wide' : '')).join('')}</div>` : ''; };

  /* ---------- sıradaki sorular ---------- */
  const mi = (s) => ({ a: 'mı', ı: 'mı', e: 'mi', i: 'mi', o: 'mu', u: 'mu', ö: 'mü', ü: 'mü' })[[...s.toLocaleLowerCase('tr')].reverse().find(c => 'aeıioöuü'.includes(c))] || 'mi';
  const versus = (a, b, L) => (L === 'tr' ? `${a} ${mi(a)}, ${b} ${mi(b)}?` : `${a} or ${b}?`);
  const asQ = (s, L) => upFirst(s, L).replace(/[?.!]*$/, '?');
  function asksFor(id, L) {
    const A = byId.get(id), tr = L === 'tr';
    if (!A) return [];
    if (A.story) return [];   // hikâye soruları kendiliğinden önerilmez
    if (!A.entity) return [...(A.q[L] || []).slice(1, 3), ...(A.rel || []).map(x => byId.get(x)).filter(x => x && !x.entity && !x.story).map(x => x.q[L][0])].filter(Boolean).map(x => asQ(x, L));
    const n = A.title[L], k = A.key, o = [];
    if (A.entity === 'horse') {
      const hs = Object.keys(G.horses).sort((a, b) => G.horses[a].p - G.horses[b].p), i = hs.indexOf(k), m = hs[i + 1] || hs[i - 1];
      o.push(versus(n, G.horses[m].n[L], L), tr ? 'En dayanıklı at hangisi?' : 'Which horse has the most stamina?', tr ? 'En hızlı at hangisi?' : 'Which horse is the fastest?', tr ? `${n} ne kadar?` : `How much is the ${n}?`);
    } else if (A.entity === 'weapon') {
      const ws = Object.keys(G.weapons).filter(w => G.weapons[w].kind && G.weapons[w].kind === G.weapons[k].kind && w !== k);
      if (ws[0]) o.push(versus(n, G.weapons[ws[ws.length - 1]].n[L], L));
      if (G.weapons[k].clip) o.push(tr ? `${n} neleri tek atışta vurur?` : `What does the ${n} kill in one shot?`);
      o.push(tr ? `${n} nereden alınır?` : `Where can I buy the ${n}?`);
    } else if (A.entity === 'animal') {
      const a = G.animals[k];
      o.push(tr ? `${n} kaç mermide ölür?` : `How many shots to kill a ${n}?`, tr ? `${n} nerede yaşar?` : `Where does the ${n} live?`);
      if (a.pelt) o.push(tr ? `${G.items[a.pelt[0]].n.tr} nereye satılır?` : `Where can I sell a ${G.items[a.pelt[0]].n.en}?`);
    } else if (A.entity === 'item') {
      if (G.recipes.some(x => x.out && x.out[k])) o.push(tr ? `${n} nasıl yapılır?` : `How do I make ${n}?`);
      o.push(tr ? `${n} nereye satılır?` : `Where can I sell ${n}?`, tr ? `${n} nereden bulunur?` : `Where do I find ${n}?`, tr ? `${n} ne işe yarar?` : `What is ${n} for?`);
    } else if (A.entity === 'town') o.push(tr ? `${n} nerede?` : `Where is ${n}?`, tr ? `${n} kasabasında hangi işler var?` : `What jobs are there in ${n}?`, tr ? 'Hangi kasabalarda banka var?' : 'Which towns have a bank?');
    for (const x of (A.rel || []).slice(0, 2)) { const R = byId.get(x); if (R && !R.entity) o.push(asQ(R.q[L][0], L)); }
    return o;
  }
  /* önerilen her soru önce motora sorulur: cevabı olmayan ya da ekrandakini yineleyen önerilmez */
  function nextAsks(ids, L, seen, q0) {
    const out = [], had = new Set(seen);
    for (const q of ids.flatMap(id => asksFor(id, L))) {
      if (out.length >= 3) break;
      if (out.includes(q) || WS.fold(q) === WS.fold(q0 || '')) continue;
      const a = BRAIN.ask(q, { lang: L }), t = a.parts[0] && a.parts[0].text;
      if (a.none || !t || had.has(t)) continue;
      had.add(t); out.push(q);
    }
    return out;
  }
  function drawNext(box, ids, L, seen, q0) {
    setTimeout(() => {
      if (!box.isConnected) return;
      const qs = nextAsks(ids, L, seen, q0);
      if (qs.length) box.innerHTML = `<h3 class="sec">${esc(T().next)}</h3><div class="chips">${qs.map(q => `<a class="chip" href="#/q/${enc(q)}">${esc(q)}</a>`).join('')}</div>`;
    }, 60);
  }

  /* ---------- ana sayfa ---------- */
  function showHome() {
    body.dataset.mode = 'home';
    view.innerHTML = '';
    input.value = '';
    convo = { q: '', inn: null, out: null };
    syncButtons();
    document.title = T().htmlTitle;
  }

  /* ---------- cevap ---------- */
  let convo = { q: '', inn: null, out: null };   // önceki soru: "peki fiyatı?" gibi devam soruları için
  const pageLink = (A, L) => `<a class="more" href="#/a/${A.id}">${esc(A.title[L])}${ico('arrow')}</a>`;
  function answer(p, L) {
    const A = byId.get(p.page);
    here = A ? A.id : '';
    let html;
    if (p.kind === 'article' && A && !p.direct && p.yes === undefined && !p.card) {
      html = `${plates(A)}${catLabel(A, L)}<h2><a href="#/a/${A.id}">${esc(A.title[L])}</a></h2>${leadHtml(A, L, p.hl)}
        ${p.focus && (A.tips || { [L]: [] })[L].includes(p.focus) ? `<ul class="tips"><li class="hot">${r(p.focus, '', L)}</li></ul>` : ''}
        ${A.map ? CARDS.mapBox(CARDS.allBox(), { cls: 'towns', marks: CARDS.townMarks(L) }) : A.entity ? factsHtml(A, L) : stepsHtml(A, L, p.focus)}
        <a class="more" href="#/a/${A.id}">${esc(T().readMore)}${ico('arrow')}</a>`;
    } else {
      const stamp = p.yes === true ? T().yes : p.yes === false ? T().no : '';
      let t = p.text;
      if (stamp) t = upFirst(t.replace(/^(evet|hayır|yes|no)\b[,:.;]?\s*/i, ''), L);
      const card = CARDS.card(p.card, L), pages = [...new Set([p.page, ...(p.pages || [])])].map(x => byId.get(x)).filter(Boolean).slice(0, 3);
      const spoilCard = p.card && p.card.type === 'mapmark' && /^place-/.test(p.card.page) ? spoilBlock(card) : card;
      html = `${!card && A ? plates(A) : ''}${stamp ? `<span class="stamp ${p.yes ? 'yes' : 'no'}">${esc(stamp)}</span>` : ''}${t ? `<p class="ans">${r(t, '', L)}</p>` : ''}${p.focus && !p.direct && p.focus !== p.text ? `<p class="lead">${r(p.focus, '', L)}</p>` : ''}${spoilCard}
        ${pages.length ? `<div class="mores">${pages.map(x => pageLink(x, L)).join('')}</div>` : ''}`;
    }
    here = '';
    return `<section class="card sheet">${html}</section>`;
  }
  function showResults(q) {
    body.dataset.mode = 'view';
    lastQuery = q;
    if (input.value !== q) input.value = q;
    syncButtons();
    const t = T(), ctx = convo.q === q ? convo.inn : convo.out;
    const out = convo.q === q ? convo.force : undefined;   // sonuç açıkken dil düğmesine basıldı: cevap o dilde yazılır
    const res = BRAIN.ask(q, { lang, ctx, out });
    convo = { q, inn: ctx, out: res.ctx, force: out };
    const L = res.lang;
    document.title = `${q} · ${t.htmlTitle}`;
    const shown = new Set(res.parts.flatMap(p => [p.page, ...(p.pages || [])]));
    const rest = res.results.filter(x => !shown.has(x.id)).slice(0, 5);
    let html = res.fixed && res.fixed !== q ? `<p class="fix">${esc(t.fixed)}: <a href="#/q/${enc(res.fixed)}">${esc(res.fixed)}</a></p>` : '';
    if (res.none) {
      const own = res.parts[0] && res.parts[0].text;
      html += `<section class="empty sheet"><h2>${own ? r(own, '', L) : esc(t.none)}</h2>${own ? '' : `<p>${esc(t.noneHint)}</p>`}
        <div class="chips">${(rest.length ? rest.map(x => `<a class="chip" href="#/a/${x.id}">${esc(x.article.title[L])}</a>`) : FAQ.slice(0, 4).map(f => `<a class="chip" href="#/q/${enc(f[lang])}">${esc(f[lang])}</a>`)).join('')}</div></section>`;
      view.innerHTML = html;
      return;
    }
    html += res.parts.map(p => answer(p, L)).join('') + '<div class="next"></div>';
    if (rest.length) {
      html += `<section class="others"><h3 class="sec">${esc(t.others)}</h3>${rest.map(({ article: A }) => {
        const a = artOf(A)[0];
        return `<a class="item" href="#/a/${A.id}">${a ? CARDS.plate(a) : `<span class="plate none">${A.story ? ico('book', 'big') : ''}</span>`}<span class="i-b"><span class="t">${esc(A.title[L])}</span><span class="s">${ENGINE.render(ENGINE.snippet(A, q, L), q, L, () => null).replace(/<a class="ent"[^>]*>(.*?)<\/a>/g, '$1')}</span></span></a>`;
      }).join('')}</section>`;
    }
    view.innerHTML = html;
    CARDS.wire(view, L);
    drawNext($('.next', view), [...shown], L, res.parts.map(p => p.text), q);
    window.scrollTo(0, 0);
  }

  /* ---------- sayfa ---------- */
  function entityHtml(A, L) {
    const t = T(), k = A.key, h = (s) => `<h3>${esc(s)}</h3>`;
    const bars = (rows) => `<div class="bars">${rows.filter(x => x[1] != null).map(([n, v, m, s]) => `<div class="hb"><span class="hb-n">${esc(n)}</span>${CARDS.bar(v, m, v === m ? 'w' : '')}<span class="hb-v">${esc(s == null ? DATA.num(v, L) : s)}</span></div>`).join('')}</div>`;
    if (A.entity === 'weapon') {
      const W = G.weapons[k], all = Object.values(G.weapons), mx = (f) => Math.max(...all.map(w => f(w) || 0)), dmg = (w) => (w.dmg || 0) * (w.pellets || 1), tr = L === 'tr';
      const rows = [[tr ? 'Hasar' : 'Damage', dmg(W) || null, Math.max(...all.filter(w => !w.item).map(dmg))], [tr ? 'Menzil' : 'Range', W.range, mx(w => w.range)], [tr ? 'Şarjör' : 'Clip', W.clip || null, mx(w => w.clip)]];
      const an = Object.keys(G.animals).filter(a => !G.animals[a].owned).map(a => ({ page: 'animal-' + a, n: G.animals[a].n[L], v: BRAIN.hits(G.animals[a].hp, k) })).sort((x, y) => x.v - y.v);
      return bars(rows) + (W.clip ? h(t.hits) + CARDS.card({ type: 'shotsw', rows: an }, L) : '');
    }
    if (A.entity === 'horse') {
      const H = G.horses[k], all = Object.values(G.horses), mx = (f) => Math.max(...all.map(x => x[f])), tr = L === 'tr';
      return `<div class="sw" role="group" aria-label="${esc(t.colors)}">${H.cols.map((c, i) => `<button type="button" data-hc="${k}:${i}" style="--c:${c}" aria-pressed="${!i}" aria-label="${esc(t.colors)} ${i + 1}"></button>`).join('')}</div>` + bars([[tr ? 'Hız' : 'Speed', Math.round(H.spd * 100), Math.round(mx('spd') * 100)], [tr ? 'Dayanıklılık' : 'Stamina', H.sta, mx('sta')], [tr ? 'Can' : 'Health', H.hp, mx('hp')]]);
    }
    if (A.entity === 'animal') {
      const a = G.animals[k], drops = [a.pelt, a.meat, a.extra].filter(Boolean).map((d, i) => ({ page: 'item-' + d[0], n: G.items[d[0]].n[L], t: i === 2 && d === a.extra ? DATA.pct(Math.round(d[1] * 100), L) : d[1] > 1 ? '× ' + d[1] : DATA.money(G.items[d[0]].p, L) }));
      const guns = Object.keys(G.weapons).filter(w => G.weapons[w].clip || G.weapons[w].item).map(w => ({ page: G.weapons[w].item ? 'item-' + G.weapons[w].item : 'weapon-' + w, n: G.weapons[w].n[L], v: BRAIN.hits(a.hp, w) })).sort((x, y) => x.v - y.v);
      return (drops.length ? h(t.drops) + CARDS.tilesOf(drops) : '') + (a.b && !a.owned ? h(t.lives) + CARDS.habitat(a.b, L) : '') + (a.owned ? '' : h(t.howKill) + CARDS.card({ type: 'shots', animal: A.id, hp: a.hp, rows: guns }, L).replace('class="gal"', 'class="gal solo"'));
    }
    if (A.entity === 'item') {
      const rs = G.recipes.filter(x => x.out && x.out[k]).map(x => ({ page: A.id, n: A.title[L], need: Object.entries(x.need).map(([i, v]) => ({ page: 'item-' + i, n: G.items[i].n[L], v })) }));
      return rs.length ? CARDS.card({ type: 'uses', rows: rs.slice(0, 1) }, L) : '';
    }
    if (A.entity === 'town') return CARDS.spot(A.id, L) + (k === 'harlow' ? '' : h(t.getThere) + `<div class="way1">${CARDS.route('harlow', k, L)}</div>`);
    if (A.entity === 'place') return onMap.has(A.id) ? spoilBlock(CARDS.spot(A.id, L)) : '';
    return '';
  }
  function showArticle(id, focus) {
    body.dataset.mode = 'view';
    const A = byId.get(id), t = T(), L = lang;
    if (A && A.story) { showPage('story', A.story); return; }
    if (!A) { view.innerHTML = `<section class="empty sheet"><h2>${esc(t.notFoundArticle)}</h2><div class="chips"><a class="chip" href="#/topics">${esc(t.allTopics)}</a></div></section>`; return; }
    const q = lastQuery, map = A.map;
    input.value = q;
    syncButtons();
    document.title = `${A.title[L]} · ${t.htmlTitle}`;
    const tips = (A.tips && A.tips[L]) || [], rel = (A.rel || []).map(x => byId.get(x)).filter(Boolean);
    here = A.id;
    const door = DOOR[A.id], D = door && DEPTS.find(d => d.k === door.split('/')[0]);
    view.innerHTML = `<article class="article sheet${map ? ' wide' : ''}">
      ${map ? '' : plates(A)}${catLabel(A)}
      <h1>${esc(A.title[L])}</h1>
      ${map ? '' : leadHtml(A, L)}
      ${map ? `<div class="planner"></div><div class="wm-wrap"></div>` : ''}
      ${A.entity ? entityHtml(A, L) + factsHtml(A, L, true) : `${A.id === 'controls' ? '<div class="embed"></div>' : ''}<h3>${esc((A.stepsTitle && A.stepsTitle[L]) || t.steps)}</h3>${stepsHtml(A, L)}`}
      ${tips.length ? `<h3>${esc(t.tips)}</h3>${tipsHtml(A, L)}` : ''}
      ${D ? `<a class="door" href="#/${door}">${deptArt(D).replace(/<(\/?)a\b/g, '<$1span')}<b>${esc(D[L])}</b>${ico('arrow')}</a>` : ''}
      <div class="seen"></div>
      ${A.entity && A.facts[L].some(([, v]) => /[$¢]/.test(v)) ? `<p class="dbnote">${esc(t.priceNote)}</p>` : ''}
      ${rel.length ? `<h3>${esc(t.related)}</h3><div class="rel">${rel.map(R => `<a class="chip" href="#/a/${R.id}">${esc(R.title[L])}</a>`).join('')}</div>` : ''}
      <div class="actions">
        ${q ? `<a class="ghost" href="#/q/${enc(q)}">${ico('back')}${esc(t.back)}</a>` : ''}
        ${onMap.has(A.id) ? `<a class="ghost onmap" href="#/map/${A.id}">${ico('pin')}${esc(t.showOnMap)}</a>` : ''}
        ${A.entity === 'weapon' && G.weapons[A.key].dmg ? `<a class="ghost" href="#/weapons/${A.key}">${ico('gun')}${esc(t.cmp)}</a>` : A.entity === 'horse' ? `<a class="ghost" href="#/horses/${A.key}">${ico('horseshoe')}${esc(t.cmp)}</a>` : ''}
        <button class="ghost copy" type="button">${ico('link')}${esc(t.copy)}</button>
      </div>
    </article>`;
    here = '';
    $('.copy', view).addEventListener('click', copyLink);
    CARDS.wire(view, L);
    if (!A.entity) {   // metinde adı geçen eşya, silah, at ve hayvanlar çizimleriyle
      const seen = [...new Set($$('.article a.ent', view).filter(a => !a.closest('.spoil')).map(a => a.getAttribute('href').slice(4)))].filter(p => CARDS.art(p)).slice(0, 8);
      if (seen.length > 1) $('.seen', view).innerHTML = `<h3>${esc(t.inTopic)}</h3>${CARDS.tilesOf(seen.map(p => ({ page: p, n: byId.get(p).title[L] })))}`;
    }
    const em = $('.embed', view);
    if (em) PAGES.keys(em, L, null, true);
    if (map) mountMap(A, focus, L, t);
    window.scrollTo(0, 0);
  }
  /* harita: iki kasaba seçilince yolu çizer, süre ve ücretleri yazar */
  function mountMap(A, focus, L, t) {
    const two = /^([a-z]+)\.\.([a-z]+)$/.exec(focus || ''), M = byId.get(focus);
    if (M) document.title = `${M.title[L]} · ${A.title[L]} · ${t.htmlTitle}`;
    const wm = window.WikiMap.mount($('.wm-wrap', view), MAP, { lang: L, focus: two ? null : focus, ui: t.mapUi });
    const P = $('.planner', view), opt = (sel) => G.towns.map(x => `<option value="${x.id}"${x.id === sel ? ' selected' : ''}>${esc(x.n[L])}</option>`).join('');
    P.innerHTML = `<div class="pl-s"><label>${esc(t.from)}<select class="pl-a">${opt(two ? two[1] : 'harlow')}</select></label><label>${esc(t.to)}<select class="pl-b"><option value="">—</option>${opt(two ? two[2] : '')}</select></label></div><div class="pl-o"></div>`;
    const a = $('.pl-a', P), b = $('.pl-b', P);
    const go2 = (save) => {
      const ok = b.value && a.value !== b.value;
      $('.pl-o', P).innerHTML = ok ? CARDS.tickets(a.value, b.value, L) : '';
      const pr = ok && CARDS.pair(a.value, b.value);
      wm.route(pr ? pr.pts : null);
      if (save) try { history.replaceState(null, '', '#/map' + (ok ? `/${a.value}..${b.value}` : '')); } catch (e) { /* dosyadan açıldı */ }
    };
    a.addEventListener('change', () => go2(1)); b.addEventListener('change', () => go2(1));
    if (two) go2();
  }

  /* ---------- tüm konular ---------- */
  function showTopics(focusCat) {
    body.dataset.mode = 'view';
    const t = T();
    document.title = `${t.allTopics} · ${t.htmlTitle}`;
    input.value = '';
    syncButtons();
    const box = (k, C, inner, n) => `<section class="catbox${C.db ? ' db' : ''}" id="cat-${k}"><h2>${esc(C[lang])}<small>${n}</small></h2>${inner}</section>`;
    const links = (as) => as.map(A => `<a href="#/a/${A.id}">${esc(A.title[lang])}</a>`).join('<span class="sep"> · </span>');
    const boxes = Object.entries(CATS).filter(([, C]) => !C.db).map(([k, C]) => {
      const items = ARTICLES.filter(A => A.cat === k);
      return items.length ? box(k, C, `<ul>${items.map(A => { const a = artOf(A)[0]; return `<li><a href="#/a/${A.id}">${a ? CARDS.pic(a) : ico(GLYPH[A.id] || (A.story ? 'book' : 'dial'), 'pic')}${esc((A.story ? A.chip : A.title)[lang])}</a></li>`; }).join('')}</ul>`, items.length) : '';
    }).join('');
    // veri sayfaları: kısa adlar yan yana; eşyalar kendi türlerine göre gruplanır
    const dbBoxes = Object.entries(CATS).filter(([, C]) => C.db).map(([k, C]) => {
      const items = ARTICLES.filter(A => A.cat === k).sort((a, b) => a.title[lang].localeCompare(b.title[lang], lang));
      if (!items.length) return '';
      // keşif noktalarının adları ve yadigârlar oyunun sürprizidir: liste SPOILER düğmesinin arkasında
      const list = (as, sp) => (sp ? spoilBlock(`<p class="inl">${links(as)}</p>`) : `<p class="inl">${links(as)}</p>`);
      if (k !== 'db-item') return box(k, C, list(items, SPOIL_LISTS.has(k)), items.length);
      const groups = Object.keys(DATA.ICAT).map(g => [g, items.filter(A => A.group === g)]).filter(([, as]) => as.length);
      return box(k, C, groups.map(([g, as]) => `<h3>${esc(DATA.ICAT[g][lang])}</h3>${list(as, SPOIL_LISTS.has('group-' + g))}`).join(''), items.length);
    }).join('');
    view.innerHTML = `<section class="topics"><h1 class="pg-h">${esc(t.allTopics)}</h1><div class="cats">${boxes}</div>
      <h2 class="rule">${esc(t.db)}</h2><div class="cats dbcats">${dbBoxes}</div></section>`;
    const focus = focusCat && document.getElementById('cat-' + focusCat);
    if (focus) focus.scrollIntoView({ block: 'start' }); else window.scrollTo(0, 0);
  }
  const SPOIL_LISTS = new Set(['db-place', 'group-heirloom']);

  /* ---------- etkileşimli sayfalar ---------- */
  const PAGES = window.WikiPages.create({ G, R: window.WIKI_ROUTES, D: DATA, MAP, C: CARDS, B: BRAIN, spoil: spoilBlock });
  const keep = (page, a) => { try { history.replaceState(null, '', '#/' + page + (a ? '/' + a : '')); } catch (e) { /* dosyadan açıldı */ } };
  Object.assign(PAGES, window.WikiStory.create({ C: CARDS, S: window.WIKI_CHAPTERS, X: window.WIKI_STORY, spoil: spoilBlock, ico, text: (s, L) => r(s, '', L), setArg: keep }));
  function showPage(k, arg) {
    body.dataset.mode = 'view';
    input.value = '';
    syncButtons();
    document.title = `${DEPTS.find(d => d.k === k)[lang]} · ${T().htmlTitle}`;
    view.innerHTML = `<section class="page pg-${k}"></section>`;
    window.scrollTo(0, 0);
    PAGES[k](view.firstChild, lang, arg);
  }

  /* SPOILER düğmesi: aç / kapat (satır içi ve bölüm); at renkleri */
  view.addEventListener('click', (e) => {
    const c = e.target.closest && e.target.closest('[data-hc]');
    if (c) {
      const [id, k] = c.dataset.hc.split(':');
      $('.article .arts img', view).src = CARDS.art('horse-' + id, true, k).src;
      for (const x of $$('[data-hc]', view)) x.setAttribute('aria-pressed', String(x === c));
    }
    const b = e.target.closest && e.target.closest('.spoil-b');
    if (!b || !view.contains(b)) return;
    e.preventDefault();
    e.stopPropagation();
    const box = b.closest('.spoil'), open = !box.classList.contains('open');
    box.classList.toggle('open', open);
    b.setAttribute('aria-expanded', String(open));
    const cc = box.querySelector(':scope > .spoil-c'), s = b.querySelector('.spoil-s');
    if (cc) { cc.setAttribute('aria-hidden', String(!open)); cc.inert = !open; }
    if (s) s.textContent = open ? T().spoil.hide : T().spoil.show;
  });

  /* ---------- yönlendirme ---------- */
  function route() {
    closeSuggest();
    const h = location.hash.replace(/^#\/?/, '');
    const i = h.indexOf('/');
    const kind = i < 0 ? h : h.slice(0, i);
    let arg = i < 0 ? '' : h.slice(i + 1);
    try { arg = decodeURIComponent(arg); } catch (e) { /* bozuk adres */ }
    if (kind === 'q' && arg.trim()) showResults(arg);
    else if (kind === 'a' && arg) showArticle(arg);
    else if (kind === 'map') showArticle('worldmap', arg);
    else if (kind === 'topics') showTopics(arg);
    else if (PAGES[kind] && DEPTS.some(d => d.k === kind)) showPage(kind, arg);
    else showHome();
    for (const a of $$('a', navBox)) { const on = a.dataset.k === kind; a.classList.toggle('on', on); if (on) { a.setAttribute('aria-current', 'page'); navBox.scrollLeft = a.offsetLeft - navBox.clientWidth / 2 + a.offsetWidth / 2; } else a.removeAttribute('aria-current'); }
  }
  const go = (hash) => { if (location.hash === hash) route(); else location.hash = hash; };

  /* ---------- canlı öneriler: kısa cevap, tamamlanan sorular, sayfalar ---------- */
  const asks = { tr: null, en: null };
  function askIndex(L) {
    if (asks[L]) return asks[L];
    const m = new Map();
    const add = (q) => { const k = WS.fold(q).replace(/[^\p{L}\p{N} ]/gu, ''); if (!m.has(k)) m.set(k, { q: asQ(q, L), w: k.split(' ') }); };
    for (const f of FAQ) add(f[L]);
    for (const A of BASE) if (!A.story) for (const q of A.q[L] || []) if (q.includes(' ')) add(q);
    for (const f of window.WIKI_FACTS) if (!/^story-/.test(f[0])) for (const q of f[L === 'tr' ? 1 : 2].split('|')) add(q);
    return (asks[L] = [...m.values()]);
  }
  function complete(q, L, n) {
    const w = WS.fold(q).replace(/[^\p{L}\p{N} ]/gu, '').split(' ').filter(Boolean);
    if (!w.length) return [];
    const hit = (x) => w.every((t, i) => x.w.some(y => (i === w.length - 1 ? y.startsWith(t) : y === t || (t.length > 3 && y.startsWith(t.slice(0, -1))))));
    return askIndex(L).filter(hit).sort((a, b) => (b.w[0].startsWith(w[0]) - a.w[0].startsWith(w[0])) || a.w.length - b.w.length).slice(0, n).map(x => x.q);
  }
  const QUICK = new Set(['fact', 'sum', 'rank', 'key', 'yesno', 'recipe', 'budget', 'shots', 'travel', 'sellwhere', 'towns', 'count', 'compare']);
  let items = [], active = -1, timer = 0;
  function closeSuggest() {
    clearTimeout(timer);
    list.hidden = true; list.innerHTML = ''; items = []; active = -1;
    input.setAttribute('aria-expanded', 'false');
    input.removeAttribute('aria-activedescendant');
  }
  function renderSuggest() {
    const q = input.value.trim();
    if (q.length < 2) { closeSuggest(); return; }
    const a = q.length > 5 && /\s/.test(q) ? BRAIN.ask(q, { lang, ctx: convo.out }) : null, p = a && !a.none && a.parts[0], L = a ? a.lang : lang;
    const quick = p && (QUICK.has(p.kind) || p.direct) && !/\|\|/.test(p.text || '') ? { quick: WS.plain(p.text), q } : null;
    const hits = ENGINE.suggest(q, L, quick ? 3 : 5);
    const pages = hits.filter(x => x.score >= hits[0].score * 0.5).map(x => ({ id: x.article.id, A: x.article }));
    items = [quick, ...complete(q, L, quick ? 2 : 3).map(x => ({ q: x })), ...pages].filter(Boolean);
    if (!items.length) { closeSuggest(); return; }
    active = -1;
    list.innerHTML = items.map((x, i) => {
      if (x.quick) return `<li id="sg-${i}" role="option" class="qk" data-q="${esc(x.q)}">${esc(x.quick)}</li>`;
      if (x.q) return `<li id="sg-${i}" role="option" data-q="${esc(x.q)}">${ico('ask')}<span class="t">${esc(x.q)}</span></li>`;
      const pic = artOf(x.A)[0];
      return `<li id="sg-${i}" role="option" data-id="${x.id}">${pic ? CARDS.pic(pic) : ico(CATS[x.A.cat].icon)}<span class="t">${esc(x.A.title[L])}</span><span class="c">${esc(CATS[x.A.cat][L])}</span></li>`;
    }).join('');
    list.hidden = false;
    input.setAttribute('aria-expanded', 'true');
  }
  function setActive(n) {
    const lis = $$('li', list);
    if (!lis.length) return;
    active = (n + lis.length) % lis.length;
    lis.forEach((li, i) => { li.classList.toggle('on', i === active); li.setAttribute('aria-selected', i === active); });
    input.setAttribute('aria-activedescendant', 'sg-' + active);
  }
  function pick(x) {
    closeSuggest();
    if (x.q) { input.blur(); go('#/q/' + enc(x.q)); } else { lastQuery = ''; go('#/a/' + x.id); }
  }
  function syncButtons() { clearBtn.hidden = !input.value; }

  input.addEventListener('input', () => { syncButtons(); clearTimeout(timer); timer = setTimeout(renderSuggest, 110); });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' && !list.hidden) { e.preventDefault(); setActive(active + 1); }
    else if (e.key === 'ArrowUp' && !list.hidden) { e.preventDefault(); setActive(active - 1); }
    else if (e.key === 'Escape') {
      if (!list.hidden) closeSuggest();
      else if (input.value) { input.value = ''; syncButtons(); }
      else input.blur();
    } else if (e.key === 'Enter' && active >= 0 && items[active]) { e.preventDefault(); pick(items[active]); }
  });
  input.addEventListener('focus', () => { if (body.dataset.mode === 'view') input.select(); });
  list.addEventListener('mousedown', (e) => { const li = e.target.closest('li'); if (li) { e.preventDefault(); pick(items[$$('li', list).indexOf(li)]); } });
  document.addEventListener('click', (e) => { if (!form.contains(e.target)) closeSuggest(); });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = input.value.trim();
    if (!q) { input.focus(); return; }
    closeSuggest();
    input.blur();
    go('#/q/' + enc(q));
  });
  clearBtn.addEventListener('click', () => { input.value = ''; syncButtons(); closeSuggest(); input.focus(); });

  /* "/" arama kutusuna götürür */
  document.addEventListener('keydown', (e) => {
    if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) return;
    if (/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement && document.activeElement.tagName) || '')) return;
    e.preventDefault();
    input.focus();
    input.select();
  });

  for (const b of $$('.lang button')) {
    b.addEventListener('click', () => {
      if (b.dataset.lang === lang) return;
      lang = b.dataset.lang;
      convo.force = lang;
      try { localStorage.setItem(LS, lang); } catch (e) { /* özel pencere */ }
      applyLang();
      route();
    });
  }

  let toastT = 0;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastT);
    toastT = setTimeout(() => { toastEl.hidden = true; }, 1800);
  }
  function copyLink() {
    const url = location.href, done = () => toast(T().copied);
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(done, () => prompt('', url));
    else prompt('', url);
  }

  window.addEventListener('hashchange', route);
  applyLang();
  route();
  if (body.dataset.mode === 'home' && matchMedia('(pointer: fine)').matches) input.focus({ preventScroll: true });
})();
