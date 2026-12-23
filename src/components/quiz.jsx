"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowRight, Check, X } from "lucide-react";
import { setScore, useProgress } from "@/lib/progress";
import { Inline } from "./richText";

/** The test at the end of a lesson. Two thirds right passes and completes the lesson. */
export default function Quiz({ lesson, questions, next }) {
  const best = useProgress().scores[lesson];
  const [picked, setPicked] = useState({});
  const [checked, setChecked] = useState(false);
  const [missing, setMissing] = useState(false);
  const form = useRef(null);
  const result = useRef(null);

  const total = questions.length;
  const score = questions.filter((q, i) => picked[i] === q.answer).length;
  const passed = score >= Math.ceil((total * 2) / 3);

  function onSubmit(e) {
    e.preventDefault();
    const gap = questions.findIndex((_, i) => picked[i] === undefined);
    setMissing(gap >= 0);
    if (gap >= 0) return form.current.querySelector(`[name="q${gap}"]`).focus();
    setChecked(true);
    setScore(lesson, score, passed);
    requestAnimationFrame(() => result.current?.focus());
  }

  function retry() {
    setPicked({});
    setChecked(false);
    requestAnimationFrame(() => form.current.querySelector("input").focus());
  }

  return (
    <section className="quiz" aria-labelledby="quiz-title">
      <h2 id="quiz-title">Test yourself</h2>
      <p className="meta">
        {total} questions. Get {Math.ceil((total * 2) / 3)} right to complete the lesson.
        {best !== undefined && ` Your best score is ${best} of ${total}.`}
      </p>
      <form ref={form} onSubmit={onSubmit} noValidate>
        {questions.map((q, i) => {
          const right = picked[i] === q.answer;
          return (
            <fieldset key={q.question} disabled={checked}>
              <legend>{i + 1}. <Inline text={q.question} /></legend>
              {q.options.map((option, j) => {
                const state = !checked ? "" : j === q.answer ? "right" : picked[i] === j ? "wrong" : "";
                return (
                  <label key={option} className={state}>
                    <input
                      type="radio"
                      name={`q${i}`}
                      checked={picked[i] === j}
                      onChange={() => {
                        setPicked({ ...picked, [i]: j });
                        setMissing(false);
                      }}
                    />
                    <span><Inline text={option} /></span>
                    {state === "right" && <Check aria-label="Right answer" />}
                    {state === "wrong" && <X aria-label="Your answer, not right" />}
                  </label>
                );
              })}
              {checked && (
                <p className="why"><strong>{right ? "Right." : "Not quite."}</strong> <Inline text={q.why} /></p>
              )}
            </fieldset>
          );
        })}
        {!checked && (
          <div className="actions">
            <button className="btn">Check answers</button>
            <p className="error" role="alert">{missing && "Answer every question first."}</p>
          </div>
        )}
      </form>
      {checked && (
        <div className="result" ref={result} tabIndex={-1}>
          <h3>{score} of {total} right</h3>
          <p>
            {passed
              ? "You passed, and this lesson is marked as complete."
              : "Read the notes above again, then have another go."}
          </p>
          <div className="actions">
            {passed && (
              <Link href={next.href} className="btn">
                {next.label} <ArrowRight aria-hidden="true" />
              </Link>
            )}
            <button type="button" className={passed ? "btn quiet" : "btn"} onClick={retry}>
              Try again
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
