import Link from 'next/link'

import { IntroIllustration } from '@/components/intro-illustration'
import { buttonVariants } from '@/components/ui/button'

export function Intro() {
  return (
    <div className="flex flex-col pt-2 sm:pt-6">
      <IntroIllustration />
      <h1 className="mt-5 text-[22px] leading-snug font-semibold tracking-tight">
        머릿속에 맴도는 걸 꺼내 두고,
        <br />
        태워서 보내는 곳
      </h1>
      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
        지금의 감정을 고르고, 떠오르는 대로 적고, 태워 버립니다.
        <br />
        적은 글은 어디에도 저장되지 않고, 3분이면 사라집니다.
      </p>
      <div className="mt-6 flex flex-wrap gap-2.5">
        <Link href="/auth/login" className={buttonVariants({ size: 'lg' })}>
          로그인하고 시작하기
        </Link>
        <TryLink />
      </div>
      <TryNote />
      <div className="mt-1">
        <Link href="/auth/sign-up" className="text-[13px] text-muted-foreground underline underline-offset-3">
          처음이라면 가입하기
        </Link>
      </div>
    </div>
  )
}

export function TryLink({ className }: { className?: string }) {
  return (
    <Link href="/try" className={buttonVariants({ size: 'lg', variant: 'outline', className })}>
      그냥 써볼까
    </Link>
  )
}

export function TryNote() {
  return (
    <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">
      ‘그냥 써볼까’는 로그인 없이 한 번 써 보는 방법입니다. 고른 감정도 남지 않습니다.
    </p>
  )
}
