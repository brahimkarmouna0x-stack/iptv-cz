import type { SixteenSectionContent } from "./types";

const LINK = {
  home: { label: "Domů IPTV CZ", href: "/", description: "Nejlepší IPTV předplatné v Nizozemsku s 31 000+ kanály a 4K." },
  kopen: { label: "Koupit IPTV", href: "/iptv-kopen", description: "Koupte si IPTV s okamžitou aktivací a zkušebním obdobím zdarma." },
  abonnement: { label: "IPTV předplatné", href: "/iptv-abonnement", description: "Porovnejte IPTV předplatná s flexibilní dobou trvání." },
  aanbieder: { label: "IPTV poskytovatel", href: "/iptv-aanbieder", description: "Porovnejte poskytovatele IPTV a najděte tu nejlepší volbu." },
  smarters: { label: "IPTV Smarters Pro", href: "/iptv-smarters-pro", description: "Instalační návod pro IPTV Smarters Pro na všech vašich zařízeních." },
};

const nederland: SixteenSectionContent = {
  slug: "iptv-nederland",
  path: "/iptv-nederland",
  meta: {
    title: "IPTV Nizozemsko ✓ Kompletní průvodce kanály a sportem 2026",
    description: "IPTV Nizozemsko: všechny české a nizozemské kanály, fotbal, motorsport a živý sport ve 4K. Nejlepší IPTV s 31 000+ kanály. Zkušební období zdarma.",
    h1: "IPTV Nizozemsko – kompletní průvodce pro Čechy žijící v Nizozemsku",
  },

  // ── Section 1: Hero ─────────────────────────────────────────────────────
  hero: {
    pill: "IPTV Nizozemsko · Česká a nizozemská nabídka",
    title: "IPTV Nizozemsko: to nejlepší z TV, sportu a filmů",
    subtitle: "Hledáte IPTV s kompletní nabídkou českých a nizozemských kanálů, fotbalu a všech sportovních kanálů? U IPTV CZ získáte vše ve 4K.",
    bg: "/images/hero-bg.webp",
    ctaPrimary: "Zobrazit nabídku",
    ctaPrimaryHref: "#pakketten",
    ctaSecondary: "Spustit zkušební období zdarma",
    ctaSecondaryHref: "#pakketten",
  },

  // ── Section 2: Trust bar ────────────────────────────────────────────────
  trustBar: {
    items: [
      { label: "České a nizozemské kanály", value: "200+" },
      { label: "Česky mluvící podpora", value: "24/7" },
      { label: "Umístění serverů", value: "Nizozemsko" },
      { label: "Spokojených zákazníků", value: "10 000+" },
    ],
  },

  // ── Section 3: Problem ──────────────────────────────────────────────────
  problem: {
    eyebrow: "Co vám chybí",
    title: "Proč jsou Češi v Nizozemsku zklamaní ze své současné TV",
    subtitle: "Žijete v Nizozemsku a chcete prostě sledovat své české a nizozemské kanály. Ale váš současný poskytovatel to dělá drahé a komplikované.",
    pains: [
      { title: "IPTV Nizozemsko: české kanály špatně dostupné", desc: "Zahraniční poskytovatelé IPTV často nabízejí české kanály, které chybí nebo mají špatnou kvalitu. Velké celostátní a filmové kanály nejsou dostupné, nebo jen v nízkém rozlišení." },
      { title: "IPTV Nizozemsko: fotbal a sport draze", desc: "Tradiční cestou platíte desítky eur navíc za sportovní kanály. Drahý sportovní balíček navrch k základnímu předplatnému." },
      { title: "IPTV Nizozemsko: žádná česky mluvící podpora", desc: "Při problémech musíte použít angličtinu nebo čekat na nekonečnou e-mailovou komunikaci. Žádná česky mluvící zákaznická podpora, která vám rychle rozumí." },
      { title: "IPTV Nizozemsko: žádné české kanály v zahraničí", desc: "Když žijete v Nizozemsku, často nemůžete přijímat své oblíbené české kanály ani nizozemské regionální kanály." },
    ],
  },

  // ── Section 4: Solution ─────────────────────────────────────────────────
  solution: {
    eyebrow: "Řešení pro Čechy v Nizozemsku",
    title: "IPTV Nizozemsko u IPTV CZ — všechny vaše kanály na jednom místě",
    subtitle: "Speciálně pro Čechy žijící v Nizozemsku. Získejte všechny české, nizozemské a regionální kanály bez starostí.",
    points: [
      { title: "IPTV Nizozemsko: české a nizozemské kanály — vše kompletní", desc: "Kompletní balíček: české celostátní, veřejnoprávní, filmové a sportovní kanály, stejně jako nizozemské veřejnoprávní, komerční a regionální kanály." },
      { title: "IPTV Nizozemsko: fotbal a sport ve 4K", desc: "Fotbal, motoristické sporty, basketbal a další — široký výběr sportovních kanálů je součástí vašeho předplatného. Žádný sportovní balíček navíc není potřeba." },
      { title: "IPTV Nizozemsko: česky mluvící podpora od skutečných poradců", desc: "Náš tým mluví česky a rozumí vašim dotazům. Dostupný přes WhatsApp s maximální dobou odezvy 5 minut." },
      { title: "IPTV Nizozemsko: vaše kanály kdekoli na světě", desc: "Na dovolené nebo na cestách? S IPTV přijímáte své české a nizozemské kanály kdekoli na světě. Stačí obyčejné internetové připojení." },
    ],
  },

  // ── Section 5: Features ─────────────────────────────────────────────────
  features: {
    eyebrow: "Nabídka v detailu",
    title: "IPTV Nizozemsko: funkce navržené pro Čechy",
    subtitle: "Naše služba je navržena speciálně pro Čechy žijící v Nizozemsku.",
    features: [
      { title: "IPTV Nizozemsko: kompletní programový přehled (EPG)", desc: "Elektronický programový přehled s časy, popisy a žánry. Chcete vědět, co běží na vašich českých nebo nizozemských kanálech? Najdete to v přehledu." },
      { title: "IPTV Nizozemsko: zpětné přehrávání (catch-up TV)", desc: "Zmeškali jste díl svého oblíbeného pořadu nebo hlavní zprávy? Díky catch-up funkci si pořady pustíte zpětně až 7 dní. Pro české i nizozemské kanály." },
      { title: "IPTV Nizozemsko: české titulky", desc: "Veškerý náš VOD obsah a výběr živých kanálů nabízí české titulky. Filmy, seriály a dokumenty s titulky." },
      { title: "IPTV Nizozemsko: sportovní stream ve 4K", desc: "Fotbal, motoristické sporty a velké šampionáty v Ultra HD. Speciálně optimalizováno pro milovníky sportu." },
      { title: "IPTV Nizozemsko: všechny nizozemské regionální kanály", desc: "Všechny regionální kanály: Omroep Brabant, RTV Oost, Omroep Gelderland, RTV Noord, Omrop Fryslân, L1, RTV Rijnmond, Omroep West, NH Nieuws, Omroep Zeeland a další." },
      { title: "IPTV Nizozemsko: tematické kanály", desc: "České a nizozemské tematické kanály: film, jídlo, komedie, hudba a další. Objevte nové oblíbené kanály." },
    ],
  },

  // ── Section 6: Why Us ────────────────────────────────────────────────────
  whyUs: {
    eyebrow: "Proč si vybrat nás?",
    title: "Proto je IPTV CZ nejlepší volbou pro IPTV v Nizozemsku",
    subtitle: "Naše služba je speciálně optimalizována pro nizozemský trh a českou komunitu.",
    reasons: [
      { title: "IPTV Nizozemsko: servery v blízkosti pro plynulé streamování", desc: "Naše servery se nacházejí v Amsterdamu a Belgii. Připojení je bleskově rychlé, kanály se spouští okamžitě a výpadky jsou minulostí. Optimální podpora pro nizozemské poskytovatele internetu." },
      { title: "IPTV Nizozemsko: vše v češtině", desc: "Web v češtině, podpora v češtině, programový přehled v češtině. Žádné překlady ani mezinárodní komplikace. Mluvíme vaším jazykem." },
      { title: "IPTV Nizozemsko: rozumíme české i nizozemské TV kultuře", desc: "Víme, co je pro Čechy v Nizozemsku důležité: fotbal, velké sportovní události, české pořady a nizozemský sport — vše ve vysoké kvalitě." },
    ],
  },

  // ── Section 7: How It Works ─────────────────────────────────────────────
  how: {
    eyebrow: "Jak začít",
    title: "IPTV Nizozemsko: sledujte IPTV v Nizozemsku ve 3 krocích",
    subtitle: "Od registrace ke streamování vašich oblíbených kanálů.",
    steps: [
      { step: "01", title: "IPTV Nizozemsko: vyberte balíček", desc: "Zvolte počet zařízení a požadovanou dobu trvání. Všechny balíčky obsahují kompletní nabídku českých a nizozemských kanálů i veškerý sport bez příplatku." },
      { step: "02", title: "IPTV Nizozemsko: nainstalujte na své zařízení", desc: "Stáhněte si IPTV Smarters Pro, TiviMate nebo VLC na svou TV, telefon nebo tablet. Zadejte svůj M3U odkaz nebo Xtream Codes a kanály se objeví." },
      { step: "03", title: "IPTV Nizozemsko: sledujte TV ve 4K", desc: "Přepínejte přímo mezi svými oblíbenými českými, nizozemskými nebo regionálními kanály. Užijte si ostrý obraz a plynulé streamy — ať jste kdekoli." },
    ],
  },

  // ── Section 8: Device Compatibility ──────────────────────────────────────
  devices: {
    eyebrow: "Nejpoužívanější zařízení",
    title: "IPTV Nizozemsko: funguje na všech běžně používaných zařízeních v Nizozemsku",
    subtitle: "Naše služba je testována a optimalizována pro nejoblíbenější zařízení v nizozemských domácnostech.",
    deviceGroups: [
      { name: "Oblíbené Smart TV v Nizozemsku", items: ["Samsung (lídr trhu v NL)", "LG OLED", "Philips Ambilight TV", "Sony Bravia", "Panasonic", "Hisense"] },
      { name: "Nejpoužívanější v Nizozemsku", items: ["Ziggo Mediabox Next", "Amazon Fire TV Stick", "Google Chromecast", "Apple TV 4K", "Nvidia Shield", "Formuler Z11"] },
      { name: "Mobilní zařízení v Nizozemsku", items: ["Samsung Galaxy S-řada", "iPhone", "OnePlus", "Motorola", "Fairphone", "iPad"] },
      { name: "IPTV aplikace", items: ["IPTV Smarters Pro", "TiviMate", "VLC Media Player", "Kodi", "GSE Smart IPTV", "IPTX"] },
    ],
    ctaText: "Instalační návody pro každé zařízení",
  },

  // ── Section 9: Channels ─────────────────────────────────────────────────
  channels: {
    eyebrow: "Nabídka kanálů",
    title: "IPTV Nizozemsko: kompletní nabídka českých a nizozemských kanálů",
    subtitle: "IPTV Nizozemsko: všechny kanály, které očekáváte — a mnohem více.",
    channelGroups: [
      { name: "České kanály", items: ["Celostátní kanály HD", "Veřejnoprávní kanály HD", "Filmové kanály HD", "Zábavní kanály HD", "Kulturní kanály HD", "Dětské kanály HD", "Hudební kanály HD"] },
      { name: "Nizozemské kanály", items: ["Veřejnoprávní kanály HD", "Komerční kanály HD", "Zábavní kanály HD", "Rodinné kanály HD", "Lifestylové kanály HD", "Regionální kanály HD", "Hudební kanály HD"] },
      { name: "Živý sport", items: ["Fotbal", "Mezinárodní sport", "Velké šampionáty", "Automobilové závody", "Motocyklové závody", "Bojové sporty", "Tenis", "Basketbal"] },
      { name: "Regionální a tematické", items: ["Regionální nizozemské kanály", "Místní zprávy", "Krajské kanály", "Regionální zprávy", "Jídlo a lifestyle", "Hudba", "Komedie"] },
    ],
  },

  // ── Section 10: Pricing ─────────────────────────────────────────────────
  pricing: {
    pillText: "Ceny",
    title: "IPTV Nizozemsko — vyberte si balíček",
    subtitle: "Podívejte se na naše ceny. Všechny české a nizozemské kanály, sport i filmy v ceně. Žádné skryté poplatky.",
  },

  // ── Section 11: Comparison ────────────────────────────────────────────────
  comparison: {
    eyebrow: "Porovnání",
    title: "IPTV CZ versus tradiční nizozemští poskytovatelé TV",
    subtitle: "Ziggo, KPN a T-Mobile versus IPTV CZ — rozdíly jsou velké.",
    rows: [
      { feature: "Základní měsíční cena", us: "Od €7,99/měsíc", them: "€55 - €80/měsíc" },
      { feature: "České a nizozemské kanály", us: "200+ v HD/4K", them: "50-60 v HD" },
      { feature: "Fotbal a šampionáty", us: "V ceně", them: "Sportovní balíček +€15-30" },
      { feature: "Kvalita obrazu 4K", us: "Standardně", them: "Omezené HD" },
      { feature: "Regionální kanály", us: "Všech 13", them: "Pouze digitální TV" },
      { feature: "Rychlost přepínání kanálů", us: "<1 sekunda", them: "1-3 sekundy" },
      { feature: "Výpovědní lhůta", us: "Žádná", them: "1 měsíc + poplatek" },
    ],
  },

  // ── Section 12: Testimonials ─────────────────────────────────────────────
  testimonials: {
    eyebrow: "Zkušenosti",
    title: "Co říkají Češi v Nizozemsku o IPTV Nizozemsko",
    subtitle: "Tisíce diváků se podělily o své zkušenosti.",
  },

  // ── Section 13: Security & Reliability ────────────────────────────────────
  security: {
    eyebrow: "Zabezpečení",
    title: "IPTV Nizozemsko: bezpečné sledování IPTV u nás",
    subtitle: "Splňujeme nejvyšší nizozemské a evropské bezpečnostní standardy.",
    items: [
      { title: "IPTV Nizozemsko: ochrana osobních údajů (GDPR)", desc: "Dodržujeme Obecné nařízení o ochraně osobních údajů (GDPR). Vaše osobní údaje zpracováváme v souladu s nizozemskou a evropskou legislativou." },
      { title: "IPTV Nizozemsko: servery v Nizozemsku", desc: "Naše servery se fyzicky nacházejí v Amsterdamu. Vaše údaje zůstávají v Nizozemsku a podléhají nizozemskému právu. Maximální soukromí a kontrola." },
      { title: "IPTV Nizozemsko: nizozemský platební poskytovatel", desc: "Spolupracujeme s Mollie a iDEAL — oba nizozemské platební systémy. Platíte bezpečně přímo přes svou banku." },
      { title: "IPTV Nizozemsko: řešení stížností dle nizozemských standardů", desc: "Při stížnosti postupujeme stejně jako nizozemští telekomunikační poskytovatelé. Jasné vyřízení, stálí kontaktní pracovníci a možnosti eskalace." },
    ],
  },

  // ── Section 14: FAQ (exactly 8) ─────────────────────────────────────────
  faq: {
    eyebrow: "Časté dotazy",
    title: "Časté dotazy o IPTV v Nizozemsku",
    subtitle: "IPTV Nizozemsko: nejčastější otázky diváků.",
    faqs: [
      {
        question: "Co přesně je IPTV v Nizozemsku?",
        answer: "IPTV (Internet Protocol Television) je televize přes vaše internetové připojení místo kabelu nebo satelitu. Streamujete živou TV, sport a filmy přímo na svém zařízení. Pro IPTV v Nizozemsku potřebujete jen internetové připojení a kompatibilní zařízení."
      },
      {
        question: "Jaké kanály mohu s IPTV v Nizozemsku přijímat?",
        answer: "U IPTV CZ získáte široký výběr českých kanálů (celostátní, veřejnoprávní, filmové, sportovní) a nizozemských kanálů (veřejnoprávní, komerční, sportovní), stejně jako regionální kanály, v HD a 4K."
      },
      {
        question: "Mohu s IPTV sledovat živý fotbal?",
        answer: "Ano, široký výběr kanálů s živým sportem je součástí vašeho předplatného, s rozsáhlým fotbalovým pokrytím a velkými šampionáty. Motoristické sporty, basketbal a mnoho dalších sportů jsou také dostupné ve 4K. Dostupná nabídka se může podle regionu lišit."
      },
      {
        question: "Je IPTV legální v Nizozemsku?",
        answer: "IPTV je technologie pro vysílání televize přes internet. Legálnost dané služby závisí na tom, zda vlastní příslušná vysílací práva. Doporučujeme vždy zvolit službu, která má potřebná práva, a ověřit si místní právní předpisy platné pro vaši situaci."
      },
      {
        question: "Potřebuji pro IPTV speciální internetové připojení?",
        answer: "Standardní nizozemské internetové připojení o rychlosti alespoň 25 Mbps stačí pro HD streamy. Pro 4K doporučujeme 50 Mbps nebo více. Většina domácností má více než dostatečnou rychlost. Naše adaptivní přenosová rychlost se přizpůsobí vašemu připojení."
      },
      {
        question: "Funguje IPTV Nizozemsko i v zahraničí?",
        answer: "Ano, své české a nizozemské kanály můžete sledovat kdekoli na světě, pokud máte internetové připojení. Ideální na dovolenou. Sportovní a regionální kanály jsou také dostupné celosvětově."
      },
      {
        question: "Jak nainstaluji IPTV na svou Samsung nebo LG TV?",
        answer: "Na Smart TV Samsung a LG jednoduše nainstalujete aplikaci IPTV Smarters Pro přes obchod s aplikacemi. Poté zadáte svůj M3U odkaz a Xtream Codes. Vaše kanály se automaticky načtou i s programovým přehledem. K dispozici jsou podrobné návody krok za krokem."
      },
      {
        question: "Mohu sledovat TV bez satelitu nebo kabelu?",
        answer: "Ano, přesně to IPTV umožňuje. Nepotřebujete satelit, kabelovou přípojku ani koaxiální kabel. Stačí internetové připojení a kompatibilní zařízení. Ušetříte tak instalační náklady a televizi můžete sledovat kdekoli."
      },
    ],
  },

  // ── Section 15: Internal Linking Hub ──────────────────────────────────────
  internalLinks: {
    eyebrow: "Více o IPTV",
    title: "IPTV Nizozemsko: prozkoumejte naše další stránky",
    subtitle: "Přečtěte si vše o IPTV, speciálně pro Čechy v Nizozemsku.",
    links: [LINK.home, LINK.kopen, LINK.abonnement, LINK.aanbieder, LINK.smarters],
  },

  // ── Section 16: Final CTA ────────────────────────────────────────────────
  finalCta: {
    title: "Sledujte své kanály tak, jak mají být — ve 4K a bez starostí",
    description: "Připojte se k tisícům diváků. Všechny kanály, veškerý sport, vše v ceně. Bez roční smlouvy a skrytých poplatků.",
  },
};

export default nederland;
