"use client"

import type { ReactNode } from "react"
import StaffSidebar from "@/components/staff-sidebar"

export default function StaffLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-gradient-to-br from-green-50 to-slate-50">
      {/* Fixed width sidebar */}
      <div className="fixed inset-y-0 left-0 z-30 hidden w-64 md:block">
        <StaffSidebar />
      </div>

      {/* Mobile sidebar */}
      <div className="md:hidden">
        <StaffSidebar />
      </div>

      {/* Main content area with proper margin */}
      <div className="w-full md:ml-64">
        <main className="p-6">{children}</main>
      </div>
    </div>
  )
}
