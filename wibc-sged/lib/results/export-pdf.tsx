import { pdf } from "@react-pdf/renderer";
import {
  ReportDocument,
  type ReportData,
  type ReportProfile,
} from "./ReportDocument";

export type ExportReportPdfOptions = {
  result: ReportData;
  profile: ReportProfile;
  fileName: string;
};

/**
 * Build a vector PDF from report data (not a screenshot of the page).
 * Avoids html2canvas font/spacing bugs on mobile and desktop.
 */
export async function exportReportPdf({
  result,
  profile,
  fileName,
}: ExportReportPdfOptions): Promise<void> {
  const generatedOn = new Date().toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const blob = await pdf(
    <ReportDocument result={result} profile={profile} generatedOn={generatedOn} />
  ).toBlob();

  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = fileName;
  anchor.click();
  URL.revokeObjectURL(url);
}
