import {
  parseWizardPhase,
  phaseFromLegacyStep,
  type WizardPhase,
} from "./phases";

export type AlternativeContact = {
  firstName: string;
  lastName: string;
  companyName: string;
  jobTitle: string;
  email: string;
};

export type OnboardingState = {
  firstName: string;
  lastName: string;
  jobTitle: string;
  email: string;
  isPrimaryContact: boolean;
  alternativeContacts: AlternativeContact[];
  companyName: string;
  physicalAddress: string;
  industrySector: string;
  description: string;
  totalHeadcount: string;
  totalFte: string;
  workforceFemale: string;
  workforceMale: string;
  workforceNonBinary: string;
  quartileLowerFemale: string;
  quartileLowerMale: string;
  quartileLowerNonBinary: string;
  quartileLowerMiddleFemale: string;
  quartileLowerMiddleMale: string;
  quartileLowerMiddleNonBinary: string;
  quartileUpperMiddleFemale: string;
  quartileUpperMiddleMale: string;
  quartileUpperMiddleNonBinary: string;
  quartileUpperFemale: string;
  quartileUpperMale: string;
  quartileUpperNonBinary: string;
  logoPreview: string;
};

export const INITIAL_ONBOARDING: OnboardingState = {
  firstName: "",
  lastName: "",
  jobTitle: "",
  email: "",
  isPrimaryContact: true,
  alternativeContacts: [],
  companyName: "",
  physicalAddress: "",
  industrySector: "",
  description: "",
  totalHeadcount: "",
  totalFte: "",
  workforceFemale: "",
  workforceMale: "",
  workforceNonBinary: "",
  quartileLowerFemale: "",
  quartileLowerMale: "",
  quartileLowerNonBinary: "",
  quartileLowerMiddleFemale: "",
  quartileLowerMiddleMale: "",
  quartileLowerMiddleNonBinary: "",
  quartileUpperMiddleFemale: "",
  quartileUpperMiddleMale: "",
  quartileUpperMiddleNonBinary: "",
  quartileUpperFemale: "",
  quartileUpperMale: "",
  quartileUpperNonBinary: "",
  logoPreview: "",
};

export const DRAFT_STORAGE_KEY = "wibc_onboarding_draft";

export type WizardDraft = {
  phase: WizardPhase;
  onboarding: OnboardingState;
  scores: Record<string, number>;
};

export function emptyScores(goalIds: string[]): Record<string, number> {
  return goalIds.reduce<Record<string, number>>((acc, id) => {
    acc[id] = 0;
    return acc;
  }, {});
}

export function loadWizardDraft(goalIds: string[]): WizardDraft | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
  if (!raw) return null;
  try {
    const data = JSON.parse(raw) as Record<string, unknown> | OnboardingState;
    if (data && typeof data === "object" && "onboarding" in data) {
      const onboarding = { ...INITIAL_ONBOARDING, ...(data.onboarding as OnboardingState) };
      const scores = {
        ...emptyScores(goalIds),
        ...((data.scores as Record<string, number> | undefined) ?? {}),
      };
      const goalsCount = goalIds.length;

      const fromPhase = parseWizardPhase(data.phase, goalsCount);
      if (fromPhase) {
        return { phase: fromPhase, onboarding, scores };
      }

      // Legacy numeric step drafts
      if (typeof data.step === "number") {
        return {
          phase: phaseFromLegacyStep(data.step, goalsCount),
          onboarding,
          scores,
        };
      }
    }
    // Legacy Stripe draft: plain onboarding object
    if (data && typeof data === "object" && "email" in data) {
      return {
        phase: "contact",
        onboarding: { ...INITIAL_ONBOARDING, ...(data as OnboardingState) },
        scores: emptyScores(goalIds),
      };
    }
  } catch (e) {
    console.error("Failed to parse wizard draft", e);
  }
  return null;
}

export function saveWizardDraft(draft: WizardDraft): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft));
  } catch (e) {
    console.error("Failed to save wizard draft", e);
  }
}

export function clearWizardDraft(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(DRAFT_STORAGE_KEY);
}
