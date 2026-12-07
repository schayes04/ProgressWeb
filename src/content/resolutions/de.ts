// Neujahrsvorsätze, German. Voice ("du"), terms and app names follow the app's
// TRANSLATION_GLOSSARY.md; the Add Tracker words are the app's own strings.
// Search terms: Neujahrsvorsätze, gute Vorsätze, Vorsätze durchhalten, Sparziel,
// 52-Wochen-Challenge, Leseziel, Abnehmen, Gewohnheiten.

import type { ResolutionsContent } from '../types';

const content: ResolutionsContent = {
  hub: {
    meta: {
      title: 'Neujahrsvorsätze {year} verfolgen und durchhalten | Fortschritt',
      description: 'Mach aus deinen Vorsätzen für {year} Ziele, die du siehst: ein Zielwert, ein Stichtag und das Tempo dorthin. Mit Vorlagen fürs Sparen, Lesen, Laufen und mehr.',
    },
    name: 'Neujahrsvorsätze',
    h1: 'Gute Vorsätze, die das ganze Jahr halten',
    intro: 'Gib jedem Vorsatz eine Zahl und ein Datum. Fortschritt zeigt dir, wie weit du schon bist, wie viel heute dran ist und ob du es bis zum {date:12-31} schaffst.',
    whyTitle: 'Warum Vorsätze einschlafen und wie Tracking hilft',
    whyBody: 'Die meisten Vorsätze enden nicht mit dem Entschluss aufzuhören. Sie schlafen ein, ein verpasster Tag nach dem anderen, weil dir nichts zeigt, dass du zurückfällst, bis es zu spät zum Aufholen scheint. Mit einem Tracker hast du deinen Stand jeden Tag vor Augen.',
    benefits: [
      { title: 'Eine Zahl statt eines Wunsches', body: 'Aus „mehr lesen“ werden 24 Bücher bis zum {date:12-31}. Ein klarer Zielwert sagt dir genau, wann du es geschafft hast.' },
      { title: 'Das Tempo für heute', body: 'Fortschritt rechnet aus, wie viel du jeden Tag schaffen musst, um rechtzeitig fertig zu sein, und passt es bei jedem Eintrag an.' },
      { title: 'Immer im Blick', body: 'Widgets auf dem Home-Bildschirm und dem Sperrbildschirm halten deine Vorsätze dort, wo du sie jeden Tag siehst.' },
    ],
    templatesTitle: 'Vorlagen für deine Vorsätze',
    templatesIntro: 'Starte mit einem fertigen Ziel: mit den Werten, die du in Fortschritt einträgst, und dem, was jeden Monat, jede Woche und jeden Tag nötig ist.',
    stepsTitle: 'Deine Vorsätze in drei Schritten einrichten',
    steps: [
      { title: 'Wähle ein bis drei Vorsätze', body: 'Weniger Ziele bekommen mehr Aufmerksamkeit. Fang mit denen an, die dir dieses Jahr am wichtigsten sind.' },
      { title: 'Lege für jeden einen Tracker an', body: 'Gib ihm einen Zielwert und den {date:12-31} als Stichtag oder ein tägliches oder wöchentliches Ziel, das von selbst neu beginnt.' },
      { title: 'Erfasse unterwegs', body: 'Tippe auf eine Schnellaktion oder ein Widget, sobald du vorankommst, und schau einmal pro Woche auf dein Tempo.' },
    ],
    guideKicker: 'Ratgeber',
    guideTitle: 'So hältst du deine Neujahrsvorsätze durch',
    guideBody: 'Acht Gewohnheiten, gestützt auf Studien, mit denen Vorsätze über den Januar hinaus halten.',
    guideLink: 'Zum Ratgeber',
    faqTitle: 'Fragen',
    faq: [
      { q: 'Wie verfolge ich meine Neujahrsvorsätze?', a: 'Lege in Fortschritt für jeden Vorsatz einen Tracker an. Gib ihm einen Zielwert, etwa 24 Bücher oder {money:5000}, und einen Stichtag am Jahresende. Erfasse jeden Schritt nach vorn, und Fortschritt zeigt dir, wie weit du bist und wie viel jeden Tag noch dran ist.' },
      { q: 'Was ist ein guter Neujahrsvorsatz?', a: 'Einer, den du messen kannst. Statt „mehr sparen“ nimm dir einen Betrag und ein Datum vor. Eine große Studie zu Neujahrsvorsätzen hat außerdem gezeigt, dass Ziele, mit etwas anzufangen, besser funktionieren als Ziele, mit etwas aufzuhören. „Jeden Tag spazieren gehen“ schlägt also „weniger herumsitzen“.' },
      { q: 'Was, wenn ich zurückfalle?', a: 'Mach weiter. Dein Tagestempo passt sich bei jedem Eintrag an, sodass du immer weißt, was zum Aufholen nötig ist. Passt das Ziel nicht mehr zu deinem Jahr, ändere den Zielwert oder verschiebe den Stichtag. Ein kleineres Ziel, das du erreichst, ist besser als ein großes, das du aufgibst.' },
      { q: 'Kann ich einen Vorsatz verfolgen, der sich täglich oder wöchentlich wiederholt?', a: 'Ja. Lass den Tracker täglich, wöchentlich oder monatlich zurücksetzen, etwa für 8 Gläser Wasser am Tag oder 3 Workouts pro Woche. Er beginnt von selbst neu und behält jeden vergangenen Zeitraum in seinem Verlauf.' },
      { q: 'Muss ich am {date:01-01} anfangen?', a: 'Nein. Ein Tracker kann an jedem Tag beginnen, und sein Tempo wird aus den verbleibenden Tagen berechnet. Mitte Januar oder im März anzufangen funktioniert genauso gut.' },
    ],
    ctaTitle: 'Starte deine Vorsätze für {year}',
    ctaBody: 'Fortschritt für iPhone, iPad und Mac.',
  },

  guide: {
    meta: {
      title: 'Neujahrsvorsätze durchhalten: 8 Tipps für {year} | Fortschritt',
      description: 'Acht Wege, gestützt auf Studien, wie du deine Neujahrsvorsätze über den Januar hinaus durchhältst: messbare Ziele, das richtige Tempo, Tracking und Neustarts.',
    },
    name: 'Durchhalten',
    h1: 'So hältst du deine Neujahrsvorsätze durch',
    intro: 'In einer großen Studie gaben 55 % der Menschen mit Neujahrsvorsätzen an, sie ein Jahr später eingehalten zu haben. Mit diesen acht Gewohnheiten gehörst du dazu.',
    sections: [
      {
        title: 'Nimm dir weniger vor',
        body: ['Jeder Vorsatz kämpft um dieselbe Zeit und Willenskraft. Wähle die ein bis drei, die dir dieses Jahr am wichtigsten sind, und schenk ihnen deine volle Aufmerksamkeit. Weitere kannst du dazunehmen, sobald die ersten zur Gewohnheit geworden sind.'],
      },
      {
        title: 'Fang etwas an, statt mit etwas aufzuhören',
        body: ['In einer Studie mit mehr als 1.000 Menschen hatten diejenigen, die etwas Neues anfangen wollten, nach einem Jahr häufiger Erfolg als diejenigen, die mit etwas aufhören wollten: 59 % gegenüber 47 % ([PLOS ONE, 2020](https://doi.org/10.1371/journal.pone.0234097)). „Jeden Tag spazieren gehen“ funktioniert besser als „weniger herumsitzen“.'],
      },
      {
        title: 'Mach eine Zahl und ein Datum daraus',
        body: ['„Fit werden“ ist ein Wunsch. „150 Workouts bis zum {date:12-31}“ ist ein Ziel, das du überprüfen kannst. Der Zielwert sagt dir, wann du es geschafft hast, und das Datum, wie schnell du sein musst.'],
      },
      {
        title: 'Rechne das Tempo aus',
        body: ['Teile den Zielwert durch die Wochen oder Tage, die du hast. {money:5000} in einem Jahr zu sparen sind etwa {money:96} pro Woche, und 24 Bücher zu lesen sind etwa 20 Seiten am Tag. Eine Zahl für den Tag oder die Woche ist viel leichter umzusetzen als eine fürs ganze Jahr. Fortschritt rechnet das für dich aus und passt es bei jedem Eintrag an.'],
      },
      {
        title: 'Verfolge deinen Fortschritt',
        body: ['Eine Auswertung von 138 Studien ergab, dass Menschen, die ihren Fortschritt beobachteten, ihre Ziele eher erreichten, und dass der Effekt größer war, wenn sie ihn aufschrieben oder mit anderen teilten ([Psychological Bulletin](https://www.apa.org/news/press/releases/2015/10/progress-goals)). Erfasse jeden Schritt sofort, solange er frisch ist.'],
      },
      {
        title: 'Plane, wann und wo',
        body: ['Leg genau fest, wann du handelst: „Nach dem Abendessen lese ich 20 Minuten.“ Eine Auswertung von 94 Studien ergab, dass solche Wenn-dann-Pläne einen mittleren bis starken Effekt darauf haben, Ziele zu erreichen ([Gollwitzer und Sheeran, 2006](https://www.socmot.uni-konstanz.de/publications/implementation-intentions-and-goal-achievement-meta-analysis-effects-and-processes)). Eine Erinnerung zu dieser Zeit hilft zusätzlich.'],
      },
      {
        title: 'Behalte es im Blick',
        body: ['Aus den Augen, aus dem Sinn. Leg deine Tracker in ein Widget auf dem Home-Bildschirm oder dem Sperrbildschirm, damit du deinen Stand jedes Mal siehst, wenn du dein iPhone in die Hand nimmst.'],
      },
      {
        title: 'Rechne mit Aussetzern und plane den Neustart',
        body: ['Jeder lässt mal einen Tag aus. Entscheidend ist, was danach passiert: Lass möglichst nie zwei Tage hintereinander aus. Liegst du zurück, zeigt dir dein Tempo genau, was zum Aufholen nötig ist. Und passt das Ziel nicht mehr zu deinem Leben, ändere den Zielwert oder das Datum, statt aufzugeben.'],
      },
    ],
    templatesTitle: 'Starte mit einer Vorlage',
  },

  templates: {
    savings: {
      meta: {
        title: 'Sparziel-Tracker: {money:5000} sparen im Jahr {year} | Fortschritt',
        description: 'Vorlage für deinen Sparvorsatz: {money:5000} im Jahr {year} sparen, etwa {money:96} pro Woche. Sieh den Plan, richte ihn in Fortschritt ein und sieh dein Erspartes wachsen.',
      },
      name: 'Geld sparen',
      card: '{money:5000} bis zum Jahresende sparen',
      h1: '{money:5000} sparen im Jahr {year}',
      intro: 'Ein Sparziel ist einer der am leichtesten messbaren Vorsätze, denn jede Einzahlung ist eine Zahl. So richtest du es ein, und so viel ist jeden Monat, jede Woche und jeden Tag nötig.',
      setup: 'Lege einen Tracker in deiner Währung an, mit {money:5000} als Zielwert und dem {date:12-31} als Stichtag. Fortschritt zeigt dir dann, wie viel du jeden Tag zurücklegen musst, und zwei Schnellaktionen erfassen eine Einzahlung mit einem Fingertipp.',
      pace: [
        { label: 'Pro Monat', value: '{money:417}' },
        { label: 'Pro Woche', value: '{money:96}' },
        { label: 'Pro Tag', value: '{money:14}' },
      ],
      paceNote: 'Du fängst nach dem {date:01-01} an? Fortschritt berechnet das Tempo aus den Tagen, die dir bleiben.',
      tips: [
        { title: 'Zahl dich zuerst selbst', body: 'Richte am Zahltag einen Dauerauftrag aufs Sparkonto ein und erfasse ihn am selben Tag in Fortschritt.' },
        { title: 'Erfasse auch kleine Erfolge', body: 'Geld, das du durch einen verkniffenen Spontankauf behältst, zählt mit. Leg es zur Seite und erfasse es.' },
        { title: 'Benenne es nach dem Grund', body: 'Nenn den Tracker nach seinem Zweck, etwa Notgroschen oder Sommerurlaub. Ein Ziel mit einem Sinn hältst du leichter durch.' },
      ],
      variant: { title: 'Probier die 52-Wochen-Challenge', body: 'Spare in Woche eins {money:1}, in Woche zwei {money:2} und so weiter, bis {money:52} in Woche 52. Setz den Zielwert auf die Gesamtsumme von {money:1378} und erfasse jede Woche den Betrag, den du zurückgelegt hast.' },
    },
    debt: {
      meta: {
        title: 'Schulden-Tracker: {money:6000} abbezahlen im Jahr {year} | Fortschritt',
        description: 'Vorlage für deinen Vorsatz, Schulden abzubauen: {money:6000} im Jahr {year} abbezahlen, {money:500} pro Monat. Erfasse jede Rate und sieh, wann du schuldenfrei bist.',
      },
      name: 'Schulden abbezahlen',
      card: '{money:6000} Schulden in einem Jahr abbezahlen',
      h1: '{money:6000} Schulden abbezahlen im Jahr {year}',
      intro: 'Zuzusehen, wie ein Kontostand schrumpft, motiviert wie kaum etwas anderes. Verfolge, was du schon abbezahlt hast, und jede Rate bringt dich sichtbar weiter.',
      setup: 'Lege einen Tracker an, der von {money:0} bis zu dem Betrag hochzählt, den du abbezahlen willst, mit dem {date:12-31} als Stichtag, und erfasse jede Rate, sobald du sie zahlst. Du willst lieber sehen, wie der Betrag sinkt? Dann setz den Startwert auf deine Schulden und den Zielwert auf {money:0}.',
      pace: [
        { label: 'Pro Monat', value: '{money:500}' },
        { label: 'Pro Woche', value: '{money:115}' },
        { label: 'Pro Tag', value: '{money:16}' },
      ],
      paceNote: 'Du zahlst mehr als die Mindestrate? Erfasse auch das Extra und sieh, wie dein Zieldatum näher rückt.',
      tips: [
        { title: 'Wähle eine Methode', body: 'Zahl zuerst die kleinste Schuld ab, um schnelle Erfolge zu sehen (Schneeball-Methode), oder die mit dem höchsten Zins, um insgesamt weniger zu zahlen (Lawinen-Methode).' },
        { title: 'Ein Tracker pro Schuld', body: 'Verfolge jede Karte und jeden Kredit einzeln und fasse sie in einer Kategorie zusammen, um alle zusammen zu sehen.' },
        { title: 'Erfasse Raten am Zahltag', body: 'Eine monatliche Erinnerung am Zahltag hält die Gewohnheit am Laufen.' },
      ],
      variant: { title: 'Schuldenfrei bis zu einem Datum', body: 'Du hast ein Datum im Kopf, etwa vor einem Umzug oder einer Hochzeit? Mach es zum Stichtag, und Fortschritt zeigt dir, wie viel du jeden Tag abbezahlen musst, um es zu schaffen.' },
    },
    reading: {
      meta: {
        title: 'Leseziel-Tracker: 24 Bücher lesen im Jahr {year} | Fortschritt',
        description: 'Vorlage für deinen Lesevorsatz: 24 Bücher im Jahr {year}, zwei pro Monat. Erfasse jedes Buch, sieh dein Tempo und wisse, ob du dein Leseziel erreichst.',
      },
      name: 'Mehr lesen',
      card: '24 Bücher in diesem Jahr lesen',
      h1: '24 Bücher lesen im Jahr {year}',
      intro: 'Zwei Bücher pro Monat ergeben bis zum Jahresende 24. Erfasse jedes Buch, das du beendest, und sieh, ob du deinem Leseziel voraus bist oder einen Zahn zulegen musst.',
      setup: 'Lege einen Tracker mit der Einheit „Bücher“ an, mit 24 als Zielwert und dem {date:12-31} als Stichtag. Tippe auf die Schnellaktion, sobald du ein Buch beendet hast. Du zählst lieber Seiten? Dann wähle „Seiten“ als Einheit.',
      pace: [
        { label: 'Pro Monat', value: '2 Bücher' },
        { label: 'Pro Woche', value: 'Etwa 140 Seiten' },
        { label: 'Pro Tag', value: 'Etwa 20 Seiten' },
      ],
      paceNote: 'Die Seitenzahlen gelten für Bücher mit etwa 300 Seiten.',
      tips: [
        { title: 'Lies jeden Tag zur selben Zeit', body: 'Zehn Seiten zum Morgenkaffee oder vor dem Schlafen ergeben ein Buch im Monat.' },
        { title: 'Halte das nächste Buch bereit', body: 'Such dir das nächste Buch aus, bevor du das aktuelle beendest, damit keine Lücke entsteht.' },
        { title: 'Hörbücher zählen', body: 'Zuhören zählt. Ein kurzes Buch, das dich wieder in den Lesefluss bringt, auch.' },
      ],
      variant: { title: 'Mach eine tägliche Gewohnheit daraus', body: 'Wähle „Seiten“ als Einheit, setz den Zielwert auf 20 und lass den Tracker täglich zurücksetzen. Er beginnt jeden Morgen neu.' },
    },
    running: {
      meta: {
        title: '{distance:1000} laufen im Jahr {year}: Lauf-Tracker | Fortschritt',
        description: 'Vorlage für deinen Laufvorsatz: {distance:1000} im Jahr {year}, etwa {distance:19.2} pro Woche. Erfasse jeden Lauf, sieh dein Tempo und wann du es schaffst.',
      },
      name: 'Mehr laufen',
      card: '{distance:1000} in einem Jahr laufen',
      h1: '{distance:1000} laufen im Jahr {year}',
      intro: '{distance:1000} in einem Jahr klingt nach viel. Aufgeteilt sind es etwa {distance:19.2} pro Woche, also drei oder vier lockere Läufe. So verfolgst du es.',
      setup: 'Lege einen Tracker für deine Strecke an, mit {distance:1000} als Zielwert und dem {date:12-31} als Stichtag. Erfasse jeden Lauf mit einer Schnellaktion für deine übliche Strecke oder gib die genaue Zahl ein.',
      pace: [
        { label: 'Pro Monat', value: '{distance:83.3}' },
        { label: 'Pro Woche', value: '{distance:19.2}' },
        { label: 'Pro Tag', value: '{distance:2.7}' },
      ],
      paceNote: 'Die wenigsten laufen jeden Tag. Achte also auf den Wochenwert und lass dir von deiner Prognose zeigen, ob du auf Kurs bist.',
      tips: [
        { title: 'Steigere dich langsam', body: 'Viele Trainer raten, die Wochenstrecke um nicht mehr als etwa 10 % auf einmal zu erhöhen.' },
        { title: 'Leg fest, was zählt', body: 'Spaziergänge, Wanderungen und Läufe auf dem Laufband können alle zu einem Streckenziel zählen. Entscheide vorher, was dazugehört.' },
        { title: 'Plane für schwache Wochen', body: 'Urlaub und Erkältungen kommen vor. Ein bisschen mehr in guten Wochen verschafft dir einen Vorsprung, wenn du eine Pause brauchst.' },
      ],
      variant: { title: 'Zähle Läufe statt Strecke', body: 'Du fängst gerade erst an? Zähle Läufe statt Kilometer: Wähle „Workouts“ als Einheit und 150 als Zielwert, etwa drei pro Woche.' },
    },
    water: {
      meta: {
        title: 'Wasser-Tracker: 8 Gläser Wasser am Tag trinken | Fortschritt',
        description: 'Vorlage für deinen Vorsatz, mehr zu trinken: 8 Gläser Wasser am Tag, mit einem Tracker, der jeden Morgen neu beginnt. Jedes Glas mit einem Fingertipp erfassen.',
      },
      name: 'Mehr Wasser trinken',
      card: '8 Gläser am Tag, jeden Tag',
      h1: '8 Gläser Wasser am Tag trinken',
      intro: 'Mehr Wasser zu trinken ist ein Vorsatz, den du jeden einzelnen Tag gewinnen kannst. Ein Tracker, der jeden Morgen zurücksetzt, gibt dir ein frisches Ziel, und ein Fingertipp erfasst jedes Glas.',
      setup: 'Lege einen Tracker mit der Einheit „Gläser“ und 8 als Zielwert an und lass ihn täglich zurücksetzen. Mit Schnellaktionen für ein und zwei Gläser und einem Widget auf dem Home-Bildschirm erfasst du jedes Glas mit einem Fingertipp.',
      pace: [
        { label: 'Pro Tag', value: '8 Gläser' },
        { label: 'Pro Woche', value: '56 Gläser' },
        { label: 'Im Jahr', value: '{n:2920} Gläser' },
      ],
      paceNote: 'Acht Gläser sind ein verbreitetes Ziel, keine Regel. Wie viel du brauchst, hängt von dir ab, also wähle eine Zahl, die zu dir passt.',
      tips: [
        { title: 'Halte eine Flasche in Sichtweite', body: 'Eine volle Flasche auf dem Schreibtisch ist die einfachste Erinnerung, die es gibt.' },
        { title: 'Verknüpfe es mit Gewohnheiten', body: 'Ein Glas nach dem Aufstehen, eins zu jeder Mahlzeit und eins, wenn du nach Hause kommst, bringt dich schon weit.' },
        { title: 'Stell dir eine Erinnerung', body: 'Eine Erinnerung am Nachmittag rettet die Tage, an denen du es vergisst.' },
      ],
      variant: { title: 'Zähle Flaschen statt Gläser', body: 'Du trinkst aus einer Flasche? Benenne eine eigene Einheit, etwa „Flaschen“, und setz den Zielwert auf die Anzahl, die du jeden Tag schaffen willst.' },
    },
    weight: {
      meta: {
        title: 'Abnehm-Tracker: {weight:15|7} in sechs Monaten abnehmen | Fortschritt',
        description: 'Vorlage für deinen Abnehm-Vorsatz: {weight:15|7} bis zum {date:06-30} in gleichmäßigem Tempo. Erfasse dein Gewicht und sieh, ob du dein Ziel erreichst.',
      },
      name: 'Abnehmen',
      card: '{weight:15|7} in sechs Monaten abnehmen',
      h1: '{weight:15|7} in sechs Monaten abnehmen',
      intro: 'Ein Gewichtsziel klappt am besten in gleichmäßigem Tempo. Erfasse dein Gewicht einmal pro Woche, und Fortschritt zeigt dir, wie weit du schon bist und ob du dein Zieldatum schaffst.',
      setup: 'Setz den Startwert auf dein heutiges Gewicht und den Zielwert auf dein Wunschgewicht. Der Zielwert ist niedriger, also zählt der Tracker abwärts. Gib ihm den {date:06-30} als Stichtag und erfasse jedes Wiegen mit „Wert aktualisieren“.',
      pace: [
        { label: 'In sechs Monaten', value: '{weight:15|7}' },
        { label: 'Pro Monat', value: '{weight:2.5|1.2}' },
        { label: 'Pro Woche', value: '{weight:0.6|0.3}' },
      ],
      paceNote: 'Gesundheitsbehörden wie der britische NHS und die US-amerikanische CDC empfehlen ein gemächliches Tempo von etwa 0,5 bis 1 kg pro Woche. Sprich mit deiner Ärztin oder deinem Arzt über ein Ziel, das zu dir passt.',
      tips: [
        { title: 'Wieg dich immer am selben Tag', body: 'Das Gewicht schwankt von Tag zu Tag. Einmal pro Woche zur selben Tageszeit zeigt den echten Trend.' },
        { title: 'Achte auf den Trend, nicht den Tag', body: 'Das Diagramm auf der Seite des Trackers zeigt, wohin die Reise geht. Das zählt mehr als jeder einzelne Eintrag.' },
        { title: 'Verfolge auch die Gewohnheiten', body: 'Lege Tracker für das an, was dich ans Ziel bringt, etwa Workouts pro Woche oder Schritte am Tag.' },
      ],
      variant: { title: 'Verfolge lieber, was du tust', body: 'Wenn dich die Waage nicht motiviert, verfolge deine Gewohnheiten: Workouts pro Woche, Schritte am Tag oder selbst gekochte Mahlzeiten pro Woche, jeweils mit eigener Zurücksetzung.' },
    },
    habits: {
      meta: {
        title: 'Habit Tracker: 3-mal pro Woche trainieren | Fortschritt',
        description: 'Vorlage für deinen Gewohnheits-Vorsatz: dreimal pro Woche trainieren, mit einem Tracker, der jede Woche neu beginnt. Klappt für jede Gewohnheit.',
      },
      name: 'Gewohnheit aufbauen',
      card: 'Dreimal pro Woche trainieren',
      h1: 'Dreimal pro Woche trainieren',
      intro: 'Gewohnheiten entstehen Woche für Woche. Ein Tracker, der jede Woche zurücksetzt, gibt dir ein kleines, klares Ziel, und sein Verlauf zeigt jede Woche, in der du es geschafft hast.',
      setup: 'Lege einen Tracker mit der Einheit „Workouts“ und 3 als Zielwert an und lass ihn wöchentlich zurücksetzen. Mit einer Schnellaktion, die eins hinzufügt, erfasst du ein Workout mit einem Fingertipp.',
      pace: [
        { label: 'Pro Woche', value: '3 Workouts' },
        { label: 'Pro Monat', value: 'Etwa 13 Workouts' },
        { label: 'Im Jahr', value: '156 Workouts' },
      ],
      paceNote: 'Die Summe jeder Woche bleibt im Verlauf des Trackers, sodass du auf ein ganzes Jahr voller Wochen zurückblicken kannst.',
      tips: [
        { title: 'Fang kleiner an, als du denkst', body: 'Zwei Workouts pro Woche, die du nie auslässt, sind besser als fünf, die du nicht durchhältst. Erhöhe den Zielwert, sobald es leicht fällt.' },
        { title: 'Trag es in den Kalender ein', body: 'Leg die Tage und die Uhrzeit fest und stell dir eine Erinnerung dafür.' },
        { title: 'Lass nie zweimal aus', body: 'Ein ausgelassenes Workout ist ein Ausrutscher. Hol dir das nächste, und die Gewohnheit bleibt auf Kurs.' },
      ],
      variant: { title: 'Jede Gewohnheit funktioniert so', body: 'Übe 150 Minuten pro Woche ein Instrument, meditiere 10 Minuten am Tag oder lerne an 5 Tagen pro Woche eine Sprache. Wähle die Einheit, den Zielwert und wie oft der Tracker zurücksetzt.' },
    },
  },

  labels: {
    kicker: 'Vorlage für Neujahrsvorsätze',
    setupTitle: 'So richtest du es in Fortschritt ein',
    paceTitle: 'Was es braucht',
    tipsTitle: 'Tipps zum Durchhalten',
    moreTitle: 'Weitere Vorlagen',
    guideLink: 'So hältst du deine Vorsätze durch',
  },

  app: {
    addTracker: 'Tracker hinzufügen',
    name: 'Name',
    unit: 'Einheit',
    initialValue: 'Startwert',
    targetValue: 'Zielwert',
    dueDate: 'Stichtag',
    start: 'Beginn',
    resets: 'Zurücksetzung',
    daily: 'Täglich',
    weekly: 'Wöchentlich',
    quickActions: 'Schnellaktionen',
    addAmount: '{amount} hinzufügen',
    units: { books: 'Bücher', glasses: 'Gläser', workouts: 'Workouts', mile: 'mi', kilometer: 'km', pound: 'lb', kilogram: 'kg' },
    trackers: { savings: 'Ersparnisse', debt: 'Abbezahlte Schulden', books: 'Gelesene Bücher', water: 'Wasser', workouts: 'Workouts' },
  },
};

export default content;
