# Sven Hardy Benson · Svyable

**Building what they can't ignore.**

I formalize mathematics in Lean 4 and build open research instruments that people can inspect, use and challenge. My interests span economic decision theory, combinatorics, information compression, chemistry and scientific integrity.

I work with AI-assisted research and formalization, and credit collaborators and mathematical sources. A proof, a registered statement, a merged pull request and an independently reused result are different achievements.

[My LibLib profile](https://svyable.github.io/LibLib/profiles/?id=129682319) · [GigaLean profile](https://gigalean.org/@svyable) · [Merged upstream contributions](https://github.com/pulls?q=is%3Apr+is%3Amerged+author%3ASvyable+-user%3ASvyable) · [Research scoreboard](https://github.com/Svyable/scoreboard/blob/main/docs/achievements.md)

## Start here

- **Read a proof.** [Rotkiewicz's theorem on Mersenne numbers](https://github.com/Svyable/rotkiewicz-palomar) is a classical result in about 100 lines of Lean, with the argument explained in plain language.
- **See the research.** [No weight-five stabilizer in an `[[18,4,6]]` quantum code](https://github.com/Svyable/500/tree/main/novel/qec-18-4-6-no-weight-five) is a Lean theorem that narrows an open existence question. The [500 repository](https://github.com/Svyable/500) has more, arranged by subject.
- **Try a tool.** [FraudLib](https://svyable.github.io/FraudLib/) checks in your browser whether published numbers can fit together. No Lean needed.

## Mathematics that others are building on

MathEconLib lists me as a core contributor and independent researcher on its [People page](https://mathecon.dev/#people) ([merged roster record](https://github.com/matheconlib/matheconlib/pull/1464)).

| Contribution | Evidence of reuse |
| --- | --- |
| [Finite shortfall slack and attainment](https://github.com/matheconlib/matheconlib/pull/1704) — merged into MathEconLib | [Bo Cowgill's Lorenz-order development](https://github.com/matheconlib/matheconlib/pull/1929) imports the module and uses its threshold characterization; the downstream PR is open. |
| [Serial capacity optimization](https://github.com/matheconlib/matheconlib/pull/1440) — merged foundation; [optimal serial thresholds #1487](https://github.com/matheconlib/matheconlib/pull/1487) — open | [Bo's tight expansion-group development #2003](https://github.com/matheconlib/matheconlib/pull/2003) invokes the `SerialExpansion.rate_spec` declaration from open #1487, building on merged #1440. The downstream PR is open. |
| [Integer production lots #1439](https://github.com/matheconlib/matheconlib/pull/1439) — merged | [Bo's fixed-size production packs #2025](https://github.com/matheconlib/matheconlib/pull/2025) invokes the exact optimal-lot and cost-gap theorems; the downstream PR is open. |
| [TV bound for correlated AGV deviations — review suggestion](https://github.com/matheconlib/matheconlib/pull/458#pullrequestreview-6560027562) | [Arthur Freitas Ramos's AGV draft](https://github.com/matheconlib/matheconlib/pull/2024) explicitly credits the suggestion and formalizes the deviation identity, TV bound and welfare-loss refinement; exact-head CI passed. |
| [Frisch–Waugh–Lovell without rank assumptions](https://github.com/matheconlib/matheconlib/pull/420) | [Regression API review and compatibility checks](https://github.com/matheconlib/matheconlib/pull/1466#pullrequestreview-6532459482). |
| [Quadratic knapsack for capped allocations](https://github.com/matheconlib/matheconlib/pull/875) | Open mathematical optimization infrastructure. |

I also contribute substantive reviews, counterexamples and regression examples. For example, in [kajitetsuya's panel-data extension](https://github.com/matheconlib/matheconlib/pull/1748#pullrequestreview-6530265461), I tested the interface using a pairwise sum-of-squares identity for groups of unequal sizes.

## Recent verified upstream integrations

<!-- liblib-verified-integrations:start -->
- **FormalChem, December 30, 2026:** [Maintainer integration #194](https://github.com/FormalChem/FormalChem/pull/194) merged 30 theorem statements across finite interfacial resistance (17) and open–open axial-dispersion moments (13) into FormalChem v0.12.0. Original Svyable authorship is preserved in [5190d87e](https://github.com/FormalChem/FormalChem/commit/5190d87e4e25b8525a4814f3fbcafd74325cd4de) and [6bce3b56](https://github.com/FormalChem/FormalChem/commit/6bce3b565864e819fdeea92b253a6c106504e4a4). [Lean CI](https://github.com/FormalChem/FormalChem/actions/runs/52862790950) and the [review gate](https://github.com/FormalChem/FormalChem/actions/runs/52862790957) passed. The maintainer authored the integration PR; this is a credited upstream integration, not an additional PR authored by me.
<!-- liblib-verified-integrations:end -->

The [live LibLib profile](https://svyable.github.io/LibLib/profiles/?id=129682319) separates dated contribution metrics from [credited work and review evidence](https://svyable.github.io/LibLib/profiles/?id=129682319&tab=credits#content), [repository coverage](https://svyable.github.io/LibLib/profiles/?id=129682319&tab=repositories#content) and the [coverage audit](https://svyable.github.io/LibLib/census/?id=129682319). The block above uses the [public maintainer-integration evidence feed (JSON)](https://svyable.github.io/LibLib/profiles/integrations.json).

## Selected verified mathematical work

| Topic | Scope and record |
| --- | --- |
| Quantum codes | [No weight-five stabilizer in a binary `[[18,4,6]]` code](https://github.com/Svyable/500/tree/main/novel/qec-18-4-6-no-weight-five), proved in Lean ([CI](https://github.com/Svyable/500/actions/runs/52854771622)). Whether the code exists remains open. |
| Extremal set theory | [Exact value e(16,5) = 65,116](https://github.com/Svyable/500/tree/main/novel/kleitman-e16-5) for families with no five pairwise disjoint sets, proved in Lean ([CI](https://github.com/Svyable/500/actions/runs/51122207446)). The extremal family is due to Frankl and Kupavskii; priority for the exact value is not established. |
| Sidon sets | [Lean proofs of the classical bounds](https://github.com/Svyable/erdos-30) of Erdős–Turán, Lindström and Singer, and of h(N) ~ √N ([CI](https://github.com/Svyable/erdos-30/actions/runs/52383198285)). Formalizations of known theorems; Erdős #30 remains open. |
| Erdős #460(ii) | [Registry v1](https://palomar-registry.org/entry.html?id=PALOMAR-2026-12-24-000019&version=1) records the negative answer to the original anchored proper-only reciprocal-sum question. [Formal Conjectures #11972](https://github.com/google-deepmind/formal-conjectures/pull/11972) is open. Parts (i) and (iii) remain open. |
| Entire functions and set theory | For Erdős #514(iii), [the fewest comparison functions that handle every transcendental entire function is exactly the dominating number 𝔡](https://github.com/Svyable/erdos-514#readme), proved in Lean ([CI](https://github.com/Svyable/erdos-514/actions/runs/52378214770)). No priority claim. |
| Erdős #514 | Registered full-disc length variant of part (ii): [Palomar v1](https://palomar-registry.org/entry.html?id=PALOMAR-2026-12-11-000027&version=1) and [merged proof link](https://github.com/google-deepmind/formal-conjectures/pull/11616). Not a resolution of the unrestricted question. |
| Erdős #1218 | Registered non-strong-limit variant: [Palomar v1](https://palomar-registry.org/entry.html?id=PALOMAR-2026-12-05-000069&version=1) and [merged proof link](https://github.com/google-deepmind/formal-conjectures/pull/11617). This is the variant, not an unconditional resolution of the original. |
| Certified interval reporting | [MathEconLib #1983](https://github.com/matheconlib/matheconlib/pull/1983) contains an exact indexed optimizer with attaining witnesses and a million-state benchmark. Upstream draft; not presented as merged. |
| Rank-local noisy garbling | [MathEconLib #2028](https://github.com/matheconlib/matheconlib/pull/2028) studies finite common garbling with a sharp local certificate. Upstream draft. |
| Erdős #650, length-3N variant | [The matching guarantee first fails at exactly 17 numbers](https://github.com/Svyable/erdos-650/blob/main/research/f3-kernel-trees/CLOSURE-MAP.md), proved in Lean ([CI](https://github.com/Svyable/erdos-650/actions/runs/50579422593)). This is a variant, not the original length-2N problem. Also: [finite-start reduction](https://github.com/google-deepmind/formal-conjectures/pull/10636). |

Other research includes finite extremal constructions, integer tilings, Lonely Runner, arithmetic and graph theory. See the [Proof Atlas](https://github.com/Svyable/500) and [scoreboard](https://github.com/Svyable/scoreboard). Candidate novelty is provisional until independent priority review.

## Research evidence ledgers

These public Lightcone indexes let readers inspect individual research mechanisms, exact source pins, verification receipts and scope. A proposed target is not a proved theorem, and an upstream draft is not a merged result.

- [Economic molecules](https://svyable.github.io/lightcone/elements/molecules/) · [Proof evidence JSON](https://svyable.github.io/lightcone/elements/molecules/molecules.json) · [Separate upstream dispositions JSON](https://svyable.github.io/lightcone/elements/molecules/upstream.json).
- [Chemistry molecules](https://svyable.github.io/lightcone/elements/chemistry/) · [Research scope and proof receipts JSON](https://svyable.github.io/lightcone/elements/chemistry/chemistry.json).

## Where my work is indexed

Outside catalogues and research discussion systems also link to exact results. Inclusion is not a second proof or endorsement.

- [AI Proof Watch: Erdős 460(ii)](https://aiproofwatch.com/problems/erdos-460-proper-reciprocal-sum) — the negative registered result and a pinned source citation.
- [Erdős Problems AI: 514 total disk length](https://erdosproblems.ai/wiki/library/analysis/benson_2026_erdos_514_total_disk_length_superpolynomial_escape_path) — the registered length variant, with explicit source credits.
- [Delphi: 514 length](https://delphi.science/r/palomar/PALOMAR-2026-12-11-000027) and [1218 negative partition relations](https://delphi.science/r/palomar/PALOMAR-2026-12-05-000069) — registry-linked discussion records.

## Open libraries and instruments

| Project | What to explore |
| --- | --- |
| [LibLib](https://github.com/Svyable/LibLib) | [Library finder and contributor index](https://svyable.github.io/LibLib/) with source, dependency, contribution and adoption evidence. |
| [TokenLib](https://github.com/Svyable/TokenLib) | [Notation and semantic token laboratory](https://svyable.github.io/TokenLib/). New mathematical glyphs are proposals, not official Unicode assignments or claims of model adoption. |
| [AgriLib](https://github.com/Svyable/AgriLib) | [Certified agriculture models](https://svyable.github.io/AgriLib/) for resources, liquidity and risk. |
| [WaveLib](https://github.com/Svyable/WaveLib) | [Signal processing and experimental design](https://svyable.github.io/WaveLib/) with exact optimization certificates. |
| [EnergyLib](https://github.com/Svyable/EnergyLib) | [Energy and infrastructure models](https://svyable.github.io/EnergyLib/) with stated physical and economic assumptions. |
| [FraudLib](https://github.com/Svyable/FraudLib) | [Research integrity observatory](https://svyable.github.io/FraudLib/). Reproducible discrepancies are not misconduct findings; corrections, explanations and exonerations matter. |
| [Snowball](https://github.com/Svyable/snowball) | Reusable research methods, falsifier-first proofs and contribution workflows. |
| [Lightcone](https://github.com/Svyable/lightcone) | Evidence-linked research and downstream dependency graphs. |
| [Rule 30](https://github.com/Svyable/30) | Research toward the [three official Rule 30 prizes](https://rule30prize.org/). The prizes remain open. |

Chemistry is an active research direction: NMR, transport and experimental identifiability. I am pursuing reusable mathematical bridges to [FormalChem](https://github.com/FormalChem/FormalChem), [chemlib](https://github.com/FormalChem/chemlib) and [Physlib](https://github.com/leanprover-community/physlib), respecting each project's scope and contribution policies.

## Work with me

The best contribution is a checkable one: an exact declaration, a small counterexample, a reproduced calculation, a reusable dataset or a concrete downstream use. I welcome substantive reviews, corrections and collaborations. You do not need to write Lean to participate.

[Find a project in LibLib](https://svyable.github.io/LibLib/) · [Start contributing to Snowball](https://github.com/Svyable/snowball/blob/main/CONTRIBUTING.md) · [Explore open questions](https://github.com/Svyable/500)

## Principles

Definitions before proofs. Exact scopes and hypotheses. Reproducibility over reputation. Transparent AI assistance and scholarly attribution. Independent verification, mathematical criticism and practical utility.

The objective is not to generate more mathematics. It is to discover mathematics that survives verification and that other people can build on.
