# 02 — Evaluating Design Trade-offs

**Learning objective:** Compare alternatives using requirements and constraints, and explain the consequences of a choice.

A trade-off occurs when gaining an advantage involves accepting a cost or limitation. A design is appropriate when its benefits address the actual needs and its costs are acceptable.

First check whether each option can satisfy mandatory requirements. Then compare the remaining options using criteria that matter to the project.

## Example

Consider the two attendance application designs from the previous lesson.

| Criterion | One web application | Separate applications |
| --- | --- | --- |
| Deployment | One application to deploy. | Separate interfaces to deploy. |
| Interface changes | Changes can be released together. | Interfaces can be released separately. |
| Maintenance | Fewer application parts to maintain. | More parts to coordinate. |

If the school has a small maintenance team and no need for independent interface releases, one application is a reasonable starting choice. Both designs still need to enforce permissions and protect records. The comparison does not prove either implementation is correct.

## Visual learning board

![Visual explanation of this lesson](diagrams/02-trade-offs.svg)

[Editable Excalidraw board](diagrams/02-trade-offs.excalidraw) — download and open in [Excalidraw](https://excalidraw.com/).

## Practice

The club has one developer and no requirement for independently released member and administrator interfaces. Which approach would you start with, and why?

<details>
<summary>Suggested answer</summary>

One application is a reasonable choice because it reduces deployment and maintenance work. Revisit the decision if independent releases become important.

</details>

**Apply with Engineering Thinking Framework:** Design connects decisions to requirements rather than technology preferences.

**Next:** [Documenting Key Assumptions](03-assumptions.md).
