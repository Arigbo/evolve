import Image from "next/image";
import Link from "next/link";
import CTA from "@/components/cta";
import FanCards from "@/components/motion/fanCards";
import Intro from "@/components/motion/intro";
import Parallax from "@/components/motion/parallax";
import PhotoStrip from "@/components/motion/photoStrip";
import ReadText from "@/components/motion/readText";
import Reveal from "@/components/motion/reveal";
import RiseHeading from "@/components/motion/riseHeading";
import Slides from "@/components/motion/slides";
import { team } from "@/data/people";

export const metadata = {
  title: "About",
  description: "Why Evolve exists, how we teach, and the people behind our courses.",
};

const slides = [
  {
    title: "Learn beside other people",
    course: "ai-at-work",
    src: "/photos/graduates.webp",
    alt: "Six people laughing together around laptops in a classroom",
    position: "50% 30%",
  },
  {
    title: "Plan it before you build it",
    course: "ui-ux",
    src: "/photos/team.webp",
    alt: "Three people planning at a whiteboard covered in boxes and arrows",
  },
  {
    title: "Ask people who do the job",
    course: "dataai",
    src: "/photos/summit.webp",
    alt: "A speaker on stage taking a question from the audience",
  },
];

const services = [
  {
    title: "One project at a time",
    text: "You build real things from the start, with a clear list of steps. When you get stuck, you learn to find out why, which is most of the job.",
    course: "frontend",
  },
  {
    title: "Workshops with people who do the work",
    text: "Sessions go deeper into subjects such as system design, cloud infrastructure and modern frameworks, led by experienced engineers.",
    course: "backend",
  },
  {
    title: "A mentor who knows your work",
    text: "Your mentor reviews your code, talks through hard problems and gives you honest career advice.",
    course: "ui-ux",
  },
];

export default function About() {
  return (
    <main id="main">
      <section className="about-hero">
        <Slides
          className="about-photo"
          label="Photos of people learning together"
          sizes="100vw"
          slides={slides}
        />
        <Intro className="panel">
          <h1>You learn to code by building</h1>
          <p>
            Watching a tutorial feels like learning. Finishing a project proves it.
            At Evolve you do the second one, with help.
          </p>
          <Link href="/courses" className="btn sun">
            Explore courses
          </Link>
        </Intro>
      </section>

      <section className="wrap section split">
        <ReadText>
          <RiseHeading>Why we started</RiseHeading>
          <p>
            Our founders are software engineers who kept meeting people with a
            certificate and no idea how to begin a real project. The videos were
            polished, the courses were out of date, and nobody had looked at the
            learner&apos;s work.
          </p>
          <p>
            So we built Evolve around the work itself. Each course leads to one
            demanding project, with a clear path to it, a mentor to ask and other
            learners beside you.
          </p>
          <RiseHeading>Keeping up with the industry</RiseHeading>
          <p>
            The basics change slowly, so we teach them first and properly. Tools
            change quickly, so each career course also has a module on what teams
            use today, and newer fields such as AI engineering and data engineering
            have courses of their own.
          </p>
        </ReadText>
        <Parallax className="photo">
          <Image
            src="/photos/team.webp"
            alt="Three people planning at a whiteboard covered in boxes and arrows"
            fill
            sizes="(max-width: 900px) 100vw, 600px"
          />
        </Parallax>
      </section>

      <section className="start">
        <div className="wrap">
          <RiseHeading>How we teach</RiseHeading>
          <FanCards items={services} />
        </div>
      </section>

      <section className="wrap section">
        <RiseHeading>Who leads Evolve</RiseHeading>
        <Reveal as="ul" className="team">
          {team.map((m) => (
            <li key={m.name}>
              <h3>{m.name}</h3>
              <p className="meta">{m.role}</p>
              <p>{m.bio}</p>
            </li>
          ))}
        </Reveal>
      </section>

      <PhotoStrip title="What learning here looks like" />

      <CTA title="Teach what you know" type="mentor" action="Become a mentor">
        Join our mentors and help others build their digital skills.
      </CTA>
    </main>
  );
}
