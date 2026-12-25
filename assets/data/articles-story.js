/* Frontier's End Wiki — hikâye: bölümler
   ------------------------------------------------------------
   Oyunun kendi sözleri assets/data/story.js'tedir (tools/wiki-story.js üretir); burada yalnız anlatım vardır.
   Bölümü assets/js/story.js çizer, her bölüm SPOILER düğmesinin arkasındadır. Aynı metin aramaya da girer (story-<k>).
   Parçalar (hepsi [TR, EN] çiftleri; {a|b} erkek ve kadın karakterde değişen sözcük):
     p  paragraf         h  ara başlık        ul liste            tl zaman çizelgesi [tarih, olay]
     im çizilmiş kare    film [ilk, son]      talk/paper/note/ruin oyunun metni (story.js anahtarı)
     ends finalin seçimleri ve sonuçları
     tr izler            who kişiler          five yüzleşmeler    say Silas'ın cümleleri [anahtar, ne zaman]
   “Tırnak” içindeki her söz oyunun metninden birebir alınır (tests/story.test.js denetler). */
(function (root) {
  'use strict';
  const S = { chapters: [] };
  const ch = (k, t, s, q, b) => S.chapters.push({ k, t, s, q, b });

  /* ---------- sayfanın başı: sürprizi bozmaz, açık durur ---------- */
  S.title = ['Hikâye', 'Story'];
  S.name = ['Geriye Kalan İsim', 'The Name That Remains'];
  S.how = [
    ['Görev listesi ve işaret yoktur. Yaşadıkça izler çıkar; günde en çok bir tane, o da sakin bir anda.', 'There is no quest list and no marker. Traces turn up as you live: one a day at most, and only in a calm moment.'],
    ['Öğrendiklerin **Günlük**’teki **İsimler** defterine yazılır. Bulduğun kâğıtlar da oradadır.', 'What you learn goes into the book of **Names** in your **Journal**. The papers you find are kept there too.'],
    ['Konuşurken yürüyebilirsin. Cevabı [[1]]–[[4]] ya da yön tuşlarıyla seç. Uzaklaşırsan konuşma bekler, dönmezsen biter.', 'You can walk while you talk. Pick an answer with [[1]]–[[4]] or the arrow keys. If you step away the talk waits; if you don’t come back it ends.'],
    ['Arada bir duyduğun ses **Ayarlar › Ses › Uzaktan Gelen Ses** ile kapanır.', 'The voice you hear now and then can be turned off under **Settings › Sound › The Distant Voice**.'],
  ];

  /* ---------- Hikâye Filmi: bütün sinematikler tek parça (dustbound: tools/story-film); süre ve bölümler oradan ---------- */
  S.movie = {
    t: ['Hikâye Filmi', 'The Story Film'],
    s: ['Hikâyenin tamamı, açılıştan son kışa tek film. Sesler Türkçe, altyazı Türkçe ve İngilizce.', 'The whole story in one film, from the opening to the last winter. Turkish voices, Turkish and English subtitles.'],
    d: 862, ch: [[0, ['1876', '1876']], [137, ['Yola çıkış', 'Setting out']], [168, ['Beş yabancı', 'Five strangers']], [252, ['Tepedeki ateş', 'The fire on the hill']], [352, ['Hollow Rock', 'Hollow Rock']], [387, ['Beş imza', 'Five signatures']], [653, ['Ateşin başı', 'By the fire']], [806, ['Son', 'The end']]],
    q: { tr: ['hikaye filmi', 'hikaye filmini izle', 'bütün sinematikleri izle', 'sinematikleri nereden izlerim', 'ara sahneleri tek parça izlemek istiyorum'], en: ['story film', 'watch the story film', 'watch all cinematics', 'where can i watch the cutscenes', 'all cutscenes in one video'] },
  };

  /* ================= 1. açılış filmi ================= */
  ch('film', ['Açılış filmi', 'The opening film'],
    ['Film yaklaşık iki dakika sürer: 1876’da bir gece, bir şafak ve on dört yıl sonrası.', 'The film runs about two minutes: a night in 1876, a dawn, and fourteen years later.'],
    { tr: ['açılış filminde ne oluyor', 'başlangıç sinematiğinde ne anlatılıyor', 'hikaye nasıl başlıyor', 'filmdeki çocuk kim'], en: ['what happens in the opening film', 'what is the intro cinematic about', 'how does the story begin', 'who is the child in the opening film'] },
    [
      { im: 'gece' },
      { h: ['Kuru dere', 'The dry creek'] },
      { p: ['Gece, bir kayalığın altındaki kuru derede bir atlı gidiyor. Önünde battaniyeye sarılı dört yaşında bir çocuk var. Çocuk sorar, atlı kısa keser ve ona yıldızları saydırır. At birden durur: sırttan bir asker seslenir, komutan tüfeğini omzuna kaldırır, uzun uzun nişan alır ve indirir. Atlı yeniden yürür, çocuğun sesi karanlığa karışır.', 'Night. A rider follows a dry creek below a ridge, with a four-year-old child wrapped in a blanket in front of him. The child asks questions; the rider keeps his answers short and sets the child to counting stars. The horse stops. A soldier calls out from the ridge, the captain brings his rifle to his shoulder, takes aim for a long while, and lowers it. The rider moves on and the child’s voice fades into the dark.'] },
      { film: [0, 10] },
      { im: 'komutan' },
      { film: [11, 15] },
      { im: 'veda' },
      { h: ['Çiftlik', 'The farm'] },
      { p: ['Şafakta at, Harlow yakınındaki bir çiftliğin çitinde durur. Kapıyı bir kadın açar ve çocuğun kim olduğunu sorar. İsim duyulmaz: senin adın ekrana yazılır, kadının dudakları onu tekrar eder. Atlı çocuğun önünde diz çöker, kısrağı ona bırakır ve yürüyerek gider. “Söz mü?” sorusuna cevap vermez. Çocuk onun arkasından yine saymaya başlar.', 'At dawn the horse stops by the fence of a farm near Harlow. A woman opens the door and asks who the child is. The name is never heard: yours is written on the screen while the woman’s lips repeat it. The rider kneels in front of the child, leaves the mare behind and walks away. “Promise?” gets no answer. The child watches him go and starts counting again.'] },
      { film: [16, 28] },
      { im: 'giden' },
      { h: ['1890', '1890'] },
      { p: ['On dört yıl geçer. Kamera aynı çitin yanına süzülür, kısrak hâlâ oradadır ve oyun başlar.', 'Fourteen years go by. The camera glides to the same fence, the mare is still there, and the game begins.'] },
      { film: [29, 30] },
      { h: ['Kim kimdi?', 'Who was who?'] },
      { ul: [
        ['**Atlı**, Hollow Rock’un dükkâncısı Silas’tır. Oyun boyunca duyduğun ses de onundur.', '**The rider** is Silas, the storekeeper of Hollow Rock. The voice you hear through the whole game is his.'],
        ['**Çocuk** sensin. Yazılan isim ise senin doğduğunda aldığın isim değildir; Silas’ın ölen çocuğunundur.', '**The child** is you. But the name on the screen is not the one you were born with. It belonged to the child Silas lost.'],
        ['**Komutan** Amos Reddick’tir. İki kişi gördü, “Yok bir şey. Çakal.” dedi.', '**The captain** is Amos Reddick. He saw two people and said, “It\'s nothing. Coyote.”'],
        ['**At**, oyuna birlikte başladığın yaşlı kısraktır. O gece ikinizi de o taşıdı.', '**The horse** is the old mare you start the game with. She carried you both that night.'],
      ] },
    ]);

  /* ================= 2. 1876 yazı ================= */
  ch('1876', ['1876 yazı', 'The summer of 1876'],
    ['Oyun başlamadan on dört yıl önce olanlar, tarih sırasıyla.', 'What happened fourteen years before the game, in order.'],
    { tr: ['1876 yazında ne oldu', 'hollow rock salgını', 'whitlock ailesine ne oldu', 'kasabayı haritadan kim sildi'], en: ['what happened in the summer of 1876', 'hollow rock epidemic', 'what happened to the whitlock family', 'who struck the town from the maps'] },
    [
      { im: 'atli' },
      { tl: [
        [['1875', '1875'], ['Silas, Hollow Rock’ta dükkân işletir. Küçük çocuğunu tezgâha oturtur, şekerleri ona sattırır. Çocuk şekerin yarısını kendi yer.', 'Silas keeps the store in Hollow Rock. He sits his little one on the counter to sell the candy, and half of it never gets sold.']],
        [['Haziran 1876', 'June 1876'], ['Kasabada humma çıkar. Hekim Adelaide Marsh kasabayı karantinaya alır, Amos Reddick’in adamları bütün yolları tutar. Whitlock ailesi o günlerde otelin üç numaralı odasındadır: iki günlüğüne uğramış bir kitapçı, eşi ve dört yaşındaki çocukları.', 'Fever breaks out. The physician, Adelaide Marsh, puts the town under quarantine and Amos Reddick’s men hold every road. The Whitlocks are in room three of the hotel: a book peddler, his wife and their four-year-old, who had stopped for two days.']],
        [['29 Haziran', 'June 29'], ['Thomas Whitlock hattı geçer. Elinde silah değil, salladığı şapkası vardır. Reddick onu vurur.', 'Thomas Whitlock crosses the line. He has no gun, only the hat he is waving. Reddick shoots him.']],
        [['Haziran’ın son gecesi', 'The last night of June'], ['Silas’ta tek kutu kinin kalmıştır ve iki çocuk hastadır: kendi çocuğu ve Whitlock’ların çocuğu. Whitlock’ların çocuğu sabahı çıkaramaz, kendi çocuğu çıkarır. Arabacı Mateo Reyes ipin öbür yanından söz vermiştir: “Sabaha buradayım Silas!” Silas kutuyu Whitlock’ların çocuğuna verir. O çocuk sensin.', 'Silas has one box of quinine left and two sick children: his own and the Whitlocks’. The Whitlock child won’t see morning without it; his own will. From the other side of the rope the teamster Mateo Reyes has given his word: “I\'ll be here by morning, Silas!” Silas gives the box to the Whitlock child. That child is you.']],
        [['2 Temmuz', 'July 2'], ['Araba gelmez. Elde on iki sandık kinin vardır. Harlow’da altı yüz can, Hollow Rock’ta hâlâ yaşayan otuz bir kişi. Beş kişi bir çadırda kininin hepsini Harlow’a gönderir ve kâğıda Hollow Rock’ta sağ kalan olmadığını yazar. Kasaba haritalardan silinir.', 'The wagon never comes. There are twelve cases of quinine, six hundred people in Harlow and thirty-one still living in Hollow Rock. In a tent, five people send all of it to Harlow and write down that no one in Hollow Rock survived. The town is struck from the maps.']],
        [['4 Temmuz', 'July 4'], ['Silas’ın çocuğu dört gün bekler. Dördüncü gece Harlow tarafında havai fişekler atılır: memleket yüz yaşına basmıştır. Çocuk “Geldiler mi?” diye sorar. Silas “Geldiler” der. Çocuk o gece ölür.', 'Silas’s child waits four days. On the fourth night there are fireworks over Harlow: the country has turned a hundred. “Did they come?” the child asks. “They came,” says Silas. The child dies that night.']],
        [['Temmuz, on iki gece sonra', 'July, twelve nights after'], ['Silas çocuğunu kasabanın arkasına gömer, seni atının önüne alır ve kuru dereden çıkarır. Reddick sizi görür, nişan alır, tüfeğini indirir. On iki gece, Thomas’ın vurulduğu günden sayılır.', 'Silas buries his child behind the town, sits you in front of him and rides out along the dry creek. Reddick sees you, takes aim and lowers the rifle. The twelve nights are counted from the day Thomas was shot.']],
        [['Aynı şafak', 'That dawn'], ['Çiftlikte adını soran kadına Silas kendi çocuğunun adını söyler. Listede ölü yazılmış bir çocuğun ortalıkta gezmesi soru doğururdu; kendi çocuğunun temiz bir kaydı vardı.', 'When the woman at the farm asks your name, Silas gives her his own child’s. A child listed as dead walking around would have raised questions; his own had a clean record.']],
        [['Yaz sonu', 'End of summer'], ['Harlow’da o yaz kimse ölmez. Kilisede bunun için bir levha asılıdır, yaşlılar sebebini bilmez.', 'Nobody dies in Harlow that summer. A plaque in the church gives thanks for it; the old folks don’t know the reason.']],
        [['1877', '1877'], ['Reyes yıkık dükkânın rafına bir kutu kinin bırakır. Bunu her yaz tekrarlar.', 'Reyes leaves a box of quinine on the shelf of the ruined store. He does it again every summer.']],
        [['1876–1890', '1876–1890'], ['Silas sözünü tutar: “Uzağa gitmem.” Karşı tepelerde oturur, seni izler, gördüklerini ölen çocuğuna anlatır.', 'Silas keeps his word: “I won\'t go far.” He sits on the hills across the way, watches you, and tells his dead child what he sees.']],
        [['1890', '1890'], ['On sekiz yaşında çiftlikten yola çıkarsın.', 'At eighteen you leave the farm.']],
      ] },
      { h: ['Sır', 'The secret'] },
      { ul: [
        ['Adın ölen bir çocuğun adıdır. Doğduğunda adın **{Francis|Frances} Whitlock**’tu.', 'Your name belongs to a dead child. You were born **{Francis|Frances} Whitlock**.'],
        ['Soyadın da Silas’ın soyadıdır. Bir müşterin onu bu yüzden Hollow Rock’taki eski bir tabelada görmüştür.', 'Your surname is Silas’s surname. That is why a customer has seen it on an old sign in Hollow Rock.'],
        ['Uzaktan gelen ses sana konuşmaz. “Sen” dediği taştaki çocuk, “o” dediği sensin.', 'The distant voice isn’t speaking to you. When it says “you” it means the child under the stone; the other one is you.'],
        ['Annene ne olduğu hiç söylenmez. Filmde “Annem de gelecek mi?” diye sorarsın, atlı cevap vermez.', 'What happened to your mother is never said. In the film you ask, “Is Mama coming too?” and the rider doesn’t answer.'],
      ] },
    ]);

  /* ================= 3. kişiler ================= */
  ch('people', ['Kişiler', 'The people'],
    ['Silas, tutanağı imzalayan beş kişi, Edith Crewe ve Hollow Rock’ta kalanlar.', 'Silas, the five who signed the record, Edith Crewe, and those who stayed in Hollow Rock.'],
    { tr: ['hikayedeki karakterler kimler', 'hikaye karakterleri', 'hikayedeki kişiler', 'tutanağı imzalayan insanlar'], en: ['who are the characters in the story', 'story characters', 'people in the story', 'the people who signed the record'] },
    [{ who: [
      { f: ['silas', 'silas76'], n: ['Silas', 'Silas'], d: [
        [['Kim', 'Who'], ['Hollow Rock’un dükkâncısı', 'The storekeeper of Hollow Rock']],
        [['Yaş', 'Age'], ['1876’da 38, oyunun başında 52', '38 in 1876, 52 when the game starts']],
        [['Nerede', 'Where'], ['Geceleri evinin ya da dükkânının karşısındaki tepede', 'On the hill across from your home or store, at night']],
      ], b: [
        ['Elindeki son kinini kendi çocuğuna değil, kasabaya iki günlüğüne uğramış bir ailenin çocuğuna verdi. Kendi çocuğunu kaybetti, sana onun adını bıraktı ve on dört yıl seni uzaktan izledi.', 'He gave his last box of quinine not to his own child but to the child of a family passing through. He lost his own, left you the name, and watched you from far off for fourteen years.'],
        ['Yanına hiç oturmadı. Otursa adını söylemesi gerekirdi. Onun yerine küçük izler bıraktı: sönmüş bir ateş, imzasız bir mektup, bir kupa kahve, ödenmiş bir hesap, tahta bir at.', 'He never sat down beside you. If he had, he would have had to say your name. He left small things instead: a dead fire, an unsigned letter, a cup of coffee, a settled bill, a wooden horse.'],
        ['Kahvesi kötüdür. Ciğerleri iyi değildir. Vurulamaz: oyun ona zarar vermene izin vermez.', 'His coffee is bad. His lungs are not good. He can’t be shot: the game won’t let you harm him.'],
      ] },
      { f: ['garrick'], n: ['Edwin Garrick', 'Edwin Garrick'], d: [
        [['Kim', 'Who'], ['Banka müdürü, tutanaktaki ilk imza', 'Bank manager, the first signature']],
        [['1876’da', 'In 1876'], ['Rakamları söyleyen odur', 'He is the one who said the numbers']],
        [['Nerede', 'Where'], ['İlk gittiğin bankada, yoksa Saint Clement’te', 'In the first bank you visit, otherwise in Saint Clement']],
      ], b: [
        ['On iki sandık, altı yüz can, otuz bir can. Hesabının doğru olduğunu hâlâ savunur; ona göre yanlış olan, kâğıda “kimse kalmadı” yazmaktı.', 'Twelve cases, six hundred souls, thirty-one souls. He still says the sums were right; what was wrong was writing “no survivors” on the paper.'],
        ['Hollow Rock’un arazisini sonradan aldı, tapusunu hiç satmadı. Otuz bir ismi ezbere bilir. Odasındaki haritada kasabanın adını bıçakla kazımıştır.', 'He bought the land of Hollow Rock afterwards and never sold the deed. He knows all thirty-one names by heart. On the map in his office the town’s name has been scratched off with a knife.'],
        ['Adını duyunca kalemi durur ve faizini yarıya indirir.', 'When he hears your name his pen stops, and he halves your interest.'],
      ] },
      { f: ['marsh'], n: ['Dr. Adelaide Marsh', 'Dr. Adelaide Marsh'], d: [
        [['Kim', 'Who'], ['Saint Clement’in doktoru', 'The doctor in Saint Clement']],
        [['1876’da', 'In 1876'], ['Yirmi yedi yaşında, kasabayı kapatan hekim', 'Twenty-seven, the physician who closed the town']],
        [['Nerede', 'Where'], ['Saint Clement doktorunda; ilk ölümünde başucunda', 'At the doctor’s in Saint Clement; at your bedside after your first death']],
      ], b: [
        ['Karantinanın doğru olduğunu bugün de söyler. Çadırda ona “Hangisi yaşar?” diye sordular, Harlow dedi. İmzalamazsa bir daha hekimlik yapamayacaktı; imzaladı.', 'She still says the quarantine was right. In the tent they asked her, “Which one lives?” and she said Harlow. If she didn’t sign she would never practice again. She signed.'],
        ['O günden beri kimseyi geri çevirmez, borç yazmaz. Her yaz Hollow Rock’a gitmek için yola çıkar, ırmak geçidinden öteye hiç geçememiştir.', 'She has turned no one away since and keeps no accounts. Every summer she sets out for Hollow Rock, and has never got past the ford.'],
        ['Göğsünü dinleyince çocukken kinin aldığını anlar. O yıl bu ovada kinin olmadığını da bilir, çünkü kendisi aramıştır.', 'Listening to your chest, she can tell you had quinine as a child. She also knows there was none on this plain that year, because she looked.'],
      ] },
      { f: ['reddick'], n: ['Amos Reddick', 'Amos Reddick'], d: [
        [['Kim', 'Who'], ['Fort Mercy şerifi', 'The sheriff of Fort Mercy']],
        [['1876’da', 'In 1876'], ['Kasabayı çeviren hattın komutanı', 'Commander of the line around the town']],
        [['Nerede', 'Where'], ['Fort Mercy şerif ofisinde', 'In the sheriff’s office at Fort Mercy']],
      ], b: [
        ['Babanı o vurdu. Sebebini süslemez: “Korktum. Başka sebep arama.”', 'He is the one who shot your father. He doesn’t dress it up: “I was scared. Don\'t look for another reason.”'],
        ['On iki gece sonra kuru derede sizi gördü ve ateş etmedi. Ömründe yaptığı tek iyi işin bir şeyi yapmamak olduğunu söyler. Tüfeği o günden beri duvarda tozlanır.', 'Twelve nights later he saw you both in the dry creek and didn’t fire. The only good thing he ever did, he says, was a thing he didn’t do. His rifle has gathered dust on the wall ever since.'],
        ['Seni kapıdan girdiğin gün tanır: şapkanı baban gibi tutarsın.', 'He knows you the day you walk in: you hold your hat like your father did.'],
      ] },
      { f: ['oakes'], n: ['Peder Anselm Oakes', 'Father Anselm Oakes'], d: [
        [['Kim', 'Who'], ['Papaz', 'A minister']],
        [['1876’da', 'In 1876'], ['Yaşayan otuz bir kişiyi ölü yazan el', 'The hand that wrote thirty-one living people down as dead']],
        [['Nerede', 'Where'], ['Harlow dışında ilk girdiğin kilisede, yoksa Millbrook’ta', 'In the first church you enter outside Harlow, otherwise in Millbrook']],
      ], b: [
        ['Hepsini bir gecede yazdı. Mürekkep bitince su kattı, Ellie’nin adını eli titrediği için iki kere yazdı. Sonra doğru listeyi de yazıp sakladı: “Tanrı şaşırmasın diye.”', 'He wrote them all in a single night. When the ink ran out he watered it, and his hand shook so much he wrote Ellie’s name twice. Then he wrote the true list as well and kept it: “So God wouldn\'t be confused.”'],
        ['Artık unutuyor. Cemaati herkese bir isim taktığını sanır. Sana taktığı isim ise gerçektir: {Francis|Frances}.', 'He is forgetting now. His flock thinks he gives everybody a name. The one he gives you is real: {Francis|Frances}.'],
      ] },
      { f: ['reyes'], n: ['Mateo Reyes', 'Mateo Reyes'], d: [
        [['Kim', 'Who'], ['Arabacı, tuttuğun ilk nakliyeci', 'A teamster, the first hauler you hire']],
        [['1876’da', 'In 1876'], ['Kinini Harlow’a götüren adam', 'The man who drove the quinine to Harlow']],
        [['Nerede', 'Where'], ['Senin yanında; yaz geceleri Hollow Rock’ta', 'Working for you; in Hollow Rock on summer nights']],
      ], b: [
        ['Silas’a ipin öbür yanından sabaha geleceğine söz verdi. Sonra çadırda önüne bir kâğıt kondu. Okuması yoktu, sordu; “Araba gecikti yazıyor” dediler. Parmağını bastı, iki yüz dolar aldı, arabasını o parayla aldı.', 'From the other side of the rope he gave Silas his word that he’d be there by morning. Then in the tent they put a paper in front of him. He couldn’t read, so he asked: “It says the wagon was late,” they told him. He gave his thumbprint, was paid two hundred dollars, and bought his wagon with it.'],
        ['Her yaz rafa bir kutu kinin bırakır. “Sabaha oradayım” demez. Güneye, Hollow Rock’a sapan ayrımda şarkısı kesilir.', 'Every summer he leaves a box of quinine on the shelf. He won’t say “I\'ll be there by morning.” At the fork that turns south to Hollow Rock, his singing stops.'],
      ] },
      { f: ['edith'], n: ['Edith Crewe', 'Edith Crewe'], d: [
        [['Kim', 'Who'], ['Martha Dunn’ın kız kardeşi', 'Martha Dunn’s sister']],
        [['Nerede', 'Where'], ['İlk tren yolculuğunun sonunda, sonra istasyonlarda', 'At the end of your first train ride, then at stations']],
      ], b: [
        ['Doğudan gelir. Martha’nın mektupları 1876 yazında kesilmiş. Her yaz bir istasyon ileri gider, gazeteye ilan verir. Kocası onu deli sanarak ölmüş.', 'She comes from the east. Martha’s letters stopped in the summer of 1876. Every summer she goes one station farther and puts a notice in the paper. Her husband died thinking she was mad.'],
        ['Aradığı mektup hâlâ Hollow Rock’ta, bir yastığın altındadır: ertesi gün ilk arabayla ona geleceklerdi.', 'The letter she never got is still in Hollow Rock, under a pillow: they were coming to her the next day, on the first wagon.'],
      ] },
      { f: [], n: ['Hollow Rock’takiler', 'Those in Hollow Rock'], d: [
        [['Taştaki çocuk', 'The child under the stone'], ['Silas’ın çocuğu, 1872–1876. Adı senin adın.', 'Silas’s child, 1872–1876. The name is yours.']],
        [['Thomas Whitlock', 'Thomas Whitlock'], ['Baban. Kitap satardı, parasını iki kere sayardı. 29 Haziran’da vuruldu.', 'Your father. He sold books and counted the money twice. Shot on June 29.']],
        [['Annen', 'Your mother'], ['Adı geçmez. Kitapları yüksek sesle okurdu.', 'Never named. She read books out loud.']],
        [['Abner Cole, 51', 'Abner Cole, 51'], ['Saloonun sahibi. Paraları kilerdeki kasaya kilitledi; kiriş kapağın üstüne oturdu ve bir daha çıkamadı.', 'Owner of the saloon. He locked the money in the cellar safe; a beam settled on the hatch and he never got out.']],
        [['Martha Dunn, 29', 'Martha Dunn, 29'], ['Edith’in kız kardeşi. Kocası Harlan’ı kilisenin arkasına gömdü, ertesi gün yola çıkacaktı.', 'Edith’s sister. She buried her husband Harlan behind the church and meant to leave the next day.']],
        [['Ellie Dunn, 7', 'Ellie Dunn, 7'], ['Martha’nın kızı. Sandıktaki armonika onundu.', 'Martha’s daughter. The harmonica in the chest was hers.']],
      ], b: [] },
    ] }]);

  /* ================= 4. izler ================= */
  ch('traces', ['İzler', 'The traces'],
    ['Sen farkında değilken bırakılanlar ve hikâyenin insanlarıyla ilk karşılaşmalar.', 'What is left for you to find, and how you first meet the people of the story.'],
    { tr: ['hikaye izleri nerede', 'bütün izler', 'izleri nasıl bulurum', 'silas ne bırakıyor'], en: ['where are the story traces', 'all the traces', 'how do i find the traces', 'what does silas leave behind'] },
    [
      { h: ['Silas’ın bıraktıkları', 'What Silas leaves'] },
      { tr: [
        { t: ['Sönmüş ateş', 'The dead fire'], c: ['Açık havada uyuduğun ilk gecenin sabahı', 'The morning after your first night in the open'], p: ['Kampının biraz ötesinde ikinci bir ateşin külü durur. **Kupaya Bak** dersen kahvenin hâlâ ılık olduğunu görürsün.', 'A little way from your camp lies the ash of a second fire. **Look at the Cup** and the coffee is still warm.'], note: 'kul' },
        { t: ['İmzasız mektup', 'The unsigned letter'], c: ['4. günden sonra, gündüz bir kasabada', 'After day 4, in a town by day'], p: ['Postacı eline tek cümlelik bir mektup tutuşturur.', 'The postman hands you a letter of one sentence.'], paper: 'mektup', note: 'mektup' },
        { t: ['Tepedeki ateş', 'The fire on the hill'], c: ['Geceleri; evin, çiftliğin ya da dükkânın olunca, yazları Hollow Rock’un karşısında', 'At night, once you own a home, a ranch or a store; in summer also across from Hollow Rock'], p: ['Karşıdaki en yüksek yerde bir ateş yanar. Yanına vardığında söner, ertesi gece yeniden yanar. Taşı ve kanıtlardan birini bulunca bir daha sönmez.', 'A fire burns on the highest spot across the way. It goes out when you get close and is lit again the next night. Once you have found the stone and one of the proofs, it stays lit.'], note: 'tepe' },
        { t: ['Ateş başındaki yabancı', 'The stranger by the fire'], c: ['2. günden sonra, gece 20.30–03.00 arası, kasaba dışında, ara sıra', 'After day 2, between 20:30 and 03:00, outside town, now and then'], p: ['Yaşlı bir adam sana kahve verir ve kısrağının yaşını sorar. “Benden eski” dersen bilmeden yanılırsın; o atı senden iyi tanır. **Ateşin Başında Uyu** dersen sabah 06.36’da uyanırsın: enerjin dolu, atın yemlenmiş, mataran doludur. Yabancı gitmiştir.', 'An old man gives you coffee and asks how old your mare is. Tell him she’s older than you and you’ll be wrong without knowing it; he knows her better than you do. Choose **Sleep by the Fire** and you wake at 06:36 with full energy, your horse fed and your canteen full. The stranger is gone.'], talk: 'yabanci', note: 'yabanci' },
        { t: ['Ödenmiş hesap', 'The settled bill'], c: ['Otelde, ahırda ya da doktorda paranın yetmediği ilk küçük borç (en çok 12 $)', 'The first small bill you can’t pay at a hotel, stable or doctor (up to $12)'], p: ['Kasadaki kişi şöyle der: “Hesabınız kapanmış. Bir bey ödedi, adını bırakmadı.”', 'The person at the counter says: “Your account\'s been settled. A gentleman paid. Didn\'t leave a name.”'], note: 'hesap' },
        { t: ['Tahta at', 'The wooden horse'], c: ['On dokuzuncu yaş gününden sonra, gündüz bir kasabada', 'After your nineteenth birthday, in a town by day'], p: ['Postadan adsız bir paket çıkar: elle oyulmuş küçük bir at. Mezarı bulunca oraya bırakabilirsin.', 'A parcel comes with no sender: a little horse carved by hand. Once you find the grave you can leave it there.'], note: 'tahta' },
      ] },
      { h: ['İlk karşılaşmalar', 'First meetings'] },
      { tr: [
        { t: ['Bankacı', 'The banker'], c: ['İlk kez bir banka gişesine yaklaşınca', 'The first time you walk up to a bank counter'], p: ['Garrick adını duyunca durur. Alacağın işletme kredisinin faizi yarıya iner.', 'Garrick stops when he hears your name. The interest on your business loans is halved.'], talk: 'garrick1', note: 'garrick' },
        { t: ['Kazınmış harita', 'The scratched map'], c: ['Bankanın arka ofisini karıştırınca', 'When you search the bank’s back office'], p: ['“Duvardaki haritada bir kasabanın adı bıçakla kazınmış. Son dört harfi okunuyor: ROCK.”', '“A town\'s name has been scratched off the map on the wall with a knife. You can still read the last four letters: ROCK.”'], note: 'harita' },
        { t: ['Doktor', 'The doctor'], c: ['İlk ölümünden dönünce', 'Coming back from your first death'], p: ['Karanlıkta önce onu duyarsın: “Nefes al. Bir daha. Güzel.” On sekiz saat başında beklemiştir ve bu ilk dönüşte senden para alınmaz.', 'You hear her first, in the dark: “Breathe. Once more. Good.” She has sat with you for eighteen hours, and this first time costs you nothing.'], talk: 'marsh1', note: 'marsh' },
        { t: ['Doktora uğrarsan', 'If you call on the doctor'], c: ['Hiç ölmediysen, 8. günden sonra Saint Clement doktorunda', 'If you have never died, at the doctor’s in Saint Clement after day 8'], p: ['Marsh’la böyle de tanışılır.', 'The other way to meet Marsh.'], talk: 'marshIki', note: 'marshIki' },
        { t: ['Eski humma', 'The old fever'], c: ['Marsh’la tanıştıktan sonraki bir gün, Saint Clement doktorunda', 'On a later day, at the doctor’s in Saint Clement'], p: ['Göğsünü dinler ve çocukken birinin sana kinin verdiğini anlar.', 'She listens to your chest and can tell that somebody gave you quinine as a child.'], talk: 'marsh2', note: 'humma' },
        { t: ['Şerif', 'The sheriff'], c: ['25 dolara kadar ceza için ilk teslim oluşunda', 'The first time you give yourself up for a fine of up to $25'], p: ['Reddick adını okur, kâğıdı katlayıp cebine koyar ve seni bırakır. Ceza da silinir.', 'Reddick reads your name, folds the paper into his pocket and lets you go. The fine is wiped too.'], talk: 'reddick1', note: 'reddick' },
        { t: ['Şerif, ödül masasında', 'The sheriff, over a bounty'], c: ['Teslim olmadan önce Fort Mercy’ye ödüllü birini götürürsen', 'If you bring a bounty to Fort Mercy before ever giving yourself up'], p: ['Aynı tanışmanın öbür yolu.', 'The other way to meet him.'], talk: 'reddickOdul' },
        { t: ['Duvardaki tüfek', 'The rifle on the wall'], c: ['Reddick’le tanıştıktan sonra, ofisinde', 'After meeting Reddick, in his office'], p: ['**Duvardaki Tüfeği Sor.** Bir kere inen kurşun babana, inmeyen sizedir.', '**Ask about the Rifle on the Wall.** The time it came down was for your father. The time it didn’t was for you.'], talk: 'tufek', note: 'tufek' },
        { t: ['Papaz', 'The priest'], c: ['Harlow dışında ilk girdiğin kilisede', 'In the first church you enter outside Harlow'], p: ['Oakes seni doğduğun adla karşılar.', 'Oakes greets you by the name you were born with.'], talk: 'oakes1', note: 'oakes' },
        { t: ['Arabacı', 'The teamster'], c: ['İlk nakliyecini tutunca', 'When you hire your first hauler'], p: ['Tuttuğun kişi Mateo Reyes’tir.', 'The one you hire is Mateo Reyes.'], talk: 'reyes1', note: 'reyes' },
        { t: ['Yarım kalan şarkı', 'The song that stops'], c: ['Kasaba dışında Reyes’in arabasının yanında giderken', 'Riding beside Reyes’s wagon outside town'], p: ['Güneye sapan ayrımda susar, uzun yoldan dolaşır.', 'At the fork that turns south he falls silent and takes the long way round.'], note: 'sarkisi' },
        { t: ['Harlow kilisesindeki levha', 'The plaque in Harlow church'], c: ['Harlow kilisesinde **Duvardaki Levhayı Oku**', '**Read the Plaque on the Wall** in Harlow church'], p: ['“1876 yazında bu kasabayı esirgeyen Tanrı’ya şükranla.”', '“In thanks to God, who spared this town in the summer of 1876.”'], note: 'harlow' },
        { t: ['İstasyondaki kadın', 'The woman at the station'], c: ['3. günden sonra ilk tren yolculuğunun sonunda', 'At the end of your first train ride after day 3'], p: ['Edith Crewe, Hollow Rock’un adını açıkça söyleyen ilk kişidir.', 'Edith Crewe is the first person to say the name Hollow Rock out loud.'], talk: 'edith', note: 'edith' },
        { t: ['Martha’nın mektubu', 'Martha’s letter'], c: ['Hollow Rock’taki evde yastığın altındaki mektubu bulduktan sonra; Edith 7.00–20.00 arası girdiğin kasabanın istasyonunda bekler', 'After you find the letter under the pillow in Hollow Rock; Edith waits at the station of the town you’re in, 07:00–20:00'], p: ['**Martha’nın Mektubunu Ver**: +6 onur.', '**Give Her Martha’s Letter**: +6 honor.'], talk: 'edith2', note: 'edith2' },
        { t: ['Tabeladaki soyadı', 'The name on the sign'], c: ['Kendi dükkânında, içeride bir müşteri varken', 'In your own store, with a customer inside'], p: ['Müşteri tabeladaki soyadını Silas’ın dükkânından tanır.', 'The customer knows the surname on your sign from Silas’s store.'], talk: 'tabela', note: 'tabela' },
        { t: ['Kayıp ilanı', 'The missing notice'], c: ['Yazın ya da 8. günden sonra gazete okuyunca', 'Reading a newspaper in summer, or after day 8'], p: ['Edith’in her yaz verdiği ilan.', 'The notice Edith places every summer.'], paper: 'ilan', note: 'ilan' },
      ] },
    ]);

  /* ================= 5. haritada olmayan kasaba ================= */
  ch('rock', ['Haritada olmayan kasaba', 'The town that isn’t on the map'],
    ['Hollow Rock’taki notlar, raf, küçük mezar ve orada yapabildiklerin.', 'The notes in Hollow Rock, the shelf, the small grave and what you can do there.'],
    { tr: ['hollow rockta ne bulunur', 'hollow rocktaki notlar', 'hollow rocktaki mezar', 'mezarın başında ne yapılır'], en: ['what is in hollow rock', 'notes in hollow rock', 'the grave in hollow rock', 'what can i do at the grave'] },
    [
      { im: 'tas' },
      { p: ['Yeri: [Hollow Rock](#/a/place-ghost). İlk yaklaştığında Silas’ın sesi tek kelime söyler: “Dön.”', 'Location: [Hollow Rock](#/a/place-ghost). As you first come near, Silas’s voice says two words: “Turn back.”'] },
      { note: 'yer' },
      { h: ['Yapılardaki notlar', 'Notes in the buildings'] },
      { ruin: [['hr_saloon', ['Saloon', 'Saloon']], ['hr_abner', ['Saloonun kileri', 'The saloon cellar']], ['hr_store', ['Dükkân', 'Store']], ['hr_hotel', ['Otel', 'Hotel']], ['hr_house', ['Ev', 'House']]] },
      { h: ['Dükkândaki raf', 'The shelf in the store'] },
      { p: ['Tozsuz tek yer orasıdır. 1877’den beri her yıl bir kutu kinin durur; kutuları Mateo Reyes bırakır. Yaz geceleri 21.00–03.00 arası onu orada bulabilirsin.', 'It is the only place without dust. One box of quinine for every year since 1877; Mateo Reyes leaves them. On summer nights, 21:00–03:00, you can find him there.'] },
      { note: 'kutular' },
      { h: ['Küçük mezar', 'The small grave'] },
      { p: ['Kasabanın arkasında bir meşenin dibindedir. Yanına varınca kısa bir sahne oynar. Taşta senin adın, **1872 – 4 Temmuz 1876** ve “Sabahı bekledi.” yazar. Önünde geçen her yaz için bir çakıl durur; onları Silas koymuştur.', 'It stands under an oak behind the town. A short scene plays when you reach it. The stone bears your name, **1872 – July 4, 1876**, and “Waited for morning.” In front of it lies a pebble for every summer gone by; Silas put them there.'] },
      { note: 'tas' },
      { h: ['Mezarın başında', 'At the grave'] },
      { ul: [
        ['**Adına Dokun**: deftere “Bu benim adım. Ben değilim.” yazılır.', '**Touch the Name**: the book gets “This is my name. It isn\'t me.”'],
        ['**Çiçek Bırak**: +1 onur. Ertesi gün seninkinin yanında ikinci bir demet vardır.', '**Leave Flowers**: +1 honor. The next day there is a second bunch beside yours.'],
        ['**Çakıl Koy**: bir kez, finalden sonra yılda bir. Silas bunu fark eder.', '**Lay a Pebble**: once, and once a year after the ending. Silas notices.'],
        ['**Tahta Atı Bırak**: postadan gelen atı buraya bırakabilirsin. Ertesi gün yerinde teneke bir kutu durur.', '**Leave the Wooden Horse**: the one that came in the mail. The next day a tin stands in its place.'],
        ['**Kaz**: kürek ister. İlk denemende Silas “Yapma.” der. Yine de kazarsan 90 dakika geçer, 30 onur kaybedersin ve Silas bir yıl susar.', '**Dig**: needs a shovel. On the first try Silas says “Don\'t.” If you dig anyway it takes 90 minutes, costs 30 honor, and Silas goes silent for a year.'],
      ] },
      { note: 'kaz' },
    ]);

  /* ================= 6. kanıtlar ================= */
  ch('proof', ['Kanıtlar', 'The evidence'],
    ['Finali açan üç kanıt. Mezarı bulduktan sonra biri yeter.', 'Three proofs open the ending. Once you have found the grave, one is enough.'],
    { tr: ['kanıtları nasıl bulurum', 'hikayeyi nasıl ilerletirim', 'hikayede ne yapmalıyım', 'tutanak kütük sayfası reyes'], en: ['how do i find the evidence', 'how do i advance the story', 'what do i do next in the story', 'closing record register page reyes'] },
    [
      { h: ['Kapanış Tutanağı', 'The Closing Record'] },
      { p: ['İlçe Binası’nda **Hollow Rock Kaydını Sor**; açık bir ilçe binası yoksa Tapu Dairesi’nde. Seçenek, kasabanın adını bir kez duymadan çıkmaz: mektup, Edith, tabela, gazete ilanı, kazınmış harita ya da Hollow Rock’taki bir not yeter.', '**Ask for the Hollow Rock Record** at the County Office, or at the Land Office if no county office is open. The option won’t appear until you have come across the town’s name: the letter, Edith, the sign, the notice, the scratched map or any note in Hollow Rock will do.'] },
      { talk: 'katip' },
      { paper: 'tutanak' },
      { note: 'tutanak' },
      { h: ['Kütük sayfası', 'The page from the register'] },
      { p: ['Peder Oakes’un sakladığı doğru liste. Tutanağı bulduktan sonra **Günah Çıkart** dersen sana verir. Ölmüşse kilisesinde **Pederin İncil’ine Bak**.', 'The true list Father Oakes kept. After you have the record, choose **Hear His Confession** and he gives it to you. If he is dead, **Look in the Father’s Bible** in his church.'] },
      { paper: 'sayfa' },
      { note: 'sayfa' },
      { h: ['Reyes’in anlattıkları', 'What Reyes tells you'] },
      { p: ['Yaz gecesi Hollow Rock’taki yıkık dükkânda ya da tutanağı bulduktan sonra yanında çalışırken **Ne Yaptığını Sor**. Silas’ın yaşadığını ve tepedeki ateşin onun olduğunu söyler.', '**Ask What He’s Doing** in the ruined store on a summer night, or, once you have the record, while he works for you. He tells you Silas is alive and that the fire on the hill is his.'] },
      { note: 'kinin' },
      { p: ['Taş ve bir kanıt elindeyse gece tepeye çık: “Tepedeki ateş bu kez sönmüyor.”', 'With the stone and one proof behind you, climb the hill at night: “This time the fire on the hill doesn\'t go out.”'] },
    ]);

  /* ================= 7. beş imza ================= */
  ch('five', ['Beş imza', 'Five signatures'],
    ['Tutanağı imzalayan beş kişiyle yüzleşmeler: ne derler, ne seçebilirsin, sonrasında ne olur.', 'Confronting the five who signed: what they say, what you can choose and what comes of it.'],
    { tr: ['yüzleşme seçenekleri', 'tutanağı gösterince ne olur', 'yüzleşmelerin sonuçları', 'beş imzayla yüzleşmek'], en: ['confrontation choices', 'what happens when i show the record', 'consequences of the confrontations', 'confronting the five signers'] },
    [
      { p: ['Tutanağı bulduktan sonra beşine de gidebilirsin. Final için gerekmez, sırası da yoktur. Seçimin sonucu ertesi gün ortaya çıkar. Birini kim olduğunu bilmeden öldürdüysen hikâye yine sürer; Silas şöyle der: “Bilmeden yaptı. Ben bilerek bekledim.”', 'Once you have the record you can go to all five, in any order. The ending doesn’t require it. The result of a choice shows the next day. If you killed one of them without knowing who it was, the story goes on; Silas says: “{He|She} did it not knowing. I waited, knowing.”'] },
      { five: [
        { f: 'garrick', n: ['Edwin Garrick', 'Edwin Garrick'], w: ['Tanıştığın bankada: **Tutanağı Göster**', 'In the bank where you met: **Show the Record**'], talk: 'garrick2', note: 'imzaG', o: {
          sus: ['Hiçbir şey değişmez. Günde bir kez **Bir Şey Deme** seçeneği çıkar; kalemi yine durur.', 'Nothing changes. Once a day you can **say nothing** to him; his pen stops again.'],
          bagis: ['+8 onur. Hollow Rock’un tapusu senin olur.', '+8 honor. The deed to Hollow Rock is yours.'],
          acikla: ['+2 onur. Haber gazetede çıkar. O kasabanın bankası kapanır, kasabanın gelişimi geriler; kütük sayfası da sendeyse daha çok. Garrick gündüzleri bankanın önünde oturur: “Bir gün dayanır demiştim. Bir gün dayandı. Hesabım yine doğru.”', '+2 honor. The paper prints it. That town’s bank closes and the town’s growth falls back, more so if you also hold the register page. Garrick sits outside the bank by day: “I said it would hold for a day. It held for a day. My sums are still right.”'],
          kullan: ['−12 onur. İşletme kredin silinir, kredi sınırın üç katına çıkar. Silas bir yıl susar.', '−12 honor. Your business loan is wiped and your loan limit triples. Silas goes silent for a year.'],
        } },
        { f: 'marsh', n: ['Dr. Adelaide Marsh', 'Dr. Adelaide Marsh'], w: ['Saint Clement doktorunda: **Tutanağı Göster**', 'At the doctor’s in Saint Clement: **Show the Record**'], talk: 'marsh3', note: 'imzaM', o: {
          sus: ['Hiçbir şey değişmez.', 'Nothing changes.'],
          bagis: ['+12 onur. Tedavi ücretin yarıya iner.', '+12 honor. Your treatment costs half.'],
          acikla: ['+2 onur. Saint Clement’in doktoru bir yıl kapanır, kütük sayfası sendeyse iki yıl. O süre boyunca her yerde tedavi bir buçuk katına çıkar.', '+2 honor. The doctor’s in Saint Clement closes for a year, or two if you hold the register page. Until then treatment costs half as much again everywhere.'],
          kullan: ['−12 onur. Bir daha tedavi parası ödemezsin. Silas bir yıl susar.', '−12 honor. You never pay for treatment again. Silas goes silent for a year.'],
        } },
        { f: 'reddick', n: ['Amos Reddick', 'Amos Reddick'], w: ['Fort Mercy şerif ofisinde: **Tutanağı Göster**. Babanın kim olduğunu biliyorsan bir cevap daha çıkar.', 'In the sheriff’s office at Fort Mercy: **Show the Record**. If you know who your father was, one more answer appears.'], talk: 'reddick2', note: 'imzaR', o: {
          sus: ['Hiçbir şey değişmez.', 'Nothing changes.'],
          bagis: ['+8 onur. Görevini bırakır, Hollow Rock’a gider ve 06.00–20.00 arası mezarların otunu yolar: “Otuz tane saydım. Otuzunun da otunu aldım. Yarın yine çıkar.” Fort Mercy’ye yeni bir şerif gelir.', '+8 honor. He gives up his post, goes to Hollow Rock and tends the graves from 06:00 to 20:00: “I counted thirty. I pulled the weeds off all thirty. They\'ll be back tomorrow.” Fort Mercy gets a new sheriff.'],
          acikla: ['+2 onur. Haber gazetede çıkar, Reddick görevinden ayrılır, Fort Mercy’ye yeni bir şerif gelir.', '+2 honor. The paper prints it, Reddick leaves his post and Fort Mercy gets a new sheriff.'],
          kullan: ['−12 onur. Silas bir yıl susar.', '−12 honor. Silas goes silent for a year.'],
          ates: ['Reddick silahını masaya koyar, çekmecede seni aklayan bir kâğıt bırakmıştır. Onu vurursan −25 onur; ceza almazsın. Silas: “Bir kişi daha.”', 'Reddick lays his gun on the desk; in the drawer is a paper that clears you. Shoot him and you lose 25 honor, with no charge against you. Silas: “One more.”'],
        } },
        { f: 'oakes', n: ['Peder Anselm Oakes', 'Father Anselm Oakes'], w: ['Tanıştığın kilisede: **Günah Çıkart**. Seni papaz sanır ve sana içini döker.', 'In the church where you met: **Hear His Confession**. He takes you for a priest and tells you everything.'], talk: 'oakes2', note: 'imzaO', o: {
          bagis: ['+8 onur.', '+8 honor.'],
          degil: ['Hiçbir şey değişmez.', 'Nothing changes.'],
          sus: ['Hiçbir şey değişmez.', 'Nothing changes.'],
        }, end: ['Ne seçersen seç kütük sayfası sende kalır.', 'Whatever you choose, you keep the page from the register.'] },
        { f: 'reyes', n: ['Mateo Reyes', 'Mateo Reyes'], w: ['Yaz gecesi Hollow Rock’taki dükkânda ya da tutanaktan sonra yanında çalışırken: **Ne Yaptığını Sor**', 'In the store at Hollow Rock on a summer night, or, after the record, while he works for you: **Ask What He’s Doing**'], talk: 'reyes2', o: {
          tut: ['+4 onur. Yanında çalışıyorsa yükleri daha hızlı taşır.', '+4 honor. If he works for you, he hauls faster.'],
          kov: ['Yalnız yanında çalışıyorsa çıkar. İşten ayrılır.', 'Only if he works for you. He leaves your service.'],
          acikla: ['+2 onur. Haber gazetede çıkar, işten ayrılır. 08.00–21.00 arası San Rafael’de oturur: “Şarkı mı? Unuttum onu.”', '+2 honor. The paper prints it and he leaves your service. From 08:00 to 21:00 he sits in San Rafael: “A song? I\'ve forgotten it.”'],
        } },
      ] },
      { h: ['Gazetedeki haber', 'The story in the paper'] },
      { paper: 'haber' },
    ]);

  /* ================= 8. final ================= */
  ch('end', ['Final: ateşin başı', 'The ending: by the fire'],
    ['Silas’la konuşma, bütün sorular ve üç son.', 'The talk with Silas, every question and the three endings.'],
    { tr: ['hikaye nasıl bitiyor', 'final nasıl', 'ateşin başındaki konuşma', 'silasa ne sorabilirim'], en: ['how does the story end', 'what is the ending', 'the talk by the fire', 'what can i ask silas'] },
    [
      { im: 'ates' },
      { p: ['Mezarı ve bir kanıtı bulduktan sonra gece tepedeki ateşe git ve **Ateşin Başına Otur**. Silas ateşin öbür yanında ölen çocuğuna senin gününü anlatıyordur. Sorularını istediğin sırayla sorabilirsin.', 'After the grave and one proof, go to the fire on the hill at night and **Sit by the Fire**. Silas is telling his dead child about your day. You can ask your questions in any order.'] },
      { p: ['“Neden beni seçtin?” sorusuna önce yalan söyler. Doğrusunu istersen o geceyi anlatır. Tutanağı bulduysan beş imzayı, taşa çakıl koyduysan çakılı da sorabilirsin.', 'To “Why did you choose me?” he first tells a lie. Press him and he tells you about that night. If you have the record you can also ask about the five; if you laid a pebble, about the pebble.'] },
      { talk: 'ates', open: 1 },
      { h: ['Üç son', 'Three endings'] },
      { ends: 'ates', o: {
        tasi: ['Adın olduğu gibi kalır.', 'Your name stays as it is.'],
        ver: ['Adın her yerde **{Francis|Frances} Whitlock** olur. Taştaki isim eski adın olarak kalır.', 'You become **{Francis|Frances} Whitlock** everywhere. The stone keeps your old name.'],
        iki: ['Adın kalır. Taşın altına küçük harflerle “{Francis|Frances} Whitlock onun yerine yaşadı.” eklenir.', 'Your name stays. In small letters the stone now adds: “{Francis|Frances} Whitlock lived in {his|her} place.”'],
      } },
      { p: ['Üçünde de +10 onur alırsın, deftere üç not düşer ve sabah olur: “Günün sonunda geriye bir isim kalır.”', 'All three give +10 honor and three notes in the book, and then it is morning: “At the end of the day, all that\'s left is a name.”'] },
      { note: 'silas' }, { note: 'ben' }, { note: 'cocuk' },
    ]);

  /* ================= 9. finalden sonra ================= */
  ch('after', ['Finalden sonra', 'After the ending'],
    ['Silas’la geçen zaman, son kış ve hikâyeyi yarım bırakırsan olanlar.', 'Your time with Silas, the last winter, and what happens if you leave the story unfinished.'],
    { tr: ['finalden sonra ne oluyor', 'hikaye bitince ne olur', 'silasın son kışı', 'silas dükkanıma geliyor', 'tek hayatta ölünce ne oluyor', 'cenaze sinematiği'], en: ['what happens after the ending', 'what happens when the story is over', 'the last winter of silas', 'silas comes to my store', 'what happens if I die on one life', 'funeral cutscene'] },
    [
      { h: ['Akşamlar', 'Evenings'] },
      { p: ['Silas artık her gece ateşinin başındadır. **Yanına Otur** dersen bir saat geçer, +14 enerji alır ve ısınırsın. Arada bir konuşur: “Bu akşam sıcak. Kahve yine kötü.” “Aşağıda ışıkların yanıyor. Saydım.” “Anlatacak bir şey yoksa susalım. O da iyidir.”', 'Silas is at his fire every night now. **Sit beside Him** and an hour passes, you gain 14 energy and warm up. Now and then he speaks: “Warm tonight. The coffee\'s still bad.” “Your lights are on down there. I counted them.” “If there\'s nothing to tell, let\'s be quiet. That\'s good too.”'] },
      { h: ['Dükkâna geliş', 'He comes to the store'] },
      { p: ['İşletmen varsa, finalden en az iki gün sonra gündüz sen içerideyken uğrar. “Kal. Yanımda çalış.” dersen her gün 08.00–18.30 arası dükkânındadır.', 'If you own a business, he stops by at least two days later, by day, while you are inside. Say “Stay. Work with me.” and he is in your store every day from 08:00 to 18:30.'] },
      { talk: 'dukkana' },
      { h: ['Yeni cümleleri', 'His new lines'] },
      { p: ['Artık sana da konuşur.', 'He speaks to you too now.'] },
      { say: 'after', k: [['gece', ['Gece kamp kurunca', 'Making camp at night']], ['dukkan', ['Dükkân işletirken', 'Running a store']], ['para', ['Para kazanınca', 'Earning money']], ['dayak', ['Kavgada yenilince', 'Losing a fistfight']], ['kar', ['Kar yağınca', 'When it snows']], ['yaz', ['Yaz gecesi', 'On a summer night']]] },
      { im: 'kis' },
      { h: ['Son kış', 'The last winter'] },
      { p: ['Finalden en az bir yıl sonraki ilk kış sabahı tepedeki ateş sönmüştür. Kupa yıkanmış ve ters çevrilmiştir. Silas ateşinin başında ölmüştür.', 'On the first winter morning at least a year after the ending, the fire on the hill is out. The cup has been washed and turned over. Silas has died beside his fire.'] },
      { ul: [
        ['Onu omzuna alıp gömebilirsin: +8 onur.', 'You can carry him and bury him: +8 honor.'],
        ['Hollow Rock’taki küçük taşın yanına gömersen taşına ne yazılacağını seçersin: “Dükkâncı.”, “Sözünü tuttu.” ya da “Sabah oldu.”', 'Bury him beside the small stone in Hollow Rock and you choose the words for his own: “Storekeeper.”, “Kept his word.” or “Morning came.”'],
        ['Başka bir yere gömersen yalnızca “Burası rüzgârın altı.” dersin.', 'Bury him anywhere else and all you say is “This is out of the wind.”'],
        ['On iki gün içinde bulmazsan küçük taşın yanında “Dükkâncı.” yazılı bir taş belirir.', 'If you don’t find him within twelve days, a stone marked “Storekeeper.” appears beside the small one.'],
      ] },
      { note: 'silasOldu' },
      { h: ['Sıra sende', 'Your turn'] },
      { p: ['Bir süre sonra anlatan sen olursun. Oyuncunun Silas’a söylediği cümleler:', 'After a while you are the one telling it. What you say to Silas:'] },
      { say: 'me', k: [['kar', ['Kar yağınca', 'When it snows']], ['dukkan', ['Yeni bir dükkân açınca', 'Opening another store']], ['cocuk', ['Çocuğun olunca', 'When you have a child']], ['yaz', ['Yaz gecesi', 'On a summer night']], ['yardim', ['Birine yardım edince', 'Helping someone']], ['elliiki', ['Elli iki yaşına gelince', 'Turning fifty-two']]] },
      { h: ['Hikâyeyi yarım bırakırsan', 'If you leave it unfinished'] },
      { p: ['1906’ya kadar ateşin başına oturmazsan Silas ölür ve postadan bir paket gelir: teneke bir kupa ve kapalı bir mektup. Mektubu açabilir, açmadan saklayabilir ya da yakabilirsin.', 'If you haven’t sat down at the fire by 1906, Silas dies and a parcel comes in the mail: a tin cup and a sealed letter. You can open the letter, keep it sealed or burn it.'] },
      { paper: 'son' },
      { note: 'paket' },
      { h: ['Tek Hayat’ta erken ölürsen', 'If you die early on One Life'] },
      { im: 'cenaze' },
      { p: ['Zorluk **Tek Hayat** ise ve finalden önce ölürsen, ölüm ekranından önce on üç saniyelik bir film oynar. Ailen ve seni sevenler mezarının başındadır; kimsen yoksa yalnız papaz gelir. Silas uzakta, atının yanında bekler. Herkes gidince şapkasını çıkarıp diz çöker ve taşının üstüne bir çakıl bırakır. Ölen çocuğuna yine senden söz eder, onu sana emanet eder.', 'If the difficulty is **One Life** and you die before the ending, a thirteen-second film plays before the death screen. Your family and the people who liked you stand at your grave; if you have nobody, only the priest comes. Silas waits far off beside his horse. When everyone has gone he takes off his hat, kneels and leaves a pebble on your stone. He speaks to his dead child about you once more, and asks you to look after the little one.'] },
      { p: ['Finalden sonra ya da Silas senden önce öldüyse bu film oynamaz.', 'The film does not play after the ending, or if Silas died before you.'] },
    ]);

  /* ================= 10. uzaktan gelen ses ================= */
  ch('voice', ['Uzaktan Gelen Ses', 'The Distant Voice'],
    ['Silas’ın bütün cümleleri ve ne zaman duyulduğu.', 'Every line Silas says and when you hear it.'],
    { tr: ['silasın cümleleri', 'uzaktan gelen sesin bütün sözleri', 'ses ne zaman konuşuyor', 'silas ne diyor'], en: ['silas lines', 'all lines of the distant voice', 'when does the voice speak', 'what does silas say'] },
    [
      { p: ['Ses ölen çocuğuyla konuşur ve ona senin gününü anlatır. Her cümle bir kez, günde en çok bir tane duyulur. Tutanağı birine karşı kullanırsan ya da mezarı kazarsan bir yıl susar.', 'The voice is talking to his dead child, telling about your day. Each line is heard once, one a day at most. Use the record against someone, or dig up the grave, and he goes silent for a year.'] },
      { say: 'say', k: [
        ['sabah', ['İlk sabah', 'Your first morning']], ['yemek', ['İlk yemek', 'Your first meal']], ['kazanc', ['İlk kazanç', 'Your first pay']], ['gece', ['Gece kamp kurunca', 'Making camp at night']],
        ['av', ['İlk geyik', 'Your first deer']], ['balik', ['Hiç tutamadan üç balık kaçırınca', 'Losing three fish before catching any']], ['at', ['At alınca', 'Buying a horse']], ['karaAt', ['Kara bir at alınca', 'Buying a black horse']],
        ['kisrak', ['Yaşlı kısrak ölünce', 'When the old mare dies']], ['yardim', ['Birine yardım edince', 'Helping someone']], ['gecti', ['Yardım bekleyenin yanından geçince', 'Riding past someone in need']], ['gomme', ['Birini gömünce', 'Burying someone']],
        ['kan', ['İlk kez birini öldürünce', 'Killing someone for the first time']], ['suc', ['İlk suç', 'Your first crime']], ['hapis', ['Hapse girince', 'After a night in jail']], ['dayak', ['Kavgada yenilince', 'Losing a fistfight']],
        ['kumar', ['Kumarda kaybedince', 'Losing at gambling']], ['sarki', ['Müzik çalınca', 'Playing music']], ['kredi', ['İşletme kredisi alınca', 'Taking a business loan']], ['dukkan', ['İlk işletme', 'Your first business']],
        ['satis', ['Tezgâhta ilk müşteri', 'Serving your first customer']], ['calisan', ['İlk çalışan', 'Your first employee']], ['ev', ['Evin olunca', 'Owning a home']], ['evlilik', ['Evlenince', 'Getting married']],
        ['cocuk', ['Çocuğun olunca', 'When you have a child']], ['tren', ['Trene binince', 'Taking the train']], ['oto', ['Otomobile binince', 'Driving an automobile']], ['deniz', ['Denizi görünce', 'Seeing the sea']],
        ['kar', ['Kar görünce', 'Seeing snow']], ['doktor', ['İlk ölümden dönünce', 'Coming back from your first death']], ['zengin', ['10.000 $ biriktirince', 'Reaching $10,000']], ['iflas', ['Bütün paranı kaybedince', 'Losing all your money']],
        ['otuz', ['Otuz yaşında', 'Turning thirty']], ['yuzyil', ['1900’de', 'In 1900']], ['yaz', ['Her yaz bir gece', 'One night every summer']], ['isik', ['Tepedeki ateşe yaklaşınca', 'Getting close to the fire on the hill']],
        ['don', ['Hollow Rock’a yaklaşınca', 'Getting close to Hollow Rock']], ['yapma', ['Mezarı kazmaya kalkınca', 'Trying to dig up the grave']], ['buldu', ['Taşı bulduktan sonra', 'After you find the stone']], ['bilmeden', ['İmza sahibini bilmeden öldürünce', 'Killing a signer without knowing']],
        ['bir', ['Reddick’i vurunca', 'Shooting Reddick']], ['kustu', ['Bir yıl sustuktan sonra', 'After a year of silence']],
      ] },
    ]);

  /* ================= 11. başarımlar ================= */
  ch('ach', ['Hikâye başarımları', 'Story achievements'],
    ['Hikâyeye bağlı beş başarım ve nasıl alındıkları.', 'The five achievements tied to the story and how to get them.'],
    { tr: ['hikaye başarımları neler', 'hikaye başarımlarını nasıl alırım', 'defter tutan başarımı', 'son söz başarımı'], en: ['story achievements', 'how do i get the story achievements', 'bookkeeper achievement', 'last words achievement'] },
    [{ ach: { story: ['Mezarı ve bir kanıtı bul, gece tepedeki ateşin başına otur.', 'Find the grave and one proof, then sit at the fire on the hill at night.'], tale_book: ['Bütün izler, karşılaşmalar ve yüzleşmeler deftere not düşer; on beşi yeter.', 'Every trace, meeting and confrontation adds a note; fifteen are enough.'], tale_stone: ['Hollow Rock’un arkasındaki meşenin dibine git.', 'Go to the oak behind Hollow Rock.'], tale_five: ['Tutanağı bulduktan sonra Garrick, Marsh, Reddick, Oakes ve Reyes’le yüzleş.', 'With the record in hand, confront Garrick, Marsh, Reddick, Oakes and Reyes.'], tale_last: ['Silas’ı Hollow Rock’taki küçük taşın yanına göm.', 'Bury Silas beside the small stone in Hollow Rock.'] } }]);

  /* ---------- arama: her bölüm bir makaledir (metni sayfadakiyle aynı) ---------- */
  const say = (x, i) => String(x[i]).replace(/\{([^{}|]*)\|[^{}]*\}/g, '$1');
  function flat(b, i) {
    const o = [], add = (x) => { if (x) o.push(say(x, i)); };
    for (const x of b) {
      add(x.p);
      for (const y of x.ul || []) add(y);
      for (const [d, y] of x.tl || []) o.push(say(d, i) + ': ' + say(y, i));
      for (const y of x.tr || []) o.push(say(y.t, i) + ': ' + say(y.c, i) + '. ' + say(y.p, i));
      for (const y of x.who || []) { for (const [d, v] of y.d) o.push(say(y.n, i) + ', ' + say(d, i) + ': ' + say(v, i)); for (const z of y.b) o.push(say(y.n, i) + ': ' + say(z, i)); }
      for (const y of x.five || []) { o.push(say(y.n, i) + ': ' + say(y.w, i)); for (const k in y.o) o.push(say(y.n, i) + ': ' + say(y.o[k], i)); }
      if (x.ends) for (const k in x.o) o.push(say(x.o[k], i));
      for (const k in x.ach || {}) o.push(say(x.ach[k], i));
    }
    return o;
  }
  S.articles = S.chapters.map(c => ({
    id: 'story-' + c.k, cat: 'story', story: c.k, tags: ['story'],
    title: { tr: 'Hikâye: ' + c.t[0], en: 'Story: ' + c.t[1] }, chip: { tr: c.t[0], en: c.t[1] },
    q: c.q, a: { tr: c.s[0], en: c.s[1] }, steps: { tr: flat(c.b, 0), en: flat(c.b, 1) }, rel: ['newgame', 'journal'], spoil: ['lead', 'steps'],
  }));

  const mmss = (t) => Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0');
  S.articles.unshift({
    id: 'story-movie', cat: 'story', story: 'movie', tags: ['story'], title: { tr: S.movie.t[0], en: S.movie.t[1] }, chip: { tr: S.movie.t[0], en: S.movie.t[1] },
    q: S.movie.q, a: { tr: S.movie.s[0], en: S.movie.s[1] }, steps: { tr: S.movie.ch.map(c => mmss(c[0]) + ' ' + c[1][0]), en: S.movie.ch.map(c => mmss(c[0]) + ' ' + c[1][1]) }, rel: ['newgame', 'journal'], spoil: ['steps'],
  });

  root.WIKI_CHAPTERS = S;
  if (typeof module !== 'undefined' && module.exports) module.exports = S.articles, module.exports.story = S;
  else root.WIKI_ARTICLES = (root.WIKI_ARTICLES || []).concat(S.articles);
})(typeof self !== 'undefined' ? self : this);
