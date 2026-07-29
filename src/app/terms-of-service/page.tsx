import type { Metadata } from "next";
import { Info, MessageCircle } from "lucide-react";
import { getPhoneNumber, whatsappUrl } from "@/lib/settings";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Obchodní podmínky pro IPTV předplatné",
  description:
    "Přečtěte si obchodní podmínky IPTV CZ pro vaše IPTV předplatné. Jasná pravidla o používání, platbě a záruce.",
  path: "/terms-of-service",
});

const TermsOfServicePage = async () => {
  const phone = await getPhoneNumber();
  const whatsapp = phone ? whatsappUrl(phone) : "#";
  return (
    <main className="pt-28 sm:pt-32 pb-20 sm:pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16 animate-fade-in">
          <span className="inline-block px-4 py-1.5 rounded-full glass text-rouge-400 text-sm font-bold mb-4 uppercase tracking-wider glow-red">
            Právní informace
          </span>
          <h1 className="font-display font-black text-4xl sm:text-6xl mb-6 text-blanc-50 leading-tight">
            <span className="text-gradient">Obchodní</span> podmínky
          </h1>
          <p className="text-blanc-400 text-lg">
            Naposledy aktualizováno: 6. května 2026
          </p>
        </div>

        <div className="glass rounded-2xl p-5 sm:p-8 lg:p-12 space-y-10 sm:space-y-12 animate-slide-up">
          <section>
            <h2 className="text-2xl font-bold text-blanc-50 mb-4">1. Přijetí podmínek</h2>
            <p className="text-blanc-300 leading-relaxed">
              Návštěvou nebo používáním IPTV CZ přijímáte tyto obchodní podmínky. Pokud nepřijímáte všechny podmínky, nesmíte službu používat.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-blanc-50 mb-4">2. Popis služby</h2>
            <p className="text-blanc-300 leading-relaxed">
              IPTV CZ poskytuje službu IPTV předplatného, díky které mají uživatelé přístup k živým TV kanálům a obsahu na vyžádání přes internet. Dostupnost obsahu se může podle regionu lišit a měnit.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-blanc-50 mb-4">3. Povinnosti uživatele</h2>
            <ul className="space-y-4">
              {[
                "Pro používání této služby musíte být starší 18 let.",
                "Jste odpovědní za důvěrnost svého účtu.",
                "Služba je určena výhradně pro osobní a nekomerční použití.",
                "Nabízený obsah nesmíte vysílat ani zveřejňovat.",
                "Předplatné je platné pouze pro uvedený počet připojení zařízení."
              ].map((item, index) => (
                <li key={index} className="flex gap-3 text-blanc-300">
                  <Info
                    className="mt-1 h-5 w-5 shrink-0 text-rouge-500"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-blanc-50 mb-4">4. Platby a vrácení peněz</h2>
            <p className="text-blanc-300 leading-relaxed">
              Předplatná se platí předem na opakující se bázi. Všechny platby jsou nevratné, pokud zákon nestanoví jinak nebo pokud naše zásady vracení peněz nestanoví jinak. Vyhrazujeme si právo kdykoli změnit naše ceny s předchozím oznámením.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-blanc-50 mb-4">5. Omezení odpovědnosti</h2>
            <p className="text-blanc-300 leading-relaxed">
              IPTV CZ nenese odpovědnost za nepřímé, náhodné, zvláštní nebo následné škody vyplývající z používání nebo nemožnosti používat službu.
            </p>
          </section>

          <section className="pt-8 border-t border-blanc-50/10 text-center">
            <p className="text-blanc-400 mb-6 font-medium">
              Máte dotaz ohledně našich podmínek?
            </p>
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full glass text-blanc-50 font-bold hover:bg-blanc-50/10 transition-all border border-blanc-50/10"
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

export default TermsOfServicePage;
