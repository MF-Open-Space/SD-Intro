import { test, expect, type Page } from "@playwright/test";
import { lessons } from "../../src/lessons/manifest";
const title = (index: number) => lessons[index].title.replace(/^\d+ — /, "");
async function open(page: Page, index: number) {
  await page.goto("#/lesson/" + lessons[index].id);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    title(index),
  );
}

test("all twenty routes expose an activity, original notes, static boards and editable sources", async ({
  page,
  request,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  for (let i = 0; i < 20; i++) {
    await open(page, i);
    await expect(page.locator(".exploration")).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Reset", exact: true }),
    ).toBeVisible();
    await expect(page.locator("#practice details")).not.toHaveAttribute("open");
    await page.locator("#notes > summary").click();
    await expect(page.locator("#notes")).toHaveAttribute("open", "");
    const image = page.locator("#notes .board img");
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth))
      .toBeGreaterThan(0);
    const asset = page.getByRole("link", { name: "Editable Excalidraw board" });
    const response = await request.get((await asset.getAttribute("href"))!);
    expect(response.ok()).toBeTruthy();
    expect((await response.json()).type).toBe("excalidraw");
    await expect(
      page.getByRole("link", { name: "Open the original Markdown" }),
    ).toHaveAttribute(
      "href",
      new RegExp(lessons[i].source.replaceAll(".", "\\.")),
    );
  }
  expect(errors).toEqual([]);
});

const interactions: ((page: Page) => Promise<void>)[] = [
  async (p) => {
    await p.getByRole("button", { name: "Next step", exact: true }).click();
    await expect(p.getByRole("status").first()).toContainText(
      "Make the reasoning visible",
    );
    await p.getByRole("checkbox").check();
    await expect(p.locator(".learning-feedback")).toContainText("shortcut");
  },
  async (p) => {
    await expect(p.locator('[data-label="Application logic"]')).toHaveCount(0);
    await p.getByRole("button", { name: "Next step", exact: true }).click();
    await p.getByRole("button", { name: "Record store", exact: true }).click();
    await expect(p.locator(".learning-feedback")).toContainText(
      "keeping the attendance data",
    );
    for (let i = 0; i < 2; i++)
      await p.getByRole("button", { name: "Next step", exact: true }).click();
    await expect(p.locator('[data-label="Record store"]')).toHaveClass(/green/);
  },
  async (p) => {
    await p.getByRole("button", { name: "Student", exact: true }).click();
    await expect(p.locator(".learning-feedback")).toContainText(
      "Affected stakeholder",
    );
    await expect(p.locator(".diagram-edge")).toHaveClass(/is-dashed/);
  },
  async (p) => {
    await p.getByRole("radio").last().check();
    await p.getByRole("button", { name: "Check reasoning" }).click();
    await expect(p.locator(".learning-feedback")).toContainText(
      "observable evidence",
    );
  },
  async (p) => {
    await p.getByRole("radio").nth(1).check();
    await expect(p.locator(".learning-feedback")).toContainText(
      "Possible problem",
    );
  },
  async (p) => {
    await p.getByRole("button", { name: "Functional", exact: true }).click();
    await p.getByRole("button", { name: "Check classification" }).click();
    await expect(p.locator(".learning-feedback")).toContainText(
      "classification fits",
    );
  },
  async (p) => {
    await p.getByRole("slider").focus();
    await p.keyboard.press("End");
    await expect(p.locator(".learning-feedback")).toContainText(
      "Both options fit",
    );
  },
  async (p) => {
    await p.getByRole("checkbox", { name: "Include grades" }).check();
    await expect(p.locator(".learning-feedback")).toContainText(
      "scope has expanded",
    );
    await p.getByRole("combobox").selectOption("Unavailable");
    await expect(p.locator(".learning-feedback")).toContainText(
      "revisit the connected design",
    );
  },
  async (p) => {
    await p.getByRole("checkbox").check();
    await p.getByRole("button", { name: "Change the screen layout" }).click();
    await expect(p.locator(".learning-feedback")).toContainText(
      "also disrupts reporting",
    );
  },
  async (p) => {
    await p.getByRole("spinbutton", { name: "Students" }).fill("1000");
    await expect(p.locator(".learning-feedback")).toContainText(
      "6,000 records per day · 1,200,000 per year · 600 MB",
    );
  },
  async (p) => {
    await p.getByRole("button", { name: "Review a report" }).click();
    for (let i = 0; i < 2; i++)
      await p.getByRole("button", { name: "Next step", exact: true }).click();
    await expect(p.locator(".learning-feedback")).toContainText(
      "without changing them",
    );
  },
  async (p) => {
    await p.getByRole("button", { name: "Try a screen prototype" }).click();
    await p.getByRole("button", { name: "Inspect the evidence" }).click();
    await expect(p.locator(".learning-feedback")).toContainText(
      "addresses the uncertainty",
    );
  },
  async (p) => {
    await p
      .getByRole("button", { name: "Separate interfaces", exact: true })
      .click();
    await p
      .getByRole("button", { name: "Model a teacher-screen release" })
      .click();
    await expect(p.locator(".learning-feedback")).toContainText(
      "teacher-interface release",
    );
    await expect(p.locator(".diagram-node.is-active")).toHaveCount(1);
  },
  async (p) => {
    await p.getByRole("checkbox").check();
    await p
      .getByRole("button", { name: "Separate interfaces", exact: true })
      .click();
    await expect(p.locator(".learning-feedback")).toContainText(
      "fits this priority",
    );
  },
  async (p) => {
    await p.getByRole("button", { name: "Network unavailable" }).click();
    await expect(p.locator(".learning-feedback")).toContainText(
      "assumption is contradicted",
    );
  },
  async (p) => {
    for (let i = 0; i < 3; i++)
      await p.getByRole("button", { name: "Next step", exact: true }).click();
    await expect(
      p.locator('[data-label="Local pending records"]'),
    ).toBeVisible();
  },
  async (p) => {
    await p.getByRole("button", { name: "Move Problem earlier" }).click();
    for (let i = 0; i < 2; i++)
      await p
        .getByRole("button", { name: "Move Requirements earlier" })
        .click();
    await p.getByRole("button", { name: "Review the walkthrough" }).click();
    await expect(p.locator(".learning-feedback")).toContainText(
      "establishes context",
    );
  },
  async (p) => {
    await p.getByRole("button", { name: "Interaction", exact: true }).click();
    await expect(p.locator(".lifeline")).toHaveCount(3);
    await p.getByRole("button", { name: "Next step", exact: true }).click();
    await expect(p.locator(".learning-feedback")).toContainText(
      "Check permission and input",
    );
  },
  async (p) => {
    for (const check of await p.getByRole("checkbox").all())
      await check.check();
    await p.getByRole("button", { name: "Review the explanation" }).click();
    await expect(p.locator(".learning-feedback")).toContainText(
      "context and consequences",
    );
  },
  async (p) => {
    await p.getByRole("button", { name: "Reveal the gap" }).click();
    await p
      .getByRole("button", { name: "Test allowed and forbidden corrections" })
      .click();
    await expect(p.locator(".learning-feedback")).toContainText(
      "still needs to be carried out",
    );
  },
];
async function visibleModel(page: Page) {
  return page.locator(".exploration").evaluate((element) => ({
    feedback: element.querySelector(".learning-feedback")?.textContent,
    inputs: Array.from(
      element.querySelectorAll<HTMLInputElement | HTMLSelectElement>(
        "input, select",
      ),
    ).map((input) => ({
      value: input.value,
      checked: input instanceof HTMLInputElement ? input.checked : undefined,
    })),
    selected: Array.from(element.querySelectorAll("[aria-pressed]")).map(
      (button) => button.getAttribute("aria-pressed"),
    ),
    scenes: Array.from(element.querySelectorAll('svg[role="img"]')).map((svg) =>
      svg.getAttribute("aria-label"),
    ),
    order: element.querySelector(".walkthrough-order")?.textContent,
  }));
}
for (let i = 0; i < 20; i++)
  test(`lesson ${i + 1}: ${title(i)} responds to input and resets`, async ({
    page,
  }) => {
    await open(page, i);
    const initialModel = await visibleModel(page);
    await interactions[i](page);
    await page.getByRole("button", { name: "Reset", exact: true }).click();
    await expect.poll(() => visibleModel(page)).toEqual(initialModel);
    await expect(page.locator("#practice details")).not.toHaveAttribute("open");
  });

test("dark and light themes, explicit completion and unavailable storage work", async ({
  page,
}) => {
  await open(page, 0);
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByRole("button", { name: "Switch to light theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page
    .getByRole("button", { name: "Mark complete", exact: true })
    .click();
  await page.reload();
  await expect(
    page.getByRole("button", { name: "Mark incomplete" }),
  ).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.getByRole("button", { name: "Mark incomplete" }).click();
  await page.addInitScript(() =>
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new Error("Storage unavailable");
      },
    }),
  );
  await page.reload();
  await page
    .getByRole("button", { name: "Mark complete", exact: true })
    .click();
  await expect(page.getByText(/Progress cannot be saved/)).toBeVisible();
});

test("direct routes, internal Markdown links, notes anchors and refresh remain usable", async ({
  page,
}) => {
  await page.goto("");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(title(0));
  await page
    .locator("#practice")
    .getByRole("link", { name: "Systems, Components and Boundaries" })
    .click();
  await expect(page).toHaveURL(
    /#\/lesson\/01-foundations\/02-systems-and-boundaries$/,
  );
  await page.reload();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(title(1));
  await page
    .getByRole("navigation", { name: "On this lesson" })
    .getByRole("link", { name: "Lesson notes", exact: true })
    .click();
  await expect(page.locator("#notes")).toHaveAttribute("open", "");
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

test("mobile navigation and keyboard input work with reduced motion across the course", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await open(page, 0);
  const menu = page.getByRole("button", { name: "Course menu", exact: true });
  await menu.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await menu.click();
  await page
    .getByRole("dialog")
    .getByRole("link", { name: /Systems, Components/ })
    .click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(title(1));
  await expect(page.getByRole("dialog")).not.toBeVisible();
  await expect(
    page.getByRole("button", { name: "Next step", exact: true }),
  ).toBeInViewport();
  await page.getByRole("button", { name: "Next step", exact: true }).focus();
  await page.keyboard.press("Enter");
  await expect(
    page.getByRole("button", { name: "Next step", exact: true }),
  ).toBeInViewport();
  await expect(page.locator('[data-label="Application logic"]')).toBeVisible();
  for (let i = 0; i < 20; i++) {
    await open(page, i);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  }
  await open(page, 17);
  await page.getByRole("button", { name: "Interaction", exact: true }).click();
  expect(
    await page
      .locator(".diagram-edge.is-active")
      .first()
      .evaluate((e) => getComputedStyle(e).animationName),
  ).toBe("none");
  await page.locator("#practice summary").focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("#practice details")).toHaveAttribute("open", "");
});

test("editable boards download as valid scenes", async ({ page }) => {
  await open(page, 0);
  await page.locator("#notes > summary").click();
  const pending = page.waitForEvent("download");
  await page.getByRole("link", { name: "Editable Excalidraw board" }).click();
  const download = await pending;
  expect(download.suggestedFilename()).toBe("01-purpose.excalidraw");
  const { readFile } = await import("node:fs/promises");
  expect(
    JSON.parse(await readFile((await download.path())!, "utf8")).type,
  ).toBe("excalidraw");
});
