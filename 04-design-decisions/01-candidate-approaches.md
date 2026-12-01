# 01 — Generating Candidate Approaches

**Learning objective:** Identify more than one reasonable way to meet a design need.

A candidate approach is a possible solution to a problem. Generating alternatives helps us avoid committing to the first idea that comes to mind.

Start with the same requirements for each option. Change a meaningful design choice, not merely the name of a technology. Two alternatives are often enough to begin a useful comparison.

## Example

The school needs teachers to record attendance and administrators to review it. Assume a working school network and existing computers.

- **Approach A:** One web application with separate teacher and administrator screens, using a shared record store.
- **Approach B:** Separate teacher and administrator applications, using a shared attendance backend.

Both could provide the required behavior. The first groups the interfaces together; the second allows them to evolve separately. Neither is automatically better.

## Visual learning board

![Visual explanation of this lesson](diagrams/01-candidate-approaches.svg)

[Editable Excalidraw board](diagrams/01-candidate-approaches.excalidraw) — download and open in [Excalidraw](https://excalidraw.com/).

## Practice

A club needs members to reserve rooms and administrators to manage bookings. Propose two ways to organize the application.

<details>
<summary>Suggested answer</summary>

Use one application with member and administrator screens, or two applications sharing a booking backend. Both must respect the same booking rules.

</details>

**Apply with Engineering Thinking Framework:** Design explores alternatives before committing to a solution.

**Next:** [Evaluating Design Trade-offs](02-trade-offs.md).
