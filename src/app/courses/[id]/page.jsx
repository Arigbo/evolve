import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronDown } from "lucide-react";
import Assistant from "@/components/assistant";
import Cloth from "@/components/cloth";
import CourseProgress from "@/components/courseProgress";
import CTA from "@/components/cta";
import Intro from "@/components/motion/intro";
import OpenButton from "@/components/openButton";
import { practicals } from "@/data/practicals";
import { catalog, getCard, getCourse, getLessons, getModules } from "@/lib/catalog";

export const dynamicParams = false;
export const generateStaticParams = () => catalog.map(({ id }) => ({ id }));

export async function generateMetadata({ params }) {
  const { id } = await params;
  const card = getCard(id);
  return card ? { title: card.title, description: card.blurb } : {};
}

const Text = ({ children }) =>
  typeof children === "string" ? <p>{children}</p> : children || null;

export default async function CoursePage({ params }) {
  const { id } = await params;
  const course = getCourse(id);
  if (!course) notFound();
  const card = getCard(id);
  const modules = getModules(id);
  const practical = practicals[id];
  const hasTests = getLessons(id).every((l) => l.hasTest);
  const lessons = getLessons(id).map(({ href, title }) => ({ href, title }));

  return (
    <main id="main">
      <header className="course-hero">
        <Cloth course={id} scale={1.6} id="course" />
        <div className="wrap">
          <Intro className="panel">
            <nav aria-label="Breadcrumb">
              <Link href="/courses">Courses</Link>
            </nav>
            <h1>{course.title}</h1>
            <p>{card.blurb}</p>
          </Intro>
        </div>
      </header>

      <div className="wrap course-layout">
        <aside>
          <dl className="facts">
            <div><dt>Modules</dt><dd>{card.moduleCount}</dd></div>
            <div><dt>{card.lessonCount ? "Lessons" : "Topics"}</dt><dd>{card.lessonCount || card.topicCount}</dd></div>
          </dl>
          {lessons.length > 0 && (
            <>
              <p className="note">
                Free to read.{hasTests && " Every lesson ends with a short test."}
              </p>
              <CourseProgress lessons={lessons} />
            </>
          )}
          {lessons.length === 0 && (
            <p className="note">Lessons for this course are being written. The curriculum and practical are here to read.</p>
          )}
          <OpenButton
            type="enrol"
            course={course.title}
            className="btn quiet"
          >
            Apply for this course
          </OpenButton>
        </aside>

        <div>
          <dl className="fit">
            <div><dt>Level</dt><dd>{card.level}</dd></div>
            <div><dt>Before you start</dt><dd>{card.before}</dd></div>
            <div><dt>Where it can lead</dt><dd>{card.leads}</dd></div>
          </dl>

          <section className="prose">
            {[course.intro, course.why, course.tools].map((s) => (
              <div key={s.title}>
                <h2>{s.title}</h2>
                <Text>{s.description}</Text>
                <Text>{s.description2}</Text>
              </div>
            ))}
          </section>

          <section className="curriculum">
            <h2>Your path through the course</h2>
            <p className="note">Each module builds on the ones before it. If you know a subject already, take its tests and move on.</p>
            {modules.map((m, i) => (
              <details key={m.id} id={m.id} open={i === 0}>
                <summary>
                  <h3><span className="step">{m.number}</span>{m.title}</h3>
                  <span className="meta">{m.topics.length} lessons</span>
                  <ChevronDown aria-hidden="true" />
                </summary>
                <p>{m.details}</p>
                <p className="outcome"><strong>By the end you can</strong> {m.outcome[0].toLowerCase() + m.outcome.slice(1)}</p>
                <ul>
                  {m.topics.map((t) => (
                    <li key={t.title}>
                      {t.href ? (
                        <Link href={t.href}>
                          {t.title} <ArrowRight aria-hidden="true" />
                        </Link>
                      ) : (
                        t.title
                      )}
                    </li>
                  ))}
                </ul>
                <p className="project">
                  <strong>Your project</strong>
                  {m.project}
                </p>
              </details>
            ))}
          </section>

          <section className="practical-card">
            <h2>Course practical: {practical.title}</h2>
            <p>{practical.brief}</p>
            <p className="meta">{practical.steps.length} steps, about {practical.time}</p>
            <Link href={`${card.href}/practical`} className="btn">See the practical</Link>
          </section>
        </div>
      </div>

      <CTA title={`Know ${course.title} well?`} type="mentor" course={course.title} action="Become a mentor">
        Join our mentors and help others build their digital skills.
      </CTA>
      <Assistant />
    </main>
  );
}
