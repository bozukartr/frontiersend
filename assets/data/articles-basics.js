/* Frontier's End Wiki — makaleler: Temeller (kontroller, arayüz, kayıt, gelişim)
   Biçim: **kalın**, [[Tuş]] tuş simgesi. Metinler oyunun kurallarına dayanır ama sadeleştirilmiştir. */
(function (root) {
  'use strict';
  const A = [
    {
      id: 'controls', cat: 'basics', tags: ['controls', 'settings'],
      title: { tr: 'Kontroller ve tuşlar', en: 'Controls and keys' },
      chip: { tr: 'Tuşlar', en: 'Keys' },
      q: {
        tr: ['tuşlar neler', 'hangi tuş ne işe yarar', 'nasıl oynanır', 'klavye kontrolleri', 'koşma tuşu'],
        en: ['what are the controls', 'which key does what', 'how to play', 'keyboard controls', 'run key'],
      },
      a: {
        tr: 'Klavyede **W A S D** ile yürür, **Shift** ile koşar, **E** ile etkileşirsin; basılı tutulan işler (deri yüzme, bağlama, arama…) **Q**’dadır. Sağ tık nişan alır, sol tık ateş eder. Bütün tuşları **Ayarlar → Kontroller → Tuş Atamaları**ndan değiştirebilirsin.',
        en: 'On the keyboard you move with **W A S D**, run with **Shift** and interact with **E**; jobs you hold down (skinning, hogtying, searching…) are on **Q**. Right-click aims and left-click fires. Every key can be changed in **Settings → Controls → Key Bindings**.',
      },
      steps: {
        tr: [
          '[[E]] etkileşim: konuş, ata bin ve in, yerden al, yükü omzuna al (ot ve mantar toplarken basılı tut).',
          '[[X]] diğer seçenekleri tek basışta açar (Sohbet Et, Bugünkü Planını Sor, Yöreyi Sor, Teslim Ol…).',
          '[[Q]] basılı: iş (deri yüz, ara, bağla, göm, kapıyı kır, yıkan, evcilleştir…); kısa bas: önündekini kışkırt.',
          '[[R]] şarjör değiştirir, [[F]] yakın dövüş, [[C]] çömelip gizlenir, [[Alt]] nişan alırken Odak.',
          '[[Tab]] kısa bas: yumruk ile son silah arasında geç; basılı tut: silah ve eşya çarkı. [[T]] hızlıca iyileşir ya da yer.',
          '[[H]] atı ıslıkla çağırır, [[L]] fener, [[I]] çanta, [[V]] maske.',
          '[[B]] kamp kur, [[N]] geniş radar, [[M]] harita, [[J]] günlük, [[Esc]] ya da [[P]] duraklat.',
          '[[+]] ve [[−]] görüntüyü yakınlaştırır ya da uzaklaştırır.',
        ],
        en: [
          '[[E]] interacts: talk, mount and dismount, pick things up, shoulder a load (hold it to gather herbs and mushrooms).',
          '[[X]] opens the other options in one press (Chat, Ask About Their Day, Ask About the Area, Surrender…).',
          'Hold [[Q]] for jobs (skin, search, hogtie, bury, break a door, wash, tame…); tap it to antagonize whoever is in front of you.',
          '[[R]] reloads, [[F]] is melee, [[C]] crouches to sneak, [[Alt]] is Focus while aiming.',
          'Tap [[Tab]] to switch between fists and your last weapon; hold it for the weapon and item wheel. [[T]] quickly heals or eats.',
          '[[H]] whistles for your horse, [[L]] lantern, [[I]] satchel, [[V]] mask.',
          '[[B]] makes camp, [[N]] opens the wide radar, [[M]] map, [[J]] journal, [[Esc]] or [[P]] pause.',
          '[[+]] and [[−]] zoom the view in and out.',
        ],
      },
      tips: {
        tr: ['PlayStation kolunda: L2 nişan, R2 ateş, △ etkileşim, ✕ koşu, L1 çark, D-pad ↑ ıslık.', 'Menülerde Enter seçer, Esc geri döner, Q ve E sekme değiştirir.'],
        en: ['On a PlayStation controller: L2 aims, R2 fires, △ interacts, ✕ runs, L1 opens the wheel, D-pad ↑ whistles.', 'In menus Enter selects, Esc goes back, Q and E switch tabs.'],
      },
      rel: ['keybinds', 'aim', 'wheel'],
    },
    {
      id: 'keybinds', cat: 'basics', tags: ['controls', 'settings'],
      title: { tr: 'Tuşları değiştirme ve oyun kolu', en: 'Rebinding keys and using a controller' },
      chip: { tr: 'Tuş atama', en: 'Rebinding' },
      q: {
        tr: ['tuş nasıl değiştirilir', 'oyun kolu ile oynanır mı', 'ps kolu bağlama', 'nişan yardımı nasıl açılır'],
        en: ['how do I change keys', 'can I play with a controller', 'gamepad support', 'how to turn on aim assist'],
      },
      a: {
        tr: '**Ayarlar → Kontroller → Tuş Atamaları**nda klavye/fare ve oyun kolu ayrı ayrı ayarlanır. Bir tuşu başka bir eylemin tuşuna atarsan ikisi yer değiştirir.',
        en: 'In **Settings → Controls → Key Bindings** the keyboard/mouse and the controller are set separately. If you give a key to an action that already uses it, the two swap.',
      },
      steps: {
        tr: [
          'Kolu bağla; oyun onu kendiliğinden tanır. Ekrandaki tuş simgeleri **Kol Simgeleri** ayarıyla değişir.',
          'Kolda L2 baktığın yöndeki en uygun hedefe kilitlenir; sağ analogu savurunca yandaki hedefe geçer.',
          '**Nişan Yardımı (Kol)**: Kapalı, Hafif, Standart ya da Tam Kilit. **Nişan Hassasiyeti (Kol)** dönüş hızını ayarlar.',
          'Atamalar kaydedilir; oyunu kapatıp açınca da kalır.',
        ],
        en: [
          'Plug in the controller; the game picks it up on its own. The on-screen button icons follow the **Controller Icons** setting.',
          'On a controller L2 locks onto the best target where you are looking; flick the right stick to switch to the next one.',
          '**Aim Assist (Controller)**: Off, Light, Standard or Full Lock. **Aim Sensitivity (Controller)** sets how fast you turn.',
          'Your bindings are saved and stay after a restart.',
        ],
      },
      tips: {
        tr: ['Kolda siviller yalnızca sağ analogla onlara doğru nişan alırsan hedeflenir; kilit önce düşmanları seçer.'],
        en: ['With a controller, civilians are only targeted if you aim at them with the right stick; the lock prefers enemies.'],
      },
      rel: ['controls', 'aim', 'settings'],
    },
    {
      id: 'aim', cat: 'basics', tags: ['aim', 'shoot', 'weapon'],
      title: { tr: 'Nişan alma ve ateş etme', en: 'Aiming and shooting' },
      chip: { tr: 'Nişan', en: 'Aiming' },
      q: {
        tr: ['nasıl ateş edilir', 'nişan nasıl alınır', 'silahla vuramıyorum', 'şarjör nasıl değiştirilir'],
        en: ['how do I shoot', 'how do I aim', 'I cannot hit anything', 'how do I reload'],
      },
      a: {
        tr: 'Önce çarktan bir silah seç, sonra **sağ tıkı basılı tutarak** nişan al ve **sol tıkla** ateş et. Nişanı sabit tuttukça dağılım daralır, isabet artar.',
        en: 'Pick a weapon from the wheel first, then **hold right-click** to aim and **left-click** to fire. The longer you hold the aim steady, the tighter the spread.',
      },
      steps: {
        tr: [
          '[[Tab]] basılı tut, fareyle bir silah seç.',
          'Sağ tık basılı: nişan al. Kolda L2 hedefe kilitlenir.',
          'Sol tık ateş eder; nişansız ateş etmek isabetsizdir.',
          '[[R]] ile şarjör değiştir. Mermiyi silahçıdan alırsın.',
          'Zor anlarda nişan alırken [[Alt]]: Odak zamanı yavaşlatır.',
        ],
        en: [
          'Hold [[Tab]] and choose a weapon with the mouse.',
          'Hold right-click to aim. On a controller, L2 locks onto a target.',
          'Left-click fires; shooting without aiming is inaccurate.',
          'Reload with [[R]]. Buy ammo at a gunsmith.',
          'In a tight spot press [[Alt]] while aiming: Focus slows time down.',
        ],
      },
      tips: {
        tr: ['Kasabada boşuna ateş etmek suçtur; tanıklar kanuna koşar.', 'Sıcakta ya da soğukta bitkin düşünce elin titrer, nişan {{#:c.SURV.STAGE2_AIM}} kat dağılır.', 'Nişancılık yeteneği isabeti ve Odak süresini artırır.'],
        en: ['Firing in town for no reason is a crime; witnesses run to the law.', 'When heat or cold exhausts you, your hands shake and spread grows {{#:c.SURV.STAGE2_AIM}}×.', 'The Marksmanship skill improves accuracy and Focus duration.'],
      },
      rel: ['weapons', 'focus', 'wheel'],
    },
    {
      id: 'weapons', cat: 'basics', tags: ['weapon', 'buy', 'ammo', 'price'],
      title: { tr: 'Silahlar ve mermi', en: 'Weapons and ammo' },
      chip: { tr: 'Silahlar', en: 'Weapons' },
      q: {
        tr: ['silah nereden alınır', 'en iyi silah hangisi', 'mermi nereden alınır', 'yay nereden alınır', 'tüfek fiyatı'],
        en: ['where do I buy guns', 'what is the best weapon', 'where to buy ammo', 'where can I get a bow', 'rifle price'],
      },
      a: {
        tr: 'Silah ve mermi **silahçıda** satılır. Tabancalar {{$:weapons.cattleman.p}}–{{#:weapons.schofield.p}}, tüfekler {{$:weapons.repeater.p}}–{{#:weapons.rifle.p}}, av tüfeği {{$:weapons.shotgun.p}}, yay {{$:weapons.bow.p}} civarındadır. Demirci bıçak, birkaç dükkân da tabanca mermisi satar.',
        en: 'Guns and ammo are sold at the **gunsmith**. Revolvers cost about {{$:weapons.cattleman.p}}–{{#:weapons.schofield.p}}, rifles {{$:weapons.repeater.p}}–{{#:weapons.rifle.p}}, the shotgun {{$:weapons.shotgun.p}} and the bow {{$:weapons.bow.p}}. The blacksmith sells knives and a few shops sell revolver ammo.',
      },
      steps: {
        tr: [
          '**Tabancalar**: Drover ({{$:weapons.cattleman.p}}) ve daha güçlü Schofield ({{$:weapons.schofield.p}}). Düelloya girmek için tabanca gerekir.',
          '**Tüfekler**: Karabina ({{$:weapons.repeater.p}}), Plainsman ({{$:weapons.winchester.p}}) ve tek atımlık, çok güçlü Rolling Block ({{$:weapons.rifle.p}}). İri av için en iyisi Rolling Block.',
          '**Çift namlulu av tüfeği** ({{$:weapons.shotgun.p}}) yakında çok etkilidir.',
          '**Av yayı** ({{$:weapons.bow.p}}) sessizdir; av korkmaz. Oku silahçı ve tuzakçı satar, {{#:recipes.arrows.need.feather}} tüyden {{#:recipes.arrows.outAmmo.arrow}} ok da yapabilirsin.',
          '**Kement** ({{$:weapons.lasso.p}}) insanları ve hayvanları yakalar, **dinamit** silahçı ve kaçakçıda bulunur.',
        ],
        en: [
          '**Revolvers**: the Drover ({{$:weapons.cattleman.p}}) and the stronger Schofield ({{$:weapons.schofield.p}}). You need a revolver to accept a duel.',
          '**Rifles**: the Carbine Repeater ({{$:weapons.repeater.p}}), the Plainsman ({{$:weapons.winchester.p}}) and the single-shot, very powerful Rolling Block ({{$:weapons.rifle.p}}) — the best choice for big game.',
          'The **double-barrel shotgun** ({{$:weapons.shotgun.p}}) is deadly up close.',
          'The **hunting bow** ({{$:weapons.bow.p}}) is quiet, so game does not flee. Gunsmiths and trappers sell arrows; you can also craft {{#:recipes.arrows.outAmmo.arrow}} arrows from {{#:recipes.arrows.need.feather}} feathers.',
          'The **lasso** ({{$:weapons.lasso.p}}) catches people and animals; **dynamite** is sold by the gunsmith and the fence.',
        ],
      },
      tips: {
        tr: ['Ölen silahlı birinin silahı yere düşer; sende yoksa alırsın, varsa yalnız mermisini alırsın.'],
        en: ['When an armed person dies their gun drops; pick it up if you lack it, otherwise you only take the ammo.'],
      },
      rel: ['aim', 'hunting', 'lasso'],
    },
    {
      id: 'wheel', cat: 'basics', tags: ['wheel', 'weapon', 'controls'],
      title: { tr: 'Silah ve eşya çarkı', en: 'Weapon and item wheel' },
      chip: { tr: 'Çark', en: 'Wheel' },
      q: {
        tr: ['silah nasıl değiştirilir', 'silah nasıl seçilir', 'eşya nasıl kullanılır', 'çark nasıl açılır'],
        en: ['how do I switch weapons', 'how to equip a gun', 'how to use an item', 'how to open the wheel'],
      },
      a: {
        tr: '[[Tab]]’ı basılı tut: çark açılır. Fareyi istediğin yuvaya götürüp bırakınca o silah ele alınır. [[Tab]]’a kısa basmak yumrukla son silahın arasında geçer. Çarkın ikinci sayfası **Eşyalar**dır; yiyecek ve ilaçları buradan kullanırsın.',
        en: 'Hold [[Tab]] to open the wheel. Move the mouse to a slot and let go to equip that weapon. A quick tap of [[Tab]] swaps between your fists and your last weapon. The second page is **Items**, where you use food and medicine.',
      },
      steps: {
        tr: [
          '[[Tab]] basılı, fareyle bir yuva seç ve bırak.',
          '[[Q]] / [[E]] sayfa değiştirir: Silahlar ve Eşyalar.',
          'Fare tekerleği ya da [[←]] [[→]] aynı yuvadaki silahlar arasında geçer.',
          'Eşyalar sayfasında sol tık seçili eşyayı kullanır.',
        ],
        en: [
          'Hold [[Tab]], point at a slot with the mouse and let go.',
          '[[Q]] / [[E]] switch pages: Weapons and Items.',
          'The mouse wheel or [[←]] [[→]] cycle through weapons in the same slot.',
          'On the Items page, left-click uses the selected item.',
        ],
      },
      tips: {
        tr: ['Kolda L1 basılı tut ve sağ analogla seç; R1 sayfa değiştirir, ✕ eşya kullanır.', 'Acele edince [[T]] en uygun yiyeceği ya da ilacı kendisi kullanır.'],
        en: ['On a controller hold L1 and pick with the right stick; R1 switches pages and ✕ uses an item.', 'In a hurry, [[T]] picks the best food or medicine for you.'],
      },
      rel: ['aim', 'weapons', 'health'],
    },
    {
      id: 'focus', cat: 'basics', tags: ['focus', 'aim', 'shoot'],
      title: { tr: 'Odak (zamanı yavaşlatma)', en: 'Focus (slowing time)' },
      chip: { tr: 'Odak', en: 'Focus' },
      q: {
        tr: ['odak nasıl kullanılır', 'zaman nasıl yavaşlatılır', 'odak çubuğu nasıl dolar', 'dead eye'],
        en: ['how do I use focus', 'how to slow down time', 'how to refill focus', 'dead eye'],
      },
      a: {
        tr: 'Silahla nişan alırken [[Alt]]’a bas: zaman %35 hızına iner ve hedefleri rahatça vurursun. Açmak için Odak çubuğunun 12’nin üstünde olması gerekir.',
        en: 'While aiming a gun press [[Alt]]: time drops to 35% speed so you can pick your targets. The Focus bar must be above 12 to start it.',
      },
      steps: {
        tr: [
          'Sağ tıkla nişan al, [[Alt]]’a bas (kolda R3).',
          'Odak açıkken çubuk hızla biter; nişanı bırakınca ya da çubuk bitince kapanır.',
          'Kapalıyken çubuk yavaş yavaş dolar.',
          'Çubuğun içindeki çekirdek zamanla azalır; kahve, tütün, sigara, puro, yılan yağı ve adaçayı onu doldurur.',
        ],
        en: [
          'Aim with right-click and press [[Alt]] (R3 on a controller).',
          'The bar drains fast while Focus is on; it ends when you stop aiming or the bar runs out.',
          'When off, the bar refills slowly.',
          'The core inside the bar slowly shrinks over time; coffee, tobacco, cigarettes, cigars, snake oil and sage top it up.',
        ],
      },
      tips: {
        tr: ['Kilisede günde bir kez dua etmek de çekirdeği doldurur.', '**{{n:achievements.longshot}}** başarımı: {{n:achievements.longshot.perk}}.'],
        en: ['Praying at a church once a day also fills the core.', '**{{n:achievements.longshot}}** achievement: {{n:achievements.longshot.perk}}.'],
      },
      rel: ['aim', 'medicine', 'achievements'],
    },
    {
      id: 'time', cat: 'basics', tags: ['time', 'aging'],
      title: { tr: 'Zaman, gün ve yıl', en: 'Time, days and years' },
      chip: { tr: 'Zaman', en: 'Time' },
      q: {
        tr: ['bir gün kaç dakika', 'oyunda zaman nasıl geçer', 'bir yıl kaç gün', 'saat kaç saniye'],
        en: ['how long is a day', 'how does time pass', 'how many days in a year', 'how long is an hour'],
      },
      a: {
        tr: 'Oyunda bir saat yaklaşık **{{#:d.hourSec}} gerçek saniye**, bir gün yaklaşık **{{#:d.dayMin}} dakika** sürer. Bir yılın kaç gün süreceğini yeni hayatta seçtiğin **yaşlanma hızı** belirler.',
        en: 'One in-game hour lasts about **{{#:d.hourSec}} real seconds** and a day about **{{#:d.dayMin}} minutes**. How many days make a year depends on the **aging pace** you choose for a new life.',
      },
      steps: {
        tr: [
          'Yaşlanma hızı: Yavaş (yıl {{#:c.LIFE_PACES.0.dpy}} gün), Normal ({{#:c.LIFE_PACES.1.dpy}} gün), Hızlı ({{#:c.LIFE_PACES.2.dpy}} gün).',
          'Eski kayıtlarda yaşın ve mevsim yerinde kalır; yeni yıl uzunluğu sıradaki yılbaşında başlar.',
          'Oyun {{#:c.START_YEAR}} yılında başlar; dünya ve kasabalar yıllar içinde değişir.',
          'Uyurken zaman hızlı akar; açlık ve susuzluk uykuda yarı hızda azalır.',
          'Saat ve hava sağ üstteki gün kadranındadır.',
        ],
        en: [
          'Aging pace: Slow (a year is {{#:c.LIFE_PACES.0.dpy}} days), Normal ({{#:c.LIFE_PACES.1.dpy}} days), Fast ({{#:c.LIFE_PACES.2.dpy}} days).',
          'In older saves your age and the season stay as they were; the new year length starts at the next New Year.',
          'The game starts in {{#:c.START_YEAR}}; the world and its towns change over the years.',
          'Time flies while you sleep; hunger and thirst drop at half speed in your sleep.',
          'The clock and weather are on the day dial in the top-right corner.',
        ],
      },
      tips: {
        tr: ['Dükkânlar gece kapanır; pazar sabahı kasaba kiliseye gider.'],
        en: ['Shops close at night; on Sunday mornings the town goes to church.'],
      },
      rel: ['aging', 'sleep', 'towns'],
    },
    {
      id: 'save', cat: 'basics', tags: ['save'],
      title: { tr: 'Kaydetme ve kayıt yükleme', en: 'Saving and loading' },
      chip: { tr: 'Kayıt', en: 'Saving' },
      q: {
        tr: ['oyun nasıl kaydedilir', 'kayıt nasıl yüklenir', 'otomatik kayıt ne zaman', 'kaydım açılmıyor', 'kayıt silindi geri getirme', 'kaydı başka cihaza taşıma'],
        en: ['how do I save', 'how to load a save', 'when does it autosave', 'my save will not load', 'restore a deleted save', 'move my save to another device'],
      },
      a: {
        tr: 'Oyun **kendiliğinden kaydeder**: her yeni günde, uyuyunca ve oynarken 4 dakikada bir. Elle kaydetmek için **duraklat menüsü**nü, **çanta**yı, **evindeki yatağı** ya da kamp menüsünü kullan.',
        en: 'The game **autosaves** every new day, when you sleep and every 4 minutes of play. To save by hand use the **pause menu**, your **satchel**, the **bed at your home** or the camp menu.',
      },
      steps: {
        tr: [
          '3 kayıt yuvası vardır; her yuva ayrı bir hayattır.',
          'Her yuvada bir otomatik, bir de elle alınmış kayıt tutulur.',
          'Ana menüde **Devam Et** en yeni kaydı açar; **Kayıt Yükle**’de ikisinden istediğini seçersin.',
          '**Kayıt Yükle → Yedekler** eski bir hâle döndürür, silinen yuvayı bir süre geri getirebilir.',
          'Başka cihaza taşımak için **Yedekler → Dosyaya Aktar**, öbür cihazda boş yuvada **Dosyadan Al**.',
        ],
        en: [
          'There are 3 save slots; each slot is a separate life.',
          'Each slot keeps one autosave and one manual save.',
          '**Continue** on the main menu opens the newest save; in **Load Game** you can pick either one.',
          '**Load Game → Backups** goes back to an earlier state and can restore a deleted slot for a while.',
          'To move to another device use **Backups → Export to File**, then **Import File** on an empty slot there.',
        ],
      },
      tips: {
        tr: ['Aranırken 4 dakikalık otomatik kayıt alınmaz.', '**Tek Hayat** zorluğunda yalnız otomatik kayıt vardır ve ölünce yuva silinir.'],
        en: ['The 4-minute autosave is skipped while you are wanted.', 'On **One Life** difficulty there is only an autosave, and the slot is deleted when you die.'],
      },
      rel: ['death', 'newgame', 'camp'],
    },
    {
      id: 'satchel', cat: 'basics', tags: ['satchel', 'chest', 'sell'],
      title: { tr: 'Çanta, eşya sınırı ve sandık', en: 'Satchel, item limits and the chest' },
      chip: { tr: 'Çanta', en: 'Satchel' },
      q: {
        tr: ['çantam doldu', 'çantada yer yok', 'eşyalarımı nerede saklarım', 'çanta nasıl açılır', 'kaç tane taşıyabilirim'],
        en: ['my satchel is full', 'no room in satchel', 'where can I store items', 'how to open the satchel', 'how many can I carry'],
      },
      a: {
        tr: '[[I]] çantayı açar. Çantada her eşya türünün **kendi sınırı** vardır: aletlerden birer tane, yiyecekten genelde {{#:items.beans.max}}, etten {{#:items.raw_game.max}}, bitkiden {{#:items.ginseng.max}} taşırsın. Sınır dolunca yenisi alınmaz; fazlasını **evindeki sandığa** koy ya da sat.',
        en: '[[I]] opens the satchel. Each item type has **its own limit**: one of each tool, usually {{#:items.beans.max}} of a food, {{#:items.raw_game.max}} of meat, {{#:items.ginseng.max}} of an herb. Once a limit is reached no more fit; put the rest in **your home’s chest** or sell it.',
      },
      steps: {
        tr: [
          'Çantadan eşya kullanır, inceler ve elle kayıt alırsın.',
          'Sandık evinde, kurduğun yapıda ve malikanededir: **Çantadan Koy** / **Sandıktan Al**.',
          'Büyük postlar ve leşler çantaya sığmaz; omzunda ya da eyerde taşınır.',
          'Silahlar çantada değil, çarkta durur.',
        ],
        en: [
          'From the satchel you can use items, inspect them and make a manual save.',
          'Chests are in your home, your built house and the mansion: **Put From Satchel** / **Take From Chest**.',
          'Large pelts and carcasses do not fit in the satchel; carry them on your shoulder or saddle.',
          'Weapons live in the wheel, not the satchel.',
        ],
      },
      tips: {
        tr: ['Malikanede uşak tutarsan postları ve değerli eşyaları sandığa kendisi kaldırır.'],
        en: ['Hire a butler at the mansion and pelts and valuables get put away in the chest for you.'],
      },
      rel: ['property', 'trade', 'carry'],
    },
    {
      id: 'journal', cat: 'basics', tags: ['journal'],
      title: { tr: 'Günlük ve oyun içi Rehber', en: 'The Journal and in-game Guide' },
      chip: { tr: 'Günlük', en: 'Journal' },
      q: {
        tr: ['günlük nasıl açılır', 'bulduğum yerleri nerede görürüm', 'rehber nerede', 'yeteneklerimi nerede görürüm'],
        en: ['how to open the journal', 'where do I see what I discovered', 'where is the guide', 'where can I see my skills'],
      },
      a: {
        tr: '[[J]] Günlük’ü açar. Karakterin, yeteneklerin, başarımların, ilişkilerin, işletmelerin, kasabalar, keşiflerin ve oyunun el kitabı **Rehber** buradadır.',
        en: '[[J]] opens the Journal. Your character, skills, achievements, relationships, businesses, towns, discoveries and the game’s handbook, the **Guide**, live here.',
      },
      steps: {
        tr: [
          '**Karakter**: onur, nüfuz ve genel durum.',
          '**Yetenekler**, **Başarımlar**, **İstatistikler** ve **İlişkiler** sekmeleri.',
          '**İşlerim**: işletmeler, stoklar, pazar payları, bankalar ve malikane.',
          '**Kasabalar** (gelişimleri ve son haberler) ve **Keşifler** (bulduğun yerler ve sırada ne açılacağı).',
          '**Rehber**: kurallar ve sayılar konu konu anlatılır.',
        ],
        en: [
          '**Character**: honor, influence and overall status.',
          'The **Skills**, **Achievements**, **Statistics** and **Relationships** tabs.',
          '**Business**: your businesses, stock, market shares, banks and mansion.',
          '**Towns** (how each one is growing, plus recent news) and **Discoveries** (places you found and what unlocks next).',
          '**Guide**: the rules and numbers, topic by topic.',
        ],
      },
      tips: {
        tr: ['Yeni bir şeyle karşılaşınca çıkan ipucunun altında “Ayrıntılar: J Günlük → Rehber” yazar; o konu YENİ diye işaretlenir.'],
        en: ['When something new comes up, its hint ends with “Details: J Journal → Guide” and that topic is marked NEW.'],
      },
      rel: ['hud', 'skills', 'achievements'],
    },
    {
      id: 'hud', cat: 'basics', tags: ['hud', 'health', 'hunger', 'map'],
      title: { tr: 'Göstergeler, radar ve tehlike kartı', en: 'Meters, radar and the danger card' },
      chip: { tr: 'Göstergeler', en: 'Meters' },
      q: {
        tr: ['halkalar ne anlama geliyor', 'göstergeler kayboldu', 'sağ üstteki kart nedir', 'radar nasıl büyütülür', 'sayısal değerleri nasıl görürüm'],
        en: ['what do the rings mean', 'my meters disappeared', 'what is the card in the top right', 'how to enlarge the radar', 'how to see exact numbers'],
      },
      a: {
        tr: 'Sol alttaki radarın çevresinde can, dayanıklılık ve Odak ile açlık, susuzluk, uyku ve temizlik halkaları durur. Doluyken ve değişmezken sönerler; gerektiğinde yeniden görünürler.',
        en: 'Around the radar in the bottom-left are health, stamina and Focus, plus the hunger, thirst, sleep and cleanliness rings. They fade out while full and steady, and come back when needed.',
      },
      steps: {
        tr: [
          '[[N]]: radar büyür, bütün göstergelerin sayıları, hava, sıcaklık ve onur görünür.',
          'Her zaman görmek istersen **Ayarlar → Görüntü → Göstergeler: Her Zaman**.',
          'Can götüren bir durumda (zehir, susuzluk, sıcak…) sağ üstte **tehlike kartı** çıkar.',
          'Kart ne kadar süreceğini, bu gidişle ne kadar vaktin kaldığını ve çantandaki çareleri gösterir.',
        ],
        en: [
          '[[N]]: the radar grows and shows exact numbers for every meter, plus weather, temperature and honor.',
          'To always see them, set **Settings → Display → Meters: Always**.',
          'When something is draining your health (poison, thirst, heat…) a **danger card** appears in the top right.',
          'The card shows how long it will last, how much time you have at this rate and which items in your satchel help.',
        ],
      },
      tips: {
        tr: ['Bir ihtiyaç 20’nin altına düşünce halkası kırmızı yanıp söner.', 'Radarın kenarındaki işaretler haritadaki hedefini ve atını gösterir.'],
        en: ['A need ring flashes red below 20.', 'Markers on the radar’s rim point to your map target and your horse.'],
      },
      rel: ['health', 'map', 'settings'],
    },
    {
      id: 'map', cat: 'basics', tags: ['map', 'explore', 'travel'],
      title: { tr: 'Harita, işaretler ve yol tarifi', en: 'Map, pins and directions' },
      chip: { tr: 'Harita', en: 'Map' },
      q: {
        tr: ['haritaya nasıl işaret konur', 'en yakın doktoru nasıl bulurum', 'harita nasıl açılır', 'haritada yer nasıl bulunur', 'gps rotası'],
        en: ['how to place a map marker', 'how do I find the nearest doctor', 'how to open the map', 'how to find a place on the map', 'gps route'],
      },
      a: {
        tr: '[[M]] haritayı açar. Soldaki açıklamada bir türe (ör. Doktor) tıklarsan bildiğin **en yakın** yer işaretlenir ve yol tarifi çıkar. **Shift + tık** ile adını verdiğin bir işaret koyarsın.',
        en: '[[M]] opens the map. Click a type in the legend (e.g. Doctor) to mark the **nearest** one you know and get directions. **Shift + click** places a pin you can name.',
      },
      steps: {
        tr: [
          'Harita gezdikçe açılır; keşfetmediğin yerler eski kâğıt gibi taralı görünür.',
          'Aynı türe yeniden tıklamak bir sonraki yere geçer.',
          'Türlerin yanındaki gözle o türü haritada gizler ya da gösterirsin.',
          'İşaretler sağ üstteki listede durur (en çok {{#:c.MAP_PINS}}); sağ tık ya da × siler.',
          'Konum kartı hedefe yolu ve yaya, atla ya da faytonla süresini yazar.',
        ],
        en: [
          'The map reveals itself as you travel; unexplored areas look like hatched old paper.',
          'Clicking the same type again jumps to the next place.',
          'The eye icon next to each type hides or shows it on the map.',
          'Pins appear in the list at the top right (up to {{#:c.MAP_PINS}}); right-click or × removes one.',
          'The location card shows the route length and travel time on foot, on horseback or by carriage.',
        ],
      },
      tips: {
        tr: ['Genel mağazadaki **Bölge Haritası** ({{$:items.region_map.p}}) o kasabanın çevresini açar.', 'Deniz fenerine tırmanmak kıyı haritasını açar; dürbünle gördüğün yerler de işaretlenir.'],
        en: ['The **Regional Map** ({{$:items.region_map.p}}) from a general store reveals the area around that town.', 'Climbing a lighthouse reveals the coast; places you spot with binoculars get marked too.'],
      },
      rel: ['explore', 'binoculars', 'train'],
    },
    {
      /* map: makalenin içinde yakınlaştırılabilir dünya haritası gösterilir (assets/js/map.js, assets/data/map.js) */
      id: 'worldmap', cat: 'basics', tags: ['map', 'town', 'explore'], map: true,
      title: { tr: 'Dünya haritası', en: 'World map' },
      chip: { tr: 'Dünya haritası', en: 'World map' },
      q: {
        tr: ['dünya haritası', 'haritanın tamamı', 'büyük harita', 'harita görseli', 'kasabalar nerede', 'önemli yerler nerede', 'bütün harita'],
        en: ['world map', 'full map', 'whole map', 'big map', 'map image', 'where are the towns', 'where are the landmarks'],
      },
      a: {
        tr: 'Bütün dünya, oyunun kendi harita çiziminde. Sürükleyerek gez, tekerlekle ya da iki parmakla yakınlaştır; bir kasabaya ya da yere tıklayınca sayfası açılır. Haritada önce yalnız **kasabaların adları** görünür; keşfetmenin tadı kaçmasın diye öbür yerler **SPOILER** düğmesinin arkasındadır.',
        en: 'The whole world, drawn in the game’s own map style. Drag to move around, zoom with the wheel or two fingers; click a town or place to open its page. At first only **town names** are shown; to keep exploring fun, everything else sits behind the **SPOILER** button.',
      },
      stepsTitle: { tr: 'Haritayı okumak', en: 'Reading the map' },
      steps: {
        tr: [
          'Sol üstteki **SPOILER** düğmesi (ya da [[S]]) önemli yerleri, yol hikâyelerinin keşif noktalarını, mezarlıkları, çiftlikleri, haydut kamplarını ve satılık mülkleri açar; seçimin hatırlanır.',
          'Çift çizgi ana yol, kesikli çizgi patika, traversli siyah çizgi demiryoludur. Izgaranın her karesi iki mildir (uzaktan bakınca dört).',
          'Dünya **her hayatta aynıdır**: kasabalar, önemli yerler, haydut kampları (kırmızı), çiftlikler, yollar ve nehirler burada nerede görünüyorsa oyunda da oradadır.',
        ],
        en: [
          'The **SPOILER** button in the top-left (or [[S]]) reveals landmarks, the trail stories’ points of interest, cemeteries, farms, bandit camps and properties for sale; your choice is remembered.',
          'A double line is a main road, a dashed line is a trail and a black line with ties is the railroad. Each grid square is two miles (four when zoomed out).',
          'The world is **the same in every life**: towns, landmarks, bandit camps (red), farms, roads and rivers are in the game exactly where you see them here.',
        ],
      },
      tips: {
        tr: ['Oyunda haritayı [[M]] ile açarsın; orada yalnızca gezdiğin yerler görünür.'],
        en: ['In the game, [[M]] opens the map; it only shows the places you have explored.'],
      },
      rel: ['map', 'explore', 'trails', 'towns'],
    },
    {
      id: 'start', cat: 'basics', tags: ['newgame', 'money'],
      title: { tr: 'İlk günler: nereden başlamalı', en: 'The first days: where to begin' },
      chip: { tr: 'İlk günler', en: 'First days' },
      q: {
        tr: ['oyuna yeni başladım ne yapmalıyım', 'ilk ne yapmalıyım', 'nereden başlamalıyım', 'yeni başlayanlar için ipuçları', 'başta nasıl para kazanırım', 'ilk gün ne yapılır'],
        en: ['I just started what should I do', 'what to do first', 'where do I begin', 'beginner tips', 'how to make money early', 'first day guide'],
      },
      a: {
        tr: 'Harlow’un dışındaki çiftlikte {{$:start.money}} ve yaşlı bir kısrakla başlarsın. Önce kasabaya uğra: ucuz yiyecek ve bir **uyku tulumu** ({{$:items.bedroll.p}}) al. Sonra çevrede **avlan**, postları ve eti kasaba sat; ilk paran buradan gelir.',
        en: 'You start on a farm outside Harlow with {{$:start.money}} and an old mare. Ride into town first: buy cheap food and a **bedroll** ({{$:items.bedroll.p}}). Then **hunt** nearby and sell the pelts and meat to the butcher; that is your first income.',
      },
      steps: {
        tr: [
          'Mataran yanında: kuyudan, çeşmeden ya da nehirden doldur. En ucuz tok tutan yiyecek [{{n:items.beans}}](#/a/item-beans) ({{$:items.beans.p}}).',
          'Harlow yakınında geyik, tavşan ve pronghorn çoktur; tabancayla yaklaşarak vur, [[Q]]’yu basılı tutarak derisini yüz.',
          'Avdan hoşlanmazsan kasabalardaki **vardiyalar** ($1–3) ve **ot toplamak** da para getirir.',
          'Gece dışarıda kalırsan kamp kur ([[B]]) ya da otelde oda tut ({{$:svc.room}}).',
          'Biriken parayla önce daha güçlü bir silah ([{{n:weapons.repeater}}](#/a/weapon-repeater), {{$:weapons.repeater.p}}), sonra daha iyi bir at ([{{n:horses.morgan}}](#/a/horse-morgan), {{$:horses.morgan.p}}) al.',
        ],
        en: [
          'You carry a canteen: fill it at a well, a pump or a river. The cheapest filling food is [{{n:items.beans}}](#/a/item-beans) ({{$:items.beans.p}}).',
          'Deer, rabbits and pronghorn are common around Harlow; get close with your revolver, then hold [[Q]] to skin.',
          'If you don’t like hunting, **shifts** in town ($1–3) and **gathering herbs** also pay.',
          'If night catches you outside, make camp ([[B]]) or rent a hotel room ({{$:svc.room}}).',
          'With your savings, first buy a stronger gun ([{{n:weapons.repeater}}](#/a/weapon-repeater), {{$:weapons.repeater.p}}), then a better horse ([{{n:horses.morgan}}](#/a/horse-morgan), {{$:horses.morgan.p}}).',
        ],
      },
      tips: {
        tr: ['Paranı bankaya yatır: ölünce kaybolmaz.', 'Kasaba içinde silah çekme; ilk günlerde aranmak pahalıya patlar.'],
        en: ['Keep your money in the bank: you don’t lose it when you die.', 'Don’t draw a gun in town; being wanted in the first days gets expensive.'],
      },
      rel: ['money', 'hunting', 'hunger', 'camp'],
    },
    {
      id: 'newgame', cat: 'basics', tags: ['newgame', 'difficulty', 'aging'],
      title: { tr: 'Yeni hayat: karakter, zorluk ve yaşlanma hızı', en: 'New life: character, difficulty and aging pace' },
      chip: { tr: 'Yeni hayat', en: 'New life' },
      q: {
        tr: ['karakter nasıl oluşturulur', 'tek hayat nedir', 'zorluk seçenekleri', 'hikayesiz oynanır mı', 'geçmiş seçebilir miyim', 'oyuna nerede başlıyorum'],
        en: ['how to create a character', 'what is one life', 'difficulty options', 'can I play without the story', 'can I pick a background', 'where do I start the game'],
      },
      a: {
        tr: 'Karakterini dört adımda kurarsın: Kimlik, Görünüm, Kıyafet ve Yolculuk. Zorluk, yaşlanma hızı ve hikâye **Yolculuk** adımındadır. Geçmiş seçilmez: herkes **Harlow** yakınındaki çiftlikte, {{$:start.money}} ve yaşlı bir kısrakla başlar.',
        en: 'You build a character in four steps: Identity, Appearance, Clothing and Journey. Difficulty, aging pace and the story are on the **Journey** step. There is no background to pick: everyone starts on the farm near **Harlow** with {{$:start.money}} and an old mare.',
      },
      steps: {
        tr: [
          '**Normal**: ölünce doktor kurtarır, paran azalır. **Tek Hayat**: ölünce kayıt silinir.',
          '**Yaşlanma**: bir yıl Yavaş’ta {{#:c.LIFE_PACES.0.dpy}}, Normal’de {{#:c.LIFE_PACES.1.dpy}}, Hızlı’da {{#:c.LIFE_PACES.2.dpy}} oyun günüdür.',
          '**Hikâye**: Kapalı seçersen hikâyesiz, serbest bir hayat başlar.',
          'Yanındakiler: {{n:weapons.knife}}, {{n:weapons.lasso}}, {{n:weapons.cattleman}}, matara ve birkaç günlük yiyecek.',
        ],
        en: [
          '**Normal**: when you die a doctor saves you and it costs money. **One Life**: when you die the save is deleted.',
          '**Aging**: a year lasts {{#:c.LIFE_PACES.0.dpy}} in-game days on Slow, {{#:c.LIFE_PACES.1.dpy}} on Normal and {{#:c.LIFE_PACES.2.dpy}} on Fast.',
          '**Story**: choose Off to live freely without the story.',
          'You carry: {{n:weapons.knife}}, {{n:weapons.lasso}}, {{n:weapons.cattleman}}, a canteen and a few days of food.',
        ],
      },
      tips: {
        tr: ['Hikâye açıkken de görev listesi ve zorunlu adım yoktur; istediğin gibi yaşarsın.'],
        en: ['Even with the story on there is no quest list and nothing is mandatory; live as you like.'],
      },
      rel: ['start', 'death', 'aging', 'save'],
    },
    {
      id: 'unlocks', cat: 'basics', tags: ['influence'],
      title: { tr: 'İlerledikçe açılanlar', en: 'What unlocks as you progress' },
      chip: { tr: 'Açılanlar', en: 'Unlocks' },
      q: {
        tr: ['özellikler ne zaman açılır', 'toptancı neden mal satmıyor', 'neden koruma tutamıyorum', 'malikane neden satılmıyor', 'yeni açıldı ne demek', 'terzi neden sipariş almıyor'],
        en: ['when do features unlock', 'why will the wholesaler not sell to me', 'why can I not hire guards', 'why is the mansion not for sale', 'what does newly unlocked mean', 'why does the tailor not take orders'],
      },
      a: {
        tr: 'Hayatta kalma, av, iş, silah, yolculuk, soygun, ilk dükkân, arsa ve ev **baştan açıktır**. Bazı büyük işler ise sırası gelince açılır ve **Yeni Açıldı** diye bildirilir. Açılan bir daha kapanmaz.',
        en: 'Survival, hunting, jobs, guns, travel, robbery, your first shop, lots and homes are **open from the start**. A few bigger things open when their time comes and are announced as **Newly Unlocked**. What is unlocked never locks again.',
      },
      steps: {
        tr: [
          '**{{n:unlocks.post}}**: {{n:unlocks.post.how}} {{n:unlocks.post.what}}',
          '**{{n:unlocks.trade}}**: {{n:unlocks.trade.how}} {{n:unlocks.trade.what}}',
          '**{{n:unlocks.gang}}**: {{n:unlocks.gang.how}} {{n:unlocks.gang.what}}',
          '**{{n:unlocks.rivals}}**: {{n:unlocks.rivals.how}} {{n:unlocks.rivals.what}}',
          '**{{n:unlocks.lux}}**: {{n:unlocks.lux.how}} {{n:unlocks.lux.what}}',
          '**{{n:unlocks.guards}}**: {{n:unlocks.guards.how}} {{n:unlocks.guards.what}}',
          '**{{n:unlocks.bank}}**: {{n:unlocks.bank.how}} {{n:unlocks.bank.what}}',
          '**{{n:unlocks.oil}}**: {{n:unlocks.oil.how}} {{n:unlocks.oil.what}}',
          '**{{n:unlocks.car}}**: {{n:unlocks.car.how}} {{n:unlocks.car.what}}',
        ],
        en: [
          '**{{n:unlocks.post}}**: {{n:unlocks.post.how}} {{n:unlocks.post.what}}',
          '**{{n:unlocks.trade}}**: {{n:unlocks.trade.how}} {{n:unlocks.trade.what}}',
          '**{{n:unlocks.gang}}**: {{n:unlocks.gang.how}} {{n:unlocks.gang.what}}',
          '**{{n:unlocks.rivals}}**: {{n:unlocks.rivals.how}} {{n:unlocks.rivals.what}}',
          '**{{n:unlocks.lux}}**: {{n:unlocks.lux.how}} {{n:unlocks.lux.what}}',
          '**{{n:unlocks.guards}}**: {{n:unlocks.guards.how}} {{n:unlocks.guards.what}}',
          '**{{n:unlocks.bank}}**: {{n:unlocks.bank.how}} {{n:unlocks.bank.what}}',
          '**{{n:unlocks.oil}}**: {{n:unlocks.oil.how}} {{n:unlocks.oil.what}}',
          '**{{n:unlocks.car}}**: {{n:unlocks.car.how}} {{n:unlocks.car.what}}',
        ],
      },
      tips: {
        tr: ['Sıradakini ve ne kadar kaldığını **Günlük → Keşifler**’de görürsün.'],
        en: ['See what is next and how far along you are in **Journal → Discoveries**.'],
      },
      rel: ['influence', 'business', 'crafting', 'mansion'],
    },
    {
      id: 'skills', cat: 'basics', tags: ['skills'],
      title: { tr: 'Yetenekler', en: 'Skills' },
      chip: { tr: 'Yetenekler', en: 'Skills' },
      q: {
        tr: ['yetenekler nasıl gelişir', 'seviye nasıl atlanır', 'güç yeteneği ne işe yarar', 'karizma nasıl artar'],
        en: ['how do skills improve', 'how do I level up', 'what does strength do', 'how to raise charisma'],
      },
      a: {
        tr: '7 yetenek vardır ve **yaptıkça gelişirler**: ateş ettikçe Nişancılık, avladıkça Avcılık, çalıştıkça Güç artar. Seviyelerini **Günlük → Yetenekler**’de görürsün.',
        en: 'There are 7 skills and they **improve by doing**: shooting raises Marksmanship, hunting raises Hunting, working raises Strength. See them in **Journal → Skills**.',
      },
      steps: {
        tr: [
          '**Nişancılık**: isabet ve Odak süresi.',
          '**Avcılık**: post kalitesi ve gizlilik; yüksek seviyede ek post çıkabilir.',
          '**Hayatta Kalma**: açlık ve susuzluk daha yavaş azalır, sıcağa ve soğuğa dayanırsın.',
          '**Binicilik**: atın hızı ve dayanıklılığı; yabani at evcilleştirme şansı.',
          '**Ticaret**: alım-satım fiyatları. **Karizma**: ilişkiler ve onur kazanımı. **Güç**: yakın dövüş ve iş verimi.',
        ],
        en: [
          '**Marksmanship**: accuracy and Focus duration.',
          '**Hunting**: pelt quality and stealth; at high levels you may get an extra pelt.',
          '**Survival**: hunger and thirst drop slower, and you handle heat and cold better.',
          '**Riding**: horse speed and stamina, plus your chance to tame wild horses.',
          '**Trade**: buying and selling prices. **Charisma**: relationships and honor gain. **Strength**: melee and job output.',
        ],
      },
      tips: {
        tr: ['**{{n:achievements.age30}}** başarımı: {{n:achievements.age30.perk}}.'],
        en: ['**{{n:achievements.age30}}** achievement: {{n:achievements.age30.perk}}.'],
      },
      rel: ['achievements', 'jobs', 'hunting'],
    },
    {
      id: 'achievements', cat: 'basics', tags: ['achievements', 'skills'],
      title: { tr: 'Başarımlar ve kazanımlar', en: 'Achievements and perks' },
      chip: { tr: 'Başarımlar', en: 'Achievements' },
      q: {
        tr: ['başarımlar ne işe yarar', 'kazanım nedir', 'perkler', 'tren bileti indirimi', 'dükkan indirimi nasıl alınır'],
        en: ['what do achievements do', 'what are perks', 'perks list', 'train ticket discount', 'how to get a shop discount'],
      },
      a: {
        tr: 'Oyunda 40’tan fazla başarım vardır ve çoğu **kalıcı bir kazanım** verir. Listeyi ve ilerlemeni **Günlük → Başarımlar**’da görürsün.',
        en: 'There are over 40 achievements and most give a **permanent perk**. See the list and your progress in **Journal → Achievements**.',
      },
      steps: {
        tr: [
          '**{{n:achievements.towns}}**: {{n:achievements.towns.perk}}.',
          '**{{n:achievements.rich}}**: {{n:achievements.rich.perk}}.',
          '**{{n:achievements.tycoon}}**: {{n:achievements.tycoon.perk}}.',
          '**{{n:achievements.hunt25}}**: {{n:achievements.hunt25.perk}}. **{{n:achievements.tamer}}**: {{n:achievements.tamer.perk}}.',
          '**{{n:achievements.saint}}**: {{n:achievements.saint.perk}}. **{{n:achievements.home}}**: {{n:achievements.home.perk}}.',
        ],
        en: [
          '**{{n:achievements.towns}}**: {{n:achievements.towns.perk}}.',
          '**{{n:achievements.rich}}**: {{n:achievements.rich.perk}}.',
          '**{{n:achievements.tycoon}}**: {{n:achievements.tycoon.perk}}.',
          '**{{n:achievements.hunt25}}**: {{n:achievements.hunt25.perk}}. **{{n:achievements.tamer}}**: {{n:achievements.tamer.perk}}.',
          '**{{n:achievements.saint}}**: {{n:achievements.saint.perk}}. **{{n:achievements.home}}**: {{n:achievements.home.perk}}.',
        ],
      },
      tips: {
        tr: ['**{{n:achievements.gold}}**: {{n:achievements.gold.perk}}. **{{n:achievements.fisher}}**: {{n:achievements.fisher.perk}}.'],
        en: ['**{{n:achievements.gold}}**: {{n:achievements.gold.perk}}. **{{n:achievements.fisher}}**: {{n:achievements.fisher.perk}}.'],
      },
      rel: ['skills', 'money', 'honor'],
    },

    {
      id: 'touch', cat: 'basics', tags: ['device', 'controls'],
      title: { tr: 'Telefon, tablet ve tarayıcıda oynamak', en: 'Playing on phones, tablets and in the browser' },
      chip: { tr: 'Telefon ve tablet', en: 'Phone and tablet' },
      q: {
        tr: ['telefonda oynanır mı', 'tablette nasıl oynanır', 'dokunmatik kontroller', 'tarayıcıda oynamak', 'web sürümü var mı', 'telefonda oyun kasıyor'],
        en: ['can I play on my phone', 'how to play on a tablet', 'touch controls', 'play in the browser', 'is there a web version', 'the game lags on my phone'],
      },
      a: {
        tr: 'Oyun tarayıcıda da açılır ve telefonla tablette **dokunmatik kontrollerle** oynanır. Ekrana ilk dokunuşta düğmeler belirir. Sol yarıda sürükleyerek yürürsün, sağ yarıda sürükleyerek kamerayı döndürürsün.',
        en: 'The game also runs in the browser and can be played on phones and tablets with **touch controls**. The buttons appear the first time you touch the screen. Drag on the left half to walk and on the right half to turn the camera.',
      },
      steps: {
        tr: [
          'Telefonu **yatay** tut. Çubuğu halkanın dışına itersen koşarsın; çubuk yarısına **iki kez dokunursan** kendiliğinden ilerler.',
          '**Ateş**’e dokun: işaretli hedefe tek atış. **Ateş’i sürükle:** nişan alırsın, bırakınca ateş eder. Basılı tut: seri atış.',
          '**Silah**’a kısa dokun: son silah ya da yumruk. Basılı tut: çark açılır, aynı parmakla seçip bırakırsın.',
          '**Etkileşim** ve **İş** düğmelerinde o an yapılacak iş yazar.',
          'Radara dokununca harita açılır; haritada iki parmakla yakınlaştırırsın.',
          'Düğmelerin yeri, boyu ve solak düzen: **Ayarlar → Kontroller**.',
        ],
        en: [
          'Hold the phone in **landscape**. Push the stick past the ring to run; **double-tap** the stick half to keep moving on your own.',
          'Tap **Fire**: one shot at the marked target. **Drag Fire:** you aim, and it shoots when you let go. Hold: rapid fire.',
          'Tap **Weapon**: last weapon or fists. Hold it: the wheel opens; pick with the same finger and let go.',
          'The **Interact** and **Work** buttons show what they will do right now.',
          'Tap the radar to open the map; pinch to zoom.',
          'Button positions, size and the left-handed layout: **Settings → Controls**.',
        ],
      },
      tips: {
        tr: ['Klavye, fare ya da oyun kolu kullanmaya başlayınca dokunmatik düğmeler gizlenir.', 'Tarayıcıda ana ekrana ekleyince oyun tam ekran açılır.'],
        en: ['The touch buttons hide as soon as you use a keyboard, mouse or controller.', 'Add the game to your home screen from the browser to open it in full screen.'],
      },
      rel: ['controls', 'graphics', 'settings'],
    },
  ];
  if (typeof module === 'object' && module.exports) module.exports = A;
  else (root.WIKI_ARTICLES = root.WIKI_ARTICLES || []).push(...A);
})(typeof self !== 'undefined' ? self : this);
