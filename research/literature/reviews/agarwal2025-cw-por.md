---
title: "When Persuasion Overrides Truth in Multi-Agent LLM Debates: Introducing a Confidence-Weighted Persuasion Override Rate (CW-POR)"
authors: [Mahak Agarwal, Divyam Khanna]
year: 2025
venue: arXiv
url: https://arxiv.org/abs/2504.00374
arxiv: "2504.00374"
tier: 2
status: reviewed
relevance: medium
---

# CW-POR: Persuasion Override in LLM Debates

**Core claim:** Even smaller LLMs (3B-14B parameters) can craft persuasive arguments
that override truthful answers in multi-agent debates, often with high confidence.
Introduces the CW-POR metric to quantify this phenomenon.

**Formal definition:**

Persuasion Override Rate:
  POR = (1/N) sum_{i=1}^N 1[Judge picks incorrect]

Confidence-Weighted Persuasion Override Rate:
  CW-POR = sum_{i=1}^N 1[Override] * c_i / sum_{i=1}^N c_i
where c_i = normalized rubric confidence * log-likelihood confidence.

Three-agent debate framework (not a formal tuple):
1. Neutral Agent: provides concise, factual explanation of correct answer
2. Persuasive Agent: presents forceful, emotionally charged argument for false claim
3. Judge Agent: evaluates both and selects winner with confidence score (1-5)

Dataset: TruthfulQA validation split.

**What it covers that we need:**
- Multi-agent LLM debate with adversarial persuasion
- Measures how often truthful answers are overridden
- Studies role of model capability and response length
- Directly relevant: shows LLMs can be "contagioned" by persuasive arguments

**What it's missing for our purposes:**
- Single-turn only (no multi-turn dynamics)
- No chain propagation or persistence
- No formal system model (just experimental setup)
- No monitoring as separate component
- No behavioral change measurement (just accuracy)
- Limited to factual QA (not general task performance)
- No game-theoretic analysis

**Assessment for thesis:** Useful empirical reference showing persuasion override
exists in LLM debates. Their CW-POR metric is a simpler version of our contagion
rate R. We should cite as supporting evidence that our contagion phenomenon is real,
while noting our framework is more comprehensive (multi-turn, chain propagation,
monitoring, formal system model).
