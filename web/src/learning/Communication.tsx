import { useState } from "react";
import {
  Box,
  Canvas,
  Chain,
  Choices,
  Edge,
  Explore,
  StepControls,
  useCompact,
} from "./Canvas";

const walkthroughItems = [
  {
    label: "Problem",
    description:
      "Teachers need to record attendance; administrators need to review it.",
  },
  {
    label: "Requirements",
    description: "Save records and restrict corrections to authorized staff.",
  },
  {
    label: "Structure",
    description:
      "One application provides both screens and uses a record store.",
  },
  {
    label: "Behavior",
    description:
      "A teacher submits attendance; the application checks, saves and confirms.",
  },
  {
    label: "Decisions",
    description:
      "One application simplifies maintenance. Classroom connectivity still needs confirmation.",
  },
];
export function Walkthrough() {
  const [order, setOrder] = useState([2, 0, 3, 1, 4]);
  const [checked, setChecked] = useState(false);
  function move(index: number, direction: number) {
    const next = [...order];
    [next[index], next[index + direction]] = [
      next[index + direction],
      next[index],
    ];
    setOrder(next);
    setChecked(false);
  }
  return (
    <Explore
      title="Build an explanation another person can follow"
      reset={() => {
        setOrder([2, 0, 3, 1, 4]);
        setChecked(false);
      }}
      status={
        checked ? (
          <>
            <strong>
              {order.every((value, index) => value === index)
                ? "This order establishes context before details."
                : "Try starting with the need and requirements."}
            </strong>
            <p>
              A useful walkthrough moves from the problem to requirements,
              structure and behavior, then explains the decisions and open
              questions. This is a helpful structure, not a universal script.
            </p>
          </>
        ) : (
          <p>
            Reorder the explanation. Help the listener understand why the system
            exists before showing its internal structure.
          </p>
        )
      }
    >
      <ol className="reorder-list">
        {order.map((item, index) => (
          <li key={item}>
            <span className="order-number">{index + 1}</span>
            <div>
              <strong>{walkthroughItems[item].label}</strong>
              <p>{walkthroughItems[item].description}</p>
            </div>
            <div className="reorder-controls">
              <button
                aria-label={`Move ${walkthroughItems[item].label} earlier`}
                disabled={index === 0}
                onClick={() => move(index, -1)}
              >
                Earlier
              </button>
              <button
                aria-label={`Move ${walkthroughItems[item].label} later`}
                disabled={index === 4}
                onClick={() => move(index, 1)}
              >
                Later
              </button>
            </div>
          </li>
        ))}
      </ol>
      <div className="walkthrough-order" aria-label="Current walkthrough order">
        {order.map((item, i) => (
          <span key={item}>
            {i + 1}. {walkthroughItems[item].label}
          </span>
        ))}
      </div>
      <div className="activity-controls">
        <button className="primary-button" onClick={() => setChecked(true)}>
          Review the walkthrough
        </button>
      </div>
    </Explore>
  );
}

const messages = [
  "Submit attendance",
  "Check permission and input",
  "Save the record",
  "Confirm after a successful save",
];
export function Views() {
  const [view, setView] = useState("Structure");
  const [step, setStep] = useState(0);
  const compact = useCompact();
  return (
    <Explore
      title="Ask a different question. Use a different view."
      reset={() => {
        setView("Structure");
        setStep(0);
      }}
      status={
        <>
          <strong>
            {view === "Structure"
              ? "What are the main parts?"
              : `What happens next? ${messages[step]}.`}
          </strong>
          <p>
            {view === "Structure"
              ? "A structural view shows the application, the record store and their relationship. It does not tell you the order of an operation."
              : "An interaction view follows one operation over time. This shows the successful path; rejection and storage failures are other outcomes to consider."}
          </p>
        </>
      }
    >
      <Choices
        label="Architecture view"
        items={["Structure", "Interaction"]}
        selected={view}
        onSelect={(v) => {
          setView(v);
          setStep(0);
        }}
      />
      {view === "Structure" ? (
        <Chain
          label="Teacher interacts with an application that uses a record store"
          active={-1}
          nodes={[
            { label: "Teacher", sub: "Outside the software", tone: "amber" },
            { label: "Application", sub: "Handles attendance" },
            { label: "Record store", sub: "Keeps records", tone: "green" },
          ]}
        />
      ) : (
        <Canvas
          width={compact ? 360 : 800}
          height={390}
          label={`Interaction step ${step + 1}: ${messages[step]}`}
        >
          {(compact ? [55, 180, 305] : [100, 400, 700]).map((x, i) => (
            <g key={i}>
              <text className="sequence-label" x={x} y="35" textAnchor="middle">
                {
                  [
                    "Teacher",
                    "Application",
                    compact ? "Store" : "Record store",
                  ][i]
                }
              </text>
              <path className="lifeline" d={`M${x} 55V355`} />
            </g>
          ))}
          <Edge
            d={compact ? "M55 90H175" : "M100 90H390"}
            active={step === 0}
            label={compact ? "Submit" : "Submit attendance"}
            x={compact ? 117 : 245}
            y={78}
          />
          <Box
            x={compact ? 115 : 300}
            y={125}
            w={compact ? 130 : 200}
            h={57}
            label={compact ? "Check request" : "Permission and input"}
            active={step === 1}
          />
          <Edge
            d={compact ? "M180 225H300" : "M400 225H690"}
            active={step === 2}
            label="Save record"
            x={compact ? 240 : 550}
            y={211}
          />
          <Edge
            d={compact ? "M305 278H185" : "M700 278H410"}
            active={step === 3}
            label={compact ? "Saved" : "Save succeeded"}
            x={compact ? 245 : 550}
            y={265}
          />
          <Edge
            d={compact ? "M180 330H60" : "M400 330H110"}
            active={step === 3}
            label="Confirm"
            x={compact ? 117 : 250}
            y={318}
          />
        </Canvas>
      )}
      {view === "Interaction" && (
        <StepControls step={step} count={4} setStep={setStep} />
      )}
    </Explore>
  );
}

const decisionParts = [
  {
    label: "Context",
    text: "A small school maintenance team needs teacher and administrator screens.",
  },
  {
    label: "Reason",
    text: "One application reduces deployment and maintenance work; independent interface releases are not required.",
  },
  {
    label: "Alternative",
    text: "Separate interfaces sharing a backend allow independent releases but add coordination work.",
  },
  {
    label: "Limitation",
    text: "Connected recording assumes network access. Revisit the design if offline recording becomes mandatory.",
  },
];
export function Rationale() {
  const [included, setIncluded] = useState<string[]>([]);
  const [reviewed, setReviewed] = useState(false);
  const compact = useCompact();
  return (
    <Explore
      title="Turn a choice into an explainable decision"
      reset={() => {
        setIncluded([]);
        setReviewed(false);
      }}
      status={
        reviewed ? (
          <>
            <strong>
              {included.length === 4
                ? "The choice now has context and consequences."
                : "The explanation still leaves questions."}
            </strong>
            <p>
              {included.length === 4
                ? "A reviewer can see what was chosen, why it fits, the alternative and when to reconsider it."
                : `Add ${decisionParts
                    .filter((p) => !included.includes(p.label))
                    .map((p) => p.label.toLowerCase())
                    .join(", ")} so the reviewer can assess the reasoning.`}
            </p>
          </>
        ) : (
          <p>
            “Use one web application” names a choice. Add the information
            another engineer would need to evaluate it.
          </p>
        )
      }
    >
      <div className="toggle-list">
        {decisionParts.map((part) => (
          <label key={part.label}>
            <input
              type="checkbox"
              checked={included.includes(part.label)}
              onChange={() => {
                setIncluded((v) =>
                  v.includes(part.label)
                    ? v.filter((x) => x !== part.label)
                    : [...v, part.label],
                );
                setReviewed(false);
              }}
            />{" "}
            Include {part.label.toLowerCase()}
          </label>
        ))}
      </div>
      <Canvas
        width={compact ? 360 : 800}
        height={compact ? 440 : 350}
        label={`Decision explanation includes ${included.length ? included.join(", ") : "only the chosen structure"}`}
      >
        <Box
          x={compact ? 45 : 250}
          y={compact ? 15 : 130}
          w={compact ? 270 : 300}
          label="One web application"
          sub="The choice"
          active
        />
        {decisionParts.map((part, i) => {
          const x = compact ? 20 + (i % 2) * 165 : i % 2 ? 600 : 20;
          const y = compact ? 155 + Math.floor(i / 2) * 110 : i < 2 ? 40 : 245;
          return (
            <g key={part.label}>
              {!compact && (
                <Edge
                  d={`M${i % 2 ? 600 : 200} ${y + 33}L${i % 2 ? 550 : 250} 168`}
                  active={included.includes(part.label)}
                  dashed={!included.includes(part.label)}
                />
              )}
              <Box
                x={x}
                y={y}
                w={compact ? 155 : 180}
                h={66}
                label={part.label}
                tone={included.includes(part.label) ? "green" : "blue"}
                dim={!included.includes(part.label)}
              />
            </g>
          );
        })}
      </Canvas>
      <div className="decision-note">
        <h3>Decision note</h3>
        <p>
          <strong>Choice:</strong> One web application with teacher and
          administrator screens.
        </p>
        {decisionParts
          .filter((p) => included.includes(p.label))
          .map((part) => (
            <p key={part.label}>
              <strong>{part.label}:</strong> {part.text}
            </p>
          ))}
      </div>
      <div className="activity-controls">
        <button className="primary-button" onClick={() => setReviewed(true)}>
          Review the explanation
        </button>
      </div>
    </Explore>
  );
}

const reviews = [
  {
    expectation: "Only authorized staff can correct records",
    gap: "The proposal does not show where correction permissions are checked.",
    evidence: "Test allowed and forbidden corrections",
    weak: "Ask an agent to confirm the design",
    part: "Permission check",
  },
  {
    expectation: "Saved records remain available",
    gap: "A success response alone does not establish that the record was kept.",
    evidence: "Save and reopen the record",
    weak: "Only check that a success message appears",
    part: "Record persistence",
  },
  {
    expectation: "Recording takes less effort",
    gap: "An attractive screen alone does not show that teachers spend less effort.",
    evidence: "Observe teachers using the workflow",
    weak: "Count the number of screens",
    part: "Outcome validation",
  },
];
export function Review() {
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [evidence, setEvidence] = useState<string | null>(null);
  const item = reviews[index];
  return (
    <Explore
      title="Challenge the claim. Choose the evidence."
      reset={() => {
        setIndex(0);
        setRevealed(false);
        setEvidence(null);
      }}
      status={
        <>
          <strong>
            {revealed
              ? "A gap in the proposal"
              : "A design claim is not a result"}
          </strong>
          <p>
            {revealed
              ? item.gap
              : "Inspect the claim, reveal the gap, and choose what would actually help assess it."}
          </p>
          {evidence && (
            <p
              className={
                evidence === item.evidence ? "success-text" : "warning-text"
              }
            >
              {evidence === item.evidence
                ? "That check addresses the expectation. It still needs to be carried out and its observations assessed."
                : "That is insufficient evidence for this claim. Match the check to the actual expectation."}
            </p>
          )}
        </>
      }
    >
      <label className="select-control">
        Expectation to review
        <select
          value={index}
          onChange={(e) => {
            setIndex(Number(e.target.value));
            setRevealed(false);
            setEvidence(null);
          }}
        >
          {reviews.map((review, i) => (
            <option key={review.expectation} value={i}>
              {review.expectation}
            </option>
          ))}
        </select>
      </label>
      <Chain
        label={
          revealed
            ? `${item.part} needs further evidence`
            : "A proposed design needs review and evidence"
        }
        active={revealed ? 1 : 0}
        nodes={[
          { label: "A proposed design", sub: "A claim, not a measured result" },
          {
            label: item.part,
            sub: revealed ? "Evidence is missing" : "What would you ask?",
            tone: "amber",
          },
          {
            label:
              evidence === item.evidence
                ? "A suitable planned check"
                : "Plan a suitable check",
            sub: "Run it before claiming success",
            tone: evidence === item.evidence ? "green" : "blue",
          },
        ]}
      />
      <div className="activity-controls">
        <button className="primary-button" onClick={() => setRevealed(true)}>
          Reveal the gap
        </button>
      </div>
      {revealed && (
        <Choices
          label="Choose evidence for the claim"
          items={[item.weak, item.evidence]}
          selected={evidence}
          onSelect={setEvidence}
        />
      )}
    </Explore>
  );
}
