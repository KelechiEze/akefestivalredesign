/*
  Emails for the admin dashboard's sign-in:
    adminCodeEmail     the 6-digit code (to the admin signing in)
    adminSignInAlert   "new sign-in from a new device" (to every admin)
    adminLockAlert     "5 wrong codes: sign-in locked for 30 minutes" (to every admin)
  None of them contains the admin's address (ADMIN_PATH): a forwarded or
  leaked email must not reveal where the admin lives.
*/
import "server-only";
import { detailRows, emailShell, escapeHtml, eyebrow, heading, paragraph } from "./layout";
import type { BuiltEmail } from "./templates";

export type SignInContext = { email: string; place: string; browser: string; at: Date };

function when(d: Date): string {
  return new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "Africa/Lagos" }).format(d) + " (Lagos time)";
}

function contextRows(c: SignInContext) {
  return detailRows([
    { label: "Account", valueHtml: escapeHtml(c.email) },
    { label: "When", valueHtml: escapeHtml(when(c.at)) },
    { label: "Where", valueHtml: escapeHtml(c.place) },
    { label: "Browser", valueHtml: escapeHtml(c.browser) },
  ]);
}

export function adminCodeEmail(code: string, minutes: number, c: SignInContext): BuiltEmail {
  const digits = code
    .split("")
    .map(
      (d) =>
        `<td style="width:44px;height:56px;border:1px solid #E7E1DF;border-radius:10px;text-align:center;font-family:Arial,Helvetica,sans-serif;font-size:28px;font-weight:bold;color:#1D1515;">${d}</td><td style="width:8px;"></td>`,
    )
    .join("");
  const body = [
    eyebrow("Admin sign-in", "#AD1F1F"),
    heading("Your sign-in code"),
    paragraph(`Type this code on the sign-in page. It works once, only in the browser that asked for it, and runs out in ${minutes} minutes.`),
    `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:8px 0 28px;"><tr>${digits}</tr></table>`,
    contextRows(c),
    paragraph("<strong>If this wasn't you</strong>, don't share the code with anyone and tell Kelechi straight away. Nobody from Aké will ever ask you for it."),
  ].join("");
  return {
    subject: "Your Aké sign-in code",
    html: emailShell({ city: "lagos", title: "Your Aké sign-in code", preheader: `Your code runs out in ${minutes} minutes.`, bodyHtml: body }),
    text: `Your Aké admin sign-in code: ${code}\n\nIt works once, only in the browser that asked for it, and runs out in ${minutes} minutes.\n\nAccount: ${c.email}\nWhen: ${when(c.at)}\nWhere: ${c.place}\nBrowser: ${c.browser}\n\nIf this wasn't you, don't share the code and tell Kelechi straight away.`,
    params: { code, minutes: String(minutes) },
  };
}

export function adminSignInAlert(c: SignInContext): BuiltEmail {
  const body = [
    eyebrow("Security alert", "#AD1F1F"),
    heading("New sign-in to the Aké admin"),
    paragraph(`${escapeHtml(c.email)} signed in from a browser the admin hadn't seen before. It will be trusted for 30 days.`),
    contextRows(c),
    paragraph("<strong>If this wasn't one of you</strong>, open the admin, go to <strong>Security</strong> and press <strong>Sign out everywhere</strong>, then tell Kelechi."),
  ].join("");
  return {
    subject: "New sign-in to the Aké admin",
    html: emailShell({ city: "lagos", title: "New sign-in to the Aké admin", preheader: `${c.email} signed in from a new browser.`, bodyHtml: body }),
    text: `New sign-in to the Aké admin\n\n${c.email} signed in from a new browser (trusted for 30 days).\nWhen: ${when(c.at)}\nWhere: ${c.place}\nBrowser: ${c.browser}\n\nIf this wasn't one of you: Admin > Security > Sign out everywhere, then tell Kelechi.`,
    params: { email: c.email },
  };
}

export function adminLockAlert(c: SignInContext): BuiltEmail {
  const body = [
    eyebrow("Security alert", "#AD1F1F"),
    heading("Admin sign-in locked"),
    paragraph(`Someone typed a wrong code five times while signing in as ${escapeHtml(c.email)}. Sign-in for this address is locked for 30 minutes.`),
    contextRows(c),
    paragraph("If it was you, wait 30 minutes and ask for a new code. If it wasn't, tell Kelechi: someone may be trying to get in."),
  ].join("");
  return {
    subject: "Aké admin: sign-in locked after 5 wrong codes",
    html: emailShell({ city: "lagos", title: "Admin sign-in locked", preheader: "Five wrong codes: locked for 30 minutes.", bodyHtml: body }),
    text: `Admin sign-in locked\n\nFive wrong codes were typed for ${c.email}. Sign-in for this address is locked for 30 minutes.\nWhen: ${when(c.at)}\nWhere: ${c.place}\nBrowser: ${c.browser}\n\nIf it wasn't you, tell Kelechi.`,
    params: { email: c.email },
  };
}
