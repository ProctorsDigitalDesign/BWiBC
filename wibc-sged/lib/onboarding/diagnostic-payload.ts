import type { GoalScores } from "@/lib/scoring";

export type DiagnosticSubmitPayload = {
  company_name: string;
  contact_name: string;
  contact_email: string;
  company_size?: string;
  industry_sector: string;

  job_title?: string;
  is_primary_contact?: boolean;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  alternative_contacts?: any;
  physical_address?: string;
  description?: string;
  logo_url?: string;

  total_headcount?: number | null;
  total_fte?: number | null;
  workforce_female?: number | null;
  workforce_male?: number | null;
  workforce_non_binary?: number | null;

  quartile_lower_female?: number | null;
  quartile_lower_male?: number | null;
  quartile_lower_non_binary?: number | null;
  quartile_lower_middle_female?: number | null;
  quartile_lower_middle_male?: number | null;
  quartile_lower_middle_non_binary?: number | null;
  quartile_upper_middle_female?: number | null;
  quartile_upper_middle_male?: number | null;
  quartile_upper_middle_non_binary?: number | null;
  quartile_upper_female?: number | null;
  quartile_upper_male?: number | null;
  quartile_upper_non_binary?: number | null;

  scores: GoalScores;
};
