// Italian copy. Voice ("tu") as in Apple's Italian marketing; feature wording
// follows the 9.0 App Store text. Names and labels follow the app's Italian
// translation (TRANSLATION_GLOSSARY.md, glossary/it.md): the app is Progresso,
// "l’app Progresso" in running text so it doesn't read as the common word, bare
// in titles. In-app labels are quoted as the app shows them (“Impostazioni”,
// “Esporta tracker”), like Apple's iOS labels (Aggiungi widget, In famiglia).
// Terms: tracker, obiettivo / valore obiettivo, scadenza, azioni rapide, widget,
// reimpostazione (never azzerare), Centro assistenza. Search terms: habit
// tracker, obiettivi, risparmio, fondo emergenze, debiti, sfida di lettura.

import type { SiteContent } from './types';
import resolutions from './resolutions/it';
import calculators from './calculators/it';

const content: SiteContent = {
  home: {
    meta: {
      title: 'Progresso: habit tracker e obiettivi per iPhone, iPad e Mac',
      description: 'Risparmi, debiti, libri, allenamenti e abitudini: dai una scadenza al tuo obiettivo e l’app Progresso ti mostra quanto fare ogni giorno e quando ci arriverai.',
    },
    heroBefore: 'Il tracker di obiettivi che ti mostra ',
    heroAccent: 'quando taglierai il traguardo',
    heroAfter: '',
    intro: 'Raggiungi gli obiettivi che hai fissato per quest’anno. L’app Progresso tiene traccia di tutto ciò che si può contare, dai risparmi ai libri, dai chilometri agli allenamenti, e ti mostra a colpo d’occhio quanta strada hai fatto.',
    heroChips: { savings: 'Risparmi', debt: 'Debiti', reading: 'Lettura', running: 'Corsa', water: 'Acqua', weight: 'Peso', habits: 'Abitudini' },
    forecastKicker: 'Previsioni e scadenze',
    forecastTitle: 'Ogni giorno sai se sei in linea',
    forecastBody: 'Dai una scadenza a un obiettivo e l’app Progresso calcola quanto ti serve ogni giorno. Registra i progressi strada facendo e scopri se sei in anticipo o in ritardo e quando arriverai al traguardo.',
    forecastPoints: [
      { title: 'Previsioni sugli obiettivi', body: 'Vedi il tuo ritmo, se sei in anticipo o in ritardo e il giorno in cui raggiungerai l’obiettivo.' },
      { title: 'Scadenze e ritmo giornaliero', body: 'Sai esattamente quanto fare oggi per finire in tempo.' },
    ],
    trackTitle: 'Tieni traccia di tutto ciò che si può contare',
    trackIntro: 'Denaro, tempo, distanza, peso, libri, pagine, bicchieri d’acqua, passi o un’unità che scegli tu. Se si può contare, l’app Progresso lo può monitorare.',
    trackItems: [
      { title: 'Risparmi', body: 'Crea un fondo per le emergenze o risparmia per un viaggio' },
      { title: 'Debiti', body: 'Salda la carta di credito entro la data che scegli' },
      { title: 'Lettura', body: 'Leggi 24 libri quest’anno, o 20 pagine al giorno' },
      { title: 'Corsa e allenamenti', body: 'Corri 800 km o allenati tre volte a settimana' },
      { title: 'Acqua', body: 'Bevi 8 bicchieri al giorno, ripartendo da zero ogni mattina' },
      { title: 'Peso', body: 'Perdi 7 chili a un ritmo costante' },
      { title: 'Abitudini ed esercizio', body: 'Esercitati con la chitarra o con una lingua qualche ora a settimana' },
      { title: 'Tutto il resto', body: 'Conta vendite, iscritti, ore di studio o qualsiasi altra cosa' },
    ],
    widgetsKicker: 'Widget e azioni rapide',
    widgetsTitle: 'Registra i progressi con un tocco',
    widgetsBody: 'Metti i tuoi tracker nella schermata Home o nella schermata di blocco e aggiornali direttamente dal widget. Nell’app, le azioni rapide aggiungono, sottraggono o completano con un solo tocco.',
    widgetsPoints: [
      'Widget per la schermata Home, la schermata di blocco e la scrivania del Mac',
      'Due azioni rapide su ogni tracker, come +1 libro o +100 €',
      'Siri e Comandi Rapidi aggiornano un tracker senza aprire l’app',
    ],
    moreTitle: 'Tutto il resto che ti serve',
    more: [
      { title: 'Obiettivi periodici', body: 'Obiettivi giornalieri, settimanali, mensili, trimestrali o annuali che si reimpostano da soli.' },
      { title: 'Andamento e cronologia', body: 'Grafici di tutte le registrazioni per giorno, settimana, mese, anno o dall’inizio.' },
      { title: 'Unità su misura', body: 'Valute, tempo, peso, distanza, libri, pagine, bicchieri, passi o unità tutte tue.' },
      { title: 'Promemoria', body: 'Un promemoria per registrare i progressi nei giorni che preferisci.' },
      { title: 'Su misura per te', body: 'Categorie, colori, temi e icone dell’app.' },
      { title: 'iPhone, iPad e Mac', body: 'I tuoi tracker restano sincronizzati su tutti i tuoi dispositivi con iCloud.' },
    ],
    faqTitle: 'Domande',
    faq: [
      { q: 'Cosa posso monitorare con l’app Progresso?', a: 'Tutto ciò che si può contare: soldi risparmiati o debiti saldati, libri o pagine letti, chilometri corsi, allenamenti, bicchieri d’acqua, peso, ore di esercizio o un’unità a cui dai tu il nome. Ogni tracker ha un valore attuale e un valore obiettivo, e può avere una scadenza o reimpostarsi ogni giorno, settimana, mese, trimestre o anno.' },
      { q: 'Come funzionano le previsioni sugli obiettivi?', a: 'L’app Progresso calcola il tuo ritmo recente a partire dalle registrazioni. Così ti mostra se sei in anticipo o in ritardo e in che giorno raggiungerai l’obiettivo se continui così. Se dai una scadenza all’obiettivo, ti mostra anche quanto ti serve ogni giorno per finire in tempo.' },
      { q: 'L’app Progresso funziona su iPad e Mac?', a: 'Sì. L’app Progresso funziona su iPhone e iPad con iOS 17 o versioni successive e sui Mac con macOS 14 Sonoma o versioni successive, e i tuoi tracker si sincronizzano tra i dispositivi tramite iCloud.' },
      { q: 'In quali lingue è disponibile l’app Progresso?', a: 'In 33 lingue: italiano, inglese, arabo, catalano, ceco, cinese (semplificato e tradizionale), coreano, danese, ebraico, filippino, finlandese, francese, giapponese, greco, hindi, indonesiano, malese, norvegese, olandese, polacco, portoghese, rumeno, russo, slovacco, spagnolo, svedese, tedesco, thailandese, turco, ucraino, ungherese e vietnamita.' },
    ],
    ctaTitle: 'Inizia a monitorare i tuoi obiettivi',
    ctaBody: 'Progresso per iPhone, iPad e Mac.',
  },

  features: {
    meta: {
      title: 'Funzionalità: previsioni, widget e altro | Progresso',
      description: 'Previsioni sugli obiettivi, scadenze con ritmo giornaliero, grafici, widget, azioni rapide, promemoria e sincronizzazione iCloud: ecco cosa fa l’app Progresso.',
    },
    h1: 'Tutto quello che puoi fare con l’app Progresso',
    intro: 'L’app Progresso tiene traccia di tutto ciò che si può contare e ti mostra quanta strada hai fatto. Ecco ogni funzionalità, dalle previsioni sugli obiettivi ai widget.',
    sections: [
      {
        title: 'Previsioni sugli obiettivi',
        body: 'L’app Progresso calcola il tuo ritmo a partire dalle registrazioni, poi ti mostra se sei in anticipo o in ritardo e il giorno in cui raggiungerai l’obiettivo.',
        points: ['Il tuo ritmo recente, al giorno o alla settimana', 'Quanti giorni di anticipo o di ritardo hai', 'Una data di arrivo che si aggiorna a ogni registrazione'],
        screen: 'forecast',
      },
      {
        title: 'Scadenze e ritmo giornaliero',
        body: 'Dai una scadenza a un obiettivo e l’app Progresso ti mostra esattamente quanto ti serve ogni giorno per finire in tempo.',
        points: ['Una data di inizio e una scadenza per qualsiasi obiettivo', 'Il ritmo giornaliero direttamente nell’elenco dei tracker', 'Sposta la data e il ritmo si aggiorna'],
        screen: 'due-date',
      },
      {
        title: 'Andamento e cronologia',
        body: 'La pagina del tracker riunisce in un unico posto i tuoi progressi, il loro andamento e ogni registrazione.',
        points: ['Grafici per giorno, settimana, mese, anno o dall’inizio', 'Ogni registrazione, con la sua nota, pronta da modificare', 'Le reimpostazioni segnate sul grafico'],
        screen: 'debt',
      },
      {
        title: 'Azioni rapide',
        body: 'Ogni tracker ha due azioni rapide che aggiungono, sottraggono o completano con un tocco, così registrare richiede pochi secondi.',
        points: ['Aggiungi o sottrai una quantità fissa, o inseriscine una a piacere', 'Completa un obiettivo con un tocco', 'Tocca e tieni premuto un tracker su iPhone e iPad, o fai clic con il tasto destro su Mac'],
        screen: 'quick-actions',
      },
      {
        title: 'Widget',
        body: 'Vedi i tuoi tracker nella schermata Home, nella schermata di blocco e sulla scrivania del Mac, e registra i progressi direttamente dal widget.',
        points: ['Barre di avanzamento o grafici, per uno o più tracker', 'Azioni rapide direttamente nel widget', 'Widget per la schermata di blocco che mostrano i progressi a colpo d’occhio'],
        screen: 'widgets',
      },
      {
        title: 'Obiettivi periodici',
        body: 'Per gli obiettivi che si ripetono, un tracker può tornare da solo al valore iniziale e conservare ogni periodo passato nella cronologia.',
        points: ['Reimpostazione giornaliera, settimanale, mensile, trimestrale o annuale', 'Scegli il giorno in cui inizia la settimana o il mese', 'I periodi passati restano nella cronologia'],
        screen: 'habits',
      },
    ],
    moreTitle: 'E non è tutto',
    more: [
      { title: 'Unità su misura', body: 'Valute, tempo, peso, distanza, libri, pagine, bicchieri, passi o un’unità a cui dai tu il nome.' },
      { title: 'Promemoria', body: 'Un promemoria per registrare i progressi ogni giorno, ogni settimana o nei giorni che preferisci.' },
      { title: 'Siri e Comandi Rapidi', body: 'Aumenta, diminuisci o imposta il valore di un tracker, o controlla i suoi progressi, senza aprire l’app.' },
      { title: 'Categorie e archivio', body: 'Raggruppa i tracker in categorie e archivia quelli che hai completato.' },
      { title: 'Su misura per te', body: 'Scegli i colori di ogni tracker, un tema chiaro o scuro e un’icona per l’app.' },
      { title: 'iPhone, iPad e Mac', body: 'I tuoi tracker restano sincronizzati su tutti i tuoi dispositivi con iCloud.' },
      { title: 'Condividi i tuoi progressi', body: 'Condividi un’immagine con i progressi di qualsiasi tracker, anche con un grafico.' },
      { title: 'Importa ed esporta', body: 'Salva i tuoi tracker in un file e ripristinali su qualsiasi dispositivo.' },
    ],
  },

  support: {
    meta: {
      title: 'Centro assistenza Progresso: obiettivi, widget e iCloud',
      description: 'Risposte alle domande più comuni sull’app Progresso: aggiungere tracker, scadenze e previsioni, widget, sincronizzazione iCloud, acquisti e come contattarci.',
    },
    h1: 'Centro assistenza',
    intro: 'Le risposte alle domande più comuni sull’app Progresso. Se la tua non c’è, scrivici e ti risponderemo entro pochi giorni.',
    jumpTo: 'Vai a',
    sections: [
      {
        id: 'getting-started',
        title: 'Primi passi',
        faq: [
          { q: 'Come aggiungo un tracker?', a: 'Tocca + nella scheda “Progresso”. Dai al tracker un nome, un’unità, un valore attuale e un valore obiettivo. Puoi anche aggiungere una scadenza, una reimpostazione periodica, azioni rapide, una categoria e dei colori.' },
          { q: 'Come registro i progressi?', a: 'Tocca un tracker per aprirlo e aggiungi una registrazione che aumenta, diminuisce o imposta il suo valore. Per fare prima, tocca e tieni premuto un tracker (o fai clic con il tasto destro su Mac) per usare le sue azioni rapide, oppure usa un widget.' },
          { q: 'Un obiettivo può contare alla rovescia?', a: 'Sì. Imposta un valore obiettivo più basso del valore iniziale, come per i chili da perdere o il debito ancora da saldare, e l’app Progresso tiene traccia della diminuzione.' },
          { q: 'Come divido i tracker in categorie?', a: 'Modifica un tracker e scegli una categoria, oppure crea le categorie in “Impostazioni”. Per tenere in ordine l’elenco, archivia i tracker che hai completato: restano nell’archivio con la loro cronologia.' },
          { q: 'Su quali dispositivi funziona l’app Progresso?', a: 'Su iPhone e iPad con iOS 17 o versioni successive e sui Mac con macOS 14 Sonoma o versioni successive.' },
        ],
      },
      {
        id: 'goals',
        title: 'Obiettivi, scadenze e previsioni',
        faq: [
          { q: 'Come imposto una scadenza?', a: 'Modifica il tracker e, in “Tempistica”, imposta una data di inizio e una scadenza. L’app Progresso ti mostra poi quanto ti serve ogni giorno per finire in tempo.' },
          { q: 'Come si calcola il ritmo giornaliero?', a: 'L’app Progresso divide quanto manca per raggiungere l’obiettivo per i giorni che restano fino alla scadenza. Per un obiettivo che si reimposta, usa i giorni che mancano alla prossima reimpostazione.' },
          { q: 'Perché non vedo ancora una previsione?', a: 'Per calcolare il tuo ritmo, una previsione ha bisogno di un valore obiettivo e di registrazioni in almeno tre giorni diversi. Continua a registrare e comparirà nella pagina del tracker.' },
          { q: 'Cosa succede quando un tracker si reimposta?', a: 'Il giorno della reimpostazione il tracker torna al valore iniziale e inizia un nuovo periodo. I periodi precedenti restano nella cronologia, così puoi vedere com’è andato ciascuno.' },
        ],
      },
      {
        id: 'widgets',
        title: 'Widget e Comandi Rapidi',
        faq: [
          { q: 'Come aggiungo un widget dell’app Progresso?', a: 'Tocca e tieni premuto uno spazio vuoto della schermata Home, tocca “Modifica”, poi “Aggiungi widget” e scegli “Progresso”. Per scegliere i tracker, tocca e tieni premuto il widget e scegli “Modifica widget”. Apple spiega i passaggi per la [schermata Home e la schermata di blocco di iPhone](https://support.apple.com/it-it/118610) e per la [scrivania del Mac](https://support.apple.com/it-it/guide/mac-help/mchl52be5da5/mac).' },
          { q: 'L’app Progresso non compare nell’elenco dei widget', a: 'Apri l’app Progresso almeno una volta dopo averla installata, poi riavvia il dispositivo.' },
          { q: 'Il widget non si aggiorna', a: 'Riavvia il dispositivo e assicurati di avere la versione più recente dell’app Progresso e di iOS, iPadOS o macOS.' },
          { q: 'Posso aggiornare un tracker con Siri?', a: 'Sì. L’app Progresso aggiunge all’app Comandi Rapidi delle azioni che aumentano, diminuiscono o impostano il valore di un tracker e ne controllano i progressi. Puoi avviarle con Siri, dalla schermata Home o nei tuoi comandi rapidi.' },
        ],
      },
      {
        id: 'sync',
        title: 'Sincronizzazione e dati',
        faq: [
          { q: 'I miei tracker non si sincronizzano tra i dispositivi', a: 'Su ogni dispositivo, controlla di aver effettuato l’accesso con lo stesso Account Apple e che l’app Progresso sia attiva in Impostazioni > [il tuo nome] > iCloud > Salvati su iCloud (su Mac, Impostazioni di Sistema > [il tuo nome] > iCloud). Assicurati di avere abbastanza spazio su iCloud, aggiorna l’app e il software e riavvia i dispositivi.' },
          { q: 'Posso fare un backup dei miei tracker?', a: 'Sì. In “Impostazioni”, scegli “Esporta tracker” per salvarli in un file e “Importa tracker” per ripristinarli su qualsiasi dispositivo.' },
          { q: 'Come elimino tutti i miei dati?', a: 'In “Impostazioni”, scegli “Elimina tutti i dati”. Vengono eliminati tutti i tracker e tutte le registrazioni e l’operazione non si può annullare, quindi esporta prima un backup se pensi che potrebbero servirti in futuro.' },
          { q: 'L’app Progresso raccoglie i miei dati?', a: 'L’app Progresso non raccoglie alcuna informazione che consenta di identificarti personalmente. I tuoi tracker si sincronizzano tramite il tuo account iCloud. Per i dettagli, leggi l’[informativa sulla privacy](/policies/) (in inglese).' },
        ],
      },
      {
        id: 'purchases',
        title: 'Acquisti',
        faq: [
          { q: 'Come ripristino un acquisto?', a: 'In “Impostazioni”, apri “Progresso Premium” e tocca “Ripristina”. Assicurati di aver effettuato l’accesso ad App Store con l’Account Apple con cui hai fatto l’acquisto.' },
          { q: 'Come annullo un abbonamento?', a: 'Gli abbonamenti sono gestiti da Apple. Su iPhone o iPad, apri Impostazioni, tocca il tuo nome e poi “Abbonamenti”. Annulla almeno 24 ore prima del rinnovo per evitare il prossimo addebito.' },
          { q: 'Posso usare “In famiglia”?', a: 'Sì. “In famiglia” è attivo per ogni acquisto e abbonamento.' },
          { q: 'Come ottengo un rimborso?', a: 'Solo Apple può concedere rimborsi, tramite [reportaproblem.apple.com](https://reportaproblem.apple.com/). Se qualcosa non funziona, scrivici prima e faremo del nostro meglio per risolvere.' },
        ],
      },
    ],
    contactTitle: 'Hai ancora bisogno di aiuto?',
    contactBody: 'Scrivi a support@shayesapps.com per domande, segnalazioni di bug o idee. Leggiamo ogni messaggio e rispondiamo entro pochi giorni.',
  },


  resolutions,
  calculators,

  demo: {
    savings: 'Fondo di emergenza',
    debt: 'Debito carta credito',
    books: 'Libri letti',
    distance: 'Chilometri corsi',
    water: 'Acqua',
    weight: 'Peso',
    practice: 'Studio inglese',
    booksProgress: '{value} / {target} libri',
    glassesProgress: '{value} / {target} bicchieri',
    minutesProgress: '{value} / {target} minuti',
    perDay: '{amount}/giorno',
    onTrack: 'Nei tempi',
    daysAhead: '14 giorni di anticipo',
    due: 'Scadenza: {date}',
    paceByDue: '{pace} per finire entro il {date}.',
    finishAtPace: 'Al tuo ritmo di {pace}, finirai il {date}.',
    recentPace: 'Ritmo recente',
    scopes: ['Giorno', 'Sett.', 'Mese', 'Anno', 'Tutto'],
    listLabel: 'Tracker di esempio nell’app Progresso',
  },

  screenAlt: {
    list: 'L’elenco dei tracker dell’app Progresso con obiettivi di risparmio, lettura, corsa e peso',
    forecast: 'Un obiettivo di risparmio nell’app Progresso con la previsione e la data di arrivo',
    'due-date': 'Un obiettivo di lettura con la scadenza e il ritmo necessario per finire in tempo',
    debt: 'Un tracker per saldare un debito con il grafico dell’andamento e la cronologia',
    'quick-actions': 'Azioni rapide su un tracker nell’app Progresso',
    widgets: 'Widget dell’app Progresso nella schermata Home di iPhone',
    habits: 'Un tracker giornaliero dell’acqua che riparte da zero ogni giorno',
  },

  labels: {
    readMore: 'Tutte le funzionalità',
    lastUpdated: 'Ultimo aggiornamento',
    version: 'Versione',
  },
};

export default content;
