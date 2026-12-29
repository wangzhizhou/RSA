# Phase 0 — Primary-source evidence review

Date: 2026-12-29. Scope: selected clauses and design sections, not exhaustive review. Status: research, not normative.

## Evidence register

| ID | Primary source | Observed semantics | RSA consequence |
|---|---|---|---|
| PA-01 | [Fractal specification §1–3](https://fractal.ow2.io/specification/index.html) | Optional reflection/control levels and language-neutral abstraction | Optional management and language independence are prior art |
| PA-02 | Fractal §4.1 | Boundary interfaces, functional/control distinction, controller-specific composition, bindings respecting boundaries | Boundary forwarding and configurable composition are prior art |
| PA-03 | Fractal §4.4 | Shared children, acyclic containment and potentially cyclic bindings | RSA's graph distinction is not novel |
| PA-04 | Fractal §4.5 | Start/stop need not propagate to descendants; state semantics are intentionally weak | Do not impose universal lifecycle propagation |
| PA-05 | Fractal §5.1–5.3 | Factories, templates and bootstrap | Distinguish descriptions, instances, and bootstrap assumptions |
| PA-06 | Fractal §6–7 | Interface typing, cardinality, optionality and conformance levels | Profiles are prior art; compare minimum obligations |
| PA-07 | [ETSI TS 102 830 V1.1.1 (2010-03), §6.1–6.2, pp.10–12](https://www.etsi.org/deliver/etsi_ts/102800_102899/102830/01.01.01_60/ts_102830v010101p.pdf) | Recursive membrane/content model, scoped bindings, standard controllers | Distributed management and boundary-aware binding are prior art; this document is the Management API, not a general architecture specification |
| PA-08 | [ETSI TS 102 829 V1.1.1 (2009-03), §4.1.1–4.1.5](https://www.etsi.org/deliver/etsi_ts/102800_102899/102829/01.01.01_60/ts_102829v010101p.pdf) | Composites, collective interface cardinality, virtual deployment nodes and distinct ADL/runtime creation | Distinguish topology, placement and live execution |
| PA-09 | [WASM explainer](https://github.com/WebAssembly/component-model/blob/main/design/mvp/Explainer.md), [WIT](https://github.com/WebAssembly/component-model/blob/main/design/mvp/WIT.md) | Nested components, instantiation, imports/exports; definition and instance trees can differ | A unit definition must not be confused with a running instance |
| PA-10 | [WASM composition guide](https://component-model.bytecodealliance.org/composing-and-distributing/composing.html), [design choices](https://github.com/WebAssembly/component-model/blob/main/design/high-level/Choices.md) | Typed composition and declarative linking; dynamic instance creation distinct from unrestricted dynamic linking | Reuse domain typing rather than invent universal ABI |
| PA-11 | [Acme language overview](https://www.cs.cmu.edu/~acme/docs/language_overview.html) | Hierarchical representations, connectors, ports, roles and extensible semantics | RSA must compete with existing architecture interchange models, not just runtimes |
| PA-12 | [OSGi Core 8 §4](https://docs.osgi.org/specification/osgi.core/8.0.0/framework.lifecycle.html), [§5](https://docs.osgi.org/specification/osgi.core/8.0.0/framework.service.html), [§60](https://docs.osgi.org/specification/osgi.core/8.0.0/framework.connect.html) | Bundle lifecycle and dynamic service registry, adaptation to external class spaces | Packaging, execution and service availability are distinct |
| PA-13 | [Chrome extension permissions](https://developer.chrome.com/docs/extensions/develop/concepts/declare-permissions), [runtime API](https://developer.chrome.com/docs/extensions/reference/api/runtime) | Explicit permissions and extension messaging | Hosting does not establish permission |
| PA-14 | [Paper plugin.yml](https://docs.papermc.io/paper/dev/plugin-yml/), [plugin lifecycle](https://docs.papermc.io/paper/dev/how-do-plugins-work/) | Plugin metadata, load dependencies, callbacks, commands/events | Dependency is not containment; do not confuse player permissions with code isolation |
| PA-15 | [MCP architecture, 2024-11-05](https://modelcontextprotocol.io/specification/2024-11-05/architecture/index), [tools, 2026-07-28](https://modelcontextprotocol.io/specification/2026-07-28/server/tools) | Host/client/server, negotiation and authorization-sensitive tool discovery | Remote capability exposure does not mean hosting remote execution |

## Comparison matrix

D = directly evidenced by reviewed sources; P = partial/related mechanism; ? = not established by this review (not absence). No numerical competitive ranking.

| Candidate | Fractal | GCM | WASM | Acme | OSGi |
|---|---|---|---|---|---|
| Recursive composition | D | D | D | D | ? |
| Shared containment DAG | D | ? | P | ? | ? |
| Boundary interfaces | D | D | D | D | P |
| Typed bindings | D | D | D | P | D |
| Optional lifecycle | D | P | P | ? | D |
| Separate definition/instance | D | D | D | P | P |
| Cross-runtime descriptive mapping | P | P | ? | P | P |
| Explicitly independent hosting and containment | ? | ? | P | P | P |
| Authority-preserving cross-domain mapping | ? | ? | ? | ? | ? |

The last two rows are hypotheses requiring targeted review, not established gaps. Fractal already explicitly supports broad applicability and weak control semantics. Acme already targets structural interchange. A typed graph with recursive nodes is insufficient differentiation.

## Review limitations

Fractal sections above, selected ETSI pages/clauses and public web design documentation were inspected; this is not whole-spec verification. WASM main-branch links are mutable and need commit pinning before a frozen bibliography. SCA, ArchiMate, xADL, system-of-systems, formal interface theories and capability security remain follow-up work. No patent search, adoption audit, implementation tests or originality proof. No claim that these features are absent from other systems.
