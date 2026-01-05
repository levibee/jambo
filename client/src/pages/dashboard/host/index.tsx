"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Navbar } from "@/components/layout/Navbar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  DollarSign,
  Upload,
  Eye,
  Users,
  TrendingUp,
  Radio,
  Play,
  Settings,
  BarChart3,
  Calendar,
  Clock,
  Bell,
} from "lucide-react"

export default function HostDashboard() {
  const [activeTab, setActiveTab] = useState("overview")

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-32 pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl font-extrabold text-[#ff7e29] mb-2">Host Dashboard</h1>
            <p className="text-gray-600 mb-8">Manage your live streams, videos, and earnings</p>
          </motion.div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-7">
              <TabsTrigger value="overview" className="data-[state=active]:bg-[#ff7e29] data-[state=active]:text-white">
                Overview
              </TabsTrigger>
              <TabsTrigger value="schedule" className="data-[state=active]:bg-[#ff7e29] data-[state=active]:text-white">
                Schedule
              </TabsTrigger>
              <TabsTrigger value="go-live" className="data-[state=active]:bg-[#ff7e29] data-[state=active]:text-white">
                Go Live
              </TabsTrigger>
              <TabsTrigger value="upload" className="data-[state=active]:bg-[#ff7e29] data-[state=active]:text-white">
                Upload Video
              </TabsTrigger>
              <TabsTrigger value="content" className="data-[state=active]:bg-[#ff7e29] data-[state=active]:text-white">
                My Content
              </TabsTrigger>
              <TabsTrigger value="referrals" className="data-[state=active]:bg-[#ff7e29] data-[state=active]:text-white">
                Referrals
              </TabsTrigger>
              <TabsTrigger value="analytics" className="data-[state=active]:bg-[#ff7e29] data-[state=active]:text-white">
                Analytics
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <div className="grid md:grid-cols-4 gap-6">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600 mb-1">Total Earnings</p>
                        <p className="text-3xl font-bold text-[#ff7e29]">$1,478</p>
                        <p className="text-xs text-green-600 mt-1">+18% this month</p>
                      </div>
                      <div className="w-12 h-12 bg-[#ff7e29]/10 rounded-full flex items-center justify-center">
                        <DollarSign className="w-6 h-6 text-[#ff7e29]" />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600 mb-1">Experience Revenue</p>
                        <p className="text-2xl font-bold text-[#ff7e29]">$1,245</p>
                        <p className="text-xs text-gray-500 mt-1">From streams & videos</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600 mb-1">Transfer Commissions</p>
                        <p className="text-2xl font-bold text-green-600">$233</p>
                        <p className="text-xs text-gray-500 mt-1">20% of transfer fares</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600 mb-1">Total Views</p>
                        <p className="text-3xl font-bold text-[#ff7e29]">8,456</p>
                        <p className="text-xs text-green-600 mt-1">+28% this month</p>
                      </div>
                      <div className="w-12 h-12 bg-[#ff7e29]/10 rounded-full flex items-center justify-center">
                        <Eye className="w-6 h-6 text-[#ff7e29]" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Recent Bookings with Jambo Xpress</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      {
                        experience: "Nairobi National Park Safari",
                        client: "John D.",
                        transferFare: 45,
                        commission: 9,
                        date: "Dec 18, 2025",
                      },
                      {
                        experience: "Giraffe Centre Visit",
                        client: "Sarah M.",
                        transferFare: 38,
                        commission: 7.6,
                        date: "Dec 17, 2025",
                      },
                      {
                        experience: "Coffee Farm Experience",
                        client: "Mike K.",
                        transferFare: 52,
                        commission: 10.4,
                        date: "Dec 16, 2025",
                      },
                    ].map((booking, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between p-4 bg-green-50 border border-green-200 rounded-lg"
                      >
                        <div>
                          <h4 className="font-semibold">{booking.experience}</h4>
                          <p className="text-sm text-gray-600">
                            Client: {booking.client} • {booking.date}
                          </p>
                          <p className="text-sm text-gray-600 mt-1">Transfer Fare: ${booking.transferFare}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-gray-600 mb-1">Your Commission (20%)</p>
                          <p className="text-2xl font-bold text-green-600">${booking.commission.toFixed(2)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Your Active Streams & Videos</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { title: "Live Safari Drive", type: "live", viewers: 234, earnings: "$45" },
                      { title: "Mount Kenya Sunrise", type: "video", views: 1520, earnings: "$122" },
                      { title: "Cooking Class", type: "live", viewers: 87, earnings: "$28" },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center gap-4">
                          {item.type === "live" ? (
                            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                              <Radio className="w-6 h-6 text-red-500" />
                            </div>
                          ) : (
                            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                              <Play className="w-6 h-6 text-blue-500" />
                            </div>
                          )}
                          <div>
                            <h4 className="font-semibold">{item.title}</h4>
                            <p className="text-sm text-gray-600">
                              {item.type === "live" ? `${item.viewers} watching now` : `${item.views} total views`}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-[#ff7e29]">{item.earnings}</p>
                          <Button variant="outline" size="sm" className="mt-2 bg-transparent">
                            Manage
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}