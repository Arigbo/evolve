"use client";
// After ScrollVelocity by React Bits (see LICENSE.md in this folder).
import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, withMotion } from "./gsap";

/** A strip of course prints that slides with the page and leans when you scroll fast. */
export default function ClothRibbon({ children }) {
  const ref = useRef(null);

  useGSAP(() => {
    withMotion(() => {
      const strip = ref.current.firstElementChild;
      const lean = gsap.quickTo(strip, "skewX", { duration: 0.5, ease: "power2.out" });
      const settle = gsap.delayedCall(0.12, () => lean(0)).pause();
      gsap.from(strip.children, { yPercent: 105, duration: 0.7, ease: "power3.out", stagger: 0.05, delay: 0.3 });
      gsap.to(strip, {
        x: () => -(strip.scrollWidth - ref.current.offsetWidth),
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "clamp(top bottom)",
          end: "clamp(bottom top)",
          scrub: 0.4,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            lean(gsap.utils.clamp(-14, 14, self.getVelocity() / -160));
            settle.restart(true);
          },
        },
      });
      return () => ScrollTrigger.refresh();
    });
  }, { scope: ref });

  return (
    <div ref={ref} className="ribbon" aria-hidden="true">
      <div>{children}</div>
    </div>
  );
}
