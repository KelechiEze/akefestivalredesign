/*
  One timeline of everything that happened: every order status change
  (payments, the cron, admins), every form entry, every site event (spam
  blocked, failed emails, webhooks, cron runs) and every admin action.
*/
import "server-only";
import { STATUS_LABEL, type Status } from "@/lib/admin/order-flow";
import { FORM_LABELS, submissionName, type AdminOrder, type AuditRow, type Submission, type SystemEvent } from "./data";

export type ActivityKind = "order" | "entry" | "site" | "admin";
export type ActivityItem = { id: string; at: number; kind: ActivityKind; level: "info" | "warn" | "error"; title: string; sub: string; href?: string };

export function buildActivity(
  { orders = [], entries = [], events = [], audit = [] }: { orders?: AdminOrder[]; entries?: Submission[]; events?: SystemEvent[]; audit?: AuditRow[] },
  base: string,
): ActivityItem[] {
  const items: ActivityItem[] = [];
  for (const o of orders) {
    o.statusHistory.forEach((h, k) => {
      const label = STATUS_LABEL[h.status as Status] ?? h.status;
      items.push({
        id: `o-${o.reference}-${k}`,
        at: h.at || o.createdAt,
        kind: "order",
        level: h.status === "failed" ? "warn" : "info",
        title: h.status === "pending" ? `New order ${o.reference} from ${o.customer.name}` : `${o.reference} → ${label}`,
        sub: `${h.by === "system" ? "Automatic" : `By ${h.by}`}${h.note ? ` · ${h.note}` : ""}`,
        href: `${base}/orders/${o.reference}`,
      });
    });
  }
  for (const e of entries) {
    items.push({
      id: `e-${e.id}`,
      at: e.createdAt,
      kind: "entry",
      level: "info",
      title: `New ${FORM_LABELS[e.form] ?? e.form} entry from ${submissionName(e)}`,
      sub: e.email,
      href: `${base}/entries/${e.id}`,
    });
  }
  for (const ev of events) {
    items.push({ id: `s-${ev.id}`, at: ev.at, kind: "site", level: ev.level, title: ev.summary, sub: ev.kind });
  }
  for (const a of audit) {
    items.push({
      id: `a-${a.id}`,
      at: a.at,
      kind: "admin",
      level: /locked|refused|isn't an admin/i.test(a.action) ? "warn" : "info",
      title: a.action,
      sub: [a.actor, a.place, a.browser].filter(Boolean).join(" · "),
    });
  }
  return items.sort((x, y) => y.at - x.at);
}
