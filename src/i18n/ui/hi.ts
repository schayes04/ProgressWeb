// Hindi interface strings. Voice: "आप" with polite imperatives (करें, जाएँ), as
// Apple India writes; common English tech words stay as Hindi speakers use them
// (ऐप, विजेट, ट्रैकर). The app's name is प्रगति, “प्रगति ऐप” in running text.
import type { UiStrings } from '../ui';

const ui: UiStrings = {
  appName: 'प्रगति',
  skipToContent: 'मुख्य कॉन्टेंट पर जाएँ',
  landmarks: { main: 'मुख्य मेनू', breadcrumb: 'नेविगेशन पथ' },
  nav: { features: 'फ़ीचर्स', resolutions: 'नए साल के संकल्प', support: 'सहायता केंद्र', pressKit: 'प्रेस किट' },
  download: 'App Store से डाउनलोड करें',
  downloadShort: 'डाउनलोड करें',
  platforms: 'iPhone, iPad और Mac के लिए',
  rating: { label: 'App Store पर {rating} रेटिंग', spoken: 'App Store पर 5 में से {rating} रेटिंग' },
  language: 'भाषा',
  footer: { freeTools: 'मुफ़्त टूल', helpSocial: 'सहायता और सोशल मीडिया', policies: 'गोपनीयता और शर्तें', madeBy: 'Shayes Apps द्वारा बनाया गया' },
  notFound: { title: 'पेज नहीं मिला', body: 'आप जो पेज ढूँढ़ रहे थे, वह कहीं और चला गया है या कभी था ही नहीं।', home: 'होम पेज पर जाएँ' },
  breadcrumbHome: 'होम',
  opening: 'प्रगति ऐप खुल रहा है…',
};

export default ui;
