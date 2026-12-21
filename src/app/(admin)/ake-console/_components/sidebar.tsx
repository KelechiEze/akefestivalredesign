"use client";

/*
  The admin sidebar, as in the reference video: logo, icon + label links,
  a pale pill behind the active link (it slides to the new link when you
  change page), counts on links that need attention, Log out at the bottom.
*/
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion } from "motion/react";
import { adminSignOut } from "@/server/actions/admin-auth";
import { areaForPath, canView, type Access } from "@/lib/admin/access";
import { IconBag, IconBox, IconCard, IconGear, IconGrid, IconInbox, IconLogout, IconMail, IconPulse, IconSend, IconShield, IconUsers } from "./icons";

type Item = { href: string; label: string; icon: React.ComponentType<React.SVGProps<SVGSVGElement>>; badge?: number };

/** Each user sees only the pages they may open (Security and Users: owners only). */
export function Sidebar({ base, badges, owner, access }: { base: string; badges: { orders: number; entries: number; alerts: number }; owner: boolean; access: Access }) {
  const pathname = usePathname();
  // the browser shows the secret address; inside, the route is /ake-console/…
  const rel = pathname.startsWith(base) ? pathname.slice(base.length) || "/" : "/";

  const groups: { label?: string; items: Item[] }[] = [
    {
      items: [
        { href: "/", label: "Overview", icon: IconGrid },
        { href: "/orders", label: "Orders", icon: IconBag, badge: badges.orders },
        { href: "/payments", label: "Payments", icon: IconCard },
        { href: "/entries", label: "Form entries", icon: IconInbox, badge: badges.entries },
      ],
    },
    {
      label: "Audience",
      items: [
        { href: "/newsletter", label: "Newsletter & lists", icon: IconMail },
        { href: "/emails", label: "Emails sent", icon: IconSend },
        { href: "/customers", label: "Customers", icon: IconUsers },
      ],
    },
    {
      label: "Shop",
      items: [{ href: "/stock", label: "Stock", icon: IconBox }],
    },
    {
      label: "Watch",
      items: [
        { href: "/activity", label: "Activity", icon: IconPulse, badge: badges.alerts },
        { href: "/security", label: "Security", icon: IconShield },
        { href: "/users", label: "Users", icon: IconUsers },
        { href: "/system", label: "System", icon: IconGear },
      ],
    },
  ]
    .map((g) => ({
      ...g,
      items: g.items.filter((it) => {
        const area = areaForPath(it.href);
        return area === "owner" ? owner : area ? canView(access, area) : true;
      }),
    }))
    .filter((g) => g.items.length > 0);

  // the pill moves the moment a link is clicked, not when the next page has loaded
  const [clicked, setClicked] = useState<{ href: string; from: string } | null>(null);
  const current = clicked && clicked.from === pathname ? clicked.href : rel;
  const isOn = (href: string) => (href === "/" ? current === "/" : current === href || current.startsWith(`${href}/`));

  return (
    <aside className="ad-side">
      {/* the logo goes back to the public website  */}
      <Link href="/" className="ad-logo" title="Back to the website">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/brand/ake-logo.png" alt="Aké Arts & Book Festival" className="ad-logo-img" />
        <small className="ad-logo-tx">← Back to the website</small>
      </Link>
      <nav className="ad-nav" aria-label="Admin">
        {groups.map((g, gi) => (
          <div key={gi} style={{ display: "contents" }}>
            {g.label && <div className="ad-nav-group">{g.label}</div>}
            {g.items.map((it) => {
              const on = isOn(it.href);
              const Icon = it.icon;
              return (
                <Link key={it.href} href={it.href === "/" ? base : `${base}${it.href}`} className={`ad-link${on ? " on" : ""}`} aria-current={on ? "page" : undefined} onClick={() => setClicked({ href: it.href, from: pathname })}>
                  {on && <motion.span layoutId="ad-pill" className="ad-link-pill" transition={{ type: "spring", stiffness: 420, damping: 36 }} />}
                  <span className="ad-link-ic">
                    <Icon />
                  </span>
                  <span className="ad-link-tx">{it.label}</span>
                  {!!it.badge && <span className="ad-badge">{it.badge > 99 ? "99+" : it.badge}</span>}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>
      <div className="ad-side-foot">
        <form action={adminSignOut}>
          <button type="submit" className="ad-link ad-logout">
            <span className="ad-link-ic">
              <IconLogout />
            </span>
            <span className="ad-link-tx">Log out</span>
          </button>
        </form>
      </div>
    </aside>
  );
}
