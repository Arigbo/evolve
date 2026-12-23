"use client";
import { useSyncExternalStore } from "react";

// Lesson progress lives in this browser only; there are no accounts yet.
const KEY = "evolve:progress";
const empty = { done: {}, scores: {}, steps: {}, last: null };
const asObject = (v) => (v && typeof v === "object" ? v : {});
const listeners = new Set();
let cache = null;

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    return {
      done: asObject(saved?.done), // lesson href: true
      scores: asObject(saved?.scores), // lesson href: best test score
      steps: asObject(saved?.steps), // practical step key: true
      last: typeof saved?.last === "string" ? saved.last : null,
    };
  } catch {
    return empty;
  }
}

const read = () => (cache ??= load());

function write(next) {
  cache = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage can be blocked; progress then lasts until the tab closes.
  }
  listeners.forEach((l) => l());
}

function subscribe(listener) {
  const onStorage = (e) => {
    if (e.key !== KEY && e.key !== null) return;
    cache = null;
    listener();
  };
  listeners.add(listener);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export const useProgress = () =>
  useSyncExternalStore(subscribe, read, () => empty);

function toggle(group, key, on) {
  const next = { ...read()[group] };
  if (on) next[key] = true;
  else delete next[key];
  write({ ...read(), [group]: next });
}
export const setDone = (href, on) => toggle("done", href, on);
export const setStep = (key, on) => toggle("steps", key, on);

/** Records a test result, keeping the best score. Passing also completes the lesson. */
export function setScore(href, score, passed) {
  const { done, scores } = read();
  write({
    ...read(),
    done: passed ? { ...done, [href]: true } : done,
    scores: { ...scores, [href]: Math.max(score, Number(scores[href]) || 0) },
  });
}

export const setLast = (href) =>
  read().last !== href && write({ ...read(), last: href });

export const resetProgress = () => write(empty);
