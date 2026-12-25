'use strict';
/* Hikâye bölümleri (assets/data/articles-story.js): her metnin iki dili vardır, “tırnak” içindeki söz oyunun metninde
   (assets/data/story.js) birebir geçer, anahtarlar gerçektir, hiçbir söz unutulmamıştır. node tests/story.test.js */
const path = require('path'), fs = require('fs'), R = path.join(__dirname, '..');
const S = require(path.join(R, 'assets/data/story.js')), C = require(path.join(R, 'assets/data/articles-story.js')).story;
let bad = 0, n = 0;
const ok = (c, m) => { n++; if (!c) { bad++; console.log('✗ ' + m); } };
const norm = (s) => String(s).replace(/[“”]/g, '"').replace(/[’‘]/g, "'").replace(/<br>/g, ' ').replace(/\s+/g, ' ');
const strings = [[], []];
(function walk(x) { if (Array.isArray(x) && x.length && x.every(s => typeof s === 'string') && x.length % 2 === 0) { x.forEach((s, i) => strings[i % 2].push(norm(s))); return; } if (x && typeof x === 'object') for (const k in x) walk(x[k]); })(S);
const all = strings.map(a => a.join('\n'));
const forms = (s) => (/\{[^{}|]*\|/.test(s) ? [0, 1].map(k => s.replace(/\{([^{}|]*)\|([^{}]*)\}/g, (q, a, b) => (k ? b : a))) : [s]);
const pairs = [];
(function walk(x, at) {
  if (Array.isArray(x) && x.length === 2 && x.every(s => typeof s === 'string')) { pairs.push([x, at]); return; }
  if (x && typeof x === 'object') for (const k in x) { if (!['q', 'articles', 'k', 'f', 'film', 'im', 'note', 'paper', 'talk', 'say'].includes(k) || (k === 'k' && Array.isArray(x[k]))) walk(x[k], at + '.' + k); }
})({ how: C.how, ch: C.chapters }, '');
for (const [p, at] of pairs) {
  if (/^[a-zA-Z_]+$/.test(p[0]) && Array.isArray(p[1])) continue;
  ok(p[0].trim() && p[1].trim(), at + ': boş metin');
  p.forEach((t, i) => { for (const f of forms(t)) for (const m of f.matchAll(/“([^”]*)”/g)) ok(all[i].includes(norm(m[1])), `${at} [${i ? 'en' : 'tr'}] oyunda yok: ${m[0]}`); });
  ok((p[0].match(/\*\*/g) || []).length === (p[1].match(/\*\*/g) || []).length, at + ': kalın yazılar eşleşmiyor');
}
/* anahtarlar: kullanılan her not, kâğıt, konuşma var; oyunda olan hiçbiri atlanmamış */
const used = { talk: new Set(), notes: new Set(), papers: new Set(), ruins: new Set(), say: new Set(), after: new Set(), me: new Set() };
for (const c of C.chapters) for (const b of c.b) {
  const T = (x) => { if (x.talk) used.talk.add(x.talk); if (x.note) used.notes.add(x.note); if (x.paper) used.papers.add(x.paper); };
  T(b); (b.tr || []).forEach(T); (b.five || []).forEach(T); (b.ruin || []).forEach(r => used.ruins.add(r[0]));
  if (b.say) b.k.forEach(k => used[b.say].add(k[0]));
  for (const f of b.five || []) { const ks = []; (function w(x) { if (Array.isArray(x)) x.forEach(w); else if (x && x.ask) x.ask.forEach(o => { if (o.k) ks.push(o.k); w(o.go || []); }); })(S.talk[f.talk]); ok(ks.sort().join() === Object.keys(f.o).sort().join(), f.talk + ': seçimler ' + ks + ' / ' + Object.keys(f.o)); }
  if (b.ach) ok(Object.keys(b.ach).sort().join() === S.ach.map(a => a.id).sort().join(), 'başarımlar');
}
for (const k in used) { for (const x of used[k]) ok(S[k] && S[k][x], `${k}.${x} story.js içinde yok`); const miss = Object.keys(S[k]).filter(x => !used[k].has(x) && !(k === 'notes' && JSON.stringify(C.chapters).includes(S.notes[x].x[0]))); ok(!miss.length, `sayfada geçmeyen ${k}: ${miss.join(', ')}`); }
for (const c of C.chapters) for (const b of c.b) { if (b.im) ok(fs.existsSync(path.join(R, 'assets/img/hikaye', b.im + '.webp')), 'kare yok: ' + b.im); for (const w of b.who || []) for (const f of w.f) ok(fs.existsSync(path.join(R, 'assets/img/canli', 'p-' + f + '.webp')), 'çizim yok: ' + f); }
/* Hikâye Filmi: tek parça video, iki dilde altyazı, artan sırada bölümler; dosya GitHub sınırının altında */
{
  const M = C.movie, V = path.join(R, 'assets/video/hikaye-filmi'), sec = (t) => t.split(':').reduce((a, x) => a * 60 + +x, 0);
  ok(M.d > 600 && M.ch.length >= 8 && M.ch[0][0] === 0 && M.ch.every((c, i) => c[1].length === 2 && c[1].every(Boolean) && c[0] < M.d && (!i || c[0] > M.ch[i - 1][0])), 'film bölümleri');
  ok(fs.existsSync(V + '.mp4') && fs.statSync(V + '.mp4').size < 95e6 && fs.readFileSync(V + '.mp4').subarray(4, 8).toString() === 'ftyp', 'film dosyası yerinde ve 95 MB altında');
  ok(fs.existsSync(path.join(R, 'assets/img/hikaye/film.webp')), 'film afişi');
  const N = ['tr', 'en'].map(l => { const T = fs.readFileSync(`${V}.${l}.vtt`, 'utf8'), q = [...T.matchAll(/([\d:.]+) --> ([\d:.]+)[^\n]*\n([^\n]+)/g)]; ok(/^WEBVTT/.test(T) && q.length > 60, l + ' altyazı'); ok(q.every(m => sec(m[1]) < sec(m[2]) && sec(m[2]) <= M.d + 1 && m[3].trim()), l + ' altyazı zamanları'); if (l === 'en') ok(!/[ğışĞİŞ]/.test(T), 'İngilizce altyazıda Türkçe kaldı'); return q.length; });
  ok(N[1] >= N[0] && N[1] <= N[0] * 1.25, `İngilizce altyazıda ayrıca kâğıtların çevirisi var: ${N}`);
}
console.log(bad ? `${bad}/${n} hata` : `hikâye: ${n} denetim, hepsi doğru`);
process.exit(bad ? 1 : 0);
