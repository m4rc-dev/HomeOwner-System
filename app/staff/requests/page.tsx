"use client"

import { useState } from "react"
import { Calendar, Check, Clock, Filter, Search, PenToolIcon as Tool, Wrench } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Sample service requests data
const serviceRequests = [
  {
    id: 1,
    title: "Leaking Faucet in Master Bathroom",
    description: "The faucet in the master bathroom is constantly dripping, wasting water and making noise.",
    status: "In Progress",
    priority: "Medium",
    category: "Plumbing",
    submittedBy: "Emma Johnson",
    submittedDate: "Jun 15, 2023",
    assignedTo: "Mike Thompson",
    scheduledDate: "Jun 18, 2023",
    scheduledTime: "10:00 AM - 12:00 PM",
    progress: 60,
    location: "123 Maple Lane",
    unit: "A",
    notes: "Technician will bring replacement parts.",
    avatar: "/placeholder.svg?height=40&width=40",
    initials: "EJ",
  },
  {
    id: 2,
    title: "AC Not Cooling Properly",
    description:
      "The air conditioning unit is running but not cooling the house effectively. Temperature remains high.",
    status: "Scheduled",
    priority: "High",
    category: "HVAC",
    submittedBy: "Michael Chen",
    submittedDate: "Jun 16, 2023",
    assignedTo: "Sarah Williams",
    scheduledDate: "Jun 17, 2023",
    scheduledTime: "1:00 PM - 3:00 PM",
    progress: 25,
    location: "456 Oak Avenue",
    unit: "B",
    notes: "May need refrigerant recharge.",
    avatar: "/placeholder.svg?height=40&width=40",
    initials: "MC",
  },
  {
    id: 3,
    title: "Broken Garbage Disposal",
    description: "Garbage disposal is making loud grinding noises and not functioning properly.",
    status: "Completed",
    priority: "Medium",
    category: "Appliance",
    submittedBy: "Sophia Rodriguez",
    submittedDate: "Jun 10, 2023",
    assignedTo: "Mike Thompson",
    scheduledDate: "Jun 12, 2023",
    scheduledTime: "9:00 AM - 11:00 AM",
    progress: 100,
    location: "789 Pine Street",
    unit: "C",
    notes: "Disposal was replaced with new unit.",
    avatar: "/placeholder.svg?height=40&width=40",
    initials: "SR",
  },
  {
    id: 4,
    title: "Broken Window Latch",
    description: "The latch on the living room window is broken, making it difficult to secure the window properly.",
    status: "Pending",
    priority: "Low",
    category: "Carpentry",
    submittedBy: "James Wilson",
    submittedDate: "Jun 17, 2023",
    assignedTo: "Unassigned",
    scheduledDate: "Not Scheduled",
    scheduledTime: "Not Scheduled",
    progress: 0,
    location: "101 Cedar Road",
    unit: "D",
    notes: "",
    avatar: "/placeholder.svg?height=40&width=40",
    initials: "JW",
  },
  {
    id: 5,
    title: "Clogged Drain in Kitchen Sink",
    description: "Kitchen sink is draining very slowly and sometimes backs up when using the dishwasher.",
    status: "In Progress",
    priority: "Medium",
    category: "Plumbing",
    submittedBy: "Olivia Kim",
    submittedDate: "Jun 14, 2023",
    assignedTo: "Mike Thompson",
    scheduledDate: "Jun 19, 2023",
    scheduledTime: "3:00 PM - 5:00 PM",
    progress: 40,
    location: "202 Birch Boulevard",
    unit: "E",
    notes: "Will need drain snake and possibly chemical cleaner.",
    avatar: "/placeholder.svg?height=40&width=40",
    initials: "OK",
  },
]

export default function ServiceRequestsPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredRequests = serviceRequests.filter(
    (request) =>
      request.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.submittedBy.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Pending":
        return "bg-slate-100 text-slate-800"
      case "Scheduled":
        return "bg-blue-100 text-blue-800"
      case "In Progress":
        return "bg-amber-100 text-amber-800"
      case "Completed":
        return "bg-emerald-100 text-emerald-800"
      default:
        return "bg-slate-100 text-slate-800"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High":
        return "bg-red-100 text-red-800"
      case "Medium":
        return "bg-amber-100 text-amber-800"
      case "Low":
        return "bg-emerald-100 text-emerald-800"
      default:
        return "bg-slate-100 text-slate-800"
    }
  }

  return (
    <div className="animate-fadeIn space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Service Requests</h1>
          <p className="text-muted-foreground">Manage and track maintenance and service requests.</p>
        </div>
        <Button className="group bg-emerald-600 hover:bg-emerald-700">
          <Filter className="mr-2 h-4 w-4 transition-transform group-hover:scale-110" />
          Filter Requests
        </Button>
      </div>

      <div className="flex flex-col gap-4 md:flex-row">
        <div className="relative w-full md:w-64">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search requests..."
            className="w-full pl-8"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Tabs defaultValue="all" className="w-full">
          <TabsList>
            <TabsTrigger value="all" className="flex items-center gap-2">
              <Wrench className="h-4 w-4" />
              All
            </TabsTrigger>
            <TabsTrigger value="pending" className="flex items-center gap-2">
              Pending
            </TabsTrigger>
            <TabsTrigger value="in-progress" className="flex items-center gap-2">
              In Progress
            </TabsTrigger>
            <TabsTrigger value="completed" className="flex items-center gap-2">
              <Check className="h-4 w-4" />
              Completed
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="grid gap-4">
        {filteredRequests.length > 0 ? (
          filteredRequests.map((request) => (
            <Card key={request.id} className="overflow-hidden transition-all duration-300 hover:shadow-md">
              <CardHeader className="pb-2">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex items-start gap-3">
                    <Avatar>
                      <AvatarImage src={request.avatar || "/placeholder.svg"} alt={request.submittedBy} />
                      <AvatarFallback>{request.initials}</AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-lg">{request.title}</CardTitle>
                      <CardDescription className="flex items-center gap-2 pt-1">
                        <Calendar className="h-3.5 w-3.5" />
                        Submitted: {request.submittedDate} by {request.submittedBy}
                      </CardDescription>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Badge className={getStatusColor(request.status)}>{request.status}</Badge>
                    <Badge className={getPriorityColor(request.priority)}>{request.priority} Priority</Badge>
                    <Badge variant="outline" className="bg-muted/30">
                      {request.category}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-sm">{request.description}</p>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2 rounded-md bg-muted/30 p-3">
                      <h4 className="text-xs font-medium uppercase text-muted-foreground">Location Details</h4>
                      <div className="text-sm">
                        <p>{request.location}</p>
                        <p>Unit: {request.unit}</p>
                      </div>
                    </div>
                    <div className="space-y-2 rounded-md bg-muted/30 p-3">
                      <h4 className="text-xs font-medium uppercase text-muted-foreground">Schedule Details</h4>
                      <div className="text-sm">
                        <p>Assigned to: {request.assignedTo}</p>
                        <p>Date: {request.scheduledDate}</p>
                        <p>Time: {request.scheduledTime}</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span>Progress</span>
                      <span>{request.progress}%</span>
                    </div>
                    <Progress value={request.progress} className="h-2" />
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex justify-between border-t bg-muted/10 px-6 py-3">
                <div className="text-xs text-muted-foreground">
                  {request.notes ? request.notes : "No additional notes"}
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="group">
                    <Tool className="mr-2 h-4 w-4 transition-transform group-hover:scale-110" />
                    Update Status
                  </Button>
                  <Button variant="outline" size="sm" className="group">
                    <Clock className="mr-2 h-4 w-4 transition-transform group-hover:scale-110" />
                    Reschedule
                  </Button>
                </div>
              </CardFooter>
            </Card>
          ))
        ) : (
          <div className="flex h-40 flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center">
            <Wrench className="h-10 w-10 text-muted-foreground/60" />
            <h3 className="mt-4 text-lg font-semibold">No service requests found</h3>
            <p className="text-muted-foreground">Try adjusting your search terms.</p>
          </div>
        )}
      </div>
    </div>
  )
}
