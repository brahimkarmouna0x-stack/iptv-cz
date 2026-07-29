import {
  Award,
  ChevronDown,
  Globe2,
  Headphones,
  MessageCircle,
  MonitorPlay,
  Server,
  ShieldCheck,
  Sparkles,
  Tv,
  Users,
  Wallet,
  Zap,
} from "lucide-react";
import { faqSchema } from "@/lib/structured-data";

/**
 * The four brand SEO sections for the Czech-in-NL homepage:
 *   1. Proč zvolit IPTV CZ v Nizozemsku?
 *   2. Funkce našeho prémiového IPTV předplatného
 *   3. Časté dotazy o našem IPTV předplatném (+ FAQPage JSON-LD)
 *   4. Proč si nás vybírají čeští uživatelé v Nizozemsku?
 *
 * Reuses the existing design system (glass cards, france/rouge palette,
 * gradient headings) so the visual identity stays unchanged.
 */

const whyChoose = [
  {
    icon: Tv,
    title: "Více než 31 000 kanálů ve 4K",
    description:
      "České, nizozemské a mezinárodní kanály, filmy a seriály ve 4K a Full HD — nejkompletnější nabídka v Nizozemsku v jednom předplatném.",
  },
  {
    icon: Zap,
    title: "Okamžitá aktivace",
    description:
      "Přihlašovací údaje obdržíte e-mailem během několika minut po platbě. Žádný technik, žádný satelit, žádné čekání.",
  },
  {
    icon: Server,
    title: "Rychlé a stabilní servery",
    description:
      "Infrastruktura s vysokou dostupností v blízkosti Nizozemska zaručuje plynulý 4K stream bez přerušení, i během velkých sportovních akcí.",
  },
  {
    icon: Headphones,
    title: "Česky mluvící podpora 24/7",
    description:
      "Náš tým odpovídá na vaše dotazy dnem i nocí přes WhatsApp, s průměrnou dobou odezvy kratší než 5 minut.",
  },
  {
    icon: Wallet,
    title: "Bez závazků",
    description:
      "Žádná pevná smlouva ani skryté poplatky. Vyberte si dobu trvání, která vám vyhovuje, a přestaňte, kdy chcete.",
  },
  {
    icon: ShieldCheck,
    title: "100% bezpečná platba",
    description:
      "Plaťte přes šifrované připojení pomocí iDEAL, kreditní karty nebo PayPal. Vaše údaje jsou vždy chráněny.",
  },
];

const features = [
  {
    icon: MonitorPlay,
    title: "Kvalita 4K, Full HD & HDR",
    description:
      "Ostrý a detailní obraz na každém zařízení, s automatickým přizpůsobením přenosové rychlosti, aby se předešlo přerušením.",
  },
  {
    icon: Globe2,
    title: "Kanály z více než 190 zemí",
    description:
      "České, arabské, turecké, marocké, anglické a mezinárodní kanály na jednom místě.",
  },
  {
    icon: Sparkles,
    title: "Filmy a seriály na vyžádání",
    description:
      "Více než 140 000 VOD titulů, od nejnovějších premiér po klasiku, dostupných kdykoli budete chtít.",
  },
  {
    icon: Users,
    title: "Až 4 zařízení současně",
    description:
      "Celá rodina sleduje zároveň na Smart TV, telefonu, tabletu, boxu nebo počítači, bez přerušení.",
  },
  {
    icon: Award,
    title: "Programový průvodce (EPG) a catch-up",
    description:
      "Kompletní EPG a zpětné přehrávání TV pro snadné dohledání vašich oblíbených pořadů.",
  },
  {
    icon: Zap,
    title: "Kompatibilní se všemi IPTV aplikacemi",
    description:
      "IPTV Smarters Pro, TiviMate, VLC a mnoho dalších, přes Xtream Codes nebo M3U playlistu.",
  },
];

const faqs = [
  {
    question: "Co je součástí IPTV předplatného u IPTV CZ?",
    answer:
      "Každé předplatné obsahuje více než 31 000 živých kanálů, 140 000+ filmů a seriálů na vyžádání, kvalitu 4K/Full HD, kompletní programový přehled a sportovní i mezinárodní kanály — bez skrytých poplatků.",
  },
  {
    question: "Je aktivace opravdu okamžitá?",
    answer:
      "Ano. Po platbě obdržíte přihlašovací údaje a aktivační odkaz e-mailem během několika minut. Sledovat můžete začít ještě tentýž večer.",
  },
  {
    question: "Na jakých zařízeních mohu sledovat?",
    answer:
      "Na Smart TV (Samsung, LG, Sony), telefonech a tabletech s Androidem/iOS, Amazon Fire TV Stick, Android TV boxech, počítačích Windows a Mac a v oblíbených IPTV aplikacích jako IPTV Smarters Pro, TiviMate a VLC.",
  },
  {
    question: "Je k dispozici zkušební období zdarma?",
    answer:
      "Ano, nabízíme zkušební období zdarma, abyste si mohli otestovat kvalitu a stabilitu ještě před výběrem předplatného. Kontaktujte náš tým přes WhatsApp, abyste ho mohli využít.",
  },
  {
    question: "Je služba dostupná v češtině v Nizozemsku?",
    answer:
      "Rozhodně. IPTV CZ je určena pro Čechy v Nizozemsku: české kanály, rozhraní i zákaznická podpora zcela v češtině, dostupné 24/7.",
  },
  {
    question: "Mohu kdykoli zrušit?",
    answer:
      "Ano. Neexistují žádné závazky ani poplatky za zrušení. Vaše služba zůstává aktivní do konce aktuálního období.",
  },
];

const czechCommunityReasons = [
  {
    icon: Globe2,
    title: "Všechny vaše české kanály",
    description:
      "České veřejnoprávní, obecné, filmové a sportovní kanály a další — najděte českou televizi, ať jste kdekoli v Nizozemsku.",
  },
  {
    icon: MessageCircle,
    title: "100% česky mluvící služba",
    description:
      "Rozhraní, instalační návody i zákaznická podpora zcela v češtině, pro snadný zážitek bez jazykové bariéry.",
  },
  {
    icon: ShieldCheck,
    title: "Spolehlivost a transparentnost",
    description:
      "Stabilní servery, jasné ceny a zkušební období zdarma: klid, který česká komunita v Nizozemsku očekává.",
  },
];

function Eyebrow({
  children,
  tone = "gold",
}: {
  children: React.ReactNode;
  tone?: "gold" | "red";
}) {
  return (
    <span
      className={`inline-block px-4 py-1.5 rounded-full glass text-sm font-bold mb-4 uppercase tracking-wider ${
        tone === "red" ? "text-rouge-400 glow-red" : "text-france-400 glow-gold"
      }`}
    >
      {children}
    </span>
  );
}

function IconCard({
  Icon,
  title,
  description,
}: {
  Icon: typeof Tv;
  title: string;
  description: string;
}) {
  return (
    <div className="glass rounded-3xl p-7 group border border-blanc-50/5 hover:border-france-400/25 transition-all duration-300">
      <div className="w-14 h-14 rounded-2xl bg-linear-to-br from-france-600/25 to-france-400/10 flex items-center justify-center mb-5 border border-france-500/20 group-hover:scale-110 transition-transform duration-300 shadow-lg">
        <Icon size={24} className="text-france-400" aria-hidden="true" />
      </div>
      <h3 className="font-display font-bold text-lg mb-3 text-blanc-50">
        {title}
      </h3>
      <p className="text-blanc-400 text-sm leading-relaxed font-medium">
        {description}
      </p>
    </div>
  );
}

const SeoSections = () => {
  return (
    <>
      {/* FAQPage structured data for the section-3 questions (rich result) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema(faqs)).replace(/</g, "\\u003c"),
        }}
      />

      {/* ── 1 — Waarom kiezen ─────────────────────────────────────────── */}
      <section
        className="py-24 relative overflow-hidden"
        style={{ contentVisibility: "auto", containIntrinsicSize: "auto 760px" }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <Eyebrow>Volba č. 1 v Nizozemsku</Eyebrow>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl mb-4 text-blanc-50">
              Proč zvolit{" "}
              <span className="text-gradient">IPTV CZ</span> v Nizozemsku&nbsp;?
            </h2>
            <p className="text-blanc-400 max-w-2xl mx-auto font-medium">
              Prémiové IPTV předplatné pro Nizozemsko: více kanálů,
              lepší kvalita a česky mluvící služba, za spravedlivou cenu.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChoose.map((item) => (
              <IconCard
                key={item.title}
                Icon={item.icon}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── 2 — Functies ──────────────────────────────────────────── */}
      <section
        className="py-24 relative overflow-hidden bg-black/20"
        style={{ contentVisibility: "auto", containIntrinsicSize: "auto 760px" }}
      >
        <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-blanc-50/10 to-transparent" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <Eyebrow tone="red">Prémiové funkce</Eyebrow>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl mb-4 text-blanc-50">
              Funkce našeho{" "}
              <span className="text-gradient">prémiového IPTV předplatného</span>
            </h2>
            <p className="text-blanc-400 max-w-2xl mx-auto font-medium">
              Vše, co potřebujete pro kompletní a plynulý streamovací
              zážitek bez kompromisů.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((item) => (
              <IconCard
                key={item.title}
                Icon={item.icon}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── 3 — FAQ ──────────────────────────────────────────────────────── */}
      <section
        className="py-24 relative overflow-hidden"
        style={{ contentVisibility: "auto", containIntrinsicSize: "auto 680px" }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl mb-4 text-blanc-50">
              Časté dotazy o našem{" "}
              <span className="text-gradient">IPTV předplatném</span>
            </h2>
            <p className="text-blanc-400 font-medium">
              Odpovědi na nejčastější otázky našich předplatitelů v Nizozemsku.
            </p>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <details
                key={idx}
                className="group animate-slide-up glass rounded-2xl overflow-hidden border border-blanc-50/5 transition-all duration-300 open:border-france-400/30 open:glow-gold"
                style={{ animationDelay: `${0.08 * idx}s` }}
              >
                <summary className="list-none w-full flex items-center justify-between p-6 text-left cursor-pointer">
                  <span className="font-bold text-blanc-50 pr-4">
                    {faq.question}
                  </span>
                  <ChevronDown
                    size={20}
                    className="text-france-400 transition-transform duration-300 shrink-0 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="text-blanc-400 text-sm leading-relaxed font-medium px-6 pb-6">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4 — Proč si nás vybírá česká komunita ───────────────── */}
      <section
        className="py-24 relative overflow-hidden bg-black/20"
        style={{ contentVisibility: "auto", containIntrinsicSize: "auto 620px" }}
      >
        <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-blanc-50/10 to-transparent" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <Eyebrow tone="red">Česká komunita</Eyebrow>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl mb-4 text-blanc-50">
              Proč si čeští uživatelé v Nizozemsku vybírají{" "}
              <span className="text-gradient">právě nás</span>&nbsp;?
            </h2>
            <p className="text-blanc-400 max-w-2xl mx-auto font-medium">
              Česká IPTV, česky mluvící služba a spolehlivost, kterou
              česká komunita v Nizozemsku očekává.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {czechCommunityReasons.map((item) => (
              <IconCard
                key={item.title}
                Icon={item.icon}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default SeoSections;
