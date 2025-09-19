"use client"

import { useState } from "react"
import { Home, Search, User, UserPlus, Users } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Sample resident data
const residents = [
  {
    id: 1,
    name: "Emma Johnson",
    address: "123 Maple Lane",
    email: "emma.johnson@example.com",
    phone: "(555) 123-4567",
    status: "Active",
    moveInDate: "Jan 15, 2020",
    avatar: "/placeholder.svg?height=40&width=40",
    initials: "EJ",
  },
  {
    id: 2,
    name: "Michael Chen",
    address: "456 Oak Avenue",
    email: "michael.chen@example.com",
    phone: "(555) 234-5678",
    status: "Active",
    moveInDate: "Mar 22, 2019",
    avatar: "/placeholder.svg?height=40&width=40",
    initials: "MC",
  },
  {
    id: 3,
    name: "Sophia Rodriguez",
    address: "789 Pine Street",
    email: "sophia.rodriguez@example.com",
    phone: "(555) 345-6789",
    status: "Active",
    moveInDate: "Jul 10, 2021",
    avatar: "/placeholder.svg?height=40&width=40",
    initials: "SR",
  },
  {
    id: 4,
    name: "James Wilson",
    address: "101 Cedar Road",
    email: "james.wilson@example.com",
    phone: "(555) 456-7890",
    status: "Inactive",
    moveInDate: "Sep 5, 2018",
    avatar: "/placeholder.svg?height=40&width=40",
    initials: "JW",
  },
  {
    id: 5,
    name: "Olivia Kim",
    address: "202 Birch Boulevard",
    email: "olivia.kim@example.com",
    phone: "(555) 567-8901",
    status: "Active",
    moveInDate: "Feb 28, 2022",
    avatar: "/placeholder.svg?height=40&width=40",
    initials: "OK",
  },
]

export default function ResidentsPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredResidents = residents.filter(
    (resident) =>
      resident.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      resident.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
      resident.email.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="animate-fadeIn space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Residents Directory</h1>
          <p className="text-muted-foreground">Manage and view all residents in the community.</p>
        </div>
        <Button className="group bg-emerald-600 hover:bg-emerald-700">
          <UserPlus className="mr-2 h-4 w-4 transition-transform group-hover:scale-110" />
          Add Resident
        </Button>
      </div>

      <div className="flex flex-col gap-4 md:flex-row">
        <div className="relative w-full md:w-64">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search residents..."
            className="w-full pl-8"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Tabs defaultValue="all" className="w-full">
          <TabsList>
            <TabsTrigger value="all" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              All Residents
            </TabsTrigger>
            <TabsTrigger value="active" className="flex items-center gap-2">
              <User className="h-4 w-4" />
              Active
            </TabsTrigger>
            <TabsTrigger value="inactive" className="flex items-center gap-2">
              <User className="h-4 w-4" />
              Inactive
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredResidents.length > 0 ? (
          filteredResidents.map((resident) => (
            <Card key={resident.id} className="overflow-hidden transition-all duration-300 hover:shadow-md">
              <CardHeader className="bg-emerald-50/50 pb-2">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={resident.avatar || "/placeholder.svg"} alt={resident.name} />
                      <AvatarFallback>{resident.initials}</AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-lg">{resident.name}</CardTitle>
                      <CardDescription className="flex items-center gap-1">
                        <Home className="h-3 w-3" />
                        {resident.address}
                      </CardDescription>
                    </div>
                  </div>
                  <Badge variant={resident.status === "Active" ? "default" : "secondary"}>{resident.status}</Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-4">
                <div className="space-y-2 text-sm">
                  <div className="grid grid-cols-[100px_1fr]">
                    <span className="font-medium text-muted-foreground">Email:</span>
                    <span>{resident.email}</span>
                  </div>
                  <div className="grid grid-cols-[100px_1fr]">
                    <span className="font-medium text-muted-foreground">Phone:</span>
                    <span>{resident.phone}</span>
                  </div>
                  <div className="grid grid-cols-[100px_1fr]">
                    <span className="font-medium text-muted-foreground">Move-in Date:</span>
                    <span>{resident.moveInDate}</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex justify-between border-t bg-muted/10 px-6 py-3">
                <Button variant="outline" size="sm">
                  View Details
                </Button>
                <Button variant="outline" size="sm">
                  Contact
                </Button>
              </CardFooter>
            </Card>
          ))
        ) : (
          <div className="col-span-full flex h-40 flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center">
            <Users className="h-10 w-10 text-muted-foreground/60" />
            <h3 className="mt-4 text-lg font-semibold">No residents found</h3>
            <p className="text-muted-foreground">Try adjusting your search terms.</p>
          </div>
        )}
      </div>
    </div>
  )
}
