import { Bell, Calendar, CreditCard, FileText, MessageSquare, Wrench } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function HomeownerDashboard() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Welcome, John Doe</h1>
          <p className="text-muted-foreground">Here's what's happening in your community today.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Bell className="mr-2 h-4 w-4" />
            Notifications
          </Button>
          <Button size="sm">
            <Wrench className="mr-2 h-4 w-4" />
            New Request
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Association Dues</CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$120.00</div>
            <p className="text-xs text-muted-foreground">Due on April 30, 2025</p>
            <Progress value={0} max={100} className="h-2 mt-2" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Upcoming Events</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">Next: Community Meeting (May 2)</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Service Requests</CardTitle>
            <Wrench className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
            <p className="text-xs text-muted-foreground">1 in progress, 1 pending</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Forum Activity</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">5 new posts since your last visit</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="announcements" className="space-y-4">
        <TabsList>
          <TabsTrigger value="announcements">Announcements</TabsTrigger>
          <TabsTrigger value="events">Upcoming Events</TabsTrigger>
          <TabsTrigger value="requests">My Requests</TabsTrigger>
        </TabsList>
        <TabsContent value="announcements" className="space-y-4">
          {announcements.map((announcement, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle>{announcement.title}</CardTitle>
                <CardDescription>{announcement.date}</CardDescription>
              </CardHeader>
              <CardContent>
                <p>{announcement.content}</p>
              </CardContent>
              <CardFooter>
                <Button variant="outline" size="sm">
                  Read More
                </Button>
              </CardFooter>
            </Card>
          ))}
        </TabsContent>
        <TabsContent value="events" className="space-y-4">
          {events.map((event, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle>{event.title}</CardTitle>
                <CardDescription>
                  {event.date} at {event.time}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p>{event.description}</p>
                <p className="mt-2 text-sm font-medium">Location: {event.location}</p>
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button variant="outline" size="sm">
                  Add to Calendar
                </Button>
                <Button size="sm">RSVP</Button>
              </CardFooter>
            </Card>
          ))}
        </TabsContent>
        <TabsContent value="requests" className="space-y-4">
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
              <CardFooter>
                <Button variant="outline" size="sm">
                  View Details
                </Button>
              </CardFooter>
            </Card>
          ))}
        </TabsContent>
      </Tabs>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Documents</CardTitle>
            <CardDescription>Recently added community documents</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {documents.map((doc, index) => (
                <li key={index} className="flex items-center justify-between py-2 border-b last:border-0">
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-muted-foreground" />
                    <span>{doc.title}</span>
                  </div>
                  <Button variant="ghost" size="sm">
                    Download
                  </Button>
                </li>
              ))}
            </ul>
          </CardContent>
          <CardFooter>
            <Button variant="outline" className="w-full">
              View All Documents
            </Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Community Poll</CardTitle>
            <CardDescription>Help us improve our community</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <h3 className="font-medium">What amenity would you like to see improved next?</h3>
              <div className="space-y-2">
                {["Swimming Pool", "Playground", "Clubhouse", "Basketball Court", "Garden Area"].map(
                  (option, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <input type="radio" id={`option-${index}`} name="poll" className="h-4 w-4" />
                      <label htmlFor={`option-${index}`}>{option}</label>
                    </div>
                  ),
                )}
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button className="w-full">Submit Vote</Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}

const announcements = [
  {
    title: "Water Interruption Notice",
    date: "April 23, 2025",
    content:
      "Please be informed that there will be a scheduled water interruption on April 25, 2025, from 10:00 AM to 2:00 PM due to maintenance work on the main water lines.",
  },
  {
    title: "Annual General Assembly",
    date: "April 20, 2025",
    content:
      "The Annual General Assembly will be held on May 15, 2025, at 3:00 PM in the Clubhouse. All homeowners are encouraged to attend.",
  },
]

const events = [
  {
    title: "Community Meeting",
    date: "May 2, 2025",
    time: "7:00 PM",
    location: "Clubhouse Main Hall",
    description: "Monthly community meeting to discuss ongoing projects and community concerns.",
  },
  {
    title: "Summer Festival",
    date: "May 15, 2025",
    time: "4:00 PM",
    location: "Community Park",
    description: "Annual summer festival with food, games, and entertainment for all residents.",
  },
]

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
]

const documents = [
  { title: "Community Guidelines 2025", date: "April 10, 2025" },
  { title: "Q1 Financial Report", date: "April 5, 2025" },
  { title: "March Board Meeting Minutes", date: "March 25, 2025" },
  { title: "Pool Usage Rules", date: "March 15, 2025" },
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
