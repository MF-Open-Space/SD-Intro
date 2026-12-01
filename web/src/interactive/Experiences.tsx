import { useState, type ReactNode } from "react";
import type { InteractionKey } from "../lessons/manifest";

function Frame({
  title,
  children,
  reset,
}: {
  title: string;
  children: ReactNode;
  reset: () => void;
}) {
  return (
    <section className="experience" aria-label={title}>
      <div className="experience-heading">
        <div>
          <p className="eyebrow">Try the concept</p>
          <h2>{title}</h2>
        </div>
        <button className="button button-quiet" onClick={reset}>
          Reset
        </button>
      </div>
      {children}
      <p className="experience-note">
        A conceptual example using the course’s connected attendance
        application.
      </p>
    </section>
  );
}

const purposeSteps = [
  {
    title: "Understand the need",
    text: "Teachers use paper attendance sheets. First, ask who records attendance and who needs to review the records. A mobile app is a possible solution, not the need itself.",
  },
  {
    title: "Reason about the design",
    text: "Decide how the teacher’s screen, attendance application and record store will work together. Explain the responsibilities before choosing a language or database.",
  },
  {
    title: "Implement the decisions",
    text: "Write the software that realizes the design. Check what it does and revisit decisions when implementation reveals new information.",
  },
];

function Purpose() {
  const [step, setStep] = useState(0);
  const [compare, setCompare] = useState(false);
  return (
    <Frame
      title="From a need to working software"
      reset={() => {
        setStep(0);
        setCompare(false);
      }}
    >
      <ol className="step-path">
        {["Need", "Design", "Implementation"].map((label, index) => (
          <li key={label} aria-current={step === index ? "step" : undefined}>
            <span>{index + 1}</span>
            {label}
          </li>
        ))}
      </ol>
      <div className="state-description" role="status">
        <strong>{purposeSteps[step].title}</strong>
        <p>{purposeSteps[step].text}</p>
      </div>
      <div className="controls">
        <button
          className="button"
          disabled={step === 0}
          onClick={() => setStep((s) => s - 1)}
        >
          Previous step
        </button>
        <button
          className="button button-primary"
          disabled={step === 2}
          onClick={() => setStep((s) => s + 1)}
        >
          Next step
        </button>
      </div>
      <label className="check-control">
        <input
          type="checkbox"
          checked={compare}
          onChange={(e) => setCompare(e.target.checked)}
        />{" "}
        Compare two approaches
      </label>
      {compare && (
        <div className="comparison">
          <div className="panel panel-amber">
            <h3>Premature solution</h3>
            <p>“Choose a mobile framework and start building.”</p>
            <p>The team has selected a tool before checking the need.</p>
          </div>
          <div className="panel panel-green">
            <h3>Reasoned approach</h3>
            <p>
              “Find out how teachers record attendance and what administrators
              need.”
            </p>
            <p>The design follows the problem. Tools serve the design.</p>
          </div>
        </div>
      )}
    </Frame>
  );
}

const boundaryStates = [
  "Black-box view: teachers submit attendance and administrators review it. The software boundary tells us what the application is responsible for, without exposing its internals.",
  "Inside the boundary: the application handles attendance operations and checks requests. The record store keeps the data. Teachers and administrators remain outside the software.",
  "A teacher submits a class attendance record through the screen. The request enters the application; it has not yet been saved.",
  "The application checks permission and input before asking the record store to save the attendance record.",
  "After the store reports a successful save, the application confirms the result to the teacher. This illustrates the successful path, not every possible outcome.",
];

function Boundaries() {
  const [step, setStep] = useState(0);
  return (
    <Frame title="Look inside a system boundary" reset={() => setStep(0)}>
      <div
        className="interactive-diagram"
        tabIndex={0}
        role="region"
        aria-label="System diagram; scroll horizontally on small screens"
      >
        <svg
          viewBox="0 0 720 280"
          role="img"
          aria-label={
            step === 0
              ? "Teacher outside a black-box attendance system"
              : "Teacher outside the boundary; application and record store inside"
          }
        >
          <rect
            x="240"
            y="30"
            width="450"
            height="220"
            rx="16"
            fill="#f7fafc"
            stroke="#245a91"
            strokeDasharray="6 5"
            strokeWidth="2"
          />
          <text x="265" y="60" className="svg-label">
            Attendance software boundary
          </text>
          <rect
            x="20"
            y="110"
            width="150"
            height="70"
            rx="10"
            fill="#fff4df"
            stroke="#985c16"
          />
          <text x="95" y="151" textAnchor="middle">
            Teacher
          </text>
          <path
            d="M170 145H275"
            stroke={step >= 2 ? "#276749" : "#52657a"}
            strokeWidth={step >= 2 ? 4 : 2}
          />
          <text x="185" y="123" className="svg-small">
            Submit
          </text>
          {step === 0 ? (
            <>
              <rect
                x="285"
                y="100"
                width="350"
                height="90"
                rx="10"
                fill="#edf4fc"
                stroke="#245a91"
              />
              <text x="460" y="152" textAnchor="middle">
                Attendance system
              </text>
            </>
          ) : (
            <>
              <rect
                x="275"
                y="105"
                width="175"
                height="80"
                rx="10"
                fill={step >= 2 ? "#ecf7ee" : "#edf4fc"}
                stroke="#245a91"
              />
              <text x="362" y="150" textAnchor="middle">
                Application
              </text>
              <path
                d="M450 145H510"
                stroke={step >= 3 ? "#276749" : "#52657a"}
                strokeWidth={step >= 3 ? 4 : 2}
              />
              <rect
                x="510"
                y="105"
                width="150"
                height="80"
                rx="10"
                fill={step === 4 ? "#ecf7ee" : "#edf4fc"}
                stroke="#245a91"
              />
              <text x="585" y="150" textAnchor="middle">
                Record store
              </text>
              {step === 4 && (
                <>
                  <path
                    d="M585 190V218H95V185"
                    fill="none"
                    stroke="#276749"
                    strokeWidth="2"
                  />
                  <text x="320" y="240" className="svg-small">
                    Confirmation after saving
                  </text>
                </>
              )}
            </>
          )}
        </svg>
      </div>
      <div className="state-description" role="status">
        <p>{boundaryStates[step]}</p>
      </div>
      <div className="controls">
        <button
          className="button"
          disabled={step === 0}
          onClick={() => setStep((s) => s - 1)}
        >
          Previous step
        </button>
        <button
          className="button button-primary"
          disabled={step === 4}
          onClick={() => setStep((s) => s + 1)}
        >
          {step === 0
            ? "Reveal components"
            : step === 1
              ? "Submit attendance"
              : step === 2
                ? "Check the request"
                : step === 3
                  ? "Save and confirm"
                  : "Submission complete"}
        </button>
      </div>
    </Frame>
  );
}

const stakeholders = {
  Teacher: {
    relation: "A user who interacts with the software",
    need: "Record attendance quickly.",
    explanation:
      "The teacher uses the recording screen. This interaction makes the teacher both a stakeholder and a user. Ask teachers about their work before treating a suggested need as confirmed.",
  },
  Administrator: {
    relation: "A user who interacts with the software",
    need: "Review accurate daily records.",
    explanation:
      "The administrator uses the review screens. Their reporting needs influence the design, even when those needs differ from a teacher’s recording workflow.",
  },
  Student: {
    relation: "An affected stakeholder, not necessarily a user",
    need: "Have attendance recorded fairly.",
    explanation:
      "A student can be affected by incorrect records without using the attendance application. Being a stakeholder does not require direct interaction with the software.",
  },
};

function Stakeholders() {
  const [selected, setSelected] = useState<keyof typeof stakeholders | null>(
    null,
  );
  const item = selected ? stakeholders[selected] : null;
  return (
    <Frame
      title="Whose needs shape the design?"
      reset={() => setSelected(null)}
    >
      <div className="controls" aria-label="Select a stakeholder">
        {(Object.keys(stakeholders) as (keyof typeof stakeholders)[]).map(
          (name) => (
            <button
              key={name}
              className={`button ${selected === name ? "button-primary" : ""}`}
              aria-pressed={selected === name}
              onClick={() => setSelected(name)}
            >
              {name}
            </button>
          ),
        )}
      </div>
      <div
        className={`state-description ${selected === "Student" ? "panel-amber" : ""}`}
        role="status"
      >
        {item ? (
          <>
            <p className="eyebrow">{item.relation}</p>
            <h3>{selected}</h3>
            <p>
              <strong>Possible need:</strong> {item.need}
            </p>
            <p>{item.explanation}</p>
          </>
        ) : (
          <p>
            Select a teacher, administrator or student to explore their
            relationship to the attendance system.
          </p>
        )}
      </div>
    </Frame>
  );
}

const criteria = [
  {
    label: "Teachers can save attendance records.",
    feedback:
      "That is a feature or functional requirement. It describes what the software does, but does not establish whether recording takes less effort.",
  },
  {
    label: "The application feels fast.",
    feedback:
      "This is too vague to evaluate consistently. Name the task, the people, the conditions and an agreed target.",
  },
  {
    label: "During a pilot, teachers record a class of 30 within two minutes.",
    feedback:
      "This is an observable success criterion tied to recording effort. The target is illustrative: measure the current process and agree on the conditions and target with teachers.",
  },
];

function Goals() {
  const [choice, setChoice] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  return (
    <Frame
      title="Choose evidence for a product goal"
      reset={() => {
        setChoice(null);
        setChecked(false);
      }}
    >
      <p className="goal-prompt">
        <strong>Goal:</strong> Reduce attendance-recording effort.
      </p>
      <fieldset>
        <legend>Which option is an appropriate success criterion?</legend>
        {criteria.map((item, index) => (
          <label key={item.label} className="answer-option">
            <input
              type="radio"
              name="success-criterion"
              value={index}
              checked={choice === index}
              onChange={() => {
                setChoice(index);
                setChecked(false);
              }}
            />
            <span>{item.label}</span>
          </label>
        ))}
      </fieldset>
      <button
        className="button button-primary"
        disabled={choice === null}
        onClick={() => setChecked(true)}
      >
        Check answer
      </button>
      <div
        role="status"
        className={`state-description ${checked && choice === 2 ? "panel-green" : ""}`}
      >
        <p>
          {checked && choice !== null
            ? criteria[choice].feedback
            : "Choose an option, then check your reasoning. Saving a record and improving someone’s work are different claims."}
        </p>
      </div>
    </Frame>
  );
}

const components = {
  purpose: Purpose,
  boundaries: Boundaries,
  stakeholders: Stakeholders,
  goals: Goals,
};
export function Experience({ kind }: { kind: InteractionKey }) {
  const Component = components[kind];
  return <Component />;
}
