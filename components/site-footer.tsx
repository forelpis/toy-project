export function SiteFooter() {
  return (
    <footer className="mx-auto w-full max-w-xl px-5 sm:px-6">
      <p className="border-t py-4 text-xs leading-relaxed text-muted-foreground">
        구석은 의료나 치료 서비스가 아닙니다. 마음이 많이 힘들 때는 자살예방상담전화{' '}
        <a href="tel:109" className="font-medium text-foreground">
          109
        </a>
        , 정신건강위기상담{' '}
        <a href="tel:15770199" className="font-medium text-foreground">
          1577-0199
        </a>
        에서 언제든 이야기를 들어 줍니다.
      </p>
    </footer>
  )
}
