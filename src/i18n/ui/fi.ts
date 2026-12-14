// Interface strings in Finnish. Voice: informal "sinä", as in Apple's Finnish
// marketing. The app is called Progress here too (it runs in English on
// Finnish devices). The download label matches Apple's Finnish badge.
import type { UiStrings } from '../ui';

const ui: UiStrings = {
  appName: 'Progress',
  skipToContent: 'Siirry sisältöön',
  landmarks: { main: 'Päävalikko', breadcrumb: 'Murupolku' },
  nav: { features: 'Ominaisuudet', resolutions: 'Uudenvuodenlupaukset', support: 'Ohjekeskus', pressKit: 'Lehdistöpaketti' },
  download: 'Lataa App Storesta',
  downloadShort: 'Lataa',
  platforms: 'iPhonelle, iPadille ja Macille',
  rating: { label: '{rating} App Storessa', spoken: 'Arvio {rating} viidestä App Storessa' },
  language: 'Kieli',
  footer: { freeTools: 'Ilmaiset työkalut', helpSocial: 'Ohjeet ja some', policies: 'Tietosuoja ja ehdot', madeBy: 'Tekijä: Shayes Apps' },
  notFound: { title: 'Sivua ei löytynyt', body: 'Etsimäsi sivu on siirretty, tai sitä ei ole koskaan ollut.', home: 'Siirry etusivulle' },
  breadcrumbHome: 'Etusivu',
  opening: 'Progress avautuu…',
};

export default ui;
