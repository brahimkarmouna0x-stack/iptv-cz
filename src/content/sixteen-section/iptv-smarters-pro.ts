import type { SixteenSectionContent } from "./types";

const LINK = {
  home: { label: "Domů IPTV CZ", href: "/", description: "Nejlepší IPTV předplatné v Nizozemsku s 31 000+ kanály." },
  kopen: { label: "Koupit IPTV", href: "/iptv-kopen", description: "Koupit IPTV předplatné ihned s bezpečnou platbou a okamžitou aktivací." },
  abonnement: { label: "IPTV Předplatné", href: "/iptv-abonnement", description: "Porovnejte IPTV předplatná s flexibilní dobou trvání." },
  aanbieder: { label: "IPTV Poskytovatel", href: "/iptv-aanbieder", description: "Porovnejte poskytovatele IPTV a najděte tu nejlepší volbu." },
  nederland: { label: "IPTV Nizozemsko", href: "/iptv-nederland", description: "Vše o IPTV v Nizozemsku: kanály, sport a instalace." },
};

const smartersPro: SixteenSectionContent = {
  slug: "iptv-smarters-pro",
  path: "/iptv-smarters-pro",
  meta: {
    title: "IPTV Smarters Pro ✓ Instalační a konfigurační průvodce 2026",
    description: "Instalační návod pro IPTV Smarters Pro na Smart TV, Fire TV Stick, Androidu a iOS. Získejte své M3U odkazy a Xtream Codes pro okamžitou aktivaci.",
    h1: "IPTV Smarters Pro – instalační a konfigurační průvodce pro každé zařízení",
  },

  // ── Section 1: Hero ─────────────────────────────────────────────────────
  hero: {
    pill: "IPTV Smarters Pro · Krok za krokem",
    title: "Nainstalujte IPTV Smarters Pro za pár minut",
    subtitle: "Postupujte podle našeho přehledného návodu a nainstalujte IPTV Smarters Pro na svou Smart TV, Fire TV Stick, telefon nebo tablet. Vysvětlení M3U a Xtream Codes v ceně.",
    bg: "/images/hero-bg.webp",
    ctaPrimary: "Zobrazit instalační návod",
    ctaPrimaryHref: "#installatie",
    ctaSecondary: "M3U & Xtream Codes",
    ctaSecondaryHref: "#pakketten",
  },

  // ── Section 2: Trust bar ────────────────────────────────────────────────
  trustBar: {
    items: [
      { label: "návodů na zařízení", value: "10+" },
      { label: "hodnocení aplikace", value: "4,5/5" },
      { label: "aktivací denně", value: "100+" },
      { label: "česky mluvící podpora", value: "24/7" },
    ],
  },

  // ── Section 3: Problem ──────────────────────────────────────────────────
  problem: {
    eyebrow: "Časté problémy",
    title: "Proč instalace IPTV Smarters Pro někdy selže",
    subtitle: "Mnoho uživatelů uvízne při konfiguraci IPTV Smarters Pro. Toto jsou nejčastější překážky.",
    pains: [
      { title: "IPTV Smarters Pro: zařízení s aplikací nespolupracuje", desc: "Ne všechna zařízení podporují IPTV Smarters Pro. Nebo je aplikace dostupná, ale nefunguje správně kvůli zastaralému firmwaru nebo chybějícím kodekům." },
      { title: "IPTV Smarters Pro: M3U odkaz nebo Xtream Codes nefungují", desc: "Obdržené přihlašovací údaje byly zadány špatně, obsahují překlep, nebo poskytovatel dal nejasné pokyny. Výsledek: černá obrazovka." },
      { title: "IPTV Smarters Pro: EPG (programový přehled) se nenačítá", desc: "Bez funkčního elektronického programového přehledu přijdete o důležité funkce. Vidíte jen čísla kanálů bez programových údajů." },
      { title: "IPTV Smarters Pro: žádná česky mluvící pomoc s instalací", desc: "Při problémech jste na to sami. Videa na YouTube jsou v angličtině nebo zastaralá. Návody krok za krokem v češtině chybí." },
    ],
  },

  // ── Section 4: Solution ─────────────────────────────────────────────────
  solution: {
    eyebrow: "Náš přístup",
    title: "Takto nainstalujete IPTV Smarters Pro bez chyb",
    subtitle: "S tímto strukturovaným postupem funguje IPTV Smarters Pro do 5 minut na jakémkoli zařízení.",
    points: [
      { title: "IPTV Smarters Pro: vyberte správnou verzi aplikace", desc: "IPTV Smarters Pro je dostupné pro Smart TV (Samsung, LG, Android TV), Fire TV Stick, iOS a Android. Vždy stahujte oficiální verzi z obchodu s aplikacemi vašeho zařízení." },
      { title: "IPTV Smarters Pro: zadejte přihlašovací údaje správně", desc: "Od nás obdržíte M3U odkaz a Xtream Codes. Zkopírujte je přesně — rozlišují velká a malá písmena — a vložte do aplikace. Poskytujeme přehledné příklady." },
      { title: "IPTV Smarters Pro: aktivujte průvodce EPG", desc: "Po zadání přihlašovacích údajů se programový přehled načte automaticky. Zkontrolujte, zda je EPG URL správná pro úplné informace." },
      { title: "IPTV Smarters Pro: pomoc v češtině na každém kroku", desc: "Náš tým podpory vás provede přes WhatsApp každým krokem instalace. Pošlete fotku problému a vyřešíme ho do 5 minut." },
    ],
  },

  // ── Section 5: Features ─────────────────────────────────────────────────
  features: {
    eyebrow: "Funkce aplikace",
    title: "Proč je IPTV Smarters Pro nejlepší IPTV aplikace",
    subtitle: "Objevte funkce, díky kterým je IPTV Smarters Pro nejoblíbenější IPTV aplikací.",
    features: [
      { title: "IPTV Smarters Pro: uživatelsky přívětivé rozhraní", desc: "Přehledné a intuitivní rozhraní, které ihned ukáže, jak používat kanály, filmy a programový přehled. Vhodné pro všechny věkové kategorie." },
      { title: "IPTV Smarters Pro: podpora M3U a Xtream Codes", desc: "Dva způsoby propojení vašeho IPTV předplatného. M3U pro jednoduché playlisty, Xtream Codes pro pokročilé funkce jako EPG a VOD." },
      { title: "IPTV Smarters Pro: plná integrace EPG", desc: "Kompletní programový přehled s názvy, popisy, časy a žánry. Vyhledávejte, filtrujte a objevujte nové pořady." },
      { title: "IPTV Smarters Pro: podpora více obrazovek", desc: "Sledujte živou TV a filmy na více obrazovkách současně. Ideální pro rodiny, kde každý chce sledovat svůj vlastní pořad na svém zařízení." },
      { title: "IPTV Smarters Pro: zpětné přehrávání a timeshift", desc: "Sledujte zmeškané pořady pomocí catch-up funkce. Pozastavte a přetočte živé vysílání pomocí timeshift. Dostupné i pro nizozemské a české kanály." },
      { title: "IPTV Smarters Pro: oblíbené položky a rodičovská kontrola", desc: "Vytvořte si vlastní seznam oblíbených s nejsledovanějšími kanály. Nastavte rodičovskou kontrolu pro určité kanály nebo obsah." },
    ],
  },

  // ── Section 6: Why Us ───────────────────────────────────────────────────
  whyUs: {
    eyebrow: "Proč my",
    title: "Proto s IPTV Smarters Pro spolupracujeme nejlépe",
    subtitle: "Naše služba je plně optimalizována pro IPTV Smarters Pro.",
    reasons: [
      { title: "IPTV Smarters Pro: předem otestované M3U a Xtream Codes", desc: "Každý M3U odkaz a každý Xtream Code testujeme ještě předtím, než ho obdržíte. Zaručujeme, že bude v IPTV Smarters Pro na jakémkoli zařízení fungovat ihned." },
      { title: "IPTV Smarters Pro: instalační návody v češtině", desc: "Žádná YouTube videa v angličtině ani zastaralá fóra. Nabízíme aktuální návody krok za krokem v češtině, se snímky obrazovky pro každé zařízení." },
      { title: "IPTV Smarters Pro: pomoc přes WhatsApp 24/7 pro instalaci", desc: "Nefunguje to? Napište nám a náš tým vám na dálku pomůže s instalací IPTV Smarters Pro. Odpověď do 5 minut." },
    ],
  },

  // ── Section 7: How It Works ─────────────────────────────────────────────
  how: {
    eyebrow: "Instalace ve 3 krocích",
    title: "Takto nainstalujete IPTV Smarters Pro s IPTV CZ",
    subtitle: "Postupujte podle těchto 3 kroků a do 5 minut sledujete tisíce kanálů.",
    steps: [
      { step: "01", title: "Stáhněte si IPTV Smarters Pro", desc: "Přejděte do obchodu s aplikacemi svého zařízení (Samsung Smart Hub, LG Content Store, Google Play, App Store nebo Amazon Appstore) a nainstalujte oficiální aplikaci IPTV Smarters Pro." },
      { step: "02", title: "IPTV Smarters Pro: zadejte přihlašovací údaje", desc: "Otevřete aplikaci a zvolte « Login with Xtream Codes » nebo « Load Your Playlist via M3U URL ». Zadejte poskytnuté přihlašovací údaje přesně tak, jak jste je obdrželi e-mailem nebo přes WhatsApp." },
      { step: "03", title: "IPTV Smarters Pro: začněte streamovat", desc: "Po načtení playlisty se zobrazí všechny kanály, EPG i VOD knihovna. Vyberte kanál a začněte sledovat v kvalitě 4K." },
    ],
  },

  // ── Section 8: Device Compatibility ──────────────────────────────────────
  devices: {
    eyebrow: "Podporovaná zařízení",
    title: "IPTV Smarters Pro funguje nejlépe na těchto zařízeních",
    subtitle: "IPTV Smarters Pro je dostupné pro většinu moderních zařízení.",
    deviceGroups: [
      { name: "Smart TV", items: ["Samsung Smart TV (2017+)", "LG webOS (2018+)", "Android TV (Sony, Philips, TCL)", "Hisense VIDAA", "Panasonic"] },
      { name: "Streamovací zařízení", items: ["Amazon Fire TV Stick 4K Max", "Google Chromecast with Google TV", "Nvidia Shield TV Pro", "Formuler Z11", "Dune HD", "MAG 524"] },
      { name: "Mobilní zařízení", items: ["iPhone 12-16 (iOS 15+)", "iPad Pro/Air/Mini (iPadOS)", "Samsung Galaxy S23-25", "Google Pixel 7-9", "OnePlus 12/13", "Xiaomi 14T"] },
      { name: "Ostatní platformy", items: ["PC Windows (přes BlueStacks)", "Mac (přes Android emulátor)", "Linux (přes Android emulátor)", "IPTV Smarters PC Edition"] },
    ],
    ctaText: "Zobrazit kompletní instalační návod pro každé zařízení",
  },

  // ── Section 9: Channels ─────────────────────────────────────────────────
  channels: {
    eyebrow: "Kanály v aplikaci",
    title: "Toto jsou kanály, které sledujete přes IPTV Smarters Pro",
    subtitle: "Přehled nabídky, která se v aplikaci zobrazí po zadání vašich přihlašovacích údajů.",
    channelGroups: [
      { name: "Česká a nizozemská nabídka", items: ["České obecné kanály HD", "České filmové kanály HD", "Nizozemské veřejnoprávní kanály HD", "Nizozemské komerční kanály HD", "Sportovní kanály HD", "Fotbal HD", "Kultura HD", "Komedie HD"] },
      { name: "Filmy a seriály (VOD)", items: ["Nejnovější kinové novinky", "Exkluzivní originály", "Kompletní seriály", "IMDb Top 250", "Dokumenty", "Dětské pořady"] },
      { name: "Mezinárodní sport", items: ["Britský sport", "Sport na vyžádání", "Americký sport", "Mezinárodní fotbal", "Evropský sport", "Africký sport", "Oceánský sport"] },
      { name: "Zprávy a informace", items: ["Mezinárodní zprávy", "Britské zprávy", "Francouzské zprávy", "Zprávy 24/7", "Evropské zprávy", "Arabské zpravodajství"] },
    ],
  },

  // ── Section 10: Pricing ─────────────────────────────────────────────────
  pricing: {
    pillText: "Předplatná",
    title: "Začněte s IPTV Smarters Pro",
    subtitle: "Vyberte si předplatné a okamžitě získejte svůj M3U odkaz a Xtream Codes pro IPTV Smarters Pro.",
  },

  // ── Section 11: Comparison ────────────────────────────────────────────────
  comparison: {
    eyebrow: "Nastavení M3U",
    title: "IPTV Smarters Pro v porovnání s jinými IPTV aplikacemi",
    subtitle: "Proč je IPTV Smarters Pro nejlepší volbou pro vaše IPTV předplatné.",
    rows: [
      { feature: "Snadnost použití", us: "Velmi snadné", them: "Obtížné až průměrné" },
      { feature: "Podporovaná zařízení", us: "Smart TV, Fire Stick, iOS, Android", them: "Omezeno na 1-2 platformy" },
      { feature: "Podpora M3U", us: "Ano, plně", them: "Proměnlivá" },
      { feature: "Xtream Codes API", us: "Ano", them: "Ne vždy" },
      { feature: "Integrace EPG", us: "Plně automatická", them: "Ruční nebo chybí" },
      { feature: "Podpora VOD", us: "Ano, s vyhledáváním", them: "Omezená" },
      { feature: "Více obrazovek", us: "Ano, neomezeně", them: "Omezeno na 1 obrazovku" },
    ],
  },

  // ── Section 12: Testimonials ─────────────────────────────────────────────
  testimonials: {
    eyebrow: "Hodnocení",
    title: "Co uživatelé říkají o IPTV Smarters Pro + IPTV CZ",
    subtitle: "Tisíce uživatelů instalují aplikaci s naší pomocí.",
  },

  // ── Section 13: Security & Reliability ────────────────────────────────────
  security: {
    eyebrow: "Podpora",
    title: "Bezpečné používání IPTV Smarters Pro",
    subtitle: "Staráme se o bezpečnost vašich údajů i vašich zařízení.",
    items: [
      { title: "IPTV Smarters Pro: oficiální aplikace, žádné APK", desc: "IPTV Smarters Pro vždy stahujte z oficiálního obchodu vašeho zařízení. Vyhněte se APK souborům z neznámých zdrojů, které mohou obsahovat malware." },
      { title: "IPTV Smarters Pro: zabezpečené M3U odkazy", desc: "Váš osobní M3U odkaz je jedinečný a neměl by být sdílen. Při podezřelé aktivitě si můžete vyžádat nový odkaz u našeho týmu podpory." },
      { title: "IPTV Smarters Pro: žádná uložená hesla", desc: "Vaše přihlašovací údaje jsou ukládány pouze lokálně na vašem zařízení. Neukládáme žádná hesla ani nesdílíme údaje s třetími stranami." },
      { title: "IPTV Smarters Pro: automatické aktualizace", desc: "Udržujte IPTV Smarters Pro aktuální pro nejlepší zabezpečení a nejnovější funkce. Aktualizace se instalují automaticky přes obchod s aplikacemi." },
    ],
  },

  // ── Section 14: FAQ (exactly 8) ─────────────────────────────────────────
  faq: {
    eyebrow: "FAQ",
    title: "Časté dotazy o IPTV Smarters Pro",
    subtitle: "Odpovědi na nejčastější otázky ohledně instalace a používání.",
    faqs: [
      {
        question: "Co přesně je IPTV Smarters Pro?",
        answer: "IPTV Smarters Pro je oblíbená aplikace, pomocí které můžete sledovat IPTV na různých zařízeních. Aplikace podporuje M3U playlisty a Xtream Codes API. Je dostupná pro Smart TV, Fire TV Stick, iOS, Android a další platformy."
      },
      {
        question: "Jak nainstaluji IPTV Smarters Pro na svou Samsung Smart TV?",
        answer: "Přejděte do Samsung Smart Hub, vyhledejte « IPTV Smarters Pro » v obchodě s aplikacemi a nainstalujte ji. Otevřete aplikaci, zvolte « Login with Xtream Codes » a zadejte přihlašovací údaje. Vaše kanály se automaticky načtou i s programovým přehledem."
      },
      {
        question: "Jaký je rozdíl mezi M3U a Xtream Codes?",
        answer: "M3U je odkaz na playlistu se všemi vašimi kanály. Vložíte URL do aplikace a kanály se načtou. Xtream Codes je metoda přes API, kde zadáte uživatelské jméno, heslo a URL serveru, pro kompletnější zážitek s EPG a VOD."
      },
      {
        question: "Proč IPTV Smarters Pro nefunguje na mém zařízení?",
        answer: "Může to být kvůli zastaralému firmwaru, nedostatečné paměti nebo nekompatibilní verzi systému. Zkontrolujte, zda vaše zařízení podporuje alespoň Android 7.0 nebo iOS 14. U Smart TV musí být aplikace dostupná v oficiálním obchodě."
      },
      {
        question: "Jak přidám své IPTV předplatné do IPTV Smarters Pro?",
        answer: "Otevřete aplikaci, klikněte na « Login » a zvolte « Xtream Codes API » nebo « M3U URL ». Zadejte přihlašovací údaje (URL serveru, uživatelské jméno, heslo nebo M3U odkaz). Po načtení se zobrazí kompletní seznam kanálů s EPG a VOD."
      },
      {
        question: "Jak spustím EPG průvodce v IPTV Smarters Pro?",
        answer: "EPG se automaticky načte po zadání vašich Xtream Codes nebo M3U odkazu. Pokud se přehled nezobrazí, zkontrolujte, zda je EPG URL správná. U IPTV CZ obdržíte správnou EPG URL jako součást svého nastavení."
      },
      {
        question: "Mohu používat IPTV Smarters Pro na více zařízeních současně?",
        answer: "Ano, IPTV Smarters Pro můžete nainstalovat na všechna svá zařízení. V závislosti na vašem předplatném můžete streamovat současně na 1, 2, 3 nebo 4 zařízeních. Aplikace nesynchronizuje oblíbené položky mezi zařízeními."
      },
      {
        question: "Co mám dělat, když se IPTV Smarters Pro stále přerušuje?",
        answer: "Nejprve zkontrolujte internetové připojení (minimálně 25 Mbps pro HD, 50 Mbps pro 4K). Zavřete jiné aplikace náročné na přenosovou kapacitu. Zapněte « Hardware Decoding » v nastavení aplikace. Pokud problém přetrvává, kontaktujte náš tým podpory."
      },
    ],
  },

  // ── Section 15: Internal Linking Hub ──────────────────────────────────────
  internalLinks: {
    eyebrow: "Další stránky nápovědy IPTV",
    title: "IPTV Smarters Pro: zjistěte více o IPTV a našich službách",
    subtitle: "Podívejte se na naše další stránky pro kompletní přehled naší nabídky.",
    links: [LINK.home, LINK.kopen, LINK.abonnement, LINK.aanbieder, LINK.nederland],
  },

  // ── Section 16: Final CTA ────────────────────────────────────────────────
  finalCta: {
    title: "Připraveni nainstalovat IPTV Smarters Pro?",
    description: "Vyberte si předplatné, okamžitě získejte svůj M3U odkaz a Xtream Codes a streamujte tisíce kanálů do 5 minut na svém oblíbeném zařízení.",
  },
};

export default smartersPro;
