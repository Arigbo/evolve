"use client";
import { setStep, useProgress } from "@/lib/progress";
import Meter from "./meter";
import { Inline } from "./richText";

/** Numbered steps of a practical, ticked off and remembered in this browser. */
export default function Checklist({ id, steps }) {
  const saved = useProgress().steps;
  const key = (i) => `${id}:${i}`;
  return (
    <>
      <Meter value={steps.filter((_, i) => saved[key(i)]).length} max={steps.length} unit="steps" />
      <ol className="checklist">
        {steps.map(([title, text], i) => (
          <li key={title}>
            <label>
              <input
                type="checkbox"
                checked={!!saved[key(i)]}
                onChange={(e) => setStep(key(i), e.target.checked)}
              />
              <span>
                <strong>{i + 1}. {title}</strong>
                <span><Inline text={text} /></span>
              </span>
            </label>
          </li>
        ))}
      </ol>
    </>
  );
}
