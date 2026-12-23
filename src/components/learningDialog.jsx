"use client";
import Link from "next/link";
import { resetProgress, useProgress } from "@/lib/progress";
import Dialog from "./dialog";
import Meter from "./meter";

export default function LearningDialog({ open, lessons, onClose }) {
  const { done, last } = useProgress();
  const count = lessons.filter((l) => done[l.href]).length;
  const next =
    lessons.find((l) => l.href === last && !done[l.href]) ||
    lessons.find((l) => !done[l.href]);
  const started = count > 0 || last;

  return (
    <Dialog open={open} onClose={onClose} title="My learning">
      <h3>Frontend Web Development</h3>
      <Meter value={count} max={lessons.length} />
      {next ? (
        <>
          <p>
            {started ? "Pick up where you left off:" : "Start with the first lesson:"}{" "}
            <strong>{next.title}</strong>
          </p>
          <Link href={next.href} className="btn" onClick={onClose}>
            {started ? "Continue" : "Start learning"}
          </Link>
        </>
      ) : (
        <p>You&apos;ve completed every lesson that&apos;s online.</p>
      )}
      <p className="note">
        Progress is saved in this browser only.{" "}
        {started && (
          <button
            type="button"
            className="link"
            onClick={() =>
              window.confirm("Clear all lesson progress on this device?") &&
              resetProgress()
            }
          >
            Clear progress
          </button>
        )}
      </p>
    </Dialog>
  );
}
