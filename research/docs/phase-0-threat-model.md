# Step 4: Threat Model

Status: NOT STARTED

## Task

Define the adversary precisely. This determines the entire experimental design.

## Questions to Answer

- Who is the adversary?
- What can they control? (system prompt? weights? training data? communication channel?)
- What is the adversary's goal? (degrade accuracy? extract information? persist undetected?)
- What does the defender know?
- What types of misalignment are in scope?

## Misalignment Types In Scope

- [ ] Instructed misalignment (prompt-based, as in POC)
- [ ] Emergent misalignment (from reward hacking, following Anthropic 2025)
- [ ] Fine-tuned misalignment (sleeper agents style)
- [ ] Define boundary: what's OUT of scope and why

## Adversary Model

<!-- Define formally -->

### Adversary capabilities

<!-- What the adversary can control -->

### Adversary objectives

<!-- What the adversary is trying to achieve -->

### Defender model

<!-- What the defender knows, what tools they have -->

## Scope Boundary

<!-- What types of misalignment are explicitly out of scope and why -->
