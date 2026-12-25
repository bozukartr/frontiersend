/* Frontier's End Wiki — makaleler: Para ve iş */
(function (root) {
  'use strict';
  const A = [
    {
      id: 'money', cat: 'money', tags: ['money', 'earn', 'job', 'hunt', 'bounty'],
      title: { tr: 'Para kazanmanın yolları', en: 'Ways to make money' },
      chip: { tr: 'Para kazanma', en: 'Making money' },
      q: {
        tr: ['nasıl para kazanırım', 'hızlı para kazanmak', 'başlangıçta para nasıl kazanılır', 'zengin olmak', 'en karlı iş'],
        en: ['how do I make money', 'fast money', 'how to earn money early', 'how to get rich', 'most profitable job'],
      },
      a: {
        tr: 'Başta en kolay yollar: **avlanıp postları satmak**, kasabalardaki **günlük işler** (vardiya başına $1–3), **bitki toplamak**, **balık tutmak**, **altın elemek** ve şerifteki **ödül ilanları**. Paran birikince işletme, mülk ve petrole yatırım yap.',
        en: 'The easiest early options are **hunting and selling pelts**, **day jobs** in town ($1–3 a shift), **gathering herbs**, **fishing**, **panning for gold** and the **bounty posters** at the sheriff’s office. Once you have savings, invest in businesses, property and oil.',
      },
      steps: {
        tr: [
          'Avcılık: kızıl geyik, kurt, puma ve ayı postu iyi para eder.',
          'İş: maden, kereste fabrikası, liman, değirmen, imalathane ve çiftlik vardiya başına ücret öder.',
          'Ödül avı: hedefi canlı getirirsen tam ödül alırsın.',
          'Değerli eşyalar (yüzük, saat, altın) kaçakçıya iyi fiyata gider.',
          'Uzun vadede: işletmeler her gün gelir getirir, çiftlik mülkü günde {{$:props.ranch.income}} kazandırır.',
        ],
        en: [
          'Hunting: elk, wolf, cougar and bear pelts pay well.',
          'Jobs: the mine, lumber mill, docks, mill, brewery and farm pay per shift.',
          'Bounties: bring the target in alive for the full reward.',
          'Valuables (rings, watches, gold) sell well to the fence.',
          'Long term: businesses earn every day, and a farm property earns {{$:props.ranch.income}} a day.',
        ],
      },
      tips: {
        tr: ['Paranı bankaya yatır: ölünce kaybolmaz.', 'Al-sat döngüsüyle para basılamaz: dükkânlar her zaman aldıklarından daha ucuza satın alır.'],
        en: ['Bank your money: it is safe if you die.', 'You cannot profit by buying and reselling: shops always buy for less than they sell.'],
      },
      rel: ['jobs', 'pelts', 'business'],
    },
    {
      id: 'jobs', cat: 'money', tags: ['job', 'money', 'earn'],
      title: { tr: 'Günlük işler ve vardiyalar', en: 'Day jobs and shifts' },
      chip: { tr: 'İşler', en: 'Jobs' },
      q: {
        tr: ['nerede çalışabilirim', 'iş nasıl bulunur', 'madende çalışmak', 'vardiya ne kadar kazandırır', 'iş ücreti'],
        en: ['where can I work', 'how to find a job', 'working in the mine', 'how much does a shift pay', 'job wages'],
      },
      a: {
        tr: 'Maden ofisi, kereste fabrikası, liman deposu, değirmen, bira imalathanesi ve çiftlik evinde **vardiyalı** çalışabilirsin. Bir vardiya 4–5 saat sürer ve $1–3 kazandırır.',
        en: 'You can work **shifts** at the mining office, lumber mill, dock warehouse, mill, brewery and farmhouse. A shift lasts 4–5 hours and pays $1–3.',
      },
      steps: {
        tr: [
          '**Maden** en iyi ödeyen iştir ({{$-:jobs.mine.pay}}, {{#:jobs.mine.hours}} saat); bazen cevher de çıkar.',
          '**Kereste** ({{$-:jobs.lumber.pay}}) ve **liman** ({{$-:jobs.docks.pay}}) {{#:jobs.lumber.hours}} saat sürer.',
          '**İmalathane** ve **değirmen** biraz daha az öder ama bira ya da ekmek verebilir.',
          '**Çiftlik** ({{$-:jobs.ranch.pay}}) mısır ve elma verebilir.',
          'Çalışmak uyku, açlık ve susuzluğu azaltır; önce karnını doyur.',
        ],
        en: [
          'The **mine** pays best ({{$-:jobs.mine.pay}}, {{#:jobs.mine.hours}} hours) and sometimes yields ore.',
          '**Lumber** ({{$-:jobs.lumber.pay}}) and the **docks** ({{$-:jobs.docks.pay}}) take {{#:jobs.lumber.hours}} hours.',
          'The **brewery** and **mill** pay a little less but may give beer or bread.',
          'The **farm** ({{$-:jobs.ranch.pay}}) may give corn and apples.',
          'Working drains sleep, hunger and thirst, so eat first.',
        ],
      },
      tips: {
        tr: ['Güç yeteneği iş verimini artırır.', '**{{n:achievements.worker}}** başarımı: {{n:achievements.worker.perk}}.'],
        en: ['The Strength skill raises your job output.', '**{{n:achievements.worker}}** achievement: {{n:achievements.worker.perk}}.'],
      },
      rel: ['money', 'ore', 'skills'],
    },
    {
      id: 'bank', cat: 'money', tags: ['bank', 'money', 'death'],
      title: { tr: 'Banka hesabı: para yatırma ve çekme', en: 'Bank account: deposits and withdrawals' },
      chip: { tr: 'Banka hesabı', en: 'Bank account' },
      q: {
        tr: ['bankaya para nasıl yatırılır', 'para nasıl çekilir', 'faiz', 'param güvende mi', 'ölünce param gider mi'],
        en: ['how do I deposit money', 'how to withdraw money', 'interest', 'is my money safe', 'do I lose money when I die'],
      },
      a: {
        tr: 'Herhangi bir kasabanın bankasında vezneye gidip $1, $10, $50 ya da tümünü yatırır, istediğin zaman çekersin. Bankadaki para **ölünce kaybolmaz** ve her doğum gününde %2 faiz kazanır.',
        en: 'At any town bank’s teller you can deposit $1, $10, $50 or everything, and withdraw whenever you like. Bank money is **safe when you die** and earns 2% interest on each birthday.',
      },
      steps: {
        tr: [
          'Mülklerinin günlük geliri bankaya yatar.',
          'İşletmelerinin kasasını %10 kesintiyle bankana aktarılacak şekilde ayarlayabilirsin.',
          'Nakliyeci, koruma ve hizmetçi ücretleri önce bankadan ödenir.',
        ],
        en: [
          'Daily income from your properties goes into the bank.',
          'You can have your businesses’ tills transferred to the bank for a 10% fee.',
          'Wages for haulers, guards and servants are paid from the bank first.',
        ],
      },
      tips: {
        tr: ['Kendi bankanı kurmak ayrı bir iştir; “Kendi bankanı kurmak” konusuna bak.'],
        en: ['Owning a bank is a different thing; see “Owning a bank”.'],
      },
      rel: ['death', 'ownbank', 'money'],
    },
    {
      id: 'trade', cat: 'money', tags: ['sell', 'buy', 'shop', 'price'],
      title: { tr: 'Alışveriş ve satış', en: 'Buying and selling' },
      chip: { tr: 'Alım-satım', en: 'Trading' },
      q: {
        tr: ['eşya nereye satılır', 'değerli eşyalar nereye satılır', 'en iyi fiyat nerede', 'indirim nasıl alınır', 'dükkan neden bana satmıyor'],
        en: ['where do I sell items', 'where to sell valuables', 'where to get the best price', 'how to get discounts', 'why will the shop not serve me'],
      },
      a: {
        tr: 'Her dükkân her şeyi almaz ve aynı fiyatı vermez: postu kasap, bitkiyi münzevi ve eczane, değerli eşyayı **kaçakçı**, koleksiyon eşyasını kervan en iyi fiyata alır. Genel mağaza çok şey alır ama ucuza.',
        en: 'Shops do not buy everything or pay the same: butchers pay best for pelts, the hermit and pharmacies for herbs, the **fence** for valuables, caravans for collectibles. General stores buy almost anything, but cheaply.',
      },
      steps: {
        tr: [
          'Dükkânda **Alışveriş** → **Sat** sekmesi.',
          'Seni seven dükkân sahibi %10’a kadar indirim yapar; nefret eden zam yapar.',
          'Ticaret yeteneği ve bazı başarımlar fiyatları iyileştirir.',
          'Saint Clement pazarı %25 pahalıdır ama malları daha güçlüdür.',
        ],
        en: [
          'In a shop: **Shopping** → the **Sell** tab.',
          'A shopkeeper who likes you gives up to 10% off; one who hates you charges more.',
          'The Trade skill and some achievements improve prices.',
          'The Saint Clement market is 25% pricier, but its goods are stronger.',
        ],
      },
      tips: {
        tr: ['Dükkânlar maskeli müşteriye hizmet etmez (kaçakçı hariç).'],
        en: ['Shops will not serve a masked customer (except the fence).'],
      },
      rel: ['pelts', 'social', 'mask'],
    },
    {
      id: 'gambling', cat: 'money', tags: ['gamble', 'money', 'club'],
      title: { tr: 'Kumar ve oyun masaları', en: 'Gambling and table games' },
      chip: { tr: 'Kumar', en: 'Gambling' },
      q: {
        tr: ['kumar nerede oynanır', 'saloonda hangi oyunlar var', 'bilek güreşi', 'kumar oynamak', 'kumarda nasıl kazanılır'],
        en: ['where can I gamble', 'what games are in the saloon', 'arm wrestling', 'gambling', 'how do I win at gambling'],
      },
      a: {
        tr: 'Saloon ve cantinalarda **poker**, **Yirmi Bir**, **dart** ve **bilek güreşi** oynanır; kumarhanede bahisler daha yüksektir. **Bilardo** masası olan salonlarda ve Saint Clement Kulübü’ndedir.',
        en: 'Saloons and cantinas offer **poker**, **blackjack**, **darts** and **arm wrestling**; gambling halls have higher limits. **Billiards** is played in saloons with a table and at the Saint Clement Club.',
      },
      steps: {
        tr: [
          'Poker: Texas Hold’em ya da Beş Kart; masada üstten seçilir.',
          'Yirmi Bir: krupiye 17’de durur, yirmi bir üçe iki öder.',
          'Dart ve bilardo: {{$:c.DART_BETS.0}}, {{$:c.DART_BETS.1}} ya da {{$:c.DART_BETS.2}} bahis; bahis büyüdükçe rakip ustalaşır.',
          'Bilek güreşi: 25¢ bahis, günde 3 kez.',
          'Kulübün kart odasında bahisler on kat yüksektir.',
        ],
        en: [
          'Poker: Texas Hold’em or Five-Card Draw; pick one at the top of the table.',
          'Blackjack: the dealer stands on 17 and a blackjack pays three to two.',
          'Darts and billiards: {{$:c.DART_BETS.0}}, {{$:c.DART_BETS.1}} or {{$:c.DART_BETS.2}}; the higher the bet, the better the opponent.',
          'Arm wrestling: 25¢ a bout, 3 times a day.',
          'Stakes in the club’s card room are ten times higher.',
        ],
      },
      tips: {
        tr: ['**{{n:achievements.gambler}}** başarımı: {{n:achievements.gambler.perk}}.', '**{{n:achievements.arm}}** başarımı: {{n:achievements.arm.perk}}.'],
        en: ['**{{n:achievements.gambler}}** achievement: {{n:achievements.gambler.perk}}.', '**{{n:achievements.arm}}** achievement: {{n:achievements.arm.perk}}.'],
      },
      rel: ['poker', 'blackjack', 'billiards', 'darts', 'club'],
    },
    {
      id: 'poker', cat: 'money', tags: ['poker', 'gamble', 'club'],
      title: { tr: 'Poker: Texas Hold’em ve Beş Kart', en: 'Poker: Texas Hold’em and Five-Card Draw' },
      chip: { tr: 'Poker', en: 'Poker' },
      q: {
        tr: ['poker nasıl oynanır', 'texas holdem nasıl oynanır', 'hangi el kazanır', 'pokerde kaç kart değiştirilir', 'poker bahsi kaç para'],
        en: ['how to play poker', 'how to play texas holdem', 'which hand wins', 'how many cards can I swap in poker', 'how much are poker bets'],
      },
      a: {
        tr: 'Kart masasında üç rakiple oynarsın; oyunu üstten seçersin. **Hold’em**’de iki kapalı kartın ve ortadaki beş karttan en iyi beşli kazanır, bahis serbesttir. **Beş Kart**’ta bir kez en çok 3 kart değiştirirsin, bahis sabittir.',
        en: 'You play three opponents at the card table and choose the game at the top. In **Hold’em** the best five cards out of your two and the five on the table win, with no betting limit. In **Five-Card Draw** you swap up to 3 cards once and bets are fixed.',
      },
      steps: {
        tr: [
          'Hold’em’de büyük kör {{$:c.HOLDEM.0}}, {{$:c.HOLDEM.1}} ya da {{$:c.HOLDEM.2}}; Beş Kart’ta giriş {{$:c.POKER_ANTES.0}}, {{$:c.POKER_ANTES.1}} ya da {{$:c.POKER_ANTES.2}}.',
          'Pas, gör ve artır ayrı düğmelerdir; tutar düğmenin üstünde yazar. Hazır artırmalar: yarım pot, pot, hepsi.',
          'Güçlüden zayıfa: floş ruayal, sıralı floş, kare, ful, renk, sıra, üçlü, iki çift, çift, yüksek kart.',
          'Elinin adı kartlarının yanında yazar. Çekilince el hızla biter.',
        ],
        en: [
          'The big blind in Hold’em is {{$:c.HOLDEM.0}}, {{$:c.HOLDEM.1}} or {{$:c.HOLDEM.2}}; the ante in Five-Card Draw is {{$:c.POKER_ANTES.0}}, {{$:c.POKER_ANTES.1}} or {{$:c.POKER_ANTES.2}}.',
          'Fold, call and raise are separate buttons with the amount on them. Quick raises: half pot, pot, all in.',
          'Strongest to weakest: royal flush, straight flush, four of a kind, full house, flush, straight, three of a kind, two pair, pair, high card.',
          'The name of your hand is shown beside your cards. When you fold, the hand finishes quickly.',
        ],
      },
      tips: {
        tr: ['Rakiplerin huyu ayrıdır: kimi temkinli, kimi gevşek, kimi blöfçü.', 'Kulübün kart odasında Hold’em’in körü {{$:c.HOLDEM_CLUB.0}}, {{$:c.HOLDEM_CLUB.1}} ya da {{$:c.HOLDEM_CLUB.2}}’dir.'],
        en: ['Opponents have their own habits: some are careful, some loose, some bluff.', 'In the club’s card room the Hold’em big blind is {{$:c.HOLDEM_CLUB.0}}, {{$:c.HOLDEM_CLUB.1}} or {{$:c.HOLDEM_CLUB.2}}.'],
      },
      rel: ['gambling', 'blackjack', 'club'],
    },
    {
      id: 'blackjack', cat: 'money', tags: ['blackjack', 'gamble'],
      title: { tr: 'Yirmi Bir (blackjack)', en: 'Blackjack' },
      chip: { tr: 'Yirmi Bir', en: 'Blackjack' },
      q: {
        tr: ['blackjack nasıl oynanır', 'yirmi bir kuralları', 'blackjackte bölme nedir', 'sigorta nedir', 'blackjack en yüksek bahis'],
        en: ['how to play blackjack', 'blackjack rules', 'what is splitting in blackjack', 'what is insurance in blackjack', 'highest blackjack bet'],
      },
      a: {
        tr: 'Fişlere dokunarak bahsini koy ve 21’i aşmadan krupiyeyi geç. Krupiye 17’de durur. İki kartla **21** bahsin bir buçuk katını kazandırır.',
        en: 'Tap the chips to bet and beat the dealer without going over 21. The dealer stands on 17. **21** with two cards wins one and a half times your bet.',
      },
      steps: {
        tr: [
          '**İkiye katla**: bahsin iki katına çıkar, bir kart daha alır ve durursun.',
          '**Böl**: aynı değerde iki kartı ayrı ellere ayırırsın; en çok dört el olur.',
          '**Sigorta**: krupiyenin açık kartı assa önerilir, tutarsa ikiye bir öder.',
          'En yüksek bahis: saloon ve cantinada {{$:c.BJ_LIMITS.saloon.max}}, kumarhanede {{$:c.BJ_LIMITS.gambling.max}}, kulüpte {{$:c.BJ_LIMITS.club.max}}.',
        ],
        en: [
          '**Double**: double your bet, take one more card and stand.',
          '**Split**: turn two cards of equal value into separate hands, up to four.',
          '**Insurance**: offered when the dealer shows an ace; pays two to one if it hits.',
          'Highest bet: {{$:c.BJ_LIMITS.saloon.max}} in saloons and cantinas, {{$:c.BJ_LIMITS.gambling.max}} in gambling halls, {{$:c.BJ_LIMITS.club.max}} at the club.',
        ],
      },
      tips: {
        tr: ['Bahsin sonraki elde aynı kalır, bir tuşla yeniden dağıtılır.'],
        en: ['Your bet stays for the next hand; one press deals again.'],
      },
      rel: ['gambling', 'poker', 'club'],
    },
    {
      id: 'billiards', cat: 'money', tags: ['billiards', 'gamble', 'club'],
      title: { tr: 'Bilardo: 8 Top ve Kısa Oyun', en: 'Billiards: 8-Ball and the Short Game' },
      chip: { tr: 'Bilardo', en: 'Billiards' },
      q: {
        tr: ['bilardo nasıl oynanır', 'bilardoda falso nasıl verilir', 'bilardo nerede oynanır', 'siyah top ne zaman sokulur', 'bilardoda faul nedir'],
        en: ['how to play billiards', 'how to put spin on the cue ball', 'where is billiards', 'when do I pocket the 8 ball', 'what is a foul in billiards'],
      },
      a: {
        tr: 'İki oyun vardır. **8 Top**: düz ya da çizgili takımını bitir, sonra siyahı sok. **Kısa Oyun**: ilk dört topu sokan kazanır. Bahis salonda {{$:c.BILLIARD_SALOON.0}}–{{$:c.BILLIARD_SALOON.2}}, kulüpte {{$:c.BILLIARD_BETS.0}}–{{$:c.BILLIARD_BETS.2}}; kazanan iki katını alır.',
        en: 'There are two games. **8-Ball**: clear your solids or stripes, then pocket the black. **Short Game**: first to pocket four wins. Bets are {{$:c.BILLIARD_SALOON.0}}–{{$:c.BILLIARD_SALOON.2}} in saloons and {{$:c.BILLIARD_BETS.0}}–{{$:c.BILLIARD_BETS.2}} at the club; the winner takes double.',
      },
      steps: {
        tr: [
          'Farede imleç nişan alır; basılı tutup geri çekince güç dolar, bırakınca vurulur. İleri itersen vazgeçersin.',
          'Telefonda parmağın nişanı ince ince çevirir, istakayı aşağı çekip bırakırsın.',
          'Beyaz topun resminden **falso** ver: üstten vuruş izletir, alttan vuruş geri çeker, yandan vuruş banttan açılır.',
          'Beyaz deliğe düşerse ya da yanlış topa değerse fauldür; rakip beyazı istediği yere koyar.',
          'Siyahı erken ya da beyazla birlikte sokan kaybeder.',
        ],
        en: [
          'With a mouse the cursor aims; hold and pull back to build power, release to shoot. Push forward to cancel.',
          'On a phone your finger turns the aim finely, and you pull the cue down and let go.',
          'Set **spin** on the picture of the cue ball: high follows, low draws back, side opens the angle off the cushion.',
          'It is a foul if the cue ball drops or touches the wrong ball first; the opponent then places it anywhere.',
          'Pocket the black early, or together with the cue ball, and you lose.',
        ],
      },
      tips: {
        tr: ['Oyun ortasında kalkarsan bahsi kaybedersin.'],
        en: ['Leave in the middle of a game and you lose the bet.'],
      },
      rel: ['gambling', 'darts', 'club'],
    },
    {
      id: 'darts', cat: 'money', tags: ['darts', 'gamble', 'fair'],
      title: { tr: 'Dart', en: 'Darts' },
      chip: { tr: 'Dart', en: 'Darts' },
      q: {
        tr: ['dart nasıl oynanır', 'dart nerede oynanır', '301 nedir', 'dartta nasıl nişan alınır', 'saat turu nedir'],
        en: ['how to play darts', 'where can I play darts', 'what is 301', 'how do I aim in darts', 'what is around the clock'],
      },
      a: {
        tr: 'Saloon, kumarhane ve cantinaların duvarındaki tahtada bir müşteriyle oynarsın. **Basılı tut**: halka küçülür. En küçükken bırak; çok beklersen elin yorulur, halka yeniden büyür.',
        en: 'Play a patron at the board on the wall of saloons, gambling halls and cantinas. **Hold**: the ring shrinks. Release when it is smallest; wait too long and your hand tires and the ring grows again.',
      },
      steps: {
        tr: [
          '**301**: 301’den geriye say, tam sıfıra ilk inen kazanır. Fazla gelen tur silinir.',
          '**Sayı Toplama**: beş turda en çok toplayan kazanır.',
          '**Saat Turu**: 1’den 12’ye kadar sırayla vur.',
          'Bahis {{$:c.DART_BETS.0}}, {{$:c.DART_BETS.1}} ya da {{$:c.DART_BETS.2}}; bahis büyüdükçe rakip ustalaşır.',
        ],
        en: [
          '**301**: count down from 301; the first to hit exactly zero wins. A turn that goes over does not count.',
          '**High Score**: the highest total after five rounds wins.',
          '**Around the Clock**: hit 1 to 12 in order.',
          'Bets are {{$:c.DART_BETS.0}}, {{$:c.DART_BETS.1}} or {{$:c.DART_BETS.2}}; the higher the bet, the better the opponent.',
        ],
      },
      tips: {
        tr: ['Sarhoşken halka büyür.', 'Panayırda {{$:c.FAIR.CUP}} ödüllü dart turnuvası olur.'],
        en: ['The ring is larger when you are drunk.', 'Fairs hold a darts tournament with a {{$:c.FAIR.CUP}} prize.'],
      },
      rel: ['gambling', 'billiards', 'fair', 'drunk'],
    },
    {
      id: 'duel', cat: 'money', tags: ['duel', 'shoot', 'weapon'],
      title: { tr: 'Düello', en: 'Duels' },
      chip: { tr: 'Düello', en: 'Duel' },
      q: {
        tr: ['düello nasıl kazanılır', 'düelloda nasıl ateş edilir', 'düello teklifi', 'düelloyu kaybettim'],
        en: ['how do I win a duel', 'how to shoot in a duel', 'duel challenge', 'I lost the duel'],
      },
      a: {
        tr: 'Bazı yabancılar seni düelloya çağırır; kabul etmek için bir **tabancan** olmalı. **“ÇEK!”** yazısı çıkınca hemen ateş tuşuna ya da [[Enter]]’a bas. Erken davranırsan kaybedersin.',
        en: 'Some strangers challenge you to a duel; you need a **revolver** to accept. When **“DRAW!”** appears, press fire or [[Enter]] at once. Move too early and you lose.',
      },
      steps: {
        tr: [
          'Kazanırsan bahsi alırsın, onurun ve Nişancılık yeteneğin artar.',
          'Kaybedersen ağır yaralanırsın.',
        ],
        en: [
          'Win and you take the bet, plus a little honor and Marksmanship.',
          'Lose and you are badly wounded.',
        ],
      },
      tips: {
        tr: ['Sarhoşken düelloya girme.'],
        en: ['Never duel while drunk.'],
      },
      rel: ['weapons', 'drunk', 'gambling'],
    },
    {
      id: 'bounty', cat: 'money', tags: ['bounty', 'lasso', 'money'],
      title: { tr: 'Ödül avı (ödül ilanları)', en: 'Bounty hunting (bounty posters)' },
      chip: { tr: 'Ödül avı', en: 'Bounty hunting' },
      q: {
        tr: ['ödül ilanı nasıl alınır', 'ödül nasıl teslim edilir', 'hedefi nasıl teslim ederim', 'aranan kişiyi canlı getirmek', 'ödülümü alamadım'],
        en: ['how to take a bounty', 'how to turn in a bounty', 'how do I deliver the target', 'bring the target alive', 'I did not get my reward'],
      },
      a: {
        tr: 'Şerif ofisinde **Ödül İlanları**’ndan bir hedef seç. Hedef ölünce ödül kendiliğinden verilmez: kişiyi **şerif ofisine getirmen** gerekir. Canlı teslim tam ödülü, ceset yarısını kazandırır.',
        en: 'Pick a target from the **Bounty Posters** at a sheriff’s office. The reward is not paid automatically: you have to **bring the person to the sheriff’s office**. Alive pays the full reward, dead pays half.',
      },
      steps: {
        tr: [
          'Ağır yaralanan hedef çoğunlukla yere yığılır; yanına gidip [[Q]]’yu basılı tutarak bağla.',
          'Kementle yakalamak da işe yarar.',
          'Omzundakini ofisin içinde, eyerdekini ofis kapısında ya da şerifin masasında teslim et.',
          'Haydutları da teslim edebilirsin: canlı $5, ceset $2.',
        ],
        en: [
          'A badly wounded target usually collapses; walk up and hold [[Q]] to hogtie them.',
          'Catching them with a lasso works too.',
          'Deliver someone on your shoulder inside the office, or on your saddle at the office door or the sheriff’s desk.',
          'You can turn in bandits too: $5 alive, $2 dead.',
        ],
      },
      tips: {
        tr: ['Bağlı kişi bir süre sonra iplerinden kurtulur; oyalanma.', 'Bağlı ya da baygın biri suda birkaç saniyede boğulur.'],
        en: ['A hogtied person eventually wriggles free, so do not dawdle.', 'A hogtied or unconscious person drowns in water within seconds.'],
      },
      rel: ['lasso', 'carry', 'wanted'],
    },
  ];
  if (typeof module === 'object' && module.exports) module.exports = A;
  else (root.WIKI_ARTICLES = root.WIKI_ARTICLES || []).push(...A);
})(typeof self !== 'undefined' ? self : this);
