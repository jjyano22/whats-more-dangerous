"use client";

import { motion } from "framer-motion";
import type { Activity } from "@/types";
import { formatNumber } from "@/lib/utils";

interface Props {
  activities: Activity[];
  isInView: boolean;
}

export function BubbleComparison({ activities, isInView }: Props) {
  const maxValue = Math.max(...activities.map((a) => a.value));
  const maxR = 60;

  return (
    <div className="flex items-end justify-center gap-6 py-2">
      {activities.map((activity, i) => {
        const ratio = activity.value / maxValue;
        const r = Math.max(6, Math.sqrt(ratio) * maxR);
        const isHigher = activity.value === maxValue;
        const svgSize = maxR * 2 + 4;

        return (
          <div key={i} className="flex flex-col items-center gap-2" style={{ width: svgSize }}>
            <svg
              width={svgSize}
              height={svgSize}
              viewBox={`0 0 ${svgSize} ${svgSize}`}
            >
              <motion.circle
                cx={svgSize / 2}
                cy={svgSize / 2}
                fill={isHigher ? "#D64045" : "#2D7D46"}
                fillOpacity={0.85}
                initial={{ r: 0 }}
                animate={isInView ? { r } : { r: 0 }}
                transition={{
                  duration: 1,
                  delay: i * 0.2,
                  ease: "easeOut",
                }}
              />
            </svg>
            <div className="text-center">
              <div
                className={`text-base font-semibold tabular-nums ${
                  isHigher ? "text-danger-high" : "text-danger-low"
                }`}
              >
                {formatNumber(activity.value)}
              </div>
              <div className="text-[10px] leading-tight text-ink-muted">{activity.unit}</div>
              <div className="mt-0.5 text-xs font-medium text-ink">
                {activity.name}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
