/*
  Development only: shows the coded emails in the browser with sample data.
    /api/dev/email-preview?t=contact-reply&city=london
    /api/dev/email-preview?t=contact-staff
    /api/dev/email-preview?t=stand-reply   (or stand-staff)
    /api/dev/email-preview?t=waitlist-reply
    /api/dev/email-preview?t=order-receipt   (or order-staff, order-staff-oversold,
                                              order-failed, order-reminder, order-cancelled)
  Order emails show the [TEST] banner while PAYSTACK_SECRET_KEY is a test key.
  Returns 404 on any production build.
*/
import {
  contactReply,
  contactStaffAlert,
  standReply,
  standStaffAlert,
  waitlistReply,
  type BuiltEmail,
} from "@/server/email/templates";
import { orderCancelled, orderFailed, orderReceipt, orderReminder, orderStaffAlert } from "@/server/email/order-templates";
import type { Order } from "@/server/orders";

export async function GET(request: Request) {
  if (process.env.NODE_ENV === "production") return new Response("Not found", { status: 404 });

  const url = new URL(request.url);
  const t = url.searchParams.get("t") ?? "contact-reply";
  const london = url.searchParams.get("city") === "london";
  const meta = { submissionId: "sample123", receivedAt: new Date() };

  const contact = {
    ...meta,
    name: "Ada Okafor",
    email: "ada@example.com",
    topic: london ? "Aké London" : "Partnership",
    message: "Hello Aké team,\n\nWe'd love to talk about partnering on a reading series at this year's festival. Who's the best person to speak to?\n\nThanks, Ada <b>(this should not be bold)</b>",
  };
  const stand = { ...meta, business: "Mama Put Kitchen", email: "hello@example.com", category: "Food and drink" };
  const waitlist = { ...meta, first: "Ada", email: "ada@example.com", interest: "Both" };

  const order: Order = {
    reference: "AKE-261219-7Q4K",
    status: "paid",
    store: "lagos",
    lines: [
      { productId: "classic-tee", name: "Aké Classic Tee", colour: "Black", size: "M", qty: 2, unitPrice: 10000 },
      { productId: "ake-review-2024", name: "Aké Review 2024", colour: null, size: null, qty: 1, unitPrice: 8000 },
      { productId: "logo-mug", name: "Aké Logo Mug", colour: "White", size: null, qty: 1, unitPrice: 6000 },
    ],
    subtotal: 28000,
    delivery: { key: "lagos", label: "Delivery in Lagos", price: 2500 },
    total: 30500,
    currency: "NGN",
    customer: { name: "Ada Okafor", email: "ada@example.com", phone: "+234 803 000 0000" },
    address: { line1: "12 Allen Avenue", line2: "Opposite the filling station", city: "Ikeja", state: "Lagos", country: "Nigeria" },
    payment: { provider: "paystack", reference: "AKE-261219-7Q4K", channel: "card", paidAt: new Date().toISOString(), amount: 30500 },
  };

  const emails: Record<string, () => BuiltEmail> = {
    "order-receipt": () => orderReceipt(order),
    "order-staff": () => orderStaffAlert(order, []),
    "order-staff-oversold": () => orderStaffAlert(order, ["Aké Classic Tee, Black, size M (1 left, 2 ordered)"]),
    "order-failed": () => orderFailed({ ...order, status: "failed", payment: null }),
    "order-reminder": () => orderReminder({ ...order, status: "pending", payment: null }),
    "order-cancelled": () => orderCancelled({ ...order, status: "cancelled", payment: null }),
    "contact-reply": () => contactReply(contact),
    "contact-staff": () => contactStaffAlert(contact),
    "stand-reply": () => standReply(stand),
    "stand-staff": () => standStaffAlert(stand),
    "waitlist-reply": () => waitlistReply(waitlist),
  };
  const build = emails[t];
  if (!build) return new Response(`Unknown email. Try: ${Object.keys(emails).join(", ")}`, { status: 404 });
  return new Response(build().html, { headers: { "content-type": "text/html; charset=utf-8" } });
}
