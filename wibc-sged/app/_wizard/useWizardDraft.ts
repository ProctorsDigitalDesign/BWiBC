"use client";

import { useEffect, useState } from "react";
import {
  INITIAL_ONBOARDING,
  clearWizardDraft,
  emptyScores,
  loadWizardDraft,
  saveWizardDraft,
  type OnboardingState,
} from "./types";
import type { WizardPhase } from "./phases";

type UseWizardDraftArgs = {
  goalIds: string[];
  pauseAutosave?: boolean;
};

export function useWizardDraft({
  goalIds,
  pauseAutosave = false,
}: UseWizardDraftArgs) {
  const [phase, setPhase] = useState<WizardPhase>("contact");
  const [onboarding, setOnboarding] = useState<OnboardingState>(INITIAL_ONBOARDING);
  const [scores, setScores] = useState<Record<string, number>>(() => emptyScores(goalIds));
  const [draftReady, setDraftReady] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const returningFromCheckout = Boolean(params.get("session_id"));
    const draft = loadWizardDraft(goalIds);

    if (draft) {
      setOnboarding(draft.onboarding);
      setScores(draft.scores);
      setPhase(returningFromCheckout ? "intro" : draft.phase);
    } else if (returningFromCheckout) {
      setPhase("intro");
    }

    if (returningFromCheckout) {
      window.history.replaceState({}, document.title, window.location.pathname);
    }

    setDraftReady(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!draftReady || pauseAutosave) return;
    saveWizardDraft({ phase, onboarding, scores });
  }, [draftReady, phase, onboarding, scores, pauseAutosave]);

  const persistDraft = () => {
    saveWizardDraft({ phase, onboarding, scores });
  };

  return {
    phase,
    setPhase,
    onboarding,
    setOnboarding,
    scores,
    setScores,
    draftReady,
    persistDraft,
    clearDraft: clearWizardDraft,
  };
}
