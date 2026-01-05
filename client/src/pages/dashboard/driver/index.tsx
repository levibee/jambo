"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Navbar } from "@/components/layout/Navbar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import {
  Car,
  DollarSign,
  Clock,
  Star,
  TrendingUp,
  Share2,
  FileText,
  Bell,
  User,
  CheckCircle,
  Video,
  MessageSquare,
  Upload,
  Radio,
  PlayCircle,
  MapPin,
  Plus
} from "lucide-react"

export default function DriverDashboard() {
  const [activeTab, setActiveTab] = useState("overview")
  const [whatsappNumber, setWhatsappNumber] = useState("+254712345678")
  const [isEditingWhatsApp, setIsEditingWhatsApp] = useState(false)

  const earningsData = {
    monthEarnings: 87500,
    tripsThisMonth: 58,
    averageRating: 4.8,
    experienceEarnings: 12000,
  }

  const recentTransfers = [
    { id: "#TRF-1001", route: "JKIA → Westlands", date: "Dec 16", fare: 2500, status: "Completed" },
    { id: "#TRF-1002", route: "Karen → Airport", date: "Dec 16", fare: 3200, status: "In Progress" },
  ]

  return (
    <div className="min-h-screen bg-[#fffaf5]">
      <Navbar />
      <div className="pt-32 pb-16 px-6">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="w-full lg:w-64 space-y-2">
            {[
              { id: "overview", label: "Overview", icon: TrendingUp },
              { id: "transfers", label: "My Transfers", icon: Car },
              { id: "experiences", label: "My Experiences", icon: Video },
              { id: "earnings", label: "Earnings", icon: DollarSign },
              { id: "referrals", label: "Referrals", icon: Share2 },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  activeTab === tab.id ? "bg-[#ff7e29] text-white shadow-lg" : "text-gray-700 hover:bg-white hover:shadow-sm"
                }`}
              >
                <tab.icon className="w-5 h-5" />
                <span className="font-medium">{tab.label}</span>
              </button>
            ))}
          </aside>

          {/* Main Content */}
          <main className="flex-1 space-y-8">
            {activeTab === "overview" && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <h1 className="text-3xl font-bold">Driver Dashboard</h1>
                    <p className="text-gray-500">Welcome back, David!</p>
                  </div>
                  <Badge className="bg-[#ff7e29] text-white px-4 py-1.5 rounded-full">Active Partner</Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <Card className="border-none shadow-sm">
                    <CardContent className="p-6">
                      <p className="text-sm text-gray-500 mb-1">Monthly Earnings</p>
                      <p className="text-2xl font-bold text-[#ff7e29]">KES {earningsData.monthEarnings.toLocaleString()}</p>
                    </CardContent>
                  </Card>
                  <Card className="border-none shadow-sm">
                    <CardContent className="p-6">
                      <p className="text-sm text-gray-500 mb-1">Average Rating</p>
                      <div className="flex items-center gap-2">
                        <p className="text-2xl font-bold text-yellow-500">{earningsData.averageRating}</p>
                        <Star className="w-5 h-5 fill-yellow-500 text-yellow-500" />
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="border-none shadow-sm">
                    <CardContent className="p-6">
                      <p className="text-sm text-gray-500 mb-1">Trips Completed</p>
                      <p className="text-2xl font-bold">{earningsData.tripsThisMonth}</p>
                    </CardContent>
                  </Card>
                  <Card className="border-none shadow-sm">
                    <CardContent className="p-6">
                      <p className="text-sm text-gray-500 mb-1">Experience Income</p>
                      <p className="text-2xl font-bold text-purple-600">KES {earningsData.experienceEarnings.toLocaleString()}</p>
                    </CardContent>
                  </Card>
                </div>

                <Card className="border-2 border-green-200 bg-green-50/30">
                  <CardContent className="p-6 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                        <MessageSquare className="w-6 h-6 text-green-600" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg">WhatsApp Booking Alerts</h3>
                        <p className="text-sm text-gray-600">Get notified about new transfer requests instantly.</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 w-full md:w-auto">
                      <Input value={whatsappNumber} onChange={(e) => setWhatsappNumber(e.target.value)} disabled={!isEditingWhatsApp} className="bg-white" />
                      <Button onClick={() => setIsEditingWhatsApp(!isEditingWhatsApp)} variant={isEditingWhatsApp ? "default" : "outline"} className={isEditingWhatsApp ? "" : "border-green-600 text-green-600"}>
                        {isEditingWhatsApp ? "Save" : "Update"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <div className="grid lg:grid-cols-2 gap-8">
                  <Card className="border-none shadow-sm">
                    <CardHeader><CardTitle className="text-lg">Recent Transfers</CardTitle></CardHeader>
                    <CardContent className="p-0">
                      <div className="divide-y divide-gray-100">
                        {recentTransfers.map((trf) => (
                          <div key={trf.id} className="p-4 flex items-center justify-between hover:bg-gray-50">
                            <div className="flex items-center gap-3">
                              <div className="p-2 bg-orange-50 rounded-lg"><Car className="w-4 h-4 text-[#ff7e29]" /></div>
                              <div>
                                <p className="text-sm font-bold">{trf.route}</p>
                                <p className="text-xs text-gray-500">{trf.date}</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="text-sm font-bold">KES {trf.fare}</p>
                              <Badge variant="outline" className="text-[10px] uppercase">{trf.status}</Badge>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-none shadow-sm bg-gradient-to-br from-[#ff7e29] to-[#ff9548] text-white">
                    <CardContent className="p-8 flex flex-col justify-between h-full">
                      <div>
                        <h3 className="text-2xl font-bold mb-2">Grow Your Earnings</h3>
                        <p className="opacity-90 text-sm mb-6">Start a virtual tour or record a city highlight video during your trips to earn extra income.</p>
                      </div>
                      <div className="flex gap-3">
                        <Button className="flex-1 bg-white text-[#ff7e29] font-bold hover:bg-white/90"><Radio className="w-4 h-4 mr-2" />Go Live</Button>
                        <Button className="flex-1 bg-black/20 text-white font-bold hover:bg-black/30"><Upload className="w-4 h-4 mr-2" />Upload</Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </motion.div>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}