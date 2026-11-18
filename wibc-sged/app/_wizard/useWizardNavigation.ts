"use client";

import { useState } from "react";
import { nextPhase, prevPhase, type WizardPhase } from "./phases";

const TRANSITION_MS = 300;

type UseWizardNavigationArgs = {
  phase: WizardPhase;
  setPhase: (phase: WizardPhase) => void;
  goalsCount: number;
};

export function useWizardNavigation({
  phase,
  setPhase,
  goalsCount,
}: UseWizardNavigationArgs) {
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const [animPhase, setAnimPhase] = useState<"enter" | "exit">("enter");
  const [animKey, setAnimKey] = useState(0);

  const canInteract = animPhase === "enter";

  const navigate = (newPhase: WizardPhase, dir: "next" | "prev") => {
    setDirection(dir);
    setAnimPhase("exit");
    setTimeout(() => {
      setPhase(newPhase);
      setAnimPhase("enter");
      setAnimKey(k => k + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, TRANSITION_MS);
  };

  const goNextPhase = (): WizardPhase | null => {
    const upcoming = nextPhase(phase, goalsCount);
    if (upcoming) navigate(upcoming, "next");
    return upcoming;
  };

  const goPrevPhase = () => {
    if (!canInteract) return;
    const previous = prevPhase(phase);
    if (previous) navigate(previous, "prev");
  };

  return {
    direction,
    animPhase,
    animKey,
    canInteract,
    navigate,
    goNextPhase,
    goPrevPhase,
  };
}
