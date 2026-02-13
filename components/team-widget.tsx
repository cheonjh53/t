"use client"

import { motion } from "framer-motion"
import { teamMembers } from "@/lib/data"
import { cn } from "@/lib/utils"

const statusColor: Record<string, string> = {
  online: "bg-emerald-500",
  away: "bg-amber-500",
  offline: "bg-foreground/20",
}

export function TeamWidget() {
  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.45, type: "spring", stiffness: 300, damping: 25 }}
      className="glass rounded-[20px] p-5"
    >
      <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-4">
        Team
      </h3>
      <div className="flex flex-col gap-2.5">
        {teamMembers.map((member, i) => (
          <motion.div
            key={member.id}
            initial={{ x: -10, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5 + i * 0.04 }}
            whileHover={{ scale: 1.02 }}
            className="flex items-center gap-3 rounded-[12px] p-2 hover:bg-foreground/5 transition-colors cursor-pointer min-h-[44px]"
          >
            <div className="relative">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-[10px] font-semibold text-primary">
                {member.avatar}
              </div>
              <div
                className={cn(
                  "absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full ring-2 ring-white/60",
                  statusColor[member.status]
                )}
              />
            </div>
            <div className="flex-1 min-w-0">
              <span className="text-xs font-medium text-foreground block truncate">
                {member.name}
              </span>
              <span className="text-[10px] text-muted-foreground">{member.role}</span>
            </div>
            <span className="text-[10px] font-medium text-muted-foreground">
              {member.activeTasks} tasks
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
