# Candidate core metamodel

Status: non-normative hypothesis, not a frozen specification.

Let U be a set of identifiable system units and R a set of typed directed relationships. A model is G = (U, R). A unit may be atomic or composite relative to an observation boundary; it need not execute code or host extensions.

Candidate unit description: U = (identity, boundary, interfaces, policy, content). Content can be opaque. Policy and interfaces may be absent in descriptive profiles.

Candidate relations:
- contains(parent, child): structural composition; finite DAG, sharing subject to profile rules.
- hosts(host, guest): runtime or management responsibility; not equivalent to containment.
- depends(consumer, provider): prerequisite, with profile-defined cycle rules.
- binds(consumer interface, provider interface): explicit capability connection.
- authorizes(authority, subject, scope): explicit permission; no implicit inheritance.
- allocates(provider, consumer, resource): resource assignment.

Host and plugin are relative roles in a hosting or extension relation. An explicit extension relation may be needed; its distinction from hosting and binding is an open question.

## Candidate invariants
1. Structural composition has no cycles in a finite model; invocation may have cycles.
2. Identity is not derived solely from a parent path.
3. Containment does not imply execution, trust or permission.
4. A composite exposes only explicitly selected or mediated interfaces; internal capabilities are not automatically public.
5. Valid composition produces a unit conforming to the same abstract model, provided interface, policy and boundary constraints hold. Closure is a hypothesis requiring formal definition and proof, not an unconditional operator.
6. Leaf units need not support loading, lifecycle management or delegation.

## Candidate contracts (not mandatory core)
Identity, manifest, capability, interface, lifecycle, composition, security, resource. Determine which are irreducible and which belong to profiles.

## Validation examples
OS/application/browser extension; Paper/plugin/internal module; WASM composite; Agent/tool/sub-agent; PACN node/capability/task. Map entities and relationships separately; PACN tasks are not automatically units or synchronous calls.

Negative cases: containment cycle, incompatible interface binding, unauthorized access, shared component with conflicting lifecycle owners, opaque external service. Define expected acceptance or rejection before implementing.

## Experiment 02 qualification

The [experiment report](research/CROSS-DOMAIN-EXPERIMENT-02.md) demonstrates preservation of selected scoped facts, not necessity of first-class Unit, Interface, Relation or Observation types. Treat unknown and contradictory evidence as distinct candidate states. The original composition-closure hypothesis remains untested; boundary substitution and extension admissibility require explicit counterexamples before freezing any core model.

## Experiment 03 qualification

[Conditional closure and substitution](research/RECURSIVE-COMPOSITION-EXPERIMENT-03.md) are established for a restricted finite, deterministic, total, sequential behavioral profile under domain compatibility, explicit fixture-local admission and effect-label ceilings. This is not closure under unrestricted composition. The profile does not cover stateful/distributed execution or actual authorization enforcement. Behavioral equivalence does not imply identity or admission. No candidate metamodel primitives are frozen.
