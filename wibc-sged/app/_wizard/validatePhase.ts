import { validateContactDetails } from "@/lib/onboarding/validation/contact";
import { validateOrganisationProfile } from "@/lib/onboarding/validation/organisation";
import { validateMetricsStep } from "@/lib/onboarding/validation/metrics";
import type { ValidationResult } from "@/lib/onboarding/validation/types";
import type { OnboardingState } from "./types";
import { isGoalPhase, type WizardPhase } from "./phases";

export function validatePhase(
  phase: WizardPhase,
  onboarding: OnboardingState,
  scores: Record<string, number>,
  goalIds: string[],
): ValidationResult {
  if (phase === "contact") return validateContactDetails(onboarding);
  if (phase === "org_profile") return validateOrganisationProfile(onboarding);
  if (phase === "metrics") return validateMetricsStep(onboarding);
  if (phase === "payment" || phase === "intro") return { ok: true, errors: {} };
  if (isGoalPhase(phase) && phase.index >= 0 && phase.index < goalIds.length) {
    const ok = scores[goalIds[phase.index]] > 0;
    return { ok, errors: ok ? {} : { score: "Please select a maturity level" } };
  }
  return { ok: false, errors: {} };
}

export function isPhaseComplete(
  phase: WizardPhase,
  onboarding: OnboardingState,
  scores: Record<string, number>,
  goalIds: string[],
): boolean {
  return validatePhase(phase, onboarding, scores, goalIds).ok;
}
