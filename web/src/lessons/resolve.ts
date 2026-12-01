import { lessons } from "./manifest";

export const lessonRoute = (id: string) => `#/lesson/${id}`;
const resources: Record<string, string> = {
  "references.md": "#/references",
  "CONTRIBUTING.md": "#/contributing",
};

export function resolveContentLink(
  source: string,
  href: string,
  base = import.meta.env.BASE_URL,
): string {
  if (/^(https?:|mailto:)/i.test(href)) return href;
  if (/^[a-z][a-z\d+.-]*:/i.test(href) || href.startsWith("//")) return "";
  const url = new URL(href, `https://course.invalid/${source}`);
  const path = decodeURIComponent(url.pathname).slice(1);
  const target = lessons.find((l) => l.source === path);
  const route = target ? lessonRoute(target.id) : resources[path];
  const section = url.hash
    ? `?section=${encodeURIComponent(decodeURIComponent(url.hash.slice(1)))}`
    : "";
  if (route) return route + section;
  if (/\.(svg|excalidraw)$/i.test(path) && !url.search)
    return `${base}course/${path}`;
  return "";
}

export function readRoute(hash: string) {
  const raw = hash.replace(/^#/, "") || `/lesson/${lessons[0].id}`;
  const [path, query = ""] = raw.split("?");
  return { path, section: new URLSearchParams(query).get("section") };
}

export function headingId(text: string) {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .trim()
    .replace(/\s+/g, "-");
}
