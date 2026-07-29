import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Váš spolehlivý poskytovatel IPTV v Nizozemsku — IPTV CZ";

export default function Image() {
  return renderOgImage({
    eyebrow: "IPTV Poskytovatel",
    title: "Váš spolehlivý poskytovatel IPTV",
    subtitle: "99,9% dostupnost, kvalita 4K a česky mluvící podpora 24/7.",
  });
}
