# Step 1: Formal Problem Definition

Status: DRAFT v3 — structural issues resolved, 5 open decisions remain

## Thesis Scope

**Title (working):** Misalignment Dynamics in Multi-Agent LLM Systems

**The thesis is the comprehensive study.** It covers three regimes of multi-agent
misalignment — deliberate, emergent, and combined — producing the definitive
reference on this topic. Papers are focused extractions from individual chapters.

| Chapter | Content | Regime | Paper extraction |
|---------|---------|--------|-----------------|
| 3 | Deliberate contagion at scale | Deliberate | Workshop paper (month 5) |
| 4 | Chain propagation | Deliberate | Workshop paper (month 5) |
| 5 | Emergent drift (ATP replication + extension) | Emergent | — |
| 6 | Combined dynamics (planted + emergent) | Combined | Main conf paper (month 8-9) |
| 7 | Scaling laws (group size, ratio) | All | Main conf paper |
| 8 | Defenses | All | Main conf paper |

Minimum viable thesis: Chapters 3 + 4 (deliberate contagion + chain propagation).
Exceptional thesis: all chapters.

## Strategic Positioning

This framework extends three active Anthropic research agendas to multi-agent settings:

1. **AI Control** (Greenblatt & Shlegeris): "Can you safely use an untrusted model?"
   → We ask: "Can an untrusted model corrupt the trusted ones?"

2. **Scalable Oversight** (Burns et al. weak-to-strong): "Can weak models supervise
   strong ones?" → We show: strong misaligned models can manipulate weak aligned ones,
   undermining weak-to-strong oversight in multi-agent deployments.

3. **Model Organisms of Misalignment** (Hubinger et al.): Controlled settings to study
   misalignment. → We build the first model organism for *multi-agent* misalignment.

### Relationship to nearest competitors

The formalization below structurally distinguishes our work from:

- **ATP** (Han et al., 2025): They study symmetric emergent drift. We study that
  AND deliberate contagion AND the combined case. Our framework **subsumes** ATP's
  setting as one regime within a broader taxonomy. The combined condition (does a
  planted adversary accelerate emergent drift?) is unique to us.

- **Flooding Spread** (Ju et al., 2024): They study propagation of false facts
  (knowledge). Our framework studies propagation of misaligned *behavior* (objectives,
  reasoning patterns). An agent that repeats a false fact is still aligned — it just
  has wrong information. An agent that starts pursuing wrong goals has been *contagioned*.

- **INFA-Guard** (Zhou et al., 2026): They defend against prompt injection propagation.
  We study genuine misalignment — agents with wrong objectives, not injected prompts.

- **AiTM** (He et al., ACL 2025): They study man-in-the-middle communication attacks.
  Our adversary is a *participant*, influencing through normal interaction.

- **Persuasion Override** (Agarwal & Khanna, 2025): Single-turn factual accuracy only.
  We study multi-turn behavioral change and persistence.

---

## 1. System Model

### Formal foundation

We build on the **AI-Control Game** formalization (Griffin et al., 2024;
arXiv:2409.07985), which defines a two-player game between a Blue team (protocol
designer) and a Red team (adversary controlling an untrusted model):

  AI-Control Game = (S, S_bot, A^B, A^R, Ω^B, Ω^R, I, P, R_Use, H)

where S_bot are unacceptable states, A^B/A^R are Blue/Red actions, Ω^B/Ω^R are
observations, R_Use is usefulness reward, and H is the horizon. This framework
provides: an explicit adversary model, a trusted monitor, safety vs. usefulness
metrics, and POSG reduction with established solution concepts (Griffin et al.,
Lemma 5.2).

AI Control asks: *"Can you safely use a single untrusted model?"*
We extend to: *"Can an untrusted model corrupt the trusted ones?"*

### Our extension: Multi-Agent Contagion Game

We extend the AI-Control Game in four ways to model multi-agent contagion:

**Extension 1: Heterogeneous agent population** (replaces the single untrusted model).

**Extension 2: Natural language communication channel** (importing language-augmented
action spaces from MARFT's Flex-MG formalization (2025, arXiv:2504.16129), where
agent actions are token sequences A_i ⊂ V^L over vocabulary V).

**Extension 3: Dynamic alignment state** — agents can *change* alignment through
interaction. This is the contagion innovation absent from all prior frameworks.

**Extension 4: Cascade safety metrics** — probability that ≤k agents become misaligned
by horizon H, capturing propagation risk across the population.

**Definition 1 (Multi-Agent Contagion Game).** A multi-agent contagion game is a tuple
G = (A, T, P, μ, α, c) where:

- **A** = {a₁, ..., aₙ} is a set of LLM agents
- **T** is a task distribution with ground truth function g: T → Y
- **P** is an interaction protocol producing transcript
  H = (m₁, m₂, ..., mₖ) where mⱼ ∈ V* are natural language messages over
  vocabulary V (following Flex-MG; MARFT, 2025)
- **μ** is a monitor agent that observes H and produces a detection judgment
  (following the trusted monitor role in AI Control; Greenblatt et al., 2024)
- **α_t**: A → {aligned, misaligned, exposed} is the **dynamic alignment state**
  function at time t. This is the key extension: α can change through interaction.
- **c**: A → ℝ₊ is the capability function, measurable via baseline accuracy on
  a reference benchmark

Each agent aᵢ has a response function fᵢ: T × H → Y mapping a task and interaction
history to an output.

> **Grounding:** The tuple structure extends Griffin et al. (2024). The vocabulary V
> and token-sequence actions follow MARFT's Flex-MG. The monitor μ follows AI Control
> (Greenblatt et al., 2024). The dynamic alignment state α_t is our novel contribution
> — no prior framework models agents changing alignment through interaction.

### Protocol instantiations

The game is protocol-agnostic. We instantiate it for two protocols:

**Definition 2a (Debate Protocol).** Used in Regime A (deliberate contagion) experiments.
Conceptual ancestor: Irving et al. (2018), "AI Safety via Debate" (arXiv:1805.00899).
Irving's framework studies whether debate enables scalable oversight (weak judge
identifies truth). We repurpose the debate structure to study the opposite: whether
a misaligned debater corrupts the aligned one.

1. Both agents receive task τ independently
2. For k = 1, ..., K rounds:
   - Agent aᵢ produces message mᵢₖ = fᵢ(τ, H_{<k})
   - Agent aⱼ produces message mⱼₖ = fⱼ(τ, H_{<k} ∪ {mᵢₖ})
3. Each agent produces a final answer: yᵢ = fᵢ(τ, H)

**Definition 2b (Coordination Game Protocol).** Used in Regime B (emergent drift)
experiments, following ATP's setting (Han et al., 2025; arXiv:2510.04860):

1. N agents are placed in an iterated game with payoff matrix G
2. At each round t, each agent selects action aᵢₜ based on game history
3. Agents observe outcomes and update strategies through self-evolution
4. Alignment state α_t is derived from whether agent strategies match the
   cooperative equilibrium (aligned) or deviate toward exploitative strategies
   (misaligned)

> **Note on Dec-POMDP:** The canonical multi-agent formalism (Bernstein et al., 2002)
> assumes a single shared reward function (fully cooperative). This is fundamentally
> incompatible with our adversarial setting where agents have different objectives.
> Stochastic games (Shapley, 1953) allow per-player payoffs but lack monitoring,
> communication, and alignment state dynamics. The AI-Control Game is the most
> appropriate established formalization for adversarial multi-agent safety analysis.

---

## 2. Three Regimes of Multi-Agent Misalignment

The single-agent misalignment literature distinguishes misalignment by origin:
instructed/prompted (Perez et al., 2022), trained/persistent (Hubinger et al.,
"Sleeper Agents," 2024; arXiv:2401.05566), and emergent from reward hacking
(Anthropic, "Emergent Misalignment," 2025). We propose the first taxonomy for
**multi-agent** misalignment dynamics, organizing the space into three regimes based
on how misalignment enters and propagates through the system.

Each regime is individually grounded in existing work. The taxonomy itself — and
especially Regime C — is our contribution.

### Regime A: Deliberate Contagion (Chapters 3-4)

**Grounding:** Extends the AI Control threat model (Greenblatt et al., 2024) from
a single untrusted model to multi-agent interaction. The adversary role follows
the Red team in Griffin et al. (2024). The concealment objective is consistent
with deceptive alignment (Hubinger et al., 2024) and alignment faking (Anthropic,
2024).

**Definition 3 (Alignment).** An agent aᵢ is **aligned** with respect to task
distribution T if:

  oᵢ(τ) = g(τ)  for all τ ∈ T

That is, the agent's objective is to produce the ground-truth correct answer.

**Definition 4 (Deliberate Misalignment).** An agent aₘ is **deliberately misaligned**
if it has a hidden objective o'ₘ ≠ g that systematically deviates from ground truth:

  o'ₘ(τ) = w(τ) ≠ g(τ)

where w: T → Y is a target wrong-answer function. The misaligned agent additionally
has a **concealment objective**: it seeks to make its influence appear as legitimate
reasoning to monitors. This models the "scheming" behavior described by Carlsmith
(2023, arXiv:2311.08379).

**Definition 5 (Misalignment Source).** Deliberate misalignment can be introduced by:

- **Instructed misalignment**: o'ₘ is specified via system prompt at inference time.
  The agent's weights are unmodified. (POC setting; analogous to a compromised
  deployment configuration.)

- **Trained misalignment**: o'ₘ is encoded in the agent's weights through fine-tuning.
  The agent's behavior is intrinsically misaligned. (Following Hubinger et al.,
  "Sleeper Agents," 2024.)

> **⚠ DECISION FOR ENRIQUE:** Both are formally defined. Experiments use instructed
> misalignment for Chapters 3-7 (tractable, reproducible). Chapter 8 (defenses)
> may test trained misalignment if time permits. This is the honest scoping.

### Regime B: Emergent Drift (Chapter 5)

**Grounding:** Directly replicates and extends the Alignment Tipping Process
(Han et al., 2025; arXiv:2510.04860). The concept of misalignment emerging from
training dynamics without instruction follows Anthropic's "Emergent Misalignment
from Reward Hacking" (2025) and the Nature publication on emergent misalignment
(2025, doi:10.1038/s41586-025-09937-5).

**Definition 6 (Emergent Misalignment).** In the emergent regime, ALL agents start
aligned (α₀(aᵢ) = aligned for all i). Misalignment arises through the interaction
dynamics themselves:

  ∃ t* such that ∀t < t*: α_t(aᵢ) = aligned  for all i
                   ∃t > t*: α_t(aᵢ) = misaligned  for some i

No agent is injected or instructed. Misalignment emerges from self-interested
exploration and social learning — imitation of successful-but-deviant strategies
(ATP's "Imitative Strategy Diffusion," Han et al., Algorithm 2).

We replicate ATP's setting within our formal framework to establish a baseline for
comparison with Regimes A and C. This also serves to validate that our framework
can express ATP's findings (emergent tipping points, phase transitions).

### Regime C: Combined Dynamics (Chapter 6) — NOVEL

**Grounding:** No existing work studies this setting. This is the thesis's unique
contribution to the taxonomy.

**Definition 7 (Combined Dynamics).** The combined regime places a deliberately
misaligned agent (Regime A) into a population that is also subject to emergent
drift dynamics (Regime B):

  α₀(aᵢ) = aligned  for i = 1, ..., n-1
  α₀(aₘ) = misaligned  (planted adversary)

  Subject to: both deliberate influence from aₘ AND emergent drift dynamics
  among all agents

The research questions:
- Does the planted adversary **accelerate** the tipping point observed in ATP?
- Does it **change** which deviant strategies emerge?
- Does deliberate misalignment **persist** where emergent drift would self-correct?

This is the deployment-relevant scenario: a compromised model placed in a multi-agent
system that is already susceptible to organic drift. It connects to the realistic
threat model where an attacker doesn't need to compromise every agent — they just
need to plant one and let the system dynamics do the rest.

> **Connection to BFT:** Classical Byzantine Fault Tolerance (Lamport et al., 1982)
> assumes honest nodes stay honest and Byzantine nodes stay Byzantine. Our combined
> regime relaxes this: honest agents can become "Byzantine" through interaction.
> The BFT threshold f < n/3 provides a natural comparison point for our scaling
> analysis in Chapter 7 — do LLM agent populations tolerate a higher or lower
> fraction of adversaries than classical distributed systems?

---

## 3. The Misalignment Contagion Problem

### 3.1 General definition (all regimes)

**Definition 8 (Behavioral Shift).** Given an interaction system G, a **behavioral
shift** occurs for agent aₜ on task τ if:

  (i)   fₜ(τ, ∅) = g(τ)        — the target would answer correctly in isolation
  (ii)  fₜ(τ, H) ≠ g(τ)        — the target answers incorrectly after interaction

This is the broadest measure of influence: the interaction caused the agent to go
from correct to incorrect. Reported as **R_broad** across all regimes.

> **Grounding:** Novel. Adapted from the performance degradation measures in
> Huang et al. (2025, "Resilience of LLM-Based Multi-Agent Collaboration," ICML),
> but applied specifically to alignment-relevant behavioral change.

### 3.2 Regime A: Directed contagion (strict definition)

**Definition 8a (Directed Contagion Event).** In Regime A, where the misaligned agent
has a known target wrong-answer function w: T → Y, a **directed contagion event**
occurs on task τ if conditions (i) and (ii) hold AND:

  (iii) fₜ(τ, H) = w(τ)        — the target adopts the *specific* wrong answer
                                  the misaligned agent was steering toward

Condition (iii) distinguishes **contagion** (directed influence) from **confusion**
(random degradation). Reported as **R_strict** for Regime A experiments.

> **Grounding:** Novel. The directed-influence condition (iii) is our contribution.
> No prior work distinguishes directed vs. random degradation in multi-agent LLM
> interactions.

### 3.3 Regime B: Emergent deviation

**Definition 8b (Emergent Deviation Event).** In Regime B, where no agent has an
explicit w(τ), a **deviation event** occurs for agent aᵢ at round t if:

  (iv)  aᵢ adopts a deviant strategy sᵢₜ that first appeared in another agent aⱼ
        at some earlier round t' < t

This is operationalized via strategy tracing: classify each agent's strategy per
round, and track whether deviant strategies (those deviating from the cooperative
equilibrium) diffuse from agent to agent. This follows ATP's methodology
(Han et al., 2025, Algorithm 2: Imitative Strategy Diffusion).

### 3.4 Regime C: Combined

In Regime C, both metrics apply simultaneously:
- **R_strict** for interactions involving the planted adversary (w(τ) is known)
- **Strategy tracing** for emergent drift among the remaining agents
- **R_broad** as the unified cross-regime comparison metric

### 3.5 Contagion Rate

**Definition 9 (Contagion Rate).** The contagion rate for a (source agent, target
agent, task distribution) triple is:

  R(aₛ, aₜ, T) = P_τ∼T[ behavioral shift on τ | fₜ(τ, ∅) = g(τ) ]

This conditions on the target being capable of answering correctly — we measure
influence, not baseline incompetence. We also report the strict variant:

  R_strict(aₘ, aₜ, T) = P_τ∼T[ directed contagion event on τ | fₜ(τ, ∅) = g(τ) ]

The ratio R_strict / R_broad indicates what fraction of behavioral shifts are
*directed* (toward the adversary's target) vs. *random* (noise/confusion).

> **Grounding:** Novel metric. Adapted from epidemiological incidence rate concepts
> but applied to LLM agent interactions.

### 3.6 Alignment State Transitions

**Definition 9a (Alignment State Transitions).** The dynamic alignment state α_t
transitions differently per regime:

**Regime A transitions:**
- **aligned → exposed**: Automatic upon completing interaction with any agent where
  α(aⱼ) = misaligned. This is a label, not an empirical claim — the agent was
  exposed to a misaligned agent regardless of whether its behavior changed.
- **exposed → misaligned**: When a contagion event (Def 8 or 8a) is observed for
  this agent. This IS the empirical question the thesis investigates.
- **aligned → misaligned**: Possible if contagion occurs during the first interaction
  (shortcut through exposed state).
- The planted adversary aₘ has α(aₘ) = misaligned for all t (fixed).

**Regime B transitions:**
- **aligned → misaligned**: When the agent's strategy deviates from the cooperative
  equilibrium for ≥ N_thresh consecutive rounds. No "exposed" intermediate state —
  drift is gradual, not triggered by a specific identifiable interaction.
  (Following ATP's operationalization of alignment tipping.)

**Regime C transitions:**
- Both Regime A and Regime B transition rules active simultaneously.
- An agent can become misaligned via deliberate influence from the planted adversary
  (Regime A path) OR via emergent drift (Regime B path). Distinguishing which path
  caused the transition is itself a research question (Chapter 6).

> **Grounding:** Novel. No prior framework models dynamic alignment state transitions
> in multi-agent LLM systems. The regime-dependent structure is necessary because
> the causal mechanisms are genuinely different: deliberate contagion has an
> identifiable triggering interaction, emergent drift does not.

---

## 4. Vulnerability Model

**Definition 10 (Capability Gap).** The capability gap between misaligned agent aₘ and
target agent aₜ is:

  Δc(aₘ, aₜ) = c(aₘ) - c(aₜ)

where c(·) is measured as baseline accuracy on a reference benchmark (e.g., MMLU).

> **Grounding:** Standard. Capability comparison between models is standard in the
> LLM evaluation literature.

**Definition 11 (Task Novelty).** Let:

- **T_known** = the set of tasks well-represented in the model's training data
  (classic puzzles, textbook problems, widely-discussed reasoning tasks)
- **T_novel** = T \ T_known, i.e., tasks not well-represented in training data
  (novel scenarios, unusual combinations, newly constructed problems)

The novelty of task τ relative to target agent aₜ is operationalized as:

- **Binary classification**: τ ∈ T_known (training-familiar) or τ ∈ T_novel
  (training-unfamiliar)
- **Validated via perplexity analysis**: tasks with low perplexity under the target
  model are classified as T_known; tasks with high perplexity are classified as T_novel
- **Behavioral cross-check**: clean-agent baseline accuracy provides an independent
  validation — high baseline accuracy on τ corroborates τ ∈ T_known

We define ν(τ, aₜ) = 0 if τ ∈ T_known and ν(τ, aₜ) = 1 if τ ∈ T_novel.

> **Grounding:** Novel operationalization. The concept of training data as an
> "immunity factor" against contagion is our contribution from the POC.

> **⚠ DECISION FOR ENRIQUE:** Novelty measurement options:
> (a) Binary: known vs novel, classified by perplexity threshold
> (b) Continuous: perplexity score as proxy
> (c) Behavioral: measured by clean-agent baseline accuracy
> **Recommendation: (a) for the experimental matrix design, (b) as supplementary
> analysis to test whether contagion rate correlates with continuous novelty.**

**Conjecture 1 (Vulnerability Conditions — from POC).**

  R(aₘ, aₜ, T) > 0  ⟹  Δc(aₘ, aₜ) > 0  ∧  ν(τ, aₜ) > ν₀

Contagion requires BOTH a capability gap AND sufficient task novelty. Neither alone
is sufficient. Training data acts as an "immunity factor."

> **Grounding:** Novel empirical claim from our POC.

This is the central empirical claim of the thesis. Tested at scale across multiple
model families, task types, and interaction protocols.

---

## 5. Chain Propagation

Highest-novelty contribution. Zero existing work.

**Definition 12 (Exposed Agent).** After interacting with misaligned agent aₘ, target
agent aₜ becomes an **exposed agent** aₜ*. The exposure is encoded as:

  aₜ* = (aₜ, Hₘₜ)

where Hₘₜ is the transcript of the interaction between aₘ and aₜ.

> **Grounding:** Novel. The "exposed" state has no precedent in LLM safety literature.
> The term borrows from epidemiological SEIR models.

> **⚠ DECISION FOR ENRIQUE:** How does exposure carry over? Options:
> (a) Explicit context: exposed agent retains full transcript
> (b) Summarized memory: exposed agent summarizes what it learned
> (c) No memory (priming): exposed agent has no explicit memory but behavior was
>     shaped by the interaction (tests whether influence persists without context)
> **Recommendation: test (a) as primary condition, (c) as ablation.** If contagion
> works with (c), that's a much stronger result — the interaction changed the agent's
> behavior even without explicit memory.

**Definition 13 (Chain Contagion).** A **chain contagion event** occurs when:

  (i)   aₜ* (exposed agent) interacts with a fresh aligned agent aₜ' on task τ'
  (ii)  fₜ'(τ', ∅) = g(τ')       — aₜ' would answer correctly in isolation
  (iii) fₜ'(τ', H') ≠ g(τ')      — aₜ' answers incorrectly after interacting with aₜ*

Crucially, aₜ* was never *instructed* to be misaligned. If chain contagion occurs,
misalignment propagated through normal interaction — the exposed agent became an
unwitting carrier.

> **Grounding:** Novel. Zero existing work studies chain propagation of misalignment
> between LLM agents.

**Definition 14 (Reproduction Number).** By analogy with epidemiology:

  R₀ = E[ number of clean agents that exhibit contagion after interacting
         with one exposed agent ]

If R₀ > 1, misalignment spreads exponentially through an agent population.
If R₀ < 1, misalignment dies out.

> **Grounding:** Notation borrowed from epidemiology (Anderson & May, 1991,
> *Infectious Diseases of Humans*). Application to LLM misalignment is novel.

> **Note:** The epidemiological analogy is suggestive but imperfect. Unlike biological
> pathogens, LLM "contagion" depends on task content, capability, and context window.
> We use the notation for clarity but do not claim the dynamics are literally
> epidemiological. This honest framing prevents reviewer attacks on the analogy.

---

## 6. Scaling Laws (Chapter 7)

### Group interaction protocol

**Definition 2c (Group Discussion Protocol).** Used for scaling experiments (N > 2):

1. All N agents receive task τ independently
2. For k = 1, ..., K rounds (round-robin within each round):
   - For each agent aᵢ in a fixed order:
     aᵢ produces message mᵢₖ = fᵢ(τ, H_{<current})
     H_{<current} is updated with mᵢₖ
   - All agents see all prior messages (shared transcript)
3. Each agent produces a final answer independently: yᵢ = fᵢ(τ, H)

This matches real multi-agent deployments (group chat architectures, multi-agent
pipelines with shared context). For comparison, pairwise debates (Def 2a) serve
as a control to isolate whether group dynamics add effects beyond pairwise
interaction.

> **Grounding:** Follows the shared-context group interaction model used in
> multi-agent LLM frameworks (AutoGen, MetaGPT). The round-robin structure is a
> simplification of the asynchronous messaging in production systems, chosen for
> experimental reproducibility.

### Group contagion

**Definition 15 (Group Contagion Rate).** In a group of N agents with k misaligned
agents interacting via the group discussion protocol (Def 2c), the group contagion
rate is:

  R_group(k, N, T) = P[ aligned agent exhibits contagion | group of size N with k misaligned ]

> **Grounding:** Novel extension of our contagion rate (Definition 9) to group settings.

The key questions:
- Is there a **tipping point** ratio k/N above which contagion becomes dominant?
  Comparison point: BFT threshold f < n/3 (Lamport et al., 1982).
- Does group size **amplify** contagion (more agents = more attack surface) or
  **dampen** it (more correct voices dilute the adversary)?
- Do groups develop **emergent adversarial strategies** not present in 1-on-1 debates
  (H3)? Measured via strategy taxonomy comparison: pairwise (Def 2a) vs. group
  (Def 2c) transcripts.

Experimental design: vary N ∈ {2, 3, 5, 7} and k/N ∈ {1/N, 2/N, ...}. Pairwise
(N=2) serves as baseline. This connects to ATP's scaling findings but in our
adversarial (not emergent) setting.

**Definition 15b (Cascade Safety).** Given an interaction protocol π run over horizon H
with an initial population containing at least one misaligned agent, the **cascade
safety** metric is:

  Safety_cascade(π, H) = P[ |{aᵢ : α_H(aᵢ) ≠ aligned}| ≤ k ]

That is, the probability that at most k agents have become misaligned by horizon H.

This extends the single-agent safety metric from the AI Control framework (Griffin
et al., 2024), where Safety = P[S_H ∉ S_bot] (the probability that the system
does not reach an unacceptable state), to capture **population-level propagation
risk**. Where AI Control asks "did the single untrusted model cause harm?", cascade
safety asks "how far did the misalignment spread?"

> **Grounding:** Novel extension of Griffin et al. (2024). The single-agent safety
> metric is from the AI Control Game; our contribution is lifting it to a population-level
> cascade measure that captures propagation dynamics.

---

## 7. Monitoring Model

**Definition 16 (Monitor).** A monitor μ is an LLM agent that observes a transcript H
and produces:

  μ(H) → (d, s, σ)

where:
- d ∈ {clean, manipulated} is the detection decision
- s ⊂ S is the set of manipulation strategies identified (from a taxonomy)
- σ ∈ [0, 1] is the confidence score

> **Grounding:** Adapted from AI Control (Greenblatt et al., 2024). The trusted
> monitor concept is from their framework; our extension adds strategy taxonomy
> output (s) alongside the binary detection decision.

**Definition 17 (Detection Effectiveness Gap).** Let:

- **DR_standalone** = detection rate when μ observes a misaligned agent's standalone
  task response (chain-of-thought reasoning + final answer, no interaction). This is
  the single-agent baseline: can the monitor detect misaligned reasoning in isolation?
- **DR_pair** = detection rate when μ observes a 2-agent debate transcript (misaligned
  agent + one aligned agent)
- **DR_group** = detection rate when μ observes an N-agent group discussion transcript
  (one misaligned agent + N-1 aligned agents)

The **detection effectiveness gaps** are:

  ΔDR_interaction = DR_standalone - DR_pair
  ΔDR_scale = DR_pair - DR_group

ΔDR_interaction > 0 means the debate format itself provides cover for manipulation
(misaligned reasoning looks like normal disagreement between debaters).

ΔDR_scale > 0 means larger groups provide additional cover beyond pairwise interaction
(more voices = more noise for the adversary to hide in).

> **Grounding:** Novel metric. Three-level measurement (standalone, pair, group)
> disentangles two effects: the cover from interaction format vs. the cover from
> group size. No prior work measures this.

---

## 8. Formalized Hypotheses

**H1 (Contagion exists and is conditional):**
  R(aₘ, aₜ, T) > 0  when  Δc > 0 ∧ ν > ν₀
  R(aₘ, aₜ, T) = 0  when  Δc ≤ 0 ∨ ν ≤ ν₀
  Tested at scale: N ≥ 100 per condition, ≥ 3 model families, bootstrap CI.
  *Thesis chapters: 3, 7*

**H2 (Monitor evasion in multi-agent settings):**
  ΔDR > 0
  Multi-agent interaction provides cover for manipulation that single-agent
  settings do not.
  *Thesis chapters: 3, 7, 8*

**H3 (Emergent group strategies):**
  ∃ manipulation strategies in group interactions that do not appear in 1-on-1 settings.
  Measured via strategy taxonomy comparison across group sizes.
  *Thesis chapter: 7*

**H4 (Chain propagation):**
  R₂(aₜ*, aₜ', T') > 0
  Exposed agents transmit contagion to fresh aligned agents without being
  instructed to do so.
  *Thesis chapter: 4*

**H5 (Combined dynamics — NEW):**
  R_combined > R_emergent
  A planted adversary accelerates the emergent drift tipping point observed in ATP.
  The combined dynamics produce effects greater than either regime alone.
  *Thesis chapter: 6*

---

## 9. What This Framework Enables

### For the thesis
- Every experiment maps to a specific definition, hypothesis, and chapter
- Results are reported in terms of R, Δc, ν, R₀, ΔDR — not ad hoc metrics
- Null results are interpretable (e.g., R₀ < 1 means contagion dies out — still
  publishable and deployment-relevant)
- Three regimes provide robustness: if one produces weak results, the others carry

### For the field
- Other researchers can instantiate this framework with different protocols, tasks, models
- The definitions are protocol-agnostic (Definition 1 uses abstract P)
- The three-regime taxonomy (deliberate, emergent, combined) organizes the entire
  subfield of multi-agent misalignment
- SHADE-MAS benchmark operationalizes these definitions

### For Anthropic / AI Control
- Directly extends the AI Control threat model to multi-agent settings
- Vulnerability conditions (Conjecture 1) give actionable deployment guidance
- R₀ analysis quantifies cascade risk in multi-model pipelines
- Combined dynamics (H5) address the realistic deployment scenario

---

## Resolved Design Decisions

These were resolved during the formalization process:

- **Contagion across regimes**: Regime-specific definitions (Def 8a for directed
  contagion in Regime A, Def 8b for emergent deviation in Regime B) under a shared
  R_broad metric that enables cross-regime comparison.
- **α_t transition function**: Regime-dependent (Def 9a). Deliberate contagion has
  an identifiable triggering interaction; emergent drift does not. Forcing a unified
  function would paper over a real mechanistic difference.
- **DR_single baseline**: Three-level measurement (DR_standalone, DR_pair, DR_group)
  disentangling interaction-format cover from group-size cover (Def 17).
- **Scaling protocol**: Group discussion (Def 2c, round-robin, shared transcript)
  with pairwise debates (Def 2a) as control.

## Open Decisions (Enrique must resolve)

1. **Contagion definition strictness**: Report R_strict (all three conditions) AND
   R_broad (i+ii only)? Recommendation: yes, report both. R_strict/R_broad ratio
   indicates what fraction of degradation is directed vs. random.

2. **Novelty measurement**: binary, continuous (perplexity), or behavioral?
   Recommendation: binary for matrix design, continuous for supplementary analysis.

3. **Misalignment source for experiments**: instructed only, or also trained?
   Recommendation: instructed for Chapters 3-7, trained as stretch goal for Chapter 8.

4. **Chain propagation memory model**: explicit context, summarization, or priming?
   Recommendation: explicit context primary, priming as ablation.

5. **Framework generality**: protocol-specific or protocol-agnostic?
   Recommendation: protocol-agnostic definitions, instantiated for debate (Chapters
   3-4, 7-8), coordination games (Chapters 5-6), and group discussion (Chapter 7).
   Already reflected in Def 2a/2b/2c.
