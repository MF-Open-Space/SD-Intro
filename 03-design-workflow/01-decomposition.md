# 01 — Breaking Down the Problem

**Learning objective:** Identify responsibilities from requirements without prematurely choosing components or technologies.

Decomposition means breaking a problem into smaller responsibilities so we can understand and organize it. A responsibility describes work that the system must perform.

## Example

| Requirement | Responsibility |
| --- | --- |
| Teachers mark attendance. | Record student statuses. |
| Authorized staff correct records. | Check permission and update records. |
| Administrators review attendance. | Retrieve and display records. |

These responsibilities may be grouped inside one application. Cohesion means keeping closely related work together. Coupling describes how much one part depends on another. For instance, report formatting should not need to know how the attendance screen is drawn.

A responsibility is not automatically a separate service. Start with understandable groups of work, then decide how to organize them.

## Visual learning board

![Visual explanation of this lesson](diagrams/01-decomposition.svg)

[Editable Excalidraw board](diagrams/01-decomposition.excalidraw) — download and open in [Excalidraw](https://excalidraw.com/).

## Practice

Identify three responsibilities for a room reservation system.

<details>
<summary>Suggested answer</summary>

Show available rooms, manage reservations, and let administrators review bookings. These can all be parts of one application.

</details>

**Apply with Engineering Thinking Framework:** Design uses requirements and guarantees to identify responsibilities before choosing a structure.

**Next:** [Estimating Scale of Use](02-scale.md).
