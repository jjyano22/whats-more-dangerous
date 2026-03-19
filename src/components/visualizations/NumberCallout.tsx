"use client";

import { motion } from "framer-motion";
import type { Activity } from "@/types";
import { useCountUp } from "@/hooks/useCountUp";
import { formatNumber } from "@/lib/utils";

interface Props {
  activities: Activity[];
  isInView: boolean;
}

export function NumberCallout({ activities, isInView }: Props) {
  const maxVal = Math.max(...activities.map((a) => a.value));
  const minVal = Math.min(...activities.map((a) => a.value));
  const ratio = minVal > 0 ? maxVal / minVal : maxVal;
  const animatedRatio = useCountUp(ratio, isInView, 1500);

  return (
    <div className="flex flex-col items-center gap-6 py-2">
      <motion.div
        className="text-center"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <span className="font-serif text-6xl font-bold text-danger-high md:text-7xl">
          {formatNumber(animatedRatio)}x
        </span>
      </motion.div>

      <div className="flex w-full items-center justify-center gap-8">
        {activities.map((activity, i) => {
          const isHigher = activity.value === maxVal;
          return (
            <motion.div
              key={i}
              className="text-center"
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 + i * 0.2, duration: 0.5 }}
            >
              <div
                className={`text-2xl font-semibold tabular-nums ${
                  isHigher ? "text-danger-high" : "text-danger-low"
                }`}
              >
                {formatNumber(activity.value)}
              </div>
              <div className="mt-1 text-xs text-ink-muted">
                {activity.unit}
              </div>
              <div className="mt-0.5 text-sm font-medium text-ink">
                {activity.name}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
