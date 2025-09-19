"use client"

import type React from "react"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  BarChart,
  Bell,
  Building,
  Calendar,
  ClipboardCheck,
  FileText,
  Home,
  LogOut,
  MessageSquare,
  Settings,
  Shield,
  Users,
  Wrench,
} from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

export default function StaffSidebar() {
  const pathname = usePathname()

  const isActive = (path: string) => {
    return pathname === path
  }

  return (
    <div className="flex h-full flex-col border-r border-green-700 bg-green-600 shadow-lg shadow-green-700/20">
      {/* Header */}
      <div className="flex flex-col items-start gap-2 px-4 py-4">
        <div className="flex items-center gap-2">
          <Building className="h-6 w-6 text-white" />
          <span className="font-bold text-lg text-white">Balay Dako</span>
        </div>
        <div className="flex w-full items-center gap-4 rounded-md border border-green-500 bg-green-500/50 p-2 transition-all duration-300 hover:bg-green-500">
          <Avatar className="h-8 w-8 border-2 border-white">
            <AvatarImage src="/placeholder.svg?height=32&width=32" alt="Staff" />
            <AvatarFallback className="bg-green-700 text-white">ST</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="text-sm font-medium text-white">Staff Member</span>
            <span className="text-xs text-green-100">Maintenance Staff</span>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="mx-4 h-px bg-green-500" />

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto p-2">
        <nav className="space-y-1">
          <NavItem
            href="/staff/dashboard"
            icon={<Home className="h-5 w-5" />}
            label="Dashboard"
            isActive={isActive("/staff/dashboard")}
          />
          <NavItem
            href="/staff/tasks"
            icon={<ClipboardCheck className="h-5 w-5" />}
            label="Tasks"
            isActive={isActive("/staff/tasks")}
            badge={<Badge className="ml-auto bg-green-300 text-green-800">5</Badge>}
          />
          <NavItem
            href="/staff/residents"
            icon={<Users className="h-5 w-5" />}
            label="Residents"
            isActive={isActive("/staff/residents")}
          />
          <NavItem
            href="/staff/announcements"
            icon={<Bell className="h-5 w-5" />}
            label="Announcements"
            isActive={isActive("/staff/announcements")}
          />
          <NavItem
            href="/staff/facilities"
            icon={<Calendar className="h-5 w-5" />}
            label="Facilities"
            isActive={isActive("/staff/facilities")}
          />
          <NavItem
            href="/staff/requests"
            icon={<Wrench className="h-5 w-5" />}
            label="Service Requests"
            isActive={isActive("/staff/requests")}
            badge={<Badge className="ml-auto bg-amber-300 text-amber-800">3</Badge>}
          />
          <NavItem
            href="/staff/documents"
            icon={<FileText className="h-5 w-5" />}
            label="Documents"
            isActive={isActive("/staff/documents")}
          />
          <NavItem
            href="/staff/forum"
            icon={<MessageSquare className="h-5 w-5" />}
            label="Community Forum"
            isActive={isActive("/staff/forum")}
          />
          <NavItem
            href="/staff/security"
            icon={<Shield className="h-5 w-5" />}
            label="Security"
            isActive={isActive("/staff/security")}
          />
          <NavItem
            href="/staff/reports"
            icon={<BarChart className="h-5 w-5" />}
            label="Reports"
            isActive={isActive("/staff/reports")}
          />
        </nav>
      </div>

      {/* Divider */}
      <div className="mx-4 h-px bg-green-500" />

      {/* Footer */}
      <div className="p-2">
        <nav className="space-y-1">
          <NavItem
            href="/staff/settings"
            icon={<Settings className="h-5 w-5" />}
            label="Settings"
            isActive={isActive("/staff/settings")}
          />
          <NavItem href="/" icon={<LogOut className="h-5 w-5" />} label="Logout" isActive={false} />
        </nav>
      </div>
    </div>
  )
}

// Helper component for navigation items
function NavItem({
  href,
  icon,
  label,
  isActive,
  badge,
}: {
  href: string
  icon: React.ReactNode
  label: string
  isActive: boolean
  badge?: React.ReactNode
}) {
  return (
    <Link
      href={href}
      className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-all duration-300 ${
        isActive ? "bg-green-700 text-white" : "text-white hover:bg-green-500"
      }`}
    >
      <div
        className={`mr-3 transition-all duration-300 ${
          isActive ? "text-green-100" : "text-green-200 group-hover:text-white"
        }`}
      >
        {icon}
      </div>
      {label}
      {badge}
    </Link>
  )
}
