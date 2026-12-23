// Checks that every topic has a lesson and a complete test. Run with: npm run check:content
import fs from "node:fs";
import { parseLessons, plainTitle, slugify } from "../src/lib/parseLessons.js";

const read = (f) => fs.readFileSync(new URL(`../src/${f}`, import.meta.url), "utf8");
const load = (name) => {
  const file = `content/${name}.md`;
  return fs.existsSync(new URL(`../src/${file}`, import.meta.url)) ? parseLessons(read(file)) : new Map();
};

// Topic titles, read from the source text because courses.jsx contains JSX.
const source = read("data/courses.jsx");
const starts = [...source.matchAll(/^ {2}"?([\w-]+)"?: \{$/gm)];
const git = load("git");
const problems = [];
let total = 0;

starts.forEach(({ 1: course, index }, i) => {
  const part = source.slice(index, starts[i + 1]?.index);
  const titles = [...part.matchAll(/\btopic:\s*"((?:[^"\\]|\\.)*)"/g)].map((m) => plainTitle(JSON.parse(`"${m[1]}"`)));
  const lessons = load(course);
  const say = (title, what) => problems.push(`${course}: "${title}" ${what}`);

  if (new Set(titles.map(slugify)).size !== titles.length) problems.push(`${course}: two topics share a URL`);
  for (const title of lessons.keys()) if (!titles.includes(title)) say(title, "is not a topic in courses.jsx");
  for (const title of titles) {
    total++;
    const lesson = lessons.get(title) || git.get(title);
    if (!lesson) { say(title, "has no lesson"); continue; }
    if (!lesson.text && course !== "frontend") say(title, "has no text");
    if (lesson.questions.length < 3) say(title, `has ${lesson.questions.length} questions`);
    for (const q of lesson.questions)
      if (!q.right || q.wrong.length !== 2 || !q.why || new Set([q.right, ...q.wrong]).size !== 3)
        say(title, `has an incomplete question: ${q.question}`);
  }
});

console.log(problems.length ? problems.join("\n") : `All ${total} topics have a lesson and a test.`);
process.exitCode = problems.length ? 1 : 0;
