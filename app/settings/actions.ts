'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

import { createClient } from '@/lib/supabase/server'

export async function updateDisplayName(formData: FormData) {
  const supabase = await createClient()
  const { data } = await supabase.auth.getClaims()
  const userId = data?.claims?.sub
  if (!userId) redirect('/auth/login?next=/settings')

  const raw = formData.get('display_name')
  const displayName = typeof raw === 'string' ? raw.trim().slice(0, 50) : ''

  // RLS limits this to the caller's own row; updated_at is set by a database trigger.
  const { error } = await supabase
    .from('profiles')
    .update({ display_name: displayName || null })
    .eq('id', userId)
  if (error) throw new Error(error.message)

  revalidatePath('/settings')
}
