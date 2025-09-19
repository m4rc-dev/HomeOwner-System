"use client"

import { useState } from "react"
import { Calendar, Flag, MessageSquare, Plus, Search, ThumbsUp, User } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Sample forum posts data
const forumPosts = [
  {
    id: 1,
    title: "Community Pool Hours Extension Request",
    content:
      "Several residents have requested extending the pool hours during summer weekends. We should consider this for the upcoming season.",
    author: "Emma Johnson",
    authorRole: "Resident",
    date: "Jun 10, 2023",
    category: "Amenities",
    likes: 15,
    comments: 8,
    tags: ["Pool", "Summer", "Hours"],
    flagged: false,
    avatar: "/placeholder.svg?height=40&width=40",
    initials: "EJ",
  },
  {
    id: 2,
    title: "Noise Complaints from Building C",
    content:
      "We've received multiple noise complaints from residents in Building C about late-night gatherings. Need to address this with the specific residents.",
    author: "Michael Chen",
    authorRole: "Staff",
    date: "Jun 12, 2023",
    category: "Complaints",
    likes: 3,
    comments: 12,
    tags: ["Noise", "Building C", "Complaints"],
    flagged: true,
    avatar: "/placeholder.svg?height=40&width=40",
    initials: "MC",
  },
  {
    id: 3,
    title: "New Playground Equipment Installation",
    content:
      "The new playground equipment has been ordered and will be installed next month. We'll need to close the playground area for about a week during installation.",
    author: "Sarah Williams",
    authorRole: "Staff",
    date: "Jun 15, 2023",
    category: "Announcements",
    likes: 24,
    comments: 5,
    tags: ["Playground", "Installation", "Closure"],
    flagged: false,
    avatar: "/placeholder.svg?height=40&width=40",
    initials: "SW",
  },
  {
    id: 4,
    title: "Inappropriate Content in Community Chat",
    content:
      "There have been reports of inappropriate content in the community chat. Please review and take necessary action.",
    author: "James Wilson",
    authorRole: "Resident",
    date: "Jun 16, 2023",
    category: "Moderation",
    likes: 7,
    comments: 3,
    tags: ["Chat", "Moderation", "Rules"],
    flagged: true,
    avatar: "/placeholder.svg?height=40&width=40",
    initials: "JW",
  },
  {
    id: 5,
    title: "Summer BBQ Event Planning",
    content:
      "Let's start planning for the annual summer BBQ. We need volunteers and ideas for activities. Please share your thoughts!",
    author: "Olivia Kim",
    authorRole: "Staff",
    date: "Jun 18, 2023",
    category: "Events",
    likes: 32,
    comments: 18,
    tags: ["BBQ", "Summer", "Events"],
    flagged: false,
    avatar: "/placeholder.svg?height=40&width=40",
    initials: "OK",
  },
]

export default function ForumPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredPosts = forumPosts.filter(
    (post) =>
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase())),
  )

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Announcements":
        return "bg-blue-100 text-blue-800"
      case "Events":
        return "bg-purple-100 text-purple-800"
      case "Complaints":
        return "bg-red-100 text-red-800"
      case "Amenities":
        return "bg-emerald-100 text-emerald-800"
      case "Moderation":
        return "bg-amber-100 text-amber-800"
      default:
        return "bg-slate-100 text-slate-800"
    }
  }

  return (
    <div className="animate-fadeIn space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Community Forum</h1>
          <p className="text-muted-foreground">Monitor and moderate community discussions.</p>
        </div>
        <Button className="group bg-emerald-600 hover:bg-emerald-700">
          <Plus className="mr-2 h-4 w-4 transition-transform group-hover:scale-110" />
          New Post
        </Button>
      </div>

      <div className="flex flex-col gap-4 md:flex-row">
        <div className="relative w-full md:w-64">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search forum..."
            className="w-full pl-8"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Tabs defaultValue="all" className="w-full">
          <TabsList>
            <TabsTrigger value="all" className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4" />
              All Posts
            </TabsTrigger>
            <TabsTrigger value="flagged" className="flex items-center gap-2">
              <Flag className="h-4 w-4" />
              Flagged
            </TabsTrigger>
            <TabsTrigger value="staff" className="flex items-center gap-2">
              <User className="h-4 w-4" />
              Staff Posts
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="grid gap-4">
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post) => (
            <Card key={post.id} className="overflow-hidden transition-all duration-300 hover:shadow-md">
              <CardHeader className="pb-2">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex items-start gap-3">
                    <Avatar>
                      <AvatarImage src={post.avatar || "/placeholder.svg"} alt={post.author} />
                      <AvatarFallback>{post.initials}</AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-lg">{post.title}</CardTitle>
                      <CardDescription className="flex items-center gap-2 pt-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {post.date} • {post.author} ({post.authorRole})
                      </CardDescription>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Badge className={getCategoryColor(post.category)}>{post.category}</Badge>
                    {post.flagged && (
                      <Badge variant="destructive" className="bg-red-100 text-red-800">
                        Flagged
                      </Badge>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm">{post.content}</p>
                <div className="mt-4 flex flex-wrap gap-1">
                  {post.tags.map((tag, index) => (
                    <Badge key={index} variant="outline" className="bg-muted/30">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="flex justify-between border-t bg-muted/10 px-6 py-3">
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <ThumbsUp className="h-4 w-4" />
                    <span>{post.likes}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MessageSquare className="h-4 w-4" />
                    <span>{post.comments} comments</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="group">
                    <MessageSquare className="mr-2 h-4 w-4 transition-transform group-hover:scale-110" />
                    Reply
                  </Button>
                  {post.flagged && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="group text-red-600 hover:bg-red-50 hover:text-red-700"
                    >
                      <Flag className="mr-2 h-4 w-4 transition-transform group-hover:scale-110" />
                      Review
                    </Button>
                  )}
                </div>
              </CardFooter>
            </Card>
          ))
        ) : (
          <div className="flex h-40 flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center">
            <MessageSquare className="h-10 w-10 text-muted-foreground/60" />
            <h3 className="mt-4 text-lg font-semibold">No forum posts found</h3>
            <p className="text-muted-foreground">Try adjusting your search terms or create a new post.</p>
          </div>
        )}
      </div>
    </div>
  )
}
