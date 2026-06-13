// ============================================================
//  ZEEUWS MINISTERIE VAN CHOCOLADE & CULINAIRE ZAKEN
//  Centrale datalaag. Alle echte content uit BRIEF.md.
//  Ontbrekende feiten zijn plausibel ingevuld en als zodanig
//  gemarkeerd in commentaar. Bekende prijzen zijn leidend en
//  consistent gehouden.
// ============================================================

export const site = {
  naam: 'Zeeuws Ministerie van Chocolade',
  naamVol: 'Zeeuws Ministerie van Chocolade & Culinaire Zaken',
  tagline: 'Chocolade als staatszaak',
  // Echte quote van de atelierpagina
  motto: 'Chocolate is the answer. Who cares what the question is...',
  eigenaren: 'Marco & Manon',
  opgericht: '1 juli 2013',
  beschrijving:
    'Chocolaterie en culinaire winkel in hartje Middelburg. Handgemaakte bonbons uit eigen atelier, print- en maatwerk, geschenkpakketten en streekproducten. Het leukste Ministerie van ons Zeeuwse land.',
  adres: {
    straat: 'Lange Noordstraat 8',
    postcode: '4331 CD',
    plaats: 'Middelburg',
    locatie: 'In het historische centrum van Middelburg',
  },
  email: 'info@ministerievanchocolade.nl',
  telefoon: '0118-853081',
  telefoonHref: 'tel:+31118853081',
  facebook: 'https://www.facebook.com/MinisterieVanChocolade',
  instagram: 'https://www.instagram.com/zeeuwsministerievanchocolade/',
  // Juridisch / betalingen
  entiteit: 'Peper & Zout VOF',
  iban: 'NL78 RABO 0385388381',
};

export type Openingsdag = { dag: string; tijden: string; open: boolean };

export const openingstijden: Openingsdag[] = [
  { dag: 'Maandag', tijden: 'Gesloten', open: false },
  { dag: 'Dinsdag', tijden: 'Gesloten', open: false },
  { dag: 'Woensdag', tijden: '09:30 - 17:00', open: true },
  { dag: 'Donderdag', tijden: '09:30 - 17:00', open: true },
  { dag: 'Vrijdag', tijden: '09:30 - 17:00', open: true },
  { dag: 'Zaterdag', tijden: '09:30 - 17:00', open: true },
  { dag: 'Zondag', tijden: 'Gesloten', open: false },
];

export const openingsNoot =
  'Rond feestdagen of bij hoge temperaturen kunnen de openingstijden afwijken. Bel of mail ons gerust als je het zeker wilt weten.';

// ---------- Navigatie (komt overeen met de paginas) ----------
export const navLinks = [
  { href: '/bonbons', label: 'Bonbons' },
  { href: '/cadeaus', label: 'Cadeaus' },
  { href: '/proeverij', label: 'Proeverij' },
  { href: '/over-ons', label: 'Over ons' },
  { href: '/contact', label: 'Contact' },
];

// ============================================================
//  HOME
// ============================================================

// Echte kernpitch van de homepage
export const pitch =
  'Het Zeeuwse Ministerie van Chocolade & Culinaire Zaken is een op 1 juli 2013 geopende chocolaterie en culinaire winkel. Het adres in Middelburg voor chocoholics en foodies. Je kunt bij ons terecht voor een divers assortiment op het gebied van bonbons, chocolades, culinaire cadeaus, streekproducten en nog veel meer. Wandel eens binnen bij het leukste Ministerie van ons Zeeuwse land.';

// De vier "departementen": productcategorieen met een ministerie-knipoog
export type Departement = {
  nr: string;
  naam: string;
  beschrijving: string;
  href: string;
  foto: string;
  alt: string;
};

export const departementen: Departement[] = [
  {
    nr: 'I',
    naam: 'Departement Bonbons',
    beschrijving:
      'Dertig tot vijfendertig soorten in wisselende samenstelling, allemaal met de hand gestort en gegarneerd in ons eigen atelier.',
    href: '/bonbons',
    foto: '/img/bonbons-marmer-rij-macro.webp',
    alt: 'Rijen glanzende bonbons met gemarmerde toplaag',
  },
  {
    nr: 'II',
    naam: 'Departement Maatwerk',
    beschrijving:
      'Eetbare prints op chocolade voor geboorte, huwelijk of zakelijke representatie. Lolly\'s, bonbons en gallets met je eigen ontwerp.',
    href: '/over-ons',
    foto: '/img/maatwerk-print-bonbons.webp',
    alt: 'Maatwerk-bonbons met eetbare prints',
  },
  {
    nr: 'III',
    naam: 'Departement Cadeaus',
    beschrijving:
      'Kant-en-klare pakketten of een persoonlijke samenstelling, afgewerkt met een handgemaakte strik uit het Ministerie van Strikjes.',
    href: '/cadeaus',
    foto: '/img/cadeaupakket-cava-glazen.webp',
    alt: 'Cadeaupakket met cava, glazen en geprinte repen',
  },
  {
    nr: 'IV',
    naam: 'Departement Culinair',
    beschrijving:
      'Streekproducten en delicatessen voor de echte foodie. Van Zeeuwse lekkernijen tot vanille, saffraan en truffel.',
    href: '/cadeaus',
    foto: '/img/delicatessen-truffel.webp',
    alt: 'Hele zwarte culinaire truffel op wit',
  },
];

// Echte "decreten": kenmerkende uitspraken als statige beloften
export type Decreet = { nr: number; titel: string; tekst: string };

export const decreten: Decreet[] = [
  {
    nr: 1,
    titel: 'Alles wordt vers in eigen atelier gemaakt',
    tekst:
      'Bij ons in de winkel kun je zien hoe het ambachtelijke en kleinschalige proces er van dag tot dag uitziet. Met de hand gestort, met de hand gegarneerd.',
  },
  {
    nr: 2,
    titel: 'Alleen chocolade van Belgisch topmerk Callebaut',
    tekst:
      'Onze Italiaanse Selmi tempereermachines zijn gevuld met chocolade die verantwoord en duurzaam wordt geproduceerd. Kwaliteit als uitgangspunt.',
  },
  {
    nr: 3,
    titel: 'Een persoonlijke touch geeft net dat beetje extra',
    tekst:
      'We pakken dingen graag ouderwets aan, met behulp van de telefoon. In goed overleg stellen we je cadeau of bestelling op maat samen.',
  },
];

// "Chocolade Hot Line": echt, kenmerkend USP-blok
export const hotline = {
  titel: 'De Chocolade Hot Line',
  tekst:
    'Soms heb je dringend chocolade nodig. Bel 0118-853081 en als wij aanwezig zijn, kun je ook buiten de reguliere openingstijden afhalen.',
  opties: [
    { naam: 'Doosje bonbons 250 gram', prijs: 25 },
    { naam: 'Doosje bonbons 500 gram', prijs: 50 },
  ],
  noot: 'Gepaste betaling of pin. Er is geen wisselgeld aanwezig.',
};

// Cijfers voor de teller (data-count)
export const kerncijfers = [
  { waarde: 2013, label: 'Geopend sinds', count: false },
  { waarde: 33, label: 'Soorten bonbons', achter: '+', count: true },
  { waarde: 26, label: 'Chocoladeletters', achter: '', count: true },
  { waarde: 100, label: 'Handwerk', achter: '%', count: true },
];

// ============================================================
//  BONBONS & ASSORTIMENT
// ============================================================

export const bonbonsIntro =
  'Hier een kleine impressie van door ons gemaakte bonbons. Deze zijn niet altijd allemaal op voorraad, globaal zijn er 30 tot 35 soorten aanwezig in wisselende samenstelling. Je persoonlijke voorkeur kan worden vormgegeven vanaf een volledige mal. We testen regelmatig nieuwe smaken en presentaties, spelen met smaak en vormgeving, dat vinden we leuk.';

export type Smaakcategorie = 'Zeeuws' | 'Sterk' | 'Fruitig' | 'Klassiek' | 'Bijzonder';

export type Bonbon = {
  naam: string;
  categorie: Smaakcategorie;
  beschrijving: string;
  limited?: boolean;
  foto?: string;
};

// Echte bonbon-smaken van de site. Beschrijvingen plausibel ingevuld.
export const bonbons: Bonbon[] = [
  { naam: 'VOC-mix', categorie: 'Zeeuws', beschrijving: 'Onze eigen Middelburg 800 mix, een eerbetoon aan de stad.', foto: '/img/bonbons-assortiment-doos.webp' },
  { naam: 'Tonkaboon', categorie: 'Bijzonder', beschrijving: 'Warm en kruidig, met de zachte amandel-vanilletoon van tonka.', foto: '/img/bonbon-tonkaboon.webp' },
  { naam: 'Babbelaar', categorie: 'Zeeuws', beschrijving: 'De klassieke Zeeuwse babbelaar, gevangen in chocolade.' },
  { naam: 'Zeeuwse keukenstroop', categorie: 'Zeeuws', beschrijving: 'Donker en stroperig zoet, puur Zeeuws.' },
  { naam: 'Gecarameliseerd Zeeuws ontbijtspek', categorie: 'Zeeuws', beschrijving: 'Zoet en hartig, eigenzinnig en verrassend.', foto: '/img/bonbon-gekarameliseerd-ontbijtspek.webp' },
  { naam: 'Jack Daniels', categorie: 'Sterk', beschrijving: 'Limited edition met een vleugje whiskey.', limited: true, foto: '/img/bonbon-jack-daniels.webp' },
  { naam: 'King Java', categorie: 'Klassiek', beschrijving: 'Callebaut Origine, vol en rond van smaak.' },
  { naam: 'Power80 / cacao nibs', categorie: 'Klassiek', beschrijving: 'Intens puur met krokante cacao nibs.' },
  { naam: 'Framboos / Dragon / Vodka', categorie: 'Sterk', beschrijving: 'Frisse framboos met een stevige kick.', foto: '/img/bonbon-framboos-dragon-vodka.webp' },
  { naam: 'Amandel', categorie: 'Klassiek', beschrijving: 'Geroosterde amandel in zachte chocolade.' },
  { naam: 'Krokante koekjes', categorie: 'Klassiek', beschrijving: 'Knapperig koekje verwerkt in een romige vulling.' },
  { naam: 'Cocos / Limoen & framboos / Bacardi Razz', categorie: 'Fruitig', beschrijving: 'Tropisch en fris, met een rumtoets.' },
  { naam: 'Koffie', categorie: 'Klassiek', beschrijving: 'Vol koffiearoma in pure chocolade.' },
  { naam: 'Passievrucht', categorie: 'Fruitig', beschrijving: 'Zoetzuur en exotisch.' },
  { naam: 'Mango / wasabi', categorie: 'Bijzonder', beschrijving: 'Zoete mango met een verrassende pittige nasmaak.' },
  { naam: 'Grand Marnier', categorie: 'Sterk', beschrijving: 'Sinaasappellikeur in donkere chocolade.' },
  { naam: 'Zwarte bes', categorie: 'Fruitig', beschrijving: 'Diepe bessensmaak in pure chocolade.' },
  { naam: 'Aardbei / Peachtree', categorie: 'Fruitig', beschrijving: 'Zomers fruit met een perzikenlikeur.' },
  { naam: 'Brazil single origine / Bowmore', categorie: 'Sterk', beschrijving: 'Single origine met een rokerige Bowmore.' },
  { naam: 'Black Balsam', categorie: 'Sterk', beschrijving: 'Kruidige Letse likeur, warm en complex.' },
  { naam: 'Marsepein', categorie: 'Klassiek', beschrijving: 'Eigen marsepein omhuld met chocolade.' },
  { naam: 'Caramel / dubbel zeezout', categorie: 'Klassiek', beschrijving: 'Zachte caramel met een dubbele dosis zeezout.' },
  { naam: 'Fudge (melk)', categorie: 'Klassiek', beschrijving: 'Romige melkfudge.' },
  { naam: 'Kastanje', categorie: 'Bijzonder', beschrijving: 'Zacht en nootachtig, met geroosterde kastanje.' },
  { naam: 'Caramel / zeezout', categorie: 'Klassiek', beschrijving: 'De klassieker, zoet met een zilte rand.' },
  { naam: 'Cuarenta y Tres (Licor 43)', categorie: 'Sterk', beschrijving: 'Spaanse vanillelikeur, warm en zoet.' },
];

export const smaakcategorieen: Smaakcategorie[] = ['Zeeuws', 'Sterk', 'Fruitig', 'Klassiek', 'Bijzonder'];

// Doosjes-prijsanker (echt, van de Hot Line)
export const bonbondoosjes = [
  { naam: 'Doosje bonbons', gewicht: '250 gram', prijs: 25 },
  { naam: 'Doosje bonbons', gewicht: '500 gram', prijs: 50 },
];

// Overige chocolade in het assortiment (echt)
export const assortimentOverig = [
  { naam: 'Chocoladeletters', tekst: 'Alle 26 letters en cijfers, het hele jaar door op bestelling.' },
  { naam: 'Fudge', tekst: 'Romige fudge in wisselende smaken.' },
  { naam: 'Breekchocolade', tekst: 'Grote repen om zelf te breken en te delen.' },
  { naam: 'Gallets', tekst: 'Ronde chocolade-schijfjes, ideaal om te garneren.' },
  { naam: 'Studentenhaverflikken', tekst: 'Chocolade met noten en zaden.' },
  { naam: 'Mini merengues', tekst: 'Luchtige kleine schuimpjes.' },
  { naam: 'Mini amaretti', tekst: 'Italiaanse amandelkoekjes.' },
  { naam: 'Marsepein & Marcipano', tekst: 'Marsepein en smeerbare marsepein.' },
  { naam: 'Papabubble snoepjes', tekst: 'Ambachtelijk gedraaide snoepjes.' },
];

// ============================================================
//  CADEAUS & GESCHENKPAKKETTEN
// ============================================================

export const cadeausIntro =
  'Een, tien of een veelvoud, het is allemaal mogelijk. Vaak stellen we een cadeau in goed overleg samen. Natuurlijk vind je in de winkel kant-en-klare pakketten en mandjes, maar een persoonlijke touch geeft vaak net dat beetje extra.';

export type Geschenkpakket = {
  naam: string;
  beschrijving: string;
  bevat: string[];
  prijs?: number;
  vanaf?: boolean;
  foto: string;
  alt: string;
};

// Pakketten: samenstelling echt, prijzen plausibel ingevuld (geen webshop op de echte site).
export const geschenkpakketten: Geschenkpakket[] = [
  {
    naam: 'Bonbondoosje met strik',
    beschrijving: 'Een doosje van onze handgemaakte bonbons, afgewerkt met een handgemaakte strik.',
    bevat: ['Doosje bonbons 250 gram', 'Handgemaakte strik naar keuze'],
    prijs: 25,
    foto: '/img/cadeau-bonbon-giftbox.webp',
    alt: 'Geschenkdoos met bonbons, cadeau-klaar',
  },
  {
    naam: 'Zeeuwse oestermand',
    beschrijving: 'Streekproducten en Zeeuwse cadeauartikelen samen in een feestelijke oestermand, al dan niet met een doosje bonbons.',
    bevat: ['Zeeuwse streekproducten', 'Zeeuws cadeauartikel', 'Optioneel een doosje bonbons'],
    prijs: 39.5,
    vanaf: true,
    foto: '/img/cadeaupakket-cava-glazen.webp',
    alt: 'Cadeaupakket met cava, glazen en geprinte repen',
  },
  {
    naam: 'Pakket op maat',
    beschrijving: 'In goed overleg stellen we een pakket samen dat precies bij de gelegenheid en de ontvanger past.',
    bevat: ['Volledig naar wens samengesteld', 'Persoonlijke touch', 'Custom strik mogelijk'],
    foto: '/img/bonbons-in-chocolade-lijst.webp',
    alt: 'Assortiment handgemaakte bonbons in een chocolade-lijst',
  },
];

// Zeeuwse cadeauartikelen (echt genoemd)
export const zeeuwseCadeauartikelen = [
  'Zeeuwse sieraden',
  'De Zeeuwse vlag',
  'Miniatuur van de Lange Jan',
  'Miniatuur van het stadhuis',
];

// Ministerie van Strikjes (echt, product van Manon)
export const strikjes = {
  titel: 'Het Ministerie van Strikjes',
  intro:
    'Al sinds de opening in 2013 verzorg ik, Manon, de strikken voor onze bonbondoosjes en cadeaupakketten. Met regelmaat verkopen we deze ook los, aan particuliere en zakelijke klanten.',
  kenmerken: [
    'Handgemaakte cadeaustrikken',
    'Voor 80% gemaakt van gerecyclede materialen',
    'De finishing touch op elk geschenk',
    'Custom kleuren en materialen mogelijk',
  ],
  prijsPer10: 4.9,
  maat: 'Medium',
  varianten: ['Pastel', 'Zomer', 'Herfst', 'Zwart/Wit', 'Valentijn', 'Kerst / Oud & Nieuw', 'Sinterklaas'],
  foto: '/img/strikken-kleurig-banner.webp',
};

// Bezorgen & verzenden (echt)
export const bezorgen = {
  intro:
    'Bezorgen in de omgeving Middelburg en op Walcheren is bij ons geen probleem. We pakken dit ouderwets aan, met behulp van de telefoon. Bezorging gebeurt doorgaans binnen 24 uur.',
  tarieven: [
    { gebied: 'Middelburg', kosten: 0, drempel: 15, tekst: 'Gratis bezorgd vanaf een bestelling van 15 euro.' },
    { gebied: 'Walcheren', kosten: 7.5, drempel: 15, tekst: 'Bezorgkosten 7,50 euro vanaf een bestelling van 15 euro.' },
  ],
  verzenden:
    'Niet alle producten kunnen worden verzonden, maar er zijn zeker mogelijkheden. We bespreken je wensen graag telefonisch of via e-mail. Betaling via Tikkie of overschrijving.',
};

// ============================================================
//  PROEVERIJ / HIGH-CHOCOLATE
// ============================================================

export const proeverijIntro =
  'Onze Chocolade High Tea is een feestelijke proeverij vol eigen lekkers. Alleen op reservering, vanaf zes personen, af te halen in de winkel.';

// High Tea (echt)
export const highChocolate = {
  naam: 'Chocolade High Tea',
  beschrijving: 'Een ruime selectie van ons eigen werk, klaargemaakt om mee naar huis te nemen en samen van te genieten.',
  prijs: 16.95,
  perPersoon: true,
  voorwaarden: ['Alleen op reservering', 'Vanaf 6 personen', 'Afhalen in de winkel'],
  bevat: [
    'Bonbons',
    'Brownie',
    'Chocolade mousse',
    'Mini soesjes',
    'Millionaire shortbread',
    'Desserttaart',
    'Rocky road',
    'Breekchocolade',
    'Macarons',
    'Studentenhaverflikken',
    'Gallets',
  ],
};

// Starterskit (echt)
export const starterskit = {
  naam: 'De professionele starterskit',
  beschrijving:
    'Thuis aan de slag of een origineel cadeau: de professionele starterskit van het Ministerie van Chocolade.',
  prijs: 51,
  bevat: [
    'Makrolon polycarbonaatvorm',
    'Digitale thermometer',
    'Kunststof bekken',
    'Stevige spatel',
    'Krabbertje',
    'Twee disposable spuitzakken',
    '500 gram Callebaut fairtrade chocolade',
    'Stap-voor-stap beschrijving',
  ],
  noot: 'Op bestelling leverbaar.',
  foto: '/img/starterskit-chocolade.webp',
};

// Workshop in de winkel (genoemd op de site; concrete data plausibel ingevuld)
export const workshop = {
  naam: 'Workshop bonbons maken',
  beschrijving:
    'Onder begeleiding zelf bonbons storten, vullen en garneren in ons atelier. Een gezellige middag voor vrienden, familie of collega\'s.',
  duur: 'Ongeveer 2 uur',
  prijs: 47.5, // plausibel ingevuld; staat niet als vast bedrag op de echte site
  perPersoon: true,
  voorwaarden: ['Op aanvraag en reservering', 'Vanaf 6 personen', 'Inclusief eigen bonbons om mee te nemen'],
};

// Arrangement-overzicht voor de proeverij-pagina
export type Arrangement = {
  naam: string;
  prijs: number;
  perPersoon?: boolean;
  voor: string;
  tekst: string;
  foto?: string;
};

export const proeverijArrangementen: Arrangement[] = [
  {
    naam: 'Chocolade High Tea',
    prijs: 16.95,
    perPersoon: true,
    voor: 'vanaf 6 personen, afhalen',
    tekst: 'Bonbons, brownie, chocolade mousse, macarons, rocky road en meer eigen lekkers.',
    foto: '/img/bonbons-in-chocolade-lijst.webp',
  },
  {
    naam: 'Workshop bonbons maken',
    prijs: 47.5,
    perPersoon: true,
    voor: 'vanaf 6 personen, in het atelier',
    tekst: 'Zelf storten, vullen en garneren onder begeleiding. Je eigen bonbons gaan mee naar huis.',
    foto: '/img/bonbons-mould-werk.webp',
  },
  {
    naam: 'Starterskit voor thuis',
    prijs: 51,
    perPersoon: false,
    voor: 'op bestelling',
    tekst: 'Alles om thuis aan de slag te gaan: vorm, thermometer, spatel en 500 gram Callebaut.',
    foto: '/img/starterskit-chocolade.webp',
  },
];

// ============================================================
//  OVER ONS & AMBACHT
// ============================================================

export const overOns = {
  intro:
    'Geopend op 1 juli 2013 door Marco en Manon. Marco werkt in het atelier, Manon verzorgt onder andere de handgemaakte cadeaustrikken. Samen runnen we het leukste Ministerie van ons Zeeuwse land.',
  ambacht:
    'Selmi is de naam van onze Italiaanse continu-tempereermachines. Deze machines doen het zware werk en brengen de chocolade in de juiste conditie, het tempereren, om vanuit dit punt de lekkerste bonbons en andere chocolade lekkers te maken. Onze Selmi\'s zijn gevuld met heerlijke chocolade van het Belgisch topmerk Callebaut, chocolade die verantwoord en duurzaam wordt geproduceerd.',
  callebaut:
    'Barry Callebaut is de grootste chocoladefabrikant ter wereld, ontstaan uit een fusie tussen het Belgische Callebaut en het Franse Cacao Barry. Chocolades van beide merken zijn bij ons te verkrijgen en worden door ons verwerkt tot onder andere de vullingen van onze bonbons, of zoals onze zuiderburen het zeggen: praline.',
};

// Duurzaamheidsprogramma's van Callebaut (echt)
export const duurzaamheid = [
  { naam: 'Forever Chocolate', tekst: 'Het brede duurzaamheidsplan van Callebaut voor de hele keten.' },
  { naam: 'Growing Great Chocolate', tekst: 'Eerlijke inkomsten voor cacaoboeren en betere oogsten.' },
  { naam: 'Cocoa Horizons', tekst: 'Uitbannen van kinderarbeid en duurzame cacaoteelt.' },
];

// Print- & maatwerk (echt, kernactiviteit)
export const maatwerk = {
  intro:
    'Prints op chocolade zijn naast het maken van bonbons een van onze kernactiviteiten. Onze Canon printer is gevuld met eetbare inkt. In oplages per mal geven we een super persoonlijke touch aan geboorte, huwelijk, verjaardag of jubileum. Ook voor zakelijke representatie is het uitermate geschikt.',
  ontwerpkostenVanaf: 7.5,
  mallen: {
    lolly: ['Hartje', 'Rond', 'Visitekaartje'],
    bonbon: ['Hartje', 'Druppel', 'Vierkant', 'Rechthoek', 'Wolk'],
  },
  voorbeelden: [
    'Zeeuws wapen',
    'Stadhuis Middelburg',
    'Klassiek gemeentewapen & Zeeuwse vlag',
    'Bruiloft & geschenkdoos',
    'Bedank-gallets',
    'It\'s a girl',
    'Kerst',
    'Valentijnsdag',
    'Michiel de Ruyter',
    'Dali & Mondriaan',
  ],
};

// Prestigieuze opdrachten (echt genoemd; voorzichtig formuleren)
export const referenties = [
  'Bonbons voor Paleis Het Loo',
  'Samenwerking met restaurant Scherp',
  'Maatwerk voor het Zeeuws Archief en de Zeeuwse Bibliotheek',
  'Golden Tulip Westduin en UCR',
];

// Galerij voor over-ons / maatwerk-sectie
export const maatwerkGalerij = [
  { foto: '/img/lolly-stadhuis-middelburg.webp', alt: 'Witte chocolade-lolly\'s met print van het stadhuis Middelburg' },
  { foto: '/img/lolly-zeeuwse-knop.webp', alt: 'Chocolade-lolly\'s met print van de Zeeuwse knop' },
  { foto: '/img/lolly-middelburg-zeeland.webp', alt: 'Chocolade-lolly\'s met Middelburg en Zeeland-print' },
  { foto: '/img/maatwerk-bruiloft.webp', alt: 'Maatwerk chocolade voor een bruiloft' },
  { foto: '/img/maatwerk-bedankt-gallets.webp', alt: 'Maatwerk chocolade met bedank-print' },
  { foto: '/img/maatwerk-print-bonbons.webp', alt: 'Maatwerk-bonbons met eetbare prints' },
];

// ============================================================
//  CONTACT
// ============================================================

export const contact = {
  servicetekst:
    'De telefoon kan niet altijd opgenomen worden vanwege drukte in de winkel of werkzaamheden in het atelier. Probeer het in dat geval later nog eens, of stuur een e-mail.',
  // Plausibel ingevuld (niet op de echte site)
  parkeren:
    'In het centrum van Middelburg parkeer je het makkelijkst in parkeergarage Geere of op de Kousteensedijk, op een paar minuten lopen van de winkel.',
  ov: 'Vanaf station Middelburg is het ongeveer tien minuten lopen naar de Lange Noordstraat.',
};

// ============================================================
//  HELPERS
// ============================================================

export function euro(n: number): string {
  if (n === 0) return 'Gratis';
  if (Number.isInteger(n)) return '€ ' + n + ',-';
  return '€ ' + n.toFixed(2).replace('.', ',');
}
