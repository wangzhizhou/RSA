# Cross-domain semantic challenges

Status: hypothetical test cases grounded in documented domain semantics; no experiments have run. Evidence IDs refer to [primary-source review](PRIOR-ART-EVIDENCE.md).

## Purpose

Find a practical task where a shared model can preserve distinctions that a single generic parent/child diagram loses. The goal is a useful validation method, not proving other languages incapable of expressing the same cases.

| ID | Scenario | Expected model result | Evidence |
|---|---|---|---|
| SC-01 | A browser hosts an extension that lacks permission to read a particular website | Host edge exists; no grant inferred from it; operation authorization is denied by native policy | PA-13 |
| SC-02 | Two Paper plugins share one server; B depends on A | Two host relations and one dependency; B is not necessarily a child of A | PA-14 |
| SC-03 | An AI application uses a remote MCP server with tools | Session and binding do not imply the host controls remote process lifecycle | PA-15 |
| SC-04 | One Fractal component is shared by two composites | Containment DAG valid; removing one membership must not imply global destruction without explicit authority and policy | PA-03, PA-04 |
| SC-05 | A WASM component definition is instantiated twice | Two distinct instance identities can refer to one definition; no conflation of definition and instance trees | PA-09 |
| SC-06 | A composite exposes only one of its child's two capabilities | External view exposes only the mediated interface; no blanket capability union | PA-02, PA-07, PA-10 |
| SC-07 | A remote service is observable but not manageable | Represent opaque unit and known interface; management authority remains unknown or absent, not synthesized | PA-01, PA-15 |
| SC-08 | A plugin depends on another plugin but the native runtime rejects a cycle | Containment may be acyclic independently; dependency acceptance is native/profile-specific | PA-14 |
| SC-09 | Two individually valid units have incompatible bindings or overlapping resource reservations | Composition is rejected or unresolved, not guaranteed closed for arbitrary inputs | PA-02, PA-10; resource example hypothetical |
| SC-10 | Native domain provides no reliable evidence for an asserted permission | Result is unknown, not permit or deny inferred from missing metadata | Proposed safety criterion |

## Proposed comparison experiment

Construct three small architecture snapshots for Chrome, Paper and MCP using the same abstract schema, then also express them using Fractal and Acme plus documented extensions. For each snapshot:
- Record source facts, scope, identity kind, relation endpoints, evidence and uncertainty.
- Run identical questions: who hosts this unit, who may call its interface, what depends on it, who can stop it, what is exposed at each boundary?
- Record answers as known/unknown/not-applicable; never manufacture authority.
- Count mapping-specific concepts, unrepresentable source facts, false inferences, and validation rules requiring custom code.
- Require all relevant facts and expected negative cases to survive model projection. Evaluate whether RSA offers tangible improvement in semantic fidelity or effort rather than renaming existing concepts.

No runtime is needed for the first comparison; a small set of hand-checkable snapshots and assertions suffices. Real enforcement remains domain-specific.

## Failure criteria

Reject or narrow RSA if Fractal/Acme with small documented extensions deliver equivalent checks with comparable complexity, if source semantics are lost by normalization, or if the proposed core requires all profiles to implement domain-specific runtime mechanisms.

## Execution status update

Experiment 01 provides a [manual comparison](CROSS-DOMAIN-EXPERIMENT-01.md) and [candidate harness results](../../research/experiment-01/results.json). All ten scenarios were covered in illustrative snapshots. The 32 assertions passed in the research JavaScript environment. Native runtimes and baseline ADL parsers were not executed. The resource-allocation branch of SC-09 remains untested. Initial status above is historical.
