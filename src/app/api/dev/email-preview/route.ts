/*
  Development only: shows the coded emails in the browser with sample data.
    /api/dev/email-preview?t=contact-reply&city=london
    /api/dev/email-preview?t=contact-staff
    /api/dev/email-preview?t=stand-reply   (or stand-staff)
    /api/dev/email-preview?t=waitlist-reply (or waitlist-staff)
  Returns 404 on any production build.
*/
import {
  contactReply,
  contactStaffAlert,
  standReply,
  standStaffAlert,
  waitlistReply,
  waitlistStaffAlert,
  type BuiltEmail,
} from "@/server/email/templates";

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

  const emails: Record<string, () => BuiltEmail> = {
    "contact-reply": () => contactReply(contact),
    "contact-staff": () => contactStaffAlert(contact),
    "stand-reply": () => standReply(stand),
    "stand-staff": () => standStaffAlert(stand),
    "waitlist-reply": () => waitlistReply(waitlist),
    "waitlist-staff": () => waitlistStaffAlert(waitlist),
  };
  const build = emails[t];
  if (!build) return new Response(`Unknown email. Try: ${Object.keys(emails).join(", ")}`, { status: 404 });
  return new Response(build().html, { headers: { "content-type": "text/html; charset=utf-8" } });
}
