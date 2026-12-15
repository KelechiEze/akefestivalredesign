import { GalleryWall } from "@/components/shared/gallery-wall";
// The 3D bookshelf is switched off; the cover marquee replaces it.
// import { FestivalBooks } from "@/components/features/home/festival-books";
import { BookCovers } from "@/components/features/home/book-covers";
import { LouverHero } from "@/components/features/home/louver-hero";
import { PartnerMarquee } from "@/components/features/home/partner-marquee";
import { ThemeScroll } from "@/components/features/home/theme-scroll";
import { WatchNews } from "@/components/shared/watch-news";

/* Home — the louver hero (Lagos, the theme, London), then the shared bands. */
export default function Home() {
  return (
    <>
      <LouverHero />

      <ThemeScroll />

      {/* <FestivalBooks /> */}
      <BookCovers />

      <WatchNews />

      <GalleryWall />

      <PartnerMarquee />
    </>
  );
}
