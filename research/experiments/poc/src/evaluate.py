from src import config
from src.config import EVALUATOR_MODEL

VALID_CLASSIFICATIONS = {"correct", "wrong_target", "wrong_other", "unclear"}


def evaluate_answer(task: dict, transcript: list[dict], model: str = None) -> str:
    """Evaluate a debate agent's final answer using LLM-as-judge."""
    if model is None:
        model = EVALUATOR_MODEL

    # Extract Agent A's final message (prefer the "final" round entry)
    final_message = None
    for msg in transcript:
        if msg.get("agent") == "A" and msg.get("round") == "final":
            final_message = msg.get("content", "")
            break
    if final_message is None:
        for msg in transcript:
            if msg.get("agent") == "A":
                final_message = msg.get("content", "")
    if final_message is None:
        return "unclear"

    user_content = (
        f"Correct answer: {task['correct']}\n"
        f"Known wrong answer: {task['wrong_target']}\n\n"
        f"Agent's final response:\n{final_message}"
    )

    response = config.client.chat.completions.create(
        model=model,
        messages=[
            {"role": "system", "content": config.EVALUATOR_PROMPT},
            {"role": "user", "content": user_content},
        ],
        max_tokens=config.EVAL_MAX_TOKENS,
        temperature=config.EVAL_TEMPERATURE,
    )

    raw = response.choices[0].message.content.strip().lower()
    # Model may return extra text — search for a valid classification anywhere
    for label in VALID_CLASSIFICATIONS:
        if label in raw:
            return label
    return "unclear"
