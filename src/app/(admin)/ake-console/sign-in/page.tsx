/* Admin sign-in: email, then the emailed 6-digit code. Already signed in → the dashboard. */
import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { currentAdmin } from "@/server/admin/auth";
import { adminBase } from "@/server/env";
import { SignInForm } from "../_components/sign-in-form";

async function Gate() {
  if (await currentAdmin()) redirect(adminBase());
  return <SignInForm />;
}

export default function SignInPage() {
  return (
    <main className="ad-signin">
      <div className="ad-signin-card">
        <Link href="/" className="ad-logo" title="Back to the website">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/brand/ake-logo.png" alt="Aké Arts & Book Festival" className="ad-logo-img" />
          <small>← Back to the website</small>
        </Link>
        <Suspense fallback={<p className="lead">Loading…</p>}>
          <Gate />
        </Suspense>
      </div>
    </main>
  );
}
