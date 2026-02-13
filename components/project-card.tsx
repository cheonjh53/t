"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import type { Project } from "@/lib/data"

const statusColors: Record<Project["status"], string> = {
  active: "bg-emerald-500",
  completed: "bg-blue-500",
  paused: "bg-amber-500",
}

const priorityLabels: Record<Project["priority"], { text: string; className: string }> = {
  high: { text: "High", className: "bg-red-500/15 text-red-600" },
  medium: { text: "Med", className: "bg-amber-500/15 text-amber-600" },
  low: { text: "Low", className: "bg-emerald-500/15 text-emerald-600" },
}

interface ProjectCardProps {
  project: Project
  index: number
  isSelected: boolean
  onSelect: (project: Project) => void
}

export function ProjectCard({ project, index, isSelected, onSelect }: ProjectCardProps) {
  const priority = priorityLabels[project.priority]

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.3 + index * 0.06, type: "spring", stiffness: 300, damping: 25 }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onSelect(project)}
      className={cn(
        "glass rounded-[20px] p-5 cursor-pointer transition-shadow",
        isSelected && "ring-2 ring-foreground/20 shadow-lg"
      )}
      role="button"
      tabIndex={0}
      aria-selected={isSelected}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          onSelect(project)
        }
      }}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className={cn("h-2 w-2 rounded-full", statusColors[project.status])} />
          <span className="text-xs font-medium capitalize text-muted-foreground">
            {project.status}
          </span>
        </div>
        <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-semibold", priority.className)}>
          {priority.text}
        </span>
      </div>

      {/* Title */}
      <h3 className="text-sm font-semibold tracking-tight text-foreground mb-1 text-balance">
        {project.name}
      </h3>
      <p className="text-xs text-muted-foreground mb-4 line-clamp-2 leading-relaxed">
        {project.description}
      </p>

      {/* Progress bar with concentric radius: parent rounded-full -> child rounded-full */}
      <div className="mb-3">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[10px] font-medium text-muted-foreground">Progress</span>
          <span className="text-[10px] font-semibold text-foreground">{project.progress}%</span>
        </div>
        <div className="h-1.5 w-full rounded-full bg-foreground/5">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${project.progress}%` }}
            transition={{ delay: 0.5 + index * 0.06, duration: 0.8, ease: "easeOut" }}
            className="h-full rounded-full bg-primary"
          />
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between">
        <div className="flex -space-x-1.5">
          {project.team.map((member) => (
            <div
              key={member}
              className="flex h-6 w-6 items-center justify-center rounded-full bg-foreground/10 text-[9px] font-semibold text-foreground ring-2 ring-white/40"
            >
              {member}
            </div>
          ))}
        </div>
        <span className="text-[10px] text-muted-foreground">
          {project.completedTasks}/{project.tasks} tasks
        </span>
      </div>
    </motion.div>
  )
}
