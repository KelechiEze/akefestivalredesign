"use client";

/*
  One product (/shop/<id>), after the shop reference: on the left a large
  picture on light grey with a row of thumbnails (front, back, a close-up of
  the print, and any real photos); on the right the maker, name, price, the
  colours as small pictures, sizes as a grid, a size guide, quantity and Add
  to cart, delivery, and the details. Below, more from the same range.
*/
import Link from "@/components/shared/site-link";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { cart } from "@/lib/shop/cart";
import { freeFrom, kindLabel, kinds, money, products, type Product } from "@/lib/shop/catalog";
import { routes } from "@/lib/site";
import { AkeMark, type View } from "./product-art";
import { Arr, BagIcon, ProductCard, ProductVisual, Qty, usePrice } from "./shop-ui";

const ease = [0.22, 1, 0.36, 1] as const;
type Shot = { key: string; view: View; photo?: string; label: string };

export function ProductPage({ p }: { p: Product }) {
  const [ci, setCi] = useState(0);
  const [size, setSize] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [shot, setShot] = useState(0);
  const [guide, setGuide] = useState(false);
  const [ask, setAsk] = useState(false);
  const [added, setAdded] = useState(false);
  const c = p.colours[ci];

  // a colour chosen on the grid (?colour=Black) opens on that colour
  useEffect(() => {
    const want = new URLSearchParams(window.location.search).get("colour");
    const i = want ? p.colours.findIndex((x) => x.name === want) : -1;
    if (i > 0) {
      const t = window.setTimeout(() => setCi(i), 0);
      return () => window.clearTimeout(t);
    }
  }, [p]);

  const { price, store } = usePrice();
  // a book is its cover: one picture, not drawn views
  const shots: Shot[] = p.cover ? [{ key: "front", view: "front", label: "Cover" }] : [
    { key: "front", view: "front", label: "Front" },
    { key: "back", view: "back", label: "Back" },
    { key: "detail", view: "detail", label: "Close-up" },
    ...(p.photos?.[c?.name ?? ""] ?? []).map((src, i) => ({ key: `photo-${i}`, view: "front" as View, photo: src, label: "Photo" })),
  ];
  const cur = shots[Math.min(shot, shots.length - 1)];
  const kind = kinds.find((k) => k.key === p.kind)!;
  const more = products.filter((x) => x.kind === p.kind && x.id !== p.id).slice(0, 4);
  const also = more.length ? more : products.filter((x) => x.kind !== "review" && x.id !== p.id).slice(0, 4);

  const add = () => {
    if (p.sizes?.length && !size) {
      setAsk(true);
      return;
    }
    cart.add(p.id, { colour: c?.name, size: size ?? undefined, qty });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  };

  return (
    <div className="sh-page">
      <div className="sh-wrap">
        <nav className="sh-crumbs" aria-label="Breadcrumb">
          <Link href={routes.shop}>Shop</Link>
          <i aria-hidden="true">•</i>
          <Link href={`${routes.shop}?cat=${p.kind}`}>{kind.label}</Link>
          <i aria-hidden="true">•</i>
          <span aria-current="page">{p.name}</span>
        </nav>

        <div className="sh-pdp">
          {/* the pictures */}
          <div className="sh-gallery">
            <div className="sh-stage">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={`${c?.name}-${cur.key}`}
                  className="sh-stage-in"
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease }}
                >
                  <ProductVisual p={p} colour={c} view={cur.view} photo={cur.photo} sizes="(max-width: 900px) 92vw, 50vw" priority />
                </motion.span>
              </AnimatePresence>
              {p.badge && <span className="sh-badge">{p.badge}</span>}
            </div>
            <div className="sh-thumbs" role="group" aria-label="Pictures">
              {shots.map((s, i) => (
                <button key={s.key} type="button" className={i === shot ? "on" : ""} aria-label={s.label} aria-pressed={i === shot} onClick={() => setShot(i)}>
                  <ProductVisual p={p} colour={c} view={s.view} photo={s.photo} sizes="120px" />
                </button>
              ))}
            </div>
          </div>

          {/* the details */}
          <div className="sh-info">
            <div className="sh-maker">
              <span className="sh-maker-mark" aria-hidden="true">
                <svg viewBox="0 0 70 80">
                  <AkeMark s={1} sub={false} />
                </svg>
              </span>
              <span>Aké Arts &amp; Book Festival</span>
              <small>{p.id.toUpperCase()}</small>
            </div>
            <h1>{p.name}</h1>
            <p className="sh-blurb">{p.blurb}</p>
            <p className="sh-price">{price(p)}</p>

            {p.colours.length > 0 && (
              <div className="sh-opt">
                <p className="sh-opt-k">
                  Colour <i aria-hidden="true">•</i> <span>{c?.name}</span>
                </p>
                <div className="sh-swatches" role="radiogroup" aria-label="Colour">
                  {p.colours.map((col, i) => (
                    <button
                      key={col.name}
                      type="button"
                      role="radio"
                      aria-checked={i === ci}
                      aria-label={col.name}
                      className={i === ci ? "on" : ""}
                      onClick={() => {
                        setCi(i);
                        setShot((s) => Math.min(s, 2));
                      }}
                    >
                      <ProductVisual p={p} colour={col} sizes="80px" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {p.sizes && (
              <div className={`sh-opt${ask ? " ask" : ""}`}>
                <p className="sh-opt-k">
                  Size <i aria-hidden="true">•</i> <span>Unisex, UK</span>
                </p>
                <div className="sh-sizes" role="radiogroup" aria-label="Size">
                  {p.sizes.map((s) => (
                    <button
                      key={s}
                      type="button"
                      role="radio"
                      aria-checked={size === s}
                      className={size === s ? "on" : ""}
                      onClick={() => {
                        setSize(s);
                        setAsk(false);
                      }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
                <AnimatePresence>
                  {ask && (
                    <motion.p className="sh-ask" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                      Choose a size first.
                    </motion.p>
                  )}
                </AnimatePresence>
                <button type="button" className="sh-guide-t" aria-expanded={guide} onClick={() => setGuide((g) => !g)}>
                  Size guide
                </button>
                <AnimatePresence initial={false}>
                  {guide && (
                    <motion.div className="sh-guide" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease }}>
                      <table>
                        <thead>
                          <tr>
                            <th>Size</th>
                            <th>Chest (cm)</th>
                            <th>Length (cm)</th>
                          </tr>
                        </thead>
                        <tbody>
                          {[
                            ["S", "96", "70"],
                            ["M", "102", "72"],
                            ["L", "108", "74"],
                            ["XL", "114", "76"],
                            ["XXL", "120", "78"],
                          ].map((r) => (
                            <tr key={r[0]}>
                              {r.map((v, i) => (
                                <td key={i}>{v}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}

            <div className="sh-buy">
              <Qty value={qty} label={p.name} onChange={(v) => setQty(Math.max(1, v))} />
              <button type="button" className={`sh-add${added ? " done" : ""}`} onClick={add}>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span key={added ? "y" : "n"} initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -12, opacity: 0 }} transition={{ duration: 0.2 }}>
                    {added ? (
                      "Added to your cart"
                    ) : (
                      <>
                        <BagIcon size={18} /> Add to cart · {price(p, qty)}
                      </>
                    )}
                  </motion.span>
                </AnimatePresence>
              </button>
            </div>
            <p className="sh-ship">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M2 6h11v10H2zM13 9h4l3 3v4h-7" />
                <circle cx="6" cy="17.5" r="1.8" />
                <circle cx="17" cy="17.5" r="1.8" />
              </svg>
              Free delivery {store === "london" ? "in the UK" : "in Nigeria"} on orders over {money(freeFrom[store], store)} · or collect at the festival
            </p>

            <div className="sh-details">
              <h2>Details</h2>
              <ul>
                {p.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
              <p className="sh-fine">Every sale supports Book Buzz Foundation, the non-profit behind Aké.</p>
            </div>
          </div>
        </div>

        <section className="sh-more" aria-labelledby="sh-more-t">
          <div className="sh-more-head">
            <h2 id="sh-more-t">More {more.length ? kindLabel(p.kind).toLowerCase() : "from Aké"}</h2>
            <Link href={routes.shop}>
              The whole shop <Arr />
            </Link>
          </div>
          <ul className="sh-grid">
            {also.map((x) => (
              <li key={x.id}>
                <ProductCard p={x} />
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
