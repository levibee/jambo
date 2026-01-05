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
import {
  LayoutDashboard,
  Video,
  Users,
  UserCheck,
  Car,
  DollarSign,
  Flag,
  AlertTriangle,
  TrendingUp,
  Settings,
  LogOut,
  Shield,
  Eye,
  Ban,
  CheckCircle,
  XCircle,
  ImageIcon,
  UserPlus,
  UserCog,
  Search,
  Filter,
  Download,
  Star,
  MapPin,
  Clock,
  Radio,
  Play
} from "lucide-react"
import { Link } from "wouter"

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview")

  const stats = [
    { label: "Active Live Streams", value: "12", change: "+3 this hour", icon: Radio, color: "text-red-500" },
    { label: "Total Users", value: "8,542", change: "+124 this week", icon: Users, color: "text-blue-500" },
    { label: "Active Transfers", value: "23", change: "Across 4 cities", icon: Car, color: "text-[#ff7e29]" },
    { label: "Total Revenue", value: "$45,280", change: "+12% vs last month", icon: DollarSign, color: "text-green-500" },
  ]

  const liveStreams = [
    { id: 1, host: "Sarah Johnson", title: "Maasai Mara Virtual Safari", viewers: 124, status: "live", flagged: false },
    { id: 2, host: "John Kamau", title: "Nairobi City Night Tour", viewers: 87, status: "live", flagged: true },
    { id: 3, host: "Mary Wanjiku", title: "Cooking Class: Swahili Fish", viewers: 42, status: "live", flagged: false },
  ]

  const flaggedContent = [
    { id: 1, type: "Live Stream", title: "Experience XYZ", host: "John Kamau", reason: "Inappropriate content", timestamp: "2 mins ago", severity: "high" },
    { id: 2, type: "Uploaded Video", title: "City Tour", host: "Mary Wanjiku", reason: "User reported", timestamp: "15 mins ago", severity: "medium" },
  ]

  return (
    <div className="min-h-screen bg-[#fffaf5]">
      <Navbar />

      <div className="pt-32 pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <h1 className="text-4xl font-extrabold text-[#ff7e29] flex items-center gap-3">
                <Shield className="w-10 h-10" /> Admin Control Center
              </h1>
              <p className="text-gray-600">Platform-wide management and monitoring</p>
            </motion.div>
            <div className="flex gap-3">
              <Button variant="outline" className="rounded-xl border-[#ff7e29] text-[#ff7e29]">
                <Download className="w-4 h-4 mr-2" /> Export Reports
              </Button>
              <Button className="rounded-xl bg-[#ff7e29] hover:bg-[#ff7e29]/90">
                <UserPlus className="w-4 h-4 mr-2" /> Add Staff Account
              </Button>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Navigation */}
            <aside className="w-full lg:w-64 space-y-2">
              {[
                { icon: LayoutDashboard, label: "Overview", value: "overview" },
                { icon: Radio, label: "Live Monitoring", value: "streams" },
                { icon: Users, label: "User Management", value: "users" },
                { icon: Car, label: "Transfers", value: "transfers" },
                { icon: UserCheck, label: "Verifications", value: "verifications" },
                { icon: Flag, label: "Moderation", value: "moderation" },
                { icon: DollarSign, label: "Payments", value: "payments" },
                { icon: Settings, label: "Settings", value: "settings" },
              ].map((item) => (
                <button
                  key={item.value}
                  onClick={() => setActiveTab(item.value)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    activeTab === item.value 
                      ? "bg-[#ff7e29] text-white shadow-lg shadow-[#ff7e29]/20" 
                      : "text-gray-700 hover:bg-white hover:shadow-md"
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium text-sm">{item.label}</span>
                </button>
              ))}
              <div className="pt-4 mt-4 border-t border-gray-200">
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 transition-all">
                  <LogOut className="w-5 h-5" />
                  <span className="font-medium text-sm">Sign Out</span>
                </button>
              </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 space-y-8">
              {activeTab === "overview" && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
                  {/* Stats Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
                    {stats.map((stat, i) => (
                      <Card key={i} className="border-none shadow-sm hover:shadow-md transition-shadow">
                        <CardContent className="p-6">
                          <div className="flex justify-between items-start mb-4">
                            <div className={`p-3 rounded-2xl bg-gray-50 ${stat.color}`}>
                              <stat.icon className="w-6 h-6" />
                            </div>
                            <Badge variant="outline" className="text-green-600 border-green-200 bg-green-50">
                              {stat.change}
                            </Badge>
                          </div>
                          <div>
                            <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
                            <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  {/* Active Streams Monitoring */}
                  <div className="grid lg:grid-cols-2 gap-8">
                    <Card className="border-none shadow-sm overflow-hidden">
                      <CardHeader className="bg-white border-b border-gray-50 flex flex-row items-center justify-between">
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Radio className="w-5 h-5 text-red-500 animate-pulse" /> Active Streams
                        </CardTitle>
                        <Button variant="ghost" size="sm" className="text-primary">View All</Button>
                      </CardHeader>
                      <CardContent className="p-0">
                        <div className="divide-y divide-gray-50">
                          {liveStreams.map((stream) => (
                            <div key={stream.id} className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                              <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center">
                                  <Play className="w-6 h-6 text-gray-400" />
                                </div>
                                <div>
                                  <h4 className="font-bold text-sm">{stream.title}</h4>
                                  <p className="text-xs text-gray-500">{stream.host} • {stream.viewers} viewers</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                {stream.flagged && <Badge variant="destructive" className="animate-pulse">FLAGGED</Badge>}
                                <Button variant="outline" size="sm" className="rounded-lg h-8">Monitor</Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-none shadow-sm">
                      <CardHeader className="bg-white border-b border-gray-50">
                        <CardTitle className="text-lg flex items-center gap-2">
                          <AlertTriangle className="w-5 h-5 text-orange-500" /> Pending Operations
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="p-6">
                        <div className="space-y-4">
                          <div className="p-4 bg-orange-50 border border-orange-100 rounded-2xl flex justify-between items-center">
                            <div>
                              <p className="font-bold text-orange-800 text-sm">8 Pending Transfers</p>
                              <p className="text-xs text-orange-700">Awaiting driver assignment</p>
                            </div>
                            <Button size="sm" className="bg-orange-500 hover:bg-orange-600 text-white rounded-lg">Assign Now</Button>
                          </div>
                          <div className="p-4 bg-blue-50 border border-blue-100 rounded-2xl flex justify-between items-center">
                            <div>
                              <p className="font-bold text-blue-800 text-sm">5 New Host Applications</p>
                              <p className="text-xs text-blue-700">Document verification required</p>
                            </div>
                            <Button size="sm" className="bg-blue-500 hover:bg-blue-600 text-white rounded-lg">Review</Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Moderation Queue */}
                  <Card className="border-none shadow-sm">
                    <CardHeader className="bg-white border-b border-gray-50">
                      <CardTitle className="text-lg">Moderation Queue</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                      <div className="overflow-x-auto">
                        <table className="w-full text-left">
                          <thead className="bg-gray-50 text-xs font-semibold text-gray-500 uppercase">
                            <tr>
                              <th className="px-6 py-4">Content Type</th>
                              <th className="px-6 py-4">Reason</th>
                              <th className="px-6 py-4">Host</th>
                              <th className="px-6 py-4">Severity</th>
                              <th className="px-6 py-4">Action</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-100">
                            {flaggedContent.map((item) => (
                              <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4">
                                  <div className="flex items-center gap-2 font-medium text-sm">
                                    {item.type === "Live Stream" ? <Radio className="w-4 h-4 text-red-500" /> : <Play className="w-4 h-4 text-blue-500" />}
                                    {item.title}
                                  </div>
                                  <span className="text-[10px] text-gray-400">{item.timestamp}</span>
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-600">{item.reason}</td>
                                <td className="px-6 py-4 text-sm font-medium">{item.host}</td>
                                <td className="px-6 py-4">
                                  <Badge className={item.severity === 'high' ? 'bg-red-100 text-red-700 hover:bg-red-100' : 'bg-orange-100 text-orange-700 hover:bg-orange-100'}>
                                    {item.severity.toUpperCase()}
                                  </Badge>
                                </td>
                                <td className="px-6 py-4">
                                  <div className="flex gap-2">
                                    <Button variant="ghost" size="icon" className="h-8 w-8 text-red-600 hover:bg-red-50"><Ban className="w-4 h-4" /></Button>
                                    <Button variant="ghost" size="icon" className="h-8 w-8 text-green-600 hover:bg-green-50"><CheckCircle className="w-4 h-4" /></Button>
                                  </div>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </main>
          </div>
        </div>
      </div>
    </div>
  )
}