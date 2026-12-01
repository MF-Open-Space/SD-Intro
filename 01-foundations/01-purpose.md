# 01 — The Purpose of System Design

**Learning objective:** Explain why system design matters and distinguish design from implementation.

System design means deciding how a system should be organized and how its parts should work together to meet a need. Implementation turns those decisions into working software.

## Example

A school wants to replace paper attendance sheets. Before choosing a language or database, ask: who records attendance, where should records be kept, and who needs to see them?

A simple design might describe a teacher's screen, an application that handles attendance, and a place to store records. We can sketch this before writing code, then revise it as we learn.

System design is useful even for small applications. A sketch and a few clear decisions may be enough. More complex needs may require more detailed designs.

## Visual learning board

![Visual explanation of this lesson](diagrams/01-purpose.svg)

[Editable Excalidraw board](diagrams/01-purpose.excalidraw) — download and open in [Excalidraw](https://excalidraw.com/).

## Practice

A club wants an application to reserve meeting rooms. Give one design question and one implementation question.

<details>
<summary>Suggested answer</summary>

Design: how will members find available rooms? Implementation: how will the chosen language display the available rooms?

</details>

**Apply with Engineering Thinking Framework:** Frame the need before committing to a solution; revisit design decisions during Build and Verify.

**Next:** [Systems, Components and Boundaries](02-systems-and-boundaries.md).
