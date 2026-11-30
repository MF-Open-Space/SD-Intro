# 01 — The Purpose of System Design

**Learning objective:** Explain why system design matters and distinguish design from implementation.

System design is the activity of deciding how a system should be organized and behave to meet its needs and constraints. It connects what people want to accomplish with a technical solution that can actually support them.

Implementation realizes those decisions in working software. Design and implementation inform each other: a prototype may reveal that a design assumption was wrong.

## Example

A school wants to replace manual attendance records. Choosing a database or a mobile framework immediately does not answer the important design questions:

- How will teachers record attendance during an internet outage?
- How will corrections be handled?
- How will administrators obtain reliable records?

These questions concern behavior, responsibilities and constraints. A design proposes how to address them. Code makes that proposal executable; verification tests whether it works.

System design applies to small applications as well as large distributed systems. The depth of design should reflect the cost of mistakes, uncertainty and the complexity of the problem. A simple application may need only a sketch and a few decisions.

## Practice

A club asks for an application to reserve meeting rooms. Identify one design question and one implementation question.

<details>
<summary>Suggested answer</summary>

Design: What should happen when two members reserve the same room at the same time? Implementation: How will the chosen data store enforce the agreed reservation rule? The distinction concerns the question being asked, not a rigid separation of activities.

</details>

**Apply with Engineering Thinking Framework:** Frame the need before committing to a solution; revisit design decisions during Build and Verify.

**Next:** [Systems, Components and Boundaries](02-systems-and-boundaries.md).
