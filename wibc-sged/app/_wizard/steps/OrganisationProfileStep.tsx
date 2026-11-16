import type { OnboardingState } from "../types";
import { SelectField, StepCard, StepNav, TextField } from "../ui";

const INDUSTRY_OPTIONS = [
  { value: "Professional Services", label: "Professional Services" },
  { value: "Tech", label: "Tech / Information & Communication" },
  { value: "Manufacturing", label: "Manufacturing & Engineering" },
  { value: "Healthcare", label: "Healthcare & Life Sciences" },
  { value: "Education", label: "Education & Academies" },
  { value: "Construction", label: "Construction & Real Estate" },
  { value: "Finance", label: "Financial & Insurance Services" },
  { value: "Retail", label: "Retail & Consumer Goods" },
  { value: "Public Sector", label: "Public Sector & Government" },
  { value: "Other", label: "Other Services" },
];

type OrganisationProfileStepProps = {
  onboarding: OnboardingState;
  onboardingErrors: Record<string, string>;
  onChange: (key: string, value: unknown) => void;
  onNext: () => void;
  onBack: () => void;
};

export function OrganisationProfileStep({
  onboarding,
  onboardingErrors,
  onChange,
  onNext,
  onBack,
}: OrganisationProfileStepProps) {
  return (
    <StepCard
      title="Organisation profile"
      subtitle="Please provide your organisation details."
    >
      <TextField
        id="companyName"
        label="Name of Business / Organisation"
        value={onboarding.companyName}
        onChange={(v) => onChange("companyName", v)}
        error={onboardingErrors.companyName}
        placeholder="e.g. Bristol Tech Solutions"
      />

      <TextField
        id="physicalAddress"
        label="Physical Business Address (Headquarters / Regional Office)"
        value={onboarding.physicalAddress}
        onChange={(v) => onChange("physicalAddress", v)}
        error={onboardingErrors.physicalAddress}
        placeholder="e.g. 10 Temple Way, Bristol, BS2 0BY"
      />

      <div className="form-grid-2">
        <SelectField
          id="industrySector"
          label="Sector / Industry Classification"
          value={onboarding.industrySector}
          onChange={(v) => onChange("industrySector", v)}
          error={onboardingErrors.industrySector}
          placeholder="Select industry classification..."
          options={INDUSTRY_OPTIONS}
        />
        <TextField
          id="description"
          label="Products & Services Description"
          value={onboarding.description}
          onChange={(v) => onChange("description", v)}
          error={onboardingErrors.description}
          placeholder="e.g. Software products, consulting..."
        />
      </div>

      <StepNav onBack={onBack} onNext={onNext} />
    </StepCard>
  );
}
