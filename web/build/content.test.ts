import { describe, expect, it } from "vitest";
import {
  mkdtempSync,
  cpSync,
  rmSync,
  writeFileSync,
  readFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { loadCourse } from "./content";
import { lessons } from "../src/lessons/manifest";
const root = resolve(process.cwd(), "..");
describe("build-time content contract", () => {
  it("reads all source documents unchanged and includes all 40 visual assets", () => {
    const course = loadCourse(root);
    expect(Object.keys(course.content)).toHaveLength(22);
    expect(course.assets.size).toBe(40);
    for (const lesson of lessons)
      expect(course.content[lesson.source]).toBe(
        readFileSync(join(root, lesson.source), "utf8"),
      );
  });
  it("rejects duplicates, omissions, invalid ordering and mismatched titles", () => {
    expect(() =>
      loadCourse(root, [...lessons.slice(0, -1), lessons[0]]),
    ).toThrow();
    expect(() => loadCourse(root, lessons.slice(1))).toThrow();
    expect(() =>
      loadCourse(root, [lessons[1], lessons[0], ...lessons.slice(2)]),
    ).toThrow();
    expect(() =>
      loadCourse(root, [
        { ...lessons[0], title: "Wrong" },
        ...lessons.slice(1),
      ]),
    ).toThrow("Title mismatch");
  });
  it("fails the build for missing assets and broken Markdown destinations", () => {
    const fixture = mkdtempSync(join(tmpdir(), "sd-course-test-"));
    try {
      for (const folder of [...new Set(lessons.map((l) => l.module))])
        cpSync(join(root, folder), join(fixture, folder), { recursive: true });
      for (const file of ["references.md", "CONTRIBUTING.md"])
        cpSync(join(root, file), join(fixture, file));
      const source = join(fixture, lessons[0].source);
      const original = readFileSync(source, "utf8");
      writeFileSync(source, original + "\n[Broken](does-not-exist.md)\n");
      expect(() => loadCourse(fixture)).toThrow("Missing or unsafe link");
      writeFileSync(source, original);
      rmSync(join(fixture, lessons[0].module, "diagrams/01-purpose.svg"));
      expect(() => loadCourse(fixture)).toThrow("Missing or unsafe link");
    } finally {
      rmSync(fixture, { recursive: true, force: true });
    }
  });
});
