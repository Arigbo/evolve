import Image from "next/image";
import Link from "next/link";
import CTA from "@/components/cta";
import Gallery from "@/components/gallery";
import Intro from "@/components/motion/intro";
import Parallax from "@/components/motion/parallax";
import Reveal from "@/components/motion/reveal";
import { team } from "@/data/people";

export const metadata = {
  title: "About",
  description: "Why Evolve exists, how we teach, and the people behind our courses.",
};

const services = [
  ["One project at a time", "You build real things from the start, with a clear list of steps. When you get stuck, you learn to find out why, which is most of the job."],
  ["Workshops with people who do the work", "Sessions go deeper into subjects such as system design, cloud infrastructure and modern frameworks, led by experienced engineers."],
  ["A mentor who knows your work", "Your mentor reviews your code, talks through hard problems and gives you honest career advice."],
];

export default function About() {
  return (
    <main id="main">
      <section className="about-hero">
        <Image
          src="/photos/graduates.webp"
          alt="Six people laughing together around laptops in a classroom"
          fill
          priority
          sizes="100vw"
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
        <div className="prose">
          <h2>Why we started</h2>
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
          <h2>Keeping up with the industry</h2>
          <p>
            The basics change slowly, so we teach them first and properly. Tools
            change quickly, so each career course also has a module on what teams
            use today, and newer fields such as AI engineering and data engineering
            have courses of their own.
          </p>
        </div>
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
          <h2>How we teach</h2>
          <Reveal as="dl" className="columns">
            {services.map(([title, text]) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="wrap section">
        <h2>Who leads Evolve</h2>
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

      <section className="wrap section">
        <h2>What learning here looks like</h2>
        <Gallery />
      </section>

      <CTA title="Teach what you know" type="mentor" action="Become a mentor">
        Join our mentors and help others build their digital skills.
      </CTA>
    </main>
  );
}
