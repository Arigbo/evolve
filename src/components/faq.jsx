"use client";
import { useRef } from "react";
import { Plus } from "lucide-react";
import Cloth from "./cloth";
import { gsap, SplitText, useGSAP, withMotion } from "./motion/gsap";
import RiseHeading from "./motion/riseHeading";
import OpenButton from "./openButton";

/** Questions with native disclosure; opening one lifts its answer in line by line. */
export default function Faq({ title, items }) {
  const ref = useRef(null);

  useGSAP((_, contextSafe) => {
    withMotion(() => {
      const rows = gsap.utils.toArray("details", ref.current);
      const undo = new Map();
      const toggled = contextSafe(({ currentTarget: row }) => {
        undo.get(row)?.();
        undo.delete(row);
        if (!row.open) return;
        const split = SplitText.create(row.querySelector("p"), { type: "lines", mask: "lines", tag: "span", aria: "none" });
        const lift = gsap.from(split.lines, { yPercent: 110, duration: 0.6, ease: "power3.out", stagger: 0.07, delay: 0.08, onComplete: () => split.revert() });
        const grow = gsap.from(row.querySelector(".cloth"), { scaleY: 0, transformOrigin: "0 0", duration: 0.6, ease: "power3.out", clearProps: "transform" });
        undo.set(row, () => { lift.kill(); grow.progress(1); split.revert(); });
      });
      rows.forEach((row) => row.addEventListener("toggle", toggled));

      // Each rule draws itself, and the question follows it in.
      rows.forEach((row) => {
        if (row.getBoundingClientRect().top <= innerHeight) return;
        gsap.timeline({ scrollTrigger: { trigger: row, start: "top 94%" }, defaults: { ease: "power3.out" } })
          .fromTo(row, { "--rule": 0 }, { "--rule": 1, duration: 0.9 })
          .from(row.querySelector("summary"), { y: 26, opacity: 0, duration: 0.6, clearProps: "transform,opacity" }, 0.12);
      });
      return () => {
        rows.forEach((row) => row.removeEventListener("toggle", toggled));
        undo.forEach((fn) => fn());
      };
    });
  }, { scope: ref });

  return (
    <section ref={ref} className="wrap section faq">
      <div className="faq-side">
        <RiseHeading>{title}</RiseHeading>
        <p>Can&apos;t find yours? Send it to us.</p>
        <OpenButton type="contact" className="btn">Ask a question</OpenButton>
      </div>
      <div>
        {items.map(([q, a, course]) => (
          <details key={q} name="faq">
            <summary>
              <h3>{q}</h3>
              <Plus aria-hidden="true" />
            </summary>
            <div className="answer">
              <Cloth course={course} id={`faq-${course}`} scale={0.6} />
              <p>{a}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
