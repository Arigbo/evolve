"use client";
// After BounceCards by React Bits (see LICENSE.md in this folder).
import { useRef } from "react";
import Cloth from "../cloth";
import { gsap, useGSAP } from "./gsap";

/** Three cards that start as a pile and spread into place as you scroll. */
export default function FanCards({ items }) {
  const ref = useRef(null);

  useGSAP(() => {
    const cards = [...ref.current.children];
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference) and (min-width: 861px)", () => {
      const middle = cards[1];
      cards.forEach((card, i) => {
        gsap.from(card, {
          x: () => middle.offsetLeft - card.offsetLeft,
          y: 90,
          rotation: (i - 1) * 7 - 2,
          zIndex: 3 - i,
          ease: "power1.inOut",
          scrollTrigger: { trigger: ref.current, start: "top bottom", end: "top 42%", scrub: 0.5, invalidateOnRefresh: true },
        });
      });
    });
    media.add("(prefers-reduced-motion: no-preference) and (max-width: 860px)", () => {
      cards.forEach((card, i) => {
        gsap.from(card, {
          rotation: i % 2 ? 5 : -5,
          y: 60,
          ease: "none",
          scrollTrigger: { trigger: card, start: "top bottom", end: "top 65%", scrub: 0.5 },
        });
      });
    });
  }, { scope: ref });

  return (
    <dl ref={ref} className="fan">
      {items.map(({ title, text, course }) => (
        <div key={title}>
          <Cloth course={course} id={`fan-${course}`} />
          <dt>{title}</dt>
          <dd>{text}</dd>
        </div>
      ))}
    </dl>
  );
}
