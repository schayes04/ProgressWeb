// Indonesian interface strings. Formal "Anda", as Apple writes in Indonesian;
// iOS words (Layar Utama, Pengaturan) follow Apple's Indonesian support pages.
// The app itself runs in English here, so its name stays Progress.
import type { UiStrings } from '../ui';

const ui: UiStrings = {
  appName: 'Progress',
  skipToContent: 'Langsung ke konten',
  landmarks: { main: 'Menu utama', breadcrumb: 'Jejak navigasi' },
  nav: { features: 'Fitur', resolutions: 'Resolusi Tahun Baru', support: 'Pusat Bantuan', pressKit: 'Kit Pers' },
  download: 'Unduh di App Store',
  downloadShort: 'Unduh',
  platforms: 'Untuk iPhone, iPad, dan Mac',
  rating: { label: '{rating} di App Store', spoken: 'Rating {rating} dari 5 di App Store' },
  language: 'Bahasa',
  footer: { freeTools: 'Alat gratis', helpSocial: 'Bantuan & media sosial', policies: 'Privasi & ketentuan', madeBy: 'Dibuat oleh Shayes Apps' },
  notFound: { title: 'Halaman tidak ditemukan', body: 'Halaman yang Anda cari sudah dipindahkan atau memang tidak pernah ada.', home: 'Ke halaman utama' },
  breadcrumbHome: 'Beranda',
  opening: 'Membuka Progress…',
};

export default ui;
