import type { SixteenSectionContent } from "./types";

const LINK = {
  home: { label: "IPTV CZ", href: "/", description: "Nejlepší IPTV předplatné v Nizozemsku s 31 000+ kanály a kvalitou 4K." },
  abonnement: { label: "IPTV předplatné", href: "/iptv-abonnement", description: "Objevte všechny typy IPTV předplatného s jednoduchým porovnáním." },
  aanbieder: { label: "IPTV poskytovatel", href: "/iptv-aanbieder", description: "Zjistěte, proč je IPTV CZ nejlepším poskytovatelem IPTV v Nizozemsku." },
  nederland: { label: "IPTV Nizozemsko", href: "/iptv-nederland", description: "Kompletní průvodce IPTV v Nizozemsku se všemi kanály a sportem." },
  smarters: { label: "IPTV Smarters Pro", href: "/iptv-smarters-pro", description: "Snadno nastavte IPTV Smarters Pro pomocí odkazů M3U a Xtream Codes." },
};

const iptvKopen: SixteenSectionContent = {
  slug: "iptv-kopen",
  path: "/iptv-kopen",
  meta: {
    title: "Koupit IPTV ✓ Spolehlivý průvodce nákupem IPTV 2026",
    description: "Chcete koupit IPTV? Porovnejte nejlepší poskytovatele, ceny a balíčky v Nizozemsku. Okamžitá aktivace, 31 000+ kanálů, kvalita 4K a zkušební období zdarma. Začněte ještě dnes.",
    h1: "Koupit IPTV v Nizozemsku – váš kompletní průvodce nákupem",
  },

  // ── Section 1: Hero ─────────────────────────────────────────────────────
  hero: {
    pill: "Koupit IPTV · Spolehlivě a rychle",
    title: "Koupit IPTV v Nizozemsku – na co si dát pozor?",
    subtitle: "Uvažujete o koupi IPTV? Přečtěte si našeho průvodce s tím, na co si dát pozor, úskalími a tipy pro nejlepší volbu. Najdete zde vše pro bezpečný nákup.",
    bg: "/images/hero-bg.webp",
    ctaPrimary: "Porovnat balíčky",
    ctaPrimaryHref: "#pakketten",
    ctaSecondary: "Vyžádat zkušební období zdarma",
    ctaSecondaryHref: "#pakketten",
  },

  // ── Section 2: Trust bar ────────────────────────────────────────────────
  trustBar: {
    items: [
      { label: "dostupné balíčky", value: "2+ měsíce" },
      { label: "aktivních zákazníků", value: "10 000+" },
      { label: "skóre spokojenosti", value: "4,9/5" },
      { label: "zkušební období zdarma", value: "1 hodina" },
    ],
  },

  // ── Section 3: Problem ──────────────────────────────────────────────────
  problem: {
    eyebrow: "Úskalí při nákupu IPTV",
    title: "Vyhněte se těmto chybám při nákupu IPTV",
    subtitle: "Každý rok narazí tisíce lidí na stejné problémy při nákupu IPTV. Poznáváte tyto situace?",
    pains: [
      { title: "Nespolehliví poskytovatelé", desc: "Pokud koupíte levný balíček IPTV od neznámého poskytovatele, může služba po týdnu přestat fungovat. Vaše peníze jsou pryč a zůstanete bez televize." },
      { title: "Neočekávané dodatečné náklady", desc: "Co vypadá jako atraktivní nabídka, se dodatečně prodraží. Skryté poplatky za platbu, aktivaci nebo určité kanály cenu navyšují." },
      { title: "Špatná kvalita obrazu a nestabilita", desc: "Levné IPTV služby používají přetížené servery, kvůli kterým se kanály zasekávají, padají nebo zobrazují v nízkém rozlišení. Zejména během sportovních akcí a ve špičce." },
      { title: "Žádná česky mluvící zákaznická podpora", desc: "Při problémech jste na to sami. Zahraniční poskytovatelé nenabízí česky mluvící podporu a na výpadky reagují pomalu — nebo vůbec." },
    ],
  },

  // ── Section 4: Solution ─────────────────────────────────────────────────
  solution: {
    eyebrow: "Průvodce nákupem IPTV",
    title: "Průvodce nákupem IPTV: jak poznat spolehlivého poskytovatele IPTV",
    subtitle: "S naším průvodcem nákupem IPTV se vyhnete zklamání a vyberete si s klidnou hlavou.",
    points: [
      { title: "Podívejte se na hodnocení a recenze", desc: "Spolehlivý poskytovatel má pozitivní, ověřitelná hodnocení na Google a Trustpilotu. Nespoléhejte jen na jejich vlastní web; hledejte nezávislé recenze." },
      { title: "Vyžádejte si zkušební období zdarma", desc: "Seriózní poskytovatelé nabízí zkušební období bez rizika. Vyzkoušejte kvalitu obrazu, stabilitu a nabídku kanálů ještě před platbou." },
      { title: "Věnujte pozornost platebním metodám", desc: "Spolehliví poskytovatelé nabízí iDEAL, kreditní kartu nebo PayPal. Vyhněte se poskytovatelům, kteří přijímají jen kryptoměnu nebo neobvyklé metody." },
      { title: "Zkontrolujte česky mluvící zákaznickou podporu", desc: "Poskytovatel s vlastní česky mluvící zákaznickou podporou a krátkou dobou odezvy (např. přes WhatsApp) je známkou spolehlivosti při problémech." },
    ],
  },

  // ── Section 5: Features ─────────────────────────────────────────────────
  features: {
    eyebrow: "Kvalita streamování",
    title: "Koupit IPTV: kvalita streamování a klíčové funkce",
    subtitle: "Když se rozhodnete koupit IPTV, jsou tyto funkce zásadní pro nejlepší zážitek.",
    features: [
      { title: "Kvalita obrazu 4K Ultra HD", desc: "Moderní IPTV služba nabízí minimálně HD, ale ideálně 4K UHD, nebo dokonce 8K. Vždy se ptejte na maximální rozlišení pro sport a filmy." },
      { title: "Adaptivní přenosová rychlost pro stabilitu", desc: "Tato technologie automaticky přizpůsobí kvalitu vašemu internetovému připojení. Už žádná přerušení během zápasů, ani ve špičce." },
      { title: "Elektronický programový průvodce (EPG)", desc: "Kompletní přehled s informacemi o každém kanálu. Vidíte, co se vysílá nyní a později, s možností filtrování podle žánru." },
      { title: "Podpora M3U a Xtream Codes", desc: "Balíček musí nabízet odkazy M3U a Xtream Codes pro snadné použití v aplikacích jako TiviMate, IPTV Smarters Pro, VLC a Perfect Player." },
      { title: "Více zařízení a více místností", desc: "Předplatné s více připojeními pro sledování na různých zařízeních a v různých místnostech současně, bez dalšího vybavení." },
      { title: "Zpětné přehrávání a timeshift", desc: "Díky funkci catch-up si můžete pustit zmeškané pořady zpětně. Timeshift pozastaví a přetočí živé vysílání. Nezbytné pro aktivní domácnosti." },
    ],
  },

  // ── Section 6: Why Us ────────────────────────────────────────────────────
  whyUs: {
    eyebrow: "Výhody",
    title: "Výhody koupě IPTV u IPTV CZ",
    subtitle: "Naše zkušenosti mluví za nás. Objevte výhody koupě IPTV právě u nás.",
    reasons: [
      { title: "Nespokojenost, peníze zpět", desc: "Nejste spokojeni se svým nákupem? Peníze vám vrátíme bez zbytečných průtahů. Za naší kvalitou si stojíme se spravedlivou zárukou, kterou u téměř žádného jiného poskytovatele nenajdete." },
      { title: "Okamžitá aktivace po platbě", desc: "Žádné hodiny čekání na e-mail. Po platbě do 5 minut obdržíte přihlašovací údaje, M3U odkaz a podrobný návod krok za krokem. Začnete ihned." },
      { title: "Žádné skryté poplatky", desc: "Co vidíte, to platíte. Žádné aktivační poplatky, poštovné ani příplatky za sport nebo 4K. Zobrazená částka je jediné, co zaplatíte." },
    ],
  },

  // ── Section 7: How It Works ─────────────────────────────────────────────
  how: {
    eyebrow: "Instalace",
    title: "Instalace: koupě IPTV ve 3 krocích a okamžité sledování",
    subtitle: "Instalace po koupi IPTV trvá méně než 10 minut.",
    steps: [
      { step: "01", title: "Vyberte si balíček", desc: "Podívejte se na jednotlivá předplatná podle požadované doby trvání a počtu současných připojení. Čím delší doba trvání, tím výhodnější měsíční cena." },
      { step: "02", title: "Zaplaťte bezpečně", desc: "Zaplaťte snadno a bezpečně přes iDEAL, kreditní kartu nebo PayPal. Vaše platba je zpracována okamžitě v zabezpečeném SSL prostředí. Poté ihned obdržíte přihlašovací údaje." },
      { step: "03", title: "Nainstalujte a streamujte", desc: "Postupujte podle přehledného návodu nebo našich instalačních tipů pro dané zařízení. Během několika minut sledujete na všech svých zařízeních tisíce kanálů ve 4K." },
    ],
  },

  // ── Section 8: Device Compatibility ──────────────────────────────────────
  devices: {
    eyebrow: "Zařízení a kompatibilita",
    title: "Kompatibilita: na jakých zařízeních můžete IPTV používat?",
    subtitle: "Naše služba je testována na všech běžných zařízeních. Před koupí IPTV zkontrolujte kompatibilitu.",
    deviceGroups: [
      { name: "Smart TV", items: ["Samsung Smart Hub", "LG webOS TV", "Sony Bravia (Android TV)", "Philips Ambilight", "Panasonic VIERA", "Hisense VIDAA", "TCL Android TV"] },
      { name: "Streamování a boxy", items: ["Amazon Fire TV Stick", "Chromecast Ultra", "Nvidia Shield TV Pro", "Apple TV 4K", "Formuler Z11 Pro", "MAG 524"] },
      { name: "Mobilní zařízení", items: ["iPhone 14/15/16", "iPad Pro/Air", "Samsung Galaxy S24/S25", "Google Pixel 9", "Huawei řada P", "Tablety Xiaomi"] },
      { name: "Softwarové aplikace", items: ["IPTV Smarters Pro", "TiviMate", "VLC Media Player", "Kodi", "Perfect Player", "GSE Smart IPTV"] },
    ],
    ctaText: "Zobrazit instalační návod pro každé zařízení",
  },

  // ── Section 9: Channels ─────────────────────────────────────────────────
  channels: {
    eyebrow: "Nabídka kanálů",
    title: "Toto získáte při koupi IPTV u IPTV CZ",
    subtitle: "Kompletní nabídka kanálů, kterou v této podobě nenajdete u žádného jiného poskytovatele.",
    channelGroups: [
      { name: "Nizozemské kanály", items: ["Obecné kanály HD", "Veřejnoprávní kanály HD", "Filmové kanály HD", "Zábava HD", "Sportovní kanály HD", "Kulturní kanály HD", "Regionální kanály", "Hudební kanály HD"] },
      { name: "Prémiový sport", items: ["Živý fotbal", "Evropské soutěže", "Velké šampionáty", "Automobilové závody", "Motocyklové závody", "Bojové sporty", "Tenis", "Basketbal"] },
      { name: "Filmy a zábava", items: ["Filmové kanály", "Prémiové seriály", "Dokumenty", "Objevování a příroda", "Dětské kanály", "Kreslené filmy", "Komedie", "Lifestyle"] },
      { name: "Zprávy a dokumenty", items: ["Mezinárodní zprávy", "Britské zprávy", "Nizozemské zprávy", "24hodinové zprávy", "Nizozemské zpravodajství", "Regionální zprávy", "Historické kanály", "Příroda a zvířata"] },
    ],
  },

  // ── Section 10: Pricing ─────────────────────────────────────────────────
  pricing: {
    pillText: "Balíčky",
    title: "Koupit IPTV — vyberte si balíček",
    subtitle: "Všechny balíčky zahrnují sport, 4K a nizozemské i zahraniční kanály. Čím delší doba trvání, tím nižší měsíční cena.",
  },

  // ── Section 11: Comparison ────────────────────────────────────────────────
  comparison: {
    eyebrow: "Porovnání předplatných",
    title: "Porovnání předplatných: koupit IPTV s nejlepší nabídkou",
    subtitle: "Porovnání předplatných je důležité. Zde vidíte rozdíl mezi IPTV CZ a jinými poskytovateli.",
    rows: [
      { feature: "Cena za měsíc", us: "Od €7,99", them: "€15 - €40" },
      { feature: "Zkušební období zdarma", us: "Ano, 1 hodina", them: "Pouze placené" },
      { feature: "Česky mluvící podpora", us: "24/7 přes WhatsApp", them: "Velmi omezená" },
      { feature: "Umístění serverů", us: "Nizozemsko / Belgie", them: "Mimo EU" },
      { feature: "Doba aktivace", us: "Do 5 minut", them: "Hodiny až dny" },
      { feature: "Frekvence aktualizace kanálů", us: "Denně", them: "Týdně / měsíčně" },
      { feature: "Záruka vrácení peněz", us: "Ano", them: "Ne" },
    ],
  },

  // ── Section 12: Testimonials ─────────────────────────────────────────────
  testimonials: {
    eyebrow: "Hodnocení",
    title: "Co říkají ostatní o své koupi IPTV",
    subtitle: "Zjistěte, proč si tisíce zákazníků kupují svůj balíček IPTV právě u nás.",
  },

  // ── Section 13: Security & Reliability ────────────────────────────────────
  security: {
    eyebrow: "Zákaznická podpora",
    title: "Zákaznická podpora a bezpečnost při koupi IPTV",
    subtitle: "Zákaznickou podporu a vaši bezpečnost bereme vážně díky těmto opatřením.",
    items: [
      { title: "SSL šifrovaná objednávka", desc: "Vaše objednávka probíhá přes zabezpečené připojení. Všechny údaje jsou přenášeny šifrovaně a nikdy nejsou ukládány na našich serverech." },
      { title: "Platební metoda dle výběru", desc: "iDEAL (vaše vlastní banka), kreditní karta s 3D Secure nebo ochrana kupujícího PayPal. Vyberte si to, čemu důvěřujete." },
      { title: "Žádné riziko úniku dat", desc: "S vašimi osobními údaji zacházíme přísně důvěrně. Žádný další prodej, žádné profilování. Vaše soukromí je na prvním místě." },
      { title: "Transparentní podmínky", desc: "Žádné skryté podmínky ani doložky. Naše obchodní podmínky jsou jasné: co vidíte, to dostanete." },
    ],
  },

  // ── Section 14: FAQ (exactly 8) ─────────────────────────────────────────
  faq: {
    eyebrow: "Časté dotazy",
    title: "Vaše otázky o koupi IPTV — naše odpovědi",
    subtitle: "Nejčastější otázky kupujících.",
    faqs: [
      {
        question: "Je bezpečné koupit IPTV přes web?",
        answer: "Ano, pokud kupujete od spolehlivého poskytovatele. Zkontrolujte bezpečné platební metody (iDEAL, karta s 3D Secure), jasné kontaktní údaje a zákaznickou podporu přes telefon nebo WhatsApp. My splňujeme všechny bezpečnostní standardy."
      },
      {
        question: "Kolik v průměru stojí IPTV předplatné měsíčně?",
        answer: "Cena se pohybuje od €7 do €25 měsíčně, v závislosti na době trvání a počtu současných připojení. S ročním předplatným platíte měsíčně nejméně. Vždy porovnávejte celkové náklady a dávejte pozor na skryté příplatky."
      },
      {
        question: "Mohu si IPTV koupit a hned používat?",
        answer: "U IPTV CZ ano. Po platbě do 5 minut obdržíte svůj M3U odkaz, Xtream Codes a instalační návod. Žádná čekací doba na ruční aktivaci. Stáhněte si aplikaci, zadejte přihlašovací údaje a streamujte ihned."
      },
      {
        question: "Jaký je rozdíl mezi koupí IPTV a tradičním TV předplatným?",
        answer: "U IPTV kupujete streamovací službu přes internet, bez kabelu, satelitu nebo pevného předplatného. Téměř vždy máte širší nabídku (31 000+ kanálů oproti 50-100), 4K a VOD, za nižší cenu a bez roční smlouvy."
      },
      {
        question: "Jakou IPTV aplikaci potřebuji ke sledování?",
        answer: "Můžete použít IPTV Smarters Pro, TiviMate, VLC Media Player, Kodi nebo Perfect Player. Poskytujeme přehledný instalační návod pro každé zařízení. Většina aplikací je zdarma a snadno se instaluje přes obchod s aplikacemi."
      },
      {
        question: "Kolik připojení potřebuji pro IPTV?",
        answer: "1 připojení stačí pro jednu televizi najednou. Pro domácnost se 2-3 televizemi doporučujeme balíček s 2 až 4 současnými připojeními. Pokud sledujete i na telefonu nebo tabletu, potřebujete připojení navíc."
      },
      {
        question: "Co se stane, když IPTV po koupi nefunguje?",
        answer: "Naše oddělení podpory je dostupné 24/7 přes WhatsApp. Nabízíme také podrobný instalační návod pro každé zařízení. Pokud se to technicky nepodaří, pomůžeme vám na dálku. V krajním případě vám vrátíme peníze."
      },
      {
        question: "Mohu po koupi přejít na jiný balíček?",
        answer: "Ano, kdykoli můžete přejít na více připojení nebo delší předplatné. Rozdíl se jednoduše upraví. Vaše služba zůstává dostupná bez přerušení během změny."
      },
    ],
  },

  // ── Section 15: Internal Linking Hub ──────────────────────────────────────
  internalLinks: {
    eyebrow: "Více informací",
    title: "O čem se chcete dozvědět více?",
    subtitle: "Prozkoumejte různá témata o IPTV a zjistěte, která služba vám nejlépe vyhovuje.",
    links: [LINK.home, LINK.abonnement, LINK.aanbieder, LINK.nederland, LINK.smarters],
  },

  // ── Section 16: Final CTA ────────────────────────────────────────────────
  finalCta: {
    title: "Kupte si teď svůj balíček IPTV a ušetřete ihned",
    description: "Přechod na IPTV je snadný, výhodný a bezpečný. Vyberte si předplatné, zaplaťte a streamujte do 5 minut tisíce kanálů ve 4K.",
  },
};

export default iptvKopen;
