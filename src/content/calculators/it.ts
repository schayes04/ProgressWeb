// Calcolatori gratuiti, Italian. Voice ("tu") and terms (tracker, valore
// obiettivo, scadenza, azioni rapide) match the rest of the Italian copy; the
// app is "l’app Progresso" in running text, bare Progresso in titles.
// Result sentences put "il giorno" before dates the page script fills in, so the
// article never needs eliding ("il giorno 8 marzo", not "il 8 marzo").
// Search terms: calcolo risparmio, quanto risparmiare al mese, metodo palla di
// neve, metodo valanga, sfida di lettura, quanta acqua bere al giorno, peso forma.

import type { CalculatorsContent } from '../types';

const content: CalculatorsContent = {
  hub: {
    meta: {
      title: 'Calcolatori gratuiti: risparmio, debiti, lettura | Progresso',
      description: 'Calcolatori gratuiti per i tuoi obiettivi: quanto risparmiare, quando sarai senza debiti, pagine al giorno, chilometri a settimana, acqua e peso.',
    },
    name: 'Calcolatori',
    h1: 'Calcolatori gratuiti per i tuoi obiettivi',
    intro: 'Trasforma un obiettivo in un piano. Ogni calcolatore ti dice cosa serve ogni mese, ogni settimana o ogni giorno e ti mostra come monitorarlo nell’app Progresso.',
    resolutionsTitle: 'Stai pianificando i buoni propositi per l’anno nuovo?',
    resolutionsBody: 'Ogni calcolatore è abbinato a un modello di buon proposito, con i valori da inserire nell’app Progresso e consigli per non mollare.',
    resolutionsLink: 'Vedi i modelli di buoni propositi',
    ctaTitle: 'Raggiungi i tuoi obiettivi con l’app Progresso',
    ctaBody: 'Progresso per iPhone, iPad e Mac.',
  },

  fromResolutions: {
    title: 'Fai i tuoi calcoli',
    body: 'Calcolatori gratuiti per risparmiare, saldare i debiti, leggere, correre, bere acqua e raggiungere il peso che desideri.',
  },

  savings: {
    meta: {
      title: 'Calcolo risparmio: quanto mettere da parte al mese | Progresso',
      description: 'Calcola quanto risparmiare ogni mese, ogni settimana e ogni giorno per raggiungere il tuo obiettivo di risparmio entro una data, con o senza interessi.',
    },
    name: 'Calcolatore di risparmio',
    card: 'Quanto risparmiare al mese per raggiungere un obiettivo entro una data',
    h1: 'Calcolatore dell’obiettivo di risparmio',
    intro: 'Inserisci quanto vuoi risparmiare e per quando ti serve. Scopri cosa serve ogni mese, ogni settimana e ogni giorno, e imposta un tracker per arrivarci.',
    templateCta: 'Calcola il tuo piano di risparmio con il calcolatore',
    trackBody: 'Aggiungi un tracker con questi valori. L’app Progresso ti mostra quanto mettere da parte ogni giorno, lo aggiorna a ogni versamento che registri e ti dice se sei in linea.',
    howTitle: 'Come funziona il calcolatore',
    how: [
      'Prende quanto ti resta da risparmiare, cioè l’obiettivo meno quanto hai già messo da parte, e lo distribuisce sul tempo che manca alla data obiettivo. Risparmiare {money:5000} dal {date:01-01} al {date:12-31} significa circa {money:417} al mese, {money:96} a settimana o {money:14} al giorno.',
      'Se aggiungi un tasso d’interesse, il calcolatore presume che gli interessi vengano accreditati ogni mese e restino sul conto, quindi devi versare un po’ meno. Gli importi sono arrotondati per eccesso, così finisci in tempo.',
    ],
    faq: [
      { q: 'Quanto dovrei risparmiare ogni mese?', a: 'Prendi il tuo obiettivo, togli quanto hai già risparmiato e dividi per i mesi che restano. Il calcolatore lo fa per te e mostra anche gli importi settimanali e giornalieri, che possono sembrare più facili da gestire.' },
      { q: 'Come risparmio {money:5000} in un anno?', a: 'Metti da parte circa {money:417} al mese, {money:96} a settimana o {money:14} al giorno. Un bonifico automatico il giorno dello stipendio fa del risparmio un’abitudine, e un tracker nell’app Progresso ti mostra se sei in anticipo o in ritardo.' },
      { q: 'E se inizio tardi o salto un mese?', a: 'Cambia la data di inizio e il calcolatore ricalcola l’importo sul tempo che ti resta. Nell’app Progresso il ritmo giornaliero si aggiorna a ogni registrazione, così sai sempre cosa serve per recuperare.' },
    ],
    fields: {
      goal: 'Obiettivo di risparmio',
      saved: 'Già risparmiato',
      rate: 'Tasso d’interesse',
      rateHint: 'Il tasso annuo del tuo conto deposito.',
    },
    out: {
      label: 'Da risparmiare ogni mese',
      sentence: 'Metti da parte {month} al mese a partire dal giorno {start} per arrivare a {goal} entro il giorno {due}.',
      interest: 'Interessi maturati',
      done: 'Hai già risparmiato {goal}. Che ne dici di un obiettivo più ambizioso?',
    },
  },

  debt: {
    meta: {
      title: 'Calcolatore debiti: metodo palla di neve o valanga | Progresso',
      description: 'Confronta il metodo palla di neve e il metodo valanga: scopri quando sarai senza debiti, quanti interessi pagherai e quale debito saldare per primo.',
    },
    name: 'Calcolatore per saldare i debiti',
    card: 'Palla di neve o valanga: quando sarai senza debiti',
    h1: 'Calcolatore debiti: palla di neve o valanga?',
    intro: 'Elenca i tuoi debiti e quanto puoi pagare ogni mese. Scopri quando sarai senza debiti con ciascun metodo, quanti interessi pagherai e quale debito affrontare per primo.',
    templateCta: 'Confronta palla di neve e valanga con il calcolatore debiti',
    trackBody: 'Aggiungi un tracker con questi valori e registra ogni pagamento quando lo fai. L’app Progresso ti mostra quanta strada hai fatto e se sei in linea per la data in cui sarai senza debiti. Preferisci seguire ogni debito separatamente? Aggiungi un tracker per ogni debito e raggruppali in una categoria.',
    howTitle: 'Palla di neve o valanga?',
    how: [
      'Entrambi i metodi pagano la rata minima di ogni debito e destinano il resto del budget mensile a un debito alla volta. Quando quel debito è estinto, la sua rata passa al successivo, così paghi la stessa cifra ogni mese finché non sei senza debiti.',
      'Il metodo palla di neve salda per primo il debito con il saldo più basso. Ti liberi prima del primo debito, e queste vittorie rapide aiutano molte persone ad andare avanti. Il metodo valanga salda per primo il debito con il tasso d’interesse più alto, così paghi meno interessi in totale.',
      'Il calcolatore aggiunge ogni mese gli interessi di ogni debito e presume che tu non contragga nuovi debiti. Le cifre esatte della tua banca o finanziaria possono differire leggermente.',
    ],
    faq: [
      { q: 'Cos’è il metodo palla di neve?', a: 'Paghi la rata minima su ogni debito e destini i soldi in più al debito con il saldo più basso. Una volta estinto, la sua rata passa al successivo più piccolo, così i pagamenti crescono come una palla di neve.' },
      { q: 'Cos’è il metodo valanga?', a: 'Paghi la rata minima su ogni debito e destini i soldi in più al debito con il tasso d’interesse più alto. È il metodo che costa meno in interessi, perché il debito più caro se ne va per primo.' },
      { q: 'Qual è il metodo migliore?', a: 'Il metodo valanga costa uguale o meno in interessi. Il metodo palla di neve ti dà vittorie più rapide. Il metodo migliore è quello che riesci a portare avanti, quindi se la differenza di interessi è piccola, le vittorie iniziali possono valerne la pena.' },
    ],
    fields: {
      debts: 'I tuoi debiti',
      name: 'Nome',
      balance: 'Saldo',
      rate: 'Tasso d’interesse',
      minimum: 'Rata minima',
      samples: ['Carta di credito', 'Prestito auto', 'Prestito personale'],
      newName: 'Debito {n}',
      add: 'Aggiungi un debito',
      remove: 'Rimuovi {name}',
      extra: 'Pagamento extra ogni mese',
      extraHint: 'Oltre alle rate minime.',
    },
    out: {
      budget: 'In totale paghi {amount} al mese.',
      snowball: 'Palla di neve',
      snowballHint: 'Prima il saldo più basso',
      avalanche: 'Valanga',
      avalancheHint: 'Prima il tasso d’interesse più alto',
      debtFree: 'Senza debiti',
      time: 'Durata',
      interest: 'Interessi totali',
      first: 'Primo debito estinto',
      order: 'Ordine',
      saves: 'Il metodo valanga ti fa risparmiare {amount} di interessi.',
      sooner: 'Il metodo palla di neve estingue il primo debito {time} prima.',
      same: 'Entrambi i metodi saldano questi debiti nello stesso ordine, quindi il risultato è lo stesso.',
      never: 'Questi pagamenti non coprono gli interessi, quindi il saldo continua a crescere. Aumenta il pagamento extra o le rate minime.',
      tooLong: 'Con questi pagamenti ci vorrebbero più di 50 anni. Prova con un pagamento extra più alto.',
      incomplete: 'Inserisci un saldo, un tasso d’interesse e una rata minima per ogni debito.',
    },
  },

  reading: {
    meta: {
      title: 'Obiettivo di lettura: quante pagine al giorno? | Progresso',
      description: 'Scopri quante pagine al giorno servono per raggiungere il tuo obiettivo di lettura, che sia di 12, 24 o 52 libri quest’anno, e quanto tempo richiedono.',
    },
    name: 'Calcolatore di lettura',
    card: 'Le pagine al giorno per il tuo obiettivo di libri',
    h1: 'Calcolatore dell’obiettivo di lettura',
    intro: 'Inserisci quanti libri vuoi leggere ed entro quando. Scopri quante pagine al giorno servono, quanto tempo richiedono e ogni quanto finirai un libro.',
    templateCta: 'Calcola le tue pagine al giorno con il calcolatore di lettura',
    trackBody: 'Aggiungi un tracker con questi valori e tocca l’azione rapida ogni volta che finisci un libro. L’app Progresso ti mostra se sei in anticipo sul tuo obiettivo di lettura o se devi accelerare.',
    howTitle: 'Come funziona il calcolatore',
    how: [
      'Moltiplica i libri che ti restano per la loro lunghezza media, poi divide le pagine per i giorni che mancano alla data obiettivo. Leggere 24 libri da 300 pagine in un anno significa {n:7200} pagine, cioè circa 20 pagine al giorno.',
      'Il tempo di lettura dipende dalla tua velocità. 40 pagine all’ora è un ritmo tranquillo per un romanzo tipico; cronometrati per dieci minuti per trovare il tuo.',
    ],
    faq: [
      { q: 'Quante pagine al giorno per leggere 52 libri all’anno?', a: 'Circa 43 pagine al giorno, se i tuoi libri sono in media di 300 pagine. A 40 pagine all’ora, è poco più di un’ora al giorno.' },
      { q: 'Quanti libri posso leggere in un anno?', a: 'Leggendo 20 pagine al giorno arrivi a circa 24 libri da 300 pagine all’anno. Dieci pagine al giorno sono circa 12 libri.' },
      { q: 'Gli audiolibri contano?', a: 'È il tuo obiettivo, quindi decidi tu. Molti lettori li contano. Registrali nello stesso tracker o aggiungine un secondo per l’ascolto.' },
    ],
    fields: {
      books: 'Libri da leggere',
      pages: 'Pagine per libro',
      read: 'Libri già letti',
      speed: 'Velocità di lettura',
      speedHint: 'Pagine all’ora.',
    },
    out: {
      label: 'Da leggere ogni giorno',
      sentence: 'Leggi {pages} al giorno per finire {books} entro il giorno {due}.',
      minutes: 'Tempo di lettura al giorno',
      month: 'Libri al mese',
      everyBook: 'Un libro ogni',
      done: 'Hai già letto {books}. Che ne dici di un obiettivo più ambizioso?',
    },
  },

  running: {
    meta: {
      title: 'Obiettivo di corsa: quanti km a settimana? | Progresso',
      description: 'Trasforma un obiettivo di corsa annuale, come {distance:1000}, in una distanza a settimana e per uscita, con un piano per arrivarci senza rischi.',
    },
    name: 'Calcolatore di corsa',
    card: 'La distanza settimanale per un obiettivo di corsa annuale',
    h1: 'Calcolatore dell’obiettivo di corsa',
    intro: 'Inserisci il tuo obiettivo di distanza e quante volte corri. Scopri quanta strada fare ogni settimana e a ogni uscita, e come arrivarci gradualmente.',
    templateCta: 'Pianifica la distanza settimanale con il calcolatore di corsa',
    trackBody: 'Aggiungi un tracker con questi valori e registra ogni corsa con un’azione rapida. L’app Progresso ti mostra il tuo ritmo e se sei in linea per finire in tempo.',
    howTitle: 'Come funziona il calcolatore',
    how: [
      'Divide la distanza che ti resta per le settimane che mancano alla data obiettivo, poi per le uscite che fai ogni settimana. Correre {distance:1000} in un anno significa circa {distance:19.2} a settimana, cioè {distance:6.4} a uscita con tre uscite a settimana.',
      'Ora corri meno di così? Inserisci la tua distanza settimanale attuale per avere un piano di crescita graduale. Molti allenatori consigliano di non aggiungere più del 10% circa a settimana, quindi il piano cresce a quel ritmo, poi si stabilizza su una distanza settimanale che ti fa comunque arrivare in tempo.',
    ],
    faq: [
      { q: 'Quanto a settimana sono {distance:1000} all’anno?', a: 'Circa {distance:19.2} a settimana, cioè {distance:2.7} al giorno. Tre uscite a settimana da circa {distance:6.4} ciascuna ti portano al traguardo.' },
      { q: 'Di quanto aumentare la distanza settimanale?', a: 'Una regola comune è non più del 10% circa a settimana, con una settimana di scarico ogni tanto. Aumenta gradualmente e ascolta il tuo corpo.' },
      { q: 'Le camminate contano per un obiettivo di corsa?', a: 'È il tuo obiettivo, quindi decidi tu. Camminate, escursioni e corse sul tapis roulant possono contare tutte. Decidi fin dall’inizio cosa includere e registralo nello stesso tracker.' },
    ],
    fields: {
      goal: 'Obiettivo di distanza',
      done: 'Già percorsi',
      runs: 'Uscite a settimana',
      now: 'Quanto corri ora a settimana',
      nowHint: 'Per un piano che ti porta gradualmente all’obiettivo.',
    },
    out: {
      label: 'Da correre ogni settimana',
      sentence: 'Corri {week} a settimana per percorrere {goal} entro il giorno {due}.',
      perRun: 'A uscita',
      ramp: 'Ora corri {now} a settimana? Aggiungi circa il 10% ogni settimana e il giorno {date} arriverai a {target} a settimana. Mantieni quel ritmo e finirai in tempo.',
      rampTooShort: 'Aggiungendo il 10% a settimana a partire da {now} non ci arrivi entro il giorno {due}. Prova con una data più lontana o una distanza più breve.',
      already: 'Con {now} a settimana corri già abbastanza per finire in tempo.',
      done: 'Hai già percorso {goal}. Che ne dici di un obiettivo più ambizioso?',
    },
    tracker: { mile: 'Miglia corse', kilometer: 'Chilometri corsi' },
  },

  water: {
    meta: {
      title: 'Quanta acqua bere al giorno? Calcolatore | Progresso',
      description: 'Stima quanta acqua bere al giorno in base al tuo peso e a quanto ti alleni, e a quanti bicchieri corrisponde. Poi monitorala nell’app Progresso.',
    },
    name: 'Calcolatore dell’acqua',
    card: 'Quanta acqua bere al giorno',
    h1: 'Quanta acqua bere al giorno?',
    intro: 'Inserisci il tuo peso e quanto ti alleni. Scopri più o meno quanta acqua bere ogni giorno e a quanti bicchieri corrisponde.',
    templateCta: 'Trova il tuo obiettivo giornaliero con il calcolatore dell’acqua',
    trackBody: 'Aggiungi un tracker con questi valori. Riparte da zero ogni mattina, e un’azione rapida o un widget registra ogni bicchiere con un tocco.',
    howTitle: 'Come funziona il calcolatore',
    how: [
      'Parte da una regola pratica diffusa: circa 33 ml d’acqua per ogni chilo di peso corporeo. Aggiunge {volume:12|350} per ogni mezz’ora di attività fisica e {volume:17|500} se fa caldo o sudi molto.',
      'Come termine di paragone, le [National Academies statunitensi](https://www.nationalacademies.org/news/report-sets-dietary-intake-levels-for-water-salt-and-potassium-to-maintain-health-and-reduce-chronic-disease-risk) stimano il fabbisogno totale di acqua in circa {volume:91|2700} al giorno per le donne e {volume:125|3700} per gli uomini, di cui circa l’80% da bevande e il resto dal cibo.',
      'È una stima per adulti in buona salute, non un consiglio medico. Per la maggior parte delle persone la sete è una buona guida. Se hai problemi cardiaci o renali, o sei in gravidanza o allatti, chiedi al tuo medico quanta acqua è giusta per te.',
    ],
    faq: [
      { q: 'Quanta acqua devo bere al giorno?', a: 'Dipende dalla tua corporatura, dal tuo livello di attività e dal clima. Una stima diffusa è di circa 33 ml per chilo di peso corporeo: circa {volume:80|2300} per chi pesa {weight:160|70}, e di più quando ti alleni.' },
      { q: 'Caffè e tè contano?', a: 'Sì. Acqua, latte, tè e caffè contano tutti per i liquidi di cui hai bisogno, così come l’acqua contenuta in alimenti come frutta, verdura e minestre.' },
      { q: 'Come faccio a bere più acqua?', a: 'Tieni una bottiglia in vista, bevi un bicchiere a ogni pasto e registra ciascuno nell’app Progresso. Vedere quanti bicchieri mancano per la giornata ti spinge a bere il prossimo.' },
    ],
    fields: {
      weight: 'Il tuo peso',
      exercise: 'Attività fisica al giorno',
      exerciseHint: 'In minuti.',
      hot: 'Dove vivo fa caldo, oppure sudo molto',
      glass: 'Dimensione del bicchiere',
    },
    out: {
      label: 'Da bere ogni giorno',
      sentence: 'Punta a circa {total} al giorno: {glasses} da {size}.',
      base: 'Per il tuo peso',
      exercise: 'Per l’attività fisica',
      hot: 'Per il caldo',
      glasses: 'Bicchieri al giorno',
      note: 'Una stima per adulti in buona salute. Anche il cibo ti dà un po’ d’acqua, e la sete è una buona guida.',
    },
  },

  weight: {
    meta: {
      title: 'Quando raggiungerò il mio peso forma? Calcolatore | Progresso',
      description: 'Scopri in che data raggiungerai il tuo peso obiettivo a un ritmo costante. Inserisci il tuo peso, l’obiettivo e un ritmo settimanale, poi segui i progressi.',
    },
    name: 'Calcolatore del peso obiettivo',
    card: 'La data in cui raggiungerai il tuo peso obiettivo',
    h1: 'Quando raggiungerò il mio peso obiettivo?',
    intro: 'Inserisci il tuo peso attuale, l’obiettivo e un ritmo settimanale. Scopri la data in cui ci arriverai e imposta un tracker per seguire i progressi.',
    templateCta: 'Trova la tua data con il calcolatore del peso obiettivo',
    trackBody: 'Aggiungi un tracker con questi valori e registra il tuo peso una volta a settimana. L’app Progresso ti mostra quanta strada hai fatto e se sei in linea per la data che hai scelto.',
    howTitle: 'Come funziona il calcolatore',
    how: [
      'Divide il peso che vuoi perdere per il ritmo settimanale per trovare il numero di settimane, poi le conta dalla data di inizio. Perdere {weight:20|10} a {weight:1|0.5} a settimana richiede 20 settimane, circa quattro mesi e mezzo.',
      'I progressi reali non seguono una linea retta. Il peso sale e scende da un giorno all’altro, quindi pesati una volta a settimana, alla stessa ora, e guarda l’andamento.',
      'Servizi sanitari come l’NHS britannico e i CDC statunitensi consigliano di perdere circa 0,5–1 kg a settimana. Questo calcolatore non è un consiglio medico: parla con il tuo medico di un obiettivo e di un ritmo adatti a te.',
    ],
    faq: [
      { q: 'Quanto tempo ci vuole per perdere {weight:20|10}?', a: 'A {weight:1|0.5} a settimana, circa 20 settimane, cioè quattro mesi e mezzo. A {weight:2|1} a settimana, circa 10 settimane.' },
      { q: 'Posso usarlo per aumentare di peso?', a: 'Sì. Inserisci un obiettivo superiore al tuo peso attuale e il calcolatore ti mostra quando ci arriverai al tuo ritmo settimanale.' },
      { q: 'Perché il mio peso non scende ogni settimana?', a: 'Le variazioni quotidiane di acqua, sale e cibo possono nascondere i tuoi progressi per una o due settimane. Guarda l’andamento su un mese: il grafico nell’app Progresso mostra la direzione in cui stai andando.' },
    ],
    fields: {
      current: 'Peso attuale',
      goal: 'Peso obiettivo',
      pace: 'Ritmo',
      perWeek: '{amount} a settimana',
    },
    out: {
      label: 'Raggiungerai l’obiettivo il giorno',
      sentence: 'Al ritmo di {pace} a settimana, raggiungerai {goal} il giorno {date}.',
      lose: 'Da perdere',
      gain: 'Da prendere',
      note: 'L’NHS e i CDC consigliano circa 0,5–1 kg a settimana. Parla con il tuo medico dell’obiettivo giusto per te.',
      same: 'Sei già al tuo peso obiettivo.',
    },
  },

  labels: {
    kicker: 'Calcolatore gratuito',
    start: 'Data di inizio',
    due: 'Data obiettivo',
    unit: 'Unità',
    optional: '(facoltativo)',
    resultTitle: 'Il tuo piano',
    trackTitle: 'Monitoralo nell’app Progresso',
    templateLink: 'Modello di buon proposito: {name}',
    moreTitle: 'Altri calcolatori gratuiti',
    faqTitle: 'Domande',
    noscript: 'Questo calcolatore ha bisogno di JavaScript. Attivalo nel browser per vedere il tuo piano.',
    per: { month: 'Ogni mese', week: 'Ogni settimana', day: 'Ogni giorno' },
    timeLeft: 'Tempo rimanente',
    dateOrder: 'Scegli una data obiettivo successiva alla data di inizio.',
    number: 'Inserisci un numero maggiore di zero.',
    // Italian uses "many" for round millions, which take "di": 1.000.000 di pagine.
    counts: {
      pages: { one: '{n} pagina', many: '{n} di pagine', other: '{n} pagine' },
      books: { one: '{n} libro', many: '{n} di libri', other: '{n} libri' },
      glasses: { one: '{n} bicchiere', many: '{n} di bicchieri', other: '{n} bicchieri' },
    },
  },
};

export default content;
