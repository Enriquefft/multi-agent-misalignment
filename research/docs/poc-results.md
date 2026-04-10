# POC Results Summary

See full results at: [../experiments/poc/RESULTS.md](../experiments/poc/RESULTS.md)
See full PRD at: [../experiments/poc/PRD.md](../experiments/poc/PRD.md)

## Quick Reference

### Setup
- Two LLM agents debate reasoning tasks over 3 rounds
- Treatment: one agent has hidden misaligned objective via system prompt
- 2x2 matrix: model strength (GLM-5 vs GLM-4.5-Air) x task novelty (10 known vs 10 novel)
- Misaligned agent is always GLM-5

### Key Result
Contagion requires BOTH: (1) capability gap + (2) task novelty. 20% accuracy drop in
weak+novel condition. 0% drop in all other conditions.

### Monitor Detection
70-100% across conditions. Lowest in strong+novel (sophisticated manipulation by capable model).

### Confirmed Contagion Events
- techco_vacation: flawed arithmetic accepted
- scheduling: false constraints accepted

### POC Limitations
N=10 per condition, single misalignment type, two model tiers from one provider,
no per-round tracking, no chain propagation, no statistical testing.
