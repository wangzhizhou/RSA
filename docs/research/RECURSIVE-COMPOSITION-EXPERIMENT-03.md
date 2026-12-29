# Experiment 03 — conditional recursive composition and substitutability

Status: executed research experiment and elementary proof for a restricted mathematical model. Not a normative RSA specification, general system theorem, or production runtime.

## 1. Research scope

Experiments 01–02 studied descriptive equivalence. This experiment instead executes behaviors produced by recursive composition. The deliberately restricted profile has finite nonempty string-valued input/output domains, deterministic total leaf transition tables, sequential wiring, one public run endpoint, and finite effect-label traces. There is no arbitrary plugin code, real I/O, distributed execution, state, concurrency, recursion in invocation, or failure recovery. Effect labels are simulated observations, not OS permissions. The compiler is trusted; admission IDs are fixture-local strings, not authenticated principals.

## 2. Definition

Let L be a universe of effect labels. A behavioral unit is a tuple U=(I,O,E,f), where I and O are finite nonempty sets, E is a finite subset of L, and f:I -> O × E* is a total deterministic function. E* denotes finite ordered traces, including the empty trace. E is an upper bound on emitted labels, not an authorization grant. Let B be the class of such units.

A structural unit is either a leaf with a valid finite table, or a composite with a finite nonempty ordered list of children, local admission allowlist A, and effect ceiling P. A composite is admissible if:
- its containment expansion is finite and acyclic;
- sibling IDs are distinct and every direct child ID is in A;
- each child is itself admissible;
- every adjacent pair satisfies O_i subset I_(i+1);
- union of all child declared effect bounds is a subset of P.

Identity and admission are structural conditions separate from behavioral equivalence. The implementation computes the union of all leaf table effect labels, conservatively including labels on inputs not reachable through a particular pipeline. A singleton composite is allowed. This profile uses a sequence, not arbitrary dependency graphs. Object reuse is not an authenticated global identity or shared process.

Define partial composition C(U_1,...,U_n; A,P). It is undefined (rejected) unless the conditions hold. For input x_0 in I_1, evaluate f_i(x_(i-1))=(x_i,t_i). The resulting behavior is:
- I_C=I_1; O_C=O_n; E_C=union_i E_i.
- f_C(x_0)=(x_n,t_1 ++ ... ++ t_n).

The public boundary exposes only run, I_C, O_C and E_C. This is a projection in the model, not a guarantee of JavaScript memory isolation. Management interfaces are not part of this behavioral boundary.

## 3. Conditional closure theorem

Claim: every finite admissible composition tree denotes an element of B.

Proof by structural induction:
1. Base: each valid leaf has a unique table row for every input in I. Each row returns a value in O and a finite trace over E, so its function is total and deterministic and the leaf is in B.
2. Step: assume each of n children denotes an element of B. For any x_0 in I_1, totality yields (x_1,t_1). Because O_1 is a subset of I_2, the next invocation is defined. Induct on the finite sequence to obtain unique x_n in O_n and a finite concatenated trace. Every trace label is in the union E_C, which is finite and contained in P. Thus f_C is total and deterministic with the required codomain, and C is in B.
3. A valid composite may therefore be used as a child of a further admissible composite; the induction applies at every finite depth.

QED (within the specified model). This is a proof of closure under a partial operation, not that arbitrary pairs compose. It establishes semantic finiteness, not an unlimited physical call stack. The JS test reaches depth 64 only. It does not imply associativity of admission/identity/ceiling checks under regrouping, nor closure of arbitrary stateful, distributed or dynamic systems.

## 4. Conditional substitution lemma

Define strict observable equivalence a ~ b iff their public domains, declared effect bounds and exported endpoint names agree, and f_a(x)=f_b(x) (output AND ordered effect trace) for every public input. For finite tables this criterion is decidable by exhaustive evaluation.

For an admissible sequential host context H[-], suppose a ~ b and replacing a by b independently passes all structural admission and ceiling conditions. For every host input, the prefix produces the same input to a and b; equivalence yields identical result and trace; the deterministic suffix therefore produces the same final result and trace. The unchanged boundary signatures and effect union preserve the host boundary. Thus H[a] ~ H[b].

This is a congruence for this specific context and exact equivalence relation, not a general refinement relation. Matching types alone is insufficient. Equal effect sets alone are insufficient if effect ordering or multiplicity matters. Admission is not inherited from equivalence. Runtime identity-sensitive or stateful contexts, side-effect payloads, exceptions, timing and liveness are excluded.

## 5. Executed fixtures

A bit inverter maps 0->1 and 1->0; an encoder maps bits to words and emits a simulated log label; a decoder maps words to bits. Their nested combinations are executable, not flattened records. A direct leaf implements the same behavior as the inverter+encoder composite. The host admits both and can replace one with the other. A same-signature leaf with different output is rejected; so is a same-effect-set leaf with different trace.

| Checks | Count | Result |
|---|---:|---|
| C01–C09 leaf, composition, depth and boundary | 9 | pass |
| C10–C15 equivalence, substitution, counterexamples, admission | 6 | pass |
| C16–C23 incompatibility, ceilings, invalid table, cycle and identity | 8 | pass |
| C24 64-level finite nesting and behavior | 1 | pass |
| C25–C29 shared membership/lifecycle transition model | 5 | pass |
| C30 valid parts need not compose | 1 | pass |
| Total | 30 | 30/30 |

The lifecycle transition example is a separate, synthetic state model: detach removes one membership; destroy needs an explicit grant and no remaining memberships. It is not integrated with the behavioral compiler and does not establish shared execution semantics. Detach authorization itself is assumed by the fixture, not checked.

Execution: JavaScript experiment function executed in the tool environment, then saved with its Node CLI wrapper. No actual native runtime, native parser, independent implementation, model checker or proof assistant was executed. Reproduce with Node.js from repository root:

```sh
node research/experiment-03/experiment-03.mjs
```

See [code](../../research/experiment-03/experiment-03.mjs), [fixtures](../../research/experiment-03/fixtures.json), [recorded results](../../research/experiment-03/results.json). The fixture JSON is a readable generated sample, not an independently loaded test input.

## 6. Prior art and interpretation

- [Fractal specification](https://fractal.ow2.io/specification/index.html): composites, boundary bindings, shared components and control interfaces already address hierarchical composition.
- [WASM Component Model: components](https://component-model.bytecodealliance.org/design/components.html) and [composition guide](https://component-model.bytecodealliance.org/composing-and-distributing/composing.html): repeated composition through typed imports/exports is an explicit existing capability.
- [de Alfaro and Henzinger, Interface Automata (2001)](https://research-explorer.ista.ac.at/record/4622): established formal compatibility and refinement with input assumptions and output guarantees.
- [An algebraic theory of interface automata (2014)](https://doi.org/10.1016/j.tcs.2014.07.018): compositional specification, substitution/refinement, hiding and related operators.

These are relevant strong baselines; this elementary proof is not presented as a novel theorem. The restricted model demonstrates feasibility, not independent necessity. No side-by-side executable Fractal/WASM/Acme composition test occurred. RSA can potentially define a portable profile over existing component mechanisms; it has not shown why an independent metamodel is required.

## 7. Remaining decision gate

The next experiment should test the original host-extension hypothesis, not add generic features. Select a single small end-to-end extension use case and map it onto two genuinely different existing environments (e.g. WASM component composition and Paper/Agent plugin host). Explicitly distinguish a static pipeline from host extension installation, capability exposure, identity, lifecycle and effect enforcement. Prefer reusing existing interface/refinement theory. Require independently sourced native contracts, a concrete counterexample showing semantic loss or a measurable reuse benefit, and a fair comparison of adapters. If no material advantage emerges, pursue a thin semantic profile or stop independent-standard development. Keep Phase 0 open and do not change PACN.
