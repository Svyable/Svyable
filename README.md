# Sven Hardy Benson · Svyable

I use Lean 4 to check mathematical arguments and build tools for people who use the results. My work includes AI-assisted discovery, formalization and review.

## Open-source contributions

- **MathEconLib** · I contributed a [Frisch–Waugh–Lovell theorem without rank assumptions](https://github.com/matheconlib/matheconlib/pull/420) and a [quadratic knapsack theorem for capped allocations](https://github.com/matheconlib/matheconlib/pull/875).
- **Google DeepMind Formal Conjectures** · I [formalized the question about maximum covered density](https://github.com/google-deepmind/formal-conjectures/pull/11029) and [proved that the zero test leaves the rough subsum unchanged](https://github.com/google-deepmind/formal-conjectures/pull/11032). The latter settles a choice of convention in Erdős #460. The divergence question remains open.

[Browse merged upstream contributions](https://github.com/pulls?q=is%3Apr+is%3Amerged+author%3ASvyable+-user%3ASvyable)

## Working with other contributors

When [bocowgill](https://github.com/bocowgill) proposed moving the regression theorem into MathEconLib’s statistics library, I [checked both directions and the original example](https://github.com/matheconlib/matheconlib/pull/1466#pullrequestreview-6532459482). On [kajitetsuya’s panel-data extension](https://github.com/matheconlib/matheconlib/pull/1748#pullrequestreview-6530265461), I tested the interface by deriving a pairwise sum-of-squares identity for groups of unequal sizes.

I welcome reproductions and counterexamples. A useful starting point is the smallest input where a claim fails, together with the declaration or calculator and the result you expected. [Snowball](https://github.com/Svyable/snowball) explains how to check a proof or contribute an example.

## Research
- Open problems in combinatorics, number theory, complex analysis, set theory.
- Machine-checked mathematical economics and decision theory.
- Novel bounds, counterexamples, structural classifications — labeled
  candidate-novel until priority is independently audited.
- Interactive exploration and reproducible research infrastructure.

Selected results (exact labels; candidate-novel = priority audit pending):
- Erdős 460(ii) as formalized in Formal Conjectures: negation proved in Lean, submitted to Palomar Dec 22 (registry ID pending)
  (proper-only reciprocal sum cannot tend to infinity); (i)/(iii) open.
  https://github.com/Svyable/erdos-460
- Erdős 650 open-3N variant: first failure at m=17 assembled in Lean,
  standard axioms; archival replay PASS Dec 22, artifacts preserved.
  https://github.com/Svyable/erdos-650
- Erdős–Kleitman e(13,4)=7936 and e(17,4)=128888: candidate-novel exact
  values, unconditional Lean (general s=4 theorem since registered by others).
  https://github.com/Svyable/500
- Erdős 738: exact statement proved as donor-credit transport/composition.
- Mathematical economics: stable-matching size bound and blocking vertex
  cover, candidate-novel, in the MathEconLib fork.
  https://github.com/Svyable/matheconlib
- Kleitman e(16,5)=65,116 and Golomb Y(1,10)>=58: candidate-novel exact/
  lower-bound theorems, unconditional Lean, packaged for Palomar (submit
  queue after Rotkiewicz; priority audit pending). https://github.com/Svyable/500
- Erdős 1024 Phelps–Rödl L(n)=Theta(sqrt(n log n)): classical theorem fully
  formalized in Lean, exact statement; another formalization exists.
  Erdős 589 exact order open; grid-construction obstruction proved in Lean.
- Integer tiling universality and Lonely Runner collision classification:
  Lean theorems, exact scope in repo; no priority claim.

Full scoreboard with prior work and verification levels:
https://github.com/Svyable/scoreboard/blob/main/docs/achievements.md

## Principles
Definitions before proofs. Uniform theorems over isolated examples.
Unconditional results over hidden assumptions. Reproducibility over reputation.
Explicit attribution and transparent AI assistance. Independent verification
and open mathematical criticism.

The objective is not to generate more mathematics. It is to discover
mathematics that survives verification.
