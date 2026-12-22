"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { FormSentModal, type Sent, type SentVariant } from "@/components/ui/form-sent-modal";
import { FormNoticeModal, type Notice } from "@/components/ui/form-notice-modal";

const SAMPLES: Record<SentVariant, Sent> = {
  contact: {
    first: "Ada",
    email: "ada@example.com",
    details: [
      { label: "About", value: "Partnership" },
      { label: "Message", value: "We'd love to talk about partnering on a reading series at this year's festival…" },
    ],
  },
  stand: {
    first: "Mama Put Kitchen",
    email: "hello@example.com",
    details: [
      { label: "Business", value: "Mama Put Kitchen" },
      { label: "Selling", value: "Food and drink" },
    ],
  },
  waitlist: {
    first: "Ada",
    email: "ada@example.com",
    details: [
      { label: "Name", value: "Ada" },
      { label: "Interested in", value: "Both" },
    ],
  },
};

const NOTICES: Record<"problem" | "info", Notice> = {
  problem: {
    tone: "problem",
    title: "That didn't go through",
    message: "Sorry, something went wrong and your message wasn't sent. Please try again in a moment, or email office@akefestival.org.",
  },
  info: {
    tone: "info",
    title: "Your details are all fine",
    message: "Online payment for Shop Aké London isn't switched on yet, so nothing has been charged. Your cart is saved. For now, write to office@akefestival.org to order.",
  },
};

function Inner() {
  const params = useSearchParams();
  const raw = params.get("v");
  const [open, setOpen] = useState(true);
  if (raw === "problem" || raw === "info") {
    return (
      <div className={params.get("city") === "london" ? "ldn" : undefined} style={{ minHeight: "100vh", padding: 120 }}>
        <button type="button" className="nl-btn" onClick={() => setOpen(true)}>
          Open the {raw} notice
        </button>
        <FormNoticeModal notice={open ? NOTICES[raw] : null} onClose={() => setOpen(false)} />
      </div>
    );
  }
  const v = (raw as SentVariant) || "contact";
  const variant: SentVariant = v in SAMPLES ? v : "contact";
  const london = params.get("city") === "london" || variant !== "contact";
  return (
    <div className={london ? "ldn" : undefined} style={{ minHeight: "100vh", padding: 120 }}>
      <button type="button" className="nl-btn" onClick={() => setOpen(true)}>
        Open the {variant} modal
      </button>
      <FormSentModal sent={open ? SAMPLES[variant] : null} variant={variant} onClose={() => setOpen(false)} />
    </div>
  );
}

export function ModalPreview() {
  return (
    <Suspense>
      <Inner />
    </Suspense>
  );
}
