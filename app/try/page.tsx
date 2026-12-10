import type { Metadata } from 'next'
import { redirect } from 'next/navigation'

import { WriteFlow } from '@/components/write/write-flow'
import { createClient } from '@/lib/supabase/server'

export const metadata: Metadata = {
  title: '그냥 써보기 · 구석',
}

// 그냥 써보기: the same loop without signing in. No save function is passed,
// so nothing about the emotion or the text ever leaves the browser.
// Signed-in users belong on / where their emotion record is kept.
export default async function TryPage() {
  const supabase = await createClient()
  const { data } = await supabase.auth.getClaims()
  if (data?.claims) redirect('/')

  return (
    <main className="mx-auto flex w-full max-w-xl flex-1 flex-col px-5 pt-7 pb-8 sm:px-6 sm:pt-12">
      <WriteFlow />
    </main>
  )
}
