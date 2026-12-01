import { readFileSync, existsSync, readdirSync } from "node:fs";
import { dirname, resolve, relative, sep } from "node:path";
import type { Plugin } from "vite";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import { visit } from "unist-util-visit";
import { lessons, type Lesson } from "../src/lessons/manifest.ts";

export function loadCourse(
  root: string,
  manifest: readonly Lesson[] = lessons,
) {
  const content: Record<string, string> = {};
  const assets = new Map<string, Buffer>();
  const sources = new Set([
    ...manifest.map((l) => l.source),
    "references.md",
    "CONTRIBUTING.md",
  ]);
  const actualLessons = readdirSync(root, { withFileTypes: true })
    .filter((d) => d.isDirectory() && /^0[1-5]-/.test(d.name))
    .flatMap((d) =>
      readdirSync(resolve(root, d.name))
        .filter((f) => f.endsWith(".md"))
        .map((f) => `${d.name}/${f}`),
    );
  const ids = new Set<string>();
  if (
    actualLessons.length !== 20 ||
    manifest.length !== 20 ||
    actualLessons.some((p) => !sources.has(p))
  ) {
    throw new Error("Manifest must cover all 20 existing lessons exactly once");
  }
  for (const [index, lesson] of manifest.entries()) {
    if (
      ids.has(lesson.id) ||
      lesson.order !== index + 1 ||
      lesson.source !== `${lesson.id}.md` ||
      lesson.module !== lesson.id.split("/")[0]
    ) {
      throw new Error(`Duplicate, unordered or invalid lesson: ${lesson.id}`);
    }
    if (index && manifest[index - 1].source.localeCompare(lesson.source) >= 0)
      throw new Error("Lessons must follow module and lesson order");
    ids.add(lesson.id);
  }
  for (const source of sources) {
    const file = resolve(root, source);
    if (!existsSync(file)) throw new Error(`Missing source: ${source}`);
    const markdown = readFileSync(file, "utf8");
    const lesson = manifest.find((l) => l.source === source);
    if (lesson && markdown.split("\n")[0] !== `# ${lesson.title}`)
      throw new Error(`Title mismatch: ${source}`);
    content[source] = markdown;
    const tree = unified().use(remarkParse).use(remarkGfm).parse(markdown);
    visit(tree, (node) => {
      if (
        node.type !== "link" &&
        node.type !== "image" &&
        node.type !== "definition"
      )
        return;
      const href = node.url;
      if (/^(https?:|mailto:)/i.test(href)) return;
      if (/^[a-z][a-z\d+.-]*:/i.test(href) || href.startsWith("//"))
        throw new Error(`Unsafe URL in ${source}`);
      const url = new URL(href, `https://course.invalid/${source}`);
      const path = decodeURIComponent(url.pathname).slice(1);
      const target = resolve(root, path);
      if (
        relative(root, target).split(sep).includes("..") ||
        !existsSync(target)
      )
        throw new Error(`Missing or unsafe link: ${source} → ${href}`);
      if (path.endsWith(".md")) {
        if (!sources.has(path)) throw new Error(`Unroutable Markdown: ${path}`);
      } else if (/\.(svg|excalidraw)$/.test(path)) {
        assets.set(`course/${path}`, readFileSync(target));
      } else throw new Error(`Unsupported local asset: ${path}`);
    });
  }
  return { content, assets };
}

export function coursePlugin(root: string): Plugin {
  const virtual = "\0virtual:course-content";
  return {
    name: "course-content",
    resolveId(id) {
      if (id === "virtual:course-content") return virtual;
    },
    load(id) {
      if (id === virtual)
        return `export default ${JSON.stringify(loadCourse(root).content)}`;
    },
    buildStart() {
      const course = loadCourse(root);
      for (const source of Object.keys(course.content))
        this.addWatchFile(resolve(root, source));
    },
    generateBundle() {
      for (const [fileName, source] of loadCourse(root).assets)
        this.emitFile({ type: "asset", fileName, source });
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const pathname = new URL(req.url || "/", "http://localhost").pathname;
        const marker = pathname.indexOf("/course/");
        if (marker < 0) return next();
        const key = decodeURIComponent(pathname.slice(marker + 1));
        const asset = loadCourse(root).assets.get(key);
        if (!asset) return next();
        res.setHeader(
          "Content-Type",
          key.endsWith(".svg") ? "image/svg+xml" : "application/json",
        );
        res.end(asset);
      });
    },
  };
}
