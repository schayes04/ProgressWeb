// Hebrew interface strings. The app's Hebrew name is התקדמות, bare as a name
// and האפליקציה "התקדמות" in a sentence, as the app's glossary writes it. The
// reader is addressed in the plural (אתם), as Apple's Israeli site does; the
// badge text is Apple's own («להורדה ב‑App Store»). A Hebrew prefix before a
// Latin word or a number takes a non-breaking hyphen (ב‑iPhone).
import type { UiStrings } from '../ui';

const ui: UiStrings = {
  appName: 'התקדמות',
  skipToContent: 'דילוג לתוכן',
  landmarks: { main: 'תפריט ראשי', breadcrumb: 'נתיב ניווט' },
  nav: { features: 'תכונות', resolutions: 'החלטות לשנה החדשה', support: 'מרכז העזרה', pressKit: 'ערכת עיתונות' },
  download: 'להורדה ב‑App Store',
  downloadShort: 'הורדה',
  platforms: 'ל‑iPhone, ל‑iPad ול‑Mac',
  rating: { label: '{rating} ב‑App Store', spoken: 'דירוג {rating} מתוך 5 ב‑App Store' },
  language: 'שפה',
  footer: { freeTools: 'כלים חינמיים', helpSocial: 'עזרה ורשתות חברתיות', policies: 'פרטיות ותנאי שימוש', madeBy: 'פותח על ידי Shayes Apps' },
  notFound: { title: 'הדף לא נמצא', body: 'הדף שחיפשתם הועבר או שלא היה קיים מעולם.', home: 'מעבר לדף הבית' },
  breadcrumbHome: 'דף הבית',
  opening: 'פותחים את האפליקציה "התקדמות"…',
};

export default ui;
