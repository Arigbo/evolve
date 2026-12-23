"use client";
// Adapted from FlowingMenu by React Bits (see LICENSE.md in this folder).
import Link from "next/link";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { gsap, useGSAP } from "./gsap";

function Item({ href, title, note, band }) {
  const ref = useRef(null);

  useGSAP((_, contextSafe) => {
    const row = ref.current;
    const cover = row.querySelector(".band");
    const inner = cover.firstElementChild;
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    const flow = gsap.to(inner.children, { xPercent: -100, duration: 14, ease: "none", repeat: -1, paused: true });
    gsap.set(cover, { y: 0, yPercent: 101 });

    // The band slides in from whichever edge is nearer, and leaves the same way.
    const move = contextSafe((show, y) => {
      const box = row.getBoundingClientRect();
      const edge = y !== undefined && y < box.top + box.height / 2 ? -101 : 101;
      const slide = { duration: calm.matches ? 0 : 0.5, ease: "expo.out", overwrite: "auto" };
      if (show) {
        if (!calm.matches) flow.play();
        gsap.fromTo(cover, { yPercent: edge }, { yPercent: 0, ...slide });
        gsap.fromTo(inner, { yPercent: -edge }, { yPercent: 0, ...slide });
      } else {
        gsap.to(cover, { yPercent: edge, ...slide, onComplete: () => flow.pause() });
        gsap.to(inner, { yPercent: -edge, ...slide });
      }
    });

    const on = {
      pointerenter: (e) => e.pointerType === "mouse" && move(true, e.clientY),
      pointerleave: (e) => e.pointerType === "mouse" && move(false, e.clientY),
      focusin: (e) => e.target.matches(":focus-visible") && move(true),
      focusout: () => move(false),
    };
    Object.entries(on).forEach(([type, fn]) => row.addEventListener(type, fn));
    return () => Object.entries(on).forEach(([type, fn]) => row.removeEventListener(type, fn));
  }, { scope: ref });

  return (
    <li ref={ref}>
      <Link href={href}>
        <span>
          {title}
          <small>{note}</small>
        </span>
        <ArrowRight aria-hidden="true" />
      </Link>
      <div className="band" aria-hidden="true">
        <div>
          {[0, 1].map((half) => (
            <div key={half}>{band}</div>
          ))}
        </div>
      </div>
    </li>
  );
}

export default function FlowingMenu({ items }) {
  return (
    <ul className="flowing">
      {items.map((item) => (
        <Item key={item.href} {...item} />
      ))}
    </ul>
  );
}
