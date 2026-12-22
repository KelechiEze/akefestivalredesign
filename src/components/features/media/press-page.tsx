"use client";

/*
  Media › Press (no hero): only the press release, the press pass and the
  press FAQs.

  Press        the press release and press pass buttons, and a press photo
               that leans to the pointer.
  FAQ          frequently asked questions for the press.
*/
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { isLondon, londonPhotos, photos, sec } from "@/lib/site";
import { Marquee, PillBtn, Reveal, SectionHead, Shutter, TiltCard, ease } from "@/components/shared/page-kit";

const S = sec.media;
const FAQ_ID = "press-faq";
export const PRESS_EMAIL = "office@akefestival.org";
const PRESS_RELEASE = "https://docs.google.com/document/d/1c-K2BYUYMUL_U6oZmu0CPFdKUut9PSHZzV-zFePv_AA/edit?usp=sharing";

export function PressPage() {
  return (
    <div className="lg pg">
      <Press />
      <Faq />
    </div>
  );
}

/* ---------- press ---------- */
function Press() {
  const ldn = isLondon(usePathname());
  const ref = useRef<HTMLElement>(null);
  return (
    <section ref={ref} className="lg-sec pg-light has-marquee md-press" id={S.press} aria-labelledby="md-press-t">
      <Shutter target={ref} dir="h" />
      <div className="lg-wrap md-press-grid">
        <div>
          <SectionHead id="md-press-t" eyebrow="For journalists" title="Press" size="lg" />
          <Reveal delay={0.1}>
            <div className="lg-hero-btns">
              <PillBtn c={ldn ? { label: "Press release", soon: true } : { label: "Press release", href: PRESS_RELEASE }} />
              <PillBtn c={{ label: "Press pass", href: `mailto:${PRESS_EMAIL}?subject=Press%20pass%20application`, kind: "dark" }} />
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.15}>
          <TiltCard className="md-pressphoto" max={8}>
            {ldn ? (
              <>
                <Image src={londonPhotos.gateway.src} alt={londonPhotos.gateway.alt} fill sizes="(max-width: 900px) 90vw, 40vw" />
                <span className="lg-art-tag md-presstag">Gateway House · Aké London 2027</span>
                <a className="pg-credit" href={londonPhotos.gateway.href} target="_blank" rel="noopener noreferrer">
                  Photo: {londonPhotos.gateway.credit}
                </a>
              </>
            ) : (
              <>
                <Image src={photos.press} alt="A reading at Palm Wine and Poetry, Aké 2026" fill sizes="(max-width: 900px) 90vw, 40vw" />
                <span className="lg-art-tag md-presstag">Press photo · Aké 2026</span>
              </>
            )}
          </TiltCard>
        </Reveal>
      </div>
      <Marquee words={["Press release", "Press pass", "Press FAQs"]} />
    </section>
  );
}

/* ---------- frequently asked questions (akefestival.org/press) ---------- */
/** the press FAQs; on Aké London pages the festival-specific answers are London's */
const faqFor = (ldn: boolean): { q: string; a: React.ReactNode }[] => [
  ...(ldn
    ? [
        {
          q: "Is there a press release that I can download?",
          a: <>The Aké London 2027 press release will be published here. Until then, write to <a href={`mailto:${PRESS_EMAIL}`}>{PRESS_EMAIL}</a>.</>,
        },
      ]
    : [
        {
          q: "Is there a press release that I can download?",
          a: (
            <>
              The Ake Arts &amp; Book Festival 2026 press release is available for download{" "}
              <a href={PRESS_RELEASE} target="_blank" rel="noopener noreferrer">
                here
              </a>
              .
            </>
          ),
        },
      ]),
  {
    q: "I am journalist and I would like a Press Pass?",
    a: (
      <>
        If you require a press pass, please apply <a href={`mailto:${PRESS_EMAIL}?subject=Press%20pass%20application`}>here</a>. Attendance is free for press.
      </>
    ),
  },
  {
    q: "Can I schedule an interview with the organisers?",
    a: (
      <>
        Please send an email to <a href={`mailto:${PRESS_EMAIL}`}>{PRESS_EMAIL}</a> if you are interested in scheduling an interview with the organisers of Ake Arts
        &amp; Book Festival.
      </>
    ),
  },
  {
    q: `How can I interview the ${ldn ? "Aké London 2027" : "Ake Festival 2026"} guests before or during the festival?`,
    a: (
      <>
        Contact <a href={`mailto:${PRESS_EMAIL}`}>{PRESS_EMAIL}</a> if you would like to speak to specific {ldn ? "Aké London 2027" : "Ake Arts & Book Festival 2026"} guests.
        We will do our best to schedule an appointment for you.
      </>
    ),
  },
  {
    q: "How do I get photographs of Ake Arts & Book Festival events?",
    a: (
      <>
        Any requests for high-resolution photographs taken during the festival should be made to <a href={`mailto:${PRESS_EMAIL}`}>{PRESS_EMAIL}</a>.
      </>
    ),
  },
];
function Faq() {
  const ldn = isLondon(usePathname());
  const FAQ = faqFor(ldn);
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="lg-sec md-faq" id={FAQ_ID} aria-labelledby="md-faq-t">
      <div className="lg-wrap md-faq-grid">
        <SectionHead id="md-faq-t" eyebrow="Press" title="Frequently asked questions" />
        <ul className="md-faq-list">
          {FAQ.map((f, i) => {
            const on = open === i;
            return (
              <Reveal as="li" key={f.q} delay={i * 0.05} className={on ? "on" : undefined}>
                <button type="button" aria-expanded={on} onClick={() => setOpen(on ? null : i)}>
                  <span className="md-faq-n">{String(i + 1).padStart(2, "0")}</span>
                  <span className="md-faq-q">{f.q}</span>
                  <span className="md-faq-x" aria-hidden="true" />
                </button>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div
                      className="md-faq-a"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease }}
                    >
                      <p>{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
