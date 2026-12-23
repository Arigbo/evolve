import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Cloth from "@/components/cloth";
import CourseCard from "@/components/courseCard";
import CTA from "@/components/cta";
import Gallery from "@/components/gallery";
import OpenButton from "@/components/openButton";
import { testimonials } from "@/data/people";
import { catalog, getCard, getLessons } from "@/lib/catalog";

const reasons = [
  ["Expert instructors", "Learn from seasoned professionals with years of industry experience and a passion for teaching."],
  ["Hands-on projects", "Apply what you learn by building real-world projects that you can showcase to potential employers."],
  ["Career support", "From resume reviews to interview prep, we'll help you land your dream job after graduation."],
];

const firstLesson = (id) => ({ ...getLessons(id)[0], course: getCard(id).title });

export default function Home() {
  const total = catalog.reduce((n, c) => n + c.lessonCount, 0);
  return (
    <main id="main">
      <section className="hero">
        <div className="hero-text">
          <h1>Launch your career in IT</h1>
          <p>
            Hands-on, project-based training that gives you the skills today&apos;s
            tech industry asks for.
          </p>
          <div className="actions">
            <Link href="/courses" className="btn sun">
              Explore courses
            </Link>
            <OpenButton type="contact" className="btn ghost">
              Talk to us
            </OpenButton>
          </div>
        </div>
        <div className="hero-photo">
          <Image
            src="/photos/classroom.webp"
            alt="Students working on laptops at long desks in a sunlit classroom"
            fill
            priority
            sizes="(max-width: 900px) 100vw, 58vw"
          />
        </div>
        <Cloth course="frontend" id="hero" />
      </section>

      <section className="wrap section">
        <div className="head">
          <h2>Choose your course</h2>
          <Link href="/courses" className="more">
            Search all topics <ArrowRight aria-hidden="true" />
          </Link>
        </div>
        <div className="course-grid">
          {catalog.map((c) => (
            <CourseCard key={c.id} course={c} />
          ))}
        </div>
      </section>

      <section className="start">
        <div className="wrap">
          <div>
            <h2>Start reading today</h2>
            <p>
              {total} lessons are free to read, no account needed. Each one ends
              with a short test, and each course has a practical to build. New
              to computers? Begin with the first course here.
            </p>
            <Link href="/courses" className="btn">
              See all courses
            </Link>
          </div>
          <ol>
            {["computer-appreciation", "frontend", "backend", "cybersecurity"].map(firstLesson).map((l) => (
              <li key={l.href}>
                <Link href={l.href}>
                  <span>{l.title}<small>{l.course}</small></span> <ArrowRight aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap section split">
        <div className="photo">
          <Image
            src="/photos/workshop.webp"
            alt="A mentor pointing out something in the code on a student&apos;s laptop"
            fill
            sizes="(max-width: 900px) 100vw, 600px"
          />
        </div>
        <div>
          <h2>We don&apos;t just teach theory</h2>
          <dl className="reasons">
            {reasons.map(([title, text]) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="wrap section">
        <h2>What graduates say</h2>
        <div className="quotes">
          {testimonials.map((t) => (
            <figure key={t.name}>
              <blockquote>{t.quote}</blockquote>
              <figcaption>
                <strong>{t.name}</strong>
                {t.title}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="wrap section">
        <h2>What learning here looks like</h2>
        <Gallery limit={3} />
      </section>

      <CTA title="Not sure where to start?" action="Contact us">
        Tell us about your goals and we&apos;ll help you find the right course.
      </CTA>
    </main>
  );
}
