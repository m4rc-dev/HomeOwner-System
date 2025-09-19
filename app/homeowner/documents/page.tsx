"use client"

import type React from "react"

import { useState } from "react"
import { FileText, Plus, Search } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Modal } from "@/components/ui/modal"

export default function DocumentsPage() {
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [documentTitle, setDocumentTitle] = useState("")
  const [documentCategory, setDocumentCategory] = useState("personal")

  const filteredDocuments = (docs: Document[]) => {
    if (!searchQuery) return docs
    return docs.filter(
      (doc) =>
        doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.category.toLowerCase().includes(searchQuery.toLowerCase()),
    )
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0])
    }
  }

  const handleUpload = () => {
    // Here you would typically handle the file upload
    console.log("Uploading:", {
      file: selectedFile,
      title: documentTitle,
      category: documentCategory,
    })

    // Reset form and close modal
    setSelectedFile(null)
    setDocumentTitle("")
    setDocumentCategory("personal")
    setIsUploadModalOpen(false)

    // You could also add a success toast or notification here
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Documents</h1>
          <p className="text-muted-foreground">Access and manage your important documents.</p>
        </div>
        <Button size="sm" onClick={() => setIsUploadModalOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Upload Document
        </Button>
      </div>

      <div className="relative">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search documents..."
          className="pl-8"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">All Documents</TabsTrigger>
          <TabsTrigger value="personal">Personal</TabsTrigger>
          <TabsTrigger value="community">Community</TabsTrigger>
          <TabsTrigger value="financial">Financial</TabsTrigger>
        </TabsList>
        <TabsContent value="all" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredDocuments(documents).map((document, index) => (
              <DocumentCard key={index} document={document} />
            ))}
          </div>
        </TabsContent>
        <TabsContent value="personal" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredDocuments(documents.filter((doc) => doc.category === "Personal")).map((document, index) => (
              <DocumentCard key={index} document={document} />
            ))}
          </div>
        </TabsContent>
        <TabsContent value="community" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredDocuments(documents.filter((doc) => doc.category === "Community")).map((document, index) => (
              <DocumentCard key={index} document={document} />
            ))}
          </div>
        </TabsContent>
        <TabsContent value="financial" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredDocuments(documents.filter((doc) => doc.category === "Financial")).map((document, index) => (
              <DocumentCard key={index} document={document} />
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Upload Document Modal */}
      <Modal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        title="Upload Document"
        description="Upload a new document to your collection."
      >
        <div className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="title" className="text-sm font-medium">
              Document Title
            </label>
            <Input
              id="title"
              placeholder="Enter document title"
              value={documentTitle}
              onChange={(e) => setDocumentTitle(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="category" className="text-sm font-medium">
              Category
            </label>
            <select
              id="category"
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              value={documentCategory}
              onChange={(e) => setDocumentCategory(e.target.value)}
            >
              <option value="personal">Personal</option>
              <option value="community">Community</option>
              <option value="financial">Financial</option>
            </select>
          </div>

          <div className="space-y-2">
            <label htmlFor="file" className="text-sm font-medium">
              File
            </label>
            <div className="flex items-center justify-center w-full">
              <label
                htmlFor="file-upload"
                className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100"
              >
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <FileText className="w-8 h-8 mb-2 text-gray-500" />
                  <p className="mb-2 text-sm text-gray-500">
                    <span className="font-semibold">Click to upload</span> or drag and drop
                  </p>
                  <p className="text-xs text-gray-500">PDF, DOC, DOCX, XLS, XLSX (MAX. 10MB)</p>
                </div>
                <input
                  id="file-upload"
                  type="file"
                  className="hidden"
                  accept=".pdf,.doc,.docx,.xls,.xlsx"
                  onChange={handleFileChange}
                />
              </label>
            </div>
            {selectedFile && (
              <p className="text-sm text-green-600">
                Selected: {selectedFile.name} ({Math.round(selectedFile.size / 1024)} KB)
              </p>
            )}
          </div>

          <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={() => setIsUploadModalOpen(false)}>
              Cancel
            </Button>
            <Button type="button" onClick={handleUpload} disabled={!selectedFile || !documentTitle}>
              Upload
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}

interface Document {
  title: string
  category: string
  date: string
  size: string
  type: string
}

function DocumentCard({ document }: { document: Document }) {
  return (
    <Card className="transition-all duration-300 hover:shadow-md">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg">{document.title}</CardTitle>
        <CardDescription>{document.date}</CardDescription>
      </CardHeader>
      <CardContent className="pb-2">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center">
            <FileText className="mr-2 h-4 w-4 text-muted-foreground" />
            <span>{document.type}</span>
          </div>
          <span className="text-muted-foreground">{document.size}</span>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="ghost" size="sm">
          View
        </Button>
        <Button variant="ghost" size="sm">
          Download
        </Button>
      </CardFooter>
    </Card>
  )
}

const documents: Document[] = [
  {
    title: "Property Deed",
    category: "Personal",
    date: "January 15, 2025",
    size: "2.4 MB",
    type: "PDF",
  },
  {
    title: "HOA Rules and Regulations",
    category: "Community",
    date: "February 10, 2025",
    size: "1.8 MB",
    type: "PDF",
  },
  {
    title: "Payment Receipt - Q1 2025",
    category: "Financial",
    date: "March 5, 2025",
    size: "850 KB",
    type: "PDF",
  },
  {
    title: "Home Insurance Policy",
    category: "Personal",
    date: "December 20, 2024",
    size: "3.2 MB",
    type: "PDF",
  },
  {
    title: "Community Newsletter - April",
    category: "Community",
    date: "April 1, 2025",
    size: "1.5 MB",
    type: "PDF",
  },
  {
    title: "Property Tax Statement",
    category: "Financial",
    date: "January 30, 2025",
    size: "1.1 MB",
    type: "PDF",
  },
]

const CodeProject = () => {
  return null
}

const Actions = () => {
  return null
}

const Action = () => {
  return null
}
