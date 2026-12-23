// Reads the lesson files in src/content. Each lesson is:
//
//   # Topic title             must match the topic in courses.jsx
//   Lesson text               **bold**, *italic*, `code`, "## " headings, lists, ``` blocks
//   ## Try it                 an exercise, shown in its own box
//   ? Question
//   + Right answer
//   - Wrong answer            (two of these)
//   ! Why the answer is right

export const plainTitle = (title) => title.replaceAll("`", "").trim();

export const slugify = (title) =>
  plainTitle(title)
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Returns a Map of topic title to { text, questions: [{ question, right, wrong, why }] }. */
export function parseLessons(source) {
  const lessons = new Map();
  let lesson = null;
  let inCode = false;
  for (const line of source.split("\n")) {
    if (line.startsWith("```")) inCode = !inCode;
    const [, mark, rest] = (!inCode && line.match(/^([#?+!-]) (.+)$/)) || [];
    const question = lesson?.questions.at(-1);
    if (mark === "#") {
      lesson = { text: "", questions: [] };
      if (lessons.has(plainTitle(rest))) throw new Error(`Two lessons are called "${rest}"`);
      lessons.set(plainTitle(rest), lesson);
    } else if (mark === "?") lesson.questions.push({ question: rest, right: "", wrong: [], why: "" });
    else if (question && mark === "+") question.right = rest;
    else if (question && mark === "-") question.wrong.push(rest);
    else if (question && mark === "!") question.why = rest;
    else if (question && line.trim()) throw new Error(`Unexpected line in a test: "${line}"`);
    else if (lesson && !question) lesson.text += `${line}\n`;
  }
  for (const l of lessons.values()) l.text = l.text.trim();
  return lessons;
}

/** Puts the right answer in a position that varies by question but never changes between builds. */
export function toChoices({ question, right, wrong, why }) {
  let hash = 0;
  for (const c of question) hash = (hash * 31 + c.charCodeAt(0)) >>> 0;
  const answer = (hash >>> 4) % (wrong.length + 1);
  const options = wrong.toSpliced(answer, 0, right);
  return { question, options, answer, why };
}
