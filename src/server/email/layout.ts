/*
  The shared look of every Aké email, matching the website: white page, the
  Aké logo on top, one colour band (red/brown for Lagos, blue/navy for
  London), Georgia headings and Arial body text (email apps don't load web
  fonts), thin grey lines, and a footer with the address and socials.

  Table layout and inline styles only, so it holds up in Gmail, Outlook and
  Apple Mail. Every value from a visitor goes through escapeHtml().
*/
import "server-only";
import { emailBaseUrl } from "../env";

export type City = "lagos" | "london";

const BRAND = {
  lagos: { acc: "#AD1F1F", dark: "#60100F", tint: "#FBEEEC", logo: "/images/brand/ake-logo.png", logoH: 67, home: "/lagos" },
  london: { acc: "#0A229D", dark: "#061566", tint: "#E8EBF7", logo: "/images/brand/ake-london-logo.png", logoH: 77, home: "/london" },
} as const;

const INK = "#1D1515";
const MUTED = "#5B5252";
const LINE = "#E7E1DF";
const SERIF = "Georgia, 'Times New Roman', serif";
const SANS = "Arial, Helvetica, sans-serif";

const SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com/akefestival/" },
  { label: "X", href: "https://x.com/akefestival" },
  { label: "Facebook", href: "https://www.facebook.com/akefestival" },
  { label: "YouTube", href: "https://www.youtube.com/@AkefestivalOrg/" },
];

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Escaped, with line breaks kept. */
export function escapeMultiline(value: string): string {
  return escapeHtml(value).replace(/\r?\n/g, "<br>");
}

export function brand(city: City) {
  const b = BRAND[city];
  const base = emailBaseUrl();
  return { ...b, logoUrl: `${base}${b.logo}`, homeUrl: `${base}${b.home}`, base };
}

/* ---------- building blocks (all take already-escaped HTML) ---------- */

export function heading(html: string): string {
  return `<h1 style="margin:0 0 16px;font-family:${SERIF};font-size:30px;line-height:1.2;font-weight:normal;color:${INK};">${html}</h1>`;
}

export function paragraph(html: string): string {
  return `<p style="margin:0 0 16px;font-family:${SANS};font-size:16px;line-height:1.6;color:${INK};">${html}</p>`;
}

export function eyebrow(text: string, color: string): string {
  return `<p style="margin:0 0 10px;font-family:${SANS};font-size:12px;letter-spacing:2px;text-transform:uppercase;font-weight:bold;color:${color};">${text}</p>`;
}

/** Label/value rows with grey lines, like the site's forms. */
export function detailRows(rows: { label: string; valueHtml: string }[]): string {
  const tr = rows
    .map(
      (r) => `<tr>
  <td valign="top" style="padding:12px 16px 12px 0;border-top:1px solid ${LINE};font-family:${SANS};font-size:12px;letter-spacing:1px;text-transform:uppercase;color:${MUTED};width:110px;">${escapeHtml(r.label)}</td>
  <td valign="top" style="padding:12px 0;border-top:1px solid ${LINE};font-family:${SANS};font-size:15px;line-height:1.6;color:${INK};">${r.valueHtml}</td>
</tr>`,
    )
    .join("");
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;border-bottom:1px solid ${LINE};margin:0 0 24px;">${tr}</table>`;
}

/** The one colour section of the email. */
export function colourBand(city: City, innerHtml: string): string {
  const b = BRAND[city];
  return `<tr><td style="background:${b.acc};padding:32px 40px;" class="px">${innerHtml}</td></tr>`;
}

export function bandText(html: string): string {
  return `<p style="margin:0 0 18px;font-family:${SERIF};font-size:20px;line-height:1.4;color:#FFFFFF;">${html}</p>`;
}

export function bandButton(label: string, href: string, city: City): string {
  const b = BRAND[city];
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td style="background:#FFFFFF;">
<a href="${escapeHtml(href)}" style="display:inline-block;padding:13px 26px;font-family:${SANS};font-size:14px;font-weight:bold;letter-spacing:1px;text-transform:uppercase;color:${b.dark};text-decoration:none;">${escapeHtml(label)} &rarr;</a>
</td></tr></table>`;
}

export function button(label: string, href: string, city: City): string {
  const b = BRAND[city];
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 8px;"><tr><td style="background:${b.acc};">
<a href="${escapeHtml(href)}" style="display:inline-block;padding:13px 26px;font-family:${SANS};font-size:14px;font-weight:bold;letter-spacing:1px;text-transform:uppercase;color:#FFFFFF;text-decoration:none;">${escapeHtml(label)} &rarr;</a>
</td></tr></table>`;
}

/* ---------- the whole email ---------- */

export function emailShell({
  city,
  title,
  preheader,
  bodyHtml,
  bandHtml = "",
}: {
  city: City;
  title: string;
  preheader: string;
  /** Rows of the white body section (already escaped). */
  bodyHtml: string;
  /** Optional colour band row, from colourBand(). */
  bandHtml?: string;
}): string {
  const b = brand(city);
  const socials = SOCIALS.map(
    (s) => `<a href="${s.href}" style="color:${MUTED};text-decoration:underline;font-family:${SANS};font-size:13px;">${s.label}</a>`,
  ).join(`<span style="color:${LINE};">&nbsp;&nbsp;|&nbsp;&nbsp;</span>`);

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="x-apple-disable-message-reformatting">
<meta name="color-scheme" content="light only">
<title>${escapeHtml(title)}</title>
<style>
  @media (max-width: 620px) {
    .px { padding-left: 24px !important; padding-right: 24px !important; }
    .wrap { width: 100% !important; }
  }
</style>
</head>
<body style="margin:0;padding:0;background:#F4F1F0;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">${escapeHtml(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F4F1F0;">
<tr><td align="center" style="padding:32px 12px;">
<table role="presentation" class="wrap" width="600" cellpadding="0" cellspacing="0" border="0" style="width:600px;max-width:600px;background:#FFFFFF;border:1px solid ${LINE};">
  <tr><td style="height:6px;background:${b.acc};font-size:0;line-height:0;">&nbsp;</td></tr>
  <tr><td class="px" style="padding:32px 40px 24px;border-bottom:1px solid ${LINE};">
    <a href="${b.homeUrl}"><img src="${b.logoUrl}" width="160" height="${b.logoH}" alt="Aké Arts &amp; Book Festival" style="display:block;border:0;width:160px;height:auto;"></a>
  </td></tr>
  <tr><td class="px" style="padding:36px 40px 16px;">${bodyHtml}</td></tr>
  ${bandHtml}
  <tr><td class="px" style="padding:28px 40px 32px;border-top:1px solid ${LINE};">
    <p style="margin:0 0 8px;font-family:${SERIF};font-size:16px;color:${INK};">Aké Arts &amp; Book Festival</p>
    <p style="margin:0 0 14px;font-family:${SANS};font-size:13px;line-height:1.6;color:${MUTED};">Book Buzz Foundation, 34 Ajanaku Street, Off Salvation Road, Awuse Estate, Opebi, Ikeja, Lagos.<br>
    <a href="mailto:office@akefestival.org" style="color:${MUTED};">office@akefestival.org</a> &nbsp;&middot;&nbsp; <a href="${b.base}" style="color:${MUTED};">akefestival.org</a></p>
    <p style="margin:0;">${socials}</p>
  </td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;
}
