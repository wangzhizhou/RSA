# Prior art / 已有技术研究

Status: preliminary research inventory; primary-source clause review and implementation maturity audit pending. No novelty claim.

| Model | Relevant concepts | Questions for RSA |
|---|---|---|
| Fractal Component Model | recursive components, membrane/content, bindings, shared components, reflection | Is RSA merely a restatement? Compare control interfaces and sharing semantics. |
| Grid Component Model (GCM) | distributed Fractal components, deployment and collective interfaces | Can distribution remain a profile rather than core semantics? |
| WebAssembly Component Model | typed imports/exports, component composition, cross-language ABI | Can RSA map executable components without requiring WASM? |
| OSGi | bundles, service registry, lifecycle, dynamic dependencies | Distinguish packaging, execution and composition. |
| SCA | composites, services, references and bindings | Compare recursive service composition and deployment. |
| ArchiMate | architecture elements and typed relationships | Distinguish descriptive models from executable contracts. |
| Composite pattern / microkernel / Actor model | recursive structure, extensibility, message isolation | Identify existing mechanisms rather than reinvent them. |
| Capability-based security | explicit authority and delegation | Ensure composition does not imply authority. |

## Primary-source starting points
- Fractal project: https://fractal.ow2.io/
- Bruneton et al., The Fractal Component Model and Its Support in Java, Software: Practice and Experience (2006).
- GCM: ETSI TS 102 830 (architecture); verify edition and related specifications via https://www.etsi.org/
- WASM Component Model: https://github.com/WebAssembly/component-model
- OSGi specifications: https://docs.osgi.org/
- SCA: https://www.oasis-open.org/committees/tc_home.php?wg_abbrev=sca-assembly
- ArchiMate: https://www.opengroup.org/archimate-forum

Links are research leads, not a verified bibliography. Record version, section, evidence, overlap, gap and counterexample for each claim. Include other relevant work (hierarchical component models, system-of-systems, reflective architectures and formal composition) before asserting differentiation.

## Candidate research hypotheses
Role relativity, cross-runtime mapping, composition closure and independently typed governance relationships may form a useful minimal model. Each has prior art; novelty is unestablished.

## Follow-up evidence review (2026-12-29)

See [primary-source evidence](research/PRIOR-ART-EVIDENCE.md), [semantic challenges](research/SEMANTIC-CHALLENGES.md), and [candidate decision](research/PHASE-0-DECISION.md). Acme is now a priority baseline alongside Fractal, GCM and WASM. Correction: ETSI TS 102 830 is the GCM Fractal Management API; TS 102 829 is the GCM Fractal ADL. The selected-clause review supersedes the preliminary comparison where they differ.
