"use client"

import { useState } from "react"
import Link from "next/link"
import {
  ArrowRight,
  ArrowUpRight,
  Building,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  RefreshCw,
  Users,
  Wrench,
} from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { ChartContainer } from "@/components/ui/chart"
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts"

export default function StaffDashboardPage() {
  const [isRefreshing, setIsRefreshing] = useState(false)

  const handleRefresh = () => {
    setIsRefreshing(true)
    setTimeout(() => setIsRefreshing(false), 1500)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Staff Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back, <span className="text-emerald-600 font-medium">Michael</span>. Here's what's happening today.
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={handleRefresh}
          disabled={isRefreshing}
          className="gap-2 border-emerald-200 text-emerald-700 hover:bg-emerald-50 transition-all duration-300"
        >
          <RefreshCw className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`} />
          Refresh
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tasks Today</CardTitle>
            <ClipboardCheck className="h-4 w-4 text-emerald-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5</div>
            <p className="text-xs text-muted-foreground">2 high priority, 3 normal priority</p>
            <Progress value={40} className="h-1 mt-2 bg-emerald-100" indicatorClassName="bg-emerald-600" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Requests</CardTitle>
            <Wrench className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">1 urgent, 2 standard requests</p>
            <Progress value={25} className="h-1 mt-2 bg-amber-100" indicatorClassName="bg-amber-500" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Facility Bookings</CardTitle>
            <Calendar className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">7</div>
            <p className="text-xs text-muted-foreground">2 today, 5 upcoming this week</p>
            <Progress value={70} className="h-1 mt-2 bg-blue-100" indicatorClassName="bg-blue-500" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed Tasks</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">+3 from yesterday</p>
            <Progress value={80} className="h-1 mt-2 bg-green-100" indicatorClassName="bg-green-500" />
          </CardContent>
        </Card>
      </div>

      {/* Charts and Tasks */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Task Completion Rate</CardTitle>
            <CardDescription>Task completion rate over the past 7 days</CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <ChartContainer
              config={{
                completed: {
                  label: "Completed",
                  color: "hsl(142.1 76.2% 36.3%)",
                },
                assigned: {
                  label: "Assigned",
                  color: "hsl(355.7 100% 97.3%)",
                },
              }}
              className="aspect-[4/3]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={[
                    { name: "Mon", completed: 5, assigned: 7 },
                    { name: "Tue", completed: 7, assigned: 8 },
                    { name: "Wed", completed: 6, assigned: 6 },
                    { name: "Thu", completed: 8, assigned: 10 },
                    { name: "Fri", completed: 9, assigned: 12 },
                    { name: "Sat", completed: 4, assigned: 5 },
                    { name: "Sun", completed: 3, assigned: 3 },
                  ]}
                  margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="assigned" fill="var(--color-assigned)" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="completed" fill="var(--color-completed)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Today's Tasks</CardTitle>
            <CardDescription>Your assigned tasks for today</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {tasks.slice(0, 4).map((task) => (
                <div key={task.id} className="flex items-center gap-4">
                  <div
                    className={`w-2 h-2 rounded-full ${
                      task.priority === "high"
                        ? "bg-red-500"
                        : task.priority === "medium"
                          ? "bg-amber-500"
                          : "bg-emerald-500"
                    }`}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{task.title}</p>
                    <p className="text-xs text-muted-foreground truncate">{task.location}</p>
                  </div>
                  <Badge
                    variant="outline"
                    className={`${
                      task.status === "in_progress"
                        ? "border-blue-200 bg-blue-50 text-blue-700"
                        : task.status === "pending"
                          ? "border-amber-200 bg-amber-50 text-amber-700"
                          : "border-emerald-200 bg-emerald-50 text-emerald-700"
                    }`}
                  >
                    {task.status === "in_progress"
                      ? "In Progress"
                      : task.status === "pending"
                        ? "Pending"
                        : "Completed"}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
          <CardFooter>
            <Link href="/staff/tasks">
              <Button
                variant="outline"
                size="sm"
                className="gap-1 border-emerald-200 text-emerald-700 hover:bg-emerald-50"
              >
                View All Tasks
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </CardFooter>
        </Card>
      </div>

      {/* Bottom Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Upcoming Events</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {events.map((event) => (
                <div key={event.id} className="flex items-start gap-3">
                  <div className="flex flex-col items-center justify-center bg-slate-100 rounded p-1.5 w-10 h-10 text-center">
                    <span className="text-xs font-medium text-slate-500">{event.month}</span>
                    <span className="text-sm font-bold">{event.day}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{event.title}</p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      <span>{event.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
          <CardFooter>
            <Link href="/staff/facilities">
              <Button
                variant="ghost"
                size="sm"
                className="gap-1 text-emerald-700 hover:bg-emerald-50 hover:text-emerald-800"
              >
                View Calendar
                <ArrowUpRight className="h-3 w-3" />
              </Button>
            </Link>
          </CardFooter>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Service Requests</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {requests.map((request) => (
                <div key={request.id} className="flex items-start gap-3">
                  <Avatar className="h-9 w-9 border border-emerald-100">
                    <AvatarImage src={`/placeholder.svg?height=36&width=36`} alt={request.resident} />
                    <AvatarFallback className="text-xs bg-emerald-50 text-emerald-700">
                      {request.resident
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium">{request.title}</p>
                      <Badge
                        variant="outline"
                        className={`text-xs ${
                          request.priority === "urgent"
                            ? "border-red-200 bg-red-50 text-red-700"
                            : "border-amber-200 bg-amber-50 text-amber-700"
                        }`}
                      >
                        {request.priority}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {request.resident} • {request.location}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
          <CardFooter>
            <Link href="/staff/requests">
              <Button
                variant="ghost"
                size="sm"
                className="gap-1 text-emerald-700 hover:bg-emerald-50 hover:text-emerald-800"
              >
                View All Requests
                <ArrowUpRight className="h-3 w-3" />
              </Button>
            </Link>
          </CardFooter>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-2">
              {quickActions.map((action) => (
                <Button
                  key={action.label}
                  variant="outline"
                  className="h-auto flex-col items-start gap-1 p-4 justify-start border-emerald-100 hover:border-emerald-200 hover:bg-emerald-50/50 transition-all duration-300"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-md bg-emerald-100 text-emerald-700">
                    <action.icon className="h-5 w-5" />
                  </div>
                  <div className="text-sm font-medium text-left">{action.label}</div>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

const tasks = [
  {
    id: 1,
    title: "Fix leaking faucet in Block 3",
    location: "Block 3, Unit 205",
    priority: "high",
    status: "in_progress",
  },
  {
    id: 2,
    title: "Replace light bulbs in common area",
    location: "Clubhouse Lobby",
    priority: "medium",
    status: "pending",
  },
  {
    id: 3,
    title: "Clean pool filters",
    location: "Swimming Pool Area",
    priority: "medium",
    status: "completed",
  },
  {
    id: 4,
    title: "Trim hedges along main entrance",
    location: "Main Entrance",
    priority: "low",
    status: "pending",
  },
  {
    id: 5,
    title: "Inspect fire extinguishers",
    location: "All Buildings",
    priority: "high",
    status: "pending",
  },
]

const events = [
  {
    id: 1,
    title: "Pool Maintenance",
    month: "May",
    day: "15",
    time: "8:00 AM - 12:00 PM",
  },
  {
    id: 2,
    title: "Homeowners Meeting",
    month: "May",
    day: "17",
    time: "6:00 PM - 8:00 PM",
  },
  {
    id: 3,
    title: "Garden Cleanup",
    month: "May",
    day: "20",
    time: "9:00 AM - 11:00 AM",
  },
]

const requests = [
  {
    id: 1,
    title: "AC not working",
    resident: "John Smith",
    location: "Block 2, Unit 103",
    priority: "urgent",
  },
  {
    id: 2,
    title: "Clogged drain",
    resident: "Maria Garcia",
    location: "Block 1, Unit 305",
    priority: "standard",
  },
  {
    id: 3,
    title: "Broken door handle",
    resident: "Robert Chen",
    location: "Block 4, Unit 201",
    priority: "standard",
  },
]

const quickActions = [
  {
    label: "Log Task",
    icon: ClipboardCheck,
  },
  {
    label: "View Schedule",
    icon: Calendar,
  },
  {
    label: "Resident Directory",
    icon: Users,
  },
  {
    label: "Facility Status",
    icon: Building,
  },
]
