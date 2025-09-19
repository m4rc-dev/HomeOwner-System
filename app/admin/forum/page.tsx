"use client"

import { MessageSquare, Pin, Plus, Search, Shield } from "lucide-react"
import { motion } from "framer-motion"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function CommunityForumPage() {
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
            Community Forum
          </h1>
          <p className="text-muted-foreground">Manage community discussions and announcements.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            className="bg-emerald-50 hover:bg-emerald-100 transition-all duration-300 hover:shadow-md"
          >
            <Shield className="mr-2 h-4 w-4" />
            Moderation
          </Button>
          <Button className="bg-emerald-600 hover:bg-emerald-700 transition-all duration-300 hover:shadow-md">
            <Plus className="mr-2 h-4 w-4" />
            New Topic
          </Button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between gap-4">
        <div className="relative w-full md:w-96 group">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground transition-colors group-focus-within:text-emerald-500" />
          <Input
            type="search"
            placeholder="Search discussions..."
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
            All Discussions
          </TabsTrigger>
          <TabsTrigger
            value="pinned"
            className="data-[state=active]:bg-white data-[state=active]:text-emerald-700 data-[state=active]:shadow-sm transition-all duration-300"
          >
            Pinned
          </TabsTrigger>
          <TabsTrigger
            value="recent"
            className="data-[state=active]:bg-white data-[state=active]:text-emerald-700 data-[state=active]:shadow-sm transition-all duration-300"
          >
            Recent
          </TabsTrigger>
          <TabsTrigger
            value="popular"
            className="data-[state=active]:bg-white data-[state=active]:text-emerald-700 data-[state=active]:shadow-sm transition-all duration-300"
          >
            Popular
          </TabsTrigger>
          <TabsTrigger
            value="reported"
            className="data-[state=active]:bg-white data-[state=active]:text-emerald-700 data-[state=active]:shadow-sm transition-all duration-300"
          >
            Reported
          </TabsTrigger>
        </TabsList>
        <TabsContent value="all" className="space-y-4">
          <Card className="shadow-sm hover:shadow-md transition-all duration-300">
            <CardHeader>
              <CardTitle>Forum Discussions</CardTitle>
              <CardDescription>All community discussions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border overflow-hidden">
                <div className="p-4 bg-gradient-to-r from-emerald-50 to-green-50">
                  <div className="grid grid-cols-6 font-medium text-sm">
                    <div className="col-span-2">Topic</div>
                    <div>Author</div>
                    <div>Replies</div>
                    <div>Last Activity</div>
                    <div>Actions</div>
                  </div>
                </div>
                <div className="divide-y">
                  {forumTopics.map((topic, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="grid grid-cols-6 p-4 items-center hover:bg-emerald-50/30 transition-colors duration-200"
                    >
                      <div className="col-span-2">
                        <div className="flex items-center gap-2">
                          <div className="font-medium">{topic.title}</div>
                          {topic.pinned && (
                            <Badge
                              variant="outline"
                              className="border-amber-200 bg-amber-50 text-amber-700 animate-pulse"
                            >
                              <Pin className="h-3 w-3 mr-1" /> Pinned
                            </Badge>
                          )}
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">
                          <Badge
                            variant="outline"
                            className="border-emerald-200 bg-emerald-50 text-emerald-700 mr-2 transition-all hover:bg-emerald-100"
                          >
                            {topic.category}
                          </Badge>
                          {topic.date}
                        </div>
                      </div>
                      <div>{topic.author}</div>
                      <div className="font-medium text-emerald-700">{topic.replies}</div>
                      <div className="text-sm">{topic.lastActivity}</div>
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
                          {topic.pinned ? "Unpin" : "Pin"}
                        </Button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="pinned" className="space-y-4">
          <Card className="shadow-sm hover:shadow-md transition-all duration-300">
            <CardHeader>
              <CardTitle>Pinned Discussions</CardTitle>
              <CardDescription>Important community discussions</CardDescription>
            </CardHeader>
            <CardContent>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="text-center py-12 text-muted-foreground bg-gradient-to-r from-emerald-50 to-green-50 rounded-lg"
              >
                <Pin className="h-12 w-12 mx-auto text-emerald-300 mb-3 animate-pulse" />
                <p className="text-emerald-700 font-medium">Select a discussion to view details</p>
                <p className="text-sm text-emerald-600/70 mt-1">Pin important topics to highlight them</p>
              </motion.div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="recent" className="space-y-4">
          <Card className="shadow-sm hover:shadow-md transition-all duration-300">
            <CardHeader>
              <CardTitle>Recent Discussions</CardTitle>
              <CardDescription>Latest community discussions</CardDescription>
            </CardHeader>
            <CardContent>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="text-center py-12 text-muted-foreground bg-gradient-to-r from-emerald-50 to-green-50 rounded-lg"
              >
                <MessageSquare className="h-12 w-12 mx-auto text-emerald-300 mb-3 animate-pulse" />
                <p className="text-emerald-700 font-medium">Select a discussion to view details</p>
                <p className="text-sm text-emerald-600/70 mt-1">View the latest community conversations</p>
              </motion.div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="popular" className="space-y-4">
          <Card className="shadow-sm hover:shadow-md transition-all duration-300">
            <CardHeader>
              <CardTitle>Popular Discussions</CardTitle>
              <CardDescription>Most active community discussions</CardDescription>
            </CardHeader>
            <CardContent>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="text-center py-12 text-muted-foreground bg-gradient-to-r from-emerald-50 to-green-50 rounded-lg"
              >
                <MessageSquare className="h-12 w-12 mx-auto text-emerald-300 mb-3 animate-pulse" />
                <p className="text-emerald-700 font-medium">Select a discussion to view details</p>
                <p className="text-sm text-emerald-600/70 mt-1">See what's trending in your community</p>
              </motion.div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="reported" className="space-y-4">
          <Card className="shadow-sm hover:shadow-md transition-all duration-300">
            <CardHeader>
              <CardTitle>Reported Content</CardTitle>
              <CardDescription>Content flagged by community members</CardDescription>
            </CardHeader>
            <CardContent>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="text-center py-12 text-muted-foreground bg-gradient-to-r from-emerald-50 to-green-50 rounded-lg"
              >
                <Shield className="h-12 w-12 mx-auto text-emerald-300 mb-3 animate-pulse" />
                <p className="text-emerald-700 font-medium">No reported content at this time</p>
                <p className="text-sm text-emerald-600/70 mt-1">Flagged content will appear here for review</p>
              </motion.div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <Card className="shadow-sm hover:shadow-md transition-all duration-300 h-full">
            <CardHeader className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-t-lg">
              <CardTitle>Forum Statistics</CardTitle>
              <CardDescription>Overview of forum activity</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 pt-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Total Topics</span>
                  <span className="font-medium text-emerald-700">124</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Total Posts</span>
                  <span className="font-medium text-emerald-700">1,245</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Active Users</span>
                  <span className="font-medium text-emerald-700">87</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Posts Today</span>
                  <span className="font-medium text-emerald-700">12</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <Card className="shadow-sm hover:shadow-md transition-all duration-300 h-full">
            <CardHeader className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-t-lg">
              <CardTitle>Popular Categories</CardTitle>
              <CardDescription>Most active discussion categories</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 pt-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Community Concerns</span>
                  <span className="font-medium text-emerald-700">42 topics</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Recommendations</span>
                  <span className="font-medium text-emerald-700">36 topics</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Events</span>
                  <span className="font-medium text-emerald-700">28 topics</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Announcements</span>
                  <span className="font-medium text-emerald-700">15 topics</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <Card className="shadow-sm hover:shadow-md transition-all duration-300 h-full">
            <CardHeader className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-t-lg">
              <CardTitle>Moderation Actions</CardTitle>
              <CardDescription>Recent moderation activities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3 group hover:bg-emerald-50/50 p-2 rounded-md transition-colors duration-200">
                  <MessageSquare className="h-4 w-4 text-emerald-500 mt-0.5 group-hover:scale-110 transition-transform duration-200" />
                  <div>
                    <p className="text-sm font-medium">Post hidden in "Noise Complaint" topic</p>
                    <p className="text-xs text-muted-foreground">Today at 10:15 AM</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 group hover:bg-emerald-50/50 p-2 rounded-md transition-colors duration-200">
                  <Pin className="h-4 w-4 text-emerald-500 mt-0.5 group-hover:scale-110 transition-transform duration-200" />
                  <div>
                    <p className="text-sm font-medium">Pinned "Summer Festival" topic</p>
                    <p className="text-xs text-muted-foreground">Yesterday at 2:30 PM</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 group hover:bg-emerald-50/50 p-2 rounded-md transition-colors duration-200">
                  <Shield className="h-4 w-4 text-emerald-500 mt-0.5 group-hover:scale-110 transition-transform duration-200" />
                  <div>
                    <p className="text-sm font-medium">Warned user for inappropriate comment</p>
                    <p className="text-xs text-muted-foreground">April 22, 2025</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  )
}

const forumTopics = [
  {
    title: "Summer Festival Planning",
    category: "Events",
    author: "Sarah Johnson",
    date: "April 22, 2025",
    replies: 15,
    lastActivity: "2 hours ago",
    pinned: true,
  },
  {
    title: "Landscaping Recommendations",
    category: "Recommendations",
    author: "John Doe",
    date: "April 21, 2025",
    replies: 8,
    lastActivity: "Yesterday",
    pinned: false,
  },
  {
    title: "Street Parking Issues",
    category: "Community Concerns",
    author: "Michael Smith",
    date: "April 20, 2025",
    replies: 23,
    lastActivity: "2 days ago",
    pinned: true,
  },
  {
    title: "Community Garden Proposal",
    category: "Proposals",
    author: "Emily Wilson",
    date: "April 19, 2025",
    replies: 19,
    lastActivity: "3 days ago",
    pinned: false,
  },
  {
    title: "Home Security Systems",
    category: "Recommendations",
    author: "Robert Brown",
    date: "April 18, 2025",
    replies: 12,
    lastActivity: "4 days ago",
    pinned: false,
  },
]
