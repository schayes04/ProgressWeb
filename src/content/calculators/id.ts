// Kalkulator gratis, Indonesian. Formal "Anda", and the same terms as the rest of
// the site: app Kemajuan (the app's Indonesian name, bare in titles), pelacak,
// target, nilai target, tenggat, laju, tindakan cepat. Debt
// methods keep the names Indonesian finance writing uses (snowball, avalanche),
// glossed once. Units and amounts are metric and in rupiah through the tokens.
// Search terms: kalkulator tabungan, target tabungan, kalkulator utang, metode
// snowball, target membaca, kebutuhan air minum per hari, target berat badan.

import type { CalculatorsContent } from '../types';

const content: CalculatorsContent = {
  hub: {
    meta: {
      title: 'Kalkulator Target Gratis: Tabungan, Utang & Lainnya | Kemajuan',
      description: 'Kalkulator gratis untuk target Anda: berapa yang harus ditabung, kapan bebas utang, halaman per hari, jarak lari mingguan, kebutuhan air, dan berat badan target.',
    },
    name: 'Kalkulator',
    h1: 'Kalkulator target gratis',
    intro: 'Ubah target menjadi rencana. Setiap kalkulator menghitung apa yang dibutuhkan per bulan, minggu, atau hari, dan menunjukkan cara melacaknya di app Kemajuan.',
    resolutionsTitle: 'Sedang merencanakan resolusi tahun baru?',
    resolutionsBody: 'Setiap kalkulator punya template resolusi pasangannya, lengkap dengan nilai yang perlu dimasukkan ke app Kemajuan dan tips agar tetap konsisten.',
    resolutionsLink: 'Lihat template resolusi',
    ctaTitle: 'Capai target Anda dengan app Kemajuan',
    ctaBody: 'App Kemajuan untuk iPhone, iPad, dan Mac.',
  },

  fromResolutions: {
    title: 'Hitung angka Anda sendiri',
    body: 'Kalkulator gratis untuk menabung, melunasi utang, membaca, lari, minum air, dan mencapai berat badan target.',
  },

  savings: {
    meta: {
      title: 'Kalkulator Tabungan: Berapa Harus Ditabung per Bulan? | Kemajuan',
      description: 'Hitung berapa yang harus ditabung per bulan, minggu, dan hari agar target tabungan tercapai tepat waktu, dengan atau tanpa bunga. Lalu lacak di app Kemajuan.',
    },
    name: 'Kalkulator target tabungan',
    card: 'Berapa yang harus ditabung per bulan untuk mencapai target tepat waktu',
    h1: 'Kalkulator target tabungan',
    intro: 'Masukkan berapa yang ingin Anda tabung dan kapan Anda membutuhkannya. Lihat apa yang dibutuhkan per bulan, minggu, dan hari, lalu buat pelacak untuk mencapainya.',
    templateCta: 'Hitung rencana tabungan Anda sendiri dengan kalkulator',
    trackBody: 'Tambahkan pelacak dengan nilai-nilai ini. App Kemajuan menunjukkan berapa yang perlu disisihkan setiap hari, memperbaruinya setiap kali Anda mencatat setoran, dan memberi tahu apakah Anda di jalur yang tepat.',
    howTitle: 'Cara kerja kalkulator',
    how: [
      'Kalkulator mengambil sisa yang perlu ditabung, yaitu target Anda dikurangi yang sudah ditabung, lalu membaginya ke waktu yang tersisa hingga tanggal target. Menabung {money:5000} dari {date:01-01} hingga {date:12-31} berarti sekitar {money:417} per bulan, {money:96} per minggu, atau {money:14} per hari.',
      'Jika Anda memasukkan suku bunga, kalkulator menganggap bunga dibayarkan setiap bulan dan tetap di rekening, jadi setoran Anda bisa sedikit lebih kecil. Jumlahnya dibulatkan ke atas agar Anda selesai tepat waktu.',
    ],
    faq: [
      { q: 'Berapa yang sebaiknya saya tabung setiap bulan?', a: 'Kurangi target Anda dengan yang sudah ditabung, lalu bagi dengan jumlah bulan yang tersisa. Kalkulator ini menghitungnya untuk Anda, dan juga menampilkan jumlah per minggu dan per hari, yang mungkin terasa lebih ringan.' },
      { q: 'Bagaimana cara menabung {money:5000} dalam setahun?', a: 'Sisihkan sekitar {money:417} per bulan, {money:96} per minggu, atau {money:14} per hari. Transfer otomatis setiap gajian menjadikan menabung sebagai kebiasaan, dan pelacak di app Kemajuan menunjukkan apakah Anda lebih cepat atau tertinggal dari jadwal.' },
      { q: 'Bagaimana jika saya mulai terlambat atau melewatkan satu bulan?', a: 'Ubah tanggal mulai, dan kalkulator menghitung jumlah baru dari waktu yang tersisa. Di app Kemajuan, laju harian diperbarui setiap kali Anda mencatat, jadi Anda selalu tahu apa yang dibutuhkan untuk mengejar.' },
    ],
    fields: {
      goal: 'Target tabungan',
      saved: 'Sudah ditabung',
      rate: 'Suku bunga',
      rateHint: 'Suku bunga per tahun (p.a.) rekening tabungan Anda.',
    },
    out: {
      label: 'Tabung per bulan',
      sentence: 'Tabung {month} per bulan, mulai {start}, untuk mencapai {goal} pada {due}.',
      interest: 'Bunga yang didapat',
      done: 'Anda sudah menabung {goal}. Saatnya target yang lebih besar?',
    },
  },

  debt: {
    meta: {
      title: 'Kalkulator Pelunasan Utang: Snowball vs Avalanche | Kemajuan',
      description: 'Bandingkan metode snowball dan avalanche: lihat kapan Anda bebas utang, berapa total bunga yang dibayar, dan utang mana yang sebaiknya dilunasi lebih dulu.',
    },
    name: 'Kalkulator pelunasan utang',
    card: 'Snowball atau avalanche: kapan Anda bebas utang',
    h1: 'Kalkulator pelunasan utang: snowball vs avalanche',
    intro: 'Masukkan daftar utang Anda dan berapa yang bisa Anda bayar setiap bulan. Lihat kapan Anda bebas utang dengan setiap metode, berapa bunga yang Anda bayar, dan utang mana yang dilunasi lebih dulu.',
    templateCta: 'Bandingkan snowball dan avalanche dengan kalkulator pelunasan utang',
    trackBody: 'Tambahkan pelacak dengan nilai-nilai ini dan catat setiap pembayaran saat Anda melakukannya. App Kemajuan menunjukkan sejauh mana kemajuan Anda dan apakah Anda di jalur yang tepat untuk bebas utang tepat waktu. Lebih suka memantau setiap utang secara terpisah? Tambahkan satu pelacak per utang dan kelompokkan dalam satu kategori.',
    howTitle: 'Snowball atau avalanche?',
    how: [
      'Kedua metode membayar cicilan minimum setiap utang dan mengarahkan sisa anggaran bulanan Anda ke satu utang pada satu waktu. Setelah utang itu lunas, pembayarannya dialihkan ke utang berikutnya, jadi Anda membayar jumlah yang sama setiap bulan sampai bebas utang.',
      'Metode snowball (bola salju) melunasi saldo terkecil lebih dulu. Utang pertama Anda lunas lebih cepat, dan kemenangan cepat itu membantu banyak orang tetap semangat. Metode avalanche (longsoran) melunasi suku bunga tertinggi lebih dulu, jadi total bunga yang Anda bayar lebih kecil.',
      'Kalkulator menambahkan bunga setiap utang per bulan dan menganggap Anda tidak menambah utang baru. Angka persis dari bank atau pemberi pinjaman Anda mungkin sedikit berbeda.',
    ],
    faq: [
      { q: 'Apa itu metode debt snowball?', a: 'Anda membayar cicilan minimum setiap utang dan mengarahkan uang lebih ke saldo terkecil. Setelah lunas, pembayarannya dialihkan ke saldo terkecil berikutnya, jadi pembayaran Anda terus membesar seperti bola salju.' },
      { q: 'Apa itu metode debt avalanche?', a: 'Anda membayar cicilan minimum setiap utang dan mengarahkan uang lebih ke utang dengan suku bunga tertinggi. Total bunganya paling kecil, karena utang yang paling mahal dilunasi lebih dulu.' },
      { q: 'Metode mana yang lebih baik?', a: 'Dengan metode avalanche, bunga yang Anda bayar sama atau lebih kecil. Metode snowball memberi kemenangan lebih cepat. Metode terbaik adalah yang bisa Anda jalani dengan konsisten, jadi jika selisih bunganya kecil, kemenangan awal mungkin sepadan.' },
    ],
    fields: {
      debts: 'Utang Anda',
      name: 'Nama',
      balance: 'Saldo',
      rate: 'Suku bunga',
      minimum: 'Cicilan minimum',
      samples: ['Kartu kredit', 'Kredit mobil', 'Pinjaman pribadi'],
      newName: 'Utang {n}',
      add: 'Tambah utang',
      remove: 'Hapus {name}',
      extra: 'Pembayaran tambahan per bulan',
      extraHint: 'Di luar cicilan minimum Anda.',
    },
    out: {
      budget: 'Anda membayar total {amount} per bulan.',
      snowball: 'Snowball',
      snowballHint: 'Saldo terkecil dulu',
      avalanche: 'Avalanche',
      avalancheHint: 'Suku bunga tertinggi dulu',
      debtFree: 'Bebas utang',
      time: 'Waktu',
      interest: 'Total bunga',
      first: 'Utang pertama lunas',
      order: 'Urutan',
      saves: 'Metode avalanche menghemat {amount} bunga.',
      sooner: 'Metode snowball melunasi utang pertama Anda {time} lebih cepat.',
      same: 'Kedua metode melunasi utang ini dalam urutan yang sama, jadi hasilnya sama.',
      never: 'Pembayaran ini tidak menutup bunganya, jadi saldo terus bertambah. Naikkan pembayaran tambahan atau cicilan minimumnya.',
      tooLong: 'Dengan pembayaran ini, pelunasan butuh lebih dari 50 tahun. Coba pembayaran tambahan yang lebih besar.',
      incomplete: 'Masukkan saldo, suku bunga, dan cicilan minimum untuk setiap utang.',
    },
  },

  reading: {
    meta: {
      title: 'Kalkulator Target Membaca: Berapa Halaman Sehari? | Kemajuan',
      description: 'Cari tahu berapa halaman sehari yang perlu dibaca untuk mencapai target membaca Anda, entah 12, 24, atau 52 buku tahun ini, dan berapa lama waktunya setiap hari.',
    },
    name: 'Kalkulator target membaca',
    card: 'Halaman per hari untuk mencapai target buku',
    h1: 'Kalkulator target membaca',
    intro: 'Masukkan berapa buku yang ingin Anda baca dan kapan tenggatnya. Lihat berapa halaman sehari yang dibutuhkan, berapa lama waktunya, dan seberapa sering Anda menamatkan satu buku.',
    templateCta: 'Hitung halaman harian Anda dengan kalkulator target membaca',
    trackBody: 'Tambahkan pelacak dengan nilai-nilai ini dan ketuk tindakan cepat setiap kali Anda menamatkan buku. App Kemajuan menunjukkan apakah Anda lebih cepat dari target membaca atau perlu mempercepat langkah.',
    howTitle: 'Cara kerja kalkulator',
    how: [
      'Kalkulator mengalikan sisa buku dengan rata-rata tebalnya, lalu membagi jumlah halaman dengan sisa hari hingga tanggal target. Membaca 24 buku setebal 300 halaman dalam setahun berarti {n:7200} halaman, atau sekitar 20 halaman sehari.',
      'Waktu membaca dihitung dari kecepatan membaca Anda. Kecepatan 40 halaman per jam tergolong santai untuk novel pada umumnya; hitung waktu Anda selama sepuluh menit untuk mengetahui kecepatan Anda sendiri.',
    ],
    faq: [
      { q: 'Berapa halaman sehari untuk membaca 52 buku setahun?', a: 'Sekitar 43 halaman sehari, jika rata-rata buku Anda setebal 300 halaman. Dengan kecepatan 40 halaman per jam, itu sedikit lebih dari satu jam sehari.' },
      { q: 'Berapa buku yang bisa saya baca dalam setahun?', a: 'Membaca 20 halaman sehari berarti sekitar 24 buku setebal 300 halaman setahun. Sepuluh halaman sehari berarti sekitar 12 buku.' },
      { q: 'Apakah buku audio dihitung?', a: 'Ini target Anda, jadi Anda yang memutuskan. Banyak pembaca menghitungnya. Catat di pelacak yang sama, atau tambahkan pelacak kedua khusus untuk mendengarkan.' },
    ],
    fields: {
      books: 'Buku yang ingin dibaca',
      pages: 'Halaman per buku',
      read: 'Buku yang sudah dibaca',
      speed: 'Kecepatan membaca',
      speedHint: 'Halaman per jam.',
    },
    out: {
      label: 'Baca setiap hari',
      sentence: 'Baca {pages} sehari untuk menamatkan {books} pada {due}.',
      minutes: 'Waktu membaca per hari',
      month: 'Buku per bulan',
      everyBook: 'Satu buku setiap',
      done: 'Anda sudah membaca {books}. Saatnya target yang lebih besar?',
    },
  },

  running: {
    meta: {
      title: 'Kalkulator Target Lari: Rencanakan Jarak Tahunan | Kemajuan',
      description: 'Ubah target lari tahunan, misalnya {distance:1000}, menjadi jarak per minggu dan per sesi lari, dengan rencana untuk meningkatkannya secara aman.',
    },
    name: 'Kalkulator target lari',
    card: 'Jarak mingguan untuk target lari tahunan',
    h1: 'Kalkulator target lari',
    intro: 'Masukkan target jarak dan seberapa sering Anda lari. Lihat seberapa jauh Anda perlu lari setiap minggu dan setiap sesi, serta cara meningkatkannya secara bertahap.',
    templateCta: 'Rencanakan jarak mingguan dengan kalkulator target lari',
    trackBody: 'Tambahkan pelacak dengan nilai-nilai ini dan catat setiap lari dengan tindakan cepat. App Kemajuan menunjukkan laju Anda dan apakah Anda di jalur yang tepat untuk selesai tepat waktu.',
    howTitle: 'Cara kerja kalkulator',
    how: [
      'Kalkulator membagi sisa jarak dengan jumlah minggu hingga tanggal target, lalu dengan jumlah lari Anda per minggu. Lari {distance:1000} dalam setahun berarti sekitar {distance:19.2} per minggu, atau {distance:6.4} per sesi jika Anda lari tiga kali seminggu.',
      'Saat ini lari Anda masih lebih pendek? Masukkan jarak mingguan Anda sekarang untuk mendapatkan rencana peningkatan. Banyak pelatih menyarankan kenaikan tidak lebih dari sekitar 10% per minggu, jadi rencananya naik dengan laju itu, lalu bertahan di jarak mingguan yang tetap membawa Anda selesai tepat waktu.',
    ],
    faq: [
      { q: 'Berapa jarak per minggu untuk {distance:1000} setahun?', a: 'Sekitar {distance:19.2} per minggu, atau {distance:2.7} per hari. Tiga kali lari seminggu, masing-masing sekitar {distance:6.4}, sudah cukup untuk mencapainya.' },
      { q: 'Seberapa cepat saya boleh menambah jarak mingguan?', a: 'Pedoman yang umum adalah tidak lebih dari sekitar 10% per minggu, dengan satu minggu yang lebih ringan setiap beberapa minggu. Tingkatkan perlahan, dan dengarkan tubuh Anda.' },
      { q: 'Apakah jalan kaki dihitung untuk target lari?', a: 'Ini target Anda, jadi Anda yang memutuskan. Jalan kaki, mendaki, dan lari di treadmill bisa dihitung. Tentukan dari awal apa saja yang dimasukkan, dan catat di pelacak yang sama.' },
    ],
    fields: {
      goal: 'Target jarak',
      done: 'Sudah ditempuh',
      runs: 'Lari per minggu',
      now: 'Jarak lari mingguan Anda saat ini',
      nowHint: 'Untuk rencana yang naik bertahap hingga target Anda.',
    },
    out: {
      label: 'Lari setiap minggu',
      sentence: 'Lari {week} per minggu untuk menempuh {goal} pada {due}.',
      perRun: 'Setiap sesi',
      ramp: 'Saat ini lari {now} per minggu? Tambah sekitar 10% setiap minggu, dan Anda akan mencapai {target} per minggu pada {date}. Pertahankan di angka itu, dan Anda akan selesai tepat waktu.',
      rampTooShort: 'Menambah 10% per minggu dari {now} tidak akan cukup untuk mencapai target pada {due}. Coba tanggal yang lebih lambat atau jarak yang lebih pendek.',
      already: 'Dengan {now} per minggu, lari Anda sudah cukup untuk selesai tepat waktu.',
      done: 'Anda sudah lari sejauh {goal}. Saatnya target yang lebih besar?',
    },
    tracker: { mile: 'Mil Lari', kilometer: 'Kilometer Lari' },
  },

  water: {
    meta: {
      title: 'Kalkulator Kebutuhan Air Minum: Berapa Liter Sehari? | Kemajuan',
      description: 'Perkirakan berapa banyak air yang perlu Anda minum sehari berdasarkan berat badan dan olahraga, serta berapa gelas jumlahnya. Lalu lacak di app Kemajuan.',
    },
    name: 'Kalkulator kebutuhan air',
    card: 'Berapa banyak air yang perlu diminum sehari',
    h1: 'Kalkulator kebutuhan air minum',
    intro: 'Masukkan berat badan dan seberapa banyak Anda berolahraga. Lihat perkiraan berapa banyak air yang perlu diminum setiap hari, dan berapa gelas jumlahnya.',
    templateCta: 'Temukan target harian Anda dengan kalkulator kebutuhan air',
    trackBody: 'Tambahkan pelacak dengan nilai-nilai ini. Pelacak mulai dari nol setiap pagi, dan tindakan cepat atau widget mencatat setiap gelas dengan sekali ketuk.',
    howTitle: 'Cara kerja kalkulator',
    how: [
      'Kalkulator memakai patokan umum: sekitar 33 mL air untuk setiap kilogram berat badan. Lalu ditambah {volume:12|350} untuk setiap 30 menit olahraga, dan {volume:17|500} jika cuaca panas atau Anda banyak berkeringat.',
      'Sebagai perbandingan, [National Academies Amerika Serikat](https://www.nationalacademies.org/news/report-sets-dietary-intake-levels-for-water-salt-and-potassium-to-maintain-health-and-reduce-chronic-disease-risk) menyebut total kebutuhan air sekitar {volume:91|2700} sehari untuk perempuan dan {volume:125|3700} untuk laki-laki, sekitar 80% di antaranya dari minuman dan sisanya dari makanan.',
      'Ini perkiraan untuk orang dewasa yang sehat, bukan saran medis. Bagi kebanyakan orang, rasa haus adalah panduan yang baik. Jika Anda punya penyakit jantung atau ginjal, atau sedang hamil atau menyusui, tanyakan kepada dokter berapa yang tepat untuk Anda.',
    ],
    faq: [
      { q: 'Berapa banyak air yang sebaiknya saya minum sehari?', a: 'Tergantung ukuran tubuh, seberapa aktif Anda, dan cuaca. Perkiraan yang umum adalah sekitar 33 mL per kilogram berat badan: sekitar {volume:80|2300} untuk orang dengan berat {weight:160|70}, ditambah lebih banyak saat berolahraga.' },
      { q: 'Apakah kopi dan teh dihitung?', a: 'Ya. Air putih, susu, teh, dan kopi semuanya dihitung sebagai cairan yang Anda butuhkan, begitu pula air dalam makanan seperti buah, sayur, dan sup.' },
      { q: 'Bagaimana cara minum lebih banyak air?', a: 'Taruh botol di tempat yang terlihat, minum segelas setiap kali makan, dan catat setiap gelas di app Kemajuan. Melihat berapa gelas yang tersisa hari ini mendorong Anda untuk minum gelas berikutnya.' },
    ],
    fields: {
      weight: 'Berat badan Anda',
      exercise: 'Olahraga per hari',
      exerciseHint: 'Dalam menit.',
      hot: 'Tempat tinggal saya panas, atau saya banyak berkeringat',
      glass: 'Ukuran gelas',
    },
    out: {
      label: 'Minum setiap hari',
      sentence: 'Targetkan sekitar {total} sehari: {glasses} berukuran {size}.',
      base: 'Untuk berat badan Anda',
      exercise: 'Untuk olahraga',
      hot: 'Untuk cuaca panas',
      glasses: 'Gelas per hari',
      note: 'Perkiraan untuk orang dewasa yang sehat. Makanan juga memberi Anda air, dan rasa haus adalah panduan yang baik.',
    },
  },

  weight: {
    meta: {
      title: 'Kalkulator Target Berat Badan: Kapan Tercapai? | Kemajuan',
      description: 'Cari tahu kapan Anda mencapai berat badan target dengan laju yang stabil. Masukkan berat badan, target, dan laju mingguan, lalu lacak kemajuan Anda di app Kemajuan.',
    },
    name: 'Kalkulator target berat badan',
    card: 'Tanggal Anda mencapai berat badan target',
    h1: 'Kapan berat badan target saya tercapai?',
    intro: 'Masukkan berat badan saat ini, target Anda, dan laju mingguan. Lihat tanggal Anda mencapainya, lalu buat pelacak untuk memantau kemajuan Anda.',
    templateCta: 'Temukan tanggal target Anda dengan kalkulator target berat badan',
    trackBody: 'Tambahkan pelacak dengan nilai-nilai ini dan catat berat badan Anda seminggu sekali. App Kemajuan menunjukkan sejauh mana kemajuan Anda dan apakah Anda di jalur yang tepat untuk tanggal target.',
    howTitle: 'Cara kerja kalkulator',
    how: [
      'Kalkulator membagi berat badan yang ingin diturunkan dengan laju mingguan Anda untuk mendapatkan jumlah minggu, lalu menghitungnya dari tanggal mulai. Menurunkan {weight:20|10} dengan laju {weight:1|0.5} per minggu butuh 20 minggu, sekitar empat setengah bulan.',
      'Kemajuan nyata tidak berupa garis lurus. Berat badan naik turun dari hari ke hari, jadi timbang badan seminggu sekali, pada jam yang sama, dan perhatikan trennya.',
      'Layanan kesehatan seperti NHS (Inggris) dan CDC (Amerika Serikat) menyarankan penurunan sekitar 0,5–1 kg per minggu. Kalkulator ini bukan saran medis; bicarakan dengan dokter Anda tentang target dan laju yang tepat untuk Anda.',
    ],
    faq: [
      { q: 'Berapa lama waktu untuk menurunkan {weight:20|10}?', a: 'Dengan laju {weight:1|0.5} per minggu, sekitar 20 minggu, atau empat setengah bulan. Dengan laju {weight:2|1} per minggu, sekitar 10 minggu.' },
      { q: 'Bisakah dipakai untuk menaikkan berat badan?', a: 'Bisa. Masukkan target di atas berat badan Anda saat ini, dan kalkulator menunjukkan kapan Anda mencapainya dengan laju mingguan Anda.' },
      { q: 'Mengapa berat badan saya tidak turun setiap minggu?', a: 'Perubahan harian kadar air, garam, dan makanan bisa menyamarkan kemajuan Anda selama satu atau dua minggu. Lihat trennya selama sebulan; grafik di app Kemajuan menunjukkan ke mana arah Anda.' },
    ],
    fields: {
      current: 'Berat badan saat ini',
      goal: 'Berat badan target',
      pace: 'Laju',
      perWeek: '{amount} per minggu',
    },
    out: {
      label: 'Target Anda tercapai pada',
      sentence: 'Dengan laju {pace} per minggu, Anda akan mencapai {goal} pada {date}.',
      lose: 'Perlu turun',
      gain: 'Perlu naik',
      note: 'NHS dan CDC menyarankan sekitar 0,5–1 kg per minggu. Bicarakan dengan dokter Anda tentang target yang tepat untuk Anda.',
      same: 'Anda sudah berada di berat badan target.',
    },
  },

  labels: {
    kicker: 'Kalkulator gratis',
    start: 'Tanggal mulai',
    due: 'Tanggal target',
    unit: 'Satuan',
    optional: '(opsional)',
    resultTitle: 'Rencana Anda',
    trackTitle: 'Lacak di app Kemajuan',
    templateLink: 'Template resolusi: {name}',
    moreTitle: 'Kalkulator gratis lainnya',
    faqTitle: 'Pertanyaan',
    noscript: 'Kalkulator ini memerlukan JavaScript. Aktifkan JavaScript di browser Anda untuk melihat rencana Anda.',
    per: { month: 'Per bulan', week: 'Per minggu', day: 'Per hari' },
    timeLeft: 'Sisa waktu',
    dateOrder: 'Pilih tanggal target setelah tanggal mulai.',
    number: 'Masukkan angka di atas nol.',
    counts: {
      pages: { other: '{n} halaman' },
      books: { other: '{n} buku' },
      glasses: { other: '{n} gelas' },
    },
  },
};

export default content;
