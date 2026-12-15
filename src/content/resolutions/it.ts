// Buoni propositi per l’anno nuovo, Italian. Voice ("tu") and terms (tracker,
// valore obiettivo, scadenza, azioni rapide, reimpostazione) match the rest of
// the Italian copy and the app's Italian translation. The drawn Add Tracker card
// uses the app's own Italian labels, and units the reader picks in the app are
// quoted as it shows them (“Libri”, “Allenamenti”). Dates take the article
// ("entro il 31 dicembre"). Search terms: buoni propositi, propositi per l’anno
// nuovo, come mantenere i buoni propositi, sfida delle 52 settimane, sfida di
// lettura, perdere peso, abitudini.

import type { ResolutionsContent } from '../types';

const content: ResolutionsContent = {
  hub: {
    meta: {
      title: 'Buoni propositi {year}: come mantenerli tutto l’anno | Progresso',
      description: 'Trasforma i buoni propositi per il {year} in obiettivi concreti: un traguardo, una scadenza e il ritmo per arrivarci. Modelli per risparmiare, leggere, correre.',
    },
    name: 'Buoni propositi',
    h1: 'Un tracker per i buoni propositi che ti accompagna tutto l’anno',
    intro: 'Dai a ogni proposito un numero e una data. L’app Progresso ti mostra quanta strada hai fatto, quanto fare ogni giorno e se sei in linea per arrivare in fondo entro il {date:12-31}.',
    whyTitle: 'Perché i buoni propositi svaniscono, e come aiuta monitorarli',
    whyBody: 'Quasi mai un buon proposito finisce con la decisione di mollare. Svanisce un giorno saltato alla volta, perché niente ti mostra che stai restando indietro finché non sembra troppo tardi per recuperare. Monitorarlo ti mette davanti i tuoi progressi ogni giorno.',
    benefits: [
      { title: 'Un numero, non un desiderio', body: '“Leggere di più” diventa 24 libri entro il {date:12-31}. Un traguardo chiaro ti dice esattamente quando avrai finito.' },
      { title: 'Il ritmo di oggi', body: 'L’app Progresso calcola quanto ti serve ogni giorno per finire in tempo e lo aggiorna a ogni registrazione.' },
      { title: 'Sempre sotto gli occhi', body: 'I widget nella schermata Home e nella schermata di blocco tengono i tuoi propositi dove li vedrai ogni giorno.' },
    ],
    templatesTitle: 'Modelli di buoni propositi',
    templatesIntro: 'Parti da un obiettivo già pronto, con i valori da inserire nell’app Progresso e quanto serve ogni mese, ogni settimana e ogni giorno.',
    stepsTitle: 'Imposta i tuoi propositi in tre passaggi',
    steps: [
      { title: 'Scegline da uno a tre', body: 'Meno obiettivi hai, più attenzione ricevono. Inizia da quelli che contano di più quest’anno.' },
      { title: 'Aggiungi un tracker per ognuno', body: 'Dagli un valore obiettivo e il {date:12-31} come scadenza, oppure un obiettivo giornaliero o settimanale che si reimposta da solo.' },
      { title: 'Registra strada facendo', body: 'Tocca un’azione rapida o un widget ogni volta che fai un passo avanti e controlla il tuo ritmo una volta a settimana.' },
    ],
    guideKicker: 'Guida',
    guideTitle: 'Come mantenere i buoni propositi',
    guideBody: 'Otto abitudini, supportate dalla ricerca, che aiutano i propositi a durare oltre gennaio.',
    guideLink: 'Leggi la guida',
    faqTitle: 'Domande',
    faq: [
      { q: 'Come monitoro i miei buoni propositi?', a: 'Aggiungi un tracker nell’app Progresso per ogni proposito. Dagli un valore obiettivo, come 24 libri o {money:5000}, e una scadenza a fine anno. Registra i progressi man mano e l’app ti mostra quanta strada hai fatto e quanto ti resta da fare ogni giorno.' },
      { q: 'Com’è fatto un buon proposito?', a: 'Si può misurare. Invece di “risparmiare di più”, scegli una cifra e una data. Un ampio studio sui buoni propositi ha anche scoperto che gli obiettivi di iniziare a fare qualcosa funzionano meglio di quelli di smettere di fare qualcosa: “fare una passeggiata ogni giorno” batte “stare meno seduti”.' },
      { q: 'E se resto indietro?', a: 'Vai avanti. Il ritmo giornaliero si aggiorna a ogni registrazione, così sai sempre cosa serve per recuperare. Se l’obiettivo non si adatta più al tuo anno, cambialo o sposta la scadenza. Meglio un obiettivo piccolo raggiunto che uno grande abbandonato.' },
      { q: 'Posso monitorare un proposito che si ripete ogni giorno o ogni settimana?', a: 'Sì. Fai in modo che il tracker si reimposti ogni giorno, ogni settimana o ogni mese, come per 8 bicchieri d’acqua al giorno o 3 allenamenti a settimana. Riparte da zero da solo e conserva ogni periodo passato nella cronologia.' },
      { q: 'Devo per forza iniziare il {date:01-01}?', a: 'No. Un tracker può iniziare in qualsiasi giorno, e il ritmo si calcola sui giorni che restano. Iniziare a metà gennaio, o a marzo, funziona altrettanto bene.' },
    ],
    ctaTitle: 'Inizia i tuoi propositi per il {year}',
    ctaBody: 'Progresso per iPhone, iPad e Mac.',
  },

  guide: {
    meta: {
      title: 'Come mantenere i buoni propositi nel {year} | Progresso',
      description: 'Otto consigli basati sulla ricerca per mantenere i buoni propositi oltre gennaio: renderli misurabili, pianificare il ritmo, monitorarli e non mollare.',
    },
    name: 'Come mantenerli',
    h1: 'Come mantenere i buoni propositi',
    intro: 'In un ampio studio, il 55% di chi aveva fatto dei buoni propositi per l’anno nuovo diceva di averli mantenuti un anno dopo. Queste otto abitudini ti aiutano a essere tra loro.',
    sections: [
      {
        title: 'Fai meno propositi',
        body: ['Ogni proposito si contende lo stesso tempo e la stessa forza di volontà. Scegline da uno a tre che contano di più quest’anno e dedica loro tutta la tua attenzione. Potrai aggiungerne altri quando i primi saranno diventati abitudini.'],
      },
      {
        title: 'Punta a iniziare qualcosa, non a smettere',
        body: ['In uno studio su oltre mille persone, chi si era proposto di iniziare a fare qualcosa aveva più probabilità di riuscirci dopo un anno di chi voleva smettere di fare qualcosa: il 59% contro il 47% ([PLOS ONE, 2020](https://doi.org/10.1371/journal.pone.0234097)). “Fare una passeggiata ogni giorno” funziona meglio di “stare meno seduti”.'],
      },
      {
        title: 'Trasformalo in un numero e una data',
        body: ['“Rimettersi in forma” è un desiderio. “150 allenamenti entro il {date:12-31}” è un obiettivo che puoi verificare. Il traguardo ti dice quando avrai finito, e la data a che ritmo andare.'],
      },
      {
        title: 'Calcola il ritmo',
        body: ['Dividi l’obiettivo per le settimane o i giorni che hai a disposizione. Risparmiare {money:5000} in un anno significa circa {money:96} a settimana, e leggere 24 libri circa 20 pagine al giorno. Un numero giornaliero o settimanale è molto più facile da mettere in pratica di uno annuale. L’app Progresso fa questi calcoli per te e li aggiorna a ogni registrazione.'],
      },
      {
        title: 'Monitora i progressi',
        body: ['Una revisione di 138 studi ha scoperto che chi monitorava i propri progressi aveva più probabilità di raggiungere i propri obiettivi, e che l’effetto era maggiore quando li annotava o li condivideva ([Psychological Bulletin](https://www.apa.org/news/press/releases/2015/10/progress-goals)). Registra i progressi appena li fai, finché sono freschi.'],
      },
      {
        title: 'Decidi quando e dove',
        body: ['Stabilisci esattamente quando agirai: “Dopo cena leggo per 20 minuti”. Una revisione di 94 studi ha scoperto che questi piani “se… allora” hanno un effetto da medio a grande sul raggiungimento degli obiettivi ([Gollwitzer e Sheeran, 2006](https://www.socmot.uni-konstanz.de/publications/implementation-intentions-and-goal-achievement-meta-analysis-effects-and-processes)). Anche un promemoria a quell’ora aiuta.'],
      },
      {
        title: 'Tienili sotto gli occhi',
        body: ['Lontano dagli occhi, lontano dal cuore. Metti i tuoi tracker in un widget nella schermata Home o nella schermata di blocco, così vedi come stai andando ogni volta che prendi in mano il telefono.'],
      },
      {
        title: 'Metti in conto gli scivoloni e prepara la ripresa',
        body: ['A tutti capita di saltare un giorno. Quello che conta è cosa fai dopo: cerca di non saltare mai due volte di fila. Se resti indietro, il ritmo ti mostra esattamente cosa serve per recuperare. E se l’obiettivo non si adatta più alla tua vita, cambia il traguardo o la data invece di arrenderti.'],
      },
    ],
    templatesTitle: 'Parti da un modello',
  },

  templates: {
    savings: {
      meta: {
        title: 'Obiettivo di risparmio: {money:5000} nel {year} | Progresso',
        description: 'Un modello di buon proposito per risparmiare {money:5000} nel {year}, circa {money:96} a settimana. Guarda il piano, impostalo nell’app Progresso e vedi crescere i risparmi.',
      },
      name: 'Risparmiare',
      card: 'Metti da parte {money:5000} entro fine anno',
      h1: 'Risparmia {money:5000} nel {year}',
      intro: 'Un obiettivo di risparmio è tra i buoni propositi più facili da monitorare, perché ogni versamento è un numero. Ecco come impostarlo e cosa serve ogni mese, ogni settimana e ogni giorno.',
      setup: 'Aggiungi un tracker nella tua valuta con un valore obiettivo di {money:5000} e il {date:12-31} come scadenza. L’app Progresso ti mostra quanto mettere da parte ogni giorno per arrivarci, e due azioni rapide registrano un versamento con un tocco.',
      pace: [
        { label: 'Ogni mese', value: '{money:417}' },
        { label: 'Ogni settimana', value: '{money:96}' },
        { label: 'Ogni giorno', value: '{money:14}' },
      ],
      paceNote: 'Inizi dopo il {date:01-01}? L’app Progresso calcola il ritmo sui giorni che ti restano.',
      tips: [
        { title: 'Paga prima te stesso', body: 'Imposta un bonifico automatico il giorno dello stipendio, poi registralo nell’app Progresso lo stesso giorno.' },
        { title: 'Registra anche le piccole vittorie', body: 'Anche i soldi che non spendi rinunciando a un acquisto d’impulso contano. Spostali nei risparmi e registrali.' },
        { title: 'Dagli il nome del suo scopo', body: 'Chiama il tracker come ciò a cui serve, per esempio Fondo di emergenza o Viaggio d’estate. Un obiettivo con uno scopo è più facile da portare avanti.' },
      ],
      variant: { title: 'Prova la sfida delle 52 settimane', body: 'Metti da parte {money:1} la prima settimana, {money:2} la seconda e così via, fino a {money:52} la cinquantaduesima. Imposta come valore obiettivo il totale, {money:1378}, e registra l’importo di ogni settimana man mano che lo risparmi.' },
    },
    debt: {
      meta: {
        title: 'Saldare i debiti: estingui {money:6000} nel {year} | Progresso',
        description: 'Un modello di buon proposito per saldare {money:6000} di debiti nel {year} con {money:500} al mese. Registra ogni rata e scopri il giorno in cui sarai senza debiti.',
      },
      name: 'Saldare i debiti',
      card: 'Salda {money:6000} di debiti in un anno',
      h1: 'Salda {money:6000} di debiti nel {year}',
      intro: 'Veder scendere un saldo è una delle motivazioni più forti che ci siano. Monitora quanto hai già rimborsato, e ogni pagamento farà avanzare i tuoi progressi.',
      setup: 'Aggiungi un tracker che conta da {money:0} fino all’importo che vuoi rimborsare, con il {date:12-31} come scadenza, e registra ogni pagamento quando lo fai. Preferisci veder scendere il saldo? Imposta come valore iniziale quanto devi e come valore obiettivo {money:0}.',
      pace: [
        { label: 'Ogni mese', value: '{money:500}' },
        { label: 'Ogni settimana', value: '{money:115}' },
        { label: 'Ogni giorno', value: '{money:16}' },
      ],
      paceNote: 'Paghi più della rata minima? Registra anche l’extra e guarda la data di arrivo avvicinarsi.',
      tips: [
        { title: 'Scegli un metodo', body: 'Salda prima il debito con il saldo più basso per avere vittorie rapide (il metodo palla di neve), oppure quello con il tasso d’interesse più alto per pagare meno in totale (il metodo valanga).' },
        { title: 'Un tracker per ogni debito', body: 'Monitora ogni carta o prestito separatamente e raggruppali in una categoria per vederli tutti insieme.' },
        { title: 'Registra i pagamenti il giorno dello stipendio', body: 'Un promemoria mensile il giorno dello stipendio mantiene viva l’abitudine.' },
      ],
      variant: { title: 'Senza debiti entro una data', body: 'Hai in mente una data, come prima di un trasloco o di un matrimonio? Impostala come scadenza e l’app Progresso ti mostra quanto devi pagare ogni giorno per arrivarci.' },
    },
    reading: {
      meta: {
        title: 'Sfida di lettura: leggi 24 libri nel {year} | Progresso',
        description: 'Un modello di buon proposito per leggere 24 libri nel {year}, due al mese. Registra ogni libro, guarda il ritmo e scopri se sei in linea con la sfida di lettura.',
      },
      name: 'Leggere di più',
      card: 'Leggi 24 libri quest’anno',
      h1: 'Leggi 24 libri nel {year}',
      intro: 'Due libri al mese fanno 24 a fine anno. Registra ogni libro che finisci e scopri se sei in anticipo sul tuo obiettivo di lettura o se devi accelerare.',
      setup: 'Aggiungi un tracker con “Libri” come unità, un valore obiettivo di 24 e il {date:12-31} come scadenza. Tocca l’azione rapida ogni volta che finisci un libro. Preferisci contare le pagine? Scegli invece “Pagine” come unità.',
      pace: [
        { label: 'Ogni mese', value: '2 libri' },
        { label: 'Ogni settimana', value: 'Circa 140 pagine' },
        { label: 'Ogni giorno', value: 'Circa 20 pagine' },
      ],
      paceNote: 'Le pagine sono calcolate su libri di circa 300 pagine.',
      tips: [
        { title: 'Leggi ogni giorno alla stessa ora', body: 'Dieci pagine con il caffè del mattino o prima di dormire fanno un libro al mese.' },
        { title: 'Tieni pronto il prossimo libro', body: 'Scegli la prossima lettura prima di finire quella in corso, così non ci sono pause tra un libro e l’altro.' },
        { title: 'Conta gli audiolibri', body: 'Anche ascoltare conta. E conta anche un libro breve che ti fa riprendere l’abitudine.' },
      ],
      variant: { title: 'Fanne un’abitudine quotidiana', body: 'Scegli “Pagine” come unità, imposta un valore obiettivo di 20 e fai in modo che il tracker si reimposti ogni giorno. Riparte da zero ogni mattina.' },
    },
    running: {
      meta: {
        title: 'Corri {distance:1000} nel {year}: obiettivo di corsa | Progresso',
        description: 'Un modello di buon proposito per correre {distance:1000} nel {year}, circa {distance:19.2} a settimana. Registra ogni corsa, guarda il ritmo e scopri quando arriverai.',
      },
      name: 'Correre di più',
      card: 'Corri {distance:1000} in un anno',
      h1: 'Corri {distance:1000} nel {year}',
      intro: '{distance:1000} in un anno sembrano tanti. Suddivisi, sono circa {distance:19.2} a settimana, cioè tre o quattro corse tranquille. Ecco come monitorarli.',
      setup: 'Aggiungi un tracker per la distanza con un valore obiettivo di {distance:1000} e il {date:12-31} come scadenza. Registra ogni corsa con un’azione rapida per la tua distanza abituale, oppure inserisci il numero esatto.',
      pace: [
        { label: 'Ogni mese', value: '{distance:83.3}' },
        { label: 'Ogni settimana', value: '{distance:19.2}' },
        { label: 'Ogni giorno', value: '{distance:2.7}' },
      ],
      paceNote: 'Quasi nessuno corre tutti i giorni, quindi tieni d’occhio il numero settimanale e lascia che la previsione ti dica se sei in linea.',
      tips: [
        { title: 'Aumenta gradualmente', body: 'Molti allenatori consigliano di aumentare la distanza settimanale di non più del 10% circa alla volta.' },
        { title: 'Decidi cosa conta', body: 'Camminate, escursioni e corse sul tapis roulant possono contare tutte per un obiettivo di distanza. Decidi fin dall’inizio cosa includere.' },
        { title: 'Metti in conto le settimane no', body: 'Vacanze e raffreddori capitano. Qualche chilometro in più nelle settimane buone ti tiene in vantaggio quando ti serve una pausa.' },
      ],
      variant: { title: 'Conta le uscite', body: 'Hai appena iniziato? Conta le uscite, non la distanza: scegli “Allenamenti” come unità con un valore obiettivo di 150, circa tre a settimana.' },
    },
    water: {
      meta: {
        title: 'Tracker dell’acqua: bevi 8 bicchieri al giorno | Progresso',
        description: 'Un modello di buon proposito per bere 8 bicchieri d’acqua al giorno, con un tracker che riparte da zero ogni mattina. Registra un bicchiere con un tocco.',
      },
      name: 'Bere più acqua',
      card: '8 bicchieri al giorno, tutti i giorni',
      h1: 'Bevi 8 bicchieri d’acqua al giorno',
      intro: 'Bere più acqua è un proposito che puoi vincere ogni singolo giorno. Un tracker che si reimposta ogni mattina ti dà un obiettivo nuovo, e un tocco registra ogni bicchiere.',
      setup: 'Aggiungi un tracker con “Bicchieri” come unità e un valore obiettivo di 8, e fai in modo che si reimposti ogni giorno. Con le azioni rapide per uno e due bicchieri e un widget nella schermata Home, registrare richiede un solo tocco.',
      pace: [
        { label: 'Ogni giorno', value: '8 bicchieri' },
        { label: 'Ogni settimana', value: '56 bicchieri' },
        { label: 'In un anno', value: '{n:2920} bicchieri' },
      ],
      paceNote: 'Otto bicchieri è un obiettivo comune, non una regola. Il tuo fabbisogno dipende da te, quindi scegli il numero che fa per te.',
      tips: [
        { title: 'Tieni una bottiglia in vista', body: 'Una bottiglia piena sulla scrivania è il promemoria più semplice che ci sia.' },
        { title: 'Abbinalo a cose che fai già', body: 'Un bicchiere appena sveglio, uno a ogni pasto e uno quando rientri a casa, e sei già a buon punto.' },
        { title: 'Imposta un promemoria', body: 'Un promemoria nel pomeriggio ti salva nei giorni in cui te ne dimentichi.' },
      ],
      variant: { title: 'Conta le bottiglie', body: 'Bevi dalla bottiglia? Crea una tua unità, come Bottiglie, e imposta come valore obiettivo quante ne vuoi bere ogni giorno.' },
    },
    weight: {
      meta: {
        title: 'Perdere peso: {weight:15|7} in sei mesi con un tracker | Progresso',
        description: 'Un modello di buon proposito per perdere {weight:15|7} entro il {date:06-30} a un ritmo costante. Registra il tuo peso e scopri se sei in linea con il tuo obiettivo.',
      },
      name: 'Perdere peso',
      card: 'Perdi {weight:15|7} in sei mesi',
      h1: 'Perdi {weight:15|7} in sei mesi',
      intro: 'Un obiettivo di peso funziona meglio a un ritmo costante. Registra il tuo peso una volta a settimana e l’app Progresso ti mostra quanta strada hai fatto e se sei in linea per la data che hai scelto.',
      setup: 'Imposta come valore iniziale il tuo peso di oggi e come valore obiettivo il peso che vuoi raggiungere. L’obiettivo è più basso, quindi il tracker conta alla rovescia. Dagli il {date:06-30} come scadenza e registra ogni pesata con “Aggiorna valore”.',
      pace: [
        { label: 'In sei mesi', value: '{weight:15|7}' },
        { label: 'Ogni mese', value: '{weight:2.5|1.2}' },
        { label: 'Ogni settimana', value: '{weight:0.6|0.3}' },
      ],
      paceNote: 'Servizi sanitari come l’NHS britannico e i CDC statunitensi consigliano un ritmo graduale di circa 0,5–1 kg a settimana. Parla con il tuo medico dell’obiettivo giusto per te.',
      tips: [
        { title: 'Pesati lo stesso giorno ogni settimana', body: 'Il peso sale e scende da un giorno all’altro. Una pesata a settimana, alla stessa ora, mostra l’andamento reale.' },
        { title: 'Guarda l’andamento, non il singolo giorno', body: 'Il grafico nella pagina del tracker mostra la direzione in cui stai andando, che conta più di qualsiasi singola registrazione.' },
        { title: 'Monitora anche le abitudini', body: 'Aggiungi tracker per le cose che ti avvicinano all’obiettivo, come gli allenamenti a settimana o i passi al giorno.' },
      ],
      variant: { title: 'Monitora quello che fai', body: 'Se la bilancia non ti motiva, monitora le tue abitudini: allenamenti a settimana, passi al giorno o pasti cucinati in casa a settimana, ognuno con la sua reimpostazione.' },
    },
    habits: {
      meta: {
        title: 'Habit tracker: allenati 3 volte a settimana nel {year} | Progresso',
        description: 'Un modello per allenarti tre volte a settimana con un tracker che riparte da zero ogni settimana. Funziona per ogni abitudine, dalla meditazione al pianoforte.',
      },
      name: 'Creare un’abitudine',
      card: 'Allenati tre volte a settimana',
      h1: 'Allenati tre volte a settimana',
      intro: 'Le abitudini si costruiscono settimana dopo settimana. Un tracker che si reimposta ogni settimana ti dà un obiettivo piccolo e chiaro, e la sua cronologia mostra ogni settimana in cui l’hai raggiunto.',
      setup: 'Aggiungi un tracker con “Allenamenti” come unità e un valore obiettivo di 3, e fai in modo che si reimposti ogni settimana. Con un’azione rapida che aggiunge uno, registrare un allenamento richiede un solo tocco.',
      pace: [
        { label: 'Ogni settimana', value: '3 allenamenti' },
        { label: 'Ogni mese', value: 'Circa 13 allenamenti' },
        { label: 'In un anno', value: '156 allenamenti' },
      ],
      paceNote: 'Il totale di ogni settimana resta nella cronologia del tracker, così puoi riguardare un anno intero di settimane.',
      tips: [
        { title: 'Inizia più in piccolo di quanto pensi', body: 'Due allenamenti a settimana che non salti mai valgono più di cinque che non riesci a mantenere. Alza l’obiettivo quando ti sembra facile.' },
        { title: 'Segnalo in calendario', body: 'Scegli i giorni e l’ora e imposta un promemoria.' },
        { title: 'Non saltare mai due volte', body: 'Un allenamento saltato è solo un incidente di percorso. Fai il prossimo e l’abitudine resta in carreggiata.' },
      ],
      variant: { title: 'Ogni abitudine funziona allo stesso modo', body: 'Suona uno strumento 150 minuti a settimana, medita 10 minuti al giorno o studia una lingua 5 giorni a settimana. Scegli l’unità, il valore obiettivo e ogni quanto si reimposta.' },
    },
  },

  labels: {
    kicker: 'Modello di buon proposito',
    setupTitle: 'Impostalo nell’app Progresso',
    paceTitle: 'Cosa serve',
    tipsTitle: 'Consigli per non mollare',
    moreTitle: 'Altri modelli di buoni propositi',
    guideLink: 'Come mantenere i buoni propositi',
  },

  app: {
    addTracker: 'Aggiungi tracker',
    name: 'Nome',
    unit: 'Unità',
    initialValue: 'Valore iniziale',
    targetValue: 'Valore obiettivo',
    dueDate: 'Scadenza',
    start: 'Inizio',
    resets: 'Reset',
    daily: 'Giornaliera',
    weekly: 'Settimanale',
    quickActions: 'Azioni rapide',
    addAmount: 'Aggiungi {amount}',
    units: { books: 'Libri', glasses: 'Bicchieri', workouts: 'Allenamenti', mile: 'mi', kilometer: 'km', pound: 'lb', kilogram: 'kg' },
    trackers: { savings: 'Risparmi', debt: 'Debito saldato', books: 'Libri letti', water: 'Acqua', workouts: 'Allenamenti' },
  },
};

export default content;
