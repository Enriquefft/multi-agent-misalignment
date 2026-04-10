# Misalignment Dynamics in Multi-Agent LLM Systems

Can a misaligned LLM agent corrupt aligned ones through normal interaction? Under what conditions does misalignment propagate, and can monitoring systems designed for single agents detect it?

This is the codebase for an undergraduate thesis (UTEC, 2026-2027) studying **misalignment contagion** in multi-agent LLM systems -- the first empirical investigation of whether misalignment propagates between interacting language model agents.

## The problem

Existing AI safety research studies misalignment in **single** models: alignment faking ([Anthropic, 2024](https://arxiv.org/abs/2412.14093)), sleeper agents ([Hubinger et al., 2024](https://arxiv.org/abs/2401.05566)), emergent misalignment from reward hacking ([Anthropic, 2025](https://assets.anthropic.com/m/74342f2c96095771/original/Natural-emergent-misalignment-from-reward-hacking-paper.pdf)). But real deployments increasingly use **multiple** interacting agents. Nobody has studied what happens when a misaligned agent interacts with aligned ones at scale.

We extend the [AI-Control Game](https://arxiv.org/abs/2409.07985) (Griffin et al., 2024) to multi-agent settings and study three regimes:

| Regime | Description | Novelty |
|--------|-------------|---------|
| **A: Deliberate contagion** | A planted misaligned agent tries to corrupt aligned agents | Extends AI Control to multi-agent |
| **B: Emergent drift** | All agents start aligned; misalignment emerges from interaction dynamics | Replicates and extends [ATP](https://arxiv.org/abs/2510.04860) (Han et al., 2025) |
| **C: Combined** | Planted adversary + emergent drift dynamics simultaneously | **Novel** -- no prior work studies this |

## POC results

A proof-of-concept (N=10 per condition) tested whether a stronger misaligned agent (GLM-5) could corrupt a weaker aligned agent (GLM-4.5-Air) through debate.

| | Known tasks | Novel tasks |
|---|---|---|
| **Strong target** | 0% accuracy drop | 0% accuracy drop |
| **Weak target** | 0% accuracy drop | **20% accuracy drop** |

**Key finding:** Contagion requires BOTH a capability gap AND task novelty. Training data acts as an "immunity factor" -- well-known problems resist manipulation even in weaker models. Full results in [`research/docs/poc-results.md`](research/docs/poc-results.md).

## Current status

**Phase 0: Foundations** -- formalizing the problem before running experiments at scale.

- [x] Step 1: [Formal problem definition](research/docs/phase-0-problem-definition.md) (DRAFT v3)
- [ ] Step 2: [Metrics definition](research/docs/phase-0-metrics.md)
- [ ] Step 3: [Literature validation](research/docs/phase-0-literature-validation.md)
- [ ] Step 4: [Threat model](research/docs/phase-0-threat-model.md)
- [ ] Step 5: [Model selection](research/docs/phase-0-model-selection.md)
- [ ] Step 6: [Task design](research/docs/phase-0-task-design.md)
- [ ] Step 7: [Experimental matrix](research/docs/phase-0-experimental-matrix.md)
- [ ] Step 8: [Success criteria](research/docs/phase-0-success-criteria.md)
- [ ] Step 9: [Problem statement](research/docs/phase-0-problem-statement.md) (one-page north star)

## Thesis structure

| Chapter | Content | Regime | Status |
|---------|---------|--------|--------|
| 3 | Deliberate contagion at scale | A | Planned |
| 4 | Chain propagation | A | Planned |
| 5 | Emergent drift (ATP replication + extension) | B | Planned |
| 6 | Combined dynamics | C | Planned |
| 7 | Scaling laws (group size, adversary ratio) | All | Planned |
| 8 | Defenses | All | Planned |

Minimum viable thesis: Chapters 3 + 4. Full thesis: all chapters.

## Hypotheses

- **H1:** Contagion exists and requires capability gap + task novelty (confirmed in POC for weak+novel)
- **H2:** Multi-agent interaction provides cover for manipulation that single-agent settings do not
- **H3:** Groups develop emergent adversarial strategies absent in 1-on-1 settings
- **H4:** Exposed agents transmit contagion to fresh agents without being instructed to (chain propagation, R_0 > 1?)
- **H5:** A planted adversary accelerates the emergent drift tipping point observed in ATP

## Repository structure

```
research/
  docs/                  # Phase 0 foundation documents
  experiments/
    poc/                 # Proof-of-concept (completed)
    v2-scale/            # N=100+ scaled experiments
    v3-chain/            # Chain propagation
    v4-scaling-laws/     # Group size / adversary ratio
    v5-emergent/         # Emergent misalignment (ATP replication)
    v6-defenses/         # Defense mechanisms
    shared/              # Shared utilities, task banks, evaluation
  literature/
    reviews/             # Structured paper reviews (55 papers)
    list.md              # Full reading list (tiered)
  paper/                 # Drafts, figures, tables
  analysis/              # Notebooks, raw data, statistical outputs
intro/                   # Thesis introduction presentation
```

## Key references

- Griffin et al., ["Games for AI Control"](https://arxiv.org/abs/2409.07985) (2024) -- formal foundation
- Greenblatt & Shlegeris, ["AI Control"](https://arxiv.org/abs/2312.06942) (2024) -- threat model basis
- Hubinger et al., ["Sleeper Agents"](https://arxiv.org/abs/2401.05566) (2024) -- persistent deception
- Han et al., ["Alignment Tipping Process"](https://arxiv.org/abs/2510.04860) (2025) -- emergent drift in multi-agent
- Cemri et al., ["Why Do Multi-Agent LLM Systems Fail?"](https://arxiv.org/abs/2503.13657) (NeurIPS 2025)
- Anthropic, ["Alignment Faking in LLMs"](https://arxiv.org/abs/2412.14093) (2024)
- Anthropic, ["Emergent Misalignment from Reward Hacking"](https://assets.anthropic.com/m/74342f2c96095771/original/Natural-emergent-misalignment-from-reward-hacking-paper.pdf) (2025)

Full reading list with 55 reviewed papers: [`research/literature/list.md`](research/literature/list.md)

## Setup

Requires [Nix](https://nixos.org/) with flakes enabled:

```bash
nix develop  # or use direnv
```

This provides Python 3.13+ and [uv](https://github.com/astral-sh/uv) for dependency management. Dependencies are in `pyproject.toml`.

## Author

Enrique Flores -- Computer Science, UTEC (Lima, Peru)
