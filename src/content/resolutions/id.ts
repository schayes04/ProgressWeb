// Resolusi tahun baru, Indonesian. Formal "Anda", as on the rest of the site. The
// app is in Indonesian as Kemajuan (“app Kemajuan” in a sentence), so the Add
// Tracker card uses the app's Indonesian words and copy quotes in-app labels as the
// app shows them (“Buku”, “Atur Ulang”, “Harian”, “Perbarui Nilai”). Search terms:
// resolusi tahun baru, target tabungan, tantangan menabung 52 minggu, melunasi
// utang, target membaca, habit tracker.

import type { ResolutionsContent } from '../types';

const content: ResolutionsContent = {
  hub: {
    meta: {
      title: 'Resolusi Tahun Baru {year}: Pelacak & Template | Kemajuan',
      description: 'Ubah resolusi {year} Anda menjadi target yang terlihat: nilai target, tenggat, dan laju untuk mencapainya. Ada template untuk menabung, membaca, lari, dan lainnya.',
    },
    name: 'Resolusi tahun baru',
    h1: 'Pelacak resolusi tahun baru yang membuat Anda bertahan sepanjang tahun',
    intro: 'Beri setiap resolusi angka dan tanggal. App Kemajuan menunjukkan sejauh mana kemajuan Anda, berapa yang perlu dicapai setiap hari, dan apakah Anda di jalur yang tepat untuk selesai pada {date:12-31}.',
    whyTitle: 'Mengapa resolusi memudar, dan bagaimana pelacakan membantu',
    whyBody: 'Kebanyakan resolusi tidak berakhir karena keputusan untuk berhenti. Resolusi memudar perlahan, satu hari terlewat demi satu hari, karena tidak ada yang menunjukkan bahwa Anda mulai tertinggal sampai rasanya sudah terlambat untuk mengejar. Dengan pelacakan, kemajuan Anda terlihat setiap hari.',
    benefits: [
      { title: 'Angka, bukan sekadar keinginan', body: '“Lebih banyak membaca” menjadi 24 buku hingga {date:12-31}. Target yang jelas memberi tahu Anda dengan pasti seperti apa “selesai” itu.' },
      { title: 'Laju hari ini', body: 'App Kemajuan menghitung berapa yang perlu Anda capai setiap hari agar selesai tepat waktu, dan memperbaruinya setiap kali Anda mencatat.' },
      { title: 'Selalu terlihat', body: 'Widget di Layar Utama dan Layar Terkunci menjaga resolusi Anda tetap di depan mata setiap hari.' },
    ],
    templatesTitle: 'Template resolusi',
    templatesIntro: 'Mulai dari target siap pakai, lengkap dengan nilai yang perlu dimasukkan ke app Kemajuan dan apa yang dibutuhkan setiap bulan, minggu, dan hari.',
    stepsTitle: 'Atur resolusi Anda dalam tiga langkah',
    steps: [
      { title: 'Pilih satu sampai tiga resolusi', body: 'Makin sedikit target, makin besar perhatian yang bisa Anda berikan. Mulailah dari yang paling penting tahun ini.' },
      { title: 'Tambahkan pelacak untuk masing-masing', body: 'Beri nilai target dan tenggat {date:12-31}, atau target harian atau mingguan yang mulai dari awal dengan sendirinya.' },
      { title: 'Catat sambil jalan', body: 'Ketuk tindakan cepat atau widget setiap kali ada kemajuan, dan cek laju Anda seminggu sekali.' },
    ],
    guideKicker: 'Panduan',
    guideTitle: 'Cara menepati resolusi tahun baru',
    guideBody: 'Delapan kebiasaan, didukung riset, yang membantu resolusi bertahan melewati bulan Januari.',
    guideLink: 'Baca panduannya',
    faqTitle: 'Pertanyaan',
    faq: [
      { q: 'Bagaimana cara melacak resolusi tahun baru?', a: 'Tambahkan pelacak di app Kemajuan untuk setiap resolusi. Beri nilai target, misalnya 24 buku atau {money:5000}, dan tenggat di akhir tahun. Catat setiap kemajuan, dan app ini menunjukkan sejauh mana Anda melangkah dan berapa yang masih perlu dicapai setiap hari.' },
      { q: 'Seperti apa resolusi tahun baru yang baik?', a: 'Resolusi yang bisa diukur. Alih-alih “lebih banyak menabung”, tentukan jumlah dan tanggalnya. Sebuah studi besar tentang resolusi juga menemukan bahwa target untuk memulai sesuatu lebih berhasil daripada target untuk berhenti melakukan sesuatu, jadi “jalan kaki setiap hari” lebih baik daripada “berhenti terlalu banyak duduk”.' },
      { q: 'Bagaimana jika saya tertinggal?', a: 'Teruskan saja. Laju harian Anda diperbarui setiap kali Anda mencatat, jadi Anda selalu tahu apa yang dibutuhkan untuk mengejar. Jika targetnya tidak lagi cocok dengan tahun Anda, ubah targetnya atau geser tenggatnya. Target kecil yang tuntas lebih baik daripada target besar yang ditinggalkan.' },
      { q: 'Bisakah saya melacak resolusi yang berulang setiap hari atau minggu?', a: 'Bisa. Pilih pengaturan ulang harian, mingguan, atau bulanan untuk pelacak, misalnya untuk 8 gelas air sehari atau 3 kali olahraga seminggu. Pelacak akan mulai dari awal dengan sendirinya dan menyimpan setiap periode sebelumnya di riwayat.' },
      { q: 'Apakah saya harus mulai pada {date:01-01}?', a: 'Tidak. Pelacak bisa dimulai pada hari apa pun, dan lajunya dihitung dari sisa hari yang Anda miliki. Mulai di pertengahan Januari, atau bahkan bulan Maret, sama baiknya.' },
    ],
    ctaTitle: 'Mulai resolusi {year} Anda',
    ctaBody: 'App Kemajuan untuk iPhone, iPad, dan Mac.',
  },

  guide: {
    meta: {
      title: 'Cara Menepati Resolusi Tahun Baru {year} | Kemajuan',
      description: 'Delapan cara berbasis riset agar resolusi tahun baru bertahan melewati Januari: buat terukur, rencanakan laju, lacak kemajuan, dan bangkit lagi saat tergelincir.',
    },
    name: 'Cara menepatinya',
    h1: 'Cara menepati resolusi tahun baru',
    intro: 'Dalam sebuah studi besar, 55% orang yang membuat resolusi tahun baru mengaku masih menepatinya setahun kemudian. Delapan kebiasaan ini membantu Anda menjadi salah satunya.',
    sections: [
      {
        title: 'Buat lebih sedikit resolusi',
        body: ['Setiap resolusi berebut waktu dan tekad yang sama. Pilih satu sampai tiga yang paling penting tahun ini dan curahkan seluruh perhatian Anda. Anda bisa menambah lagi setelah yang pertama menjadi kebiasaan.'],
      },
      {
        title: 'Mulai sesuatu, bukan berhenti dari sesuatu',
        body: ['Dalam studi terhadap lebih dari 1.000 orang, mereka yang resolusinya tentang memulai sesuatu lebih mungkin berhasil setelah setahun daripada mereka yang berusaha berhenti dari sesuatu: 59% berbanding 47% ([PLOS ONE, 2020](https://doi.org/10.1371/journal.pone.0234097)). “Jalan kaki setiap hari” lebih berhasil daripada “berhenti terlalu banyak duduk”.'],
      },
      {
        title: 'Ubah menjadi angka dan tanggal',
        body: ['“Jadi bugar” adalah keinginan. “150 kali olahraga hingga {date:12-31}” adalah target yang bisa Anda periksa. Nilai target memberi tahu seperti apa “selesai” itu, dan tanggalnya memberi tahu seberapa cepat Anda harus melangkah.'],
      },
      {
        title: 'Hitung lajunya',
        body: ['Bagi target dengan jumlah minggu atau hari yang Anda miliki. Menabung {money:5000} dalam setahun berarti sekitar {money:96} per minggu, dan membaca 24 buku berarti sekitar 20 halaman sehari. Angka harian atau mingguan jauh lebih mudah dijalankan daripada angka tahunan. App Kemajuan menghitungnya untuk Anda dan memperbaruinya setiap kali Anda mencatat.'],
      },
      {
        title: 'Lacak kemajuan Anda',
        body: ['Tinjauan atas 138 studi menemukan bahwa orang yang memantau kemajuannya lebih mungkin mencapai targetnya, dan efeknya lebih besar jika mereka menuliskan kemajuannya atau membagikannya ([Psychological Bulletin](https://www.apa.org/news/press/releases/2015/10/progress-goals)). Catat kemajuan begitu Anda membuatnya, selagi masih segar di ingatan.'],
      },
      {
        title: 'Rencanakan kapan dan di mana',
        body: ['Tentukan dengan tepat kapan Anda akan bertindak: “Setelah makan malam, saya akan membaca selama 20 menit.” Tinjauan atas 94 studi menemukan bahwa rencana jika-maka seperti ini berpengaruh sedang hingga besar terhadap pencapaian target ([Gollwitzer dan Sheeran, 2006](https://www.socmot.uni-konstanz.de/publications/implementation-intentions-and-goal-achievement-meta-analysis-effects-and-processes)). Pengingat pada jam itu juga membantu.'],
      },
      {
        title: 'Taruh di tempat yang terlihat',
        body: ['Jauh di mata, jauh di hati. Taruh pelacak Anda di widget di Layar Utama atau Layar Terkunci, agar Anda melihat kemajuan Anda setiap kali mengambil ponsel.'],
      },
      {
        title: 'Bersiaplah tergelincir, dan rencanakan untuk bangkit',
        body: ['Semua orang pernah melewatkan satu hari. Yang penting adalah apa yang Anda lakukan setelahnya: usahakan jangan pernah melewatkan dua kali berturut-turut. Jika Anda tertinggal, laju Anda menunjukkan persis apa yang dibutuhkan untuk mengejar. Dan jika targetnya tidak lagi cocok dengan hidup Anda, ubah nilai target atau tanggalnya alih-alih menyerah.'],
      },
    ],
    templatesTitle: 'Mulai dengan template',
  },

  templates: {
    savings: {
      meta: {
        title: 'Target Tabungan: Menabung {money:5000} pada {year} | Kemajuan',
        description: 'Template resolusi menabung: {money:5000} pada {year}, sekitar {money:96} per minggu. Lihat rencananya, atur di app Kemajuan, dan saksikan tabungan Anda tumbuh.',
      },
      name: 'Menabung',
      card: 'Menabung {money:5000} hingga akhir tahun',
      h1: 'Menabung {money:5000} pada {year}',
      intro: 'Target tabungan termasuk resolusi yang paling mudah dilacak, karena setiap setoran adalah angka. Berikut cara mengaturnya, dan apa yang dibutuhkan setiap bulan, minggu, dan hari.',
      setup: 'Tambahkan pelacak dalam mata uang Anda dengan nilai target {money:5000} dan tenggat {date:12-31}. App Kemajuan lalu menunjukkan berapa yang perlu Anda sisihkan setiap hari untuk mencapainya, dan dua tindakan cepat mencatat setoran dengan sekali ketuk.',
      pace: [
        { label: 'Per bulan', value: '{money:417}' },
        { label: 'Per minggu', value: '{money:96}' },
        { label: 'Per hari', value: '{money:14}' },
      ],
      paceNote: 'Mulai setelah {date:01-01}? App Kemajuan menghitung lajunya dari sisa hari yang Anda miliki.',
      tips: [
        { title: 'Bayar diri sendiri lebih dulu', body: 'Atur transfer otomatis ke tabungan setiap gajian, lalu catat di app Kemajuan pada hari yang sama.' },
        { title: 'Catat kemenangan kecil', body: 'Uang yang batal Anda habiskan untuk belanja impulsif juga dihitung. Pindahkan ke tabungan dan catat.' },
        { title: 'Beri nama sesuai alasannya', body: 'Namai pelacak sesuai tujuannya, seperti Dana Darurat atau Dana Mudik. Target yang punya tujuan lebih mudah dipertahankan.' },
      ],
      variant: { title: 'Coba tantangan menabung 52 minggu', body: 'Tabung {money:1} di minggu pertama, {money:2} di minggu kedua, dan seterusnya, hingga {money:52} di minggu ke-52. Atur nilai target ke totalnya, {money:1378}, dan catat jumlah setiap minggu saat Anda menabungnya.' },
    },
    debt: {
      meta: {
        title: 'Pelunasan Utang: Lunasi {money:6000} pada {year} | Kemajuan',
        description: 'Template resolusi melunasi utang: lunasi {money:6000} pada {year} dengan {money:500} per bulan. Catat setiap pembayaran dan lihat kapan Anda bebas utang.',
      },
      name: 'Melunasi utang',
      card: 'Lunasi utang {money:6000} dalam setahun',
      h1: 'Lunasi utang {money:6000} pada {year}',
      intro: 'Melihat sisa utang menyusut adalah salah satu penyemangat terbaik. Lacak berapa yang sudah Anda lunasi, dan setiap pembayaran mendorong kemajuan Anda.',
      setup: 'Tambahkan pelacak yang menghitung naik dari {money:0} ke jumlah yang ingin Anda lunasi, dengan tenggat {date:12-31}, dan catat setiap pembayaran saat Anda melakukannya. Lebih suka melihat saldonya turun? Atur nilai awal ke jumlah utang Anda dan nilai target ke {money:0}.',
      pace: [
        { label: 'Per bulan', value: '{money:500}' },
        { label: 'Per minggu', value: '{money:115}' },
        { label: 'Per hari', value: '{money:16}' },
      ],
      paceNote: 'Membayar lebih dari cicilan minimum? Catat juga kelebihannya, dan lihat tanggal selesai Anda makin dekat.',
      tips: [
        { title: 'Pilih metode', body: 'Lunasi saldo terkecil lebih dulu untuk kemenangan cepat (metode snowball atau bola salju), atau suku bunga tertinggi lebih dulu agar total bunganya lebih kecil (metode avalanche).' },
        { title: 'Satu pelacak per utang', body: 'Lacak setiap kartu atau pinjaman secara terpisah, lalu kelompokkan dalam satu kategori untuk melihat semuanya sekaligus.' },
        { title: 'Catat pembayaran saat gajian', body: 'Pengingat bulanan di hari gajian menjaga kebiasaan ini tetap berjalan.' },
      ],
      variant: { title: 'Bebas utang sebelum tanggal tertentu', body: 'Punya tanggal yang ingin dikejar, seperti sebelum pindah rumah atau menikah? Jadikan itu tenggatnya, dan app Kemajuan menunjukkan berapa yang perlu Anda bayar setiap hari untuk mencapainya.' },
    },
    reading: {
      meta: {
        title: 'Target Membaca: Baca 24 Buku pada {year} | Kemajuan',
        description: 'Template resolusi membaca: 24 buku pada {year}, dua buku sebulan. Lacak setiap buku, lihat laju Anda, dan ketahui apakah target membaca Anda akan tercapai.',
      },
      name: 'Membaca lebih banyak',
      card: 'Baca 24 buku tahun ini',
      h1: 'Baca 24 buku pada {year}',
      intro: 'Dua buku sebulan berarti 24 buku di akhir tahun. Lacak setiap buku yang Anda selesaikan, dan lihat apakah Anda lebih cepat dari target membaca atau perlu mempercepat langkah.',
      setup: 'Tambahkan pelacak dengan satuan “Buku”, nilai target 24, dan tenggat {date:12-31}. Ketuk tindakan cepat setiap kali Anda menyelesaikan buku. Lebih suka menghitung halaman? Pilih “Halaman” sebagai satuannya.',
      pace: [
        { label: 'Per bulan', value: '2 buku' },
        { label: 'Per minggu', value: 'Sekitar 140 halaman' },
        { label: 'Per hari', value: 'Sekitar 20 halaman' },
      ],
      paceNote: 'Jumlah halaman dihitung untuk buku setebal sekitar 300 halaman.',
      tips: [
        { title: 'Membaca di jam yang sama setiap hari', body: 'Sepuluh halaman sambil minum kopi pagi atau sebelum tidur bisa jadi satu buku sebulan.' },
        { title: 'Siapkan buku berikutnya', body: 'Pilih bacaan berikutnya sebelum buku yang sekarang selesai, agar tidak ada jeda di antara buku.' },
        { title: 'Buku audio juga dihitung', body: 'Mendengarkan juga dihitung. Begitu pula buku tipis yang membuat Anda kembali terbiasa membaca.' },
      ],
      variant: { title: 'Jadikan kebiasaan harian', body: 'Pilih “Halaman” sebagai satuan, atur nilai target 20, dan pilih “Harian” di “Atur Ulang”. Pelacak akan mulai dari nol setiap pagi.' },
    },
    running: {
      meta: {
        title: 'Target Lari: {distance:1000} pada {year} | Kemajuan',
        description: 'Template resolusi lari: {distance:1000} pada {year}, sekitar {distance:19.2} per minggu. Catat setiap lari, lihat laju Anda, dan ketahui kapan Anda akan selesai.',
      },
      name: 'Lebih sering lari',
      card: 'Lari {distance:1000} dalam setahun',
      h1: 'Lari {distance:1000} pada {year}',
      intro: '{distance:1000} dalam setahun terdengar banyak. Jika dipecah, jumlahnya sekitar {distance:19.2} per minggu, atau tiga sampai empat kali lari santai. Begini cara melacaknya.',
      setup: 'Tambahkan pelacak jarak dengan nilai target {distance:1000} dan tenggat {date:12-31}. Catat setiap lari dengan tindakan cepat untuk jarak yang biasa Anda tempuh, atau ketik angka persisnya.',
      pace: [
        { label: 'Per bulan', value: '{distance:83.3}' },
        { label: 'Per minggu', value: '{distance:19.2}' },
        { label: 'Per hari', value: '{distance:2.7}' },
      ],
      paceNote: 'Kebanyakan orang tidak lari setiap hari, jadi perhatikan angka mingguannya, dan biarkan proyeksi memberi tahu apakah Anda di jalur yang tepat.',
      tips: [
        { title: 'Tingkatkan perlahan', body: 'Banyak pelatih menyarankan agar jarak mingguan dinaikkan tidak lebih dari sekitar 10% setiap kali.' },
        { title: 'Tentukan apa yang dihitung', body: 'Jalan kaki, mendaki, dan lari di treadmill bisa dihitung untuk target jarak. Tentukan dari awal apa saja yang Anda masukkan.' },
        { title: 'Siapkan cadangan untuk minggu yang sepi', body: 'Liburan dan flu pasti datang. Sedikit tambahan di minggu-minggu yang lancar membuat Anda tetap unggul saat perlu istirahat.' },
      ],
      variant: { title: 'Hitung jumlah larinya saja', body: 'Baru mulai? Hitung jumlah lari, bukan jaraknya: pilih “Latihan” sebagai satuan dengan nilai target 150, sekitar tiga kali seminggu.' },
    },
    water: {
      meta: {
        title: 'Pelacak Minum Air: Minum 8 Gelas Sehari | Kemajuan',
        description: 'Template resolusi minum air: 8 gelas sehari dengan pelacak yang mulai dari nol setiap pagi. Catat satu gelas dengan sekali ketuk dari widget atau app.',
      },
      name: 'Minum lebih banyak air',
      card: '8 gelas sehari, setiap hari',
      h1: 'Minum 8 gelas air sehari',
      intro: 'Minum lebih banyak air adalah resolusi yang bisa Anda menangkan setiap hari. Pelacak yang diatur ulang setiap pagi memberi target baru, dan sekali ketuk mencatat setiap gelas.',
      setup: 'Tambahkan pelacak dengan satuan “Gelas” dan nilai target 8, lalu pilih “Harian” di “Atur Ulang”. Dengan tindakan cepat untuk satu dan dua gelas, ditambah widget di Layar Utama, setiap gelas tercatat dengan sekali ketuk.',
      pace: [
        { label: 'Per hari', value: '8 gelas' },
        { label: 'Per minggu', value: '56 gelas' },
        { label: 'Dalam setahun', value: '{n:2920} gelas' },
      ],
      paceNote: 'Delapan gelas adalah target yang umum, bukan aturan baku. Kebutuhan setiap orang berbeda, jadi pilih angka yang cocok untuk Anda.',
      tips: [
        { title: 'Taruh botol di tempat yang terlihat', body: 'Botol penuh di meja adalah pengingat paling mudah.' },
        { title: 'Kaitkan dengan kebiasaan yang sudah ada', body: 'Segelas saat bangun tidur, segelas setiap kali makan, dan segelas lagi saat tiba di rumah sudah membawa Anda hampir sampai.' },
        { title: 'Pasang pengingat', body: 'Pengingat di sore hari menyelamatkan hari-hari saat Anda lupa.' },
      ],
      variant: { title: 'Hitung botol saja', body: 'Minum dari botol? Buat satuan sendiri, seperti “Botol”, dan atur nilai target sesuai jumlah yang ingin Anda minum setiap hari.' },
    },
    weight: {
      meta: {
        title: 'Pelacak Berat Badan: Turun {weight:15|7} dalam 6 Bulan | Kemajuan',
        description: 'Template resolusi menurunkan berat badan: turun {weight:15|7} hingga {date:06-30} dengan laju stabil. Catat berat badan Anda dan lihat apakah target Anda akan tercapai.',
      },
      name: 'Menurunkan berat badan',
      card: 'Turun {weight:15|7} dalam enam bulan',
      h1: 'Turun {weight:15|7} dalam enam bulan',
      intro: 'Target berat badan paling berhasil dengan laju yang stabil. Catat berat badan Anda seminggu sekali, dan app Kemajuan menunjukkan sejauh mana kemajuan Anda dan apakah Anda di jalur yang tepat untuk tanggal target.',
      setup: 'Atur nilai awal ke berat badan Anda hari ini dan nilai target ke berat badan yang Anda tuju. Nilai targetnya lebih rendah, jadi pelacak menghitung mundur. Beri tenggat {date:06-30}, dan catat setiap penimbangan dengan “Perbarui Nilai”.',
      pace: [
        { label: 'Dalam enam bulan', value: '{weight:15|7}' },
        { label: 'Per bulan', value: '{weight:2.5|1.2}' },
        { label: 'Per minggu', value: '{weight:0.6|0.3}' },
      ],
      paceNote: 'Layanan kesehatan seperti NHS (Inggris) dan CDC (Amerika Serikat) menyarankan laju bertahap sekitar 0,5–1 kg per minggu. Bicarakan dengan dokter Anda tentang target yang tepat untuk Anda.',
      tips: [
        { title: 'Menimbang di hari yang sama setiap minggu', body: 'Berat badan naik turun dari hari ke hari. Menimbang seminggu sekali, pada jam yang sama, menunjukkan tren yang sebenarnya.' },
        { title: 'Perhatikan trennya, bukan harinya', body: 'Grafik di halaman pelacak menunjukkan ke mana arah Anda, dan itu lebih penting daripada satu entri mana pun.' },
        { title: 'Lacak kebiasaannya juga', body: 'Tambahkan pelacak untuk hal-hal yang membawa Anda ke sana, seperti olahraga per minggu atau langkah per hari.' },
      ],
      variant: { title: 'Lacak apa yang Anda lakukan', body: 'Jika timbangan tidak memotivasi Anda, lacak kebiasaan Anda: olahraga per minggu, langkah per hari, atau berapa kali masak di rumah per minggu, masing-masing dengan pengaturan ulangnya sendiri.' },
    },
    habits: {
      meta: {
        title: 'Habit Tracker: Olahraga 3 Kali Seminggu pada {year} | Kemajuan',
        description: 'Template pelacak kebiasaan: olahraga tiga kali seminggu, dengan target yang mulai dari nol tiap minggu. Cocok untuk kebiasaan apa pun, dari meditasi sampai piano.',
      },
      name: 'Membangun kebiasaan',
      card: 'Olahraga tiga kali seminggu',
      h1: 'Olahraga tiga kali seminggu',
      intro: 'Kebiasaan dibangun minggu demi minggu. Pelacak yang diatur ulang setiap minggu memberi target yang kecil dan jelas, dan riwayatnya menunjukkan setiap minggu Anda berhasil mencapainya.',
      setup: 'Tambahkan pelacak dengan satuan “Latihan” dan nilai target 3, lalu pilih “Mingguan” di “Atur Ulang”. Dengan tindakan cepat yang menambah satu, setiap sesi olahraga tercatat dengan sekali ketuk.',
      pace: [
        { label: 'Per minggu', value: '3 kali olahraga' },
        { label: 'Per bulan', value: 'Sekitar 13 kali olahraga' },
        { label: 'Dalam setahun', value: '156 kali olahraga' },
      ],
      paceNote: 'Total setiap minggu tetap tersimpan di riwayat pelacak, jadi Anda bisa melihat kembali minggu demi minggu selama setahun penuh.',
      tips: [
        { title: 'Mulai lebih kecil dari yang Anda kira', body: 'Dua kali olahraga seminggu yang tidak pernah terlewat lebih baik daripada lima kali yang tidak bisa Anda pertahankan. Naikkan targetnya setelah terasa mudah.' },
        { title: 'Masukkan ke kalender', body: 'Pilih hari dan jamnya, lalu pasang pengingat untuk waktu tersebut.' },
        { title: 'Jangan pernah absen dua kali', body: 'Sekali absen hanyalah gangguan kecil. Lakukan sesi berikutnya, dan kebiasaan Anda tetap di jalur.' },
      ],
      variant: { title: 'Kebiasaan apa pun bisa begini', body: 'Berlatih alat musik 150 menit seminggu, meditasi 10 menit sehari, atau belajar bahasa 5 hari seminggu. Pilih satuan, nilai target, dan seberapa sering pelacak diatur ulang.' },
    },
  },

  labels: {
    kicker: 'Template resolusi',
    setupTitle: 'Atur di app Kemajuan',
    paceTitle: 'Yang dibutuhkan',
    tipsTitle: 'Tips agar tetap konsisten',
    moreTitle: 'Template resolusi lainnya',
    guideLink: 'Cara menepati resolusi Anda',
  },

  // The app's own Indonesian words (Localizable.xcstrings), so the card reads like
  // the Add Tracker screen.
  app: {
    addTracker: 'Tambah Pelacak',
    name: 'Nama',
    unit: 'Satuan',
    initialValue: 'Nilai Awal',
    targetValue: 'Nilai Target',
    dueDate: 'Tenggat',
    start: 'Mulai',
    resets: 'Atur Ulang',
    daily: 'Harian',
    weekly: 'Mingguan',
    quickActions: 'Tindakan Cepat',
    addAmount: 'Tambah {amount}',
    units: { books: 'Buku', glasses: 'Gelas', workouts: 'Latihan', mile: 'mi', kilometer: 'km', pound: 'lb', kilogram: 'kg' },
    trackers: { savings: 'Tabungan', debt: 'Pelunasan Utang', books: 'Buku Dibaca', water: 'Air Minum', workouts: 'Latihan' },
  },
};

export default content;
