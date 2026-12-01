import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { lessons } from "../lessons/manifest";
import { LessonActivity, hasActivity } from "./registry";

const setup = (index: number) => {
  const result = render(<LessonActivity id={lessons[index].id} />);
  return {
    ...result,
    user: userEvent.setup(),
    status: () => screen.getByRole("status", { name: "Learning feedback" }),
  };
};
describe("twenty concept-specific learning experiences", () => {
  it("covers exactly the published twenty lessons", () => {
    expect(lessons.every((l) => hasActivity(l.id))).toBe(true);
    expect(hasActivity("unknown")).toBe(false);
  });
  it("reveals purpose stages and a premature shortcut", async () => {
    const { user, status, container } = setup(0);
    expect(container.querySelectorAll(".is-dim")).toHaveLength(2);
    await user.click(screen.getByRole("button", { name: "Next step" }));
    expect(status()).toHaveTextContent("Make the reasoning visible");
    expect(container.querySelectorAll(".is-dim")).toHaveLength(1);
    await user.click(screen.getByRole("checkbox"));
    expect(status()).toHaveTextContent("shortcut chooses a tool");
    await user.click(screen.getByRole("button", { name: "Reset" }));
    expect(screen.getByRole("checkbox")).not.toBeChecked();
  });
  it("reveals internals, inspects responsibilities and follows a real four-step state model", async () => {
    const { user, status, container } = setup(1);
    expect(
      container.querySelector('[data-label="Application logic"]'),
    ).toBeNull();
    await user.click(screen.getByRole("button", { name: "Next step" }));
    expect(
      container.querySelector('[data-label="Application logic"]'),
    ).not.toBeNull();
    await user.click(screen.getByRole("button", { name: "Record store" }));
    expect(status()).toHaveTextContent("responsible for keeping");
    await user.click(screen.getByRole("button", { name: "Next step" }));
    expect(status()).toHaveTextContent("Receiving a request does not mean");
    await user.click(screen.getByRole("button", { name: "Next step" }));
    expect(container.querySelector('[data-label="Record store"]')).toHaveClass(
      "green",
    );
    await user.click(screen.getByRole("button", { name: "Record store" }));
    expect(status()).toHaveTextContent("Yes. The store keeps");
    await user.click(screen.getByRole("button", { name: "Reset" }));
    expect(
      container.querySelector('[data-label="Application logic"]'),
    ).toBeNull();
  });
  it("changes both relationship direction and stakeholder explanation", async () => {
    const { user, status, container } = setup(2);
    await user.click(screen.getByRole("button", { name: "Student" }));
    expect(status()).toHaveTextContent("Affected stakeholder");
    expect(container.querySelector(".diagram-edge")).toHaveClass("is-dashed");
    await user.click(screen.getByRole("button", { name: "Administrator" }));
    expect(status()).toHaveTextContent("Direct user");
    expect(container.querySelector(".diagram-edge")).not.toHaveClass(
      "is-dashed",
    );
  });
  it("distinguishes goal evidence from a feature and vague aspiration", async () => {
    const { user, status } = setup(3);
    const check = screen.getByRole("button", { name: "Check reasoning" });
    expect(check).toBeDisabled();
    for (const [i, text] of [
      "what the software must do",
      "not specific enough",
      "observable evidence",
    ].entries()) {
      await user.click(screen.getAllByRole("radio")[i]);
      await user.click(check);
      expect(status()).toHaveTextContent(text);
    }
  });
  it("separates a problem from prescribed solutions", async () => {
    const { user, status } = setup(4);
    await user.click(screen.getAllByRole("radio")[0]);
    expect(status()).toHaveTextContent("Proposed solution");
    await user.click(screen.getAllByRole("radio")[1]);
    expect(status()).toHaveTextContent("names the people");
    await user.selectOptions(
      screen.getByRole("combobox"),
      "Which mobile framework should we use?",
    );
    expect(status()).toHaveTextContent("cannot establish");
  });
  it("classifies behavior, quality and business rules with distinct feedback", async () => {
    const { user, status } = setup(5);
    for (const category of ["Functional", "Quality", "Business rule"]) {
      await user.click(screen.getByRole("button", { name: category }));
      await user.click(
        screen.getByRole("button", { name: "Check classification" }),
      );
      expect(status()).toHaveTextContent("That classification fits");
      await user.click(screen.getByRole("button", { name: "Next statement" }));
    }
  });
  it("filters candidate costs without claiming the architecture is automatically selected", async () => {
    const { user, status, container } = setup(6);
    expect(status()).toHaveTextContent("exceeds");
    fireEvent.change(screen.getByRole("slider"), { target: { value: "50" } });
    expect(status()).toHaveTextContent("Both options fit");
    expect(container.querySelectorAll(".diagram-node.green")).toHaveLength(2);
    await user.click(screen.getByRole("checkbox"));
    expect(status()).toHaveTextContent("confirmed organizational requirement");
  });
  it("moves optional functions inside scope and exposes the network assumption", async () => {
    const { user, status, container } = setup(7);
    await user.click(screen.getByRole("checkbox", { name: "Include grades" }));
    expect(status()).toHaveTextContent("scope has expanded");
    expect(container.querySelector(".diagram-node.amber")).not.toBeNull();
    await user.selectOptions(screen.getByRole("combobox"), "Unavailable");
    expect(status()).toHaveTextContent("revisit the connected design");
  });
  it("shows the consequence of coupling rather than just naming it", async () => {
    const { user, status } = setup(8);
    await user.click(
      screen.getByRole("button", { name: "Change the screen layout" }),
    );
    expect(status()).toHaveTextContent("leaves report formatting independent");
    await user.click(screen.getByRole("checkbox"));
    expect(status()).toHaveTextContent("also disrupts reporting");
  });
  it("calculates workload and raw storage from inputs, including zero and reset", async () => {
    const { user, status } = setup(9);
    expect(status()).toHaveTextContent(
      "3,600 records per day · 720,000 per year · 360 MB",
    );
    const students = screen.getByRole("spinbutton", { name: "Students" });
    await user.clear(students);
    await user.type(students, "1000");
    expect(status()).toHaveTextContent(
      "6,000 records per day · 1,200,000 per year · 600 MB",
    );
    await user.click(screen.getByRole("checkbox"));
    expect(status()).toHaveTextContent("short bursts");
    await user.clear(students);
    expect(status()).toHaveTextContent("0 records per day");
    await user.click(screen.getByRole("button", { name: "Reset" }));
    expect(students).toHaveValue(600);
  });
  it("distinguishes recording from a read-only reporting operation", async () => {
    const { user, status } = setup(10);
    await user.click(screen.getByRole("button", { name: "Review a report" }));
    await user.click(screen.getByRole("button", { name: "Next step" }));
    await user.click(screen.getByRole("button", { name: "Next step" }));
    expect(status()).toHaveTextContent("without changing them");
  });
  it("matches experiments to uncertainties", async () => {
    const { user, status } = setup(11);
    await user.click(
      screen.getByRole("button", { name: "Compare with school records" }),
    );
    await user.click(
      screen.getByRole("button", { name: "Inspect the evidence" }),
    );
    expect(status()).toHaveTextContent("different question");
    await user.selectOptions(screen.getByRole("combobox"), "1");
    await user.click(
      screen.getByRole("button", { name: "Compare with school records" }),
    );
    await user.click(
      screen.getByRole("button", { name: "Inspect the evidence" }),
    );
    expect(status()).toHaveTextContent("addresses the uncertainty");
  });
  it("changes architectural organization and release coupling", async () => {
    const { user, container, status } = setup(12);
    await user.click(
      screen.getByRole("button", { name: "Separate interfaces" }),
    );
    expect(
      container.querySelector('[data-label="Shared backend"]'),
    ).not.toBeNull();
    await user.click(
      screen.getByRole("button", { name: "Model a teacher-screen release" }),
    );
    expect(status()).toHaveTextContent("teacher-interface release");
    expect(container.querySelectorAll(".diagram-node.is-active")).toHaveLength(
      1,
    );
  });
  it("connects trade-offs to changed priorities without inventing scores", async () => {
    const { user, status } = setup(13);
    await user.click(screen.getByRole("checkbox"));
    expect(status()).toHaveTextContent(
      "Independent interface releases now matter",
    );
    expect(status()).toHaveTextContent("reconsider it");
    await user.click(
      screen.getByRole("button", { name: "Separate interfaces" }),
    );
    expect(status()).toHaveTextContent("fits this priority");
  });
  it("makes contradictory evidence change an assumption-dependent decision", async () => {
    const { user, status } = setup(14);
    await user.click(
      screen.getByRole("button", { name: "Network unavailable" }),
    );
    expect(status()).toHaveTextContent("assumption is contradicted");
    await user.click(screen.getByRole("button", { name: "Reset" }));
    expect(status()).toHaveTextContent("unconfirmed");
  });
  it("introduces a new responsibility only after a changed requirement", async () => {
    const { user, container, status } = setup(15);
    expect(
      container.querySelector('[data-label="Local pending records"]'),
    ).toBeNull();
    for (let i = 0; i < 3; i++)
      await user.click(screen.getByRole("button", { name: "Next step" }));
    expect(
      container.querySelector('[data-label="Local pending records"]'),
    ).not.toBeNull();
    expect(status()).toHaveTextContent("beyond this introductory model");
  });
  it("lets a learner reorganize a walkthrough and assess the order", async () => {
    const { user, status } = setup(16);
    await user.click(
      screen.getByRole("button", { name: "Move Problem earlier" }),
    );
    await user.click(
      screen.getByRole("button", { name: "Move Requirements earlier" }),
    );
    await user.click(
      screen.getByRole("button", { name: "Move Requirements earlier" }),
    );
    await user.click(
      screen.getByRole("button", { name: "Review the walkthrough" }),
    );
    expect(status()).toHaveTextContent("establishes context");
  });
  it("switches from structure to operation order and advances the highlighted message", async () => {
    const { user, status, container } = setup(17);
    await user.click(screen.getByRole("button", { name: "Interaction" }));
    expect(container.querySelectorAll(".lifeline")).toHaveLength(3);
    await user.click(screen.getByRole("button", { name: "Next step" }));
    expect(status()).toHaveTextContent("Check permission and input");
  });
  it("builds a decision explanation from independently meaningful parts", async () => {
    const { user, status } = setup(18);
    await user.click(
      screen.getByRole("button", { name: "Review the explanation" }),
    );
    expect(status()).toHaveTextContent("still leaves questions");
    for (const check of screen.getAllByRole("checkbox"))
      await user.click(check);
    await user.click(
      screen.getByRole("button", { name: "Review the explanation" }),
    );
    expect(status()).toHaveTextContent("context and consequences");
  });
  it("distinguishes a suitable planned check from demonstrated results", async () => {
    const { user, status } = setup(19);
    await user.click(screen.getByRole("button", { name: "Reveal the gap" }));
    await user.click(
      screen.getByRole("button", {
        name: "Ask an agent to confirm the design",
      }),
    );
    expect(status()).toHaveTextContent("insufficient evidence");
    await user.click(
      screen.getByRole("button", {
        name: "Test allowed and forbidden corrections",
      }),
    );
    expect(status()).toHaveTextContent("still needs to be carried out");
  });
});
