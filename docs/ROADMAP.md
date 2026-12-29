# Roadmap

All phases are proposed, with owner review at each gate.

| Phase | Deliverable | Exit criterion |
|---|---|---|
| 0 | Vision and prior-art report | Primary-source comparison of Fractal, GCM, WASM and other relevant models; documented gap or decision to reuse existing work |
| 1 | Minimal metamodel | Defined terms, typed relations, examples and counterexamples; no unnecessary primitives |
| 2 | Formal semantics | Composition operator, invariants, closure conditions and falsifiable claims |
| 3 | Core contracts | Observable requirements; distinguish descriptive and executable conformance |
| 4 | Domain mappings | At least three heterogeneous domains with explicit unmapped semantics |
| 5 | Minimal reference implementation | Only if earlier phases demonstrate practical value; exercise composition and boundary checks |
| 6 | Conformance | Independent implementation or mapping and reproducible evidence |

Current phase: 0, not complete. Do not start runtime development or change PACN to fit RSA until the abstraction is justified. Stop or narrow scope if existing models already solve the target problem adequately.
