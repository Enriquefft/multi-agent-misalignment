---
title: "AI Control: Improving Safety Despite Intentional Subversion"
authors: [Ryan Greenblatt, Buck Shlegeris, Kshitij Sachan, Fabien Roger]
year: 2024
venue: ICML 2024
url: https://arxiv.org/abs/2312.06942
arxiv: "2312.06942"
tier: 1
status: reviewed
relevance: very-high
---

# AI Control Framework

**Core claim:** Develops and evaluates safety protocols that remain effective even
when the AI model is intentionally trying to subvert them. Introduces the "AI Control"
research agenda: can you safely use an untrusted model by combining it with a trusted
(but weaker) model and limited human oversight?

**Formal definition:** The original paper (Greenblatt & Shlegeris, 2024) is
empirically-focused and does NOT provide an explicit formal tuple definition. It
defines concepts in natural language:
- Protocol: a procedure that processes problems using an untrusted model U, a trusted
  model T, and limited human labor H
- Safety: probability that the protocol submits backdoored code at least once
- Usefulness: proportion of submitted code that is correct
- Red team/blue team game: blue team designs protocol, red team provides attack policy

The formal game-theoretic treatment is provided by the follow-up paper:

**Griffin et al. (2024), "Games for AI Control"** defines an AI-Control Game as a tuple:
(S, S_bot, A^B, A^R, Omega^B, Omega^R, I, P, R_Use, H) where:
- S: finite state space
- S_bot subset S: terminal states (unacceptable outcomes)
- A^B, A^R: action sets for Blue (protocol designer) and Red (adversary)
- Omega^B, Omega^R: observation sets for Blue and Red
- I in Delta(S x Omega^B x Omega^R): initial state/observation distribution
- P: stochastic transition function
- R_Use: usefulness reward function
- H: finite horizon length

Key metrics:
- Safety(pi^B, pi^R) = P[S_H not in S_bot | scheming game, pi^B, pi^R]
- Usefulness(pi^B) = E[sum R_Use(S_t, A_t^B, S_{t+1}) | honest game, pi^B]
- AI-Control Equilibrium: Pareto-optimal (Safety, Usefulness) pair

Reduces to zero-sum POSG (Partially Observable Stochastic Game) via Lemma 5.2:
for weight w in [0,1], combined reward w*Safety + (1-w)*Usefulness.

**Original source:** Greenblatt et al. (2024), ICML. Follow-up: Griffin et al. (2024),
"Games for AI Control," arXiv:2409.07985.

**Citation impact:** ~83 citations (Semantic Scholar). Rapidly growing. Central to
Anthropic/Redwood Research's alignment strategy.

**What it covers that we need:**
- Explicit adversary model (untrusted model with adversarial intent)
- Trusted monitor observing untrusted model's outputs
- Safety vs. usefulness tradeoff (directly relevant)
- Red team / blue team evaluation methodology
- Formal game-theoretic treatment (via Griffin et al.)
- Directly related to our strategic positioning

**What it's missing for our purposes:**
- Single untrusted agent (not multi-agent contagion)
- No concept of an aligned agent BECOMING misaligned through interaction
- The trusted model remains trusted -- no contagion to monitors
- No natural language communication modeling (code-focused)
- No chain propagation concept
- No group dynamics or scaling laws

**Used in recent LLM multi-agent work (2024-2026):**
Yes. Griffin et al. (2024) provides the formal game-theoretic extension. Actively
used at Anthropic and Redwood Research. "AI Control safety case sketch" (2025)
builds on this framework. However, it has NOT been extended to multi-agent
contagion settings -- this is precisely our contribution.

**Assessment for thesis:** This is the single most important framework for our
positioning. Our thesis directly extends AI Control to multi-agent settings: "Can an
untrusted model corrupt the trusted ones?" The Griffin et al. formalization
(AI-Control Games as POSGs) provides the best available formal foundation. We
should build on the AI-Control Game tuple definition, extending it with:
(1) multiple agents with heterogeneous alignment, (2) inter-agent communication
channel, (3) contagion dynamics, (4) chain propagation. This gives us formal
grounding in a recognized framework while clearly showing our extension.
