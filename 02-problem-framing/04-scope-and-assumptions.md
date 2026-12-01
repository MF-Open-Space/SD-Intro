# 04 — Setting Scope and Assumptions

**Learning objective:** Define what a design must address and identify uncertain beliefs that could affect it.

Scope describes what is included and excluded from the current effort. An assumption is something we believe but have not confirmed. Scope helps us avoid solving unrelated problems; assumptions reveal what we still need to learn.

## Example

For the first attendance system:

- In scope: record, correct and review attendance; maintain a simple list of students and classes.
- Out of scope: fees, grades and enrollment management.
- Assumption: teachers have access to school computers and a working network during attendance recording.

Check the assumption by visiting classrooms or asking staff. If it is false, the design may need to change. We do not need to solve that alternative scenario before confirming it.

## Visual learning board

![Visual explanation of this lesson](diagrams/04-scope-and-assumptions.svg)

[Editable Excalidraw board](diagrams/04-scope-and-assumptions.excalidraw) — download and open in [Excalidraw](https://excalidraw.com/).

## Practice

Exclude one feature from the first room reservation system and identify an assumption worth checking.

<details>
<summary>Suggested answer</summary>

Exclude payment processing. Assume members know which rooms they may reserve; confirm that policy with the club before designing the reservation workflow.

</details>

**Apply with Engineering Thinking Framework:** Frame establishes scope and assumptions; revisit both whenever Design, Build or Verify reveals new information.

**Module complete:** Combine the problem statement, goals, requirements, constraints, scope and open assumptions into a short design brief. [Module 03 — Design Workflow](../03-design-workflow/01-decomposition.md) explores how to turn that brief into a candidate architecture.
