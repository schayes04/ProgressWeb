// Uudenvuodenlupaukset, Finnish. Voice: informal "sinä". The app's name (Edistys,
// in running text ”Edistys-appi”), its terms (mittari, tavoitearvo, takaraja,
// palautus) and the Add Tracker card follow the app's Finnish strings; units
// named in the copy (”Kirjat”, ”Sivut”, ”Lasilliset”, ”Treenit”) and ”Päivitä
// arvo” are written as the app shows them. Dates come out as "31. joulukuuta",
// so they sit before "mennessä" (by) without case endings.
// Search terms: uudenvuodenlupaukset, uudenvuodenlupaus, säästötavoite,
// 52 viikon säästöhaaste, lukutavoite, laihdutus, tapaseuranta.

import type { ResolutionsContent } from '../types';

const content: ResolutionsContent = {
  hub: {
    meta: {
      title: 'Uudenvuodenlupaukset {year}: seuraa ja pidä ne | Edistys',
      description: 'Tee vuoden {year} lupauksistasi tavoitteita, jotka näet: tavoitearvo, takaraja ja tahti. Valmiit pohjat säästämiseen, lukemiseen, juoksuun ja muuhun.',
    },
    name: 'Uudenvuodenlupaukset',
    h1: 'Seuraa uudenvuodenlupauksiasi ja pidä ne koko vuoden',
    intro: 'Anna jokaiselle lupaukselle luku ja päivämäärä. Edistys-appi näyttää, kuinka pitkälle olet päässyt, paljonko pitää tehdä päivässä ja ehditkö maaliin {date:12-31} mennessä.',
    whyTitle: 'Miksi lupaukset hiipuvat ja miten seuranta auttaa',
    whyBody: 'Useimmat lupaukset eivät kaadu yhteen päätökseen lopettaa. Ne hiipuvat vähitellen, väliin jäävä päivä kerrallaan, koska mikään ei näytä sinun jäävän jälkeen ennen kuin kiriminen tuntuu jo liian myöhäiseltä. Seuranta pitää edistymisesi silmiesi edessä joka päivä.',
    benefits: [
      { title: 'Luku toiveen sijaan', body: '”Luen enemmän” muuttuu 24 kirjaksi {date:12-31} mennessä. Selkeä tavoitearvo kertoo tarkalleen, milloin olet valmis.' },
      { title: 'Päivän tahti', body: 'Edistys-appi laskee, paljonko sinun pitää tehdä päivässä ehtiäksesi ajoissa, ja päivittää luvun aina, kun kirjaat.' },
      { title: 'Aina näkyvillä', body: 'Widgetit Koti-valikossa ja lukitussa näytössä pitävät lupauksesi siellä, missä näet ne joka päivä.' },
    ],
    templatesTitle: 'Valmiit lupauspohjat',
    templatesIntro: 'Aloita valmiista tavoitteesta: mukana ovat arvot, jotka syötät Edistys-appiin, ja se, mitä tavoite vaatii joka kuukausi, viikko ja päivä.',
    stepsTitle: 'Ota lupauksesi käyttöön kolmessa vaiheessa',
    steps: [
      { title: 'Valitse yhdestä kolmeen lupausta', body: 'Mitä vähemmän tavoitteita, sitä enemmän huomiota kukin saa. Aloita niistä, jotka ovat sinulle tänä vuonna tärkeimpiä.' },
      { title: 'Lisää jokaiselle oma mittari', body: 'Anna sille tavoitearvo ja takarajaksi {date:12-31}, tai tee siitä päivä- tai viikkotavoite, joka alkaa itsestään alusta.' },
      { title: 'Kirjaa sitä mukaa', body: 'Napauta pikatoimintoa tai widgettiä aina, kun edistyt, ja tarkista tahtisi kerran viikossa.' },
    ],
    guideKicker: 'Opas',
    guideTitle: 'Näin pidät uudenvuodenlupauksesi',
    guideBody: 'Kahdeksan tutkimukseen perustuvaa tapaa, joiden avulla lupaukset kestävät tammikuun jälkeenkin.',
    guideLink: 'Lue opas',
    faqTitle: 'Kysymyksiä',
    faq: [
      { q: 'Miten seuraan uudenvuodenlupauksiani?', a: 'Lisää Edistys-appiin mittari jokaiselle lupaukselle. Anna sille tavoitearvo, kuten 24 kirjaa tai {money:5000}, ja takaraja vuoden lopussa. Kirjaa edistymisesi sitä mukaa, niin Edistys-appi näyttää, kuinka pitkälle olet päässyt ja paljonko sinun pitää vielä tehdä päivässä.' },
      { q: 'Millainen on hyvä uudenvuodenlupaus?', a: 'Sellainen, jota voi mitata. Valitse ”säästän enemmän” -lupauksen sijaan summa ja päivämäärä. Laajassa lupauksia käsitelleessä tutkimuksessa havaittiin myös, että tavoitteet aloittaa jotain toimivat paremmin kuin tavoitteet lopettaa jotain: ”käyn kävelyllä joka päivä” toimii paremmin kuin ”lopetan liiallisen istumisen”.' },
      { q: 'Entä jos jään jälkeen?', a: 'Jatka eteenpäin. Päivätahtisi päivittyy aina, kun kirjaat, joten tiedät aina, mitä kiriminen vaatii. Jos tavoite ei enää sovi vuoteesi, muuta sitä tai siirrä takarajaa. Pienempi tavoite, jonka saavutat, on parempi kuin iso, josta luovut.' },
      { q: 'Voinko seurata lupausta, joka toistuu päivittäin tai viikoittain?', a: 'Kyllä. Aseta mittari palautumaan päivittäin, viikoittain tai kuukausittain, esimerkiksi 8 lasia vettä päivässä tai 3 treeniä viikossa. Se alkaa itsestään alusta ja säilyttää jokaisen menneen jakson historiassaan.' },
      { q: 'Pitääkö aloittaa {date:01-01}?', a: 'Ei. Mittarin voi aloittaa minä päivänä tahansa, ja sen tahti lasketaan jäljellä olevista päivistä. Aloittaminen tammikuun puolivälissä tai vaikka maaliskuussa toimii yhtä hyvin.' },
    ],
    ctaTitle: 'Aloita vuoden {year} lupauksesi',
    ctaBody: 'Edistys-appi iPhonelle, iPadille ja Macille.',
  },

  guide: {
    meta: {
      title: 'Näin pidät uudenvuodenlupauksesi vuonna {year} | Edistys',
      description: 'Kahdeksan tutkittua tapaa pitää uudenvuodenlupaukset tammikuun jälkeenkin: tee niistä mitattavia, suunnittele tahti, seuraa edistymistä ja palaa raiteille.',
    },
    name: 'Näin pidät ne',
    h1: 'Näin pidät uudenvuodenlupauksesi',
    intro: 'Eräässä laajassa tutkimuksessa 55 % uudenvuodenlupauksia tehneistä kertoi pitäneensä ne vielä vuoden kuluttua. Nämä kahdeksan tapaa auttavat sinua olemaan yksi heistä.',
    sections: [
      {
        title: 'Tee vähemmän lupauksia',
        body: ['Jokainen lupaus kilpailee samasta ajasta ja tahdonvoimasta. Valitse yhdestä kolmeen tänä vuonna tärkeintä ja anna niille kaikki huomiosi. Voit lisätä uusia, kun ensimmäisistä on tullut tapoja.'],
      },
      {
        title: 'Aloita jotain sen sijaan, että lopettaisit jotain',
        body: ['Yli 1 000 ihmisen tutkimuksessa ne, joiden lupaus koski jonkin aloittamista, onnistuivat vuoden kuluttua useammin kuin ne, jotka yrittivät lopettaa jotain: 59 % ja 47 % ([PLOS ONE, 2020](https://doi.org/10.1371/journal.pone.0234097)). ”Käyn kävelyllä joka päivä” toimii paremmin kuin ”lopetan liiallisen istumisen”.'],
      },
      {
        title: 'Muuta se luvuksi ja päivämääräksi',
        body: ['”Hyvään kuntoon” on toive. ”150 treeniä {date:12-31} mennessä” on tavoite, jonka voi tarkistaa. Tavoitearvo kertoo, milloin olet valmis, ja päivämäärä sen, kuinka nopeasti pitää edetä.'],
      },
      {
        title: 'Laske tahti',
        body: ['Jaa tavoite viikoilla tai päivillä, jotka sinulla on käytettävissä. Jos säästät {money:5000} vuodessa, se tekee noin {money:96} viikossa, ja 24 kirjaa vuodessa tekee noin 20 sivua päivässä. Päivä- tai viikkotavoitteen mukaan on paljon helpompi toimia kuin koko vuoden tavoitteen. Edistys-appi tekee laskut puolestasi ja päivittää ne aina, kun kirjaat.'],
      },
      {
        title: 'Seuraa edistymistäsi',
        body: ['Katsaus 138 tutkimuksesta osoitti, että edistymistään seuranneet saavuttivat tavoitteensa todennäköisemmin ja että vaikutus oli suurempi, kun he kirjasivat edistymisensä ylös tai jakoivat sen muille ([Psychological Bulletin](https://www.apa.org/news/press/releases/2015/10/progress-goals)). Kirjaa edistymisesi heti, kun sitä syntyy, niin se on vielä tuoreena mielessä.'],
      },
      {
        title: 'Päätä, milloin ja missä',
        body: ['Päätä tarkalleen, milloin toimit: ”Päivällisen jälkeen luen 20 minuuttia.” Katsaus 94 tutkimuksesta osoitti, että tällaisilla jos–niin-suunnitelmilla on keskisuuri tai suuri vaikutus tavoitteiden saavuttamiseen ([Gollwitzer ja Sheeran, 2006](https://www.socmot.uni-konstanz.de/publications/implementation-intentions-and-goal-achievement-meta-analysis-effects-and-processes)). Myös muistutus samaan aikaan auttaa.'],
      },
      {
        title: 'Pidä se näkyvillä',
        body: ['Poissa silmistä, poissa mielestä. Lisää mittarisi widgettiin Koti-valikossa tai lukitussa näytössä, niin näet tilanteesi aina, kun otat puhelimen käteen.'],
      },
      {
        title: 'Varaudu lipsahduksiin ja suunnittele paluu',
        body: ['Jokainen jättää joskus päivän väliin. Ratkaisevaa on, mitä teet seuraavaksi: yritä olla koskaan jättämättä väliin kahta kertaa peräkkäin. Jos jäät jälkeen, tahtisi näyttää tarkalleen, mitä kiriminen vaatii. Ja jos tavoite ei enää sovi elämääsi, muuta tavoitearvoa tai päivämäärää sen sijaan, että luovuttaisit.'],
      },
    ],
    templatesTitle: 'Aloita valmiista pohjasta',
  },

  templates: {
    savings: {
      meta: {
        title: 'Säästötavoite: säästä {money:5000} vuonna {year} | Edistys',
        description: 'Säästölupauksen pohja: säästä {money:5000} vuonna {year}, noin {money:96} viikossa. Katso suunnitelma, ota se käyttöön Edistys-apissa ja seuraa säästöjesi kasvua.',
      },
      name: 'Säästä rahaa',
      card: 'Säästä {money:5000} vuoden loppuun mennessä',
      h1: 'Säästä {money:5000} vuonna {year}',
      intro: 'Säästötavoite on yksi helpoimmin seurattavista lupauksista, koska jokainen talletus on luku. Näin otat sen käyttöön, ja tätä se vaatii joka kuukausi, viikko ja päivä.',
      setup: 'Lisää mittari omassa valuutassasi: tavoitearvoksi {money:5000} ja takarajaksi {date:12-31}. Edistys-appi näyttää sitten, paljonko sinun pitää laittaa sivuun päivässä, ja kaksi pikatoimintoa kirjaa talletuksen yhdellä napautuksella.',
      pace: [
        { label: 'Joka kuukausi', value: '{money:417}' },
        { label: 'Joka viikko', value: '{money:96}' },
        { label: 'Joka päivä', value: '{money:14}' },
      ],
      paceNote: 'Aloitatko myöhemmin kuin {date:01-01}? Edistys-appi laskee tahdin jäljellä olevista päivistä.',
      tips: [
        { title: 'Maksa ensin itsellesi', body: 'Tee palkkapäiväksi automaattinen siirto säästötilille ja kirjaa se Edistys-appiin samana päivänä.' },
        { title: 'Kirjaa pienetkin voitot', body: 'Raha, joka jäi käteen, kun jätit heräteostoksen tekemättä, lasketaan. Siirrä se säästöön ja kirjaa se.' },
        { title: 'Nimeä se tarkoituksen mukaan', body: 'Anna mittarille nimeksi se, mihin säästät, kuten Hätävara tai Kesäloma. Tavoitteessa, jolla on tarkoitus, on helpompi pysyä.' },
      ],
      variant: { title: 'Kokeile 52 viikon säästöhaastetta', body: 'Säästä ensimmäisellä viikolla {money:1}, toisella {money:2} ja niin edelleen, kunnes viikolla 52 säästät {money:52}. Aseta tavoitearvoksi koko summa, {money:1378}, ja kirjaa kunkin viikon summa, kun säästät sen.' },
    },
    debt: {
      meta: {
        title: 'Velanmaksu: maksa {money:6000} velkaa vuonna {year} | Edistys',
        description: 'Velanmaksulupauksen pohja: maksa {money:6000} velkaa pois vuonna {year}, {money:500} kuukaudessa. Kirjaa jokainen maksu ja näe päivä, jona olet veloista vapaa.',
      },
      name: 'Maksa velat pois',
      card: 'Maksa {money:6000} velkaa vuodessa',
      h1: 'Maksa {money:6000} velkaa pois vuonna {year}',
      intro: 'Kun näkee saldon pienenevän, motivaatio kasvaa kuin itsestään. Seuraa, paljonko olet jo maksanut pois, niin jokainen maksu vie edistymistäsi eteenpäin.',
      setup: 'Lisää mittari, jonka alkuarvo on {money:0} ja tavoitearvo se summa, jonka haluat maksaa pois, ja anna takarajaksi {date:12-31}. Kirjaa jokainen maksu, kun maksat sen. Haluatko mieluummin nähdä saldon pienenevän? Aseta alkuarvoksi velkasi määrä ja tavoitearvoksi {money:0}.',
      pace: [
        { label: 'Joka kuukausi', value: '{money:500}' },
        { label: 'Joka viikko', value: '{money:115}' },
        { label: 'Joka päivä', value: '{money:16}' },
      ],
      paceNote: 'Maksatko enemmän kuin vähimmäiserän? Kirjaa myös ylimääräinen osuus, niin näet valmistumispäiväsi lähestyvän.',
      tips: [
        { title: 'Valitse menetelmä', body: 'Maksa ensin pienin saldo, niin saat nopeita onnistumisia (lumipallomenetelmä), tai ensin korkeimman koron velka, niin maksat kaikkiaan vähemmän (lumivyörymenetelmä).' },
        { title: 'Oma mittari jokaiselle velalle', body: 'Seuraa jokaista korttia ja lainaa erikseen ja ryhmittele ne samaan kategoriaan, niin näet ne kaikki yhdessä.' },
        { title: 'Kirjaa maksut palkkapäivänä', body: 'Kuukausittainen muistutus palkkapäivänä pitää tavan yllä.' },
      ],
      variant: { title: 'Velaton tiettyyn päivään mennessä', body: 'Onko mielessäsi päivä, kuten ennen muuttoa tai häitä? Tee siitä takaraja, niin Edistys-appi näyttää, paljonko sinun pitää maksaa päivässä ehtiäksesi ajoissa.' },
    },
    reading: {
      meta: {
        title: 'Lukutavoite: lue 24 kirjaa vuonna {year} | Edistys',
        description: 'Lukulupauksen pohja: lue 24 kirjaa vuonna {year}, kaksi kuukaudessa. Kirjaa jokainen kirja, näe tahtisi ja tiedä, oletko aikataulussa lukutavoitteessasi.',
      },
      name: 'Lue enemmän kirjoja',
      card: 'Lue 24 kirjaa tänä vuonna',
      h1: 'Lue 24 kirjaa vuonna {year}',
      intro: 'Kaksi kirjaa kuukaudessa tekee vuoden loppuun mennessä 24. Kirjaa jokainen loppuun lukemasi kirja ja näe, oletko lukutavoitteesi edellä vai pitääkö tahtia kiristää.',
      setup: 'Lisää mittari, jonka yksikkö on ”Kirjat”, tavoitearvo 24 ja takaraja {date:12-31}. Napauta pikatoimintoa aina, kun saat kirjan luettua. Lasketko mieluummin sivuja? Valitse silloin yksiköksi ”Sivut”.',
      pace: [
        { label: 'Joka kuukausi', value: '2 kirjaa' },
        { label: 'Joka viikko', value: 'Noin 140 sivua' },
        { label: 'Joka päivä', value: 'Noin 20 sivua' },
      ],
      paceNote: 'Sivumäärät koskevat noin 300-sivuisia kirjoja.',
      tips: [
        { title: 'Lue joka päivä samaan aikaan', body: 'Kymmenen sivua aamukahvin kanssa tai ennen nukkumaanmenoa tekee kirjan kuukaudessa.' },
        { title: 'Pidä seuraava kirja valmiina', body: 'Valitse seuraava kirja ennen kuin nykyinen loppuu, niin kirjojen väliin ei jää taukoa.' },
        { title: 'Laske äänikirjat mukaan', body: 'Kuunteleminen lasketaan. Samoin lyhyt kirja, joka saa sinut taas lukemisen makuun.' },
      ],
      variant: { title: 'Tee siitä päivittäinen tapa', body: 'Valitse yksiköksi ”Sivut”, aseta tavoitearvoksi 20 ja anna mittarin palautua päivittäin. Se alkaa alusta joka aamu.' },
    },
    running: {
      meta: {
        title: 'Juokse {distance:1000} vuonna {year}: juoksutavoite | Edistys',
        description: 'Juoksulupauksen pohja: juokse {distance:1000} vuonna {year}, noin {distance:19.2} viikossa. Kirjaa jokainen lenkki, näe tahtisi ja tiedä, milloin pääset maaliin.',
      },
      name: 'Juokse enemmän',
      card: 'Juokse {distance:1000} vuodessa',
      h1: 'Juokse {distance:1000} vuonna {year}',
      intro: 'Vuodessa {distance:1000} kuulostaa paljolta. Pilkottuna se on noin {distance:19.2} viikossa eli kolme tai neljä kevyttä lenkkiä. Näin seuraat sitä.',
      setup: 'Lisää mittari juoksumatkallesi: tavoitearvoksi {distance:1000} ja takarajaksi {date:12-31}. Kirjaa jokainen lenkki tavallisen matkasi pikatoiminnolla tai kirjoita tarkka luku.',
      pace: [
        { label: 'Joka kuukausi', value: '{distance:83.3}' },
        { label: 'Joka viikko', value: '{distance:19.2}' },
        { label: 'Joka päivä', value: '{distance:2.7}' },
      ],
      paceNote: 'Harva juoksee joka päivä, joten seuraa viikkolukua ja anna ennusteen kertoa, oletko aikataulussa.',
      tips: [
        { title: 'Lisää määrää hitaasti', body: 'Monet valmentajat suosittelevat, ettei viikkomatkaa kasvateta kerralla yli noin 10 %.' },
        { title: 'Päätä, mikä lasketaan', body: 'Kävelyt, vaellukset ja juoksumattolenkit voivat kaikki kerryttää matkatavoitetta. Päätä etukäteen, mitä otat mukaan.' },
        { title: 'Varaudu hiljaisiin viikkoihin', body: 'Lomat ja flunssat kuuluvat elämään. Pieni lisä hyvinä viikkoina pitää sinut edellä, kun tarvitset taukoa.' },
      ],
      variant: { title: 'Laske lenkkejä matkan sijaan', body: 'Vasta aloittamassa? Laske lenkkejä äläkä matkaa: valitse yksiköksi ”Treenit” ja tavoitearvoksi 150, eli noin kolme viikossa.' },
    },
    water: {
      meta: {
        title: 'Vesiseuranta: juo 8 lasia vettä päivässä | Edistys',
        description: 'Vesilupauksen pohja: juo 8 lasia vettä päivässä mittarilla, joka alkaa joka aamu alusta. Kirjaa lasi yhdellä napautuksella widgetistä tai apista.',
      },
      name: 'Juo enemmän vettä',
      card: '8 lasia päivässä, joka päivä',
      h1: 'Juo 8 lasia vettä päivässä',
      intro: 'Veden juominen on lupaus, jonka voit voittaa joka ikinen päivä. Joka aamu palautuva mittari antaa sinulle uuden tavoitteen, ja yksi napautus kirjaa jokaisen lasin.',
      setup: 'Lisää mittari, jonka yksikkö on ”Lasilliset” ja tavoitearvo 8, ja aseta se palautumaan päivittäin. Pikatoiminnot yhdelle ja kahdelle lasilliselle sekä widgetti Koti-valikossa tekevät kirjaamisesta yhden napautuksen.',
      pace: [
        { label: 'Joka päivä', value: '8 lasia' },
        { label: 'Joka viikko', value: '56 lasia' },
        { label: 'Vuodessa', value: '{n:2920} lasia' },
      ],
      paceNote: 'Kahdeksan lasia on yleinen tavoite, ei sääntö. Tarpeesi riippuu sinusta, joten valitse itsellesi sopiva luku.',
      tips: [
        { title: 'Pidä pullo näkyvillä', body: 'Täysi pullo työpöydällä on helpoin mahdollinen muistutus.' },
        { title: 'Liitä se asioihin, joita teet jo', body: 'Lasi herätessä, yksi jokaisen aterian kanssa ja yksi kotiin tullessa vievät sinut jo pitkälle.' },
        { title: 'Aseta muistutus', body: 'Iltapäivän muistutus pelastaa päivät, jolloin unohdat.' },
      ],
      variant: { title: 'Laske pulloja lasien sijaan', body: 'Juotko pullosta? Nimeä oma yksikkö, kuten Pullot, ja aseta tavoitearvoksi se määrä, jonka haluat juoda päivässä.' },
    },
    weight: {
      meta: {
        title: 'Laihdutusseuranta: pudota {weight:15|7} puolessa vuodessa | Edistys',
        description: 'Laihdutuslupauksen pohja: pudota {weight:15|7} {date:06-30} mennessä tasaiseen tahtiin. Kirjaa painosi ja näe, oletko aikataulussa tavoitteeseesi nähden.',
      },
      name: 'Pudota painoa',
      card: 'Pudota {weight:15|7} puolessa vuodessa',
      h1: 'Pudota {weight:15|7} puolessa vuodessa',
      intro: 'Painotavoite toimii parhaiten tasaisella tahdilla. Kirjaa painosi kerran viikossa, niin Edistys-appi näyttää, kuinka pitkälle olet päässyt ja oletko aikataulussa tavoitepäivääsi nähden.',
      setup: 'Aseta alkuarvoksi tämänpäiväinen painosi ja tavoitearvoksi tavoitepainosi. Tavoitearvo on pienempi, joten mittari laskee alaspäin. Anna takarajaksi {date:06-30} ja kirjaa jokainen punnitus ”Päivitä arvo” -toiminnolla.',
      pace: [
        { label: 'Puolessa vuodessa', value: '{weight:15|7}' },
        { label: 'Joka kuukausi', value: '{weight:2.5|1.2}' },
        { label: 'Joka viikko', value: '{weight:0.6|0.3}' },
      ],
      paceNote: 'Terveysviranomaiset, kuten Britannian NHS ja Yhdysvaltain CDC, suosittelevat maltillista tahtia, noin 0,5–1 kg viikossa. Keskustele lääkärisi kanssa sinulle sopivasta tavoitteesta.',
      tips: [
        { title: 'Punnitse samana viikonpäivänä', body: 'Paino vaihtelee päivästä toiseen. Yksi punnitus viikossa samaan aikaan päivästä näyttää todellisen suunnan.' },
        { title: 'Seuraa suuntaa, älä yksittäistä päivää', body: 'Mittarin sivun kaavio näyttää, mihin suuntaan olet menossa, ja se merkitsee enemmän kuin mikään yksittäinen merkintä.' },
        { title: 'Seuraa myös tapoja', body: 'Lisää mittarit asioille, jotka vievät sinua kohti tavoitetta, kuten treeneille viikossa tai askelille päivässä.' },
      ],
      variant: { title: 'Seuraa mieluummin tekemistäsi', body: 'Jos vaaka ei motivoi, seuraa tapojasi: treenejä viikossa, askelia päivässä tai kotona tehtyjä aterioita viikossa, kullakin oma palautuksensa.' },
    },
    habits: {
      meta: {
        title: 'Tapaseuranta: treenaa 3 kertaa viikossa vuonna {year} | Edistys',
        description: 'Tapalupauksen pohja: treenaa kolme kertaa viikossa mittarilla, joka alkaa joka viikko alusta. Toimii mille tahansa tavalle meditoinnista pianonsoittoon.',
      },
      name: 'Luo tapa',
      card: 'Treenaa kolme kertaa viikossa',
      h1: 'Treenaa kolme kertaa viikossa',
      intro: 'Tavat rakentuvat viikko kerrallaan. Joka viikko palautuva mittari antaa pienen, selkeän tavoitteen, ja sen historia näyttää jokaisen viikon, jona onnistuit.',
      setup: 'Lisää mittari, jonka yksikkö on ”Treenit” ja tavoitearvo 3, ja aseta se palautumaan viikoittain. Kun pikatoiminto lisää yhden, treenin kirjaaminen vie yhden napautuksen.',
      pace: [
        { label: 'Joka viikko', value: '3 treeniä' },
        { label: 'Joka kuukausi', value: 'Noin 13 treeniä' },
        { label: 'Vuodessa', value: '156 treeniä' },
      ],
      paceNote: 'Jokaisen viikon tulos säilyy mittarin historiassa, joten voit katsoa taaksepäin kokonaisen vuoden viikot.',
      tips: [
        { title: 'Aloita pienemmästä kuin luulet', body: 'Kaksi treeniä viikossa, joita et koskaan jätä väliin, voittaa viisi, joita et jaksa pitää yllä. Nosta tavoitearvoa, kun se tuntuu helpolta.' },
        { title: 'Merkitse se kalenteriin', body: 'Valitse päivät ja kellonaika ja aseta niille muistutus.' },
        { title: 'Älä jätä väliin kahdesti', body: 'Yksi väliin jäänyt treeni on pelkkä notkahdus. Hoida seuraava, niin tapa pysyy raiteillaan.' },
      ],
      variant: { title: 'Kaikki tavat toimivat samoin', body: 'Harjoittele soitinta 150 minuuttia viikossa, meditoi 10 minuuttia päivässä tai opiskele kieltä 5 päivänä viikossa. Valitse yksikkö, tavoitearvo ja se, kuinka usein mittari palautuu.' },
    },
  },

  labels: {
    kicker: 'Lupauspohja',
    setupTitle: 'Ota käyttöön Edistys-apissa',
    paceTitle: 'Mitä se vaatii',
    tipsTitle: 'Vinkit, joilla pysyt mukana',
    moreTitle: 'Lisää lupauspohjia',
    guideLink: 'Näin pidät lupauksesi',
  },

  // The app's own Finnish strings: Add Tracker, its rows, the reset and unit pickers and onboarding's tracker names.
  app: {
    addTracker: 'Lisää mittari',
    name: 'Nimi',
    unit: 'Yksikkö',
    initialValue: 'Alkuarvo',
    targetValue: 'Tavoitearvo',
    dueDate: 'Takaraja',
    start: 'Alkupäivä',
    resets: 'Palautus',
    daily: 'Päivittäin',
    weekly: 'Viikoittain',
    quickActions: 'Pikatoiminnot',
    addAmount: 'Lisää {amount}',
    units: { books: 'Kirjat', glasses: 'Lasilliset', workouts: 'Treenit', mile: 'mi', kilometer: 'km', pound: 'lb', kilogram: 'kg' },
    trackers: { savings: 'Säästöt', debt: 'Maksettu velka', books: 'Luetut kirjat', water: 'Vesi', workouts: 'Treenit' },
  },
};

export default content;
