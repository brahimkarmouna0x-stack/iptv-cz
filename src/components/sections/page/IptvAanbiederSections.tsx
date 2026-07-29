import { BadgeCheck, Globe2, Headphones, Server, ShieldCheck, Zap } from "lucide-react";

const criteria = [
  {
    icon: Server,
    title: "Stabilní servery s vysokou dostupností",
    desc: "Dobrý poskytovatel IPTV pracuje na profesionální serverové infrastruktuře s minimálně 99,5% dostupností. IPTV CZ garantuje 99,9 % díky redundantní architektuře datových center.",
    color: "text-france-400",
    gradient: "from-france-600/25 to-france-400/10",
    border: "border-france-500/20",
  },
  {
    icon: Globe2,
    title: "Rozsáhlá a aktuální nabídka kanálů",
    desc: "Nejlepší poskytovatel IPTV v Nizozemsku nabízí více než 31 000 kanálů, včetně všech českých a nizozemských kanálů, mezinárodního sportu a regionálních kanálů — nabídka, která se denně aktualizuje.",
    color: "text-rouge-400",
    gradient: "from-rouge-600/25 to-rouge-500/10",
    border: "border-rouge-500/20",
  },
  {
    icon: Headphones,
    title: "Česky mluvící zákaznická podpora",
    desc: "Spolehlivý poskytovatel IPTV v Nizozemsku nabízí podporu v češtině, přes WhatsApp nebo chat, s krátkou dobou odezvy. Žádné anglické skripty ani vícedenní čekání.",
    color: "text-france-400",
    gradient: "from-france-600/25 to-france-400/10",
    border: "border-france-500/20",
  },
  {
    icon: ShieldCheck,
    title: "Bezpečné a transparentní platby",
    desc: "Spolehliví poskytovatelé IPTV přijímají iDEAL, PayPal nebo kreditní kartu přes zabezpečené připojení. Žádné nejasné platební prostředky, žádná povinnost platit kryptoměnou nebo převodem.",
    color: "text-rouge-400",
    gradient: "from-rouge-600/25 to-rouge-500/10",
    border: "border-rouge-500/20",
  },
  {
    icon: Zap,
    title: "Kvalita 4K bez přerušení",
    desc: "Prémiový poskytovatel IPTV dodává skutečné 4K UHD streamy s adaptivní přenosovou rychlostí. Žádná ztráta kvality při vytížení — ani během velkých fotbalových zápasů nebo automobilových závodů.",
    color: "text-france-400",
    gradient: "from-france-600/25 to-france-400/10",
    border: "border-france-500/20",
  },
  {
    icon: BadgeCheck,
    title: "Zkušební období zdarma bez rizika",
    desc: "Nejlepší poskytovatelé IPTV podporují svou službu zkušebním obdobím zdarma. Vyzkoušejte všechny kanály a funkce ještě před platbou — seriózní poskytovatel se férového hodnocení nebojí.",
    color: "text-rouge-400",
    gradient: "from-rouge-600/25 to-rouge-500/10",
    border: "border-rouge-500/20",
  },
];

export function IptvAanbiederCriteria() {
  return (
    <section
      className="py-24 relative overflow-hidden"
      style={{ contentVisibility: "auto", containIntrinsicSize: "auto 700px" }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <span className="inline-block px-4 py-1.5 rounded-full glass text-france-400 text-sm font-bold mb-4 uppercase tracking-wider glow-gold">
            Ohodnoťte svého poskytovatele
          </span>
          <h2 className="font-display font-bold text-4xl sm:text-5xl mb-4 text-blanc-50">
            6 kritérií pro nejlepšího{" "}
            <span className="text-gradient">poskytovatele IPTV</span>
          </h2>
          <p className="text-blanc-400 max-w-2xl mx-auto font-medium">
            Použijte tato kritéria k porovnání poskytovatelů IPTV a výběru
            nejspolehlivější volby pro vaši situaci.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {criteria.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="animate-slide-up glass rounded-3xl p-7 group border border-blanc-50/5 hover:border-france-400/20 transition-all duration-300"
                style={{ animationDelay: `${0.08 * idx}s` }}
              >
                <div
                  className={`w-12 h-12 rounded-2xl bg-linear-to-br ${item.gradient} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 border ${item.border}`}
                >
                  <Icon size={22} className={item.color} aria-hidden="true" />
                </div>
                <h3 className="font-display font-bold text-lg mb-3 text-blanc-50">
                  {item.title}
                </h3>
                <p className="text-blanc-400 text-sm leading-relaxed font-medium">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const aanbiederFaqs = [
  {
    q: "Jak vyberu nejlepšího poskytovatele IPTV v Nizozemsku?",
    a: "Porovnejte poskytovatele IPTV podle dostupnosti (minimálně 99 %), nabídky kanálů (31 000+), zákaznické podpory (česky, rychle) a bezpečných plateb. Vždy nejprve vyzkoušejte zkušební období zdarma. IPTV CZ je nejlepší ve všech kritériích.",
  },
  {
    q: "Čím je IPTV CZ lepší než ostatní poskytovatelé?",
    a: "IPTV CZ kombinuje největší nabídku kanálů (31 000+), kvalitu 4K, 99,9% dostupnost a 24/7 podporu přes WhatsApp v češtině — vše za konkurenceschopnou cenu. Žádný jiný poskytovatel nenabízí tento kompletní balíček.",
  },
  {
    q: "Je IPTV CZ legální poskytovatel IPTV?",
    a: "IPTV CZ poskytuje technickou streamovací službu. Konzultujte příslušnou místní legislativu pro vaši situaci. Naše platforma je technicky navržena tak, aby uživatelům poskytla nejlepší zážitek ze sledování.",
  },
];

export function IptvAanbiederFaq() {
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
              IPTV Poskytovatel — dotazy
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl mb-3 text-blanc-50">
              Dotazy o{" "}
              <span className="text-gradient">poskytovateli IPTV</span>
            </h2>
          </div>
          <div className="space-y-4">
            {aanbiederFaqs.map((item, idx) => (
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
