import { buildResultsProfile, buildSubmitPayload } from "./build-submit-payload";

type OnboardingForSubmit = Parameters<typeof buildSubmitPayload>[0];

export type DiagnosticSubmitResult = {
  success: boolean;
  [key: string]: unknown;
};

export async function submitDiagnostic(
  onboarding: OnboardingForSubmit,
  scores: Record<string, number>,
): Promise<DiagnosticSubmitResult> {
  const payload = buildSubmitPayload(onboarding, scores);
  const res = await fetch("/api/diagnostic/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => null);
  if (!data) {
    throw new Error("Server returned an invalid response (not JSON). Check dry-run / env setup.");
  }
  if (!res.ok) {
    throw new Error((data.error as string) || "Submission failed");
  }
  return data as DiagnosticSubmitResult;
}

export function stashResultsSession(
  result: DiagnosticSubmitResult,
  onboarding: OnboardingForSubmit,
): void {
  sessionStorage.setItem("sged_result", JSON.stringify(result));
  sessionStorage.setItem("sged_profile", JSON.stringify(buildResultsProfile(onboarding)));
}
