"use client";
import { useState } from "react";
import { Search } from "lucide-react";
import CourseCard from "./courseCard";

/** Finds courses by title, or by any module or topic they contain. */
function search(courses, query) {
  const q = query.trim().toLowerCase();
  if (!q) return courses.map((course) => ({ course }));
  return courses.flatMap((course) => {
    if (course.title.toLowerCase().includes(q)) return [{ course }];
    const match = course.topics.find((t) => t.toLowerCase().includes(q));
    return match ? [{ course, match }] : [];
  });
}

const suggestions = ["React", "Docker", "Python", "Figma", "Git"];

export default function CourseSearch({ courses }) {
  const [query, setQuery] = useState("");
  const results = search(courses, query);

  return (
    <>
      <div className="search">
        <label htmlFor="course-search">Search courses and topics</label>
        <div>
          <Search aria-hidden="true" />
          <input
            id="course-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoComplete="off"
          />
        </div>
        <p>
          Try{" "}
          {suggestions.map((s) => (
            <button key={s} type="button" className="chip" onClick={() => setQuery(s)}>
              {s}
            </button>
          ))}
        </p>
      </div>
      <p className="meta" role="status">
        {query.trim()
          ? `${results.length} ${results.length === 1 ? "course matches" : "courses match"} “${query.trim()}”`
          : `${courses.length} courses`}
      </p>
      {results.length ? (
        <div className="course-grid">
          {results.map((r) => (
            <CourseCard key={r.course.id} {...r} />
          ))}
        </div>
      ) : (
        <div className="empty">
          <p>No course covers that yet. Try a broader word, or see everything.</p>
          <button type="button" className="btn" onClick={() => setQuery("")}>
            Show all courses
          </button>
        </div>
      )}
    </>
  );
}
