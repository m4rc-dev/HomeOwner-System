import { Plus, Search, Wrench } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function ServiceRequestsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Service Requests</h1>
          <p className="text-muted-foreground">Manage and track community service requests.</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input type="search" placeholder="Search requests..." className="pl-8 w-[200px] md:w-[300px]" />
          </div>
          <Button size="sm">
            <Plus className="mr-2 h-4 w-4" />
            Create Request
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Requests</CardTitle>
            <Wrench className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">124</div>
            <p className="text-xs text-muted-foreground">Last 30 days</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Open Requests</CardTitle>
            <Wrench className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">18</div>
            <p className="text-xs text-muted-foreground">7 high priority</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">In Progress</CardTitle>
            <Wrench className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">32</div>
            <p className="text-xs text-muted-foreground">Assigned to staff</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
            <Wrench className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">74</div>
            <p className="text-xs text-muted-foreground">Last 30 days</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">All Requests</TabsTrigger>
          <TabsTrigger value="open">Open</TabsTrigger>
          <TabsTrigger value="inprogress">In Progress</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
        </TabsList>
        <TabsContent value="all" className="space-y-4">
          <div className="rounded-md border">
            <div className="p-4">
              <div className="grid grid-cols-6 font-medium">
                <div>ID</div>
                <div className="col-span-2">Description</div>
                <div>Resident</div>
                <div>Status</div>
                <div>Actions</div>
              </div>
            </div>
            <div className="divide-y">
              {allRequests.map((request, index) => (
                <div key={index} className="grid grid-cols-6 p-4 items-center">
                  <div className="text-sm">{request.id}</div>
                  <div className="col-span-2">
                    <div className="font-medium">{request.title}</div>
                    <div className="text-sm text-muted-foreground">{request.date}</div>
                  </div>
                  <div>{request.resident}</div>
                  <div>
                    <div
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${getStatusBadgeColor(
                        request.status,
                      )}`}
                    >
                      {request.status}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm">
                      View
                    </Button>
                    <Button variant="ghost" size="sm">
                      Assign
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>
        <TabsContent value="open" className="space-y-4">
          <div className="rounded-md border">
            <div className="p-4">
              <div className="grid grid-cols-6 font-medium">
                <div>ID</div>
                <div className="col-span-2">Description</div>
                <div>Resident</div>
                <div>Status</div>
                <div>Actions</div>
              </div>
            </div>
            <div className="divide-y">
              {allRequests
                .filter((r) => r.status === "Pending" || r.status === "High Priority")
                .map((request, index) => (
                  <div key={index} className="grid grid-cols-6 p-4 items-center">
                    <div className="text-sm">{request.id}</div>
                    <div className="col-span-2">
                      <div className="font-medium">{request.title}</div>
                      <div className="text-sm text-muted-foreground">{request.date}</div>
                    </div>
                    <div>{request.resident}</div>
                    <div>
                      <div
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${getStatusBadgeColor(
                          request.status,
                        )}`}
                      >
                        {request.status}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm">
                        View
                      </Button>
                      <Button variant="ghost" size="sm">
                        Assign
                      </Button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </TabsContent>
        <TabsContent value="inprogress" className="space-y-4">
          <div className="rounded-md border">
            <div className="p-4">
              <div className="grid grid-cols-6 font-medium">
                <div>ID</div>
                <div className="col-span-2">Description</div>
                <div>Resident</div>
                <div>Status</div>
                <div>Actions</div>
              </div>
            </div>
            <div className="divide-y">
              {allRequests
                .filter((r) => r.status === "In Progress")
                .map((request, index) => (
                  <div key={index} className="grid grid-cols-6 p-4 items-center">
                    <div className="text-sm">{request.id}</div>
                    <div className="col-span-2">
                      <div className="font-medium">{request.title}</div>
                      <div className="text-sm text-muted-foreground">{request.date}</div>
                    </div>
                    <div>{request.resident}</div>
                    <div>
                      <div
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${getStatusBadgeColor(
                          request.status,
                        )}`}
                      >
                        {request.status}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm">
                        View
                      </Button>
                      <Button variant="ghost" size="sm">
                        Complete
                      </Button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </TabsContent>
        <TabsContent value="completed" className="space-y-4">
          <div className="rounded-md border">
            <div className="p-4">
              <div className="grid grid-cols-6 font-medium">
                <div>ID</div>
                <div className="col-span-2">Description</div>
                <div>Resident</div>
                <div>Status</div>
                <div>Actions</div>
              </div>
            </div>
            <div className="divide-y">
              {allRequests
                .filter((r) => r.status === "Resolved")
                .map((request, index) => (
                  <div key={index} className="grid grid-cols-6 p-4 items-center">
                    <div className="text-sm">{request.id}</div>
                    <div className="col-span-2">
                      <div className="font-medium">{request.title}</div>
                      <div className="text-sm text-muted-foreground">{request.date}</div>
                    </div>
                    <div>{request.resident}</div>
                    <div>
                      <div
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${getStatusBadgeColor(
                          request.status,
                        )}`}
                      >
                        {request.status}
                      </div>
                    </div>
                    <div>
                      <Button variant="ghost" size="sm">
                        View
                      </Button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

const allRequests = [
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
  {
    id: "SR-2025-039",
    title: "Garbage Collection Issue",
    date: "April 15, 2025",
    resident: "Emily Wilson",
    status: "Pending",
  },
  {
    id: "SR-2025-038",
    title: "Noise Complaint",
    date: "April 14, 2025",
    resident: "Robert Brown",
    status: "Resolved",
  },
  {
    id: "SR-2025-037",
    title: "Broken Fence",
    date: "April 13, 2025",
    resident: "Thomas Wilson",
    status: "In Progress",
  },
  {
    id: "SR-2025-036",
    title: "Landscaping Issue",
    date: "April 12, 2025",
    resident: "Jennifer Adams",
    status: "Resolved",
  },
  {
    id: "SR-2025-035",
    title: "Security Gate Malfunction",
    date: "April 11, 2025",
    resident: "Daniel Clark",
    status: "Resolved",
  },
]

function getStatusBadgeColor(status: string) {
  switch (status) {
    case "Resolved":
      return "bg-green-100 text-green-800"
    case "In Progress":
      return "bg-blue-100 text-blue-800"
    case "Pending":
      return "bg-yellow-100 text-yellow-800"
    case "High Priority":
      return "bg-red-100 text-red-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}
