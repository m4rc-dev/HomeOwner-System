"use client"

import { BarChart, Download, FileText, LineChart, PieChart, Plus } from "lucide-react"
import { motion } from "framer-motion"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function ReportsAnalyticsPage() {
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
            Reports & Analytics
          </h1>
          <p className="text-muted-foreground">Generate and view community reports and analytics.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            className="bg-emerald-50 hover:bg-emerald-100 transition-all duration-300 hover:shadow-md"
          >
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button className="bg-emerald-600 hover:bg-emerald-700 transition-all duration-300 hover:shadow-md">
            <Plus className="mr-2 h-4 w-4" />
            New Report
          </Button>
        </div>
      </div>

      <Tabs defaultValue="financial" className="space-y-4">
        <TabsList className="bg-emerald-50/50 p-1">
          <TabsTrigger
            value="financial"
            className="data-[state=active]:bg-white data-[state=active]:text-emerald-700 data-[state=active]:shadow-sm transition-all duration-300"
          >
            Financial Reports
          </TabsTrigger>
          <TabsTrigger
            value="operations"
            className="data-[state=active]:bg-white data-[state=active]:text-emerald-700 data-[state=active]:shadow-sm transition-all duration-300"
          >
            Operations Reports
          </TabsTrigger>
          <TabsTrigger
            value="community"
            className="data-[state=active]:bg-white data-[state=active]:text-emerald-700 data-[state=active]:shadow-sm transition-all duration-300"
          >
            Community Reports
          </TabsTrigger>
          <TabsTrigger
            value="custom"
            className="data-[state=active]:bg-white data-[state=active]:text-emerald-700 data-[state=active]:shadow-sm transition-all duration-300"
          >
            Custom Reports
          </TabsTrigger>
        </TabsList>
        <TabsContent value="financial" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.3 }}
            >
              <Card className="shadow-sm hover:shadow-md transition-all duration-300 h-full">
                <CardHeader className="pb-2 bg-gradient-to-r from-emerald-50 to-green-50 rounded-t-lg">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <BarChart className="h-5 w-5 text-emerald-500" />
                    Revenue Report
                  </CardTitle>
                  <CardDescription>Monthly revenue breakdown</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-40 bg-gradient-to-br from-emerald-50/50 to-green-50/50 rounded-md flex items-center justify-center text-emerald-700 group hover:from-emerald-100/50 hover:to-green-100/50 transition-all duration-300">
                    <BarChart className="h-12 w-12 text-emerald-300 group-hover:text-emerald-400 transition-colors duration-300 animate-pulse" />
                  </div>
                  <div className="flex justify-between mt-4">
                    <Button variant="outline" size="sm" className="hover:bg-emerald-50 transition-colors duration-200">
                      View Details
                    </Button>
                    <Button variant="outline" size="sm" className="hover:bg-emerald-50 transition-colors duration-200">
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.3 }}
            >
              <Card className="shadow-sm hover:shadow-md transition-all duration-300 h-full">
                <CardHeader className="pb-2 bg-gradient-to-r from-emerald-50 to-green-50 rounded-t-lg">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <PieChart className="h-5 w-5 text-emerald-500" />
                    Collection Rate
                  </CardTitle>
                  <CardDescription>Dues collection analysis</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-40 bg-gradient-to-br from-emerald-50/50 to-green-50/50 rounded-md flex items-center justify-center text-emerald-700 group hover:from-emerald-100/50 hover:to-green-100/50 transition-all duration-300">
                    <PieChart className="h-12 w-12 text-emerald-300 group-hover:text-emerald-400 transition-colors duration-300 animate-pulse" />
                  </div>
                  <div className="flex justify-between mt-4">
                    <Button variant="outline" size="sm" className="hover:bg-emerald-50 transition-colors duration-200">
                      View Details
                    </Button>
                    <Button variant="outline" size="sm" className="hover:bg-emerald-50 transition-colors duration-200">
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.3 }}
            >
              <Card className="shadow-sm hover:shadow-md transition-all duration-300 h-full">
                <CardHeader className="pb-2 bg-gradient-to-r from-emerald-50 to-green-50 rounded-t-lg">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <LineChart className="h-5 w-5 text-emerald-500" />
                    Expense Tracking
                  </CardTitle>
                  <CardDescription>Monthly expense analysis</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-40 bg-gradient-to-br from-emerald-50/50 to-green-50/50 rounded-md flex items-center justify-center text-emerald-700 group hover:from-emerald-100/50 hover:to-green-100/50 transition-all duration-300">
                    <LineChart className="h-12 w-12 text-emerald-300 group-hover:text-emerald-400 transition-colors duration-300 animate-pulse" />
                  </div>
                  <div className="flex justify-between mt-4">
                    <Button variant="outline" size="sm" className="hover:bg-emerald-50 transition-colors duration-200">
                      View Details
                    </Button>
                    <Button variant="outline" size="sm" className="hover:bg-emerald-50 transition-colors duration-200">
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          <Card className="shadow-sm hover:shadow-md transition-all duration-300">
            <CardHeader className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-t-lg">
              <CardTitle>Recent Financial Reports</CardTitle>
              <CardDescription>Generated financial reports</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border overflow-hidden">
                <div className="p-4 bg-gradient-to-r from-emerald-50 to-green-50">
                  <div className="grid grid-cols-5 font-medium text-sm">
                    <div className="col-span-2">Report</div>
                    <div>Type</div>
                    <div>Date</div>
                    <div>Actions</div>
                  </div>
                </div>
                <div className="divide-y">
                  {financialReports.map((report, index) => (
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
                          <div className="font-medium">{report.title}</div>
                          <div className="text-xs text-muted-foreground">{report.description}</div>
                        </div>
                      </div>
                      <div>{report.type}</div>
                      <div className="text-sm">{report.date}</div>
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
        <TabsContent value="operations" className="space-y-4">
          <Card className="shadow-sm hover:shadow-md transition-all duration-300">
            <CardHeader className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-t-lg">
              <CardTitle>Operations Reports</CardTitle>
              <CardDescription>Facility usage and maintenance reports</CardDescription>
            </CardHeader>
            <CardContent>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="text-center py-12 text-muted-foreground bg-gradient-to-r from-emerald-50 to-green-50 rounded-lg"
              >
                <BarChart className="h-12 w-12 mx-auto text-emerald-300 mb-3 animate-pulse" />
                <p className="text-emerald-700 font-medium">Select a report to view details</p>
                <p className="text-sm text-emerald-600/70 mt-1">View facility usage and maintenance data</p>
              </motion.div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="community" className="space-y-4">
          <Card className="shadow-sm hover:shadow-md transition-all duration-300">
            <CardHeader className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-t-lg">
              <CardTitle>Community Reports</CardTitle>
              <CardDescription>Resident engagement and activity reports</CardDescription>
            </CardHeader>
            <CardContent>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="text-center py-12 text-muted-foreground bg-gradient-to-r from-emerald-50 to-green-50 rounded-lg"
              >
                <LineChart className="h-12 w-12 mx-auto text-emerald-300 mb-3 animate-pulse" />
                <p className="text-emerald-700 font-medium">Select a report to view details</p>
                <p className="text-sm text-emerald-600/70 mt-1">Analyze resident engagement and community activity</p>
              </motion.div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="custom" className="space-y-4">
          <Card className="shadow-sm hover:shadow-md transition-all duration-300">
            <CardHeader className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-t-lg">
              <CardTitle>Custom Reports</CardTitle>
              <CardDescription>User-defined reports</CardDescription>
            </CardHeader>
            <CardContent>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="text-center py-12 text-muted-foreground bg-gradient-to-r from-emerald-50 to-green-50 rounded-lg"
              >
                <Plus className="h-12 w-12 mx-auto text-emerald-300 mb-3 animate-pulse" />
                <p className="text-emerald-700 font-medium">No custom reports available</p>
                <p className="text-sm text-emerald-600/70 mt-1">Click "New Report" to create one</p>
                <Button className="mt-4 bg-emerald-600 hover:bg-emerald-700 transition-all duration-300">
                  <Plus className="mr-2 h-4 w-4" />
                  New Report
                </Button>
              </motion.div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </motion.div>
  )
}

const financialReports = [
  {
    title: "Q1 Financial Summary",
    description: "January - March 2025",
    type: "Quarterly",
    date: "April 5, 2025",
  },
  {
    title: "Annual Budget Report",
    description: "Fiscal Year 2025",
    type: "Annual",
    date: "January 15, 2025",
  },
  {
    title: "Dues Collection Analysis",
    description: "Current collection rates",
    type: "Monthly",
    date: "April 1, 2025",
  },
  {
    title: "Maintenance Expense Report",
    description: "Q1 maintenance costs",
    type: "Quarterly",
    date: "March 31, 2025",
  },
  {
    title: "Reserve Fund Status",
    description: "Current reserve fund analysis",
    type: "Quarterly",
    date: "March 31, 2025",
  },
]
