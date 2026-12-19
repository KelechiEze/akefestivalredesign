/*
  Development only: shows the coded emails in the browser with sample data.
    /api/dev/email-preview?t=contact-reply&city=london
    /api/dev/email-preview?t=contact-staff
  Returns 404 on any production build.
*/
import { contactReply, contactStaffAlert, type ContactDetails } from "@/server/email/templates";

export async function GET(request: Request) {
  if (process.env.NODE_ENV === "production") return new Response("Not found", { status: 404 });

  const url = new URL(request.url);
  const t = url.searchParams.get("t") ?? "contact-reply";
  const london = url.searchParams.get("city") === "london";

  const sample: ContactDetails = {
    name: "Ada Okafor",
    email: "ada@example.com",
    topic: london ? "Aké London" : "Partnership",
    message: "Hello Aké team,\n\nWe'd love to talk about partnering on a reading series at this year's festival. Who's the best person to speak to?\n\nThanks, Ada <b>(this should not be bold)</b>",
    submissionId: "sample123",
    receivedAt: new Date(),
  };

  const email = t === "contact-staff" ? contactStaffAlert(sample) : contactReply(sample);
  return new Response(email.html, { headers: { "content-type": "text/html; charset=utf-8" } });
}
