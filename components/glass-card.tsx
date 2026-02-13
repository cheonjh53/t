"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import type { ReactNode } from "react"

interface GlassCardProps {
  children: ReactNode
  className?: string
  interactive?: boolean
  onClick?: () => void
  layoutId?: string
}

export function GlassCard({
  children,
  className,
  interactive = false,
  onClick,
  layoutId,
}: GlassCardProps) {
  return (
    <motion.div
      layoutId={layoutId}
      onClick={onClick}
      whileHover={interactive ? { scale: 1.02 } : undefined}
      whileTap={interactive ? { scale: 0.98 } : undefined}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className={cn(
        "glass rounded-[20px] p-5",
        interactive && "cursor-pointer",
        className
      )}
      role={interactive ? "button" : undefined}
      tabIndex={interactive ? 0 : undefined}
    >
      {children}
    </motion.div>
  )
}
