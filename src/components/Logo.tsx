/**
 * The current Tyashin logo (blue paper-plane mark + TYASHIN wordmark, the
 * artwork tyashin.com serves) with the product label beside it. The wordmark
 * is silver, so the same file reads on paper and on ink.
 */
export function Logo({ onInk = false }: { onInk?: boolean }) {
  return (
    <span className="inline-flex items-center gap-3">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/tyashin-logo.png" alt="Tyashin" width={128} height={40} className="h-[40px] w-[128px]" />
      <span
        className={`border-l pl-3 text-[0.66rem] font-medium uppercase leading-none tracking-[0.16em] ${
          onInk ? 'border-white/25 text-on-ink-muted' : 'border-border text-muted'
        }`}
      >
        for LinkedIn
      </span>
    </span>
  );
}
