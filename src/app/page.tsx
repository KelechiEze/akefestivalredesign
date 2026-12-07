import { Providers } from "@/components/providers";
import { Cursor, Preloader, ScrollProgress } from "@/components/chrome";
import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { Intro, PartnersRow, ThemeBlob, Ticker, WhatsOn } from "@/components/editorial";
import { NewsFeed, ThemeHeadline } from "@/components/theme-news";
import { FestivalBooks, Gallery, Watch } from "@/components/media";
import { Experiences, Strands } from "@/components/experiences-strands";
import { Footer, Newsletter, Tiles } from "@/components/bottom";

export default function Home() {
  return (
    <Providers>
      <Preloader />
      <Cursor />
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
