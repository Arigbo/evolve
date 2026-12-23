"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { useProgress } from "@/lib/progress";
import Meter from "./meter";

export default function LessonNav({ course, lessons, current }) {
  const { done } = useProgress();
  const [open, setOpen] = useState(false); // small screens only
  const list = useRef(null);
  const modules = Object.entries(Object.groupBy
    ? Object.groupBy(lessons, (l) => l.module)
    : lessons.reduce((a, l) => ((a[l.module] ??= []).push(l), a), {}));

  // Bring the current lesson into view inside the sidebar, not the page.
  useEffect(() => {
    const el = list.current?.querySelector("[aria-current]");
    if (el) list.current.scrollTop = el.offsetTop - list.current.clientHeight / 2;
  }, [current, open]);

  return (
    <aside className={`lesson-nav${open ? " open" : ""}`}>
      <Link href={course.href} className="course-name">
        {course.title}
      </Link>
      <Meter value={lessons.filter((l) => done[l.href]).length} max={lessons.length} />
      <button
        type="button"
        className="btn quiet"
        aria-expanded={open}
        aria-controls="lesson-list"
        onClick={() => setOpen(!open)}
      >
        All lessons <ChevronDown aria-hidden="true" />
      </button>
      <nav id="lesson-list" ref={list} aria-label="Lessons">
        {modules.map(([title, items]) => (
          <details key={title} open={items.some((l) => l.href === current)}>
            <summary>
              {title}
              <ChevronDown aria-hidden="true" />
            </summary>
            <ul>
              {items.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={l.href === current ? "page" : undefined}
                    className={done[l.href] ? "done" : undefined}
                  >
                    <span className="tick">
                      {done[l.href] && <Check aria-label="Completed" />}
                    </span>
                    {l.title}
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        ))}
      </nav>
    </aside>
  );
}
