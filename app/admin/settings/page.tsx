"use client"

import { Save } from "lucide-react"
import { motion } from "framer-motion"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function SystemSettingsPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <div>
        <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-emerald-600 to-green-500 bg-clip-text text-transparent">
          System Settings
        </h1>
        <p className="text-muted-foreground">Configure system preferences and settings.</p>
      </div>

      <Tabs defaultValue="general" className="space-y-4">
        <TabsList className="bg-emerald-50/50 p-1">
          <TabsTrigger
            value="general"
            className="data-[state=active]:bg-white data-[state=active]:text-emerald-700 data-[state=active]:shadow-sm transition-all duration-300"
          >
            General
          </TabsTrigger>
          <TabsTrigger
            value="appearance"
            className="data-[state=active]:bg-white data-[state=active]:text-emerald-700 data-[state=active]:shadow-sm transition-all duration-300"
          >
            Appearance
          </TabsTrigger>
          <TabsTrigger
            value="notifications"
            className="data-[state=active]:bg-white data-[state=active]:text-emerald-700 data-[state=active]:shadow-sm transition-all duration-300"
          >
            Notifications
          </TabsTrigger>
          <TabsTrigger
            value="security"
            className="data-[state=active]:bg-white data-[state=active]:text-emerald-700 data-[state=active]:shadow-sm transition-all duration-300"
          >
            Security
          </TabsTrigger>
          <TabsTrigger
            value="integrations"
            className="data-[state=active]:bg-white data-[state=active]:text-emerald-700 data-[state=active]:shadow-sm transition-all duration-300"
          >
            Integrations
          </TabsTrigger>
        </TabsList>
        <TabsContent value="general" className="space-y-4">
          <Card className="shadow-sm hover:shadow-md transition-all duration-300">
            <CardHeader className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-t-lg">
              <CardTitle>General Settings</CardTitle>
              <CardDescription>Basic system configuration</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                <div className="space-y-2 group">
                  <Label
                    htmlFor="community-name"
                    className="group-hover:text-emerald-700 transition-colors duration-200"
                  >
                    Community Name
                  </Label>
                  <Input
                    id="community-name"
                    defaultValue="GreenVale Estates"
                    className="border-emerald-100 focus:border-emerald-300 transition-all duration-300 group-hover:border-emerald-200"
                  />
                </div>
                <div className="space-y-2 group">
                  <Label htmlFor="admin-email" className="group-hover:text-emerald-700 transition-colors duration-200">
                    Administrator Email
                  </Label>
                  <Input
                    id="admin-email"
                    defaultValue="admin@example.com"
                    className="border-emerald-100 focus:border-emerald-300 transition-all duration-300 group-hover:border-emerald-200"
                  />
                </div>
                <div className="space-y-2 group">
                  <Label htmlFor="timezone" className="group-hover:text-emerald-700 transition-colors duration-200">
                    Timezone
                  </Label>
                  <select
                    id="timezone"
                    className="flex h-10 w-full rounded-md border border-emerald-100 bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 group-hover:border-emerald-200 transition-all duration-300"
                  >
                    <option value="America/New_York">Eastern Time (ET)</option>
                    <option value="America/Chicago">Central Time (CT)</option>
                    <option value="America/Denver">Mountain Time (MT)</option>
                    <option value="America/Los_Angeles">Pacific Time (PT)</option>
                  </select>
                </div>
                <div className="space-y-2 group">
                  <Label htmlFor="date-format" className="group-hover:text-emerald-700 transition-colors duration-200">
                    Date Format
                  </Label>
                  <select
                    id="date-format"
                    className="flex h-10 w-full rounded-md border border-emerald-100 bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 group-hover:border-emerald-200 transition-all duration-300"
                  >
                    <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                    <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                    <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                  </select>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.3 }}
                className="space-y-2 group"
              >
                <Label
                  htmlFor="community-address"
                  className="group-hover:text-emerald-700 transition-colors duration-200"
                >
                  Community Address
                </Label>
                <Input
                  id="community-address"
                  defaultValue="123 GreenVale Drive, Cityville, ST 12345"
                  className="border-emerald-100 focus:border-emerald-300 transition-all duration-300 group-hover:border-emerald-200"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.3 }}
                className="space-y-2 group"
              >
                <Label
                  htmlFor="community-description"
                  className="group-hover:text-emerald-700 transition-colors duration-200"
                >
                  Community Description
                </Label>
                <textarea
                  id="community-description"
                  className="flex min-h-[80px] w-full rounded-md border border-emerald-100 bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 group-hover:border-emerald-200 transition-all duration-300"
                  defaultValue="GreenVale Estates is a modern residential community offering premium amenities and a vibrant neighborhood atmosphere."
                />
              </motion.div>
            </CardContent>
            <CardFooter>
              <Button className="bg-emerald-600 hover:bg-emerald-700 transition-all duration-300 hover:shadow-md">
                <Save className="mr-2 h-4 w-4" />
                Save Changes
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
        <TabsContent value="appearance" className="space-y-4">
          <Card className="shadow-sm hover:shadow-md transition-all duration-300">
            <CardHeader className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-t-lg">
              <CardTitle>Appearance Settings</CardTitle>
              <CardDescription>Customize the look and feel of the platform</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                <div className="space-y-2 group">
                  <Label htmlFor="theme" className="group-hover:text-emerald-700 transition-colors duration-200">
                    Theme
                  </Label>
                  <select
                    id="theme"
                    className="flex h-10 w-full rounded-md border border-emerald-100 bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 group-hover:border-emerald-200 transition-all duration-300"
                  >
                    <option value="light">Light</option>
                    <option value="dark">Dark</option>
                    <option value="system">System</option>
                  </select>
                </div>
                <div className="space-y-2 group">
                  <Label
                    htmlFor="primary-color"
                    className="group-hover:text-emerald-700 transition-colors duration-200"
                  >
                    Primary Color
                  </Label>
                  <div className="flex gap-2">
                    <Input
                      id="primary-color"
                      defaultValue="#10b981"
                      className="border-emerald-100 focus:border-emerald-300 transition-all duration-300 group-hover:border-emerald-200"
                    />
                    <div className="w-10 h-10 rounded-md bg-emerald-600 border border-emerald-300 shadow-sm hover:shadow-md transition-all duration-300"></div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.3 }}
                className="space-y-2 group"
              >
                <Label htmlFor="logo" className="group-hover:text-emerald-700 transition-colors duration-200">
                  Community Logo
                </Label>
                <div className="flex items-center gap-4">
                  <div className="h-16 w-16 rounded-md bg-gradient-to-br from-emerald-100 to-green-50 flex items-center justify-center shadow-sm hover:shadow-md transition-all duration-300">
                    <span className="text-emerald-600 font-bold">Logo</span>
                  </div>
                  <Button variant="outline" className="hover:bg-emerald-50 transition-colors duration-200">
                    Upload New Logo
                  </Button>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.3 }}
                className="flex items-center justify-between p-4 border rounded-lg hover:border-emerald-200 hover:bg-emerald-50/30 transition-all duration-300 group"
              >
                <div>
                  <h4 className="font-medium group-hover:text-emerald-700 transition-colors duration-200">
                    Enable Dark Mode
                  </h4>
                  <p className="text-sm text-muted-foreground">Allow users to switch to dark mode</p>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="relative">
                    <input type="checkbox" id="dark-mode" className="peer h-4 w-4 opacity-0 absolute" defaultChecked />
                    <div className="h-6 w-11 rounded-full bg-gray-200 peer-checked:bg-emerald-500 transition-colors duration-300"></div>
                    <div className="absolute left-1 top-1 h-4 w-4 rounded-full bg-white peer-checked:left-6 transition-all duration-300"></div>
                  </div>
                  <Label htmlFor="dark-mode" className="sr-only">
                    Enable Dark Mode
                  </Label>
                </div>
              </motion.div>
            </CardContent>
            <CardFooter>
              <Button className="bg-emerald-600 hover:bg-emerald-700 transition-all duration-300 hover:shadow-md">
                <Save className="mr-2 h-4 w-4" />
                Save Changes
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
        <TabsContent value="notifications" className="space-y-4">
          <Card className="shadow-sm hover:shadow-md transition-all duration-300">
            <CardHeader className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-t-lg">
              <CardTitle>Notification Settings</CardTitle>
              <CardDescription>Configure system notifications</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                {[
                  { id: "email-notifications", title: "Email Notifications", desc: "Send notifications via email" },
                  { id: "sms-notifications", title: "SMS Notifications", desc: "Send notifications via text message" },
                  { id: "payment-reminders", title: "Payment Reminders", desc: "Send reminders for upcoming payments" },
                  { id: "security-alerts", title: "Security Alerts", desc: "Send alerts for security issues" },
                ].map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + index * 0.1, duration: 0.3 }}
                    className="flex items-center justify-between p-4 border rounded-lg hover:border-emerald-200 hover:bg-emerald-50/30 transition-all duration-300 group"
                  >
                    <div>
                      <h4 className="font-medium group-hover:text-emerald-700 transition-colors duration-200">
                        {item.title}
                      </h4>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="relative">
                        <input
                          type="checkbox"
                          id={item.id}
                          className="peer h-4 w-4 opacity-0 absolute"
                          defaultChecked
                        />
                        <div className="h-6 w-11 rounded-full bg-gray-200 peer-checked:bg-emerald-500 transition-colors duration-300"></div>
                        <div className="absolute left-1 top-1 h-4 w-4 rounded-full bg-white peer-checked:left-6 transition-all duration-300"></div>
                      </div>
                      <Label htmlFor={item.id} className="sr-only">
                        {item.title}
                      </Label>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
            <CardFooter>
              <Button className="bg-emerald-600 hover:bg-emerald-700 transition-all duration-300 hover:shadow-md">
                <Save className="mr-2 h-4 w-4" />
                Save Changes
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
        <TabsContent value="security" className="space-y-4">
          <Card className="shadow-sm hover:shadow-md transition-all duration-300">
            <CardHeader className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-t-lg">
              <CardTitle>Security Settings</CardTitle>
              <CardDescription>Configure system security options</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                {[
                  {
                    id: "two-factor",
                    title: "Two-Factor Authentication",
                    desc: "Require 2FA for admin accounts",
                    defaultChecked: true,
                  },
                  {
                    id: "password-expiration",
                    title: "Password Expiration",
                    desc: "Require password changes every 90 days",
                    defaultChecked: false,
                  },
                ].map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + index * 0.1, duration: 0.3 }}
                    className="flex items-center justify-between p-4 border rounded-lg hover:border-emerald-200 hover:bg-emerald-50/30 transition-all duration-300 group"
                  >
                    <div>
                      <h4 className="font-medium group-hover:text-emerald-700 transition-colors duration-200">
                        {item.title}
                      </h4>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="relative">
                        <input
                          type="checkbox"
                          id={item.id}
                          className="peer h-4 w-4 opacity-0 absolute"
                          defaultChecked={item.defaultChecked}
                        />
                        <div className="h-6 w-11 rounded-full bg-gray-200 peer-checked:bg-emerald-500 transition-colors duration-300"></div>
                        <div className="absolute left-1 top-1 h-4 w-4 rounded-full bg-white peer-checked:left-6 transition-all duration-300"></div>
                      </div>
                      <Label htmlFor={item.id} className="sr-only">
                        {item.title}
                      </Label>
                    </div>
                  </motion.div>
                ))}

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.3 }}
                  className="space-y-2 group p-4 border rounded-lg hover:border-emerald-200 hover:bg-emerald-50/30 transition-all duration-300"
                >
                  <Label
                    htmlFor="session-timeout"
                    className="group-hover:text-emerald-700 transition-colors duration-200"
                  >
                    Session Timeout (minutes)
                  </Label>
                  <Input
                    id="session-timeout"
                    type="number"
                    defaultValue="30"
                    min="5"
                    max="120"
                    className="border-emerald-100 focus:border-emerald-300 transition-all duration-300 group-hover:border-emerald-200"
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.3 }}
                  className="space-y-2 group p-4 border rounded-lg hover:border-emerald-200 hover:bg-emerald-50/30 transition-all duration-300"
                >
                  <Label
                    htmlFor="login-attempts"
                    className="group-hover:text-emerald-700 transition-colors duration-200"
                  >
                    Max Login Attempts
                  </Label>
                  <Input
                    id="login-attempts"
                    type="number"
                    defaultValue="5"
                    min="3"
                    max="10"
                    className="border-emerald-100 focus:border-emerald-300 transition-all duration-300 group-hover:border-emerald-200"
                  />
                </motion.div>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="bg-emerald-600 hover:bg-emerald-700 transition-all duration-300 hover:shadow-md">
                <Save className="mr-2 h-4 w-4" />
                Save Changes
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
        <TabsContent value="integrations" className="space-y-4">
          <Card className="shadow-sm hover:shadow-md transition-all duration-300">
            <CardHeader className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-t-lg">
              <CardTitle>Integrations</CardTitle>
              <CardDescription>Connect with third-party services</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    title: "Payment Gateway",
                    desc: "Process online payments",
                    icon: (
                      <svg className="h-6 w-6 text-emerald-600" viewBox="0 0 24 24" fill="none">
                        <rect width="24" height="24" rx="4" fill="currentColor" fillOpacity="0.2" />
                        <path d="M7 10L12 15L17 10" stroke="currentColor" strokeWidth="2" />
                      </svg>
                    ),
                  },
                  {
                    title: "Email Service",
                    desc: "Send automated emails",
                    icon: (
                      <svg className="h-6 w-6 text-emerald-600" viewBox="0 0 24 24" fill="none">
                        <rect width="24" height="24" rx="4" fill="currentColor" fillOpacity="0.2" />
                        <path d="M12 6V18M6 12H18" stroke="currentColor" strokeWidth="2" />
                      </svg>
                    ),
                  },
                  {
                    title: "Calendar Integration",
                    desc: "Sync with external calendars",
                    icon: (
                      <svg className="h-6 w-6 text-emerald-600" viewBox="0 0 24 24" fill="none">
                        <rect width="24" height="24" rx="4" fill="currentColor" fillOpacity="0.2" />
                        <circle cx="12" cy="12" r="6" stroke="currentColor" strokeWidth="2" />
                      </svg>
                    ),
                  },
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + index * 0.1, duration: 0.3 }}
                    className="flex items-center justify-between p-4 border rounded-lg hover:border-emerald-200 hover:shadow-md transition-all duration-300 group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="bg-gradient-to-br from-emerald-100 to-green-50 p-2 rounded-md shadow-sm group-hover:shadow-md transition-all duration-300">
                        {item.icon}
                      </div>
                      <div>
                        <h4 className="font-medium group-hover:text-emerald-700 transition-colors duration-200">
                          {item.title}
                        </h4>
                        <p className="text-sm text-muted-foreground">{item.desc}</p>
                      </div>
                    </div>
                    <Button variant="outline" className="hover:bg-emerald-50 transition-colors duration-200">
                      Configure
                    </Button>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </motion.div>
  )
}
