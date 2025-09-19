"use client"

import { AlertTriangle, Car, Clock, Eye, Plus, Search, Shield, User } from "lucide-react"
import { motion } from "framer-motion"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function SecurityManagementPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <div className="flex flex-col md:flex-row justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-emerald-600 to-green-500 bg-clip-text text-transparent">
            Security Management
          </h1>
          <p className="text-muted-foreground">Monitor and manage community security.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            className="bg-emerald-50 hover:bg-emerald-100 transition-all duration-300 hover:shadow-md"
          >
            <Eye className="mr-2 h-4 w-4" />
            View Logs
          </Button>
          <Button className="bg-emerald-600 hover:bg-emerald-700 transition-all duration-300 hover:shadow-md">
            <Plus className="mr-2 h-4 w-4" />
            Add Alert
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.3 }}
        >
          <Card className="shadow-sm hover:shadow-md transition-all duration-300 border-l-4 border-l-amber-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Alerts</CardTitle>
              <AlertTriangle className="h-4 w-4 text-amber-500 animate-pulse" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-amber-600">3</div>
              <p className="text-xs text-muted-foreground">2 high priority</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.3 }}
        >
          <Card className="shadow-sm hover:shadow-md transition-all duration-300 border-l-4 border-l-emerald-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Visitor Passes</CardTitle>
              <User className="h-4 w-4 text-emerald-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-emerald-600">12</div>
              <p className="text-xs text-muted-foreground">Active today</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.3 }}
        >
          <Card className="shadow-sm hover:shadow-md transition-all duration-300 border-l-4 border-l-emerald-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Gate Activity</CardTitle>
              <Clock className="h-4 w-4 text-emerald-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-emerald-600">87</div>
              <p className="text-xs text-muted-foreground">Entries today</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.3 }}
        >
          <Card className="shadow-sm hover:shadow-md transition-all duration-300 border-l-4 border-l-emerald-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Registered Vehicles</CardTitle>
              <Car className="h-4 w-4 text-emerald-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-emerald-600">342</div>
              <p className="text-xs text-muted-foreground">Total registered</p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <Tabs defaultValue="alerts" className="space-y-4">
        <TabsList className="bg-emerald-50/50 p-1">
          <TabsTrigger
            value="alerts"
            className="data-[state=active]:bg-white data-[state=active]:text-emerald-700 data-[state=active]:shadow-sm transition-all duration-300"
          >
            Security Alerts
          </TabsTrigger>
          <TabsTrigger
            value="visitors"
            className="data-[state=active]:bg-white data-[state=active]:text-emerald-700 data-[state=active]:shadow-sm transition-all duration-300"
          >
            Visitor Management
          </TabsTrigger>
          <TabsTrigger
            value="vehicles"
            className="data-[state=active]:bg-white data-[state=active]:text-emerald-700 data-[state=active]:shadow-sm transition-all duration-300"
          >
            Vehicle Registry
          </TabsTrigger>
          <TabsTrigger
            value="logs"
            className="data-[state=active]:bg-white data-[state=active]:text-emerald-700 data-[state=active]:shadow-sm transition-all duration-300"
          >
            Access Logs
          </TabsTrigger>
        </TabsList>
        <TabsContent value="alerts" className="space-y-4">
          <Card className="shadow-sm hover:shadow-md transition-all duration-300">
            <CardHeader>
              <CardTitle>Active Security Alerts</CardTitle>
              <CardDescription>Current security issues requiring attention</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border overflow-hidden">
                <div className="p-4 bg-gradient-to-r from-emerald-50 to-green-50">
                  <div className="grid grid-cols-5 font-medium text-sm">
                    <div className="col-span-2">Alert</div>
                    <div>Priority</div>
                    <div>Time</div>
                    <div>Actions</div>
                  </div>
                </div>
                <div className="divide-y">
                  {securityAlerts.map((alert, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className={`grid grid-cols-5 p-4 items-center hover:bg-emerald-50/30 transition-colors duration-200 ${
                        alert.priority === "High" ? "bg-red-50/30" : alert.priority === "Medium" ? "bg-amber-50/30" : ""
                      }`}
                    >
                      <div className="col-span-2">
                        <div className="font-medium">{alert.title}</div>
                        <div className="text-xs text-muted-foreground">{alert.location}</div>
                      </div>
                      <div>
                        <Badge
                          variant="outline"
                          className={`${
                            alert.priority === "High"
                              ? "border-red-200 bg-red-50 text-red-700 animate-pulse"
                              : alert.priority === "Medium"
                                ? "border-amber-200 bg-amber-50 text-amber-700"
                                : "border-emerald-200 bg-emerald-50 text-emerald-700"
                          }`}
                        >
                          {alert.priority}
                        </Badge>
                      </div>
                      <div className="text-sm">{alert.time}</div>
                      <div className="flex gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 transition-colors duration-200"
                        >
                          View
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 transition-colors duration-200"
                        >
                          Resolve
                        </Button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="visitors" className="space-y-4">
          <Card className="shadow-sm hover:shadow-md transition-all duration-300">
            <CardHeader>
              <div className="flex flex-col md:flex-row justify-between gap-4">
                <div>
                  <CardTitle>Visitor Management</CardTitle>
                  <CardDescription>Manage visitor passes and access</CardDescription>
                </div>
                <div className="relative w-full md:w-64 group">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground transition-colors group-focus-within:text-emerald-500" />
                  <Input
                    type="search"
                    placeholder="Search visitors..."
                    className="pl-8 w-full border-emerald-100 focus:border-emerald-300 transition-all duration-300"
                  />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="text-center py-12 text-muted-foreground bg-gradient-to-r from-emerald-50 to-green-50 rounded-lg"
              >
                <User className="h-12 w-12 mx-auto text-emerald-300 mb-3 animate-pulse" />
                <p className="text-emerald-700 font-medium">Select a visitor to view details</p>
                <p className="text-sm text-emerald-600/70 mt-1">Manage visitor passes and access permissions</p>
              </motion.div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="vehicles" className="space-y-4">
          <Card className="shadow-sm hover:shadow-md transition-all duration-300">
            <CardHeader>
              <div className="flex flex-col md:flex-row justify-between gap-4">
                <div>
                  <CardTitle>Vehicle Registry</CardTitle>
                  <CardDescription>Manage registered vehicles</CardDescription>
                </div>
                <div className="relative w-full md:w-64 group">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground transition-colors group-focus-within:text-emerald-500" />
                  <Input
                    type="search"
                    placeholder="Search vehicles..."
                    className="pl-8 w-full border-emerald-100 focus:border-emerald-300 transition-all duration-300"
                  />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="text-center py-12 text-muted-foreground bg-gradient-to-r from-emerald-50 to-green-50 rounded-lg"
              >
                <Car className="h-12 w-12 mx-auto text-emerald-300 mb-3 animate-pulse" />
                <p className="text-emerald-700 font-medium">Select a vehicle to view details</p>
                <p className="text-sm text-emerald-600/70 mt-1">Manage vehicle registrations and permissions</p>
              </motion.div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="logs" className="space-y-4">
          <Card className="shadow-sm hover:shadow-md transition-all duration-300">
            <CardHeader>
              <div className="flex flex-col md:flex-row justify-between gap-4">
                <div>
                  <CardTitle>Access Logs</CardTitle>
                  <CardDescription>Community entry and exit records</CardDescription>
                </div>
                <div className="relative w-full md:w-64 group">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground transition-colors group-focus-within:text-emerald-500" />
                  <Input
                    type="search"
                    placeholder="Search logs..."
                    className="pl-8 w-full border-emerald-100 focus:border-emerald-300 transition-all duration-300"
                  />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="text-center py-12 text-muted-foreground bg-gradient-to-r from-emerald-50 to-green-50 rounded-lg"
              >
                <Clock className="h-12 w-12 mx-auto text-emerald-300 mb-3 animate-pulse" />
                <p className="text-emerald-700 font-medium">Select a log entry to view details</p>
                <p className="text-sm text-emerald-600/70 mt-1">View entry and exit records for the community</p>
              </motion.div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Card className="shadow-sm hover:shadow-md transition-all duration-300">
        <CardHeader className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-t-lg">
          <CardTitle>Security Personnel</CardTitle>
          <CardDescription>Staff currently on duty</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            {securityPersonnel.map((person, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1, duration: 0.3 }}
                className="flex items-center gap-4 p-4 border rounded-lg hover:shadow-md hover:border-emerald-200 transition-all duration-300"
              >
                <div className="bg-gradient-to-br from-emerald-100 to-green-50 p-3 rounded-full shadow-sm">
                  <Shield className="h-5 w-5 text-emerald-600" />
                </div>
                <div>
                  <div className="font-medium">{person.name}</div>
                  <div className="text-xs text-muted-foreground">{person.position}</div>
                  <div className="text-xs text-emerald-600">{person.shift}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

const securityAlerts = [
  {
    title: "Gate Malfunction",
    location: "Main Entrance",
    priority: "High",
    time: "10:15 AM",
  },
  {
    title: "Unauthorized Vehicle",
    location: "Block 3",
    priority: "Medium",
    time: "9:45 AM",
  },
  {
    title: "Visitor Pass Expired",
    location: "Clubhouse",
    priority: "Low",
    time: "Yesterday",
  },
]

const securityPersonnel = [
  {
    name: "John Martinez",
    position: "Security Supervisor",
    shift: "Morning Shift (6AM-2PM)",
  },
  {
    name: "Lisa Chen",
    position: "Security Guard",
    shift: "Morning Shift (6AM-2PM)",
  },
  {
    name: "Robert Wilson",
    position: "Security Guard",
    shift: "Afternoon Shift (2PM-10PM)",
  },
]
