import {
  Children,
  createContext,
  isValidElement,
  useContext,
  useEffect,
  useId,
  useState,
  type ReactNode,
} from "react";
const MarkerContext = createContext("");

export function useCompact() {
  const [compact, setCompact] = useState(
    () =>
      typeof matchMedia === "function" &&
      matchMedia("(max-width: 600px)").matches,
  );
  useEffect(() => {
    if (typeof matchMedia !== "function") return;
    const media = matchMedia("(max-width: 600px)");
    const update = () => setCompact(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return compact;
}

export function Canvas({
  label,
  children,
  height = 380,
  width = 800,
}: {
  label: string;
  children: ReactNode;
  height?: number;
  width?: number;
}) {
  const marker = "arrow-" + useId().replace(/:/g, "");
  return (
    <MarkerContext.Provider value={marker}>
      <div className="learning-canvas">
        <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label}>
          <defs>
            <marker
              id={marker}
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path
                d="M 1 1 L 9 5 L 1 9"
                fill="none"
                stroke="context-stroke"
                strokeWidth="1.6"
              />
            </marker>
          </defs>
          {children}
        </svg>
      </div>
    </MarkerContext.Provider>
  );
}

export function Box({
  x,
  y,
  w = 190,
  h = 76,
  label,
  sub,
  tone = "blue",
  active = false,
  dim = false,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  label: string;
  sub?: string;
  tone?: string;
  active?: boolean;
  dim?: boolean;
}) {
  const lines = label.split("\n").flatMap((part) => {
    const words = part.split(" ");
    const result: string[] = [];
    let line = "";
    for (const word of words) {
      if (line && (line + " " + word).length > Math.floor((w - 24) / 9.3)) {
        result.push(line);
        line = word;
      } else line = (line + " " + word).trim();
    }
    result.push(line);
    return result;
  });
  const firstY = y + h / 2 - (lines.length - 1) * 11.5 - (sub ? 10 : 0) + 6;
  return (
    <g
      className={`diagram-node ${tone} ${active ? "is-active" : ""} ${dim ? "is-dim" : ""}`}
      data-label={label}
    >
      <rect x={x} y={y} width={w} height={h} rx="12" />
      <text x={x + w / 2} y={firstY} textAnchor="middle">
        {lines.map((line, i) => (
          <tspan key={i} x={x + w / 2} dy={i ? 23 : 0}>
            {line}
          </tspan>
        ))}
      </text>
      {sub && (
        <text
          className="diagram-sub"
          x={x + w / 2}
          y={firstY + (lines.length - 1) * 23 + 23}
          textAnchor="middle"
        >
          {sub}
        </text>
      )}
    </g>
  );
}

export function Edge({
  d,
  active = false,
  dashed = false,
  label,
  x,
  y,
}: {
  d: string;
  active?: boolean;
  dashed?: boolean;
  label?: string;
  x?: number;
  y?: number;
}) {
  const marker = useContext(MarkerContext);
  return (
    <g>
      <path
        className={`diagram-edge ${active ? "is-active" : ""} ${dashed ? "is-dashed" : ""}`}
        d={d}
        markerEnd={`url(#${marker})`}
      />
      {label && (
        <text className="edge-label" x={x} y={y} textAnchor="middle">
          {label}
        </text>
      )}
    </g>
  );
}

export function Explore({
  title,
  children,
  reset,
  status,
  step,
  total,
}: {
  title: string;
  children: ReactNode;
  reset: () => void;
  status?: ReactNode;
  step?: number;
  total?: number;
}) {
  const compact = useCompact();
  const childItems = Children.toArray(children);
  const controls = childItems.find(
    (child) => isValidElement(child) && child.type === StepControls,
  );
  return (
    <section className="exploration" aria-label={title}>
      <header className="exploration-header">
        <div>
          <span className="section-label">Interactive lesson</span>
          <h2>{title}</h2>
        </div>
        <button className="text-button" onClick={reset}>
          Reset
        </button>
      </header>
      {step !== undefined && total && (
        <div className="step-track" aria-label={`Step ${step + 1} of ${total}`}>
          <span>
            Step {step + 1} of {total}
          </span>
          <div>
            {Array.from({ length: total }, (_, i) => (
              <span key={i} className={i <= step ? "reached" : ""} />
            ))}
          </div>
        </div>
      )}
      {compact && controls}
      {compact && controls
        ? childItems.filter((child) => child !== controls)
        : children}
      {status && (
        <div
          className="learning-feedback"
          role="status"
          aria-label="Learning feedback"
        >
          {status}
        </div>
      )}
      <p className="model-note">
        A conceptual teaching model. Examples and inputs are illustrative.
      </p>
    </section>
  );
}

export function StepControls({
  step,
  count,
  setStep,
}: {
  step: number;
  count: number;
  setStep: (step: number) => void;
}) {
  return (
    <div className="step-controls">
      <button
        className="secondary-button"
        disabled={step === 0}
        onClick={() => setStep(step - 1)}
      >
        Previous
      </button>
      <span>
        {step === count - 1
          ? "You can revisit any step."
          : "Discover the next part of the concept."}
      </span>
      <button
        className="primary-button"
        disabled={step === count - 1}
        onClick={() => setStep(step + 1)}
      >
        Next step
      </button>
    </div>
  );
}

export function Choices<T extends string>({
  label,
  items,
  selected,
  onSelect,
}: {
  label: string;
  items: readonly T[];
  selected: string | null;
  onSelect: (value: T) => void;
}) {
  return (
    <div className="choice-row" role="group" aria-label={label}>
      {items.map((item) => (
        <button
          className="choice-button"
          key={item}
          aria-pressed={selected === item}
          onClick={() => onSelect(item)}
        >
          {item}
        </button>
      ))}
    </div>
  );
}

export function Chain({
  nodes,
  active = -1,
  label,
}: {
  nodes: { label: string; sub?: string; tone?: string }[];
  active?: number;
  label: string;
}) {
  const compact = useCompact();
  const w = compact ? 360 : 800;
  const h = compact ? nodes.length * 125 + 15 : 240;
  const boxWidth = compact
    ? 260
    : Math.min(220, (740 - (nodes.length - 1) * 40) / nodes.length);
  const gap = compact
    ? 0
    : (740 - nodes.length * boxWidth) / Math.max(1, nodes.length - 1);
  return (
    <Canvas width={w} height={h} label={label}>
      {nodes.map((node, i) => {
        const x = compact ? 50 : 30 + i * (boxWidth + gap);
        const y = compact ? 20 + i * 125 : 80;
        return (
          <g key={i}>
            {i > 0 && (
              <Edge
                d={
                  compact
                    ? `M180 ${y - 49}V${y - 10}`
                    : `M${x - gap} 118H${x - 10}`
                }
                active={active >= i}
              />
            )}
            <Box x={x} y={y} w={boxWidth} {...node} active={active === i} />
          </g>
        );
      })}
    </Canvas>
  );
}
