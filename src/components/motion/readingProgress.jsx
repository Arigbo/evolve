"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "./gsap";

/** A thin line under the header showing how much of the lesson is left. */
export default function ReadingProgress({ target }) {
  const ref = useRef(null);

  useGSAP(() => {
    gsap.fromTo(
      ref.current,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { trigger: target, start: "clamp(top 100px)", end: "clamp(bottom 75%)", scrub: true },
      }
    );
  }, { dependencies: [target] });

  return <div ref={ref} className="reading" aria-hidden="true" />;
}
