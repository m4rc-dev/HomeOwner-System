"use client"

import { useState } from "react"
import { Calendar, Download, FileText, Filter, Search, Upload } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Sample documents data
const documents = [
  {
    id: 1,
    title: "Maintenance Procedures Manual",
    description: "Comprehensive guide for all maintenance staff on standard procedures and protocols.",
    category: "Procedures",
    uploadedBy: "Admin",
    uploadDate: "Jan 15, 2023",
    fileSize: "4.2 MB",
    fileType: "PDF",
    version: "2.1",
    restricted: false,
  },
  {
    id: 2,
    title: "Emergency Response Plan",
    description: "Detailed procedures for handling various emergency situations within the community.",
    category: "Emergency",
    uploadedBy: "Security Team",
    uploadDate: "Mar 10, 2023",
    fileSize: "2.8 MB",
    fileType: "PDF",
    version: "1.5",
    restricted: true,
  },
  {
    id: 3,
    title: "Pool Maintenance Schedule",
    description: "Weekly and monthly maintenance tasks for the community pool facilities.",
    category: "Maintenance",
    uploadedBy: "Facilities Manager",
    uploadDate: "Apr 22, 2023",
    fileSize: "1.5 MB",
    fileType: "XLSX",
    version: "3.0",
    restricted: false,
  },
  {
    id: 4,
    title: "Staff Training Materials",
    description: "Training presentations and documents for new staff orientation.",
    category: "Training",
    uploadedBy: "HR Department",
    uploadDate: "Feb 5, 2023",
    fileSize: "15.7 MB",
    fileType: "ZIP",
    version: "2023-Q1",
    restricted: true,
  },
  {
    id: 5,
    title: "Vendor Contact List",
    description: "Contact information for all approved vendors and service providers.",
    category: "Contacts",
    uploadedBy: "Admin",
    uploadDate: "May 18, 2023",
    fileSize: "980 KB",
    fileType: "XLSX",
    version: "Current",
    restricted: false,
  },
]

export default function DocumentsPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredDocuments = documents.filter(
    (document) =>
      document.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      document.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      document.category.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getFileTypeColor = (fileType: string) => {
    switch (fileType) {
      case "PDF":
        return "bg-red-100 text-red-800"
      case "DOCX":
      case "DOC":
        return "bg-blue-100 text-blue-800"
      case "XLSX":
      case "XLS":
        return "bg-emerald-100 text-emerald-800"
      case "ZIP":
        return "bg-amber-100 text-amber-800"
      default:
        return "bg-slate-100 text-slate-800"
    }
  }

  return (
    <div className="animate-fadeIn space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Documents</h1>
          <p className="text-muted-foreground">Access and manage staff documents and resources.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button className="group bg-emerald-600 hover:bg-emerald-700">
            <Upload className="mr-2 h-4 w-4 transition-transform group-hover:scale-110" />
            Upload Document
          </Button>
          <Button variant="outline" className="group">
            <Filter className="mr-2 h-4 w-4 transition-transform group-hover:scale-110" />
            Filter
          </Button>
        </div>
      </div>

      <div className="flex flex-col gap-4 md:flex-row">
        <div className="relative w-full md:w-64">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search documents..."
            className="w-full pl-8"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Tabs defaultValue="all" className="w-full">
          <TabsList>
            <TabsTrigger value="all" className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              All
            </TabsTrigger>
            <TabsTrigger value="procedures" className="flex items-center gap-2">
              Procedures
            </TabsTrigger>
            <TabsTrigger value="maintenance" className="flex items-center gap-2">
              Maintenance
            </TabsTrigger>
            <TabsTrigger value="training" className="flex items-center gap-2">
              Training
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="grid gap-4">
        {filteredDocuments.length > 0 ? (
          filteredDocuments.map((document) => (
            <Card key={document.id} className="overflow-hidden transition-all duration-300 hover:shadow-md">
              <CardHeader className="pb-2">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <CardTitle className="text-lg">{document.title}</CardTitle>
                      {document.restricted && (
                        <Badge variant="outline" className="border-amber-200 bg-amber-100 text-amber-800">
                          Restricted
                        </Badge>
                      )}
                    </div>
                    <CardDescription className="flex items-center gap-2 pt-1">
                      <Calendar className="h-3.5 w-3.5" />
                      Uploaded: {document.uploadDate} by {document.uploadedBy}
                    </CardDescription>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Badge className={getFileTypeColor(document.fileType)}>{document.fileType}</Badge>
                    <Badge variant="outline" className="bg-muted/30">
                      {document.category}
                    </Badge>
                    <Badge variant="outline" className="bg-muted/30">
                      v{document.version}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm">{document.description}</p>
              </CardContent>
              <CardFooter className="flex justify-between border-t bg-muted/10 px-6 py-3">
                <div className="text-xs text-muted-foreground">File size: {document.fileSize}</div>
                <Button variant="outline" size="sm" className="group">
                  <Download className="mr-2 h-4 w-4 transition-transform group-hover:scale-110" />
                  Download
                </Button>
              </CardFooter>
            </Card>
          ))
        ) : (
          <div className="flex h-40 flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center">
            <FileText className="h-10 w-10 text-muted-foreground/60" />
            <h3 className="mt-4 text-lg font-semibold">No documents found</h3>
            <p className="text-muted-foreground">Try adjusting your search terms or upload a new document.</p>
          </div>
        )}
      </div>
    </div>
  )
}
