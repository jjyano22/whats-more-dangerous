"use client";

import { motion } from "framer-motion";
import type { Activity } from "@/types";
import { formatNumber } from "@/lib/utils";

interface Props {
  activities: Activity[];
  isInView: boolean;
}

export function PictographArray({ activities, isInView }: Props) {
  const maxValue = Math.max(...activities.map((a) => a.value));
  // Scale so max = 50 icons, others proportional (min 1)
  const maxIcons = 50;

  return (
    <div className="space-y-6">
      {activities.map((activity, i) => {
        const count = Math.max(
          1,
          Math.round((activity.value / maxValue) * maxIcons)
        );
        const isHigher = activity.value === maxValue;
        const color = isHigher ? "text-danger-high" : "text-danger-low";

        return (
          <div key={i}>
            <div className="mb-2 flex items-baseline justify-between">
              <span className="text-sm font-medium text-ink">
                {activity.name}
              </span>
              <span className="text-sm tabular-nums text-ink-muted">
                {formatNumber(activity.value)} {activity.unit}
              </span>
            </div>
            <div className="flex flex-wrap gap-1">
              {Array.from({ length: count }).map((_, j) => (
                <motion.svg
                  key={j}
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className={color}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={
                    isInView
                      ? { opacity: 1, scale: 1 }
                      : {}
                  }
                  transition={{
                    delay: 0.3 + j * 0.02,
                    duration: 0.2,
                  }}
                >
                  <circle cx="12" cy="6" r="4" />
                  <path d="M12 12c-4.4 0-8 2.2-8 5v1h16v-1c0-2.8-3.6-5-8-5z" />
                </motion.svg>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
