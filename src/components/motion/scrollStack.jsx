"use client";
// After ScrollStack by React Bits (see LICENSE.md in this folder).
import { useRef } from "react";
import { gsap, useGSAP } from "./gsap";

/** Cards pin under the header with CSS; each one shrinks back as the next covers it. */
export default function ScrollStack({ children }) {
  const ref = useRef(null);

  useGSAP(() => {
    // Matches the media query that makes the cards sticky.
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference) and (min-height: 640px)", () => {
      const cards = [...ref.current.children];
      cards.slice(0, -1).forEach((card, i) => {
        gsap.to(card.firstElementChild, {
          scale: 0.92 + i * 0.015,
          ease: "none",
          scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top 100px", scrub: true },
        });
      });
    });
  }, { scope: ref });

  return (
    <ol ref={ref} className="stack">
      {children}
    </ol>
  );
}
