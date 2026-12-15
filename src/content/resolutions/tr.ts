// Yeni yıl hedefleri, Turkish. Voice: the polite "siz", as on the rest of the
// Turkish site. The app's name (İlerleme, in sentences "İlerleme uygulaması"),
// its terms (takip, hedef değer, son tarih, hızlı işlem, sıfırlama, kayıt,
// anımsatıcı) and the units and buttons named in the copy (“Kitap”,
// “Antrenman”, “Değeri Güncelle”) are the app's Turkish strings, and the drawn
// Add Tracker card shows the app's own Turkish screen. Snowball and avalanche
// are the kartopu and çığ yöntemleri of Turkish personal-finance writing.
// Suffixes follow fixed dates ("{date:12-31}’a kadar": 31 Aralık’a) but never
// {year}, whose suffix would change from year to year ("{year} yılında").
// Search terms: yeni yıl hedefleri, yeni yıl kararları, para biriktirme,
// 52 haftalık birikim, okuma hedefi, kilo verme, alışkanlık takibi.
import type { ResolutionsContent } from '../types';

const content: ResolutionsContent = {
  hub: {
    meta: {
      title: '{year} yeni yıl hedefleri: Takip ve hazır şablonlar | İlerleme',
      description: '{year} için aldığınız kararları görebileceğiniz hedeflere dönüştürün: bir sayı, bir son tarih ve oraya götüren tempo. Birikim, okuma, koşu ve dahası için şablonlar.',
    },
    name: 'Yeni yıl hedefleri',
    h1: 'Yıl boyunca devam etmenizi sağlayan yeni yıl hedefi takibi',
    intro: 'Her hedefinize bir sayı ve bir tarih verin. İlerleme uygulaması ne kadar yol aldığınızı, her gün ne kadar yapmanız gerektiğini ve {date:12-31}’a kadar bitirme yolunda olup olmadığınızı gösterir.',
    whyTitle: 'Hedefler neden unutulur, takip nasıl yardımcı olur',
    whyBody: 'Yeni yıl hedeflerinin çoğu bir bırakma kararıyla bitmez. Kaçırılan birkaç günle yavaş yavaş unutulur; çünkü toparlanmak için çok geç gibi görünene kadar size geride kaldığınızı gösteren bir şey yoktur. Takip, ilerlemenizi her gün gözünüzün önüne koyar.',
    benefits: [
      { title: 'Dilek değil, sayı', body: '“Daha çok okuyacağım” hedefi, {date:12-31}’a kadar 24 kitaba dönüşür. Net bir hedef, ne zaman başardığınızı tam olarak söyler.' },
      { title: 'Bugünün temposu', body: 'İlerleme uygulaması zamanında bitirmek için her gün ne kadar yapmanız gerektiğini hesaplar ve her kayıtta bunu günceller.' },
      { title: 'Her zaman gözünüzün önünde', body: 'Ana ekrandaki ve kilitli ekrandaki araç takımları, hedeflerinizi her gün göreceğiniz yerde tutar.' },
    ],
    templatesTitle: 'Yeni yıl hedefi şablonları',
    templatesIntro: 'İlerleme uygulamasına gireceğiniz değerlerle ve her ay, hafta ve gün için gerekenlerle birlikte hazır bir hedefle başlayın.',
    stepsTitle: 'Hedeflerinizi üç adımda oluşturun',
    steps: [
      { title: 'Bir ila üç hedef seçin', body: 'Daha az hedef, her birine daha çok ilgi demektir. Bu yıl sizin için en önemli olanlarla başlayın.' },
      { title: 'Her biri için bir takip ekleyin', body: 'Ona bir hedef değer ve {date:12-31} son tarihini verin ya da kendiliğinden sıfırdan başlayan günlük veya haftalık bir hedef belirleyin.' },
      { title: 'İlerledikçe kaydedin', body: 'Her ilerlediğinizde bir hızlı işleme ya da araç takımına dokunun ve temponuzu haftada bir kontrol edin.' },
    ],
    guideKicker: 'Rehber',
    guideTitle: 'Yeni yıl hedeflerinize nasıl sadık kalırsınız',
    guideBody: 'Hedeflerinizin ocak ayından sonra da sürmesine yardımcı olan, araştırmalarla desteklenen sekiz alışkanlık.',
    guideLink: 'Rehberi okuyun',
    faqTitle: 'Sorular',
    faq: [
      { q: 'Yeni yıl hedeflerimi nasıl takip ederim?', a: 'Her hedefiniz için İlerleme uygulamasına bir takip ekleyin. Ona 24 kitap ya da {money:5000} gibi bir hedef değer ve yıl sonunda bir son tarih verin. İlerledikçe kaydedin; uygulama ne kadar yol aldığınızı ve her gün ne kadar kaldığını gösterir.' },
      { q: 'İyi bir yeni yıl hedefi nasıl olmalı?', a: 'Ölçülebilir olmalı. “Daha çok biriktireceğim” yerine bir tutar ve bir tarih seçin. Yeni yıl kararları üzerine yapılan büyük bir araştırma, bir şeye başlamayı amaçlayan hedeflerin bir şeyi bırakmayı amaçlayanlardan daha iyi sonuç verdiğini de gösterdi; yani “her gün yürüyüşe çıkacağım” hedefi, “daha az oturacağım” hedefinden daha etkilidir.' },
      { q: 'Geride kalırsam ne olur?', a: 'Devam edin. Günlük temponuz her kayıtta güncellenir; böylece arayı kapatmak için ne gerektiğini her zaman bilirsiniz. Hedef artık yılınıza uymuyorsa hedefi değiştirin ya da son tarihi erteleyin. Tamamladığınız küçük bir hedef, yarıda bıraktığınız büyük bir hedeften iyidir.' },
      { q: 'Her gün ya da her hafta tekrarlanan bir hedefi takip edebilir miyim?', a: 'Evet. Takibi günlük, haftalık ya da aylık sıfırlanacak şekilde ayarlayın: örneğin günde 8 bardak su ya da haftada 3 antrenman. Kendiliğinden sıfırdan başlar ve önceki her dönemi geçmişinde saklar.' },
      { q: '{date:01-01}’ta mı başlamam gerekiyor?', a: 'Hayır. Bir takip herhangi bir günde başlayabilir; temposu kalan günlere göre hesaplanır. Ocak ortasında ya da mart ayında başlamak da aynı şekilde işe yarar.' },
    ],
    ctaTitle: '{year} hedeflerinize başlayın',
    ctaBody: 'iPhone, iPad ve Mac için İlerleme uygulaması.',
  },

  guide: {
    meta: {
      title: '{year} yeni yıl hedeflerine sadık kalmanın 8 yolu | İlerleme',
      description: 'Yeni yıl hedeflerinizi ocaktan sonra da sürdürmenin araştırmalarla desteklenen 8 yolu: ölçülebilir hedefler, doğru tempo, takip ve aksamalardan sonra toparlanma.',
    },
    name: 'Nasıl sadık kalınır',
    h1: 'Yeni yıl hedeflerinize nasıl sadık kalırsınız',
    intro: 'Büyük bir araştırmada, yeni yıl kararı alanların %55’i bir yıl sonra kararlarına sadık kaldıklarını söyledi. Bu sekiz alışkanlık, onlardan biri olmanıza yardımcı olur.',
    sections: [
      {
        title: 'Daha az hedef koyun',
        body: ['Her hedef aynı zaman ve irade için yarışır. Bu yıl sizin için en önemli olan bir ila üç hedef seçin ve tüm dikkatinizi onlara verin. İlk hedefler alışkanlığa dönüştükten sonra yenilerini ekleyebilirsiniz.'],
      },
      {
        title: 'Bir şeyi bırakmak yerine bir şeye başlayın',
        body: ['1.000’den fazla kişiyle yapılan bir araştırmada, bir şeye başlamayı hedefleyenlerin bir yıl sonra başarılı olma olasılığı, bir şeyi bırakmaya çalışanlardan daha yüksekti: %59’a karşılık %47 ([PLOS ONE, 2020](https://doi.org/10.1371/journal.pone.0234097)). “Her gün yürüyüşe çıkacağım” hedefi, “daha az oturacağım” hedefinden daha iyi sonuç verir.'],
      },
      {
        title: 'Hedefi bir sayıya ve bir tarihe dönüştürün',
        body: ['“Forma gireceğim” bir dilektir. “{date:12-31}’a kadar 150 antrenman” ise kontrol edebileceğiniz bir hedeftir. Hedef değer size ne zaman başardığınızı, tarih de ne kadar hızlı ilerlemeniz gerektiğini söyler.'],
      },
      {
        title: 'Tempoyu hesaplayın',
        body: ['Hedefi elinizdeki hafta ya da gün sayısına bölün. Bir yılda {money:5000} biriktirmek haftada yaklaşık {money:96}, 24 kitap okumak da günde yaklaşık 20 sayfa demektir. Günlük ya da haftalık bir sayıyla harekete geçmek, yıllık bir sayıyla harekete geçmekten çok daha kolaydır. İlerleme uygulaması bu hesabı sizin için yapar ve her kayıtta günceller.'],
      },
      {
        title: 'İlerlemenizi takip edin',
        body: ['138 araştırmayı inceleyen bir derleme, ilerlemesini izleyen kişilerin hedeflerine ulaşma olasılığının daha yüksek olduğunu ve ilerlemelerini yazıya döktüklerinde ya da başkalarıyla paylaştıklarında bu etkinin daha da büyüdüğünü ortaya koydu ([Psychological Bulletin](https://www.apa.org/news/press/releases/2015/10/progress-goals)). İlerlemenizi, aklınızda tazeyken hemen kaydedin.'],
      },
      {
        title: 'Ne zaman ve nerede yapacağınızı planlayın',
        body: ['Tam olarak ne zaman harekete geçeceğinize karar verin: “Akşam yemeğinden sonra 20 dakika okuyacağım.” 94 araştırmayı inceleyen bir derleme, bu tür “eğer… o zaman…” planlarının hedefe ulaşmada orta ile büyük arasında bir etkisi olduğunu gösterdi ([Gollwitzer ve Sheeran, 2006](https://www.socmot.uni-konstanz.de/publications/implementation-intentions-and-goal-achievement-meta-analysis-effects-and-processes)). O saatte gelen bir hatırlatma da işe yarar.'],
      },
      {
        title: 'Gözünüzün önünde tutun',
        body: ['Gözden ırak olan gönülden de ırak olur. Takiplerinizi ana ekranınızdaki ya da kilitli ekranınızdaki bir araç takımına yerleştirin; böylece telefonunuzu her elinize aldığınızda nasıl gittiğinizi görürsünüz.'],
      },
      {
        title: 'Aksamaları bekleyin ve geri dönüşü planlayın',
        body: ['Herkes bir gün kaçırır. Önemli olan sonrasında ne yaptığınızdır: Art arda iki gün kaçırmamaya çalışın. Geride kalırsanız günlük temponuz, arayı kapatmak için tam olarak ne gerektiğini gösterir. Hedef artık hayatınıza uymuyorsa vazgeçmek yerine hedef değeri ya da tarihi değiştirin.'],
      },
    ],
    templatesTitle: 'Bir şablonla başlayın',
  },

  templates: {
    savings: {
      meta: {
        title: 'Birikim hedefi: {year} yılında {money:5000} biriktirin | İlerleme',
        description: 'Birikim hedefi şablonu: {year} yılında haftada yaklaşık {money:96} ayırarak {money:5000} biriktirin. Planı İlerleme uygulamasında kurun ve birikiminizin büyüdüğünü izleyin.',
      },
      name: 'Para biriktirme',
      card: 'Yıl sonuna kadar {money:5000} biriktirin',
      h1: '{year} yılında {money:5000} biriktirin',
      intro: 'Birikim hedefi, takibi en kolay hedeflerden biridir; çünkü kenara koyduğunuz her tutar bir sayıdır. Nasıl oluşturacağınızı ve her ay, hafta ve gün ne gerektiğini burada bulabilirsiniz.',
      setup: 'Kendi para biriminizde, hedef değeri {money:5000} ve son tarihi {date:12-31} olan bir takip ekleyin. İlerleme uygulaması, oraya ulaşmak için her gün ne kadar kenara koymanız gerektiğini gösterir; iki hızlı işlem de kenara koyduğunuz parayı tek dokunuşla kaydeder.',
      pace: [
        { label: 'Her ay', value: '{money:417}' },
        { label: 'Her hafta', value: '{money:96}' },
        { label: 'Her gün', value: '{money:14}' },
      ],
      paceNote: '{date:01-01}’tan sonra mı başlıyorsunuz? İlerleme uygulaması tempoyu kalan günlere göre hesaplar.',
      tips: [
        { title: 'Önce kendinize ödeyin', body: 'Maaş gününe otomatik bir birikim talimatı verin ve aynı gün İlerleme uygulamasına kaydedin.' },
        { title: 'Küçük kazanımları da kaydedin', body: 'Anlık bir alışverişten vazgeçerek cebinizde kalan para da sayılır. Onu birikime aktarın ve kaydedin.' },
        { title: 'Amacına göre adlandırın', body: 'Takibe amacını anlatan bir ad verin, örneğin “Acil durum fonu” ya da “Yaz tatili”. Bir amacı olan hedefe bağlı kalmak daha kolaydır.' },
      ],
      variant: { title: '52 haftalık birikim yöntemini deneyin', body: 'Birinci hafta {money:1}, ikinci hafta {money:2} biriktirin ve 52. haftada {money:52} olana kadar böyle devam edin. Hedef değeri toplam tutar olan {money:1378} olarak ayarlayın ve her haftanın tutarını biriktirdikçe kaydedin.' },
    },
    debt: {
      meta: {
        title: 'Borç takibi: {year} yılında {money:6000} borcu kapatın | İlerleme',
        description: 'Borç ödeme şablonu: {year} yılında ayda {money:500} ödeyerek {money:6000} borcu kapatın. Her ödemeyi kaydedin ve borçsuz kalacağınız günü görün.',
      },
      name: 'Borç kapatma',
      card: 'Bir yılda {money:6000} borcu kapatın',
      h1: '{year} yılında {money:6000} borcu kapatın',
      intro: 'Bir bakiyenin eridiğini görmek en güçlü motivasyonlardan biridir. Ödediğiniz tutarı takip edin; her ödeme ilerlemenizi bir adım öteye taşısın.',
      setup: '{money:0}’dan ödemek istediğiniz tutara kadar sayan, son tarihi {date:12-31} olan bir takip ekleyin ve her ödemeyi yaptığınızda kaydedin. Bakiyenin azaldığını görmeyi mi tercih edersiniz? Başlangıç değerini borcunuzun tutarına, hedef değeri de {money:0}’a ayarlayın.',
      pace: [
        { label: 'Her ay', value: '{money:500}' },
        { label: 'Her hafta', value: '{money:115}' },
        { label: 'Her gün', value: '{money:16}' },
      ],
      paceNote: 'Asgari ödemeden fazlasını mı ödüyorsunuz? Fazlasını da kaydedin ve bitiş tarihinizin yaklaştığını görün.',
      tips: [
        { title: 'Bir yöntem seçin', body: 'Hızlı kazanımlar için önce en küçük bakiyeyi (kartopu yöntemi) ya da toplamda daha az ödemek için önce en yüksek faizli borcu (çığ yöntemi) kapatın.' },
        { title: 'Her borç için bir takip', body: 'Her kartı ya da krediyi ayrı ayrı takip edin ve hepsini birlikte görmek için bir kategoride toplayın.' },
        { title: 'Ödemeleri maaş gününde kaydedin', body: 'Maaş gününe kurulan aylık bir anımsatıcı, alışkanlığın sürmesini sağlar.' },
      ],
      variant: { title: 'Belirli bir tarihe kadar borçsuz', body: 'Aklınızda taşınma ya da düğün öncesi gibi bir tarih mi var? Onu son tarih yapın; İlerleme uygulaması oraya ulaşmak için her gün ne kadar ödemeniz gerektiğini göstersin.' },
    },
    reading: {
      meta: {
        title: 'Okuma hedefi: {year} yılında 24 kitap okuyun | İlerleme',
        description: 'Okuma hedefi şablonu: {year} yılında ayda iki kitapla 24 kitap. Her kitabı kaydedin, temponuzu görün ve okuma hedefinize doğru ilerleyip ilerlemediğinizi bilin.',
      },
      name: 'Daha çok kitap okuma',
      card: 'Bu yıl 24 kitap okuyun',
      h1: '{year} yılında 24 kitap okuyun',
      intro: 'Ayda iki kitap, yıl sonunda 24 kitap eder. Bitirdiğiniz her kitabı kaydedin; okuma hedefinizin önünde mi olduğunuzu yoksa hızlanmanız mı gerektiğini görün.',
      setup: 'Birimi “Kitap”, hedef değeri 24 ve son tarihi {date:12-31} olan bir takip ekleyin. Her kitabı bitirdiğinizde hızlı işleme dokunun. Sayfa saymayı mı tercih edersiniz? Birim olarak “Sayfa” seçin.',
      pace: [
        { label: 'Her ay', value: '2 kitap' },
        { label: 'Her hafta', value: 'Yaklaşık 140 sayfa' },
        { label: 'Her gün', value: 'Yaklaşık 20 sayfa' },
      ],
      paceNote: 'Sayfa sayıları yaklaşık 300 sayfalık kitaplar için hesaplanmıştır.',
      tips: [
        { title: 'Her gün aynı saatte okuyun', body: 'Sabah kahvesiyle ya da yatmadan önce okunan on sayfa, ayda bir kitap eder.' },
        { title: 'Sıradaki kitabı hazır tutun', body: 'Elinizdekini bitirmeden bir sonrakini seçin; böylece iki kitap arasında boşluk kalmaz.' },
        { title: 'Sesli kitapları da sayın', body: 'Dinlemek de sayılır. Sizi yeniden okuma alışkanlığına sokan kısa bir kitap da öyle.' },
      ],
      variant: { title: 'Günlük bir alışkanlık hâline getirin', body: 'Birim olarak “Sayfa” seçin, hedef değeri 20 yapın ve takibi günlük sıfırlanacak şekilde ayarlayın. Her sabah sıfırdan başlar.' },
    },
    running: {
      meta: {
        title: '{year} yılında {distance:1000} koşun: Koşu hedefi takibi | İlerleme',
        description: 'Koşu hedefi şablonu: {year} yılında {distance:1000}, haftada yaklaşık {distance:19.2}. Her koşuyu kaydedin, temponuzu ve ne zaman bitireceğinizi görün.',
      },
      name: 'Daha çok koşma',
      card: 'Bir yılda {distance:1000} koşun',
      h1: '{year} yılında {distance:1000} koşun',
      intro: 'Bir yılda {distance:1000} kulağa çok geliyor. Bölündüğünde haftada yaklaşık {distance:19.2}, yani üç dört rahat koşu eder. İşte nasıl takip edeceğiniz.',
      setup: 'Mesafeniz için hedef değeri {distance:1000} ve son tarihi {date:12-31} olan bir takip ekleyin. Her koşuyu her zamanki mesafenize ayarlı bir hızlı işlemle kaydedin ya da tam sayıyı yazın.',
      pace: [
        { label: 'Her ay', value: '{distance:83.3}' },
        { label: 'Her hafta', value: '{distance:19.2}' },
        { label: 'Her gün', value: '{distance:2.7}' },
      ],
      paceNote: 'Çoğu kişi her gün koşmaz; bu yüzden haftalık sayıya bakın ve doğru yolda olup olmadığınızı tahmininiz söylesin.',
      tips: [
        { title: 'Yavaş yavaş artırın', body: 'Pek çok antrenör, haftalık mesafeyi bir seferde yaklaşık %10’dan fazla artırmamayı önerir.' },
        { title: 'Neyin sayılacağına karar verin', body: 'Yürüyüşler, doğa yürüyüşleri ve koşu bandındaki koşular da mesafe hedefine sayılabilir. Neleri dahil edeceğinize baştan karar verin.' },
        { title: 'Aksak haftaları hesaba katın', body: 'Tatiller ve soğuk algınlıkları olur. İyi haftalarda biraz fazladan koşmak, ara vermeniz gerektiğinde sizi önde tutar.' },
      ],
      variant: { title: 'Mesafe yerine koşuları sayın', body: 'Yeni mi başlıyorsunuz? Mesafe yerine koşu sayısını takip edin: birim olarak “Antrenman” seçin ve hedef değeri, haftada yaklaşık üç koşuya denk gelen 150 yapın.' },
    },
    water: {
      meta: {
        title: 'Su içme takibi: Günde 8 bardak su | İlerleme',
        description: 'Su içme şablonu: her sabah sıfırdan başlayan bir takiple günde 8 bardak su. Her bardağı araç takımından ya da uygulamadan tek dokunuşla kaydedin.',
      },
      name: 'Daha çok su içme',
      card: 'Her gün 8 bardak',
      h1: 'Günde 8 bardak su içmek',
      intro: 'Daha çok su içmek, her gün yeniden kazanabileceğiniz bir hedeftir. Her sabah sıfırlanan bir takip size her gün sıfırdan bir hedef verir; her bardağı da tek dokunuşla kaydedersiniz.',
      setup: 'Birimi “Bardak”, hedef değeri 8 olan bir takip ekleyin ve günlük sıfırlanacak şekilde ayarlayın. Bir ve iki bardak için hızlı işlemler ile ana ekranınızdaki bir araç takımı sayesinde kayıt tek dokunuşla yapılır.',
      pace: [
        { label: 'Her gün', value: '8 bardak' },
        { label: 'Her hafta', value: '56 bardak' },
        { label: 'Bir yılda', value: '{n:2920} bardak' },
      ],
      paceNote: 'Sekiz bardak yaygın bir hedeftir, kural değildir. Ne kadar ihtiyacınız olduğu size bağlıdır; size uyan bir sayı seçin.',
      tips: [
        { title: 'Bir şişeyi göz önünde tutun', body: 'Masanızda duran dolu bir şişe, en kolay hatırlatmadır.' },
        { title: 'Zaten yaptığınız şeylere bağlayın', body: 'Uyanınca bir bardak, her öğünde bir bardak ve eve gelince bir bardak, sizi hedefin büyük kısmına taşır.' },
        { title: 'Anımsatıcı kurun', body: 'Öğleden sonra gelen bir anımsatıcı, unuttuğunuz günleri kurtarır.' },
      ],
      variant: { title: 'Bardak yerine şişe sayın', body: 'Şişeden mi içiyorsunuz? “Şişe” gibi kendi biriminizi oluşturun ve hedef değeri her gün içmek istediğiniz şişe sayısı yapın.' },
    },
    weight: {
      meta: {
        title: 'Kilo verme takibi: Altı ayda {weight:15|7} verin | İlerleme',
        description: 'Kilo verme şablonu: istikrarlı bir tempoyla {date:06-30}’a kadar {weight:15|7} verin. Kilonuzu kaydedin ve hedefinize doğru ilerleyip ilerlemediğinizi görün.',
      },
      name: 'Kilo verme',
      card: 'Altı ayda {weight:15|7} verin',
      h1: 'Altı ayda {weight:15|7} verin',
      intro: 'Kilo hedefinde en iyi sonuç istikrarlı bir tempoyla gelir. Kilonuzu haftada bir kaydedin; İlerleme uygulaması ne kadar yol aldığınızı ve hedef tarihinize yetişip yetişmediğinizi gösterir.',
      setup: 'Başlangıç değerini bugünkü kilonuza, hedef değeri ulaşmak istediğiniz kiloya ayarlayın. Hedef daha düşük olduğundan takip geriye doğru sayar. Son tarih olarak {date:06-30}’ı seçin ve her tartılışınızı “Değeri Güncelle” ile kaydedin.',
      pace: [
        { label: 'Altı ayda', value: '{weight:15|7}' },
        { label: 'Her ay', value: '{weight:2.5|1.2}' },
        { label: 'Her hafta', value: '{weight:0.6|0.3}' },
      ],
      paceNote: 'İngiltere’deki NHS ve ABD’deki CDC gibi sağlık kurumları, haftada yaklaşık 0,5 ila 1 kilogramlık kademeli bir tempo önerir. Size uygun hedefi doktorunuzla konuşun.',
      tips: [
        { title: 'Her hafta aynı gün tartılın', body: 'Kilo günden güne iner çıkar. Haftada bir, günün aynı saatinde tartılmak gerçek eğilimi gösterir.' },
        { title: 'Güne değil eğilime bakın', body: 'Takip sayfasındaki grafik hangi yöne gittiğinizi gösterir; bu da tek bir kayıttan çok daha önemlidir.' },
        { title: 'Alışkanlıkları da takip edin', body: 'Sizi hedefe götüren şeyler için de takip ekleyin: örneğin haftalık antrenman ya da günlük adım sayısı.' },
      ],
      variant: { title: 'Kilo yerine yaptıklarınızı takip edin', body: 'Tartı sizi motive etmiyorsa alışkanlıklarınızı takip edin: haftalık antrenman, günlük adım ya da haftalık ev yemeği sayısı; her biri kendi sıfırlamasıyla.' },
    },
    habits: {
      meta: {
        title: 'Alışkanlık takibi: {year} yılında haftada 3 antrenman | İlerleme',
        description: 'Alışkanlık şablonu: her hafta sıfırdan başlayan bir takiple haftada üç kez spor yapın. Meditasyondan piyanoya her alışkanlık için işe yarar.',
      },
      name: 'Alışkanlık edinme',
      card: 'Haftada üç kez spor yapın',
      h1: 'Haftada üç kez spor yapın',
      intro: 'Alışkanlıklar hafta hafta kazanılır. Her hafta sıfırlanan bir takip size küçük ve net bir hedef verir; geçmişi de hedefi tutturduğunuz her haftayı gösterir.',
      setup: 'Birimi “Antrenman”, hedef değeri 3 olan bir takip ekleyin ve haftalık sıfırlanacak şekilde ayarlayın. Bir ekleyen bir hızlı işlemle her antrenmanı tek dokunuşla kaydedersiniz.',
      pace: [
        { label: 'Her hafta', value: '3 antrenman' },
        { label: 'Her ay', value: 'Yaklaşık 13 antrenman' },
        { label: 'Bir yılda', value: '156 antrenman' },
      ],
      paceNote: 'Her haftanın toplamı takibin geçmişinde kalır; böylece koca bir yılı hafta hafta geriye dönüp görebilirsiniz.',
      tips: [
        { title: 'Düşündüğünüzden küçük başlayın', body: 'Hiç aksatmadığınız haftada iki antrenman, sürdüremediğiniz beş antrenmandan iyidir. Kolay gelmeye başlayınca hedefi yükseltin.' },
        { title: 'Takviminize ekleyin', body: 'Günleri ve saati seçin, bunlar için bir anımsatıcı kurun.' },
        { title: 'Asla iki kez üst üste kaçırmayın', body: 'Kaçırılan bir antrenman yalnızca küçük bir aksamadır. Bir sonrakini yapın, alışkanlığınız yolunda devam etsin.' },
      ],
      variant: { title: 'Her alışkanlık aynı şekilde işler', body: 'Haftada 150 dakika bir enstrüman çalışın, günde 10 dakika meditasyon yapın ya da haftada 5 gün dil çalışın. Birimi, hedef değeri ve ne sıklıkta sıfırlanacağını seçin.' },
    },
  },

  labels: {
    kicker: 'Yeni yıl hedefi şablonu',
    setupTitle: 'İlerleme uygulamasında oluşturun',
    paceTitle: 'Ne gerekiyor',
    tipsTitle: 'Devam etmek için ipuçları',
    moreTitle: 'Diğer yeni yıl hedefi şablonları',
    guideLink: 'Hedeflerinize nasıl sadık kalırsınız',
  },

  // The drawn Add Tracker card, in the app's own Turkish strings.
  app: {
    addTracker: 'Takip Ekle',
    name: 'Ad',
    unit: 'Birim',
    initialValue: 'Başlangıç Değeri',
    targetValue: 'Hedef Değer',
    dueDate: 'Son Tarih',
    start: 'Başlangıç',
    resets: 'Sıfırlama',
    daily: 'Günlük',
    weekly: 'Haftalık',
    quickActions: 'Hızlı İşlemler',
    addAmount: '{amount} ekle',
    units: { books: 'Kitap', glasses: 'Bardak', workouts: 'Antrenman', mile: 'mi', kilometer: 'km', pound: 'lb', kilogram: 'kg' },
    trackers: { savings: 'Birikim', debt: 'Ödenen Borç', books: 'Okunan Kitaplar', water: 'Su', workouts: 'Antrenmanlar' },
  },
};

export default content;
