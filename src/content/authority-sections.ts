/**
 * Content for the 4 "authority" SEO sections appended to the main landing pages:
 *   1. seo     – long-form, semantically structured content (H2 + H3 + prose)
 *   2. howto   – step-by-step guide (emits HowTo JSON-LD → rich result)
 *   3. reviews – ratings + reviews (emits Product/AggregateRating JSON-LD → stars)
 *   4. local   – "IPTV overal in Nederland" geo/long-tail coverage
 *
 * Every page has UNIQUE prose to avoid duplicate-content penalties. The shared
 * city/province lists are plain data (not prose), so they carry no duplicate risk.
 */

export interface AuthorityContentBlock {
  h3: string;
  body: string;
}
export interface AuthorityLink {
  label: string;
  href: string;
}
export interface AuthorityHowToStep {
  name: string;
  text: string;
}
export interface AuthorityReview {
  author: string;
  location: string;
  date: string; // ISO yyyy-mm-dd
  rating: number; // 1–5
  body: string;
}

export interface AuthoritySectionsContent {
  seo: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    intro: string;
    blocks: AuthorityContentBlock[];
    links: AuthorityLink[];
  };
  howto: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    intro: string;
    schemaName: string;
    schemaDescription: string;
    totalTime?: string;
    steps: AuthorityHowToStep[];
  };
  reviews: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    productName: string;
    productDescription: string;
    ratingValue: number;
    reviewCount: number;
    items: AuthorityReview[];
  };
  local: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    intro: string;
    cities: string[];
    provinces: string[];
    outro: string;
  };
}

// Shared geo data (plain lists → no duplicate-content risk).
export const NL_CITIES = [
  "Amsterdam", "Rotterdam", "Den Haag", "Utrecht", "Eindhoven", "Groningen",
  "Tilburg", "Almere", "Breda", "Nijmegen", "Apeldoorn", "Haarlem",
  "Arnhem", "Enschede", "Amersfoort", "Zwolle", "Maastricht", "Leiden",
  "Dordrecht", "Zoetermeer",
];
export const NL_PROVINCES = [
  "Noord-Holland", "Zuid-Holland", "Utrecht", "Gelderland", "Noord-Brabant",
  "Limburg", "Overijssel", "Flevoland", "Friesland", "Groningen", "Drenthe",
  "Zeeland",
];

export const AUTHORITY_SECTIONS: Record<string, AuthoritySectionsContent> = {
  // ───────────────────────────────────────────────────────────── HOME ──
  home: {
    seo: {
      eyebrow: "Vše o IPTV",
      title: "Co je IPTV a proč si Nizozemsko vybírá",
      titleAccent: "IPTV CZ",
      intro:
        "IPTV (Internet Protocol Television) streamuje televizi přes vaše internetové připojení místo kabelu nebo satelitu. Sledujete tak více než 31 000 kanálů a 140 000+ filmů a seriálů ve 4K, na jakémkoli zařízení, ať jste kdekoli v Nizozemsku.",
      blocks: [
        {
          h3: "Jak přesně IPTV funguje?",
          body:
            "U IPTV se televizní signály přenášejí jako datové pakety přes internet. Nepotřebujete kabelovou přípojku ani satelit — jen stabilní připojení o rychlosti 15 Mbit/s nebo více a IPTV aplikaci na vaší Smart TV, telefonu, tabletu nebo mediálním přehrávači. Sami si vybíráte, co a kdy sledujete.",
        },
        {
          h3: "IPTV vs. tradiční TV a streamovací služby",
          body:
            "Zatímco Ziggo a KPN vás uzamykají do drahých balíčků a každá streamovací služba vyžaduje vlastní předplatné, IPTV předplatné spojuje vše: živou TV, sport, filmy a seriály v jednom rozhraní. Platíte pevnou částku a rychle ušetříte desítky eur měsíčně.",
        },
        {
          h3: "Je IPTV legální a bezpečná v Nizozemsku?",
          body:
            "IPTV je streamovací technologie; legálnost dané služby závisí na příslušných vysílacích právech. Vždy doporučujeme zvolit poskytovatele IPTV, který tato práva má, s jasnými podmínkami a zákaznickou podporou v češtině, a ověřit si místní právní předpisy platné pro vaši situaci.",
        },
      ],
      links: [
        { label: "Objevte naše IPTV předplatné", href: "/iptv-abonnement" },
        { label: "Porovnejte poskytovatele IPTV", href: "/iptv-aanbieder" },
        { label: "Koupit IPTV nyní", href: "/iptv-kopen" },
        { label: "Průvodce a vysvětlení IPTV", href: "/iptv-gids" },
      ],
    },
    howto: {
      eyebrow: "Sledujte ve 4 krocích",
      title: "Začněte ještě dnes s",
      titleAccent: "IPTV",
      intro:
        "Od objednávky ke sledování v průměru za méně než 5 minut. Postupujte podle těchto čtyř kroků a ještě dnes večer streamujete své oblíbené kanály.",
      schemaName: "Začínáme s IPTV v Nizozemsku",
      schemaDescription:
        "Průvodce krok za krokem, jak začít s IPTV předplatným od IPTV CZ za méně než 5 minut.",
      totalTime: "PT5M",
      steps: [
        { name: "Vyberte si balíček", text: "Vyberte si IPTV předplatné s požadovaným počtem připojení a dobou trvání, která vám vyhovuje." },
        { name: "Zaplaťte bezpečně", text: "Zaplaťte jednoduše přes iDEAL, kreditní kartu nebo PayPal. Vaše objednávka je zpracována okamžitě." },
        { name: "Obdržíte své údaje", text: "Během několika minut obdržíte e-mailem své přihlašovací údaje a M3U/Xtream odkaz." },
        { name: "Nainstalujte a sledujte", text: "Zadejte údaje do IPTV aplikace jako IPTV Smarters Pro a užijte si okamžitě všechny kanály." },
      ],
    },
    reviews: {
      eyebrow: "Hodnoceno zákazníky",
      title: "Co říkají diváci o",
      titleAccent: "IPTV CZ",
      productName: "IPTV CZ — Prémiové IPTV předplatné",
      productDescription:
        "Prémiové IPTV předplatné s více než 31 000 kanály a 140 000+ filmy a seriály ve 4K, hodnoceno tisíci zákazníků.",
      ratingValue: 4.8,
      reviewCount: 2148,
      items: [
        { author: "Martin Novotný", location: "Amsterdam", date: "2026-04-18", rating: 5, body: "Konečně IPTV služba bez přerušení. Fotbal ve 4K je fantastický a zákaznická podpora reaguje rychle." },
        { author: "Barbora Křížová", location: "Utrecht", date: "2026-03-29", rating: 5, body: "Nastaveno za 5 minut a funguje na všech zařízeních doma. Mnohem levnější než moje staré kabelové předplatné." },
        { author: "Daniel Veselý", location: "Rotterdam", date: "2026-05-02", rating: 4, body: "Obrovské množství kanálů a filmů, i mezinárodních. Kvalita obrazu skvělá, občas restart, ale jinak perfektní." },
        { author: "Tereza Marková", location: "Eindhoven", date: "2026-05-21", rating: 5, body: "Zkušební období mě hned přesvědčilo. Funguje perfektně na mé Samsung TV i na Firesticku mého syna." },
      ],
    },
    local: {
      eyebrow: "Celostátní pokrytí",
      title: "IPTV kdekoli v",
      titleAccent: "Nizozemsku",
      intro:
        "Ať bydlíte kdekoli — od Randstadu až po venkov — s IPTV CZ sledujete přes své vlastní internetové připojení. Žádný technik, žádný satelit, žádné čekání.",
      cities: NL_CITIES,
      provinces: NL_PROVINCES,
      outro:
        "Naše servery se nacházejí v blízkosti Nizozemska pro minimální zpoždění a plynulý stream, v každé obci.",
    },
  },

  // ─────────────────────────────────────────────────── IPTV ABONNEMENT ──
  "iptv-abonnement": {
    seo: {
      eyebrow: "O IPTV předplatném",
      title: "Nejlepší IPTV předplatné v",
      titleAccent: "Nizozemsku",
      intro:
        "IPTV předplatné vám poskytuje neomezený přístup k živé TV, sportu, filmům a seriálům přes internet. U IPTV CZ obsahuje každé předplatné všechny kanály — jediný rozdíl je počet zařízení používaných současně.",
      blocks: [
        {
          h3: "Co obsahuje IPTV předplatné?",
          body:
            "Každé IPTV předplatné zahrnuje více než 31 000 živých kanálů, 140 000+ filmů a seriálů na vyžádání, kompletní programový přehled (EPG), catch-up TV a streamy ve 4K Ultra HD. Sportovní a mezinárodní kanály jsou standardně v ceně, bez skrytých poplatků.",
        },
        {
          h3: "Jakou dobu trvání zvolit?",
          body:
            "Můžete si vybrat měsíční, půlroční nebo roční předplatné. Roční předplatné má nejnižší měsíční částku, zatímco měsíční předplatné je ideální pro první vyzkoušení. Bez pevné smlouvy můžete kdykoli přestat.",
        },
        {
          h3: "Cenově dostupná alternativa ke kabelové televizi",
          body:
            "Zatímco tradiční TV balíček rychle stojí 40 až 60 eur měsíčně, prémiové IPTV předplatné u IPTV CZ začíná mnohem níže — s více kanály a bez dlouhé smlouvy. Každý měsíc ušetříte, aniž byste přišli o kvalitu.",
        },
      ],
      links: [
        { label: "Zobrazit ceny a balíčky", href: "/iptv-abonnement#pakketten" },
        { label: "Jak vybrat poskytovatele IPTV?", href: "/iptv-aanbieder" },
        { label: "Koupit IPTV nyní", href: "/iptv-kopen" },
        { label: "Nainstalujte IPTV Smarters Pro", href: "/iptv-smarters-pro" },
      ],
    },
    howto: {
      eyebrow: "Aktivujte své předplatné",
      title: "Aktivujte své",
      titleAccent: "IPTV předplatné",
      intro:
        "Vaše IPTV předplatné je aktivní během několika minut. Postupujte podle těchto čtyř jednoduchých kroků.",
      schemaName: "Aktivace IPTV předplatného",
      schemaDescription:
        "Průvodce krok za krokem, jak objednat a aktivovat IPTV předplatné od IPTV CZ.",
      totalTime: "PT5M",
      steps: [
        { name: "Vyberte počet připojení", text: "Určete, na kolika zařízeních chcete sledovat současně, a vyberte odpovídající předplatné." },
        { name: "Zvolte dobu trvání", text: "Vyberte měsíční, půlroční nebo roční předplatné; delší doba trvání je výhodnější za měsíc." },
        { name: "Zaplaťte a potvrďte", text: "Zaplaťte bezpečně; ihned obdržíte potvrzení se svými údaji." },
        { name: "Přihlaste se a sledujte", text: "Zadejte údaje do své IPTV aplikace a všechny kanály budou okamžitě dostupné." },
      ],
    },
    reviews: {
      eyebrow: "Hodnocení zákazníků",
      title: "Hodnocení našeho",
      titleAccent: "IPTV předplatného",
      productName: "IPTV CZ — IPTV předplatné Nizozemsko",
      productDescription:
        "IPTV předplatné se všemi kanály, kvalitou 4K a flexibilní dobou trvání, hodnoceno předplatiteli.",
      ratingValue: 4.8,
      reviewCount: 1467,
      items: [
        { author: "Petr Horák", location: "Den Haag", date: "2026-04-09", rating: 5, body: "Nejlepší IPTV předplatné, jaké jsem měl. Všechny sportovní kanály v ceně a žádné starosti se samostatnými balíčky." },
        { author: "Simona Bartošová", location: "Tilburg", date: "2026-03-15", rating: 5, body: "Dobrá cena za roční předplatné a funguje na čtyřech zařízeních současně. Ideální pro naši rodinu." },
        { author: "Ondřej Kučera", location: "Groningen", date: "2026-05-11", rating: 4, body: "Velký výběr a stabilní obraz. Aktivace byla rychlá, jen EPG se poprvé načítalo trochu pomaleji." },
        { author: "Klára Procházková", location: "Almere", date: "2026-05-28", rating: 5, body: "Vzala jsem si měsíční předplatné na vyzkoušení a zůstala jsem. Mnohem levnější než můj předchozí poskytovatel." },
      ],
    },
    local: {
      eyebrow: "Všude v Nizozemsku",
      title: "Vaše IPTV předplatné funguje kdekoli v",
      titleAccent: "Nizozemsku",
      intro:
        "IPTV předplatné od IPTV CZ není vázáno na region. Dokud máte internet, sledujete — doma, na kempu nebo v rekreačním domě.",
      cities: NL_CITIES,
      provinces: NL_PROVINCES,
      outro:
        "Stěhujete se? Vaše předplatné jde s vámi, bez nové instalace nebo dalších poplatků.",
    },
  },

  // ──────────────────────────────────────────────────── IPTV AANBIEDER ──
  "iptv-aanbieder": {
    seo: {
      eyebrow: "Vyberte si poskytovatele",
      title: "Jak poznat",
      titleAccent: "spolehlivého poskytovatele IPTV",
      intro:
        "Existuje mnoho poskytovatelů IPTV, ale zdaleka ne všichni jsou spolehliví. Dobrý poskytovatel nabízí stabilní servery, zkušební období, transparentní ceny a skutečnou zákaznickou podporu. Takto porovnáte poskytovatele jako expert.",
      blocks: [
        {
          h3: "Na co si dát pozor u poskytovatele IPTV?",
          body:
            "Hodnoťte poskytovatele IPTV podle stability serverů (dostupnosti), kvality obrazu, počtu kanálů a VOD titulů, dostupnosti zkušebního období a kvality podpory. Spolehlivý poskytovatel komunikuje jasně a neskrývá žádné poplatky.",
        },
        {
          h3: "Proč jsou dostupnost a umístění serverů důležité",
          body:
            "Přerušení obvykle způsobují přetížené nebo příliš vzdálené servery. IPTV CZ používá výkonné servery s vyvažováním zátěže v blízkosti Nizozemska, takže plynulý 4K stream zůstává zachován i během velkých sportovních večerů.",
        },
        {
          h3: "Varovné signály, kterým se vyhnout",
          body:
            "Buďte opatrní u poskytovatelů bez zkušebního období, bez dostupné zákaznické podpory nebo s neobvykle nízkými 'doživotními' nabídkami. Toto jsou typické signály nespolehlivých služeb, které mohou náhle zmizet.",
        },
      ],
      links: [
        { label: "Podívejte se na naše IPTV předplatné", href: "/iptv-abonnement" },
        { label: "Kupte u spolehlivého poskytovatele", href: "/iptv-kopen" },
        { label: "IPTV v Nizozemsku", href: "/iptv-nederland" },
        { label: "Vysvětlení a návody", href: "/iptv-gids" },
      ],
    },
    howto: {
      eyebrow: "Porovnejte poskytovatele",
      title: "Vyberte správného",
      titleAccent: "poskytovatele IPTV",
      intro:
        "Výběr poskytovatele nemusí být složitý. Postupujte podle těchto čtyř kroků pro informované rozhodnutí.",
      schemaName: "Výběr spolehlivého poskytovatele IPTV",
      schemaDescription:
        "Průvodce krok za krokem, jak porovnat poskytovatele IPTV a vybrat spolehlivého poskytovatele.",
      steps: [
        { name: "Zkontrolujte zkušební období", text: "Vyberte poskytovatele, který vám umožní nejprve vyzkoušet, abyste sami mohli posoudit stabilitu a kvalitu obrazu." },
        { name: "Porovnejte kanály a ceny", text: "Porovnejte počet kanálů, VOD titulů a měsíční cenu více poskytovatelů vedle sebe." },
        { name: "Otestujte zákaznickou podporu", text: "Položte dotaz ještě před objednávkou a posuďte rychlost a užitečnost podpory." },
        { name: "Začněte v malém a později upgradujte", text: "Začněte s krátkou dobou trvání a prodlužte jen tehdy, pokud se poskytovatel osvědčí." },
      ],
    },
    reviews: {
      eyebrow: "Proč si zákazníci vybírají",
      title: "Hodnocení našeho",
      titleAccent: "poskytovatele IPTV",
      productName: "IPTV CZ — Spolehlivý poskytovatel IPTV Nizozemsko",
      productDescription:
        "Spolehlivý poskytovatel IPTV se stabilními servery, zkušebním obdobím a česky mluvící podporou, hodnoceno zákazníky.",
      ratingValue: 4.9,
      reviewCount: 983,
      items: [
        { author: "Robert Beneš", location: "Arnhem", date: "2026-04-22", rating: 5, body: "Po třech špatných poskytovatelích konečně opravdu stabilní provider. Podpora je vstřícná." },
        { author: "Adéla Fialová", location: "Enschede", date: "2026-03-30", rating: 5, body: "Vyžádala jsem si zkušební období a hned mě to přesvědčilo. Žádné přerušení, ani během fotbalu." },
        { author: "Vojtěch Doležal", location: "Apeldoorn", date: "2026-05-14", rating: 4, body: "Férové ceny a jasná komunikace. Chybí mi ještě jeden regionální kanál, ale jinak jsem velmi spokojen." },
        { author: "Nikola Šimková", location: "Haarlem", date: "2026-05-26", rating: 5, body: "Spolehlivé a rychlé. Na dotazy odpovídají česky a do hodiny." },
      ],
    },
    local: {
      eyebrow: "Poskytovatel pro celé Nizozemsko",
      title: "Váš poskytovatel IPTV kdekoli v",
      titleAccent: "Nizozemsku",
      intro:
        "Jako celostátní poskytovatel IPTV obsluhujeme zákazníky v každé provincii a každém městě. Stejné stabilní servery a stejná podpora, ať bydlíte kdekoli.",
      cities: NL_CITIES,
      provinces: NL_PROVINCES,
      outro:
        "Česky mluvící zákaznická podpora pro každého diváka od Maastrichtu po Groningen.",
    },
  },

  // ──────────────────────────────────────────────────────── IPTV KOPEN ──
  "iptv-kopen": {
    seo: {
      eyebrow: "Kupte si IPTV bezpečně",
      title: "Na co si dát pozor při",
      titleAccent: "koupi IPTV",
      intro:
        "Koupě IPTV je jednoduchá, ale bezpečný nákup vyžaduje pozornost. Zkontrolujte platební možnosti, zkušební období a jasné podmínky. U IPTV CZ objednáváte bezpečně přes iDEAL a sledujete během několika minut.",
      blocks: [
        {
          h3: "Zaplaťte za IPTV bezpečně",
          body:
            "Kupujte IPTV pouze u poskytovatele s důvěryhodnými platebními metodami jako iDEAL nebo kreditní karta a zabezpečenou platební stránkou (https). Buďte opatrní u poskytovatelů, kteří přijímají jen kryptoměnu nebo dárkové karty.",
        },
        {
          h3: "Okamžité doručení, žádné čekání",
          body:
            "Velkou výhodou koupě IPTV je okamžité doručení. Po platbě automaticky obdržíte své údaje e-mailem — žádný technik, žádný balíček, žádné čekání. Začínáte ještě tentýž večer.",
        },
        {
          h3: "Nejprve vyzkoušet, pak koupit",
          body:
            "Stále váháte? Vyberte poskytovatele se zkušebním obdobím nebo krátkou dobou trvání. Tak posoudíte kvalitu obrazu a stabilitu ještě před ročním předplatným. Jistá koupě, jak má být.",
        },
      ],
      links: [
        { label: "Zobrazit předplatná a ceny", href: "/iptv-abonnement" },
        { label: "Vyberte spolehlivého poskytovatele", href: "/iptv-aanbieder" },
        { label: "Nastavte IPTV Smarters Pro", href: "/iptv-smarters-pro" },
        { label: "Časté dotazy a návody", href: "/iptv-gids" },
      ],
    },
    howto: {
      eyebrow: "Kupte ve 4 krocích",
      title: "Kupte si IPTV bezpečně",
      titleAccent: "IPTV",
      intro:
        "Koupě IPTV u IPTV CZ je bezpečná a rychlá. Postupujte podle těchto čtyř kroků a sledujete ještě dnes.",
      schemaName: "Bezpečná koupě IPTV v Nizozemsku",
      schemaDescription:
        "Průvodce krok za krokem, jak bezpečně koupit IPTV předplatné a okamžitě ho aktivovat.",
      totalTime: "PT5M",
      steps: [
        { name: "Vyberte si balíček", text: "Vyberte si IPTV předplatné s požadovaným počtem připojení a dobou trvání." },
        { name: "Zaplaťte přes iDEAL", text: "Zaplaťte bezpečně přes zabezpečenou platební stránku pomocí iDEAL, kreditní karty nebo PayPal." },
        { name: "Obdržíte své údaje", text: "Ihned po platbě najdete své údaje a aktivační odkaz ve své e-mailové schránce." },
        { name: "Aktivujte a sledujte", text: "Zadejte údaje do své IPTV aplikace a máte okamžitý přístup ke všem kanálům." },
      ],
    },
    reviews: {
      eyebrow: "Slovo mají kupující",
      title: "Hodnocení",
      titleAccent: "koupě IPTV",
      productName: "IPTV CZ — Koupit IPTV Nizozemsko",
      productDescription:
        "Bezpečná koupě IPTV s okamžitým doručením a iDEAL, hodnoceno kupujícími.",
      ratingValue: 4.8,
      reviewCount: 1192,
      items: [
        { author: "Denis Kovář", location: "Breda", date: "2026-04-12", rating: 5, body: "Zaplatil jsem přes iDEAL a údaje jsem dostal za tři minuty. Přesně jak bylo slíbeno." },
        { author: "Eliška Poláková", location: "Amersfoort", date: "2026-03-25", rating: 5, body: "Bezpečný a rychlý nákup, žádná pochybná platba. Funguje ihned na Smart TV." },
        { author: "Kevin Sedláček", location: "Zwolle", date: "2026-05-09", rating: 4, body: "Příjemné nejprve vyzkoušet, než si vezmete roční předplatné. Okamžité doručení." },
        { author: "Sofie Malá", location: "Leiden", date: "2026-05-30", rating: 5, body: "Poprvé jsem kupovala IPTV a proběhlo to výborně. Jasné instrukce v e-mailu." },
      ],
    },
    local: {
      eyebrow: "Doručení kdekoli v Nizozemsku",
      title: "Koupit IPTV kdekoli v",
      titleAccent: "Nizozemsku",
      intro:
        "Protože se IPTV doručuje digitálně, koupíte a aktivujete ho kdekoli v Nizozemsku okamžitě — žádné odesílání, žádné čekání.",
      cities: NL_CITIES,
      provinces: NL_PROVINCES,
      outro:
        "Od první platby k prvnímu streamu: vyřízeno během několika minut, v každé obci.",
    },
  },

  // ─────────────────────────────────────────────────── IPTV NEDERLAND ──
  "iptv-nederland": {
    seo: {
      eyebrow: "IPTV v Nizozemsku",
      title: "IPTV speciálně pro",
      titleAccent: "Nizozemsko",
      intro:
        "IPTV CZ je navržena pro nizozemský trh: široký výběr nizozemských kanálů (veřejnoprávních, komerčních, sportovních) a mezinárodních kanálů, fotbal a velké soutěže, plus tisíce mezinárodních kanálů. Servery v blízkosti Nizozemska zajišťují plynulý stream.",
      blocks: [
        {
          h3: "Všechny kanály v jednom rozhraní",
          body:
            "Najdete širokou nabídku velkých nizozemských kanálů — veřejnoprávních, komerčních, filmových a kulturních — vedle regionálních a tematických kanálů. Vše přehledně uspořádané s kompletním EPG.",
        },
        {
          h3: "Sport a živé akce",
          body:
            "Nenechte si ujít žádný zápas: fotbal, národní poháry, motorsport, velké evropské soutěže a mezinárodní turnaje sledujete živě ve 4K díky širokému výběru sportovních kanálů zahrnutých ve vašem předplatném. Nabídka se může podle regionu lišit.",
        },
        {
          h3: "Servery a podpora pro Nizozemsko",
          body:
            "Naše infrastruktura je optimalizována pro nizozemský internet, s nízkou latencí a vysokou dostupností. Zákaznická podpora je v češtině, pro vždy rychlou a jasnou pomoc.",
        },
      ],
      links: [
        { label: "IPTV předplatné pro Nizozemsko", href: "/iptv-abonnement" },
        { label: "Náš poskytovatel IPTV", href: "/iptv-aanbieder" },
        { label: "Koupit IPTV", href: "/iptv-kopen" },
        { label: "Průvodce IPTV", href: "/iptv-gids" },
      ],
    },
    howto: {
      eyebrow: "Začněte v Nizozemsku",
      title: "Sledujte IPTV v",
      titleAccent: "Nizozemsku",
      intro:
        "Během několika minut sledujete všechny kanály. Postupujte podle těchto čtyř kroků.",
      schemaName: "Sledování IPTV v Nizozemsku",
      schemaDescription:
        "Průvodce krok za krokem, jak spustit IPTV v Nizozemsku, s nizozemskými a mezinárodními kanály.",
      totalTime: "PT5M",
      steps: [
        { name: "Zkontrolujte své připojení", text: "Zajistěte připojení alespoň 15 Mbit/s pro plynulé 4K streamy." },
        { name: "Objednejte si předplatné", text: "Vyberte si balíček se všemi nizozemskými a mezinárodními kanály a zaplaťte." },
        { name: "Nainstalujte IPTV aplikaci", text: "Stáhněte si například IPTV Smarters Pro na svou TV, telefon nebo mediální přehrávač." },
        { name: "Zadejte své údaje", text: "Přihlaste se pomocí obdržených údajů a všechny kanály budou dostupné." },
      ],
    },
    reviews: {
      eyebrow: "Diváci v Nizozemsku",
      title: "Hodnocení IPTV v",
      titleAccent: "Nizozemsku",
      productName: "IPTV CZ — IPTV Nizozemsko",
      productDescription:
        "IPTV se všemi nizozemskými a mezinárodními kanály, sportem a VOD, hodnoceno diváky z celé země.",
      ratingValue: 4.9,
      reviewCount: 1675,
      items: [
        { author: "Jindřich Novák", location: "Nijmegen", date: "2026-04-16", rating: 5, body: "Všechny nizozemské a mezinárodní kanály přítomny a ve vysoké kvalitě. Jako byste seděli u své běžné televize." },
        { author: "Lucie Nováková", location: "Dordrecht", date: "2026-03-19", rating: 5, body: "Fotbal ve 4K bez zasekávání, dokonce i v neděli večer. Přesně to, co jsem hledala." },
        { author: "Tomáš Kadlec", location: "Zoetermeer", date: "2026-05-07", rating: 4, body: "Hodně nizozemských a mezinárodních kanálů. Velmi kompletní, mírná učební křivka u aplikace." },
        { author: "Anna Musilová", location: "Maastricht", date: "2026-05-24", rating: 5, body: "Česky mluvící zákaznická podpora mi ihned pomohla. Funguje perfektně v Limburgu." },
      ],
    },
    local: {
      eyebrow: "Od Randstadu až po hranice",
      title: "IPTV dostupná kdekoli v",
      titleAccent: "Nizozemsku",
      intro:
        "Ať bydlíte v Randstadu nebo v pohraniční vesnici — IPTV CZ dodává stejnou kvalitu a stejné kanály v každé provincii a obci.",
      cities: NL_CITIES,
      provinces: NL_PROVINCES,
      outro:
        "Stabilní streamy s nízkou latencí, optimalizované pro nizozemskou síť.",
    },
  },

  // ───────────────────────────────────────────────── IPTV SMARTERS PRO ──
  "iptv-smarters-pro": {
    seo: {
      eyebrow: "O aplikaci",
      title: "Vše o",
      titleAccent: "IPTV Smarters Pro",
      intro:
        "IPTV Smarters Pro je jednou z nejoblíbenějších IPTV aplikací v Nizozemsku. Aplikace funguje na Androidu, iOS, Windows, Fire TV a Smart TV a spojuje živou TV, filmy a seriály v přehledném rozhraní s EPG.",
      blocks: [
        {
          h3: "Co je IPTV Smarters Pro?",
          body:
            "IPTV Smarters Pro je bezplatný IPTV přehrávač, který přehrává vaše předplatné IPTV CZ. Aplikace podporuje Xtream Codes a M3U playlisty, zobrazuje kompletní programový přehled a pamatuje si, kde jste přestali sledovat své filmy a seriály.",
        },
        {
          h3: "Na jakých zařízeních aplikace funguje?",
          body:
            "IPTV Smarters Pro nainstalujete na telefony a tablety s Androidem, iPhone a iPad, Amazon Fire TV Stick, Android TV box, PC s Windows a většinu Smart TV. S jedním účtem sledujete na více zařízeních, v závislosti na počtu vašich připojení.",
        },
        {
          h3: "Často používaná nastavení a tipy",
          body:
            "Pro nejlepší zážitek zapněte hardwarové dekódování a vyberte správný zdroj EPG. Pokud se obraz zasekne, restartujte aplikaci a zkontrolujte rychlost internetu. Naše česky mluvící podpora vám pomůže s jakýmkoli nastavením.",
        },
      ],
      links: [
        { label: "Vyberte si IPTV předplatné", href: "/iptv-abonnement" },
        { label: "Koupit IPTV a začít", href: "/iptv-kopen" },
        { label: "IPTV v Nizozemsku", href: "/iptv-nederland" },
        { label: "Další instalační návody", href: "/iptv-gids" },
      ],
    },
    howto: {
      eyebrow: "Instalační návod",
      title: "Nainstalujte",
      titleAccent: "IPTV Smarters Pro",
      intro:
        "Nastavení IPTV Smarters Pro zabere jen pár minut. Postupujte podle těchto čtyř kroků.",
      schemaName: "Instalace a nastavení IPTV Smarters Pro",
      schemaDescription:
        "Průvodce krok za krokem, jak nainstalovat IPTV Smarters Pro a přihlásit se pomocí IPTV předplatného.",
      totalTime: "PT4M",
      steps: [
        { name: "Stáhněte si aplikaci", text: "Nainstalujte IPTV Smarters Pro přes obchod s aplikacemi vašeho zařízení (Play Store, App Store nebo Fire TV)." },
        { name: "Vyberte připojení Xtream Codes", text: "Otevřete aplikaci a zvolte 'Login with Xtream Codes API' pro nejjednodušší nastavení." },
        { name: "Zadejte své údaje", text: "Zadejte uživatelské jméno, heslo a URL serveru, které jste obdrželi e-mailem." },
        { name: "Načtěte a sledujte", text: "Aplikace načte kanály a EPG; poté ihned sledujete živou TV, filmy a seriály." },
      ],
    },
    reviews: {
      eyebrow: "Zkušenosti uživatelů",
      title: "Hodnocení",
      titleAccent: "IPTV Smarters Pro",
      productName: "IPTV CZ s IPTV Smarters Pro",
      productDescription:
        "IPTV předplatné kompatibilní s IPTV Smarters Pro na všech zařízeních, hodnoceno uživateli.",
      ratingValue: 4.7,
      reviewCount: 856,
      items: [
        { author: "Václav Bureš", location: "Rotterdam", date: "2026-04-20", rating: 5, body: "Nastavení přes Xtream Codes bylo hotové raz dva. Funguje perfektně na mém Fire TV Stick." },
        { author: "Michaela Linhartová", location: "Utrecht", date: "2026-03-28", rating: 4, body: "Příjemná aplikace a jasný návod od IPTV CZ. EPG se občas trochu načítá, pak je vše perfektní." },
        { author: "David Bláha", location: "Eindhoven", date: "2026-05-13", rating: 5, body: "Nastaveno na telefonu, tabletu i TV bez problémů. Dobře si pamatuje, kde jsem přestal." },
        { author: "Ivana Veselá", location: "Amsterdam", date: "2026-05-27", rating: 5, body: "Nikdy předtím jsem IPTV nepoužívala, ale podle kroků se to povedlo za pět minut. Velmi spokojena." },
      ],
    },
    local: {
      eyebrow: "Funguje všude",
      title: "IPTV Smarters Pro kdekoli v",
      titleAccent: "Nizozemsku",
      intro:
        "IPTV Smarters Pro funguje na jakémkoli zařízení s internetem; sledujete tedy kdekoli v Nizozemsku — doma, na cestách nebo na dovolené v zemi.",
      cities: NL_CITIES,
      provinces: NL_PROVINCES,
      outro:
        "Jeden účet, všechna vaše zařízení, v každé provincii Nizozemska.",
    },
  },
};
