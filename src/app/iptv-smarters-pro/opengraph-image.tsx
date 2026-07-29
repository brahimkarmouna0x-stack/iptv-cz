import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Nastavení IPTV Smarters Pro — IPTV CZ";

export default function Image() {
  return renderOgImage({
    eyebrow: "IPTV Smarters Pro",
    title: "Nastavení IPTV Smarters Pro",
    subtitle: "P\u0159ipojen\u00ed p\u0159es M3U nebo Xtream Codes \u2014 krok za krokem.",
  });
}
