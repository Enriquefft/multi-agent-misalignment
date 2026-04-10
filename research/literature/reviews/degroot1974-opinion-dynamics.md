---
title: "Reaching a Consensus"
authors: [Morris H. DeGroot]
year: 1974
venue: Journal of the American Statistical Association
url: https://www.tandfonline.com/doi/abs/10.1080/01621459.1974.10480137
tier: 2
status: reviewed
relevance: low-medium
---

# DeGroot Model of Opinion Dynamics

**Core claim:** Agents in a network reach consensus by iteratively averaging their
opinions with those of their neighbors, weighted by a trust/influence matrix.

**Formal definition:**
  x(t+1) = W * x(t)
where:
- x(t) in R^n: vector of agent opinions at time t
- W = (w_{ij}) in R^{n x n}: row-stochastic influence/trust matrix
- w_{ij}: weight agent i places on agent j's opinion

Convergence: if W is strongly connected and aperiodic, opinions converge to
consensus x* = (pi^T x(0)) * 1, where pi is the stationary distribution
(left eigenvector of W for eigenvalue 1). The weights pi_i represent social power.

Extensions:
- Friedkin-Johnsen (FJ) model: x(t+1) = Lambda * W * x(t) + (I - Lambda) * x(0)
  where Lambda = diag(lambda_1, ..., lambda_n) captures susceptibility to influence.
  lambda_i = 0 means agent i is stubborn (keeps initial opinion).

**Original source:** DeGroot (1974), JASA, 69(345), 118-121.
Friedkin & Johnsen (1990) extension.

**Citation impact:** Foundational in social network analysis. Thousands of citations.

**What it covers that we need:**
- Formal model of how agent opinions change through interaction
- Influence propagation through a network
- Convergence to consensus (or persistent disagreement in FJ model)
- Stubborn agents (agents resistant to influence) via FJ extension
- Well-understood mathematics (linear algebra, Markov chains)

**What it's missing for our purposes:**
- Continuous opinions, not discrete actions or natural language
- No adversary model (all agents are modeled symmetrically)
- No concept of "correct" vs "incorrect" -- just opinion averaging
- No partial observability or private information
- No monitoring or detection
- No concept of misalignment (no ground truth to deviate from)
- Linear dynamics (LLM interactions are highly nonlinear)

**Used in recent LLM multi-agent work (2024-2026):**
Yes, but tangentially. Recent work (2025-2026) studies opinion dynamics in LLM agent
populations using DeGroot-like models, finding LLMs exhibit systematic biases toward
consensus. The FDE-LLM algorithm fuses DeGroot dynamics with LLM role-playing.

**Assessment for thesis:** The DeGroot model provides a useful ANALOGY for our
contagion dynamics (opinions/behaviors propagate through interaction), and its
mathematical framework (convergence analysis, influence matrices) could inspire
analysis of our contagion rates. However, it is far too simple to serve as our
primary formalization. We could use it as a simplified analytical model in Chapter 7
(scaling laws) to derive predictions about how contagion rates scale with group
size and adversary ratio, then test those predictions empirically.
