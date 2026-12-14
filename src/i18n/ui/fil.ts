// Interface strings, Filipino. Informal "ka/mo" without "po", as Filipino apps
// write; common English tech words stay as Filipinos use them (Help Center,
// Press Kit, Home). The badge text is Apple's own ("I-download sa App Store").
import type { UiStrings } from '../ui';

const ui: UiStrings = {
  appName: 'Progress',
  skipToContent: 'Lumaktaw sa nilalaman',
  landmarks: { main: 'Pangunahing menu', breadcrumb: 'Breadcrumb' },
  nav: { features: 'Mga Feature', resolutions: 'New Year’s Resolution', support: 'Help Center', pressKit: 'Press Kit' },
  download: 'I-download sa App Store',
  downloadShort: 'I-download',
  platforms: 'Para sa iPhone, iPad at Mac',
  rating: { label: '{rating} sa App Store', spoken: 'May rating na {rating} sa 5 sa App Store' },
  language: 'Wika',
  footer: { freeTools: 'Mga libreng tool', helpSocial: 'Tulong at social media', policies: 'Privacy at mga tuntunin', madeBy: 'Gawa ng Shayes Apps' },
  notFound: { title: 'Hindi nahanap ang page', body: 'Nailipat na o hindi kailanman umiral ang page na hinahanap mo.', home: 'Pumunta sa home page' },
  breadcrumbHome: 'Home',
  opening: 'Binubuksan ang Progress…',
};

export default ui;
