"use client";
import { useRef } from "react";
import { gsap, useGSAP, withMotion } from "./gsap";

/** The photo inside drifts a little slower than the page. */
export default function Parallax({ className, children }) {
  const ref = useRef(null);

  useGSAP(() => {
    withMotion(() => {
      gsap.fromTo(
        ref.current.querySelector("img"),
        { scale: 1.16, yPercent: -7 },
        {
          yPercent: 7,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true },
        }
      );
    });
  }, { scope: ref });

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
