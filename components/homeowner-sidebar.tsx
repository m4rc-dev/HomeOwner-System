"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Bell,
  Building,
  Calendar,
  CreditCard,
  FileText,
  Home,
  LogOut,
  MessageSquare,
  Settings,
  User,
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

export default function HomeownerSidebar() {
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
              <AvatarImage src="/placeholder.svg?height=32&width=32" alt="User" />
              <AvatarFallback className="bg-green-700 text-white">JD</AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="text-sm font-medium text-white">John Doe</span>
              <span className="text-xs text-green-100">Block 1, Lot 5</span>
            </div>
          </div>
        </SidebarHeader>
        <SidebarSeparator className="bg-green-500" />
        <SidebarContent className="bg-green-600">
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={isActive("/homeowner/dashboard")}>
                <Link href="/homeowner/dashboard" className="text-white hover:bg-green-500">
                  <Home className="h-5 w-5 text-green-100" />
                  <span>Dashboard</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={isActive("/homeowner/announcements")}>
                <Link href="/homeowner/announcements" className="text-white hover:bg-green-500">
                  <Bell className="h-5 w-5 text-green-100" />
                  <span>Announcements</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={isActive("/homeowner/payments")}>
                <Link href="/homeowner/payments" className="text-white hover:bg-green-500">
                  <CreditCard className="h-5 w-5 text-green-100" />
                  <span>Payments</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={isActive("/homeowner/requests")}>
                <Link href="/homeowner/requests" className="text-white hover:bg-green-500">
                  <Wrench className="h-5 w-5 text-green-100" />
                  <span>Service Requests</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={isActive("/homeowner/reservations")}>
                <Link href="/homeowner/reservations" className="text-white hover:bg-green-500">
                  <Calendar className="h-5 w-5 text-green-100" />
                  <span>Facility Reservations</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={isActive("/homeowner/documents")}>
                <Link href="/homeowner/documents" className="text-white hover:bg-green-500">
                  <FileText className="h-5 w-5 text-green-100" />
                  <span>Documents</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={isActive("/homeowner/forum")}>
                <Link href="/homeowner/forum" className="text-white hover:bg-green-500">
                  <MessageSquare className="h-5 w-5 text-green-100" />
                  <span>Community Forum</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
        <SidebarSeparator className="bg-green-500" />
        <SidebarFooter className="bg-green-600">
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={isActive("/homeowner/profile")}>
                <Link href="/homeowner/profile" className="text-white hover:bg-green-500">
                  <User className="h-5 w-5 text-green-100" />
                  <span>My Profile</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={isActive("/homeowner/settings")}>
                <Link href="/homeowner/settings" className="text-white hover:bg-green-500">
                  <Settings className="h-5 w-5 text-green-100" />
                  <span>Settings</span>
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
