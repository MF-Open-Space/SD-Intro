# 04 — Revisiting Decisions as Needs Change

**Learning objective:** Recognize when a design decision needs reconsideration and reason about the change.

A design decision is made using the information available at the time. New requirements, observations or constraints can make a previous choice less suitable. Revisiting it is a normal part of engineering.

## Example

The school originally chose one web application because teachers could access the network. Later, staff confirm that some classrooms regularly lose connectivity and attendance must still be recorded.

The original connected design does not support recording during an outage. Before changing the architecture, compare possible responses: improve classroom connectivity, or allow recording without a network and send records later. The first is suitable only if the underlying need permits it; if recording during outages is mandatory, the software needs a way to support that behavior.

Identify which parts of the original design can remain. Reporting and permission rules may still be relevant. Investigate the new recording behavior before deciding how to implement it.

## Visual learning board

![Visual explanation of this lesson](diagrams/04-revisiting-decisions.svg)

[Editable Excalidraw board](diagrams/04-revisiting-decisions.excalidraw) — download and open in [Excalidraw](https://excalidraw.com/).

## Practice

The club now needs to let members cancel reservations themselves. What should you reconsider?

<details>
<summary>Suggested answer</summary>

Clarify who may cancel and when. Review the booking rules, screens and stored records. The new capability does not automatically require a different overall architecture.

</details>

**Apply with Engineering Thinking Framework:** Revisit Frame or Design when Build or Verify reveals new information. Check that changed behavior satisfies the updated expectations.

**Module complete:** Compare at least two approaches, justify a choice, record key assumptions and explain what would make you reconsider it. [Continue to Module 05 — Design Communication](../05-design-communication/01-design-walkthrough.md).
