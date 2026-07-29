import type { Metadata } from "next";
import { getPhoneNumber, whatsappUrl } from "@/lib/settings";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Zásady používání cookies — Transparentní používání cookies",
  description:
    "Zjistěte, jak IPTV CZ používá cookies pro nezbytné funkce, analýzy a preference. Zásady používání cookies v souladu s GDPR.",
  path: "/cookie-policy",
});

const CookiePolicyPage = async () => {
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
            Zásady používání cookies
          </h1>
          <p className="text-blanc-400 text-lg">
            Naposledy aktualizováno: 6. května 2026
          </p>
        </div>

        <div className="glass rounded-2xl p-5 sm:p-8 lg:p-12 space-y-10 sm:space-y-12 animate-slide-up">
          <section>
            <h2 className="text-2xl font-bold text-blanc-50 mb-4">
              Co jsou cookies?
            </h2>
            <p className="text-blanc-300 leading-relaxed">
              Cookies jsou malé textové soubory, které se ukládají na vaše
              zařízení při návštěvě webové stránky. Pomáhají webu rozpoznat
              vaše zařízení a zapamatovat si informace o vaší návštěvě,
              jako je preferovaný jazyk a další nastavení.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-blanc-50 mb-4">
              Jak používáme cookies
            </h2>
            <p className="text-blanc-300 mb-6">
              Cookies používáme pro následující účely:
            </p>
            <div className="grid gap-4">
              {[
                {
                  title: "Nezbytné cookies",
                  desc: "Nezbytné pro správné fungování webu, jako je správa relací a zabezpečení.",
                },
                {
                  title: "Preferenční cookies",
                  desc: "Pamatují si vaše nastavení a volby pro personalizovanější zážitek.",
                },
                {
                  title: "Analytické cookies",
                  desc: "Pomáhají nám pochopit, jak návštěvníci používají náš web, prostřednictvím shromažďování anonymních údajů.",
                },
              ].map((cookie, index) => (
                <div
                  key={index}
                  className="p-4 rounded-xl bg-blanc-50/5 border border-blanc-50/10"
                >
                  <h3 className="text-blanc-50 font-bold mb-1">
                    {cookie.title}
                  </h3>
                  <p className="text-blanc-400 text-sm">{cookie.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-blanc-50 mb-4">
              Správa cookies
            </h2>
            <p className="text-blanc-300 leading-relaxed">
              Většina webových prohlížečů vám umožňuje spravovat cookies
              prostřednictvím svého nastavení. Můžete se rozhodnout zablokovat
              všechny cookies nebo jen cookies třetích stran. Mějte na paměti,
              že zakázání nezbytných cookies může ovlivnit fungování naší služby.
            </p>
          </section>

          <section className="pt-8 border-t border-blanc-50/10">
            <h2 className="text-xl font-bold text-blanc-50 mb-4">
              Kontaktujte nás
            </h2>
            <p className="text-blanc-300">
              Máte dotazy ohledně našeho používání cookies?
              Kontaktujte nás přes{" "}
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="text-france-500 hover:underline"
              >
                WhatsApp
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  );
};

export default CookiePolicyPage;
