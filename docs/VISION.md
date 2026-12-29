# Vision / 项目愿景

Status: research draft.

RSA explores whether systems and extensions can share one abstract entity model. A host is a role in a relationship, not an intrinsic entity type. A composite can expose an interface and participate in further composition.

## Goals
- Recursive composition with explicit boundaries and encapsulation.
- Implementation independence across languages, processes, devices and runtimes.
- Separate structural composition, hosting, dependency, invocation, authorization and resource relationships.
- Describe existing systems through mappings rather than require replacement.
- Prefer the smallest useful set of concepts; require counterexamples and observable validation.

## Non-goals
A universal runtime, universal ABI, automatic interoperability, mandatory dynamic loading, or replacement of OS, WASM, OSGi, Fractal or PACN. Physical resources may be represented through abstractions; this does not imply that they implement software interfaces.

## Motivation
An OS hosts an application; an application may host plugins; a plugin may host further extensions. An Agent may expose tools and itself be used by another Agent. These are candidate mappings, not proof of equivalence.

Success means explaining these relationships without erasing domain-specific semantics, and demonstrating useful composition with fewer assumptions than domain-specific models.
