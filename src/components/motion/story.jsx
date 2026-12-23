"use client";
import Image from "next/image";
import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, withMotion } from "./gsap";

/**
 * A photo that stays in view and changes as each point is reached. CSS wipes the
 * photos; this only marks which point is current and fills the line beside them.
 */
export default function Story({ items, children }) {
  const ref = useRef(null);

  useGSAP(() => {
    const points = gsap.utils.toArray(".points > div", ref.current);
    const photos = gsap.utils.toArray(".frame img", ref.current);
    const show = (n) => {
      points.forEach((el, i) => el.toggleAttribute("data-now", i === n));
      photos.forEach((el, i) => el.toggleAttribute("data-shown", i <= n));
    };
    ref.current.dataset.live = "";
    show(0);
    points.forEach((el, i) => {
      ScrollTrigger.create({
        trigger: el,
        start: "top 62%",
        onEnter: () => show(i),
        onLeaveBack: () => show(Math.max(i - 1, 0)),
      });
    });
    withMotion(() => {
      gsap.fromTo(".points", { "--filled": 0 }, {
        "--filled": 1,
        ease: "none",
        scrollTrigger: { trigger: ".points", start: "top 62%", end: "bottom 62%", scrub: 0.3 },
      });
    });
  }, { scope: ref });

  return (
    <div ref={ref} className="story">
      <div className="story-photo">
        <div className="frame">
          {items.map((item) => (
            <Image key={item.src} src={item.src} alt="" fill sizes="(max-width: 900px) 100vw, 600px" />
          ))}
        </div>
      </div>
      <div className="story-text">
        {children}
        <dl className="points">
          {items.map(({ title, text }) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
