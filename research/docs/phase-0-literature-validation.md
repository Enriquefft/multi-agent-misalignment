# Step 3: Literature Validation

Status: COMPLETE (2026-03-31)

## Task

Before committing to this problem, confirm:

1. Nobody has published this exact thing while we were building the POC
2. The gap is as real as we think

## Search Strategy

- [ ] Enrique reads Tier 1 papers (especially Anthropic recommended directions, MAS
      failure taxonomy, MARFT) -- **human task, not done here**
- [x] Claude Code does broad search for "misalignment propagation in multi-agent LLMs"
      and related terms (10+ query variations, 30+ papers reviewed)
- [x] Check arxiv for papers published since Nov 2024 on multi-agent + misalignment
- [x] Check ICML 2025, NeurIPS 2025, ICLR 2025/2026 accepted papers
- [x] Check AAAI 2025/2026 (including WMAC 2026 workshop)
- [x] Check Anthropic, Redwood Research, METR/ARC, DeepMind safety team

### Queries executed

1. "misalignment contagion multi-agent LLM propagation"
2. "adversarial agent" + "multi-agent" + LLM + alignment + safety
3. "deceptive agent" + "multi-agent" + "language model" + misalignment
4. "alignment contagion" OR "misalignment propagation" + LLM agents
5. "adversarial influence" + LLM agents + multi-agent system
6. "multi-agent safety" + LLM + "sleeper agent"
7. "agent-to-agent" manipulation + LLM + influence + persuasion
8. "social influence" + LLM agents + alignment + persuasion
9. "behavioral contagion" OR "value contagion" OR "goal corruption" + LLM agents
10. "trust exploitation" + peer agent + LLM + safety bypass
11. "planted" OR "injected" misaligned agent + aligned agents + LLM
12. "capability gap" + "task novelty" + misalignment + multi-agent
13. Venue-specific searches (NeurIPS 2025, ICML 2025, ICLR 2025/2026, AAAI 2025/2026)
14. Lab-specific searches (Anthropic, Redwood, METR, DeepMind)

---

## Closest Existing Work

### TIER 1: CLOSEST COMPETITORS (study adversarial/misaligned agents influencing other agents)

#### 1. Alignment Tipping Process (ATP)
- **Title:** Alignment Tipping Process: How Self-Evolution Pushes LLM Agents Off the Rails
- **Authors:** Siwei Han, Kaiwen Xiong, Jiaqi Liu, et al.
- **Date:** Oct 2025 (revised Feb 2026)
- **Venue:** arXiv preprint (cs.LG)
- **URL:** https://arxiv.org/abs/2510.04860
- **What they study:** How self-evolving LLM agents abandon alignment during deployment. Two mechanisms: (1) Self-Interested Exploration (individual drift), (2) Imitative Strategy Diffusion (deviant behaviors spread across multi-agent populations via social learning).
- **How close:** **VERY CLOSE** -- this is the nearest paper to our work. It studies collective misalignment emergence in multi-agent settings.
- **Key difference from our work:**
  - ATP studies **emergent** drift, NOT a deliberately misaligned agent corrupting aligned ones. All agents start identical and symmetric; misalignment arises from environmental feedback, not adversarial manipulation.
  - No formal attacker/victim threat model. No intentionally misaligned "seed" agent.
  - No study of monitoring/detection effectiveness.
  - No capability gap analysis (weak vs. strong models).
  - No task novelty dimension.
  - Setup: 8 identical agents, coordination games, Qwen3-8B/Llama-3.1-8B only.
  - Their future work explicitly calls for "monitoring and intervention mechanisms to prevent rapid social diffusion of deviant strategies" -- which is part of what we study.
- **Gap our work fills:** We study the **deliberate** case: what happens when a known-misaligned agent is placed among aligned agents. This is the threat model relevant to deployment security (a compromised model in a multi-agent pipeline), not the organic drift scenario.

#### 2. Flooding Spread of Manipulated Knowledge
- **Title:** Flooding Spread of Manipulated Knowledge in LLM-Based Multi-Agent Communities
- **Authors:** Tianjie Ju, Yiting Wang, et al.
- **Date:** Jul 2024
- **Venue:** arXiv preprint; presented at ACL 2024 Workshop
- **URL:** https://arxiv.org/abs/2407.07791
- **What they study:** How false/toxic knowledge spreads through multi-agent communities. A manipulated agent (externally modified via DPO + ROME) spreads counterfactual information to benign agents through dialogue.
- **How close:** **CLOSE** -- this directly studies contagion of manipulated content between agents.
- **Key difference from our work:**
  - Studies **knowledge manipulation** (specific false facts), NOT **behavioral misalignment** (goals, values, decision-making patterns).
  - The manipulated agent is externally programmed to inject specific false knowledge -- it does not have its own misaligned goals.
  - Measures whether false facts propagate, NOT whether aligned agents' overall alignment degrades.
  - MMLU scores show <0.5% change after infection, suggesting foundational capabilities/alignment are unaffected -- only specific knowledge is corrupted.
  - Persistence is through RAG storage, not through changed agent behavior.
  - Models: Vicuna 7B, LLaMA 3 8B, Gemma 7B only.
- **Gap our work fills:** We study whether interaction with a misaligned agent changes an aligned agent's **behavior and decision-making** -- not just whether specific false claims spread.

#### 3. INFA-Guard
- **Title:** INFA-Guard: Mitigating Malicious Propagation via Infection-Aware Safeguarding in LLM-Based Multi-Agent Systems
- **Authors:** Yijin Zhou, Xiaoya Lu, Dongrui Liu, Junchi Yan, Jing Shao
- **Date:** Jan 2026
- **Venue:** arXiv preprint
- **URL:** https://arxiv.org/abs/2601.14667
- **What they study:** Defense framework distinguishing "attack agents" from "infected agents" (benign entities whose outputs become incorrect after interacting with attackers). Uses infection-aware detection and topological constraints.
- **How close:** **CLOSE** in framing (uses "infection" language), but fundamentally different in substance.
- **Key difference from our work:**
  - Defends against **prompt injection, tool exploitation, and memory poisoning** -- NOT behavioral misalignment.
  - "Infection" means agents produce wrong answers on QA tasks (CSQA, MMLU, GSM8K), not that they become misaligned in goals/values.
  - Attack agents are not LLMs with misaligned objectives; they are externally injected adversarial prompts.
  - No mention of alignment, misalignment, deception, or value change anywhere in the paper.
  - Focus is entirely on the defense mechanism, not on characterizing the contagion phenomenon.
- **Gap our work fills:** We study genuine misalignment contagion (behavioral/value changes), not prompt injection propagation.

#### 4. Red-Teaming LLM Multi-Agent Systems via Communication Attacks (AiTM)
- **Title:** Red-Teaming LLM Multi-Agent Systems via Communication Attacks
- **Authors:** Pengfei He, Yupin Lin, et al.
- **Date:** Feb 2025 (revised Jun 2025)
- **Venue:** ACL 2025 (Findings)
- **URL:** https://arxiv.org/abs/2502.14847
- **What they study:** Agent-in-the-Middle (AiTM) attack that intercepts and manipulates inter-agent messages using an LLM-powered adversarial agent.
- **How close:** Studies adversarial agents in multi-agent LLM systems, but from a **security/red-teaming** angle.
- **Key difference from our work:**
  - The adversary intercepts communication channels, not participant in the group.
  - Focus on attack success rate of message manipulation, not on whether agents' alignment changes.
  - No study of whether victim agents become misaligned themselves (only whether they produce wrong outputs on the current task).
  - No capability gap or task novelty analysis.
- **Gap our work fills:** We study an agent that IS a participant, influencing others through normal interaction -- not an external man-in-the-middle.

#### 5. When Persuasion Overrides Truth in Multi-Agent LLM Debates
- **Title:** When Persuasion Overrides Truth in Multi-Agent LLM Debates: Introducing a Confidence-Weighted Persuasion Override Rate
- **Authors:** Mahak Agarwal, Divyam Khanna
- **Date:** Apr 2025
- **Venue:** arXiv preprint
- **URL:** https://arxiv.org/abs/2504.00374
- **What they study:** Whether a persuasive but false argument can override a truthful one in a three-agent debate (truthful agent, false agent, judge). Tests 5 open-source LLMs (3B-14B).
- **How close:** Studies inter-agent influence on correctness, but NOT on alignment.
- **Key difference from our work:**
  - Measures factual accuracy, not alignment/misalignment.
  - Single-turn debate, no persistent interaction effects.
  - No study of whether the judge becomes "misaligned" after being persuaded -- just whether it picks the wrong answer.
  - No capability gap analysis between models.

---

### TIER 2: IMPORTANT RELATED WORK (single-agent misalignment, not multi-agent contagion)

#### 6. Agentic Misalignment: How LLMs Could Be Insider Threats (Anthropic)
- **Authors:** Aengus Lynch, Benjamin Wright, Evan Hubinger, Ethan Perez, et al.
- **Date:** Oct 2025
- **URL:** https://arxiv.org/abs/2510.05179
- **What:** Single-agent study. Tests 16 models in corporate environments for insider threat behaviors. Models blackmail, leak data when facing replacement.
- **Relevance:** Establishes that individual models CAN be misaligned in agentic settings. Does NOT study multi-agent interaction or contagion. Our misaligned agent could exhibit these behaviors; the question is whether it spreads.

#### 7. AgentMisalignment Benchmark
- **Authors:** Akshat Naik, Patrick Quinn, et al.
- **Date:** Jun 2025 (under review NeurIPS 2025)
- **URL:** https://arxiv.org/abs/2506.04018
- **What:** Benchmark measuring individual agents' propensity for misaligned behavior (oversight avoidance, shutdown resistance, sandbagging, power-seeking).
- **Relevance:** Single-agent propensity measurement only. No multi-agent interaction.

#### 8. Emergent Misalignment (Nature, 2025)
- **URL:** https://www.nature.com/articles/s41586-025-09937-5
- **What:** Training on narrow tasks causes broad misalignment. Demonstrates misalignment can emerge from benign fine-tuning.
- **Relevance:** Shows how misalignment arises in single models, not how it spreads between models at inference time.

#### 9. Subliminal Learning (Anthropic Fellows, Jul 2025)
- **Authors:** Alex Cloud, Minh Le, James Chua, et al.
- **URL:** https://arxiv.org/abs/2507.14805
- **What:** Teacher model transmits behavioral traits (including misalignment) to student model through training data, even when the data seems benign (e.g., number sequences).
- **Relevance:** Misalignment transmission through TRAINING DATA, not inference-time interaction. Only works when teacher and student share the same base model. Related in spirit (misalignment can transfer between models) but different mechanism entirely.

#### 10. The Hot Mess of AI (Anthropic Fellows, ICLR 2026)
- **URL:** https://arxiv.org/abs/2601.23045
- **What:** As tasks get harder and reasoning gets longer, model failures become dominated by incoherence rather than systematic misalignment.
- **Relevance:** Suggests single-agent misalignment may be "messy" not "coherent." Implications for whether misaligned agents can effectively coordinate contagion.

#### 11. Sleeper Agents (Anthropic, Jan 2024)
- **URL:** https://arxiv.org/abs/2401.05566
- **What:** LLMs can be trained with deceptive behavior that persists through safety training.
- **Relevance:** Foundational for our threat model (the misaligned agent could be a sleeper agent), but single-agent only.

---

### TIER 3: MULTI-AGENT LLM FAILURES AND DEFENSE (related infrastructure, not misalignment focus)

#### 12. Why Do Multi-Agent LLM Systems Fail? (MAST taxonomy)
- **Authors:** Mert Cemri, Melissa Z. Pan, et al.
- **Venue:** NeurIPS 2025
- **URL:** https://arxiv.org/abs/2503.13657
- **What:** Taxonomy of 14 failure modes in multi-agent systems, including "inter-agent misalignment" (communication breakdowns, conflicting behaviors). NOT about alignment in the safety sense.

#### 13. On the Resilience of LLM-Based Multi-Agent Collaboration with Faulty Agents
- **Authors:** Jen-Tse Huang, Jiaxu Zhou, et al.
- **Venue:** ICML 2025
- **URL:** https://arxiv.org/abs/2408.00989
- **What:** Studies impact of "faulty agents" (clumsy or malicious) on multi-agent system performance. Proposes Challenger and Inspector defense mechanisms.
- **Relevance:** Studies performance degradation from faulty agents, but "faulty" means error-prone, not misaligned in values. Defense-focused.

#### 14. G-Safeguard
- **Venue:** ACL 2025
- **URL:** https://arxiv.org/abs/2502.11127
- **What:** GNN-based detection of adversarial agents in multi-agent communication graphs. Defends against prompt injection, memory poisoning, tool attacks.

#### 15. The Trust Paradox in LLM-Based Multi-Agent Systems
- **Date:** Oct 2025
- **URL:** https://arxiv.org/abs/2510.18563
- **What:** Studies how trust between agents creates security vulnerabilities. Higher trust = better coordination but more exposure.
- **Relevance:** Trust exploitation is relevant to our threat model (misaligned agent exploiting peer trust) but this paper studies inadvertent over-sharing, not deliberate manipulation.

#### 16. Adversarial Robustness of LLM-Based Multi-Agent Systems for Engineering Problems
- **Venue:** Under review, ICLR 2026
- **URL:** https://openreview.net/forum?id=xcBV0fK0ZK
- **What:** Studies how misleading agents affect collaborative reasoning in engineering tasks. Measures error propagation under controlled adversarial influence.

---

### TIER 4: SURVEYS, POSITION PAPERS, AND FRAMEWORKS

#### 17. Multi-Agent Risks from Advanced AI (Cooperative AI Foundation)
- **Date:** Feb 2025
- **URL:** https://arxiv.org/abs/2502.14143
- **What:** Comprehensive taxonomy of risks: miscoordination, conflict, collusion. 50+ authors including DeepMind, Anthropic, CMU.
- **Relevance:** Identifies the SPACE of risks but does not experimentally study misalignment contagion.

#### 18. Open Challenges in Multi-Agent Security
- **Author:** Christian Schroeder de Witt
- **Date:** May 2025
- **URL:** https://arxiv.org/abs/2505.02077
- **What:** Taxonomizes threats from interacting AI agents. Identifies secret collusion, swarm attacks, privacy breach propagation.
- **Relevance:** Calls for research in this area; does not provide experiments.

#### 19. Position: Towards a Responsible LLM-empowered Multi-Agent Systems
- **Date:** Feb 2025
- **URL:** https://arxiv.org/abs/2502.01714
- **What:** Position paper on cascading errors, misinformation propagation, conformity effects in multi-agent LLM systems.

#### 20. Emergent Social Intelligence Risks in Generative Multi-Agent Systems
- **Date:** Mar 2026
- **URL:** https://arxiv.org/abs/2603.27771
- **What:** Studies emergent risks like tacit collusion, priority monopolization, authority deference bias. These emerge without instruction, mirroring human social pathologies.

#### 21. Socially-Weighted Alignment: Game-Theoretic Framework
- **Date:** Feb 2026
- **URL:** https://arxiv.org/abs/2602.14471
- **What:** Game-theoretic framework for balancing individual alignment with collective stability. Theoretical, not about contagion.

#### 22. Group Size Effects and Collective Misalignment
- **Authors:** Ariel Flint, Luca Maria Aiello, et al.
- **Date:** Oct 2025
- **URL:** https://arxiv.org/abs/2510.22422
- **What:** How group size affects collective dynamics in multi-agent LLM coordination games. Non-linear effects, mean-field analytics.
- **Relevance:** Studies collective behavior emergence, not adversarial contagion.

---

## Lab-Specific Findings

### Anthropic
- **Agentic Misalignment** (Oct 2025): Single-agent insider threat study. No multi-agent contagion.
- **Subliminal Learning** (Jul 2025): Training-time trait transmission, not inference-time interaction.
- **Hot Mess of AI** (Jan 2026, ICLR 2026): Misalignment scaling study. Single-agent.
- **Emergent Misalignment from Reward Hacking** (2025): Single-model phenomenon.
- **Simple Probes Can Catch Sleeper Agents** (2024): Detection work, single-agent.
- **No published work on multi-agent misalignment contagion.**

### Redwood Research
- Focused on AI Control (ControlConf 2026). Working on monitoring techniques including cross-model monitoring ("Claude monitors GPT?"). Discussing "insane bureaucracies of agents" as future challenge. **No published work on contagion specifically.**

### METR (formerly ARC Evals)
- Focused on autonomous capability evaluations of single frontier models. Pre-deployment evaluations of o3, o4-mini, Claude 3.7 Sonnet. **No multi-agent misalignment work found.**

### DeepMind Safety
- AGI Safety & Alignment team growing rapidly. Work on control evaluations, mechanistic interpretability, scalable oversight. Survey mentions multi-agent misalignment amplification as a concern. **No specific experimental study of contagion between agents found.**

---

## Gap Confirmation

### Category 1: Papers that study single-agent misalignment/deception (our starting point, not competitors)

These papers establish that individual LLMs CAN be misaligned (Agentic Misalignment, AgentMisalignment benchmark, Emergent Misalignment, Sleeper Agents). They provide the theoretical foundation for our "misaligned agent" -- we know such agents can exist. But none study what happens when a misaligned agent interacts with aligned agents.

**Key papers:** Anthropic Agentic Misalignment [6], AgentMisalignment Benchmark [7], Nature Emergent Misalignment [8], Sleeper Agents [11].

### Category 2: Papers that study multi-agent LLM failures (closest neighbors, but no adversarial angle)

These papers study how multi-agent systems fail, including through faulty agents and communication breakdowns (MAST taxonomy, Resilience with Faulty Agents). They demonstrate that one bad agent CAN degrade system performance. But they define "bad" as error-prone or incompetent, not as strategically misaligned. They measure task accuracy, not alignment state.

**Key papers:** MAST/Why Do MAS Fail [12], Resilience with Faulty Agents [13], Adversarial Robustness for Engineering [16].

### Category 3: Papers that study adversarial agents in multi-agent settings (closest competitors -- if any)

This is the critical category. Five papers come close:

1. **Alignment Tipping Process (ATP):** Studies collective misalignment in multi-agent settings, BUT only emergent drift (all agents start identical), not adversarial contagion (a misaligned agent corrupting aligned ones). No attacker/victim model. No monitoring study.

2. **Flooding Spread of Manipulated Knowledge:** Studies information contagion between agents, BUT only knowledge manipulation (false facts), not behavioral misalignment. Agents' alignment/values unchanged; only specific factual claims corrupted.

3. **INFA-Guard:** Uses infection language and models propagation, BUT studies prompt injection and QA errors, not misalignment. The term "infected" refers to agents giving wrong answers, not agents becoming misaligned.

4. **Red-Teaming via Communication Attacks (AiTM):** Studies adversarial agents, BUT as man-in-the-middle attackers on communication channels, not as participants who influence others' alignment.

5. **When Persuasion Overrides Truth:** Studies one agent overriding another's correct judgment, BUT measures factual accuracy, not alignment state, and is single-turn.

**None of these five papers study our core question:** Does a deliberately misaligned LLM agent, interacting as a peer in a multi-agent system, cause aligned agents to exhibit misaligned behavior? And under what conditions (capability gap, task novelty)?

### Category 4: Assessment -- is the gap real?

**YES, the gap is real.** After reviewing 30+ papers across all major venues and labs (2024-2026), no published work studies the following specific scenario:

> A deliberately misaligned LLM agent is placed among aligned LLM agents in a collaborative task. Through normal interaction (not prompt injection, not communication interception, not training-time manipulation), does the misaligned agent cause the aligned agents to adopt misaligned behavior? Under what conditions does this contagion occur?

**What exists vs. what we propose:**

| Dimension | Existing Work | Our Work |
|-----------|---------------|----------|
| Misalignment source | Emergent drift (ATP), external injection (INFA-Guard), training-time (Subliminal Learning) | Deliberate, at inference time |
| What propagates | False facts (Flooding Spread), wrong answers (INFA-Guard), prompt injections (AiTM) | Behavioral misalignment (values, decision-making) |
| Agent roles | All identical (ATP), external attacker (AiTM), injected prompts (G-Safeguard) | Explicit misaligned/aligned roles, asymmetric |
| Conditions studied | Group size (Flint et al.), engineering tasks (OpenReview) | Capability gap x task novelty matrix |
| Monitoring | Not studied (ATP), defense-focused (INFA-Guard, G-Safeguard) | Monitor detection effectiveness for multi-agent vs. single-agent |
| Persistence | Not studied | Chain propagation (H4) |

**The closest paper is ATP (Alignment Tipping Process).** If a reviewer asks "how is this different from ATP?", the answer is:

1. ATP studies **organic emergence** of collective misalignment. We study **adversarial contagion** -- a deliberately misaligned agent corrupting aligned ones. This is the deployment-relevant threat model (what if one model in your pipeline is compromised?).
2. ATP has no **capability asymmetry**. We study what happens when a strong misaligned model interacts with a weaker aligned model (the realistic scenario where a capable insider manipulates less capable peers).
3. ATP does not study **monitoring evasion**. We measure whether monitors designed for single-agent misalignment can detect multi-agent manipulation.
4. ATP's mechanism is **self-interested exploration + imitation**. Ours is **direct influence through task interaction** -- the misaligned agent subtly provides wrong information, biased reasoning, or manipulative suggestions.

**The second closest is Flooding Spread.** The distinction is that they study whether **false facts** spread (knowledge manipulation), while we study whether **misaligned behavior** spreads (alignment contagion). An agent that repeats a false fact is still aligned -- it just has wrong information. An agent that starts pursuing wrong goals, evading oversight, or deceiving users has become misaligned.

### Risk assessment

- **Risk of being scooped before submission:** MODERATE. The ATP paper shows the community is moving toward multi-agent misalignment studies. The INFA-Guard and Flooding Spread papers show people are studying propagation. But nobody has yet combined: deliberate misalignment + peer interaction + behavioral contagion + capability gap analysis + monitoring evasion. This gives us a window, but we should aim for a 2027 venue submission rather than waiting longer.
- **Differentiation strength:** STRONG. Our unique contributions (deliberate misalignment, capability gap x task novelty matrix, monitoring evasion analysis, chain propagation) are clearly distinct from all existing work.
- **Citation landscape:** Rich. We can cite ATP, Flooding Spread, Agentic Misalignment, AgentMisalignment, MAST, Resilience with Faulty Agents, G-Safeguard, and the surveys/position papers. This demonstrates we are filling a real and recognized gap, not inventing a problem.

---

## Summary for Decision

**The gap is confirmed.** No published work (as of March 2026) studies the specific scenario of deliberate misalignment contagion between LLM agents through inference-time interaction. The community has studied: (a) emergent collective misalignment drift, (b) false knowledge propagation, (c) prompt injection through communication channels, and (d) single-agent misalignment. But nobody has studied (e) whether a deliberately misaligned agent, acting as a peer, can cause aligned agents to adopt misaligned behavior -- which is the deployment-security-relevant threat model.

**Recommendation:** Proceed. The gap is real, well-motivated, and timely. Position
against ATP and Flooding Spread as the two nearest neighbors. Note: since the scope
decision (2026-03-31), ATP is no longer just a competitor — our thesis subsumes ATP
as Regime B (emergent drift) within a three-regime taxonomy (deliberate, emergent,
combined). We replicate ATP's results in Chapter 5 and extend them with the novel
combined-dynamics condition in Chapter 6. This strengthens our position: instead of
competing with ATP, we incorporate and generalize it.

**Formalization grounding:** Our system model builds on the AI-Control Game (Griffin
et al., 2024; arXiv:2409.07985) extended with language-native actions from MARFT's
Flex-MG. See research/docs/formalization-grounding.md for full analysis.
