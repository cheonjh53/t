"use client"

import { motion, AnimatePresence } from "framer-motion"
import { X, Calendar, Users, ListChecks, ArrowUpRight } from "lucide-react"
import type { Project } from "@/lib/data"
import { cn } from "@/lib/utils"

const statusColors: Record<Project["status"], string> = {
  active: "bg-emerald-500",
  completed: "bg-blue-500",
  paused: "bg-amber-500",
}

const priorityLabels: Record<Project["priority"], { text: string; className: string }> = {
  high: { text: "High Priority", className: "bg-red-500/15 text-red-600" },
  medium: { text: "Medium Priority", className: "bg-amber-500/15 text-amber-600" },
  low: { text: "Low Priority", className: "bg-emerald-500/15 text-emerald-600" },
}

interface DetailPanelProps {
  project: Project | null
  onClose: () => void
}

export function DetailPanel({ project, onClose }: DetailPanelProps) {
  return (
    <AnimatePresence mode="wait">
      {project && (
        <motion.div
          key={project.id}
          initial={{ x: 40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 40, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="glass rounded-[32px] p-6 flex flex-col h-full"
        >
          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <div className={cn("h-2.5 w-2.5 rounded-full", statusColors[project.status])} />
                <span className="text-xs font-medium capitalize text-muted-foreground">
                  {project.status}
                </span>
                <span className={cn("rounded-full px-2.5 py-0.5 text-[10px] font-semibold ml-1", priorityLabels[project.priority].className)}>
                  {priorityLabels[project.priority].text}
                </span>
              </div>
              <h2 className="text-lg font-semibold tracking-tight text-foreground text-balance">
                {project.name}
              </h2>
            </div>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-foreground/5 text-muted-foreground hover:text-foreground transition-colors min-h-[44px] min-w-[44px]"
              aria-label="Close detail panel"
            >
              <X className="h-4 w-4" />
            </motion.button>
          </div>

          {/* Description */}
          <p className="text-sm text-muted-foreground leading-relaxed mb-6">
            {project.description}
          </p>

          {/* Progress - concentric: outer rounded-[20px] p-4, inner rounded-[16px] */}
          <div className="glass-subtle rounded-[20px] p-4 mb-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-medium text-muted-foreground">Overall Progress</span>
              <span className="text-lg font-semibold tracking-tight text-foreground">{project.progress}%</span>
            </div>
            <div className="h-2 w-full rounded-full bg-foreground/5">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${project.progress}%` }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="h-full rounded-full bg-primary"
              />
            </div>
          </div>

          {/* Info Grid */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="glass-subtle rounded-[16px] p-3 flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-primary/10">
                <Calendar className="h-4 w-4 text-primary" />
              </div>
              <div>
                <span className="text-[10px] text-muted-foreground block">Due Date</span>
                <span className="text-xs font-semibold text-foreground">{project.dueDate}</span>
              </div>
            </div>
            <div className="glass-subtle rounded-[16px] p-3 flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-primary/10">
                <ListChecks className="h-4 w-4 text-primary" />
              </div>
              <div>
                <span className="text-[10px] text-muted-foreground block">Tasks</span>
                <span className="text-xs font-semibold text-foreground">{project.completedTasks}/{project.tasks}</span>
              </div>
            </div>
          </div>

          {/* Team */}
          <div className="glass-subtle rounded-[20px] p-4 mb-4">
            <div className="flex items-center gap-2 mb-3">
              <Users className="h-4 w-4 text-muted-foreground" />
              <span className="text-xs font-medium text-muted-foreground">Team Members</span>
            </div>
            <div className="flex gap-2 flex-wrap">
              {project.team.map((member) => (
                <div
                  key={member}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-foreground/10 text-[11px] font-semibold text-foreground"
                >
                  {member}
                </div>
              ))}
            </div>
          </div>

          {/* Action Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="mt-auto flex items-center justify-center gap-2 rounded-full bg-foreground/90 px-6 py-3 text-sm font-medium text-background min-h-[44px] transition-colors hover:bg-foreground"
          >
            Open Project
            <ArrowUpRight className="h-4 w-4" />
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
