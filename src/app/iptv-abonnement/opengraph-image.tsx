import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Nejlepší IPTV předplatné v Nizozemsku — IPTV CZ";

export default function Image() {
  return renderOgImage({
    eyebrow: "IPTV Předplatné",
    title: "Nejlepší IPTV předplatné",
    subtitle: "Flexibilní doba trvání, tisíce kanálů a kvalita 4K/8K.",
  });
}
