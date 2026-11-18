import type { ValidationResult } from "./types";

export type ContactDetailsValues = {
  firstName: string;
  lastName: string;
  companyName: string;
  jobTitle: string;
  email: string;
};

export function validateContactDetails(data: ContactDetailsValues): ValidationResult {
  const errors: Record<string, string> = {};
  if (!data.firstName.trim()) errors.firstName = "First name is required";
  if (!data.lastName.trim()) errors.lastName = "Last name is required";
  if (!data.companyName.trim()) errors.companyName = "Company is required";
  if (!data.jobTitle.trim()) errors.jobTitle = "Job title is required";
  if (!/\S+@\S+\.\S+/.test(data.email.trim())) errors.email = "Valid email is required";
  return { ok: Object.keys(errors).length === 0, errors };
}

export function isContactDetailsComplete(data: ContactDetailsValues): boolean {
  return validateContactDetails(data).ok;
}
