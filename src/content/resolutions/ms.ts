// Azam tahun baharu, Malay (Malaysia). "anda", as on the rest of the site. The
// app is in Malay as Kemajuan (“apl Kemajuan” in a sentence), so the Add Tracker
// card uses the app's Malay words and copy quotes in-app labels as the app shows
// them (“Buku”, “Reset”, “Harian”, “Kemas Kini Nilai”). Search terms: azam tahun
// baharu, sasaran simpanan, cabaran simpanan 52 minggu, langsaikan hutang, sasaran
// membaca, penjejak tabiat.

import type { ResolutionsContent } from '../types';

const content: ResolutionsContent = {
  hub: {
    meta: {
      title: 'Azam Tahun Baharu {year}: Penjejak & Templat | Kemajuan',
      description: 'Jadikan azam {year} anda matlamat yang boleh dilihat: sasaran, tarikh akhir dan kadar untuk mencapainya. Templat untuk menabung, membaca, berlari dan banyak lagi.',
    },
    name: 'Azam tahun baharu',
    h1: 'Penjejak azam tahun baharu yang membantu anda kekal bersemangat sepanjang tahun',
    intro: 'Berikan setiap azam satu angka dan tarikh. Apl Kemajuan menunjukkan sejauh mana kemajuan anda, berapa banyak yang perlu dibuat setiap hari, dan sama ada anda di landasan yang betul untuk selesai menjelang {date:12-31}.',
    whyTitle: 'Mengapa azam semakin pudar, dan bagaimana penjejakan membantu',
    whyBody: 'Kebanyakan azam tidak berakhir dengan keputusan untuk berhenti. Azam pudar sedikit demi sedikit, beberapa hari terlepas setiap kali, kerana tiada apa-apa yang menunjukkan anda semakin ketinggalan sehingga terasa sudah terlambat untuk mengejar. Penjejakan meletakkan kemajuan anda di depan mata setiap hari.',
    benefits: [
      { title: 'Angka, bukan angan-angan', body: '“Banyakkan membaca” menjadi 24 buah buku menjelang {date:12-31}. Sasaran yang jelas memberitahu anda dengan tepat bagaimana rupa “selesai”.' },
      { title: 'Kadar hari ini', body: 'Apl Kemajuan mengira berapa banyak yang perlu dibuat setiap hari untuk selesai tepat pada masanya, dan mengemas kininya setiap kali anda merekod.' },
      { title: 'Sentiasa di depan mata', body: 'Widget pada Skrin Utama dan Skrin Kunci memastikan azam anda kelihatan setiap hari.' },
    ],
    templatesTitle: 'Templat azam',
    templatesIntro: 'Mulakan dengan matlamat siap sedia, lengkap dengan nilai untuk dimasukkan dalam apl Kemajuan dan apa yang diperlukan setiap bulan, minggu dan hari.',
    stepsTitle: 'Sediakan azam anda dalam tiga langkah',
    steps: [
      { title: 'Pilih satu hingga tiga azam', body: 'Lebih sedikit matlamat bermakna lebih banyak perhatian untuk setiap satu. Mulakan dengan yang paling penting tahun ini.' },
      { title: 'Tambah penjejak untuk setiap satu', body: 'Berikan nilai sasaran dan tarikh akhir {date:12-31}, atau sasaran harian atau mingguan yang bermula semula dengan sendirinya.' },
      { title: 'Rekod sepanjang jalan', body: 'Ketik tindakan cepat atau widget setiap kali anda membuat kemajuan, dan semak kadar anda seminggu sekali.' },
    ],
    guideKicker: 'Panduan',
    guideTitle: 'Cara mengekalkan azam tahun baharu anda',
    guideBody: 'Lapan tabiat, disokong kajian, yang membantu azam bertahan melepasi bulan Januari.',
    guideLink: 'Baca panduan',
    faqTitle: 'Soalan',
    faq: [
      { q: 'Bagaimanakah cara menjejaki azam tahun baharu saya?', a: 'Tambah penjejak dalam apl Kemajuan untuk setiap azam. Berikan nilai sasaran, seperti 24 buah buku atau {money:5000}, dan tarikh akhir pada hujung tahun. Rekod kemajuan anda apabila anda mencapainya, dan apl ini menunjukkan sejauh mana anda telah pergi dan berapa banyak lagi yang perlu dibuat setiap hari.' },
      { q: 'Apakah ciri azam tahun baharu yang baik?', a: 'Azam yang boleh diukur. Daripada “banyakkan menabung”, pilih jumlah dan tarikh. Satu kajian besar tentang azam juga mendapati bahawa matlamat untuk memulakan sesuatu lebih berkesan daripada matlamat untuk berhenti melakukan sesuatu, jadi “berjalan kaki setiap hari” lebih baik daripada “kurangkan duduk”.' },
      { q: 'Bagaimana jika saya ketinggalan?', a: 'Teruskan. Kadar harian anda dikemas kini setiap kali anda merekod, jadi anda sentiasa tahu apa yang diperlukan untuk mengejar. Jika sasaran tidak lagi sesuai dengan tahun anda, ubah sasaran atau anjakkan tarikh akhir. Matlamat kecil yang tercapai lebih baik daripada matlamat besar yang ditinggalkan.' },
      { q: 'Bolehkah saya menjejaki azam yang berulang setiap hari atau minggu?', a: 'Boleh. Pilih reset harian, mingguan atau bulanan untuk penjejak, seperti 8 gelas air sehari atau 3 sesi senaman seminggu. Penjejak bermula semula dengan sendirinya dan menyimpan setiap tempoh lalu dalam sejarahnya.' },
      { q: 'Adakah saya perlu bermula pada {date:01-01}?', a: 'Tidak. Penjejak boleh bermula pada mana-mana hari, dan kadarnya dikira daripada baki hari yang anda ada. Bermula pada pertengahan Januari, atau pada bulan Mac, sama baiknya.' },
    ],
    ctaTitle: 'Mulakan azam {year} anda',
    ctaBody: 'Apl Kemajuan untuk iPhone, iPad dan Mac.',
  },

  guide: {
    meta: {
      title: 'Cara Mengekalkan Azam Tahun Baharu {year} | Kemajuan',
      description: 'Lapan cara berasaskan kajian untuk mengekalkan azam tahun baharu melepasi Januari: jadikan boleh diukur, rancang kadar, jejaki kemajuan dan bangkit semula.',
    },
    name: 'Cara mengekalkannya',
    h1: 'Cara mengekalkan azam tahun baharu anda',
    intro: 'Dalam satu kajian besar, 55% orang yang membuat azam tahun baharu berkata mereka masih mengekalkannya setahun kemudian. Lapan tabiat ini membantu anda menjadi salah seorang daripada mereka.',
    sections: [
      {
        title: 'Kurangkan bilangan azam',
        body: ['Setiap azam bersaing untuk masa dan kemahuan yang sama. Pilih satu hingga tiga yang paling penting tahun ini dan berikan sepenuh perhatian anda. Anda boleh menambah lagi setelah yang pertama menjadi tabiat.'],
      },
      {
        title: 'Mulakan sesuatu, bukannya hentikan sesuatu',
        body: ['Dalam satu kajian terhadap lebih 1,000 orang, mereka yang azamnya tentang memulakan sesuatu lebih cenderung berjaya selepas setahun berbanding mereka yang cuba berhenti melakukan sesuatu: 59% berbanding 47% ([PLOS ONE, 2020](https://doi.org/10.1371/journal.pone.0234097)). “Berjalan kaki setiap hari” lebih berkesan daripada “kurangkan duduk”.'],
      },
      {
        title: 'Jadikan angka dan tarikh',
        body: ['“Menjadi cergas” ialah angan-angan. “150 sesi senaman menjelang {date:12-31}” ialah matlamat yang boleh anda semak. Sasaran memberitahu bagaimana rupa “selesai”, dan tarikh memberitahu sepantas mana anda perlu bergerak.'],
      },
      {
        title: 'Kira kadarnya',
        body: ['Bahagikan sasaran dengan bilangan minggu atau hari yang anda ada. Menyimpan {money:5000} dalam setahun bermakna kira-kira {money:96} seminggu, dan membaca 24 buah buku bermakna kira-kira 20 halaman sehari. Angka harian atau mingguan jauh lebih mudah diusahakan berbanding angka tahunan. Apl Kemajuan membuat pengiraan ini untuk anda dan mengemas kininya setiap kali anda merekod.'],
      },
      {
        title: 'Jejaki kemajuan anda',
        body: ['Satu ulasan terhadap 138 kajian mendapati bahawa orang yang memantau kemajuan mereka lebih cenderung mencapai matlamat, dan kesannya lebih besar apabila mereka mencatat kemajuan itu atau berkongsinya ([Psychological Bulletin](https://www.apa.org/news/press/releases/2015/10/progress-goals)). Rekod kemajuan anda sebaik sahaja anda mencapainya, semasa masih segar dalam ingatan.'],
      },
      {
        title: 'Rancang bila dan di mana',
        body: ['Tentukan dengan tepat bila anda akan bertindak: “Selepas makan malam, saya akan membaca selama 20 minit.” Satu ulasan terhadap 94 kajian mendapati bahawa pelan jika-maka seperti ini mempunyai kesan sederhana hingga besar terhadap pencapaian matlamat ([Gollwitzer dan Sheeran, 2006](https://www.socmot.uni-konstanz.de/publications/implementation-intentions-and-goal-achievement-meta-analysis-effects-and-processes)). Peringatan pada waktu itu juga membantu.'],
      },
      {
        title: 'Letakkan di tempat yang kelihatan',
        body: ['Jauh di mata, jauh di hati. Letakkan penjejak anda dalam widget pada Skrin Utama atau Skrin Kunci, supaya anda nampak kemajuan anda setiap kali anda mencapai telefon.'],
      },
      {
        title: 'Bersedia untuk tergelincir, dan rancang untuk bangkit semula',
        body: ['Semua orang pernah terlepas sehari. Yang penting ialah apa yang anda lakukan seterusnya: cuba jangan sekali-kali terlepas dua kali berturut-turut. Jika anda ketinggalan, kadar anda menunjukkan dengan tepat apa yang diperlukan untuk mengejar. Dan jika matlamat itu tidak lagi sesuai dengan hidup anda, ubah sasaran atau tarikhnya dan jangan berputus asa.'],
      },
    ],
    templatesTitle: 'Mulakan dengan templat',
  },

  templates: {
    savings: {
      meta: {
        title: 'Sasaran Simpanan: Simpan {money:5000} pada {year} | Kemajuan',
        description: 'Templat azam menabung: simpan {money:5000} pada {year}, kira-kira {money:96} seminggu. Lihat pelannya, sediakan dalam apl Kemajuan dan saksikan simpanan anda bertambah.',
      },
      name: 'Menabung',
      card: 'Simpan {money:5000} menjelang hujung tahun',
      h1: 'Simpan {money:5000} pada {year}',
      intro: 'Matlamat simpanan ialah antara azam yang paling mudah dijejaki, kerana setiap simpanan ialah angka. Berikut cara menyediakannya, dan apa yang diperlukan setiap bulan, minggu dan hari.',
      setup: 'Tambah penjejak dalam mata wang anda dengan nilai sasaran {money:5000} dan tarikh akhir {date:12-31}. Apl Kemajuan kemudian menunjukkan berapa banyak yang perlu diketepikan setiap hari untuk mencapainya, dan dua tindakan cepat merekod simpanan dengan sekali ketik.',
      pace: [
        { label: 'Setiap bulan', value: '{money:417}' },
        { label: 'Setiap minggu', value: '{money:96}' },
        { label: 'Setiap hari', value: '{money:14}' },
      ],
      paceNote: 'Bermula selepas {date:01-01}? Apl Kemajuan mengira kadar berdasarkan baki hari yang anda ada.',
      tips: [
        { title: 'Bayar diri sendiri dahulu', body: 'Sediakan pemindahan automatik ke akaun simpanan pada hari gaji, kemudian rekodkannya dalam apl Kemajuan pada hari yang sama.' },
        { title: 'Rekod kemenangan kecil', body: 'Wang yang anda jimatkan dengan tidak membeli secara impulsif juga dikira. Pindahkannya ke simpanan dan rekodkannya.' },
        { title: 'Namakan mengikut tujuannya', body: 'Namakan penjejak mengikut tujuannya, seperti Dana Kecemasan atau Bajet Raya. Matlamat yang ada tujuan lebih mudah diteruskan.' },
      ],
      variant: { title: 'Cuba cabaran simpanan 52 minggu', body: 'Simpan {money:1} pada minggu pertama, {money:2} pada minggu kedua dan seterusnya, sehingga {money:52} pada minggu ke-52. Tetapkan nilai sasaran kepada jumlahnya, {money:1378}, dan rekod jumlah setiap minggu apabila anda menyimpannya.' },
    },
    debt: {
      meta: {
        title: 'Penjejak Hutang: Langsaikan {money:6000} pada {year} | Kemajuan',
        description: 'Templat azam melangsaikan hutang: langsaikan {money:6000} pada {year} dengan {money:500} sebulan. Jejaki setiap bayaran dan lihat bila anda akan bebas hutang.',
      },
      name: 'Langsaikan hutang',
      card: 'Langsaikan hutang {money:6000} dalam setahun',
      h1: 'Langsaikan hutang {money:6000} pada {year}',
      intro: 'Melihat baki hutang semakin mengecil ialah antara pendorong terbaik. Jejaki jumlah yang telah anda langsaikan, dan setiap bayaran menggerakkan kemajuan anda ke hadapan.',
      setup: 'Tambah penjejak yang mengira naik daripada {money:0} hingga jumlah yang ingin anda langsaikan, dengan tarikh akhir {date:12-31}, dan rekod setiap bayaran sebaik sahaja anda membuatnya. Lebih suka melihat baki menurun? Tetapkan nilai awal kepada jumlah hutang anda dan nilai sasaran kepada {money:0}.',
      pace: [
        { label: 'Setiap bulan', value: '{money:500}' },
        { label: 'Setiap minggu', value: '{money:115}' },
        { label: 'Setiap hari', value: '{money:16}' },
      ],
      paceNote: 'Membayar lebih daripada bayaran minimum? Rekodkan lebihannya juga, dan lihat tarikh selesai anda semakin dekat.',
      tips: [
        { title: 'Pilih kaedah', body: 'Langsaikan baki terkecil dahulu untuk kemenangan cepat (kaedah snowball), atau kadar faedah tertinggi dahulu untuk membayar kurang secara keseluruhan (kaedah avalanche).' },
        { title: 'Satu penjejak untuk setiap hutang', body: 'Jejaki setiap kad atau pinjaman secara berasingan, dan kumpulkannya dalam satu kategori untuk melihat semuanya sekali gus.' },
        { title: 'Rekod bayaran pada hari gaji', body: 'Peringatan bulanan pada hari gaji membantu tabiat ini berterusan.' },
      ],
      variant: { title: 'Bebas hutang menjelang tarikh tertentu', body: 'Ada tarikh dalam fikiran, seperti sebelum berpindah rumah atau berkahwin? Jadikannya tarikh akhir, dan apl Kemajuan menunjukkan berapa banyak yang perlu dibayar setiap hari untuk sampai ke sana.' },
    },
    reading: {
      meta: {
        title: 'Sasaran Membaca: Baca 24 Buku pada {year} | Kemajuan',
        description: 'Templat azam membaca: 24 buah buku pada {year}, dua buah sebulan. Jejaki setiap buku, lihat kadar anda dan ketahui sama ada sasaran membaca anda akan tercapai.',
      },
      name: 'Banyakkan membaca',
      card: 'Baca 24 buah buku tahun ini',
      h1: 'Baca 24 buah buku pada {year}',
      intro: 'Dua buah buku sebulan menjadikan 24 buah menjelang hujung tahun. Jejaki setiap buku yang anda habiskan, dan lihat sama ada anda mendahului sasaran membaca atau perlu mempercepat langkah.',
      setup: 'Tambah penjejak dengan unit “Buku”, nilai sasaran 24 dan tarikh akhir {date:12-31}. Ketik tindakan cepat setiap kali anda habis membaca sebuah buku. Lebih suka mengira halaman? Pilih “Halaman” sebagai unit.',
      pace: [
        { label: 'Setiap bulan', value: '2 buah buku' },
        { label: 'Setiap minggu', value: 'Kira-kira 140 halaman' },
        { label: 'Setiap hari', value: 'Kira-kira 20 halaman' },
      ],
      paceNote: 'Bilangan halaman adalah untuk buku setebal kira-kira 300 halaman.',
      tips: [
        { title: 'Membaca pada waktu yang sama setiap hari', body: 'Sepuluh halaman sambil minum kopi pagi atau sebelum tidur menjadikan sebuah buku sebulan.' },
        { title: 'Sediakan buku seterusnya', body: 'Pilih bacaan seterusnya sebelum anda menghabiskan buku semasa, supaya tiada jurang antara buku.' },
        { title: 'Buku audio juga dikira', body: 'Mendengar juga dikira. Begitu juga buku nipis yang membantu anda kembali ke tabiat membaca.' },
      ],
      variant: { title: 'Jadikan tabiat harian', body: 'Pilih “Halaman” sebagai unit, tetapkan nilai sasaran 20 dan tetapkan “Reset” kepada “Harian”. Penjejak bermula semula setiap pagi.' },
    },
    running: {
      meta: {
        title: 'Sasaran Larian: {distance:1000} pada {year} | Kemajuan',
        description: 'Templat azam berlari: {distance:1000} pada {year}, kira-kira {distance:19.2} seminggu. Rekod setiap larian, lihat kadar anda dan ketahui bila anda akan selesai.',
      },
      name: 'Banyakkan berlari',
      card: 'Lari {distance:1000} dalam setahun',
      h1: 'Lari {distance:1000} pada {year}',
      intro: '{distance:1000} setahun kedengaran banyak. Jika dipecahkan, jumlahnya kira-kira {distance:19.2} seminggu, atau tiga hingga empat larian santai. Berikut cara menjejakinya.',
      setup: 'Tambah penjejak untuk jarak anda dengan nilai sasaran {distance:1000} dan tarikh akhir {date:12-31}. Rekod setiap larian dengan tindakan cepat untuk jarak biasa anda, atau taip angka tepatnya.',
      pace: [
        { label: 'Setiap bulan', value: '{distance:83.3}' },
        { label: 'Setiap minggu', value: '{distance:19.2}' },
        { label: 'Setiap hari', value: '{distance:2.7}' },
      ],
      paceNote: 'Kebanyakan orang tidak berlari setiap hari, jadi perhatikan angka mingguan, dan biar ramalan memberitahu anda sama ada anda di landasan yang betul.',
      tips: [
        { title: 'Tingkatkan secara perlahan', body: 'Ramai jurulatih mencadangkan agar jarak mingguan ditambah tidak lebih daripada kira-kira 10% pada satu masa.' },
        { title: 'Tentukan apa yang dikira', body: 'Berjalan kaki, mendaki dan berlari di atas treadmill semuanya boleh dikira untuk matlamat jarak. Tentukan dari awal apa yang anda masukkan.' },
        { title: 'Rancang untuk minggu yang terganggu', body: 'Cuti dan selsema memang berlaku. Sedikit tambahan pada minggu yang baik memastikan anda kekal mendahului apabila anda perlu berehat.' },
      ],
      variant: { title: 'Kira larian sahaja', body: 'Baru bermula? Kira bilangan larian, bukan jarak: pilih “Senaman” sebagai unit dengan nilai sasaran 150, kira-kira tiga kali seminggu.' },
    },
    water: {
      meta: {
        title: 'Penjejak Minum Air: Minum 8 Gelas Air Sehari | Kemajuan',
        description: 'Templat azam minum air: 8 gelas sehari dengan penjejak yang bermula semula setiap pagi. Rekod segelas dengan sekali ketik daripada widget atau apl.',
      },
      name: 'Banyakkan minum air',
      card: '8 gelas sehari, setiap hari',
      h1: 'Minum 8 gelas air sehari',
      intro: 'Minum lebih banyak air ialah azam yang boleh anda menangi setiap hari. Penjejak yang direset setiap pagi memberi anda matlamat baharu, dan sekali ketik merekod setiap gelas.',
      setup: 'Tambah penjejak dengan unit “Gelas” dan nilai sasaran 8, kemudian tetapkan “Reset” kepada “Harian”. Dengan tindakan cepat untuk satu dan dua gelas, serta widget pada Skrin Utama, setiap gelas direkod dengan sekali ketik.',
      pace: [
        { label: 'Setiap hari', value: '8 gelas' },
        { label: 'Setiap minggu', value: '56 gelas' },
        { label: 'Dalam setahun', value: '{n:2920} gelas' },
      ],
      paceNote: 'Lapan gelas ialah sasaran biasa, bukan peraturan. Keperluan setiap orang berbeza, jadi pilih angka yang sesuai dengan anda.',
      tips: [
        { title: 'Letakkan botol di depan mata', body: 'Botol penuh di atas meja ialah peringatan paling mudah.' },
        { title: 'Kaitkan dengan rutin sedia ada', body: 'Segelas apabila bangun tidur, segelas setiap kali makan dan segelas apabila tiba di rumah sudah membawa anda hampir ke sasaran.' },
        { title: 'Tetapkan peringatan', body: 'Peringatan pada waktu petang menyelamatkan hari-hari apabila anda terlupa.' },
      ],
      variant: { title: 'Kira botol sahaja', body: 'Minum daripada botol? Namakan unit anda sendiri, seperti “Botol”, dan tetapkan nilai sasaran kepada bilangan yang anda mahu setiap hari.' },
    },
    weight: {
      meta: {
        title: 'Penjejak Berat Badan: Turun {weight:15|7} dalam 6 Bulan | Kemajuan',
        description: 'Templat azam menurunkan berat badan: turun {weight:15|7} menjelang {date:06-30} pada kadar yang stabil. Rekod berat anda dan lihat sama ada sasaran anda akan tercapai.',
      },
      name: 'Turunkan berat badan',
      card: 'Turun {weight:15|7} dalam enam bulan',
      h1: 'Turun {weight:15|7} dalam enam bulan',
      intro: 'Matlamat berat badan paling berkesan pada kadar yang stabil. Rekod berat anda seminggu sekali, dan apl Kemajuan menunjukkan sejauh mana kemajuan anda dan sama ada anda di landasan yang betul untuk tarikh sasaran.',
      setup: 'Tetapkan nilai awal kepada berat anda hari ini dan nilai sasaran kepada berat yang anda inginkan. Sasarannya lebih rendah, jadi penjejak mengira menurun. Berikan tarikh akhir {date:06-30}, dan rekod setiap timbangan dengan “Kemas Kini Nilai”.',
      pace: [
        { label: 'Dalam enam bulan', value: '{weight:15|7}' },
        { label: 'Setiap bulan', value: '{weight:2.5|1.2}' },
        { label: 'Setiap minggu', value: '{weight:0.6|0.3}' },
      ],
      paceNote: 'Perkhidmatan kesihatan seperti NHS (UK) dan CDC (Amerika Syarikat) mencadangkan kadar beransur-ansur kira-kira 0.5 hingga 1 kg seminggu. Bincang dengan doktor anda tentang matlamat yang sesuai untuk anda.',
      tips: [
        { title: 'Timbang pada hari yang sama setiap minggu', body: 'Berat badan naik turun dari hari ke hari. Sekali timbang seminggu, pada waktu yang sama, menunjukkan trend sebenar.' },
        { title: 'Perhatikan trend, bukan hari', body: 'Carta pada halaman penjejak menunjukkan hala tuju anda, dan itu lebih penting daripada mana-mana satu entri.' },
        { title: 'Jejaki tabiatnya juga', body: 'Tambah penjejak untuk perkara yang membawa anda ke sana, seperti sesi senaman seminggu atau langkah sehari.' },
      ],
      variant: { title: 'Jejaki apa yang anda lakukan', body: 'Jika penimbang tidak memberi motivasi, jejaki tabiat anda: sesi senaman seminggu, langkah sehari atau berapa kali memasak di rumah seminggu, masing-masing dengan jadual resetnya sendiri.' },
    },
    habits: {
      meta: {
        title: 'Penjejak Tabiat: Bersenam 3 Kali Seminggu pada {year} | Kemajuan',
        description: 'Templat azam tabiat: bersenam tiga kali seminggu dengan penjejak yang bermula semula setiap minggu. Sesuai untuk apa-apa tabiat, daripada meditasi hingga piano.',
      },
      name: 'Bina tabiat',
      card: 'Bersenam tiga kali seminggu',
      h1: 'Bersenam tiga kali seminggu',
      intro: 'Tabiat dibina minggu demi minggu. Penjejak yang direset setiap minggu memberi anda sasaran yang kecil dan jelas, dan sejarahnya menunjukkan setiap minggu anda mencapainya.',
      setup: 'Tambah penjejak dengan unit “Senaman” dan nilai sasaran 3, kemudian tetapkan “Reset” kepada “Mingguan”. Dengan tindakan cepat yang menambah satu, setiap sesi senaman direkod dengan sekali ketik.',
      pace: [
        { label: 'Setiap minggu', value: '3 sesi senaman' },
        { label: 'Setiap bulan', value: 'Kira-kira 13 sesi senaman' },
        { label: 'Dalam setahun', value: '156 sesi senaman' },
      ],
      paceNote: 'Jumlah setiap minggu kekal dalam sejarah penjejak, jadi anda boleh melihat kembali setahun penuh, minggu demi minggu.',
      tips: [
        { title: 'Mulakan lebih kecil daripada yang anda sangka', body: 'Dua sesi senaman seminggu yang tidak pernah terlepas lebih baik daripada lima yang tidak dapat anda kekalkan. Naikkan sasaran apabila ia terasa mudah.' },
        { title: 'Masukkan dalam kalendar', body: 'Pilih hari dan masanya, dan tetapkan peringatan untuknya.' },
        { title: 'Jangan terlepas dua kali', body: 'Sekali terlepas hanyalah gangguan kecil. Lakukan sesi seterusnya, dan tabiat anda kekal di landasan.' },
      ],
      variant: { title: 'Apa-apa tabiat pun sama caranya', body: 'Berlatih alat muzik 150 minit seminggu, bermeditasi 10 minit sehari atau belajar bahasa 5 hari seminggu. Pilih unit, nilai sasaran dan kekerapan penjejak direset.' },
    },
  },

  labels: {
    kicker: 'Templat azam',
    setupTitle: 'Sediakan dalam apl Kemajuan',
    paceTitle: 'Apa yang diperlukan',
    tipsTitle: 'Petua untuk kekal konsisten',
    moreTitle: 'Lagi templat azam',
    guideLink: 'Cara mengekalkan azam anda',
  },

  // The app's own Malay words (Localizable.xcstrings), so the card reads like the
  // Add Tracker screen. "Unit" is the same word in Malay.
  app: {
    addTracker: 'Tambah Penjejak',
    name: 'Nama',
    unit: 'Unit',
    initialValue: 'Nilai Awal',
    targetValue: 'Nilai Sasaran',
    dueDate: 'Tarikh Akhir',
    start: 'Mula',
    resets: 'Reset',
    daily: 'Harian',
    weekly: 'Mingguan',
    quickActions: 'Tindakan Cepat',
    addAmount: 'Tambah {amount}',
    units: { books: 'Buku', glasses: 'Gelas', workouts: 'Senaman', mile: 'mi', kilometer: 'km', pound: 'lb', kilogram: 'kg' },
    trackers: { savings: 'Simpanan', debt: 'Hutang Dilangsaikan', books: 'Buku Dibaca', water: 'Minum Air', workouts: 'Senaman' },
  },
};

export default content;
