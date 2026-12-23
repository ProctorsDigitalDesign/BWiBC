import type { GoalScores } from "@/lib/scoring";
import type { DiagnosticSubmitPayload } from "./diagnostic-payload";

type OnboardingForSubmit = {
  firstName: string;
  lastName: string;
  email: string;
  companyName: string;
  industrySector: string;
  jobTitle: string;
  isPrimaryContact: boolean;
  alternativeContacts: unknown;
  physicalAddress: string;
  description: string;
  logoPreview: string;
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
};

function companySizeFromHeadcount(headcount: number): string {
  if (headcount > 250) return "251+";
  if (headcount > 50) return "51–250";
  if (headcount > 10) return "11–50";
  return "1–10";
}

function parseOptionalFloat(value: string): number | null {
  const n = parseFloat(value);
  return Number.isFinite(n) ? n : null;
}

export function buildSubmitPayload(
  onboarding: OnboardingForSubmit,
  scores: Record<string, number>,
): DiagnosticSubmitPayload {
  const headcountNum = parseInt(onboarding.totalHeadcount, 10) || 0;

  return {
    company_name: onboarding.companyName,
    contact_name: `${onboarding.firstName} ${onboarding.lastName}`,
    contact_email: onboarding.email,
    company_size: companySizeFromHeadcount(headcountNum),
    industry_sector: onboarding.industrySector,

    job_title: onboarding.jobTitle,
    is_primary_contact: onboarding.isPrimaryContact,
    alternative_contacts: onboarding.alternativeContacts,
    physical_address: onboarding.physicalAddress,
    description: onboarding.description,
    logo_url: onboarding.logoPreview,

    total_headcount: headcountNum,
    total_fte: parseOptionalFloat(onboarding.totalFte),
    workforce_female: parseOptionalFloat(onboarding.workforceFemale),
    workforce_male: parseOptionalFloat(onboarding.workforceMale),
    workforce_non_binary: parseOptionalFloat(onboarding.workforceNonBinary),

    quartile_lower_female: parseOptionalFloat(onboarding.quartileLowerFemale),
    quartile_lower_male: parseOptionalFloat(onboarding.quartileLowerMale),
    quartile_lower_non_binary: parseOptionalFloat(onboarding.quartileLowerNonBinary),
    quartile_lower_middle_female: parseOptionalFloat(onboarding.quartileLowerMiddleFemale),
    quartile_lower_middle_male: parseOptionalFloat(onboarding.quartileLowerMiddleMale),
    quartile_lower_middle_non_binary: parseOptionalFloat(onboarding.quartileLowerMiddleNonBinary),
    quartile_upper_middle_female: parseOptionalFloat(onboarding.quartileUpperMiddleFemale),
    quartile_upper_middle_male: parseOptionalFloat(onboarding.quartileUpperMiddleMale),
    quartile_upper_middle_non_binary: parseOptionalFloat(onboarding.quartileUpperMiddleNonBinary),
    quartile_upper_female: parseOptionalFloat(onboarding.quartileUpperFemale),
    quartile_upper_male: parseOptionalFloat(onboarding.quartileUpperMale),
    quartile_upper_non_binary: parseOptionalFloat(onboarding.quartileUpperNonBinary),

    scores: scores as unknown as GoalScores,
  };
}

export function buildResultsProfile(onboarding: OnboardingForSubmit) {
  return {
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
  };
}
