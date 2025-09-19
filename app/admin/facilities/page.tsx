import { Calendar, Plus, Search } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function FacilitiesPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Facility Management</h1>
          <p className="text-muted-foreground">Manage community facilities and reservations.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button size="sm">
            <Plus className="mr-2 h-4 w-4" />
            Add Facility
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {facilities.map((facility, index) => (
          <Card key={index}>
            <CardHeader>
              <CardTitle>{facility.name}</CardTitle>
              <CardDescription>Capacity: {facility.capacity} people</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="font-medium">Status:</span>
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      facility.status === "Available"
                        ? "bg-green-100 text-green-800"
                        : facility.status === "Reserved"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-red-100 text-red-800"
                    }`}
                  >
                    {facility.status}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Hourly Rate:</span>
                  <span>${facility.hourlyRate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Location:</span>
                  <span>{facility.location}</span>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="outline" size="sm">
                View Details
              </Button>
              <Button size="sm">
                <Calendar className="mr-2 h-4 w-4" />
                View Calendar
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="upcoming" className="space-y-4">
        <TabsList>
          <TabsTrigger value="upcoming">Upcoming Reservations</TabsTrigger>
          <TabsTrigger value="past">Past Reservations</TabsTrigger>
          <TabsTrigger value="maintenance">Maintenance Schedule</TabsTrigger>
        </TabsList>
        <TabsContent value="upcoming" className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium">Upcoming Facility Reservations</h3>
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input type="search" placeholder="Search reservations..." className="pl-8 w-[250px]" />
            </div>
          </div>
          <div className="rounded-md border">
            <div className="p-4">
              <div className="grid grid-cols-6 font-medium">
                <div>Reservation ID</div>
                <div>Facility</div>
                <div>Resident</div>
                <div>Date & Time</div>
                <div>Status</div>
                <div>Actions</div>
              </div>
            </div>
            <div className="divide-y">
              {upcomingReservations.map((reservation, index) => (
                <div key={index} className="grid grid-cols-6 p-4 items-center">
                  <div className="text-sm">{reservation.id}</div>
                  <div>{reservation.facility}</div>
                  <div>{reservation.resident}</div>
                  <div className="text-sm">
                    {reservation.date}
                    <br />
                    {reservation.time}
                  </div>
                  <div>
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        reservation.status === "Confirmed"
                          ? "bg-green-100 text-green-800"
                          : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {reservation.status}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm">
                      View
                    </Button>
                    <Button variant="ghost" size="sm">
                      Cancel
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>
        <TabsContent value="past" className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium">Past Facility Reservations</h3>
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input type="search" placeholder="Search reservations..." className="pl-8 w-[250px]" />
            </div>
          </div>
          <div className="rounded-md border">
            <div className="p-4">
              <div className="grid grid-cols-6 font-medium">
                <div>Reservation ID</div>
                <div>Facility</div>
                <div>Resident</div>
                <div>Date & Time</div>
                <div>Status</div>
                <div>Actions</div>
              </div>
            </div>
            <div className="divide-y">
              {pastReservations.map((reservation, index) => (
                <div key={index} className="grid grid-cols-6 p-4 items-center">
                  <div className="text-sm">{reservation.id}</div>
                  <div>{reservation.facility}</div>
                  <div>{reservation.resident}</div>
                  <div className="text-sm">
                    {reservation.date}
                    <br />
                    {reservation.time}
                  </div>
                  <div>
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        reservation.status === "Completed" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                      }`}
                    >
                      {reservation.status}
                    </span>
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
        <TabsContent value="maintenance" className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium">Facility Maintenance Schedule</h3>
            <Button size="sm">
              <Plus className="mr-2 h-4 w-4" />
              Schedule Maintenance
            </Button>
          </div>
          <div className="rounded-md border">
            <div className="p-4">
              <div className="grid grid-cols-5 font-medium">
                <div>Facility</div>
                <div>Type</div>
                <div>Date</div>
                <div>Status</div>
                <div>Actions</div>
              </div>
            </div>
            <div className="divide-y">
              {maintenanceSchedule.map((maintenance, index) => (
                <div key={index} className="grid grid-cols-5 p-4 items-center">
                  <div>{maintenance.facility}</div>
                  <div>{maintenance.type}</div>
                  <div className="text-sm">{maintenance.date}</div>
                  <div>
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        maintenance.status === "Completed"
                          ? "bg-green-100 text-green-800"
                          : maintenance.status === "Scheduled"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {maintenance.status}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm">
                      View
                    </Button>
                    <Button variant="ghost" size="sm">
                      Reschedule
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

const facilities = [
  {
    name: "Clubhouse",
    capacity: "100",
    status: "Available",
    hourlyRate: "50.00",
    location: "Central Area",
  },
  {
    name: "Function Hall",
    capacity: "150",
    status: "Reserved",
    hourlyRate: "75.00",
    location: "Main Building",
  },
  {
    name: "Swimming Pool",
    capacity: "50",
    status: "Maintenance",
    hourlyRate: "30.00",
    location: "Recreation Area",
  },
  {
    name: "Basketball Court",
    capacity: "20",
    status: "Available",
    hourlyRate: "20.00",
    location: "Sports Complex",
  },
  {
    name: "Tennis Court",
    capacity: "4",
    status: "Available",
    hourlyRate: "15.00",
    location: "Sports Complex",
  },
  {
    name: "Gym",
    capacity: "30",
    status: "Available",
    hourlyRate: "10.00",
    location: "Recreation Area",
  },
]

const upcomingReservations = [
  {
    id: "RES-2025-045",
    facility: "Clubhouse",
    resident: "John Doe",
    date: "April 25, 2025",
    time: "2:00 PM - 6:00 PM",
    status: "Confirmed",
  },
  {
    id: "RES-2025-046",
    facility: "Function Hall",
    resident: "Sarah Johnson",
    date: "April 26, 2025",
    time: "4:00 PM - 9:00 PM",
    status: "Pending",
  },
  {
    id: "RES-2025-047",
    facility: "Basketball Court",
    resident: "Michael Smith",
    date: "April 27, 2025",
    time: "9:00 AM - 11:00 AM",
    status: "Confirmed",
  },
  {
    id: "RES-2025-048",
    facility: "Tennis Court",
    resident: "Emily Wilson",
    date: "April 28, 2025",
    time: "3:00 PM - 5:00 PM",
    status: "Confirmed",
  },
  {
    id: "RES-2025-049",
    facility: "Clubhouse",
    resident: "Robert Brown",
    date: "May 1, 2025",
    time: "1:00 PM - 5:00 PM",
    status: "Pending",
  },
]

const pastReservations = [
  {
    id: "RES-2025-040",
    facility: "Function Hall",
    resident: "John Doe",
    date: "April 15, 2025",
    time: "4:00 PM - 8:00 PM",
    status: "Completed",
  },
  {
    id: "RES-2025-039",
    facility: "Basketball Court",
    resident: "Michael Smith",
    date: "April 12, 2025",
    time: "9:00 AM - 11:00 AM",
    status: "Completed",
  },
  {
    id: "RES-2025-038",
    facility: "Clubhouse",
    resident: "Sarah Johnson",
    date: "April 10, 2025",
    time: "2:00 PM - 6:00 PM",
    status: "Cancelled",
  },
  {
    id: "RES-2025-037",
    facility: "Tennis Court",
    resident: "Emily Wilson",
    date: "April 8, 2025",
    time: "3:00 PM - 5:00 PM",
    status: "Completed",
  },
  {
    id: "RES-2025-036",
    facility: "Swimming Pool",
    resident: "Robert Brown",
    date: "April 5, 2025",
    time: "1:00 PM - 3:00 PM",
    status: "Completed",
  },
]

const maintenanceSchedule = [
  {
    facility: "Swimming Pool",
    type: "Regular Cleaning",
    date: "April 24, 2025",
    status: "In Progress",
  },
  {
    facility: "Gym",
    type: "Equipment Maintenance",
    date: "April 30, 2025",
    status: "Scheduled",
  },
  {
    facility: "Tennis Court",
    type: "Surface Repair",
    date: "May 5, 2025",
    status: "Scheduled",
  },
  {
    facility: "Clubhouse",
    type: "Deep Cleaning",
    date: "April 20, 2025",
    status: "Completed",
  },
  {
    facility: "Basketball Court",
    type: "Hoop Replacement",
    date: "April 15, 2025",
    status: "Completed",
  },
]
