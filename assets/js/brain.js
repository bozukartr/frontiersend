/* Frontier's End Wiki — soruyu anlayan beyin (yapay zekâ ya da ağ bağlantısı yok; hepsi tarayıcıda çalışır)
   ------------------------------------------------------------
   Arama motoru (search.js) sözcükleri bulur; bu modül sorunun NE istediğini çözer ve cevabı oyunun verisinden hesaplar:

   1. Sözcükler: konuşma dili düzelir (nerde → nerede, satılıyo → satılıyor, varmı → var mı), sayılar okunur (beş yüz),
      dil sezilir. Bilinmeyen sözcük yalnız bilinen bir sözcüğe çok yakınsa düzeltilir (tabnca → tabanca).
   2. Anlam: varlıklar (at, silah, hayvan, eşya, kasaba, bina, hizmet…), türler, özellikler, sıfatlar ve eylemler
      sözlükten (assets/data/words.js) en uzun eşleşmeyle bulunur. Kısa köklerde ekler ve ı/i, o/ö farkı denetlenir.
   3. Niyet: sıralama, karşılaştırma, bütçe, toplam, "kaç tane satmalıyım", kaç mermide, yol, var mı / yok mu, nerede
      satılır, nereye satılır, tarif, tuş, sayı, etki, bilgi. Her biri tablodan hesaplanan bir cümle ve bir kart verir.
   4. Konu: hiçbiri değilse soru, ifade bankasındaki (assets/data/phrases.js) cümlelerle kök ve kavram düzeyinde
      karşılaştırılır; en yakın cümlenin konusu cevaptır. Eski arama puanı ikinci görüş olarak eklenir.
   5. Dürüstlük: sorunun sözcükleri oyunda karşılıksızsa cevap uydurulmaz ("bulamadım").
   6. Bağlam: "peki fiyatı?", "ya kurt?" gibi eksik sorular bir önceki sorunun konusuyla tamamlanır.

   ask(soru, { lang, ctx }) → { lang, fixed, parts: [{ kind, text, page, card, focus }], results, none, ctx } */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.WikiBrain = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const LANGS = ['tr', 'en'];

  function create(o) {
    const { G, routes: RT, articles, concepts, search, S, D, words: W, phrases: P, facts: FACTS = [] } = o;
    const { fold, plain, dl } = S;
    const byId = new Map(articles.map(a => [a.id, a]));
    const { money, moneyRange, num, pct } = D;
    const tt = (L, tr, en) => (L === 'tr' ? tr : en);
    const split = (s) => String(s || '').split('|').map(x => x.trim()).filter(Boolean);

    /* ================= 1. Sözcükler ================= */
    const cache = { tr: new Map(), en: new Map() };
    const stems = (L, w) => {
      let m = cache[L].get(w);
      if (!m) {
        m = L === 'tr' ? S.stemsTR(w) : S.stemsEN(w);
        // ünlü daralması: yaşıyor → yaşa, susuyor → susa
        const g = L === 'tr' && /^(.{2,}?)[iu]yor/.exec(w);
        if (g) for (const v of 'ae') if (!m.has(g[1] + v)) m.set(g[1] + v, 1);
        cache[L].set(w, m);
      }
      return m;
    };
    const lowRaw = (s) => String(s).replace(/İ/g, 'i').toLowerCase().normalize('NFC');
    const WORD = /\d+(?:[.,]\d+)*|[\p{L}\p{M}]+(?:['’`´‘][\p{L}]+)?|\$/gu;
    function lex(s) {
      const out = [];
      for (const m of lowRaw(plain(s)).match(WORD) || []) {
        if (m === '$') { out.push({ raw: '$', f: '$', dollar: 1 }); continue; }
        if (/^\d/.test(m)) {
          const v = parseFloat(/^\d{1,3}([.,]\d{3})+$/.test(m) ? m.replace(/[.,]/g, '') : m.replace(',', '.'));
          out.push({ raw: m, f: m, num: v });
          continue;
        }
        const [a, b] = m.split(/['’`´‘]/);
        if (b && /^(s|t|m|re|ve|ll|d)$/.test(b) && !/[çğıöşü]/.test(a)) {        // İngilizce kısaltma: what's, i'm, don't
          if (b === 't') { out.push({ raw: a.replace(/n$/, ''), f: fold(a.replace(/n$/, '')) }, { raw: 'not', f: 'not' }); continue; }
          out.push({ raw: a, f: fold(a), poss: b === 's' });
          continue;
        }
        out.push({ raw: a, f: fold(a), apo: b ? fold(b) : '' });
      }
      return out;
    }
    const slang = {};
    for (const L of LANGS) slang[L] = new Map(Object.entries(W.slang[L]).map(([k, v]) => [fold(k), v]));
    const TR_COLL = [[/([iu])yo$/, '$1yor'], [/([iu])yom$/, '$1yorum'], [/([iu])yon$/, '$1yorsun']];
    function normalize(toks, L) {
      const out = [];
      for (const t of toks) {
        const s = slang[L].get(t.f);
        if (s != null) { if (s !== t.raw) { for (const x of lex(s)) out.push(x); } else out.push(t); continue; }
        if (L === 'tr') {
          const g = /^(.*(?:iyor|uyor|[iu]r|[ae]r|var|yok|dir|li|lu))(mi|mu)$/.exec(t.f);
          if (g && g[1].length >= 3 && !lexKnown('tr', t.f)) { out.push({ raw: t.raw.slice(0, g[1].length), f: g[1] }, { raw: g[2], f: g[2] }); continue; }
          const c = TR_COLL.find(([re]) => re.test(t.f));
          if (c && t.f.length > 4) { out.push({ raw: t.raw.replace(c[0].source.includes('yon') ? /yon$/ : /yo(m?)$/, c[0].source.includes('yom') ? 'yorum' : c[0].source.includes('yon') ? 'yorsun' : 'yor'), f: t.f.replace(c[0], c[1]) }); continue; }
        }
        out.push(t);
      }
      return out;
    }
    /* sayılar: beş yüz → 500, two hundred → 200, 2 bin → 2000 */
    const NUMW = {
      tr: { iki: 2, uc: 3, dort: 4, bes: 5, alti: 6, yedi: 7, sekiz: 8, dokuz: 9, on: 10, yirmi: 20, otuz: 30, kirk: 40, elli: 50, altmis: 60, yetmis: 70, seksen: 80, doksan: 90, yuz: 100, bin: 1000 },
      en: { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, twenty: 20, thirty: 30, forty: 40, fifty: 50, hundred: 100, thousand: 1000, k: 1000 },
    };
    function numbers(toks, L) {
      const out = [];
      for (let i = 0; i < toks.length; i++) {
        let v = null, j = i, cur = 0, tot = 0;
        for (; j < toks.length; j++) {
          const t = toks[j], n = t.num != null ? t.num : NUMW[L][t.f];
          if (n == null || (t.num != null && j > i)) break;
          if (n === 100 || n === 1000) { cur = (cur || 1) * n; if (n === 1000) { tot += cur; cur = 0; } } else cur += n;
          v = tot + cur;
        }
        const wordy = j > i && toks[i].num == null;
        // "on", "yüz", "bin" tek başına sayı değildir (yüz: yüzmek); ardında para ya da ad varsa sayılır
        if (v != null && wordy && j - i === 1 && /^(on|yuz|bin|one|k|alti)$/.test(toks[i].f)) {
          const nx = toks[j];
          if (!(nx && /^(dolar|dollar|tane|adet|bin|\$)/.test(nx.f))) v = null;
        }
        if (v != null && j > i) { out.push({ raw: String(v), f: String(v), num: v }); i = j - 1; } else out.push(toks[i]);
      }
      return out;
    }

    /* ================= 2. Sözlük ================= */
    const LEX = { tr: new Map(), en: new Map() };      // ilk sözcüğün kökü → [giriş]
    const surface = { tr: new Map(), en: new Map() };  // bilinen sözcük (katlanmış) → ağırlık (yazım düzeltme)
    const seeWord = (L, f, w) => { if (f.length > 1 && !(surface[L].get(f) >= w)) surface[L].set(f, w); };
    function lexKnown(L, f) { return surface[L].has(f); }
    function addLex(L, text, e) {
      const toks = lex(text).filter(t => !t.dollar);
      if (!toks.length) return;
      const E = Object.assign({ toks, L, text }, e);
      const keys = toks.length > 1 ? stems(L, toks[0].f).keys() : [toks[0].f];
      for (const k of keys) { if (!LEX[L].has(k)) LEX[L].set(k, []); LEX[L].get(k).push(E); }
      for (const t of toks) seeWord(L, t.f, e.g === 'A' ? 5 : 4);
    }

    /* --- varlıklar --- */
    const ENT = new Map();
    const PRIO = { horse: 9, weapon: 8, animal: 8, town: 8, item: 7, ammo: 6, prop: 5, service: 5, building: 4, place: 4, legend: 3, job: 2, ach: 1 };
    const addEnt = (kind, key, n, page, obj, extra) => {
      const E = Object.assign({ id: kind + ':' + key, kind, key, n, page, obj }, extra || {});
      ENT.set(E.id, E);
      const al = W.alias[E.id] || {};
      for (const L of LANGS) {
        const names = kind === 'ach' && lex(n[L]).length < 2 ? [] : [n[L]];
        for (const s of new Set([...names, ...split(al[L])])) addLex(L, s.replace(/[&()]/g, ' '), { g: 'A', type: 'ent', ent: E, prio: PRIO[kind] });
      }
      return E;
    };
    const WI = {};
    for (const [id, w] of Object.entries(G.weapons)) if (w.item) WI[w.item] = id;
    for (const [id, h] of Object.entries(G.horses)) addEnt('horse', id, h.n, 'horse-' + id, h);
    for (const [id, w] of Object.entries(G.weapons)) if (!w.item) addEnt('weapon', id, w.n, 'weapon-' + id, w);
    for (const [id, a] of Object.entries(G.animals)) addEnt('animal', id, a.n, 'animal-' + id, a);
    for (const [id, it] of Object.entries(G.items)) addEnt('item', id, it.n, 'item-' + id, it);
    for (const [id, a] of Object.entries(G.ammo)) addEnt('ammo', id, a.n, 'weapons', a);
    for (const t of G.towns) addEnt('town', t.id, t.n, 'town-' + t.id, t);
    const BPAGE = { stable: 'horse-buy', gunsmith: 'weapons', doctor: 'doctor', hotel: 'hotel', bank: 'bank', sheriff: 'bounty', club: 'club', barber: 'clean', tailor: 'clothes', butcher: 'pelts', fence: 'trade', land: 'property', mine: 'jobs', lumber: 'jobs', docks: 'jobs', brewery: 'jobs', mill: 'jobs', ranch: 'jobs', warehouse: 'supply', gambling: 'gambling', laundry: 'clean', pharmacy: 'medicine', station: 'train', county: 'homestead', post: 'services', cantina: 'gambling' };
    /* istasyonu olan kasabalar yol verisinden; kulüp yalnız Saint Clement'te */
    const RL = RT ? RT.pairs || RT.routes || RT : [];
    const railed = new Set(RL.filter(r => r.train).flatMap(r => [r.a, r.b]));
    const inTown = (b) => (b === 'club' ? ['stclement'] : G.towns.filter(t => t.b.includes(b) || (b === 'station' && railed.has(t.id))).map(t => t.id));
    for (const [id, b] of Object.entries(G.buildings)) {
      if (/^(hs_|house$|property$|ruin$|barn$|cabin$|hermit$|lighthouse$|mineentrance$|mansion$)/.test(id)) continue;
      addEnt('building', id, b.n, BPAGE[id] || 'services', b);
    }
    for (const l of G.landmarks) addEnt('place', l.id, l.n, 'place-' + l.id, l);
    for (const [id, v] of Object.entries(W.services)) {
      const p = D.get(G, v.p);
      const E = { id: 'service:' + id, kind: 'service', key: id, n: { tr: v.n[0], en: v.n[1] }, page: v.page, obj: { p } };
      ENT.set(E.id, E);
      for (const L of LANGS) for (const s of [E.n[L], ...split(v[L])]) addLex(L, s, { g: 'A', type: 'ent', ent: E, prio: PRIO.service });
    }
    for (const [id, v] of Object.entries(G.props)) addEnt('prop', id, v.n, 'property', v);
    for (const [id, v] of Object.entries(G.home.types)) addEnt('prop', id, v.n, 'homestead', v);
    for (const [id, l] of Object.entries(Object.assign({}, G.legends, G.legendFish))) addEnt('legend', id, l.n, 'legends', l);
    for (const [id, j] of Object.entries(G.jobs)) addEnt('job', id, j.n, 'jobs', j);
    for (const a of G.achievements) addEnt('ach', a.id, a.n, 'ach-' + a.id, a);
    if (ENT.has('item:dynamite')) ENT.get('item:dynamite').weapon = G.weapons[WI.dynamite || 'dynamite'];

    /* --- türler, özellikler, sıfatlar, eylemler --- */
    for (const [c, v] of Object.entries(W.classes)) for (const L of LANGS) for (const s of split(v[L])) addLex(L, s, { g: 'A', type: 'cls', cls: c, prio: 6 });
    for (const L of LANGS) {
      for (const [k, dirs] of Object.entries(W.adj[L])) dirs.forEach((s, i) => { for (const x of split(s)) addLex(L, x, { g: 'B', type: 'adj', key: k, dir: i ? -1 : 1, prio: 5 }); });
      for (const [k, s] of Object.entries(W.attr[L])) for (const x of split(s)) addLex(L, x, { g: 'B', type: 'attr', key: k, prio: 3 });
      for (const [k, s] of Object.entries(W.tags[L])) for (const x of split(s)) addLex(L, x, { g: 'C', type: 'tag', key: k, prio: 3 });
      for (const [k, v] of Object.entries(W.effects)) for (const x of split(v[L])) addLex(L, x, { g: 'D', type: 'eff', key: k, prio: 3 });
      for (const [k, v] of Object.entries(W.keys)) for (const x of split(v[L])) addLex(L, x, { g: 'E', type: 'key', key: k, prio: 3 });
      for (const x of split(W.absent[L])) addLex(L, x, { g: 'F', type: 'absent', prio: 3 });
    }
    const BIO = {
      DESERT: ['çöl', 'desert'], FOREST: ['orman|ağaçlık', 'forest|woods'], SNOW: ['kar|karlı dağ|dağ', 'snow|snowy mountain|mountain'], SWAMP: ['bataklık', 'swamp|bayou'],
      GRASS: ['çayır|ova', 'grassland|plains|prairie'], REDROCK: ['kızıl kaya|kızıl kayalar', 'red rock|red rocks'], ROCK: ['kayalık', 'rocky hills'],
    };
    const BION = { GRASS: ['Çayır', 'Grassland'], DRY: ['Kurak ova', 'Dry plains'], FOREST: ['Orman', 'Forest'], SNOW: ['Karlı dağlar', 'Snowy mountains'], DESERT: ['Çöl', 'Desert'], ROCK: ['Kayalık', 'Rocky hills'], REDROCK: ['Kızıl kayalar', 'Red rocks'], SWAMP: ['Bataklık', 'Swamp'] };
    for (const [k, v] of Object.entries(BIO)) LANGS.forEach((L, i) => { for (const x of split(v[i])) addLex(L, x, { g: 'G', type: 'bio', key: k, prio: 3 }); });

    /* kısa adların alabileceği ad ekleri (at → atlar, atın, atımla; atıyor, attı değil) */
    const NOUN = /^(l[ae]r)?([iu]?m|[iu]?n|[iu]?miz|[iu]?niz|s?[iu]|y[iu])?(y?[iuae]|n?[iu]n|n?d[ae]n?|t[ae]n?|y?l[ae]|n[iuae]|ki|c[ae]|d[iu]r|t[iu]r|l[iu]|l[iu]k)*$/;
    const MINE = /^(l[ae]r[iu]|[iu])?m([iuae]|$|l[ae]|d[ae]|[iu]n|[iu]z)/;
    const SPECIAL = /[çğıöşü]/;
    const SOFTP = { k: 'gğ', p: 'b', t: 'd', c: 'c', ç: 'c' };
    /* yazılışı farklı kısa sözcükler (ısı ≠ iş, öldü ≠ oldu) aynı sayılmaz; hiç Türkçe harf kullanılmamışsa hoş görülür */
    function rawOk(a, t, trq) {
      const n = Math.min(a.raw.length, t.raw.length);
      for (let k = 0; k < n; k++) {
        const x = a.raw[k], y = t.raw[k];
        if (x === y) continue;
        if (fold(x) !== fold(y)) return k === n - 1 && (SOFTP[x] || '').includes(y);
        if (SPECIAL.test(y) || (SPECIAL.test(x) && trq)) return false;
      }
      return true;
    }
    /* sözlük sözcüğü sorgu sözcüğüne uyuyor mu: ek derinliği ya da −1 */
    function matchTok(L, a, t, trq, multi) {
      if (t.num != null || t.dollar) return -1;
      if (a.f === 'kac' && FLEE.test(t.f)) return -1;
      const n = a.f.length;
      if (a.f === t.f) return n > 4 || rawOk(a, t, trq) ? 0 : -1;
      const st = stems(L, t.f);
      let d = st.has(a.f) ? st.get(a.f) : -1;
      if (d >= 0 && L === 'tr') {
        if (n <= 3 && !NOUN.test(t.f.slice(n)) && !VERBY.has(a.f)) d = -1;
        else if (d > (n <= 3 ? 3 : 4)) d = -1;
      }
      if (d < 0 && multi === 'A') {
        for (const [s, x] of stems(L, a.f)) { const y = st.get(s); if (y != null && s.length >= 3 && x <= 2 && x + y <= 4 && (d < 0 || x + y < d)) d = x + y; }
      }
      if (d >= 0 && n <= 4 && !rawOk(a, t, trq)) return -1;
      return d;
    }
    const FLEE = /^kac(a[rbmy]|[iu]yor|ma|ip|s[ai]|inc|t[iu][mknl]|i[ls])/;   // kaçarım, kaçmak: soru sözcüğü değil fiil
    const VERBY = new Set(['al', 'sat', 'bul', 'yap', 'git', 'ver', 'ye', 'ic', 'vur', 'ac', 'kes', 'tut', 'gez', 'ye', 'bin', 'kos', 'ol', 'ara', 'gom']);

    /* sorgudaki bütün sözlük eşleşmeleri; grup içinde uzun, sığ ve öncelikli olan kazanır */
    function scan(toks, L, trq) {
      const hits = [];
      for (let i = 0; i < toks.length; i++) {
        if (toks[i].num != null || toks[i].dollar) continue;
        if (L === 'en' && toks[i].f === 'watch' && (/^(the|all|every|it|them)$/.test((toks[i + 1] || {}).f) || /^(i|to|you)$/.test((toks[i - 1] || {}).f))) continue;   // watch: izlemek; cep saati değil
        const seen = new Set();
        for (const st of stems(L, toks[i].f).keys()) for (const E of LEX[L].get(st) || []) {
          if (seen.has(E)) continue;
          seen.add(E);
          if (i + E.toks.length > toks.length) continue;
          let depth = 0, ok = true;
          for (let j = 0; j < E.toks.length && ok; j++) { const d = matchTok(L, E.toks[j], toks[i + j], trq, E.toks.length > 1 ? E.g : ''); if (d < 0) ok = false; else depth += d; }
          if (ok) hits.push({ i, len: E.toks.length, depth, e: E, ln: E.toks.reduce((n, t) => n + t.f.length, 0) });
        }
      }
      hits.sort((a, b) => b.len - a.len || a.depth - b.depth || b.ln - a.ln || (b.e.prio || 0) - (a.e.prio || 0));
      const pick = (g, blocked, multi) => {
        const used = blocked ? blocked.slice() : new Array(toks.length).fill(0), out = [];
        for (const h of hits) {
          if (h.e.g !== g) continue;
          let free = true;
          for (let j = 0; j < h.len; j++) if (used[h.i + j]) free = false;
          if (!free) { if (multi && out.some(x => x.i === h.i && x.len === h.len && x.depth === h.depth && x.e.key !== h.e.key)) out.push(h); continue; }
          out.push(h);
          for (let j = 0; j < h.len; j++) used[h.i + j] = 1;
        }
        return { list: out.sort((a, b) => a.i - b.i), used };
      };
      const phrasesFirst = hits.filter(h => (h.e.g === 'C' || h.e.g === 'B') && h.len > 1);
      const A0 = new Array(toks.length).fill(0);
      // "satın al" içindeki "sat" ya da "ne işe yarar" içindeki "iş" bir ad değildir
      for (const h of phrasesFirst) if (!hits.some(x => x.e.g === 'A' && x.len >= h.len && x.i < h.i + h.len && h.i < x.i + x.len)) for (let j = 0; j < h.len; j++) A0[h.i + j] = 1;
      const A = pick('A', A0), usedA = A.used.map((v, i) => (v && !A0[i] ? 1 : 0)), usedE = new Array(toks.length).fill(0);
      for (const h of A.list) if (h.e.type === 'ent') for (let j = 0; j < h.len; j++) usedE[h.i + j] = 1;
      const B = pick('B', usedE);
      // sıfat olarak okunan tek sözcüklü tür, sorguda başka bir tür varsa tür sayılmaz (valuable pelt)
      const over = (h, x) => h.i <= x.i && h.i + h.len >= x.i + x.len;
      let al = A.list.filter(h => !(h.e.type === 'cls' && h.len === 1 && B.list.some(x => x.e.type === 'adj' && over(x, h)) && A.list.some(y => y !== h && y.e.type === 'cls')));
      // tür olarak okunan bir sözcük, türün kendisi değilse özellik sayılmaz
      const bl = B.list.filter(x => x.e.type === 'adj' || !al.some(h => over(h, x)));
      let C = pick('C', usedA, true).list;
      C = C.filter(c => !(c.len === 1 && bl.some(x => x.len > 1 && over(x, c))));
      return { A: al, B: bl, C, D: pick('D').list, K: pick('E').list, F: pick('F', usedE).list, O: pick('G').list, usedA, hits };
    }

    /* ================= 3. İfade bankası ================= */
    const STOPW = {}, QW = {};
    for (const L of LANGS) {
      STOPW[L] = new Set(lex(W.stop[L]).map(t => t.f));
      QW[L] = new Set();
      for (const k of ['which', 'what', 'where', 'how', 'why', 'when', 'howmany', 'howmuch', 'who', 'yes']) for (const s of split(W.tags[L][k])) for (const t of lex(s)) QW[L].add(t.f);
    }
    /* kavramlar: sözcük ya da öbek → kavram kimliği */
    const CON = { tr: new Map(), en: new Map() };
    for (const [cid, C] of Object.entries(concepts)) for (const L of LANGS) for (const s of C[L] || []) {
      const toks = lex(s);
      if (!toks.length) continue;
      for (const k of toks.length > 1 ? stems(L, toks[0].f).keys() : [toks[0].f]) { if (!CON[L].has(k)) CON[L].set(k, []); CON[L].get(k).push({ cid, toks }); }
      for (const t of toks) seeWord(L, t.f, 3);
    }
    function conceptsOf(toks, L) {
      const out = new Map();
      for (let i = 0; i < toks.length; i++) for (const st of stems(L, toks[i].f).keys()) for (const C of CON[L].get(st) || []) {
        if (i + C.toks.length > toks.length) continue;
        if (C.toks.every((a, j) => { const d = matchTok(L, a, toks[i + j], true, C.toks.length > 1 ? 'A' : ''); return d >= 0 && (a.f.length > 3 || d <= 2); })) out.set(C.cid, Math.max(out.get(C.cid) || 0, C.toks.length));
      }
      return out;
    }
    /* anlam taşımayan fiiller: yapmak, olmak, etmek, istemek */
    const GENERIC = { tr: /^(yap(a|i|m|t|s|$)|ol(a|u|d|m|s|$)|ed(e|i)|et(m|t|$)|ist(iyor|er|e)|lazim|gerek|kal(d|i|m))/, en: /^(do|does|did|doing|make|want|need|go|going|keep|keeps|get|gets|getting)$/ };
    const SEM = {};
    for (const L of LANGS) {
      const vid = new Map(), V = [], sidx = new Map(), U = [], df = new Map();
      const vocab = (f) => {
        let i = vid.get(f);
        if (i == null) { i = V.length; vid.set(f, i); V.push({ f, st: stems(L, f) }); for (const [s, d] of V[i].st) if (s.length >= 2) { if (!sidx.has(s)) sidx.set(s, []); sidx.get(s).push([i, d]); } }
        return i;
      };
      const ids = [...new Set([...articles.filter(a => !a.entity).map(a => a.id), ...Object.keys(P)])].filter(id => byId.has(id));
      for (const id of ids) {
        const A = byId.get(id), ph = P[id] ? split(P[id][L]) : [];
        const direct = FACTS.filter(r => r[0] === id).flatMap(r => split(r[L === 'tr' ? 1 : 2]).map(s => [s, 1.01, D.fillText(r[L === 'tr' ? 3 : 4], G, L, []), D.fillText(r[L === 'tr' ? 4 : 3], G, L === 'tr' ? 'en' : 'tr', [])]));
        const lines = [...direct, ...ph.map(s => [s, 1]), ...(A.entity ? [] : [...(A.q[L] || []).map(s => [s, 0.97]), [A.title[L], 0.95], [A.chip[L], 0.9]])];
        const roots = new Set();
        for (const [s, k, say, alt] of lines) {
          let yn = 0, text = s;
          if (/^[+−-]/.test(s)) { yn = s[0] === '+' ? 1 : -1; text = s.slice(1); }
          const toks = lex(text);
          if (!toks.length) continue;
          const u = { id, k, yn, text, say, alt, t: [] };
          for (const t of toks) { const v = vocab(t.f); u.t.push(v); seeWord(L, t.f, 2); for (const [r, d] of V[v].st) if (r.length >= 3 && d <= 3) roots.add(r); }
          for (const [c] of conceptsOf(toks, L)) { u.t.push(vocab('§' + c)); roots.add('§' + c); }
          U.push(u);
        }
        for (const r of roots) df.set(r, (df.get(r) || 0) + 1);
      }
      const N = ids.length;
      const weight = (f) => {
        if (f[0] === '§') return 0.55 * (1 + Math.log(N / (df.get(f) || N)));
        if (STOPW[L].has(f)) return 0.35;
        if (QW[L].has(f)) return 0.9;
        if (GENERIC[L].test(f)) return 0.5;
        let n = 0;
        for (const [s, d] of stems(L, f)) if ((s.length >= 4 && d <= 3) || (s.length === 3 && d <= 2) || d === 0) n = Math.max(n, (df.get(s) || 0) * (s.length >= 4 ? 1 : 0.6));
        return n ? 1 + Math.log(N / Math.max(1, n)) : 2.4;
      };
      for (const v of V) v.w = weight(v.f);
      for (const u of U) { u.t = [...new Set(u.t)]; u.W = u.t.reduce((n, i) => n + V[i].w, 0); }
      const inv = new Map();
      U.forEach((u, i) => { for (const v of u.t) { if (!inv.has(v)) inv.set(v, []); inv.get(v).push(i); } });
      SEM[L] = { V, vid, sidx, U, inv, weight };
      for (const A of articles) for (const f of ['title', 'chip', 'q', 'a', 'steps', 'tips']) for (const s of [].concat((A[f] && A[f][L]) || [])) for (const t of lex(s)) seeWord(L, t.f, A.entity ? 1 : 1.5);
    }
    const simCache = { tr: new Map(), en: new Map() };
    function simTo(L, f) {
      let m = simCache[L].get(f);
      if (m) return m;
      m = new Map();
      const M = SEM[L];
      if (f[0] === '§') { const v = M.vid.get(f); if (v != null) m.set(v, 1); } else {
        for (const [s, dq] of stems(L, f)) for (const [v, da] of M.sidx.get(s) || []) {
          if (s.length < 3 && dq + da > 2) continue;
          if (s.length === 3 && dq + da > 4) continue;
          const lost = Math.max(0, Math.max(f.length, M.V[v].f.length) - s.length - 6) * 0.05;
          const x = Math.max(0.3, (1 - 0.055 * (dq + da) - lost) * (s.length <= 3 && dq + da > 0 ? 0.82 : 1));
          if (!(m.get(v) >= x)) m.set(v, x);
        }
      }
      simCache[L].set(f, m);
      return m;
    }
    function recall(toks, L) {
      const M = SEM[L];
      const qs = [...new Set(toks.filter(t => t.num == null && !t.dollar).map(t => t.f))].map(f => ({ f, w: M.weight(f), m: simTo(L, f), c: !STOPW[L].has(f) && !QW[L].has(f) }));
      const anyC = qs.some(q => q.c);
      for (const [c] of conceptsOf(toks, L)) qs.push({ f: '§' + c, w: M.weight('§' + c), m: simTo(L, '§' + c) });
      const QW_ = qs.reduce((n, q) => n + q.w, 0) || 1;
      const cand = new Set();
      for (const q of qs) if (q.w > 0.9) for (const v of q.m.keys()) for (const u of M.inv.get(v) || []) cand.add(u);
      if (!cand.size) for (const q of qs) for (const v of q.m.keys()) for (const u of M.inv.get(v) || []) cand.add(u);
      const best = new Map();
      for (const ui of cand) {
        const u = M.U[ui];
        let a = 0, b = 0, hit = !anyC;
        for (const q of qs) { let x = 0; for (const v of u.t) { const s = q.m.get(v); if (s > x) x = s; } a += q.w * x; if (q.c && x > 0.5) hit = true; }
        for (const v of u.t) { let x = 0; for (const q of qs) { const s = q.m.get(v); if (s > x) x = s; } b += M.V[v].w * x; }
        const s = Math.pow(a / QW_, 0.62) * Math.pow(b / u.W, 0.38) * u.k * (hit ? 1 : 0.4);   // yalnız "miyim, nasıl" gibi sözcükler benziyorsa sayılmaz
        if (u.say && b / u.W > 0.74 && (!best.say || s > best.say.s)) best.say = { s, u };
        const c = best.get(u.id);
        if (!c) best.set(u.id, { id: u.id, s, s2: 0, u }); else if (s > c.s) { c.s2 = c.s; c.s = s; c.u = u; } else if (s > c.s2) c.s2 = s;
      }
      return best;
    }

    /* ================= Yazım düzeltme ================= */
    const rootSet = {};
    for (const L of LANGS) { rootSet[L] = new Set(); for (const f of surface[L].keys()) for (const [s, d] of stems(L, f)) if (d <= 2 && s.length >= 3) rootSet[L].add(s); }
    const known = (L, f) => {
      if (surface[L].has(f)) return true;
      if (L === 'tr' && /^.{2,}[ae]bil(ir|iyor|di|mek|ecek|se)/.test(f)) return true;   // uçabilir, koyabilir: gerçek sözcük
      if (L === 'tr' && /^.{2,}[ae]ca(k|g)/.test(f)) return true;                            // olacak, yapacağım
      for (const [s, d] of stems(L, f)) if (d && s.length >= 3 && d <= 4 && rootSet[L].has(s) && (s.length >= 4 || f.length - s.length >= 3)) return true;
      for (const [s, d] of stems(L, f)) if (d && surface[L].has(s) && (s.length >= 4 ? d <= 4 : s.length === 3 ? d <= 2 && f.length - s.length <= 5 : s.length === 2 && NOUN.test(f.slice(2)))) return true;
      return false;
    };
    const fixCache = { tr: new Map(), en: new Map() };
    /* "ballik", "kammp": iki kez basılmış harf. Sözcük olduğu gibi geçmiyor, tek harflisi geçiyorsa ve ikiz harf kökün içindeyse */
    function twin(L, f) {
      if (f.length < 5 || surface[L].has(f)) return null;
      const m = /(.)\1/.exec(f);
      if (!m || m.index > 3) return null;
      const g = f.slice(0, m.index) + f.slice(m.index + 1);
      for (const [s, d] of stems(L, g)) if (d <= 3 && s.length >= 4 && m.index < s.length - 1 && surface[L].has(s) && !(L === 'tr' && /^(att|ett|gitt|tutt|satt|batt|katt|yatt)/.test(f))) return g;
      return null;
    }
    function correct(L, t) {
      const tw = t.num == null && !t.dollar && t.f && twin(L, t.f);
      if (tw) return { raw: tw, f: tw, was: t.raw };
      if (t.num != null || t.dollar || t.f.length < 3 || known(L, t.f) || QW[L].has(t.f) || STOPW[L].has(t.f)) return null;
      if (fixCache[L].has(t.f)) return fixCache[L].get(t.f);
      let best = null;
      const tries = t.f.length < 4 ? [[t.f, 0]] : [...stems(L, t.f)].filter(([s, d]) => s.length >= 4 && d <= 3);
      for (const [s, d] of tries) {
        const max = s.length >= 9 ? 2 : 1;
        for (const [k, w] of surface[L]) {
          if (k.length < 4 || Math.abs(k.length - s.length) > max || k[0] !== s[0] && !(k[1] === s[0] && k[0] === s[1])) continue;
          if (d > 0 && w < 4) continue;
          if (s.length < 5 && (w < 3 || (s.length === 3 && k.length !== 4))) continue;
          const x = dl(s, k, max);
          if (x > max || (d > 0 && (k.startsWith(s) || s.startsWith(k)))) continue;
          const c = x + d * 0.35 - w * 0.06 - (k[k.length - 1] === s[s.length - 1] ? 0.1 : 0);
          if (!best || c < best.c) best = { c, k, s };
        }
      }
      let out = null;
      if (best) { const f = best.k + t.f.slice(best.s.length); out = { raw: f, f, was: t.raw }; }
      fixCache[L].set(t.f, out);
      return out;
    }

    /* ================= 4. Oyun verisinden hesaplar ================= */
    const shops = G.shops, items = G.items;
    const purch = new Set(Object.values(shops).flatMap(s => s.sell || []));
    const bOfShop = (sid) => Object.keys(G.buildings).filter(b => G.buildings[b].shop === sid);
    function sellTo(id) {
      const it = items[id];
      if (!it || !(it.p > 0)) return [];
      return Object.keys(shops).filter(s => shops[s].buy && shops[s].buy[it.c] > 0).map(s => {
        const r = shops[s].buy[it.c], v = Math.max(0.01, purch.has(id) ? Math.min(it.p * r, it.p * 0.6) : it.p * r);
        const bs = bOfShop(s), pl = G.landmarks.filter(l => bs.includes(l.type === 'trapper' ? 'cabin' : l.type));
        return { s, v, r, towns: [...new Set(bs.flatMap(inTown))], places: pl, nomad: G.nomads.find(n => n.shop === s) };
      }).sort((a, b) => b.v - a.v || b.towns.length - a.towns.length);
    }
    const sellers = (id, key) => Object.keys(shops).filter(s => (shops[s][key || 'sell'] || []).includes(id));
    /* satıcı: { ad, kasabalar, yer } listesi */
    function whereSold(E) {
      const sids = E.kind === 'weapon' ? sellers(E.key, 'weapons') : E.kind === 'ammo' ? sellers(E.key, 'ammo') : E.kind === 'horse' ? (E.obj.p ? ['stable'] : []) : E.kind === 'item' ? sellers(E.key) : [];
      return sids.map(s => {
        const bs = bOfShop(s), nm = G.nomads.find(n => n.shop === s), pl = G.landmarks.filter(l => bs.includes(l.type === 'trapper' ? 'cabin' : l.type));
        return { s, n: pl.length ? pl[0].n : nm ? nm.n : bs[0] ? G.buildings[bs[0]].n : shops[s].n, b: bs, towns: [...new Set(bs.flatMap(inTown))], places: pl, nomad: nm };
      }).sort((a, b) => b.towns.length - a.towns.length);
    }
    const inventory = (E) => { const it = E.obj; return it; };
    const tn = (id, L) => G.towns.find(t => t.id === id).n[L];
    const route = (a, b) => { const r = RL.find(x => (x.a === a && x.b === b) || (x.a === b && x.b === a)); return r || null; };
    const TOT = (w) => (w.dmg || 0) * (w.pellets || 1);
    /* bir canı kaç isabet bitirir (oyunda js/entities.js shoot, melee): kurşun nişancılıkla (%3), bıçak güçle (%5) artar;
       yetenekler 1. seviyede başlar. Ok ve dinamit yetenekten etkilenmez */
    const HITS = (hp, w, lvl = 1) => Math.ceil(hp / (TOT(w) * (w.melee ? 1.05 : w.kind === 'bow' || w.item ? 1 : 1 + lvl * 0.03)) - 1e-9);
    /* saniyedeki hasar: şarjörü boşaltıp yeniden doldurmak dâhil */
    const DPS = (w) => (w.clip && w.rate ? TOT(w) * w.clip / ((w.clip - 1) * w.rate + (w.reload || w.rate)) : 0);
    const peltP = (a) => (a.pelt && items[a.pelt[0]] ? items[a.pelt[0]].p * a.pelt[1] : 0);
    const meatP = (a) => (a.meat && items[a.meat[0]] ? items[a.meat[0]].p * a.meat[1] : 0);
    const SZ = { s: 1, m: 2, l: 3 };
    const legendary = new Set([...Object.values(G.legends || {}).flatMap(l => [l.pelt, l.trophy]), ...Object.values(G.legendFish || {}).map(f => f.item)]);
    const ents = (kind) => [...ENT.values()].filter(e => e.kind === kind);
    const itemsOf = (fn) => ents('item').filter(e => fn(e.obj, e.key));

    /* her türün üyeleri ve ölçüleri: [değer, biçim, ad] */
    const M$ = (f) => ({ get: f, fmt: money, n: ['Fiyat', 'Price'], dir: 1 });
    const H = (f, n, u) => ({ get: f, fmt: (v, L) => (u ? (typeof u === 'function' ? u(v, L) : num(v, L) + u) : num(v, L)), n, dir: 1 });
    const EFFM = (k, n) => H(e => (e.obj.e && e.obj.e[k]) || 0, n);
    const FOODM = { hunger: EFFM('hunger', ['Tokluk', 'Hunger']), health: EFFM('health', ['Can', 'Health']), price: M$(e => e.obj.p), stamina: EFFM('stamina', ['Dayanıklılık', 'Stamina']) };
    const CLS = {
      horse: { n: ['At cinsi', 'Horse breed'], page: 'horse-buy', list: () => ents('horse'), m: { speed: H(e => Math.round(e.obj.spd * 100), ['Hız', 'Speed']), stamina: H(e => e.obj.sta, ['Dayanıklılık', 'Stamina']), hp: H(e => e.obj.hp, ['Can', 'Health']), price: M$(e => e.obj.p) }, best: e => e.obj.spd / 1.25 + e.obj.sta / 170 * 0.6 + e.obj.hp / 190 * 0.4, buy: e => e.obj.p > 0 },
      weapon: { n: ['Silah', 'Weapon'], page: 'weapons', list: () => [...ents('weapon').filter(e => e.obj.dmg && !e.obj.lasso && e.obj.p), ENT.get('item:dynamite')].filter(Boolean), m: { power: H(e => TOT(wo(e)), ['Hasar', 'Damage']), range: H(e => wo(e).range || 0, ['Menzil', 'Range']), price: M$(e => e.obj.p), clip: H(e => wo(e).clip || 0, ['Şarjör', 'Magazine']), rate: H(e => (wo(e).rate ? 1 / wo(e).rate : 0), ['Saniyede atış', 'Shots per second']), accuracy: H(e => (wo(e).spread != null && wo(e).clip ? -wo(e).spread : -9), ['İsabet', 'Accuracy']) }, cmp: ['power', 'clip', 'range', 'rate', 'price'], best: e => DPS(wo(e)), buy: e => e.obj.p > 0 },
      animal: { n: ['Hayvan', 'Animal'], page: 'hunting', list: () => ents('animal'), m: { danger: H(e => (e.obj.dmg || 0) * (e.obj.beh === 'hostile' ? 1 : 0.8), ['Hasar', 'Damage']), power: H(e => e.obj.dmg || 0, ['Hasar', 'Damage']), hp: H(e => e.obj.hp, ['Can', 'Health']), value: { get: e => peltP(e.obj) + meatP(e.obj), fmt: money, n: ['Post ve et', 'Pelt and meat'] }, size: H(e => e.obj.hp, ['Can', 'Health']) }, best: e => peltP(e.obj) + meatP(e.obj), cmp: ['power', 'hp', 'value'] },
      pelt: { n: ['Post', 'Pelt'], page: 'pelts', list: () => itemsOf((it, k) => it.c === 'animal' && !legendary.has(k)), m: { value: { get: e => e.obj.p, fmt: money, n: ['Fiyat', 'Price'] }, price: M$(e => e.obj.p) }, cmp: ['price'], best: e => e.obj.p },
      town: { n: ['Kasaba', 'Town'], page: 'towns', list: () => ents('town'), m: { size: H(e => SZ[e.obj.sz] * 100 + e.obj.b.length, ['Bina türü', 'Building types'], (v, L) => num(v % 100, L)) }, best: e => SZ[e.obj.sz] * 100 + e.obj.b.length },
      biz: { n: ['İşletme', 'Business'], page: 'business', list: () => Object.keys(G.biz).map(k => ENT.get('building:' + k)).filter(Boolean), m: { price: M$(e => bz(e).p), income: { get: e => bz(e).inc || 0, fmt: money, n: ['Günlük kazanç', 'Daily income'] }, value: { get: e => (bz(e).inc ? -bz(e).p / bz(e).inc : -999), fmt: (v, L) => num(Math.ceil(-v), L) + tt(L, ' gün', ' days'), n: ['Parasını çıkarma', 'Pays back in'] } }, cmp: ['income', 'price', 'value'], best: e => bz(e).inc || 0, buy: () => true },
      job: { n: ['İş', 'Job'], page: 'jobs', list: () => ents('job'), m: { income: { get: e => (e.obj.pay[0] + e.obj.pay[1]) / 2, fmt: (v, L, e) => moneyRange(e.obj.pay[0], e.obj.pay[1], L), n: ['Kazanç', 'Pay'] }, hours: H(e => e.obj.hours, ['Saat', 'Hours']) }, best: e => e.obj.pay[1] },
      food: { n: ['Yiyecek', 'Food'], page: 'consumables', list: () => itemsOf((it, k) => it.c === 'food' && it.e && it.e.hunger > 0 && !it.raw && !legendary.has(k) && !/^fe_/.test(k)), m: FOODM, best: e => e.obj.e.hunger },
      drink: { n: ['İçecek', 'Drink'], page: 'thirst', list: () => itemsOf((it, k) => it.e && it.e.thirst > 0 && !(it.e.hunger > 10) && !/^fe_/.test(k)), m: { thirst: EFFM('thirst', ['Susuzluk', 'Thirst']), price: M$(e => e.obj.p) }, best: e => e.obj.e.thirst },
      med: { n: ['İlaç', 'Medicine'], page: 'medicine', list: () => itemsOf(it => it.c === 'med'), m: { health: EFFM('health', ['Can', 'Health']), stamina: EFFM('stamina', ['Dayanıklılık', 'Stamina']), price: M$(e => e.obj.p) }, best: e => (e.obj.e && e.obj.e.health) || 0 },
      herb: { n: ['Bitki', 'Herb'], page: 'herbs', list: () => itemsOf(it => it.c === 'herb'), m: { price: M$(e => e.obj.p), value: M$(e => e.obj.p) }, best: e => e.obj.p },
      coat: { n: ['Giysi', 'Clothing'], page: 'clothes', list: () => itemsOf((it, k) => it.c === 'clothing' && it.warm && !it.hat && !legendaryCoat(k)), m: { warm: H(e => e.obj.warm, ['Sıcaklık', 'Warmth'], (v, L) => (v > 0 ? '+' : '−') + num(Math.abs(v), L) + ' °C'), price: M$(e => e.obj.p) }, best: e => e.obj.warm },
      hat: { n: ['Şapka', 'Hat'], page: 'clothes', list: () => itemsOf(it => it.hat), m: { price: M$(e => e.obj.p) }, best: e => e.obj.p },
      fish: { n: ['Balık', 'Fish'], page: 'fishing', list: () => itemsOf((it, k) => /^fish_/.test(k)), m: { price: M$(e => e.obj.p), value: M$(e => e.obj.p) }, best: e => e.obj.p },
      house: { n: ['Ev', 'Home'], page: 'property', list: () => ents('prop'), m: { price: M$(e => e.obj.p), income: { get: e => e.obj.income || 0, fmt: money, n: ['Günlük gelir', 'Daily income'] }, size: M$(e => e.obj.p) }, cmp: ['price', 'income'], best: e => e.obj.p, buy: () => true },
      ammo: { n: ['Mermi', 'Ammo'], page: 'weapons', list: () => ents('ammo'), m: { price: M$(e => e.obj.p) }, best: e => e.obj.p },
      valuable: { n: ['Değerli eşya', 'Valuable'], page: 'trade', list: () => itemsOf((it, k) => it.c === 'valuable' && !/^fe_/.test(k)), m: { price: M$(e => e.obj.p), value: M$(e => e.obj.p) }, best: e => e.obj.p },
      loot: { n: ['Satılacak eşya', 'Loot'], page: 'trade', list: () => itemsOf((it, k) => /^(valuable|animal|collect|herb)$/.test(it.c) && !/^fe_/.test(k) && it.p > 0), m: { value: M$(e => e.obj.p), price: M$(e => e.obj.p) }, best: e => e.obj.p },
      tool: { n: ['Alet', 'Tool'], page: 'satchel', list: () => itemsOf(it => it.c === 'tool'), m: { price: M$(e => e.obj.p) }, best: e => e.obj.p },
      place: { n: ['Önemli yer', 'Landmark'], page: 'explore', list: () => ents('place'), m: {}, best: () => 0 },
      ach: { n: ['Başarım', 'Achievement'], page: 'achievements', list: () => ents('ach'), m: {}, best: () => 0 },
      skill: { n: ['Yetenek', 'Skill'], page: 'skills', list: () => Object.entries(G.skills).map(([k, v]) => ({ id: 'skill:' + k, kind: 'skill', key: k, n: v.n, page: 'skills', obj: v })), m: {}, best: () => 0 },
      recipe: { n: ['Tarif', 'Recipe'], page: 'cooking', list: () => G.recipes.map(r => ({ id: 'recipe:' + r.id, kind: 'recipe', key: r.id, n: r.n, page: Object.keys(r.out || {})[0] ? 'item-' + Object.keys(r.out)[0] : 'cooking', obj: r })), m: {}, best: () => 0 },
      legend: { n: ['Efsanevi hayvan', 'Legendary animal'], page: 'legends', list: () => ents('legend'), m: {}, best: () => 0 },
    };
    const OPEN24 = new Set((G.c && G.c.OPEN24) || []);
    function wo(e) { return e.weapon || e.obj; }
    function bz(e) { return G.biz[e.key] || {}; }
    function legendaryCoat(k) { const r = (G.tailor || []).find(x => x.id === k); return !!r && Object.keys(r.need).some(x => legendary.has(x)); }
    CLS.pistol = Object.assign({}, CLS.weapon, { n: ['Tabanca', 'Revolver'], list: () => CLS.weapon.list().filter(e => wo(e).kind === 'pistol') });
    CLS.long = Object.assign({}, CLS.weapon, { n: ['Tüfek', 'Rifle'], list: () => CLS.weapon.list().filter(e => wo(e).kind !== 'pistol' && wo(e).kind !== 'bow' && wo(e).clip && e.kind === 'weapon') });
    CLS.predator = Object.assign({}, CLS.animal, { n: ['Yırtıcı', 'Predator'], page: 'predators', list: () => ents('animal').filter(e => e.obj.dmg && e.obj.beh !== 'passive') });

    /* ================= 5. Yazı ================= */
    const V_ = { a: 'a', ı: 'a', o: 'a', u: 'a', e: 'e', i: 'e', ö: 'e', ü: 'e' };
    const LOC = { harlow: "Harlow'da", stclement: "Saint Clement'te", dustcreek: "Dust Creek'te", silverridge: "Silver Ridge'de", cedarfalls: "Cedar Falls'ta", bayounoir: "Cypress Bend'de", fortmercy: "Fort Redstone'da", coyote: "Coyote Springs'te", carverjct: "Carver Junction'da", brinecove: "Brine Cove'da", longhorn: "Longhorn'da", sanrafael: "San Rafael'de", millbrook: "Millbrook'ta" };
    const loc = (id, L) => (L === 'tr' ? (LOC[id] || tn(id, 'tr') + "'da").replace("'", '’') : 'in ' + tn(id, 'en'));
    /* bulunma eki, cins adlar için: Genel Mağaza → Genel Mağazada */
    const locN = (s) => { const m = /([aıoueiöü])[^aıoueiöü]*$/i.exec(s.toLocaleLowerCase('tr')); const v = m ? V_[m[1]] : 'e'; return s + (/[fstkçşhp]$/i.test(s) ? 't' : 'd') + v; };
    const list = (a, L) => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + tt(L, ' ve ', ' and ') + a[a.length - 1]);
    const b = (s) => '**' + s + '**';
    const nm = (E, L) => b(E.n[L]);
    const cap = (s, L) => s.charAt(0).toLocaleUpperCase(L === 'tr' ? 'tr' : 'en') + s.slice(1);
    const low = (s, L) => s.toLocaleLowerCase(L === 'tr' ? 'tr' : 'en');
    const lim = (a, n, L) => (a.length > n ? a.slice(0, n).join(', ') + tt(L, ` ve ${a.length - n} yer daha`, ` and ${a.length - n} more`) : list(a, L));

    /* bir varlığın istenen özelliği: { k, v, s } (tablo etiketi, değer, varsa ek cümle) */
    function fact(E, key, L) {
      const x = E.obj, k = E.kind, T = (tr, en) => tt(L, tr, en);
      const row = (a, v, s) => ({ k: a, v, s });
      const wx = k === 'weapon' || E.weapon ? wo(E) : null;
      switch (key) {
        case 'price': case 'value': {
          if (k === 'animal') { const v = peltP(x) + meatP(x); return v ? row(T('Post ve et', 'Pelt and meat'), money(v, L)) : null; }
          if (k === 'building') { const z = bz(E); return z.p ? row(T('İşletmesi', 'As a business'), money(z.p, L)) : null; }
          if (k === 'item') {
            const s = sellTo(E.key)[0], sold = whereSold(E).length;
            if (sold) return row(T('Fiyatı', 'Price'), money(x.p, L), s ? T(`Satarsan en çok ${money(s.v, L)}`, `Sells for up to ${money(s.v, L)}`) : null);
            const TR = (G.tailor || []).find(r => r.id === E.key);
            if (TR) return row(T('Terzi ücreti', 'Tailor’s fee'), money(TR.fee, L), T('postları sen getirirsin', 'you bring the pelts'));
            return s ? row(T('Satarsan', 'Sells for'), money(s.v, L), T('dükkânlarda satılmaz', 'no shop sells it')) : row(T('Fiyatı', 'Price'), T('satılmaz', 'not for sale'));
          }
          if (k === 'ammo') return row(T('Kutusu', 'Per box'), money(x.p, L) + ` (${x.box})`);
          if (x && x.p) return row(T('Fiyatı', 'Price'), money(x.p, L));
          if (k === 'horse') return row(T('Fiyatı', 'Price'), T('satılmaz', 'not for sale'), T('oyuna bununla başlarsın', 'you start the game with it'));
          return null;
        }
        case 'speed': return k === 'horse' ? row(T('Hız', 'Speed'), num(Math.round(x.spd * 100), L)) : null;
        case 'stamina': return k === 'horse' ? row(T('Dayanıklılık', 'Stamina'), num(x.sta, L)) : k === 'item' && x.e && x.e.stamina ? row(T('Dayanıklılık', 'Stamina'), '+' + num(x.e.stamina, L)) : null;
        case 'hp': case 'health': return x.hp ? row(T('Can', 'Health'), num(x.hp, L)) : k === 'item' && x.e && x.e.health ? row(T('Can', 'Health'), '+' + num(x.e.health, L)) : null;
        case 'power': case 'danger': return wx && wx.dmg ? row(T('Hasar', 'Damage'), num(wx.dmg, L) + (wx.pellets ? ` × ${wx.pellets}` : '')) : k === 'animal' ? row(T('Hasar', 'Damage'), x.dmg ? num(x.dmg, L) : T('saldırmaz', 'does not attack')) : null;
        case 'clip': return wx && wx.clip ? row(T('Şarjör', 'Magazine'), num(wx.clip, L)) : null;
        case 'range': return wx && wx.range ? row(T('Menzil', 'Range'), num(wx.range, L)) : null;
        case 'rate': return wx && wx.rate ? row(T('İki atış arası', 'Between shots'), num(wx.rate, L) + T(' sn', ' s')) : null;
        case 'reload': return wx && wx.reload ? row(T('Şarjör değiştirme', 'Reload'), num(wx.reload, L) + T(' sn', ' s')) : null;
        case 'accuracy': return wx && wx.spread != null ? row(T('Dağılma', 'Spread'), num(wx.spread, L), T('küçük olan daha isabetli', 'lower is more accurate')) : null;
        case 'ammo': return wx && wx.ammo ? row(T('Mermi', 'Ammo'), G.ammo[wx.ammo].n[L] + ` (${G.ammo[wx.ammo].box} ${T('adet', 'rounds')}: ${money(G.ammo[wx.ammo].p, L)})`) : null;
        case 'income': { if (k === 'building' && bz(E).inc) return row(T('Günlük kazanç', 'Daily income'), T('yaklaşık ', 'about ') + money(bz(E).inc, L)); if (k === 'prop' && x.income) return row(T('Günlük gelir', 'Daily income'), money(x.income, L)); if (k === 'job') return row(T('Kazanç', 'Pay'), moneyRange(x.pay[0], x.pay[1], L)); return null; }
        case 'pay': return k === 'job' ? row(T('Kazanç', 'Pay'), moneyRange(x.pay[0], x.pay[1], L), T(`${x.hours} saat`, `${x.hours} hours`)) : null;
        case 'hours': return k === 'job' ? row(T('Süre', 'Length'), T(`${x.hours} saat`, `${x.hours} hours`)) : k === 'building' ? (OPEN24.has(E.key) ? row(T('Açık', 'Open'), T('her saat', 'day and night')) : row(T('Açık', 'Open'), G.c.SHOP_HOURS.map(h => String(h).padStart(2, '0') + ':00').join('–'), T('sahibi bazen geç gelir ya da erken kapatır', 'the keeper may come late or close early'))) : null;
        case 'warm': return x.warm ? row(T('Sıcaklık', 'Warmth'), (x.warm > 0 ? '+' : '−') + num(Math.abs(x.warm), L) + ' °C') : null;
        case 'hunger': return x.e && x.e.hunger ? row(T('Açlık', 'Hunger'), '+' + num(x.e.hunger, L)) : null;
        case 'max': return k === 'item' && x.max ? row(T('Çantada en fazla', 'Satchel limit'), num(x.max, L)) : k === 'ammo' && x.max ? row(T('En fazla', 'Limit'), num(x.max, L)) : null;
        case 'group': return k === 'animal' && x.grp ? row(T('Sürü', 'Group size'), x.grp.join('–')) : null;
        case 'drop': return k === 'animal' ? row(T('Bıraktıkları', 'Drops'), [x.pelt, x.meat].filter(Boolean).map(d => items[d[0]].n[L]).join(', ')) : null;
        case 'size': return k === 'town' ? row(T('Büyüklük', 'Size'), { s: T('küçük', 'small'), m: T('orta', 'medium'), l: T('büyük', 'large') }[x.sz] + ` · ${x.b.length} ${T('bina türü', 'building types')}`) : null;
        case 'effect': { const A = byId.get(E.page); return A && A.entity ? row(T('Ne işe yarar', 'What it does'), plain(A.a[L]).replace(/\s+/g, ' ')) : null; }
      }
      return null;
    }
    const DEFATTR = { horse: ['speed', 'stamina', 'hp', 'price'], weapon: ['power', 'clip', 'range', 'reload', 'price'], animal: ['hp', 'power', 'group', 'drop', 'price'], item: ['effect', 'price', 'max'], ammo: ['price', 'max'], building: ['price', 'income', 'hours'], service: ['price'], prop: ['price', 'income'], job: ['pay', 'hours'], town: ['size'] };

    /* ================= 6. Niyetler ================= */
    const ORDER = [];
    const rule = (name, fn) => ORDER.push([name, fn]);
    const uniqE = (a) => a.filter((x, i) => a.findIndex(y => y.id === x.id) === i);
    const ans = (kind, text, page, card, extra) => Object.assign({ kind, text, page, card }, extra || {});
    const rowsOf = (l, m, L) => l.map(e => ({ page: e.page, id: e.id, n: e.n[L], v: m.get(e), t: m.fmt(m.get(e), L, e) }));

    /* iki varlık: hangisi daha …, A mı B mi, arasındaki fark */
    rule('compare', (q, L) => {
      const E = uniqE(q.E).filter(e => e.kind !== 'service' && e.kind !== 'ach');
      if (E.length === 1 && (q.tag('versus') || q.tag('diff') || q.tag('or') || q.toks.filter(t => /^(mi|mu)$/.test(t.f)).length >= 2)) {
        const c = q.C.find(x => CLS[x.cls] && CLS[x.cls].list().some(e => e.kind === E[0].kind)), l = c && CLS[c.cls].list().filter(e => e.id !== E[0].id && e.kind === E[0].kind && !(wo(e).pellets && wo(E[0]).pellets));
        if (l && l.length) E.push(l.sort((a, z) => (E[0].kind === 'weapon' ? DPS(z.obj) - DPS(a.obj) : CLS[c.cls].best(z) - CLS[c.cls].best(a)))[0]);
      }
      if (E.length < 2 || E.length > 4) return null;
      const kinds = new Set(E.map(e => (e.weapon && E.some(x => x.kind === 'weapon') ? 'weapon' : e.kind)));
      if (kinds.size > 1) return null;
      const kind = [...kinds][0];
      const mi = q.toks.filter(t => /^(mi|mu)$/.test(t.f)).length;
      if (!(q.tag('versus') || q.tag('diff') || q.adj || (q.tag('or') && kind !== 'town') || mi >= 2 || q.tag('which'))) return null;
      if (kind === 'town' && q.tag('travel') && !q.adj) return null;
      const cls = kind === 'building' ? 'biz' : kind === 'prop' ? 'house' : CLS[kind] ? kind : E[0].obj.c === 'clothing' ? 'coat' : E[0].obj.c === 'food' ? 'food' : E[0].obj.c === 'med' ? 'med' : E[0].obj.c === 'animal' ? 'pelt' : null;
      const C = cls && CLS[cls];
      if (cls === 'biz' && E.some(e => !bz(e).p)) return null;
      const keys = C ? C.cmp || Object.keys(C.m) : ['price'];
      let key = q.adj ? q.adj.key : q.attrs[0] || null, dir = q.adj ? q.adj.dir : 1;
      if (key === 'best') key = null;
      if (key && !(C && C.m[key])) key = { power: 'danger', danger: 'power', value: 'price', health: 'hp', hp: 'health', income: 'price', size: 'hp' }[key];
      const m = key && C && C.m[key];
      const score = m ? m.get : C ? C.best : (e) => e.obj.p || 0;
      const sorted = E.slice().sort((a, z) => dir * (score(z) - score(a)));
      const top = sorted[0], sec = sorted[1];
      const cols = keys.filter(k => E.some(e => C ? C.m[k].get(e) : 1)).map(k => { const mm = C.m[k]; return { k: mm.n[L === 'tr' ? 0 : 1], v: E.map(e => mm.get(e)), t: E.map(e => mm.fmt(mm.get(e), L, e)), low: k === 'price' }; });
      const T = (tr, en) => tt(L, tr, en);
      let text;
      if (m) {
        const lab = low(m.n[L === 'tr' ? 0 : 1], L);
        text = score(top) === score(sec) ? T(`İkisinde de aynı: ${m.fmt(m.get(top), L, top)}.`, `They are equal: ${m.fmt(m.get(top), L, top)}.`)
          : `${nm(top, L)} — ${lab} ${sorted.map(e => m.fmt(m.get(e), L, e)).join(' / ')}.`;
        if (score(top) !== score(sec)) text = `${nm(top, L)}: ${lab} ${m.fmt(m.get(top), L, top)}. ` + sorted.slice(1).map(e => `${nm(e, L)}: ${m.fmt(m.get(e), L, e)}`).join(', ') + '.';
      } else {
        const wins = E.map(() => []);
        for (const c of cols) { const v = c.v.map(x => (c.low ? -x : x)), mx = Math.max(...v); if (v.filter(x => x === mx).length === 1) { const w = v.indexOf(mx); wins[w].push(low(c.k, L) + ' ' + c.t[w]); } }
        text = sorted.map(e => { const w = wins[E.indexOf(e)]; return w.length ? T(`${nm(e, L)} önde: ${list(w, L)}.`, `${nm(e, L)} leads: ${list(w, L)}.`) : ''; }).filter(Boolean).join(' ') || T('Aralarında ölçülebilir bir fark yok.', 'There is no measurable difference.');
      }
      return ans('compare', text, top.page, { type: 'compare', kind: cls || kind, items: E.map(e => ({ page: e.page, id: e.id, n: e.n[L] })), rows: cols, win: E.indexOf(top) }, { pages: E.map(e => e.page) });
    });

    /* "X için kaç Y satmam lazım" */
    rule('needcount', (q, L) => {
      if (!q.tag('howmany') || !(q.tag('need') || q.tag('sell') || q.tag('buy') || (q.dollars && q.C.some(c => c.cls === 'fish' || c.cls === 'pelt')))) return null;
      let s = q.Eh.filter(h => h.e.ent.kind === 'item' && sellTo(h.e.ent.key).length);
      if (!s.length && q.dollars) {   // tür adıyla: o türün en çok para eden, satılabilen üyesi
        const c = q.C.find(x => x.cls === 'fish' || x.cls === 'pelt');
        const e = c && CLS[c.cls].list().filter(e => sellTo(e.key).length && !legendary.has(e.key)).sort((a, z) => sellTo(z.key)[0].v - sellTo(a.key)[0].v)[0];
        if (e) s = [{ i: c.i, len: c.len, depth: 0, e: { ent: e } }];
      }
      if (!s.length) return null;
      const kac = q.toks.findIndex(t => t.f === 'kac' || t.f === 'many');
      const sellable = s.find(h => h.i > kac) || s[s.length - 1];
      const goal = q.Eh.find(h => h !== sellable && ((h.e.ent.obj && h.e.ent.obj.p > 0) || bz(h.e.ent).p));
      const usd = q.dollars;
      const price = goal ? (goal.e.ent.kind === 'building' ? bz(goal.e.ent).p : goal.e.ent.obj.p) : usd;
      if (!price) return null;
      const Y = sellable.e.ent, best = sellTo(Y.key), T = (tr, en) => tt(L, tr, en);
      if (goal && goal.e.ent.kind === 'item') {   // "bandaj için kaç civanperçemi": tarifte geçiyorsa malzeme sayısıdır, satış hesabı değil
        const r = G.recipes.find(x => x.out && x.out[goal.e.ent.key] && x.need[Y.key]);
        if (r) {
          const o = r.out[goal.e.ent.key], oth = Object.keys(r.need).filter(k => k !== Y.key);
          return ans('recipe', T(`${b(r.need[Y.key] + ' ' + Y.n.tr)}`, `${b(r.need[Y.key] + ' × ' + Y.n.en)}`) + (oth.length ? T(', ayrıca ', ', plus ') + list(oth.map(k => `${r.need[k]} ${G.items[k].n[L]}`), L) : '') + (o > 1 ? T(`; ${o} tane çıkar`, `; makes ${o}`) : '') + '.', goal.e.ent.page,
            { type: 'recipe', out: goal.e.ent.page, n: o, need: Object.entries(r.need).map(([k, v]) => ({ page: 'item-' + k, id: 'item:' + k, n: G.items[k].n[L], v })), fee: 0 });
        }
      }
      const opts = [best.find(x => x.towns.length), best[0]].filter((x, i, a) => x && a.indexOf(x) === i);
      const rows = opts.map(x => ({ k: x.places[0] ? x.places[0].n[L] : shops[x.s].n[L], v: Math.ceil(price / x.v - 1e-9), t: `${money(x.v, L)} × ${Math.ceil(price / x.v - 1e-9)}` }));
      const text = T(`${b(rows[0].v + ' ' + Y.n.tr)}: ${rows[0].k} tanesine ${money(opts[0].v, L)} verir${goal ? ', ' + goal.e.ent.n.tr + ' ' + money(price, L) : ''}.`, `${b(rows[0].v + ' × ' + Y.n.en)}: the ${rows[0].k} pays ${money(opts[0].v, L)} each${goal ? ' and the ' + goal.e.ent.n.en + ' costs ' + money(price, L) : ''}.`)
        + (rows[1] ? ' ' + T(`${rows[1].k} daha çok verir: ${rows[1].v} yeter.`, `${rows[1].k} pays more: ${rows[1].v} is enough.`) : '');
      return ans('sum', text, goal ? goal.e.ent.page : Y.page, { type: 'sum', item: Y.page, goal: goal ? goal.e.ent.page : null, price, rows });
    });

    /* bütçe: "500 dolara hangi at", "100 dolarım var ne alayım" */
    rule('budget', (q, L) => {
      const $ = q.dollars;
      if (!$ || q.E.length > 0 && !q.C.length) return null;
      const T = (tr, en) => tt(L, tr, en);
      let cs = q.C.map(c => c.cls).filter(c => CLS[c] && (CLS[c].m.price));
      if (cs.includes('pistol') || cs.includes('long')) cs = cs.filter(c => c !== 'weapon');
      const one = cs[0] || null;
      if (!one && !(q.tag('buy') || q.tag('which') || q.tag('what') || q.tag('afford') || q.tag('advice'))) return null;
      if (one && q.adj && q.adj.key === 'price') return null;   // "en ucuzu": sıralama kuralı verir
      const pick = (c) => {
        const C = CLS[c], all = C.list().filter(e => (c === 'biz' ? bz(e).p : e.obj.p) > 0);
        const price = (e) => (c === 'biz' ? bz(e).p : e.obj.p);
        const ok = all.filter(e => price(e) <= $).sort((a, z) => C.best(z) - C.best(a) || price(z) - price(a));
        const next = all.filter(e => price(e) > $).sort((a, z) => price(a) - price(z))[0];
        return { c, ok, next, price };
      };
      if (one) {
        const R = pick(one), C = CLS[one];
        const card = { type: 'budget', cls: one, budget: $, rows: C.list().filter(e => R.price(e) > 0).sort((a, z) => R.price(a) - R.price(z)).map(e => ({ page: e.page, id: e.id, n: e.n[L], v: R.price(e), t: money(R.price(e), L), ok: R.price(e) <= $ })), best: R.ok[0] && R.ok[0].page };
        if (!R.ok.length) return ans('budget', T(`${money($, L)} yetmiyor. En ucuzu ${nm(R.next, L)}: ${money(R.price(R.next), L)}.`, `${money($, L)} is not enough. The cheapest is the ${nm(R.next, L)} at ${money(R.price(R.next), L)}.`), C.page, card);
        // "300 dolara en hızlı at": sorulan özelliğe göre sıralanır, genel iyiliğe göre değil
        const m = q.adj && q.adj.key !== 'price' && C.m[q.adj.key];
        if (m) R.ok.sort((a, z) => q.adj.dir * (m.get(z) - m.get(a)) || R.price(a) - R.price(z));
        card.best = R.ok[0].page;
        const best = R.ok[0], rest = R.ok.slice(1, 4), lab = m && low(m.n[L === 'tr' ? 0 : 1], L);
        const text = m ? T(`${nm(best, L)} (${money(R.price(best), L)}): ${lab} ${m.fmt(m.get(best), L, best)}, bu paraya en iyisi.`, `The ${nm(best, L)} (${money(R.price(best), L)}): ${lab} ${m.fmt(m.get(best), L, best)}, the best for that money.`)
          + (rest.length ? ' ' + T('Diğerleri: ', 'Others: ') + rest.slice(0, 2).map(e => `${e.n[L]} ${m.fmt(m.get(e), L, e)}`).join(', ') + '.' : '')
          : T(`${nm(best, L)} (${money(R.price(best), L)}) bu parayla alabileceğinin en iyisi.`, `The ${nm(best, L)} (${money(R.price(best), L)}) is the best you can afford.`)
          + (rest.length ? ' ' + T('Diğerleri: ', 'Others: ') + rest.map(e => `${e.n[L]} ${money(R.price(e), L)}`).join(', ') + '.' : '')
          + (R.next ? ' ' + T(`${R.next.n[L]} için ${money(R.price(R.next) - $, L)} daha gerekir.`, `The ${R.next.n[L]} needs ${money(R.price(R.next) - $, L)} more.`) : '');
        return ans('budget', text, best.page, card, { cls: one });
      }
      const all = ['horse', 'weapon', 'biz', 'house'].map(pick).filter(r => r.ok.length);
      if (!all.length) return ans('budget', T(`${money($, L)} ile at ya da silah alamazsın; yiyecek, bandaj ve mermi alabilirsin.`, `${money($, L)} will not buy a horse or a gun; get food, bandages and ammo.`), 'money', null);
      const text = T(`${money($, L)} ile alabileceklerinin en iyileri: `, `The best you can get for ${money($, L)}: `) + all.map(r => `${nm(r.ok[0], L)} (${money(r.price(r.ok[0]), L)})`).join(', ') + '.';
      return ans('budget', text, all[0].ok[0].page, { type: 'picks', budget: $, rows: all.map(r => ({ page: r.ok[0].page, id: r.ok[0].id, n: r.ok[0].n[L], k: CLS[r.c].n[L === 'tr' ? 0 : 1], t: money(r.price(r.ok[0]), L) })) });
    });

    /* "10 geyik postu kaç para eder" */
    rule('sum', (q, L) => {
      if (q.count == null || q.count < 1 || q.dollars) return null;
      if (!q.E.length) {
        if (!q.C.some(c => c.cls === 'ammo') || !(q.tag('howmuch') || q.attrs.includes('price') || q.tag('buy'))) return null;
        const rows = ents('ammo').map(a => { const bx = Math.ceil(q.count / a.obj.box); return { k: a.n[L], v: bx * a.obj.p, t: money(bx * a.obj.p, L) }; }).sort((a, z) => a.v - z.v);
        return ans('sum', tt(L, `${q.count} mermi: `, `${q.count} rounds: `) + rows.map(r => `${low(r.k, L)} ${b(r.t)}`).join(', ') + '.', 'weapons', { type: 'sum', item: 'weapons', n: q.count, rows });
      }
      if (q.pairs.length > 1) {
        const pelt = q.pairs.some(x => x.e.kind === 'item' && x.e.obj.c === 'animal');
        const P_ = q.pairs.map(x => { let e = x.e; if (pelt && e.kind === 'animal' && e.obj.pelt) e = ENT.get('item:' + e.obj.pelt[0]); const st = e.kind === 'item' ? sellTo(e.key) : []; const t = st.find(y => y.towns.length) || st[0]; return { e, n: x.n, v: t ? t.v : e.kind === 'animal' ? peltP(e.obj) + meatP(e.obj) : 0, best: st[0] ? st[0].v : 0 }; }).filter(x => x.v);
        if (P_.length > 1) {
          const tot = P_.reduce((n, x) => n + x.v * x.n, 0), mx = P_.reduce((n, x) => n + (x.best || x.v) * x.n, 0);
          return ans('sum', tt(L, `Toplam ${b(money(tot, L))}: `, `${b(money(tot, L))} in total: `) + P_.map(x => `${x.n} × ${x.e.n[L]} ${money(x.v * x.n, L)}`).join(', ') + '.' + (mx > tot * 1.01 ? ' ' + tt(L, `En iyi alıcıda ${money(mx, L)}.`, `${money(mx, L)} from the best buyer.`) : ''), P_[0].e.page, { type: 'sum', item: P_[0].e.page, n: null, rows: P_.map(x => ({ k: `${x.n} × ${x.e.n[L]}`, v: x.v * x.n, t: money(x.v * x.n, L) })) });
        }
      }
      const hit = q.Eh.find(h => h.i > q.countAt) || q.Eh[0], E = hit.e.ent, T = (tr, en) => tt(L, tr, en), n = q.count;
      if (E.kind !== 'item' && E.kind !== 'ammo' && E.kind !== 'animal') return null;
      if (!(q.tag('sell') || q.tag('howmuch') || q.tag('buy') || q.attrs.includes('price') || q.attrs.includes('income') || q.attrs.includes('value') || q.tag('howmany'))) return null;
      if (E.kind === 'item') {
        const st = sellTo(E.key), sold = whereSold(E).length > 0;
        const wantBuy = q.tag('buy') || (sold && !q.tag('sell') && E.obj.c !== 'animal');
        if (wantBuy && sold) return ans('sum', T(`${n} ${E.n.tr}: ${b(money(E.obj.p * n, L))} (tanesi ${money(E.obj.p, L)}).`, `${n} × ${E.n.en}: ${b(money(E.obj.p * n, L))} (${money(E.obj.p, L)} each).`) + (n > E.obj.max ? ' ' + T(`Çantaya en fazla ${E.obj.max} sığar.`, `Your satchel holds ${E.obj.max} at most.`) : ''), E.page, { type: 'sum', item: E.page, n, rows: [{ k: T('Alırsan', 'To buy'), v: E.obj.p * n, t: money(E.obj.p * n, L) }].concat(st[0] ? [{ k: T('Satarsan', 'To sell'), v: st[0].v * n, t: money(st[0].v * n, L) }] : []) });
        if (!st.length) return null;
        const main = st.find(x => x.towns.length) || st[0], top = st[0];
        const rows = st.slice(0, 5).map(x => ({ k: x.places[0] ? x.places[0].n[L] : x.nomad ? x.nomad.n[L] : shops[x.s].n[L], v: x.v * n, t: money(x.v * n, L) }));
        return ans('sum', T(`${n} ${E.n.tr}: ${shops[main.s].n.tr} ${b(money(main.v * n, L))} verir (tanesi ${money(main.v, L)}).`, `${n} × ${E.n.en}: the ${shops[main.s].n.en} pays ${b(money(main.v * n, L))} (${money(main.v, L)} each).`) + (top !== main ? ' ' + T(`En çok ${rows[0].k} verir: ${b(rows[0].t)}.`, `${rows[0].k} pays the most: ${b(rows[0].t)}.`) : ''), E.page, { type: 'sum', item: E.page, n, rows });
      }
      if (E.kind === 'ammo') { const boxes = Math.ceil(n / E.obj.box); return ans('sum', T(`${n} ${E.n.tr} için ${boxes} kutu gerekir: ${b(money(boxes * E.obj.p, L))}.`, `${n} rounds of ${E.n.en} take ${boxes} boxes: ${b(money(boxes * E.obj.p, L))}.`), 'weapons', null); }
      const v = peltP(E.obj) + meatP(E.obj);
      return v ? ans('sum', T(`${n} ${low(E.n.tr, L)} yaklaşık ${b(money(v * n, L))} eder (tanesinin postu ${money(peltP(E.obj), L)}, eti ${money(meatP(E.obj), L)}).`, `${n} × ${E.n.en} are worth about ${b(money(v * n, L))} (pelt ${money(peltP(E.obj), L)}, meat ${money(meatP(E.obj), L)} each).`), E.page, null) : null;
    });

    /* kaç mermide ölür */
    rule('shots', (q, L) => {
      const an = q.E.find(e => e.kind === 'animal'), wp = q.E.filter(e => e.kind === 'weapon' || e.weapon);
      const shot = q.tag('shots') || (an && q.C.some(c => /^(weapon|pistol|long)$/.test(c.cls)) && (q.sup || q.adj || q.tag('which') || q.tag('kill') || q.tag('need'))) || (an && !wp.length && (q.attrs.includes('clip') || (q.tag('kill') && (q.tag('with') || q.tag('use'))) || (q.tag('howmany') && q.C.some(c => c.cls === 'ammo')))) || (q.tag('kill') && (q.tag('howmany') || wp.length));
      if (!shot || (!an && !wp.length)) return null;
      const T = (tr, en) => tt(L, tr, en);
      const guns = CLS.weapon.list().filter(e => wo(e).clip || e.weapon);
      const calc = (a, w) => HITS(a.obj.hp, wo(w));
      if (an) {
        const rows = guns.map(g => ({ page: g.page, id: g.id, n: g.n[L], v: calc(an, g), t: num(calc(an, g), L) })).sort((a, z) => a.v - z.v);
        const g = wp.length ? rows.find(r => r.id === wp[0].id) || { n: wp[0].n[L], v: HITS(an.obj.hp, wo(wp[0])) } : null;
        const card = { type: 'shots', animal: an.page, hp: an.obj.hp, rows, hl: g && g.id };
        const one = rows.filter(r => r.v === 1).map(r => r.n);
        const text = g ? T(`${b(g.n)} ile ${low(an.n.tr, L)} ${g.v === 1 ? '**tek atışta** devrilir' : `${b(g.v + ' isabette')} devrilir`} (canı ${an.obj.hp}).`, `The ${b(g.n)} takes ${g.v === 1 ? '**one shot**' : b(g.v + ' hits')} to bring down the ${low(an.n.en, L)} (${an.obj.hp} health).`)
          : one.length ? T(`${nm(an, L)} (canı ${an.obj.hp}) tek atışta şunlarla devrilir: ${list(one, L)}.`, `The ${nm(an, L)} (${an.obj.hp} health) drops in one shot from: ${list(one, L)}.`)
          : T(`${nm(an, L)} (canı ${an.obj.hp}) en az ${b(rows[0].v + ' isabet')} ister: ${rows[0].n}. ${rows[1].n} ile ${rows[1].v}.`, `The ${nm(an, L)} (${an.obj.hp} health) needs at least ${b(rows[0].v + ' hits')} (${rows[0].n}). ${rows[1].n}: ${rows[1].v}.`);
        return ans('shots', text, an.page, card);
      }
      const w = wp[0], A = ents('animal').slice().sort((a, z) => a.obj.hp - z.obj.hp), one = A.filter(a => calc(a, w) === 1);
      return ans('shots', T(`${nm(w, L)} tek atışta şunları devirir: ${list(one.map(a => low(a.n.tr, L)), L)}.`, `The ${nm(w, L)} drops these in one shot: ${list(one.map(a => low(a.n.en, L)), L)}.`), w.page, { type: 'shotsw', weapon: w.page, rows: A.map(a => ({ page: a.page, id: a.id, n: a.n[L], v: calc(a, w), t: num(calc(a, w), L) })) });
    });

    /* yol: iki kasaba arası, ya da bir kasabaya nasıl gidilir */
    const hoursT = (h, L) => { const m = Math.round(h * 60), H_ = Math.floor(m / 60), r = m % 60; return [H_ ? H_ + tt(L, ' sa', ' h') : '', r ? r + tt(L, ' dk', ' min') : ''].filter(Boolean).join(' '); };
    rule('travel', (q, L) => {
      const TW = uniqE(q.E.filter(e => e.kind === 'town'));
      if (!TW.length || q.E.some(e => e.kind === 'item' || e.kind === 'weapon')) return null;
      const whereT = TW.length === 1 && q.E.length === 1 && !q.C.length && q.tag('where') && !q.resid.length;
      if (!q.tag('travel') && !whereT) return null;
      if (TW.length === 1 && q.E.some(e => e.kind === 'building') && !/tren|train|git|go/.test(q.toks.map(t => t.f).join(' '))) return null;
      const T = (tr, en) => tt(L, tr, en);
      let a = TW[0], z = TW[1];
      if (!z) { if (a.key === 'harlow') { if (!whereT) return null; const n = G.towns.filter(t => t.id !== 'harlow').map(t => ({ t, r: route('harlow', t.id) })).filter(x => x.r).sort((x, y) => x.r.mi - y.r.mi)[0]; z = ENT.get('town:' + n.t.id); } else { z = a; a = ENT.get('town:harlow'); } } else if (L === 'en') { const i = q.toks.findIndex(t => t.f === 'to'), h = q.Eh.find(x => x.i > i && x.e.ent.kind === 'town'); if (i >= 0 && h && h.e.ent.id === a.id) { const x = a; a = z; z = x; } }
      const R = route(a.key, z.key);
      if (!R) return null;
      const bits = [];
      if (R.train) bits.push(T(`trenle ${b(hoursT(R.train[1] / 60, L))}, ${money(R.train[0], L)}`, `by train ${b(hoursT(R.train[1] / 60, L))}, ${money(R.train[0], L)}`));
      if (R.stage) bits.push(T(`posta arabasıyla ${b(hoursT(R.stage[1], L))}, ${money(R.stage[0], L)}`, `by stagecoach ${b(hoursT(R.stage[1], L))}, ${money(R.stage[0], L)}`));
      const text = `${b(a.n[L] + ' → ' + z.n[L])}: ${T('yoldan', 'by road')} ${num(Math.round(R.mi), L)} ${T('mil', 'miles')}` + (bits.length ? '; ' + bits.join('; ') : '') + '.' + (R.train ? '' : ' ' + T('Tren bu ikisinin arasında çalışmaz.', 'No train runs between them.'));
      return ans('travel', text, 'train', { type: 'route', a: a.key, b: z.key }, { pages: ['train', z.page] });
    });

    /* kasaba + bina / eşya: var mı, satılıyor mu */
    rule('town', (q, L) => {
      const TW = q.E.find(e => e.kind === 'town');
      if (!TW) return null;
      const T = (tr, en) => tt(L, tr, en), t = TW.obj;
      const things = q.E.filter(e => e !== TW && ['building', 'item', 'weapon', 'horse', 'ammo', 'service'].includes(e.kind));
      const cls = q.C.find(c => ['horse', 'weapon', 'pistol', 'long', 'ammo', 'job', 'food', 'med', 'coat', 'hat', 'house'].includes(c.cls));
      const near = (bs) => { const all = [...new Set(bs.flatMap(inTown))].filter(x => x !== t.id); return all.map(x => ({ x, r: route(t.id, x) })).filter(y => y.r).sort((p, z) => p.r.mi - z.r.mi)[0]; };
      const say = (yes, what, bs, E) => {
        const N = !yes && bs.length && near(bs);
        const have = bs.filter(x => t.b.includes(x) || x === 'station').map(x => G.buildings[x].n[L]);
        const text = (yes ? T('Evet, ', 'Yes, ') : T('Hayır, ', 'No, ')) + (E ? (yes ? T(`${loc(t.id, L)} ${low(what, L)} satılıyor: ${list(have, L)}.`, `${low(what, L)} is sold ${loc(t.id, L)}: ${list(have, L)}.`) : T(`${loc(t.id, L)} ${low(what, L)} satılmıyor.`, `${low(what, L)} is not sold ${loc(t.id, L)}.`)) : (yes ? T(`${loc(t.id, L)} ${low(what, L)} var.`, `${t.n.en} has a ${low(what, L)}.`) : T(`${loc(t.id, L)} ${low(what, L)} yok.`, `${t.n.en} has no ${low(what, L)}.`)))
          + (N ? ' ' + T(`En yakını ${b(tn(N.x, L))}, ${num(Math.round(N.r.mi), L)} mil.`, `The nearest is ${b(tn(N.x, L))}, ${num(Math.round(N.r.mi), L)} miles away.`) : '');
        return ans('yesno', text, TW.page, { type: 'towns', yes: !!yes, town: t.id, ids: [...new Set(bs.flatMap(inTown))], b: bs[0] || null }, { yes: !!yes });
      };
      const E = things[0];
      if (E) {
        if (E.kind === 'building') { const same = { saloon: ['saloon', 'cantina'], bank: ['bank'] }[E.key] || [E.key]; return say(same.some(x => inTown(x).includes(t.id)), E.n[L].replace(' & ', tt(L, ' ve ', ' and ')), same); }
        if (E.kind === 'service') { const bs = { room: ['hotel'], bath: ['hotel', 'laundry'], heal: ['doctor'], horsecare: ['stable', 'smith'], barber: ['barber'], club: ['club'] }[E.key]; return bs ? say(bs.some(x => inTown(x).includes(t.id)), G.buildings[bs[0]].n[L], bs) : null; }
        const ws = whereSold(E).filter(w => w.b.length);
        const bs = [...new Set(ws.flatMap(w => w.b))];
        if (!bs.length) return null;
        return say(bs.some(x => t.b.includes(x)), E.n[L], bs, 1);
      }
      if (cls && (q.tag('there') || q.tag('sold') || q.tag('buy') || q.tag('yes') || q.tag('where'))) {
        const m = { horse: ['stable'], weapon: ['gunsmith'], pistol: ['gunsmith'], long: ['gunsmith'], ammo: ['gunsmith', 'general'], food: ['general', 'saloon', 'bakery'], med: ['doctor', 'pharmacy'], coat: ['tailor'], hat: ['tailor'], house: ['land'], job: ['mine', 'lumber', 'docks', 'brewery', 'mill', 'ranch'] }[cls.cls];
        const what = { horse: T('at', 'horses'), weapon: T('silah', 'guns'), pistol: T('tabanca', 'revolvers'), long: T('tüfek', 'rifles'), ammo: T('mermi', 'ammo'), food: T('yiyecek', 'food'), med: T('ilaç', 'medicine'), coat: T('giysi', 'clothing'), hat: T('şapka', 'hats') }[cls.cls];
        if (cls.cls === 'job') {
          const js = ents('job').filter(j => t.b.includes(j.obj.at));
          return ans('yesno', js.length ? T('Evet: ', 'Yes: ') + js.map(j => `${nm(j, L)} (${moneyRange(j.obj.pay[0], j.obj.pay[1], L)})`).join(', ') + '.' : T(`Hayır, ${loc(t.id, L)} günlük iş veren bir yer yok.`, `No, nobody ${loc(t.id, L)} offers day work.`), TW.page, { type: 'towns', yes: js.length > 0, town: t.id, ids: G.towns.filter(x => ents('job').some(j => x.b.includes(j.obj.at))).map(x => x.id) }, { yes: js.length > 0 });
        }
        if (what) { const y = m.some(x => t.b.includes(x)); const r = say(y, what, m, 1); if (L === 'en') r.text = r.text.replace(' is sold', ' are sold').replace(' is not sold', ' are not sold'); return r; }
      }
      return null;
    });

    /* hangi kasabada … var, nerede …, en yakın … */
    const townsText = (ids, L) => lim(ids.map(x => b(tn(x, L))), 6, L);
    rule('towns', (q, L) => {
      if (q.E.some(e => e.kind === 'town')) return null;
      const B = q.E.find(e => e.kind === 'building');
      const wantTown = q.C.some(c => c.cls === 'town') || q.tag('where') || q.tag('near') || q.tag('which') || (q.tag('there') && q.tag('yes'));
      if (!B || !wantTown || q.E.length > 1 || q.attrs.length || q.adj) return null;
      if (q.resid.length > 1) return null;
      const T = (tr, en) => tt(L, tr, en);
      const same = { saloon: ['saloon', 'cantina'], cantina: ['cantina'] }[B.key] || [B.key];
      const ids = [...new Set(same.flatMap(inTown))];
      if (!ids.length) return null;
      const dists = ids.map(x => ({ x, r: route('harlow', x) })).filter(y => y.r).sort((p, z) => p.r.mi - z.r.mi);
      const text = (ids.length >= 13 ? T(`${nm(B, L)} bütün kasabalarda var.`, `Every town has a ${nm(B, L)}.`) : T(`${nm(B, L)} olan kasabalar: ${list(ids.map(x => tn(x, L)), L)}.`, `Towns with a ${nm(B, L)}: ${list(ids.map(x => tn(x, L)), L)}.`))
        + (dists.length && !ids.includes('harlow') ? ' ' + T(`Harlow’a en yakını ${b(tn(dists[0].x, L))}, ${num(Math.round(dists[0].r.mi), L)} mil.`, `The closest to Harlow is ${b(tn(dists[0].x, L))}, ${num(Math.round(dists[0].r.mi), L)} miles.`) : '');
      return ans('towns', text, B.page, { type: 'towns', ids, b: B.key });
    });

    /* nereye / kime satılır */
    rule('sellwhere', (q, L) => {
      const to = q.toks.some(t => /^(nereye|kime|neresine)$/.test(t.f));
      if (!(q.tag('sell') || (q.tag('sold') && to)) || (q.tag('sold') && !to) || !(q.tag('where') || q.tag('who') || q.tag('howmuch') || q.tag('which')) && !(q.E.length === 1 && q.resid.length === 0)) return null;
      const T = (tr, en) => tt(L, tr, en);
      let E = q.E.find(e => e.kind === 'item');
      const an = q.E.find(e => e.kind === 'animal' && e.obj.pelt);
      if (!E && an) E = ENT.get('item:' + an.obj.pelt[0]);
      if (!E && q.E.some(e => e.kind === 'horse' || e.kind === 'weapon')) return null;
      if (!E) return null;
      const st = sellTo(E.key);
      if (!st.length) return ans('fact', T(`${nm(E, L)} satılmaz.`, `${nm(E, L)} cannot be sold.`), E.page, null);
      const name = (x) => (x.places[0] ? x.places[0].n[L] : x.nomad ? x.nomad.n[L] : shops[x.s].n[L]);
      const top = st[0], town = st.find(x => x.towns.length);
      const text = T(`En iyi fiyatı ${b(name(top))} verir: ${b(money(top.v, L))}.`, `${b(name(top))} pays the most: ${b(money(top.v, L))}.`)
        + (town && town !== top ? ' ' + T(`Kasabada ${b(name(town))}: ${money(town.v, L)} (${lim(town.towns.map(x => tn(x, L)), 4, L)}).`, `In town, the ${b(name(town))}: ${money(town.v, L)} (${lim(town.towns.map(x => tn(x, L)), 4, L)}).`) : town ? ' ' + T('Kasabalar: ', 'Towns: ') + lim(town.towns.map(x => tn(x, L)), 6, L) + '.' : '');
      return ans('sellwhere', text, E.page, { type: 'sum', item: E.page, n: 1, rows: st.slice(0, 5).map(x => ({ k: name(x), v: x.v, t: money(x.v, L) })), towns: town ? town.towns : [] });
    });

    /* tarif ve kullanım */
    const recOut = (id) => G.recipes.find(r => (r.out && r.out[id]) || (r.outAmmo && r.outAmmo[id]));
    const needRows = (need, L) => Object.entries(need).map(([id, n]) => ({ page: 'item-' + id, id: 'item:' + id, n: items[id] ? items[id].n[L] : id, v: n }));
    rule('recipe', (q, L) => {
      const T = (tr, en) => tt(L, tr, en);
      const E = q.E.find(e => e.kind === 'item' || e.kind === 'ammo');
      if (!E) return null;
      const needQ = q.tag('need') || (q.tag('make') && q.tag('how')) || (q.tag('make') && !q.tag('what') && !q.attrs.length);
      const useQ = q.tag('what') && (q.tag('make') || q.tag('use')) && !q.tag('need') && !q.attrs.includes('effect');
      const r = recOut(E.key), R = (G.tailor || []).find(x => x.id === E.key);
      if (useQ) {
        const uses = [...G.recipes.filter(x => x.need[E.key]).map(x => ({ n: x.n[L], page: x.out && Object.keys(x.out)[0] ? 'item-' + Object.keys(x.out)[0] : 'weapons', need: x.need })), ...(G.tailor || []).filter(x => x.need[E.key] && !legendaryCoat(x.id)).map(x => ({ n: items[x.id].n[L], page: 'item-' + x.id, need: x.need, fee: x.fee })), ...[...(G.satchel || []), ...(G.saddle || [])].filter(x => x.need && x.need[E.key]).map(x => ({ n: x.n[L], page: 'crafting', need: x.need, fee: x.fee || x.p }))];
        if (uses.length) return ans('uses', T(`${nm(E, L)} ile yapılanlar: `, `${nm(E, L)} is used to make: `) + list(uses.map(u => u.n), L) + '.', E.page, { type: 'uses', item: E.page, rows: uses.map(u => ({ page: u.page, n: u.n, need: needRows(u.need, L) })) });
        return null;
      }
      if (!needQ || !(r || R)) return null;
      const need = needRows(r ? r.need : R.need, L);
      const outN = r && r.outAmmo ? Object.values(r.outAmmo)[0] : r && r.out ? r.out[E.key] : 1;
      const text = `${nm(E, L)}${outN > 1 ? ' × ' + outN : ''}: ` + list(need.map(n => (n.v > 1 ? n.v + ' ' : '') + n.n), L) + (R ? ' + ' + money(R.fee, L) : '') + '. ' + (r ? T('Kamp ateşinde ya da evinin ocağında yapılır.', 'Make it at a campfire or at your home stove.') : T('Terzi diker.', 'A tailor sews it.'));
      return ans('recipe', text, E.page, { type: 'recipe', out: E.page, n: outN, need, fee: R ? R.fee : 0 });
    });

    /* kaç tane … var */
    rule('count', (q, L) => {
      if (!q.tag('howmany') || !q.C.length || q.E.length || q.adj || q.dollars || q.count != null) return null;
      const c = q.C[0].cls, C = CLS[c], kac = q.toks.findIndex(t => t.f === 'kac' || t.f === 'many');
      if (!C || kac < 0 || q.C[0].i < kac || q.C[0].i - kac > 3 || q.C[0].mine || q.resid.length > 1) return null;
      const T = (tr, en) => tt(L, tr, en);
      const l = C.list();
      if (c === 'job' || c === 'house') { /* sayısı anlamlı */ }
      const spoil = c === 'place' || c === 'legend';
      const extra = c === 'horse' ? T(' Altısı ahırlarda satılır; yedincisi başlangıç atın Yaşlı Kısrak.', ' Six are sold at stables; the seventh is your starting Old Mare.') : spoil ? '' : ' ' + (l.length <= 14 ? list(l.map(e => e.n[L]), L) + '.' : '');
      return ans('count', b(num(l.length, L)) + ' ' + T(low(C.n[0], L), low(C.n[1], L) + (l.length === 1 ? '' : 's')).replace(/fishs$/, 'fish').replace(/ys$/, 'ies').replace(/clothings$/, 'garments').replace(/medicines$/, 'medicines').replace(/ammos$/, 'ammo types').replace(/businesss$/, 'businesses') + '.' + extra, C.page, spoil ? null : { type: 'list', cls: c, rows: l.map(e => ({ page: e.page, id: e.id, n: e.n[L] })) });
    });

    /* sıralama: en …, "hızlı at", "hangi at daha hızlı" */
    rule('rank', (q, L) => {
      // "silah menzili", "hangi silah kaç mermi alıyor": sıfat yok ama tür ve ölçülebilir bir özellik var
      if (!q.adj && q.C.length && !q.E.length && !q.resid.length && !q.dollars && !q.tag('how') && !q.tag('why')) {
        const c = q.C.find(x => CLS[x.cls] && !x.mine), k = c && q.attrs.find(a => a !== 'price' && a !== 'value' && CLS[c.cls].m[a]);
        if (k) { q.adj = { key: k, dir: 1, i: c.i + c.len, len: 0 }; q.sup = true; }
      }
      if (!q.adj || (!q.C.length && !/^(value|health)$/.test(q.adj.key)) || q.E.some(e => e.kind !== 'town' && e.kind !== 'service')) return null;
      const c0 = q.C.filter(c => CLS[c.cls]);
      if (!c0.length && q.sup && q.adj.key === 'value' && !q.E.length && q.resid.length < 2) c0.push({ cls: 'loot', i: q.adj.i + q.adj.len, len: 0 });
      if (!c0.length && q.sup && q.adj.key === 'health' && !q.E.length && !q.resid.length) c0.push({ cls: 'med', i: q.adj.i + q.adj.len, len: 0 });
      if (!c0.length) return null;
      let hit = c0.find(c => !c.mine);
      if (!hit) return null;
      if (c0.some(c => c.cls === 'pistol' || c.cls === 'long')) hit = c0.find(c => c.cls === 'pistol' || c.cls === 'long');
      if (c0.some(c => c.cls === 'biz') && hit.cls === 'job') hit = c0.find(c => c.cls === 'biz');
      const adjT = q.adj, near = Math.abs(hit.i - (adjT.i + adjT.len)) <= 1 || Math.abs(adjT.i - (hit.i + 1)) <= 1;
      if (!(q.sup || q.tag('which') || (near && q.resid.length === 0) || q.tag('list'))) return null;
      if (q.tag('why')) return null;
      const T = (tr, en) => tt(L, tr, en);
      let c = hit.cls, C = CLS[c], key = adjT.key, dir = adjT.dir;
      const alt = { value: ['price', 'income'], price: ['value'], health: ['hp', 'health'], hp: ['health'], power: ['danger', 'hp'], danger: ['power'], speed: c === 'horse' ? [] : ['rate'], rate: ['speed'], income: ['price', 'value'], hunger: ['price'], size: ['hp', 'price'], stamina: ['hp'], best: [] };
      if (key === 'income' && (c === 'animal' || c === 'pelt' || c === 'fish')) key = 'value';
      let m = C.m[key];
      if (!m && key !== 'best') for (const a of alt[key] || []) if (C.m[a]) { key = a; m = C.m[a]; break; }
      if (!m && (key !== 'best' || !Object.keys(C.m).length)) return null;
      let l = C.list();
      if (key === 'price' && dir < 0) l = l.filter(e => (C === CLS.biz || c === 'biz' ? bz(e).p : e.obj.p) > 0);
      if (key === 'price' && c === 'weapon' && dir < 0) l = l.filter(e => e.kind === 'weapon');
      const usd = q.dollars;
      if (usd) l = l.filter(e => (c === 'biz' ? bz(e).p : e.obj.p) <= usd);
      const sc = m ? m.get : C.best;
      l = l.slice().sort((a, z) => dir * (sc(z) - sc(a)) || a.n[L].localeCompare(z.n[L]));
      if (m) l = l.filter(e => m.get(e) !== 0 || key === 'danger');
      if (!l.length) return null;
      const mm = m || ({ horse: C.m.speed, weapon: C.m.power, pistol: C.m.power, long: C.m.power, animal: C.m.value, predator: C.m.danger, town: C.m.size, biz: C.m.income, job: C.m.income, food: C.m.hunger, drink: C.m.thirst, med: C.m.health, coat: C.m.warm })[c] || C.m.price || C.m.value;
      const top = l[0], r2 = l.slice(1, 3);
      const phrase = q.toks.slice(adjT.i, adjT.i + adjT.len).map(t => t.raw).join(' ');
      const show = (e) => mm ? mm.fmt(mm.get(e), L, e) : '';
      const lab = mm ? low(mm.n[L === 'tr' ? 0 : 1], L) : '';
      let text = `${nm(top, L)}${mm ? ` — ${lab} ${show(top)}` : ''}.` + (r2.length && mm ? ' ' + T('Sonra ', 'Then ') + list(r2.map(e => `${e.n[L]} (${show(e)})`), L) + '.' : '');
      // bir ölçüyle anlatılamayanlar
      if (c === 'horse' && key === 'best') text = T(`${nm(top, L)}: hız ${Math.round(top.obj.spd * 100)}, dayanıklılık ${top.obj.sta}, ${money(top.obj.p, L)}. Yük ve uzun yol için Shire (dayanıklılık ${G.horses.shire.sta}, ${money(G.horses.shire.p, L)}).`, `${nm(top, L)}: speed ${Math.round(top.obj.spd * 100)}, stamina ${top.obj.sta}, ${money(top.obj.p, L)}. For loads and long roads, the Shire (stamina ${G.horses.shire.sta}, ${money(G.horses.shire.p, L)}).`);
      else if (/^(weapon|long|pistol)$/.test(c) && (key === 'power' || key === 'best')) {
        const single = l.filter(e => wo(e).clip && !wo(e).pellets).sort((a, z) => wo(z).dmg - wo(a).dmg)[0], sh = l.find(e => wo(e).pellets), dyn = l.find(e => e.weapon);
        const auto = l.filter(e => wo(e).clip > 2).sort((a, z) => DPS(wo(z)) - DPS(wo(a)))[0];
        if (c === 'pistol') text = T(`${nm(top, L)}: hasar ${wo(top).dmg}, menzil ${wo(top).range}, ${money(top.obj.p, L)}.`, `${nm(top, L)}: damage ${wo(top).dmg}, range ${wo(top).range}, ${money(top.obj.p, L)}.`);
        else if (key === 'power') text = (dyn ? T(`En yüksek hasar ${nm(dyn, L)} (${TOT(wo(dyn))}). `, `${nm(dyn, L)} does the most damage (${TOT(wo(dyn))}). `) : '') + T(`Tek mermide ${nm(single, L)} (${wo(single).dmg})`, `Per bullet it is the ${nm(single, L)} (${wo(single).dmg})`) + (sh ? T(`; yakın mesafede ${nm(sh, L)}, saçmaların hepsi isabet ederse ${TOT(wo(sh))}.`, `; up close the ${nm(sh, L)} does ${TOT(wo(sh))} if every pellet hits.`) : '.');
        else text = T(`Çoğu iş için ${nm(auto, L)}: ${wo(auto).clip} atım, menzil ${wo(auto).range}, ${money(auto.obj.p, L)}. Uzak ve iri av için ${nm(single, L)}`, `For most jobs the ${nm(auto, L)}: ${wo(auto).clip} shots, range ${wo(auto).range}, ${money(auto.obj.p, L)}. For big game at a distance the ${nm(single, L)}`) + (sh ? T(`, yakında ${nm(sh, L)}.`, `, up close the ${nm(sh, L)}.`) : '.');
        if (key === 'best' && c !== 'pistol') l = [auto, single, sh].filter(Boolean).concat(l.filter(e => e !== auto && e !== single && e !== sh));
      } else if (c === 'town') text = T(`${nm(top, L)}: ${top.obj.b.length} çeşit bina var.`, `${nm(top, L)}, with ${top.obj.b.length} kinds of buildings.`) + (r2.length ? ' ' + T('Sonra ', 'Then ') + list(r2.map(e => e.n[L]), L) + '.' : '');
      else if (c === 'biz' && (key === 'income' || key === 'best')) { const z = l.filter(e => bz(e).inc).sort((a, y) => bz(a).p / bz(a).inc - bz(y).p / bz(y).inc)[0]; text = T(`${nm(top, L)}: günde yaklaşık ${money(bz(top).inc, L)}, fiyatı ${money(bz(top).p, L)}. Parasını en çabuk çıkaran ${nm(z, L)} (${Math.ceil(bz(z).p / bz(z).inc)} gün).`, `${nm(top, L)}: about ${money(bz(top).inc, L)} a day for ${money(bz(top).p, L)}. The ${nm(z, L)} pays for itself fastest (${Math.ceil(bz(z).p / bz(z).inc)} days).`); } else if (c === 'pelt' || c === 'fish') text += ' ' + T('Efsanevi olanlar sayılmadı.', 'Legendary ones not included.');
      return ans('rank', text, (/^(weapon|long)$/.test(c) && key === 'best' ? l[0] : top).page, { type: 'rank', cls: c, key, dir, label: mm ? mm.n[L === 'tr' ? 0 : 1] : '', rows: mm ? rowsOf(l, mm, L) : l.map(e => ({ page: e.page, id: e.id, n: e.n[L] })), phrase }, { cls: c, adj: { key: adjT.key, dir: adjT.dir } });
    });

    /* biyom + hayvan: "çölde hangi hayvanlar var" */
    rule('biome', (q, L) => {
      if (!q.O.length || !q.C.some(c => c.cls === 'animal' || c.cls === 'predator') || q.E.length) return null;
      const pred = q.C.some(c => c.cls === 'predator'), k = q.O[0].e.key, T = (tr, en) => tt(L, tr, en);
      const l = CLS[pred ? 'predator' : 'animal'].list().filter(e => (e.obj.b || []).includes(k) || (k === 'GRASS' && (e.obj.b || []).includes('DRY')));
      if (!l.length) return null;
      return ans('list', `${b(BION[k][L === 'tr' ? 0 : 1])}: ${list(l.map(e => low(e.n[L], L)), L)}.`, 'hunting', { type: 'list', cls: 'animal', biome: k, rows: l.map(e => ({ page: e.page, id: e.id, n: e.n[L] })) });
    });

    /* etki: "uykumu ne açar", "which food gives stamina" */
    rule('effect', (q, L) => {
      if (!q.D.length || q.E.length) return null;
      const T = (tr, en) => tt(L, tr, en);
      const foodish = q.C.find(c => ['food', 'drink', 'med', 'coat', 'herb'].includes(c.cls));
      const ask = (q.tag('what') || q.tag('which') || q.tag('howq')) && (q.tag('give') || q.tag('cure'));
      if (!ask && !(foodish && (q.tag('give') || q.tag('cure') || q.tag('which')))) return null;
      if (q.C.some(c => !['food', 'drink', 'med', 'coat', 'herb'].includes(c.cls))) return null;
      let k = q.D[0].e.key;
      if (k === 'warmth' && q.tag('cure')) k = 'warmth';
      const l = itemsOf((it, id) => (k === 'warmth' || k === 'cool' ? (it.e && it.e[k === 'cool' ? 'cool' : 'warmth'] > 0) || (k === 'warmth' ? it.warm > 0 : it.warm < 0) : it.e && it.e[k] > 0 || (it.e && it.e[k] === true)) && !legendary.has(id) && !/^fe_/.test(id) && !legendaryCoat(id));
      if (!l.length) return null;
      const val = (e) => { const v = (e.obj.e && e.obj.e[k]) || Math.abs(e.obj.warm || 0); return v === true ? 1 : v; };
      const flag = ['cure', 'poison', 'sober'].includes(k);
      l.sort((a, z) => val(z) - val(a) || a.obj.p - z.obj.p);
      const text = (flag ? T('Bunlar geçirir: ', 'These cure it: ') : T('En etkilisi ', 'The strongest is ')) + (flag ? list(l.slice(0, 5).map(e => nm(e, L)), L) : `${nm(l[0], L)} (+${num(val(l[0]), L)})` + (l[1] ? T('; sonra ', '; then ') + list(l.slice(1, 4).map(e => `${e.n[L]} (+${num(val(e), L)})`), L) : '')) + '.';
      return ans('effect', text, W.effects[k].page, { type: 'rank', cls: 'item', key: k, label: '', rows: l.slice(0, 12).map(e => ({ page: e.page, id: e.id, n: e.n[L], v: flag ? 0 : val(e), t: flag ? money(e.obj.p, L) : '+' + num(val(e), L) })) }, { pages: [W.effects[k].page, l[0].page] });
    });

    /* tuş soruları */
    const KN = { KeyW: 'W', Space: 'Space', ShiftLeft: 'Shift', ControlLeft: 'Ctrl', AltLeft: 'Alt', Tab: 'Tab', Escape: 'Esc', Enter: 'Enter', Mouse0: 'LMB', Mouse1: 'MMB', Mouse2: 'RMB' };
    const kbName = (c, L) => (/^Key/.test(c) ? c.slice(3) : /^Digit/.test(c) ? c.slice(5) : c === 'Space' ? tt(L, 'Boşluk', 'Space') : c === 'Mouse0' ? tt(L, 'Sol tık', 'Left click') : c === 'Mouse2' ? tt(L, 'Sağ tık', 'Right click') : KN[c] || c.replace(/Left$|Right$/, ''));
    const PADN = { a: 'A / ✕', b: 'B / ○', x: 'X / □', y: 'Y / △' };
    rule('key', (q, L) => {
      if (!q.tag('key')) return null;
      const T = (tr, en) => tt(L, tr, en);
      const h = q.K.slice().sort((a, z) => z.len - a.len || a.depth - z.depth)[0];
      if (!h) return null;
      const K = G.keys.find(k => k.id === h.e.key);
      if (!K || !(K.kb || []).length) return null;
      const kb = [...new Set(K.kb.map(c => kbName(c, L)))];
      return ans('key', `${b(K.n[L])}: [[${kb.join(']] ' + T('ya da', 'or') + ' [[')}]]${K.pad ? T(', kolda ', ', on a controller ') + `[[${PADN[String(K.pad).toLowerCase()] || String(K.pad).toUpperCase()}]]` : ''}.`, 'controls', { type: 'key', id: K.id }, { pages: ['controls'] });
    });

    /* nerede bulunur / satılır */
    rule('where', (q, L) => {
      if (!(q.tag('where') || q.tag('find') || q.tag('sold') || q.tag('buy')) || q.adj) return null;
      const T = (tr, en) => tt(L, tr, en);
      const E = q.E[0];
      if (!E) {
        const c = q.C.find(x => /^(weapon|pistol|long|ammo|horse|med|food|coat|hat|house)$/.test(x.cls) && (!x.mine || q.tag('not')));   // "tabancam yok, nereden bulurum"
        if (!c || q.resid.length || !(q.tag('where') || q.tag('sold'))) return null;
        const bs = { weapon: ['gunsmith'], pistol: ['gunsmith'], long: ['gunsmith'], ammo: ['gunsmith', 'general'], horse: ['stable'], med: ['doctor', 'pharmacy'], food: ['general', 'bakery', 'saloon'], coat: ['tailor'], hat: ['tailor'], house: ['land'] }[c.cls];
        const C = CLS[c.cls], ids = [...new Set(bs.flatMap(inTown))], l = C.list().filter(e => e.obj.p > 0).sort((a, z) => a.obj.p - z.obj.p);
        const text = `${list(bs.map(x => b(G.buildings[x].n[L])), L)}: ${townsText(ids, L)}.` + (l[0] && C.m.price ? ' ' + T(`En ucuzu ${l[0].n[L]}, ${money(l[0].obj.p, L)}.`, `The cheapest is the ${l[0].n[L]}, ${money(l[0].obj.p, L)}.`) : '');
        return ans('where', text, c.cls === 'med' ? 'medicine' : c.cls === 'food' ? 'hunger' : C.page, { type: 'rank', cls: c.cls, key: 'price', dir: -1, label: T('Fiyat', 'Price'), rows: rowsOf(l, CLS[c.cls].m.price, L), towns: ids });
      }
      if (q.E.length > 1 && !q.E.every(e => e.kind === E.kind)) return null;
      const A = byId.get(E.page);
      if (E.kind === 'animal' && !q.tag('buy')) {
        if (q.tag('howq') || !q.tag('where')) return null;
        if (q.resid.length > 1) return null;
        const bs = (E.obj.b || []).map(x => BION[x][L === 'tr' ? 0 : 1]);
        return ans('where', `${nm(E, L)}: ${E.obj.owned ? T('çiftliklerde, sahipli', 'on farms, and it is owned') : low(list(bs, L), L)}.` + (E.obj.night ? ' ' + T('Geceleri daha çok görülür.', 'More common at night.') : ''), E.page, { type: 'habitat', animal: E.key, b: E.obj.b || [] });
      }
      if (E.kind === 'place') return ans('where', `${nm(E, L)}: ${plain(A.a[L]).split('. ')[0]}.`.replace('..', '.'), E.page, { type: 'mapmark', page: E.page });
      if (!['item', 'weapon', 'horse', 'ammo'].includes(E.kind)) return null;
      if (q.E.length > 1) return null;
      const ws = whereSold(E), towns = [...new Set(ws.flatMap(w => w.towns))];
      const facts = A && A.facts ? A.facts[L] : [];
      const how = facts.find(([k]) => k === T('Nasıl bulunur', 'How to get it'));
      if (!ws.length && !how) return null;
      const bits = [];
      if (ws.length) bits.push(T('Satan: ', 'Sold by: ') + b(list(ws.slice(0, 4).map(w => w.n[L]), L)) + (E.obj.p ? ` (${money(E.obj.p, L)})` : '') + '.');
      else bits.push(T('Dükkânlarda satılmaz.', 'No shop sells it.'));
      if (how) bits.push(cap(how[1].replace(/\|\|/g, x => x), L) + '.');
      if (towns.length && towns.length < 13) bits.push(T('Kasabalar: ', 'Towns: ') + lim(towns.map(x => tn(x, L)), 6, L) + '.');
      return ans('where', `${nm(E, L)} — ` + bits.join(' '), E.page, { type: 'towns', ids: towns, item: E.page });
    });

    /* özellik soruları: "X'in hızı", "olta ve yem kaç para", "kinin ne işe yarar ve kaç para" */
    rule('fact', (q, L) => {
      if (!q.E.length) return null;
      let at = q.attrs.slice();
      if (q.adj && q.adj.key !== 'best' && !at.includes(q.adj.key) && !(at.length && !q.tag('howmuch'))) at = [q.adj.key];
      if (q.tag('howmuch') && !at.length) at = ['price'];
      if (q.adj && !at.length) at = [q.adj.key === 'best' ? 'effect' : q.adj.key];
      if (!at.length) return null;
      const es = uniqE(q.E).filter(e => e.kind !== 'ach').slice(0, 4);
      if (q.resid.length > 1 && at.every(a => a !== 'price')) return null;
      const T = (tr, en) => tt(L, tr, en);
      const out = es.map(E => ({ E, r: at.map(a => fact(E, a, L)).filter(Boolean) })).filter(x => x.r.length);
      if (!out.length) return null;
      const text = out.map(({ E, r }) => {
        if (r.length === 1 && at.length === 1 && at[0] === 'effect') return `${nm(E, L)}: ${r[0].v}`;
        return `${nm(E, L)}: ` + r.map(x => (/^(Fiyatı|Price|Ne işe yarar|What it does)$/.test(x.k) ? '' : low(x.k, L) + ' ') + b(x.v.replace(/\.$/, '')) + (x.s ? ` (${low(x.s, L)})` : '')).join(', ') + '.';
      }).join(' ').replace(/\*\*\*\*/g, '');
      const E = out[0].E;
      return ans('fact', text, E.page, { type: 'fact', items: out.map(x => ({ page: x.E.page, id: x.E.id, n: x.E.n[L], rows: x.r.map(r => ({ k: r.k, v: r.v })) })) }, { pages: out.map(x => x.E.page), attrs: at });
    });

    /* oyunda var mı */
    rule('exists', (q, L) => {
      if (!(q.tag('yes') && q.tag('there')) || q.resid.length || q.E.some(e => e.kind === 'town')) return null;
      const E = q.E[0], T = (tr, en) => tt(L, tr, en);
      if (E && E.kind === 'item') return null;
      const C = !E && q.C[0] && CLS[q.C[0].cls];
      if (!E && !C) return null;
      if (E) { const A = byId.get(E.page); return ans('yesno', T('Evet. ', 'Yes. ') + (A && A.entity ? plain(A.a[L]) : `${nm(E, L)}: ${(DEFATTR[E.kind] || []).map(a => fact(E, a, L)).filter(Boolean).map(r => `${low(r.k, L)} ${r.v}`).join(', ')}.`), E.page, A && A.entity ? { type: 'entity', page: E.page } : null, { yes: true }); }
      const l = C.list();
      return ans('yesno', T('Evet: ', 'Yes: ') + lim(l.slice(0, 12).map(e => e.n[L]), 8, L) + '.', C.page, q.C[0].cls === 'place' || q.C[0].cls === 'legend' ? null : { type: 'list', cls: q.C[0].cls, rows: l.map(e => ({ page: e.page, id: e.id, n: e.n[L] })) }, { yes: true });
    });

    /* listeler: "at çeşitleri", "hangi silahlar var" */
    rule('list', (q, L) => {
      const h = q.C.find(c => CLS[c.cls] && !c.mine);
      if (!h || q.E.length || q.resid.length || !(q.tag('list') || (q.tag('which') && q.tag('there')))) return null;
      const C = CLS[h.cls], l = C.list(), m = C.m.price || C.m.value || C.m.size;
      if (h.cls === 'legend' || h.cls === 'place') return null;
      const s = m ? l.slice().sort((a, z) => m.get(a) - m.get(z)) : l;
      return ans('list', lim(s.map(e => e.n[L] + (m && h.cls !== 'town' && m.get(e) > 0 ? ` (${m.fmt(m.get(e), L, e)})` : '')), 10, L) + '.', C.page, { type: m ? 'rank' : 'list', cls: h.cls, label: m ? m.n[L === 'tr' ? 0 : 1] : '', dir: -1, rows: m ? rowsOf(s, m, L) : s.map(e => ({ page: e.page, id: e.id, n: e.n[L] })) }, { cls: h.cls });
    });

    /* türün fiyat aralığı: "at kaç para", "silah fiyatları" */
    rule('clsprice', (q, L) => {
      const h = q.C.find(c => CLS[c.cls] && CLS[c.cls].m.price);
      if (!h || q.E.length || q.resid.length || q.adj || !(q.attrs.includes('price') || q.tag('howmuch'))) return null;
      const T = (tr, en) => tt(L, tr, en);
      const build = h.cls === 'house' && q.tag('make'), C = CLS[h.cls], P0 = (e) => (h.cls === 'biz' ? bz(e).p : e.obj.p);
      let l = C.list().filter(e => P0(e) > 0);
      if (build) l = l.filter(e => /^hs_/.test(e.key));
      l.sort((a, z) => P0(a) - P0(z));
      if (l.length < 2) return null;
      const a = l[0], z = l[l.length - 1];
      return ans('list', `${b(moneyRange(P0(a), P0(z), L))}: ` + T(`en ucuzu ${a.n[L]} (${money(P0(a), L)}), en pahalısı ${z.n[L]} (${money(P0(z), L)}).`, `from the ${a.n[L]} (${money(P0(a), L)}) to the ${z.n[L]} (${money(P0(z), L)}).`), build ? 'homestead' : C.page, { type: 'rank', cls: h.cls, key: 'price', dir: -1, label: T('Fiyat', 'Price'), rows: l.map(e => ({ page: e.page, id: e.id, n: e.n[L], v: P0(e), t: money(P0(e), L) })) }, { cls: h.cls, pages: build ? ['homestead', 'build', 'property'] : [C.page] });
    });

    /* yalnız varlığın kendisi: "bizon postu", "Longhorn'da neler var" */
    rule('entity', (q, L) => {
      const es = uniqE(q.E.filter(e => byId.has(e.page) && byId.get(e.page).entity));
      const E = es[0];
      if (E && E.kind === 'ach' && !/ba[sş]ar[iı]m|achievement|trophy|kupa/i.test(q.toks.map(t => t.raw).join(' ')) && (q.tags.size || q.toks.length > lex(E.n[L]).length)) return null;   // "kamp ateşinde ne pişer" başarım sorusu değil
      if (!E || q.resid.length > 0 || (E.kind === 'animal' && q.tag('howq') && q.tag('kill'))) return null;
      if (q.E.some(e => e !== E && e.kind !== E.kind)) return null;
      const A = byId.get(E.page);
      const rs = (DEFATTR[E.kind] || []).filter(a => a !== 'effect').map(a => fact(E, a, L)).filter(Boolean);
      return ans('entity', plain(A.a[L]).replace(/\s+/g, ' '), E.page, { type: 'entity', page: E.page, rows: rs.map(r => ({ k: r.k, v: r.v })) });
    });

    /* ================= 7. Çözümleme ================= */
    function understand(q0, L, ctx) {
      let toks = numbers(normalize(lex(q0), L), L);
      const fixes = [];
      toks = toks.map(t => { if (absentTok(L, t)) return t; const c = correct(L, t); if (c) { fixes.push([t.raw, c.f]); return c; } return t; });
      const trq = L === 'tr' && SPECIAL.test(q0.replace(/İ/g, 'i').toLowerCase());
      const s = scan(toks, L, trq);
      const q = { L, toks, fixes, Eh: s.A.filter(h => h.e.type === 'ent'), O: s.O, D: s.D, K: s.K, F: s.F };
      q.C = s.A.filter(h => h.e.type === 'cls').map(h => { const t = toks[h.i]; return { cls: h.e.cls, i: h.i, len: h.len, mine: L === 'tr' ? h.len === 1 && MINE.test(t.f.slice(h.e.toks[0].f.length)) : !!(toks[h.i - 1] && /^(my|our)$/.test(toks[h.i - 1].f)) }; });
      q.Eh.forEach((h, n) => {
        const E = h.e.ent, w = E.kind === 'weapon' && E.obj.ammo, nx = q.C.find(c => c.cls === 'ammo' && c.i === h.i + h.len);
        if (w && nx && ENT.has('ammo:' + w)) { q.Eh[n] = Object.assign({}, h, { len: h.len + 1, e: Object.assign({}, h.e, { ent: ENT.get('ammo:' + w) }) }); q.C.splice(q.C.indexOf(nx), 1); }
      });
      q.E = q.Eh.map(h => h.e.ent);
      const tags = new Set(s.C.map(h => h.e.key));
      if (toks.some(t => t.f === 'nasil' || t.f === 'how')) tags.add('howq');
      q.tag = (k) => tags.has(k);
      q.tags = tags;
      q.attrs = [...new Set(s.B.filter(h => h.e.type === 'attr').map(h => h.e.key))];
      // "what do I need for a bandage" malzeme sorusudur, "what do I need a lantern for" ise işlev sorusu
      if (L === 'en' && toks.some((t, i) => t.f === 'need' && toks[i + 1] && /^(for|to)$/.test(toks[i + 1].f))) { tags.add('need'); q.attrs = q.attrs.filter(a => a !== 'effect'); }
      // sıfat ve üstünlük
      const adjs = s.B.filter(h => h.e.type === 'adj');
      const en = L === 'tr' ? toks.findIndex(t => t.f === 'en') : -1;
      let adj = null, sup = false;
      if (L === 'tr') {
        if (en >= 0) {
          adj = adjs.find(h => h.i > en && h.i - en <= 3) || null;
          sup = !!adj;
          if (!adj) { const a = s.B.find(h => h.e.type === 'attr' && h.i > en && h.i - en <= 3); if (a) { adj = { i: a.i, len: a.len, e: { key: a.e.key, dir: 1 } }; sup = true; } }
          if (!adj && toks[en + 1] && toks[en + 1].f === 'cok') { const kz = s.C.find(h => h.e.key === 'sell' || h.e.key === 'worth'); adj = { i: en + 1, len: 1, e: { key: kz ? 'value' : 'best', dir: 1 } }; sup = true; }
          if (!adj && toks[en + 1] && toks[en + 1].f === 'az' && s.B.length) { adj = { i: s.B[0].i, len: s.B[0].len, e: { key: s.B[0].e.key, dir: -1 } }; sup = true; }
        }
      } else {
        for (let i = 0; i < toks.length && !adj; i++) {
          const base = W.estEn[toks[i].f];
          if (base) { const bt = lex(base); for (const [k, d] of Object.entries(W.adj.en)) d.forEach((x, n) => { if (split(x).includes(base)) adj = { i, len: 1, e: { key: k, dir: n ? -1 : 1 } }; }); sup = /(est|best|worst)$/.test(toks[i].f); if (bt.length > 1 && toks[i + 1] && toks[i + 1].f === bt[1].f) adj.len = 2; }
          else if (/^(most|highest|top|maximum|least|lowest|minimum)$/.test(toks[i].f)) {
            const a = s.B.find(h => h.i > i && h.i - i <= 2);
            const low_ = /^(least|lowest|minimum)$/.test(toks[i].f);
            if (a) { adj = { i: a.i, len: a.len, e: { key: a.e.key, dir: (a.e.dir || 1) * (low_ ? -1 : 1) } }; sup = true; }
            else if (s.C.some(h => h.e.key === 'cure')) { adj = { i, len: 1, e: { key: 'health', dir: low_ ? -1 : 1 } }; sup = true; }
            else if (s.C.some(h => h.e.key === 'sell' || h.e.key === 'worth')) { adj = { i, len: 1, e: { key: 'value', dir: low_ ? -1 : 1 } }; sup = true; }
          }
        }
      }
      if (!adj && adjs.length) adj = adjs[0];
      q.adj = adj ? { key: adj.e.key, dir: adj.e.dir || 1, i: adj.i, len: adj.len } : null;
      // "en çok" + kazandıran gibi yönü ters çevrilenler
      if (L === 'tr' && q.adj && en >= 0 && toks[en + 1] && toks[en + 1].f === 'az') q.adj.dir *= -1;
      // "daha çok para eder": değere göre
      if (!q.adj && L === 'tr' && tags.has('more') && (tags.has('sell') || tags.has('worth'))) q.adj = { key: 'value', dir: 1, i: toks.findIndex(t => t.f === 'daha'), len: 1 };
      q.sup = sup;
      q.more = tags.has('more');
      // sayılar: para mı, adet mi
      toks.forEach((t, i) => {
        if (t.num == null) return;
        const nx = toks[i + 1], pv = toks[i - 1];
        const isUsd = (pv && (pv.dollar || (/^(dolar|dollar)/.test(pv.f) && !(toks[i - 2] && toks[i - 2].num != null)))) || (nx && (nx.dollar || /^(dolar|dollar)/.test(nx.f))) || (tags.has('afford') && !(nx && Object.keys(NUMW).length && s.A.some(h => h.i === i + 1 && h.e.type === 'ent')));
        if (isUsd) q.dollars = q.dollars || t.num; else if (q.count == null) { q.count = t.num; q.countAt = i; }
      });
      // sayı + ad çiftleri: "10 ayı 5 kurt postu"
      q.pairs = [];
      toks.forEach((t, i) => { if (t.num == null) return; const h = q.Eh.find(x => x.i === i + 1 || (x.i === i + 2 && toks[i + 1] && /^(tane|adet|x|kutu)$/.test(toks[i + 1].f))); if (h) q.pairs.push({ n: t.num, e: h.e.ent }); });
      // artakalan: hiçbir anlam dalına girmeyen içerik sözcükleri
      const cover = new Array(toks.length).fill(0);
      for (const g of [s.A, s.B, s.C, s.F, s.O]) for (const h of g) for (let j = 0; j < h.len; j++) cover[h.i + j] = 1;
      if (tags.has('key')) for (const h of s.K) for (let j = 0; j < h.len; j++) cover[h.i + j] = 1;
      if (tags.has('give') || tags.has('cure')) for (const h of s.D) for (let j = 0; j < h.len; j++) cover[h.i + j] = 1;
      q.cover = cover;
      q.resid = toks.filter((t, i) => !cover[i] && t.num == null && !t.dollar && !STOPW[L].has(t.f) && !QW[L].has(t.f) && !(L === 'tr' && /^(en|daha|dolar|para|tane|adet)/.test(t.f)));
      q.unknown = toks.filter((t, i) => !cover[i] && t.num == null && !t.dollar && !STOPW[L].has(t.f) && !QW[L].has(t.f) && !known(L, t.f));
      q.content = toks.filter(t => t.num == null && !t.dollar && !STOPW[L].has(t.f) && !QW[L].has(t.f));
      // önceki sorunun bağlamı
      if (ctx && toks.length <= 6 && !(toks.length >= 3 && [...recall(toks, L).values()].some(v => v.s > 0.8))) {
        const lead = toks[0] && /^(peki|ya|ve|and|what|how|ayni)$/.test(toks[0].f);
        const hasE = q.E.length, hasQ = q.attrs.length || q.adj || tags.has('where') || tags.has('sell') || tags.has('howmuch') || tags.has('need') || tags.has('travel');
        if (!hasE && !q.C.length && hasQ && q.resid.length === 0) {
          if (ctx.E && ctx.E.length) { q.E = ctx.E.map(id => ENT.get(id)).filter(Boolean); q.Eh = q.E.map(e => ({ i: -1, len: 0, depth: 0, e: { ent: e } })); q.follow = 1; } else if (ctx.cls && q.adj) { q.C = [{ cls: ctx.cls, i: q.adj.i + 1, len: 1 }]; q.sup = true; q.follow = 1; }
        } else if ((hasE || q.C.length) && !hasQ && (lead || /\?/.test(q0) && toks.length <= 2) && q.resid.length === 0) {
          if (ctx.adj && q.C.length && !hasE) { q.adj = Object.assign({ i: 0, len: 0 }, ctx.adj); q.sup = true; q.follow = 1; } else if (ctx.attrs && ctx.attrs.length) { q.attrs = ctx.attrs.slice(); q.follow = 1; } else if (ctx.tags) for (const k of ctx.tags) { tags.add(k); q.follow = 1; }
        }
      }
      return q;
    }
    function absentTok(L, t) { return (LEX[L].get(t.f) || []).some(e => e.type === 'absent'); }

    /* ================= 8. Konu seçimi ================= */
    function topics(q0, q, L, p) {
      const best = recall(q.toks, L);
      const old = search.search(q.toks.map(t => t.raw).join(' '), { lang: L, limit: 24 });
      const top = old.results.length ? old.results[0].score : 1;
      const all = new Map();
      for (const v of best.values()) all.set(v.id, { id: v.id, s: v.s + 0.12 * v.s2, sem: v.s, u: v.u, old: 0 });
      for (const r of old.results) {
        const x = (r.score / top) * (0.4 + 0.6 * r.cov);
        const c = all.get(r.id);
        if (c) { c.s += 0.22 * x; c.old = x; } else all.set(r.id, { id: r.id, s: 0.22 * x + (r.article.entity ? 0.05 : 0), sem: 0, old: x });
      }
      return { list: [...all.values()].sort((a, b_) => b_.s - a.s || a.id.localeCompare(b_.id)), old, say: best.say || null };
    }

    /* ================= 9. Soru → cevap ================= */
    const STRONG = new Set(['compare', 'needcount', 'budget', 'sum', 'shots', 'town', 'towns', 'recipe', 'count', 'rank', 'biome', 'key', 'sellwhere', 'travel']);
    function answer(q0, L, ctx, p, O) {   // O: cevabın yazılacağı dil
      const q = understand(q0, L, ctx);
      let S1 = null, by = null;
      for (const [name, fn] of ORDER) { S1 = fn(q, O || L); if (S1) { by = name; break; } }
      const T_ = topics(q0, q, L, p);
      const t0 = T_.list[0];
      const unk = q.content.length ? q.unknown.length / q.content.length : 0;
      let conf = S1 ? (STRONG.has(by) ? 1 : 0.8) - 0.12 * q.resid.length : 0;
      // çıplak varlık cevabı, artakalan sözcük varsa ya da bankada neredeyse aynı cümle varsa konuya yenilir
      if (S1 && !STRONG.has(by) && t0 && t0.sem > 0.86 && !(byId.get(t0.id) || {}).entity && by !== 'fact') conf = Math.min(conf, by === 'entity' ? 0.45 : 0.55);
      // doğrudan yanıt: soru, yanıt bankasındaki bir cümleyle neredeyse aynıysa
      const D_ = T_.say, top = t0 ? t0.sem : 0;
      const say = D_ && D_.s > 0.7 && D_.s >= top - (D_.u.id === (t0 && t0.id) ? 0.15 : 0.07) && !(q.tag('which') && !/hangi|kaç |which|what/i.test(D_.u.text)) && unk < 0.5 && !(S1 && D_.s < 0.9 && (byId.get(D_.u.id) || {}).story) && !(S1 && STRONG.has(by) && conf > 0.9 && D_.s < 0.95)
        && !(q.tag('how') && /^(Evet|Yes|Hayır|No)\b/.test(D_.u.say) && !/nasıl|how/i.test(D_.u.text)) ? D_.u : null;   // "nasıl" sorusuna "evet" denmez: konunun adımları gelir
      const res = { L, q, by, S1, conf, T: T_, t0, unk, say };
      return res;
    }

    function ask(q0, opt = {}) {
      const ui = opt.lang === 'en' ? 'en' : 'tr', ctx = opt.ctx || null;
      const text = String(q0 || '').trim();
      if (!text) return { lang: ui, q: '', fixed: null, parts: [], results: [], none: false, ctx };
      // birden çok soru
      const qs = text.split(/[?!;\n]+/).map(s => s.trim()).filter(s => lex(s).length >= 2);
      if (qs.length > 1 && qs.length <= 3) {
        const rs = []; let c = ctx;
        for (const s of qs) { const r = ask(s, { lang: opt.lang, out: opt.out, ctx: c }); c = r.ctx || c; if (!r.none) rs.push(r); }
        if (rs.length > 1) return { lang: rs[0].lang, q: text, fixed: null, parts: rs.flatMap(r => r.parts).slice(0, 4), results: rs.flatMap(r => r.results).filter((x, i, a) => a.findIndex(y => y.id === x.id) === i).slice(0, 10), none: false, ctx: c };
        if (rs.length === 1) return rs[0];
      }
      const det = search.detect(text, ui);
      let L = det.tr >= det.en ? 'tr' : 'en';
      // dili sözlük de doğrular
      const kn = (l) => { const t = normalize(lex(text), l).filter(x => x.num == null && !x.dollar); return t.length ? t.filter(x => known(l, x.f) || STOPW[l].has(x.f) || QW[l].has(x.f)).length / t.length : 0; };
      if (Math.abs(det.tr - det.en) < 0.45) { const a = kn('tr') + (ui === 'tr' ? 0.05 : 0), z = kn('en') + (ui === 'en' ? 0.05 : 0); if (Math.abs(a - z) > 0.2) L = a > z ? 'tr' : 'en'; }
      let R = answer(text, L, ctx, det, opt.out);
      const weak = (r) => r.conf < 0.5 && !(r.t0 && r.t0.sem > 0.55);
      if (weak(R)) { const O = answer(text, L === 'tr' ? 'en' : 'tr', ctx, det, opt.out); if (!weak(O) && O.unk < 0.5) { R = O; L = O.L; } }
      const { q, t0, unk } = R;
      const fixed = q.fixes.length ? q.toks.map(t => (t.num != null ? t.raw : t.f && t.was ? nice(L, t.f) : t.raw)).join(' ') : null;
      const results = R.T.list.filter(x => x.s > Math.max(0.2, (t0 ? t0.s : 0) * 0.45)).slice(0, 8).map(x => ({ id: x.id, score: x.s, article: byId.get(x.id) }));
      const O = opt.out || L;   // cevabın dili: sorunun dili ya da dil düğmesiyle seçilen
      const done = (parts, none, x) => ({ lang: O, q: text, fixed, parts, results, none: !!none, ctx: Object.assign({ E: q.E.map(e => e.id), attrs: q.attrs.length ? q.attrs : null, cls: q.C[0] ? q.C[0].cls : null, adj: q.adj ? { key: q.adj.key, dir: q.adj.dir } : null, tags: [...q.tags].filter(k => ['where', 'sell', 'sold', 'find', 'need', 'howmuch'].includes(k)) }, x || {}), dbg: { by: R.by, conf: R.conf, sem: t0 && t0.sem, id: t0 && t0.id, unk, resid: q.resid.map(t => t.f) } });
      if (R.say) {
        const say = O === L ? R.say.say : R.say.alt;
        const yn = /^(Evet|Yes)\b/.test(say) ? 1 : /^(Hayır|No)[,. ]/.test(say) ? -1 : 0;
        return done([ans('article', say, R.say.id, null, { yes: yn ? yn > 0 : undefined, direct: true })]);
      }
      // oyunda olmayan bir şey
      if (q.F.length && !(t0 && t0.sem > 0.9)) {
        const w = q.toks.slice(q.F[0].i, q.F[0].i + q.F[0].len).map(t => t.raw).join(' ');
        const base = q.F[0].e.text;
        return done([ans('none', tt(O, `Hayır, oyunda ${b(base)} yok.`, `No, there is no ${b(base)} in the game.`), null, null, { word: w })], true);
      }
      if (unk >= 0.5 && (q.tag('there') || (L === 'tr' && q.toks.some(t => t.f === 'var'))) && q.unknown.length === 1) { const w = q.unknown[0].raw; return done([ans('none', tt(O, `Rehberde ${b(w)} geçmiyor; büyük olasılıkla oyunda yok.`, `The guide never mentions ${b(w)}, so it is most likely not in the game.`), null, null, { word: w })], true); }
      if (unk >= 0.5 && !(t0 && t0.sem > 0.8)) return done([ans('none', tt(O, 'Bununla ilgili bir şey bulamadım.', 'I could not find anything about that.'), null, null)], true);
      if (R.S1 && R.conf >= 0.5) return done([Object.assign(R.S1, { by: R.by })]);
      if (t0 && (t0.sem >= 0.42 + unk * 0.5 || (t0.sem >= 0.3 && t0.old > 0.6) || (t0.old >= 0.62 && unk < 0.34 && (t0.sem > 0.3 || (byId.get(t0.id) || {}).entity)))) {
        const A = byId.get(t0.id), yn = t0.u && t0.u.yn && q.tag('yes') && t0.sem > 0.7 ? t0.u.yn : 0;
        const lead = Array.isArray(A.spoil) && A.spoil.includes('lead') ? '' : A.a[O];
        const pre = yn > 0 ? tt(O, 'Evet. ', 'Yes. ') : yn < 0 ? tt(O, 'Hayır. ', 'No. ') : '';
        return done([ans('article', pre + lead, t0.id, A.entity ? { type: 'entity', page: t0.id } : null, Object.assign({ yes: yn ? yn > 0 : undefined }, (f => (f ? (f.text ? { focus: f.text } : { hl: f.hl }) : {}))(O === L ? focus(A, q, L) : null)))]);
      }
      if (R.S1) return done([Object.assign(R.S1, { by: R.by })]);
      return done([ans('none', tt(O, 'Bununla ilgili bir şey bulamadım.', 'I could not find anything about that.'), null, null)], true);
    }
    /* konunun soruya en çok uyan cümlesi: özetin içindeyse yeri işaretlenir (hl), adım ya da ipucuysa özetten önce yazılır (focus) */
    const sentences = (t) => String(t).split(/(?<=[.!?:](?:\*\*)?)\s+(?=[A-ZÇĞİÖŞÜ\[*“])/).filter(x => x.length > 12);
    function focus(A, q, L) {
      const sp = Array.isArray(A.spoil) ? A.spoil : [];
      const pool = [...(sp.includes('steps') ? [] : (A.steps && A.steps[L]) || []), ...(sp.includes('tips') ? [] : (A.tips && A.tips[L]) || [])].filter(s => !/\|\|/.test(s));
      const qs = q.toks.filter(t => t.num == null && !t.dollar && !STOPW[L].has(t.f) && !QW[L].has(t.f));
      if (!qs.length) return null;
      const M = SEM[L], cs = [...conceptsOf(q.toks, L).keys()];
      const W_ = qs.reduce((n, t) => n + M.weight(t.f), 0) || 1;
      const cover = (s) => {
        const ws = lex(s); let n = 0;
        for (const t of qs) { const st = stems(L, t.f); let x = 0; for (const y of ws) for (const [k, d] of stems(L, y.f)) { const e = st.get(k); if (e != null && (k.length >= 4 || d + e <= 2)) x = Math.max(x, 1 - 0.06 * (d + e)); } n += M.weight(t.f) * x; }
        const have = cs.length ? conceptsOf(ws, L) : null;
        return n / W_ + (cs.length ? 0.25 * cs.filter(c => have.has(c)).length / cs.length : 0) - Math.min(0.12, ws.length * 0.002);
      };
      const lead = sp.includes('lead') ? [] : sentences(A.a[L]).map(s => [s, cover(s)]).sort((a, z) => z[1] - a[1]);
      let best = null, bs = Math.max(0.34, (lead[0] ? lead[0][1] : 0) + 0.1);
      for (const s of pool) { const c = cover(s); if (c > bs) { bs = c; best = s; } }
      if (best) return { text: best };
      return lead.length > 1 && lead[0][1] > 0.34 && lead[0][1] > lead[1][1] + 0.08 ? { hl: lead[0][0] } : null;
    }
    const niceMap = { tr: null, en: null };
    function nice(L, f) {
      if (!niceMap[L]) {
        const m = niceMap[L] = new Map();
        for (const l of LEX[L].values()) for (const e of l) for (const t of e.toks) if (!m.has(t.f)) m.set(t.f, t.raw);
        for (const A of articles) for (const s of [A.title[L], ...(A.q[L] || []), ...(P[A.id] ? split(P[A.id][L]) : []), A.a[L]]) for (const t of lex(s || '')) if (!m.has(t.f)) m.set(t.f, t.raw);
      }
      if (niceMap[L].has(f)) return niceMap[L].get(f);
      for (const [s] of [...stems(L, f)].sort((a, b_) => a[1] - b_[1])) if (niceMap[L].has(s)) return niceMap[L].get(s) + f.slice(s.length);
      return f;
    }

    return { ask, understand, recall, ents: ENT, classes: CLS, sellTo, whereSold, route, inTown, fact, dps: (id) => DPS(G.weapons[id]), hits: (hp, id, lvl) => HITS(hp, G.weapons[id], lvl), total: (id) => TOT(G.weapons[id]), money, num, stats: () => ({ entities: ENT.size, phrases: { tr: SEM.tr.U.length, en: SEM.en.U.length }, vocab: { tr: surface.tr.size, en: surface.en.size } }) };
  }
  return { create };
});
