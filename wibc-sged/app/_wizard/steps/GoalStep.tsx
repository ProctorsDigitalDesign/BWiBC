import { AlertCircle, Loader2 } from "lucide-react";
import { CreditsFooter } from "../CreditsFooter";
import type { Goal } from "@/lib/goals";

type GoalStepProps = {
  goal: Goal;
  goalIndex: number;
  goalsCount: number;
  currentScore: number;
  submitError: string;
  isSubmitting: boolean;
  canProceed: boolean;
  onScoreChange: (goalId: string, value: number) => void;
  onNext: () => void;
  onBack: () => void;
};

export function GoalStep({
  goal,
  goalIndex,
  goalsCount,
  currentScore,
  submitError,
  isSubmitting,
  canProceed,
  onScoreChange,
  onNext,
  onBack,
}: GoalStepProps) {
  const isLastGoal = goalIndex === goalsCount - 1;
  const iconSources = ["/step-image.png", "/step2-icon.png", "/step3-icon.png"];
  const currentIcon = iconSources[goalIndex % iconSources.length];

  return (
    <div className="card">
            {/* Goal Header */}
            <div className="goal-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", borderBottom: "none", gap: "1.5rem" }}>
              <div>
                <div className="goal-badge">
                  <span>Goal {goalIndex + 1} of {goalsCount}</span>
                </div>
                <h2 style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>{goal.title}</h2>
                <p className="goal-question" style={{ fontSize: "1.125rem", fontStyle: "normal", color: "var(--color-text)", fontWeight: 500, margin: "0.75rem 0 0" }}>
                  {goal.question}
                </p>
              </div>
              <img
                src={currentIcon}
                alt=""
                style={{
                  width: "168px",
                  height: "auto",
                  flexShrink: 0,
                  transform: currentIcon.includes("step-image")
                    ? "scale(1.05)"
                    : currentIcon.includes("step2-icon")
                    ? "scale(0.88)"
                    : "scale(1.25)",
                  transformOrigin: "center"
                }}
              />
            </div>

            {/* Levels List */}
            <div className="scale-grid cols-1" role="group" aria-label={`Maturity options for ${goal.title}`}>
              {goal.levels.map((level) => {
                const isSelected = currentScore === level.value;
                const cleanLabel = (level.label.includes(':') ? level.label.split(':')[1].trim() : level.label)
                  .replace(/^Level\s+\d+\s+\(([^)]+)\)$/i, '$1')
                  .replace(/^Level\s+\d+\s+/i, '');
                const labelText = `Level ${level.value} (${cleanLabel})`;
                return (
                  <button
                    key={level.value}
                    type="button"
                    onClick={() => onScoreChange(goal.id, level.value)}
                    aria-pressed={isSelected}
                    className={`scale-button ${isSelected ? "selected" : ""}`}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.5rem" }}>
                      <div className="scale-num">{level.value}</div>
                      <div className="scale-label-text">{labelText}</div>
                    </div>
                    <div className="scale-desc-text">{level.text}</div>
                  </button>
                );
              })}
            </div>

            {submitError && (
              <div className="error-banner" role="alert" style={{ marginTop: "2rem" }}>
                <AlertCircle size={16} aria-hidden="true" /> {submitError}
              </div>
            )}

            {/* Navigation */}
            <div className="form-nav" style={{ marginTop: "2rem" }}>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onBack}
                disabled={isSubmitting}
              >
                Back
              </button>

              <button
                type="button"
                className="btn btn-primary"
                onClick={onNext}
                disabled={!canProceed || isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={16} aria-hidden="true" style={{ animation: "spin 0.8s linear infinite" }} />
                    Submitting...
                  </>
                ) : isLastGoal ? (
                  "Submit Diagnostic"
                ) : (
                  "Next"
                )}
              </button>
            </div>
            <CreditsFooter />
          </div>
  );
}
