"use client"

import { useState } from "react"
import { ArrowLeft, BarChart, Download, FileText, LineChart, PieChart } from "lucide-react"
import Link from "next/link"
import { useParams } from "next/navigation"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Chart, ChartAxisX, ChartBar, ChartContainer, ChartDonut, ChartGrid, ChartLine } from "@/components/ui/chart"

// Sample data for Monthly Maintenance Summary
const monthlyMaintenanceData = {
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
  barChartData: [
    { name: "Plumbing", value: 14 },
    { name: "Electrical", value: 8 },
    { name: "HVAC", value: 6 },
    { name: "Landscaping", value: 12 },
    { name: "General", value: 9 },
  ],
  pieChartData: [
    { name: "Completed", value: 32 },
    { name: "In Progress", value: 12 },
    { name: "Pending", value: 5 },
  ],
}

// Sample data for Quarterly Facility Usage
const quarterlyFacilityData = {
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
  barChartData: [
    { name: "Pool", value: 245 },
    { name: "Gym", value: 180 },
    { name: "Tennis", value: 120 },
    { name: "Clubhouse", value: 95 },
    { name: "Park", value: 210 },
  ],
  lineChartData: [
    { month: "April", pool: 75, gym: 55, tennis: 35, clubhouse: 25, park: 60 },
    { month: "May", pool: 85, gym: 60, tennis: 40, clubhouse: 30, park: 70 },
    { month: "June", pool: 95, gym: 65, tennis: 45, clubhouse: 40, park: 80 },
  ],
}

// Sample data for Security Incident Report
const securityIncidentData = {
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
  pieChartData: [
    { name: "Gate Access", value: 8 },
    { name: "Alarm Triggers", value: 5 },
    { name: "Suspicious Activity", value: 3 },
    { name: "Parking Violations", value: 12 },
    { name: "Other", value: 2 },
  ],
}

// Sample data for Staff Performance Metrics
const staffPerformanceData = {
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
  barChartData: [
    { name: "Maintenance", value: 92 },
    { name: "Admin", value: 88 },
    { name: "Security", value: 90 },
    { name: "Management", value: 85 },
  ],
  lineChartData: [
    { month: "Jan", maintenance: 85, admin: 82, security: 88, management: 80 },
    { month: "Feb", maintenance: 87, admin: 84, security: 89, management: 82 },
    { month: "Mar", maintenance: 88, admin: 85, security: 87, management: 83 },
    { month: "Apr", maintenance: 90, admin: 86, security: 88, management: 84 },
    { month: "May", maintenance: 91, admin: 87, security: 89, management: 84 },
    { month: "Jun", maintenance: 92, admin: 88, security: 90, management: 85 },
  ],
  pieChartData: [
    { name: "Excellent", value: 15 },
    { name: "Good", value: 8 },
    { name: "Average", value: 5 },
    { name: "Needs Improvement", value: 2 },
  ],
}

// Sample data for Resident Satisfaction Survey
const residentSatisfactionData = {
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
  barChartData: [
    { name: "Maintenance", value: 4.2 },
    { name: "Amenities", value: 4.5 },
    { name: "Staff", value: 4.7 },
    { name: "Security", value: 4.3 },
    { name: "Overall", value: 4.4 },
  ],
  pieChartData: [
    { name: "Very Satisfied", value: 65 },
    { name: "Satisfied", value: 25 },
    { name: "Neutral", value: 7 },
    { name: "Dissatisfied", value: 2 },
    { name: "Very Dissatisfied", value: 1 },
  ],
}

const allReports = {
  "monthly-maintenance-summary": monthlyMaintenanceData,
  "quarterly-facility-usage": quarterlyFacilityData,
  "security-incident-report": securityIncidentData,
  "staff-performance-metrics": staffPerformanceData,
  "resident-satisfaction-survey-results": residentSatisfactionData,
}

export default function ReportDetailPage() {
  const params = useParams()
  const reportId = params.id as string
  const report = allReports[reportId as keyof typeof allReports]
  const [activeTab, setActiveTab] = useState("overview")

  if (!report) {
    return (
      <div className="flex h-full flex-col items-center justify-center">
        <FileText className="h-16 w-16 text-muted-foreground/60" />
        <h2 className="mt-4 text-2xl font-semibold">Report Not Found</h2>
        <p className="text-muted-foreground">The requested report could not be found.</p>
        <Button asChild className="mt-6">
          <Link href="/staff/reports">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Reports
          </Link>
        </Button>
      </div>
    )
  }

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
        <div className="flex items-center gap-3">
          <Button variant="outline" size="icon" asChild>
            <Link href="/staff/reports">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <div>
            <h1 className="text-2xl font-bold tracking-tight md:text-3xl">{report.title}</h1>
            <p className="text-muted-foreground">{report.description}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="group">
            <FileText className="mr-2 h-4 w-4 transition-transform group-hover:scale-110" />
            View Full Report
          </Button>
          <Button className="group bg-emerald-600 hover:bg-emerald-700">
            <Download className="mr-2 h-4 w-4 transition-transform group-hover:scale-110" />
            Download
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Report Details</CardTitle>
              <CardDescription>Information about this report</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  <Badge className={getCategoryColor(report.category)}>{report.category}</Badge>
                  <Badge className={getFormatColor(report.format)}>{report.format}</Badge>
                </div>
                <div className="space-y-2">
                  <div className="grid grid-cols-[120px_1fr] gap-1 text-sm">
                    <span className="font-medium text-muted-foreground">Generated:</span>
                    <span>{report.generatedDate}</span>
                    <span className="font-medium text-muted-foreground">Generated By:</span>
                    <span>{report.generatedBy}</span>
                    <span className="font-medium text-muted-foreground">Period:</span>
                    <span>{report.period}</span>
                    <span className="font-medium text-muted-foreground">Size:</span>
                    <span>{report.size}</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <h4 className="text-sm font-medium">Included Charts</h4>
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
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Charts & Visualizations</CardTitle>
              <CardDescription>Visual representation of report data</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="mb-4">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  {report.charts.includes("bar") && <TabsTrigger value="bar">Bar Chart</TabsTrigger>}
                  {report.charts.includes("pie") && <TabsTrigger value="pie">Pie Chart</TabsTrigger>}
                  {report.charts.includes("line") && <TabsTrigger value="line">Line Chart</TabsTrigger>}
                </TabsList>

                <TabsContent value="overview" className="space-y-6">
                  <div className="grid gap-6 md:grid-cols-2">
                    {report.charts.includes("bar") && (
                      <Card>
                        <CardHeader className="pb-2">
                          <CardTitle className="text-base">Bar Chart</CardTitle>
                        </CardHeader>
                        <CardContent className="h-[250px]">
                          {report.barChartData && (
                            <Chart
                              data={report.barChartData}
                              x={(d) => d.name}
                              y={(d) => d.value}
                              className="h-full w-full"
                            >
                              <ChartContainer className="h-full w-full">
                                <ChartGrid vertical />
                                <ChartAxisX />
                                <ChartBar
                                  x="name"
                                  y="value"
                                  colors={["#10b981", "#0ea5e9", "#8b5cf6", "#f59e0b", "#ef4444"]}
                                />
                              </ChartContainer>
                            </Chart>
                          )}
                        </CardContent>
                      </Card>
                    )}

                    {report.charts.includes("pie") && (
                      <Card>
                        <CardHeader className="pb-2">
                          <CardTitle className="text-base">Pie Chart</CardTitle>
                        </CardHeader>
                        <CardContent className="flex h-[250px] items-center justify-center">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="h-[200px] w-[200px]">
                              <ChartDonut
                                value={report.pieChartData?.[0]?.value || 0}
                                max={report.pieChartData?.reduce((acc, item) => acc + item.value, 0) || 100}
                                color="#10b981"
                                className="h-full w-full"
                              />
                            </div>
                            <div className="flex flex-col justify-center space-y-2">
                              {report.pieChartData?.map((item, i) => (
                                <div key={i} className="flex items-center gap-2">
                                  <div
                                    className="h-3 w-3 rounded-full"
                                    style={{
                                      backgroundColor: ["#10b981", "#0ea5e9", "#8b5cf6", "#f59e0b", "#ef4444"][i % 5],
                                    }}
                                  ></div>
                                  <span className="text-sm">
                                    {item.name}: {item.value}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    )}

                    {report.charts.includes("line") && (
                      <Card>
                        <CardHeader className="pb-2">
                          <CardTitle className="text-base">Line Chart</CardTitle>
                        </CardHeader>
                        <CardContent className="h-[250px]">
                          {report.lineChartData && (
                            <Chart
                              data={report.lineChartData}
                              x={(d) => d.month}
                              y={(d) => {
                                // Get the first non-month property
                                const firstDataKey = Object.keys(d).find((key) => key !== "month")
                                return firstDataKey ? d[firstDataKey as keyof typeof d] : 0
                              }}
                              className="h-full w-full"
                            >
                              <ChartContainer className="h-full w-full">
                                <ChartGrid />
                                <ChartAxisX />
                                <ChartLine x="month" y="maintenance" className="stroke-emerald-500" />
                                {report.lineChartData[0]?.admin !== undefined && (
                                  <ChartLine x="month" y="admin" className="stroke-blue-500" />
                                )}
                                {report.lineChartData[0]?.security !== undefined && (
                                  <ChartLine x="month" y="security" className="stroke-purple-500" />
                                )}
                                {report.lineChartData[0]?.management !== undefined && (
                                  <ChartLine x="month" y="management" className="stroke-amber-500" />
                                )}
                                {report.lineChartData[0]?.pool !== undefined && (
                                  <ChartLine x="month" y="pool" className="stroke-emerald-500" />
                                )}
                                {report.lineChartData[0]?.gym !== undefined && (
                                  <ChartLine x="month" y="gym" className="stroke-blue-500" />
                                )}
                                {report.lineChartData[0]?.tennis !== undefined && (
                                  <ChartLine x="month" y="tennis" className="stroke-purple-500" />
                                )}
                                {report.lineChartData[0]?.clubhouse !== undefined && (
                                  <ChartLine x="month" y="clubhouse" className="stroke-amber-500" />
                                )}
                                {report.lineChartData[0]?.park !== undefined && (
                                  <ChartLine x="month" y="park" className="stroke-red-500" />
                                )}
                              </ChartContainer>
                            </Chart>
                          )}
                        </CardContent>
                      </Card>
                    )}
                  </div>
                </TabsContent>

                {report.charts.includes("bar") && (
                  <TabsContent value="bar">
                    <Card>
                      <CardHeader>
                        <CardTitle>Bar Chart</CardTitle>
                        <CardDescription>
                          {report.category === "Maintenance"
                            ? "Distribution of maintenance requests by type"
                            : report.category === "Facilities"
                              ? "Facility usage by location"
                              : "Data visualization"}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="h-[400px]">
                        {report.barChartData && (
                          <Chart
                            data={report.barChartData}
                            x={(d) => d.name}
                            y={(d) => d.value}
                            className="h-full w-full"
                          >
                            <ChartContainer className="h-full w-full">
                              <ChartGrid vertical />
                              <ChartAxisX />
                              <ChartBar
                                x="name"
                                y="value"
                                colors={["#10b981", "#0ea5e9", "#8b5cf6", "#f59e0b", "#ef4444"]}
                              />
                            </ChartContainer>
                          </Chart>
                        )}
                      </CardContent>
                    </Card>
                  </TabsContent>
                )}

                {report.charts.includes("pie") && (
                  <TabsContent value="pie">
                    <Card>
                      <CardHeader>
                        <CardTitle>Pie Chart</CardTitle>
                        <CardDescription>
                          {report.category === "Maintenance"
                            ? "Status distribution of maintenance requests"
                            : report.category === "Security"
                              ? "Types of security incidents"
                              : report.category === "Community"
                                ? "Resident satisfaction levels"
                                : "Data distribution"}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="flex h-[400px] items-center justify-center">
                        <div className="grid grid-cols-2 gap-8">
                          <div className="h-[300px] w-[300px]">
                            <ChartDonut
                              value={report.pieChartData?.[0]?.value || 0}
                              max={report.pieChartData?.reduce((acc, item) => acc + item.value, 0) || 100}
                              color="#10b981"
                              className="h-full w-full"
                            />
                          </div>
                          <div className="flex flex-col justify-center space-y-4">
                            {report.pieChartData?.map((item, i) => (
                              <div key={i} className="flex items-center gap-3">
                                <div
                                  className="h-4 w-4 rounded-full"
                                  style={{
                                    backgroundColor: ["#10b981", "#0ea5e9", "#8b5cf6", "#f59e0b", "#ef4444"][i % 5],
                                  }}
                                ></div>
                                <span>
                                  {item.name}: {item.value}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                )}

                {report.charts.includes("line") && (
                  <TabsContent value="line">
                    <Card>
                      <CardHeader>
                        <CardTitle>Line Chart</CardTitle>
                        <CardDescription>
                          {report.category === "Facilities"
                            ? "Facility usage trends over time"
                            : report.category === "HR"
                              ? "Staff performance trends"
                              : "Trend analysis"}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="h-[400px]">
                        {report.lineChartData && (
                          <Chart
                            data={report.lineChartData}
                            x={(d) => d.month}
                            y={(d) => {
                              // Get the first non-month property
                              const firstDataKey = Object.keys(d).find((key) => key !== "month")
                              return firstDataKey ? d[firstDataKey as keyof typeof d] : 0
                            }}
                            className="h-full w-full"
                          >
                            <ChartContainer className="h-full w-full">
                              <ChartGrid />
                              <ChartAxisX />
                              <ChartLine x="month" y="maintenance" className="stroke-emerald-500" />
                              {report.lineChartData[0]?.admin !== undefined && (
                                <ChartLine x="month" y="admin" className="stroke-blue-500" />
                              )}
                              {report.lineChartData[0]?.security !== undefined && (
                                <ChartLine x="month" y="security" className="stroke-purple-500" />
                              )}
                              {report.lineChartData[0]?.management !== undefined && (
                                <ChartLine x="month" y="management" className="stroke-amber-500" />
                              )}
                              {report.lineChartData[0]?.pool !== undefined && (
                                <ChartLine x="month" y="pool" className="stroke-emerald-500" />
                              )}
                              {report.lineChartData[0]?.gym !== undefined && (
                                <ChartLine x="month" y="gym" className="stroke-blue-500" />
                              )}
                              {report.lineChartData[0]?.tennis !== undefined && (
                                <ChartLine x="month" y="tennis" className="stroke-purple-500" />
                              )}
                              {report.lineChartData[0]?.clubhouse !== undefined && (
                                <ChartLine x="month" y="clubhouse" className="stroke-amber-500" />
                              )}
                              {report.lineChartData[0]?.park !== undefined && (
                                <ChartLine x="month" y="park" className="stroke-red-500" />
                              )}
                            </ChartContainer>
                          </Chart>
                        )}
                      </CardContent>
                    </Card>
                  </TabsContent>
                )}
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
