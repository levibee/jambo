"use client"

import { motion } from "framer-motion"
import { Link, useLocation } from "wouter"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/hooks/use-auth"
import { User, Video, Shield, Car, Loader2, AlertCircle } from "lucide-react"
import { FcGoogle } from "react-icons/fc"
import { useEffect, useState } from "react"

export default function LoginPage() {
  const [, setLocation] = useLocation()
  const { user, isLoading, isAuthenticated } = useAuth()
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const error = params.get("error")
    if (error === "google_not_configured") {
      setErrorMessage("Google Sign-In is not configured yet. Please add Google OAuth credentials.")
    } else if (error === "auth_failed") {
      setErrorMessage("Authentication failed. Please try again.")
    }
  }, [])

  const handleGoogleLogin = () => {
    window.location.href = "/api/auth/google"
  }

  const dashboards = [
    { role: "client", label: "Client Portal", icon: User, path: "/client-dashboard", color: "bg-blue-500" },
    { role: "host", label: "Host Dashboard", icon: Video, path: "/host-dashboard", color: "bg-purple-500" },
    { role: "driver", label: "Driver Dashboard", icon: Car, path: "/driver-dashboard", color: "bg-green-500" },
    { role: "admin", label: "Admin Panel", icon: Shield, path: "/admin-dashboard", color: "bg-orange-500" },
  ]

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 to-white">
        <Loader2 className="w-8 h-8 animate-spin text-orange-500" />
      </div>
    )
  }

  if (isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-white flex items-center justify-center p-6">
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
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-white flex items-center justify-center p-6">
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
            {errorMessage && (
              <div className="flex items-center gap-2 p-3 bg-amber-50 border border-amber-200 rounded-xl text-amber-700 text-sm">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}
            
            <Button 
              onClick={handleGoogleLogin}
              variant="outline"
              className="w-full h-14 rounded-xl border-2 border-gray-200 hover:border-orange-300 hover:bg-orange-50 font-bold text-lg gap-3"
            >
              <FcGoogle className="w-6 h-6" />
              Continue with Google
            </Button>

            <p className="text-center text-xs text-gray-400 pt-2">
              By signing in, you agree to our Terms of Service and Privacy Policy
            </p>

            <div className="grid grid-cols-4 gap-3 pt-4">
              {dashboards.map((dash) => (
                <div 
                  key={dash.role}
                  className={`aspect-square rounded-xl ${dash.color}/10 flex items-center justify-center`}
                  title={dash.label}
                >
                  <dash.icon className={`w-6 h-6 ${dash.color.replace('bg-', 'text-')}`} />
                </div>
              ))}
            </div>
            <p className="text-center text-[10px] text-gray-400 uppercase tracking-widest">
              Access all dashboards with one account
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
