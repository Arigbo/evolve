"use client";
// Adapted from SplitText by React Bits (see LICENSE.md in this folder).
import { useRef } from "react";
import { gsap, SplitText, useGSAP, withMotion } from "./gsap";

/** A section heading whose words rise the first time it is scrolled to. */
export default function RiseHeading({ children }) {
  const ref = useRef(null);

  useGSAP((_, contextSafe) => {
    withMotion(() => {
      const el = ref.current;
      if (el.getBoundingClientRect().top <= innerHeight) return;
      gsap.set(el, { opacity: 0 });
      const rise = contextSafe(() => {
        const split = SplitText.create(el, { type: "words", mask: "words", wordsClass: "word" });
        gsap.set(el, { clearProps: "opacity" });
        gsap.from(split.words, { yPercent: 115, duration: 0.8, ease: "power3.out", stagger: 0.06, onComplete: () => split.revert() });
      });
      const seen = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        seen.disconnect();
        rise();
      }, { rootMargin: "0px 0px -8% 0px" });
      seen.observe(el);
      return () => seen.disconnect();
    });
  }, { scope: ref });

  return <h2 ref={ref} className="rise">{children}</h2>;
}
