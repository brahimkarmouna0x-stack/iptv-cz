import type { SixteenSectionContent } from "./types";

const LINK = {
  home: { label: "IPTV CZ", href: "/", description: "Nejlepší IPTV služba v Nizozemsku s 31 000+ kanály a 4K." },
  kopen: { label: "Koupit IPTV", href: "/iptv-kopen", description: "Koupit IPTV předplatné ihned s bezpečnou platbou." },
  aanbieder: { label: "IPTV Poskytovatel", href: "/iptv-aanbieder", description: "Porovnejte poskytovatele IPTV a najděte tu nejlepší volbu." },
  nederland: { label: "IPTV Nizozemsko", href: "/iptv-nederland", description: "Vše o IPTV v Nizozemsku: kanály, sport a instalace." },
  smarters: { label: "IPTV Smarters Pro", href: "/iptv-smarters-pro", description: "Instalační návod IPTV Smarters Pro pro všechna vaše zařízení." },
};

const abonnement: SixteenSectionContent = {
  slug: "iptv-abonnement",
  path: "/iptv-abonnement",
  meta: {
    title: "IPTV předplatné ☑ Nejlepší volba v Nizozemsku",
    description: "Nejlepší IPTV předplatné v Nizozemsku: 31 000+ kanálů, veškerý sport a filmy, kvalita 4K a podpora 24/7. Flexibilní doba trvání bez roční smlouvy. Zkušební období zdarma.",
    h1: "IPTV předplatné – porovnejte a vyberte to nejlepší",
  },

  // ── Section 1: Hero ─────────────────────────────────────────────────────
  hero: {
    pill: "IPTV předplatné · Porovnání se vyplatí",
    title: "IPTV předplatné: nejlepší IPTV předplatné pro vaši situaci",
    subtitle: "Hledáte IPTV předplatné? Udělejte správné rozhodnutí díky našemu přehlednému porovnání služeb, cen a možností. Všechny balíčky otestovány na kvalitu.",
    bg: "/images/hero-bg.webp",
    ctaPrimary: "Porovnat předplatná",
    ctaPrimaryHref: "#pakketten",
    ctaSecondary: "Spustit zkušební období zdarma",
    ctaSecondaryHref: "#pakketten",
  },

  // ── Section 2: Trust bar ────────────────────────────────────────────────
  trustBar: {
    items: [
      { label: "typy předplatného", value: "3" },
      { label: "servery v blízkosti Nizozemska", value: "99,9 %" },
      { label: "hodnocení Google", value: "4,9/5" },
      { label: "spokojených předplatitelů", value: "10 000+" },
    ],
  },

  // ── Section 3: Problem ──────────────────────────────────────────────────
  problem: {
    eyebrow: "Známé frustrace",
    title: "IPTV předplatné: proč vaše současné TV předplatné už nestačí",
    subtitle: "Způsob, jakým sledujeme televizi, se změnil. Tradiční poskytovatelé ale stále nabízí stejný omezený model.",
    pains: [
      { title: "IPTV předplatné: pevné náklady, které stále rostou", desc: "Váš TV poskytovatel každý rok zvyšuje ceny, zatímco nabídka zůstává stejná. Nyní platíte 70 eur nebo více za kanály, které sotva sledujete." },
      { title: "IPTV předplatné: žádná flexibilita v době trvání", desc: "Předplatné u tradičního poskytovatele vás nutí k dlouhodobým smlouvám. Při stěhování nebo změně potřeb platíte vysokou pokutu." },
      { title: "IPTV předplatné: omezeno jen na jedno zařízení", desc: "Chcete sledovat na více televizích nebo na cestách na telefonu? U většiny poskytovatelů platíte za každé další připojení zvlášť. Drahé a komplikované." },
      { title: "IPTV předplatné: chybí sport a filmy", desc: "Vaše předplatné nepokrývá důležité sportovní kanály ani nové filmy. Za každé rozšíření platíte drahý tematický balíček." },
    ],
  },

  // ── Section 4: Solution ─────────────────────────────────────────────────
  solution: {
    eyebrow: "",
    title: "IPTV předplatné: moderní IPTV předplatné tyto problémy řeší",
    subtitle: "Dobrý poskytovatel IPTV nabízí vše v jednom balíčku, bez výjimky.",
    points: [
      { title: "IPTV předplatné: vše v ceně, žádné tematické balíčky", desc: "Sport, filmy, 4K, české, nizozemské a mezinárodní kanály — vše zahrnuto ve standardní ceně. Žádné drahé příplatky jako u kabelových poskytovatelů." },
      { title: "IPTV předplatné: zrušitelné kdykoli bez sankce", desc: "Žádná roční smlouva. Vy si vyberete, zda platíte měsíčně, čtvrtletně nebo ročně. Zrušení je snadné a zdarma." },
      { title: "IPTV předplatné: současné sledování na více zařízeních", desc: "IPTV předplatné se 2, 3 nebo 4 připojeními. Celá rodina sleduje, kde a kdy chce — bez příplatku za další připojení." },
      { title: "IPTV předplatné: tisíce kanálů bez skrytých poplatků", desc: "Žádný příplatek za sportovní kanály, mezinárodní kanály ani 4K. Vaše měsíční částka je pevná a pokrývá celou nabídku." },
    ],
  },

  // ── Section 5: Features ─────────────────────────────────────────────────
  features: {
    eyebrow: "Součástí každého předplatného",
    title: "Tyto funkce jsou standardně součástí každého IPTV předplatného",
    subtitle: "Bez ohledu na zvolený balíček jsou tyto výhody vždy v ceně.",
    features: [
      { title: "IPTV předplatné: 31 000+ živých TV kanálů", desc: "Od české a nizozemské nabídky až po mezinárodní kanály z více než 190 zemí. Vždy je na co se dívat, v každém jazyce a pro každé publikum." },
      { title: "IPTV předplatné: 140 000+ filmů a seriálů (VOD)", desc: "Rozsáhlá video-on-demand knihovna, denně doplňovaná. Nejnovější tituly, klasika i kompletní seriály — bez příplatku." },
      { title: "IPTV předplatné: 4K a Ultra HD streamy", desc: "Nejvyšší kvalita obrazu pro sport, filmy a dokumenty. Podpora HDR pro realistické barvy a kontrasty." },
      { title: "IPTV předplatné: elektronický programový průvodce (EPG)", desc: "Přehledný průvodce s programovými údaji všech kanálů. Vyhledávejte, filtrujte a objevujte, co se vysílá teď, později a zítra." },
      { title: "IPTV předplatné: technologie proti zaseknutí a nulová přerušení", desc: "Speciální software minimalizuje přerušení a stabilizuje stream. I ve špičce a při živém sportu sledujete bez přerušení." },
      { title: "IPTV předplatné: zákaznická podpora 24/7", desc: "Náš tým je vždy dostupný přes WhatsApp, e-mail nebo telefon. Odpověď do 5 minut, 7 dní v týdnu." },
    ],
  },

  // ── Section 6: Why Us ───────────────────────────────────────────────────
  whyUs: {
    eyebrow: "Náš slib",
    title: "Tři důvody, proč si sjednat IPTV předplatné u IPTV CZ",
    subtitle: "Proč si stále více domácností vybírá náš model předplatného?",
    reasons: [
      { title: "IPTV předplatné: nejnižší cena za kanál", desc: "Spočítejte si to sami: za 10 až 15 eur měsíčně získáte více než 31 000 kanálů. To je 0,0003 eura za kanál. U konkurence platíte až 1 euro za kanál měsíčně." },
      { title: "IPTV předplatné: žádný rozdíl mezi balíčky", desc: "Někteří poskytovatelé vyhrazují sport nebo 4K jen pro dražší balíčky. U nás máte vše v každém předplatném. Jediný rozdíl je doba trvání a počet zařízení." },
      { title: "IPTV předplatné: vždy aktuální", desc: "Vaše IPTV předplatné je denně aktualizováno o nové kanály, VOD přírůstky a vylepšení. Už žádné čekání ani ruční instalace." },
    ],
  },

  // ── Section 7: How It Works ─────────────────────────────────────────────
  how: {
    eyebrow: "Proces registrace",
    title: "IPTV předplatné: spusťte své IPTV předplatné ve 3 krocích",
    subtitle: "Od registrace ke streamování za méně než 10 minut. Žádná komplikovaná instalace.",
    steps: [
      { step: "01", title: "IPTV předplatné: vyberte si dobu trvání", desc: "Podívejte se na předplatná po měsíci, 3 měsících, 6 měsících nebo 12 měsících. Čím delší doba trvání, tím nižší měsíční cena. Vždy můžete prodloužit nebo zrušit." },
      { step: "02", title: "IPTV předplatné: vyberte počet zařízení", desc: "Zvolte mezi 1, 2, 3 nebo 4 současnými streamy. Pro průměrnou domácnost jsou ideální 2 připojení: jedno pro obývák a jedno pro ložnici." },
      { step: "03", title: "IPTV předplatné: zaplaťte a streamujte ihned", desc: "Po platbě přes iDEAL, kreditní kartu nebo PayPal obdržíte přihlašovací údaje. Zadejte M3U odkaz nebo Xtream Codes do své oblíbené IPTV aplikace a začněte sledovat." },
    ],
  },

  // ── Section 8: Device Compatibility ──────────────────────────────────────
  devices: {
    eyebrow: "Téměř všechna zařízení",
    title: "IPTV předplatné: vaše IPTV předplatné funguje na všech těchto zařízeních",
    subtitle: "IPTV předplatné: doma nebo na cestách, na zařízení dle vašeho výběru.",
    deviceGroups: [
      { name: "Smart TV", items: ["Samsung Tizen TV", "LG ThinQ webOS", "Sony Android TV", "Philips Smart TV", "Panasonic My Home Screen", "TCL Roku TV"] },
      { name: "Streamovací zařízení", items: ["Fire TV Stick Max", "Apple TV HD/4K", "Nvidia Shield Pro", "Chromecast Gen 4", "Formuler Z11", "MAG 524w2"] },
      { name: "Mobil a tablet", items: ["iPhone 15/16 Pro", "iPad Air", "Samsung Galaxy S25", "Xiaomi 14T", "Huawei MatePad", "OnePlus 13"] },
      { name: "Software a aplikace", items: ["IPTV Smarters Pro", "TiviMate Premium", "VLC Media Player", "Perfect Player", "Kodi Matrix", "IPTV Extreme"] },
    ],
    ctaText: "Kompletní seznam kompatibility",
  },

  // ── Section 9: Channels ─────────────────────────────────────────────────
  channels: {
    eyebrow: "Nabídka kanálů",
    title: "IPTV předplatné: jaké kanály získáte s vaším IPTV předplatným?",
    subtitle: "Přehled rozsáhlé nabídky, která je součástí každého balíčku.",
    channelGroups: [
      { name: "České kanály", items: ["Obecné kanály HD", "Cinema a kultura HD", "Sportovní kanály", "Fotbalové kanály", "Krajanské kanály", "Premium cinema"] },
      { name: "Sportovní kanály", items: ["Živý sport", "Fotbal", "Mezinárodní sport", "Motorsport", "Bojové sporty", "Sport na vyžádání"] },
      { name: "Filmy a seriály", items: ["Filmové kanály", "Prémiové seriály", "Zábavní kanály", "Filmy na vyžádání", "Nové filmy", "Artový film"] },
      { name: "Mezinárodní kanály", items: ["Britské zprávy", "Mezinárodní zprávy", "Arabské zprávy", "Německé kanály", "Francouzské zprávy", "Nizozemské veřejnoprávní kanály"] },
    ],
  },

  // ── Section 10: Pricing ─────────────────────────────────────────────────
  pricing: {
    pillText: "Naše ceny",
    title: "IPTV předplatné: vyberte si své IPTV předplatné",
    subtitle: "Všechny balíčky jsou plně v ceně. Žádný příplatek za sport, 4K nebo české a nizozemské kanály.",
  },

  // ── Section 11: Comparison ────────────────────────────────────────────────
  comparison: {
    eyebrow: "Náklady a porovnání",
    title: "IPTV předplatné: IPTV CZ versus jiná IPTV předplatná",
    subtitle: "Objektivní porovnání mezi naší službou a jinými poskytovateli.",
    rows: [
      { feature: "Měsíční cena (nejkratší doba trvání)", us: "od 12,99 EUR", them: "14,99 EUR - 29,99 EUR" },
      { feature: "Měsíční cena (nejdelší doba trvání)", us: "od 7,99 EUR", them: "9,99 EUR - 19,99 EUR" },
      { feature: "Zkušební období zdarma", us: "Ano, 1 hodina", them: "Ne / pouze placené" },
      { feature: "Umístění serverů", us: "Vlastní servery NL a BE", them: "Sdílené v EU / mimo EU" },
      { feature: "Frekvence aktualizace kanálů", us: "Denně", them: "Týdně" },
      { feature: "Zákaznická podpora", us: "24/7 WhatsApp, telefon", them: "Omezená nebo pouze anglicky" },
      { feature: "Záruka spokojenosti", us: "Ano, bezpodmínečně", them: "Ne" },
    ],
  },

  // ── Section 12: Testimonials ─────────────────────────────────────────────
  testimonials: {
    eyebrow: "Zkušenosti",
    title: "IPTV předplatné: co říkají naši předplatitelé",
    subtitle: "IPTV předplatné: tisíce lidí už si vybraly před vámi.",
  },

  // ── Section 13: Security & Reliability ────────────────────────────────────
  security: {
    eyebrow: "Bezpečné předplatné",
    title: "IPTV předplatné: vaše IPTV předplatné zcela v bezpečí",
    subtitle: "Uplatňujeme nejpřísnější standardy bezpečnosti a spolehlivosti.",
    items: [
      { title: "IPTV předplatné: 99,9% dostupnost serverů", desc: "Naše servery běží na redundantní síti s automatickým přepnutím při výpadku. Pokud server vypadne, jste do několika milisekund přesměrováni na záložní server." },
      { title: "IPTV předplatné: bezpečné platby", desc: "Spolupracujeme s Mollie a Stripe, dvěma z nejbezpečnějších platebních zpracovatelů v Evropě. Vaše finanční údaje nikdy neopouští jejich zabezpečené prostředí." },
      { title: "IPTV předplatné: žádné sledování ani profilování", desc: "Vaši historii sledování nezaznamenáváme a údaje nesdílíme s inzerenty. Vaše soukromí je plně respektováno." },
      { title: "IPTV předplatné: v souladu s GDPR", desc: "Dodržujeme Obecné nařízení o ochraně osobních údajů. Máte vždy přístup ke svým údajům a kontrolu nad nimi." },
    ],
  },

  // ── Section 14: FAQ (exactly 8) ─────────────────────────────────────────
  faq: {
    eyebrow: "Časté dotazy",
    title: "Časté dotazy o IPTV předplatném",
    subtitle: "IPTV předplatné: odpovědi na nejčastější otázky.",
    faqs: [
      {
        question: "Jaké je nejlepší IPTV předplatné v Nizozemsku?",
        answer: "Nejlepší předplatné závisí na vašich zvyklostech sledování. Pro jednu televizi stačí předplatné s 1 připojením. Rodinám doporučujeme 2 až 4 připojení, aby každý mohl sledovat na svém zařízení bez přerušení. Všechna předplatná nabízí stejnou nabídku kanálů."
      },
      {
        question: "Mohu si sjednat IPTV předplatné bez roční smlouvy?",
        answer: "Ano, u IPTV CZ máte na výběr flexibilní dobu trvání: zrušitelné po měsíci, 3 měsících, 6 měsících nebo 12 měsících. Čím delší doba trvání, tím nižší měsíční cena. Zrušení je vždy možné bez sankce."
      },
      {
        question: "Kolik stojí IPTV předplatné měsíčně v roce 2026?",
        answer: "IPTV předplatné stojí mezi 7,99 EUR a 12,99 EUR měsíčně v závislosti na zvolené době trvání. To zahrnuje všechny kanály, sportovní kanály i VOD knihovnu. Žádné skryté poplatky za 4K nebo další zařízení."
      },
      {
        question: "Sport v ceně: jaké sportovní kanály IPTV předplatné obsahuje?",
        answer: "Ano, součástí je široký výběr sportovních kanálů: fotbal, motoristické sporty, basketbal, bojové sporty a mnoho dalších disciplín, stejně jako mezinárodní sportovní kanály. Dostupná nabídka se může podle regionu lišit."
      },
      {
        question: "Jak zruším své IPTV předplatné?",
        answer: "Zrušení je snadné. Pošlete zprávu přes WhatsApp nebo e-mail našemu týmu podpory. Vaše předplatné bude okamžitě zrušeno a nic dalšího neplatíte. Žádná výpovědní lhůta ani sankce. Sledovat můžete až do konce zaplaceného období."
      },
      {
        question: "Mohu na stejném zařízení používat více IPTV předplatných?",
        answer: "Ano, většina IPTV aplikací podporuje více playlistů. Jednoduše přepínáte mezi různými M3U odkazy nebo Xtream Codes. Praktické, pokud máte například samostatné předplatné pro rekreační chatu."
      },
      {
        question: "Jaký je rozdíl mezi 1, 2, 3 nebo 4 zařízeními?",
        answer: "Počet připojení určuje, kolik zařízení může streamovat současně. S 1 připojením sledujete na jedné obrazovce. Se 4 připojeními mohou čtyři různá zařízení nezávisle sledovat různé kanály."
      },
      {
        question: "Obdržím doklad o koupi svého IPTV předplatného?",
        answer: "Ano, obdržíte potvrzení o platbě e-mailem s podrobnostmi o vaší koupi, zvolené době trvání a datem zahájení. To slouží zároveň jako doklad o záruce."
      },
    ],
  },

  // ── Section 15: Internal Linking Hub ──────────────────────────────────────
  internalLinks: {
    eyebrow: "Objevte také",
    title: "IPTV předplatné: vše o IPTV a předplatných",
    subtitle: "Prozkoumejte naše další stránky pro kompletní přehled naší služby.",
    links: [LINK.home, LINK.kopen, LINK.aanbieder, LINK.nederland, LINK.smarters],
  },

  // ── Section 16: Final CTA ────────────────────────────────────────────────
  finalCta: {
    title: "IPTV předplatné: vyberte si teď to, které vám vyhovuje",
    description: "Začněte ještě dnes s nejlepším IPTV předplatným v Nizozemsku. Okamžitý přístup ke všem kanálům, sportu a filmům — bez roční smlouvy.",
  },
};

export default abonnement;
