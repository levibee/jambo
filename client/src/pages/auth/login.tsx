"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Link, useLocation } from "wouter"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/hooks/use-auth"
import { User, Video, Shield, Car, Loader2, LogIn, UserPlus, AlertTriangle, CheckCircle2, Clock, Mail } from "lucide-react"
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
                    Continue to Sign In
                  </Button>

                  <div className="relative py-3">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-gray-200"></div>
                    </div>
                    <div className="relative flex justify-center text-xs">
                      <span className="bg-white px-3 text-gray-400">Sign in with</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-4 gap-3">
                    <button 
                      onClick={handleLogin}
                      className="flex items-center justify-center h-12 rounded-xl border border-gray-200 hover:border-orange-300 hover:bg-orange-50 transition-all"
                      title="Sign in with Google"
                    >
                      <svg className="w-5 h-5" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                      </svg>
                    </button>
                    <button 
                      onClick={handleLogin}
                      className="flex items-center justify-center h-12 rounded-xl border border-gray-200 hover:border-orange-300 hover:bg-orange-50 transition-all"
                      title="Sign in with GitHub"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                      </svg>
                    </button>
                    <button 
                      onClick={handleLogin}
                      className="flex items-center justify-center h-12 rounded-xl border border-gray-200 hover:border-orange-300 hover:bg-orange-50 transition-all"
                      title="Sign in with Apple"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                      </svg>
                    </button>
                    <button 
                      onClick={handleLogin}
                      className="flex items-center justify-center h-12 rounded-xl border border-gray-200 hover:border-orange-300 hover:bg-orange-50 transition-all"
                      title="Sign in with Email"
                    >
                      <Mail className="w-5 h-5 text-gray-600" />
                    </button>
                  </div>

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
