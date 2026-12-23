"use client";
import Link from "next/link";
import { useProgress } from "@/lib/progress";
import Meter from "./meter";

export default function CourseProgress({ lessons }) {
  const { done } = useProgress();
  const count = lessons.filter((l) => done[l.href]).length;
  const next = lessons.find((l) => !done[l.href]) || lessons[0];
  return (
    <>
      <Meter value={count} max={lessons.length} />
      <Link href={next.href} className="btn">
        {count === 0 ? "Start learning" : count === lessons.length ? "Read again" : "Continue learning"}
      </Link>
    </>
  );
}
