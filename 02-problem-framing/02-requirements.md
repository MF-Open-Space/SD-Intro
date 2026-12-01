# 02 — Defining Functional and Quality Requirements

**Learning objective:** Distinguish required behavior, quality expectations and domain rules, and express them in verifiable terms.

A functional requirement describes what the system must do. A quality requirement describes how well it must behave under particular conditions. A business rule describes a policy or restriction from the domain.

## Example

| Type | Attendance example |
| --- | --- |
| Functional | A teacher can save and retrieve a class attendance record. |
| Quality | The daily report opens within two seconds on the school network with 600 students' records for that day. |
| Business rule | Only the assigned teacher or an authorized administrator can correct a class record. |

The numbers are examples, not measured targets. Agree on them with stakeholders. An acceptance criterion makes an expectation checkable: save a class record, reopen it, and confirm that the recorded statuses are unchanged.

Avoid vague words such as “fast” without explaining the operation and conditions. Requirements describe expectations; the design determines how to satisfy them.

## Visual learning board

![Visual explanation of this lesson](diagrams/02-requirements.svg)

[Editable Excalidraw board](diagrams/02-requirements.excalidraw) — download and open in [Excalidraw](https://excalidraw.com/).

## Practice

Write a functional requirement, a quality requirement and a business rule for room reservations.

<details>
<summary>Suggested answer</summary>

Members can reserve an available room. The availability page loads within an agreed time under normal use. A room cannot be booked during maintenance. Check each expectation separately.

</details>

**Apply with Engineering Thinking Framework:** Frame defines expectations; Design determines how to satisfy them; Verify evaluates the evidence.

**Next:** [Identifying Design Constraints](03-constraints.md).
