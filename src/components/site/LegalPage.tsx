import Link from "next/link";
import type { ReactNode } from "react";
import { SiteFooter } from "./SiteFooter";

/** Shared layout for the privacy and terms pages. */
export function LegalPage({
  title,
  intro,
  updated,
  children,
}: {
  title: string;
  intro: string;
  /** ISO date, e.g. "2026-12-01". */
  updated: string;
  children: ReactNode;
}) {
  const date = new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" }).format(new Date(updated));
  return (
    <div className="flex min-h-svh flex-col bg-white text-ink">
      <div className="bg-sun pt-[env(safe-area-inset-top)]">
        <header className="gutter mx-auto flex min-h-18 max-w-6xl items-center justify-between short:min-h-12">
          <Link href="/" className="flex min-h-11 items-center text-2xl font-bold tracking-tight">
            Neversent
          </Link>
          <Link href="/create" className="flex min-h-11 items-center font-semibold underline underline-offset-4">
            Open the editor
          </Link>
        </header>
        <div className="gutter mx-auto max-w-6xl pt-6 pb-12 sm:pt-10 sm:pb-16 short:pt-2 short:pb-8">
          <h1 className="text-5xl leading-none font-extrabold tracking-[-0.03em] sm:text-6xl">{title}</h1>
          <p className="mt-5 max-w-[56ch] text-xl leading-relaxed text-pretty">{intro}</p>
          <p className="mt-4">
            Last updated <time dateTime={updated}>{date}</time>
          </p>
        </div>
      </div>
      <main className="gutter mx-auto w-full max-w-6xl flex-1 py-12 sm:py-16">{children}</main>
      <div className="border-t border-line">
        <SiteFooter />
      </div>
    </div>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-3 border-t border-line py-8 first:border-t-0 first:pt-0 last:pb-0 md:grid-cols-[240px_1fr] md:gap-10">
      <h2 className="text-xl leading-snug font-semibold">{title}</h2>
      <div className="max-w-[66ch] space-y-4 text-lg leading-relaxed [&_a]:font-medium [&_a]:underline [&_a]:underline-offset-4 [&_li]:pl-1 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
        {children}
      </div>
    </section>
  );
}

export const ContactEmail = () => <a href="mailto:hello@pflabs.in">hello@pflabs.in</a>;
