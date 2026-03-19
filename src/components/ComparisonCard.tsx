"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Comparison } from "@/types";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { SourceCitation } from "./SourceCitation";
import { AnimatedBarChart } from "./visualizations/AnimatedBarChart";
import { NumberCallout } from "./visualizations/NumberCallout";
import { PictographArray } from "./visualizations/PictographArray";
import { BubbleComparison } from "./visualizations/BubbleComparison";

const vizComponents = {
  bar: AnimatedBarChart,
  number: NumberCallout,
  pictograph: PictographArray,
  bubble: BubbleComparison,
} as const;

function ShareButtons({ comparison }: { comparison: Comparison }) {
  const [copied, setCopied] = useState(false);

  const shareText = `${comparison.headline}: ${comparison.verdict}`;
  const shareUrl = typeof window !== "undefined" ? window.location.origin : "";

  const handleCopyLink = useCallback(async () => {
    const url = `${shareUrl}#card-${comparison.id}`;
    try {
      await navigator.clipboard.writeText(`${shareText}\n${url}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
    }
  }, [shareText, shareUrl, comparison.id]);

  const handleShareX = useCallback(() => {
    const url = `https://x.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(`${shareUrl}#card-${comparison.id}`)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }, [shareText, shareUrl, comparison.id]);

  return (
    <div className="flex items-center gap-1">
      {/* Share to X / Twitter */}
      <button
        onClick={handleShareX}
        className="rounded-full p-1.5 text-ink-light transition-colors hover:bg-ink/5 hover:text-ink-muted"
        title="Share on X"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      </button>

      {/* Copy link */}
      <button
        onClick={handleCopyLink}
        className="rounded-full p-1.5 text-ink-light transition-colors hover:bg-ink/5 hover:text-ink-muted"
        title={copied ? "Copied!" : "Copy link"}
      >
        {copied ? (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        ) : (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
          </svg>
        )}
      </button>
    </div>
  );
}

export function ComparisonCard({ comparison }: { comparison: Comparison }) {
  const { ref, isInView } = useScrollAnimation(0.2);
  const [expanded, setExpanded] = useState(false);
  const VizComponent = vizComponents[comparison.visualization];

  // Build contextual detail from activity data
  const contextDetails = comparison.activities
    .filter((a) => a.context)
    .map((a) => `${a.name}: ${a.context}`)
    .join(" ");

  const hasContext = contextDetails.length > 0;

  return (
    <motion.article
      ref={ref}
      id={`card-${comparison.id}`}
      className="overflow-hidden rounded-xl border border-ink/5 bg-white p-5 shadow-sm transition-[box-shadow,ring] duration-300"
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-serif text-lg font-semibold leading-snug text-ink">
          {comparison.headline}
        </h3>
        <ShareButtons comparison={comparison} />
      </div>

      <div className="mt-4">
        <VizComponent
          activities={comparison.activities}
          isInView={isInView}
        />
      </div>

      <p className="mt-4 text-sm font-medium text-ink-muted">
        {comparison.verdict}
      </p>

      {hasContext && (
        <>
          <button
            onClick={() => setExpanded(!expanded)}
            className="mt-2 flex items-center gap-1 text-xs font-medium text-accent-blue transition-colors hover:text-accent-blue/80"
          >
            <motion.span
              animate={{ rotate: expanded ? 90 : 0 }}
              transition={{ duration: 0.2 }}
              className="inline-block"
            >
              ▶
            </motion.span>
            {expanded ? "Less detail" : "More detail"}
          </button>

          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="mt-2 rounded-lg bg-surface-alt px-3 py-2.5 text-xs leading-relaxed text-ink-muted">
                  {comparison.activities.map((a, i) => (
                    a.context && (
                      <p key={i} className={i > 0 ? "mt-1.5" : ""}>
                        <span className="font-semibold text-ink">{a.name}:</span>{" "}
                        {a.context}
                      </p>
                    )
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}

      <SourceCitation sources={comparison.sources} />
    </motion.article>
  );
}
