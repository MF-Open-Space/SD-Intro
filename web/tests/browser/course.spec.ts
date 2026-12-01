import { test, expect } from "@playwright/test";
import { lessons } from "../../src/lessons/manifest";

test("all twenty lessons preserve headings, closed answers, valid boards and downloads", async ({
  page,
  request,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  for (const lesson of lessons) {
    await page.goto(`#/lesson/${lesson.id}`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      lesson.title,
    );
    const answer = page.locator("main details");
    await expect(answer).toHaveCount(1);
    await expect(answer).not.toHaveAttribute("open");
    const image = page.locator("main .board img");
    await image.scrollIntoViewIfNeeded();
    await expect(image).toBeVisible();
    await expect
      .poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth))
      .toBeGreaterThan(0);
    const download = page.getByRole("link", {
      name: "Editable Excalidraw board",
    });
    expect(
      (await request.get((await download.getAttribute("href"))!)).ok(),
    ).toBeTruthy();
  }
  expect(errors).toEqual([]);
});

test("navigation, relative links, direct refresh and resource pages work under the repository path", async ({
  page,
}) => {
  await page.goto("");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    lessons[0].title,
  );
  await page
    .locator("main")
    .getByRole("link", {
      name: "Systems, Components and Boundaries",
      exact: true,
    })
    .click();
  await expect(page).toHaveURL(
    /#\/lesson\/01-foundations\/02-systems-and-boundaries$/,
  );
  await page.reload();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    lessons[1].title,
  );
  await page.goBack();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    lessons[0].title,
  );
  await page.goto("#/references");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "References and further reading",
  );
  await page.goto("#/contributing");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Contributing",
  );
  await page.goto("#/lesson/missing");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Lesson not found",
  );
});

test("four experiences provide feedback, reset, and keep exercise answers hidden", async ({
  page,
}) => {
  await page.goto("#/lesson/" + lessons[0].id);
  const experience = page.getByRole("region", {
    name: "From a need to working software",
  });
  await experience.getByRole("button", { name: "Next step" }).click();
  await expect(experience).toContainText("Reason about the design");
  await experience.getByRole("checkbox").check();
  await expect(experience.getByText("Premature solution")).toBeVisible();
  await experience.getByRole("button", { name: "Reset" }).click();
  await expect(experience).toContainText("Understand the need");
  await page.goto("#/lesson/" + lessons[1].id);
  for (const name of [
    "Reveal components",
    "Submit attendance",
    "Check the request",
    "Save and confirm",
  ])
    await page.getByRole("button", { name, exact: true }).click();
  await expect(
    page.getByRole("region", { name: "Look inside a system boundary" }),
  ).toContainText("confirms the result");
  await page.getByRole("button", { name: "Reset" }).click();
  await expect(
    page.getByRole("button", { name: "Reveal components" }),
  ).toBeEnabled();
  await page.goto("#/lesson/" + lessons[2].id);
  await page.getByRole("button", { name: "Student", exact: true }).click();
  await expect(
    page.getByRole("region", { name: "Whose needs shape the design?" }),
  ).toContainText("not necessarily a user");
  await page.getByRole("button", { name: "Reset" }).click();
  await expect(
    page.getByRole("button", { name: "Student", exact: true }),
  ).toHaveAttribute("aria-pressed", "false");
  await page.goto("#/lesson/" + lessons[3].id);
  await page.getByRole("radio").first().check();
  await page.getByRole("button", { name: "Check answer" }).click();
  await expect(
    page.getByRole("region", { name: "Choose evidence for a product goal" }),
  ).toContainText("functional requirement");
  await page.getByRole("radio").last().check();
  await page.getByRole("button", { name: "Check answer" }).click();
  await expect(
    page.getByRole("region", { name: "Choose evidence for a product goal" }),
  ).toContainText("observable success criterion");
  await page.getByRole("button", { name: "Reset" }).click();
  await expect(
    page.getByRole("button", { name: "Check answer" }),
  ).toBeDisabled();
  await expect(page.locator("main details")).not.toHaveAttribute("open");
  await page.locator("main summary").focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("main details")).toHaveAttribute("open", "");
});

test("completion persists, unmarks, and tolerates unavailable browser storage", async ({
  page,
}) => {
  await page.goto("");
  await page
    .getByRole("button", { name: "Mark complete", exact: true })
    .click();
  await page.reload();
  await expect(
    page.getByRole("button", { name: "Mark incomplete" }),
  ).toBeVisible();
  await expect(page.getByRole("status").last()).toHaveText(
    "1 of 20 lessons completed",
  );
  await page.getByRole("button", { name: "Mark incomplete" }).click();
  await page.reload();
  await expect(
    page.getByRole("button", { name: "Mark complete", exact: true }),
  ).toBeVisible();
  await page.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new Error("Storage unavailable");
      },
    });
  });
  await page.reload();
  await page
    .getByRole("button", { name: "Mark complete", exact: true })
    .click();
  await expect(page.getByText(/Progress cannot be saved/)).toBeVisible();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    lessons[0].title,
  );
});

test("mobile drawer, keyboard controls, reduced motion and narrow layouts remain usable", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("");
  const menu = page.getByRole("button", { name: "Course menu", exact: true });
  await menu.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).not.toBeVisible();
  await expect(menu).toBeFocused();
  await menu.click();
  await page
    .getByRole("dialog")
    .getByRole("link", { name: /Systems, Components/ })
    .click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    lessons[1].title,
  );
  await expect(page.getByRole("dialog")).not.toBeVisible();
  await page.getByRole("button", { name: "Reveal components" }).focus();
  await page.keyboard.press("Enter");
  await expect(
    page.getByRole("region", { name: "Look inside a system boundary" }),
  ).toContainText("Inside the boundary");
  for (const lesson of lessons) {
    await page.goto("#/lesson/" + lesson.id);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      lesson.title,
    );
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
  }
  await page.goto("#/lesson/" + lessons[3].id);
  const first = page.getByRole("radio").first();
  await first.focus();
  await page.keyboard.press("ArrowDown");
  await expect(page.getByRole("radio").nth(1)).toBeChecked();
});

test("editable board source downloads as a valid scene", async ({ page }) => {
  await page.goto("");
  const event = page.waitForEvent("download");
  await page.getByRole("link", { name: "Editable Excalidraw board" }).click();
  const download = await event;
  expect(download.suggestedFilename()).toBe("01-purpose.excalidraw");
  const { readFile } = await import("node:fs/promises");
  expect(
    JSON.parse(await readFile((await download.path())!, "utf8")).type,
  ).toBe("excalidraw");
});
