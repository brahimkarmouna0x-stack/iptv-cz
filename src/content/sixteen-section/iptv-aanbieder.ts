import type { SixteenSectionContent } from "./types";

const LINK = {
  home: { label: "Domů IPTV CZ", href: "/", description: "Nejlepší IPTV předplatné v Nizozemsku s 31 000+ kanály." },
  kopen: { label: "Koupit IPTV", href: "/iptv-kopen", description: "Koupit IPTV s bezpečnou platbou, okamžitou aktivací a zkušebním obdobím zdarma." },
  abonnement: { label: "IPTV Předplatné", href: "/iptv-abonnement", description: "Porovnejte IPTV předplatná s flexibilní dobou trvání." },
  nederland: { label: "IPTV Nizozemsko", href: "/iptv-nederland", description: "Vše o IPTV v Nizozemsku: kanály, sport a instalace." },
  smarters: { label: "IPTV Smarters Pro", href: "/iptv-smarters-pro", description: "Instalační návod pro IPTV Smarters Pro na jakémkoli zařízení." },
};

const aanbieder: SixteenSectionContent = {
  slug: "iptv-aanbieder",
  path: "/iptv-aanbieder",
  meta: {
    title: "IPTV Poskytovatel ✓ Nejlepší Poskytovatel IPTV Nizozemsko 2026",
    description: "Hledáte nejlepšího poskytovatele IPTV v Nizozemsku? Porovnejte všechny poskytovatele, ceny a služby. IPTV CZ dosahuje hodnocení 4,9/5. Zjistěte proč.",
    h1: "Nejlepší poskytovatel IPTV v Nizozemsku – kompletní srovnání",
  },

  // ── Section 1: Hero ─────────────────────────────────────────────────────
  hero: {
    pill: "IPTV Poskytovatel · Porovnejte a vyberte",
    title: "IPTV Poskytovatel: který poskytovatel IPTV je pro vás nejlepší?",
    subtitle: "Trh s IPTV v Nizozemsku rychle roste. Ale ne všichni poskytovatelé nabízejí stejnou kvalitu. Zjistěte, na co si dát pozor, a udělejte informované rozhodnutí.",
    bg: "/images/hero-bg.webp",
    ctaPrimary: "Porovnat všechny poskytovatele",
    ctaPrimaryHref: "#pakketten",
    ctaSecondary: "Vyzkoušet nejlepšího",
    ctaSecondaryHref: "#pakketten",
  },

  // ── Section 2: Trust bar ────────────────────────────────────────────────
  trustBar: {
    items: [
      { label: "hodnocení na Google", value: "4,9/5" },
      { label: "aktivních připojení", value: "10 000+" },
      { label: "dostupnost serverů", value: "99,9 %" },
      { label: "česky mluvící podpora", value: "24/7" },
    ],
  },

  // ── Section 3: Problem ──────────────────────────────────────────────────
  problem: {
    eyebrow: "Problém s poskytovateli IPTV",
    title: "Proč mnoho poskytovatelů IPTV nesplňuje vaše očekávání",
    subtitle: "Výběr poskytovatele IPTV určuje celý váš zážitek ze sledování. Toto jsou nejčastější úskalí.",
    pains: [
      { title: "IPTV Poskytovatel: přetížené servery a špatný výkon", desc: "Mnoho poskytovatelů IPTV používá levné sdílené servery v zahraničí. Výsledek: dlouhé doby načítání, výpadky ve špičce a špatná kvalita obrazu." },
      { title: "IPTV Poskytovatel: chybějící nebo pomalá zákaznická podpora", desc: "Při problémech často můžete jen poslat e-mail a čekat dny na odpověď. Žádné telefonní číslo, žádná podpora přes WhatsApp, žádná pomoc v češtině." },
      { title: "IPTV Poskytovatel: nespolehlivé platební systémy", desc: "Někteří poskytovatelé žádají o platbu v kryptoměně, převod na zahraniční účet, nebo nenabízí žádné známé platební metody. Vaše peníze nejsou v bezpečí." },
      { title: "IPTV Poskytovatel: kanály, které nefungují", desc: "Nic není frustrujícejší než platit za službu, jejíž kanály jsou offline nebo mají špatnou kvalitu. Bez dobré zákaznické podpory jste na to sami." },
    ],
  },

  // ── Section 4: Solution ─────────────────────────────────────────────────
  solution: {
    eyebrow: "Na co si dát pozor?",
    title: "IPTV Poskytovatel: vlastnosti dobrého poskytovatele IPTV",
    subtitle: "Díky tomuto seznamu poznáte profesionálního a spolehlivého poskytovatele IPTV v Nizozemsku.",
    points: [
      { title: "IPTV Poskytovatel: vlastní serverová infrastruktura v blízkosti Nizozemska", desc: "Seriózní poskytovatel IPTV investuje do vlastních serverů v Nizozemsku a Belgii. To zaručuje nejnižší latenci, nejvyšší dostupnost a nejrychlejší přepínání kanálů." },
      { title: "IPTV Poskytovatel: rychlá česky mluvící podpora", desc: "Nejlepší poskytovatelé nabízí podporu v češtině přes WhatsApp, telefon a e-mail. Doba odezvy maximálně 5 minut při výpadcích nebo dotazech." },
      { title: "IPTV Poskytovatel: jasné ceny bez překvapení", desc: "Transparentní ceny bez aktivačních poplatků, poštovného nebo povinných měsíčních příplatků. Co je slíbeno, to je dodrženo." },
      { title: "IPTV Poskytovatel: ověřené recenze a spokojení zákazníci", desc: "Spolehlivý poskytovatel IPTV má pozitivní, nezávisle ověřené recenze na Google, Trustpilotu nebo jiných platformách. Zeptejte se na ně a ověřte si je." },
    ],
  },

  // ── Section 5: Features ─────────────────────────────────────────────────
  features: {
    eyebrow: "Porovnejte poskytovatele",
    title: "Tato kritéria odlišují dobré poskytovatele IPTV od špatných",
    subtitle: "Při porovnávání poskytovatelů IPTV sledujte tyto vlastnosti.",
    features: [
      { title: "IPTV Poskytovatel: stabilita a kvalita streamu", desc: "Dobrý poskytovatel dodává stabilní 4K stream přes vlastní prémiové servery. Vždy se ptejte na umístění serverů, šířku pásma a kapacitu ve špičce." },
      { title: "IPTV Poskytovatel: rozsah nabídky kanálů", desc: "31 000+ kanálů z více než 190 zemí, se zvláštním důrazem na českou a nizozemskou nabídku a živý sport. Nabídka musí být kompletní a aktuální." },
      { title: "IPTV Poskytovatel: podporovaná zařízení", desc: "Profesionální poskytovatel IPTV podporuje téměř všechna zařízení: Smart TV, streamovací boxy, telefony, tablety a počítače. Od Samsungu po Apple TV." },
      { title: "IPTV Poskytovatel: snadná instalace a návody", desc: "Poskytovatel nabízí jasné návody krok za krokem pro každé zařízení. Začít musí být snadné i pro netechnické uživatele." },
      { title: "IPTV Poskytovatel: mnohem víc než živá TV", desc: "Kromě živých kanálů nabízí nejlepší poskytovatel také rozsáhlou VOD knihovnu s filmy a seriály, zpětné přehrávání (catch-up TV) a programový přehled EPG." },
      { title: "IPTV Poskytovatel: zkušební období zdarma jako záruka kvality", desc: "Dobrý poskytovatel IPTV nabízí zkušební období zdarma, abyste si mohli službu vyzkoušet před placeným předplatným. Bez kreditní karty a bez rizika." },
    ],
  },

  // ── Section 6: Why Us ───────────────────────────────────────────────────
  whyUs: {
    eyebrow: "Proč my",
    title: "IPTV Poskytovatel: nejlepší poskytovatel IPTV s hodnocením 4,9/5",
    subtitle: "Toto nás dělá jedinečnými na nizozemském IPTV trhu.",
    reasons: [
      { title: "IPTV Poskytovatel: vlastní servery v Nizozemsku a Belgii", desc: "Ostatní poskytovatelé si pronajímají sdílené servery ve Francii nebo Německu. My máme vlastní servery v Nizozemsku a Belgii, speciálně optimalizované pro IPTV streamování." },
      { title: "IPTV Poskytovatel: oddaná česky mluvící zákaznická podpora", desc: "Na každý dotaz odpovídáme do 5 minut přes WhatsApp. Náš tým tvoří skuteční česky mluvící poradci, žádní chatboti ani automatizované systémy." },
      { title: "IPTV Poskytovatel: vše v ceně, žádné tematické balíčky", desc: "U mnoha poskytovatelů platíte extra za sport, filmy nebo 4K. U IPTV CZ je vše součástí každého předplatného. Jedna pevná cena za kompletní nabídku." },
    ],
  },

  // ── Section 7: How It Works ─────────────────────────────────────────────
  how: {
    eyebrow: "Přejděte ve 3 krocích",
    title: "IPTV Poskytovatel: staňte se zákazníkem nejlepšího poskytovatele IPTV",
    subtitle: "Přechod k lepšímu poskytovateli IPTV je snadný a rychlý.",
    steps: [
      { step: "01", title: "IPTV Poskytovatel: porovnejte a vyberte", desc: "Podívejte se na naše předplatná a porovnejte je s jinými poskytovateli. Sledujte cenu, nabídku, zákaznickou podporu a stabilitu. Uvidíte, že IPTV CZ je lepší ve všech ohledech." },
      { step: "02", title: "IPTV Poskytovatel: přihlaste se přes WhatsApp", desc: "Máte dotazy? Zeptejte se přímo přes WhatsApp. Náš tým vám pomůže s výběrem a zodpoví všechny dotazy ještě před nákupem. Osobní poradenství bez komerčního tlaku." },
      { step: "03", title: "IPTV Poskytovatel: sledujte ihned ve 4K", desc: "Po registraci ihned obdržíte všechny přihlašovací údaje. Stáhněte si aplikaci, zadejte údaje a začněte sledovat. Česky mluvící podpora je připravena pomoci s instalací." },
    ],
  },

  // ── Section 8: Device Compatibility ──────────────────────────────────────
  devices: {
    eyebrow: "Podpora zařízení",
    title: "Každý dobrý poskytovatel IPTV podporuje tato zařízení",
    subtitle: "Zkontrolujte, zda jsou vaše zařízení podporována poskytovatelem IPTV podle vašeho výběru.",
    deviceGroups: [
      { name: "Platformy Smart TV", items: ["Samsung Tizen", "LG webOS", "Android TV / Google TV", "Apple tvOS", "Philips Saphi", "Panasonic My Home Screen"] },
      { name: "Externí streamovací zařízení", items: ["Fire TV Stick Lite/HD/4K", "Google Chromecast", "Nvidia Shield TV", "Apple TV 4K", "Formuler GTV/Z11", "MAG 520/524"] },
      { name: "Chytré telefony a tablety", items: ["iPhone a iPad (iOS)", "Samsung Galaxy (Android)", "Google Pixel", "Huawei řada P", "Tablety Xiaomi", "OnePlus / Oppo"] },
      { name: "Software / aplikace", items: ["TiviMate", "IPTV Smarters Pro", "VLC", "Kodi", "Perfect Player", "IMPlayer"] },
    ],
    ctaText: "Zobrazit instalační návod",
  },

  // ── Section 9: Channels ─────────────────────────────────────────────────
  channels: {
    eyebrow: "Nabídka nejlepšího poskytovatele IPTV",
    title: "IPTV Poskytovatel: co můžete od nabídky očekávat?",
    subtitle: "Jako poskytovatel IPTV s vlastními servery garantujeme tuto nabídku.",
    channelGroups: [
      { name: "Česko a Nizozemsko", items: ["CZ HD obecné kanály", "CZ HD veřejnoprávní kanály", "Cinema HD", "Zábava HD", "NL HD veřejnoprávní kanály", "NL HD regionální kanály", "Sportovní kanály HD", "Dokumenty HD"] },
      { name: "Sport (mezinárodní)", items: ["Britský sport", "Italský a španělský sport", "Mezinárodní fotbal", "Portugalský sport", "Severoamerický sport", "Africký sport", "Oceánský sport"] },
      { name: "Zábava", items: ["Americké seriály", "Fikční kanály", "Komedie", "Sci-fi", "Zábava a celebrity", "Akční kanály", "Thrillerové kanály"] },
      { name: "Dokumenty / kultura", items: ["Historické kanály", "Věda a objevování", "Příroda a zvířata", "Divoká příroda", "Společnost a kultura", "Objevování a příroda", "Cestování"] },
    ],
  },

  // ── Section 10: Pricing ─────────────────────────────────────────────────
  pricing: {
    pillText: "Transparentní ceny",
    title: "IPTV Poskytovatel: ceny nejlepšího poskytovatele IPTV",
    subtitle: "Porovnejte naše ceny s jinými poskytovateli. Rozdíl v kvalitě a ceně uvidíte okamžitě.",
  },

  // ── Section 11: Comparison ────────────────────────────────────────────────
  comparison: {
    eyebrow: "Porovnání poskytovatelů",
    title: "IPTV CZ versus ostatní poskytovatelé IPTV v Nizozemsku",
    subtitle: "Objektivní srovnání mezi nejpoužívanějšími poskytovateli IPTV v Nizozemsku.",
    rows: [
      { feature: "Vlastní servery NL/BE", us: "Ano", them: "Ne, sdílené" },
      { feature: "Česky mluvící podpora", us: "24/7, odezva <5 min", them: "Omezená nebo chybí" },
      { feature: "Zkušební období zdarma", us: "1 hodina, bez karty", them: "Ne" },
      { feature: "4K stream", us: "V ceně", them: "Za příplatek nebo chybí" },
      { feature: "Záruka spokojenosti", us: "Ano", them: "Ne" },
      { feature: "Doba aktivace", us: "<5 minut", them: "1-48 hodin" },
      { feature: "Hodnocení na Google", us: "4,9/5 (1 200+ hodnocení)", them: "Žádné nebo <4,0" },
    ],
  },

  // ── Section 12: Testimonials ─────────────────────────────────────────────
  testimonials: {
    eyebrow: "Zkušenosti",
    title: "IPTV Poskytovatel: proč nás zákazníci považují za nejlepšího poskytovatele IPTV",
    subtitle: "Přečtěte si, co říkají naši zákazníci o IPTV CZ jako poskytovateli IPTV.",
  },

  // ── Section 13: Security & Reliability ────────────────────────────────────
  security: {
    eyebrow: "Bezpečnost na prvním místě",
    title: "Spolehlivý poskytovatel IPTV garantuje vaši bezpečnost",
    subtitle: "Toto jsou bezpečnostní standardy, které dobrý poskytovatel IPTV dodržuje.",
    items: [
      { title: "IPTV Poskytovatel: ochrana proti DDoS útokům", desc: "Naše servery jsou 24/7 chráněny pokročilými firewallovými systémy, které automaticky detekují a odrážejí DDoS útoky. Váš stream zůstává nepřerušený." },
      { title: "IPTV Poskytovatel: bezpečné zpracování plateb", desc: "Používáme výhradně certifikované platební poskytovatele (Mollie, Stripe) s 3D Secure. Údaje o vaší kartě a účtu jsou zpracovávány bezpečně." },
      { title: "IPTV Poskytovatel: dodržování ochrany osobních údajů", desc: "Dodržujeme GDPR a máme aktuální zásady ochrany osobních údajů. Vaše údaje nikdy neprodáváme ani nepoužíváme pro komerční účely." },
      { title: "IPTV Poskytovatel: transparentní obchodní podmínky", desc: "Žádné skryté podmínky. Naše obchodní podmínky jsou jasné a kompletně v češtině. Přesně víte, na čem jste." },
    ],
  },

  // ── Section 14: FAQ (exactly 8) ─────────────────────────────────────────
  faq: {
    eyebrow: "FAQ",
    title: "IPTV Poskytovatel: vaše otázky o poskytovatelích IPTV",
    subtitle: "Odpovědi na nejčastější otázky ohledně výběru poskytovatele IPTV.",
    faqs: [
      {
        question: "Jaký je nejlepší poskytovatel IPTV v Nizozemsku?",
        answer: "Na základě nezávislých recenzí, kvality serverů, zákaznické podpory a poměru ceny a kvality je IPTV CZ považována za nejlepšího poskytovatele IPTV v Nizozemsku. S hodnocením 4,9/5 na Google a vlastními servery v blízkosti Nizozemska dosahujeme lepších výsledků než všichni ostatní poskytovatelé."
      },
      {
        question: "Na co si dát pozor při výběru poskytovatele IPTV?",
        answer: "Sledujte umístění serverů (vlastní servery blízko Nizozemska jsou lepší), zákaznickou podporu (24/7 v češtině), platební metody (iDEAL, kreditní karta, PayPal), zkušební období zdarma, recenze na nezávislých platformách a transparentnost obchodních podmínek."
      },
      {
        question: "Jsou všichni poskytovatelé IPTV stejně spolehliví?",
        answer: "Ne, spolehlivost se výrazně liší. Někteří poskytovatelé používají sdílené servery v zahraničí, což vede k přetížení a výpadkům. Vždy zvolte poskytovatele s vlastními servery blízko Nizozemska, prokazatelnou historií a ověřenými recenzemi od skutečných zákazníků."
      },
      {
        question: "Jak poznáte nespolehlivého poskytovatele IPTV?",
        answer: "Varovnými signály jsou: žádná česky mluvící zákaznická podpora, platba pouze v kryptoměně, žádné recenze na Google/Trustpilotu, žádné zkušební období zdarma, vágně formulované obchodní podmínky a ceny výrazně pod tržní úrovní."
      },
      {
        question: "Nabízí IPTV CZ zkušební období zdarma?",
        answer: "Ano, jako nejlepší poskytovatel IPTV považujeme za důležité, abyste si mohli službu vyzkoušet před uzavřením předplatného. Získáte hodinu zkušebního přístupu zdarma s plným přístupem ke všem kanálům, sportu a VOD. Bez kreditní karty a bez závazků."
      },
      {
        question: "Mohu své předplatné u IPTV CZ změnit?",
        answer: "Ano, kdykoli můžete upgradovat na více zařízení nebo jiné předplatné. Vyřešíme to během několika minut. Změna platebních údajů je také snadná přes váš zákaznický portál."
      },
      {
        question: "Jak rychle je můj účet aktivován po platbě?",
        answer: "U IPTV CZ je váš účet aktivován do 5 minut. Svůj M3U odkaz a Xtream Codes obdržíte ihned e-mailem a přes WhatsApp. To je výrazně rychlejší než průměr 1 až 48 hodin u jiných poskytovatelů IPTV."
      },
      {
        question: "Co se stane, když přejdu k jinému poskytovateli IPTV?",
        answer: "Přechod je jednoduchý. Můžete zrušit své současné předplatné a začít rovnou u nás. Pomůžeme vám s přechodem i instalací. Dokud vaše současné předplatné běží, můžete obě služby používat souběžně pro plynulý přechod."
      },
    ],
  },

  // ── Section 15: Internal Linking Hub ──────────────────────────────────────
  internalLinks: {
    eyebrow: "Více informací",
    title: "IPTV Poskytovatel: prozkoumejte IPTV na našich dalších stránkách",
    subtitle: "Zjistěte více o naší službě, předplatných a instalaci.",
    links: [LINK.home, LINK.kopen, LINK.abonnement, LINK.nederland, LINK.smarters],
  },

  // ── Section 16: Final CTA ────────────────────────────────────────────────
  finalCta: {
    title: "Staňte se zákazníkem nejlepšího poskytovatele IPTV v Nizozemsku",
    description: "Proč se spokojit s méně? Vyberte si IPTV CZ a zažijte ten rozdíl. Hodnocení 4,9/5, vlastní servery a česky mluvící podpora 24/7.",
  },
};

export default aanbieder;
