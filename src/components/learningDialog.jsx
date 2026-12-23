"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { resetProgress, useProgress } from "@/lib/progress";
import Dialog from "./dialog";
import Meter from "./meter";

export default function LearningDialog({ open, onClose }) {
  const { done, scores, steps, last } = useProgress();
  const [courses, setCourses] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!open || courses || failed) return;
    fetch("/api/lessons")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(setCourses, () => setFailed(true));
  }, [open, courses, failed]);

  const holdsLast = (c) => c.lessons.some((l) => l.href === last);
  const started = (courses || [])
    .filter((c) => holdsLast(c) || c.lessons.some((l) => done[l.href]))
    .sort((a, b) => holdsLast(b) - holdsLast(a));
  const saved = last || [done, scores, steps].some((g) => Object.keys(g).length);

  return (
    <Dialog open={open} onClose={onClose} title="My learning">
      {failed ? (
        <p>
          Your courses couldn&apos;t be loaded.{" "}
          <button type="button" className="link" onClick={() => setFailed(false)}>
            Try again
          </button>
        </p>
      ) : !courses ? (
        <p role="status">Loading your courses…</p>
      ) : started.length ? (
        started.map((c) => {
          const next =
            c.lessons.find((l) => l.href === last && !done[l.href]) ||
            c.lessons.find((l) => !done[l.href]);
          return (
            <section key={c.href} className="learning-course">
              <h3>{c.title}</h3>
              <Meter value={c.lessons.filter((l) => done[l.href]).length} max={c.lessons.length} />
              {next ? (
                <p>
                  Next: <Link href={next.href} onClick={onClose}>{next.title}</Link>
                </p>
              ) : (
                <p>
                  Every lesson done. <Link href={`${c.href}/practical`} onClick={onClose}>Do the practical</Link>
                </p>
              )}
            </section>
          );
        })
      ) : (
        <>
          <p>You haven&apos;t started a course yet. Every lesson is free to read, and your progress shows up here.</p>
          <Link href="/courses" className="btn" onClick={onClose}>
            Choose a course
          </Link>
        </>
      )}
      <p className="note">
        Progress is saved in this browser only.{" "}
        {saved && (
          <button
            type="button"
            className="link"
            onClick={() =>
              window.confirm("Clear all progress on this device?") && resetProgress()
            }
          >
            Clear progress
          </button>
        )}
      </p>
    </Dialog>
  );
}
