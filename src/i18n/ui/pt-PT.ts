// European Portuguese interface strings. Formal address without "você" (o seu,
// toque, escolha), as Apple Portugal writes. The app isn't translated into
// pt-PT: iOS shows its Brazilian Portuguese screens, but the name the site uses
// is Progress, as the brief decided for every language the app doesn't ship in.
import type { UiStrings } from '../ui';

const ui: UiStrings = {
  appName: 'Progress',
  skipToContent: 'Saltar para o conteúdo',
  nav: { features: 'Funcionalidades', resolutions: 'Resoluções de Ano Novo', support: 'Centro de ajuda', pressKit: 'Kit de imprensa' },
  download: 'Descarregar na App Store',
  downloadShort: 'Descarregar',
  platforms: 'Para iPhone, iPad e Mac',
  rating: { label: '{rating} na App Store', spoken: 'Classificação de {rating} em 5 na App Store' },
  language: 'Idioma',
  footer: { freeTools: 'Ferramentas gratuitas', helpSocial: 'Ajuda e redes sociais', policies: 'Privacidade e termos', madeBy: 'Feito pela Shayes Apps' },
  notFound: { title: 'Página não encontrada', body: 'A página que procura mudou de sítio ou nunca existiu.', home: 'Ir para a página inicial' },
  breadcrumbHome: 'Início',
  opening: 'A abrir o Progress…',
};

export default ui;
