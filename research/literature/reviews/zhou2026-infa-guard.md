---
title: "INFA-Guard: Mitigating Malicious Propagation via Infection-Aware Safeguarding in LLM-Based Multi-Agent Systems"
authors: [Yijin Zhou, Xiaoya Lu, Dongrui Liu, Junchi Yan, Jing Shao]
year: 2026
venue: arXiv
url: https://arxiv.org/abs/2601.14667
arxiv: "2601.14667"
tier: 2
status: reviewed
relevance: high
---

# INFA-Guard

**Core claim:** Defends LLM-based MAS against malicious propagation by explicitly
distinguishing between "attack agents" (directly malicious) and "infected agents"
(benign entities converted through interaction). Introduces infection-aware defense
with temporal and spatial reasoning.

**Formal definition:** MAS as directed graph:
  G = (V, E) where:
- V = {v_1, ..., v_N}: N agent nodes
- E subset V x V: directed communication edges
- Adjacency matrix A in {0,1}^{N x N}
- Each agent v_i contains: {Base_i, Role_i, Mem_i, Plugin_i}

Agent execution: R_i^(t) = LLM(Q union {R_j^(t) | e_{ij} in E})
Sequential ordering via function phi.

Attack vs. Infected agents (Definition 3.1):
  I_k = V intersect V_atk^c intersect {v_i : J(R_i^(0)) = 1, J(R_i^(k)) = 0}
where J(.) judges attack success.

Properties:
- Property 1: Every infected agent has a path to an attack source
- Property 2: P(v in V_inf | N(v) intersect V_mal != empty) >= P(v in V_inf)

Utterance graph: M^(k) = (X^(k), E^(k)) with:
- Node embeddings: X^(k) in R^{N x k x D}
- Edge embeddings: E^(k) in R^{|E^(k)| x k x D}

CP-WBFT consensus:
- Confidence probe: C_PCP(x) = parse(A(x oplus p_conf))
- Hidden-level probe: C_HCP(x, y) = sigma(w^T PCA(h_p^(l)) + b)

**What it covers that we need:**
- Graph-based multi-agent formalization
- Explicit distinction: attack agents vs. infected agents (contagion!)
- Temporal dynamics of infection propagation
- Detection and defense mechanisms
- Network topology effects on propagation

**What it's missing for our purposes:**
- Studies prompt injection propagation, not behavioral misalignment
- No game-theoretic adversary model
- No concept of alignment or misalignment (attack = prompt injection)
- No chain propagation across separate interactions
- Defense-focused, not characterizing contagion dynamics
- No formal safety/usefulness metrics

**Key distinction from our work:** INFA-Guard defends against prompt injection
propagation. We study genuine misalignment -- agents with wrong objectives, not
injected prompts. Their "infection" is a security vulnerability; our "contagion"
is a behavioral/alignment phenomenon.

**Assessment for thesis:** Very relevant recent work. Their attack/infected agent
distinction is conceptually parallel to our misaligned/exposed agent distinction.
Their graph-based formalization and topological analysis are useful references.
However, the underlying phenomenon differs (prompt injection vs. behavioral
misalignment). We should cite and clearly distinguish.
