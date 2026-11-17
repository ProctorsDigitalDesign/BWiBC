import { AlertCircle, Info, Loader2 } from "lucide-react";
import type { Goal } from "@/lib/goals";
import { CreditsFooter } from "../CreditsFooter";
import { ProgressBar } from "../ProgressBar";
import { StepNav } from "../ui";

const LEVEL_GUIDANCE_TITLE = "How to choose your level";
const LEVEL_GUIDANCE_BODY =
  "Select the tier that reflects your predominant, everyday organisational practice (approx. 80% alignment). You do not need to meet every single descriptor to qualify for a level.";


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
    <div className="goal-step">
      <div className="card">
        <div
          className="goal-header"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            borderBottom: "none",
            gap: "1.5rem",
          }}
        >
          <div>
            <div className="goal-badge">
              <span>
                Goal {goalIndex + 1} of {goalsCount}
              </span>
            </div>
            <h2 style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>{goal.title}</h2>
            <p
              className="goal-question"
              style={{
                fontSize: "1.125rem",
                fontStyle: "normal",
                color: "var(--color-text)",
                fontWeight: 500,
                margin: "0.75rem 0 0",
              }}
            >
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
              transformOrigin: "center",
            }}
          />
        </div>

        <div className="helper-banner" role="note">
          <Info size={16} aria-hidden="true" style={{ flexShrink: 0, marginTop: "0.15rem" }} />
          <div className="helper-banner-copy">
            <p className="helper-banner-title">{LEVEL_GUIDANCE_TITLE}</p>
            <p>{LEVEL_GUIDANCE_BODY}</p>
          </div>
        </div>

        <div className="scale-grid cols-1" role="group" aria-label={`Maturity options for ${goal.title}`}>
          {goal.levels.map((level) => {
            const isSelected = currentScore === level.value;
            const cleanLabel = (level.label.includes(":") ? level.label.split(":")[1].trim() : level.label)
              .replace(/^Level\s+\d+\s+\(([^)]+)\)$/i, "$1")
              .replace(/^Level\s+\d+\s+/i, "");
            const labelText = `Level ${level.value} (${cleanLabel})`;
            return (
              <button
                key={level.value}
                type="button"
                onClick={() => onScoreChange(goal.id, level.value)}
                aria-pressed={isSelected}
                className={`scale-button ${isSelected ? "selected" : ""}`}
              >
                <div className="scale-button-header">
                  <div className="scale-num">{level.value}</div>
                  <div className="scale-label-text">{labelText}</div>
                </div>
                <div className="scale-desc-text">{level.text}</div>
              </button>
            );
          })}
        </div>

        {submitError ? (
          <div className="error-banner" role="alert" style={{ marginTop: "2rem" }}>
            <AlertCircle size={16} aria-hidden="true" /> {submitError}
          </div>
        ) : null}
      </div>

      <div className="goal-step-sticky-nav">
        <StepNav
          onBack={onBack}
          onNext={onNext}
          backDisabled={isSubmitting}
          nextDisabled={!canProceed || isSubmitting}
          showCredits={false}
          middle={<ProgressBar goalIndex={goalIndex} />}
          nextLabel={
            isSubmitting ? (
              <>
                <Loader2 size={16} aria-hidden="true" style={{ animation: "spin 0.8s linear infinite" }} />
                Submitting...
              </>
            ) : isLastGoal ? (
              "Submit Diagnostic"
            ) : (
              "Next"
            )
          }
          style={{ marginTop: 0 }}
        />
      </div>
      <CreditsFooter />
    </div>
  );
}
