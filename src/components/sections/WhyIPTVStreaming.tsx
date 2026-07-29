import {
  BadgeCheck,
  HeadphonesIcon,
  MonitorPlay,
  PackageCheck,
  Server,
  Tv2,
} from "lucide-react";

const reasons = [
  {
    number: "01",
    icon: Tv2,
    title: "IPTV CZ nabízí největší nabídku v Nizozemsku",
    description:
      "S více než 31 000 živými kanály a 140 000+ filmy a seriály nabízí IPTV CZ nejkompletnější balíček IPTV na trhu — od českých a nizozemských kanálů po mezinárodní zpravodajské kanály a velké sportovní akce.",
    color: "text-france-400",
    gradient: "from-france-600/25 to-france-400/10",
    border: "border-france-500/20",
  },
  {
    number: "02",
    icon: Server,
    title: "IPTV CZ garantuje 99,9% dostupnost",
    description:
      "IPTV CZ běží na redundantních serverech s vysokou dostupností, rozmístěných v několika datacentrech. Při výpadku automaticky přepínáme, takže nezmeškáte ani vteřinu.",
    color: "text-rouge-400",
    gradient: "from-rouge-600/25 to-rouge-500/10",
    border: "border-rouge-500/20",
  },
  {
    number: "03",
    icon: MonitorPlay,
    title: "IPTV CZ dodává skutečnou kvalitu 4K",
    description:
      "Žádné kompresní artefakty ani rozpixelované hrany. IPTV CZ streamuje ve skutečném 4K Ultra HD s podporou HDR, takže každý film, seriál i živý zápas je velkolepý.",
    color: "text-france-400",
    gradient: "from-france-600/25 to-france-400/10",
    border: "border-france-500/20",
  },
  {
    number: "04",
    icon: HeadphonesIcon,
    title: "IPTV CZ vám pomůže 24/7 přes WhatsApp",
    description:
      "Náš tým podpory je dostupný dnem i nocí přes WhatsApp, s průměrnou dobou odezvy kratší než 5 minut. IPTV CZ zajišťuje, že vám vždy rychle pomůže.",
    color: "text-rouge-400",
    gradient: "from-rouge-600/25 to-rouge-500/10",
    border: "border-rouge-500/20",
  },
  {
    number: "05",
    icon: BadgeCheck,
    title: "IPTV CZ bez závazků a skrytých poplatků",
    description:
      "Žádná roční smlouva, žádné instalační poplatky, žádné skryté sazby. IPTV CZ funguje s plnou transparentností: platíte jen za to, co používáte, a přestáváte, kdy chcete.",
    color: "text-france-400",
    gradient: "from-france-600/25 to-france-400/10",
    border: "border-france-500/20",
  },
  {
    number: "06",
    icon: PackageCheck,
    title: "IPTV CZ je aktivní ihned po objednávce",
    description:
      "Ihned po platbě obdržíte své osobní přihlašovací údaje e-mailem. Aktivace IPTV CZ trvá v průměru méně než 5 minut — žádné čekání, žádný technik u vás doma.",
    color: "text-rouge-400",
    gradient: "from-rouge-600/25 to-rouge-500/10",
    border: "border-rouge-500/20",
  },
];

const WhyIPTVStreaming = () => {
  return (
    <section
      id="waarom-iptv-streaming"
      className="py-24 relative overflow-hidden"
      style={{ contentVisibility: "auto", containIntrinsicSize: "auto 750px" }}
    >
      <div className="absolute left-0 top-1/3 w-[400px] h-[400px] bg-rouge-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <span className="inline-block px-4 py-1.5 rounded-full glass text-rouge-400 text-sm font-bold mb-4 uppercase tracking-wider glow-red">
            Proč IPTV CZ
          </span>
          <h2 className="font-display font-bold text-4xl sm:text-5xl mb-4 text-blanc-50">
            6 důvodů, proč si vybrat{" "}
            <span className="text-gradient">IPTV CZ</span>
          </h2>
          <p className="text-blanc-400 max-w-2xl mx-auto font-medium">
            IPTV CZ kombinuje bezkonkurenční nabídku kanálů, kvalitu 4K
            a osobní přístup — za pevnou a nízkou cenu.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="animate-slide-up glass rounded-3xl p-7 group border border-blanc-50/5 hover:border-france-400/20 transition-all duration-300"
                style={{ animationDelay: `${0.08 * idx}s` }}
              >
                <div className="flex items-start gap-4 mb-4">
                  <div
                    className={`w-12 h-12 rounded-2xl bg-linear-to-br ${item.gradient} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300 border ${item.border}`}
                  >
                    <Icon size={22} className={item.color} aria-hidden="true" />
                  </div>
                  <span className="text-4xl font-black text-blanc-50/8 leading-none mt-1 select-none">
                    {item.number}
                  </span>
                </div>
                <h3 className="font-display font-bold text-lg mb-3 text-blanc-50 leading-snug">
                  {item.title}
                </h3>
                <p className="text-blanc-400 text-sm leading-relaxed font-medium">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyIPTVStreaming;
