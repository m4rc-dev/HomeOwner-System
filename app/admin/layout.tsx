"use client"

import type React from "react"

import { useState, type ReactNode } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  BarChart,
  Bell,
  Building,
  Calendar,
  CreditCard,
  FileText,
  Home,
  LogOut,
  Menu,
  MessageSquare,
  Settings,
  Shield,
  Users,
  Wrench,
  X,
} from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent } from "@/components/ui/sheet"

export default function AdminLayout({ children }: { children: ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Static sidebar for desktop */}
      <div className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 z-30">
        <div className="flex flex-col flex-grow border-r border-green-200 bg-green-50">
          <div className="flex items-center flex-shrink-0 px-4 py-4">
            <Building className="h-6 w-6 text-slate-800 mr-2" />
            <span className="font-bold text-lg">Balay Dako</span>
          </div>
          <div className="px-4 py-2">
            <div className="flex w-full items-center gap-4 rounded-md border p-2">
              <Avatar className="h-8 w-8">
                <AvatarImage src="/placeholder.svg?height=32&width=32" alt="Admin" />
                <AvatarFallback>AD</AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <span className="text-sm font-medium">Admin User</span>
                <span className="text-xs text-muted-foreground">Administrator</span>
              </div>
            </div>
          </div>
          <div className="mt-5 flex-grow flex flex-col overflow-y-auto">
            <nav className="flex-1 px-2 space-y-1">
              <SidebarLink href="/admin/dashboard" icon={<Home className="h-5 w-5" />} label="Dashboard" />
              <SidebarLink href="/admin/users" icon={<Users className="h-5 w-5" />} label="User Management" />
              <SidebarLink href="/admin/announcements" icon={<Bell className="h-5 w-5" />} label="Announcements" />
              <SidebarLink href="/admin/billing" icon={<CreditCard className="h-5 w-5" />} label="Billing & Payments" />
              <SidebarLink
                href="/admin/facilities"
                icon={<Calendar className="h-5 w-5" />}
                label="Facility Management"
              />
              <SidebarLink href="/admin/requests" icon={<Wrench className="h-5 w-5" />} label="Service Requests" />
              <SidebarLink
                href="/admin/documents"
                icon={<FileText className="h-5 w-5" />}
                label="Document Management"
              />
              <SidebarLink href="/admin/forum" icon={<MessageSquare className="h-5 w-5" />} label="Community Forum" />
              <SidebarLink href="/admin/security" icon={<Shield className="h-5 w-5" />} label="Security Management" />
              <SidebarLink href="/admin/reports" icon={<BarChart className="h-5 w-5" />} label="Reports & Analytics" />

              <div className="pt-4 mt-4 border-t border-gray-200">
                <SidebarLink href="/admin/settings" icon={<Settings className="h-5 w-5" />} label="System Settings" />
                <SidebarLink href="/" icon={<LogOut className="h-5 w-5" />} label="Logout" />
              </div>
            </nav>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <SheetContent side="left" className="p-0 w-64 bg-green-50">
          <div className="flex flex-col h-full bg-green-50">
            <div className="flex items-center justify-between p-4 border-b border-green-200">
              <div className="flex items-center">
                <Building className="h-6 w-6 text-green-600 mr-2" />
                <span className="font-bold text-lg text-green-800">Balay Dako</span>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(false)}>
                <X className="h-5 w-5 text-green-600" />
              </Button>
            </div>
            <div className="px-4 py-2">
              <div className="flex w-full items-center gap-4 rounded-md border p-2">
                <Avatar className="h-8 w-8">
                  <AvatarImage src="/placeholder.svg?height=32&width=32" alt="Admin" />
                  <AvatarFallback>AD</AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                  <span className="text-sm font-medium">Admin User</span>
                  <span className="text-xs text-muted-foreground">Administrator</span>
                </div>
              </div>
            </div>
            <div className="flex-grow overflow-y-auto">
              <nav className="flex-1 px-2 py-4 space-y-1">
                <SidebarLink href="/admin/dashboard" icon={<Home className="h-5 w-5" />} label="Dashboard" />
                <SidebarLink href="/admin/users" icon={<Users className="h-5 w-5" />} label="User Management" />
                <SidebarLink href="/admin/announcements" icon={<Bell className="h-5 w-5" />} label="Announcements" />
                <SidebarLink
                  href="/admin/billing"
                  icon={<CreditCard className="h-5 w-5" />}
                  label="Billing & Payments"
                />
                <SidebarLink
                  href="/admin/facilities"
                  icon={<Calendar className="h-5 w-5" />}
                  label="Facility Management"
                />
                <SidebarLink href="/admin/requests" icon={<Wrench className="h-5 w-5" />} label="Service Requests" />
                <SidebarLink
                  href="/admin/documents"
                  icon={<FileText className="h-5 w-5" />}
                  label="Document Management"
                />
                <SidebarLink href="/admin/forum" icon={<MessageSquare className="h-5 w-5" />} label="Community Forum" />
                <SidebarLink href="/admin/security" icon={<Shield className="h-5 w-5" />} label="Security Management" />
                <SidebarLink
                  href="/admin/reports"
                  icon={<BarChart className="h-5 w-5" />}
                  label="Reports & Analytics"
                />

                <div className="pt-4 mt-4 border-t border-gray-200">
                  <SidebarLink href="/admin/settings" icon={<Settings className="h-5 w-5" />} label="System Settings" />
                  <SidebarLink href="/" icon={<LogOut className="h-5 w-5" />} label="Logout" />
                </div>
              </nav>
            </div>
          </div>
        </SheetContent>
      </Sheet>

      {/* Content area */}
      <div className="flex flex-col flex-1 md:ml-64">
        {/* Mobile header */}
        <div className="md:hidden sticky top-0 z-20 flex items-center justify-between p-4 bg-white border-b">
          <div className="flex items-center">
            <Building className="h-6 w-6 text-slate-800 mr-2" />
            <span className="font-bold text-lg">Balay Dako</span>
          </div>
          <Button variant="outline" size="icon" onClick={() => setMobileMenuOpen(true)}>
            <Menu className="h-5 w-5" />
          </Button>
        </div>

        {/* Main content */}
        <main className="flex-1 w-full max-w-full p-6">{children}</main>
      </div>
    </div>
  )
}

// Helper component for sidebar links
function SidebarLink({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  const pathname = usePathname()
  const isActive = pathname === href

  return (
    <Link
      href={href}
      className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md ${
        isActive ? "bg-green-100 text-green-900" : "text-green-700 hover:bg-green-50 hover:text-green-900"
      }`}
    >
      <div className={`mr-3 ${isActive ? "text-green-600" : "text-green-500 group-hover:text-green-600"}`}>{icon}</div>
      {label}
    </Link>
  )
}
