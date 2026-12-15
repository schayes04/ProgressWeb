// Interface strings in Hungarian. Voice: informal "te", as in Apple's Hungarian
// marketing (apple.com/hu). The app's Hungarian name is Haladás („a Haladás app”
// in running text), as under its icon, and the Help Center is Súgóközpont, as the
// app's own link to it says. The download label matches Apple's Hungarian badge.
import type { UiStrings } from '../ui';

const ui: UiStrings = {
  appName: 'Haladás',
  skipToContent: 'Ugrás a tartalomra',
  landmarks: { main: 'Főmenü', breadcrumb: 'Navigációs útvonal' },
  nav: { features: 'Funkciók', resolutions: 'Újévi fogadalmak', support: 'Súgóközpont', pressKit: 'Sajtócsomag' },
  download: 'Letölthető az App Store-ból',
  downloadShort: 'Letöltés',
  platforms: 'iPhone-ra, iPadre és Macre',
  rating: { label: '{rating} az App Store-ban', spoken: 'Értékelés az App Store-ban: {rating} az 5-ből' },
  language: 'Nyelv',
  footer: { freeTools: 'Ingyenes eszközök', helpSocial: 'Súgó és közösségi média', policies: 'Adatvédelem és feltételek', madeBy: 'Készítette: Shayes Apps' },
  notFound: { title: 'Az oldal nem található', body: 'A keresett oldal elköltözött, vagy sosem létezett.', home: 'Vissza a kezdőlapra' },
  breadcrumbHome: 'Kezdőlap',
  opening: 'A Haladás app megnyitása…',
};

export default ui;
