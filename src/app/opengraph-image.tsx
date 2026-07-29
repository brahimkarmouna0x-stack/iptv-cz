import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "IPTV CZ — Prémiové IPTV předplatné pro Čechy v Nizozemsku";

export default function Image() {
  return renderOgImage({
    eyebrow: "Pr\u00e9miov\u00e1 IPTV \u00b7 Nizozemsko",
    title: "IPTV předplatné pro Čechy v Nizozemsku — 31 000+ kanálů ve 4K",
    subtitle: "Tisíce kanálů a filmů ve 4K/8K. Okamžitá aktivace.",
  });
}
