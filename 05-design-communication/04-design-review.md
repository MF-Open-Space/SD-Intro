# 04 — Reviewing and Validating a Design Critically

**Learning objective:** Identify gaps in a proposed design and distinguish a plausible solution from demonstrated behavior.

A design review examines whether a proposed solution addresses its requirements and whether its assumptions and decisions are reasonable. Validation asks whether the solution addresses the actual need. Reviewing a design can reveal gaps before implementation, but a review alone cannot establish that the finished software works.

## Example

Review the attendance application against three expectations.

| Expectation | Review question | Further evidence |
| --- | --- | --- |
| Authorized staff can correct records. | Where are permissions checked? | Test allowed and forbidden corrections. |
| Saved attendance remains available. | Where are records stored? | Save and reopen a record. |
| Recording takes less effort. | Is the proposed screen suitable? | Observe teachers using a prototype or working application. |

If a question exposes a gap, revise the design. If an answer depends on actual behavior, plan a suitable check. State what remains uncertain rather than claiming the design is proven.

## Visual learning board

![Visual explanation of this lesson](diagrams/04-design-review.svg)

[Editable Excalidraw board](diagrams/04-design-review.excalidraw) — download and open in [Excalidraw](https://excalidraw.com/).

## Practice

An agent proposes a reservation application and says it prevents double bookings. What would you ask before accepting that claim?

<details>
<summary>Suggested answer</summary>

Ask where and how the booking rule is enforced. Check that an already reserved room cannot be booked for the same period, including when requests overlap. A diagram or the agent's assurance is not sufficient evidence.

</details>

**Apply with Engineering Thinking Framework:** Design reviews the proposed solution; Verify evaluates actual evidence and feeds discoveries back into Frame, Design or Build.

**Course complete:** Apply the concepts to a small project, explain your design and identify how you would check its behavior. Continue with [Engineering Thinking Framework](https://github.com/MF-Open-Space/ETF).
