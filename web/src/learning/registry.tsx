import type { ComponentType } from "react";
import { Purpose, Boundaries, Stakeholders, Goals } from "./Foundations";
import { Problem, Requirements, Constraints, Scope } from "./Framing";
import { Decomposition, Scale, Architecture, Exploration } from "./Workflow";
import { Candidates, Tradeoffs, Assumptions, Evolution } from "./Decisions";
import { Walkthrough, Views, Rationale, Review } from "./Communication";
const activities: Record<string, ComponentType> = {
  "01-foundations/01-purpose": Purpose,
  "01-foundations/02-systems-and-boundaries": Boundaries,
  "01-foundations/03-stakeholders": Stakeholders,
  "01-foundations/04-goals-and-success": Goals,
  "02-problem-framing/01-problem-statement": Problem,
  "02-problem-framing/02-requirements": Requirements,
  "02-problem-framing/03-constraints": Constraints,
  "02-problem-framing/04-scope-and-assumptions": Scope,
  "03-design-workflow/01-decomposition": Decomposition,
  "03-design-workflow/02-scale": Scale,
  "03-design-workflow/03-high-level-architecture": Architecture,
  "03-design-workflow/04-design-exploration": Exploration,
  "04-design-decisions/01-candidate-approaches": Candidates,
  "04-design-decisions/02-trade-offs": Tradeoffs,
  "04-design-decisions/03-assumptions": Assumptions,
  "04-design-decisions/04-revisiting-decisions": Evolution,
  "05-design-communication/01-design-walkthrough": Walkthrough,
  "05-design-communication/02-architecture-diagrams": Views,
  "05-design-communication/03-explaining-decisions": Rationale,
  "05-design-communication/04-design-review": Review,
};
export const hasActivity = (id: string) => Boolean(activities[id]);
export function LessonActivity({ id }: { id: string }) {
  const Component = activities[id];
  return Component ? <Component /> : null;
}
