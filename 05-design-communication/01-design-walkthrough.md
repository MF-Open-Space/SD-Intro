# 01 — Structuring a Design Walkthrough

**Learning objective:** Explain a proposed design in an order that helps others understand it.

A design walkthrough is a guided explanation of a solution. Its purpose is to help others understand what the system does, how it is organized and why it was designed that way.

Start with the problem, then explain the main requirements, the proposed structure and an example of its behavior. Finish with important decisions and open questions. Adjust the detail to your audience: a teacher and a developer may need different explanations of the same design.

## Example

For the attendance system:

1. Teachers need to record attendance; administrators need to review it.
2. The system must save records and restrict corrections to authorized staff.
3. One web application provides both interfaces and uses a shared record store.
4. A teacher submits attendance; the application checks the request, saves the record and confirms the result.
5. One application keeps maintenance simple. Classroom connectivity still needs confirmation.

This explanation makes the design understandable without describing every implementation detail.

## Visual learning board

![Visual explanation of this lesson](diagrams/01-design-walkthrough.svg)

[Editable Excalidraw board](diagrams/01-design-walkthrough.excalidraw) — download and open in [Excalidraw](https://excalidraw.com/).

## Practice

Explain the room reservation design to a club administrator in four or five sentences.

<details>
<summary>Suggested answer</summary>

Members need to find and reserve available rooms. The application checks booking rules and stores accepted reservations. Administrators review bookings through a separate screen in the same application. We chose one application to simplify maintenance. We still need to confirm the cancellation policy.

</details>

**Apply with Engineering Thinking Framework:** Design communicates the reasoning that guides Build.

**Next:** [Drawing Clear Architecture Diagrams](02-architecture-diagrams.md).
