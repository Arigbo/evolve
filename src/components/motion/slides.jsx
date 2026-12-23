"use client";
// Timed progress bars after Carousel by React Bits (see LICENSE.md in this folder).
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Pause, Play } from "lucide-react";
import Cloth from "../cloth";
import { gsap, useGSAP, withMotion } from "./gsap";

const SECONDS = 6;

/**
 * Photos that change behind a sweeping strip of course print. They wait while
 * someone is pointing at them, using the controls or has scrolled away, and
 * never move by themselves for visitors who ask for reduced motion.
 */
export default function Slides({ slides, label, className = "", sizes }) {
  const ref = useRef(null);
  const timer = useRef(null);
  const shown = useRef(0);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false); // the first photo has loaded
  const slide = slides[index];
  const step = (by) => setIndex((i) => (i + by + slides.length) % slides.length);

  // The photos drift a little slower than the page.
  useGSAP(() => {
    withMotion(() => {
      gsap.fromTo(".stage", { yPercent: -5 }, {
        yPercent: 5,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true },
      });
    });
  }, { scope: ref });

  // Bring in the chosen photo.
  useGSAP((_, contextSafe) => {
    const before = shown.current;
    if (before === index) return;
    shown.current = index;
    const stage = ref.current.querySelector(".stage");
    const all = [...stage.querySelectorAll(".slide")];
    const next = all[index];
    const image = next.querySelector("img");
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

    const settle = () => {
      all.forEach((el) => el.toggleAttribute("data-on", el === next));
      next.removeAttribute("data-in");
      stage.removeAttribute("data-sweep");
      gsap.set(image, { clearProps: "transform" });
    };
    const bringIn = contextSafe(() => {
      if (shown.current !== index) return; // another photo was chosen meanwhile
      if (calm) return settle();
      all.forEach((el, i) => {
        el.toggleAttribute("data-on", i === before);
        el.toggleAttribute("data-in", i === index);
      });
      stage.dataset.sweep = "";
      gsap.killTweensOf(stage, "--sweep");
      gsap.fromTo(stage, { "--sweep": 1 }, { "--sweep": 0, duration: 1.1, ease: "power3.inOut", onComplete: settle });
      gsap.fromTo(image, { scale: 1.15 }, { scale: 1, duration: 1.5, ease: "power3.out" });
      gsap.from(".slide-title > *", { yPercent: 110, duration: 0.6, ease: "power3.out", stagger: 0.08, delay: 0.25 });
    });
    image.decode().then(bringIn, bringIn);
  }, { scope: ref, dependencies: [index] });

  // Fill the current bar, then move on.
  useGSAP(() => {
    if (!ready) return;
    withMotion(() => {
      const bars = gsap.utils.toArray(".slide-nav i", ref.current);
      gsap.set(bars, { scaleX: (i) => (i < index ? 1 : 0) });
      timer.current = gsap.to(bars[index], { scaleX: 1, duration: SECONDS, ease: "none", paused: true, onComplete: () => step(1) });
      return () => { timer.current = null; };
    });
  }, { scope: ref, dependencies: [index, ready], revertOnUpdate: true });

  useEffect(() => {
    const el = ref.current;
    const hold = { hover: false, away: false };
    const update = () => {
      const focused = el.querySelector(":focus-visible");
      timer.current?.paused(paused || hold.hover || hold.away || Boolean(focused));
    };
    const over = (e) => { if (e.pointerType === "mouse") { hold.hover = e.type === "pointerenter"; update(); } };
    const later = () => setTimeout(update);
    const view = new IntersectionObserver(([entry]) => { hold.away = !entry.isIntersecting; update(); }, { threshold: 0.3 });
    hold.hover = el.matches(":hover") && matchMedia("(hover: hover)").matches;
    view.observe(el);
    el.addEventListener("pointerenter", over);
    el.addEventListener("pointerleave", over);
    el.addEventListener("focusin", later);
    el.addEventListener("focusout", later);
    update();
    return () => {
      view.disconnect();
      el.removeEventListener("pointerenter", over);
      el.removeEventListener("pointerleave", over);
      el.removeEventListener("focusin", later);
      el.removeEventListener("focusout", later);
    };
  }, [paused, index, ready]);

  const start = useRef(null);
  const swipe = (e) => {
    if (start.current === null) return;
    const moved = e.clientX - start.current;
    start.current = null;
    if (Math.abs(moved) > 40) step(moved < 0 ? 1 : -1);
  };

  return (
    <div ref={ref} className={`slides ${className}`} role="group" aria-roledescription="slideshow" aria-label={label}>
      <div
        className="slide-window"
        onPointerDown={(e) => { if (e.pointerType !== "mouse") start.current = e.clientX; }}
        onPointerUp={swipe}
        onPointerCancel={() => { start.current = null; }}
      >
        <div className="stage">
          {slides.map((s, i) => (
            <div key={s.src} className="slide" data-on={i === 0 ? "" : undefined} aria-hidden={i !== index}>
              {(i === 0 || ready) && (
                <Image
                  src={s.src}
                  alt={s.alt}
                  fill
                  priority={i === 0}
                  loading={i === 0 ? undefined : "eager"}
                  sizes={sizes}
                  style={{ objectPosition: s.position }}
                  onLoad={i === 0 ? () => setReady(true) : undefined}
                />
              )}
            </div>
          ))}
          <div className="sweep"><Cloth course={slide.course} id="sweep" /></div>
        </div>
      </div>
      <div className="slide-bar">
        <p className="slide-title" aria-live={paused ? "polite" : "off"}>
          <span>{slide.title}</span>
          {slide.href && <Link href={slide.href}>{slide.link} <ArrowRight aria-hidden="true" /></Link>}
        </p>
        <div className="slide-nav">
          {slides.map((s, i) => (
            <button key={s.src} type="button" aria-label={`Photo ${i + 1}: ${s.title}`} aria-current={i === index} onClick={() => setIndex(i)}>
              <span><i /></span>
            </button>
          ))}
          <button type="button" className="pause" aria-label={paused ? "Play slides" : "Pause slides"} onClick={() => setPaused(!paused)}>
            {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
          </button>
        </div>
      </div>
    </div>
  );
}
