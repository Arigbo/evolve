import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import Cloth from "@/components/cloth";
import CourseCard from "@/components/courseCard";
import CTA from "@/components/cta";
import Faq from "@/components/faq";
import ClothRibbon from "@/components/motion/clothRibbon";
import FlowingMenu from "@/components/motion/flowingMenu";
import Intro from "@/components/motion/intro";
import PhotoStrip from "@/components/motion/photoStrip";
import Reveal from "@/components/motion/reveal";
import RiseHeading from "@/components/motion/riseHeading";
import ScrollStack from "@/components/motion/scrollStack";
import Slides from "@/components/motion/slides";
import Story from "@/components/motion/story";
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

const slides = [
  {
    title: "Start from the very beginning",
    course: "computer-appreciation",
    src: "/photos/classroom.webp",
    alt: "Students working on laptops at long desks in a sunlit classroom",
    position: "60% 60%",
  },
  {
    title: "Build your first website",
    course: "frontend",
    src: "/photos/hackathon.webp",
    alt: "Teams crowded around laptops in a busy hall",
  },
  {
    title: "Put AI inside a real product",
    course: "ai-engineering",
    src: "/photos/code-review.webp",
    alt: "Two people reading code together on a large screen",
  },
  {
    title: "Test your idea on real people",
    course: "ui-ux",
    src: "/photos/showcase.webp",
    alt: "Someone showing their work on a laptop to two visitors",
  },
].map((slide) => {
  const { href, title } = getCard(slide.course);
  return { ...slide, href, link: title };
});

const reasons = [
  {
    title: "You build from the first week",
    text: "Every module ends with a project, and every course ends with a bigger one you can show an employer and explain.",
    src: "/photos/workshop.webp",
  },
  {
    title: "Someone checks your work",
    text: "Apply for a course and a mentor can go through your project with you: what works, what to fix and why.",
    src: "/photos/code-review.webp",
  },
  {
    title: "The courses keep up",
    text: "Alongside the basics, each career course has a module on what teams use now, such as TypeScript, GitOps, passkeys and AI tools.",
    src: "/photos/team.webp",
  },
  {
    title: "Help with the next step",
    text: "When you're ready to apply for work, we help with your CV and practise interviews with you.",
    src: "/photos/summit.webp",
  },
];

const questions = [
  ["Do I need any experience?", "Not for most courses. Computer Appreciation starts from switching the machine on. AI Engineering and Data Engineering expect basic Python. Each course page says what you need before you start.", "computer-appreciation"],
  ["What does it cost?", "Reading the lessons, taking the tests and following the practicals is free, and you don't need an account. If you'd like a mentor or guided training, apply from a course page and we'll reply with the details.", "ai-at-work"],
  ["Is it still worth learning to code now that AI can write it?", "Yes. AI tools write a lot of code, and someone still has to decide what to build, notice when the code is wrong and fix it when it breaks. That's why our courses teach the basics first and AI tools after.", "ai-engineering"],
  ["What computer do I need?", "You can read every lesson on a phone. For the practicals, most ordinary laptops are fine. The practical's page lists anything extra.", "mobileapp"],
  ["How is my progress saved?", "In the browser you're using, on that device only. Clearing your browser data removes it.", "cybersecurity"],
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
        <Slides
          className="hero-photo"
          label="Photos of what you can learn"
          sizes="(max-width: 900px) 100vw, 58vw"
          slides={slides}
        />
        <ClothRibbon>
          {catalog.map((c) => (
            <Cloth key={c.id} course={c.id} id={`ribbon-${c.id}`} />
          ))}
        </ClothRibbon>
      </section>

      <section className="wrap section">
        <RiseHeading>Where are you starting from?</RiseHeading>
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
          <RiseHeading>How a course works</RiseHeading>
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
          <RiseHeading>All courses</RiseHeading>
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

      <section className="wrap section">
        <Story items={reasons}>
          <RiseHeading>We don&apos;t just teach theory</RiseHeading>
        </Story>
      </section>

      <section className="wrap section">
        <RiseHeading>What graduates say</RiseHeading>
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

      <PhotoStrip title="What learning here looks like" />

      <Faq title="Questions people ask first" items={questions} />

      <CTA title="Not sure where to start?" action="Contact us">
        Tell us about your goals and we&apos;ll help you find the right course.
      </CTA>
    </main>
  );
}
