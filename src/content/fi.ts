// Finnish copy. Voice: informal "sinä", as in Apple's Finnish marketing and the app.
// The app's name, terms and labels follow its Finnish translation and glossary:
// Edistys (in running text ”Edistys-appi”: Edistys-apissa, Edistys-appia),
// mittari (tracker), tavoitearvo, takaraja, palautus (reset), pikatoiminnot,
// Ohjekeskus; its own buttons and screens are quoted as the app shows them
// (”Edistys”-välilehti, Asetukset, ”Vie mittarit”, ”Palauta ostot”). iOS and
// macOS labels follow Apple's Finnish support articles (Koti-valikko, lukittu
// näyttö, Muokkaa, Lisää widgetti, Asetukset, Tallennettu iCloudiin, Tilaukset,
// Pikakomennot, Perhejako). Search terms: tavoiteseuranta, tapaseuranta,
// säästötavoite, velanmaksu, lukutavoite, uudenvuodenlupaukset.

import type { SiteContent } from './types';
import resolutions from './resolutions/fi';
import calculators from './calculators/fi';

const content: SiteContent = {
  home: {
    meta: {
      title: 'Edistys: tavoite- ja tapaseuranta iPhonelle ja Macille',
      description: 'Seuraa säästöjä, velanmaksua, kirjoja, treenejä ja tapoja. Anna tavoitteelle takaraja, niin Edistys-appi näyttää päivän tahdin ja sen, milloin olet maalissa.',
    },
    heroBefore: 'Tavoiteseuranta, joka näyttää, ',
    heroAccent: 'milloin pääset maaliin',
    heroAfter: '',
    intro: 'Saavuta tämän vuoden tavoitteesi. Edistys-appi seuraa kaikkea, mitä voi laskea – säästöistä ja kirjoista kilometreihin ja treeneihin – ja näyttää yhdellä silmäyksellä, kuinka pitkälle olet jo päässyt.',
    heroChips: { savings: 'Säästäminen', debt: 'Velanmaksu', reading: 'Lukeminen', running: 'Juoksu', water: 'Vesi', weight: 'Paino', habits: 'Tavat' },
    forecastKicker: 'Ennusteet ja takarajat',
    forecastTitle: 'Tiedät joka päivä, oletko aikataulussa',
    forecastBody: 'Anna tavoitteelle takaraja, niin Edistys-appi laskee, paljonko sinun pitää tehdä päivässä. Kirjaa edistymisesi sitä mukaa, niin näet, oletko edellä vai jäljessä ja milloin pääset maaliin.',
    forecastPoints: [
      { title: 'Tavoite-ennusteet', body: 'Näet tahtisi, oletko edellä vai jäljessä ja minä päivänä saavutat tavoitteesi.' },
      { title: 'Takarajat ja päivätahti', body: 'Tiedät tarkalleen, paljonko tänään pitää tehdä, jotta ehdit ajoissa.' },
    ],
    trackTitle: 'Seuraa kaikkea, mitä voi laskea',
    trackIntro: 'Rahaa, aikaa, matkaa, painoa, kirjoja, sivuja, vesilaseja, askelia tai omaa yksikköä. Jos sen voi laskea, Edistys-appi voi seurata sitä.',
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
    widgetsBody: 'Lisää mittarisi Koti-valikkoon tai lukittuun näyttöön ja päivitä ne suoraan widgetistä. Apissa pikatoiminnot lisäävät, vähentävät tai merkitsevät tavoitteen valmiiksi yhdellä napautuksella.',
    widgetsPoints: [
      'Widgetit Koti-valikkoon, lukittuun näyttöön ja Macin työpöydälle',
      'Kaksi pikatoimintoa jokaisessa mittarissa, kuten +1 kirja tai +100 €',
      'Siri ja Pikakomennot päivittävät mittarin avaamatta appia',
    ],
    moreTitle: 'Kaikki muu, mitä tarvitset',
    more: [
      { title: 'Toistuvat tavoitteet', body: 'Päivä-, viikko-, kuukausi-, neljännesvuosi- tai vuositavoitteet, jotka alkavat itsestään alusta.' },
      { title: 'Trendit ja historia', body: 'Kaaviot jokaisesta merkinnästä päivältä, viikolta, kuukaudelta, vuodelta tai koko ajalta.' },
      { title: 'Sopivat yksiköt', body: 'Valuutat, aika, paino, matka, kirjat, sivut, lasilliset, askeleet tai omasi.' },
      { title: 'Muistutukset', body: 'Pieni muistutus kirjata edistymisesi juuri sinulle sopivina päivinä.' },
      { title: 'Omannäköisesi', body: 'Kategoriat, värit, teemat ja apin kuvakkeet.' },
      { title: 'iPhone, iPad ja Mac', body: 'Mittarisi pysyvät ajan tasalla kaikilla laitteillasi iCloudin avulla.' },
    ],
    faqTitle: 'Kysymyksiä',
    faq: [
      { q: 'Mitä voin seurata Edistys-apilla?', a: 'Kaikkea, mitä voi laskea: säästettyä tai takaisin maksettua rahaa, luettuja kirjoja tai sivuja, juostuja kilometrejä, treenejä, vesilaseja, painoa, harjoittelutunteja tai itse nimeämääsi yksikköä. Jokaisella mittarilla on nykyinen arvo ja tavoitearvo. Sille voi antaa takarajan, tai sen voi asettaa palautumaan alkuarvoonsa päivittäin, viikoittain, kuukausittain, neljännesvuosittain tai vuosittain.' },
      { q: 'Miten tavoite-ennusteet toimivat?', a: 'Edistys-appi laskee viimeaikaisen tahtisi kirjaamistasi merkinnöistä. Sen perusteella näet, oletko edellä vai jäljessä ja minä päivänä saavutat tavoitearvon, jos jatkat samaan tahtiin. Kun annat tavoitteelle takarajan, näet myös, paljonko sinun pitää tehdä päivässä ehtiäksesi ajoissa.' },
      { q: 'Toimiiko Edistys-appi iPadilla ja Macilla?', a: 'Kyllä. Edistys-appi toimii iPhonessa ja iPadissa, joissa on iOS 17 tai uudempi, ja Macissa, jossa on macOS 14 Sonoma tai uudempi. Mittarisi synkronoituvat laitteiden välillä iCloudin kautta.' },
      { q: 'Millä kielillä Edistys-appi on saatavilla?', a: '33 kielellä: suomeksi, englanniksi, arabiaksi, espanjaksi, filipinoksi, hepreaksi, hindiksi, hollanniksi, indonesiaksi, italiaksi, japaniksi, katalaaniksi, kiinaksi (yksinkertaistettu ja perinteinen), koreaksi, kreikaksi, malaijiksi, norjaksi, portugaliksi, puolaksi, ranskaksi, romaniaksi, ruotsiksi, saksaksi, slovakiksi, tanskaksi, thaiksi, tšekiksi, turkiksi, ukrainaksi, unkariksi, venäjäksi ja vietnamiksi.' },
    ],
    ctaTitle: 'Ala seurata tavoitteitasi',
    ctaBody: 'Edistys-appi iPhonelle, iPadille ja Macille.',
  },

  features: {
    meta: {
      title: 'Ominaisuudet: tavoite-ennusteet, widgetit ja muuta | Edistys',
      description: 'Tavoite-ennusteet, takarajat ja päivätahti, trendikaaviot, widgetit, pikatoiminnot, muistutukset ja iCloud-synkronointi. Tässä kaikki, mitä Edistys-appi osaa.',
    },
    h1: 'Kaikki, mitä Edistys-appi osaa',
    intro: 'Edistys-appi seuraa kaikkea, mitä voi laskea, ja näyttää, kuinka pitkälle olet päässyt. Tässä jokainen ominaisuus tavoite-ennusteista widgetteihin.',
    sections: [
      {
        title: 'Tavoite-ennusteet',
        body: 'Edistys-appi laskee tahtisi kirjaamistasi merkinnöistä ja näyttää, oletko edellä vai jäljessä ja minä päivänä saavutat tavoitearvon.',
        points: ['Viimeaikainen tahtisi päivässä tai viikossa', 'Kuinka monta päivää olet edellä tai jäljessä', 'Valmistumispäivä, joka päivittyy aina, kun kirjaat'],
        screen: 'forecast',
      },
      {
        title: 'Takarajat ja päivätahti',
        body: 'Anna tavoitteelle takaraja, niin Edistys-appi näyttää tarkalleen, paljonko sinun pitää tehdä päivässä ehtiäksesi ajoissa.',
        points: ['Alkupäivä ja takaraja mille tahansa tavoitteelle', 'Päivätahti suoraan mittarilistassa', 'Siirrä päivää, niin tahti päivittyy'],
        screen: 'due-date',
      },
      {
        title: 'Trendit ja historia',
        body: 'Mittarin sivulla näet edistymisesi, trendisi ja jokaisen merkinnän yhdessä paikassa.',
        points: ['Kaaviot päivältä, viikolta, kuukaudelta, vuodelta tai koko ajalta', 'Jokainen merkintä muistiinpanoineen, valmiina muokattavaksi', 'Palautukset merkittyinä kaavioon'],
        screen: 'debt',
      },
      {
        title: 'Pikatoiminnot',
        body: 'Jokaisessa mittarissa on kaksi pikatoimintoa, jotka lisäävät, vähentävät tai merkitsevät tavoitteen valmiiksi yhdellä napautuksella, joten kirjaaminen vie vain sekunteja.',
        points: ['Lisää tai vähennä valmis määrä tai kirjoita oma', 'Merkitse tavoite valmiiksi yhdellä napautuksella', 'Pidä mittaria painettuna iPhonessa ja iPadissa tai klikkaa sitä Macissa hiiren oikealla painikkeella'],
        screen: 'quick-actions',
      },
      {
        title: 'Widgetit',
        body: 'Näet mittarisi Koti-valikossa, lukitussa näytössä ja Macin työpöydällä ja voit kirjata edistymisen suoraan widgetistä.',
        points: ['Edistymispalkit tai kaaviot yhdelle tai usealle mittarille', 'Pikatoiminnot suoraan widgetissä', 'Lukitun näytön widgetit, joista näet tilanteen yhdellä silmäyksellä'],
        screen: 'widgets',
      },
      {
        title: 'Toistuvat tavoitteet',
        body: 'Kun tavoite toistuu, mittari voi alkaa itsestään alusta ja säilyttää jokaisen menneen jakson historiassaan.',
        points: ['Palautus päivittäin, viikoittain, kuukausittain, neljännesvuosittain tai vuosittain', 'Valitse, minä päivänä viikkosi tai kuukautesi alkaa', 'Menneet jaksot säilyvät historiassa'],
        screen: 'habits',
      },
    ],
    moreTitle: 'Ja paljon muuta',
    more: [
      { title: 'Sopivat yksiköt', body: 'Valuutat, aika, paino, matka, kirjat, sivut, lasilliset, askeleet tai itse nimeämäsi yksikkö.' },
      { title: 'Muistutukset', body: 'Pieni muistutus kirjata edistymisesi joka päivä, joka viikko tai sinulle sopivina päivinä.' },
      { title: 'Siri ja Pikakomennot', body: 'Kasvata, vähennä tai aseta mittarin arvo tai tarkista sen tilanne avaamatta appia.' },
      { title: 'Kategoriat ja arkisto', body: 'Ryhmittele mittarit kategorioihin ja arkistoi ne, jotka olet saanut valmiiksi.' },
      { title: 'Omannäköisesi', body: 'Valitse jokaiselle mittarille värit, vaalea tai tumma teema ja apin kuvake.' },
      { title: 'iPhone, iPad ja Mac', body: 'Mittarisi pysyvät ajan tasalla kaikilla laitteillasi iCloudin avulla.' },
      { title: 'Jaa edistymisesi', body: 'Jaa minkä tahansa mittarin tilanne korttina, halutessasi kaavion kanssa.' },
      { title: 'Tuonti ja vienti', body: 'Tallenna mittarisi tiedostoon ja tuo ne takaisin millä tahansa laitteella.' },
    ],
  },

  support: {
    meta: {
      title: 'Edistys-apin ohjekeskus: tavoitteet, widgetit ja synkronointi',
      description: 'Vastauksia yleisiin kysymyksiin Edistys-apista: mittarin lisääminen, takarajat ja ennusteet, widgetit, iCloud-synkronointi, ostot ja yhteydenotto.',
    },
    h1: 'Ohjekeskus',
    intro: 'Vastauksia yleisimpiin kysymyksiin Edistys-apista. Jos omaasi ei löydy, kirjoita meille, niin vastaamme muutaman päivän kuluessa.',
    jumpTo: 'Siirry kohtaan',
    sections: [
      {
        id: 'getting-started',
        title: 'Aloittaminen',
        faq: [
          { q: 'Miten lisään mittarin?', a: 'Avaa ”Edistys”-välilehti ja napauta +. Anna mittarille nimi, yksikkö, nykyinen arvo ja tavoitearvo. Voit lisätä myös takarajan, palautusaikataulun, pikatoimintoja, kategorian ja värit.' },
          { q: 'Miten kirjaan edistymistä?', a: 'Avaa mittari napauttamalla sitä ja lisää merkintä, joka kasvattaa, vähentää tai asettaa sen arvon. Nopeammin onnistuu, kun pidät mittaria painettuna (Macissa klikkaat sitä hiiren oikealla painikkeella) ja valitset pikatoiminnon, tai kun käytät widgettiä.' },
          { q: 'Voiko tavoite laskea alaspäin?', a: 'Kyllä. Aseta tavoitearvo pienemmäksi kuin alkuarvo – esimerkiksi kun haluat pudottaa painoa tai maksaa velkaa pois – niin Edistys-appi seuraa laskua.' },
          { q: 'Miten järjestän mittarit kategorioihin?', a: 'Muokkaa mittaria ja valitse kategoria, tai luo kategorioita apin Asetukset-näkymässä. Voit siistiä listaa arkistoimalla valmiit mittarit; ne säilyvät arkistossa historioineen.' },
          { q: 'Millä laitteilla Edistys-appi toimii?', a: 'iPhonessa ja iPadissa, joissa on iOS 17 tai uudempi, sekä Macissa, jossa on macOS 14 Sonoma tai uudempi.' },
        ],
      },
      {
        id: 'goals',
        title: 'Tavoitteet, takarajat ja ennusteet',
        faq: [
          { q: 'Miten asetan takarajan?', a: 'Muokkaa mittaria ja valitse ”Aikataulu”-kohdassa alkupäivä ja takaraja. Edistys-appi näyttää sen jälkeen, paljonko sinun pitää tehdä päivässä ehtiäksesi ajoissa.' },
          { q: 'Miten päivätahti lasketaan?', a: 'Edistys-appi jakaa tavoitearvoon puuttuvan määrän takarajaan jäljellä olevilla päivillä. Toistuvassa tavoitteessa se käyttää päiviä seuraavaan palautukseen.' },
          { q: 'Miksi en vielä näe ennustetta?', a: 'Ennuste tarvitsee tavoitearvon ja merkintöjä vähintään kolmelta eri päivältä, jotta tahtisi voidaan laskea. Jatka kirjaamista, niin ennuste ilmestyy mittarin sivulle.' },
          { q: 'Mitä tapahtuu, kun mittari palautuu?', a: 'Palautuspäivänä mittari palaa alkuarvoonsa ja aloittaa uuden jakson. Aiemmat jaksot säilyvät sen historiassa, joten näet, miten kukin niistä meni.' },
        ],
      },
      {
        id: 'widgets',
        title: 'Widgetit ja Pikakomennot',
        faq: [
          { q: 'Miten lisään Edistys-widgetin?', a: 'Pidä Koti-valikon tyhjää kohtaa painettuna, napauta Muokkaa ja sitten Lisää widgetti ja valitse ”Edistys”. Voit valita widgetin mittarit pitämällä widgettiä painettuna ja valitsemalla Muokkaa widgettiä. Applella on ohjeet [iPhonen Koti-valikkoa ja lukittua näyttöä](https://support.apple.com/fi-fi/118610) sekä [Macin työpöytää](https://support.apple.com/fi-fi/guide/mac-help/mchl52be5da5/mac) varten.' },
          { q: 'Edistys-appi ei näy widgettien luettelossa', a: 'Avaa Edistys-appi vähintään kerran asennuksen jälkeen ja käynnistä sitten laite uudelleen.' },
          { q: 'Widgettini ei päivity', a: 'Käynnistä laite uudelleen ja varmista, että sinulla on Edistys-apin sekä iOS:n, iPadOS:n tai macOS:n uusin versio.' },
          { q: 'Voinko päivittää mittarin Sirillä?', a: 'Kyllä. Edistys-appi lisää Pikakomennot-appiin toimintoja, jotka kasvattavat, vähentävät tai asettavat mittarin arvon ja tarkistavat sen tilanteen. Käytä niitä Sirillä, Koti-valikosta tai omissa pikakomennoissasi.' },
        ],
      },
      {
        id: 'sync',
        title: 'Synkronointi ja tietosi',
        faq: [
          { q: 'Mittarini eivät synkronoidu laitteiden välillä', a: 'Tarkista jokaisella laitteella, että olet kirjautunut samalla Apple-tilillä ja että Edistys-appi on laitettu päälle kohdassa Asetukset > [nimesi] > iCloud > Tallennettu iCloudiin (Macissa Järjestelmäasetukset > [nimesi] > iCloud). Varmista, että iCloud-tallennustilaa on tarpeeksi, päivitä Edistys-appi ja käyttöjärjestelmä ja käynnistä laitteet uudelleen.' },
          { q: 'Voinko varmuuskopioida mittarini?', a: 'Kyllä. Valitse apin Asetukset-näkymässä ”Vie mittarit”, niin voit tallentaa ne tiedostoon, ja ”Tuo mittareita”, niin voit tuoda ne takaisin millä tahansa laitteella.' },
          { q: 'Miten poistan kaikki tietoni?', a: 'Valitse apin Asetukset-näkymässä ”Poista kaikki tiedot”. Se poistaa kaikki mittarit ja merkinnät, eikä poistoa voi kumota, joten vie ensin varmuuskopio, jos saatat tarvita niitä myöhemmin.' },
          { q: 'Kerääkö Edistys-appi tietojani?', a: 'Edistys-appi ei kerää mitään henkilöiden tunnistamiseen soveltuvia tietoja. Mittarisi synkronoituvat oman iCloud-tilisi kautta. Lue lisää [tietosuojakäytännöstä](/policies/) (englanniksi).' },
        ],
      },
      {
        id: 'purchases',
        title: 'Ostot',
        faq: [
          { q: 'Miten palautan oston?', a: 'Avaa apin Asetukset-näkymässä ”Edistys Premium” ja napauta ”Palauta ostot”. Varmista, että olet kirjautunut App Storeen samalla Apple-tilillä, jolla teit oston.' },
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
    savings: 'Hätävara',
    debt: 'Luottokorttivelka',
    books: 'Luetut kirjat',
    distance: 'Juostut kilometrit',
    water: 'Vesi',
    weight: 'Paino',
    practice: 'Espanjan opiskelu',
    booksProgress: '{value} / {target} kirjaa',
    glassesProgress: '{value} / {target} lasillista',
    minutesProgress: '{value} / {target} minuuttia',
    perDay: '{amount}/pv',
    onTrack: 'Aikataulussa',
    daysAhead: '14 päivää edellä',
    due: 'Takaraja {date}',
    paceByDue: 'Tavoitteeseen pääsee {date} mennessä tahdilla {pace}.',
    finishAtPace: 'Saavutat tavoitteen {date} tahdilla {pace}.',
    recentPace: 'Viimeaikainen tahti',
    scopes: ['Päivä', 'Viikko', 'Kuukausi', 'Vuosi', 'Kaikki'],
    listLabel: 'Esimerkkimittareita Edistys-apissa',
  },

  screenAlt: {
    list: 'Edistys-apin mittarilista, jossa on säästö-, luku-, juoksu- ja painotavoitteita',
    forecast: 'Säästötavoite Edistys-apissa ennusteineen ja valmistumispäivineen',
    'due-date': 'Lukutavoite, jossa näkyvät takaraja ja tahti, jolla ehtii ajoissa',
    debt: 'Velanmaksumittari trendikaavioineen ja historioineen',
    'quick-actions': 'Mittarin pikatoiminnot Edistys-apissa',
    widgets: 'Edistys-widgettejä iPhonen Koti-valikossa',
    habits: 'Veden juomisen mittari, joka alkaa joka päivä alusta',
  },

  labels: {
    readMore: 'Kaikki ominaisuudet',
    lastUpdated: 'Päivitetty viimeksi',
    version: 'Versio',
  },
};

export default content;
