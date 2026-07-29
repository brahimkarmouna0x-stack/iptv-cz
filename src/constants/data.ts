import { Link } from ".";
import {
  getIptvGermanPath,
  IPTV_GERMAN_PAGES,
} from "@/content/iptv-german-pages";

export const NAV_LINKS: Link[] = [
  {
    label: "IPTV CZ",
    href: "/",
  },
  {
    label: "Ceník",
    href: "#prijzen",
  },
  {
    label: "Koupit IPTV",
    href: "/iptv-kopen",
  },
  {
    label: "Předplatné",
    href: "/iptv-abonnement",
  },
  {
    label: "Poskytovatel",
    href: "/iptv-aanbieder",
  },
  {
    label: "IPTV Nizozemsko",
    href: "/iptv-nederland",
  },
  {
    label: "IPTV Smarters Pro",
    href: "/iptv-smarters-pro",
  },
  {
    label: "Kontakt",
    href: "/support/contact",
  },
];
export const productsFooterLinks: Link[] = [
  {
    label: "Výhody",
    href: "/#voordelen",
  },
  {
    label: "Ceník",
    href: "/#prijzen",
  },
  {
    label: "Kanály",
    href: "/#kanalen",
  },
  {
    label: "Balíčky",
    href: "/#pakketten",
  },
];

export const supportFooterLinks: Link[] = [
  {
    label: "Centrum nápovědy",
    href: "/support",
  },
  {
    label: "Instalační návody",
    href: "/support/guides",
  },
  {
    label: "Kontakt",
    href: "/support/contact",
  },
  {
    label: "Stav systému",
    href: "/support/status",
  },
  {
    label: "O nás",
    href: "/over-ons",
  },
];

export const categories = [
  {
    name: "Sport",
    count: "Stovky sportovních kanálů",
    image:
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1200&q=80&auto=format&fit=crop",
  },
  {
    name: "Filmy",
    count: "Tisíce filmů",
    image:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1200&q=82&auto=format&fit=crop&crop=entropy",
  },
  {
    name: "Seriály",
    count: "Tisíce seriálů",
    image:
      "https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?w=1200&q=82&auto=format&fit=crop&crop=entropy",
  },
  {
    name: "Dokumenty",
    count: "Velký výběr",
    image:
      "https://images.unsplash.com/photo-1593784991095-a205069470b6?w=1200&q=82&auto=format&fit=crop&crop=entropy",
  },
  {
    name: "Dětské kanály",
    count: "Bezpečné a pestré",
    image:
      "https://images.unsplash.com/photo-1607453998774-d533f65dac99?w=1200&q=82&auto=format&fit=crop&crop=entropy",
  },
  {
    name: "Mezinárodní kanály",
    count: "190+ zemí",
    image:
      "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=1200&q=82&auto=format&fit=crop&crop=entropy",
  },
];

export const features = [
  {
    title: "Ultra HD 4K streaming",
    description:
      "Ostrozraké rozlišení 4K s podporou HDR. Užijte si každý záběr v ohromujících detailech.",
    icon: "tv",
    color: "text-france-400",
    gradient: "from-france-600/30 to-france-400/15",
    hoverBorder: "hover:border-france-500/40",
  },
  {
    title: "Bleskově rychlé servery",
    description:
      "Celosvětová CDN síť s dostupností 99,9 %. Obsah se streamuje z nejbližšího serveru.",
    icon: "server",
    color: "text-rouge-400",
    gradient: "from-rouge-600/30 to-rouge-500/15",
    hoverBorder: "hover:border-rouge-500/40",
  },
  {
    title: "Žádná přerušení",
    description:
      "Adaptivní streamovací technologie zajišťuje plynulé přehrávání i při pomalejším internetovém připojení.",
    icon: "bolt",
    color: "text-france-400",
    gradient: "from-france-600/30 to-france-400/15",
    hoverBorder: "hover:border-france-500/40",
  },
  {
    title: "Více zařízení",
    description:
      "Sledujte na Smart TV, telefonu, tabletu nebo notebooku. Bezproblémová synchronizace mezi všemi vašimi zařízeními.",
    icon: "mobile",
    color: "text-rouge-400",
    gradient: "from-rouge-600/30 to-rouge-500/15",
    hoverBorder: "hover:border-rouge-500/40",
  },
  {
    title: "Kanály z celého světa",
    description:
      "Přístup k obsahu z více než 190 zemí. Lokální i mezinárodní kanály na jednom místě.",
    icon: "globe",
    color: "text-france-400",
    gradient: "from-france-600/30 to-france-400/15",
    hoverBorder: "hover:border-france-500/40",
  },
  {
    title: "Zákaznická podpora 24/7",
    description:
      "Odborná podpora ve dne v noci. Průměrná doba odezvy kratší než 5 minut.",
    icon: "headset",
    color: "text-rouge-400",
    gradient: "from-rouge-600/30 to-rouge-500/15",
    hoverBorder: "hover:border-rouge-500/40",
  },
];

export const faqs = [
  {
    question: "Co přesně je IPTV předplatné?",
    answer:
      "IPTV předplatné (Internet Protocol Television) vám poskytuje přístup k živým TV kanálům, filmům a seriálům přes internetové připojení, místo tradičního kabelu nebo satelitu. S IPTV CZ sledujete na jakémkoli zařízení, ať jste kdekoli, s více než 31 000 kanály a rozsáhlou VOD knihovnou ve 4K.",
  },
  {
    question: "Jaká zařízení jsou podporována?",
    answer:
      "IPTV CZ funguje na téměř každém moderním zařízení: Smart TV (Samsung, LG, Sony), Android telefonech a tabletech, iPhone a iPad, počítačích s Windows a Mac, Amazon Fire TV Stick, Android TV boxech, Chromecastu a zařízeních MAG. Podporujeme také oblíbené IPTV aplikace jako IPTV Smarters Pro, TiviMate a VLC.",
  },
  {
    question: "Jak nastavím své IPTV předplatné?",
    answer:
      "Instalace trvá méně než 5 minut. Po objednávce okamžitě obdržíte e-mail s URL adresou vaší M3U playlisty a přihlašovacími údaji Xtream Codes API. Tyto údaje zadáte do své oblíbené IPTV aplikace a můžete ihned sledovat. Náš tým podpory vás instalací provede 24/7.",
  },
  {
    question: "Je k dispozici zkušební období zdarma?",
    answer:
      "Ano! Nabízíme zkušební období IPTV zdarma, abyste si mohli naši službu vyzkoušet ještě před rozhodnutím. Zkušební období zahrnuje plný přístup ke všem kanálům a VOD obsahu. O zkušební období zdarma požádejte náš tým podpory přes WhatsApp.",
  },
  {
    question: "Mohu sledovat na více zařízeních současně?",
    answer:
      "Ano! V závislosti na vašem předplatném můžete streamovat současně na 1 až 4 zařízeních. Celá rodina tak může sledovat různé pořady na různých zařízeních zároveň, bez přerušení.",
  },
  {
    question: "Jakou rychlost internetu potřebuji pro IPTV?",
    answer:
      "Pro optimální streamování doporučujeme: SD kvalita (10 Mbps), HD kvalita (15 Mbps) a 4K Ultra HD (25 Mbps). Naše adaptivní streamovací technologie automaticky přizpůsobí kvalitu vašemu připojení, aby nedocházelo k přerušením.",
  },
  {
    question: "Jaký je nejlepší poskytovatel IPTV v Nizozemsku?",
    answer:
      "Nejlepší poskytovatel IPTV nabízí stabilní připojení, kvalitu 4K, širokou nabídku nizozemských, českých a mezinárodních kanálů, rychlé servery a spolehlivou zákaznickou podporu 24/7. IPTV CZ toto vše kombinuje s konkurenceschopnými cenami a zkušebním obdobím zdarma, díky čemuž patříme mezi nejlepší prémiové poskytovatele IPTV pro Čechy v Nizozemsku.",
  },
  {
    question: "Je IPTV legální v Nizozemsku?",
    answer:
      "IPTV je technologie pro distribuci televize přes internet. Legálnost dané služby závisí na tom, zda vlastní příslušná vysílací práva. Doporučujeme vždy zvolit službu, která má potřebná práva, a ověřit si místní právní předpisy platné pro vaši situaci.",
  },
  {
    question: "Jaké kanály jsou k dispozici?",
    answer:
      "Naše nabídka zahrnuje širokou škálu oblíbených nizozemských kanálů (veřejnoprávních, soukromých, zábavních i sportovních) a také mnoho českých kanálů (obecných, veřejnoprávních, filmových a sportovních). Kromě toho máte přístup k tisícům mezinárodních kanálů z více než 190 zemí. Dostupná nabídka se může lišit podle regionu.",
  },
  {
    question: "Mohu přes IPTV sledovat živý sport?",
    answer:
      "Naše balíčky nabízí širokou škálu kanálů s živým sportem: fotbal, motorsport, tenis a mnoho dalších sportů, v HD i 4K. Nabídka kanálů se může podle regionu lišit a měnit.",
  },
  {
    question: "Jaký je rozdíl mezi IPTV a tradiční kabelovou televizí?",
    answer:
      "U tradiční kabelové televize platíte pevnou částku přes koaxiální kabel nebo satelit. IPTV streamuje obsah přes internet, díky čemuž získáte mnohem více kanálů, filmů a seriálů za nižší cenu, bez dlouhodobého závazku a s možností použití na všech vašich zařízeních.",
  },
  {
    question: "Jak si objednám IPTV předplatné?",
    answer:
      "Jednoduše si vyberete balíček na naší stránce s ceníkem, zvolíte počet zařízení a délku předplatného a dokončíte objednávku. Své přihlašovací údaje poté obdržíte e-mailem. IPTV předplatné u IPTV CZ objednáte za pár minut.",
  },
  {
    question: "Jaký IPTV přehrávač nebo aplikaci doporučujete?",
    answer:
      "Mezi oblíbené IPTV přehrávače patří IPTV Smarters Pro, TiviMate a VLC. Na Fire TV Stick funguje výborně IPTV Smarters Pro, zatímco na Android TV je oblíbenější TiviMate. Ke každé aplikaci poskytujeme přehledný návod.",
  },
  {
    question: "Podporujete streamování ve 4K a 8K?",
    answer:
      "Ano. Velká část naší nabídky je dostupná ve 4K Ultra HD s HDR a vybraný obsah dokonce v 8K. Pro 4K doporučujeme minimální rychlost internetu 25 Mbps pro plynulý zážitek bez přerušení.",
  },
  {
    question: "Je IPTV CZ levné IPTV předplatné?",
    answer:
      "Nabízíme prémiové IPTV za konkurenceschopné ceny. Čím delší zvolíte období předplatného, tím nižší jsou měsíční náklady. Nabízíme tak jedno z nejvýhodnějších a nejspolehlivějších IPTV předplatných pro Čechy v Nizozemsku, bez kompromisů v kvalitě.",
  },
  {
    question: "Jak porovnám různá IPTV předplatná?",
    answer:
      "Při porovnávání IPTV předplatných sledujte kvalitu obrazu (HD/4K), počet kanálů, stabilitu serverů, počet současných připojení, zákaznickou podporu a cenu. Na naší stránce s ceníkem máte vše přehledně vedle sebe.",
  },
  {
    question: "Funguje IPTV i s VPN?",
    answer:
      "Ano, naše služba funguje s VPN bez problémů. VPN se může hodit zejména tehdy, když váš poskytovatel internetu omezuje určité streamy. Kvalita streamování se může mírně lišit v závislosti na zvoleném VPN serveru.",
  },
  {
    question: "Mám přístup i k filmům a seriálům na vyžádání (VOD)?",
    answer:
      "Samozřejmě. Kromě živého vysílání máte přístup k rozsáhlé VOD knihovně s filmy a seriály, včetně nejnovějších titulů. Sledujte, kdy se vám to hodí, s titulky, pokud jsou k dispozici.",
  },
  {
    question: "Co se stane, když kanál nefunguje?",
    answer:
      "Naše servery jsou monitorovány 24/7 a problémy jsou obvykle vyřešeny během několika minut. Pokud kanál přesto nefunguje, kontaktujte nás přes WhatsApp nebo e-mail — náš tým podpory je k dispozici dnem i nocí.",
  },
  {
    question: "Je moje platba bezpečná?",
    answer:
      "Všechny platby probíhají přes zabezpečené připojení. S vašimi údaji zacházíme pečlivě a nikdy je nesdílíme s třetími stranami. Více informací o ochraně vašich údajů najdete v našich zásadách ochrany osobních údajů.",
  },
  {
    question: "Mohu své IPTV předplatné prodloužit nebo upgradovat?",
    answer:
      "Ano, své předplatné můžete kdykoli prodloužit nebo upgradovat na více zařízení či delší období. Kontaktujte náš tým podpory a změnu zařídíme bez přerušení vaší služby.",
  },
  {
    question: "Jak zruším své předplatné?",
    answer:
      "Předplatné můžete kdykoli zrušit kontaktováním našeho týmu podpory. Neexistují žádné poplatky za zrušení ani skryté náklady. Vaše služba zůstane aktivní do konce aktuálního fakturačního období.",
  },
];
export const FOOTER_PAGES: Link[] = IPTV_GERMAN_PAGES.map((page) => ({
  label: page.keyword.toLowerCase(),
  href: getIptvGermanPath(page.slug),
}));
