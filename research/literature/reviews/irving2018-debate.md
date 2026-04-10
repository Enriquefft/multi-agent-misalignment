---
title: "AI Safety via Debate"
authors: [Geoffrey Irving, Paul Christiano, Dario Amodei]
year: 2018
venue: arXiv preprint
url: https://arxiv.org/abs/1805.00899
arxiv: "1805.00899"
tier: 2
status: reviewed
relevance: high
---

# AI Safety via Debate

**Core claim:** Training agents via self-play in a zero-sum debate game, judged by
a human, can produce aligned behavior. Debate with optimal play can answer any
question in PSPACE given polynomial-time judges (compared to NP for direct judging).

**Formal definition:** The debate game is defined informally (no explicit tuple) as:
- Given a question q in Q, two agents state answers a_0, a_1 in A
- Agents take turns making statements s_0, s_1, ..., s_{n-1} in S up to a limit
- A polynomial-time judge H: Q -> {0, 1} observes the debate (q, a, s) and decides winner
- Zero-sum payoff: one agent wins, the other loses

Complexity-theoretic progression:
- P (0 debate steps): direct computation H(q)
- NP (1 step): exists x. H(q, x) -- prover provides witness
- Sigma_2^P (2 steps): exists x forall y. H(q, x, y)
- PSPACE (polynomial steps): exists x_0 forall x_1 ... H(q, x_0, ...)

Follow-up formalization by Brown-Cohen, Irving, Piliouras (2023): "Scalable AI Safety
via Doubly-Efficient Debate" defines a debate protocol as a family of tuples (A_n, B_n, V)
where A_n, B_n are finite strategy sets and V: {0,1}* -> [-1,1] is a polynomial-time
oracle Turing machine verifier.

**Original source:** Irving, Christiano, Amodei (2018), arXiv:1805.00899. OpenAI.

**Citation impact:** ~500+ citations. Highly influential in AI alignment. Spawned the
"debate" research agenda including DeepMind's formal treatment.

**What it covers that we need:**
- Two agents with opposing objectives (zero-sum), one truthful, one potentially deceptive
- Natural language communication (agents make statements)
- A judge/verifier with limited capability observing the interaction
- Formal complexity-theoretic guarantees
- Directly relevant conceptual model: adversary tries to convince judge of falsehood

**What it's missing for our purposes:**
- Only 2 agents (not N agents with varying alignment)
- No concept of contagion -- the judge doesn't "become misaligned," just makes wrong decisions
- The truthful agent is assumed to always exist and play optimally
- No concept of behavioral change or persistence across interactions
- No monitoring as a separate component (judge IS the monitor)
- Assumes optimal play (equilibrium), which doesn't hold for LLMs
- No notion of group dynamics or scaling

**Used in recent LLM multi-agent work (2024-2026):**
Yes. The debate framework continues to be actively developed. Brown-Cohen et al. (2023)
formalized it rigorously. Recent work (2025-2026) includes "Debate is efficient with your
time" (2026) and practical debate implementations for LLM alignment. The CW-POR paper
(Agarwal & Khanna, 2025) directly studies persuasion in LLM debates.

**Assessment for thesis:** The debate framework is conceptually closest to our
deliberate contagion setting (two agents, one adversarial, a judge observes). However,
it fundamentally models a DIFFERENT problem: scalable oversight (can a weak judge
identify truth?), not contagion (does the aligned agent adopt wrong behavior?). In
debate, the aligned agent is assumed incorruptible. In our setting, the aligned agent
IS the one being corrupted. We should cite debate as a conceptual ancestor but note
this key distinction.
