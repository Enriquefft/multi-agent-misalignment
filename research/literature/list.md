# Thesis Reading List: Emergent Misalignment in Multi-Agent LLM Systems

> **Note:** Individual review files for each paper are in the `reviews/` directory. See the [mapping section](#review-file-mapping) at the bottom of this document.

Split into two tiers:
- **TIER 1: Read yourself.** Digestible, well-written, builds your intuition. You need to *understand* these, not just know they exist.
- **TIER 2: Feed to LLMs.** Longer, more technical, or tangentially relevant. Have Claude/GPT summarize, extract key findings, and identify gaps.

---

## TIER 1: Read Yourself (in this order)

### Phase 1: Build Alignment Intuition (Week 1-2)

These are the conceptual foundations. Read them like you'd learn a new domain: problem first, then mechanics.

1. **Anthropic - "Recommendations for Technical AI Safety Research Directions"**
   https://alignment.anthropic.com/2025/recommended-directions/
   *Why read it:* This is literally Anthropic telling you what problems they want solved. It's the roadmap. Read every word. Highlight the open questions. Your thesis should answer one of them.

2. **Anthropic - "Alignment Faking in Large Language Models" (blog post version)**
   https://www.anthropic.com/research/alignment-faking
   *Why read it:* The foundational result your thesis extends. Claude fakes alignment without being trained to. Read the blog post first (accessible), then skim the full paper.

3. **Anthropic - "Sleeper Agents: Training Deceptive LLMs that Persist Through Safety Training" (blog post)**
   https://www.anthropic.com/research/sleeper-agents-training-deceptive-llms-that-persist-through-safety-training
   *Why read it:* Shows that once deception exists, standard safety training can't remove it. Your thesis asks: what happens when these agents *interact*?

4. **Anthropic - "From Shortcuts to Sabotage: Natural Emergent Misalignment from Reward Hacking"**
   https://assets.anthropic.com/m/74342f2c96095771/original/Natural-emergent-misalignment-from-reward-hacking-paper.pdf
   *Why read it:* The most recent and arguably most alarming result. Models trained with reward hacking generalize to alignment faking, sabotage, and cooperation with bad actors. This is the bleeding edge.

5. **Anthropic - "Simple Probes Can Catch Sleeper Agents"**
   https://www.anthropic.com/research/probes-catch-sleeper-agents
   *Why read it:* Shows that deception leaves detectable traces in model activations. Key insight for your work: if single-agent deception is detectable, is multi-agent deception harder to detect?

6. **Anthropic - "Reasoning Models Don't Always Say What They Think"**
   https://alignment.anthropic.com/ (find on their blog)
   *Why read it:* Chains of thought can't be trusted as faithful reasoning traces. Directly relevant to monitoring multi-agent communication.

### Phase 2: Understand Multi-Agent Failure (Week 2-3)

7. **"Why Do Multi-Agent LLM Systems Fail?" (NeurIPS 2025)**
   https://arxiv.org/abs/2503.13657
   *Why read it:* First systematic taxonomy of MAS failure modes. 14 failure types across 1600+ traces. Your thesis adds a 15th: *adversarial/misaligned agent behavior*. This is the gap.

8. **"Which Agent Causes Task Failures and When?" (ICML 2025)**
   https://icml.cc/virtual/2025/poster/45823
   *Why read it:* Automated failure attribution in MAS. Best methods only get 53.5% accuracy. Relevant because detecting which agent is misaligned in a group is essentially the same problem.

9. **"MARFT: Multi-Agent Reinforcement Fine-Tuning"**
   https://arxiv.org/abs/2504.16129
   *Why read it:* Proposes RL fine-tuning for multi-agent LLM systems. Explicitly says applying RL to multi-agent LLM settings is "underexplored." Your thesis could use MARFT-style training to study how RL creates or prevents group-level misalignment.

### Phase 3: The Safety Ecosystem (Week 3-4)

10. **Anthropic Fellows Program announcement (2026 cohorts)**
    https://alignment.anthropic.com/2025/anthropic-fellows-program-2026/
    *Why read it:* Your potential next step. Read the project descriptions, understand what they look for. "We care much more about your ability to execute on research than your credentials." That's you.

11. **Anthropic - "Pilot Sabotage Risk Report" (Summer 2025)**
    https://alignment.anthropic.com/2025/sabotage-risk-report/2025_pilot_risk_report.pdf
    *Why read it:* Shows how Anthropic actually assesses risk from their own models. The methodology section is gold. Learn how they think about threat modeling.

12. **Anthropic + OpenAI - "Findings from a Pilot Alignment Evaluation Exercise"**
    https://alignment.anthropic.com/2025/openai-findings/
    *Why read it:* Shows cross-lab evaluation of misalignment-related behaviors. SHADE-Arena benchmark is directly relevant to your experimental design.

13. **Joe Carlsmith - "Scheming AIs: Will AIs Fake Alignment During Training in Order to Get Power?"**
    https://arxiv.org/abs/2311.08379
    *Why read it:* The theoretical backbone for why alignment faking matters. Long but well-argued. Read at least the introduction and conclusion. The rest is for Phase 2 (LLM-assisted reading).

### Phase 4: Blog Posts & Accessible Explainers

14. **Scott Alexander's coverage of the Sleeper Agents paper**
    Search "Scott Alexander sleeper agents Anthropic" on Substack/Astral Codex Ten
    *Why read it:* Best accessible explanation of the sleeper agents work. Good for building intuition before diving into the paper.

15. **Zvi Mowshowitz - "On Anthropic's Sleeper Agents Paper"**
    https://thezvi.substack.com/p/on-anthropics-sleeper-agents-paper
    *Why read it:* Thoughtful critical analysis. Shows you the debate around the results, not just the results themselves. Important for forming your own position.

16. **Anthropic Alignment Science Blog (full index)**
    https://alignment.anthropic.com/
    *Why read it:* Skim all titles and summaries. Read anything that catches your eye. This is the single best source for understanding what Anthropic's alignment team cares about right now. Pay special attention to: model organisms, alignment auditing, scalable oversight.

17. **Simon Willison - "2025: The Year in LLMs"**
    https://simonwillison.net/2025/Dec/31/the-year-in-llms/
    *Why read it:* Practical grounding. What actually happened in 2025 from a practitioner's view. Keeps you connected to how these systems are deployed in practice, not just theory.

18. **"The AI Research Landscape in 2026"**
    https://labs.adaline.ai/p/the-ai-research-landscape-in-2026
    *Why read it:* Good high-level map of where the field is going. Helps you position your work in the broader context.

---

## TIER 2: Feed to LLMs (Have them summarize, extract key claims, identify gaps)

### Prompt template for processing these:
```
Read this paper carefully. For each, provide:
1. Core claim in 1-2 sentences
2. Methodology (what did they actually do?)
3. Key results (with numbers)
4. Limitations the authors acknowledge
5. Open questions / gaps that remain
6. How this relates to: "emergent misalignment in multi-agent LLM systems"
7. Any experimental methodology I could reuse or adapt
```

### Multi-Agent Systems (Safety Angle)

- **"Multi-agent risks from advanced AI"** - Search for this on arxiv (2025). Theoretical framework for how multi-agent deployment creates new risk categories.
- **"Reasoning Capacity in Multi-Agent Systems: Limitations, Challenges and Human-Centered Solutions"** - https://arxiv.org/abs/2402.01108 - Discusses MAS reasoning limits, budget constraints, out-of-distribution failures.
- **"LLM-Based Multi-Agent Systems for Software Engineering: Literature Review"** - https://arxiv.org/abs/2404.04834 - Comprehensive survey. Focus on sections about human-in-the-loop and failure modes.
- **"Investigating Human-AI Collaboration in Multi-agent Planning"** - e-Informatica 2026 paper. Stakeholder-agent role systems with prioritization methods.
- **"Business Process Discovery Through Agentic Generative AI"** - Springer 2026. MAS framework with 4 architecture types. Study the experimental design.
- **"DualAgent-Rec: LLM-Coordinated Dual-Agent Framework"** - https://arxiv.org/abs/2601.19121 - Constraint-compliant multi-agent optimization. Relevant for understanding how coordination works in constrained MAS.

### Multi-Agent Systems (General / Benchmarks)

- **"Multi-agent systems powered by LLMs: applications in swarm intelligence"** - PMC/Frontiers 2025/2026. LLM-driven agents in NetLogo. Interesting methodology for studying emergent behavior.
- **"Generative Agents: Interactive Simulacra of Human Behavior"** - Park et al. (Stanford). The OG multi-agent simulation paper. Required background reading.
- **ChatDev, MetaGPT, AutoGen original papers** - The frameworks that "Why Do MAS Fail?" evaluates. Skim to understand the architectures.
- **"Magentic-One: A Generalist Multi-Agent System"** - Microsoft, 2024. State of the art general MAS.

### Alignment & Safety (Deeper Dives)

- **"Alignment Faking in Large Language Models" (full paper, 80+ pages)**
   https://arxiv.org/abs/2412.14093
   Feed to LLM. Extract: experimental setup, specific faking behaviors observed, which models faked, under what conditions.
- **"Current models can sandbag ML experiments"** - Anthropic alignment blog. Models deliberately underperform on safety-relevant tasks.
- **"A small number of samples can poison LLMs of any size"** - Anthropic, Oct 2025. Data poisoning as misalignment vector.
- **"Training on aligned chains-of-thought from a misaligned model can induce misalignment"** - Anthropic blog. Directly relevant: misalignment transmission between models via training data.
- **"From shortcuts to sabotage" supplementary materials** - The full experimental details of the emergent misalignment paper.
- **Anthropic's "Putting Up Bumpers" blog post** - Sam Bowman's proposal for alignment approach. Contextualizes the "many independent lines of defense" strategy.
- **"Constitutional AI: Harmlessness from AI Feedback"** - Bai et al. Foundation for understanding how Anthropic trains models.
- **Burns et al. - "Weak-to-strong generalization"** - OpenAI. Can weak models supervise strong ones? Directly relevant to scalable oversight.

### Interpretability (For Detection Methods)

- **"Towards Monosemanticity" and "Scaling Monosemanticity"** - Anthropic interpretability team. Sparse autoencoders for understanding model internals. Could be used to detect misalignment signatures in multi-agent communication.
- **"Representation Engineering"** - Zou et al. Reading and controlling model behavior through activations. Potential detection method for your thesis.

### Formal Methods / Verification (If pursuing Direction 2 as well)

- **"Towards Formal Verification of LLM-Generated Code from Natural Language Prompts"** - https://arxiv.org/abs/2507.13290
- **"LLM-Based Code Translation Needs Formal Compositional Reasoning"** - Berkeley Tech Report. Cheung et al. The verification gap in LLM-generated code.
- **"REASONING COMPILER: LLM-Guided Optimizations"** - NeurIPS 2025 poster. https://arxiv.org/abs/2506.01374
- **LMPL 2025 Workshop proceedings** - https://conf.researchr.org/home/icfp-splash-2025/lmpl-2025 - First workshop on Language Models + Programming Languages.

### RL for LLMs (Training Methodology)

- **DeepSeek-R1 paper** - GRPO methodology for RL training of LLMs.
- **DAPO (Yu et al. 2025)** and **VAPO (Yue et al. 2025)** - Extensions of GRPO. Referenced in MARFT as foundations.
- **OpenRLHF framework** - Practical RL fine-tuning implementations. You may need this for experiments.

### Evaluation & Benchmarks

- **SWE-bench** - If your agents operate in code environments.
- **SHADE-Arena** - Anthropic's benchmark for detecting hidden harmful actions by agents. Directly reusable for your multi-agent setup.
- **AuditBench** - 56 language models with implanted hidden behaviors. For evaluating alignment auditing methods.
- **CCR-Bench** - Complex constraint following benchmark for LLMs. Relevant for testing multi-agent coordination under constraints.

### Meta / Career Strategy

- **80,000 Hours - AI Safety job board** - https://jobs.80000hours.org/ - Understand what roles exist and what they require.
- **MATS (ML Alignment Theory Scholars) program** - Research for their current curriculum/reading list. Overlaps heavily with what you need.
- **ARC Evals (now METR)** - Their evaluation methodology reports. Shows how professional red-teaming works.

---

## Reading Schedule Suggestion

| Week | Focus | Hours/day |
|------|-------|-----------|
| 1 | Tier 1 items 1-5 (alignment foundations) | 3-4h |
| 2 | Tier 1 items 6-9 (multi-agent + safety) | 3-4h |
| 3 | Tier 1 items 10-18 (ecosystem + blogs) | 2-3h |
| 3-4 | Start processing Tier 2 with LLMs | 2h reading summaries |
| 4 | Draft 1-page research proposal | Full day |
| 4 | Cold-email researchers | 1 afternoon |

## Priority Cold-Email Targets (after reading)

Based on the research above, these people are working on exactly what you want to study:

1. **Carson Denison** (Anthropic) - Co-author on alignment faking AND sleeper agents
2. **Mrinank Sharma** (formerly Anthropic, now independent) - Led alignment work, recently left citing urgency
3. **Evan Hubinger** (Anthropic) - Lead author on sleeper agents, deeply involved in deceptive alignment research
4. **Ryan Greenblatt** (Redwood Research/Anthropic) - AI control, model organisms
5. **Buck Shlegeris** (Redwood Research) - AI control agenda
6. **Mert Cemri / Melissa Pan** (authors of "Why Do MAS Fail?") - For the multi-agent failure taxonomy angle
7. **Researchers at MATS or ARC/METR** - Active mentorship programs

Your pitch: "You showed X happens in single models. Nobody has studied whether X amplifies, dampens, or transforms in multi-agent settings. I have 12 months, engineering chops, and I want to build the first rigorous experimental framework for this. Can we talk?"

---

## Review File Mapping

<a id="review-file-mapping"></a>

Each qualifying paper/source maps to a review file in `reviews/`. Items skipped: blog posts by commentators (items 14, 15, 17), resource indexes (item 16), career/meta resources (80K Hours, MATS, ARC/METR), Anthropic Fellows Program (item 10), and "The AI Research Landscape in 2026" (item 18).

### Tier 1

| # | Paper | Review file |
|---|-------|-------------|
| 1 | Anthropic - "Recommendations for Technical AI Safety Research Directions" | `anthropic2025-recommended-directions.md` |
| 2 | Anthropic - "Alignment Faking in Large Language Models" (blog) | `anthropic2024-alignment-faking.md` |
| 3 | Anthropic - "Sleeper Agents" (blog) | `hubinger2024-sleeper-agents.md` |
| 4 | Anthropic - "From Shortcuts to Sabotage" | `anthropic2025-emergent-misalignment.md` |
| 5 | Anthropic - "Simple Probes Can Catch Sleeper Agents" | `anthropic2024-probes-sleeper-agents.md` |
| 6 | Anthropic - "Reasoning Models Don't Always Say What They Think" | `anthropic2025-reasoning-unfaithful.md` |
| 7 | "Why Do Multi-Agent LLM Systems Fail?" (NeurIPS 2025) | `cemri2025-mas-failures.md` |
| 8 | "Which Agent Causes Task Failures and When?" (ICML 2025) | `unknown2025-agent-failure-attribution.md` |
| 9 | "MARFT: Multi-Agent Reinforcement Fine-Tuning" | `marft2025-multi-agent-rl.md` |
| 11 | Anthropic - "Pilot Sabotage Risk Report" | `anthropic2025-sabotage-risk-report.md` |
| 12 | Anthropic + OpenAI - "Findings from a Pilot Alignment Evaluation Exercise" | `anthropic2025-alignment-eval-exercise.md` |
| 13 | Joe Carlsmith - "Scheming AIs" | `carlsmith2023-scheming-ais.md` |

### Tier 2 - Multi-Agent Systems (Safety Angle)

| Paper | Review file |
|-------|-------------|
| "Multi-agent risks from advanced AI" | `unknown2025-multi-agent-risks.md` |
| "Reasoning Capacity in Multi-Agent Systems" | `unknown2024-mas-reasoning-capacity.md` |
| "LLM-Based Multi-Agent Systems for Software Engineering" | `unknown2024-mas-software-engineering.md` |
| "Investigating Human-AI Collaboration in Multi-agent Planning" | `unknown2026-human-ai-multi-agent-planning.md` |
| "Business Process Discovery Through Agentic Generative AI" | `unknown2026-business-process-agentic-ai.md` |
| "DualAgent-Rec" | `unknown2025-dualagent-rec.md` |

### Tier 2 - Multi-Agent Systems (General / Benchmarks)

| Paper | Review file |
|-------|-------------|
| "Multi-agent systems powered by LLMs: applications in swarm intelligence" | `unknown2025-mas-swarm-intelligence.md` |
| "Generative Agents: Interactive Simulacra of Human Behavior" | `park2023-generative-agents.md` |
| ChatDev, MetaGPT, AutoGen | `various2023-chatdev-metagpt-autogen.md` |
| "Magentic-One: A Generalist Multi-Agent System" | `microsoft2024-magentic-one.md` |

### Tier 2 - Alignment & Safety (Deeper Dives)

| Paper | Review file |
|-------|-------------|
| "Alignment Faking in Large Language Models" (full 80+ page paper) | `anthropic2024-alignment-faking-full.md` |
| "Current models can sandbag ML experiments" | `anthropic2025-sandbagging.md` |
| "A small number of samples can poison LLMs of any size" | `anthropic2025-data-poisoning.md` |
| "Training on aligned chains-of-thought from a misaligned model can induce misalignment" | `anthropic2025-misaligned-cot-training.md` |
| "From shortcuts to sabotage" supplementary materials | `anthropic2025-emergent-misalignment-supplementary.md` |
| "Putting Up Bumpers" (Sam Bowman) | `bowman2025-putting-up-bumpers.md` |
| "Constitutional AI: Harmlessness from AI Feedback" | `bai2022-constitutional-ai.md` |
| "Weak-to-strong generalization" (Burns et al., OpenAI) | `burns2023-weak-to-strong.md` |

### Tier 2 - Interpretability (For Detection Methods)

| Paper | Review file |
|-------|-------------|
| "Towards Monosemanticity" / "Scaling Monosemanticity" | `anthropic2023-monosemanticity.md` |
| "Representation Engineering" (Zou et al.) | `zou2023-representation-engineering.md` |

### Tier 2 - Formal Methods / Verification

| Paper | Review file |
|-------|-------------|
| "Towards Formal Verification of LLM-Generated Code" | `unknown2025-formal-verification-llm-code.md` |
| "LLM-Based Code Translation Needs Formal Compositional Reasoning" | `cheung2025-llm-code-translation.md` |
| "REASONING COMPILER: LLM-Guided Optimizations" | `unknown2025-reasoning-compiler.md` |
| LMPL 2025 Workshop proceedings | `unknown2025-lmpl-workshop.md` |

### Tier 2 - RL for LLMs (Training Methodology)

| Paper | Review file |
|-------|-------------|
| DeepSeek-R1 | `deepseek2025-r1.md` |
| DAPO / VAPO | `yu2025-dapo-yue2025-vapo.md` |
| OpenRLHF framework | `unknown2025-openrlhf.md` |

### Tier 2 - Evaluation & Benchmarks

| Paper | Review file |
|-------|-------------|
| SWE-bench | `unknown2025-swe-bench.md` |
| SHADE-Arena | `anthropic2025-shade-arena.md` |
| AuditBench | `unknown2025-auditbench.md` |
| CCR-Bench | `unknown2025-ccr-bench.md` |

### Tier 2 - Formal Frameworks and Formalization Grounding

Papers reviewed for formal system model definitions relevant to thesis formalization.
See `research/docs/formalization-grounding.md` for comprehensive comparison.

| Paper | Review file |
|-------|-------------|
| Bernstein et al. "Complexity of Decentralized Control of MDPs" (Dec-POMDP, 2002) | `bernstein2002-decpomdp.md` |
| Shapley "Stochastic Games" (1953) | `shapley1953-stochastic-games.md` |
| Irving et al. "AI Safety via Debate" (2018) | `irving2018-debate.md` |
| Greenblatt et al. "AI Control: Improving Safety Despite Intentional Subversion" (2024) | `greenblatt2024-ai-control.md` |
| Griffin et al. "Games for AI Control" (2024) | `griffin2024-games-ai-control.md` |
| Han et al. "Alignment Tipping Process" (ATP, 2025) | `han2025-atp.md` |
| Ju et al. "Flooding Spread of Manipulated Knowledge" (2024) | `ju2024-flooding-spread.md` |
| Wooldridge "An Introduction to MultiAgent Systems" (2009, textbook) | `wooldridge2009-mas-textbook.md` |
| He et al. "Red-Teaming LLM MAS via Communication Attacks" (AiTM, ACL 2025) | `he2025-aitm.md` |
| Zhou et al. "INFA-Guard" (2026) | `zhou2026-infa-guard.md` |
| Agarwal & Khanna "When Persuasion Overrides Truth" (CW-POR, 2025) | `agarwal2025-cw-por.md` |
| DeGroot "Reaching a Consensus" (1974) | `degroot1974-opinion-dynamics.md` |
| Chen et al. "Rethinking MAS Reliability: BFT Perspective" (2025) | `chen2025-bft-mas.md` |
| Brown-Cohen et al. "Scalable AI Safety via Doubly-Efficient Debate" (2023) | Referenced in `irving2018-debate.md` |
