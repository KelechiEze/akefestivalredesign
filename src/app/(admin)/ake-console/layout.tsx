/*
  The admin dashboard's own layout (backend plan, Phase 4). None of the
  public site's header, footer, preloader or styles: just the admin look.
  Reached only through the secret ADMIN_PATH (src/proxy.ts); never indexed.
*/
import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "../../../styles/admin/admin.css";

const dm = DM_Sans({ variable: "--font-dm", subsets: ["latin", "latin-ext"], weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = {
  title: "Aké admin",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  referrer: "no-referrer",
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <div className={`ad ${dm.variable}`}>{children}</div>;
}
