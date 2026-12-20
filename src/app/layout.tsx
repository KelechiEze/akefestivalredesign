/*
  The one root layout: only <html>, <body> and the site font. Everything
  visible comes from the two route groups beneath it:
    (site)   every public page: header, preloader, footer, site styles
    (admin)  the admin dashboard, reached only through the secret ADMIN_PATH
             (src/proxy.ts); none of its code ships with the public pages
*/
import { Inter } from "next/font/google";

// The site face: Inter, variable, with its optical-size axis. globals.css pins
// opsz to 32, which is Inter Display.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  axes: ["opsz"],
});

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={inter.variable} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
