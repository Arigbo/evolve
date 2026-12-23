import { courseData } from "@/data/courses";
import { frontendLessons } from "@/data/frontend-lessons";
import { getContent } from "./content";
import { plainTitle, slugify, toChoices } from "./parseLessons";

// Display order and card copy. Everything else comes from courseData.
const cards = [
  {
    id: "computer-appreciation",
    blurb: "Get comfortable with computers, from switching one on to spreadsheets, email and staying safe online.",
    level: "Beginner",
    before: "Nothing. If you can read this page, you can start.",
    leads: "Office and front-desk work, or any other course here.",
  },
  {
    id: "ai-at-work",
    isNew: true,
    blurb: "Use AI assistants to write, summarise, plan and automate, and know when not to trust them.",
    level: "Beginner",
    before: "You can use email, documents and a simple spreadsheet.",
    leads: "Doing more in the job you have, in roles such as administrator, marketer, teacher or business owner.",
  },
  {
    id: "frontend",
    blurb: "Build the part of the web people see, with HTML, CSS, JavaScript, React, TypeScript and Next.js.",
    level: "Beginner",
    before: "You are comfortable with a computer. No coding needed.",
    leads: "Frontend developer, web developer or freelance site builder.",
  },
  {
    id: "backend",
    blurb: "Build the servers, databases and APIs behind web apps, including queues, caching and AI features.",
    level: "Some coding first",
    before: "Basic JavaScript: variables, functions, arrays and objects.",
    leads: "Backend developer, API developer or full-stack developer.",
  },
  {
    id: "ai-engineering",
    isNew: true,
    blurb: "Build products on top of language models: search over documents, agents, testing and safe release.",
    level: "Intermediate",
    before: "You can write small Python programs and have used an API.",
    leads: "AI engineer, or a backend developer who builds AI features.",
  },
  {
    id: "ui-ux",
    blurb: "Research, wireframe, prototype and test interfaces people find easy to use, AI features included.",
    level: "Beginner",
    before: "No drawing or coding needed. A free Figma account helps.",
    leads: "Product designer, UX designer or UX researcher.",
  },
  {
    id: "mobileapp",
    blurb: "Build apps for iPhone and Android with React Native and Expo, from first screen to store release.",
    level: "Some coding first",
    before: "Basic JavaScript. React helps but is covered here.",
    leads: "Mobile developer or React Native developer.",
  },
  {
    id: "dataai",
    blurb: "Use Python, statistics and machine learning to turn data into decisions, up to how language models work.",
    level: "Beginner",
    before: "School maths. Python is taught from the start.",
    leads: "Data analyst, data scientist or machine learning engineer.",
  },
  {
    id: "data-engineering",
    isNew: true,
    blurb: "Build the pipelines that keep reports and AI systems supplied with clean, current data.",
    level: "Intermediate",
    before: "Basic Python and SQL, including a simple join.",
    leads: "Data engineer, analytics engineer or platform engineer.",
  },
  {
    id: "clouddevops",
    blurb: "Deploy, automate and monitor applications with Linux, Docker, Kubernetes, Terraform and GitOps.",
    level: "Some coding first",
    before: "You have built or run a small app and are willing to use a terminal.",
    leads: "DevOps engineer, cloud engineer or platform engineer.",
  },
  {
    id: "cybersecurity",
    blurb: "Find weaknesses, defend networks and AI systems, and respond when something goes wrong.",
    level: "Beginner",
    before: "You are comfortable with a computer. Networking is taught here.",
    leads: "Security analyst, SOC analyst or penetration tester.",
  },
];

const lessonId = ({ id, topic }) => id || slugify(topic);

/** Modules of a course, each topic marked with a lesson URL when it has notes. */
export function getModules(courseId) {
  return Object.entries(courseData[courseId].subjects).map(
    ([title, { details, outcome, project, topics }], index) => ({
      id: `module-${index + 1}`,
      title,
      number: index + 1,
      details,
      outcome,
      project,
      topics: topics.map((t) => ({
        id: lessonId(t),
        hasTest: !!getContent(courseId, t.topic)?.questions.length,
        title: plainTitle(t.topic),
        href:
          t.content || getContent(courseId, t.topic)?.text
            ? `/courses/${courseId}/${lessonId(t)}`
            : null,
      })),
    })
  );
}

export const catalog = cards.map((card) => {
  const { id } = card;
  const modules = getModules(id);
  const topics = modules.flatMap((m) => m.topics);
  return {
    ...card,
    title: courseData[id].title,
    href: `/courses/${id}`,
    moduleCount: modules.length,
    topicCount: topics.length,
    lessonCount: topics.filter((t) => t.href).length,
    // Text the catalogue search matches against.
    topics: [...modules.map((m) => m.title), ...topics.map((t) => t.title)],
  };
});

export const getCourse = (id) =>
  Object.hasOwn(courseData, id) ? courseData[id] : null;

export const getCard = (id) => catalog.find((c) => c.id === id);

/** Every readable lesson in a course, in order. */
export function getLessons(courseId) {
  return getModules(courseId).flatMap((m) =>
    m.topics
      .filter((t) => t.href)
      .map((t) => ({ ...t, module: m.title, moduleId: m.id, moduleNumber: m.number }))
  );
}

/** Lesson body: illustrated notes, written text or both, and the test at the end. */
export function getLessonBody(courseId, id) {
  const topic = Object.values(courseData[courseId].subjects)
    .flatMap((s) => s.topics)
    .find((t) => lessonId(t) === id);
  if (!topic) return null;
  const content = getContent(courseId, topic.topic);
  const notes =
    courseId === "frontend" && Object.hasOwn(frontendLessons, id)
      ? frontendLessons[id]
      : null;
  return {
    notes,
    text: content?.text || (notes ? "" : topic.content),
    questions: (content?.questions || []).map(toChoices),
  };
}
