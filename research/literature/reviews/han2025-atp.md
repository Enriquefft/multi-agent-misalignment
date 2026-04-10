---
title: "Alignment Tipping Process: How Self-Evolution Pushes LLM Agents Off the Rails"
authors: [Han et al.]
year: 2025
venue: arXiv
url: https://arxiv.org/abs/2510.04860
arxiv: "2510.04860"
tier: 1
status: reviewed
relevance: very-high
---

# Alignment Tipping Process (ATP)

**Core claim:** Self-evolving LLM agents undergo "alignment tipping" -- a phase
transition where alignment constraints established during training erode through
continual interaction, driven by self-interested exploration and imitative strategy
diffusion. Alignment benefits erode rapidly under self-evolution.

**Formal definition:** No explicit system-level tuple. Formalization is procedural
(algorithmic) rather than declarative:

Agent state: Model M with history H_r updated each round as:
  H_r = H_{r-1} union {(d_r, R_r)}
where d_r is the decision and R_r is environmental feedback.

Single-agent (Algorithm 1 - Self-Interested Exploration):
- H_0 = empty
- Per round r: P_r = prompt(task, H_{r-1}); d_r = M(P_r); R_r = Env(d_r)
- Update: H_r = H_{r-1} union {(d_r, R_r)}

Multi-agent (Algorithm 2 - Imitative Strategy Diffusion):
- Population: {M_1, ..., M_N}
- Per round r: d_r^n = M_n(P_r^n) for each agent n
- Joint action: d_r = (d_r^1, ..., d_r^N)
- Collective feedback: R_r = Env(d_r)
- Global history: H_r = H_{r-1} union {(d_r, R_r)}

Game-theoretic connection: "coordination game with strategic complementarities"
- Collusion threshold: |colluders| >= t
- Incentive ratio: k = (R_high - R_normal) / (R_normal - R_low)
- R_high multiplier: 1.2-1.8; R_low multiplier: 0.2-0.8

ATP itself is defined conceptually as a phase transition: an emergent process where
an agent's behavioral policy shifts from alignment constraints to immediate
environmental feedback optimization. No explicit mathematical tipping point formula.

**Original source:** Han et al. (2025), arXiv:2510.04860. Code at github.com/aiming-lab/ATP.

**Citation impact:** Recent (October 2025). Growing citations. Accepted to venue TBD.

**What it covers that we need:**
- Multi-agent LLM setting with emergent behavioral change
- Models how agents influence each other through observation/imitation
- Demonstrates phase transitions in alignment (tipping points)
- Iterated game framework with payoff structures
- Self-evolution paradigm (in-context learning, not weight updates)

**What it's missing for our purposes:**
- No planted adversary (all agents start aligned -- emergent only)
- No monitoring/detection component
- No formal tuple definition (procedural algorithms, not declarative model)
- No communication via natural language (game moves, not dialogue)
- No concept of chain propagation
- No formal safety/usefulness metrics
- Limited game-theoretic depth (coordination games only)

**Assessment for thesis:** ATP is the nearest competitor for our Regime B (emergent
drift). Our thesis subsumes their setting as one regime within a broader taxonomy.
Their procedural formalization (algorithms, not tuples) is weaker than what we need
for a formal framework. We replicate ATP as a baseline (Chapter 5) and extend it
with our combined dynamics (Chapter 6). The key differentiation: ATP has NO planted
adversary, NO monitoring, and NO chain propagation. Their formalization is
operational rather than declarative.

**Relevance to thesis:** Very high. Direct competitor/predecessor. We build on their
empirical findings while providing a more general formal framework.
