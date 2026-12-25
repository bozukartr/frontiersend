# Frontier's End Wiki

**Frontier's End** oyununun rehberi. Oyuncu takıldığı şeyi kendi cümlesiyle yazar (“200 dolarım var hangi atı
alayım”, “karnım acıktı napıcam”, “how many shots to kill a bear”), rehber soruyu anlar ve cevabı oyunun
verisinden hesaplayıp çizimiyle gösterir. Yapay zekâ servisi, sunucu ya da internet bağlantısı kullanılmaz; her şey
tarayıcıda çalışır.

Yayın adresi (GitHub Pages açıldıktan sonra): **https://bozukartr.github.io/frontiersend/**

Oyunun kendisi `bozukartr/dustbound` deposundadır; oyunun ana menüsündeki **Wiki** düğmesi bu sayfayı
oyunun diliyle (`?lang=tr` ya da `?lang=en`) açar.

## Neler var?

- **Ana sayfa**: 1890'ların posta kataloğu gibi basılmış bir kapak; büyük arama kutusu, dört örnek soru
  (**Başka sorular** ile değişir) ve dokuz bölüm: Silahlar, Atlar, Hayvanlar, Eşyalar, Kasabalar, Harita, Tuşlar,
  Tüm konular, Hikâye.
- **Soruyu anlayan arama**: soru yazılırken cevabı ve tamamlanmış sorular listede belirir. Cevap bir cümle ve bir
  karttır:

  | Soru | Kart |
  | --- | --- |
  | “mustang mi morgan mı” | iki atın yan yana karşılaştırması |
  | “200 dolarım var hangi atı alayım” | kaydırıcıyla değişen bütçe listesi |
  | “ayı kaç mermide ölür” | atış çizelgesi (her isabet bir kurşun deliği) |
  | “harlowdan longhorna nasıl giderim” | haritada çizilen yol; tren, posta arabası ve kendi atın için bilet |
  | “puma nerede yaşar” | yaşam alanı boyanmış harita |
  | “bandaj nasıl yapılır” | malzemeleriyle tarif |
  | “1000 dolar için kaç ayı postu satmam lazım” | hesap pusulası |
  | “uçabilir miyim”, “longhornda banka var mı” | Evet / Hayır damgası |

- **Devam soruları**: “ayı nerede yaşar” sorusundan sonra “peki kaç mermide ölür” yazmak yeter. Cevabın altında
  sırada sorulabilecekler durur; önerilen her soru önce motora sorulur, cevabı olmayan önerilmez.
- **Etkileşimli sayfalar**:
  - `#/weapons`: iki silahı yan yana karşılaştırma; seçilen hayvanın hangi silahla kaç isabette devrildiği
    (Nişancılık yeteneği kaydırıcısıyla, oyunun hasar kuralı);
  - `#/horses`: yedi at cinsinin 5, 10 ve 40 millik yarışı (oyundaki dörtnal, tırıs ve dayanıklılık kuralları),
    don renkleri ve özellikleri;
  - `#/animals`: arazi seçilince haritada o arazi ve orada yaşayanlar;
  - `#/items`: çizimli eşya kataloğu; türe göre süzme, ada göre bulma, fiyata ya da ada göre sıralama;
  - `#/towns`: aranan yapılar seçilince hepsini barındıran kasabalar haritada;
  - `#/keys`: klavye, fare ve oyun kolu çizimi; tuşa tıklayınca (ya da gerçek tuşa basınca) ne yaptığı yazar;
  - `#/map/harlow..longhorn`: haritanın üstünde yol planlayıcı.
- **Çizimler**: eşya ve silahlar oyunun kendi arayüz çizimleridir; hayvan ve at portreleri oyunun 3B
  modellerinden aynı çizgiyle üretilir (oyun deposu: `node tools/wiki-art.js`).
- **Yaşayan kasaba** (`articles-town.js`): kasabalı aileler ve yaşlanma, düğün ve cenaze, yayılan haber, komşu
  ricaları, panayır ve at yarışı, yangın ve kova zinciri, belediye başkanlığı, kasabalıların tepkileri. Saatler,
  ücretler ve ödüller oyunun verisinden gelir.
- **Oyun masaları**: poker (Texas Hold’em, Beş Kart), Yirmi Bir, bilardo ve dart kendi sayfalarındadır.
- **İki dil**: Türkçe ve İngilizce. Arayüz dili tarayıcıdan, `?lang=` parametresinden ya da sağ üstteki
  düğmeden seçilir ve hatırlanır. Soru hangi dildeyse cevap o dildedir; cevap açıkken dil düğmesine basılınca aynı
  sorunun cevabı öteki dilde yazılır.
- **Tüm konular**: kategorilere göre bütün başlıklar (`#/topics`); altında “Oyun verisi” bölümü.
- **Veri sayfaları**: 219 eşya, 9 silah, 7 at cinsi, 17 hayvan, 13 kasaba, 25 önemli yer ve 50 başarım için
  kısa bir giriş cümlesi ve bir bilgi tablosu: fiyatı, satıldığı yerler, nasıl bulunduğu (av, balık, toplama,
  tarif, iş, sandık), satınca kabaca ne getirdiği ve en iyi alıcıları, etkisi, hangi tariflerde kullanıldığı,
  hayvanın canı ve yaşadığı yerler, atın hızı ve dayanıklılığı, kasabanın binaları… “kinin nerede satılır”,
  “arap atı kaç para”, “bear pelt price” gibi sorular doğrudan bu sayfalara gider. Makalelerde kalın yazılan
  adlar (**Kinin**, **Mustang**) kendi sayfasına bağlanır.
- Açık ve koyu tema (sistem ayarını izler), telefon genişliğinde de düzgün.
- **Dünya haritası** (`#/map`, üst çubukta “Harita”): bütün dünya, oyunun kendi harita çiziminde; en yakın
  görünümde 12.288 × 12.288 piksel. Sürükleyerek, tekerlekle, iki parmakla, düğmelerle ya da klavyeyle (+ − 0, ok
  tuşları) gezilir, tam ekran açılır. Kasabalar, önemli yerler, yol hikâyelerinin keşif noktaları, mezarlıklar,
  çiftlikler, haydut kampları ve satılık mülkler iki dilde, tıklanabilir işaretlerdir; kasaba ve yer sayfalarında
  **Haritada göster** düğmesi o noktaya götürür (`#/map/town-harlow`).
- **Spoiler düğmesi**: haritada önce yalnız kasabaların adları görünür. Sol üstteki **SPOILER** düğmesi (ya da
  harita odaklıyken S tuşu) bütün keşif noktalarını açar; seçim tarayıcıda hatırlanır. "Haritada göster" ile
  gelinen yer spoiler kapalıyken de görünür; birden çok noktaya bağlı sayfalarda (yol hikâyeleri, mezarlıklar)
  hepsi vurgulanır.
- **Her alanda SPOILER**: oyunun sürprizini açan bilgi her sayfada kapalı gelir; **SPOILER** düğmesine basınca
  açılır, yeniden basınca (bölümlerde **Gizle**) kapanır. Kapalıyken metin bulanıktır, ekran okuyucudan gizlidir
  ve içindeki bağlantılara tıklanmaz; sayfa yenilenince yine kapalıdır. Arama sonuçlarının özetleri gizli metni
  göstermez (▒▒▒), ama gizli metin yine aranır. Kapalı gelenler:
  - eşya sayfalarında gizli kaynaklar: sandıklar, efsaneler ve Ashcombe yadigârlarının yerleri (avlanma, balık,
    toplama, tarif, iş gibi sıradan kaynaklar açık);
  - önemli yer sayfalarında yerin içindekiler (sandık ve satılanlar);
  - Efsaneler makalesinde her efsanenin adı, yöresi ve vakti; Hazine makalesinde koleksiyon eşyalarının yeri;
    Keşif makalesinde önemli yerlerin listesi; Kulüp makalesinde koleksiyoncu Cornelius Ashcombe;
  - Tüm konular sayfasında önemli yerlerin ve Ashcombe yadigârlarının listesi.
- **Hikâye** (`#/story`): “Geriye Kalan İsim”in tamamı, on bir bölümde: açılış filmi, 1876 yazı, kişiler, izler,
  haritada olmayan kasaba, kanıtlar, beş imza, final, finalden sonra, Uzaktan Gelen Ses'in bütün cümleleri ve
  hikâye başarımları. Bölümlerin hepsi kapalı gelir; her birinin kendi **SPOILER** düğmesi vardır, **Hepsini aç**
  ile birlikte açılır. Kapalıyken sayfada hiçbir ad ya da ayrıntı görünmez, arama önerileri de ele vermez.
  Konuşmalar, kâğıtlar, defter notları ve seçimlerin sonuçları oyundaki sözlerle yazılıdır; seçeneklere basınca
  o seçimin cevabı ve sonucu görünür. **Erkek / Kadın** düğmesi sözleri karakterine göre değiştirir. Hikâye soruları
  aramada da cevaplanır (“Silas kim”, “küçük mezar kimin”, “final nasıl açılır”), cevap SPOILER düğmesinin arkasında gelir.
  - **Hikâye Filmi** (`#/story/movie`): oyunun bütün sinematikleri, açılıştan son kışa, tek parça bir film olarak;
    bölüm düğmeleri ve Türkçe / İngilizce altyazısı vardır, sesler Türkçedir. Telefonda
    altyazı videonun altındaki satırda akar. SPOILER düğmesinin arkasında kapalı gelir, oynatılmadan indirilmez. Film
    oyundan çekilir (dustbound: `tools/story-film/`).
- Öteki makalelerin metinleri oyunun kurallarına dayanır ama oyundan birebir alınmamış, sadeleştirilmiştir.

## Dünya haritası nasıl üretilir?

Oyun deposunda `node tools/wiki-map.js` (wiki deposu oyunun yanında klonlu olmalı; `--root <klasör>`, `--scale`,
`--quality`). Araç oyunu başsız tarayıcıda açar, oyunun tek haritasını (`js/world.json`) yükler ve oyunun harita
çizimiyle (kâğıt dokusu, kıyı mürekkebi, eş yükselti çizgileri, binalar, yollar, patikalar, demiryolları, mil
ızgarası, bölge adları) döşemeler hâlinde çizer:

- `assets/map/<düzey>/<x>-<y>.webp`: 512 piksellik döşemeler, 6 düzey (384 pikselden 12.288 piksele; yaklaşık 23 MB).
  Her düzey kendi ölçeğinde çizilir, çizgiler uzaktan da okunur kalır.
- `assets/data/map.js`: döşeme bilgisi, bölge adları ve işaretler (iki dilde ad, konum, bağlantı, oyunun simgesi;
  kasaba dışındaki işaretlerde `spoiler`, yol hikâyesi duraklarında öykünün adı ve sayfa sırası).
- `assets/js/map.js`: görüntüleyici. Ekranda kalan döşemeleri yükler, en küçük düzey hep altta durur; en
  ayrıntılı düzeyden de yakına gidilince pikseller keskin büyür.

Dünya her hayatta aynıdır; sayfa bunu söyler. Harita yalnız `js/world.json`, yollar (`js/roadbed.js`) ya da oyunun harita çizimi değişince
yeniden üretilmelidir (her üretim depoya yeni döşemeler ekler).

## Oyun verisi: tek kaynak

Wiki'deki sayılar elle yazılmaz. Oyun deposundaki (`bozukartr/dustbound`) `tools/wiki-export.js` aracı oyunun
kendi tablolarını (eşyalar, dükkânlar, hizmet fiyatları, atlar, hayvanlar, kasabalar, önemli yerler ve
sandıkları, başarımlar, işler, mülkler, hayatta kalma kuralları…) ve İngilizce adlarını okuyup
`assets/data/game.js` dosyasını üretir. Oyunun düzyazı açıklamaları aktarılmaz.

- **Veri sayfaları** bu dosyadan tarayıcıda üretilir (`assets/js/gamedata.js`): cümleler tablolardaki
  değerlerden sade biçimde kurulur, bilgi tablosu oyunun değerlerini gösterir.
- **Makalelerdeki sayılar** yer tutucudur: `{{$:items.bedroll.p}}` sayfada `$4,25` (İngilizcede `$4.25`) olur.
  Biçimler: `$` para, `$-` para aralığı, `#` sayı, `#-` sayı aralığı, `%` kesirden yüzde (0,25 → %25),
  `%#` hazır yüzde, `x` çarpan (×1,4), `n` ad, `s` dile göre değişmeyen düz metin (bölge adı). Yol `game.js` içindeki
  değerdir; dizilerde sıra ya da kimlik kullanılır (`c.LIFE_PACES.0.dpy`, `recipes.arrows.need.feather`,
  `achievements.towns.perk`, `legends.ghost.region`, `satchel.1.mul`).
- Efsanevi hayvan ve balıklardan çıkan eşyaların ve terzinin diktiği giysilerin sayfaları da veriden kurulur:
  nereden çıktığı (efsane ya da terzi siparişi ve gerekenleri), hangi siparişte kullanıldığı ve giysinin ek
  etkileri (yağmur geçirmezlik, hayvanların fark etmesi, hayvan saldırısı, Odak, dayanıklılık, yılan zehri).
- Oyunda bir değer değişince oyun deposunda `node tools/wiki-export.js` çalıştırılır (wiki deposu oyunun yanında
  klonlu olmalı) ve değişen `game.js` buraya gönderilir. Oyunun testi (`tests/e2e/wikidata.test.js`), wiki
  deposu yanındaysa buradaki kopyanın eski kaldığını yakalar; buradaki test de çözülemeyen yer tutucuyu,
  kırık bağlantıyı ya da eksik sayfayı yakalar.

Adresler: `#/` ana sayfa, `#/q/<soru>` arama, `#/a/<konu>` konu, `#/topics` tüm konular. Veri sayfaları:
`#/a/item-quinine`, `#/a/weapon-rifle`, `#/a/horse-arabian`, `#/a/animal-bear`, `#/a/town-harlow`,
`#/a/place-crater`, `#/a/ach-towns`. Hikâye: `#/story`, bir bölümü `#/story/people` ya da `#/a/story-people`.

## Soruyu anlama nasıl çalışır?

`assets/js/brain.js` sorunun ne istediğini çözer; arama motoru (`search.js`, sonraki bölüm) ona ikinci görüş verir.
Ortalama bir soru birkaç milisaniyede cevaplanır.

1. **Sözcükler**: konuşma dili düzelir (napıcam, nerde, varmı), sayılar okunur (beş yüz), dil sezilir. Bilinmeyen
   sözcük yalnız bilinen bir sözcüğe çok yakınsa düzeltilir (tabnca → tabanca, ballik → balık).
2. **Anlam**: atlar, silahlar, hayvanlar, eşyalar, kasabalar, binalar, özellikler, sıfatlar ve eylemler sözlükten
   (`assets/data/words.js`) en uzun eşleşmeyle bulunur.
3. **Niyet**: sıralama, karşılaştırma, bütçe (özelliğe göre: “300 dolara en hızlı at”), toplam, “kaç tane
   satmalıyım”, kaç mermide, yol, var mı / yok mu, nerede satılır, nereye satılır, tarif, tuş, sayı, etki, bilgi.
   Her biri `game.js` ve `routes.js` tablolarından hesaplanan bir cümle ve bir kart verir.
4. **Konu**: hiçbiri değilse soru, ifade bankasındaki (`assets/data/phrases.js`) cümlelerle kök ve kavram düzeyinde
   karşılaştırılır; en yakın cümlenin konusu cevaptır. Kısa ve kesin yanıtı olan sorular `assets/data/facts.js`
   içindedir (“banka soyabilir miyim” → Evet…).
5. **Dürüstlük**: oyunda karşılığı olmayan soruya cevap uydurulmaz (“Hayır, oyunda ejderha yok”, “bulamadım”).
6. **Bağlam**: eksik sorular bir önceki sorunun konusuyla tamamlanır.

Yanlış anlaşılan bir soru için çoğu zaman `phrases.js` içinde ilgili satıra bir cümle ya da `words.js` içine bir eş
anlamlı eklemek yeter. Kart çizimleri `assets/js/cards.js`, etkileşimli sayfalar `assets/js/pages.js` içindedir.

## Arama motoru (çok dallı anahtar kelime araması)

`assets/js/search.js` soruyu anlamaya çalışmaz, sözcükleri bulur; yanıtın altındaki diğer sonuçlar buradan gelir. Sorgu birkaç daldan geçer,
her makale bu dalların en iyisiyle puanlanır:

1. **Normalleştirme**: Türkçe büyük/küçük harf (İ/ı) ve aksanlar katlanır (ş→s, ğ→g, ı→i…); kesme işaretinden
   sonraki ek atılır. Türkçe karakter kullanmadan yazmak aynı sonucu verir (`atimi nasil cagiririm`).
2. **Dil dalları**: sorgu hem Türkçe hem İngilizce kurallarla işlenir. Her dilin kendi durdurma sözcükleri
   vardır (“at” Türkçede at, İngilizcede edattır). Sorgunun dili sezilir; arayüz dili hafif öncelik verir.
3. **Kök dalları**: Türkçe ekler sondan geriye, her adımda bütün olası ekler denenerek ayıklanır
   (`evcilleştirebilirim → evcilleştirebilir → evcilleştir`); her ara biçim ayrı bir aday köktür, derine indikçe
   ağırlığı azalır. Ünsüz yumuşaması (`tüfeği → tüfek`, `kurdu → kurt`) ayrı bir dal olarak eklenir. İngilizcede
   `-s, -es, -ies, -ed, -ing, -er, -ly` ayıklanır (`taming → tame`, `bounties → bounty`). Kısa köklerde iki
   taraftaki ek derinliğinin toplamı sınırlıdır (uzay → “uz” ile uzun → “uz” eşleşmez).
4. **Eşleşme dalları**: her aday kök hem **kavram sözlüğüyle** (`beygir → at`, `kelle avcısı → ödül avcısı`)
   hem de makalelerin aynı yoldan köklenmiş sözcükleriyle karşılaştırılır. Çok sözcüklü öbekler (“ödül avcısı”,
   “satın al”, “dead eye”) önce eşleşir; makalede bir öbeğin sözcükleri ayrıca tek başına kavram sayılmaz
   (“nişan alma” satın almak değildir). Bir sözcük sözlükteki uzun bir köke uyuyorsa (kazan) içinde kalan,
   başka anlama gelen kısa kökler (kaz) cezalandırılır.
5. **Yazım hatası dalı**: hiçbir kökü eşleşmeyen sözcük için Damerau-Levenshtein uzaklığı 1-2 olan sözcükler
   denenir ve öneri gösterilir.
6. **Yakın kavram dalı**: kavramın komşuları (kazanmak → para) düşük ağırlıkla eklenir.
7. **Puan**: her sorgu birimi için en iyi kavram dalı ve en iyi sözcük dalı × nadirlik (IDF) × bulunduğu alanın
   ağırlığı (başlık 5, soru kalıpları 4, kısa ad 3, etiket 3,5, cevap 2, adımlar 1,3, ipuçları 1). Sözcüğün
   kendisi de geçiyorsa kavram puanına eklenir. Sorgunun ne kadarını karşıladığı (kapsama) puanı güçlü biçimde
   etkiler; bütün birimler başlıkta ya da bir soru kalıbında geçiyorsa ek puan verilir.
8. **Veri sayfaları**: bilgi tablosu da aranır (ağırlık 1,4). Yüzlerce veri sayfası nadirlik hesabını
   çarpıtmasın diye belge sıklığına çeyrek ağırlıkla katılır ve aynı puanda nasıl yapılır makalelerinin biraz
   gerisinde kalır. Sorgu bir sayfanın adını ve yalnızca fiyat / satın alma / satma sorusunu içeriyorsa
   (“kinin nerede satılır”) o sayfa öne çıkar; “yabani at nasıl evcilleştirilir” ise yine makaleye gider.

## Klasörler

```
index.html                 tek sayfa
assets/css/wiki.css        görünüm
assets/js/brain.js         soruyu anlayan ve cevabı hesaplayan motor (tarayıcıda ve Node'da çalışır)
assets/js/search.js        arama motoru (tarayıcıda ve Node'da çalışır)
assets/js/cards.js         cevap kartları: harita, bilet, karşılaştırma, atış çizelgesi, klavye…
assets/js/pages.js         etkileşimli sayfalar: silahlar, atlar, hayvanlar, eşyalar, kasabalar, tuşlar
assets/js/story.js         Hikâye sayfası: bölümler, konuşmalar, kâğıtlar, seçimler
assets/js/gamedata.js      oyun verisinden yer tutucular ve veri sayfaları (tarayıcıda ve Node'da çalışır)
assets/js/map.js           dünya haritası görüntüleyici
assets/js/app.js           arayüz: yönlendirme, öneriler, sonuç ve makale görünümü
assets/js/app-data.js      kategoriler, hazır sorular, arayüz metinleri (TR/EN)
assets/data/concepts.js    kavram sözlüğü (TR/EN eş anlamlılar)
assets/data/words.js       motorun sözlüğü: adlar, özellikler, sıfatlar, eylemler, konuşma dili (TR/EN)
assets/data/phrases.js     ifade bankası: aynı şeyi soran farklı cümleler
assets/data/facts.js       kısa sorulara tek cümlelik doğrudan yanıtlar
assets/data/articles-*.js  makaleler, kategori kategori
assets/data/articles-story.js  hikâyenin bölümleri: anlatım, sıra ve seçimlerin sonuçları (TR/EN)
assets/data/story.js       hikâyenin oyundaki sözleri (OTOMATİK ÜRETİLİR; dustbound: node tools/wiki-story.js)
assets/data/game.js        oyunun verisi (OTOMATİK ÜRETİLİR; dustbound: node tools/wiki-export.js)
assets/data/routes.js      kasabalar arası yollar, süreler, ücretler ve arazi haritası (OTOMATİK ÜRETİLİR; dustbound: node tools/wiki-routes.js)
assets/data/map.js         dünya haritasının işaretleri (OTOMATİK ÜRETİLİR; dustbound: node tools/wiki-map.js)
assets/map/                dünya haritasının döşemeleri (OTOMATİK ÜRETİLİR)
assets/img/                logo, kâğıt dokusu; esya/ ve k/ eşya çizimleri, canli/ hayvan, at ve kişi portreleri, (OTOMATİK ÜRETİLİR;
                           dustbound: node tools/wiki-art.js); hikaye/ oyunun sinematiklerinden kareler
assets/video/              Hikâye Filmi ve altyazıları (OTOMATİK ÜRETİLİR; dustbound: node tools/story-film/run.js);
                           bölümlerinin saniyeleri articles-story.js içinde `S.movie`
assets/fonts/              Rye (ad), Besley (başlık ve etiket), Old Standard TT (metin); hepsi SIL Open Font License
tests/                     veri, arama kalitesi ve tarayıcı testleri
```

## Makale eklemek ya da düzenlemek

Her makale `assets/data/articles-*.js` dosyalarından birinde bir nesnedir:

```js
{
  id: 'horse-tame', cat: 'horse', tags: ['horse', 'tame', 'wild', 'lasso'],
  title: { tr: 'Yabani at evcilleştirme', en: 'Taming a wild horse' },
  chip:  { tr: 'Evcilleştirme', en: 'Taming' },                     // daraltma düğmesindeki kısa ad
  q:     { tr: ['yabani at nasıl evcilleştirilir', …], en: [ … ] },  // oyuncuların soracağı biçimler
  a:     { tr: 'Kısa cevap…', en: 'Short answer…' },
  steps: { tr: [ … ], en: [ … ] },                                   // nasıl yapılır
  tips:  { tr: [ … ], en: [ … ] },                                   // isteğe bağlı
  rel:   ['horse-bond', 'lasso'],                                     // ilgili konular
}
```

- Metinde `**kalın**`, `[[E]]` (tuş simgesi), `[metin](#/a/konu)` (bağlantı) ve `||spoiler||` kullanılabilir;
  HTML yazılmaz. `||…||` arasındaki metin (bağlantı ve kalın yazı dahil) SPOILER düğmesinin arkasında kapalı gelir.
  Bir bölümün tamamı için makaleye `spoil: ['tips']` yazılır (`lead`, `steps`, `tips`; veri sayfalarında
  `facts`): o bölüm tek bir SPOILER düğmesiyle kapanır. Oyunun sürprizini açan her bilgi (yer, gizli kaynak,
  efsane, hikâye ayrıntısı) böyle işaretlenir; `tests/search.test.js` işaretlerin çift olduğunu denetler.
  Kalın yazılan bir eşya, silah, at, hayvan, kasaba ya da yer adı kendi veri sayfasına bağlanır; başarım adları
  yalnız “başarım” geçen cümlede bağlanır.
- `tags` kavram sözlüğündeki kimliklerdir (`assets/data/concepts.js`). Yeni bir eş anlamlı ya da yeni bir
  kavram eklemek aramayı hemen etkiler. Eş anlamlıları kök ya da yalın hâliyle yazın; çok genel sözcüklerden
  (ör. “slow”, “kapı”) kaçının: başka konulara da yapışırlar.
- `q` içine oyuncuların gerçekten soracağı cümleleri yazmak aramayı en çok güçlendiren şeydir.
- Oyunun verisinde olan sayıları elle yazmayın, yer tutucu kullanın (`({{$:items.quinine.p}})`,
  `{{#:c.HORSE_CAP}} birim`). Sayıdan sonra ek gelecekse cümleyi eksiz kurun (“1912’den sonra” değil
  “{{#:c.CAR_YEAR}} yılından sonra”): değer değişince ek uyumu bozulmasın. Başarım kazanımları için
  `**{{n:achievements.hunt25}}** başarımı: {{n:achievements.hunt25.perk}}.` kalıbı kullanılır.
- Yeni bir makaleyi `tests/search.test.js` içindeki örnek sorgulara da ekleyin.

## Testler

```
node tests/brain.test.js      # soruyu anlama: 311 soru (TR/EN), hesaplanan cevaplar, bağlam, yazım hatası, hız
                              # (göster: kaçan soruları da yazar)
node tests/search.test.js     # veri denetimi (yer tutucular, veri sayfaları, bağlantılar) + 200'ü aşkın gerçek soru
                              # (TR/EN, ekli, yazım hatalı, eş anlamlı, fiyat ve satın alma soruları)
node tests/story.test.js      # hikâye: iki dil tam mı, tırnak içindeki her söz oyundakiyle aynı mı, eksik parça ya da çizim var mı, film ve altyazıları yerinde mi
node tests/ui.test.js         # tarayıcıda arayüz (Playwright gerekir); node tests/ui.test.js harita telefon: yalnız o bölümler
```

Yerelde açmak için depo klasöründe herhangi bir statik sunucu yeterlidir, ör. `python3 -m http.server`.

## Yayınlama (GitHub Pages)

Depo ayarlarında **Settings → Pages → Build and deployment → Source: Deploy from a branch**,
**Branch: `main` / `(root)`** seçip kaydedin. Birkaç dakika sonra site
`https://bozukartr.github.io/frontiersend/` adresinde yayında olur. `.nojekyll` dosyası sayfanın olduğu gibi
sunulmasını sağlar; derleme adımı yoktur.
