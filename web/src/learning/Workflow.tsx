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

const responsibilities = {
  Record: ["Teacher marks attendance", "Record student statuses"],
  Correct: ["Authorized staff correct a record", "Check permission and update"],
  Review: ["Administrator reviews attendance", "Retrieve and format records"],
};
export function Decomposition() {
  const [operation, setOperation] =
    useState<keyof typeof responsibilities>("Record");
  const [coupled, setCoupled] = useState(false);
  const [change, setChange] = useState(false);
  const compact = useCompact();
  return (
    <Explore
      title="Separate responsibilities, then test the boundaries"
      reset={() => {
        setOperation("Record");
        setCoupled(false);
        setChange(false);
      }}
      status={
        <>
          <strong>{responsibilities[operation][1]}</strong>
          <p>
            A responsibility follows from required behavior. It does not
            automatically become a separate service.
          </p>
          <p>
            {change
              ? coupled
                ? "The report depends on the recording-screen layout. Changing the screen also disrupts reporting: that is unnecessary coupling."
                : "The report reads attendance data rather than the recording-screen layout. Changing the screen leaves report formatting independent."
              : "Try changing the recording screen. Compare what happens when reporting depends on the screen versus the attendance data."}
          </p>
        </>
      }
    >
      <Choices
        label="Trace a requirement"
        items={["Record", "Correct", "Review"] as const}
        selected={operation}
        onSelect={setOperation}
      />
      <Chain
        label={`${responsibilities[operation][0]} maps to ${responsibilities[operation][1]}`}
        active={1}
        nodes={[
          {
            label: operation + " attendance",
            sub: "Required behavior",
            tone: "amber",
          },
          {
            label:
              operation === "Correct"
                ? "Authorize and update"
                : operation === "Review"
                  ? "Retrieve and format"
                  : "Record statuses",
            sub: "A responsibility",
          },
          {
            label: "One application",
            sub: "Group related work",
            tone: "green",
          },
        ]}
      />
      <label className="check-control">
        <input
          type="checkbox"
          checked={coupled}
          onChange={(e) => setCoupled(e.target.checked)}
        />{" "}
        Make reporting depend on the recording screen
      </label>
      <Canvas
        width={compact ? 360 : 800}
        height={compact ? 270 : 170}
        label={
          change && coupled
            ? "Changing the screen also affects the coupled report"
            : "Screen and report can change independently"
        }
      >
        <Box
          x={compact ? 45 : 55}
          y={compact ? 15 : 45}
          w={compact ? 270 : 275}
          label="Recording screen"
          sub={change ? "Layout changed" : "Original layout"}
          tone={change ? "amber" : "blue"}
          active={change}
        />
        <Edge
          d={compact ? "M180 91V150" : "M330 83H460"}
          dashed={!coupled}
          active={change && coupled}
        />
        <Box
          x={compact ? 45 : 470}
          y={compact ? 160 : 45}
          w={compact ? 270 : 275}
          label="Attendance report"
          sub={
            change && coupled
              ? "Affected by the screen change"
              : "Organized around attendance data"
          }
          tone={change && coupled ? "amber" : "green"}
        />
      </Canvas>
      <div className="activity-controls">
        <button className="primary-button" onClick={() => setChange((v) => !v)}>
          {change ? "Restore screen layout" : "Change the screen layout"}
        </button>
      </div>
    </Explore>
  );
}

const defaults = { students: 600, sessions: 6, days: 200, bytes: 500 };
export function Scale() {
  const [inputs, setInputs] = useState(defaults);
  const [burst, setBurst] = useState(false);
  const daily = inputs.students * inputs.sessions;
  const yearly = daily * inputs.days;
  const mb = (yearly * inputs.bytes) / 1_000_000;
  const format = (n: number) =>
    n.toLocaleString("en-US", { maximumFractionDigits: 2 });
  return (
    <Explore
      title="Change the workload. Follow the arithmetic."
      reset={() => {
        setInputs(defaults);
        setBurst(false);
      }}
      status={
        <>
          <strong>
            {format(daily)} records per day · {format(yearly)} per year ·{" "}
            {format(mb)} MB raw data
          </strong>
          <p>
            Daily records = students × sessions. Yearly records = daily records
            × school days. Raw storage = yearly records × bytes per record. This
            excludes indexes, backups and other storage needs.
          </p>
          <p>
            {burst
              ? "The same daily total can arrive in short bursts. Average totals do not establish peak capacity."
              : "Try concentrating the same workload at session starts. Storage totals stay the same while the shape of demand changes."}
          </p>
        </>
      }
    >
      <div className="input-grid">
        {(
          [
            ["students", "Students", 100000],
            ["sessions", "Sessions per day", 100],
            ["days", "School days per year", 366],
            ["bytes", "Bytes per record", 100000],
          ] as const
        ).map(([key, label, max]) => (
          <label key={key}>
            {label}
            <input
              type="number"
              min="0"
              max={max}
              step="1"
              value={inputs[key]}
              onChange={(e) =>
                setInputs((v) => ({
                  ...v,
                  [key]: Math.min(
                    max,
                    Math.max(0, Math.floor(Number(e.target.value) || 0)),
                  ),
                }))
              }
            />
          </label>
        ))}
      </div>
      <Chain
        label={`Calculated daily records ${daily}, yearly records ${yearly}, raw storage ${mb} megabytes`}
        active={2}
        nodes={[
          { label: format(daily), sub: "Records per day" },
          { label: format(yearly), sub: "Records per year" },
          {
            label: format(mb) + " MB",
            sub: "Raw data · decimal units",
            tone: "green",
          },
        ]}
      />
      <label className="check-control">
        <input
          type="checkbox"
          checked={burst}
          onChange={(e) => setBurst(e.target.checked)}
        />{" "}
        Concentrate work at session starts
      </label>
      <div
        className="workload-bars"
        role="img"
        aria-label={
          burst
            ? "Illustrative demand concentrated in six bursts"
            : "Illustrative demand spread evenly"
        }
      >
        {Array.from({ length: 24 }, (_, i) => (
          <span
            key={i}
            style={{ height: burst ? (i % 4 === 0 ? "90%" : "12%") : "45%" }}
          />
        ))}
      </div>
      <p className="inline-caption">
        Illustrative distribution, not a traffic forecast or performance
        benchmark.
      </p>
    </Explore>
  );
}

export function Architecture() {
  const [operation, setOperation] = useState("Record attendance");
  const [step, setStep] = useState(0);
  const descriptions =
    operation === "Record attendance"
      ? [
          "A teacher submits attendance through the application screen.",
          "The application checks permission and input before saving.",
          "The application asks the record store to keep the attendance record.",
          "The application reports the successful save back to the teacher.",
        ]
      : [
          "An administrator requests a daily report.",
          "The application checks that the report may be accessed.",
          "The application reads relevant attendance records without changing them.",
          "The application displays the report to the administrator.",
        ];
  return (
    <Explore
      title="Trace behavior through a candidate architecture"
      step={step}
      total={4}
      reset={() => {
        setOperation("Record attendance");
        setStep(0);
      }}
      status={
        <>
          <strong>{operation}</strong>
          <p>{descriptions[step]}</p>
          <p>
            A sketch assigns responsibilities. It does not establish that the
            permission checks or storage behavior actually work.
          </p>
        </>
      }
    >
      <Choices
        label="Choose an operation"
        items={["Record attendance", "Review a report"]}
        selected={operation}
        onSelect={(v) => {
          setOperation(v);
          setStep(0);
        }}
      />
      <Chain
        label={`${operation}: ${descriptions[step]}`}
        active={Math.min(step, 2)}
        nodes={[
          {
            label:
              operation === "Record attendance" ? "Teacher" : "Administrator",
            sub: step === 3 ? "Receives the result" : "Sends a request",
            tone: "amber",
          },
          {
            label: "Application",
            sub:
              step === 1
                ? "Check permission and input"
                : "Screens and attendance operations",
          },
          {
            label: "Record store",
            sub:
              operation === "Record attendance"
                ? step >= 2
                  ? "Save the record"
                  : "Keep attendance data"
                : "Read existing records",
            tone: step >= 2 ? "green" : "blue",
          },
        ]}
      />
      <StepControls step={step} count={4} setStep={setStep} />
    </Explore>
  );
}

const investigations = [
  {
    question: "Can teachers use the screen?",
    method: "Try a screen prototype",
    evidence: "Observe where teachers hesitate and what they misunderstand.",
  },
  {
    question: "Is the class list accurate?",
    method: "Compare with school records",
    evidence:
      "Find missing students, incorrect entries and outdated information.",
  },
  {
    question: "Can staff find a report quickly?",
    method: "Try the reporting workflow",
    evidence:
      "Watch an administrator locate a report and explain their choices.",
  },
];
export function Exploration() {
  const [question, setQuestion] = useState(0);
  const [method, setMethod] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const item = investigations[question];
  return (
    <Explore
      title="Choose the experiment that answers the question"
      reset={() => {
        setQuestion(0);
        setMethod(null);
        setChecked(false);
      }}
      status={
        checked ? (
          <>
            <strong>
              {method === item.method
                ? "This investigation addresses the uncertainty."
                : "This investigation answers a different question."}
            </strong>
            <p>
              {method === item.method
                ? item.evidence
                : "Start with the question. A useful experiment produces evidence about that uncertainty, not just activity."}
            </p>
          </>
        ) : (
          <p>
            Pick an uncertainty, choose a small investigation, then inspect what
            you could learn from it.
          </p>
        )
      }
    >
      <label className="select-control">
        Design uncertainty
        <select
          value={question}
          onChange={(e) => {
            setQuestion(Number(e.target.value));
            setMethod(null);
            setChecked(false);
          }}
        >
          {investigations.map((item, i) => (
            <option value={i} key={item.question}>
              {item.question}
            </option>
          ))}
        </select>
      </label>
      <Choices
        label="Choose an investigation"
        items={investigations.map((x) => x.method)}
        selected={method}
        onSelect={(v) => {
          setMethod(v);
          setChecked(false);
        }}
      />
      <Chain
        label="Connect an uncertainty to an investigation and useful evidence"
        active={checked && method === item.method ? 2 : method ? 1 : 0}
        nodes={[
          {
            label: "An uncertainty",
            sub: [
              "Screen usability",
              "Class-list accuracy",
              "Report findability",
            ][question],
            tone: "amber",
          },
          {
            label: method ? "A chosen investigation" : "Choose a small test",
            sub: method
              ? ["Prototype", "Record comparison", "Workflow trial"][
                  investigations.findIndex((x) => x.method === method)
                ]
              : "Keep the question focused",
          },
          {
            label:
              checked && method === item.method
                ? "Useful evidence"
                : "What would you learn?",
            sub: "Revise the design if needed",
            tone: checked && method === item.method ? "green" : "blue",
          },
        ]}
      />
      <div className="activity-controls">
        <button
          className="primary-button"
          disabled={!method}
          onClick={() => setChecked(true)}
        >
          Inspect the evidence
        </button>
      </div>
    </Explore>
  );
}
