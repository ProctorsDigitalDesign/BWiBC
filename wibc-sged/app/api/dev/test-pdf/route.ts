import { NextResponse } from "next/server";
import { renderToBuffer } from "@react-pdf/renderer";
import { createElement } from "react";
import { ReportDocument } from "@/lib/results/ReportDocument";

/** Dev-only PDF smoke test. 404 in production. GET /api/dev/test-pdf */
export async function GET() {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json({ error: "Not available" }, { status: 404 });
  }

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

  try {
    const buffer = await renderToBuffer(
      createElement(ReportDocument, {
        result,
        profile,
        generatedOn: "16 November 2026",
      }) as Parameters<typeof renderToBuffer>[0]
    );

    const bytes = Buffer.isBuffer(buffer) ? buffer : Buffer.from(buffer);
    const isPdf = bytes.subarray(0, 4).toString("utf8") === "%PDF";

    if (!isPdf) {
      return NextResponse.json(
        { ok: false, error: "Generated output was not a PDF" },
        { status: 500 }
      );
    }

    return new NextResponse(new Uint8Array(bytes), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'attachment; filename="WiBC-GED-Test.pdf"',
        "X-PDF-Bytes": String(bytes.length),
        "X-PDF-Valid": "true",
      },
    });
  } catch (err) {
    console.error("[dev/test-pdf]", err);
    return NextResponse.json(
      {
        ok: false,
        error: err instanceof Error ? err.message : "PDF generation failed",
      },
      { status: 500 }
    );
  }
}
