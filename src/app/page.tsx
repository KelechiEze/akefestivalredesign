import { Providers } from "@/components/layout/providers";
import { Preloader, ScrollProgress } from "@/components/layout/chrome";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/home/hero";
import { Intro, PartnersRow, ThemeBlob, Ticker, WhatsOn } from "@/components/home/editorial";
import { NewsFeed, ThemeHeadline } from "@/components/home/theme-news";
import { FestivalBooks, Gallery, Watch } from "@/components/home/media";
import { Experiences, Strands } from "@/components/home/experiences-strands";
import { Newsletter, Tiles } from "@/components/home/info-newsletter";

/* Home — the landing page. Section order mirrors akefestival.org. */
export default function Home() {
  return (
    <Providers>
      <Preloader />
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <Ticker />
        <Intro />
        <PartnersRow />
        <WhatsOn />
        <ThemeHeadline />
        <ThemeBlob />
        <FestivalBooks />
        <Watch />
        <NewsFeed />
        <Experiences />
        <Strands />
        <Gallery />
        <Tiles />
        <Newsletter />
      </main>
      <Footer />
    </Providers>
  );
}
