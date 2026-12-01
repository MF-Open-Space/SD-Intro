import { useState } from "react";
import {
  Canvas,
  Box,
  Edge,
  Explore,
  StepControls,
  Choices,
  useCompact,
} from "./Canvas";

export function Purpose() {
  const [step, setStep] = useState(0);
  const [shortcut, setShortcut] = useState(false);
  const compact = useCompact();
  const stages = [
    [
      "Start with the need",
      "Teachers record attendance on paper. Find out what takes effort and who needs the records before committing to an application or a technology.",
    ],
    [
      "Make the reasoning visible",
      "Decide who interacts with the software, where responsibilities belong and how records move. A small design can be a sketch you can explain.",
    ],
    [
      "Make the design executable",
      "Implementation turns the decisions into working software. Checks and feedback can send you back to the need or design.",
    ],
  ];
  return (
    <Explore
      title="From a need to a reasoned solution"
      step={step}
      total={3}
      reset={() => {
        setStep(0);
        setShortcut(false);
      }}
      status={
        <>
          <strong>{stages[step][0]}</strong>
          <p>{stages[step][1]}</p>
          {shortcut && (
            <p className="warning-text">
              The shortcut chooses a tool without establishing what the school
              actually needs.
            </p>
          )}
        </>
      }
    >
      <Canvas
        label={`Need, design and implementation: ${stages[step][0]}`}
        width={compact ? 360 : 800}
        height={compact ? 440 : 350}
      >
        {compact ? (
          <>
            <Box
              x={55}
              y={25}
              w={250}
              label="Teachers need less effort"
              sub="Understand the work"
              tone="amber"
              active={step === 0}
            />
            <Edge d="M180 101V155" active={step >= 1} />
            <Box
              x={55}
              y={155}
              w={250}
              label="A design you can explain"
              sub="Screens · responsibilities · records"
              active={step === 1}
              dim={step < 1}
            />
            <Edge d="M180 231V285" active={step >= 2} />
            <Box
              x={55}
              y={285}
              w={250}
              label="Working software"
              sub="Implement and check"
              tone="green"
              active={step === 2}
              dim={step < 2}
            />
            {shortcut && (
              <Edge
                d="M310 65H335V325H310"
                dashed
                label="Tool first?"
                x={300}
                y={414}
              />
            )}
          </>
        ) : (
          <>
            <Box
              x={25}
              y={115}
              w={220}
              label="An actual need"
              sub="Understand attendance work"
              tone="amber"
              active={step === 0}
            />
            <Edge d="M245 153H290" active={step >= 1} />
            <Box
              x={290}
              y={115}
              w={220}
              label="A justified design"
              sub="Organize responsibilities"
              active={step === 1}
              dim={step < 1}
            />
            <Edge d="M510 153H555" active={step >= 2} />
            <Box
              x={555}
              y={115}
              w={220}
              label="Working software"
              sub="Implement and check"
              tone="green"
              active={step === 2}
              dim={step < 2}
            />
            <Edge
              d="M665 198V273H135V198"
              dashed
              label="New evidence can change earlier decisions"
              x={400}
              y={306}
            />
            {shortcut && (
              <Edge
                d="M135 108V48H665V108"
                dashed
                label="Premature shortcut: choose a framework first"
                x={400}
                y={34}
              />
            )}
          </>
        )}
      </Canvas>
      <label className="check-control">
        <input
          type="checkbox"
          checked={shortcut}
          onChange={(e) => setShortcut(e.target.checked)}
        />{" "}
        Show the premature-solution shortcut
      </label>
      <StepControls step={step} count={3} setStep={setStep} />
    </Explore>
  );
}

const boundarySteps = [
  [
    "See a black box",
    "From the teacher’s perspective, the attendance system is one thing: it receives attendance and provides a result. Its internal organization is still hidden.",
  ],
  [
    "Discover the responsibilities",
    "The screen accepts input. Application logic checks and coordinates the operation. The record store keeps the data. These responsibilities can belong to one simple application.",
  ],
  [
    "Follow a submission",
    "A request crosses the software boundary through the screen. The application checks permission and input. Receiving a request does not mean the record has been saved.",
  ],
  [
    "See the result",
    "The application asks the store to save the record, then confirms the successful result to the teacher. This is the successful path, not a claim about every possible outcome.",
  ],
];
const responsibilities = {
  Screen:
    "The screen lets the teacher enter attendance and see the result. It is an interface across the boundary.",
  "Application logic":
    "Application logic checks permission and input, coordinates the save, and decides what result to report.",
  "Record store":
    "The record store is responsible for keeping the attendance data. Showing a confirmation is not itself proof of storage.",
};

export function Boundaries() {
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<
    keyof typeof responsibilities | null
  >(null);
  const [prediction, setPrediction] = useState<string | null>(null);
  const compact = useCompact();
  const width = compact ? 360 : 800;
  const n = compact
    ? { x: 65, w: 230, screen: 177, logic: 279, store: 381 }
    : { x: 345, w: 350, screen: 90, logic: 192, store: 294 };
  return (
    <Explore
      title="Exploring a software system"
      step={step}
      total={4}
      reset={() => {
        setStep(0);
        setSelected(null);
        setPrediction(null);
      }}
      status={
        <>
          <strong>{boundarySteps[step][0]}</strong>
          <p>{boundarySteps[step][1]}</p>
          {selected && (
            <p className="inspector-text">
              <strong>{selected}:</strong> {responsibilities[selected]}
            </p>
          )}
          {prediction && (
            <p
              className={
                prediction === "Record store" ? "success-text" : "warning-text"
              }
            >
              {prediction === "Record store"
                ? "Yes. The store keeps the record; the application coordinates when it is saved."
                : `${prediction} helps handle the operation, but the record store keeps the data.`}
            </p>
          )}
        </>
      }
    >
      <Canvas
        label={`Attendance system, step ${step + 1}: ${boundarySteps[step][0]}`}
        width={width}
        height={compact ? 510 : 410}
      >
        <rect
          className="system-boundary"
          x={compact ? 25 : 290}
          y={compact ? 125 : 30}
          width={compact ? 310 : 455}
          height={compact ? 350 : 350}
          rx="18"
        />
        <text
          className="boundary-label"
          x={compact ? 45 : 310}
          y={compact ? 151 : 58}
        >
          Software boundary
        </text>
        <Box
          x={compact ? 110 : 40}
          y={compact ? 15 : 180}
          w={140}
          h={64}
          label="Teacher"
          tone="amber"
        />
        {step === 0 ? (
          <>
            <Box
              x={compact ? 65 : 345}
              y={compact ? 245 : 165}
              w={compact ? 230 : 350}
              h={100}
              label="Attendance system"
              sub="Record · correct · review"
            />
            <Edge
              d={compact ? "M180 79V235" : "M180 212H335"}
              label="Submit attendance"
              x={compact ? 225 : 235}
              y={compact ? 206 : 193}
            />
            <text
              className="diagram-hint"
              x={compact ? 180 : 520}
              y={compact ? 408 : 312}
              textAnchor="middle"
            >
              What happens inside?
            </text>
          </>
        ) : (
          <>
            <Edge
              key={`request-${step}`}
              d={compact ? "M180 79V167" : "M180 212H257V123H335"}
              active={step >= 2}
            />
            <Box
              x={n.x}
              y={n.screen}
              w={n.w}
              h={66}
              label="Teacher’s screen"
              sub="Enter attendance · see the result"
              active={selected === "Screen" || step === 2}
            />
            <Edge
              d={`M${n.x + n.w / 2} ${n.screen + 66}V${n.logic - 10}`}
              active={step >= 2}
            />
            <Box
              x={n.x}
              y={n.logic}
              w={n.w}
              h={66}
              label="Application logic"
              sub="Check · coordinate · respond"
              active={selected === "Application logic" || step === 2}
            />
            <Edge
              key={`save-${step}`}
              d={`M${n.x + n.w / 2} ${n.logic + 66}V${n.store - 10}`}
              active={step === 3}
            />
            <Box
              x={n.x}
              y={n.store}
              w={n.w}
              h={66}
              label="Record store"
              sub={
                step === 3 ? "Attendance record saved" : "Keep attendance data"
              }
              tone={step === 3 ? "green" : "blue"}
              active={selected === "Record store" || step === 3}
            />
            {step === 3 && (
              <Edge
                d={compact ? "M300 416H324V47H260" : "M700 327H775V400H110V253"}
                active
                dashed
              />
            )}
          </>
        )}
      </Canvas>
      {step === 1 && (
        <Choices
          label="Inspect a responsibility"
          items={
            Object.keys(responsibilities) as (keyof typeof responsibilities)[]
          }
          selected={selected}
          onSelect={setSelected}
        />
      )}
      {step === 3 && (
        <div className="prediction">
          <p>Which part is responsible for keeping the attendance record?</p>
          <Choices
            label="Predict who keeps the record"
            items={["Screen", "Application logic", "Record store"]}
            selected={prediction}
            onSelect={setPrediction}
          />
        </div>
      )}
      <StepControls
        step={step}
        count={4}
        setStep={(s) => {
          setStep(s);
          setSelected(null);
          setPrediction(null);
        }}
      />
    </Explore>
  );
}

const people = {
  Teacher: {
    role: "Direct user",
    need: "Record attendance quickly.",
    why: "The teacher uses the recording screen. Their workflow shapes the interface and the recording behavior.",
  },
  Administrator: {
    role: "Direct user",
    need: "Review accurate daily records.",
    why: "The administrator interacts with reports. Reporting and correction needs can differ from recording needs.",
  },
  Student: {
    role: "Affected stakeholder",
    need: "Have attendance recorded fairly.",
    why: "A student can be affected by incorrect records without ever using the application. Stakeholder does not mean user.",
  },
};
export function Stakeholders() {
  const [person, setPerson] = useState<keyof typeof people>("Teacher");
  const compact = useCompact();
  return (
    <Explore
      title="Change the perspective"
      reset={() => setPerson("Teacher")}
      status={
        <>
          <strong>
            {person}: {people[person].role}
          </strong>
          <p>{people[person].need}</p>
          <p>
            {people[person].why} These are possible needs to confirm with real
            stakeholders.
          </p>
        </>
      }
    >
      <Choices
        label="Stakeholder perspective"
        items={["Teacher", "Administrator", "Student"] as const}
        selected={person}
        onSelect={setPerson}
      />
      <Canvas
        label={`${person} is a ${people[person].role.toLowerCase()} of the attendance system`}
        width={compact ? 360 : 800}
        height={compact ? 430 : 330}
      >
        {compact ? (
          <>
            <Box
              x={55}
              y={20}
              w={250}
              label={person}
              sub={people[person].role}
              tone="amber"
              active
            />
            <Edge
              d={person === "Student" ? "M180 255V115" : "M180 106V245"}
              active
              dashed={person === "Student"}
              label={
                person === "Student"
                  ? "Affected by the records"
                  : "Interacts through a screen"
              }
              x={180}
              y={180}
            />
            <Box
              x={55}
              y={255}
              w={250}
              h={105}
              label="Attendance system"
              sub={
                person === "Student"
                  ? "Its records affect the student"
                  : person === "Teacher"
                    ? "Recording screen"
                    : "Reports and corrections"
              }
              tone="green"
            />
          </>
        ) : (
          <>
            <Box
              x={40}
              y={115}
              w={240}
              h={100}
              label={person}
              sub={people[person].role}
              tone="amber"
              active
            />
            <Box
              x={490}
              y={115}
              w={270}
              h={100}
              label="Attendance system"
              sub={
                person === "Teacher"
                  ? "Recording screen"
                  : person === "Administrator"
                    ? "Review screens"
                    : "Records that affect the student"
              }
              tone="green"
            />
            <Edge
              key={person}
              d={person === "Student" ? "M480 165H290" : "M280 165H480"}
              active
              dashed={person === "Student"}
              label={
                person === "Student"
                  ? "Affected by the outcome"
                  : "Direct interaction"
              }
              x={385}
              y={140}
            />
          </>
        )}
      </Canvas>
    </Explore>
  );
}

const criteria = [
  {
    label: "Teachers can save attendance records.",
    type: "Feature",
    text: "This says what the software must do. It does not tell us whether teachers spend less effort recording attendance.",
  },
  {
    label: "The application feels fast.",
    type: "Vague aspiration",
    text: "This is not specific enough to evaluate. Define the task, the people, the conditions and an agreed target.",
  },
  {
    label: "In a pilot, teachers record a class of 30 within two minutes.",
    type: "Success criterion",
    text: "This is observable evidence connected to the goal. The target is illustrative: establish a baseline and agree on conditions before treating it as a commitment.",
  },
];
export function Goals() {
  const [choice, setChoice] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const compact = useCompact();
  return (
    <Explore
      title="Connect a goal to its evidence"
      reset={() => {
        setChoice(null);
        setChecked(false);
      }}
      status={
        checked && choice !== null ? (
          <>
            <strong>{criteria[choice].type}</strong>
            <p>{criteria[choice].text}</p>
          </>
        ) : (
          <p>
            Choose the evidence that would help evaluate whether recording takes
            less effort.
          </p>
        )
      }
    >
      <Canvas
        label={
          checked && choice === 2
            ? "The goal is connected to an observable success criterion"
            : "Reducing recording effort needs evidence, not just a feature"
        }
        width={compact ? 360 : 800}
        height={compact ? 330 : 230}
      >
        <Box
          x={compact ? 45 : 35}
          y={compact ? 15 : 70}
          w={compact ? 270 : 280}
          label="Reduce recording effort"
          sub="Product goal"
          tone="amber"
        />
        <Edge
          d={compact ? "M180 91V185" : "M315 108H475"}
          active={checked && choice === 2}
          dashed={!(checked && choice === 2)}
          label={
            checked
              ? choice === 2
                ? "Evaluate"
                : "Not enough evidence"
              : "What would show success?"
          }
          x={compact ? 180 : 395}
          y={compact ? 148 : 80}
        />
        <Box
          x={compact ? 45 : 485}
          y={compact ? 195 : 70}
          w={compact ? 270 : 280}
          label={
            checked && choice !== null
              ? criteria[choice].type
              : "Choose a criterion"
          }
          sub={
            checked && choice === 2
              ? "Observe teachers in a pilot"
              : "A feature is not an outcome"
          }
          tone={checked && choice === 2 ? "green" : "blue"}
          active={checked && choice === 2}
        />
      </Canvas>
      <fieldset className="answer-list">
        <legend>Which option is an appropriate success criterion?</legend>
        {criteria.map((item, i) => (
          <label key={item.label}>
            <input
              type="radio"
              name="goal-evidence"
              checked={choice === i}
              onChange={() => {
                setChoice(i);
                setChecked(false);
              }}
            />
            <span>{item.label}</span>
          </label>
        ))}
      </fieldset>
      <button
        className="primary-button"
        disabled={choice === null}
        onClick={() => setChecked(true)}
      >
        Check reasoning
      </button>
    </Explore>
  );
}
