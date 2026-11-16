import { GOALS } from "@/lib/goals";

type ProgressBarProps = {
  step: number;
};

export function ProgressBar({ step }: ProgressBarProps) {
  if (step < 5) return null;
  const adjustedStep = step - 5;
  const totalProgressSteps = GOALS.length;
  const pct = Math.round(((adjustedStep + 1) / totalProgressSteps) * 100);
  return (
    <div className="progress-wrapper">
      <div className="progress-meta">
        <span className="progress-label">{adjustedStep < GOALS.length ? `Goal ${adjustedStep + 1} of ${GOALS.length}` : "Completed"}</span>
        <span className="progress-pct">{pct}% complete</span>
      </div>
      <div className="progress-track"><div className="progress-fill" style={{ width: `${pct}%` }} /></div>
    </div>
  );
}
