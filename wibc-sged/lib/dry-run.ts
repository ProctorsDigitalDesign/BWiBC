/** No external writes. Enable with SGED_DRY_RUN=true (never in production). */
export function isDryRun(): boolean {
  if (process.env.NODE_ENV === "production") return false;
  return process.env.SGED_DRY_RUN === "true";
}

export function dryRunLog(scope: string, detail?: unknown): void {
  if (detail !== undefined) {
    console.info(`[dry-run] ${scope}`, detail);
  } else {
    console.info(`[dry-run] ${scope}`);
  }
}
