# 02 — Systems, Components and Boundaries

**Learning objective:** Identify a system, its environment, its components and its interfaces.

A system is a collection of interacting elements organized to achieve a purpose. A component is a part of that system with a responsibility. A boundary distinguishes what is inside the system we are designing from what is outside it.

An interface defines how elements interact across a boundary. It may be a user interface, an API, a file format or an internal function contract.

## Example

Consider the school attendance application. Teachers and administrators interact with it; the school's existing student registry may supply student information.

```mermaid
flowchart LR
    T[Teacher] -->|Record attendance| A
    M[Administrator] -->|Review records| A
    subgraph S[Attendance system boundary]
        A[Attendance application]
    end
    A -->|Read student information| R[Student registry]
```

This context diagram tells us who interacts with the system and what it depends on. It does not specify the internal architecture.

Inside the system, we might later identify responsibilities for recording attendance, synchronizing records and producing reports. These need not become separate services: they could be modules in one application.

A boundary is a design choice. If the attendance system also manages student enrollment, its scope changes. If enrollment remains elsewhere, the attendance system must account for its dependency on the registry.

## Practice

Draw a context diagram for a meeting-room reservation system. Include members, administrators and an existing identity provider. Identify one responsibility inside the boundary and one outside it.

<details>
<summary>Suggested answer</summary>

Reservation management belongs inside the system; verifying user identity may be delegated to the external identity provider. The reservation system still needs to enforce its own authorization rules.

</details>

**Apply with Engineering Thinking Framework:** Frame establishes scope; Design assigns responsibilities and defines interfaces.

**Next:** [Stakeholders and Their Needs](03-stakeholders.md).
