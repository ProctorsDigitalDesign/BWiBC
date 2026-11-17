import { GOALS } from "@/lib/goals";

type ProgressBarProps = {
  /** Preferred: 0-based goal index */
  goalIndex?: number;
  /** Legacy wizard step (goals start at 5) — kept so older callers still work */
  step?: number;
};

export function ProgressBar({ goalIndex, step }: ProgressBarProps) {
  const resolvedIndex =
    goalIndex !== undefined
      ? goalIndex
      : step !== undefined && step >= 5
        ? step - 5
        : null;

  if (resolvedIndex === null) return null;

  const totalProgressSteps = GOALS.length;
  const pct = Math.round(((resolvedIndex + 1) / totalProgressSteps) * 100);
  return (
    <div className="progress-wrapper">
      <div className="progress-meta">
        <span className="progress-label">
          {resolvedIndex < GOALS.length ? `Goal ${resolvedIndex + 1} of ${GOALS.length}` : "Completed"}
        </span>
        <span className="progress-pct">{pct}% complete</span>
      </div>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
