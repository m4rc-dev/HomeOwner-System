"use client"

import { useState } from "react"
import { CalendarDays, ChevronRight, Megaphone } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Modal } from "@/components/ui/modal"

export default function AnnouncementsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<Announcement | null>(null)

  const handleViewAnnouncement = (announcement: Announcement) => {
    setSelectedAnnouncement(announcement)
    setIsModalOpen(true)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Announcements</h1>
        <p className="text-muted-foreground">Stay updated with the latest community announcements.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {announcements.map((announcement, index) => (
          <Card key={index} className="overflow-hidden transition-all duration-300 hover:shadow-md">
            <CardHeader className="bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950 dark:to-teal-950">
              <div className="flex items-center gap-2">
                <Megaphone className="h-5 w-5 text-emerald-600" />
                <CardTitle className="text-lg">{announcement.title}</CardTitle>
              </div>
              <CardDescription className="flex items-center gap-1">
                <CalendarDays className="h-3 w-3" />
                {announcement.date}
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-4">
              <p className="line-clamp-3">{announcement.content}</p>
            </CardContent>
            <CardFooter>
              <Button
                variant="ghost"
                className="flex items-center p-0 text-emerald-600"
                onClick={() => handleViewAnnouncement(announcement)}
              >
                Read more
                <ChevronRight className="ml-1 h-4 w-4" />
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {/* Announcement Detail Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedAnnouncement?.title || ""}
        description={`Posted on ${selectedAnnouncement?.date || ""}`}
      >
        <div className="space-y-4">
          <div className="prose max-w-none dark:prose-invert">
            <p>{selectedAnnouncement?.content}</p>
            {selectedAnnouncement?.additionalContent && (
              <>
                <p>{selectedAnnouncement.additionalContent}</p>
              </>
            )}
          </div>

          {selectedAnnouncement?.attachments && selectedAnnouncement.attachments.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-sm font-medium">Attachments</h3>
              <div className="space-y-2">
                {selectedAnnouncement.attachments.map((attachment, index) => (
                  <div key={index} className="flex items-center justify-between rounded-md border p-2">
                    <span className="text-sm">{attachment}</span>
                    <Button variant="ghost" size="sm">
                      Download
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex justify-end pt-4">
            <Button onClick={() => setIsModalOpen(false)}>Close</Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}

interface Announcement {
  title: string
  date: string
  content: string
  additionalContent?: string
  attachments?: string[]
}

const announcements: Announcement[] = [
  {
    title: "Annual Homeowners Meeting",
    date: "May 15, 2025",
    content:
      "The annual homeowners meeting will be held on May 30, 2025, at 7:00 PM in the clubhouse. All homeowners are encouraged to attend as we will be discussing important community matters and electing new board members.",
    additionalContent:
      "Please bring your homeowner ID and any questions or concerns you may have. Refreshments will be served. If you cannot attend, proxy forms are available at the administration office.",
    attachments: ["Meeting_Agenda.pdf", "Proxy_Form.pdf"],
  },
  {
    title: "Community Clean-up Day",
    date: "May 10, 2025",
    content:
      "Join us for our quarterly community clean-up day on May 20, 2025, from 8:00 AM to 12:00 PM. We will be focusing on the park areas and common spaces. Cleaning supplies will be provided, but please bring your own gloves.",
  },
  {
    title: "Swimming Pool Maintenance",
    date: "May 5, 2025",
    content:
      "The swimming pool will be closed for maintenance from May 12 to May 14, 2025. We apologize for any inconvenience and appreciate your understanding as we work to keep our facilities in top condition.",
  },
  {
    title: "New Security Measures",
    date: "April 28, 2025",
    content:
      "Starting June 1, 2025, we will be implementing new security measures at all entrance gates. All residents will receive new RFID stickers for their vehicles. Please visit the administration office to update your information and receive your new stickers.",
    attachments: ["Security_Update.pdf"],
  },
  {
    title: "Water Interruption Notice",
    date: "April 25, 2025",
    content:
      "There will be a scheduled water interruption on May 8, 2025, from 10:00 AM to 2:00 PM due to maintenance work by the local water utility. Please store enough water for your needs during this period.",
  },
  {
    title: "Community Garage Sale",
    date: "April 20, 2025",
    content:
      "Our annual community garage sale will be held on May 25, 2025, from 7:00 AM to 3:00 PM. Residents who wish to participate should register at the administration office by May 15. A fee of $10 will be collected to cover advertising and permits.",
    additionalContent:
      "Each participating household will be provided with balloons and signage. The association will advertise the event in local newspapers and online platforms.",
    attachments: ["Garage_Sale_Guidelines.pdf", "Registration_Form.pdf"],
  },
]
