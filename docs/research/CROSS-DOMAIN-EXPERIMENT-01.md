# Phase 0 cross-domain comparison — experiment 01

Date: 2026-12-29. Method: controlled synthetic snapshots of real documented architecture models; manual semantic comparison. No live Chrome, Paper, MCP, Fractal, Acme or WASM runtime was exercised. The companion JavaScript checks execute only the candidate observation model. This is not a performance benchmark, formal proof, or claim of novelty.

## Baselines and rules

Fractal (F): components, content/control interfaces, containment and bindings, with custom controllers where required. Acme (A): components/ports, connectors/roles/attachments, representations/rep-maps and typed properties; domain-specific constraints may be added. RSA (R): candidate units, scoped typed relationships and explicit observations. Native (N): original domain semantics. F and A notation below is schematic, not parseable ADL; custom semantics are allowed for every baseline. Do not count ability to attach arbitrary data as native semantic enforcement. Preserve explicit negatives and unknowns; do not equate a manifest declaration with an effective permission or a connection with execution authority.

Sources consulted:
- [Fractal specification](https://fractal.ow2.io/specification/index.html), especially sections 4.1, 4.4, 4.5, 5 and 6.
- [Acme overview](https://www.cs.cmu.edu/~acme/docs/language_overview.html) and [Acme interchange paper](https://www.cs.cmu.edu/afs/cs/project/able/ftp/acme-cascon97/).
- [Chrome permissions](https://developer.chrome.com/docs/extensions/develop/concepts/declare-permissions) and [activeTab](https://developer.chrome.com/docs/extensions/develop/concepts/activeTab).
- [Paper plugin.yml](https://docs.papermc.io/paper/dev/plugin-yml/) and [plugin lifecycle](https://docs.papermc.io/paper/dev/how-do-plugins-work/).
- [MCP architecture, revision 2025-11-25](https://modelcontextprotocol.io/specification/2025-11-25/architecture/index), selected fixed revision, not a claim that it is latest.
- [WASM composition](https://component-model.bytecodealliance.org/composing-and-distributing/composing.html) and [component model explainer](https://github.com/WebAssembly/component-model/blob/main/design/mvp/Explainer.md).

## Three primary snapshots

C: browser B, installed extension E, website W. Assume a specific attempted protected operation was denied by native permission evaluation at observation t1, no activeTab or other applicable grant. No claim about all website APIs.

P: Paper server S, loaded legacy plugins A and B; B's plugin.yml declares depend: [A]. No B-in-A nesting, and no process isolation implied. A second fixture contains a synthetic hard dependency cycle and an explicit loader rejection outcome (not a universal claim about every Paper loader).

M: AI host H manages client C, which has an established session with remote MCP server R exposing tool T. H has no evidenced authority over R's process. Client connection control and process control are different. Tool discovery is not authorization to invoke.

Auxiliary snapshots cover Fractal shared membership, WASM component definitions and exports, incompatible composition, and missing evidence. All names are fictitious; no production deployment or observed live permission result is claimed.

## Worked encodings

Notation: F: C[x,y] = composite contents; bind(x.p,y.q) = interface binding; ctl(k,...) = custom controller observation. A: rep(x; y,z) = representation; conn(k,x.p,y.q) = connector and attachments; prop(k,...) = typed property, not built-in semantics. R: explicit relation or observation. Negative results are scoped to these fixtures.

| Case | Native facts | Fractal schematic encoding | Acme schematic encoding | RSA candidate encoding | Expected answer |
|---|---|---|---|---|---|
| SC-01 | C: E installed, operation on W denied | B[E]; ctl(host,B,E); ctl(permission,E,W,deny,t1) | rep(B;E); prop(host,B,E); prop(permission,E,W,deny,t1) | hosts(B,E); decision(E,W,read,t1,deny) | hosted=yes; read=deny |
| SC-02 | P: S loads A and B; B requires A | S[A,B]; ctl(host,S,A/B); ctl(depends,B,A) | rep(S;A,B); conn(requires,B,A); prop(host,S,A/B) | hosts(S,A/B); depends(B,A); explicit non-membership A/B | depends=yes; A contains B=no |
| SC-03 | M: H manages C; C connected to R | H[C]; bind(C.session,R.session); ctl(host,H,C); ctl(processAuthority,H,R,unknown) | rep(H;C); conn(session,C,R); prop(host,H,C); prop(processAuthority,H,R,unknown) | hosts(H,C); session(C,R); no process-control evidence | connected=yes; remote stop=unknown |
| SC-04 | C1 and C2 both contain shared X | C1[X]; C2[X] with same component instance | rep(C1;X1); rep(C2;X2); prop(instanceId,X1/X2,X); sharing constraint | contains(C1,X); contains(C2,X); remove first edge only | remaining membership=yes; destroy=unknown |
| SC-05 | Definition D instantiated as I1 and I2 | factory(D); two created instances; ctl(origin,I1/I2,D) | component instances I1/I2; prop(definition,I1/I2,D) | instanceOf(I1,D); instanceOf(I2,D); distinct IDs | common origin=yes; same instance=no |
| SC-06 | Composite K exposes child interface p but not q | K[X]; export binding K.p to X.p; no q in complete declared interface | rep(K;X); rep-map(K.p,X.p); no q in complete outer port set | exposes(K,p); explicit exclusion of q for complete snapshot | p=yes; q=no |
| SC-07 | External service S observed, endpoint known, control unobserved | S with functional interface; no management controller observation | component S with port; prop(opaque,true) | interface(S,api); no stop decision | interface=yes; stop=unknown |
| SC-08 | P variant A depends on B and B on A; native loader rejects | sibling components; ctl(dependency,A,B/B,A); ctl(loader,reject) | two requires connectors; dependency policy property/constraint | depends(A,B); depends(B,A); nativeOutcome(reject) | dependency cycle=yes; load=reject |
| SC-09 | Proposed WASM connection has incompatible signatures | typed interfaces; reject incompatible binding using native/profile typing | port signature properties; constraint on compatibility | compatibility(import,export,no); compositionOutcome(reject) | compatibility=no; composition=reject |
| SC-10 | Permission evaluation not observed | ctl(permission,E,W,unknown) or missing observation | property absent/unknown with open-world convention | no decision evidence for operation and scope | permission=unknown, not deny or allow |

The explicit non-membership and complete export assertions are fixture observations, not closed-world inferences about arbitrary external systems. SC-04 is an illustrative state transition: removing one membership is not a lifecycle instruction. SC-09 covers incompatible signatures only; resource contention is deferred to a separate test.

## Manual comparison result

All ten cases have a plausible information-preserving representation in all four approaches, if domain-specific extensions and assumptions are permitted. This is a hand-worked feasibility result, not four executed parsers or validators. The common question/answer interface below is supplied by a research harness, not by the native baselines.

| Comparison dimension | Native | Fractal | Acme | RSA candidate |
|---|---|---|---|---|
| Recursive structure | domain-specific | first-class | first-class | proposed first-class |
| Separate runtime responsibility | domain-specific | custom control observations | connector/property convention | proposed typed relation |
| Binding/interface exposure | domain-specific | interface binding | ports/rep-maps | candidate relation plus scope |
| Effective authorization and unknown | native policy / observation | custom controller and evidence semantics | typed property and constraints | candidate evidence semantics |
| Definition vs instance | domain-specific | factory/instance plus origin metadata | types/instances plus origin property | candidate relation |
| Machine enforcement | native systems | not tested | not tested | observation checks only |

No demonstrated irreducible expressive gap. The extra semantics needed by Fractal and Acme are also extra semantics RSA would have to define, test and maintain. Counting their extensions but treating RSA's proposed vocabulary as free would bias the comparison. Do not report numerical complexity or performance advantages until equivalent concrete encodings and tools are measured. Acme can likely host the same vocabulary as an architectural family.

## Decision

Retain the recurring-system idea as a research hypothesis; prioritize a portable observation/relationship profile over a fresh runtime or broad standalone standard. Compare an actual Acme family encoding against an equivalent small independent schema with an identical oracle. If the latter has no measurable benefit, adopt an existing representation or stop. The companion executable fixtures test only the observation semantics; they cannot establish comparative superiority.
