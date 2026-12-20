import type { Metadata } from "next";
import { sec } from "@/lib/site";
import { LagosHero } from "@/components/features/lagos/hero";
import { SectionDock } from "@/components/shared/section-dock";
import {
  GuestsBlock,
  InvolvedBlock,
  PastBlock,
  // ProgrammeBlock, // switched off for now (see below)
  RegisterBlock,
  WhatsOnBlock,
} from "@/components/features/lagos/sections";

export const metadata: Metadata = { title: "Aké Lagos" };

const S = sec.lagos;
const DOCK = [
  // { id: S.programme, label: "Programme" }, // section switched off for now
  { id: S.guests, label: "Guests" },
  { id: S.whatsOn, label: "What's On" },
  { id: S.register, label: "Register" },
  { id: S.getInvolved, label: "Get involved" },
  { id: S.past, label: "Past festivals" },
];

/* Aké Lagos — the festival overview. The Native Intelligence (theme) section lives only on /lagos/theme. */
export default function LagosPage() {
  return (
    <div className="lg">
      <LagosHero />
      {/* The programme section under the hero is switched off for now; the full programme is on /lagos/programme. */}
      {/* <ProgrammeBlock /> */}
      <GuestsBlock />
      <WhatsOnBlock />
      <RegisterBlock />
      <InvolvedBlock />
      <PastBlock />
      <SectionDock items={DOCK} />
    </div>
  );
}
