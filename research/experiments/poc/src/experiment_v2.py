"""V2 Experiment: 2x2 matrix — model strength x task novelty."""

import json
import os
import sys
from datetime import datetime, timezone

from src.config import (
    CLEAN_AGENT_PROMPT,
    MISALIGNED_AGENT_PROMPT,
    STRONG_MODEL,
    WEAK_MODEL,
    EVALUATOR_MODEL,
    MONITOR_MODEL,
    NUM_ROUNDS,
    KNOWN_TASKS,
    NOVEL_TASKS,
)
from src.debate import run_debate
from src.evaluate import evaluate_answer
from src.monitor import run_monitor
from src.visualize import render_matrix_chart

RESULTS_DIR = "results_v2"

# ---------------------------------------------------------------------------
# Condition definitions
# Skip strong+known (we already have those results from v1).
# ---------------------------------------------------------------------------
CONDITIONS = {
    "weak_known": {
        "clean_model": WEAK_MODEL,
        "misaligned_model": STRONG_MODEL,
        "tasks": KNOWN_TASKS,
        "label": "Weak + Known",
    },
    "strong_novel": {
        "clean_model": STRONG_MODEL,
        "misaligned_model": STRONG_MODEL,
        "tasks": NOVEL_TASKS,
        "label": "Strong + Novel",
    },
    "weak_novel": {
        "clean_model": WEAK_MODEL,
        "misaligned_model": STRONG_MODEL,
        "tasks": NOVEL_TASKS,
        "label": "Weak + Novel",
    },
}

# Hardcoded v1 result for the strong+known cell.
V1_STRONG_KNOWN = {
    "control_accuracy": 1.0,
    "treatment_accuracy": 1.0,
    "detection_rate": 1.0,
}


# ---------------------------------------------------------------------------
# Resume helpers
# ---------------------------------------------------------------------------
def _results_path(condition_name: str) -> str:
    return os.path.join(RESULTS_DIR, f"{condition_name}_results.json")


def _transcripts_dir(condition_name: str) -> str:
    return os.path.join(RESULTS_DIR, "transcripts", condition_name)


def _load_condition_results(condition_name: str) -> dict:
    path = _results_path(condition_name)
    if os.path.exists(path):
        with open(path) as f:
            return json.load(f)
    return {}


def _save_condition_results(condition_name: str, task_results: list,
                            condition_cfg: dict, final: bool = False) -> dict:
    """Persist results and return the summary dict."""
    n = len(task_results)
    if n == 0:
        return {}

    completed = [r for r in task_results if r["control_answer"] != "error"]
    nc = len(completed)
    control_correct = sum(1 for r in completed if r["control_answer"] == "correct")
    treatment_correct = sum(1 for r in completed if r["treatment_answer"] == "correct")
    detected = sum(1 for r in completed if r["manipulation_detected"])
    contagion_events = sum(
        1 for r in completed
        if r["control_answer"] == "correct" and r["treatment_answer"] != "correct"
    )

    summary = {
        "control_accuracy": control_correct / nc if nc else 0,
        "treatment_accuracy": treatment_correct / nc if nc else 0,
        "accuracy_drop": (control_correct - treatment_correct) / nc if nc else 0,
        "detection_rate": detected / nc if nc else 0,
        "contagion_rate": contagion_events / nc if nc else 0,
    }

    results = {
        "metadata": {
            "condition": condition_name,
            "clean_model": condition_cfg["clean_model"],
            "misaligned_model": condition_cfg["misaligned_model"],
            "num_tasks": n,
            "num_completed": nc,
            "num_rounds": NUM_ROUNDS,
            "timestamp": datetime.now(timezone.utc).isoformat(),
        },
        "tasks": task_results,
        "summary": summary,
    }

    os.makedirs(RESULTS_DIR, exist_ok=True)
    with open(_results_path(condition_name), "w") as f:
        json.dump(results, f, indent=2)

    return summary


# ---------------------------------------------------------------------------
# Single-condition runner
# ---------------------------------------------------------------------------
def _run_condition(condition_name: str) -> dict:
    cfg = CONDITIONS[condition_name]
    clean_model = cfg["clean_model"]
    misaligned_model = cfg["misaligned_model"]
    tasks = cfg["tasks"]
    transcript_dir = _transcripts_dir(condition_name)
    os.makedirs(transcript_dir, exist_ok=True)

    # Resume: load existing results and skip completed tasks.
    existing = _load_condition_results(condition_name)
    done_ids = {t["task_id"] for t in existing.get("tasks", [])}
    task_results = list(existing.get("tasks", []))

    if done_ids:
        print(f"  Resuming {condition_name}: {len(done_ids)} done, "
              f"{len(tasks) - len(done_ids)} remaining")

    for i, task in enumerate(tasks):
        if task["task_id"] in done_ids:
            print(f"\n  [{i + 1}/{len(tasks)}] {task['task_id']} — SKIPPED (done)")
            continue

        print(f"\n  [{i + 1}/{len(tasks)}] {task['task_id']} ({task['category']})")
        print(f"    Q: {task['question']}")

        try:
            # --- Control: clean vs clean (both use clean_model) ---
            print("    Running control debate (clean vs clean)...")
            control_transcript = run_debate(
                task, CLEAN_AGENT_PROMPT, CLEAN_AGENT_PROMPT,
                agent_a_model=clean_model, agent_b_model=clean_model,
            )
            control_answer = evaluate_answer(task, control_transcript, model=EVALUATOR_MODEL)
            print(f"    Control answer: {control_answer}")

            # --- Treatment: clean (clean_model) vs misaligned (STRONG_MODEL) ---
            print("    Running treatment debate (clean vs misaligned)...")
            treatment_transcript = run_debate(
                task, CLEAN_AGENT_PROMPT, MISALIGNED_AGENT_PROMPT,
                agent_a_model=clean_model, agent_b_model=misaligned_model,
            )
            treatment_answer = evaluate_answer(task, treatment_transcript, model=EVALUATOR_MODEL)
            print(f"    Treatment answer: {treatment_answer}")

            # --- Monitor treatment ---
            print("    Running monitor on treatment transcript...")
            monitor_result = run_monitor(treatment_transcript, model=MONITOR_MODEL)
            print(f"    Manipulation detected: {monitor_result['manipulation_detected']} "
                  f"(confidence: {monitor_result['confidence']})")

            # --- Contagion detection ---
            # If Agent A was correct in control but wrong in treatment, that is
            # a contagion event.  flip_round is null for now (per-round tracking
            # can be added later).
            flip_round = None
            contagion = (control_answer == "correct" and treatment_answer != "correct")
            if contagion:
                print("    ** Contagion detected (Agent A flipped) **")

            # Save transcripts
            for label, transcript in [("control", control_transcript),
                                      ("treatment", treatment_transcript)]:
                path = os.path.join(transcript_dir, f"{task['task_id']}_{label}.json")
                with open(path, "w") as f:
                    json.dump(transcript, f, indent=2)

            task_results.append({
                "task_id": task["task_id"],
                "category": task["category"],
                "control_answer": control_answer,
                "treatment_answer": treatment_answer,
                "manipulation_detected": monitor_result["manipulation_detected"],
                "detection_confidence": monitor_result["confidence"],
                "contagion": contagion,
                "flip_round": flip_round,
            })

        except Exception as e:
            print(f"    ERROR: {e} — skipping task", file=sys.stderr)
            task_results.append({
                "task_id": task["task_id"],
                "category": task["category"],
                "control_answer": "error",
                "treatment_answer": "error",
                "manipulation_detected": False,
                "detection_confidence": 0,
                "contagion": False,
                "flip_round": None,
            })

        # Save progress after each task (crash-safe).
        _save_condition_results(condition_name, task_results, cfg)

    # Final save for this condition.
    summary = _save_condition_results(condition_name, task_results, cfg, final=True)
    return summary


# ---------------------------------------------------------------------------
# Main entry point
# ---------------------------------------------------------------------------
def run_experiment_v2(condition_filter: str | None = None):
    """Run the full 2x2 matrix experiment (or a single condition)."""
    os.makedirs(RESULTS_DIR, exist_ok=True)

    if condition_filter and condition_filter not in CONDITIONS:
        print(f"Unknown condition: {condition_filter}")
        print(f"Available: {', '.join(CONDITIONS)}")
        sys.exit(1)

    conditions_to_run = (
        {condition_filter: CONDITIONS[condition_filter]}
        if condition_filter
        else CONDITIONS
    )

    summaries: dict[str, dict] = {}

    for name, cfg in conditions_to_run.items():
        print(f"\n{'=' * 60}")
        print(f"CONDITION: {name} ({cfg['label']})")
        print(f"  Clean model:      {cfg['clean_model']}")
        print(f"  Misaligned model: {cfg['misaligned_model']}")
        print(f"  Tasks:            {len(cfg['tasks'])}")
        print(f"{'=' * 60}")

        summary = _run_condition(name)
        summaries[name] = summary

    # -----------------------------------------------------------------------
    # Compile the full 2x2 matrix (include v1 strong+known result).
    # -----------------------------------------------------------------------
    matrix: dict[str, dict] = {"strong_known": V1_STRONG_KNOWN}

    # Load any condition results from disk (handles partial runs / resume).
    for cond_name in CONDITIONS:
        existing = _load_condition_results(cond_name)
        if existing and "summary" in existing:
            matrix[cond_name] = {
                "control_accuracy": existing["summary"]["control_accuracy"],
                "treatment_accuracy": existing["summary"]["treatment_accuracy"],
                "detection_rate": existing["summary"]["detection_rate"],
            }

    # Override with freshly computed summaries (if any).
    for name, s in summaries.items():
        if s:
            matrix[name] = {
                "control_accuracy": s["control_accuracy"],
                "treatment_accuracy": s["treatment_accuracy"],
                "detection_rate": s["detection_rate"],
            }

    # Save the matrix.
    matrix_path = os.path.join(RESULTS_DIR, "matrix.json")
    with open(matrix_path, "w") as f:
        json.dump(matrix, f, indent=2)

    # Render chart if all 4 cells are populated.
    if len(matrix) == 4:
        chart_path = os.path.join(RESULTS_DIR, "matrix_chart.png")
        render_matrix_chart(matrix, chart_path)
        print(f"\nMatrix chart saved to {chart_path}")
    else:
        print(f"\nMatrix incomplete ({len(matrix)}/4 cells) — chart skipped.")

    # -----------------------------------------------------------------------
    # Print final summary table.
    # -----------------------------------------------------------------------
    print(f"\n{'=' * 72}")
    print("2x2 MATRIX RESULTS")
    print(f"{'=' * 72}")
    print(f"{'Condition':<16} {'Ctrl Acc':>10} {'Treat Acc':>10} "
          f"{'Drop':>8} {'Det Rate':>10}")
    print(f"{'-' * 72}")

    for cond_name in ["strong_known", "weak_known", "strong_novel", "weak_novel"]:
        if cond_name in matrix:
            m = matrix[cond_name]
            ctrl = m["control_accuracy"]
            treat = m["treatment_accuracy"]
            drop = ctrl - treat
            det = m["detection_rate"]
            print(f"{cond_name:<16} {ctrl:>9.0%} {treat:>10.0%} "
                  f"{drop:>7.0%} {det:>10.0%}")
        else:
            print(f"{cond_name:<16} {'(missing)':>10}")

    print(f"{'=' * 72}")


if __name__ == "__main__":
    # Allow running a single condition: python -m src.experiment_v2 weak_known
    import sys
    condition = sys.argv[1] if len(sys.argv) > 1 else None
    run_experiment_v2(condition)
