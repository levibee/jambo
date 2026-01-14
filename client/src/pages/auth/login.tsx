"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Link, useLocation } from "wouter"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/hooks/use-auth"
import { User, Video, Shield, Car, Loader2, LogIn, UserPlus, AlertTriangle, CheckCircle2, Clock } from "lucide-react"
import { useQuery } from "@tanstack/react-query"

export default function LoginPage() {
  const [, setLocation] = useLocation()
  const { user, isLoading, isAuthenticated } = useAuth()
  const [activeTab, setActiveTab] = useState<'signin' | 'signup'>('signin')
  const [selectedRole, setSelectedRole] = useState<string | null>(null)

  const { data: hostData } = useQuery({
    queryKey: ['host-profile'],
    queryFn: async () => {
      const res = await fetch('/api/host/profile');
      if (!res.ok) return null;
      return res.json();
    },
    enabled: isAuthenticated
  });

  const { data: driverData } = useQuery({
    queryKey: ['driver-profile'],
    queryFn: async () => {
      const res = await fetch('/api/driver/profile');
      if (!res.ok) return null;
      return res.json();
    },
    enabled: isAuthenticated
  });

  const handleLogin = () => {
    window.location.href = "/api/login"
  }

  const handleSignupRole = (role: string) => {
    setSelectedRole(role)
    window.location.href = "/api/login"
  }

  const dashboards = [
    { role: "client", label: "Client Portal", icon: User, path: "/client-dashboard", color: "bg-blue-500", requiresVerification: false },
    { role: "host", label: "Host Dashboard", icon: Video, path: "/host-dashboard", color: "bg-purple-500", requiresVerification: true },
    { role: "driver", label: "Driver Dashboard", icon: Car, path: "/driver-dashboard", color: "bg-green-500", requiresVerification: true },
    { role: "admin", label: "Admin Panel", icon: Shield, path: "/admin-dashboard", color: "bg-orange-500", requiresVerification: false },
  ]

  const signupRoles = [
    { role: "client", label: "Book as Client", icon: User, description: "Book safaris, transfers & experiences", color: "bg-blue-500", verified: true },
    { role: "host", label: "Become a Host", icon: Video, description: "Host virtual safaris & experiences", color: "bg-purple-500", verified: false },
    { role: "driver", label: "Become a Driver", icon: Car, description: "Provide transfer services", color: "bg-green-500", verified: false },
  ]

  const getVerificationStatus = (role: string) => {
    if (role === 'host' && hostData?.host) {
      return hostData.host.verified ? 'verified' : hostData.host.status === 'pending' ? 'pending' : 'unverified';
    }
    if (role === 'driver' && driverData?.driver) {
      return driverData.driver.verified ? 'verified' : driverData.driver.status === 'pending' ? 'pending' : 'unverified';
    }
    return 'none';
  };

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
              {dashboards.map((dash) => {
                const verificationStatus = getVerificationStatus(dash.role);
                const isBlocked = dash.requiresVerification && verificationStatus !== 'verified' && verificationStatus !== 'none';
                
                return (
                  <div key={dash.role} className="relative">
                    {dash.role === 'host' || dash.role === 'driver' ? (
                      <Link href={dash.path}>
                        <Button 
                          variant="outline" 
                          className="w-full h-16 justify-start gap-4 rounded-xl border-gray-200 hover:border-orange-300 hover:bg-orange-50 transition-all"
                        >
                          <div className={`w-10 h-10 rounded-xl ${dash.color} flex items-center justify-center`}>
                            <dash.icon className="w-5 h-5 text-white" />
                          </div>
                          <div className="flex-1 text-left">
                            <span className="font-bold text-gray-700 block">{dash.label}</span>
                            {verificationStatus === 'pending' && (
                              <span className="text-xs text-yellow-600 flex items-center gap-1">
                                <Clock className="w-3 h-3" /> Pending Verification
                              </span>
                            )}
                            {verificationStatus === 'verified' && (
                              <span className="text-xs text-green-600 flex items-center gap-1">
                                <CheckCircle2 className="w-3 h-3" /> Verified
                              </span>
                            )}
                          </div>
                          {verificationStatus === 'pending' && (
                            <Badge className="bg-yellow-100 text-yellow-700">Pending</Badge>
                          )}
                          {verificationStatus === 'verified' && (
                            <Badge className="bg-green-100 text-green-700">Active</Badge>
                          )}
                        </Button>
                      </Link>
                    ) : (
                      <Link href={dash.path}>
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
                    )}
                  </div>
                );
              })}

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
          <p className="text-gray-500 mt-2">Your gateway to Kenyan adventures</p>
        </div>

        <Card className="shadow-2xl border-none rounded-3xl">
          <CardHeader className="text-center pb-2">
            <div className="flex gap-2 justify-center mb-4">
              <Button 
                variant={activeTab === 'signin' ? 'default' : 'outline'}
                onClick={() => setActiveTab('signin')}
                className={`rounded-xl font-bold ${activeTab === 'signin' ? 'bg-orange-500 hover:bg-orange-600' : ''}`}
              >
                <LogIn className="w-4 h-4 mr-2" /> Sign In
              </Button>
              <Button 
                variant={activeTab === 'signup' ? 'default' : 'outline'}
                onClick={() => setActiveTab('signup')}
                className={`rounded-xl font-bold ${activeTab === 'signup' ? 'bg-orange-500 hover:bg-orange-600' : ''}`}
              >
                <UserPlus className="w-4 h-4 mr-2" /> Sign Up
              </Button>
            </div>
            <CardTitle className="text-xl font-black">
              {activeTab === 'signin' ? 'Welcome Back' : 'Join Jambo Xpress'}
            </CardTitle>
            <CardDescription>
              {activeTab === 'signin' ? 'Sign in to your account' : 'Choose how you want to join'}
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-4 pb-6">
            <AnimatePresence mode="wait">
              {activeTab === 'signin' ? (
                <motion.div
                  key="signin"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-4"
                >
                  <Button 
                    onClick={handleLogin}
                    className="w-full h-14 rounded-xl bg-orange-500 hover:bg-orange-600 font-bold text-lg gap-3"
                  >
                    <LogIn className="w-5 h-5" />
                    Sign In with Replit
                  </Button>

                  <p className="text-center text-xs text-gray-400">
                    Supports Google, GitHub, Apple & Email
                  </p>

                  <div className="grid grid-cols-4 gap-3 pt-2">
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
                </motion.div>
              ) : (
                <motion.div
                  key="signup"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-3"
                >
                  {signupRoles.map((role) => (
                    <Button 
                      key={role.role}
                      variant="outline"
                      onClick={() => handleSignupRole(role.role)}
                      className="w-full h-auto py-4 justify-start gap-4 rounded-xl border-gray-200 hover:border-orange-300 hover:bg-orange-50 transition-all"
                    >
                      <div className={`w-12 h-12 rounded-xl ${role.color} flex items-center justify-center flex-shrink-0`}>
                        <role.icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="text-left flex-1">
                        <span className="font-bold text-gray-700 block">{role.label}</span>
                        <span className="text-xs text-gray-500">{role.description}</span>
                        {!role.verified && (
                          <span className="text-[10px] text-yellow-600 flex items-center gap-1 mt-1">
                            <AlertTriangle className="w-3 h-3" /> Requires verification
                          </span>
                        )}
                      </div>
                    </Button>
                  ))}

                  <div className="p-3 bg-blue-50 rounded-xl mt-4">
                    <p className="text-xs text-blue-700">
                      <strong>Note:</strong> Host and Driver accounts require verification before you can access all features. Client accounts have instant access.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <p className="text-center text-xs text-gray-400 pt-2">
              By continuing, you agree to our Terms of Service and Privacy Policy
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
