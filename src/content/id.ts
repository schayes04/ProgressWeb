// Indonesian copy. Formal "Anda", as Apple and the app write in Indonesian. The app
// is in Indonesian as Kemajuan: bare in titles, “app Kemajuan” in running text so it
// reads as a name, and in-app labels are quoted as the app shows them (“Pengaturan”,
// “Ekspor Pelacak”, “Jangka Waktu”); iOS labels use Apple's Indonesian (Pengaturan,
// Layar Utama, Layar Terkunci, Tambah Widget, Keluarga Berbagi). Terms follow the
// app's glossary: app (not aplikasi), pelacak (tracker), target, nilai target,
// tenggat (due date), laju (pace), proyeksi (forecast), tindakan cepat (quick
// actions), atur ulang (reset). Search terms: habit tracker, pelacak kebiasaan,
// target tabungan, dana darurat, melunasi utang, target membaca.

import type { SiteContent } from './types';
import resolutions from './resolutions/id';
import calculators from './calculators/id';

const content: SiteContent = {
  home: {
    meta: {
      title: 'Kemajuan: Habit Tracker & Pelacak Target untuk iPhone & Mac',
      description: 'Lacak tabungan, utang, buku, olahraga, dan kebiasaan. Beri target Anda tenggat, dan app Kemajuan menunjukkan berapa yang perlu dicapai tiap hari.',
    },
    heroBefore: 'Pelacak target yang menunjukkan ',
    heroAccent: 'kapan Anda sampai di garis finis',
    heroAfter: '',
    intro: 'Capai target yang Anda tetapkan tahun ini. App Kemajuan melacak apa pun yang bisa dihitung, dari tabungan dan buku hingga kilometer lari dan olahraga, dan menunjukkan sejauh mana kemajuan Anda dalam sekejap.',
    heroChips: { savings: 'Tabungan', debt: 'Melunasi utang', reading: 'Membaca', running: 'Lari', water: 'Minum air', weight: 'Berat badan', habits: 'Kebiasaan' },
    forecastKicker: 'Proyeksi dan tenggat',
    forecastTitle: 'Tahu setiap hari apakah Anda di jalur yang tepat',
    forecastBody: 'Beri target Anda tenggat, dan app Kemajuan menghitung berapa yang perlu Anda capai setiap hari. Catat sambil jalan, lalu lihat apakah Anda lebih cepat atau tertinggal dari jadwal, dan kapan Anda akan selesai.',
    forecastPoints: [
      { title: 'Proyeksi target', body: 'Lihat laju Anda, apakah Anda lebih cepat atau tertinggal dari jadwal, dan kapan Anda akan mencapai target.' },
      { title: 'Tenggat dan laju harian', body: 'Ketahui persis berapa yang perlu dicapai hari ini agar selesai tepat waktu.' },
    ],
    trackTitle: 'Lacak apa pun yang bisa dihitung',
    trackIntro: 'Uang, waktu, jarak, berat badan, buku, halaman, gelas air, langkah, atau satuan yang Anda namai sendiri. Kalau bisa dihitung, app Kemajuan bisa melacaknya.',
    trackItems: [
      { title: 'Tabungan', body: 'Membangun dana darurat atau menabung untuk liburan' },
      { title: 'Melunasi utang', body: 'Melunasi kartu kredit sebelum tanggal pilihan Anda' },
      { title: 'Membaca', body: 'Membaca 24 buku tahun ini, atau 20 halaman sehari' },
      { title: 'Lari dan olahraga', body: 'Lari 800 kilometer, atau berolahraga tiga kali seminggu' },
      { title: 'Minum air', body: 'Minum 8 gelas sehari, mulai dari nol setiap pagi' },
      { title: 'Berat badan', body: 'Turun 7 kg dengan laju yang stabil' },
      { title: 'Kebiasaan dan latihan', body: 'Berlatih gitar atau bahasa asing beberapa jam seminggu' },
      { title: 'Apa pun lainnya', body: 'Menghitung turus, penjualan, pelanggan, atau jam belajar' },
    ],
    widgetsKicker: 'Widget dan tindakan cepat',
    widgetsTitle: 'Catat kemajuan dengan sekali ketuk',
    widgetsBody: 'Taruh pelacak Anda di Layar Utama atau Layar Terkunci dan perbarui langsung dari widget. Di dalam app, tindakan cepat menambah, mengurangi, atau menyelesaikan target dengan sekali ketuk.',
    widgetsPoints: [
      'Widget untuk Layar Utama, Layar Terkunci, dan desktop Mac',
      'Dua tindakan cepat di setiap pelacak, seperti +1 buku atau +Rp 100.000',
      'Siri dan Pintasan memperbarui pelacak tanpa membuka app',
    ],
    moreTitle: 'Semua yang Anda butuhkan',
    more: [
      { title: 'Target berulang', body: 'Target harian, mingguan, bulanan, kuartalan, atau tahunan yang mulai dari awal dengan sendirinya.' },
      { title: 'Tren dan riwayat', body: 'Grafik setiap entri per hari, minggu, bulan, tahun, atau sepanjang waktu.' },
      { title: 'Satuan yang pas', body: 'Mata uang, waktu, berat, jarak, buku, halaman, gelas, langkah, atau satuan Anda sendiri.' },
      { title: 'Pengingat', body: 'Dorongan kecil untuk mencatat kemajuan pada hari-hari yang cocok untuk Anda.' },
      { title: 'Sesuaikan sesuka Anda', body: 'Kategori, warna, tema, dan ikon app.' },
      { title: 'iPhone, iPad, dan Mac', body: 'Pelacak Anda tetap sinkron di semua perangkat lewat iCloud.' },
    ],
    faqTitle: 'Pertanyaan',
    faq: [
      { q: 'Apa saja yang bisa saya lacak dengan app Kemajuan?', a: 'Apa pun yang bisa dihitung: uang yang ditabung atau utang yang dilunasi, buku atau halaman yang dibaca, kilometer lari, sesi olahraga, gelas air, berat badan, jam latihan, atau satuan yang Anda namai sendiri. Setiap pelacak punya nilai saat ini dan nilai target, dan bisa diberi tenggat atau diatur ulang setiap hari, minggu, bulan, kuartal, atau tahun.' },
      { q: 'Bagaimana cara kerja proyeksi target?', a: 'App Kemajuan menghitung laju terkini Anda dari entri yang Anda catat. Dari situ, app ini menunjukkan apakah Anda lebih cepat atau tertinggal dari jadwal, dan kapan Anda akan mencapai target jika terus begini. Beri target Anda tenggat, dan app ini juga menunjukkan berapa yang perlu Anda capai setiap hari agar selesai tepat waktu.' },
      { q: 'Apakah app Kemajuan bisa digunakan di iPad dan Mac?', a: 'Bisa. App Kemajuan berjalan di iPhone dan iPad dengan iOS 17 atau versi lebih baru, serta di Mac dengan macOS 14 Sonoma atau versi lebih baru, dan pelacak Anda disinkronkan di antara perangkat tersebut lewat iCloud.' },
      { q: 'App Kemajuan tersedia dalam bahasa apa saja?', a: 'Dalam 33 bahasa: Indonesia, Inggris, Arab, Belanda, Ceko, Denmark, Filipino, Finlandia, Hindi, Hungaria, Ibrani, Italia, Jepang, Jerman, Katalan, Korea, Melayu, Norwegia, Polandia, Portugis, Prancis, Rumania, Rusia, Slowakia, Spanyol, Swedia, Thai, Tionghoa (Sederhana dan Tradisional), Turki, Ukraina, Vietnam, dan Yunani.' },
    ],
    ctaTitle: 'Mulai lacak target Anda',
    ctaBody: 'App Kemajuan untuk iPhone, iPad, dan Mac.',
  },

  features: {
    meta: {
      title: 'Fitur: Proyeksi Target, Widget & Lainnya | Kemajuan',
      description: 'Proyeksi target, tenggat dengan laju harian, grafik tren, widget, tindakan cepat, pengingat, dan sinkronisasi iCloud. Inilah semua yang bisa dilakukan app Kemajuan.',
    },
    h1: 'Semua yang bisa dilakukan app Kemajuan',
    intro: 'App Kemajuan melacak apa pun yang bisa dihitung dan menunjukkan sejauh mana kemajuan Anda. Berikut semua fiturnya, dari proyeksi target hingga widget.',
    sections: [
      {
        title: 'Proyeksi target',
        body: 'App Kemajuan menghitung laju Anda dari entri yang Anda catat, lalu menunjukkan apakah Anda lebih cepat atau tertinggal dari jadwal, dan kapan Anda akan mencapai target.',
        points: ['Laju terkini Anda, per hari atau per minggu', 'Berapa hari Anda lebih cepat atau tertinggal', 'Tanggal selesai yang diperbarui setiap kali Anda mencatat'],
        screen: 'forecast',
      },
      {
        title: 'Tenggat dan laju harian',
        body: 'Beri target Anda tenggat, dan app Kemajuan menunjukkan persis berapa yang perlu Anda capai setiap hari agar selesai tepat waktu.',
        points: ['Tanggal mulai dan tenggat untuk target apa pun', 'Laju harian langsung di daftar pelacak Anda', 'Geser tanggalnya, dan lajunya ikut menyesuaikan'],
        screen: 'due-date',
      },
      {
        title: 'Tren dan riwayat',
        body: 'Halaman pelacak menyatukan kemajuan, tren, dan setiap entri Anda di satu tempat.',
        points: ['Grafik per hari, minggu, bulan, tahun, atau sepanjang waktu', 'Setiap entri beserta catatannya, siap diedit', 'Titik pengaturan ulang ditandai di grafik'],
        screen: 'debt',
      },
      {
        title: 'Tindakan cepat',
        body: 'Setiap pelacak punya dua tindakan cepat untuk menambah, mengurangi, atau menyelesaikan target dengan sekali ketuk, jadi mencatat hanya butuh beberapa detik.',
        points: ['Tambah atau kurangi jumlah tetap, atau ketik jumlah sendiri', 'Selesaikan target dengan sekali ketuk', 'Sentuh dan tahan pelacak di iPhone dan iPad, atau klik kanan di Mac'],
        screen: 'quick-actions',
      },
      {
        title: 'Widget',
        body: 'Lihat pelacak Anda di Layar Utama, Layar Terkunci, dan desktop Mac, lalu catat kemajuan langsung dari widget.',
        points: ['Bilah kemajuan atau grafik, untuk satu pelacak atau beberapa sekaligus', 'Tindakan cepat langsung di widget', 'Widget Layar Terkunci yang menampilkan kemajuan dalam sekejap'],
        screen: 'widgets',
      },
      {
        title: 'Target berulang',
        body: 'Untuk target yang berulang, pelacak bisa mulai dari awal dengan sendirinya dan menyimpan setiap periode sebelumnya di riwayat.',
        points: ['Diatur ulang setiap hari, minggu, bulan, kuartal, atau tahun', 'Pilih hari pertama minggu atau bulan Anda', 'Periode sebelumnya tetap tersimpan di riwayat'],
        screen: 'habits',
      },
    ],
    moreTitle: 'Dan masih banyak lagi',
    more: [
      { title: 'Satuan yang pas', body: 'Mata uang, waktu, berat, jarak, buku, halaman, gelas, langkah, atau satuan yang Anda namai sendiri.' },
      { title: 'Pengingat', body: 'Dorongan kecil untuk mencatat kemajuan setiap hari, setiap minggu, atau pada hari-hari yang cocok untuk Anda.' },
      { title: 'Siri dan Pintasan', body: 'Naikkan, turunkan, atau atur nilai pelacak, atau cek kemajuannya, tanpa membuka app.' },
      { title: 'Kategori dan arsip', body: 'Kelompokkan pelacak ke dalam kategori, dan arsipkan yang sudah selesai.' },
      { title: 'Sesuaikan sesuka Anda', body: 'Pilih warna untuk setiap pelacak, tema terang atau gelap, dan ikon app.' },
      { title: 'iPhone, iPad, dan Mac', body: 'Pelacak Anda tetap sinkron di semua perangkat lewat iCloud.' },
      { title: 'Bagikan kemajuan Anda', body: 'Bagikan kartu kemajuan pelacak mana pun, lengkap dengan grafik jika Anda mau.' },
      { title: 'Impor dan ekspor', body: 'Simpan pelacak Anda ke file dan pulihkan di perangkat mana pun.' },
    ],
  },

  support: {
    meta: {
      title: 'Pusat Bantuan App Kemajuan: Target, Widget & Sinkronisasi',
      description: 'Jawaban atas pertanyaan umum seputar app Kemajuan: menambah pelacak, tenggat dan proyeksi, widget, sinkronisasi iCloud, pembelian, dan cara menghubungi kami.',
    },
    h1: 'Pusat Bantuan',
    intro: 'Jawaban atas pertanyaan yang paling sering diajukan tentang app Kemajuan. Jika pertanyaan Anda tidak ada di sini, kirimi kami pesan, dan kami akan membalas dalam beberapa hari.',
    jumpTo: 'Langsung ke',
    sections: [
      {
        id: 'getting-started',
        title: 'Memulai',
        faq: [
          { q: 'Bagaimana cara menambah pelacak?', a: 'Ketuk + di tab “Kemajuan”. Beri pelacak nama, satuan, nilai saat ini, dan nilai target. Anda juga bisa menambahkan tenggat, jadwal pengaturan ulang, tindakan cepat, kategori, dan warna.' },
          { q: 'Bagaimana cara mencatat kemajuan?', a: 'Ketuk pelacak untuk membukanya, lalu tambahkan entri yang menaikkan, menurunkan, atau mengatur nilainya. Agar lebih cepat, sentuh dan tahan pelacak (atau klik kanan di Mac) untuk memakai tindakan cepatnya, atau gunakan widget.' },
          { q: 'Bisakah target menghitung mundur?', a: 'Bisa. Atur nilai target lebih rendah dari nilai awal, seperti untuk berat badan yang ingin diturunkan atau sisa utang yang harus dibayar, dan app Kemajuan akan melacak penurunannya.' },
          { q: 'Bagaimana cara mengelompokkan pelacak ke dalam kategori?', a: 'Edit pelacak dan pilih kategori, atau buat kategori di “Pengaturan”. Agar daftar tetap rapi, arsipkan pelacak yang sudah selesai; pelacak itu tetap tersimpan di arsip beserta riwayatnya.' },
          { q: 'App Kemajuan berjalan di perangkat apa saja?', a: 'iPhone dan iPad dengan iOS 17 atau versi lebih baru, serta Mac dengan macOS 14 Sonoma atau versi lebih baru.' },
        ],
      },
      {
        id: 'goals',
        title: 'Target, tenggat, dan proyeksi',
        faq: [
          { q: 'Bagaimana cara mengatur tenggat?', a: 'Edit pelacak, lalu di “Jangka Waktu” atur tanggal mulai dan tenggatnya. App Kemajuan kemudian menunjukkan berapa yang perlu Anda capai setiap hari agar selesai tepat waktu.' },
          { q: 'Bagaimana laju harian dihitung?', a: 'App Kemajuan membagi sisa yang belum tercapai dengan jumlah hari yang tersisa hingga tenggat. Untuk target yang berulang, yang dipakai adalah sisa hari sebelum pengaturan ulang berikutnya.' },
          { q: 'Mengapa proyeksi belum muncul?', a: 'Proyeksi membutuhkan nilai target dan entri pada setidaknya tiga hari berbeda untuk menghitung laju Anda. Terus catat, dan proyeksi akan muncul di halaman pelacak.' },
          { q: 'Apa yang terjadi saat pelacak diatur ulang?', a: 'Pada hari pengaturan ulang, pelacak kembali ke nilai awalnya dan memulai periode baru. Periode sebelumnya tetap tersimpan di riwayat, jadi Anda bisa melihat hasil masing-masing.' },
        ],
      },
      {
        id: 'widgets',
        title: 'Widget dan Pintasan',
        faq: [
          { q: 'Bagaimana cara menambahkan widget app Kemajuan?', a: 'Sentuh dan tahan area kosong di Layar Utama, ketuk Edit, lalu Tambah Widget, dan pilih app Kemajuan. Untuk memilih pelacaknya, sentuh dan tahan widget, lalu pilih Edit Widget. Apple menjelaskan langkah-langkahnya untuk [Layar Utama dan Layar Terkunci iPhone](https://support.apple.com/id-id/118610) dan [desktop Mac](https://support.apple.com/id-id/guide/mac-help/mchl52be5da5/mac).' },
          { q: 'App Kemajuan tidak ada di daftar widget', a: 'Buka app Kemajuan setidaknya sekali setelah menginstalnya, lalu mulai ulang perangkat Anda.' },
          { q: 'Widget saya tidak diperbarui', a: 'Mulai ulang perangkat Anda, dan pastikan Anda memakai versi terbaru app Kemajuan serta iOS, iPadOS, atau macOS.' },
          { q: 'Bisakah saya memperbarui pelacak dengan Siri?', a: 'Bisa. App Kemajuan menambahkan tindakan ke app Pintasan untuk menaikkan, menurunkan, atau mengatur nilai pelacak dan mengecek kemajuannya. Jalankan dengan Siri, dari Layar Utama, atau di dalam pintasan Anda sendiri.' },
        ],
      },
      {
        id: 'sync',
        title: 'Sinkronisasi dan data Anda',
        faq: [
          { q: 'Pelacak saya tidak sinkron antarperangkat', a: 'Di setiap perangkat, pastikan Anda masuk dengan Akun Apple yang sama dan app Kemajuan dinyalakan di Pengaturan > [nama Anda] > iCloud > Disimpan ke iCloud (di Mac: Pengaturan Sistem > [nama Anda] > iCloud). Pastikan ruang penyimpanan iCloud Anda cukup, perbarui app Kemajuan dan perangkat lunak Anda, lalu mulai ulang perangkat.' },
          { q: 'Bisakah saya mencadangkan pelacak?', a: 'Bisa. Di “Pengaturan”, pilih “Ekspor Pelacak” untuk menyimpannya ke file, dan “Impor Pelacak” untuk memulihkannya di perangkat mana pun.' },
          { q: 'Bagaimana cara menghapus semua data saya?', a: 'Di “Pengaturan”, pilih “Hapus Semua Data”. Semua pelacak dan entri akan terhapus dan tindakan ini tidak bisa dibatalkan, jadi ekspor cadangan terlebih dahulu jika mungkin Anda membutuhkannya nanti.' },
          { q: 'Apakah app Kemajuan mengumpulkan data saya?', a: 'App Kemajuan tidak mengumpulkan informasi apa pun yang bisa mengidentifikasi Anda secara pribadi. Pelacak Anda disinkronkan lewat akun iCloud Anda sendiri. Baca [kebijakan privasi](/policies/) (dalam bahasa Inggris) untuk detailnya.' },
        ],
      },
      {
        id: 'purchases',
        title: 'Pembelian',
        faq: [
          { q: 'Bagaimana cara memulihkan pembelian?', a: 'Di “Pengaturan”, buka “Kemajuan Premium” dan ketuk “Pulihkan Pembelian”. Pastikan Anda masuk ke App Store dengan Akun Apple yang Anda pakai untuk membelinya.' },
          { q: 'Bagaimana cara membatalkan langganan?', a: 'Langganan dikelola oleh Apple. Di iPhone atau iPad, buka Pengaturan, ketuk nama Anda, lalu Langganan. Batalkan paling lambat 24 jam sebelum langganan diperpanjang agar tidak ditagih untuk periode berikutnya.' },
          { q: 'Apakah Keluarga Berbagi didukung?', a: 'Ya. Keluarga Berbagi aktif untuk setiap pembelian dan langganan.' },
          { q: 'Bagaimana cara mendapatkan pengembalian dana?', a: 'Hanya Apple yang bisa memberikan pengembalian dana, melalui [reportaproblem.apple.com](https://reportaproblem.apple.com/). Jika ada yang tidak berfungsi, hubungi kami terlebih dahulu, dan kami akan berusaha sebaik mungkin untuk memperbaikinya.' },
        ],
      },
    ],
    contactTitle: 'Masih butuh bantuan?',
    contactBody: 'Kirim email ke support@shayesapps.com untuk pertanyaan, laporan bug, atau ide. Kami membaca setiap pesan dan membalas dalam beberapa hari.',
  },


  resolutions,
  calculators,

  demo: {
    savings: 'Dana Darurat',
    debt: 'Lunasi Kartu Kredit',
    books: 'Buku Dibaca',
    distance: 'Kilometer Lari',
    water: 'Air Minum',
    weight: 'Berat Badan',
    practice: 'Bahasa Inggris',
    booksProgress: '{value} / {target} buku',
    glassesProgress: '{value} / {target} gelas',
    minutesProgress: '{value} / {target} menit',
    perDay: '{amount}/hari',
    onTrack: 'Sesuai jadwal',
    daysAhead: 'Unggul 14 hari',
    due: 'Tenggat {date}',
    paceByDue: 'Perlu {pace} agar selesai paling lambat {date}.',
    finishAtPace: 'Dengan laju {pace}, Anda akan mencapai target pada {date}.',
    recentPace: 'Laju terkini',
    scopes: ['Hari', 'Minggu', 'Bulan', 'Tahun', 'Semua'],
    listLabel: 'Contoh pelacak di app Kemajuan',
  },

  screenAlt: {
    list: 'Daftar pelacak app Kemajuan dengan target tabungan, membaca, lari, dan berat badan',
    forecast: 'Target tabungan di app Kemajuan beserta proyeksi dan tanggal selesainya',
    'due-date': 'Target membaca dengan tenggat dan laju yang dibutuhkan agar selesai tepat waktu',
    debt: 'Pelacak pelunasan utang dengan grafik tren dan riwayatnya',
    'quick-actions': 'Tindakan cepat pada pelacak di app Kemajuan',
    widgets: 'Widget app Kemajuan di Layar Utama iPhone',
    habits: 'Pelacak minum air harian yang mulai dari nol setiap hari',
  },

  labels: {
    readMore: 'Semua fitur',
    lastUpdated: 'Terakhir diperbarui',
    version: 'Versi',
  },
};

export default content;
