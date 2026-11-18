"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { GOALS } from "@/lib/goals";
import { startStripeCheckout } from "@/lib/onboarding/start-stripe-checkout";
import { stashResultsSession, submitDiagnostic } from "@/lib/onboarding/submit-diagnostic";
import { isGoalPhase, isWaitlistBackground } from "./phases";
import { isPhaseComplete, validatePhase } from "./validatePhase";
import { useWizardDraft } from "./useWizardDraft";
import { useWizardNavigation } from "./useWizardNavigation";
import { useOnboardingForm } from "./useOnboardingForm";
import { ContactDetailsStep } from "./steps/ContactDetailsStep";
import { OrganisationProfileStep } from "./steps/OrganisationProfileStep";
import { MetricsLogoStep } from "./steps/MetricsLogoStep";
import { PaymentStep } from "./steps/PaymentStep";
import { IntroStep } from "./steps/IntroStep";
import { GoalStep } from "./steps/GoalStep";

const GOAL_IDS = GOALS.map(g => g.id);

export default function AssessmentWizard() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [isRedirectingToStripe, setIsRedirectingToStripe] = useState(false);
  const [showQuartileInfo, setShowQuartileInfo] = useState(false);

  const {
    phase,
    setPhase,
    onboarding,
    setOnboarding,
    scores,
    setScores,
    draftReady,
    persistDraft,
    clearDraft,
  } = useWizardDraft({
    goalIds: GOAL_IDS,
    pauseAutosave: isSubmitting,
  });

  const {
    direction,
    animPhase,
    animKey,
    canInteract,
    goNextPhase,
    goPrevPhase,
  } = useWizardNavigation({
    phase,
    setPhase,
    goalsCount: GOALS.length,
  });

  const {
    errors: onboardingErrors,
    setErrors: setOnboardingErrors,
    onChange: handleOnboardingChange,
    addAltContact,
    removeAltContact,
    onAltContactChange: handleAltContactChange,
    onLogoUpload: handleLogoUpload,
  } = useOnboardingForm(onboarding, setOnboarding);

  const handleStripeCheckout = async () => {
    setIsRedirectingToStripe(true);
    setSubmitError("");
    persistDraft();

    const result = await startStripeCheckout(onboarding.email);
    if (result.ok) {
      window.location.href = result.checkoutUrl;
      return;
    }
    setSubmitError(result.error);
    setIsRedirectingToStripe(false);
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setSubmitError("");
    try {
      const data = await submitDiagnostic(onboarding, scores);
      clearDraft();
      stashResultsSession(data, onboarding);
      router.push("/results");
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Submission failed";
      setSubmitError(message);
      setIsSubmitting(false);
    }
  };

  const handleNext = () => {
    if (!canInteract) return;

    if (phase === "contact" || phase === "org_profile" || phase === "metrics") {
      const { ok, errors } = validatePhase(phase, onboarding, scores, GOAL_IDS);
      setOnboardingErrors(errors);
      if (!ok) return;
      goNextPhase();
      return;
    }

    if (phase === "payment") {
      handleStripeCheckout();
      return;
    }

    const upcoming = goNextPhase();
    if (!upcoming && isGoalPhase(phase)) {
      handleSubmit();
    }
  };

  const handleScoreChange = (goalId: string, value: number) => {
    setScores(prev => ({ ...prev, [goalId]: value }));
  };

  const useWaitlistBg = isWaitlistBackground(phase);
  const isIntro = phase === "intro";
  const goalIndex = isGoalPhase(phase) ? phase.index : -1;

  if (!draftReady) {
    return (
      <div
        className="page-wrapper"
        style={{ minHeight: "calc(100vh - 73px)", backgroundColor: "#FFEDB8" }}
      />
    );
  }

  return (
    <div
      className={`page-wrapper ${isIntro ? "step-intro" : ""}`}
      style={{
        minHeight: "calc(100vh - 73px)",
        display: "flex",
        flexDirection: "column",
        ...(useWaitlistBg ? {
          backgroundImage: 'url("/background-waitlist.png")',
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "fixed"
        } : isIntro ? {
          backgroundImage: 'url("/background.png")',
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "fixed"
        } : {
          backgroundColor: "#FFEDB8"
        })
      }}
    >
      <div className="container" style={{ paddingTop: (isIntro || useWaitlistBg) ? "4rem" : "2.5rem", flex: 1 }}>
        <div
          key={animPhase === "exit" ? "exiting" : animKey}
          className={
            animPhase === "exit"
              ? (direction === "next" ? "step-exit-next" : "step-exit-prev")
              : (direction === "next" ? "step-enter-next" : "step-enter-prev")
          }
        >
          {phase === "contact" && (
            <ContactDetailsStep
              onboarding={onboarding}
              onboardingErrors={onboardingErrors}
              onChange={handleOnboardingChange}
              onAltContactChange={handleAltContactChange}
              onAddAltContact={addAltContact}
              onRemoveAltContact={removeAltContact}
              onNext={handleNext}
            />
          )}
          {phase === "org_profile" && (
            <OrganisationProfileStep
              onboarding={onboarding}
              onboardingErrors={onboardingErrors}
              onChange={handleOnboardingChange}
              onNext={handleNext}
              onBack={goPrevPhase}
            />
          )}
          {phase === "metrics" && (
            <MetricsLogoStep
              onboarding={onboarding}
              onboardingErrors={onboardingErrors}
              showQuartileInfo={showQuartileInfo}
              onToggleQuartileInfo={() => setShowQuartileInfo(v => !v)}
              onChange={handleOnboardingChange}
              onLogoUpload={handleLogoUpload}
              onNext={handleNext}
              onBack={goPrevPhase}
            />
          )}
          {phase === "payment" && (
            <PaymentStep
              submitError={submitError}
              isRedirectingToStripe={isRedirectingToStripe}
              onCheckout={handleStripeCheckout}
              onBack={goPrevPhase}
            />
          )}
          {isIntro && (
            <IntroStep onNext={handleNext} onBack={goPrevPhase} />
          )}
          {isGoalPhase(phase) && goalIndex >= 0 && goalIndex < GOALS.length && (
            <GoalStep
              goal={GOALS[goalIndex]}
              goalIndex={goalIndex}
              goalsCount={GOALS.length}
              currentScore={scores[GOALS[goalIndex].id]}
              submitError={submitError}
              isSubmitting={isSubmitting}
              canProceed={isPhaseComplete(phase, onboarding, scores, GOAL_IDS)}
              onScoreChange={handleScoreChange}
              onNext={handleNext}
              onBack={goPrevPhase}
            />
          )}
        </div>
      </div>
    </div>
  );
}
