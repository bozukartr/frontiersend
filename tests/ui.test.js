'use strict';
/* Frontier's End Wiki — tarayıcı testi (Playwright gerekir).  Çalıştırma: node tests/ui.test.js
   Sayfayı küçük bir yerel sunucuyla açar; ana sayfa, canlı öneriler, sonuç, makale, dil değişimi,
   tüm konular ve telefon genişliği denetlenir; sayfada hiç JavaScript hatası olmamalıdır. */
const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.join(__dirname, '..');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8', '.webp': 'image/webp' };

let fail = 0, pass = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log('  ✗ ' + m); } };

(async () => {
  const srv = http.createServer((req, res) => {
    const u = decodeURIComponent(req.url.split('?')[0]);
    const f = path.join(ROOT, u === '/' ? 'index.html' : u);
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' });
    fs.createReadStream(f).pipe(res);
  });
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${srv.address().port}/`;
  const browser = await chromium.launch();
  const errors = [];
  const page = async (opts = {}) => {
    const ctx = await browser.newContext(Object.assign({ viewport: { width: 1280, height: 800 }, locale: 'tr-TR' }, opts));
    const p = await ctx.newPage();
    p.on('pageerror', e => errors.push(e.message));
    p.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    return p;
  };
  try {
    console.log('Ana sayfa');
    let p = await page();
    await p.goto(base + 'index.html');
    ok(await p.locator('.faq .chip').count() === 4, '4 hazır soru');
    ok(await p.evaluate(() => document.body.dataset.mode) === 'home', 'ana sayfa kipi');
    ok(await p.locator('.clear').isHidden(), 'boş kutuda temizle düğmesi gizli');
    ok(await p.evaluate(() => document.documentElement.lang) === 'tr', 'Türkçe tarayıcıda Türkçe');

    console.log('Canlı öneri ve arama');
    await p.fill('#q', 'atımı nasıl');
    await p.waitForSelector('#suggest li');
    ok((await p.locator('#suggest li').first().getAttribute('data-id')) === 'horse-call', 'ilk öneri: atı çağırma');
    await p.keyboard.press('ArrowDown');
    await p.keyboard.press('Enter');
    await p.waitForSelector('.article h1');
    ok(/#\/a\/horse-call$/.test(p.url()), 'öneriyle makaleye gidilir');
    await p.fill('#q', 'yabani at nasıl evcilleştirilir');
    await p.keyboard.press('Enter');
    await p.waitForSelector('.card h2');
    ok(/evcilleştirme/i.test(await p.locator('.card h2').innerText()), 'cevap kartı doğru konu');
    ok(await p.locator('.card mark').count() > 0, 'sorgu sözcükleri vurgulanır');
    ok(await p.locator('.card .steps li').count() >= 3, 'adımlar görünür');
    await p.click('.more');
    await p.waitForSelector('.article .rel .chip');
    ok(await p.locator('.article .actions .ghost').count() === 2, 'geri ve bağlantı düğmeleri');
    await p.click('.article .actions a.ghost');
    await p.waitForSelector('.card h2');
    ok(/#\/q\//.test(p.url()), 'geri sonuçlara döner');

    console.log('Hazır soru ve dil');
    await p.goto(base + 'index.html#/');
    await p.click('.faq .chip >> nth=0');
    await p.waitForSelector('.card h2');
    ok(/para/i.test(await p.locator('.card h2').innerText()), 'hazır soru cevabı');
    await p.click('.lang button[data-lang="en"]');
    await p.waitForFunction(() => document.documentElement.lang === 'en');
    ok(/money/i.test(await p.locator('.card h2').innerText()), 'dil değişince sonuç İngilizce');
    ok(await p.evaluate(() => localStorage.getItem('fe-wiki-lang')) === 'en', 'dil seçimi saklanır');

    console.log('Adres parametresi, yazım önerisi, sonuçsuz arama, tüm konular');
    p = await page({ locale: 'tr-TR' });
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

    console.log('Veri sayfaları');
    p = await page({ locale: 'tr-TR' });
    await p.goto(base + 'index.html?lang=tr#/q/' + encodeURIComponent('kinin nerede satılır'));
    await p.waitForSelector('.card h2');
    ok((await p.locator('.card h2').innerText()) === 'Kinin', 'veri sorusu veri sayfasına gider');
    ok(await p.locator('.card .facts > div').count() >= 3, 'cevap kartında bilgi tablosu');
    await p.click('.card .more');
    await p.waitForSelector('.article .facts');
    ok(/Fiyatı/.test(await p.locator('.article .facts').innerText()), 'bilgi tablosu: fiyat');
    ok(/sürüm/.test(await p.locator('.article .dbnote').innerText()), 'oyun verisinin sürümü yazar');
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

    console.log('Spoiler');
    p = await page({ locale: 'tr-TR' });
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
    ok((await spoilState('.article .spoil.blk')).open === false, 'yer sayfasında içindekiler kapalı');
    await p.click('.article .spoil.blk > .spoil-b');
    ok((await spoilState('.article .spoil.blk')).open === true && /Gizle/.test(await p.locator('.article .spoil.blk > .spoil-b').innerText()), 'bölüm açılır, düğme Gizle olur');
    await p.click('.article .spoil.blk > .spoil-b');
    ok((await spoilState('.article .spoil.blk')).open === false, 'yeniden basınca kapanır');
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

    console.log('Dünya haritası');
    p = await page({ locale: 'tr-TR' });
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

    console.log('Telefon');
    p = await page({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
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
  } catch (e) {
    fail++; console.log('  ✗ ' + e.message);
  }
  ok(!errors.length, 'sayfa hataları: ' + errors.join(' | '));
  await browser.close();
  srv.close();
  console.log(`\n${pass} geçti, ${fail} kaldı`);
  process.exit(fail ? 1 : 0);
})();
