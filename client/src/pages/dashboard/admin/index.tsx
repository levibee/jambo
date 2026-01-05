"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Navbar } from "@/components/layout/Navbar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import {
  LayoutDashboard,
  Video,
  Users,
  Car,
  DollarSign,
  Shield,
  TrendingUp,
  Settings,
} from "lucide-react"

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview")

  return (
    <div className="min-h-screen bg-[#fffaf5]">
      <Navbar />
      <div className="pt-32 pb-16 px-6">
        <div className="max-w-7xl mx-auto flex gap-6">
          <aside className="w-64 space-y-2 hidden lg:block">
            {[
              { icon: LayoutDashboard, label: "Overview", value: "overview" },
              { icon: Video, label: "Live Streams", value: "streams" },
              { icon: Users, label: "Users", value: "users" },
              { icon: Car, label: "Transfers", value: "transfers" },
              { icon: Shield, label: "Verification", value: "verification" },
              { icon: DollarSign, label: "Payments", value: "payments" },
            ].map((item) => (
              <button
                key={item.value}
                onClick={() => setActiveTab(item.value)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                  activeTab === item.value ? "bg-[#ff7e29] text-white" : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="text-sm">{item.label}</span>
              </button>
            ))}
          </aside>

          <main className="flex-1 space-y-6">
            <h1 className="text-3xl font-bold text-[#ff7e29]">Admin Control Center</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardContent className="pt-6">
                  <p className="text-sm text-gray-600">Active Live Streams</p>
                  <p className="text-3xl font-bold">12</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <p className="text-sm text-gray-600">Pending Bookings</p>
                  <p className="text-3xl font-bold text-orange-500">8</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <p className="text-sm text-gray-600">Total Users</p>
                  <p className="text-3xl font-bold">8,542</p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader><CardTitle>Operational Alerts</CardTitle></CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-red-50 border border-red-100 rounded-lg flex justify-between items-center">
                    <div>
                      <p className="font-bold text-red-700">Flagged Content: Live Stream #12</p>
                      <p className="text-sm text-red-600">Reported for inappropriate behavior</p>
                    </div>
                    <Button variant="destructive" size="sm">Review</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </main>
        </div>
      </div>
    </div>
  )
}