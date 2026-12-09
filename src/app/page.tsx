import { GalleryWall } from "@/components/features/gallery-wall";
import { FestivalBooks } from "@/components/features/festival-books";
import { LouverHero } from "@/components/features/louver-hero";
import { PartnerMarquee } from "@/components/features/partner-marquee";
import { ThemeScroll } from "@/components/features/theme-scroll";
import { WatchNews } from "@/components/features/watch-news";

/* Home — the louver hero (Lagos, the theme, London), then the shared bands. */
export default function Home() {
  return (
    <>
      <LouverHero />

      <ThemeScroll />

      <FestivalBooks />

      <WatchNews />

      <GalleryWall />

      <PartnerMarquee />
    </>
  );
}
