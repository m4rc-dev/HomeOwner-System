"use client"

import { useState } from "react"
import { CheckCircle2, ClipboardCheck, Clock, Plus, RefreshCw, Search } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"

export default function StaffTasksPage() {
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [priorityFilter, setPriorityFilter] = useState("all")

  const handleRefresh = () => {
    setIsRefreshing(true)
    setTimeout(() => setIsRefreshing(false), 1500)
  }

  // Filter tasks based on search query, status, and priority
  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.location.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || task.status === statusFilter
    const matchesPriority = priorityFilter === "all" || task.priority === priorityFilter

    return matchesSearch && matchesStatus && matchesPriority
  })

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Task Management</h1>
          <p className="text-muted-foreground">View, filter, and manage your assigned tasks</p>
        </div>
        <div className="flex items-center gap-2">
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
          <Button size="sm" className="gap-2 bg-emerald-600 hover:bg-emerald-700 transition-all duration-300">
            <Plus className="h-4 w-4" />
            New Task
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card className="md:col-span-1 animate-slideUp" style={{ animationDelay: "100ms" }}>
          <CardHeader>
            <CardTitle className="text-base">Task Overview</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-1 text-sm">
                <span>Pending</span>
                <span className="font-medium">{tasks.filter((t) => t.status === "pending").length}</span>
              </div>
              <Progress value={30} className="h-2 bg-amber-100" indicatorClassName="bg-amber-500" />
            </div>
            <div>
              <div className="flex items-center justify-between mb-1 text-sm">
                <span>In Progress</span>
                <span className="font-medium">{tasks.filter((t) => t.status === "in_progress").length}</span>
              </div>
              <Progress value={20} className="h-2 bg-blue-100" indicatorClassName="bg-blue-500" />
            </div>
            <div>
              <div className="flex items-center justify-between mb-1 text-sm">
                <span>Completed</span>
                <span className="font-medium">{tasks.filter((t) => t.status === "completed").length}</span>
              </div>
              <Progress value={50} className="h-2 bg-emerald-100" indicatorClassName="bg-emerald-600" />
            </div>

            <div className="pt-4 border-t">
              <h3 className="text-sm font-medium mb-3">Filter by Status</h3>
              <div className="space-y-2">
                <Button
                  variant={statusFilter === "all" ? "default" : "outline"}
                  size="sm"
                  className="w-full justify-start text-sm"
                  onClick={() => setStatusFilter("all")}
                >
                  All Tasks
                </Button>
                <Button
                  variant={statusFilter === "pending" ? "default" : "outline"}
                  size="sm"
                  className="w-full justify-start text-sm"
                  onClick={() => setStatusFilter("pending")}
                >
                  Pending
                </Button>
                <Button
                  variant={statusFilter === "in_progress" ? "default" : "outline"}
                  size="sm"
                  className="w-full justify-start text-sm"
                  onClick={() => setStatusFilter("in_progress")}
                >
                  In Progress
                </Button>
                <Button
                  variant={statusFilter === "completed" ? "default" : "outline"}
                  size="sm"
                  className="w-full justify-start text-sm"
                  onClick={() => setStatusFilter("completed")}
                >
                  Completed
                </Button>
              </div>
            </div>

            <div className="pt-4 border-t">
              <h3 className="text-sm font-medium mb-3">Filter by Priority</h3>
              <div className="space-y-2">
                <Button
                  variant={priorityFilter === "all" ? "default" : "outline"}
                  size="sm"
                  className="w-full justify-start text-sm"
                  onClick={() => setPriorityFilter("all")}
                >
                  All Priorities
                </Button>
                <Button
                  variant={priorityFilter === "high" ? "default" : "outline"}
                  size="sm"
                  className="w-full justify-start text-sm"
                  onClick={() => setPriorityFilter("high")}
                >
                  High Priority
                </Button>
                <Button
                  variant={priorityFilter === "medium" ? "default" : "outline"}
                  size="sm"
                  className="w-full justify-start text-sm"
                  onClick={() => setPriorityFilter("medium")}
                >
                  Medium Priority
                </Button>
                <Button
                  variant={priorityFilter === "low" ? "default" : "outline"}
                  size="sm"
                  className="w-full justify-start text-sm"
                  onClick={() => setPriorityFilter("low")}
                >
                  Low Priority
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="md:col-span-3 animate-slideUp" style={{ animationDelay: "200ms" }}>
          <CardHeader>
            <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
              <CardTitle className="text-base">Task List</CardTitle>
              <div className="relative w-full md:w-64">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search tasks..."
                  className="pl-8 bg-slate-50 focus-visible:ring-emerald-500"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {filteredTasks.length > 0 ? (
              <div className="space-y-4">
                {filteredTasks.map((task, index) => (
                  <Card
                    key={task.id}
                    className="animate-slideRight hover:shadow-md transition-all duration-300 group"
                    style={{ animationDelay: `${(index + 1) * 100 + 200}ms` }}
                  >
                    <CardContent className="p-4">
                      <div className="flex flex-col md:flex-row md:items-center gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <Badge
                              variant="outline"
                              className={`${
                                task.priority === "high"
                                  ? "border-red-200 bg-red-50 text-red-700"
                                  : task.priority === "medium"
                                    ? "border-amber-200 bg-amber-50 text-amber-700"
                                    : "border-emerald-200 bg-emerald-50 text-emerald-700"
                              }`}
                            >
                              {task.priority} priority
                            </Badge>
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
                          <h3 className="font-medium group-hover:text-emerald-700 transition-colors duration-300">
                            {task.title}
                          </h3>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                            <Clock className="h-3 w-3" />
                            <span>{task.dueDate}</span>
                            <span>•</span>
                            <span>{task.location}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 self-end md:self-auto">
                          <Button
                            variant="outline"
                            size="sm"
                            className="border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                          >
                            Details
                          </Button>
                          <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">
                            <CheckCircle2 className="h-4 w-4 mr-1" />
                            Mark Complete
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <ClipboardCheck className="h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium">No tasks found</h3>
                <p className="text-muted-foreground mt-1">
                  {searchQuery ? "Try adjusting your search or filters" : "You have no tasks matching these filters"}
                </p>
              </div>
            )}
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
    dueDate: "Today, 5:00 PM",
  },
  {
    id: 2,
    title: "Replace light bulbs in common area",
    location: "Clubhouse Lobby",
    priority: "medium",
    status: "pending",
    dueDate: "Tomorrow, 10:00 AM",
  },
  {
    id: 3,
    title: "Clean pool filters",
    location: "Swimming Pool Area",
    priority: "medium",
    status: "completed",
    dueDate: "Yesterday, 3:00 PM",
  },
  {
    id: 4,
    title: "Trim hedges along main entrance",
    location: "Main Entrance",
    priority: "low",
    status: "pending",
    dueDate: "May 18, 9:00 AM",
  },
  {
    id: 5,
    title: "Inspect fire extinguishers",
    location: "All Buildings",
    priority: "high",
    status: "pending",
    dueDate: "May 17, 2:00 PM",
  },
  {
    id: 6,
    title: "Repair broken bench in park area",
    location: "Central Park",
    priority: "medium",
    status: "pending",
    dueDate: "May 19, 11:00 AM",
  },
  {
    id: 7,
    title: "Check security cameras",
    location: "Security Office",
    priority: "high",
    status: "completed",
    dueDate: "Yesterday, 5:00 PM",
  },
  {
    id: 8,
    title: "Clean gutters on Building A",
    location: "Building A",
    priority: "medium",
    status: "in_progress",
    dueDate: "Today, 3:00 PM",
  },
]
