"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { setDone, setLast, useProgress } from "@/lib/progress";

export default function LessonFooter({ current, course, prev, next }) {
  const router = useRouter();
  const isDone = !!useProgress().done[current];
  useEffect(() => setLast(current), [current]);

  return (
    <footer className="lesson-footer">
      <div className="actions">
        {isDone ? (
          <p className="completed">
            <Check aria-hidden="true" /> Lesson completed{" "}
            <button type="button" className="link" onClick={() => setDone(current, false)}>
              Undo
            </button>
          </p>
        ) : (
          <button
            type="button"
            className="btn"
            onClick={() => {
              setDone(current, true);
              router.push(next ? next.href : course);
            }}
          >
            {next ? "Complete and continue" : "Complete the course"}
          </button>
        )}
      </div>
      <nav aria-label="Previous and next lesson">
        {prev && (
          <Link href={prev.href} rel="prev">
            <span><ArrowLeft aria-hidden="true" /> Previous</span>
            {prev.title}
          </Link>
        )}
        {next && (
          <Link href={next.href} rel="next">
            <span>Next <ArrowRight aria-hidden="true" /></span>
            {next.title}
          </Link>
        )}
      </nav>
    </footer>
  );
}
