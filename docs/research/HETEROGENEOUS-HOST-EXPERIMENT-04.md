# Experiment 04 — two executing host mechanisms

Status: partial completion of the proposed heterogeneous-host experiment. Executed locally in Node.js v22.16.0. No dependencies. No production runtime or normative contract.

## Scope and method

The available environment had a real WebAssembly Core engine and OS subprocess execution, but no installed Component Model toolchain or existing AI Agent Harness. Use real Core modules and an experimental JSON/stdin/stdout process plugin host instead. These exercise two execution mechanisms within one Node environment; neither is a genuine WIT component or an integration with an existing Agent Harness. No claim of full cross-platform or mixed-backend composition.

Shared candidate contract: signed i32 input/output with wrapping arithmetic; a single public run endpoint; trusted fixture manifest with local IDs, direct-child admission list, declared effect labels and finite sequential composition. The same planner and oracle are used for both backends. A unit may be either a leaf or a host with children; both expose run. The common workload is inc(x)=x+1, double(x)=2x, pair(x)=double(inc(x)), nested(x)=inc(pair(x)), direct(x)=2(x+1), all modulo 2^32 interpreted as signed i32.

- Wasm: construct actual Core binary modules and instantiate using WebAssembly.Module/Instance. Composite modules import child functions and execute call instructions; the embedder supplies imports. The native engine rejects a mismatched i64 input function at linkage. A composed instance exports run only. The outer host links instances rather than producing a self-contained Component Model binary.
- Process: the host launches a real child process using spawnSync; a composite worker starts its own children, exchanges JSON, and returns its result. Workers receive the trusted fixture manifest and allowlist via stdin. A worker accepts run only; this is a protocol boundary, not an OS sandbox.
- Shared checks: input type/range, signature declaration, child admission, effect declaration, substitution of direct for pair with changed admission list. The planner is not independent across the two backends. The effect check rejects declared labels; it does not police undeclared side effects. Manifest and allowlist are fixture-controlled data and must never be trusted from arbitrary clients; no authentication or integrity mechanism is implemented. All executable behavior is fixed by the experiment.

## Results and reproduction

Run from repository root: `node research/experiment-04/experiment-04.mjs`.

| Check group | Wasm | Process |
|---|---:|---:|
| Composition, nested composition, equivalent leaf at three inputs (zero, negative, max i32) | 9/9 | 9/9 |
| Invalid input, incompatible signature, effect rejection, host replacement, admission rejection | 5/5 | 5/5 |
| Native boundary export and native linking rejection | 2/2 | N/A |
| Unknown protocol endpoint rejection | N/A | 1/1 |
| Total | 16/16 | 15/15 |

Initial execution: 30/31, process admission rejection failed because policy edits in the parent were not propagated into the subprocess. Correction: transmit the experiment's trusted configuration on every worker invocation; change both child list and allowlist in the replacement case so stale configuration cannot silently pass that test. Rerun: 31/31. This is evidence that configuration scope across process boundaries matters. It is not evidence that sending a client-provided policy is secure.

[Source](../../research/experiment-04/experiment-04.mjs) and [recorded results](../../research/experiment-04/results.json) are byte-identical to the local executed source and stdout, verified by Git blob SHA (source bfdce4aa94bd07e3e4c98c241d26936ac696e11a; output 7f4cff1c8f2f2331718db3a6b132a372ef1c4f7a). Source SHA-256 is embedded in the output. This is local evidence, not GitHub Actions or independent conformance.

## What is established and what is not

Actual execution demonstrates the feasibility of adapting a small shared contract and oracle to two different mechanisms, and treating a composite as a callable child. The engine itself verifies one native type mismatch; most rejection tests are common planner checks. Replacement is reconstruction with a changed manifest, not live state migration. The same-input examples do not prove arbitrary plugin behavioral equivalence (Experiment 03 proves a separate restricted theorem). No cross-backend edge, actual extension discovery, dynamic package installation, persistent lifecycle, resource containment, real authority enforcement or independent implementation has been tested. No comparative adapter cost baseline has been measured; no unique benefit over existing component technology established.

Primary references: [WebAssembly Core specification](https://www.w3.org/TR/2026/CRD-wasm-core-2-20261013/), [Component Model concepts](https://component-model.bytecodealliance.org/design/component-model-concepts.html), [Composing Components](https://component-model.bytecodealliance.org/composing-and-distributing/composing.html), [Node.js child_process](https://nodejs.org/download/release/v22.16.0/docs/api/child_process.html). Core and Component Model are different; the latter adds richer interface types and nestable components. Do not treat the Core demo as testing that model.

## Next gate (Experiment 04B)

Complete the originally proposed real-host comparison before Phase 0 exit: use genuine WIT/Component Model tooling and an existing Agent Harness (or existing independently developed plugin host with justified choice). Use an independently implemented leaf and a mixed-backend composite; run the same positive and negative contract checks plus native authorization/lifecycle evidence where supported. Compare a native-only baseline with the shared-contract adapter: count authored semantic rules, duplicated rules, adapter effort and unsupported semantics; preserve native behavior without inventing authorization. If no incremental benefit can be demonstrated, recommend a thin interoperability profile or stop standalone-standard work. No normative Phase 1, production runtime, or PACN changes.
