import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import type { Database } from './database.types'

type TypedClient = SupabaseClient<Database>

function getSupabaseUrl(): string {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  if (!url) {
    throw new Error('Missing NEXT_PUBLIC_SUPABASE_URL')
  }
  return url
}

function getAnonKey(): string {
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!key) {
    throw new Error('Missing NEXT_PUBLIC_SUPABASE_ANON_KEY')
  }
  return key
}

let browserClient: TypedClient | null = null

/** Lazy browser client — avoids crashing imports when env is missing (dry-run). */
export function getSupabaseBrowserClient(): TypedClient {
  if (!browserClient) {
    browserClient = createClient<Database>(getSupabaseUrl(), getAnonKey())
  }
  return browserClient
}

/** @deprecated Prefer getSupabaseBrowserClient() — kept for existing imports */
export const supabase = new Proxy({} as TypedClient, {
  get(_target, prop, receiver) {
    const client = getSupabaseBrowserClient()
    const value = Reflect.get(client, prop, receiver)
    return typeof value === 'function' ? value.bind(client) : value
  },
})

/** Service-role client — server only, never ship to the browser. */
export function createAdminClient(): TypedClient {
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!serviceRoleKey) {
    throw new Error('Missing SUPABASE_SERVICE_ROLE_KEY')
  }
  return createClient<Database>(getSupabaseUrl(), serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  })
}
