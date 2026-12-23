import Link from "next/link";
import { notFound } from "next/navigation";
import Assistant from "@/components/assistant";
import Checklist from "@/components/checklist";
import OpenButton from "@/components/openButton";
import { Inline } from "@/components/richText";
import { practicals } from "@/data/practicals";
import { catalog, getCard } from "@/lib/catalog";

export const dynamicParams = false;
export const generateStaticParams = () => catalog.map(({ id }) => ({ id }));

export async function generateMetadata({ params }) {
  const { id } = await params;
  const card = getCard(id);
  return card
    ? { title: `${practicals[id].title}: ${card.title} practical`, description: practicals[id].brief }
    : {};
}

export default async function PracticalPage({ params }) {
  const { id } = await params;
  const card = getCard(id);
  if (!card) notFound();
  const { title, brief, time, needs, steps, done, extra } = practicals[id];

  return (
    <main id="main" className="wrap practical">
      <header>
        <nav aria-label="Breadcrumb" className="crumbs">
          <Link href="/courses">Courses</Link>
          <Link href={card.href}>{card.title}</Link>
        </nav>
        <h1>{title}</h1>
        <p className="lead">{brief}</p>
      </header>
      <aside>
        <h2>Time</h2>
        <p>{time}</p>
        <h2>What you need</h2>
        <ul className="bullets">
          {needs.map((n) => <li key={n}>{n}</li>)}
        </ul>
      </aside>
      <div>
        <section>
          <h2>Steps</h2>
          <Checklist id={id} steps={steps} />
        </section>
        <section>
          <h2>You&apos;re done when</h2>
          <ul className="bullets">
            {done.map((d) => <li key={d}><Inline text={d} /></li>)}
          </ul>
          <p><strong>To go further:</strong> {extra}</p>
        </section>
        <section className="feedback">
          <h2>Want feedback on your work?</h2>
          <p>Apply for the course and a mentor can go through it with you.</p>
          <OpenButton type="enrol" course={card.title} className="btn">Apply for this course</OpenButton>
        </section>
      </div>
      <Assistant lesson={`${title} (practical)`} />
    </main>
  );
}
