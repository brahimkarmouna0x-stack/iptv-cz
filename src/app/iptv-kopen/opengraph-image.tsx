import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Koupit IPTV v Nizozemsku — IPTV CZ";

export default function Image() {
  return renderOgImage({
    eyebrow: "Koupit IPTV",
    title: "Koupit IPTV v Nizozemsku",
    subtitle: "Bezpečná objednávka, okamžitá aktivace a streamování do 5 minut.",
  });
}
