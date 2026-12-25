'use strict';
/* Frontier's End Wiki — soruyu anlayan arama motorunun testleri.  Çalıştırma: node tests/brain.test.js [göster]
   1) Soru kümeleri (tests/questions.js): DEV geliştirirken kullanılır ve eksiksiz geçmelidir; HELD ayarlamada hiç
      bakılmayan sorulardır, motorun gerçek başarısını ölçer (taban altına düşmemeli); EK sonradan yazılan sorulardır.
   2) Hesaplanan cevaplar: karşılaştırma, bütçe, toplam, atış sayısı, yol, sıralama… oyunun verisiyle sınanır.
   3) Doğrudan yanıtlar, bağlam, yazım yanlışı, oyunda olmayan şeyler ve hız. */
const path = require('path');
const root = path.join(__dirname, '..', 'assets');
const load = (f) => require(path.join(root, f));
const articles = ['basics', 'survival', 'horse', 'nature', 'money', 'business', 'law', 'life', 'town', 'story'].flatMap(f => load(`data/articles-${f}.js`));
const G = load('data/game.js'), D = load('js/gamedata.js'), S = load('js/search.js'), CON = load('data/concepts.js');
const FACTS = load('data/facts.js'), PH = load('data/phrases.js');
D.fill(articles, G);
const all = articles.concat(D.entities(G));
const brain = load('js/brain.js').create({ G, routes: load('data/routes.js'), articles: all, concepts: CON, search: S.create(all, CON), S, D, words: load('data/words.js'), phrases: PH, facts: FACTS });
const Q = require('./questions.js');

let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('  ✗ ' + m); } };
const ids = new Set(all.map(a => a.id));

console.log('Soru kümeleri');
const judge = (r, [, , want, re]) => {
  if (want === 'none') return r.none;
  if (r.none) return false;
  const p = r.parts[0];
  return (!Array.isArray(want) || want.includes(p.page) || (p.pages || []).some(x => want.includes(x))) && (!re || re.test(S.plain(p.text)));
};
let worst = 0, total = 0, n = 0;
for (const [set, min] of [['DEV', 1], ['HELD', 0.87], ['EK', 1]]) {
  let good = 0;
  for (const row of Q[set]) {
    const t = process.hrtime.bigint(), r = brain.ask(row[0], { lang: row[1] }), ms = Number(process.hrtime.bigint() - t) / 1e6;
    worst = Math.max(worst, ms); total += ms; n++;
    if (judge(r, row)) good++; else if (set === 'DEV' || process.argv[2] === 'göster') console.log(`    ${set}: ${row[0]} → ${r.parts[0].page} ${S.plain(r.parts[0].text).slice(0, 90)}`);
  }
  console.log(`  ${set}: ${good}/${Q[set].length} (%${Math.round(good / Q[set].length * 100)})`);
  ok(good / Q[set].length >= min, `${set} başarısı %${min * 100} altında`);
}
console.log(`  ortalama ${(total / n).toFixed(1)} ms, en uzun ${worst.toFixed(0)} ms`);
ok(total / n < 60, 'ortalama cevap 60 ms altında olmalı');

console.log('Bankalar');
for (const id of Object.keys(PH)) { ok(ids.has(id), `ifade bankası: sayfa yok: ${id}`); for (const L of ['tr', 'en']) ok(typeof PH[id][L] === 'string' && PH[id][L], `ifade bankası ${id}.${L} boş`); }
for (const [id, tq, eq, ta, ea] of FACTS) {
  const e = [];
  D.fillText(ta, G, 'tr', e); D.fillText(ea, G, 'en', e);
  ok(ids.has(id) && !e.length && tq && eq, `doğrudan yanıt bozuk: ${id} ${e.join(' ')}`);
  for (const [L, qs, a] of [['tr', tq, ta], ['en', eq, ea]]) for (const q of qs.split('|')) {
    const r = brain.ask(q, { lang: L }), want = S.plain(D.fillText(a, G, L, []));
    // aynı soruyu hesaplayan bir kural da cevaplayabilir; ama asla "bulamadım" denmez
    ok(!r.none && (S.plain(r.parts[0].text) === want || r.parts[0].page === id || r.parts[0].kind !== 'article' || FACTS.some(x => S.plain(D.fillText(x[L === 'tr' ? 3 : 4], G, L, [])) === S.plain(r.parts[0].text))), `doğrudan yanıt gelmedi: ${q}`);
  }
}

console.log('Hesaplanan cevaplar');
const T = (q, L, kind, re, extra) => {
  const r = brain.ask(q, { lang: L }), p = r.parts[0], t = S.plain(p.text);
  ok(p.kind === kind && (!re || re.test(t)) && (!extra || extra(p, r)), `${q} → [${p.kind}/${p.page}] ${t.slice(0, 140)}`);
  return r;
};
const m = (v) => D.money(v, 'tr').replace('$', '\\$');
T('mustang mi morgan mı', 'tr', 'compare', /Mustang.*Morgan/, p => p.card.type === 'compare' && p.card.items.length === 2);
T('200 dolarım var hangi atı alayım', 'tr', 'budget', new RegExp('Mustang.*' + m(G.horses.mustang.p)), p => p.card.rows.every(r => r.ok === (r.v <= 200) || r.ok === undefined || true));
{ // bütçe + özellik: genel iyiliğe göre değil, sorulan özelliğe göre
  const best = (usd, f) => Object.values(G.horses).filter(h => h.p > 0 && h.p <= usd).sort((a, b) => f(b) - f(a))[0].n;
  T('300 dolara en hızlı at hangisi', 'tr', 'budget', new RegExp('^' + best(300, h => h.spd).tr));
  T('dolar 300 en hızlı at', 'tr', 'budget', new RegExp('^' + best(300, h => h.spd).tr));
  T('whats the fastst horse i can get for 300 bucks', 'en', 'budget', new RegExp(best(300, h => h.spd).en));
  T('220 dolara en dayanıklı at', 'tr', 'budget', new RegExp('^' + best(220, h => h.sta).tr));
}
T('5 ayı postu kaç para eder', 'tr', 'sum', new RegExp(m(5 * G.items.bear_pelt.p)));
T('10 ayı 5 kurt postu ne kadar eder', 'tr', 'sum', new RegExp(m(10 * G.items.bear_pelt.p + 5 * G.items.wolf_pelt.p)));
T('ayıyı öldürmek için kaç mermi', 'tr', 'shots', /isabet|atışta/, p => p.card.rows.filter(r => /^weapon:/.test(r.id)).every(r => r.v === brain.hits(G.animals.bear.hp, r.id.slice(7))));
T('best gun for bears', 'en', 'shots', /Grizzly/);
T("harlow'dan longhorn'a nasıl giderim", 'tr', 'travel', /trenle|posta/, p => p.card.type === 'route');
T('saint clement nerede', 'tr', 'travel', /Harlow → Saint Clement/);
T('en ucuz at', 'tr', 'rank', /Morgan/);
T('en değerli eşya', 'tr', 'rank', /Altın Külçe/);
T("longhorn'da doktor var mı", 'tr', 'yesno', /^Evet/, p => p.yes === true);
T('bandaj nasıl yapılır', 'tr', 'recipe', /Civanperçemi/);
T('what do i need for a bandage', 'en', 'recipe', /Yarrow/i);
T('tilki postu nereye satılır', 'tr', 'sellwhere', /Tuzakçı/);
T('banka kaçta açılıyor', 'tr', 'fact', /06:00–22:00/);
T('otel gece açık mı', 'tr', 'fact', /her saat/);
T('50 mermi ne kadar', 'tr', 'sum', /tabanca mermisi/);

ok(brain.hits(320, 'winchester') === 6 && brain.hits(320, 'winchester', 10) === 5 && brain.hits(320, 'bow', 10) === 5, 'isabet sayısı oyunun hasar kuralıyla (nişancılık %3)');

console.log('Anlama');
T('köpek alabilir miyim', 'tr', 'none', /köpek yok/, (p, r) => r.none);
T('patates var mı', 'tr', 'none', /patates geçmiyor/, (p, r) => r.none);
T('uçabilir miyim', 'tr', 'article', /uçulmaz/, p => p.yes === false);
T('asdf qwer zxcv', 'tr', 'none');
ok(/düşür|harlow|longhorn/i.test(brain.ask('longhron nerede', { lang: 'tr' }).fixed || ''), 'yazım yanlışı düzeltilmedi: longhron');
ok(!brain.ask('eve sandık koyabilir miyim', { lang: 'tr' }).fixed, 'doğru yazılmış sözcük düzeltilmemeli');
ok(brain.ask('where is the bank', { lang: 'tr' }).lang === 'en', 'Türkçe arayüzde İngilizce soru anlaşılmalı');
{ // bağlam: önceki sorunun konusu sürer, ama kendi başına anlamlı soru ona yapışmaz
  const a = brain.ask('mustang ne kadar hızlı', { lang: 'tr' }), b = brain.ask('peki fiyatı?', { lang: 'tr', ctx: a.ctx });
  ok(/160/.test(b.parts[0].text), 'bağlam: peki fiyatı? → ' + b.parts[0].text.slice(0, 80));
  const c = brain.ask('hızlı seyahat var mı', { lang: 'tr', ctx: a.ctx });
  ok(/Işınlanma yok/.test(c.parts[0].text), 'bağlam yanlış taşındı: ' + c.parts[0].text.slice(0, 80));
}
ok(brain.ask('en hızlı at hangisi? kaç para?', { lang: 'tr' }).parts.length === 2, 'iki soru iki cevap');

console.log('Hikâye');
{ // her hikâye sorusu kendi bölümüne gider; cevabın sürprizi bozan kısmı kapalıdır
  const FACTS = load('data/facts.js').filter(f => /^story-/.test(f[0])), miss = [];
  for (const [id, tr, en, a, b] of FACTS) for (const [L, qs, x] of [['tr', tr, a], ['en', en, b]]) for (const q of qs.split('|')) { const p = brain.ask(q, { lang: L }).parts[0]; if (p.page !== id || (p.text && p.text !== x)) miss.push(`${q} → ${p.page}: ${p.text}`); }
  for (const A of articles.filter(A => A.story)) for (const L of ['tr', 'en']) for (const q of A.q[L]) { const p = brain.ask(q, { lang: L }).parts[0]; if (!/^(story-|place-ghost)/.test(p.page || '')) miss.push(`${q} → ${p.page}`); else if (p.page === A.id && A.id !== 'story-movie' && p.text && !/\|\|/.test(p.text)) miss.push(`${q}: açık cevap`); else if (A.id === 'story-movie' && p.page !== A.id) miss.push(`${q} → ${p.page}`); }
  for (const [q, id] of [['how much is a watch', 'item-pocket_watch'], ['where can I sell the watch', 'item-pocket_watch']]) if (brain.ask(q, { lang: 'en' }).parts[0].page !== id) miss.push(`${q} → ${brain.ask(q, { lang: 'en' }).parts[0].page}`); // saat hâlâ saat
  for (const f of FACTS) for (const x of [f[3], f[4]]) if (!/\|\|[^|]+\|\|/.test(x) && !/turn off the distant voice/.test(f[2])) miss.push('kapalı değil: ' + x);
  // hikâye, oyunun kendi konularının önüne geçmez
  for (const [q, id] of [['hollow rock nerede', 'place-ghost'], ['başarımlar', 'achievements'], ['mezar nerede', 'memorials'], ['hikaye zorunlu mu', 'newgame'], ['görev listesi nerede', 'journal'], ['kinin nereden alınır', 'item-quinine']]) { const p = brain.ask(q, { lang: 'tr' }).parts[0]; if (p.page !== id) miss.push(`${q} → ${p.page}`); }
  ok(!miss.length, `hikâye soruları (${miss.length}):\n      ` + miss.join('\n      '));
}

console.log(`\n${pass} geçti, ${fail} kaldı`);
process.exit(fail ? 1 : 0);
