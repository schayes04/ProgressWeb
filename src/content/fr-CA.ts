// Canadian French, derived from the French copy. Quebec typography (a no-break
// space before the colon only), Quebec vocabulary (bogues, entraînement, fonds
// d’urgence, trousse de presse), dollars, Apple’s fr-ca help pages and wording, and a home
// page title built on the Canadian listing’s search terms.
import type { SiteContent } from './types';
import { derive } from './derive';
import fr from './fr';

export default derive<SiteContent>(fr, [
  // Typography: OQLF puts no space before ; ! ? and a full no-break space before :
  [' ?', '?'],
  [' !', '!'],
  [' ;', ';'],
  [' :', ' :'],
  // Vocabulary
  ['bugs', 'bogues'],
  ['se constituer une épargne de précaution', 'se bâtir un fonds d’urgence'],
  ['Épargne de précaution', 'Fonds d’urgence'],
  ['des kilomètres aux séances de sport', 'des kilomètres aux entraînements'],
  ['les séances de sport', 'les entraînements'],
  ['Course et sport', 'Course et entraînement'],
  ['faire du sport trois fois par semaine', 'm’entraîner trois fois par semaine'],
  ['le kit presse', 'la trousse de presse'],
  ['Kit presse', 'Trousse de presse'],
  // Apple’s fr-ca wording for a long press
  ['touchez le widget de manière prolongée', 'touchez et maintenez le widget'],
  [/([Tt])ouchez de manière prolongée/g, '$1ouchez et maintenez'],
  // Money and Apple links
  ['+100 €', '+100 $'],
  ['support.apple.com/fr-fr/', 'support.apple.com/fr-ca/'],
], (copy) => {
  copy.home.meta.title = 'Progrès : objectifs, habitudes et compteur sur iPhone';
});
