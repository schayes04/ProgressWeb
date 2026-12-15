// Ücretsiz hesaplayıcılar, Turkish. Voice: the polite "siz", as on the rest of
// the Turkish site; the app's name (İlerleme, in sentences "İlerleme
// uygulaması") and its words (takip, kayıt, hedef değer, son tarih, hızlı
// işlemler) are the app's Turkish ones, as in the other Turkish files. US
// rules of thumb in ounces and pounds become millilitres and kilograms. Result strings never put a suffix on
// a placeholder, since its vowel harmony depends on the visitor's numbers:
// dates take "tarihine kadar" / "tarihinde", amounts "ile" or a following noun.
// Search terms: birikim hesaplama, ayda ne kadar biriktirmeliyim, borç kartopu,
// borç çığı, günde kaç sayfa okumalıyım, günlük su ihtiyacı hesaplama,
// hedef kilo hesaplama.

import type { CalculatorsContent } from '../types';

const content: CalculatorsContent = {
  hub: {
    meta: {
      title: 'Ücretsiz hesaplayıcılar: Birikim, borç, okuma, su | İlerleme',
      description: 'Hedefleriniz için ücretsiz hesaplayıcılar: aylık birikim, borç bitiş tarihi, günlük sayfa, haftalık koşu mesafesi, günlük su ihtiyacı ve hedef kiloya ulaşma tarihi.',
    },
    name: 'Hesaplayıcılar',
    h1: 'Ücretsiz hedef hesaplayıcıları',
    intro: 'Hedefinizi bir plana dönüştürün. Her hesaplayıcı her ay, hafta ya da gün ne gerektiğini bulur ve bunu İlerleme uygulamasında nasıl takip edeceğinizi gösterir.',
    resolutionsTitle: 'Yeni yıl hedeflerinizi mi planlıyorsunuz?',
    resolutionsBody: 'Her hesaplayıcının bir yeni yıl hedefi şablonu var: İlerleme uygulamasına gireceğiniz değerler ve devam etmeniz için ipuçlarıyla.',
    resolutionsLink: 'Yeni yıl hedefi şablonlarına göz atın',
    ctaTitle: 'İlerleme uygulamasıyla hedeflerinize ulaşın',
    ctaBody: 'iPhone, iPad ve Mac için İlerleme uygulaması.',
  },

  fromResolutions: {
    title: 'Kendi sayılarınızı hesaplayın',
    body: 'Para biriktirme, borç ödeme, okuma, koşu, su içme ve hedef kilo için ücretsiz hesaplayıcılar.',
  },

  savings: {
    meta: {
      title: 'Birikim hesaplama: Ayda ne kadar biriktirmeliyim? | İlerleme',
      description: 'Birikim hedefinize ulaşmak için ayda, haftada ve günde ne kadar biriktirmeniz gerektiğini faizli ya da faizsiz hesaplayın. Sonra İlerleme uygulamasında takip edin.',
    },
    name: 'Birikim hedefi hesaplayıcı',
    card: 'Hedefinize zamanında ulaşmak için ayda ne kadar biriktirmeniz gerektiği',
    h1: 'Birikim hedefi hesaplayıcı',
    intro: 'Ne kadar biriktirmek istediğinizi ve paraya ne zaman ihtiyacınız olduğunu girin. Her ay, hafta ve gün ne gerektiğini görün ve sizi hedefe götürecek bir takip oluşturun.',
    templateCta: 'Hesaplayıcıyla kendi birikim planınızı çıkarın',
    trackBody: 'Bu değerlerle bir takip ekleyin. İlerleme uygulaması her gün ne kadar kenara koymanız gerektiğini gösterir, kaydettiğiniz her birikimle bunu günceller ve doğru yolda olup olmadığınızı söyler.',
    howTitle: 'Hesaplayıcı nasıl çalışır',
    how: [
      'Biriktirmeniz gereken kalan tutarı, yani hedefinizden şimdiye kadar biriktirdiğiniz tutarın düşülmüş hâlini alır ve hedef tarihinize kadarki süreye yayar. {date:01-01} ile {date:12-31} arasında {money:5000} biriktirmek ayda yaklaşık {money:417}, haftada {money:96} ya da günde {money:14} eder.',
      'Faiz oranı eklerseniz hesaplayıcı faizin aylık ödendiğini ve hesapta kaldığını varsayar; böylece biraz daha az yatırmanız gerekir. Zamanında bitirmeniz için tutarlar yukarı yuvarlanır.',
    ],
    faq: [
      { q: 'Her ay ne kadar biriktirmeliyim?', a: 'Hedefinizden şimdiye kadar biriktirdiğiniz tutarı çıkarın ve kalanı önünüzdeki ay sayısına bölün. Hesaplayıcı bunu sizin için yapar; ayrıca gözünüze daha kolay görünebilecek haftalık ve günlük tutarları da gösterir.' },
      { q: 'Bir yılda {money:5000} nasıl biriktiririm?', a: 'Ayda yaklaşık {money:417}, haftada {money:96} ya da günde {money:14} kenara koyun. Maaş gününe verilen otomatik bir talimat birikimi alışkanlık hâline getirir; İlerleme uygulamasındaki bir takip de önde mi geride mi olduğunuzu gösterir.' },
      { q: 'Geç başlarsam ya da bir ayı kaçırırsam ne olur?', a: 'Başlangıç tarihini değiştirin; hesaplayıcı kalan süreye göre yeni tutarı bulur. İlerleme uygulamasında günlük tempo her kayıtta güncellenir; böylece arayı kapatmak için ne gerektiğini her zaman bilirsiniz.' },
    ],
    fields: {
      goal: 'Birikim hedefi',
      saved: 'Şu ana kadar biriken',
      rate: 'Faiz oranı',
      rateHint: 'Birikim hesabınızın yıllık faiz oranı.',
    },
    out: {
      label: 'Her ay biriktirin',
      sentence: '{goal} hedefinize {due} tarihine kadar ulaşmak için {start} tarihinden itibaren ayda {month} biriktirin.',
      interest: 'Kazanılan faiz',
      done: 'Zaten {goal} biriktirdiniz. Daha büyük bir hedefe ne dersiniz?',
    },
  },

  debt: {
    meta: {
      title: 'Borç ödeme hesaplama: Kartopu mu, çığ mı? | İlerleme',
      description: 'Borç kartopu ve çığ yöntemlerini karşılaştırın: borçlarınızın ne zaman biteceğini, ne kadar faiz ödeyeceğinizi ve önce hangi borcu kapatmanız gerektiğini görün.',
    },
    name: 'Borç ödeme hesaplayıcı',
    card: 'Kartopu mu, çığ mı: borçlarınız ne zaman biter',
    h1: 'Borç ödeme hesaplayıcı: kartopu mu, çığ mı?',
    intro: 'Borçlarınızı ve her ay ne kadar ödeyebileceğinizi girin. Her yöntemle borçlarınızın ne zaman biteceğini, ne kadar faiz ödeyeceğinizi ve önce hangi borca odaklanmanız gerektiğini görün.',
    templateCta: 'Borç ödeme hesaplayıcıyla kartopu ve çığ yöntemlerini karşılaştırın',
    trackBody: 'Bu değerlerle bir takip ekleyin ve her ödemeyi yaptığınızda kaydedin. İlerleme uygulaması ne kadar yol aldığınızı ve borçsuz kalacağınız tarihe doğru ilerleyip ilerlemediğinizi gösterir. Her borcu ayrı mı takip etmek istersiniz? Her borç için bir takip ekleyip hepsini bir kategoride toplayın.',
    howTitle: 'Kartopu mu, çığ mı?',
    how: [
      'İki yöntemde de her borca asgari ödeme yapılır ve aylık bütçenizin geri kalanı her seferinde tek bir borca yönlendirilir. O borç bittiğinde ödemesi bir sonrakine aktarılır; böylece borçlarınız bitene kadar her ay aynı tutarı ödersiniz.',
      'Kartopu yöntemi önce en küçük bakiyeyi kapatır. İlk borcunuzdan daha erken kurtulursunuz ve bu hızlı kazanımlar birçok kişinin devam etmesine yardımcı olur. Çığ yöntemi önce faiz oranı en yüksek borcu kapatır; böylece toplamda daha az faiz ödersiniz.',
      'Hesaplayıcı her borcun faizini aylık olarak ekler ve yeni borç almadığınızı varsayar. Bankanızın kesin rakamları biraz farklı olabilir.',
    ],
    faq: [
      { q: 'Borç kartopu yöntemi nedir?', a: 'Her borca asgari ödemeyi yaparsınız ve fazladan ayırabildiğiniz her şeyi en küçük bakiyeye yönlendirirsiniz. O borç kapanınca ödemesi bir sonraki en küçük borca aktarılır ve ödemeleriniz bir kartopu gibi büyür.' },
      { q: 'Borç çığı yöntemi nedir?', a: 'Her borca asgari ödemeyi yaparsınız ve fazladan ayırabildiğiniz her şeyi faiz oranı en yüksek borca yönlendirirsiniz. En pahalı borç önce kapandığı için faiz açısından en ucuz yöntemdir.' },
      { q: 'Hangi yöntem daha iyi?', a: 'Çığ yöntemiyle aynı ya da daha az faiz ödersiniz. Kartopu yöntemi size daha hızlı kazanımlar sağlar. En iyi yöntem sürdürebileceğiniz yöntemdir; faiz farkı küçükse erken kazanımlar buna değebilir.' },
    ],
    fields: {
      debts: 'Borçlarınız',
      name: 'Ad',
      balance: 'Bakiye',
      rate: 'Faiz oranı',
      minimum: 'Asgari ödeme',
      samples: ['Kredi kartı', 'Taşıt kredisi', 'İhtiyaç kredisi'],
      newName: 'Borç {n}',
      add: 'Borç ekle',
      remove: 'Kaldır: {name}',
      extra: 'Her ay ek ödeme',
      extraHint: 'Asgari ödemelerinize ek olarak.',
    },
    out: {
      budget: 'Her ay toplam {amount} ödüyorsunuz.',
      snowball: 'Kartopu',
      snowballHint: 'Önce en küçük bakiye',
      avalanche: 'Çığ',
      avalancheHint: 'Önce en yüksek faiz oranı',
      debtFree: 'Borçların bitişi',
      time: 'Süre',
      interest: 'Toplam faiz',
      first: 'İlk kapanan borç',
      order: 'Sıra',
      saves: 'Çığ yöntemi size faizde {amount} tasarruf sağlar.',
      sooner: 'Kartopu yöntemi ilk borcunuzu {time} daha erken kapatır.',
      same: 'İki yöntem de bu borçları aynı sırayla kapatır, bu yüzden sonuç aynıdır.',
      never: 'Bu ödemeler faizi karşılamıyor, bu yüzden bakiye büyümeye devam ediyor. Ek ödemeyi ya da asgari ödemeleri artırın.',
      tooLong: 'Bu ödemelerle 50 yıldan uzun sürer. Daha büyük bir ek ödeme deneyin.',
      incomplete: 'Her borç için bir bakiye, bir faiz oranı ve bir asgari ödeme girin.',
    },
  },

  reading: {
    meta: {
      title: 'Okuma hedefi hesaplama: Günde kaç sayfa okumalıyım? | İlerleme',
      description: 'Bu yıl 12, 24 ya da 52 kitaplık okuma hedefinize ulaşmak için günde kaç sayfa okumanız gerektiğini ve bunun her gün ne kadar sürdüğünü öğrenin.',
    },
    name: 'Okuma hedefi hesaplayıcı',
    card: 'Kitap hedefiniz için günde kaç sayfa',
    h1: 'Okuma hedefi hesaplayıcı',
    intro: 'Kaç kitap okumak istediğinizi ve ne zamana kadar okumak istediğinizi girin. Günde kaç sayfa gerektiğini, bunun ne kadar sürdüğünü ve ne sıklıkla bir kitap bitireceğinizi görün.',
    templateCta: 'Okuma hedefi hesaplayıcıyla günlük sayfa sayınızı bulun',
    trackBody: 'Bu değerlerle bir takip ekleyin ve her kitap bitirdiğinizde hızlı işleme dokunun. İlerleme uygulaması, okuma hedefinizin önünde mi olduğunuzu yoksa hızlanmanız mı gerektiğini gösterir.',
    howTitle: 'Hesaplayıcı nasıl çalışır',
    how: [
      'Kalan kitap sayısını ortalama sayfa sayısıyla çarpar, ardından sayfaları hedef tarihinize kalan günlere böler. Bir yılda 300 sayfalık 24 kitap okumak {n:7200} sayfa, yani günde yaklaşık 20 sayfa demektir.',
      'Okuma süresi okuma hızınızdan hesaplanır. Saatte 40 sayfa, sıradan bir roman için rahat bir tempodur; kendi hızınızı bulmak için on dakika okuyup süre tutun.',
    ],
    faq: [
      { q: 'Yılda 52 kitap için günde kaç sayfa okumalıyım?', a: 'Kitaplarınız ortalama 300 sayfaysa günde yaklaşık 43 sayfa. Saatte 40 sayfayla bu, günde bir saatten biraz fazla eder.' },
      { q: 'Bir yılda kaç kitap okuyabilirim?', a: 'Günde 20 sayfa okumak, yılda 300 sayfalık yaklaşık 24 kitap eder. Günde on sayfa ise yaklaşık 12 kitap.' },
      { q: 'Sesli kitaplar sayılır mı?', a: 'Hedef sizin, karar da sizin. Birçok okur sesli kitapları da sayar. Onları aynı takibe kaydedin ya da dinledikleriniz için ikinci bir takip ekleyin.' },
    ],
    fields: {
      books: 'Okunacak kitap',
      pages: 'Kitap başına sayfa',
      read: 'Şu ana kadar okunan kitap',
      speed: 'Okuma hızı',
      speedHint: 'Saatte sayfa.',
    },
    out: {
      label: 'Her gün okuyun',
      sentence: '{due} tarihine kadar {books} bitirmek için günde {pages} okuyun.',
      minutes: 'Günlük okuma süresi',
      month: 'Aylık kitap',
      everyBook: 'Kitap başına',
      done: 'Zaten {books} okudunuz. Daha büyük bir hedefe ne dersiniz?',
    },
  },

  running: {
    meta: {
      title: 'Koşu hedefi hesaplama: Yıllık mesafenizi planlayın | İlerleme',
      description: '{distance:1000} gibi yıllık bir koşu hedefini, güvenle artırmanızı sağlayan bir planla haftalık mesafeye ve koşu başına mesafeye dönüştürün.',
    },
    name: 'Koşu hedefi hesaplayıcı',
    card: 'Yıllık koşu hedefiniz için haftalık mesafe',
    h1: 'Koşu hedefi hesaplayıcı',
    intro: 'Mesafe hedefinizi ve ne sıklıkla koştuğunuzu girin. Her hafta ve her koşuda ne kadar koşmanız gerektiğini ve bu seviyeye nasıl çıkacağınızı görün.',
    templateCta: 'Koşu hedefi hesaplayıcıyla haftalık mesafenizi planlayın',
    trackBody: 'Bu değerlerle bir takip ekleyin ve her koşuyu bir hızlı işlemle kaydedin. İlerleme uygulaması temponuzu ve zamanında bitirme yolunda olup olmadığınızı gösterir.',
    howTitle: 'Hesaplayıcı nasıl çalışır',
    how: [
      'Kalan mesafeyi hedef tarihinize kalan haftalara, sonra da haftalık koşu sayınıza böler. Bir yılda {distance:1000} koşmak haftada yaklaşık {distance:19.2}, haftada üç koşuyla da koşu başına {distance:6.4} demektir.',
      'Şu an daha az mı koşuyorsunuz? Bir artış planı için şu anki haftalık mesafenizi girin. Pek çok antrenör haftalık mesafeyi haftada en fazla yaklaşık %10 artırmayı önerir; plan bu hızla artar, ardından sizi yine de zamanında hedefe ulaştıracak sabit bir haftalık mesafede kalır.',
    ],
    faq: [
      { q: 'Yılda {distance:1000} haftada ne kadar eder?', a: 'Haftada yaklaşık {distance:19.2} ya da günde {distance:2.7}. Haftada her biri yaklaşık {distance:6.4} olan üç koşu sizi hedefe ulaştırır.' },
      { q: 'Haftalık mesafemi ne kadar hızlı artırmalıyım?', a: 'Yaygın bir kural, haftada yaklaşık %10’dan fazla artırmamak ve birkaç haftada bir daha hafif bir hafta yapmaktır. Yavaş yavaş artırın ve vücudunuzu dinleyin.' },
      { q: 'Yürüyüşler koşu hedefine sayılır mı?', a: 'Hedef sizin, karar da sizin. Yürüyüşler, doğa yürüyüşleri ve koşu bandındaki koşular sayılabilir. Neleri dahil edeceğinize baştan karar verin ve hepsini aynı takibe kaydedin.' },
    ],
    fields: {
      goal: 'Mesafe hedefi',
      done: 'Şu ana kadar koşulan',
      runs: 'Haftalık koşu sayısı',
      now: 'Şu an haftada koştuğunuz mesafe',
      nowHint: 'Hedefinize kadar kademeli olarak artan bir plan için.',
    },
    out: {
      label: 'Her hafta koşun',
      sentence: '{due} tarihine kadar {goal} koşmak için haftada {week} koşun.',
      perRun: 'Koşu başına',
      ramp: 'Şu an haftada {now} mi koşuyorsunuz? Her hafta yaklaşık %10 ekleyin; {date} tarihinde haftada {target} koşuyor olursunuz. Bu seviyede kalın, zamanında bitirirsiniz.',
      rampTooShort: 'Haftada {now} ile başlayıp her hafta %10 artırarak {due} tarihine kadar hedefe ulaşamazsınız. Daha ileri bir tarih ya da daha kısa bir mesafe deneyin.',
      already: 'Haftada {now} ile zamanında bitirmeye yetecek kadar koşuyorsunuz.',
      done: 'Zaten {goal} koştunuz. Daha büyük bir hedefe ne dersiniz?',
    },
    tracker: { mile: 'Koşulan Mil', kilometer: 'Koşulan Kilometre' },
  },

  water: {
    meta: {
      title: 'Günlük su ihtiyacı hesaplama: Günde ne kadar su? | İlerleme',
      description: 'Kilonuza ve egzersiz sürenize göre günde ne kadar su içmeniz gerektiğini ve bunun kaç bardak ettiğini hesaplayın. Sonra İlerleme uygulamasında takip edin.',
    },
    name: 'Günlük su ihtiyacı hesaplayıcı',
    card: 'Günde ne kadar su içmeniz gerektiği',
    h1: 'Günlük su ihtiyacı hesaplayıcı',
    intro: 'Kilonuzu ve ne kadar egzersiz yaptığınızı girin. Her gün yaklaşık ne kadar su içmeniz gerektiğini ve bunun kaç bardak ettiğini görün.',
    templateCta: 'Günlük su ihtiyacı hesaplayıcıyla günlük hedefinizi bulun',
    trackBody: 'Bu değerlerle bir takip ekleyin. Her sabah sıfırdan başlar; bir hızlı işlem ya da araç takımı her bardağı tek dokunuşla kaydeder.',
    howTitle: 'Hesaplayıcı nasıl çalışır',
    how: [
      'Yaygın bir pratik kuraldan yola çıkar: vücut ağırlığınızın her kilogramı için yaklaşık 33 ml su. Her 30 dakikalık egzersiz için {volume:12|350}, hava sıcaksa ya da çok terliyorsanız {volume:17|500} ekler.',
      'Karşılaştırma için: [ABD Ulusal Akademileri](https://www.nationalacademies.org/news/report-sets-dietary-intake-levels-for-water-salt-and-potassium-to-maintain-health-and-reduce-chronic-disease-risk), toplam su ihtiyacını kadınlar için günde yaklaşık {volume:91|2700}, erkekler için {volume:125|3700} olarak belirtiyor; bunun yaklaşık %80’i içeceklerden, geri kalanı yiyeceklerden geliyor.',
      'Bu, sağlıklı yetişkinler için bir tahmindir, tıbbi tavsiye değildir. Çoğu kişi için susuzluk iyi bir rehberdir. Kalp ya da böbrek rahatsızlığınız varsa, hamileyseniz veya emziriyorsanız size uygun miktarı doktorunuza sorun.',
    ],
    faq: [
      { q: 'Günde ne kadar su içmeliyim?', a: 'Bu, vücut yapınıza, ne kadar hareketli olduğunuza ve havaya bağlıdır. Yaygın bir tahmin, vücut ağırlığının her kilogramı için yaklaşık 33 ml’dir: {weight:160|70} ağırlığındaki biri için yaklaşık {volume:80|2300}, egzersiz yaptığınızda daha fazlası.' },
      { q: 'Kahve ve çay sayılır mı?', a: 'Evet. Su, süt, çay ve kahve ihtiyacınız olan sıvıya dahildir; meyve, sebze ve çorba gibi yiyeceklerdeki su da öyle.' },
      { q: 'Nasıl daha çok su içerim?', a: 'Bir şişeyi göz önünde tutun, her öğünde bir bardak su içmeyi alışkanlık hâline getirin ve her bardağı İlerleme uygulamasına kaydedin. O gün kaç bardak kaldığını görmek, bir sonrakini içmeniz için sizi dürter.' },
    ],
    fields: {
      weight: 'Kilonuz',
      exercise: 'Günlük egzersiz',
      exerciseHint: 'Dakika olarak.',
      hot: 'Yaşadığım yer sıcak ya da çok terliyorum',
      glass: 'Bardak boyutu',
    },
    out: {
      label: 'Günlük su miktarı',
      sentence: 'Günde yaklaşık {total} içmeyi hedefleyin: {glasses}, her biri {size}.',
      base: 'Kilonuz için',
      exercise: 'Egzersiz için',
      hot: 'Sıcak hava için',
      glasses: 'Günlük bardak sayısı',
      note: 'Sağlıklı yetişkinler için bir tahmindir. Yiyecekler de su sağlar; susuzluk da iyi bir rehberdir.',
    },
  },

  weight: {
    meta: {
      title: 'Hedef kilo hesaplama: Ne zaman ulaşırım? | İlerleme',
      description: 'Hedef kilonuza istikrarlı bir tempoyla hangi tarihte ulaşacağınızı bulun. Kilonuzu, hedefinizi ve haftalık temponuzu girin; sonra İlerleme uygulamasında takip edin.',
    },
    name: 'Hedef kilo hesaplayıcı',
    card: 'Hedef kilonuza ulaşacağınız tarih',
    h1: 'Hedef kiloma ne zaman ulaşırım?',
    intro: 'Şu anki kilonuzu, hedefinizi ve haftalık bir tempo girin. Hedefe ulaşacağınız tarihi görün ve ilerlemenizi izlemek için bir takip oluşturun.',
    templateCta: 'Hedef kilo hesaplayıcıyla hedef tarihinizi bulun',
    trackBody: 'Bu değerlerle bir takip ekleyin ve kilonuzu haftada bir kaydedin. İlerleme uygulaması ne kadar yol aldığınızı ve hedef tarihinize yetişip yetişmediğinizi gösterir.',
    howTitle: 'Hesaplayıcı nasıl çalışır',
    how: [
      'Vermek istediğiniz kiloyu haftalık temponuza bölerek hafta sayısını bulur, ardından bu haftaları başlangıç tarihinizden itibaren sayar. Haftada {weight:1|0.5} ile {weight:20|10} vermek 20 hafta, yani yaklaşık dört buçuk ay sürer.',
      'Gerçek ilerleme düz bir çizgi değildir. Kilo günden güne iner çıkar; bu yüzden haftada bir, günün aynı saatinde tartılın ve eğilime bakın.',
      'İngiltere’deki NHS ve ABD’deki CDC gibi sağlık kurumları haftada yaklaşık 0,5 ila 1 kilo vermeyi önerir. Bu hesaplayıcı tıbbi tavsiye değildir; size uygun hedef ve tempo için doktorunuzla konuşun.',
    ],
    faq: [
      { q: '{weight:20|10} vermek ne kadar sürer?', a: 'Haftada {weight:1|0.5} ile yaklaşık 20 hafta, yani dört buçuk ay. Haftada {weight:2|1} ile yaklaşık 10 hafta.' },
      { q: 'Kilo almak için de kullanabilir miyim?', a: 'Evet. Şu anki kilonuzun üzerinde bir hedef girin; hesaplayıcı haftalık temponuzla hedefe ne zaman ulaşacağınızı gösterir.' },
      { q: 'Kilom neden her hafta düşmüyor?', a: 'Su, tuz ve yemekteki günlük değişimler ilerlemenizi bir iki hafta gizleyebilir. Bir aylık eğilime bakın; İlerleme uygulamasındaki grafik hangi yöne gittiğinizi gösterir.' },
    ],
    fields: {
      current: 'Şu anki kilo',
      goal: 'Hedef kilo',
      pace: 'Tempo',
      perWeek: 'Haftada {amount}',
    },
    out: {
      label: 'Hedefinize ulaşacağınız tarih',
      sentence: 'Haftada {pace} ile {goal} hedefinize {date} tarihinde ulaşırsınız.',
      lose: 'Verilecek kilo',
      gain: 'Alınacak kilo',
      note: 'NHS ve CDC haftada yaklaşık 0,5 ila 1 kilo vermeyi önerir. Size uygun hedefi doktorunuzla konuşun.',
      same: 'Zaten hedef kilonuzdasınız.',
    },
  },

  labels: {
    kicker: 'Ücretsiz hesaplayıcı',
    start: 'Başlangıç tarihi',
    due: 'Hedef tarih',
    unit: 'Birim',
    optional: '(isteğe bağlı)',
    resultTitle: 'Planınız',
    trackTitle: 'İlerleme uygulamasında takip edin',
    templateLink: 'Yeni yıl hedefi şablonu: {name}',
    moreTitle: 'Diğer ücretsiz hesaplayıcılar',
    faqTitle: 'Sorular',
    noscript: 'Bu hesaplayıcı JavaScript gerektirir. Planınızı görmek için tarayıcınızda JavaScript’i açın.',
    per: { month: 'Her ay', week: 'Her hafta', day: 'Her gün' },
    timeLeft: 'Kalan süre',
    dateOrder: 'Başlangıç tarihinden sonra bir hedef tarih seçin.',
    number: 'Sıfırdan büyük bir sayı girin.',
    counts: {
      pages: { one: '{n} sayfa', other: '{n} sayfa' },
      books: { one: '{n} kitap', other: '{n} kitap' },
      glasses: { one: '{n} bardak', other: '{n} bardak' },
    },
  },
};

export default content;
