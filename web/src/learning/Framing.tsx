import { useState } from "react";
import { Explore, Chain, Choices, Canvas, Box, useCompact } from "./Canvas";

const statements = [
  {
    text: "We need a mobile attendance app.",
    kind: "Proposed solution",
    why: "This selects a form of solution. It does not explain whose work is difficult or what needs to improve.",
  },
  {
    text: "Teachers use paper records; administrators spend time collecting and checking them.",
    kind: "Possible problem",
    why: "This names the people, the current work and a consequence. Investigate it before treating it as confirmed.",
  },
  {
    text: "We should use a faster database.",
    kind: "Technical choice",
    why: "A database choice does not establish the school’s unmet need. Ask what happens in the current process first.",
  },
];
export function Problem() {
  const [selected, setSelected] = useState<number | null>(null);
  const [question, setQuestion] = useState(
    "How is attendance collected today?",
  );
  return (
    <Explore
      title="Find the problem behind the request"
      reset={() => {
        setSelected(null);
        setQuestion("How is attendance collected today?");
      }}
      status={
        selected === null ? (
          <p>
            Choose a statement. Look for the people, their unmet need and its
            consequences.
          </p>
        ) : (
          <>
            <strong>{statements[selected].kind}</strong>
            <p>{statements[selected].why}</p>
            <p>
              {question === "How is attendance collected today?"
                ? "This question can reveal where the existing process actually fails."
                : "A framework question may matter later, but it cannot establish the underlying problem."}
            </p>
          </>
        )
      }
    >
      <fieldset className="answer-list">
        <legend>
          Which statement frames the problem rather than prescribing a solution?
        </legend>
        {statements.map((s, i) => (
          <label key={s.text}>
            <input
              type="radio"
              name="problem-statement"
              checked={selected === i}
              onChange={() => setSelected(i)}
            />
            <span>{s.text}</span>
          </label>
        ))}
      </fieldset>
      <Chain
        label={
          selected === 1
            ? "A possible problem links people, work and consequences"
            : "A request needs investigation before selecting a solution"
        }
        active={selected === 1 ? 2 : 0}
        nodes={[
          {
            label: "The request",
            sub:
              selected === 0
                ? "Mobile application"
                : "Replace paper attendance",
            tone: "amber",
          },
          {
            label: "Investigate the work",
            sub: "Ask · observe · check evidence",
          },
          {
            label:
              selected === 1 ? "A possible problem" : "An unconfirmed need",
            sub: "People · need · consequences",
            tone: selected === 1 ? "green" : "blue",
          },
        ]}
      />
      <label className="select-control">
        Choose a follow-up question
        <select value={question} onChange={(e) => setQuestion(e.target.value)}>
          <option>How is attendance collected today?</option>
          <option>Which mobile framework should we use?</option>
        </select>
      </label>
    </Explore>
  );
}

const requirements = [
  {
    text: "A teacher can save and retrieve a class attendance record.",
    category: "Functional",
    why: "It specifies required behavior: saving and retrieving a record.",
  },
  {
    text: "The daily report opens within two seconds on the school network with 600 students’ records for that day.",
    category: "Quality",
    why: "It specifies how well an operation should work under stated conditions. The numbers are illustrative.",
  },
  {
    text: "Only the assigned teacher or an authorized administrator can correct a class record.",
    category: "Business rule",
    why: "It expresses an authorization policy from the school’s domain.",
  },
];
export function Requirements() {
  const [index, setIndex] = useState(0);
  const [pick, setPick] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const item = requirements[index];
  const compact = useCompact();
  return (
    <Explore
      title="Sort behavior, quality and policy"
      reset={() => {
        setIndex(0);
        setPick(null);
        setChecked(false);
      }}
      status={
        checked ? (
          <>
            <strong>
              {pick === item.category
                ? "That classification fits."
                : `Consider ${item.category.toLowerCase()} instead.`}
            </strong>
            <p>{item.why}</p>
          </>
        ) : (
          <p>
            Place the statement in a category, then check why it belongs there.
          </p>
        )
      }
    >
      <blockquote className="question-card">{item.text}</blockquote>
      <Choices
        label="Requirement category"
        items={["Functional", "Quality", "Business rule"]}
        selected={pick}
        onSelect={(v) => {
          setPick(v);
          setChecked(false);
        }}
      />
      <Canvas
        width={compact ? 360 : 800}
        height={compact ? 330 : 190}
        label={`Statement is ${pick ? "placed in " + pick : "not yet classified"}`}
      >
        {["Functional", "Quality", "Business rule"].map((label, i) => (
          <Box
            key={label}
            x={compact ? 50 : 25 + i * 260}
            y={compact ? 15 + i * 102 : 55}
            w={compact ? 260 : 230}
            label={label}
            sub={
              pick === label
                ? checked
                  ? pick === item.category
                    ? "Correctly classified"
                    : "Reconsider this placement"
                  : "Your placement"
                : [
                    "Required behavior",
                    "Behavior under conditions",
                    "Domain policy",
                  ][i]
            }
            active={pick === label}
            tone={
              checked && pick === label && pick === item.category
                ? "green"
                : pick === label
                  ? "amber"
                  : "blue"
            }
          />
        ))}
      </Canvas>
      <div className="activity-controls">
        <button
          className="primary-button"
          disabled={!pick}
          onClick={() => setChecked(true)}
        >
          Check classification
        </button>
        <button
          className="secondary-button"
          onClick={() => {
            setIndex((i) => (i + 1) % 3);
            setPick(null);
            setChecked(false);
          }}
        >
          Next statement
        </button>
        <span>{index + 1} of 3 examples</span>
      </div>
    </Explore>
  );
}

export function Constraints() {
  const [budget, setBudget] = useState(10);
  const [mandatory, setMandatory] = useState(false);
  const compact = useCompact();
  return (
    <Explore
      title="See how constraints narrow the choices"
      reset={() => {
        setBudget(10);
        setMandatory(false);
      }}
      status={
        <>
          <strong>
            Constraints filter options; they do not choose the architecture.
          </strong>
          <p>
            {budget < 24
              ? "The multi-application option exceeds this illustrative budget. A simpler deployment still needs to meet the requirements."
              : "Both options fit this illustrative budget. Compare maintenance, required behavior and other constraints before choosing."}
          </p>
          <p>
            {mandatory
              ? "In this scenario, the language is now a confirmed organizational requirement, so treat it as a constraint."
              : "A developer’s preferred language is a preference until a genuine requirement makes it mandatory."}
          </p>
        </>
      }
    >
      <label className="range-control">
        Illustrative monthly hosting budget <output>${budget}</output>
        <input
          aria-label="Hosting budget"
          type="range"
          min="5"
          max="50"
          step="1"
          value={budget}
          onChange={(e) => setBudget(Number(e.target.value))}
        />
      </label>
      <Canvas
        width={compact ? 360 : 800}
        height={compact ? 300 : 220}
        label={`One application fits the budget; separate applications ${budget >= 24 ? "fit" : "exceed"} it`}
      >
        <Box
          x={compact ? 45 : 50}
          y={compact ? 30 : 65}
          w={compact ? 270 : 310}
          h={95}
          label="One application"
          sub="$6 / month · illustrative"
          tone="green"
        />
        <Box
          x={compact ? 45 : 440}
          y={compact ? 170 : 65}
          w={compact ? 270 : 310}
          h={95}
          label="Separate applications"
          sub={
            budget >= 24
              ? "$24 / month · fits budget"
              : "$24 / month · exceeds budget"
          }
          tone={budget >= 24 ? "green" : "amber"}
          active
        />
      </Canvas>
      <label className="check-control">
        <input
          type="checkbox"
          checked={mandatory}
          onChange={(e) => setMandatory(e.target.checked)}
        />{" "}
        What if the organization requires a particular language?
      </label>
      <p className="inline-caption">
        Costs are invented teaching inputs, not provider prices or deployment
        estimates.
      </p>
    </Explore>
  );
}

const extras = ["Grades", "Fees", "Enrollment"];
export function Scope() {
  const [included, setIncluded] = useState<string[]>([]);
  const [network, setNetwork] = useState("Unknown");
  const compact = useCompact();
  const inside = ["Record", "Correct", "Review", ...included];
  return (
    <Explore
      title="Draw the scope—and expose assumptions"
      reset={() => {
        setIncluded([]);
        setNetwork("Unknown");
      }}
      status={
        <>
          <strong>
            {included.length
              ? "The scope has expanded."
              : "Keep the first effort focused."}
          </strong>
          <p>
            {included.length
              ? `Adding ${included.join(", ").toLowerCase()} adds responsibilities beyond attendance. Confirm the need before expanding the effort.`
              : "Recording, correcting and reviewing attendance are in scope. Other school functions remain outside."}
          </p>
          <p>
            {network === "Unavailable"
              ? "If recording must continue without a network, revisit the connected design. Do not assume it already supports that requirement."
              : network === "Available"
                ? "This hypothetical scenario supports the connected baseline. In a real project, confirm it through observation or reliable evidence."
                : "Network access is an assumption to check, not an established fact."}
          </p>
        </>
      }
    >
      <div className="toggle-list" role="group" aria-label="Optional scope">
        {extras.map((item) => (
          <label key={item}>
            <input
              type="checkbox"
              checked={included.includes(item)}
              onChange={() =>
                setIncluded((values) =>
                  values.includes(item)
                    ? values.filter((v) => v !== item)
                    : [...values, item],
                )
              }
            />{" "}
            Include {item.toLowerCase()}
          </label>
        ))}
      </div>
      <Canvas
        width={compact ? 360 : 800}
        height={compact ? 510 : 350}
        label={`Attendance scope includes ${inside.join(", ")}`}
      >
        <rect
          className="system-boundary"
          x={compact ? 20 : 30}
          y={30}
          width={compact ? 320 : 490}
          height={compact ? 450 : 290}
          rx="15"
        />
        <text className="boundary-label" x={compact ? 40 : 50} y="58">
          Inside the current scope
        </text>
        {inside.map((item, i) => (
          <Box
            key={item}
            x={compact ? 45 : 55 + (i % 2) * 230}
            y={compact ? 80 + i * 63 : 90 + Math.floor(i / 2) * 72}
            w={compact ? 270 : 205}
            h={52}
            label={item}
            tone={extras.includes(item) ? "amber" : "blue"}
          />
        ))}
        {!compact &&
          extras
            .filter((x) => !included.includes(x))
            .map((item, i) => (
              <Box
                key={item}
                x={575}
                y={70 + i * 85}
                w={190}
                h={58}
                label={item}
                dim
              />
            ))}
      </Canvas>
      <label className="select-control">
        Model the network assumption
        <select value={network} onChange={(e) => setNetwork(e.target.value)}>
          <option>Unknown</option>
          <option>Available</option>
          <option>Unavailable</option>
        </select>
      </label>
    </Explore>
  );
}
