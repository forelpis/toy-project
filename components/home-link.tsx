'use client'

import Link from 'next/link'

import { requestHomeReset } from '@/lib/home-reset'

export function HomeLink() {
  return (
    <Link href="/" onClick={requestHomeReset} className="font-heading text-sm font-semibold">
      구석
    </Link>
  )
}
