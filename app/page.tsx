import Link from "next/link"
import { Building, Home, LogIn, UsersIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-slate-100 flex flex-col">
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-10 shadow-sm">
        <div className="container mx-auto py-4 px-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Building className="h-6 w-6 text-emerald-600 animate-pulse" />
            <h1 className="text-xl font-bold bg-gradient-to-r from-emerald-600 to-emerald-500 bg-clip-text text-transparent">
              Balay Dako
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/login">
              <Button
                variant="outline"
                size="sm"
                className="gap-2 transition-all duration-300 hover:bg-emerald-50 hover:text-emerald-600 hover:border-emerald-200"
              >
                <LogIn className="h-4 w-4" />
                Login
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="py-20 px-4 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-100/30 to-transparent pointer-events-none"></div>
          <div className="absolute -right-64 -top-64 w-96 h-96 bg-emerald-200 rounded-full opacity-20 blur-3xl animate-blob"></div>
          <div className="absolute -left-64 -bottom-64 w-96 h-96 bg-emerald-300 rounded-full opacity-20 blur-3xl animate-blob animation-delay-2000"></div>

          <div className="container mx-auto text-center max-w-3xl relative z-10">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 animate-fadeIn">
              Welcome to{" "}
              <span className="bg-gradient-to-r from-emerald-600 to-emerald-500 bg-clip-text text-transparent">
                Balay Dako
              </span>
            </h1>
            <p className="text-lg text-slate-600 mb-10 animate-fadeIn animation-delay-300">
              A modern community platform for homeowners, staff, and administrators to manage subdivision services,
              payments, and communications.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fadeIn animation-delay-500">
              <Link href="/login?role=homeowner">
                <Button
                  size="lg"
                  className="gap-2 w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 transition-all duration-300 shadow-lg hover:shadow-emerald-200/50"
                >
                  <Home className="h-5 w-5" />
                  Homeowner Login
                </Button>
              </Link>
              <Link href="/login?role=staff">
                <Button
                  size="lg"
                  variant="outline"
                  className="gap-2 w-full sm:w-auto border-emerald-200 text-emerald-700 hover:bg-emerald-50 transition-all duration-300"
                >
                  <Wrench className="h-5 w-5" />
                  Staff Login
                </Button>
              </Link>
              <Link href="/login?role=admin">
                <Button
                  size="lg"
                  variant="outline"
                  className="gap-2 w-full sm:w-auto border-emerald-200 text-emerald-700 hover:bg-emerald-50 transition-all duration-300"
                >
                  <Building className="h-5 w-5" />
                  Admin Login
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-16 px-4 bg-white relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/50 to-transparent pointer-events-none"></div>
          <div className="container mx-auto relative z-10">
            <h2 className="text-3xl font-bold text-center mb-4 text-slate-800 animate-fadeIn">Key Features</h2>
            <p className="text-center text-slate-600 max-w-2xl mx-auto mb-12 animate-fadeIn animation-delay-300">
              Our platform provides comprehensive tools for managing all aspects of community living and administration.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <Card
                  key={feature.title}
                  className="border-slate-200 bg-white/80 backdrop-blur-sm hover:shadow-lg hover:shadow-emerald-100 transition-all duration-300 group animate-fadeIn"
                  style={{ animationDelay: `${(index + 1) * 100}ms` }}
                >
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 group-hover:text-emerald-600 transition-colors duration-300">
                      <feature.icon className="h-5 w-5 text-emerald-500 group-hover:scale-110 transition-transform duration-300" />
                      {feature.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-slate-600">{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 px-4 bg-emerald-50 relative overflow-hidden">
          <div className="absolute -left-32 top-0 w-64 h-64 bg-emerald-200 rounded-full opacity-20 blur-3xl"></div>
          <div className="absolute -right-32 bottom-0 w-64 h-64 bg-emerald-300 rounded-full opacity-20 blur-3xl"></div>

          <div className="container mx-auto relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6 text-slate-800 animate-fadeIn">Join Our Community</h2>
              <p className="text-lg text-slate-600 mb-8 animate-fadeIn animation-delay-300">
                Balay Dako offers a modern living experience with top-notch amenities and a strong sense of community.
                Our digital platform makes it easy to stay connected and manage all aspects of subdivision living.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fadeIn animation-delay-500">
                <Link href="/login">
                  <Button
                    size="lg"
                    className="gap-2 w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 transition-all duration-300 shadow-lg hover:shadow-emerald-200/50"
                  >
                    <UsersIcon className="h-5 w-5" />
                    Access Platform
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-slate-800 text-slate-200 py-8 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/10 to-transparent pointer-events-none"></div>
        <div className="container mx-auto relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <Building className="h-5 w-5 text-emerald-400" />
              <span className="font-semibold">Balay Dako</span>
            </div>
            <div className="flex gap-8 text-sm">
              <a href="#" className="text-slate-300 hover:text-emerald-300 transition-colors duration-300">
                Privacy Policy
              </a>
              <a href="#" className="text-slate-300 hover:text-emerald-300 transition-colors duration-300">
                Terms of Service
              </a>
              <a href="#" className="text-slate-300 hover:text-emerald-300 transition-colors duration-300">
                Contact Us
              </a>
            </div>
            <div className="text-sm text-slate-400">
              © {new Date().getFullYear()} Balay Dako Homeowners Association. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

import { Bell, CreditCard, Calendar, FileText, MessageSquare, Shield, Wrench, ClipboardCheck } from "lucide-react"

const features = [
  {
    title: "Announcements & Notifications",
    description: "Stay updated with community news, events, and urgent notices via email or SMS.",
    icon: Bell,
  },
  {
    title: "Billing & Payment Portal",
    description: "View and pay association dues, maintenance fees, and other bills securely online.",
    icon: CreditCard,
  },
  {
    title: "Facility Reservation",
    description: "Book amenities such as function halls, sports courts, and swimming pools.",
    icon: Calendar,
  },
  {
    title: "Document Management",
    description: "Access downloadable forms, community guidelines, financial reports, and meeting minutes.",
    icon: FileText,
  },
  {
    title: "Community Forum",
    description: "Engage in discussions, share ideas, and raise concerns through a secure communication platform.",
    icon: MessageSquare,
  },
  {
    title: "Service Request Management",
    description: "Submit and track maintenance, security, or other service requests online.",
    icon: Wrench,
  },
  {
    title: "Security Features",
    description: "Request visitor passes, register vehicles, and access emergency contact directories.",
    icon: Shield,
  },
  {
    title: "User Management",
    description: "Manage user accounts and profiles for homeowners, administrators, and subdivision staff.",
    icon: UsersIcon,
  },
  {
    title: "Staff Task Management",
    description: "Assign, track, and complete maintenance tasks and resident requests efficiently.",
    icon: ClipboardCheck,
  },
]
