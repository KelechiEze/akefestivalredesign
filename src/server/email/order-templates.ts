/*
  Shop order emails (docs/guides/14-shop-emails.md):
    orderReceipt     customer  paid: what they bought, delivery, total
    orderStaffAlert  office@   paid: the same plus phone and address, so the
                               order can be packed; flags an oversold item
    orderFailed      customer  card declined: nothing taken, try again
    orderReminder    customer  started paying 2 hours ago, didn't finish
    orderCancelled   customer  still unpaid after 24 hours: order closed
  The last three carry a "Return to your cart" link that refills the cart
  on any device (/cart/resume). While the site uses Paystack's test key,
  every one is marked [TEST] so nobody packs a test order.
  Same look as the form emails (layout.ts). Each can be swapped for a Brevo
  template (BREVO_TEMPLATE_ORDER_*); the same params are sent either way.
*/
import "server-only";
import { naira } from "@/lib/shop/catalog";
import { emailBaseUrl, paystackTestMode } from "../env";
import { orderLinkToken, type Order, type OrderLine } from "../orders";
import { formatAddress, PICKUP_LABEL } from "@/lib/shop/address";
import { productImageUrl } from "@/lib/shop/product-image";
import type { BuiltEmail } from "./templates";
import { bandButton, bandText, brand, button, colourBand, detailRows, emailShell, escapeHtml, escapeMultiline, eyebrow, heading, paragraph } from "./layout";

const city = "lagos" as const;
const SANS = "Arial, Helvetica, sans-serif";

const variant = (l: OrderLine) => [l.colour, l.size && `size ${l.size}`].filter(Boolean).join(", ");
const lineText = (l: OrderLine) => `${l.qty} × ${l.name}${variant(l) ? ` (${variant(l)})` : ""}: ${naira(l.qty * l.unitPrice)}`;
const firstName = (name: string) => name.trim().split(/\s+/)[0] ?? name;

/** Where links in emails point: the site, or localhost while developing. */
function linkBase(): string {
  if (process.env.NODE_ENV !== "production") return `http://localhost:${process.env.PORT ?? 3000}`;
  return emailBaseUrl();
}

/** Refills the cart from the order on any device. */
export function resumeUrl(o: Order): string {
  return `${linkBase()}/cart/resume?ref=${encodeURIComponent(o.reference)}&t=${orderLinkToken(o.reference)}`;
}

function paidTime(o: Order): string {
  const d = o.payment?.paidAt ? new Date(o.payment.paidAt) : new Date();
  return new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "Africa/Lagos" }).format(d) + " (Lagos time)";
}

/**
  What they bought, with a picture of each item: the real photo, the Aké
  Review cover, or the drawn product as a PNG (/api/shop/image/…). Images
  use the public site address, since email apps can't load localhost.
*/
function itemsHtml(o: Order): string {
  const base = emailBaseUrl();
  const rows = o.lines
    .map((l) => {
      const src = productImageUrl(base, l.productId, l.colour);
      const img = src
        ? `<img src="${escapeHtml(src)}" width="72" height="72" alt="${escapeHtml(l.name)}" style="display:block;width:72px;height:72px;border:0;border-radius:10px;object-fit:cover;background:#F3F1EF;">`
        : `<div style="width:72px;height:72px;border-radius:10px;background:#F3F1EF;"></div>`;
      return `<tr>
  <td width="72" valign="top" style="padding:12px 16px 12px 0;border-top:1px solid #E7E1DF;">${img}</td>
  <td valign="middle" style="padding:12px 0;border-top:1px solid #E7E1DF;font-family:${SANS};font-size:15px;line-height:1.5;color:#1D1515;">
    <strong>${escapeHtml(l.name)}</strong>${variant(l) ? `<br><span style="font-size:13px;color:#5B5252;">${escapeHtml(variant(l))}</span>` : ""}<br>
    <span style="font-size:13px;color:#5B5252;">Qty ${l.qty}</span>
  </td>
  <td valign="middle" align="right" style="padding:12px 0;border-top:1px solid #E7E1DF;font-family:${SANS};font-size:15px;color:#1D1515;white-space:nowrap;">${escapeHtml(naira(l.qty * l.unitPrice))}</td>
</tr>`;
    })
    .join("");
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;margin:0 0 8px;">${rows}</table>`;
}

const deliveryText = (o: Order) => `${o.delivery.label}: ${o.delivery.price === 0 ? "Free" : naira(o.delivery.price)}`;

function params(o: Order): Record<string, string> {
  return {
    name: o.customer.name,
    first_name: firstName(o.customer.name),
    email: o.customer.email,
    phone: o.customer.phone,
    reference: o.reference,
    items: o.lines.map(lineText).join("\n"),
    subtotal: naira(o.subtotal),
    delivery: deliveryText(o),
    address: o.address ? formatAddress(o.address) : PICKUP_LABEL[o.store],
    total: naira(o.total),
    paid_at: paidTime(o),
    test: paystackTestMode() ? "yes" : "",
  };
}

/* ---------- test marking ---------- */

const testSubject = (subject: string) => (paystackTestMode() ? `[TEST] ${subject}` : subject);
const TEST_LINE = "Test order: no money was taken. Don't pack or send anything.";
function testBanner(): string {
  if (!paystackTestMode()) return "";
  return `<p style="margin:0 0 20px;padding:10px 14px;border:2px dashed #B7791F;background:#FFF8E6;font-family:${SANS};font-size:14px;font-weight:bold;line-height:1.5;color:#7A4D00;">${TEST_LINE}</p>`;
}
const testText = () => (paystackTestMode() ? [`*** ${TEST_LINE} ***`, ""] : []);

/* ---------- shared pieces ---------- */

type Row = { label: string; value: string };
const rowsHtml = (rows: Row[]) => detailRows(rows.map((r) => ({ label: r.label, valueHtml: escapeMultiline(r.value) })));
/** The order's rows for HTML: the item pictures, then every other row ("Items" is shown as pictures). */
const orderHtml = (o: Order, rows: Row[]) => itemsHtml(o) + rowsHtml(rows.filter((r) => r.label !== "Items"));
const rowsText = (rows: Row[]) => rows.map((r) => (r.value.includes("\n") ? `${r.label}:\n${r.value}` : `${r.label}: ${r.value}`));
const help = (acc: string) =>
  paragraph(`Questions? Reply to this email or write to <a href="mailto:office@akefestival.org" style="color:${acc};">office@akefestival.org</a> with your order number.`);
const signOff = ["", "Questions? Reply to this email or write to office@akefestival.org.", "", "Aké Arts & Book Festival · office@akefestival.org"];

const orderRows = (o: Order, totalLabel: string): Row[] => [
  { label: "Order", value: o.reference },
  { label: "Items", value: o.lines.map(lineText).join("\n") },
  { label: "Delivery", value: deliveryText(o) },
  ...(o.address ? [{ label: "Address", value: formatAddress(o.address) }] : []),
  { label: totalLabel, value: naira(o.total) },
];

/** The not-paid emails (failed, reminder, cancelled): one shape, a return-to-cart button. */
function notPaidEmail(o: Order, c: { subject: string; preheader: string; eyebrow: string; title: string; intro: string; why?: string; cta: string }): BuiltEmail {
  const b = brand(city);
  const p = params(o);
  const subject = testSubject(c.subject);
  const url = resumeUrl(o);
  const rows = orderRows(o, "Total");
  const bodyHtml = [
    testBanner(),
    eyebrow(escapeHtml(c.eyebrow), b.acc),
    heading(escapeMultiline(c.title)),
    paragraph(escapeHtml(c.intro)),
    orderHtml(o, rows),
    button(c.cta, url, city),
    `<div style="height:16px;"></div>`,
    help(b.acc),
    c.why ? `<p style="margin:0;font-family:${SANS};font-size:13px;line-height:1.6;color:#5B5252;">${escapeHtml(c.why)}</p>` : "",
  ].join("");
  const text = [...testText(), c.title.replace("\n", " "), "", c.intro, "", ...rowsText(rows), "", `${c.cta}: ${url}`, ...signOff, ...(c.why ? ["", c.why] : [])].join("\n");
  return { subject, html: emailShell({ city, title: subject, preheader: c.preheader, bodyHtml }), text, params: { ...p, resume_url: url } };
}

/* ---------- paid ---------- */

export function orderReceipt(o: Order): BuiltEmail {
  const b = brand(city);
  const p = params(o);
  const subject = testSubject(`Your Aké order ${o.reference} is confirmed`);
  const rows = orderRows(o, "Total paid");
  rows.splice(2, 0, { label: "Subtotal", value: p.subtotal });
  const next = o.address
    ? "We'll pack your order and email you when it's on its way."
    : "We'll email you when your order is ready to collect at Aké Lagos.";
  const bodyHtml = [
    testBanner(),
    eyebrow("Order confirmed", b.acc),
    heading(escapeMultiline(`Thank you, ${p.first_name}.\nYour order is paid.`)),
    paragraph(escapeHtml(`${next} Keep this email as your receipt.`)),
    orderHtml(o, rows),
    paragraph(escapeHtml("Paystack may also send you a separate payment receipt. That's normal: it confirms the payment, and this email confirms your order.")),
    help(b.acc),
  ].join("");
  const bandHtml = colourBand(city, bandText("More from the Aké shop: tees, mugs and every issue of Aké Review.") + bandButton("Visit the shop", `${linkBase()}/shop`, city));
  const text = [...testText(), `Thank you, ${p.first_name}. Your order is paid.`, "", `${next} Keep this email as your receipt.`, "", ...rowsText(rows), ...signOff].join("\n");
  return { subject, html: emailShell({ city, title: subject, preheader: `Order ${o.reference} · ${p.total} paid`, bodyHtml, bandHtml }), text, params: p };
}

export function orderStaffAlert(o: Order, oversold: string[]): BuiltEmail {
  const b = brand(city);
  const p = params(o);
  const subject = testSubject(`${oversold.length ? "OVERSOLD · " : ""}New order ${o.reference} · ${p.total} · ${o.customer.name}`).slice(0, 150);
  const rows = [
    { label: "Customer", valueHtml: escapeHtml(o.customer.name) },
    { label: "Email", valueHtml: `<a href="mailto:${escapeHtml(o.customer.email)}" style="color:${b.acc};">${escapeHtml(o.customer.email)}</a>` },
    { label: "Phone", valueHtml: escapeHtml(o.customer.phone) },
    { label: "Delivery", valueHtml: escapeHtml(p.delivery) },
    { label: "Address", valueHtml: escapeMultiline(p.address) },
    { label: "Total paid", valueHtml: escapeHtml(p.total) },
    { label: "Paid", valueHtml: escapeHtml(`${p.paid_at}${o.payment?.channel ? ` · ${o.payment.channel}` : ""}`) },
    { label: "Order", valueHtml: escapeHtml(o.reference) },
  ];
  const warning = oversold.length
    ? `<p style="margin:0 0 16px;padding:12px 16px;background:${b.tint};font-family:${SANS};font-size:15px;line-height:1.6;color:${b.dark};"><strong>Not enough stock for:</strong> ${escapeHtml(oversold.join("; "))}. Restock, or refund that part in the Paystack dashboard and let the customer know.</p>`
    : "";
  const bodyHtml = [
    testBanner(),
    eyebrow("Website · Shop order", b.acc),
    heading(escapeHtml(`New paid order from ${o.customer.name}`)),
    warning,
    paragraph(`Press <strong>Reply</strong> to write to ${escapeHtml(firstName(o.customer.name))} directly.`),
    itemsHtml(o),
    detailRows(rows),
    button("Reply by email", `mailto:${o.customer.email}?subject=${encodeURIComponent(`Your Aké order ${o.reference}`)}`, city),
    `<p style="margin:16px 0 0;font-family:${SANS};font-size:13px;color:#5B5252;">Saved in Firebase → Firestore → orders → ${escapeHtml(o.reference)}. Paid through Paystack (Book Buzz Foundation).</p>`,
  ].join("");
  const text = [
    ...testText(),
    `New paid order from ${o.customer.name}`,
    ...(oversold.length ? ["", `NOT ENOUGH STOCK: ${oversold.join("; ")}`] : []),
    "",
    `Email: ${o.customer.email}`,
    `Phone: ${o.customer.phone}`,
    `Items:\n${p.items}`,
    `Delivery: ${p.delivery}`,
    `Address: ${p.address}`,
    `Total paid: ${p.total}`,
    `Paid: ${p.paid_at}`,
    `Order: ${o.reference}`,
  ].join("\n");
  return {
    subject,
    html: emailShell({ city, title: subject, preheader: `${o.customer.name} · ${p.total} · ${o.lines.length} item${o.lines.length === 1 ? "" : "s"}`, bodyHtml }),
    text,
    params: { ...p, oversold: oversold.join("; ") },
  };
}

/* ---------- not paid ---------- */

export function orderFailed(o: Order): BuiltEmail {
  const first = firstName(o.customer.name);
  return notPaidEmail(o, {
    subject: `Your payment for Aké order ${o.reference} didn't go through`,
    preheader: "No money was taken. Your cart is saved, so you can try again.",
    eyebrow: "Payment not completed",
    title: `Sorry, ${first}.\nYour payment didn't go through.`,
    intro: "Your bank or card declined the payment, so no money was taken and the order isn't placed yet. Your cart is saved: you can try again with another card, a bank transfer or USSD.",
    cta: "Try again",
  });
}

export function orderReminder(o: Order): BuiltEmail {
  const first = firstName(o.customer.name);
  return notPaidEmail(o, {
    subject: `You left something in your Aké cart`,
    preheader: `Order ${o.reference} isn't paid yet. Your cart is saved.`,
    eyebrow: "Your order isn't finished",
    title: `${first}, your order\nis waiting for you.`,
    intro: "You started paying for these but didn't finish, so nothing has been charged. Your cart is saved: pick up where you left off.",
    why: "You're getting this one reminder because you started an order on akefestival.org. We won't send another.",
    cta: "Return to your cart",
  });
}

export function orderCancelled(o: Order): BuiltEmail {
  const first = firstName(o.customer.name);
  return notPaidEmail(o, {
    subject: `Your Aké order ${o.reference} has been cancelled`,
    preheader: "It wasn't paid within 24 hours, so nothing was charged.",
    eyebrow: "Order cancelled",
    title: `${first}, we've cancelled\nyour unpaid order.`,
    intro: "This order wasn't paid within 24 hours, so we've closed it. Nothing was charged. If you still want these, you can put them back in your cart in one click.",
    why: "You're getting this because you started an order on akefestival.org.",
    cta: "Return to your cart",
  });
}

/* ---------- status updates from the admin (Phase 4) ---------- */

/** shipped, ready for collection or refunded: one plain shape, no button. */
function statusEmail(o: Order, c: { subject: string; preheader: string; eyebrow: string; title: string; intro: string; note?: string }): BuiltEmail {
  const b = brand(city);
  const p = params(o);
  const subject = testSubject(c.subject);
  const rows = orderRows(o, o.status === "refunded" ? "Refunded" : "Total paid");
  const bodyHtml = [
    testBanner(),
    eyebrow(escapeHtml(c.eyebrow), b.acc),
    heading(escapeMultiline(c.title)),
    paragraph(escapeHtml(c.intro)),
    c.note ? paragraph(`<strong>A note from the team:</strong> ${escapeMultiline(c.note)}`) : "",
    orderHtml(o, rows),
    help(b.acc),
  ].join("");
  const text = [...testText(), c.title.replace("\n", " "), "", c.intro, ...(c.note ? ["", `A note from the team: ${c.note}`] : []), "", ...rowsText(rows), ...signOff].join("\n");
  return { subject, html: emailShell({ city, title: subject, preheader: c.preheader, bodyHtml }), text, params: { ...p, note: c.note ?? "" } };
}

export function orderShipped(o: Order, note?: string): BuiltEmail {
  const first = firstName(o.customer.name);
  return statusEmail(o, {
    subject: `Your Aké order ${o.reference} is on its way`,
    preheader: "Your order has left us.",
    eyebrow: "On its way",
    title: `Good news, ${first}.\nYour order is on its way.`,
    intro: "We've packed your order and handed it to the courier. They'll call the number you gave us before they deliver.",
    note,
  });
}

export function orderReady(o: Order, note?: string): BuiltEmail {
  const first = firstName(o.customer.name);
  return statusEmail(o, {
    subject: `Your Aké order ${o.reference} is ready to collect`,
    preheader: "Bring your order number when you collect.",
    eyebrow: "Ready to collect",
    title: `${first}, your order\nis ready to collect.`,
    intro: `${PICKUP_LABEL[o.store]}: bring this email or your order number, ${o.reference}. Write to office@akefestival.org if you need the collection times.`,
    note,
  });
}

export function orderRefunded(o: Order, note?: string): BuiltEmail {
  const first = firstName(o.customer.name);
  return statusEmail(o, {
    subject: `Your Aké order ${o.reference} has been refunded`,
    preheader: "Your refund is on its way back to you.",
    eyebrow: "Refunded",
    title: `${first}, your order\nhas been refunded.`,
    intro: "We've refunded your payment through Paystack. Depending on your bank it can take a few working days to show on your statement.",
    note,
  });
}
