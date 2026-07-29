import { CreditCard, Mail, Package, Play } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: Package,
    title: "Vyberte si balíček",
    description:
      "Vyberte si předplatné, které vám vyhovuje — od 1 do 4 současných připojení, s dobou trvání od 1 měsíce.",
    color: "text-france-400",
    gradient: "from-france-600/30 to-france-400/15",
    border: "border-france-500/25",
  },
  {
    step: "02",
    icon: CreditCard,
    title: "Zaplaťte bezpečně",
    description:
      "Dokončete objednávku přes zabezpečenou platební metodu. Vaše osobní údaje jsou vždy chráněny.",
    color: "text-rouge-400",
    gradient: "from-rouge-600/30 to-rouge-500/15",
    border: "border-rouge-500/25",
  },
  {
    step: "03",
    icon: Mail,
    title: "Obdržíte přihlašovací údaje",
    description:
      "Ihned po platbě obdržíte e-mail s vašimi osobními přihlašovacími údaji a přehledným instalačním návodem.",
    color: "text-france-400",
    gradient: "from-france-600/30 to-france-400/15",
    border: "border-france-500/25",
  },
  {
    step: "04",
    icon: Play,
    title: "Začněte sledovat",
    description:
      "Zadejte přihlašovací údaje na svém zařízení a užijte si okamžitě více než 31 000 kanálů, filmů a seriálů v úchvatném 4K.",
    color: "text-rouge-400",
    gradient: "from-rouge-600/30 to-rouge-500/15",
    border: "border-rouge-500/25",
  },
];

const HowItWorks = () => {
  return (
    <section
      id="hoe-werkt-het"
      className="py-24 relative overflow-hidden"
      style={{ contentVisibility: "auto", containIntrinsicSize: "auto 600px" }}
    >
      <div className="absolute inset-x-0 top-0 h-64 bg-linear-to-b from-rouge-500/5 to-transparent pointer-events-none" />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <span className="inline-block px-4 py-1.5 rounded-full glass text-rouge-400 text-sm font-bold mb-4 uppercase tracking-wider glow-red">
            Jak začít
          </span>
          <h2 className="font-display font-bold text-4xl sm:text-5xl mb-4 text-blanc-50">
            Ve 4 krocích <span className="text-gradient">připraveni sledovat</span>
          </h2>
          <p className="text-blanc-400 max-w-2xl mx-auto font-medium">
            Od objednávky ke streamování za méně než 5 minut. Žádné
            technické znalosti nejsou potřeba.
          </p>
        </div>

        <div className="relative">
          <div
            className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-px bg-linear-to-r from-transparent via-blanc-50/10 to-transparent"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="animate-slide-up glass rounded-3xl p-8 text-center group border border-blanc-50/5 hover:border-blanc-50/10 transition-all duration-300"
                  style={{ animationDelay: `${0.12 * idx}s` }}
                >
                  <div className="relative inline-flex mb-6">
                    <div
                      className={`w-16 h-16 rounded-2xl bg-linear-to-br ${item.gradient} flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg border ${item.border}`}
                    >
                      <Icon size={26} className={item.color} aria-hidden="true" />
                    </div>
                    <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-france-500 text-blanc-50 text-[10px] font-black flex items-center justify-center shadow-md">
                      {idx + 1}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-lg mb-3 text-blanc-50">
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
      </div>
    </section>
  );
};

export default HowItWorks;
