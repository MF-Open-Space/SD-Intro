import { useState } from "react";
import { lessons } from "./lessons/manifest";
export const PROGRESS_KEY = "sd-intro:completed:v1";
const valid = new Set(lessons.map((l) => l.id));
export function decodeProgress(raw: string | null): string[] {
  try {
    const parsed: unknown = JSON.parse(raw || "[]");
    return Array.isArray(parsed)
      ? [
          ...new Set(
            parsed.filter(
              (id): id is string => typeof id === "string" && valid.has(id),
            ),
          ),
        ]
      : [];
  } catch {
    return [];
  }
}
export function useProgress() {
  const [state, setState] = useState(() => {
    try {
      return {
        completed: decodeProgress(window.localStorage.getItem(PROGRESS_KEY)),
        persistent: true,
      };
    } catch {
      return { completed: [] as string[], persistent: false };
    }
  });
  function toggle(id: string) {
    if (!valid.has(id)) return;
    const completed = state.completed.includes(id)
      ? state.completed.filter((x) => x !== id)
      : [...state.completed, id];
    let persistent = state.persistent;
    try {
      window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(completed));
      persistent = true;
    } catch {
      persistent = false;
    }
    setState({ completed, persistent });
  }
  return { ...state, toggle };
}
