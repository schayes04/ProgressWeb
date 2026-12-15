// Indonesian interface strings. Formal "Anda", as Apple writes in Indonesian;
// iOS words (Layar Utama, Pengaturan) follow Apple's Indonesian support pages.
// The app's Indonesian name is Kemajuan (its CFBundleName); in a sentence it is
// marked as a name with "app", as the app itself does (“app Kemajuan”).
import type { UiStrings } from '../ui';

const ui: UiStrings = {
  appName: 'Kemajuan',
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
  opening: 'Membuka app Kemajuan…',
};

export default ui;
