"use client"

import { useState } from "react"
import { Bell, Calendar, Edit, Plus, Search, Trash2 } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Modal } from "@/components/ui/modal"
import { AnnouncementForm } from "@/components/forms/announcement-form"

// Sample announcements data
const announcements = [
  {
    id: 1,
    title: "Community Pool Maintenance",
    content:
      "The community pool will be closed for maintenance from June 15-17. We apologize for any inconvenience and appreciate your understanding.",
    date: "Jun 10, 2023",
    author: "Maintenance Team",
    category: "Maintenance",
    priority: "High",
  },
  {
    id: 2,
    title: "Summer BBQ Event",
    content:
      "Join us for our annual summer BBQ at the community park on July 4th from 12-4pm. Food and drinks will be provided. Please RSVP by June 30th.",
    date: "Jun 15, 2023",
    author: "Events Committee",
    category: "Event",
    priority: "Medium",
  },
  {
    id: 3,
    title: "New Security Measures",
    content:
      "We're implementing new security measures at all entrance gates starting next month. Please check your email for details about new access codes.",
    date: "Jun 20, 2023",
    author: "Security Team",
    category: "Security",
    priority: "High",
  },
  {
    id: 4,
    title: "Landscaping Schedule Update",
    content:
      "The landscaping schedule has been updated for the summer months. Lawn care will now take place on Tuesdays and Fridays from 9am-3pm.",
    date: "Jun 22, 2023",
    author: "Maintenance Team",
    category: "Maintenance",
    priority: "Low",
  },
  {
    id: 5,
    title: "Board Meeting Notice",
    content:
      "The next HOA board meeting will be held on July 10th at 7pm in the community center. All residents are welcome to attend.",
    date: "Jun 25, 2023",
    author: "HOA Board",
    category: "Meeting",
    priority: "Medium",
  },
]

export default function AnnouncementsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [isNewAnnouncementModalOpen, setIsNewAnnouncementModalOpen] = useState(false)

  const filteredAnnouncements = announcements.filter(
    (announcement) =>
      announcement.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      announcement.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
      announcement.category.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High":
        return "bg-red-100 text-red-800"
      case "Medium":
        return "bg-amber-100 text-amber-800"
      case "Low":
        return "bg-emerald-100 text-emerald-800"
      default:
        return "bg-slate-100 text-slate-800"
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Maintenance":
        return "bg-blue-100 text-blue-800"
      case "Event":
        return "bg-purple-100 text-purple-800"
      case "Security":
        return "bg-emerald-100 text-emerald-800"
      case "Meeting":
        return "bg-amber-100 text-amber-800"
      default:
        return "bg-slate-100 text-slate-800"
    }
  }

  const handleNewAnnouncementSubmit = () => {
    // Here you would typically handle the form submission
    // For now, we'll just close the modal
    setIsNewAnnouncementModalOpen(false)
    // You could also add a success toast or notification here
  }

  return (
    <div className="animate-fadeIn space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Announcements</h1>
          <p className="text-muted-foreground">Create and manage community announcements.</p>
        </div>
        <Button
          className="group bg-emerald-600 hover:bg-emerald-700"
          onClick={() => setIsNewAnnouncementModalOpen(true)}
        >
          <Plus className="mr-2 h-4 w-4 transition-transform group-hover:scale-110" />
          New Announcement
        </Button>
      </div>

      <div className="flex flex-col gap-4 md:flex-row">
        <div className="relative w-full md:w-64">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search announcements..."
            className="w-full pl-8"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Tabs defaultValue="all" className="w-full">
          <TabsList>
            <TabsTrigger value="all" className="flex items-center gap-2">
              <Bell className="h-4 w-4" />
              All
            </TabsTrigger>
            <TabsTrigger value="maintenance" className="flex items-center gap-2">
              Maintenance
            </TabsTrigger>
            <TabsTrigger value="events" className="flex items-center gap-2">
              Events
            </TabsTrigger>
            <TabsTrigger value="security" className="flex items-center gap-2">
              Security
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="grid gap-4">
        {filteredAnnouncements.length > 0 ? (
          filteredAnnouncements.map((announcement) => (
            <Card key={announcement.id} className="overflow-hidden transition-all duration-300 hover:shadow-md">
              <CardHeader className="pb-2">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <CardTitle className="text-xl">{announcement.title}</CardTitle>
                    <CardDescription className="flex items-center gap-2 pt-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {announcement.date} • {announcement.author}
                    </CardDescription>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Badge className={getCategoryColor(announcement.category)}>{announcement.category}</Badge>
                    <Badge className={getPriorityColor(announcement.priority)}>{announcement.priority} Priority</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p>{announcement.content}</p>
              </CardContent>
              <CardFooter className="flex justify-end gap-2 border-t bg-muted/10 px-6 py-3">
                <Button variant="outline" size="sm" className="group">
                  <Edit className="mr-2 h-4 w-4 transition-transform group-hover:scale-110" />
                  Edit
                </Button>
                <Button variant="outline" size="sm" className="group text-red-600 hover:bg-red-50 hover:text-red-700">
                  <Trash2 className="mr-2 h-4 w-4 transition-transform group-hover:scale-110" />
                  Delete
                </Button>
              </CardFooter>
            </Card>
          ))
        ) : (
          <div className="flex h-40 flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center">
            <Bell className="h-10 w-10 text-muted-foreground/60" />
            <h3 className="mt-4 text-lg font-semibold">No announcements found</h3>
            <p className="text-muted-foreground">Try adjusting your search terms or create a new announcement.</p>
          </div>
        )}
      </div>

      <Modal
        isOpen={isNewAnnouncementModalOpen}
        onClose={() => setIsNewAnnouncementModalOpen(false)}
        title="Create New Announcement"
        description="Fill out the form below to create a new community announcement."
      >
        <AnnouncementForm
          onSubmit={handleNewAnnouncementSubmit}
          onCancel={() => setIsNewAnnouncementModalOpen(false)}
        />
      </Modal>
    </div>
  )
}
