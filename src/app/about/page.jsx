import Image from "next/image";
import Link from "next/link";
import CTA from "@/components/cta";
import Gallery from "@/components/gallery";
import { team } from "@/data/people";

export const metadata = {
  title: "About",
  description: "Why Evolve exists, how we teach, and the people behind our courses.",
};

const services = [
  ["Project-based learning", "Our core philosophy. Build real-world applications from scratch, guided by a clear roadmap and senior developers. This is how you learn to think like a professional."],
  ["Expert-led workshops", "Go deeper with weekly workshops on advanced topics like system design, cloud infrastructure, and modern frameworks. Stay ahead of the curve with cutting-edge skills."],
  ["Personalized mentorship", "Work with a dedicated mentor who guides you through complex challenges, reviews your code, and offers career advice."],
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
        <div className="panel">
          <h1>You learn to code by building</h1>
          <p>
            We go beyond tutorials. At Evolve you learn to build, collaborate and
            thrive on real projects.
          </p>
          <Link href="/courses" className="btn sun">
            Explore courses
          </Link>
        </div>
      </section>

      <section className="wrap section split">
        <div className="prose">
          <h2>Why we started</h2>
          <p>
            Evolve was born from a simple idea: to fix online education. We were
            tired of passive video tutorials and outdated curricula that left
            learners with a certificate but no practical skills. Our founders, a
            group of seasoned software engineers, wanted to create a platform that
            mimicked the real-world experience of a development team.
          </p>
          <p>
            Today, our courses are centered around building a single, challenging
            project from start to finish. We provide direct mentorship, a vibrant
            community, and a roadmap that prepares you for a real-world career.
          </p>
        </div>
        <div className="photo">
          <Image
            src="/photos/team.webp"
            alt="Three people planning at a whiteboard covered in boxes and arrows"
            fill
            sizes="(max-width: 900px) 100vw, 600px"
          />
        </div>
      </section>

      <section className="start">
        <div className="wrap stacked">
          <h2>How we teach</h2>
          <dl className="columns">
            {services.map(([title, text]) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="wrap section">
        <h2>Who leads Evolve</h2>
        <ul className="team">
          {team.map((m) => (
            <li key={m.name}>
              <h3>{m.name}</h3>
              <p className="meta">{m.role}</p>
              <p>{m.bio}</p>
            </li>
          ))}
        </ul>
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
