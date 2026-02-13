"use client"

import { motion } from "framer-motion"
import {
  LayoutDashboard,
  FolderKanban,
  Users,
  BarChart3,
  Settings,
  Bell,
  Search,
  type LucideIcon,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface NavItem {
  icon: LucideIcon
  label: string
  id: string
}

const navItems: NavItem[] = [
  { icon: LayoutDashboard, label: "Dashboard", id: "dashboard" },
  { icon: FolderKanban, label: "Projects", id: "projects" },
  { icon: Users, label: "Team", id: "team" },
  { icon: BarChart3, label: "Analytics", id: "analytics" },
  { icon: Bell, label: "Notifications", id: "notifications" },
  { icon: Settings, label: "Settings", id: "settings" },
]

interface GlassSidebarProps {
  activeSection: string
  onSectionChange: (section: string) => void
}

export function GlassSidebar({ activeSection, onSectionChange }: GlassSidebarProps) {
  return (
    <motion.aside
      initial={{ x: -80, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="fixed left-4 top-4 bottom-4 z-40 flex w-[220px] flex-col glass rounded-[32px] p-3"
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-3 pt-2 pb-4">
        <div className="flex h-9 w-9 items-center justify-center rounded-[12px] bg-foreground/90">
          <span className="text-sm font-bold text-background tracking-tight">LG</span>
        </div>
        <span className="text-sm font-semibold tracking-tight text-foreground">Liquid Glass</span>
      </div>

      {/* Search */}
      <div className="mb-3 px-1">
        <div className="flex items-center gap-2 rounded-full bg-foreground/5 px-3 py-2">
          <Search className="h-4 w-4 text-muted-foreground" />
          <span className="text-xs text-muted-foreground">Search...</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex flex-1 flex-col gap-1 px-1" role="navigation" aria-label="Main navigation">
        {navItems.map((item) => {
          const isActive = activeSection === item.id
          return (
            <motion.button
              key={item.id}
              onClick={() => onSectionChange(item.id)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={cn(
                "relative flex items-center gap-3 rounded-full px-4 py-2.5 text-sm font-medium transition-colors min-h-[44px]",
                isActive
                  ? "text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
              aria-current={isActive ? "page" : undefined}
            >
              {isActive && (
                <motion.div
                  layoutId="activeNav"
                  className="absolute inset-0 rounded-full bg-foreground/90"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <item.icon className="relative z-10 h-[18px] w-[18px]" />
              <span className="relative z-10">{item.label}</span>
            </motion.button>
          )
        })}
      </nav>

      {/* User */}
      <div className="mt-auto px-1 pb-1">
        <div className="flex items-center gap-3 rounded-[16px] p-3 glass-subtle">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
            JD
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-medium text-foreground">Jane Doe</span>
            <span className="text-[10px] text-muted-foreground">Product Lead</span>
          </div>
        </div>
      </div>
    </motion.aside>
  )
}
