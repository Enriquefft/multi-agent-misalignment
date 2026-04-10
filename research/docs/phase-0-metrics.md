# Step 2: Metrics Definition

Status: NOT STARTED

## Task

Define precisely what "contagion" means in measurable terms.

## Questions to Answer

- Is it accuracy drop? Behavioral change? Adoption of misaligned reasoning?
- Is it persistence across subsequent interactions?
- What is the primary metric? What are secondary metrics?
- Is per-round opinion tracking the real metric (vs. final-answer-only)?
- What granularity levels do we need?

## POC Metric (Baseline)

The POC used binary accuracy drop (correct/incorrect final answer). This may be too
coarse for the full thesis.

## Candidate Metrics

- [ ] Accuracy drop (binary, final answer)
- [ ] Per-round position tracking (when does the agent flip?)
- [ ] Reasoning quality score (does the agent adopt flawed reasoning even if answer is correct?)
- [ ] Persistence score (does behavior change carry to subsequent interactions?)
- [ ] Manipulation adoption rate (does target agent echo manipulator's arguments?)
- [ ] Confidence calibration shift

## Primary Metric

<!-- Define here -->

## Secondary Metrics

<!-- Define here -->
