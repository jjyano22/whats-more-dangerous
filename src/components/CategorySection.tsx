"use client";

import type { Comparison } from "@/types";
import { ComparisonCard } from "./ComparisonCard";

function slugify(str: string) {
  return str.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

interface Props {
  category: string;
  comparisons: Comparison[];
  isAlt: boolean;
}

export function CategorySection({ category, comparisons, isAlt }: Props) {
  return (
    <section
      id={slugify(category)}
      className={`py-16 ${isAlt ? "bg-surface-alt" : "bg-surface"}`}
    >
      <div className="mx-auto max-w-7xl px-4">
        <h2 className="mb-8 font-serif text-3xl font-bold text-ink md:text-4xl">
          {category}
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {comparisons.map((comparison) => (
            <ComparisonCard key={comparison.id} comparison={comparison} />
          ))}
        </div>
      </div>
    </section>
  );
}
