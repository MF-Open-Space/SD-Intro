# 03 — Documenting Key Assumptions

**Learning objective:** Record assumptions that influence a design and identify how to check them.

An assumption is something we treat as true without having confirmed it. During design, assumptions help us move forward despite uncertainty. Recording important ones makes it easier to revisit decisions later.

Focus on assumptions that could change the design if they turn out to be false. A short note is usually enough.

## Example

| Assumption | Decision it affects | How to check |
| --- | --- | --- |
| Teachers have network access during class. | Use a connected web application. | Check connectivity in classrooms. |
| Staff do not need independent interface releases. | Keep both interfaces in one application. | Discuss release needs with staff and maintainers. |

Record what is known separately from what is assumed. When an assumption is confirmed or disproved, update the note and reconsider the affected decision if necessary.

## Visual learning board

![Visual explanation of this lesson](diagrams/03-assumptions.svg)

[Editable Excalidraw board](diagrams/03-assumptions.excalidraw) — download and open in [Excalidraw](https://excalidraw.com/).

## Practice

A room reservation application assumes members have access to a browser when they need to book. Why does this matter, and how could you check it?

<details>
<summary>Suggested answer</summary>

It influences whether a browser-based interface is sufficient. Ask members about their devices and observe how they currently make reservations.

</details>

**Apply with Engineering Thinking Framework:** Frame identifies assumptions; Design records their consequences; Build and Verify can provide evidence to resolve them.

**Next:** [Revisiting Decisions as Needs Change](04-revisiting-decisions.md).
