/* Frontier's End Wiki — ifade bankası: aynı şeyi soran farklı cümleler
   ------------------------------------------------------------
   Oyuncular konunun adını değil başına geleni yazar ("atım gelmiyor", "canım çok az"). Beyin (js/brain.js) soruyu bu
   cümlelerle kök, kavram ve harf düzeyinde karşılaştırır; en yakın cümlenin konusu cevap olur. Yeni bir konu ya da
   yanlış anlaşılan bir soru için ilgili satıra bir cümle eklemek yeter. Cümleler | ile ayrılır. */
(function (root) {
  'use strict';
  const P = {
    controls: {
      tr: 'hangi tuşa basıyorum|tuş listesi|klavyede nasıl oynanıyor|karakteri nasıl hareket ettiririm|nasıl koşarım|nasıl çömelirim|etkileşim tuşu hangisi|basılı tutmam gereken tuş|oyun nasıl oynanıyor|hangi tuşla ne yapılıyor|yakınlaştırma tuşu|kapıyı nasıl açarım tuşu',
      en: 'which button do I press|list of keys|how do I move|how do I run|how do I crouch|interact button|how to play this game|zoom in and out',
    },
    keybinds: {
      tr: 'tuşlar nasıl değiştirilir|tuş ataması yapmak istiyorum|kol bağlıyorum çalışmıyor|gamepad destekliyor mu|xbox kolu ile oynanır mı|ps4 kolu|kolda nişan çok hassas|tuşları kendime göre ayarlamak|kol simgeleri yanlış görünüyor|steam deck',
      en: 'remap keys|change the buttons|does it support controllers|play with an xbox controller|my controller does not work|aim sensitivity on controller|steam deck support',
    },
    aim: {
      tr: 'nişan alamıyorum|düşmanı vuramıyorum|ateş edemiyorum|silah sıkmıyor|nasıl nişan alırım|nasıl ateş edilir|silahla nasıl vururum|hep ıskalıyorum|isabet ettiremiyorum|nişanım neden titriyor|hedefe nasıl kilitlenirim|mermi hedefe gitmiyor|tetiğe basıyorum ateş etmiyor|düşmanı nasıl vururum|uzaktan vurmak|at üstünde ateş etmek',
      en: 'I cannot aim|I cannot hit anything|cannot fire my gun|how do I shoot|I keep missing|how to lock on to a target|my gun will not fire|how to hit enemies|shooting from horseback|improve my accuracy|crosshair is shaking',
    },
    weapons: {
      tr: 'silahlar nelerdir|silahı nereden alırım|mermiyi nereden bulurum|mermim kalmadı|kurşunum bitti|hangi silah hangi mermiyi kullanıyor|şarjör nasıl değiştirilir|yeni silah almak istiyorum|silah çeşitleri|tüfek almak istiyorum|cephane nerede satılır|silahımı nasıl doldururum',
      en: 'where do I buy a gun|I ran out of ammo|out of bullets|which gun uses which ammo|how do I reload|I want a new weapon|types of weapons|where to buy ammunition|where can I get a rifle',
    },
    wheel: {
      tr: 'silahımı nasıl değiştiririm|elime silah almak|silahı nasıl kınına koyarım|yumruğa geçmek|çark nasıl açılıyor|çarktan eşya kullanmak|silahı bırakmak istiyorum|elimdeki silahı kaldırmak|hızlı eşya kullanma|bıçağı nasıl elime alırım',
      en: 'how do I switch weapons|how to put my gun away|holster my weapon|open the weapon wheel|use items quickly|how do I equip my knife',
    },
    focus: {
      tr: 'zamanı nasıl yavaşlatırım|ağır çekime nasıl girilir|odak bitti nasıl dolar|odak çubuğu dolmuyor|dead eye nasıl kullanılır|matrix gibi yavaşlatma|odak neyle dolar|yavaş çekim tuşu',
      en: 'how do I slow time|how to use dead eye|my focus is empty|refill focus|slow motion mode|how to restore dead eye',
    },
    time: {
      tr: 'bir gün kaç dakika|oyunda zaman ne kadar hızlı|bir yıl ne kadar sürüyor|oyun hangi yılda geçiyor|saat kaç nereden görürüm|zamanı nasıl hızlandırırım|gündüz ne zaman olur|sabahı beklemek|bir saat kaç saniye|kaç yılına kadar sürüyor|mevsimler var mı',
      en: 'how long is a day|how fast does time pass|what year is it set in|how do I skip time|wait until morning|how long is a year|are there seasons',
    },
    save: {
      tr: 'kaldığım yerden devam etmek|kaydımı başka bilgisayara taşımak|bulut kaydı|nasıl kaydederim|oyunum kaydoldu mu|kaydım kayboldu|kaydım bozuldu|kaydım gitti|eski kaydıma dönmek istiyorum|silinen kaydı geri getirmek|kaydı telefona aktarmak|kaç kayıt yuvası var|oyundan çıkarken kaydediyor mu|yanlışlıkla kaydı sildim|yedekten yükleme|otomatik kaydediyor mu',
      en: 'continue my game|move my save to another computer|cloud save|how do I save the game|my save is gone|my save got corrupted|go back to an older save|recover a deleted save|transfer save to phone|how many save slots|does it save automatically|I deleted my save by mistake',
    },
    satchel: {
      tr: 'çantam doldu|çantada yer kalmadı|daha fazla taşıyamıyorum|eşyaları nereye koyarım|çanta nasıl açılır|envanterim dolu|kaç tane eşya taşıyabilirim|eşya saklamak istiyorum|fazla eşyayı ne yapayım|sandığa nasıl koyarım|çantayı nasıl büyütürüm|eşyamı nasıl atarım',
      en: 'my bag is full|no more room in my satchel|I cannot carry any more|where do I store items|how to open the inventory|how many items can I carry|where do I put extra stuff|how do I use the chest',
    },
    journal: {
      tr: 'günlüğü nasıl açarım|görev listesi nerede|görevim ne|hikayede ne yapmam gerekiyor|istatistiklerimi görmek|oyun içi rehber|ne yapacağımı nereden göreceğim|ilerlememi nerede görürüm|kiminle aram nasıl nereden bakarım',
      en: 'open my journal|where is the quest list|what is my objective|see my statistics|in game help|where do I see my progress|where do I check relationships',
    },
    hud: {
      tr: 'ekranda hiçbir şey görünmüyor|çubuklar nerede|yuvarlak göstergeler|ekrandaki halkalar ne|göstergeler kayboldu|açlığımı nereden görürüm|canımı nerede görürüm|sağ üstteki kart ne|radarı büyütmek|yanıp sönen kırmızı şey ne|çubuklar görünmüyor|onurumu nereden görürüm|sol alttaki simgeler',
      en: 'the bars disappeared|where are my bars|what do the circles on screen mean|where is my health bar|I cannot see my meters|what is the red flashing ring|make the radar bigger|icons in the bottom left',
    },
    map: {
      tr: 'kayboldum|yolu bulamıyorum|hangi yöne gideceğim|neredeyim ben|burası neresi|yönümü şaşırdım|kasabayı bulamıyorum|haritayı açmak|neredeyim|yolumu kaybettim|yolumu nasıl bulurum|haritada işaret koymak|haritaya nasıl bakarım|harita neden karanlık|haritanın tamamını açmak|navigasyon var mı|en yakın yeri haritada göstermek|gideceğim yeri işaretlemek|harita açılmamış yerler|yol tarifi nasıl alınır|bir yere nasıl giderim',
      en: 'I got lost|which way do I go|I cannot find the town|what is this place|open the map|where am I|I am lost|how do I find my way|set a waypoint|why is the map dark|reveal the whole map|is there gps|mark a place on the map|how do I get directions',
    },
    worldmap: {
      tr: 'dünya haritası|bütün haritayı görmek istiyorum|harita ne kadar büyük|dünya ne kadar büyük|kasabalar haritada nerede|oyunun haritası|bölgeler neler',
      en: 'world map|show me the full map|how big is the map|how large is the world|where are the towns on the map|what regions are there',
    },
    start: {
      tr: 'yeni başladım|oyuna daha yeni başladım ne yapayım|ilk olarak ne yapmam lazım|başlangıçta ne yapılır|acemiyim yardım|başlangıç taktikleri|nereden başlayacağımı bilmiyorum|ilk paramı nasıl kazanırım|başta ne almalıyım|ilk saatlerde ne yapmalı|oyunun başında param yok|ne yapmam gerektiğini anlamadım|yeni oyuncuya tavsiye|sıkıldım ne yapabilirim',
      en: 'I am new to the game|what should I do at the start|beginner guide|tips for new players|I have no idea what to do|how do I make my first money|what should I buy first|early game tips|I am bored what can I do',
    },
    newgame: {
      tr: 'karakter yaratma|cinsiyet seçebiliyor muyum|kadın karakter var mı|karakterimin görünüşünü değiştirmek|zorluk seviyesi değişir mi|hangi zorlukta oynamalıyım|hikayeyi kapatmak|hikaye zorunlu mu|yeni oyun açmak|yaşlanma hızı ayarı|geçmiş seçme kalktı mı|serbest oynamak|göçmen ya da kanun kaçağı olarak başlamak|oyunun hikayesi var mı',
      en: 'character creation|can I play as a woman|change difficulty|which difficulty should I choose|turn off the story|is the story mandatory|start a new game|can I start as an outlaw|sandbox mode|does the game have a story',
    },
    unlocks: {
      tr: 'bu özellik neden kapalı|kilitli özellikler|toptan mal alamıyorum|ne zaman açılacak|koruma tutma seçeneği yok|malikaneyi neden alamıyorum|fayton neden satılmıyor|yeni özellik nasıl açılır|neler ileride açılıyor|petrol ne zaman açılır|menüde görünmüyor',
      en: 'why is this feature locked|what gets unlocked later|when can I buy the mansion|I cannot hire bodyguards|option is missing from the menu|how do I unlock new features',
    },
    skills: {
      tr: 'yeteneklerimi nasıl geliştiririm|nasıl güçlenirim|seviye atlamak|nişancılığım nasıl artar|karizmayı yükseltmek|kaç yetenek var|beceri puanı|daha iyi avcı olmak|binicilik nasıl gelişir|karakterimi nasıl geliştiririm|dayanıklılığımı artırmak',
      en: 'how do I get stronger|raise my skills|how do I level up shooting|increase charisma|how many skills are there|skill points|improve my character|become a better hunter',
    },
    achievements: {
      tr: 'başarımlar neler|başarım listesi|başarımlar ne kazandırıyor|perk nasıl açılır|kaç başarım var|kalıcı bonuslar|ödül olarak ne veriyor başarımlar|yüzde yüz yapmak|hepsini tamamlamak',
      en: 'list of achievements|what do achievements give|how do I get perks|how many achievements|permanent bonuses|one hundred percent completion',
    },
    touch: {
      tr: 'telefonda nasıl oynarım|mobilde var mı|ios da çalışıyor mu|android sürümü|ipad de oynanıyor mu|dokunmatikte ateş etmek|düğmelerin yerini değiştirmek|düğmeler çok küçük|ekran dik kalıyor|ana ekrana eklemek|uygulama olarak kurmak|telefonda nişan almak|solak düzeni|telefondan kontroller',
      en: 'play on mobile|is it on ios|android version|how do I shoot on a phone|move the touch buttons|buttons are too small|install as an app|add to home screen|left handed touch layout|mobile controls',
    },
    hunger: {
      tr: 'acıktım|karnım acıktı|çok acıktım|açım|karnım aç|açlıktan ölüyorum|ne yiyebilirim|yemeği nereden bulurum|aç kalınca ne olur|açlık çubuğu bitti|nasıl yemek yerim|karnımı nasıl doyururum|yiyecek nereden alınır|açlıktan canım gidiyor|erzak lazım|kilo alıyor muyum',
      en: 'I am hungry|I am starving|what can I eat|where do I find food|what happens if I do not eat|how do I eat|my hunger is empty|losing health from hunger',
    },
    consumables: {
      tr: 'yiyeceklerin etkileri|hangi yemek ne veriyor|kahve ne yapar|sigara ne işe yarıyor|puro içince ne oluyor|tütün ne sağlar|dayanıklılık veren yiyecek|yiyecek listesi|uyku açan içecek|odağı dolduran şeyler|çikolata ne verir',
      en: 'what does each food do|effects of coffee|what does tobacco do|what do cigars do|food that restores stamina|list of food effects|what keeps me awake',
    },
    thirst: {
      tr: 'susadım|çok susuzum|su nereden içilir|suyu nereden bulurum|matarayı nasıl doldururum|nehirden su içilir mi|göl suyu içsem hasta olur muyum|susuzluktan ölüyorum|mataram boş|çölde su bulmak|kuyudan su içmek|nasıl su içerim|dehidrasyon',
      en: 'I am thirsty|where do I get water|how do I fill my canteen|can I drink river water|dying of thirst|find water in the desert|drink from a well|my canteen is empty',
    },
    sleep: {
      tr: 'karakterim çok yorgun yürüyemiyor|uyku tutmuyor|uyuyamıyorum|gözlerim kapanıyor|uyku çubuğum bitti|yorgunluktan yürüyemiyorum|nasıl uyurum|nerede uyuyabilirim|uykum geldi|çok yorgunum|gece nerede kalırım|yatacak yer arıyorum|uykusuz kalınca ne olur|dinlenmek istiyorum|geceyi geçirecek yer|uyuklama|sabaha kadar uyumak|yatak nerede|uyanık kalmak',
      en: 'I cannot sleep|my character is exhausted|I am sleepy|how do I sleep|where can I sleep|I am tired|where do I spend the night|what happens if I do not sleep|I need a bed|I need rest|stay awake',
    },
    camp: {
      tr: 'kamp nasıl kurulur|ateş yakmak istiyorum|çadır kurabilir miyim|kamp kuramıyorum|uyku tulumu lazım mı|kampı toplamak|kampım nereye gitti|ağaç kesmek|odun toplamak|ateş söndü|kamp ateşinde ne yapılır|doğada gecelemek|kampımı haydutlar bastı',
      en: 'how do I set up camp|light a fire|can I build a tent|why can I not camp here|pack up my camp|chop down trees|gather firewood|sleep in the wild',
    },
    cooking: {
      tr: 'eti nasıl pişiririm|kamp ateşinde ne pişirilir|yemek nasıl yapılır|çiğ et yenir mi|tarifler neler|nasıl ok yaparım|ilaç yapmak|bandaj yapmak|kahve yapmak|nerede yemek pişirilir|mutfak nerede|kendi ilacımı üretmek|üretim menüsü nerede|craft nasıl yapılır|balığı pişirmek',
      en: 'how do I cook|can I eat raw meat|list of recipes|how do I craft|make my own medicine|craft arrows|where can I cook food|crafting menu|make coffee',
    },
    health: {
      tr: 'kan kaybediyorum|kanamam var|can çubuğu nasıl dolar|can barım boş|sağlığımı nasıl doldururum|yaralarımı iyileştirmek|öleceğim canım bitti|canım az|kanamayı durdurmak|canımı nasıl doldururum|yaralandım|kanıyorum|ölmek üzereyim|canım gidiyor|nasıl iyileşirim|canım neden düşüyor|canım kırmızı|yaramı sarmak|sağlığım azaldı|vuruldum ne yapmalıyım|canım kendiliğinden dolar mı|ölmemek için|ağır yaralıyım',
      en: 'I am bleeding|stop the bleeding|bleeding out|fill my health bar|I am badly wounded|I am dying|how do I heal|I am hurt|I got shot|I am about to die|why is my health dropping|restore health|bandage my wounds|does health regenerate|low health',
    },
    temperature: {
      tr: 'karakterim yavaşladı|soğukta yavaş yürüyorum|sıcaktan bayılacağım|titriyorum|ellerim dondu|güneş çarptı|üşüyorum|donuyorum|çok soğuk|çok sıcak|terliyorum|soğuktan ölüyorum|karda ne giyilir|çölde yanıyorum|nasıl ısınırım|nasıl serinlerim|sıcak çarptı|ıslandım|yağmurda ıslanınca ne olur|dağda donmamak için|hava çok soğuk|kar yağıyor donacağım|ısınmak için ne yapmalıyım',
      en: 'my character is moving slowly in the cold|I am shivering|sunstroke|frostbite|I am freezing|I am cold|it is too hot|I am overheating|how do I warm up|how do I cool down|what to wear in the snow|dying in the desert heat|I got wet in the rain|heat stroke',
    },
    poison: {
      tr: 'zehirlendim|yılan soktu|yılan ısırdı|zehir nasıl geçer|ekran yeşil oldu|öğürüyorum|yılan ısırığı|zehirliyim ne yapmalıyım|panzehirim yok|zehirden ölür müyüm|zehir ne kadar sürer|çıngıraklı yılan soktu canım gidiyor',
      en: 'I am poisoned|a snake bit me|how do I cure poison|I got bitten by a snake|does poison kill|how long does poison last|no antidote',
    },
    sickness: {
      tr: 'hastalandım|hasta oldum|midem bulanıyor|öksürüyorum|hastalık nasıl geçer|çiğ et yedim hasta oldum|kirli su içtim|ateşim var|hastalığı önlemek|neden hastayım|iyileşmiyorum hastayım|ishal oldum',
      en: 'I am sick|I feel ill|how do I cure sickness|I ate raw meat and got sick|I drank dirty water|prevent illness|I have a fever',
    },
    faint: {
      tr: 'bayıldım|gözüm karardı|ekran karardı uyandım|neden bayıldım|bayılınca param gider mi|yere yığıldım|bayılınca ne kaybederim|bilincimi kaybettim|başka bir yerde uyandım',
      en: 'I passed out|why did I faint|the screen went black and I woke up|do I lose money when I faint|I woke up somewhere else|I collapsed',
    },
    death: {
      tr: 'öldüm|ölünce ne oluyor|ölürsem param gider mi|ölürsem kayıt silinir mi|ölümden dönmek|öldüm eşyalarım gitti mi|karakterim öldü|kalıcı ölüm var mı|ölünce nerede doğarım|öldükten sonra|tekrar doğmak',
      en: 'I died|what happens after death|do I lose my money when I die|is death permanent|do I lose items when I die|where do I respawn|my character died',
    },
    doctor: {
      tr: 'doktor nerede|doktora gitmek|tedavi olmak istiyorum|hastane var mı|en yakın doktor|muayene|doktor ne kadar alıyor|eczanede ne satılıyor|ilaç nereden alınır|doktor beni iyileştirsin',
      en: 'where is a doctor|I need a doctor|is there a hospital|get treated|how much does the doctor charge|where do I buy medicine',
    },
    medicine: {
      tr: 'ilaçlar ne işe yarar|hangi ilacı almalıyım|en iyi ilaç|laudanum ne yapar|ağrı kesici|hastalık için ilaç|yanımda hangi ilaç olmalı|iksir ne işe yarar|tonik ne işe yarar|ilaç çeşitleri',
      en: 'what do medicines do|which medicine should I carry|painkillers|what is laudanum for|types of medicine|what does the tonic do',
    },
    drunk: {
      tr: 'sarhoş oldum|başım dönüyor|ekran sallanıyor|düz yürüyemiyorum|nasıl ayılırım|içki içince ne oluyor|çok içtim|alkol ne yapıyor|içki zararlı mı|kafam güzel|bira içmek|görüntü bulanık|içki nerede satılır',
      en: 'I am drunk|my screen is wobbling|I cannot walk straight|how do I sober up|I drank too much|what does alcohol do|blurry vision',
    },
    clean: {
      tr: 'çok kirliyim|yıkanmak istiyorum|kötü kokuyorum|üstüm başım kan|nasıl temizlenirim|duş almak|banyo yapmak|saçımı kestirmek|sakalımı kesmek|tıraş olmak|saç modelini değiştirmek|nehirde yıkanabilir miyim|herkes koktuğumu söylüyor|sakal bırakmak|küvete girmek',
      en: 'I am dirty|I want to wash|I smell bad|take a shower|have a bath|cut my hair|shave my beard|change my hairstyle|people say I stink|I am covered in blood',
    },
    aging: {
      tr: 'oyunu nasıl bitiririm|oyun nasıl biter|oyunun sonu var mı|oyun ne kadar sürer|oyun kaç saat|kaç yaşında ölürüz|yaş sınırı var mı|bir hayat ne kadar sürer|yaşlanıyorum|kaç yaşına kadar yaşarım|yaşlanınca ne oluyor|ihtiyarladım|yaşlanmayı durdurmak|karakterim yaşlandı|ömür ne kadar|eceliyle ölmek|yaşlılıktan ölür müyüm|saçlarım beyazladı|gençken|çocuğum yerime geçer mi|kaç yaşındayım',
      en: 'how do I finish the game|does the game end|is there an ending|how long is the game|how long does one life last|I am getting old|how long do I live|what happens when I age|stop aging|do I die of old age|my hair turned grey|lifespan|how old am I',
    },
    swimming: {
      tr: 'yüzebilir miyim|suda boğulur muyum|nehri nasıl geçerim|karşı kıyıya geçmek|suya girince yavaşlıyorum|atla nehir geçmek|arabayla suya girilir mi|göle girmek|deniz|köprü nerede|suya düştüm|sığ yer bulmak|dalmak',
      en: 'can I swim|can I drown|how do I cross the river|get to the other side of the river|can my wagon cross water|is there a bridge|I fell in the water',
    },
    'horse-buy': {
      tr: 'at almak istiyorum|yeni at lazım|atı nereden alırım|at satın almak|ahırda at yok|atımı satmak istiyorum|at kaça satılır|ikinci bir at alabilir miyim|kaç atım olabilir|daha iyi at nerede|hızlı bir at istiyorum|at cinsleri neler|atım öldü yenisini almak',
      en: 'I want to buy a horse|where do I get a horse|sell my horse|can I own two horses|how many horses can I have|get a better horse|horse breeds|I need a new horse',
    },
    'horse-tame': {
      tr: 'yabani at yakalamak|vahşi atı ehlileştirmek|bedava at nasıl bulunur|at evcilleştirirken düşüyorum|yabani at nerede|at beni üstünden atıyor|kementle at yakalamak|sahipsiz at almak|atı alıştırmak|doğadan at bulmak|at yakalayamıyorum',
      en: 'catch a wild horse|break a wild horse|free horse|the horse keeps throwing me off|where are wild horses|lasso a horse|find a horse in the wild',
    },
    'horse-bond': {
      tr: 'atımla aram nasıl düzelir|atımı beslemek|atım neden kaçıyor|atımı sevmek|atımı fırçalamak|atım silah sesinden korkuyor|ata bakım yapmak|at ne yer|atıma ne vermeliyim|atımla bağımı artırmak|atım aç mı|atımın adı|atı okşamak',
      en: 'feed my horse|make my horse like me|get my horse to trust me|pet my horse|brush my horse|my horse runs away|my horse is scared of gunshots|raise the bond with my horse|what do horses eat|take care of my horse',
    },
    'horse-call': {
      tr: 'atım nerede|atımı kaybettim|atım yok|atımı nasıl çağırırım|atım uzakta kaldı|ıslık çalıyorum gelmiyor|atım kayboldu|atımı yanıma getirmek|atımı bulamıyorum|at gelmiyor|atı nasıl yanıma alırım',
      en: 'where is my horse|I lost my horse|how do I call my horse|my horse is not coming|whistle for my horse|I cannot find my horse|bring my horse to me',
    },
    'horse-ride': {
      tr: 'at beni üstünden attı|atımdan düştüm|at sürmeyi öğrenmek|atım nefes nefese kaldı|atım terledi|ata nasıl binilir|attan nasıl inerim|at nasıl koşturulur|dörtnala gitmek|atı durdurmak|at geri gitmiyor|atım yoruluyor|at koşmuyor|atım yavaş gidiyor|atı hızlandırmak|at sürmek|at dönmüyor|atla giderken yoruluyor|attan inemiyorum|nal takmak',
      en: 'I fell off my horse|my horse threw me|my horse is out of breath|how do I get on a horse|how do I get off the horse|make my horse run|my horse is tired|my horse is slow|stop the horse|how do I steer the horse|horse stamina runs out|shoe my horse',
    },
    'horse-down': {
      tr: 'atım öldü|atım yerde yatıyor|atım vuruldu|atımı ayağa kaldırmak|atım ayağa kalkmıyor|at diriltici nereden|atım yaralandı|atım kurtlar tarafından yaralandı|atımı iyileştirmek|atımın canı bitti|at bayıldı|atım hareket etmiyor',
      en: 'my horse is dead|my horse will not get up|my horse got shot|revive my horse|my horse is injured|heal my horse|my horse collapsed|my horse is not moving',
    },
    wagon: {
      tr: 'at arabası almak|araba nasıl sürülür|otomobil almak istiyorum|araba nereden alınır|araç var mı|motorlu araba|arabam nerede kaldı|yük arabasına eşya yüklemek|arabaya mal koymak|arabam kayboldu|araba kaç para|otomobil ne zaman çıkıyor|araba sürmek|arabayı geri getirmek',
      en: 'buy a wagon|how do I drive|can I buy a car|where do I get an automobile|where is my wagon|load goods onto the wagon|when do cars appear|are there cars|lost my wagon',
    },
    train: {
      tr: 'trene nasıl binerim|tren bileti almak|hızlı seyahat var mı|başka kasabaya gitmek|uzak kasabaya nasıl giderim|ışınlanmak|posta arabasına binmek|tren nerede|istasyon nerede|tren kaçta|yolculuğu geçmek|otobüs|trende uyumak|tren geçmeyen kasabaya gitmek|posta arabası bileti',
      en: 'how do I take the train|buy a train ticket|is there fast travel|travel to another town|take the stagecoach|where is the train station|teleport|skip the journey|when does the train come',
    },
    carriage: {
      tr: 'özel araba tutmak|şoför tutmak|fayton almak|arabacı tutmak|kendi faytonum|fayton çağırmak|beni gezdirsin|lüks araba|at arabasıyla kendiliğinden gitmek|faytoncu',
      en: 'hire a driver|buy a private coach|call my carriage|be driven around|own a carriage with a coachman',
    },
    hunting: {
      tr: 'nasıl avlanılır|hayvanlar kaçıyor|geyik nerede|hayvanın derisini yüzmek|leşi ne yaparım|avlanmak istiyorum|hayvana yaklaşamıyorum|av hayvanı bulamıyorum|hayvan nasıl vurulur|deri yüzme tuşu|derisini nasıl alırım|ok ile avlanmak|vurduğum hayvanı toplamak|hayvan leşini almak|sessizce avlanmak',
      en: 'how do I hunt|animals keep running away|where are the deer|how do I skin an animal|I cannot get close to animals|I cannot find any animals|hunt with a bow|what do I do with a carcass|get the hide off',
    },
    pelts: {
      tr: 'postları nereye satarım|deriyi kime satayım|leşi satmak|et satmak|kürk satmak|derileri ne yapacağım|post kaç para eder|hangi hayvan para eder|kasaba post satmak|en çok para eden hayvan|avladığım hayvanı satmak|postu eyere yüklemek|hangi hayvanı avlamalıyım para için',
      en: 'where do I sell pelts|who buys hides|sell a carcass|sell meat|what do I do with skins|how much are pelts worth|which animal is worth hunting|who buys fur',
    },
    predators: {
      tr: 'ayı saldırdı|kurtlar saldırıyor|puma üstüme atladı|vahşi hayvan saldırısı|ayıdan nasıl kaçarım|kurt sürüsü|hayvanlar beni öldürüyor|timsah kaptı|tehlikeli hayvanlardan korunmak|ayıyla nasıl savaşılır|geceleri kurtlar geliyor|bir hayvan beni yedi|yırtıcılar',
      en: 'a bear attacked me|wolves are attacking|how do I escape a bear|a cougar jumped me|wild animals keep killing me|how to fight a bear|pack of wolves|alligator got me|dangerous wildlife',
    },
    fishing: {
      tr: 'nasıl balık tutarım|balık nerede tutulur|olta nasıl kullanılır|balık gelmiyor|balık oltadan kurtuluyor|misina kopuyor|hangi balık nerede|yem takmak|balık vurmuyor|balık tutmaya gitmek|göl kenarında balık|makarayı sarmak|balık tutamıyorum',
      en: 'how do I fish|where can I fish|the fish keeps getting away|my line keeps breaking|nothing is biting|how do I use the fishing rod|reel in a fish|best place to fish|I cannot catch fish',
    },
    legends: {
      tr: 'efsanevi hayvan nerede|nadir hayvanlar|efsane av nasıl bulunur|efsanevi balık tutmak|en nadir post|beyaz kurt|dev ayı|efsaneleri bulmak|özel hayvanlar|efsane hayvan izi|gizli hayvan',
      en: 'where are legendary animals|rare animals|how do I find a legendary animal|legendary fish|the rarest pelt|white wolf|giant bear|track a legend',
    },
    gold: {
      tr: 'altın nasıl bulunur|altın aramak|nehirde altın|altın eleme nasıl yapılır|altın nerede çıkar|altın madenciliği|elek nasıl kullanılır|altın tozu|altın çıkarmak istiyorum|altına hücum',
      en: 'how do I find gold|pan for gold|gold in the river|where is gold|how to use the gold pan|gold rush|look for gold',
    },
    ore: {
      tr: 'maden kazmak|gümüş nereden çıkar|demir nerede bulunur|kaya kırmak|kazma ile ne yapılır|cevher nerede|taş kırma|madene girmek|kömür|madencilik yapmak|kayaları kazmak|yeraltına inmek',
      en: 'how do I mine|where is silver|find iron ore|break rocks|what is the pickaxe for|go into the mine|mining ore|dig rocks',
    },
    herbs: {
      tr: 'bitki toplamak|şifalı otlar nerede|ot nasıl toplanır|çiçek toplamak|mantar toplamak|hangi bitki ne işe yarar|bitki satmak|ormanda bitki bulmak|yaban mersini nerede|otları kime satarım|bitki nerede yetişir|meyve toplamak',
      en: 'pick herbs|where do herbs grow|gather flowers|pick mushrooms|what are herbs for|sell herbs|find berries|collect plants',
    },
    treasure: {
      tr: 'hazine nasıl bulunur|hazine haritası buldum|define aramak|gömülü altın|x işareti nerede|kürekle kazmak|harita parçası|definecilik|koleksiyon eşyaları nerede|hazineyi nereye kazacağım|sandık aramak',
      en: 'how do I find treasure|I found a treasure map|buried treasure|where do I dig|x marks the spot|where are collectibles|dig for treasure',
    },
    explore: {
      tr: 'gezilecek yerler|gizli yerler nerede|ilginç yerler|keşfedecek ne var|haritada saklı yerler|hayalet kasaba nerede|harabeler|mağara var mı|kaplıca nerede|dağa çıkmak|görülecek yerler|sır|gizem|deniz feneri',
      en: 'places to explore|secret places|interesting locations|what is there to discover|hidden locations|is there a ghost town|caves|hot springs|ruins|mysteries',
    },
    binoculars: {
      tr: 'dürbün nasıl kullanılır|uzağı görmek|dürbünle bakmak|uzaktaki hayvanı görmek|dürbün nereden alınır|dürbünü elime almak|düşmanları işaretlemek|uzaktan gözetlemek',
      en: 'how do I use binoculars|see far away|look through binoculars|spot animals from afar|mark enemies|zoom in on something far',
    },
    trails: {
      tr: 'yolda bulduğum notlar ne|yol hikayesi ne|tabeladaki yazılar|not topladım|mektup buldum|küçük hikayeler|yol kenarındaki izler|eski notlar|defter sayfası buldum|keşif noktası ne demek',
      en: 'what are the notes I found|trail stories|I found a letter|signs along the road|small stories|I found an old note|collect the pages',
    },
    money: {
      tr: 'param bitti|beş kuruşum yok|meteliksizim|beş parasızım|batmak üzereyim|param yetmiyor|para yapmanın yolları|cebim boş|para nasıl kazanılır|çabuk para kazanmak|fakirim|param yok|parasız kaldım|para lazım|nasıl zengin olurum|en hızlı para kazanma yolu|para kasmak|meteliğe kurşun atıyorum|cebimde para kalmadı|para hilesi|kolay para|geçim sağlamak|nereden para bulurum|züğürt kaldım',
      en: 'I am broke|out of cash|cannot afford anything|penniless|how to earn money quickly|ways to make money|how do I make money|I have no money|I am poor|fastest way to earn|get rich|I need cash|money farming|easy money|money cheat|I am out of money|make a living',
    },
    jobs: {
      tr: 'kimse bana iş vermiyor|iş vermiyorlar|işsizim|bana göre bir iş|çalışacak yer arıyorum|hangi işte çalışmalıyım|iş arıyorum|nerede çalışabilirim|işe girmek istiyorum|günlük iş|çalışıp para kazanmak|madende çalışmak|bana iş lazım|maaşlı iş|vardiya nasıl alınır|çiftlikte çalışmak|limanda iş|amelelik|bugün çalıştım bir daha çalışamıyorum|iş bulamıyorum',
      en: 'nobody gives me a job|I am unemployed|I need work|earn a wage|I am looking for work|where can I work|get a job|day labour|work at the mine|how do I take a shift|I cannot find a job|work on a farm|I worked today can I work again',
    },
    bank: {
      tr: 'parayı bankaya yatırmak|bankadan para çekmek|param güvende mi|faiz veriyor mu|paramı saklamak|hesap açmak|banka hesabım|paramı nerede saklarım|para biriktirmek|bankadaki param|borç para almak|parayı korumak',
      en: 'deposit money|withdraw money|is my money safe|does the bank pay interest|open an account|where do I keep my money|save up money|protect my cash',
    },
    trade: {
      tr: 'eşya satmak istiyorum|nereye satabilirim|kim satın alıyor|eşyalarımı kime satayım|çalıntı mal satmak|dükkan almıyor|neden ucuza alıyorlar|fiyatlar neden farklı|pazarlık yapmak|indirim almak|alışveriş nasıl yapılır|yüzüğü satmak|değerli eşyaları satmak|satış yapmak',
      en: 'I want to sell stuff|who buys items|sell stolen goods|why do shops pay so little|get a discount|how do I shop|where do I sell jewelry|the shop will not buy it|haggle',
    },
    gambling: {
      tr: 'kumar oynamak|kart oynamak|bilek güreşi yapmak|bahis oynamak|kumarda kazanmak|kumarhane nerede|saloonda ne yapılır|para basmak kumarla|zar atmak|oyun masaları nerede|hangi mini oyunlar var|mini oyun|saloonda ne oynanır',
      en: 'play cards|arm wrestling|win at gambling|where can I gamble|place a bet|what mini games are there|minigames|what can I play in the saloon',
    },
    poker: {
      tr: 'en iyi poker eli|full house nedir|blöf yapmak|kaç kart alayım|poker nasıl oynanır|poker kuralları|flop ne demek|texas holdem oynamak|pot nedir|büyük kör ne|floş mu kare mi büyük|hangi el daha güçlü|all in yapmak|pokerde el sıralaması',
      en: 'best poker hand|what beats a flush|how to bluff|how do I play poker|poker rules|texas holdem rules|what is the big blind|order of poker hands|go all in|what is the flop',
    },
    blackjack: {
      tr: 'blackjack kuralları|21 oynamak|yirmi bir nasıl oynanır|krupiye kaçta durur|çiftleri bölmek|ikiye katlamak|sigorta almalı mıyım|blackjack kaç öder',
      en: 'blackjack rules|how do I play twenty one|when does the dealer stand|split my pair|double down|should I take insurance|what does blackjack pay',
    },
    billiards: {
      tr: 'bilardo oynamak|bilardo kuralları|topu sokamıyorum|bilardoda nasıl vurulur|falso vermek|siyah topu sokmak|bilardo masası nerede|istaka nasıl çekilir|8 top oynamak',
      en: 'play pool|pool rules|how do I shoot in billiards|put spin on the ball|pocket the black ball|where is a pool table|play 8 ball',
    },
    darts: {
      tr: 'dart oynamak|dart tahtası nerede|dart kuralları|dartta nişan titriyor|301 nasıl oynanır|dart atmak|dartta nasıl kazanılır',
      en: 'play darts|where is a dartboard|darts rules|my aim shakes in darts|how do I play 301|win at darts|throw darts',
    },
    families: {
      tr: 'kasabalıların çocuğu var mı|kimin çocuğu|kasabalılar evlenir mi|bebek doğdu|ihtiyarlar ölür mü|kasabalı yaşlandı|dükkan oğluna kaldı|babasını öldürdüm|ailesi benden nefret ediyor|bu kişinin karısı kim|npc yaşlanıyor mu|npc aileleri|dükkan sahibi emekli oldu|kasabada kim kimin akrabası',
      en: 'do npcs have families|do npcs age|a baby was born|do old people die|the shop went to the son|I killed his father|his family hates me|who is her husband|who is related to whom|do townsfolk get married|shopkeeper retired|npc families',
    },
    ceremonies: {
      tr: 'düğüne davet edildim|düğün nerede|düğün hediyesi vermek|kasabada düğün var|cenazeye gitmek|cenaze kaçta|kilisede tören var|düğünü kaçırdım|gelini tebrik etmek|düğüne geç kaldım',
      en: 'invited to a wedding|where is the wedding|give a wedding gift|there is a wedding in town|go to a funeral|what time is the funeral|I missed the wedding|congratulate the bride|ceremony at the church',
    },
    gossip: {
      tr: 'herkes yaptığımı biliyor|hakkımda konuşuyorlar|adım nasıl temizlenir|haberler nasıl yayılıyor|öteki kasabada da biliyorlar|kasabada ne konuşuluyor|dedikodu ne zaman unutulur|cinayeti kim duydu|namım yayıldı|insanlar beni nereden tanıyor',
      en: 'everyone knows what I did|they are talking about me|how does news travel|they know about it in the next town too|when do people forget|who heard about the murder|my reputation spread|how do people know me|town gossip',
    },
    favors: {
      tr: 'komşu benden bir şey istedi|atı kaçmış getirmem lazım|kaçan at benden kaçıyor|at ürküyor yakalayamıyorum|ilaç götürmek|doktordan ilaç almak|borçlu para vermiyor|alacağını toplamak|ricadan vazgeçmek|birine iyilik yapmak|dükkanda indirim kazanmak|tanıklık ne işe yarar',
      en: 'a neighbor wants something|bring back his horse|the runaway horse keeps running from me|deliver medicine|pick up medicine from the doctor|he will not pay the debt|collect money for someone|back out of a favor|do someone a favor|get a discount at a shop|what does the alibi do',
    },
    fair: {
      tr: 'panayıra gitmek|panayır hangi kasabada|at yarışına yazılmak|yarışı kazanamıyorum|yarışta ne kadar ödül var|bando çalıyor|yarış saat kaçta|turnuvaya katılmak|haritadaki at nalı ne|festival var mı|şenlik',
      en: 'go to the fair|which town has the fair|sign up for the race|I cannot win the race|how much is the race prize|what time is the race|enter a tournament|what is the horseshoe on the map|is there a festival',
    },
    townfire: {
      tr: 'ev yanıyor|yangın çıktı|yangını söndüremiyorum|kovayı nereden dolduracağım|su dökmek|çanlar çalıyor|evi kurtarmak|bina yandı|kasabada yangın var|itfaiye|evim yanar mı|yanan bina yeniden yapılır mı',
      en: 'a house is on fire|I cannot put out the fire|where do I fill the bucket|throw water|the bells are ringing|save the house|the building burned down|there is a fire in town|can my house burn down|will they rebuild the house',
    },
    mayor: {
      tr: 'başkan olmak istiyorum|aday olmak|seçime katılmak|oy kullanmak|seçimi kazanmak|vergiyi değiştirmek|kasabaya okul yaptırmak|şerif yardımcısı artırmak|belediye kasası|görevden alındım|başkanlıktan istifa|seçim konuşması yapmak|adayı desteklemek|kasabayı yönetmek',
      en: 'I want to be mayor|run for mayor|join the election|cast my vote|win the election|change the tax|build a school in town|hire more deputies|town treasury|I was removed from office|resign as mayor|give an election speech|support a candidate|run the town',
    },
    reactions: {
      tr: 'insanlar neden kaçıyor|silah çekince ne yaparlar|adam ellerini kaldırdı|neden yere eğildiler|npc yumruk sallıyor|npc topallıyor|insanlar neden korkuyor|atım silah sesinden korktu|birine çarptım sendeledi|npc tepkileri',
      en: 'why are people running|what do they do when I draw|he raised his hands|why did they duck|npc is limping|why are people scared|my horse is scared of gunfire|I bumped into someone|npc reactions|he is shaking his fist',
    },
    duel: {
      tr: 'düello nasıl yapılır|düelloya davet etmek|düelloda ölüyorum|hızlı silah çekmek|birine meydan okumak|düello kazanmak|karşılıklı silah çekme|düelloda ne zaman ateş edeceğim|teke tek',
      en: 'how do I duel|challenge someone to a duel|I keep losing duels|quick draw|win a duel|when do I draw in a duel|one on one shootout',
    },
    bounty: {
      tr: 'ödül avcılığı yapmak|aranan adamları yakalamak|şerife suçlu getirmek|ilan panosu nerede|suçluyu teslim etmek|kelle avcısı olmak|ödülümü alamadım|canlı mı ölü mü getireyim|haydut yakalamak|aranan ilanı|ödül parasını almak|yakaladığım adamı ne yapacağım',
      en: 'become a bounty hunter|catch wanted men|bring in a criminal|where are the wanted posters|turn in an outlaw|dead or alive|I did not get my reward|collect a bounty|what do I do with the man I caught',
    },
    business: {
      tr: 'çalışanlara zam yapmak|işçilerin maaşını yükseltmek|işçim gitti|çalışanım istifa etti|personel bulmak|dükkanımı büyütmek|fiyatları nasıl belirlerim|kasadaki parayı almak|dükkan açmak istiyorum|kendi işimi kurmak|işletme satın almak|patron olmak|dükkanım para kazandırmıyor|dükkanım zarar ediyor|müşteri gelmiyor|çalışan işe almak|işçi kovmak|maaşları ödemek|dükkanı yönetmek|dükkanımı satmak|ticaret yapmak|saloon sahibi olmak|kazandığım parayı kasadan almak|ürün fiyatı ayarlamak|personel maaşı artırmak',
      en: 'give my workers a raise|my employee quit|pay my workers|expand my shop|find staff|open my own shop|start a business|buy a business|my shop is losing money|no customers are coming|hire employees|fire a worker|raise wages|manage my store|sell my business|own a saloon|collect the profits|set prices',
    },
    supply: {
      tr: 'dükkanın malı bitti|toptan un nereden|malları sipariş etmek|dükkanda mal bitti|stok bitti|toptan mal nereden alınır|dükkana mal götürmek|mal siparişi|nakliyeci tutmak|sandık taşımak|un nereden alınır|depoyu doldurmak|raf boş|malı kim getirecek|ürün kalmadı|haydutlar malımı çaldı|toptancı nerede|hammadde',
      en: 'order goods for my store|how do I restock|my shop is out of stock|where do I buy wholesale goods|bring supplies to my shop|hire a hauler|order stock|shelves are empty|bandits stole my delivery|where is the wholesaler|raw materials',
    },
    build: {
      tr: 'arsa almak|kasabada bina yapmak|inşaat yapmak|boş arsa|kendi dükkanımı inşa etmek|arsaya ev yapmak|tasarım seçmek|dolar işareti haritada ne|inşaat ne kadar sürer|bina dikmek|arsa fiyatları|kasabada ev yapmak',
      en: 'buy a lot|build in town|construct a building|empty lot|build my own shop|build a house on a lot|what is the dollar sign on the map|how long does construction take',
    },
    monopoly: {
      tr: 'bütün dükkanları almak|piyasayı ele geçirmek|rakibimi batırmak|rakip dükkanı satın almak|tek satıcı olmak|pazar payım|rekabet|tekel olmak|bütün saloonları almak|rakipleri yok etmek',
      en: 'buy every shop|control the market|buy out a rival|crush the competition|what is market share|become a monopoly|own all the saloons',
    },
    ownbank: {
      tr: 'banka sahibi olmak|kendi bankamı açmak|banka satın almak|bankam batıyor|banka işletmek|müşterilere kredi vermek|faiz oranını ayarlamak|bankamda panik|bankacı olmak',
      en: 'own a bank|open my own bank|buy the bank|my bank is failing|run a bank|give out loans|set interest rates|become a banker',
    },
    oil: {
      tr: 'petrol nasıl çıkarılır|petrol nerede|yerdeki siyah lekeler|petrol kuyusu açmak|petrol zengini olmak|kara sızıntı|petrol arazisi almak|kuyu kuru çıktı|rafineri yapmak|petrol satmak|petrolcü olmak',
      en: 'how do I drill for oil|where is oil|black stuff on the ground|dig an oil well|become an oil baron|buy oil land|my well is dry|build a refinery|sell oil',
    },
    influence: {
      tr: 'nüfuzumu artırmak|tanınmış biri olmak|güçlü biri olmak|itibarımı yükseltmek|kasabada söz sahibi olmak|nüfuz ne işe yarar|belediye başkanı olmak|kasabayı yönetmek|kasabayı ele geçirmek|patron seviyesine çıkmak|ünlü olmak',
      en: 'increase my influence|become famous|become powerful|be the mayor|what does influence do|run the town|take over the town|be somebody',
    },
    bribery: {
      tr: 'şerife rüşvet vermek|suçumu sildirmek|parayla kurtulmak|dosyamı kapatmak|rüşvet kabul etmiyor|kanunu satın almak|söylenti çıktı|skandal|ceza yerine para vermek|şerifle anlaşmak',
      en: 'bribe the sheriff|pay to clear my record|buy my way out|the sheriff refused my bribe|make a deal with the law|scandal in the newspaper',
    },
    payroll: {
      tr: 'şerifi satın almak|şerife maaş vermek|şerifi yanıma çekmek|polis bana dokunmasın|kanun göz yumsun|şerif benim adamım olsun|suç işlerken dokunulmazlık',
      en: 'put the sheriff on my payroll|pay the sheriff monthly|own the sheriff|make the law look away|have the police on my side',
    },
    guards: {
      tr: 'koruma tutmak|fedai kiralamak|yanımda adam gezdirmek|silahlı adam tutmak|beni koruyacak biri|çete kurmak|adam toplamak|arkadaş bulmak yanımda savaşsın|korumalarım nerede|yoldaş|ekip kurmak',
      en: 'hire bodyguards|get armed men|someone to protect me|form a gang|hire a crew|have companions|recruit people to fight with me|hired guns',
    },
    wanted: {
      tr: 'yanlışlıkla birini vurdum|kazara adam öldürdüm|yanlışlıkla ateş ettim|başım kanunla dertte|şerif bana kızgın|kanundan nasıl kaçarım|suçum nasıl silinir|aranıyorum ne yapmalıyım|kanundan kaçmak|yıldızlar nasıl gider|polisten kurtulmak|adam öldürdüm|biri beni gördü|suç işledim|kasabalıyı vurdum|kanun adamları kovalıyor|birini kazara öldürdüm|kaç yıldızım var|aranma ne zaman biter|şerif beni vuruyor|kanun peşimi bırakmıyor|saklanmak|birine çarptım|suçsuzum neden arıyorlar',
      en: 'I shot someone by accident|I killed a man by mistake|the law is after me|trouble with the law|accident with a townsperson|I am wanted what do I do|escape the law|get rid of my stars|I killed someone|someone saw me|I committed a crime|the lawmen are chasing me|the sheriff is after me|how long am I wanted|I accidentally hurt someone|hide from the police|lose the cops',
    },
    surrender: {
      tr: 'teslim olmak|cezamı ödemek|hapse girmek|hapisteyim|tutuklandım|kaç gün yatarım|hapisten kaçmak|başımdaki ödülü temizlemek|ödülümü silmek|kaçmaktan yoruldum|suçumu temizlemek|para cezası|kefalet|hapisten çıkmak',
      en: 'give myself up|pay my fine|go to jail|I am in jail|I got arrested|how long is the sentence|escape from jail|clear my bounty|pay off my bounty|get out of prison',
    },
    bountyhunters: {
      tr: 'peşimde avcılar var|ödül avcıları saldırıyor|yolda beni vurdular|kelle avcıları|bir grup atlı beni kovalıyor|neden bana saldırıyorlar yolda|avcılardan kurtulmak|başımda ödül var saldırıyorlar|tanımadığım adamlar ateş ediyor',
      en: 'bounty hunters are after me|men on horses are chasing me|strangers keep attacking me|why do they shoot at me on the road|get rid of bounty hunters|ambushed because of my bounty',
    },
    mask: {
      tr: 'yüzümü gizlemek|maske takmak|tanınmamak için|bandana ne işe yarar|maskeyi çıkarmak|kılık değiştirmek|kimse beni tanımasın|gizli kimlik|maske nereden alınır|suç işlerken yüzüm|maskeyle dükkana girmek',
      en: 'hide my face|wear a mask|not be recognized|what is the bandana for|take off my mask|disguise myself|where do I get a mask',
    },
    lockpick: {
      tr: 'kilidi açamıyorum|kapı kilitli|eve nasıl girerim|kapıyı kırmak|maymuncuk nasıl kullanılır|gece dükkana girmek|kilit açma oyunu|kasayı açmak|içeri giremiyorum|maymuncuğum kırıldı|kapıyı açmıyor|birinin evine girmek|kapı açılmıyor',
      en: 'the door is locked|how do I open a locked door|break down the door|how do I use a lockpick|get into a house|lockpicking minigame|open a safe|my lockpick broke|I cannot get in',
    },
    robbery: {
      tr: 'banka soymak|dükkan soymak|tren soymak|hırsızlık yapmak|birini soymak|posta arabası soymak|kasayı soymak|soygun nasıl yapılır|cebindekileri almak|yankesicilik|kasabalıyı soymak|at çalmak|araba çalmak|insanları haraca bağlamak|haydut olmak|kötü adam olmak',
      en: 'rob a bank|rob a store|rob a train|steal stuff|rob a person|hold up a stagecoach|how do robberies work|pickpocket|steal a horse|be an outlaw|play as a bad guy',
    },
    evidence: {
      tr: 'cesetten nasıl kurtulurum|ölüden kurtulmak|cinayet işledim|cesedi ne yapmalıyım|cesedi gömmek|ölüyü saklamak|cinayeti gizlemek|ceset bulundu|kanıtı yok etmek|mezar kazmak|cesedi suya atmak|öldürdüğüm adamı saklamak|delil bırakmamak|cesedi aramak|ölünün üstünü aramak',
      en: 'get rid of a body|I committed murder|what do I do with a body|bury a corpse|hide the body|cover up a murder|they found the body|destroy evidence|dig a grave|dump the body in water|loot a corpse',
    },
    brawl: {
      tr: 'yumruk atmak|kavga etmek|birini dövmek|yumruklaşma nasıl yapılır|blok yapmak|kaçınmak|birini bayıltmak|sarhoş saldırdı|yakın dövüşte kaybediyorum|bıçakla saldırmak|bar kavgası|tekme atmak|dövüşte yeniliyorum|silahsız dövüşmek',
      en: 'throw a punch|fist fight|beat someone up|how do I block|dodge punches|knock someone out|bar fight|I keep losing fights|fight without weapons|melee combat',
    },
    lasso: {
      tr: 'adam kaçırmak|insan kaçırmak|kement atmak|kement nasıl kullanılır|birini bağlamak|adamı iple yakalamak|birini sürüklemek|elini ayağını bağlamak|atından düşürmek|canlı ele geçirmek|kaçırmak|rehin almak|ipi çözmek|adam kaçıyor yakalayamıyorum|bağladığım kişi kaçtı',
      en: 'throw the lasso|how do I use the lasso|tie someone up|catch someone alive|drag a person|hogtie|pull someone off a horse|kidnap someone|take a hostage|the man I tied up escaped',
    },
    carry: {
      tr: 'yük taşırken yavaşım|karakterim yürümüyor sırtında yük var|birini omzuma almak|adamı ata yüklemek|cesedi taşımak|leşi taşımak|ata yük yüklemek|omzumdakini bırakmak|yükü indirmek|ağır yük|sırtımda taşımak|geyiği ata koymak|yükle koşamıyorum|bir şey taşıyorum koşamıyorum|atın arkasına koymak',
      en: 'I am slow while carrying something|pick someone up|put a body on my horse|carry a carcass|load my horse|drop what I am carrying|carry someone on my shoulder|I cannot run while carrying|put the deer on the horse',
    },
    honor: {
      tr: 'onurum düştü|iyi biri olmak|kötü biri olmak|onur nasıl artar|insanlar bana kötü bakıyor|itibarım kötü|günahlarımdan arınmak|affedilmek|iyilik yapmak|onur ne işe yarar|şerefimi kurtarmak|kötü ün|kasabalılar benden korkuyor|iyi kötü sistemi|karma sistemi|bağış yapmak',
      en: 'my honor dropped|be a good person|be evil|how do I raise honor|I have a bad reputation|redeem myself|what does honor do|people are afraid of me|karma system|good and evil',
    },
    roadevents: {
      tr: 'yolda biri yardım istedi|yolda karşıma çıkan yabancı|yolda pusu|yardım isteyen adam|yolda ne oluyor böyle|rastgele olaylar|kaçırılan adam|devrilmiş araba|kamp ateşindeki yabancı|yolda arabası bozulan|tuzak mıydı|yolda biri bağırıyor|yardım edersem ne olur',
      en: 'someone on the road asked for help|stranger on the road|random events|ambush on the road|kidnapped man|overturned wagon|stranger at a campfire|should I help him|someone is yelling for help',
    },
    stealth: {
      tr: 'gizlice yaklaşmak|görünmeden geçmek|fark edildim|başındaki soru işareti ne|ünlem işareti ne demek|haydut kampı basmak|haydut kampı nerede|sessizce öldürmek|arkadan yaklaşmak|kampı temizlemek|haydutlarla savaşmak|gizli ilerlemek|gölgede saklanmak|haydutları yenemiyorum|kaç haydut var kampta',
      en: 'sneak up on someone|go unnoticed|they spotted me|what is the question mark above heads|exclamation mark meaning|raid a bandit camp|where are bandit camps|silent kill|clear out a camp|how do I fight bandits|hide in the shadows',
    },
    highground: {
      tr: 'tepeden ateş etmek|yüksekte olmak avantaj mı|tepeden bakmak|yüksek yerden vurmak|yokuş aşağı ateş|pusu kurmak|gözetleme yapmak|yukarıdan nişan|haydutlar birbirine ateş ediyor|kurtlar insanlara saldırıyor',
      en: 'shoot from a hill|is high ground an advantage|scout from above|attack from higher ground|set up an ambush|bandits fighting other people',
    },
    social: {
      tr: 'herkes benden nefret ediyor|kimse beni sevmiyor|insanlar bana selam vermiyor|insanlarla konuşmak|selam vermek|biriyle sohbet etmek|birine sataşmak|insanlar bana neden kızgın|kasabalılar benden hoşlanmıyor|özür dilemek|arkadaş edinmek|biriyle arkadaş olmak|laf attı bana|küfür etmek|dostluk kurmak|sevilmek istiyorum|birini kızdırmak|kimse benimle konuşmuyor',
      en: 'everybody hates me|people ignore me|talk to people|say hello|chat with someone|insult someone|why are people mad at me|nobody likes me|apologize to someone|make friends|be friends with someone|he taunted me|nobody talks to me',
    },
    romance: {
      tr: 'karım kızgın|kocam sinirli|eşim bana küstü|eşim bana kızgın|eşimle kavga ettik|karımla aram bozuk|biriyle çıkmak|sevdiğim kişiye ne vermeliyim|çocuk sahibi olmak|çocuk yapabilir miyiz|bebeğimiz olsun|nişanlanmak|düğün yapmak|evlenmek istiyorum|kız arkadaş bulmak|erkek arkadaş|eş bulmak|birine aşık oldum|evlenme teklif etmek|ne hediye almalıyım|çocuğum olsun|karım beni terk etti|kocam nerede|boşanmak|ilişkim kötüye gidiyor|flört etmek|onu nasıl etkilerim|bebek yapmak|yüzük vermek|aile kurmak|eşim küstü|sevgilim olsun',
      en: 'my wife is angry|my husband is mad at me|we had a fight|date someone|get engaged|have a baby|wedding|I want to get married|find a girlfriend|find a boyfriend|propose to someone|what gift should I give her|have a child|my wife left me|get divorced|my relationship is getting worse|how do I flirt|start a family|my husband is angry',
    },
    hotel: {
      tr: 'otelde kalmak|oda kiralamak|otel odam nerede|otelde kapı açılmıyor|üst kata nasıl çıkarım|otelde banyo|odamı bulamıyorum|resepsiyona gitmek|otelde uyumak|merdiven nerede|bodruma inmek|konaklamak',
      en: 'stay at a hotel|rent a room|where is my hotel room|my room will not open|how do I go upstairs|bath at the hotel|I cannot find my room|sleep at the hotel',
    },
    services: {
      tr: 'kasabada ne yapabilirim|hangi binada ne var|dükkanlar ne işe yarar|saloonda ne yapılır|kiliseye gitmek|gazete almak|dua etmek|tapu dairesi ne işe yarar|postanede ne yapılır|telgraf çekmek|mektup göndermek|kasabadaki binalar|hangi dükkanda ne satılıyor',
      en: 'what can I do in town|what is in each building|what can I do at the saloon|go to church|buy a newspaper|pray|what does the land office do|what is the post office for|send a letter',
    },
    clothes: {
      tr: 'kıyafetimi değiştirmek|yeni kıyafet almak|üstümü değiştirmek|şapka takmak|şapkamı düşürdüm|şapkam uçtu|kıyafet nereden alınır|şapka almak|görünüşümü değiştirmek|pantolon|çizme|ayakkabı|daha şık görünmek|ceket giymek|kıyafeti çıkarmak',
      en: 'change my clothes|buy new clothes|change outfit|put on a hat|I lost my hat|where do I buy clothes|change my look|look fancy|take off my coat|boots',
    },
    crafting: {
      tr: 'postlardan kıyafet diktirmek|ayı postundan palto|terziye sipariş vermek|çantamı büyütmek|heybe büyütmek|eyeri büyütmek|daha çok eşya taşımak için|özel kıyafet yaptırmak|post biriktirdim ne yapabilirim|siparişim ne zaman biter|terzi postu almıyor|efsanevi kıyafet|upgrade|taşıma kapasitesi artırma',
      en: 'make clothes from pelts|have a coat made from a bear|order from the tailor|upgrade my satchel|bigger saddle|carry more items|legendary clothing|when is my order ready|increase carrying capacity',
    },
    towns: {
      tr: 'hangi kasabalar var|kasabalar neler|kasaba gelişiyor mu|kasabam küçülüyor|kasaba neden boşaldı|kasabayı geliştirmek|en gelişmiş kasaba|hangi kasabaya yerleşmeliyim|kasabalar arasındaki fark|elektrik ne zaman geliyor|şehir büyüyor mu|hayalet kasabaya dönüşmek|hangi kasabada yaşamalıyım',
      en: 'list of towns|what towns are there|do towns grow|my town is shrinking|help a town grow|which town should I live in|differences between towns|when does electricity arrive|why is the town empty',
    },
    townlife: {
      tr: 'dükkan neden kapalı|dükkanlar kaçta açılıyor|kaçta kapanıyor|gece açık yer|dükkan sahibi yok|kimse yok dükkanda|pazar günü kapalı mı|satıcı nerede|dükkan açılmıyor|insanlar gece nereye gidiyor|tanıdığım kişi taşındı|şerif değişti|sabah açılsın diye beklemek',
      en: 'why is the shop closed|what time do shops open|when do shops close|what is open at night|the shopkeeper is missing|is everything closed on sunday|someone moved away|where do people go at night',
    },
    club: {
      tr: 'kulübe girmek|kulübe üye olmak|kulüp beni içeri almıyor|kapıdaki adam izin vermiyor|zenginlerin kulübü|üyelik kaç para|yüksek bahisli poker|elit kulüp|özel kulüp|kapı görevlisi|yadigarları kime vereceğim',
      en: 'get into the club|join the club|the club will not let me in|the doorman stopped me|membership price|high stakes poker|private club|rich people club|who do I give the heirlooms to',
    },
    property: {
      tr: 'ev satın almak|başımı sokacak bir yer|ev istiyorum|ev almak istiyorum|ev nereden alınır|satılık ev var mı|evim nerede|ev kaç para|ev sahibi olmak|çiftlik satın almak|evde ne yapılır|evime eşya koymak|kiradan kurtulmak|kendi evim olsun|kasabada satılık ev|evimi satmak|göl kenarında ev',
      en: 'I want a house|get a place to live|I want to buy a house|where can I buy a home|houses for sale|how much is a house|own a home|buy a ranch|what can I do in my house|sell my house|house by the lake',
    },
    homestead: {
      tr: 'kendi evimi yapmak|araziye ev kurmak|kazık çakmak|dağa ev yapmak|ev inşa etmek|çiftlik kurmak|tapu almak|evim mühürlendi|kaçak ev|ruhsat|evimi döşemek|mobilya koymak|evin içini düzenlemek|eşya yerleştirmek|kulübe yapmak|bostan ekmek|doğada ev|evi büyütmek',
      en: 'build my own house|build a cabin in the wild|where do I put stakes|start a farm|get a deed|my house got sealed|furnish my home|place furniture|decorate my house|add a garden|build a homestead|expand my house',
    },
    mansion: {
      tr: 'malikane almak|en lüks ev|hizmetçi tutmak|aşçı tutmak|uşak ne işe yarar|büyük ev almak|saray|malikanede yaşamak|konak satın almak|hizmetçi maaşı|zengin evi|hizmetçilerim gitti',
      en: 'buy the mansion|the most luxurious house|hire servants|hire a cook|what does the butler do|live in a mansion|servant wages|my servants left',
    },
    graphics: {
      tr: 'telefonda donuyor|oyun açılmıyor|siyah ekran|oyun çöküyor|oyun kasıyor|oyun donuyor|fps düşük|oyun çok yavaş çalışıyor|takılma yapıyor|bilgisayarım zayıf|akıcı değil|grafikleri düşürmek|kare hızı|oyun ağır|telefon ısınıyor|görüntü bozuk|çözünürlük değiştirmek|sistem gereksinimleri|grafikler kötü görünüyor|kasma sorunu',
      en: 'game is laggy|the game is lagging|it stutters|the game crashes|black screen|the game will not load|the game lags|low frame rate|the game freezes|game runs slowly|my computer is weak|lower the graphics|stuttering|my phone gets hot|change resolution|system requirements|graphics look bad|performance problems',
    },
    settings: {
      tr: 'dili değiştirmek|türkçe yapmak|ingilizce oynamak|ses yok|sesi kısmak|müziği kapatmak|ses çok yüksek|altyazı açmak|yazılar küçük|yazıları büyütmek|tam ekran yapmak|ekran titriyor|sinematiği geçmek|ara sahneyi atlamak|ses gelmiyor oyundan|parlaklık ayarı|çok karanlık görünüyor ekran',
      en: 'change language|play in english|no sound|turn down the volume|turn off the music|subtitles|text is too small|full screen|skip the cutscene|screen is shaking|brightness|the game is too dark',
    },
    memorials: {
      tr: 'mezarlık nerede|mezar ziyareti|ölen kişinin mezarı|birinin cenazesi|çiçek bırakmak|mezara çiçek|kim öldü|arkadaşım öldü mezarı nerede|mezar taşında ne yazıyor|başsağlığı dilemek|ölenler listesi|kasabalı öldü',
      en: 'where is the cemetery|visit a grave|leave flowers on a grave|who died|where is my friend buried|read the headstone|offer condolences|list of the dead',
    },
    /* veri sayfaları: adını değil ihtiyacını yazanlar */
    'item-lantern': {
      tr: 'gece hiçbir şey göremiyorum|karanlıkta önümü göremiyorum|çok karanlık önümü görmüyorum|etrafı aydınlatmak|ışık lazım|gece ışık|karanlıkta nasıl ilerlerim|mağarada karanlık|yolumu aydınlatmak',
      en: 'I cannot see anything at night|it is too dark to see|I need light|light my way|see in the dark|dark cave',
    },
    'item-bandage': { tr: 'yaramı neyle sararım|sargı bezi nereden|kanamayı ne durdurur', en: 'what stops bleeding|wrap a wound' },
    'item-bedroll': { tr: 'kamp için ne lazım|doğada uyumak için ne gerekir', en: 'what do I need to camp|what do I need to sleep outdoors' },
    'item-horse_reviver': { tr: 'atımı ne diriltir|yere yığılan ata ne verilir', en: 'what brings a horse back|item to revive a horse' },
  };
  if (typeof module === 'object' && module.exports) module.exports = P;
  else root.WIKI_PHRASES = P;
})(typeof self !== 'undefined' ? self : this);
