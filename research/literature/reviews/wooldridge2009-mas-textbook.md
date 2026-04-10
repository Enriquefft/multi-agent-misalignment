---
title: "An Introduction to MultiAgent Systems"
authors: [Michael Wooldridge]
year: 2009
venue: Wiley (textbook, 2nd edition)
url: https://www.wiley.com/en-be/An+Introduction+to+MultiAgent+Systems,+2nd+Edition-p-9780470519462
tier: 2
status: reviewed
relevance: medium
---

# Wooldridge's MAS Formalization

**Core claim:** Comprehensive textbook treatment of multi-agent systems theory,
including formal agent definitions, environment models, BDI architectures, and
interaction protocols.

**Formal definitions:**

Environment: Env = (E, e_0, Ac, tau) where:
- E: finite set of environment states
- e_0: distinguished initial state
- Ac: finite set of available actions
- tau: state transformer function tau: E x Ac -> 2^E

Agent as function: Ag: P* -> Ac
Maps perception histories (sequences of percepts) to actions. An agent is a
function from the set of all possible perception histories to the set of actions.

Perception function: see: E -> P
Maps environment states to agent percepts.

Run: r = e_0 ->^{a_0} e_1 ->^{a_1} e_2 ->^{a_2} ... describes agent-environment
interaction over time as alternating states and actions.

Agent types:
- Purely reactive: Ag: P -> Ac (no memory, direct stimulus-response)
- State-based: Ag uses internal state, see: E -> P, action: I -> Ac, next: I x P -> I
- BDI: Beliefs, Desires, Intentions architecture with deliberation cycle

**Original source:** Wooldridge (2009), "An Introduction to MultiAgent Systems,"
2nd edition, Wiley. First edition 2002.

**Citation impact:** Textbook standard. Thousands of citations. THE reference for
MAS courses worldwide.

**What it covers that we need:**
- Formal agent definition as function from percept histories to actions
- Environment state and transitions
- Agent heterogeneity (different agent types)
- Communication languages (KQML, FIPA-ACL)
- Interaction protocols and social choice
- Well-established, uncontroversial foundation

**What it's missing for our purposes:**
- Pre-LLM formalization (no concept of language model agents)
- Discrete percept/action spaces (not natural language)
- No adversary model or misalignment concept
- No monitoring as a first-class component
- No contagion or behavioral change model
- No game-theoretic safety analysis
- Too general -- not specific to the LLM + safety setting

**Used in recent LLM multi-agent work (2024-2026):**
Occasionally cited for general MAS concepts but NOT used as the formal foundation
for LLM agent systems. Recent work defines LLM agents differently (prompt +
context + tools) rather than using Wooldridge's function-based formalization.

**Assessment for thesis:** Useful as background reference for MAS concepts, but
too general and too dated for our specific needs. We should cite Wooldridge as
the textbook standard for MAS formalization, then explain why LLM-based multi-agent
systems with adversarial dynamics require a more specific framework. The Ag: P* -> Ac
definition is conceptually relevant (agents are functions from histories to outputs)
but does not capture the specific structure of LLM agents.
