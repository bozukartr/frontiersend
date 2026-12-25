'use strict';
/* Frontier's End Wiki — tarayıcı testi (Playwright gerekir).  Çalıştırma: node tests/ui.test.js [bölüm…]
   Sayfayı küçük bir yerel sunucuyla açar; ana sayfa, canlı öneriler, sonuç, makale, dil değişimi,
   tüm konular ve telefon genişliği denetlenir; sayfada hiç JavaScript hatası olmamalıdır. */
const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.join(__dirname, '..');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8', '.webp': 'image/webp', '.mp4': 'video/mp4', '.vtt': 'text/vtt; charset=utf-8' };

let fail = 0, pass = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('  ✗ ' + m); } };

(async () => {
  const srv = http.createServer((req, res) => {
    const u = decodeURIComponent(req.url.split('?')[0]);
    const f = path.join(ROOT, u === '/' ? 'index.html' : u);
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
    const type = { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Accept-Ranges': 'bytes' }, n = fs.statSync(f).size, m = /bytes=(\d+)-(\d*)/.exec(req.headers.range || '');
    if (m) { const a = +m[1], b = m[2] ? Math.min(+m[2], n - 1) : n - 1; res.writeHead(206, { ...type, 'Content-Range': `bytes ${a}-${b}/${n}`, 'Content-Length': b - a + 1 }); fs.createReadStream(f, { start: a, end: b }).pipe(res); return; }   // film ileri sarılırken parça parça istenir
    res.writeHead(200, type);
    fs.createReadStream(f).pipe(res);
  });
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${srv.address().port}/`;
  const browser = await chromium.launch();
  const errors = [];
  const page = async (opts = {}) => {
    const ctx = await browser.newContext(Object.assign({ viewport: { width: 1280, height: 800 }, locale: 'tr-TR' }, opts));
    const p = await ctx.newPage();
    p.setDefaultTimeout(9000);
    p.on('pageerror', e => errors.push(e.message));
    p.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    return p;
  };
  /* bölümler aynı anda koşar; her biri kendi tarayıcı sayfasını açar */
  const parts = [
    ['ana', 'Ana sayfa', async () => {
      const p = await page();
      await p.goto(base + 'index.html');
      ok(await p.locator('.faq .chip').count() === 4, '4 hazır soru');
      ok(await p.evaluate(() => document.body.dataset.mode) === 'home', 'ana sayfa kipi');
      ok(await p.locator('.clear').isHidden(), 'boş kutuda temizle düğmesi gizli');
      ok(await p.evaluate(() => document.documentElement.lang) === 'tr', 'Türkçe tarayıcıda Türkçe');

      await p.fill('#q', 'atımı nasıl');
      await p.waitForSelector('#suggest li');
      ok(/^Atımı nasıl/.test(await p.locator('#suggest li[data-q] .t').first().innerText()), 'yazılan soru tamamlanır');
      const at = await p.evaluate(() => [...document.querySelectorAll('#suggest li')].findIndex(li => li.dataset.id === 'horse-call'));
      ok(at >= 0, 'önerilerde atı çağırma sayfası');
      for (let i = 0; i <= at; i++) await p.keyboard.press('ArrowDown');
      await p.keyboard.press('Enter');
      await p.waitForSelector('.article h1');
      ok(/#\/a\/horse-call$/.test(p.url()), 'öneriyle makaleye gidilir');
      await p.fill('#q', 'yabani at nasıl evcilleştirilir');
      await p.keyboard.press('Enter');
      await p.waitForSelector('.card h2');
      ok(/evcilleştirme/i.test(await p.locator('.card h2').innerText()), 'cevap kartı doğru konu');
      ok(await p.locator('.card .steps li').count() >= 3, 'adımlar görünür');
      await p.click('.more');
      await p.waitForSelector('.article .rel .chip');
      ok(await p.locator('.article .actions a.ghost').count() === 1 && await p.locator('.article .copy').count() === 1, 'geri ve bağlantı düğmeleri');
      await p.click('.article .actions a.ghost');
      await p.waitForSelector('.card h2');
      ok(/#\/q\//.test(p.url()), 'geri sonuçlara döner');

      await p.goto(base + 'index.html#/');
      const first = await p.locator('.faq .chip').first().innerText();
      await p.click('.faq .again');
      ok(await p.locator('.faq .chip').first().innerText() !== first && await p.locator('.faq .chip').count() === 4, 'başka sorular gelir');
      await p.click('.faq .chip >> nth=0');
      await p.waitForSelector('.card');
      ok((await p.locator('.card').first().innerText()).length > 20, 'hazır soru cevabı');
      await p.waitForSelector('.next .chip');
      ok(await p.locator('.next .chip').count() >= 1, 'sırada sorulabilecekler');
      await p.goto(base + 'index.html#/q/' + encodeURIComponent('para nasıl kazanılır'));
      await p.waitForSelector('.card h2');
      await p.click('.lang button[data-lang="en"]');
      await p.waitForFunction(() => document.documentElement.lang === 'en');
      ok(/money/i.test(await p.locator('.card h2').innerText()), 'dil değişince Türkçe sorunun cevabı da İngilizce');
      ok(await p.evaluate(() => localStorage.getItem('fe-wiki-lang')) === 'en', 'dil seçimi saklanır');
    }],
    ['adres', 'Adres parametresi, yazım önerisi, sonuçsuz arama, tüm konular', async () => {
      const p = await page({ locale: 'tr-TR' });
      await p.goto(base + 'index.html?lang=en');
      ok(await p.evaluate(() => document.documentElement.lang) === 'en', '?lang=en önceliklidir');
      await p.goto(base + 'index.html?lang=tr#/q/' + encodeURIComponent('ballik tutma'));
      await p.waitForSelector('.fix a');
      ok(/balık/.test(await p.locator('.fix a').innerText()), 'bunu mu demek istedin');
      await p.goto(base + 'index.html?lang=tr#/q/xyzzy');
      await p.waitForSelector('.empty');
      ok(await p.locator('.empty .chip').count() >= 4, 'sonuç yoksa öneriler');
      await p.goto(base + 'index.html?lang=tr#/topics');
      await p.waitForSelector('.catbox');
      const n = await p.locator('.catbox li').count();
      ok(n === await p.evaluate(() => window.WIKI_ARTICLES.length), `tüm konular listesi (${n})`);
      await p.goto(base + 'index.html?lang=tr#/a/yok-boyle-bir-konu');
      await p.waitForSelector('.empty');
      ok(true, 'olmayan konu');
    }],
    ['veri', 'Veri sayfaları', async () => {
      const p = await page({ locale: 'tr-TR' });
      await p.goto(base + 'index.html?lang=tr#/q/' + encodeURIComponent('kinin nerede satılır'));
      await p.waitForSelector('.card .ans');
      ok(/Kinin/.test(await p.locator('.card .ans').innerText()) && /Doktor|Eczane/.test(await p.locator('.card').innerText()), 'veri sorusunun cevabı satıldığı yeri yazar');
      await p.goto(base + 'index.html?lang=tr#/a/item-quinine');
      await p.waitForSelector('.article .facts');
      ok(/Fiyatı/.test(await p.locator('.article .facts').innerText()), 'bilgi tablosu: fiyat');
      ok(/sürüm/.test(await p.locator('.foot-v').innerText()), 'altta oyun sürümü yazar');
      const placeLink = p.locator('.article .facts a.ent[href^="#/a/place-"]').first();
      ok(await placeLink.count() === 1, 'tablodaki yer adı bağlantıdır');
      await placeLink.click();
      await p.waitForFunction(() => /#\/a\/place-/.test(location.hash) && document.querySelector('.article h1') && document.querySelector('.article h1').textContent !== 'Kinin');
      ok(await p.locator('.article .facts a.ent[href="#/a/item-quinine"]').count() === 1, 'yer sayfasından eşyaya geri bağlantı');
      await p.goto(base + 'index.html?lang=tr#/a/medicine');
      await p.waitForSelector('.article h1');
      ok(await p.locator('.article a.ent[href="#/a/item-quinine"]').count() >= 1, 'makalede kalın eşya adı veri sayfasına bağlanır');
      ok(!/\{\{|undefined|NaN/.test(await p.locator('.article').innerText()), 'makalede doldurulmamış değer yok');
      await p.goto(base + 'index.html?lang=tr#/a/achievements');
      await p.waitForSelector('.article h1');
      ok(await p.locator('.article a.ent[href^="#/a/ach-"]').count() >= 5, 'başarımlar makalesi başarım sayfalarına bağlanır');
      await p.goto(base + 'index.html?lang=tr#/a/newgame');
      await p.waitForSelector('.article h1');
      ok(await p.locator('.article a.ent[href="#/a/ach-outlaw"]').count() === 0, 'başlangıç adı (Kanun Kaçağı) başarıma bağlanmaz');
      await p.goto(base + 'index.html?lang=en#/a/item-quinine');
      await p.waitForSelector('.article .facts');
      ok(/Price/.test(await p.locator('.article .facts').innerText()) && (await p.locator('.article h1').innerText()) === 'Quinine', 'İngilizce veri sayfası');
      await p.goto(base + 'index.html?lang=tr#/topics');
      await p.waitForSelector('.dbcats');
      ok(await p.locator('.dbcats .catbox').count() === 7, 'tüm konularda 7 veri kategorisi');
      const nEnt = await p.locator('.dbcats .inl a').count();
      ok(nEnt > 200 && nEnt === await p.evaluate(() => document.querySelectorAll('.dbcats .inl a').length), `veri sayfaları listelenir (${nEnt})`);
      ok(await p.locator('#cat-db-item h3').count() >= 8, 'eşyalar türlerine göre gruplanır');
      ok(/\d{3} konu/.test(await p.locator('.foot-topics').innerText()), 'alt bilgide toplam konu sayısı');
    }],
    ['spoiler', 'Spoiler', async () => {
      const p = await page({ locale: 'tr-TR' });
      // kapalı spoiler: içerik bulanık ve ekran okuyucudan gizli, içindeki bağlantıya tıklanmaz
      const spoilState = (sel) => p.evaluate((sel) => {
        const b = document.querySelector(sel); if (!b) return null;
        const c = b.querySelector(':scope > .spoil-c'), btn = b.querySelector(':scope > .spoil-b'), cs = getComputedStyle(c);
        return { open: b.classList.contains('open'), hidden: c.getAttribute('aria-hidden'), exp: btn.getAttribute('aria-expanded'), blur: /blur/.test(cs.filter), click: cs.pointerEvents !== 'none', btn: getComputedStyle(btn).display !== 'none' };
      }, sel);
      await p.goto(base + 'index.html?lang=tr#/a/item-hl_watch');
      await p.waitForSelector('.article .facts .spoil');
      ok(JSON.stringify(await spoilState('.article .facts .spoil')) === JSON.stringify({ open: false, hidden: 'true', exp: 'false', blur: true, click: false, btn: true }), 'yadigârın kaynağı kapalı gelir');
      await p.click('.article .facts .spoil-b');
      await p.waitForTimeout(400);   // bulanıklık 0,25 sn'de kalkar
      const st1 = await spoilState('.article .facts .spoil');
      ok(st1.open && st1.hidden === 'false' && st1.exp === 'true' && !st1.blur && st1.click && !st1.btn, 'düğmeye basınca açılır, düğme kaybolur ' + JSON.stringify(st1));
      ok(/Devrilmiş Posta Arabası/.test(await p.locator('.article .facts .spoil-c').innerText()), 'açılınca kaynak okunur');
      await p.goto(base + 'index.html?lang=tr#/a/place-wreck');
      await p.waitForSelector('.article .spoil.blk .facts');
      ok((await spoilState('.article .spoil.blk:has(.facts)')).open === false, 'yer sayfasında içindekiler kapalı');
      await p.click('.article .spoil.blk:has(.facts) > .spoil-b');
      ok((await spoilState('.article .spoil.blk:has(.facts)')).open === true && /Gizle/.test(await p.locator('.article .spoil.blk:has(.facts) > .spoil-b').innerText()), 'bölüm açılır, düğme Gizle olur');
      await p.click('.article .spoil.blk:has(.facts) > .spoil-b');
      ok((await spoilState('.article .spoil.blk:has(.facts)')).open === false, 'yeniden basınca kapanır');
      await p.goto(base + 'index.html?lang=tr#/a/legends');
      await p.waitForSelector('.article .spoil.blk .tips');
      ok((await spoilState('.article .spoil.blk')).open === false && await p.locator('.article .steps').count() === 1, 'efsanelerin listesi kapalı, nasıl yapılır açık');
      await p.goto(base + 'index.html?lang=tr#/q/' + encodeURIComponent('kemik vadisi'));
      await p.waitForSelector('.card');
      const visible = await p.evaluate(() => [...document.querySelectorAll('.others .item .s, .card')].map(n => {
        const c = n.cloneNode(true); c.querySelectorAll('.spoil-c').forEach(x => x.remove()); return c.innerText; }).join(' '));
      ok(!/Kemik Vadisi’nde/.test(visible), 'arama sonuçlarında spoiler metni görünmez');
      await p.goto(base + 'index.html?lang=tr#/topics');
      await p.waitForSelector('.dbcats');
      ok(await p.locator('#cat-db-place .spoil.blk .inl a').count() >= 20 && (await spoilState('#cat-db-place .spoil.blk')).open === false, 'tüm konularda yerlerin listesi kapalı');
      ok(await p.locator('#cat-db-item .spoil.blk .inl a').count() === 10, 'tüm konularda yadigârların listesi kapalı');
      await p.goto(base + 'index.html?lang=en#/a/item-hl_watch');
      await p.waitForSelector('.article .facts .spoil');
      ok(/SPOILER/.test(await p.locator('.article .facts .spoil-b').innerText()), 'İngilizcede de SPOILER düğmesi');
    }],
    ['hikaye', 'Hikâye', async () => {
      const p = await page({ locale: 'tr-TR' }), shut = (s) => p.evaluate((s) => { const d = document.createElement('div'); d.innerHTML = document.querySelector(s).innerHTML; d.querySelectorAll('.spoil-c').forEach(x => x.remove()); return d.textContent; }, s);
      await p.goto(base + 'index.html?lang=tr');
      await p.click('.dept.d-story');
      await p.waitForSelector('.chp');
      const n = await p.locator('.chp').count();
      ok(n === 11 && await p.locator('.toc a').count() === n, 'on bir bölüm ve içindekiler');
      ok(!/Silas|Whitlock|Reddick|kinin/i.test(await shut('#view')), 'kapalıyken hikâyeden hiçbir ad görünmez');
      const st = () => p.evaluate(() => [...document.querySelectorAll('.chp > .spoil')].map(b => { const c = b.querySelector('.spoil-c'); return [b.classList.contains('open'), c.inert, c.clientHeight < 90]; }));
      ok((await st()).every(x => !x[0] && x[1] && x[2]), 'bölümler kapalı, kısa ve klavyeye kapalı');
      // Hikâye Filmi: SPOILER arkasında; açılınca oynatıcı, iki altyazı ve bölüm düğmeleri; açılmadan indirilmez
      ok(await p.evaluate(() => { const m = document.querySelector('#ch-movie'), v = m.querySelector('video'); return m.querySelector('.spoil-c').inert && v.preload === 'none' && v.querySelectorAll('track').length === 2 && v.networkState !== 2; }), 'film kapalı gelir ve kendiliğinden inmez');
      await p.click('#ch-movie .spoil-b');
      ok(await p.locator('#ch-movie video').isVisible() && await p.locator('#ch-movie [data-at]').count() >= 8, 'film açılır, bölümleri var');
      if (await p.evaluate(() => !!document.createElement('video').canPlayType('video/mp4; codecs="avc1.640020, mp4a.40.2"'))) {
        await p.click('#ch-movie [data-at] >> nth=3');
        await p.waitForFunction(() => { const v = document.querySelector('#ch-movie video'), b = document.querySelectorAll('#ch-movie [data-at]')[3]; return v.readyState >= 2 && Math.abs(v.currentTime - +b.dataset.at) < 6; }, null, { timeout: 20000 });
        ok(true, 'bölüm düğmesi filmi oraya sarar'); await p.evaluate(() => document.querySelector('#ch-movie video').pause());
        // telefonda altyazı videonun altındaki satırdadır; dar ekrandan çıkınca görüntünün üstüne döner, kapatılınca satır da kalkar
        const say = (t) => p.evaluate(async (t) => { const v = document.querySelector('#ch-movie video'), b = document.querySelector('.mv-s'), w = () => new Promise(r => setTimeout(r, 250)); v.currentTime = t; for (let i = 0; i < 24 && (v.seeking || !b.textContent); i++) await w(); return [b.textContent, getComputedStyle(b).display, [...v.textTracks].map(x => x.mode).join()]; }, t);
        await p.setViewportSize({ width: 390, height: 844 }); let s = await say(763);
        ok(/pişmanlığımdan utanıyorum/.test(s[0]) && s[1] === 'block' && s[2] === 'hidden,disabled', 'telefonda altyazı satırı: ' + s.join(' | '));
        s = await p.evaluate(async () => { const v = document.querySelector('#ch-movie video'), b = document.querySelector('.mv-s'), w = () => new Promise(r => setTimeout(r, 300)), o = []; v.textTracks[0].mode = 'disabled'; await w(); o.push(getComputedStyle(b).display); v.textTracks[0].mode = 'showing'; await w(); o.push(getComputedStyle(b).display, v.textTracks[0].mode); return o; });
        ok(s.join() === 'none,block,hidden', 'altyazı menüden kapatılıp açılır: ' + s.join());
        await p.setViewportSize({ width: 1280, height: 800 }); s = await p.evaluate(async () => { await new Promise(r => setTimeout(r, 300)); return [document.querySelector('.mv-s').textContent, document.querySelector('#ch-movie video').textTracks[0].mode]; });
        ok(s[0] === '' && s[1] === 'showing', 'geniş ekranda altyazı görüntünün üstünde: ' + s.join(' | '));
      }
      await p.click('#ch-movie .spoil-b');
      await p.click('#ch-people > .spoil > .spoil-b');
      ok((await st()).filter(x => x[0]).length === 1, 'düğme yalnız kendi bölümünü açar');
      await p.click('#ch-people .faces button:nth-child(4)');
      ok(/Amos Reddick/.test(await p.locator('#ch-people .who:visible h3').innerText()), 'kişi seçilir');
      await p.click('.st-in .all');
      ok((await st()).every(x => x[0] && !x[1]) && /kapat/.test(await p.locator('.st-in .all').innerText()), 'hepsi açılır');
      ok(await p.locator('.tl li').count() >= 10 && await p.locator('.vo > div').count() >= 50, 'zaman çizelgesi ve cümleler');
      await p.click('#ch-five .faces button:nth-child(3)');
      ok(await p.locator('#ch-five .fv:visible .end .opt-b button').count() === 5, 'Reddick yüzleşmesinde beş seçim');
      await p.click('#ch-five .fv:visible .end .opt-b button:last-child');
      ok(/onur/.test(await p.locator('#ch-five .fv:visible .out:visible').innerText()), 'seçimin sonucu yazar');
      const nm = () => p.locator('#ch-1876 .tips li').first().innerText();
      const m = await nm(); await p.click('[data-sex="1"]'); const f = await nm();
      ok(/Francis Whitlock/.test(m) && !/Frances/.test(m) && /Frances Whitlock/.test(f) && !/Francis/.test(f), 'kadın karakterin sözleri: ' + m + ' / ' + f);
      ok(!/undefined|\{P\}|\*\*|\|\||\{[A-Za-z]/.test(await p.locator('#view').textContent()), 'işaret kalmadı');
      await p.evaluate(() => document.querySelectorAll('#view img').forEach(i => { i.loading = 'eager'; }));
      await p.waitForFunction(() => [...document.querySelectorAll('#view img')].every(i => i.complete));
      ok(await p.evaluate(() => [...document.querySelectorAll('#view img')].every(i => i.naturalWidth > 0)), 'çizimler ve film kareleri yüklenir');
      // bölüm adresi ve arama
      await p.goto(base + 'index.html?lang=en#/a/story-end');
      await p.waitForSelector('#ch-end');
      ok(await p.evaluate(() => Math.abs(document.getElementById('ch-end').getBoundingClientRect().top) < 400) && /The ending/.test(await p.locator('#ch-end h2').innerText()), 'bölümün kendi adresi vardır');
      ok(!/[ğışĞİŞ]/.test((await p.locator('#view').textContent()).replace(/Türkçe/g, '')), 'İngilizcede Türkçe metin kalmadı');
      await p.goto(base + 'index.html?lang=tr#/');
      await p.fill('#q', 'silas kim'); await p.waitForTimeout(350);
      ok(!/dükkâncısı|Hollow/.test(await p.locator('#suggest').innerText()), 'öneri listesi cevabı ele vermez');
      await p.keyboard.press('Enter'); await p.waitForSelector('.card .spoil');
      ok(!/dükkâncısı|çocuğunu/.test(await shut('#view')), 'cevap SPOILER düğmesinin arkasında');
      await p.click('.card .spoil-b');
      ok(/dükkâncısı/.test(await p.locator('.card .spoil.open .spoil-c').innerText()), 'düğmeye basınca okunur');
    }],
    ['harita', 'Dünya haritası', async () => {
      const p = await page({ locale: 'tr-TR' });
      await p.goto(base + 'index.html?lang=tr#/map');
      await p.waitForSelector('.wm');
      await p.waitForFunction(() => document.querySelectorAll('.wm-tiles img.ok').length > 0 && document.querySelector('.wm-base').complete, null, { timeout: 10000 });
      const nMarks = await p.evaluate(() => window.WIKI_MAP.marks.length);
      ok(await p.locator('.wm-m').count() === nMarks, `bütün işaretler (${nMarks})`);
      ok((await p.locator('.article h1').innerText()) === 'Dünya haritası', 'üst çubuktaki Harita bağlantısı dünya haritasını açar');
      // spoiler: varsayılan olarak yalnız kasabalar; düğme bütün keşif noktalarını açar ve tercih hatırlanır
      const shown = () => p.evaluate(() => [...document.querySelectorAll('.wm-m')].filter(e => getComputedStyle(e).display !== 'none').map(e => e.classList.contains('wm-town')));
      const nTown = await p.evaluate(() => window.WIKI_MAP.marks.filter(m => m.kind === 'town').length);
      let vis = await shown();
      ok(vis.length === nTown && vis.every(Boolean), `spoiler kapalı: yalnız ${nTown} kasaba görünür (${vis.length})`);
      ok(await p.evaluate(() => window.WIKI_MAP.marks.some(m => m.kind === 'trail') && window.WIKI_MAP.marks.some(m => m.kind === 'cemetery')), 'yol hikâyesi durakları ve mezarlıklar işaretlerde');
      // yakınlık basamağına göre gizlenenler (uzaktan çiftlik, mülk ve kamp) dışında hepsi görünmeli
      const lodN = () => p.evaluate(() => { const lv = document.querySelector('.wm').dataset.lv; return window.WIKI_MAP.marks.filter(m => !(lv === 'xs' && m.kind !== 'town') && !(lv === '0' && ['farm', 'property', 'camp'].includes(m.kind))).length; });
      await p.click('.wm-spoil');
      vis = await shown();
      ok(vis.length === await lodN() && vis.length > nTown + 40 && (await p.getAttribute('.wm-spoil', 'aria-pressed')) === 'true', `SPOILER açılınca bütün işaretler (${vis.length})`);
      await p.reload(); await p.waitForSelector('.wm');
      ok((await shown()).length === await lodN(), 'spoiler tercihi hatırlanır');
      await p.click('.wm-spoil');
      ok((await shown()).length === nTown, 'SPOILER kapanınca yine yalnız kasabalar');
      const view = () => p.evaluate(() => { const s = getComputedStyle(document.querySelector('.wm-base')).transform; return { lv: document.querySelector('.wm').dataset.lv, t: s }; });
      const v0 = await view();
      await p.click('.wm-ctl [data-z="plus"]');
      await p.waitForTimeout(200);
      const v1 = await view();
      ok(v1.t !== v0.t, 'yakınlaştır düğmesi');
      const box = await p.locator('.wm').boundingBox();
      await p.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
      for (let i = 0; i < 8; i++) await p.mouse.wheel(0, -300);
      await p.waitForTimeout(300);
      ok((await view()).lv === '3', 'tekerlekle en yakına kadar');
      const before = await view();
      await p.mouse.down(); await p.mouse.move(box.x + box.width / 2 - 160, box.y + box.height / 2 - 60, { steps: 6 }); await p.mouse.up();
      await p.waitForTimeout(200);
      ok((await view()).t !== before.t, 'sürükleyerek kaydırma');
      ok(/#\/map$/.test(p.url()), 'sürükleme bağlantı açmaz');
      await p.waitForFunction(() => [...document.querySelectorAll('.wm-tiles img')].some(i => /\/5\//.test(i.src) && i.complete), null, { timeout: 10000 });
      ok(true, 'en ayrıntılı döşemeler yüklenir');
      // kasaba sayfasından haritaya, haritadan sayfaya
      await p.goto(base + 'index.html?lang=tr#/a/town-harlow');
      await p.waitForSelector('.article .onmap');
      await p.click('.article .onmap');
      await p.waitForSelector('.wm-m.wm-on', { state: 'attached' });
      // odaklanma bir sonraki karede çizilir: işaret görünümün ortasına gelene kadar beklenir
      const centered = await p.waitForFunction(() => {
        const b = document.querySelector('.wm').getBoundingClientRect(), e = document.querySelector('.wm-m.wm-on'), m = e.getBoundingClientRect();
        return e.dataset.link === 'town-harlow' && Math.abs(m.left - (b.left + b.width / 2)) < 3 && Math.abs(m.top - (b.top + b.height / 2)) < 3;
      }, null, { timeout: 5000 }).then(() => true, () => false);
      ok(centered, 'Haritada göster: kasaba ortada ve vurgulu');
      await p.click('.wm-m.wm-on .wm-dot');
      await p.waitForFunction(() => /#\/a\/town-harlow$/.test(location.hash));
      ok(true, 'işarete tıklayınca kasaba sayfası açılır');
      await p.goto(base + 'index.html?lang=en#/map/place-crater');
      await p.waitForSelector('.wm-m.wm-on', { state: 'attached' });
      ok((await p.locator('.wm-m.wm-on .wm-lb').innerText()) === 'Meteor Crater', 'İngilizce işaret adı');
      ok(await p.evaluate(() => getComputedStyle(document.querySelector('.wm-m.wm-on')).display !== 'none' && document.querySelector('.wm').classList.contains('wm-nospoil')), 'Haritada göster: spoiler kapalıyken de gösterilen yer görünür');
      await p.goto(base + 'index.html?lang=tr#/a/item-quinine');
      await p.waitForSelector('.article h1');
      ok(await p.locator('.article .onmap').count() === 0, 'haritada olmayan sayfada düğme yok');
    }],
    ['etkilesim', 'Etkileşimli cevaplar ve sayfalar', async () => {
      const p = await page({ locale: 'tr-TR' });
      const ask = async (q) => { await p.fill('#q', q); await p.keyboard.press('Enter'); await p.waitForFunction((q) => decodeURIComponent(location.hash) === '#/q/' + q && document.querySelector('.card, .empty'), q); await p.waitForTimeout(80); };
      const G = (f) => p.evaluate(f);
      await p.goto(base + 'index.html?lang=tr#/');
      await ask('200 dolarım var hangi atı alayım');
      const okRows = () => p.locator('.bud-r.ok').count();
      const n200 = await G(() => Object.values(window.WIKI_GAME.horses).filter(h => h.p > 0 && h.p <= 200).length);
      ok(await okRows() === n200, `bütçe kartı: alınabilenler (${n200})`);
      await p.locator('.bud-s input').evaluate(e => { e.value = e.max; e.dispatchEvent(new Event('input', { bubbles: true })); });
      ok(await okRows() > n200, 'kaydırıcı büyüyünce liste açılır');
      await ask('ayı nerede yaşar');
      ok(await p.locator('.card .mapbox.hab').count() === 1, 'yaşadığı yer haritada');
      await ask('peki kaç mermide ölür');
      ok(/Boz Ayı/.test(await p.locator('.card .ans').innerText()) && await p.locator('.card .gal-r').count() >= 5, 'devam sorusu önceki hayvanı bilir');
      await ask('harlowdan longhorna nasıl giderim');
      ok(await p.locator('.card .road').count() >= 1 && await p.locator('.card .ticket').count() === 3, 'yol kartı: çizili yol ve üç bilet');
      await ask('uçabilir miyim');
      ok(await p.locator('.card .stamp.no').count() === 1, 'hayır damgası');
      await p.goto(base + 'index.html?lang=tr#/weapons');
      await p.waitForSelector('.page .vs');
      await p.click('[data-w="bow"]');
      ok(await p.locator('.picks.w [aria-pressed="true"]').count() === 2 && /bow/.test(p.url()) && /Av Yayı/.test(await p.locator('.out-vs').innerText()), 'silah seçince karşılaştırma değişir');
      const hits = () => G(() => [...document.querySelectorAll('.gal-r > b')].reduce((a, b) => a + +b.textContent, 0));
      const h1 = await hits();
      await p.locator('.skill input').evaluate(e => { e.value = 10; e.dispatchEvent(new Event('input', { bubbles: true })); });
      ok(await hits() < h1, 'nişancılık artınca daha az isabet');
      await p.click('[data-a="rabbit"]');
      ok(await hits() < h1 / 2, 'hayvan seçince çizelge değişir');
      await p.goto(base + 'index.html?lang=tr#/horses');
      await p.waitForSelector('.race');
      await p.click('[data-mi="5"]');
      await p.waitForFunction(() => document.querySelectorAll('.lane .ln-t:not(:empty)').length === document.querySelectorAll('.lane').length, null, { timeout: 30000 });
      const fast = await G(() => Object.values(window.WIKI_GAME.horses).sort((a, b) => b.spd - a.spd)[0].n.tr);
      ok((await p.locator('.lane.win .ln-n').innerText()) === fast, `kısa yarışı en hızlı at kazanır (${fast})`);
      await p.goto(base + 'index.html?lang=tr#/animals');
      await p.waitForSelector('.habrow .tile');
      await p.click('[data-b="SNOW"]');
      ok(await p.locator('.habrow .tile').count() === await G(() => Object.values(window.WIKI_GAME.animals).filter(a => (a.b || []).includes('SNOW')).length), 'arazi seçince orada yaşayanlar');
      await p.goto(base + 'index.html?lang=tr#/items');
      await p.waitForSelector('.out-items .tile');
      await p.fill('.cat-q', 'postu');
      ok(await p.locator('.out-items .tile').count() >= 8, 'katalogda ada göre bulma');
      await p.click('[data-g="heirloom"]');
      ok(await p.locator('.out-items .spoil.blk:not(.open)').count() === 1, 'yadigârlar SPOILER düğmesinin arkasında');
      await p.goto(base + 'index.html?lang=tr#/towns');
      await p.waitForSelector('.tw-r');
      await p.click('[data-b="bank"]');
      ok(await p.locator('.tw-r').count() === await G(() => window.WIKI_GAME.towns.filter(t => t.b.includes('bank')).length), 'bankası olan kasabalar');
      await p.goto(base + 'index.html?lang=tr#/keys');
      await p.waitForSelector('.k-now b');
      await p.keyboard.press('m');
      ok(/Harita/.test(await p.locator('.k-now').innerText()), 'klavyede basılan tuşun işi yazar');
      await p.goto(base + 'index.html?lang=tr#/a/controls');
      await p.waitForSelector('.embed .kbd');
      await p.click('.embed .kc[data-k="whistle"]');
      ok(/#\/a\/controls$/.test(p.url()) && await p.locator('.article h1').count() === 1, 'makaledeki klavye adresi değiştirmez');
      await p.goto(base + 'index.html?lang=tr#/map');
      await p.waitForSelector('.planner select');
      await p.selectOption('.planner select >> nth=0', 'harlow'); await p.selectOption('.planner select >> nth=1', 'stclement');
      await p.waitForSelector('.wm-road .b');
      ok(/harlow\.\.stclement$/.test(p.url()) && await p.locator('.planner .ticket').count() === 3, 'yol planlayıcı: yol, süre ve ücret');
    }],
    ['telefon', 'Telefon', async () => {
      const p = await page({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
      await p.goto(base + 'index.html?lang=tr#/q/' + encodeURIComponent('kamp nasıl kurulur'));
      await p.waitForSelector('.card');
      const over = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      ok(over <= 0, `yatay kaydırma yok (${over}px)`);
      await p.goto(base + 'index.html?lang=tr#/a/town-stclement');
      await p.waitForSelector('.article .facts');
      const over2 = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      ok(over2 <= 0, `veri sayfasında yatay kaydırma yok (${over2}px)`);
      await p.goto(base + 'index.html?lang=tr#/a/place-wreck');
      await p.waitForSelector('.article .spoil.blk');
      const overS = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      ok(overS <= 0, `spoiler bölümünde yatay kaydırma yok (${overS}px)`);
      await p.tap('.article .spoil.blk > .spoil-b');
      ok(await p.evaluate(() => document.querySelector('.article .spoil.blk').classList.contains('open')), 'telefonda dokununca açılır');
      await p.goto(base + 'index.html?lang=tr#/map');
      await p.waitForSelector('.wm');
      const over3 = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      ok(over3 <= 0, `haritada yatay kaydırma yok (${over3}px)`);
      for (const h of ['#/', '#/story', '#/weapons', '#/horses', '#/animals', '#/items', '#/towns', '#/keys', '#/topics', '#/q/' + encodeURIComponent('harlowdan longhorna nasıl giderim'), '#/q/' + encodeURIComponent('mustang mi morgan mı')]) {
        await p.goto(base + 'index.html?lang=tr' + h);
        await p.waitForTimeout(250);
        const o = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        ok(o <= 0, `${decodeURIComponent(h)} telefonda taşmaz (${o}px)`);
      }
    }],
  ];
  const only = process.argv.slice(2);   // node tests/ui.test.js harita telefon → yalnız o bölümler
  const run = parts.filter(([k]) => !only.length || only.includes(k));
  const lane = async () => { for (let x; (x = run.shift());) { const t = Date.now(); try { await x[2](); } catch (e) { fail++; console.log(`  ✗ ${x[1]}: ${e.message.split('\n')[0]}`); } console.log(`${x[1]} (${((Date.now() - t) / 1000).toFixed(1)} sn)`); } };
  await Promise.all([lane(), lane(), lane()]);
  ok(!errors.length, 'sayfa hataları: ' + errors.join(' | '));
  await browser.close();
  srv.close();
  console.log(`\n${pass} geçti, ${fail} kaldı`);
  process.exit(fail ? 1 : 0);
})();
