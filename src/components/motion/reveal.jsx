"use client";
// Adapted from AnimatedContent by React Bits (see LICENSE.md in this folder).
import { useRef } from "react";
import { gsap, useGSAP, withMotion } from "./gsap";

/**
 * Children rise into place as they are scrolled to. Only content below the first
 * screen is ever hidden, and only by script, so nothing depends on the animation.
 */
export default function Reveal({ as: Tag = "div", className = "", children, ...rest }) {
  const ref = useRef(null);

  useGSAP(() => {
    withMotion(() => {
      const waiting = [...ref.current.children].filter((child) => {
        const { top } = child.getBoundingClientRect();
        return top > innerHeight || (top < 0 && top + scrollY > innerHeight);
      });
      if (!waiting.length) return;
      gsap.set(waiting, { y: 44, opacity: 0 });
      const seen = new IntersectionObserver(
        (entries) => {
          const arrived = entries.filter((e) => e.isIntersecting).map((e) => e.target);
          if (!arrived.length) return;
          arrived.forEach((el) => seen.unobserve(el));
          gsap.to(arrived, { y: 0, opacity: 1, duration: 0.7, ease: "power3.out", stagger: 0.08, clearProps: "transform,opacity" });
        },
        { rootMargin: "0px 0px -8% 0px" }
      );
      waiting.forEach((el) => seen.observe(el));
      return () => seen.disconnect();
    });
  }, { scope: ref });

  return (
    <Tag ref={ref} className={`reveal ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
