// Finnish copy. Voice: informal "sinä", as in Apple's Finnish marketing.
// The app isn't translated into Finnish, so it runs in English: its own buttons
// and screens stay in English in quotes (”Settings”, ”Export Trackers”), while
// iOS and macOS labels follow Apple's Finnish support articles (Koti-valikko,
// lukittu näyttö, Muokkaa, Lisää widgetti, Asetukset, Tallennettu iCloudiin,
// Tilaukset, Pikakomennot, Perhejako).
// Terms: seuranta (tracker), tavoitearvo, määräpäivä, pikatoiminnot, widgetti,
// Ohjekeskus. Search terms: tavoiteseuranta, tapaseuranta, säästötavoite,
// velanmaksu, lukutavoite, uudenvuodenlupaukset.

import type { SiteContent } from './types';
import resolutions from './resolutions/fi';
import calculators from './calculators/fi';

const content: SiteContent = {
  home: {
    meta: {
      title: 'Progress: tavoite- ja tapaseuranta iPhonelle ja Macille',
      description: 'Seuraa säästöjä, velanmaksua, kirjoja, treenejä ja tapoja. Anna tavoitteelle määräpäivä, niin Progress näyttää päivän tahdin ja sen, milloin olet maalissa.',
    },
    heroBefore: 'Tavoiteseuranta, joka näyttää, ',
    heroAccent: 'milloin pääset maaliin',
    heroAfter: '',
    intro: 'Saavuta tämän vuoden tavoitteesi. Progress seuraa kaikkea, mitä voi laskea – säästöistä ja kirjoista kilometreihin ja treeneihin – ja näyttää yhdellä silmäyksellä, kuinka pitkälle olet jo päässyt.',
    heroChips: { savings: 'Säästäminen', debt: 'Velanmaksu', reading: 'Lukeminen', running: 'Juoksu', water: 'Vesi', weight: 'Paino', habits: 'Tavat' },
    forecastKicker: 'Ennusteet ja määräpäivät',
    forecastTitle: 'Tiedät joka päivä, oletko aikataulussa',
    forecastBody: 'Anna tavoitteelle määräpäivä, niin Progress laskee, paljonko sinun pitää tehdä päivässä. Kirjaa edistymisesi sitä mukaa, niin näet, oletko edellä vai jäljessä ja milloin pääset maaliin.',
    forecastPoints: [
      { title: 'Tavoite-ennusteet', body: 'Näet tahtisi, oletko edellä vai jäljessä ja minä päivänä saavutat tavoitteesi.' },
      { title: 'Määräpäivät ja päivätahti', body: 'Tiedät tarkalleen, paljonko tänään pitää tehdä, jotta ehdit ajoissa.' },
    ],
    trackTitle: 'Seuraa kaikkea, mitä voi laskea',
    trackIntro: 'Rahaa, aikaa, matkaa, painoa, kirjoja, sivuja, vesilaseja, askelia tai omaa yksikköä. Jos sen voi laskea, Progress voi seurata sitä.',
    trackItems: [
      { title: 'Säästäminen', body: 'Kerää puskurirahasto tai säästä matkaa varten' },
      { title: 'Velanmaksu', body: 'Maksa luottokortti pois valitsemaasi päivään mennessä' },
      { title: 'Lukeminen', body: 'Lue 24 kirjaa tänä vuonna tai 20 sivua päivässä' },
      { title: 'Juoksu ja treenit', body: 'Juokse 800 kilometriä tai treenaa kolme kertaa viikossa' },
      { title: 'Vesi', body: 'Juo 8 lasia päivässä – joka aamu alkaa alusta' },
      { title: 'Paino', body: 'Pudota 7 kiloa tasaiseen tahtiin' },
      { title: 'Tavat ja harjoittelu', body: 'Harjoittele kitaraa tai kieltä muutama tunti viikossa' },
      { title: 'Kaikki muu', body: 'Pidä tukkimiehen kirjanpitoa tai laske myyntiä, tilaajia tai opiskelutunteja' },
    ],
    widgetsKicker: 'Widgetit ja pikatoiminnot',
    widgetsTitle: 'Kirjaa edistyminen yhdellä napautuksella',
    widgetsBody: 'Lisää seurantasi Koti-valikkoon tai lukittuun näyttöön ja päivitä ne suoraan widgetistä. Apissa pikatoiminnot lisäävät, vähentävät tai merkitsevät tavoitteen valmiiksi yhdellä napautuksella.',
    widgetsPoints: [
      'Widgetit Koti-valikkoon, lukittuun näyttöön ja Macin työpöydälle',
      'Kaksi pikatoimintoa jokaisessa seurannassa, kuten +1 kirja tai +100 €',
      'Siri ja Pikakomennot päivittävät seurannan avaamatta appia',
    ],
    moreTitle: 'Kaikki muu, mitä tarvitset',
    more: [
      { title: 'Toistuvat tavoitteet', body: 'Päivä-, viikko-, kuukausi-, neljännesvuosi- tai vuositavoitteet, jotka alkavat itsestään alusta.' },
      { title: 'Trendit ja historia', body: 'Kaaviot jokaisesta merkinnästä päivältä, viikolta, kuukaudelta, vuodelta tai koko ajalta.' },
      { title: 'Sopivat yksiköt', body: 'Valuutat, aika, paino, matka, kirjat, sivut, lasit, askeleet tai omasi.' },
      { title: 'Muistutukset', body: 'Pieni muistutus kirjata edistymisesi juuri sinulle sopivina päivinä.' },
      { title: 'Omannäköisesi', body: 'Kategoriat, värit, teemat ja apin kuvakkeet.' },
      { title: 'iPhone, iPad ja Mac', body: 'Seurantasi pysyvät ajan tasalla kaikilla laitteillasi iCloudin avulla.' },
    ],
    faqTitle: 'Kysymyksiä',
    faq: [
      { q: 'Mitä voin seurata Progressilla?', a: 'Kaikkea, mitä voi laskea: säästettyä tai takaisin maksettua rahaa, luettuja kirjoja tai sivuja, juostuja kilometrejä, treenejä, vesilaseja, painoa, harjoittelutunteja tai itse nimeämääsi yksikköä. Jokaisella seurannalla on nykyinen arvo ja tavoitearvo. Sille voi antaa määräpäivän, tai sen voi asettaa nollautumaan päivittäin, viikoittain, kuukausittain, neljännesvuosittain tai vuosittain.' },
      { q: 'Miten tavoite-ennusteet toimivat?', a: 'Progress laskee viimeaikaisen tahtisi kirjaamistasi merkinnöistä. Sen perusteella näet, oletko edellä vai jäljessä ja minä päivänä saavutat tavoitearvon, jos jatkat samaan tahtiin. Kun annat tavoitteelle määräpäivän, näet myös, paljonko sinun pitää tehdä päivässä ehtiäksesi ajoissa.' },
      { q: 'Toimiiko Progress iPadilla ja Macilla?', a: 'Kyllä. Progress toimii iPhonessa ja iPadissa, joissa on iOS 17 tai uudempi, ja Macissa, jossa on macOS 14 Sonoma tai uudempi. Seurantasi synkronoituvat laitteiden välillä iCloudin kautta.' },
      { q: 'Millä kielillä Progress on saatavilla?', a: 'Englanniksi, saksaksi, ranskaksi, espanjaksi (Espanjan ja Meksikon espanjaksi), brasilianportugaliksi, venäjäksi, japaniksi, koreaksi sekä yksinkertaistetuksi ja perinteiseksi kiinaksi. Suomeksi appia ei ole, joten jos laitteesi kieli on suomi, Progress näkyy englanniksi.' },
    ],
    ctaTitle: 'Ala seurata tavoitteitasi',
    ctaBody: 'Progress iPhonelle, iPadille ja Macille.',
  },

  features: {
    meta: {
      title: 'Ominaisuudet: tavoite-ennusteet, widgetit ja muuta | Progress',
      description: 'Tavoite-ennusteet, määräpäivät ja päivätahti, trendikaaviot, widgetit, pikatoiminnot, muistutukset ja iCloud-synkronointi. Tässä kaikki, mitä Progress osaa.',
    },
    h1: 'Kaikki, mitä Progress osaa',
    intro: 'Progress seuraa kaikkea, mitä voi laskea, ja näyttää, kuinka pitkälle olet päässyt. Tässä jokainen ominaisuus tavoite-ennusteista widgetteihin.',
    sections: [
      {
        title: 'Tavoite-ennusteet',
        body: 'Progress laskee tahtisi kirjaamistasi merkinnöistä ja näyttää, oletko edellä vai jäljessä ja minä päivänä saavutat tavoitearvon.',
        points: ['Viimeaikainen tahtisi päivässä tai viikossa', 'Kuinka monta päivää olet edellä tai jäljessä', 'Valmistumispäivä, joka päivittyy aina, kun kirjaat'],
        screen: 'forecast',
      },
      {
        title: 'Määräpäivät ja päivätahti',
        body: 'Anna tavoitteelle määräpäivä, niin Progress näyttää tarkalleen, paljonko sinun pitää tehdä päivässä ehtiäksesi ajoissa.',
        points: ['Aloituspäivä ja määräpäivä mille tahansa tavoitteelle', 'Päivätahti suoraan seurantalistassa', 'Siirrä päivää, niin tahti päivittyy'],
        screen: 'due-date',
      },
      {
        title: 'Trendit ja historia',
        body: 'Seurannan sivulla näet edistymisesi, trendisi ja jokaisen merkinnän yhdessä paikassa.',
        points: ['Kaaviot päivältä, viikolta, kuukaudelta, vuodelta tai koko ajalta', 'Jokainen merkintä muistiinpanoineen, valmiina muokattavaksi', 'Nollaukset merkittyinä kaavioon'],
        screen: 'debt',
      },
      {
        title: 'Pikatoiminnot',
        body: 'Jokaisessa seurannassa on kaksi pikatoimintoa, jotka lisäävät, vähentävät tai merkitsevät tavoitteen valmiiksi yhdellä napautuksella, joten kirjaaminen vie vain sekunteja.',
        points: ['Lisää tai vähennä valmis määrä tai kirjoita oma', 'Merkitse tavoite valmiiksi yhdellä napautuksella', 'Pidä seurantaa painettuna iPhonessa ja iPadissa tai klikkaa sitä Macissa hiiren oikealla painikkeella'],
        screen: 'quick-actions',
      },
      {
        title: 'Widgetit',
        body: 'Näet seurantasi Koti-valikossa, lukitussa näytössä ja Macin työpöydällä ja voit kirjata edistymisen suoraan widgetistä.',
        points: ['Edistymispalkit tai kaaviot yhdelle tai usealle seurannalle', 'Pikatoiminnot suoraan widgetissä', 'Lukitun näytön widgetit, joista näet tilanteen yhdellä silmäyksellä'],
        screen: 'widgets',
      },
      {
        title: 'Toistuvat tavoitteet',
        body: 'Kun tavoite toistuu, seuranta voi alkaa itsestään alusta ja säilyttää jokaisen menneen jakson historiassaan.',
        points: ['Nollaus päivittäin, viikoittain, kuukausittain, neljännesvuosittain tai vuosittain', 'Valitse, minä päivänä viikkosi tai kuukautesi alkaa', 'Menneet jaksot säilyvät historiassa'],
        screen: 'habits',
      },
    ],
    moreTitle: 'Ja paljon muuta',
    more: [
      { title: 'Sopivat yksiköt', body: 'Valuutat, aika, paino, matka, kirjat, sivut, lasit, askeleet tai itse nimeämäsi yksikkö.' },
      { title: 'Muistutukset', body: 'Pieni muistutus kirjata edistymisesi joka päivä, joka viikko tai sinulle sopivina päivinä.' },
      { title: 'Siri ja Pikakomennot', body: 'Kasvata, pienennä tai aseta seurannan arvo tai tarkista sen tilanne avaamatta appia.' },
      { title: 'Kategoriat ja arkisto', body: 'Ryhmittele seurannat kategorioihin ja arkistoi ne, jotka olet saanut valmiiksi.' },
      { title: 'Omannäköisesi', body: 'Valitse jokaiselle seurannalle värit, vaalea tai tumma teema ja apin kuvake.' },
      { title: 'iPhone, iPad ja Mac', body: 'Seurantasi pysyvät ajan tasalla kaikilla laitteillasi iCloudin avulla.' },
      { title: 'Jaa edistymisesi', body: 'Jaa minkä tahansa seurannan tilanne korttina, halutessasi kaavion kanssa.' },
      { title: 'Tuonti ja vienti', body: 'Tallenna seurantasi tiedostoon ja tuo ne takaisin millä tahansa laitteella.' },
    ],
  },

  support: {
    meta: {
      title: 'Progressin ohjekeskus: tavoitteet, widgetit ja synkronointi',
      description: 'Vastauksia yleisiin kysymyksiin Progressista: seurannan lisääminen, määräpäivät ja ennusteet, widgetit, iCloud-synkronointi, ostot ja yhteydenotto.',
    },
    h1: 'Ohjekeskus',
    intro: 'Vastauksia yleisimpiin kysymyksiin Progressista. Jos omaasi ei löydy, kirjoita meille, niin vastaamme muutaman päivän kuluessa.',
    jumpTo: 'Siirry kohtaan',
    sections: [
      {
        id: 'getting-started',
        title: 'Aloittaminen',
        faq: [
          { q: 'Miten lisään seurannan?', a: 'Avaa ”Progress”-välilehti ja napauta +. Anna seurannalle nimi, yksikkö, nykyinen arvo ja tavoitearvo. Voit lisätä myös määräpäivän, nollausaikataulun, pikatoimintoja, kategorian ja värit.' },
          { q: 'Miten kirjaan edistymistä?', a: 'Avaa seuranta napauttamalla sitä ja lisää merkintä, joka kasvattaa, pienentää tai asettaa sen arvon. Nopeammin onnistuu, kun pidät seurantaa painettuna (Macissa klikkaat sitä hiiren oikealla painikkeella) ja valitset pikatoiminnon, tai kun käytät widgettiä.' },
          { q: 'Voiko tavoite laskea alaspäin?', a: 'Kyllä. Aseta tavoitearvo pienemmäksi kuin alkuarvo – esimerkiksi kun haluat pudottaa painoa tai maksaa velkaa pois – niin Progress seuraa laskua.' },
          { q: 'Miten järjestän seurannat kategorioihin?', a: 'Muokkaa seurantaa ja valitse kategoria, tai luo kategorioita ”Settings”-näkymässä. Voit siistiä listaa arkistoimalla valmiit seurannat; ne säilyvät arkistossa historioineen.' },
          { q: 'Millä laitteilla Progress toimii?', a: 'iPhonessa ja iPadissa, joissa on iOS 17 tai uudempi, sekä Macissa, jossa on macOS 14 Sonoma tai uudempi.' },
        ],
      },
      {
        id: 'goals',
        title: 'Tavoitteet, määräpäivät ja ennusteet',
        faq: [
          { q: 'Miten asetan määräpäivän?', a: 'Muokkaa seurantaa ja valitse ”Timeframe”-kohdassa aloituspäivä (”Start”) ja määräpäivä (”Due Date”). Progress näyttää sen jälkeen, paljonko sinun pitää tehdä päivässä ehtiäksesi ajoissa.' },
          { q: 'Miten päivätahti lasketaan?', a: 'Progress jakaa tavoitearvoon puuttuvan määrän määräpäivään jäljellä olevilla päivillä. Toistuvassa tavoitteessa se käyttää päiviä seuraavaan nollaukseen.' },
          { q: 'Miksi en vielä näe ennustetta?', a: 'Ennuste tarvitsee tavoitearvon ja merkintöjä vähintään kolmelta eri päivältä, jotta tahtisi voidaan laskea. Jatka kirjaamista, niin ennuste ilmestyy seurannan sivulle.' },
          { q: 'Mitä tapahtuu, kun seuranta nollautuu?', a: 'Nollauspäivänä seuranta palaa alkuarvoonsa ja aloittaa uuden jakson. Aiemmat jaksot säilyvät sen historiassa, joten näet, miten kukin niistä meni.' },
        ],
      },
      {
        id: 'widgets',
        title: 'Widgetit ja Pikakomennot',
        faq: [
          { q: 'Miten lisään Progress-widgetin?', a: 'Pidä Koti-valikon tyhjää kohtaa painettuna, napauta Muokkaa ja sitten Lisää widgetti ja valitse Progress. Voit valita widgetin seurannat pitämällä widgettiä painettuna ja valitsemalla Muokkaa widgettiä. Applella on ohjeet [iPhonen Koti-valikkoa ja lukittua näyttöä](https://support.apple.com/fi-fi/118610) sekä [Macin työpöytää](https://support.apple.com/fi-fi/guide/mac-help/mchl52be5da5/mac) varten.' },
          { q: 'Progress ei näy widgettien luettelossa', a: 'Avaa Progress vähintään kerran asennuksen jälkeen ja käynnistä sitten laite uudelleen.' },
          { q: 'Widgettini ei päivity', a: 'Käynnistä laite uudelleen ja varmista, että sinulla on Progressin sekä iOS:n, iPadOS:n tai macOS:n uusin versio.' },
          { q: 'Voinko päivittää seurannan Sirillä?', a: 'Kyllä. Progress lisää Pikakomennot-appiin toimintoja, jotka kasvattavat, pienentävät tai asettavat seurannan arvon ja tarkistavat sen tilanteen. Käytä niitä Sirillä, Koti-valikosta tai omissa pikakomennoissasi.' },
        ],
      },
      {
        id: 'sync',
        title: 'Synkronointi ja tietosi',
        faq: [
          { q: 'Seurantani eivät synkronoidu laitteiden välillä', a: 'Tarkista jokaisella laitteella, että olet kirjautunut samalla Apple-tilillä ja että Progress on laitettu päälle kohdassa Asetukset > [nimesi] > iCloud > Tallennettu iCloudiin (Macissa Järjestelmäasetukset > [nimesi] > iCloud). Varmista, että iCloud-tallennustilaa on tarpeeksi, päivitä Progress ja käyttöjärjestelmä ja käynnistä laitteet uudelleen.' },
          { q: 'Voinko varmuuskopioida seurantani?', a: 'Kyllä. Valitse ”Settings”-näkymässä ”Export Trackers”, niin voit tallentaa ne tiedostoon, ja ”Import Trackers”, niin voit tuoda ne takaisin millä tahansa laitteella.' },
          { q: 'Miten poistan kaikki tietoni?', a: 'Valitse ”Settings”-näkymässä ”Delete All Data”. Se poistaa kaikki seurannat ja merkinnät, eikä poistoa voi kumota, joten vie ensin varmuuskopio, jos saatat tarvita niitä myöhemmin.' },
          { q: 'Kerääkö Progress tietojani?', a: 'Progress ei kerää mitään henkilöiden tunnistamiseen soveltuvia tietoja. Seurantasi synkronoituvat oman iCloud-tilisi kautta. Lue lisää [tietosuojakäytännöstä](/policies/) (englanniksi).' },
        ],
      },
      {
        id: 'purchases',
        title: 'Ostot',
        faq: [
          { q: 'Miten palautan oston?', a: 'Avaa ”Settings”-näkymässä ”Progress Premium” ja napauta ”Restore”. Varmista, että olet kirjautunut App Storeen samalla Apple-tilillä, jolla teit oston.' },
          { q: 'Miten peruutan tilauksen?', a: 'Tilauksia hallitsee Apple. Avaa iPhonessa tai iPadissa Asetukset, napauta nimeäsi ja sitten Tilaukset. Peruuta tilaus vähintään 24 tuntia ennen sen uusiutumista, jotta seuraavaa maksua ei veloiteta.' },
          { q: 'Toimiiko Perhejako?', a: 'Kyllä. Perhejako on käytössä kaikissa ostoissa ja tilauksissa.' },
          { q: 'Miten saan hyvityksen?', a: 'Vain Apple voi myöntää hyvityksiä osoitteessa [reportaproblem.apple.com](https://reportaproblem.apple.com/). Jos jokin ei toimi, kirjoita ensin meille, niin teemme parhaamme korjataksemme asian.' },
        ],
      },
    ],
    contactTitle: 'Tarvitsetko vielä apua?',
    contactBody: 'Lähetä sähköpostia osoitteeseen support@shayesapps.com, jos sinulla on kysyttävää, löysit bugin tai haluat ehdottaa jotain. Luemme jokaisen viestin ja vastaamme muutaman päivän kuluessa.',
  },


  resolutions,
  calculators,

  demo: {
    savings: 'Puskurirahasto',
    debt: 'Luottokortin maksu',
    books: 'Luetut kirjat',
    distance: 'Juostut kilometrit',
    water: 'Vesi',
    weight: 'Paino',
    practice: 'Espanjan harjoittelu',
    booksProgress: '{value} / {target} books',
    glassesProgress: '{value} / {target} glasses',
    minutesProgress: '{value} / {target} minutes',
    perDay: '{amount}/day',
    onTrack: 'On track',
    daysAhead: '14 days ahead',
    due: 'Due {date}',
    paceByDue: '{pace} to finish by {date}.',
    finishAtPace: 'At your pace of {pace} you’ll finish {date}.',
    recentPace: 'Recent pace',
    scopes: ['Day', 'Week', 'Month', 'Year', 'All-Time'],
    listLabel: 'Esimerkkiseurantoja Progressissa',
  },

  screenAlt: {
    list: 'Progressin seurantalista, jossa on säästö-, luku-, juoksu- ja painotavoitteita',
    forecast: 'Säästötavoite Progressissa ennusteineen ja valmistumispäivineen',
    'due-date': 'Lukutavoite, jossa näkyvät määräpäivä ja tahti, jolla ehtii ajoissa',
    debt: 'Velanmaksun seuranta trendikaavioineen ja historioineen',
    'quick-actions': 'Seurannan pikatoiminnot Progressissa',
    widgets: 'Progress-widgettejä iPhonen Koti-valikossa',
    habits: 'Päivittäinen veden seuranta, joka alkaa joka päivä alusta',
  },

  labels: {
    readMore: 'Kaikki ominaisuudet',
    lastUpdated: 'Päivitetty viimeksi',
    version: 'Versio',
  },
};

export default content;
