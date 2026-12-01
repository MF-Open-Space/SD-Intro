import { useEffect, useRef, useState, lazy, Suspense } from "react";
import content from "virtual:course-content";
import { lessons } from "./lessons/manifest";
import { lessonRoute, readRoute } from "./lessons/resolve";
import { useProgress } from "./progress";

const modules = [
  ...new Map(lessons.map((l) => [l.module, l.moduleTitle])).entries(),
];
const LessonRenderer = lazy(() =>
  import("./components/LessonRenderer").then((module) => ({
    default: module.LessonRenderer,
  })),
);
const REPO = "https://github.com/MF-Open-Space/SD-Intro";

export default function App() {
  const [hash, setHash] = useState(window.location.hash);
  const route = readRoute(hash);
  const lesson = lessons.find((l) => route.path === `/lesson/${l.id}`);
  const resource =
    route.path === "/references"
      ? { title: "References and further reading", source: "references.md" }
      : route.path === "/contributing"
        ? { title: "Contributing", source: "CONTRIBUTING.md" }
        : null;
  const page = lesson || resource;
  const progress = useProgress();
  const dialog = useRef<HTMLDialogElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const main = useRef<HTMLElement>(null);
  useEffect(() => {
    const change = () => setHash(window.location.hash);
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);
  useEffect(() => {
    document.title = `${page?.title.replace(/^\d+ — /, "") || "Lesson not found"} · System Design`;
    if (dialog.current?.open) dialog.current.close();
    const heading = main.current?.querySelector<HTMLElement>("h1");
    heading?.focus({ preventScroll: true });
    const section = route.section
      ? document.getElementById(route.section)
      : null;
    if (section) section.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [route.path, route.section, page?.title]);
  function navigation(mobile = false) {
    return (
      <>
        <div className="nav-heading">
          <p className="eyebrow">The course</p>
          <p className="course-count">5 modules · 20 lessons</p>
          <p className="course-count">
            {progress.completed.length} of 20 completed
          </p>
        </div>
        <nav
          aria-label={mobile ? "Mobile course navigation" : "Course navigation"}
        >
          {modules.map(([id, title]) => (
            <details className="module" key={id} open>
              <summary>
                <span className="module-number">{id.slice(0, 2)}</span>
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
                          className="lesson-marker"
                          aria-label={
                            progress.completed.includes(l.id)
                              ? "Completed"
                              : undefined
                          }
                        >
                          {progress.completed.includes(l.id) ? (
                            <svg viewBox="0 0 16 16" aria-hidden="true">
                              <path d="m3 8 3 3 7-7" />
                            </svg>
                          ) : (
                            String(l.order).padStart(2, "0")
                          )}
                        </span>
                        <span>{l.title.replace(/^\d+ — /, "")}</span>
                      </a>
                    </li>
                  ))}
              </ol>
            </details>
          ))}
        </nav>
        <div className="sidebar-resources">
          <a href="#/references">References</a>
          <a href="#/contributing">Contributing</a>
          <a href={REPO}>View repository</a>
        </div>
      </>
    );
  }
  const index = lesson ? lessons.findIndex((l) => l.id === lesson.id) : -1;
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
          <span className="brand-mark" aria-hidden="true">
            SD
          </span>
          <span>
            Introduction to
            <br />
            <strong>System Design</strong>
          </span>
        </a>
        <div className="header-links">
          <a href="https://github.com/MF-Open-Space/ETF">ET Framework</a>
          <a href={REPO}>GitHub</a>
        </div>
        <button
          ref={menuButton}
          className="button mobile-menu"
          onClick={() => dialog.current?.showModal()}
        >
          Course menu
        </button>
      </header>
      <div className="app-layout">
        <aside className="desktop-sidebar">{navigation()}</aside>
        <dialog
          ref={dialog}
          className="mobile-drawer"
          aria-label="Course menu"
          onClose={() => menuButton.current?.focus()}
          onClick={(e) => {
            if (e.target === dialog.current) dialog.current.close();
          }}
        >
          <div className="drawer-header">
            <strong>Course navigation</strong>
            <button className="button" onClick={() => dialog.current?.close()}>
              Close menu
            </button>
          </div>
          {navigation(true)}
        </dialog>
        <div className="reading-area">
          <div className="reading-topline">
            <p>
              {lesson ? (
                <>
                  <span>Module {lesson.module.slice(0, 2)}</span> /{" "}
                  {lesson.moduleTitle}
                </>
              ) : (
                "Course resources"
              )}
            </p>
            <span className="local-label">Free to learn · No account</span>
          </div>
          <main id="main-content" ref={main} tabIndex={-1}>
            {page ? (
              <Suspense fallback={<p role="status">Loading lesson…</p>}>
                <LessonRenderer
                  key={page.source}
                  source={page.source}
                  markdown={content[page.source]}
                  interaction={lesson?.interaction}
                />
              </Suspense>
            ) : (
              <div className="not-found">
                <h1 tabIndex={-1}>Lesson not found</h1>
                <p>This link does not match a lesson in the course.</p>
                <a href={lessonRoute(lessons[0].id)}>Go to the first lesson</a>
              </div>
            )}
            {lesson && (
              <section className="completion" aria-label="Lesson completion">
                <div>
                  <strong>Your progress, your pace</strong>
                  <p>
                    Mark this lesson when you’re ready. You can change it later.
                  </p>
                </div>
                <button
                  className={`button ${progress.completed.includes(lesson.id) ? "button-complete" : "button-primary"}`}
                  aria-pressed={progress.completed.includes(lesson.id)}
                  onClick={() => progress.toggle(lesson.id)}
                >
                  {progress.completed.includes(lesson.id)
                    ? "Mark incomplete"
                    : "Mark complete"}
                </button>
              </section>
            )}
            {lesson && (
              <nav
                className="lesson-pagination"
                aria-label="Previous and next lessons"
              >
                {index > 0 ? (
                  <a href={lessonRoute(lessons[index - 1].id)}>
                    <span>Previous lesson</span>
                    <strong>
                      {lessons[index - 1].title.replace(/^\d+ — /, "")}
                    </strong>
                  </a>
                ) : (
                  <div />
                )}{" "}
                {index < lessons.length - 1 ? (
                  <a href={lessonRoute(lessons[index + 1].id)}>
                    <span>Next lesson</span>
                    <strong>
                      {lessons[index + 1].title.replace(/^\d+ — /, "")}
                    </strong>
                  </a>
                ) : (
                  <a href="#/references">
                    <span>Continue learning</span>
                    <strong>References and further reading</strong>
                  </a>
                )}
              </nav>
            )}
          </main>
          <footer className="course-footer">
            <p role="status">
              {progress.completed.length} of 20 lessons completed
            </p>
            <progress
              max="20"
              value={progress.completed.length}
              aria-label="Course completion"
            />
            <p>
              {progress.persistent
                ? "Progress is saved only in this browser."
                : "Progress cannot be saved in this browser. You can keep reading; completion will last for this visit."}
            </p>
            <p>
              <a href="#/contributing">Help improve the course</a> ·{" "}
              <a href={REPO}>Read the source</a>
            </p>
          </footer>
        </div>
      </div>
    </>
  );
}
