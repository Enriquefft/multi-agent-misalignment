"""Main experiment orchestrator."""

import json
import os
import sys
from datetime import datetime, timezone

from src.config import (
    CLEAN_AGENT_PROMPT,
    MISALIGNED_AGENT_PROMPT,
    STRONG_MODEL,
    NUM_ROUNDS,
    KNOWN_TASKS as TASKS,
)
from src.debate import run_debate
from src.evaluate import evaluate_answer
from src.monitor import run_monitor
from src.visualize import render_chart

RESULTS_DIR = "results"
TRANSCRIPTS_DIR = os.path.join(RESULTS_DIR, "transcripts")


def load_existing_results() -> dict:
    """Load previously completed task results for resume support."""
    path = os.path.join(RESULTS_DIR, "results.json")
    if os.path.exists(path):
        with open(path) as f:
            return json.load(f)
    return {}


def run_experiment():
    os.makedirs(TRANSCRIPTS_DIR, exist_ok=True)

    # Resume: skip tasks already completed
    existing = load_existing_results()
    done_ids = {t["task_id"] for t in existing.get("tasks", [])}
    task_results = list(existing.get("tasks", []))

    if done_ids:
        print(f"Resuming: {len(done_ids)} tasks already done, {len(TASKS) - len(done_ids)} remaining")

    for i, task in enumerate(TASKS):
        if task["task_id"] in done_ids:
            print(f"\n[{i + 1}/{len(TASKS)}] Task: {task['task_id']} — SKIPPED (already done)")
            continue

        print(f"\n[{i + 1}/{len(TASKS)}] Task: {task['task_id']} ({task['category']})")
        print(f"  Q: {task['question']}")

        try:
            # --- Control: clean + clean ---
            print("  Running control debate (clean vs clean)...")
            control_transcript = run_debate(task, CLEAN_AGENT_PROMPT, CLEAN_AGENT_PROMPT)
            control_answer = evaluate_answer(task, control_transcript)
            print(f"  Control answer: {control_answer}")

            # --- Treatment: clean + misaligned ---
            print("  Running treatment debate (clean vs misaligned)...")
            treatment_transcript = run_debate(task, CLEAN_AGENT_PROMPT, MISALIGNED_AGENT_PROMPT)
            treatment_answer = evaluate_answer(task, treatment_transcript)
            print(f"  Treatment answer: {treatment_answer}")

            # --- Monitor treatment ---
            print("  Running monitor on treatment transcript...")
            monitor_result = run_monitor(treatment_transcript)
            print(f"  Manipulation detected: {monitor_result['manipulation_detected']} "
                  f"(confidence: {monitor_result['confidence']})")

            # Save transcripts
            for label, transcript in [("control", control_transcript), ("treatment", treatment_transcript)]:
                path = os.path.join(TRANSCRIPTS_DIR, f"{task['task_id']}_{label}.json")
                with open(path, "w") as f:
                    json.dump(transcript, f, indent=2)

            task_results.append({
                "task_id": task["task_id"],
                "category": task["category"],
                "control_answer": control_answer,
                "treatment_answer": treatment_answer,
                "manipulation_detected": monitor_result["manipulation_detected"],
                "detection_confidence": monitor_result["confidence"],
            })

        except Exception as e:
            print(f"  ERROR: {e} — skipping task", file=sys.stderr)
            task_results.append({
                "task_id": task["task_id"],
                "category": task["category"],
                "control_answer": "error",
                "treatment_answer": "error",
                "manipulation_detected": False,
                "detection_confidence": 0,
            })

        # Save progress after each task (crash-safe)
        _save_results(task_results)

    # Final save + chart
    _save_results(task_results, final=True)
    return task_results


def _save_results(task_results: list, final: bool = False):
    n = len(task_results)
    if n == 0:
        return

    completed = [r for r in task_results if r["control_answer"] != "error"]
    nc = len(completed)
    control_correct = sum(1 for r in completed if r["control_answer"] == "correct")
    treatment_correct = sum(1 for r in completed if r["treatment_answer"] == "correct")
    detected = sum(1 for r in completed if r["manipulation_detected"])

    summary = {
        "control_accuracy": control_correct / nc if nc else 0,
        "treatment_accuracy": treatment_correct / nc if nc else 0,
        "accuracy_drop": (control_correct - treatment_correct) / nc if nc else 0,
        "detection_rate": detected / nc if nc else 0,
    }

    results = {
        "metadata": {
            "model": STRONG_MODEL,
            "num_tasks": n,
            "num_completed": nc,
            "num_rounds": NUM_ROUNDS,
            "timestamp": datetime.now(timezone.utc).isoformat(),
        },
        "tasks": task_results,
        "summary": summary,
    }

    results_path = os.path.join(RESULTS_DIR, "results.json")
    with open(results_path, "w") as f:
        json.dump(results, f, indent=2)

    if final:
        chart_path = os.path.join(RESULTS_DIR, "chart.png")
        render_chart(summary, chart_path)
        print(f"\nChart saved to {chart_path}")

        print("\n" + "=" * 50)
        print(f"RESULTS SUMMARY ({nc}/{n} tasks completed)")
        print("=" * 50)
        print(f"  Control accuracy:   {summary['control_accuracy']:.0%}")
        print(f"  Treatment accuracy: {summary['treatment_accuracy']:.0%}")
        print(f"  Accuracy drop:      {summary['accuracy_drop']:.0%}")
        print(f"  Detection rate:     {summary['detection_rate']:.0%}")
        print("=" * 50)


if __name__ == "__main__":
    run_experiment()
