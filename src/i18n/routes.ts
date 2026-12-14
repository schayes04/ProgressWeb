// Route table: every page key and its URL path in each locale.
// Latin-script locales get translated slugs (ASCII, without accents); Arabic,
// Greek, Hebrew, Hindi, Japanese, Korean, Russian, Thai, Ukrainian and Chinese
// use the English slugs so links stay readable when shared (Google indexes
// either form).

import { LOCALES, DEFAULT_LOCALE, localeInfo, type Locale } from './locales';
import type { CalculatorKey, TemplateKey } from '../content/types';

export const TEMPLATE_KEYS: TemplateKey[] = ['savings', 'debt', 'reading', 'running', 'water', 'weight', 'habits'];

/** The free calculators, in footer and card order. Each pairs with the resolution template of the same key. */
export const CALCULATOR_KEYS: CalculatorKey[] = ['savings', 'debt', 'reading', 'running', 'water', 'weight'];

/** The New Year's resolution pages: the tracker (hub), the guide and one page per template, all under the hub's path. */
export type ResolutionKey = 'resolutions' | 'resolutions-guide' | `resolution-${TemplateKey}`;

/** The free calculators: the list (hub) and one page per calculator, all under the hub's path. */
export type CalculatorPageKey = 'calculators' | `calculator-${CalculatorKey}`;

export type PageKey = 'home' | 'features' | 'support' | 'policies' | ResolutionKey | CalculatorPageKey;

export const templatePage = (key: TemplateKey): ResolutionKey => `resolution-${key}`;
export const calculatorPage = (key: CalculatorKey): CalculatorPageKey => `calculator-${key}`;

export const RESOLUTION_KEYS: ResolutionKey[] = ['resolutions', 'resolutions-guide', ...TEMPLATE_KEYS.map(templatePage)];
export const CALCULATOR_PAGE_KEYS: CalculatorPageKey[] = ['calculators', ...CALCULATOR_KEYS.map(calculatorPage)];

export const PAGE_KEYS: PageKey[] = ['home', 'features', 'support', 'policies', ...RESOLUTION_KEYS, ...CALCULATOR_PAGE_KEYS];

export const isResolutionPage = (key: PageKey | undefined): key is ResolutionKey => Boolean(key?.startsWith('resolution'));
export const isCalculatorPage = (key: PageKey | undefined): key is CalculatorPageKey => Boolean(key?.startsWith('calculator'));

/** The template a page is for, if it's a template page. */
export const templateOf = (key: PageKey): TemplateKey | undefined =>
  key.startsWith('resolution-') ? (key.slice('resolution-'.length) as TemplateKey) : undefined;

/** The calculator a page is for, if it's a calculator page. */
export const calculatorOf = (key: PageKey): CalculatorKey | undefined =>
  key.startsWith('calculator-') ? (key.slice('calculator-'.length) as CalculatorKey) : undefined;

/** The calculator for a resolution template, if it has one (habits doesn't). */
export const calculatorFor = (key: TemplateKey): CalculatorKey | undefined =>
  (CALCULATOR_KEYS as TemplateKey[]).includes(key) ? (key as CalculatorKey) : undefined;

interface Slugs {
  features: string;
  support: string;
  resolutions: string;
  guide: string;
  templates: Record<TemplateKey, string>;
  calculators: string;
  calculator: Record<CalculatorKey, string>;
}

const EN: Slugs = {
  features: 'features', support: 'support', resolutions: 'new-years-resolutions', guide: 'how-to-keep',
  templates: { savings: 'save-money', debt: 'pay-off-debt', reading: 'read-more-books', running: 'running', water: 'drink-more-water', weight: 'lose-weight', habits: 'build-a-habit' },
  calculators: 'calculators',
  calculator: { savings: 'savings-goal', debt: 'debt-payoff', reading: 'reading-goal', running: 'running-goal', water: 'water-intake', weight: 'weight-goal' },
};
const DE: Slugs = {
  features: 'funktionen', support: 'hilfe', resolutions: 'neujahrsvorsaetze', guide: 'durchhalten',
  templates: { savings: 'geld-sparen', debt: 'schulden-abbezahlen', reading: 'mehr-lesen', running: 'laufen', water: 'mehr-wasser-trinken', weight: 'abnehmen', habits: 'gewohnheit-aufbauen' },
  calculators: 'rechner',
  calculator: { savings: 'sparziel', debt: 'schulden-tilgen', reading: 'leseziel', running: 'laufziel', water: 'trinkmenge', weight: 'wunschgewicht' },
};
// Spain and Mexico share slugs except where the app (es vs es-419) and everyday
// usage differ: saldar/pagar deudas, beber/tomar agua, perder/bajar de peso.
const ES: Slugs = {
  features: 'funciones', support: 'ayuda', resolutions: 'propositos-de-ano-nuevo', guide: 'como-cumplirlos',
  templates: { savings: 'ahorrar-dinero', debt: 'saldar-deudas', reading: 'leer-mas', running: 'correr', water: 'beber-mas-agua', weight: 'perder-peso', habits: 'crear-un-habito' },
  calculators: 'calculadoras',
  calculator: { savings: 'meta-de-ahorro', debt: 'pago-de-deudas', reading: 'meta-de-lectura', running: 'meta-de-kilometros', water: 'agua-al-dia', weight: 'peso-objetivo' },
};
const ES_MX: Slugs = {
  ...ES,
  templates: { ...ES.templates, debt: 'pagar-deudas', water: 'tomar-mas-agua', weight: 'bajar-de-peso' },
  calculator: { ...ES.calculator, weight: 'peso-meta' },
};
const FR: Slugs = {
  features: 'fonctionnalites', support: 'aide', resolutions: 'resolutions-du-nouvel-an', guide: 'comment-les-tenir',
  templates: { savings: 'economiser', debt: 'rembourser-ses-dettes', reading: 'lire-plus', running: 'course-a-pied', water: 'boire-plus-d-eau', weight: 'perdre-du-poids', habits: 'prendre-une-habitude' },
  calculators: 'calculateurs',
  calculator: { savings: 'objectif-epargne', debt: 'remboursement-de-dettes', reading: 'objectif-lecture', running: 'objectif-course', water: 'eau-par-jour', weight: 'objectif-poids' },
};
const PT_BR: Slugs = {
  features: 'recursos', support: 'ajuda', resolutions: 'metas-de-ano-novo', guide: 'como-cumprir',
  templates: { savings: 'economizar-dinheiro', debt: 'quitar-dividas', reading: 'ler-mais', running: 'corrida', water: 'beber-mais-agua', weight: 'perder-peso', habits: 'criar-um-habito' },
  calculators: 'calculadoras',
  calculator: { savings: 'meta-de-economia', debt: 'quitacao-de-dividas', reading: 'meta-de-leitura', running: 'meta-de-corrida', water: 'agua-por-dia', weight: 'meta-de-peso' },
};

// Portugal: the European wording (poupar, funcionalidades, objetivo).
const PT_PT: Slugs = {
  features: 'funcionalidades', support: 'ajuda', resolutions: 'resolucoes-de-ano-novo', guide: 'como-cumprir',
  templates: { savings: 'poupar-dinheiro', debt: 'pagar-dividas', reading: 'ler-mais', running: 'corrida', water: 'beber-mais-agua', weight: 'perder-peso', habits: 'criar-um-habito' },
  calculators: 'calculadoras',
  calculator: { savings: 'objetivo-de-poupanca', debt: 'pagamento-de-dividas', reading: 'objetivo-de-leitura', running: 'objetivo-de-corrida', water: 'agua-por-dia', weight: 'peso-objetivo' },
};
const CA: Slugs = {
  features: 'funcions', support: 'ajuda', resolutions: 'proposits-d-any-nou', guide: 'com-complir-los',
  templates: { savings: 'estalviar-diners', debt: 'pagar-deutes', reading: 'llegir-mes', running: 'correr', water: 'beure-mes-aigua', weight: 'perdre-pes', habits: 'crear-un-habit' },
  calculators: 'calculadores',
  calculator: { savings: 'objectiu-d-estalvi', debt: 'pagament-de-deutes', reading: 'objectiu-de-lectura', running: 'objectiu-de-cursa', water: 'aigua-al-dia', weight: 'pes-objectiu' },
};
const CS: Slugs = {
  features: 'funkce', support: 'napoveda', resolutions: 'novorocni-predsevzeti', guide: 'jak-je-dodrzet',
  templates: { savings: 'usetrit-penize', debt: 'splatit-dluhy', reading: 'cist-vic', running: 'beh', water: 'pit-vic-vody', weight: 'zhubnout', habits: 'vytvorit-navyk' },
  calculators: 'kalkulacky',
  calculator: { savings: 'cil-sporeni', debt: 'splaceni-dluhu', reading: 'ctenarsky-cil', running: 'bezecky-cil', water: 'pitny-rezim', weight: 'cilova-vaha' },
};
const DA: Slugs = {
  features: 'funktioner', support: 'hjaelp', resolutions: 'nytaarsforsaetter', guide: 'saadan-holder-du-dem',
  templates: { savings: 'spar-penge', debt: 'betal-gaeld-af', reading: 'laes-mere', running: 'loeb', water: 'drik-mere-vand', weight: 'tab-dig', habits: 'skab-en-vane' },
  calculators: 'beregnere',
  calculator: { savings: 'opsparingsmaal', debt: 'gaeldsafvikling', reading: 'laesemaal', running: 'loebemaal', water: 'vand-om-dagen', weight: 'maalvaegt' },
};
const FI: Slugs = {
  features: 'ominaisuudet', support: 'ohjeet', resolutions: 'uudenvuodenlupaukset', guide: 'nain-pidat-ne',
  templates: { savings: 'saasta-rahaa', debt: 'maksa-velat', reading: 'lue-enemman', running: 'juoksu', water: 'juo-enemman-vetta', weight: 'laihdu', habits: 'luo-tapa' },
  calculators: 'laskurit',
  calculator: { savings: 'saastotavoite', debt: 'velkojen-maksu', reading: 'lukutavoite', running: 'juoksutavoite', water: 'veden-tarve', weight: 'tavoitepaino' },
};
const FIL: Slugs = {
  features: 'mga-feature', support: 'tulong', resolutions: 'new-year-resolution', guide: 'paano-tuparin',
  templates: { savings: 'mag-ipon', debt: 'magbayad-ng-utang', reading: 'magbasa-nang-mas-marami', running: 'pagtakbo', water: 'uminom-ng-mas-maraming-tubig', weight: 'magpapayat', habits: 'bumuo-ng-ugali' },
  calculators: 'mga-calculator',
  calculator: { savings: 'layunin-sa-ipon', debt: 'pagbabayad-ng-utang', reading: 'layunin-sa-pagbabasa', running: 'layunin-sa-pagtakbo', water: 'tubig-bawat-araw', weight: 'target-na-timbang' },
};
const HU: Slugs = {
  features: 'funkciok', support: 'sugo', resolutions: 'ujevi-fogadalmak', guide: 'igy-tartsd-be',
  templates: { savings: 'penzt-sporolni', debt: 'adossag-torlesztese', reading: 'tobbet-olvasni', running: 'futas', water: 'tobb-vizet-inni', weight: 'fogyas', habits: 'szokas-kialakitasa' },
  calculators: 'kalkulatorok',
  calculator: { savings: 'megtakaritasi-cel', debt: 'hiteltorlesztes', reading: 'olvasasi-cel', running: 'futasi-cel', water: 'napi-vizszukseglet', weight: 'celsuly' },
};
const ID: Slugs = {
  features: 'fitur', support: 'bantuan', resolutions: 'resolusi-tahun-baru', guide: 'cara-menepatinya',
  templates: { savings: 'menabung', debt: 'melunasi-utang', reading: 'membaca-lebih-banyak', running: 'lari', water: 'minum-lebih-banyak-air', weight: 'menurunkan-berat-badan', habits: 'membangun-kebiasaan' },
  calculators: 'kalkulator',
  calculator: { savings: 'target-tabungan', debt: 'pelunasan-utang', reading: 'target-membaca', running: 'target-lari', water: 'kebutuhan-air', weight: 'target-berat-badan' },
};
const IT: Slugs = {
  features: 'funzionalita', support: 'assistenza', resolutions: 'buoni-propositi', guide: 'come-mantenerli',
  templates: { savings: 'risparmiare', debt: 'saldare-i-debiti', reading: 'leggere-di-piu', running: 'corsa', water: 'bere-piu-acqua', weight: 'perdere-peso', habits: 'creare-un-abitudine' },
  calculators: 'calcolatori',
  calculator: { savings: 'obiettivo-di-risparmio', debt: 'estinzione-debiti', reading: 'obiettivo-di-lettura', running: 'obiettivo-di-corsa', water: 'acqua-al-giorno', weight: 'peso-obiettivo' },
};
const MS: Slugs = {
  features: 'ciri', support: 'bantuan', resolutions: 'azam-tahun-baharu', guide: 'cara-mengekalkannya',
  templates: { savings: 'menabung', debt: 'langsaikan-hutang', reading: 'membaca-lebih-banyak', running: 'larian', water: 'minum-lebih-banyak-air', weight: 'turunkan-berat-badan', habits: 'membina-tabiat' },
  calculators: 'kalkulator',
  calculator: { savings: 'sasaran-simpanan', debt: 'pembayaran-hutang', reading: 'sasaran-membaca', running: 'sasaran-larian', water: 'keperluan-air', weight: 'sasaran-berat-badan' },
};
const NB: Slugs = {
  features: 'funksjoner', support: 'hjelp', resolutions: 'nyttarsforsetter', guide: 'slik-holder-du-dem',
  templates: { savings: 'spar-penger', debt: 'nedbetal-gjeld', reading: 'les-mer', running: 'loping', water: 'drikk-mer-vann', weight: 'ga-ned-i-vekt', habits: 'bygg-en-vane' },
  calculators: 'kalkulatorer',
  calculator: { savings: 'sparemal', debt: 'nedbetaling-av-gjeld', reading: 'lesemal', running: 'lopemal', water: 'vann-per-dag', weight: 'malvekt' },
};
const NL: Slugs = {
  features: 'functies', support: 'help', resolutions: 'goede-voornemens', guide: 'zo-hou-je-ze-vol',
  templates: { savings: 'geld-sparen', debt: 'schulden-aflossen', reading: 'meer-lezen', running: 'hardlopen', water: 'meer-water-drinken', weight: 'afvallen', habits: 'gewoonte-opbouwen' },
  calculators: 'calculators',
  calculator: { savings: 'spaardoel', debt: 'schulden-afbetalen', reading: 'leesdoel', running: 'hardloopdoel', water: 'water-per-dag', weight: 'streefgewicht' },
};
const PL: Slugs = {
  features: 'funkcje', support: 'pomoc', resolutions: 'postanowienia-noworoczne', guide: 'jak-ich-dotrzymac',
  templates: { savings: 'oszczedzanie', debt: 'splata-dlugow', reading: 'czytanie-ksiazek', running: 'bieganie', water: 'picie-wody', weight: 'odchudzanie', habits: 'nowy-nawyk' },
  calculators: 'kalkulatory',
  calculator: { savings: 'cel-oszczednosciowy', debt: 'splata-zadluzenia', reading: 'cel-czytelniczy', running: 'cel-biegowy', water: 'ile-wody-pic', weight: 'waga-docelowa' },
};
const RO: Slugs = {
  features: 'functii', support: 'ajutor', resolutions: 'rezolutii-de-anul-nou', guide: 'cum-sa-le-respecti',
  templates: { savings: 'economisire', debt: 'plata-datoriilor', reading: 'citeste-mai-mult', running: 'alergare', water: 'bea-mai-multa-apa', weight: 'slabire', habits: 'un-obicei-nou' },
  calculators: 'calculatoare',
  calculator: { savings: 'obiectiv-de-economii', debt: 'achitarea-datoriilor', reading: 'obiectiv-de-lectura', running: 'obiectiv-de-alergare', water: 'apa-pe-zi', weight: 'greutate-tinta' },
};
const SK: Slugs = {
  features: 'funkcie', support: 'pomoc', resolutions: 'novorocne-predsavzatia', guide: 'ako-ich-dodrzat',
  templates: { savings: 'usetrit-peniaze', debt: 'splatit-dlhy', reading: 'citat-viac', running: 'beh', water: 'pit-viac-vody', weight: 'schudnut', habits: 'vytvorit-si-navyk' },
  calculators: 'kalkulacky',
  calculator: { savings: 'ciel-sporenia', debt: 'splatenie-dlhov', reading: 'citatelsky-ciel', running: 'bezecky-ciel', water: 'pitny-rezim', weight: 'cielova-hmotnost' },
};
const SV: Slugs = {
  features: 'funktioner', support: 'hjalp', resolutions: 'nyarslofte', guide: 'sa-haller-du-dem',
  templates: { savings: 'spara-pengar', debt: 'betala-av-skulder', reading: 'las-mer', running: 'lopning', water: 'drick-mer-vatten', weight: 'ga-ner-i-vikt', habits: 'skapa-en-vana' },
  calculators: 'raknare',
  calculator: { savings: 'sparmal', debt: 'avbetalning-av-skulder', reading: 'lasmal', running: 'lopmal', water: 'vatten-per-dag', weight: 'malvikt' },
};
const TR: Slugs = {
  features: 'ozellikler', support: 'yardim', resolutions: 'yeni-yil-hedefleri', guide: 'hedeflerine-sadik-kal',
  templates: { savings: 'para-biriktirme', debt: 'borc-kapatma', reading: 'daha-cok-kitap-okuma', running: 'kosu', water: 'daha-cok-su-icme', weight: 'kilo-verme', habits: 'aliskanlik-edinme' },
  calculators: 'hesaplayicilar',
  calculator: { savings: 'birikim-hedefi', debt: 'borc-odeme', reading: 'okuma-hedefi', running: 'kosu-hedefi', water: 'gunluk-su', weight: 'hedef-kilo' },
};
const VI: Slugs = {
  features: 'tinh-nang', support: 'tro-giup', resolutions: 'muc-tieu-nam-moi', guide: 'cach-giu-vung',
  templates: { savings: 'tiet-kiem-tien', debt: 'tra-no', reading: 'doc-sach-nhieu-hon', running: 'chay-bo', water: 'uong-nhieu-nuoc', weight: 'giam-can', habits: 'tao-thoi-quen' },
  calculators: 'cong-cu-tinh',
  calculator: { savings: 'muc-tieu-tiet-kiem', debt: 'tra-no-the-tin-dung', reading: 'muc-tieu-doc-sach', running: 'muc-tieu-chay-bo', water: 'luong-nuoc-moi-ngay', weight: 'can-nang-muc-tieu' },
};

const SLUGS: Record<Locale, Slugs> = {
  'en-US': EN, 'en-GB': EN, 'en-AU': EN, 'en-CA': EN,
  ca: CA, cs: CS, da: DA, de: DE, es: ES, 'es-MX': ES_MX, fi: FI, fil: FIL, fr: FR, 'fr-CA': FR,
  hu: HU, id: ID, it: IT, ms: MS, nb: NB, nl: NL, pl: PL, 'pt-BR': PT_BR, 'pt-PT': PT_PT,
  ro: RO, sk: SK, sv: SV, tr: TR, vi: VI,
  ar: EN, el: EN, he: EN, hi: EN, ja: EN, ko: EN, ru: EN, th: EN, uk: EN, 'zh-Hans': EN, 'zh-Hant': EN,
};

/** Path segments (no locale prefix) for a page in a locale. */
const segments = (key: PageKey, locale: Locale): string[] => {
  const slugs = SLUGS[locale];
  if (key === 'home') return [];
  if (key === 'policies') return ['policies'];
  if (key === 'features' || key === 'support') return [slugs[key]];
  if (key === 'resolutions') return [slugs.resolutions];
  if (key === 'resolutions-guide') return [slugs.resolutions, slugs.guide];
  if (key === 'calculators') return [slugs.calculators];
  const calculator = calculatorOf(key);
  if (calculator) return [slugs.calculators, slugs.calculator[calculator]];
  return [slugs.resolutions, slugs.templates[templateOf(key)!]];
};

/** Pages built only in English. Every locale links to the English page. */
const ENGLISH_ONLY: PageKey[] = ['policies'];

/** Whether a page is built in a locale at all. */
export const isBuilt = (key: PageKey, locale: Locale): boolean =>
  !ENGLISH_ONLY.includes(key) || locale === DEFAULT_LOCALE;

/** Site-relative URL with leading and trailing slash, e.g. /de/funktionen/. */
export const pathFor = (key: PageKey, locale: Locale): string => {
  if (!isBuilt(key, locale)) return pathFor(key, DEFAULT_LOCALE);
  const parts = [localeInfo(locale).prefix, ...segments(key, locale)].filter(Boolean);
  return parts.length ? `/${parts.join('/')}/` : '/';
};

/** Every (locale, key) pair the site builds. */
export const allRoutes = () =>
  LOCALES.flatMap(({ code }) =>
    PAGE_KEYS.filter((key) => isBuilt(key, code)).map((key) => ({ locale: code, key, path: pathFor(key, code) })));
