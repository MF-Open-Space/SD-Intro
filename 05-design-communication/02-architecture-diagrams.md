# 02 — Drawing Clear Architecture Diagrams

**Learning objective:** Choose a useful diagram and make its elements and relationships understandable.

A diagram is a visual explanation, not a complete description of a system. Decide what question it should answer before drawing it.

A structural diagram shows the main parts and their relationships. An interaction diagram shows how those parts collaborate during a particular operation.

## Example

The following interaction diagram explains how attendance is saved.

```mermaid
sequenceDiagram
    actor T as Teacher
    participant A as Attendance application
    participant D as Record store
    T->>A: Submit attendance
    Note over A: Check permission and input
    A->>D: Save record
    D-->>A: Save succeeded
    A-->>T: Confirm attendance saved
```

This shows a successful interaction, not every possible outcome. The structural diagram in [Module 03](../03-design-workflow/03-high-level-architecture.md) answers a different question: what are the main parts of the system?

Use meaningful names, label interactions when needed, and avoid details unrelated to the question. A simple sketch is often enough; a formal notation is optional.

## Visual learning board

![Visual explanation of this lesson](diagrams/02-architecture-diagrams.svg)

[Editable Excalidraw board](diagrams/02-architecture-diagrams.excalidraw) — download and open in [Excalidraw](https://excalidraw.com/).

## Practice

Draw the successful interaction when a club member reserves a room. Identify one outcome not shown.

<details>
<summary>Suggested answer</summary>

The member requests a reservation. The application checks availability and booking rules, stores the accepted reservation, then confirms it. A rejected request for an unavailable room is a separate outcome to consider.

</details>

**Apply with Engineering Thinking Framework:** Design makes structure and behavior explicit when doing so helps understanding.

**Next:** [Explaining Decisions and Alternatives](03-explaining-decisions.md).
