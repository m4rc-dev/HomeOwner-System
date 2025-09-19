"use client"
import { useParams, useRouter } from "next/navigation"
import { ArrowLeft, Calendar, Edit, Mail, MapPin, Phone, Shield, User, Check, X } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function UserDetailPage() {
  const params = useParams()
  const router = useRouter()
  const userId = Number(params.id)

  // Check if user exists
  if (isNaN(userId) || userId < 0 || userId >= allUsers.length) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <h1 className="text-2xl font-bold">User not found</h1>
          <p className="text-muted-foreground mt-2">The user you're looking for doesn't exist.</p>
          <Button className="mt-4" onClick={() => router.push("/admin/users")}>
            Back to Users
          </Button>
        </div>
      </div>
    )
  }

  const user = allUsers[userId]

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <Button variant="outline" size="icon" onClick={() => router.push("/admin/users")}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <h1 className="text-3xl font-bold tracking-tight">User Profile</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-1 shadow-sm">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <Avatar className="h-24 w-24 border-4 border-emerald-100">
                <AvatarImage src={`/placeholder.svg?height=96&width=96&text=${user.name.charAt(0)}`} />
                <AvatarFallback className="text-3xl">{user.name.charAt(0)}</AvatarFallback>
              </Avatar>
            </div>
            <CardTitle>{user.name}</CardTitle>
            <CardDescription>{user.email}</CardDescription>
            <div className="mt-2">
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
              <Badge
                variant="outline"
                className={`ml-2 ${
                  user.status === "Active"
                    ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                    : "border-amber-200 bg-amber-50 text-amber-700"
                }`}
              >
                {user.status}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">{user.email}</span>
              </div>
              {user.address && (
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{user.address}</span>
                </div>
              )}
              {user.department && (
                <div className="flex items-center gap-3">
                  <Shield className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{user.department}</span>
                </div>
              )}
              <div className="flex items-center gap-3">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">Joined {user.joined}</span>
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button className="w-full bg-emerald-600 hover:bg-emerald-700">
              <Edit className="mr-2 h-4 w-4" />
              Edit Profile
            </Button>
          </CardFooter>
        </Card>

        <div className="md:col-span-2 space-y-6">
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Account Information</CardTitle>
              <CardDescription>Detailed information about this user account</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="activity">Activity</TabsTrigger>
                  <TabsTrigger value="permissions">Permissions</TabsTrigger>
                </TabsList>
                <TabsContent value="overview" className="pt-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <p className="text-sm font-medium">Full Name</p>
                      <p className="text-sm text-muted-foreground">{user.name}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-medium">Email</p>
                      <p className="text-sm text-muted-foreground">{user.email}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-medium">Role</p>
                      <p className="text-sm text-muted-foreground">{user.role}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-medium">Status</p>
                      <p className="text-sm text-muted-foreground">{user.status}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-medium">Join Date</p>
                      <p className="text-sm text-muted-foreground">{user.joined}</p>
                    </div>
                    {user.address && (
                      <div className="space-y-1">
                        <p className="text-sm font-medium">Address</p>
                        <p className="text-sm text-muted-foreground">{user.address}</p>
                      </div>
                    )}
                    {user.department && (
                      <div className="space-y-1">
                        <p className="text-sm font-medium">Department</p>
                        <p className="text-sm text-muted-foreground">{user.department}</p>
                      </div>
                    )}
                  </div>
                </TabsContent>
                <TabsContent value="activity" className="pt-4">
                  <div className="space-y-4">
                    <div className="border-l-2 border-emerald-200 pl-4 py-2">
                      <p className="text-sm font-medium">Logged in</p>
                      <p className="text-xs text-muted-foreground">Today at 9:42 AM</p>
                    </div>
                    <div className="border-l-2 border-emerald-200 pl-4 py-2">
                      <p className="text-sm font-medium">Updated profile information</p>
                      <p className="text-xs text-muted-foreground">Yesterday at 2:15 PM</p>
                    </div>
                    <div className="border-l-2 border-emerald-200 pl-4 py-2">
                      <p className="text-sm font-medium">Submitted maintenance request</p>
                      <p className="text-xs text-muted-foreground">April 20, 2025 at 10:30 AM</p>
                    </div>
                    <div className="border-l-2 border-emerald-200 pl-4 py-2">
                      <p className="text-sm font-medium">Made payment</p>
                      <p className="text-xs text-muted-foreground">April 15, 2025 at 3:45 PM</p>
                    </div>
                  </div>
                </TabsContent>
                <TabsContent value="permissions" className="pt-4">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium">Access Dashboard</p>
                        <p className="text-xs text-muted-foreground">Allow user to access the dashboard</p>
                      </div>
                      <div className="h-4 w-4 rounded-full bg-emerald-500 flex items-center justify-center">
                        <Check className="h-3 w-3 text-white" />
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium">Make Payments</p>
                        <p className="text-xs text-muted-foreground">Allow user to make payments</p>
                      </div>
                      <div className="h-4 w-4 rounded-full bg-emerald-500 flex items-center justify-center">
                        <Check className="h-3 w-3 text-white" />
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium">Submit Requests</p>
                        <p className="text-xs text-muted-foreground">Allow user to submit service requests</p>
                      </div>
                      <div className="h-4 w-4 rounded-full bg-emerald-500 flex items-center justify-center">
                        <Check className="h-3 w-3 text-white" />
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium">Access Admin Panel</p>
                        <p className="text-xs text-muted-foreground">Allow user to access admin features</p>
                      </div>
                      <div className="h-4 w-4 rounded-full bg-gray-200 flex items-center justify-center">
                        <X className="h-3 w-3 text-gray-500" />
                      </div>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Latest actions performed by this user</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="bg-emerald-100 rounded-full p-2">
                    <User className="h-4 w-4 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Updated profile information</p>
                    <p className="text-xs text-muted-foreground">Yesterday at 2:15 PM</p>
                    <p className="text-sm mt-1">Changed phone number and emergency contact details</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-emerald-100 rounded-full p-2">
                    <Mail className="h-4 w-4 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Sent message to admin</p>
                    <p className="text-xs text-muted-foreground">April 21, 2025 at 11:30 AM</p>
                    <p className="text-sm mt-1">Inquired about upcoming community events</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-emerald-100 rounded-full p-2">
                    <Calendar className="h-4 w-4 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Reserved facility</p>
                    <p className="text-xs text-muted-foreground">April 18, 2025 at 9:20 AM</p>
                    <p className="text-sm mt-1">Reserved the clubhouse for May 10, 2025</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-emerald-100 rounded-full p-2">
                    <Phone className="h-4 w-4 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Updated contact information</p>
                    <p className="text-xs text-muted-foreground">April 15, 2025 at 4:45 PM</p>
                    <p className="text-sm mt-1">Added secondary phone number</p>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full">
                View All Activity
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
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
