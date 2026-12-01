# 03 — Sketching a High-Level Architecture

**Learning objective:** Represent the main system elements, their responsibilities and interactions in a candidate design.

A high-level architecture shows the main parts of a system and how they interact. It helps us explain where responsibilities belong and how information moves.

## Example

```mermaid
flowchart LR
    T[Teacher] --> A[Attendance application]
    M[Administrator] --> A
    A --> D[(Attendance records)]
```

The application provides screens for teachers and administrators, checks permissions and handles attendance operations. The record store keeps the data. When a teacher saves attendance, the application checks the request, stores the record and reports the result. When an administrator opens a report, the application reads the relevant records and displays them.

This is one candidate design for the baseline requirements. It need not specify every class or endpoint. If the school later requires recording without a network, we would revisit this design rather than assume it already supports that behavior.

## Visual learning board

![Visual explanation of this lesson](diagrams/03-high-level-architecture.svg)

[Editable Excalidraw board](diagrams/03-high-level-architecture.excalidraw) — download and open in [Excalidraw](https://excalidraw.com/).

## Practice

Sketch a reservation application and its record store. Describe what happens when a member requests an available room.

<details>
<summary>Suggested answer</summary>

The member submits a request to the application. It checks availability and the booking rules, stores the accepted reservation and displays confirmation. The sketch does not by itself prove those checks work.

</details>

**Apply with Engineering Thinking Framework:** Design communicates a candidate solution and identifies where guarantees must be enforced.

**Next:** [Choosing What to Explore](04-design-exploration.md).
