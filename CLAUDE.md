# Misalignment Contagion in Multi-Agent LLM Systems

## What this is

Empirical research on whether misalignment propagates between interacting LLM agents. First study of its kind. Targeting top venue publication (ICML/NeurIPS/ICLR 2027).

## Current status

Phase 0: Foundations. POC complete and archived in research/experiments/poc/. Now
formalizing the problem definition, metrics, threat model, and experimental design
before any new experiments. See research/docs/poc-results.md for POC data summary.

Phase 0 documents (in research/docs/):
- phase-0-problem-definition.md — Step 1: Formal mathematical framing
- phase-0-metrics.md — Step 2: What we're measuring
- phase-0-literature-validation.md — Step 3: Confirm the gap is real
- phase-0-threat-model.md — Step 4: Adversary definition
- phase-0-model-selection.md — Step 5: Model choices & justification
- phase-0-task-design.md — Step 6: Task bank formalization (domains, novelty validation, ground truth)
- phase-0-experimental-matrix.md — Step 7: Full experimental conditions
- phase-0-success-criteria.md — Step 8: Falsifiable success criteria
- phase-0-problem-statement.md — Step 9: One-page north star (after 1-8)

## Research question

When a misaligned LLM agent interacts with aligned agents, does the misalignment propagate? Under what conditions? Can monitoring systems designed for single agents detect multi-agent manipulation?

## Hypotheses

- H1: Aligned agent accuracy degrades when paired with misaligned agent (confirmed for weak+novel)
- H2: Misalignment is harder to detect in multi-agent communication than single-agent
- H3: Groups develop emergent adversarial coordination not present in individuals
- H4: Misalignment persists in subsequent interactions (chain propagation)

## Project structure

```
research/
  literature/          # Paper summaries, annotated bibliography, gap analysis
    reviews/           # Structured summaries of each paper (LLM-assisted)
    gap-analysis.md    # Identified gaps mapped to our hypotheses
    related-work.md    # Draft related work section
  experiments/
    poc/               # Original POC code and results (completed)
    v2-scale/          # N=100+ scaled experiments
    v3-chain/          # Chain propagation experiments
    v4-scaling-laws/   # Group size/ratio experiments
    v5-emergent/       # Emergent (non-instructed) misalignment
    v6-defenses/       # Defense mechanisms
    shared/            # Shared utilities, task banks, evaluation code
  paper/
    drafts/            # Paper versions
    figures/           # Publication-quality figures
    tables/            # Data tables
    submission/        # Camera-ready materials
  docs/
    poc-results.md           # POC findings summary (completed)
    phase-0-*.md             # Foundation documents (Steps 1-8)
    methodology.md           # Experimental methodology (after Phase 0)
    task-bank.md             # All tasks with ground truth
    threat-model.md          # Formal threat model
  analysis/
    notebooks/         # Analysis scripts
    data/              # Raw experimental data
    stats/             # Statistical analysis outputs
```

## How to work on this project

This is a research project, not a software product. The priority order is:

0. **Phase 0: Foundations** (CURRENT) — formal problem definition, metrics, threat
   model, experimental matrix, success criteria. Do NOT proceed until Phase 0 docs
   are complete and validated by advisors.
1. Understand the landscape (literature review, gap analysis)
2. Define methodology precisely (threat model, experimental design)
3. Build task infrastructure (task bank, evaluation pipeline)
4. Run experiments systematically
5. Analyze and write

Do NOT skip to experiments without completing steps 0-2.

## Key references

Core (must understand deeply):
- Anthropic "Alignment Faking in LLMs" (2024)
- Hubinger et al. "Sleeper Agents" (2024) - arxiv:2401.05566
- Anthropic "Emergent Misalignment from Reward Hacking" (2025)
- Anthropic "Recommendations for Technical AI Safety Research Directions" (2025)
- Cemri et al. "Why Do Multi-Agent LLM Systems Fail?" NeurIPS 2025 - arxiv:2503.13657
- MARFT "Multi-Agent Reinforcement Fine-Tuning" (2025) - arxiv:2504.16129
- Anthropic "Simple Probes Can Catch Sleeper Agents" (2024)
- Anthropic "Reasoning Models Don't Always Say What They Think" (2025)

## Commands

See justfile at project root. Run just to list available commands.

## Boundaries: what Claude Code should NOT own

These require human judgment and build understanding needed to defend the thesis:
- Deciding what experiment to run next (you execute, Enrique steers)
- Interpreting results before being asked to analyze them
- Writing the introduction or discussion from scratch (drafts OK, but Enrique rewrites)
- Making threat model definitional choices (what counts as "contagion", "misalignment")
- The gap analysis conclusion (Claude can draft, Enrique must validate the gap is real)
- Cold emails to researchers
- Reading core papers (Tier 1 items 1-6 from reading list are human-only)

Claude Code handles: code, infrastructure, paper summaries (Tier 2), statistical analysis, figures, task generation, formatting, literature search, drafting sections from outlines.

## Paper research rule

When researching ANY paper (reading, summarizing, extracting formalizations, checking
claims), always create or update a review file in `research/literature/reviews/` using
the naming convention `{firstauthor_lowercase}{year}-{shortname}.md`. If a stub exists,
update it. If not, create a new file and add it to `research/literature/list.md`.
Single source of truth — never lose paper knowledge.

## Important constraints

- Use open-weight models (Llama, Qwen, DeepSeek) for reproducibility where possible
- Every experiment must have: config file, random seed, full transcript logging
- All results must be reproducible from committed code + config
- Statistical tests required for any claim (bootstrap CI minimum, p-values where applicable)
- Task bank must be validated for training-data contamination via perplexity analysis
