---
title: "MARFT: Multi-Agent Reinforcement Fine-Tuning"
authors: []
year: 2025
venue: arXiv
url: https://arxiv.org/abs/2504.16129
arxiv: 2504.16129
tier: 1
status: reviewed-formalization
relevance: high
---

# MARFT

**Core claim:** <!-- Enrique fills after reading -->

**Methodology:** <!-- Enrique fills after reading -->

**Key results:** <!-- Enrique fills after reading -->

**Relevance to thesis:** Proposes RL fine-tuning for multi-agent LLM systems and explicitly notes that applying RL to multi-agent LLM settings is "underexplored." The thesis could use MARFT-style training to study how RL creates or prevents group-level misalignment.

**Formalization analysis (for thesis grounding):**

MARFT provides the most rigorous formal system model of any LLM multi-agent paper.

Single-agent foundation: Language-Augmented POMDP (Section 2.1.1):
  (V, S, O, A, T, R, gamma) where:
  - V: vocabulary
  - S: state space (semantic)
  - O: S -> V^L (observation function, maps to token sequences)
  - A subset V^L (action space as token sequences)
  - T: S x A -> S' (transition function)
  - R: S x A x S -> R (reward function)
  - gamma: discount factor

Multi-agent extension: Flexible Markov Game (Flex-MG, Section 3.1):
  (V, N, S, A_joint, T, R, gamma, D) where:
  - V: vocabulary
  - N = {1, ..., n}: agent set with organization constraints
  - S: state space
  - A_joint = prod_{i=1}^n A^i: joint action space
  - T: S x A_joint -> S'
  - R: S x A_joint -> R
  - gamma: discount factor
  - D: A_joint x A_joint -> {0,1}: DEPENDENCY FUNCTION indicating conditional
    dependencies between agent actions. D(a^i, a^j) = 1 means agent j's action
    depends on agent i's action.

Key innovations:
- Token sequences as actions (language-native)
- Dependency function D captures inter-agent relationships
- Asynchronous execution (agents act sequentially, not simultaneously)
- Profile-aware agent design (agent identity matters)

MARFT-A optimization uses PPO-style objective with conditioning on predecessors:
  r_t^m(theta) = pi_{theta_m}(a_t^m | s_t, a_hat_t^{1:m-1}) /
                  pi_{theta_old_m}(a_t^m | s_t, a_hat_t^{1:m-1})

**Implication for our formalization:** Flex-MG is the closest existing formal model
to what we need. It natively handles language (token sequences as actions), models
inter-agent dependencies via D, and supports heterogeneous agents. However, it is
designed for COOPERATIVE settings (single shared reward R) and has no adversary
model, monitoring component, or contagion dynamics. We could extend Flex-MG rather
than build from scratch.

**Notes:** <!-- Enrique fills after reading -->
