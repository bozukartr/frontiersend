/* Frontier's End Wiki — makaleler: Yaşayan kasaba (aileler, törenler, haberler, ricalar, panayır, yangın, belediye, tepkiler) */
(function (root) {
  'use strict';
  const A = [
    {
      id: 'families', cat: 'town', tags: ['family', 'social', 'aging'],
      title: { tr: 'Kasabalı aileler ve yaşlanma', en: 'Town families and growing old' },
      chip: { tr: 'Aileler', en: 'Families' },
      q: {
        tr: ['kasabalıların ailesi var mı', 'kasabalılar yaşlanır mı', 'çocuklar büyür mü', 'dükkan kime kalır', 'birini öldürürsem ailesi ne yapar'],
        en: ['do townsfolk have families', 'do townsfolk grow old', 'do children grow up', 'who inherits a shop', 'what does the family do if I kill someone'],
      },
      a: {
        tr: 'Aynı evde yaşayanlar ailedir: eşler, çocuklar, büyükler. Herkesin yaşı vardır ve yıllar geçtikçe artar; evlenirler, çocukları olur, yaşlanıp ölürler.',
        en: 'People who share a house are a family: couples, children, grandparents. Everyone has an age that rises with the years; they marry, have children, grow old and die.',
      },
      steps: {
        tr: [
          'Çocuk **{{#:c.KIN.WORK}} yaşında** işe girer; anne babası esnafsa çoğu zaman onların dükkânında başlar.',
          'Esnaf {{#:c.KIN.OLD.0}} ile {{#:c.KIN.OLD.1}} yaş arasında işi bırakır; dükkân çocuğuna, eşine ya da çalışanına kalır.',
          'Saçlar {{#:c.KIN.GRAY}} yaşından sonra ağarır. 60’ından sonra eceliyle ölebilirler.',
          'Tanıdıklarını, yaşlarını ve ailelerini **Günlük → İlişkiler**’de görürsün.',
          'Birini öldürürken yüzün görülürse ailesi bunu unutmaz ve seninle bir daha barışmaz. Maskeliysen adın çıkmaz.',
        ],
        en: [
          'A child starts work at **{{#:c.KIN.WORK}}**, often in the parents’ shop if they own one.',
          'Shopkeepers retire between {{#:c.KIN.OLD.0}} and {{#:c.KIN.OLD.1}}; the shop passes to a child, a spouse or an employee.',
          'Hair turns gray after {{#:c.KIN.GRAY}}. After 60 they may die of old age.',
          '**Journal → Relationships** lists the people you know, their ages and their families.',
          'If you kill someone and your face is seen, the family never forgets and never makes peace with you. Wear a mask and your name stays out of it.',
        ],
      },
      tips: {
        tr: ['Eski kayıtlarda kimsenin adı ve yüzü değişmez; akrabalıklar bugünkü sakinlerin üstüne kurulur.'],
        en: ['In older saves nobody’s name or face changes; families are built from the residents you already have.'],
      },
      rel: ['ceremonies', 'social', 'townlife', 'romance'],
    },
    {
      id: 'ceremonies', cat: 'town', tags: ['wedding', 'church', 'grave', 'family'],
      title: { tr: 'Kasabada düğün ve cenaze', en: 'Weddings and funerals in town' },
      chip: { tr: 'Düğün ve cenaze', en: 'Weddings, funerals' },
      q: {
        tr: ['düğüne nasıl gidilir', 'düğün daveti geldi', 'düğün saat kaçta', 'cenaze ne zaman', 'düğüne gitmezsem ne olur'],
        en: ['how do I go to a wedding', 'I was invited to a wedding', 'what time is the wedding', 'when is the funeral', 'what if I miss the wedding'],
      },
      a: {
        tr: 'Seni seven aile seni düğününe **iki gün önceden** çağırır. Düğün kasabanın kilisesinde 10.30 ile 14.00 arasındadır. Eceliyle ölenin cenazesi ertesi gün kalkar: 09.30’da kilise, 12.00’de mezarlık.',
        en: 'A family that likes you invites you to a wedding **two days ahead**. It is held at the town church between 10:30 and 14:00. When someone dies of old age the funeral is the next day: church at 9:30, cemetery at 12:00.',
      },
      steps: {
        tr: [
          'Bugünün ve yarının törenleri **Günlük → İlişkiler**’de yazar.',
          'Nikâhtan sonra eşleri **Tebrik Et**, istersen {{$:c.WED_GIFT}} hediye ver.',
          'Çağrıldığın düğüne gitmezsen kırılırlar.',
          'Cenazede ailesine **Başsağlığı Dile**.',
        ],
        en: [
          'Today’s and tomorrow’s ceremonies are listed under **Journal → Relationships**.',
          'After the vows, **Congratulate** the couple; you can also give a {{$:c.WED_GIFT}} gift.',
          'They are hurt if you were invited and did not come.',
          'At a funeral, **Offer Condolences** to the family.',
        ],
      },
      tips: {
        tr: ['Tören günü yakınlarının dükkânı kapalı olabilir.'],
        en: ['On the day, shops run by close family may be closed.'],
      },
      rel: ['families', 'memorials', 'romance'],
    },
    {
      id: 'gossip', cat: 'town', tags: ['news', 'social', 'honor', 'mask'],
      title: { tr: 'Yayılan haber: hakkında konuşulanlar', en: 'Word gets around: what they say about you' },
      chip: { tr: 'Yayılan haber', en: 'Gossip' },
      q: {
        tr: ['dedikodu nasıl yayılır', 'hakkımda ne konuşuluyor', 'başka kasaba yaptığımı nereden biliyor', 'adım kötüye çıktı', 'insanlar yaptığımı duymuş'],
        en: ['how does gossip spread', 'what are they saying about me', 'how does another town know what I did', 'I have a bad name', 'people heard what I did'],
      },
      a: {
        tr: 'Yaptıkların bir kişiyle başlar ve sokakta konuşula konuşula yayılır. Öteki kasabalara posta arabasıyla birkaç günde ulaşır. Yalnızca **haberi duyanın** sana bakışı değişir.',
        en: 'What you do starts with one person and spreads as people talk. Stagecoaches carry it to other towns within a few days. Only **those who heard** change their mind about you.',
      },
      steps: {
        tr: [
          'Cinayet ve soygun bakışları soğutur; teslim ettiğin kaçak, birine yaptığın iyilik ve söndürdüğün yangın ısıtır.',
          'Kimin ne duyduğunu **Günlük → İlişkiler → Hakkında Konuşulanlar**’da izlersin.',
          'Tanıdığın birine **Kasabada ne konuşuluyor?** diye sorabilirsin.',
          'Haber eskidikçe etkisi söner; cinayet yaklaşık üç hafta, soygun iki hafta konuşulur.',
        ],
        en: [
          'Murder and robbery turn people cold; an outlaw you turned in, a favor you did or a fire you put out warms them up.',
          '**Journal → Relationships → What They Say About You** shows who has heard what.',
          'You can ask someone you know **What are folks talking about?**',
          'The effect fades with time: a murder is talked about for about three weeks, a robbery for two.',
        ],
      },
      tips: {
        tr: ['Yüzünü gören olmadıysa haberde adın geçmez. Suç işlerken maske tak.'],
        en: ['If nobody saw your face, your name is left out. Wear a mask for crimes.'],
      },
      rel: ['honor', 'mask', 'families', 'wanted'],
    },
    {
      id: 'favors', cat: 'town', tags: ['favor', 'social', 'money'],
      title: { tr: 'Komşu ricaları: kaçan at, ilaç, alacak', en: 'Neighbors’ favors: a runaway horse, medicine, a debt' },
      chip: { tr: 'Ricalar', en: 'Favors' },
      q: {
        tr: ['biri benden rica etti', 'kaçan at nasıl yakalanır', 'ilacı nereye götüreceğim', 'borcu nasıl toplarım', 'ricanın karşılığı ne'],
        en: ['someone asked me a favor', 'how do I catch the runaway horse', 'where do I take the medicine', 'how do I collect the debt', 'what do I get for a favor'],
      },
      a: {
        tr: 'Seni seven bir sakin (yakınlık {{#:c.FAV.op}} ve üstü) sokakta seslenir. **Dinle**, sonra **Hallederim** de. Hedef haritada görünür, kalan süre **Günlük → İlişkiler**’de yazar. Aynı anda tek rica olur.',
        en: 'A resident who likes you ({{#:c.FAV.op}} affection or more) calls out in the street. **Listen**, then say **I’ll See to It**. The target shows on your map and the time left is under **Journal → Relationships**. You carry one favor at a time.',
      },
      steps: {
        tr: [
          '**Kaçan at**: koşarak yaklaşma, ürker. Yürüyerek yanına git, **Dizginini Tut**; peşinden gelir. Sahibine teslim et.',
          '**İlaç**: doktordan al, sakinin evinin kapısına bırak. Aynı gün, yaklaşık {{#:c.FAV.h.med}} saat içinde yetiştir.',
          '**Alacak**: borçluya **Borcunu Hatırlat**. Vermezse **Sıkıştır** (onurun azalır) ya da parayı kendi cebinden öde.',
          'Karşılığı: dükkânında {{#:c.FAV.days}} gün boyunca {{%:c.FAV.off}} indirim, haritana işlenen bir yer, bir kezlik tanıklık ya da biraz para.',
          'Tanıklık eden, başına ödül konunca bir kez senden yana konuşur ve ödülü yarıya indirir. Cinayette ve kanun adamına saldırıda işe yaramaz.',
        ],
        en: [
          '**Runaway horse**: do not run up to it, it shies. Walk over and **Take the Reins**; it follows you. Hand it over to the owner.',
          '**Medicine**: pick it up at the doctor’s and leave it at the resident’s door. Do it the same day, within about {{#:c.FAV.h.med}} hours.',
          '**Debt**: **Bring Up the Debt** with whoever owes it. If they refuse, **Lean On Them** (costs honor) or pay it out of your own pocket.',
          'In return: {{%:c.FAV.off}} off at their shop for {{#:c.FAV.days}} days, a place marked on your map, a one-time alibi or a little cash.',
          'With an alibi they speak up for you once when a bounty is put on you, halving it. It does not cover murder or attacking a lawman.',
        ],
      },
      tips: {
        tr: ['Topladığın parayı cebine atarsan kişi bunu unutmaz.'],
        en: ['Pocket the money you collected and that person will not forget it.'],
      },
      rel: ['social', 'families', 'gossip', 'horse-tame'],
    },
    {
      id: 'fair', cat: 'town', tags: ['fair', 'race', 'horse', 'gamble'],
      title: { tr: 'Panayır: at yarışı, tezgâhlar, turnuvalar', en: 'The fair: horse race, stalls, tournaments' },
      chip: { tr: 'Panayır', en: 'Fair' },
      q: {
        tr: ['panayır ne zaman', 'at yarışına nasıl katılırım', 'at yarışı ödülü', 'panayır nerede', 'bilek güreşi turnuvası', 'dart turnuvası'],
        en: ['when is the fair', 'how do I enter the horse race', 'horse race prize', 'where is the fair', 'arm wrestling tournament', 'darts tournament'],
      },
      a: {
        tr: 'Arada bir, gittiğin kasabalardan birine **iki günlüğüne** panayır kurulur (09.00–20.30). Yeri haritada **at nalıyla** görünür. Atlı yarış {{#:c.FAIR.RACES.0}}.00, {{#:c.FAIR.RACES.1}}.00 ve {{#:c.FAIR.RACES.2}}.00’dedir.',
        en: 'Now and then a fair comes to a town you have visited for **two days** (9:00–20:30). A **horseshoe** marks it on the map. Horse races start at {{#:c.FAIR.RACES.0}}:00, {{#:c.FAIR.RACES.1}}:00 and {{#:c.FAIR.RACES.2}}:00.',
      },
      steps: {
        tr: [
          '**At yarışı**: hakeme {{$:c.FAIR.FEE}} verip yazıl, atınla çizgide bekle. Yol boyunca bayrağa git, dön, çizgiye gel.',
          'İlk üç {{$:c.FAIR.PRIZE.0}}, {{$:c.FAIR.PRIZE.1}} ve {{$:c.FAIR.PRIZE.2}} alır. Yoldan uzaklaşan çekilmiş sayılır, kestirme sayılmaz.',
          'Bir panayırda en çok {{#:c.FAIR.MAX}} kez yarışırsın.',
          '**Bilek güreşi ve dart turnuvası**: giriş {{$:c.FAIR.FEE}}, sırayla güçlenen üç rakip, kazanana {{$:c.FAIR.CUP}}. Yenilen elenir.',
          'Dört tezgâhta turta, kavanoz, şeker ve kahve satılır; akşamüstü bando çalar.',
        ],
        en: [
          '**Horse race**: pay the judge {{$:c.FAIR.FEE}} and wait at the line on your horse. Follow the road to the flag, turn and come back.',
          'The first three win {{$:c.FAIR.PRIZE.0}}, {{$:c.FAIR.PRIZE.1}} and {{$:c.FAIR.PRIZE.2}}. Ride too far off the road and you are out; shortcuts do not count.',
          'You can race {{#:c.FAIR.MAX}} times per fair.',
          '**Arm wrestling and darts tournaments**: {{$:c.FAIR.FEE}} to enter, three opponents who get better each time, {{$:c.FAIR.CUP}} for the winner. Lose once and you are out.',
          'Four stalls sell pie, preserves, candy and coffee; a band plays in the late afternoon.',
        ],
      },
      tips: {
        tr: ['Hızlı cins at yarışta fark yaratır. Atın yorgunsa önce dinlendir.', 'Panayır olan kasabada dükkânların daha çok müşteri çeker.'],
        en: ['A fast breed makes a difference in the race. Let a tired horse rest first.', 'Shops draw more customers in a town that has the fair.'],
      },
      rel: ['horse-buy', 'darts', 'gambling', 'towns'],
    },
    {
      id: 'townfire', cat: 'town', tags: ['townfire', 'honor', 'social'],
      title: { tr: 'Kasabada yangın ve kova zinciri', en: 'A fire in town and the bucket line' },
      chip: { tr: 'Yangın', en: 'Fire' },
      q: {
        tr: ['yangın nasıl söndürülür', 'ev yanıyor ne yapmalıyım', 'kova nereden alınır', 'yanan ev ne olur', 'yangın ne zaman çıkar'],
        en: ['how do I put out a fire', 'a house is burning what do I do', 'where do I get a bucket', 'what happens to a burned house', 'when do fires start'],
      },
      a: {
        tr: 'Çanlar çalar ve yanan ev işaretlenir. Kuyudan ya da sokaktaki **su teknesinden** **Kovayı Doldur**, eve yaklaşıp **Suyu Dök**. Erken yetişirsen 4–6 kova yeter.',
        en: 'Bells ring and the burning house is marked. **Fill the Bucket** at the well or the **water trough** in the street, step up to the house and **Throw the Water**. Get there early and 4–6 buckets are enough.',
      },
      steps: {
        tr: [
          'Komşular kova zinciri kurar. Zincir alevi yavaşlatır, tek başına söndüremez.',
          'Alev ve hasar ekranda yazar. Hasar dolarsa çatı çöker, ev yanıp gider.',
          'Kurtarırsan onurun artar, ev halkı ve zincirdekiler sana ısınır, haber yayılır. Duvardaki is iki gün kalır.',
          'Yanan evin ailesi komşuya taşınır. Ertesi gün iskele kurulur, birkaç günde yenisi yapılır.',
        ],
        en: [
          'The neighbors form a bucket line. It slows the fire but cannot put it out alone.',
          'Flames and damage show on screen. When the damage is complete the roof falls in and the house is lost.',
          'Save it and you gain honor, the family and the bucket line warm to you, and word spreads. Soot stays on the walls for two days.',
          'If it burns down the family moves in with neighbors. Scaffolding goes up the next day and a new house stands within days.',
        ],
      },
      tips: {
        tr: ['Yangın {{#:c.TFIRE.GAP.0}}–{{#:c.TFIRE.GAP.1}} günde bir, sen kasabadayken ve gündüz çıkabilir; yağmurda çıkmaz.', 'Dükkânlar ve senin evlerin yanmaz.'],
        en: ['A fire can start every {{#:c.TFIRE.GAP.0}}–{{#:c.TFIRE.GAP.1}} days, by day, while you are in town; never in the rain.', 'Shops and your own homes do not burn.'],
      },
      rel: ['honor', 'gossip', 'towns'],
    },
    {
      id: 'mayor', cat: 'town', tags: ['mayor', 'influence', 'town'],
      title: { tr: 'Seçim ve belediye başkanlığı', en: 'Elections and being mayor' },
      chip: { tr: 'Belediye başkanlığı', en: 'Mayor' },
      q: {
        tr: ['belediye başkanı nasıl olunur', 'seçim ne zaman', 'nasıl oy verilir', 'okul nasıl yapılır', 'vergiyi düşürmek', 'başkan maaşı'],
        en: ['how do I become mayor', 'when is the election', 'how do I vote', 'how do I build a school', 'lower the tax', 'mayor salary'],
      },
      a: {
        tr: 'Köyden büyük her kasabada **iki yılda bir** seçim yapılır. O kasabada evin ya da dükkânın varsa oy verir, {{$:c.MAYOR.FEE}} harçla **aday olabilirsin**. Adaylık için aranmıyor, tanınıyor (nüfuz {{#:c.INF_LV.1.min}}) ve kötü namlı olmaman gerekir.',
        en: 'Every town bigger than a village holds an election **every two years**. If you own a home or a shop there you can vote, and for a {{$:c.MAYOR.FEE}} fee you can **run for mayor**. To run you must have no bounty, be known in town ({{#:c.INF_LV.1.min}} influence) and not have a bad name.',
      },
      steps: {
        tr: [
          'Kampanya seçimden {{#:c.MAYOR.CAMP}} gün önce başlar. Seçim masasında memurla konuşup **Aday Ol** ve bir vaat seç: okul, düşük vergi ya da daha çok şerif yardımcısı.',
          'Seçimden bir gün önce akşamüstü kürsüde **Konuşma Yap**.',
          'Seçim günü sandık {{#:c.MAYOR.VOTE.0}}.00–{{#:c.MAYOR.VOTE.1}}.00 arası açıktır; sonuç {{#:c.MAYOR.RES}}.00’de okunur.',
          'Başkan olunca kararları **İlan Panosu**’ndan, şerif masasından ya da ilçe memurundan **Belediye** ile verirsin: vergi, şerif yardımcısı, okul.',
          'Vergi dükkân fiyatlarını, işletme vergini, kasayı ve halkın memnuniyetini etkiler. Okulun parası kasadan çıkar.',
          'Maaşın birikir; **Maaşını Al** de. Kasayı cebine atarsan ya da adın kötüye çıkarsa görevden alınırsın.',
        ],
        en: [
          'Campaigning starts {{#:c.MAYOR.CAMP}} days before the vote. Talk to the clerk at the election table, **Run for Mayor** and pick a promise: a school, low taxes or more deputies.',
          'The afternoon before the vote, **Give a Speech** on the stand.',
          'On election day the ballot box is open {{#:c.MAYOR.VOTE.0}}:00–{{#:c.MAYOR.VOTE.1}}:00; the result is read at {{#:c.MAYOR.RES}}:00.',
          'As mayor you make decisions under **Town Hall** at the **Notice Board**, the sheriff’s desk or the county clerk: tax, deputies, a school.',
          'Tax affects shop prices, your business tax, the treasury and how happy people are. The school is paid for from the treasury.',
          'Your salary adds up; choose **Collect Your Salary**. Pocket the treasury or earn a bad name and you are removed.',
        ],
      },
      tips: {
        tr: ['Aday olmak istemezsen birini **Destekle** ya da {{$:c.MAYOR.GIFT}} bağış yap. Kazanırsa o kasabada işletme vergin üçte bir azalır.', 'Seçim günleri **Günlük → Kasabalar → Belediyeler**’de yazar.'],
        en: ['If you would rather not run, **Support** a candidate or donate {{$:c.MAYOR.GIFT}}. If they win, your business tax in that town drops by a third.', 'Election days are listed under **Journal → Towns → Town Halls**.'],
      },
      rel: ['influence', 'towns', 'business', 'honor'],
    },
    {
      id: 'reactions', cat: 'town', tags: ['reflex', 'social', 'shoot'],
      title: { tr: 'Kasabalıların tepkileri ve refleksleri', en: 'How people react' },
      chip: { tr: 'Tepkiler', en: 'Reactions' },
      q: {
        tr: ['silah doğrultunca ne olur', 'npc neden kaçıyor', 'neden ellerini kaldırdı', 'insanlar silah sesine ne yapar', 'atım neden ürktü'],
        en: ['what happens when I aim at someone', 'why do npcs run', 'why did they put their hands up', 'how do people react to gunfire', 'why did my horse shy'],
      },
      a: {
        tr: 'İnsanlar olan bitene önce bedenleriyle karşılık verir, sonra karar verir: irkilir, eğilir, kaçar ya da siner. Herkesin tepki süresi farklıdır.',
        en: 'People react with their bodies first and decide after: they flinch, duck, run or cower. Everyone has a different reaction time.',
      },
      steps: {
        tr: [
          '**Silah sesi**: siviller irkilip sese bakar, sonra kaçar ya da siner. Kanun adamı kaçmaz, bakmaya gelir.',
          '**Doğrultulan silah**: hedefteki sivil ellerini kaldırır, namlu üstündeyken indirmez.',
          '**Vurulma**: vurulduğu yeri tutar; bacağından vurulan topallar.',
          '**Çarpma**: koşarak çarptığın kişi sendeler. Atının önünden sıçrayan arkandan yumruk sallar.',
          '**Yangın ve patlama**: yüzünü koluyla kapatır, geri çekilir, öksürür.',
        ],
        en: [
          '**Gunfire**: civilians flinch and look toward the shot, then run or cower. Lawmen do not run; they come to look.',
          '**A gun pointed at them**: the civilian puts both hands up and keeps them there while you aim.',
          '**Being hit**: they clutch the wound; someone hit in the leg limps.',
          '**Bumping**: run into someone and they stagger. People who jump out of your horse’s way shake a fist after you.',
          '**Fire and explosions**: they cover their face with an arm, back away and cough.',
        ],
      },
      tips: {
        tr: ['Atın da silah sesinde ürker; bağı yüksek at daha sakindir.'],
        en: ['Your horse shies at gunfire too; a horse with a strong bond stays calmer.'],
      },
      rel: ['social', 'wanted', 'horse-bond', 'robbery'],
    },
  ];
  if (typeof module === 'object' && module.exports) module.exports = A;
  else (root.WIKI_ARTICLES = root.WIKI_ARTICLES || []).push(...A);
})(typeof self !== 'undefined' ? self : this);
