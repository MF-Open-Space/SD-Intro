import {
  memo,
  useMemo,
  type ReactNode,
  isValidElement,
  lazy,
  Suspense,
  useEffect,
  useRef,
} from "react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import rehypeSanitize from "rehype-sanitize";
import { markdownSchema } from "./markdownSchema";
import { Experience } from "../interactive/Experiences";
import { headingId, resolveContentLink, readRoute } from "../lessons/resolve";
import type { InteractionKey } from "../lessons/manifest";

const MathMarkdown = lazy(() => import("./MathMarkdown"));
function plainText(value: ReactNode): string {
  if (typeof value === "string" || typeof value === "number")
    return String(value);
  if (Array.isArray(value)) return value.map(plainText).join("");
  if (isValidElement<{ children?: ReactNode }>(value))
    return plainText(value.props.children);
  return "";
}

export const LessonRenderer = memo(function LessonRenderer({
  source,
  markdown,
  interaction,
}: {
  source: string;
  markdown: string;
  interaction?: InteractionKey;
}) {
  const container = useRef<HTMLDivElement>(null);
  useEffect(() => {
    container.current
      ?.querySelector<HTMLElement>("h1")
      ?.focus({ preventScroll: true });
    const section = readRoute(window.location.hash).section;
    if (section) document.getElementById(section)?.scrollIntoView();
  }, [source]);
  const components = useMemo(
    () => ({
      h1: ({ children }: { children?: ReactNode }) => (
        <h1 id={headingId(plainText(children))} tabIndex={-1}>
          {children}
        </h1>
      ),
      h2: ({ children }: { children?: ReactNode }) => (
        <>
          {plainText(children) === "Practice" && interaction && (
            <Experience key={source} kind={interaction} />
          )}
          <h2 id={headingId(plainText(children))}>{children}</h2>
        </>
      ),
      h3: ({ children }: { children?: ReactNode }) => (
        <h3 id={headingId(plainText(children))}>{children}</h3>
      ),
      a: ({ href, children }: { href?: string; children?: ReactNode }) => {
        const destination = resolveContentLink(source, href || "");
        return (
          <a
            href={destination || undefined}
            download={
              destination.endsWith(".excalidraw")
                ? destination.split("/").pop()
                : undefined
            }
            rel={/^https?:/.test(destination) ? "noreferrer" : undefined}
          >
            {children}
          </a>
        );
      },
      img: ({ src, alt }: { src?: string; alt?: string }) => {
        const destination = resolveContentLink(source, src || "");
        if (!destination) return <span>{alt || "Image unavailable"}</span>;
        return (
          <span className="board">
            <img
              src={destination}
              alt={alt || "Lesson visual learning board"}
              loading="lazy"
            />
            <a
              className="full-size-link"
              href={destination}
              target="_blank"
              rel="noreferrer"
            >
              View board at full size
            </a>
          </span>
        );
      },
      table: ({ children }: { children?: ReactNode }) => (
        <div
          className="table-scroll"
          tabIndex={0}
          role="region"
          aria-label="Lesson table"
        >
          <table>{children}</table>
        </div>
      ),
    }),
    [source, interaction],
  );
  const plain = (
    <Markdown
      remarkPlugins={[remarkGfm]}
      rehypePlugins={[rehypeRaw, [rehypeSanitize, markdownSchema]]}
      components={components}
    >
      {markdown}
    </Markdown>
  );
  return (
    <div ref={container} className="lesson-content">
      {/(^|[^\\])\$\$?[\s\S]+?\$/.test(markdown) ? (
        <Suspense fallback={plain}>
          <MathMarkdown markdown={markdown} components={components} />
        </Suspense>
      ) : (
        plain
      )}
    </div>
  );
});
