import type { Metadata } from "next";
import { Providers } from "@/components/layout/providers";
import { Preloader } from "@/components/layout/preloader";
import { SiteShell } from "@/components/layout/site-shell";
import { Footer } from "@/components/layout/footer";
import "../globals.css";
import "../../styles/pages/index.css";

export const metadata: Metadata = {
  title: {
    default: "Aké Arts & Book Festival · Lagos and London",
    template: "%s · Aké Arts & Book Festival",
  },
  description:
    "The Aké Arts & Book Festival: Aké Lagos (14th edition, Native Intelligence, 19–21 November 2026) and Aké London on Saturday 3 July 2027 at Gateway House, Woolwich.",
};

export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      {/* the preloader plays on a visit's first page and on the landing page only: elsewhere hide it before the first paint */}
      <script
        dangerouslySetInnerHTML={{
          __html: `try{if(sessionStorage.getItem("ake-pl")&&location.pathname!=="/")document.documentElement.classList.add("pl-skip")}catch(e){}`,
        }}
      />
      <Providers>
        <Preloader />
        <SiteShell footer={<Footer />}>{children}</SiteShell>
      </Providers>
    </>
  );
}
