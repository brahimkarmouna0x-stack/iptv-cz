import type { Metadata } from "next";
import PopularContent from "@/components/sections/PopularContent";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Oblíbený obsah — Filmy a seriály k objevení",
  description:
    "Objevte nejoblíbenější filmy a seriály současnosti a kategorie obsahu IPTV CZ. Data o filmech a seriálech poskytuje TMDB.",
  path: "/popular",
});

export default function PopularPage() {
  return (
    <main className="min-h-screen">
      <PopularContent />
    </main>
  );
}
