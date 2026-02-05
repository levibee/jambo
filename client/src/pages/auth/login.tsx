"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Link, useLocation } from "wouter"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useAuth } from "@/hooks/use-auth"
import { User, Video, Shield, Car, Loader2, LogIn, UserPlus, AlertTriangle, CheckCircle2, Clock, Mail, Eye, EyeOff } from "lucide-react"
import { useQuery, useMutation } from "@tanstack/react-query"
import { useToast } from "@/hooks/use-toast"

export default function LoginPage() {
  const [, setLocation] = useLocation()
  const { user, isLoading, isAuthenticated } = useAuth()
  const [activeTab, setActiveTab] = useState<'signin' | 'signup'>('signin')
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const { toast } = useToast()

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

  const loginMutation = useMutation({
    mutationFn: async (data: { email: string; password: string }) => {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || 'Login failed');
      }
      return res.json();
    },
    onSuccess: () => {
      window.location.reload();
    },
    onError: (error: Error) => {
      toast({
        title: "Login Failed",
        description: error.message,
        variant: "destructive"
      });
    }
  });

  const signupMutation = useMutation({
    mutationFn: async (data: { name: string; email: string; password: string }) => {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || 'Registration failed');
      }
      return res.json();
    },
    onSuccess: () => {
      toast({
        title: "Account Created",
        description: "Please sign in with your new account"
      });
      setActiveTab('signin');
      setName('');
      setPassword('');
    },
    onError: (error: Error) => {
      toast({
        title: "Registration Failed",
        description: error.message,
        variant: "destructive"
      });
    }
  });

  const handleEmailLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast({ title: "Error", description: "Please fill in all fields", variant: "destructive" });
      return;
    }
    loginMutation.mutate({ email, password });
  };

  const handleEmailSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) {
      toast({ title: "Error", description: "Please fill in all fields", variant: "destructive" });
      return;
    }
    if (password.length < 6) {
      toast({ title: "Error", description: "Password must be at least 6 characters", variant: "destructive" });
      return;
    }
    signupMutation.mutate({ name, email, password });
  };

  const handleGoogleLogin = () => {
    window.location.href = "/api/login"
  }

  const dashboards = [
    { role: "client", label: "Client Portal", icon: User, path: "/client-dashboard", color: "bg-blue-500", requiresVerification: false },
    { role: "host", label: "Host Dashboard", icon: Video, path: "/host-dashboard", color: "bg-purple-500", requiresVerification: true },
    { role: "driver", label: "Driver Dashboard", icon: Car, path: "/driver-dashboard", color: "bg-green-500", requiresVerification: true },
    { role: "admin", label: "Admin Panel", icon: Shield, path: "/admin-dashboard", color: "bg-orange-500", requiresVerification: false },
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
              {activeTab === 'signin' ? 'Sign in to your account' : 'Create your account'}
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
                  <form onSubmit={handleEmailLogin} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input 
                        id="email"
                        type="email" 
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="h-12 rounded-xl"
                        data-testid="input-email"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="password">Password</Label>
                      <div className="relative">
                        <Input 
                          id="password"
                          type={showPassword ? "text" : "password"}
                          placeholder="Enter your password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="h-12 rounded-xl pr-10"
                          data-testid="input-password"
                        />
                        <button 
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                          data-testid="button-toggle-password"
                        >
                          {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>
                    <Button 
                      type="submit"
                      disabled={loginMutation.isPending}
                      className="w-full h-12 rounded-xl bg-orange-500 hover:bg-orange-600 font-bold text-lg gap-3"
                      data-testid="button-login"
                    >
                      {loginMutation.isPending ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : (
                        <>
                          <LogIn className="w-5 h-5" />
                          Sign In
                        </>
                      )}
                    </Button>
                  </form>

                  <div className="relative py-3">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-gray-200"></div>
                    </div>
                    <div className="relative flex justify-center text-xs">
                      <span className="bg-card px-3 text-gray-400">or continue with</span>
                    </div>
                  </div>

                  <Button 
                    type="button"
                    variant="outline"
                    onClick={handleGoogleLogin}
                    className="w-full h-12 rounded-xl border-gray-200 hover:border-orange-300 hover:bg-orange-50 gap-3 font-semibold"
                    data-testid="button-google-login"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                    Continue with Google
                  </Button>
                </motion.div>
              ) : (
                <motion.div
                  key="signup"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  <form onSubmit={handleEmailSignup} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input 
                        id="name"
                        type="text" 
                        placeholder="John Doe"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="h-12 rounded-xl"
                        data-testid="input-name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="signup-email">Email</Label>
                      <Input 
                        id="signup-email"
                        type="email" 
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="h-12 rounded-xl"
                        data-testid="input-signup-email"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="signup-password">Password</Label>
                      <div className="relative">
                        <Input 
                          id="signup-password"
                          type={showPassword ? "text" : "password"}
                          placeholder="Create a password (min 6 characters)"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="h-12 rounded-xl pr-10"
                          data-testid="input-signup-password"
                        />
                        <button 
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                        >
                          {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>
                    <Button 
                      type="submit"
                      disabled={signupMutation.isPending}
                      className="w-full h-12 rounded-xl bg-orange-500 hover:bg-orange-600 font-bold text-lg gap-3"
                      data-testid="button-signup"
                    >
                      {signupMutation.isPending ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : (
                        <>
                          <UserPlus className="w-5 h-5" />
                          Create Account
                        </>
                      )}
                    </Button>
                  </form>

                  <div className="relative py-3">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-gray-200"></div>
                    </div>
                    <div className="relative flex justify-center text-xs">
                      <span className="bg-card px-3 text-gray-400">or sign up with</span>
                    </div>
                  </div>

                  <Button 
                    type="button"
                    variant="outline"
                    onClick={handleGoogleLogin}
                    className="w-full h-12 rounded-xl border-gray-200 hover:border-orange-300 hover:bg-orange-50 gap-3 font-semibold"
                    data-testid="button-google-signup"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                    Sign up with Google
                  </Button>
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
