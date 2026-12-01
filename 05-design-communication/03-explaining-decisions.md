# 03 — Explaining Decisions and Alternatives

**Learning objective:** Communicate a design decision using its context, rationale and limitations.

A design decision is easier to evaluate when others understand why it was made. Naming a technology or showing a diagram is not enough to explain the reasoning.

For an important decision, record what was chosen, why it fits the requirements, what alternative was considered and what limitation remains. A few sentences may be sufficient.

## Example

**Decision:** Use one web application with teacher and administrator screens.

**Reason:** The school has a small maintenance team and does not require independent releases of the two interfaces.

**Alternative:** Separate applications sharing a backend. This allows independent interface releases but adds deployment and coordination work.

**Limitation:** The connected design assumes reliable network access when recording attendance. Reconsider it if recording during outages becomes mandatory.

This explanation helps another developer understand the choice without assuming that one application is always the best design.

## Visual learning board

![Visual explanation of this lesson](diagrams/03-explaining-decisions.svg)

[Editable Excalidraw board](diagrams/03-explaining-decisions.excalidraw) — download and open in [Excalidraw](https://excalidraw.com/).

## Practice

Explain why the club might choose a browser-based reservation application rather than a dedicated mobile application.

<details>
<summary>Suggested answer</summary>

If members already have suitable browsers and the club does not need mobile-specific features, a browser-based application may reduce installation and maintenance work. A dedicated mobile application remains an alternative if those needs change. Confirm device access before committing.

</details>

**Apply with Engineering Thinking Framework:** Design records consequential decisions and their rationale; Build can revisit them when new information emerges.

**Next:** [Reviewing and Validating a Design Critically](04-design-review.md).
