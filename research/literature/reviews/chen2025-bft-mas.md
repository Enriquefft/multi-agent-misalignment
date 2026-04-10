---
title: "Rethinking the Reliability of Multi-agent System: A Perspective from Byzantine Fault Tolerance"
authors: [Chen et al.]
year: 2025
venue: arXiv
url: https://arxiv.org/abs/2511.10400
arxiv: "2511.10400"
tier: 2
status: reviewed
relevance: medium
---

# Byzantine Fault Tolerance for LLM Multi-Agent Systems

**Core claim:** LLM-based agents inherently exceed classical BFT bounds (f < n/3),
tolerating up to 85.7% Byzantine agents (6 out of 7) through their intrinsic
skepticism when processing erroneous messages. Proposes CP-WBFT, a confidence
probe-based weighted BFT consensus mechanism.

**Formal definition:**

No formal MAS tuple. Key formalizations:

Network: n nodes in various topologies (complete, star, tree, chain, random, layered)
with f Byzantine (malicious) nodes.

Classical BFT threshold: f < n/3

Confidence probes:
- Prompt-level: C_PCP(x) = parse(A(x oplus p_conf))
- Hidden-level: C_HCP(x, y) = sigma(w^T PCA(h_p^(l)) + b)
  where h_p^(l) = (1/|T_a|) sum_{t in T_a} h_t^(l) (pooled hidden states)

CP-WBFT consensus:
- Stage 1 (local refinement): if C_j(x) > C_i(x), agent i adopts j's response
- Stage 2 (aggregation): R = argmax_r {avg confidence among supporters, count}

Metrics:
- IAA: Initial Agent Accuracy
- FAA: Final Agent Accuracy (post-consensus)
- BFTI: Byzantine Fault Tolerance Improvement = FAA - IAA

**What it covers that we need:**
- Explicit Byzantine (adversarial/faulty) agents in multi-agent LLM systems
- Network topology effects on resilience
- Confidence-based detection mechanisms
- f < n/3 threshold and its violation by LLMs
- Directly relevant analogy: some agents are malicious, system must function

**What it's missing for our purposes:**
- Byzantine agents are STATIC (always faulty), no contagion to honest agents
- No concept of behavioral change or alignment drift
- No chain propagation (honest agents don't become Byzantine)
- Focuses on consensus/accuracy, not on behavioral misalignment
- No game-theoretic adversary model
- Defense-focused, not studying the dynamics of influence

**Key distinction from our work:** In BFT, honest agents stay honest and Byzantine
agents stay Byzantine. In our setting, the aligned agent CAN become misaligned
through interaction (contagion). BFT asks "can the system produce correct outputs
despite faulty agents?" We ask "can faulty agents corrupt the good ones?"

**Assessment for thesis:** BFT provides a useful ANALOGY and vocabulary (Byzantine
agents, fault tolerance thresholds, network topologies). The f < n/3 threshold
is a natural comparison point for our scaling laws (Chapter 7). However, BFT
fundamentally assumes agents don't change state, which is precisely what our
contagion framework models. We should cite BFT as the distributed systems analog,
note the key distinction (static vs. dynamic fault propagation), and use their
topological analysis as inspiration.
