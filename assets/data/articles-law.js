/* Frontier's End Wiki — makaleler: Kanun ve suç */
(function (root) {
  'use strict';
  const A = [
    {
      id: 'wanted', cat: 'law', tags: ['wanted', 'witness', 'bounty'],
      title: { tr: 'Aranma ve kanundan kurtulma', en: 'Being wanted and losing the law' },
      chip: { tr: 'Aranma', en: 'Wanted' },
      q: {
        tr: ['aranmaktan nasıl kurtulurum', 'kanundan nasıl kaçılır', 'aranma seviyesi nasıl düşer', 'şerif peşimde', 'ödülümü nasıl öderim'],
        en: ['how do I lose my wanted level', 'how to escape the law', 'how to get rid of wanted stars', 'the sheriff is after me', 'how do I pay my bounty'],
      },
      a: {
        tr: 'Radardaki **kırmızı alan**, kanunun seni en son gördüğü yerin çevresidir. Bu alanın dışına çık ve **12 saniye görünmeden kal**: aranman biter. Ama başındaki ödül kalır; onu şerif ofisinde ödersin.',
        en: 'The **red area** on the radar is where the law last saw you. Get out of it and **stay unseen for 12 seconds** and the search ends. Your bounty remains, though; pay it off at a sheriff’s office.',
      },
      steps: {
        tr: [
          'Suçunu gören tanık önce en yakın kanun adamına ya da şerif ofisine koşar.',
          'Tanık ulaşmadan onu durdurursan (silah doğrultup [[E]] ile tehdit, rüşvet) suç kayda geçmez.',
          'Kırmızı alan her yıldızda büyür.',
          'Ödülü şerif ofisinde öde ya da teslim ol (para cezası ya da birkaç gün hapis).',
        ],
        en: [
          'A witness first runs to the nearest lawman or sheriff’s office.',
          'Stop them before they get there (aim and intimidate with [[E]], or bribe them) and the crime is never reported.',
          'The red area grows with each star.',
          'Pay the bounty at a sheriff’s office or surrender (a fine or a few days in jail).',
        ],
      },
      tips: {
        tr: ['Kanun suç anındaki şapkanı ve paltonu hatırlar; kıyafet değiştirmek tanınmanı zorlaştırır.', 'Kanun adamlarının gözü önündeki suçlar ve soygunlar anında bildirilir.'],
        en: ['The law remembers the hat and coat you wore; changing clothes makes you harder to recognize.', 'Crimes in front of lawmen, and robberies, are reported instantly.'],
      },
      rel: ['surrender', 'mask', 'bountyhunters'],
    },
    {
      id: 'surrender', cat: 'law', tags: ['surrender', 'wanted'],
      title: { tr: 'Teslim olma, ceza ve hapis', en: 'Surrendering, fines and jail' },
      chip: { tr: 'Teslim olma', en: 'Surrender' },
      q: {
        tr: ['nasıl teslim olunur', 'hapse girersem ne olur', 'şerif ofisinde ateşkes', 'kanun adamı silah doğrultuyor', 'tutuklandım'],
        en: ['how do I surrender', 'what happens in jail', 'truce at the sheriff office', 'a lawman is pointing a gun at me', 'I got arrested'],
      },
      a: {
        tr: 'Düşük aranmada (1–2 yıldız) kanun adamları önce silah doğrultup teslim olmanı ister. [[Q]]’yu **basılı tutarak** ya da [[X]] → **Teslim Ol** ile teslim olursun; uzaktan ve at üstünden de olur. Sonra ya ödülü ceza olarak ödersin ya da 1–7 gün hapis yatarsın.',
        en: 'At low wanted levels (1–2 stars) lawmen first point their guns and order you to surrender. **Hold** [[Q]] or use [[X]] → **Surrender** to give up; it works from a distance and on horseback too. Then you either pay the bounty as a fine or spend 1–7 days in jail.',
      },
      steps: {
        tr: [
          'Aranırken şerif ofisine kendi ayağınla girersen kanun **{{#:c.TRUCE_SEC}} saniye** ateş etmez.',
          'O sürede kanun adamının yanında ya da şerifin masasında **Teslim Ol**.',
          'Ofisten çıkınca süre durur; ateş etmek ya da suç işlemek ateşkesi bozar.',
          'Aranmıyor ama başında ödül varsa şerif seni masaya çağırır, ödülü orada ödersin.',
        ],
        en: [
          'Walk into a sheriff’s office while wanted and the law holds fire for **{{#:c.TRUCE_SEC}} seconds**.',
          'In that time choose **Surrender** next to a lawman or at the sheriff’s desk.',
          'The timer pauses when you step outside; shooting or committing a crime breaks the truce.',
          'If you are not wanted but have a bounty, the sheriff calls you over to pay it at the desk.',
        ],
      },
      tips: {
        tr: ['Ateş edersen, kanun adamına silah doğrultursan ya da kaçarsan ateş açarlar. Cinayet ve kanun adamına saldırı doğrudan çatışma başlatır.'],
        en: ['Shoot, aim at a lawman or run and they open fire. Murder or attacking a lawman starts a gunfight right away.'],
      },
      rel: ['wanted', 'bribery', 'bountyhunters'],
    },
    {
      id: 'bountyhunters', cat: 'law', tags: ['bountyhunter', 'bounty', 'wanted'],
      title: { tr: 'Peşindeki ödül avcıları', en: 'Bounty hunters on your trail' },
      chip: { tr: 'Ödül avcıları', en: 'Bounty hunters' },
      q: {
        tr: ['ödül avcıları peşimde', 'ödül avcılarından nasıl kurtulurum', 'ödül avcısını öldürmek suç mu', 'neden sürekli saldırıya uğruyorum'],
        en: ['bounty hunters are after me', 'how to get rid of bounty hunters', 'is killing bounty hunters a crime', 'why do I keep getting attacked'],
      },
      a: {
        tr: 'Başında **{{$:c.HUNTER_MIN}} ya da daha fazla** ödül varken kasaba dışında 2–4 kişilik ödül avcısı grupları çıkar; ödül büyüdükçe daha sık gelirler. Önce yaklaşıp seslenirler ve bir süre beklerler.',
        en: 'While your bounty is **{{$:c.HUNTER_MIN}} or more**, groups of 2–4 bounty hunters show up outside towns, more often as the bounty grows. They ride up, call out and wait a moment first.',
      },
      steps: {
        tr: [
          '[[Q]] **basılı**: teslim olursun (tutuklanma menüsü açılır).',
          '[[X]] seçeneklerinden ödülün yaklaşık %60’ını verip kurtulursun (ödül başında kalır).',
          'Kaçarsan, onlara nişan alırsan ya da süre dolarsa ateş açarlar.',
          'Onları vurmak suç değildir.',
        ],
        en: [
          'Hold [[Q]] to surrender (the arrest menu opens).',
          'Use the [[X]] options to pay about 60% of the bounty and send them away (the bounty stays on you).',
          'Run, aim at them or let the time run out and they open fire.',
          'Shooting them is not a crime.',
        ],
      },
      tips: {
        tr: ['Ödülünü şerif ofisinde ödersen peşini bırakırlar.', 'Korumalı birinin peşine ödül avcıları daha seyrek düşer.'],
        en: ['Pay off your bounty at a sheriff’s office and they stop coming.', 'Bounty hunters bother people with bodyguards less often.'],
      },
      rel: ['wanted', 'surrender', 'guards'],
    },
    {
      id: 'mask', cat: 'law', tags: ['mask', 'wanted', 'witness', 'clothing'],
      title: { tr: 'Maske ve kılık', en: 'Masks and disguise' },
      chip: { tr: 'Maske', en: 'Mask' },
      q: {
        tr: ['maske nasıl takılır', 'maske ne işe yarar', 'bandana nereden alınır', 'tanınmadan suç işlemek', 'kimliğim açığa çıktı'],
        en: ['how do I wear a mask', 'what does a mask do', 'where to buy a bandana', 'committing crimes without being recognized', 'my identity was revealed'],
      },
      a: {
        tr: '[[V]] ile maskeni tak ya da çıkar. Maskeliyken işlediğin suçlar sana değil, **“maskeli bir yabancıya”** yazılır. Kimse görmeden maskeni çıkarırsan izini kaybederler.',
        en: 'Press [[V]] to put your mask on or take it off. Crimes committed while masked go to **“a masked stranger”**, not you. Take it off where nobody sees and they lose your trail.',
      },
      steps: {
        tr: [
          '**Bandana** ({{$:items.mask_bandana.p}}): genel mağaza, terzi, kaçakçı, kervan. **Çuval maske** ({{$:items.mask_sack.p}}): kaçakçı.',
          'Maskeyi takarken görülürsen işe yaramaz.',
          'Maskeni çıkarırken biri görürse kimliğin açığa çıkar, ödül senin adına geçer.',
        ],
        en: [
          '**Bandana** ({{$:items.mask_bandana.p}}): general store, tailor, fence, caravan. **Sack mask** ({{$:items.mask_sack.p}}): fence.',
          'If someone sees you put the mask on, it is useless.',
          'If someone sees you take it off, your identity is revealed and the bounty goes to your name.',
        ],
      },
      tips: {
        tr: ['Dükkânlar maskeli müşteriye hizmet etmez (kaçakçı hariç); maskeliyken rüşvet de olmaz.'],
        en: ['Shops refuse masked customers (except the fence), and you cannot bribe while masked.'],
      },
      rel: ['wanted', 'robbery', 'clothes'],
    },
    {
      id: 'lockpick', cat: 'law', tags: ['lockpick', 'rob'],
      title: { tr: 'Kilitli kapılar ve maymuncuk', en: 'Locked doors and lockpicks' },
      chip: { tr: 'Maymuncuk', en: 'Lockpick' },
      q: {
        tr: ['kilitli kapı nasıl açılır', 'maymuncuk nereden alınır', 'dükkan kapalı ne yapmalıyım', 'eve nasıl girilir', 'kapı nasıl kırılır'],
        en: ['how do I open a locked door', 'where to buy a lockpick', 'the shop is closed what now', 'how to get into a house', 'how to break down a door'],
      },
      a: {
        tr: 'Evler kilitlidir, dükkânlar gece kapanır. Kapıyı çalabilir, **kırabilir** ya da bir **maymuncukla** sessizce açabilirsin. Maymuncuğu kaçakçı ve seyyar satıcı satar ({{$:items.lockpick.p}}).',
        en: 'Houses are locked and shops close at night. You can knock, **break the door down** or open it quietly with a **lockpick**. Fences and peddlers sell lockpicks ({{$:items.lockpick.p}}).',
      },
      steps: {
        tr: [
          'Kapıda **Maymuncukla Aç**’ı seç.',
          'Gösterge yeşil bölgedeyken basarak pimleri yerine oturt (ev 3, dükkân 4, banka 5 pim).',
          'Iskalarsan kilit tıkırdar, maymuncuk kırılabilir.',
        ],
        en: [
          'Choose **Pick the Lock** at the door.',
          'Press while the gauge is in the green zone to set each pin (house 3, shop 4, bank 5 pins).',
          'Miss and the lock rattles — the pick may break.',
        ],
      },
      tips: {
        tr: ['Kapıyı kırmak ses çıkarır, maymuncuk çıkarmaz; ama görülürsen ikisi de suçtur.', 'Kapanış saatinde içerideysen kapıdan rahatça çıkabilirsin.'],
        en: ['Breaking a door is loud, picking is silent; both are crimes if someone sees you.', 'If you are inside at closing time you can still walk out the door.'],
      },
      rel: ['robbery', 'wanted', 'mask'],
    },
    {
      id: 'robbery', cat: 'law', tags: ['rob', 'wanted', 'money'],
      title: { tr: 'Soygun', en: 'Robbery' },
      chip: { tr: 'Soygun', en: 'Robbery' },
      q: {
        tr: ['dükkan nasıl soyulur', 'banka soygunu', 'yol soygunu', 'birini nasıl soyarım', 'posta arabası soymak'],
        en: ['how do I rob a store', 'bank robbery', 'highway robbery', 'how to rob someone', 'robbing a stagecoach'],
      },
      a: {
        tr: 'Tezgâhta **Dükkanı Soy** ya da bankada **Bankayı Soy** seçeneği vardır; birine silah doğrultup [[E]] ile **Soy** da diyebilirsin. Soygunlar anında bildirilir, bu yüzden maske ve kaçış planı şarttır.',
        en: 'Shop counters offer **Rob the Store** and banks **Rob the Bank**; you can also aim at someone and press [[E]] → **Rob**. Robberies are reported immediately, so bring a mask and an escape plan.',
      },
      steps: {
        tr: [
          'Soyulan dükkânın kasası boşalır ve ancak 3 gün sonra dolar; bankanın kasası 7 günde yenilenir.',
          'Yoldaki yük ve posta arabalarının sürücüsünü indirip yükünü arayabilirsin (soygun ve at hırsızlığı sayılır).',
          'Kendi işletmeni soyamazsın.',
        ],
        en: [
          'A robbed shop’s till is empty and refills only after 3 days; a bank vault refills in 7 days.',
          'You can pull drivers off freight wagons and mail coaches on the road and search the cargo (counts as robbery and horse theft).',
          'You cannot rob your own business.',
        ],
      },
      tips: {
        tr: ['**{{n:achievements.devil}}** başarımı: {{n:achievements.devil.perk}}. Ama onur düşükken kasabalar sana sırt çevirir.'],
        en: ['**{{n:achievements.devil}}** achievement: {{n:achievements.devil.perk}}. Towns turn against you at low honor, though.'],
      },
      rel: ['mask', 'wanted', 'honor'],
    },
    {
      id: 'evidence', cat: 'law', tags: ['body', 'witness', 'carry'],
      title: { tr: 'Cesetler ve kanıt', en: 'Bodies and evidence' },
      chip: { tr: 'Kanıt', en: 'Evidence' },
      q: {
        tr: ['ceset nasıl saklanır', 'ceset nasıl gömülür', 'cesedi suya atmak', 'kanıt nedir'],
        en: ['how do I hide a body', 'how to bury a body', 'throw a body in the water', 'what counts as evidence'],
      },
      a: {
        tr: 'Öldürdüğün masum birinin cesedi **kanıttır**. Biri onu bulduğunda sen yakındaysan suç sana yazılır. Cesedi ıssız bir yere taşıyabilir, suya atabilir ya da **kürekle gömebilirsin**.',
        en: 'The body of an innocent you killed is **evidence**. If someone finds it while you are nearby, the crime is pinned on you. Carry it somewhere remote, sink it in water or **bury it with a shovel**.',
      },
      steps: {
        tr: [
          'Cesedi omzuna al ya da atının eyerine yükle.',
          'Suya bırakılan ceset kan bırakmadan dibe batar (yalnızca ödül hedefi yüzer).',
          'Cesetle ya da bağlı biriyle görülmek de suçtur.',
        ],
        en: [
          'Put the body on your shoulder or load it onto your saddle.',
          'A body left in water sinks without a trace (only bounty targets float).',
          'Being seen with a body or a hogtied person is a crime too.',
        ],
      },
      tips: {
        tr: ['Bağladığın tanık kanuna haber veremez.'],
        en: ['A witness you have hogtied cannot report you.'],
      },
      rel: ['carry', 'wanted', 'lasso'],
    },
    {
      id: 'brawl', cat: 'law', tags: ['melee', 'witness', 'social'],
      title: { tr: 'Yumruk kavgası', en: 'Fistfights' },
      chip: { tr: 'Kavga', en: 'Fistfight' },
      q: {
        tr: ['yumruk atmak suç mu', 'kavga nasıl edilir', 'kavgadan sonra özür', 'yakın dövüş tuşu'],
        en: ['is punching a crime', 'how to start a fight', 'apologize after a fight', 'melee key'],
      },
      a: {
        tr: 'Bir kasabalıya (kanun adamı ve çocuk dışında) yumrukla vurmak hemen suç sayılmaz. Karşılık veren biriyle dövüşmek suç değildir; yumruk kavgasında kimse ölmez. Yakın dövüş tuşu [[F]].',
        en: 'Punching a townsperson (except lawmen and children) is not an instant crime. Fighting someone who hits back is legal, and nobody dies in a fistfight. The melee key is [[F]].',
      },
      steps: {
        tr: [
          'Huysuz biri kolayca kavgaya girer; utangaç, yaşlı ya da seni seven biri pek girmez.',
          'Yenilen “Yeter!” der ya da bayılır.',
          'Teslim olana ya da yere serilene vurmaya devam etmek saldırı suçudur.',
          'Kavgadan sonra **Özür Dile** seçeneği çıkar.',
        ],
        en: [
          'Grumpy folk fight back easily; shy, old or friendly people rarely do.',
          'The loser says “Enough!” or gets knocked out.',
          'Hitting someone who gave up or is down is assault.',
          'After a fight you get an **Apologize** option.',
        ],
      },
      tips: {
        tr: ['Silah dipçiği ve bıçak kavga sayılmaz.'],
        en: ['Gun butts and knives do not count as a fistfight.'],
      },
      rel: ['social', 'honor', 'wanted'],
    },
    {
      id: 'lasso', cat: 'law', tags: ['lasso', 'carry', 'horse', 'bounty'],
      title: { tr: 'Kement ve bağlama', en: 'Lasso and hogtying' },
      chip: { tr: 'Kement', en: 'Lasso' },
      q: {
        tr: ['kement nasıl kullanılır', 'birini nasıl bağlarım', 'atlıyı attan indirmek', 'hayvan nasıl bağlanır', 'kement nereden alınır'],
        en: ['how do I use the lasso', 'how to hogtie someone', 'pull a rider off a horse', 'how to tie up an animal', 'where to buy a lasso'],
      },
      a: {
        tr: '**Kementi** ({{$:weapons.lasso.p}}, silahçı) çarktan seç ve hedefe at. Yakaladığın kişiye yaklaşıp [[Q]]’yu **basılı tutarak** bağlarsın. Uzaklaşırsan (at sırtında da) peşinden sürüklenir; ateş tuşu ipi bırakır.',
        en: 'Pick the **lasso** ({{$:weapons.lasso.p}}, gunsmith) from the wheel and throw it at a target. Walk up to someone you caught and **hold** [[Q]] to hogtie them. Move away (even on horseback) and they get dragged; the fire button lets go.',
      },
      steps: {
        tr: [
          'Atlı birini kementle eyerden çekebilirsin.',
          'Küçük ve orta boy hayvanlar bağlanıp omza alınabilir; bizon ve ayı gibi iri hayvanlar asılıp birkaç saniyede ipi koparır.',
          'Bağlı kişi ya da hayvan bir süre sonra kurtulur.',
          'Yumrukla yere serilen biri ölmez, bayılır; o da bağlanabilir.',
        ],
        en: [
          'You can yank a rider out of the saddle with the lasso.',
          'Small and medium animals can be tied and shouldered; big ones like bison and bears pull hard and snap the rope within seconds.',
          'A hogtied person or animal eventually breaks free.',
          'Someone knocked down with fists is unconscious, not dead, and can be hogtied too.',
        ],
      },
      tips: {
        tr: ['Kement yabani atı evcilleştirmeyi çok kolaylaştırır.'],
        en: ['The lasso makes taming a wild horse much easier.'],
      },
      rel: ['bounty', 'carry', 'horse-tame'],
    },
    {
      id: 'carry', cat: 'law', tags: ['carry', 'horse', 'body', 'pelt'],
      title: { tr: 'Omuzda ve eyerde taşıma', en: 'Carrying on your shoulder and saddle' },
      chip: { tr: 'Taşıma', en: 'Carrying' },
      q: {
        tr: ['ceset nasıl taşınır', 'ata nasıl yüklenir', 'leş nasıl omuza alınır', 'yük taşırken koşamıyorum'],
        en: ['how do I carry a body', 'how to load onto the horse', 'how to shoulder a carcass', 'I cannot run while carrying'],
      },
      a: {
        tr: 'Cesetleri, bağlı ya da baygın kişileri, leşleri ve büyük postları **omzuna alabilir**, atının yanındayken **eyere yükleyebilirsin**. Eyer {{#:c.HORSE_CAP}} birim taşır: kişi ve iri leş 2, post ve küçük leş 1.',
        en: 'You can **shoulder** bodies, hogtied or unconscious people, carcasses and big pelts, and **load them onto your saddle** when next to your horse. The saddle holds {{#:c.HORSE_CAP}} units: a person or big carcass is 2, a pelt or small carcass 1.',
      },
      steps: {
        tr: [
          'Leş ve cesette ikincil eylem (şarjör tuşu, [[R]]) omza alır.',
          'Omzunda yük varken koşamaz, silah kullanamazsın.',
          'Yüklü at biraz yavaşlar.',
          'Omzunda yükle otelin merdivenini çıkamaz, faytona binemezsin.',
        ],
        en: [
          'The secondary action on a carcass or body (the reload key, [[R]]) puts it on your shoulder.',
          'While carrying you cannot run or use weapons.',
          'A loaded horse is a little slower.',
          'You cannot climb hotel stairs or ride the carriage with something on your shoulder.',
        ],
      },
      tips: {
        tr: ['Bayılırsan ya da ölürsen yük olduğun yerde kalır.'],
        en: ['If you faint or die, the load stays where you fell.'],
      },
      rel: ['evidence', 'pelts', 'bounty'],
    },
    {
      id: 'honor', cat: 'law', tags: ['honor', 'influence'],
      title: { tr: 'Onur', en: 'Honor' },
      chip: { tr: 'Onur', en: 'Honor' },
      q: {
        tr: ['onur nasıl artar', 'onur ne işe yarar', 'onurum düştü', 'iyi adam olmak', 'kiliseye bağış'],
        en: ['how do I raise honor', 'what does honor do', 'my honor dropped', 'playing as a good guy', 'church donation'],
      },
      a: {
        tr: 'Onur fiyatları, insanların sana davranışını ve nüfuzunu etkiler. Yabancılara yardım etmek, kiliseye bağış yapmak (50¢) ve dua etmek onuru artırır; suç, rüşvet ve tekelcilik düşürür.',
        en: 'Honor affects prices, how people treat you and your influence. Helping strangers, donating at church (50¢) and praying raise it; crime, bribes and monopolies lower it.',
      },
      steps: {
        tr: [
          'Yolda yaralı yolculara ve sıkışmış yabancılara yardım et.',
          'Kilisede **Kiliseye Bağış Yap** onuru 3 artırır; **Dua Et** günde bir kez yapılır.',
          'Çiftlik hayvanlarını (inek, tavuk) vurmak onur kaybettirir ve görülürse suçtur.',
        ],
        en: [
          'Help wounded travelers and strangers in trouble on the road.',
          '**Donate to the Church** raises honor by 3; you can **Pray** once a day.',
          'Shooting farm animals (cows, chickens) costs honor and is a crime if seen.',
        ],
      },
      tips: {
        tr: ['**{{n:achievements.saint}}** başarımı: {{n:achievements.saint.perk}}. **{{n:achievements.samaritan}}** başarımı: {{n:achievements.samaritan.perk}}.', 'Banka kurmak için onur {{#:c.BANK.honor}} ve üstü gerekir.'],
        en: ['**{{n:achievements.saint}}** achievement: {{n:achievements.saint.perk}}. **{{n:achievements.samaritan}}** achievement: {{n:achievements.samaritan.perk}}.', 'Owning a bank needs honor {{#:c.BANK.honor}} or more.'],
      },
      rel: ['influence', 'services', 'achievements'],
    },

    {
      id: 'roadevents', cat: 'law', tags: ['roadevent', 'honor', 'travel'],
      title: { tr: 'Yol olayları', en: 'Roadside events' },
      chip: { tr: 'Yol olayları', en: 'Road events' },
      q: {
        tr: ['yolda kaçırılan yolcu', 'kamp ateşindeki yabancı', 'devrilmiş yük arabası', 'yolda ne olaylar çıkar', 'yolcuyu nasıl kurtarırım'],
        en: ['kidnapped passenger on the road', 'stranger at the campfire', 'overturned freight wagon', 'what happens on the road', 'how do I rescue a passenger'],
      },
      a: {
        tr: 'Kasabaların dışında bir iki dakikada bir yolda bir olay çıkar: yaralı yolcu, soygun, pusu, kırık araba, seyyar satıcı, düello, av ya da kovalamaca. Bunlara üç canlı sahne de eklenir: **kaçırılan yolcu**, **kamp ateşindeki yabancı** ve **devrilmiş yük arabası**.',
        en: 'Outside towns something happens on the road every minute or two: a wounded traveler, a robbery, an ambush, a broken wagon, a peddler, a duel, a hunt or a chase. Three living scenes join them: a **kidnapped passenger**, a **stranger at the campfire** and an **overturned freight wagon**.',
      },
      steps: {
        tr: [
          '**Kaçırılan yolcu:** haydutların sürdüğü arabanın kasasında elleri bağlı biri vardır. Sürücüyü durdur, kasanın yanında [[Q]] basılı tutup **İplerini Çöz**. Yolcu teşekkür eder, para verir ve şerefin artar; araba sana kalır.',
          '**Kamp ateşindeki yabancı (gece):** **Ateşin Başına Otur** ve sohbeti dinle. Sonunda bir söylenti, bir takas ya da kahve ve hikâye çıkar; bazen de bir tuzak.',
          '**Devrilmiş yük arabası:** önce **Sürücüye Yardım Et**, sonra [[Q]] basılı **Arabayı Doğrult**. Dağılan sandıkları omzuna alıp kasaya koy; sürücü sandık başına öder.',
          'Sandıkları açıp yağmalayabilirsin; sürücü görürse suçtur ve şerefin düşer.',
        ],
        en: [
          '**Kidnapped passenger:** someone with bound hands rides in the bed of a wagon driven by bandits. Stop the driver, then hold [[Q]] beside the bed to **Untie the Ropes**. The passenger thanks you, pays you and your honor rises; the wagon is yours.',
          '**Stranger at the campfire (night):** choose **Sit by the Fire** and listen. It ends with a rumor, a trade, or coffee and a story; sometimes it is a trap.',
          '**Overturned freight wagon:** first **Help the Driver**, then hold [[Q]] to **Right the Wagon**. Shoulder the scattered crates and load them into the bed; the driver pays per crate.',
          'You can break the crates open and loot them; if the driver sees, it is a crime and costs you honor.',
        ],
      },
      tips: {
        tr: ['Karışmazsan kaçıranların arabası yolcuyla birlikte gözden kaybolur.', 'Olaylar sen uzaklaşınca toplanır ve kaydedilmez.'],
        en: ['If you do not step in, the kidnappers’ wagon disappears with the passenger.', 'Events are cleared once you ride away and are not saved.'],
      },
      rel: ['honor', 'carry', 'wanted'],
    },
    {
      id: 'stealth', cat: 'law', tags: ['stealth', 'witness', 'body'],
      title: { tr: 'Gizlenme, fark edilme ve haydut kampları', en: 'Stealth, being spotted and bandit camps' },
      chip: { tr: 'Gizlenme', en: 'Stealth' },
      q: {
        tr: ['fark edilmeden nasıl yaklaşırım', 'soru işareti ne demek', 'haydut kampına gizlice girmek', 'haydudu sessizce bayıltmak', 'haydutlar teslim olur mu', 'gece kampa baskın'],
        en: ['how do I sneak up without being seen', 'what does the question mark mean', 'sneak into a bandit camp', 'knock out a bandit silently', 'do bandits surrender', 'raid a bandit camp after dark'],
      },
      a: {
        tr: 'Haydutlar, ödül hedefleri ve aranırken kanun adamları seni ancak **görür ya da duyarsa** fark eder. Önleri iyi görür, yanları zayıf, arkaları kördür. Gece fenersiz, çömelerek ve yavaş gidersen çok daha geç fark ederler. Başlarının üstündeki sarı **?** şüphelendiklerini, kırmızı **!** seni fark ettiklerini gösterir.',
        en: 'Bandits, bounty targets and, while you are wanted, lawmen only notice you if they **see or hear** you. They see well ahead of them, poorly to the sides and not at all behind. At night, without a lantern, crouched and moving slowly, you are spotted much later. A yellow **?** over their heads means they are suspicious; a red **!** means they have spotted you.',
      },
      steps: {
        tr: [
          '[[C]] ile çömel; durmak da görünürlüğünü azaltır, koşmak ve at sırtı artırır. Duvar, kaya ve ağaç görüşü keser.',
          'Fenerin yanıyorsa ya da bir ateşin, lambanın ışığındaysan görünürsün.',
          'Haydutlar akşam ateşin başına oturur, gece yarısından şafağa uyur; bir nöbetçi kampın çevresini dolaşır.',
          'Uyuyan ya da sırtı dönük bir haydudun yanına çömelerek sokul ve [[Q]]’yu basılı tutarak **Bayılt**; uyuyanı **Sessizce Bağla**.',
          'Kamp arkadaşının cesedini gören alarma geçer ve çevreyi arar.',
          'Morali kırılan haydut silahını atıp teslim olabilir ya da kaçar.',
        ],
        en: [
          'Crouch with [[C]]; standing still also makes you harder to see, while running or riding makes it easier. Walls, rocks and trees block sight.',
          'A lit lantern, or standing in the light of a fire or lamp, gives you away.',
          'Bandits sit around the fire in the evening and sleep from midnight to dawn; one guard patrols the camp’s edge.',
          'Creep up crouched on a sleeping bandit or one whose back is turned and hold [[Q]] to **Knock Out**; tie a sleeper with **Tie Up Quietly**.',
          'Anyone who finds a campmate’s body raises the alarm and searches the area.',
          'A bandit whose morale breaks may throw down their gun and surrender, or run.',
        ],
      },
      tips: {
        tr: ['Gözden kaybolursan seni son gördükleri yerde ararlar, bir süre sonra vazgeçerler.', '**Fark edilme göstergesi** Ayarlar → Görüntü’den kapatılabilir.'],
        en: ['Once you break line of sight they search where they last saw you and give up after a while.', 'The **detection indicator** can be turned off in Settings → Display.'],
      },
      rel: ['highground', 'bounty', 'lasso'],
    },
    {
      id: 'highground', cat: 'law', tags: ['highground', 'shoot', 'binoculars'],
      title: { tr: 'Yüksek zemin, gözcülük ve NPC çatışmaları', en: 'High ground, scouting and NPC fights' },
      chip: { tr: 'Yüksek zemin', en: 'High ground' },
      q: {
        tr: ['yüksek zeminin avantajı', 'tepeden ateş etmek', 'nişangahtaki ok ne demek', 'dürbünle tepeden bakmak', 'haydutlar yolcuları soyar mı', 'kurtlar başkalarına saldırır mı'],
        en: ['advantage of high ground', 'shooting from a hill', 'what does the arrow by the crosshair mean', 'binoculars from a hilltop', 'do bandits rob travelers', 'do wolves attack other people'],
      },
      a: {
        tr: 'Hedefinden yüksekteysen isabetin ve menzilin artar; aşağıdan yukarı ateş edenin azalır. Nişan alırken nişangâhın yanında altın **▲** yukarıda, kırmızı **▼** aşağıda olduğunu gösterir. Haydutlar da bunu bilir: pusu için ve siper ararken yüksek yerleri seçer.',
        en: 'When you are higher than your target, your accuracy and range improve; shooting uphill makes them worse. While aiming, a gold **▲** next to the crosshair means you are above and a red **▼** means you are below. Bandits know this too: they pick high spots for ambushes and when looking for cover.',
      },
      steps: {
        tr: [
          '**Gözcülük:** tepede **dürbün** çok daha uzağa bakar ve haritanın geniş bir kısmını açar.',
          'Dürbünle gördüğün hayvanlar, haydutlar, kanun adamları ve yolcular 3 dakika radarda ve haritada işaretli kalır.',
          'Vahşi batı yalnız sana karşı işlemez: haydutlar yolcuları soyar, kurtlar ve pumalar avlanır, kanun adamları araya girer.',
          'Soyguncuyu ya da yolcuya saldıran yırtıcıyı vurursan kurtarılan yolcu teşekkür eder, para verir ve şerefin artar.',
        ],
        en: [
          '**Scouting:** from a hilltop the **binoculars** see much farther and reveal a wide part of the map.',
          'Animals, bandits, lawmen and travelers you spot through the binoculars stay marked on the radar and map for 3 minutes.',
          'The frontier does not only revolve around you: bandits rob travelers, wolves and cougars hunt, and lawmen step in.',
          'Shoot a robber, or a predator attacking a traveler, and the rescued traveler thanks you, pays you and your honor rises.',
        ],
      },
      tips: {
        tr: ['Gözetleme tepelerinde dürbün her zaman en uzağa bakar.'],
        en: ['On lookout hills the binoculars always reach their full range.'],
      },
      rel: ['binoculars', 'aim', 'stealth'],
    },
  ];
  if (typeof module === 'object' && module.exports) module.exports = A;
  else (root.WIKI_ARTICLES = root.WIKI_ARTICLES || []).push(...A);
})(typeof self !== 'undefined' ? self : this);
