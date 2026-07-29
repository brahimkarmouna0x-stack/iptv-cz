export interface Trending {
  title: string;
  quality: string;
  genre: string;
  rating: string | number;
  image: string;
  type: "movies" | "series" | "lives" | "sports";
  popularity?: number;
  date?: Date | number;
  id?: number | string;
  overview?: string;
  backdrop?: string;
}

/**
 * Static fallback catalogue for the /popular page (used only if the live TMDB
 * fetch fails) and the home "Films & series" section.
 *
 * NOTE: These entries are deliberately GENERIC content categories — no
 * specific copyrighted film/series titles, no self-hosted poster artwork, and
 * no third-party broadcaster/channel logos. The previous version referenced
 * copyrighted posters (Blade Runner 2049, Peaky Blinders, Better Call Saul,
 * Arcane, …) and broadcaster logos (beIN Sports, BBC, HBO Max, Disney+, …) that
 * were removed for copyright/trademark compliance. Do not reintroduce specific
 * titles or brand logos here without documented licensing.
 */
export const trendingNow: Trending[] = [
  { title: "Akce a dobrodružství", quality: "4K", genre: "Filmy", rating: "4K", type: "movies", image: "" },
  { title: "Oceňovaná dramata", quality: "4K", genre: "Filmy", rating: "4K", type: "movies", image: "" },
  { title: "Komedie", quality: "HD", genre: "Filmy", rating: "HD", type: "movies", image: "" },
  { title: "Sci-fi a fantasy", quality: "4K", genre: "Seriály", rating: "4K", type: "series", image: "" },
  { title: "Detektivní seriály", quality: "4K", genre: "Seriály", rating: "4K", type: "series", image: "" },
  { title: "Seriály k vyhlídnutí", quality: "HD", genre: "Seriály", rating: "HD", type: "series", image: "" },
  { title: "Živý sport", quality: "LIVE", genre: "Sport", rating: "Live", type: "lives", image: "" },
  { title: "Zprávy 24 hodin", quality: "HD", genre: "Zprávy", rating: "Live", type: "lives", image: "" },
  { title: "Dětské kanály", quality: "HD", genre: "Rodina", rating: "Live", type: "lives", image: "" },
  { title: "Hudební kanály", quality: "HD", genre: "Hudba", rating: "Live", type: "lives", image: "" },
  { title: "Dokumenty", quality: "4K", genre: "Objevování", rating: "Live", type: "lives", image: "" },
  { title: "Mezinárodní kanály", quality: "HD", genre: "Mezinárodní", rating: "Live", type: "lives", image: "" },
];
