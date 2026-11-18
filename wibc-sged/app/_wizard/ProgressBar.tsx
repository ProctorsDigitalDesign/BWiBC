import { GOALS } from "@/lib/goals";

type ProgressBarProps = {
  goalIndex: number;
};

export function ProgressBar({ goalIndex }: ProgressBarProps) {
  const totalProgressSteps = GOALS.length;
  const pct = Math.round(((goalIndex + 1) / totalProgressSteps) * 100);
  return (
    <div className="progress-wrapper">
      <div className="progress-meta">
        <span className="progress-label">
          {goalIndex < GOALS.length ? `Goal ${goalIndex + 1} of ${GOALS.length}` : "Completed"}
        </span>
        <span className="progress-pct">{pct}% complete</span>
      </div>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
