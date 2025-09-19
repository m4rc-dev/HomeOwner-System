"use client"

import { useState } from "react"
import { BarChart, Calendar, Download, FileText, LineChart, PieChart, Search } from "lucide-react"
import Link from "next/link"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Sample reports data
const reports = [
  {
    id: "monthly-maintenance-summary",
    title: "Monthly Maintenance Summary",
    description: "Summary of all maintenance activities and service requests for the month of June 2023.",
    category: "Maintenance",
    generatedBy: "System",
    generatedDate: "Jul 1, 2023",
    period: "Jun 1 - Jun 30, 2023",
    format: "PDF",
    size: "2.4 MB",
    charts: ["bar", "pie"],
  },
  {
    id: "quarterly-facility-usage",
    title: "Quarterly Facility Usage",
    description: "Analysis of community facility usage patterns for Q2 2023.",
    category: "Facilities",
    generatedBy: "Admin",
    generatedDate: "Jul 5, 2023",
    period: "Apr 1 - Jun 30, 2023",
    format: "PDF",
    size: "3.8 MB",
    charts: ["bar", "line"],
  },
  {
    id: "security-incident-report",
    title: "Security Incident Report",
    description: "Detailed report of all security incidents and resolutions for June 2023.",
    category: "Security",
    generatedBy: "Security Team",
    generatedDate: "Jul 2, 2023",
    period: "Jun 1 - Jun 30, 2023",
    format: "PDF",
    size: "1.7 MB",
    charts: ["pie"],
  },
  {
    id: "staff-performance-metrics",
    title: "Staff Performance Metrics",
    description: "Performance evaluation metrics for maintenance and administrative staff.",
    category: "HR",
    generatedBy: "Management",
    generatedDate: "Jul 10, 2023",
    period: "Jan 1 - Jun 30, 2023",
    format: "XLSX",
    size: "1.2 MB",
    charts: ["bar", "line", "pie"],
  },
  {
    id: "resident-satisfaction-survey-results",
    title: "Resident Satisfaction Survey Results",
    description: "Analysis of the quarterly resident satisfaction survey responses.",
    category: "Community",
    generatedBy: "Admin",
    generatedDate: "Jul 8, 2023",
    period: "Apr 1 - Jun 30, 2023",
    format: "PDF",
    size: "4.5 MB",
    charts: ["bar", "pie"],
  },
]

export default function ReportsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [activeTab, setActiveTab] = useState("all")

  const filteredReports = reports.filter(
    (report) =>
      (activeTab === "all" || report.category.toLowerCase() === activeTab.toLowerCase()) &&
      (report.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        report.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        report.category.toLowerCase().includes(searchTerm.toLowerCase())),
  )

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Maintenance":
        return "bg-blue-100 text-blue-800"
      case "Facilities":
        return "bg-emerald-100 text-emerald-800"
      case "Security":
        return "bg-red-100 text-red-800"
      case "HR":
        return "bg-purple-100 text-purple-800"
      case "Community":
        return "bg-amber-100 text-amber-800"
      default:
        return "bg-slate-100 text-slate-800"
    }
  }

  const getFormatColor = (format: string) => {
    switch (format) {
      case "PDF":
        return "bg-red-50 text-red-800"
      case "XLSX":
        return "bg-emerald-50 text-emerald-800"
      case "DOCX":
        return "bg-blue-50 text-blue-800"
      default:
        return "bg-slate-50 text-slate-800"
    }
  }

  return (
    <div className="animate-fadeIn space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Reports</h1>
          <p className="text-muted-foreground">Access and generate community management reports.</p>
        </div>
        <Button className="group bg-emerald-600 hover:bg-emerald-700">
          <FileText className="mr-2 h-4 w-4 transition-transform group-hover:scale-110" />
          Generate Report
        </Button>
      </div>

      <div className="flex flex-col gap-4 md:flex-row">
        <div className="relative w-full md:w-64">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search reports..."
            className="w-full pl-8"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Tabs defaultValue="all" className="w-full" value={activeTab} onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="all" className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              All Reports
            </TabsTrigger>
            <TabsTrigger value="maintenance" className="flex items-center gap-2">
              Maintenance
            </TabsTrigger>
            <TabsTrigger value="facilities" className="flex items-center gap-2">
              Facilities
            </TabsTrigger>
            <TabsTrigger value="security" className="flex items-center gap-2">
              Security
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="grid gap-4">
        {filteredReports.length > 0 ? (
          filteredReports.map((report) => (
            <Card key={report.id} className="overflow-hidden transition-all duration-300 hover:shadow-md">
              <CardHeader className="pb-2">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <CardTitle className="text-lg">{report.title}</CardTitle>
                    <CardDescription className="flex items-center gap-2 pt-1">
                      <Calendar className="h-3.5 w-3.5" />
                      Generated: {report.generatedDate} by {report.generatedBy}
                    </CardDescription>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Badge className={getCategoryColor(report.category)}>{report.category}</Badge>
                    <Badge className={getFormatColor(report.format)}>{report.format}</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-sm">{report.description}</p>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2 rounded-md bg-muted/30 p-3">
                      <h4 className="text-xs font-medium uppercase text-muted-foreground">Report Details</h4>
                      <div className="grid grid-cols-[100px_1fr] gap-1 text-sm">
                        <span className="font-medium text-muted-foreground">Period:</span>
                        <span>{report.period}</span>
                        <span className="font-medium text-muted-foreground">Size:</span>
                        <span>{report.size}</span>
                      </div>
                    </div>
                    <div className="space-y-2 rounded-md bg-muted/30 p-3">
                      <h4 className="text-xs font-medium uppercase text-muted-foreground">Included Charts</h4>
                      <div className="flex flex-wrap gap-2">
                        {report.charts.includes("bar") && (
                          <div className="flex items-center gap-1 rounded-full bg-muted/50 px-2 py-1 text-xs">
                            <BarChart className="h-3 w-3" />
                            <span>Bar Chart</span>
                          </div>
                        )}
                        {report.charts.includes("pie") && (
                          <div className="flex items-center gap-1 rounded-full bg-muted/50 px-2 py-1 text-xs">
                            <PieChart className="h-3 w-3" />
                            <span>Pie Chart</span>
                          </div>
                        )}
                        {report.charts.includes("line") && (
                          <div className="flex items-center gap-1 rounded-full bg-muted/50 px-2 py-1 text-xs">
                            <LineChart className="h-3 w-3" />
                            <span>Line Chart</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex justify-between border-t bg-muted/10 px-6 py-3">
                <div className="text-xs text-muted-foreground">Category: {report.category}</div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="group" asChild>
                    <Link href={`/staff/reports/${report.id}`}>
                      <FileText className="mr-2 h-4 w-4 transition-transform group-hover:scale-110" />
                      View
                    </Link>
                  </Button>
                  <Button variant="outline" size="sm" className="group">
                    <Download className="mr-2 h-4 w-4 transition-transform group-hover:scale-110" />
                    Download
                  </Button>
                </div>
              </CardFooter>
            </Card>
          ))
        ) : (
          <div className="flex h-40 flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center">
            <FileText className="h-10 w-10 text-muted-foreground/60" />
            <h3 className="mt-4 text-lg font-semibold">No reports found</h3>
            <p className="text-muted-foreground">Try adjusting your search terms or generate a new report.</p>
          </div>
        )}
      </div>
    </div>
  )
}
