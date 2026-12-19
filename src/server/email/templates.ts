/*
  The coded email templates. Every form sends two emails built from the same
  two shapes:
    reply        to the visitor: thanks, a copy of what they sent, one colour
                 band with a link back to the festival
    staff alert  to office@: every field, the time and the reference; Reply
                 goes to the visitor
  Each returns the subject, HTML, plain text and the params a Brevo template
  would use instead ({{ params.first_name }} etc.). See
  docs/guides/11-email-templates.md.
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

export type BuiltEmail = { subject: string; html: string; text: string; params: Record<string, string> };
type Row = { label: string; value: string };

function firstName(name: string): string {
  return name.trim().split(/\s+/)[0] ?? name;
}

function formatTime(d: Date): string {
  return (
    new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "Africa/Lagos" }).format(d) + " (Lagos time)"
  );
}

const rowsHtml = (rows: Row[]) => rows.map((r) => ({ label: r.label, valueHtml: escapeMultiline(r.value) }));
const rowsText = (rows: Row[]) => rows.map((r) => (r.value.includes("\n") ? `${r.label}:\n${r.value}` : `${r.label}: ${r.value}`));

/* ---------- the two shapes ---------- */

function buildReply(o: {
  city: City;
  subject: string;
  preheader: string;
  eyebrow: string;
  /** plain text; the line break becomes <br> */
  title: string;
  intro: string;
  copyLabel: string;
  rows: Row[];
  band: string;
  params: Record<string, string>;
}): BuiltEmail {
  const b = brand(o.city);
  const cta = o.city === "london" ? "Explore Aké London" : "Explore Aké Lagos";
  const bodyHtml = [
    eyebrow(escapeHtml(o.eyebrow), b.acc),
    heading(escapeMultiline(o.title)),
    paragraph(escapeHtml(o.intro)),
    paragraph(escapeHtml(o.copyLabel)),
    detailRows(rowsHtml(o.rows)),
  ].join("");
  const bandHtml = colourBand(o.city, bandText(escapeHtml(o.band)) + bandButton(cta, b.homeUrl, o.city));
  const text = [o.title.replace("\n", " "), "", o.intro, "", ...rowsText(o.rows), "", `${cta}: ${b.homeUrl}`, "", "Aké Arts & Book Festival · office@akefestival.org"].join("\n");
  return { subject: o.subject, html: emailShell({ city: o.city, title: o.subject, preheader: o.preheader, bodyHtml, bandHtml }), text, params: o.params };
}

function buildStaffAlert(o: {
  city: City;
  subject: string;
  formLabel: string;
  title: string;
  name: string;
  email: string;
  rows: Row[];
  submissionId: string;
  receivedAt: Date;
  params: Record<string, string>;
}): BuiltEmail {
  const b = brand(o.city);
  const all: { label: string; valueHtml: string }[] = [
    ...rowsHtml(o.rows.slice(0, 1)),
    { label: "Email", valueHtml: `<a href="mailto:${escapeHtml(o.email)}" style="color:${b.acc};">${escapeHtml(o.email)}</a>` },
    ...rowsHtml(o.rows.slice(1)),
    { label: "Received", valueHtml: escapeHtml(formatTime(o.receivedAt)) },
    { label: "Ref", valueHtml: escapeHtml(o.submissionId) },
  ];
  const bodyHtml = [
    eyebrow(`Website · ${escapeHtml(o.formLabel)}`, b.acc),
    heading(escapeHtml(o.title)),
    paragraph(`Press <strong>Reply</strong> to answer ${escapeHtml(o.name)} directly.`),
    detailRows(all),
    button("Reply by email", `mailto:${o.email}?subject=${encodeURIComponent("Re: Aké Arts & Book Festival")}`, o.city),
    `<p style="margin:16px 0 0;font-family:Arial, Helvetica, sans-serif;font-size:13px;color:#5B5252;">Saved in Firebase → Firestore → submissions.</p>`,
  ].join("");
  const text = [
    o.title,
    "",
    ...rowsText(o.rows.slice(0, 1)),
    `Email: ${o.email}`,
    ...rowsText(o.rows.slice(1)),
    `Received: ${formatTime(o.receivedAt)}`,
    `Ref: ${o.submissionId}`,
  ].join("\n");
  const preheader = `${o.name}: ${o.rows.map((r) => r.value).join(" · ")}`.slice(0, 120);
  return { subject: o.subject.slice(0, 150), html: emailShell({ city: o.city, title: o.subject, preheader, bodyHtml }), text, params: o.params };
}

const baseParams = (name: string, email: string, id: string, at: Date) => ({
  name,
  first_name: firstName(name),
  email,
  submission_id: id,
  received_at: formatTime(at),
});

/* ---------- contact (About page) ---------- */

export type ContactDetails = { name: string; email: string; topic: string; message: string; submissionId: string; receivedAt: Date };

/** London branding for London questions; Lagos for everything else. */
export function contactCity(topic: string): City {
  return topic === "Aké London" ? "london" : "lagos";
}

const contactParams = (c: ContactDetails) => ({ ...baseParams(c.name, c.email, c.submissionId, c.receivedAt), topic: c.topic, message: c.message });

export function contactReply(c: ContactDetails): BuiltEmail {
  return buildReply({
    city: contactCity(c.topic),
    subject: "We've got your message | Aké Arts & Book Festival",
    preheader: "Thanks for writing to Aké. Here's a copy of your message.",
    eyebrow: "Message received",
    title: `Thanks, ${firstName(c.name)}.\nWe've got your message.`,
    intro: "Thank you for writing to the Aké Arts & Book Festival. Someone from the team will read it and reply to this email address, usually within a few working days.",
    copyLabel: "Here's a copy of what you sent:",
    rows: [
      { label: "About", value: c.topic },
      { label: "Message", value: c.message },
    ],
    band: "While you wait, see what's coming up at the festival.",
    params: contactParams(c),
  });
}

export function contactStaffAlert(c: ContactDetails): BuiltEmail {
  return buildStaffAlert({
    city: contactCity(c.topic),
    subject: `New contact message: ${c.topic} from ${c.name}`,
    formLabel: "Contact form",
    title: "New contact message",
    name: c.name,
    email: c.email,
    rows: [
      { label: "Name", value: c.name },
      { label: "About", value: c.topic },
      { label: "Message", value: c.message },
    ],
    submissionId: c.submissionId,
    receivedAt: c.receivedAt,
    params: contactParams(c),
  });
}

/* ---------- stands (Aké London › Partners) ---------- */

export type StandDetails = { business: string; email: string; category: string; submissionId: string; receivedAt: Date };

const standParams = (s: StandDetails) => ({ ...baseParams(s.business, s.email, s.submissionId, s.receivedAt), business: s.business, category: s.category });

export function standReply(s: StandDetails): BuiltEmail {
  return buildReply({
    city: "london",
    subject: "Your Aké London stand application",
    preheader: "Thanks for applying for a stand at Aké London. Here's what happens next.",
    eyebrow: "Stand application received",
    title: `Thank you, ${s.business}.\nWe've got your application.`,
    intro: "Thank you for applying for a stand at Aké London. The team will be in touch at this email address with the stand price, size and set-up times, and to confirm your place.",
    copyLabel: "Here's what you sent:",
    rows: [
      { label: "Business", value: s.business },
      { label: "Selling", value: s.category },
    ],
    band: "Aké London is on 3 July 2027. See what the day holds.",
    params: standParams(s),
  });
}

export function standStaffAlert(s: StandDetails): BuiltEmail {
  return buildStaffAlert({
    city: "london",
    subject: `New stand application: ${s.business} (${s.category})`,
    formLabel: "Aké London stands",
    title: "New stand application",
    name: s.business,
    email: s.email,
    rows: [
      { label: "Business", value: s.business },
      { label: "Selling", value: s.category },
    ],
    submissionId: s.submissionId,
    receivedAt: s.receivedAt,
    params: standParams(s),
  });
}

/* ---------- waitlist (Aké London pages) ---------- */

export type WaitlistDetails = { first: string; email: string; interest: string; submissionId: string; receivedAt: Date };

const interestText = (i: string) => (i === "Both" ? "Aké London and Aké Lagos" : `Aké ${i}`);
const waitlistParams = (w: WaitlistDetails) => ({ ...baseParams(w.first, w.email, w.submissionId, w.receivedAt), interest: w.interest });

export function waitlistReply(w: WaitlistDetails): BuiltEmail {
  return buildReply({
    city: "london",
    subject: "You're on the Aké waitlist",
    preheader: "We'll tell you first when the line-up is announced.",
    eyebrow: "You're on the waitlist",
    title: `Thanks, ${firstName(w.first)}.\nYou're on the list.`,
    intro: `We'll email you first when the line-up for ${interestText(w.interest)} is announced, and remind you before early bird prices end.`,
    copyLabel: "Your sign-up:",
    rows: [
      { label: "Name", value: w.first },
      { label: "Interested in", value: w.interest },
    ],
    band: "Aké London is on 3 July 2027. See what the day holds.",
    params: waitlistParams(w),
  });
}

export function waitlistStaffAlert(w: WaitlistDetails): BuiltEmail {
  return buildStaffAlert({
    city: "london",
    subject: `New waitlist sign-up: ${w.first} (${w.interest})`,
    formLabel: "Aké London waitlist",
    title: "New waitlist sign-up",
    name: w.first,
    email: w.email,
    rows: [
      { label: "Name", value: w.first },
      { label: "Interested in", value: w.interest },
    ],
    submissionId: w.submissionId,
    receivedAt: w.receivedAt,
    params: waitlistParams(w),
  });
}
