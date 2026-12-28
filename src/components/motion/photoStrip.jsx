"use client";
import Image from "next/image";
import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { gallery } from "@/data/people";
import { gsap, useGSAP, withMotion } from "./gsap";
import RiseHeading from "./riseHeading";

/**
 * A strip of photos to swipe, drag or step through. It scrolls natively, so touch,
 * trackpad and keyboard work as usual; script adds mouse dragging and depth.
 */
export default function PhotoStrip({ title }) {
  const ref = useRef(null);
  const strip = useRef(null);

  const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const glide = (left) => {
    const el = strip.current;
    gsap.killTweensOf(el);
    el.dataset.gliding = ""; // snapping would fight the tween
    gsap.to(el, {
      scrollLeft: gsap.utils.clamp(0, el.scrollWidth - el.clientWidth, left),
      duration: calm() ? 0 : 0.7,
      ease: "power3.out",
      onComplete: () => { delete el.dataset.gliding; },
    });
  };
  const stops = () => {
    const items = [...strip.current.querySelectorAll("li")];
    return items.map((li) => li.offsetLeft - items[0].offsetLeft);
  };
  const step = (by) => {
    const now = strip.current.scrollLeft;
    const next = by > 0 ? stops().find((x) => x > now + 8) : stops().findLast((x) => x < now - 8);
    if (next !== undefined) glide(next);
  };

  useGSAP(() => {
    const el = strip.current;
    const root = ref.current;
    const images = [...el.querySelectorAll("img")];
    const [back, forward] = root.querySelectorAll(".strip-nav button");
    let depth = false;

    const update = () => {
      const max = el.scrollWidth - el.clientWidth;
      root.style.setProperty("--seen", max > 0 ? gsap.utils.clamp(0, 1, el.scrollLeft / max) : 1);
      back.disabled = el.scrollLeft < 4;
      forward.disabled = el.scrollLeft > max - 4;
      if (!depth) return;
      const middle = innerWidth / 2;
      images.forEach((img) => {
        const box = img.parentElement.getBoundingClientRect();
        gsap.set(img, { scale: 1.18, xPercent: gsap.utils.clamp(-8, 8, ((middle - box.left - box.width / 2) / innerWidth) * 9) });
      });
    };
    el.addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);

    // Mouse dragging, with a throw at the end.
    let from = null;
    let speed = 0;
    const down = (e) => {
      if (e.pointerType !== "mouse" || e.button) return;
      gsap.killTweensOf(el);
      from = { x: e.clientX, left: el.scrollLeft, last: e.clientX };
      speed = 0;
    };
    const move = (e) => {
      if (!from) return;
      el.dataset.gliding = "";
      speed = 0.7 * speed + 0.3 * (from.last - e.clientX);
      from.last = e.clientX;
      el.scrollLeft = from.left + from.x - e.clientX;
    };
    const up = () => {
      if (!from) return;
      from = null;
      if (!("gliding" in el.dataset)) return;
      const aim = el.scrollLeft + speed * 14;
      glide(gsap.utils.snap(stops(), aim));
    };
    el.addEventListener("pointerdown", down);
    addEventListener("pointermove", move);
    addEventListener("pointerup", up);
    addEventListener("pointercancel", up);

    withMotion(() => {
      depth = true;
      update();
      gsap.from(el.querySelectorAll("li"), {
        x: 160,
        ease: "none",
        stagger: 0.06,
        scrollTrigger: { trigger: el, start: "top bottom", end: "top 45%", scrub: 0.5 },
      });
      return () => { depth = false; };
    });
    update();
    return () => {
      el.removeEventListener("scroll", update);
      removeEventListener("resize", update);
      el.removeEventListener("pointerdown", down);
      removeEventListener("pointermove", move);
      removeEventListener("pointerup", up);
      removeEventListener("pointercancel", up);
    };
  }, { scope: ref });

  return (
    <section ref={ref} className="strip-section">
      <div className="wrap head">
        <RiseHeading>{title}</RiseHeading>
        <div className="strip-nav">
          <button type="button" className="icon-btn" aria-label="Previous photos" onClick={() => step(-1)}><ArrowLeft aria-hidden="true" /></button>
          <button type="button" className="icon-btn" aria-label="More photos" onClick={() => step(1)}><ArrowRight aria-hidden="true" /></button>
        </div>
      </div>
      <div ref={strip} className="strip" role="region" aria-label={title} tabIndex={0}>
        <ul>
          {gallery.map(({ src, caption }) => (
            <li key={src}>
              <figure>
                <div><Image src={src} alt="" fill draggable={false} sizes="(max-width: 700px) 85vw, (max-width: 1536px) 620px, 860px" /></div>
                <figcaption>{caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
      <div className="wrap" aria-hidden="true"><div className="strip-line" /></div>
    </section>
  );
}
