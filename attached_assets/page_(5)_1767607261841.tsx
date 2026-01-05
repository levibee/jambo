"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { User, Video, Shield, Car } from "lucide-react"
import Link from "next/link"

export default function LoginPage() {
  const router = useRouter()
  const [accountType, setAccountType] = useState("client")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleLogin = (type: string) => {
    // In production, this would authenticate with backend
    if (type === "client") {
      router.push("/client-dashboard")
    } else if (type === "host") {
      router.push("/host-dashboard")
    } else if (type === "driver") {
      router.push("/driver-dashboard")
    } else if (type === "admin") {
      router.push("/admin-dashboard")
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fffaf5] to-[#fff8f2] flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <Link href="/">
            <h1 className="text-4xl font-bold text-[#ff7e29] mb-2 cursor-pointer">JAMBO</h1>
          </Link>
          <p className="text-gray-600">Sign in to your account</p>
        </div>

        <Card className="shadow-xl">
          <CardHeader>
            <CardTitle>Welcome Back</CardTitle>
            <CardDescription>Choose your account type to continue</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="client" onValueChange={setAccountType}>
              <TabsList className="grid w-full grid-cols-4 mb-6">
                <TabsTrigger value="client" className="data-[state=active]:bg-[#ff7e29] data-[state=active]:text-white">
                  <User className="w-4 h-4 mr-1" />
                  Client
                </TabsTrigger>
                <TabsTrigger value="host" className="data-[state=active]:bg-[#ff7e29] data-[state=active]:text-white">
                  <Video className="w-4 h-4 mr-1" />
                  Host
                </TabsTrigger>
                <TabsTrigger value="driver" className="data-[state=active]:bg-[#ff7e29] data-[state=active]:text-white">
                  <Car className="w-4 h-4 mr-1" />
                  Driver
                </TabsTrigger>
                <TabsTrigger value="admin" className="data-[state=active]:bg-[#ff7e29] data-[state=active]:text-white">
                  <Shield className="w-4 h-4 mr-1" />
                  Admin
                </TabsTrigger>
              </TabsList>

              <TabsContent value="client" className="space-y-4">
                <div>
                  <Label htmlFor="client-email">Email</Label>
                  <Input
                    id="client-email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="client-password">Password</Label>
                  <Input
                    id="client-password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="mt-1"
                  />
                </div>
                <Button
                  onClick={() => handleLogin("client")}
                  className="w-full bg-[#ff7e29] hover:bg-[#ff9548] text-white"
                >
                  Sign In as Client
                </Button>
                <p className="text-sm text-center text-gray-600">
                  Don't have an account?{" "}
                  <Link href="/auth/register" className="text-[#ff7e29] hover:underline">
                    Register
                  </Link>
                </p>
              </TabsContent>

              <TabsContent value="host" className="space-y-4">
                <div>
                  <Label htmlFor="host-email">Email</Label>
                  <Input
                    id="host-email"
                    type="email"
                    placeholder="host@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="host-password">Password</Label>
                  <Input
                    id="host-password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="mt-1"
                  />
                </div>
                <Button
                  onClick={() => handleLogin("host")}
                  className="w-full bg-[#ff7e29] hover:bg-[#ff9548] text-white"
                >
                  Sign In as Host
                </Button>
                <p className="text-sm text-center text-gray-600">
                  Want to become a host?{" "}
                  <Link href="/auth/register" className="text-[#ff7e29] hover:underline">
                    Apply Now
                  </Link>
                </p>
              </TabsContent>

              <TabsContent value="driver" className="space-y-4">
                <div>
                  <Label htmlFor="driver-email">Email</Label>
                  <Input
                    id="driver-email"
                    type="email"
                    placeholder="driver@jamboxpress.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="driver-password">Password</Label>
                  <Input
                    id="driver-password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="mt-1"
                  />
                </div>
                <Button
                  onClick={() => handleLogin("driver")}
                  className="w-full bg-[#ff7e29] hover:bg-[#ff9548] text-white"
                >
                  Sign In as Driver
                </Button>
                <p className="text-sm text-center text-gray-600">
                  Want to become a driver?{" "}
                  <Link href="/auth/register" className="text-[#ff7e29] hover:underline">
                    Apply Now
                  </Link>
                </p>
              </TabsContent>

              <TabsContent value="admin" className="space-y-4">
                <div>
                  <Label htmlFor="admin-email">Admin Email</Label>
                  <Input
                    id="admin-email"
                    type="email"
                    placeholder="admin@jamboxpress.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="admin-password">Password</Label>
                  <Input
                    id="admin-password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="mt-1"
                  />
                </div>
                <Button
                  onClick={() => handleLogin("admin")}
                  className="w-full bg-[#ff7e29] hover:bg-[#ff9548] text-white"
                >
                  Sign In as Admin
                </Button>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
