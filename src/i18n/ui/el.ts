// Interface strings, Greek. Voice: the polite plural ("εσείς"), as in Apple's
// Greek marketing and iOS. The app keeps its name, Progress; its own screens
// are in English on Greek devices. The download text is Apple's Greek badge.
import type { UiStrings } from '../ui';

const ui: UiStrings = {
  appName: 'Progress',
  skipToContent: 'Μετάβαση στο περιεχόμενο',
  landmarks: { main: 'Κύριο μενού', breadcrumb: 'Διαδρομή πλοήγησης' },
  nav: { features: 'Δυνατότητες', resolutions: 'Στόχοι νέας χρονιάς', support: 'Κέντρο βοήθειας', pressKit: 'Υλικό Τύπου' },
  download: 'Λήψη από το App Store',
  downloadShort: 'Λήψη',
  platforms: 'Για iPhone, iPad και Mac',
  rating: { label: '{rating} στο App Store', spoken: 'Βαθμολογία {rating} στα 5 στο App Store' },
  language: 'Γλώσσα',
  footer: { freeTools: 'Δωρεάν εργαλεία', helpSocial: 'Βοήθεια και κοινωνικά δίκτυα', policies: 'Απόρρητο και όροι', madeBy: 'Από τη Shayes Apps' },
  notFound: { title: 'Η σελίδα δεν βρέθηκε', body: 'Η σελίδα που αναζητάτε έχει μετακινηθεί ή δεν υπήρξε ποτέ.', home: 'Μετάβαση στην αρχική σελίδα' },
  breadcrumbHome: 'Αρχική',
  opening: 'Άνοιγμα του Progress…',
};

export default ui;
