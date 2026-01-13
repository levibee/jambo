"use client"

import { motion } from "framer-motion"
import { Link, useLocation } from "wouter"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/hooks/use-auth"
import { User, Video, Shield, Car, LogIn, Loader2 } from "lucide-react"
import { useEffect } from "react"

export default function LoginPage() {
  const [, setLocation] = useLocation()
  const { user, isLoading, isAuthenticated } = useAuth()

  useEffect(() => {
    if (isAuthenticated && user) {
      setLocation("/client-dashboard")
    }
  }, [isAuthenticated, user, setLocation])

  const handleLogin = () => {
    window.location.href = "/api/login"
  }

  const dashboards = [
    { role: "client", label: "Client Portal", icon: User, path: "/client-dashboard", color: "bg-blue-500" },
    { role: "host", label: "Host Dashboard", icon: Video, path: "/host-dashboard", color: "bg-purple-500" },
    { role: "driver", label: "Driver Dashboard", icon: Car, path: "/driver-dashboard", color: "bg-green-500" },
    { role: "admin", label: "Admin Panel", icon: Shield, path: "/admin-dashboard", color: "bg-orange-500" },
  ]

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-orange-500" />
      </div>
    )
  }

  if (isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <div className="text-center mb-8">
            <Link href="/">
              <h1 className="text-4xl font-black cursor-pointer">
                <span className="text-orange-500">JAMBO</span>
                <span className="text-gray-900">XPRESS</span>
              </h1>
            </Link>
            <p className="text-gray-500 mt-2">Welcome back, {user?.firstName || 'Traveler'}!</p>
          </div>

          <Card className="shadow-2xl border-none rounded-3xl">
            <CardHeader className="text-center pb-4">
              <CardTitle className="text-xl font-black">Choose Your Dashboard</CardTitle>
              <CardDescription>Select where you'd like to go</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 pb-6">
              {dashboards.map((dash) => (
                <Link key={dash.role} href={dash.path}>
                  <Button 
                    variant="outline" 
                    className="w-full h-14 justify-start gap-4 rounded-xl border-gray-200 hover:border-orange-300 hover:bg-orange-50 transition-all"
                  >
                    <div className={`w-10 h-10 rounded-xl ${dash.color} flex items-center justify-center`}>
                      <dash.icon className="w-5 h-5 text-white" />
                    </div>
                    <span className="font-bold text-gray-700">{dash.label}</span>
                  </Button>
                </Link>
              ))}

              <div className="pt-4 border-t mt-4">
                <Button 
                  variant="ghost" 
                  onClick={() => window.location.href = "/api/logout"}
                  className="w-full text-gray-500 hover:text-red-500"
                >
                  Sign Out
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <Link href="/">
            <h1 className="text-4xl font-black cursor-pointer">
              <span className="text-orange-500">JAMBO</span>
              <span className="text-gray-900">XPRESS</span>
            </h1>
          </Link>
          <p className="text-gray-500 mt-2">Sign in to access your account</p>
        </div>

        <Card className="shadow-2xl border-none rounded-3xl">
          <CardHeader className="text-center pb-4">
            <CardTitle className="text-xl font-black">Welcome to Jambo Xpress</CardTitle>
            <CardDescription>Your gateway to Kenyan adventures</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 pb-6">
            <Button 
              onClick={handleLogin}
              className="w-full h-14 rounded-xl bg-orange-500 hover:bg-orange-600 font-bold text-lg cursor-pointer"
              type="button"
            >
              <LogIn className="w-5 h-5 mr-3" />
              Continue with Replit
            </Button>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="bg-white px-4 text-gray-400">One account for all dashboards</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {dashboards.map((dash) => (
                <button
                  key={dash.role}
                  onClick={handleLogin}
                  type="button"
                  className={`flex items-center gap-3 p-3 rounded-xl border border-gray-200 hover:border-orange-300 hover:bg-orange-50 transition-all cursor-pointer`}
                >
                  <div className={`w-10 h-10 rounded-lg ${dash.color} flex items-center justify-center flex-shrink-0`}>
                    <dash.icon className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-sm font-medium text-gray-700 text-left">{dash.label}</span>
                </button>
              ))}
            </div>

            <p className="text-center text-xs text-gray-400 pt-4">
              By signing in, you agree to our Terms of Service and Privacy Policy
            </p>
          </CardContent>
        </Card>

        <p className="text-center text-sm text-gray-400 mt-6">
          <Link href="/" className="hover:text-orange-500 transition-colors">
            Back to Home
          </Link>
        </p>
      </motion.div>
    </div>
  )
}
