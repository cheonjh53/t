"use client"

import { motion } from "framer-motion"
import { TrendingUp, TrendingDown } from "lucide-react"
import type { Metric } from "@/lib/data"

function MiniSparkline({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(...data)
  const min = Math.min(...data)
  const range = max - min || 1
  const width = 80
  const height = 32

  const points = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * width
      const y = height - ((v - min) / range) * height
      return `${x},${y}`
    })
    .join(" ")

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="overflow-visible"
      aria-hidden="true"
    >
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

interface MetricCardProps {
  metric: Metric
  index: number
}

export function MetricCard({ metric, index }: MetricCardProps) {
  const isPositive = metric.change >= 0

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: index * 0.08, type: "spring", stiffness: 300, damping: 25 }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="glass rounded-[20px] p-5 flex flex-col gap-3 cursor-default"
    >
      <span className="text-xs font-medium text-muted-foreground tracking-wide uppercase">
        {metric.label}
      </span>
      <div className="flex items-end justify-between">
        <div className="flex flex-col gap-1">
          <span className="text-2xl font-semibold tracking-tight text-foreground">
            {metric.value}
          </span>
          <div className="flex items-center gap-1">
            {isPositive ? (
              <TrendingUp className="h-3 w-3 text-emerald-500" />
            ) : (
              <TrendingDown className="h-3 w-3 text-emerald-500" />
            )}
            <span className="text-xs font-medium text-emerald-600">
              {isPositive ? "+" : ""}
              {metric.change}%
            </span>
          </div>
        </div>
        <MiniSparkline
          data={metric.trend}
          color={isPositive ? "#10b981" : "#10b981"}
        />
      </div>
    </motion.div>
  )
}
