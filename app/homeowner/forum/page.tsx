import { MessageSquare, Plus, Search } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function ForumPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Community Forum</h1>
          <p className="text-muted-foreground">Engage with your neighbors and community.</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input type="search" placeholder="Search discussions..." className="pl-8 w-[200px] md:w-[300px]" />
          </div>
          <Button size="sm">
            <Plus className="mr-2 h-4 w-4" />
            New Topic
          </Button>
        </div>
      </div>

      <Tabs defaultValue="recent" className="space-y-4">
        <TabsList>
          <TabsTrigger value="recent">Recent Discussions</TabsTrigger>
          <TabsTrigger value="popular">Popular</TabsTrigger>
          <TabsTrigger value="my-posts">My Posts</TabsTrigger>
          <TabsTrigger value="categories">Categories</TabsTrigger>
        </TabsList>
        <TabsContent value="recent" className="space-y-4">
          {forumPosts.map((post, index) => (
            <Card key={index}>
              <CardHeader>
                <div className="flex justify-between">
                  <CardTitle>{post.title}</CardTitle>
                  <span className="text-xs bg-slate-100 px-2 py-1 rounded-full">{post.category}</span>
                </div>
                <CardDescription>
                  Posted by {post.author} • {post.date}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="line-clamp-2">{post.content}</p>
              </CardContent>
              <CardFooter className="flex justify-between">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1 text-sm text-muted-foreground">
                    <MessageSquare className="h-4 w-4" />
                    {post.replies} replies
                  </span>
                  <span className="text-sm text-muted-foreground">Last reply: {post.lastReply}</span>
                </div>
                <Button variant="outline" size="sm">
                  View Discussion
                </Button>
              </CardFooter>
            </Card>
          ))}
        </TabsContent>
        <TabsContent value="popular" className="space-y-4">
          {forumPosts
            .sort((a, b) => b.replies - a.replies)
            .map((post, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex justify-between">
                    <CardTitle>{post.title}</CardTitle>
                    <span className="text-xs bg-slate-100 px-2 py-1 rounded-full">{post.category}</span>
                  </div>
                  <CardDescription>
                    Posted by {post.author} • {post.date}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="line-clamp-2">{post.content}</p>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1 text-sm text-muted-foreground">
                      <MessageSquare className="h-4 w-4" />
                      {post.replies} replies
                    </span>
                    <span className="text-sm text-muted-foreground">Last reply: {post.lastReply}</span>
                  </div>
                  <Button variant="outline" size="sm">
                    View Discussion
                  </Button>
                </CardFooter>
              </Card>
            ))}
        </TabsContent>
        <TabsContent value="my-posts" className="space-y-4">
          {forumPosts
            .filter((post) => post.author === "John Doe")
            .map((post, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex justify-between">
                    <CardTitle>{post.title}</CardTitle>
                    <span className="text-xs bg-slate-100 px-2 py-1 rounded-full">{post.category}</span>
                  </div>
                  <CardDescription>
                    Posted by {post.author} • {post.date}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="line-clamp-2">{post.content}</p>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1 text-sm text-muted-foreground">
                      <MessageSquare className="h-4 w-4" />
                      {post.replies} replies
                    </span>
                    <span className="text-sm text-muted-foreground">Last reply: {post.lastReply}</span>
                  </div>
                  <Button variant="outline" size="sm">
                    View Discussion
                  </Button>
                </CardFooter>
              </Card>
            ))}
        </TabsContent>
        <TabsContent value="categories" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {categories.map((category, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-lg">{category.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{category.description}</p>
                  <div className="mt-2 text-sm">
                    <span className="font-medium">{category.topics}</span> topics
                  </div>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" className="w-full">
                    Browse Category
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

const forumPosts = [
  {
    title: "Ideas for the Summer Festival",
    author: "Sarah Johnson",
    date: "April 22, 2025",
    content:
      "I have some ideas for activities we could include in the upcoming summer festival. Would love to hear everyone's thoughts and suggestions!",
    category: "Events",
    replies: 15,
    lastReply: "2 hours ago",
  },
  {
    title: "Landscaping Recommendations",
    author: "John Doe",
    date: "April 21, 2025",
    content:
      "I'm planning to redo my front yard landscaping and would appreciate recommendations for local landscapers who have done good work in our community.",
    category: "Recommendations",
    replies: 8,
    lastReply: "Yesterday",
  },
  {
    title: "Street Parking Issues",
    author: "Michael Smith",
    date: "April 20, 2025",
    content:
      "I've noticed an increase in street parking issues in Block 3. Can we discuss possible solutions to ensure emergency vehicles can pass through if needed?",
    category: "Community Concerns",
    replies: 23,
    lastReply: "2 days ago",
  },
  {
    title: "Community Garden Proposal",
    author: "Emily Wilson",
    date: "April 19, 2025",
    content:
      "I'd like to propose starting a community garden in the unused space behind the clubhouse. Would anyone be interested in participating?",
    category: "Proposals",
    replies: 19,
    lastReply: "3 days ago",
  },
  {
    title: "Recommendations for Home Security Systems",
    author: "Robert Brown",
    date: "April 18, 2025",
    content:
      "After the recent incidents in neighboring subdivisions, I'm looking to upgrade my home security system. Any recommendations from fellow residents?",
    category: "Recommendations",
    replies: 12,
    lastReply: "4 days ago",
  },
]

const categories = [
  {
    name: "Announcements",
    description: "Official announcements from the homeowners' association.",
    topics: 15,
  },
  {
    name: "Community Concerns",
    description: "Discuss issues affecting our community.",
    topics: 42,
  },
  {
    name: "Events",
    description: "Information and discussions about community events.",
    topics: 28,
  },
  {
    name: "Recommendations",
    description: "Ask for and share recommendations for services and products.",
    topics: 56,
  },
  {
    name: "Lost and Found",
    description: "Report lost or found items within the community.",
    topics: 10,
  },
  {
    name: "Proposals",
    description: "Propose ideas for community improvements.",
    topics: 18,
  },
]
