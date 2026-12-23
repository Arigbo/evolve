import CourseSearch from "@/components/courseSearch";
import CTA from "@/components/cta";
import Intro from "@/components/motion/intro";
import { catalog } from "@/lib/catalog";

export const metadata = {
  title: "Courses",
  description: "Browse every Evolve course, or search by the skill you want to learn.",
};

export default function CoursesPage() {
  return (
    <main id="main">
      <div className="wrap section catalogue">
        <Intro>
          <h1>Find your course</h1>
          <p className="lead">
            Every course goes from the basics to a finished project. New topics
            this season: AI agents, data pipelines, passkeys and more.
          </p>
        </Intro>
        <CourseSearch courses={catalog} />
      </div>
      <CTA title="Can't decide?" action="Contact us">
        Tell us about your goals and we&apos;ll help you find the right course.
      </CTA>
    </main>
  );
}
