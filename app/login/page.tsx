"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { Building, ChevronLeft, Eye, EyeOff, Lock, Mail } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function LoginPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const role = searchParams.get("role") || "homeowner"
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    // Simple validation
    if (!email || !password) {
      setError("Please enter both email and password")
      return
    }

    // For demo purposes, any credentials will work
    // In a real app, we would authenticate against a backend

    // Redirect based on role
    if (role === "admin") {
      router.push("/admin/dashboard")
    } else if (role === "staff") {
      router.push("/staff/dashboard")
    } else {
      router.push("/homeowner/dashboard")
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-slate-500 hover:text-slate-700 flex items-center gap-1 text-sm">
              <ChevronLeft className="h-4 w-4" />
              Back to Home
            </Link>
            <div className="flex items-center gap-1.5">
              <Building className="h-5 w-5 text-slate-700" />
              <span className="font-medium text-slate-700">Balay Dako</span>
            </div>
          </div>
          <CardTitle className="text-2xl mt-4">
            {role === "admin" ? "Admin Login" : role === "staff" ? "Staff Login" : "Homeowner Login"}
          </CardTitle>
          <CardDescription>
            Enter your credentials to access your{" "}
            {role === "admin" ? "administrator" : role === "staff" ? "staff" : "homeowner"} account
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleLogin}>
          <CardContent className="space-y-4">
            {error && <div className="bg-red-50 text-red-800 text-sm p-3 rounded-md">{error}</div>}
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-2.5 h-5 w-5 text-slate-400" />
                <Input
                  id="email"
                  type="email"
                  placeholder="your.email@example.com"
                  className="pl-10"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-2.5 h-5 w-5 text-slate-400" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  className="pl-10 pr-10"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute right-0 top-0 h-full px-3 text-slate-400 hover:text-slate-600"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  <span className="sr-only">{showPassword ? "Hide password" : "Show password"}</span>
                </Button>
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex flex-col">
            <Button type="submit" className="w-full mb-4">
              Login
            </Button>
            <div className="text-sm text-center text-slate-500">
              {role === "admin" ? (
                <div className="space-y-2">
                  <div>
                    <Link
                      href="/login?role=homeowner"
                      className="text-slate-800 hover:text-emerald-600 hover:underline transition-colors duration-300"
                    >
                      Switch to Homeowner Login
                    </Link>
                  </div>
                  <div>
                    <Link
                      href="/login?role=staff"
                      className="text-slate-800 hover:text-emerald-600 hover:underline transition-colors duration-300"
                    >
                      Switch to Staff Login
                    </Link>
                  </div>
                </div>
              ) : role === "staff" ? (
                <div className="space-y-2">
                  <div>
                    <Link
                      href="/login?role=homeowner"
                      className="text-slate-800 hover:text-emerald-600 hover:underline transition-colors duration-300"
                    >
                      Switch to Homeowner Login
                    </Link>
                  </div>
                  <div>
                    <Link
                      href="/login?role=admin"
                      className="text-slate-800 hover:text-emerald-600 hover:underline transition-colors duration-300"
                    >
                      Switch to Admin Login
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <div>
                    <Link
                      href="/login?role=admin"
                      className="text-slate-800 hover:text-emerald-600 hover:underline transition-colors duration-300"
                    >
                      Switch to Admin Login
                    </Link>
                  </div>
                  <div>
                    <Link
                      href="/login?role=staff"
                      className="text-slate-800 hover:text-emerald-600 hover:underline transition-colors duration-300"
                    >
                      Switch to Staff Login
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </CardFooter>
        </form>
      </Card>
    </div>
  )
}
