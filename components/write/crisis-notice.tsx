import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'

// Shown when the finished text contains a crisis phrase. Stays after the text has burnt away.
export function CrisisNotice() {
  return (
    <Alert role="status" className="gap-1.5">
      <AlertTitle className="font-semibold">혼자 견디지 않아도 괜찮습니다</AlertTitle>
      <AlertDescription className="leading-relaxed">
        <p>
          지금 많이 힘든 마음이 느껴졌어요. 아래 번호로 전화하면 언제든 이야기를 들어 줍니다. 이 안내는 글이
          사라진 뒤에도 남아 있습니다.
        </p>
        <ul className="mt-1 flex flex-col gap-1.5">
          <li>
            <a href="tel:109" className="font-semibold text-foreground no-underline!">
              109
            </a>
            <span className="ml-1.5">자살예방상담전화 · 24시간</span>
          </li>
          <li>
            <a href="tel:15770199" className="font-semibold text-foreground no-underline!">
              1577-0199
            </a>
            <span className="ml-1.5">정신건강위기상담 · 24시간</span>
          </li>
        </ul>
      </AlertDescription>
    </Alert>
  )
}
