"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { MeshGradient } from "@/components/mesh-gradient"
import { GlassSidebar } from "@/components/glass-sidebar"
import { MetricCard } from "@/components/metric-card"
import { ProjectCard } from "@/components/project-card"
import { DetailPanel } from "@/components/detail-panel"
import { ActivityFeed } from "@/components/activity-feed"
import { TeamWidget } from "@/components/team-widget"
import { metrics, projects, type Project } from "@/lib/data"

export default function Page() {
  const [activeSection, setActiveSection] = useState("dashboard")
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  return (
    <div className="relative flex h-screen w-screen">
      <MeshGradient />
      <GlassSidebar
        activeSection={activeSection}
        onSectionChange={setActiveSection}
      />

      {/* Main content area - offset for sidebar */}
      <main className="ml-[252px] flex-1 overflow-y-auto p-6 pr-6">
        {/* Floating header */}
        <motion.header
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="glass rounded-[20px] px-6 py-4 mb-6 flex items-center justify-between"
        >
          <div>
            <h1 className="text-lg font-semibold tracking-tight text-foreground">
              Dashboard
            </h1>
            <p className="text-xs text-muted-foreground mt-0.5">
              Welcome back, Jane. Here is your project overview.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="rounded-full bg-foreground/5 px-4 py-2 text-xs font-medium text-foreground hover:bg-foreground/10 transition-colors min-h-[44px]"
            >
              This Week
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="rounded-full bg-foreground/90 px-4 py-2 text-xs font-medium text-background min-h-[44px] hover:bg-foreground transition-colors"
            >
              New Project
            </motion.button>
          </div>
        </motion.header>

        <div className="flex gap-6">
          {/* Left column - metrics, projects, activity */}
          <div className={selectedProject ? "flex-1 min-w-0" : "flex-1"}>
            {/* Metrics Bento Grid */}
            <div className="grid grid-cols-2 gap-4 mb-6 xl:grid-cols-4">
              {metrics.map((metric, i) => (
                <MetricCard key={metric.label} metric={metric} index={i} />
              ))}
            </div>

            {/* Projects Section */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.25 }}
              className="mb-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-semibold tracking-tight text-foreground">
                  Projects
                </h2>
                <span className="text-xs text-muted-foreground">
                  {projects.filter((p) => p.status === "active").length} active
                </span>
              </div>
              <div className={selectedProject ? "grid grid-cols-2 gap-4" : "grid grid-cols-2 gap-4 xl:grid-cols-3"}>
                {projects.map((project, i) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={i}
                    isSelected={selectedProject?.id === project.id}
                    onSelect={setSelectedProject}
                  />
                ))}
              </div>
            </motion.div>

            {/* Bottom row: Activity + Team */}
            <div className={selectedProject ? "grid grid-cols-1 gap-4 pb-6" : "grid grid-cols-1 gap-4 pb-6 xl:grid-cols-2"}>
              <ActivityFeed />
              <TeamWidget />
            </div>
          </div>

          {/* Right detail panel */}
          <AnimatePresence>
            {selectedProject && (
              <motion.div
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 340, opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="shrink-0 overflow-hidden"
              >
                <div className="w-[340px] h-[calc(100vh-120px)] sticky top-0">
                  <DetailPanel
                    project={selectedProject}
                    onClose={() => setSelectedProject(null)}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  )
}
