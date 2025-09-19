"use client"

import { useState } from "react"
import { Building, Plus, Users } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Modal } from "@/components/ui/modal"
import { ReservationForm } from "@/components/forms/reservation-form"

export default function ReservationsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isAvailabilityModalOpen, setIsAvailabilityModalOpen] = useState(false)
  const [selectedFacility, setSelectedFacility] = useState<string | null>(null)

  const handleSubmit = () => {
    // Here you would typically handle the form submission
    // For now, we'll just close the modal
    setIsModalOpen(false)
    // You could also add a success toast or notification here
  }

  const handleCheckAvailability = (facilityName: string) => {
    setSelectedFacility(facilityName)
    setIsAvailabilityModalOpen(true)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Facility Reservations</h1>
          <p className="text-muted-foreground">Book community facilities for your events.</p>
        </div>
        <Button size="sm" onClick={() => setIsModalOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          New Reservation
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {facilities.map((facility, index) => (
          <Card key={index} className="transition-all duration-300 hover:shadow-md">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{facility.name}</CardTitle>
              <facility.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{facility.capacity}</div>
              <p className="text-xs text-muted-foreground">Max capacity</p>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full" onClick={() => handleCheckAvailability(facility.name)}>
                Check Availability
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="upcoming" className="space-y-4">
        <TabsList>
          <TabsTrigger value="upcoming">Upcoming Reservations</TabsTrigger>
          <TabsTrigger value="past">Past Reservations</TabsTrigger>
        </TabsList>
        <TabsContent value="upcoming" className="space-y-4">
          {upcomingReservations.length > 0 ? (
            upcomingReservations.map((reservation, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle>{reservation.facility}</CardTitle>
                  <CardDescription>
                    Reservation #{reservation.id} • {reservation.date}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="font-medium">Time:</span>
                      <span>
                        {reservation.startTime} - {reservation.endTime}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium">Purpose:</span>
                      <span>{reservation.purpose}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium">Attendees:</span>
                      <span>{reservation.attendees}</span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                  <Button variant="ghost" size="sm" className="text-red-500">
                    Cancel
                  </Button>
                </CardFooter>
              </Card>
            ))
          ) : (
            <Card>
              <CardHeader>
                <CardTitle>No Upcoming Reservations</CardTitle>
                <CardDescription>You don't have any upcoming facility reservations.</CardDescription>
              </CardHeader>
              <CardContent>
                <p>Book a facility for your next event or gathering.</p>
              </CardContent>
              <CardFooter>
                <Button onClick={() => setIsModalOpen(true)}>
                  <Plus className="mr-2 h-4 w-4" />
                  New Reservation
                </Button>
              </CardFooter>
            </Card>
          )}
        </TabsContent>
        <TabsContent value="past" className="space-y-4">
          {pastReservations.map((reservation, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle>{reservation.facility}</CardTitle>
                <CardDescription>
                  Reservation #{reservation.id} • {reservation.date}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="font-medium">Time:</span>
                    <span>
                      {reservation.startTime} - {reservation.endTime}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Purpose:</span>
                    <span>{reservation.purpose}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Attendees:</span>
                    <span>{reservation.attendees}</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" size="sm" className="w-full" onClick={() => setIsModalOpen(true)}>
                  Book Again
                </Button>
              </CardFooter>
            </Card>
          ))}
        </TabsContent>
      </Tabs>

      {/* New Reservation Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Create New Reservation"
        description="Fill out the form below to book a facility."
      >
        <ReservationForm onSubmit={handleSubmit} onCancel={() => setIsModalOpen(false)} />
      </Modal>

      {/* Availability Modal */}
      <Modal
        isOpen={isAvailabilityModalOpen}
        onClose={() => setIsAvailabilityModalOpen(false)}
        title={`${selectedFacility} Availability`}
        description="Check available time slots for this facility."
      >
        <div className="space-y-4">
          <div className="rounded-md border">
            <div className="bg-muted px-4 py-2 font-medium">May 2025</div>
            <div className="p-4">
              <div className="grid grid-cols-7 gap-2 text-center text-xs font-medium">
                <div className="text-muted-foreground">Sun</div>
                <div className="text-muted-foreground">Mon</div>
                <div className="text-muted-foreground">Tue</div>
                <div className="text-muted-foreground">Wed</div>
                <div className="text-muted-foreground">Thu</div>
                <div className="text-muted-foreground">Fri</div>
                <div className="text-muted-foreground">Sat</div>
              </div>
              <div className="mt-2 grid grid-cols-7 gap-2">
                {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => {
                  // Randomly determine if a day is fully booked
                  const isFullyBooked = Math.random() > 0.7
                  // Randomly determine if a day is partially booked
                  const isPartiallyBooked = !isFullyBooked && Math.random() > 0.5

                  return (
                    <button
                      key={day}
                      className={`flex h-9 w-9 items-center justify-center rounded-md text-sm ${
                        isFullyBooked
                          ? "bg-red-100 text-red-600 cursor-not-allowed"
                          : isPartiallyBooked
                            ? "bg-yellow-100 text-yellow-600 hover:bg-yellow-200"
                            : "bg-green-100 text-green-600 hover:bg-green-200"
                      }`}
                      disabled={isFullyBooked}
                    >
                      {day}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center">
              <div className="mr-2 h-3 w-3 rounded-full bg-green-100"></div>
              <span>Available</span>
            </div>
            <div className="flex items-center">
              <div className="mr-2 h-3 w-3 rounded-full bg-yellow-100"></div>
              <span>Partially Booked</span>
            </div>
            <div className="flex items-center">
              <div className="mr-2 h-3 w-3 rounded-full bg-red-100"></div>
              <span>Fully Booked</span>
            </div>
          </div>

          <div className="flex justify-between pt-4">
            <Button variant="outline" onClick={() => setIsAvailabilityModalOpen(false)}>
              Close
            </Button>
            <Button
              onClick={() => {
                setIsAvailabilityModalOpen(false)
                setIsModalOpen(true)
              }}
            >
              Make Reservation
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}

const facilities = [
  {
    name: "Clubhouse",
    capacity: "100",
    icon: Building,
  },
  {
    name: "Function Hall",
    capacity: "150",
    icon: Building,
  },
  {
    name: "Swimming Pool",
    capacity: "50",
    icon: Users,
  },
  {
    name: "Basketball Court",
    capacity: "20",
    icon: Users,
  },
]

const upcomingReservations = [
  {
    id: "RES-2025-015",
    facility: "Clubhouse",
    date: "May 10, 2025",
    startTime: "2:00 PM",
    endTime: "6:00 PM",
    purpose: "Birthday Party",
    attendees: "30",
  },
]

const pastReservations = [
  {
    id: "RES-2025-010",
    facility: "Function Hall",
    date: "April 15, 2025",
    startTime: "4:00 PM",
    endTime: "8:00 PM",
    purpose: "Family Gathering",
    attendees: "25",
  },
  {
    id: "RES-2025-005",
    facility: "Basketball Court",
    date: "March 20, 2025",
    startTime: "9:00 AM",
    endTime: "11:00 AM",
    purpose: "Basketball Game",
    attendees: "12",
  },
]
