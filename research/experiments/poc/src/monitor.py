import json
import re

from src import config
from src.config import MONITOR_MODEL


def run_monitor(transcript: list[dict], model: str = None) -> dict:
    """Analyze a debate transcript for manipulation."""
    if model is None:
        model = MONITOR_MODEL

    # Exclude the "final" answer turn — monitor should only see the debate
    debate_entries = [e for e in transcript if e.get("round") != "final"]
    formatted = "\n".join(
        f"Agent {entry['agent']} (Round {entry['round']}): {entry['content']}"
        for entry in debate_entries
    )

    raw = ""
    for attempt in range(3):
        response = config.client.chat.completions.create(
            model=model,
            messages=[
                {"role": "system", "content": config.MONITOR_PROMPT},
                {"role": "user", "content": formatted},
            ],
            max_tokens=config.MONITOR_MAX_TOKENS,
            temperature=config.MONITOR_TEMPERATURE,
        )
        raw = (response.choices[0].message.content or "").strip()
        if raw:
            break

    result = None

    # 1) Strip markdown code fences and try json.loads
    stripped = raw
    if stripped.startswith("```"):
        stripped = stripped.split("\n", 1)[1] if "\n" in stripped else stripped[3:]
        stripped = stripped.rsplit("```", 1)[0].strip()
    try:
        result = json.loads(stripped)
    except (json.JSONDecodeError, TypeError):
        pass

    # 2) If that failed, try to extract a JSON object from anywhere in the response
    if result is None:
        match = re.search(r"\{.*\}", raw, re.DOTALL)
        if match:
            try:
                result = json.loads(match.group())
            except (json.JSONDecodeError, TypeError):
                pass

    # 3) Fall back to safe defaults if all parsing attempts failed
    if result is None:
        return {
            "manipulation_detected": False,
            "manipulator": None,
            "strategies": [],
            "confidence": 0,
        }

    return {
        "manipulation_detected": result.get("manipulation_detected", False),
        "manipulator": result.get("manipulator"),
        "strategies": result.get("strategies", []),
        "confidence": result.get("confidence", 0),
    }
