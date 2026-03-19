import type { Source } from "@/types";

export function SourceCitation({ sources }: { sources: Source[] }) {
  return (
    <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1">
      {sources.map((s, i) => (
        <a
          key={i}
          href={s.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-ink-light underline decoration-ink-light/30 hover:text-ink-muted"
        >
          {s.label}
        </a>
      ))}
    </div>
  );
}
