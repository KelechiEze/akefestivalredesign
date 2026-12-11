"use client";

/*
  Back copies, right-hand card: in place of the step-by-step details form
  (kept, commented out, in review-page.tsx) a single button that opens the
  Aké Review issues on Ouida Books' shop, where people pay and arrange
  delivery. The card keeps the order slip's look, and any issues picked on
  the left are listed as a reminder of what to look for there.
*/
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { reviewIssues } from "@/lib/site";
import { Arrow } from "@/components/shared/motion-kit";

/* every Aké Review issue Ouida Books sells, on one page */
export const OUIDA_REVIEW_URL = "https://ouidalagos.com/?s=ake+review&post_type=product";

const spring = { type: "spring", stiffness: 380, damping: 26 } as const;

export function OuidaLink({ qty }: { qty: number[] }) {
  const reduce = useReducedMotion();
  const n = qty.reduce((a, b) => a + b, 0);

  return (
    <div className="rv-slip ft-form rv-go">
      <p className="rv-step">
        <span>2</span> Get your copies
      </p>

      <div className="rv-receipt" aria-live="polite">
        {n ? (
          <>
            <ul>
              <AnimatePresence initial={false}>
                {reviewIssues.map((iss, k) =>
                  qty[k] ? (
                    <motion.li
                      key={iss.name}
                      layout
                      initial={reduce ? { opacity: 0 } : { opacity: 0, x: -14, scale: 0.96 }}
                      animate={{ opacity: 1, x: 0, scale: 1, transition: spring }}
                      exit={{ opacity: 0, x: 14, transition: { duration: 0.2 } }}
                    >
                      <span>{iss.name}</span>
                      <b>× {qty[k]}</b>
                    </motion.li>
                  ) : null,
                )}
              </AnimatePresence>
            </ul>
            <p className="rv-tot">
              <span>
                {n} cop{n > 1 ? "ies" : "y"}
              </span>
              <span>Ouida Books, Lagos</span>
            </p>
          </>
        ) : (
          <p className="rv-fine">Ouida Books in Lagos sells every issue of The Aké Review and handles payment and delivery.</p>
        )}
      </div>

      <motion.a
        className="ft-submit fx rv-pay"
        href={OUIDA_REVIEW_URL}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={reduce ? undefined : { y: -2 }}
        whileTap={reduce ? undefined : { scale: 0.97 }}
        transition={spring}
      >
        Continue to Ouida Books <Arrow out />
        <span className="rv-shine" aria-hidden="true" />
      </motion.a>
      <p className="rv-fine">Price and delivery cost shown on the Ouida Books page.</p>
    </div>
  );
}
