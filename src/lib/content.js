import fs from "node:fs";
import path from "node:path";
import { parseLessons, plainTitle } from "./parseLessons";

const dir = path.join(process.cwd(), "src/content");
const cache = new Map();

function load(name) {
  if (process.env.NODE_ENV === "production" && cache.has(name)) return cache.get(name);
  const file = path.join(dir, `${name}.md`);
  const lessons = fs.existsSync(file) ? parseLessons(fs.readFileSync(file, "utf8")) : new Map();
  cache.set(name, lessons);
  return lessons;
}

/** Lesson text and test for a topic. git.md is shared by the courses that end with a Git module. */
export function getContent(courseId, topic) {
  const title = plainTitle(topic);
  return load(courseId).get(title) || load("git").get(title) || null;
}
