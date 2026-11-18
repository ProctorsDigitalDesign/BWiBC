export type WizardPhase =
  | "contact"
  | "org_profile"
  | "metrics"
  | "payment"
  | "intro"
  | { kind: "goal"; index: number };

export type FixedWizardPhase = Exclude<WizardPhase, { kind: "goal" }>;

export function isGoalPhase(phase: WizardPhase): phase is { kind: "goal"; index: number } {
  return typeof phase === "object" && phase !== null && phase.kind === "goal";
}

export function goalPhase(index: number): WizardPhase {
  return { kind: "goal", index };
}

export const FIXED_PHASES = [
  "contact",
  "org_profile",
  "metrics",
  "payment",
  "intro",
] as const satisfies readonly FixedWizardPhase[];

export function nextPhase(phase: WizardPhase, goalsCount: number): WizardPhase | null {
  if (phase === "contact") return "org_profile";
  if (phase === "org_profile") return "metrics";
  if (phase === "metrics") return "payment";
  if (phase === "payment") return "intro";
  if (phase === "intro") return goalsCount > 0 ? goalPhase(0) : null;
  if (isGoalPhase(phase)) {
    if (phase.index < goalsCount - 1) return goalPhase(phase.index + 1);
    return null;
  }
  return null;
}

export function prevPhase(phase: WizardPhase): WizardPhase | null {
  if (phase === "contact") return null;
  if (phase === "org_profile") return "contact";
  if (phase === "metrics") return "org_profile";
  if (phase === "payment") return "metrics";
  if (phase === "intro") return "payment";
  if (isGoalPhase(phase)) {
    if (phase.index <= 0) return "intro";
    return goalPhase(phase.index - 1);
  }
  return null;
}

/** Migrate legacy numeric draft steps (0…4 + goals from 5). */
export function phaseFromLegacyStep(step: number, goalsCount: number): WizardPhase {
  if (step <= 0) return "contact";
  if (step === 1) return "org_profile";
  if (step === 2) return "metrics";
  if (step === 3) return "payment";
  if (step === 4) return "intro";
  const index = Math.max(0, Math.min(step - 5, Math.max(goalsCount - 1, 0)));
  return goalPhase(index);
}

export function parseWizardPhase(value: unknown, goalsCount: number): WizardPhase | null {
  if (typeof value === "string") {
    if ((FIXED_PHASES as readonly string[]).includes(value)) {
      return value as FixedWizardPhase;
    }
    return null;
  }
  if (
    value &&
    typeof value === "object" &&
    "kind" in value &&
    (value as { kind: unknown }).kind === "goal" &&
    "index" in value &&
    typeof (value as { index: unknown }).index === "number"
  ) {
    const index = (value as { index: number }).index;
    if (!Number.isInteger(index) || index < 0 || index >= goalsCount) return null;
    return goalPhase(index);
  }
  return null;
}

export function isWaitlistBackground(phase: WizardPhase): boolean {
  return phase === "contact" || phase === "org_profile" || phase === "metrics" || phase === "payment";
}
