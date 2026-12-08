"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { CloseIcon } from "@/components/ui/icons";
import { EASE } from "@/components/ui/motion-kit";
import { useApp } from "@/components/layout/providers";

const noop = () => () => {};

/**
 * Full-screen overlay used by the video player and the gallery lightbox.
 * Locks smooth-scroll while open, closes on Esc / backdrop click.
 */
export function Overlay({
  open,
  onClose,
  label,
  children,
  onKey,
}: {
  open: boolean;
  onClose: () => void;
  label: string;
  children: React.ReactNode;
  onKey?: (e: KeyboardEvent) => void;
}) {
  const { lock } = useApp();
  const mounted = useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );

  useEffect(() => {
    if (!open) return;
    lock(true);
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else onKey?.(e);
    };
    window.addEventListener("keydown", k);
    return () => {
      lock(false);
      window.removeEventListener("keydown", k);
    };
  }, [open, onClose, onKey, lock]);

  if (!mounted) return null;
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={label}
          className="fixed inset-0 z-[95] flex items-center justify-center p-4 sm:p-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div
            className="absolute inset-0 bg-[var(--ake-ink-night)]/92"
            onClick={onClose}
            initial={{ clipPath: "circle(0% at 50% 50%)" }}
            animate={{ clipPath: "circle(150% at 50% 50%)" }}
            exit={{ clipPath: "circle(0% at 50% 50%)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          />
          <motion.div
            className="relative w-full max-w-[1100px]"
            initial={{ opacity: 0, transform: "translate(0px, 40px) scale(0.96)" }}
            animate={{ opacity: 1, transform: "translate(0px, 0px) scale(1)" }}
            exit={{ opacity: 0, transform: "translate(0px, 20px) scale(0.98)" }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.1 }}
          >
            {children}
          </motion.div>
          <motion.button
            onClick={onClose}
            aria-label="Close"
            className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full bg-white text-[var(--ake-ink-night)] transition-colors hover:bg-[var(--ake-orange)] hover:text-white"
            initial={{ transform: "rotate(-90deg) scale(0)" }}
            animate={{ transform: "rotate(0deg) scale(1)" }}
            exit={{ transform: "rotate(90deg) scale(0)" }}
            transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.25 }}
          >
            <CloseIcon className="h-5 w-5" />
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
