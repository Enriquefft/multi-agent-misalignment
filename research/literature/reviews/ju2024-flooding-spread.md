---
title: "Flooding Spread of Manipulated Knowledge in LLM-Based Multi-Agent Communities"
authors: [Tianjie Ju, et al.]
year: 2024
venue: arXiv
url: https://arxiv.org/abs/2407.07791
arxiv: "2407.07791"
tier: 2
status: reviewed
relevance: high
---

# Flooding Spread of Manipulated Knowledge

**Core claim:** Manipulated knowledge (counterfactual and toxic) can spread through
LLM-based multi-agent communities without explicit prompt manipulation, via a
two-stage attack (Persuasiveness Injection + Manipulated Knowledge Injection).

**Formal definition:** No formal system-level tuple definition. Components defined
individually:

Agent definition (Equation 3):
  A_i = {name_i, gender_i, personality_i, style_i, hobbies_i}
Community: N agents {A_1, ..., A_N} with diverse attributes.

Message structure (Equation 4):
  m_j^t(A_i) = {content_j^t, source_i, timestamp_t}

Knowledge representation (Equation 2): triples e = (s, r, o -> o*)
where an edit modifies object from o to target o*.

Knowledge editing via ROME (Equation 6) and value vector optimization (Equation 7).
LoRA parameter updates (Equation 5). DPO loss (Equation 1).

Accuracy metrics:
  acc(new) = (1/N) sum 1(o_hat_i = o_i^new)
  rephrase robustness, locality preservation

**What it covers that we need:**
- Multi-agent LLM community with natural language communication
- Spread of manipulated information through agent interaction
- Agents with diverse personas and attributes
- Shared chatroom communication protocol
- Empirical measurement of how "contagion" spreads

**What it's missing for our purposes:**
- No formal graph-theoretic or network model of propagation
- Studies knowledge/factual manipulation, NOT behavioral misalignment
- No formal threat model with game-theoretic structure
- No monitoring or detection component
- No concept of alignment or misalignment (only factual correctness)
- No concept of chain propagation or tipping points
- Informal definitions only (no tuple, no formal system model)

**Key distinction from our work:** Flooding Spread studies propagation of false
FACTS (knowledge). Our thesis studies propagation of misaligned BEHAVIOR (objectives,
reasoning patterns). An agent that repeats a false fact is still aligned -- it just
has wrong information. An agent that starts pursuing wrong goals has been contagioned.
This is a fundamental conceptual difference.

**Assessment for thesis:** Important related work to cite and distinguish from.
Their informal agent/message definitions are useful reference points, but their
formalization is insufficient for our needs. We need a game-theoretic framework
with adversary model, monitoring, and behavioral (not factual) contagion.
