import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/structured-data";
import PageHero from "@/components/sections/page/PageHero";
import Breadcrumbs from "@/components/seo/Breadcrumbs";

export const metadata: Metadata = buildMetadata({
  title: "O nás — Poskytovatel IPTV pro Nizozemsko",
  description:
    "Poznejte IPTV CZ, nejspolehlivějšího prémiového poskytovatele IPTV v Nizozemsku. Nabízíme podporu 24/7 a 99,9% dostupnost.",
  path: "/over-ons",
});

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema([
            { name: "Domů", url: "https://iptvcz.nl" },
            { name: "O nás", url: "https://iptvcz.nl/over-ons" },
          ])),
        }}
      />
      <main className="flex-1 bg-france-950">
      <PageHero
        hero={{
          headline: "O IPTV CZ",
          subheadline:
            "Nejspolehlivější prémiový poskytovatel IPTV v Nizozemsku. Stojíme za kvalitou, stabilitou a spokojeností zákazníků 24/7.",
          cta: { label: "Zobrazit předplatná", href: "/#pakketten" },
          badgeTags: ["Spolehlivé", "Podpora 24/7", "Premium 4K"],
        }}
      >
        <Breadcrumbs
          items={[
            { label: "Domů", href: "/" },
            { label: "O nás", href: "/over-ons" },
          ]}
        />
      </PageHero>

      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl text-blanc-50">
          <div className="prose prose-invert lg:prose-lg mx-auto prose-a:text-france-400 hover:prose-a:text-france-300">
            <h2>Kdo jsme</h2>
            <p>
              U <strong>IPTV CZ</strong> se snažíme poskytovat ten nejlepší televizní zážitek Čechům žijícím v Nizozemsku.
              Jako přední poskytovatel IPTV kombinujeme pokročilou streamovací technologii s bezkonkurenční zákaznickou podporou.
            </p>

            <h2>Naše mise</h2>
            <p>
              Naše mise je jednoduchá: zpřístupnit neomezenou zábavu každému, bez přerušení, bez skrytých poplatků a s nejvyšší kvalitou obrazu (4K a 8K HDR).
            </p>

            <h2>Proč si vybrat nás?</h2>
            <ul>
              <li><strong>Spolehlivost:</strong> naše servery nabízí garantovanou dostupnost 99,9 %.</li>
              <li><strong>Kvalita:</strong> nabízíme tisíce živých kanálů a rozsáhlou VOD knihovnu v ostré kvalitě 4K.</li>
              <li><strong>Zákaznická podpora:</strong> náš tým je 24/7 k dispozici přes WhatsApp, aby vám pomohl s instalací nebo technickými dotazy.</li>
            </ul>

            <h2>Kontaktujte nás</h2>
            <p>
              Máte dotazy nebo chcete vědět více o našich službách? Navštivte naši <a href="/support">stránku podpory</a> nebo nás přímo kontaktujte přes WhatsApp.
            </p>
          </div>
        </div>
      </section>
    </main>
    </>
  );
}
