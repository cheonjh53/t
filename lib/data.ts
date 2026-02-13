export interface Project {
  id: string
  name: string
  status: "active" | "completed" | "paused"
  progress: number
  team: string[]
  dueDate: string
  tasks: number
  completedTasks: number
  priority: "high" | "medium" | "low"
  description: string
}

export interface TeamMember {
  id: string
  name: string
  role: string
  avatar: string
  status: "online" | "away" | "offline"
  activeTasks: number
}

export interface Metric {
  label: string
  value: string
  change: number
  trend: number[]
}

export const metrics: Metric[] = [
  {
    label: "Active Projects",
    value: "12",
    change: 8.2,
    trend: [30, 40, 35, 50, 49, 60, 70, 65, 72],
  },
  {
    label: "Tasks Completed",
    value: "284",
    change: 12.5,
    trend: [20, 25, 30, 28, 35, 40, 38, 45, 50],
  },
  {
    label: "Team Velocity",
    value: "94.2%",
    change: 3.1,
    trend: [80, 82, 85, 83, 88, 90, 92, 91, 94],
  },
  {
    label: "Avg Cycle Time",
    value: "3.2d",
    change: -15.3,
    trend: [5, 4.8, 4.5, 4.2, 4, 3.8, 3.5, 3.3, 3.2],
  },
]

export const projects: Project[] = [
  {
    id: "p1",
    name: "Design System v3",
    status: "active",
    progress: 72,
    team: ["JD", "AK", "ML"],
    dueDate: "Mar 15",
    tasks: 48,
    completedTasks: 35,
    priority: "high",
    description:
      "Complete overhaul of the component library with new design tokens, accessibility improvements, and Liquid Glass aesthetic.",
  },
  {
    id: "p2",
    name: "Mobile App Launch",
    status: "active",
    progress: 45,
    team: ["SR", "TW"],
    dueDate: "Apr 02",
    tasks: 64,
    completedTasks: 29,
    priority: "high",
    description:
      "Native iOS and Android application launch with push notifications, offline mode, and biometric authentication.",
  },
  {
    id: "p3",
    name: "API Gateway",
    status: "active",
    progress: 88,
    team: ["AK", "JD", "PL", "SR"],
    dueDate: "Feb 28",
    tasks: 32,
    completedTasks: 28,
    priority: "medium",
    description:
      "Unified API gateway with rate limiting, caching layer, and real-time analytics dashboard for all microservices.",
  },
  {
    id: "p4",
    name: "Analytics Dashboard",
    status: "paused",
    progress: 30,
    team: ["ML", "TW"],
    dueDate: "May 10",
    tasks: 40,
    completedTasks: 12,
    priority: "low",
    description:
      "Real-time analytics dashboard with customizable widgets, export capabilities, and team performance tracking.",
  },
  {
    id: "p5",
    name: "Cloud Migration",
    status: "completed",
    progress: 100,
    team: ["PL", "AK"],
    dueDate: "Jan 30",
    tasks: 55,
    completedTasks: 55,
    priority: "high",
    description:
      "Full infrastructure migration to cloud-native architecture with containerization and auto-scaling.",
  },
  {
    id: "p6",
    name: "Security Audit",
    status: "active",
    progress: 60,
    team: ["SR", "JD"],
    dueDate: "Mar 20",
    tasks: 24,
    completedTasks: 14,
    priority: "medium",
    description:
      "Comprehensive security audit covering authentication, data encryption, and compliance requirements.",
  },
]

export const teamMembers: TeamMember[] = [
  { id: "t1", name: "Jane Doe", role: "Product Lead", avatar: "JD", status: "online", activeTasks: 8 },
  { id: "t2", name: "Alex Kim", role: "Engineer", avatar: "AK", status: "online", activeTasks: 12 },
  { id: "t3", name: "Maya Lin", role: "Designer", avatar: "ML", status: "away", activeTasks: 6 },
  { id: "t4", name: "Sam Rivera", role: "Engineer", avatar: "SR", status: "online", activeTasks: 10 },
  { id: "t5", name: "Tom Wright", role: "QA Lead", avatar: "TW", status: "offline", activeTasks: 5 },
  { id: "t6", name: "Pat Lee", role: "DevOps", avatar: "PL", status: "online", activeTasks: 7 },
]

export const recentActivity = [
  { id: "a1", user: "AK", action: "merged PR #342", project: "API Gateway", time: "2m ago" },
  { id: "a2", user: "ML", action: "uploaded 12 new assets", project: "Design System v3", time: "15m ago" },
  { id: "a3", user: "SR", action: "resolved 3 critical bugs", project: "Mobile App Launch", time: "1h ago" },
  { id: "a4", user: "JD", action: "updated project roadmap", project: "Design System v3", time: "2h ago" },
  { id: "a5", user: "PL", action: "deployed staging build", project: "Cloud Migration", time: "3h ago" },
]
