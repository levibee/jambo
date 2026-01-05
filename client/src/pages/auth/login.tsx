"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Link, useLocation } from "wouter"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { User, Video, Shield, Car } from "lucide-react"

export default function LoginPage() {
  const [, setLocation] = useLocation()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleLogin = (type: string) => {
    if (type === "admin") setLocation("/admin-dashboard")
    else if (type === "driver") setLocation("/driver-dashboard")
    else if (type === "host") setLocation("/host-dashboard")
    else setLocation("/client-dashboard")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/20 flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <Link href="/">
            <h1 className="text-4xl font-bold text-primary mb-2 cursor-pointer">JAMBO<span className="text-foreground">XPRESS</span></h1>
          </Link>
          <p className="text-muted-foreground">Sign in to your account</p>
        </div>

        <Card className="shadow-2xl border-none">
          <CardHeader>
            <CardTitle>Welcome Back</CardTitle>
            <CardDescription>Choose your account type to continue</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="client">
              <TabsList className="grid w-full grid-cols-4 mb-6 h-12 p-1 bg-muted/50">
                <TabsTrigger value="client" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                  <User className="w-4 h-4" />
                </TabsTrigger>
                <TabsTrigger value="host" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                  <Video className="w-4 h-4" />
                </TabsTrigger>
                <TabsTrigger value="driver" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                  <Car className="w-4 h-4" />
                </TabsTrigger>
                <TabsTrigger value="admin" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                  <Shield className="w-4 h-4" />
                </TabsTrigger>
              </TabsList>

              <TabsContent value="client" className="space-y-4">
                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input type="email" placeholder="you@example.com" className="h-11" />
                </div>
                <div className="space-y-2">
                  <Label>Password</Label>
                  <Input type="password" placeholder="••••••••" className="h-11" />
                </div>
                <Button onClick={() => handleLogin("client")} className="w-full h-11 font-bold">
                  Sign In
                </Button>
              </TabsContent>
              {/* Other tabs can be similarly implemented or handled by a single handler */}
            </Tabs>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}