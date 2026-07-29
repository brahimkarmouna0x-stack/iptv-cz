import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "IPTV Nizozemsko — všechny kanály, sport a 4K — IPTV CZ";

export default function Image() {
  return renderOgImage({
    eyebrow: "IPTV Nizozemsko",
    title: "IPTV Nizozemsko",
    subtitle: "Všechny české, nizozemské a mezinárodní kanály, fotbal a sport ve 4K.",
  });
}
