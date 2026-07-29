import type { SixteenSectionContent } from "./types";

const LINK = {
  kopen: { label: "Koupit IPTV", href: "/iptv-kopen", description: "Koupte si IPTV ihned s bezpečnou platbou a aktivací do 5 minut." },
  abonnement: { label: "IPTV Předplatné", href: "/iptv-abonnement", description: "Porovnejte všechna IPTV předplatná s flexibilní dobou trvání a kvalitou 4K." },
  aanbieder: { label: "IPTV Poskytovatel", href: "/iptv-aanbieder", description: "Zjistěte, proč je IPTV CZ nejlepším poskytovatelem IPTV pro Čechy v Nizozemsku." },
  nederland: { label: "IPTV Nizozemsko", href: "/iptv-nederland", description: "Všechny české a nizozemské kanály, fotbal a živý sport ve 4K." },
  smarters: { label: "IPTV Smarters Pro", href: "/iptv-smarters-pro", description: "Nastavte si IPTV Smarters Pro pomocí M3U nebo Xtream Codes — krok za krokem." },
};

const home: SixteenSectionContent = {
  slug: "",
  path: "/",
  meta: {
    title: "IPTV CZ – Nejlepší IPTV předplatné pro Čechy v Nizozemsku",
    description: "Vyberte si nejlepšího poskytovatele IPTV. IPTV CZ nabízí 31 000+ kanálů a VOD ve 4K. Spolehlivá IPTV služba bez přerušení. Začněte ještě dnes!",
    h1: "IPTV CZ Nizozemsko – prémiové IPTV předplatné pro Čechy",
  },

  // ── Section 1: Hero ─────────────────────────────────────────────────────
  hero: {
    pill: "IPTV CZ · Prémiové streamování",
    title: "Prémiová IPTV služba pro Čechy v Nizozemsku a Belgii",
    subtitle: "Hledáte spolehlivé IPTV ke koupi? Tisíce diváků si denně vybírají naši stabilní IPTV službu. Užijte si všechny kanály a kvalitu 4K na jakémkoli zařízení.",
    bg: "/images/hero-bg.webp",
    ctaPrimary: "Spustit zkušební období zdarma",
    ctaPrimaryHref: "#pakketten",
    ctaSecondary: "Zobrazit balíčky",
    ctaSecondaryHref: "#pakketten",
  },

  // ── Section 2: Trust bar ────────────────────────────────────────────────
  trustBar: {
    items: [
      { label: "spokojených diváků", value: "10 000+" },
      { label: "živých kanálů", value: "31 000+" },
      { label: "filmů a seriálů", value: "140 000+" },
      { label: "kvalita streamování", value: "99,9 %" },
      { label: "hodnocení Google", value: "4,9/5" },
    ],
  },

  // ── Section 3: Problem ──────────────────────────────────────────────────
  problem: {
    eyebrow: "Zní vám to povědomě?",
    title: "Máte dost frustrací se svým současným poskytovatelem TV?",
    subtitle: "Nejste jediní, kdo je vázán tradiční televizí. Toto jsou nejčastější důvody nespokojenosti.",
    pains: [
      { title: "Příliš vysoké měsíční náklady", desc: "Platíte 50 až 80 eur měsíčně za standardní TV balíček, ale sledujete jen zlomek kanálů. A ceny každý rok rostou." },
      { title: "Pevné roční smlouvy", desc: "Jste vázáni dlouhými smlouvami s drahými poplatky za předčasné zrušení. Při stěhování nebo změně potřeb vás to stojí hodně." },
      { title: "Omezená nabídka kanálů", desc: "Kanály, které chcete sledovat, chybí. Sport, mezinárodní kanály nebo filmy často nejsou dostupné, nebo jen za příplatek." },
      { title: "Přerušení a zasekávání", desc: "Během napínavého zápasu nebo vašeho oblíbeného seriálu obraz vypadne nebo se zasekne v načítání. Frustrace je obrovská." },
    ],
  },

  // ── Section 4: Solution ─────────────────────────────────────────────────
  solution: {
    eyebrow: "Řešení",
    title: "IPTV pro Čechy v Nizozemsku: více kanálů, levněji",
    subtitle: "Vyřešíme všechny vaše frustrace s televizí naší prémiovou IPTV službou. Žádná smlouva, žádná přerušení, ale zážitek od nejlepšího poskytovatele IPTV.",
    points: [
      { title: "Plaťte méně než polovinu", desc: "Za zlomek ceny kabelové televize získáte tisíce kanálů, filmů a seriálů ve 4K. Už od pár eur měsíčně." },
      { title: "Bez smlouvy, plná svoboda", desc: "Žádná roční smlouva a žádný poplatek za zrušení. Vaše předplatné končí, kdy budete chtít. Jste zcela volní." },
      { title: "Vše v ceně, žádné skryté poplatky", desc: "Sport, filmy, 4K, české, nizozemské a mezinárodní kanály — vše v jednom předplatném bez skrytých nákladů." },
      { title: "Stabilní 4K streamy bez přerušení", desc: "Naše servery v blízkosti Nizozemska zajišťují plynulý obraz i ve špičce. Žádné zasekávání během vašeho oblíbeného pořadu." },
    ],
  },

  // ── Section 5: Features ─────────────────────────────────────────────────
  features: {
    eyebrow: "Co získáte",
    title: "Prémiová IPTV s jedinečnými výhodami",
    subtitle: "Každé předplatné obsahuje tyto vlastnosti — bez příplatku.",
    features: [
      { title: "4K & 8K Ultra HD", desc: "Křišťálově čistý obraz s HDR. Streamujte filmy, sport a seriály v nejvyšším rozlišení, bez zasekávání." },
      { title: "Nulová přerušení zaručena", desc: "Adaptivní streamovací technologie automaticky přizpůsobí kvalitu vašemu připojení. Žádná přerušení během sportu nebo filmů." },
      { title: "Všechny české a nizozemské kanály", desc: "Široký výběr českých kanálů (obecné, veřejnoprávní, filmové, kulturní) a nizozemských kanálů (veřejnoprávní, komerční, sportovní) i regionálních kanálů, v HD a 4K." },
      { title: "Funguje na každém zařízení", desc: "Smart TV, Fire TV Stick, Android TV, Apple TV, iPhone, iPad, Windows, Mac a MAG box. Jedno předplatné, všechny vaše obrazovky." },
      { title: "Kompletní VOD knihovna", desc: "140 000+ filmů a seriálů na vyžádání, s titulky. Vždy je co objevovat, bez příplatku." },
      { title: "Zkušební období zdarma", desc: "Vyzkoušejte celou službu hodinu zdarma — bez kreditní karty a bez rizika. Zjistěte, proč je IPTV CZ tou nejlepší volbou." },
    ],
  },

  // ── Section 6: Why Us ───────────────────────────────────────────────────
  whyUs: {
    eyebrow: "Proč IPTV CZ",
    title: "Proč jsme nejlepším poskytovatelem IPTV",
    subtitle: "Jako přední poskytovatel IPTV pro Čechy v Nizozemsku to děláme jinak. Toto je náš rozdíl.",
    reasons: [
      { title: "Vlastní servery v blízkosti Nizozemska", desc: "Žádná sdílená zahraniční infrastruktura. Naše servery se nacházejí v Nizozemsku a Belgii pro nejnižší latenci, nejrychlejší přepínání kanálů a maximální stabilitu." },
      { title: "Česky mluvící podpora, 24/7", desc: "Žádní chatboti ani lámaná angličtina. Náš tým je dostupný dnem i nocí přes WhatsApp s dobou odezvy kratší než 5 minut. Od lidí, ne od robotů." },
      { title: "Vždy aktuální a kompletní", desc: "Tisíce kanálů z více než 190 zemí, denně aktualizovaných. Nové kanály a VOD obsah přibývají průběžně, bez jakékoli akce z vaší strany." },
    ],
  },

  // ── Section 7: How It Works ─────────────────────────────────────────────
  how: {
    eyebrow: "Jak začít",
    title: "Začněte streamovat ve 3 krocích",
    subtitle: "Od objevení ke sledování za méně než 10 minut. Žádné instalační poplatky ani technické znalosti nejsou potřeba.",
    steps: [
      { step: "01", title: "Požádejte o zkušební období zdarma", desc: "Kontaktujte nás přes WhatsApp a okamžitě získáte hodinu zkušebního přístupu zdarma. Vyzkoušejte všechny kanály, kvalitu obrazu a stabilitu na vlastním zařízení." },
      { step: "02", title: "Vyberte si ideální předplatné", desc: "Zvolte dobu trvání a počet zařízení. Čím delší doba trvání, tím nižší měsíční cena — bez skrytých poplatků." },
      { step: "03", title: "Streamujte neomezeně ve 4K", desc: "Po platbě obdržíte do 5 minut svůj M3U odkaz a Xtream Codes. Zadejte je do své IPTV aplikace a okamžitě streamujte tisíce kanálů." },
    ],
  },

  // ── Section 8: Device Compatibility ──────────────────────────────────────
  devices: {
    eyebrow: "Použitelné všude",
    title: "Funguje na téměř každém zařízení",
    subtitle: "Ať už používáte Smart TV, telefon, tablet nebo počítač — naše IPTV předplatné funguje na všech vašich zařízeních.",
    deviceGroups: [
      { name: "Smart TV", items: ["Samsung Smart TV", "LG webOS", "Sony Android TV", "Philips Android TV", "Panasonic", "Hisense", "TCL"] },
      { name: "Streamovací zařízení", items: ["Amazon Fire TV Stick", "Chromecast with Google TV", "Nvidia Shield", "Apple TV 4K", "Roku", "Formuler Z11"] },
      { name: "Mobil a tablet", items: ["iPhone", "iPad", "Samsung Galaxy", "Google Pixel", "Huawei", "OnePlus", "Xiaomi"] },
      { name: "Počítač", items: ["PC Windows", "MacBook & iMac", "Linux", "VLC Media Player", "IPTV Smarters Pro", "TiviMate"] },
    ],
    ctaText: "Zobrazit celý seznam",
  },

  // ── Section 9: Channels ─────────────────────────────────────────────────
  channels: {
    eyebrow: "Nabídka",
    title: "31 000+ kanálů z více než 190 zemí",
    subtitle: "Od nejlepších českých a nizozemských kanálů po mezinárodní sport — všechny prémiové kanály na jednom místě.",
    channelGroups: [
      { name: "Česká a nizozemská nabídka", items: ["České obecné kanály", "Filmové a kulturní kanály", "Nizozemské veřejnoprávní kanály", "Nizozemské komerční kanály", "Sportovní kanály", "Regionální kanály", "Hudební a zábavní kanály"] },
      { name: "Živý sport", items: ["Fotbal", "Evropské soutěže", "Automobilové závody", "Motocyklové závody", "Bojové sporty", "Basketbal a americké sporty", "Tenis"] },
      { name: "Mezinárodní kanály", items: ["Mezinárodní zpravodajské kanály", "Filmy a dokumenty", "Dětské kanály", "Německé a španělské kanály", "Arabské a turecké kanály", "Africké a asijské kanály"] },
      { name: "Filmy a seriály (VOD)", items: ["Nejnovější kinové filmy", "Exkluzivní originály", "Kompletní seriálové boxy", "Top 250 IMDb", "Dokumenty", "Dětské filmy"] },
    ],
  },

  // ── Section 10: Pricing (uses existing component) ─────────────────────────
  pricing: {
    pillText: "Naše ceny",
    title: "Vyberte si IPTV předplatné, které vám vyhovuje",
    subtitle: "Čím delší doba trvání, tím výhodnější je vaše IPTV předplatné. Všechny balíčky naší IPTV služby zahrnují sport, 4K a české i nizozemské kanály.",
  },

  // ── Section 11: Comparison vs Competitors ────────────────────────────────
  comparison: {
    eyebrow: "Porovnání",
    title: "IPTV CZ vs. tradiční poskytovatelé televize",
    subtitle: "Vyhráváme i v tom, v čem jsme už silní. Proto k nám stále více domácností přechází.",
    rows: [
      { feature: "Měsíční cena", us: "Od €7,99/měsíc", them: "€50 - €80/měsíc" },
      { feature: "Počet kanálů", us: "31 000+", them: "50 - 100" },
      { feature: "Kvalita 4K a 8K", us: "Standardně v ceně", them: "Nedostupné nebo za příplatek" },
      { feature: "VOD knihovna", us: "140 000+ titulů", them: "Omezená nebo chybí" },
      { feature: "Roční smlouva", us: "Není vyžadována", them: "Povinná 1-2 roky" },
      { feature: "Poplatek za zrušení", us: "Žádný", them: "Až €150" },
      { feature: "Mezinárodní kanály", us: "190+ zemí", them: "Pouze lokální" },
      { feature: "Podpora 24/7", us: "Česky", them: "Omezená / anglicky" },
      { feature: "Zkušební období zdarma", us: "Ano, 1 hodina", them: "Ne" },
    ],
  },

  // ── Section 12: Testimonials ─────────────────────────────────────────────
  testimonials: {
    eyebrow: "Co říkají zákazníci",
    title: "4,9/5 na Google — hodnoceno tisíci zákazníky",
    subtitle: "Naši zákazníci nás hodnotí jako nejlépe hodnoceného poskytovatele IPTV pro Čechy v Nizozemsku.",
  },

  // ── Section 13: Security & Reliability ────────────────────────────────────
  security: {
    eyebrow: "Bezpečné a spolehlivé",
    title: "Vaše soukromí a stabilita jsou naší prioritou",
    subtitle: "Bezpečnost a spolehlivost bereme vážně — bez výjimky.",
    items: [
      { title: "SSL šifrované platby", desc: "Všechny transakce probíhají přes zabezpečená připojení s uznávanými platebními partnery jako Mollie a Stripe. Vaše platební údaje nikdy neukládáme." },
      { title: "99,9% dostupnost serverů", desc: "Naše servery jsou monitorovány 24/7 s redundantními systémy. Výpadky jsou automaticky detekovány a přesměrovány během několika sekund." },
      { title: "Ochrana soukromí od návrhu", desc: "Uplatňujeme přísné normy ochrany soukromí a vaše údaje nikdy nesdílíme s třetími stranami. Vaše chování při sledování není sledováno ani prodáváno." },
      { title: "Technologie proti zaseknutí", desc: "Chytré vyvažování zátěže udržuje streamy plynulé i ve špičce. Vyvinuto speciálně pro nizozemský trh." },
    ],
  },

  // ── Section 14: FAQ (exactly 8) ─────────────────────────────────────────
  faq: {
    eyebrow: "FAQ",
    title: "Časté dotazy o IPTV CZ",
    subtitle: "Vše, co potřebujete vědět o naší službě.",
    faqs: [
      {
        question: "Co přesně je IPTV CZ?",
        answer: "IPTV CZ je prémiová IPTV služba, která streamuje živou televizi, sport, filmy a seriály přes vaše internetové připojení. Žádný kabel ani satelit. Streamujete na jakémkoli zařízení tisíce kanálů ve 4K, za pevnou měsíční částku bez roční smlouvy."
      },
      {
        question: "Čím se IPTV CZ liší od ostatních?",
        answer: "Odlišujeme se vlastní serverovou infrastrukturou v blízkosti Nizozemska, česky mluvící podporou 24/7 (bez chatbotů), denně aktualizovanou nabídkou kanálů a zárukou spokojenosti nebo vrácení peněz. Naše hodnocení 4,9/5 na Google potvrzuje naši kvalitu."
      },
      {
        question: "Na jakých zařízeních funguje IPTV CZ?",
        answer: "Na téměř každém moderním zařízení: Smart TV Samsung, LG a Sony, Amazon Fire TV Stick, Android TV boxy, Apple TV, iPhone, iPad, telefony s Androidem, počítače Windows a Mac a MAG/Formuler boxy. Vaše předplatné funguje na více zařízeních zároveň."
      },
      {
        question: "Mohu si to vyzkoušet zdarma před koupí předplatného?",
        answer: "Ano, získáte hodinu zkušebního přístupu zdarma s plným přístupem ke všem kanálům, sportu a VOD knihovně. Vyžádejte si zkušební období přes WhatsApp a posuďte kvalitu sami na vlastním zařízení — bez rizika."
      },
      {
        question: "Jaké české, nizozemské a sportovní kanály mohu sledovat?",
        answer: "Široký výběr oblíbených českých kanálů (obecné, veřejnoprávní, filmové) a nizozemských kanálů (veřejnoprávní, komerční, sportovní) i regionálních kanálů. Dále fotbal, motorsport, basketbal, tenis a další — v HD a 4K. Dostupná nabídka se může podle regionu lišit."
      },
      {
        question: "Je IPTV CZ bezpečná a spolehlivá?",
        answer: "Rozhodně. Uplatňujeme nejvyšší bezpečnostní standardy se SSL šifrovanými platbami a přísnými pravidly ochrany soukromí. Naše servery mají dostupnost 99,9 % a jsou monitorovány 24/7. Vaše údaje nikdy nesdílíme s třetími stranami."
      },
      {
        question: "Jaké platební metody přijímáte?",
        answer: "Můžete bezpečně platit přes iDEAL, kreditní kartou (Visa, Mastercard) a přes PayPal. Všechny platby probíhají v zabezpečeném a šifrovaném prostředí. Po přijetí platby je váš účet aktivován během několika minut."
      },
      {
        question: "Mohu své předplatné zrušit nebo změnit?",
        answer: "Ano, kdykoli můžete upgradovat na více zařízení nebo delší dobu trvání. Zrušení je jednoduché přes náš tým podpory — bez poplatků či sankcí. Vaše služba zůstává aktivní do konce zaplaceného období."
      },
    ],
  },

  // ── Section 15: Internal Linking Hub ──────────────────────────────────────
  internalLinks: {
    eyebrow: "Objevte více",
    title: "Vše o IPTV v Nizozemsku",
    subtitle: "Ponořte se do jednotlivých aspektů naší služby.",
    links: [LINK.kopen, LINK.abonnement, LINK.aanbieder, LINK.nederland, LINK.smarters],
  },

  // ── Section 16: Final CTA ────────────────────────────────────────────────
  finalCta: {
    title: "Začněte ještě dnes s IPTV CZ",
    description: "Připojte se k tisícům spokojených diváků v Nizozemsku. Získejte okamžitý přístup ke všem kanálům, sportu a filmům — nebo začněte zkušebním obdobím zdarma.",
  },
};

export default home;
