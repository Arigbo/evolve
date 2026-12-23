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
          {course.lessonCount ? `${course.lessonCount} lessons` : `${course.topicCount} topics`} and a practical
        </p>
      </div>
    </Link>
  );
}
