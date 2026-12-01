import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { LessonRenderer } from "./LessonRenderer";
describe("Markdown preservation and safety", () => {
  it("renders GFM tables, code and collapsed answers, discarding unsafe HTML", () => {
    const markdown =
      '# Lesson\n\n| Type | Need |\n| --- | --- |\n| User | Record |\n\n```mermaid\ngraph LR\n A-->B\n```\n\n<details open onclick="alert(1)">\n<summary>Suggested answer</summary>\n\nAnswer text.\n\n</details>\n<script>alert(1)</script>\n<img src="x" onerror="alert(1)">';
    const { container } = render(
      <LessonRenderer
        source="01-foundations/01-purpose.md"
        markdown={markdown}
      />,
    );
    expect(screen.getByRole("table")).toHaveTextContent("Record");
    expect(container.querySelector("code")).toHaveTextContent("A-->B");
    expect(container.querySelector("details")).not.toHaveAttribute("open");
    expect(container.querySelector("[onclick], [onerror], script")).toBeNull();
    expect(screen.getByText("Answer text.")).not.toBeVisible();
  });
  it("loads math support for source-marked formulas only", async () => {
    const { container } = render(
      <LessonRenderer source="references.md" markdown={"# Math\n\n$x^2$"} />,
    );
    expect(
      await screen.findByText("x", { selector: ".mord.mathnormal" }),
    ).toBeInTheDocument();
    expect(container.querySelector(".katex")).not.toBeNull();
  });
});
