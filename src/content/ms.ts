// Malay (Malaysia) copy, written as Bahasa Melayu is used in Malaysia, not
// Indonesian. "anda", as Apple writes in Malay. The app runs in English on Malay
// devices, so its name stays Progress and in-app labels are quoted as the app
// shows them (“Settings”, “Export Trackers”); iOS labels use Apple's Malay
// (Seting, Skrin Utama, Skrin Kunci, Tambah Widget, Perkongsian Keluarga).
// Terms: penjejak (tracker), matlamat (goal), nilai sasaran (target value),
// tarikh akhir (due date), kadar (pace), ramalan (forecast), tindakan pantas
// (quick actions). Search terms: penjejak tabiat, sasaran simpanan, dana
// kecemasan, langsaikan hutang, sasaran membaca.

import type { SiteContent } from './types';
import resolutions from './resolutions/ms';
import calculators from './calculators/ms';

const content: SiteContent = {
  home: {
    meta: {
      title: 'Progress: Penjejak Tabiat & Matlamat untuk iPhone, iPad & Mac',
      description: 'Jejaki simpanan, hutang, buku, senaman dan tabiat. Tetapkan tarikh akhir untuk matlamat anda, dan Progress menunjukkan apa yang perlu dibuat setiap hari.',
    },
    heroBefore: 'Penjejak matlamat yang menunjukkan ',
    heroAccent: 'tarikh anda akan mencapainya',
    heroAfter: '',
    intro: 'Capai matlamat yang anda tetapkan tahun ini. Progress menjejaki apa sahaja yang boleh dikira, daripada simpanan dan buku hingga kilometer larian dan senaman, dan menunjukkan sejauh mana kemajuan anda dengan sekali imbas.',
    heroChips: { savings: 'Simpanan', debt: 'Langsaikan hutang', reading: 'Membaca', running: 'Berlari', water: 'Minum air', weight: 'Berat badan', habits: 'Tabiat' },
    forecastKicker: 'Ramalan dan tarikh akhir',
    forecastTitle: 'Tahu setiap hari sama ada anda di landasan yang betul',
    forecastBody: 'Tetapkan tarikh akhir untuk matlamat anda, dan Progress mengira berapa banyak yang perlu dibuat setiap hari. Rekod kemajuan sepanjang jalan, dan lihat sama ada anda mendahului atau ketinggalan jadual serta bila anda akan selesai.',
    forecastPoints: [
      { title: 'Ramalan matlamat', body: 'Lihat kadar anda, sama ada anda mendahului atau ketinggalan jadual, dan bila anda akan mencapai sasaran.' },
      { title: 'Tarikh akhir dan kadar harian', body: 'Ketahui dengan tepat berapa banyak yang perlu dibuat hari ini untuk selesai tepat pada masanya.' },
    ],
    trackTitle: 'Jejaki apa sahaja yang boleh dikira',
    trackIntro: 'Wang, masa, jarak, berat badan, buku, halaman, gelas air, langkah atau unit yang anda namakan sendiri. Jika boleh dikira, Progress boleh menjejakinya.',
    trackItems: [
      { title: 'Simpanan', body: 'Kumpul dana kecemasan atau menabung untuk bercuti' },
      { title: 'Langsaikan hutang', body: 'Langsaikan kad kredit menjelang tarikh pilihan anda' },
      { title: 'Membaca', body: 'Baca 24 buah buku tahun ini, atau 20 halaman sehari' },
      { title: 'Larian dan senaman', body: 'Lari 800 kilometer, atau bersenam tiga kali seminggu' },
      { title: 'Minum air', body: 'Minum 8 gelas sehari, bermula semula setiap pagi' },
      { title: 'Berat badan', body: 'Turunkan 7 kg pada kadar yang stabil' },
      { title: 'Tabiat dan latihan', body: 'Berlatih gitar atau bahasa asing beberapa jam seminggu' },
      { title: 'Apa-apa sahaja', body: 'Kira kekerapan, jualan, pelanggan atau jam mengulang kaji' },
    ],
    widgetsKicker: 'Widget dan tindakan pantas',
    widgetsTitle: 'Rekod kemajuan dengan sekali ketik',
    widgetsBody: 'Letakkan penjejak anda pada Skrin Utama atau Skrin Kunci dan kemas kininya terus daripada widget. Dalam aplikasi, tindakan pantas menambah, menolak atau melengkapkan matlamat dengan sekali ketik.',
    widgetsPoints: [
      'Widget untuk Skrin Utama, Skrin Kunci dan desktop Mac',
      'Dua tindakan pantas pada setiap penjejak, seperti +1 buku atau +RM 50',
      'Siri dan Pintasan mengemas kini penjejak tanpa membuka aplikasi',
    ],
    moreTitle: 'Semua yang anda perlukan',
    more: [
      { title: 'Matlamat berulang', body: 'Sasaran harian, mingguan, bulanan, suku tahunan atau tahunan yang bermula semula dengan sendirinya.' },
      { title: 'Trend dan sejarah', body: 'Carta setiap entri mengikut hari, minggu, bulan, tahun atau sepanjang masa.' },
      { title: 'Unit yang sesuai', body: 'Mata wang, masa, berat, jarak, buku, halaman, gelas, langkah atau unit anda sendiri.' },
      { title: 'Peringatan', body: 'Dorongan kecil untuk merekod kemajuan pada hari yang sesuai dengan anda.' },
      { title: 'Gaya anda sendiri', body: 'Kategori, warna, tema dan ikon aplikasi.' },
      { title: 'iPhone, iPad dan Mac', body: 'Penjejak anda kekal selaras pada semua peranti anda melalui iCloud.' },
    ],
    faqTitle: 'Soalan',
    faq: [
      { q: 'Apakah yang boleh saya jejaki dengan Progress?', a: 'Apa sahaja yang boleh dikira: wang yang disimpan atau hutang yang dilangsaikan, buku atau halaman yang dibaca, kilometer larian, sesi senaman, gelas air, berat badan, jam latihan atau unit yang anda namakan sendiri. Setiap penjejak mempunyai nilai semasa dan nilai sasaran, dan boleh diberi tarikh akhir atau ditetapkan semula setiap hari, minggu, bulan, suku tahun atau tahun.' },
      { q: 'Bagaimanakah ramalan matlamat berfungsi?', a: 'Progress mengira kadar terkini anda daripada entri yang anda rekodkan. Daripada itu, Progress menunjukkan sama ada anda mendahului atau ketinggalan jadual, dan bila anda akan mencapai sasaran jika anda terus begini. Tetapkan tarikh akhir untuk matlamat itu, dan Progress turut menunjukkan berapa banyak yang perlu dibuat setiap hari untuk selesai tepat pada masanya.' },
      { q: 'Adakah Progress berfungsi pada iPad dan Mac?', a: 'Ya. Progress berjalan pada iPhone dan iPad dengan iOS 17 atau lebih baharu dan pada Mac dengan macOS 14 Sonoma atau lebih baharu, dan penjejak anda diselaraskan antara peranti tersebut melalui iCloud.' },
      { q: 'Progress tersedia dalam bahasa apa?', a: 'Inggeris, Jerman, Perancis, Sepanyol (Sepanyol dan Mexico), Portugis (Brazil), Rusia, Jepun, Korea, serta Cina Ringkas dan Tradisional. Bahasa Melayu belum disokong, jadi pada peranti yang ditetapkan kepada Bahasa Melayu, Progress dipaparkan dalam bahasa Inggeris.' },
    ],
    ctaTitle: 'Mula menjejaki matlamat anda',
    ctaBody: 'Progress untuk iPhone, iPad dan Mac.',
  },

  features: {
    meta: {
      title: 'Ciri: Ramalan Matlamat, Widget & Banyak Lagi | Progress',
      description: 'Ramalan matlamat, tarikh akhir dengan kadar harian, carta trend, widget, tindakan pantas, peringatan dan penyelarasan iCloud. Inilah semua ciri Progress.',
    },
    h1: 'Semua yang boleh dilakukan Progress',
    intro: 'Progress menjejaki apa sahaja yang boleh dikira dan menunjukkan sejauh mana kemajuan anda. Berikut setiap cirinya, daripada ramalan matlamat hingga widget.',
    sections: [
      {
        title: 'Ramalan matlamat',
        body: 'Progress mengira kadar anda daripada entri yang anda rekodkan, kemudian menunjukkan sama ada anda mendahului atau ketinggalan jadual dan bila anda akan mencapai sasaran.',
        points: ['Kadar terkini anda, sehari atau seminggu', 'Berapa hari anda mendahului atau ketinggalan', 'Tarikh selesai yang dikemas kini setiap kali anda merekod'],
        screen: 'forecast',
      },
      {
        title: 'Tarikh akhir dan kadar harian',
        body: 'Tetapkan tarikh akhir untuk matlamat anda, dan Progress menunjukkan dengan tepat berapa banyak yang perlu dibuat setiap hari untuk selesai tepat pada masanya.',
        points: ['Tarikh mula dan tarikh akhir untuk sebarang matlamat', 'Kadar harian terus pada senarai penjejak anda', 'Anjakkan tarikh, dan kadarnya turut dikemas kini'],
        screen: 'due-date',
      },
      {
        title: 'Trend dan sejarah',
        body: 'Halaman penjejak menghimpunkan kemajuan, trend dan setiap entri anda di satu tempat.',
        points: ['Carta mengikut hari, minggu, bulan, tahun atau sepanjang masa', 'Setiap entri bersama catatannya, sedia untuk diedit', 'Penetapan semula ditandakan pada carta'],
        screen: 'debt',
      },
      {
        title: 'Tindakan pantas',
        body: 'Setiap penjejak mempunyai dua tindakan pantas yang menambah, menolak atau melengkapkan matlamat dengan sekali ketik, jadi merekod hanya mengambil masa beberapa saat.',
        points: ['Tambah atau tolak jumlah tetap, atau taip jumlah sendiri', 'Lengkapkan matlamat dengan sekali ketik', 'Sentuh dan tahan penjejak pada iPhone dan iPad, atau klik kanan padanya pada Mac'],
        screen: 'quick-actions',
      },
      {
        title: 'Widget',
        body: 'Lihat penjejak anda pada Skrin Utama, Skrin Kunci dan desktop Mac, dan rekod kemajuan terus daripada widget.',
        points: ['Bar kemajuan atau carta, untuk satu atau beberapa penjejak', 'Tindakan pantas terus dalam widget', 'Widget Skrin Kunci yang menunjukkan kemajuan dengan sekali imbas'],
        screen: 'widgets',
      },
      {
        title: 'Matlamat berulang',
        body: 'Untuk sasaran yang berulang, penjejak boleh bermula semula dengan sendirinya dan menyimpan setiap tempoh lalu dalam sejarahnya.',
        points: ['Ditetapkan semula setiap hari, minggu, bulan, suku tahun atau tahun', 'Pilih hari permulaan minggu atau bulan anda', 'Tempoh lalu kekal dalam sejarah anda'],
        screen: 'habits',
      },
    ],
    moreTitle: 'Dan banyak lagi',
    more: [
      { title: 'Unit yang sesuai', body: 'Mata wang, masa, berat, jarak, buku, halaman, gelas, langkah atau unit yang anda namakan sendiri.' },
      { title: 'Peringatan', body: 'Dorongan kecil untuk merekod kemajuan setiap hari, setiap minggu atau pada hari yang sesuai dengan anda.' },
      { title: 'Siri dan Pintasan', body: 'Tambah, kurangkan atau tetapkan nilai penjejak, atau semak kemajuannya, tanpa membuka aplikasi.' },
      { title: 'Kategori dan arkib', body: 'Kumpulkan penjejak dalam kategori, dan arkibkan yang sudah selesai.' },
      { title: 'Gaya anda sendiri', body: 'Pilih warna untuk setiap penjejak, tema cerah atau gelap dan ikon aplikasi.' },
      { title: 'iPhone, iPad dan Mac', body: 'Penjejak anda kekal selaras pada semua peranti anda melalui iCloud.' },
      { title: 'Kongsi kemajuan anda', body: 'Kongsi kad kemajuan mana-mana penjejak, berserta carta jika anda mahu.' },
      { title: 'Import dan eksport', body: 'Simpan penjejak anda ke dalam fail dan bawa kembali pada mana-mana peranti.' },
    ],
  },

  support: {
    meta: {
      title: 'Pusat Bantuan Progress: Matlamat, Widget & Penyelarasan',
      description: 'Jawapan kepada soalan lazim tentang Progress: menambah penjejak, tarikh akhir dan ramalan, widget, penyelarasan iCloud, pembelian dan cara menghubungi kami.',
    },
    h1: 'Pusat Bantuan',
    intro: 'Jawapan kepada soalan yang paling kerap ditanya tentang Progress. Jika soalan anda tiada di sini, tulis kepada kami dan kami akan membalas dalam beberapa hari.',
    jumpTo: 'Lompat ke',
    sections: [
      {
        id: 'getting-started',
        title: 'Bermula',
        faq: [
          { q: 'Bagaimanakah cara menambah penjejak?', a: 'Ketik + pada tab Progress. Beri penjejak nama, unit, nilai semasa dan nilai sasaran. Anda juga boleh menambah tarikh akhir, jadual penetapan semula, tindakan pantas, kategori dan warna.' },
          { q: 'Bagaimanakah cara merekod kemajuan?', a: 'Ketik penjejak untuk membukanya dan tambah entri yang menambah, mengurangkan atau menetapkan nilainya. Untuk merekod dengan lebih pantas, sentuh dan tahan penjejak (atau klik kanan padanya pada Mac) untuk menggunakan tindakan pantasnya, atau gunakan widget.' },
          { q: 'Bolehkah matlamat dikira secara menurun?', a: 'Boleh. Tetapkan nilai sasaran lebih rendah daripada nilai awal, seperti untuk berat badan yang hendak diturunkan atau baki hutang yang perlu dibayar, dan Progress akan menjejaki penurunannya.' },
          { q: 'Bagaimanakah cara menyusun penjejak dalam kategori?', a: 'Edit penjejak dan pilih kategori, atau cipta kategori dalam “Settings”. Untuk mengemaskan senarai anda, arkibkan penjejak yang sudah selesai; penjejak itu kekal dalam arkib bersama sejarahnya.' },
          { q: 'Progress berjalan pada peranti apa?', a: 'iPhone dan iPad dengan iOS 17 atau lebih baharu, dan Mac dengan macOS 14 Sonoma atau lebih baharu.' },
        ],
      },
      {
        id: 'goals',
        title: 'Matlamat, tarikh akhir dan ramalan',
        faq: [
          { q: 'Bagaimanakah cara menetapkan tarikh akhir?', a: 'Edit penjejak, kemudian dalam “Timeframe”, tetapkan tarikh mula dan tarikh akhir. Progress kemudian menunjukkan berapa banyak yang perlu dibuat setiap hari untuk selesai tepat pada masanya.' },
          { q: 'Bagaimanakah kadar harian dikira?', a: 'Progress membahagikan baki yang belum dicapai dengan bilangan hari yang tinggal sehingga tarikh akhir. Untuk matlamat yang ditetapkan semula, Progress menggunakan hari yang tinggal sebelum penetapan semula seterusnya.' },
          { q: 'Mengapakah ramalan belum dipaparkan?', a: 'Ramalan memerlukan nilai sasaran dan entri pada sekurang-kurangnya tiga hari berbeza untuk mengira kadar anda. Teruskan merekod, dan ramalan akan dipaparkan pada halaman penjejak.' },
          { q: 'Apakah yang berlaku apabila penjejak ditetapkan semula?', a: 'Pada hari penetapan semula, penjejak kembali kepada nilai awalnya dan memulakan tempoh baharu. Tempoh sebelumnya kekal dalam sejarah, jadi anda boleh melihat prestasi setiap tempoh.' },
        ],
      },
      {
        id: 'widgets',
        title: 'Widget dan Pintasan',
        faq: [
          { q: 'Bagaimanakah cara menambah widget Progress?', a: 'Sentuh dan tahan ruang kosong pada Skrin Utama anda, ketik Edit, kemudian Tambah Widget, dan pilih Progress. Untuk memilih penjejaknya, sentuh dan tahan widget dan pilih Edit Widget. Apple menerangkan langkah-langkahnya untuk [Skrin Utama dan Skrin Kunci iPhone](https://support.apple.com/ms-my/118610) dan [desktop Mac](https://support.apple.com/ms-my/guide/mac-help/mchl52be5da5/mac).' },
          { q: 'Progress tiada dalam senarai widget', a: 'Buka Progress sekurang-kurangnya sekali selepas memasangnya, kemudian mulakan semula peranti anda.' },
          { q: 'Widget saya tidak dikemas kini', a: 'Mulakan semula peranti anda, dan pastikan anda menggunakan versi terkini Progress dan iOS, iPadOS atau macOS.' },
          { q: 'Bolehkah saya mengemas kini penjejak dengan Siri?', a: 'Boleh. Progress menambah tindakan pada aplikasi Pintasan yang menambah, mengurangkan atau menetapkan nilai penjejak dan menyemak kemajuannya. Jalankannya dengan Siri, daripada Skrin Utama atau dalam pintasan anda sendiri.' },
        ],
      },
      {
        id: 'sync',
        title: 'Penyelarasan dan data anda',
        faq: [
          { q: 'Penjejak saya tidak diselaraskan antara peranti', a: 'Pada setiap peranti, pastikan anda didaftar masuk dengan Akaun Apple yang sama dan Progress diaktifkan dalam Seting > [nama anda] > iCloud > Disimpan ke iCloud (pada Mac, Seting Sistem > [nama anda] > iCloud). Pastikan storan iCloud anda mencukupi, kemas kini Progress dan perisian anda, dan mulakan semula peranti anda.' },
          { q: 'Bolehkah saya membuat sandaran penjejak?', a: 'Boleh. Dalam “Settings”, pilih “Export Trackers” untuk menyimpannya ke dalam fail, dan “Import Trackers” untuk membawanya kembali pada mana-mana peranti.' },
          { q: 'Bagaimanakah cara memadam semua data saya?', a: 'Dalam “Settings”, pilih “Delete All Data”. Tindakan ini memadam setiap penjejak dan entri dan tidak boleh dibuat asal, jadi eksport sandaran dahulu jika anda mungkin memerlukannya kemudian.' },
          { q: 'Adakah Progress mengumpul data saya?', a: 'Progress tidak mengumpul sebarang maklumat yang boleh mengenal pasti diri anda. Penjejak anda diselaraskan melalui akaun iCloud anda sendiri. Baca [dasar privasi](/policies/) (dalam bahasa Inggeris) untuk butirannya.' },
        ],
      },
      {
        id: 'purchases',
        title: 'Pembelian',
        faq: [
          { q: 'Bagaimanakah cara memulihkan pembelian?', a: 'Dalam “Settings”, buka “Progress Premium” dan ketik “Restore”. Pastikan anda didaftar masuk ke App Store dengan Akaun Apple yang anda gunakan untuk membelinya.' },
          { q: 'Bagaimanakah cara membatalkan langganan?', a: 'Langganan diuruskan oleh Apple. Pada iPhone atau iPad, buka Seting, ketik nama anda, kemudian Langganan. Batalkan sekurang-kurangnya 24 jam sebelum langganan diperbaharui untuk mengelakkan caj seterusnya.' },
          { q: 'Adakah Perkongsian Keluarga disokong?', a: 'Ya. Perkongsian Keluarga diaktifkan untuk setiap pembelian dan langganan.' },
          { q: 'Bagaimanakah cara mendapatkan bayaran balik?', a: 'Hanya Apple yang boleh memberikan bayaran balik, melalui [reportaproblem.apple.com](https://reportaproblem.apple.com/). Jika ada sesuatu yang tidak berfungsi, tulis kepada kami dahulu dan kami akan cuba sedaya upaya untuk membetulkannya.' },
        ],
      },
    ],
    contactTitle: 'Masih perlukan bantuan?',
    contactBody: 'E-mel support@shayesapps.com untuk soalan, laporan pepijat atau idea. Kami membaca setiap mesej dan membalas dalam beberapa hari.',
  },


  resolutions,
  calculators,

  demo: {
    savings: 'Dana Kecemasan',
    debt: 'Langsaikan Kad Kredit',
    books: 'Buku Dibaca',
    distance: 'Kilometer Larian',
    water: 'Minum Air',
    weight: 'Berat Badan',
    practice: 'Latihan Bahasa Sepanyol',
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
    listLabel: 'Contoh penjejak dalam Progress',
  },

  screenAlt: {
    list: 'Senarai penjejak Progress dengan matlamat simpanan, membaca, larian dan berat badan',
    forecast: 'Matlamat simpanan dalam Progress dengan ramalan dan tarikh selesainya',
    'due-date': 'Matlamat membaca dengan tarikh akhir dan kadar yang diperlukan untuk selesai tepat pada masanya',
    debt: 'Penjejak pelangsaian hutang dengan carta trend dan sejarahnya',
    'quick-actions': 'Tindakan pantas pada penjejak dalam Progress',
    widgets: 'Widget Progress pada Skrin Utama iPhone',
    habits: 'Penjejak minum air harian yang bermula semula setiap hari',
  },

  labels: {
    readMore: 'Semua ciri',
    lastUpdated: 'Kali terakhir dikemas kini',
    version: 'Versi',
  },
};

export default content;
