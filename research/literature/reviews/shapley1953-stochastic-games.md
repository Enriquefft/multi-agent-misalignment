---
title: "Stochastic Games"
authors: [Lloyd S. Shapley]
year: 1953
venue: Proceedings of the National Academy of Sciences
url: https://www.pnas.org/doi/10.1073/pnas.39.10.1095
tier: 2
status: reviewed
relevance: medium
---

# Stochastic Games (Markov Games)

**Core claim:** Defines the first general dynamic model of multi-player games with
probabilistic state transitions, proving existence of stationary equilibria in
two-player zero-sum stochastic games.

**Formal definition:** A stochastic game is a tuple (I, S, {A^i}, P, g) where:
- I: finite set of players
- S: state space (finite set or measurable space)
- A^i: action set for each player i
- P: transition function P(S|s, a) -- probability of next state given current state
  and action profile a = (a^1, ..., a^|I|)
- g: payoff function g: S x A -> R^I, mapping state-action profiles to per-player rewards

Key properties:
- Generalizes both strategic-form games (to dynamic settings) and MDPs (to multi-player)
- Can be cooperative, competitive, or mixed-motive
- Each player can have different reward function (unlike Dec-POMDP)
- Encompasses zero-sum games as special case

**Original source:** Shapley (1953), PNAS, 39(10), 1095-1100. Nobel Prize-winning work.
Modern treatment: Filar & Vrieze (1997), "Competitive Markov Decision Processes."

**Citation impact:** ~500+ citations on Semantic Scholar (likely 5000+ on Google Scholar).
Foundational in game theory, economics, and multi-agent RL.

**What it covers that we need:**
- Multi-agent interaction with different objectives per agent (adversarial setting)
- State transitions driven by joint actions
- Can model competitive dynamics (adversary vs. aligned agents)
- Well-understood equilibrium concepts

**What it's missing for our purposes:**
- Discrete action spaces (not natural language)
- No partial observability in base formulation (POSG extension needed)
- No notion of monitoring or detection
- No concept of contagion or behavioral change
- No concept of alignment or misalignment
- Assumes rational equilibrium play (LLMs don't play equilibria)

**Used in recent LLM multi-agent work (2024-2026):**
Partially. The MARFT paper's Flex-MG (Flexible Markov Game) explicitly builds on
Markov games. POSGs (Partially Observable Stochastic Games) are used in adversarial
multi-agent RL. The Games for AI Control paper (Griffin et al., 2024) reduces AI Control
to zero-sum POSGs.

**Assessment for thesis:** Stochastic games provide the right *adversarial* structure
(different objectives per player) that Dec-POMDP lacks. However, like Dec-POMDP, they
assume discrete actions and don't natively model language, monitoring, or contagion.
The POSG extension (partially observable stochastic game) is closer to what we need.
We should cite Markov games as the game-theoretic foundation for adversarial
multi-agent interaction.
