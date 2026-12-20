"use server";
/*
  Server Actions for the admin sign-in page. The work is in
  src/server/admin/auth.ts; these only read the form and move between the
  email step, the code step and the dashboard.
*/
import "server-only";
import { redirect } from "next/navigation";
import { adminBase } from "../env";
import { signOut, startSignIn, verifyCode } from "../admin/auth";
import type { SignInState } from "./admin-state";

const str = (fd: FormData, k: string) => {
  const v = fd.get(k);
  return typeof v === "string" ? v.slice(0, 4096) : null;
};

async function requestAdminCode(_prev: SignInState, formData: FormData): Promise<SignInState> {
  const at = Date.now();
  let result;
  try {
    result = await startSignIn(str(formData, "email"), str(formData, "cf-turnstile-response"));
  } catch (err) {
    console.error("[admin] sign-in step 1 failed", err);
    return { step: "email", at, message: "Something went wrong. Please try again in a moment." };
  }
  if (!result.ok) return { step: "email", at, message: result.message };
  if (result.step === "done") redirect(adminBase());
  return { step: "code", hint: result.hint, at };
}

async function confirmAdminCode(prev: SignInState, formData: FormData): Promise<SignInState> {
  const at = Date.now();
  const hint = prev.step === "code" ? prev.hint : "your email";
  let result;
  try {
    result = await verifyCode(str(formData, "code"));
  } catch (err) {
    console.error("[admin] sign-in step 2 failed", err);
    return { step: "code", hint, at, message: "Something went wrong. Please try again in a moment." };
  }
  if (result.ok) redirect(adminBase());
  if (result.restart) return { step: "email", at, message: result.message };
  return { step: "code", hint, at, message: result.message };
}

/** The sign-in form's one action: "intent" is email, code or restart (use a different email). */
export async function adminSignIn(prev: SignInState, formData: FormData): Promise<SignInState> {
  const intent = str(formData, "intent");
  if (intent === "code") return confirmAdminCode(prev, formData);
  if (intent === "restart") return { step: "email", at: Date.now() };
  return requestAdminCode(prev, formData);
}

export async function adminSignOut(): Promise<void> {
  await signOut();
  redirect(`${adminBase()}/sign-in`);
}
