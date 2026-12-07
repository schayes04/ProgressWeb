// Interface strings shared by every page (navigation, buttons, footer).
// Page copy lives in src/content/. Product terms follow the app's
// Localizable.xcstrings and docs/TRANSLATION_GLOSSARY.md in the app repo.

import type { Locale } from './locales';

export interface UiStrings {
  /** The app's name in this language, as shown under its icon (CFBundleDisplayName). */
  appName: string;
  skipToContent: string;
  /** Labels for the main pages. `support` is the Help Center, named as in the app's More tab. */
  nav: { features: string; support: string; press: string };
  download: string;
  downloadShort: string;
  platforms: string;
  /** The App Store rating beside the badge. `label` is shown, with the number in bold; `spoken` is read by screen readers instead. */
  rating: { label: string; spoken: string };
  language: string;
  footer: { explore: string; policies: string; social: string; madeBy: string };
  notFound: { title: string; body: string; home: string };
  breadcrumbHome: string;
  /** Shown on /open/ while the app launches. */
  opening: string;
}

const en: UiStrings = {
  appName: 'Progress',
  skipToContent: 'Skip to content',
  nav: { features: 'Features', support: 'Help Center', press: 'Press' },
  download: 'Download on the App Store',
  downloadShort: 'Download',
  platforms: 'For iPhone, iPad and Mac',
  rating: { label: '{rating} on the App Store', spoken: 'Rated {rating} out of 5 on the App Store' },
  language: 'Language',
  footer: { explore: 'Progress', policies: 'Privacy & terms', social: 'Follow us', madeBy: 'Made by Shayes Apps' },
  notFound: { title: 'Page not found', body: 'The page you were looking for has moved or never existed.', home: 'Go to the home page' },
  breadcrumbHome: 'Home',
  opening: 'Opening Progress…',
};

const enCommonwealth: UiStrings = { ...en, nav: { ...en.nav, support: 'Help Centre' } };

const de: UiStrings = {
  appName: 'Fortschritt',
  skipToContent: 'Zum Inhalt springen',
  nav: { features: 'Funktionen', support: 'Hilfecenter', press: 'Presse' },
  download: 'Laden im App Store',
  downloadShort: 'Laden',
  platforms: 'Für iPhone, iPad und Mac',
  rating: { label: '{rating} im App Store', spoken: 'Im App Store mit {rating} von 5 Sternen bewertet' },
  language: 'Sprache',
  footer: { explore: 'Fortschritt', policies: 'Datenschutz & Nutzungsbedingungen', social: 'Folge uns', madeBy: 'Von Shayes Apps' },
  notFound: { title: 'Seite nicht gefunden', body: 'Die gesuchte Seite wurde verschoben oder existiert nicht.', home: 'Zur Startseite' },
  breadcrumbHome: 'Start',
  opening: '„Fortschritt“ wird geöffnet …',
};

const es: UiStrings = {
  appName: 'Progreso',
  skipToContent: 'Ir al contenido',
  nav: { features: 'Funciones', support: 'Centro de ayuda', press: 'Prensa' },
  download: 'Descárgalo en el App Store',
  downloadShort: 'Descargar',
  platforms: 'Para iPhone, iPad y Mac',
  rating: { label: '{rating} en el App Store', spoken: 'Valoración de {rating} sobre 5 en el App Store' },
  language: 'Idioma',
  footer: { explore: 'Progreso', policies: 'Privacidad y condiciones', social: 'Síguenos', madeBy: 'Hecha por Shayes Apps' },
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
  nav: { features: 'Fonctionnalités', support: 'Centre d’aide', press: 'Presse' },
  download: 'Télécharger dans l’App Store',
  downloadShort: 'Télécharger',
  platforms: 'Pour iPhone, iPad et Mac',
  rating: { label: '{rating} dans l’App Store', spoken: 'Noté {rating} sur 5 dans l’App Store' },
  language: 'Langue',
  footer: { explore: 'Progrès', policies: 'Confidentialité et conditions', social: 'Suivez-nous', madeBy: 'Une app Shayes Apps' },
  notFound: { title: 'Page introuvable', body: 'La page que vous cherchez a été déplacée ou n’a jamais existé.', home: 'Aller à l’accueil' },
  breadcrumbHome: 'Accueil',
  opening: 'Ouverture de Progrès…',
};

const ja: UiStrings = {
  appName: 'プログレス',
  skipToContent: 'コンテンツへスキップ',
  nav: { features: '機能', support: 'ヘルプセンター', press: 'プレス' },
  download: 'App Storeからダウンロード',
  downloadShort: 'ダウンロード',
  platforms: 'iPhone・iPad・Mac対応',
  rating: { label: 'App Store評価 {rating}', spoken: 'App Storeで5点満点中{rating}点の評価' },
  language: '言語',
  footer: { explore: 'プログレス', policies: 'プライバシーと利用規約', social: 'フォローする', madeBy: 'Shayes Apps制作' },
  notFound: { title: 'ページが見つかりません', body: 'お探しのページは移動したか、存在しません。', home: 'ホームへ戻る' },
  breadcrumbHome: 'ホーム',
  opening: 'プログレスを開いています…',
};

const ko: UiStrings = {
  appName: '프로그레스',
  skipToContent: '본문으로 건너뛰기',
  nav: { features: '기능', support: '도움말 센터', press: '보도 자료' },
  download: 'App Store에서 다운로드',
  downloadShort: '다운로드',
  platforms: 'iPhone, iPad, Mac용',
  rating: { label: 'App Store 평점 {rating}', spoken: 'App Store 평점 5점 만점에 {rating}점' },
  language: '언어',
  footer: { explore: '프로그레스', policies: '개인정보 처리방침 및 이용 약관', social: '팔로우하기', madeBy: 'Shayes Apps 제작' },
  notFound: { title: '페이지를 찾을 수 없어요', body: '찾으시는 페이지가 이동했거나 존재하지 않아요.', home: '홈으로 가기' },
  breadcrumbHome: '홈',
  opening: '프로그레스를 여는 중…',
};

const ptBR: UiStrings = {
  appName: 'Progresso',
  skipToContent: 'Pular para o conteúdo',
  nav: { features: 'Recursos', support: 'Central de ajuda', press: 'Imprensa' },
  download: 'Baixar na App Store',
  downloadShort: 'Baixar',
  platforms: 'Para iPhone, iPad e Mac',
  rating: { label: '{rating} na App Store', spoken: 'Nota {rating} de 5 na App Store' },
  language: 'Idioma',
  footer: { explore: 'Progresso', policies: 'Privacidade e termos', social: 'Siga a gente', madeBy: 'Feito pela Shayes Apps' },
  notFound: { title: 'Página não encontrada', body: 'A página que você procurava mudou de lugar ou nunca existiu.', home: 'Ir para a página inicial' },
  breadcrumbHome: 'Início',
  opening: 'Abrindo o Progresso…',
};

const ru: UiStrings = {
  appName: 'Прогресс',
  skipToContent: 'Перейти к содержанию',
  nav: { features: 'Возможности', support: 'Справочный центр', press: 'Для прессы' },
  download: 'Загрузите в App Store',
  downloadShort: 'Загрузить',
  platforms: 'Для iPhone, iPad и Mac',
  rating: { label: '{rating} в App Store', spoken: 'Оценка {rating} из 5 в App Store' },
  language: 'Язык',
  footer: { explore: 'Прогресс', policies: 'Конфиденциальность и условия', social: 'Мы в соцсетях', madeBy: 'Разработка Shayes Apps' },
  notFound: { title: 'Страница не найдена', body: 'Страница, которую вы ищете, перемещена или не существует.', home: 'На главную' },
  breadcrumbHome: 'Главная',
  opening: 'Открываем «Прогресс»…',
};

const zhHans: UiStrings = {
  appName: '进度',
  skipToContent: '跳到正文',
  nav: { features: '功能', support: '帮助中心', press: '媒体资料' },
  download: '在 App Store 下载',
  downloadShort: '下载',
  platforms: '适用于 iPhone、iPad 和 Mac',
  rating: { label: 'App Store 评分 {rating}', spoken: 'App Store 评分 {rating}，满分 5 分' },
  language: '语言',
  footer: { explore: '进度', policies: '隐私与条款', social: '关注我们', madeBy: '由 Shayes Apps 开发' },
  notFound: { title: '找不到页面', body: '你要找的页面已移动或不存在。', home: '返回首页' },
  breadcrumbHome: '首页',
  opening: '正在打开“进度”…',
};

const zhHant: UiStrings = {
  appName: '進度',
  skipToContent: '跳至主要內容',
  nav: { features: '功能', support: '說明中心', press: '媒體資料' },
  download: '在 App Store 下載',
  downloadShort: '下載',
  platforms: '適用於 iPhone、iPad 和 Mac',
  rating: { label: 'App Store 評分 {rating}', spoken: 'App Store 評分 {rating}，滿分 5 分' },
  language: '語言',
  footer: { explore: '進度', policies: '隱私權與條款', social: '追蹤我們', madeBy: '由 Shayes Apps 開發' },
  notFound: { title: '找不到網頁', body: '你要找的網頁已移動或不存在。', home: '回到首頁' },
  breadcrumbHome: '首頁',
  opening: '正在打開「進度」…',
};

export const UI: Record<Locale, UiStrings> = {
  'en-US': en,
  'en-GB': enCommonwealth,
  'en-AU': enCommonwealth,
  'en-CA': enCommonwealth,
  de,
  es,
  'es-MX': esMX,
  fr,
  'fr-CA': fr,
  ja,
  ko,
  'pt-BR': ptBR,
  ru,
  'zh-Hans': zhHans,
  'zh-Hant': zhHant,
};
