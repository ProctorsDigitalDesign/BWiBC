"use client";

import { useState, useEffect, type ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import { GOALS } from "@/lib/goals";
import { TOTAL_STEPS } from "./constants";
import {
  DRAFT_STORAGE_KEY,
  INITIAL_ONBOARDING,
  INITIAL_PAYMENT,
  type AlternativeContact,
  type OnboardingState,
} from "./types";
import { ProgressBar } from "./ProgressBar";
import { OtherTooltip } from "./OtherTooltip";
import { ContactDetailsStep } from "./steps/ContactDetailsStep";
import { OrganisationProfileStep } from "./steps/OrganisationProfileStep";
import { MetricsLogoStep } from "./steps/MetricsLogoStep";
import { PaymentStep } from "./steps/PaymentStep";
import { IntroStep } from "./steps/IntroStep";
import { GoalStep } from "./steps/GoalStep";

export default function AssessmentWizard() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const [animPhase, setAnimPhase] = useState<"enter" | "exit">("enter");
  const [animKey, setAnimKey] = useState(0);

  const [scores, setScores] = useState<Record<string, number>>(
    GOALS.reduce((acc, goal) => ({ ...acc, [goal.id]: 0 }), {})
  );

  const [onboarding, setOnboarding] = useState<OnboardingState>(INITIAL_ONBOARDING);
  const [onboardingErrors, setOnboardingErrors] = useState<Record<string, string>>({});

  const [paymentData] = useState(INITIAL_PAYMENT);
  const [, setPaymentErrors] = useState<Record<string, string>>({});
  const [isPaying] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [isRedirectingToStripe, setIsRedirectingToStripe] = useState(false);
  const [showQuartileInfo, setShowQuartileInfo] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (params.get("session_id")) {
        const savedDraft = localStorage.getItem(DRAFT_STORAGE_KEY);
        if (savedDraft) {
          try {
            setOnboarding(JSON.parse(savedDraft));
          } catch (e) {
            console.error("Failed to parse onboarding draft", e);
          }
        }
        window.history.replaceState({}, document.title, window.location.pathname);
        setStep(4);
        setAnimPhase("enter");
      }
    }
  }, []);

  const handleStripeCheckout = async () => {
    setIsRedirectingToStripe(true);
    setSubmitError("");

    localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(onboarding));

    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: onboarding.email }),
      });
      const data = await res.json();
      if (data.checkoutUrl) {
        window.location.href = data.checkoutUrl;
      } else {
        setSubmitError(data.error || "Failed to create checkout session");
        setIsRedirectingToStripe(false);
      }
    } catch (e) {
      setSubmitError("Network error. Please try again.");
      setIsRedirectingToStripe(false);
    }
  };

  const navigate = (newStep: number, dir: "next" | "prev") => {
    setDirection(dir);
    setAnimPhase("exit");
    setTimeout(() => {
      setStep(newStep);
      setAnimPhase("enter");
      setAnimKey(k => k + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 300);
  };

  const handleNext = () => {
    if (animPhase !== "enter") return;

    if (step === 0) {
      if (!validateContactDetails()) return;
      navigate(1, "next");
    } else if (step === 1) {
      if (!validateOrganisationProfile()) return;
      navigate(2, "next");
    } else if (step === 2) {
      if (!validateOrganisationMetrics()) return;
      navigate(3, "next");
    } else if (step === 3) {
      handleStripeCheckout();
    } else if (step === 4) {
      navigate(5, "next");
    } else if (step >= 5 && step < TOTAL_STEPS - 1) {
      navigate(step + 1, "next");
    } else if (step === TOTAL_STEPS - 1) {
      handleSubmit();
    }
  };

  const handlePrev = () => {
    if (step > 0 && animPhase === "enter") {
      navigate(step - 1, "prev");
    }
  };

  const handleScoreChange = (goalId: string, value: number) => {
    setScores(prev => ({ ...prev, [goalId]: value }));
  };

  const isCurrentStepValid = (): boolean => {
    if (step === 0) {
      return Boolean(onboarding.firstName && onboarding.lastName && onboarding.companyName && onboarding.jobTitle && onboarding.email);
    }
    if (step === 1) {
      return Boolean(onboarding.companyName && onboarding.physicalAddress && onboarding.industrySector && onboarding.description);
    }
    if (step === 2) {
      return Boolean(onboarding.totalHeadcount && onboarding.totalFte && onboarding.workforceFemale && onboarding.workforceMale);
    }
    if (step === 3) {
      return Boolean(paymentData.cardName && paymentData.cardNumber && paymentData.cardExpiry && paymentData.cardCvc);
    }
    if (step === 4) return true;
    const goalIndex = step - 5;
    if (goalIndex >= 0 && goalIndex < GOALS.length) {
      return scores[GOALS[goalIndex].id] > 0;
    }
    return false;
  };

  const handleOnboardingChange = (key: string, value: unknown) => {
    setOnboarding(prev => ({ ...prev, [key]: value }));
    if (onboardingErrors[key]) {
      setOnboardingErrors(prev => ({ ...prev, [key]: "" }));
    }
  };

  const addAltContact = () => {
    setOnboarding(prev => ({
      ...prev,
      alternativeContacts: [...prev.alternativeContacts, { firstName: "", lastName: "", companyName: "", jobTitle: "", email: "" }]
    }));
  };

  const removeAltContact = (index: number) => {
    setOnboarding(prev => ({
      ...prev,
      alternativeContacts: prev.alternativeContacts.filter((_, i) => i !== index)
    }));
  };

  const handleAltContactChange = (index: number, key: keyof AlternativeContact, value: string) => {
    setOnboarding(prev => {
      const contacts = [...prev.alternativeContacts];
      contacts[index] = { ...contacts[index], [key]: value };
      return { ...prev, alternativeContacts: contacts };
    });
  };

  const handleLogoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        handleOnboardingChange("logoPreview", reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const validateContactDetails = () => {
    const errs: Record<string, string> = {};
    if (!onboarding.firstName.trim()) errs.firstName = "First name is required";
    if (!onboarding.lastName.trim()) errs.lastName = "Last name is required";
    if (!onboarding.companyName.trim()) errs.companyName = "Company is required";
    if (!onboarding.jobTitle.trim()) errs.jobTitle = "Job title is required";
    if (!/\S+@\S+\.\S+/.test(onboarding.email.trim())) errs.email = "Valid email is required";
    setOnboardingErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateOrganisationProfile = () => {
    const errs: Record<string, string> = {};
    if (!onboarding.companyName.trim()) errs.companyName = "Organisation name is required";
    if (!onboarding.physicalAddress.trim()) errs.physicalAddress = "Physical address is required";
    if (!onboarding.industrySector) errs.industrySector = "Please select industry sector classification";
    if (!onboarding.description.trim()) errs.description = "Brief description is required";
    setOnboardingErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateOrganisationMetrics = () => {
    const errs: Record<string, string> = {};
    if (!onboarding.totalHeadcount) errs.totalHeadcount = "Total headcount is required";
    if (!onboarding.totalFte) errs.totalFte = "Total FTE is required";
    if (!onboarding.workforceFemale || !onboarding.workforceMale) {
      errs.composition = "Workforce female and male percentages are required";
    }
    setOnboardingErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validatePayment = () => {
    const errs: Record<string, string> = {};
    if (!paymentData.cardName.trim()) errs.cardName = "Cardholder name is required";
    if (paymentData.cardNumber.replace(/\s/g, "").length < 16) errs.cardNumber = "Valid 16-digit card number required";
    if (!/^\d{2}\/\d{2}$/.test(paymentData.cardExpiry)) errs.cardExpiry = "Expiry must be MM/YY";
    if (paymentData.cardCvc.replace(/\D/g, "").length < 3) errs.cardCvc = "CVC is required";
    setPaymentErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setSubmitError("");
    try {
      const headcountNum = parseInt(onboarding.totalHeadcount) || 0;
      let companySizeStr = "1–10";
      if (headcountNum > 250) companySizeStr = "251+";
      else if (headcountNum > 50) companySizeStr = "51–250";
      else if (headcountNum > 10) companySizeStr = "11–50";

      const res = await fetch("/api/diagnostic/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          company_name: onboarding.companyName,
          contact_name: `${onboarding.firstName} ${onboarding.lastName}`,
          contact_email: onboarding.email,
          company_size: companySizeStr,
          industry_sector: onboarding.industrySector,

          job_title: onboarding.jobTitle,
          is_primary_contact: onboarding.isPrimaryContact,
          alternative_contacts: onboarding.alternativeContacts,
          physical_address: onboarding.physicalAddress,
          description: onboarding.description,
          logo_url: onboarding.logoPreview,

          total_headcount: headcountNum,
          total_fte: parseFloat(onboarding.totalFte) || null,
          workforce_female: parseFloat(onboarding.workforceFemale) || null,
          workforce_male: parseFloat(onboarding.workforceMale) || null,
          workforce_non_binary: parseFloat(onboarding.workforceNonBinary) || null,

          quartile_lower_female: parseFloat(onboarding.quartileLowerFemale) || null,
          quartile_lower_male: parseFloat(onboarding.quartileLowerMale) || null,
          quartile_lower_non_binary: parseFloat(onboarding.quartileLowerNonBinary) || null,
          quartile_lower_middle_female: parseFloat(onboarding.quartileLowerMiddleFemale) || null,
          quartile_lower_middle_male: parseFloat(onboarding.quartileLowerMiddleMale) || null,
          quartile_lower_middle_non_binary: parseFloat(onboarding.quartileLowerMiddleNonBinary) || null,
          quartile_upper_middle_female: parseFloat(onboarding.quartileUpperMiddleFemale) || null,
          quartile_upper_middle_male: parseFloat(onboarding.quartileUpperMiddleMale) || null,
          quartile_upper_middle_non_binary: parseFloat(onboarding.quartileUpperMiddleNonBinary) || null,
          quartile_upper_female: parseFloat(onboarding.quartileUpperFemale) || null,
          quartile_upper_male: parseFloat(onboarding.quartileUpperMale) || null,
          quartile_upper_non_binary: parseFloat(onboarding.quartileUpperNonBinary) || null,

          scores
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Submission failed");
      sessionStorage.setItem("sged_result", JSON.stringify(data));
      sessionStorage.setItem("sged_profile", JSON.stringify({
        company_name: onboarding.companyName,
        contact_name: `${onboarding.firstName} ${onboarding.lastName}`,
        industry_sector: onboarding.industrySector,
        logo_preview: onboarding.logoPreview,
        workforce_female: onboarding.workforceFemale,
        workforce_male: onboarding.workforceMale,
        workforce_non_binary: onboarding.workforceNonBinary,
        quartile_lower_female: onboarding.quartileLowerFemale,
        quartile_lower_male: onboarding.quartileLowerMale,
        quartile_lower_middle_female: onboarding.quartileLowerMiddleFemale,
        quartile_lower_middle_male: onboarding.quartileLowerMiddleMale,
        quartile_upper_middle_female: onboarding.quartileUpperMiddleFemale,
        quartile_upper_middle_male: onboarding.quartileUpperMiddleMale,
        quartile_upper_female: onboarding.quartileUpperFemale,
        quartile_upper_male: onboarding.quartileUpperMale,
      }));
      router.push("/results");
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Submission failed";
      setSubmitError(message);
      setIsSubmitting(false);
    }
  };

  const useWaitlistBg = step >= 0 && step <= 3;
  const goalIndex = step - 5;

  return (
    <div
      className={`page-wrapper ${step === 4 ? "step-intro" : ""}`}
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
        } : step === 4 ? {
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
      <div className="container" style={{ paddingTop: (step === 4 || useWaitlistBg) ? "4rem" : "2.5rem", flex: 1 }}>
        <ProgressBar step={step} />
        <div
          key={animPhase === "exit" ? "exiting" : animKey}
          className={
            animPhase === "exit"
              ? (direction === "next" ? "step-exit-next" : "step-exit-prev")
              : (direction === "next" ? "step-enter-next" : "step-enter-prev")
          }
        >
          {step === 0 && (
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
          {step === 1 && (
            <OrganisationProfileStep
              onboarding={onboarding}
              onboardingErrors={onboardingErrors}
              onChange={handleOnboardingChange}
              onNext={handleNext}
              onBack={handlePrev}
            />
          )}
          {step === 2 && (
            <MetricsLogoStep
              onboarding={onboarding}
              onboardingErrors={onboardingErrors}
              showQuartileInfo={showQuartileInfo}
              onToggleQuartileInfo={() => setShowQuartileInfo(v => !v)}
              onChange={handleOnboardingChange}
              onLogoUpload={handleLogoUpload}
              onNext={handleNext}
              onBack={handlePrev}
            />
          )}
          {step === 3 && (
            <PaymentStep
              submitError={submitError}
              isPaying={isPaying}
              isRedirectingToStripe={isRedirectingToStripe}
              onCheckout={handleStripeCheckout}
              onBack={handlePrev}
            />
          )}
          {step === 4 && (
            <IntroStep onNext={handleNext} onBack={handlePrev} />
          )}
          {step >= 5 && step < TOTAL_STEPS && (
            <GoalStep
              goal={GOALS[goalIndex]}
              goalIndex={goalIndex}
              goalsCount={GOALS.length}
              currentScore={scores[GOALS[goalIndex].id]}
              submitError={submitError}
              isSubmitting={isSubmitting}
              canProceed={isCurrentStepValid()}
              onScoreChange={handleScoreChange}
              onNext={handleNext}
              onBack={handlePrev}
            />
          )}
        </div>
      </div>
      <OtherTooltip />
    </div>
  );
}
