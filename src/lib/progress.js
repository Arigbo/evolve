"use client";
import { useSyncExternalStore } from "react";

// Lesson progress lives in this browser only; there are no accounts yet.
const KEY = "evolve:progress";
const empty = { done: {}, last: null };
const listeners = new Set();
let cache = null;

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    return {
      done: saved?.done && typeof saved.done === "object" ? saved.done : {},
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

export function setDone(href, isDone) {
  const done = { ...read().done };
  if (isDone) done[href] = true;
  else delete done[href];
  write({ ...read(), done });
}

export const setLast = (href) =>
  read().last !== href && write({ ...read(), last: href });

export const resetProgress = () => write(empty);
