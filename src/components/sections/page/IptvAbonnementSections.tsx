import { MonitorPlay, Tv, Users } from "lucide-react";

const profiles = [
  {
    icon: Tv,
    type: "Individuální",
    subtitle: "1 připojení · 1 zařízení",
    description:
      "Sledujete sami a máte jednu TV nebo jedno zařízení. Základní IPTV předplatné s 1 současným připojením stačí. Máte přístup k 31 000+ kanálům a kompletní VOD knihovně.",
    highlight: "Vhodné pro studenty a jednotlivce",
    color: "text-france-400",
    gradient: "from-france-600/30 to-france-400/15",
    border: "border-france-500/25",
    glow: "hover:border-france-400/35",
  },
  {
    icon: Users,
    type: "Rodina",
    subtitle: "2–4 připojení · více zařízení",
    description:
      "Doma sleduje více lidí najednou na různých zařízeních. Vyberte si IPTV předplatné s 2 až 4 současnými připojeními, aby každý mohl sledovat svůj oblíbený pořad bez přerušení.",
    highlight: "Nejvybíranější IPTV předplatné",
    color: "text-rouge-400",
    gradient: "from-rouge-600/30 to-rouge-500/15",
    border: "border-rouge-500/25",
    glow: "hover:border-rouge-400/35",
  },
  {
    icon: MonitorPlay,
    type: "Sport & Premium",
    subtitle: "Všechny kanály · kvalita 4K",
    description:
      "Nechcete si nechat ujít žádný zápas a sledujete ve 4K Ultra HD. Naše IPTV předplatná obsahují širokou nabídku živých sportovních kanálů, s rozsáhlým pokrytím fotbalu a velkých soutěží.",
    highlight: "Pro milovníky sportu a filmů",
    color: "text-france-400",
    gradient: "from-france-600/30 to-france-400/15",
    border: "border-france-500/25",
    glow: "hover:border-france-400/35",
  },
];

export function IptvAbonnementProfiles() {
  return (
    <section
      className="py-24 relative overflow-hidden"
      style={{ contentVisibility: "auto", containIntrinsicSize: "auto 640px" }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <span className="inline-block px-4 py-1.5 rounded-full glass text-france-400 text-sm font-bold mb-4 uppercase tracking-wider glow-gold">
            Které předplatné je pro vás to pravé?
          </span>
          <h2 className="font-display font-bold text-4xl sm:text-5xl mb-4 text-blanc-50">
            Vyberte si správné{" "}
            <span className="text-gradient">IPTV předplatné</span>
          </h2>
          <p className="text-blanc-400 max-w-2xl mx-auto font-medium">
            Každé IPTV předplatné obsahuje všechny kanály. Jediný rozdíl
            je počet zařízení, která můžete používat současně.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {profiles.map((profile, idx) => {
            const Icon = profile.icon;
            return (
              <div
                key={idx}
                className={`animate-slide-up glass rounded-3xl p-8 group border border-blanc-50/5 ${profile.glow} transition-all duration-300 flex flex-col`}
                style={{ animationDelay: `${0.1 * idx}s` }}
              >
                <div
                  className={`w-14 h-14 rounded-2xl bg-linear-to-br ${profile.gradient} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shadow-lg border ${profile.border}`}
                >
                  <Icon
                    size={24}
                    className={profile.color}
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-display font-bold text-xl mb-1 text-blanc-50">
                  {profile.type}
                </h3>
                <p className="text-xs font-black uppercase tracking-wider text-blanc-500 mb-4">
                  {profile.subtitle}
                </p>
                <p className="text-blanc-400 text-sm leading-relaxed font-medium flex-1 mb-5">
                  {profile.description}
                </p>
                <span
                  className={`inline-block text-[10px] font-black uppercase tracking-wider px-3 py-1.5 rounded-full border ${profile.border} bg-linear-to-br ${profile.gradient} ${profile.color}`}
                >
                  {profile.highlight}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const abonnementFaqs = [
  {
    q: "Co je součástí každého IPTV předplatného?",
    a: "Každé IPTV předplatné u IPTV CZ obsahuje 31 000+ živých kanálů, 140 000+ filmů a seriálů na vyžádání, EPG průvodce, catch-up TV, streamy ve 4K Ultra HD a podporu pro všechny IPTV aplikace. Žádné skryté poplatky za sport nebo další kanály.",
  },
  {
    q: "Mohu své IPTV předplatné kdykoli zrušit?",
    a: "Ano. Neexistuje žádná pevná smlouva. Vyberete si dobu trvání a po jejím konci můžete zastavit nebo prodloužit. Běžící předplatná zůstávají aktivní do konce zaplaceného období. Žádné poplatky za zrušení, žádné složité postupy.",
  },
  {
    q: "Jak dlouho trvá, než je moje IPTV předplatné aktivní?",
    a: "Po platbě obdržíte přihlašovací údaje do 5 minut e-mailem. Žádná ruční aktivace není potřeba. Zadejte údaje do své IPTV aplikace a sledujete ihned — dnem i nocí, včetně víkendů.",
  },
];

export function IptvAbonnementFaq() {
  return (
    <section
      className="py-16 relative overflow-hidden bg-black/20"
      style={{ contentVisibility: "auto", containIntrinsicSize: "auto 420px" }}
    >
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-blanc-50/10 to-transparent" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-block px-4 py-1.5 rounded-full glass text-rouge-400 text-sm font-bold mb-4 uppercase tracking-wider glow-red">
              IPTV Předplatné — dotazy
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl mb-3 text-blanc-50">
              Dotazy o vašem{" "}
              <span className="text-gradient">IPTV předplatném</span>
            </h2>
          </div>
          <div className="space-y-4">
            {abonnementFaqs.map((item, idx) => (
              <details
                key={idx}
                className="group glass rounded-2xl overflow-hidden border border-blanc-50/5 open:border-france-400/30 transition-all duration-300"
              >
                <summary className="list-none flex items-center justify-between p-5 cursor-pointer">
                  <span className="font-bold text-blanc-50 pr-4 text-sm">
                    {item.q}
                  </span>
                  <span className="text-france-400 text-xl shrink-0 group-open:rotate-45 transition-transform duration-300">
                    +
                  </span>
                </summary>
                <p className="text-blanc-400 text-sm leading-relaxed font-medium px-5 pb-5">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
