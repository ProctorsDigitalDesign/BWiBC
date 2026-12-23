/**
 * Dev-only: generate a sample results PDF.
 * Run: npm run test:pdf
 * Output: /tmp/wibc-pdf-test/WiBC-GED-Test.pdf
 */
import { writeFileSync, mkdirSync, statSync } from "fs";
import { pdf } from "@react-pdf/renderer";
import React from "react";
import { ReportDocument } from "../../lib/results/ReportDocument";

async function main() {
  const result = {
    total_score: 27,
    maturity_band: "Strategic",
    scores: {
      flexible_working: 4,
      senior_representation: 4,
      executive_accountability: 3,
      frontline_progression: 4,
      intersectional_pay_gap: 4,
      bias_free_recruitment: 4,
      sponsorship_networks: 4,
    },
  };

  const profile = {
    company_name: "Test Org Ltd",
    contact_name: "Jane Smith",
    industry_sector: "Professional Services",
    workforce_female: "52",
    workforce_male: "45",
    workforce_non_binary: "3",
    quartile_lower_female: "60",
    quartile_lower_male: "40",
    quartile_lower_middle_female: "55",
    quartile_lower_middle_male: "45",
    quartile_upper_middle_female: "48",
    quartile_upper_middle_male: "52",
    quartile_upper_female: "35",
    quartile_upper_male: "65",
  };

  const outDir = "/tmp/wibc-pdf-test";
  mkdirSync(outDir, { recursive: true });
  const outPath = `${outDir}/WiBC-GED-Test.pdf`;

  const blob = await pdf(
    <ReportDocument result={result} profile={profile} generatedOn="16 November 2026" />
  ).toBlob();

  const buf = Buffer.from(await blob.arrayBuffer());
  writeFileSync(outPath, buf);

  const head = buf.subarray(0, 8).toString("utf8");
  const isPdf = head.startsWith("%PDF");
  const size = statSync(outPath).size;

  const asLatin = buf.toString("latin1");
  const checks = {
    hasCompany: asLatin.includes("Test Org Ltd") || asLatin.includes("Test"),
    hasBand: asLatin.includes("Strategic"),
    hasGoalText: asLatin.includes("Flexible") || asLatin.includes("working"),
    hasAction: asLatin.includes("action") || asLatin.includes("Signatory") || asLatin.includes("WiBC"),
  };

  const summary = {
    ok: isPdf && size > 1000,
    isPdf,
    header: head.trim(),
    bytes: size,
    path: outPath,
    contentHints: checks,
  };

  console.log(JSON.stringify(summary, null, 2));
  if (!summary.ok) process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
