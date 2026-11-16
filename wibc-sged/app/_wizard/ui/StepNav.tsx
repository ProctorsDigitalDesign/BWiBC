import type { CSSProperties, ReactNode } from "react";
import { CreditsFooter } from "../CreditsFooter";

export type StepNavProps = {
  onBack?: () => void;
  onNext?: () => void;
  backLabel?: string;
  nextLabel?: ReactNode;
  backDisabled?: boolean;
  nextDisabled?: boolean;
  /** Use submit for forms (e.g. payment) */
  nextType?: "button" | "submit";
  hideBack?: boolean;
  /** Spacer when no back button (contact step) */
  showBackSpacer?: boolean;
  justify?: CSSProperties["justifyContent"];
  gap?: string;
  style?: CSSProperties;
  showCredits?: boolean;
  nextStyle?: CSSProperties;
};

export function StepNav({
  onBack,
  onNext,
  backLabel = "Back",
  nextLabel = "Next",
  backDisabled = false,
  nextDisabled = false,
  nextType = "button",
  hideBack = false,
  showBackSpacer = false,
  justify,
  gap,
  style,
  showCredits = true,
  nextStyle,
}: StepNavProps) {
  return (
    <>
      <div
        className="form-nav"
        style={{
          marginTop: "1rem",
          justifyContent: justify,
          gap,
          ...style,
        }}
      >
        {hideBack && showBackSpacer ? <div /> : null}
        {!hideBack ? (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onBack}
            disabled={backDisabled}
          >
            {backLabel}
          </button>
        ) : null}
        <button
          type={nextType}
          className="btn btn-primary"
          onClick={nextType === "button" ? onNext : undefined}
          disabled={nextDisabled}
          style={nextStyle}
        >
          {nextLabel}
        </button>
      </div>
      {showCredits ? <CreditsFooter /> : null}
    </>
  );
}
