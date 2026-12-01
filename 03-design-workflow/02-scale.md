# 02 — Estimating Scale of Use

**Learning objective:** Make rough, explicit workload estimates and use them to guide design decisions.

Scale describes how much work a system needs to handle. A rough estimate helps us decide whether the proposed design needs further investigation. Start with users, operations and data volume.

## Example

Suppose a school has 600 students, six attendance sessions per day and 200 school days per year. Assume one record per student per session.

| Quantity | Estimate |
| --- | --- |
| Daily records | 600 × 6 = 3,600 |
| Yearly records | 3,600 × 200 = 720,000 |
| Raw record data at 500 bytes each | About 360 MB per year |

The figures are hypothetical and exclude other storage needs. Many teachers may record attendance at the beginning of a session, so demand is not spread evenly throughout the day. A rough estimate tells us what to investigate; it does not prove that a particular design will handle the workload.

## Visual learning board

![Visual explanation of this lesson](diagrams/02-scale.svg)

[Editable Excalidraw board](diagrams/02-scale.excalidraw) — download and open in [Excalidraw](https://excalidraw.com/).

## Practice

A club has 100 members making two reservations each week. Estimate bookings over 52 weeks.

<details>
<summary>Suggested answer</summary>

About 10,400 bookings. Some days may be busier than others, so yearly totals alone do not describe peak demand.

</details>

**Apply with Engineering Thinking Framework:** Frame establishes expected usage; Design uses estimates to compare solutions; Verify measures actual behavior.

**Next:** [Sketching a High-Level Architecture](03-high-level-architecture.md).
