"use client"

import { useState } from "react"
import Link from "next/link"
import { MoreHorizontal, Search, UserPlus, X } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export default function AdminUsersPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedRole, setSelectedRole] = useState("all")
  const [selectedStatus, setSelectedStatus] = useState("all")

  // Filter users based on search query, role, and status
  const filteredUsers = allUsers.filter((user) => {
    const matchesSearch =
      searchQuery === "" ||
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.address.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesRole = selectedRole === "all" || user.role.toLowerCase() === selectedRole.toLowerCase()
    const matchesStatus = selectedStatus === "all" || user.status.toLowerCase() === selectedStatus.toLowerCase()

    return matchesSearch && matchesRole && matchesStatus
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">User Management</h1>
          <p className="text-muted-foreground">Manage user accounts and permissions.</p>
        </div>
        <Button className="bg-emerald-600 hover:bg-emerald-700 self-start">
          <UserPlus className="mr-2 h-4 w-4" />
          Add User
        </Button>
      </div>

      <Card className="shadow-sm">
        <CardHeader className="pb-3">
          <div className="flex flex-col md:flex-row justify-between gap-4">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search by name, email, or address..."
                className="pl-8 w-full"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-0 top-0 h-9 w-9"
                  onClick={() => setSearchQuery("")}
                >
                  <X className="h-4 w-4" />
                  <span className="sr-only">Clear search</span>
                </Button>
              )}
            </div>
            <div className="flex gap-2">
              <Select value={selectedRole} onValueChange={setSelectedRole}>
                <SelectTrigger className="w-[130px]">
                  <SelectValue placeholder="All Roles" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Filter by role</SelectLabel>
                    <SelectItem value="all">All Roles</SelectItem>
                    <SelectItem value="homeowner">Homeowner</SelectItem>
                    <SelectItem value="admin">Admin</SelectItem>
                    <SelectItem value="staff">Staff</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger className="w-[130px]">
                  <SelectValue placeholder="All Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Filter by status</SelectLabel>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="relative overflow-x-auto rounded-md">
            <table className="w-full text-sm text-left">
              <thead className="text-xs uppercase bg-emerald-50 text-emerald-800">
                <tr>
                  <th scope="col" className="px-6 py-3">
                    User
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Role
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Status
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Joined
                  </th>
                  <th scope="col" className="px-6 py-3 text-right">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filteredUsers.length > 0 ? (
                  filteredUsers.map((user, index) => (
                    <tr key={index} className="bg-white hover:bg-emerald-50/50">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <Avatar className="h-8 w-8 border">
                            <AvatarImage src={`/placeholder.svg?height=32&width=32&text=${user.name.charAt(0)}`} />
                            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="font-medium">{user.name}</div>
                            <div className="text-xs text-muted-foreground">{user.email}</div>
                            {user.address && <div className="text-xs text-muted-foreground">{user.address}</div>}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <Badge
                          variant="outline"
                          className={`${
                            user.role === "Admin"
                              ? "border-purple-200 bg-purple-50 text-purple-700"
                              : user.role === "Staff"
                                ? "border-blue-200 bg-blue-50 text-blue-700"
                                : "border-emerald-200 bg-emerald-50 text-emerald-700"
                          }`}
                        >
                          {user.role}
                        </Badge>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center">
                          <div
                            className={`h-2.5 w-2.5 rounded-full mr-2 ${
                              user.status === "Active" ? "bg-emerald-500" : "bg-amber-500"
                            }`}
                          ></div>
                          {user.status}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm">{user.joined}</td>
                      <td className="px-6 py-4 text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <MoreHorizontal className="h-4 w-4" />
                              <span className="sr-only">Open menu</span>
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-[160px]">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuItem>
                              <Link href={`/admin/users/${index}`} className="flex w-full">
                                View Profile
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem>Edit User</DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-red-600">
                              {user.status === "Active" ? "Deactivate" : "Activate"}
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center">
                      <div className="flex flex-col items-center justify-center">
                        <div className="rounded-full bg-emerald-50 p-3 mb-4">
                          <Search className="h-6 w-6 text-emerald-500" />
                        </div>
                        <h3 className="text-lg font-medium">No users found</h3>
                        <p className="text-sm text-muted-foreground mt-1">
                          Try adjusting your search or filter to find what you're looking for.
                        </p>
                        <Button
                          variant="outline"
                          className="mt-4"
                          onClick={() => {
                            setSearchQuery("")
                            setSelectedRole("all")
                            setSelectedStatus("all")
                          }}
                        >
                          Reset filters
                        </Button>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between px-6 py-4 bg-white border-t">
            <div className="text-sm text-muted-foreground">
              Showing <span className="font-medium">{filteredUsers.length}</span> of{" "}
              <span className="font-medium">{allUsers.length}</span> users
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" disabled>
                Previous
              </Button>
              <Button variant="outline" size="sm" className="bg-emerald-50">
                1
              </Button>
              <Button variant="outline" size="sm">
                2
              </Button>
              <Button variant="outline" size="sm">
                3
              </Button>
              <Button variant="outline" size="sm">
                Next
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle>User Statistics</CardTitle>
          <CardDescription>Overview of user accounts and activity</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-emerald-50 rounded-lg p-4">
              <div className="text-sm text-emerald-700 font-medium">Total Users</div>
              <div className="text-3xl font-bold mt-1">{allUsers.length}</div>
              <div className="text-xs text-emerald-600 mt-1">+3 this month</div>
            </div>
            <div className="bg-emerald-50 rounded-lg p-4">
              <div className="text-sm text-emerald-700 font-medium">Active Users</div>
              <div className="text-3xl font-bold mt-1">
                {allUsers.filter((user) => user.status === "Active").length}
              </div>
              <div className="text-xs text-emerald-600 mt-1">
                {Math.round((allUsers.filter((user) => user.status === "Active").length / allUsers.length) * 100)}% of
                total
              </div>
            </div>
            <div className="bg-emerald-50 rounded-lg p-4">
              <div className="text-sm text-emerald-700 font-medium">Homeowners</div>
              <div className="text-3xl font-bold mt-1">
                {allUsers.filter((user) => user.role === "Homeowner").length}
              </div>
              <div className="text-xs text-emerald-600 mt-1">Primary user type</div>
            </div>
            <div className="bg-emerald-50 rounded-lg p-4">
              <div className="text-sm text-emerald-700 font-medium">Administrators</div>
              <div className="text-3xl font-bold mt-1">{allUsers.filter((user) => user.role === "Admin").length}</div>
              <div className="text-xs text-emerald-600 mt-1">System managers</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

const allUsers = [
  {
    name: "John Doe",
    email: "john.doe@example.com",
    role: "Homeowner",
    status: "Active",
    joined: "January 15, 2023",
    address: "Block 1, Lot 5",
    department: "",
  },
  {
    name: "Sarah Johnson",
    email: "sarah.johnson@example.com",
    role: "Homeowner",
    status: "Active",
    joined: "February 20, 2023",
    address: "Block 3, Lot 12",
    department: "",
  },
  {
    name: "Michael Smith",
    email: "michael.smith@example.com",
    role: "Homeowner",
    status: "Active",
    joined: "March 10, 2023",
    address: "Block 5, Lot 8",
    department: "",
  },
  {
    name: "Emily Wilson",
    email: "emily.wilson@example.com",
    role: "Homeowner",
    status: "Active",
    joined: "April 5, 2023",
    address: "Block 2, Lot 3",
    department: "",
  },
  {
    name: "Robert Brown",
    email: "robert.brown@example.com",
    role: "Homeowner",
    status: "Inactive",
    joined: "May 12, 2023",
    address: "Block 4, Lot 7",
    department: "",
  },
  {
    name: "Admin User",
    email: "admin@example.com",
    role: "Admin",
    status: "Active",
    joined: "January 1, 2023",
    address: "",
    department: "Management",
  },
  {
    name: "Jane Smith",
    email: "jane.smith@example.com",
    role: "Admin",
    status: "Active",
    joined: "January 5, 2023",
    address: "",
    department: "Finance",
  },
  {
    name: "David Johnson",
    email: "david.johnson@example.com",
    role: "Staff",
    status: "Active",
    joined: "February 1, 2023",
    address: "",
    department: "Maintenance",
  },
  {
    name: "Lisa Williams",
    email: "lisa.williams@example.com",
    role: "Staff",
    status: "Active",
    joined: "March 1, 2023",
    address: "",
    department: "Security",
  },
]
