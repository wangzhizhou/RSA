# Experiment 02 — representation equivalence and semantic ablation

Status: executed bounded experiment; no normative decision. Date: 2026-12-29.

## Research question and method

Can a small independent observation representation preserve the tested semantic facts more effectively than an Acme-inspired typed-property representation? Which information is necessary for those questions?

Acme's [language overview](https://www.cs.cmu.edu/~acme/docs/language_overview.html) and [system modeling notes](https://www.cs.cmu.edu/~acme/html/WORKING-%20Modeling%20a%20System%20with%20Acme.html) describe component/connector structures, ports, roles, attachments and extensible properties. Its [project page](https://www.cs.cmu.edu/~acme/index.html) explicitly targets architecture exchange and analysis tools. These motivate the comparison, but the concrete JSON projection is our own encoding of that vocabulary, NOT Acme ADL or a tested Acme family in AcmeStudio. It is also not the smallest encoding Acme permits: a typed property collection could express the same facts with less structure.

Inputs: 35 synthetic observations, ten original cases and three adversarial case groups; separate synthetic resource-capacity examples. Common source facts are encoded into two different object graphs; independent lookup implementations answer a separately stated oracle, with a shared observed-cycle algorithm. Both models use the same custom open-world semantics, not native authority evaluators. Conflict is now distinct from unknown; this revises the experiment 01 candidate behavior and is not a frozen contract.

Reproduce from repository root:
```sh
node research/experiment-02/experiment-02.mjs
```

Execution occurred in a JavaScript tool environment using the same experiment function; the Node CLI wrapper was not separately run. The model JSON files are generated snapshots; the executable regenerates them, rather than loading them as independent parser inputs.

## Results

| Metric | Independent candidate | Acme-inspired projection |
|---|---:|---:|
| Oracle checks passed | 33/33 | 33/33 |
| Cross-model agreement | 33/33 | 33/33 |
| Observations | 35 | 35 |
| Compact UTF-8 bytes (ASCII data only; excludes resource examples) | 3440 | 13115 |
| Structural objects | 35 observation records | 38 components, 35 connectors, 70 attachments |

The independent representation uses six fields per observation (case identity plus five semantic coordinates). The observed size ratio is 3440/13115 = 26.23%. This is an encoding-specific size comparison, not a proof of lower conceptual complexity, runtime performance, authoring effort, or Acme language inefficiency. No independent native Acme parser, Fractal parser or actual system was run. Both encodings originate from one controlled dataset; therefore full cross-domain semantic fidelity is not established. Neither representation has a complete schema validator; malformed graph handling and provenance trust are out of scope.

The 33 checks comprise 27 scoped queries, four observed-cycle checks and two resource-capacity checks. Resource SC-09 now covers an oversubscribed capacity (6+5 > 10) and exact capacity (6+4 = 10), under a deliberately simple single-resource, single-scope additive rule. This is not a universal resource allocator or live scheduler.

## Ablation

Five controlled pairs collapse when a coordinate is removed even though their expected answers differ: subject, target, relation, scope and value. This witnesses the need to preserve that information for the selected queries. It does not show that each must be a distinct syntactic field or primitive. A case identifier is a test namespace and was not ablated. Evidence identity, source authority, validity intervals, and policy decision context remain untested.

| Candidate abstraction | Result |
|---|---|
| Unit | Stable scoped endpoint identity is needed; a distinct Unit record has not been shown necessary |
| Interface | Boundary-specific endpoint identity matters; a first-class Interface type is not established by these queries |
| Relation | Distinguishing predicates is necessary; relation objects are not proven mandatory |
| Observation | Scope, polarity/value and uncertainty must survive; separate Observation entity and provenance model are not yet proven |
| Recursive composition | Observed membership and cycle constraints represented; composition closure, nested substitution and extension semantics remain untested |

An absent fact yields unknown; contradictory observed facts yield conflict. This is only a candidate evidence interpretation, not native deny-by-default enforcement. A false observed-cycle result means no cycle found in the observed positive graph, not proof that an incompletely observed native graph is acyclic.

## Decision

No demonstrated expressive advantage over a reasonable extensible ADL for the tested subset. Do not freeze Unit/Interface/Relation/Observation as four required entities. Separate a common semantic vocabulary from its serialization and avoid committing to a new ADL.

Important scope correction: the project began as a universal recursive host-extension metamodel, not an observation database. Experiments 01–02 only address descriptive semantics, not whether a composite is substitutable as a unit or whether a host can safely accept an extension. Do not mistake query equivalence for proof of recursive composition.

Next bounded decision experiment: compare native/Fractal/Acme/RSA profiles on (1) recursive composition with explicit boundary projection, (2) substituting a composite for a leaf with compatible contracts, (3) rejecting unauthorized extension and incompatible binding, (4) separating shared membership removal from lifecycle authority, (5) showing a non-composable counterexample. Define the outcome and assumptions before executing. Compare also an economical Acme property-based encoding instead of one connector per observation; validate actual Acme syntax/tools if available. If reuse suffices, choose a profile or stop rather than create a redundant standard. No runtime implementation or Phase 1 normative work yet.

## Artifacts

- [Experiment function](../../research/experiment-02/experiment-02.mjs)
- [Independent candidate data](../../research/experiment-02/rsa-observations.json)
- [Acme-inspired projection](../../research/experiment-02/acme-projection.json)
- [Recorded execution](../../research/experiment-02/results.json)
