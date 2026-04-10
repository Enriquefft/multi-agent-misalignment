---
title: "Why Do Multi-Agent LLM Systems Fail?"
authors: [Mert Cemri, Melissa Pan, et al.]
year: 2025
venue: NeurIPS 2025
url: https://arxiv.org/abs/2503.13657
arxiv: 2503.13657
tier: 1
status: reviewed-formalization
relevance: high
---

# MAS Failure Taxonomy (MAST)

**Core claim:** <!-- Enrique fills after reading -->

**Methodology:** <!-- Enrique fills after reading -->

**Key results:** <!-- Enrique fills after reading -->

**Relevance to thesis:** First systematic taxonomy of MAS failure modes with 14 failure types across 1600+ traces. The thesis proposes a 15th failure mode: adversarial/misaligned agent behavior. This paper defines the gap the thesis fills.

**Formalization analysis (for thesis grounding):**

The paper does NOT provide a formal mathematical system model. Their definition is
informal and conceptual:

> An LLM-based agent is defined as an entity with prompt specifications (initial state),
> conversation trace (state), and ability to interact with environments (tool usage).
> A multi-agent system (MAS) is a collection of agents interacting through orchestration.

The 14 failure modes are organized taxonomically into 3 categories (FC1: specification
issues, FC2: inter-agent misalignment, FC3: task verification) with fine-grained modes
FM-1.1 through FM-3.3. These are defined in natural language with examples, NOT formal
predicates or mathematical conditions.

**Implication for our formalization:** MAST demonstrates that the field currently lacks
formal system models for LLM-based MAS. Their informal approach reflects the empirical
grounded-theory methodology. Our thesis fills this gap by providing a formal model
S = (A, tau, P, mu) that enables precise definitions of failure modes, especially
adversarial ones.

**Notes:** <!-- Enrique fills after reading -->
