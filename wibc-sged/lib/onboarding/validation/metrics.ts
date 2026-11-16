/**
 * Metrics & logo step (wizard step 2 / Step 1A) — single source of truth
 * for required vs optional fields.
 *
 * GPG workforce composition and pay quartile fields are optional.
 * Headcount and FTE remain required.
 */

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
  /** Presentation group — optional GPG block in the UI */
  group?: "gpg";
};

/** Field metadata used by validation and UI labelling. */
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

export type MetricsValidationResult = {
  ok: boolean;
  errors: Record<string, string>;
};

export function validateMetricsStep(data: MetricsStepValues): MetricsValidationResult {
  const errors: Record<string, string> = {};

  if (!data.totalHeadcount.trim()) {
    errors.totalHeadcount = "Total headcount is required";
  }
  if (!data.totalFte.trim()) {
    errors.totalFte = "Total FTE is required";
  }

  // GPG composition + quartile fields: intentionally optional (see METRICS_STEP_FIELDS)

  return {
    ok: Object.keys(errors).length === 0,
    errors,
  };
}

/** Same rules as validateMetricsStep — use for Next button enablement. */
export function isMetricsStepComplete(data: MetricsStepValues): boolean {
  return validateMetricsStep(data).ok;
}
