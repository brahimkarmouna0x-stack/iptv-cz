import {
  Download,
  List,
  Play,
  Settings,
  Smartphone,
} from "lucide-react";

const smartersFeatures = [
  {
    title: "Podpora M3U playlistů",
    desc: "IPTV Smarters Pro okamžitě načte jakýkoli M3U odkaz. Vložte URL své playlisty a všechny kanály se ihned zobrazí, roztříděné v aplikaci.",
  },
  {
    title: "API Xtream Codes",
    desc: "Přihlaste se pomocí uživatelského jména, hesla a adresy serveru od IPTV CZ. Aplikace automaticky načte vaše kanály, VOD a EPG.",
  },
  {
    title: "Živá TV, VOD a seriály",
    desc: "Jedna aplikace na vše: živé kanály, filmy na vyžádání a seriály na samostatných kartách. Přepínejte mezi obsahem bez námahy.",
  },
  {
    title: "Elektronický programový průvodce (EPG)",
    desc: "IPTV Smarters Pro zobrazuje kompletní EPG průvodce. Zjistěte, co se právě teď a později vysílá na každém kanálu.",
  },
  {
    title: "Více obrazovek a rodičovská kontrola",
    desc: "Vytvořte více profilů pro každého člena rodiny, s vlastními oblíbenými položkami a rodičovskou kontrolou pro každý profil.",
  },
  {
    title: "4K & HDR streaming",
    desc: "Aplikace plně podporuje obsah ve 4K UHD a HDR. Propojte svůj účet IPTV CZ pro maximální kvalitu obrazu.",
  },
];

export function IptvSmartersAbout() {
  return (
    <section
      className="py-24 relative overflow-hidden"
      style={{ contentVisibility: "auto", containIntrinsicSize: "auto 680px" }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <span className="inline-block px-4 py-1.5 rounded-full glass text-france-400 text-sm font-bold mb-4 uppercase tracking-wider glow-gold">
            Aplikace vysvětlena
          </span>
          <h2 className="font-display font-bold text-4xl sm:text-5xl mb-4 text-blanc-50">
            Co je{" "}
            <span className="text-gradient">IPTV Smarters Pro</span>?
          </h2>
          <p className="text-blanc-400 max-w-2xl mx-auto font-medium">
            IPTV Smarters Pro je jedna z nejoblíbenějších IPTV aplikací na světě.
            Funguje perfektně s vaším předplatným IPTV CZ na Androidu, iOS, Fire TV Stick a dalších zařízeních.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {smartersFeatures.map((item, idx) => (
            <div
              key={idx}
              className="animate-slide-up glass rounded-2xl p-6 border border-blanc-50/5 hover:border-france-400/20 transition-all duration-300 group"
              style={{ animationDelay: `${0.07 * idx}s` }}
            >
              <h3 className="font-display font-bold text-base mb-2 text-blanc-50">
                {item.title}
              </h3>
              <p className="text-blanc-400 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const installSteps = [
  {
    step: "01",
    icon: Download,
    title: "Stáhněte si IPTV Smarters Pro",
    desc: 'Vyhledejte "IPTV Smarters Pro" v Google Play Store, Apple App Store nebo Amazon Appstore. Stáhněte a nainstalujte zdarma aplikaci na své zařízení.',
    color: "text-france-400",
    gradient: "from-france-600/30 to-france-400/15",
    border: "border-france-500/25",
  },
  {
    step: "02",
    icon: Settings,
    title: "Vyberte si metodu připojení",
    desc: 'Otevřete aplikaci a zvolte "Login with Xtream Codes API" pro nejjednodušší nastavení, nebo "Add URL/M3U", pokud jste od IPTV CZ obdrželi odkaz na playlistu.',
    color: "text-rouge-400",
    gradient: "from-rouge-600/30 to-rouge-500/15",
    border: "border-rouge-500/25",
  },
  {
    step: "03",
    icon: List,
    title: "Zadejte své přihlašovací údaje IPTV CZ",
    desc: "Zadejte uživatelské jméno, heslo a URL serveru, které jste obdrželi e-mailem po nákupu. Stiskněte Přidat — aplikace automaticky načte vaše kanály.",
    color: "text-france-400",
    gradient: "from-france-600/30 to-france-400/15",
    border: "border-france-500/25",
  },
  {
    step: "04",
    icon: Smartphone,
    title: "Nastavte si své preference",
    desc: "Přidejte si oblíbené kanály, nastavte EPG pro programový přehled a případně zapněte rodičovskou kontrolu. Rozhraní je v angličtině, ale intuitivní.",
    color: "text-rouge-400",
    gradient: "from-rouge-600/30 to-rouge-500/15",
    border: "border-rouge-500/25",
  },
  {
    step: "05",
    icon: Play,
    title: "Začněte streamovat",
    desc: "Vyberte Live TV, VOD nebo Seriály a zvolte kanál nebo film. IPTV Smarters Pro se okamžitě připojí k serverům IPTV CZ pro stabilní 4K stream.",
    color: "text-france-400",
    gradient: "from-france-600/30 to-france-400/15",
    border: "border-france-500/25",
  },
];

export function IptvSmartersInstall() {
  return (
    <section
      className="py-24 relative overflow-hidden bg-black/25"
      style={{ contentVisibility: "auto", containIntrinsicSize: "auto 680px" }}
    >
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-blanc-50/10 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-blanc-50/10 to-transparent" />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <span className="inline-block px-4 py-1.5 rounded-full glass text-rouge-400 text-sm font-bold mb-4 uppercase tracking-wider glow-red">
            Krok za krokem
          </span>
          <h2 className="font-display font-bold text-4xl sm:text-5xl mb-4 text-blanc-50">
            Nainstalujte <span className="text-gradient">IPTV Smarters Pro</span> s
            IPTV CZ
          </h2>
          <p className="text-blanc-400 max-w-2xl mx-auto font-medium">
            Od stažení k živé TV za méně než 5 minut — postupujte podle
            těchto jednoduchých kroků pro IPTV Smarters Pro.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute left-10 top-10 bottom-10 w-px bg-linear-to-b from-france-500/30 via-rouge-500/20 to-transparent"
          />

          <div className="space-y-6">
            {installSteps.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="animate-slide-up glass rounded-3xl p-6 lg:p-7 border border-blanc-50/5 hover:border-france-400/20 transition-all duration-300 flex gap-5 lg:gap-7 items-start group"
                  style={{ animationDelay: `${0.1 * idx}s` }}
                >
                  <div className="relative shrink-0">
                    <div
                      className={`w-14 h-14 rounded-2xl bg-linear-to-br ${item.gradient} flex items-center justify-center border ${item.border} group-hover:scale-105 transition-transform duration-300`}
                    >
                      <Icon
                        size={24}
                        className={item.color}
                        aria-hidden="true"
                      />
                    </div>
                    <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-france-500 text-blanc-50 text-[10px] font-black flex items-center justify-center shadow-md">
                      {idx + 1}
                    </span>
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
      </div>
    </section>
  );
}
