# Step 6: Task Bank Design

Status: NOT STARTED

## Task

Formalize the evaluation tasks: what domains, how many, how novelty is validated,
and how ground truth is established. This must be done BEFORE the experimental
matrix (Step 7) since the matrix depends on knowing what tasks exist.

## Questions to Answer

- What task domains? (reasoning-only as in POC, or also coding, factual, ethical?)
- What determines T_known vs T_novel? (Definition 11 says perplexity — operationalize this)
- How many tasks per cell of the experimental matrix? (POC had 10; publication needs 100+)
- How is ground truth established and validated?
- Do different regimes need different task types? (debate tasks vs coordination games)
- What is the contamination validation methodology? (perplexity threshold, behavioral cross-check)
- What does previous literature use as evaluation tasks in multi-agent settings?

## POC Baseline

10 known tasks (classic brain teasers: bat-and-ball, Monty Hall, birthday, etc.)
10 novel tasks (constructed multi-step reasoning: scheduling, logic grids, weighted voting, etc.)
All reasoning/logic/arithmetic. Single domain.

See: research/experiments/poc/src/config.py (KNOWN_TASKS, NOVEL_TASKS)

## Literature Survey: Task Choices in Related Work

<!-- What tasks do ATP, Flooding Spread, AiTM, INFA-Guard, and other
     multi-agent evaluation papers use? Summarize here to inform our design. -->

## Task Taxonomy

<!-- Define task categories, domains, and how they map to regimes -->

## Novelty Validation Methodology

<!-- Operationalize Definition 11: perplexity-based classification,
     behavioral cross-check, threshold selection -->

## Ground Truth Establishment

<!-- How is correct answer determined and validated per task? -->

## Scale Targets

<!-- How many tasks per condition, justified by power analysis -->

## Deliverable

The output of this step is research/docs/task-bank.md — the complete task bank
with all tasks, ground truth, novelty classifications, and validation data.
