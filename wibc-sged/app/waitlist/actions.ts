'use server'
import { dryRunLog, isDryRun } from '@/lib/dry-run'

export async function submitInterest(formData: FormData) {
  const name = formData.get('name') as string
  const surname = formData.get('surname') as string
  const company = formData.get('company') as string
  const position = formData.get('position') as string
  const email = formData.get('email') as string

  if (!name || !surname || !company || !position || !email) {
    return { error: 'All fields are required.' }
  }

  if (isDryRun()) {
    dryRunLog('waitlist — skipping Supabase + HubSpot', { name, surname, company, email })
    return { success: true, dry_run: true }
  }

  try {
    const { createAdminClient } = await import('@/lib/supabase')
    const { submitWaitlistFormToHubSpot } = await import('@/lib/hubspot')
    const supabaseAdmin = createAdminClient()

    const { error } = await supabaseAdmin
      .from('interested')
      .insert({
        name,
        surname,
        company,
        position,
        email,
      } as any)

    if (error) {
      if (error.code === '23505') {
        return { error: 'This email is already registered on the waitlist.' }
      }
      console.error('Supabase error inserting interest:', error)
      return { error: 'An unexpected error occurred. Please try again later.' }
    }

    try {
      await submitWaitlistFormToHubSpot({
        firstname: name,
        lastname: surname,
        email,
        company,
        position,
      })
    } catch (hubspotError) {
      console.error('[HubSpot] Waitlist sync error (non-fatal):', hubspotError)
    }

    return { success: true }
  } catch (err) {
    console.error('Server error submitting interest:', err)
    return { error: 'A server error occurred. Please try again.' }
  }
}

