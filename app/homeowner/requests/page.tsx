"use client"

import { useState } from "react"
import { Plus } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Modal } from "@/components/ui/modal"
import { ServiceRequestForm } from "@/components/forms/service-request-form"

export default function RequestsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleSubmit = () => {
    // Here you would typically handle the form submission
    // For now, we'll just close the modal
    setIsModalOpen(false)
    // You could also add a success toast or notification here
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Service Requests</h1>
          <p className="text-muted-foreground">Submit and track maintenance and service requests.</p>
        </div>
        <Button size="sm" onClick={() => setIsModalOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          New Request
        </Button>
      </div>

      <Tabs defaultValue="active" className="space-y-4">
        <TabsList>
          <TabsTrigger value="active">Active Requests</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
          <TabsTrigger value="all">All Requests</TabsTrigger>
        </TabsList>
        <TabsContent value="active" className="space-y-4">
          {requests
            .filter((r) => r.status !== "Completed")
            .map((request, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle>{request.title}</CardTitle>
                  <CardDescription>
                    Request #{request.id} • {request.date}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 mb-2">
                    <div className={`h-2 w-2 rounded-full ${getStatusColor(request.status)}`}></div>
                    <span className="text-sm font-medium">{request.status}</span>
                  </div>
                  <p>{request.description}</p>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                  {request.status === "Pending" && (
                    <Button variant="ghost" size="sm">
                      Cancel Request
                    </Button>
                  )}
                </CardFooter>
              </Card>
            ))}
        </TabsContent>
        <TabsContent value="completed" className="space-y-4">
          {requests
            .filter((r) => r.status === "Completed")
            .map((request, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle>{request.title}</CardTitle>
                  <CardDescription>
                    Request #{request.id} • {request.date}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 mb-2">
                    <div className={`h-2 w-2 rounded-full ${getStatusColor(request.status)}`}></div>
                    <span className="text-sm font-medium">{request.status}</span>
                  </div>
                  <p>{request.description}</p>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                </CardFooter>
              </Card>
            ))}
        </TabsContent>
        <TabsContent value="all" className="space-y-4">
          {requests.map((request, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle>{request.title}</CardTitle>
                <CardDescription>
                  Request #{request.id} • {request.date}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2 mb-2">
                  <div className={`h-2 w-2 rounded-full ${getStatusColor(request.status)}`}></div>
                  <span className="text-sm font-medium">{request.status}</span>
                </div>
                <p>{request.description}</p>
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button variant="outline" size="sm">
                  View Details
                </Button>
                {request.status === "Pending" && (
                  <Button variant="ghost" size="sm">
                    Cancel Request
                  </Button>
                )}
              </CardFooter>
            </Card>
          ))}
        </TabsContent>
      </Tabs>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Create New Service Request"
        description="Fill out the form below to submit a new service request."
      >
        <ServiceRequestForm onSubmit={handleSubmit} onCancel={() => setIsModalOpen(false)} />
      </Modal>
    </div>
  )
}

const requests = [
  {
    id: "SR-2025-042",
    title: "Street Light Repair",
    date: "April 18, 2025",
    status: "In Progress",
    description: "The street light in front of Block 5, Lot 12 is flickering and needs repair.",
  },
  {
    id: "SR-2025-039",
    title: "Garbage Collection Issue",
    date: "April 15, 2025",
    status: "Pending",
    description: "Garbage was not collected on the scheduled day (April 15) for Block 3.",
  },
  {
    id: "SR-2025-035",
    title: "Playground Equipment Damage",
    date: "April 10, 2025",
    status: "Completed",
    description: "The swing in the playground is broken and needs to be replaced.",
  },
  {
    id: "SR-2025-030",
    title: "Water Leak in Common Area",
    date: "April 5, 2025",
    status: "Completed",
    description: "There is a water leak in the common area near the clubhouse.",
  },
]

function getStatusColor(status: string) {
  switch (status) {
    case "Completed":
      return "bg-green-500"
    case "In Progress":
      return "bg-blue-500"
    case "Pending":
      return "bg-yellow-500"
    case "Cancelled":
      return "bg-red-500"
    default:
      return "bg-gray-500"
  }
}
