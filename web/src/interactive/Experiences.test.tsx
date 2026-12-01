import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Experience } from "./Experiences";
describe("conceptual learning experiences", () => {
  it("steps through purpose, compares approaches and resets all state", async () => {
    const user = userEvent.setup();
    render(<Experience kind="purpose" />);
    expect(screen.getByRole("status")).toHaveTextContent("Understand the need");
    expect(
      screen.getByRole("button", { name: "Previous step" }),
    ).toBeDisabled();
    await user.click(screen.getByRole("button", { name: "Next step" }));
    expect(screen.getByRole("status")).toHaveTextContent(
      "Reason about the design",
    );
    await user.click(screen.getByRole("button", { name: "Next step" }));
    expect(screen.getByRole("status")).toHaveTextContent(
      "Implement the decisions",
    );
    expect(screen.getByRole("button", { name: "Next step" })).toBeDisabled();
    await user.click(screen.getByLabelText("Compare two approaches"));
    expect(screen.getByText("Premature solution")).toBeVisible();
    await user.click(screen.getByRole("button", { name: "Reset" }));
    expect(screen.getByRole("status")).toHaveTextContent("Understand the need");
    expect(screen.queryByText("Premature solution")).not.toBeInTheDocument();
  });
  it("reveals components and explains every submission state before resetting", async () => {
    const user = userEvent.setup();
    render(<Experience kind="boundaries" />);
    expect(screen.getByRole("status")).toHaveTextContent("Black-box view");
    for (const [button, text] of [
      ["Reveal components", "Inside the boundary"],
      ["Submit attendance", "not yet been saved"],
      ["Check the request", "checks permission and input"],
      ["Save and confirm", "confirms the result"],
    ]) {
      await user.click(screen.getByRole("button", { name: button }));
      expect(screen.getByRole("status")).toHaveTextContent(text);
    }
    expect(
      screen.getByRole("button", { name: "Submission complete" }),
    ).toBeDisabled();
    await user.click(screen.getByRole("button", { name: "Reset" }));
    expect(screen.getByRole("status")).toHaveTextContent("Black-box view");
  });
  it("distinguishes teachers and administrators from an affected student", async () => {
    const user = userEvent.setup();
    render(<Experience kind="stakeholders" />);
    for (const name of ["Teacher", "Administrator"]) {
      await user.click(screen.getByRole("button", { name }));
      expect(screen.getByRole("status")).toHaveTextContent(
        "A user who interacts",
      );
    }
    await user.click(screen.getByRole("button", { name: "Student" }));
    expect(screen.getByRole("status")).toHaveTextContent(
      "not necessarily a user",
    );
    await user.click(screen.getByRole("button", { name: "Reset" }));
    expect(screen.getByRole("status")).toHaveTextContent("Select a teacher");
  });
  it("requires a selection and gives distinct feedback for all three answers", async () => {
    const user = userEvent.setup();
    render(<Experience kind="goals" />);
    const check = screen.getByRole("button", { name: "Check answer" });
    expect(check).toBeDisabled();
    const radios = screen.getAllByRole("radio");
    for (const [index, expected] of [
      "feature or functional requirement",
      "too vague",
      "observable success criterion",
    ].entries()) {
      await user.click(radios[index]);
      await user.click(check);
      expect(screen.getByRole("status")).toHaveTextContent(expected);
    }
    await user.click(screen.getByRole("button", { name: "Reset" }));
    expect(check).toBeDisabled();
    expect(radios.every((r) => !(r as HTMLInputElement).checked)).toBe(true);
  });
});
