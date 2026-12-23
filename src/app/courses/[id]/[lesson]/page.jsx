import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Assistant from "@/components/assistant";
import LessonNav from "@/components/lessonNav";
import LessonFooter from "@/components/lessonFooter";
import RichText from "@/components/richText";
import { catalog, getCard, getLessonBody, getLessons } from "@/lib/catalog";

export const dynamicParams = false;
export const generateStaticParams = () =>
  catalog.flatMap(({ id }) => getLessons(id).map((l) => ({ id, lesson: l.id })));

export async function generateMetadata({ params }) {
  const { id, lesson } = await params;
  const found = getCard(id) && getLessons(id).find((l) => l.id === lesson);
  return found
    ? { title: found.title, description: `${found.title}: a lesson from ${getCard(id).title}.` }
    : {};
}

// Lesson diagrams appear as soon as their file is added to /public.
const hasFile = (src) => fs.existsSync(path.join(process.cwd(), "public", src));

export default async function LessonPage({ params }) {
  const { id, lesson } = await params;
  const card = getCard(id);
  if (!card) notFound();
  const lessons = getLessons(id);
  const index = lessons.findIndex((l) => l.id === lesson);
  if (index < 0) notFound();
  const current = lessons[index];
  const { notes, summary } = getLessonBody(id, lesson);
  const slim = lessons.map(({ href, title, module }) => ({ href, title, module }));

  return (
    <main id="main" className="wrap lesson-layout">
      <LessonNav course={{ title: card.title, href: card.href }} lessons={slim} current={current.href} />
      <article>
        <nav aria-label="Breadcrumb" className="crumbs">
          <Link href="/courses">Courses</Link>
          <Link href={card.href}>{card.title}</Link>
          <Link href={`${card.href}#${current.moduleId}`}>{current.module}</Link>
        </nav>
        <h1>{current.title}</h1>
        <div className="prose lesson-text">
          {notes ? (
            <>
              {notes.paragraph1}
              {notes.paragraph2}
              {notes.paragraph3}
              {hasFile(notes.illustration.src) && (
                <Image src={notes.illustration.src} alt={notes.illustration.alt} width={1200} height={800} />
              )}
              <div className="example">{notes.paragraph4}</div>
              {notes.paragraph5}
            </>
          ) : (
            <RichText text={summary} />
          )}
        </div>
        <LessonFooter
          current={current.href}
          course={card.href}
          prev={slim[index - 1] || null}
          next={slim[index + 1] || null}
        />
      </article>
      <Assistant lesson={current.title} />
    </main>
  );
}
