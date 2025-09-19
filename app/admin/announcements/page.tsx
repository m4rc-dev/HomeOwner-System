import { Plus } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function AdminAnnouncementsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Announcements</h1>
          <p className="text-muted-foreground">Create and manage community announcements.</p>
        </div>
        <Button size="sm">
          <Plus className="mr-2 h-4 w-4" />
          New Announcement
        </Button>
      </div>

      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">All Announcements</TabsTrigger>
          <TabsTrigger value="published">Published</TabsTrigger>
          <TabsTrigger value="drafts">Drafts</TabsTrigger>
          <TabsTrigger value="scheduled">Scheduled</TabsTrigger>
        </TabsList>
        <TabsContent value="all" className="space-y-4">
          <div className="rounded-md border">
            <div className="p-4">
              <div className="grid grid-cols-6 font-medium">
                <div className="col-span-2">Title</div>
                <div>Type</div>
                <div>Status</div>
                <div>Date</div>
                <div>Actions</div>
              </div>
            </div>
            <div className="divide-y">
              {adminAnnouncements.map((announcement, index) => (
                <div key={index} className="grid grid-cols-6 p-4 items-center">
                  <div className="col-span-2">
                    <div className="font-medium">{announcement.title}</div>
                    <div className="text-sm text-muted-foreground line-clamp-1">{announcement.content}</div>
                  </div>
                  <div>
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        announcement.type === "Important"
                          ? "bg-red-100 text-red-800"
                          : announcement.type === "Event"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-green-100 text-green-800"
                      }`}
                    >
                      {announcement.type}
                    </span>
                  </div>
                  <div>
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        announcement.status === "Published"
                          ? "bg-green-100 text-green-800"
                          : announcement.status === "Draft"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-blue-100 text-blue-800"
                      }`}
                    >
                      {announcement.status}
                    </span>
                  </div>
                  <div className="text-sm">{announcement.date}</div>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm">
                      Edit
                    </Button>
                    <Button variant="ghost" size="sm">
                      Delete
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>
        <TabsContent value="published" className="space-y-4">
          <div className="rounded-md border">
            <div className="p-4">
              <div className="grid grid-cols-6 font-medium">
                <div className="col-span-2">Title</div>
                <div>Type</div>
                <div>Status</div>
                <div>Date</div>
                <div>Actions</div>
              </div>
            </div>
            <div className="divide-y">
              {adminAnnouncements
                .filter((a) => a.status === "Published")
                .map((announcement, index) => (
                  <div key={index} className="grid grid-cols-6 p-4 items-center">
                    <div className="col-span-2">
                      <div className="font-medium">{announcement.title}</div>
                      <div className="text-sm text-muted-foreground line-clamp-1">{announcement.content}</div>
                    </div>
                    <div>
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          announcement.type === "Important"
                            ? "bg-red-100 text-red-800"
                            : announcement.type === "Event"
                              ? "bg-blue-100 text-blue-800"
                              : "bg-green-100 text-green-800"
                        }`}
                      >
                        {announcement.type}
                      </span>
                    </div>
                    <div>
                      <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold bg-green-100 text-green-800">
                        {announcement.status}
                      </span>
                    </div>
                    <div className="text-sm">{announcement.date}</div>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm">
                        Edit
                      </Button>
                      <Button variant="ghost" size="sm">
                        Delete
                      </Button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </TabsContent>
        <TabsContent value="drafts" className="space-y-4">
          <div className="rounded-md border">
            <div className="p-4">
              <div className="grid grid-cols-6 font-medium">
                <div className="col-span-2">Title</div>
                <div>Type</div>
                <div>Status</div>
                <div>Date</div>
                <div>Actions</div>
              </div>
            </div>
            <div className="divide-y">
              {adminAnnouncements
                .filter((a) => a.status === "Draft")
                .map((announcement, index) => (
                  <div key={index} className="grid grid-cols-6 p-4 items-center">
                    <div className="col-span-2">
                      <div className="font-medium">{announcement.title}</div>
                      <div className="text-sm text-muted-foreground line-clamp-1">{announcement.content}</div>
                    </div>
                    <div>
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          announcement.type === "Important"
                            ? "bg-red-100 text-red-800"
                            : announcement.type === "Event"
                              ? "bg-blue-100 text-blue-800"
                              : "bg-green-100 text-green-800"
                        }`}
                      >
                        {announcement.type}
                      </span>
                    </div>
                    <div>
                      <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold bg-yellow-100 text-yellow-800">
                        {announcement.status}
                      </span>
                    </div>
                    <div className="text-sm">{announcement.date}</div>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm">
                        Edit
                      </Button>
                      <Button variant="ghost" size="sm">
                        Delete
                      </Button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </TabsContent>
        <TabsContent value="scheduled" className="space-y-4">
          <div className="rounded-md border">
            <div className="p-4">
              <div className="grid grid-cols-6 font-medium">
                <div className="col-span-2">Title</div>
                <div>Type</div>
                <div>Status</div>
                <div>Date</div>
                <div>Actions</div>
              </div>
            </div>
            <div className="divide-y">
              {adminAnnouncements
                .filter((a) => a.status === "Scheduled")
                .map((announcement, index) => (
                  <div key={index} className="grid grid-cols-6 p-4 items-center">
                    <div className="col-span-2">
                      <div className="font-medium">{announcement.title}</div>
                      <div className="text-sm text-muted-foreground line-clamp-1">{announcement.content}</div>
                    </div>
                    <div>
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          announcement.type === "Important"
                            ? "bg-red-100 text-red-800"
                            : announcement.type === "Event"
                              ? "bg-blue-100 text-blue-800"
                              : "bg-green-100 text-green-800"
                        }`}
                      >
                        {announcement.type}
                      </span>
                    </div>
                    <div>
                      <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold bg-blue-100 text-blue-800">
                        {announcement.status}
                      </span>
                    </div>
                    <div className="text-sm">{announcement.date}</div>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm">
                        Edit
                      </Button>
                      <Button variant="ghost" size="sm">
                        Delete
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

const adminAnnouncements = [
  {
    title: "Water Interruption Notice",
    content:
      "Please be informed that there will be a scheduled water interruption on April 25, 2025, from 10:00 AM to 2:00 PM due to maintenance work on the main water lines.",
    type: "Important",
    status: "Published",
    date: "April 23, 2025",
  },
  {
    title: "Annual General Assembly",
    content:
      "The Annual General Assembly will be held on May 15, 2025, at 3:00 PM in the Clubhouse. All homeowners are encouraged to attend.",
    type: "Event",
    status: "Published",
    date: "April 20, 2025",
  },
  {
    title: "Community Meeting",
    content:
      "Monthly community meeting to discuss ongoing projects and community concerns. The meeting will be held on May 2, 2025, at 7:00 PM in the Clubhouse Main Hall.",
    type: "Event",
    status: "Published",
    date: "April 18, 2025",
  },
  {
    title: "Summer Festival",
    content:
      "Annual summer festival with food, games, and entertainment for all residents. The festival will be held on May 15, 2025, at 4:00 PM in the Community Park.",
    type: "Event",
    status: "Scheduled",
    date: "May 15, 2025",
  },
  {
    title: "Security System Upgrade",
    content:
      "We will be upgrading our security systems on April 28, 2025. There might be temporary disruptions to the gate access system during the upgrade.",
    type: "Notice",
    status: "Draft",
    date: "April 28, 2025",
  },
  {
    title: "New Waste Collection Schedule",
    content: "Starting May 1, we will be implementing a new waste collection schedule.",
    type: "Notice",
    status: "Draft",
    date: "May 1, 2025",
  },
]
