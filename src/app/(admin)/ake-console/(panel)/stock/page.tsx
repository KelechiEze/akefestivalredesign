/* Stock: every product, colour and size in Firestore `inventory`, with the number left; change it in place. */
import { Suspense } from "react";
import { requireAccess } from "@/server/admin/auth";
import { listInventory } from "@/server/admin/data";
import { setStock } from "@/server/actions/admin";
import { productById } from "@/lib/shop/catalog";
import { PageHead } from "../../_components/page-head";
import { TableSkeleton } from "../../_components/skeleton";
import { ActionForm, Submit } from "../../_components/action-form";
import { Tone } from "../../_components/badge";
import { when } from "../../_components/format";

async function Stock() {
  await requireAccess("stock");
  const rows = await listInventory();
  const low = rows.filter((r) => r.stock > 0 && r.stock <= 5).length;
  const out = rows.filter((r) => r.stock === 0).length;

  return (
    <>
      <PageHead title="Stock" sub={`${rows.length} lines · ${low} running low · ${out} sold out`} />
      <section className="ad-panel ad-rv">
        {rows.length ? (
          <div className="ad-tablewrap">
            <table className="ad-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Colour</th>
                  <th>Size</th>
                  <th>Left</th>
                  <th>Change</th>
                  <th>Updated</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={r.id} style={{ "--i": i } as React.CSSProperties}>
                    <td>{productById(r.productId)?.name ?? r.productId}</td>
                    <td className="muted">{r.colour === "-" ? "—" : r.colour}</td>
                    <td className="muted">{r.size === "-" ? "—" : r.size}</td>
                    <td>
                      <Tone tone={r.stock === 0 ? "red" : r.stock <= 5 ? "amber" : "green"}>{r.stock === 0 ? "Sold out" : `${r.stock} left`}</Tone>
                    </td>
                    <td>
                      <ActionForm action={setStock} className="ad-inline">
                        <input type="hidden" name="id" value={r.id} />
                        <input className="ad-input" type="number" name="stock" min={0} max={100000} step={1} required placeholder={String(r.stock)} aria-label={`New stock (now ${r.stock})`} />
                        <Submit className="ad-btn ghost sm" busy="…">
                          Save
                        </Submit>
                      </ActionForm>
                    </td>
                    <td className="muted nowrap">{when(r.updatedAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="ad-empty">
            <b>No stock entered yet</b>Stock lines are added with scripts/seed-inventory.mjs (guide 10). Until then, every product counts as available on staging.
          </div>
        )}
      </section>
    </>
  );
}

export default function StockPage() {
  return (
    <Suspense fallback={<TableSkeleton />}>
      <Stock />
    </Suspense>
  );
}
