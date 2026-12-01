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

export function CandidateDiagram({
  separate,
  release = false,
}: {
  separate: boolean;
  release?: boolean;
}) {
  const compact = useCompact();
  return (
    <Canvas
      width={compact ? 360 : 800}
      height={compact ? 420 : 300}
      label={
        separate
          ? `Separate teacher and administrator interfaces share a backend${release ? "; only the teacher interface is being released" : ""}`
          : `One application groups both interfaces${release ? " in a shared release" : ""}`
      }
    >
      {separate ? (
        <>
          <Box
            x={compact ? 15 : 50}
            y={35}
            w={compact ? 155 : 275}
            h={85}
            label={compact ? "Teacher\ninterface" : "Teacher interface"}
            tone={release ? "amber" : "blue"}
            active={release}
          />
          <Box
            x={compact ? 190 : 475}
            y={35}
            w={compact ? 155 : 275}
            h={85}
            label={compact ? "Admin\ninterface" : "Administrator interface"}
          />
          <Edge
            d={compact ? "M92 120V185H180V230" : "M187 120V175H400V200"}
            active={release}
          />
          <Edge d={compact ? "M267 120V185H180V230" : "M612 120V175H400V200"} />
          <Box
            x={compact ? 45 : 210}
            y={compact ? 240 : 210}
            w={compact ? 270 : 380}
            h={85}
            label="Shared backend"
            sub="Attendance behavior and records"
            tone="green"
          />
        </>
      ) : (
        <>
          <rect
            className="system-boundary"
            x={compact ? 20 : 65}
            y={20}
            width={compact ? 320 : 670}
            height={compact ? 225 : 135}
            rx="16"
          />
          <text className="boundary-label" x={compact ? 40 : 90} y="47">
            One application{release ? " · shared release" : ""}
          </text>
          <Box
            x={compact ? 50 : 100}
            y={70}
            w={compact ? 260 : 260}
            h={65}
            label="Teacher screen"
            tone={release ? "amber" : "blue"}
            active={release}
          />
          <Box
            x={compact ? 50 : 440}
            y={compact ? 155 : 70}
            w={compact ? 260 : 260}
            h={65}
            label="Administrator screen"
            tone={release ? "amber" : "blue"}
            active={release}
          />
          <Edge
            d={compact ? "M180 245V290" : "M400 155V200"}
            active={release}
          />
          <Box
            x={compact ? 50 : 210}
            y={compact ? 300 : 210}
            w={compact ? 260 : 380}
            h={75}
            label="Record store"
            sub="Shared attendance data"
            tone="green"
          />
        </>
      )}
    </Canvas>
  );
}

export function Candidates() {
  const [choice, setChoice] = useState("One application");
  const [release, setRelease] = useState(false);
  const separate = choice === "Separate interfaces";
  return (
    <Explore
      title="Change the organization, keep the need"
      reset={() => {
        setChoice("One application");
        setRelease(false);
      }}
      status={
        <>
          <strong>{choice}</strong>
          <p>
            {separate
              ? "Teacher and administrator interfaces can be released separately. They still share attendance behavior and must respect the same rules."
              : "Both screens belong to one application. Releasing that application is a shared deployment decision."}
          </p>
          <p>
            {release
              ? separate
                ? "This model highlights a teacher-interface release. Independent interfaces can reduce release coupling, while adding coordination work."
                : "This model highlights the shared application release. Both screens are part of the same deployment unit."
              : "Compare the structures, then model a teacher-screen release. Neither structure is automatically better."}
          </p>
        </>
      }
    >
      <Choices
        label="Candidate architecture"
        items={["One application", "Separate interfaces"]}
        selected={choice}
        onSelect={(v) => {
          setChoice(v);
          setRelease(false);
        }}
      />
      <CandidateDiagram separate={separate} release={release} />
      <div className="activity-controls">
        <button
          className="primary-button"
          onClick={() => setRelease((v) => !v)}
        >
          {release
            ? "Clear release highlight"
            : "Model a teacher-screen release"}
        </button>
      </div>
    </Explore>
  );
}

export function Tradeoffs() {
  const [independent, setIndependent] = useState(false);
  const [team, setTeam] = useState("Small team");
  const [choice, setChoice] = useState("One application");
  return (
    <Explore
      title="Compare consequences against the actual priorities"
      reset={() => {
        setIndependent(false);
        setTeam("Small team");
        setChoice("One application");
      }}
      status={
        <>
          <strong>A justified choice is conditional.</strong>
          <p>
            {independent
              ? "Independent interface releases now matter. Separate interfaces support that priority, with more deployment and coordination work."
              : "There is no requirement for independent interface releases. One application remains a reasonable simple starting point."}
          </p>
          <p>
            {team === "Small team"
              ? "A small maintenance team makes the cost of extra parts particularly relevant."
              : "More maintenance capacity may make extra coordination manageable; it does not make it necessary."}{" "}
            {choice === "Separate interfaces" && !independent
              ? "Explain what benefit justifies the extra parts in your chosen design."
              : choice === "One application" && independent
                ? "Explain how a shared release process can satisfy the new release needs, or reconsider it."
                : "Your chosen structure fits this priority, but its implementation still needs verification."}
          </p>
        </>
      }
    >
      <label className="check-control">
        <input
          type="checkbox"
          checked={independent}
          onChange={(e) => setIndependent(e.target.checked)}
        />{" "}
        Independent interface releases are important
      </label>
      <label className="select-control">
        Maintenance capacity
        <select value={team} onChange={(e) => setTeam(e.target.value)}>
          <option>Small team</option>
          <option>More maintenance capacity</option>
        </select>
      </label>
      <Choices
        label="Your architecture choice"
        items={["One application", "Separate interfaces"]}
        selected={choice}
        onSelect={setChoice}
      />
      <CandidateDiagram separate={choice === "Separate interfaces"} />
      <div className="tradeoff-grid">
        <div>
          <h3>One application</h3>
          <p>Fewer deployment parts.</p>
          <p>Interfaces are released together.</p>
        </div>
        <div>
          <h3>Separate interfaces</h3>
          <p>Independent interface releases.</p>
          <p>More parts to coordinate.</p>
        </div>
      </div>
    </Explore>
  );
}

export function Assumptions() {
  const [evidence, setEvidence] = useState("Not checked");
  return (
    <Explore
      title="Test the belief behind a design decision"
      reset={() => setEvidence("Not checked")}
      status={
        <>
          <strong>
            {evidence === "Network unavailable"
              ? "The assumption is contradicted."
              : evidence === "Network available"
                ? "The hypothetical observation supports the assumption."
                : "The belief is still unconfirmed."}
          </strong>
          <p>
            {evidence === "Network unavailable"
              ? "A connected-only design cannot provide recording during an outage. Clarify the requirement and reconsider the affected decision."
              : evidence === "Network available"
                ? "Connected recording may fit this condition. Keep the evidence and its limits with the decision."
                : "“Teachers have classroom network access” influences the design. Visit classrooms or obtain reliable evidence instead of silently assuming it is true."}
          </p>
          <p>
            The controls model alternative observations; they do not report a
            real school assessment.
          </p>
        </>
      }
    >
      <Choices
        label="Model an observation"
        items={["Not checked", "Network available", "Network unavailable"]}
        selected={evidence}
        onSelect={setEvidence}
      />
      <Chain
        label={`Network assumption is ${evidence.toLowerCase()}, affecting the connected-design decision`}
        active={evidence === "Not checked" ? 0 : 2}
        nodes={[
          {
            label: "Network access",
            sub: "An influential assumption",
            tone: "amber",
          },
          { label: evidence, sub: "A hypothetical observation" },
          {
            label:
              evidence === "Network unavailable"
                ? "Reconsider the design"
                : evidence === "Network available"
                  ? "Supported for this context"
                  : "Decision still depends on it",
            sub: "Connected attendance application",
            tone: evidence === "Network available" ? "green" : "amber",
          },
        ]}
      />
    </Explore>
  );
}

const evolutionSteps = [
  [
    "Original context",
    "School computers have a working network. A connected application is a candidate design.",
  ],
  [
    "A confirmed new requirement",
    "Some classrooms lose connectivity, and recording during outages is mandatory. The old design no longer covers the need.",
  ],
  [
    "Compare responses",
    "Improving connectivity only fits if it satisfies the actual need. Mandatory offline recording requires a way to preserve records without a connection.",
  ],
  [
    "Investigate the changed responsibility",
    "Explore recording locally and sending records later. Keep reporting and permission rules where they still apply. Synchronization mechanisms are beyond this introductory model.",
  ],
];
export function Evolution() {
  const [step, setStep] = useState(0);
  const compact = useCompact();
  return (
    <Explore
      title="Let a new requirement change the design"
      step={step}
      total={4}
      reset={() => setStep(0)}
      status={
        <>
          <strong>{evolutionSteps[step][0]}</strong>
          <p>{evolutionSteps[step][1]}</p>
        </>
      }
    >
      <Canvas
        width={compact ? 360 : 800}
        height={compact ? 470 : 330}
        label={
          step >= 3
            ? "Candidate evolution adds local pending records before sending to the central application"
            : "Original connected design cannot record during a network outage"
        }
      >
        <Box
          x={compact ? 55 : 35}
          y={compact ? 25 : 105}
          w={compact ? 250 : 215}
          label="Teacher’s screen"
          sub={
            step >= 1 ? "Network can be unavailable" : "Working school network"
          }
          tone={step >= 1 ? "amber" : "blue"}
        />
        <Edge
          d={compact ? "M180 101V180" : "M250 143H535"}
          dashed={step >= 1}
          label={
            compact
              ? undefined
              : step === 0
                ? "Connected operation"
                : step < 3
                  ? "Cannot send during an outage"
                  : "Send when connected"
          }
          x={400}
          y={117}
        />
        <Box
          x={compact ? 55 : 545}
          y={compact ? 195 : 105}
          w={compact ? 250 : 220}
          label="Central application"
          sub="Permissions · records · reports"
          tone="green"
        />
        {step >= 3 && (
          <>
            <Box
              x={compact ? 55 : 35}
              y={compact ? 355 : 245}
              w={compact ? 250 : 215}
              label="Local pending records"
              sub="New responsibility to explore"
              tone="amber"
            />
            <Edge d={compact ? "M70 101V392H45" : "M142 181V235"} active />
          </>
        )}
      </Canvas>
      <StepControls step={step} count={4} setStep={setStep} />
    </Explore>
  );
}
