import { describe, expect, it, vi, afterEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { lessons } from "./lessons/manifest";
import { decodeProgress, PROGRESS_KEY, useProgress } from "./progress";
afterEach(() => {
  vi.restoreAllMocks();
  localStorage.clear();
});
describe("local progress", () => {
  it("discards corrupt, duplicate and unknown IDs", () => {
    for (const raw of [null, "{broken", "{}", "42"])
      expect(decodeProgress(raw)).toEqual([]);
    expect(
      decodeProgress(
        JSON.stringify([lessons[0].id, lessons[0].id, "unknown", 2]),
      ),
    ).toEqual([lessons[0].id]);
  });
  it("marks and unmarks explicitly and restores on remount", () => {
    const one = renderHook(useProgress);
    act(() => one.result.current.toggle(lessons[0].id));
    expect(JSON.parse(localStorage.getItem(PROGRESS_KEY)!)).toEqual([
      lessons[0].id,
    ]);
    one.unmount();
    const two = renderHook(useProgress);
    expect(two.result.current.completed).toEqual([lessons[0].id]);
    act(() => two.result.current.toggle(lessons[0].id));
    expect(two.result.current.completed).toEqual([]);
  });
  it("keeps usable in-memory progress when storage reads and writes throw", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("Unavailable");
    });
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("Unavailable");
    });
    const hook = renderHook(useProgress);
    expect(hook.result.current.persistent).toBe(false);
    act(() => hook.result.current.toggle(lessons[0].id));
    expect(hook.result.current.completed).toEqual([lessons[0].id]);
    act(() => hook.result.current.toggle(lessons[0].id));
    expect(hook.result.current.completed).toEqual([]);
  });
});
