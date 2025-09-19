"use client"

import { useState } from "react"
import { Calendar, Check, Clock, Edit, Plus, Search, X } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Modal } from "@/components/ui/modal"
import { FacilityForm } from "@/components/forms/facility-form"
import { ReservationForm } from "@/components/forms/reservation-form"

// Sample facilities data
const facilities = [
  {
    id: 1,
    name: "Community Pool",
    location: "Central Area",
    status: "Available",
    maintenanceStatus: "Operational",
    lastMaintenance: "May 15, 2023",
    nextMaintenance: "Jul 15, 2023",
    hours: "8:00 AM - 10:00 PM",
    description: "Olympic-sized swimming pool with lifeguard on duty during peak hours.",
    amenities: ["Lounge Chairs", "Showers", "Restrooms", "Lifeguard Station"],
  },
  {
    id: 2,
    name: "Tennis Courts",
    location: "East Side",
    status: "Available",
    maintenanceStatus: "Operational",
    lastMaintenance: "Jun 5, 2023",
    nextMaintenance: "Sep 5, 2023",
    hours: "6:00 AM - 9:00 PM",
    description: "Four professional-grade tennis courts with night lighting.",
    amenities: ["Night Lighting", "Water Fountains", "Seating Area"],
  },
  {
    id: 3,
    name: "Community Center",
    location: "North Entrance",
    status: "Available",
    maintenanceStatus: "Operational",
    lastMaintenance: "Apr 20, 2023",
    nextMaintenance: "Jul 20, 2023",
    hours: "9:00 AM - 8:00 PM",
    description: "Multi-purpose community center for events and gatherings.",
    amenities: ["Kitchen", "Restrooms", "Tables & Chairs", "AV Equipment", "Wi-Fi"],
  },
  {
    id: 4,
    name: "Playground",
    location: "South Park",
    status: "Under Maintenance",
    maintenanceStatus: "Scheduled Repair",
    lastMaintenance: "Jan 10, 2023",
    nextMaintenance: "Jun 30, 2023",
    hours: "Dawn to Dusk",
    description: "Children's playground with modern equipment for various age groups.",
    amenities: ["Swings", "Slides", "Climbing Structure", "Benches", "Shade Structures"],
  },
  {
    id: 5,
    name: "Fitness Center",
    location: "West Wing",
    status: "Available",
    maintenanceStatus: "Operational",
    lastMaintenance: "May 30, 2023",
    nextMaintenance: "Aug 30, 2023",
    hours: "5:00 AM - 11:00 PM",
    description: "Fully equipped fitness center with cardio and strength training equipment.",
    amenities: ["Cardio Equipment", "Weight Machines", "Free Weights", "Locker Rooms", "Showers"],
  },
]

export default function FacilitiesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [isNewFacilityModalOpen, setIsNewFacilityModalOpen] = useState(false)
  const [isNewReservationModalOpen, setIsNewReservationModalOpen] = useState(false)
  const [selectedFacility, setSelectedFacility] = useState<number | null>(null)

  const filteredFacilities = facilities.filter(
    (facility) =>
      facility.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      facility.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      facility.description.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleNewFacilitySubmit = () => {
    setIsNewFacilityModalOpen(false)
    // You could also add a success toast or notification here
  }

  const handleNewReservationSubmit = () => {
    setIsNewReservationModalOpen(false)
    // You could also add a success toast or notification here
  }

  const openReservationModal = (facilityId: number) => {
    setSelectedFacility(facilityId)
    setIsNewReservationModalOpen(true)
  }

  return (
    <div className="animate-fadeIn space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Facilities Management</h1>
          <p className="text-muted-foreground">Manage and monitor community facilities and amenities.</p>
        </div>
        <Button className="group bg-emerald-600 hover:bg-emerald-700" onClick={() => setIsNewFacilityModalOpen(true)}>
          <Plus className="mr-2 h-4 w-4 transition-transform group-hover:scale-110" />
          Add Facility
        </Button>
      </div>

      <div className="flex flex-col gap-4 md:flex-row">
        <div className="relative w-full md:w-64">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search facilities..."
            className="w-full pl-8"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Tabs defaultValue="all" className="w-full">
          <TabsList>
            <TabsTrigger value="all" className="flex items-center gap-2">
              All
            </TabsTrigger>
            <TabsTrigger value="available" className="flex items-center gap-2">
              <Check className="h-4 w-4" />
              Available
            </TabsTrigger>
            <TabsTrigger value="maintenance" className="flex items-center gap-2">
              <X className="h-4 w-4" />
              Under Maintenance
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredFacilities.length > 0 ? (
          filteredFacilities.map((facility) => (
            <Card key={facility.id} className="overflow-hidden transition-all duration-300 hover:shadow-md">
              <CardHeader className="bg-emerald-50/50 pb-2">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg">{facility.name}</CardTitle>
                    <CardDescription className="flex items-center gap-1">{facility.location}</CardDescription>
                  </div>
                  <Badge
                    variant={facility.status === "Available" ? "default" : "destructive"}
                    className={
                      facility.status === "Available" ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-200" : ""
                    }
                  >
                    {facility.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-4">
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span>{facility.hours}</span>
                  </div>
                  <p className="text-muted-foreground">{facility.description}</p>
                  <div className="pt-2">
                    <p className="text-xs font-medium uppercase text-muted-foreground">Amenities</p>
                    <div className="mt-1 flex flex-wrap gap-1">
                      {facility.amenities.map((amenity, index) => (
                        <Badge key={index} variant="outline" className="bg-muted/30">
                          {amenity}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex justify-between border-t bg-muted/10 px-6 py-3">
                <div className="text-xs text-muted-foreground">
                  <span className="font-medium">Maintenance:</span> {facility.maintenanceStatus}
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="group"
                    onClick={() => openReservationModal(facility.id)}
                  >
                    <Calendar className="mr-2 h-4 w-4 transition-transform group-hover:scale-110" />
                    Schedule
                  </Button>
                  <Button variant="outline" size="sm" className="group">
                    <Edit className="mr-2 h-4 w-4 transition-transform group-hover:scale-110" />
                    Edit
                  </Button>
                </div>
              </CardFooter>
            </Card>
          ))
        ) : (
          <div className="col-span-full flex h-40 flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center">
            <Calendar className="h-10 w-10 text-muted-foreground/60" />
            <h3 className="mt-4 text-lg font-semibold">No facilities found</h3>
            <p className="text-muted-foreground">Try adjusting your search terms.</p>
          </div>
        )}
      </div>

      <Modal
        isOpen={isNewFacilityModalOpen}
        onClose={() => setIsNewFacilityModalOpen(false)}
        title="Add New Facility"
        description="Fill out the form below to add a new community facility."
      >
        <FacilityForm onSubmit={handleNewFacilitySubmit} onCancel={() => setIsNewFacilityModalOpen(false)} />
      </Modal>

      <Modal
        isOpen={isNewReservationModalOpen}
        onClose={() => setIsNewReservationModalOpen(false)}
        title="Create New Reservation"
        description={`Create a reservation for ${selectedFacility ? facilities.find((f) => f.id === selectedFacility)?.name : "facility"}`}
      >
        <ReservationForm onSubmit={handleNewReservationSubmit} onCancel={() => setIsNewReservationModalOpen(false)} />
      </Modal>
    </div>
  )
}
