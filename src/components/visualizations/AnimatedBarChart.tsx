"use client";

import { motion } from "framer-motion";
import type { Activity } from "@/types";
import { formatNumber } from "@/lib/utils";

interface Props {
  activities: Activity[];
  isInView: boolean;
}

export function AnimatedBarChart({ activities, isInView }: Props) {
  const maxValue = Math.max(...activities.map((a) => a.value));

  return (
    <div className="space-y-4">
      {activities.map((activity, i) => {
        const pct = (activity.value / maxValue) * 100;
        const isHigher = activity.value === maxValue;

        return (
          <div key={i}>
            <div className="mb-1 flex items-baseline justify-between">
              <span className="text-sm font-medium text-ink">
                {activity.name}
              </span>
              <span className="text-sm tabular-nums text-ink-muted">
                {formatNumber(activity.value)} {activity.unit}
              </span>
            </div>
            <div className="h-8 w-full overflow-hidden rounded bg-viz-bg">
              <motion.div
                className={`h-full rounded ${
                  isHigher ? "bg-danger-high" : "bg-danger-low"
                }`}
                initial={{ width: 0 }}
                animate={isInView ? { width: `${Math.max(pct, 3)}%` } : { width: 0 }}
                transition={{
                  duration: 1,
                  delay: i * 0.15,
                  ease: "easeOut",
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
