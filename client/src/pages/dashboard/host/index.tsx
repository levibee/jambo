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
  DollarSign,
  Upload,
  Eye,
  Users,
  TrendingUp,
  Radio,
  Play,
  Calendar,
  Clock,
  Bell,
  CheckCircle2,
  Plus,
  BarChart3,
  Share2
} from "lucide-react"

export default function HostDashboard() {
  const [activeTab, setActiveTab] = useState("overview")

  const earnings = { total: 1478, monthly: 450, change: "+18%" }
  
  const activities = [
    { title: "Live Safari Drive", type: "live", viewers: 234, earnings: 45, status: "Active" },
    { title: "Mount Kenya Sunrise", type: "video", views: 1520, earnings: 122, status: "Published" },
  ]

  return (
    <div className="min-h-screen bg-[#fffaf5]">
      <Navbar />
      <div className="pt-32 pb-16 px-6">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <h1 className="text-3xl font-bold text-[#ff7e29]">Host Command Center</h1>
              <p className="text-gray-500">Manage your virtual empire</p>
            </motion.div>
            <div className="flex gap-3">
              <Button className="bg-[#ff7e29] hover:bg-[#ff7e29]/90 rounded-xl shadow-lg shadow-[#ff7e29]/20">
                <Radio className="w-4 h-4 mr-2" /> Start Live Stream
              </Button>
              <Button variant="outline" className="border-[#ff7e29] text-[#ff7e29] rounded-xl">
                <Upload className="w-4 h-4 mr-2" /> Upload Video
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="border-none shadow-sm">
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <p className="text-sm text-gray-500 font-medium">Total Earnings</p>
                  <Badge className="bg-green-100 text-green-700">{earnings.change}</Badge>
                </div>
                <p className="text-3xl font-black text-[#ff7e29]">${earnings.total}</p>
              </CardContent>
            </Card>
            <Card className="border-none shadow-sm">
              <CardContent className="p-6">
                <p className="text-sm text-gray-500 mb-1">Total Followers</p>
                <p className="text-3xl font-bold">1,245</p>
              </CardContent>
            </Card>
            <Card className="border-none shadow-sm">
              <CardContent className="p-6">
                <p className="text-sm text-gray-500 mb-1">Average Rating</p>
                <p className="text-3xl font-bold text-yellow-500">4.9 ★</p>
              </CardContent>
            </Card>
            <Card className="border-none shadow-sm">
              <CardContent className="p-6">
                <p className="text-sm text-gray-500 mb-1">Watch Time</p>
                <p className="text-3xl font-bold">842 hrs</p>
              </CardContent>
            </Card>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            <main className="flex-1 space-y-8">
              <Card className="border-none shadow-sm">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-lg">Recent Content</CardTitle>
                  <Button variant="ghost" className="text-[#ff7e29]">View All</Button>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="divide-y divide-gray-100">
                    {activities.map((item, i) => (
                      <div key={i} className="p-6 flex items-center justify-between hover:bg-gray-50 transition-colors">
                        <div className="flex items-center gap-4">
                          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${item.type === 'live' ? 'bg-red-50 text-red-500' : 'bg-blue-50 text-blue-500'}`}>
                            {item.type === 'live' ? <Radio className="w-7 h-7" /> : <Play className="w-7 h-7" />}
                          </div>
                          <div>
                            <h4 className="font-bold">{item.title}</h4>
                            <p className="text-xs text-gray-500">
                              {item.type === 'live' ? `${item.viewers} viewers` : `${item.views} views`} • Last 24h
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-black text-[#ff7e29] mb-1">${item.earnings}</p>
                          <Badge variant="outline" className="text-[10px]">{item.status}</Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <div className="grid sm:grid-cols-2 gap-8">
                <Card className="border-none shadow-sm">
                  <CardHeader><CardTitle className="text-md">Schedule Stream</CardTitle></CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-2">
                        <Label className="text-xs">Date</Label>
                        <Input type="date" className="h-9 text-xs" />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-xs">Time</Label>
                        <Input type="time" className="h-9 text-xs" />
                      </div>
                    </div>
                    <Button className="w-full bg-[#ff7e29] h-10 font-bold">Schedule New Event</Button>
                  </CardContent>
                </Card>
                <Card className="border-none shadow-sm">
                  <CardHeader><CardTitle className="text-md">Growth Analytics</CardTitle></CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                      <div>
                        <p className="text-xs text-gray-500">New Followers</p>
                        <p className="text-lg font-bold">+124</p>
                      </div>
                      <TrendingUp className="w-8 h-8 text-green-500" />
                    </div>
                    <Button variant="outline" className="w-full h-10 border-dashed">View Detailed Analytics</Button>
                  </CardContent>
                </Card>
              </div>
            </main>

            <aside className="w-full lg:w-80 space-y-8">
              <Card className="border-none shadow-sm bg-[#ff7e29] text-white overflow-hidden relative">
                <CardContent className="p-8 relative z-10">
                  <BarChart3 className="w-12 h-12 mb-4 opacity-50" />
                  <h3 className="text-xl font-bold mb-2">Referral Program</h3>
                  <p className="text-sm opacity-90 mb-6">Earn 20% commission for every client that books a Jambo Xpress transfer through your link.</p>
                  <Button className="w-full bg-white text-[#ff7e29] font-bold hover:bg-white/90">Get Referral Link</Button>
                </CardContent>
              </Card>

              <Card className="border-none shadow-sm">
                <CardHeader><CardTitle className="text-lg">Recent Payouts</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { date: "Dec 10, 2025", amount: 450, status: "Sent" },
                    { date: "Nov 10, 2025", amount: 380, status: "Sent" },
                  ].map((payout, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                      <div className="text-xs">
                        <p className="font-bold">${payout.amount}</p>
                        <p className="text-gray-500">{payout.date}</p>
                      </div>
                      <Badge variant="outline" className="text-[10px] text-green-600 bg-green-50">{payout.status}</Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </aside>
          </div>
        </div>
      </div>
    </div>
  )
}