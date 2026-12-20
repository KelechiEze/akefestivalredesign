"use client";

/*
  A form that runs an admin Server Action and shows the result as a toast
  (bottom right, fades after a few seconds). The action itself re-checks
  the admin session; this is only the button and the message.
*/
import { useActionState, useEffect, useState } from "react";
import { useFormStatus } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { initialActionState, type ActionState } from "@/server/actions/admin-state";

type Action = (prev: ActionState, fd: FormData) => Promise<ActionState>;

export function ActionForm({
  action,
  children,
  className,
  confirm,
}: {
  action: Action;
  children: React.ReactNode;
  className?: string;
  /** asks "are you sure?" first */
  confirm?: string;
}) {
  const [state, run] = useActionState(action, initialActionState);
  const [dismissed, setDismissed] = useState<number | undefined>(undefined);
  const shown = state.at && state.message && state.at !== dismissed ? state : null;

  useEffect(() => {
    if (!state.at || !state.message) return;
    const at = state.at;
    const t = window.setTimeout(() => setDismissed(at), 4200);
    return () => window.clearTimeout(t);
  }, [state]);

  return (
    <>
      <form
        action={run}
        className={className}
        onSubmit={(e) => {
          if (confirm && !window.confirm(confirm)) e.preventDefault();
        }}
      >
        {children}
      </form>
      <AnimatePresence>
        {shown && (
          <motion.div
            key={shown.at}
            className={`ad-toast${shown.ok ? "" : " bad"}`}
            role="status"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {shown.message}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/** A submit button that shows its busy label while its form is being sent. */
export function Submit({ children, busy, className = "ad-btn sm", name, value }: { children: React.ReactNode; busy?: string; className?: string; name?: string; value?: string }) {
  const { pending, data } = useFormStatus();
  const mine = pending && (!name || data?.get(name) === value);
  return (
    <button type="submit" className={className} name={name} value={value} disabled={pending}>
      {mine && busy ? busy : children}
    </button>
  );
}
