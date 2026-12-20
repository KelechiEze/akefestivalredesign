"use client";

/*
  Admin sign-in: email first, then the 6-digit code in six boxes.
  The boxes move on as you type, accept a pasted code (or the phone's
  one-time-code suggestion), go back on Backspace and send themselves when
  full. A wrong code shakes the boxes and clears them. An email that isn't
  an admin's is refused ("Wrong email").
  The bot check (Turnstile) works in the background and needs a moment;
  pressing the button before it's ready waits for it instead of failing.
*/
import { useActionState, useRef, useState } from "react";
import { adminSignIn } from "@/server/actions/admin-auth";
import { initialSignInState } from "@/server/actions/admin-state";
import { Turnstile } from "@/components/ui/turnstile";

const LEN = 6;

function OtpBoxes({ onFull }: { onFull: () => void }) {
  const [digits, setDigits] = useState<string[]>(Array(LEN).fill(""));
  const refs = useRef<(HTMLInputElement | null)[]>([]);

  const fill = (from: number, text: string) => {
    const clean = text.replace(/\D/g, "").slice(0, LEN - from);
    if (!clean) return;
    const next = [...digits];
    clean.split("").forEach((d, k) => (next[from + k] = d));
    setDigits(next);
    const focus = Math.min(LEN - 1, from + clean.length);
    refs.current[focus]?.focus();
    if (next.every(Boolean)) window.setTimeout(onFull, 60);
  };

  return (
    <>
      <input type="hidden" name="code" value={digits.join("")} />
      <div className="ad-otp" role="group" aria-label="6-digit code">
        {digits.map((d, i) => (
          <input
            key={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
            className={d ? "full" : ""}
            value={d}
            inputMode="numeric"
            pattern="[0-9]*"
            autoComplete={i === 0 ? "one-time-code" : "off"}
            autoFocus={i === 0}
            maxLength={i === 0 ? LEN : 1}
            aria-label={`Digit ${i + 1}`}
            onChange={(e) => {
              const v = e.target.value;
              if (!v) {
                const next = [...digits];
                next[i] = "";
                setDigits(next);
                return;
              }
              fill(i, v.length > 1 ? v : v.slice(-1));
            }}
            onPaste={(e) => {
              e.preventDefault();
              fill(i, e.clipboardData.getData("text"));
            }}
            onKeyDown={(e) => {
              if (e.key === "Backspace" && !digits[i] && i > 0) {
                const next = [...digits];
                next[i - 1] = "";
                setDigits(next);
                refs.current[i - 1]?.focus();
                e.preventDefault();
              }
              if (e.key === "ArrowLeft" && i > 0) refs.current[i - 1]?.focus();
              if (e.key === "ArrowRight" && i < LEN - 1) refs.current[i + 1]?.focus();
            }}
            onFocus={(e) => e.target.select()}
          />
        ))}
      </div>
    </>
  );
}

export function SignInForm() {
  const [state, run, pending] = useActionState(adminSignIn, initialSignInState);
  const codeForm = useRef<HTMLFormElement>(null);
  const [checking, setChecking] = useState(false);
  const skipWait = useRef(false);

  // hold the first press until Turnstile has put its token in the form (up to 10 s)
  const waitForBotCheck = (e: React.FormEvent<HTMLFormElement>) => {
    if (skipWait.current || !process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY) {
      skipWait.current = false;
      return;
    }
    const form = e.currentTarget;
    const token = () => form.querySelector<HTMLInputElement>('[name="cf-turnstile-response"]')?.value;
    if (token()) return;
    e.preventDefault();
    setChecking(true);
    let tries = 0;
    const timer = window.setInterval(() => {
      if (token() || ++tries > 50) {
        window.clearInterval(timer);
        setChecking(false);
        skipWait.current = true;
        form.requestSubmit();
      }
    }, 200);
  };
  // a wrong code: the boxes shake and start empty (a new key remounts them)
  const shake = state.step === "code" && !!state.message;

  if (state.step === "code") {
    return (
      <>
        <h1>Check your email</h1>
        <p className="lead">We&rsquo;ve sent a 6-digit code to {state.hint}. It runs out in 10 minutes.</p>
        {state.message && <p className="ad-signin-msg" role="alert">{state.message}</p>}
        <form ref={codeForm} action={run}>
          <input type="hidden" name="intent" value="code" />
          <div key={state.at} style={shake ? { animation: "ad-shake 0.42s ease" } : undefined}>
            <OtpBoxes onFull={() => !pending && codeForm.current?.requestSubmit()} />
          </div>
          <button className="ad-btn" type="submit" disabled={pending}>
            {pending ? "Checking…" : "Sign in"}
          </button>
        </form>
        <form action={run} className="ad-signin-foot">
          <input type="hidden" name="intent" value="restart" />
          <button className="ad-linkbtn" type="submit">
            Use a different email or get a new code
          </button>
        </form>
      </>
    );
  }

  return (
    <>
      <h1>Sign in</h1>
      <p className="lead">Enter your admin email. We&rsquo;ll send you a one-time code.</p>
      {state.message && <p className="ad-signin-msg" role="alert">{state.message}</p>}
      <form action={run} onSubmit={waitForBotCheck}>
        <input type="hidden" name="intent" value="email" />
        <label className="ad-field">
          <span>Email</span>
          <input className="ad-input" type="email" name="email" required maxLength={254} autoComplete="username email" autoFocus placeholder="you@example.com" />
        </label>
        <div className="ad-ft">
          <Turnstile resetKey={state.at} />
        </div>
        <button className="ad-btn" type="submit" disabled={pending || checking}>
          {checking ? "Checking you’re human…" : pending ? "Sending…" : "Send me a code"}
        </button>
      </form>
      <p className="ad-signin-foot">A browser you sign in on is remembered for 30 days.</p>
    </>
  );
}
