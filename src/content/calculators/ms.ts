// Kalkulator percuma, Malay (Malaysia). "anda", and the same terms as the rest of
// the site: apl Kemajuan (the app's Malay name, bare in titles), penjejak,
// matlamat, nilai sasaran, tarikh akhir, kadar, tindakan cepat. Debt methods keep the names Malaysian finance writing uses (snowball,
// avalanche), glossed once; interest is "faedah". Units and amounts are metric
// and in ringgit through the tokens. Search terms: kalkulator simpanan, sasaran
// simpanan, kalkulator hutang, kaedah snowball, sasaran membaca, pengambilan air
// sehari, berat sasaran.

import type { CalculatorsContent } from '../types';

const content: CalculatorsContent = {
  hub: {
    meta: {
      title: 'Kalkulator Matlamat Percuma: Simpanan, Hutang & Lagi | Kemajuan',
      description: 'Kalkulator percuma untuk matlamat anda: berapa perlu disimpan, bila bebas hutang, halaman sehari, jarak larian mingguan, air sehari dan tarikh berat sasaran.',
    },
    name: 'Kalkulator',
    h1: 'Kalkulator matlamat percuma',
    intro: 'Jadikan matlamat satu pelan. Setiap kalkulator mengira apa yang diperlukan setiap bulan, minggu atau hari, dan menunjukkan cara menjejakinya dalam apl Kemajuan.',
    resolutionsTitle: 'Merancang azam tahun baharu anda?',
    resolutionsBody: 'Setiap kalkulator dipadankan dengan templat azam, lengkap dengan nilai untuk dimasukkan dalam apl Kemajuan dan petua untuk kekal konsisten.',
    resolutionsLink: 'Lihat templat azam',
    ctaTitle: 'Capai matlamat anda dengan apl Kemajuan',
    ctaBody: 'Apl Kemajuan untuk iPhone, iPad dan Mac.',
  },

  fromResolutions: {
    title: 'Kira angka anda sendiri',
    body: 'Kalkulator percuma untuk menabung, melangsaikan hutang, membaca, berlari, minum air dan mencapai berat sasaran.',
  },

  savings: {
    meta: {
      title: 'Kalkulator Simpanan: Berapa Perlu Simpan Sebulan? | Kemajuan',
      description: 'Kira berapa banyak perlu disimpan setiap bulan, minggu dan hari untuk mencapai sasaran simpanan tepat pada masanya, dengan atau tanpa faedah.',
    },
    name: 'Kalkulator sasaran simpanan',
    card: 'Berapa banyak perlu disimpan sebulan untuk mencapai matlamat tepat pada masanya',
    h1: 'Kalkulator sasaran simpanan',
    intro: 'Masukkan jumlah yang ingin anda simpan dan bila anda memerlukannya. Lihat apa yang diperlukan setiap bulan, minggu dan hari, dan sediakan penjejak untuk sampai ke sana.',
    templateCta: 'Kira pelan simpanan anda sendiri dengan kalkulator',
    trackBody: 'Tambah penjejak dengan nilai ini. Apl Kemajuan menunjukkan berapa banyak yang perlu diketepikan setiap hari, mengemas kininya setiap kali anda merekod simpanan, dan memberitahu sama ada anda di landasan yang betul.',
    howTitle: 'Cara kalkulator berfungsi',
    how: [
      'Kalkulator mengambil baki yang perlu disimpan, iaitu sasaran anda tolak jumlah yang sudah disimpan, dan membahagikannya mengikut masa yang tinggal sehingga tarikh sasaran. Menyimpan {money:5000} dari {date:01-01} hingga {date:12-31} bermakna kira-kira {money:417} sebulan, {money:96} seminggu atau {money:14} sehari.',
      'Jika anda memasukkan kadar faedah, kalkulator menganggap faedah dibayar setiap bulan dan kekal dalam akaun, jadi anda perlu memasukkan sedikit kurang. Jumlah dibundarkan ke atas supaya anda selesai tepat pada masanya.',
    ],
    faq: [
      { q: 'Berapa banyak yang patut saya simpan setiap bulan?', a: 'Tolak jumlah yang sudah anda simpan daripada sasaran anda, kemudian bahagikan dengan bilangan bulan yang tinggal. Kalkulator ini membuatnya untuk anda, dan turut menunjukkan jumlah mingguan dan harian, yang mungkin terasa lebih mudah diurus.' },
      { q: 'Bagaimanakah cara menyimpan {money:5000} dalam setahun?', a: 'Ketepikan kira-kira {money:417} sebulan, {money:96} seminggu atau {money:14} sehari. Pemindahan automatik pada hari gaji menjadikan menabung sebagai kebiasaan, dan penjejak dalam apl Kemajuan menunjukkan sama ada anda mendahului atau ketinggalan jadual.' },
      { q: 'Bagaimana jika saya bermula lewat atau terlepas sebulan?', a: 'Ubah tarikh mula, dan kalkulator mengira jumlah baharu berdasarkan masa yang tinggal. Dalam apl Kemajuan, kadar harian dikemas kini setiap kali anda merekod, jadi anda sentiasa tahu apa yang diperlukan untuk mengejar.' },
    ],
    fields: {
      goal: 'Sasaran simpanan',
      saved: 'Sudah disimpan',
      rate: 'Kadar faedah',
      rateHint: 'Kadar setahun (p.a.) bagi akaun simpanan anda.',
    },
    out: {
      label: 'Simpan setiap bulan',
      sentence: 'Simpan {month} sebulan, bermula {start}, untuk mencapai {goal} menjelang {due}.',
      interest: 'Faedah diperoleh',
      done: 'Anda sudah menyimpan {goal}. Masa untuk matlamat yang lebih besar?',
    },
  },

  debt: {
    meta: {
      title: 'Kalkulator Hutang: Kaedah Snowball vs Avalanche | Kemajuan',
      description: 'Bandingkan kaedah snowball dan avalanche: lihat bila anda akan bebas hutang, berapa banyak faedah yang dibayar dan hutang mana yang perlu dilangsaikan dahulu.',
    },
    name: 'Kalkulator pelangsaian hutang',
    card: 'Snowball atau avalanche: bila anda akan bebas hutang',
    h1: 'Kalkulator pelangsaian hutang: snowball vs avalanche',
    intro: 'Senaraikan hutang anda dan jumlah yang mampu anda bayar setiap bulan. Lihat bila anda akan bebas hutang dengan setiap kaedah, berapa banyak faedah yang akan dibayar dan hutang mana yang perlu diselesaikan dahulu.',
    templateCta: 'Bandingkan snowball dan avalanche dengan kalkulator pelangsaian hutang',
    trackBody: 'Tambah penjejak dengan nilai ini dan rekod setiap bayaran sebaik sahaja anda membuatnya. Apl Kemajuan menunjukkan sejauh mana kemajuan anda dan sama ada anda di landasan yang betul untuk tarikh bebas hutang anda. Lebih suka menjejaki setiap hutang secara berasingan? Tambah satu penjejak untuk setiap hutang dan kumpulkannya dalam satu kategori.',
    howTitle: 'Snowball atau avalanche?',
    how: [
      'Kedua-dua kaedah membayar jumlah minimum bagi setiap hutang dan menyalurkan baki bajet bulanan anda kepada satu hutang pada satu masa. Apabila hutang itu selesai, bayarannya dialihkan kepada hutang seterusnya, jadi anda membayar jumlah yang sama setiap bulan sehingga bebas hutang.',
      'Kaedah snowball (bola salji) melangsaikan baki terkecil dahulu. Hutang pertama anda selesai lebih cepat, dan kemenangan awal itu membantu ramai orang terus bersemangat. Kaedah avalanche (runtuhan salji) melangsaikan kadar faedah tertinggi dahulu, jadi anda membayar kurang faedah secara keseluruhan.',
      'Kalkulator menambah faedah setiap hutang setiap bulan dan menganggap anda tidak meminjam lagi. Angka tepat daripada bank atau pemberi pinjaman anda mungkin sedikit berbeza.',
    ],
    faq: [
      { q: 'Apakah kaedah debt snowball?', a: 'Anda membayar jumlah minimum bagi setiap hutang dan menyalurkan wang lebihan kepada baki terkecil. Setelah ia selesai, bayarannya dialihkan kepada baki terkecil seterusnya, jadi bayaran anda semakin membesar seperti bola salji.' },
      { q: 'Apakah kaedah debt avalanche?', a: 'Anda membayar jumlah minimum bagi setiap hutang dan menyalurkan wang lebihan kepada hutang dengan kadar faedah tertinggi. Kos faedahnya paling rendah, kerana hutang yang paling mahal diselesaikan dahulu.' },
      { q: 'Kaedah mana yang lebih baik?', a: 'Kos faedah kaedah avalanche sama atau lebih rendah. Kaedah snowball memberi kemenangan yang lebih cepat. Kaedah terbaik ialah kaedah yang dapat anda teruskan, jadi jika perbezaan faedahnya kecil, kemenangan awal mungkin berbaloi.' },
    ],
    fields: {
      debts: 'Hutang anda',
      name: 'Nama',
      balance: 'Baki',
      rate: 'Kadar faedah',
      minimum: 'Bayaran minimum',
      samples: ['Kad kredit', 'Pinjaman kereta', 'Pinjaman peribadi'],
      newName: 'Hutang {n}',
      add: 'Tambah hutang',
      remove: 'Buang {name}',
      extra: 'Bayaran tambahan setiap bulan',
      extraHint: 'Selain bayaran minimum anda.',
    },
    out: {
      budget: 'Anda membayar {amount} sebulan secara keseluruhan.',
      snowball: 'Snowball',
      snowballHint: 'Baki terkecil dahulu',
      avalanche: 'Avalanche',
      avalancheHint: 'Kadar faedah tertinggi dahulu',
      debtFree: 'Bebas hutang',
      time: 'Tempoh',
      interest: 'Jumlah faedah',
      first: 'Hutang pertama selesai',
      order: 'Susunan',
      saves: 'Kaedah avalanche menjimatkan {amount} faedah untuk anda.',
      sooner: 'Kaedah snowball melangsaikan hutang pertama anda {time} lebih awal.',
      same: 'Kedua-dua kaedah melangsaikan hutang ini mengikut susunan yang sama, jadi hasilnya sama.',
      never: 'Bayaran ini tidak menampung faedah, jadi baki terus meningkat. Naikkan bayaran tambahan atau bayaran minimum.',
      tooLong: 'Dengan bayaran ini, ia akan mengambil masa lebih 50 tahun. Cuba bayaran tambahan yang lebih besar.',
      incomplete: 'Masukkan baki, kadar faedah dan bayaran minimum untuk setiap hutang.',
    },
  },

  reading: {
    meta: {
      title: 'Kalkulator Sasaran Membaca: Berapa Halaman Sehari? | Kemajuan',
      description: 'Ketahui berapa halaman sehari yang perlu dibaca untuk mencapai sasaran membaca anda, sama ada 12, 24 atau 52 buah buku tahun ini, dan berapa lama masanya.',
    },
    name: 'Kalkulator sasaran membaca',
    card: 'Halaman sehari untuk mencapai sasaran buku anda',
    h1: 'Kalkulator sasaran membaca',
    intro: 'Masukkan bilangan buku yang ingin anda baca dan tarikhnya. Lihat berapa halaman sehari yang diperlukan, berapa lama masanya, dan berapa kerap anda akan menghabiskan sebuah buku.',
    templateCta: 'Kira halaman harian anda dengan kalkulator sasaran membaca',
    trackBody: 'Tambah penjejak dengan nilai ini dan ketik tindakan cepat setiap kali anda habis membaca sebuah buku. Apl Kemajuan menunjukkan sama ada anda mendahului sasaran membaca atau perlu mempercepat langkah.',
    howTitle: 'Cara kalkulator berfungsi',
    how: [
      'Kalkulator mendarabkan baki buku dengan purata ketebalannya, kemudian membahagikan jumlah halaman dengan bilangan hari sehingga tarikh sasaran. Membaca 24 buah buku setebal 300 halaman dalam setahun bermakna {n:7200} halaman, atau kira-kira 20 halaman sehari.',
      'Masa membaca dikira daripada kelajuan membaca anda. Kelajuan 40 halaman sejam adalah santai untuk novel biasa; ukur masa anda membaca selama sepuluh minit untuk mengetahui kelajuan anda sendiri.',
    ],
    faq: [
      { q: 'Berapa halaman sehari untuk membaca 52 buah buku setahun?', a: 'Kira-kira 43 halaman sehari, jika purata buku anda setebal 300 halaman. Pada kelajuan 40 halaman sejam, itu sedikit lebih daripada sejam sehari.' },
      { q: 'Berapa banyak buku yang boleh saya baca dalam setahun?', a: 'Membaca 20 halaman sehari bersamaan kira-kira 24 buah buku setebal 300 halaman setahun. Sepuluh halaman sehari bersamaan kira-kira 12 buah buku.' },
      { q: 'Adakah buku audio dikira?', a: 'Ini matlamat anda, jadi anda yang tentukan. Ramai pembaca mengiranya. Rekodkannya dalam penjejak yang sama, atau tambah penjejak kedua khusus untuk mendengar.' },
    ],
    fields: {
      books: 'Buku untuk dibaca',
      pages: 'Halaman setiap buku',
      read: 'Buku yang sudah dibaca',
      speed: 'Kelajuan membaca',
      speedHint: 'Halaman sejam.',
    },
    out: {
      label: 'Baca setiap hari',
      sentence: 'Baca {pages} sehari untuk menghabiskan {books} menjelang {due}.',
      minutes: 'Masa membaca sehari',
      month: 'Buku sebulan',
      everyBook: 'Sebuah buku setiap',
      done: 'Anda sudah membaca {books}. Masa untuk matlamat yang lebih besar?',
    },
  },

  running: {
    meta: {
      title: 'Kalkulator Sasaran Larian: Rancang Jarak Tahunan | Kemajuan',
      description: 'Jadikan sasaran larian tahunan, seperti {distance:1000}, jarak mingguan dan jarak setiap larian, dengan pelan untuk meningkatkannya secara selamat.',
    },
    name: 'Kalkulator sasaran larian',
    card: 'Jarak mingguan untuk sasaran larian tahunan',
    h1: 'Kalkulator sasaran larian',
    intro: 'Masukkan sasaran jarak anda dan kekerapan anda berlari. Lihat sejauh mana perlu berlari setiap minggu dan setiap larian, dan cara meningkatkannya secara beransur-ansur.',
    templateCta: 'Rancang jarak mingguan anda dengan kalkulator sasaran larian',
    trackBody: 'Tambah penjejak dengan nilai ini dan rekod setiap larian dengan tindakan cepat. Apl Kemajuan menunjukkan kadar anda dan sama ada anda di landasan yang betul untuk selesai tepat pada masanya.',
    howTitle: 'Cara kalkulator berfungsi',
    how: [
      'Kalkulator membahagikan baki jarak dengan bilangan minggu sehingga tarikh sasaran, kemudian dengan bilangan larian anda setiap minggu. Berlari {distance:1000} setahun bermakna kira-kira {distance:19.2} seminggu, atau {distance:6.4} setiap larian jika anda berlari tiga kali seminggu.',
      'Larian anda sekarang lebih pendek? Masukkan jarak mingguan semasa untuk mendapatkan pelan peningkatan. Ramai jurulatih mencadangkan penambahan tidak lebih daripada kira-kira 10% seminggu, jadi pelan ini meningkat pada kadar itu, kemudian mengekalkan jarak mingguan yang tetap membawa anda selesai tepat pada masanya.',
    ],
    faq: [
      { q: 'Berapa jarak seminggu untuk {distance:1000} setahun?', a: 'Kira-kira {distance:19.2} seminggu, atau {distance:2.7} sehari. Tiga larian seminggu sejauh kira-kira {distance:6.4} setiap satu sudah mencukupi.' },
      { q: 'Berapa cepat saya patut menambah jarak mingguan?', a: 'Panduan biasa ialah tidak lebih daripada kira-kira 10% seminggu, dengan minggu yang lebih ringan setiap beberapa minggu. Tingkatkan secara perlahan, dan dengar isyarat badan anda.' },
      { q: 'Adakah berjalan kaki dikira untuk sasaran larian?', a: 'Ini matlamat anda, jadi anda yang tentukan. Berjalan kaki, mendaki dan berlari di atas treadmill semuanya boleh dikira. Tentukan dari awal apa yang anda masukkan, dan rekodkannya dalam penjejak yang sama.' },
    ],
    fields: {
      goal: 'Sasaran jarak',
      done: 'Jarak sudah ditempuh',
      runs: 'Larian seminggu',
      now: 'Jarak larian seminggu anda sekarang',
      nowHint: 'Untuk pelan yang meningkat secara beransur-ansur hingga ke sasaran anda.',
    },
    out: {
      label: 'Lari setiap minggu',
      sentence: 'Lari {week} seminggu untuk menempuh {goal} menjelang {due}.',
      perRun: 'Setiap larian',
      ramp: 'Sekarang berlari {now} seminggu? Tambah kira-kira 10% setiap minggu, dan anda akan mencapai {target} seminggu menjelang {date}. Kekalkan pada tahap itu, dan anda akan selesai tepat pada masanya.',
      rampTooShort: 'Menambah 10% seminggu daripada {now} tidak akan membawa anda ke sasaran menjelang {due}. Cuba tarikh yang lebih lewat atau jarak yang lebih pendek.',
      already: 'Dengan {now} seminggu, larian anda sudah mencukupi untuk selesai tepat pada masanya.',
      done: 'Anda sudah berlari sejauh {goal}. Masa untuk matlamat yang lebih besar?',
    },
    tracker: { mile: 'Jarak Larian', kilometer: 'Jarak Larian' },
  },

  water: {
    meta: {
      title: 'Kalkulator Pengambilan Air: Berapa Liter Sehari? | Kemajuan',
      description: 'Anggarkan berapa banyak air yang perlu diminum sehari berdasarkan berat badan dan senaman, serta berapa gelas jumlahnya. Kemudian jejakinya dalam apl Kemajuan.',
    },
    name: 'Kalkulator pengambilan air',
    card: 'Berapa banyak air perlu diminum sehari',
    h1: 'Kalkulator pengambilan air',
    intro: 'Masukkan berat badan anda dan tempoh anda bersenam. Lihat anggaran jumlah air yang perlu diminum setiap hari, dan berapa gelas jumlahnya.',
    templateCta: 'Cari sasaran harian anda dengan kalkulator pengambilan air',
    trackBody: 'Tambah penjejak dengan nilai ini. Penjejak bermula semula setiap pagi, dan tindakan cepat atau widget merekod setiap gelas dengan sekali ketik.',
    howTitle: 'Cara kalkulator berfungsi',
    how: [
      'Kalkulator bermula dengan panduan umum: kira-kira 33 mL air bagi setiap kilogram berat badan. Ia menambah {volume:12|350} bagi setiap 30 minit senaman, dan {volume:17|500} jika cuaca panas atau anda banyak berpeluh.',
      'Sebagai perbandingan, [National Academies Amerika Syarikat](https://www.nationalacademies.org/news/report-sets-dietary-intake-levels-for-water-salt-and-potassium-to-maintain-health-and-reduce-chronic-disease-risk) menganggarkan jumlah keperluan air kira-kira {volume:91|2700} sehari untuk wanita dan {volume:125|3700} untuk lelaki, kira-kira 80% daripadanya daripada minuman dan selebihnya daripada makanan.',
      'Ini anggaran untuk orang dewasa yang sihat, bukan nasihat perubatan. Bagi kebanyakan orang, rasa dahaga ialah panduan yang baik. Jika anda menghidap penyakit jantung atau buah pinggang, atau sedang hamil atau menyusukan anak, tanya doktor anda berapa banyak yang sesuai untuk anda.',
    ],
    faq: [
      { q: 'Berapa banyak air yang patut saya minum sehari?', a: 'Bergantung pada saiz badan, tahap aktiviti dan cuaca. Anggaran biasa ialah kira-kira 33 mL bagi setiap kilogram berat badan: kira-kira {volume:80|2300} untuk seseorang seberat {weight:160|70}, dan lebih lagi apabila bersenam.' },
      { q: 'Adakah kopi dan teh dikira?', a: 'Ya. Air kosong, susu, teh dan kopi semuanya dikira sebagai cecair yang anda perlukan, begitu juga air dalam makanan seperti buah-buahan, sayur-sayuran dan sup.' },
      { q: 'Bagaimanakah cara minum lebih banyak air?', a: 'Letakkan botol di depan mata, minum segelas setiap kali makan dan rekod setiap gelas dalam apl Kemajuan. Melihat berapa gelas lagi yang tinggal hari ini mendorong anda untuk minum gelas seterusnya.' },
    ],
    fields: {
      weight: 'Berat badan anda',
      exercise: 'Senaman sehari',
      exerciseHint: 'Dalam minit.',
      hot: 'Tempat saya tinggal panas, atau saya banyak berpeluh',
      glass: 'Saiz gelas',
    },
    out: {
      label: 'Minum setiap hari',
      sentence: 'Sasarkan kira-kira {total} sehari: {glasses} bersaiz {size}.',
      base: 'Untuk berat badan anda',
      exercise: 'Untuk senaman',
      hot: 'Untuk cuaca panas',
      glasses: 'Gelas sehari',
      note: 'Anggaran untuk orang dewasa yang sihat. Makanan juga membekalkan air, dan rasa dahaga ialah panduan yang baik.',
    },
  },

  weight: {
    meta: {
      title: 'Kalkulator Berat Sasaran: Bila Akan Tercapai? | Kemajuan',
      description: 'Ketahui bila anda akan mencapai berat sasaran pada kadar yang stabil. Masukkan berat semasa, sasaran dan kadar mingguan, kemudian jejaki kemajuan dalam apl Kemajuan.',
    },
    name: 'Kalkulator berat sasaran',
    card: 'Tarikh anda akan mencapai berat sasaran',
    h1: 'Bilakah saya akan mencapai berat sasaran?',
    intro: 'Masukkan berat semasa, sasaran dan kadar mingguan anda. Lihat tarikh anda akan sampai ke sana, dan sediakan penjejak untuk memantau kemajuan anda.',
    templateCta: 'Cari tarikh sasaran anda dengan kalkulator berat sasaran',
    trackBody: 'Tambah penjejak dengan nilai ini dan rekod berat anda seminggu sekali. Apl Kemajuan menunjukkan sejauh mana kemajuan anda dan sama ada anda di landasan yang betul untuk tarikh sasaran.',
    howTitle: 'Cara kalkulator berfungsi',
    how: [
      'Kalkulator membahagikan berat yang ingin diturunkan dengan kadar mingguan anda untuk mendapatkan bilangan minggu, kemudian mengiranya dari tarikh mula. Menurunkan {weight:20|10} pada kadar {weight:1|0.5} seminggu mengambil masa 20 minggu, kira-kira empat bulan setengah.',
      'Kemajuan sebenar bukan garis lurus. Berat badan naik turun dari hari ke hari, jadi timbang seminggu sekali, pada waktu yang sama, dan perhatikan trendnya.',
      'Perkhidmatan kesihatan seperti NHS (UK) dan CDC (Amerika Syarikat) mencadangkan penurunan kira-kira 0.5 hingga 1 kg seminggu. Kalkulator ini bukan nasihat perubatan; bincang dengan doktor anda tentang matlamat dan kadar yang sesuai untuk anda.',
    ],
    faq: [
      { q: 'Berapa lama masa untuk menurunkan {weight:20|10}?', a: 'Pada kadar {weight:1|0.5} seminggu, kira-kira 20 minggu, atau empat bulan setengah. Pada kadar {weight:2|1} seminggu, kira-kira 10 minggu.' },
      { q: 'Bolehkah saya menggunakannya untuk menambah berat badan?', a: 'Boleh. Masukkan sasaran yang melebihi berat semasa anda, dan kalkulator menunjukkan bila anda akan mencapainya pada kadar mingguan anda.' },
      { q: 'Mengapakah berat saya tidak turun setiap minggu?', a: 'Perubahan harian dalam air, garam dan makanan boleh menyembunyikan kemajuan anda selama seminggu dua. Lihat trend sepanjang sebulan; carta dalam apl Kemajuan menunjukkan hala tuju anda.' },
    ],
    fields: {
      current: 'Berat semasa',
      goal: 'Berat sasaran',
      pace: 'Kadar',
      perWeek: '{amount} seminggu',
    },
    out: {
      label: 'Anda akan mencapai sasaran pada',
      sentence: 'Pada kadar {pace} seminggu, anda akan mencapai {goal} pada {date}.',
      lose: 'Perlu diturunkan',
      gain: 'Perlu ditambah',
      note: 'NHS dan CDC mencadangkan kira-kira 0.5 hingga 1 kg seminggu. Bincang dengan doktor anda tentang matlamat yang sesuai untuk anda.',
      same: 'Anda sudah mencapai berat sasaran.',
    },
  },

  labels: {
    kicker: 'Kalkulator percuma',
    start: 'Tarikh mula',
    due: 'Tarikh sasaran',
    unit: 'Unit ukuran',
    optional: '(pilihan)',
    resultTitle: 'Pelan anda',
    trackTitle: 'Jejaki dalam apl Kemajuan',
    templateLink: 'Templat azam: {name}',
    moreTitle: 'Lagi kalkulator percuma',
    faqTitle: 'Soalan',
    noscript: 'Kalkulator ini memerlukan JavaScript. Aktifkan JavaScript dalam pelayar anda untuk melihat pelan anda.',
    per: { month: 'Setiap bulan', week: 'Setiap minggu', day: 'Setiap hari' },
    timeLeft: 'Masa berbaki',
    dateOrder: 'Pilih tarikh sasaran selepas tarikh mula.',
    number: 'Masukkan nombor melebihi sifar.',
    counts: {
      pages: { other: '{n} halaman' },
      books: { other: '{n} buku' },
      glasses: { other: '{n} gelas' },
    },
  },
};

export default content;
