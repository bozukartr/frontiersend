/* Frontier's End Wiki — makaleler: Kasaba hayatı, mülk ve ayarlar */
(function (root) {
  'use strict';
  const A = [
    {
      id: 'social', cat: 'town', tags: ['greet', 'honor', 'price'],
      title: { tr: 'Selamlaşma, kışkırtma ve kasabalılar', en: 'Greeting, antagonizing and townsfolk' },
      chip: { tr: 'Selamlaşma', en: 'Greeting' },
      q: {
        tr: ['nasıl selam verilir', 'kasabalılar beni sevmiyor', 'kışkırtma nasıl yapılır', 'laf atana karşılık vermek', 'dükkan sahibi indirim yapar mı'],
        en: ['how do I greet people', 'townsfolk do not like me', 'how to antagonize someone', 'talk back to someone who taunts me', 'do shopkeepers give discounts'],
      },
      a: {
        tr: 'Önündeki kişiye [[E]] ile **selam ver**, [[Q]] ile **kışkırt** (kanun adamı kışkırtılmaz). Kasabalılar seni hatırlar: selamlaştıkça ısınırlar; soyduğun, saldırdığın ya da tehdit ettiğin kişiler sana soğur.',
        en: 'Press [[E]] to **greet** the person in front of you and [[Q]] to **antagonize** them (not lawmen). Townsfolk remember you: greetings warm them up, while people you rob, attack or threaten turn cold.',
      },
      steps: {
        tr: [
          'Biri el sallayınca **Selamla** ile karşılık ver; karşılık vermezsen bozulabilir.',
          'Laf atıldıktan hemen sonra **Karşılık Ver** seçeneği çıkar.',
          'Seni seven dükkân sahibi %10’a kadar indirim yapar; nefret eden zam yapar.',
          'At üstünde yanından geçtiğine [[E]]’ye **kısa basarak** selam verirsin; basılı tutmak attan indirir.',
        ],
        en: [
          'When someone waves, reply with **Greet**; ignore them and they may take offense.',
          'Right after someone taunts you, a **Talk Back** option appears.',
          'A shopkeeper who likes you gives up to 10% off; one who hates you charges more.',
          'On horseback, **tap** [[E]] to greet someone you ride past; holding it gets you off the horse.',
        ],
      },
      tips: {
        tr: ['Her sakinin bir mizacı vardır (şakacı, huysuz, utangaç, dedikoducu, dindar, sakin); adının yanında yazar.'],
        en: ['Every resident has a temperament (jokey, grumpy, shy, gossipy, devout, calm), shown next to their name.'],
      },
      rel: ['favors', 'families', 'gossip', 'reactions'],
    },
    {
      id: 'romance', cat: 'town', tags: ['romance', 'greet', 'property'],
      title: { tr: 'Flört ve evlilik', en: 'Courtship and marriage' },
      chip: { tr: 'Evlilik', en: 'Marriage' },
      q: {
        tr: ['nasıl evlenirim', 'evlenme teklifi', 'sevgili nasıl bulunur', 'hediye ne vermeliyim', 'yakınlık nasıl artar'],
        en: ['how do I get married', 'how to propose', 'how to find a partner', 'what gift should I give', 'how to raise affection'],
      },
      a: {
        tr: 'Her kasabada tanışabileceğin biri yaşar. Onunla günde bir kez **Sohbet Et**, **hediye ver**; yakınlık 80’e ulaşınca **Evlenme Teklif Et** seçeneği açılır. Evlenmek için bir **evin** olmalı.',
        en: 'Each town has someone you can court. **Chat** with them once a day and **give gifts**; at 80 affection the **Propose Marriage** option appears. You need a **home** to marry.',
      },
      steps: {
        tr: [
          'Temiz ol ve onurunu yüksek tut; kirli ya da kötü ünlüyken sohbet az işe yarar.',
          'Hediyeler: kır çiçeği, çikolata, mücevher, parfüm, şampanya.',
          '**Altın yüzük** teklifin kabul edilmesini garantiler.',
          'Ev: satın aldığın bir mülk ya da kurduğun (mühürlü olmayan) bir yapı.',
          'Yakınlığı **Günlük → İlişkiler**’de görürsün.',
        ],
        en: [
          'Stay clean and keep your honor up; talking while dirty or disreputable helps little.',
          'Gifts: wildflowers, chocolate, jewelry, perfume, champagne.',
          'A **gold ring** guarantees a yes.',
          'Home: a property you bought or a house you built (not sealed).',
          'See affection in **Journal → Relationships**.',
        ],
      },
      tips: {
        tr: ['Karizma yeteneği sohbeti daha etkili yapar.', '**{{n:achievements.married}}** başarımı: {{n:achievements.married.perk}}.'],
        en: ['The Charisma skill makes your chats count for more.', '**{{n:achievements.married}}** achievement: {{n:achievements.married.perk}}.'],
      },
      rel: ['property', 'clean', 'social'],
    },
    {
      id: 'hotel', cat: 'town', tags: ['hotel', 'sleep', 'clean'],
      title: { tr: 'Otel', en: 'Hotels' },
      chip: { tr: 'Otel', en: 'Hotel' },
      q: {
        tr: ['otelde nasıl uyunur', 'otel odası nasıl kiralanır', 'oda kapısı açılmıyor', 'otelin üst katına nasıl çıkılır', 'otelde banyo nerede'],
        en: ['how to sleep at the hotel', 'how to rent a hotel room', 'the room door will not open', 'how to go upstairs in the hotel', 'where is the hotel bath'],
      },
      a: {
        tr: 'Resepsiyondan oda kirala ({{$:svc.room}}, bir gün geçerli). **Soldaki** merdivene güney ucundan girip sonuna kadar yürüyerek üst kata çık; yalnızca **kiraladığın odanın** kapısı açılır. Odandaki yatakta uyu.',
        en: 'Rent a room at reception ({{$:svc.room}}, valid for a day). Walk into the **left-hand** stairs from their south end and keep going to reach the upper floor; only **the room you rented** opens. Sleep in your room’s bed.',
      },
      steps: {
        tr: [
          'İnmek için üst kattaki merdiven boşluğuna yürü.',
          'Otel senin işletmense oda ve banyo ücretsizdir.',
          'Resepsiyondan **Banyo Tut** ({{$:svc.bath}}) dersen su ısıtılır; **sağdaki** merdivenden bodruma in, banyonun kapısı sana açılır.',
        ],
        en: [
          'To go down, walk into the stairwell on the upper floor.',
          'If the hotel is your business, the room and the bath are free.',
          'Choose **Rent a Bath** ({{$:svc.bath}}) at reception and the water is heated; take the **right-hand** stairs down to the basement, where your bath is open.',
        ],
      },
      tips: {
        tr: ['Aranırken görevli seni merdivenlere bırakmaz; omzunda yükle de merdiven çıkılmaz.'],
        en: ['The clerk will not let you use the stairs while you are wanted, and you cannot climb them while carrying something.'],
      },
      rel: ['sleep', 'clean', 'save'],
    },
    {
      id: 'services', cat: 'town', tags: ['shop', 'price', 'doctor', 'church', 'news'],
      title: { tr: 'Kasaba binaları ve hizmetler', en: 'Town buildings and services' },
      chip: { tr: 'Hizmetler', en: 'Services' },
      q: {
        tr: ['kasabada neler var', 'hangi binada ne yapılır', 'gazete nereden alınır', 'söylenti nasıl dinlenir', 'kilisede ne yapılır', 'tapu dairesi'],
        en: ['what is there in town', 'what can I do in each building', 'where to read the newspaper', 'how to hear rumors', 'what can I do at church', 'land office'],
      },
      a: {
        tr: 'Bütün binalara girilir; hizmetler içerideki tezgâhta ya da eşyanın başında alınır. Kasabaya göre genel mağaza, saloon, şerif, doktor, silahçı, kasap, ahır, otel, banka, kilise, berber, terzi, postane ve daha fazlası bulunur.',
        en: 'Every building can be entered, and services are bought at the counter or the relevant fixture inside. Depending on the town you find a general store, saloon, sheriff, doctor, gunsmith, butcher, stable, hotel, bank, church, barber, tailor, post office and more.',
      },
      steps: {
        tr: [
          '**Saloon / cantina**: içki, sıcak yemek (50¢), poker, Yirmi Bir, dart, bilek güreşi, söylenti ({{$:svc.rumor}}), koruma.',
          '**Genel mağaza / postane**: gazete (10¢); gazeteler kasabaların son gelişmelerini yazar.',
          '**Kilise**: bağış (50¢, onur +3) ve günde bir kez dua.',
          '**Tapu dairesi / ilçe binası**: satılık mülkler, işletmeler, arsalar, tapu ve petrol arazisi. İkisi de olmayan kasabada **Tapu İşleri**’ne şerif, banka ya da mağaza bakar.',
          '**Ahır**: at, tımar, yük arabası, posta arabası ve nakliyeciler.',
        ],
        en: [
          '**Saloon / cantina**: drinks, hot meals (50¢), poker, blackjack, darts, arm wrestling, rumors ({{$:svc.rumor}}), bodyguards.',
          '**General store / post office**: newspapers (10¢), which report what is happening to the towns.',
          '**Church**: donations (50¢, +3 honor) and a daily prayer.',
          '**Land office / county office**: properties, businesses, lots, deeds and oil land for sale. In towns with neither, the sheriff, bank or store handles **Deeds**.',
          '**Stable**: horses, grooming, freight wagons, stagecoaches and haulers.',
        ],
      },
      tips: {
        tr: ['Dükkânlar gece kapanır ve kilitlenir.', 'Haritada soldaki açıklamadan bir bina türüne tıklarsan en yakını işaretlenir.'],
        en: ['Shops close and lock at night.', 'Click a building type in the map legend to mark the nearest one.'],
      },
      rel: ['map', 'trade', 'towns'],
    },
    {
      id: 'clothes', cat: 'town', tags: ['clothing', 'temperature', 'mask', 'barber'],
      title: { tr: 'Kıyafet ve görünüm', en: 'Clothing and appearance' },
      chip: { tr: 'Kıyafet', en: 'Clothing' },
      q: {
        tr: ['kıyafet nereden alınır', 'şapka nereden alınır', 'görünümümü nasıl değiştiririm', 'terzi ne satar', 'saç modeli değiştirmek'],
        en: ['where to buy clothes', 'where to buy a hat', 'how to change my look', 'what does the tailor sell', 'change my hairstyle'],
      },
      a: {
        tr: 'Paltolar, ceketler ve şapkalar **terzide** satılır; saç ve sakalını **berber** değiştirir. Giysiler hem görünüşü hem sıcaklığı etkiler.',
        en: 'Coats, jackets and hats are sold at the **tailor**; the **barber** changes your hair and beard. Clothes affect both your look and your temperature.',
      },
      steps: {
        tr: [
          'Sıcak tutanlar: kürk manto ({{$:items.coat_fur.p}}), kuzu postu ceket ({{$:items.coat_sheep.p}}), uzun palto ({{$:items.coat_duster.p}}), panço.',
          'Serin tutanlar: keten gömlek ({{$:items.coat_linen.p}}), geniş kenarlı ve hasır şapka.',
          'Şapkalar: kovboy, ova, melon, kasket, silindir, kürk başlık, bone ve daha fazlası.',
          'Kanun suç anındaki şapkanı ve paltonu hatırlar; kıyafet değiştirmek tanınmanı zorlaştırır.',
        ],
        en: [
          'Warm: fur coat ({{$:items.coat_fur.p}}), sheepskin coat ({{$:items.coat_sheep.p}}), duster ({{$:items.coat_duster.p}}), poncho.',
          'Cool: linen shirt ({{$:items.coat_linen.p}}), wide-brimmed and straw hats.',
          'Hats: cowboy, plains, bowler, flat cap, top hat, fur cap, bonnet and more.',
          'The law remembers the hat and coat you wore during a crime; a change of clothes makes you harder to recognize.',
        ],
      },
      tips: {
        tr: ['Terzi kullanılmış giysileri yarı fiyatına geri alır.'],
        en: ['Tailors buy used clothes back at half price.'],
      },
      rel: ['temperature', 'clean', 'mask'],
    },
    {
      id: 'crafting', cat: 'town', tags: ['tailorcraft', 'clothing', 'pelt', 'satchel'],
      title: { tr: 'Postundan diktir: giysi, heybe ve eyer', en: 'Sew from your pelts: garments, saddlebags and saddles' },
      chip: { tr: 'Postundan Diktir', en: 'Sew From Pelts' },
      q: {
        tr: ['postlarla ne yapılır', 'terziye post götürmek', 'heybe nasıl büyütülür', 'eyer nasıl büyütülür', 'kurt postundan palto', 'efsanevi giysi nasıl yapılır'],
        en: ['what can I do with pelts', 'bring pelts to the tailor', 'how to upgrade saddlebags', 'how to upgrade the saddle', 'wolf pelt coat', 'how to make a legendary garment'],
      },
      a: {
        tr: 'Postlar satmanın ötesinde işe yarar: kasabadaki **terzide** **Postundan Diktir** de. Terzi kendi postundan dükkânda bulunmayan giysiler diker ve heybeni büyütür; ahırdaki **saraç** eyerini büyütür.',
        en: 'Pelts are good for more than selling: ask a town **tailor** to **Sew From Your Pelts**. The tailor makes garments no shop carries from your own pelts and enlarges your saddlebags; the **saddler** at the stable enlarges your saddle.',
      },
      steps: {
        tr: [
          'Postlar çantandan, omzundan ya da kapıdaki atının eyerinden alınır; ücret peşin. Sipariş birkaç saatte hazır olur, hazır olunca haber gelir; aynı kasabanın terzisinden (eyerde ahırından) teslim alırsın.',
          'Giysiler: **{{n:items.coat_buck}}** ({{$:tailor.coat_buck.fee}}), **{{n:items.coat_wolf}}** ({{$:tailor.coat_wolf.fee}}), **{{n:items.coat_cougar}}**, **{{n:items.coat_gator}}**, **{{n:items.coat_bison}}**, **{{n:items.coat_bear}}**. Her birinin sıcaklığı ve ek etkisi kendi sayfasında.',
          'Her efsanevi posttan eşsiz bir giysi: **{{n:items.coat_lg_ghost}}**, **{{n:items.coat_lg_scar}}**, **{{n:items.coat_lg_gold}}**, **{{n:items.coat_lg_crown}}**, **{{n:items.coat_lg_iron}}**, **{{n:items.coat_lg_tooth}}**.',
          'Heybe: **{{n:satchel.1}}** {{x:satchel.1.mul}}, **{{n:satchel.2}}** {{x:satchel.2.mul}}, **{{n:satchel.3}}** {{x:satchel.3.mul}}. Yiyecek, ilaç, bitki, av ürünü, değerli ve koleksiyon eşyalarının taşıma sınırını büyütür; sırayla diktirilir.',
          'Eyer (saraç): **{{n:saddle.1}}** {{#:saddle.1.cap}}, **{{n:saddle.2}}** {{#:saddle.2.cap}} birim yük taşır (başta {{#:c.HORSE_CAP}}).',
        ],
        en: [
          'Pelts are taken from your satchel, your shoulder or your horse’s saddle at the door; the fee is paid up front. An order is ready in a few hours, you are told when it is, and you pick it up from the same town’s tailor (or stable, for a saddle).',
          'Garments: **{{n:items.coat_buck}}** ({{$:tailor.coat_buck.fee}}), **{{n:items.coat_wolf}}** ({{$:tailor.coat_wolf.fee}}), **{{n:items.coat_cougar}}**, **{{n:items.coat_gator}}**, **{{n:items.coat_bison}}**, **{{n:items.coat_bear}}**. Each one’s warmth and extra effect is on its own page.',
          'A unique garment from every legendary pelt: **{{n:items.coat_lg_ghost}}**, **{{n:items.coat_lg_scar}}**, **{{n:items.coat_lg_gold}}**, **{{n:items.coat_lg_crown}}**, **{{n:items.coat_lg_iron}}**, **{{n:items.coat_lg_tooth}}**.',
          'Saddlebags: **{{n:satchel.1}}** {{x:satchel.1.mul}}, **{{n:satchel.2}}** {{x:satchel.2.mul}}, **{{n:satchel.3}}** {{x:satchel.3.mul}}. They raise the carry limit of food, medicine, herbs, animal goods, valuables and collectibles; sewn in order.',
          'Saddle (saddler): **{{n:saddle.1}}** {{#:saddle.1.cap}}, **{{n:saddle.2}}** {{#:saddle.2.cap}} load units (from {{#:c.HORSE_CAP}}).',
        ],
      },
      tips: {
        tr: ['Bir sipariş bitmeden aynısı verilmez; sende olan giysi yeniden diktirilmez.', '{{n:achievements.tailor}} başarımı siparişleri hızlandırır.'],
        en: ['You can’t place the same order twice before it’s done, or re-order a garment you already have.', 'The {{n:achievements.tailor}} achievement makes orders faster.'],
      },
      rel: ['clothes', 'pelts', 'legends', 'satchel'],
    },
    {
      id: 'towns', cat: 'town', tags: ['town', 'travel'],
      title: { tr: 'Kasabalar ve gelişimleri', en: 'Towns and how they grow' },
      chip: { tr: 'Kasabalar', en: 'Towns' },
      q: {
        tr: ['kaç kasaba var', 'kasabalar nasıl büyür', 'kasaba neden geriliyor', 'saint clement nerede', 'kasabaya elektrik ne zaman gelir', 'hayalet kasaba'],
        en: ['how many towns are there', 'how do towns grow', 'why is my town declining', 'where is saint clement', 'when does electricity arrive', 'ghost town'],
      },
      a: {
        tr: '13 kasaba vardır: Harlow, Saint Clement, Dust Creek, Silver Ridge, Cedar Falls, Cypress Bend, Fort Redstone, Coyote Springs, Carver Junction, Brine Cove, Longhorn, San Rafael ve Millbrook. Kasabalar yıllar içinde **büyür ya da geriler**; dünya {{#:c.DEV_END_YEAR}} yılına kadar gelişir.',
        en: 'There are 13 towns: Harlow, Saint Clement, Dust Creek, Silver Ridge, Cedar Falls, Cypress Bend, Fort Redstone, Coyote Springs, Carver Junction, Brine Cove, Longhorn, San Rafael and Millbrook. Towns **grow or decline** over the years; the world keeps developing until {{#:c.DEV_END_YEAR}}.',
      },
      steps: {
        tr: [
          'Basamaklar: köy, kasaba, gelişmiş kasaba, şehir, büyük şehir. Saint Clement en zengin şehirdir.',
          'Gelişimi kasabanın türü, demiryolu, çevredeki haydutlar ve suçlar etkiler.',
          'Senin işletmelerin ve mülklerin büyüyen kasabayı öne çeker; temizlediğin kamplar ve teslim ettiğin kaçaklar da yardım eder.',
          'Büyüyen kasabaya yeni binalar, taş sokaklar ve elektrik gelir; gerileyende dükkânlar tahta perdeyle kapanır.',
          'Binalar da tek tek gelişir: yıpranmış, sade, boyalı, tuğla, iki katlı, şehir binası. Çalışma birkaç gün sürer, cepheye iskele kurulur.',
          '**Günlük → Kasabalar** her kasabanın durumunu ve son gelişmeleri gösterir.',
        ],
        en: [
          'Tiers: village, town, thriving town, city, big city. Saint Clement is the richest city.',
          'Growth depends on the town’s type, the railroad, nearby bandits and crime.',
          'Your businesses and property help a growing town along; clearing camps and turning in outlaws helps too.',
          'Growing towns get new buildings, paved streets and electricity; in declining ones shops get boarded up.',
          'Buildings improve one by one too: weathered, plain, painted, brick, two storeys, city building. The work takes a few days behind scaffolding.',
          '**Journal → Towns** shows each town’s state and the latest developments.',
        ],
      },
      tips: {
        tr: ['Gazeteler ve gazeteci çocuk kasabalardaki gelişmeleri duyurur.'],
        en: ['Newspapers and the paperboy announce what is happening in each town.'],
      },
      rel: ['mayor', 'fair', 'services', 'business'],
    },
    {
      id: 'club', cat: 'town', tags: ['club', 'gamble', 'influence'],
      title: { tr: 'Saint Clement Kulübü', en: 'The Saint Clement Club' },
      chip: { tr: 'Kulüp', en: 'Club' },
      q: {
        tr: ['kulübe nasıl üye olunur', 'kulübe neden giremiyorum', 'özel kulüp', 'bilardo nerede'],
        en: ['how to join the club', 'why can I not enter the club', 'private club', 'where is billiards'],
      },
      a: {
        tr: 'Saint Clement’teki özel kulübün kapısı yalnızca üyelere açılır. Kapı görevlisinden **{{$:c.CLUB_FEE}}**’a üye olursun. İçeride puro ve konyak salonu, okuma odası, yüksek bahisli kart odası ve bilardo vardır.',
        en: 'The private club in Saint Clement is members only. Join for **{{$:c.CLUB_FEE}}** at the door. Inside are a cigar and cognac lounge, a reading room, a high-stakes card room and billiards.',
      },
      steps: {
        tr: [
          'Aranırken, maskeliyken ya da kirliyken (temizlik 30’un altında) içeri alınmazsın.',
          'Okuma odasında günün gazetesi okunur; üyelerin konuştuğu bilinmeyen bir yer haritanda işaretlenir.',
          'Barda puro, konyak, şampanya, istiridye ve peynir satılır.',
          '||Okuma odasında, şöminenin karşısındaki koltukta **Cornelius Ashcombe** oturur: ailesinin on yadigârını getirene **$20.000** öder. Yanında teslim edilmemiş bir yadigâr taşıyorsan üye olmasan da içeri alınırsın.||',
        ],
        en: [
          'You are turned away while wanted, masked or dirty (cleanliness below 30).',
          'In the reading room you can read the day’s paper, and an unknown place the members mention gets marked on your map.',
          'The bar sells cigars, cognac, champagne, oysters and cheese.',
          '||**Cornelius Ashcombe** sits in the armchair facing the reading-room fireplace: he pays **$20,000** to whoever brings back his family’s ten heirlooms. If you carry an heirloom you haven’t handed over, you are let in even without a membership.||',
        ],
      },
      tips: {
        tr: ['Kulüp üyeliği nüfuzunu da artırır.'],
        en: ['Club membership also raises your influence.'],
      },
      rel: ['gambling', 'influence', 'mansion'],
    },
    {
      id: 'property', cat: 'home', tags: ['property', 'buy', 'sleep', 'earn'],
      title: { tr: 'Mülk satın alma', en: 'Buying property' },
      chip: { tr: 'Mülk', en: 'Property' },
      q: {
        tr: ['ev nasıl satın alınır', 'satılık mülkler', 'çiftlik nasıl alınır', 'kendi evim olsun istiyorum', 'eşyalarımı nerede saklarım'],
        en: ['how do I buy a house', 'properties for sale', 'how to buy a farm', 'I want my own home', 'where can I store items'],
      },
      a: {
        tr: 'Tapu dairesinde **Satılık Mülkler**’den ya da mülkün kendisinde **Mülkü İncele** ile ev alırsın. Baraka ({{$:props.shack.p}}), göl kıyısı kulübe ({{$:props.cabin.p}}), çiftlik ({{$:props.ranch.p}}, günde {{$:props.ranch.income}} gelir) ve konak ({{$:props.estate.p}}) gibi seçenekler vardır.',
        en: 'Buy a home via **Properties for Sale** at a land office, or with **Inspect Property** at the place itself. Options include a shack ({{$:props.shack.p}}), a lakeside cabin ({{$:props.cabin.p}}), a farm ({{$:props.ranch.p}}, earning {{$:props.ranch.income}} a day) and a manor ({{$:props.estate.p}}).',
      },
      steps: {
        tr: [
          'Evinde yatakta uyur ve elle kayıt alırsın.',
          'Sandığa eşya koyup saklarsın.',
          'Evinde ocak varsa yemek pişirirsin.',
          'Mülklerin günlük geliri bankana yatar.',
          'Kasabalarda nadiren bir aile taşınır ve evinin önüne **Satılık Ev** tabelası dikilir; ev tapusu ve eşyasıyla gelir.',
        ],
        en: [
          'Sleep and save in your home’s bed.',
          'Store items in the chest.',
          'Cook at the stove, if your home has one.',
          'Daily income from properties goes to your bank.',
          'Now and then a family leaves town and a **House for Sale** sign goes up; the house comes with its deed and furniture.',
        ],
      },
      tips: {
        tr: ['**Ev Sahibi** başarımı: evde uyumak bütün çekirdekleri doldurur.', 'Evlenmek için bir evin olmalı.'],
        en: ['**Homeowner** achievement: sleeping at home refills every core.', 'You need a home to get married.'],
      },
      rel: ['homestead', 'mansion', 'romance'],
    },
    {
      id: 'homestead', cat: 'home', tags: ['homestead', 'property', 'lot'],
      title: { tr: 'Kendi evini kurmak (arazi kazıkları)', en: 'Building your own home (survey stakes)' },
      chip: { tr: 'Ev kurma', en: 'Homestead' },
      q: {
        tr: ['ev nasıl yapılır', 'arazi kazığı nasıl kullanılır', 'kazık çakamıyorum', 'tapu nasıl alınır', 'evim mühürlendi', 'kulübe nasıl kurulur', 'evimi nasıl döşerim'],
        en: ['how do I build a house', 'how to use survey stakes', 'I cannot place stakes', 'how to get a land deed', 'my home was sealed', 'how to build a cabin', 'how to furnish my home'],
      },
      a: {
        tr: 'Genel mağaza ya da toptancıdan **Arazi Kazıkları** al ({{$:items.stakes.p}}), kasabalardan uzak boş bir araziye çak. Yer uygunsa bir yapı seçersin: **Baraka** ({{#:home.types.hs_shack.days}} gün), **Kütük Kulübe** ({{#:home.types.hs_cabin.days}} gün) ya da **Çiftlik Evi** ({{#:home.types.hs_house.days}} gün).',
        en: 'Buy **Survey Stakes** ({{$:items.stakes.p}}) at a general store or wholesaler and plant them on empty land far from towns. If the spot is valid, pick a building: **Shack** ({{#:home.types.hs_shack.days}} days), **Log Cabin** ({{#:home.types.hs_cabin.days}} days) or **Farmhouse** ({{#:home.types.hs_house.days}} days).',
      },
      steps: {
        tr: [
          'Kasabalara, yollara, raya, suya, bataklığa, kayalık ve kumlu zemine, önemli yerlere ve sık ağaçlığa yakın yerler kabul edilmez.',
          'Fiyat yapıya ve seçtiğin tasarıma göre değişir (baraka {{$-:d.homeRange.hs_shack}}, kulübe {{$-:d.homeRange.hs_cabin}}, çiftlik evi {{$-:d.homeRange.hs_house}}).',
          '**Kendi Tasarımın** ile boyunu, cephesini, çatısını ve verandasını sen seçersin; biten evi **Evi Düzenle** ile eşya eşya döşersin.',
          'Şantiye her gün kendiliğinden ilerler; tabeladan çalışırsan (günde en çok iki kez) hızlanır.',
          'Bitince **ahır** ({{$:home.addons.stable.p}}), **kuyu** ({{$:home.addons.well.p}}) ve **bostan** ({{$:home.addons.garden.p}}) ekleyebilirsin.',
        ],
        en: [
          'Spots near towns, roads, rails, water, swamps, rocky or sandy ground, landmarks or dense woods are refused.',
          'Price depends on the building and the design you pick (shack {{$-:d.homeRange.hs_shack}}, cabin {{$-:d.homeRange.hs_cabin}}, farmhouse {{$-:d.homeRange.hs_house}}).',
          '**Your Own Design** lets you choose the size, walls, roof and porch; once built, **Edit Home** lets you place furniture piece by piece.',
          'Construction moves forward every day; working at the sign (up to twice a day) speeds it up.',
          'Once finished you can add a **stable** ({{$:home.addons.stable.p}}), a **well** ({{$:home.addons.well.p}}) and a **garden** ({{$:home.addons.garden.p}}).',
        ],
      },
      tips: {
        tr: ['Tapu dairesi ya da ilçe binasından **Arazi Tapusu** ({{$:home.deed}}) alırsan yapın yasaldır; ikisi de olmayan kasabada şerife, bankaya ya da mağazaya sor.', 'Yapının kapısındaki ve tabelasındaki menü en yakın tapu yerini haritada işaretler.', 'Tapusuz yapı ihbar edilebilir: 3 gün içinde tapuya bağlamazsan (tapu + {{$:home.fine}} ceza) mühürlenir.'],
        en: ['Buy a **Land Deed** ({{$:home.deed}}) at a land office or county office to make the building legal; in towns with neither, ask the sheriff, bank or store.', 'The menu at the building’s door and sign marks the nearest place for deeds on your map.', 'An undeeded building can be reported: register it within 3 days (deed + {{$:home.fine}} fine) or it gets sealed.'],
      },
      rel: ['property', 'build', 'sleep'],
    },
    {
      id: 'mansion', cat: 'home', tags: ['mansion', 'property', 'carriage'],
      title: { tr: 'Malikane ve hizmetçiler', en: 'The mansion and servants' },
      chip: { tr: 'Malikane', en: 'Mansion' },
      q: {
        tr: ['malikane nasıl alınır', 'hizmetçi nasıl tutulur', 'aşçı ne yapar', 'uşak ne işe yarar'],
        en: ['how do I buy the mansion', 'how to hire servants', 'what does the cook do', 'what is the butler for'],
      },
      a: {
        tr: 'Saint Clement’in kuzeydoğusundaki iki katlı taş malikane **{{$:c.MANSION_PRICE}}**’dır; kapısından ya da tapu dairesinden alınır. Ev gibi kullanılır: yatakta uyku ve kayıt, sandık, ocak ve küvet.',
        en: 'The two-story stone mansion in northeast Saint Clement costs **{{$:c.MANSION_PRICE}}**; buy it at its door or at the land office. It works like a home: sleep and save in bed, plus a chest, stove and tub.',
      },
      steps: {
        tr: [
          'Hizmetçileri üst kattaki çalışma masasından (**Malikane Defteri**) tutarsın.',
          '**Aşçı** (günde {{$:c.SERVANTS.cook.wage}}): sabah 5–11 arası kahvaltı hazırlar.',
          '**Seyis** (günde {{$:c.SERVANTS.groom.wage}}): bahçe kapısına getirdiğin atı tımarlar, besler, dinlendirir.',
          '**Uşak** (günde {{$:c.SERVANTS.butler.wage}}): postları ve değerli eşyaları sandığa kaldırır, faytonu kapıya getirtir.',
        ],
        en: [
          'Hire servants at the desk upstairs (**Mansion Ledger**).',
          '**Cook** ({{$:c.SERVANTS.cook.wage}} a day): makes breakfast between 5 and 11 in the morning.',
          '**Stable Hand** ({{$:c.SERVANTS.groom.wage}} a day): grooms, feeds and rests your horse at the garden gate.',
          '**Butler** ({{$:c.SERVANTS.butler.wage}} a day): puts pelts and valuables away in the chest and has your carriage brought round.',
        ],
      },
      tips: {
        tr: ['Ücretler önce bankadan ödenir; iki gün ücret alamayan hizmetçi işi bırakır.'],
        en: ['Wages come out of the bank first; a servant unpaid for two days quits.'],
      },
      rel: ['property', 'carriage', 'club'],
    },
    {
      id: 'graphics', cat: 'settings', tags: ['graphics', 'settings'],
      title: { tr: 'Grafik ayarları ve performans', en: 'Graphics settings and performance' },
      chip: { tr: 'Performans', en: 'Performance' },
      q: {
        tr: ['oyun kasıyor', 'fps düşük', 'oyun yavaş', 'grafik ayarları', 'ekran kartı seçimi', 'oyun donuyor takılıyor'],
        en: ['the game is lagging', 'low fps', 'the game runs slow', 'graphics settings', 'choose the graphics card', 'the game stutters'],
      },
      a: {
        tr: '**Ayarlar → Grafik → Hazır Ayar**’ı bir kademe düşür (Düşük, Orta, Yüksek, Ultra). Yetmezse **Çözünürlük**’ü **Yarım** yap; kare sayısını en çok bu artırır. Dizüstünde **Ekran Kartı**’nda güçlü kartı seç.',
        en: 'Lower **Settings → Graphics → Preset** by one step (Low, Medium, High, Ultra). If that is not enough, set **Resolution** to **Half**; nothing raises the frame rate more. On a laptop pick the strong GPU under **Graphics Card**.',
      },
      steps: {
        tr: [
          '**FPS Göster** (Ayarlar → Genel) kare sayısını yazar. Telefon 30’da kalıyorsa Düşük Güç Modu’nu kapat ve soğumasını bekle.',
          '**Güneş Gölgeleri**’ni Düşük’e almak ve **Parçacıklar**’ı azaltmak kalabalık yerlerde rahatlatır.',
          '**Kare Hızı Sınırı** (Sınırsız, 144, 120, 60, 30): 60’ı tutturamayan bilgisayarda 30, dalgalanan kare hızından daha akıcı görünür.',
          '**Yumuşatma** (Kapalı, Hafif, Güçlü) kenarları yumuşatır; Kapalı keskin piksel görünümüdür.',
          'Dizüstünde Windows’ta Ayarlar → Sistem → Ekran → Grafik’ten oyuna güçlü kartı seçtir. Linux’ta Steam başlatma seçeneği: prime-run %command%.',
          'Telefonda oyun Orta seviyeyle ve 60 karede açılır. Yavaşlarsa çizim geçici olarak hafifler, rahatlayınca geri gelir; ayarların değişmez.',
        ],
        en: [
          '**Show FPS** (Settings → General) displays the frame rate. If a phone is stuck at 30, turn off Low Power Mode and let it cool down.',
          'Setting **Sun Shadows** to Low and lowering **Particles** helps in crowded places.',
          '**Frame Rate Limit** (Unlimited, 144, 120, 60, 30): on a PC that cannot hold 60, a steady 30 looks smoother than a fluctuating frame rate.',
          '**Smoothing** (Off, Light, Strong) softens edges; Off keeps the crisp pixel look.',
          'On a Windows laptop, assign the strong GPU via Settings → System → Display → Graphics. On Linux use the Steam launch option prime-run %command%.',
          'On a phone the game starts on Medium at 60 frames per second. If it slows down, drawing gets lighter for a while and then recovers; your settings do not change.',
        ],
      },
      tips: {
        tr: ['Masaüstü sürümünde ekran kartı seçimi oyun yeniden açılınca geçerli olur.'],
        en: ['In the desktop version, the graphics card choice applies after a restart.'],
      },
      rel: ['settings', 'controls', 'hud'],
    },
    {
      id: 'settings', cat: 'settings', tags: ['settings', 'language', 'audio', 'hud'],
      title: { tr: 'Dil, ses ve arayüz ayarları', en: 'Language, audio and interface settings' },
      chip: { tr: 'Ayarlar', en: 'Settings' },
      q: {
        tr: ['dil nasıl değiştirilir', 'ingilizceye nasıl geçilir', 'ses ayarları', 'arayüz çok küçük', 'ekran sarsıntısını kapatmak', 'sinematik nasıl geçilir'],
        en: ['how do I change the language', 'switch to turkish', 'audio settings', 'the interface is too small', 'turn off screen shake', 'how to skip a cutscene'],
      },
      a: {
        tr: '**Ayarlar → Genel → Dil** oyunun dilini hemen değiştirir (Türkçe / English). **Ses** sekmesinde ana ses, müzik, efektler, ortam sesleri ve konuşmalar; **Görüntü** sekmesinde arayüz boyutu ve göstergeler ayarlanır.',
        en: '**Settings → General → Language** switches the game language instantly (Türkçe / English). The **Audio** tab has master, music, effects, ambient and voice volume; the **Display** tab has interface size and meters.',
      },
      steps: {
        tr: [
          '**Arayüz Boyutu** (Görüntü): %80–%140.',
          '**Göstergeler** (Görüntü): Gerektiğinde ya da Her Zaman.',
          '**Ekran Sarsıntısı** (Genel): baş döndürüyorsa kapat.',
          '**Görüntü Tonu** ve **Parlaklık** Grafik sekmesinin sonundadır.',
          'Sinematiği geçmek için [[Enter]], [[Space]] ya da [[Esc]]’yi bir saniye basılı tut.',
        ],
        en: [
          '**Interface Size** (Display): 80%–140%.',
          '**Meters** (Display): When Needed or Always.',
          '**Screen Shake** (General): turn it off if it makes you dizzy.',
          '**Color Tone** and **Brightness** are at the bottom of the Graphics tab.',
          'To skip a cutscene, hold [[Enter]], [[Space]] or [[Esc]] for one second.',
        ],
      },
      tips: {
        tr: ['Sinematiklerde Türkçe seslendirme ve altyazı vardır.'],
        en: ['Cutscenes have Turkish voice acting and subtitles.'],
      },
      rel: ['graphics', 'keybinds', 'hud'],
    },

    {
      id: 'memorials', cat: 'town', tags: ['grave', 'death', 'town'],
      title: { tr: 'Mezarlıklar, defin defteri ve anma', en: 'Cemeteries, the burial register and remembrance' },
      chip: { tr: 'Mezarlıklar', en: 'Cemeteries' },
      q: {
        tr: ['mezarlık nerede', 'ölen kasabalı nereye gömülür', 'defin defteri nedir', 'mezara çiçek bırakmak', 'başsağlığı dilemek', 'son vefatlar nerede yazar'],
        en: ['where is the cemetery', 'where are dead townsfolk buried', 'what is the burial register', 'leave flowers on a grave', 'offer condolences', 'where can I see recent deaths'],
      },
      a: {
        tr: 'Kasabaların paylaştığı **dört ortak mezarlık** vardır. Ölen kasabalılar ve yolcular öldükleri yere en yakın mezarlığa gömülür; adları bir **mezar taşına** ve girişteki **defin defterine** yazılır. Yakınları mezarı her bir iki yılda bir ziyaret eder.',
        en: 'There are **four cemeteries** shared by the towns. Townsfolk and travelers who die are buried in the cemetery nearest to where they died; their names go on a **headstone** and in the **burial register** at the gate. Their relatives visit the grave every year or two.',
      },
      steps: {
        tr: [
          'Girişteki taşta [[E]] → **Defin Defterini Oku**: kim, ne zaman, nereden gömüldü; yakınının adı ve sıradaki ziyaret günü.',
          'Bir mezar taşında [[E]] → **Mezar Taşını Oku**.',
          'Mezarın başında [[Q]]’yu basılı tutarak **Çiçek Bırak**: kır çiçekleri birkaç gün mezarda durur.',
          'Ziyaret günü yakını 09.00 ile 17.00 arasında gelip mezarın başında dua eder; ona [[X]] → **Başsağlığı Dile**.',
          'Ölümüne sen sebep olduysan defterde yazar.',
        ],
        en: [
          'At the stone by the gate press [[E]] → **Read the Burial Register**: who was buried, when and from where, plus the relative’s name and next visiting day.',
          'At a headstone press [[E]] → **Read the Headstone**.',
          'Hold [[Q]] at a grave to **Leave Flowers**: the wildflowers stay on the grave for a few days.',
          'On visiting day the relative arrives between 9:00 and 17:00 and prays at the grave; you can [[X]] → **Offer Condolences**.',
          'If you caused the death, the register says so.',
        ],
      },
      tips: {
        tr: ['**Günlük → Kasabalar** son vefatları ve kasaba haberlerini gösterir.', 'Mezarlıkların adları: Çamlık, Gün Doğusu, Akşam Tepesi ve İki Selvi.'],
        en: ['**Journal → Towns** lists recent deaths and town news.', 'The cemeteries are Pinewood, Sunrise, Evening Hill and Twin Cypress.'],
      },
      rel: ['ceremonies', 'townlife', 'death'],
    },
    {
      id: 'townlife', cat: 'town', tags: ['schedule', 'shop', 'town', 'news'],
      title: { tr: 'Kasabalıların günü: dükkân saatleri, planlar ve göç', en: 'A townsperson’s day: shop hours, plans and moving' },
      chip: { tr: 'Dükkân saatleri', en: 'Shop hours' },
      q: {
        tr: ['dükkan ne zaman açılır', 'dükkan neden kapalı', 'dükkan sahibi gelmedi', 'kasabalı bugün ne yapacak', 'kasabalılar başka kasabaya taşınır mı', 'şerif emekli olur mu'],
        en: ['when does the shop open', 'why is the shop closed', 'the shopkeeper has not arrived', 'what is this townsperson doing today', 'do townsfolk move to other towns', 'does the sheriff retire'],
      },
      a: {
        tr: 'Her kasabalının kendine göre bir günü vardır. Dükkân sahibi sabah işe kendi saatinde gelir, akşam kendi saatinde kapatır; bazen geç kalır ya da erken kapatır. Sakinler zamanla başka kasabalara taşınabilir, yıllarca görev yapan şerif emekli olabilir.',
        en: 'Every townsperson has a day of their own. A shopkeeper comes to work at their own hour in the morning and closes at their own hour in the evening; sometimes they are late or close early. Over time residents may move to other towns, and a long-serving sheriff may retire.',
      },
      steps: {
        tr: [
          'Kapalı dükkânın kapısında [[E]] → **Kapalı · Saatlere Bak**: sahibi henüz gelmediyse ne zaman geleceğini, erken kapattıysa yarın uğramanı söyler.',
          'Bir kasabalıya [[X]] → **Bugünkü Planını Sor**: eve mi, kiliseye mi, saloona mı gittiğini, işte mi olduğunu söyler.',
          'Otel, saloon ve istasyon gibi yerler her saat açıktır; gece tezgâhta görevli durur.',
          'Taşınanlar, yerleşenler ve emekli olan şerifler **Günlük → Kasabalar**’daki kasaba haberlerinde yazar.',
        ],
        en: [
          'At a closed shop’s door press [[E]] → **Closed · Check the Hours**: it tells you when the owner should arrive, or to come back tomorrow if they closed early.',
          'Ask a townsperson [[X]] → **Ask About Their Day**: they tell you whether they are heading home, to church or to the saloon, or are at work.',
          'Places like the hotel, saloon and station are open around the clock, with a clerk at the counter at night.',
          'People who move away, newcomers and retiring sheriffs appear in the town news under **Journal → Towns**.',
        ],
      },
      tips: {
        tr: ['Kasabalı senden hoşlanmıyorsa ya da maskeliysen planını anlatmaz.'],
        en: ['A townsperson who dislikes you, or sees you masked, will not tell you their plans.'],
      },
      rel: ['families', 'social', 'towns', 'memorials'],
    },
  ];
  if (typeof module === 'object' && module.exports) module.exports = A;
  else (root.WIKI_ARTICLES = root.WIKI_ARTICLES || []).push(...A);
})(typeof self !== 'undefined' ? self : this);
