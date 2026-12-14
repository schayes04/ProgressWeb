// Indonesian copy. Formal "Anda", as Apple writes in Indonesian. The app runs in
// English on Indonesian devices, so its name stays Progress and in-app labels are
// quoted as the app shows them (“Settings”, “Export Trackers”); iOS labels use
// Apple's Indonesian (Pengaturan, Layar Utama, Layar Terkunci, Tambah Widget,
// Keluarga Berbagi). Terms: pelacak (tracker), target, nilai target, tenggat (due
// date), laju (pace), prakiraan (forecast), tindakan cepat (quick actions).
// Search terms: habit tracker, pelacak kebiasaan, target tabungan, dana darurat,
// melunasi utang, target membaca.

import type { SiteContent } from './types';
import resolutions from './resolutions/id';
import calculators from './calculators/id';

const content: SiteContent = {
  home: {
    meta: {
      title: 'Progress: Habit Tracker & Pelacak Target untuk iPhone & Mac',
      description: 'Lacak tabungan, utang, buku, olahraga, dan kebiasaan. Beri target Anda tenggat, dan Progress menunjukkan berapa yang perlu dicapai tiap hari.',
    },
    heroBefore: 'Pelacak target yang menunjukkan ',
    heroAccent: 'kapan Anda sampai di garis finis',
    heroAfter: '',
    intro: 'Capai target yang Anda tetapkan tahun ini. Progress melacak apa pun yang bisa dihitung, dari tabungan dan buku hingga kilometer lari dan olahraga, dan menunjukkan sejauh mana kemajuan Anda dalam sekejap.',
    heroChips: { savings: 'Tabungan', debt: 'Melunasi utang', reading: 'Membaca', running: 'Lari', water: 'Minum air', weight: 'Berat badan', habits: 'Kebiasaan' },
    forecastKicker: 'Prakiraan dan tenggat',
    forecastTitle: 'Tahu setiap hari apakah Anda di jalur yang tepat',
    forecastBody: 'Beri target Anda tenggat, dan Progress menghitung berapa yang perlu Anda capai setiap hari. Catat sambil jalan, lalu lihat apakah Anda lebih cepat atau tertinggal dari jadwal, dan kapan Anda akan selesai.',
    forecastPoints: [
      { title: 'Prakiraan target', body: 'Lihat laju Anda, apakah Anda lebih cepat atau tertinggal dari jadwal, dan kapan Anda akan mencapai target.' },
      { title: 'Tenggat dan laju harian', body: 'Ketahui persis berapa yang perlu dicapai hari ini agar selesai tepat waktu.' },
    ],
    trackTitle: 'Lacak apa pun yang bisa dihitung',
    trackIntro: 'Uang, waktu, jarak, berat badan, buku, halaman, gelas air, langkah, atau satuan yang Anda namai sendiri. Kalau bisa dihitung, Progress bisa melacaknya.',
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
    widgetsBody: 'Taruh pelacak Anda di Layar Utama atau Layar Terkunci dan perbarui langsung dari widget. Di dalam aplikasi, tindakan cepat menambah, mengurangi, atau menyelesaikan target dengan sekali ketuk.',
    widgetsPoints: [
      'Widget untuk Layar Utama, Layar Terkunci, dan desktop Mac',
      'Dua tindakan cepat di setiap pelacak, seperti +1 buku atau +Rp 100.000',
      'Siri dan Pintasan memperbarui pelacak tanpa membuka aplikasi',
    ],
    moreTitle: 'Semua yang Anda butuhkan',
    more: [
      { title: 'Target berulang', body: 'Target harian, mingguan, bulanan, kuartalan, atau tahunan yang mulai dari awal dengan sendirinya.' },
      { title: 'Tren dan riwayat', body: 'Grafik setiap entri per hari, minggu, bulan, tahun, atau sepanjang waktu.' },
      { title: 'Satuan yang pas', body: 'Mata uang, waktu, berat, jarak, buku, halaman, gelas, langkah, atau satuan Anda sendiri.' },
      { title: 'Pengingat', body: 'Dorongan kecil untuk mencatat kemajuan pada hari-hari yang cocok untuk Anda.' },
      { title: 'Sesuaikan sesuka Anda', body: 'Kategori, warna, tema, dan ikon aplikasi.' },
      { title: 'iPhone, iPad, dan Mac', body: 'Pelacak Anda tetap sinkron di semua perangkat lewat iCloud.' },
    ],
    faqTitle: 'Pertanyaan',
    faq: [
      { q: 'Apa saja yang bisa saya lacak dengan Progress?', a: 'Apa pun yang bisa dihitung: uang yang ditabung atau utang yang dilunasi, buku atau halaman yang dibaca, kilometer lari, sesi olahraga, gelas air, berat badan, jam latihan, atau satuan yang Anda namai sendiri. Setiap pelacak punya nilai saat ini dan nilai target, dan bisa diberi tenggat atau diatur ulang setiap hari, minggu, bulan, kuartal, atau tahun.' },
      { q: 'Bagaimana cara kerja prakiraan target?', a: 'Progress menghitung laju terbaru Anda dari entri yang Anda catat. Dari situ, Progress menunjukkan apakah Anda lebih cepat atau tertinggal dari jadwal, dan kapan Anda akan mencapai target jika terus begini. Beri target Anda tenggat, dan Progress juga menunjukkan berapa yang perlu Anda capai setiap hari agar selesai tepat waktu.' },
      { q: 'Apakah Progress bisa digunakan di iPad dan Mac?', a: 'Bisa. Progress berjalan di iPhone dan iPad dengan iOS 17 atau versi lebih baru, serta di Mac dengan macOS 14 Sonoma atau versi lebih baru, dan pelacak Anda disinkronkan di antara perangkat tersebut lewat iCloud.' },
      { q: 'Progress tersedia dalam bahasa apa saja?', a: 'Inggris, Jerman, Prancis, Spanyol (Spanyol dan Meksiko), Portugis (Brasil), Rusia, Jepang, Korea, serta Tionghoa Sederhana dan Tradisional. Bahasa Indonesia belum termasuk, jadi di perangkat yang diatur ke bahasa Indonesia, Progress tampil dalam bahasa Inggris.' },
    ],
    ctaTitle: 'Mulai lacak target Anda',
    ctaBody: 'Progress untuk iPhone, iPad, dan Mac.',
  },

  features: {
    meta: {
      title: 'Fitur: Prakiraan Target, Widget & Lainnya | Progress',
      description: 'Prakiraan target, tenggat dengan laju harian, grafik tren, widget, tindakan cepat, pengingat, dan sinkronisasi iCloud. Inilah semua yang bisa dilakukan Progress.',
    },
    h1: 'Semua yang bisa dilakukan Progress',
    intro: 'Progress melacak apa pun yang bisa dihitung dan menunjukkan sejauh mana kemajuan Anda. Berikut semua fiturnya, dari prakiraan target hingga widget.',
    sections: [
      {
        title: 'Prakiraan target',
        body: 'Progress menghitung laju Anda dari entri yang Anda catat, lalu menunjukkan apakah Anda lebih cepat atau tertinggal dari jadwal, dan kapan Anda akan mencapai target.',
        points: ['Laju terbaru Anda, per hari atau per minggu', 'Berapa hari Anda lebih cepat atau tertinggal', 'Tanggal selesai yang diperbarui setiap kali Anda mencatat'],
        screen: 'forecast',
      },
      {
        title: 'Tenggat dan laju harian',
        body: 'Beri target Anda tenggat, dan Progress menunjukkan persis berapa yang perlu Anda capai setiap hari agar selesai tepat waktu.',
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
      { title: 'Siri dan Pintasan', body: 'Tambah, kurangi, atau atur nilai pelacak, atau cek kemajuannya, tanpa membuka aplikasi.' },
      { title: 'Kategori dan arsip', body: 'Kelompokkan pelacak ke dalam kategori, dan arsipkan yang sudah selesai.' },
      { title: 'Sesuaikan sesuka Anda', body: 'Pilih warna untuk setiap pelacak, tema terang atau gelap, dan ikon aplikasi.' },
      { title: 'iPhone, iPad, dan Mac', body: 'Pelacak Anda tetap sinkron di semua perangkat lewat iCloud.' },
      { title: 'Bagikan kemajuan Anda', body: 'Bagikan kartu kemajuan pelacak mana pun, lengkap dengan grafik jika Anda mau.' },
      { title: 'Impor dan ekspor', body: 'Simpan pelacak Anda ke file dan pulihkan di perangkat mana pun.' },
    ],
  },

  support: {
    meta: {
      title: 'Pusat Bantuan Progress: Target, Widget & Sinkronisasi',
      description: 'Jawaban atas pertanyaan umum seputar Progress: menambah pelacak, tenggat dan prakiraan, widget, sinkronisasi iCloud, pembelian, dan cara menghubungi kami.',
    },
    h1: 'Pusat Bantuan',
    intro: 'Jawaban atas pertanyaan yang paling sering diajukan tentang Progress. Jika pertanyaan Anda tidak ada di sini, kirimi kami pesan, dan kami akan membalas dalam beberapa hari.',
    jumpTo: 'Langsung ke',
    sections: [
      {
        id: 'getting-started',
        title: 'Memulai',
        faq: [
          { q: 'Bagaimana cara menambah pelacak?', a: 'Ketuk + di tab Progress. Beri pelacak nama, satuan, nilai saat ini, dan nilai target. Anda juga bisa menambahkan tenggat, jadwal pengaturan ulang, tindakan cepat, kategori, dan warna.' },
          { q: 'Bagaimana cara mencatat kemajuan?', a: 'Ketuk pelacak untuk membukanya, lalu tambahkan entri yang menambah, mengurangi, atau mengatur nilainya. Agar lebih cepat, sentuh dan tahan pelacak (atau klik kanan di Mac) untuk memakai tindakan cepatnya, atau gunakan widget.' },
          { q: 'Bisakah target menghitung mundur?', a: 'Bisa. Atur nilai target lebih rendah dari nilai awal, seperti untuk berat badan yang ingin diturunkan atau sisa utang yang harus dibayar, dan Progress akan melacak penurunannya.' },
          { q: 'Bagaimana cara mengelompokkan pelacak ke dalam kategori?', a: 'Edit pelacak dan pilih kategori, atau buat kategori di “Settings”. Agar daftar tetap rapi, arsipkan pelacak yang sudah selesai; pelacak itu tetap tersimpan di arsip beserta riwayatnya.' },
          { q: 'Progress berjalan di perangkat apa saja?', a: 'iPhone dan iPad dengan iOS 17 atau versi lebih baru, serta Mac dengan macOS 14 Sonoma atau versi lebih baru.' },
        ],
      },
      {
        id: 'goals',
        title: 'Target, tenggat, dan prakiraan',
        faq: [
          { q: 'Bagaimana cara mengatur tenggat?', a: 'Edit pelacak, lalu di “Timeframe” atur tanggal mulai dan tenggatnya. Progress kemudian menunjukkan berapa yang perlu Anda capai setiap hari agar selesai tepat waktu.' },
          { q: 'Bagaimana laju harian dihitung?', a: 'Progress membagi sisa yang belum tercapai dengan jumlah hari yang tersisa hingga tenggat. Untuk target yang berulang, yang dipakai adalah sisa hari sebelum pengaturan ulang berikutnya.' },
          { q: 'Mengapa prakiraan belum muncul?', a: 'Prakiraan membutuhkan nilai target dan entri pada setidaknya tiga hari berbeda untuk menghitung laju Anda. Terus catat, dan prakiraan akan muncul di halaman pelacak.' },
          { q: 'Apa yang terjadi saat pelacak diatur ulang?', a: 'Pada hari pengaturan ulang, pelacak kembali ke nilai awalnya dan memulai periode baru. Periode sebelumnya tetap tersimpan di riwayat, jadi Anda bisa melihat hasil masing-masing.' },
        ],
      },
      {
        id: 'widgets',
        title: 'Widget dan Pintasan',
        faq: [
          { q: 'Bagaimana cara menambahkan widget Progress?', a: 'Sentuh dan tahan area kosong di Layar Utama, ketuk Edit, lalu Tambah Widget, dan pilih Progress. Untuk memilih pelacaknya, sentuh dan tahan widget, lalu pilih Edit Widget. Apple menjelaskan langkah-langkahnya untuk [Layar Utama dan Layar Terkunci iPhone](https://support.apple.com/id-id/118610) dan [desktop Mac](https://support.apple.com/id-id/guide/mac-help/mchl52be5da5/mac).' },
          { q: 'Progress tidak ada di daftar widget', a: 'Buka Progress setidaknya sekali setelah menginstalnya, lalu mulai ulang perangkat Anda.' },
          { q: 'Widget saya tidak diperbarui', a: 'Mulai ulang perangkat Anda, dan pastikan Anda memakai versi terbaru Progress serta iOS, iPadOS, atau macOS.' },
          { q: 'Bisakah saya memperbarui pelacak dengan Siri?', a: 'Bisa. Progress menambahkan tindakan ke aplikasi Pintasan untuk menambah, mengurangi, atau mengatur nilai pelacak dan mengecek kemajuannya. Jalankan dengan Siri, dari Layar Utama, atau di dalam pintasan Anda sendiri.' },
        ],
      },
      {
        id: 'sync',
        title: 'Sinkronisasi dan data Anda',
        faq: [
          { q: 'Pelacak saya tidak sinkron antarperangkat', a: 'Di setiap perangkat, pastikan Anda masuk dengan Akun Apple yang sama dan Progress dinyalakan di Pengaturan > [nama Anda] > iCloud > Disimpan ke iCloud (di Mac: Pengaturan Sistem > [nama Anda] > iCloud). Pastikan ruang penyimpanan iCloud Anda cukup, perbarui Progress dan perangkat lunak Anda, lalu mulai ulang perangkat.' },
          { q: 'Bisakah saya mencadangkan pelacak?', a: 'Bisa. Di “Settings”, pilih “Export Trackers” untuk menyimpannya ke file, dan “Import Trackers” untuk memulihkannya di perangkat mana pun.' },
          { q: 'Bagaimana cara menghapus semua data saya?', a: 'Di “Settings”, pilih “Delete All Data”. Semua pelacak dan entri akan terhapus dan tindakan ini tidak bisa dibatalkan, jadi ekspor cadangan terlebih dahulu jika mungkin Anda membutuhkannya nanti.' },
          { q: 'Apakah Progress mengumpulkan data saya?', a: 'Progress tidak mengumpulkan informasi apa pun yang bisa mengidentifikasi Anda secara pribadi. Pelacak Anda disinkronkan lewat akun iCloud Anda sendiri. Baca [kebijakan privasi](/policies/) (dalam bahasa Inggris) untuk detailnya.' },
        ],
      },
      {
        id: 'purchases',
        title: 'Pembelian',
        faq: [
          { q: 'Bagaimana cara memulihkan pembelian?', a: 'Di “Settings”, buka “Progress Premium” dan ketuk “Restore”. Pastikan Anda masuk ke App Store dengan Akun Apple yang Anda pakai untuk membelinya.' },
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
    water: 'Minum Air',
    weight: 'Berat Badan',
    practice: 'Latihan Bahasa Spanyol',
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
    listLabel: 'Contoh pelacak di Progress',
  },

  screenAlt: {
    list: 'Daftar pelacak Progress dengan target tabungan, membaca, lari, dan berat badan',
    forecast: 'Target tabungan di Progress beserta prakiraan dan tanggal selesainya',
    'due-date': 'Target membaca dengan tenggat dan laju yang dibutuhkan agar selesai tepat waktu',
    debt: 'Pelacak pelunasan utang dengan grafik tren dan riwayatnya',
    'quick-actions': 'Tindakan cepat pada pelacak di Progress',
    widgets: 'Widget Progress di Layar Utama iPhone',
    habits: 'Pelacak minum air harian yang mulai dari nol setiap hari',
  },

  labels: {
    readMore: 'Semua fitur',
    lastUpdated: 'Terakhir diperbarui',
    version: 'Versi',
  },
};

export default content;
