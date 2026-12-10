import Link from 'next/link'

import { HomeLink } from '@/components/home-link'
import { LogoutButton } from '@/components/logout-button'
import { buttonVariants } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/server'

export async function SiteHeader() {
  const supabase = await createClient()
  const { data } = await supabase.auth.getClaims()
  const signedIn = Boolean(data?.claims)

  return (
    <header className="border-b">
      <div className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between px-6">
        <HomeLink />
        <nav className="flex items-center gap-2">
          {signedIn ? (
            <>
              <Link href="/history" className={buttonVariants({ variant: 'ghost', size: 'sm' })}>
                기록
              </Link>
              <Link href="/settings" className={buttonVariants({ variant: 'ghost', size: 'sm' })}>
                Settings
              </Link>
              <LogoutButton />
            </>
          ) : (
            <Link href="/auth/login" className={buttonVariants({ size: 'sm' })}>
              Sign in
            </Link>
          )}
        </nav>
      </div>
    </header>
  )
}
