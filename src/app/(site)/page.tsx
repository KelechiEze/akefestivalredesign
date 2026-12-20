import { GalleryWall } from "@/components/shared/gallery-wall";
// The 3D bookshelf is switched off; the cover marquee replaces it.
// import { FestivalBooks } from "@/components/features/home/festival-books";
import { BookCovers } from "@/components/features/home/book-covers";
import { PartnerMarquee } from "@/components/features/home/partner-marquee";
import { SplitHero } from "@/components/features/home/split-hero";
// The Native Intelligence (2026 theme) section is switched off; the theme has its own page, /lagos/theme.
// import { ThemeScroll } from "@/components/features/home/theme-scroll";
import { WatchNews } from "@/components/shared/watch-news";

/* Home — the split hero (Aké Lagos | Aké London), then the shared bands. */
export default function Home() {
  return (
    <>
      <SplitHero />

      {/* <ThemeScroll /> */}

      {/* <FestivalBooks /> */}
      <BookCovers />

      <WatchNews />

      <GalleryWall />

      <PartnerMarquee />
    </>
  );
}
