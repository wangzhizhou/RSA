# RSA — Recursive System Architecture

A research project exploring a minimal, implementation-independent metamodel for recursively composable systems.

RSA（递归系统架构）探索系统与扩展的统一抽象：宿主与插件是相对角色，而非固定实体类型。组合后的系统仍可参与组合。

**Status: Phase 0 / research draft.** No normative specification, universal applicability, originality or implementation conformance is claimed.

## Research documents

- [Vision](docs/VISION.md)
- [Prior art](docs/PRIOR-ART.md)
- [Candidate core metamodel](docs/CORE-METAMODEL.md)
- [Roadmap](docs/ROADMAP.md)
- [Open questions](docs/OPEN-QUESTIONS.md)

RSA is not a universal runtime. Existing runtimes may be mapped through domain profiles. PACN remains an independent project.

## Phase 0 research checkpoint

- [Primary-source evidence and comparison](docs/research/PRIOR-ART-EVIDENCE.md)
- [Cross-domain semantic challenges](docs/research/SEMANTIC-CHALLENGES.md)
- [Candidate decision and gate status](docs/research/PHASE-0-DECISION.md)

Recursive composition is established prior art. Independent value remains unproven; the current hypothesis is evidence-aware cross-domain modeling.

### Cross-domain experiment 01

- [Worked comparison](docs/research/CROSS-DOMAIN-EXPERIMENT-01.md)
- [Executable observation fixture](research/experiment-01/experiment-01.mjs) and [recorded results](research/experiment-01/results.json)

Ten synthetic scenarios were manually mapped to native, Fractal, Acme and RSA representations. The candidate observation harness passed 32/32 assertions; comparative semantic superiority is not established.

### Experiment 02

- [Representation equivalence and semantic ablation](docs/research/CROSS-DOMAIN-EXPERIMENT-02.md)
- [Executable experiment](research/experiment-02/experiment-02.mjs) and [results](research/experiment-02/results.json)

Both the independent candidate and the Acme-inspired projection passed 33/33 checks. Five semantic coordinates have ablation witnesses, not proof of separate primitive types. A standalone standard remains unjustified.

### Experiment 03

- [Conditional recursive composition and substitutability](docs/research/RECURSIVE-COMPOSITION-EXPERIMENT-03.md)
- [Executable experiment](research/experiment-03/experiment-03.mjs) and [results](research/experiment-03/results.json)

A restricted finite deterministic sequential profile is closed under admissible composition by structural induction; exact observable equivalence supports substitution under independently checked admission. 30/30 checks passed, including nesting depth 64. Not a general system theorem or novelty claim.

### Experiment 04

- [Two executing host mechanisms](docs/research/HETEROGENEOUS-HOST-EXPERIMENT-04.md)
- [Executable experiment](research/experiment-04/experiment-04.mjs) and [results](research/experiment-04/results.json)

Local Node.js execution passed 31/31 checks across WebAssembly Core and a subprocess plugin host. This is not yet the Component Model / existing Agent Harness comparison; independent value remains unproven.
