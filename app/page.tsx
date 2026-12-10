import { Intro } from '@/components/intro'
import { WriteFlow } from '@/components/write/write-flow'
import { createClient } from '@/lib/supabase/server'

import { saveEmotionRecord } from './write/actions'

export default async function Home() {
  const supabase = await createClient()
  const { data } = await supabase.auth.getClaims()

  return (
    <main className="mx-auto flex w-full max-w-xl flex-1 flex-col px-5 pt-7 pb-8 sm:px-6 sm:pt-12">
      {data?.claims ? <WriteFlow save={saveEmotionRecord} /> : <Intro />}
    </main>
  )
}
