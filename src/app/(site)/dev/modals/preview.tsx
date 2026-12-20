"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { FormSentModal, type Sent, type SentVariant } from "@/components/ui/form-sent-modal";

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

function Inner() {
  const params = useSearchParams();
  const v = (params.get("v") as SentVariant) || "contact";
  const variant: SentVariant = v in SAMPLES ? v : "contact";
  const london = params.get("city") === "london" || variant !== "contact";
  const [open, setOpen] = useState(true);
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
