// Turkish copy. Voice: the polite "siz", as in the app and in Apple's Turkish
// marketing and iOS. The app's name, terms and labels follow its Turkish strings
// and TRANSLATION_GLOSSARY.md: the app is İlerleme (in sentences "İlerleme
// uygulaması", suffixes on uygulaması; İlerleme Premium), tracker = takip (pl.
// takipler, acc. takibi, dat. takibe, gen. takibin), entry = kayıt, target =
// hedef / hedef değer, due date = son tarih, quick actions = hızlı işlemler,
// reset = sıfırlama, reminder = anımsatıcı. In-app screens and buttons are quoted
// as the app shows them (“Ayarlar”, “Takipleri Dışa Aktar”, “Geri Yükle”, the
// “İlerleme” tab), while iOS and macOS labels follow Apple's Turkish wording
// (Ayarlar, ana ekran, kilitli ekran, araç takımı, Kestirmeler, Apple Hesabı,
// aygıt, eşzamanlama). Help Center = Yardım Merkezi. Suffixes go on fixed words,
// never on a {year} or a date the visitor picks ("{year} yılında", "{due}
// tarihine kadar"). Search terms: hedef takip uygulaması, alışkanlık takibi,
// para biriktirme, birikim hedefi, yeni yıl hedefleri.
import type { SiteContent } from './types';
import resolutions from './resolutions/tr';
import calculators from './calculators/tr';

const content: SiteContent = {
  home: {
    meta: {
      title: 'İlerleme: Hedef ve alışkanlık takip uygulaması | iPhone ve Mac',
      description: 'Birikim, borç, kitap, antrenman ve alışkanlık takibi. Hedefinize son tarih verin; İlerleme uygulaması günlük temponuzu ve ne zaman bitireceğinizi göstersin.',
    },
    heroBefore: '',
    heroAccent: 'Bitireceğiniz günü',
    heroAfter: ' gösteren hedef takip uygulaması',
    intro: 'Bu yıl koyduğunuz hedeflere ulaşın. İlerleme uygulaması, birikimden kitaplara, kilometrelerden antrenmanlara kadar sayabildiğiniz her şeyi takip eder ve ne kadar yol aldığınızı bir bakışta gösterir.',
    heroChips: { savings: 'Birikim', debt: 'Borç ödeme', reading: 'Okuma', running: 'Koşu', water: 'Su', weight: 'Kilo', habits: 'Alışkanlıklar' },
    forecastKicker: 'Tahminler ve son tarihler',
    forecastTitle: 'Doğru yolda olup olmadığınızı her gün bilin',
    forecastBody: 'Hedefinize bir son tarih verin, İlerleme uygulaması her gün ne kadar yapmanız gerektiğini hesaplasın. İlerledikçe kaydedin; önde mi geride mi olduğunuzu ve ne zaman bitireceğinizi görün.',
    forecastPoints: [
      { title: 'Hedef tahminleri', body: 'Temponuzu, önde mi geride mi olduğunuzu ve hedefinize ulaşacağınız günü görün.' },
      { title: 'Son tarihler ve günlük tempo', body: 'Zamanında bitirmek için bugün tam olarak ne kadar yapmanız gerektiğini bilin.' },
    ],
    trackTitle: 'Sayabildiğiniz her şeyi takip edin',
    trackIntro: 'Para, zaman, mesafe, kilo, kitap, sayfa, bardak su, adım ya da kendi belirlediğiniz bir birim. Sayabiliyorsanız İlerleme uygulaması da takip edebilir.',
    trackItems: [
      { title: 'Birikim', body: 'Acil durum fonu oluşturun ya da bir tatil için para biriktirin' },
      { title: 'Borç ödeme', body: 'Kredi kartı borcunu seçtiğiniz tarihe kadar kapatın' },
      { title: 'Okuma', body: 'Bu yıl 24 kitap ya da günde 20 sayfa okuyun' },
      { title: 'Koşu ve antrenman', body: '800 kilometre koşun ya da haftada üç kez spor yapın' },
      { title: 'Su', body: 'Günde 8 bardak, her sabah sıfırdan' },
      { title: 'Kilo', body: 'İstikrarlı bir tempoyla 7 kilo verin' },
      { title: 'Alışkanlıklar ve pratik', body: 'Haftada birkaç saat gitar ya da yabancı dil çalışın' },
      { title: 'Diğer her şey', body: 'Çetele tutun; satışları, aboneleri ya da ders çalışma saatlerini sayın' },
    ],
    widgetsKicker: 'Araç takımları ve hızlı işlemler',
    widgetsTitle: 'İlerlemenizi tek dokunuşla kaydedin',
    widgetsBody: 'Takiplerinizi ana ekrana ya da kilitli ekrana ekleyin ve doğrudan araç takımından güncelleyin. Uygulamada ise hızlı işlemler tek dokunuşla ekleme, çıkarma ya da tamamlama yapar.',
    widgetsPoints: [
      'Ana ekran, kilitli ekran ve Mac masaüstü için araç takımları',
      'Her takipte iki hızlı işlem: örneğin +1 kitap ya da +₺1.000',
      'Siri ve Kestirmeler, uygulamayı açmadan takipleri günceller',
    ],
    moreTitle: 'İhtiyacınız olan diğer her şey',
    more: [
      { title: 'Sıfırlanan hedefler', body: 'Kendiliğinden sıfırdan başlayan günlük, haftalık, aylık, üç aylık ya da yıllık hedefler.' },
      { title: 'Eğilimler ve geçmiş', body: 'Tüm kayıtlarınızın gün, hafta, ay, yıl ya da tüm zamanlar bazında grafikleri.' },
      { title: 'Size uygun birimler', body: 'Para birimleri, zaman, kilo, mesafe, kitap, sayfa, bardak, adım ya da kendi birimleriniz.' },
      { title: 'Anımsatıcılar', body: 'Size uyan günlerde ilerlemenizi kaydetmeniz için küçük bir hatırlatma.' },
      { title: 'Size özel', body: 'Kategoriler, renkler, temalar ve uygulama simgeleri.' },
      { title: 'iPhone, iPad ve Mac', body: 'Takipleriniz iCloud ile tüm aygıtlarınızda eşzamanlanır.' },
    ],
    faqTitle: 'Sorular',
    faq: [
      { q: 'İlerleme uygulamasıyla neleri takip edebilirim?', a: 'Sayılabilen her şeyi: biriktirdiğiniz ya da ödediğiniz parayı, okuduğunuz kitapları ya da sayfaları, koştuğunuz kilometreleri, antrenmanları, içtiğiniz bardak suyu, kilonuzu, pratik saatlerinizi ya da kendi adlandırdığınız bir birimi. Her takibin bir mevcut değeri ve bir hedefi vardır; bir son tarihi olabilir ya da günlük, haftalık, aylık, üç aylık veya yıllık olarak sıfırlanabilir.' },
      { q: 'Hedef tahminleri nasıl çalışır?', a: 'İlerleme uygulaması, eklediğiniz kayıtlardan son dönemdeki temponuzu hesaplar. Buna göre önde mi geride mi olduğunuzu ve böyle devam ederseniz hedefinize hangi gün ulaşacağınızı gösterir. Hedefe bir son tarih verirseniz zamanında bitirmek için her gün ne kadar yapmanız gerektiğini de gösterir.' },
      { q: 'İlerleme uygulaması iPad’de ve Mac’te çalışır mı?', a: 'Evet. İlerleme uygulaması, iOS 17 veya sonraki sürümlerin yüklü olduğu iPhone ve iPad’lerde ve macOS 14 Sonoma veya sonraki sürümlerin yüklü olduğu Mac’lerde çalışır; takipleriniz bu aygıtlar arasında iCloud ile eşzamanlanır.' },
      { q: 'İlerleme uygulaması hangi dillerde kullanılabilir?', a: '33 dilde: Türkçe, İngilizce, Almanca, Arapça, Çekçe, Çince (Basitleştirilmiş ve Geleneksel), Danca, Endonezce, Felemenkçe, Filipince, Fince, Fransızca, Hintçe, İbranice, İspanyolca, İsveççe, İtalyanca, Japonca, Katalanca, Korece, Lehçe, Macarca, Malayca, Norveççe, Portekizce, Rumence, Rusça, Slovakça, Tayca, Ukraynaca, Vietnamca ve Yunanca.' },
    ],
    ctaTitle: 'Hedeflerinizi takip etmeye başlayın',
    ctaBody: 'iPhone, iPad ve Mac için İlerleme uygulaması.',
  },

  features: {
    meta: {
      title: 'Özellikler: Hedef tahminleri, araç takımları ve dahası | İlerleme',
      description: 'Hedef tahminleri, günlük tempolu son tarihler, eğilim grafikleri, araç takımları, hızlı işlemler, anımsatıcılar, iCloud: İlerleme uygulamasının tüm özellikleri.',
    },
    h1: 'İlerleme uygulamasının yapabildiği her şey',
    intro: 'İlerleme uygulaması sayabildiğiniz her şeyi takip eder ve ne kadar yol aldığınızı gösterir. Hedef tahminlerinden araç takımlarına, işte tüm özellikler.',
    sections: [
      {
        title: 'Hedef tahminleri',
        body: 'İlerleme uygulaması, eklediğiniz kayıtlardan temponuzu hesaplar; ardından önde mi geride mi olduğunuzu ve hedefinize ulaşacağınız günü gösterir.',
        points: ['Günlük ya da haftalık son temponuz', 'Kaç gün önde ya da geride olduğunuz', 'Her kayıtta güncellenen bir bitiş tarihi'],
        screen: 'forecast',
      },
      {
        title: 'Son tarihler ve günlük tempo',
        body: 'Hedefinize bir son tarih verin; İlerleme uygulaması zamanında bitirmek için her gün tam olarak ne kadar yapmanız gerektiğini göstersin.',
        points: ['Her hedef için bir başlangıç tarihi ve bir son tarih', 'Günlük tempo doğrudan takip listenizde', 'Tarihi değiştirin, tempo da güncellensin'],
        screen: 'due-date',
      },
      {
        title: 'Eğilimler ve geçmiş',
        body: 'Takip sayfası ilerlemenizi, eğilimlerinizi ve tüm kayıtlarınızı tek bir yerde toplar.',
        points: ['Gün, hafta, ay, yıl ya da tüm zamanlar bazında grafikler', 'Notuyla birlikte her kayıt, düzenlemeye hazır', 'Sıfırlamalar grafikte işaretli'],
        screen: 'debt',
      },
      {
        title: 'Hızlı işlemler',
        body: 'Her takipte tek dokunuşla ekleme, çıkarma ya da tamamlama yapan iki hızlı işlem bulunur; böylece kayıt yalnızca birkaç saniye sürer.',
        points: ['Belirli bir miktarı ekleyin ya da çıkarın veya istediğiniz miktarı yazın', 'Bir hedefi tek dokunuşla tamamlayın', 'iPhone ve iPad’de takibe dokunup basılı tutun, Mac’te sağ tıklayın'],
        screen: 'quick-actions',
      },
      {
        title: 'Araç takımları',
        body: 'Takiplerinizi ana ekranda, kilitli ekranda ve Mac masaüstünde görün; ilerlemenizi doğrudan araç takımından kaydedin.',
        points: ['Tek ya da birden çok takip için ilerleme çubukları veya grafikler', 'Doğrudan araç takımında hızlı işlemler', 'İlerlemeyi bir bakışta gösteren kilitli ekran araç takımları'],
        screen: 'widgets',
      },
      {
        title: 'Sıfırlanan hedefler',
        body: 'Tekrarlanan hedefler için takip kendiliğinden sıfırdan başlar ve önceki her dönemi geçmişinde saklar.',
        points: ['Günlük, haftalık, aylık, üç aylık ya da yıllık sıfırlama', 'Haftanızın ya da ayınızın hangi gün başlayacağını seçin', 'Önceki dönemler geçmişinizde kalır'],
        screen: 'habits',
      },
    ],
    moreTitle: 'Dahası da var',
    more: [
      { title: 'Size uygun birimler', body: 'Para birimleri, zaman, kilo, mesafe, kitap, sayfa, bardak, adım ya da kendi adlandırdığınız bir birim.' },
      { title: 'Anımsatıcılar', body: 'Her gün, her hafta ya da size uyan günlerde ilerlemenizi kaydetmeniz için küçük bir hatırlatma.' },
      { title: 'Siri ve Kestirmeler', body: 'Uygulamayı açmadan bir takibin değerini artırın, azaltın, belirleyin ya da ilerlemesini kontrol edin.' },
      { title: 'Kategoriler ve arşiv', body: 'Takipleri kategorilere ayırın, tamamladıklarınızı arşivleyin.' },
      { title: 'Size özel', body: 'Her takip için renk, açık ya da koyu tema ve bir uygulama simgesi seçin.' },
      { title: 'iPhone, iPad ve Mac', body: 'Takipleriniz iCloud ile tüm aygıtlarınızda eşzamanlanır.' },
      { title: 'İlerlemenizi paylaşın', body: 'Herhangi bir takibin ilerlemesini, isterseniz grafikle birlikte bir kart olarak paylaşın.' },
      { title: 'İçe ve dışa aktarma', body: 'Takiplerinizi bir dosyaya kaydedin ve istediğiniz aygıta geri yükleyin.' },
    ],
  },

  support: {
    meta: {
      title: 'Yardım Merkezi: Hedefler, araç takımları, iCloud | İlerleme',
      description: 'İlerleme uygulaması hakkında sık sorulan sorular: takip ekleme, son tarihler ve tahminler, araç takımları, iCloud eşzamanlama, satın almalar ve iletişim.',
    },
    h1: 'Yardım Merkezi',
    intro: 'İlerleme uygulaması hakkında en sık sorulan soruların yanıtları. Sorunuzun yanıtını burada bulamazsanız bize yazın; birkaç gün içinde size dönelim.',
    jumpTo: 'Bölümler',
    sections: [
      {
        id: 'getting-started',
        title: 'Başlarken',
        faq: [
          { q: 'Nasıl takip eklerim?', a: '“İlerleme” sekmesinde + düğmesine dokunun. Takibe bir ad, bir birim, bir mevcut değer ve bir hedef değer verin. İsterseniz son tarih, sıfırlama takvimi, hızlı işlemler, kategori ve renk de ekleyebilirsiniz.' },
          { q: 'İlerlememi nasıl kaydederim?', a: 'Takibi açmak için ona dokunun ve değerini artıran, azaltan ya da belirleyen bir kayıt ekleyin. Daha hızlı kaydetmek için takibe dokunup basılı tutarak (Mac’te sağ tıklayarak) hızlı işlemlerini kullanın ya da bir araç takımı kullanın.' },
          { q: 'Bir hedef yukarı değil de aşağı doğru sayabilir mi?', a: 'Evet. Vermek istediğiniz kilo ya da kalan borç gibi durumlarda hedef değeri başlangıç değerinin altına ayarlayın; İlerleme uygulaması azalışı takip eder.' },
          { q: 'Takipleri kategorilere nasıl ayırırım?', a: 'Bir takibi düzenleyip kategori seçin ya da uygulamanın “Ayarlar” ekranında kategori oluşturun. Listenizi düzenli tutmak için tamamladığınız takipleri arşivleyin; geçmişleriyle birlikte arşivde kalırlar.' },
          { q: 'İlerleme uygulaması hangi aygıtlarda çalışır?', a: 'iOS 17 veya sonraki sürümlerin yüklü olduğu iPhone ve iPad’lerde, macOS 14 Sonoma veya sonraki sürümlerin yüklü olduğu Mac’lerde.' },
        ],
      },
      {
        id: 'goals',
        title: 'Hedefler, son tarihler ve tahminler',
        faq: [
          { q: 'Nasıl son tarih belirlerim?', a: 'Takibi düzenleyin ve “Zaman Çerçevesi” bölümünde bir başlangıç tarihi ile bir son tarih ayarlayın. İlerleme uygulaması, zamanında bitirmek için her gün ne kadar yapmanız gerektiğini gösterir.' },
          { q: 'Günlük tempo nasıl hesaplanır?', a: 'İlerleme uygulaması, hedefinize ulaşmak için kalan miktarı son tarihe kalan gün sayısına böler. Sıfırlanan bir hedefte bir sonraki sıfırlamaya kalan günleri kullanır.' },
          { q: 'Neden henüz tahmin göremiyorum?', a: 'Temponuzu hesaplayabilmek için tahminin bir hedef değere ve en az üç farklı günde yapılmış kayıtlara ihtiyacı vardır. Kaydetmeye devam edin; tahmin takip sayfasında görünecektir.' },
          { q: 'Bir takip sıfırlandığında ne olur?', a: 'Sıfırlanma gününde takip başlangıç değerine döner ve yeni bir döneme başlar. Önceki dönemler geçmişinde kalır; böylece her birinin nasıl geçtiğini görebilirsiniz.' },
        ],
      },
      {
        id: 'widgets',
        title: 'Araç takımları ve Kestirmeler',
        faq: [
          { q: 'İlerleme uygulamasının araç takımını nasıl eklerim?', a: 'Ana ekranınızda boş bir alana dokunup basılı tutun, Düzenle’ye, ardından Araç Takımı Ekle’ye dokunun ve İlerleme’yi seçin. Hangi takipleri göstereceğini seçmek için araç takımına dokunup basılı tutun ve Araç Takımını Düzenle’yi seçin. Apple, [iPhone ana ekranı ve kilitli ekranı](https://support.apple.com/tr-tr/118610) ile [Mac masaüstü](https://support.apple.com/tr-tr/guide/mac-help/mchl52be5da5/mac) için adımları açıklıyor.' },
          { q: 'İlerleme uygulaması, araç takımları listesinde yok', a: 'Yükledikten sonra İlerleme uygulamasını en az bir kez açın, ardından aygıtınızı yeniden başlatın.' },
          { q: 'Araç takımım güncellenmiyor', a: 'Aygıtınızı yeniden başlatın ve İlerleme uygulamasının ve işletim sisteminizin (iOS, iPadOS ya da macOS) en son sürümünü kullandığınızdan emin olun.' },
          { q: 'Bir takibi Siri ile güncelleyebilir miyim?', a: 'Evet. İlerleme uygulaması, Kestirmeler uygulamasına bir takibin değerini artıran, azaltan ya da belirleyen ve ilerlemesini kontrol eden eylemler ekler. Bunları Siri ile, ana ekrandan ya da kendi kestirmelerinizde çalıştırın.' },
        ],
      },
      {
        id: 'sync',
        title: 'Eşzamanlama ve verileriniz',
        faq: [
          { q: 'Takiplerim aygıtlar arasında eşzamanlanmıyor', a: 'Her aygıtta aynı Apple Hesabı ile giriş yaptığınızı ve Ayarlar > [adınız] > iCloud > iCloud’a Kaydedilenler bölümünde İlerleme uygulamasının açık olduğunu kontrol edin (Mac’te: Sistem Ayarları > [adınız] > iCloud). Yeterli iCloud saklama alanınız olduğundan emin olun, İlerleme uygulamasını ve yazılımınızı güncelleyin, ardından aygıtlarınızı yeniden başlatın.' },
          { q: 'Takiplerimi yedekleyebilir miyim?', a: 'Evet. Uygulamanın “Ayarlar” ekranında, takiplerinizi bir dosyaya kaydetmek için “Takipleri Dışa Aktar” seçeneğine, istediğiniz aygıta geri yüklemek için “Takipleri İçe Aktar” seçeneğine dokunun.' },
          { q: 'Tüm verilerimi nasıl silerim?', a: 'Uygulamanın “Ayarlar” ekranında “Tüm Verileri Sil” seçeneğine dokunun. Bu işlem tüm takipleri ve kayıtları siler ve geri alınamaz; ileride gerekebilecekse önce bir yedeği dışa aktarın.' },
          { q: 'İlerleme uygulaması verilerimi topluyor mu?', a: 'İlerleme uygulaması kişisel olarak tanımlanabilir hiçbir bilgi toplamaz. Takipleriniz kendi iCloud hesabınız üzerinden eşzamanlanır. Ayrıntılar için [gizlilik politikasını](/policies/) (İngilizce) okuyun.' },
        ],
      },
      {
        id: 'purchases',
        title: 'Satın almalar',
        faq: [
          { q: 'Bir satın almayı nasıl geri yüklerim?', a: 'Uygulamanın “Ayarlar” ekranında “İlerleme Premium” bölümünü açın ve “Geri Yükle” düğmesine dokunun. App Store’da, satın alırken kullandığınız Apple Hesabı ile giriş yaptığınızdan emin olun.' },
          { q: 'Aboneliği nasıl iptal ederim?', a: 'Abonelikleri Apple yönetir. iPhone ya da iPad’de Ayarlar’ı açın, adınıza ve ardından Abonelikler’e dokunun. Bir sonraki ücretlendirmeden kaçınmak için yenilenmeden en az 24 saat önce iptal edin.' },
          { q: 'Aile Paylaşımı destekleniyor mu?', a: 'Evet. Aile Paylaşımı tüm satın almalar ve abonelikler için açıktır.' },
          { q: 'Nasıl para iadesi alırım?', a: 'Para iadelerini yalnızca Apple yapabilir: [reportaproblem.apple.com](https://reportaproblem.apple.com/) üzerinden. Bir şey çalışmıyorsa önce bize yazın; sorunu çözmek için elimizden geleni yapalım.' },
        ],
      },
    ],
    contactTitle: 'Hâlâ yardıma mı ihtiyacınız var?',
    contactBody: 'Sorularınızı, hata bildirimlerinizi ya da fikirlerinizi support@shayesapps.com adresine e-postayla gönderin. Her mesajı okuyor ve birkaç gün içinde yanıtlıyoruz.',
  },


  resolutions,
  calculators,

  demo: {
    savings: 'Acil durum fonu',
    debt: 'Kredi kartı borcu',
    books: 'Okunan Kitaplar',
    distance: 'Koşulan kilometre',
    water: 'Su',
    weight: 'Kilo',
    practice: 'İngilizce pratiği',
    booksProgress: '{value} / {target} kitap',
    glassesProgress: '{value} / {target} bardak',
    minutesProgress: '{value} / {target} dakika',
    perDay: '{amount}/gün',
    onTrack: 'Yolunda',
    daysAhead: '14 gün önde',
    due: 'Son tarih: {date}',
    paceByDue: '{date} tarihine kadar hedefe ulaşmak için {pace} gerekiyor.',
    finishAtPace: '{pace} temponuzla hedefinize {date} tarihinde ulaşırsınız.',
    recentPace: 'Güncel tempo',
    scopes: ['Gün', 'Hafta', 'Ay', 'Yıl', 'Tümü'],
    listLabel: 'İlerleme uygulamasındaki örnek takipler',
  },

  screenAlt: {
    list: 'Birikim, okuma, koşu ve kilo hedefleriyle İlerleme uygulamasının takip listesi',
    forecast: 'İlerleme uygulamasında tahmini ve bitiş tarihiyle birlikte bir birikim hedefi',
    'due-date': 'Son tarihi ve zamanında bitirmek için gereken tempoyla birlikte bir okuma hedefi',
    debt: 'Eğilim grafiği ve geçmişiyle birlikte bir borç ödeme takibi',
    'quick-actions': 'İlerleme uygulamasında bir takibin hızlı işlemleri',
    widgets: 'iPhone ana ekranında İlerleme uygulamasının araç takımları',
    habits: 'Her gün sıfırdan başlayan günlük bir su takibi',
  },

  labels: {
    readMore: 'Tüm özellikler',
    lastUpdated: 'Son güncelleme',
    version: 'Sürüm',
  },
};

export default content;
