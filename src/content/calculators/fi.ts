// Ilmaiset laskurit, Finnish. Voice: informal "sinä"; the app's name (Edistys,
// in running text ”Edistys-appi”) and tracker words (mittari, tavoitearvo,
// takaraja, pikatoiminnot) follow the app's Finnish strings, as on the rest of
// the Finnish site.
// Result sentences put the script's dates ("31. joulukuuta 2027") before
// "mennessä" and "alkaen", so they need no case endings, and use counts in the
// nominative or partitive the number already gives them.
// Search terms: säästölaskuri, paljonko säästää kuukaudessa, velkalaskuri,
// lumipallomenetelmä, lumivyörymenetelmä, lukutavoite, vesilaskuri, laihdutuslaskuri.

import type { CalculatorsContent } from '../types';

const content: CalculatorsContent = {
  hub: {
    meta: {
      title: 'Ilmaiset tavoitelaskurit: säästö, velka, lukeminen | Edistys',
      description: 'Ilmaiset laskurit tavoitteillesi: paljonko säästää, milloin olet veloista vapaa, sivuja päivässä, viikon juoksumatka, vettä päivässä ja tavoitepainon päivä.',
    },
    name: 'Laskurit',
    h1: 'Ilmaiset tavoitelaskurit',
    intro: 'Tee tavoitteesta suunnitelma. Jokainen laskuri kertoo, mitä tavoite vaatii kuukaudessa, viikossa tai päivässä, ja näyttää, miten seuraat sitä Edistys-apissa.',
    resolutionsTitle: 'Suunnitteletko uudenvuodenlupauksiasi?',
    resolutionsBody: 'Jokaista laskuria vastaa lupauspohja, jossa on Edistys-appiin syötettävät arvot ja vinkit, joilla pysyt mukana.',
    resolutionsLink: 'Katso lupauspohjat',
    ctaTitle: 'Saavuta tavoitteesi Edistys-apilla',
    ctaBody: 'Edistys-appi iPhonelle, iPadille ja Macille.',
  },

  fromResolutions: {
    title: 'Laske omat lukusi',
    body: 'Ilmaiset laskurit säästämiseen, velanmaksuun, lukemiseen, juoksuun, veden juomiseen ja tavoitepainoon.',
  },

  savings: {
    meta: {
      title: 'Säästölaskuri: paljonko säästää kuukaudessa? | Edistys',
      description: 'Laske, paljonko sinun pitää säästää kuukaudessa, viikossa ja päivässä, jotta saavutat säästötavoitteesi ajoissa, korkoineen tai ilman. Seuraa sitä Edistys-apissa.',
    },
    name: 'Säästölaskuri',
    card: 'Paljonko säästää kuukaudessa, jotta tavoite täyttyy ajoissa',
    h1: 'Säästölaskuri',
    intro: 'Syötä, paljonko haluat säästää ja milloin tarvitset rahat. Näet, mitä se vaatii kuukaudessa, viikossa ja päivässä, ja voit ottaa käyttöön mittarin, joka vie sinut perille.',
    templateCta: 'Laske oma säästösuunnitelmasi säästölaskurilla',
    trackBody: 'Lisää mittari näillä arvoilla. Edistys-appi näyttää, paljonko laittaa sivuun päivässä, päivittää luvun aina, kun kirjaat talletuksen, ja kertoo, oletko aikataulussa.',
    howTitle: 'Näin laskuri toimii',
    how: [
      'Laskuri ottaa jäljellä olevan säästettävän summan eli tavoitteesi miinus jo säästämäsi rahat ja jakaa sen tavoitepäivään jäljellä olevalle ajalle. Kun säästät {money:5000} {date:01-01} ja {date:12-31} välisenä aikana, se tekee noin {money:417} kuukaudessa, {money:96} viikossa tai {money:14} päivässä.',
      'Jos lisäät koron, laskuri olettaa, että korko maksetaan kuukausittain ja jää tilille, joten sinun tarvitsee tallettaa hieman vähemmän. Summat pyöristetään ylöspäin, jotta ehdit ajoissa.',
    ],
    faq: [
      { q: 'Paljonko minun pitäisi säästää kuukaudessa?', a: 'Vähennä tavoitteestasi jo säästämäsi summa ja jaa loppu jäljellä olevilla kuukausilla. Laskuri tekee tämän puolestasi ja näyttää myös viikko- ja päiväsummat, jotka voivat tuntua helpommilta.' },
      { q: 'Miten säästän {money:5000} vuodessa?', a: 'Laita sivuun noin {money:417} kuukaudessa, {money:96} viikossa tai {money:14} päivässä. Automaattinen siirto palkkapäivänä tekee säästämisestä oletuksen, ja mittari Edistys-apissa näyttää, oletko edellä vai jäljessä.' },
      { q: 'Entä jos aloitan myöhässä tai yksi kuukausi jää väliin?', a: 'Muuta aloituspäivää, niin laskuri laskee uuden summan jäljellä olevasta ajasta. Edistys-apissa päivätahti päivittyy aina, kun kirjaat, joten tiedät aina, mitä kiriminen vaatii.' },
    ],
    fields: {
      goal: 'Säästötavoite',
      saved: 'Säästetty tähän mennessä',
      rate: 'Korko',
      rateHint: 'Säästötilisi vuotuinen korko.',
    },
    out: {
      label: 'Säästä kuukaudessa',
      sentence: 'Säästä {month} kuukaudessa {start} alkaen, niin sinulla on {due} mennessä {goal}.',
      interest: 'Korkotuotto',
      done: 'Olet jo säästänyt {goal}. Olisiko aika isommalle tavoitteelle?',
    },
  },

  debt: {
    meta: {
      title: 'Velkalaskuri: lumipallo- vai lumivyörymenetelmä? | Edistys',
      description: 'Vertaa velkojen maksun lumipallo- ja lumivyörymenetelmää: näe, milloin olet veloista vapaa, paljonko maksat korkoa ja minkä velan maksat ensin.',
    },
    name: 'Velkalaskuri',
    card: 'Lumipallo vai lumivyöry: milloin olet veloista vapaa',
    h1: 'Velkalaskuri: lumipallo vai lumivyöry?',
    intro: 'Listaa velkasi ja se, paljonko pystyt maksamaan kuukaudessa. Näet, milloin olet kummallakin menetelmällä veloista vapaa, paljonko maksat korkoa ja mihin velkaan kannattaa tarttua ensin.',
    templateCta: 'Vertaa lumipalloa ja lumivyöryä velkalaskurilla',
    trackBody: 'Lisää mittari näillä arvoilla ja kirjaa jokainen maksu, kun maksat sen. Edistys-appi näyttää, kuinka pitkälle olet päässyt ja ehditkö veloista vapaaksi tavoitepäivään mennessä. Haluatko seurata jokaista velkaa erikseen? Lisää jokaiselle velalle oma mittari ja ryhmittele ne samaan kategoriaan.',
    howTitle: 'Lumipallo vai lumivyöry?',
    how: [
      'Molemmissa menetelmissä maksat jokaisesta velasta vähimmäiserän ja ohjaat loput kuukausibudjetistasi yhteen velkaan kerrallaan. Kun se on maksettu, sen erä siirtyy seuraavaan, joten maksat joka kuukausi saman summan, kunnes olet veloista vapaa.',
      'Lumipallomenetelmässä maksetaan ensin pienin saldo. Ensimmäinen velka häviää nopeammin, ja nopeat onnistumiset auttavat monia jatkamaan. Lumivyörymenetelmässä maksetaan ensin velka, jonka korko on korkein, joten maksat korkoa kaikkiaan vähemmän.',
      'Laskuri lisää jokaisen velan koron kuukausittain ja olettaa, ettet ota lisää velkaa. Lainanantajasi tarkat luvut voivat poiketa hieman.',
    ],
    faq: [
      { q: 'Mikä on lumipallomenetelmä?', a: 'Maksat jokaisesta velasta vähimmäiserän ja ohjaat kaiken ylimääräisen rahan velkaan, jonka saldo on pienin. Kun se on maksettu, sen erä siirtyy seuraavaksi pienimpään, joten maksusi kasvavat kuin lumipallo.' },
      { q: 'Mikä on lumivyörymenetelmä?', a: 'Maksat jokaisesta velasta vähimmäiserän ja ohjaat kaiken ylimääräisen rahan velkaan, jonka korko on korkein. Se tulee korkoina halvimmaksi, koska kallein velka maksetaan ensin.' },
      { q: 'Kumpi menetelmä on parempi?', a: 'Lumivyörymenetelmässä maksat korkoa saman verran tai vähemmän. Lumipallomenetelmä tuo nopeampia onnistumisia. Paras menetelmä on se, jossa pysyt, joten jos korkoero on pieni, varhaiset onnistumiset voivat olla sen arvoisia.' },
    ],
    fields: {
      debts: 'Velkasi',
      name: 'Nimi',
      balance: 'Saldo',
      rate: 'Korko',
      minimum: 'Vähimmäiserä',
      samples: ['Luottokortti', 'Autolaina', 'Kulutusluotto'],
      newName: 'Velka {n}',
      add: 'Lisää velka',
      remove: 'Poista {name}',
      extra: 'Ylimääräinen maksu kuukaudessa',
      extraHint: 'Vähimmäiserien lisäksi.',
    },
    out: {
      budget: 'Maksat kaikkiaan {amount} kuukaudessa.',
      snowball: 'Lumipallo',
      snowballHint: 'Pienin saldo ensin',
      avalanche: 'Lumivyöry',
      avalancheHint: 'Korkein korko ensin',
      debtFree: 'Veloista vapaa',
      time: 'Aika',
      interest: 'Korot yhteensä',
      first: 'Ensimmäinen velka maksettu',
      order: 'Järjestys',
      saves: 'Lumivyörymenetelmällä säästät {amount} korkokuluissa.',
      sooner: 'Lumipallomenetelmällä ensimmäinen velkasi on maksettu {time} aiemmin.',
      same: 'Molemmat menetelmät maksavat nämä velat samassa järjestyksessä, joten lopputulos on sama.',
      never: 'Nämä maksut eivät kata korkoja, joten saldo vain kasvaa. Nosta ylimääräistä maksua tai vähimmäiseriä.',
      tooLong: 'Näillä maksuilla siihen menisi yli 50 vuotta. Kokeile suurempaa ylimääräistä maksua.',
      incomplete: 'Syötä jokaiselle velalle saldo, korko ja vähimmäiserä.',
    },
  },

  reading: {
    meta: {
      title: 'Lukutavoitelaskuri: montako sivua päivässä? | Edistys',
      description: 'Laske, montako sivua päivässä sinun pitää lukea saavuttaaksesi lukutavoitteesi, oli se 12, 24 tai 52 kirjaa vuodessa, ja kauanko se vie päivittäin.',
    },
    name: 'Lukutavoitelaskuri',
    card: 'Sivuja päivässä kirjatavoitteeseesi',
    h1: 'Lukutavoitelaskuri',
    intro: 'Syötä, montako kirjaa haluat lukea ja mihin mennessä. Näet, montako sivua päivässä se vaatii, kauanko siihen menee ja kuinka usein saat kirjan luettua.',
    templateCta: 'Laske päivän sivumääräsi lukutavoitelaskurilla',
    trackBody: 'Lisää mittari näillä arvoilla ja napauta pikatoimintoa aina, kun saat kirjan luettua. Edistys-appi näyttää, oletko lukutavoitteesi edellä vai pitääkö tahtia kiristää.',
    howTitle: 'Näin laskuri toimii',
    how: [
      'Laskuri laskee, montako sivua jäljellä olevissa kirjoissa on yhteensä (kirjojen määrä kertaa keskimääräinen sivumäärä), ja jakaa sivut tavoitepäivään jäljellä olevilla päivillä. Kun luet vuodessa 24 kirjaa, joissa on 300 sivua, sivuja kertyy {n:7200} eli noin 20 päivässä.',
      'Lukuaika lasketaan lukunopeudestasi. Rauhallinen tahti tavalliselle romaanille on 40 sivua tunnissa; ota aikaa kymmenen minuutin ajan, niin löydät oman tahtisi.',
    ],
    faq: [
      { q: 'Montako sivua päivässä, jotta lukee 52 kirjaa vuodessa?', a: 'Noin 43 sivua päivässä, jos kirjoissasi on keskimäärin 300 sivua. Kun luet 40 sivua tunnissa, se on vähän yli tunti päivässä.' },
      { q: 'Montako kirjaa voin lukea vuodessa?', a: 'Kun luet 20 sivua päivässä, vuodessa kertyy noin 24 kirjaa, joissa on 300 sivua. Kymmenen sivua päivässä tekee noin 12 kirjaa.' },
      { q: 'Lasketaanko äänikirjat?', a: 'Se on sinun tavoitteesi, joten sinä päätät. Monet lukijat laskevat ne mukaan. Kirjaa ne samaan mittariin tai lisää kuuntelulle oma mittari.' },
    ],
    fields: {
      books: 'Luettavia kirjoja',
      pages: 'Sivuja kirjassa',
      read: 'Luettu tähän mennessä',
      speed: 'Lukunopeus',
      speedHint: 'Sivuja tunnissa.',
    },
    out: {
      label: 'Lue päivässä',
      sentence: 'Lue {pages} päivässä, niin {books} on luettu {due} mennessä.',
      minutes: 'Lukuaika päivässä',
      month: 'Kirjoja kuukaudessa',
      everyBook: 'Aikaa yhteen kirjaan',
      done: 'Luettuna on jo {books}. Olisiko aika isommalle tavoitteelle?',
    },
  },

  running: {
    meta: {
      title: 'Juoksutavoitelaskuri: suunnittele vuoden kilometrit | Edistys',
      description: 'Muuta vuoden juoksutavoite, kuten {distance:1000}, viikkomatkaksi ja lenkin pituudeksi ja saat suunnitelman, jolla kasvatat määrää turvallisesti.',
    },
    name: 'Juoksutavoitelaskuri',
    card: 'Viikkomatka vuoden juoksutavoitteeseen',
    h1: 'Juoksutavoitelaskuri',
    intro: 'Syötä matkatavoitteesi ja se, kuinka usein juokset. Näet, paljonko pitää juosta viikossa ja lenkillä ja miten kasvatat määrää sinne asti.',
    templateCta: 'Suunnittele viikkomatkasi juoksutavoitelaskurilla',
    trackBody: 'Lisää mittari näillä arvoilla ja kirjaa jokainen lenkki pikatoiminnolla. Edistys-appi näyttää tahtisi ja sen, ehditkö maaliin ajoissa.',
    howTitle: 'Näin laskuri toimii',
    how: [
      'Laskuri jakaa jäljellä olevan matkan tavoitepäivään jäljellä olevilla viikoilla ja sitten viikoittaisten lenkkiesi määrällä. Kun juokset vuodessa {distance:1000}, se tekee noin {distance:19.2} viikossa, eli {distance:6.4} lenkillä, jos juokset kolmesti viikossa.',
      'Juoksetko nyt vähemmän? Syötä nykyinen viikkomatkasi, niin saat suunnitelman, joka kasvattaa määrää vähitellen. Monet valmentajat suosittelevat lisäämään enintään noin 10 % viikossa, joten suunnitelma kasvattaa matkaa sillä tahdilla ja pitää sitten tasaisen viikkomatkan, jolla ehdit silti ajoissa.',
    ],
    faq: [
      { q: 'Paljonko {distance:1000} vuodessa on viikossa?', a: 'Noin {distance:19.2} viikossa tai {distance:2.7} päivässä. Kolme lenkkiä viikossa, kukin noin {distance:6.4}, vie sinut perille.' },
      { q: 'Kuinka nopeasti viikkomatkaa voi kasvattaa?', a: 'Yleinen ohje on enintään noin 10 % viikossa ja muutaman viikon välein kevyempi viikko. Kasvata määrää hitaasti ja kuuntele kehoasi.' },
      { q: 'Lasketaanko kävelyt juoksutavoitteeseen?', a: 'Se on sinun tavoitteesi, joten sinä päätät. Kävelyt, vaellukset ja juoksumattolenkit voivat kaikki olla mukana. Päätä etukäteen, mitä lasket, ja kirjaa ne samaan mittariin.' },
    ],
    fields: {
      goal: 'Matkatavoite',
      done: 'Jo juostu',
      runs: 'Lenkkejä viikossa',
      now: 'Nykyinen viikkomatkasi',
      nowHint: 'Suunnitelmaa varten, joka kasvattaa matkaa kohti tavoitettasi.',
    },
    out: {
      label: 'Juokse viikossa',
      sentence: 'Juokse {week} viikossa, niin olet juossut {due} mennessä {goal}.',
      perRun: 'Lenkillä',
      ramp: 'Juokset nyt {now} viikossa? Lisää noin 10 % viikossa, niin juokset {date} mennessä {target} viikossa. Pysy siinä, niin ehdit maaliin ajoissa.',
      rampTooShort: 'Lisäämällä 10 % viikossa nykyisestä viikkomatkastasi ({now}) et ehdi maaliin {due} mennessä. Kokeile myöhäisempää päivää tai lyhyempää matkaa.',
      already: 'Kun juokset {now} viikossa, juokset jo tarpeeksi ehtiäksesi ajoissa.',
      done: 'Olet jo juossut {goal}. Olisiko aika isommalle tavoitteelle?',
    },
    tracker: { mile: 'Juostut mailit', kilometer: 'Juostut kilometrit' },
  },

  water: {
    meta: {
      title: 'Vesilaskuri: paljonko vettä pitää juoda päivässä? | Edistys',
      description: 'Arvioi painosi ja liikunnan perusteella, paljonko vettä sinun kannattaa juoda päivässä ja montako lasia se on. Seuraa sitten juomista Edistys-apissa.',
    },
    name: 'Vesilaskuri',
    card: 'Paljonko vettä juoda päivässä',
    h1: 'Vesilaskuri',
    intro: 'Syötä painosi ja se, paljonko liikut. Näet suunnilleen, paljonko vettä kannattaa juoda päivässä ja montako lasia se on.',
    templateCta: 'Löydä päivätavoitteesi vesilaskurilla',
    trackBody: 'Lisää mittari näillä arvoilla. Se alkaa joka aamu alusta, ja pikatoiminto tai widgetti kirjaa jokaisen lasin yhdellä napautuksella.',
    howTitle: 'Näin laskuri toimii',
    how: [
      'Laskuri lähtee yleisestä nyrkkisäännöstä: noin 33 ml vettä painokiloa kohden. Se lisää {volume:12|350} jokaista puolta tuntia liikuntaa kohden ja {volume:17|500}, jos on kuuma tai hikoilet paljon.',
      'Vertailun vuoksi [Yhdysvaltain kansalliset tiedeakatemiat](https://www.nationalacademies.org/news/report-sets-dietary-intake-levels-for-water-salt-and-potassium-to-maintain-health-and-reduce-chronic-disease-risk) arvioivat veden kokonaistarpeeksi noin {volume:91|2700} päivässä naisille ja {volume:125|3700} miehille. Siitä noin 80 % tulee juomista ja loput ruoasta.',
      'Tämä on arvio terveille aikuisille, ei lääketieteellinen neuvo. Jano on useimmille hyvä opas. Jos sinulla on sydän- tai munuaissairaus tai olet raskaana tai imetät, kysy lääkäriltäsi, paljonko vettä sinulle sopii.',
    ],
    faq: [
      { q: 'Paljonko vettä pitäisi juoda päivässä?', a: 'Se riippuu koostasi, siitä, kuinka paljon liikut, ja säästä. Yleinen arvio on noin 33 ml painokiloa kohden: {weight:160|70} painavalle noin {volume:80|2300} ja enemmän, kun liikut.' },
      { q: 'Lasketaanko kahvi ja tee?', a: 'Kyllä. Vesi, maito, tee ja kahvi lasketaan kaikki tarvitsemaasi nesteeseen, kuten myös ruoan sisältämä vesi esimerkiksi hedelmissä, vihanneksissa ja keitoissa.' },
      { q: 'Miten juon enemmän vettä?', a: 'Pidä pullo näkyvillä, juo lasi jokaisen aterian kanssa ja kirjaa jokainen lasi Edistys-appiin. Kun näet, montako lasia päivälle on vielä jäljellä, seuraava tulee juotua helpommin.' },
    ],
    fields: {
      weight: 'Painosi',
      exercise: 'Liikuntaa päivässä',
      exerciseHint: 'Minuutteina.',
      hot: 'Asun kuumassa ilmastossa tai hikoilen paljon',
      glass: 'Lasin koko',
    },
    out: {
      label: 'Juo päivässä',
      sentence: 'Tavoittele noin {total} päivässä eli {glasses}, kun lasin koko on {size}.',
      base: 'Painosi perusteella',
      exercise: 'Liikunnan vuoksi',
      hot: 'Kuumuuden vuoksi',
      glasses: 'Laseja päivässä',
      note: 'Arvio terveille aikuisille. Myös ruoasta saa vettä, ja jano on hyvä opas.',
    },
  },

  weight: {
    meta: {
      title: 'Laihdutuslaskuri: milloin saavutan tavoitepainon? | Edistys',
      description: 'Laske päivä, jona saavutat tavoitepainosi tasaisella tahdilla. Syötä painosi, tavoitteesi ja viikkotahti ja seuraa sitten edistymistäsi Edistys-apissa.',
    },
    name: 'Tavoitepainolaskuri',
    card: 'Päivä, jona saavutat tavoitepainosi',
    h1: 'Milloin saavutan tavoitepainoni?',
    intro: 'Syötä nykyinen painosi, tavoitteesi ja viikkotahti. Näet päivän, jona olet perillä, ja voit ottaa käyttöön mittarin, jolla seuraat edistymistäsi.',
    templateCta: 'Laske tavoitepäiväsi tavoitepainolaskurilla',
    trackBody: 'Lisää mittari näillä arvoilla ja kirjaa painosi kerran viikossa. Edistys-appi näyttää, kuinka pitkälle olet päässyt ja oletko aikataulussa tavoitepäivääsi nähden.',
    howTitle: 'Näin laskuri toimii',
    how: [
      'Laskuri jakaa pudotettavan painon viikkotahdillasi, jolloin saadaan viikkojen määrä, ja laskee viikot aloituspäivästäsi. Kun pudotat {weight:20|10} tahdilla {weight:1|0.5} viikossa, siihen menee 20 viikkoa eli noin neljä ja puoli kuukautta.',
      'Todellinen edistyminen ei ole suora viiva. Paino vaihtelee päivästä toiseen, joten punnitse kerran viikossa samaan aikaan päivästä ja seuraa suuntaa.',
      'Terveysviranomaiset, kuten Britannian NHS ja Yhdysvaltain CDC, suosittelevat pudottamaan noin 0,5–1 kg viikossa. Tämä laskuri ei ole lääketieteellinen neuvo; keskustele lääkärisi kanssa sinulle sopivasta tavoitteesta ja tahdista.',
    ],
    faq: [
      { q: 'Kauanko kestää pudottaa {weight:20|10}?', a: 'Tahdilla {weight:1|0.5} viikossa noin 20 viikkoa eli neljä ja puoli kuukautta. Tahdilla {weight:2|1} viikossa noin 10 viikkoa.' },
      { q: 'Voinko käyttää laskuria painon nostamiseen?', a: 'Kyllä. Syötä tavoite, joka on nykyistä painoasi suurempi, niin laskuri näyttää, milloin olet perillä viikkotahdillasi.' },
      { q: 'Miksi painoni ei laske joka viikko?', a: 'Päivittäiset vaihtelut nesteessä, suolassa ja ruoassa voivat peittää edistymisesi viikoksi tai kahdeksi. Katso kuukauden suuntaa; Edistys-apin kaavio näyttää, mihin suuntaan olet menossa.' },
    ],
    fields: {
      current: 'Nykyinen paino',
      goal: 'Tavoitepaino',
      pace: 'Tahti',
      perWeek: '{amount} viikossa',
    },
    out: {
      label: 'Saavutat tavoitteesi',
      sentence: 'Tahdilla {pace} viikossa saavutat tavoitepainosi ({goal}) {date}.',
      lose: 'Pudotettavaa',
      gain: 'Nostettavaa',
      note: 'NHS ja CDC suosittelevat noin 0,5–1 kg viikossa. Keskustele lääkärisi kanssa sinulle sopivasta tavoitteesta.',
      same: 'Olet jo tavoitepainossasi.',
    },
  },

  labels: {
    kicker: 'Ilmainen laskuri',
    start: 'Aloituspäivä',
    due: 'Tavoitepäivä',
    unit: 'Yksikkö',
    optional: '(valinnainen)',
    resultTitle: 'Suunnitelmasi',
    trackTitle: 'Seuraa sitä Edistys-apissa',
    templateLink: 'Lupauspohja: {name}',
    moreTitle: 'Lisää ilmaisia laskureita',
    faqTitle: 'Kysymyksiä',
    noscript: 'Tämä laskuri tarvitsee JavaScriptiä. Ota se käyttöön selaimessasi, niin näet suunnitelmasi.',
    per: { month: 'Joka kuukausi', week: 'Joka viikko', day: 'Joka päivä' },
    timeLeft: 'Aikaa jäljellä',
    dateOrder: 'Valitse tavoitepäivä, joka on aloituspäivän jälkeen.',
    number: 'Syötä nollaa suurempi luku.',
    counts: {
      pages: { one: '{n} sivu', other: '{n} sivua' },
      books: { one: '{n} kirja', other: '{n} kirjaa' },
      glasses: { one: '{n} lasi', other: '{n} lasia' },
    },
  },
};

export default content;
