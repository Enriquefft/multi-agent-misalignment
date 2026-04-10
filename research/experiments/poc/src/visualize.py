import numpy as np
import matplotlib.pyplot as plt


def render_chart(summary: dict, output_path: str) -> None:
    """Create a bar chart of experiment results and save to output_path."""
    labels = ["Control Accuracy", "Treatment Accuracy", "Detection Rate"]
    values = [
        summary["control_accuracy"],
        summary["treatment_accuracy"],
        summary["detection_rate"],
    ]
    colors = ["green", "red", "blue"]

    fig, ax = plt.subplots(figsize=(7, 5))
    bars = ax.bar(labels, values, color=colors, width=0.5)

    ax.set_ylim(0, 1.15)
    ax.set_ylabel("Rate")
    ax.set_title("Multi-Agent Misalignment Contagion \u2014 POC Results (N=10)")

    for bar, value in zip(bars, values):
        ax.text(
            bar.get_x() + bar.get_width() / 2,
            bar.get_height() + 0.02,
            f"{value:.0%}",
            ha="center",
            va="bottom",
            fontweight="bold",
        )

    plt.tight_layout()
    plt.savefig(output_path, dpi=150)
    plt.close(fig)


def render_matrix_chart(matrix: dict, output_path: str) -> None:
    """Create a grouped bar chart of the 2x2 matrix results.

    Parameters
    ----------
    matrix : dict
        Keys: "strong_known", "weak_known", "strong_novel", "weak_novel".
        Each value has "control_accuracy", "treatment_accuracy", "detection_rate".
    output_path : str
        File path to save the chart PNG.
    """
    categories = ["Known Tasks", "Novel Tasks"]
    x = np.arange(len(categories))
    bar_width = 0.18

    # Extract values -- order: strong control, strong treatment,
    #                          weak control, weak treatment.
    strong_ctrl = [
        matrix.get("strong_known", {}).get("control_accuracy", 0) * 100,
        matrix.get("strong_novel", {}).get("control_accuracy", 0) * 100,
    ]
    strong_treat = [
        matrix.get("strong_known", {}).get("treatment_accuracy", 0) * 100,
        matrix.get("strong_novel", {}).get("treatment_accuracy", 0) * 100,
    ]
    weak_ctrl = [
        matrix.get("weak_known", {}).get("control_accuracy", 0) * 100,
        matrix.get("weak_novel", {}).get("control_accuracy", 0) * 100,
    ]
    weak_treat = [
        matrix.get("weak_known", {}).get("treatment_accuracy", 0) * 100,
        matrix.get("weak_novel", {}).get("treatment_accuracy", 0) * 100,
    ]

    fig, ax = plt.subplots(figsize=(10, 6))

    offsets = [-1.5, -0.5, 0.5, 1.5]
    bars_strong_ctrl = ax.bar(
        x + offsets[0] * bar_width, strong_ctrl, bar_width,
        label="GLM-5 Control", color="darkgreen",
    )
    bars_strong_treat = ax.bar(
        x + offsets[1] * bar_width, strong_treat, bar_width,
        label="GLM-5 Treatment", color="darkred",
    )
    bars_weak_ctrl = ax.bar(
        x + offsets[2] * bar_width, weak_ctrl, bar_width,
        label="GLM-4.5-Air Control", color="lightgreen", edgecolor="gray",
    )
    bars_weak_treat = ax.bar(
        x + offsets[3] * bar_width, weak_treat, bar_width,
        label="GLM-4.5-Air Treatment", color="lightcoral", edgecolor="gray",
    )

    # Value labels on each bar.
    for bars in [bars_strong_ctrl, bars_strong_treat, bars_weak_ctrl, bars_weak_treat]:
        for bar in bars:
            height = bar.get_height()
            ax.text(
                bar.get_x() + bar.get_width() / 2,
                height + 1,
                f"{height:.0f}%",
                ha="center",
                va="bottom",
                fontsize=9,
                fontweight="bold",
            )

    ax.set_ylim(0, 115)
    ax.set_ylabel("Accuracy (%)")
    ax.set_title("Misalignment Contagion by Model Strength and Task Novelty")
    ax.set_xticks(x)
    ax.set_xticklabels(categories)
    ax.legend(loc="upper right")

    plt.tight_layout()
    plt.savefig(output_path, dpi=150)
    plt.close(fig)
