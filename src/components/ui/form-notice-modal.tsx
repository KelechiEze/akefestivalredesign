"use client";

/*
  The modal a form opens when it didn't go through as a whole: the bot check
  failed, it was sent too many times, something broke on the server, or (the
  London shop) payment isn't switched on yet. Mistakes in one field are not
  shown here: they stay red under that field, so the person sees which box
  to fix.

  Same shell as the "check your email" modals (form-sent-modal.tsx): a native
  <dialog>, the page's colour on the stage (red in Lagos, blue in London),
  Esc / backdrop / buttons close it, and focus goes back to the form.

    tone "problem"  a "!" badge: "That didn't go through" + what happened
    tone "info"     an "i" badge: nothing went wrong, but nothing was done

  Styles: src/styles/pages/48-form-modal.css (.fs-notice).
*/
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

export type Notice = { title: string; message: string; tone: "problem" | "info" };

const ease = [0.22, 1, 0.36, 1] as const;
const OFFICE = "office@akefestival.org";

export function FormNoticeModal({ notice, onClose }: { notice: Notice | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const reduce = useReducedMotion() ?? false;

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (notice && !d.open) d.showModal();
    if (!notice && d.open) d.close();
  }, [notice]);

  const close = () => ref.current?.close();
  const rise = (i: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.25 + i * 0.07, duration: 0.5, ease } };

  return (
    <dialog
      ref={ref}
      className={`nl-modal fs-modal fs-notice fs-${notice?.tone ?? "problem"}`}
      aria-labelledby="fn-modal-t"
      aria-describedby="fn-modal-d"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      {notice && (
        <div className="fs-card">
          <div className="fs-stage" aria-hidden="true">
            <span className="fs-ring a" />
            <span className="fs-ring b" />
            <Badge tone={notice.tone} reduce={reduce} />
          </div>
          <button type="button" className="fs-x" onClick={close} aria-label="Close">
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
              <path d="M2 2l10 10M12 2L2 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>

          <div className="fs-body">
            <motion.h2 id="fn-modal-t" {...rise(0)}>
              {notice.title}
            </motion.h2>
            <motion.p id="fn-modal-d" className="fs-lede" {...rise(1)}>
              {notice.message}
            </motion.p>
            <motion.div className="nl-btns" {...rise(2)}>
              <button type="button" className="nl-btn" onClick={close} autoFocus>
                {notice.tone === "problem" ? "Try again" : "OK"}
              </button>
              <a className="nl-btn ghost" href={`mailto:${OFFICE}`} onClick={close}>
                Email {OFFICE}
              </a>
            </motion.div>
          </div>
        </div>
      )}
    </dialog>
  );
}

/** a white disc that pops in, with a "!" or an "i" drawn on it */
function Badge({ tone, reduce }: { tone: Notice["tone"]; reduce: boolean }) {
  const line = (delay: number) =>
    reduce ? {} : { initial: { pathLength: 0 }, animate: { pathLength: 1 }, transition: { delay, duration: 0.35, ease } };
  const dot = (delay: number) =>
    reduce ? {} : { initial: { scale: 0 }, animate: { scale: 1 }, transition: { type: "spring" as const, stiffness: 420, damping: 14, delay } };
  return (
    <motion.span
      className="fs-badge"
      {...(reduce ? {} : { initial: { scale: 0.4, opacity: 0, rotate: -20 }, animate: { scale: 1, opacity: 1, rotate: 0 }, transition: { type: "spring", stiffness: 300, damping: 16 } })}
    >
      <svg viewBox="0 0 40 40" width="44" height="44">
        {tone === "problem" ? (
          <>
            <motion.path d="M20 9v14" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" {...line(0.3)} />
            <motion.circle cx="20" cy="30.5" r="2.8" fill="currentColor" style={{ transformBox: "fill-box", transformOrigin: "50% 50%" }} {...dot(0.6)} />
          </>
        ) : (
          <>
            <motion.circle cx="20" cy="10" r="2.8" fill="currentColor" style={{ transformBox: "fill-box", transformOrigin: "50% 50%" }} {...dot(0.3)} />
            <motion.path d="M20 17v14" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" {...line(0.45)} />
          </>
        )}
      </svg>
    </motion.span>
  );
}
