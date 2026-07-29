import { BadgeCheck, CreditCard, Info, ShieldCheck } from "lucide-react";

const checklistItems = [
  {
    icon: ShieldCheck,
    title: "Vyberte si ověřeného poskytovatele",
    desc: "Před koupí IPTV vždy zkontrolujte, zda má poskytovatel IPTV ověřené recenze, nabízí česky mluvící podporu a přijímá bezpečné platební metody jako iDEAL.",
    color: "text-france-400",
    gradient: "from-france-600/25 to-france-400/10",
    border: "border-france-500/20",
  },
  {
    icon: Info,
    title: "Porovnejte nabídku kanálů",
    desc: "Ne všechny balíčky IPTV obsahují stejné kanály. Zkontrolujte, zda jsou v ceně české a nizozemské kanály, sportovní kanály a vaše oblíbené mezinárodní kanály.",
    color: "text-rouge-400",
    gradient: "from-rouge-600/25 to-rouge-500/10",
    border: "border-rouge-500/20",
  },
  {
    icon: CreditCard,
    title: "Sledujte celkovou cenu",
    desc: "Porovnávejte nákup IPTV podle měsíční ceny, ne jen podle vstupní ceny. Sledujte aktivační poplatky, jednorázové náklady a to, co se požaduje při prodloužení. IPTV CZ vždy uplatňuje transparentní ceny.",
    color: "text-france-400",
    gradient: "from-france-600/25 to-france-400/10",
    border: "border-france-500/20",
  },
  {
    icon: BadgeCheck,
    title: "Vždy nejprve vyzkoušejte zkušební období",
    desc: "Seriózní poskytovatel IPTV nabízí zkušební období zdarma. Vyzkoušejte kvalitu obrazu, stabilitu ve špičce a snadnost používání ještě před koupí kompletního balíčku.",
    color: "text-rouge-400",
    gradient: "from-rouge-600/25 to-rouge-500/10",
    border: "border-rouge-500/20",
  },
];

export function IptvKopenChecklist() {
  return (
    <section
      className="py-24 relative overflow-hidden"
      style={{ contentVisibility: "auto", containIntrinsicSize: "auto 600px" }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <span className="inline-block px-4 py-1.5 rounded-full glass text-france-400 text-sm font-bold mb-4 uppercase tracking-wider glow-gold">
            Kontrolní seznam pro nákup IPTV
          </span>
          <h2 className="font-display font-bold text-4xl sm:text-5xl mb-4 text-blanc-50">
            Na co si dát pozor při{" "}
            <span className="text-gradient">koupi IPTV</span>?
          </h2>
          <p className="text-blanc-400 max-w-2xl mx-auto font-medium">
            Vyhněte se zklamání: toto jsou čtyři body, které každý chytrý
            kupující zkontroluje před koupí IPTV.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {checklistItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="animate-slide-up glass rounded-3xl p-7 group border border-blanc-50/5 hover:border-france-400/20 transition-all duration-300 flex gap-5"
                style={{ animationDelay: `${0.1 * idx}s` }}
              >
                <div
                  className={`w-12 h-12 rounded-2xl bg-linear-to-br ${item.gradient} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300 border ${item.border}`}
                >
                  <Icon size={22} className={item.color} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg mb-2 text-blanc-50">
                    {item.title}
                  </h3>
                  <p className="text-blanc-400 text-sm leading-relaxed font-medium">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const kopenFaqs = [
  {
    q: "Mohu koupit IPTV bez roční smlouvy?",
    a: "Ano. U IPTV CZ si vyberete dobu trvání — už od 1 měsíce. Platíte jen za požadované období, bez vázání na roční smlouvu. Čím delší doba trvání, tím nižší měsíční cena.",
  },
  {
    q: "Co potřebuji ke koupi a používání IPTV?",
    a: "Potřebujete stabilní internetové připojení (minimálně 10 Mbps pro HD) a kompatibilní zařízení: Smart TV, telefon, tablet, Fire TV Stick nebo počítač. Nastavení aplikace trvá méně než 5 minut.",
  },
  {
    q: "Je bezpečné koupit IPTV u IPTV CZ?",
    a: "Rozhodně. Vaše platba probíhá přes zabezpečená SSL připojení s iDEAL, PayPal nebo kreditní kartou. Vaše údaje nikdy nesdílíme s třetími stranami. Splňujeme GDPR (evropskou legislativu o ochraně osobních údajů).",
  },
];

export function IptvKopenFaq() {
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
              Koupit IPTV — dotazy
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl mb-3 text-blanc-50">
              Máte další otázky ohledně{" "}
              <span className="text-gradient">koupě IPTV</span>?
            </h2>
          </div>
          <div className="space-y-4">
            {kopenFaqs.map((item, idx) => (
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
