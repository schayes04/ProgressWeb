// Turkish copy. Voice: the polite "siz", as in Apple's Turkish marketing and
// iOS. Progress isn't translated into Turkish, so on a Turkish device the app
// shows its English screens: in-app buttons and screens are named as the app
// shows them (“Settings”, “Export Trackers”, “Restore”, the “Progress” tab),
// while iOS and macOS labels follow Apple's Turkish wording (Ayarlar, ana ekran,
// kilitli ekran, araç takımı, Kestirmeler, Apple Hesabı, aygıt, eşzamanlama).
// Terms: tracker = takipçi, target = hedef / hedef değer, due date = son tarih,
// quick actions = hızlı işlemler, widget = araç takımı, reset = sıfırlama,
// Help Center = Yardım Merkezi. Suffixes go on fixed words, never on a {year}
// or a date the visitor picks ("{year} yılında", "{due} tarihine kadar").
// Search terms: hedef takip uygulaması, alışkanlık takibi, para biriktirme,
// birikim hedefi, yeni yıl hedefleri.

import type { SiteContent } from './types';
import resolutions from './resolutions/tr';
import calculators from './calculators/tr';

const content: SiteContent = {
  home: {
    meta: {
      title: 'Progress: Hedef ve alışkanlık takip uygulaması | iPhone ve Mac',
      description: 'Birikim, borç, kitap, antrenman ve alışkanlık takibi. Hedefe son tarih verin; Progress her gün ne kadar yapmanız gerektiğini ve ne zaman bitireceğinizi göstersin.',
    },
    heroBefore: '',
    heroAccent: 'Bitireceğiniz günü',
    heroAfter: ' gösteren hedef takipçisi',
    intro: 'Bu yıl koyduğunuz hedeflere ulaşın. Progress, birikimden kitaplara, kilometrelerden antrenmanlara kadar sayabildiğiniz her şeyi takip eder ve ne kadar yol aldığınızı bir bakışta gösterir.',
    heroChips: { savings: 'Birikim', debt: 'Borç ödeme', reading: 'Okuma', running: 'Koşu', water: 'Su', weight: 'Kilo', habits: 'Alışkanlıklar' },
    forecastKicker: 'Tahminler ve son tarihler',
    forecastTitle: 'Doğru yolda olup olmadığınızı her gün bilin',
    forecastBody: 'Hedefinize bir son tarih verin, Progress her gün ne kadar yapmanız gerektiğini hesaplasın. İlerledikçe kaydedin; önde mi geride mi olduğunuzu ve ne zaman bitireceğinizi görün.',
    forecastPoints: [
      { title: 'Hedef tahminleri', body: 'Temponuzu, önde mi geride mi olduğunuzu ve hedefinize ulaşacağınız günü görün.' },
      { title: 'Son tarihler ve günlük tempo', body: 'Zamanında bitirmek için bugün tam olarak ne kadar yapmanız gerektiğini bilin.' },
    ],
    trackTitle: 'Sayabildiğiniz her şeyi takip edin',
    trackIntro: 'Para, zaman, mesafe, kilo, kitap, sayfa, bardak su, adım ya da kendi belirlediğiniz bir birim. Sayabiliyorsanız Progress de takip edebilir.',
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
    widgetsBody: 'Takipçilerinizi ana ekrana ya da kilitli ekrana ekleyin ve doğrudan araç takımından güncelleyin. Uygulamada ise hızlı işlemler tek dokunuşla ekleme, çıkarma ya da tamamlama yapar.',
    widgetsPoints: [
      'Ana ekran, kilitli ekran ve Mac masaüstü için araç takımları',
      'Her takipçide iki hızlı işlem: örneğin +1 kitap ya da +₺1.000',
      'Siri ve Kestirmeler, uygulamayı açmadan takipçileri günceller',
    ],
    moreTitle: 'İhtiyacınız olan diğer her şey',
    more: [
      { title: 'Sıfırlanan hedefler', body: 'Kendiliğinden sıfırdan başlayan günlük, haftalık, aylık, üç aylık ya da yıllık hedefler.' },
      { title: 'Eğilimler ve geçmiş', body: 'Tüm kayıtlarınızın gün, hafta, ay, yıl ya da tüm zamanlar bazında grafikleri.' },
      { title: 'Size uygun birimler', body: 'Para birimleri, zaman, kilo, mesafe, kitap, sayfa, bardak, adım ya da kendi birimleriniz.' },
      { title: 'Hatırlatmalar', body: 'Size uyan günlerde ilerlemenizi kaydetmeniz için küçük bir hatırlatma.' },
      { title: 'Size özel', body: 'Kategoriler, renkler, temalar ve uygulama simgeleri.' },
      { title: 'iPhone, iPad ve Mac', body: 'Takipçileriniz iCloud ile tüm aygıtlarınızda eşzamanlanır.' },
    ],
    faqTitle: 'Sorular',
    faq: [
      { q: 'Progress ile neleri takip edebilirim?', a: 'Sayılabilen her şeyi: biriktirdiğiniz ya da ödediğiniz parayı, okuduğunuz kitapları ya da sayfaları, koştuğunuz kilometreleri, antrenmanları, içtiğiniz bardak suyu, kilonuzu, pratik saatlerinizi ya da kendi adlandırdığınız bir birimi. Her takipçinin bir mevcut değeri ve bir hedefi vardır; bir son tarihi olabilir ya da günlük, haftalık, aylık, üç aylık veya yıllık olarak sıfırlanabilir.' },
      { q: 'Hedef tahminleri nasıl çalışır?', a: 'Progress, kaydettiğiniz girişlerden son dönemdeki temponuzu hesaplar. Buna göre önde mi geride mi olduğunuzu ve böyle devam ederseniz hedefinize hangi gün ulaşacağınızı gösterir. Hedefe bir son tarih verirseniz zamanında bitirmek için her gün ne kadar yapmanız gerektiğini de gösterir.' },
      { q: 'Progress iPad’de ve Mac’te çalışır mı?', a: 'Evet. Progress, iOS 17 veya sonraki sürümlerin yüklü olduğu iPhone ve iPad’lerde ve macOS 14 Sonoma veya sonraki sürümlerin yüklü olduğu Mac’lerde çalışır; takipçileriniz bu aygıtlar arasında iCloud ile eşzamanlanır.' },
      { q: 'Progress hangi dillerde kullanılabilir?', a: 'İngilizce, Almanca, Fransızca, İspanyolca (İspanya ve Meksika), Brezilya Portekizcesi, Rusça, Japonca, Korece ile Basitleştirilmiş ve Geleneksel Çince. Uygulamanın Türkçesi yoktur; bu yüzden dili Türkçe olan bir aygıtta İngilizce görünür.' },
    ],
    ctaTitle: 'Hedeflerinizi takip etmeye başlayın',
    ctaBody: 'iPhone, iPad ve Mac için Progress.',
  },

  features: {
    meta: {
      title: 'Özellikler: Hedef tahminleri, araç takımları ve dahası | Progress',
      description: 'Hedef tahminleri, günlük tempolu son tarihler, eğilim grafikleri, araç takımları, hızlı işlemler, hatırlatmalar ve iCloud eşzamanlama: Progress’in tüm özellikleri.',
    },
    h1: 'Progress’in yapabildiği her şey',
    intro: 'Progress sayabildiğiniz her şeyi takip eder ve ne kadar yol aldığınızı gösterir. Hedef tahminlerinden araç takımlarına, işte tüm özellikler.',
    sections: [
      {
        title: 'Hedef tahminleri',
        body: 'Progress, kaydettiğiniz girişlerden temponuzu hesaplar; ardından önde mi geride mi olduğunuzu ve hedefinize ulaşacağınız günü gösterir.',
        points: ['Günlük ya da haftalık son temponuz', 'Kaç gün önde ya da geride olduğunuz', 'Her kayıtta güncellenen bir bitiş tarihi'],
        screen: 'forecast',
      },
      {
        title: 'Son tarihler ve günlük tempo',
        body: 'Hedefinize bir son tarih verin; Progress zamanında bitirmek için her gün tam olarak ne kadar yapmanız gerektiğini göstersin.',
        points: ['Her hedef için bir başlangıç tarihi ve bir son tarih', 'Günlük tempo doğrudan takipçi listenizde', 'Tarihi değiştirin, tempo da güncellensin'],
        screen: 'due-date',
      },
      {
        title: 'Eğilimler ve geçmiş',
        body: 'Takipçi sayfası ilerlemenizi, eğilimlerinizi ve tüm kayıtlarınızı tek bir yerde toplar.',
        points: ['Gün, hafta, ay, yıl ya da tüm zamanlar bazında grafikler', 'Notuyla birlikte her kayıt, düzenlemeye hazır', 'Sıfırlamalar grafikte işaretli'],
        screen: 'debt',
      },
      {
        title: 'Hızlı işlemler',
        body: 'Her takipçide tek dokunuşla ekleme, çıkarma ya da tamamlama yapan iki hızlı işlem bulunur; böylece kayıt yalnızca birkaç saniye sürer.',
        points: ['Belirli bir miktarı ekleyin ya da çıkarın veya istediğiniz miktarı yazın', 'Bir hedefi tek dokunuşla tamamlayın', 'iPhone ve iPad’de takipçiye dokunup basılı tutun, Mac’te sağ tıklayın'],
        screen: 'quick-actions',
      },
      {
        title: 'Araç takımları',
        body: 'Takipçilerinizi ana ekranda, kilitli ekranda ve Mac masaüstünde görün; ilerlemenizi doğrudan araç takımından kaydedin.',
        points: ['Tek ya da birden çok takipçi için ilerleme çubukları veya grafikler', 'Doğrudan araç takımında hızlı işlemler', 'İlerlemeyi bir bakışta gösteren kilitli ekran araç takımları'],
        screen: 'widgets',
      },
      {
        title: 'Sıfırlanan hedefler',
        body: 'Tekrarlanan hedefler için takipçi kendiliğinden sıfırdan başlar ve önceki her dönemi geçmişinde saklar.',
        points: ['Günlük, haftalık, aylık, üç aylık ya da yıllık sıfırlama', 'Haftanızın ya da ayınızın hangi gün başlayacağını seçin', 'Önceki dönemler geçmişinizde kalır'],
        screen: 'habits',
      },
    ],
    moreTitle: 'Dahası da var',
    more: [
      { title: 'Size uygun birimler', body: 'Para birimleri, zaman, kilo, mesafe, kitap, sayfa, bardak, adım ya da kendi adlandırdığınız bir birim.' },
      { title: 'Hatırlatmalar', body: 'Her gün, her hafta ya da size uyan günlerde ilerlemenizi kaydetmeniz için küçük bir hatırlatma.' },
      { title: 'Siri ve Kestirmeler', body: 'Uygulamayı açmadan bir takipçinin değerini artırın, azaltın, belirleyin ya da ilerlemesini kontrol edin.' },
      { title: 'Kategoriler ve arşiv', body: 'Takipçileri kategorilere ayırın, tamamladıklarınızı arşivleyin.' },
      { title: 'Size özel', body: 'Her takipçi için renk, açık ya da koyu tema ve bir uygulama simgesi seçin.' },
      { title: 'iPhone, iPad ve Mac', body: 'Takipçileriniz iCloud ile tüm aygıtlarınızda eşzamanlanır.' },
      { title: 'İlerlemenizi paylaşın', body: 'Herhangi bir takipçinin ilerlemesini, isterseniz grafikle birlikte bir kart olarak paylaşın.' },
      { title: 'İçe ve dışa aktarma', body: 'Takipçilerinizi bir dosyaya kaydedin ve istediğiniz aygıta geri yükleyin.' },
    ],
  },

  support: {
    meta: {
      title: 'Progress Yardım Merkezi: Hedefler, araç takımları, iCloud',
      description: 'Progress hakkında sık sorulan sorular: takipçi ekleme, son tarihler ve tahminler, araç takımları, iCloud eşzamanlama, satın almalar ve bize nasıl ulaşacağınız.',
    },
    h1: 'Yardım Merkezi',
    intro: 'Progress hakkında en sık sorulan soruların yanıtları. Sorunuzun yanıtını burada bulamazsanız bize yazın; birkaç gün içinde size dönelim.',
    jumpTo: 'Bölümler',
    sections: [
      {
        id: 'getting-started',
        title: 'Başlarken',
        faq: [
          { q: 'Nasıl takipçi eklerim?', a: '“Progress” sekmesinde + düğmesine dokunun. Takipçiye bir ad, bir birim, bir mevcut değer ve bir hedef değer verin. İsterseniz son tarih, sıfırlama takvimi, hızlı işlemler, kategori ve renk de ekleyebilirsiniz.' },
          { q: 'İlerlememi nasıl kaydederim?', a: 'Takipçiyi açmak için ona dokunun ve değerini artıran, azaltan ya da belirleyen bir kayıt ekleyin. Daha hızlı kaydetmek için takipçiye dokunup basılı tutarak (Mac’te sağ tıklayarak) hızlı işlemlerini kullanın ya da bir araç takımı kullanın.' },
          { q: 'Bir hedef yukarı değil de aşağı doğru sayabilir mi?', a: 'Evet. Vermek istediğiniz kilo ya da kalan borç gibi durumlarda hedef değeri başlangıç değerinin altına ayarlayın; Progress azalışı takip eder.' },
          { q: 'Takipçileri kategorilere nasıl ayırırım?', a: 'Bir takipçiyi düzenleyip kategori seçin ya da uygulamanın “Settings” ekranında kategori oluşturun. Listenizi düzenli tutmak için tamamladığınız takipçileri arşivleyin; geçmişleriyle birlikte arşivde kalırlar.' },
          { q: 'Progress hangi aygıtlarda çalışır?', a: 'iOS 17 veya sonraki sürümlerin yüklü olduğu iPhone ve iPad’lerde, macOS 14 Sonoma veya sonraki sürümlerin yüklü olduğu Mac’lerde.' },
        ],
      },
      {
        id: 'goals',
        title: 'Hedefler, son tarihler ve tahminler',
        faq: [
          { q: 'Nasıl son tarih belirlerim?', a: 'Takipçiyi düzenleyin ve başlangıç tarihi ile son tarihi olan bir zaman aralığı ayarlayın. Progress, zamanında bitirmek için her gün ne kadar yapmanız gerektiğini gösterir.' },
          { q: 'Günlük tempo nasıl hesaplanır?', a: 'Progress, hedefinize ulaşmak için kalan miktarı son tarihe kalan gün sayısına böler. Sıfırlanan bir hedefte bir sonraki sıfırlamaya kalan günleri kullanır.' },
          { q: 'Neden henüz tahmin göremiyorum?', a: 'Temponuzu hesaplayabilmek için tahminin bir hedef değere ve en az üç farklı günde yapılmış kayıtlara ihtiyacı vardır. Kaydetmeye devam edin; tahmin takipçi sayfasında görünecektir.' },
          { q: 'Bir takipçi sıfırlandığında ne olur?', a: 'Sıfırlanma gününde takipçi başlangıç değerine döner ve yeni bir döneme başlar. Önceki dönemler geçmişinde kalır; böylece her birinin nasıl geçtiğini görebilirsiniz.' },
        ],
      },
      {
        id: 'widgets',
        title: 'Araç takımları ve Kestirmeler',
        faq: [
          { q: 'Progress araç takımını nasıl eklerim?', a: 'Ana ekranınızda boş bir alana dokunup basılı tutun, Düzenle’ye, ardından Araç Takımı Ekle’ye dokunun ve Progress’i seçin. Hangi takipçileri göstereceğini seçmek için araç takımına dokunup basılı tutun ve Araç Takımını Düzenle’yi seçin. Apple, [iPhone ana ekranı ve kilitli ekranı](https://support.apple.com/tr-tr/118610) ile [Mac masaüstü](https://support.apple.com/tr-tr/guide/mac-help/mchl52be5da5/mac) için adımları açıklıyor.' },
          { q: 'Progress, araç takımları listesinde yok', a: 'Yükledikten sonra Progress’i en az bir kez açın, ardından aygıtınızı yeniden başlatın.' },
          { q: 'Araç takımım güncellenmiyor', a: 'Aygıtınızı yeniden başlatın ve Progress’in ve işletim sisteminizin (iOS, iPadOS ya da macOS) en son sürümünü kullandığınızdan emin olun.' },
          { q: 'Bir takipçiyi Siri ile güncelleyebilir miyim?', a: 'Evet. Progress, Kestirmeler uygulamasına bir takipçinin değerini artıran, azaltan ya da belirleyen ve ilerlemesini kontrol eden eylemler ekler. Bunları Siri ile, ana ekrandan ya da kendi kestirmelerinizde çalıştırın.' },
        ],
      },
      {
        id: 'sync',
        title: 'Eşzamanlama ve verileriniz',
        faq: [
          { q: 'Takipçilerim aygıtlar arasında eşzamanlanmıyor', a: 'Her aygıtta aynı Apple Hesabı ile giriş yaptığınızı ve Ayarlar > [adınız] > iCloud > iCloud’a Kaydedilenler bölümünde Progress’in açık olduğunu kontrol edin (Mac’te: Sistem Ayarları > [adınız] > iCloud). Yeterli iCloud saklama alanınız olduğundan emin olun, Progress’i ve yazılımınızı güncelleyin, ardından aygıtlarınızı yeniden başlatın.' },
          { q: 'Takipçilerimi yedekleyebilir miyim?', a: 'Evet. Uygulamanın “Settings” ekranında, takipçilerinizi bir dosyaya kaydetmek için “Export Trackers” seçeneğine, istediğiniz aygıta geri yüklemek için “Import Trackers” seçeneğine dokunun.' },
          { q: 'Tüm verilerimi nasıl silerim?', a: 'Uygulamanın “Settings” ekranında “Delete All Data” seçeneğine dokunun. Bu işlem tüm takipçileri ve kayıtları siler ve geri alınamaz; ileride gerekebilecekse önce bir yedeği dışa aktarın.' },
          { q: 'Progress verilerimi topluyor mu?', a: 'Progress kişisel olarak tanımlanabilir hiçbir bilgi toplamaz. Takipçileriniz kendi iCloud hesabınız üzerinden eşzamanlanır. Ayrıntılar için [gizlilik politikasını](/policies/) (İngilizce) okuyun.' },
        ],
      },
      {
        id: 'purchases',
        title: 'Satın almalar',
        faq: [
          { q: 'Bir satın almayı nasıl geri yüklerim?', a: 'Uygulamanın “Settings” ekranında “Progress Premium” bölümünü açın ve “Restore” düğmesine dokunun. App Store’da, satın alırken kullandığınız Apple Hesabı ile giriş yaptığınızdan emin olun.' },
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
    savings: 'Acil Durum Fonu',
    debt: 'Kredi Kartı Borcu',
    books: 'Okunan Kitaplar',
    distance: 'Koşulan Kilometre',
    water: 'Su',
    weight: 'Kilo',
    practice: 'İspanyolca Pratiği',
    booksProgress: '{value} / {target} books',
    glassesProgress: '{value} / {target} glasses',
    minutesProgress: '{value} / {target} minutes',
    perDay: '{amount}/day',
    onTrack: 'On track',
    daysAhead: '14 days ahead',
    due: 'Due {date}',
    paceByDue: '{pace} to finish by {date}.',
    finishAtPace: 'At your pace of {pace} you’ll finish {date}.',
    recentPace: 'Recent pace',
    scopes: ['Day', 'Week', 'Month', 'Year', 'All-Time'],
    listLabel: 'Progress’teki örnek takipçiler',
  },

  screenAlt: {
    list: 'Birikim, okuma, koşu ve kilo hedefleriyle Progress takipçi listesi',
    forecast: 'Progress’te tahmini ve bitiş tarihiyle birlikte bir birikim hedefi',
    'due-date': 'Son tarihi ve zamanında bitirmek için gereken tempoyla birlikte bir okuma hedefi',
    debt: 'Eğilim grafiği ve geçmişiyle birlikte bir borç ödeme takipçisi',
    'quick-actions': 'Progress’te bir takipçinin hızlı işlemleri',
    widgets: 'iPhone ana ekranında Progress araç takımları',
    habits: 'Her gün sıfırdan başlayan günlük bir su takipçisi',
  },

  labels: {
    readMore: 'Tüm özellikler',
    lastUpdated: 'Son güncelleme',
    version: 'Sürüm',
  },
};

export default content;
