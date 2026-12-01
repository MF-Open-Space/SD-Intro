# Introduction to System Design

A concise introduction to the reasoning behind software system design. Learn to frame a problem, identify system boundaries, develop a design, evaluate alternatives and communicate decisions before studying advanced architectural patterns.

[Open the visual learning website](https://mf-open-space.github.io/SD-Intro/).

All twenty lessons include interactive visual exploration, the original course notes, static and editable boards, and practice. The interactive models use illustrative inputs to explain concepts; they are not production-system simulations.

This course complements [Engineering Thinking Framework](https://github.com/MF-Open-Space/ETF). The course teaches concepts; Engineering Thinking Framework provides a practical process for applying them: Frame → Design → Build → Verify.

## Curriculum

The five-module structure follows the roadmap.sh AI Tutor outline supplied during course development. Quality attributes and validation are explicitly included within the existing lessons rather than adding more modules.

| Module | Lessons | ET application |
| --- | --- | --- |
| 01 — Foundations | [Purpose of system design](01-foundations/01-purpose.md); [Systems, components and boundaries](01-foundations/02-systems-and-boundaries.md); [Stakeholders and their needs](01-foundations/03-stakeholders.md); [Product goals and success criteria](01-foundations/04-goals-and-success.md) | Frame, Design |
| 02 — Problem Framing | [Clarifying the problem statement](02-problem-framing/01-problem-statement.md); [Defining functional and quality requirements](02-problem-framing/02-requirements.md); [Identifying design constraints](02-problem-framing/03-constraints.md); [Setting scope and assumptions](02-problem-framing/04-scope-and-assumptions.md) | Frame |
| 03 — Design Workflow | [Breaking down the problem](03-design-workflow/01-decomposition.md); [Estimating scale of use](03-design-workflow/02-scale.md); [Sketching a high-level architecture](03-design-workflow/03-high-level-architecture.md); [Choosing what to explore](03-design-workflow/04-design-exploration.md) | Design |
| 04 — Design Decisions | [Generating candidate approaches](04-design-decisions/01-candidate-approaches.md); [Evaluating design trade-offs](04-design-decisions/02-trade-offs.md); [Documenting key assumptions](04-design-decisions/03-assumptions.md); [Revisiting decisions as needs change](04-design-decisions/04-revisiting-decisions.md) | Design, Build |
| 05 — Design Communication | [Structuring a design walkthrough](05-design-communication/01-design-walkthrough.md); [Drawing clear architecture diagrams](05-design-communication/02-architecture-diagrams.md); [Explaining decisions and alternatives](05-design-communication/03-explaining-decisions.md); [Reviewing and validating a design critically](05-design-communication/04-design-review.md) | Design, Verify |

All five modules are available (20 lessons). Version 1.0.0.

## How to learn

Read a note, work through its example, then attempt the short exercise before reading the suggested answer. Apply the concept to your own project using Engineering Thinking Framework. AI can help challenge your reasoning, but try to explain your answer yourself first.

The recurring attendance-system example starts with a simple connected application. New requirements are introduced only when they help explain a design decision. Offline synchronization, distributed systems and advanced failure handling are reserved for later study. The example is fictional; requirements and numerical targets are illustrative, not measured results.

## Contributing

Suggestions, corrections and practical feedback are welcome through issues and pull requests. See [CONTRIBUTING.md](CONTRIBUTING.md).

## References

See [references](references.md) for the source outline and suggested deeper reading.

## Run the learning platform locally

Use Node.js 24.21.0 and npm. From the repository root:

```sh
cd web
npm ci
npm run dev
```

Open the local URL printed by Vite. The site reads the original course Markdown and diagrams directly.

Before publishing, run `npm run typecheck`, `npm test`, `npm run build` and `npm run test:browser` from `web/`. Install the browser once with `npx playwright install chromium`. GitHub Actions runs these checks and deploys the production build to GitHub Pages.
