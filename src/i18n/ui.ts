// Interface strings shared by every page (navigation, buttons, footer).
// Page copy lives in src/content/. Product terms follow the app's
// Localizable.xcstrings and docs/TRANSLATION_GLOSSARY.md in the app repo.

import type { Locale } from './locales';
// The languages added in December 2026 keep their strings in one file each.
import ar from './ui/ar';
import ca from './ui/ca';
import cs from './ui/cs';
import da from './ui/da';
import el from './ui/el';
import fi from './ui/fi';
import fil from './ui/fil';
import he from './ui/he';
import hi from './ui/hi';
import hu from './ui/hu';
import id from './ui/id';
import it from './ui/it';
import ms from './ui/ms';
import nb from './ui/nb';
import nl from './ui/nl';
import pl from './ui/pl';
import ptPT from './ui/pt-PT';
import ro from './ui/ro';
import sk from './ui/sk';
import sv from './ui/sv';
import th from './ui/th';
import tr from './ui/tr';
import uk from './ui/uk';
import vi from './ui/vi';

export interface UiStrings {
  /** The app's name in this language, as shown under its icon (CFBundleDisplayName). */
  appName: string;
  skipToContent: string;
  /** Screen-reader names for the main menu and the breadcrumb trail. */
  landmarks: { main: string; breadcrumb: string };
  /** Labels for the main pages. `support` is the Help Center, named as in the app's More tab. `resolutions` is the New Year's resolution tracker, in the top menu as the Countdowns site has its guides. `pressKit` links straight to the zip, as on the Countdowns site. */
  nav: { features: string; resolutions: string; support: string; pressKit: string };
  download: string;
  downloadShort: string;
  platforms: string;
  /** The App Store rating beside the badge. `label` is shown, with the number in bold; `spoken` is read by screen readers instead. */
  rating: { label: string; spoken: string };
  language: string;
  /** Footer link group headings, worded as on the Countdowns site: `freeTools` heads the calculators, `helpSocial` the Help Center and social links. */
  footer: { freeTools: string; helpSocial: string; policies: string; madeBy: string };
  notFound: { title: string; body: string; home: string };
  breadcrumbHome: string;
  /** Shown on /open/ while the app launches. */
  opening: string;
}

const en: UiStrings = {
  appName: 'Progress',
  skipToContent: 'Skip to content',
  landmarks: { main: 'Main', breadcrumb: 'Breadcrumb' },
  nav: { features: 'Features', resolutions: 'Resolutions', support: 'Help Center', pressKit: 'Press Kit' },
  download: 'Download on the App Store',
  downloadShort: 'Download',
  platforms: 'For iPhone, iPad and Mac',
  rating: { label: '{rating} on the App Store', spoken: 'Rated {rating} out of 5 on the App Store' },
  language: 'Language',
  footer: { freeTools: 'Free tools', helpSocial: 'Help & social', policies: 'Privacy & terms', madeBy: 'Made by Shayes Apps' },
  notFound: { title: 'Page not found', body: 'The page you were looking for has moved or never existed.', home: 'Go to the home page' },
  breadcrumbHome: 'Home',
  opening: 'Opening Progress…',
};

const enCommonwealth: UiStrings = { ...en, nav: { ...en.nav, support: 'Help Centre' } };

const de: UiStrings = {
  appName: 'Fortschritt',
  skipToContent: 'Zum Inhalt springen',
  landmarks: { main: 'Hauptmenü', breadcrumb: 'Brotkrümelnavigation' },
  nav: { features: 'Funktionen', resolutions: 'Neujahrsvorsätze', support: 'Hilfecenter', pressKit: 'Pressemappe' },
  download: 'Laden im App Store',
  downloadShort: 'Laden',
  platforms: 'Für iPhone, iPad und Mac',
  rating: { label: '{rating} im App Store', spoken: 'Im App Store mit {rating} von 5 Sternen bewertet' },
  language: 'Sprache',
  footer: { freeTools: 'Kostenlose Tools', helpSocial: 'Hilfe & soziale Medien', policies: 'Datenschutz & Nutzungsbedingungen', madeBy: 'Von Shayes Apps' },
  notFound: { title: 'Seite nicht gefunden', body: 'Die gesuchte Seite wurde verschoben oder existiert nicht.', home: 'Zur Startseite' },
  breadcrumbHome: 'Start',
  opening: '„Fortschritt“ wird geöffnet …',
};

const es: UiStrings = {
  appName: 'Progreso',
  skipToContent: 'Ir al contenido',
  landmarks: { main: 'Menú principal', breadcrumb: 'Ruta de navegación' },
  nav: { features: 'Funciones', resolutions: 'Propósitos', support: 'Centro de ayuda', pressKit: 'Kit de prensa' },
  download: 'Descárgalo en el App Store',
  downloadShort: 'Descargar',
  platforms: 'Para iPhone, iPad y Mac',
  rating: { label: '{rating} en el App Store', spoken: 'Valoración de {rating} sobre 5 en el App Store' },
  language: 'Idioma',
  footer: { freeTools: 'Herramientas gratuitas', helpSocial: 'Ayuda y redes sociales', policies: 'Privacidad y condiciones', madeBy: 'Hecha por Shayes Apps' },
  notFound: { title: 'Página no encontrada', body: 'La página que buscas se ha movido o nunca ha existido.', home: 'Ir a la página de inicio' },
  breadcrumbHome: 'Inicio',
  opening: 'Abriendo Progreso…',
};

const esMX: UiStrings = {
  ...es,
  download: 'Descárgalo en el App Store',
  rating: { label: '{rating} en el App Store', spoken: 'Calificación de {rating} de 5 en el App Store' },
  footer: { ...es.footer, policies: 'Privacidad y términos' },
  notFound: { title: 'Página no encontrada', body: 'La página que buscas se movió o nunca existió.', home: 'Ir a la página de inicio' },
};

const fr: UiStrings = {
  appName: 'Progrès',
  skipToContent: 'Aller au contenu',
  landmarks: { main: 'Menu principal', breadcrumb: 'Fil d’Ariane' },
  nav: { features: 'Fonctionnalités', resolutions: 'Résolutions', support: 'Centre d’aide', pressKit: 'Kit presse' },
  download: 'Télécharger dans l’App Store',
  downloadShort: 'Télécharger',
  platforms: 'Pour iPhone, iPad et Mac',
  rating: { label: '{rating} dans l’App Store', spoken: 'Noté {rating} sur 5 dans l’App Store' },
  language: 'Langue',
  footer: { freeTools: 'Outils gratuits', helpSocial: 'Aide et réseaux sociaux', policies: 'Confidentialité et conditions', madeBy: 'Une app Shayes Apps' },
  notFound: { title: 'Page introuvable', body: 'La page que vous cherchez a été déplacée ou n’a jamais existé.', home: 'Aller à l’accueil' },
  breadcrumbHome: 'Accueil',
  opening: 'Ouverture de Progrès…',
};

const ja: UiStrings = {
  appName: 'プログレス',
  skipToContent: 'コンテンツへスキップ',
  landmarks: { main: 'メインメニュー', breadcrumb: 'パンくずリスト' },
  nav: { features: '機能', resolutions: '新年の抱負', support: 'ヘルプセンター', pressKit: 'プレスキット' },
  download: 'App Storeからダウンロード',
  downloadShort: 'ダウンロード',
  platforms: 'iPhone・iPad・Mac対応',
  rating: { label: 'App Store評価 {rating}', spoken: 'App Storeで5点満点中{rating}点の評価' },
  language: '言語',
  footer: { freeTools: '無料ツール', helpSocial: 'ヘルプ・SNS', policies: 'プライバシーと利用規約', madeBy: 'Shayes Apps制作' },
  notFound: { title: 'ページが見つかりません', body: 'お探しのページは移動したか、存在しません。', home: 'ホームへ戻る' },
  breadcrumbHome: 'ホーム',
  opening: 'プログレスを開いています…',
};

const ko: UiStrings = {
  appName: '프로그레스',
  skipToContent: '본문으로 건너뛰기',
  landmarks: { main: '주 메뉴', breadcrumb: '탐색 경로' },
  nav: { features: '기능', resolutions: '새해 목표', support: '도움말 센터', pressKit: '프레스 키트' },
  download: 'App Store에서 다운로드',
  downloadShort: '다운로드',
  platforms: 'iPhone, iPad, Mac용',
  rating: { label: 'App Store 평점 {rating}', spoken: 'App Store 평점 5점 만점에 {rating}점' },
  language: '언어',
  footer: { freeTools: '무료 도구', helpSocial: '도움말 및 소셜', policies: '개인정보 처리방침 및 이용 약관', madeBy: 'Shayes Apps 제작' },
  notFound: { title: '페이지를 찾을 수 없어요', body: '찾으시는 페이지가 이동했거나 존재하지 않아요.', home: '홈으로 가기' },
  breadcrumbHome: '홈',
  opening: '프로그레스를 여는 중…',
};

const ptBR: UiStrings = {
  appName: 'Progresso',
  skipToContent: 'Pular para o conteúdo',
  landmarks: { main: 'Menu principal', breadcrumb: 'Trilha de navegação' },
  nav: { features: 'Recursos', resolutions: 'Metas de Ano Novo', support: 'Central de ajuda', pressKit: 'Kit de imprensa' },
  download: 'Baixar na App Store',
  downloadShort: 'Baixar',
  platforms: 'Para iPhone, iPad e Mac',
  rating: { label: '{rating} na App Store', spoken: 'Nota {rating} de 5 na App Store' },
  language: 'Idioma',
  footer: { freeTools: 'Ferramentas gratuitas', helpSocial: 'Ajuda e redes sociais', policies: 'Privacidade e termos', madeBy: 'Feito pela Shayes Apps' },
  notFound: { title: 'Página não encontrada', body: 'A página que você procurava mudou de lugar ou nunca existiu.', home: 'Ir para a página inicial' },
  breadcrumbHome: 'Início',
  opening: 'Abrindo o Progresso…',
};

const ru: UiStrings = {
  appName: 'Прогресс',
  skipToContent: 'Перейти к содержанию',
  landmarks: { main: 'Главное меню', breadcrumb: 'Навигационная цепочка' },
  nav: { features: 'Возможности', resolutions: 'Цели на год', support: 'Справочный центр', pressKit: 'Пресс-кит' },
  download: 'Загрузите в App Store',
  downloadShort: 'Загрузить',
  platforms: 'Для iPhone, iPad и Mac',
  rating: { label: '{rating} в App Store', spoken: 'Оценка {rating} из 5 в App Store' },
  language: 'Язык',
  footer: { freeTools: 'Бесплатные инструменты', helpSocial: 'Помощь и соцсети', policies: 'Конфиденциальность и условия', madeBy: 'Разработка Shayes Apps' },
  notFound: { title: 'Страница не найдена', body: 'Страница, которую вы ищете, перемещена или не существует.', home: 'На главную' },
  breadcrumbHome: 'Главная',
  opening: 'Открываем «Прогресс»…',
};

const frCA: UiStrings = { ...fr, nav: { ...fr.nav, pressKit: 'Trousse de presse' } };

const zhHans: UiStrings = {
  appName: '进度',
  skipToContent: '跳到正文',
  landmarks: { main: '主菜单', breadcrumb: '面包屑导航' },
  nav: { features: '功能', resolutions: '新年目标', support: '帮助中心', pressKit: '媒体资料' },
  download: '在 App Store 下载',
  downloadShort: '下载',
  platforms: '适用于 iPhone、iPad 和 Mac',
  rating: { label: 'App Store 评分 {rating}', spoken: 'App Store 评分 {rating}，满分 5 分' },
  language: '语言',
  footer: { freeTools: '免费工具', helpSocial: '帮助与社交', policies: '隐私与条款', madeBy: '由 Shayes Apps 开发' },
  notFound: { title: '找不到页面', body: '你要找的页面已移动或不存在。', home: '返回首页' },
  breadcrumbHome: '首页',
  opening: '正在打开“进度”…',
};

const zhHant: UiStrings = {
  appName: '進度',
  skipToContent: '跳至主要內容',
  landmarks: { main: '主選單', breadcrumb: '導覽路徑' },
  nav: { features: '功能', resolutions: '新年目標', support: '說明中心', pressKit: '媒體資料' },
  download: '在 App Store 下載',
  downloadShort: '下載',
  platforms: '適用於 iPhone、iPad 和 Mac',
  rating: { label: 'App Store 評分 {rating}', spoken: 'App Store 評分 {rating}，滿分 5 分' },
  language: '語言',
  footer: { freeTools: '免費工具', helpSocial: '協助與社群', policies: '隱私權與條款', madeBy: '由 Shayes Apps 開發' },
  notFound: { title: '找不到網頁', body: '你要找的網頁已移動或不存在。', home: '回到首頁' },
  breadcrumbHome: '首頁',
  opening: '正在打開「進度」…',
};

// Hong Kong: Taiwan's Traditional Chinese with Hong Kong wording (私隱, not 隱私權;
// 傳媒資料, as on the Countdowns site) and the app's 開啟 for open.
const zhHK: UiStrings = {
  ...zhHant,
  nav: { ...zhHant.nav, pressKit: '傳媒資料' },
  footer: { ...zhHant.footer, policies: '私隱與條款' },
  opening: '正在開啟「進度」…',
};

/** Strings for every locale; a language still being translated shows the English ones. */
export const UI: Record<Locale, UiStrings> = {
  'en-US': en,
  'en-GB': enCommonwealth,
  'en-AU': enCommonwealth,
  'en-CA': enCommonwealth,
  ar: ar ?? en,
  ca: ca ?? en,
  cs: cs ?? en,
  da: da ?? en,
  de,
  el: el ?? en,
  es,
  'es-MX': esMX,
  fi: fi ?? en,
  fil: fil ?? en,
  fr,
  'fr-CA': frCA,
  he: he ?? en,
  hi: hi ?? en,
  hu: hu ?? en,
  id: id ?? en,
  it: it ?? en,
  ja,
  ko,
  ms: ms ?? en,
  nb: nb ?? en,
  nl: nl ?? en,
  pl: pl ?? en,
  'pt-BR': ptBR,
  'pt-PT': ptPT ?? en,
  ro: ro ?? en,
  ru,
  sk: sk ?? en,
  sv: sv ?? en,
  th: th ?? en,
  tr: tr ?? en,
  uk: uk ?? en,
  vi: vi ?? en,
  'zh-Hans': zhHans,
  'zh-Hant': zhHant,
  'zh-HK': zhHK,
};
