# 02 — Systems, Components and Boundaries

**Learning objective:** Identify a system, its environment, its components and its interfaces.

A system is a collection of elements working together toward a purpose. A component is a part with a responsibility. A boundary separates the system we are designing from its environment. An interface is how two elements interact.

## Example

Teachers record attendance and administrators review records. Both are outside the attendance software, even though they are part of the wider school system.


The application and its record store are inside the software boundary. The teacher and administrator interact with it through an interface, such as a screen. A boundary helps us decide what our software is responsible for.

## Visual learning board

![Visual explanation of this lesson](diagrams/02-systems-and-boundaries.svg)

[Editable Excalidraw board](diagrams/02-systems-and-boundaries.excalidraw) — download and open in [Excalidraw](https://excalidraw.com/).

## Practice

Draw a boundary around a meeting-room reservation application. Show a member and an administrator outside it. Name one responsibility inside and one outside.

<details>
<summary>Suggested answer</summary>

Managing reservations is inside. Cleaning the rooms is outside. Both matter to the club, but the software need not perform both tasks.

</details>

**Apply with Engineering Thinking Framework:** Frame establishes scope; Design assigns responsibilities and defines interfaces.

**Next:** [Stakeholders and Their Needs](03-stakeholders.md).
