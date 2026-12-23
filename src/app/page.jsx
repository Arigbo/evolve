import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import Cloth from "@/components/cloth";
import CourseCard from "@/components/courseCard";
import CTA from "@/components/cta";
import Gallery from "@/components/gallery";
import ClothRibbon from "@/components/motion/clothRibbon";
import FlowingMenu from "@/components/motion/flowingMenu";
import Intro from "@/components/motion/intro";
import Parallax from "@/components/motion/parallax";
import Reveal from "@/components/motion/reveal";
import ScrollStack from "@/components/motion/scrollStack";
import OpenButton from "@/components/openButton";
import { testimonials } from "@/data/people";
import { practicals } from "@/data/practicals";
import { catalog, getCard, getLessonBody, getLessons } from "@/lib/catalog";

const starts = [
  ["I'm new to computers", "computer-appreciation"],
  ["I want AI to help me at work", "ai-at-work"],
  ["I want to build websites", "frontend"],
  ["I can code and want to build with AI", "ai-engineering"],
  ["I like finding answers in numbers", "dataai"],
  ["I want to protect people and systems", "cybersecurity"],
];

const reasons = [
  ["You build from the first week", "Every module ends with a project, and every course ends with a bigger one you can show an employer and explain."],
  ["Someone checks your work", "Apply for a course and a mentor can go through your project with you: what works, what to fix and why."],
  ["The courses keep up", "Alongside the basics, each career course has a module on what teams use now, such as TypeScript, GitOps, passkeys and AI tools."],
  ["Help with the next step", "When you're ready to apply for work, we help with your CV and practise interviews with you."],
];

const questions = [
  ["Do I need any experience?", "Not for most courses. Computer Appreciation starts from switching the machine on. AI Engineering and Data Engineering expect basic Python. Each course page says what you need before you start."],
  ["What does it cost?", "Reading the lessons, taking the tests and following the practicals is free, and you don't need an account. If you'd like a mentor or guided training, apply from a course page and we'll reply with the details."],
  ["Is it still worth learning to code now that AI can write it?", "Yes. AI tools write a lot of code, and someone still has to decide what to build, notice when the code is wrong and fix it when it breaks. That's why our courses teach the basics first and AI tools after."],
  ["What computer do I need?", "You can read every lesson on a phone. For the practicals, most ordinary laptops are fine. The practical's page lists anything extra."],
  ["How is my progress saved?", "In the browser you're using, on that device only. Clearing your browser data removes it."],
];

const sample = getLessonBody("ai-at-work", "how-ai-gets-things-wrong");

export default function Home() {
  const total = catalog.reduce((n, c) => n + c.lessonCount, 0);
  const question = sample.questions[0];
  const practical = practicals.frontend;

  return (
    <main id="main">
      <section className="hero">
        <Intro className="hero-text">
          <h1>Learn tech by making things</h1>
          <p>
            {catalog.length} courses in AI, web, data, design, cloud and security. Read a
            lesson, pass a short test, then build something real.
          </p>
          <div className="actions">
            <Link href="/courses" className="btn sun">
              Explore courses
            </Link>
            <OpenButton type="contact" className="btn ghost">
              Talk to us
            </OpenButton>
          </div>
        </Intro>
        <Parallax className="hero-photo">
          <Image
            src="/photos/classroom.webp"
            alt="Students working on laptops at long desks in a sunlit classroom"
            fill
            priority
            sizes="(max-width: 900px) 100vw, 58vw"
          />
        </Parallax>
        <ClothRibbon>
          {catalog.map((c) => (
            <Cloth key={c.id} course={c.id} id={`ribbon-${c.id}`} />
          ))}
        </ClothRibbon>
      </section>

      <section className="wrap section">
        <h2>Where are you starting from?</h2>
        <FlowingMenu
          items={starts.map(([title, id]) => {
            const { href, title: course } = getCard(id);
            return {
              href,
              title,
              note: course,
              band: [0, 1, 2].map((n) => (
                <span key={n}>
                  <Cloth course={id} id={`flow-${id}`} />
                  Start with {course}
                </span>
              )),
            };
          })}
        />
      </section>

      <section className="how">
        <div className="wrap">
          <h2>How a course works</h2>
          <ScrollStack>
            <li>
              <article>
                <div>
                  <h3>Read a short lesson</h3>
                  <p>
                    There are {total} of them, each about one idea, in plain English.
                    Most take under five minutes. Read on your phone, in any order.
                  </p>
                </div>
                <blockquote>
                  When an AI tool states something false as if it were true, people
                  call it a <strong>hallucination</strong>.
                  <cite>From <Link href={`${getCard("ai-at-work").href}/how-ai-gets-things-wrong`}>How AI Gets Things Wrong</Link></cite>
                </blockquote>
              </article>
            </li>
            <li>
              <article>
                <div>
                  <h3>Test yourself</h3>
                  <p>
                    Three questions follow every lesson. You see why each answer is
                    right, and you can try again as often as you like.
                  </p>
                </div>
                <div className="sample">
                  <p>{question.question}</p>
                  <ul>
                    {question.options.map((o, i) => (
                      <li key={o} className={i === question.answer ? "right" : undefined}>
                        {o} {i === question.answer && <Check aria-label="Right answer" />}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </li>
            <li>
              <article>
                <div>
                  <h3>Build the practical</h3>
                  <p>
                    Each course ends with one realistic project, broken into steps
                    you can tick off, with a list that tells you when it&apos;s done.
                  </p>
                </div>
                <div className="sample">
                  <p>{practical.title}</p>
                  <ul>
                    {practical.steps.slice(0, 4).map(([step]) => <li key={step}>{step}</li>)}
                  </ul>
                </div>
              </article>
            </li>
            <li>
              <article>
                <div>
                  <h3>Get feedback</h3>
                  <p>
                    Apply for the course and a mentor can go through your project
                    with you, line by line.
                  </p>
                  <OpenButton type="enrol" className="btn sun">Apply for a course</OpenButton>
                </div>
                <div className="photo">
                  <Image src="/photos/code-review.webp" alt="" fill sizes="(max-width: 860px) 90vw, 560px" />
                </div>
              </article>
            </li>
          </ScrollStack>
        </div>
      </section>

      <section className="wrap section">
        <div className="head">
          <h2>All courses</h2>
          <Link href="/courses" className="more">
            Search all topics <ArrowRight aria-hidden="true" />
          </Link>
        </div>
        <Reveal className="course-grid">
          {catalog.map((c) => (
            <CourseCard key={c.id} course={c} />
          ))}
        </Reveal>
      </section>

      <section className="wrap section split">
        <Parallax className="photo">
          <Image
            src="/photos/workshop.webp"
            alt="A mentor pointing out something in the code on a student&apos;s laptop"
            fill
            sizes="(max-width: 900px) 100vw, 600px"
          />
        </Parallax>
        <div>
          <h2>We don&apos;t just teach theory</h2>
          <Reveal as="dl" className="reasons">
            {reasons.map(([title, text]) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="wrap section">
        <h2>What graduates say</h2>
        <Reveal className="quotes">
          {testimonials.map((t) => (
            <figure key={t.name}>
              <blockquote>{t.quote}</blockquote>
              <figcaption>
                <strong>{t.name}</strong>
                {t.title}
              </figcaption>
            </figure>
          ))}
        </Reveal>
      </section>

      <section className="wrap section">
        <h2>What learning here looks like</h2>
        <Gallery limit={3} />
      </section>

      <section className="wrap section faq">
        <h2>Questions people ask first</h2>
        <div>
          {questions.map(([q, a]) => (
            <details key={q} name="faq">
              <summary>
                <h3>{q}</h3>
                <ChevronDown aria-hidden="true" />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <CTA title="Not sure where to start?" action="Contact us">
        Tell us about your goals and we&apos;ll help you find the right course.
      </CTA>
    </main>
  );
}
