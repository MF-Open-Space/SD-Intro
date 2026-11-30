# 04 — Product Goals and Success Criteria

**Learning objective:** Translate a stakeholder need into an observable outcome and distinguish product success from system requirements.

A product goal describes an improvement we want to achieve. A success criterion describes the evidence we will use to judge whether that improvement occurred. A system requirement describes behavior or a quality the software must provide.

## Example

| Concept | Attendance example |
| --- | --- |
| Need | Teachers spend too much time recording attendance. |
| Product goal | Reduce attendance-recording effort. |
| Success criterion | In a pilot, teachers can record attendance for a class of 30 students within two minutes. |
| Functional requirement | Teachers can record attendance for an assigned class during an internet outage. |
| Quality requirement | The recording workflow meets an agreed time target under specified operating conditions. |

The two-minute target is illustrative. Establish a baseline, agree on a target with stakeholders and define measurement conditions before treating it as a commitment.

A successful software test is not necessarily evidence of product success. A test can demonstrate that records are saved offline; only evaluation with the intended users can show whether the workflow actually reduces effort.

Design decisions should be traceable to goals or requirements. If a proposed feature contributes to neither, reconsider whether it is needed.

## Practice

For the meeting-room reservation system, define one product goal, one measurable success criterion and one functional requirement. Explain how you would collect evidence for the criterion.

<details>
<summary>Suggested answer</summary>

Goal: reduce booking conflicts. Criterion: fewer conflicting reservations per week during a pilot compared with the previous booking process, using a target agreed after measuring the baseline. Requirement: reject overlapping confirmed reservations for the same room. Compare conflict records before and during the pilot; separately test concurrent booking attempts.

</details>

**Apply with Engineering Thinking Framework:** Frame establishes success criteria; Verify checks software behavior and evaluates actual outcomes.

**Module complete:** You can now explain why design matters, identify boundaries and stakeholders, and connect design decisions to intended outcomes. Module 02 will develop problem framing and requirements in more depth.
