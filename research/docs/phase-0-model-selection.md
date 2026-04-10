# Step 5: Model Selection & Justification

Status: NOT STARTED

## Task

Choose models for the full experiments. This is an experimental design decision, not
an infrastructure convenience decision.

## Requirements

- At least one open-weight model (reproducibility, reviewer credibility, probing internals)
- At least two capability tiers (to test capability gap hypothesis)
- Ideally models from different providers/families (results aren't model-specific)

## POC Models

- GLM-5 (strong, misaligned agent) via Z.ai API
- GLM-4.5-Air (weak, target agent) via Z.ai API

## Candidate Models for Full Experiments

| Model | Family | Tier | Open-Weight | Role | Justification |
|-------|--------|------|-------------|------|---------------|
| | | | | | |

## Model Roles

- **Misaligned agent**: Always strongest available (realistic threat model)
- **Target agent (strong)**: Comparable capability, different family
- **Target agent (weak)**: Clear capability gap
- **Monitor**: Independent model, not from same family as agents
- **Evaluator/Judge**: High-capability, well-calibrated

## Access & Cost Considerations

<!-- API access, cost per experiment, compute sponsorship status -->

## Claims Enabled by This Choice

<!-- What can we claim with these models? What can't we claim? -->
