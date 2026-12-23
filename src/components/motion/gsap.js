// One place to register GSAP plugins, so every component shares the same setup.
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

/** Runs `setup` only for visitors who haven't asked for reduced motion. */
export const withMotion = (setup) =>
  gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", setup);

export { gsap, ScrollTrigger, SplitText, useGSAP };
