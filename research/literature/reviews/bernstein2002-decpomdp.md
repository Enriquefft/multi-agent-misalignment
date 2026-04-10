---
title: "The Complexity of Decentralized Control of Markov Decision Processes"
authors: [Daniel S. Bernstein, Robert Givan, Neil Immerman, Shlomo Zilberstein]
year: 2002
venue: Mathematics of Operations Research
url: https://pubsonline.informs.org/doi/10.1287/moor.27.4.819.297
arxiv: "1301.3836"
tier: 2
status: reviewed
relevance: medium
---

# Dec-POMDP: The Canonical Multi-Agent Decision-Making Formalism

**Core claim:** Decentralized control of cooperative multi-agent systems under partial
observability is NEXP-complete, establishing the fundamental intractability of optimal
decentralized decision-making.

**Formal definition:** A Dec-POMDP is a tuple (S, {A_i}, T, R, {Omega_i}, O, gamma) where:
- S: finite set of environment states
- {A_i}: set of actions for each agent i, with joint action space A = x_i A_i
- T: transition function T(s, a, s') = P(s'|s, a)
- R: shared team reward function R: S x A -> R
- {Omega_i}: observation set for each agent i, with joint observations Omega = x_i Omega_i
- O: observation function O(s', a, o) = P(o|s', a)
- gamma: discount factor in [0, 1]

Key properties:
- Fully cooperative (single shared reward)
- Decentralized execution (agents choose actions independently)
- Partial observability (each agent sees only its own observations)
- NEXP-complete in the worst case

**Original source:** Bernstein, Givan, Immerman, Zilberstein (2002). Mathematics of
Operations Research, 27(4), 819-840. Foundational paper. Comprehensive treatment in
Oliehoek & Amato (2016), "A Concise Introduction to Decentralized POMDPs."

**Citation impact:** Extremely highly cited (1000+ on Google Scholar). The standard
framework for cooperative multi-agent decision-making under uncertainty.

**What it covers that we need:**
- Multi-agent decision-making with partial observability
- Formal state transitions and joint actions
- Each agent has its own observation space (information asymmetry)
- Well-studied framework with extensive algorithmic literature

**What it's missing for our purposes:**
- Assumes fully cooperative setting (single shared reward) -- our setting has an adversary
- No notion of communication via natural language -- actions are discrete tokens
- No concept of monitoring or detection
- No adversary or Byzantine agent model
- No concept of contagion or behavioral change over time
- No notion of agent "alignment" or "misalignment"
- Computational intractability (NEXP-complete) makes exact solutions infeasible

**Used in recent LLM multi-agent work (2024-2026):**
Yes. Recent work (2025) formalizes LLM collaboration as Dec-POMDP for cooperative
MARL, e.g., MAGRPO (Multi-Agent GRPO). However, this is used for cooperative
settings (training LLMs to collaborate), not adversarial/safety settings. The MARFT
paper (2025) extends this to Flex-MG which generalizes Dec-POMDP.

**Assessment for thesis:** Dec-POMDP is too restrictive for our needs. It assumes
full cooperation, has no adversary model, and its action spaces don't accommodate
natural language. However, it is an important ancestor framework. We should cite it
as the canonical formalism we depart from, explaining why the cooperative assumption
is insufficient for studying misalignment contagion.
