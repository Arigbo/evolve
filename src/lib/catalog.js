import { courseData } from "@/data/courses";
import { frontendLessons } from "@/data/frontend-lessons";

// Display order and card copy. Everything else comes from courseData.
const cards = [
  ["computer-appreciation", "Get comfortable with computers: hardware, software, the internet and everyday office tools."],
  ["frontend", "Build the part of the web people see, with HTML, CSS, JavaScript and React."],
  ["backend", "Build the servers, databases and APIs that sit behind web applications."],
  ["ui-ux", "Research, wireframe, prototype and test interfaces that people find easy to use."],
  ["mobileapp", "Build cross-platform apps for iOS and Android, from first screen to store release."],
  ["dataai", "Use Python, statistics and machine learning to turn data into decisions."],
  ["clouddevops", "Deploy, automate and monitor applications on AWS, Azure and Google Cloud."],
  ["cybersecurity", "Find vulnerabilities, defend networks and respond when something goes wrong."],
];

/** Modules of a course, each topic marked with a lesson URL when notes exist. */
export function getModules(courseId) {
  return Object.entries(courseData[courseId].subjects).map(
    ([title, { details, project, topics }], index) => ({
      id: `module-${index + 1}`,
      title,
      details,
      project,
      topics: topics.map(({ id, topic, content }) => ({
        id: id || null,
        title: topic.replaceAll("`", ""),
        href: id && content ? `/courses/${courseId}/${id}` : null,
      })),
    })
  );
}

export const catalog = cards.map(([id, blurb]) => {
  const modules = getModules(id);
  const topics = modules.flatMap((m) => m.topics);
  return {
    id,
    blurb,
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
      .map((t) => ({ ...t, module: m.title, moduleId: m.id }))
  );
}

/** Lesson body: the full notes when written, otherwise the topic's own text. */
export function getLessonBody(courseId, lessonId) {
  const topic = Object.values(courseData[courseId].subjects)
    .flatMap((s) => s.topics)
    .find((t) => t.id === lessonId);
  if (!topic) return null;
  const notes =
    courseId === "frontend" && Object.hasOwn(frontendLessons, lessonId)
      ? frontendLessons[lessonId]
      : null;
  return { summary: topic.content, notes };
}
