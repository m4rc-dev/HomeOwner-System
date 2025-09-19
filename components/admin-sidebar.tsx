"use client"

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
  MessageSquare,
  Settings,
  Shield,
  Users,
  Wrench,
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarSeparator,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default function AdminSidebar() {
  const pathname = usePathname()

  const isActive = (path: string) => {
    return pathname === path
  }

  return (
    <SidebarProvider defaultOpen={true}>
      <Sidebar className="z-10 bg-green-600 border-r border-green-700">
        <SidebarHeader className="flex flex-col items-start gap-2 px-4 py-2 bg-green-600">
          <div className="flex items-center gap-2">
            <Building className="h-6 w-6 text-white" />
            <span className="font-bold text-lg text-white">Balay Dako</span>
          </div>
          <div className="flex w-full items-center gap-4 rounded-md border border-green-500 bg-green-500/50 p-2 transition-all duration-300 hover:bg-green-500">
            <Avatar className="h-8 w-8 border-2 border-white">
              <AvatarImage src="/placeholder.svg?height=32&width=32" alt="Admin" />
              <AvatarFallback className="bg-green-700 text-white">AD</AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="text-sm font-medium text-white">Admin User</span>
              <span className="text-xs text-green-100">Administrator</span>
            </div>
          </div>
        </SidebarHeader>
        <SidebarSeparator className="bg-green-500" />
        <SidebarContent className="bg-green-600">
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={isActive("/admin/dashboard")}>
                <Link href="/admin/dashboard" className="text-white hover:bg-green-500">
                  <Home className="h-5 w-5 text-green-100" />
                  <span>Dashboard</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={isActive("/admin/users")}>
                <Link href="/admin/users" className="text-white hover:bg-green-500">
                  <Users className="h-5 w-5 text-green-100" />
                  <span>User Management</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={isActive("/admin/announcements")}>
                <Link href="/admin/announcements" className="text-white hover:bg-green-500">
                  <Bell className="h-5 w-5 text-green-100" />
                  <span>Announcements</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={isActive("/admin/billing")}>
                <Link href="/admin/billing" className="text-white hover:bg-green-500">
                  <CreditCard className="h-5 w-5 text-green-100" />
                  <span>Billing & Payments</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={isActive("/admin/facilities")}>
                <Link href="/admin/facilities" className="text-white hover:bg-green-500">
                  <Calendar className="h-5 w-5 text-green-100" />
                  <span>Facility Management</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={isActive("/admin/requests")}>
                <Link href="/admin/requests" className="text-white hover:bg-green-500">
                  <Wrench className="h-5 w-5 text-green-100" />
                  <span>Service Requests</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={isActive("/admin/documents")}>
                <Link href="/admin/documents" className="text-white hover:bg-green-500">
                  <FileText className="h-5 w-5 text-green-100" />
                  <span>Document Management</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={isActive("/admin/forum")}>
                <Link href="/admin/forum" className="text-white hover:bg-green-500">
                  <MessageSquare className="h-5 w-5 text-green-100" />
                  <span>Community Forum</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={isActive("/admin/security")}>
                <Link href="/admin/security" className="text-white hover:bg-green-500">
                  <Shield className="h-5 w-5 text-green-100" />
                  <span>Security Management</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={isActive("/admin/reports")}>
                <Link href="/admin/reports" className="text-white hover:bg-green-500">
                  <BarChart className="h-5 w-5 text-green-100" />
                  <span>Reports & Analytics</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
        <SidebarSeparator className="bg-green-500" />
        <SidebarFooter className="bg-green-600">
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={isActive("/admin/settings")}>
                <Link href="/admin/settings" className="text-white hover:bg-green-500">
                  <Settings className="h-5 w-5 text-green-100" />
                  <span>System Settings</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild>
                <Link href="/" className="text-white hover:bg-green-500">
                  <LogOut className="h-5 w-5 text-green-100" />
                  <span>Logout</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
        <SidebarTrigger className="absolute right-4 top-4 md:hidden text-white" />
      </Sidebar>
    </SidebarProvider>
  )
}
