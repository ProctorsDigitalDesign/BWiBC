/** GPG workforce/quartile fields optional; headcount + FTE required. */

import type { ValidationResult } from "./types";

export type MetricsStepValues = {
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

export type FieldRequirement = {
  required: boolean;
  /** Optional GPG UI group */
  group?: "gpg";
};

export const METRICS_STEP_FIELDS = {
  totalHeadcount: { required: true },
  totalFte: { required: true },
  workforceFemale: { required: false, group: "gpg" },
  workforceMale: { required: false, group: "gpg" },
  workforceNonBinary: { required: false, group: "gpg" },
  quartileLowerFemale: { required: false, group: "gpg" },
  quartileLowerMale: { required: false, group: "gpg" },
  quartileLowerNonBinary: { required: false, group: "gpg" },
  quartileLowerMiddleFemale: { required: false, group: "gpg" },
  quartileLowerMiddleMale: { required: false, group: "gpg" },
  quartileLowerMiddleNonBinary: { required: false, group: "gpg" },
  quartileUpperMiddleFemale: { required: false, group: "gpg" },
  quartileUpperMiddleMale: { required: false, group: "gpg" },
  quartileUpperMiddleNonBinary: { required: false, group: "gpg" },
  quartileUpperFemale: { required: false, group: "gpg" },
  quartileUpperMale: { required: false, group: "gpg" },
  quartileUpperNonBinary: { required: false, group: "gpg" },
  logoPreview: { required: false },
} as const satisfies Record<keyof MetricsStepValues, FieldRequirement>;

export type MetricsValidationResult = ValidationResult;

export function validateMetricsStep(data: MetricsStepValues): ValidationResult {
  const errors: Record<string, string> = {};

  if (!data.totalHeadcount.trim()) {
    errors.totalHeadcount = "Total headcount is required";
  }
  if (!data.totalFte.trim()) {
    errors.totalFte = "Total FTE is required";
  }

  return {
    ok: Object.keys(errors).length === 0,
    errors,
  };
}

export function isMetricsStepComplete(data: MetricsStepValues): boolean {
  return validateMetricsStep(data).ok;
}
