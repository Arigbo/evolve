"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap, ScrollTrigger, withMotion } from "./gsap";

// These scroll by themselves, so the wheel must not move the page instead.
const ownScroll = "dialog, .log, #lesson-list";

/** Lenis smooth scrolling, driven by GSAP's clock so scroll effects stay in step. */
export default function SmoothScroll() {
  useEffect(() => {
    // Opening a module or checking a test changes the page height.
    let timer;
    const resize = new ResizeObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(() => ScrollTrigger.refresh(), 200);
    });
    resize.observe(document.body);

    const media = withMotion(() => {
      const lenis = new Lenis({
        anchors: true,
        autoToggle: true, // pauses while a dialog locks the page
        stopInertiaOnNavigate: true,
        // A list short enough to fit has nothing to scroll, so the page takes the wheel.
        prevent: (node) =>
          node.matches?.(ownScroll) && (node.localName === "dialog" || node.scrollHeight > node.clientHeight),
      });
      const tick = (time) => lenis.raf(time * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      return () => {
        gsap.ticker.remove(tick);
        gsap.ticker.lagSmoothing(500, 33);
        lenis.destroy();
      };
    });

    return () => {
      clearTimeout(timer);
      resize.disconnect();
      media.revert();
    };
  }, []);

  return null;
}
