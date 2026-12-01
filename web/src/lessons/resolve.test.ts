import { describe, it, expect } from "vitest";
import { resolveContentLink, readRoute, headingId } from "./resolve";
import { lessons } from "./manifest";
describe("source-relative links", () => {
  it("resolves sibling and cross-module lessons into hash routes", () => {
    expect(
      resolveContentLink(lessons[0].source, "02-systems-and-boundaries.md"),
    ).toBe("#/lesson/01-foundations/02-systems-and-boundaries");
    expect(
      resolveContentLink(
        lessons[3].source,
        "../02-problem-framing/01-problem-statement.md",
      ),
    ).toBe("#/lesson/02-problem-framing/01-problem-statement");
  });
  it("resolves resources, section anchors, images and downloads under the deployed base", () => {
    expect(resolveContentLink("README.md", "references.md")).toBe(
      "#/references",
    );
    expect(resolveContentLink("README.md", "CONTRIBUTING.md")).toBe(
      "#/contributing",
    );
    expect(resolveContentLink(lessons[0].source, "#practice")).toBe(
      "#/lesson/01-foundations/01-purpose?section=practice",
    );
    expect(
      resolveContentLink(
        lessons[0].source,
        "diagrams/01-purpose.svg",
        "/SD-Intro/",
      ),
    ).toBe("/SD-Intro/course/01-foundations/diagrams/01-purpose.svg");
    expect(
      resolveContentLink(
        lessons[0].source,
        "diagrams/01-purpose.excalidraw",
        "/renamed/",
      ),
    ).toBe("/renamed/course/01-foundations/diagrams/01-purpose.excalidraw");
  });
  it("preserves safe external links and rejects unsafe protocols", () => {
    expect(
      resolveContentLink(lessons[0].source, "https://excalidraw.com/"),
    ).toBe("https://excalidraw.com/");
    for (const href of [
      "javascript:alert(1)",
      "data:text/html,hello",
      "//evil.invalid",
      "file:///etc/passwd",
    ])
      expect(resolveContentLink(lessons[0].source, href)).toBe("");
  });
  it("opens the first lesson by default and preserves unknown paths for recovery", () => {
    expect(readRoute("").path).toBe("/lesson/" + lessons[0].id);
    expect(readRoute("#/lesson/missing").path).toBe("/lesson/missing");
    expect(readRoute("#/lesson/x?section=practice").section).toBe("practice");
    expect(headingId("Systems, Components and Boundaries")).toBe(
      "systems-components-and-boundaries",
    );
  });
});
