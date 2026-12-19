"use server";
/*
  Server Actions for the site's forms. Each one hands its form to runForm()
  (src/server/forms/pipeline.ts): bot check, honeypot, validation, rate
  limit, save to Firestore `submissions`, then the office alert and the
  visitor's confirmation through Brevo.
*/
import "server-only";
import { runForm } from "../forms/pipeline";
import { addContactToLists } from "../brevo";
import { brevoWaitlistList } from "../env";
import { contactSchema, standSchema, waitlistSchema } from "../forms/schemas";
import { contactReply, contactStaffAlert, standReply, standStaffAlert, waitlistReply } from "../email/templates";
import type { FormState } from "./form-state";

const first = (name: string) => name.split(/\s+/)[0];

/** About › Contact us */
export async function sendContact(_prev: FormState, formData: FormData): Promise<FormState> {
  return runForm(
    {
      form: "contact",
      schema: contactSchema,
      keys: ["c-name", "c-email", "c-topic", "c-msg"],
      emailKey: "c-email",
      emails: ({ fields: f, submissionId, receivedAt }) => {
        const d = { name: f["c-name"], email: f["c-email"], topic: f["c-topic"], message: f["c-msg"], submissionId, receivedAt };
        return { visitorName: d.name, staff: contactStaffAlert(d), reply: contactReply(d), templates: { staff: "CONTACT_STAFF", reply: "CONTACT_REPLY" } };
      },
      success: (f) => ({
        message: `Thanks, ${first(f["c-name"])}. We've got your message and sent a copy to ${f["c-email"]}.`, first: first(f["c-name"]),
        details: [
          { label: "About", value: f["c-topic"] },
          { label: "Message", value: f["c-msg"].length > 140 ? `${f["c-msg"].slice(0, 140).trimEnd()}…` : f["c-msg"] },
        ],
      }),
      failure: "your message wasn't sent",
    },
    formData,
  );
}

/** Aké London › Partners › Apply for a stand */
export async function sendStand(_prev: FormState, formData: FormData): Promise<FormState> {
  return runForm(
    {
      form: "vendors",
      schema: standSchema,
      keys: ["s-biz", "s-email", "s-type"],
      emailKey: "s-email",
      emails: ({ fields: f, submissionId, receivedAt }) => {
        const d = { business: f["s-biz"], email: f["s-email"], category: f["s-type"], submissionId, receivedAt };
        return { visitorName: d.business, staff: standStaffAlert(d), reply: standReply(d), templates: { staff: "STAND_STAFF", reply: "STAND_REPLY" } };
      },
      success: (f) => ({
        message: `Thank you, ${f["s-biz"]}. Your stand application is in, and we've emailed ${f["s-email"]}.`, first: f["s-biz"],
        details: [
          { label: "Business", value: f["s-biz"] },
          { label: "Selling", value: f["s-type"] },
        ],
      }),
      failure: "your application wasn't sent",
    },
    formData,
  );
}

/** Aké London › The waitlist: saved, confirmed to the person, added to the Brevo waitlist list */
export async function sendWaitlist(_prev: FormState, formData: FormData): Promise<FormState> {
  return runForm(
    {
      form: "waitlist",
      schema: waitlistSchema,
      keys: ["l-first", "l-email", "l-city"],
      emailKey: "l-email",
      emails: ({ fields: f, submissionId, receivedAt }) => {
        const d = { first: f["l-first"], email: f["l-email"], interest: f["l-city"], submissionId, receivedAt };
        // no office alert: nobody needs to answer a sign-up; the team sees the list in Brevo
        return { visitorName: d.first, reply: waitlistReply(d), templates: { reply: "WAITLIST_REPLY" } };
      },
      // into Brevo's "Aké London Waitlist" list, so the team can email everyone when the line-up is out
      afterSave: ({ fields: f }) =>
        addContactToLists({
          email: f["l-email"],
          attributes: { FIRSTNAME: f["l-first"], WAITLIST_INTEREST: f["l-city"] },
          listIds: [brevoWaitlistList()],
        }),
      success: (f) => ({
        message: `Thanks, ${first(f["l-first"])}. You're on the list, and we've emailed ${f["l-email"]}.`, first: first(f["l-first"]),
        details: [
          { label: "Name", value: f["l-first"] },
          { label: "Interested in", value: f["l-city"] },
        ],
      }),
      failure: "you weren't signed up",
    },
    formData,
  );
}
