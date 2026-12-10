import type { Metadata } from "next";
import { sec } from "@/lib/site";
import { LagosHero } from "@/components/features/lagos/hero";
import { SectionDock } from "@/components/shared/section-dock";
import {
  GuestsBlock,
  InvolvedBlock,
  PastBlock,
  ProgrammeBlock,
  RegisterBlock,
  ThemeBlock,
  WhatsOnBlock,
} from "@/components/features/lagos/sections";

export const metadata: Metadata = { title: "Aké Lagos" };

const S = sec.lagos;
const DOCK = [
  { id: S.theme, label: "Theme" },
  { id: S.programme, label: "Programme" },
  { id: S.guests, label: "Guests" },
  { id: S.whatsOn, label: "What's On" },
  { id: S.register, label: "Register" },
  { id: S.getInvolved, label: "Get involved" },
  { id: S.past, label: "Past festivals" },
];

/* Aké Lagos — the whole festival on one page; the Festivals menu jumps to its sections. */
export default function LagosPage() {
  return (
    <div className="lg">
      <LagosHero />
      <ThemeBlock />
      <ProgrammeBlock />
      <GuestsBlock />
      <WhatsOnBlock />
      <RegisterBlock />
      <InvolvedBlock />
      <PastBlock />
      <SectionDock items={DOCK} />
    </div>
  );
}
