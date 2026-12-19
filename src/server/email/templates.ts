/*
  The coded email templates. Each returns the subject, HTML, plain text and
  the params a Brevo template would use instead ({{ params.name }} etc.).
  See docs/guides/11-email-templates.md.
*/
import "server-only";
import {
  bandButton,
  bandText,
  brand,
  button,
  colourBand,
  detailRows,
  emailShell,
  escapeHtml,
  escapeMultiline,
  eyebrow,
  heading,
  paragraph,
  type City,
} from "./layout";

export type ContactDetails = {
  name: string;
  email: string;
  topic: string;
  message: string;
  submissionId: string;
  receivedAt: Date;
};

export type BuiltEmail = { subject: string; html: string; text: string; params: Record<string, string> };

/** London branding for London questions; Lagos for everything else. */
export function contactCity(topic: string): City {
  return topic === "Aké London" ? "london" : "lagos";
}

function firstName(name: string): string {
  return name.trim().split(/\s+/)[0] ?? name;
}

function formatTime(d: Date): string {
  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Africa/Lagos",
  }).format(d) + " (Lagos time)";
}

function contactParams(c: ContactDetails): Record<string, string> {
  return {
    name: c.name,
    first_name: firstName(c.name),
    email: c.email,
    topic: c.topic,
    message: c.message,
    submission_id: c.submissionId,
    received_at: formatTime(c.receivedAt),
  };
}

/** To the visitor: "we've got your message". */
export function contactReply(c: ContactDetails): BuiltEmail {
  const city = contactCity(c.topic);
  const b = brand(city);
  const first = firstName(c.name);
  const subject = "We've got your message | Aké Arts & Book Festival";

  const bodyHtml = [
    eyebrow("Message received", b.acc),
    heading(`Thanks, ${escapeHtml(first)}.<br>We've got your message.`),
    paragraph(
      "Thank you for writing to the Aké Arts &amp; Book Festival. Someone from the team will read it and reply to this email address, usually within a few working days.",
    ),
    paragraph("Here's a copy of what you sent:"),
    detailRows([
      { label: "About", valueHtml: escapeHtml(c.topic) },
      { label: "Message", valueHtml: escapeMultiline(c.message) },
    ]),
  ].join("");

  const bandHtml = colourBand(
    city,
    bandText("While you wait, see what's coming up at the festival.") + bandButton(city === "london" ? "Explore Aké London" : "Explore Aké Lagos", b.homeUrl, city),
  );

  const text = [
    `Thanks, ${first}. We've got your message.`,
    "",
    "Thank you for writing to the Aké Arts & Book Festival. Someone from the team will read it and reply to this email address, usually within a few working days.",
    "",
    `About: ${c.topic}`,
    "Message:",
    c.message,
    "",
    `Explore the festival: ${b.homeUrl}`,
    "",
    "Aké Arts & Book Festival · office@akefestival.org",
  ].join("\n");

  return {
    subject,
    html: emailShell({ city, title: subject, preheader: "Thanks for writing to Aké. Here's a copy of your message.", bodyHtml, bandHtml }),
    text,
    params: contactParams(c),
  };
}

/** To office@: a new contact message. Reply-to is the visitor. */
export function contactStaffAlert(c: ContactDetails): BuiltEmail {
  const city = contactCity(c.topic);
  const b = brand(city);
  const subject = `New contact message: ${c.topic} from ${c.name}`.slice(0, 150);

  const bodyHtml = [
    eyebrow("Website · Contact form", b.acc),
    heading("New contact message"),
    paragraph(`Press <strong>Reply</strong> to answer ${escapeHtml(c.name)} directly.`),
    detailRows([
      { label: "Name", valueHtml: escapeHtml(c.name) },
      { label: "Email", valueHtml: `<a href="mailto:${escapeHtml(c.email)}" style="color:${b.acc};">${escapeHtml(c.email)}</a>` },
      { label: "About", valueHtml: escapeHtml(c.topic) },
      { label: "Message", valueHtml: escapeMultiline(c.message) },
      { label: "Received", valueHtml: escapeHtml(formatTime(c.receivedAt)) },
      { label: "Ref", valueHtml: escapeHtml(c.submissionId) },
    ]),
    button("Reply by email", `mailto:${c.email}?subject=${encodeURIComponent("Re: your message to Aké")}`, city),
    `<p style="margin:16px 0 0;font-family:Arial, Helvetica, sans-serif;font-size:13px;color:#5B5252;">Saved in Firebase → Firestore → submissions.</p>`,
  ].join("");

  const text = [
    "New contact message",
    "",
    `Name: ${c.name}`,
    `Email: ${c.email}`,
    `About: ${c.topic}`,
    `Received: ${formatTime(c.receivedAt)}`,
    `Ref: ${c.submissionId}`,
    "",
    c.message,
  ].join("\n");

  return {
    subject,
    html: emailShell({ city, title: subject, preheader: `${c.name}: ${c.message.slice(0, 80)}`, bodyHtml }),
    text,
    params: contactParams(c),
  };
}
