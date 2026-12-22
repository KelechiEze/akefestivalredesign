/*
  Development only: opens each "check your email" modal with sample details.
    /dev/modals?v=contact | stand | waitlist   (&city=london for blue)
    /dev/modals?v=problem | info               the "didn't go through" notices
  "Not found" on any production build.
*/
import { notFound } from "next/navigation";
import { ModalPreview } from "./preview";

export default function Page() {
  if (process.env.NODE_ENV === "production") notFound();
  return <ModalPreview />;
}
