"use client";

import { useEffect, useState } from "react";
import { CATEGORIES } from "@/types";

function slugify(str: string) {
  return str.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export function CategoryNav() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    CATEGORIES.forEach((cat) => {
      const el = document.getElementById(slugify(cat));
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActive(cat);
          }
        },
        { rootMargin: "-20% 0px -70% 0px" }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <nav className="sticky top-0 z-40 border-b border-ink/5 bg-surface/95 backdrop-blur-sm">
      <div className="hide-scrollbar mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 py-3">
        {CATEGORIES.map((cat) => (
          <a
            key={cat}
            href={`#${slugify(cat)}`}
            className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              active === cat
                ? "bg-ink text-white"
                : "text-ink-muted hover:bg-ink/5"
            }`}
          >
            {cat}
          </a>
        ))}
      </div>
    </nav>
  );
}
