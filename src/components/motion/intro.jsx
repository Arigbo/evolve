"use client";
// Adapted from SplitText by React Bits (see LICENSE.md in this folder).
import { useRef } from "react";
import { gsap, SplitText, useGSAP, withMotion } from "./gsap";

/** Page opening: the heading rises word by word, then the rest follows. */
export default function Intro({ className = "", children }) {
  const ref = useRef(null);

  useGSAP(() => {
    const el = ref.current;
    el.dataset.ready = ""; // CSS hides the content until this is set
    withMotion(() => {
      const heading = el.querySelector("h1");
      const others = [...el.children].filter((c) => c !== heading);
      const split = SplitText.create(heading, { type: "words", mask: "words", wordsClass: "word" });
      gsap
        .timeline({ defaults: { ease: "power3.out" }, onComplete: () => split.revert() })
        .from(split.words, { yPercent: 115, duration: 0.8, stagger: 0.07 })
        .from(others, { y: 18, opacity: 0, duration: 0.6, stagger: 0.09, clearProps: "all" }, 0.35);
      return () => split.revert();
    });
  }, { scope: ref });

  return (
    <div ref={ref} className={`intro ${className}`}>
      {children}
    </div>
  );
}
