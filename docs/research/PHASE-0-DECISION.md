# Phase 0 checkpoint — candidate decision

Date: 2026-12-29. Recommendation: continue bounded research, not yet an independent normative standard.

## Findings

Recursive composition, containment DAGs, cyclic bindings, optional management, language independence, and hierarchy of component control are established prior art. Refer to [evidence](PRIOR-ART-EVIDENCE.md). The original scope does not establish independent value. Acme is an essential baseline for descriptive metamodels.

## Proposed narrowed hypothesis

A minimal, evidence-aware metamodel can preserve and validate selected common architectural relationships across heterogeneous native systems without conflating structure, execution, interaction and authority. This is a research question, not a new universal runtime or a novelty claim.

Keep Unit as candidate only. Distinguish definition, instance, external observation and unknown facts before deciding whether additional entity types or attributes are required. Treat extension as a candidate derived relationship until examples demonstrate irreducible meaning. Do not adopt universal lifecycle, transport, ABI, permission or resource models.

## Decision gate

| Gate | Status | Evidence needed |
|---|---|---|
| G0-1 Fractal/GCM/WASM selected-clause review | Partial | Expand and pin sources; review other relevant work |
| G0-2 Explicit overlap matrix | Initial complete | Expand against Acme extensions and other sources |
| G0-3 Real cross-domain need | Hypothesis only | Concrete snapshots and comparison results |
| G0-4 Minimality and preservation | Not started | Compare native/Fractal/Acme/RSA encodings |
| G0-5 Reuse or independent model decision | Open | Owner reviews experiment results |

Next: perform SC-01 to SC-10 comparison with three illustrative mappings and explicit expected assertions; check Acme and Fractal encodings before proposing new primitives. If equivalent, consider a mapping/profile project based on existing technology or stop. If a measurable gap survives, propose a minimal core in Phase 1.

Phase 0 remains open. Existing candidate metamodel is not approved. No changes to PACN; no runtime work.

## Experiment 01 update

See [worked comparison](CROSS-DOMAIN-EXPERIMENT-01.md) and [recorded output](../../research/experiment-01/results.json). All ten scenarios have plausible manual encodings in native, Fractal, Acme and candidate RSA models with extensions. Candidate observation harness executed 32/32 passing assertions (26 scenario assertions and six negative/mutation checks). It is an exact-scope lookup/cycle-detection experiment, not a native permission evaluator or four-model executable comparison.

G0-3: illustrative evidence only; no production integration problem independently demonstrated. G0-4: manual comparison begun, measurable benefit not demonstrated. G0-5: still open. Next: implement an Acme family or equivalent concrete typed-property representation with independent extraction, compare with the same oracle and count semantic rules/encoding effort. Also investigate existing interchange and modeling standards before any independent-standard decision. Do not start Phase 1 as normative work yet.

## Experiment 02 update

See [comparison and ablation report](CROSS-DOMAIN-EXPERIMENT-02.md). Both candidate and Acme-inspired JSON representations passed 33/33 shared oracle checks. Five controlled ablations demonstrate the need to preserve subject, target, relation, scope and value information, not five irreducible primitives. The independent encoding is smaller than this particular verbose graph projection; an economical Acme property encoding was not measured. G0-4 has partial evidence only; G0-5 remains open. Next focus on actual recursive composition, boundary substitution and extension acceptance/rejection, not additional observation-schema features. Phase 0 remains open. No normative commitment or runtime work.

## Experiment 03 update

See [conditional composition proof and experiment](RECURSIVE-COMPOSITION-EXPERIMENT-03.md). Restricted finite deterministic sequential composition has conditional closure and substitution lemmas; 30/30 synthetic checks passed. Effects are simulated labels, not native permission enforcement. Shared membership lifecycle checks are separate from behavioral composition. Fractal, WASM and interface automata already provide relevant composition/refinement mechanisms. G0-4: positive restricted feasibility evidence, no comparative superiority; G0-5 remains open. Next validate one real host-extension use case in two distinct existing environments and compare adaptation effort and semantic preservation. No universal theorem, no normative Phase 1 or runtime work; do not modify PACN.

## Experiment 04 update

See [executed host comparison](HETEROGENEOUS-HOST-EXPERIMENT-04.md). Real Wasm Core and subprocess execution passed 31/31 after correcting configuration propagation; committed source and stdout match local Git blob hashes. Common contract reuse demonstrated in a narrow workload, but no actual WIT component, existing Agent Harness, mixed-backend composition, native authorization or adapter-cost advantage demonstrated. G0-3 and G0-4 have bounded execution evidence, G0-5 remains open. Next: complete Experiment 04B with genuine Component Model tooling and an independent existing plugin host, then decide profile/reuse/stop. Keep Phase 0 open, no normative spec, production runtime or PACN modifications.
