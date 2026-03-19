export function Footer() {
  return (
    <footer className="border-t border-ink/5 bg-surface-alt">
      <div className="mx-auto max-w-3xl px-6 py-16 text-center">
        <h2 className="font-serif text-2xl font-semibold text-ink">
          Methodology
        </h2>
        <div className="mt-4 space-y-3 text-sm leading-relaxed text-ink-muted">
          <p>
            All risk figures are sourced from government agencies (NHTSA, CDC,
            NOAA, BLS), peer-reviewed research, and established safety
            organizations. Where possible, we normalize risks to comparable
            units (deaths per trip, per mile, per hour, or per year).
          </p>
          <p>
            Risk comparisons are inherently imperfect. Different activities have
            different exposure patterns, demographics, and voluntary-vs-involuntary
            risk profiles. These comparisons are meant to challenge assumptions,
            not provide actuarial guidance.
          </p>
          <p>
            Data reflects the most recent available statistics, primarily from
            US sources unless noted as global. Some figures are estimates based
            on limited data.
          </p>
        </div>
        <div className="mt-8 text-xs text-ink-light">
          &copy; {new Date().getFullYear()} What&apos;s More Dangerous. Built
          with data and curiosity.
        </div>
      </div>
    </footer>
  );
}
