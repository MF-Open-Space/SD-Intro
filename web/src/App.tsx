import { useEffect, useRef, useState, lazy, Suspense } from "react";
import content from "virtual:course-content";
import { lessons } from "./lessons/manifest";
import { lessonRoute, readRoute } from "./lessons/resolve";
import { useProgress } from "./progress";
import { LessonActivity, hasActivity } from "./learning/registry";

const Markdown = lazy(() =>
  import("./components/LessonRenderer").then((m) => ({
    default: m.LessonRenderer,
  })),
);
const modules = [
  ...new Map(lessons.map((l) => [l.module, l.moduleTitle])).entries(),
];
const repository = "https://github.com/MF-Open-Space/SD-Intro";
const displayTitle = (title: string) => title.replace(/^\d+ — /, "");

function Brand() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path
        d="m16 3 11 6v13l-11 7-11-7V9Z M5 9l11 7 11-7M16 16v13M16 3v13M5 22l11-6 11 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function ThemeIcon({ light }: { light: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {light ? (
        <path d="M20 15.5A8.5 8.5 0 0 1 8.5 4a8.5 8.5 0 1 0 11.5 11.5Z" />
      ) : (
        <>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 1v3m0 16v3M1 12h3m16 0h3M4.2 4.2l2.1 2.1m11.4 11.4 2.1 2.1M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" />
        </>
      )}
    </svg>
  );
}

export default function App() {
  const [hash, setHash] = useState(location.hash);
  const [light, setLight] = useState(() => {
    try {
      return localStorage.getItem("sd-intro:theme:v2") === "light";
    } catch {
      return false;
    }
  });
  const [notesOpen, setNotesOpen] = useState(false);
  const { path, section } = readRoute(hash);
  const lesson = lessons.find((l) => path === "/lesson/" + l.id);
  const resource =
    path === "/references"
      ? { source: "references.md", title: "References and further reading" }
      : path === "/contributing"
        ? { source: "CONTRIBUTING.md", title: "Contributing" }
        : null;
  const progress = useProgress();
  const drawer = useRef<HTMLDialogElement>(null);
  const menu = useRef<HTMLButtonElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const main = useRef<HTMLElement>(null);
  useEffect(() => {
    const update = () => setHash(location.hash);
    addEventListener("hashchange", update);
    return () => removeEventListener("hashchange", update);
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = light ? "light" : "dark";
    try {
      localStorage.setItem("sd-intro:theme:v2", light ? "light" : "dark");
    } catch {
      /* Reading and interactions remain available without storage. */
    }
  }, [light]);
  useEffect(() => {
    setNotesOpen(false);
    if (drawer.current?.open) drawer.current.close();
    heading.current?.focus({ preventScroll: true });
    document.title = `${lesson ? displayTitle(lesson.title) : resource?.title || "Lesson not found"} · System Design`;
    if (!section) window.scrollTo(0, 0);
  }, [path]);
  useEffect(() => {
    if (!section) return;
    if (section === "notes") setNotesOpen(true);
    requestAnimationFrame(() =>
      document.getElementById(section)?.scrollIntoView({ behavior: "instant" }),
    );
  }, [path, section]);
  function navigation(mobile = false) {
    return (
      <>
        <div className="course-progress">
          <span>Your course</span>
          <strong>{progress.completed.length} / 20</strong>
          <progress
            value={progress.completed.length}
            max={20}
            aria-label="Course completion"
          />
        </div>
        <nav
          aria-label={mobile ? "Mobile course navigation" : "Course navigation"}
        >
          {modules.map(([id, title]) => (
            <details className="module" key={id} open={id === lesson?.module}>
              <summary>
                <span>{id.slice(0, 2)}</span>
                {title}
              </summary>
              <ol>
                {lessons
                  .filter((l) => l.module === id)
                  .map((l) => (
                    <li key={l.id}>
                      <a
                        href={lessonRoute(l.id)}
                        aria-current={lesson?.id === l.id ? "page" : undefined}
                      >
                        <span
                          className={`lesson-number ${progress.completed.includes(l.id) ? "done" : ""}`}
                        >
                          {progress.completed.includes(l.id) ? (
                            <svg viewBox="0 0 16 16" aria-label="Completed">
                              <path d="m3 8 3 3 7-7" />
                            </svg>
                          ) : (
                            l.title.slice(0, 2)
                          )}
                        </span>
                        {displayTitle(l.title)}
                      </a>
                    </li>
                  ))}
              </ol>
            </details>
          ))}
        </nav>
        <div className="nav-resources">
          <a href="#/references">References</a>
          <a href="#/contributing">Contributing</a>
          <a href={repository}>Markdown & editable boards</a>
          <a href="https://github.com/MF-Open-Space/ETF">ET Framework</a>
        </div>
      </>
    );
  }
  const index = lesson ? lessons.findIndex((l) => l.id === lesson.id) : -1;
  const source = lesson ? content[lesson.source] : "";
  const objective =
    source.match(/^\*\*Learning objective:\*\* (.+)$/m)?.[1] || "";
  const withoutHeading = source
    .replace(/^# [^\n]+\n+/, "")
    .replace(/^\*\*Learning objective:\*\* [^\n]+\n+/m, "");
  const practiceAt = withoutHeading.indexOf("## Practice");
  const notes =
    practiceAt < 0 ? withoutHeading : withoutHeading.slice(0, practiceAt);
  const practice = practiceAt < 0 ? "" : withoutHeading.slice(practiceAt);
  return (
    <>
      <a
        className="skip-link"
        href="#main-content"
        onClick={(e) => {
          e.preventDefault();
          main.current?.focus();
        }}
      >
        Skip to lesson
      </a>
      <header className="site-header">
        <a className="brand" href={lessonRoute(lessons[0].id)}>
          <Brand />
          <span>
            System Design
            <span className="brand-caption">Introduction to system design</span>
          </span>
        </a>
        <div className="header-actions">
          <a className="source-link" href={repository}>
            Source
          </a>
          <button
            className="icon-button"
            aria-label={
              light ? "Switch to dark theme" : "Switch to light theme"
            }
            onClick={() => setLight((v) => !v)}
          >
            <ThemeIcon light={light} />
          </button>
          <button
            className="menu-button"
            ref={menu}
            onClick={() => drawer.current?.showModal()}
          >
            Course menu
          </button>
        </div>
      </header>
      <div className="platform">
        <aside className="sidebar">{navigation()}</aside>
        <dialog
          className="course-drawer"
          aria-label="Course menu"
          ref={drawer}
          onClose={() => menu.current?.focus()}
        >
          <div className="drawer-heading">
            <strong>System Design</strong>
            <button
              className="text-button"
              onClick={() => drawer.current?.close()}
            >
              Close menu
            </button>
          </div>
          {navigation(true)}
        </dialog>
        <main
          id="main-content"
          tabIndex={-1}
          ref={main}
          className="lesson-page"
        >
          {lesson ? (
            <>
              <div className="lesson-meta">
                <span>
                  Module {lesson.module.slice(0, 2)} / Lesson{" "}
                  {lesson.title.slice(0, 2)}
                </span>
                <button
                  className="completion-toggle"
                  aria-pressed={progress.completed.includes(lesson.id)}
                  onClick={() => progress.toggle(lesson.id)}
                >
                  {progress.completed.includes(lesson.id)
                    ? "Mark incomplete"
                    : "Mark complete"}
                </button>
              </div>
              <h1 tabIndex={-1} ref={heading}>
                {displayTitle(lesson.title)}
              </h1>
              <p className="lesson-objective">{objective}</p>
              <nav className="lesson-sections" aria-label="On this lesson">
                {hasActivity(lesson.id) && (
                  <a href={lessonRoute(lesson.id) + "?section=explore"}>
                    Explore the concept
                  </a>
                )}
                <a href={lessonRoute(lesson.id) + "?section=notes"}>
                  Lesson notes
                </a>
                <a href={lessonRoute(lesson.id) + "?section=practice"}>
                  Practice
                </a>
              </nav>
              {hasActivity(lesson.id) && (
                <div id="explore">
                  <LessonActivity key={lesson.id} id={lesson.id} />
                </div>
              )}
              <details
                id="notes"
                className="notebook"
                open={notesOpen}
                onToggle={(e) => setNotesOpen(e.currentTarget.open)}
              >
                <summary>
                  <span>Lesson notes & static board</span>
                  <span className="notes-hint">Original course content</span>
                </summary>
                <Suspense fallback={<p>Loading notes…</p>}>
                  <Markdown source={lesson.source} markdown={notes} />
                </Suspense>
                <a
                  className="source-note-link"
                  href={`${repository}/blob/main/${lesson.source}`}
                >
                  Open the original Markdown
                </a>
              </details>
              <section id="practice" className="practice-section">
                <Suspense fallback={<p>Loading exercise…</p>}>
                  <Markdown source={lesson.source} markdown={practice} />
                </Suspense>
              </section>
              <div className="lesson-footer">
                <p role="status">
                  {progress.completed.length} of 20 lessons completed
                </p>
                <p>
                  {progress.persistent
                    ? "Progress stays in this browser. No account required."
                    : "Progress cannot be saved in this browser. Completion lasts for this visit."}
                </p>
                <nav
                  className="pagination"
                  aria-label="Previous and next lessons"
                >
                  {index > 0 ? (
                    <a href={lessonRoute(lessons[index - 1].id)}>
                      <span>Previous</span>
                      <strong>{displayTitle(lessons[index - 1].title)}</strong>
                    </a>
                  ) : (
                    <div />
                  )}
                  {index < 19 ? (
                    <a href={lessonRoute(lessons[index + 1].id)}>
                      <span>Next lesson</span>
                      <strong>{displayTitle(lessons[index + 1].title)}</strong>
                    </a>
                  ) : (
                    <a href="#/references">
                      <span>Continue learning</span>
                      <strong>References</strong>
                    </a>
                  )}
                </nav>
              </div>
            </>
          ) : resource ? (
            <Suspense fallback={<p>Loading resource…</p>}>
              <Markdown
                source={resource.source}
                markdown={content[resource.source]}
              />
            </Suspense>
          ) : (
            <>
              <h1 tabIndex={-1} ref={heading}>
                Lesson not found
              </h1>
              <p>This link does not match a course lesson.</p>
              <a href={lessonRoute(lessons[0].id)}>Go to the first lesson</a>
            </>
          )}
        </main>
      </div>
    </>
  );
}
