import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Assistant from "@/components/assistant";
import LessonNav from "@/components/lessonNav";
import LessonFooter from "@/components/lessonFooter";
import ReadingProgress from "@/components/motion/readingProgress";
import Quiz from "@/components/quiz";
import RichText from "@/components/richText";
import { catalog, getCard, getLessonBody, getLessons, getModules } from "@/lib/catalog";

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
  const { notes, text, questions } = getLessonBody(id, lesson);
  const modules = getModules(id);
  const courseModule = modules[current.moduleNumber - 1];
  const inModule = lessons.filter((l) => l.moduleId === current.moduleId);
  const position = inModule.indexOf(current) + 1;
  const nextModule = modules[current.moduleNumber];
  const slim = lessons.map(({ href, title, module }) => ({ href, title, module }));

  return (
    <main id="main" className="wrap lesson-layout">
      <LessonNav course={{ title: card.title, href: card.href }} lessons={slim} current={current.href} />
      <ReadingProgress key={current.href} target=".lesson-text" />
      <article>
        <nav aria-label="Breadcrumb" className="crumbs">
          <Link href="/courses">Courses</Link>
          <Link href={card.href}>{card.title}</Link>
          <Link href={`${card.href}#${current.moduleId}`}>{current.module}</Link>
        </nav>
        <p className="meta">
          Module {current.moduleNumber} of {modules.length}, lesson {position} of {inModule.length}
        </p>
        {/* A long title may wrap after a slash on narrow screens. */}
        <h1>{current.title.split("/").flatMap((part, i) => (i ? ["/", <wbr key={i} />, part] : [part]))}</h1>
        <div className="prose lesson-text">
          {notes && (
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
          )}
          {text && <RichText text={text} />}
        </div>
        {questions.length > 0 && (
          <Quiz
            key={current.href}
            lesson={current.href}
            questions={questions}
            next={
              slim[index + 1]
                ? { href: slim[index + 1].href, label: "Next lesson" }
                : { href: `${card.href}/practical`, label: "Go to the practical" }
            }
          />
        )}
        {position === inModule.length && (
          <section className="module-end">
            <h2>Finish the module: your project</h2>
            <p>{courseModule.project}</p>
            <p className="note">
              {nextModule
                ? <>Next module: {nextModule.title}. By the end of it you can {nextModule.outcome[0].toLowerCase() + nextModule.outcome.slice(1)}</>
                : <>That was the last module. Bring it all together in the <Link href={`${card.href}/practical`}>course practical</Link>.</>}
            </p>
          </section>
        )}
        <LessonFooter
          current={current.href}
          prev={slim[index - 1] || null}
          next={slim[index + 1] || null}
        />
      </article>
      <Assistant lesson={current.title} />
    </main>
  );
}
