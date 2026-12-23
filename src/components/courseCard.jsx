import Link from "next/link";
import Cloth from "./cloth";

export default function CourseCard({ course, match }) {
  return (
    <Link href={course.href} className="course-card">
      <Cloth course={course.id} scale={1.1} id={`card-${course.id}`} />
      <div>
        <h3>{course.title}</h3>
        <p>{match ? <>Covers <strong>{match}</strong></> : course.blurb}</p>
        <p className="meta">
          {course.moduleCount} modules, {course.topicCount} topics
          {course.lessonCount > 0 && (
            <span className="tag">{course.lessonCount} lessons online</span>
          )}
        </p>
      </div>
    </Link>
  );
}
