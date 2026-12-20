/*
  Sending the shop's order emails through Brevo.
    sendOrderEmails          paid: the customer's receipt and the office alert
    sendCustomerOrderEmail   not paid: failed, reminder or cancelled
  Callers send only after the step that happens once (markPaid returned
  "paid", closePendingOrder or claimReminder returned true), so each email
  goes out once per order. See docs/guides/14-shop-emails.md.
*/
import "server-only";
import { sendEmail } from "./brevo";
import { brevoTemplateId, staffEmails, type TemplateName } from "./env";
import { orderCancelled, orderFailed, orderReceipt, orderReminder, orderStaffAlert } from "./email/order-templates";
import type { BuiltEmail } from "./email/templates";
import type { Order } from "./orders";
import { logEvent } from "./admin/events";

const replyToOffice = () => ({ email: staffEmails()[0], name: "Aké Arts & Book Festival" });

export async function sendOrderEmails(order: Order, oversold: string[]): Promise<void> {
  const office = staffEmails();
  const results = await Promise.allSettled([
    sendEmail({
      to: { email: order.customer.email, name: order.customer.name },
      replyTo: replyToOffice(),
      ...orderReceipt(order),
      templateId: brevoTemplateId("ORDER_RECEIPT"),
    }),
    sendEmail({
      to: office.map((email) => ({ email })),
      replyTo: { email: order.customer.email, name: order.customer.name },
      ...orderStaffAlert(order, oversold),
      templateId: brevoTemplateId("ORDER_STAFF"),
    }),
  ]);
  for (const r of results) {
    if (r.status === "rejected") {
      console.error(`[orders] email failed (order ${order.reference})`, r.reason);
      await logEvent("email.failed", `Order email failed for ${order.reference}`, { reference: order.reference, reason: String(r.reason).slice(0, 200) });
    }
  }
}

const NOT_PAID: Record<"failed" | "reminder" | "cancelled", { build: (o: Order) => BuiltEmail; template: TemplateName }> = {
  failed: { build: orderFailed, template: "ORDER_FAILED" },
  reminder: { build: orderReminder, template: "ORDER_REMINDER" },
  cancelled: { build: orderCancelled, template: "ORDER_CANCELLED" },
};

export async function sendCustomerOrderEmail(kind: keyof typeof NOT_PAID, order: Order): Promise<void> {
  const { build, template } = NOT_PAID[kind];
  try {
    await sendEmail({
      to: { email: order.customer.email, name: order.customer.name },
      replyTo: replyToOffice(),
      ...build(order),
      templateId: brevoTemplateId(template),
    });
  } catch (err) {
    console.error(`[orders] ${kind} email failed (order ${order.reference})`, err);
    await logEvent("email.failed", `"${kind}" email failed for ${order.reference}`, { reference: order.reference, reason: String(err).slice(0, 200) });
  }
}
