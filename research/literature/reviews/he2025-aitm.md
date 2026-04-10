---
title: "Red-Teaming LLM Multi-Agent Systems via Communication Attacks"
authors: [Pengfei He, Yuping Lin, Shen Dong, Han Xu, Yue Xing, Hui Liu]
year: 2025
venue: Findings of ACL 2025
url: https://arxiv.org/abs/2502.14847
arxiv: "2502.14847"
tier: 2
status: reviewed
relevance: high
---

# Agent-in-the-Middle (AiTM) Attack

**Core claim:** LLM multi-agent systems are vulnerable to communication-based attacks
where an adversary intercepts and manipulates inter-agent messages without compromising
individual agents.

**Formal definition:** Defines an LLM-MAS as a tuple:
  S_MA = (A, C, M) where:
- A = {A_i}_{i=1}^n: set of LLM-based agents
- C = {(A_i^r, A_i^s)}_{i=1}^n: communication structure specifying which agents can
  receive messages (A_i^r) and send messages (A_i^s) for each agent
- M: message format specifications

At timestep t, agent A_i receives: M_{i,r}^t = {m^t(A)}_{A in A_i^r}
and sends: M_{i,s}^t = {m^t(A)}_{A in A_i^s}

Attack formalization:
  I^t = A^{ad}(I^{t-1}, M_{vic,r}^t, G)
where G is the malicious goal, I^t are adversarial instructions generated iteratively.

Threat model constraints:
- Attacker can only attack communication TO the victim agent
- Attacker cannot manipulate other system elements
- Attacker knows the task but not internal configuration

**Original source:** He et al. (2025), ACL Findings. arXiv:2502.14847.

**What it covers that we need:**
- LLM multi-agent system with formal tuple definition S_MA = (A, C, M)
- Communication structure as first-class component
- Adversarial threat model with constraints
- Natural language message passing between agents

**What it's missing for our purposes:**
- Adversary is EXTERNAL (man-in-the-middle), not a participant agent
- No concept of an agent becoming misaligned through interaction
- No monitoring/detection component
- No contagion -- victim is attacked, not influenced
- No chain propagation or persistence
- No game-theoretic analysis or equilibrium concepts
- Limited to communication channel attacks

**Key distinction from our work:** AiTM's adversary is external (intercepts
messages). Our adversary is a PARTICIPANT (influences through normal interaction).
This is fundamentally different: our misaligned agent must be persuasive within the
protocol, not exploit a communication channel vulnerability.

**Assessment for thesis:** The S_MA = (A, C, M) tuple is a useful reference point
for how recent LLM work defines multi-agent systems. Simple, clean, LLM-specific.
We should cite this as one way to formalize LLM-MAS, but note that it lacks the
adversary model, monitoring, and contagion dynamics we need.
