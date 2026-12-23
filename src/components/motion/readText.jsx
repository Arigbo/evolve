"use client";
// Adapted from ScrollReveal by React Bits (see LICENSE.md in this folder).
import { useRef } from "react";
import { gsap, SplitText, useGSAP, withMotion } from "./gsap";

/** Paragraphs whose words darken as they are scrolled through. */
export default function ReadText({ children }) {
  const ref = useRef(null);

  useGSAP(() => {
    withMotion(() => {
      const splits = gsap.utils.toArray("p", ref.current).map((p) => {
        // Plain spans, with no aria attributes, so the text still reads as a sentence.
        const split = SplitText.create(p, { type: "words", tag: "span", aria: "none" });
        gsap.from(split.words, {
          opacity: 0.25,
          ease: "none",
          stagger: 0.05,
          scrollTrigger: { trigger: p, start: "top 88%", end: "bottom 58%", scrub: 0.4 },
        });
        return split;
      });
      return () => splits.forEach((s) => s.revert());
    });
  }, { scope: ref });

  return <div ref={ref} className="prose">{children}</div>;
}
