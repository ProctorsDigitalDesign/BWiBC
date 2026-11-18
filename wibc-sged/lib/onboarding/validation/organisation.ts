import type { ValidationResult } from "./types";

export type OrganisationProfileValues = {
  companyName: string;
  physicalAddress: string;
  industrySector: string;
  description: string;
};

export function validateOrganisationProfile(data: OrganisationProfileValues): ValidationResult {
  const errors: Record<string, string> = {};
  if (!data.companyName.trim()) errors.companyName = "Organisation name is required";
  if (!data.physicalAddress.trim()) errors.physicalAddress = "Physical address is required";
  if (!data.industrySector) errors.industrySector = "Please select industry sector classification";
  if (!data.description.trim()) errors.description = "Brief description is required";
  return { ok: Object.keys(errors).length === 0, errors };
}

export function isOrganisationProfileComplete(data: OrganisationProfileValues): boolean {
  return validateOrganisationProfile(data).ok;
}
