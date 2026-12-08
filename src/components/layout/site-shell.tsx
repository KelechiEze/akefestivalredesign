"use client";

/*
  Site chrome from the wireframe: utility strip, sticky header (approved menu,
  Festivals mega-menu, London pill, WATCH LIVE, mobile menu), the blue London
  sub-bar, and the footer slot. London pages get `.ldn`, which swaps the accent
  colours, the logo and shows the sub-bar.
*/
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  activeMenuKey,
  isLondon,
  londonSubnav,
  menu,
  NEWSLETTER,
  routes,
  socials,
  watchLiveHref,
  type MenuLink,
} from "@/lib/site";

export function SiteShell({ children, footer }: { children: React.ReactNode; footer: React.ReactNode }) {
  const path = usePathname();
  const ldn = isLondon(path);
  return (
    <div className={ldn ? "site ldn" : "site"}>
      <div className="strip">
        <div className="wrap">
          <span>Aké Arts &amp; Book Festival · Lagos and, from 2027, London</span>
          <span>
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                {s.label}
              </a>
            ))}
            <a href={NEWSLETTER}>Newsletter</a>
          </span>
        </div>
      </div>
      {/* key: a fresh header per page closes the mobile menu after navigating */}
      <Header key={path} path={path} />
      <div className="subbar" aria-label="Aké London">
        <div className="wrap">
          {londonSubnav.map((l) => (
            <Link key={l.href} href={l.href} className={path === l.href ? "on" : undefined}>
              {l.label}
            </Link>
          ))}
          <Link className="btn" href={routes.londonTickets}>
            Early bird tickets
          </Link>
        </div>
      </div>
      <main>{children}</main>
      {footer}
    </div>
  );
}

function Header({ path }: { path: string }) {
  const [open, setOpen] = useState(false);
  const active = activeMenuKey(path);
  const close = () => setOpen(false);

  return (
    <header className={`bar${open ? " open" : ""}`}>
      <div className="wrap">
        <Link className="logo" href={routes.home} aria-label="Aké Arts & Book Festival, home">
          <Image className="la" src="/images/ake-logo.png" alt="Aké Arts & Book Festival" width={451} height={180} preload />
          <Image className="lo" src="/images/ake-london-logo.png" alt="Aké Arts & Book Festival London" width={420} height={240} />
        </Link>
        <nav className="main" aria-label="Main">
          <ul>
            {menu.map((m) => (
              <li key={m.key} className={m.kind === "mega" ? "has mega" : m.kind === "drop" ? "has" : undefined}>
                <Link href={m.href} className={active === m.key ? "on" : undefined}>
                  {m.label}
                </Link>
                {m.kind === "mega" && (
                  <div className="megabox">
                    <div>
                      {m.lagos.map((l) => (
                        <MenuA key={l.label} l={l} />
                      ))}
                    </div>
                    <div className="mld">
                      {m.london.map((l) => (
                        <MenuA key={l.label} l={l} />
                      ))}
                    </div>
                  </div>
                )}
                {m.kind === "drop" && (
                  <ul>
                    {m.links.map((l) => (
                      <li key={l.label}>
                        <Link href={l.href}>{l.label}</Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <Link className="ldnbtn" href={routes.london}>
          London · 3 July 2027
        </Link>
        <Link className="live" href={watchLiveHref}>
          <i />
          WATCH LIVE
        </Link>
        <button
          className="menubtn"
          type="button"
          aria-expanded={open}
          aria-controls="mob"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {/* mobile menu: same links, built from the same menu data */}
      <div className="mob" id="mob">
        <Link href={routes.home} onClick={close}>
          Home
        </Link>
        {menu.map((m) => (
          <MobileGroup key={m.key} m={m} close={close} />
        ))}
        <Link href={watchLiveHref} onClick={close} style={{ color: "var(--red)" }}>
          WATCH LIVE
        </Link>
        <Link href={routes.london} onClick={close} className="lk">
          London · 3 July 2027
        </Link>
      </div>
    </header>
  );
}

function MenuA({ l }: { l: MenuLink }) {
  return (
    <Link href={l.href} className={l.heading ? "mh" : undefined}>
      {l.label}
    </Link>
  );
}

function MobileGroup({ m, close }: { m: (typeof menu)[number]; close: () => void }) {
  if (m.kind === "mega") {
    return (
      <>
        {m.lagos.map((l) => (
          <Link key={`la-${l.label}`} href={l.href} onClick={close} className={l.heading ? undefined : "sub"}>
            {l.label}
          </Link>
        ))}
        {m.london.map((l) => (
          <Link key={`lo-${l.label}`} href={l.href} onClick={close} className={l.heading ? "lk" : "sub"}>
            {l.label}
          </Link>
        ))}
      </>
    );
  }
  return (
    <>
      <Link href={m.href} onClick={close}>
        {m.label}
      </Link>
      {m.kind === "drop" &&
        m.links.map((l) => (
          <Link key={l.label} href={l.href} onClick={close} className="sub">
            {l.label}
          </Link>
        ))}
    </>
  );
}
