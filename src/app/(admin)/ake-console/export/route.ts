/*
  "Download as Excel": CSV of orders, payments, form entries or customers.
  /<ADMIN_PATH>/export?type=orders&status=paid (the proxy rewrites it here).
  Checks the admin session itself and records every download in the audit log.
*/
import { requireAdmin, audit } from "@/server/admin/auth";
import { canView } from "@/lib/admin/access";
import { customersFrom, FIELD_LABELS, FORM_LABELS, listOrders, listSubmissions, paymentState, submissionName } from "@/server/admin/data";
import { toCsv } from "@/server/admin/csv";
import { STATUS_LABEL, type Status } from "@/lib/admin/order-flow";
import { formatAddress } from "@/lib/shop/address";
import { received } from "@/server/orders";

const iso = (t: number) => (t ? new Date(t).toISOString().replace("T", " ").slice(0, 16) + " UTC" : "");

export async function GET(request: Request) {
  const admin = await requireAdmin();
  const url = new URL(request.url);
  const type = url.searchParams.get("type") ?? "";
  const status = url.searchParams.get("status") ?? "";
  const state = url.searchParams.get("state") ?? "";
  const form = url.searchParams.get("form") ?? "";
  // each download belongs to an area: the admin needs at least view access to it
  const area = type === "entries" ? "entries" : "orders";
  if (!canView(admin.access, area)) return new Response("You don't have access to this download.", { status: 403 });
  let header: string[] = [];
  let rows: unknown[][] = [];

  if (type === "orders" || type === "payments") {
    let orders = await listOrders();
    if (type === "orders" && status && status !== "all") {
      orders = orders.filter((o) => (status === "to-pack" ? o.status === "paid" || o.status === "packed" : o.status === status));
    }
    if (type === "payments" && state) orders = orders.filter((o) => paymentState(o.status as Status) === state);
    header = ["Order", "Placed", "Status", "Payment", "Customer", "Email", "Phone", "Items", "Subtotal", "Delivery", "Delivery price", "Total", "Paystack fee", "Received", "Currency", "Address", "Paid at", "Channel", "Note"];
    rows = orders.map((o) => [
      o.reference,
      iso(o.createdAt),
      STATUS_LABEL[o.status as Status] ?? o.status,
      paymentState(o.status as Status),
      o.customer?.name,
      o.customer?.email,
      o.customer?.phone,
      o.lines.map((l) => `${l.qty} x ${l.name}${l.colour ? ` (${l.colour})` : ""}${l.size ? ` size ${l.size}` : ""}`).join("; "),
      o.subtotal,
      o.delivery?.label,
      o.delivery?.price,
      o.total,
      typeof o.payment?.fee === "number" ? o.payment.fee : "",
      received(o.payment) ?? "",
      o.currency,
      o.address ? formatAddress(o.address).replace(/\n/g, ", ") : "Collect",
      o.payment?.paidAt ?? "",
      o.payment?.channel ?? "",
      o.note ?? "",
    ]);
  } else if (type === "entries") {
    let entries = await listSubmissions();
    if (form && form !== "all") entries = entries.filter((e) => e.form === form);
    const keys = [...new Set(entries.flatMap((e) => Object.keys(e.fields)))];
    header = ["Received", "Form", "Status", "Name", "Email", ...keys.map((k) => FIELD_LABELS[k] ?? k), "Reference"];
    rows = entries.map((e) => [iso(e.createdAt), FORM_LABELS[e.form] ?? e.form, e.status, submissionName(e), e.email, ...keys.map((k) => e.fields[k] ?? ""), e.id]);
  } else if (type === "customers") {
    const customers = customersFrom(await listOrders());
    header = ["Name", "Email", "Phone", "Orders", "Paid orders", "Spent (NGN)", "First order", "Last order", "Last order number"];
    rows = customers.map((c) => [c.name, c.email, c.phone, c.orders, c.paidOrders, c.spent, iso(c.firstAt), iso(c.lastAt), c.lastReference]);
  } else {
    return new Response("Unknown export.", { status: 400 });
  }

  await audit(admin.email, `Downloaded ${type} (${rows.length} rows)`, [status, state, form].filter(Boolean).join(" "));
  const day = new Date().toISOString().slice(0, 10);
  return new Response(toCsv(header, rows), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="ake-${type}-${day}.csv"`,
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}
