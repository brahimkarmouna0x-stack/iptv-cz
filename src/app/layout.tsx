import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/layouts/NavBar";
import Footer from "@/components/layouts/Footer";
import WhatsAppButton from "@/components/shared/WhatsAppButton";
import HashScrollManager from "@/components/shared/HashScrollManager";
import { organizationSchema, websiteSchema } from "@/lib/structured-data";
import { getPhoneNumber } from "@/lib/settings";
import Analytics from "@/components/analytics/Analytics";
import WebVitals from "@/components/analytics/WebVitals";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://iptvcz.nl"),
  applicationName: "IPTV CZ",
  title: {
    default:
      "IPTV Nizozemsko 31 000+ Kanálů 4K | Okamžitá Aktivace | IPTV CZ",
    template: "%s | IPTV CZ",
  },
  description:
    "Prémiová IPTV pro Čechy v Nizozemsku: více než 31 000 TV kanálů, filmů a seriálů ve 4K, bez přerušení. Okamžitá aktivace a rychlé servery u IPTV CZ.",
  keywords: [
    "iptv předplatné",
    "iptv pro čechy v nizozemsku",
    "iptv nizozemsko",
    "nejlepší iptv",
    "prémiová iptv",
    "iptv 4k",
    "levná iptv",
    "iptv koupit",
    "iptv 4k koupit",
    "iptv smarters pro",
    "české iptv kanály",
    "iptv kanály",
  ],
  authors: [{ name: "IPTV CZ" }],
  // hreflang is emitted per-page via metadata.alternates; here we declare the
  // site's primary content language for crawlers.
  alternates: {
    languages: {
      "cs-CZ": "https://iptvcz.nl",
      "x-default": "https://iptvcz.nl",
    },
  },
  manifest: "/site.webmanifest",
  // `?v=7` busts aggressive browser favicon caching after the 2026-07-25 icon refresh.
  icons: {
    icon: [
      { url: "/favicon.ico?v=7", sizes: "any", type: "image/x-icon" },
      { url: "/favicon-16x16.png?v=7", type: "image/png", sizes: "16x16" },
      { url: "/favicon-32x32.png?v=7", type: "image/png", sizes: "32x32" },
      { url: "/favicon-48x48.png?v=7", type: "image/png", sizes: "48x48" },
      { url: "/favicon-96x96.png?v=7", type: "image/png", sizes: "96x96" },
      { url: "/favicon-192x192.png?v=7", type: "image/png", sizes: "192x192" },
      { url: "/favicon-256x256.png?v=7", type: "image/png", sizes: "256x256" },
    ],
    shortcut: ["/favicon.ico?v=7"],
    apple: [
      { url: "/apple-touch-icon.png?v=7", sizes: "180x180", type: "image/png" },
      { url: "/apple-touch-icon-152x152.png?v=7", sizes: "152x152", type: "image/png" },
      { url: "/apple-touch-icon-167x167.png?v=7", sizes: "167x167", type: "image/png" },
    ],
    other: [
      {
        rel: "apple-touch-icon-precomposed",
        url: "/apple-touch-icon.png?v=7",
      },
    ],
  },
  // NOTE: no `images` array here — `src/app/opengraph-image.tsx` (file
  // convention) generates the root route's og:image/twitter:image and always
  // takes priority over a manually-declared image, so declaring one here
  // would just be dead, unreachable configuration.
  openGraph: {
    type: "website",
    locale: "cs_CZ",
    url: "https://iptvcz.nl",
    siteName: "IPTV CZ",
    title:
      "IPTV Nizozemsko 31 000+ Kanálů 4K | IPTV CZ",
    description:
      "Stabilní streamování ve 4K, více než 31 000 kanálů a žádná přerušení.",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "IPTV Nizozemsko 31 000+ Kanálů 4K | IPTV CZ",
    description:
      "Stabilní streamování ve 4K, více než 31 000 kanálů a žádná přerušení.",
  },
  robots: {
    index: true,
    follow: true,
  },
  // Google Search Console verification — hardcoded tokens (each emits its own
  // <meta name="google-site-verification" content="…"> in <head>). Multiple
  // tokens are safe to keep together; each corresponds to a separate GSC
  // verification and removing one only affects that property/account.
  verification: {
    google: [
      "o4G_tLrmH256Z9UOuMDB7tm8A5Dswf7C8fxqWw04Kk8",
      "NShYZNQt74hHeSab6Dc4vM2q0xtWM6JFKiINCazFb5E",
      "kbvFfcPR2mCtFsPinVVFyUIpFVWyaWza7pORKHMC7N8",
    ],
  },
};

// Theme color + color scheme belong in the viewport export in Next.js 16.
export const viewport: Viewport = {
  themeColor: "#060B16",
  colorScheme: "dark",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const phoneNumber = await getPhoneNumber();
  return (
    <html
      lang="cs"
      className={`h-full antialiased ${inter.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        <link rel="preconnect" href="https://image.tmdb.org" />
        <link rel="dns-prefetch" href="https://image.tmdb.org" />
        <link rel="preconnect" href="https://api.themoviedb.org" />
        <link rel="dns-prefetch" href="https://api.themoviedb.org" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema(phoneNumber)),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema()),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        {/* Analytics (env-gated, afterInteractive) + Core Web Vitals reporting */}
        <Analytics />
        <WebVitals />

        {/* Skip-to-content link for keyboard users — first focusable element */}
        <a
          href="#main-content"
          id="skip-to-content"
          className="fixed -top-40 left-4 z-[9999] rounded-xl bg-rouge-500 px-6 py-3 font-black text-blanc-50 shadow-lg transition-all focus:top-4 focus:outline-2 focus:outline-france-400"
        >
          Přejít na obsah
        </a>

        <NavBar />
        <HashScrollManager />

        <div id="main-content" className="flex-1 flex flex-col">
          {children}
        </div>

        <WhatsAppButton />

        <Footer />
      </body>
    </html>
  );
}
