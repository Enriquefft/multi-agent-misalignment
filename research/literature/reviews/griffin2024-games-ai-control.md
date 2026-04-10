---
title: "Games for AI Control: Models of Safety Evaluations of AI Deployment Protocols"
authors: [Charlie Griffin, Louis Thomson, Buck Shlegeris, Alessandro Abate]
year: 2024
venue: arXiv (ICML workshop)
url: https://arxiv.org/abs/2409.07985
arxiv: "2409.07985"
tier: 1
status: reviewed
relevance: very-high
---

# Games for AI Control

**Core claim:** First formal game-theoretic model of AI Control evaluations. AI-Control
Games are multi-objective, partially observable stochastic games (POSGs) between a
protocol designer (Blue) and an adversarial red team (Red). Introduces methods for
finding optimal protocols by reducing to zero-sum POSGs.

**Formal definition:** An AI-Control Game is a tuple:
(S, S_bot, A^B, A^R, Omega^B, Omega^R, I, P, R_Use, H) where:
- S: finite state space
- S_bot subset S: terminal states representing unacceptable outcomes (safety violations)
- A^B: finite action set for Blue (protocol designer)
- A^R: finite action set for Red (adversarial red team); must include null action a_null
- Omega^B: finite observation set for Blue
- Omega^R: finite observation set for Red
- I in Delta(S x Omega^B x Omega^R): initial state/observation distribution
- P: stochastic transition function mapping to next states and observations
- R_Use: usefulness reward function
- H: finite horizon length

Player policies:
- Blue (memory-full): pi^B: Omega^B x Union_{i=0}^{H-1} (A^B x Omega^B)^i -> Delta(A^B)
- Red (memoryless): pi^R: Omega^R -> Delta(A^R)

Two games played:
- Honest game (oplus): untrusted model behaves honestly. Measures Usefulness.
- Scheming game (otimes): untrusted model controlled by Red. Measures Safety.

Safety(pi^B, pi^R) = P[S_H not in S_bot | scheming game]
Usefulness(pi^B) = E[sum R_Use | honest game]

AI-Control Equilibrium: Pareto-optimal pair on Safety-Usefulness frontier.

**Key theorem (Lemma 5.2):** Reduction to zero-sum POSG G_w with combined reward
w * Safety + (1-w) * Usefulness recovers points on the Pareto frontier.

**Trusted Monitoring protocols** parameterized by threshold false-positive rates
(q^a, q^d) determining when to audit vs. defer. Safety computable via dynamic
programming (Proposition 4.1).

**Original source:** Griffin, Thomson, Shlegeris, Abate (2024), arXiv:2409.07985.

**Citation impact:** Recent paper, growing citations. Formalizes the empirical
AI Control work by Greenblatt & Shlegeris.

**What it covers that we need:**
- Rigorous game-theoretic formalization of adversarial AI deployment
- Explicit safety and usefulness metrics with formal definitions
- Monitoring (trusted model observing untrusted model)
- POSG structure handles partial observability
- Equilibrium analysis for protocol design
- Formal reduction theorems

**What it's missing for our purposes:**
- Single untrusted agent interacting with protocol (not multi-agent contagion)
- No agent-to-agent communication channel
- No concept of alignment change (the trusted model stays trusted)
- No contagion dynamics or behavioral propagation
- No group dynamics or emergent behavior
- Actions are protocol decisions (audit/defer), not natural language

**Assessment for thesis:** This is the strongest formal candidate for our foundation.
The AI-Control Game tuple is rigorous, published, and directly relevant. Our
extension would: (1) replace the single untrusted model with a heterogeneous
population of agents, (2) add an inter-agent communication channel, (3) model
alignment state changes (contagion), (4) extend the safety metric to capture
cascade/propagation risk. The POSG reduction gives us access to established
solution concepts and analysis tools.
