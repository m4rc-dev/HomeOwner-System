"use client"

import { useState } from "react"
import { Camera, Clock, Filter, Lock, Search, Shield } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Sample security data
const securityItems = [
  {
    id: 1,
    title: "Main Gate Camera",
    location: "Main Entrance",
    type: "Camera",
    status: "Online",
    lastChecked: "Jun 18, 2023",
    lastMaintenance: "May 15, 2023",
    nextMaintenance: "Aug 15, 2023",
    notes: "High-definition camera with night vision capability.",
    incidents: 0,
  },
  {
    id: 2,
    title: "Pool Area Camera",
    location: "Community Pool",
    type: "Camera",
    status: "Online",
    lastChecked: "Jun 18, 2023",
    lastMaintenance: "Apr 10, 2023",
    nextMaintenance: "Jul 10, 2023",
    notes: "Wide-angle lens covering the entire pool area.",
    incidents: 2,
  },
  {
    id: 3,
    title: "North Gate Access Control",
    location: "North Entrance",
    type: "Access Control",
    status: "Maintenance Required",
    lastChecked: "Jun 17, 2023",
    lastMaintenance: "Mar 5, 2023",
    nextMaintenance: "Jun 20, 2023",
    notes: "Card reader occasionally fails to recognize resident cards.",
    incidents: 5,
  },
  {
    id: 4,
    title: "Clubhouse Alarm System",
    location: "Community Clubhouse",
    type: "Alarm",
    status: "Online",
    lastChecked: "Jun 18, 2023",
    lastMaintenance: "Feb 22, 2023",
    nextMaintenance: "Aug 22, 2023",
    notes: "Connected to central monitoring station with police dispatch.",
    incidents: 1,
  },
  {
    id: 5,
    title: "Parking Garage Camera",
    location: "Underground Parking",
    type: "Camera",
    status: "Offline",
    lastChecked: "Jun 16, 2023",
    lastMaintenance: "Jan 30, 2023",
    nextMaintenance: "Jun 19, 2023",
    notes: "Camera offline due to power issue. Electrician scheduled for repair.",
    incidents: 3,
  },
]

export default function SecurityPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredItems = securityItems.filter(
    (item) =>
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.type.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Online":
        return "bg-emerald-100 text-emerald-800"
      case "Offline":
        return "bg-red-100 text-red-800"
      case "Maintenance Required":
        return "bg-amber-100 text-amber-800"
      default:
        return "bg-slate-100 text-slate-800"
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "Camera":
        return <Camera className="h-5 w-5" />
      case "Access Control":
        return <Lock className="h-5 w-5" />
      case "Alarm":
        return <Shield className="h-5 w-5" />
      default:
        return <Shield className="h-5 w-5" />
    }
  }

  return (
    <div className="animate-fadeIn space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Security Systems</h1>
          <p className="text-muted-foreground">Monitor and manage community security systems.</p>
        </div>
        <Button className="group bg-emerald-600 hover:bg-emerald-700">
          <Filter className="mr-2 h-4 w-4 transition-transform group-hover:scale-110" />
          View Incidents
        </Button>
      </div>

      <div className="flex flex-col gap-4 md:flex-row">
        <div className="relative w-full md:w-64">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search security systems..."
            className="w-full pl-8"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Tabs defaultValue="all" className="w-full">
          <TabsList>
            <TabsTrigger value="all" className="flex items-center gap-2">
              <Shield className="h-4 w-4" />
              All Systems
            </TabsTrigger>
            <TabsTrigger value="cameras" className="flex items-center gap-2">
              <Camera className="h-4 w-4" />
              Cameras
            </TabsTrigger>
            <TabsTrigger value="access" className="flex items-center gap-2">
              <Lock className="h-4 w-4" />
              Access Control
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredItems.length > 0 ? (
          filteredItems.map((item) => (
            <Card key={item.id} className="overflow-hidden transition-all duration-300 hover:shadow-md">
              <CardHeader className="bg-emerald-50/50 pb-2">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <div className="rounded-full bg-muted/50 p-1.5">{getTypeIcon(item.type)}</div>
                    <div>
                      <CardTitle className="text-lg">{item.title}</CardTitle>
                      <CardDescription>{item.location}</CardDescription>
                    </div>
                  </div>
                  <Badge className={getStatusColor(item.status)}>{item.status}</Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-4">
                <div className="space-y-2 text-sm">
                  <div className="grid grid-cols-[120px_1fr]">
                    <span className="font-medium text-muted-foreground">Type:</span>
                    <span>{item.type}</span>
                  </div>
                  <div className="grid grid-cols-[120px_1fr]">
                    <span className="font-medium text-muted-foreground">Last Checked:</span>
                    <span>{item.lastChecked}</span>
                  </div>
                  <div className="grid grid-cols-[120px_1fr]">
                    <span className="font-medium text-muted-foreground">Next Maintenance:</span>
                    <span>{item.nextMaintenance}</span>
                  </div>
                  <div className="grid grid-cols-[120px_1fr]">
                    <span className="font-medium text-muted-foreground">Incidents:</span>
                    <span>{item.incidents}</span>
                  </div>
                  <div className="pt-2">
                    <p className="text-xs font-medium uppercase text-muted-foreground">Notes</p>
                    <p className="mt-1">{item.notes}</p>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex justify-between border-t bg-muted/10 px-6 py-3">
                <Button variant="outline" size="sm" className="group">
                  <Clock className="mr-2 h-4 w-4 transition-transform group-hover:scale-110" />
                  Schedule Maintenance
                </Button>
                {item.type === "Camera" && (
                  <Button variant="outline" size="sm" className="group">
                    <Camera className="mr-2 h-4 w-4 transition-transform group-hover:scale-110" />
                    View Feed
                  </Button>
                )}
              </CardFooter>
            </Card>
          ))
        ) : (
          <div className="col-span-full flex h-40 flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center">
            <Shield className="h-10 w-10 text-muted-foreground/60" />
            <h3 className="mt-4 text-lg font-semibold">No security systems found</h3>
            <p className="text-muted-foreground">Try adjusting your search terms.</p>
          </div>
        )}
      </div>
    </div>
  )
}
