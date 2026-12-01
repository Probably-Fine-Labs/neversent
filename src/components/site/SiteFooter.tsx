import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="gutter mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 pt-8 pb-[calc(2rem+env(safe-area-inset-bottom))] text-muted md:flex-row md:items-center">
      <div>
        <p className="max-w-[70ch]">
          Neversent is made for jokes between friends. It isn&apos;t affiliated with or endorsed by WhatsApp, Meta,
          Apple or Google. Product names belong to their owners.
        </p>
        <nav aria-label="Legal" className="mt-2 flex flex-wrap gap-x-6 font-medium text-ink">
          <Link href="/privacy" className="flex min-h-11 items-center hover:underline">Privacy</Link>
          <Link href="/terms" className="flex min-h-11 items-center hover:underline">Terms of use</Link>
        </nav>
      </div>
      <a
        href="https://www.pflabs.in"
        target="_blank"
        rel="noopener"
        className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-line px-4 text-[15px] whitespace-nowrap transition-colors hover:border-ink"
      >
        Made by
        <span className="inline-flex items-center gap-1.5 font-semibold text-ink">
          {/* Official Probably Fine Labs mark, as vector so it stays sharp. */}
          <svg viewBox="0 0 200 200" className="size-[18px]" aria-hidden>
            <circle
              cx="100"
              cy="100"
              r="74"
              fill="none"
              stroke="currentColor"
              strokeWidth="20"
              strokeDasharray="418 47"
              transform="rotate(-62 100 100)"
            />
          </svg>
          Probably Fine Labs
        </span>
      </a>
    </footer>
  );
}
