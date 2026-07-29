import type { Metadata } from "next";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { getPhoneNumber, whatsappUrl } from "@/lib/settings";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Zásady ochrany osobních údajů — Ochrana vašich údajů",
  description:
    "Přečtěte si zásady ochrany osobních údajů IPTV CZ: jaké údaje shromažďujeme, jak je používáme a jak chráníme vaše soukromí v souladu s GDPR.",
  path: "/privacy-policy",
  noIndex: false,
});

const PrivacyPolicyPage = async () => {
  const phone = await getPhoneNumber();
  const whatsapp = phone ? whatsappUrl(phone) : "#";
  return (
    <main className="pt-28 sm:pt-32 pb-20 sm:pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16 animate-fade-in">
          <span className="inline-block px-4 py-1.5 rounded-full glass text-france-400 text-sm font-bold mb-4 uppercase tracking-wider glow-gold">
            Právní informace
          </span>
          <h1 className="font-display font-black text-4xl sm:text-6xl mb-6 text-blanc-50 leading-tight">
            <span className="text-gradient">Zásady ochrany</span> osobních údajů
          </h1>
          <p className="text-blanc-400 text-lg">
            Naposledy aktualizováno: 6. května 2026
          </p>
        </div>

        <div className="glass rounded-2xl p-5 sm:p-8 lg:p-12 space-y-10 sm:space-y-12 animate-slide-up">
          <section>
            <h2 className="text-2xl font-bold text-blanc-50 mb-4">Úvod</h2>
            <p className="text-blanc-300 leading-relaxed">
              U IPTV CZ bereme vaše soukromí vážně. Tyto zásady ochrany osobních údajů vysvětlují, jak shromažďujeme, používáme a chráníme vaše osobní údaje, když využíváte naše IPTV služby. Používáním IPTV CZ souhlasíte s podmínkami tohoto dokumentu.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-blanc-50 mb-4">Jaké údaje shromažďujeme</h2>
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-blanc-50/5 border border-blanc-50/10">
                <h3 className="text-france-500 font-bold mb-2">Osobní údaje</h3>
                <p className="text-blanc-400 text-sm">
                  Zahrnuje vaše jméno, e-mailovou adresu a fakturační údaje používané během objednávkového procesu.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-blanc-50/5 border border-blanc-50/10">
                <h3 className="text-rouge-500 font-bold mb-2">Údaje o používání</h3>
                <p className="text-blanc-400 text-sm">
                  Shromažďujeme informace o tom, jak používáte naši službu, včetně typu zařízení a vašich streamovacích preferencí.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-blanc-50 mb-4">Jak vaše údaje používáme</h2>
            <ul className="space-y-4">
              {[
                "K poskytování a údržbě naší služby",
                "Ke zpracování vašich plateb a správě předplatných",
                "K informování o změnách v naší službě",
                "K poskytování zákaznické podpory a technické pomoci",
                "Ke shromažďování analýz a užitečných informací pro zlepšení naší služby"
              ].map((item, index) => (
                <li key={index} className="flex gap-3 text-blanc-300">
                  <CheckCircle2
                    className="mt-1 h-5 w-5 shrink-0 text-france-500"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-blanc-50 mb-4">Zabezpečení údajů</h2>
            <p className="text-blanc-300 leading-relaxed">
              Uplatňujeme standardní bezpečnostní opatření k zajištění ochrany vašich osobních údajů. Všechny platební transakce probíhají přes zabezpečené platební portály a nejsou ukládány na našich serverech. K ochraně vašich údajů během přenosu používáme šifrování (SSL).
            </p>
          </section>

          <section className="pt-8 border-t border-blanc-50/10 text-center">
            <p className="text-blanc-400 mb-6 font-medium">
              Máte dotazy k našim zásadám ochrany osobních údajů?
            </p>
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-rouge-500 text-blanc-50 font-bold hover:bg-rouge-600 hover:-translate-y-0.5 transition-all glow-red"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              Napsat na WhatsApp
            </a>
          </section>
        </div>
      </div>
    </main>
  );
};

export default PrivacyPolicyPage;
