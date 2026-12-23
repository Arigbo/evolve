import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Cloth from "@/components/cloth";
import CourseCard from "@/components/courseCard";
import CTA from "@/components/cta";
import Gallery from "@/components/gallery";
import OpenButton from "@/components/openButton";
import { testimonials } from "@/data/people";
import { catalog, getLessons } from "@/lib/catalog";

const reasons = [
  ["Expert instructors", "Learn from seasoned professionals with years of industry experience and a passion for teaching."],
  ["Hands-on projects", "Apply what you learn by building real-world projects that you can showcase to potential employers."],
  ["Career support", "From resume reviews to interview prep, we'll help you land your dream job after graduation."],
];

export default function Home() {
  const lessons = getLessons("frontend");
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
            src="/images/classroom.webp"
            alt="An instructor writing on a whiteboard in front of a full class with laptops"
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
              All {lessons.length} frontend lessons are open to read, from how the
              internet works to deploying with Git. No account needed.
            </p>
            <Link href={lessons[0].href} className="btn">
              Start lesson one
            </Link>
          </div>
          <ol>
            {lessons.slice(0, 5).map((l) => (
              <li key={l.href}>
                <Link href={l.href}>
                  {l.title} <ArrowRight aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap section split">
        <div className="photo">
          <Image
            src="/images/workshop.webp"
            alt="A mentor presenting a frontend project to students at their laptops"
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
        <h2>Moments from our sessions</h2>
        <Gallery limit={3} />
      </section>

      <CTA title="Not sure where to start?" action="Contact us">
        Tell us about your goals and we&apos;ll help you find the right course.
      </CTA>
    </main>
  );
}
