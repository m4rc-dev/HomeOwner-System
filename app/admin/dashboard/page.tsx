"use client"

import { BarChart, Bell, Calendar, CreditCard, FileText, Users, Wrench } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Chart, ChartBar, ChartContainer, ChartDonut, ChartGrid, ChartLine } from "@/components/ui/chart"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function AdminDashboard() {
  // Data for charts
  const duesCollectionData = [
    { month: "Jan", value: 21000 },
    { month: "Feb", value: 23500 },
    { month: "Mar", value: 26800 },
    { month: "Apr", value: 28560 },
  ]

  const serviceRequestsData = [
    { month: "Jan", value: 38 },
    { month: "Feb", value: 32 },
    { month: "Mar", value: 28 },
    { month: "Apr", value: 18 },
  ]

  // Collection rate percentage
  const collectionRate = 85

  return (
    <div className="space-y-6 w-full">
      <div className="flex flex-col md:flex-row justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
          <p className="text-muted-foreground">Manage your community and monitor key metrics.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Bell className="mr-2 h-4 w-4" />
            Notifications
          </Button>
          <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">
            <FileText className="mr-2 h-4 w-4" />
            Generate Report
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Residents</CardTitle>
            <Users className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">245</div>
            <p className="text-xs text-muted-foreground">+12 from last month</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Dues Collection</CardTitle>
            <CreditCard className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$28,560</div>
            <div className="flex items-center gap-1">
              <p className="text-xs text-muted-foreground">85% collected</p>
              <Progress value={85} max={100} className="h-2 w-20 bg-emerald-100" indicatorClassName="bg-emerald-500" />
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Open Requests</CardTitle>
            <Wrench className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">18</div>
            <p className="text-xs text-muted-foreground">7 high priority</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Upcoming Events</CardTitle>
            <Calendar className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5</div>
            <p className="text-xs text-muted-foreground">Next: Community Meeting (May 2)</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="col-span-2 shadow-sm">
          <CardHeader>
            <CardTitle>Financial Overview</CardTitle>
            <CardDescription>Monthly collection rate for 2025</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex flex-col justify-center">
                <div className="text-3xl font-bold">$28,560</div>
                <p className="text-sm text-muted-foreground">Total collected</p>

                <div className="mt-4">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm">Collection Rate</span>
                    <span className="text-sm font-medium">85%</span>
                  </div>
                  <Progress value={85} max={100} className="h-2 bg-emerald-100" indicatorClassName="bg-emerald-500" />
                </div>

                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div>
                    <div className="text-sm text-muted-foreground">Outstanding</div>
                    <div className="text-lg font-semibold">$5,040</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Target</div>
                    <div className="text-lg font-semibold">$33,600</div>
                  </div>
                </div>
              </div>

              <div className="md:col-span-2 h-[250px] pt-4">
                <div className="text-xs text-muted-foreground mb-2 flex justify-between px-2">
                  <span>Jan</span>
                  <span>Feb</span>
                  <span>Mar</span>
                  <span>Apr</span>
                </div>
                <Chart data={duesCollectionData} x={(d) => d.month} y={(d) => d.value} className="h-full w-full">
                  <ChartContainer>
                    <ChartGrid horizontal />
                    <ChartBar x="month" y="value" colors={["#10b981", "#34d399", "#6ee7b7", "#a7f3d0"]} />
                  </ChartContainer>
                </Chart>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Collection Rate</CardTitle>
            <CardDescription>Current progress</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center">
            <div className="relative w-40 h-40 flex items-center justify-center">
              <ChartDonut value={collectionRate} max={100} strokeWidth={12} color="#10b981" className="w-full h-full" />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-bold">{collectionRate}%</span>
                <span className="text-xs text-muted-foreground">of target</span>
              </div>
            </div>

            <div className="w-full mt-6 space-y-2">
              <div className="flex justify-between items-center">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-emerald-500 mr-2"></div>
                  <span className="text-sm">Collected</span>
                </div>
                <span className="text-sm font-medium">$28,560</span>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-gray-200 mr-2"></div>
                  <span className="text-sm">Remaining</span>
                </div>
                <span className="text-sm font-medium">$5,040</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Service Requests</CardTitle>
            <CardDescription>Monthly service requests for 2025</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[200px]">
              <div className="text-xs text-muted-foreground mb-2 flex justify-between px-2">
                <span>Jan</span>
                <span>Feb</span>
                <span>Mar</span>
                <span>Apr</span>
              </div>
              <Chart data={serviceRequestsData} x={(d) => d.month} y={(d) => d.value} className="h-full w-full">
                <ChartContainer>
                  <ChartGrid horizontal />
                  <ChartLine x="month" y="value" className="stroke-emerald-500 stroke-2" />
                </ChartContainer>
              </Chart>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-4">
              <div className="bg-emerald-50 p-3 rounded-lg">
                <div className="text-sm text-muted-foreground">Open</div>
                <div className="text-lg font-semibold">18</div>
              </div>
              <div className="bg-emerald-50 p-3 rounded-lg">
                <div className="text-sm text-muted-foreground">Completed</div>
                <div className="text-lg font-semibold">74</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Frequently used administrative actions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <Button className="h-20 flex flex-col items-center justify-center gap-1 bg-emerald-600 hover:bg-emerald-700">
                <Bell className="h-5 w-5" />
                <span>Send Announcement</span>
              </Button>
              <Button className="h-20 flex flex-col items-center justify-center gap-1 bg-green-600 hover:bg-green-700">
                <Calendar className="h-5 w-5" />
                <span>Schedule Event</span>
              </Button>
              <Button className="h-20 flex flex-col items-center justify-center gap-1 bg-teal-600 hover:bg-teal-700">
                <FileText className="h-5 w-5" />
                <span>Upload Document</span>
              </Button>
              <Button className="h-20 flex flex-col items-center justify-center gap-1 bg-lime-600 hover:bg-lime-700">
                <BarChart className="h-5 w-5" />
                <span>Generate Report</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="requests" className="space-y-4">
        <TabsList>
          <TabsTrigger value="requests">Recent Requests</TabsTrigger>
          <TabsTrigger value="payments">Recent Payments</TabsTrigger>
          <TabsTrigger value="users">New Users</TabsTrigger>
        </TabsList>
        <TabsContent value="requests" className="space-y-4">
          <Card className="shadow-sm">
            <CardContent className="p-0">
              <div className="rounded-md">
                <div className="p-4 bg-emerald-50">
                  <div className="grid grid-cols-6 font-medium text-sm">
                    <div>ID</div>
                    <div className="col-span-2">Description</div>
                    <div>Resident</div>
                    <div>Status</div>
                    <div>Actions</div>
                  </div>
                </div>
                <div className="divide-y">
                  {adminRequests.map((request, index) => (
                    <div key={index} className="grid grid-cols-6 p-4 items-center">
                      <div className="text-sm">{request.id}</div>
                      <div className="col-span-2">
                        <div className="font-medium">{request.title}</div>
                        <div className="text-sm text-muted-foreground">{request.date}</div>
                      </div>
                      <div>{request.resident}</div>
                      <div>
                        <div
                          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${getStatusBadgeColor(request.status)}`}
                        >
                          {request.status}
                        </div>
                      </div>
                      <div>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50"
                        >
                          View
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50"
                        >
                          Assign
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="payments" className="space-y-4">
          {/* Similar content for payments tab */}
        </TabsContent>
        <TabsContent value="users" className="space-y-4">
          {/* Similar content for users tab */}
        </TabsContent>
      </Tabs>
    </div>
  )
}

const adminRequests = [
  {
    id: "SR-2025-042",
    title: "Street Light Repair",
    date: "April 18, 2025",
    resident: "John Doe",
    status: "In Progress",
  },
  {
    id: "SR-2025-041",
    title: "Playground Equipment Damage",
    date: "April 17, 2025",
    resident: "Sarah Johnson",
    status: "Pending",
  },
  {
    id: "SR-2025-040",
    title: "Water Leak in Common Area",
    date: "April 16, 2025",
    resident: "Michael Smith",
    status: "High Priority",
  },
]

const payments = [
  {
    id: "PMT-2025-103",
    resident: "John Doe",
    amount: "120.00",
    type: "Association Dues",
    date: "April 20, 2025",
  },
  {
    id: "PMT-2025-102",
    resident: "Sarah Johnson",
    amount: "120.00",
    type: "Association Dues",
    date: "April 19, 2025",
  },
]

const users = [
  {
    name: "Alice Cooper",
    email: "alice.cooper@example.com",
    address: "Block 1, Lot 5",
    joined: "April 22, 2025",
  },
  {
    name: "Bob Martinez",
    email: "bob.martinez@example.com",
    address: "Block 3, Lot 12",
    joined: "April 20, 2025",
  },
]

function getStatusBadgeColor(status: string) {
  switch (status) {
    case "Resolved":
      return "bg-green-100 text-green-800"
    case "In Progress":
      return "bg-emerald-100 text-emerald-800"
    case "Pending":
      return "bg-yellow-100 text-yellow-800"
    case "High Priority":
      return "bg-red-100 text-red-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}
