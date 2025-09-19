"use client"

import { FileText, Plus, Search, Upload } from "lucide-react"
import { motion } from "framer-motion"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function DocumentManagementPage() {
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
            Document Management
          </h1>
          <p className="text-muted-foreground">Manage and organize community documents.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            className="bg-emerald-50 hover:bg-emerald-100 transition-all duration-300 hover:shadow-md"
          >
            <Upload className="mr-2 h-4 w-4" />
            Upload
          </Button>
          <Button className="bg-emerald-600 hover:bg-emerald-700 transition-all duration-300 hover:shadow-md">
            <Plus className="mr-2 h-4 w-4" />
            Add Document
          </Button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between gap-4">
        <div className="relative w-full md:w-96 group">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground transition-colors group-focus-within:text-emerald-500" />
          <Input
            type="search"
            placeholder="Search documents..."
            className="pl-8 w-full border-emerald-100 focus:border-emerald-300 transition-all duration-300"
          />
        </div>
      </div>

      <Tabs defaultValue="all" className="space-y-4">
        <TabsList className="bg-emerald-50/50 p-1">
          <TabsTrigger
            value="all"
            className="data-[state=active]:bg-white data-[state=active]:text-emerald-700 data-[state=active]:shadow-sm transition-all duration-300"
          >
            All Documents
          </TabsTrigger>
          <TabsTrigger
            value="community"
            className="data-[state=active]:bg-white data-[state=active]:text-emerald-700 data-[state=active]:shadow-sm transition-all duration-300"
          >
            Community
          </TabsTrigger>
          <TabsTrigger
            value="financial"
            className="data-[state=active]:bg-white data-[state=active]:text-emerald-700 data-[state=active]:shadow-sm transition-all duration-300"
          >
            Financial
          </TabsTrigger>
          <TabsTrigger
            value="forms"
            className="data-[state=active]:bg-white data-[state=active]:text-emerald-700 data-[state=active]:shadow-sm transition-all duration-300"
          >
            Forms
          </TabsTrigger>
          <TabsTrigger
            value="minutes"
            className="data-[state=active]:bg-white data-[state=active]:text-emerald-700 data-[state=active]:shadow-sm transition-all duration-300"
          >
            Meeting Minutes
          </TabsTrigger>
        </TabsList>
        <TabsContent value="all" className="space-y-4">
          <Card className="shadow-sm hover:shadow-md transition-all duration-300">
            <CardHeader>
              <CardTitle>Recent Documents</CardTitle>
              <CardDescription>Recently added or modified documents</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border overflow-hidden">
                <div className="p-4 bg-gradient-to-r from-emerald-50 to-green-50">
                  <div className="grid grid-cols-5 font-medium text-sm">
                    <div className="col-span-2">Document</div>
                    <div>Category</div>
                    <div>Date</div>
                    <div>Actions</div>
                  </div>
                </div>
                <div className="divide-y">
                  {documents.map((document, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="grid grid-cols-5 p-4 items-center hover:bg-emerald-50/30 transition-colors duration-200"
                    >
                      <div className="col-span-2 flex items-center gap-3">
                        <div className="bg-gradient-to-br from-emerald-100 to-green-50 p-2 rounded-md shadow-sm">
                          <FileText className="h-5 w-5 text-emerald-600" />
                        </div>
                        <div>
                          <div className="font-medium">{document.title}</div>
                          <div className="text-xs text-muted-foreground">{document.size}</div>
                        </div>
                      </div>
                      <div>{document.category}</div>
                      <div className="text-sm">{document.date}</div>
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
                          Download
                        </Button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="community" className="space-y-4">
          <Card className="shadow-sm hover:shadow-md transition-all duration-300">
            <CardHeader>
              <CardTitle>Community Documents</CardTitle>
              <CardDescription>Guidelines, policies, and community information</CardDescription>
            </CardHeader>
            <CardContent>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="text-center py-12 text-muted-foreground bg-gradient-to-r from-emerald-50 to-green-50 rounded-lg"
              >
                <FileText className="h-12 w-12 mx-auto text-emerald-300 mb-3 animate-pulse" />
                <p className="text-emerald-700 font-medium">Select a document to view details</p>
                <p className="text-sm text-emerald-600/70 mt-1">Or upload a new document to get started</p>
              </motion.div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="financial" className="space-y-4">
          <Card className="shadow-sm hover:shadow-md transition-all duration-300">
            <CardHeader>
              <CardTitle>Financial Documents</CardTitle>
              <CardDescription>Budgets, financial reports, and statements</CardDescription>
            </CardHeader>
            <CardContent>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="text-center py-12 text-muted-foreground bg-gradient-to-r from-emerald-50 to-green-50 rounded-lg"
              >
                <FileText className="h-12 w-12 mx-auto text-emerald-300 mb-3 animate-pulse" />
                <p className="text-emerald-700 font-medium">Select a document to view details</p>
                <p className="text-sm text-emerald-600/70 mt-1">Or upload a new document to get started</p>
              </motion.div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="forms" className="space-y-4">
          <Card className="shadow-sm hover:shadow-md transition-all duration-300">
            <CardHeader>
              <CardTitle>Forms</CardTitle>
              <CardDescription>Downloadable forms for residents</CardDescription>
            </CardHeader>
            <CardContent>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="text-center py-12 text-muted-foreground bg-gradient-to-r from-emerald-50 to-green-50 rounded-lg"
              >
                <FileText className="h-12 w-12 mx-auto text-emerald-300 mb-3 animate-pulse" />
                <p className="text-emerald-700 font-medium">Select a document to view details</p>
                <p className="text-sm text-emerald-600/70 mt-1">Or upload a new document to get started</p>
              </motion.div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="minutes" className="space-y-4">
          <Card className="shadow-sm hover:shadow-md transition-all duration-300">
            <CardHeader>
              <CardTitle>Meeting Minutes</CardTitle>
              <CardDescription>Records of community meetings</CardDescription>
            </CardHeader>
            <CardContent>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="text-center py-12 text-muted-foreground bg-gradient-to-r from-emerald-50 to-green-50 rounded-lg"
              >
                <FileText className="h-12 w-12 mx-auto text-emerald-300 mb-3 animate-pulse" />
                <p className="text-emerald-700 font-medium">Select a document to view details</p>
                <p className="text-sm text-emerald-600/70 mt-1">Or upload a new document to get started</p>
              </motion.div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </motion.div>
  )
}

const documents = [
  {
    title: "Community Guidelines 2025",
    size: "2.4 MB",
    category: "Community",
    date: "April 10, 2025",
  },
  {
    title: "Q1 Financial Report",
    size: "1.8 MB",
    category: "Financial",
    date: "April 5, 2025",
  },
  {
    title: "Facility Reservation Form",
    size: "520 KB",
    category: "Forms",
    date: "March 25, 2025",
  },
  {
    title: "March Board Meeting Minutes",
    size: "1.2 MB",
    category: "Minutes",
    date: "March 25, 2025",
  },
  {
    title: "Pool Usage Rules",
    size: "850 KB",
    category: "Community",
    date: "March 15, 2025",
  },
]
