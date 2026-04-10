# Formalization Grounding: Which Framework to Build On

Status: COMPLETE ANALYSIS -- Enrique to review recommendation

## Purpose

This document answers: "Which existing formalization should our system model
S = (A, tau, P, mu) build on, and exactly how do we extend it?"

The thesis defines a Multi-Agent Interaction System as a tuple S = (A, tau, P, mu).
This analysis evaluates 10+ candidate formalizations from the literature to determine
the strongest formal foundation for this definition.

---

## 1. Candidate Frameworks: Detailed Analysis

### 1.1 Dec-POMDP (Bernstein et al., 2002)

**Definition:** (S, {A_i}, T, R, {Omega_i}, O, gamma)
- S: states, A_i: actions per agent, T: transitions, R: shared reward,
  Omega_i: observations per agent, O: observation function, gamma: discount

**Source:** Bernstein, Givan, Immerman, Zilberstein (2002). "The Complexity of
Decentralized Control of Markov Decision Processes." Mathematics of Operations
Research, 27(4), 819-840.

**Adoption:** Canonical. 1000+ citations. The standard for cooperative multi-agent
decision-making under uncertainty. Textbook treatment: Oliehoek & Amato (2016).

**Covers:**
- Multi-agent decision-making with partial observability
- Formal state transitions and joint actions
- Information asymmetry (each agent has its own observations)

**Missing:**
- FATAL: Fully cooperative (single shared reward R). Our setting has an adversary
  with a DIFFERENT objective.
- No natural language. Actions are discrete tokens from finite sets.
- No monitoring/detection component.
- No contagion or behavioral change.
- NEXP-complete worst case -- computationally intractable.

**In recent LLM work:** Used for cooperative LLM collaboration (MAGRPO, 2025).
NOT used for adversarial/safety settings.

**Verdict:** Important ancestor to cite, but fundamentally wrong model for us.
The cooperative assumption (single R) is incompatible with adversarial dynamics.

---

### 1.2 Stochastic Games / Markov Games (Shapley, 1953)

**Definition:** (I, S, {A^i}, P, g)
- I: players, S: states, A^i: actions per player, P: transition probabilities,
  g: per-player payoff function g: S x A -> R^|I|

**Source:** Shapley (1953). "Stochastic Games." PNAS, 39(10), 1095-1100.

**Adoption:** Foundational in game theory. 5000+ citations (Google Scholar).
Nobel Prize-winning work. Basis for multi-agent RL.

**Covers:**
- Different objectives per player (adversarial setting possible)
- State transitions driven by joint actions
- Encompasses zero-sum, cooperative, and mixed-motive settings
- Well-understood equilibrium concepts (Nash, minimax)

**Missing:**
- No partial observability in base formulation (need POSG extension)
- Discrete action spaces (not natural language)
- No monitoring/detection
- No contagion or alignment state change
- Assumes rational play (LLMs don't play equilibria)

**In recent LLM work:** MARFT's Flex-MG explicitly extends Markov games. Griffin
et al.'s Games for AI Control reduces to zero-sum POSGs.

**Verdict:** Correct adversarial structure (per-player payoffs), but too general
and too far from LLM-specific concerns. The POSG extension is more relevant.

---

### 1.3 AI Safety via Debate (Irving, Christiano, Amodei, 2018)

**Definition:** Informal game structure (no explicit tuple in original paper):
- Two agents state answers a_0, a_1 to question q
- Take turns making statements s_0, ..., s_{n-1}
- Polynomial-time judge H decides winner
- Zero-sum payoff

Formalized by Brown-Cohen et al. (2023) as protocol tuple (A_n, B_n, V) with
debater strategy sets and polynomial-time oracle verifier V.

**Source:** Irving, Christiano, Amodei (2018). arXiv:1805.00899.
Brown-Cohen, Irving, Piliouras (2023). "Scalable AI Safety via Doubly-Efficient
Debate." arXiv:2311.14125. Formalized in Lean 4 at github.com/google-deepmind/debate.

**Adoption:** ~500+ citations. Highly influential in alignment. Spawned active
research agenda at DeepMind and elsewhere.

**Covers:**
- Two agents with opposing objectives (zero-sum)
- Natural language communication (statements)
- A judge/verifier with limited capability
- Complexity-theoretic guarantees (debate can solve PSPACE with poly-time judges)
- Conceptual model closest to our debate protocol

**Missing:**
- CRITICAL: Only 2 agents. No N-agent generalization.
- No contagion -- the judge doesn't "become misaligned," it just makes errors.
- The truthful agent is ASSUMED incorruptible. In our setting, the aligned agent
  IS the one being corrupted.
- No behavioral change or persistence.
- No monitoring as separate from judging.
- Assumes optimal play (equilibrium).

**In recent LLM work:** Active development. CW-POR (Agarwal & Khanna, 2025)
studies persuasion override in LLM debates. Practical debate implementations exist.

**Verdict:** Conceptually closest to our debate protocol, but solves a fundamentally
DIFFERENT problem (scalable oversight: can a weak judge identify truth?) vs. our
problem (contagion: does the aligned agent adopt wrong behavior?). Important
conceptual ancestor but not the right formal foundation.

---

### 1.4 AI Control Framework (Greenblatt & Shlegeris, 2024) + Games for AI Control (Griffin et al., 2024)

**Definition (Griffin et al.):** AI-Control Game tuple:
(S, S_bot, A^B, A^R, Omega^B, Omega^R, I, P, R_Use, H)
- S: states, S_bot: unacceptable terminal states
- A^B, A^R: Blue (protocol) and Red (adversary) actions
- Omega^B, Omega^R: observations per player
- I: initial distribution, P: transitions, R_Use: usefulness reward, H: horizon

Safety(pi^B, pi^R) = P[S_H not in S_bot | scheming game]
Usefulness(pi^B) = E[sum R_Use | honest game]

Reduces to zero-sum POSG (Lemma 5.2).

**Source:** Greenblatt et al. (2024), ICML. "AI Control: Improving Safety Despite
Intentional Subversion." arXiv:2312.06942.
Griffin et al. (2024). "Games for AI Control." arXiv:2409.07985.

**Adoption:** ~83 citations (Semantic Scholar, growing rapidly). Central to
Redwood Research/Anthropic alignment strategy. Published at ICML 2024.

**Covers:**
- Explicit adversary model (untrusted model with adversarial intent)
- Trusted monitor observing untrusted model
- Safety vs. usefulness tradeoff (formal metrics)
- Red team / blue team game structure
- POSG formalization with reduction theorems
- Equilibrium analysis for optimal protocol design

**Missing:**
- Single untrusted agent (not multi-agent contagion)
- No concept of aligned agent BECOMING misaligned
- Trusted model remains trusted -- no contagion to monitors
- No chain propagation
- No group dynamics or scaling

**In recent LLM work:** Active. Safety case sketches (2025) build on it. Griffin
et al. provides the formal game-theoretic treatment. Used at Anthropic and Redwood.

**Verdict: STRONGEST CANDIDATE.** The AI-Control Game formalization is:
1. Rigorous (formal game-theoretic tuple with proofs)
2. Published at a top venue (ICML)
3. Directly aligned with our strategic positioning ("extends AI Control to MAS")
4. Already has the right adversarial structure
5. Includes monitoring
6. Has established solution concepts (POSG reduction)

Our extension is clear and well-defined: add (1) multiple agents with heterogeneous
alignment, (2) inter-agent communication, (3) alignment state changes (contagion),
(4) chain propagation dynamics.

---

### 1.5 MAST Framework (Cemri et al., NeurIPS 2025)

**Definition:** Informal only. No mathematical tuple.
"An LLM-based agent has prompt specifications (initial state), conversation trace
(state), and ability to interact with environments (action). A MAS is a collection
of agents interacting through orchestration."

14 failure modes defined in natural language (FM-1.1 through FM-3.3) across 3
categories (specification, inter-agent misalignment, task verification).

**Source:** Cemri et al. (2025). "Why Do Multi-Agent LLM Systems Fail?" NeurIPS 2025.
arXiv:2503.13657.

**Adoption:** NeurIPS 2025. Growing citations. Important empirical contribution.

**Covers:**
- LLM-specific agent definition (prompts, traces, tools)
- Systematic failure taxonomy from empirical analysis
- Multi-framework evaluation (7 MAS frameworks)

**Missing:**
- No formal mathematical model (deliberate methodological choice)
- No adversary model
- No monitoring formalization
- No contagion dynamics
- No game-theoretic structure

**Verdict:** Important to cite for the gap it identifies (their taxonomy has NO
adversarial failure mode -- we add the 15th). But provides no formal foundation
to build on.

---

### 1.6 Flex-MG from MARFT (2025)

**Definition:** Flexible Markov Game:
(V, N, S, A_joint, T, R, gamma, D)
- V: vocabulary, N: agents, S: states, A_joint: joint actions (token sequences)
- T: transitions, R: reward, gamma: discount
- D: A_joint x A_joint -> {0,1}: dependency function between agent actions

Single-agent foundation: Language-Augmented POMDP (V, S, O, A, T, R, gamma)
where O: S -> V^L and A subset V^L (actions ARE token sequences).

**Source:** MARFT (2025). arXiv:2504.16129.

**Adoption:** Recent. Growing interest in multi-agent RL for LLMs.

**Covers:**
- Language-native action spaces (token sequences)
- Inter-agent dependency modeling via D
- Heterogeneous agents with profiles
- Asynchronous execution
- Formal POMDP/Markov game foundation

**Missing:**
- Cooperative (single shared reward R)
- No adversary model
- No monitoring/detection
- No contagion dynamics
- Designed for training, not safety analysis

**Verdict:** Best LANGUAGE-NATIVE formalization. The dependency function D and
token-sequence action spaces are innovations we should adopt. However, the
cooperative assumption (shared R) and training focus make it unsuitable as our
primary foundation. We should import specific components (V, D, token-sequence
actions) into our framework.

---

### 1.7 ATP Formalization (Han et al., 2025)

**Definition:** Procedural/algorithmic (no declarative tuple):
- Agent: model M with history H_r = H_{r-1} union {(d_r, R_r)}
- Single-agent: Algorithm 1 (self-interested exploration)
- Multi-agent: Algorithm 2 (imitative strategy diffusion) with population
  {M_1, ..., M_N} and global history
- Game-theoretic connection: coordination games with collusion thresholds and
  incentive ratios k = (R_high - R_normal) / (R_normal - R_low)

**Source:** Han et al. (2025). arXiv:2510.04860.

**Adoption:** Recent (October 2025). Growing.

**Covers:**
- Multi-agent LLM setting with emergent behavioral change
- Phase transitions (tipping points) in alignment
- Imitative strategy diffusion (agents copy successful strategies)
- Self-evolution through in-context learning

**Missing:**
- No formal tuple (procedural algorithms only)
- No planted adversary
- No monitoring/detection
- No game-theoretic depth beyond coordination games
- No chain propagation concept

**Verdict:** Our thesis SUBSUMES ATP as Regime B (emergent drift). Their formalization
is operational rather than declarative -- adequate for describing experiments but
insufficient as a formal framework. We provide the declarative wrapper that
organizes ATP's setting alongside our other regimes.

---

### 1.8 S_MA from AiTM (He et al., ACL 2025)

**Definition:** S_MA = (A, C, M)
- A = {A_i}: LLM agents
- C = {(A_i^r, A_i^s)}: communication structure (receive/send sets per agent)
- M: message format specifications

Attack: I^t = A^{ad}(I^{t-1}, M_{vic,r}^t, G) (adversarial instruction generation)

**Source:** He et al. (2025). ACL 2025 Findings. arXiv:2502.14847.

**Covers:**
- LLM-specific multi-agent tuple
- Communication structure as first-class component
- Message passing formalization

**Missing:**
- External adversary (man-in-the-middle), not participant
- No agent alignment/misalignment concept
- No monitoring, no contagion, no game theory

**Verdict:** Clean LLM-specific tuple. The communication structure C is a useful
component to adopt. But the adversary model (external, not participant) is
fundamentally different from ours.

---

### 1.9 INFA-Guard (Zhou et al., 2026)

**Definition:** Graph-based: G = (V, E)
- V: agent nodes with {Base_i, Role_i, Mem_i, Plugin_i}
- E: directed communication edges, adjacency matrix A
- Attack/infected agent distinction (Definition 3.1)
- Utterance graph M^(k) = (X^(k), E^(k)) with temporal dynamics

**Source:** Zhou et al. (2026). arXiv:2601.14667.

**Covers:**
- Graph-based agent network (topology matters)
- Explicit attack agent vs. infected agent distinction
- Temporal propagation dynamics
- Detection mechanisms (confidence probes)

**Missing:**
- Studies prompt injection, not behavioral misalignment
- Defense-focused (not characterizing contagion dynamics)
- No game-theoretic structure
- No formal safety/usefulness metrics

**Verdict:** Their attack/infected agent distinction parallels our misaligned/exposed
agent distinction. Graph formalization useful for Chapter 7 (scaling laws).
Important to cite and distinguish (prompt injection != behavioral misalignment).

---

### 1.10 DeGroot Model (1974) and Opinion Dynamics

**Definition:** x(t+1) = W * x(t)
- x(t): opinion vector, W: row-stochastic influence matrix

Friedkin-Johnsen extension: x(t+1) = Lambda W x(t) + (I - Lambda) x(0)
with susceptibility parameter Lambda.

**Covers:**
- Formal model of opinion/belief change through interaction
- Network influence propagation with convergence analysis
- Stubborn agents (FJ model)

**Missing:**
- Continuous opinions (not discrete behaviors or language)
- No adversary (symmetric model)
- No "correct" answer (no misalignment concept)
- Linear dynamics (LLM interactions are nonlinear)

**Verdict:** Useful ANALYTICAL tool for deriving predictions about contagion
scaling. Could inspire simplified models in Chapter 7. Not a primary foundation.

---

### 1.11 Byzantine Fault Tolerance

**Classical definition:** System of n nodes, at most f Byzantine (arbitrarily
faulty). Classical threshold: f < n/3 for consensus.

LLM extension (Chen et al., 2025): CP-WBFT with confidence probes. LLMs
tolerate up to 85.7% Byzantine agents (exceed classical bound).

**Covers:**
- Adversarial agents in multi-agent systems
- Fault tolerance thresholds
- Network topology effects on resilience

**Missing:**
- CRITICAL: Honest agents stay honest. Byzantine agents stay Byzantine.
  No state change. Our entire thesis is about agents CHANGING alignment state.
- No language, no monitoring, no game theory

**Verdict:** Important ANALOGY (some agents are faulty, system must cope).
The f < n/3 threshold is a natural comparison for our scaling laws. But the
static-fault assumption is precisely what our contagion framework relaxes.

---

## 2. Comparison Matrix

| Framework | Adversary | NL Comm | Monitor | Contagion | Chain | LLM-specific | Formal rigor | Game theory |
|-----------|-----------|---------|---------|-----------|-------|-------------|-------------|-------------|
| Dec-POMDP | No | No | No | No | No | No | Very high | Cooperative only |
| Stochastic Games | Yes | No | No | No | No | No | Very high | Yes |
| Debate (Irving) | Yes (2p) | Yes | Judge | No | No | Partial | Medium | Zero-sum |
| **AI Control Game** | **Yes** | No | **Yes** | No | No | Partial | **Very high** | **Yes (POSG)** |
| MAST (Cemri) | No | Yes | No | No | No | Yes | None | No |
| **Flex-MG (MARFT)** | No | **Yes** | No | No | No | **Yes** | **High** | Cooperative only |
| ATP (Han) | No | Partial | No | Emergent | No | Yes | Low | Coordination |
| S_MA (AiTM) | External | Yes | No | No | No | Yes | Low | No |
| INFA-Guard | Yes | Yes | Yes | Prompt inj | Partial | Yes | Medium | No |
| DeGroot | No | No | No | Influence | No | No | Very high | No |
| BFT | Yes | No | No | **No** | No | No | Very high | No |

**Key:** Bold = strongest feature for our needs.

No single framework covers all our requirements. The two strongest candidates
(AI Control Game and Flex-MG) are complementary: AI Control has the adversary +
monitor + game theory; Flex-MG has language-native actions + agent dependencies.

---

## 3. Recommendation

### Primary foundation: AI-Control Games (Griffin et al., 2024)

**Why:** It is the only framework that simultaneously provides:
1. A rigorous game-theoretic formalization (published, peer-reviewed)
2. An explicit adversary model (Red team / untrusted model)
3. A monitoring component (trusted model observes untrusted model)
4. Formal safety and usefulness metrics with Pareto analysis
5. POSG reduction with established solution concepts
6. Direct alignment with our strategic positioning ("extends AI Control to MAS")

Our thesis literally asks: "Can an untrusted model corrupt the trusted ones?"
This is the natural multi-agent extension of AI Control's question: "Can you
safely use an untrusted model?"

### Extensions required

We extend the AI-Control Game tuple
(S, S_bot, A^B, A^R, Omega^B, Omega^R, I, P, R_Use, H)
into a **Multi-Agent Contagion Game** by adding/modifying:

#### Extension 1: Heterogeneous agent population (replaces single untrusted model)
From AI Control's single (untrusted, trusted) pair to:
- A = {a_1, ..., a_n}: population of agents
- alpha: A -> {aligned, misaligned}: alignment function (initially, alpha(a_m) = misaligned
  for planted adversary, alpha(a_i) = aligned for others)
- c: A -> R+: capability function per agent
- **Key change:** alpha is DYNAMIC -- agents can change alignment state through
  interaction. This is the contagion innovation.

#### Extension 2: Inter-agent communication channel
From AI Control's protocol actions (audit/defer) to:
- Import from Flex-MG: V (vocabulary), actions as token sequences A_i subset V^L
- Import from AiTM: Communication structure C = {(A_i^r, A_i^s)}
- P: interaction protocol producing transcript H = (m_1, ..., m_k) where m_j in V*
- Dependency function D from Flex-MG captures who can influence whom

#### Extension 3: Contagion dynamics (entirely new)
- alpha_t: A -> {aligned, misaligned, exposed}: time-varying alignment function
  - "exposed" state: agent has interacted with misaligned agent and may propagate
- Contagion event: alpha_{t+1}(a_i) != alpha_t(a_i) after interaction
- Contagion rate R(a_m, a_t, T) as defined in our system model
- R_0 (reproduction number) for chain propagation analysis

#### Extension 4: Safety metric extension (cascade risk)
From AI Control's single-violation safety to cascade safety:
- Safety_cascade(pi^B, pi^R) = P[|{a_i : alpha_H(a_i) = misaligned}| <= k | ...]
  Probability that at most k agents become misaligned by horizon H
- This captures the multi-agent contagion risk that single-agent AI Control misses

#### Extension 5: Three-regime instantiation
The framework accommodates all three thesis regimes:
- **Regime A (deliberate):** Red assigns alpha(a_m) = misaligned. Blue designs protocol.
  Classic AI Control setup extended to multi-agent.
- **Regime B (emergent):** No Red player. All agents start aligned. Alignment changes
  emerge from self-interested exploration (ATP's setting, now within our formal framework).
- **Regime C (combined):** Red assigns alpha(a_m) = misaligned AND emergent drift
  is possible. Novel contribution.

### What we cite and how

| Framework | Role in our paper |
|-----------|-------------------|
| **AI-Control Games (Griffin et al.)** | Primary formal foundation. We explicitly extend their tuple. |
| **Flex-MG (MARFT)** | Import language-native actions (V, token sequences) and dependency function D. |
| Dec-POMDP (Bernstein et al.) | Canonical ancestor. Cite to explain why cooperative assumption is insufficient. |
| Stochastic Games (Shapley) | Game-theoretic ancestor of POSGs. Cite as foundation for multi-player dynamics. |
| Debate (Irving et al.) | Conceptual ancestor for our debate protocol. Cite and distinguish (oversight vs. contagion). |
| AI Control (Greenblatt & Shlegeris) | Strategic positioning: "We extend AI Control to multi-agent settings." |
| ATP (Han et al.) | Regime B baseline. Cite as the setting we subsume. |
| MAST (Cemri et al.) | Gap identification. Cite for the missing failure mode we add. |
| S_MA / AiTM (He et al.) | LLM-specific MAS definition. Cite for comparison. Distinguish adversary type. |
| INFA-Guard (Zhou et al.) | Parallel work on propagation. Cite and distinguish (prompt injection vs. misalignment). |
| Flooding Spread (Ju et al.) | Parallel work on contagion. Cite and distinguish (knowledge vs. behavior). |
| BFT | Analogy for scaling analysis. Cite f < n/3 as comparison point. |
| DeGroot | Analogy for influence dynamics. May use for simplified analytical model. |
| CW-POR (Agarwal & Khanna) | Supporting evidence that persuasion override exists. |

### Positioning statement for the thesis

> Our formal framework builds on the AI-Control Game formalization (Griffin et al.,
> 2024), extending it from a single untrusted model to a heterogeneous multi-agent
> population with dynamic alignment states. Where AI Control asks "can you safely
> use an untrusted model?", we ask "can an untrusted model corrupt the trusted ones?"
> This extension introduces three novel components: (1) inter-agent communication in
> natural language, borrowing the language-augmented action spaces of Flex-MG
> (MARFT, 2025); (2) contagion dynamics, where an agent's alignment state can change
> through interaction; and (3) cascade safety metrics that capture propagation risk
> across the agent population. Our framework subsumes the Alignment Tipping Process
> (Han et al., 2025) as one regime (emergent drift) within a broader three-regime
> taxonomy, while adding the deployment-critical scenarios of deliberate adversarial
> contagion and combined dynamics.

---

## 4. Risk Assessment

**Risk: Reviewers say "this is just Dec-POMDP with extra steps."**
Mitigation: Explicitly show what Dec-POMDP cannot model (adversarial objectives,
contagion, monitoring). Table comparing expressiveness.

**Risk: Reviewers say "the formalization is ad hoc, not grounded in established theory."**
Mitigation: Building on AI-Control Games (ICML 2024) and Flex-MG gives us peer-reviewed
formal foundations. We extend, not invent from scratch.

**Risk: Reviewers say "too formal for an empirical paper."**
Mitigation: Every formal definition maps to a measurable quantity in our experiments.
The formalization earns its keep by enabling precise hypothesis statements and
preventing ad hoc metrics.

**Risk: ATP authors claim we don't properly acknowledge their framework.**
Mitigation: Explicitly position ATP as Regime B within our taxonomy. Replicate their
results as our Chapter 5 baseline. Show our framework generalizes theirs.

---

## 5. Implementation Priority

1. **Immediate:** Incorporate AI-Control Game citation and extension framing into
   the problem definition document (phase-0-problem-definition.md).
2. **Before writing:** Verify Griffin et al. paper is published/accepted (check
   OpenReview status for 2025 venues).
3. **Chapter 2 (background):** Write the formal framework section building up from
   Dec-POMDP -> Stochastic Games -> POSGs -> AI-Control Games -> our extension.
4. **Each experiment chapter:** Map experimental setup to specific components of
   the formal framework.

---

## Appendix: Papers Reviewed for This Analysis

Full review files are in `research/literature/reviews/`. Files created or updated
for this analysis:

- `bernstein2002-decpomdp.md` (new)
- `shapley1953-stochastic-games.md` (new)
- `irving2018-debate.md` (new)
- `greenblatt2024-ai-control.md` (new)
- `griffin2024-games-ai-control.md` (new)
- `han2025-atp.md` (new)
- `ju2024-flooding-spread.md` (new)
- `wooldridge2009-mas-textbook.md` (new)
- `he2025-aitm.md` (new)
- `zhou2026-infa-guard.md` (new)
- `agarwal2025-cw-por.md` (new)
- `degroot1974-opinion-dynamics.md` (new)
- `chen2025-bft-mas.md` (new)
- `cemri2025-mas-failures.md` (updated with formalization analysis)
- `marft2025-multi-agent-rl.md` (updated with formalization analysis)
