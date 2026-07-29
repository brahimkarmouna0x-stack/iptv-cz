import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import Link from "next/link";
import {
  ChevronRight,
  CircleHelp,
  CreditCard,
  Flame,
  Rocket,
  Search,
  ShieldCheck,
  Tv,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export const metadata: Metadata = buildMetadata({
  title: "Centrum nápovědy — Podpora IPTV a návody",
  description:
    "Najděte odpovědi na své otázky o IPTV. Instalační návody pro Smart TV, Android, Apple TV a další. Podpora přes WhatsApp 24/7 od IPTV CZ.",
  path: "/support",
});

const HelpCenterPage = () => {
  const categories: Array<{
    Icon: LucideIcon;
    title: string;
    desc: string;
    color: string;
    href: string;
  }> = [
    {
      Icon: Rocket,
      title: "Jak začít",
      desc: "Zjistěte, jak nainstalovat své předplatné během několika minut na jakékoli zařízení.",
      color: "text-france-400",
      href: "/support/guides",
    },
    {
      Icon: CreditCard,
      title: "Fakturace a balíčky",
      desc: "Informace o předplatných, prodlouženích a platebních metodách.",
      color: "text-rouge-400",
      href: "#",
    },
    {
      Icon: ShieldCheck,
      title: "Zabezpečení",
      desc: "Jak chráníme vaše údaje a tipy pro zabezpečení vašeho účtu.",
      color: "text-emerald-400",
      href: "#",
    },
    {
      Icon: Wrench,
      title: "Řešení problémů",
      desc: "Vyřešte časté problémy se streamováním a zobrazením.",
      color: "text-france-300",
      href: "#",
    },
    {
      Icon: Tv,
      title: "Obsah a kanály",
      desc: "Objevte naše seznamy kanálů, VOD knihovnu a podrobnosti EPG.",
      color: "text-rouge-500",
      href: "#",
    },
    {
      Icon: CircleHelp,
      title: "Obecné dotazy",
      desc: "Rychlé odpovědi na nejčastější otázky.",
      color: "text-france-400",
      href: "#",
    },
  ];

  const articles = [
    "Jak nastavit IPTV Smarters Pro",
    "Jaká zařízení podporují streamování ve 4K?",
    "Jak obnovit své předplatné",
    "Jak funguje API Xtream Codes",
    "Časté řešení proti přerušením",
    "Jak používat programového průvodce (EPG)",
  ];

  return (
    <main className="pt-28 sm:pt-32 pb-20 sm:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-12 sm:mb-16 animate-fade-up">
          <span className="inline-block px-4 py-1.5 rounded-full glass text-france-400 text-sm font-bold mb-4 uppercase tracking-wider">
            Podpora
          </span>
          <h1 className="font-display font-black text-4xl sm:text-6xl mb-6 text-blanc-50 leading-tight">
            <span className="text-gradient">Centrum nápovědy</span>
          </h1>
          <div className="max-w-2xl mx-auto relative mt-8">
            <input
              type="text"
              placeholder="Hledejte články, návody nebo řešení..."
              className="w-full px-5 sm:px-8 py-4 sm:py-5 rounded-2xl glass text-blanc-50 placeholder-blanc-500 border border-blanc-50/10 focus:outline-none focus:border-france-500/50 text-base sm:text-lg shadow-2xl"
            />
            <Search
              className="absolute right-6 top-1/2 h-5 w-5 -translate-y-1/2 text-blanc-500"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8 mb-14 sm:mb-20">
          {categories.map((item, index) => (
            <Link
              key={index}
              href={item.href}
              className="glass rounded-2xl p-6 sm:p-8 hover:bg-blanc-50/5 border border-blanc-50/10 group transition-all animate-fade-up"
              style={{ animationDelay: `${0.05 * index}s` }}
            >
              <div className={`w-14 h-14 rounded-2xl bg-blanc-50/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform ${item.color}`}>
                <item.Icon className="h-7 w-7" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold text-blanc-50 mb-2">{item.title}</h3>
              <p className="text-blanc-400 text-sm leading-relaxed">{item.desc}</p>
            </Link>
          ))}
        </div>

        {/* Popular Articles */}
        <div className="glass rounded-2xl p-5 sm:p-8 md:p-12 border border-blanc-50/10">
          <h2 className="text-xl sm:text-2xl font-bold text-blanc-50 mb-6 sm:mb-8 flex items-center gap-3">
            <Flame className="h-6 w-6 text-orange-500" aria-hidden="true" />
            Oblíbené články
          </h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {articles.map((article, index) => (
              <a key={index} href="#" className="flex items-center justify-between gap-4 p-4 rounded-xl hover:bg-blanc-50/5 text-blanc-400 hover:text-france-500 transition-all group">
                <span className="font-medium">{article}</span>
                <ChevronRight
                  className="h-4 w-4 text-blanc-600 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
};

export default HelpCenterPage;
