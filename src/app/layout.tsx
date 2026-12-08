import type { Metadata } from "next";
import { Lato, Teko, Archivo_Black } from "next/font/google";
import { Providers } from "@/components/layout/providers";
import { Preloader } from "@/components/layout/preloader";
import { SiteShell } from "@/components/layout/site-shell";
import { Footer } from "@/components/layout/footer";
import "./globals.css";

// The site face (the logo's own typeface), as in the wireframe.
const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  style: ["normal", "italic"],
});
// Used only by the preloader.
const teko = Teko({ variable: "--font-teko", subsets: ["latin"], weight: "400" });
const archivo = Archivo_Black({ variable: "--font-archivo", subsets: ["latin"], weight: "400" });

export const metadata: Metadata = {
  title: {
    default: "Aké Arts & Book Festival · Lagos and London",
    template: "%s · Aké Arts & Book Festival",
  },
  description:
    "The Aké Arts & Book Festival: Aké Lagos (14th edition, Native Intelligence, 19–21 November 2026) and Aké London on Saturday 3 July 2027 at Gateway House, Woolwich.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${lato.variable} ${teko.variable} ${archivo.variable}`}>
      <body>
        <Providers>
          <Preloader />
          <SiteShell footer={<Footer />}>{children}</SiteShell>
        </Providers>
      </body>
    </html>
  );
}
