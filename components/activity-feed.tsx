"use client"

import { motion } from "framer-motion"
import { recentActivity } from "@/lib/data"

export function ActivityFeed() {
  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.5, type: "spring", stiffness: 300, damping: 25 }}
      className="glass rounded-[20px] p-5"
    >
      <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-4">
        Recent Activity
      </h3>
      <div className="flex flex-col gap-3">
        {recentActivity.map((activity, i) => (
          <motion.div
            key={activity.id}
            initial={{ x: -10, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.6 + i * 0.05 }}
            className="flex items-center gap-3"
          >
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-foreground/10 text-[9px] font-semibold text-foreground">
              {activity.user}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-foreground truncate">
                <span className="font-medium">{activity.user}</span>{" "}
                <span className="text-muted-foreground">{activity.action}</span>
              </p>
              <p className="text-[10px] text-muted-foreground">
                {activity.project} &middot; {activity.time}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
