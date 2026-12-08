import type { Metadata } from "next";
import { Teko, Work_Sans, Archivo_Black, Archivo } from "next/font/google";
import "./globals.css";

const teko = Teko({
  variable: "--font-teko",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});
const work = Work_Sans({
  variable: "--font-work",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});
// Editorial grotesk for the big mixed-case headlines (same family as Archivo Black).
const grotesk = Archivo({
  variable: "--font-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});
const archivo = Archivo_Black({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: {
    default: "Aké Arts & Book Festival 2026 · Native Intelligence",
    // sub-pages set `title` in their page.tsx, e.g. "Bookchats · Aké Arts & Book Festival"
    template: "%s · Aké Arts & Book Festival",
  },
  description:
    "The Aké Arts & Book Festival returns to Lagos, 19–21 November 2026. Bookchats, panel discussions, poetry, film, music and more — the 2026 theme is Native Intelligence.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${teko.variable} ${work.variable} ${archivo.variable} ${grotesk.variable}`}>
      <body>{children}</body>
    </html>
  );
}
