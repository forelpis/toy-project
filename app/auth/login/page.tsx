import { TryLink, TryNote } from '@/components/intro'
import { LoginForm } from '@/components/login-form'

export default function Page() {
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <LoginForm />
        <div className="mt-6 flex flex-col items-center text-center">
          <TryLink className="w-full" />
          <TryNote />
        </div>
      </div>
    </div>
  )
}
