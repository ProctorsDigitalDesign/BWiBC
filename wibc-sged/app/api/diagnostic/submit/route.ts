import { NextRequest, NextResponse } from 'next/server'
import { calculateTotalScore, getMaturityBand } from '@/lib/scoring'
import { dryRunLog, isDryRun } from '@/lib/dry-run'
import type { GoalScores } from '@/lib/scoring'
import type { DiagnosticSubmitPayload } from '@/lib/onboarding/diagnostic-payload'
import type { Database } from '@/lib/database.types'

export type { DiagnosticSubmitPayload }

type SupplierRow = Database['public']['Tables']['suppliers']['Row']
type AssessmentRow = Database['public']['Tables']['sged_assessments']['Row']

export async function POST(request: NextRequest) {
  let payload: DiagnosticSubmitPayload

  try {
    payload = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 })
  }

  const requiredFields: (keyof DiagnosticSubmitPayload)[] = [
    'company_name',
    'contact_name',
    'contact_email',
    'company_size',
    'industry_sector',
    'scores',
  ]

  for (const field of requiredFields) {
    if (!payload[field]) {
      return NextResponse.json(
        { error: `Missing required field: ${field}` },
        { status: 400 }
      )
    }
  }

  const scoreFields: (keyof GoalScores)[] = [
    'flexible_working',
    'senior_representation',
    'executive_accountability',
    'frontline_progression',
    'intersectional_pay_gap',
    'bias_free_recruitment',
    'sponsorship_networks',
  ]

  for (const field of scoreFields) {
    const val = payload.scores[field]
    if (typeof val !== 'number' || val < 0 || val > 5) {
      return NextResponse.json(
        { error: `Score '${field}' must be a number between 0 and 5` },
        { status: 400 }
      )
    }
  }

  const totalScore = calculateTotalScore(payload.scores)
  const maturityBand = getMaturityBand(totalScore)

  if (isDryRun()) {
    dryRunLog('diagnostic/submit — skipping Supabase + HubSpot', {
      company: payload.company_name,
      email: payload.contact_email,
      totalScore,
      maturityBand,
    })
    return NextResponse.json(
      {
        success: true,
        dry_run: true,
        assessment_id: 'dry-run-local',
        total_score: totalScore,
        maturity_band: maturityBand,
        scores: payload.scores,
        hubspot_synced: false,
      },
      { status: 201 }
    )
  }

  // Dynamic import: missing env must not break dry-run route loads
  const { createAdminClient } = await import('@/lib/supabase')
  const { upsertHubSpotContact } = await import('@/lib/hubspot')

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const db = createAdminClient() as any

  // Upsert by email to avoid duplicate supplier profiles
  const { data: supplier, error: supplierError }: { data: SupplierRow | null; error: { message: string } | null } = await db
    .from('suppliers')
    .upsert(
      {
        company_name: payload.company_name,
        contact_name: payload.contact_name,
        contact_email: payload.contact_email,
        company_size: payload.company_size || null,
        industry_sector: payload.industry_sector,
        job_title: payload.job_title || null,
        is_primary_contact: payload.is_primary_contact ?? true,
        alternative_contacts: payload.alternative_contacts || [],
        physical_address: payload.physical_address || null,
        description: payload.description || null,
        logo_url: payload.logo_url || null,
      },
      { onConflict: 'contact_email' }
    )
    .select()
    .single()

  if (supplierError || !supplier) {
    console.error('[Supabase] Supplier upsert error:', supplierError)
    return NextResponse.json(
      { error: 'Failed to save supplier record', detail: supplierError?.message },
      { status: 500 }
    )
  }

  // New row per submission (history snapshot)
  const { data: assessment, error: assessmentError }: { data: AssessmentRow | null; error: { message: string } | null } = await db
    .from('sged_assessments')
    .insert({
      supplier_id: supplier!.id,
      ...payload.scores,
      total_headcount: payload.total_headcount || null,
      total_fte: payload.total_fte || null,
      workforce_female: payload.workforce_female || null,
      workforce_male: payload.workforce_male || null,
      workforce_non_binary: payload.workforce_non_binary || null,
      quartile_lower_female: payload.quartile_lower_female || null,
      quartile_lower_male: payload.quartile_lower_male || null,
      quartile_lower_non_binary: payload.quartile_lower_non_binary || null,
      quartile_lower_middle_female: payload.quartile_lower_middle_female || null,
      quartile_lower_middle_male: payload.quartile_lower_middle_male || null,
      quartile_lower_middle_non_binary: payload.quartile_lower_middle_non_binary || null,
      quartile_upper_middle_female: payload.quartile_upper_middle_female || null,
      quartile_upper_middle_male: payload.quartile_upper_middle_male || null,
      quartile_upper_middle_non_binary: payload.quartile_upper_middle_non_binary || null,
      quartile_upper_female: payload.quartile_upper_female || null,
      quartile_upper_male: payload.quartile_upper_male || null,
      quartile_upper_non_binary: payload.quartile_upper_non_binary || null,
      total_score: totalScore,
      maturity_band: maturityBand,
      hubspot_synced: false,
    })
    .select()
    .single()

  if (assessmentError || !assessment) {
    console.error('[Supabase] Assessment insert error:', assessmentError)
    return NextResponse.json(
      { error: 'Failed to save assessment', detail: assessmentError?.message },
      { status: 500 }
    )
  }

  let hubspotId: string | null = null
  try {
    hubspotId = await upsertHubSpotContact({
      contactName: payload.contact_name,
      contactEmail: payload.contact_email,
      companyName: payload.company_name,
      scores: payload.scores,
      totalScore,
      maturityBand,
    })

    if (hubspotId && hubspotId !== 'skipped') {
      await db
        .from('sged_assessments')
        .update({ hubspot_synced: true })
        .eq('id', assessment!.id)
    }
  } catch (hubspotError) {
    console.error('[HubSpot] Sync error (non-fatal):', hubspotError)
    // HubSpot failure must not fail the submission
  }

  return NextResponse.json(
    {
      success: true,
      assessment_id: assessment!.id,
      total_score: totalScore,
      maturity_band: maturityBand,
      scores: payload.scores,
      hubspot_synced: hubspotId !== null && hubspotId !== 'skipped',
    },
    { status: 201 }
  )
}
